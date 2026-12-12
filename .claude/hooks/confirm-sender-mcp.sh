#!/usr/bin/env bash
# PreToolUse hook (Sender MCP): asks for confirmation before any Sender MCP tool
# that is not read-only. Read tools (list_*, get_*, validate_*, preview_*) go
# through without asking; anything else, including tools Sender adds later,
# needs a yes.

tool=$(jq -r '.tool_name // empty')
# Same server under several names: mcp__sender__ (.mcp.json), mcp__Sender_net__
# (claude.ai connector) and mcp__claude_ai_Sender_net__ (that connector in
# Claude Code). Keep only the tool name.
name=${tool##*__}

case "$name" in
  list_* | get_* | validate_* | preview_*) exit 0 ;;
esac

jq -n --arg reason "Cambia algo en Sender.net ($name)" \
  '{hookSpecificOutput: {hookEventName: "PreToolUse", permissionDecision: "ask", permissionDecisionReason: $reason}}'
exit 0
