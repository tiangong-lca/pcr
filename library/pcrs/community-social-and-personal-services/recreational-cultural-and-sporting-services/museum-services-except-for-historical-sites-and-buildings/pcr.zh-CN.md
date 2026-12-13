---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.museum-services-except-for-historical-sites-and-buildings
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 博物馆室内常设馆藏现场参观

## 1. 范围与适用性

适用于一人在一处博物馆现场确实参观至少一间开放的室内常设馆藏展厅，且有记录可证。采用馆方界定的常设展示边界及实际开放安排。常规付费、免费或免票入馆均可。一次从抵达到离馆的参观中，无论进入多少符合资格的展厅或重复进出展厅，只计一件。同一人还参加临展时，常设馆藏参观只计一次，共同作业仅归属有证据的常设展示份额。

服务产品为参观展出的实物馆藏。排除只参观临展、无合格展厅访问证明的建筑入口计数、线上浏览、零售、独立收费教育服务、独立保藏与出借合同，以及作为景点的历史遗址及建筑运营。同址另提供历史建筑参观时，只纳入可独立识别及计量的馆藏展示参观及其归属活动。无法区分两项服务的建筑或景点入馆人数须排除或待核。艺术品及其他已入藏物件为既有藏品，藏品入藏或出售不得当作本参观的产出或投入质量。 (unsd-museum-collection, mbam-admission, mbam-permanent-displays)

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.museum-services-except-for-historical-sites-and-buildings |
| classification_refs | CPC 3.0 `96411` 博物馆服务（历史遗址和建筑物除外，范围较窄）。 |
| covered_products | 在博物馆设施内实际参观开放的室内常设实物馆藏。 |
| excluded_products | 仅临展及巡展、独立馆藏管理保藏、商业展示及销售，以及作为交付服务的历史建筑参观。 |
| representative_product | 进入经环境调控及照明的室内展厅参观常设艺术馆藏的公众访问。 |
| production_route | 整备并监控指定常设展、开放可参观展厅、支持实际公众参观，并核对到访、公用事业及相关作业。 |
| market_state | 现场参观已完成，不受票价或用纸票、电子票与否影响。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一人在一次到访过程中进入指定开放的博物馆室内常设馆藏区域参观。 |
| How much | 一处给定场址的一个完整合格到访。重复过门、到访多间合格厅及同时参观临展均不增加参考计数。 |
| How well | 识别可参观的常设展厅、公众进入权限及实际参观合格开放展示的证据。声明展示配置、临时闭厅及实际或抽样的停留时间范围。不设通用最低停留时长。 |
| How long or cycle | 自该场址入馆或免票进入起至本次到访结束，按匹配运营组纳入开馆整备、适用的闭馆时段展示支撑及收尾。已结束访问后另一次合格到达为新到访。按场址有记录的核对规则识别同次授权参观中的短间隔。 |
| reference_flow_link | `completed_collection_visit` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的博物馆室内常设馆藏现场参观服务 |
| 参考流属性 | 件数（01846770-4cfe-4a25-8ad9-919d8d378345） |
| 参考单位组 | 件数单位组（5beb6eed-33a9-47b8-9ede-1dfe8f679159） |
| 参考单位 | 件 |
| 必需限定信息 | 场址及常设展厅边界; 合格展示配置与开放时段; 入馆方式及单次到访定义; 观察到访与去重证据; 多目的到访及实测或抽样停留时长; 馆藏环境与可参观空间分区; 计量组及排除项。 |

