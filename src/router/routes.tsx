import { lazy } from 'react';
import { createBrowserRouter } from 'react-router';
import { paths } from '@/config/site';
import { RootLayout } from '@/layouts/RootLayout';
import { RouteError } from '@/components/common/RouteError';
import HomePage from '@/pages/HomePage';

// Home is bundled eagerly for the fastest first paint; other pages load on demand.
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const ProgramsPage = lazy(() => import('@/pages/ProgramsPage'));
const MembershipPage = lazy(() => import('@/pages/MembershipPage'));
const TrainersPage = lazy(() => import('@/pages/TrainersPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

export const router = createBrowserRouter([
  {
    path: paths.home,
    element: <RootLayout />,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <HomePage /> },
      { path: paths.about, element: <AboutPage /> },
      { path: paths.programs, element: <ProgramsPage /> },
      { path: paths.membership, element: <MembershipPage /> },
      { path: paths.trainers, element: <TrainersPage /> },
      { path: paths.contact, element: <ContactPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
