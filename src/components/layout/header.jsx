import { Link, NavLink } from 'react-router-dom';
//import './header.css'
import { Menu } from 'antd';
import { AppstoreOutlined, AudioOutlined, HomeOutlined } from '@ant-design/icons';
import { useState } from 'react';

const Header = () => {
    const [current, setCurrent] = useState('');
    const onClick = e => {
        console.log('click ', e);
        setCurrent(e.key);
    };
    const items = [
        {
            label: <Link to="/">Home</Link>,
            key: 'home',
            icon: <HomeOutlined />,
        },
        {
            label: <Link to="users">Users </Link>,
            key: 'users',
            icon: <AppstoreOutlined />,
        },
        {
            label: <Link to='books'>Books</Link>,
            key: 'books',
            icon: <AudioOutlined />,
        },
        {
            title: 'Action',
            key: 'action',
        },
    ];
    return (
        <Menu onClick={onClick}
            selectedKeys={[current]}
            mode="horizontal"
            items={items} />

    )
}

export default Header;