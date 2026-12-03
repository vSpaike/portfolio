import { Route, Routes, BrowserRouter } from 'react-router';
import { createRoot } from 'react-dom/client';
import './utils/i18n';
import './main.css'

import Home from './pages/Home.tsx'
import Projects from './pages/Project.tsx'
import Contact from './pages/Contact.tsx'
import NotFound from './pages/NotFound.tsx'
import About from './pages/About.tsx'

createRoot(document.getElementById('root')!).render(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
)
