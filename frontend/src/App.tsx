import { createRouter, createRoute, createRootRoute, RouterProvider, Outlet } from '@tanstack/react-router';
import Layout from './components/Layout';
import Home from './pages/Home';
import ImageResize from './pages/ImageResize';
import FormatConversion from './pages/FormatConversion';
import FileCompression from './pages/FileCompression';

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
});

const resizeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/tools/resize',
  component: ImageResize,
});

const convertRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/tools/convert',
  component: FormatConversion,
});

const compressRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/tools/compress',
  component: FileCompression,
});

const routeTree = rootRoute.addChildren([indexRoute, resizeRoute, convertRoute, compressRoute]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
