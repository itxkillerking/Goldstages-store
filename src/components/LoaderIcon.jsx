import React from 'react';

export default function LoaderIcon({ size = 40, color = "#b98620" }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: size, height: size }}>
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        style={{ animation: 'pulse-diamond 2s ease-in-out infinite' }}
      >
        <style>
          {`
            @keyframes spin-diamond { 
              0% { transform: rotate(0deg); }
              100% { transform: rotate(180deg); } 
            }
            @keyframes pulse-diamond { 
              0%, 100% { transform: scale(1); opacity: 1; } 
              50% { transform: scale(0.85); opacity: 0.7; } 
            }
            @keyframes draw-diamond {
              0% { stroke-dashoffset: 200; }
              100% { stroke-dashoffset: 0; }
            }
          `}
        </style>
        
        {/* Outer glowing diamond */}
        <path 
          d="M50 10 L90 50 L50 90 L10 50 Z" 
          stroke={color} 
          strokeWidth="2" 
          strokeDasharray="200"
          style={{ animation: 'draw-diamond 2s linear infinite' }}
          opacity="0.4"
        />
        
        {/* Inner solid diamond */}
        <path 
          d="M50 25 L75 50 L50 75 L25 50 Z" 
          fill={color} 
          style={{ animation: 'spin-diamond 3s cubic-bezier(0.4, 0, 0.2, 1) infinite', transformOrigin: '50px 50px' }}
        />
      </svg>
    </div>
  );
}
