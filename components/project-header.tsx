"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Film, Images } from "lucide-react"
import { cn } from "@/lib/utils"

interface ProjectHeaderProps {
  title: string
}

export function ProjectHeader({ title }: ProjectHeaderProps) {
  const pathname = usePathname()

  const links = [
    { href: "/dashboard", label: "Scenes", icon: Film },
    { href: "/assets", label: "Assets", icon: Images },
  ]

  return (
    <header className="flex h-12 shrink-0 items-center justify-between border-b border-neutral-800 bg-neutral-950 px-5">
      <div className="flex items-center gap-6">
        <Link
          href="/dashboard"
          className="text-sm font-semibold tracking-wide text-neutral-100 hover:text-white transition-colors"
        >
          {title}
        </Link>
        <nav className="flex items-center gap-1" aria-label="Main navigation">
          {links.map((link) => {
            const isActive = pathname.startsWith(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                  isActive
                    ? "bg-neutral-800 text-neutral-100"
                    : "text-neutral-500 hover:bg-neutral-800/50 hover:text-neutral-300"
                )}
              >
                <link.icon className="h-3.5 w-3.5" />
                {link.label}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
