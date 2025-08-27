
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import React, { useState } from "react";
import AuthForm from './components/AuthForm';
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ClientForm from './components/ClientForm'
import ClientTable from './components/ClientTable';
import SettingsCard from './components/SettingsCard'; 
import StockTable from './components/StockTable'
import FerTable from './components/FerTable';

function App() {
  const [clients, setClients] = useState([]);
  const [user, setUser] = useState(null);

  const handleLogout = () => setUser(null); // déconnexion

  if (!user) {
    return <AuthForm onLogin={setUser} />;
  }

  return (
    <>
      <Navbar user={user} onLogout={handleLogout} />
      <div className="container mt-5 text-center">
        <h2>Bienvenue, {user} !</h2>
<SettingsCard prixDefautKg={0} setPrixDefautKg={() => {}} moDefautKg={0} setMoDefautKg={() => {}} />      </div>
      <ClientTable/>
      <FerTable/>
      <StockTable/>
      <Footer/>
    </>
  );
}
        


export default App;
