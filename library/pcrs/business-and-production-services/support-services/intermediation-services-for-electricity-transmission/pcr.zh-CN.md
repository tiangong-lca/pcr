---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-electricity-transmission
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
content_maturity: authored_methodology
---

# 法国—瑞士跨境输电容量日前显式拍卖中介服务

## 1. 范围与适用性

本方法适用于法国与瑞士之间一个传输方向上已完成的跨境物理输电容量日前显式拍卖。联合分配办公室（JAO）受输电系统运营商（TSO）RTE 和 Swissgrid 委托运营分配平台。JAO 接收 TSO 提供的容量规格，受理注册市场参与者的投标，并告知分配结果、交付适用的权利凭证。TSO 委托服务，注册参与者接收结果，并在适用时取得其权利文件。适用性须依据交付日实际生效的委托与参与安排。

CPC 3.0 小类 85681 包括运营输电容量交易平台的中介服务。本方法限于其下受委托的拍卖服务。排除 TSO 的容量计算与物理输电、本地网络配电、电力买卖与隐式市场耦合、日内容量分配、更长期限的权利，以及 TSO 无独立中介参与的自营分配。单独提供的平台订阅、参与者注册、发票、提名服务或一般市场管理均不构成一次已完成拍卖。

JAO 于 2022 年 1 月 19 日发布的通知及原始工作簿记录了 1 月 20 日交付期两个方向的实际分配。首个时段 00:00–01:00 的分配量为瑞士至法国 1,076 MW、法国至瑞士 2,219 MW，分别表示各方向的权利分配容量。工作簿提供汇总时段和结果，未披露参与者通知、有效权利文件或可核实的结案与取消历史。JAO 的 2022 年 1 月参与协议修正案说明了协议结构和双向注册。2025 年 4 月经法国能源监管委员会（CRE）批准的 2024 年 12 月版规则提供了按该版本完成拍卖的实例依据。研究时须采集适用于交付日的规则版本、实际生效日期及拍卖记录。来源为 `unsd-cpc3-85681`、`swissgrid-delegation`、`rte-interconnection`、`jao-participation-2022`、`jao-results-2022`、`cre-approval-2025` 和 `jao-daily-rules-2025`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-electricity-transmission |
| classification_refs | CPC 3.0 85681，输电中介服务（较窄范围） |
| covered_products | 第三方运营的一次法国—瑞士单向跨境物理输电容量日前显式拍卖服务 |
| excluded_products | 电力交易和隐式市场耦合、输电容量计算和电网运行、配电、日内和更长期限容量分配，以及单独的市场管理产出 |
| representative_product | 已完成的一个边界传输方向上的输电容量日前显式拍卖服务 |
| production_route | 核对受托拍卖容量规格，受理投标及出清，通知结果及签发适用权利凭证，再核实最终结果 |
| market_state | 一个交付日、一个方向的生效拍卖结果，具备要求的权利凭证且未经取消而失效 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 受托分配平台向 TSO 及注册市场参与者提供一次日前显式容量拍卖服务 |
| How much | 法国—瑞士竞价区边界一个传输方向、一个交付日及其所有适用市场时间单元的一次已完成拍卖 |
| How well | 核对生效规则版本、投标截止记录、拍卖结果和参与者通知及结果最终生效情况。授予权利时，核验已交付适用的有效权利文件。核对所有取消或替代记录。 |
| How long or cycle | 从接收本场拍卖的 TSO 容量报价信息及准备拍卖规格起，到结果最终生效且要求的权利文件已交付。声明后续取消或更正的核查截止时间。交付日的各时间单元用于界定拍卖产品。 |
| reference_flow_link | `completed_auction` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的一个边界传输方向上的输电容量日前显式拍卖服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 物品数量单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 分配平台和委托 TSO; 日前显式物理输电权利; 起点和终点竞价区; 拍卖标识及替代沿革; 产品和交付日期; 市场时间单元和时区; 生效规则版本及适用日期; 投标截止时间; 通知时间和结果最终生效时间; 权利签发或最终零分配状态; 执行方式和版本; 最终核查截止时间; 观察窗口; 资源所在区域及运营方或供应商边界 |

