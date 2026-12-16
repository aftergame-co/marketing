'use client'

import { Fragment, useEffect, useRef, useState } from 'react'
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react'
import clsx from 'clsx'
import { AnimatePresence, motion } from 'motion/react'
import { useDebouncedCallback } from 'use-debounce'

import { AppScreen } from '@/components/AppScreen'
import { CircleBackground } from '@/components/CircleBackground'
import { Container } from '@/components/Container'
import { PhoneFrame } from '@/components/PhoneFrame'
import {
  DeviceTouchIconDark,
  DeviceTouchIconLight,
  DeviceListIconDark,
  DeviceListIconLight,
  DeviceUserIconDark,
  DeviceUserIconLight,
  DeviceMessageIconLight,
  DeviceMessageIconDark,
} from '@/components/DeviceIcons'
import Image from '@/components/Image'

const MotionAppScreenBody = motion.create(AppScreen.Body)

const features = [
  {
    name: 'Plan a game',
    description:
      'You can choose to allow your attendees to plan games for others to join that will be added to the full schedule.',
    icon: DeviceUserIconLight,
    selectedicon: DeviceUserIconDark,
    screen: Screen1,
  },
  {
    name: 'Build your schedule',
    description:
      'Attendees can craft their schedule, browsing with filters for what their friends are playing, available seats, playing time, and much more.',
    icon: DeviceListIconLight,
    selectedicon: DeviceListIconDark,
    screen: Screen2,
  },
  {
    name: 'Claim a seat',
    description:
      'Attendees can claim seats in advance for themselves and their guests to make sure they get to play everything they want to.',
    icon: DeviceTouchIconLight,
    selectedicon: DeviceTouchIconDark,
    screen: Screen3,
  },
  {
    name: 'Coordinate on the go',
    description:
      'Handle last minute changes smoothly with the ability to chat with everyone who is interested or claimed a seat.',
    icon: DeviceMessageIconLight,
    selectedicon: DeviceMessageIconDark,
    screen: Screen4,
  },
]

const maxZIndex = 2147483647

const bodyVariantBackwards = {
  opacity: 0,
  filter: 'blur(4px)',
  zIndex: 0,
  transition: { duration: 0.4 },
}

type CustomAnimationProps = {
  isForwards: boolean
  changeCount: number
}

const bodyVariantForwards = (custom: CustomAnimationProps) => ({
  opacity: 0,
  zIndex: maxZIndex - custom.changeCount,
  transition: { duration: 0.4 },
})

const bodyAnimation = {
  initial: 'initial',
  animate: 'animate',
  exit: 'exit',
  variants: {
    initial: (custom: CustomAnimationProps) => (custom.isForwards ? bodyVariantForwards(custom) : bodyVariantBackwards),
    animate: (custom: CustomAnimationProps) => ({
      opacity: 1,
      scale: 1,
      zIndex: maxZIndex / 2 - custom.changeCount,
      filter: 'blur(0px)',
      transition: { duration: 0.4 },
    }),
    exit: (custom: CustomAnimationProps) => (custom.isForwards ? bodyVariantBackwards : bodyVariantForwards(custom)),
  },
}

type ScreenProps = { custom?: CustomAnimationProps; animated?: boolean }

function Screen1({ custom, animated = false }: ScreenProps) {
  return (
    <AppScreen className="relative w-full">
      <MotionAppScreenBody className="z-10 bg-transparent!" {...(animated ? { ...bodyAnimation, custom } : {})}>
        <div className="relative h-full">
          <Image
            src="/images/conventions/screen-1.png"
            alt="Planning a game of Sky Team at the London Games Weekender, in the Main Hall at Table 3"
            fill
            sizes="320px"
            className="pointer-events-none"
          />
        </div>
      </MotionAppScreenBody>
    </AppScreen>
  )
}

