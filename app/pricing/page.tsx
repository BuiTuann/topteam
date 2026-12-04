
import Footer from "@/components/Home/Footer"
import PricingCards from "@/components/Pricing/PricingCards"
import SpecializedPricing from "@/components/Pricing/SpecializedPricing"
import FlexiblePasses from "@/components/Pricing/FlexiblePasses"
import PrivateSessions from "@/components/Pricing/PricvateSessions"
import SpecialDiscounts from "@/components/Pricing/SpecialDiscounts"
const Pricing = () => {
  return (
    <>
    <FlexiblePasses/>
    <PricingCards />
    <SpecializedPricing/>
    <PrivateSessions/>
    <SpecialDiscounts/>
    </>
  )
}

export default Pricing