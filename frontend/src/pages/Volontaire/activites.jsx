import React from 'react'
import Sidebar from '../../components/SidebarVolontaire'
import  { useState } from 'react';
import { CheckCircle, Clock, AlertCircle, XCircle, Search, Filter, Calendar, TrendingUp } from 'lucide-react';

// Données d'exemple
const managers = [
  { id: 1, nom: "Antonio", prenom: "Marco", email: "antzaga@gmail.com", avatar: "https://ui-avatars.com/api/?name=Antonio+Marco&background=dc2626&color=fff" },
  { id: 2, nom: "Sarah", prenom: "Ben Ali", email: "sarah@gmail.com", avatar: "https://ui-avatars.com/api/?name=Sarah+Ben+Ali&background=2563eb&color=fff" }
];

const events = [
  { id: 1, titre: "Collecte de fonds", managerId: 1, start: "2026-01-10", end: "2026-01-15", progres: 100, status: "Terminé" },
  { id: 2, titre: "Campagne de sensibilisation", managerId: 2, start: "2026-01-20", end: "2026-01-25", progres: 50, status: "En cours" },
  { id: 3, titre: "Distribution alimentaire", managerId: 1, start: "2026-02-01", end: "2026-02-03", progres: 0, status: "Refus" },
  { id: 4, titre: "Réunion interne", managerId: 2, start: "2026-02-05", end: "2026-02-05", progres: 0, status: "En attente de réponse" }
];

// Mapping status → couleur + icon
const statusConfig = {
  "Terminé": { 
    color: "emerald", 
    icon: <CheckCircle className="w-4 h-4" />,
    bg: "bg-emerald-50",
    text: "text-emerald-600",
    border: "border-emerald-200"
  },
  "En cours": { 
    color: "blue", 
    icon: <Clock className="w-4 h-4" />,
    bg: "bg-blue-50",
    text: "text-blue-600",
    border: "border-blue-200"
  },
  "En attente de réponse": { 
    color: "amber", 
    icon: <AlertCircle className="w-4 h-4" />,
    bg: "bg-amber-50",
    text: "text-amber-600",
    border: "border-amber-200"
  },
  "Refus": { 
    color: "red", 
    icon: <XCircle className="w-4 h-4" />,
    bg: "bg-red-50",
    text: "text-red-600",
    border: "border-red-200"
  }
};

const Activites = () => {
   const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterManager, setFilterManager] = useState("");

  const filteredEvents = events.filter(event => {
    const manager = managers.find(m => m.id === event.managerId);
    return (
      event.titre.toLowerCase().includes(search.toLowerCase()) &&
      (filterStatus ? event.status === filterStatus : true) &&
      (filterManager ? manager.id === parseInt(filterManager) : true)
    );
  });

  // Compte par status
  const statusCounts = events.reduce((acc, e) => {
    acc[e.status] = (acc[e.status] || 0) + 1;
    return acc;
  }, {});


  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Contenu principal */}
        <div className="flex-1 p-8">

      {/* Header avec gradient */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-8 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Activités & Événements</h1>
          <p className="text-red-100 flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Gestion et suivi de vos événements
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8 space-y-6">
        {/* Cards résumé status avec animations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.keys(statusConfig).map(status => (
            <div 
              key={status} 
              className={`${statusConfig[status].bg} border-2 ${statusConfig[status].border} p-6 rounded-2xl flex items-center gap-4 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer`}
            >
              <div className={`p-4 bg-white rounded-xl ${statusConfig[status].text} shadow-sm`}>
                {statusConfig[status].icon}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{status}</p>
                <p className={`font-bold text-3xl ${statusConfig[status].text}`}>
                  {statusCounts[status] || 0}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Barre de recherche et filtres moderne */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Recherche */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher un événement..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            {/* Filtres */}
            <div className="flex gap-3">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <select
                  value={filterStatus}
                  onChange={e => setFilterStatus(e.target.value)}
                  className="pl-10 pr-8 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none appearance-none bg-white cursor-pointer"
                >
                  <option value="">Tous les statuts</option>
                  {Object.keys(statusConfig).map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <select
                value={filterManager}
                onChange={e => setFilterManager(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none appearance-none bg-white cursor-pointer"
              >
                <option value="">Tous les managers</option>
                {managers.map(m => (
                  <option key={m.id} value={m.id}>
                    {m.nom} {m.prenom}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Tableau moderne avec cards pour mobile */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
          {/* Version desktop - Tableau */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Titre</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Event Manager</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Période</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Progrès</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredEvents.map(event => {
                  const manager = managers.find(m => m.id === event.managerId);
                  return (
                    <tr key={event.id} className="hover:bg-gray-50 transition-colors duration-200">
                      <td className="px-6 py-4">
                        <a href={`/evenements/${event.id}`} className="text-red-600 hover:text-red-700 font-medium hover:underline">
                          {event.titre}
                        </a>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={manager.avatar} alt={manager.nom} className="w-10 h-10 rounded-full ring-2 ring-gray-200" />
                          <div>
                            <p className="font-medium text-gray-900">{manager.nom} {manager.prenom}</p>
                            <p className="text-sm text-gray-500">{manager.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm">
                          <p className="text-gray-900 font-medium">{event.start}</p>
                          <p className="text-gray-500">au {event.end}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 bg-gray-200 h-2.5 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-red-500 to-red-600 rounded-full transition-all duration-500" 
                              style={{ width: `${event.progres}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium text-gray-700 w-12 text-right">{event.progres}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-medium text-sm ${statusConfig[event.status].bg} ${statusConfig[event.status].text} border ${statusConfig[event.status].border}`}>
                          {statusConfig[event.status].icon}
                          {event.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Version mobile - Cards */}
          <div className="lg:hidden p-4 space-y-4">
            {filteredEvents.map(event => {
              const manager = managers.find(m => m.id === event.managerId);
              return (
                <div key={event.id} className="bg-gray-50 rounded-xl p-4 border border-gray-200 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <a href={`/evenements/${event.id}`} className="text-red-600 font-semibold hover:underline">
                      {event.titre}
                    </a>
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusConfig[event.status].bg} ${statusConfig[event.status].text}`}>
                      {statusConfig[event.status].icon}
                      {event.status}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <img src={manager.avatar} alt={manager.nom} className="w-8 h-8 rounded-full" />
                    <div className="text-sm">
                      <p className="font-medium text-gray-900">{manager.nom} {manager.prenom}</p>
                    </div>
                  </div>

                  <div className="text-sm text-gray-600 mb-3">
                    <p>{event.start} → {event.end}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-200 h-2 rounded-full">
                      <div 
                        className="h-full bg-gradient-to-r from-red-500 to-red-600 rounded-full" 
                        style={{ width: `${event.progres}%` }}
                      ></div>
                    </div>
                    <span className="text-xs font-medium text-gray-700">{event.progres}%</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Message si aucun résultat */}
          {filteredEvents.length === 0 && (
            <div className="text-center py-12">
              <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600 font-medium">Aucun événement trouvé</p>
              <p className="text-sm text-gray-500 mt-1">Essayez de modifier vos filtres</p>
            </div>
          )}
        </div>
      </div>
    </div>
 
       
     
        </div>
  
  )
}

export default Activites