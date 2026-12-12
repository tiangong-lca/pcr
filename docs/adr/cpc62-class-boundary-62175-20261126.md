---
title: "CPC 62175: reusable product-class boundary repair"
docType: decision
scope: repo
status: accepted
authoritative: true
owner: tiangong-lca-pcr
language: en
lastReviewedAt: "2026-11-30"
---

# CPC3.0 62175: reusable class

At 2026-11-27T05:03:05.244Z, main accepts the retained original ID `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.non-specialized-store-retail-trade-services-of-perfumery-articles-cosmetic-articles-and-56ec67e2` as a narrower reusable class under the user's requirement. This supersedes the prior commercial-product eligibility decision at [the retained prior ADR](cpc-62-62175-20261029.md); prior source and mapping bytes remain in the round evidence. The classification leaf is not claimed fully covered.

One independent author /root/cpc62175_scope_author completed this PCR; NEW reviewer /root/cpc62175_scope_reviewer performed one full eight-area/product-class review and directly repaired findings. Main checked source/report hashes, actual official identity evidence, deterministic projection/measurement and public readback, and did not conduct another full semantic review. All writers reused the existing shared ROOT under the user's explicit override; no author worktree, Git commit or Linux Harness author seal is claimed.

Product class: Incremental receiving, shelf custody and attended electronic checkout for individually original-paper-wrapped solid unscented vegetable-oil sodium toilet-soap bars, made by hot saponification followed by drying, milling and compression. One bar is one original sale unit; each dataset fixes one actual manufacturer/formulation/route/bar-size/wrapper configuration and lot stratum in a physical non-specialized mixed-assortment store.

Exclusions: Cold-process cured or melt-and-pour bars, animal-fat bars, potassium/liquid soaps, synthetic-detergent or mixed soap/syndet bars, added-perfume/essential-oil bars, medicated/biocidal products, abrasive/exfoliating inclusions, bare/refill bars, cartons/film/multipacks, perfumes, aerosols, testers, decanting, opened/damaged goods, customer use, online fulfilment, home delivery and specialist-only channels. No coverage of all goods3532; changed states require explicit extension and retain their incurred burdens.

Route: Store receiving gate -> ambient original-wrapped shelf stock -> attended electronic checkout -> physical customer handover -> confirmed final acceptance, with original-event return and rejection tracking.

Reference: 1 Item(s) of Original-paper-wrapped unscented milled vegetable soap bar incremental in-store retail service.

class_definition: 真实跨制造商子类为热皂化后干燥、研磨及压制的植物油钠基无添加香料固体盥洗皂，单条保留原印刷纸包，在实际混合品类非专营实体店进行收货、常温保管及有人电子收银交付；不是单个OBBA05或整CPC3532。

method_applicability: 另一厂家/型号只要独立满足相同材料、原包装状态、制造路线及实体经营门槛，即使用同一计数服务、原始表计/称重、S/F/T/O货物源责任、原生A/D/X/g全受益归属和最终一次/Q方法；其自身实证和供应向量不得由案例替代。

parameter_strata: 采集前按实际厂家/产品/配方、植物油/甘油/水和无香助剂、热工艺/干燥/研磨/压制设置、实际皂质量尺寸、纸种/涂层/印刷/胶及BOM/批次版本分别冻结同质层。不同层分别有原源V和同状态干湿基测量，不能混入同一SKU或复制案例量。

evidence_limits: UN原件证明统计位置；原厂商品及制造说明只证明一个实际植物油无香纸包皂及热皂化干燥研磨压制工艺案例，不证明另一OEM已符合、实际成品比例/全纸包BOM、现场量或LCI。GHG实际PDF65/印刷63只支持避免分配/物理关系优先及一致性，精确方法为PCR要求。

examples_only: Dr. Bronner Baby Unscented Pure-Castile、OBBA05、UPC及标称5oz/140g仅为实际可追溯案例，制造说明中的至少三次研磨及商品纸回收含量亦只属案例；没有固定厂牌、规格、配方比例、纸包皮重、量值或案例UUID作为其他厂家准入默认。

incompatible_routes: 排除冷制熟化/融化浇注、动物脂、钾/液体皂、合成或皂/合成表活混合块、加香/精油、药用杀生物及磨料皂；裸皂/补充装、纸盒/薄膜/多件装、开封/破损/湿损、试用重包、香水气雾剂、网售配送及专营渠道不等价。变化状态保留已发生负担并须真实原子方法扩展。

boundary: 本人完整实读双语及UN62175/3532、原厂商品和工艺原件：保留单条原纸包、无添加香料、植物油钠基盥洗皂、热皂化→干燥→研磨→压制、实际非专营实体门店的真实可复用子类；各厂家以自己的配方/路线/尺寸/纸包及批次独立分层。最终参考仍为1项原皂ID最终有效验收服务，不是商品质量、交易笔数或洗涤功能。本人将顾客使用、店内洗涤、香水气雾剂及网上履约等排除在scope_gate明确支持，未扩大整叶。

