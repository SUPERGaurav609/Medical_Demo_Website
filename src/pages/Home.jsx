import Hero from '../components/Hero'
import CategoryCatalogSection from '../components/sections/CategoryCatalogSection'
import ComplianceAtGlance from '../components/sections/ComplianceAtGlance'
import DoctorsGridSection from '../components/sections/DoctorsGridSection'
import LicenseAndPharmacist from '../components/sections/LicenseAndPharmacist'
import PrescriptionPolicySection from '../components/sections/PrescriptionPolicySection'
import PriceAndStockTable from '../components/sections/PriceAndStockTable'
import ServicesGridSection from '../components/sections/ServicesGridSection'
import StoreInfoQrSection from '../components/sections/StoreInfoQrSection'

/**
 * Home page combining 9 modular medical, pharmacy, and UP FSDA compliance sections.
 */
function Home() {
  return (
    <>
      <Hero />
      <ComplianceAtGlance />
      <LicenseAndPharmacist />
      <PriceAndStockTable />
      <CategoryCatalogSection />
      <ServicesGridSection />
      <DoctorsGridSection limit={3} showFilters={false} />
      <PrescriptionPolicySection />
      <StoreInfoQrSection />
    </>
  )
}

export default Home
