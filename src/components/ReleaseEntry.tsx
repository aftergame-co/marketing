import Link from 'next/link'
import clsx from 'clsx'
import Image from '@/components/Image'
import type { ReactNode } from 'react'
import {
  type ChangeLabels,
  type ChangeType,
  type PremiumPlan,
  type Release,
  PLAN_NAMES,
  formatReleaseDate,
} from '@/utils/releases'

// Pill colours per change type (tokens in src/styles/tailwind.css, matching the app)
const PILL_CLASSES: Record<ChangeType, string> = {
  feature: 'bg-changelog-feature text-on-changelog-feature',
  improvement: 'bg-changelog-improvement text-on-changelog-improvement',
  fix: 'bg-changelog-fix text-on-changelog-fix',
}

// The app's plan icons, shown in the pill of a change that needs that plan
const PLAN_ICONS: Record<PremiumPlan, string> = {
  plus: '/images/premium/plus.png',
  star: '/images/premium/star.png',
}

/**
 * One release: images, heading, date/build, blurb, then each section's changes with New/Improved/Fixed pills.
 * `children` (story) render between the blurb and the sections. `eagerImage` loads the first image
 * eagerly (pass it when the entry is the first thing on the page).
 */
export function ReleaseEntry({
  release,
  labels,
  blurbHtml,
  as: Heading = 'h2',
  href,
  eagerImage,
  children,
}: {
  release: Release
  labels: ChangeLabels
  blurbHtml: string | null
  as?: 'h1' | 'h2'
  href?: string
  eagerImage?: boolean
  children?: ReactNode
}) {
  const SectionHeading = Heading === 'h1' ? 'h2' : 'h3'
  const title = `Version ${release.version}`

  return (
    <div>
      <Heading className="text-3xl font-medium tracking-tight text-gray-900">
        {href ? (
          <Link href={href} className="hover:text-gg-blue">
            {title}
          </Link>
        ) : (
          title
        )}
      </Heading>
      <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-gray-500">
        <time dateTime={release.date}>{formatReleaseDate(release.date)}</time>
        {release.build && <span>· Build {release.build}</span>}
      </p>
      {release.images.map((image, index) => (
        <figure key={image.src} className="mt-2 mb-4">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 768px) 42rem, 100vw"
            loading={eagerImage && index === 0 ? 'eager' : undefined}
            className="mx-auto max-h-[80vh] w-auto rounded-2xl border border-gray-200"
          />
          {image.caption && <figcaption className="mt-2 text-center text-sm text-gray-500">{image.caption}</figcaption>}
        </figure>
      ))}
      {blurbHtml && <div className="mt-4 text-lg text-gray-700" dangerouslySetInnerHTML={{ __html: blurbHtml }} />}
      {children}
      {release.sections.map((section, sectionIndex) => (
        <div key={sectionIndex} className="mt-8">
          <SectionHeading className="text-lg font-semibold text-gray-900">{section.title}</SectionHeading>
          <ul role="list" className="mt-3 space-y-3">
            {section.changes.map((change, changeIndex) => (
              <li key={changeIndex} className="flex gap-x-3 text-sm text-gray-700">
                <span
                  className={clsx(
                    'relative mt-0.5 h-fit w-23 shrink-0 rounded-full py-0.5 text-center text-xs font-medium',
                    PILL_CLASSES[change.type],
                  )}
                  title={change.plan && PLAN_NAMES[change.plan]}
                >
                  {labels[change.type]}
                  {/* The label stays centred on the whole pill, with the plan's icon on a page-coloured chip at its end */}
                  {change.plan && (
                    <span className="absolute top-1/2 right-0.75 -translate-y-1/2 rounded-full bg-gray-50 p-px">
                      <Image
                        src={PLAN_ICONS[change.plan]}
                        alt={PLAN_NAMES[change.plan]}
                        width={12}
                        height={12}
                        className="block size-3"
                      />
                    </span>
                  )}
                </span>
                <span>{change.text}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
