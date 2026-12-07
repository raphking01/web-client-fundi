import { useEffect, useState } from "react";
import { ArrowLeft, BriefcaseBusiness } from "lucide-react";
import { isAxiosError } from "axios";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

interface Service {
  id: string | number;
  name: string;
  description?: string | null;
}

interface ServicesResponse {
  data: Service[];
}

function getErrorMessage(error: unknown) {
  if (isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message ?? error.message;
  }

  return error instanceof Error
    ? error.message
    : "Impossible de charger les services.";
}

export default function ServicesByCategory() {
  const { categoryId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [active, setActive] = useState("Trouver un artisan");
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const categoryName =
    typeof location.state?.categoryName === "string"
      ? location.state.categoryName
      : "Services de la catégorie";
  const serviceFlowContext = {
    categoryId,
    categoryName,
  };

  useEffect(() => {
    if (!categoryId) {
      setError("Catégorie introuvable.");
      setLoading(false);
      return;
    }

    const selectedCategoryId = categoryId;
    const controller = new AbortController();

    async function loadServices() {
      setLoading(true);
      setError(null);

      try {
        const response = await api.get<ServicesResponse>(
          `/categories/${encodeURIComponent(selectedCategoryId)}/services`,
          { signal: controller.signal }
        );

        if (!Array.isArray(response.data.data)) {
          throw new Error("La réponse du serveur ne contient pas une liste de services.");
        }

        setServices(response.data.data);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(getErrorMessage(requestError));
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadServices();

    return () => controller.abort();
  }, [categoryId, retryCount]);

  return (
    <MainLayout active={active} setActive={setActive}>
      <section className="bg-white rounded-2xl p-5 shadow-sm">
        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-[#D32F2F] transition"
        >
          <ArrowLeft size={18} />
          Retour aux catégories
        </button>

        <div className="mt-5">
          <h1 className="text-2xl font-extrabold">{categoryName}</h1>
          <p className="text-sm text-gray-500 mt-1">
            Choisissez le service qui correspond à votre besoin.
          </p>
        </div>
      </section>

      <section className="bg-white rounded-2xl p-5 shadow-sm">
        <h2 className="font-bold text-lg mb-5">Services disponibles</h2>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="border border-gray-100 rounded-xl p-4 animate-pulse"
              >
                <div className="h-4 w-2/3 bg-gray-200 rounded" />
                <div className="h-3 w-full bg-gray-100 rounded mt-3" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-8">
            <p className="text-sm text-red-600">{error}</p>
            <button
              type="button"
              onClick={() => setRetryCount((count) => count + 1)}
              className="text-sm text-[#D32F2F] font-semibold mt-3 hover:underline"
            >
              Réessayer
            </button>
          </div>
        ) : services.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-8">
            Aucun service disponible dans cette catégorie pour le moment.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {services.map((service) => (
              <article
                key={service.id}
              >
                <button
                  type="button"
                  onClick={() =>
                    navigate(`/dashboard/services/${service.id}/request/address`, {
                      state: {
                        ...serviceFlowContext,
                        serviceName: service.name,
                      },
                    })
                  }
                  className="w-full flex items-start gap-3 text-left border border-gray-100 rounded-xl p-4 hover:border-red-200 hover:bg-red-50/40 transition"
                >
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-red-50 text-[#D32F2F] flex items-center justify-center">
                    <BriefcaseBusiness size={19} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">{service.name}</h3>
                    {service.description && (
                      <p className="text-xs text-gray-500 mt-1">
                        {service.description}
                      </p>
                    )}
                  </div>
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </MainLayout>
  );
}
