import React, { useEffect } from 'react';

import { IoCartOutline } from "react-icons/io5";

const ERROR_STYLES = {
  authsuccess: {
    background: '#d1e7dd',
    color: '#0f5132',
    fontSize: '17px',
    border: '1px dashed #0f5132',
  },
  cartsuccess: {
    icon: <IoCartOutline size={30} />,
    background: '#d1e7dd',
    color: '#0f4951',
    fontSize: '13px',
    border: '1px dashed #0f5132',
  },
  postsuccess: {
    background: '#d1e7dd',
    color: '#0f5132',
    fontSize: '12px',
    border: '1px dashed #0f5132',
  },
  autherror: {
    background: '#f8d7da',
    color: '#842029',
    fontSize: '15px',
    border: '1px dashed #842029',
  },
  carterror: {
    icon: <IoCartOutline size={30} />,
    background: '#f8d7da',
    color: '#842029',
    fontSize: '13px',
    border: '1px dashed #842029',
  },
  posterror: {
    background: '#f8d7da',
    color: '#842029',
    border: '1px dashed #842029',
  },
  danger: {
    background: '#fff3cd',
    color: '#664d03',
    border: '1px dashed #664d03',
  },
  info: {
    background: '#cff4fc',
    color: '#055160',
    border: '1px dashed #055160',
  },
};

export const Error = ({ type = 'info', message, onClose }) => {
  if (!message) return null;

  const currentStyle = ERROR_STYLES[type] || ERROR_STYLES.info;

  return (
    <div
      style={{
        background: currentStyle.background,
        color: currentStyle.color,
        width:  '100%',
        margin: '0 auto',
        padding: '15px 10px',
        border: currentStyle.border,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
        textAlign: 'center',
        transition: 'all 0.3s ease',
        zIndex: 1000,
      }}
      role="alert"
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '5px'
      }}>
        <span>{currentStyle.icon}</span>
        <span style={{
          fontSize: currentStyle.fontSize,
          padding: '0 10px',
        }}>{message}</span>
      </div>
    </div>
  );
};
