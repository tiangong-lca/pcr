---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-electricity-distribution
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
content_maturity: authored_methodology
---

# 大不列颠配电网非居民用电供电合同经纪服务

## 1. 范围与适用性

本规则适用于大不列颠一个非居民场址中，为一个计量受电点有偿促成供电合同的服务。中介经客户授权，在企业客户与独立供电商之间促成销售，由第三方运营的本地配电系统承载供电。更换供电商和经纪续约均可纳入，但须有该受电点的合同供电起始及报酬证据。CPC 3.0 85682 涵盖通过他方运营的配电系统促成电力销售的经纪或代理服务。本规则仅涵盖其中在大不列颠完成的非居民单点业务，范围较窄。排除居民用电、无法核实单点服务记录的多点业务、实体配电、输电容量中介、发电、以自营方式从事批发交易、燃气和单独提供的咨询。来源 `unsd-85682`、`uk-electricity-act`、`ofgem-tpi` 和 `ofgem-distribution`。

在 *Weardale 诉 Engie* 一案中，Weardale 为其位于 Crook（Bishop Auckland 一带）的营业场址实际购电。判决记载，前四份合同由 Utilitywise 经纪，第五份由 Ideal Energy and Fuels 经纪，Engie 是售电方，并记载了佣金预付及随后按用电量清算的方式。第五份合同在判决时仍在执行，判决区分了 Ideal 最初取得的议价权限与促成第五份合同前取得的缔约权限。该系列合同涉及两块电表。Ofgem 在 2016 年延展供电许可的通知确认了 Engie 的持牌售电角色，区域配电资料佐证了经英格兰东北部本地配电网供电的路径。区域资料无法确认任一电表对应的实际配电运营商，也无法将单份合同、计量点管理编号（MPAN）、实际供电起始及付款串联起来。每笔建模业务均须采集这些记录。来源 `weardale-engie`、`ofgem-engie-supply`、`npg-northeast`、`ofgem-distribution` 和 `elexon-mpan`。

在 *Expert Tooling 诉 Engie* 一案中，上诉法院记录了 Utilitywise 实际受托、Engie 为客户在英格兰东北部的场址安排售电合同，以及供电合同下实际支付的预付佣金。最高法院随后依当事人合意准许上诉，并判 Expert Tooling 胜诉。两案均有实际商业安排，且说明议价或签约权限、费用披露及实际付款须分别取证。既往佣金条款和有争议的披露情况仅为案件事实。应按客户类别和交易日期所适用的文件核实实际合同条款、披露要求及任何争议解决机制的适用资格。来源 `expert-hearing`、`expert-appeal`、`expert-supreme`、`ofgem-tpi` 和 `ofgem-licence`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-electricity-distribution |
| classification_refs | CPC 3.0 85682，配电中介服务（较窄范围） |
| covered_products | 有偿并经授权促成大不列颠一个非居民计量受电点已开始履约的一份供电合同或续约 |
| excluded_products | 居民用电或缺少核实证据的多点服务、实体发电输电配电、电力直接转售、输电容量交易、燃气、仅提供报价的咨询、无偿转介及作为产出的失败线索 |
| representative_product | 一笔已开始供电且经纪报酬已核对的单点供电合同经纪业务 |
| production_route | 核实权限和受电点 → 取得并传达报价 → 取得有据可查的接受 → 核实合同开始供电 → 核对归属于该业务的经纪报酬 |
| market_state | 独立供电商已在匹配的受电点开始合同供电，中介的经纪报酬有据可查，已支付或留存，并已核对至声明的截止时点 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 经授权促成并办结独立供电商向大不列颠企业客户的一个配电网计量受电点售电的业务 |
| How much | 一个受电点在一个生效合同期内的一笔合格经纪业务 |
| How well | 将客户实际授权、客户接受或授权签署、独立供电商对该点的生效确认、实际配电运营商身份及归属于同一笔业务的正数已付或已留存报酬逐项对应。费用、披露和签约权限须分别取证。 |
| How long or cycle | 自可归属的受理和促成活动起，至供电商开始供电和经纪费核对为止，记录至声明的截止时点。后续更正归回原业务。纳入已界定业务组内可归属的共用工作和符合范围的失败尝试。 |
| reference_flow_link | `activated_placement` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已开始供电且经纪报酬已核对的单点供电合同经纪业务 |
| 参考流属性 | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 企业客户及其资格类别; 中介、授权范围及日期; 作为售电方并承担供电风险的持牌供电商; 服务配电运营商和配电路径; 编码后的非居民场址和 MPAN 或受控关联; 更换供电商或续约、协议版本及生效合同期; 供电生效日期和证据; 费用支付方、形式、披露证据、付款与调整凭证; 服务场址和数字交付方式; 业务组时间窗口和截止时点 |

