import { Route, Routes } from 'react-router-dom';
import AppShell from '../components/AppShell';
import AwarenessPage from '../pages/AwarenessPage';
import CampsPage from '../pages/CampsPage';
import EmergencyPage from '../pages/EmergencyPage';
import LandingPage from '../pages/LandingPage';
import NotFoundPage from '../pages/NotFoundPage';
import SearchPage from '../pages/SearchPage';

const AppRoutes = () => (
  <Routes>
    <Route element={<AppShell />}>
      <Route path="/" element={<LandingPage />} />
      <Route path="/search" element={<SearchPage />} />
      <Route path="/camps" element={<CampsPage />} />
      <Route path="/awareness" element={<AwarenessPage />} />
      <Route path="/emergency" element={<EmergencyPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
);

export default AppRoutes;
