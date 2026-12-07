import { X, User, Settings, LogOut } from "lucide-react";
import { navigation } from "../data/navigation";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { getUserDisplayInfo } from "../utils/userDisplay";

export default function MobileSidebar({ open, onClose, active, setActive }) {
  const user = useSelector((state) => state.auth.user);
  const { displayName, secondaryInfo, initials } = getUserDisplayInfo(user);

  return (
    <>
      {open && (
        <div
          onClick={onClose}
          aria-hidden="true"
          className="fixed inset-0 bg-black/40 z-[60] lg:hidden"
        />
      )}

      <aside
        id="mobile-sidebar"
        aria-hidden={!open}
        className={`fixed top-[70px] left-0 bottom-0 w-[280px] bg-white z-[70] shadow-xl transform transition-transform duration-300 lg:hidden overflow-y-auto ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-4 space-y-5">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer le menu"
              className="p-2 rounded-lg hover:bg-gray-100 text-gray-500"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
            <div className="w-12 h-12 shrink-0 rounded-full bg-red-100 text-[#D32F2F] flex items-center justify-center font-bold">
              {initials}
            </div>
            <div className="min-w-0">
              <h3 className="truncate font-bold">{displayName}</h3>
              <p className="truncate text-xs text-gray-400">
                {secondaryInfo || "Votre espace client"}
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs uppercase font-bold text-gray-400 px-3 mb-3">
              Menu principal
            </p>
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  end
                  to={item.to}
                  onClick={() => {
                    setActive(item.name);
                    onClose();
                  }}
                  className={({ isActive }) =>
                    `w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-1 text-sm font-medium ${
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

          <div>
            <p className="text-xs uppercase font-bold text-gray-400 px-3 mb-3">
              Paramètres
            </p>
            <button className="flex items-center gap-3 p-3 w-full text-sm text-gray-600">
              <User size={19} /> Mon profil
            </button>
            <button className="flex items-center gap-3 p-3 w-full text-sm text-gray-600">
              <Settings size={19} /> Paramètres
            </button>
            <button className="flex items-center gap-3 p-3 w-full text-sm text-red-600">
              <LogOut size={19} /> Déconnexion
            </button>
          </div>

          <p className="text-xs text-gray-400 px-3">© 2026 Fundi RDC</p>
        </div>
      </aside>
    </>
  );
}