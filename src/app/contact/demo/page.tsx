import { Container } from '@/components/Container'
import { pageMetadata } from '@/utils/site'

export const metadata = pageMetadata({
  path: '/contact/demo',
  title: 'Book a demo',
  description: 'Book a demo of Aftergame for your convention, game store or publishing company.',
})

export default function Demo() {
  return (
    <main className="pt-20">
      <section id="contact-us" aria-label="Aftergame demo" className="py-12">
        <Container>
          {/* The form shows its own heading inside the frame */}
          <h1 className="sr-only">Book a demo</h1>
          <div className="relative overflow-hidden rounded-xl">
            <div className="absolute top-0 right-0 left-0 z-10 h-15 bg-white" />
            <iframe
              title="Demo request form"
              src="https://aftergame.notion.site/ebd//19e176cc981d80a7bca2c21e55198402"
              className="-mt-16 h-330 w-full sm:h-290"
            />
          </div>
        </Container>
      </section>
    </main>
  )
}
