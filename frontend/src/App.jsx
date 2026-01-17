import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import RegisterPage from './pages/registerPage';
import LoginPage from './pages/loginPage';
import Activites from './pages/Volontaire/activites';
import AcceuilVol from './pages/Volontaire/acceuilVol';
import Formations from './pages/Volontaire/formations';
import Parametres from './pages/ParametrePage';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path='/parametres' element={<Parametres/>} />
       
        {/* autres routes */}
        {/* Routes Admin */}
        
        {/* Routes Volontaire */}
        <Route path="/volontaire/acceuil" element={<AcceuilVol />} />
        <Route path="/volontaire/formations" element={<Formations />} />
        <Route path="/volontaire/activites" element={<Activites />} />
        

        {/* Routes Comite */}
      </Routes>
    </Router>
  );
}

export default App;
