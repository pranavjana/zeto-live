'use client'

import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { Bell, Brain, Check, Globe, Loader2, LucideIcon } from 'lucide-react'
import Image from 'next/image'
import { ReactNode, useEffect, useState } from 'react'

export default function Features() {
    return (
        <section id="features" className="relative overflow-hidden bg-zinc-50 pt-8 pb-16 md:pt-16 md:pb-32 dark:bg-transparent">
            <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[600px] rounded-full bg-blue-500/20 blur-[100px]" />
            <div className="mx-auto max-w-2xl px-6 lg:max-w-5xl">
                <h2 className="mb-16 text-center text-4xl font-medium tracking-tight md:mb-24 md:text-5xl"><span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">Intelligence</span> your team deserves</h2>
                <div className="relative mx-auto grid gap-4 lg:grid-cols-2">
                    {/* Top lines extending from corners */}
                    <div aria-hidden className="pointer-events-none absolute -left-[50vw] right-[100%] top-0 h-px border-t border-dashed border-border/60" />
                    <div aria-hidden className="pointer-events-none absolute left-[100%] -right-[50vw] top-0 h-px border-t border-dashed border-border/60" />
                    {/* Bottom lines extending from corners */}
                    <div aria-hidden className="pointer-events-none absolute -left-[50vw] right-[100%] bottom-0 h-px border-t border-dashed border-border/60" />
                    <div aria-hidden className="pointer-events-none absolute left-[100%] -right-[50vw] bottom-0 h-px border-t border-dashed border-border/60" />
                    {/* Vertical lines going up and down from corners */}
                    <div aria-hidden className="pointer-events-none absolute left-0 -top-[50vh] bottom-[100%] w-px border-l border-dashed border-border/60" />
                    <div aria-hidden className="pointer-events-none absolute right-0 -top-[50vh] bottom-[100%] w-px border-l border-dashed border-border/60" />
                    <div aria-hidden className="pointer-events-none absolute left-0 top-[100%] -bottom-[50vh] w-px border-l border-dashed border-border/60" />
                    <div aria-hidden className="pointer-events-none absolute right-0 top-[100%] -bottom-[50vh] w-px border-l border-dashed border-border/60" />
                    <FeatureCard>
                        <CardHeader className="pb-3">
                            <CardHeading
                                icon={Globe}
                                title="Site Crawling"
                                description="Crawl and map any website in minutes."
                            />
                        </CardHeader>

                        <div className="relative border-t border-dashed max-sm:mb-6 overflow-hidden">
                            <div
                                aria-hidden
                                className="absolute inset-0 z-10 [background:radial-gradient(125%_125%_at_50%_30%,transparent_40%,var(--color-blue-600),var(--color-white)_100%)]"
                            />
                            <Image
                                src="/scrape.png"
                                alt="site crawling illustration"
                                width={1704}
                                height={920}
                                className="relative w-full"
                            />
                        </div>
                    </FeatureCard>

                    <FeatureCard>
                        <CardHeader className="pb-3">
                            <CardHeading
                                icon={Bell}
                                title="Workflows"
                                description="Run user journeys on any site, automatically."
                            />
                        </CardHeader>

                        <CardContent>
                            <AnimatedTimeline />
                        </CardContent>
                    </FeatureCard>

                    <FeatureCard className="p-6 lg:col-span-2">
                        <p className="mx-auto my-6 max-w-md text-balance text-center text-2xl font-medium">AI that explains what changed and what to do next.</p>

                        <ToolCallStack />
                    </FeatureCard>
                </div>
            </div>
        </section>
    )
}

interface FeatureCardProps {
    children: ReactNode
    className?: string
}

const FeatureCard = ({ children, className }: FeatureCardProps) => (
    <Card className={cn('group relative rounded-none shadow-zinc-950/5', className)}>
        <CardDecorator />
        {children}
    </Card>
)

const CardDecorator = () => (
    <>
        <span className="border-primary absolute -left-px -top-px block size-2 border-l-2 border-t-2"></span>
        <span className="border-primary absolute -right-px -top-px block size-2 border-r-2 border-t-2"></span>
        <span className="border-primary absolute -bottom-px -left-px block size-2 border-b-2 border-l-2"></span>
        <span className="border-primary absolute -bottom-px -right-px block size-2 border-b-2 border-r-2"></span>
    </>
)

interface CardHeadingProps {
    icon: LucideIcon
    title: string
    description: string
}

const CardHeading = ({ icon: Icon, title, description }: CardHeadingProps) => (
    <div className="p-6">
        <span className="text-muted-foreground flex items-center gap-2">
            <Icon className="size-4" />
            {title}
        </span>
        <p className="mt-8 text-2xl font-medium">{description}</p>
    </div>
)

interface DualModeImageProps {
    darkSrc: string
    lightSrc: string
    alt: string
    width: number
    height: number
    className?: string
}

const DualModeImage = ({ darkSrc, lightSrc, alt, width, height, className }: DualModeImageProps) => (
    <>
        <Image
            src={darkSrc}
            className={cn('hidden dark:block', className)}
            alt={`${alt} dark`}
            width={width}
            height={height}
        />
        <Image
            src={lightSrc}
            className={cn('shadow dark:hidden', className)}
            alt={`${alt} light`}
            width={width}
            height={height}
        />
    </>
)

