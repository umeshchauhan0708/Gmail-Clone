import React from 'react'
import { Outlet } from 'react-router-dom'; // Ensure this is imported

import Sidebar from './Sidebar'; // Adjust the path if necessary


const Body = () => {
  return (
    <div className='flex'>
      <Sidebar/>
      <Outlet/>
    </div>
  );
};

export default Body
