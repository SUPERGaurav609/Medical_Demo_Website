import PageHero from '../components/PageHero'
import CertificatesSection from '../components/sections/CertificatesSection'

/** Pharmacy Certifications & Statutory Licenses page showing only Hero and Certificates. */
function Certificates() {
  return (
    <>
      <PageHero
        pageKey="certificates"
        badge="UP FSDA & Pharmacy Council Records"
        title="Verified Pharmacy"
        highlight="Licenses & Certificates"
        description="Inspect our retail drug licenses (Form 20 & Form 21), Uttar Pradesh Pharmacy Council pharmacist registration, cold-chain compliance, and public store disclosures."
        image="/national-cancer-institute-NFvdKIhxYlU-unsplash.jpg"
        imageAlt="Stethoscope and digital medical compliance portal"
        imagePosition="object-center"
      />
      <CertificatesSection />
    </>
  )
}

export default Certificates
