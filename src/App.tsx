import { BrowserRouter, Route, Routes } from 'react-router';
import { UnlockProvider } from './context/UnlockProvider';
import { Info } from './pages/Info';
import { Landing } from './pages/Landing';
import { NotFound } from './pages/NotFound';
import { Unlock } from './pages/Unlock';
import { Vault } from './pages/Vault';
import { Why } from './pages/Why';

export default function App() {
  return (
    <BrowserRouter>
      <UnlockProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/unlock" element={<Unlock />} />
          <Route path="/vault" element={<Vault />} />
          <Route path="/why" element={<Why />} />
          <Route path="/info" element={<Info />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </UnlockProvider>
    </BrowserRouter>
  );
}
