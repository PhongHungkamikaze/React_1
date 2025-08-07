import { Button, Drawer, Input, Modal, notification } from "antd";
import { useEffect, useState } from "react";
import { handleUploadFile, updateUserAvatarAPI } from "../../services/api.service";

const ViewUserModal = (props) => {
    const { isModalViewOpen, setIsModalViewOpen, dataUpdate, setDataUpdate, loadUser } = props;
    const [fullName, setFullName] = useState("");
    const [id, setID] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");

    const [selectedFile, setSelectedFile] = useState(null)
    const [preview, setPreview] = useState(null)
    useEffect(() => {
        if (dataUpdate) {
            setID(dataUpdate._id);
            setFullName(dataUpdate.fullName);
            setPhone(dataUpdate.phone);
            setEmail(dataUpdate.email);
        }
    }, [dataUpdate])
    const resetAndCloseModal = () => {
        setIsModalViewOpen(false);
        setID("");
        setFullName("");
        setEmail("");
        setPhone("");
        setSelectedFile(null);
        setPreview(null);
        setDataUpdate(null)
    }
    const handleOnchangeFile = (event) => {
        if (!event.target.files || event.target.files.length === 0) {
            setSelectedFile(null);
            setPreview(null);
            return
        }

        // I've kept this example simple by using the first image instead of multiple
        const file = event.target.files[0];
        if (file) {
            setSelectedFile(file);
            setPreview(URL.createObjectURL(file));
        }
        console.log("Selected file:", preview);


    }

    const handleUpdateUserAvatar = async () => {
        // step 1: upload file
        const resUpload = await handleUploadFile(selectedFile, "avatar")
        if (resUpload.data) {
            //sucess
            const newAvatar = resUpload.data.fileUploaded
            // step 2: update user
            const resUpdateAvatar = await updateUserAvatarAPI(newAvatar, dataUpdate._id, dataUpdate.fullName, dataUpdate.phone);
            if (resUpdateAvatar.data) {
                resetAndCloseModal();
                notification.success({
                    message: "Update user avatar successfully",
                    description: "Cap nhat avatar thanh cong"
                })
                await loadUser();
            }
            else {
                notification.error({
                    message: "Error update user avatar",
                    description: JSON.stringify(resUpdateAvatar.message)
                })
            }
        }
        else {
            //failed
            notification.error({
                message: "Upload avatar failed",
                description: JSON.stringify(resUpload.message)
            })
            return;
        }
        // step 2: update user
    }
    return (
        <Drawer
            width={"50vw"}
            title="View User"
            closable={{ 'aria-label': 'Close Button' }}
            onClose={() => resetAndCloseModal()}
            open={isModalViewOpen}
        >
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
                        disabled
                        value={fullName} />
                </div>
                <div>
                    <span>Email</span>
                    <Input
                        disabled
                        value={email} />
                </div>
                <div>
                    <span>Phone number</span>
                    <Input
                        disabled
                        value={phone} />
                </div >
                <div>
                    <div style={{
                        marginTop: "10px",
                        height: "fit-content",
                        width: "150px",
                        border: "1px solid #ccc"
                    }
                    }>
                        {dataUpdate?.avatar && (
                            <img
                                style={{ height: "100%", width: "100%" }}
                                src={`http://localhost:8080/images/avatar/${dataUpdate.avatar}`}
                                alt="avatar"
                            />
                        )}
                    </div>
                    <div>
                        <label htmlFor="btnUpload" style={{
                            display: "block",
                            width: "fit-content",
                            marginTop: "15px",
                            padding: "5px 10px",
                            cursor: "pointer",
                            background: "yellowgreen",
                            borderRadius: "5px",
                        }}>Upload Avatar</label>
                        <input id="btnUpload"
                            type='file'
                            hidden
                            //onChange={handleOnchangeFile} 
                            onChange={(event) => handleOnchangeFile(event)} />
                    </div>
                    {preview &&
                        <>
                            <div style={{
                                marginTop: "10px",
                                height: "fit-content",
                                width: "150px",
                                border: "1px solid #ccc"
                            }
                            }>
                                <img
                                    style={{ height: "100%", width: "100%" }}
                                    src={preview}
                                    alt="avatar"
                                />
                            </div>
                            <Button type="primary"
                                onClick={() => handleUpdateUserAvatar()}>Save</Button>
                        </>
                    }
                </div>
            </div>
        </Drawer>
    )
}

export default ViewUserModal;