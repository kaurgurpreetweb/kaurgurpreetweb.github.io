import React, { useState } from 'react';

export default function Footer() {

  return (
    <footer className="top-0 left-0 w-full bg-slate-800 backdrop-blur-md z-50 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-center">
        {/* Logo */}
        <p className="text-sm text-cyan-400 tracking-wider">
           © <span className="text-white">{new Date().getFullYear()} Gurpreet Kaur | Crafted with Code & Creativity</span>
        </p>

        
       
       
      </div>

    </footer>
  );
}