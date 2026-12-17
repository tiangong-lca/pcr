---
pcr_id: pcr.community-social-and-personal-services.services-of-membership-organizations.services-furnished-by-professional-organizations
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 专业组织提供的服务

## 1. 范围与适用性

本PCR覆盖以学术学科或专业实践（包括技术领域）为共同利益的组织提供的代表、协商、信息传播及相关会员服务，适用于不同学科、专业团体、学会、国家、组织规模和品牌。按实际功能判定：兼有雇主协会或工会职能的机构必须拆分相应活动，名称或非营利性质不决定服务分类（`un-cpc3-95120`）。

类别包括专业利益代表、政策咨询、技术委员会、会员沟通、专业网络及相关会籍管理。纳入的是声明并实际提供的权益包，不是学会网站上列举的全部产品。折扣或资助申请资格不等于已提供旅行、保险、课程或实验室操作。独立提供的教育、住宿、医疗与社会照护、文化及体育产品不属于本类别。单独提供的出版、会议、认证、商业咨询及第三方公关是独立产出，应分配共同资源，不得自动将其全部生产归入会员权益包。权益包中的专业信息与网络服务仍在范围内，实际构成投入仅计一次。英国皇家化学学会用于说明多样化的权益与会员类别，不构成通用物料表，也不将本PCR限于化学领域（`rsc-benefits`；`rsc-classes`）。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.services-of-membership-organizations.services-furnished-by-professional-organizations |
| classification_refs | CPC 3.0：9 社区、社会和个人服务 → 95 会员组织服务 → 951 企业、雇主及专业组织提供的服务 → 9512 专业组织提供的服务 → 95120 专业组织提供的服务；映射接受属于独立治理。 |
| covered_products | 跨学科和渠道的专业与学术会员代表、协商、信息传播及类似集体专业利益服务。 |
| excluded_products | 企业/雇主代表；以雇员工作情况为中心的工会服务；政治/宗教组织；独立教育、住宿、医疗与社会照护、文化/体育产品；独立出版、认证、咨询及会议产品。 |
| representative_product | 一项声明会员类别的一年专业会籍权益，包含明确的集体代表及信息/网络服务包。 |
| production_route | 资格与入会 → 持续会员权益、代表/协商及知识/网络服务 → 记录、续期/终止及按责任归属的保存和废物尾部。 |
| market_state | 已提供的会员权益及其声明的服务可用性，不是会费收入、游说成功、取得资格、获得就业或保证公共政策改变。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 提供声明的专业会员权益包，包括明确的代表、协商及信息/网络责任。 |
| How much | 1 Item(s)，即一项声明类别的一整年会籍权益。N为年度研究期间内符合资格的有效权益天数折年值之正有限总和。 |
| How well | 声明学科、类别、个人/机构账户基准、入会资格、权利、实际可用性、纳入权益、地域及渠道；可访问权不同于实际出席或保证职业成果。 |
| How long or cycle | 一项声明年度期间及实际日历天数Y；部分年度会籍按有效天数/Y计入。纳入分配的筹备、终止及保存尾部，不增加另一产出年。 |
| reference_flow_link | membership_output |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 专业会籍权益年 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 专业学科/功能; 组织与地域范围; 会员类别及资格; 个人或机构账户定义; 纳入的代表/协商/信息/网络权益及服务可用性; 年度日期与实际Y; 有效权益计数及排除规则; N与不足一年处理; 免费/终身/学生会员处理; 分会/联合会合并; 交付渠道; 公共利益活动分配及独立供应产出; 旅行与终端责任; 供应商边界; 地理/年份范围; 资本; 库存及保存约定 |

数据包须声明全部限定信息。权益不同的类别先分别建模，合并须披露明确构成模型；机构账户与个人不能自动等价。享有完整权益的终身/免费会员按有效权益时间计数，不按缴费计数。多个分会登记、续费、数据库重复及失效/取消访问均不产生额外权益年。活动数、雇员工时和收入不能代替N。会员年表示声明集体服务的可用性，并不表示消费相同次数的会议。被扣留或未实际交付的权益不产生已交付天数，其入会失败/待命资源仍归属于负责服务群体。有限身份检索未核实匹配服务流，人类可读参考名称及计数维度不构成天工服务身份确认。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| entitlement_basis | membership_output | Number of items | Item(s) | 使用cp_membership；同类别同年度内，N = 去重的有效权益天数总和/Y，N > 0。一参考流为一整年权益。 |
| period_alignment | all inventory rows | 原生属性 | 原生单位 | 采集同一期间及按责任分配的尾部；先将数量分配至会员类别，再除以N。全部卡片和采集归一化均为每参考流。 |
| energy_conversion | electricity | 净热值 | MJ | 本流仅适用于中国（CN）用户侧低于 1 kV 的电网交流电消费组合。按计量点和供电路线拆分，归属后的交流电量按 1 kWh = 3.6 MJ 仅换算一次。 |
| stock_consumption | natural_gas | 质量或能量 | kg或MJ | 燃气耗用供应（保损失责任）=期初可用燃气+外部燃气收货-期末可用燃气-互斥外部燃气退货/转出，内部移动抵消；供应耗用不是实烧，按calc_combustion另分实测泄漏放空其它非燃烧去向；采购不等耗用，体积须实际状态及供应热值。通用可用库存式排除制冷剂，后者采用calc_refrigerant的外源未用批次供应与独立封闭物理释放平衡。 |
| paper_consumption | copy_paper | 质量 | kg | 原纸全部外部收货含捐赠及外部退回的未用原纸。仅扣期末未用原纸和互斥的未用原纸外部退货/调出，内部移动抵消。发给会员的印刷文件、废品和损耗属于已耗用纸，不是未用调出。按服务群体核对期初/末在制及成品文件内含纸，将未来群体负荷结转，按calc_paper仅计一次交付/处置尾部。 |
| quality_identity | membership_output | 声明的服务属性 | Item(s) | 相同会员年、会费或工时不证明专业范围、权利或质量等价。不得将货币换成伪物理服务/物料流。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已接受的入会资格/类别、年度权益名册、专业职责及期初资源/资产/保存库存。会员原有资格及专业工作是背景。 |
| starting_condition_role | 开始承担声明专业会员权益包的提供责任，不制造人的专业能力，也不预设政策成果。 |
| product_classification_scope | 跨学科和组织的专业/学术利益组织服务，按实际功能区分雇主及工会职能。 |
| recursive_input_rule | 分会/联合会或外包同类贡献均有唯一责任及供应商原生边界；内部转移合并抵消，不叠加完整服务及其构成清单。 |
| upstream_dataset_requirement | 实际公用工程、实体通信、信息通信、旅行、专业服务供应商、设施与设备供应/维护/寿命终结，以及交付文件处置和记录保存尾部，各计一次。 |
| disclosure | 权益包和独立产品；免费/终身/类别；集体及公共利益归属；共享/联合边界；居家及供应商终端；清单缺口/代理；资产寿命及库存；旅行、保存和废物假设。 |

