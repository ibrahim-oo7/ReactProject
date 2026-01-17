import logo from './logo.svg';
import './App.css';
import { Routes,Route } from 'react-router-dom';
import Connexion from './components/connexion';
import Inscription from './components/inscription';
import Body from './components/body';
import Header from './components/header';
import Notifications from './components/notifications';
import Setting from './components/setting';
import Sidebar from './components/sidbar';

function App() {
  return (
    <div className="App">
       <Routes>
        <Route path='/' element={<Connexion/>} />
        <Route path='/inscription' element={<Inscription/>} />
        <Route path='/body' element={<Body/>} />
        <Route path='/notifications' element={<Notifications/>} />
        <Route path='/setting' element={<Setting/>} />
        <Route path='/sidbar' element={<Sidebar/>} />
        
      </Routes> 
    </div>
  );
}

export default App;
