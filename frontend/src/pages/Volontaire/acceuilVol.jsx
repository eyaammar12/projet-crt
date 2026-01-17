import React from 'react'
import Sidebar from '../../components/SidebarVolontaire'
const acceuilVol = () => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Contenu principal */}
        <div className="flex-1 p-8">
            {/* Header */}
            <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Acceuil</h1>
            <p className="text-gray-600 mt-2">
                votre tableau de bord
            </p>
            </div>

       
     
        </div>
    </div>
  )
}

export default acceuilVol