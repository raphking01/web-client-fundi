import { User, Settings, LogOut } from "lucide-react";
import { navigation } from "../data/navigation";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { getUserDisplayInfo } from "../utils/userDisplay";

export default function LeftSidebar({ active, setActive }) {
  const user = useSelector((state) => state.auth.user);
  const { displayName, secondaryInfo, role, initials } =
    getUserDisplayInfo(user);

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-[90px] space-y-5">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 shrink-0 rounded-full bg-red-100 text-[#D32F2F] flex items-center justify-center font-bold text-lg">
              {initials}
            </div>
            <div className="min-w-0">
              <h3 className="truncate font-bold">{displayName}</h3>
              <p className="truncate text-xs text-gray-400">
                {secondaryInfo || "Votre espace client"}
              </p>
            </div>
          </div>
          <div className="border-t mt-4 pt-3">
            <p className="text-xs text-gray-400">Compte {role}</p>
            <p className="truncate text-sm font-semibold">
              {secondaryInfo || displayName}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-3 shadow-sm">
          <p className="text-xs uppercase font-bold text-gray-400 px-3 py-3">
            Menu principal
          </p>
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                end
                to={item.to}
                onClick={() => setActive(item.name)}
                className={({ isActive }) =>
                  `w-full flex items-center gap-3 px-3 py-3 rounded-xl mb-1 text-sm font-medium transition ${
                    isActive || active === item.name
                      ? "bg-red-50 text-[#D32F2F]"
                      : "text-gray-600 hover:bg-gray-50"
                  }`
                }
              >
                <Icon size={20} />
                {item.name}
              </NavLink>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl p-3 shadow-sm">
          <p className="text-xs uppercase font-bold text-gray-400 px-3 py-3">
            Paramètres
          </p>
          <button className="flex items-center gap-3 p-3 w-full text-sm text-gray-600 hover:bg-gray-50 rounded-xl">
            <User size={19} /> Mon profil
          </button>
          <button className="flex items-center gap-3 p-3 w-full text-sm text-gray-600 hover:bg-gray-50 rounded-xl">
            <Settings size={19} /> Paramètres
          </button>
          <button className="flex items-center gap-3 p-3 w-full text-sm text-gray-600 hover:bg-gray-50 rounded-xl">
            <LogOut size={19} /> Déconnexion
          </button>
        </div>

        <p className="text-xs text-gray-400 px-3">
          À propos · Confidentialité · Conditions
          <br /> © 2026 Fundi RDC
        </p>
      </div>
    </aside>
  );
}