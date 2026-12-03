import {useNavigate} from 'react-router-dom';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';


import Background from '../components/Background';
import NavBar from '../components/NavBar';
import PopUp from '../components/PopUp';

function BackgroundWithStar({onOpenPopup}: {onOpenPopup: () => void;}) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (  
      <Background
        particlesInteractive
        backgroundStar={[
        {
          // Grise
          position: [0.5, -1.5, -3],
          size: 42,
          title: t('home.stars.about'),
          onClick: () => navigate("/about"),
          background: "rgba(210,200,190,1) 0%, rgba(173,163,152,0.95) 45%, rgba(120,112,102,0.45) 75%, rgba(120,112,102,0) 100%"
        },
        {
          // Orange
          position: [-2, -0.6, 6],
          size: 46,
          title: t('home.stars.projects'),
          onClick: () => navigate("/projects"),
          background: "rgba(240,210,140,1) 0%, rgba(214,176,108,0.95) 45%, rgba(168,130,76,0.5) 75%, rgba(168,130,76,0) 100%"
        },
        {
          // Bleu
          position: [1.3, 0.2, 6],
          size: 52,
          title: t('home.stars.popup'),
          onClick: onOpenPopup,
          background: "rgba(78,148,255,1) 0%, rgba(58,124,224,0.95) 35%, rgba(74,178,109,0.65) 65%, rgba(74,178,109,0) 100%"        
        },
        {
          // Rouge
          position: [-5, 2.3, -10],
          size: 40,
          title: t('home.stars.contact'),
          onClick: () => navigate("/contact"),
          background: "rgba(218,107,77,1) 0%, rgba(192,83,56,0.95) 45%, rgba(143,52,36,0.5) 75%, rgba(143,52,36,0) 100%"
        }
      ]}
      />
  )
}

function Home(){
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const handleOpenPopup = () => {
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
  };

  return (
    <div className="relative min-h-screen ">
      <BackgroundWithStar
        onOpenPopup={handleOpenPopup}
      />
      <PopUp isOpen={isPopupOpen} onClose={handleClosePopup} />
      <div className="relative z-20">
        <a className="text-white px-4 inline-block py-5 text-2xl hover:text-gray-400" href="./">vSpyke</a>
        <NavBar />
      </div>
    </div>
  )
}

export default Home;