仅展厅门槛客流无法跨馆厅按人员去重或区分过路客流。采用保护隐私的逐次记录，或具有代表性且经验证的联合样本，实际记录参观区域并有据剔除非参观通行。保藏人员与员工通行、拒绝进入、持票未到场及仅使用排除空间的人均不产出参考件。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_visits | 合格参观 | 件数 | 件 | 记录不同的完整到访。出票、进馆、展厅过门和访客小时分别作观测或驱动。计数及模型不确定性与清单使用同一开闭馆窗口。 |
| m_energy | 场址电力及供暖 | 能量 | 供电 kWh，采购燃气 MJ 低位热值 | 将电力、燃料及采购热分别计量。采用燃料账单体积、场址的参考条件与低位热值，或经核实对账单热值基准进行换算。需要换算时采用 1 kWh = 3.6 MJ。 |
| m_water | 供水及排水 | 体积 | m³ | 实测自来水、替代来源与污水分别计量。核对输入、蓄存、蒸发或排放量。雨水和自来水不得作为同一交换。 |
| m_assets | 耐用展陈设施、纸品与废物 | 按交换分别采用件数或质量 | 归属件当量或 kg | 记录实物资产整件数量，按有效服务摊为件当量。对按质量计的供料及废物统一用实测质量或核实单件质量，保留实际交接或处理路径。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已识别室内常设展示，馆藏可用有记录，批准的现场展厅访问明确，且博物馆场址和报告组由运营方控制。 |
| starting_condition_role | 既有馆藏及展示配置、开放与运营前提。 |
| product_classification_scope | CPC 96411 范围内常设馆藏展示的访客服务。 |
| recursive_input_rule | 按实测物理服务份额衔接实际公用事业、材料、基础设施及有记录的处理，各计一次。 |
| upstream_dataset_requirement | 匹配场址、时段、电网、燃料及供水技术、资本设施状况与合同服务范围，保留可审计的计量及供方覆盖图。 |
| disclosure | 记录展区、路线及关闭情形，藏品与人员舒适环境目标，参观计数法，期间边界，其他受益者，共同分摊不确定性及各省略原因。 |

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| b_display | 整备并维持本展示可用 | 纳入实际展厅整备和照明、该路线入馆及安保运行、归属在展藏品的环境与展陈保护、设施支撑、归属清洁及收尾。必要闭馆时段用量计入同一组。展示移动与维护仅按服务于该展示开放的部分纳入。 | tate-annual-museum; cci-heritage-facilities |
| b_protection | 共用建筑运转及馆藏 | 纳入有记录的服务于常设展示及公众访问的共用环境调控、建筑结构及服务份额，含可物理追踪的展示专用存储或整备部分。独立库藏、档案、科研、出借及为其他馆藏功能开展的大型保藏或修复活动排除。在开放场馆中，将馆藏保护与由访客造成的增量负荷分开记录。 | cci-heritage-facilities; ec-pef-museum-allocation |
| b_excluded | 混用及到访边界 | 排除访客到馆交通、仅临展展厅及其布展、独立历史遗址运营、与展示无关的办公室和外部服务、餐饮与零售。相关共用资源分母中将它们的已核实份额作为独立受益者。只有全馆计数边界经证实等于合格到访时才可用其人数。 | mbam-admission; tate-annual-museum; unsd-museum-collection |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| maintain_display | 整备与保护常设展示 | required | 有记录展示及其归属共用设施的保护，涵盖有关闭馆时段。 | foreground_production | 每件合格参观的归属交换量。 |
| deliver_access | 接待访客及提供展示参观 | required | 入馆并实际参观合格开放常设展示，对非参观和闭馆活动对账。 | foreground_production | `completed_collection_visit` |

下列卡片列示典型原子交换。其他实际重要资源按具体材料、能源供给、过程、资产或废物类别分别增列，例如实际更换的暖通过滤器、泄漏的具体制冷剂及独立外购供热。直接燃烧排放与购入燃料供应分列，核对采购清洁、安保及场馆服务的上游完整性。同一供应、处理或设备电力只计一次。

### 过程：整备与保护常设展示（`maintain_display`）

#### 输入

##### 产品流

###### 常设展示保护用电（`climate_electricity`）

纳入展示保护环境调控及实际归属的共用设备电力，含必要的无人时段。展厅负荷已测得或外购供热、供冷中已含的等量电力不重复计。

- 选定流：常设展厅环境调控采购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_climate_electricity`
- 来源：cci-heritage-facilities; tate-annual-museum; doe-museum-metering; nist-museum-energy

###### 场址锅炉燃烧的采购天然气（`boiler_natural_gas`）

实际购入天然气供服务常设展示区域的场址锅炉时纳入。燃料供应及实际燃烧各建模一次，气量按低位热值，分到有记录的热需求受益者。

- 选定流：交付博物馆锅炉的天然气
- 流属性/单位：能量 / MJ
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_boiler_natural_gas`
- 来源：tate-annual-museum; cci-heritage-facilities; ec-pef-museum-allocation

###### 封闭玻璃展柜复用（`glazed_display_case`）

用本件库存清单或适用的经核实组件清单计算服务此馆藏的展柜生命周期份额。按有记录的寿命清单、使用占用及材料构成。租赁件如供方清单未涵盖处理则单列处理。

