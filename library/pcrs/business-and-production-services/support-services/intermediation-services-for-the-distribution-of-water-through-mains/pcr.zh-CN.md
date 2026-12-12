---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-the-distribution-of-water-through-mains
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
content_maturity: authored_methodology
---

# 商业客户管网供水合同第三方经纪服务

## 1. 范围与适用性

本方法适用于根据商业客户书面指示，代为安排新签、更换零售商或续签管网供水合同的第三方经纪人。客户与独立于经纪人的供水零售商签订供水合同。经纪人撮合采购，获得可单独识别的客户服务费或供应商佣金。经纪人不取得水的经济所有权，不以自身名义作为合同主要义务方购水，也不运营供水管网。批发供应商或管网运营商承担实体供水。零售商在合同中承担供水和零售账户相关职责。英国英格兰商业零售市场的监管机构 Ofwat 记录了上述分工，Utility Helpline 和 UK Utility 发布的客户条款载明了单独的经纪服务范围和报酬。本方法以这些资料作为市场实例，实际供应职责须依据具体合同核实。

CPC 3.0 子类 85684 涵盖由其他供应商通过管网供水的经纪或代理服务。本方法适用其中较窄的范围，即为符合条件的商业客户促成已获接受的供水合同。排除自营供水或转售、直接零售供水、管网运营、非管网供水、排污及污水服务、单独转介线索、未参与合同安排的价格或用水建议，以及交接后的账单、监测或咨询服务。若供水与污水采购打包，须提供可区分的供水范围和经纪活动归属凭证。范围和负荷不可拆分的混合服务不适用。来源 `unsd-cpc3-water-2025`、`unsd-cpc3-intro`、`ofwat-tpi-2022`、`ofwat-retail-roles-2020`、`utility-helpline-terms-2026`、`uk-utility-water-terms`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-the-distribution-of-water-through-mains |
| classification_refs | CPC 3.0 85684，管网供水中介服务（较窄范围） |
| covered_products | 按服务费或佣金计酬、促成一份符合条件且获接受的商业客户管网供水合同的采购经纪服务 |
| excluded_products | 水转售或零售供水、管网运营、非管网供水、排污或污水、通用咨询、仅转介线索和持续账户服务 |
| representative_product | 获接受的商业客户管网供水合同经纪服务 |
| production_route | 受托并核实范围 → 征集比较零售报价 → 记录客户选择 → 零售商接受并办理交接 |
| market_state | 商业客户和独立零售商均接受的经纪合同安排，管网供水范围和经纪报酬依据均有记录 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为商业客户安排管网供水合同，由独立于经纪人的零售商签约，并明确实体供水方 |
| How much | 一份获接受、载明客户、零售商、供水点和供水期限的已促成合同 |
| How well | 核对经纪权限、客户指令或同意、零售商确认、符合条件的管网供水范围，以及可单独识别的经纪报酬。核实唯一合同及交接记录。 |
| How long or cycle | 从授权采购案件立项到向客户及零售商确认交接为止。声明交接和交接前更正的截止点。将供水期限作为限定信息。 |
| reference_flow_link | `accepted_contract` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 获接受的商业客户管网供水合同经纪服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 司法辖区和市场; 客户资格; 经纪权限和角色; 签约零售商和实体供应方的职责; 供水点数量和管网服务范围; 单独采购或可单独归属的打包范围; 新签、更换或续签; 期限和生效日; 可识别的报酬依据和支付方; 案件立项、接受及交接日期; 服务渠道; 观察窗口和资源边界 |

