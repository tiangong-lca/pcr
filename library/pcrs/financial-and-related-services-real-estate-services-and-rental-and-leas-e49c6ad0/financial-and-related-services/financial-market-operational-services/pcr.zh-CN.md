---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.financial-market-operational-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 金融市场运营服务

## 1. 范围与适用性

本 PCR 适用于有组织的商品期货交易场所实际运营、且已经结束的一个日历报告月。获认可的交易所运营人向会员机构提供已实际运行的场所。通过会员接入的参与者与场所服务的直接接受方各自独立。识别运营人、场所、可独立举证的上市期货范围及当月报告的后续版本。要求有该范围的实际运行活动和已经结束并对账的月度记录。产品是运营人为所声明的期货市场在该期间提供的服务。边界包括已声明服务期间的可用保障，以及可归属且重要的准备、运营及结账活动。区分已有记录的无活动、中断和证据缺失。

ICE Futures Europe 截至 2024 年 12 月 31 日的法定报告记载该机构实际运营期货及期权交易所，为会员机构提供接入，并涵盖 ICE 布伦特原油期货。其战略报告合并列示全年的布伦特期货及期权活动。运营人历史档案在 2024 年 9 月行的 Futures → Brent 列记录了该已结束月份的实际活动，期权单独列示。英国税务海关总署公布的截至 2024 年 5 月 10 日的认可交易所名单佐证运营人的历史身份。这些相互可区分的记录证明运营人角色及已结束月度的实际活动。运营人公开月表未证明内部签认、账户层的接收、按功能拆分的实际运营范围或相应设施和资源用量。运营人的董事报告另指向英国集团层的能源与碳披露。建模须使用相匹配的服务范围与环境证据，限制访问受控记录。

ICE Clear Europe Limited 是同一集团内的独立法人，其 2024 财年战略报告披露为 ICE Futures Europe 等多家市场清算，并按年度合报布伦特期货及期权清算活动。这些资料单独证明下游角色及实际清算活动，无法确定与本场所匹配的月度报告范围或单笔交易。场所法定报告还列明独立管理的数据分发及单列的基准业务。

CPC 3.0 子类 71551 涵盖商品期货交易所运营和所需设施。本 PCR 仅适用于其中有组织的上市商品期货运营。排除经纪及会员机构的客户订单服务（71522）、下游清算与结算（证券处理及清算参见 71523）、市场及参与者监管或监测（71552）、单独期权活动、独立行情分发和报价业务、基准管理、托管，以及交易对手自身的交易及投资活动。即使运营人同时承担场所运行和行为监测，也须区分这两类工作。标的实物的生产、运输或交付在场所服务边界之外。成交量、持仓量、头寸、价格及其他财务数量不能计量实物资源。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.financial-market-operational-services |
| classification_refs | CPC 3.0 71551 金融市场运营服务，范围更窄 |
| covered_products | 为可独立识别的上市商品期货范围实际提供、已结束并对账的一个报告月场所运营 |
| excluded_products | 经纪、客户交易、期权及不可拆分的混合范围、清算与结算、金融市场监管、数据及基准产品、托管及标的商品活动 |
| representative_product | 获认可运营人为匹配市场范围及日历报告月实际提供的上市商品期货场所服务 |
| production_route | 确认可归属的场所就绪工作 → 期间提供和维持范围内设施 → 对账并结束运营人月度服务记录 |
| market_state | 已结束日历报告月的实际运营，具备明确的产品范围与完结证据 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 对象 | 提供上市商品期货场所运营，并完成匹配的月度运营报告 |
| 数量 | 同一个获认可运营人、场所及已声明且可独立识别的期货范围对应的一个已结束日历报告月 |
| 质量 | 匹配运营人与场所资格、已观察的供给及活动、产品专属报告、已知服务中断和经过确认的实际对账。 |
| 时间或周期 | 声明日历月、报告时区、实际服务覆盖及结账日期。纳入可归属准备、服务可用及结账工作。 |
| reference_flow_link | reconciled_venue_operating_month |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已对账的上市商品期货交易场所月度运营 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 获认可的运营人及场所边界; 上市期货系列及覆盖; 获准参与者服务角色; 日历起止及时区; 实际活动证据及报告版本链; 服务供给和中断覆盖; 有日期的结账及对账; 运营场址及工作时段; 已区分的相邻服务; 实际资源及供应商覆盖 |