计数单位是对应同一合同、受电点和合同期的已交付经纪服务。报价、单条电价记录、经纪发票、电表更换、合同修订或分期支付均不另行计数。件数流属性和单位组确定计量基准，具体服务交换流的 UUID 仍须另行核实。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| placement_count | reference product | Number of items | Item(s) | 符合 cp_placement 的条件后，每个唯一业务键计一次。经供电商确认的续约，须有独立经纪服务及匹配报酬的证据，方可按新合同期单独计数。 |
| broker_electricity_mj | office_power; owned_host_power | Net calorific value | MJ | 按 1 kWh = 3.6 MJ 转换实测中介用电量，保留实际资源场址、电力供应和电压信息。客户账单用电量仅用于核对报酬。 |
| equipment_mass | workstation; retired_workstation | Mass | kg | 采用具体配置设备的质量或接收时的废物称重值，乘以有据可查的服务组归属使用比例，比例以设备全寿命用量为基准。 |
| compute_time | purchased_compute | Time | h | 按配置和区域采用实际归属的实例小时数。必要时将计量的实例分钟数除以 60。匹配供应商服务清单，避免对已覆盖环节另加电力。 |
| storage_time | purchased_storage | Storage capacity-time | GB h | 按存储层和位置对归属容量随时间积分。记录供应商所报单位，以字节和十进制 GB 统一换算。 |
| transfer_volume | purchased_transfer | Transferred data volume | GB | 用有据可查的传输字节数除以十亿，换算为十进制 GB。保留方向、路径和覆盖范围。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 大不列颠的非居民客户为明确的计量受电点提出购电经纪委托，并授权独立经纪商在有证据的范围内开展工作。 |
| starting_condition_role | 纳入可归属的委托受理、授权和受电点核查、报价比较、沟通、提交、供电生效跟进和费用办结工作。纳入实测的支撑资源以及归属范围内未成功的业务活动。 |
| product_classification_scope | 经授权、有偿促成大不列颠一个非居民受电点通过他方运营的本地配电系统开始购电，为 CPC 3.0 85682 的子集 |
| recursive_input_rule | 按匹配的覆盖范围纳入一次外购技术服务，或以拆分的实物清单替代。识别并记录重叠和未覆盖环节。 |
| upstream_dataset_requirement | 匹配实际运行场址、电力市场、电压、时期、硬件及供应商服务配置、地理区域和单位。无法核实重要服务的边界或流身份时记录缺口。 |
| disclosure | 明确企业客户资格、角色和受电路径、授权、供电起始和费用的证据，并报告资源匹配时间、直接归属与共用分配、实际实施范围及遗漏。 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_roles | 适用资格和物理边界 | 客户根据与持牌供电商的合同购电。实际服务该点的配电网络运营商（DNO 或 IDNO）通过其网络输送电力。经纪商负责促成交易，不取得电力货权，不交付电力，不承担转售电量或电价风险，也不运营配电网。根据实际协议、受电点和网络记录确认各方职能。仅凭区域资料或供电商发票无法确认实际网络接入。排除所经纪供电的客户用电、发电、输电、电网线路、计量资产和损耗。 | unsd-85682; uk-electricity-act; ofgem-tpi; ofgem-distribution; elexon-mpan |
| b_closure | 授权、报价及供电生效 | 按场址、能源品种及权限核查客户授权及生效日期。授权仅限采集信息或议价时，须由客户接受报价。更换供电商时，核实其供电登记已经生效，并核对合同期内的计量受电记录。原供电商续约时，因供电登记可能没有变化，须取得供电商对新合同期已生效的确认，以及同一点在该期内的首笔基于计量的账单或结算记录。拟定供电日期或签署合同本身不足以证明业务完成。 | weardale-engie; expert-appeal; elexon-mpan; elexon-metering |
| b_fee | 报酬及单独供应的其他服务 | 按交易适用条款及披露核查独立经纪报酬。将客户直接付费或供电商佣金证据与实际付款或留存记录对应，扣除截至截止时点的相关冲销。将预付款、后续清算、偿还和争议记录持续关联至同笔业务。报价费率、客户计量用电、供电价格、税费、固定费及配电网使用费仅用于财务核对。将附带能源管理、燃气、单独咨询和办结之后的账户服务分开。无法以证据拆分服务及资源的捆绑业务不适用本规则。 | weardale-engie; expert-appeal; expert-supreme; ofgem-tpi; ofgem-licence; ofgem-distribution |
| b_resources | 经纪商资源与外购技术活动 | 纳入可归属的现场和远程办公活动及设备，以及实际使用的托管、数据保存、通信和供应商资源。独立核算中介办公用电，不混用所经纪的客户电力。分别筛查供暖、冷却水、备用发电机燃料、制冷剂泄漏、电信、打印、差旅、电子废物等重要资源。每项适用交换单独建模。供应商收费或账单事件本身无法说明物理用量或已覆盖的生命周期环节。 | ghg-product; gsf-sci |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| qualify | 核实客户授权和配电受电点 | required | 促成合同前核实实际受电点及各方角色 | 受理和资格核实 | 每参考流 |
| arrange | 获取并传达报价 | required | 归集相关的寻源、报价、议价和提交活动 | 中介活动 | 每参考流 |
| close | 核实供电生效并核对经纪报酬 | required | 关联授权、已签合同、实际供电和已付报酬 | 最终经纪产出 | 每参考流 |
| support | 提供经纪办公和数字资源 | required | 纳入实际经纪商及其技术供应商相互无重叠的资源边界 | 专用和共用资源 | 每参考流 |