const toolCalls = [
    { tool: 'searchPages', output: 'Found 12 pages matching "pricing"', pattern: 'border' as const },
    { tool: 'getPageContent', output: 'Pro tier: $29 → $49/mo. Free tier removed.', pattern: 'primary' as const },
    { tool: 'getPageLinks', output: '/pricing → /enterprise, /contact, /demo', pattern: 'blue' as const },
    { tool: 'runAutomation', output: 'Checkout flow completed in 34s.', pattern: 'primary' as const },
    { tool: 'aiSummary', output: 'Competitor removed free tier and raised Pro by 40%. Recommend targeting their churned users this week.', pattern: 'blue' as const, isAI: true },
]

const patternClasses = {
    border: 'border-primary bg-[repeating-linear-gradient(-45deg,var(--color-border),var(--color-border)_1px,transparent_1px,transparent_4px)]',
    primary: 'border-primary bg-background bg-[repeating-linear-gradient(-45deg,var(--color-primary),var(--color-primary)_1px,transparent_1px,transparent_4px)]',
    blue: 'bg-background z-1 border-blue-500 bg-[repeating-linear-gradient(-45deg,var(--color-blue-500),var(--color-blue-500)_1px,transparent_1px,transparent_4px)]',
}

const ToolCallStack = () => {
    const [activeIndex, setActiveIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % (toolCalls.length + 1))
        }, 2000)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className="mx-auto max-w-2xl -space-y-2">
            {toolCalls.map((item, i) => {
                const done = i < activeIndex
                const active = i === activeIndex
                const visible = done || active
                return (
                    <div
                        key={i}
                        className={cn(
                            'relative transition-all duration-700',
                            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                        )}
                        style={{ zIndex: i }}
                    >
                        <div className={cn(
                            'rounded-2xl p-px',
                            (item as { isAI?: boolean }).isAI
                                ? 'bg-linear-to-b from-blue-500 via-blue-400/50 to-blue-600'
                                : 'bg-linear-to-b from-border to-transparent'
                        )}>
                            <div className={cn(
                                'rounded-[15px] px-5 py-3',
                                (item as { isAI?: boolean }).isAI
                                    ? 'bg-linear-to-b from-blue-950/90 to-background'
                                    : 'bg-linear-to-b from-background to-muted/25',
                                active && 'ring-1 ring-primary/30'
                            )}>
                                <p className={cn(
                                    'text-sm',
                                    (item as { isAI?: boolean }).isAI ? 'text-blue-100' : 'text-muted-foreground'
                                )}>{item.output}</p>
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

const steps = [
    { label: 'Navigating to competitor.com/pricing', time: '0s', icon: 'globe' },
    { label: 'Extracting current pricing tiers and features.', time: '4s' },
    { label: 'Comparing against last crawl snapshot.', time: '9s' },
    { label: 'Detected 3 pricing changes and 1 new tier.', time: '14s' },
    { label: 'Sending alert to product team.', time: '18s' },
]

const AnimatedTimeline = () => {
    const [activeIndex, setActiveIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % (steps.length + 1))
        }, 1200)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className="flex justify-center">
            <div className="space-y-0">
                {steps.map((step, i) => {
                    const done = i < activeIndex
                    const active = i === activeIndex
                    return (
                        <div key={i} className="flex items-start gap-3">
                            <div className="flex flex-col items-center">
                                <div className={cn(
                                    'rounded-full p-px',
                                    done ? 'bg-linear-to-b from-blue-400 via-blue-500 to-blue-600' : 'bg-linear-to-b from-border to-transparent'
                                )}>
                                    <div className={cn(
                                        'flex size-8 items-center justify-center rounded-full transition-all duration-500',
                                        done ? 'bg-linear-to-b from-blue-950/90 to-background' : 'bg-linear-to-b from-background to-muted/25',
                                        active && 'ring-1 ring-primary/30'
                                    )}>
                                        {done ? (
                                            <Check className="size-4 text-blue-400" />
                                        ) : active ? (
                                            <Loader2 className="size-4 animate-spin text-primary" />
                                        ) : (
                                            <div className="size-2 rounded-full bg-muted-foreground/30" />
                                        )}
                                    </div>
                                </div>
                                {i < steps.length - 1 && (
                                    <div className={cn(
                                        'w-0.5 h-8 transition-colors duration-500',
                                        done ? 'bg-primary' : 'bg-border'
                                    )} />
                                )}
                            </div>
                            <div className="pt-1">
                                <div className="flex items-center gap-1.5">
                                    {step.icon === 'globe' && <Globe className="size-3.5 text-muted-foreground" />}
                                    <span className={cn(
                                        'text-sm transition-colors duration-500',
                                        done || active ? 'text-foreground' : 'text-muted-foreground/50'
                                    )}>{step.label}</span>
                                </div>
                                <span className={cn(
                                    'text-xs transition-colors duration-500',
                                    done || active ? 'text-muted-foreground' : 'text-muted-foreground/30'
                                )}>{step.time}</span>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
