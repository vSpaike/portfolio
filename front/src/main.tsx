import { Route, Routes, BrowserRouter } from 'react-router';
import { createRoot } from 'react-dom/client';
import './main.css'

import Home from './pages/Home.tsx'
import Projects from './pages/Project.tsx'
import Contact from './pages/Contact.tsx'

createRoot(document.getElementById('root')!).render(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
)
