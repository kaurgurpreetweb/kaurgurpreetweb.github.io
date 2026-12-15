import React, { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
    { name: 'Resume', href: '/resume/resume.pdf', isResume: true },  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-slate-950/80 backdrop-blur-md z-50 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="text-xl font-bold text-cyan-400 tracking-wider">
          Gurpreet Kaur<span className="text-white">.</span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
                key={link.name}
                href={link.href}
                className={`nav-link ${
                  link.name === 'Resume' ? 'bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-semibold px-6 py-3 rounded-lg transition-all shadow-lg shadow-cyan-500/20' : ''
                }`}
                target={link.name === 'Resume' ? '_blank' : undefined}
                rel={link.name === 'Resume' ? 'noopener noreferrer' : undefined}
              >
                {link.name}
                {link.name === 'Resume' && (
                  <span aria-hidden="true">↗︎</span>
                )}
              </a>
          ))}
        </nav>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-300 hover:text-white font-medium text-sm border border-slate-700 px-3 py-1.5 rounded-md"
        >
          {isOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-6 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-slate-300 hover:text-cyan-400 transition-colors text-base font-medium"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}