纳入声明会员权益包的入会、治理、协商/咨询、专业委员会、信息编制/传播及网络活动。集体工作可能附带惠及非会员，其负荷仍留在负责权益包中，不虚构受益人分母或避免影响抵扣。独立委托的公益活动、资助及商业产品采用互不重叠的活动台账。资助款与会费是财务转移；实际资助管理属于服务，资助的实验室/旅行仅在组织按声明责任实际供应时才纳入。

绘制实际办公室、分会、居家工作终端、印刷/交付、会场、云主机、网络服务和旅行。排除无关私人消费及会员后续专业工作。雇员通勤、会员访问旅行、资本制造及保存须在数据包中明确选择；本PCR要求按责任归属的设施/设备和服务旅行，并披露访问/通勤扩展。已纳入供应访问责任的必要捆绑会议旅行/终端须计量，数据缺失不能按零处理。不预设线上线下替代或避免旅行抵扣。

完整外购会场/云/运输/印刷服务与其相应的能源/材料构成清单，是同一贡献的替代表达，增加自有构成前须核对覆盖。实际额外燃料、清洁化学品、墨粉、制冷剂、材料、供应商服务、废物和基本排放均须增列独立原子卡。条件卡须证明实际发生或不发生，不得以通用零值代替。缺乏代表性证据时不规定数值强度范围。完整外购服务已含资本供应时不再追加自有资产。设备制造内含的初始制冷剂充注与后续维护补加分账核对，设备内保留充注不属于直接空气排放。GHG产品标准提供服务参考、过程图及分配架构，本PCR中的运行选择是披露的适配，不能声称符合碳标准即等于全面环境影响合规（`ghg-product-2011`）。

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_professional_function | whole category | 按实际专业/学术利益功能判定，保留跨学科的代表、协商及信息责任。 | un-cpc3-95120 |
| b_bundle | service boundary | 明确权利、可选使用及独立产出；资格/折扣不证明已供应折扣产品。 | rsc-benefits; rsc-classes |
| b_disjoint_supply | all processes | 供应商、办公、旅行、设备及尾部均按责任一次计入并披露排除。 | ghg-product-2011 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| p_membership | 入会、治理及已交付专业权益 | required | 每个已提供权益包，含集体责任 | 最终服务产出及会员台账 | 1 Item(s) |
| p_support | 场所、公用工程、设备及下游废物 | conditional | 分配至权益包的实际自有/共享/供应商支持 | 不重叠支持贡献 | 1 Item(s) |
| p_information | 专业信息及数字网络 | conditional | 实际纸质/数字沟通与保存记录 | 不重叠传播贡献 | 1 Item(s) |
| p_representation | 专业代表及网络参与旅行 | conditional | 实际承担的咨询/委员会/网络旅行 | 不重叠旅行贡献 | 1 Item(s) |

每张卡为一项具体候选交换，使用前确认实际发生、规格及供应商原生覆盖。参考产出卡是唯一最终产出，过程图贡献不额外增加会员年。

### 过程：入会、治理及已交付专业权益（`p_membership`）

#### 输入

##### 产品流

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 专业会籍权益年（`membership_output`）

本PCR作者将一整年声明类别权益定义为报告参考量，参考数量为1 Item(s)。联合国统计司仅支持类别范围，不定义该年度分母。GHG方法来源支持明确服务规模和持续期，不规定本PCR的一权益年或N/Y约定。

