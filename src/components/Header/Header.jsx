import React from 'react';
import { NavLink } from 'react-router';

const Header = () => {
    return (
        <div>
            <h2>This Is header</h2>
            <nav className='space-x-7'>
                <NavLink className={({isActive})=> isActive ? 'text-green-600' : ''} to='/'>Home</NavLink>
                <NavLink className={({isActive})=> isActive ? 'text-green-600' : ''} to='mobiles'>Mobiles</NavLink>
                <NavLink className={({isActive})=> isActive ? 'text-green-600' : ''} to='laptops'>Laptops</NavLink>
                <NavLink className={({isActive})=> isActive ? 'text-green-600' : ''} to='users'>Users</NavLink>
            </nav>
        </div>
    );
};

export default Header;