使用换算系数为 1 的原生单位 Item(s)。匹配的运营人、场所、期货范围和月份组合只计一次，同月更正沿用同一产出。不得对同一服务同时计入单独产品月和重叠的捆绑范围。日期、活跃账户、报告、合约和交易可用于认定或描述范围。符合要求的产出仍为一个报告月。比较清单前披露月长及所含功能和支持范围。不得根据汇总统计推断具体交易时段或持续无中断服务。

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_month` | reconciled_venue_operating_month | 物品数量 | Item(s) | 依据 cp_reconciled_month 对相匹配、已结束并对账的月份计一次。公开统计只证明其报告粒度的活动。 |
| `measure_electricity` | readiness_power, venue_operations_power, period_close_power | 能量 | kWh | 按实际场址、区域及时段汇总实测或以实物量归属的用电。关联数据需要时按 1 kWh 等于 3.6 MJ 换算，并核对设施和供应商覆盖。 |
| `measure_compute` | hosted_venue_compute | 已分配虚拟处理器容量与时间的乘积 | vCPU·h | 按实际交付资源类别，汇总相容且有记录的已分配虚拟处理器数量与时长乘积。核实供应商计量单位及覆盖。缺少相匹配的实物证据时不换算为用电量。 |
| `measure_storage` | venue_reporting_storage | 占用数据量与时间的乘积 | GB·h | 对相容存储时段按十进制占用 GB 乘以时长并汇总。确认实际涵盖的副本，并区分占用量与时间的乘积、容量及传输量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 运营人具备已核实资格和可独立识别的上市商品期货范围，并有在声明当月实际提供服务的证据。 |
| starting_condition_role | 以运营资格及范围作为适用条件。纳入可归属所计量范围的设施准备及维持工作。 |
| product_classification_scope | 针对一个获认可场所、产品范围和已对账月份实际提供的运营人侧上市商品期货场所服务 |
| recursive_input_rule | 仅分配所声明场所实际使用的实物资源及采购服务。匹配运营人和供应活动，剔除与独立角色及产品重叠的部分。 |
| upstream_dataset_requirement | 核实供应功能、区域、期间、单位及实物边界。叠加关联流之前确认已包含的设备、用电、制冷、存储及连接。 |
| disclosure | 声明运营人、场所和产品范围、月份及报告版本、实际服务覆盖、排除项、结账和更正日期、场址覆盖及资源缺口。按要求保护参与者、设施和供应商标识。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_readiness` | venue_readiness | 纳入为已声明服务实际维持设施运行准备和运营接入的可归属工作。区分一般市场行为监测、会员客户服务和相邻业务的设置。具备证据时按受益期间分配共用就绪工作。 | `unsd-cpc3-71551`, `ife-2024-operator`, `hmrc-rie-2024`, `ec-pef-2021` |
| `sb_venue` | live_venue_operations | 纳入为会员提供适用场所、可归属的持续服务和运营人侧记录编制。包括设施实际提供服务时可归属的就绪负荷，有证据证明运行但未观察到交易的时段亦适用。排除经纪、单独行情服务及交易后处理与清算。 | `ife-2024-operator`, `ife-2024-monthly`, `ice-clear-europe-2024`, `ec-pef-2021` |
| `sb_close` | venue_period_reconciliation | 纳入运营人核对已观察服务及完成版本化报告所必需的工作。分开下游清算记录和资源。更正关联原月份。 | `ife-2024-monthly`, `ice-clear-europe-2024`, `ec-pef-2021` |
| `sb_nonphysical` | 所有过程 | 运营人活动统计只用于证明实际发生、范围及可比性。使用单独举证的资源量。财务记录、成交量及标的商品数量均不作为实物清单。 | `ife-2024-operator`, `ife-2024-monthly`, `ec-pef-2021` |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| venue_readiness | 场所运行准备及范围维护 | required | 纳入使指定服务在本月就绪的实际工作，限可归属份额 | 确认已运行场所范围并准备服务设施 | 实际准备记录和匹配服务范围 |
| live_venue_operations | 场所实际提供及运营记录 | required | 纳入当月实际覆盖的可用时段及适用运营工作 | 为所声明期货市场提供场所并记录实际范围内的运营 | 匹配的月度期间、可用及活动证据 |
| venue_period_reconciliation | 运营人月度对账与结账 | required | 纳入运营人对已结束月份适用记录的核验和结账 | 核对市场范围并验证已完成产出 | reconciled_venue_operating_month |

