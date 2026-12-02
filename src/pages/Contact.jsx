import PageHero from '../components/PageHero'
import ContactFormAndMapSection from '../components/sections/ContactFormAndMapSection'
import FaqSection from '../components/sections/FaqSection'
import LicenseAndPharmacist from '../components/sections/LicenseAndPharmacist'
import PrescriptionPolicySection from '../components/sections/PrescriptionPolicySection'
import StoreInfoQrSection from '../components/sections/StoreInfoQrSection'

/** Contact & Emergency Helpline page. */
function Contact() {
  return (
    <>
      <PageHero
        pageKey="contact"
        badge="24/7 Support & Directions"
        title="Always Here When"
        highlight="You Need Care Most"
        description="Reach our medical center and licensed pharmacy for urgent inquiries, store timings, map directions, or prescription assistance."
        image="/hero-store-contact.jpg"
        imageAlt="Organized medical store aisle with stocked medicines"
        imagePosition="object-center"
      />
      <StoreInfoQrSection />
      <ContactFormAndMapSection />
      <LicenseAndPharmacist />
      <PrescriptionPolicySection />
      <FaqSection />
    </>
  )
}

export default Contact
