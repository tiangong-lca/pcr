---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-leather-goods-and-travel-accessories
status: candidate
content_maturity: authored_methodology
language: zh-CN
sync_with: pcr.en-US.md
---

# 行李箱专门实体店完整全新铝壳轮式登机箱零售


## 1. 范围与适用性

本候选方法覆盖铝壳、实际内衬/隔板、提把、轮及锁配置的完整全新原装登机行李箱，实体行李箱专门零售，适用受支持的scope_set及class_scope规则。品牌/型号、外观、实际尺寸/容量、五金/附件及地区BOM为g字段，不设RIMOWA/银色/92653004门槛。登机名称仅为供应产品描述，不是通用航司批准。原壳/框/锁/提手/轮/内衬/隔板/紧固/附件/包装归一个套件，部件责任分歧须按现有方法分拆来源，不默认纯铝或标称尺寸货运。保留实际签署型号匹配手动验收及有界演示；永久展示为独立资产且不随后展示转售。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-leather-goods-and-travel-accessories |
| classification_refs | CPC3.0:62256; narrower |
| covered_products | 铝壳、实际内衬/隔板、提把、轮及锁配置的完整全新原装登机行李箱，实体行李箱专门零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 其他壳材料/结构；原皮/毛皮/皮革；网购/提货/批发；个性化/修理/翻新/租赁/旧品/展示再售/顾客出行 |
| representative_product | RIMOWA Original Cabin银色，SKU92653004；须有完整实际地区批次/物料表；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 从供应商收货→非破坏整套检查→实体货架选择/手动演示→现场收款/电子收据→顾客带走/最终有效验收 |
| market_state | 新完整原装套件；开闭包装及保管/验收状态分别跟踪 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 一套铝壳轮式登机箱完整配置的专营门店合格零售服务 |
| 数量要求 | 一套原件最终有效零售验收 |
| 性能要求 | 同一型号/颜色/批次完整核实配置；实际整套手动功能/内容物验收有记录 |
| 使用寿命或周期 | 一个预先声明完整收货至去向核算池，含迟到退货修正 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一套铝壳轮式登机箱完整配置的专营门店合格零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际门店和实体零售路线; 配置g内实际制造商/型号/SKU及外观; 供应商地区修订版及批次; 完整行李箱与配件物料表; 原包装配置; 原套件序列号历史; 验收/功能标准及有效状态; 核算池及截止期和迟到退货版本; 当前S/F/T/O责任图谱; 场所完整合同/源阶段; 实际本地资产及来源排除; 实际废物接收方/状态/完成证据; configuration_scope实际类别参数；配置g/BOM/来源版本 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| service_count | retail_service | 物品数量 | Item(s) | 参考1 Item(s)；全部最终卡按参考流使用Q及固定原生原始总量。计原始完整套件验收，不计皮革kg或目录容积。 |
| energy_conversion | local_ac | 净热值, 低位热值 | MJ | 实测kWh*3.6=MJ一次；local_power固定计量及归属。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 零售商实际收到完整原装供应商发货套件；保留发货W及入场I来源以承担F责任 |
| starting_condition_role | foreground_gate |
| product_classification_scope | CPC62256/292组内更窄行李箱子集 |
| recursive_input_rule | 不递归输入零售服务；failed_set和failed_inbound为必需原始W/I输入，非排除的附属记录 |
| upstream_dataset_requirement | 每个实际来源具有独立原生B/D及状态/责任范围；成功S背景仅属于独立GOODS |
| disclosure | 候选；实际供应商/数量/未绑定身份待采；不完整条件绝不视为零 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_set | goods | 准入实体行李箱专门店内现场选购付款、电子收据及顾客带走的完整全新原装铝壳轮式登机箱，含实际内衬/隔板、实际提把及锁。品牌/型号/颜色/尺寸/地区依分别g证据变化，不设银色92653004或排他门店门槛。核验实际供应型号/版本/批次、完整组分及原包装/附件、真实门店/库存/零售交易、签署型号匹配手工验收标准及整套身份；厂家/门店案例不证明实际库存/LCI。其他壳结构、网购/提货/批发、原皮/毛皮/皮革、个性化/修理/清洁翻新、租赁/旧品/展示再售及顾客出行均排除。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | un-cpc62256; rimowa-92653004; lvmh-madison |
| class_scope | all inventory rows | 可复用类别：铝壳、实际内衬/隔板、提把、轮及锁配置的完整全新原装登机行李箱，实体行李箱专门零售。品牌/型号、外观、实际尺寸/容量、五金/附件及地区BOM为g字段，不设RIMOWA/银色/92653004门槛。登机名称仅为供应产品描述，不是通用航司批准。原壳/框/锁/提手/轮/内衬/隔板/紧固/附件/包装归一个套件，部件责任分歧须按现有方法分拆来源，不默认纯铝或标称尺寸货运。保留实际签署型号匹配手动验收及有界演示；永久展示为独立资产且不随后展示转售。 采集前按厂家/场址/地区/型号/版本/批次、实际箱壳合金及实际表面/制造路线、实际内衬/隔板和实际网布/五金/提手/轮/锁组分BOM、实际尺寸及独立实测整对象质量、原附件/包装及签署授权手动验收规范固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc62256; rimowa-92653004; lvmh-madison; ghg-product-2011 |
| configuration_scope | all inventory rows | 将铝壳表面处理、衬里/隔板材料及提把/轮/锁结构作为实际配置g，不作为品牌/型号/案例门槛。保留的材料/结构及零售路线边界定义可复用类别，外观或原包装数量本身不改变服务输出。准入前逐g记录实际标签/批次、完整部件及包装BOM、实际原生数量/状态、来源阶段范围及独立原来源分母。实际制造/工艺/成分差异必须保留在本配置自己的W/I与废物/来源身份中，不借用案例向量、不假定存在缺失部件、不因名称相似沿用UUID。以证据记录可选部件确实不存在；现有部件特定字段仅在该部件存在时适用，存在性未知则不完整。参考输出保持一份最终有效完整原件服务，不按部件或包装数增加。库存、失败、退回、分配和实际载体处理全过程保留各g和各来源，含失败/零Q层；仅将兼容原始交换总量相加后除以匹配总Q一次。实际新增且现有命名卡未表示的物料、排放或路线事件，须先完成具体中英文原子扩展才可完整。本候选范围扩展不构成科学批准或实际供应方/场址证据。 |  |
| complete_configuration | goods | 历史RIMOWA92653004证据案例标识含轮/提手的Cabin21.7x15.8x9.1inch，并列示塑料提手/轮及聚酯/网布隔板，这些仅描述该案例。每个实际准入型号均凭自身供应批次原件核实铝壳、实际内衬/隔板、实际提把、实际轮组、锁及全部实际组分材料。案例尺寸、轮系商标、颜色及附件表不作类别门槛、实测运输容量或楼面分配量。要求供应商提供地区/修订版/批次物料表，并在收货时拍照、清点全部箱壳/框架/锁/提手/轮/衬里/隔板/紧固件及实际配件和原包装。网页材料名称不等于整件的纯材料质量。不得推定旧92553004赠送行李牌/贴纸仍包含在内。固定同一原装配置；配件或包装物料表不同须另建核算池。只有全部部件具有相同原始责任时才保留整套来源向量；部件责任不同，须在完整性成立前取得实际独立供应商部件向量及具名卡，并从整套向量中一次性移除这些部件。 | rimowa-92653004 |
| gate_and_states | goods | 服务边界从初始入场运输后的零售商实际从供应商收货开始，到整套最终有效验收或失败/转移去向确定为止。原始序列号/set_ID贯穿开包、手动检查、事先申请且有明确范围的顾客演示、退回及再销售；开启不产生新制造。每批首次收货前，负责的供应商/制造商代表与零售商须签署具名验收规范，含spec_ID/版本/地区/批次/SKU/物料表、签发/生效时间及签署人。逐项依据事先登记的制造商授权手动程序及预期结果，比对每个具名锁的开启/闭锁/释放、伸缩拉杆伸出/缩回/锁定位置、存在时的实际提手动作、每个轮的滚动/转向、全部内容物/附件，以及对照已批准带日期视图检查完整内外观。每个功能均记录程序/结果/criterion_ID/操作者/时间及通过/失败/无法判定，不得看到实物后才制定阈值，也不得把公开产品页当作定量验收标准。适用规范或结果缺失/未知即不完整；只有完整匹配套件全部必需结果通过才合格。销售品不作破坏性测试或表面处理。状态未改变的普通可售货架库存仍属商品。专用跨请求/一般演示资产须有事前原始用途/reservation_ID，以及实际首次专用演示开始时间和观察证据；未预限定用途/期限的一般示范不能当作可无限延续的临时销售演示。在真实开始时点记录一次goods-to-asset class transfer_ID，关联同一原W/I、set_ID及asset_ID并以T保持持续责任；不得事后把未售库存重新贴演示标签，不同时计F，排除演示品随后转售。单个顾客的有界演示保留请求/用途/起终及完整历史，本身不改变库存分类。检查无结果/子尝试保留实际资源。 | rimowa-92653004 |
| source_ownership | goods; carriage; residual | 对每个原件j固定W_j=(1/D_Wj)*B_Wj，即供应商发货时完整套件制造/原包装向量，独立且为正的D_Wj以相同完整套件计数。I_j按实际同阶段活动及各自独立B_I/D_I恢复入场向量；只有证明W已包含的入场阶段才从独立I中排除，否则必须包含I。当前互斥S/F/T/O分别为有效成功、按实际责任/去向仍由RETAIL承担原W/I的确定失败，不以未证明的归责/因果说法豁免、具有持续明确责任人的转移、尚未确定/开放责任。RETAIL仅一次性包含sum_F(W_j+I_j)；S制造/入场不属于该服务，仅可在另行声明的GOODS系统中加一次。T将原始来源责任交给接收方；O保持未解决且不完整。实物隔离/已开启退货不自动成为F或废物；仍有效S的消费者回收须另行声明用途。丢失、报废原件及外部保留的未验收商品需要实际验收/去向/责任证据，不得把失败历史转移给新的成功批次。 | ghg-product-2011 |
| pool_and_cutoff | goods | 预先声明门店/配置/截止期核算池h，保留全部开业/关闭/空闲/失败/零销售期间。Q_h为最终有效验收的不同原始set_ID数量，不是交易次数或累计实物移动。仅财务退款不撤销有效验收；无移动的验收撤销改变Q和原S/F/T/O，但不产生实物退回。相同原件重复销售至多贡献一次当前有效服务。迟到退货按带日期的差额版本替换原Q、来源责任及全部分子/去向记录，不再次计入新池。Q<=0时保留全部原始资源且不可归一化，不删除或设为零；每项必需限定信息均为强制元数据。 | ghg-product-2011 |
| facility_scope | premises | 场所卡是一个以实际预留内部水平楼面m2*h计量的专营店受调节空间可用服务，包含建筑结构/围护/固定地面及饰面/固定照明/HVAC设备制造安装、全部实际供热/制冷/燃料/制冷剂/公用工程来源、维修及末端载体处理。这是前瞻性的完整合同要求，不声称已取得实际供应商合同。必须具有签署的完整源阶段/物料表覆盖、每项实际原生活动及独立B/D、组成能源/燃料/化学组分/属性/单位/介质和来源向量、实际维修设备及末端材料状态。缺少来源或供应商边界则不完整。只有验证相同服务期的生命周期分配及完整组成覆盖后，才可直接采用完整m2*h供应商背景。自行阶段组装时，每个真实资本对象k（建筑、固定照明/饰面、HVAC）具有count1/型号/物料表，V_k=sum_stage(actual_activity_ks*B_ks/D_ks)，制造/安装/维修/入场/末端各用自身原生参考，排除另计期间运行。固定e_kp为每个原始服务期p内实测完整服务水平楼面并集m2*h，覆盖全部受益方/空置/关闭/失败预留且无重叠；预期L_k为相同几何/时间口径的全寿命服务m2*h，不得短于累计实测暴露。期间p原始资本贡献为f_kp*V_k，f_kp=e_kp/L_k，不可把整栋count1的V_k除短期m2*h全额计入。物料表/寿命变化须以f_new*V_new替换每一历史服务期贡献，capital_delta=capital_new_f*capital_new_V-capital_old_f*capital_old_V，保留原服务D/图谱及最终Q版本；capital_old/new_f为新旧e_kp除各自相同单位预期L_k（仅实际退役用最终E），不是余量捷径；不重启制造。实际退役时E_k=sum_all_history(e_kp)，f_final=e_kp/E_k，先替换全部历史服务贡献，再按各原期受益方归属一次。无法解释寿命余量保持不完整，不归末期。期间运行来源按自身实际匹配原生B/D恢复。自行阶段组装时，全部资本对象维修/修理及相关运输/末端事件均进入V_k，按固定全历史寿命方法处理，不能任选计入本期维修或再次列期间来源。资本相加前固定一套证据约束、不重叠物料表/阶段划分：已验证完整建筑/设备/固定装置包保持一个V_k，不再计其所含HVAC/照明/饰面对象；否则实际结构/围护来源明确排除另具名真实设备/固定装置来源对象。供应商不同不证明不重叠，包含关系未知阻断完整性。仅这些期间特定资本贡献与不重叠实际期间运行进入B_JOB；精确FINAL_OWNER贡献保留原范围，仅跳过已证明层。排除下述已精确识别的可移动货架/柜台/POS/CPE/摄像机/NVR及其不重叠运行、地面清洁和卫生访问。不得推定无设备/零制冷剂，不用目录面积、营业时刻或租金作分母。 | ghg-product-2011 |
| provider_stage_conservation | 所有清单行 | 每个供应商/服务/资产来源须保留source_ID/版本/事件/阶段/范围/原生单位/实际活动、独立且为正的供应商参考D，以及各交换单位的原始向量B。逐阶段恢复V=actual_activity*B/D；或有精确范围/责任人/核算池/版本/已施加层证明时，保留实际已归属原始向量x；已归属数量不能是仅省略比例的完整来源数量。将源阶段划为尚未归属JOB及精确FINAL_OWNER范围，守恒B_all=B_JOB+sum_all_h(B_exact_h)。仅JOB接受一次剩余原生活动/受益方比例；精确数量不再接受已施加比例。比较实际来源/事件/时间/物料表/阶段，而不是供应商名称。只有本地卡确实计入对应阶段时才排除精确本地阶段，保留供应商远端资本和用电。先按运输/处理/资产方法形成作业来源，再汇总，不能对已最终归属资源再乘作业比例。 | ghg-product-2011 |
| completion_gate | 所有清单行 | 实际数量、型号、供应商和接收方待前景采集，不是默认值。每张实际存在的具名卡都须有身份、匹配单位、完整供应商/原始范围和证据；完整证明不存在时只省略相应条件卡及未定义的共享比例；未知即不完整。路线变化、缺失组成物或不兼容状态，必须在数据集完整性成立前增加具有固定原生方法并完成双语同步的具名原子扩展，不能用无界选择器。外部已归一化z必须按原来源/版本/分母恢复B=D*z，守恒后仅将兼容、不重叠原始交换分子加到原始核心分子（含F及电力）上，最后除共同Q一次。不得原始量与归一化量相加或第二次计入F。 | ghg-product-2011 |
| ledger_views | 所有清单行 | 单过程协议是相同source_ID/event_ID/record_ID/version台账的只读视图。原始摄像、几何、库存和设备测量只采一次，在资产/用电/数字视图中按精确ID引用；视图不重复来源、原始实物设备时间线、责任份额或Q归一化。供应商员工工作资源及实际消耗预留阶段归对应行政/检查/清洁/卫生来源。员工/顾客通勤、饮食及个人生理代谢明确属于RETAIL之外的个人系统，须披露而非计为零。 | ghg-product-2011 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| goods | 整套收货、检查及最终验收 | required | 纳入实际阶段；各条件不存在须完整证明，未知保持不完整 | 整套收货、检查及最终验收 | Q最终有效原套件 |
| premises | 受调节专营场所可用 | required | 纳入实际阶段；各条件不存在须完整证明，未知保持不完整 | 受调节专营场所可用 | Q最终有效原套件 |
| onsite_assets | 可移动零售设备及陈列生命周期/运行 | required | 纳入实际阶段；各条件不存在须完整证明，未知保持不完整 | 可移动零售设备及陈列生命周期/运行 | Q最终有效原套件 |
| digital | 网络、交易及监控支持 | required | 纳入实际阶段；各条件不存在须完整证明，未知保持不完整 | 网络、交易及监控支持 | Q最终有效原套件 |
| support | 行政、检查、卫生及提袋支持 | required | 纳入实际阶段；各条件不存在须完整证明，未知保持不完整 | 行政、检查、卫生及提袋支持 | Q最终有效原套件 |
| carriage | 独立零售商委托公路运输 | required | 纳入实际阶段；各条件不存在须完整证明，未知保持不完整 | 独立零售商委托公路运输 | Q最终有效原套件 |
| residual | 原包装、报废套件及提袋载体发送和处理 | required | 纳入实际阶段；各条件不存在须完整证明，未知保持不完整 | 原包装、报废套件及提袋载体发送和处理 | Q最终有效原套件 |