- 选定流：可复用博物馆玻璃展柜
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_glazed_display_case`
- 来源：cci-heritage-facilities; ec-pef-museum-allocation

#### 输出

##### 基本流

###### 现场天然气燃烧产生的化石 CO₂（`onsite_fossil_co2`）

仅对实际现场天然气用量，用核实的场址适配因子或碳平衡核算烟气化石 CO₂。按同一燃料覆盖比例归属。衔接燃烧数据集时采用其匹配排放清单，该行不重复计。

- 选定流：二氧化碳，化石来源，排向空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_onsite_fossil_co2`
- 来源：tate-annual-museum; ec-pef-museum-allocation

### 过程：接待访客及提供展示参观（`deliver_access`）

#### 输入

##### 产品流

###### 展陈照明与参观运营用电（`access_electricity`）

纳入独立展示照明、公众参观及可实际归属的公众运营通风和安保电力。记录展陈照明待机与实际关闭。共同设备电力只划分一次。已归入展陈保护环境调控电力的份额排除。

- 选定流：博物馆常设展示参观采购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_access_electricity`
- 来源：tate-annual-museum; cci-heritage-facilities; doe-museum-metering

###### 面向访客设施自来水（`public_mains_water`）

归属支持合格公众洗手间及路线清洁的实际自来水。共用卫生间使用分表或经验证的服务分配。存在雨水、蓄存变化或其他水源时分别列示。

- 选定流：博物馆公共设施市政自来水
- 流属性/单位：体积 / m³
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_public_mains_water`
- 来源：tate-annual-museum; doe-museum-metering

###### 印制展厅导览册（`printed_gallery_guide`）

纳入供取阅或发放的归属纸质展厅导览册及必要库存损失，核对期末可继续用存量。每件实际印品的印刷或生产仅计一次，不因重复借阅而重复。

- 选定流：博物馆纸质展厅导览册
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_printed_gallery_guide`
- 来源：louvre-map-distribution; ec-pef-museum-allocation

#### 输出

##### 产品流

###### 已完成实际常设馆藏参观（`completed_collection_visit`）

符合条件且完成的展厅实际参观，每到访一次计一件。以有据的开放展厅访问为准，进出重复过门去重。多目的参与者的常设参观本身只计一次。

- 选定流：已完成的博物馆室内常设馆藏现场参观服务
- 流属性/单位：件数 / 件
- 数量规则：1 件
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_completed_collection_visit`
- 来源：mbam-admission; louvre-room-attendance; mbam-permanent-displays; unsd-museum-collection

##### 废物流

###### 排入市政管网的污水（`visitor_sewer`）

污水走市政排放时，采集访客卫生间及清洁的归属排水体积。以供水实量、蒸发、蓄存、复用和其他处置核对排水。服务供方未涵盖时另衔接处理。

- 选定流：送市政处理的生活类污水
- 流属性/单位：体积 / m³
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_visitor_sewer`
- 来源：tate-annual-museum; ec-pef-museum-allocation

###### 馆内弃置的纸质导览册（`discarded_gallery_paper`）

只对实收且有馆内弃置途径凭证的导览册纸张计废物。分别记录复用和访客带走，不能将全部购入导览册自动记作博物馆废物。

- 选定流：废纸质访客导览册
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_discarded_gallery_paper`
- 来源：tate-annual-museum; louvre-map-distribution

