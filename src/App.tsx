import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { Platform } from './pages/Platform';
import { Demo } from './pages/Demo';
import { FieldTest } from './pages/FieldTest';
import { Solutions } from './pages/Solutions';
import { Technology } from './pages/Technology';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/starter-rev-b" element={<Navigate to="/#the-device" replace />} />
        <Route path="/platform" element={<Platform />} />
        <Route path="/demo" element={<Demo />} />
        <Route path="/field-test" element={<FieldTest />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/technology" element={<Technology />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