`item` 对应换算因子为 1 的原生单位 `Item(s)`。同一方向的拍卖可包括多个时间单元、参与者、中标报价、签发的权利文件及公开结果副本。两个方向即使共用一次平台任务或一次公告，也各有独立产出。提供与分配的 MW 及价格为描述性字段。参与者的提名和实测 MWh 不用于服务计数。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_count | 参考产品 | 物品数量 | item | 通过 cp_auction 核对后，每场生效的单向拍卖计一次。每项清单数量均按参考流归一。 |
| m_electricity | office_electricity; platform_electricity | 能量 | MJ | 按区域和时间区间保留实际计量的 kWh，按每 kWh 为 3.6 MJ 转换，并核对电表边界。 |
| m_cloud | purchased_compute | 处理器资源时间 | vCPU-hour | 采用实际可比服务和服务区域中已交付的 vCPU 小时数。若记录为 vCPU 秒，则除以 3600。单独记录存储和数据传输的单位及资源池。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 受托平台接收确定交付日及方向的日前容量报价信息，并准备适用的拍卖规格 |
| starting_condition_role | TSO 提供的容量报价属于信息输入。前景起始于为已识别的拍卖做准备。 |
| product_classification_scope | 受委托的法国—瑞士边界日前显式物理输电容量拍卖，属于 CPC 3.0 85681 的子集 |
| recursive_input_rule | 对单独外购的拍卖处理任务，可使用经核实的服务边界，或对其可归属资源进行建模。核对任务责任及与平台和供应商资源记录的重叠。 |
| upstream_dataset_requirement | 按区域、时段、单位及已含层级匹配实际办公、托管、设备和其他重要交换。将未能匹配的链接记录为缺口。 |
| disclosure | 声明角色证据、进度与结案、纳入的执行方式、资源及供应商范围、分配依据、排除项和覆盖程度。公布脱敏证据摘要。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_delegation | 服务边界 | 纳入依据 TSO 信息开展的准备工作、投标及适用的信用额度检查、按方向出清、结果通知和核对、异议处理及必要权利文件签发。计入归属于本场拍卖的支持与重试活动。一般性参与者注册、周期性抵押品管理和财务管理以及无关市场运营单独核算。 | unsd-cpc3-85681; swissgrid-delegation; jao-daily-rules-2025 |
| b_finality | 截止点 | 根据 2024 年 12 月版规则，第 26 条对标为 CH-FR 的日程规定，常规条件下投标在交付日前一天 09:45 截止。按单向拍卖规格和适用时区记录实际截止时间。平台在投标截止并完成适用的信用额度检查后确定结果，公开暂定汇总结果、通知投标参与者，并发送暂定权利文件。第 34 条规定，可在指定期限内且最晚于通知后 30 分钟提出异议。若未因结果错误被取消，结果自通知参与者起 90 分钟后具有约束力。按第 37 条，平台在发送暂定结果后 15 分钟内发送权利文件，权利文件在异议期结束前保持暂定状态。按当期生效版本核实结果最终生效及必需权利文件有效交付，并核查至声明的截止时间是否发生导致结果失效的取消。 | cre-approval-2025; jao-daily-rules-2025 |
| b_routes | 替代执行方式 | 已取消或被替代的尝试产出为零。替代拍卖或后备分配须经该事件适用规则允许，且运营方证明只有一个生效的单向结果，并提供适用的有效权利凭证，才可计数。未作为生效结果发布的测试或模拟产出为零。将后备执行与常规拍卖分层记录。仅改变结果发布渠道不产生额外产出。 | jao-daily-rules-2025; jao-results-2022 |
| b_physical | 相邻服务与核算 | 排除发电、所交易电力、提名和物理交付、TSO 容量计算、电网资产、网损、平衡、服务完成后的权利削减和下游结算。投标、容量、拍卖价格、抵押品、拥塞收入和经核实的平台报酬仅作为属性或货币记录。纳入平台自身购买的电力及服务供应商的可归属资源。 | rte-interconnection; swissgrid-delegation; jao-daily-rules-2025 |
| b_resources | 资源系统 | 筛查办公能源、独立计量的计算设施用电、设施附加能耗、外购计算与数据服务、相应硬件的生命周期和重要的设备退役活动。适用且重要时，将专用存储、数据传输、办公供热、冷却水、制冷剂排放、出差和废物流逐项列为独立交换并取得一手证据。在增列资源前核对供应商已覆盖的各层级。 | ghg-product-standard-2011; gsf-sci-1-1-0 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| prepare | 准备单向拍卖 | required | 确认委托、规则、方向、交付安排和可供容量 | 拍卖组织 | per reference flow |
| clear | 受理投标、核验和出清 | required | 核对投标截止、最终输入版本、检查和单向出清任务 | 分配活动 | per reference flow |
| complete | 通知并核实生效结果 | required | 对应通知、权利处理结果及取消或替代状态 | 参考产出 | per reference flow |
| support | 提供可归属的运营方及外购资源 | required | 筛查重要负荷，对每项有证据的资源只归属一次 | 前景支持 | per reference flow |