计数单位 `item` 对应换算因子为一的 `Item(s)`，表示一份获接受的合同安排。覆盖多个已列供水点的同一份合同只计一次。报价、签字、供水点、用水量和收费等信息用于表征案件，计数始终以合同为单位。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | 参考产品 | 物品数量 | item | 按 cp_case 核对，每份唯一且获接受的合同计一次。所有清单行采用一致的每参考流基准。 |
| electricity_units | office_electricity; computing_electricity | 能量 | MJ | 保留 kWh 实测值，按每 kWh 对应 3.6 MJ 换算。匹配供电地区、电表边界和时段。 |
| passenger_distance | passenger_rail | 旅客运输周转量 | passenger-km | 采用每位旅客实际铁路行程的各相关区段里程，保留运输方式和区域。区分车辆行驶里程与旅客周转量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 经纪人受理符合条件的商业客户管网供水采购案件，权限、经营场所及服务范围有记录 |
| starting_condition_role | 受理及范围核查构成经纪前景起点，使用客户既有账单及计量记录作为信息依据 |
| product_classification_scope | 为合格商业客户促成已获接受的管网供水合同的第三方采购服务，为 CPC 3.0 85684 的子集 |
| recursive_input_rule | 对另行签约的比选或合同文件编制等成果，列作一次经核实的投入，也可用对应的归属活动替代该投入。核对委托任务，避免经纪服务重复计入。 |
| upstream_dataset_requirement | 将电力、交通、设备或托管数据集与实际地区、时段、活动单位及覆盖层匹配，标明无法匹配或取得的上游链接。 |
| disclosure | 声明参与方和权限、案件时段及交接、打包排除项、实际办公室和托管地区、第三方职责、共享资源驱动量、覆盖范围及清单缺口。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_broker_work | 经纪案件 | 纳入资格和范围核查、授权和输入核验、向供应商询价和比选、沟通或议价、安排合同、确认及交接。纳入可归属的交接前重复报价、驳回申请和更正。续签须有独立授权及另行获接受的合同。 | ofwat-tpi-2022; utility-helpline-terms-2026 |
| b_party_boundary | 范围与合同各方 | 排除零售供应和持续零售账户管理，以及批发方取水、处理、输配、漏损及管网资产。排除污水收集和处理及非管网供水。用水量及与其挂钩的水价或佣金是合同及报酬凭证，不属于物理前景交换。 | unsd-cpc3-water-2025; unsd-cpc3-intro; ofwat-retail-roles-2020; uk-utility-water-terms |
| b_resource_scope | 支持资源 | 纳入实际使用且可归属的办公室电力和设备、出行、自营计算和外购托管。另计供应商电力、供冷、设备、存储或网络用量前核对服务已包括的层。筛查重要的办公供暖、办公室用水、制冷剂释放、设备报废、用纸和废物，逐项单列适用交换和记录，或披露缺口。 | ghg-product-standard-2011; gsf-sci-1-1-0 |
| b_cutoff | 交接 | 以前景成果获接受且有凭证的交接为终点。纳入经纪人在此前对被驳回或替换文件所做的更正，分列此后的账单工作、常规账户管理、用水审计及供水期间监测。 | utility-helpline-terms-2026; ghg-product-standard-2011 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| intake | 授权和筛查商业案件 | required | 核实经纪人获得的授权、供水点范围及资格 | 经纪活动 | 每参考流 |
| compare | 征集并比较零售报价 | required | 处理适用报价并保留客户选择凭证 | 经纪活动 | 每参考流 |
| handoff | 安排、核对并交接获接受的合同 | required | 核对供水范围的接受和交接 | 经纪活动和参考产出 | 每参考流 |
| support | 提供办公、计算和出行资源 | required | 记录观察到的资源使用并归属到案件工作或匹配案件组 | 前景支持 | 每参考流 |

将授权、报价、沟通、更正以及签署或等效合同凭证按案件关联保存。采用活动标识在 `support` 中一次性登记环境交换。过程间流转的内部记录用于审计。

### 过程：授权和筛查商业案件（`intake`）

#### 输入

##### 产品流

核实采购授权、管网接入和符合条件的供水点。在 `cp_case` 中将客户原始记录与实际供水及排污范围核对。受理凭证属于起始条件。

### 过程：征集并比较零售报价（`compare`）

