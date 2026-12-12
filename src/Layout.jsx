import { Outlet } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import ScrollToAnchor from "./components/ScrollToAnchor/ScrollToAnchor";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import PageMeta from "./components/PageMeta/PageMeta";

function Layout() {
  return (
    <>
      <PageMeta />
      <ScrollToAnchor />
      <ScrollToTop />
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}

export default Layout;
