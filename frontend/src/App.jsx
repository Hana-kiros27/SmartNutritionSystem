import { BrowserRouter, Routes, Route } from "react-router-dom";

// import ServiceDetails from "./pages/ServiceDetails";
// import PortfolioDetails from "./pages/PortfolioDetails";
// import Terms from "./pages/Terms";
// import Privacy from "./pages/Privacy";
// import NotFound from "./pages/NotFound";
import Home from "./markup/pages/Home";
import Header from "./markup/components/Header/Header";
function App() {
  return (
    <BrowserRouter>

      {/* ✅ Header will appear on all pages */}
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/service" element={<ServiceDetails />} /> */}
        {/* <Route path="/portfolio" element={<PortfolioDetails />} /> */}
        {/* <Route path="/terms" element={<Terms />} /> */}
        {/* <Route path="/privacy" element={<Privacy />} /> */}
        {/* 404 */}
        {/* <Route path="*" element={<NotFound />} /> */}
      </Routes>

    </BrowserRouter>
  );
}

export default App;