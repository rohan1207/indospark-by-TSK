import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SeoHead from "@/components/seo/SeoHead";
import AuthShell from "@/components/account/AuthShell";
import SignupForm from "@/components/account/SignupForm";

export default function AccountSignupPage() {
  return (
    <>
      <SeoHead title="Create account · IndoSpark" path="/account/signup" />
      <Navbar />
      <AuthShell mode="signup">
        <SignupForm />
      </AuthShell>
      <Footer />
    </>
  );
}
