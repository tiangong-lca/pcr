---
title: CPC 88909 整伞来料加工服务恢复原始 PCR 身份
docType: decision
scope: repo
status: accepted
authoritative: true
owner: tiangong-lca-pcr
language: zh-CN
lastReviewedAt: "2026-12-15"
---

# 恢复 CPC 88909 原始 PCR 身份

根据维护者要求，`codex-88909-restoration-controller` 于 `2026-12-15T07:59:24.000Z` 接受 CPC 3.0 的 `88909` 到
`pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-manufacturing-services-n-e-c` 的 `narrower` 映射。[原始清单](../../classifications/systems/cpc/3.0/normalized/leaf-slugs.json#L16118-L16121)确定了 ID 和目录。
本决定取代[12 月 14 日决定](2026-12-14-cpc-88909-manual-rain-umbrella-service.md)中的目标 ID。整伞方法的分类依据、适用条件和核算规则继续有效。

## 唯一有效的方法

[英文规则](../../library/pcrs/business-and-production-services/manufacturing-services-on-physical-inputs-owned-by-others/other-manufacturing-services-n-e-c/pcr.en-US.md)与[中文规则](../../library/pcrs/business-and-production-services/manufacturing-services-on-physical-inputs-owned-by-others/other-manufacturing-services-n-e-c/pcr.zh-CN.md)限定整伞来料加工。
客户提供成品伞布和全新预装伞架，始终保有主要投入、在制品和成品的所有权，并支付加工费。
按首次验收合格并交还的一把手动直杆雨伞计量。未装配的伞布与伞架、单独交付的伞面、成品买卖均不适用。
`manual-rain-umbrella-toll-manufacturing` 不再是独立记录。原 ID 直接解析到整伞方法，不保留旧模板跳转。替代 ID 没有第二条映射或自动跳转。

## 分体伞面稿的处理

[12 月 2 日撤回决定](https://github.com/Candywangx/tiangong-lca-pcr/blob/893210efca56949920d6b427be8c7efc6bdfd454/docs/adr/2026-12-01-cpc-services-part-2-accepted-mappings.md#cpc-88909)对分体式机织遮阳伞替换伞面继续生效。
fork 上的[分体伞面稿](https://github.com/Candywangx/tiangong-lca-pcr/tree/893210efca56949920d6b427be8c7efc6bdfd454/library/pcrs/business-and-production-services/manufacturing-services-on-physical-inputs-owned-by-others/other-manufacturing-services-n-e-c)以 `manual_review` 留存于历史快照。
上游基线的原目录只含空模板。恢复 ID 不代表接受该分体服务，也不改变 88215。
使用旧 ID 保存过分体伞面记录的读者应按提交和文件哈希核对原稿，不得用整伞规则解释历史委托。

## 复核与追溯

[整伞原稿](https://github.com/Candywangx/tiangong-lca-pcr/tree/893210efca56949920d6b427be8c7efc6bdfd454/library/pcrs/business-and-production-services/manufacturing-services-on-physical-inputs-owned-by-others/manual-rain-umbrella-toll-manufacturing)与[恢复后的四文件](https://github.com/Candywangx/tiangong-lca-pcr/tree/522686dbda5f2f2ff7326bd87856b2c429ac3cac/library/pcrs/business-and-production-services/manufacturing-services-on-physical-inputs-owned-by-others/other-manufacturing-services-n-e-c)仅在身份字段及派生投影的偏移、标识和指纹上有差异。
两轮生成结果一致。[严格机器回执](../reviews/cpc-seven-20261215/88909-restoration/machine.json)和[独立事实审阅](../reviews/cpc-seven-20261215/88909-restoration/factual.json)
绑定作者提交 `522686dbda5f2f2ff7326bd87856b2c429ac3cac` 的同一组 SHA-256。旧回执只适用于旧快照。

| 文件 | 分体伞面历史稿 | 整伞原稿 | 恢复原 ID 后 |
| --- | --- | --- | --- |
| `manifest.yaml` | `52c90a3537fca30082674cc27885cb4062231fa21d838543f205a78209e4bdc8` | `baf768ea22647348005baded8466be049304743daa88c924a4711e55cd4a21a3` | `2b3d001b46acb3d10282b502f76954902d9640e090cb77788b0210b55c84f6bf` |
| `pcr.en-US.md` | `6f50c39cfa4bd9d1f6b1bb5375e10ea4b3f7b8435ff12304da98eba728d7ccf0` | `42ccaf3aceb49c40e0bab2bf1015b3b5f5214ad1babb5b8ea19a78341dd68180` | `31203d0987c1257323add980cd18307d16617edf37b71ed2491ab691892e1f73` |
| `pcr.zh-CN.md` | `4d91c1d938c718cc6e340d374205f3dbbaa28db539a24dba1e450fb03b29e8af` | `d2972f2fb8596b9cfc40b0a4fb0f3e35c48a855ea2a52aad7cabf3d941af5e7d` | `0b91f97060e04695946e13fde5896144c49fa7483009e52393ff537c0d0d748f` |
| `structured.yaml` | `b852df1e40dc16c273888abfbce849279fd3a03d97560947bb4a32b9ce79ae5f` | `4c3cc697487403ea260695c93cb528adc3ba7c79bfc67f8094836a34062e129f` | `50e4f5bbb530a5ad9d884d6583864e89dadeeac7187c564c2f37d0a76dd609aa` |

本次恢复保留 `candidate / authored_methodology` 和中文 `aligned` 状态。五条数量范围提示仍保留。
本决定只接受分类映射。科学审定、翻译批准和发布须另行完成。
