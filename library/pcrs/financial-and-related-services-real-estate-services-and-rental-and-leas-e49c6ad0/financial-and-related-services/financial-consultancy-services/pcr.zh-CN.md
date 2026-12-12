---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.financial-consultancy-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 受托出具的书面并购财务公平性意见

## 1. 范围与适用性

本规则适用于公司委托不同机构的财务顾问，向指定决策机构出具的一份针对特定问题的书面财务公平性意见。指定决策机构可以是董事会或特别委员会。委托须明确拟议并购、所涉对价问题及意见所针对的利益相关方、决策机构和所需书面交付物。须有记录证明该机构已接收注明版本的意见，并为声明用途验收，方可计数。单独签约的顾问可能兼任其他角色或有已披露的利益关系。须记录相关关系，并区分出具该份意见所用资源与其他角色所用资源。评价对象是截至交付的顾问服务。

City Office REIT 的最终并购委托书将 Raymond James & Associates, Inc. 列为受聘财务顾问。该顾问于 2025 年 7 月 23 日向董事会口头陈述意见，另以日期同为该日并致董事会的书面意见予以确认。附件 C 收录该书面意见，并记录顾问方委员会批准交付。委托书记载董事会在审议中使用了该意见，公司已在意见交付时支付单独列明的固定费用。书面意见与口头陈述属于同一委托任务。附件 B 收录 JLL Securities 的另一份意见。已披露的贷款、其他顾问和融资角色、财务利益及另设的以资产出售或并购交割为条件的费用，分别反映不同关系与活动。发行人于 2026 年 1 月 9 日报告并购实际完成、信贷协议项下债务解除。意见的交付早于这些事件数月。公开记录证明一项可单独识别的顾问服务已完成，其内部资源使用及供应商边界仍待核实。

CPC 3.0 子类 71591 涵盖与并购相关的财务顾问服务。本规则仅覆盖上述较窄的书面意见路线。排除交易安排、谈判及执行（71511）、企业融资和资本筹措（71512）、有关估值或支付方法的财务管理咨询（83112）、另行委托的资产评估、承销、税务或法律意见、持续投资建议、一般市场情报、董事会决策及其执行，以及相关主体或资产的运营。为该限定意见开展的内部分析纳入顾问服务。生命周期记录明确引用资料及其覆盖范围，不复述财务模型、结论、交易条款或数值。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.financial-consultancy-services |
| classification_refs | CPC 3.0 71591 财务咨询服务，范围较窄 |
| covered_products | 受委托出具、针对特定问题并注明版本的书面并购财务公平性意见，交付指定公司决策机构并经其验收 |
| excluded_products | 交易安排、执行和融资、管理意见、独立资产评估、税务和法律服务、投资决策及基础资产运营 |
| representative_product | 对一项声明的顾问委托、拟议交易范围及指定决策机构出具的一份已验收最终书面意见 |
| production_route | 界定委托并准备获准使用的输入 → 开展及复核范围内分析 → 批准、陈述并交付书面意见 |
| market_state | 以明确的书面意见取得有记录的验收为节点交付的财务顾问服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 向指定的公司决策机构编制并交付一份针对特定问题的书面并购财务公平性意见 |
| How much | 一项可单独识别的委托对应的 1 份已验收书面意见 |
| How well | 将问题、意见所针对的利益相关方、基准日期、范围、局限、角色披露、复核及批准记录与所验收的书面版本核对，确保与委托相符 |
| How long or cycle | 从启动已界定的意见工作起，至书面交付取得验收。分别声明实际服务生产期间、基准日期、版本及验收日期。 |
| reference_flow_link | accepted_fairness_opinion |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的受托书面并购财务公平性意见 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 委托主体及指定决策机构; 顾问与其他相关角色或利益; 委托及意见范围; 意见所针对的利益相关方及问题; 基准日期与经复核的版本; 获准使用的资料覆盖及局限; 批准记录和已验收书面版本; 实际工作场址及期间; 验收证据; 实物清单覆盖及供应商边界 |

