import React, { useEffect } from 'react';

import { FaTimes } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";

const TOAST_STYLES = {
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
    fontSize: '17px',
    border: '1px dashed #0f5132',
  },
  autherror: {
    background: '#f8d7da',
    color: '#842029',
    fontSize: '17px',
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

export const Toast = ({ type = 'info', message, onClose }) => {
  if (!message) return null;

  const currentStyle = TOAST_STYLES[type] || TOAST_STYLES.info;

  return (
    <div
      style={{
        position: 'fixed',
        top: '0px',
        right: '0px',
        left:  '0px',
        background: currentStyle.background,
        color: currentStyle.color,
        maxWidth: '1280px',
        height: '80px',
        margin: '0 auto',
        padding: '0 35px',
        border: currentStyle.border,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '10px',
        textAlign: 'left',
        transition: 'all 0.3s ease',
        zIndex: 9000,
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
      <button
        onClick={onClose}
        style={{
          background: 'transparent',
          border: 'none',
          color: currentStyle.color,
          fontSize: '18px',
          cursor: 'pointer',
        }}
        aria-label="Close"
      >
        <FaTimes />
      </button>
    </div>
  );
};
