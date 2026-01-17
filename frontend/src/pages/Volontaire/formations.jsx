import React from 'react'
import { useState } from 'react';
import Sidebar from '../../components/SidebarVolontaire'
import { 
  BookOpen, 
  Award, 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  CheckCircle, 
  Search,
  Filter,
  Download,
  Star,
  TrendingUp,
  Video,
  FileText,
  User
} from 'lucide-react';

// Données d'exemple - Formations disponibles
const formationsDisponibles = [
  {
    id: 1,
    titre: "Premiers Secours PSC1",
    description: "Formation complète aux gestes de premiers secours",
    formateur: "Dr. Ahmed Ben Salem",
    date: "2026-02-15",
    heureDebut: "09:00",
    heureFin: "17:00",
    lieu: "Centre de Formation CRT - Tunis",
    places: 15,
    placesRestantes: 8,
    duree: "8 heures",
    niveau: "Débutant",
    categorie: "Santé",
    image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=400&h=250&fit=crop",
    objectifs: ["Apprendre les gestes qui sauvent", "Obtenir le diplôme PSC1", "Savoir réagir en cas d'urgence"]
  },
  {
    id: 2,
    titre: "Gestion de Projet Humanitaire",
    description: "Méthodologie et outils pour gérer des projets associatifs",
    formateur: "Sarah Martinez",
    date: "2026-02-20",
    heureDebut: "14:00",
    heureFin: "18:00",
    lieu: "En ligne (Zoom)",
    places: 30,
    placesRestantes: 12,
    duree: "4 heures",
    niveau: "Intermédiaire",
    categorie: "Management",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=250&fit=crop",
    objectifs: ["Planifier un projet", "Gérer une équipe", "Suivre et évaluer"]
  },
  {
    id: 3,
    titre: "Communication et Sensibilisation",
    description: "Techniques de communication pour mobiliser et sensibiliser",
    formateur: "Karim Trabelsi",
    date: "2026-03-05",
    heureDebut: "10:00",
    heureFin: "16:00",
    lieu: "Centre de Formation CRT - Tunis",
    places: 20,
    placesRestantes: 5,
    duree: "6 heures",
    niveau: "Tous niveaux",
    categorie: "Communication",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=250&fit=crop",
    objectifs: ["Maîtriser les techniques de communication", "Créer des campagnes efficaces", "Utiliser les réseaux sociaux"]
  },
  {
    id: 4,
    titre: "Collecte de Fonds et Fundraising",
    description: "Stratégies pour mobiliser des ressources financières",
    formateur: "Leila Chakroun",
    date: "2026-03-10",
    heureDebut: "09:00",
    heureFin: "13:00",
    lieu: "En ligne (Zoom)",
    places: 25,
    placesRestantes: 18,
    duree: "4 heures",
    niveau: "Intermédiaire",
    categorie: "Finance",
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&h=250&fit=crop",
    objectifs: ["Identifier les sources de financement", "Rédiger des demandes de subvention", "Organiser des événements de collecte"]
  }
];

// Formations complétées par le volontaire
const formationsCompletees = [
  {
    id: 101,
    titre: "Accueil et Orientation des Bénéficiaires",
    formateur: "Mohamed Salah",
    dateCompletee: "2025-12-10",
    duree: "3 heures",
    note: 4.5,
    certificat: true,
    categorie: "Social"
  },
  {
    id: 102,
    titre: "Sécurité et Prévention des Risques",
    formateur: "Amel Bouaziz",
    dateCompletee: "2025-11-22",
    duree: "5 heures",
    note: 5,
    certificat: true,
    categorie: "Sécurité"
  },
  {
    id: 103,
    titre: "Travail en Équipe et Leadership",
    formateur: "Youssef Ben Ali",
    dateCompletee: "2025-10-15",
    duree: "4 heures",
    note: 4,
    certificat: true,
    categorie: "Management"
  }
];