### 过程：核实客户授权和配电受电点（`qualify`）

保留权限范围、独立供电商和配电网角色、受电点及客户类别。以编码方式链接受电点记录。

### 过程：获取并传达报价（`arrange`）

保留实际报价版本、议价记录、合同接受记录以及转换供电商或续约申请。将撤回的报价、重试及更正关联至原请求。这些属于用于活动归集的运营记录。

### 过程：核实供电生效并核对经纪报酬（`close`）

#### 输出

##### 产品流

###### 已开始供电的经纪业务（`activated_placement`）

经授权促成的合同已经开始供电，受电点及供电商核对一致，且截止时点已赚取的净经纪报酬为正并有已支付或留存的证据时，计数一次。已全额冲销、未生效、未支付、未经核实或仍未解决的业务在该截止时点计为零。

- 选定流：已开始供电且经纪报酬已核对的单点供电合同经纪业务
- 流属性/单位：Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_placement`
- 来源：`unsd-85682`；`weardale-engie`；`expert-appeal`；`ofgem-tpi`；`elexon-metering`
- 数量范围：一笔合格业务的规定计数
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：Item(s)
  - 基准：每参考流
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`unsd-85682`；`elexon-metering`

### 过程：提供经纪办公和数字资源（`support`）

#### 输入

##### 产品流

###### 经纪办公用电（`office_power`）

采集实际经纪办公场所可归属的用电量，远程办公用电重要时一并采集。纳入实测办公公用负荷，独立于外购服务用电和客户用电。

- 选定流：经纪办公用电
- 流属性/单位：Net calorific value / MJ
- 数量规则：按 cp_office 得到的每参考流归属办公电量，单位 MJ。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_office`
- 来源：`ghg-product`；`gsf-sci`

###### 中介自营托管用电（`owned_host_power`）

