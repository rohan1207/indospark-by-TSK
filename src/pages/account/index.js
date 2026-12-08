import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SeoHead from "@/components/seo/SeoHead";
import AccountDashboard from "@/components/account/AccountDashboard";

export default function AccountPage() {
  return (
    <>
      <SeoHead title="My Account · IndoSpark" description="Manage your IndoSpark account, orders, and addresses." />
      <Navbar />
      <AccountDashboard />
      <Footer />
    </>
  );
}
