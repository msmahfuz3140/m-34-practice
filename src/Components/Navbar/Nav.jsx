import React from 'react';
import Nav2 from './Nav2';

const navLinks = [
    {
        id: 1,
        name: "Home",
        path: "/"
    },
    {
        id: 2,
        name: "About",
        path: "/about"
    },
    {
        id: 3,
        name: "Services",
        path: "/services"
    },
    {
        id: 4,
        name: "Portfolio",
        path: "/portfolio"
    },
    {
        id: 5,
        name: "Blog",
        path: "/blog"
    },
    {
        id: 6,
        name: "Contact",
        path: "/contact"
    }
];


const Nav = () => {
    return (
        <nav className='flex mx-8 items-center justify-between'>
            
            <h1 className='text-2xl font-bold'>My Website</h1>
            <ul className='flex gap-5 font-semibold mt-5'>
                {
                    navLinks.map(route => <Nav2 key={route.id} route={route}></Nav2>)
                }
            </ul>
            {/* <ul className='flex gap-5 font-semibold'>
                <li><a href="/">Home</a></li>
                <li><a href="/about">About</a></li>
                <li><a href="/blog">Blog</a></li>
                <li><a href="/contact">Contact</a></li>
            </ul> */}
            <button className='btn btn-secondary btn-soft'>Login</button>
        </nav>
    );
};

export default Nav;