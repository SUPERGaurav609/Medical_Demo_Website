import PageHero from '../components/PageHero'
import FaqSection from '../components/sections/FaqSection'
import LicenseAndPharmacist from '../components/sections/LicenseAndPharmacist'
import PrescriptionPolicySection from '../components/sections/PrescriptionPolicySection'
import PriceAndStockTable from '../components/sections/PriceAndStockTable'
import StoreInfoQrSection from '../components/sections/StoreInfoQrSection'

/** Pharmacy & UP FSDA Public Stock Portal page. */
function Pharmacy() {
  return (
    <>
      <PageHero
        pageKey="pharmacy"
        badge="24/7 Licensed Dispensary"
        title="Genuine Medicines &"
        highlight="Verified Pharmacy Care"
        description="Browse OTC, wellness, medical devices, and generic medicines with transparent MRP pricing, weekly updated stock, and registered pharmacist support."
        image="/hero-store-pharmacy.jpg"
        imageAlt="Modern pharmacy counter and stocked medicine shelves"
        imagePosition="object-center"
      />
      <LicenseAndPharmacist />
      <PriceAndStockTable showPtrPtc />
      <PrescriptionPolicySection />
      <StoreInfoQrSection />
      <FaqSection />
    </>
  )
}

export default Pharmacy