## 7. 分配与共产品处理

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| a_space_meter | 有直接和共同用途的场址资源 | 首先按实物范围互不重叠的回路、设备、用水洁具或清洁路线细分。现有建筑的归属部分较重要时保留。可用核实的供应商覆盖与未覆盖成分，或用互斥且合计完整的物理交换重建。第三方公用事业或运营只纳入一条路径。分区调控服务或占用记录优先于整个机构的出席量或成本。 | doe-museum-metering; cci-heritage-facilities; ec-pef-museum-allocation |
| a_climate | 馆藏基荷与访客额外需求 | 分配前分离实测或经校准的藏品保护目标需求及访客增加的需求（环境调控与新风送风）。按天气、占用时段、设备模式及合理保藏目标分层比较。各期基准负荷只分到实际服务的用途。常设展厅归属的保藏份额可在闭馆期间持续，只供外借、档案或非展陈库藏的藏品及无关房间保有各自份额。共用余量按实测供热量、送风量及实测负荷驱动量分。仅在分区强度差异已测量或证据表明不显著时采用调控面积时。核对含临展及其他已识别使用者的全体受益者。 | cci-heritage-facilities; doe-museum-metering; ec-pef-museum-allocation |
| a_access | 公共参观运营与到访组 | 对共用入口、访客设施及动线，依实际活动驱动采用实测到访、访客时长或服务面积，含非常设展示用途。混合路线的参观服务只计一件，共同负荷按实际所用服务分摊，不重复增加合格分母。有据需为此展陈承担的空场、维护间隙和未完成开放活动保留在正确运营组，该区间到访为零。异常关闭或服务于其他时期的资产作业另分；未完成整备只结转到实际服务组一次，避免分子分母期间错配。 | louvre-room-attendance; mbam-admission; ec-pef-museum-allocation |
| a_asset | 长寿命展陈设施、机电和建筑 | 采用各设施或资产跨区域、用户及时期的经核实全寿命物理能力。按所获服务的物理因果分配实测展柜展示日、设备交付服务量或可归属建筑占用或调控面积时。重叠使用在同一时段内划分。份额基于已发生用量与有据的预计剩余用量，披露未来未分份额及不确定性，经核实退役时对账为全受益者累计份额 1。已由租用或建筑服务等关联清单涵盖的建设、维护及处置不在组件中重复计入。入藏藏品自身不属展陈设施。 | ec-pef-museum-allocation; cci-heritage-facilities |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_climate_electricity | maintain_display | climate_electricity | 时段电表或匹配设备状态 | 场址、计量拓扑、时段 kWh、含占用与天气的环境及设备计划、分区负荷与余热覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kWh | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_boiler_natural_gas | maintain_display | boiler_natural_gas | 可追溯订单或供应商记录 | 燃气计量及报送体积条件或 MJ、账单热值基准、锅炉及服务区域、分摊分母 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | MJ | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_glazed_display_case | maintain_display | glazed_display_case | 可追溯订单或供应商记录 | 展柜编号及构造、指派区、所有使用中安装及有效展陈日、采购或物料清单、预计剩余服务 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_onsite_fossil_co2 | maintain_display | onsite_fossil_co2 | 可追溯订单或供应商记录 | 燃料使用、燃料碳基准、排放计算来源、按表计的运行记录、与链接数据集核对已计污染物 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_access_electricity | deliver_access | access_electricity | 时段电表或匹配设备状态 | 照明及分路电表 kWh、场址和运营分区、通电时长或设备状态、合并回路实测覆盖、参观与关闭计划 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kWh | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_public_mains_water | deliver_access | public_mains_water | 可追溯订单或供应商记录 | 自来水与公众运营区表计、余量与空间覆盖、水复用设施身份、清洁及使用日志 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | m³ | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_printed_gallery_guide | deliver_access | printed_gallery_guide | 可追溯订单或供应商记录 | 导览册批号、归属收货、发放及剩余数量、代表性实测单件质量、损失或移交记录 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_completed_collection_visit | deliver_access | completed_collection_visit | 可追溯订单或供应商记录 | 匿名单次到访或加权观测、入馆及完成的合格路线、日期及场址、闭厅及其他受益者标记 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_visitor_sewer | deliver_access | visitor_sewer | 可追溯订单或供应商记录 | 排放表计或经验证场址平衡、管路或区域、水源及扣除量、污水去向与涵盖处理 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | m³ | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_discarded_gallery_paper | deliver_access | discarded_gallery_paper | 可追溯订单或供应商记录 | 分拣导览册实测质量或审计后废物组分、收运凭证与实际处理或回收 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_denominator | 实际参观件数与运营组 | N = 规定场址及计量运营组内闭合的唯一合格到访总数。抽样计数时分层，以对账后的现场实际到访乘经验证的合格参观样本份额，再求和，保留联合路线、重复调整及不确定性。不得将独立猜测的到场率和参观率相乘。每项物理交换采用同一 N 并披露剔除观测。N = 0 时保留实测活动，不报逐次参观强度。不完整期间的期初期末未完成整备及纳入分摊只归属转入相关组一次。 | 场址参观资格与到访规则、匿名观察或经验证的计数器与联合样本、分开闭区覆盖、在制与运营组记录 | 件及每件各项独立归属交换量 | mbam-admission; louvre-room-attendance; louvre-visitor-study; ec-pef-museum-allocation |
| c_heat_electricity | 分表及机组能源 | 逐场址、时段与能源载体采用互不重叠的专用交换量，加共同余量的有依据份额；共同余量为总表减去全部不重叠子表读数。将常设展示基荷与访客增量分开，不重复加入同一回路。缺直接读数时，依据匹配的开闭时段、其他使用者、天气及保藏要求检验实际状态实测或经校准建筑模型。按载体核对 kWh 或 MJ，归属量除以 N。现场天然气须显示低位热值换算，并计匹配的直接排放记录或兼容燃烧清单一次。 | 场址计量图、分表或账单、电力环境与占用诊断、分摊驱动量、归属燃料热值及排放边界 | 按独立项分别给出每件合格参观 kWh、MJ 与核实的直接排放 kg | doe-museum-metering; cci-heritage-facilities; nist-museum-energy |
| c_water_paper | 实际供应、使用及处置 | 用送往各途径污水、损耗、蓄存或复用量核对自来水及其他水源。只加总归属服务的实供与实处理量。纸品期初库存与收货合计，用期末库存、实际发出、转移、实测废物及其他有记录去向进行质量对账。退回库存的可复用导览册不作为实际发出。必要时使用代表性实测单件质量。发放导览册不得直接当作实测废物。保留去向与处理覆盖，各项独立交换除以 N。 | 实测供排水与复用记录、库存与导览册质量、去向凭证、处理记录 | 每件参观各水交换 m³ 及各材料或废物 kg | tate-annual-museum; louvre-map-distribution; ec-pef-museum-allocation |
| c_life | 实际资产份额 | 物理资产份额 = 建模组归属服务量 ÷ 该件资产有记录的全寿命服务量。乘兼容单件清单再除以 N。面积基准资产采用实际面积及建筑服务边界。对账寿命变更及供应商覆盖。访客人数和展览成本不能提供未来寿命或面积系数。 | 展柜或场址清单、投用与复用计划、损耗和更换记录、退役途径及兼容供应商清单 | 保持寿命一致的每件参观设备件当量或匹配物理量 | cci-heritage-facilities; ec-pef-museum-allocation |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_episode | 实际到访及开放 | 核验可参观常设展厅集合、场址路线、闭厅标志、计数或抽样协议和覆盖，包含免费群体与混合参观。按准确抽样分层核查观测比例并记录误差。数据集无需姓名或设备识别码。 | 地图与时段清单、匿名参观凭证及抽样审核、实测入口出口对账 |
| dq_zone | 运营与保藏边界 | 采用场址实际保藏与人员舒适条件、带时间戳控制设备及分区证据，不直接移用指令性目标。应覆盖所选期间有代表性的季节负荷和闭馆。识别供应商及共用资源，建模划分环境负荷与参观负荷时单列不确定性。 | 表计与模式记录、含湿度和温度记录的分区图、供应商覆盖与校准分摊 |
| dq_no_default | 量值及可移用性 | 报告样本及场址、分子与到访计数不确定性、报告期及数据源。案例到访、设计温度或机构每访客 kWh 均不可用作已完成常设馆藏参观的默认范围。 | 地理与时间数据质量陈述及未匹配前景证据记录 |