对所有有记录的重要实物交换建模。实际可归属且单独计量的制冷及楼宇服务、连接、设备维修或退役、用品、差旅和处理应补充纳入。增加测量值前识别采购托管和设施服务所含电力。区分运营人自有与外购活动，即使由同集团供应。重要遗漏、未知使用及不明重叠保留为覆盖缺口。

### 过程：场所运行准备及范围维护 (`venue_readiness`)

#### 输入

##### 产品流

###### 场所就绪用电 (`readiness_power`)

纳入为适用场所准备及维持所归属的实际运营人场址用电。

- 选定流：低压电力
- 流属性/单位：能量 / kWh
- 数量规则：汇总实际支持当月且经核实的场所就绪工作的实测或实物归属用电。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_readiness_power`
- 来源：`ec-pef-2021`

### 过程：场所实际提供及运营记录 (`live_venue_operations`)

#### 输入

##### 产品流

###### 实际场所运营用电 (`venue_operations_power`)

纳入运营人侧为实际服务所用设备与运营的已确认供电，并对照捆绑设施及托管投入核对计量边界。

- 选定流：低压电力
- 流属性/单位：能量 / kWh
- 数量规则：汇总已核实的范围内用电及有证据的可归属基线负荷。去除场址、设备和关联供应覆盖重复。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_venue_operations_power`
- 来源：`ec-pef-2021`

###### 托管场所计算服务 (`hosted_venue_compute`)

仅在供应商单位及边界匹配时，纳入为适用运营人服务单独供应的虚拟计算资源。

- 选定流：托管虚拟处理器分配服务
- 流属性/单位：已分配虚拟处理器容量与时间的乘积 / vCPU·h
- 数量规则：按相容的实际交付类别将已核实虚拟处理器分配量乘以对应经过时长并汇总。分开已包含的供应服务。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_hosted_venue_compute`
- 来源：`ec-pef-2021`

###### 可归属的场所服务器制造 (`venue_server_manufacture`)

硬件制造未纳入既有供应范围时，计入运营人控制的实际服务器可归属制造份额。

- 选定流：服务器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：各适用设备台数乘以有证据的适用容量时长，再除以单位相容、为正的寿命期容量时长。独立运行用电只记一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_venue_server_manufacture`
- 来源：`ec-pef-2021`

###### 托管场所运营记录存储 (`venue_reporting_storage`)

纳入实际为运营人服务记录所用且不在计算或设施服务边界内的存储。

- 选定流：托管对象存储服务
- 流属性/单位：占用数据量与时间的乘积 / GB·h
- 数量规则：按实际存储层级和区域汇总已核实的占用量与时间乘积。供应商已含的副本存储只计一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_venue_reporting_storage`
- 来源：`ec-pef-2021`

### 过程：运营人月度对账与结账 (`venue_period_reconciliation`)

#### 输入

##### 产品流

###### 场所月度对账用电 (`period_close_power`)

纳入运营人侧实际期间对账及结账的已核实用电。

- 选定流：低压电力
- 流属性/单位：能量 / kWh
- 数量规则：汇总实测或以实物量归属的用电，核对前序工作及供应服务覆盖。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_period_close_power`
- 来源：`ec-pef-2021`

