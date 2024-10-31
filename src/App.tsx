import './App.css'
import { Outlet } from "react-router-dom";
import { useEffect } from 'react';
import { getToken, getUserData } from './utils/localstorage';
import { useSetRecoilState } from 'recoil';
import { userAtom } from './atoms/user';
import { setToken } from './utils/token';

import NavBar from './components/NavBar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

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
      <ScrollToTop />
      <NavBar />
      <div className="main">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}

export default App
