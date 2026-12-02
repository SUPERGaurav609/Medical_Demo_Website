import Hero from '../components/Hero'
import HomeCertificateSection from '../components/sections/HomeCertificateSection'
import LicenseAndPharmacist from '../components/sections/LicenseAndPharmacist'
import PrescriptionPolicySection from '../components/sections/PrescriptionPolicySection'
import PriceAndStockTable from '../components/sections/PriceAndStockTable'
import StoreInfoQrSection from '../components/sections/StoreInfoQrSection'

/**
 * Redesigned modern Home page alternating dark clinical slate-emerald bands and crisp light surfaces.
 */
function Home() {
  return (
    <>
      <Hero />
      <HomeCertificateSection />
      <LicenseAndPharmacist dark />
      <PriceAndStockTable />
      <PrescriptionPolicySection />
      <StoreInfoQrSection />
    </>
  )
}

export default Home
