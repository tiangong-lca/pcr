---
pcr_id: pcr.business-and-production-services.legal-and-accounting-services.legal-advisory-and-representation-services-concerning-criminal-law
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
content_maturity: authored_methodology
---

# 美国联邦地区法院外聘指定律师提供的一审刑事辩护

## 1. 范围与适用性

本 PCR 适用于依据美国《刑事司法法》（CJA）获指定的外聘律师，在美国联邦地区法院的一宗非死刑刑事程序中为一名被告提供的辩护服务。同一受任服务提供方自任命生效起连续负责，直至审判完成且法院录入首次在一审层面对该被告所涉指控作出处置的判决。服务提供方可使用其内部辅助人员。被告接受辩护服务，法院作出任命，联邦司法系统负责管理报酬。对提供方已履行的工作及可归属资源建模，纳入有记录但报酬被核减或未申报的工作。

在佛罗里达南区联邦地区法院 1:17-cr-20582-JEM 案中，作出任命的联邦治安法官在后续报告中援引案卷第 13、14 和 18 项，记载联邦公设辩护人退出，以及 Ruben Garcia 于 2017 年 9 月 6 日获指定。该报告记载 11 月 6 日和 7 日的庭审，并记载案件已至量刑。美国联邦最高法院第 20-6486 号调卷申请附录第 28 页刊载的地区法院签署判决载明同一辩护律师，量刑日期为 2018 年 1 月 9 日，判决录入日期为 2018 年 1 月 10 日。本例以录入日为一审截止点。另行登记的上诉及发回程序说明，即使此后诉讼仍然继续，本模型也按该截止点限定服务期间。来源为 `davis-voucher`、`davis-judgment` 和 `davis-appeal`。

