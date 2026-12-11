import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import ScrollToAnchor from "./components/ScrollToAnchor/ScrollToAnchor";

function Layout() {
  return (
    <>
      <ScrollToAnchor />
      <ScrollToTop />
      <Navbar />
      <main id="contenido" tabIndex="-1">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default Layout;
