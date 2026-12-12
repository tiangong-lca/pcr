---
pcr_id: pcr.business-and-production-services.legal-and-accounting-services.corporate-tax-consulting-and-preparation-services
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
content_maturity: authored_methodology
---

# 外包英国公司税申报表编制与电子提交服务

## 1. 范围与适用性

本规则适用于外部代理人为一家已设立、持续经营且不属于企业集团的英国私人有限公司，编制并通过商业软件向英国税务海关总署（HMRC）电子提交一份原始公司税申报表（CT600）。服务对应一个与已签署公司财务报表一致的常规 12 个月公司税会计期间。委托范围须同时涵盖公司税计算及申报提交。服务起于代理人收到该公司该期间的已签署财务报表及经认可的支持性财务记录，止于原始申报获成功回执且代理人将已申报版本和提交确认交付客户。来源：`unsd-cpc3-corporate-tax`、`hmrc-company-return`、`multiply-corporation-tax`。

该 CPC 子类还涵盖其他公司税申报及独立咨询。本规则仅覆盖上述编制和提交服务。财务报表由公司或另行委托的会计师编制。税务代理人以经确认的版本为基础，核对从财务报表起始数据到公司税计算结果的衔接，并将结果申报至 HMRC。本规则用于核算服务交付的环境清单。税务处理、应税利润和应纳税额作为委托记录中的信息处理。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.legal-and-accounting-services.corporate-tax-consulting-and-preparation-services |
| classification_refs | CPC 3.0 82310，公司税咨询与申报编制服务（较窄范围） |
| covered_products | 为一家已设立、持续经营且不属于企业集团的英国私人有限公司，在一个常规年度期间内由代理人编制并电子提交一份原始 CT600 申报资料 |
| excluded_products | 财务报表编制、审计、记账、薪资核算及 PAYE、个人及非公司制经营主体的申报、增值税、集团业务、独立咨询、付款或退款管理、法律代理和原始申报后的正式更正与税务问询 |
| representative_product | 已验收的外包英国公司税原始申报服务 |
| production_route | 接收已签署的财务记录 → 核对财务报表至公司税计算的衔接 → 组装并批准 CT600 申报资料 → 发送并处理失败尝试 → 记录成功回执并交付已申报资料 |
| market_state | 原始电子申报经客户批准并获 HMRC 成功回执，且具备已申报资料交付客户的证据 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 编制英国公司税计算资料，连同对应财务报表、计算及所需附表提交原始 CT600，并向公司交付已申报记录和确认凭证 |
| How much | 一家公司在一个已声明常规年度公司税会计期间内的一次已验收原始申报 |
| How well | 将公司税计算追溯至已签署财务报表及经认可的支持资料，确认公司批准该确切版本且授权代理人申报，核对 HMRC 成功响应与公司、期间及申报资料，并保留客户交付凭证 |
| How long or cycle | 一个常规 12 个月会计期间界定服务范围。采集从移交已签署记录到收到成功回执并向客户交付期间的实际处理活动。 |
| reference_flow_link | `accepted_original_return` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的外包英国公司税原始申报服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | HMRC 主管辖区与电子申报路线; 公司类型和非集团经营状态; 公司税期间实际起止日期; 已签署报表和申报资料版本引用; 会计和税务服务的职责分工; 计算资料和附件范围; 代理授权与客户审批证据; 成功回执与客户交付的关联; 提交尝试及其结果; 观察区间; 工作场址; 托管地区; 排除事项 |

