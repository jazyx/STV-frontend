/**
 * src/Routes/Frame.jsx
 */


import React from 'react';
import { Outlet } from "react-router-dom";

import { Menu } from './';

export const Frame = () => {
  return (
    <>
      {/* <Menu /> */}
      <div id="outlet">
        <Outlet />
      </div>
    </>
  )
}