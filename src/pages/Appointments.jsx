import heroAppointmentsImg from '../assets/hero-home.jpg'
import PageHero from '../components/PageHero'
import AppointmentBookingSection from '../components/sections/AppointmentBookingSection'
import FaqSection from '../components/sections/FaqSection'
import PrescriptionPolicySection from '../components/sections/PrescriptionPolicySection'
import StatsBannerSection from '../components/sections/StatsBannerSection'
import StoreInfoQrSection from '../components/sections/StoreInfoQrSection'

/** Patient Appointment Booking page. */
function Appointments() {
  return (
    <>
      <PageHero
        pageKey="appointments"
        badge="OPD & Consultation Booking"
        title="Schedule Your Visit"
        highlight="With Ease & Speed"
        description="Book an appointment with our specialists or call our helpline directly for same-day OPD availability and diagnostic test slots."
        image={heroAppointmentsImg}
        imageAlt="Doctor ready for OPD consultation and patient appointment"
      />
      <AppointmentBookingSection />
      <StatsBannerSection />
      <PrescriptionPolicySection />
      <StoreInfoQrSection />
      <FaqSection />
    </>
  )
}

export default Appointments
