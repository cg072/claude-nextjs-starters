import Link from "next/link"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const sections = [
  {
    title: "시작하기",
    items: [
      { title: "소개", href: "#intro" },
      { title: "설치", href: "#installation" },
      { title: "프로젝트 구조", href: "#structure" },
    ],
  },
  {
    title: "컴포넌트",
    items: [
      { title: "Button", href: "#button" },
      { title: "Card", href: "#card" },
      { title: "Form", href: "#form" },
      { title: "Dialog", href: "#dialog" },
    ],
  },
  {
    title: "고급 기능",
    items: [
      { title: "테마 설정", href: "#theme" },
      { title: "커맨드 팔레트", href: "#command" },
      { title: "훅 사용", href: "#hooks" },
    ],
  },
]

export default function DocsPage() {
  return (
    <div className="container py-12">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-8">
          {/* 사이드바 */}
          <aside className="hidden md:block">
            <nav className="sticky top-24 space-y-4">
              {sections.map((section) => (
                <div key={section.title}>
                  <h3 className="font-medium mb-2">{section.title}</h3>
                  <ul className="space-y-1">
                    {section.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </aside>

          {/* 콘텐츠 */}
          <main className="space-y-8">
            <div>
              <Badge variant="secondary">문서</Badge>
              <h1 className="text-3xl font-bold mt-4 mb-4">시작하기</h1>
              <p className="text-muted-foreground">
                Next.js 스타터킷을 사용하여 빠르게 프로젝트를 시작하세요.
              </p>
            </div>

            <Separator />

            <section id="intro" className="space-y-4">
              <h2 className="text-2xl font-semibold">소개</h2>
              <p className="text-muted-foreground">
                이 스타터킷은 Next.js 16, TypeScript, Tailwind CSS v4, shadcn/ui를
                기반으로 한 현대적인 웹 개발 환경을 제공합니다.
              </p>
              <Card>
                <CardHeader>
                  <CardTitle>주요 특징</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    <li>Next.js 16 App Router</li>
                    <li>TypeScript 완벽 지원</li>
                    <li>Tailwind CSS v4</li>
                    <li>shadcn/ui 컴포넌트</li>
                    <li>다크모드 지원</li>
                    <li>커맨드 팔레트 (⌘K)</li>
                  </ul>
                </CardContent>
              </Card>
            </section>

            <section id="installation" className="space-y-4">
              <h2 className="text-2xl font-semibold">설치</h2>
              <p className="text-muted-foreground">
                프로젝트를 클론하고 의존성을 설치합니다.
              </p>
              <Card>
                <CardContent className="pt-6">
                  <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                    <code>git clone https://github.com/example/starterkit.git
cd starterkit
npm install
npm run dev</code>
                  </pre>
                </CardContent>
              </Card>
            </section>

            <section id="structure" className="space-y-4">
              <h2 className="text-2xl font-semibold">프로젝트 구조</h2>
              <Card>
                <CardContent className="pt-6">
                  <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                    <code>{`src/
├── app/              # Next.js App Router
├── components/
│   ├── ui/          # shadcn/ui 컴포넌트
│   ├── layout/      # 레이아웃 컴포넌트
│   └── features/    # 기능별 컴포넌트
├── hooks/           # 커스텀 훅
└── lib/             # 유틸리티
    ├── utils.ts     # cn 함수 등
    └── constants.ts # 상수`}</code>
                  </pre>
                </CardContent>
              </Card>
            </section>

            <section id="button" className="space-y-4">
              <h2 className="text-2xl font-semibold">Button</h2>
              <p className="text-muted-foreground">
                버튼 컴포넌트 사용 예시입니다.
              </p>
              <Card>
                <CardContent className="pt-6">
                  <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                    <code>{`import { Button } from "@/components/ui/button"

export function ButtonDemo() {
  return (
    <Button>기본 버튼</Button>
    <Button variant="secondary">보조 버튼</Button>
    <Button variant="outline">외곽선 버튼</Button>
  )
}`}</code>
                  </pre>
                </CardContent>
              </Card>
            </section>

            <section id="theme" className="space-y-4">
              <h2 className="text-2xl font-semibold">테마 설정</h2>
              <p className="text-muted-foreground">
                다크모드는 next-themes 라이브러리를 사용하여 구현되어 있습니다.
              </p>
              <Card>
                <CardHeader>
                  <CardTitle>테마 토글</CardTitle>
                  <CardDescription>
                    ModeToggle 컴포넌트를 사용하여 테마를 변경할 수 있습니다.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                    <code>{`import { ModeToggle } from "@/components/mode-toggle"

export function Header() {
  return (
    <header>
      <ModeToggle />
    </header>
  )
}`}</code>
                  </pre>
                </CardContent>
              </Card>
            </section>

            <section id="command" className="space-y-4">
              <h2 className="text-2xl font-semibold">커맨드 팔레트</h2>
              <p className="text-muted-foreground">
                ⌘K 단축키로 빠르게 페이지를 이동할 수 있습니다.
              </p>
              <Card>
                <CardContent className="pt-6">
                  <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                    <code>{`import { CommandMenu } from "@/components/command-menu"

export function Page() {
  return <CommandMenu />
}`}</code>
                  </pre>
                </CardContent>
              </Card>
            </section>

            <section id="hooks" className="space-y-4">
              <h2 className="text-2xl font-semibold">훅 사용</h2>
              <p className="text-muted-foreground">
                usehooks-ts 라이브러리를 사용하여 검증된 훅을 활용하세요.
              </p>
              <Card>
                <CardContent className="pt-6">
                  <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                    <code>{`import { useLocalStorage, useMediaQuery } from "usehooks-ts"

export function Component() {
  const [value, setValue] = useLocalStorage("key", "default")
  const isDesktop = useMediaQuery("(min-width: 768px)")

  return (...)
}`}</code>
                  </pre>
                </CardContent>
              </Card>
            </section>
          </main>
        </div>
      </div>
    </div>
  )
}
