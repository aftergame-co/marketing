import Image from '@/components/Image'

export function PricingHero() {
  return (
    <div className="bg-gg-blue pt-24">
      <h1 className="text-center text-4xl font-medium tracking-tight text-white">Aftergame pricing</h1>
      <Image src="/images/premium.png" loading="eager" alt="" width={600} height={300} className="m-auto" />
    </div>
  )
}
