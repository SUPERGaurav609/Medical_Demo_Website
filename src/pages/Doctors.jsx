import { CalendarCheck, GraduationCap, UserCheck } from 'lucide-react'
import heroDoctorsImg from '../assets/hero-about.jpg'
import PageHero from '../components/PageHero'
import AppointmentBookingSection from '../components/sections/AppointmentBookingSection'
import DoctorsGridSection from '../components/sections/DoctorsGridSection'
import FaqSection from '../components/sections/FaqSection'
import MissionVisionSection from '../components/sections/MissionVisionSection'
import PrescriptionPolicySection from '../components/sections/PrescriptionPolicySection'
import ServicesGridSection from '../components/sections/ServicesGridSection'
import StoreInfoQrSection from '../components/sections/StoreInfoQrSection'

const DOCTOR_HIGHLIGHTS = [
  {
    icon: UserCheck,
    title: '50+ Verified Specialists',
    desc: 'Board-certified physicians across major departments.',
  },
  {
    icon: GraduationCap,
    title: 'Experienced Clinical Team',
    desc: 'Years of hands-on hospital and diagnostic expertise.',
  },
  {
    icon: CalendarCheck,
    title: 'Same-Day OPD Slots',
    desc: 'Quick scheduling so you spend less time waiting.',
  },
]

/** Specialist Doctors directory page with 8 structured sections. */
function Doctors() {
  return (
    <>
      <PageHero
        badge="Medical Specialists"
        title="Meet Our Experienced"
        highlight="Doctors & Surgeons"
        description="Find qualified specialists dedicated to accurate diagnosis, clear guidance, and personalized treatment plans for every patient."
        primaryAction={{ label: 'Call Now', href: 'tel:+919140967607' }}
        secondaryAction={{ label: 'Book Appointment', to: '/appointments' }}
        image={heroDoctorsImg}
        imageAlt="Medical specialists walking in modern hospital corridor"
        highlights={DOCTOR_HIGHLIGHTS}
      />
      <DoctorsGridSection limit={6} showFilters />
      <ServicesGridSection />
      <AppointmentBookingSection />
      <MissionVisionSection />
      <PrescriptionPolicySection />
      <StoreInfoQrSection />
      <FaqSection />
    </>
  )
}

export default Doctors