此处一个 `item` 表示一项已完成的申报服务。文件、表单、提交尝试、工时和税额属于记录或服务特征，均不承担参考数量。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_original | 参考产品 | 物品数量 | item | 按 cp_case 核实成功回执和客户交付后，每个公司—期间标识只计一次。清单采用每参考流基准。 |
| electricity_conversion | agent_electricity; filing_host_electricity | 净热值 | MJ | 保留电表原始 kWh、地区、电压和读数区间。1 kWh 换算为 3.6 MJ。活动遥测数据仅用于归属同一时段的实测值。 |
| device_mass | laptop_manufacture | 质量 | kg | 按已举证的制造设备份额分配实测配置净质量。记录假定或观察到的使用寿命，重大时进行敏感性检验。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 同一家公司同一个已声明年度公司税会计期间的已签署财务报表和经认可的支持性财务记录已交给代理人 |
| starting_condition_role | 这些记录构成信息起点。纳入代理人接收及检查记录的活动。记录的生成和鉴证与所声明前景分开处理。 |
| product_classification_scope | 外部代理人提供的独立年度 CT600 原始申报编制和电子提交服务，是 CPC 3.0 82310 的子集 |
| recursive_input_rule | 如果分包商执行明确的一部分 CT600 工作，链接一次范围匹配的服务，或改为展开其可归属资源。结合代理人台账和原始申报标识核对重叠。 |
| upstream_dataset_requirement | 核对电力的实际供应地域、时段与电压，硬件的数据集类型与实际配置，以及托管、数据传输和处置数据集的实际服务和责任范围。披露缺失和未解释层级。 |
| disclosure | 声明签署记录的接收起点、申报资料及回执状态、客户交付、会计期间和资源采集时段、代理人与供应商职责、更正处理方式及排除活动。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_corporate_records | 接收与计算 | 纳入按公司和期间检查已签署记录、追溯从报表到公司税计算的衔接、获取委托范围内的说明、编制所需附件、复核案件，以及按声明的申报路线将经批准的报表和计算资料转换为 iXBRL 格式的代理活动。排除基础财务报表的编制或审计、记账、薪资核算、个人及非公司制经营主体的申报、增值税与集团业务。 | unsd-cpc3-corporate-tax; hmrc-company-return; multiply-corporation-tax |
| b_filing_gate | 原始电子申报 | 纳入代理权限及客户批准申报版本副本的证据核查、发送、结果查询与验证、失败或拒收的申报、成功前的修正和重试、回执匹配以及已申报资料和确认凭证的交付。更正导致已批准内容变化时重新确认客户批准。排除税款支付、独立咨询、法律代理、申报后的问询和对已接收申报的正式更正。 | hmrc-company-return; hmrc-filing-issues; multiply-corporation-tax |
| b_resource_scope | 代理人及供应商 | 纳入可归属的代理人工作站、办公用电和交付前实际发生的计算、存储、备份和数据传输资源。适用时纳入按份额分配的硬件和托管基础设施。筛查实际打印、纸类废物、额外燃料、直接排放和废物处理，适用时添加各自的原子交换。披露遗漏层级和交付后的归档。公司经营活动及 HMRC 后续管理处于服务边界之外。 | ghg-product-standard; gsf-sci |
| b_failed_cases | 案件选择与完成 | 保留取代的草稿及每次拒收、超时、重复发送或取消的记录，并关联原案件。计数前依据可核验的成功证据处理不确定的提交状态。缺少成功回执或可证实的交付时，合格产出为零。计算定义明确的供应商平均值时，保留同类失败或取消案件的资源负荷。 | hmrc-company-return; hmrc-filing-issues; ghg-product-standard |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| intake | 接收已签署的公司财务记录 | required | 确认委托、公司、期间与文档版本 | 受控信息交接 | 每参考流 |
| compute | 编制报表至公司税的计算与申报表 | required | 追溯投入、数据衔接、支持附件、审批和该案件的版本修正 | 核心编制活动 | 每参考流 |
| file | 发送原始 CT600 并验证交付 | required | 保留所有尝试，关联成功回执、已申报版本及客户交付 | 申报活动及参考产出 | 每参考流 |
| support | 提供可归属的工作站和电子基础设施 | required | 量化服务实际用到的资源池和供应商层级 | 向原始申报分配的支持活动 | 每参考流 |

在接收、计算、申报过程中保留活动记录。已签署报表、附表、计算资料、iXBRL 输出、状态响应和客户审批都属于信息记录。纳入处理这些信息耗用的资源，各项资源交换仅在 `support` 登记一次，并关联案件与活动。

### 过程：接收已签署的公司财务记录（`intake`）

使用 `cp_case` 的受控记录引用保留委托范围、已签署财务报表、经认可的支持记录版本及公司身份和期间核对结果。

### 过程：编制报表至公司税的计算与申报表（`compute`）

记录从已签署报表到公司税计算的数据衔接编制与复核、支持附表变更、批准的计算资料到所提交 CT600 的对应关系、以及已批准的附件集合。按案件追踪工作人员与计算资源的活动，涵盖成功提交前的更改。

### 过程：发送原始 CT600 并验证交付（`file`）

#### 输出

##### 产品流

###### 已验收的外包英国公司税原始申报服务（`accepted_original_return`）