治安法官报告列明申报的庭外工时共 85.9 小时，分类包括访谈及会议、材料相关工作、研究与文书起草、出行时间以及调查或其他工作。费用申报单另列庭内费用、出行费用和其他开支。申报额为 13,679.42 美元，报告建议核减申报的庭外工时，建议金额为 9,891.02 美元。这些数值来自费用申报和治安法官的建议。应用原始活动记录归属案件；若建模涉及资金状态，须另行取得审批或付款记录。公开材料未提供出行方式与里程，也未提供能源、材料、废物或数字服务用量。来源为 `davis-voucher` 和 `cja-compensation`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.legal-and-accounting-services.legal-advisory-and-representation-services-concerning-criminal-law |
| classification_refs | CPC 3.0 82110，刑事法律咨询与代理服务（较窄范围） |
| covered_products | 外聘指定 CJA 律师及服务方相关人员，在任命生效后为美国联邦地区法院一案一名被告完成的一审刑事辩护，至录入首次一审判决 |
| excluded_products | 受薪公设辩护人或前任律师的服务、未完成的任命、仅认罪处置的案件及独立咨询、死刑程序、上诉、附带救济程序、发回或重审、民事咨询和认证、单独委托的辩方专业交付、法院、检方、警务、缓刑监督及羁押运作 |
| representative_product | 完成至判决录入的外聘指定 CJA 一审辩护 |
| production_route | 接受任命并接手案件 → 审阅材料及会谈 → 准备与出庭 → 庭审、范围内庭审后工作及适用的量刑程序 → 录入首次一审判决 |
| market_state | 为一名被告提供的辩护已至经核实的判决，服务提供方完成本建模期间的记录结算 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 自外聘 CJA 任命起，为一名被告提供指定辩护，至审判完成并录入首次在一审层面对该被告所涉指控作出处置的判决 |
| How much | 一宗已完成的一审辩护 |
| How well | 将有效任命、一审服务范围、实际履行的工作和对应判决录入事件匹配至一名被告及一个受任服务提供方。以提供方记录核对截止前的工作及例外。 |
| How long or cycle | 自任命生效起至审判完成后首次一审判决录入。计入期间实际可归属的工作和返工。 |
| reference_flow_link | `completed_defense` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的外聘指定 CJA 一审刑事辩护 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 美国联邦司法区及审判路径；去标识的被告和案件标识；外聘 CJA 提供方及人员职责；任命生效及前任律师工作截止；审判及判决录入日期；提供方在截止时的核对；工作场所与出行地域；各项外部服务的采购方；排除阶段及重要清单缺口 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_trial_defense | 参考产品 | 物品数量 | Item(s) | 使用 cp_case 对每个合格的被告、案件和任命组合标识计数一次。提供方资源交换按每参考流表示。 |
| convert_electricity | office_electricity | 能量 | MJ | 保留计量 kWh、供电场址及期间。按 1 kWh = 3.6 MJ 换算归属案件的电量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 在符合条件的联邦地区法院案件中，外聘 CJA 律师对一名被告的一审辩护任命生效 |
| starting_condition_role | 将已有案件材料和证据视为接收的信息。计入新提供方实际接收、调取、审阅及递交材料所做的工作。 |
| product_classification_scope | 较宽的 CPC 3.0 82110 子类内，依所定义审判和任命路径提供的外聘刑事辩护 |
| recursive_input_rule | 对受任服务提供方获得的范围内支持，核对服务责任及实测覆盖。外购支持及其组成交换择一关联、只计一次。委托范围之外的辩护职责或独立专业交付作为单独服务。 |
| upstream_dataset_requirement | 匹配供应商实际过程、地理、技术、参考基准、时间和资源覆盖。标明重要上游覆盖缺口。 |
| disclosure | 采用保护隐私的记录说明提供方与接收方职责、时间边界、场址、资源层级、付款与采购边界及排除依据。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_provider_work | 受任提供方及人员 | 计入实际开展的接手与交接、当事人会谈和访谈、调取和阅读及解释案卷材料、研究和起草或递交案件文书、律师本人联系证人及其他案件工作、出庭和庭审、适用的量刑程序、期间内的提交或传输以及可归属出行。每次实际返工计一次，费用核减时仍保留实际活动。 | unsd-cpc3-criminal; davis-voucher; davis-judgment; cja-compensation |
| b_scope_cutoff | 任命及判决录入 | 从任命生效起，至完成审判后首次判决录入结束。接任律师履职至截止时可纳入。即使同一任命或计费记录持续，也应将任命前工作、录入后的提交和档案留存、上诉、发回及相关程序分别划为独立范围。 | davis-voucher; davis-judgment; davis-appeal; cja-appointment |
| b_procurer | 其他主体与外购服务 | 排除前任律师或受薪公设辩护人的服务、法院及书记员活动、法院设备及场所、检方、警务、羁押及监督。区分律师出庭、出行、数字传输、设备等与接收机构自身的运作。记录每项外部专家、调查员、口译或庭审笔录的委托、批准、交付与付款方。独立专业交付单列；受任提供方为自己采购和使用的符合范围的辅助投入，只有在实际计量范围及责任明确时才可计入，且只关联一次。 | cja-statute; cja-appointment; cja-compensation; davis-voucher |
| b_physical_screen | 环境交换 | 筛查实际办公、远程工作和因案出行、打印、寄送、数字传输及托管、设备使用、供冷或供暖和材料废物。为适用的各交通方式、燃料、制冷剂、外购服务、废物及排放分别新增原子交换。将未实测的供应环节或实物数量标为缺口，并区分有证据表明确无发生的情形。 | davis-voucher; cja-compensation; ghg-product-standard |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| trial_defense | 提供指定的一审辩护 | required | 有效外聘任命、已完成的审判、关联的判决录入及提供方对截止记录的核对 | 提供方综合活动及已完成的辩护产出 | 每参考流 |

### 过程：提供指定的一审辩护（`trial_defense`）

使用同一个任命标识。为案件接手、审阅、准备、开庭及截止核对记录工作阶段、实际场址及可归属资源用量。活动时间和费用申报额用于证明工作已履行，并可支持有实物依据的分配。各环境交换量取自相应记录。

#### 输入

##### 产品流

###### 工作场所用电（`office_electricity`）

计入服务提供方各工作场址的可归属电量及范围内远程工作的用电。核对仪表已经覆盖的设备。

- 选定流：低压交流电
- 流属性/单位：能量 / MJ
- 数量规则：采用直接测量的电量或有依据的计量池份额。将 kWh 换算为 MJ。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依据采集计算（`calculated_from_collection`）
- 采集协议：`cp_power`
- 来源：`ghg-product-standard`

###### 案件用笔记本电脑的制造（`laptop`）

使用时，将可归属的制造投入与运行用电分别计入。为其他用量重要的设备分别添加交换。

- 选定流：笔记本电脑
- 流属性/单位：质量 / kg
- 数量规则：实际配置下实测的笔记本电脑质量，乘以可归属使用量与同一驱动基准下全寿命使用量之比。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依据采集计算（`calculated_from_collection`）
- 采集协议：`cp_device`
- 来源：`ghg-product-standard`

