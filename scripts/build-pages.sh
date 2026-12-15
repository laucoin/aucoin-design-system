#!/bin/sh
# Construit le site GitHub Pages : Storybook de main à la racine, celui des dernières versions sous /X.Y.Z/,
# et une page qui liste les versions en ligne. Les previews de PR (/pr-preview/) sont gérées par preview.yml.
set -eu

SITE="$(pwd)/site"
KEPT_VERSIONS=5
TAGS_FILE="$(mktemp)"
WORKTREE="$(mktemp -d)"
trap 'git worktree remove --force "$WORKTREE" 2>/dev/null || true; rm -rf "$TAGS_FILE" "$WORKTREE"' EXIT

rm -rf "$SITE"
pnpm build-storybook --output-dir "$SITE"
# Sans ce fichier, Pages passe le site dans Jekyll, qui ignore les fichiers commençant par _
touch "$SITE/.nojekyll"

git tag --list --sort=-v:refname '[0-9]*.[0-9]*.[0-9]*' | head -n "$KEPT_VERSIONS" > "$TAGS_FILE"
while read -r TAG; do
	git worktree add --detach "$WORKTREE" "$TAG"
	(cd "$WORKTREE" && pnpm install --frozen-lockfile && pnpm build-storybook --output-dir "$SITE/$TAG")
	git worktree remove --force "$WORKTREE"
done < "$TAGS_FILE"

mkdir -p "$SITE/versions"
{
	echo '<!doctype html>'
	echo '<html lang="fr"><head><meta charset="utf-8"><title>Versions du design system</title></head><body>'
	echo '<h1>Versions en ligne</h1><ul><li><a href="../">main</a></li>'
	while read -r TAG; do
		echo "<li><a href=\"../$TAG/\">$TAG</a></li>"
	done < "$TAGS_FILE"
	echo '</ul></body></html>'
} > "$SITE/versions/index.html"
