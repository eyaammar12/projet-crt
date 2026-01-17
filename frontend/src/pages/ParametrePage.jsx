import React, { useState } from 'react';
import Sidebar from '../components/SidebarVolontaire'; // ⚠️ change le chemin selon ton projet
import { User, Mail, Phone, MapPin, Save } from 'lucide-react';

const Parametres = () => {
  const [formData, setFormData] = useState({
    prenom: 'Mohamed',
    nom: 'Ben Ali',
    email: 'mohamed.benali@crt.tn',
    telephone: '+216 20 123 456',
    adresse: 'Tunis, Tunisie',
    role: 'Volontaire',
    langue: 'fr'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

 
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Paramètres sauvegardés avec succès!');
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Contenu principal */}
      <div className="flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Paramètres</h1>
          <p className="text-gray-600 mt-2">
            Gérez vos préférences et informations personnelles
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         
          {/* Contenu principal du formulaire */}
          <div className="lg:col-span-2">
            
            {/* ⚠️ garde ici tout ton formulaire exactement comme il est */}
            <form onSubmit={handleSubmit} className="space-y-6">
            {/* Informations personnelles */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-6">Informations personnelles</h2>
                
                {/* Photo de profil */}
                <div className="flex items-center gap-6 mb-6 pb-6 border-b border-gray-200">
                    <img 
                    src={`https://ui-avatars.com/api/?name=${formData.prenom}+${formData.nom}&background=dc2626&color=fff&size=100`}
                    alt="Profile"
                    className="w-20 h-20 rounded-full"
                    />
                    <div>
                    <button type="button" className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors mb-2">
                        Changer la photo
                    </button>
                    <p className="text-sm text-gray-600">
                        JPG, PNG ou GIF. Max 2MB.
                    </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Prénom */}
                    <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Prénom
                    </label>
                    <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                        type="text"
                        name="prenom"
                        value={formData.prenom}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                    </div>
                    </div>

                    {/* Nom */}
                    <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nom
                    </label>
                    <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                        type="text"
                        name="nom"
                        value={formData.nom}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                    </div>
                    </div>

                    {/* Email */}
                    <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                    </label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                    </div>
                    </div>

                    {/* Téléphone */}
                    <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Téléphone
                    </label>
                    <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                        type="tel"
                        name="telephone"
                        value={formData.telephone}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                    </div>
                    </div>

                    {/* Adresse */}
                    <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Adresse
                    </label>
                    <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                        type="text"
                        name="adresse"
                        value={formData.adresse}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                    </div>
                    </div>

                    {/* Rôle */}
                    <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Rôle dans l'organisation
                    </label>
                    
                    <div className="px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 text-gray-700">
                        Volontaire
                    </div>
                    </div>

                </div>
                </div>
                
            {/* Boutons d'action */}
            <div className="flex justify-end gap-4">
              <button
                type="button"
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <Save className="w-5 h-5" />
                <span>Enregistrer les modifications</span>
              </button>
            </div>
            </form>
          </div>
        </div>
     
    </div>
  </div>
  );
};

export default Parametres;
