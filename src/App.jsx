import { lazy, Suspense } from "react";

const LunaApp = lazy(() => import("./components/LunaApp/LunaApp"));
import "./styles/global.css";
import "./components/Logo/Logo.css";
import "./components/Header/Header.css";
import "./components/Hero/Hero.css";
import "./components/Signature/Signature.css";
import "./components/About/About.css";
import "./components/Rooms/Rooms.css";
import "./components/Services/Services.css";
import "./components/Experience/Experience.css";
import "./components/Schedule/Schedule.css";
import "./components/Gallery/Gallery.css";
import "./components/Reviews/Reviews.css";
import "./components/FAQ/FAQ.css";
import "./components/Booking/Booking.css";
import "./components/ContactMap/ContactMap.css";
import "./components/Legal/Legal.css";
import "./components/Footer/Footer.css";
import "./components/QuickActions/QuickActions.css";
import "./components/PawTrail/PawTrail.css";
const LegalPage = lazy(() => import("./components/Legal/LegalPage"));

export default function App() {
  if (window.location.pathname === "/privacy") {
    return <Suspense fallback={null}><LegalPage type="privacy" /></Suspense>;
  }
  if (window.location.pathname === "/terms") {
    return <Suspense fallback={null}><LegalPage type="terms" /></Suspense>;
  }
  return <Suspense fallback={null}><LunaApp /></Suspense>;
}
