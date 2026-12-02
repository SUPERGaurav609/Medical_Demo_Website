import PageHero from '../components/PageHero'
import FaqSection from '../components/sections/FaqSection'
import LicenseAndPharmacist from '../components/sections/LicenseAndPharmacist'
import MissionVisionSection from '../components/sections/MissionVisionSection'
import PrescriptionPolicySection from '../components/sections/PrescriptionPolicySection'
import StatsBannerSection from '../components/sections/StatsBannerSection'
import StoreInfoQrSection from '../components/sections/StoreInfoQrSection'
import TimelineStorySection from '../components/sections/TimelineStorySection'

/** About Us page including Mission, Vision, Story, License, Safety, Store QR, and FAQs. */
function About() {
  return (
    <>
      <PageHero
        pageKey="about"
        badge="Hospital & Store Profile"
        title="Trusted Healthcare &"
        highlight="Compassionate Healing"
        description="Learn about our mission, vision, licensed pharmacy operations, experienced medical team, and commitment to transparent, accessible care."
        image="/hero-store-about.jpg"
        imageAlt="Well-stocked licensed medical store and pharmacy shelves"
        imagePosition="object-center"
      />
      <TimelineStorySection />
      <MissionVisionSection />
      <StatsBannerSection />
      <LicenseAndPharmacist />
      <PrescriptionPolicySection />
      <StoreInfoQrSection />
      <FaqSection />
    </>
  )
}

export default About