###### 外购电子案卷存储（`hosted_storage`）

使用时计入提供方实际计量的采购量。确认供应商已覆盖的备份，只对该供应清单之外的重要计算或数据传输分别加项。

- 选定流：托管电子档案存储服务
- 流属性/单位：存储容量乘时间 / GB h
- 数量规则：将各时段归属该案的存储容量乘以服务期间内的小时数后求和。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：路径特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依据采集计算（`calculated_from_collection`）
- 采集协议：`cp_storage`
- 来源：`ghg-product-standard`

###### 提供方用纸（`print_paper`）

实际耗纸时计入该案打印、草稿及重印用纸。另行筛查打印耗材及外购寄送。

- 选定流：非涂布办公打印纸
- 流属性/单位：质量 / kg
- 数量规则：采用实测的可归属质量，或将领用张数、单张面积和有据的单位面积质量相乘后换算为 kg。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依据采集计算（`calculated_from_collection`）
- 采集协议：`cp_paper`
- 来源：`ghg-product-standard`

###### 外购小客车出行（`hired_car_travel`）

仅用于有证据确属本案的外购小客车行程分段。实际使用其他客运方式或货运时分别加项。按承运方清单范围核对其运行排放。

- 选定流：受雇小客车运输服务
- 流属性/单位：旅客周转量 / passenger-km
- 数量规则：对各可归属实际路段，将距离乘以对应的本案乘客人数后求和。需要时采用有据的共用行程划分。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：路径特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依据采集计算（`calculated_from_collection`）
- 采集协议：`cp_hired_car`
- 来源：`davis-voucher`; `cja-compensation`; `ghg-product-standard`

###### 提供方自驾车辆用汽油（`motor_gasoline`）

只计入提供方为案件工作驾驶汽油车所用燃料。有实际运行和燃料归属记录时，计入人员自驾且获报销的行程。将上游燃料供应与尾气排放分别关联。

- 选定流：车用汽油
- 流属性/单位：体积 / L
- 数量规则：采用本案实测燃料体积，或用有据的行驶工况及行程对匹配期间的实际车辆耗油分摊。报销金额不能确定燃料用量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：路径特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依据采集计算（`calculated_from_collection`）
- 采集协议：`cp_gasoline`
- 来源：`cja-compensation`; `ghg-product-standard`

#### 输出

##### 产品流

###### 已完成的一审辩护（`completed_defense`）

记录一宗有证据支持、持续至判决录入的服务。计数独立于开庭次数、量刑、案情及结果、工时、费用申报和付款。

