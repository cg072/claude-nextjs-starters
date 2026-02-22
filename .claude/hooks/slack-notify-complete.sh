#!/bin/bash
# Claude Code 작업 완료 Slack 알림 스크립트
# Stop 훅에서 실행됩니다

# 디버깅 로그 파일
LOG_FILE="/tmp/claude-hooks-debug.log"

# Slack Webhook URL 파일 경로
WEBHOOK_FILE="$HOME/.claude/.slack-webhook-url"

echo "[$(date)] slack-notify-complete.sh 실행 시작" >> "$LOG_FILE"

INPUT=$(cat)
echo "[$(date)] 입력 데이터: $INPUT" >> "$LOG_FILE"

# 환경변수에서 먼저 확인, 없으면 파일에서 읽기
if [ -n "$SLACK_WEBHOOK_URL" ]; then
  echo "[$(date)] 환경변수에서 SLACK_WEBHOOK_URL 로드됨" >> "$LOG_FILE"
elif [ -f "$WEBHOOK_FILE" ]; then
  SLACK_WEBHOOK_URL=$(cat "$WEBHOOK_FILE")
  echo "[$(date)] 파일에서 SLACK_WEBHOOK_URL 로드됨: $WEBHOOK_FILE" >> "$LOG_FILE"
else
  echo "[$(date)] 오류: SLACK_WEBHOOK_URL을 찾을 수 없습니다 (환경변수 및 파일 모두 없음)" >> "$LOG_FILE"
  echo "Error: SLACK_WEBHOOK_URL을 찾을 수 없습니다. SessionStart 훅이 먼저 실행되어야 합니다." >&2
  exit 1
fi

echo "[$(date)] SLACK_WEBHOOK_URL 설정됨: ${SLACK_WEBHOOK_URL:0:50}..." >> "$LOG_FILE"

CWD=$(echo "$INPUT" | jq -r '.cwd // "Unknown"')
echo "[$(date)] 작업 디렉토리: $CWD" >> "$LOG_FILE"

MESSAGE=":white_check_mark: *Claude Code 작업 완료*\n• 경로: \`$CWD\`\n• Claude가 작업을 완료했습니다."

echo "[$(date)] Slack 알림 전송 시도..." >> "$LOG_FILE"
RESPONSE=$(curl -s -X POST \
  -H 'Content-type: application/json' \
  --data "{\"text\":\"$MESSAGE\"}" \
  "$SLACK_WEBHOOK_URL" 2>&1)

echo "[$(date)] Slack 응답: $RESPONSE" >> "$LOG_FILE"
echo "[$(date)] slack-notify-complete.sh 실행 완료" >> "$LOG_FILE"

exit 0
