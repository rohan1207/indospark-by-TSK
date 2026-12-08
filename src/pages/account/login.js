import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SeoHead from "@/components/seo/SeoHead";
import AuthShell from "@/components/account/AuthShell";
import LoginForm from "@/components/account/LoginForm";

export default function AccountLoginPage() {
  return (
    <>
      <SeoHead title="Sign in · IndoSpark" path="/account/login" />
      <Navbar />
      <AuthShell mode="login">
        <LoginForm />
      </AuthShell>
      <Footer />
    </>
  );
}
