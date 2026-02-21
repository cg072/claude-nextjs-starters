import Link from "next/link"

import { ModeToggle } from "@/components/mode-toggle"
import { MobileNav } from "@/components/mobile-nav"
import { Button } from "@/components/ui/button"

const navItems = [
  { href: "/", label: "홈" },
  { href: "/examples", label: "예제" },
  { href: "/docs", label: "문서" },
]

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <MobileNav />
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="font-bold">StarterKit</span>
          </Link>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium flex-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ModeToggle />
          <Button size="sm" asChild>
            <Link href="/docs">시작하기</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
