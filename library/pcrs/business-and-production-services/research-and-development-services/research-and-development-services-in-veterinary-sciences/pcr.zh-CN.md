---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-veterinary-sciences
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 基于既有伴侣动物髋关节影像的判读重复性研究

## 1. 范围与适用性

本规则适用于以既有伴侣动物髋关节影像为资料，对明确的非感染性肌肉骨骼疾病完成的原创兽医学判读重复性研究。研究须针对一个尚未解决的问题，考察不同判读者之间或对同一组影像重复判读的一致性。研究须向具名的独立接收方交付注明版本的报告及可审计的证据索引。研究中的判读是研究观察，不用于作出个体临床决策或提供常规筛查结果。即使发现判读分歧或较大不确定性，只要交付物满足声明的研究与验收条件，仍可纳入。

Ball 等人于 2022 年在《Scientific Reports》发表的论文是已完成的猫髋关节发育不良研究实例。瑞典农业科学大学动物医院及 XL Vet AB 提供兽医专业支持。PawPeds 数据库管理者调取了自愿筛查中已采集的影像。论文区分了开展研究判读、汇整资料、分析结果和撰写报告的贡献者，并声明回顾性研究本身未涉及动物直接参与。期刊于 2022 年 3 月 21 日收到稿件、8 月 10 日接受，并于 8 月 17 日以文章 13916 发表。有日期的期刊决定及发表版本证明外部期刊已接受该项研究产出。论文所列瑞典农业科学大学资助限于开放获取。非公开交付条款、委托、采购及研究项目资助均未核实。另有一项 2006 年犬髋关节研究使用既往已完成评估的影像，并完成了不同影像格式之间的判读一致性比较，印证了既有常规筛查档案和原创研究的区别。该项独立研究的数据、结果及资源使用仅适用于其自身。

CPC 3.0 子类 81154 包含兽医学诊断和诊断方法研究。本规则仅覆盖上文所述的较窄范围。须排除常规筛查、个体诊断及兽医护理、新增动物参与与影像采集、操作与治疗、饲养管理、繁育、遗传研究、诊断软件或设备开发、日常档案维护及下游出版。纳入的服务以判读过程为研究对象。临床流程、影像参数、评分阈值、个体记录均不属于生命周期证据包。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-veterinary-sciences |
| classification_refs | CPC 3.0 81154 兽医学研究与开发服务，范围较窄 |
| covered_products | 对一项非感染性疾病开展既有伴侣动物髋关节影像判读重复性原创研究，交付注明版本且经外部接收方验收的研究包 |
| excluded_products | 临床护理和常规诊断或筛查、新增影像采集或治疗、饲养管理、繁育或遗传研究、诊断工具开发、档案维护及出版 |
| representative_product | 一份经外部接收方验收的既有髋关节影像判读重复性研究报告及符合隐私要求的审计索引 |
| production_route | 界定研究及档案访问范围 → 准备既有影像集 → 开展研究判读与重复性分析 → 核查并交付研究包 |
| market_state | 以独立接收方对明确交付物作出有记录的验收为终点的已完成兽医学研究产出 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 完成所界定的兽医学既有影像判读重复性研究，交付报告及可追溯的证据索引 |
| How much | 对一个声明的研究范围交付 1 份经独立接收方验收的研究包 |
| How well | 记录适用条件与档案来源、研究及判读者的覆盖、判读一致性汇总结果及不确定性、偏差、权限和已验收版本 |
| How long or cycle | 自研究团队界定范围及获准接收档案至明确的研究产出获得验收。分别记录原始档案观察窗口、研究工作期间及验收日期。 |
| reference_flow_link | accepted_repeatability_package |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 经独立接收方验收的兽医学既有髋关节影像判读重复性研究包 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 研究团队及独立接收方; 研究标识及原创重复性问题; 伴侣动物群体及疾病; 档案来源及权限; 影像纳入条件及档案窗口; 判读范围与实际覆盖; 汇总不确定性及局限; 研究工作场址及期间; 已验收版本及有日期的证据; 可归属的资源及供应商覆盖 |

