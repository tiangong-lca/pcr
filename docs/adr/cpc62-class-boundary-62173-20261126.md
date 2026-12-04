---
title: "CPC 62173: reusable product-class boundary repair"
docType: decision
scope: repo
status: accepted
authoritative: true
owner: tiangong-lca-pcr
language: en
lastReviewedAt: "2026-11-30"
---

# CPC3.0 62173: reusable class

At 2026-11-27T05:03:05.244Z, main accepts the retained original ID `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.non-specialized-store-retail-trade-services-of-pharmaceutical-products` as a narrower reusable class under the user's requirement. This supersedes the prior commercial-product eligibility decision at [the retained prior ADR](cpc-62-62173-20261029.md); prior source and mapping bytes remain in the round evidence. The classification leaf is not claimed fully covered.

One independent author /root/cpc62173_scope_author completed this PCR; NEW reviewer /root/cpc62173_scope_reviewer performed one full eight-area/product-class review and directly repaired findings. Main checked source/report hashes, actual official identity evidence, deterministic projection/measurement and public readback, and did not conduct another full semantic review. All writers reused the existing shared ROOT under the user's explicit override; no author worktree, Git commit or Linux Harness author seal is claimed.

Product class: Manual ambient custody/checkout of original manufacturer-sealed bottle-sale packs of non-sterile immediate-release oral film-coated tablets with acetaminophen as the sole active ingredient; original carton optional according to the actual sale configuration; intact expiry/recall quarantine only. Manufacturer, brand, NDC, strength, tablet count, excipient/coating recipe, bottle/closure/seal material and carton presence are measured configuration strata, never admission by a literal brand/SKU.

Exclusions: Raw APIs; combination-active, extended/modified-release or non-film-coated formulations; blister/pouch/bulk/loose/opened packs, repackaging, sterile/injectable/liquid/cold-chain goods; dispensing, clinical/prescription services, specialized-pharmacy channels, online/delivery; successful-goods upstream and consumer stages. Different formulations/routes are not interchangeable inventories.

Route: Mixed-store receipt → seal/lot/storage/expiry verification → ambient shelf or segregated quarantine → manual counter/POS acceptance or actual supplier/waste handover; full support completion mandatory for complete retail result

Reference: 1 Item(s) of Mixed-store custody and checkout service for one sealed original bottle-sale pack of acetaminophen film-coated tablets.

class_definition: 实际非专门混合实体店对原厂未开封瓶装（原纸盒仅实际随附）非无菌口服即释薄膜衣片、唯一活性成分为对乙酰氨基酚的人工常温保管与柜台结账增量服务；类别由制剂/状态/构造/原包装及路线定义，可跨制造商，不由Kenvue或单一NDC排他定义。

method_applicability: 相同物理类别新成员必须提供自身标签、释放类型/唯一成分/非无菌口服制剂、封签/原包装及供应源证据；复用同一S/F/T/O、K/J、原生A/D/X/g到全h和单次Q、寿命/首次使用/运输固定方法。核心为部分服务，完整结果必须通过实际支持矩阵、原子扩展和completion_sum。

parameter_strata: 每个数据集/预定池对制造商、产品标识、实际配方包衣、strength、tablet_count、瓶盖封签材质与纸盒有无及供应向量保持同质。原配置g与最终受益池h以原ID联系；同名强度片数并不使BOM/LCI相同，不混合不同原商品环境向量，不沿用案例UUID或默认剂量/质量。

evidence_limits: 本人读取UN原分类、Kenvue与TIME CAP LABS实际DailyMed原件及GHG/JRC原PDF。标签证明真实成分/膜衣/口服/瓶装配置和存储差异，不能证明全部成员即释/非无菌/封签、完整BOM、质量LCI、独立OEM或实际门店准入；GHG/JRC不规定本PCR全部算法或提供场址数值。

examples_only: Kenvue NDC50580-378-06为一原纸盒内100片塑料瓶、标签500mg、列封签和20–25°C；TIME CAP LABS NDC49483-341-01为100片塑料瓶、同名义500mg但不同辅料及标签储存差异。这些是不同标签商案例，不是准入必选SKU、通用包材/数值或独立原厂证据。

incompatible_routes: 不等同原料API或组合活性、缓释改释/非膜衣、泡罩/袋/散装/散片/开封、重新包装、无菌/注射/液态/冷链。排除调剂、配制、处方审核、临床、专门药房和网购配送；失败形成新载体或设备/燃烧制冷等实际路线须明确扩展，不能无证据默认为零或偷换原类。

boundary: 本人完整阅读最终双语类别、参考、边界和每卡，亲读UN62173→352及两DailyMed原件。可复用类别是原厂原封瓶装、唯一API为对乙酰氨基酚的非无菌口服即释薄膜衣片，实际混合实体门店人工常温增量保管结账；纸盒仅随实际配置。Q是同质分层不同最终有效原ID服务，不是片数/名义剂量/毛交付。未扩全部药品、散片、调剂或专门药房，故narrower适当。