- 选定流：专业会籍权益年
- 流属性/单位：件数 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：fixed_value（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_membership`
- 来源：`ghg-product-2011`

##### 废物流

##### 基本流


### 过程：场所、公用工程、设备及下游废物（`p_support`）

#### 输入

##### 产品流

###### 交流电（`electricity`）

仅纳入中国（CN）用户侧实测的低于 1 kV 的电网交流电消费组合。核实地域、电压、期间、供电组合和供应商边界。其他地域、电压等级或专线供电另行匹配流和供应数据。自发电按实际投入和排放建模一次。用户侧供应已含的发电和输配损耗不得重复计入。未匹配供电保留实测量并标明未解决。

- 选定流：交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值 / MJ
- 数量规则：声明期间实际不重叠归属原生数量/N；cp_utilities。
- 数值来源模式：calculated_value（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：calculated_from_collection（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`ghg-product-2011`

###### 区域供热热水（`purchased_heat`）

仅外购热量；不得再将供应商锅炉燃料或燃烧列为自有排放。

- 选定流：区域供热热水
- 流属性/单位：能量 / MJ
- 数量规则：声明期间实际不重叠归属原生数量/N；cp_utilities。
- 数值来源模式：calculated_value（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：calculated_from_collection（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`ghg-product-2011`

###### 自来水（`tap_water`）

实际处理后的厂门自来水，不是用户水表量。按兼容单位状态核对各源出厂量、全部用户交付、网络进出量、损失及期初末存量，再按calc_water归属厂端需求。交付体积须实际兼容密度才能得质量，单位桥接不是输配产率。缺网络或来源证据时厂端需求不完整，不能等同用户表量。未覆盖配送按独立服务计一次，或用匹配完整交付水服务且不叠厂门配送构成。

- 选定流：自来水 `3a8411b6-e476-4f98-9d77-0d492661a07f`
- 流属性/单位：质量 / kg
- 数量规则：声明期间实际不重叠归属原生数量/N；cp_utilities。
- 数值来源模式：calculated_value（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：calculated_from_collection（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`ghg-product-2011`

###### 饮用自来水配送服务（`water_distribution`）

仅完整供应未覆盖的实际厂门至用户配送阶段。记录交付体积参考、泵送管网资本覆盖及损失约定，厂端生产与配送联合核对，不重复同一生产/损失资源。实际正原生R及全用户归属须有证据，不默认输配产率或配送强度。

- 选定流：饮用自来水配送服务
- 流属性/单位：交付水体积 / m3
- 数量规则：声明期间实际不重叠归属原生数量/N；cp_utilities。
- 数值来源模式：calculated_value（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：calculated_from_collection（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`ghg-product-2011`

###### 管道品质天然气（`natural_gas`）

责任边界内实际耗用的上游管道燃气供应，含泄漏放空及其它非燃烧用途，保留其供应负担。库存导出的供应耗用不自动等于实烧量；将实烧与损失和其它去向独立核对，状态热值单位须实际证据。实际未燃大气释放按物种另列，量组成或去向未知时清单不完整，不默认全烧或零泄漏。

- 选定流：管道品质天然气
- 流属性/单位：净热值 / MJ
- 数量规则：声明期间实际不重叠归属原生数量/N；cp_stock。
- 数值来源模式：calculated_value（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：calculated_from_collection（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：`ghg-product-2011`

###### 1,1,1,2-四氟乙烷（R134a）供应（`refrigerant_input`）

仅实际采用R134a设备。上游供应按外源未用批次收货库存及未用外部退货，内部回收既不新增也不抵扣外购；该供应账与calc_refrigerant完整游离库存/设备充注/回收/外送/销毁释放总账分开。资产供应已含设备初充仅排重叠上游供应，物理充注总账仍保留；其它物种另列。设备带入量与散装收货分列。初充制造负担按 calc_refrigerant 的寿命份额归属。实物量与制造当量不得相加。

- 选定流：1,1,1,2-四氟乙烷（R134a）供应
- 流属性/单位：质量 / kg
- 数量规则：按 cp_stock 记录当期实际耗用的外供散装冷媒归属质量kg，仅除以N一次。
- 数值来源模式：calculated_value（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：calculated_from_collection（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：`ghg-product-2011`

###### 完整笔记本计算机（`laptop_supply`）

实际配置笔记本跨全寿命所有用户的制造/维护/寿命终结份额；供应商未含充电电力时另计。

- 选定流：完整笔记本计算机
- 流属性/单位：件数 / Item(s)
- 数量规则：声明期间实际不重叠归属原生数量/N；cp_assets。
- 数值来源模式：calculated_value（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：calculated_from_collection（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 单独收集的废办公纸（`waste_paper`）

实际分选办公纸交付记录的处理路径；不自动抵扣原生纸。

- 选定流：单独收集的废办公纸
- 流属性/单位：质量 / kg
- 数量规则：声明期间实际不重叠归属原生数量/N；cp_waste。
- 数值来源模式：calculated_value（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：calculated_from_collection（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`

###### 办公室剩余混合生活垃圾（`waste_residual`）

实际剩余生活垃圾及其组成/处理；不并入已分选纸或危险废物。

- 选定流：办公室剩余混合生活垃圾
- 流属性/单位：质量 / kg
- 数量规则：声明期间实际不重叠归属原生数量/N；cp_waste。
- 数值来源模式：calculated_value（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：calculated_from_collection（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`

###### 排入下水道的生活污水（`wastewater`）

实际场址生活污水在指定排放点计量。场址排放与厂进水、收集泄漏/分流、渗入、其它混入及管网存量变化分开。各股采实际体积状态及逐污染物浓度负荷，匹配物种及元素/化合物基准，按calc_wastewater桥接收集、处理厂和原生参考。场址量不自动等于全部用水、厂体积或厂质量；缺组成收集证据不完整，不默认1000 kg/m3或重复处理。

- 选定流：排入下水道的生活污水
- 流属性/单位：体积 / m3
- 数量规则：声明期间实际不重叠归属原生数量/N；cp_waste。
- 数值来源模式：calculated_value（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：calculated_from_collection（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`

