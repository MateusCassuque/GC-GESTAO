'use client'

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { IUser, } from "@/types"
import { ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown, ClipboardPlus, ExternalLink, Loader2, MoreHorizontal, Trash2 } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export const columnsUser: ColumnDef<IUser>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Selecionar Tudo"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Selecionar Linha"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "name",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Nome
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    cell: ({ row }) => {
      // const user = row.original
      return (
        <>
          <div className="uppercase">{row.getValue('name')}</div>
          {/* <div className="text-sm text-muted-foreground">{`${casa.address.pais},${casa.address.provincia},${casa.address.municipio}, ${casa.address.comuna},${casa.address.bairro},${casa.address.rua}`} </div> */}
        </>
      )
    },
  },
 
  {
    accessorKey: "status",
    header: () => <div className="">Status</div>,
    cell: ({ row }) => {
      return <div className="">{row.getValue('status')}</div>
    },
  },
  {
    accessorKey: "role",
    header: () => <div className="text-right ">Tipo</div>,
    cell: ({ row }) => {
      const user = row.original

      return <div className="text-right  font-medium">{user.role}</div>
    },
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const casa = row.original

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-2 w-4 p-0">
              <span className="sr-only">Abri menu</span>
              <MoreHorizontal className="h-4 w-8" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Acçoes</DropdownMenuLabel>
            <Link href={`/auth/home/${casa.id}`}>
              <DropdownMenuItem>
                <ExternalLink className="w-4 h-4 mx-2 text-primary" />
                Ver
              </DropdownMenuItem>
            </Link>

            <Link href={`/auth/home/settings/${casa.id}`}>
              <DropdownMenuItem>
                <ClipboardPlus className="w-4 h-4 mx-2 text-primary" />
                Definições
              </DropdownMenuItem>
            </Link>

            {/* <DropdownMenuItem className=""
              onClick={() => {
                CasaDelete(casa.id).then(res => {
                  if (!(res instanceof Error)) {
                    window.location.reload()
                  }
                })
              }}
            >
              <Trash2 className="w-4 h-4 mx-2 text-red-700" />
              Eliminar
            </DropdownMenuItem> */}
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]

// export const columnsRecarga: ColumnDef<IRecarga>[] = [
//   {
//     id: "select",
//     header: ({ table }) => (
//       <Checkbox
//         checked={
//           table.getIsAllPageRowsSelected() ||
//           (table.getIsSomePageRowsSelected() && "indeterminate")
//         }
//         onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
//         aria-label="Selecionar Tudo"
//       />
//     ),
//     cell: ({ row }) => (
//       <Checkbox
//         checked={row.getIsSelected()}
//         onCheckedChange={(value) => row.toggleSelected(!!value)}
//         aria-label="Selecionar Linha"
//       />
//     ),
//     enableSorting: false,
//     enableHiding: false,
//   },
//   {
//     accessorKey: "name",
//     header: ({ column }) => {
//       return (
//         <Button
//           variant="ghost"
//           onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
//         >
//           Nome
//           <ArrowUpDown className="ml-2 h-4 w-4" />
//         </Button>
//       )
//     },
//     cell: ({ row }) => {
//       const recarga = row.original
//       return (
//         <>
//           <div className="uppercase">{recarga.name}</div>
//           <div className="text-sm text-muted-foreground">{`saldo: ${recarga.user?.balance}`} </div>
//         </>
//       )
//     },
//   },
//   {
//     accessorKey: "amount",
//     header: "Valor",
//     cell: ({ row }) => {
//       const recarga = row.original

//       return (
//         <div className="font-medium">{`${recarga.amount.toLocaleString()} Kz`}</div>
//       )
//     },
//   },
//   {
//     accessorKey: "status",
//     header: () => <div className="">Status</div>,
//     cell: ({ row }) => {
//       return <div className="">{row.getValue('status')}</div>
//     },
//   },
//   {
//     accessorKey: "method",
//     header: () => <div className="text-right ">Tipo</div>,
//     cell: ({ row }) => {
//       const user = row.original

//       return <div className="text-right  font-medium">{user.method}</div>
//     },
//   },
//   {
//     id: "actions",
//     enableHiding: false,
//     cell: ({ row }) => {
//       const casa = row.original

//       return (
//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <Button variant="ghost" className="h-2 w-4 p-0">
//               <span className="sr-only">Abri menu</span>
//               <MoreHorizontal className="h-4 w-8" />
//             </Button>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent align="end">
//             <DropdownMenuLabel>Acçoes</DropdownMenuLabel>
//             <Link href={`/wallet/recargas/${casa.id}`}>
//               <DropdownMenuItem>
//                 <ExternalLink className="w-4 h-4 mx-2 text-primary" />
//                 Ver
//               </DropdownMenuItem>
//             </Link>

//             {/* <Link href={`/auth/home/settings/${casa.id}`}>
//               <DropdownMenuItem>
//                 <ClipboardPlus className="w-4 h-4 mx-2 text-primary" />
//                 Definições
//               </DropdownMenuItem>
//             </Link> */}

//             {/* <DropdownMenuItem className=""
//               onClick={() => {
//                 CasaDelete(casa.id).then(res => {
//                   if (!(res instanceof Error)) {
//                     window.location.reload()
//                   }
//                 })
//               }}
//             >
//               <Trash2 className="w-4 h-4 mx-2 text-red-700" />
//               Eliminar
//             </DropdownMenuItem> */}
//           </DropdownMenuContent>
//         </DropdownMenu>
//       )
//     },
//   },
// ]
