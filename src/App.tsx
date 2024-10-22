import './App.css'
import { Outlet } from "react-router-dom";

import NavBar from './components/NavBar';
import Footer from './components/Footer';
import { useEffect } from 'react';
import { getToken, getUserData } from './utils/localstorage';
import { useSetRecoilState } from 'recoil';
import { userAtom } from './atoms/user';
import { setToken } from './utils/token';

const App = () => {
  const setUser = useSetRecoilState(userAtom);

  useEffect(() => {
    const savedToken = getToken();
    const savedUserData = getUserData();
    if (savedToken) setToken(savedToken);
    setUser(savedUserData);
  }, [setUser]);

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
