import Hero from '../components/Hero'
import HomeCertificateSection from '../components/sections/HomeCertificateSection'
import LicenseAndPharmacist from '../components/sections/LicenseAndPharmacist'
import PrescriptionPolicySection from '../components/sections/PrescriptionPolicySection'
import PriceAndStockTable from '../components/sections/PriceAndStockTable'
import StoreInfoQrSection from '../components/sections/StoreInfoQrSection'

/**
 * Home page combining Hero, Certificate, License & Pharmacist, Price & Stock List, Safety Pledges, and Store QR.
 */
function Home() {
  return (
    <>
      <Hero />
      <HomeCertificateSection />
      <LicenseAndPharmacist />
      <PriceAndStockTable />
      <PrescriptionPolicySection />
      <StoreInfoQrSection />
    </>
  )
}

export default Home