### 过程：准备单向拍卖（`prepare`）

#### 输入

##### 产品流

在 `cp_auction` 中保存容量报价、方向及规则版本。该信息用于证明起始条件，无前景电网供电交换。

### 过程：受理投标、核验和出清（`clear`）

#### 输出

##### 产品流

在 `cp_auction` 中记录状态、出清与执行标识，将实测工作负载关联至 `support`。投标和出清记录作为内部证据。

### 过程：通知并核实生效结果（`complete`）

#### 输出

##### 产品流

###### 已完成的单向拍卖服务（`completed_auction`）

采用实际运营方、拍卖标识、交付日、产品和方向，并在各次尝试及通知版本间进行核对。只有运营方确认拍卖依适用规则有效完成并说明无需签发权利文件的原因，才能计入最终零分配的结果。未结案或已取消的执行无可计数产出。

- 选定流：已完成的一个边界传输方向上的输电容量日前显式拍卖服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：1 item
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_auction`
- 来源：`jao-daily-rules-2025`；`swissgrid-delegation`

### 过程：提供可归属的运营方及外购资源（`support`）

#### 输入

##### 产品流

###### 办公用电（`office_electricity`）

采用分配平台运营场所的可归属用电。归属计量值前，核对工作站、服务器负荷及公共设施的电表覆盖范围。

- 选定流：分配平台办公室购入的电网电力
- 流属性/单位：能量 / MJ
- 数量规则：按 cp_office 将可归属的办公实测用电由 kWh 转为 MJ，按参考流归一。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_office`
- 来源：`ghg-product-standard-2011`

###### 独立计量的计算设施用电（`platform_electricity`）

适用于运营方自营独立计算设施且可归属实际实测用电的情形。范围涵盖拍卖专用计算及权利处理，并包括计量边界内适用的共享设施附加能耗、存储和通信。

- 选定流：运营方自营计算设施购入的电网电力
- 流属性/单位：能量 / MJ
- 数量规则：按 cp_platform 将可归属的独立计量计算设施用电由 kWh 转为 MJ，按参考流归一。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_platform`
- 来源：`gsf-sci-1-1-0`；`ghg-product-standard-2011`

###### 外购虚拟计算（`purchased_compute`）

适用于外购虚拟 CPU 服务并具有 vCPU 小时证据的情形。匹配服务实际等级和服务区域。另行计入其他云服务或供应商的用电、冷却和设备前，应核对该产品已覆盖的供应层级。

- 选定流：外购虚拟 CPU 处理服务
- 流属性/单位：处理器资源时间 / vCPU-hour
- 数量规则：按 cp_cloud 将可归属的已交付 vCPU 小时数按参考流归一。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_cloud`
- 来源：`gsf-sci-1-1-0`；`ghg-product-standard-2011`

###### 运营方自营服务器硬件（`server_share`）

当所匹配的背景数据按质量计量时，采用实际在范围内的服务器硬件份额。重要的自有网络设备和办公设备单独计入。核对外购计算服务已覆盖的供应商设备。

