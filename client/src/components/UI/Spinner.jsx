import React from "react";
import { ClipLoader } from "react-spinners";

import logo from '../../assets/images/logo-main.png'

function Spinner({ text }) {

return (
        <div style={{
            minHeight: '65vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
        }}>
            <ClipLoader color="#0F172A" size={60} />
            <img src={logo} lt='Logo spinner' />
            <p style={{ 
                color: '#0F172A', 
                fontSize: '15px' 
            }}>
                {text}
            </p>
        </div>
    );
}

export default Spinner;