#### 输出

##### 产品流

安排合同前，在 `cp_case` 中保留符合条件的报价、磋商以及客户选择或拒绝的记录。将报价和版本关联延续到交接，并在 `support` 中归属比选或返工所用的资源。

### 过程：安排、核对并交接获接受的合同（`handoff`）

#### 输出

##### 产品流

###### 获接受的商业客户管网供水合同经纪服务（`accepted_contract`）

按同一合同键核对各方角色、授权范围、供水点、期限、报酬依据、接受和交接。被替换的草案、未完成报价和取消的尝试计零个已接受合同。

- 选定流：获接受的商业客户管网供水合同经纪服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：1 item
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_case`
- 来源：`unsd-cpc3-water-2025`；`utility-helpline-terms-2026`；`uk-utility-water-terms`

### 过程：提供办公、计算和出行资源（`support`）

#### 输入

##### 产品流

###### 经纪办公用电（`office_electricity`）

采用可归属的实测办公室供电，涵盖工作终端及直接相关场地负荷。记录地区、电压和报告时段。同一办公室总表覆盖的电量仅计一次。

- 选定流：供给经纪办公室的电网电力
- 流属性/单位：能量 / MJ
- 数量规则：每参考流归属的实测办公用电，由 kWh 换算为 MJ。见 cp_office。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_office`
- 来源：`ghg-product-standard-2011`

###### 单独计量的经纪人自营计算设施用电（`computing_electricity`）

只用于办公室电表范围之外有记录的实际自营计算。采用匹配的计量或有凭据的记录一次性纳入可归属的设施附加负荷。使用利用量日志在案件间划分实测电量。

- 选定流：供给经纪人自营计算设施的电网电力
- 流属性/单位：能量 / MJ
- 数量规则：每参考流归属的实测计算用电，由 kWh 换算为 MJ。见 cp_compute。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_compute`
- 来源：`gsf-sci-1-1-0`；`ghg-product-standard-2011`

###### 外购虚拟计算服务（`purchased_compute`）

适用于以 vCPU 小时交付虚拟处理器容量，并能由合同用量和匹配的供应商清单佐证的服务。保留实例类型和地区。若实际供应采用其他可核实单位，或包含存储、网络或其他服务，使用供应商匹配服务和原生单位并核对重叠交换。无依据的层记作缺口。

- 选定流：虚拟处理器计算服务
- 流属性/单位：按时段提供的虚拟计算容量 / vCPU-hour
- 数量规则：每参考流归属的供应商虚拟处理器小时数。见 cp_cloud。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_cloud`
- 来源：`gsf-sci-1-1-0`；`ghg-product-standard-2011`

###### 经纪办公笔记本电脑制造份额（`laptop_share`）

实际使用时纳入在用笔记本电脑可归属的制造份额。采用实际设备配置的实测或有凭证的净质量。另行筛查其他设备，对各项重要贡献采用独立记录计算。