###### 可归属的场所对账工作站 (`period_close_workstation`)

在关联供应范围之外，纳入期间结账实际使用工作站的可归属制造份额。

- 选定流：台式工作站
- 流属性/单位：物品数量 / Item(s)
- 数量规则：设备台数乘以实测适用活动小时，再除以有记录且为正的寿命期活动小时。用电另列。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_period_close_workstation`
- 来源：`ec-pef-2021`

#### 输出

##### 产品流

###### 已对账上市商品期货场所报告月 (`reconciled_venue_operating_month`)

实际运营服务、有证据的产品范围和已确认期间结账相互匹配时计一个月。

- 选定流：已对账的上市商品期货交易场所月度运营
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_reconciled_month`
- 来源：`ife-2024-operator`, `ife-2024-monthly`, `hmrc-rie-2024`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_service_task` | 共用场所、相邻服务和期间 | 分配资源前按场所、职能和报告期间细分实际工作。即使共用设施或集团供应商，也须区分运营、市场监管、数据分发及清算。共用就绪工作只归属有证据的受益范围及期间。 | `ife-2024-operator`, `ice-clear-europe-2024`, `ec-pef-2021` |
| `alloc_physical_use` | 共用数字及设施资源 | 使用实测用电、有证据的因果容量时长、设备活动时间或其他相容实物需求。将适用及其他用量与总量核对。按有证据的分配容量或分开计量的活动与基线归属实际共用的待机负荷，只有证实预留容量实际用于保障该服务供给时才纳入。合约量、订单量、财务价值和设备简单计数不能证明实物份额。 | `ec-pef-2021` |
| `alloc_supplier_coverage` | 托管服务和自有投入 | 相同供应资源只计一次。服务已经包含电力、硬件、制冷或存储时，只为单独核实的实物交换增加流。采用物理依据仍不能拆分期货与其他产品的资源时，保留未解决范围，不按财务活动摊分。 | `ife-2024-operator`, `ife-2024-monthly`, `ec-pef-2021` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_readiness_power | venue_readiness | readiness_power | 电表及就绪记录 | 场址、供电、期间、千瓦时、计量范围及覆盖职能 | 将读数或相容实物份额关联适用工作，核对共用范围及前期计入情况。 | kWh | 每个纳入计量时段 | 实际可归属就绪工作 | 实际运营人就绪场址 | 每参考流 | 有日期的计量及匹配工作 |
| cp_venue_operations_power | live_venue_operations | venue_operations_power | 计量及场所工作记录 | 供应商、国家或区域、期间、千瓦时、计量覆盖及归属运营用量 | 使用分区读数或实测因果份额。核实并行职能并核对供应覆盖后汇总。 | kWh | 每个匹配计量时段 | 实际观察到的服务供给及可归属待机 | 实际场所运营及设备场址 | 每参考流 | 计量读数及有记录的实物分配 |
| cp_hosted_venue_compute | live_venue_operations | hosted_venue_compute | 供应商资源计量记录 | 服务类别、区域、有记录的已分配虚拟处理器、时长及已含实物交换 | 将实际分配时段与已核实供应匹配，检查已包含项目，剔除另行记录的重叠。 | vCPU·h | 每个相容计量时段 | 实际匹配范围的服务用量 | 实际供应区域 | 每参考流 | 供应商资源计量及范围证据 |
| cp_venue_server_manufacture | live_venue_operations | venue_server_manufacture | 资产及硬件服务记录 | 资产引用、配置、服务边界、范围内容量时长及相容寿命期用量 | 核实实际设备及制造覆盖，匹配适用用量与寿命期单位，披露假设及排除职能。 | Item(s) | 每台适用在用资产 | 实际分配用量及有证据寿命边界 | 实际部署区域 | 每参考流 | 资产台账、制造范围及有记录寿命期用量 |
| cp_venue_reporting_storage | live_venue_operations | venue_reporting_storage | 供应商占用记录 | 适用存储范围、层级、区域、十进制占用 GB、时长及副本范围 | 将适用场所记录和占用量与时间乘积匹配，对照供应商及捆绑计算记录核对。 | GB·h | 每个占用计量时段 | 到已声明截止为止的实际服务核算存储 | 实际托管区域 | 每参考流 | 存储计量及已核实副本边界 |
| cp_period_close_power | venue_period_reconciliation | period_close_power | 电表及对账工作记录 | 场址、计量边界、期间、千瓦时、匹配工作和供应限制 | 将读数或使用份额关联适用对账工作并去除重复覆盖。 | kWh | 每个适用计量时段 | 实际对账及结账 | 实际运营人结账场址 | 每参考流 | 有日期读数及已核对工作记录 |
| cp_period_close_workstation | venue_period_reconciliation | period_close_workstation | 资产及设备使用记录 | 设备引用、配置、适用小时、寿命期活动小时及已含制造 | 核实实际应归属范围及用量，分配前比较设备和供应范围。 | Item(s) | 每台实际适用工作站 | 观察到的期间结账工作 | 实际设备场址 | 每参考流 | 资产、活动用量及寿命证据 |
| cp_reconciled_month | venue_period_reconciliation | reconciled_venue_operating_month | 场所资格、服务证据、月度报告及经确认的结账 | 运营人、场所、产品范围、日期及时区、活动、可用、版本、确认结账及已知缺口 | 核对运营人月报、实际运营及有日期的对账范围。仅保留获准引用及汇总服务证据，不含交易细节。 | Item(s) | 合格月份计一次 | 已结束的报告月至完成对账 | 实际运营人服务区域 | 每参考流 | 经核实角色及范围、实际服务及相匹配的已对账报告 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_venue_month_count` | reconciled_venue_operating_month | 运营人、场所、期货范围、实际运营和已核实结账相匹配时，对唯一月份计一次。修订、账户、市场报告及交易不增加产出。 | cp_reconciled_month 及相匹配的活动、范围与结账记录 | 以 Item(s) 表示的已对账场所报告月数 | `ife-2024-operator`, `ife-2024-monthly` |
| `calc_resource_share` | 共用实物交换 | 将符合条件的共用实测量乘以有记录可归属用量，再除以相容且为正的驱动量总计。硬件制造按相容的适用用量与有证据寿命期服务总量之比分配。核对所有份额与源总量。 | 实测或供应商核实的实物总量、相容驱动量及适用寿命证据 | 以交换单位表示的归属量 | `ec-pef-2021` |
| `calc_reference_inventory` | 清单数量 | 对相容可归属量去重汇总，再除以经核实且为正的已对账月数。一个合格月分母为 1 Item(s)。每项清单交换保留其分子单位。 | 已核对数量及已核实完成月数 | 每参考流的实物量及关联服务量 | `ec-pef-2021` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_role_scope | 运营人和适用期货产品 | 核实法定运营角色和对所列场所及期货范围实际提供的设施。以适用历史记录交叉核对认可资格。区分清算、客户服务、监管与数据职能。 | 有日期的资格、实际运营范围及活动边界证据 |
| dq_complete_period | 期间完结、更正及实际活动 | 将月份、已声明时区、范围内实际活动和最终对账报告按同一范围匹配。记录中断及披露缺口，适用时使用独立的自有或供应商记录。 | 版本化活动报告、运营人结账引用及可用证据 |
| dq_resources | 实物清单 | 匹配地点、日期、相容实物单位、工作量归属及供应商已含项目。核对计量和供应记录以识别重复或未覆盖的工作。 | 场址或供应记录、适用设备及对账证据 |
| dq_confidentiality | 报告 | 采集获准引用、汇总实物数据及范围证据。研究产出不纳入参与者记录、内部设施设计和个别交易细节。 | 访问受控的引用及可披露的汇总信息 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `val_venue_boundary` | 产品范围 | 要求经核实运营人及产品范围的实际场所服务。区分上市期货、期权及其他产品，并区分经纪、清算、行为监测和数据服务。 | `unsd-cpc3-71551`, `ife-2024-operator`, `ife-2024-monthly`, `ice-clear-europe-2024` |
| `val_month_close` | 参考数量 | 要求相匹配的运营范围、实际完成的月份、观察活动及有日期的对账。年度集团统计或下游清算汇总不能替代月度证据。 | `ife-2024-operator`, `ife-2024-monthly`, `ice-clear-europe-2024` |
| `val_role_period` | 服务报告 | 区分实际可用、已记录中断及未核实覆盖。核对场所、范围及月度产出无重叠，更正沿用原报告版本链。 | `ife-2024-monthly`, `ec-pef-2021` |
| `val_physical` | 单位及清单 | 要求有限非负的量、相容实物单位、经核实的正数月数及无重复资源覆盖。披露重要未解决的 UUID、数量和供应限制。 | `ec-pef-2021` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一个已对账上市商品期货场所运营报告月的生命周期清单 |
| downstream_use | 对声明月份经核实的运营人服务实物足迹建模 |
| allowed_use | 匹配时长、就绪及实际可用性、职能和清单覆盖后比较相同口径的运营服务 |
| excluded_use | 交易或财务建议、订单或系统实现、由市场统计推算资源、清算、基准、托管及数据产品和实物商品交付 |
| required_metadata | 运营人、场所及期货范围、日期及时区、实际活动证据、对账及版本、可用覆盖、运营场址和供应商边界 |
| required_quality_disclosure | 归属驱动量、共用负荷、供应所含范围、报告更正或缺失、实际可用性和未解决的实物量或流身份 |
| update_trigger | 运营资格、场所、期货范围、服务期间、可用性、报告修订、供应商或重要实物覆盖发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-71551 | official_guidance | [联合国统计司 CPC 3.0 释义，2025 年 6 月 30 日，PDF 第 391 页及子类 71522、71523](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=391) | 确认运营服务，并区分监管、经纪和清算。 |
| ife-2024-operator | literature | [ICE Futures Europe 2024 财年法定报告，战略报告印刷第 1—2 页、PDF 第 4—5 页，董事报告印刷第 13 页、PDF 第 16 页](https://www.ice.com/publicdocs/Annual_Report_and_Financial_Statements_for_the_Year_Ended_31_December_2024.pdf#page=4) | 确认实际运营人、会员用户、期货运营、年度期货与期权合报及独立的下游和数据角色，以及所述英国集团能源报告边界。 |
| ife-2024-monthly | literature | [ICE Futures Europe 历史成交量，2024 年 9 月行，Futures → Brent 列](https://www.ice.com/historical-volumes-ifeu) | 证明已结束月份在公布期货范围的实际活动，独立于期权列。 |
| hmrc-rie-2024 | official_guidance | [英国税务海关总署 STSM123030，截至 2024 年 5 月 10 日获认可投资交易所](https://www.gov.uk/hmrc-internal-manuals/stamp-taxes-shares-manual/stsm123030) | 从独立来源佐证历史认可状态及负责认可的机构。 |
| ice-clear-europe-2024 | literature | [ICE Clear Europe Limited 2024 财年法定报表，战略报告，印刷第 1—2 页，PDF 第 4—5 页](https://www.ice.com/publicdocs/clear_europe/ICE_Clear_Europe_Limited_Statutory_Accounts_2024_UK_GAAP.pdf#page=4) | 单独确认该清算法人服务多个交易所及合报的年度清算活动。 |
| ec-pef-2021 | method_factor | [欧盟委员会建议 (EU) 2021/2279，附件一第 3—4 节](https://eur-lex.europa.eu/eli/reco/2021/2279/oj) | 支持确定功能单位、生命周期边界、清单完整性和按实物关系分配。 |
