import { useEffect, useState } from "react";
import UserForm from "../components/user/user.form"
import UserTable from "../components/user/user.table"
import { fetchAllUsersAPI } from "../services/api.service";

const UserPage = () => {
    const [dataUsers, setDataUsers] = useState([]);

    useEffect(() => {
        loadUser();
    }, [])
    const loadUser = async () => {
        const res = await fetchAllUsersAPI();
        setDataUsers(res.data.result);
    }
    return (
        <div>
            <div pading="20px">
                <UserForm
                    loadUser={loadUser} />
                <UserTable
                    dataUsers={dataUsers}
                    loadUser={loadUser} />
            </div>
        </div>
    )
}

export default UserPage