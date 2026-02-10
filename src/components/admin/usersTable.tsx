'use client'

import { IUser } from "@/types"
import { TabUSers } from "../table"

interface IUsersT {
    users: IUser[]
}

export const UsersTable: React.FC<IUsersT> = ({ users }) => {

    return (
        <TabUSers users={users}/>
    )
}