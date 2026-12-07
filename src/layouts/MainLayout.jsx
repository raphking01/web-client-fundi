import { useState, useEffect } from "react";
import Header from "./Header";
import MobileSidebar from "./MobileSidebar";
import LeftSidebar from "./LeftSidebar";
import RightSidebar from "./RightSidebar";
import { useLocation } from "react-router-dom";
import { navigation } from "../data/navigation";

export default function MainLayout({ children, active, setActive }) {
  const [search, setSearch] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const currentActive =
    navigation.find((item) => item.to === pathname)?.name ?? active;

  // Fermer avec Échap + bloquer le scroll quand menu ouvert
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  // Fermer automatiquement en desktop
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => e.matches && setMobileMenuOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F6F8] text-gray-800">
      <Header
        search={search}
        setSearch={setSearch}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <MobileSidebar
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        active={currentActive}
        setActive={setActive}
      />

      <main className="pt-[90px] max-w-[1600px] mx-auto px-4 lg:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[250px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(450px,1fr)_320px] gap-6">
          <LeftSidebar active={currentActive} setActive={setActive} />

          {/* CONTENU CENTRAL INJECTÉ */}
          <section className="min-w-0 space-y-5">{children}</section>

          <RightSidebar />
        </div>
      </main>
    </div>
  );
}