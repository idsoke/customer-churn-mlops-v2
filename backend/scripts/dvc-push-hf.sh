#!/usr/bin/env bash
# Upload the local DVC cache to the public Hugging Face dataset repo behind the DVC remote.
#
# The DVC remote in .dvc/config is the repo's public download URL: anyone can
# `dvc pull` from it without an account, but it is read-only. This script does what
# `dvc push` would do, with your Hugging Face login (`hf auth login`). Files that
# are already in the repo are not uploaded again.
#
# Usage, from backend/:  scripts/dvc-push-hf.sh
set -euo pipefail

cd "$(dirname "$0")/.."
# https://huggingface.co/datasets/<user>/<repo>/resolve/main -> <user>/<repo>
remote_url="$(dvc config "remote.$(dvc remote default).url")"
repo="$(sed -E 's#^https://huggingface\.co/datasets/([^/]+/[^/]+)/resolve/main/?$#\1#' <<<"$remote_url")"
if [ "$repo" = "$remote_url" ]; then
  echo "The default DVC remote is not a Hugging Face dataset URL: $remote_url" >&2
  exit 1
fi

hf upload "$repo" .dvc/cache/files files \
  --repo-type dataset --no-private \
  --commit-message "DVC cache for customer-churn-mlops-v2@$(git rev-parse --short HEAD)"
