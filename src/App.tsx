import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Home } from "./pages/Home";
import { ProjectCaseStudy } from "./pages/ProjectCaseStudy";
import { CrmCaseStudy } from "./pages/CrmCaseStudy";
import { PepulCaseStudy } from "./pages/PepulCaseStudy";
import { NotFound } from "./pages/NotFound";
import { Cursor } from "@/components/Cursor";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <Cursor />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/case-study/nibav-iot" element={<ProjectCaseStudy />} />
        <Route path="/case-study/crm-admin" element={<CrmCaseStudy />} />
        <Route path="/case-study/pepul" element={<PepulCaseStudy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
