import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar.tsx";

const AdminLayout = () => (
  <div className="flex min-h-screen bg-background w-full">
    <AdminSidebar />
    <main className="flex-1 overflow-y-auto">
      <Outlet />
    </main>
  </div>
);

export default AdminLayout;
