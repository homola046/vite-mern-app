import React from 'react'

export const Wrapper = ({ children }) => {
  return (
    <div className='wrapper'>
        <main style={{
            padding: '35px 15px',
        }}>
            {children}
        </main>
    </div>
  )
}