中介自营托管且电量不在办公计量边界内时使用。机房公用负荷只计一次，并另计电力边界之外的重要硬件和其他环节。

- 选定流：中介自营托管用电
- 流属性/单位：Net calorific value / MJ
- 数量规则：按 cp_host 得到的每参考流归属机房电量，单位 MJ。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_host`
- 来源：`gsf-sci`

###### 便携式计算机制造分摊（`workstation`）

匹配经纪商实际使用的便携式办公设备配置。其他可归属设备类型分别建立交换。已由匹配的外购服务覆盖的设备制造不得重复计算。

- 选定流：便携式计算机
- 流属性/单位：Mass / kg
- 数量规则：按 cp_assets 得到的每参考流归属设备净质量，单位 kg。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`gsf-sci`；`ghg-product`

###### 外购虚拟计算实例服务（`purchased_compute`）

用于经纪工作实际购买的可归属虚拟实例有效运行时间，按配置记录。匹配云服务清单的覆盖范围。无法拆分的软件服务须另证其适用单位和交换流。

- 选定流：外购虚拟计算实例服务
- 流属性/单位：Time / h
- 数量规则：按 cp_compute 得到的每参考流归属实例小时数，按实例配置区分。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：生产路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_compute`
- 来源：`gsf-sci`；`ghg-product`

###### 外购托管对象存储服务（`purchased_storage`）

用于有独立凭证且支撑经纪工作的对象存储。按服务商实际存储层核对备份、副本和分配。

- 选定流：外购托管对象存储服务
- 流属性/单位：Storage capacity-time / GB h
- 数量规则：按 cp_storage 得到的每参考流归属十进制 GB h。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：生产路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_storage`
- 来源：`gsf-sci`；`ghg-product`

###### 外购出站数据传输（`purchased_transfer`）

用于有证据的单独外购出站传输，例如对外发送经纪文件、记录或同类数据。对尚未覆盖的重要通信建立单独交换，各网络范围不得重叠。

- 选定流：外购出站数据传输服务
- 流属性/单位：Transferred data volume / GB
- 数量规则：按 cp_transfer 得到的每参考流归属十进制 GB。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：生产路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_transfer`
- 来源：`gsf-sci`；`ghg-product`

#### 输出

##### 废物流

###### 报废便携式计算机（`retired_workstation`）

适用时归集可追溯的实际报废事件。核实匹配的设备清单是否已包含废物处理。

