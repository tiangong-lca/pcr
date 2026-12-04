---
title: CPC services review follow-up evidence
docType: report
scope: repo
status: current
authoritative: false
owner: tiangong-lca-pcr
language: zh-CN
---

# 追溯与最终文件核对

本分卷交付 88 项。冻结清单共 **213** 个代码，原先两卷接受 **210** 项；2026-12-02 的 #42 复核要求撤回 `88909` 映射，本轮修订交付口径为 **209** 项（本卷 88、第二卷 121）；`88720`、`88767`、`88825` 缺少可将资格、客户权属、服务交付与投入归属绑定同一订单的实际凭证，保留原身份和待解决问题，不计交付。`88909` 另因分体纺织伞面的服务分类依据不足待裁定，保留原候选方法，不能计入接受数。原始 210 项记录仍作历史证据，当前数量必须按两卷最终 mapping 复核。

`decisions.json` 的作者、审阅、整合 SHA 及 `originalAcceptedSnapshot` 为保留的本地历史标识，**不声称能从 GitHub 获取这些原始提交**。原审阅四文件可以从其 `historyAvailability.reachableReviewedFilesCommit` 指定的不可变公开提交，按 `directory` 下载并用原 SHA-256 逐个验证。原始 Git 作者签名或独立科学审批不能由文件快照代替。

历史批次 Markdown、对应 JSON 与冻结清单已按原路径恢复；`historical-evidence.json` 记录原提交和逐文件 SHA-256，包括修复 89200 链接所需的间接 `batch-004`。这些历史材料逐字节保留，可能包含同批其他代码或已被后续决定取代的记录；当前接受关系以本分卷正式 ADR、现行 mapping 和当前 manifest 为准。内部 controller 的 accepted 仅表示分类映射/候选方法接受，不是上游维护者或科学审批。

The local `final-verification.json` and `final-file-sha256.txt` retain the qualified `16942b7` snapshot. [The 2026-12-04 amendments](../content-followup-20261204/README.md) preserve separate original and amended hashes. To verify the current delivery from the repository root:

```sh
shasum -a 256 -c docs/reviews/cpc-services-20261129/content-followup-20261204/part-1-final-file-sha256.txt
```

该命令核验本分卷全部 352 个当前文件。最终 PR 提交号和同树 CI merge commit 在 PR 的“最终版本证据”小节绑定，避免将报告自身提交号嵌入文件造成循环哈希。后续任何文件变更均须重新核验。

94321 的后续来源范围修正另见 [内容抽审](content-review.md)；原快照仍由公开提交 `10c58624dd0212acd5bbe02d17ba33e1388e890c` 提供，修正作者快照为 `80f2e46c5297d71d74a87c87fb3c50f23716f16c`（本地），整合为 `6ed34f14f`。
