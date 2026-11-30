import { RouterProvider } from "./context/RouterContext";
import { TopBar } from "./components/TopBar";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { ChatAssistant } from "./chatbot/ChatAssistant";
import { MotionEffects } from "./components/MotionEffects";

export default function App() {
  return (
    <RouterProvider>
      <a className="skip-link" href="#main">Skip to content</a>
      <MotionEffects />
      <TopBar />
      <Header />
      <main id="main" className="page-enter"><HomePage /></main>
      <Footer />
      <ChatAssistant />
    </RouterProvider>
  );
}
