import heroDoctorsImg from '../assets/hero-home.jpg'
import PageHero from '../components/PageHero'
import AppointmentBookingSection from '../components/sections/AppointmentBookingSection'
import FaqSection from '../components/sections/FaqSection'
import MissionVisionSection from '../components/sections/MissionVisionSection'
import PrescriptionPolicySection from '../components/sections/PrescriptionPolicySection'
import StoreInfoQrSection from '../components/sections/StoreInfoQrSection'

/** Specialist Doctors page. */
function Doctors() {
  return (
    <>
      <PageHero
        pageKey="doctors"
        badge="Medical Specialists"
        title="Meet Our Experienced"
        highlight="Doctors & Surgeons"
        description="Find qualified specialists dedicated to accurate diagnosis, clear guidance, and personalized treatment plans for every patient."
        image={heroDoctorsImg}
        imageAlt="Specialist doctor in white coat with stethoscope"
      />
      <AppointmentBookingSection />
      <MissionVisionSection />
      <PrescriptionPolicySection />
      <StoreInfoQrSection />
      <FaqSection />
    </>
  )
}

export default Doctors
