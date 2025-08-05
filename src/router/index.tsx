import React from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Mission from "../pages/Mission";
import Partners from "../pages/Partners";
import Presentation from "../pages/Presentation";
import Solutions from "../pages/Solutions";
import Team from "../pages/Team";

const RouterMapping: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Presentation />} />
        <Route path="/parceiros" element={<Partners />} />
        <Route path="/nossas-solucoes" element={<Solutions />} />

        <Route path="/institucional/time" element={<Team />} />
        <Route
          path="/institucional/missao-visao-valores"
          element={<Mission />}
        />
      </Routes>
    </Router>
  );
};

export default RouterMapping;
