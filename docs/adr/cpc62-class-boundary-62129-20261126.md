---
title: "CPC 62129: reusable product-class boundary repair"
docType: decision
scope: repo
status: accepted
authoritative: true
owner: tiangong-lca-pcr
language: en
lastReviewedAt: "2026-11-30"
---

# CPC3.0 62129: reusable class

At 2026-11-27T02:15:06.699Z, main accepts the retained original ID `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.non-specialized-store-retail-trade-services-of-food-products-n-e-c` as a narrower reusable class under the user's requirement. This supersedes the prior commercial-product eligibility decision at [the retained prior ADR](cpc-62-62129-20261027.md); prior source and mapping bytes remain in the round evidence. The classification leaf is not claimed fully covered.

One independent author /root/cpc62129_scope_author completed this PCR; NEW reviewer /root/cpc62129_scope_reviewer performed one full eight-area/product-class review and directly repaired findings. Main checked source/report hashes, actual official identity evidence, deterministic projection/measurement and public readback, and did not conduct another full semantic review. All writers reused the existing shared ROOT under the user's explicit override; no author worktree, Git commit or Linux Harness author seal is claimed.

Product class: This PCR covers a reusable physical product-and-retail-route class, with one homogeneous actual manufacturer/SKU/configuration per dataset: dry uncooked spaghetti made from durum-wheat semolina and water, no egg, fortification, filling or sauce, in one original heat-sealed printed polypropylene film consumer bag labelled 500 g. Actual net fill, film mass, ink/additives and secondary packaging BOM must be measured or supplier-verified; 500 g is a format label, never a measured fill or allocation factor. It covers walk-in final-use retail through a non-specialized store, supplier-unloaded cartons at the store receiving gate, manual unpacking and hand-trolley movement, dry protected ambient shelf/backroom holding, cash checkout with handwritten plain-paper receipts, and on-site handover/acceptance. No retailer opening, repacking, cooking, drying, milling or pasta production occurs. A damaged pack may be segregated and opened only for recorded waste separation, never offered as the qualifying product. The route has natural ventilation, fixed electric lighting, no powered handling, refrigeration, mechanical HVAC, dehumidification, fumigation, electronic checkout or retailer-operated transport. Eligibility requires inspection and complete operation/asset/work-order/utility evidence confirming these facts; a mere absent invoice is insufficient. A different manufacturer, brand, model or SKU within this same admitted physical class and route may use this PCR with its own dataset, measurements, source-pack backgrounds and identity evidence; no brand or commercial item number is an eligibility gate. Do not pool unlike actual configurations or copy an example SKU background. Different ingredients, fill format, laminate/box package, loose pasta, fresh/chilled/frozen pasta, specialty store, delivery, donation/salvage production or powered route is outside this PCR until a bilingual named-inventory and protocol extension is authored. CPC 62129 also includes many unrelated goods; group 237 supports only this narrower subset.

Exclusions: All other CPC62129 foods; loose/fresh/chilled/frozen/cooked/egg/fortified/filled pasta; non-PP or other fill formats; e-commerce/delivery/specialized-store channels; powered/temperature-controlled routes; consumer cooking/travel; human metabolism/commuting. Unknown actual activity blocks eligibility/completeness.

Route: Supplier-unloaded cartons -> manual unpacking/hand-trolley movement -> protected dry ambient holding -> cash/handwritten receipt -> on-site final-use acceptance; actual failure/residual routes remain

Reference: 1 Item(s) of Retail service for one finally accepted sealed nominal-500-g polypropylene pack of dry durum-semolina spaghetti.

class_definition: 可复用的实物与路线类别：仅硬粒粉与水的未煮干直条面，原封标称500克印刷PP消费者袋，实测真实装量/包装；非专门店人工常温现金手写票据及店内接受，不按厂家品牌限定。

method_applicability: 各实际厂家SKU需独立同质配置数据集和来源包背景；固定F增量与S/T承接、原包去重、毛物理台账、全受益驱动/寿命修订、源g/A/D/组件X至h一次转换和N唯一分母，无任意替代路线或默认换算。

parameter_strata: 允许不同厂家/品牌/SKU、批次与实际装量/PP油墨/纸箱胶带BOM及来源供应模型、门店配置/质量接受条件/供方背景分层；不把不同来源向量平均或复制某SKU UUID，型号变化本身不要求扩PCR。

evidence_limits: UN原件只证明相关237商品分类，Paone两页历史单例只证明干直条面与500g PP/纸箱规格存在；JRC与GHG只供一般上下游与分配原则，不提供真实门店、当前规格、完整LCI/包范围或量值限值。

examples_only: Paone/FORMIA item210220、2022-01-20 Rev00及照片保留为可追溯历史案例；其尺寸、营养、水分、货架期、烹煮、法律和物流数字未转为PCR默认值，更不能把品牌或案例的上游身份推广所有厂家。

incompatible_routes: 其他配方/蛋/强化/馅酱、非PP或其他装量格式、散/鲜/冷藏/冷冻/已煮面、专门店/电商/配送、动力搬运/机械暖通除湿熏蒸/电子收银、开包重包加工及消费烹煮不在此方法，真实发生须独立具名双语方法扩展。

boundary: 本人亲读UN62129及237原始HTML、Paone2022两页原PDF并核hash/receipt，确认真实类别为原封标称500克印刷PP袋、粗粒粉与水干直条面及人工常温非专门店路线。其他厂家SKU满足同一类别可用自己的数据；不是以品牌、商号或唯一货号为门。澄清profile allowed_use是每数据集同质而非PCR专属SKU。原gate、质量接受/撤销、S/F/T/O及F增量背景保留，其他食品/成分/包装/动力渠道仍排除，narrower适用。

