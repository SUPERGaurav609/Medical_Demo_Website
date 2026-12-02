import { Clock, MapPin, Phone } from 'lucide-react'
import heroContactImg from '../assets/hero-about.jpg'
import PageHero from '../components/PageHero'
import ComplianceAtGlance from '../components/sections/ComplianceAtGlance'
import ContactFormAndMapSection from '../components/sections/ContactFormAndMapSection'
import FaqSection from '../components/sections/FaqSection'
import LicenseAndPharmacist from '../components/sections/LicenseAndPharmacist'
import PrescriptionPolicySection from '../components/sections/PrescriptionPolicySection'
import ServicesGridSection from '../components/sections/ServicesGridSection'
import StoreInfoQrSection from '../components/sections/StoreInfoQrSection'

const CONTACT_HIGHLIGHTS = [
  {
    icon: Phone,
    title: '24/7 Helpline',
    desc: 'Call +91 9140967607 anytime for urgent care.',
  },
  {
    icon: Clock,
    title: 'OPD & Store Hours',
    desc: 'Mon - Sat: 8 AM - 9 PM • Pharmacy open 24/7.',
  },
  {
    icon: MapPin,
    title: 'Easy Location Access',
    desc: 'Sector O, Aliganj, Lucknow 226021 • Counter QR & Map.',
  },
]

/** Contact & Emergency Helpline page with 8 structured sections. */
function Contact() {
  return (
    <>
      <PageHero
        badge="24/7 Support & Directions"
        title="Always Here When"
        highlight="You Need Care Most"
        description="Reach our medical center and licensed pharmacy for urgent inquiries, store timings, map directions, or prescription assistance."
        primaryAction={{ label: 'Call Now', href: 'tel:+919140967607' }}
        secondaryAction={{ label: 'Visit Pharmacy', to: '/pharmacy' }}
        image={heroContactImg}
        imageAlt="Medical center reception and patient support lobby"
        highlights={CONTACT_HIGHLIGHTS}
      />
      <StoreInfoQrSection />
      <ContactFormAndMapSection />
      <LicenseAndPharmacist />
      <ComplianceAtGlance />
      <ServicesGridSection />
      <PrescriptionPolicySection />
      <FaqSection />
    </>
  )
}

export default Contact