## 9. 校验规则

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| v_visits | 参考流计数 | 核实实际合格参观已发生，按同次到访去重反复进入的合格区，排除只入建筑或只参观临展的客流，并核对付费、免费或免票到访。只有真实常设参观有据才将混合到访计一件。 | mbam-admission; louvre-room-attendance; unsd-museum-collection |
| v_shares | 计量、供应商及资产台账 | 核对共享服务的全部物理使用者及各资本资产使用和退役记录。排除负余量、重复余量及无解释的闭馆时段转分。核查材料退役途径与所有交换采用同一组 N。 | doe-museum-metering; cci-heritage-facilities; ec-pef-museum-allocation |
| v_compare | 复用或比较前 | 核验馆藏可用性、路线和场址、正常开闭馆组合、场址特定公共事业划分及地域边界的功能等效性。未核实身份、缺场址参观分母或缺可对账分摊均保留为明确待审项。 | tate-annual-museum; louvre-visitor-study; ec-pef-museum-allocation |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 供实际常设馆藏参观运行及支撑建模的候选单元过程。 |
| downstream_use | 为采用同样场址活动与参观基准的兼容博物馆或文化项目研究提供前景或次级投入。 |
| required_metadata | 合格展陈面积、参观安排与计数法、研究组、计量、供应商及房间边界、实测可用性、共用分摊及寿命假设。 |
| required_quality_disclosure | 实测与分配量、抽样不确定性、排除项、独占与共用馆藏运营及尚待解决身份。 |
| allowed_use | 可比的现场参观已识别且开放的室内常设馆藏展示。 |
| excluded_use | 组织环境足迹、博物馆交易或非参观保藏产出，以及仅参观临展或历史景点。 |
| update_trigger | 常设馆展陈范围、计入参观、建筑系统、运营季节或馆藏要求改变，或较重要的迁移及供应商变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-museum-collection | official_guidance | [联合国统计司 CPC 3.0 说明，PDF 第 527 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 96411 的博物馆展示服务及商业艺廊和历史遗址排除。 |
| mbam-admission | extension_guidance | [蒙特利尔美术馆《访客指南与政策》，开放时间及到访问答](https://www.mbam.qc.ca/en/information/visitor-guide-and-policies/) | 馆方临展售票时段内关闭常设展厅及免票价仍需票据的区别。 |
| mbam-permanent-displays | extension_guidance | [蒙特利尔美术馆，恢复周日免费参观（2021 年 10 月 1 日）](https://www.mbam.qc.ca/en/news/first-sunday-of-every-month/) | 识别常设馆藏入场所覆盖、与临展分离的具体室内馆楼及展厅。历史开放案例。 |
| louvre-room-attendance | literature | [卢浮宫《国家厅整修后重新开放》（2019），《蒙娜丽莎》参观及展厅展板](https://presse.louvre.fr/reopening-of-the-newly-renovated-salle-des-etatsbr-the-emmona-lisa-em-back-in-its-rightful-place/?lang=en) | 馆方描述展厅内的观测到访与观看模式，仅用于展厅观测及动线方法。该原件未在全馆统计中区分历史建筑参观与博物馆展示访问。 |
| louvre-visitor-study | literature | [Yoshimura 等《卢浮宫访客行为分析》，第 2–3 节，作者存档 PDF](https://arxiv.org/pdf/1605.02227) | 实际抽样动线测量及覆盖限制用于区分单次到访及路线与建筑门口人流。 |
| louvre-map-distribution | extension_guidance | [卢浮宫《地图、入口与方向》，博物馆地图](https://www.louvre.fr/en/visit/map-entrances-directions) | 馆内提供实体馆图及闭厅信息。未采用发放件数或材料量。 |
| tate-annual-museum | official_guidance | [泰特美术馆理事会《2024–25 年报与账目》，PDF 第 19、30 及 34–35 页](https://assets.publishing.service.gov.uk/media/68da610f49e17d00a56ffb4e/E03315170_HC_1055_Tate_Gallery_ARA_2024-25_Accessible.pdf) | 电力、燃料、用水与复用、废物及不同真实参观的运营关系。组织汇总无法得出本参考访问或相容范围。 |
| cci-heritage-facilities | official_guidance | [加拿大文物保护研究所《新遗产馆藏设施预防性保藏设计考虑》，§§1.3、3.1、6.1–6.3 及 7](https://www.canada.ca/content/dam/cci-icc/documents/services/preventive-conservation/design-considerations/design-considerations-en.pdf) | 区分保护与舒适、照明与通行、环境与传感器分区及存储与展厅运行。采用职责及取证条件，不采用设计目标值。 |
| ec-pef-museum-allocation | official_guidance | [欧盟委员会建议 (EU) 2021/2279，更正版附件 I §§3.2.1、4.4.4 及 4.5，PDF 第 32、59 及 87 页](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230) | 将功能单位、资本相关性及有物理依据的细分与分配应用于博物馆参观。 |
| doe-museum-metering | official_guidance | [美国能源部 FEMP 运维最佳实践指南，第 8 章 §§8.3–8.4 及 8.8](https://www1.eere.energy.gov/femp/pdfs/OM_8.pdf) | 计量与对账框架用于拆分设备及场址分表覆盖。 |
| nist-museum-energy | official_guidance | [NIST SP 811，附录 B.9，能量](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9) | kWh 与 MJ 换算。 |
