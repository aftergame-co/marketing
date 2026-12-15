import { ConventionsHero } from '@/sections/conventions/ConventionsHero'
import { ConventionsOverview } from '@/sections/conventions/ConventionsOverview'
import { ConventionsPrimary } from '@/sections/conventions/ConventionsPrimary'
import { ConventionsEmbed } from '@/sections/conventions/ConventionsEmbed'
import { ConventionsSecondary } from '@/sections/conventions/ConventionsSecondary'
import { ConventionsPosts } from '@/sections/conventions/ConventionsPosts'
import { ConventionsContact } from '@/sections/conventions/ConventionsContact'
import { pageMetadata } from '@/utils/site'

export const metadata = pageMetadata({
  path: '/conventions',
  title: 'Board game convention software: schedule, tickets, check-in',
  description:
    'Run your tabletop convention on Aftergame: a shared schedule, seat claiming, ticketing at 3.5% plus Stripe fees, check-in, lending library and Play to Win.',
})

export default function Conventions() {
  return (
    <main className="pt-20">
      <ConventionsHero />
      <ConventionsOverview />
      <ConventionsPrimary />
      <ConventionsEmbed />
      <ConventionsSecondary />
      <ConventionsPosts />
      <ConventionsContact />
    </main>
  )
}
