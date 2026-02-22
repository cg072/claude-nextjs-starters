#!/bin/bash
# Claude Code 환경변수 설정 스크립트
# Slack Webhook URL을 파일에 저장하여 모든 훅에서 공유합니다

# 디버깅 로그 파일
LOG_FILE="/tmp/claude-hooks-debug.log"

# Slack Webhook URL 저장 파일 (세션 독립적)
CONFIG_DIR="$HOME/.claude"
WEBHOOK_FILE="$CONFIG_DIR/.slack-webhook-url"

echo "[$(date)] setup-env.sh 실행 시작" >> "$LOG_FILE"
echo "[$(date)] CLAUDE_ENV_FILE: $CLAUDE_ENV_FILE" >> "$LOG_FILE"

# 설정 디렉토리 생성
mkdir -p "$CONFIG_DIR"

# Slack Webhook URL을 파일에 저장 (모든 훅에서 접근 가능)
# ⚠️ 중요: 아래 URL을 실제 Slack 웹훅 URL로 교체하세요
# Slack 웹훅 생성 방법: https://api.slack.com/messaging/webhooks
WEBHOOK_URL=""

# 파일에 URL 저장 및 권한 설정 (소유자만 읽기/쓰기)
echo "$WEBHOOK_URL" > "$WEBHOOK_FILE"
chmod 600 "$WEBHOOK_FILE"

echo "[$(date)] SLACK_WEBHOOK_URL 파일 저장 완료: $WEBHOOK_FILE" >> "$LOG_FILE"

# 기존 CLAUDE_ENV_FILE 방식도 유지 (하위 호환성)
if [ -n "$CLAUDE_ENV_FILE" ]; then
  echo "export SLACK_WEBHOOK_URL=$WEBHOOK_URL" >> "$CLAUDE_ENV_FILE"
  echo "[$(date)] CLAUDE_ENV_FILE에도 설정 완료" >> "$LOG_FILE"
fi

echo "[$(date)] setup-env.sh 실행 완료" >> "$LOG_FILE"
exit 0
