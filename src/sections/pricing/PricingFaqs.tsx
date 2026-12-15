import { Container } from '@/components/Container'

const faqs = [
  {
    question: 'Is Aftergame free?',
    answer:
      'Yes. Logging plays, managing your collection, finding players and events, messaging, groups and events of up to 50 attendees are all free, with no ads. Aftergame Plus and Aftergame Star add extra features and keep Aftergame ad-free.',
  },
  {
    question: 'What is the difference between Aftergame Plus and Aftergame Star?',
    answer:
      'Plus is for players: deeper filters for your games, plays and stats, more detailed leaderboards, automatic syncing from BoardGameGeek and early access to new features. Star is for organizers: it includes everything in Plus and unlocks the organizer tools for one group, such as larger events, check-in, waitlists, forms, Play to Win, rooms and tables, a lending library and embeds.',
  },
  {
    question: 'How much does it cost to sell tickets?',
    answer:
      'Aftergame takes 3.5% of each sale, plus Stripe’s payment processing fee, which varies by country. There are no per-badge fees, and you don’t need a subscription to sell tickets.',
  },
  {
    question: 'How many people can come to my event?',
    answer:
      'Up to 50 attendees on the free plan and up to 200 with Aftergame Star. Events that sell tickets through Aftergame have no limit.',
  },
  {
    question: 'Does one Star subscription cover several groups?',
    answer:
      'One Aftergame Star subscription covers one group, and every admin of that group gets its organizer features.',
  },
]

export function PricingFaqs() {
  return (
    <section id="faqs" aria-labelledby="faqs-title" className="pb-32">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2 id="faqs-title" className="text-3xl font-medium tracking-tight text-gray-900">
            Questions about pricing
          </h2>
          <dl className="mt-8 divide-y divide-gray-200">
            {faqs.map(({ question, answer }) => (
              <div key={question} className="py-6">
                <dt className="text-lg font-semibold text-gray-900">{question}</dt>
                <dd className="mt-2 text-gray-700">{answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  )
}
