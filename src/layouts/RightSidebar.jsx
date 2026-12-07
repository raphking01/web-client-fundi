import { MapPin, CheckCircle } from "lucide-react";
import { artisans } from "../data/artisans";

export default function RightSidebar() {
  return (
    <aside className="hidden xl:block">
      <div className="sticky top-[90px] space-y-5">
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <MapPin size={19} className="text-[#D32F2F]" />
            <h3 className="font-bold text-sm">Votre localisation</h3>
          </div>
          <p className="text-sm font-semibold">Kinshasa, RDC</p>
          <p className="text-xs text-gray-400 mt-1">
            Localisez les artisans proches de vous.
          </p>
          <button className="text-[#D32F2F] text-xs font-bold mt-3">
            Modifier ma localisation
          </button>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-bold text-sm mb-4">Artisans disponibles</h3>
          <div className="space-y-4">
            {artisans.map((artisan) => (
              <div key={artisan.name} className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold ${artisan.color}`}>
                  {artisan.initials}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold">{artisan.name}</p>
                  <p className="text-xs text-gray-400">{artisan.profession}</p>
                </div>
                <span className={`w-2.5 h-2.5 rounded-full ${artisan.online ? "bg-green-500" : "bg-gray-300"}`} />
              </div>
            ))}
          </div>
          <button className="w-full mt-5 border border-gray-200 rounded-xl py-2.5 text-xs font-semibold hover:bg-gray-50">
            Voir tous les artisans
          </button>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-bold text-sm mb-4">Conseils Fundi</h3>
          <div className="bg-red-50 rounded-xl p-4">
            <div className="w-9 h-9 rounded-lg bg-red-100 text-[#D32F2F] flex items-center justify-center mb-3">
              <CheckCircle size={19} />
            </div>
            <h4 className="font-bold text-sm">Choisissez un artisan vérifié</h4>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed">
              Consultez les profils, les avis et les réalisations avant de confier votre projet.
            </p>
          </div>
        </div>

        <div className="px-3 text-xs text-gray-400 leading-6">
          <p>Fundi RDC · À propos</p>
          <p>Centre d'aide · Conditions d'utilisation</p>
          <p>Politique de confidentialité</p>
          <p className="mt-2">© 2026 Fundi. Tous droits réservés.</p>
        </div>
      </div>
    </aside>
  );
}