import { Container } from '@/components/Container'
import { pageMetadata } from '@/utils/site'

export const metadata = pageMetadata({
  path: '/contact/organizer',
  title: 'Get in touch',
  description: 'Tell us about your event and we’ll help you set it up on Aftergame.',
})

export default function OrganizerContact() {
  return (
    <main className="pt-20">
      <section id="contact-us" aria-label="Get in touch" className="py-12">
        <Container>
          {/* The form shows its own heading inside the frame */}
          <h1 className="sr-only">Get in touch</h1>
          <div className="relative overflow-hidden rounded-xl">
            <div className="absolute top-0 right-0 left-0 z-10 h-15 bg-white" />
            <iframe
              title="Organizer contact form"
              src="https://aftergame.notion.site/ebd//886176cc981d83758743010936851d06"
              className="-mt-16 h-355 w-full sm:h-315"
            />
          </div>
        </Container>
      </section>
    </main>
  )
}
