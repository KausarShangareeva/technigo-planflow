import { BrowserRouter, Navigate, Routes, Route, useLocation } from "react-router-dom";
import { useEffect, lazy, Suspense } from "react";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
import { ThemeProvider } from "./context/ThemeContext";
import RootLayout from "./layouts/RootLayout";

import Home from "./pages/Home";
const Workspace = lazy(() => import("./pages/Workspace"));
const SuggestProject = lazy(() => import("./pages/SuggestProject"));
const FeedbackPage = lazy(() => import("./pages/Feedback"));
const DonatePage = lazy(() => import("./pages/Donate"));
const NotFound = lazy(() => import("./pages/NotFound"));

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={null}>
          <Routes>
            <Route element={<RootLayout />}>
              <Route index element={<Home />} />
              <Route path="suggest-project" element={<SuggestProject />} />
              <Route path="feedback" element={<FeedbackPage />} />
              <Route path="donate" element={<DonatePage />} />

              <Route path="workspace" element={<Workspace />} />

              {/* Old addresses: the app has no accounts any more */}
              {["login", "register", "dashboard"].map((path) => (
                <Route
                  key={path}
                  path={path}
                  element={<Navigate to="/workspace" replace />}
                />
              ))}

              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ThemeProvider>
  );
}
