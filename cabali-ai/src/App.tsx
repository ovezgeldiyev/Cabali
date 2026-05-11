import { Route, Routes, useLocation } from "react-router-dom";
import "@/assets/css/main.scss";
import { useEffect } from "react";
import { Footer } from "@/components/footer";
import Header from "@/components/header/header";
import { Challenge } from "./pages/challenge/challenge";
import Milestones from "./pages/milestones/milestones";
import About from "./pages/about/about";
import Steps from "./pages/steps/steps";
import ForX from "./pages/for-x/for-x";

function App() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <main className="main">
      <Header /> 
      <Routes>
        <Route path="" element={<Challenge />} />
        <Route path="/steps" element={<Steps />} />
        <Route path="/milestones" element={<Milestones />} />
        <Route path="/for-x" element={<ForX />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
    </main>
  );
}

export default App;
