import { useUserStore } from "@/store"
import { Store, Wallet, Users2, Box, ShoppingCart, BikeIcon, LayoutDashboard, Users, CreditCard } from "lucide-react"


export const sidebarItems = {
  STORE_OWNER: [
    { label: "Painel", href: "/perfil", icon: LayoutDashboard },
    { label: "Team", href: "/parceiros", icon: Users2 },
    { label: "Stock", href: "/products", icon: Box },
    // { label: "E-Stock", href: "/deliveryStock", icon: BikeIcon },

    { label: "Encomendas", href: "/orders", icon: ShoppingCart },
    { label: "Finanças", href: "/finances", icon: Wallet },

    { label: "Loja", href: "/store/products", icon: Store },
  ],

  CUSTOMER: [
    { label: "Compras", href: "/perfil", icon: ShoppingCart },
    { label: "Loja", href: "/store/products", icon: Store },
  ],

  DELIVERY: [
    { label: "Painel", href: "/perfil", icon: Store },
    { label: "stock", href: `/parceiros/e-stock`, icon: Box },

  ],

  STORE_SALES: [
    { label: "Painel", href: "/perfil", icon: Store },
    // { label: "Encomendas", href: "/orders", icon: ShoppingCart },
    // { label: "Pedidos", href: "/orders", icon: ShoppingCart },

  ],

  ADMIN: [
    { label: "Painel", href: "/perfil", icon: LayoutDashboard },
    { label: "users", href: "/parceiros", icon: Users },
    { label: "Finanças", href: "/payments", icon: CreditCard },
    { label: "Lojas", href: "/admin/stores", icon: Store },
  ],
}
