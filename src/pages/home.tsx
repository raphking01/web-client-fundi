
import { useState, useEffect } from "react";
import {
  Wrench,
  ArrowRight,
  Plus,
  Zap,
  Paintbrush,
  Hammer,
  Droplets,
  ChevronRight,
  User,
} from "lucide-react";

import MainLayout from "../layouts/MainLayout";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../features/categories/categorieActions";
import { useLocation, useNavigate } from "react-router-dom";

function Home() {
  const location = useLocation();
  const [active, setActive] = useState(
    location.pathname === "/dashboard/artisans"
      ? "Trouver un artisan"
      : "Accueil"
  );
  const navigate = useNavigate();

  // REDUX
  const dispatch = useDispatch();

  const { categories, loading, error } = useSelector(
    (state: any) => state.categories
  );

  // Récupération des catégories depuis le backend
  useEffect(() => {
    dispatch(fetchCategories() as any);
  }, [dispatch]);

  // Association des icônes aux catégories
  const categoryIcons: Record<string, any> = {
    climatisation: Wrench,
    "electricite-energie": Zap,
    jardinage: Paintbrush,
    "maintenance-informatique": Wrench,
    maconnerie: Hammer,
    "montage-demontage": Wrench,
    "mecanique-automobile-et-moto": Wrench,
    nettoyage: Droplets,
    "plafonds-et-toitures": Hammer,
    "plomberie-sanitaire": Droplets,
    "renovation-de-batiment": Paintbrush,
    "carreaux-et-sol": Hammer,
  };

  return (
    <MainLayout active={active} setActive={setActive}>

      {/* WELCOME */}
      <div>
        <h1 className="text-2xl font-extrabold">
          Bonjour 👋 Bienvenue sur Fundi
        </h1>

        <p className="text-gray-500 text-sm mt-1">
          Trouvez rapidement un artisan qualifié près de chez vous.
        </p>
      </div>

      {/* BANNER */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#B71C1C] to-[#E53935] p-7 md:p-9 text-white shadow-sm">

        <div className="relative z-10 max-w-md">

          <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-semibold">
            FUNDI · VOTRE PARTENAIRE
          </span>

          <h2 className="text-2xl md:text-3xl font-extrabold mt-4 leading-tight">
            Vos projets méritent les meilleurs artisans.
          </h2>

          <p className="text-sm text-red-100 mt-3 leading-relaxed">
            Plomberie, électricité, peinture... Trouvez un professionnel
            de confiance en quelques clics.
          </p>

          <button className="mt-5 bg-white text-[#D32F2F] font-bold px-5 py-3 rounded-xl hover:bg-red-50 transition flex items-center gap-2 text-sm">
            Trouver un artisan
            <ArrowRight size={17} />
          </button>

        </div>

        <div className="absolute -right-12 -bottom-24 w-64 h-64 border-[35px] border-white/10 rounded-full" />

        <div className="absolute right-10 top-10 text-white/10">
          <Wrench size={120} />
        </div>

      </div>

      {/* SERVICES */}
      <div id="categories" className="bg-white rounded-2xl p-5 shadow-sm">

        <div className="flex justify-between items-center mb-5">

          <div>
            <h2 className="font-bold text-lg">
              Nos services
            </h2>

            <p className="text-xs text-gray-400 mt-1">
              Quel service recherchez-vous ?
            </p>
          </div>

          <button className="text-[#D32F2F] text-sm font-semibold flex items-center gap-1">
            Voir tout
            <ChevronRight size={17} />
          </button>

        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">

          {/* LOADING */}
          {loading ? (
            Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="border border-gray-100 rounded-xl p-4 animate-pulse"
              >
                <div className="w-12 h-12 rounded-xl mx-auto bg-gray-200" />

                <div className="h-3 w-20 bg-gray-200 rounded mx-auto mt-4" />
              </div>
            ))

          ) : error ? (

            /* ERROR */
            <div className="col-span-full text-center py-6">

              <p className="text-sm text-red-500">
                {typeof error === "string"
                  ? error
                  : error.message || "Impossible de charger les catégories."}
              </p>

              <button
                onClick={() => dispatch(fetchCategories() as any)}
                className="text-sm text-[#D32F2F] font-semibold mt-3 hover:underline"
              >
                Réessayer
              </button>

            </div>

          ) : categories?.length > 0 ? (

            /* CATEGORIES */
            categories.map((service: any) => {

              const Icon =
                categoryIcons[service.slug?.toLowerCase()] || Wrench;

              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() =>
                    navigate(`/dashboard/categories/${service.id}/services`, {
                      state: { categoryName: service.name },
                    })
                  }
                  className="border border-gray-100 rounded-xl p-4 hover:border-red-200 hover:bg-red-50/40 transition text-center"
                >

                  <div className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center bg-red-50 text-[#D32F2F]">
                    <Icon size={24} />
                  </div>

                  <p className="font-semibold text-sm mt-3">
                    {service.name}
                  </p>

                </button>
              );
            })

          ) : (

            /* EMPTY */
            <p className="col-span-full text-center text-gray-400 text-sm py-6">
              Aucune catégorie disponible.
            </p>

          )}

        </div>

      </div>

      {/* CREATE REQUEST */}
      <div className="bg-white rounded-2xl p-5 shadow-sm">

        <div className="flex items-center gap-3">

          <div className="w-11 h-11 bg-red-100 text-[#D32F2F] rounded-full flex items-center justify-center">
            <User size={21} />
          </div>

          <div>
            <p className="font-bold text-sm">
              Vous avez un projet ?
            </p>

            <p className="text-xs text-gray-400">
              Expliquez-nous votre besoin.
            </p>
          </div>

        </div>

        <button className="mt-4 w-full border border-gray-200 bg-gray-50 rounded-xl p-4 text-left text-sm text-gray-400 hover:bg-gray-100 transition">
          Décrivez le travail que vous souhaitez réaliser...
        </button>

        <div className="flex justify-between items-center mt-4 pt-3 border-t">

          <span className="text-xs text-gray-400">
            Demande de devis personnalisée
          </span>

          <button className="bg-[#D32F2F] text-white rounded-xl px-4 py-2.5 text-sm font-semibold flex items-center gap-2 hover:bg-red-800">
            <Plus size={17} />
            Créer une demande
          </button>

        </div>

      </div>

      {/* ARTISANS FEED */}
      {/*
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        Contenu des artisans recommandé à réactiver ici.
      </div>
      */}

    </MainLayout>
  );
}

export default Home;
