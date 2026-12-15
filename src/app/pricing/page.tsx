import { PricingHero } from '@/sections/pricing/PricingHero'
import { PricingPlans } from '@/sections/pricing/PricingPlans'
import { PricingTickets } from '@/sections/pricing/PricingTickets'
import { PricingFaqs } from '@/sections/pricing/PricingFaqs'
import { CallToAction } from '@/sections/CallToAction'
import { pageMetadata } from '@/utils/site'

export const metadata = pageMetadata({
  path: '/pricing',
  title: 'Pricing: free, Aftergame Plus and Aftergame Star',
  description:
    'Aftergame is free with no ads. Plus for players from US$2.49 a month, Star for organizers from US$9.99, and ticketing at 3.5% plus Stripe fees.',
})

export default function Pricing() {
  return (
    <main>
      <PricingHero />
      <PricingPlans />
      <PricingTickets />
      <PricingFaqs />
      <CallToAction />
    </main>
  )
}
