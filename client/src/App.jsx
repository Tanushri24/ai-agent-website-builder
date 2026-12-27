import { BrowserRouter, Routes, Route } from "react-router-dom";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Landing from "./pages/Landing";
import Preview from "./pages/Preview";
import Site from "./pages/Site";
import Admin from "./pages/Admin";

const Home = () => (localStorage.getItem("token") ? <Dashboard /> : <Landing />);

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Auth key="login" mode="login" />} />
        <Route path="/register" element={<Auth key="register" mode="register" />} />
        <Route path="/preview/:id" element={<Preview />} />
        <Route path="/site/:id" element={<Site />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}