采用原生参考单位 Item(s)，换算因子为 1。一个已验收的研究范围只计一次。多张影像、不同判读者、多次判读、不同稿件版本、附件及出版副本均不增加产出计数。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_accepted_package` | accepted_repeatability_package | 物品数量 | Item(s) | 按 cp_acceptance 核对研究包和独立接收方记录后，每个独立研究范围计一次。同一交付物的更正版本替代前一版本。 |
| `measure_electricity` | intake_electricity, review_electricity, reporting_electricity | 能量 | kWh | 按场址和阶段采用实测或以物理量归属的供电量。关联数据集需要时按 1 kWh 等于 3.6 MJ 换算，并核对设备和设施计量边界。 |
| `measure_storage` | study_object_storage | 占用数据量与时间的乘积 | GB·h | 对服务覆盖相符的记录，按实际占用十进制 GB 乘以经过小时数后求和。副本计量须与供应商存储单位一致。只有配额或传输数据量不足以量化此交换。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已界定的判读重复性问题，以及获准用于二次研究的既有伴侣动物髋关节影像档案。 |
| starting_condition_role | 将档案视作既有输入，纳入研究专项授权、调取、选取、访问准备及研究活动。 |
| product_classification_scope | 对一种非感染性肌肉骨骼疾病开展既有髋关节影像的原创兽医学判读重复性研究，直至获得独立接收方验收 |
| recursive_input_rule | 用一个研究标识跟踪所有贡献方。每项外购档案调取或研究判读组件仅关联一次，核对供应商边界已覆盖的交换。 |
| upstream_dataset_requirement | 核对供应技术、地域、时段、单位、资产和服务边界。关联清单前核实已包括的设备、电力、设施、副本和网络使用。 |
| disclosure | 说明档案所有方、研究方及接收方角色、档案记录与研究期间、获准使用范围、处置和资源缺口。单独标明任何验收后保留要求。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_archive` | archive_intake | 纳入范围界定、权限办理、研究专项调取，以及既有影像集获准的移交及准备。排除原始采集、常规筛查和档案库基础运行。仅纳入档案保管方为本研究实际进行的可归属导出或准备。 | `ball-feline-repeatability-2022`, `pawpeds-health-programmes`, `unsd-cpc3-81154` |
| `sb_study` | interpretation_study | 纳入研究专用的判读工作、研究工作站和显示器使用、分析、数据检查及可归属的重复或未成功工作。区分正常临床或筛查时间和供应商已覆盖的场址或托管资源。 | `ball-feline-repeatability-2022`, `essman-sherman-2006`, `ofa-health-database-2018`, `ec-pef-2021` |
| `sb_handoff` | report_handoff | 纳入作者侧证据准备、修订及获准交付直至独立接收方验收。排除独立同行评审的运行、出版方编辑及分发和其后的临床使用。纳入期间实际发生的研究材料处置，另行披露之后要求的保留活动。 | `ball-feline-repeatability-2022`, `ec-pef-2021` |
| `sb_exchanges` | 所有阶段 | 核算相关实物资源及可单独归属的供应服务。档案影像数量和研究判读记录仅说明覆盖。开放获取费、资助金额和实物支持用于说明出资或责任，不能量化实物交换。 | `ball-feline-repeatability-2022`, `ec-pef-2021` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| archive_intake | 研究界定与档案接收 | required | 自研究范围界定和授权开始 | 界定范围、核实访问并记录研究专项调取 | 与研究关联的有日期档案及接收记录 |
| interpretation_study | 研究判读及一致性分析 | required | 直至完成研究活动及检查 | 开展研究判读、分析和质量检查 | 与研究关联的判读和分析活动记录 |
| report_handoff | 研究报告与独立验收 | required | 直至注明版本的研究成果取得有记录的验收 | 编制报告及证据索引、修订和交付 | accepted_repeatability_package |

流卡列明须核实的交换。对其他重要的显示或计算服务、实际数据传输、租用场地、出行、用纸、印刷或弃置材料，按实际适用的单位和证据分别记录为原子交换。区分有证据的缺项与尚未计量或识别的活动。添加档案、托管或场地服务可能已经包含的电力、设备、冷却等资源前，须核对上游边界。

### 过程：研究界定与档案接收（`archive_intake`）

#### 输入

##### 产品流

###### 研究专项档案调取（`archive_retrieval_service`）

档案方向研究方供应专为本研究实施且可归属的独立调取服务时，纳入该交换。

- 选定流：兽医学数字影像档案调取服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按相匹配的供应商服务基准，对已履行的研究专项调取请求计数。同一请求的重传须去重。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_archive_retrieval`
- 来源：`ball-feline-repeatability-2022`, `pawpeds-health-programmes`

###### 档案接收用电（`intake_electricity`）

纳入研究团队开展访问准备和档案接收所使用的、已确认的低压供电。

- 选定流：低压电力
- 流属性/单位：能量 / kWh
- 数量规则：按场址汇总符合条件的接收活动实测用电量或以物理量归属的用电量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_intake_power`
- 来源：`ec-pef-2021`

