import { Outlet } from "react-router";

export function SiteLayout() {
  return (
    <div className="min-h-screen bg-[linear-gradient(rgba(7,13,24,0.66),rgba(7,13,24,0.66)),url('/images/nature-bg.jpg')] bg-cover bg-center bg-fixed p-4 text-slate-100 sm:p-3">
      <main>
        <Outlet />
      </main>
    </div>
  );
}