quantities: 本人逐卡实核E_core/N_F/H_customer/H_supplier/W_dispatch原分子、最终Q及S/F/T/O，数量账与待运废物kg账独立；source A/D/X/g→全部h及K=J+O、具名库存/剩余资产容量结转、不冲回已发生源和最终一次/Q保持。本人补定同状态湿皂/纸包质量、水分专属性检测及干湿组分转换一次的范围；补定电子设备含闲置常备闭店空置全寿命、维护事件后全部受益寿命及对应运输，未知量/水基准/原分母不作零。

cards: 本人逐6卡实核checkout/stock、输入输出Product/Waste、完整原皂/纸包状态、属性单位、数量式、采集协议及完整描述。保留1项泛使用点交流电、实际F整源输入、服务输出、2项非表征真实保管卫星及真实完整处理Waste；未混合不同源为集合卡，完整接收载体不机械再拆重复处理。新增配套仍需逐实际对象原子卡及同过程单对象协议，cp_support只作support登记。

identity: 本人逐原response及精确artifact-sha256 receipt/hash实读历史公开state100 AC、Count、Mass、NCV和运输属性/单位组；保留AC455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca及正式双语名、Product使用点状态、NCV/MJ和kWh3.6。无环境介质排放绑定、无实时状态或实际供应绩效声明。原及冻结作者仅1项流UUID保留，5项继续未绑定并各有真实对象/接收/完整处理或服务身份完成条件。

bilingual: 本人完整逐卡逐规则语义对照材料路线、状态/gate、肯定否定和仅当条件、数量/单位/分母、K/J/O结转、原字段及公式输入。新增含水换算和维护全寿命方法已双语对齐；检测同时包含分析检测与试用，stock_balance的人读输出标签中残留英文改为中文。官方名称和稳定ID/枚举/变量保持；19项限定信息一一对应、4协议原字段及4计算完整Inputs有本人最终源hash语义记录。

collection: 本人核对逐事件收货/验收/撤销与实退、直接表计、整载体实称、全期闭店失败覆盖、校准/责任/签署对账和未知阻断。cp_stock补全同批水专属性SOP及基质验证、取样调湿、干湿基准、独立皂/纸包质量与供应向量水阶段；cp_support补全预约可用h、独立维护事件/宿主/V_m及事件后全受益驱动量和拆件。自营实测与真实采购套餐分清，原始证据不足不得默认无活动或零量。

projection: 本人对双语所有原始表格逐行跨空行独立枚举后，比对实际parsePcrMarkdownToStructured的ID/顺序及完整字段，六张卡完整正文/全部字段同步；700项完整单元证据是辅证，不替代本人阅读。正常双sync四文件稳定，finite33 performed/0 skipped/complete。实际官方readPcrDistributionSnapshot/buildCompleteGuidance及真实public guidance exit0，全部业务字段、卡描述、身份/readiness相等，重要普通义务已进入支持规范规则。

governance: 本人仅修该PCR四文件及本reviewers/62175证据，保留作者报告和冻结四文件；无新ID/worktree、Git、共享mapping/ADR/index/catalog改写或全库validate。原candidate/authored_methodology及zh-CN aligned保持，atomic/localized依据逐卡实读而不构成科学/发布/独立翻译批准。现类别为UN62175下真实更窄盥洗皂子类；历史ADR固定OBBA05边界/参考和源hash须由主任务按本最终报告机械串行绑定，完整全库验证由主任务所有。

Canonical English SHA256: `1fbc4a7f39af25c7f7af00e7bef7ef88eae47fe98c2057085e90c94ce1ec325a`. Underlying author/reviewer and source evidence is not included in this branch. Brand/model names are examples or actual traceability fields, not class membership. Unknown field quantities and unbound identities retain executable per-instance completion conditions.

Candidate/authored_methodology and zh-CN aligned are retained. Mapping acceptance and checks are not scientific, external translation, actual site/quantity qualification or publication approval.

## PR #40 current delivery binding

At 2026-11-30T08:51:09.967Z, the PR controller carries the reviewed class method onto the existing PR branch. Chinese reader labels retain the PR localization; all sixteen parsed business sections, normative unit contents and bindings are proved equivalent to the reviewed source modulo translated labels and regenerated source coordinates. Structured content is generated by the PR branch Builder, twice stably. Manifest classification metadata now identifies the actual accepted decision.

- `manifest.yaml`: `072597ee381918cb1a0d4af00e856a00ac80f1866abfb8a9b639623754a57076`.
- `pcr.en-US.md`: `1fbc4a7f39af25c7f7af00e7bef7ef88eae47fe98c2057085e90c94ce1ec325a`.
- `pcr.zh-CN.md`: `6d474b8b702f944cf78b00f0a139da451df5937a350e12a5a93b887fdc67ff6a`.
- `structured.yaml`: `b7ed4f6a17e158cdf8e703f472384d30fc9e7a85d37b1b2d65dcf1a72e08dba5`.

Finite measurement checks: 33 performed, zero skipped. Candidate/authored_methodology and Chinese aligned are retained. The original review covered the downloadable source snapshot linked in the batch report; this integration is not a new scientific or translation approval.
