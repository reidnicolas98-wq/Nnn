import { MemberProvider } from '@/integrations';
import { createBrowserRouter, RouterProvider, Navigate, Outlet } from 'react-router-dom';
import { ScrollToTop } from '@/lib/scroll-to-top';
import ErrorPage from '@/integrations/errorHandlers/ErrorPage';
import HomePage from '@/components/pages/HomePage';
import AIExamplesPage from '@/components/pages/AIExamplesPage';
import AIExampleDetailPage from '@/components/pages/AIExampleDetailPage';
import AIToolsPage from '@/components/pages/AIToolsPage';
import AIToolDetailPage from '@/components/pages/AIToolDetailPage';
import RegisterPage from '@/components/pages/RegisterPage';
import AICapabilitiesPage from '@/components/pages/AICapabilitiesPage';
import AIAgentBuilderPage from '@/components/pages/AIAgentBuilderPage';
import MachineLearningPage from '@/components/pages/MachineLearningPage';
import BusinessPhonePage from '@/components/pages/BusinessPhonePage';
import CustomDomainPage from '@/components/pages/CustomDomainPage';
import EnterpriseEmailPage from '@/components/pages/EnterpriseEmailPage';

// Layout component that includes ScrollToTop
function Layout() {
  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
        routeMetadata: {
          pageIdentifier: 'home',
        },
      },
      {
        path: "ai-examples",
        element: <AIExamplesPage />,
        routeMetadata: {
          pageIdentifier: 'ai-examples',
        },
      },
      {
        path: "ai-examples/:id",
        element: <AIExampleDetailPage />,
        routeMetadata: {
          pageIdentifier: 'ai-example-detail',
        },
      },
      {
        path: "ai-tools",
        element: <AIToolsPage />,
        routeMetadata: {
          pageIdentifier: 'ai-tools',
        },
      },
      {
        path: "ai-tools/:id",
        element: <AIToolDetailPage />,
        routeMetadata: {
          pageIdentifier: 'ai-tool-detail',
        },
      },
      {
        path: "register",
        element: <RegisterPage />,
        routeMetadata: {
          pageIdentifier: 'register',
        },
      },
      {
        path: "ai-capabilities",
        element: <AICapabilitiesPage />,
        routeMetadata: {
          pageIdentifier: 'ai-capabilities',
        },
      },
      {
        path: "ai-agent-builder",
        element: <AIAgentBuilderPage />,
        routeMetadata: {
          pageIdentifier: 'ai-agent-builder',
        },
      },
      {
        path: "machine-learning",
        element: <MachineLearningPage />,
        routeMetadata: {
          pageIdentifier: 'machine-learning',
        },
      },
      {
        path: "business-phone",
        element: <BusinessPhonePage />,
        routeMetadata: {
          pageIdentifier: 'business-phone',
        },
      },
      {
        path: "custom-domain",
        element: <CustomDomainPage />,
        routeMetadata: {
          pageIdentifier: 'custom-domain',
        },
      },
      {
        path: "enterprise-email",
        element: <EnterpriseEmailPage />,
        routeMetadata: {
          pageIdentifier: 'enterprise-email',
        },
      },
      {
        path: "*",
        element: <Navigate to="/" replace />,
      },
    ],
  },
], {
  basename: import.meta.env.BASE_NAME,
});

export default function AppRouter() {
  return (
    <MemberProvider>
      <RouterProvider router={router} />
    </MemberProvider>
  );
}
