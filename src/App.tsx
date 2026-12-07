import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell.tsx";
import { ContentProvider } from "./context/ContentProvider.tsx";
import { FontScaleProvider } from "./context/FontScale.tsx";
import { HomePage } from "./pages/HomePage.tsx";
import { InvitationPage } from "./pages/InvitationPage.tsx";
import { HymnsPage } from "./pages/HymnsPage.tsx";
import { ProgrammePage } from "./pages/ProgrammePage.tsx";
import { WeddingDetailsPage } from "./pages/WeddingDetailsPage.tsx";

const AdminPage = lazy(() => import("./pages/AdminPage.tsx"));

export default function App() {
  return (
    <FontScaleProvider>
      <ContentProvider>
        <BrowserRouter>
          <AppShell>
            <Suspense fallback={<p className="font-serif text-2xl text-pine">Opening the editor…</p>}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/programme" element={<ProgrammePage />} />
                <Route path="/programme/:sectionId" element={<ProgrammePage />} />
                <Route path="/hymns" element={<HymnsPage />} />
                <Route path="/hymns/:hymnId" element={<HymnsPage />} />
                <Route path="/details" element={<WeddingDetailsPage />} />
                <Route path="/invitation" element={<InvitationPage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </AppShell>
        </BrowserRouter>
      </ContentProvider>
    </FontScaleProvider>
  );
}
