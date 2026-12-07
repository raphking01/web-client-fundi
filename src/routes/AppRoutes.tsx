import { Routes, Route } from "react-router-dom";
import Entre from "../pages/entre";
import Login from "../pages/login";
import Inscription from "../pages/inscrition";
import Otp from "../pages/otp";
import Home from "../pages/home";
import ServicesByCategory from "../pages/ServicesByCategory";
import ServiceRequestFlow from "../pages/ServiceRequestFlow";
import DashboardSection from "../pages/DashboardSection";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Entre />} />
      <Route path="/login" element={<Login />} />
      <Route path="/inscription" element={<Inscription />} />
      <Route path="/otp" element={<Otp />} />
      <Route path="/dashboard" element={<Home />} />
      <Route path="/dashboard/artisans" element={<Home />} />
      <Route path="/dashboard/:section" element={<DashboardSection />} />
      <Route
        path="/dashboard/categories/:categoryId/services"
        element={<ServicesByCategory />}
      />
      <Route
        path="/dashboard/services/:serviceId/request/:step"
        element={<ServiceRequestFlow />}
      />
    </Routes>
  );
}

export default App;