function Screen2({ custom, animated = false }: ScreenProps) {
  return (
    <AppScreen className="w-full">
      <MotionAppScreenBody {...(animated ? { ...bodyAnimation, custom } : {})}>
        <div className="relative h-full">
          <Image
            src="/images/conventions/screen-2.png"
            alt="The London Games Weekender's full schedule, showing the sessions friends are going to"
            fill
            sizes="320px"
          />
        </div>
      </MotionAppScreenBody>
    </AppScreen>
  )
}

function Screen3({ custom, animated = false }: ScreenProps) {
  return (
    <AppScreen className="w-full">
      <MotionAppScreenBody {...(animated ? { ...bodyAnimation, custom } : {})}>
        <div className="relative h-full">
          <Image
            src="/images/conventions/screen-3.png"
            alt="A Cascadia demo at the London Games Weekender with two of its four seats taken, and a Claim seat button"
            fill
            sizes="320px"
          />
        </div>
      </MotionAppScreenBody>
    </AppScreen>
  )
}

function Screen4({ custom, animated = false }: ScreenProps) {
  return (
    <AppScreen className="w-full">
      <MotionAppScreenBody {...(animated ? { ...bodyAnimation, custom } : {})}>
        <div className="relative h-full">
          <Image
            src="/images/conventions/screen-4.png"
            alt="Players talking in the Cascadia demo's discussion before it starts"
            fill
            sizes="320px"
          />
        </div>
      </MotionAppScreenBody>
    </AppScreen>
  )
}

function usePrevious<T>(value: T) {
  let [current, setCurrent] = useState(value)
  let [previous, setPrevious] = useState<T>()

  if (value !== current) {
    setPrevious(current)
    setCurrent(value)
  }

  return previous
}