const categories = ["Toutes", "Santé", "Management", "Communication", "Finance", "Social", "Sécurité"];
const niveaux = ["Tous", "Débutant", "Intermédiaire", "Avancé"];

const Formations = () => {
  const [activeTab, setActiveTab] = useState("disponibles");
  const [search, setSearch] = useState("");
  const [filterCategorie, setFilterCategorie] = useState("Toutes");
  const [filterNiveau, setFilterNiveau] = useState("Tous");

  const filteredFormations = formationsDisponibles.filter(formation => {
    return (
      formation.titre.toLowerCase().includes(search.toLowerCase()) &&
      (filterCategorie === "Toutes" || formation.categorie === filterCategorie) &&
      (filterNiveau === "Tous" || formation.niveau === filterNiveau)
    );
  });

  const stats = {
    total: formationsCompletees.length,
    heures: formationsCompletees.reduce((acc, f) => acc + parseInt(f.duree), 0),
    certificats: formationsCompletees.filter(f => f.certificat).length,
    moyenne: (formationsCompletees.reduce((acc, f) => acc + f.note, 0) / formationsCompletees.length).toFixed(1)
  };
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Contenu principal */}
        <div className="flex-1 p-8">
            {/* Header avec gradient rouge - même style que page activités */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-8 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
            <BookOpen className="w-10 h-10" />
            Mes Formations
          </h1>
          <p className="text-red-100 flex items-center gap-2">
            <Award className="w-4 h-4" />
            Développez vos compétences et obtenez de nouvelles certifications
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8 space-y-6">
        {/* Stats Cards avec thème rouge et gris */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white border-2 border-red-200 p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-red-50 rounded-xl text-red-600 shadow-sm">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Formations complétées</p>
                <p className="font-bold text-3xl text-red-600">{stats.total}</p>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-gray-200 p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-gray-100 rounded-xl text-gray-600 shadow-sm">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Heures de formation</p>
                <p className="font-bold text-3xl text-gray-700">{stats.heures}h</p>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-red-200 p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-red-50 rounded-xl text-red-600 shadow-sm">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Certificats obtenus</p>
                <p className="font-bold text-3xl text-red-600">{stats.certificats}</p>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-gray-200 p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-gray-100 rounded-xl text-gray-600 shadow-sm">
                <Star className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Note moyenne</p>
                <p className="font-bold text-3xl text-gray-700">{stats.moyenne}/5</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs avec style rouge */}
        <div className="bg-white rounded-2xl shadow-lg p-2 flex gap-2 border border-gray-200">
          <button
            onClick={() => setActiveTab("disponibles")}
            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all duration-300 ${
              activeTab === "disponibles"
                ? "bg-gradient-to-r from-red-600 to-red-700 text-white shadow-md"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <BookOpen className="w-5 h-5" />
              Formations Disponibles
            </div>
          </button>
          <button
            onClick={() => setActiveTab("completees")}
            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all duration-300 ${
              activeTab === "completees"
                ? "bg-gradient-to-r from-red-600 to-red-700 text-white shadow-md"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Award className="w-5 h-5" />
              Mes Formations Complétées
            </div>
          </button>
        </div>

        {/* Contenu selon l'onglet */}
        {activeTab === "disponibles" && (
          <>
            {/* Recherche et filtres */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Rechercher une formation..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
                  />
                </div>

                <div className="flex gap-3">
                  <div className="relative">
                    <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <select
                      value={filterCategorie}
                      onChange={e => setFilterCategorie(e.target.value)}
                      className="pl-10 pr-8 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 outline-none bg-white appearance-none cursor-pointer"
                    >
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <select
                    value={filterNiveau}
                    onChange={e => setFilterNiveau(e.target.value)}
                    className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 outline-none bg-white appearance-none cursor-pointer"
                  >
                    {niveaux.map(niv => (
                      <option key={niv} value={niv}>{niv}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Grid des formations */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredFormations.map(formation => (
                <div key={formation.id} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
                  <div className="relative h-48 overflow-hidden bg-gray-100">
                    <img src={formation.image} alt={formation.titre} className="w-full h-full object-cover" />
                    <div className="absolute top-4 right-4 flex gap-2">
                      <span className="bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-red-600 border border-red-200">
                        {formation.categorie}
                      </span>
                      <span className="bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-gray-700 border border-gray-300">
                        {formation.niveau}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{formation.titre}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{formation.description}</p>
                    </div>

                    <div className="space-y-2.5 text-sm">
                      <div className="flex items-center gap-2 text-gray-700">
                        <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
                          <User className="w-4 h-4 text-red-600" />
                        </div>
                        <span className="font-medium text-gray-500">Formateur:</span>
                        <span className="font-semibold text-gray-900">{formation.formateur}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-700">
                        <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
                          <Calendar className="w-4 h-4 text-red-600" />
                        </div>
                        <span className="font-medium text-gray-500">Date:</span>
                        <span className="font-semibold text-gray-900">{formation.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-700">
                        <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
                          <Clock className="w-4 h-4 text-red-600" />
                        </div>
                        <span className="font-medium text-gray-500">Horaire:</span>
                        <span className="font-semibold text-gray-900">{formation.heureDebut} - {formation.heureFin}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-700">
                        <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
                          <MapPin className="w-4 h-4 text-red-600" />
                        </div>
                        <span className="font-medium text-gray-500">Lieu:</span>
                        <span className="font-semibold text-gray-900">{formation.lieu}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t-2 border-gray-100">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Places restantes</p>
                        <div className="flex items-center gap-2">
                          <Users className="w-5 h-5 text-gray-500" />
                          <span className={`font-bold text-lg ${formation.placesRestantes < 10 ? 'text-red-600' : 'text-gray-700'}`}>
                            {formation.placesRestantes}/{formation.places}
                          </span>
                        </div>
                      </div>
                      <button className="bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
                        S'inscrire
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === "completees" && (
          <div className="space-y-6">
            {formationsCompletees.map(formation => (
              <div key={formation.id} className="bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-200 hover:shadow-xl transition-all duration-300 hover:border-red-200">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{formation.titre}</h3>
                        <span className="inline-block bg-red-50 text-red-600 px-3 py-1 rounded-full text-sm font-semibold border border-red-200">
                          {formation.categorie}
                        </span>
                      </div>
                      {formation.certificat && (
                        <div className="bg-red-50 p-3 rounded-xl border-2 border-red-200">
                          <Award className="w-7 h-7 text-red-600" />
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                          <User className="w-4 h-4 text-gray-600" />
                        </div>
                        <div>
                          <p className="text-gray-500 text-xs">Formateur</p>
                          <p className="font-semibold text-gray-900">{formation.formateur}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                          <Calendar className="w-4 h-4 text-gray-600" />
                        </div>
                        <div>
                          <p className="text-gray-500 text-xs">Complétée le</p>
                          <p className="font-semibold text-gray-900">{formation.dateCompletee}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                          <Clock className="w-4 h-4 text-gray-600" />
                        </div>
                        <div>
                          <p className="text-gray-500 text-xs">Durée</p>
                          <p className="font-semibold text-gray-900">{formation.duree}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                          <Star className="w-4 h-4 text-gray-600" />
                        </div>
                        <div>
                          <p className="text-gray-500 text-xs">Évaluation</p>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${i < formation.note ? 'fill-red-500 text-red-500' : 'text-gray-300'}`}
                              />
                            ))}
                            <span className="ml-1 font-bold text-gray-900">{formation.note}/5</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {formation.certificat && (
                    <button className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105 whitespace-nowrap">
                      <Download className="w-5 h-5" />
                      Télécharger le certificat
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

       
     
        </div>
    </div>
  )
}

export default Formations