##### 基本流

###### 未燃化石甲烷排入空气（`unburned_methane_air`）

仅在负责燃气泄漏放空或其它有据非燃烧释放实际含未燃化石甲烷时适用。按实测物种质量或兼容释放气质量与组成计量，不自动等于全部损失气，也不当燃烧CO2当量；其它实际物种另列。缺释放组成证据是不完整，不是零。

- 选定流：未燃化石甲烷排入空气
- 流属性/单位：质量 / kg
- 数量规则：声明责任内实际不重叠归属原生数量/N；cp_emissions。
- 数值来源模式：calculated_value（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：calculated_from_collection（`calculated_from_collection`）
- 采集协议：`cp_emissions`
- 来源：`ghg-product-2011`

###### 化石二氧化碳，排入空气（`fossil_co2`）

仅有据实际实烧燃气产生本燃烧二氧化碳贡献。供应耗用含损失，不是实烧量；泄漏放空其它非燃烧去向另核，未燃甲烷及其它实际释放物种另列基本流，不当燃烧二氧化碳。

- 选定流：化石二氧化碳，排入空气
- 流属性/单位：质量 / kg
- 数量规则：声明期间实际不重叠归属原生数量/N；cp_emissions。
- 数值来源模式：calculated_value（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：calculated_from_collection（`calculated_from_collection`）
- 采集协议：`cp_emissions`
- 来源：`ghg-product-2011`

###### 1,1,1,2-四氟乙烷（R134a），排入空气（`r134a_air`）

仅实际R134a损失，核对设备充注、补加、回收及期末充注；补加量不自动等于泄漏。

- 选定流：1,1,1,2-四氟乙烷（R134a），排入空气
- 流属性/单位：质量 / kg
- 数量规则：声明期间实际不重叠归属原生数量/N；cp_emissions。
- 数值来源模式：calculated_value（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：calculated_from_collection（`calculated_from_collection`）
- 采集协议：`cp_emissions`
- 来源：`ghg-product-2011`

### 过程：专业信息及数字网络（`p_information`）

#### 输入

##### 产品流

###### 未涂布复印纸（`copy_paper`）

仅权益包信息/管理实际纸耗。全部外部原纸收货含采购和捐赠，仅扣未用原纸退货/调出及期末未用库存。已发放文件内含纸及废品/损耗保留为耗用，按calc_paper逐群体核对在制/成品文件结转；有使用时分列油墨、信封及完整外购印刷。

- 选定流：未涂布复印纸
- 流属性/单位：质量 / kg
- 数量规则：声明期间实际不重叠归属原生数量/N；cp_stock_information。
- 数值来源模式：calculated_value（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：calculated_from_collection（`calculated_from_collection`）
- 采集协议：`cp_stock_information`
- 来源：`ghg-product-2011`

###### 云虚拟机计算服务（`cloud_compute`）

实际指定vCPU配置及使用、地域和供应边界；不同硬件配置不能按通用小时等价。

- 选定流：云虚拟机计算服务
- 流属性/单位：计算时间 / vCPU-hour
- 数量规则：声明期间实际不重叠归属原生数量/N；cp_digital。
- 数值来源模式：calculated_value（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：calculated_from_collection（`calculated_from_collection`）
- 采集协议：`cp_digital`
- 来源：`ghg-product-2011`

###### 互联网数据传输服务（`network_data`）

实际会员通信数据；声明十进制GB及供应覆盖，另披露终端和存储缺口。

- 选定流：互联网数据传输服务
- 流属性/单位：数据量 / GB
- 数量规则：不重叠归属的清单传输十进制GB/N，原始传输bytes仅除1,000,000,000一次，已换十进制GB则直接用。已每参考GB不再除N；供应原生单位换算仅用于供应展开，不重定义清单GB；cp_digital。
- 数值来源模式：calculated_value（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：calculated_from_collection（`calculated_from_collection`）
- 采集协议：`cp_digital`
- 来源：`ghg-product-2011`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：专业代表及网络参与旅行（`p_representation`）

#### 输入

##### 产品流

###### 经济舱航空客运服务（`air_travel`）

实际承担的经济舱服务旅行；记录路线、距离约定、舱位和用途，其它舱位独立列卡。

- 选定流：经济舱航空客运服务
- 流属性/单位：客运量 / passenger-km
- 数量规则：声明期间实际不重叠归属原生数量/N；cp_travel。
- 数值来源模式：calculated_value（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：calculated_from_collection（`calculated_from_collection`）
- 采集协议：`cp_travel`
- 来源：`ghg-product-2011`

###### 铁路客运服务（`rail_travel`）

实际承担的铁路服务旅行、列车/地域/电力或柴油牵引，匹配供应覆盖。

