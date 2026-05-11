import { Route, Routes, useLocation } from "react-router-dom";
import "@/assets/css/main.scss";
import Header from "./base/header/header";
import Footer from "./base/footer/footer";

import { useEffect, useState } from "react";
import Challenge from "./pages/challenge/challenge";
import Steps from "./pages/steps/steps";
import About from "./pages/about/about";
import Milestones from "./pages/milestones/milestones";
function App() {
  const [logged, setLogged] = useState(false);
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <main className="main">
      <Header logged={logged} />
      <Routes>
        <Route path="" element={<Challenge />} />
        <Route path="/steps" element={<Steps />} />
        <Route path="/milestones" element={<Milestones />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
    </main>
  );
}

export default App;