将公司—期间案件与获批原始申报资料、HMRC 的成功回执及客户交付关联。传输回执、待处理、拒收或重复尝试不构成另一项产出。成功状态表示申报服务完成，不表示税务机关认可申报中的数值。

- 选定流：已验收的外包英国公司税原始申报服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：1 item
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_case`
- 来源：`unsd-cpc3-corporate-tax`；`hmrc-company-return`；`multiply-corporation-tax`

### 过程：提供可归属的工作站和电子基础设施（`support`）

#### 输入

##### 产品流

###### 代理机构办公用电（`agent_electricity`）

使用代理人边界处实际测得的办公室或远程工作站供电。每种不同供电须匹配实际地域和电压，并与单独计量的计算场址分开。

- 选定流：低压交流电
- 流属性/单位：净热值 / MJ
- 数量规则：按 cp_power 对可归属的实测用电换算至 MJ。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_power`
- 来源：`ghg-product-standard`；`gsf-sci`

###### 申报应用计算场址用电（`filing_host_electricity`）

直接核算运行申报应用的计算场址用电时，应采用独立的供电记录。在数据集生产时匹配实际供电电压和地域。已由外购服务涵盖的电力不计入本项。

- 选定流：交流电
- 流属性/单位：净热值 / MJ
- 数量规则：按 cp_power 对可归属的实测申报托管用电换算至 MJ。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_power`
- 来源：`ghg-product-standard`；`gsf-sci`

###### 外购公司税申报应用托管（`purchased_tax_hosting`）

合同明确涵盖 CT600 应用托管、具备匹配范围的上游清单且交付单位有证据时纳入。链接前核实供应商单位及所含活动。实际服务单位或上游清单缺少证据时披露缺口。

- 选定流：CT600 申报应用托管服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：按 cp_hosting 计算可归属的、由供应商定义且有证据的托管服务数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_hosting`
- 来源：`ghg-product-standard`；`gsf-sci`

###### 代理人笔记本电脑制造份额（`laptop_manufacture`）

代理人使用笔记本电脑时纳入。将可归属的制造设备与匹配的上游设备关联，并与运行电力分开。适用时为其他设备新增各自的清单项。