- 选定流：铁路客运服务
- 流属性/单位：客运量 / passenger-km
- 数量规则：声明期间实际不重叠归属原生数量/N；cp_travel。
- 数值来源模式：calculated_value（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：calculated_from_collection（`calculated_from_collection`）
- 采集协议：`cp_travel`
- 来源：`ghg-product-2011`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_separate | bundle and distinct outputs | 先追踪直接资源，按实际功能细分会籍、出版、培训、认证、会议、咨询和资助项目。同一法人内的雇主/工会责任也须拆分。 | un-cpc3-95120; ghg-product-2011 |
| a_driver | shared resources | 逐资源采用经证明能解释其消耗的因果性计量/工作负荷/房间面积时间/职员任务工时份额。跨全部共同用户和产出，份额合计为一。保留失败任务、闲置待命和免费/终身会员，不得通过已计费工时消除负荷。 | ghg-product-2011 |
| a_class | class and federation | 先追踪直接类别权益；仅当合理解释供应时，才按权益暴露时间分配不可拆分集体代表负荷。不同权利须分账或有证据权重，不能由会费推导物理等价。联合会与分会同一任务仅计一次。 | rsc-classes; ghg-product-2011 |
| a_fallback | unresolved common processes | 无法支持因果/物理分配时，披露有理由的其它关系；仅剩余共同负荷可采用服务净收入分配。排除与提供产出无关的代转资助/税/捐赠，并测试替代驱动。货币只是分配键，不是交换UUID或服务分母。 | ghg-product-2011 |
| a_assets | facilities and equipment | 逐配置资产按期间使用量/正的全寿命使用量，采用同一驱动，再乘服务份额，覆盖所有用户、闲置期间和寿命终结。记录累计份额、剩余部分及修订寿命。不逐年全额重复制造，累计不重叠份额不超过一，资产闭账核对为一。建筑采用一致全寿命面积时间，不假定通用寿命。 | ghg-product-2011 |