quantities: 逐22卡及10计算核原始总量→一次归属→最终N，实测m_i/BOM不得用标称0.5kg替代，物理gross台账不等N，失败/开库存/撤销与纯价格调整分开。直接补原生g、A/D和组件X至final h的一次转换及已最终q互斥模式；不重复寿命/供应/归一化。补K/J_reentry暂存/重新放行及原来源更正，区别污水J，真实发运返回需独立卡且不能抹已发生负担。共享全受益、闲置/空驶、寿命历史更正和完整液池各项保留，未知不为零。

cards: 本人逐卡读完整对象/状态/角色/方向/type/属性单位/描述/协议：5运营投入、4产品输出、7完整对象寿命包和6实际残余载体共22。七包各为一个完整对象，可用经审完整模型证明自有资产，不假造合同或机械拆维修；未知包范围阻止完成并要求具名缺组件。未开包/实际散面/空PP和纸箱附胶带互斥，污水为技术圈完整混合物而非环境水；完整笔末端不再并入纸箱或重复墨组分。

identity: 本人直接读2026-11-24官方交流电和自来水JSON及artifact-sha256 receipt，重新算准确hash、核state100/Product flow、官方双语名、参考属性和unitgroup链及meanValue；MJ/kWh3.6、kg、Count Item(s)=1原件均核。保留2已有UUID，未变或删除绑定；交流电仅使用点未特指供方电压，自来水为技术圈进口。20实际对象行仍未绑定且逐对象状态、供应范围、原始直读和实测完成条件明确，不把属性定义当具体商品或科学验证。

bilingual: 本人完整对读两语identity/FU、22卡全文和amount、4协议全方法与raw字段、10计算及inputs、3质量、4校验、分配/来源和profile。品牌类别/同质实例、only-if/排除、接受撤销、完整包/运营去重、液池组成/stock及新原生模式/重入规则实质对应。12限定逐项配对；全部machineID、UUID、方向、type、属性单位和source/protocol引用同序一致。中文稳定字段/官方名保留不混称外部翻译或科学批准。

collection: 亲核四个真实过程协议均给位置/gate、频次期间、原始字段、计量校准、样本/不确定性、库存事件和全受益对账；cp_goods逐批m_i/BOM/原ID/验收事件与控制称量，operations整配方/纸和笔实际台账，assets完整范围/全部寿命修订，residue完整载体/液池/运输接收。直接把来源原生量及互斥mode加入每协议、K/J_reentry加入goods/residue；实际金额/供应方/UUID可待采，分母归属去重和未知阻止法已固定，不能后续任选。

projection: 本人独立扫描两种源文件全部表行，空行不重置所属表，77行每语全部双向对应parser；650项完整格/卡/引用比较每语，22卡全文描述已在输出而非虚报缺失。正常双sync四文件稳定，finite pass113/0skip和16警告保留；整个structured与正常投影完全一致。实际官方buildCompleteGuidance完整业务值及真实public输出成功一致。重要class/FU/gate/exclusion、native和reentry义务实际位于支持规则中，非只在不导出的identity/FU表或section2引用。

governance: 仅原PCR四文件、本人62129证据及正常per-PCR事务/允许材料登记变更，无Git/新ID/共享mapping、ADR、索引或catalog修改，无生命周期提升。保留candidate/authored_methodology及zh aligned。本人读原ADR，仍存Different SKU排除和历史1绑定统计，交主agent串行更新当前类别、22/2/20身份及准确final hash/source派生绑定；旧接受决策保留历史。当前仅接受可执行候选类别方法，实际20身份/现场量/完整包和科学发布仍不成立；全库validate由主agent最终统一跑。

Canonical English SHA256: `db667a78d74638b6b9b77c99c5f2accba6fd1e5fd1726414e281abd031ebbf05`. Underlying author/reviewer and source evidence is not included in this branch. Brand/model names are examples or actual traceability fields, not class membership. Unknown field quantities and unbound identities retain executable per-instance completion conditions.

Candidate/authored_methodology and zh-CN aligned are retained. Mapping acceptance and checks are not scientific, external translation, actual site/quantity qualification or publication approval.

## PR #40 current delivery binding

At 2026-11-30T08:51:09.967Z, the PR controller carries the reviewed class method onto the existing PR branch. Chinese reader labels retain the PR localization; all sixteen parsed business sections, normative unit contents and bindings are proved equivalent to the reviewed source modulo translated labels and regenerated source coordinates. Structured content is generated by the PR branch Builder, twice stably. Manifest classification metadata now identifies the actual accepted decision.

- `manifest.yaml`: `d871483c3f17749b1c946a01be7980dbf5db00d28598b4680f0625e77ec888ff`.
- `pcr.en-US.md`: `db667a78d74638b6b9b77c99c5f2accba6fd1e5fd1726414e281abd031ebbf05`.
- `pcr.zh-CN.md`: `6571c5134bae04c521a9c45ec8ddd4c75e423ac613af63f17ead1f1d2947850e`.
- `structured.yaml`: `0d47dc1bb5cdde33bfb9a36093af115065c0aaa00261bc706259f7408aa0371a`.

Finite measurement checks: 113 performed, zero skipped. Candidate/authored_methodology and Chinese aligned are retained. The original review covered the downloadable source snapshot linked in the batch report; this integration is not a new scientific or translation approval.
