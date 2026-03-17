import { Brain, MessageSquare, Search, Workflow } from 'lucide-react'
import Image from 'next/image'

export default function FeaturesSection() {
    return (
        <section className="relative overflow-hidden py-16 md:py-32">
            <div aria-hidden className="pointer-events-none absolute left-0 top-0 -translate-x-1/3 -translate-y-1/3 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[100px]" />
            <div aria-hidden className="pointer-events-none absolute right-0 bottom-0 translate-x-1/3 translate-y-1/3 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[100px]" />
            <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-12">
                {/* Grid lines */}
                <div aria-hidden className="pointer-events-none absolute left-1/2 -translate-x-1/2 w-full max-w-5xl px-6">
                    <div className="relative">
                        <div className="absolute -left-[50vw] right-[100%] top-0 h-px border-t border-dashed border-border/60" />
                        <div className="absolute left-[100%] -right-[50vw] top-0 h-px border-t border-dashed border-border/60" />
                        <div className="absolute left-0 -top-[200px] bottom-0 w-px border-l border-dashed border-border/60" />
                        <div className="absolute right-0 -top-[200px] bottom-0 w-px border-l border-dashed border-border/60" />
                    </div>
                </div>
                <div className="relative z-10 max-w-2xl">
                    <h2 className="text-4xl font-medium lg:text-5xl">AI that understands product</h2>
                    <p className="mt-6 text-lg text-muted-foreground">Ask questions about any crawled page, trace user journeys, or run browser automations — all from a single conversation.</p>
                </div>
                <div className="mask-b-from-75% mask-l-from-75% mask-b-to-95% mask-l-to-95% relative -mx-4 pr-3 pt-3 md:-mx-12">
                    <div className="perspective-midrange">
                        <div className="rotate-x-6 -skew-2">
                            <Image
                                src="/ai.png"
                                alt="Zeto AI chat interface"
                                width={3024}
                                height={1898}
                                className="rounded-lg"
                            />
                        </div>
                    </div>
                </div>
                <div className="relative mx-auto grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-8 lg:grid-cols-4">
                    <div className="space-y-3">
                        <div className="flex items-center gap-2">
                            <Search className="size-4" />
                            <h3 className="text-sm font-medium">Search pages</h3>
                        </div>
                        <p className="text-muted-foreground text-sm">Find any page across crawled sites by keyword instantly.</p>
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <MessageSquare className="size-4" />
                            <h3 className="text-sm font-medium">Ask anything</h3>
                        </div>
                        <p className="text-muted-foreground text-sm">Chat naturally about site structure, content, and changes.</p>
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <Workflow className="size-4" />
                            <h3 className="text-sm font-medium">Trace journeys</h3>
                        </div>
                        <p className="text-muted-foreground text-sm">Map user flows and navigation paths across pages.</p>
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <Brain className="size-4" />
                            <h3 className="text-sm font-medium">AI tools</h3>
                        </div>
                        <p className="text-muted-foreground text-sm">Run automations and get structured insights mid-conversation.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}