本清单为归因型服务清单。代表、协商成果、志愿工时、声誉及折扣资格不会自动形成物质共产品、避免旅行抵扣或负排放。志愿工作驱动实际服务资源时纳入资源/任务台账，不虚构人的代谢或工资流。来源未建立通用资源强度或类别权重。

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_membership | p_membership | 已交付权益 | 会籍登记 | 匿名账户键；类别；权利；有效起止；暂停；重叠；Y；分会关联 | 核对获准权利及有效服务访问，登记去重；天数裁切至年度区间 | Item(s); day | 每次变更及年末 | 完整声明年度 | 同类别全部纳入分会/账户 | 每参考流 | 已核对名册、权利目录及保护隐私的变更/关闭记录 |
| cp_utilities | p_support | 电力热量厂门水及配送 | 表计供应源网络平衡 | 各资源；表计日期读数原生单位；电压热状态；各源出厂及密度状态；全用户交付；网络进出；损失；期初末网络存量；源至用户贡献分配；实际配送阶段及正R 交流电表编号、地域、电压、供电路线、电网组合、供应商覆盖范围及按来源拆分的互斥 kWh 读数 | 各资源独立核对，同期兼容单位状态下闭合全来源全用户水网络平衡后归属厂端，体积质量与原生参考另桥。不得无据密度产率或交付等于出厂，完整交付与厂门配送覆盖互斥 用电表及合同证据分别核对电网购电、专线购电和自发电。仅对符合中国低于 1 kV 用户侧电网消费组合的供电使用所选身份。 | kWh; MJ; kg; m3 | 每月及期末 | 同年度及匹配供应网络平衡，尾部另列 | 负责办公终端会场及相关共享管网全部用户来源出口 | 每参考流 | 表计源运营平衡、密度状态、全用户源分配、R阶段及缺数证据 |
| cp_stock | p_support | natural_gas; refrigerant_input | 实体库存台账 | 物种及单位、燃气状态与热值、期初末库存、外部收货及未用退回或转出、设备充注、外源未用冷媒批次与单独回收库存。逐资产及原批次的初充量、未覆盖制造阶段、群体使用量、全寿命使用量及历史份额。 | 分别核对燃气耗用与排放。冷媒采用专门的外源供应及实物释放台账，内部调拨抵消，回收物不得计入外源未用库存。仅采集 p_support 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。实物充注与 calc_refrigerant 中的全寿命制造份额分账。 | kg; MJ | 收货/使用及期末 | 同年度 | 负责库房、办公及设备 | 每参考流 | 盘点、供应规格、平衡核对及缺数标志 |
| cp_stock_information | p_information | copy_paper | 实体库存台账 | 原纸等级与单位、期初末未用库存、外部收货含捐赠及未用退入、互斥未用退回与调出、期初末在制和成品文件内含纸量、各群体损耗交付和处置 | 分别核对原纸、在制和成品库存的收货、耗用与结转。内部调拨抵消。已发文件不作未用退回。仅采集 p_information 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | kg | 收货/使用及期末 | 同年度 | 负责库房、办公及设备 | 每参考流 | 盘点、供应规格、平衡核对及缺数标志 |
| cp_digital | p_information | 计算与传输 | 供应商遥测 | 工作负荷标识；配置；vCPU小时；十进制GB；地域；日期；存储/终端电力；供应覆盖 | 导出实际使用及覆盖，分离存储、计算和传输；缺失终端/保存贡献增列原子行 | vCPU-hour; GB | 每月/工作负荷 | 同年度及分配保存尾部 | 实际供应地域、分会及终端 | 每参考流 | 原生用量日志、覆盖矩阵及重叠检查 |
| cp_travel | p_representation | 服务旅行 | 行程台账 | 用途；任务；日期；路线；人数；方式；舱位；牵引；距离约定；供应覆盖 | 将票据与参与/任务核对，保留实际距离；实际汽车、住宿及货运须另列具体卡 | passenger-km | 每次旅行 | 同年度任务，含筹备/终止 | 负责旅行及声明的必要访问边界 | 每参考流 | 票据、用途、人数及路线证据 |
| cp_assets | p_support | 笔记本及其它资本份额 | 资产寿命台账 | 配置资产；数量；制造边界；购置日；全寿命驱动；期间驱动；全部用户；累计份额；剩余；维护及寿命终结 | 盘点实际资产，以同一驱动证明正的寿命，核对累计分配；寿命变化时修订剩余分配 | Item(s); native driver | 年度及更换 | 期间加全资产寿命基准 | 资产全部用户，非仅会籍 | 每参考流 | 资产清单、寿命依据、共享用户台账及处置证据 |
| cp_waste | p_support | 分选纸剩余垃圾及场址生活污水 | 实测转移及点位收集负荷平衡 | 流及排放厂点；实际体积状态质量；逐物种浓度单位及元素化合物基准；日期；收集泄漏分流；渗入其它混入；期初末存量；R功能阶段；处理覆盖及全用户因果份额 | 废物分称；场址污水与运营厂进水独立计量，闭合收集体积及逐污染物负荷。兼容实测体积乘浓度并换单位得各股负荷，不把渗入加作场址排量，不等同场址m3与厂kg；建立原生数量组成及全用户处理分配，缺桥不完整非零 | kg; m3; pollutant-specific concentration/load units | 每转移每月 | 同期及分配处置尾部 | 实际排放点、全部收集贡献及下游接收厂 | 每参考流 | 称重收集处理记录、各点股体积浓度、负荷去除库存平衡、R覆盖分配证据 |
| cp_emissions | p_support | 实烧燃气CO2、未燃物种和冷媒损失 | 实测平衡 | 燃料碳；实际氧化比例；燃气用量；设备期初/末充注；补加；回收/转移制冷剂；日期 ；燃气供应耗用与实烧质量能量；泄漏放空其它非燃烧量去向；实际组成物种分数及单位状态| 燃料碳平衡或核实燃烧模型；设备及外部转移制冷剂平衡，区分存储、回收和释放 ；供应与实烧分核，损失保上游，各实际未燃物种实测，未知量组成不得默认零或全烧| kg | 补充/事件及年末 | 同年度 | 仅自有燃烧及受控设备 | 每参考流 | 燃料分析/模型来源、维护、回收记录及平衡 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_entitlement | membership_output | 本PCR作者定义年度报告约定：N = 同类别同年度内去重的有效权益天数总和/Y。相同权益的重叠续期/账户不得重复天数。 | cp_membership; Y | 正且有限的权益年；参考产出为1 Item(s) | |
| calc_normalize | all inventory rows | 对各非参考行：归属量 = 原生期间量乘有记录的服务/类别份额；归一化量 = 归属量/N。参考产出保持1 Item(s)，保留各行分子单位。 | cp_membership; cp_utilities; cp_stock; cp_stock_information; cp_digital; cp_travel; cp_assets; cp_waste; cp_emissions | 原生单位每参考流 | ghg-product-2011 |
| calc_kwh | electricity | 电表kWh乘3.6得MJ，再分配归一化；供应电力数据集已含相应边界时不额外乘效率。 | cp_utilities | MJ每参考流 | |
| calc_stock | natural_gas | 仅燃气：期初可用燃气+外部燃气收货-期末可用燃气-互斥外部燃气退货转出=耗用，内部抵消，保未用及损失上游供应责任，此S非实烧，按calc_combustion独立分燃烧器与非燃烧量。通用可用库存式不用于refrigerant_input，须按calc_refrigerant外源未用批次算供应，完整物理释放另账；内部回收既非新供应也不抵扣外源供应。 | cp_stock | 归一化前实际燃气kg或MJ | ghg-product-2011 |
| calc_paper | copy_paper | 原纸耗用kg = 期初未用原纸 + 全部外部原纸收货（含捐赠及外部退回未用原纸）- 期末未用原纸 - 互斥的未用原纸外部退货/调出，内部移动抵消。已发给会员的印刷文件及废品/损耗保留为耗用。另设在制/成品文件内含纸台账：将期初结转的既有供应负荷转给负责的已交付群体，将期末未来群体负荷递延，不当作新取得原纸，也不删除实际领用。失败印刷/损耗按责任分配；原纸耗用及内含纸期初/末状态与各群体仅桥接一次。未用原纸及未来在制/成品负荷保留给后续群体。交付和文件处置由负责群体/尾部计一次，不将已发文件作为未用原纸扣除，也不在取用期初结转时重复历史供应。所得群体归属纸供应仅除以N一次。 | cp_stock_information; raw-paper ledger; embodied WIP/finished-document ledger; cohort and loss records | 每参考流归属纸供应kg，附实体库存及跨期负荷核对 | |
| calc_tail | cloud_compute, network_data, laptop_supply, waste_paper, waste_residual, wastewater | 服务负责的筹备、保存及处置仅一次分配至原始群体，区分当前观测使用及有证据未来尾部。持续维护尾部台账，修订剩余估算时不重复已发生历史量。 | cp_digital; cp_assets; cp_waste; cp_membership | 每参考流不重叠寿命及尾部贡献 | ghg-product-2011 |
| calc_combustion | natural_gas; fossil_co2; unburned_methane_air | 供应耗用S=期初可用外源燃气+外部收货-期末未用燃气-互斥未用外部退货转出；泄漏放空等损失仍保上游供应负担。同兼容质量状态边界下，实烧B=S-实测泄漏-实测放空-其它有据非燃烧用途去向，不重复扣S已去除的未用转移。独立燃烧器计量可建B，但须核对同库存去向账。仅用实际兼容低热值桥能量质量，存在非燃烧损失时不把S能量当实烧能量。燃烧化石CO2=B质量乘有据化石碳kg/kg乘实际氧化比例乘CO2/C摩尔质量比。匹配实测或核实适用燃烧因子为替代路径不叠加；净释放因子未含时才扣独立有据捕集保留外送。未燃实际释放按物种实测，或释放燃气质量乘有据物种质量分数并桥兼容组成单位；不默认全部天然气为甲烷，不把未燃气碳变作燃烧CO2。其它实际物种去向各补原子交换，含实际不完全燃烧污染物。损失组成去向未知即不完整，不默认零损失或全烧；负数无法解释平衡需审查不截零。量有限非负、除数正、比例在0–1。供应S、实烧排放和各未燃物种向负责用户阶段各分一次，再仅除N一次。 | cp_stock; cp_emissions; gas stock/burner/leak/vent/fate ledger; actual NCV/carbon/composition/oxidation/molar masses or applicable factor | 每参考流分开的上游燃气原生供应及实际燃烧CO2/未燃物种kg | ghg-product-2011 |
| calc_refrigerant | refrigerant_input; r134a_air | 单一封闭边界：释放kg = 期初游离库存 + 期初设备充注 + 外部游离制冷剂收货 + 设备携带外部流入 - 期末游离库存 - 期末设备充注 - 互斥外部退货/输出/转移 - 边界内有证据的销毁。回收到保留库存及重新充注为内部移动抵消；外送后销毁不再扣一次。缺项、负数或无法解释的残差需审查，不截零，也不按补加自动判泄漏，记录前须佐证实际大气损失。上游R134a供应按外部来源未用批次期初 + 实际外部未用冷媒收货（含采购、捐赠或外部供应再生物）- 外源未用批次期末 - 互斥未用外部退货/转出。无外购时内部回收1 kg既不改外源供应也不改外源未用期末，仍完整保留在独立回收库存及充注释放物理总账。资产清单已含的设备初充供应仅从重叠上游供应中排除，其物理充注仍保留在释放台账。实际供应和释放池分配至同一受益者/期间，各仅除以N一次。仅对制造阶段，在归属前将初充与运行供应拆开。计算运行制造需求时从散装耗用中剔除其中的初充质量。逐设备追溯含往期安装的初充，M_init_eq = 未覆盖初充kg × u / L。仅计资产供应未含的制造阶段。已含群体份额的使用量u与全体受益人全寿命使用量L采用同一驱动，含已归属闲置责任，L有限且为正。要求0 ≤ u ≤ L，累计份额不超过1，保留历史份额，退役时闭合至1。运行补充与操作损失按实际责任另行归属。各未覆盖制造阶段按 M_init_eq 或已归属运行kg匹配各自供应商参考量缩放，仅除以N一次。初充制造不得整笔归入安装期，也不得另加实物量。库存、安装、运输、释放和处理仍按各自实际事件边界记录。历史或寿命证据不足须复核。 | cp_stock; cp_emissions; equipment and external-origin batch ledgers; 初充及设备使用历史 | 每参考流分别的耗用供应kg及大气释放kg | ghg-product-2011 |
| calc_supplier | all inventory rows | 每项外购服务或背景数据集记录正原生参考量R、原生单位、产品/配置、功能及覆盖生命周期阶段、供应边界、地理及年份。将归属前景需求通过可追溯桥接换成相同原生单位，所需数据集倍数 = 换算后归属需求/R。若前景需求已经每参考流归一化，不再除以N。使用期间总需求时，类别份额与除以N仅执行一次，在原生参考缩放之前或之后均须结果一致。每100客公里、每1000 GB或每指定服务器年的数据集须保留其R及配置，不假定R = 1，也不将GB、存储GB月、vCPU小时及普通小时等同。记录十进制/二进制字节约定、实际时间区间及供应商配置桥接。无桥接则不可用，不虚构换算。云计算与网络卡不自动覆盖存储：保留记录时按原生容量时间基准增列具体存储服务行。 须有限R > 0及有限非负兼容需求；缺R、功能配置阶段或换算证据时贡献不可用且不完整。 | all linked protocols; actual supplier R/unit/function/configuration/stages; traceable conversion | 每参考流无量纲供应数据集倍数 | ghg-product-2011 |
| calc_water | tap_water; water_distribution | 同管网期间兼容实测单位状态：各源出厂总和+网络流入+期初存量=全用户交付总和+网络流出+损失+期末存量，内部循环抵消。逐源识别贡献并向全部用户/出口归生产损失责任，不仅本组织。体积仅依各股实际兼容密度换质量，此非配送产率。仅共同损失分摊有据、无网络流入流出且网络存量无变化且全用户交付为正时可用单源比例：归属厂量=源出厂量乘负责用户交付/全用户交付。多源或变库存须实际源用户平衡贡献矩阵，不套简式。剩余服务类别份额一次、匹配正R缩放及仅除N一次。缺失配送按实际交付体积原生R覆盖计一次；完整交付服务与相同厂门配送构成互斥，含已覆盖损失水。缺来源全用户损失库存密度桥即不完整，不猜交付等于生产、产率1或密度1000。 | cp_utilities; source/all-user/network stock-loss balances; density/state; causal attribution; native R | 每参考流分开的厂门kg与配送原生需求 | |
| calc_wastewater | wastewater | 场址排放点与厂入口分开。实际兼容体积状态及期间下：场址输入总和+渗入+其它混入+期初管网存量=厂进水+收集泄漏分流+期末存量。各股独记，场址8 m3加渗入2 m3不将场址变为10 m3或10 t。每指定污染物k的各股负荷L(j,k)=实测体积乘该股兼容实测浓度并显式换单位；仅同物种及元素/化合物基准求和，独立跟踪收集和厂点的去除转化、损失、增加及存留负荷。不用场址浓度乘混合厂体积。实际收集组成须桥供应原生单位功能阶段及全用户因果处理责任，保渗入资源但不改称场址排放。场址m3不等厂kg，不默认密度或未决次级质量换算。排完整供应已含处理，归不重叠贡献并仅归一一次；缺点位负荷原生证据不完整，不得按零处理。 | cp_waste; point-specific volumes/concentrations/species; collection and pollutant-load balances; supplier R/stages and allocation | 每参考流场址污水m3及独立桥接的原生收集处理需求 | |

