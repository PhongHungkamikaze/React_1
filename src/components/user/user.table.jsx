import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { message, Popconfirm, Space, Table, Tag } from 'antd';
import UpdateUserModal from './update.user.modal';
import { useState } from 'react';
import ViewUserModal from './view.user.modal';
import { deleteUserAPI } from '../../services/api.service';
const UserTable = (props) => {
    const [isModalViewOpen, setIsModalViewOpen] = useState(false);
    const [isModalUpdateOpen, setIsModalUpdateOpen] = useState(false);
    const [dataUpdate, setDataUpdate] = useState(null);
    const { dataUsers, loadUser } = props;

    const confirm = e => {
        console.log(e);
        message.success('Click on Yes');
    };
    const cancel = e => {
        console.log(e);
        message.error('Click on No');
    };

    const handleDeleteUser = async (_id) => {
        await deleteUserAPI(_id);
        loadUser();
        message.success("Delete user successfully");
    }
    const columns = [
        {
            title: "STT",
            render: (_, record, index) => {
                return (
                    <>
                        {index + 1}
                    </>
                )
            }
        },
        {
            title: 'ID',
            dataIndex: '_id',
            render: (_, record) => {
                return (
                    <div onClick={() => {

                        setIsModalViewOpen(true);
                        setDataUpdate(record);
                    }}>
                        <a herf="#">{record._id}</a>
                    </div>

                )
            }
        },
        {
            title: 'Full Name',
            dataIndex: 'fullName',

        },
        {
            title: 'Email',
            dataIndex: 'email',
        },
        {
            title: 'Action',
            key: 'action',
            render: (_, record) => (
                <div style={{ display: 'flex', gap: '20px' }}>
                    <EditOutlined
                        onClick={() => {
                            setIsModalUpdateOpen(true);
                            setDataUpdate(record);

                        }}
                        style={{ cursor: 'pointer', color: 'orange' }} />
                    <Popconfirm
                        title="Delete the task"
                        description="Are you sure to delete this task?"
                        onConfirm={() => handleDeleteUser(record._id)}
                        onCancel={cancel}
                        okText="Yes"
                        cancelText="No"
                    >
                        <DeleteOutlined
                            style={{ cursor: 'pointer', color: "red" }} />
                    </Popconfirm>

                </div>
            ),
        }


    ];



    return (<>
        <Table
            columns={columns}
            dataSource={dataUsers}
            rowKey="_id"
            pagination={
                {
                    current: current,
                    pageSize: pageSize,
                    showSizeChanger: true,
                    total: total,
                    showTotal: (total, range) => { return (<div> {range[0]}-{range[1]} trên {total} rows</div>) }
                }} />
        <UpdateUserModal
            loadUser={props.loadUser}
            dataUpdate={dataUpdate}
            setDataUpdate={setDataUpdate}
            isModalUpdateOpen={isModalUpdateOpen}
            setIsModalUpdateOpen={setIsModalUpdateOpen} />
        < ViewUserModal
            dataUpdate={dataUpdate}
            setDataUpdate={setDataUpdate}
            isModalViewOpen={isModalViewOpen}
            setIsModalViewOpen={setIsModalViewOpen}
            loadUser={props.loadUser} />
    </>)


}

export default UserTable;