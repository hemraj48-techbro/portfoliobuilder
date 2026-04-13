import { Layout } from "@/components/Layout";
import { PortfolioProvider } from "@/context/PortfolioContext";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const HomePage = lazy(() => import("@/pages/Home"));
const TemplatesPage = lazy(() => import("@/pages/Templates"));
const EditorPage = lazy(() => import("@/pages/Editor"));
const PreviewPage = lazy(() => import("@/pages/Preview"));

function LoadingScreen() {
  return (
    <div className="flex-1 flex items-center justify-center min-h-[60vh]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
        <p className="text-muted-foreground text-sm">Loading…</p>
      </div>
    </div>
  );
}

const rootRoute = createRootRoute({
  component: () => (
    <PortfolioProvider>
      <Layout>
        <Outlet />
      </Layout>
    </PortfolioProvider>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<LoadingScreen />}>
      <HomePage />
    </Suspense>
  ),
});

const templatesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/templates",
  component: () => (
    <Suspense fallback={<LoadingScreen />}>
      <TemplatesPage />
    </Suspense>
  ),
});

const editorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/editor",
  component: () => (
    <Suspense fallback={<LoadingScreen />}>
      <EditorPage />
    </Suspense>
  ),
});

const previewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/preview",
  component: () => (
    <Suspense fallback={<LoadingScreen />}>
      <PreviewPage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  templatesRoute,
  editorRoute,
  previewRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