- 选定流：运营方自营拍卖处理服务器
- 流属性/单位：质量 / kg
- 数量规则：按 cp_asset，以有据可查的设备净质量乘以可归属的有效服务小时比例，得出每参考流的 kg。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_asset`
- 来源：`gsf-sci-1-1-0`；`ghg-product-standard-2011`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_workload | 共用场所和平台资源池 | 优先直接归属实测用量。对有充分证据的剩余资源池，采用覆盖全部工作负载且有因果关系的实测依据，包括反向拍卖、其他边界、其他时间期限和一般市场管理。办公负荷采用相匹配的任务或工作站时间，计算用电采用按能耗加权的处理和交付工作负载，重要的存储和通信资源池分别匹配。仅当证据表明负荷相当时才可在两个方向间均分。未获支持的闲置或未解析资源池须明确列示。 | gsf-sci-1-1-0; ghg-product-standard-2011 |
| a_retries | 替代执行和未成功活动 | 将可归属的返工计入生效产出的活动分子一次。无生效产出的失败尝试仅在有证据对应可比的单向拍卖组、运营资源池和观察期时归属该组，产出仍为零。工作量有差异的实际后备方式单独分层。 | jao-daily-rules-2025; ghg-product-standard-2011 |
| a_no_market_denominator | 拍卖记录及附属交付物 | 权利、分配通知及公开或参与者副本用以证明结果已交付。用实际活动记录分出单独委托的市场管理。参考流分母排除 MW、MWh、价格、特许费或服务费、拥塞收入、投标和权利文件数量。工作负载数量只能在验证与资源池存在因果关系后用于分配。 | unsd-cpc3-85681; jao-daily-rules-2025; ghg-product-standard-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_auction | complete | completed_auction | 运营方单向拍卖台账和交付记录 | 委托及参与条件、规则版本和适用日期、去标识化拍卖和执行编号、方向、产品日期、本地时差和时间单元、容量报价、投标截止、出清状态、结果版本、参与者通知、异议与最终生效证据、权利签发和有效性或确认零分配的原因、取消或替代沿革、执行方式 | 核对规格、执行和权威结果状态。将参与者通知及适用的有效权利凭证对应到同一个生效方向结果。记录截至核查截止时导致失效的取消，剔除副本、取消及未有定论的结果。 | item | 每场单向拍卖、每次尝试和最终处理结果 | 从接收容量报价至有效结果及适用权利交付，并核查至声明截止点 | 分配平台与 TSO 和参与者的接口 | 每场独立完成的单向拍卖计一次产出，按参考流归一。 | 带版本的运营方导出记录、授权、核对结果、脱敏的参与者通知或权利证据 |
| cp_office | support | office_electricity | 办公电表和工作记录 | 供电区域与电压、电表和时间区间边界、kWh、可归属活动和公共负荷分配依据 | 按受益业务将计量或账单及其涵盖的分项负荷与活动对应核对。 | kWh | 每个有贡献的区间和工作记录 | 纳入的运营与支持活动 | 实际办公场所或有证据的远程工作地 | per reference flow | 电表或账单、相应负荷分配依据及核对结果 |
| cp_platform | support | platform_electricity | 计算设施电表和工作负载记录 | 服务区域、时间区间、IT 和设施用电 kWh、已含附加能耗、规范化任务标识、用量和工作负载合计 | 核对计算资源池、电表与日志。匹配准备、投标处理、出清、权利处理及相关存储或通信的实际资源分配依据。如有重要冷却能耗，用匹配实测数据归属一次。 | kWh | 每个有贡献的计量区间和相应工作负载区间 | 适用执行、可归属支持及限定期限内存储 | 运营方实际自营的计算设施 | per reference flow | 电表、设施边界、资源核对及工作负载覆盖 |
| cp_cloud | support | purchased_compute | 外购计算交付记录 | 服务区域和等级、计费 vCPU 小时或实测 vCPU 秒、任务标识、预留和归属、已包含的存储、通信、冷却和设备 | 把已购服务用量对应至范围内的工作负载，并核对预留及消耗用量与计费合计。连接实际交付产品的背景数据，或记录供应商数据缺口。 | vCPU-hour | 每个用量和计费周期 | 纳入的处理、返工和有明确范围的支持 | 实际提供拍卖服务的供应商区域 | per reference flow | 用量台账、合同覆盖和匹配的背景证据 |
| cp_asset | support | server_share | 资产与利用记录 | 设备配置、净质量、时段和总有效服务小时、纳入的归属服务小时数、退役依据 | 采用经核实的配置净质量和有效寿命证据。核对各项纳入用途分得的有效服务小时与总量。 | kg | 建模开始、配置或生命周期变更及用量区间 | 报告用量和有证据的有效寿命 | 范围内运营方自营计算资产 | per reference flow | 资产记录、相同基准的用量日志、寿命估计与不确定性 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_count | completed_auction | 关联各次尝试和副本后，对每场单向拍卖及其交付日只计一个最终生效结果。每个适用方向分别计一次。仅在核实时认可效力完备的零分配结果。最终生效或必需权利证据缺失的情形仍待解决。 | cp_auction | 已完成单向拍卖次数 | jao-daily-rules-2025 |
| c_pool | 共享资源池 | 逐个匹配资源池，从实测总量中扣除直接归属部分。将有证据的剩余量乘以目标工作负载分配依据占全部工作负载依据的比例，再加回直接归属量。电表或供应商服务边界须相互排除重复。证据不足的剩余量保留为缺口。 | cp_auction; cp_office; cp_platform; cp_cloud; cp_asset | 按各独立资源归属的用量 | ghg-product-standard-2011; gsf-sci-1-1-0 |
| c_energy | office_electricity; platform_electricity | 可归属的实测用电以每 kWh 乘 3.6 MJ 转换。仅对未含设施附加能耗的测量补计有依据的附加能耗。 | cp_office; cp_platform | 每参考流的 MJ | ghg-product-standard-2011; gsf-sci-1-1-0 |
| c_compute_time | purchased_compute | 适用时将已交付 vCPU 秒除以每小时 3600 秒。归属后将可比的已交付 vCPU 小时数归一。 | cp_cloud | 每参考流的 vCPU-hour | gsf-sci-1-1-0 |
| c_asset | server_share | 将经核实的净质量乘以可归属服务小时与有证据的同基准有效服务小时之比。 | cp_asset | 每参考流的 kg | gsf-sci-1-1-0 |
| c_cohort | 代表性数据集 | 按计划交付日期和一致分层确定适用的单向拍卖集合，跟踪每场至最终处理状态。汇总该组各项独立交换的资源用量及有证据的失败活动，除以该组已完成且去重的单向拍卖正计数。明确核对未归属活动及悬而未决的事件。 | cp_auction; cp_office; cp_platform; cp_cloud; cp_asset | 每参考流的交换量 | jao-daily-rules-2025; ghg-product-standard-2011 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_delivery | completed_auction | 在受控记录中保存生效版本、单向范围、时间及状态沿革。仅公开脱敏摘要，排除投标内容、参与者身份、保密财务字段及基础设施细节。 | cp_auction |
| dq_pools | support | 核对资源池覆盖、资源归属、单位匹配、供应商已包含层级以及未观测用量的表示方式。对重要的闲置负荷、分配假设和硬件寿命做敏感性分析。缺值作为缺口，不能视为零。 | cp_office; cp_platform; cp_cloud; cp_asset |
| dq_representativeness | 代表性数据集 | 声明观察区间、分层以及适用尝试、完成、被替代、取消和未解决拍卖的数量。记录交付日安排、执行方式、平台工作负载及供给区域差异。 | cp_auction; cp_office; cp_platform; cp_cloud; cp_asset |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_scope | completed_auction | 核实受托运营方、TSO、参与者接口、日前显式物理输电容量产品及一个适用方向。核对当期规则版本及适用交付日。拒绝将隐式耦合电力交易、其他期限和直接运营电网声明为该服务。 | unsd-cpc3-85681; swissgrid-delegation; rte-interconnection; jao-daily-rules-2025 |
| v_completion | completed_auction | 核对投标截止、公布结果、参与者通知、异议和最终生效、适用的权利记录及运营方最终处理意见。追溯截至核查截止点的替代和取消。只有公开汇总结果、未签发必需权利文件或最终生效状态无定论时，结论均不确定。若声明有效零分配，须向运营方核实。 | jao-daily-rules-2025; jao-results-2022 |
| v_count | 参考及拍卖组 | 核查唯一键覆盖情况，确保每场生效的单向拍卖在适用日程内只计一项产出。核对各次尝试状态、留存结果和副本。组平均值须以经核实的正产出计数为分母。 | jao-daily-rules-2025; ghg-product-standard-2011 |
| v_inventory | support | 核对平台与供应商边界、办公及计算设施电表、单位转换、硬件份额、按工作负载归属及资源总量。重要用量无法匹配、流身份缺失、层级重复或范围不明时，标记清单不完整。确认货币转移、输电容量 MW 和交付电量 MWh 未纳入拍卖服务的物理清单。 | jao-daily-rules-2025; ghg-product-standard-2011; gsf-sci-1-1-0 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 受托运营的一次已完成单向物理输电容量日前显式拍卖的生命周期清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 用于时间边界、范围、工作负载、授权及资源来源相当的受托单向拍卖建模 |
| excluded_use | 电网或发电影响、交付电量、容量数值、市场耦合电力交易、其他期限、单独市场管理或对物理拥塞影响的主张 |
| required_metadata | 产品及角色、方向、适用规则版本、日程、完成及截止证据、执行方式、采样窗口、资源所在区域、供应商覆盖、分配与排除范围 |
| required_quality_disclosure | 计数及结果证据完整性、计量及供应商边界、遗漏活动和数据覆盖、未解决流身份、分配与寿命不确定性 |
| update_trigger | 规则、日程或产品、委托、执行方式、按工作负载分配、区域供给、基础设施构成或代表性出现重大变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85681 | official_guidance | 联合国统计司，《CPC 3.0 解释性说明》，2025 年 6 月 30 日，第 454 页，小类 85681 与 85682。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=454 | 输电容量交换中介的归类及其与配电中介的区别 |
| swissgrid-delegation | official_guidance | Swissgrid，《拥塞管理》，瑞士—法国，显式拍卖及日内分配。https://www.swissgrid.ch/en/home/customers/topics/congestion-mgmt.html | RTE 与 Swissgrid 的职责、委托 JAO 以及区别于日前拍卖的日内服务 |
| rte-interconnection | official_guidance | RTE，《法国互联线路准入》，取得互联容量部分。https://www.services-rte.com/en/learn-more-about-our-services/access-to-french-interconnections.html | 区分 JAO 显式分配、隐式电力市场耦合、日内分配与其后的提名 |
| jao-participation-2022 | handbook | JAO《参与协议修正案第 19.1 号》，第 1 页、第 3 至 4 页，附件 1 第 3 节及附件 4。https://www.jao.eu/sites/default/files/2022-01/20220101_JAO_Participation%20Agreement_Amendment_19.1.pdf | 2022 年时期的参与协议结构及分方向适用性的证据 |
| jao-results-2022 | dataset | JAO《每日拍卖结果》，2022 年 1 月 19 日公布、对应 1 月 20 日市场交付期。<https://www.jao.eu/news/daily-auction-results-20012022>。原始工作簿 Sheet2，B58:F83 和 H58:L83。https://www.jao.eu/sites/default/files/news/mail/Results_20220120.xls | 网站出现问题后通过公告发布的实际分方向汇总结果与各市场时间单元。工作簿及公告均未提供参与者权利、最终生效、供应商工作负载或实测资源用量。 |
| cre-approval-2025 | standard | CRE 2025 年 4 月 3 日第 2025-99 号决定及英文每日容量分配规则附件。https://www.cre.fr/documents/deliberations/regles-dallocation-de-capacites-journalieres-et-de-long-terme-sur-la-frontiere-suisse.html | 法国对法国—瑞士边界规则的批准，生效日期由相关 TSO 确定 |
| jao-daily-rules-2025 | standard | JAO《瑞士边界每日容量分配规则》，资源中心于 2025 年 6 月 25 日列载的 2024 年 12 月版，第 4 条、第 25 至 37 条及第 39 至 43 条、附件 1 至 3。https://www.jao.eu/sites/default/files/2025-04/1744706144743dailyswb_2025_public.pdf | 说明产品、角色、规格、投标、通知、最终生效、权利凭证及取消和后备措施。第 4 条载明自 2025 年 5 月 1 日起的交付期，并设有批准和生效条件。该版不能证明历史工作簿对应拍卖适用相同时间安排。 |
| ghg-product-standard-2011 | standard | 世界资源研究所与世界可持续发展工商理事会，《产品生命周期核算与报告标准》，第 7 至 9 章。https://ghgprotocol.org/product-standard | 边界、数据采集与分配原则 |
| gsf-sci-1-1-0 | standard | 绿色软件基金会，《软件碳强度规范》v1.1.0，程序及软件边界部分。https://sci.greensoftware.foundation/ | 按工作负载归属、实测信息技术用电以及硬件隐含负荷边界，未提供拍卖特定因子 |