### 过程：整套收货、检查及最终验收 (`goods`)

#### 输入

##### 产品流

###### 完整原装铝壳轮式登机箱套件，失败服务来源当量 (`failed_set`)

仅当前确定F责任的原件承接完整原W向量；实际组成及原包装仍按来源保留。执行source_ownership。

- 选定流: 完整原装铝壳轮式登机箱套件，失败服务来源当量
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_F_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_goods`
- 来源: `rimowa-92653004`

###### 一个原装盒装行李箱套件从供应商发货至零售商的完整入场服务 (`failed_inbound`)

一个独立识别的完整原始入场交付范围先按各实际模式/搬运阶段自身原生B/D恢复，再选F；不能用商品计数除tkm。W已含阶段仅排除一次。

- 选定流: 一个原装盒装行李箱套件从供应商发货至零售商的完整入场服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_F_I_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_goods`
- 来源: `ghg-product-2011`

#### 输出

##### 产品流

###### 一套铝壳轮式登机箱完整配置的专营门店合格零售服务 (`retail_service`)

最终有效整套零售验收，不是行李箱制造或支付尝试。

- 选定流: 一套铝壳轮式登机箱完整配置的专营门店合格零售服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: `fixed_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `method_formula`
- 采集协议: `cp_goods`
- 来源: `un-cpc62256`; `rimowa-92653004`; `lvmh-madison`

### 过程：受调节专营场所可用 (`premises`)

#### 输入

##### 产品流

###### 完整受调节专营零售场所可用服务 (`premises_service`)

实际完整楼面服务范围由facility_scope固定，须有实际原生m2*h和完整组成源阶段。不声称已取得供应商或实测现场数量。

- 选定流: 完整受调节专营零售场所可用服务
- 流属性/单位: 面积时间 / m2*h
- 数量规则: P_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_premises`
- 来源: `ghg-product-2011`

### 过程：可移动零售设备及陈列生命周期/运行 (`onsite_assets`)

#### 输入

##### 产品流

###### 完整可移动行李箱陈列架生命周期 (`rack_asset`)

每个实际货架含完整架体/层板/紧固件/饰面，排除建筑和行李箱演示资产。执行asset_lifetime，常规运行另计。

- 选定流: 完整可移动行李箱陈列架生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_rack_asset_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

###### 完整有人值守收款柜台生命周期 (`counter_asset`)

完整柜台家具/饰面/走线结构，排除POS/路由器及场所固定饰面。执行asset_lifetime，常规运行另计。

- 选定流: 完整有人值守收款柜台生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_counter_asset_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

###### 完整集成收款支付终端生命周期 (`pos_asset`)

实际集成终端/显示器/扫描器/电源适配器配置，本电子收据路线不含纸打印机。执行asset_lifetime，常规运行另计。

- 选定流: 完整集成收款支付终端生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_pos_asset_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

###### 完整零售网络CPE路由器生命周期 (`cpe_asset`)

一个实际路由器及适配器、实际所含天线/外壳，排除远端网络供应商资产。执行asset_lifetime，常规运行另计。

- 选定流: 完整零售网络CPE路由器生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_cpe_asset_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

###### 完整监控摄像机生命周期 (`camera_asset`)

一个实际摄像机/镜头/外壳/适配器配置，排除另具名NVR和远端存储。执行asset_lifetime，常规运行另计。

- 选定流: 完整监控摄像机生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_camera_asset_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

###### 完整监控网络录像机生命周期 (`nvr_asset`)

一个实际NVR，含真实内置存储盘/控制器/适配器/完整物料表，排除摄像机、路由器及远端保存。执行asset_lifetime，常规运行另计。

- 选定流: 完整监控网络录像机生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_nvr_asset_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

###### 完整铝壳轮式登机箱专用演示箱生命周期 (`demo_asset`)

专用演示仅在gate_and_states规定的事前用途/真实开始类别转移时开始；未改变状态普通货架库存仍为商品。资产T保留同一原W/I，不重复F，排除演示品随后出售。执行asset_lifetime，local_ac运行另列。

- 选定流: 完整铝壳轮式登机箱专用演示箱生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_demo_asset_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

###### 电力，交流电 (`local_ac`)

使用点实际不重叠本地可移动收款/网络/安防来源用电，采集前电压/供应商未特指。执行local_power。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: E_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_power`
- 来源: `ghg-product-2011`

### 过程：网络、交易及监控支持 (`digital`)

#### 输入

##### 产品流

###### 零售端点互联网连接服务 (`network_service`)

实际连接h及全部受益方端点预留图谱，排除另计本地CPE/用电。

- 选定流: 零售端点互联网连接服务
- 流属性/单位: 时间 / h
- 数量规则: H_network_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_digital`
- 来源: `ghg-product-2011`

###### 支付授权尝试处理服务 (`payment_service`)

供应商实际原始成功/失败授权尝试，不是销售数；本地/远端范围不重叠。

- 选定流: 支付授权尝试处理服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: J_payment_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_digital`
- 来源: `ghg-product-2011`

###### 零售电子收据发送尝试服务 (`receipt_service`)

实际不同发送尝试含失败/重试ID，完整远端后台来源，不推定互联网已含。

- 选定流: 零售电子收据发送尝试服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: J_receipt_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_digital`
- 来源: `ghg-product-2011`

###### 原始监控帧生成服务 (`capture_service`)

实测不同frame_ID及原始摄像占地/时间，冻结用途/责任历史，不按后来销售归属。

- 选定流: 原始监控帧生成服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: J_capture_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_digital`
- 来源: `ghg-product-2011`

###### 监控摄像字节保存服务 (`storage_service`)

实际存储帧字节乘保存h，十进制GB不是GiB，保留完整远端存储资本/运行。

- 选定流: 监控摄像字节保存服务
- 流属性/单位: 数据时间 / GB*h
- 数量规则: H_storage_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_digital`
- 来源: `ghg-product-2011`

### 过程：行政、检查、卫生及提袋支持 (`support`)

#### 输入

##### 产品流

###### 原始零售行政任务服务 (`admin_service`)

一个原始预订/申请的实际记账/库存管理任务，含执行及已消耗预留资源；远端与本地阶段排除须有证明。

- 选定流: 原始零售行政任务服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: J_admin_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_support`
- 来源: `ghg-product-2011`

###### 原始整套外观及手动功能检查请求服务 (`inspection_service`)

一个原始请求以非破坏方式检查实际整套完整性、锁、提手运动及轮，子尝试/零结果保留资源。

- 选定流: 原始整套外观及手动功能检查请求服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: J_inspection_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_support`
- 来源: `ghg-product-2011`

###### 完整预订楼面表面清洁服务 (`cleaning_service`)

原始合同预留m2及完整实际作业来源，独立于实际worked_m2（全部真实作业遍次，含失败/重复）及accepted_cleaned_m2（另行签署验收结果），不含商品清洁。

