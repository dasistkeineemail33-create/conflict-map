#!/usr/bin/env bash
# Den Stand als einzigen Commit in den Zweig „daten“ legen (ohne Verlauf, damit das Repository klein bleibt)
set -e
cd d && rm -rf .git && git init -q -b daten && git config user.name "Karten-Automat" && git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
git add -A && git commit -qm "Stand $(date -u +'%F %H:%M') UTC"
git push -qf "https://x-access-token:${GH_TOKEN}@github.com/${GITHUB_REPOSITORY}.git" daten
