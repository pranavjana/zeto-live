import Image from 'next/image'
import { cn } from '../lib/utils'

export const Logo = ({ className }: { className?: string }) => {
    return (
        <span className={cn('flex items-center gap-3', className)}>
            <Image src="/zeto.svg" alt="Zeto" width={48} height={48} className="invert brightness-0" />
            <span className="text-white text-3xl font-semibold tracking-tight">Zeto</span>
        </span>
    )
}

export const LogoIcon = ({ className }: { className?: string }) => {
    return (
        <Image src="/zeto.svg" alt="Zeto" width={48} height={48} className={cn('invert brightness-0', className)} />
    )
}
