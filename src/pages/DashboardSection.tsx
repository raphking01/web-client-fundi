import {
  ArrowRight,
  ClipboardList,
  Heart,
  MapPin,
  MessageCircle,
  X,
} from "lucide-react";
import { isAxiosError } from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

interface Project {
  id: string | number;
  status?: string;
  type?: string;
  scheduledDate?: string | null;
  createdAt?: string;
  notes?: string | null;
  total?: number | string | null;
  address?: string | null;
  service?: { name?: string } | null;
  clientAddress?: {
    name?: string;
    address?: string;
    description?: string | null;
  } | null;
  intervention?: {
    type?: string;
    scheduledDate?: string | null;
    notes?: string | null;
  } | null;
}

interface ProjectsResponse {
  data: Project[] | { projects?: Project[] };
}

function getErrorMessage(error: unknown) {
  if (isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message ?? error.message;
  }

  return error instanceof Error ? error.message : "Une erreur est survenue.";
}

function formatProjectDate(value: string | null | undefined) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function getStatusLabel(status: string | undefined) {
  if (!status) return "Statut indisponible";
  return status
    .toLowerCase()
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

const sections = {
  requests: {
    title: "Mes demandes",
    description: "Retrouvez ici le suivi de vos demandes de services.",
    emptyMessage: "Vous n’avez pas encore de demande.",
    icon: ClipboardList,
  },
  favorites: {
    title: "Mes favoris",
    description: "Les artisans que vous enregistrez seront regroupés ici.",
    emptyMessage: "Vous n’avez pas encore d’artisan en favori.",
    icon: Heart,
  },
  messages: {
    title: "Mes messages",
    description: "Vos échanges avec les artisans apparaîtront ici.",
    emptyMessage: "Vous n’avez pas encore de conversation.",
    icon: MessageCircle,
  },
};

export default function DashboardSection() {
  const { section } = useParams();
  const navigate = useNavigate();
  const sectionData = sections[section as keyof typeof sections];
  const [active, setActive] = useState(sectionData?.title ?? "");
  const [projects, setProjects] = useState<Project[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [projectsError, setProjectsError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [detailsError, setDetailsError] = useState<string | null>(null);

  useEffect(() => {
    if (section !== "requests") return;

    const controller = new AbortController();
    async function loadProjects() {
      setLoadingProjects(true);
      setProjectsError(null);
      try {
        const response = await api.get<ProjectsResponse>("/projects", {
          signal: controller.signal,
        });
        const projectsData = response.data.data;
        const projectList = Array.isArray(projectsData)
          ? projectsData
          : projectsData?.projects;
        if (!Array.isArray(projectList)) {
          throw new Error("La réponse du serveur ne contient pas une liste de demandes.");
        }
        setProjects(projectList);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setProjectsError(getErrorMessage(requestError));
        }
      } finally {
        if (!controller.signal.aborted) setLoadingProjects(false);
      }
    }

    loadProjects();
    return () => controller.abort();
  }, [section, retryCount]);

  async function showProjectDetails(projectId: Project["id"]) {
    setSelectedProject(null);
    setDetailsError(null);
    setLoadingDetails(true);
    try {
      const response = await api.get<{ data: Project }>(
        `/projects/${encodeURIComponent(String(projectId))}`
      );
      if (!response.data.data || typeof response.data.data !== "object") {
        throw new Error("Les détails de cette demande sont indisponibles.");
      }
      setSelectedProject(response.data.data);
    } catch (requestError) {
      setDetailsError(getErrorMessage(requestError));
    } finally {
      setLoadingDetails(false);
    }
  }

  if (!sectionData) {
    return (
      <MainLayout active={active} setActive={setActive}>
        <section className="rounded-2xl bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-bold">Page introuvable</h1>
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="mt-4 inline-flex items-center gap-2 font-semibold text-[#D32F2F]"
          >
            Retour à l’accueil <ArrowRight size={17} />
          </button>
        </section>
      </MainLayout>
    );
  }

  const Icon = sectionData.icon;

  return (
    <MainLayout active={active} setActive={setActive}>
      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-[#D32F2F]">
          <Icon size={24} />
        </div>
        <h1 className="mt-4 text-2xl font-extrabold">{sectionData.title}</h1>
        <p className="mt-1 text-sm text-gray-500">{sectionData.description}</p>

        {section === "requests" ? (
          <div className="mt-6">
            {loadingProjects ? (
              <div className="grid gap-3">
                {Array.from({ length: 3 }).map((_, index) => (
                  <div
                    key={index}
                    className="h-24 animate-pulse rounded-xl bg-gray-100"
                  />
                ))}
              </div>
            ) : projectsError ? (
              <div className="rounded-xl border border-red-100 bg-red-50 p-5 text-center">
                <p className="text-sm text-red-600">{projectsError}</p>
                <button
                  type="button"
                  onClick={() => setRetryCount((count) => count + 1)}
                  className="mt-3 text-sm font-semibold text-[#D32F2F] hover:underline"
                >
                  Réessayer
                </button>
              </div>
            ) : projects.length === 0 ? (
              <div className="rounded-xl border border-dashed border-gray-200 px-4 py-10 text-center">
                <p className="text-sm text-gray-500">{sectionData.emptyMessage}</p>
                <button
                  type="button"
                  onClick={() => navigate("/dashboard/artisans")}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#D32F2F] px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-800"
                >
                  Trouver un artisan <ArrowRight size={16} />
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {projects.map((project) => {
                  const createdDate = formatProjectDate(project.createdAt);
                  const scheduledDate = formatProjectDate(
                    project.scheduledDate ?? project.intervention?.scheduledDate
                  );
                  const projectAddress =
                    project.address ?? project.clientAddress?.address;
                  const interventionType =
                    project.intervention?.type ?? project.type;
                  return (
                    <article
                      key={project.id}
                      className="rounded-xl border border-gray-100 p-4 transition hover:border-red-200"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h2 className="font-bold">
                            {project.service?.name ?? "Demande de service"}
                          </h2>
                          {createdDate && (
                            <p className="mt-1 text-xs text-gray-400">
                              Créée le {createdDate}
                            </p>
                          )}
                        </div>
                        <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-[#D32F2F]">
                          {getStatusLabel(project.status)}
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-gray-500">
                        {interventionType && (
                          <span>
                            Type : {getStatusLabel(interventionType)}
                          </span>
                        )}
                        {scheduledDate && <span>Prévue le {scheduledDate}</span>}
                        {projectAddress && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin size={14} />
                            {projectAddress}
                          </span>
                        )}
                        {/* {project.total != null && (
                          <span>
                            Montant :{" "}
                            {new Intl.NumberFormat("fr-FR").format(
                              Number(project.total)
                            )}
                          </span>
                        )} */}
                      </div>

                      <button
                        type="button"
                        onClick={() => showProjectDetails(project.id)}
                        className="mt-4 text-sm font-semibold text-[#D32F2F] hover:underline"
                      >
                        Consulter les détails
                      </button>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="mt-6 rounded-xl border border-dashed border-gray-200 px-4 py-10 text-center">
            <p className="text-sm text-gray-500">{sectionData.emptyMessage}</p>
            <button
              type="button"
              onClick={() => navigate("/dashboard/artisans")}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#D32F2F] px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-800"
            >
              Trouver un artisan <ArrowRight size={16} />
            </button>
          </div>
        )}
      </section>

      {(loadingDetails || detailsError || selectedProject) && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/40 p-4"
          role="presentation"
          onClick={() => {
            setSelectedProject(null);
            setDetailsError(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-details-title"
            className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id="project-details-title" className="text-lg font-bold">
                Détails de la demande
              </h2>
              <button
                type="button"
                aria-label="Fermer les détails"
                onClick={() => {
                  setSelectedProject(null);
                  setDetailsError(null);
                }}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={18} />
              </button>
            </div>

            {loadingDetails ? (
              <p className="py-8 text-center text-sm text-gray-500">
                Chargement des détails…
              </p>
            ) : detailsError ? (
              <p className="py-8 text-center text-sm text-red-600">
                {detailsError}
              </p>
            ) : selectedProject ? (
              <dl className="mt-4 divide-y divide-gray-100 text-sm">
                <div className="py-3">
                  <dt className="text-xs text-gray-400">Service</dt>
                  <dd className="mt-1 font-semibold">
                    {selectedProject.service?.name ?? "Demande de service"}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-gray-400">Statut</dt>
                  <dd className="mt-1 font-semibold">
                    {getStatusLabel(selectedProject.status)}
                  </dd>
                </div>
                {(selectedProject.intervention?.type ?? selectedProject.type) && (
                  <div className="py-3">
                    <dt className="text-xs text-gray-400">
                      Type d’intervention
                    </dt>
                    <dd className="mt-1">
                      {getStatusLabel(
                        selectedProject.intervention?.type ??
                          selectedProject.type
                      )}
                    </dd>
                  </div>
                )}
                {(selectedProject.address || selectedProject.clientAddress) && (
                  <div className="py-3">
                    <dt className="text-xs text-gray-400">Adresse</dt>
                    <dd className="mt-1">
                      {selectedProject.clientAddress?.name && (
                        <span className="block font-semibold">
                          {selectedProject.clientAddress?.name}
                        </span>
                      )}
                      {selectedProject.address ??
                        selectedProject.clientAddress?.address}
                      {selectedProject.clientAddress?.description && (
                        <span className="block text-gray-500">
                          {selectedProject.clientAddress?.description}
                        </span>
                      )}
                    </dd>
                  </div>
                )}
                {selectedProject.scheduledDate && (
                  <div className="py-3">
                    <dt className="text-xs text-gray-400">
                      Date d’intervention
                    </dt>
                    <dd className="mt-1">
                      {formatProjectDate(selectedProject.scheduledDate)}
                    </dd>
                  </div>
                )}
                {(selectedProject.intervention?.scheduledDate &&
                  !selectedProject.scheduledDate) && (
                  <div className="py-3">
                    <dt className="text-xs text-gray-400">
                      Date d’intervention
                    </dt>
                    <dd className="mt-1">
                      {formatProjectDate(
                        selectedProject.intervention.scheduledDate
                      )}
                    </dd>
                  </div>
                )}
                {(selectedProject.intervention?.notes ??
                  selectedProject.notes) && (
                  <div className="py-3">
                    <dt className="text-xs text-gray-400">Notes</dt>
                    <dd className="mt-1">
                      {selectedProject.intervention?.notes ??
                        selectedProject.notes}
                    </dd>
                  </div>
                )}
                {/* {selectedProject.total != null && (
                  <div className="py-3">
                    <dt className="text-xs text-gray-400">Montant</dt>
                    <dd className="mt-1 font-semibold">
                      {new Intl.NumberFormat("fr-FR").format(
                        Number(selectedProject.total)
                      )}
                    </dd>
                  </div>
                )} */}
              </dl>
            ) : null}
          </section>
        </div>
      )}
    </MainLayout>
  );
}
