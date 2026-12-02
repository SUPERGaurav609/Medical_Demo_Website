import heroServicesImg from '../assets/hero-services.jpg'
import PageHero from '../components/PageHero'
import FaqSection from '../components/sections/FaqSection'
import PrescriptionPolicySection from '../components/sections/PrescriptionPolicySection'
import StatsBannerSection from '../components/sections/StatsBannerSection'
import StoreInfoQrSection from '../components/sections/StoreInfoQrSection'

/** Medical Services & Diagnostics page. */
function Services() {
  return (
    <>
      <PageHero
        pageKey="services"
        badge="Departments & Diagnostics"
        title="Comprehensive Medical"
        highlight="Services Under One Roof"
        description="Explore outpatient consultations, preventive health checkups, precision lab diagnostics, and 24/7 pharmacy care built around patient comfort."
        image={heroServicesImg}
        imageAlt="Modern pathology and digital diagnostic laboratory"
      />
      <StatsBannerSection />
      <PrescriptionPolicySection />
      <StoreInfoQrSection />
      <FaqSection />
    </>
  )
}

export default Services
