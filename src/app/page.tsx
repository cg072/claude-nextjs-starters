import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CommandMenu } from "@/components/command-menu"

const features = [
  {
    title: "Next.js 16",
    description: "최신 Next.js App Router 기반",
  },
  {
    title: "TypeScript",
    description: "타입 안전성 확보",
  },
  {
    title: "Tailwind CSS v4",
    description: "유틸리티 우선 CSS",
  },
  {
    title: "shadcn/ui",
    description: "재사용 가능한 UI 컴포넌트",
  },
  {
    title: "다크모드",
    description: "라이트/다크 테마 지원",
  },
  {
    title: "커맨드 팔레트",
    description: "⌘K 단축키로 빠른 이동",
  },
]

export default function HomePage() {
  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* 히어로 섹션 */}
      <section className="container pt-16 md:pt-24">
        <div className="flex flex-col items-center text-center gap-8">
          <div className="flex items-center gap-2">
            <Badge variant="secondary">v1.0</Badge>
            <span className="text-sm text-muted-foreground">Next.js 스타터킷</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            빠르게 시작하는
            <br />
            <span className="text-primary">모던 웹 개발</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-[600px]">
            Next.js 16, TypeScript, Tailwind CSS v4, shadcn/ui가 포함된
            완벽한 스타터킷으로 바로 시작하세요.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" asChild>
              <Link href="/docs">
                시작하기
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/examples">예시 보기</Link>
            </Button>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CommandMenu />
            <span>눌러서 커맨드 팔레트 열기</span>
          </div>
        </div>
      </section>

      {/* 기술 스택 섹션 */}
      <section className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">기술 스택</h2>
          <p className="text-muted-foreground">
            검증된 최신 기술들로 구성되어 있습니다
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-primary" />
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA 섹션 */}
      <section className="container">
        <div className="bg-primary text-primary-foreground rounded-lg p-8 md:p-16 text-center">
          <h2 className="text-3xl font-bold mb-4">
            지금 바로 시작하세요
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-[600px] mx-auto">
            이 스타터킷을 사용하여 빠르게 프로젝트를 시작하고,
            비즈니스 로직에 집중하세요.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/docs">
              문서 보기
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
