import { useEffect } from "react";
import { RouterProvider, useRouter } from "./context/RouterContext";
import { EDITORIAL_PAGES } from "./data/pagesData";
import { TopBar } from "./components/TopBar";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { EditorialPage } from "./pages/EditorialPage";
import { FacultiesPage } from "./pages/FacultiesPage";
import { ProgramsPage } from "./pages/ProgramsPage";
import { AdmissionsPage } from "./pages/AdmissionsPage";
import { CampusPage } from "./pages/CampusPage";
import { NewsPage } from "./pages/NewsPage";
import { NewsDetailPage } from "./pages/NewsDetailPage";
import { ContactPage } from "./pages/ContactPage";
import { MotionEffects } from "./components/MotionEffects";

function AppRoutes() {
  const { path } = useRouter();
  const normalizedPath = path.length > 1 ? path.replace(/\/+$/, "") : path;

  useEffect(() => {
    if (typeof document === "undefined") return;
    const editorial = EDITORIAL_PAGES[normalizedPath];
    if (editorial) {
      document.title = `${editorial.title} | Ganpat University`;
    } else if (normalizedPath === "/programs") {
      document.title = "Academic Programs | Ganpat University";
    } else if (normalizedPath === "/faculties") {
      document.title = "Schools & Faculties | Ganpat University";
    } else if (normalizedPath === "/admissions") {
      document.title = "Admissions | Ganpat University";
    } else if (normalizedPath === "/campus") {
      document.title = "Campus & Infrastructure | Ganpat University";
    } else if (normalizedPath === "/news" || normalizedPath.startsWith("/news/")) {
      document.title = "News & Events | Ganpat University";
    } else if (normalizedPath === "/contact") {
      document.title = "Contact & Enquiry | Ganpat University";
    } else {
      document.title = "Education with Purpose | Ganpat University";
    }
  }, [normalizedPath]);

  function renderPage() {
    if (normalizedPath === "/") return <HomePage />;
    if (EDITORIAL_PAGES[normalizedPath]) {
      return <EditorialPage page={EDITORIAL_PAGES[normalizedPath]} />;
    }
    if (normalizedPath === "/faculties") return <FacultiesPage />;
    if (normalizedPath === "/programs") return <ProgramsPage />;
    if (normalizedPath === "/admissions") return <AdmissionsPage />;
    if (normalizedPath === "/campus") return <CampusPage />;
    if (normalizedPath === "/news") return <NewsPage />;
    if (normalizedPath.startsWith("/news/")) {
      return <NewsDetailPage slug={normalizedPath.replace("/news/", "")} />;
    }
    if (normalizedPath === "/contact") return <ContactPage />;
    return <HomePage />;
  }

  return (
    <>
      <MotionEffects />
      <TopBar />
      <Header />
      <main key={normalizedPath} className="page-enter">
        {renderPage()}
      </main>
      <Footer />
    </>
  );
}

export function App({ initialPath } = {}) {
  return (
    <RouterProvider initialPath={initialPath}>
      <AppRoutes />
    </RouterProvider>
  );
}

export default App;