- 选定流：笔记本电脑
- 流属性/单位：质量 / kg
- 数量规则：按 cp_asset 将实测配置净质量乘以可归属于该案件的设备份额。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_asset`
- 来源：`ghg-product-standard`；`gsf-sci`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_case_separation | 捆绑委托及共享基础设施 | 按案件标记的编制和复核工作时段、文件处理任务及供应商记录进行细分。优先直接归属观察到的用电或设备使用。即使合并开票，也须分开编制报表、薪资核算、其他申报和独立咨询。 | multiply-corporation-tax; ghg-product-standard |
| a_shared_resources | 仍需分配的实测共享资源池 | 用同时段的工作站或设备占用时长分配有证据支持的办公用电，或者采用与托管用电具有可验证关联的资源驱动量，例如相近负荷下实测的处理时间。纳入其他受益活动，核对总量、申报份额和未解释差额。对重大共享层级测试合理的替代分配方式。仅有应纳税额、公司营业额、服务费用、表单数量或传输字节数不足以支持分配。 | ghg-product-standard; gsf-sci |
| a_one_output | 已完成申报的案件 | 计算资料、标记后的财务报表、附表和回执都是同一项服务的组成部分或记录。将复核和重试归于原始案件。排除后续正式更正和其他委托服务，并单独追溯这些活动的资源份额。税负、税款支付和节税额均不构成共产品或避免的环境负荷。 | hmrc-company-return; multiply-corporation-tax; ghg-product-standard |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | file | 已验收的原始申报 | 委托和申报审计记录 | 经假名化的公司—期间标识；已签署记录版本及交接；获授权代理的角色；计算输入和输出版本；客户对申报资料的批准；提交版本、尝试时点和结果；成功回执关联；客户交付；取消或更正状态 | 将已签署财务记录和获认可的数值与版本化公司税计算及 CT600 资料关联，并匹配至最终成功回执和交付记录。每次较早的尝试均记录在同一案件下。 | item | 每个案件、资料版本及提交尝试 | 从接收签署记录到完成交付或有记录的失败关闭 | 代理人和范围内的分包商 | 每参考流 | 经签署和版本关联的记录、授权证据、结果日志、相符的回执与交付记录 |
| cp_power | support | 办公与申报计算用电 | 电表、活动及供应商记录 | 仪表、场址及供电边界；地域和电压；分时段 kWh；案件活动及持续时间；实测驱动量总值；未归属量；办公室、IT 设备及设施的计量区别和实测额外耗电 | 将专用电表或时段读数与案件活动及全部受益活动核对。标记重叠计量和外购层级。估算尚未直接测得的设施层级时，采用匹配的实测设施及 IT 用电数据。 | kWh; MJ | 每一相关电表读数时段 | 覆盖接收、计算、重试及交付的用电时段 | 代理人实际工作场址及适用托管场址 | 每参考流 | 仪表覆盖、时间场地匹配、份额的实测驱动量、未归属及重叠量核对 |
| cp_hosting | support | 外购应用托管 | 合同、服务日志和供应商清单 | 约定服务功能；服务单位与区间；交付量；地域；案件使用量和供应商总量；涵盖的能耗、设备、网络与存储 | 将实际交付范围与供应商活动及匹配的上游清单关联。将其实体范围与直接核算的电力、设备及网络条目相核对。 | 明确规定的供应商服务数量（item） | 每个计费或计量区间 | 覆盖交付前案件使用服务的各区间 | 实际供应商和分包商地区 | 每参考流 | 服务台账、功能单位匹配关系、同一时段分子分母和有记录的层级划分 |
| cp_asset | support | 笔记本电脑制造份额 | 资产及工作负荷台账 | 型号及配置净质量；投入使用区间；使用或预留资源总量；案件使用量；预计或实测寿命；上游清单配置 | 测量配置净质量，匹配有依据支持的设备，记录案件使用量、其他受益活动和设备全寿命分配基准。 | kg | 购入时、配置改变时及各相关使用区间 | 资产寿命内该案件的使用期间 | 实际工作站 | 每参考流 | 设备证据、质量记录、寿命与共享池证据、设备数据集匹配及敏感性 |

### 计算规则

| rule_id | 适用对象 | formula_or_rule | inputs | output | source_ids |
| --- | --- | --- | --- | --- | --- |
| electricity_from_meters | agent_electricity; filing_host_electricity | 加总匹配实测时段的直接归属电量和共享分配电量。分配共享池余量前，须从重叠的资源池扣除所有已直接归属的电量与相关受益活动。每个剩余共享池按该区间案件驱动量与剩余全部受益活动驱动量之比乘以 kWh。加入设施额外耗电前先核对计量范围。可归属的 kWh 乘以 3.6 MJ/kWh。 | cp_case; cp_power | 每参考流 MJ | ghg-product-standard; gsf-sci |
| supplier_share | purchased_tax_hosting | 将区间内确认交付的供应商服务数量乘以同一服务范围、同一区间的案件资源份额。已直接核算的数量与供应商内含层级分别核对。 | cp_case; cp_hosting | 每参考流供应商服务数量 | ghg-product-standard; gsf-sci |
| laptop_share | laptop_manufacture | 将实测配置净质量乘以案件占设备寿命期使用量或预留容量的份额。使用一致的驱动量并纳入全部受益活动。按同一设备寿命核对份额，采用估计寿命时提供敏感性分析。 | cp_case; cp_asset | 每参考流 kg | gsf-sci |
| matching_case_average | 汇总清单 | 选取在所声明观察窗口内开启且公司资格、年度期间、申报路线及工作复杂度可比的所有案件。随访每个案件至交付或有记录的失败关闭。按相同交换汇总可归属数量，涵盖同类失败案件和原始申报的返工。各合计除以同一选取范围内按公司—期间去重后已验收原始申报的正数数量。披露未结案件，待其状态和负荷明确后方可声称平均清单完整。 | cp_case; cp_power; cp_hosting; cp_asset | 每参考流的各交换原生单位 | ghg-product-standard |

### 数据质量要求

| requirement_id | 适用对象 | requirement | evidence |
| --- | --- | --- | --- |
| dq_version | accepted_original_return | 按版本和日期核对已签署报表、计算、审批、成功的电子申报资料、回执和客户交付。限制财务资料、税务标识与凭证的访问。发布获授权的记录引用和去标识的属性。 | cp_case |
| dq_resource | 代理人和外购支持服务 | 记录实测和单列的估算数量、每个供电和供应商层级、分配依据、不确定性及未分配差额。缺失数量记作缺口。仅在能够证明活动不存在时记录为零。 | cp_power; cp_hosting; cp_asset |
| dq_comparison | 多案件 | 证明年度期间、申报环境、附件、工作及复核程度、责任划分和实际返工的可比性。保留实测活动的特征与离散程度，不以金额代替物理量。 | cp_case; cp_power; cp_hosting; cp_asset |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_scope | 适用性 | 查验可单独识别的外部编制和提交委托、单一已设立且持续经营的英国私人有限公司、非集团身份，以及已签署财务报表和税务申报均对应的同一个年度期间。排除个人及非公司制经营主体的报税、薪资核算、报表编制或审计及付款操作。标记无法按证据拆分的合并负荷。 | unsd-cpc3-corporate-tax; hmrc-company-return; multiply-corporation-tax |
| v_success | accepted_original_return | 核查获授权代理人使用批准的版本，确认原始 CT600、匹配的财务报表、计算资料和所需附件与 HMRC 成功响应及客户交付相关联。标记公司、期间或资料不匹配、未完成或被拒收、重复成功事件及将正式更正计为原始申报。 | hmrc-company-return; hmrc-filing-issues; multiply-corporation-tax |
| v_attempts | cp_case; matching_case_average | 将失败、被替代和更正的尝试归属相应原始案件，并追溯相同采集范围内已中止的案件。查验分子与唯一正数分母范围一致。标记活动台账缺失或不全、声称完整的平均值中存在未结案件以及申报后活动未分离。 | hmrc-filing-issues; ghg-product-standard |
| v_environment | support | 核查时段、场址和供电匹配、用电单位、实际消耗证据、物理份额驱动量、设备制造及供应商之间的重复核算。标记缺失或未解决的数量、交换身份和供应商层级。报告范围与完整性，不解读税务处理。 | ghg-product-standard; gsf-sci |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 每个已验收的原始 CT600 电子申报的代理方前景清单，并明确匹配上游投入 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 在符合所披露清单的代表性与缺口条件下，用于相同公司类型、会计期间特征、申报路线和责任边界的公司税申报服务投入 |
| excluded_use | 其他公司税种、个人或非公司制经营主体的申报、集团申报、财务审计、HMRC 自身运营、税款支付、税务处理评估或泛化的公司税服务替代数据 |
| required_metadata | 参考流限定信息、案件与验收证据引用、会计期间及资源观察日期、供应商和直接资源范围、提交尝试及结果、场址与电网详情、上游匹配 |
| required_quality_disclosure | 一手数据覆盖率、计算与分配基准、未解决身份、缺失层级、未归属量及不确定性、以及更正和附件工作负荷的可比性限制 |
| update_trigger | 申报路线、交付物、代理职责、回执和版本关联、案件选取、工作负荷特征、场址、供电来源或供应商基础设施发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-corporate-tax | official_guidance | 联合国统计司，《CPC 3.0 解释性说明》，2025 年 6 月 30 日，第 413 页；https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=413 | 公司税咨询与申报编制及提交范围，以及与个人和非公司制经营主体申报的区别 |
| hmrc-company-return | official_guidance | 英国税务海关总署，《公司税申报义务》，2026 年 6 月 1 日更新；https://www.gov.uk/guidance/company-tax-return-obligations | 申报资料与电子提交、代理人声明和客户确认、回执含义、更正及付款业务的区分 |
| hmrc-filing-issues | official_guidance | 英国税务海关总署，《公司税服务可用性及问题》；https://www.gov.uk/government/publications/corporation-tax-service-availability-and-issues | 已实际发生的最终提交响应延迟和待定情形，说明案件状态与传输尝试须分别记录 |
| multiply-corporation-tax | handbook | Multiply Accountancy，《服务明细》，有限公司的公司税服务；https://multiplyaccountancy.co.uk/schedule-of-services/ | 实际服务商的角色、基于财务报表的计算及附表、提交前取得有记录的批准以及各类服务的区分。未提供活动数量。 |
| ghg-product-standard | standard | 世界资源研究所与世界可持续发展工商理事会，《产品生命周期核算与报告标准》，第 7—9 章；https://ghgprotocol.org/product-standard | 环境系统边界、数据采集、细分及基于物理关系的分配 |
| gsf-sci | standard | 绿色软件基金会，《软件碳强度规范》v1.1.0；https://sci.greensoftware.foundation/ | 可归属的实测信息技术用电、已配置硬件的份额及其制造影响。未提供默认数量。 |
