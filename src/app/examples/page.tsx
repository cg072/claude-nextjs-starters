"use client"

import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { Info, CheckCircle, AlertCircle, Bell } from "lucide-react"

export default function ExamplesPage() {
  return (
    <div className="container py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">컴포넌트 예시</h1>
          <p className="text-muted-foreground">
            shadcn/ui 컴포넌트 사용 예시를 확인필보세요.
          </p>
        </div>

        <Tabs defaultValue="forms" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="forms">폼</TabsTrigger>
            <TabsTrigger value="feedback">피드백</TabsTrigger>
            <TabsTrigger value="display">표시</TabsTrigger>
            <TabsTrigger value="interactive">인터랙티브</TabsTrigger>
          </TabsList>

          {/* 폼 탭 */}
          <TabsContent value="forms" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>기본 폼</CardTitle>
                <CardDescription>
                  Input, Label, Select 등 기본 폼 컴포넌트
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="email">이메일</Label>
                  <Input
                    type="email"
                    id="email"
                    placeholder="email@example.com"
                  />
                </div>

                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="message">메시지</Label>
                  <Textarea
                    id="message"
                    placeholder="메시지를 입력하세요..."
                    rows={4}
                  />
                </div>

                <div className="grid w-full items-center gap-1.5">
                  <Label>카테고리</Label>
                  <Select>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="선택하세요" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">일반</SelectItem>
                      <SelectItem value="support">지원</SelectItem>
                      <SelectItem value="sales">영업</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox id="terms" />
                  <Label htmlFor="terms" className="font-normal">
                    약관에 동의합니다
                  </Label>
                </div>
              </CardContent>
              <CardFooter>
                <Button>제출</Button>
              </CardFooter>
            </Card>
          </TabsContent>

          {/* 피드백 탭 */}
          <TabsContent value="feedback" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>알림 컴포넌트</CardTitle>
                <CardDescription>Alert와 Toast 예시</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertTitle>정보</AlertTitle>
                  <AlertDescription>
                    이것은 정보 알림입니다.
                  </AlertDescription>
                </Alert>

                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>오류</AlertTitle>
                  <AlertDescription>
                    문제가 발생했습니다. 다시 시도해주세요.
                  </AlertDescription>
                </Alert>

                <Alert className="border-green-500 text-green-500">
                  <CheckCircle className="h-4 w-4" />
                  <AlertTitle>성공</AlertTitle>
                  <AlertDescription>
                    작업이 성공적으로 완료되었습니다.
                  </AlertDescription>
                </Alert>

                <Separator />

                <div className="flex gap-2">
                  <Button
                    onClick={() => toast("기본 토스트 메시지")}
                    variant="outline"
                  >
                    <Bell className="mr-2 h-4 w-4" />
                    기본 토스트
                  </Button>
                  <Button
                    onClick={() =>
                      toast.success("성공 메시지", {
                        description: "작업이 완료되었습니다.",
                      })
                    }
                    variant="outline"
                  >
                    성공 토스트
                  </Button>
                  <Button
                    onClick={() =>
                      toast.error("오류 발생", {
                        description: "다시 시도해주세요.",
                      })
                    }
                    variant="outline"
                  >
                    오류 토스트
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 표시 탭 */}
          <TabsContent value="display" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>배지</CardTitle>
                <CardDescription>다양한 스타일의 배지</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                <Badge>기본</Badge>
                <Badge variant="secondary">보조</Badge>
                <Badge variant="outline">외곽선</Badge>
                <Badge variant="destructive">위험</Badge>
              </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>카드 1</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    카드 컴포넌트는 콘텐츠를 그룹화하는 데 사용됩니다.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>카드 2</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    일관된 스타일로 정보를 표시할 수 있습니다.
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* 인터랙티브 탭 */}
          <TabsContent value="interactive" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>스위치</CardTitle>
                <CardDescription>토글 스위치 예시</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="airplane-mode">비행기 모드</Label>
                    <p className="text-sm text-muted-foreground">
                      모든 무선 연결을 끕니다
                    </p>
                  </div>
                  <Switch id="airplane-mode" />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="notifications">알림</Label>
                    <p className="text-sm text-muted-foreground">
                      푸시 알림을 받습니다
                    </p>
                  </div>
                  <Switch id="notifications" defaultChecked />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="dark-mode">다크 모드</Label>
                    <p className="text-sm text-muted-foreground">
                      어두운 테마로 변경
                    </p>
                  </div>
                  <Switch id="dark-mode" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>버튼 변형</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                <Button>기본</Button>
                <Button variant="secondary">보조</Button>
                <Button variant="outline">외곽선</Button>
                <Button variant="ghost">고스트</Button>
                <Button variant="destructive">위험</Button>
                <Button variant="link">링크</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}



/** 주석 */