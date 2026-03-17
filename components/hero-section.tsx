'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TextEffect } from '@/components/ui/text-effect'
import { AnimatedGroup } from '@/components/ui/animated-group'
import { HeroHeader } from './header'
import dynamic from 'next/dynamic'

const Beams = dynamic(() => import('./Beams'), { ssr: false })

const transitionVariants = {
    item: {
        hidden: {
            opacity: 0,
            filter: 'blur(12px)',
            y: 12,
        },
        visible: {
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            transition: {
                type: 'spring' as const,
                bounce: 0.3,
                duration: 1.5,
            },
        },
    },
}

export default function HeroSection() {
    return (
        <>
            <HeroHeader />
            <main className="relative min-h-screen overflow-hidden">
                {/* Beams background */}
                <div className="pointer-events-none absolute inset-0 z-0 scale-150 origin-center">
                    <Beams
                        beamWidth={3}
                        beamHeight={30}
                        beamNumber={20}
                        lightColor="#3b82f6"
                        speed={2}
                        noiseIntensity={1.75}
                        scale={0.2}
                        rotation={30}
                    />
                </div>

                <section>
                    <div className="relative pt-24 md:pt-36">
                        <div className="mx-auto max-w-7xl px-6">
                            <div className="text-center sm:mx-auto lg:mr-auto lg:mt-0">
                                <AnimatedGroup variants={transitionVariants}>
                                    <Link
                                        href="#link"
                                        className="hover:bg-background bg-muted/50 group mx-auto flex w-fit items-center gap-4 rounded-full border border-white/[0.06] p-1 pl-4 transition-colors duration-300">
                                        <span className="text-foreground text-sm">Powered by Tinyfish AI Agents</span>
                                        <span className="block h-4 w-0.5 bg-white/10"></span>

                                        <div className="bg-white/[0.06] group-hover:bg-white/[0.1] size-6 overflow-hidden rounded-full duration-500">
                                            <div className="flex w-12 -translate-x-1/2 duration-500 ease-in-out group-hover:translate-x-0">
                                                <span className="flex size-6">
                                                    <ArrowRight className="m-auto size-3" />
                                                </span>
                                                <span className="flex size-6">
                                                    <ArrowRight className="m-auto size-3" />
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                </AnimatedGroup>

                                <TextEffect
                                    preset="fade-in-blur"
                                    speedSegment={0.3}
                                    as="h1"
                                    className="mx-auto mt-8 max-w-4xl text-balance text-5xl font-medium tracking-tight max-md:font-semibold md:text-7xl lg:mt-16 xl:text-[5.25rem]">
                                    Competitive intelligence at scale
                                </TextEffect>
                                <TextEffect
                                    per="line"
                                    preset="fade-in-blur"
                                    speedSegment={0.3}
                                    delay={0.5}
                                    as="p"
                                    className="mx-auto mt-8 max-w-2xl text-balance text-lg text-muted-foreground">
                                    Track competitor websites. Get alerted when things change.
                                </TextEffect>

                                <AnimatedGroup
                                    variants={{
                                        container: {
                                            visible: {
                                                transition: {
                                                    staggerChildren: 0.05,
                                                    delayChildren: 0.75,
                                                },
                                            },
                                        },
                                        ...transitionVariants,
                                    }}
                                    className="mt-12 flex flex-col items-center justify-center gap-2 md:flex-row">
                                    <div
                                        key={1}
                                        className="bg-foreground/10 rounded-[calc(var(--radius-xl)+0.125rem)] border border-white/[0.06] p-0.5">
                                        <Button size="lg" className="rounded-xl px-5 text-base" render={<Link href="https://zeto-nine.vercel.app" />} nativeButton={false}><span className="text-nowrap">Start Tracking</span></Button>
                                    </div>
                                    <Button key={2} size="lg" variant="ghost" className="h-10.5 rounded-xl px-5 text-muted-foreground hover:text-foreground" render={<Link href="#link" />} nativeButton={false}><span className="text-nowrap">See how it works</span></Button>
                                </AnimatedGroup>
                            </div>
                        </div>

                        <AnimatedGroup
                            variants={{
                                container: {
                                    visible: {
                                        transition: {
                                            staggerChildren: 0.05,
                                            delayChildren: 0.75,
                                        },
                                    },
                                },
                                ...transitionVariants,
                            }}>
                            <div className="mask-b-from-55% relative -mr-56 mt-8 overflow-hidden px-2 sm:mr-0 sm:mt-12 md:mt-20">
                                <div className="bg-background relative mx-auto max-w-6xl overflow-hidden rounded-2xl border border-white/[0.06] p-4">
                                        <Image
                                        src="/landing.png"
                                        alt="Zeto app screenshot"
                                        className="relative rounded-xl"
                                        width={2700}
                                        height={1440}
                                    />
                                </div>
                            </div>
                        </AnimatedGroup>
                    </div>
                </section>
            </main>
        </>
    )
}
