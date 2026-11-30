import { Navigate, Outlet, createBrowserRouter } from 'react-router-dom';
import { Layout } from './layouts/Layout';
import { Home } from './pages/Home';
import { UsageReport } from './pages/UsageReport';

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <Layout>
        <Outlet />
      </Layout>
    ),
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'usage-report',
        element: <UsageReport />,
      },
      {
        // Old short links (bytesize.now/:code) are redirected here
        path: '*',
        element: <Navigate to="/" replace />,
      },
    ],
  },
]);