- 选定流: 完整预订楼面表面清洁服务
- 流属性/单位: 面积 / m2
- 数量规则: M_cleaning_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_support`
- 来源: `ghg-product-2011`

###### 完整个人卫生设施入场至离场访问服务 (`sanitary_service`)

一个实际较短卫生设施访问occasioncount1，按cleaning_and_sanitary关联唯一固定、完整连续场所入场至下一次离场的在场分配窗口。原生访问与分配窗口不同，不提供任选班次模式。

- 选定流: 完整个人卫生设施入场至离场访问服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: J_sanitary_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_support`
- 来源: `ghg-product-2011`

###### 完整原装零售纸提袋 (`carry_bag`)

含实际提手/油墨/胶及供应商完整袋来源的真实整袋，仅首次使用或互斥使用前损失承担制造/入场。

- 选定流: 完整原装零售纸提袋
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_bag_owned_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_support`
- 来源: `ghg-product-2011`

### 过程：独立零售商委托公路运输 (`carriage`)

#### 输入

##### 产品流

###### 零售商委托收货后载货公路运输 (`road_loaded`)

仅限实际独立RETAIL公路源阶段，transport_modes固定原生活动、全部分配层和排除。

- 选定流: 零售商委托收货后载货公路运输
- 流属性/单位: 货物运输 / tkm
- 数量规则: T_loaded_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_carriage`
- 来源: `ghg-product-2011`

###### 零售商委托收货后空驶公路车辆行程 (`road_empty`)

仅限实际独立RETAIL公路源阶段，transport_modes固定原生活动、全部分配层和排除。

- 选定流: 零售商委托收货后空驶公路车辆行程
- 流属性/单位: 车辆距离 / vehiclekm
- 数量规则: T_empty_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_carriage`
- 来源: `ghg-product-2011`

###### 零售商委托收货后动力驻车占用 (`road_idle`)

仅限实际独立RETAIL公路源阶段，transport_modes固定原生活动、全部分配层和排除。

- 选定流: 零售商委托收货后动力驻车占用
- 流属性/单位: 车辆时间 / vehicleh
- 数量规则: T_idle_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_carriage`
- 来源: `ghg-product-2011`

### 过程：原包装、报废套件及提袋载体发送和处理 (`residual`)

#### 输入

##### 产品流

###### 丢弃的完整原装行李箱运输包装载体的完整处理服务 (`shipping_pack_treatment`)

仅实际完成处理的不同原始处理前接收kg使用匹配完整处理B/D，发送/收货/未完成资源另计。

- 选定流: 丢弃的完整原装行李箱运输包装载体的完整处理服务
- 流属性/单位: 质量 / kg
- 数量规则: U_shipping_pack_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residual`
- 来源: `ghg-product-2011`

###### 丢弃的完整原装行李箱运输包装载体的完整原始部分处理请求/预留服务 (`shipping_pack_partial`)

一个在首次申请/预留时独立签发、针对具名载体的原始处理请求；按job_count包含真实执行、已消耗非执行/空闲/失败阶段，各阶段用自身原生来源D及驱动量恢复。计数不是执行h或完整处理成功因子。按实际源阶段证据去重精确完整处理阶段及已含运输/资本。

- 选定流: 丢弃的完整原装行李箱运输包装载体的完整原始部分处理请求/预留服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: J_shipping_pack_partial_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residual`
- 来源: `ghg-product-2011`

###### 报废完整行李箱及保留配件载体的完整处理服务 (`condemned_set_treatment`)

仅实际完成处理的不同原始处理前接收kg使用匹配完整处理B/D，发送/收货/未完成资源另计。

- 选定流: 报废完整行李箱及保留配件载体的完整处理服务
- 流属性/单位: 质量 / kg
- 数量规则: U_condemned_set_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residual`
- 来源: `ghg-product-2011`

###### 报废完整行李箱及保留配件载体的完整原始部分处理请求/预留服务 (`condemned_set_partial`)

一个在首次申请/预留时独立签发、针对具名载体的原始处理请求；按job_count包含真实执行、已消耗非执行/空闲/失败阶段，各阶段用自身原生来源D及驱动量恢复。计数不是执行h或完整处理成功因子。按实际源阶段证据去重精确完整处理阶段及已含运输/资本。

- 选定流: 报废完整行李箱及保留配件载体的完整原始部分处理请求/预留服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: J_condemned_set_partial_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residual`
- 来源: `ghg-product-2011`

###### 丢弃的完整纸提袋载体的完整处理服务 (`carry_bag_treatment`)

仅实际完成处理的不同原始处理前接收kg使用匹配完整处理B/D，发送/收货/未完成资源另计。

- 选定流: 丢弃的完整纸提袋载体的完整处理服务
- 流属性/单位: 质量 / kg
- 数量规则: U_carry_bag_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residual`
- 来源: `ghg-product-2011`

###### 丢弃的完整纸提袋载体的完整原始部分处理请求/预留服务 (`carry_bag_partial`)

一个在首次申请/预留时独立签发、针对具名载体的原始处理请求；按job_count包含真实执行、已消耗非执行/空闲/失败阶段，各阶段用自身原生来源D及驱动量恢复。计数不是执行h或完整处理成功因子。按实际源阶段证据去重精确完整处理阶段及已含运输/资本。

- 选定流: 丢弃的完整纸提袋载体的完整原始部分处理请求/预留服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: J_carry_bag_partial_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residual`
- 来源: `ghg-product-2011`

#### 输出

##### 废物流

###### 丢弃的完整原装行李箱运输包装载体 (`shipping_pack_waste`)

零售商发运交接点实际完整同状态混合载体，保留原始全部内容及接收方签署接受证明；实测净kg，不替为纯材料或再扣库存。

- 选定流: 丢弃的完整原装行李箱运输包装载体
- 流属性/单位: 质量 / kg
- 数量规则: D_shipping_pack_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residual`
- 来源: `ghg-product-2011`

###### 报废完整行李箱及保留配件载体 (`condemned_set_waste`)

零售商发运交接点实际完整同状态混合载体，保留原始全部内容及接收方签署接受证明；实测净kg，不替为纯材料或再扣库存。

- 选定流: 报废完整行李箱及保留配件载体
- 流属性/单位: 质量 / kg
- 数量规则: D_condemned_set_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residual`
- 来源: `ghg-product-2011`

###### 丢弃的完整纸提袋载体 (`carry_bag_waste`)

零售商发运交接点实际完整同状态混合载体，保留原始全部内容及接收方签署接受证明；实测净kg，不替为纯材料或再扣库存。

