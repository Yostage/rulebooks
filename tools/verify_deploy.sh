#!/usr/bin/env bash
# Poll the GitHub Pages build until it finishes, then verify the live site.
#
# Usage: bash tools/verify_deploy.sh [needle]
#   needle  optional string that must appear in the live index.html
#           (e.g. a newly added game's script path: assets/js/games/defenders.js)
#
# Run from anywhere inside the repo. Requires gh (authed) + curl.
set -u
export MSYS_NO_PATHCONV=1  # stop Git Bash rewriting API paths

REPO="Yostage/rulebooks"
URL="https://yostage.github.io/rulebooks/"
NEEDLE="${1:-}"

# Wait for the build of the commit we just pushed -- not whatever "latest" was
# before it (right after a push, latest is still the previous, already-built one).
git fetch -q origin main 2>/dev/null
TARGET=$(git rev-parse origin/main)
echo "Polling Pages build for $REPO @ ${TARGET:0:7} ..."
status=""
for i in $(seq 1 60); do
  read -r status commit < <(gh api "repos/$REPO/pages/builds/latest" --jq '"\(.status) \(.commit)"' 2>/dev/null)
  if [ "${commit:-}" != "$TARGET" ]; then
    echo "  [$i] latest build is ${commit:0:7} (${status:-?}); waiting for ${TARGET:0:7}"
    status=""
  else
    echo "  [$i] status: ${status:-<no response>}"
    case "$status" in
      built) break ;;
      errored)
        gh api "repos/$REPO/pages/builds/latest" --jq .error.message
        echo "BUILD FAILED"; exit 1 ;;
    esac
  fi
  sleep 5
done
if [ "${status:-}" != "built" ]; then echo "Timed out waiting for build of ${TARGET:0:7}"; exit 1; fi

# Cache-bust so we see the fresh deploy, not a CDN-cached copy. The CDN can
# still lag a little behind "built", so retry the needle check a few times.
for attempt in 1 2 3 4 5 6; do
  body=$(curl -fsSL "$URL?cb=$(date +%s)")
  if [ -z "$body" ]; then echo "FAILED to fetch $URL"; exit 1; fi
  echo "Fetched $URL (${#body} bytes)"
  if [ -z "$NEEDLE" ] || echo "$body" | grep -qF "$NEEDLE"; then
    [ -n "$NEEDLE" ] && echo "OK: found \"$NEEDLE\" in live page"
    break
  fi
  if [ "$attempt" = 6 ]; then
    echo "MISSING: \"$NEEDLE\" not in live page after build ${TARGET:0:7}"
    exit 1
  fi
  echo "  needle not live yet (CDN lag); retrying in 10s"
  sleep 10
done
echo "Deploy verified."
