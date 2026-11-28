import { Navigate, Route, Routes } from "react-router-dom";
import { CheckInPage } from "../pages/CheckInPage";
import { HomePage } from "../pages/HomePage";
import { OrientacoesPage } from "../pages/OrientacoesPage";
import { PessoaAcompanhadaPage } from "../pages/PessoaAcompanhadaPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/pessoa-acompanhada" element={<PessoaAcompanhadaPage />} />
      <Route path="/check-in" element={<CheckInPage />} />
      <Route path="/orientacoes" element={<OrientacoesPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
