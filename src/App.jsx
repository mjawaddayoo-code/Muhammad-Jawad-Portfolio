import { Routes, Route } from 'react-router-dom';
import Portfolio from './Portfolio.jsx';
import Admin from './admin/Admin.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/admin/*" element={<Admin />} />
      <Route path="*" element={<Portfolio />} />
    </Routes>
  );
}
