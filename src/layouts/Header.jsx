import { Search, Bell, MessageCircle, Menu } from "lucide-react";
import { useSelector } from "react-redux";
import { getUserDisplayInfo } from "../utils/userDisplay";

export default function Header({ search, setSearch, mobileMenuOpen, setMobileMenuOpen }) {
  const user = useSelector((state) => state.auth.user);
  const { displayName, secondaryInfo, role, initials } =
    getUserDisplayInfo(user);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-[70px] bg-white border-b border-gray-200 flex items-center justify-between gap-3 px-4 lg:px-8">
      {/* GAUCHE : burger + logo */}
      <div className="flex items-center gap-3 lg:w-[260px]">
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-sidebar"
          className="lg:hidden bg-gray-100 hover:bg-gray-200 active:bg-gray-300 rounded-xl p-2.5 transition"
        >
          <Menu size={22} />
        </button>

        <div className="bg-[#D32F2F] w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-xl shrink-0">
          F
        </div>
        <span className="text-2xl font-extrabold text-[#D32F2F]">Fundi</span>
      </div>

      <div className="hidden md:flex flex-1 max-w-xl relative">
        <Search className="absolute left-4 top-3 text-gray-400" size={19} />
        <input
          type="text"
          placeholder="Rechercher un artisan, un service..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-gray-100 rounded-full py-3 pl-12 pr-5 outline-none focus:ring-2 focus:ring-red-100"
        />
      </div>

      <div className="flex items-center gap-3">
        <button className="relative bg-gray-100 hover:bg-gray-200 rounded-full p-3">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        <button className="bg-gray-100 hover:bg-gray-200 rounded-full p-3">
          <MessageCircle size={20} />
        </button>

        <div className="flex items-center gap-2 ml-2 cursor-pointer">
          <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-[#D32F2F] font-bold">
            {initials}
          </div>
          <div className="hidden lg:block">
            <p className="max-w-40 truncate text-sm font-semibold">{displayName}</p>
            <p className="max-w-40 truncate text-xs text-gray-400">
              {secondaryInfo || role}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}