### 过程：研究判读及一致性分析（`interpretation_study`）

#### 输入

##### 产品流

###### 研究判读用电（`review_electricity`）

纳入可归属至服务方研究判读及分析的已确认低压电力，适用时纳入单独计量的显示器用电。

- 选定流：低压电力
- 流属性/单位：能量 / kWh
- 数量规则：按实际判读场址及供电边界汇总符合条件的实测用电量或以物理量归属的用电量。将工作站及显示器用电与场址总表核对。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_review_power`
- 来源：`ec-pef-2021`

###### 可归属的判读工作站（`review_workstation`）

研究确实使用台式工作站且该份额处于关联供应商或基础设施数据集之外时，纳入工作站的可归属制造份额。

- 选定流：台式工作站
- 流属性/单位：物品数量 / Item(s)
- 数量规则：对每台工作站，用台数乘以研究期间设备活动小时数，再除以有证据且为正数的寿命期活动小时总数。运行用电单独记录。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_review_workstation`
- 来源：`ec-pef-2021`

###### 研究专项托管对象存储（`study_object_storage`）

用于获准保管临时研究副本且独立于档案服务及其他已关联基础设施供应的实际托管对象存储，应纳入。

- 选定流：托管对象存储服务
- 流属性/单位：占用数据量与时间的乘积 / GB·h
- 数量规则：按供应区域汇总符合条件的实际占用量与时间乘积，已覆盖的副本仅核算一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_study_storage`
- 来源：`ec-pef-2021`

### 过程：研究报告与独立验收（`report_handoff`）

#### 输入

##### 产品流

###### 报告编制与交付用电（`reporting_electricity`）

纳入可归属至研究团队撰写报告、研究更正及按版本交付的已确认低压用电。

- 选定流：低压电力
- 流属性/单位：能量 / kWh
- 数量规则：按报告编制实际场址汇总符合条件的实测或以物理量归属的用电量，排除已归入档案接收或分析的时段。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_reporting_power`
- 来源：`ec-pef-2021`

#### 输出

##### 产品流

###### 经独立接收方验收的兽医学研究包（`accepted_repeatability_package`）

当具名的独立接收方作出有记录的验收时，注明版本的报告及匹配的证据索引合计一次。

