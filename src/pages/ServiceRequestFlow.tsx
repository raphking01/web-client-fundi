import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  Check,
  Locate,
  MapPin,
  Plus,
  Wrench,
  X,
} from "lucide-react";
import { isAxiosError } from "axios";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

interface ClientAddress {
  id: string;
  name: string;
  description?: string | null;
  address: string;
  latitude: number;
  longitude: number;
  isDefault: boolean;
}

type RequestType = "URGENT" | "APPOINTMENT" | "REPAIR" | "INSTALLATION";
type RequestStep = "address" | "type" | "summary" | "success";

interface RequestFlowState {
  categoryId?: string;
  categoryName?: string;
  serviceName?: string;
  clientAddress?: ClientAddress;
  requestType?: RequestType;
  scheduledDate?: string | null;
  notes?: string;
  projectId?: string;
}

interface AddressFormValues {
  name: string;
  description: string;
  address: string;
  latitude: string;
  longitude: string;
  isDefault: boolean;
}

const initialAddress: AddressFormValues = {
  name: "",
  description: "",
  address: "",
  latitude: "",
  longitude: "",
  isDefault: false,
};

const minimumAppointmentDate = new Date().toISOString().slice(0, 16);

function getErrorMessage(error: unknown) {
  if (isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message ?? error.message;
  }

  return error instanceof Error ? error.message : "Une erreur est survenue.";
}

function formatDate(value: string | null | undefined) {
  if (!value) return "Dès que possible";
  return new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(new Date(value));
}

