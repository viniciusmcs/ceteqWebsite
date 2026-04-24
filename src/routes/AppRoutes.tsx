import { Route, Routes } from 'react-router-dom';
import { AdminLayout } from '../components/layout/AdminLayout';
import { PublicLayout } from '../components/layout/PublicLayout';
import AdminDashboard from '../pages/AdminDashboard';
import AdminEnrollments from '../pages/AdminEnrollments';
import AdminSettings from '../pages/AdminSettings';
import Courses from '../pages/Courses';
import Enrollment from '../pages/Enrollment';
import Gallery from '../pages/Gallery';
import Home from '../pages/Home';
import Login from '../pages/Login';
import NotFound from '../pages/NotFound';
import { PrivateRoute } from './PrivateRoute';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/cursos" element={<Courses />} />
        <Route path="/galeria" element={<Gallery />} />
        <Route path="/matricula" element={<Enrollment />} />
        <Route path="/login" element={<Login />} />
      </Route>

      <Route element={<PrivateRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/inscricoes" element={<AdminEnrollments />} />
          <Route path="/admin/configuracoes" element={<AdminSettings />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
