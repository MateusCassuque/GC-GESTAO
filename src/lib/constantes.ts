import { useUserStore } from "@/store"
import { Store, Wallet, Users2, Box, ShoppingCart, BikeIcon, LayoutDashboard, Users, CreditCard } from "lucide-react"


export const sidebarItems = {
  STORE_OWNER: [
    // { label: "Eu", href: "/perfil", icon: LayoutDashboard },
    { label: "Painel", href: "/perfil", icon: LayoutDashboard },
    { label: "Team", href: "/parceiros", icon: Users2 },
    { label: "Stock", href: "/products", icon: Box },
    // { label: "E-Stock", href: "/deliveryStock", icon: BikeIcon },

    { label: "Encomendas", href: "/orders", icon: ShoppingCart },
    { label: "Finanças", href: "/finances", icon: Wallet },

    { label: "Loja", href: "/store/products", icon: Store },
  ],

  CUSTOMER: [
    // { label: "Eu", href: "/perfil", icon: LayoutDashboard },
    { label: "Painel", href: "/perfil", icon: LayoutDashboard },
    { label: "Compras", href: "/orders/customer", icon: ShoppingCart },
    { label: "Loja", href: "/store/products", icon: Store },
  ],

  DELIVERY: [
    // { label: "Eu", href: "/perfil", icon: LayoutDashboard },
    { label: "Painel", href: "/perfil", icon: Store },
    { label: "stock", href: `/parceiros/e-stock`, icon: Box },
    // { label: "Pedidos", href: "/orders", icon: ShoppingCart },
    // { label: "Finanças", href: "/finances", icon: Wallet },

  ],

  STORE_SALES: [
    // { label: "Eu", href: "/perfil", icon: LayoutDashboard },
    { label: "Painel", href: "/perfil", icon: Store },
    { label: "Encomendas", href: "/orders", icon: ShoppingCart },
    // { label: "Pedidos", href: "/orders", icon: ShoppingCart },
    // { label: "Finanças", href: "/finances", icon: Wallet },

  ],

  ADMIN: [
    { label: "Painel", href: "/perfil", icon: LayoutDashboard },
    { label: "users", href: "/parceiros", icon: Users },
    // { label: "Stock", href: "/products", icon: Box },

    // { label: "Encomendas", href: "/orders", icon: ShoppingCart },
    { label: "Finanças", href: "/payments", icon: CreditCard },

    { label: "Lojas", href: "/admin/stores", icon: Store },
  ],
}
