// ═══════════════════════════════════════════════════════════════════
// ModuleRouter — hash routing for iframe-safety.
// All 8 sections lazy-loaded.
// ═══════════════════════════════════════════════════════════════════
import React, { lazy, Suspense } from 'react';
import { createHashRouter, Navigate, RouterProvider } from 'react-router-dom';
import ModuleShell from '@/components/ModuleShell/ModuleShell';

const OpeningSection    = lazy(() => import('@/sections/01-opening'));
const ScriptSection     = lazy(() => import('@/sections/02-script'));
const FourStepsSection  = lazy(() => import('@/sections/03-fourSteps'));
const BreakSection      = lazy(() => import('@/sections/04-break'));
const AISection         = lazy(() => import('@/sections/05-ai'));
const SituationsSection = lazy(() => import('@/sections/06-situations'));
const PersonalSection   = lazy(() => import('@/sections/07-personal'));
const ClosingSection    = lazy(() => import('@/sections/08-closing'));

const withSuspense = (el: React.ReactNode) => (
  <Suspense fallback={null}>{el}</Suspense>
);

const router = createHashRouter([
  {
    path: '/',
    element: <ModuleShell />,
    children: [
      { index: true,         element: <Navigate to="/opening" replace /> },
      { path: 'opening',     element: withSuspense(<OpeningSection />)    },
      { path: 'script',      element: withSuspense(<ScriptSection />)     },
      { path: 'fourSteps',   element: withSuspense(<FourStepsSection />)  },
      { path: 'break',       element: withSuspense(<BreakSection />)      },
      { path: 'ai',          element: withSuspense(<AISection />)         },
      { path: 'situations',  element: withSuspense(<SituationsSection />) },
      { path: 'personal',    element: withSuspense(<PersonalSection />)   },
      { path: 'closing',     element: withSuspense(<ClosingSection />)    },
      { path: '*',           element: <Navigate to="/opening" replace />  },
    ],
  },
]);

const ModuleRouter: React.FC = () => <RouterProvider router={router} />;
export default ModuleRouter;