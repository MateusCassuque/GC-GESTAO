import { IUser } from "@/types"
import { TabelaDeDados } from "../tableModel"
import { columnsUser } from "../colunas"

interface ITabCasasProps {
  users: IUser[]
}

export const TabUSers: React.FC<ITabCasasProps> = ({ users }) => {

  return (
    <div className="mx-4 mt-10 mb-20">
      <TabelaDeDados
        colunaModel={columnsUser}
        listaDeDados={users}
        filtrarColunaPor="name"
      />
    </div>
  )
}