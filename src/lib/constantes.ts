import { Store, Wallet, Users2, Box, ShoppingCart, BikeIcon } from "lucide-react"

export const sidebarItems = {
  STORE_OWNER: [
    // { label: "Eu", href: "/perfil", icon: LayoutDashboard },
    { label: "Painel", href: "/perfil", icon: Store },
    { label: "Team", href: "/parceiros", icon: Users2 },
    { label: "Stock", href: "/products", icon: Box },
    { label: "Stock Entragadores", href: "/deliveryStock", icon: BikeIcon },

    { label: "Pedidos", href: "/orders", icon: ShoppingCart },
    { label: "Finanças", href: "/finances", icon: Wallet },


  ],

  DELIVERY: [
    // { label: "Eu", href: "/perfil", icon: LayoutDashboard },
    { label: "Painel", href: "/perfil", icon: Store },
    // { label: "Produtos", href: "/products", icon: Box },
    // { label: "Pedidos", href: "/orders", icon: ShoppingCart },
    // { label: "Finanças", href: "/finances", icon: Wallet },

  ],

  ADMIN: [
    { label: "Painel", href: "/stores", icon: Store },
    { label: "Team", href: "/parceiros", icon: Users2 },
    { label: "Produtos", href: "/products", icon: Box },
    { label: "Pedidos", href: "/orders", icon: ShoppingCart },
    { label: "Finanças", href: "/finances", icon: Wallet },
  ],
}
