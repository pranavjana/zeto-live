'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import dynamic from 'next/dynamic'

const Grainient = dynamic(() => import('./Grainient'), { ssr: false })

export default function CallToAction() {
    return (
        <section className="relative overflow-hidden py-16 md:py-32">
            <div className="pointer-events-none absolute inset-0 z-0">
                <Grainient
                    color1="#1e3a8a"
                    color2="#3b82f6"
                    color3="#1e40af"
                    timeSpeed={0.25}
                    colorBalance={0}
                    warpStrength={1}
                    warpFrequency={5}
                    warpSpeed={2}
                    warpAmplitude={50}
                    blendAngle={0}
                    blendSoftness={0.05}
                    rotationAmount={500}
                    noiseScale={2}
                    grainAmount={0.1}
                    grainScale={2}
                    grainAnimated={false}
                    contrast={1.5}
                    gamma={1}
                    saturation={1}
                    centerX={0}
                    centerY={0}
                    zoom={0.9}
                />
            </div>
            <div className="relative z-10 mx-auto max-w-5xl px-6">
                <div className="text-center">
                    <h2 className="text-balance text-4xl font-medium text-white lg:text-5xl">Turn competitor moves into product insight</h2>
                    <p className="mt-4 text-blue-200/70">Set up in minutes. No credit card required.</p>

                    <div className="mt-12 flex flex-wrap justify-center gap-4">
                        <Button size="lg" className="bg-gradient-to-b from-white via-white to-blue-200 text-blue-950 font-medium border-0 [box-shadow:inset_0_1px_0_rgba(255,255,255,0.5)] hover:brightness-95 transition-all duration-300" render={<Link href="https://zeto-nine.vercel.app" />} nativeButton={false}><span>Get Started</span></Button>

                    </div>
                </div>
            </div>
        </section>
    )
}
