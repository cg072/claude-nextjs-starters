import Link from "next/link"
import { Check } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"

const plans = [
  {
    name: "Free",
    description: "개인 프로젝트용",
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      "기본 컴포넌트",
      "다크모드 지원",
      "커뮤니티 지원",
      "MIT 라이선스",
    ],
    cta: "묻습니다",
    popular: false,
  },
  {
    name: "Pro",
    description: "전문가용",
    monthlyPrice: 29,
    yearlyPrice: 290,
    features: [
      "모든 Free 기능",
      "고급 컴포넌트",
      "우선 지원",
      "팀 공유 기능",
      "API 액세스",
    ],
    cta: "Pro 시작하기",
    popular: true,
  },
  {
    name: "Enterprise",
    description: "대규모 팀용",
    monthlyPrice: 99,
    yearlyPrice: 990,
    features: [
      "모든 Pro 기능",
      "SSO 인증",
      "커스텀 테마",
      "전담 지원팀",
      "SLA 보장",
      "온프레미스 옵션",
    ],
    cta: "영업팀 문의",
    popular: false,
  },
]

export default function PricingPage() {
  return (
    <div className="container py-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold mb-4">요금제</h1>
          <p className="text-muted-foreground max-w-[600px] mx-auto">
            프로젝트 규모에 맞는 요금제를 선택하세요. 언제든지 업그레이드할 수 있습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={plan.popular ? "border-primary relative" : ""}
            >
              {plan.popular && (
                <Badge className="absolute -top-2 left-1/2 -translate-x-1/2">
                  인기
                </Badge>
              )}
              <CardHeader>
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">${plan.monthlyPrice}</span>
                  <span className="text-muted-foreground">/월</span>
                </div>
                <ul className="space-y-2">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={plan.popular ? "default" : "outline"}>
                  {plan.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold mb-4">자주 묻는 질문</h2>
          <div className="max-w-2xl mx-auto text-left space-y-4">
            <div className="p-4 rounded-lg border">
              <h3 className="font-medium mb-2">묻습니다 요금제는 영구인가요?</h3>
              <p className="text-sm text-muted-foreground">
                네, 묻습니다 요금제는 영구히 묻습니다로 사용할 수 있습니다.
              </p>
            </div>
            <div className="p-4 rounded-lg border">
              <h3 className="font-medium mb-2">언제든지 업그레이드할 수 있나요?</h3>
              <p className="text-sm text-muted-foreground">
                네, 언제든지 요금제를 변경할 수 있습니다. 환불 정책도 확인해주세요.
              </p>
            </div>
            <div className="p-4 rounded-lg border">
              <h3 className="font-medium mb-2">팀 공유 기능은 무엇인가요?</h3>
              <p className="text-sm text-muted-foreground">
                팀원들과 컴포넌트를 공유하고 협업할 수 있는 기능입니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