原生参考单位为 Item(s)，换算因子为 1。每项单独界定且已验收的书面委托计一次。对同一范围的口头陈述、重复审议、更正或副本均属于一项产出。另一份意见须有自身可识别的委托、顾问角色、交付及验收证据，方可单独计数。并购完成及附条件付款事件均不改变产出计数。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_opinion_count` | accepted_fairness_opinion | 物品数量 | Item(s) | 采用 cp_acceptance 对匹配的书面意见及验收范围计数一次。同一范围以替代版本取代旧版，另行委托的意见单独识别。 |
| `measure_electricity` | intake_electricity, analysis_electricity, delivery_electricity | 能量 | kWh | 按场址与时段使用实测或以物理量归属的供电量。关联数据集要求时按 1 kWh 等于 3.6 MJ 换算，并核对设施、设备和供应商覆盖。 |
| `measure_data_room` | opinion_data_room | 工作空间使用与时间的乘积 | workspace·day | 按相符的供应商单位汇总有记录的可归属活跃工作空间天数。对同一工作空间和日期核对并行权限及重复日志。用户数和订阅价格不能计量该交换。 |
| `measure_storage` | opinion_object_storage | 占用数据量与时间的乘积 | GB·h | 汇总有记录的实际占用十进制 GB 与实际小时数的乘积。副本计量应与供应商覆盖一致。容量、传输量和账单总额均不能表征实际占用量与时间乘积。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 公司决策机构委托出具一份边界明确的书面财务公平性意见，顾问可获得用于该意见的获准资料。 |
| starting_condition_role | 识别委托、不同机构的顾问与接收方，以及获准资料边界。将既有交易和公司记录作为证据输入，纳入仅为该意见所做的准备及使用。 |
| product_classification_scope | 针对特定问题受委托出具的并购财务公平性意见，直至交付并获得指定公司决策机构有记录的验收 |
| recursive_input_rule | 供应商与内部团队使用同一意见标识。每项外购的意见专项组成只关联一次。将供应商清单与顾问活动及外购组成已覆盖的交换核对。 |
| upstream_dataset_requirement | 关联数据集前核对实际设备配置、服务范围、时段、地域及计量单位，并识别已反映的共用基础设施、场所、电力、网络、副本及支持。 |
| disclosure | 声明实际委托、期间及场址、接收方、顾问和供应商角色、已知重叠、交付版本及证据缺口。另行说明验收后的资料保留义务。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_intake` | mandate_intake | 纳入意见专项委托设置、披露与利益冲突记录、获准资料接收、必要澄清和工作计划。排除既有常规财务记录和交易材料的原始生产。对公用数据服务，仅纳入为该意见新增的访问、调取或准备。 | `unsd-cpc3-71591`, `city-office-proxy-2025`, `ec-pef-2021` |
| `sb_analysis` | opinion_analysis | 纳入顾问方对输入的复核、针对所界定问题的工作、有记录的内部质量检查及可归属的更正。区分谈判、主体层面的管理协助、融资和其他意见。共用投入采用任务记录和相符的供应商范围。 | `city-office-proxy-2025`, `city-office-raymond-annex-2025`, `ec-pef-2021` |
| `sb_delivery` | opinion_delivery | 纳入书面意见编制与批准、可归属的陈述、受控移交及更正，直至接收方验收最终版本。排除公司机构自身审议及决策、公开委托书的制作或分发、交易签署及交割以及之后的运营。 | `city-office-proxy-2025`, `city-office-raymond-annex-2025`, `city-office-close-2026` |
| `sb_financial_context` | 所有阶段 | 交付费用、另行附条件的报酬、投资头寸、贷款、并购对价和融资结算均不计入实物交换。费用说明和直接资源记录可为范围和完成情况提供证据。清单及分配须有实物活动数据。 | `city-office-proxy-2025`, `city-office-close-2026`, `ec-pef-2021` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| mandate_intake | 意见委托及资料接收 | required | 自启动委托范围内的工作起 | 界定角色、范围、获准输入覆盖并建立工作记录 | 有日期的意见委托及接收记录 |
| opinion_analysis | 意见专项分析与复核 | required | 直至完成意见分析与检查，含可归属的返工 | 编制和复核分析，并记录范围局限 | 关联的分析与复核活动记录 |
| opinion_delivery | 书面意见批准、交付及验收 | required | 直至书面意见得到有记录的验收 | 批准及交付限定意见并记录验收 | accepted_fairness_opinion |

