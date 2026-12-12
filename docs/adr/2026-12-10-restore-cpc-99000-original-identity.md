---
title: Restore the original PCR identity for CPC 99000
docType: decision
scope: repo
status: accepted
authoritative: true
owner: tiangong-lca-pcr
language: en
lastReviewedAt: 2026-12-10
---

# Restore the original PCR identity for CPC 99000

On 2026-12-10 the requester authorized this local restoration in the CPC 96–99 delivery conversation: “同意恢复 CPC 99000 的原 PCR ID 和原语义目录。” The previous qualified integration at `a6897f83021d1c388496bc8566372172e8c477f4` carried 52 accepted codes and one held code, CPC 99000. This decision resolves the missing-identity hold for that code.

The [physical migration pilot](../migrations/p2-pilot-cpc-99000.md) retired the empty scaffold in commit `da2301271085ca4db71804ea458d898deaa59cd5`. Restore its four original files from parent `41e00bafd03530af7871e4620e59862dd779473e` and author the method in that directory.

- Original ID: `pcr.community-social-and-personal-services.services-provided-by-extraterritorial-organizations-and-bodies.services-provided-by-extraterritorial-organizations-and-bodies`
- Original directory: `library/pcrs/community-social-and-personal-services/services-provided-by-extraterritorial-organizations-and-bodies/services-provided-by-extraterritorial-organizations-and-bodies`
- Classification: CPC 3.0 99000, Services provided by extraterritorial organizations and bodies

| Original file | SHA-256 at restoration |
| --- | --- |
| `manifest.yaml` | `cdad791eca72b4a7da3623241c8502b7ac1d74edbb2d4835cbb53dcd2f03bbbc` |
| `pcr.en-US.md` | `8d77f685ce1ea01f2715ee3dbbed7788efcd6a5b5209b6dadf787011926b6b75` |
| `pcr.zh-CN.md` | `955e0f90675a34ead454c10400582246184f05784b58de01baa9939c87d702bb` |
| `structured.yaml` | `a2bd4dd97e65d6b6d85b056cd55a3f721cee743752b46f50b429d5ef76430ef9` |

The identity decision is restricted to the original directory and ID. An accepted positive edge requires a bounded material method, independent factual review, strict machine checks, and full verification of the integration tree. Its separate mapping decision records the evidence. The accepted edge to the original ID retires the terminal coverage locator through the normal alias and catalog generators. All other retired identities retain their existing decisions.

The authoring scope is one in-person individual signature acknowledgment certificate issued by a foreign embassy’s consular section in the host country. CPC explicitly includes services supplied by foreign embassies. The scope identifies a single provider and output within the class. Scientific review and publication follow the lifecycle recorded in the manifest.
