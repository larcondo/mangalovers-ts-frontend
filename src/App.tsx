import './App.css'
import { Outlet } from "react-router-dom";

import NavBar from './components/NavBar';
import Footer from './components/Footer';

const App = () => {
  return (
    <div>
      <NavBar />
      <div className="main">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}

export default App
