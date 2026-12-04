---
title: PR 222 browser dependency transport follow-up
docType: report
scope: repo
status: current
authoritative: false
owner: tiangong-lca-pcr
language: en
---

# Browser dependency transport follow-up

Prepared by Candywangx. The [retained failure ledger](ci-infrastructure-failures.json) identifies three incomplete runs, their exact head/merge sources, failed job links and decoded log SHA-256 digests. Each passed 24 jobs but did not complete all browser gates. Successful jobs from separate runs are not combined into qualification.

The first failure occurred while downloading the sealed artifact. A fresh complete invocation got past that transfer. Two subsequent runs exhausted the existing 30-minute browser job limit while APT downloaded system dependencies from `azure.archive.ubuntu.com`; browser tests did not start. The WebKit run requested 151 MB of packages. The Firefox run was still downloading `libavcodec62` when cancelled. Original logs, available report archives, screenshots and archive hashes are retained by the controller; the Actions links have service-controlled retention.

The workflow now substitutes only the exact Azure Ubuntu archive URI with `https://archive.ubuntu.com/ubuntu/` in the runner's mirror list and APT source files. The [GitHub runner image configuration](https://github.com/actions/runner-images/blob/f2f91839f985dcbde42542557c72de8d0c2970a6/images/ubuntu/scripts/build/configure-apt-sources.sh) already includes the official HTTPS archive as a fallback. Other source URLs, suites, signing keys and mirror priorities are preserved. A GNU sed fixture check covers mirror priority rows, signed deb822 sources, legacy HTTPS sources, and unrelated/lookalike URLs.

All three pinned browser engines, 30-minute job limits, case deadlines, native-file checks, artifact verification, fresh qualification receipts and the 4,000,000 B per-language search gzip budget remain in force. No PCR bytes, mappings, identities, historical reviews or methodology statuses change in this infrastructure correction.

The repository entry guide, README, architecture, authoring guide, documentation policy and coding guidance were reviewed for this limited transport change. Their identity, authoring and approval rules remain applicable. The engineering contract records the new dependency preparation. This is document/engineering review by the PR submitter, not independent scientific or maintainer approval.

Current qualification is identified in the PR description by its exact head, tested merge source and run. These failed runs and earlier local/fork reports remain historical evidence and do not substitute for that final run.
