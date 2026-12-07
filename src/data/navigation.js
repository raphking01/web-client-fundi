import {
  Home, Search, ClipboardList, Heart, MessageCircle,
} from "lucide-react";

export const navigation = [
  { name: "Accueil", icon: Home, to: "/dashboard" },
//   { name: "Trouver un artisan", icon: Search, to: "/dashboard/artisans" },
  { name: "Mes demandes", icon: ClipboardList, to: "/dashboard/requests" },
//   { name: "Favoris", icon: Heart, to: "/dashboard/favorites" },
//   { name: "Messages", icon: MessageCircle, to: "/dashboard/messages" },
];