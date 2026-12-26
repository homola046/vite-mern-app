import React, { useEffect } from 'react';

import { FaTimes } from "react-icons/fa";

const TOAST_STYLES = {
  success: {
    background: '#d1e7dd',
    color: '#0f5132',
    border: '1px dashed #0f5132',
  },
  error: {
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
        width: '100%',
        minWidth: '300px',
        height: '80px',
        padding: '14px 20px',
        margin: '0 auto',
        border: currentStyle.border,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '35%',
        textAlign: 'center',
        transition: 'all 0.3s ease',
        zIndex: 1000,
      }}
      role="alert"
    >
      <span>{message}</span>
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