如有其他重要交换，须按实况记录，如可归属的设施使用、独立供应商的市场数据或分析服务、实际网络传输、托管算力、按实际方式区分的出行路段、印刷服务、包装及处理。为每项实际原子交换匹配范围、采集方法及来源。单独记录共用订阅、出行和设施的归属方法，并核实关联托管服务中的实物覆盖。认定不适用须有证据证明交换未发生。缺失或不匹配的计量应记录为清单缺口。

### 过程：意见委托及资料接收（`mandate_intake`）

#### 输入

##### 产品流

###### 意见接收阶段用电（`intake_electricity`）

纳入服务方界定委托、准备访问与接收资料所使用的已确认低压电力。

- 选定流：低压电力
- 流属性/单位：能量 / kWh
- 数量规则：按供电实际场址及工作期间汇总实测或以物理量归属的资料接收用电量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_intake_power`
- 来源：`ec-pef-2021`

###### 意见专项资料室使用（`opinion_data_room`）

已有记录且使用范围未被其他关联供应商交换覆盖时，纳入可单独归属至该意见的托管数据工作空间使用。

- 选定流：托管虚拟资料室访问服务
- 流属性/单位：工作空间使用与时间的乘积 / workspace·day
- 数量规则：汇总可在证据上归属至该意见且供应商覆盖相符的活跃工作空间天数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_data_room`
- 来源：`ec-pef-2021`

### 过程：意见专项分析与复核（`opinion_analysis`）

#### 输入

##### 产品流

###### 意见分析用电（`analysis_electricity`）

纳入服务方场址开展所覆盖的资料复核、分析及可归属的质量检查所用的已确认低压电力。

- 选定流：低压电力
- 流属性/单位：能量 / kWh
- 数量规则：汇总实测或以物理量归属的用电量，核对单独的设备估算、办公电路及供应商覆盖。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_analysis_power`
- 来源：`ec-pef-2021`

###### 可归属的意见分析工作站（`advisory_workstation`）

顾问实际为该意见使用台式工作站，且关联设备或设施供应未覆盖制造负荷时，纳入相应的制造份额。

- 选定流：台式工作站
- 流属性/单位：物品数量 / Item(s)
- 数量规则：将实际台数乘以有记录的意见专项活动小时数，再除以有证据且为正数的寿命期活动小时总数。单独记录运行用电。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_advisory_workstation`
- 来源：`ec-pef-2021`

###### 单独供应的意见专项对象存储（`opinion_object_storage`）

在资料室或其他关联数字服务之外另行供应时，纳入用于临时工作文件且边界相符的托管对象存储。

- 选定流：托管对象存储服务
- 流属性/单位：占用数据量与时间的乘积 / GB·h
- 数量规则：按供应区域与时段汇总符合隐私要求的占用计量。各已纳入的副本和时段仅计一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_opinion_storage`
- 来源：`ec-pef-2021`

### 过程：书面意见批准、交付及验收（`opinion_delivery`）

#### 输入

##### 产品流

###### 意见交付用电（`delivery_electricity`）

纳入顾问在定稿复核、陈述、传送或修订直至验收时使用的已确认低压电力。

- 选定流：低压电力
- 流属性/单位：能量 / kWh
- 数量规则：汇总交付阶段实测或以物理量归属的电量，剔除已归属至其他阶段或已由供应商覆盖的数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_delivery_power`
- 来源：`ec-pef-2021`

###### 意见交付用纸（`opinion_paper`）

服务方的复核或交付实际使用未涂布办公用纸，且其未被关联印刷服务覆盖时，纳入该用纸。

