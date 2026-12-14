import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SeoHead from "@/components/seo/SeoHead";
import VideoTestimonialsPage from "@/components/testimonials/VideoTestimonialsPage";

export default function TestimonialsPage() {
  return (
    <>
      <SeoHead
        title="Video Testimonials"
        description="Watch video testimonials from structural engineers and builders who use ICFS chemical and mechanical anchor fasteners."
        path="/testimonials"
      />
      <Navbar />
      <main>
        <VideoTestimonialsPage />
      </main>
      <Footer />
    </>
  );
}
