#!/usr/bin/env bash
# PreToolUse hook (Sender MCP): asks for confirmation before any Sender MCP tool
# that is not read-only. Read tools (list_*, get_*, validate_*, preview_*) go
# through without asking; anything else, including tools Sender adds later,
# needs a yes.

tool=$(jq -r '.tool_name // empty')
name=${tool#mcp__sender__}

case "$name" in
  list_* | get_* | validate_* | preview_*) exit 0 ;;
esac

jq -n --arg reason "Cambia algo en Sender.net ($name)" \
  '{hookSpecificOutput: {hookEventName: "PreToolUse", permissionDecision: "ask", permissionDecisionReason: $reason}}'
exit 0
