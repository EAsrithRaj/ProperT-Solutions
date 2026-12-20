#!/bin/zsh
# Finder can have a shorter search path than an interactive terminal.
emulate -L zsh
set -e
cd -- "${0:A:h}"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
export NO_UPDATE_CHECK=1
export NODE_ENV=production
url="http://127.0.0.1:4173/"
mode="${1:-}"

if [[ ! -r out/index.html || ! -x node_modules/.bin/serve ]] || ! command -v node >/dev/null; then
  print -u2 "The local build needs setup. Follow the steps in README.md, then open this file again."
  exit 1
fi

propert_preview_ready() {
  curl --noproxy '*' --max-time 1 --silent --fail "$url" | cmp -s out/index.html -
}

propert_open_site() {
  print "ProperTsolutions is ready at $url"
  if [[ "$mode" != "--no-open" ]]; then
    open "$url"
  fi
}

if propert_preview_ready; then
  propert_open_site
  exit 0
fi

print "Opening the local website. Leave this window open while you review it."
print "Press Control+C to stop the preview."
(
  for attempt in {1..80}; do
    if propert_preview_ready; then
      propert_open_site
      exit 0
    fi
    sleep 0.1
  done
  print -u2 "The preview is taking longer than expected. Check the server messages above."
) &
exec node_modules/.bin/serve out --listen tcp://127.0.0.1:4173 --no-etag \
  --no-clipboard --no-request-logging --no-port-switching
