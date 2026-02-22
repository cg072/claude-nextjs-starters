#!/bin/bash
# Claude Code 권한 요청 Slack 알림 스크립트
# Notification 훅의 permission_prompt 타입에서 실행됩니다

# 디버깅 로그 파일
LOG_FILE="/tmp/claude-hooks-debug.log"

# Slack Webhook URL 파일 경로
WEBHOOK_FILE="$HOME/.claude/.slack-webhook-url"

echo "[$(date)] slack-notify-permission.sh 실행 시작" >> "$LOG_FILE"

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

NOTIFICATION_TYPE=$(echo "$INPUT" | jq -r '.notification_type // "unknown"')
MESSAGE=$(echo "$INPUT" | jq -r '.message // "Claude Code 알림"')
CWD=$(echo "$INPUT" | jq -r '.cwd // "Unknown"')

echo "[$(date)] 알림 타입: $NOTIFICATION_TYPE" >> "$LOG_FILE"
echo "[$(date)] 메시지: $MESSAGE" >> "$LOG_FILE"
echo "[$(date)] 경로: $CWD" >> "$LOG_FILE"

# permission_prompt 타입일 때만 알림 전송
if [ "$NOTIFICATION_TYPE" = "permission_prompt" ]; then
  SLACK_MESSAGE=":warning: *Claude Code 권한 요청*\n• 메시지: $MESSAGE\n• 경로: \`$CWD\`"

  echo "[$(date)] Slack 알림 전송 시도..." >> "$LOG_FILE"
  RESPONSE=$(curl -s -X POST \
    -H 'Content-type: application/json' \
    --data "{\"text\":\"$SLACK_MESSAGE\"}" \
    "$SLACK_WEBHOOK_URL" 2>&1)

  echo "[$(date)] Slack 응답: $RESPONSE" >> "$LOG_FILE"
else
  echo "[$(date)] permission_prompt 타입이 아니므로 알림 전송 안함" >> "$LOG_FILE"
fi

echo "[$(date)] slack-notify-permission.sh 실행 완료" >> "$LOG_FILE"
exit 0
