import { LayoutDashboard, Briefcase, FolderOpenDot, Store, BriefcaseBusiness, Users, Wallet, MessageSquareMore, Users2, Box, ShoppingCart } from "lucide-react";

export const sidebarItems = {
  STORE_OWNER: [
    // { label: "Eu", href: "/perfil", icon: LayoutDashboard },
    { label: "Loja", href: "/perfil", icon: Store },
    { label: "Parceiros", href: "/parceiros", icon: Users2 },
    { label: "Produtos", href: "/products", icon: Box },
    { label: "Pedidos", href: "/orders", icon: ShoppingCart },
    { label: "Finanças", href: "/finances", icon: Wallet },

  ],

  // CLIENTE: [
  //   { label: "Eu", href: "/perfil", icon: LayoutDashboard },
  //   { label: "Projetos", href: "/settings/projetos", icon: Briefcase },
  //   // { label: "Contratados", href: "/settings/freelas", icon: MessageSquare },
  //   { label: "Trabalhos", href: "/projeto/jobs", icon: FolderOpenDot },
  // ],

  ADMIN: [
    // { label: "Dashboard", href: "/perfil", icon: LayoutDashboard },orders
    { label: "Loja", href: "/stores", icon: Store },
    { label: "Parceiros", href: "/parceiros", icon: Users2 },
    { label: "Produtos", href: "/products", icon: Box },
    { label: "Pedidos", href: "/orders", icon: ShoppingCart },
    { label: "Finanças", href: "/finances", icon: Wallet },
    // { label: "", href: "/wallet/recargas", icon: Wallet },
    // { label: "Trabalhos", href: "/projeto/jobs", icon: FolderOpenDot },
  ],
};



// import { IconFactura, IconHome, IconNewInf, IconNewInf2, IconPainel, IconUsers, IconLoja } from "@/components/layout/icons";
// export const MENU_ADMIN_LINKS = [
//   {
//     text: 'Painel',
//     icon: IconPainel,
//     path: '/perfil',
//     linkClass: 'flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground transition-colors hover:text-foreground md:h-8 md:w-8'
//   },

//   // {
//   //   text: 'Novo Cliente',
//   //   icon: IconUserPlus,
//   //   path: '/auth/client/create',
//   // },


//   // {
//   //   text: 'Nova Factura',
//   //   icon: IconNewFactura,
//   //   path: '/auth/dashboard/contas/create',
//   // },

//   {
//     text: 'Meus Projetos',
//     icon: IconNewInf,
//     path: '/settings/projetos',
//   },

//   {
//     text: 'Projetos',
//     icon: IconFactura,
//     path: '/home',
//   },

//   // {
//   //   text: 'Novo Processo',
//   //   icon: IconNewInf,
//   //   path: '/auth/processo/create',
//   // },

//   // {
//   //   text: 'Finanças',
//   //   icon: IconNewInf2,
//   //   path: '/auth/dashboard/contas',
//   // },

//   // {
//   //   text: 'Recursos Humanos',
//   //   icon: IconUsers,
//   //   path: '/auth/user',
//   // },

//   // {
//   //   text: 'Home Cliente',
//   //   icon: IconHome,
//   //   path: '/',
//   //   linkClass: 'flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground transition-colors hover:text-foreground md:h-8 md:w-8'
//   // },
// ]

// export const MENU_CLIENT_LINKS = [
//   {
//     text: 'Painel',
//     icon: IconPainel,
//     path: '/perfil',
//     linkClass: 'flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground transition-colors hover:text-foreground md:h-8 md:w-8'
//   },

//   {
//     text: 'Meus Projetos',
//     icon: IconNewInf,
//     path: '/settings/projetos',
//   },

//   {
//     text: 'Gerir Trabalho',
//     icon: IconUsers,
//     path: '/projeto/jobs',
//   },

//   {
//     text: 'Meus Freelas',
//     icon: IconUsers,
//     path: '/settings/freelas',
//   },
// ]

// export const MENU_FREELA_LINKS = [
//   {
//     text: 'Painel',
//     icon: IconPainel,
//     path: '/perfil',
//     linkClass: 'flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground transition-colors hover:text-foreground md:h-8 md:w-8'
//   },

//   {
//     text: 'Loja',
//     icon: IconLoja,
//     path: '/projeto',
//   },


//   {
//     text: 'Meus Trabalhos',
//     icon: IconFactura,
//     path: '/projeto/jobs',
//   },

//   {
//     text: 'Minhas Propostas',
//     icon: IconFactura,
//     path: '/settings/propostas',
//   },
// ]