async function reverseGeocode(latitude: number, longitude: number) {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&accept-language=fr`,
      { headers: { Accept: "application/json" } }
    );
    if (!response.ok) return null;
    const data = (await response.json()) as { display_name?: string };
    return typeof data.display_name === "string" ? data.display_name : null;
  } catch {
    return null;
  }
}

export default function ServiceRequestFlow() {
  const { serviceId, step } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const flow = (location.state ?? {}) as RequestFlowState;
  const [active, setActive] = useState("Mes demandes");
  const [addresses, setAddresses] = useState<ClientAddress[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<ClientAddress | null>(
    flow.clientAddress ?? null
  );
  const [addressForm, setAddressForm] =
    useState<AddressFormValues>(initialAddress);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [requestType, setRequestType] = useState<RequestType>(
    flow.requestType ?? "URGENT"
  );
  const [appointmentDate, setAppointmentDate] = useState(
    flow.scheduledDate
      ? new Date(flow.scheduledDate).toISOString().slice(0, 16)
      : ""
  );
  const [notes, setNotes] = useState(flow.notes ?? "");
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const basePath = `/dashboard/services/${encodeURIComponent(serviceId ?? "")}/request`;
  const serviceName = flow.serviceName ?? "Service sélectionné";
  const categoryPath = flow.categoryId
    ? `/dashboard/categories/${encodeURIComponent(flow.categoryId)}/services`
    : "/dashboard";
  const isStep = (value: RequestStep) => step === value;

  useEffect(() => {
    if (step !== "address") return;

    const controller = new AbortController();

    async function loadAddresses() {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get<{ data: ClientAddress[] }>(
          "/client-addresses",
          { signal: controller.signal }
        );
        if (!Array.isArray(response.data.data)) {
          throw new Error(
            "La réponse du serveur ne contient pas une liste d’adresses."
          );
        }
        setAddresses(response.data.data);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(getErrorMessage(requestError));
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadAddresses();
    return () => controller.abort();
  }, [step, retryCount]);

  // Ferme le modal avec la touche Échap et bloque le scroll du body
  useEffect(() => {
    if (!isAddressModalOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsAddressModalOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isAddressModalOpen]);

  function navigateTo(nextStep: RequestStep, nextFlow: RequestFlowState) {
    navigate(`${basePath}/${nextStep}`, { state: nextFlow });
  }

  function useCurrentLocation() {
    if (!("geolocation" in navigator)) {
      setError("La géolocalisation n’est pas disponible sur cet appareil.");
      return;
    }

    setLocating(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const lat = latitude.toFixed(6);
        const lng = longitude.toFixed(6);

        setAddressForm((current) => ({
          ...current,
          latitude: lat,
          longitude: lng,
        }));

        const place = await reverseGeocode(latitude, longitude);
        if (place) {
          setAddressForm((current) =>
            current.address.trim() ? current : { ...current, address: place }
          );
        }

        setLocating(false);
      },
      (geoError) => {
        setError(
          geoError.code === geoError.PERMISSION_DENIED
            ? "Autorisez l’accès à votre position pour remplir les coordonnées."
            : "Impossible de récupérer votre position. Réessayez."
        );
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  }

  function closeAddressModal() {
    setIsAddressModalOpen(false);
    setError(null);
    setAddressForm(initialAddress);
  }

  async function createAddress(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await api.post<{ data: ClientAddress }>(
        "/client-addresses",
        {
          name: addressForm.name.trim(),
          description: addressForm.description.trim(),
          address: addressForm.address.trim(),
          latitude: Number(addressForm.latitude),
          longitude: Number(addressForm.longitude),
          isDefault: addressForm.isDefault,
        }
      );
      const createdAddress = response.data.data;
      if (!createdAddress?.id) {
        throw new Error(
          "L’adresse a été créée, mais la réponse ne contient pas son identifiant."
        );
      }

      setSelectedAddress(createdAddress);
      setAddresses((current) => [...current, createdAddress]);
      setAddressForm(initialAddress);
      setIsAddressModalOpen(false);
      navigateTo("type", {
        ...flow,
        clientAddress: createdAddress,
      });
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }

  function continueToType() {
    if (!selectedAddress) {
      setError("Sélectionnez ou ajoutez une adresse pour continuer.");
      return;
    }
    setError(null);
    navigateTo("type", {
      ...flow,
      clientAddress: selectedAddress,
    });
  }

  function continueToSummary() {
    if (requestType === "APPOINTMENT" && !appointmentDate) {
      setError("Choisissez une date et une heure pour le rendez-vous.");
      return;
    }

    setError(null);
    navigateTo("summary", {
      ...flow,
      clientAddress: selectedAddress ?? flow.clientAddress,
      requestType,
      scheduledDate:
        requestType === "URGENT" || !appointmentDate
          ? null
          : new Date(appointmentDate).toISOString(),
      notes: notes.trim(),
    });
  }

  async function confirmRequest() {
    const address = flow.clientAddress ?? selectedAddress;
    if (!serviceId || !address?.id || !flow.requestType) {
      setError("Il manque le service, l’adresse ou le type d’intervention.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await api.post<{ data?: { id?: string } }>(
        "/projects",
        {
          serviceId,
          clientAddressId: address.id,
          scheduledDate:
            flow.requestType === "URGENT" ? null : flow.scheduledDate ?? null,
          type: flow.requestType,
          notes: flow.notes ?? "",
        }
      );
      navigateTo("success", {
        ...flow,
        projectId: response.data.data?.id,
      });
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }

  const steps = [
    { key: "address", label: "Adresse" },
    { key: "type", label: "Intervention" },
    { key: "summary", label: "Confirmation" },
  ];

  return (
    <MainLayout active={active} setActive={setActive}>
      <section className="bg-white rounded-2xl p-5 shadow-sm">
        <button
          type="button"
          onClick={() =>
            isStep("address")
              ? navigate(categoryPath)
              : navigateTo("address", flow)
          }
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-[#D32F2F] transition"
        >
          <ArrowLeft size={18} />
          {isStep("address") ? "Retour aux services" : "Étape précédente"}
        </button>

        <div className="mt-5 flex flex-wrap gap-2">
          {steps.map((item, index) => {
            const currentIndex = steps.findIndex((entry) => entry.key === step);
            const complete = index < currentIndex;
            const current = item.key === step;
            return (
              <span
                key={item.key}
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  current || complete
                    ? "bg-red-50 text-[#D32F2F]"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {complete ? "✓ " : `${index + 1}. `}
                {item.label}
              </span>
            );
          })}
        </div>

        <h1 className="text-2xl font-extrabold mt-5">{serviceName}</h1>
      </section>

      {isStep("address") && (
        <section className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-bold text-lg">Choisissez une adresse</h2>
              <p className="text-sm text-gray-500 mt-1">
                Où souhaitez-vous recevoir le professionnel ?
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setError(null);
                setIsAddressModalOpen(true);
              }}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#D32F2F] px-3 py-2 text-sm font-semibold text-white hover:bg-red-800"
            >
              <Plus size={18} />
              Ajouter
            </button>
          </div>

          {loading ? (
            <p className="text-sm text-gray-400 mt-5">
              Chargement des adresses…
            </p>
          ) : addresses.length > 0 ? (
            <div className="grid gap-3 mt-5">
              {addresses.map((address) => (
                <button
                  key={address.id}
                  type="button"
                  onClick={() => {
                    setSelectedAddress(address);
                    setError(null);
                  }}
                  className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition ${
                    selectedAddress?.id === address.id
                      ? "border-red-300 bg-red-50/50"
                      : "border-gray-100 hover:border-red-200"
                  }`}
                >
                  <MapPin className="mt-0.5 text-[#D32F2F]" size={19} />
                  <span className="flex-1">
                    <span className="block font-semibold text-sm">
                      {address.name}
                      {address.isDefault && (
                        <span className="ml-2 text-xs text-gray-400">
                          Par défaut
                        </span>
                      )}
                    </span>
                    <span className="block text-sm text-gray-500 mt-1">
                      {address.address}
                    </span>
                    {address.description && (
                      <span className="block text-xs text-gray-400 mt-1">
                        {address.description}
                      </span>
                    )}
                  </span>
                  {selectedAddress?.id === address.id && (
                    <Check className="text-[#D32F2F]" size={19} />
                  )}
                </button>
              ))}
            </div>
          ) : !error ? (
            <div className="mt-5 rounded-xl border border-dashed border-gray-200 p-6 text-center">
              <MapPin className="mx-auto text-[#D32F2F]" size={26} />
              <p className="text-sm text-gray-400 mt-2">
                Aucune adresse enregistrée.
              </p>
              <button
                type="button"
                onClick={() => setIsAddressModalOpen(true)}
                className="mt-3 font-semibold text-[#D32F2F] text-sm underline"
              >
                Ajouter ma première adresse
              </button>
            </div>
          ) : null}

          {error && (
            <div className="mt-4 text-sm text-red-600">
              <p>{error}</p>
              {!addresses.length && (
                <button
                  type="button"
                  onClick={() => setRetryCount((count) => count + 1)}
                  className="mt-2 font-semibold underline"
                >
                  Réessayer de charger les adresses
                </button>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={continueToType}
            disabled={!selectedAddress || loading}
            className="mt-5 w-full rounded-xl border border-red-200 py-3 text-sm font-semibold text-[#D32F2F] hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Continuer avec cette adresse
          </button>
        </section>
      )}

      {isStep("type") && (
        <section className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="font-bold text-lg">Type d’intervention</h2>
          <p className="text-sm text-gray-500 mt-1">
            Précisez comment et quand vous souhaitez être dépanné.
          </p>

          <div className="grid gap-3 mt-5 sm:grid-cols-2">
            {(
              [
                ["URGENT", "Intervention urgente", "Le plus tôt possible"],
                [
                  "APPOINTMENT",
                  "Sur rendez-vous",
                  "Choisissez une date et une heure",
                ],
                // [
                //   "REPAIR",
                //   "Réparation",
                //   "Pour réparer un équipement ou un ouvrage",
                // ],
                // [
                //   "INSTALLATION",
                //   "Installation",
                //   "Pour installer un équipement ou un service",
                // ],
              ] as const
            ).map(([type, title, description]) => (
              <button
                key={type}
                type="button"
                onClick={() => {
                  setRequestType(type);
                  setError(null);
                }}
                className={`rounded-xl border p-4 text-left transition ${
                  requestType === type
                    ? "border-red-300 bg-red-50/50"
                    : "border-gray-100 hover:border-red-200"
                }`}
              >
                <span className="font-semibold text-sm">{title}</span>
                <span className="block text-xs text-gray-500 mt-1">
                  {description}
                </span>
              </button>
            ))}
          </div>

          {requestType === "APPOINTMENT" && (
            <label className="block text-sm font-medium mt-5">
              Date et heure du rendez-vous
              <input
                required
                type="datetime-local"
                value={appointmentDate}
                onChange={(event) => setAppointmentDate(event.target.value)}
                min={minimumAppointmentDate}
                className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2.5 font-normal outline-none focus:border-red-300"
              />
            </label>
          )}

          {/* <label className="block text-sm font-medium mt-5">
            Notes pour l’artisan (facultatif)
            <textarea
              rows={3}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Ex. Merci d'appeler avant votre arrivée"
              className="mt-1 w-full resize-y rounded-xl border border-gray-200 px-3 py-2.5 font-normal outline-none focus:border-red-300"
            />
          </label> */}

          {error && <p className="text-sm text-red-600 mt-4">{error}</p>}
          <button
            type="button"
            onClick={continueToSummary}
            className="mt-5 w-full rounded-xl bg-[#D32F2F] px-4 py-3 text-sm font-semibold text-white hover:bg-red-800"
          >
            Voir le récapitulatif
          </button>
        </section>
      )}

      {isStep("summary") && (
        <section className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="font-bold text-lg">Récapitulatif de la demande</h2>
          <p className="text-sm text-gray-500 mt-1">
            Vérifiez les informations avant de confirmer.
          </p>

          <dl className="mt-5 divide-y divide-gray-100">
            <div className="py-3">
              <dt className="text-xs text-gray-400">Service</dt>
              <dd className="font-semibold text-sm mt-1">{serviceName}</dd>
            </div>
            <div className="py-3">
              <dt className="text-xs text-gray-400">Adresse d’intervention</dt>
              <dd className="font-semibold text-sm mt-1">
                {flow.clientAddress?.name} — {flow.clientAddress?.address}
              </dd>
              {flow.clientAddress?.description && (
                <dd className="text-xs text-gray-500 mt-1">
                  {flow.clientAddress.description}
                </dd>
              )}
            </div>
            <div className="py-3">
              <dt className="text-xs text-gray-400">Type d’intervention</dt>
              <dd className="font-semibold text-sm mt-1">
                {flow.requestType === "URGENT"
                  ? "Urgente"
                  : flow.requestType === "APPOINTMENT"
                    ? "Sur rendez-vous"
                    : flow.requestType === "REPAIR"
                      ? "Réparation"
                      : "Installation"}
              </dd>
            </div>
            <div className="py-3">
              <dt className="text-xs text-gray-400">Date souhaitée</dt>
              <dd className="font-semibold text-sm mt-1">
                {formatDate(flow.scheduledDate)}
              </dd>
            </div>
            {flow.notes && (
              <div className="py-3">
                <dt className="text-xs text-gray-400">Notes</dt>
                <dd className="text-sm mt-1">{flow.notes}</dd>
              </div>
            )}
          </dl>

          {error && <p className="text-sm text-red-600 mt-4">{error}</p>}
          <button
            type="button"
            onClick={confirmRequest}
            disabled={loading}
            className="mt-5 w-full rounded-xl bg-[#D32F2F] px-4 py-3 text-sm font-semibold text-white hover:bg-red-800 disabled:opacity-60"
          >
            {loading ? "Envoi de la demande…" : "Confirmer la demande"}
          </button>
        </section>
      )}

      {isStep("success") && (
        <section className="bg-white rounded-2xl p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-50 text-green-600">
            <Check size={28} />
          </div>
          <h2 className="font-bold text-xl mt-4">Demande confirmée</h2>
          <p className="text-sm text-gray-500 mt-2">
            Votre demande pour « {serviceName} » a bien été enregistrée.
          </p>
          {flow.projectId && (
            <p className="text-xs text-gray-400 mt-2">
              Référence : {flow.projectId}
            </p>
          )}
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="mt-6 rounded-xl bg-[#D32F2F] px-5 py-3 text-sm font-semibold text-white hover:bg-red-800"
          >
            Retour au tableau de bord
          </button>
        </section>
      )}

      {!["address", "type", "summary", "success"].includes(step ?? "") && (
        <section className="bg-white rounded-2xl p-6 text-center shadow-sm">
          <Wrench className="mx-auto text-[#D32F2F]" size={30} />
          <p className="mt-3 text-sm text-gray-600">
            Cette étape du parcours n’existe pas.
          </p>
          <button
            type="button"
            onClick={() => navigateTo("address", flow)}
            className="mt-4 font-semibold text-[#D32F2F]"
          >
            Reprendre la demande
          </button>
        </section>
      )}

      {isAddressModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="address-modal-title"
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-4"
          onClick={closeAddressModal}
        >
          <div
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-t-2xl bg-white p-5 shadow-xl sm:rounded-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="address-modal-title"
                  className="font-bold text-lg flex items-center gap-2"
                >
                  <Plus className="text-[#D32F2F]" size={20} />
                  Nouvelle adresse
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Renseignez les informations pour ajouter une adresse.
                </p>
              </div>
              <button
                type="button"
                onClick={closeAddressModal}
                aria-label="Fermer"
                className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            <form
              onSubmit={createAddress}
              className="grid gap-4 mt-4 sm:grid-cols-2"
            >
              <label className="text-sm font-medium">
                Nom de l’adresse
                <input
                  required
                  value={addressForm.name}
                  onChange={(event) =>
                    setAddressForm({ ...addressForm, name: event.target.value })
                  }
                  placeholder="Maison"
                  className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2.5 font-normal outline-none focus:border-red-300"
                />
              </label>
              <label className="text-sm font-medium sm:col-span-2">
                Adresse
                <input
                  required
                  value={addressForm.address}
                  onChange={(event) =>
                    setAddressForm({
                      ...addressForm,
                      address: event.target.value,
                    })
                  }
                  placeholder="12 avenue Exemple, Kinshasa"
                  className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2.5 font-normal outline-none focus:border-red-300"
                />
              </label>
              <label className="text-sm font-medium sm:col-span-2">
                Indications complémentaires
                <input
                  value={addressForm.description}
                  onChange={(event) =>
                    setAddressForm({
                      ...addressForm,
                      description: event.target.value,
                    })
                  }
                  placeholder="Porte bleue, près du marché"
                  className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2.5 font-normal outline-none focus:border-red-300"
                />
              </label>

              <button
                type="button"
                onClick={useCurrentLocation}
                disabled={locating}
                className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-[#D32F2F] hover:bg-red-50 disabled:opacity-60"
              >
                <Locate size={18} className={locating ? "animate-pulse" : ""} />
                {locating
                  ? "Localisation en cours…"
                  : "Utiliser ma position actuelle"}
              </button>

              <label className="text-sm font-medium">
                Latitude
                <input
                  required
                  type="number"
                  step="any"
                  value={addressForm.latitude}
                  onChange={(event) =>
                    setAddressForm({
                      ...addressForm,
                      latitude: event.target.value,
                    })
                  }
                  placeholder="Remplie automatiquement"
                  className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2.5 font-normal outline-none focus:border-red-300"
                />
              </label>
              <label className="text-sm font-medium">
                Longitude
                <input
                  required
                  type="number"
                  step="any"
                  value={addressForm.longitude}
                  onChange={(event) =>
                    setAddressForm({
                      ...addressForm,
                      longitude: event.target.value,
                    })
                  }
                  placeholder="Remplie automatiquement"
                  className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2.5 font-normal outline-none focus:border-red-300"
                />
              </label>
              <label className="flex items-center gap-2 text-sm text-gray-600 sm:col-span-2">
                <input
                  type="checkbox"
                  checked={addressForm.isDefault}
                  onChange={(event) =>
                    setAddressForm({
                      ...addressForm,
                      isDefault: event.target.checked,
                    })
                  }
                  className="accent-[#D32F2F]"
                />
                Définir comme adresse par défaut
              </label>

              {error && (
                <p className="sm:col-span-2 text-sm text-red-600">{error}</p>
              )}

              <div className="sm:col-span-2 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeAddressModal}
                  disabled={loading}
                  className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-60"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={loading || locating}
                  className="rounded-xl bg-[#D32F2F] px-4 py-3 text-sm font-semibold text-white hover:bg-red-800 disabled:opacity-60"
                >
                  {loading ? "Enregistrement…" : "Enregistrer cette adresse"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </MainLayout>
  );
}