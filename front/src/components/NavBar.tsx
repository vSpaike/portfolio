import { useState } from 'react';
import Language from './Language';


type BurgerMenuProps = {
  placement?: 'home' | 'panel';
};

function BurgerMenu({ placement = 'home' }: BurgerMenuProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const positionClass = placement === 'panel' ? 'top-6 right-6' : 'top-4 right-4';

  return (
    <div className="inline-block">
      <button
        type="button"
        aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
        className={`fixed z-50 h-14 w-14 rounded-full text-white transition-colors duration-300 hover:bg-white/10 ${positionClass}`}
      >
        <span
          className={`absolute left-1/2 h-1 w-10 -translate-x-1/2 rounded-full bg-white transition-all duration-400 ease-in-out ${
            menuOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-[28%] -translate-y-1/2 rotate-0'
          }`}
        />
        <span
          className={`absolute left-1/2 top-1/2 h-1 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white transition-all duration-400 ease-in-out ${
            menuOpen ? '-rotate-45' : 'rotate-0'
          }`}
        />
        <span
          className={`absolute h-1 w-5 rounded-full bg-white transition-all duration-400 ease-in-out ${
            menuOpen
              ? 'bottom-1/2 left-1/2 w-10 -translate-x-1/2 translate-y-1/2 rotate-45'
              : 'bottom-[28%] left-[calc(50%+10px)] -translate-x-1/2 translate-y-1/2 rotate-0'
          }`}
        />
      </button>
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-black/90 flex flex-col items-center justify-center gap-8">
          <a href="/" className="text-white text-3xl hover:text-primary">Accueil</a>
          <a href="projects" className="text-white text-3xl hover:text-primary">Projets</a>
          <a href="contact" className="text-white text-3xl hover:text-primary">Contact</a>
          <a href="/about" className="text-white text-3xl hover:text-primary">À propos</a>
          <Language />
        </div>
      )}
    </div>
  );
}


export default BurgerMenu;