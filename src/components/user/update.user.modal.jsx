import { useEffect, useState } from "react";
import { Button, Flex, Input, Modal, notification } from 'antd';
import { createUserAPI, updateUserAPI } from "../../services/api.service";
const UpdateUserModal = (props) => {
    const { isModalUpdateOpen, setIsModalUpdateOpen, dataUpdate, setDataUpdate, loadUser } = props;
    const [fullName, setFullName] = useState("");
    const [id, setID] = useState("");
    const [phone, setPhone] = useState("");

    useEffect(() => {
        if (dataUpdate) {
            setID(dataUpdate._id);
            setFullName(dataUpdate.fullName);
            setPhone(dataUpdate.phone);
        }
    }, [dataUpdate])
    const handleCLickBtn = async () => {
        const res = await updateUserAPI(id, fullName, phone);
        if (res && res.data) {
            notification.success({
                message: "Update user successfully",
                description: "Cap nhat thanh cong"
            })
            resetAndCloseModal();
            await loadUser();
        }
        else {
            notification.error({
                message: "Error update user",
                description: JSON.stringify(res.message)

            })
        }

    }
    const resetAndCloseModal = () => {
        setIsModalUpdateOpen(false);
        setID("");
        setFullName("");
        setPhone("");
        setDataUpdate(null)
    }
    return (
        <Modal title="Upadte a User"
            open={isModalUpdateOpen}
            onOk={() => handleCLickBtn()}
            onCancel={() => resetAndCloseModal()}
            maskClosable={false}
            okText="Save">
            <div style={{ display: "flex", gap: "15px", flexDirection: "column" }}>
                <div>
                    <span>ID</span>
                    <Input
                        disabled
                        value={id} />
                </div>
                <div>
                    <span>FullName</span>
                    <Input
                        onChange={(event) => { setFullName(event.target.value) }}
                        value={fullName} />
                </div>
                <div>
                    <span>Phone number</span>
                    <Input
                        onChange={(event) => { setPhone(event.target.value) }}
                        value={phone} />
                </div >
            </div>
        </Modal >
    )
}

export default UpdateUserModal; 