- 选定流：笔记本电脑
- 流属性/单位：质量 / kg
- 数量规则：每参考流归属的笔记本电脑净质量。见 cp_asset。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_asset`
- 来源：`gsf-sci-1-1-0`

###### 经纪工作铁路客运服务（`passenger_rail`）

采用乘客里程凭证纳入案件实际铁路出行。其他运输方式使用独立交换。多用途出行只计有凭证的经纪份额。

- 选定流：铁路旅客运输服务
- 流属性/单位：旅客运输周转量 / passenger-km
- 数量规则：每参考流归属的旅客周转量。见 cp_rail。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_rail`
- 来源：`ghg-product-standard-2011`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_direct_then_shared | 共用前景支持资源 | 优先细分和直接归属有实测的案件用量。对各剩余资源池采用与物理消耗相关的实测驱动量，如按功率加权的终端使用时长、硬件及负载相匹配的计算时长或有凭证的乘客里程。统一所有受益方的资源池范围、记录时段和分配驱动量。识别闲置容量并核对余量，披露无法归属的负荷。 | ghg-product-standard-2011; gsf-sci-1-1-0 |
| a_attempts | 驳回、取消或返工案件 | 已完成案件的失败尝试和返工归入原案件，直至交接。只有证据表明未获验收的案件与匹配案件组属于同一经纪业务和代表性观察期时，才将失败活动归入该组。各失败案件的产出均记零。核对并报告剩余无法匹配的活动，避免任意转嫁给成功案件。 | utility-helpline-terms-2026; ghg-product-standard-2011 |
| a_separate_services | 混合采购 | 以实际任务日志和匹配资源记录将供水经纪与污水、其他公用事业和独立交付服务细分。使用参考计数前核实独立供水服务或可论证的供水范围。佣金、服务费和水费仅用作范围凭证。分配不采用这些金额或合同用水量作为物理驱动量。 | unsd-cpc3-intro; uk-utility-water-terms; ghg-product-standard-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | handoff | accepted_contract | 合同和案件登记 | 假名化案件键和合同键；尝试及版本号；各方身份职责和权限；经营场所及供水点标识；供水与排污范围；客户指令或接受；零售商确认；交接；期限；报酬依据和支付方；处理结果和服务分层 | 将签署或等效确认的条款和授权与客户及零售商通信核对。将尝试关联至案件结果，对确认及多场所合同记录去重。 | item | 每个案件、每次尝试和交接 | 从立项到声明的交接或失败结案 | 经纪人、纳入的代理方及零售商和客户界面 | 按唯一合同键，每参考流计一个获接受的产出。 | 脱敏的授权书、费用披露、接受和交接记录之间的核对 |
| cp_office | support | office_electricity | 电表及活动记录 | 场址、电表边界、电压及时段；kWh；直接计量负荷；终端功率和使用时长；受益方和案件工时 | 核对分表和办公室总表。按与各负荷池相匹配且有记录的用量或占用凭证归属办公室剩余负荷。 | kWh | 每计量时段和案件活动 | 与观察到的案件工作重叠的期间，直至截止 | 经纪人办公室和有记录的远程办公地 | 每参考流 | 电表或账单、时段匹配、归属和余量核对 |
| cp_compute | support | computing_electricity | 场址计量和工作负载记录 | 设施、地区、电压及计量区间；IT 和设施 kWh；服务、任务、硬件和利用量；存储时长与容量；纳入的附加负荷 | 识别办公室电表重叠。依据匹配的日志分配独立计量的设施负荷池，并核对 IT 与设施计量边界。实测未涵盖附加负荷时，方可采用经核实的同场址同时段附加负荷。 | kWh | 每计量时段和工作负载 | 计算活动及可归属存储，直至截止 | 单独计量的经纪人自营计算设施 | 每参考流 | 电表、计算负载、经核实的附加负荷边界及核对记录 |
| cp_cloud | support | purchased_compute | 供应商交付及资源使用记录 | 工作负载和实例类型；地区；计量的 vCPU 小时；闲置或预留用量；清单边界、存储、网络和设备层覆盖范围 | 以案件标签关联供应商交付和用量记录。采用实际交付产品的边界，记录匹配的上游覆盖范围。将账单资源与已归属用量和余量核对。 | vCPU-hour | 每资源时段和计费服务期 | 案件工作及归属托管资源，直至截止 | 实际供应服务和服务地区 | 每参考流 | 消耗台账和匹配的供应商清单，或明确缺口 |
| cp_asset | support | laptop_share | 资产配置和使用记录 | 资产及配置；净质量；退役或有凭证的可用服务时长；工作量、受益方和归属时长 | 称量实际配置设备或采用配置专用规格证据。以同一基准将归属服务时长除以有凭证的全部可用服务时长，核对各受益方制造份额。 | kg | 建立清单、设备配置变更和每分摊期 | 报告期使用及实际或有凭证的预计寿命 | 经纪人实际使用的笔记本电脑 | 每参考流 | 资产、净质量、寿命依据、使用日志和敏感性记录 |
| cp_rail | support | passenger_rail | 出行凭证 | 旅客人数；目的；案件标签；区段日期、起讫点和铁路路线距离；多用途归属 | 按案件活动核对车票和行程。使用实际路线距离和旅客数。其他方式单列，多用途行程按有凭证的用途归属。 | passenger-km | 每相关行程区段 | 服务于案件的出行，直至截止 | 实际出行路线 | 每参考流 | 行程、里程依据和出行与案件关联记录 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| allocate_pool | 共享交换 | 对各交换及匹配时段，从实测资源池总量扣除直接归属量。将有凭证的余量乘以案件匹配驱动量与所有受益方驱动总量的比值，再加上直接归属量。无分母依据时，将余量作为明确缺口保留。 | cp_case; cp_office; cp_compute; cp_cloud; cp_asset; cp_rail | 各交换按案件归属的用量 | ghg-product-standard-2011; gsf-sci-1-1-0 |
| convert_energy | office_electricity; computing_electricity | 将归属用电量 kWh 乘以 3.6 MJ/kWh。仅计量 IT 用电时，在适用且有匹配证据的情况下乘一次附加负荷因子。 | cp_office; cp_compute | 每参考流的 MJ | ghg-product-standard-2011; gsf-sci-1-1-0 |
| asset_share | laptop_share | 将实测净质量乘以案件归属的可用服务时长占比，核对有记录寿命期间的累计制造份额。 | cp_asset | 每参考流的 kg | gsf-sci-1-1-0 |
| rail_distance | passenger_rail | 将每段实际铁路出行人数乘以路线距离，在汇总前归属有凭证的经纪活动份额。 | cp_rail | 每参考流的 passenger-km | ghg-product-standard-2011 |
| matched_cohort | 汇总数据集 | 按声明观察期内的立项日期选择可比案件，追踪至交接或失败截止以获得完整结果。按原子交换汇总匹配案件及归属失败活动用量，再除以同一集合内去重后的获接受合同产出数量，该数量须为正数。保留未匹配案件和缺口台账。 | cp_case; cp_office; cp_compute; cp_cloud; cp_asset; cp_rail | 每参考流各交换的原生单位用量 | utility-helpline-terms-2026; ghg-product-standard-2011 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | accepted_contract | 在受控访问环境中保留可审计的职责、报酬及接受记录链接。发布去标识的计数、日期和覆盖范围。 | cp_case |
| dq_inventory | support | 核对直接、共享及未归属用量，确认实际资源分母并标注缺失范围。分别报告活动和上游清单的覆盖范围，对存在实质不确定性的分配开展敏感性检验。 | cp_office; cp_compute; cp_cloud; cp_asset; cp_rail |
| dq_comparability | matched_cohort | 声明案件选择、截止点、地域和范围、供水点特征、续签组合、渠道、数据缺口、接受及失败数量。采用可比案件组，对结果未确定的案件另行记录。 | cp_case; cp_office; cp_compute; cp_cloud; cp_asset; cp_rail |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_eligible_output | accepted_contract | 核实经纪人获得的授权、独立签约零售商和实际管网供应方职责、可识别的经纪报酬、客户和零售商接受以及交接。若各方职责或供水范围未明确，或属于通用建议、直接供水或不可分割的混合采购，则不适用。 | unsd-cpc3-water-2025; unsd-cpc3-intro; ofwat-retail-roles-2020; utility-helpline-terms-2026; uk-utility-water-terms |
| v_count | accepted_contract; matched_cohort | 核对唯一获接受合同键和期限，将相关供水点归在同一份合同内。已接受合同计数排除重复项和零产出的尝试。将尝试及失败活动与原案件或匹配分层核对。归一化前计数须为正数。 | utility-helpline-terms-2026; ghg-product-standard-2011 |
| v_resources | support | 核对实际计量边界和 kWh 换算、外购服务单位和上游范围、可用寿命份额、各方式乘客里程，以及供应商用量与办公室用量是否重复。适用用量、上游链接或归属凭证未解决时，记录为清单不完整。 | ghg-product-standard-2011; gsf-sci-1-1-0 |
| v_exclusions | 服务范围 | 核实供水账单、水量及佣金作为合同凭证处理，筛查可单独归属的污水、实体供水、零售供应和无关服务。经纪结果不用于表征供水影响或减排。 | unsd-cpc3-intro; ofwat-retail-roles-2020; uk-utility-water-terms |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一次获接受的合同经纪服务的前景清单，按实际用量归属资源并披露上游链接 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 可匹配职责、市场和可观测服务特征的商业客户管网供水采购经纪投入 |
| excluded_use | 实体供水、零售账单或账户运行、污水、非管网供水、通用公用事业咨询，以及用作水量或水质变化声明 |
| required_metadata | 参考流限定信息、脱敏审计链接、案件日期和结果、电表与供应商范围、实测活动及分配驱动量，以及缺口与数据覆盖说明 |
| required_quality_disclosure | 抽样范围、获接受与失败数量、活动记录、资源及供应商代表性、排除或未测量层、标识缺口和分配不确定性 |
| update_trigger | 合同职责、采购范围或渠道、供水点组合、组合业务流程、办公室或计算资源，以及代表性接受或活动记录发生实质改变 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-water-2025 | official_guidance | 联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，第 454 页，类别 8568 及子类 85684 和 85686；https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=454 | 核实由其他供应商经管网供水的经纪或代理活动，并区分非管网供水经纪 |
| unsd-cpc3-intro | official_guidance | 联合国统计司，CPC 3.0 导言，第 33 段及第 96 段；https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Introduction.pdf | 以报酬换取撮合服务，将标的经济所有权和实际供应排除在经纪产出之外 |
| ofwat-tpi-2022 | official_guidance | Ofwat，《商业零售市场的第三方中介互动》，2022 年 12 月 14 日；https://www.ofwat.gov.uk/wp-content/uploads/2022/12/Open_Letter_TPI_retailer_interaction_14_Dec_2022.pdf | 商业客户借助经纪人选择及签约零售商、权限凭证示例 |
| ofwat-retail-roles-2020 | official_guidance | Ofwat，《既有企业对有效市场的支持审查》，2020 年，第 3 节；https://www.ofwat.gov.uk/wp-content/uploads/2020/08/Review-of-incumbent-company-support-for-effective-markets.pdf#page=12 | 区分批发方的实体供水和管网资产与零售商的客户及账单活动 |
| utility-helpline-terms-2026 | handbook | Sidney Phillips Ltd（Utility Helpline 商号），客户服务条款，2026 年 9 月生效，第 1–2、5–7、9–10、13–15 及 18 节；https://www.utilityhelpline.co.uk/terms-conditions | 已发布的经纪条款界定供水合同的独立签约方、权限、列明的服务费或佣金，以及合同安排和交接流程 |
| uk-utility-water-terms | handbook | UK Utility 服务条款，第 3 和第 13 条；https://s3.eu-west-1.amazonaws.com/cdn.webfactore.co.uk/15209-15209-terms_and_conditions.pdf#page=4 | 独立的供水采购佣金公开条款，包括一例按用水量计佣，仅用以核实角色和报酬 |
| ghg-product-standard-2011 | standard | WRI/WBCSD，《产品生命周期核算及报告标准》，第 7–9 章；https://ghgprotocol.org/product-standard | 清单边界、前景一手记录和按物理关系归属的原则 |
| gsf-sci-1-1-0 | standard | Green Software Foundation，软件碳强度规范 v1.1.0；https://sci.greensoftware.foundation/ | 实测能耗、支撑信息通信技术设施和设备分摊概念，未采用默认因子 |
