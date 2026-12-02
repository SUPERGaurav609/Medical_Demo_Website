import { FileCheck2, Pill, ShieldCheck } from 'lucide-react'
import heroPharmacyImg from '../assets/hero-home.jpg'
import PageHero from '../components/PageHero'
import CategoryCatalogSection from '../components/sections/CategoryCatalogSection'
import ComplianceAtGlance from '../components/sections/ComplianceAtGlance'
import FaqSection from '../components/sections/FaqSection'
import LicenseAndPharmacist from '../components/sections/LicenseAndPharmacist'
import PrescriptionPolicySection from '../components/sections/PrescriptionPolicySection'
import PriceAndStockTable from '../components/sections/PriceAndStockTable'
import StoreInfoQrSection from '../components/sections/StoreInfoQrSection'

const PHARMACY_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: 'Licensed Retail Pharmacy',
    desc: 'Operated under valid Form 20 & 21 drug licenses.',
  },
  {
    icon: Pill,
    title: 'OTC, Wellness & Generics',
    desc: 'Categorized medicines with weekly updated stock.',
  },
  {
    icon: FileCheck2,
    title: 'MRP & Prescription Safe',
    desc: 'Strict adherence to MRP and valid prescriptions.',
  },
]

/** Pharmacy & UP FSDA Public Stock Portal page with 8 structured sections. */
function Pharmacy() {
  return (
    <>
      <PageHero
        badge="24/7 Licensed Dispensary"
        title="Genuine Medicines &"
        highlight="Verified Pharmacy Care"
        description="Browse OTC, wellness, medical devices, and generic medicines with transparent MRP pricing, weekly updated stock, and registered pharmacist support."
        primaryAction={{ label: 'Call Now', href: 'tel:+919140967607' }}
        secondaryAction={{ label: 'Contact Store', to: '/contact' }}
        image={heroPharmacyImg}
        imageAlt="Modern licensed retail pharmacy counter and medicine shelves"
        highlights={PHARMACY_HIGHLIGHTS}
      />
      <ComplianceAtGlance />
      <LicenseAndPharmacist />
      <PriceAndStockTable showPtrPtc />
      <CategoryCatalogSection />
      <PrescriptionPolicySection />
      <StoreInfoQrSection />
      <FaqSection />
    </>
  )
}

export default Pharmacy