- 选定流: 丢弃的完整纸提袋载体
- 流属性/单位: 质量 / kg
- 数量规则: D_carry_bag_h / Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residual`
- 来源: `ghg-product-2011`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| direct_and_geometry | premises | 优先直接计量细分。每个来源区间i预先固定全部受益方的不重叠实测内部水平楼面多边形及实际起止时间，包含预留空置空间/失败商品和关闭/空闲时间，不使用货架立面、目录占地或重叠面积。d_hi=sum(area_m2*seconds/3600)；场所q_h=q_direct_h+q_shared*d_hi/sum_all_h(d_hi)。来源原生D为独立实测完整原始m2*h，含直接归属方。存在共享来源时要求完整分配驱动量分母已知、有限且为正；仅直接来源/完整证明无共享来源时省略比例。保留几何顶点/空洞、并集核验、用途预留及时间覆盖，来源总量与全部份额对账。 | ghg-product-2011 |
| asset_lifetime | onsite_assets | 每个a为一个独立识别的实物对象，数量1且型号/物料表明确。V_a=sum_stage(actual_activity_as*B_as/D_as)；制造count1使用其独立计数D，安装/每次维修/入场/末端事件各用自身原生活动及D恢复；已证明完整生命周期包是互斥替代模式。V_a排除另在local_ac列示的常规运行电力。其他卡仅去重已有阶段证据证明计入V_a的相同资本/维修/末端来源阶段，不得抹去local_ac运行电量。货架/柜台/专用演示品e_ah是实际预留水平投影占地m2*h，使用不重叠实测平面多边形（货架层数不增加楼面面积）；设备e_ah为实物时间线h乘每个不重叠区间的固定全部受益方份额：POS用实际顺序执行秒或预留空闲终端秒；CPE用实测预留端点连接秒；摄像机用冻结的不重叠视场楼面面积时间摄像份额；NVR实际执行存储区间用实测摄像字节时间并保留原摄像责任份额；不重叠真实非处理/空闲/关闭区间用事前冻结的实际reserve_driver_h=sum_intersections(reserved_storage_capacity_bytes_h*actual_overlap_seconds)，all_reserve_driver=sum_all_h(reserve_driver_h)，在全部原始用途责任方间分配，含空置/失败预留，或使用有证明的实际直接区间归属。每个实物设备区间h只记一次并明确模式，不为空录像机虚构已存字节。正实物区间的完整预留驱动量未知/为零即不完整，不省略。各分母含该实物区间全部责任人和空置/失败预留；同时通道分割同一设备h，不能增加小时。实物秒仅除3600一次，不能将端点秒或字节加到小时。预期L_a使用相同单位，含全部受益方及空闲/关闭/失败期间，L不得短于累计实测暴露。f_ah=e_ah/L_a；卡A_h=sum_a(f_ah)，对应原始向量sum_a(f_ah*V_a)。运行中的物料表/寿命修正以f_new*V_new替换每一历史分子，delta=f_new*V_new-f_old*V_old，保留新旧原Q，不重新开始制造或强制份额和为1。实际退役时用E_a=sum_all_history(e_ah)、f_final=e_ah/E_a替换所有历史。份额和<=1；无法解释余量保持不完整，不能归给退役期销售。实际末端载体仅乘该寿命责任份额一次，不另乘制造份额。 | ghg-product-2011 |
| local_power | onsite_assets | 可移动货架/柜台/设备运行保留电表序列号、起终读数、复位/更换、时间覆盖和校准，区分实际执行/空闲/固定来源且同单位总量对账。优先直接计量。逐正共享来源固定因果驱动量：POS执行MJ用实测顺序交易秒；POS空闲/固定MJ用终端预留秒；CPE执行/空闲/固定MJ用实测预留端点连接秒；摄像机MJ用冻结不重叠视场面积时间用途份额；NVR实际执行存储MJ用实测摄像字节时间及冻结原摄像责任份额；其不重叠实际非处理/空闲/关闭MJ用冻结实测reserve_driver_h=sum_intersections(reserved_storage_capacity_bytes_h*actual_overlap_seconds)，all_reserve_driver=sum_all_h(reserve_driver_h)，在全部原始用途责任方中分配，含未用/失败预留，或使用已证明实际直接来源归属。即使无存储帧，正实际MJ缺已知正匹配驱动量仍不完整。保留全部空置/失败/未用/关闭预留，各来源使用自身完整、同单位、为正的分母，不混加不同驱动维度。q_h=q_direct_h+sum_i(q_shared_i*driver_h_i/all_driver_i)；各driver_unit_i依上述来源特定同单位驱动量，不是统一秒字段；kWh*3.6=MJ只换算一次。功率记录模式对mean_W*delta_seconds/1000000积分一次，不用目录功率乘名义寿命。只有证明父表确实包含子表时才扣子表；独立不重叠场所电表不能重复扣除。 | ghg-product-2011 |
| job_count | digital; support; residual | 计数身份独立于执行时长。行政及整套检查的原生count1始于实际原始申请/资源预留二者较早时，保留原task_ID/request_ID及不可变首次用途证据；子执行/重试不是新请求。部分处理的原生count1是针对具名载体状态范围独立签发的原始处理请求/reservation_ID，含中止/零执行请求。支付原生count1为每个不同实际供应商授权attempt_ID；收据原生count1为每个不同实际供应商发送attempt_ID。实际观察到新的供应商重试attempt在其parent request_ID下计一次；同一供应商attempt的重复处理/状态编辑是子阶段，不增加尝试。每个原始count1须有直接责任证明，或资源发生前的原始用途行图：每个line_ID对应一项具名完整原件任务或一项明确其他受益方任务，按reserved_line_count_h/all_reserved_line_count把该一个count分配一次至全部原始行。真实共享请求/尝试的完整行分母未知/为零即不完整，实际零执行不把其计数置0。卡q_count_h=sum_direct_count1+sum_shared_original_count1(original_count_share_h)。资源数量优先按实际源阶段细分。逐具名physical_source_ID，actual_execution_h=sum_disjoint(exec_end-exec_start)/3600，actual_nonprocessing_source_h=sum_disjoint(nonproc_end-nonproc_start)/3600，使用经校准实际时钟、互斥模式、完整区间覆盖及实际消耗/提供资源证明；不因预订或零执行推断不存在。并发逻辑来源通道仅分割同一实物设备h，不增加原生设备h；不同物理员工席位具有独立source_ID时间线及匹配原生参考。然后：执行阶段V_exec_all=actual_execution_h*B_exec/D_exec_h，独立正D_exec_h为相同执行小时；分出实际精确/直接x后，行政/检查/数字来源处理仅对未归属余量按该阶段独立观察的因果顺序来源占用秒分配；实际载体处理在每个剩余层按waste_gate_and_treatment匹配kg*s来源/载体/原责任方法，不使用此一般秒分支。运输、完整处理及资本来源先遵循自身固定物理方法形成不重叠原始来源向量，不再做一次作业分配。非执行资源阶段V_nonproc_all=actual_nonprocessing_source_h*B_nonproc/D_nonproc_h，独立正D_nonproc_h为相同非执行来源小时；其余量按该实际非执行阶段内事先冻结的reserved_source_channels_h*actual_overlap_seconds在完整全部责任方预留间分配。通道指实际来源有独立证据的物理员工席位/设备容量通道，不是虚构任务或并发增加设备h；各来源层保留自身单位及容量闭合。仅预订而未实际消耗/提供资源不虚构向量。证据证明无执行/非执行阶段时仅省略相应比例；实际正阶段资源的匹配驱动量为零/未知即不完整。真实存在的计数原生资源阶段使用自身独立完整原始计数D及计数份额；不对执行/非执行/精确责任资源向量再乘原计数份额。即使q_count_h=0，正的精确最终责任x仍保留在原始完整性分子中，不计算0/0。汇总所有恢复、兼容、不重叠原始阶段分子后/Q一次，实际请求/尝试活动另保留。 | ghg-product-2011 |
| network_capture_storage | digital | 网络来源连接h独立实测并划为完整direct_connection_h_all及不重叠shared_connection_h；不能把完整区间乘责任比例后再加其直接部分。q_h=q_direct_h+shared_connection_h*(endpoint_reserved_seconds_h/all_endpoint_reserved_seconds)，q_direct_h为实际目标直接连接h，共享驱动量为冻结的全部受益方实测预留端点连接秒；含失败/未使用区间，不混合MB/任务。摄像原生D计数为实际不同frame_ID；q_h为直接帧加共享帧，共享权重采用摄像时冻结的不重叠实测视场受益方水平占地m2*暴露秒，覆盖全部实际/空预留。永久保留原始摄像图谱/版本，不因后来销售重分。按实际frame/D恢复原始摄像向量，仅有精确重叠证明时才排除本地摄像机/NVR/CPE资本/用电。存储将原始不同摄像字节按GB=bytes/10^9转换；q_h=sum_c(bytes_c/10^9*actual_retention_seconds_c/3600*capture_share_ch)。供应商存储D为相同GB*h；原始包总量先按实际摄像byte*time/sum_all_capture(byte*time)细分，再乘原始冻结摄像责任份额一次。直接最终归属存储数量仅跳过已施加层。摄像制造/处理不按未来存储重分，副本/删除帧按实际服务范围计量，不虚构零。 | ghg-product-2011 |
| cleaning_and_sanitary | support | 地面清洁原生活动是每个原始cleaning booking_ID预先约定的预留水平表面m2，独立于实际worked_m2（全部真实作业，含失败/重复遍次）和另记accepted_cleaned_m2（签署验收通过结果）。逐预订保留完整实际执行/失败/中止/已消耗预留资源向量及不重叠全部受益方预订面积图。q_h=direct_reserved_m2_h+shared_reserved_m2*booked_m2_h/sum_all(booked_m2)，零实际作业或零验收仍保留实际资源，不因仅预订虚构消耗。完整清洁合同涵盖实际批准配方/容器/抹布/工具/资本/入场供水/完整废液和废物/能源/运输/处理，含来源物料库存/首次使用及实际湿载体边界；仅精确源阶段证明时排除场所电/水/资产重叠。排除商品清洁及卫生访问。卫生原生count1为一个实际个人卫生设施入场至离场occasion_ID。其分配窗口与角色无关，固定为该个人从实际premises_entry至下一次实际premises_exit的完整连续在场attendance_ID；不是较短的卫生访问，也不允许建模者任选班次/窗口。午间外出后再进入产生新的连续在场窗口。资源发生前冻结原始完整全部用途预留/责任图，记录覆盖整个实测在场窗口的不重叠实际时间单元，含未用/失败/空闲预留用途。每个关联卫生occasion1按attendance_purpose_seconds_h/all_attendance_seconds归属一次；all_attendance_seconds=实测premises_exit-premises_entry，sum_all_h(attendance_purpose_seconds_h)=all_attendance_seconds且无重叠/缺口。卫生occasion时间须位于唯一attendance_ID内；多次卫生访问仍是不同count1来源，使用同一固定在场图。保留原用途ID及后续实际修正/版本证据，不为负担事后改用途。各occasion按自身原生D恢复完整实际卫生来源一次（水/皂/纸/设施/废水/处理/电力），精确责任阶段遵守provider_stage_conservation。窗口/用途/来源证明缺失即不完整，不计为零或任选访问/班次。 | ghg-product-2011 |
| packing_first_use | support | 每个原始纸提袋来源s为包含提手/油墨/胶的真实完整纸袋，供应商同质型号/物料表、原始数量n_s、原生完整袋D_s明确，制造V_W=(n_s/D_s)*B_s并有独立入场V_I。固定实际不同bag_ID，将首次交给受益方或首次使用前整袋丢失/丢弃作为互斥来源责任事件，q_h仅计一次这些原件。共享使用前库存损失按预先固定同单位reserved bag-count_h/sum_all_reserved_bag_count；仅直接来源不计算比例。首次交付准入要求一个实际bag_ID恰好关联一个原始完整set_ID（只含该套原配件/包装），并具有原始请求/purpose_ID、交付事件/时间、内容物计数/照片及无其他SKU/责任人物品的证明。因此first_handover仅将整袋归属一次至该原件池；多SKU/共享袋不在本准入路线内，除非已有另行审查的固定共享袋扩展，不得每个SKU各计整袋或事后按主要商品任选。重复使用/返回的既已归属袋不重复制造/入场。物理守恒为累计最终外移加当前互斥未用/已用/暂存状态及确认缺失，带符号余量observed_accounted-original_count；来源责任独立于库存，后续损坏不再重复分配。供应商原包装及顾客原包装与该新增提袋分开。 | ghg-product-2011 |
| transport_modes | carriage; goods; residual; support; onsite_assets; premises | 展开运输前给实际阶段标注责任ORIGINAL_I/ASSET_SOURCE/JOB_SOURCE/PACKING_SOURCE/SANITARY_SOURCE/已包含TREATMENT_SOURCE/独立RETAIL；前六类先按其一次性责任方法组成原始来源向量，仅真实未包含的收货后零售商委托公路阶段使用carriage卡。载货的来源/托运/事件/用途责任层均使用d=实测payload_t*实际载货km，kg/1000=t一次。本公路来源原生载荷边界包含实际商品、原厂/发运运输包装及随载可重复使用载具，排除车辆/乘员/燃料，供应商原生B/D必须具有相同载荷边界。货物秤gross_kg包括上述载荷及外部称重支承；tare_kg仅为独立实测、不随货运输的外部称重容器/支承，因此net_kg=gross_kg-tare_kg。不得从货运批毛重扣车辆皮重。已证明为净载荷的记录采用互斥NET模式，直接用实际net_kg，不再扣皮重；车辆皮重仅用于容量准入证据。记录称重边界/模式/holder_ID/包装与载具纳入/校准及来源记录证明。空驶d=出发前冻结的因果行程预留约束容量*实测空驶km；动力驻车d=同一原始预留约束容量*实测静止秒/3600。约束容量在质量受限时是实际允许载荷kg，在体积受限时是实测可用货舱m3，须有车辆技术限值/皮重/货舱顶点空洞及完整出发前预留证据；依据独立证明的约束选择，不能用行李箱目录容积。每一剩余层均选择该模式相同的不重叠全部受益方d；目标活动=sum_source(actual_source_native_activity*product_remaining(d_child/sum_siblings(d)))。精确已归属范围从实际已归属数量开始，仅跳过已证明层。载货原生tkm、空驶vehiclekm、动力驻车vehicleh各用自身正供应商D/B；空驶不能用零tkm。含实际失败/返回/未用预留阶段；正来源的驱动量分母为零/未知即不完整，不假定行程或同址零转移。实际其他运输模式须有匹配具名扩展后才完整。 | ghg-product-2011 |
| waste_gate_and_treatment | residual | 三种载体分别是(a)实际混合丢弃的原套件运输包装，具有完整实测组成/物料表及接收方签署接受证明；(b)报废完整行李箱及实际保留配件，排除已分离包装；以及(c)实际丢弃完整零售纸提袋载体，含实际提手/油墨/胶。提袋使用前丢弃不同于确认缺失或保留未用库存，已归属袋随后丢弃不产生新W/I。不得替为纯铝/纯皮质量。保留各carrier_ID/份额/状态/原set来源；实际分选或不兼容组成须有匹配具名卡后才完整。废物输出D_h是零售商发运交接点经校准毛重减皮重的实测发送kg，不再扣期末库存或返回。另采独立接收方处理前R、实际完成全部处理的不同原始处理前份额U、累计发送/实物退回/部分处理状态、暂存及确认缺失。拒收/仅收货/部分处理不接受完整处理因子。完整处理q_h=sum_unique_completed(original_preintake_kg assigned h)，保留精确原图谱，供应商D仅含匹配已完成U。共享完整处理来源每个剩余来源/载体/责任层均用已完成原始U kg。实际执行的共享载体处理源阶段每个剩余层均用独立观察、不重叠的实际kg*停留秒积分，以经校准起终及事件边界份额毛重/皮重/时间样本、合格频率/覆盖/缺口为依据；对具有来源谱系的每个份额，residence_kg_s=sum_intervals((net_kg_i+net_kg_i1)/2*(time_i1-time_i))，net_kg=gross-tare；仅当独立基质/响应/频率验证证明区间插值在声明不确定性内充分时才允许梯形积分。实测真实进入/离开及每次拆分/状态/事件边界，保留全部缺口，不外推收货质量或闭合量。正来源未合格覆盖即不完整。实际执行h仅为内部阶段原生活动/D，不是最终请求计数卡数量或成功因子。不能用收货kg替代停留。精确已最终归属来源仅跳过已证明层。保留失败处理及全部运输，不重复目标比例。暂存闭合observed_closing-predicted_closing，其中predicted=opening+generation+physical_returns-dispatch-sample_exit-confirmed_missing+independently_measured_state_change；实测带符号余量保持不完整，不作为排放或虚构废物外运。未知去向不给替代信用。 *_partial卡原生单位是一个完整原始部分处理请求/预留，不是执行h；job_count/job_amount独立于执行固定计数责任。实际执行h资源使用自身D_exec_h/B_exec，其共享载体处理余量在每个剩余层用上述实测kg*s驱动量，先移除精确/直接份额。实际消耗非执行处理来源h另有D_nonproc_h/B_nonproc，并按全部原用途预留中冻结、实际预留处理来源通道数量*重叠秒分配，即使执行h=0也保留；来源通道的技术/物理定义及全部责任方闭合是必需条件。不因仅预订虚构向量。完整处理供应商若含相同卸货/搬运/处理阶段，须精确划分阶段并仅从一个向量去重，重叠未知即不完整。完整处理失败尝试的真实未完成阶段资源保留在此，不给完整U因子。全部实物运输/资本阶段先依transport_modes/asset_lifetime形成精确来源责任一次，不再乘请求/停留份额。 每张*_partial计数须有真实独立签发的原始request_ID、签署的单一载体类别范围/原生参考及原用途行。同一个实际多载体类别请求不是三个独立请求，不得在三卡各贡献count1；除非已有另行审查、来源守恒的联合请求方法，否则不在本独立范围请求路线内。内部复制ID、子行或三张发票不能证明三个真实原生请求。每个来源/事件/阶段/版本只有一个明确resource_owner_mode（PARTIAL_REQUEST或FULL_U或其他已证实不重叠来源责任）。实际随后完成处理须替换旧阶段责任/向量记录及每个原池差额，不把完整U资源追加在旧部分阶段旁。保留原始请求计数/历史作活动核验，但其现已专属完整U的资源不再展开；只有证明完整U边界外的实际请求登记或已消耗预留阶段才保留于本请求。重叠或替换覆盖未知即不完整。 | ghg-product-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | goods | failed_set; failed_inbound; retail_service | 原始前景台账 | ledger_ID; record_ID; pool_ID; configuration_ID; branch_ID; set_ID; serial; supplier_lot; actual_model_finish; shell_alloy_surface_route; actual_constituent_construction_BOM; actual_external_dimensions; measured_whole_object_kg; mass_dimension_calibration; supplier_BOM; packing_BOM; accessory_count; regional_revision; receipt_ID; event_ID; event_class; timestamp; opening; receipts; internal_in; internal_out; customer_out; customer_returns; supplier_returns; observed_closing; condemnation; confirmed_missing; acceptance_ID; acceptance_valid; acceptance_revocation; financial_only; external_custodian; fate; S; F; T; O; Q; N_F_h; N_F_I_h; B_Wj; D_Wj; I_stage_ID; actual_activity_I; B_I; D_I; contained_stage_ID; source_ID; version; original_owner; applied_layers; inspection_request_ID; child_attempt_ID; no_movement_edit; clock_calibration; spec_ID; spec_version; spec_region; spec_lot; spec_SKU; spec_BOM; spec_issue_time; spec_effective_time; spec_signers; authorized_procedure_ID; criterion_ID; expected_result; actual_result; lock_ID; telescope_position_ID; grab_handle_result; wheel_ID; appearance_view_ID; accessory_result; operator_ID; result_time; result_status; demo_original_purpose_ID; demo_reservation_ID; bounded_demo_request_ID; demo_start; demo_end; first_dedicated_demo_start; observer_evidence; class_transfer_ID; class_out_demo; class_in_demo; asset_ID; class_population; goods_count_residual; condemnation_population_proof; goods_present_before_transition; held_waste_transfer_ID; missing_population_proof; direct_demo_acquisition_ID | 零售商从供应商收货时，凭供应批次原件冻结实际型号/外观及箱壳合金/阳极氧化/制造/组分BOM，用校准长度工具/秤独立实测完整原件外部尺寸及整对象质量，保留精确包装边界。识别完整原SKU/物料表/序列号，将每项具名锁/提手/轮/外观/配件结果与事先签署地区/批次验收规范及授权手动程序比较，保留全部criterion/来源/版本/签署/时间/操作者/结果。观察每次实物移动及独立验收/责任状态。专用演示前冻结原用途/预留并观察首次真实专用开始，再记录一次成对商品至资产类别转移及同一W/I的T谱系；未改变状态库存不是演示。goods_amount、gate_and_states及no_double_count固定人口、计数和一次Q，规范/结果/责任未知保持不完整。 goods_amount; source_ownership; pool_and_cutoff；保留原始总量后按参考流归一化 | Item(s)；时间戳；各向量交换单位；各入场原生单位 | 每次实物/状态/来源事件及截止期 | 全部收货至去向历史，含迟到退货及零销售期间 | 实际供应商/门店/顾客/退供应商边界 | 每参考流 | 带日期收货/批次/物料表照片；签署验收/接收方/来源范围；时钟核验 |
| cp_premises | premises | premises_service | 原始前景台账 | ledger_ID; record_ID; source_ID; version; stage_ID; original_owner; applied_layers; contract_ID; complete_BOM; plant_fuel_species; utility_sources; maint_event; terminal_state; B_stage; D_stage; native_unit; actual_activity; B_JOB; B_exact_h; q_direct_h; q_shared; polygon_vertices; floor_voids; area_m2; interval_start; interval_end; seconds; all_beneficiary_reservations; d_hi; all_d; native_D_m2h; P_h; geometry_calibration; clock_calibration; gaps; capital_mode; lifecycle_service_period_proof; capital_ID; capital_count1; capital_model; capital_BOM; actual_activity_ks; B_ks; D_ks; V_k; served_floor_union; served_polygon_vertices; served_floor_voids; e_kp; L_k; E_k; f_kp; all_capital_history; capital_retirement_ID; capital_old_V; capital_new_V; capital_old_f; capital_new_f; original_service_D; original_service_owner_map; original_final_Q; capital_period_contribution; capital_stage_overlap | 逐实际完整场所来源采集签署的组成阶段覆盖及全部实际B/D活动基准，含设备/燃料/制冷剂/维修/末端，不仅发票总额。测量内部水平楼面多边形/空洞，并记录不重叠预留时间/全部责任人，含空置/关闭资源；实测时间并核对并集和独立来源m2*h。合同组成未知保持不完整。 自行组装资本采完整对象来源V_k、实测期间e_kp及同单位全历史预期L/最终E、每期新旧向量、服务D/图谱/Q和精确阶段排除；仅以f_kp*V_k进入各服务期再做外层责任归属，不把整栋count1除短期m2h全额计入。 premises_amount; direct_and_geometry; provider_stage_conservation；按参考流 | m2；s；h；m2*h；各来源原生单位及交换单位 | 每次源阶段/几何变化及不重叠预留区间 | 整池，含关闭/空闲及合同历史 | 实际服务场所及全部供应商阶段 | 每参考流 | 签署完整阶段合同；实测平面/时钟/校准；全部责任方闭合 |
| cp_assets | onsite_assets | rack_asset; counter_asset; pos_asset; cpe_asset; camera_asset; nvr_asset; demo_asset | 原始前景台账 | ledger_ID; record_ID; asset_ID; model; object_count1; complete_BOM; source_ID; version; stage_ID; actual_activity_as; B_as; D_as; native_unit; contained_stage_ID; original_owner; applied_layers; footprint_vertices; footprint_voids; area_m2; interval_start; interval_end; seconds; active_occupancy_seconds; reserved_idle_seconds; endpoint_reserved_seconds_h; all_endpoint_reserved_seconds; FOV_area_m2; exposure_seconds; capture_share_ch; frame_ID; capture_ID; packet_ID; stored_bytes; actual_retention_seconds_c; all_capture_byte_time; all_beneficiary_intervals; e_ah; L_a; E_a; f_old; f_new; V_old; V_new; original_Q; all_history; retirement_ID; terminal_carrier; A_rack_asset_h; A_counter_asset_h; A_pos_asset_h; A_cpe_asset_h; A_camera_asset_h; A_nvr_asset_h; A_demo_asset_h; clock_calibration; geometry_calibration; gaps; device_interval_mode; storage_capacity_bytes; reserved_storage_capacity_bytes_h; all_reserved_storage_capacity_bytes; actual_overlap_seconds; reserve_driver_h; all_reserve_driver; physical_device_interval_h; demo_original_purpose_ID; demo_reservation_ID; first_dedicated_demo_start; class_transfer_ID; set_ID | 以完整物料表及各阶段原生供应商参考识别并清点每个完整实物资产1；分别保留实际安装/维修/运输/末端事件。测量货架/柜台水平占地，记录全部责任方不重叠设备时间线/预留，用经校准时钟且不重复并发小时。保留预期同单位寿命证据、每一历史分配/版本/Q和实际最终退役暴露。演示来源采用原箱W/I，不重复F。 NVR区分不重叠实际执行存储与非处理/空闲/关闭区间：只有执行用实测字节时间，空置/非处理资源用原始实际预留字节容量时间图或已证明直接区间范围，不虚构已存字节。全部设备时间线/来源数量及匹配带类型驱动量单位核对一次。 仅在事前用途对应的真实类别转移后，实测专用演示品水平预留占地；原set和转移ID保留同一W/I来源。 asset_amount; asset_lifetime；先替换原历史再按参考流归一化 | Item(s)实物对象；m2；s；h；m2*h；bytes；GB*h；m2*s；端点连接s；预留容量byte*s；各阶段原生单位及交换单位 | 每次取得/事件/预留/修正及最终退役 | 完整原对象寿命及每个受益方历史 | 实际货架/柜台/POS/CPE/摄像机/NVR/演示对象及供应商阶段 | 每参考流 | 序列号/物料表收据；精确原生D范围；实测几何/时间；寿命/退役证明 |
| cp_power | onsite_assets | local_ac | 原始前景台账 | ledger_ID; record_ID; meter_ID; register_initial; register_final; meter_reset; meter_replacement; timestamp_start; timestamp_end; parent_boundary; included_submeter_ID; q_direct_h; q_shared_i; active_MJ; idle_MJ; fixed_MJ; sequential_device_seconds; reserved_device_seconds; endpoint_reserved_seconds_h; all_endpoint_reserved_seconds; FOV_area_m2; exposure_seconds; capture_share_ch; stored_bytes; actual_retention_seconds_c; all_capture_byte_time; mean_W; delta_seconds; E_h; source_ID; stage_ID; owner; version; calibration; gaps; device_interval_mode; storage_capacity_bytes; reserved_storage_capacity_bytes_h; all_reserved_storage_capacity_bytes; actual_overlap_seconds; reserve_driver_h; all_reserve_driver; driver_unit_i; driver_h_i; all_driver_i | 在精确不重叠本地设备边界读取经校准实际电表起终读数及每次复位/更换。独立记录执行/空闲/固定来源细分及全部受益方实测顺序/预留设备秒。功率记录模式保留每区间实际平均W、秒、覆盖/缺口/时钟校准，不对时间乘积重复积分。扣除前验证父表/子表包含关系。 NVR区分不重叠实际执行存储与非处理/空闲/关闭区间：只有执行用实测字节时间，空置/非处理资源用原始实际预留字节容量时间图或已证明直接区间范围，不虚构已存字节。全部设备时间线/来源数量及匹配带类型驱动量单位核对一次。 power_amount; local_power；按参考流 | kWh；MJ；W；s；h；m2*s；byte*h；预留容量byte*s；实际来源特定driver_unit_i | 每个读数区间/复位/更换或合格记录区间 | 整池，含关闭/空闲/失败区间 | 仅不重叠本地可移动设备回路 | 每参考流 | 实际电表/记录器/校准/时钟文件及来源驱动量闭合 |
| cp_digital | digital | network_service; payment_service; receipt_service; capture_service; storage_service | 原始前景台账 | ledger_ID; record_ID; actual_assigned_quantity; source_ID; version; stage_ID; original_owner; applied_layers; B_JOB; B_exact_h; B_all; native_D; B_provider; actual_activity; task_ID; request_ID; attempt_ID; child_stage_ID; first_application; first_reservation; q_direct_h; cancellation; failure; no_result; clock_calibration; scope_overlap_ID; connection_interval_ID; actual_source_connection_h; direct_connection_h_all; shared_connection_h; endpoint_reserved_seconds_h; all_endpoint_reserved_seconds; H_network_h; J_payment_h; J_receipt_h; frame_ID; capture_timestamp; FOV_polygon; FOV_voids; FOV_area_m2; exposure_seconds; capture_share_ch; all_capture_owners; J_capture_h; capture_ID; stored_bytes; actual_retention_seconds_c; packet_ID; all_capture_byte_time; H_storage_h; replica_ID; erasure_timestamp; gaps; original_count_ID; original_count1; parent_request_ID; provider_attempt_ID; first_purpose_evidence; purpose_line_ID; line_set_ID; line_task_type; line_owner; reserved_line_count_h; all_reserved_line_count; original_count_share_h; q_count_direct_h; q_count_shared; q_count_h; count_native_D; count_B; actual_count_extent; count_source_presence; execution_stage_ID; actual_execution_h; D_exec_h; B_exec; exec_direct_vector_h; exec_unassigned_vector; exec_occupancy_seconds_h; all_exec_occupancy_seconds; nonprocessing_stage_ID; actual_nonprocessing_source_h; D_nonproc_h; B_nonproc; nonproc_direct_vector_h; nonproc_unassigned_vector; reserved_source_channels_h; actual_overlap_seconds; reserve_driver_h; all_reserve_driver; exact_final_owner_vector_h; source_stage_partition; source_channel_definition; source_channel_capacity; physical_source_h; all_owner_source_map; V_exec_all; V_nonproc_all; V_job_h; exec_driver_h; all_exec_driver; residence_kg_s; all_residence_kg_s; physical_source_ID; exec_start; exec_end; nonproc_start; nonproc_end; source_channel_ID; reservation_start; reservation_end; source_clock_calibration; stage_gaps; resource_presence_proof; actual_resource_record | 采集原供应商阶段原生B/D及实际连接/作业/帧/存储范围，独立列举全部责任人及原生参考。用经校准时钟分别记录实际执行及已消耗非执行预留，保留失败/中止尝试。摄像实测不重叠视场占地及时间暴露，再冻结原帧责任。保存实测文件/帧字节及进入/删除/副本时间，摄像与存储向量独立。精确本地排除须有相同来源/事件/阶段证据，不是供应商名称相同。 job_count将原始用途计数责任与实际执行/非执行原生源阶段分开；首次申请/预留时采签署原始用途行预留、每个新实际供应商attempt及parent、阶段时钟/占用、实际消耗非执行h/通道容量及冻结预留重叠、独立计数/执行/非执行D/B和精确最终责任x。零执行仍保留count1，不存在与缺证明分开。 这些非载体来源视图不适用residence_kg_s/all_residence_kg_s且不计算；job_amount在此用实际顺序占用秒。 job_amount; digital_amount; job_count; network_capture_storage；按参考流 | Item(s)原始任务/尝试/帧；s；h；m2；bytes；十进制GB*h；原生D单位；各向量交换单位；Item(s)原始用途行/来源通道；实际执行h；实际非执行来源h；通道*s | 每次原事件/预留/帧及保存区间/变化 | 整池及原始摄像和保存历史 | 实际本地端点及远端供应商，全部受益方范围 | 每参考流 | 原始请求/尝试/时钟/帧/字节记录；完整原生来源及全部责任图谱 |
| cp_support | support | admin_service; inspection_service; cleaning_service; sanitary_service; carry_bag | 原始前景台账 | ledger_ID; record_ID; actual_assigned_quantity; source_ID; version; stage_ID; original_owner; applied_layers; B_JOB; B_exact_h; B_all; native_D; B_provider; actual_activity; task_ID; request_ID; attempt_ID; child_stage_ID; first_application; first_reservation; q_direct_h; cancellation; failure; no_result; clock_calibration; scope_overlap_ID; J_admin_h; J_inspection_h; original_booking_ID; booked_m2_h; all_booked_m2; direct_reserved_m2_h; shared_reserved_m2; worked_m2; M_cleaning_h; cleaning_constituents; source_origin_stock; first_use_map; carrier_state; occasion_ID; person_ID; disjoint_purpose_cells; J_sanitary_h; bag_ID; bag_model; bag_BOM; n_s; D_s; B_s; V_I; first_handover; pre_use_loss; shared_pre_use_loss; direct_pre_use_loss; reserved_bag_count_h; all_reserved_bag_count; cumulative_exports; current_unused; current_used; current_held; confirmed_missing; signed_residual; N_bag_owned_h; N_owned_s_h; V_original_s; raw_bag_h; gaps; original_count_ID; original_count1; parent_request_ID; provider_attempt_ID; first_purpose_evidence; purpose_line_ID; line_set_ID; line_task_type; line_owner; reserved_line_count_h; all_reserved_line_count; original_count_share_h; q_count_direct_h; q_count_shared; q_count_h; count_native_D; count_B; actual_count_extent; count_source_presence; execution_stage_ID; actual_execution_h; D_exec_h; B_exec; exec_direct_vector_h; exec_unassigned_vector; exec_occupancy_seconds_h; all_exec_occupancy_seconds; nonprocessing_stage_ID; actual_nonprocessing_source_h; D_nonproc_h; B_nonproc; nonproc_direct_vector_h; nonproc_unassigned_vector; reserved_source_channels_h; actual_overlap_seconds; reserve_driver_h; all_reserve_driver; exact_final_owner_vector_h; source_stage_partition; source_channel_definition; source_channel_capacity; physical_source_h; all_owner_source_map; V_exec_all; V_nonproc_all; V_job_h; accepted_cleaned_m2; pass_ID; acceptance_result_ID; attendance_ID; premises_entry; premises_exit; attendance_purpose_seconds_h; all_attendance_seconds; attendance_cell_ID; attendance_original_purpose_ID; attendance_reservation_map; occasion_ingress; occasion_egress; occasion_attendance_link; bag_set_ID; bag_original_purpose_ID; bag_handover_event; bag_handover_time; bag_contents_count; bag_contents_photo; bag_exclusive_set_proof; other_SKU_absence_proof; exec_driver_h; all_exec_driver; residence_kg_s; all_residence_kg_s; physical_source_ID; exec_start; exec_end; nonproc_start; nonproc_end; source_channel_ID; reservation_start; reservation_end; source_clock_calibration; stage_gaps; resource_presence_proof; actual_resource_record | 逐实际行政/检查请求保留独立于成功的原生原始计数、实际直接/共享执行及已消耗预留源阶段和全部责任方时间。逐清洁预订实测水平预留面积和全部受益方预留图，并取得完整来源物料/容器/废液/处理范围，worked_m2记录实际物理作业，accepted_cleaned_m2另记签署验收结果。逐卫生入离场记录实际个人/窗口及预先冻结、不重叠全部用途时间单元。收货、首次交付/使用前损失及各互斥实物状态均清点完整袋ID/物料表，保留原始制造/入场范围。供应商常规计量工具纳入对应完整向量，研究独立工具须有明确用途证据。 job_count将原始用途计数责任与实际执行/非执行原生源阶段分开；首次申请/预留时采签署原始用途行预留、每个新实际供应商attempt及parent、阶段时钟/占用、实际消耗非执行h/通道容量及冻结预留重叠、独立计数/执行/非执行D/B和精确最终责任x。零执行仍保留count1，不存在与缺证明分开。 卫生分配始终采用与角色无关、从场所实际入场至下一次实际离场的完整连续在场窗口，关联每次较短实际卫生访问及冻结整窗全部用途互斥时间图。worked_m2为含失败/重复遍次的实际作业面积，accepted_cleaned_m2另记签署验收面积。每个首次使用袋须在交付时证明仅容纳一个原始完整set_ID；共享/多SKU首次使用不在本路线内。 这些非载体来源视图不适用residence_kg_s/all_residence_kg_s且不计算；job_amount在此用实际顺序占用秒。 job_amount; support_amount; packing_amount；按参考流 | Item(s)原始任务/访问/袋；s；h；预留m2；包含来源记录的kg/m3；原生D单位；各交换单位；Item(s)原始用途行/来源通道；实际执行h；实际非执行来源h；通道*s | 每次原请求/预订/访问/袋事件及源阶段变化 | 整池/失败/空闲/零完成及原物料来源历史 | 实际柜台/办公室/楼面/卫生/袋库存及实际供应商阶段 | 每参考流 | 签署原生完整范围；预订/时钟/面积/个人/袋记录；全阶段守恒 |
| cp_carriage | carriage | road_loaded; road_empty; road_idle | 原始前景台账 | ledger_ID; record_ID; source_ID; version; trip_ID; segment_ID; consignment_ID; event_ID; purpose_owner; original_owner; pool_ID; stage_ID; attribution_scope; actual_assigned_quantity; applied_layers; transport_mode; actual_source_native_activity; B_provider; D_provider; native_unit; gross_kg; tare_kg; net_kg; loaded_km; empty_km; stationary_seconds; allowable_payload_kg; vehicle_tare; cargo_vertices; cargo_voids; usable_m3; binding_constraint; frozen_capacity_reservations; d_child; all_sibling_d; d_loaded; d_empty; d_idle; T_loaded_h; T_empty_h; T_idle_h; calibration; clock; gaps; payload_basis; weighing_mode; weighing_boundary; holder_ID; external_holder_tare_kg; actual_payload_record; packing_included; carried_load_carrier_included; provider_payload_basis; scale_calibration | 每次实际公路阶段记录载货/空驶/动力驻车状态、里程表/GPS距离及时钟起终、经校准实际货物毛重/皮重/净重及车辆许可载荷/净货舱几何。出发前冻结因果完整预留，保留全部来源/托运/事件/用途图，含失败/未用预留。检查实际供应商来源单位/D/B及已归属范围，每个剩余层采用固定匹配模式驱动量，展开前先将已含阶段路由至其来源。 载荷称重为货物秤上的实际商品及原厂/发运包装和随载载具，仅扣实测不随货外部容器/支承皮重，不扣车辆皮重。已证明净量采用NET模式直接使用，不再扣除；供应商原生载荷基准须匹配。 transport_amount; transport_modes；按参考流 | kg；t；km；m3；s；h；tkm；vehiclekm；vehicleh；容量*km；容量*h；各向量交换单位 | 每次实际行程/状态/预留及源阶段修订 | 全部独立公路阶段，含失败/返回/空驶/驻车 | 来源至托运至事件至用途责任公路边界 | 每参考流 | 实际路线/技术几何/载荷/预留/时钟/供应商记录；全部层闭合 |
| cp_residual | residual | shipping_pack_waste; shipping_pack_treatment; shipping_pack_partial; condemned_set_waste; condemned_set_treatment; condemned_set_partial; carry_bag_waste; carry_bag_treatment; carry_bag_partial | 原始前景台账 | ledger_ID; record_ID; source_ID; version; stage_ID; carrier_ID; portion_ID; original_set_ID; bag_ID; actual_BOM; constituent_state; signed_receiver_acceptance; dispatch_event_ID; gross_kg; tare_kg; dispatch_kg; return_event_ID; physical_return_kg; receiver_intake_ID; independent_R_kg; original_preintake_ID; unique_completed_U_kg; completion_evidence; portion_start_gross; portion_start_tare; portion_end_gross; portion_end_tare; portion_start_time; portion_end_time; event_boundary_samples; portion_lineage; net_kg_i; net_kg_i1; time_i; time_i1; interpolation_qualification; response_validation; cadence; residence_kg_s; all_residence_kg_s; native_D; B_provider; actual_assigned_quantity; applied_layers; original_owner; all_completed_U_map; opening; generation; observed_closing; sample_exit; confirmed_missing; independently_measured_state_change; event_free_portion_ID; event_free_proof; state_start_gross; state_start_tare; state_end_gross; state_end_tare; state_start_time; state_end_time; signed_residual; D_shipping_pack_h; U_shipping_pack_h; D_condemned_set_h; U_condemned_set_h; D_carry_bag_h; U_carry_bag_h; calibration; clock; gaps; original_count_ID; original_count1; parent_request_ID; provider_attempt_ID; first_purpose_evidence; purpose_line_ID; line_set_ID; line_task_type; line_owner; reserved_line_count_h; all_reserved_line_count; original_count_share_h; q_count_direct_h; q_count_shared; q_count_h; count_native_D; count_B; actual_count_extent; count_source_presence; execution_stage_ID; actual_execution_h; D_exec_h; B_exec; exec_direct_vector_h; exec_unassigned_vector; exec_occupancy_seconds_h; all_exec_occupancy_seconds; nonprocessing_stage_ID; actual_nonprocessing_source_h; D_nonproc_h; B_nonproc; nonproc_direct_vector_h; nonproc_unassigned_vector; reserved_source_channels_h; actual_overlap_seconds; reserve_driver_h; all_reserve_driver; exact_final_owner_vector_h; source_stage_partition; source_channel_definition; source_channel_capacity; physical_source_h; all_owner_source_map; V_exec_all; V_nonproc_all; V_job_h; partial_request_ID; partial_original_purpose_ID; J_shipping_pack_partial_h; J_condemned_set_partial_h; J_carry_bag_partial_h; handling_source_channel_definition; handling_source_capacity; partial_full_treatment_stage_overlap; exec_driver_h; all_exec_driver; request_carrier_class; signed_request_scope; independent_request_proof; joint_parent_request_ID; resource_owner_mode; prior_stage_owner; replacement_stage_ID; prior_stage_vector; replacement_stage_vector; original_pool_delta; full_U_stage_exclusion; physical_source_ID; exec_start; exec_end; nonproc_start; nonproc_end; source_channel_ID; reservation_start; reservation_end; source_clock_calibration; stage_gaps; resource_presence_proof; actual_resource_record | 实际零售商发送边界使用经校准秤独立称量各定义完整载体毛重/皮重，拍摄全部内容并取得接收方同状态签署接受；直接发送净kg不按库存修正。接收方独立称量原始处理前接收量，跟踪实际完成不同份额及实际部分/失败处理时间。共享实际执行载体处理资源记录连续不重叠相同份额质量/时间区间及事件边界毛重/皮重样本、合格频率和缺口，不从接收质量推停留。独立称暂存库存；各无事件相同保留份额起终使用经校准秤/时钟测状态变化，不从库存闭合求解。研究计量保持明确独立用途，实际供应商常规仪器仍在来源向量内。 job_count将原始用途计数责任与实际执行/非执行原生源阶段分开；首次申请/预留时采签署原始用途行预留、每个新实际供应商attempt及parent、阶段时钟/占用、实际消耗非执行h/通道容量及冻结预留重叠、独立计数/执行/非执行D/B和精确最终责任x。零执行仍保留count1，不存在与缺证明分开。 waste_amount; waste_gate_and_treatment；按参考流 | Item(s)原始处理请求/载体/份额/事件；实际执行h；实际非执行来源h；来源通道数量；s；kg；kg*s；通道*s；各正原生D及向量交换单位 | 每次原始申请/首次预留/请求范围修订，以及每次实际发运/返回/接收/完成/执行或已消耗非执行区间/样本/状态起终/截止期 | 从产生至最终处理及修订的完整载体历史 | 实际零售商库存/发送及独立接收/处理边界 | 每参考流 | 实际净称量/校准/时钟；签署内容/接收方/完成证据；全部U及停留闭合 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| goods_amount | failed_set; failed_inbound; retail_service | Q=count_distinct(final_valid_set_ID)；N_F_h=count_distinct(current_F_set_ID)；N_F_I_h=count_distinct(current_F_original_inbound_ID not contained in W)；failed_set=N_F_h/Q且附带背景sum_F(W_j)/N_F_h、每个实际W_j恢复一次；failed_inbound=N_F_I_h/Q且附带背景sum_F(I_j)/N_F_I_h、每个实际I_j恢复一次。完整原始ID证明N_F_h=0时省略W_F/N_F，不计算0/0。完整源阶段证明N_F_I_h=0时省略I_F/N_F_I_h，不计算0/0；入场范围未知保持不完整。参考输出=1 Item(s)。 独立按no_double_count互斥人口转移计算GOODS人口goods_count_residual=observed_closing-(opening+receipts+internal_in+customer_returns-customer_out-supplier_returns-internal_out-condemnation-confirmed_missing-class_out_demo)；此计数核验不是验收Q或废物kg。 | Q; N_F_h; N_F_I_h; set_ID; acceptance_valid; F; B_Wj; D_Wj; actual_activity_I; B_I; D_I; contained_stage_ID; opening; receipts; internal_in; customer_returns; customer_out; supplier_returns; internal_out; condemnation; confirmed_missing; class_out_demo; observed_closing; class_population; class_transfer_ID; asset_ID | 失败W/I原始向量；独立goods_count_residual；最终服务1 | ghg-product-2011 |
| premises_amount | premises_service | P_h=q_direct_h+q_shared*d_hi/all_d；d_hi=sum(area_m2*seconds/3600)；V_original=sum_stage(actual_activity*B_stage/D_stage)；划分V_original=B_JOB+sum_all_h(B_exact_h)；raw_premises_h=(P_h/native_D_m2h)*B_JOB+B_exact_h。独立native_D_m2h为完整原始服务m2*h，不是目标驱动量之和。B_JOB仅含facility_scope已验证服务期f_kp*V_k资本贡献和不重叠实际期间运行，不把购入整栋V_k除短期D。完整背景模式须有相同期间生命周期覆盖证明。全部资本修正先替换各原历史，再按原服务归属一次。原始兼容总量最后除Q一次。仅直接来源省略共享比例。 | q_direct_h; q_shared; d_hi; all_d; area_m2; seconds; native_D_m2h; actual_activity; B_stage; D_stage; B_JOB; B_exact_h; Q; capital_mode; lifecycle_service_period_proof; capital_ID; actual_activity_ks; B_ks; D_ks; e_kp; L_k; E_k; V_k; all_capital_history; original_service_D; original_service_owner_map; original_final_Q; capital_period_contribution; capital_old_V; capital_new_V; capital_old_f; capital_new_f; capital_retirement_ID; served_floor_union; served_polygon_vertices; served_floor_voids | P_h及已归属原始场所向量 | ghg-product-2011 |
| asset_amount | rack_asset; counter_asset; pos_asset; cpe_asset; camera_asset; nvr_asset; demo_asset | 逐实物执行asset_lifetime：V_a=sum_stage(actual_activity_as*B_as/D_as)；f_ah=e_ah/L_a；A_row_h=sum_a_in_row(f_ah)；raw_row_h=sum_a_in_row(f_ah*V_a)；delta=f_new*V_new-f_old*V_old替换每个原历史原始分子/Q。NVR区间e_ah按asset_lifetime在实际存储用字节时间、真实非处理用预留容量字节时间/直接责任，空设备不计算0/0。仅实际退役令L=E_a=sum_all_history(e_ah)。 | asset_ID; actual_activity_as; B_as; D_as; area_m2; seconds; active_occupancy_seconds; reserved_idle_seconds; endpoint_reserved_seconds_h; all_endpoint_reserved_seconds; FOV_area_m2; exposure_seconds; capture_share_ch; stored_bytes; actual_retention_seconds_c; all_capture_byte_time; e_ah; L_a; E_a; f_old; f_new; V_old; V_new; original_Q; all_history; Q; device_interval_mode; reserved_storage_capacity_bytes_h; all_reserved_storage_capacity_bytes; actual_overlap_seconds; reserve_driver_h; all_reserve_driver; physical_device_interval_h | A_row_h；修正原始raw_row_h/Q | ghg-product-2011 |
| power_amount | local_ac | E_h=q_direct_h+sum_i(q_shared_i*driver_h_i/all_driver_i)。各driver_unit_i独立带类型：POS秒/CPE端点连接秒/摄像机m2*s/NVR实际存储摄像byte*h或NVR真实非处理预留容量byte*s；不能都叫秒或混加不同维度。local_power固定各不重叠来源模式及仅直接/实际不存在分支；正的空NVR MJ来源用实际预留容量时间或证明直接归属，不虚构已存字节。实际kWh*3.6=MJ；记录mean_W*delta_seconds/1000000每区间一次。原始已归属MJ最后/Q一次。 | q_direct_h; q_shared_i; sequential_device_seconds; reserved_device_seconds; endpoint_reserved_seconds_h; all_endpoint_reserved_seconds; FOV_area_m2; exposure_seconds; capture_share_ch; stored_bytes; actual_retention_seconds_c; all_capture_byte_time; mean_W; delta_seconds; register_initial; register_final; meter_reset; meter_replacement; Q; driver_unit_i; driver_h_i; all_driver_i; device_interval_mode; reserved_storage_capacity_bytes_h; all_reserved_storage_capacity_bytes; actual_overlap_seconds; reserve_driver_h; all_reserve_driver | E_h/Q MJ | ghg-product-2011 |
| job_amount | payment_service; receipt_service; admin_service; inspection_service; shipping_pack_partial; condemned_set_partial; carry_bag_partial | 逐原始count1使用直接责任或original_count_share_h=reserved_line_count_h/all_reserved_line_count；q_count_h=q_count_direct_h+sum_shared_original_count1(original_count_share_h)，独立于执行，count_native_D完整覆盖全部责任方原始计数。支付/收据original_count_ID为每个不同实际provider_attempt_ID；行政/检查/部分处理为原始request/reservation_ID，子阶段按job_count。仅真实匹配的计数原生阶段使用q_count_h*count_B/count_native_D。逐physical_source_ID，actual_execution_h=sum_disjoint(exec_end-exec_start)/3600，actual_nonprocessing_source_h=sum_disjoint(nonproc_end-nonproc_start)/3600，须有job_count规定的不重叠实际资源证明。V_exec_all=actual_execution_h*B_exec/D_exec_h；去除精确/直接x后，exec_target=exec_direct_vector_h+exec_unassigned_vector*exec_driver_h/all_exec_driver；V_exec_all=sum_all_h(exec_direct_vector_h)+exec_unassigned_vector。行政/检查/数字执行的exec_driver为实际顺序来源占用秒；部分载体处理按waste_gate_and_treatment在每个剩余层用独立实测相同份额residence_kg_s。V_nonproc_all=actual_nonprocessing_source_h*B_nonproc/D_nonproc_h；V_nonproc_all=sum_all_h(nonproc_direct_vector_h)+nonproc_unassigned_vector；nonproc_target=nonproc_direct_vector_h+nonproc_unassigned_vector*reserve_driver_h/all_reserve_driver，reserve_driver_h=sum(reserved_source_channels_h*actual_overlap_seconds)，范围为相同实际非执行阶段。阶段精确/直接向量为实际已归属x，不是仅省略比例的全向量；这些资源目标不再乘计数份额。exec_direct_vector_h及nonproc_direct_vector_h含各自实际最终责任/精确细分，已从未归属来源移除一次。exact_final_owner_vector_h只含已排除于count_B/V_exec_all/V_nonproc_all之外的其他不重叠源阶段范围，相同精确阶段不能在两个和内。载体执行将显示的单个exec_driver比例替为来源/载体/原责任范围链的product_remaining(residence_kg_s/all_residence_kg_s)，保留实际已归属起始范围及applied_layers证明；各剩余层均有完整、有限、正的同阶段kg*s驱动量。正共享非执行使用其原始剩余来源/责任链的完整预留通道时间图，不用停留或请求计数份额。V_job_h=sum_disjoint(count_native_target+exec_target+nonproc_target+exact_final_owner_vector_h)，q_count_h=0时仍保留正精确资源，只有证据证明不存在的阶段才省略0/0。按适用卡汇总q_count_h至J_payment_h/J_receipt_h/J_admin_h/J_inspection_h/J_shipping_pack_partial_h/J_condemned_set_partial_h/J_carry_bag_partial_h；原始V_job_h/Q另在completion_gate保留，仅/Q一次。 部分请求须有waste_gate_and_treatment规定的真实独立单载体类别请求证明；后续完成U的阶段责任替换仅修正原始资源向量一次，不复制请求或同时保留两套阶段来源。 | original_count_ID; original_count1; parent_request_ID; provider_attempt_ID; reserved_line_count_h; all_reserved_line_count; original_count_share_h; q_count_direct_h; count_native_D; count_B; actual_execution_h; B_exec; D_exec_h; exec_direct_vector_h; exec_unassigned_vector; exec_occupancy_seconds_h; all_exec_occupancy_seconds; exec_driver_h; all_exec_driver; actual_nonprocessing_source_h; B_nonproc; D_nonproc_h; nonproc_direct_vector_h; nonproc_unassigned_vector; reserved_source_channels_h; actual_overlap_seconds; reserve_driver_h; all_reserve_driver; exact_final_owner_vector_h; source_stage_partition; actual_assigned_quantity; applied_layers; Q; residence_kg_s; all_residence_kg_s; physical_source_ID; exec_start; exec_end; nonproc_start; nonproc_end; resource_presence_proof; actual_resource_record | 原始原生活动及原始向量/Q | ghg-product-2011 |
| digital_amount | network_service; capture_service; storage_service | 执行network_capture_storage：H_network_h=sum_intervals(q_direct_h+shared_connection_h*endpoint_reserved_seconds_h/all_endpoint_reserved_seconds)；J_capture_h=sum(actual distinct frames*original capture_share_ch)；H_storage_h=sum(stored_bytes/10^9*actual_retention_seconds_c/3600*capture_share_ch)。各自用独立匹配原生D和来源向量恢复，最后/Q一次。 | actual_source_connection_h; direct_connection_h_all; shared_connection_h; endpoint_reserved_seconds_h; all_endpoint_reserved_seconds; q_direct_h; frame_ID; FOV_area_m2; exposure_seconds; capture_share_ch; stored_bytes; actual_retention_seconds_c; all_capture_byte_time; native_D; B_provider; actual_assigned_quantity; applied_layers; Q | H_network_h/Q；J_capture_h/Q；H_storage_h/Q及不重叠原始向量 | ghg-product-2011 |
| support_amount | cleaning_service; sanitary_service | M_cleaning_h=direct_reserved_m2_h+shared_reserved_m2*booked_m2_h/all_booked_m2；J_sanitary_h=sum_actual_occasion(attendance_purpose_seconds_h/all_attendance_seconds)。固定在场窗口及精确访问/责任关系按cleaning_and_sanitary，all_attendance_seconds=实测premises_exit-premises_entry，完整互斥时间单元闭合该相同窗口。各来源按自身正native_D及provider_stage_conservation恢复实际阶段，不用成功作业因子；仅直接分支不计算未定义比例。worked_m2为含失败/重复遍次的实际物理作业，accepted_cleaned_m2为独立签署验收结果，两者都不是预留m2原生分母。原始数量/向量最后/Q一次。 | direct_reserved_m2_h; shared_reserved_m2; booked_m2_h; all_booked_m2; occasion_ID; native_D; B_JOB; B_exact_h; B_provider; actual_activity; Q; attendance_ID; premises_entry; premises_exit; attendance_purpose_seconds_h; all_attendance_seconds; attendance_cell_ID; occasion_attendance_link; worked_m2; accepted_cleaned_m2 | M_cleaning_h/Q；J_sanitary_h/Q及完整原始来源向量 | ghg-product-2011 |
| packing_amount | carry_bag | N_bag_owned_h=count_distinct(first_handover original bags_h)+count_distinct(direct pre_use_loss_h)+shared_pre_use_loss*reserved_bag_count_h/all_reserved_bag_count；这些原始集合不重叠。first_handover仅在packing_first_use独占一个套件提袋准入证明存在时贡献count1，不把多SKU袋完整计入各池。V_original=(n_s/D_s)*B_s+V_I；逐原始来源s，raw_bag_h=sum_s((N_owned_s_h/n_s)*V_original_s)，N_bag_owned_h=sum_s(N_owned_s_h)；N_owned_s_h计packing_first_use中不重叠一次性事件。保留独立实测实物状态闭合。重复使用/后来损坏不重复责任，最后/Q一次。 | bag_ID; N_owned_s_h; V_original_s; first_handover; pre_use_loss; shared_pre_use_loss; direct_pre_use_loss; reserved_bag_count_h; all_reserved_bag_count; n_s; D_s; B_s; V_I; cumulative_exports; current_unused; current_used; current_held; confirmed_missing; signed_residual; Q; bag_set_ID; bag_original_purpose_ID; bag_handover_event; bag_contents_count; bag_contents_photo; bag_exclusive_set_proof; other_SKU_absence_proof | N_bag_owned_h/Q及一次性原始袋W/I | ghg-product-2011 |
| transport_amount | road_loaded; road_empty; road_idle | 每个尚未施加分配层由transport_modes固定d_loaded=net_kg/1000*loaded_km；d_empty=frozen_capacity_reservations*empty_km；d_idle=frozen_capacity_reservations*stationary_seconds/3600。T_mode_h=sum(actual_source_native_activity*product_remaining(d_child/all_sibling_d))；仅有范围证明时用实际已归属范围替换起始来源数量。恢复匹配模式B_provider/D_provider，排除已含源阶段，最后/Q一次。 | transport_mode; actual_source_native_activity; actual_assigned_quantity; applied_layers; net_kg; loaded_km; empty_km; stationary_seconds; frozen_capacity_reservations; binding_constraint; d_child; all_sibling_d; B_provider; D_provider; Q | T_loaded_h/Q tkm；T_empty_h/Q vehiclekm；T_idle_h/Q vehicleh及原始向量 | ghg-product-2011 |
| waste_amount | shipping_pack_waste; shipping_pack_treatment; condemned_set_waste; condemned_set_treatment; carry_bag_waste; carry_bag_treatment | 每类载体D_h=sum_actual_dispatch(gross_kg-tare_kg assigned h)；U_h=sum_unique_completed(original_preintake_kg assigned h)。完整处理B_provider/native_D各剩余层仅含已完成原始U，不用全部接收/未完成kg。完整原始部分处理请求计数及其独立执行/非执行资源来源在*_partial卡按job_amount处理，不把执行h当计数或用完整成功因子。完整/部分阶段重叠凭来源证明仅去重一次，独立实物运输/资本先遵循其自身来源方法。predicted_closing=opening+generation+physical_return_kg-dispatch_kg-sample_exit-confirmed_missing+independently_measured_state_change；signed_residual=observed_closing-predicted_closing。原始发送kg及已完成U kg最后/Q一次。 | gross_kg; tare_kg; dispatch_kg; physical_return_kg; independent_R_kg; unique_completed_U_kg; actual_assigned_quantity; applied_layers; B_provider; native_D; opening; generation; observed_closing; sample_exit; confirmed_missing; independently_measured_state_change; Q | 独立D_h/Q；U_h/Q；signed_residual | ghg-product-2011 |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| complete_identity | 所有清单行 | 执行identity_and_quantity及completion_gate；每个实际行须有精确对象/状态/数量/背景证明，候选UUID缺口明确保留。 | 原始身份/源阶段/原生D证据及逐行闭合 |
| measurement_coverage | 所有清单行 | 执行semantic_and_measurement及no_double_count；保留全部原始设备复位/时钟/覆盖/缺口及双语完整十二字段协议语义。 | 实际原始台账/校准/不确定性；独立双语/投影/来源审核 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| identity_and_quantity | all inventory rows | 每个实际存在的行须核实实际流身份/类型/状态/属性/单位/接收方/介质及匹配供应商边界、数量/原始证据和完成状态。候选未绑定身份不是已验证UUID，不能当作可用背景数据。历史官方计数属性及交流电响应仅证明所声明身份，不证明当前场址/供应商/地区/电压。未知绝不等于0。每个被计算Q/原生D/L或正来源共享分母均须有限且为正；仅直接/已证实不存在分支省略未定义比例，不虚构数据。本方法没有数值默认或合规范围。 | ghg-product-2011 |
| semantic_and_measurement | all inventory rows | 逐项比较双语卡/过程/方向/类型/单位/数量/基准/协议及每个规则/来源字段与实际解析投影；全部正文强制内容由这些规则约束。电表读数/复位/校准及原始ID计数必须为实际观察。LVMH纽约Monogram案例有自身表面/版本，不是其他型号或外观的证据；每个实际g均须自身原件。供应商名义尺寸/质量/保证仅用于识别，不作为实际运输kg、寿命L、场所面积、实测电量或材料比例。保留不确定性、缺口及独立库存/来源闭合；单元格保留本身不证明科学正确。仅为研究的秤/几何/时钟仪器，只有预先独立的LCA研究用途/活动及完整证据才可排除；常规供应商/检查仪器必须在对应完整来源内。以后混合零售使用须进入其来源/寿命历史，不重新开始或追溯改名。 | ghg-product-2011 |
| no_double_count | all inventory rows | 独立于Q检查原始源阶段守恒、W/I互斥责任、寿命替换及全部实物事件ID。累计实际交付/退回计不同(original_ID,event_ID)，无移动编辑不产生实物事件。实物期末人口明确为仍由零售商以GOODS类别保管的原始套件，含未改变状态货架库存、隔离和退回商品，排除另分类专用演示资产及暂存废物原件。期初使用相同人口。原生商品平衡goods_count_residual=observed_closing-(opening+receipts+internal_in+customer_returns-customer_out-supplier_returns-internal_out-condemnation-confirmed_missing-class_out_demo)。customer_out包含全部真实累计交付及从未验收事件，不再扣其子集。专用演示按gate_and_states只开始一次：实际class_out_demo count1与class_transfer_ID/set_ID/asset_ID/class_in_demo成对关联，并以T延续W/I责任；不得同时计internal_out、报废或F。它可以是没有外部移动的真实类别变化，任何实际移动另记，不虚构运输或第二次商品账移出。既有演示资产不在商品期初或期末人口中。internal_in/internal_out仅含仍在商品人口内对象的实际转移，相同transfer_ID汇总抵消，各类互斥。暂存废物kg另有独立称重账，不能用计数/质量捷径。F按RETAIL实际保留的原W/I责任，不按未证明服务归责词豁免；T须有真实持续责任证据，责任未知保持O/不完整。开启退回不自动为F/废物，后续实际修正替换原Q、责任及资源。完整性须无未解决来源/状态缺口且每项具名支持有证据，不由指纹/标记建立。 各项均限定于相同GOODS保管人口：condemnation仅为实际在场商品至暂存废物的真实转移，不是每次F决定，也不含已在customer_out记录的外部丢弃。confirmed_missing仅针对实际商品人口对象，不含已经移出的对象。直接购入演示资产人口的对象不在商品receipts/期初内，而记入资产来源。实物事件及其后来无移动状态/验收修订不能造成第二次人口移出。 | ghg-product-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 每个有效整套验收的待审增量RETAIL；独立GOODS可另加原S一次 |
| allowed_use | 仅实际匹配专营实体路线/配置且证据完整 |
| excluded_use | 全分类外推、型号替代、方法批准声明、顾客使用/寿命、未验证完整数据集 |
| required_metadata | 全部参考限定信息、原核算池/版本/Q及源阶段责任/寿命/合同证据 |
| required_quality_disclosure | 候选/科学待审；历史身份范围；全部未知及不确定性；无虚构数值默认 |
| update_trigger | 配置/路线/来源/合同/寿命/验收/退回/状态变化；替换原历史并同步双语投影 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc62256 | official_guidance | UNSD, CPC Version3.0, subclass62256, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62256 | 说明注释涵盖2831、291、292；行李箱属于292，不涵盖原皮0295。 |
| rimowa-92653004 | literature | RIMOWA, Original Cabin silver, Product SKU92653004, https://www.rimowa.com/us/en/luggage/colour/silver/cabin/92653004.html | 历史92653004制造商浏览器选读技术案例：仅所述整箱功能/材料，不作类别门槛或完整HTTP/DOM记录，不证明实测质量、配件物料表、场址库存、LCI或零售数量。 |
| lvmh-madison | literature | LVMH, RIMOWA unveils new flagship on Madison Avenue in New York,31July2025, https://www.lvmh.com/en/news-lvmh/rimowa-unveils-new-flagship-on-madison-avenue-in-new-york/ | 企业一手资料描述实体行李箱专营店及全系列陈列墙；不证明该型号实际库存或交易。 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard,2011, chapter9 printedp63(PDFp65), https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅支持细分、物理因果分配和一致处理原则；以下公式是本候选PCR的方法设计，不声称原标准规定这些系数或已符合整部标准。 |
