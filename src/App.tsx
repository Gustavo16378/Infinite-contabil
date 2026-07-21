import { Routes, Route, Navigate } from 'react-router-dom';
import { Home } from './pages/Home';
import { Artigo } from './pages/Artigo';

// Layout roteado: home one-page em '/' e página de artigo em '/artigos/:slug'.
// Rota desconhecida volta para a home. O SPA fallback do Cloudflare (public/_redirects)
// garante que deep-links de /artigos/:slug não retornem 404.
export default function App() {
  return (
    <Routes>
      <Route index element={<Home />} />
      <Route path="/artigos/:slug" element={<Artigo />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