function FeaturesDesktop() {
  let [changeCount, setChangeCount] = useState(0)
  let [selectedIndex, setSelectedIndex] = useState(0)
  let prevIndex = usePrevious(selectedIndex)
  let isForwards = prevIndex === undefined ? true : selectedIndex > prevIndex

  let onChange = useDebouncedCallback(
    (selectedIndex: number) => {
      setSelectedIndex(selectedIndex)
      setChangeCount((changeCount) => changeCount + 1)
    },
    100,
    { leading: true },
  )

  return (
    <TabGroup
      as="div"
      className="grid grid-cols-12 items-center gap-8 lg:gap-16 xl:gap-24"
      selectedIndex={selectedIndex}
      onChange={onChange}
      vertical
    >
      <TabList className="relative z-10 order-last col-span-6 space-y-4">
        {features.map((feature, featureIndex) => (
          <div key={feature.name} className="relative rounded-2xl transition-colors hover:bg-white/20">
            {featureIndex === selectedIndex && (
              <motion.div
                layoutId="activeBackground"
                className="absolute inset-0 bg-gray-100"
                style={{ borderRadius: 16 }}
              />
            )}
            <div className="relative z-10 p-6">
              {featureIndex === selectedIndex && <feature.selectedicon className="h-8 w-8" />}
              {featureIndex !== selectedIndex && <feature.icon className="h-8 w-8" />}
              <h3 className="mt-2 text-lg font-semibold text-gray-800">
                <Tab
                  className={clsx(
                    'text-left not-focus-visible:focus:outline-hidden outline-hidden! transition-colors delay-100',
                    featureIndex === selectedIndex ? 'text-black' : 'text-white',
                  )}
                >
                  <span className="absolute inset-0 rounded-2xl" />
                  {feature.name}
                </Tab>
              </h3>
              <p
                className={clsx(
                  'mt-1 text-sm transition-colors delay-100',
                  featureIndex === selectedIndex ? 'text-gray-600' : 'text-gray-100',
                )}
              >
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </TabList>
      <div className="relative col-span-6">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <CircleBackground color="#fff" className="animate-spin-slower" />
        </div>
        <PhoneFrame showHeader={false} className="z-10 mx-auto w-full max-w-91.5">
          <div className="mt-2 h-full overflow-hidden rounded-2xl bg-white">
            <TabPanels as={Fragment}>
              <AnimatePresence initial={false} custom={{ isForwards, changeCount }}>
                {features.map((feature, featureIndex) =>
                  selectedIndex === featureIndex ? (
                    <TabPanel
                      static
                      key={feature.name + changeCount}
                      className="col-start-1 row-start-1 flex h-full focus:outline-offset-32 not-focus-visible:focus:outline-hidden"
                    >
                      <feature.screen animated custom={{ isForwards, changeCount }} />
                    </TabPanel>
                  ) : null,
                )}
              </AnimatePresence>
            </TabPanels>
          </div>
        </PhoneFrame>
      </div>
    </TabGroup>
  )
}

function FeaturesMobile() {
  let [activeIndex, setActiveIndex] = useState(0)
  let slideContainerRef = useRef<HTMLDivElement>(null)
  let slideRefs = useRef<(Element | null)[]>([])

  useEffect(() => {
    let observer = new window.IntersectionObserver(
      (entries) => {
        for (let entry of entries) {
          if (entry.isIntersecting) {
            setActiveIndex(slideRefs.current.indexOf(entry.target))
            break
          }
        }
      },
      {
        root: slideContainerRef.current,
        threshold: 0.6,
      },
    )

    for (let slide of slideRefs.current) {
      if (slide) {
        observer.observe(slide)
      }
    }

    return () => {
      observer.disconnect()
    }
  }, [slideContainerRef, slideRefs])

  return (
    <>
      <div
        ref={slideContainerRef}
        className="-mb-4 flex snap-x snap-mandatory scrollbar-none -space-x-4 overflow-x-auto overscroll-x-contain scroll-smooth pb-4 sm:-space-x-6 [&::-webkit-scrollbar]:hidden"
      >
        {features.map((feature, featureIndex) => (
          <div
            key={featureIndex}
            ref={(ref) => {
              slideRefs.current[featureIndex] = ref
            }}
            className="w-full flex-none snap-center px-4 sm:px-6"
          >
            <div className="relative isolate overflow-hidden rounded-2xl bg-white/20 px-5 py-6">
              <PhoneFrame showHeader={false} className="relative mx-auto w-full max-w-91.5">
                <feature.screen />
              </PhoneFrame>
              <div className="absolute inset-x-0 bottom-0 border-t border-slate-200 bg-white p-6 sm:p-10">
                <feature.selectedicon className="h-8 w-8" />
                <h3 className="mt-6 text-sm font-semibold text-black sm:text-lg">{feature.name}</h3>
                <p className="mt-2 text-sm text-gray-400">{feature.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 flex justify-center gap-3">
        {features.map((_, featureIndex) => (
          <button
            type="button"
            key={featureIndex}
            className={clsx('relative h-1 w-4 rounded-full', featureIndex === activeIndex ? 'bg-white' : 'bg-gray-400')}
            aria-label={`Go to slide ${featureIndex + 1}`}
            onClick={() => {
              slideRefs.current[featureIndex]?.scrollIntoView({
                block: 'nearest',
                inline: 'nearest',
              })
            }}
          >
            <span className="absolute -inset-x-1.5 -inset-y-3" />
          </button>
        ))}
      </div>
    </>
  )
}

export function ConventionsPrimary() {
  return (
    <section id="features" aria-label="The social tabletop gaming app" className="bg-gg-blue py-20 sm:py-32">
      <Container>
        <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-3xl">
          <h2 className="text-4xl font-medium tracking-tighter text-white lg:tracking-tight">
            New and improved player experience
          </h2>
          <p className="mt-2 text-xl text-gray-100">
            We know the most successful events are those with the happiest players, so we’ve built exciting, easy-to-use
            features to help your players make the most of their convention time!
          </p>
        </div>
      </Container>
      <div className="mt-16 md:hidden">
        <FeaturesMobile />
      </div>
      <Container className="hidden md:mt-20 md:block">
        <FeaturesDesktop />
      </Container>
    </section>
  )
}
