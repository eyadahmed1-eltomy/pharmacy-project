import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import DashboardHeader from "./components/DashboardHeader";

// Pages
import Dashboard from "./pages/Dashboard";
import Medicines from "./pages/Medicines";
import ExpiryTracker from "./pages/ExpiryTracker";
import LowStock from "./pages/LowStock";
import Sales from "./pages/Sales";
import SalesHistory from "./pages/SalesHistory";
import Invoice from "./pages/Invoice";
import Stock from "./pages/Stock";
import Suppliers from "./pages/Suppliers";
import PurchaseInvoice from "./pages/PurchaseInvoice";
import Customers from "./pages/Customers";
import Reports from "./pages/Reports";
import UsersPage from "./pages/Users";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <div className="font-amiri flex h-screen bg-dashboard-bg text-white overflow-hidden">
      <BrowserRouter>
        <Sidebar />

        <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
          {/* Background linears */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px]"></div>
          </div>

          <DashboardHeader />

          <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />

              {/* Medicines */}
              <Route path="/medicines" element={<Medicines />} />
              <Route path="/medicines/expiry" element={<ExpiryTracker />} />
              <Route path="/medicines/low-stock" element={<LowStock />} />

              {/* Sales */}
              <Route path="/sales" element={<Sales />} />
              <Route path="/sales/history" element={<SalesHistory />} />

              {/* Inventory */}
              <Route path="/stock" element={<Stock />} />
              <Route path="/inventory/suppliers" element={<Suppliers />} />
              <Route path="/purchase-invoice" element={<PurchaseInvoice />} />

              {/* Other */}
              <Route path="/invoice" element={<Invoice />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/users" element={<UsersPage />} />
              <Route path="/settings" element={<Settings />} />

              <Route
                path="*"
                element={
                  <div className="flex items-center justify-center h-full text-gray-400 text-xl">
                    Page not found
                  </div>
                }
              />
            </Routes>
          </div>
        </main>
      </BrowserRouter>
    </div>
  );
}
