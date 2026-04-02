import React from 'react';

const Nav2 = ({route}) => {
    return (
        <li><a href={route.path}>{route.name}</a></li>
    );
};

export default Nav2;