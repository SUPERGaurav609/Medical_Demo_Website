import { Award, Building2, HeartHandshake } from 'lucide-react'
import heroAboutImg from '../assets/hero-about.jpg'
import PageHero from '../components/PageHero'
import ComplianceAtGlance from '../components/sections/ComplianceAtGlance'
import FaqSection from '../components/sections/FaqSection'
import LicenseAndPharmacist from '../components/sections/LicenseAndPharmacist'
import MissionVisionSection from '../components/sections/MissionVisionSection'
import PrescriptionPolicySection from '../components/sections/PrescriptionPolicySection'
import StatsBannerSection from '../components/sections/StatsBannerSection'
import StoreInfoQrSection from '../components/sections/StoreInfoQrSection'
import TimelineStorySection from '../components/sections/TimelineStorySection'

const ABOUT_HIGHLIGHTS = [
  {
    icon: Award,
    title: 'UP FSDA Compliant',
    desc: 'Form 20 & 21 licensed pharmacy with weekly stock disclosure.',
  },
  {
    icon: Building2,
    title: 'Modern Infrastructure',
    desc: 'OPD clinics, digital diagnostics, and 24/7 dispensary.',
  },
  {
    icon: HeartHandshake,
    title: 'Patient-First Care',
    desc: 'Honest MRP pricing and registered pharmacist guidance.',
  },
]

/** About Us page with 9 sections including Mission, Vision, Story, and Compliance. */
function About() {
  return (
    <>
      <PageHero
        badge="Hospital & Store Profile"
        title="Trusted Healthcare &"
        highlight="Compassionate Healing"
        description="Learn about our mission, vision, licensed pharmacy operations, experienced medical team, and commitment to transparent, accessible care."
        primaryAction={{ label: 'Call Now', href: 'tel:+919140967607' }}
        secondaryAction={{ label: 'Meet Our Doctors', to: '/doctors' }}
        image={heroAboutImg}
        imageAlt="Modern medical center architecture and care team"
        highlights={ABOUT_HIGHLIGHTS}
      />
      <TimelineStorySection />
      <MissionVisionSection />
      <StatsBannerSection />
      <ComplianceAtGlance />
      <LicenseAndPharmacist />
      <PrescriptionPolicySection />
      <StoreInfoQrSection />
      <FaqSection />
    </>
  )
}

export default About