- 选定流：废弃便携式计算机
- 流属性/单位：Mass / kg
- 数量规则：按 cp_retirement 得到的每参考流归属报废质量，单位 kg。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product`；`gsf-sci`

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_subdivide | 经纪、其他业务及供应商投入 | 优先细分专用工作负荷和计量数据。用任务日志及供应商服务范围分开燃气、咨询、单独持续服务以及供电商或配电网工作。共用资源须采用与资源池时间和受益业务相符的、有证据的物理驱动因素。无法拆分或解释的重要环节须保持未解决状态。经纪费用、客户用电量、购电支出及账单笔数均无法确定资源份额或参考产出。 | ghg-product; ofgem-tpi; ofgem-distribution |
| a_driver | 共用办公、设备和数字资源 | 办公设备及托管电力采用实测功率与匹配运行时间，共用办公公用负荷采用有据可查的设施使用份额，设备采用有依据的寿命期内归属使用量。对于可比资源池，以配置和负载调整后的实例时间、存储容量时间积及匹配路径的传输数据量进行分配。以实际工作或资源负载校准任务和事件代理指标，并采用另一种合理驱动因素检验重要分配。对每个资源池核对合格业务、其他业务、闲置及未知份额。 | ghg-product; gsf-sci |
| a_attempts | 合格请求及异常 | 将重复报价、异议、更正及重新向供电商提交的工作归集至最初请求。将为交付范围内服务而进行但失败、撤销、被拒绝或未核实的业务资源负荷保留在同一业务组，产出计为零。所选业务组内缺少业务键的工作可按证据纳入共同支撑活动，披露无法归类的余量。 | ghg-product; weardale-engie; expert-appeal |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_placement | close | activated_placement | 授权、供电商登记或计费及已付报酬台账 | 客户及各方、业务和场址编码；MPAN 与配电运营商；授权范围和日期；已接受的报价和合同期；实际开始供电及计量证据；报酬依据、披露、收款、留存、冲销、争议和截止时点 | 将签署授权、已接受合同、供电商确认与同一受电点已开始供电的用量或结算记录，以及对应业务的付款或留存记录串联。核实供电商和配电登记对应同一点，区分更换供电商和续约。记录实际调整及与批量支付佣金的有效关联。 | Item(s) | 每一请求、供电生效和可归属费用事件 | 合格受理窗口及截止时点前跟进 | 大不列颠实际企业场址、受电 MPAN 和参与各方 | 每参考流 | 脱敏的业务、登记、供电及费用记录，关联关系可复核 |
| cp_work | arrange | 经纪工作负荷 | 工时、通信及任务日志 | 业务、服务标签、场址、时长、实测负载、可比事件数、资格、重试及处理结果 | 为合格业务及相关尝试加标签，同时观测其他服务和公用负荷。将代表性样本与完整资源池核对，记录估算或无法归类的事件的处理方法。 | min | 每项任务或代表性采样时段 | 观测窗口及对应办结跟进 | 所有贡献工作的办公室、远程团队及供应商 | 按资源池核对相互无重叠的任务份额 | 工作负荷和计量匹配及样本覆盖 |
| cp_office | support | office_power | 经校准的计量与办公记录 | 场址、电压、供应市场、计量边界、kWh、时段、专用用途、设备或设施驱动因素及受益活动 | 优先使用专用分表。将可归属的共用办公负荷与其上级计量核对。远程办公重要时采用独立且合理的记录。 | kWh | 各计量及观测期 | 匹配的观测期和跟进期 | 经纪商实际工作场所 | 每参考流 | 电表、设施和用途核对 |
| cp_host | support | owned_host_power | 托管与设施电表 | 场址、供电及电压；机房和 IT 用电；共用负荷；覆盖环节及电能利用效率 | 优先实测设施用电。IT 计量未覆盖设施公用负荷时，仅用核实为同址同期的电能利用效率补入。核对独立电表，避免重复计算办公用电或外购服务用电。 | kWh | 每个计量期 | 匹配的运行、待用供给和跟进期 | 中介自营托管场址 | 每参考流 | 场址和计量边界、公用负荷证据、实测和估算环节 |
| cp_assets | support | workstation | 设备和使用记录 | 配置、净质量、自有或供应商范围、寿命、各活动使用量及全寿命受益活动 | 使用称重值或已核实的特定配置质量。核对用途分配与任务或容量记录，披露寿命和模型估计的余量。 | kg | 每种配置及使用期 | 有据可查的设备使用寿命及业务组使用情况 | 经纪设备所在场址 | 每参考流 | 质量、使用核对和寿命证据 |
| cp_compute | support | purchased_compute | 供应商配置实例日志 | 工作负荷标签、配置、预留时间和活跃时间、区域、相关硬件、运行用电及公用负荷覆盖范围 | 将记录的使用量及相关预留容量与供应商资源池核对。使用匹配的服务数据集或底层资源清单，记录未覆盖的环节。 | h | 每次使用及每个供应商报告期 | 可比业务、支撑和跟进活动 | 实际供应商区域 | 每参考流 | 用量导出和供应商边界匹配 |
| cp_storage | support | purchased_storage | 供应商容量和保留期记录 | 对象或账户标签、字节数、时间、存储层、区域、副本、备份、共用租户及覆盖范围 | 按小时对加标签的和已分配的同存储层字节数积分。核实供应商及单独服务的副本和保存环节仅计一次。 | GB h | 每个使用及供应商报告期 | 截止时点前的可归属保存期 | 实际存储区域 | 每参考流 | 容量时间积导出及覆盖核对 |
| cp_transfer | support | purchased_transfer | 供应商网络日志 | 路径、方向、区域、时间戳、字节、业务或服务标签及网段覆盖 | 汇总匹配的出站字节数并纳入相关重试。检查与存储和计算服务的传输路径是否重叠，记录另行购买的重要路径。 | GB | 每个使用及供应商报告期 | 匹配的观测期和跟进期 | 实际网络和供应商区域 | 每参考流 | 供应商用量、独立网段及单位 |
| cp_retirement | support | retired_workstation | 设备报废记录 | 设备和处理范围、净废物质量 kg、移交日期、接收方及寿命期使用量 | 将实际交付和处理记录与设备使用台账匹配。重要的拆卸组件单独核算，避免重复计入已覆盖的处理过程。 | kg | 每一报废事件 | 实际报废期及对应的可归属寿命期用量 | 设备及处理场址 | 每参考流 | 与设备关联的废物接收单、称重或有证据的废物质量 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| close_placement | activated_placement | 对同一已签供电协议、合同供电商、编码 MPAN 及生效合同期的不同业务编号去重。连续报价、替换业务记录及更正归回同一笔业务。核对授权、接受及供电商在该点已开始售电的证据。扣除已识别的冲销和拒付，核对独立经纪报酬及付款或留存。按用量计费时，仅为费用核对，将有记录的费率与计量账单区间及调整项对应。 | cp_placement | 每参考流 Item(s) | elexon-metering; weardale-engie; expert-appeal; ofgem-tpi |
| allocate_resources | 共用资源池 | 先直接归属各项实测量。对每个剩余共用资源池，以合格业务驱动值除以该池全部受益活动的同口径驱动值，再乘以资源总量。加入专用量并记录余量。对可归属电力使用 3.6 MJ/kWh 换算。对设备制造及寿命终结质量分别应用有证据的寿命期使用份额。 | cp_work; cp_office; cp_host; cp_assets; cp_retirement | 以物理单位表示的归属资源量 | ghg-product; gsf-sci |
| digital_usage | purchased_compute; purchased_storage; purchased_transfer | 按配置和区域累加归属的实例小时数，积分同口径存储为十进制 GB h，按出站路径累加十进制 GB。跨交换核对供应商各环节、预留资源、保存期、副本及传输覆盖。 | cp_work; cp_compute; cp_storage; cp_transfer | 对应交换的 h、GB h 或 GB | gsf-sci; ghg-product |
| cohort_mean | 多笔业务清单 | 按受理日期筛选可比较的合格请求，持续跟踪同一业务组至声明的截止时点。每项归属资源总量均包含未成功但旨在达成该服务的工作，用该组内已核实的合格完成正数 N 作除数。分母为零时不得计算强度结果。单独报告未办结或延迟的业务及其后续影响。存在单笔业务直接记录时，还须纳入同一业务组内有据可查的共用工作和未成功业务的相关份额。 | cp_placement; cp_work; cp_office; cp_host; cp_assets; cp_compute; cp_storage; cp_transfer; cp_retirement | 每参考流的资源量 | ghg-product; gsf-sci |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_trace | activated_placement | 在受控记录中保留可复查的关联关系，共享数据集采用脱敏或假名化凭证。单独使用判决、价目表、区域配电地图、已签报价或费率表不能证实特定受电点的业务已办结。记录现有证据缺口，暂缓计入无法证明的产出。 | cp_placement |
| dq_resources | 办公及供应商清单 | 报告参考期、实测与估算量、驱动因素覆盖和敏感性、已分配和遗漏的供应商环节、场址和地区差异、截止时点及未解决的流身份。不使用无依据的默认数量，保留无法解决的重要缺口。 | cp_work; cp_office; cp_host; cp_assets; cp_compute; cp_storage; cp_transfer; cp_retirement |
| dq_compare | 业务组和工作负荷 | 报告更换供电商或续约、人工或自助工作负荷、适用披露要求、完成和失败业务数及独立外购范围。在计算比率前，将存在重要差异的业务分组。 | cp_placement; cp_work |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_roles | 适用性和参与方证据 | 按实际受电 MPAN 核实中介、客户、持牌售电方和实际配电运营商。核实真实配电接入，排除取得货权或承担售电风险的电力转售、直接自输电网受电及其他排除的服务。检查燃气或其他捆绑活动是否已拆分。 | unsd-85682; uk-electricity-act; ofgem-distribution; elexon-mpan |
| v_close | 授权业务及报酬 | 核实授权的范围和日期涵盖经纪活动，确认接受方正确，核实实际交易适用的披露及必要资格证据。核实供电商已在同一点开始约定合同期、该期已产生计量受电，并有截至截止时点扣除调整后的正数付款或留存证据。授权、实际供电、必要披露或报酬的证据未解决时拒绝计数。不得将案件摘要视为满足本模型办结条件的证据。 | ofgem-tpi; ofgem-licence; elexon-metering; weardale-engie; expert-appeal; expert-supreme |
| v_count | 参考流和业务组 | 确认完成数为正，观测和跟进窗口一致。检查重复报价、重发文书及多笔费用事件均未增加计数，且为交付服务而开展但未成功的工作仍计入分子。续约须有独立经纪的合同期和归属报酬才计数。 | ghg-product; weardale-engie; expert-appeal |
| v_resources | 清单、上游链接和分配 | 将直接归属和共用分配量与已观测资源池和供应商范围核对。检查可换算的物理单位和各运行场址、对象或网络路径。确认客户用电和实体配电流均不进入经纪清单，供应商环节无重复，且缺失的数量和身份均已明示。 | ghg-product; gsf-sci; ofgem-distribution |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 大不列颠一个配电网非居民受电点实际开始供电且报酬已核对的一笔经纪业务前景清单，包含匹配的上游链接 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 在参与方、授权、受电点办结、工作负荷、地理范围及资源边界等具备可比性的前提下，表征相应有偿经纪服务 |
| excluded_use | 实体供电或电网清单、客户用电碳强度、备选购电价格、碳减排量、以客户电费作为代理、无关能源管理或广义公用事业经纪 |
| required_metadata | 参考流限定信息、受电点和业务证据、可比业务组和处理结果、日期和截止时点、已观测服务方式、供应商范围、分配及缺失范围 |
| required_quality_disclosure | 实测和估算数量、未核实的相关私有记录关联、未解决的交换及供应商环节、核算覆盖和敏感性 |
| update_trigger | 经纪工作、披露、登记、费用或办结做法，设备或供应商路径，分配驱动因素，服务工作负荷或重要清单证据发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-85682 | official_guidance | 联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，第 454 页，8568 类和 85681–85683 子类；https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=454 | 确定经他方运营的配电系统促成电力销售的中介范围，区分输电和燃气中介 |
| weardale-engie | official_guidance | 利兹郡法院，Weardale Entertainments Ltd 和以 Q Tan 名义经营的 Andrew Smith 诉 Engie Power Ltd，J80LS108，2024 年 3 月 5 日，第 2–6 页第 4–19 段，尤其第 11 段脚注 4–5 及第 12 段，并见第 16–17 页第 49–51 段；https://www.judiciary.uk/wp-content/uploads/2024/04/Weardale-v-Engie.pdf#page=2 | Crook 企业场址、实际售电、两块电表、经纪商和供电商身份、权限范围及实际佣金方式。无私有的计量点关联或建模清单 |
| expert-hearing | official_guidance | 英格兰和威尔士法院和审裁处司法机构，Expert Tooling and Automation Ltd 诉 Engie Power Ltd，2025 年 1 月 31 日，庭审摘要；https://www.judiciary.uk/live-hearings/expert-tooling-and-automation-ltd-claimant-appellant-v-engie-power-ltd-defendant-respondent/ | 证明通过 Utilitywise 实际购电及 Engie 支付的佣金 |
| expert-appeal | official_guidance | 上诉法院，Expert Tooling and Automation Ltd 诉 Engie Power Ltd [2025] EWCA Civ 292，2025 年 3 月 21 日，第 10–26、69–71 段；https://www.wilberforce.co.uk/wp-content/uploads/2025/03/Expert-Tooling_ewca_civ_2025_292.pdf#page=3 | 签约权限、英格兰东北部场址供电合同、实际支付的预付佣金、按用量清算及有争议的披露。无经纪资源投入量 |
| expert-supreme | official_guidance | 英国最高法院，UKSC/2025/0055，准许对上诉法院判决提出上诉的决定；https://www.supremecourt.uk/news/decision-on-allowing-an-appeal-against-court-of-appeal | 后续依当事人合意准许上诉并判 Expert Tooling 胜诉 |
| uk-electricity-act | official_guidance | 英国《1989 年电力法》第 6(1)(c)–(d) 和 (2) 款，配电和供电许可；https://www.legislation.gov.uk/ukpga/1989/29/section/6 | 确定配电网络运营与供电分别属于不同许可职能 |
| ofgem-tpi | official_guidance | 英国天然气和电力市场办公室（Ofgem），第三方中介指南，经纪服务费用、消费者保护、建议及支持诸节；https://www.ofgem.gov.uk/guidance/third-party-intermediaries-what-your-microbusiness-needs-know | 供电合同与售电方订立，经纪角色、客户直接付费与供电商支付的费用形式、费用信息和争议解决机制 |
| ofgem-licence | official_guidance | Ofgem，2024 年非居民市场审查决定、电力许可修改通知和小企业条款生效通知，SLC 7A 与 SLC 20；https://www.ofgem.gov.uk/decision/non-domestic-market-review-decision | 将第三方费用披露扩大至非居民用户、将争议解决机制保护扩大至小企业的供电商义务和生效日期。按实际交易日期和客户类别确定适用要求 |
| ofgem-distribution | official_guidance | Ofgem，DCP328 决定，2023 年 7 月 12 日，第 1–2 页，背景和配电网使用费；https://www.ofgem.gov.uk/sites/default/files/2023-07/DCP328%20Decision%20Letter.pdf#page=1 | 区域配电运营商、其他配电网与私有网络安排、配电角色及供电商单列费用 |
| ofgem-engie-supply | official_guidance | Ofgem，延展 Engie Power Limited 电力供应许可的通知，2016 年 9 月 9 日；https://www.ofgem.gov.uk/publications/engie-power-limited-notice-grant-extension-electricity-supply-licence | 证明 Engie Power Limited 获准向大不列颠场址供电 |
| npg-northeast | handbook | Northern Electric Distribution Ltd，接网收费方法及说明，2008 年 4 月，包含 Bishop Auckland 的配电区地图；https://www.ofgem.gov.uk/sites/default/files/docs/2008/06/nedl-statement-11-april-2008---track-changed-for-0010_0.pdf#page=8 ；Northern Powergrid，开放数据教程，东北部许可区域；https://northernpowergrid.opendatasoft.com/pages/tutorial_page/overview | 佐证 Crook 场址所在的东北部配电许可地理范围，具体受电点仍须用 MPAN 层级的配电运营商记录核实 |
| elexon-mpan | official_guidance | Elexon，MSID 与 MPAN 指南 V4.0，MPAN 与 MSID 的定义和组成；https://bscdocs.elexon.co.uk/bsc-module/guidance-notes/msid-mpan-guidance | 受电点识别及配电运营商数据关联，以具体受电点记录核实 |
| elexon-metering | official_guidance | Elexon，《平衡与结算规则》第 L 节 v24.0，计量与接入日期定义；https://bscdocs.elexon.co.uk/bsc-module/bsc/bsc-section-l-metering/v-24-0/id-636a2a04398f0b000807cf0d | 供电生效和计量规则的背景，按交易当日适用规则取得供电商对具体点的证明 |
| ghg-product | standard | GHG Protocol，《产品生命周期核算与报告标准》（2011 年），第 6–9 章及第 11 章；https://ghgprotocol.org/product-standard | 分析单位、可归属资源、边界、数据质量、分配和不确定性披露 |
| gsf-sci | standard | 绿色软件基金会，《软件碳强度》v1.1.0，软件边界、能耗和隐含排放各节；https://sci.greensoftware.foundation/ | 实际数字设备、配置容量、使用情况及分配的技术核算范围，无前景实测量 |
