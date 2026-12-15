---
title: CPC 88825 受托制造服务的跨期批次核算
docType: decision
scope: repo
status: accepted
authoritative: true
owner: tiangong-lca-pcr
language: zh-CN
lastReviewedAt: "2026-12-14"
---

# CPC 3.0 88825 受托制造服务的跨期批次核算

`codex-cpc-88825-controller` 于 `2026-12-14T12:04:32.755Z` 接受 CPC 3.0 88825 到原记录
`pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.military-fighting-vehicle-manufacturing-services` 的 `narrower` 映射。
[英文原文](../../library/pcrs/business-and-production-services/manufacturing-services-on-physical-inputs-owned-by-others/military-fighting-vehicle-manufacturing-services/pcr.en-US.md)和[中文方法](../../library/pcrs/business-and-production-services/manufacturing-services-on-physical-inputs-owned-by-others/military-fighting-vehicle-manufacturing-services/pcr.zh-CN.md)共用原目录及身份。

## 适用范围

[前次审阅](https://github.com/Candywangx/tiangong-lca-pcr/blob/4c68bd6d4330a47abc6f35c227c7d2e86758cfd8/docs/reviews/cpc-services-20261129/part-2/README.md)暂缓该项，因为公开资料无法将委托资格、权属、交付与环境数据归属核实到同一笔业务。本决定保留原审阅记录。规则编制无需公开实际订单，也不证明已有合格交易。

[联合国 CPC 3.0 预编辑本](https://unsdsna.azure-api.net/files/pages/cpc/CPC3_Ver3_Draft_Publication_2026-10-23_for_Website.pdf#page=818)印刷第 817 页（PDF 第 818 页）将 88825 指向印刷第 803–804 页（PDF 第 804–805 页）的第 88 大类说明。[联合国解释性说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=484)PDF 第 484 页也作相同指引。第 88 大类覆盖部分或完整外包，服务商不拥有受托投入和产出，服务价值以工费为基础。

本方法仅适用于获授权方已经确认属于该子类的完整服务。单一委托方在同一服务商的一个场址内，始终保有主要实物投入、在制品和全部新产出的所有权。预先约定的批次须完成首次验收、实物交还、其他去向核销和单独工费结清。局部委托、自营货物销售、后续服务和无法分离的混合业务均排除。

## 核算与保密

[ILCD 指南](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf#page=224)第 7.4.2.6、7.4.2.9–11 及 7.9.2–3 节提供参考量、保密审阅、质量控制、细分与分配依据。整批结账一次是本方法的限定。逐期核对直接归属量和共用余量，保留实际发生日期，结账时将累计量一次转出。不得把阶段验收或分期付款重复计为服务，不得推算单车足迹。

实际应用时，获授权的独立审阅者须在资料持有方核实同一批次的完整证据链。若无法核查、缺少环境交换或跨期余额未核清，暂不出具结果。披露汇总信息也须另获许可。

## 核验记录

修订作者提交 `5d1f8cc5be9f5a36790d77c1bff568fecf5aaaa6` 的四文件 SHA-256 与下列两份核验记录一致。已核实直接化石源二氧化碳流。整批服务、外购电力、自来水和生活污水的原生流身份待实际数据集匹配。四项条件交换缺乏可移用的批次数量范围，须按协议采集，不设默认消耗或排放。

本决定仅接受分类关系。方法处于 `candidate / authored_methodology`，中文为 `aligned`。科学审定、翻译批准、具体业务核验与发布须分别完成。

[修订稿四文件](https://github.com/Candywangx/tiangong-lca-pcr/tree/5d1f8cc5be9f5a36790d77c1bff568fecf5aaaa6/library/pcrs/business-and-production-services/manufacturing-services-on-physical-inputs-owned-by-others/military-fighting-vehicle-manufacturing-services) · [复核记录](../reviews/cpc-seven-20261215/README.md) · [原决定与历史回执](https://github.com/Candywangx/tiangong-lca-pcr/blob/4c68bd6d4330a47abc6f35c227c7d2e86758cfd8/docs/adr/2026-12-14-cpc-88825-service-account.md)

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/business-and-production-services/manufacturing-services-on-physical-inputs-owned-by-others/military-fighting-vehicle-manufacturing-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "a45a2a05d2fcc0a5895ee8276c41161f9bd77f4217198b7fe922e5849b77a6d6",
      "pcr.en-US.md": "86bb6f896fa09027e49d622ac43f4292494065e3990456006fabb6fce487bfda",
      "pcr.zh-CN.md": "5513c87e1ae5cdc0830760b8b05b9863400443b1d300eb556e3df82c0c609045",
      "structured.yaml": "f34411ad902357b1731a5500fc92ae1031377352dd90fe50f9f7ded0d0e02afe"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "5d1f8cc5be9f5a36790d77c1bff568fecf5aaaa6"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/business-and-production-services/manufacturing-services-on-physical-inputs-owned-by-others/military-fighting-vehicle-manufacturing-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "a45a2a05d2fcc0a5895ee8276c41161f9bd77f4217198b7fe922e5849b77a6d6",
      "pcr.en-US.md": "86bb6f896fa09027e49d622ac43f4292494065e3990456006fabb6fce487bfda",
      "pcr.zh-CN.md": "5513c87e1ae5cdc0830760b8b05b9863400443b1d300eb556e3df82c0c609045",
      "structured.yaml": "f34411ad902357b1731a5500fc92ae1031377352dd90fe50f9f7ded0d0e02afe"
    },
    "author_id": "codex-pr66-revision-controller",
    "reviewer_id": "/root/verification",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "一项预先界定并全部结清的服务批次记 1 item。多次分期结算与跨会计期都不增加参考流。",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#L35-L48",
            "source_ref": "materials:53c2c3d77660c7f0a3cc805853f872e8d09c618d7568f3013ebdf2a9e9f77051/reference-unit",
            "locator": "ilcd-2010，JRC 2010 §7.4.2.6 I，印刷页 200–201，PDF 220–221",
            "observation": "研究依据目标指定参考量。本文将批次定义和单一责任方、单场址、统一验收及结清凭据绑定，未把批次解释为实物件数。"
          },
          {
            "pcr_pointer": "pcr.en-US.md#L45-L46",
            "source_ref": "tiangong:flowproperty:01846770-4cfe-4a25-8ad9-919d8d378345@03.00.004",
            "locator": "flowPropertiesInformation.quantitativeReference.referenceToReferenceUnitGroup",
            "observation": "直读计数属性对应 5beb6eed-33a9-47b8-9ede-1dfe8f679159 第 03.00.003 版。"
          },
          {
            "pcr_pointer": "pcr.en-US.md#L132-L143",
            "source_ref": "tiangong:unitgroup:5beb6eed-33a9-47b8-9ede-1dfe8f679159@03.00.003",
            "locator": "quantitativeReference.referenceToReferenceUnit 与 units.unit[0]",
            "observation": "参考槽位 0 为 Item(s)，因子 1。计数的具体对象按同一批次的服务定义判断。"
          },
          {
            "pcr_pointer": "pcr.en-US.md#L205-L208",
            "source_ref": "pcr.zh-CN.md",
            "locator": "第 36、38、56、193、205、208、223、237 行",
            "observation": "跨两期交付且第三期补结费用，只有全部资格和账目关闭时确认一次，补结日期不新增活动。反例为阶段已付但仍有余额，应暂缓输出。重开时替换旧结果。"
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "守恒账按原单位核对实物流转，跨期累计账独立跟踪归属负荷。内部转移成对消除，余额须有可解释的去向。",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#L198-L199",
            "source_ref": "materials:53c2c3d77660c7f0a3cc805853f872e8d09c618d7568f3013ebdf2a9e9f77051/quality",
            "locator": "ilcd-2010，§7.4.2.11 I–II，印刷页 211，PDF 231",
            "observation": "核对完整性、相对量及异常，本文把时间段连续性、独立接收记录和仪表不确定性作为检查条件。无依据的损失不得用来强制闭合。"
          },
          {
            "pcr_pointer": "pcr.en-US.md#L209-L215",
            "source_ref": "pcr.zh-CN.md",
            "locator": "第 58–59、70、195–199、209、215 行",
            "observation": "试算同一期间有期初 2 m³、进水 9、期末 3、卫生污水转出 7、已核实消耗 1，残差 2 + 9 − 3 − 7 − 1 = 0。拿 9 直接当污水会得到 −2。"
          },
          {
            "pcr_pointer": "pcr.en-US.md#L208",
            "source_ref": "structured.yaml",
            "locator": "dataset_production.calculation_rules 的 carry、reconcile 和 validation_rules 的 no_double_count",
            "observation": "若两期归属量为 36、18 MJ，首期结存 36，次期结存 54，结清时一次转出 54，余 0。第一期提前转出或末次再转会被拦截，不能靠末期单张摘要补失去的期初记录。"
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "先按交换和期间剥离全部专用量，再将各独立余量按有效因果份额分配。场址总量、批次负荷及保管量分别处理。",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#L183-L185",
            "source_ref": "materials:53c2c3d77660c7f0a3cc805853f872e8d09c618d7568f3013ebdf2a9e9f77051/subdivision",
            "locator": "ilcd-2010，§7.9.2 I–II.b，印刷页 256，PDF 276",
            "observation": "原文要求先检查可拆分的独立活动。直接记录优先，共用部分含其他受益者，退回给原所有者不形成另一个应分配的销售功能。"
          },
          {
            "pcr_pointer": "pcr.en-US.md#L207",
            "source_ref": "materials:53c2c3d77660c7f0a3cc805853f872e8d09c618d7568f3013ebdf2a9e9f77051/physical-causality",
            "locator": "ilcd-2010，§7.9.3 III.a，印刷页 266，PDF 286",
            "observation": "对每个交换分别说明驱动量的物理依据。手续费、付款日期和件数本身不能代替因果证据。"
          },
          {
            "pcr_pointer": "pcr.en-US.md#L207-L208",
            "source_ref": "pcr.zh-CN.md",
            "locator": "第 183–185、198、207–208、224 行",
            "observation": "试算总表 100 MJ，本批专用 20、他方专用 30，从余量 50 按 2:3 分。本批 40，他方 60，合计 100。用总表直接乘份额再加专用会误得 150。余量为零时只记专用，正余量的驱动量总和为零时拒绝。"
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "第 88 大类允许部分外包。本文额外限定单一委托方连续保有权属、单一服务方按一份协议提供完整服务、分类另有确认、服务费分别结清。",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#L13-L17",
            "source_ref": "materials:3b3c01ab67e6781ecbc5770650d661c9728fc49f4b3818b5ce801749aef67884/division-88",
            "locator": "unsd-cpc3，UNSD CPC 3.0，2026 年 10 月预编辑白皮版，印刷页 803–804，PDF 804–805",
            "observation": "原说明涵盖他人拥有投入、服务方不持有产出及按服务收费，也容许部分外包。文中额外排除局部服务属于 narrower 边界。"
          },
          {
            "pcr_pointer": "pcr.en-US.md#L69-L78",
            "source_ref": "materials:3b3c01ab67e6781ecbc5770650d661c9728fc49f4b3818b5ce801749aef67884/cpc-88825",
            "locator": "unsd-cpc3，同版印刷页 817，PDF 818，88825 条",
            "observation": "该条回指第 88 大类，没有给出任何实际交易凭证。采购公告、客户行业或部分已付款均不能替代逐批独立确认。"
          },
          {
            "pcr_pointer": "pcr.en-US.md#L223-L237",
            "source_ref": "pcr.zh-CN.md",
            "locator": "第 69–78、216、223–225、231–237 行",
            "observation": "服务方中途取得权属的情形和打包费用无法分离的情形均不能核算。实物边界止于交还及相应处置，在后续付款时不追加场址活动。仅可衔接同一委托方的对应账户。"
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "分类、受限核验和电量换算由三类不同原文支撑。文内跨期关闭算法和适用性判断由本方法设定，不产生典型值。",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#L243",
            "source_ref": "materials:3b3c01ab67e6781ecbc5770650d661c9728fc49f4b3818b5ce801749aef67884/division-88",
            "locator": "unsd-cpc3，2026 年 10 月版本，PDF 804–805 及 818 页对照，登记获取 2026-12-10",
            "observation": "版本和页码与引用相合，分类说明没有场址用量、批次大小和收费金额。"
          },
          {
            "pcr_pointer": "pcr.en-US.md#L216",
            "source_ref": "materials:53c2c3d77660c7f0a3cc805853f872e8d09c618d7568f3013ebdf2a9e9f77051/confidentiality",
            "locator": "ilcd-2010，JRC 2010 §7.4.2.10 I–II，印刷页 204–205，PDF 224–225",
            "observation": "原文讨论保密条件下审阅和受限汇总。成稿要求获授权的独立人员在持有方核验底稿，不能凭公开汇总完成追溯。"
          },
          {
            "pcr_pointer": "pcr.en-US.md#L57",
            "source_ref": "materials:1f5a8cf5d36c35929a5e63c36821db6b25c82b6974510821f93e5fffd1b1ebc0/kwh-to-mj",
            "locator": "nist-811，NIST SP 811 附录 B.9，Energy 表，kilowatt hour 到 megajoule 行",
            "observation": "原表列 3.6 E+00。仅作单位转换，两个已核对的独占读数分别为 10 和 5 kWh 时，得 36 和 18 MJ。"
          },
          {
            "pcr_pointer": "pcr.en-US.md#L206-L208",
            "source_ref": "materials:53c2c3d77660c7f0a3cc805853f872e8d09c618d7568f3013ebdf2a9e9f77051/scaling",
            "locator": "ilcd-2010，§7.4.2.9 I–II，印刷页 204，PDF 224",
            "observation": "统一到同一基准并记录换算。归属前处理电量，原生 MJ 不重复转换，前述合计 54 MJ 对应一批，不能按两期再除以二。"
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "五卡中只有当期直接排入未细分空气的化石源二氧化碳有适用的流 UUID。购电、供水、批次服务及生活污水仍待对齐原生流。",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#L166-L177",
            "source_ref": "tiangong:flow:08a91e70-3ddc-11dd-923d-0050c2490048@03.00.004",
            "locator": "flowInformation.dataSetInformation.name、elementaryFlowCategorization 1.3.4 和 flowProperties 第 0 项",
            "observation": "直读中英文名称对应化石源二氧化碳，参考属性为质量，区室为未细分空气。生物源、其他区室和购电间接排放均不能归到此行。"
          },
          {
            "pcr_pointer": "pcr.en-US.md#L169",
            "source_ref": "tiangong:flowproperty:93a60a56-a3c8-11da-a746-0800200b9a66@03.00.003",
            "locator": "quantitativeReference.referenceToReferenceUnitGroup",
            "observation": "质量属性链接 93a60a57-a4c8-11da-a746-0800200c9a66 第 03.00.003 版。"
          },
          {
            "pcr_pointer": "pcr.en-US.md#L169",
            "source_ref": "tiangong:unitgroup:93a60a57-a4c8-11da-a746-0800200c9a66@03.00.003",
            "locator": "units.unit[0] 与 quantitativeReference",
            "observation": "基准单位 kg，因子 1，记录实际释放的物质质量，不能替换为气候影响当量。"
          },
          {
            "pcr_pointer": "pcr.en-US.md#L98-L160",
            "source_ref": "manifest.yaml",
            "locator": "review_metadata.reference_flow_identity、unresolved.inventory_flow_uuids、unresolved_quantity_ranges",
            "observation": "逐卡比对 grid_import 要匹配供电边界和能量，water_in 要匹配用户端交付，settled_lot 要可计数的服务流，sewer_out 要单独接收的未经处理生活污水。四者均保留待核，四个环境量另有各自采集要求。"
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "双语、四文件投影及实际概览都明确了必填服务产出、条件性环境行和受限用途，计量、转出与关闭条件一致。",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#L69-L90",
            "source_ref": "pcr.zh-CN.md",
            "locator": "第 69、76–78、90、205–209、223–225、231 行",
            "observation": "两版均要求逐项补充实际交换，并区分有据未发生、实测零和缺失。无法取证不能填零。仅限同批 secondary_dataset，排除通用 background_dataset。"
          },
          {
            "pcr_pointer": "pcr.en-US.md#L69",
            "source_ref": "structured.yaml",
            "locator": "第 39 行，作者工作树 5d1f8cc5 的 guidance --topic overview，/items/2/value/product_classification_scope",
            "observation": "实际返回第 3 项中同时包含权属、首次验收、单独结费和受限范围。服务产出必填，四项环境行看匹配情况，其他交换逐项补列。"
          },
          {
            "pcr_pointer": "pcr.en-US.md#L98-L224",
            "source_ref": "structured.yaml",
            "locator": "第 102–213、231–395、396–416 行，对照双语第 98–177、193–209、223–245 行",
            "observation": "五卡、七个采集协议及三个来源逐一回指。双语 UUID 和协议标识出现次数相符。跨期公式保留先统一单位、按期归属、关闭时转出一次的顺序。"
          },
          {
            "pcr_pointer": "pcr.en-US.md#L231-L237",
            "source_ref": "manifest.yaml",
            "locator": "status、classification_refs、content_maturity 与 review_metadata.methodology_review",
            "observation": "逐字节核对作者提交、机器章和实际四文件。方法仍为 candidate，审查 pending，未声称公开披露许可或实际清单就绪。"
          }
        ]
      }
    ]
  }
}
```
