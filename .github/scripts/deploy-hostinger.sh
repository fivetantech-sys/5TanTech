#!/usr/bin/env bash
# Uploads the build in the current folder to public_html over FTPS, then removes
# files that an earlier run uploaded and this build no longer has. Files that no
# run uploaded are never touched.
#
# Needs FTP_PASSWORD, FTP_USER, FTP_IP, FTP_CERT_NAME and SITE_URL.
# FTP_DIR is the site folder as seen from the FTP login: empty when the login
# opens straight into public_html (as it does since 2026-12-04), else "public_html".
set -euo pipefail

if [ -z "${FTP_PASSWORD:-}" ]; then
  echo "::warning::Not deployed: add the FTP_PASSWORD repository secret."
  exit 0
fi
if [ ! -f index.html ]; then
  echo "::error::No index.html here, so this is not a finished build."
  exit 1
fi

base="ftp://$FTP_CERT_NAME"
site="${FTP_DIR:+$FTP_DIR/}"
# Inside the site folder when FTP_DIR is empty; .htaccess refuses to serve it.
manifest="$site.deploy-manifest"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

remote() {
  curl --silent --show-error --fail-early --ssl-reqd --connect-timeout 30 --retry 2 \
    --resolve "$FTP_CERT_NAME:21:$FTP_IP" \
    --user "$FTP_USER:$FTP_PASSWORD" \
    "$@"
}

upload() {
  local args=() file
  while IFS= read -r file; do
    args+=(-T "$file" "$base/$site$file")
  done
  remote --ftp-create-dirs "${args[@]}"
}

find . -type f | sed 's|^\./||' | LC_ALL=C sort > "$work/new"

# curl exits with 78 or 19 when there is no list yet, as on the first run.
status=0
remote --output "$work/old" "$base/$manifest" 2> "$work/error" || status=$?
case $status in
  0) ;;
  19 | 78) : > "$work/old" ;;
  *)
    cat "$work/error" >&2
    exit "$status"
    ;;
esac

# Pages go last, so they never point at files that are not there yet.
upload < <(grep -v '\.html$' "$work/new")
upload < <(grep '\.html$' "$work/new")

live=no
for attempt in 1 2 3 4 5; do
  if curl --silent --fail "$SITE_URL/?v=${GITHUB_SHA:-manual}-$attempt" | cmp -s - index.html; then
    live=yes
    break
  fi
  sleep 10
done
if [ "$live" = no ]; then
  echo "::error::Files were uploaded, but the live home page does not match this build."
  exit 1
fi
echo "Uploaded $(wc -l < "$work/new") files. The live home page matches this build."

# Entries that could point outside public_html are ignored.
LC_ALL=C sort "$work/old" | LC_ALL=C comm -23 - "$work/new" |
  grep -Ev '^$|^/|(^|/)\.\.(/|$)' > "$work/stale" || true

if [ -s "$work/stale" ]; then
  commands=()
  while IFS= read -r file; do
    echo "Removing $file"
    commands+=(-Q "*DELE $site$file")
  done < "$work/stale"

  # Then the folders that emptied, deepest first. The server keeps any that still hold files.
  while IFS= read -r file; do
    folder=$(dirname "$file")
    while [ "$folder" != . ]; do
      [ -d "$folder" ] || echo "$folder"
      folder=$(dirname "$folder")
    done
  done < "$work/stale" | LC_ALL=C sort -ru > "$work/folders"
  while IFS= read -r folder; do
    commands+=(-Q "*RMD $site$folder")
  done < "$work/folders"

  remote "${commands[@]}" --list-only --output /dev/null "$base/"
fi

remote -T "$work/new" "$base/$manifest"
