import React, { useState } from 'react';
import { Home, Calendar, GraduationCap, Award, Settings, Moon, LogOut, ChevronRight } from 'lucide-react';
import { Link, useLocation } from "react-router-dom";


const Sidebar = () => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const location = useLocation();


  const menuItems = [
    { icon: Home, label: 'Accueil', section: 'MENU', path: '/volontaire/acceuil'},
    { icon: Calendar, label: 'Activités / Événement', section: 'MENU', path: '/volontaire/activites' },
    { icon: GraduationCap, label: 'Formations', section: 'MENU', path: '/volontaire/formations' },
    { icon: Award, label: 'Certificats', section: 'MENU', path: '/volontaire/certificats' },
    { icon: Settings, label: 'Paramètres', section: 'SYSTÈME', path: '/parametres' }
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div 
        className={`${
          isExpanded ? 'w-64' : 'w-20'
        } bg-white border-r border-gray-200 transition-all duration-300 flex flex-col`}
      >
        {/* Header avec logo */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Logo Croissant Rouge Tunisien */}
            <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="currentColor">
                <path d="M12 2C11.5 2 11 2.19 10.59 2.59C10.2 3 10 3.5 10 4C10 4.5 10.2 5 10.59 5.41C11 5.81 11.5 6 12 6C12.5 6 13 5.81 13.41 5.41C13.8 5 14 4.5 14 4C14 3.5 13.8 3 13.41 2.59C13 2.19 12.5 2 12 2M14.5 8.5C13.67 8.5 13 9.17 13 10C13 10.83 13.67 11.5 14.5 11.5C15.33 11.5 16 10.83 16 10C16 9.17 15.33 8.5 14.5 8.5M9.5 8.5C8.67 8.5 8 9.17 8 10C8 10.83 8.67 11.5 9.5 11.5C10.33 11.5 11 10.83 11 10C11 9.17 10.33 8.5 9.5 8.5M12 13C9.33 13 7.08 14.83 6.25 17.31L6.94 17.59C7.65 15.47 9.64 14 12 14C14.36 14 16.35 15.47 17.06 17.59L17.75 17.31C16.92 14.83 14.67 13 12 13Z"/>
              </svg>
            </div>
            {isExpanded && (
              <div>
                <h1 className="font-semibold text-gray-800">CRT Chebba</h1>
              </div>
            )}
          </div>
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <ChevronRight className={`w-5 h-5 text-gray-600 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {/* Section MENU */}
          <div className="px-4 mb-2">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              {isExpanded ? 'MENU' : 'M'}
            </p>
          </div>
          
          {menuItems.slice(0, 4).map((item, index) => (
            <MenuItem 
              key={index}
              icon={item.icon}
              label={item.label}
              isExpanded={isExpanded}
              path={item.path}
              isActive={location.pathname === item.path}
            />
          ))}

          {/* Section SYSTÈME */}
          <div className="px-4 mb-2 mt-6">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              {isExpanded ? 'SYSTÈME' : 'S'}
            </p>
          </div>
          
          <MenuItem 
            icon={Settings}
            label="Paramètres"
            isExpanded={isExpanded}
            path="/parametres"
            isActive={location.pathname === '/parametres'}
          />

          {/* Dark Mode Toggle */}
          <div className="px-4 mt-4">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Moon className="w-5 h-5 text-gray-600" />
              {isExpanded && <span className="text-gray-700">Mode sombre</span>}
              {isExpanded && (
                <div className="ml-auto">
                  <div className={`w-10 h-6 rounded-full transition-colors ${isDarkMode ? 'bg-red-600' : 'bg-gray-300'}`}>
                    <div className={`w-4 h-4 bg-white rounded-full mt-1 transition-transform ${isDarkMode ? 'translate-x-5' : 'translate-x-1'}`}></div>
                  </div>
                </div>
              )}
            </button>
          </div>
        </nav>

        {/* Footer avec profil */}
        <div className="border-t border-gray-200 p-4">
          <div className="flex items-center gap-3 mb-3">
            <img 
              src="https://ui-avatars.com/api/?name=Utilisateur&background=dc2626&color=fff" 
              alt="Profile"
              className="w-10 h-10 rounded-full"
            />
            {isExpanded && (
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-800">Utilisateur</p>
                <p className="text-xs text-gray-500">Volontaire</p>
              </div>
            )}
          </div>
          
          {isExpanded && (
            <button className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-700">
              <LogOut className="w-5 h-5" />
              <span>Se déconnecter</span>
            </button>
          )}
        </div>
      </div>

    
    </div>
  );
};
const MenuItem = ({ icon: Icon, label, isExpanded, path = '#', isActive = false }) => {
  if (!Icon) return null; // évite les erreurs si Icon est undefined

  return (
    <Link
      to={path}
      className={`flex items-center gap-3 w-full px-4 py-3 transition-colors ${
        isActive
          ? 'bg-red-50 text-red-600 border-r-4 border-red-600'
          : 'text-gray-700 hover:bg-gray-50'
      }`}
    >
      <Icon className="w-5 h-5 flex-shrink-0" />
      {isExpanded && <span className="text-left">{label}</span>}
    </Link>
  );
};




export default Sidebar;