- 选定流：未涂布办公用纸
- 流属性/单位：质量 / kg
- 数量规则：汇总范围内用纸净质量，采用实测值或基于实际纸张数量、单张面积及有证据的克重换算。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_opinion_paper`
- 来源：`ec-pef-2021`

#### 输出

##### 产品流

###### 已验收书面财务公平性意见（`accepted_fairness_opinion`）

依据与明确范围和版本相符的有记录验收，对匹配的书面意见计数一次。

- 选定流：已验收的受托书面并购财务公平性意见
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_acceptance`
- 来源：`city-office-proxy-2025`, `city-office-raymond-annex-2025`

##### 废物流

###### 弃置的意见用纸（`opinion_paper_waste`）

服务方实际通过有记录的路径弃置范围内未涂布办公用纸时，纳入此分类废物流。

- 选定流：废弃未涂布办公用纸
- 流属性/单位：质量 / kg
- 数量规则：采用称量所得质量或可追溯的归属份额，并关联实际接收处理方式。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_paper_waste`
- 来源：`ec-pef-2021`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_mandate` | 专用工作 | 将书面意见专项工作，包括可归属的返工和口头陈述，直接归属至同一委托。优先依据有记录的活动细分不同书面意见、安排服务、评估和融资。 | `city-office-proxy-2025`, `city-office-raymond-annex-2025`, `ec-pef-2021` |
| `alloc_shared` | 共用计算资源、工作空间、设施和出行 | 使用与计量资源匹配且有证据的物理驱动量，例如设备实测电量、用于资产份额的设备活动小时、带服务房间的占用面积时间，或由出行记录支持的共用行程份额。核对各份额与源数量。费用、资产价值、无物理关联的专业工作时长及附条件报酬均不能作为实物分配依据。 | `city-office-proxy-2025`, `ec-pef-2021` |
| `alloc_supplier_overlap` | 数字服务与场址服务共用 | 经核实处于同一服务边界内的供应资源仅归属一次。核对资料室、托管和直接场址计量的重叠。无法确定独立覆盖时保留清单缺口。 | `ec-pef-2021` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake_power | mandate_intake | intake_electricity | 电表及活动台账 | 场址、供电接口、时段、计量边界、千瓦时、范围内份额 | 将实测或基于实物量估计的用电与符合条件的委托和接收活动匹配，并避免与其他阶段重复。 | kWh | 每个适用时段 | 实际委托设置及接收期间 | 顾问实际接收资料场址 | 每参考流 | 电表或设备记录和有日期的活动证据 |
| cp_data_room | mandate_intake | opinion_data_room | 托管工作空间使用记录 | 意见标识、工作空间标识、批准的使用期间、符合条件的活跃天数、供应商服务单位、区域和所含服务 | 核查使用量和相符的服务覆盖，依据可支持的实物基础对共用天数划分意见专项份额并去重。 | workspace·day | 每个符合条件的工作空间使用日 | 意见生产期间的实际使用 | 实际供应商区域及接收方工作空间 | 每参考流 | 供应商范围及有日期的访问覆盖记录，不含客户内容 |
| cp_analysis_power | opinion_analysis | analysis_electricity | 电表及设备活动台账 | 场址、阶段时段、供电和计量边界、千瓦时、共用覆盖 | 将电表读数或实测功率及时长与意见活动匹配，并核对有关边界和共用份额。 | kWh | 每个计量或活动时段 | 实际分析和复核期间 | 顾问及专业人员的实际工作场址 | 每参考流 | 电表及设备活动证据与覆盖核对 |
| cp_advisory_workstation | opinion_analysis | advisory_workstation | 资产及使用登记 | 资产标识、配置、符合条件的活动小时、寿命期活动小时、所含设备范围 | 核实实际设备，按同一基准记录使用及寿命期小时数后再分配制造份额。 | Item(s) | 每台相关设备 | 符合条件的实际工作时段 | 设备实际场址 | 每参考流 | 资产登记、经核实的时长或寿命基准以及供应覆盖 |
| cp_opinion_storage | opinion_analysis | opinion_object_storage | 供应商存储登记 | 意见标识、区域、服务层级、占用 GB、经过小时数、副本和供应商单位 | 导出使用量元数据、匹配实物范围并剔除已由资料室或其他服务覆盖的副本。 | GB·h | 每个实际占用量的计量时段 | 符合条件的实际占用直至验收 | 实际托管服务区域 | 每参考流 | 供应商占用量及覆盖记录 |
| cp_delivery_power | opinion_delivery | delivery_electricity | 电表及交付活动台账 | 场址、时段、供电及计量边界、千瓦时、符合条件的使用和供应商覆盖 | 将最终准备、陈述和移交与所覆盖电量匹配，排除已记录的重复数量。 | kWh | 每个纳入的时段 | 从最终批准至书面交付验收 | 顾问及交付的实际场址 | 每参考流 | 电表及交付记录和重叠核查 |
| cp_opinion_paper | opinion_delivery | opinion_paper | 印制及材料使用台账 | 品级、质量或纸张数量、单张面积、克重、印制任务和供应商范围 | 称量范围内用纸或按实际张数及品级换算净质量，并核对存货、废弃和任何另行供应的印刷。 | kg | 每个纳入的印制任务 | 服务方复核及交付直至验收 | 实际印制场址 | 每参考流 | 纸张规格与实测用量或印制记录 |
| cp_paper_waste | opinion_delivery | opinion_paper_waste | 废弃物处置记录 | 纸张品级、质量、份额、日期、接收运营方及处理边界 | 核实移交质量及份额证据。将保密处置服务范围与同一废物流核对。 | kg | 每次实际处置 | 范围内实际处置直至验收 | 实际产生及接收场址 | 每参考流 | 有数量依据的废弃物及处理记录 |
| cp_acceptance | opinion_delivery | accepted_fairness_opinion | 委托及书面版本交付记录 | 委托标识、顾问、接收方、范围及意见所针对的利益相关方、基准日期、获批准的内部版本、书面交付及有日期的验收 | 将交付的书面版本与董事会或委员会接收及声明用途的有记录验收核对。保留访问权限允许的记录引用。 | Item(s) | 每个已验收范围一次 | 从限定委托至交付验收 | 顾问与指定公司接收机构 | 每参考流 | 相符的批准版本、接收及验收证据。与意见交付关联的付款可以补充佐证。 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- |
| `calc_accepted_opinion` | accepted_fairness_opinion | 对具有匹配接收方和验收记录的每项独立范围书面意见计数一次。同范围的口头陈述及替代版本合为一项。 | cp_acceptance 及相符的已验收版本 | 以 Item(s) 表示的已验收数量 | `city-office-proxy-2025`, `city-office-raymond-annex-2025` |
| `calc_shared_resource` | 共用实物交换 | 将有限的实测总量乘以有证据且符合条件的驱动量，再除以同一时段、资产和活动边界内为正数的驱动总量。检查份额在零与一之间，并核对各归属量和源总量。 | 电表、资产或供应商记录及相符的实物驱动量 | 以交换单位表示的归属量 | `ec-pef-2021` |
| `calc_reference_inventory` | 所有清单行 | 将相容且符合条件的数量归组并核对重叠服务。将各归属总量除以正数且相符的已验收意见数。一份已验收意见的分母为 1 Item(s)，分子保留其物理交换单位。 | 已归属的交换总量及已验收意见数量 | 每参考流的交换数量 | `ec-pef-2021` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_mandate | 顾问和接收方角色 | 记录限定问题、委托、角色及相关披露。隔离其他委托及财务关系。 | 受托范围、获准使用的角色记录、利益披露状态及符合隐私要求的交叉引用 |
| dq_version | 意见及验收 | 将准确的书面版本及基准日期与公司机构和范围匹配，核实为指定用途接收和验收。 | 有日期的接收及验收、界定的委托、批准记录和书面版本引用 |
| dq_supplier | 实物使用 | 记录实际场址、数量、实物驱动量、供应商覆盖及重要排除。区分证据缺失和有依据的缺项。 | 电表及使用记录、供应商范围和经核对的资源台账 |
| dq_privacy | 前景证据包 | 保留约定的标识及覆盖元数据，避免纳入敏感的基础财务记录。财务条款、估值和费用数字与实物清单分开。 | 获准使用的证据索引、访问及完整性记录 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `val_scope` | 适用产品 | 要求针对特定并购受委托出具书面财务公平性意见，并识别利益相关方、问题、顾问及决策机构。在判定适用前区分安排、融资、管理咨询、评估及其他委托。 | `unsd-cpc3-71591`, `city-office-proxy-2025` |
| `val_delivery` | 参考事件 | 要求有日期证据证明接收方已验收相匹配的书面版本，并记录基准日期及范围。单独的讨论、账单、其他意见、交割或附条件费用不足以证明验收。 | `city-office-proxy-2025`, `city-office-raymond-annex-2025`, `city-office-close-2026` |
| `val_roles` | 利益冲突及供应商边界 | 核实每项重要活动的实施方，核对不同委托之间的财务及资源责任。记录已披露的角色或利益，勿仅凭单独合同推定顾问独立。 | `city-office-proxy-2025`, `city-office-raymond-annex-2025` |
| `val_inventory` | 计量及完整性 | 归一化前要求数量有限且非负、单位兼容、产出计数为正数。核对重复实物交换。重要数量、使用率、供应商覆盖或交换身份尚未解决时，不得声称清单完整。 | `ec-pef-2021` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 生产及交付一份经接收方验收、针对特定问题的书面并购财务公平性意见的生命周期清单 |
| downstream_use | 按相符的角色、工作期间、地点及供应商覆盖，对外购意见建模直至验收 |
| allowed_use | 比较证据和边界可比、范围相似的受托意见的环境清单 |
| excluded_use | 投资建议、估值或交易条款基准比较、交易批准、财务、税务或法律建议、资产或发行人足迹及一般咨询声明 |
| required_metadata | 参考流限定信息、委托范围、版本和有日期的验收、角色与供应商覆盖记录、工作期间、地点、清单单位和记录关联 |
| required_quality_disclosure | 利益冲突及角色披露覆盖、资源及供应商排除、实物分配依据、未解决的计量和验收后保留 |
| update_trigger | 所委托问题、范围、接收方、已验收版本、供应方角色、另行供应的服务或重要实物证据发生变更 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-71591 | official_guidance | [联合国统计司 CPC 3.0 释义，2025 年 6 月 30 日，第 391—392 页及相关子类 71511、71512、83112](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=391) | 将并购财务顾问归于较宽的财务咨询类别，并与交易安排、融资及管理咨询区分。 |
| city-office-proxy-2025 | literature | [City Office REIT 最终并购委托书，2025 年 9 月 8 日，董事会审议和 Raymond James 意见，第 52—58 页](https://www.sec.gov/Archives/edgar/data/1593222/000119312525198418/d78875ddefm14a.htm) | 记录实际口头及书面交付、董事会使用、交付费用支付、另行出具的 JLL 意见、不同的附条件费用及已披露关系。 |
| city-office-raymond-annex-2025 | literature | [City Office REIT 最终并购委托书附件 C，2025 年 7 月 23 日 Raymond James 函件，PDF 第 185—188 页](https://d18rn0p25nwr6d.cloudfront.net/CIK-0001593222/b27041f2-9253-40ae-a7e9-fc72ac383625.pdf#page=185) | 核实准确的书面意见、接收方、基准日期所对应的范围及顾问方委员会批准。该附件属于同一最终并购委托书。 |
| city-office-close-2026 | literature | [City Office REIT Form 8-K，2026 年 1 月 9 日事件，导言及第 1.02、2.01 项](https://www.sec.gov/Archives/edgar/data/1593222/000119312526009080/d52082d8k.htm) | 记载之后单独发生的并购交割及信贷协议债务解除。 |
| ec-pef-2021 | method_factor | [欧盟委员会建议 (EU) 2021/2279，附件一第 3 和第 4 节](https://eur-lex.europa.eu/eli/reco/2021/2279/oj) | 支持功能单位、边界、清单及分配原则。未提供该意见的实物用量。 |