quantities: 逐式追踪合法增量服务S背景排除、F原制造加到收货门入场、T签署延续和O开放阻断。完整配方/包装供应向量与组件模式互斥，不能以质量分数拆环境向量。原生A或z*D恢复X，经证据g换算U、全受益同单位驱动量归属h，再加同单位互斥核心/支持分子并仅除Q一次。K库存与J已发生作业分账，退回退款不冲运输/电力/已执行处理；资产最终全历史e/E替换、首次使用和空驶闲置均有固定规则，未知不作零。

cards: 六卡逐张核对：custody的F完整原包装Product输入、AC Product输入、服务Product输出及两项非表征实物Product卫星；quarantine仅真实完整原封制剂及其完整实际包材的Waste kg。标签或活性剂量不等于整包BOM/质量，不能机械把真实完整载体拆为API或重复包材。开封/泄漏/混杂/新处置载体必须扩具体状态卡；支持是强制模块矩阵和真实原子扩展，不是虚构完整经营组合流。

identity: 本人亲读9份官方原response并逐一对artifact-sha256实际receipt核hash、state100、英文/中文名称和属性单位链。保留core_ac455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca：Electricity, alternating current/电力，交流电、使用点供应电压未特指Product、1MJ及kWh3.6；无环境接收介质。Count/Mass/transport/energy属性定义不绑定五个商品/服务/卫星/废物对象，也不证明实际提供方影响。未移除任何既有UUID。

bilingual: 亲自逐卡逐规则核对对象、状态、方向、类型、UUID、单位、原分母、公式、必须/仅当/不得、拒收返工、原源/池/版本及支持排除。发现英文cp_completion原real_contract、collect model/BOM/contract和quality_evidence可强迫自营也有合同；本人直接把三处统一为自营记录或真实外购有界提供方合同，与中文和边界义务一致。官方proper names和稳定ID保留；全部协议raw、13限定项及8规则Inputs均有本人的最终源绑定语义文件。

collection: 逐项检查cp_goods逐原ID全部移动/POS/批号/封签/释放/配方包材和校准称重、cp_meter完整营业闭店失败时段回路/全部受益方预约驱动量、cp_waste实际kg外运及接收方完整承接/再入库/已执行与取消作业、cp_completion模块/资产/摄像图/支付行政/首次使用/液载体/运输字段。现场量和身份可以待采，但固定归属、还原、汇总和去重方法已决定，发生/缺席/未知须签署矩阵并对缺口阻断。

projection: 本人运行正常同步两次最终四文件稳定，有限计量33performed0skipped complete pass。独立枚举每种语言所有14张表81数据行（含空行后）及6卡，再运行全格源→parser和parser→完整structured/core比较，每语言369字段通过，中文6源Type/Reference/Used for完整。真实public guidance成功且完全等于官方buildCompleteGuidance；重要类/排除/配置/门槛/参考义务已在supported规则，不只依赖不直接导出的identity/FU。

governance: 原ID/path、candidate/authored_methodology和zh-CN aligned保留；原作者稿、报告及全部四个冻结hash保留不覆盖。只在本PCR四文件授权范围和本人证据内修复，正常事务/共享材料不可变登记；无Git写、其他PCR、mapping/ADR/index/catalog或全库validate。当前narrower关系可保留，但旧ADR字面NDC唯一门槛及旧hash需要主线程串行追加绑定；该候选接受不是科学、外部翻译、发布或实例数量批准。

Canonical English SHA256: `a756e0d6302ab1934823e2a19502dfb476845b474c38dc8dfa91d826631876ef`. Underlying author/reviewer and source evidence is not included in this branch. Brand/model names are examples or actual traceability fields, not class membership. Unknown field quantities and unbound identities retain executable per-instance completion conditions.

Candidate/authored_methodology and zh-CN aligned are retained. Mapping acceptance and checks are not scientific, external translation, actual site/quantity qualification or publication approval.

## PR #40 current delivery binding

At 2026-11-30T08:51:09.967Z, the PR controller carries the reviewed class method onto the existing PR branch. Chinese reader labels retain the PR localization; all sixteen parsed business sections, normative unit contents and bindings are proved equivalent to the reviewed source modulo translated labels and regenerated source coordinates. Structured content is generated by the PR branch Builder, twice stably. Manifest classification metadata now identifies the actual accepted decision.

- `manifest.yaml`: `58b92d2d2c0198745b65bf2e49bf19fcf4cce8d2b11df60780b1bd1c10c7a715`.
- `pcr.en-US.md`: `a756e0d6302ab1934823e2a19502dfb476845b474c38dc8dfa91d826631876ef`.
- `pcr.zh-CN.md`: `05d48d8d5da6501c6340e9eeea4d8b90309748c0cffd2bcea193bb6b2a45e370`.
- `structured.yaml`: `cbed8e70eebdb99f4a8e3710ad974c7a76a17babe54e3082f6cff4bac984fe48`.

Finite measurement checks: 33 performed, zero skipped. Candidate/authored_methodology and Chinese aligned are retained. The original review covered the downloadable source snapshot linked in the batch report; this integration is not a new scientific or translation approval.