- 选定流：已完成的外聘指定 CJA 一审刑事辩护
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_case`
- 来源：`davis-voucher`; `davis-judgment`; `cja-appointment`

##### 废物流

###### 办公废纸（`waste_office_paper`）

计入提供方在服务期间产生的该股废物流。关联有记录的处理，含采购的保密销毁，并避免重复计算搬运或处理。

- 选定流：办公废纸
- 流属性/单位：质量 / kg
- 数量规则：采用单独计量的本案废物量或其占实测废纸批次的有据份额。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依据采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：`ghg-product-standard`

##### 基本流

###### 提供方自驾车辆尾气（`fossil_co2_tailpipe`）

有据时，计算提供方燃烧归属于该案的燃料所导致的化石二氧化碳直接排放。用量重要的甲烷和氧化亚氮排放分别记录。已被运输清单覆盖的承运方尾气留在该运输清单内。

- 选定流：排入空气的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：采用实测数据，或按匹配单位用本案可归属燃料用量乘以对应燃料、地区和燃烧源且有据的化石二氧化碳因子。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：路径特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依据采集计算（`calculated_from_collection`）
- 采集协议：`cp_combustion`
- 来源：`ghg-product-standard`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_case_split | 共用工作及出行 | 将直接工作和直接计量资源归到匹配案件。多案共用或兼具私人目的的活动和行程分段，按与资源具因果关系的任务时间或行程记录划分。即使法院限制报销额或按比例核算，也采用实际记录的活动和出行。 | davis-voucher; cja-compensation; ghg-product-standard |
| a_pool | 共用资源池 | 扣除直接归属后，采用与资源、场址和期间一致且有记录的实物驱动量。按适用性采用计量负荷、与工作量相关的设备使用时数、可比的工位占用时数或按时段计量的存储容量。记录资源池的其他使用者，核对残差并对重要份额开展驱动量敏感性检验。 | ghg-product-standard |
| a_single_output | 服务交付及重叠 | 计一项服务。呈交法院的文书、律师工时、费用核准、费用项目和判决本身属于证据或财务事件。按已记录的采购方只计一次单独外购工作，避免将法院或客户清单计入提供方运作。范围内的更正及重复提交的活动归于原案件标识。 | cja-statute; cja-compensation; davis-judgment; ghg-product-standard |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | trial_defense | 已完成的辩护 | 任命、履行和判决记录链 | 去标识的被告、案件和任命组合标识，提供方职责，生效日，审判发生，判决标识及录入日，任何分立委托或移交，一审区间内活动的核对 | 将任命及辩护活动与录入的一审判决匹配。用受控记录核实律师和服务期间。 | Item(s) | 每次任命或案件事件 | 从任命至判决录入 | 提供方与法院接口 | 每参考流 | 任命记录、提供方完成情况核对、录入的判决及事件证明 |
| cp_work | trial_defense | 活动和采购归属 | 工作日志及范围和采购核对 | 案件标识、执行人职责、场址、日期、阶段、活动分类、实际工时、可得的申报或建议工时、内部工作或外部供应、采购方及供应商范围 | 按有日期的事件匹配实际活动和独立外部服务责任。记录未计费工作，排除其他阶段，单列行政付款状态。 | h | 每次事件 | 从任命至判决录入 | 全部范围内工作场所 | 每参考流 | 经授权的脱敏记录、活动台账及范围匹配 |
| cp_power | trial_defense | 工作地点用电 | 仪表和场所占用或设备用量日志 | 场址、电压、地区、kWh、计量时段、设备覆盖、本案及计量池驱动量 | 匹配实测用电或同一时段内的分项计量和共用记录。 | kWh | 每个计量时段 | 从任命至判决录入 | 提供方场址及范围内远程工作场址 | 每参考流 | 仪表读数或电费账单及驱动量核对 |
| cp_device | trial_defense | 笔记本电脑制造 | 资产和使用记录 | 配置、设备质量、案件用量、有效寿命内总使用量、寿命依据 | 将实际设备与库存或制造商记录以及案件使用记录匹配。 | kg | 每台所用设备 | 案件期间及有据的设备寿命 | 实际设备使用场址 | 每参考流 | 资产和工作记录、制造商或实测配置数据及寿命不确定性 |
| cp_storage | trial_defense | 托管案卷存储 | 供应商用量和覆盖 | 服务、地区、本案存储容量、时段小时数、分配、备份及网络覆盖 | 匹配计量用量和实际供应边界。采用该案的单独用量或核对共用存储资源池。 | GB h | 每个计量或计费时段 | 从任命至判决录入 | 实际托管地区 | 每参考流 | 供应商用量及所含服务层级的元数据 |
| cp_paper | trial_defense | 打印纸 | 耗材及打印记录 | 纸张等级、领用张数、单张面积、单位面积质量、重印、废物及重量 | 单独称量，或以库存、尺寸或单位面积质量证据核对用纸张数。 | kg | 每次运行或领用 | 从任命至判决录入 | 打印场址 | 每参考流 | 打印及称重记录或库存规格 |
| cp_hired_car | trial_defense | 外购小客车出行 | 行程及承运证明 | 案件标识和目的代码、方式、运营方、路段公里、乘客及共用路段划分 | 将实际行程分段与行程单、承运方记录或已核实的距离来源匹配，并区分其他交通方式。 | passenger-km | 每个已完成路段 | 从任命至判决录入 | 实际路线及运营方 | 每参考流 | 实际出行、路段距离及案件出席证据 |
| cp_gasoline | trial_defense | 提供方自驾车辆用汽油 | 车辆、行程及燃料记录 | 车辆类别、燃料、体积、工作路段期间和路线、工况及归属划分 | 将燃料凭据或可归属燃料读数匹配至已完成的案件路段。以实际运行记录核对共用行程。 | L | 每个路段或匹配的用油期间 | 从任命至判决录入 | 提供方自驾路线 | 每参考流 | 核实的车辆和燃料记录、行程及共用行程划分 |
| cp_waste | trial_defense | 办公废纸 | 废纸交运或批次记录 | 场址、品类、质量、本案份额、时间、搬运及接收处理 | 对归属的废纸称重，或计算实测批次中案件份额并核实处理。 | kg | 每个批次 | 提供方在服务期间内产生 | 提供方场址及接收处理 | 每参考流 | 重量证据及对应废物流的搬运和处理记录 |
| cp_combustion | trial_defense | 排入空气的化石二氧化碳 | 排放实测或因子和燃料记录 | 燃料升数、化石燃烧因子及单位、地域、适用性、运行覆盖及因子来源 | 有数据时使用实测燃烧排放，否则将经验证的因子与边界内实际燃料匹配，并保持单位一致。 | kg | 每条在范围内的燃烧记录 | 从任命至判决录入 | 提供方自驾路线 | 每参考流 | 实测排放或有据的适用因子及核对后的燃料记录 |

### 计算规则

| rule_id | 适用对象 | formula_or_rule | inputs | output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_unique_defense | completed_defense | 匹配并去重被告、案件及合格外聘提供方的任命。核实满足完成条件时计一宗。将重复费用申报单、修订及案卷记录关联至同一建模产出。 | cp_case, cp_work | 已完成的参考产出数 | davis-voucher; davis-judgment; cja-appointment |
| allocate_measured_pool | office_electricity, laptop, hosted_storage, waste_office_paper | 从计量池扣除直接归属量及对应的驱动贡献。对于同一资源和期间，将剩余数量乘以案件驱动量与剩余驱动总量之比。核对直接及共用分配、未分配残差与计量总量。以 3.6 为因子将可归属电量由 kWh 换算成 MJ。 | cp_power, cp_device, cp_storage, cp_waste, cp_work | 可归属环境交换 | ghg-product-standard |
| sum_one_service | 所有清单行 | 对单一合格案件服务期间内分别识别的各项可归属交换求和。分别保留各交换的实物单位，以一个已核实产出为分母。保留具体资源计算，并注明未解决的覆盖范围。 | cp_case, cp_work, 可归属交换量 | 每参考流的数量 | ghg-product-standard |

### 数据质量要求

| requirement_id | 适用对象 | requirement | evidence |
| --- | --- | --- | --- |
| dq_completion | 任命和一审完成 | 核对相符的委托、角色、时间、审判及判决记录，以及提供方对服务截止的核对。未开展、已换出或仍在进行的辩护不符合条件。历史公开资料可证明运营活动，但提供方清单可能不完整。 | 任命和案卷、案件阶段台账及脱敏的提供方记录 |
| dq_money | 工作及费用申报状态 | 分别记录实际履行的活动、申报额、建议额、核准额及已支付额。核对人员、采购责任及全部已知的活动调整，避免将费用类别当作实物资源数据。 | 工时及费用记录、真实的报销审批或付款凭据（如有）、行程及供应商凭据 |
| dq_coverage | 实物交换 | 确认实际工作场址、运输运营方和方式、公用资源、设备、数字服务供应商、用纸、递送、废物流及直接排放。区分有证据为零、范围外和未知。对共用资源池保留分子、分母、期间、计量总量和残差。 | 同期计量及日志、供应和伙伴记录、有依据的缺口 |
| dq_privacy | 案件记录保密 | 交换记录及公开数据集不得包含受保密特权保护的沟通内容、案件实体问题、诉讼策略细节、可识别身份的文件或敏感地点的精确信息。按适用的访问控制保留去标识的键、概略事件编码、数量、分配依据和最少的核验元数据。 | 授权访问、受控可追溯性及已审阅的去标识摘录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_provider | 服务适用性 | 要求一个外聘 CJA 提供方在一宗美国联邦地区法院非死刑案件中对一名被告的任命有效，已完成审判且与判决录入匹配。确认任命至截止阶段提供方和职责范围相续，并披露前任律师的工作、单独委托及边界外阶段。 | unsd-cpc3-criminal; cja-appointment; davis-voucher; davis-judgment; davis-appeal |
| v_reference | 参考数量 | 在任命、提供方核对及一审判决证据中使用相同的去标识键。每个键计一宗一审服务，提交、出庭、重复提交及付款均不得另行计数。 | davis-voucher; davis-judgment; cja-compensation |
| v_inventory | 环境证据 | 每项重要且适用的交换须有可追溯的实物或服务活动数据，并核验归属、供应链重叠及单位。拒绝仅凭工作时数、日期间隔、计费表、报销额或货币金额推得的数量。分别报告数量和身份缺口。 | davis-voucher; cja-compensation; ghg-product-standard |
| v_confidentiality | 信息披露和来源 | 核实授权审查人可在无需公开客户信息、非公开发票或诉讼材料的情况下验证案件匹配及实物数量。核验限制、尚未覆盖的资源及获准披露的依据。 | cja-disclosure; ghg-product-standard |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一宗符合条件且已完成的外聘指定 CJA 一审辩护的归因型单元过程 |
| downstream_use | 供评估外聘指定律师提供一审刑事辩护服务的决策者使用的清单 |
| allowed_use | 服务路径一致且完成与资源适用性有据时，对提供方一侧的环境交换建模 |
| excluded_use | 对案件实体问题、律师质量或法院结果的比较、法律建议、费用或人员配置预测、法院或刑事司法整体足迹、应用于其他辩护路径 |
| required_metadata | 参考限定信息、提供方与接收方接口、场址、时间和供应商覆盖、共用活动处理、经核实的完成和证据来源 |
| required_quality_disclosure | 实物测量基准及覆盖、交通分配及直接排放、提供方采购边界、截止项、证据访问和未解决的投入或单位 |
| update_trigger | 任命或完成范围、资源或供应商边界、方法学或数据覆盖发生实质影响服务清单的变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-criminal | official_guidance | [联合国统计司 CPC 3.0 解释性说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=410)，PDF 第 410 页，子类 82110 | 较宽子类中的刑事代理、咨询及相关证据和证人工作 |
| cja-statute | standard | [《美国法典》第 18 编第 3006A 条](https://uscode.house.gov/us/usc/119-118/t18/s3006A/)，(a) 至 (e) 款 | 任命模式、私人执业律师参与、报酬及单独批准的服务 |
| cja-appointment | official_guidance | [美国联邦法院《司法政策指南》第 7A 卷第 2 章第 220 节](https://www.uscourts.gov/administration-policies/judiciary-policies/guidelines-administering-cja-and-related-statutes-5)，第 220.10、220.15、220.20、220.25 及 220.30 节 | 现行指南中律师身份、任命文书及持续代理 |
| cja-compensation | official_guidance | [美国联邦法院《司法政策指南》第 7A 卷第 2 章第 230 节](https://www.uscourts.gov/administration-policies/judiciary-policies/guidelines-administering-cja-and-related-statutes-6)，第 230.30、230.33、230.50、230.56、230.60、230.63、230.66 和 230.76 节 | 现行费用申报处理、按比例划分、替换律师、出行、间接开支及同期记录 |
| cja-disclosure | official_guidance | [美国联邦法院《司法政策指南》第 7A 卷第 5 章第 530 节](https://www.uscourts.gov/administration-policies/judiciary-policies/guidelines-administering-cja-and-related-statutes-15) | CJA 付款记录的受控披露 |
| davis-voucher | dataset | [佛罗里达南区联邦地区法院第 1:17-cr-20582 号案，案卷第 77 项](https://www.govinfo.gov/content/pkg/USCOURTS-flsd-1_17-cr-20582/pdf/USCOURTS-flsd-1_17-cr-20582-0.pdf)，2018 年 2 月 8 日，第 1 至 2 页为任命及处置，第 2 至 4 页为费用申报 | 实际外聘任命、已提供的审判工作、所申报活动及费用分类，以及治安法官的建议 |
| davis-judgment | dataset | [佛罗里达南区联邦地区法院第 1:17-cr-20582 号案，案卷第 61 项刑事判决](https://www.supremecourt.gov/DocketPDF/20/20-6486/161270/20201119154104144_davis%20rakeem%20cert%20petition%20final%20to%20file.pdf#page=53)，签署判决的第 1 页转载于联邦最高法院第 20-6486 号案卷附录第 28 页 | 匹配的一审辩护律师和判决、量刑日期及判决录入日期 |
| davis-appeal | dataset | [第十一巡回联邦上诉法院第 18-10140 号案，发回后的判决意见](https://media.ca11.uscourts.gov/opinions/unpub/files/201810140.rem.pdf)，2020 年 4 月 20 日，第 1 至 3 页 | 单独的上诉案件、原地区法院案件及后续发回程序 |
| ghg-product-standard | standard | [《温室气体核算体系产品生命周期核算与报告标准》](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf)，第 7 至 9 章 | 活动边界、上游覆盖、资源原始记录及分配 |