### 供应商参考量与单位桥接

完整正原生参考量、配置阶段桥接及一次归一约束见calc_supplier；缺证据时贡献不完整。

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_entitlement | reference and N | 权利、类别、有效天数、Y及合并可核对，不用财务或出席代理分母。记录实际可用性降低及暂停。 | cp_membership和权益目录 |
| dq_resource | all inventory rows | 实际发生、原始数量、供应范围、单位、换算、驱动、覆盖/缺口及分子单位可追溯；缺失/有条件不等于零。 | 全部关联协议及覆盖矩阵 |
| dq_time_geo | all supplied contributions | 对齐服务年份及地点；区分当前一手记录、代理、旧年数据、未来保存模型和地域替代。 | 供应商/年度日志、代理评估及不确定性登记 |
| dq_complete | support and tails | 独立产出、全部用户、资产、库存、闲置能力、失败任务、处理及保存群体仅核对一次；声称完整前补列实际未展示原子行。 | 分配、库存、资产、尾部及废物台账 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_reference | membership_output | 要求一个关联的1 Item(s)产品产出、完整权益定义及正有限N；未核实UUID明确不可用。 | un-cpc3-95120 |
| v_power_scope | electricity | 所选 UUID 不得用于中国低于 1 kV 用户侧电网消费组合以外的供电，包括自发电。按来源核实数量和覆盖证据后方可合并负荷。 |  |
| v_class | cp_membership | 不兼容权益、个人/机构单位或不完整期间无明确不重叠构成模型时不得混合。财务转移及活动出席不能代替已交付权益时间。 | rsc-classes |
| v_dimension | all inventory rows | 全部采用同一每参考流分母及原生分子单位；电量MJ换算为3.6，不虚构密度、热值、资产寿命或强度。 | ghg-product-2011 |
| v_overlap | all processes | 核查供应商/构成、分会/联合会、类别/产出、库存/耗用和已发生/未来尾部重叠；全部共同用户的相关份额可核对。 | ghg-product-2011 |
| v_identity | all inventory rows | 仅使用直读确认匹配UUID及正式中文显示名。件数、质量和能量属性不验证服务/产品身份。缺失或冲突候选需标记，不按检索排名选择。 | un-cpc3-95120 |
| v_limits | published dataset | 声明覆盖、缺失流、代理、寿命/尾部不确定性；科学/方法及服务身份批准独立于机械检查。不自动声称等价或专业/政策成果。 | ghg-product-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一项声明类别和年度的专业组织会员服务前景清单。 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 在权利、地域、年份和边界匹配时，作为购买/使用明确专业代表及信息/网络权益包的归因研究输入。 |
| excluded_use | 所有专业团体或类别的通用系数；雇主/工会服务；独立教育/医疗/住宿/文化/体育产出；政策成功、职业成果或避免排放；以货币计的物料身份。 |
| required_metadata | 全部参考限定；N/Y及名册核对；有效权利；阶段边界；供应商原生引用；分配驱动；库存/资产；渠道/访问责任；服务及记录保存期。 |
| required_quality_disclosure | 未核实的服务/其它流身份；不匹配供应范围；部分覆盖/代理；未来尾部和寿命假设；集体/公共利益归属；类别构成、不确定性、失败/闲置负荷。 |
| update_trigger | 权利、类别范围、专业职责、合并、供应/技术、地域、年度名册、分配驱动、资产寿命或保存义务变化；新身份/来源证据使假设失效。 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-95120 | official_guidance | 联合国统计司，CPC 3.0，95120子类及95大类解释说明，2025；https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 专业/学术功能及相邻类别排除，不是环境强度因子。 |
| rsc-benefits | official_guidance | 英国皇家化学学会，会员权益，访问2026-12-14；https://www.rsc.org/membership/benefits | 专业网络、支持、信息和可选权益的一手实例；不提供通用数量，不限定化学范围。 |
| rsc-classes | official_guidance | 英国皇家化学学会，会员类别，访问2026-12-14；https://www.rsc.org/membership/membership-categories | 不同会员权利/类别支持显式限定，不提供通用类别权重。 |
| ghg-product-2011 | standard | WRI/WBCSD，《产品生命周期核算和报告标准》，2011，第6–9章；https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 服务规模/持续期/质量、过程图、披露边界和分配层级；本PCR更广的资源/资产/保存实现是显式适配，须有研究特定证据。 |
