---
title: Retained qualification attempt for nine PCR amendments
docType: report
scope: repo
status: current
authoritative: false
owner: tiangong-lca-pcr
language: en
---

# Qualification attempt for 740f009

This directory preserves actual results for `740f009bfff5991969a024e1111712c93d29e838`. It does **not** claim a complete passing CI qualification. [Run 47307178942, attempt 1](https://github.com/tiangong-lca/pcr/actions/runs/47307178942) passed 24 jobs; WebKit was cancelled at the job deadline and the aggregate failed.

The [attempt record](ci-attempt.json) retains all job URLs, 18 downloaded artifact ZIP digests and retention dates, critical log hashes, actual search metrics, the timeout timeline and the failed administrative rerun request. Original ZIPs and logs remain in the controller evidence store. WebKit's partial artifact contains 47 screenshots but no final report or qualification receipt; those screenshots do not establish passed cases.

- [Local validation](local-validation.json): exact-head `npm run validate`, 3,820 passed, zero failed, five existing skips; actual npm and transport exits both zero.
- [Source binding](source-binding.json): tested merge `0cd20fa302f801e165172999508bb5bf9aed1e4e` and PR head have the same tree; all eight fresh shard receipts match the same qualification plan and source.
- [Content verification](content-verification.json): 210 records verified, 10,115 measurement checks. Scientific approval is explicitly false.
- [Two completed browsers](two-browser-verification.json): Chromium and Firefox each passed 36 cases and 27 native-file download checks; original bytes match the current PCR files. WebKit remains unqualified in this attempt.
- [Author attribution](author-attribution.json): all 31 PR commits at this source resolve to Candywangx for both author and committer.
- [Historical preservation](historical-evidence-preservation.json): all 177 pre-existing evidence files, excluding updated README entry points, retain their original bytes.

The complete web build, documentation sealer, source coverage and all four sealed platforms passed. Search gzip is 3,707,014 B for English and 3,734,424 B for Chinese, leaving 292,986 B and 265,576 B under the unchanged 4,000,000 B limit. The complete manifest and every physical pack are included.

The WebKit log records a successful, digest-checked artifact transfer lasting 19 minutes 23 seconds. Browser qualification then ran about seven minutes before the existing 30-minute job deadline cancelled it. No content assertion failure appears in the retained job log, but completion is unproven. This is not a waiver or a claim that a partial browser run passed.

GitHub rejected the submitter's full rerun request because upstream administrator rights are required. A new evidence-only commit on the same PR triggers fresh full CI. It changes no PCR content, search encoding, runtime pin, timeout or acceptance budget. The next qualification must independently pass every job with fresh source/attempt bindings; successful receipts from this incomplete attempt cannot fill missing results.
