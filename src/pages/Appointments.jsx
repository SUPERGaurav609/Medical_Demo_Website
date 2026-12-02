import { CalendarClock, CheckCircle2, PhoneCall } from 'lucide-react'
import heroAppointmentsImg from '../assets/hero-home.jpg'
import PageHero from '../components/PageHero'
import AppointmentBookingSection from '../components/sections/AppointmentBookingSection'
import DoctorsGridSection from '../components/sections/DoctorsGridSection'
import FaqSection from '../components/sections/FaqSection'
import PrescriptionPolicySection from '../components/sections/PrescriptionPolicySection'
import ServicesGridSection from '../components/sections/ServicesGridSection'
import StatsBannerSection from '../components/sections/StatsBannerSection'
import StoreInfoQrSection from '../components/sections/StoreInfoQrSection'

const APPOINTMENT_HIGHLIGHTS = [
  {
    icon: CalendarClock,
    title: 'Flexible OPD Timings',
    desc: 'Mon - Sat, 8:00 AM - 9:00 PM with instant confirmation.',
  },
  {
    icon: PhoneCall,
    title: 'Direct Helpline Booking',
    desc: 'Speak directly with our desk for urgent consultations.',
  },
  {
    icon: CheckCircle2,
    title: 'Minimal Wait Time',
    desc: 'Pre-booked visits ensure smooth check-in at reception.',
  },
]

/** Patient Appointment Booking page with 8 structured sections. */
function Appointments() {
  return (
    <>
      <PageHero
        badge="OPD & Consultation Booking"
        title="Schedule Your Visit"
        highlight="With Ease & Speed"
        description="Book an appointment with our specialists or call our helpline directly for same-day OPD availability and diagnostic test slots."
        primaryAction={{ label: 'Call Now', href: 'tel:+919140967607' }}
        secondaryAction={{ label: 'View Doctors', to: '/doctors' }}
        image={heroAppointmentsImg}
        imageAlt="Doctor ready for OPD consultation and patient appointment"
        highlights={APPOINTMENT_HIGHLIGHTS}
      />
      <AppointmentBookingSection />
      <DoctorsGridSection limit={3} showFilters={false} />
      <ServicesGridSection />
      <StatsBannerSection />
      <PrescriptionPolicySection />
      <StoreInfoQrSection />
      <FaqSection />
    </>
  )
}

export default Appointments
