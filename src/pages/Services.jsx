import { Activity, FlaskConical, Stethoscope } from 'lucide-react'
import heroServicesImg from '../assets/hero-services.jpg'
import PageHero from '../components/PageHero'
import CategoryCatalogSection from '../components/sections/CategoryCatalogSection'
import ComplianceAtGlance from '../components/sections/ComplianceAtGlance'
import FaqSection from '../components/sections/FaqSection'
import PrescriptionPolicySection from '../components/sections/PrescriptionPolicySection'
import ServicesGridSection from '../components/sections/ServicesGridSection'
import StatsBannerSection from '../components/sections/StatsBannerSection'
import StoreInfoQrSection from '../components/sections/StoreInfoQrSection'

const SERVICE_HIGHLIGHTS = [
  {
    icon: Stethoscope,
    title: 'General & Specialty OPD',
    desc: 'Daily consultations across major medical departments.',
  },
  {
    icon: FlaskConical,
    title: 'Pathology & Lab Tests',
    desc: 'Fast digital reports for blood tests and health panels.',
  },
  {
    icon: Activity,
    title: '24/7 Emergency Support',
    desc: 'Immediate triage and critical care assistance.',
  },
]

/** Medical Services & Diagnostics page with 8 structured sections. */
function Services() {
  return (
    <>
      <PageHero
        badge="Departments & Diagnostics"
        title="Comprehensive Medical"
        highlight="Services Under One Roof"
        description="Explore outpatient consultations, preventive health checkups, precision lab diagnostics, and 24/7 pharmacy care built around patient comfort."
        primaryAction={{ label: 'Call Now', href: 'tel:+919140967607' }}
        secondaryAction={{ label: 'Book Appointment', to: '/appointments' }}
        image={heroServicesImg}
        imageAlt="Modern pathology and digital diagnostic laboratory"
        highlights={SERVICE_HIGHLIGHTS}
      />
      <ServicesGridSection />
      <StatsBannerSection />
      <CategoryCatalogSection />
      <PrescriptionPolicySection />
      <ComplianceAtGlance />
      <StoreInfoQrSection />
      <FaqSection />
    </>
  )
}

export default Services