- 选定流：经独立接收方验收的兽医学既有髋关节影像判读重复性研究包
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_acceptance`
- 来源：`ball-feline-repeatability-2022`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_direct` | 一个声明的研究范围 | 将专用档案请求、研究判读、分析迭代和作者修订直接归属至相应研究。报告、修订稿件及证据材料均归为同一已验收范围。对独立验收的研究，依据活动记录细分之后再分配共用数量。 | `ball-feline-repeatability-2022`, `ec-pef-2021` |
| `alloc_shared` | 共用场址、设备及服务 | 对细分后仍共用的资源采用匹配的实物驱动量，例如设备实测千瓦时、功能边界相同的设备活动小时数、房间占用面积与时间的乘积，或占用数据量与时间的乘积。记录驱动量覆盖范围，并核对各分配量与实测总量。费用、文档数、判读者人数仅作范围证据。 | `ec-pef-2021` |
| `alloc_archive` | 档案方与研究合作方覆盖重叠 | 将增量档案导出与合作方的用时、设备、存储和用电记录，以及任何关联的供应服务核对。常规档案运营与先前影像采集在研究范围外。将尚未解决的重要重叠或分配证据缺失记为清单缺口。 | `ball-feline-repeatability-2022`, `pawpeds-health-programmes`, `ec-pef-2021` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_archive_retrieval | archive_intake | archive_retrieval_service | 档案交付台账 | 研究标识、档案保管方、获准来源范围、档案窗口、导出请求及履约标识、获准接收方、供应商单位和覆盖 | 将权限及已履行请求与研究范围核对。对同一请求的重复传输去重。仅保留符合隐私要求的溯源资料。 | Item(s) | 每项已履行请求 | 实际研究专用导出及任何获准的替换活动 | 实际档案供应方及接收场址 | 每参考流 | 经核实的访问批准、导出记录及供应商清单边界 |
| cp_intake_power | archive_intake | intake_electricity | 电表及活动台账 | 场址、供电接口、计量边界、时段、千瓦时及研究份额 | 将电表总量与符合条件的研究活动核对，并将有依据的份额在各阶段间仅归属一次。 | kWh | 每个适用的计量时段 | 范围启动和实际接收时段 | 实际准备场址 | 每参考流 | 电表覆盖情况和有日期的任务记录 |
| cp_review_power | interpretation_study | review_electricity | 电表及设备活动台账 | 判读场址、计量和供电边界、时段、千瓦时、设备覆盖和活动分配 | 使用电表数据或有证据的功率和用时，并排除场址计量及供应商数量中已覆盖的用电。 | kWh | 每个适用的计量或活动时段 | 研究判读及分析直至完成 | 实际判读和分析场址 | 每参考流 | 电表或设备实测记录及已核对的覆盖台账 |
| cp_review_workstation | interpretation_study | review_workstation | 资产及使用登记 | 资产标识及配置、符合条件的活动小时数、寿命期活动小时数和供应商覆盖 | 核实资产身份及寿命期使用量，然后以同一基准匹配符合条件的研究时长。 | Item(s) | 范围内每台已使用设备 | 判读与分析期间的实际设备活动 | 判读者所操作设备的实际场址 | 每参考流 | 资产登记、有依据的寿命期小时数和活动日志 |
| cp_study_storage | interpretation_study | study_object_storage | 托管存储台账 | 研究标识、区域、服务层级、实际占用 GB、时段、副本和服务覆盖 | 从兼容服务记录取得可归属的占用量与时间乘积。已包含的副本只计一次，并核对档案或其他托管重叠。 | GB·h | 每个实际占用量的计量时段 | 实际研究占用直至验收 | 实际托管服务区域 | 每参考流 | 供应商用量导出以及副本边界 |
| cp_reporting_power | report_handoff | reporting_electricity | 电表及报告活动台账 | 场址、活动、时段、供电边界、千瓦时和研究份额 | 将作者侧报告和更正活动与用电记录核对，排除阶段或供应商重复覆盖。 | kWh | 每个适用计量时段 | 准备、修订直至验收 | 实际报告及交付场址 | 每参考流 | 电表和交付记录及覆盖核对 |
| cp_acceptance | report_handoff | accepted_repeatability_package | 研究交付及验收记录 | 研究标识、团队、具名的独立接收方、影像及判读覆盖、报告版本、证据索引和有日期的验收 | 将期刊接收记录或接收方的同等明确确认与已完成的研究范围及交付版本核对。仅保留获准引用。 | Item(s) | 每次匹配的验收计一次 | 自研究界定至验收交付 | 研究机构与接收方交接 | 每参考流 | 有日期的验收记录、版本标识和获准使用的研究证据索引 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted_count` | accepted_repeatability_package | 对已取得匹配的最终外部验收的每个唯一研究标识计数一次。替代版本和之后的副本归入同一交付。 | cp_acceptance、注明版本的报告和证据索引 | 以 Item(s) 计的已验收产出 | `ball-feline-repeatability-2022` |
| `calc_shared_resource` | 共用实物资源 | 对每项符合条件的共用数量，乘以有证据的研究驱动量，再除以同一资产和时段内为正数的驱动总量。份额须在零与一之间，并将各归属量与源总量核对。 | 电表、资产、存储及供应商记录和匹配的活动驱动量 | 以相应交换单位表示的归属量 | `ec-pef-2021` |
| `calc_reference_inventory` | 所有清单行 | 对各相容交换，在归属后汇总符合条件且互不重叠的数量，再除以独立验收研究包的正数计数。一份已验收研究包的分母为 1 Item(s)。保留每项交换的分子单位。验收计数为零时不得报告该研究的每包结果。 | 已核对的交换总量及匹配的已验收范围计数 | 每参考流的交换数量 | `ec-pef-2021` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_archive | 既有研究影像和获准访问 | 区分档案的原始观察与研究调取及使用。核实既有影像集的范围、权限和处理方式。 | 符合隐私要求的档案标识、注明版本的范围记录及批准文件 |
| dq_research | 已完成的研究贡献 | 明确重复性问题、判读者与研究覆盖、汇总质量检查结果、不确定性、偏差及局限。 | 注明版本的研究报告及访问受控的证据索引 |
| dq_acceptance | 交付 | 核对供应方角色、指定的独立接收方、研究包身份及验收日期。核实验收与研究产出一致。 | 有日期的期刊接收决定与匹配版本，或同等可查证的接收方记录 |
| dq_resources | 实物清单 | 记录场址、日期、供应商边界、分配驱动量、覆盖情况和未解决的重要交换。核实任何独立的保留或处置活动。 | 电表、资产、供应商、研究与处置记录的关联 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `val_scope` | 研究适用条件 | 要求针对一种非感染性疾病，开展既有伴侣动物髋关节影像判读一致性的原创研究。常规筛查、新增影像采集、临床护理、繁育或遗传、软件开发及档案管理应归入各自范围。 | `unsd-cpc3-81154`, `ball-feline-repeatability-2022`, `oecd-frascati-2015` |
| `val_archive` | 资料边界及披露 | 核实研究专用授权、档案观察范围、批准的访问和各方研究角色。原始影像、识别性记录、临床阈值及可执行的诊断或采集流程不纳入生命周期证据包。 | `ball-feline-repeatability-2022`, `pawpeds-health-programmes` |
| `val_acceptance` | 已完成的产出 | 要求具名的独立接收方出具有日期的验收，且记录与已完成的研究范围及报告版本相匹配。仅有提交、付款或开放获取资助致谢不足以确立验收。 | `ball-feline-repeatability-2022` |
| `val_inventory` | 归一化数量及完整性 | 要求交换数量有限、非负且单位兼容，并有匹配的正数研究包计数和经核对的研究资源责任。重要数量、供应商覆盖或交换身份尚未解决时，不得声称清单完整。 | `ec-pef-2021` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 生产一份已验收的兽医学既有髋关节影像判读重复性研究包的生命周期清单 |
| downstream_use | 核实期间、档案边界和角色覆盖后，对相符的研究活动建模直至独立验收 |
| allowed_use | 在验收与质量证据等效的前提下，比较边界实质相似的回顾性兽医学判读重复性研究的资源负荷 |
| excluded_use | 临床诊断、影像采集或治疗指导、个体评估、常规筛查、繁育或遗传决策、软件性能，以及出版或档案运营足迹 |
| required_metadata | 参考流限定信息、档案来源和观察窗口、研究活动期间和场址、版本与独立验收、资源单位、供应商边界和关联证据 |
| required_quality_disclosure | 档案访问限制、研究覆盖与不确定性、未解决的清单或供应商边界、分配驱动量及独立的保留义务 |
| update_trigger | 研究范围或已验收版本、档案群体或访问权限、接收方、实施场址、供应商覆盖或重要清单证据发生变更 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-81154 | official_guidance | [联合国统计司 CPC 3.0 释义，2025 年 6 月 30 日，第 408 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=408) | 说明较宽的兽医学研发子类包含兽医学诊断和诊断方法研究。 |
| ball-feline-repeatability-2022 | literature | [Ball 等，《Scientific Reports》12:13916，DOI 10.1038/s41598-022-18364-9，第 1、10—11 页](https://d-nb.info/1272030962/34#page=10) | 摘要证实已完成的原创研究。伦理说明、数据可用性、接收日期、作者贡献和资助说明分别载明档案来源、角色、期刊接收及有限的资助信息。 |
| pawpeds-health-programmes | literature | [PawPeds，健康计划，髋关节发育不良条目](https://www.pawpeds.com/cms/index.php/en/health-programmes) | 识别独立的筛查档案活动，并与 Ball 等文献记录的研究专项调取区分。 |
| essman-sherman-2006 | literature | [Essman 和 Sherman，《American Journal of Veterinary Research》67:1546–1551，摘要的研究目的与样本部分](https://pubmed.ncbi.nlm.nih.gov/16948599/) | 证实采用此前已评估髋部影像的独立犬类比较研究已经完成，支持档案活动和研究活动的区分。 |
| ofa-health-database-2018 | handbook | [动物骨科基金会，《健康数据库的使用与选择性繁育》，第 7 版，第 5、17—19 页](https://ofa.org/wp-content/uploads/2021/11/OFA-2018-The-Use-of-Health-Databases-and-Selective-Breeding-.pdf#page=17) | 印证犬类比较研究外部既有的档案及常规筛查角色。本规则不采用其中的筛查操作。 |
| oecd-frascati-2015 | handbook | [经济合作与发展组织，《弗拉斯卡蒂手册 2015》，第 2 章](https://doi.org/10.1787/9789264239012-en) | 支持区分有系统的原创研究与常规服务。 |
| ec-pef-2021 | method_factor | [欧盟委员会建议 (EU) 2021/2279，附件一第 3 和第 4 节](https://eur-lex.europa.eu/eli/reco/2021/2279/oj) | 支持界定功能单位、实际清单和分配。未提供此研究的用量或因子。 |
