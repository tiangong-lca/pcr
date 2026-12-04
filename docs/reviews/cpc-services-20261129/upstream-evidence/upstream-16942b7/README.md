---
title: Historical upstream qualification for 16942b7
docType: report
scope: repo
status: current
authoritative: false
owner: tiangong-lca-pcr
language: en
---

# Historical qualification for 16942b7

This evidence applies only to source `16942b792c661e1c7c41e3dbb8e5fba366438569`, not subsequent amendments. [Run 47275392793, attempt 1](https://github.com/tiangong-lca/pcr/actions/runs/47275392793) passed all 26 jobs. Tested merge `9f8f6b242fda9958e9bc55c3919203af785376a7` and the head have the same tree, as recorded in `final-ci-222-source-binding.json`.

`ci-summary.json`, `browser-summary.json` and `sealed-summary.json` preserve the actual qualification checks. Three engines passed 108 cases and 81 native-file download checks. Forty-eight cases directly cover CPC 86152, 87141, 94321 and 94450 in both languages and desktop/mobile views. Each engine's original qualification/report plus six representative hazardous-waste-treatment desktop screenshots retain their original bytes and checksums in `retained-file-sha256.json`. Other screenshots and complete artifacts remain available according to recorded artifact links, hashes and retention dates; this directory does not claim permanent retention of every binary.

`local-validation-16942b7.json` preserves the actual npm exit code and earlier permission-mask failure followed by a successful rerun. The outer VM transport exit code is not substituted for npm's exit code. `github-author-attribution-verification-16942b7.json` preserves the GitHub account attribution check. Fresh qualification must bind the amended source and cannot reuse these old receipts.
