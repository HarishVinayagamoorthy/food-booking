import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { MobileCartFooter } from "./MobileCartFooter";

export function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 mt-[72px] pb-24 lg:pb-0">
        <Outlet />
      </main>
      <Footer />
      <MobileCartFooter />
    </div>
  );
}
