---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-the-distribution-of-water-except-through-mains
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
content_maturity: authored_methodology
---

# 由独立供水方以罐车交付原水的收费经纪服务

## 1. 范围与适用性

本方法适用于数字中介为有记录的买方安排独立供应商以道路罐车交付散装原水，并收取可单独识别的经纪服务费。供应商是卖方，负责取得和供应原水。根据实际记录核实原水的实际取供方、装载方和交付方。卖方委托的承运方属于供应商的交付链。平台不取得水的所有权或经济所有权，可代表供应商开具发票、代收并核对结算款项。交付通过罐车到达指定地点，属于非管网供水。实际订单、买方签收和结算应关联到同一批货运交付。

泰米尔纳德邦预先裁定机构于 2021 年 11 月 30 日出具的金奈 BookWater Tech Private Limited 裁定书记录了这一业务模式。第 2.1 节载有 BookWater 对独立供水、罐车订购、付款及收费的说明。第 3.2 节列明该机构收到的消费者使用条款、付款政策和一份原始供水发票。第 6.1 节记录了对供应商协议样本和发票副本的查阅，发票载明供应商为卖方，并列有账单和交付信息、罐车收费、便利服务费及支付网关服务费。这些材料用于说明历史市场角色和交付路线。该裁定书未公开某次交付的原始买方验收和结算记录，也不能用于确定现行税务处理或水质。如在金奈或其他市场应用，应以一手记录核实等效的参与方职责及完成的适格交付。来源为 `bookwater-chennai-aar-2021`、`unsd-cpc3-intro-2025` 和 `unsd-cpc3-water-2025`。

排除自营罐车供水及运输作业（69230）、管网供水中介（85684）、纯货运经纪（85630）及独立公路货运、单独出租的传感器、包装饮用水、污水清运以及与安排供水无关的平台功能。仅推荐线索、预约空车和尚未形成适格交付的询单均不计为获验收产出。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-the-distribution-of-water-except-through-mains |
| classification_refs | CPC 3.0 85686，非管网供水中介服务（较窄范围） |
| covered_products | 独立供应商以道路罐车交付散装原水，由供应商接单、买方签收并完成款项核对的收费平台经纪服务 |
| excluded_products | 自营供水或转售、管网供水中介、纯货运经纪或运输、单独出租的传感器、包装饮用水、污水清运和未履行的订单 |
| representative_product | 已完成的原水罐车交付经纪服务 |
| production_route | 受理买方订单并匹配供应商 → 供应商接单和罐车交付协调 → 核对签收、费用与供应商结算 |
| market_state | 为有记录的买方完成一批经纪交付，载有独立供应商、非管网签收和可审核的财务结案 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 从独立于中介的供水商为有记录的买方安排一批散装原水的道路罐车交付，并有单独可识别的经纪费 |
| How much | 唯一的一批由供应商确认接单、买方签收且已核对款项的交付 |
| How well | 核对买方对订单的认可、卖方及实际供水各方职责、非管网发运、交付水量及声明的水质或用途等级、买方签收凭证、经纪费和供应商结算。按实际订单条款核实符合情况。 |
| How long or cycle | 从收到买方服务请求开始，以核实交付验收和完成财务核对中较晚的事件为终点。记录观察期及失败或未结订单的跟踪截止点。 |
| reference_flow_link | `reconciled_shipment` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的原水罐车交付经纪服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 市场和观察期; 买方订单及唯一交付键; 中介、卖方、实际水源方及承运方职责和所有权条款; 买方交付地点及非管网罐车方式; 订购水量、实际交付水量及计量依据; 声明的原水等级、用途及买方验收条件; 供应商接单日期及关联的买方签收日期; 单独可识别的经纪费及付款方; 结算与更正截止点 |

计数单位 `item` 对应换算系数为 1 的 `Item(s)`。同一次适格交付以及其改单、重试或退款凭证共用一个交付键。同一订单拆成多批时，只有逐批具有供应商接单、发运、买方签收记录以及可审核的适用费用及最终结算链接，才分别计数。交付水量、罐车容量、水质及付款金额用于描述或证明订单。经纪服务以已完成的交付批次计量。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| shipment_count | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 按 cp_shipment 核查后，对每个唯一交付批次计数一次。所有前景清单交换使用同一每参考流基准。 |
| volume_qualifier | 订购和交付水量 | 体积 | m3 | 保留原始单位和凭证。将实测升数除以 1000 换算为 m3。根据适用的买方条款核查差异。仅有罐车容量时无法确认实交水量。 |
| energy_conversion | office_electricity | 能量 | MJ | 保留电表或账单原始 kWh 记录，将归属的 kWh 乘以 3.6 MJ/kWh。核对计量边界与期间。 |
| payment_evidence | gateway_service | 物品数量 | item | 按合同服务单位计量实际网关事件。只有供应商按已处理事件交付服务时，才使用本清单卡。核对冲正、重试和结算，禁止将金额换算为事件数。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 平台收到买方的原水罐车请求，有可识别的交付地点和有记录的范围、水量及验收条件 |
| starting_condition_role | 前景经纪从受理及核查各方职责和资格开始。买方要求、供应商记录及路线凭证用于确定适用性。 |
| product_classification_scope | 由独立供应商负责取得和供应原水、以罐车完成散装原水交付的收费数字经纪服务，属于 CPC 3.0 子类 85686 |
| recursive_input_rule | 对外购且服务于同一经纪活动的作业，选用一项匹配的服务投入，或对有直接凭证的作业分别建模。核对约定的作业范围，确保仅计入清单一次。 |
| upstream_dataset_requirement | 关联适用的电力、托管、支付处理、设备及其他支持活动，匹配服务边界、地区、观察期和原生单位。将未匹配的资源或供应商清单覆盖层记录为缺口。 |
| disclosure | 声明各方职责和所有权、交付与款项核对的纳入范围及截止点、失败与未结工作的处理、平台作业所在地、分配资源池、匹配的上游覆盖层及清单缺口。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_brokerage | 经纪前景 | 纳入平台受理订单、核实并匹配供应方、确认订单、协调交付、核查买方签收、代卖方开票、转付和结算，以及财务结案前与订单有关的返工。将能识别的失败、取消或有争议尝试的平台工作归属到订单或匹配的订单组。 | bookwater-chennai-aar-2021; ghg-product-standard-2011 |
| b_supply | 原水及罐车活动 | 排除实体取水、原水获取及处理、装载和泵送、罐车和燃料、空驶调车、泼洒损失和卸载、买方储用水以及供水基础设施。供应商及承运方核算这些实体活动。开展交付水的 LCA 时，可对物理供水和物流链单独建模，仅在原有清单未涵盖时加入等效经纪活动。 | unsd-cpc3-intro-2025; unsd-cpc3-water-2025; bookwater-chennai-aar-2021 |
| b_platform | 平台资源 | 计入结案前可归属的人员使用场所、设备、托管及支付处理。筛查重要的分开计费存储和数据传输、冷却、办公管网用水、出行和设备报废处理，逐项增加适用的实质性独立交换或披露缺口。另计托管用电、设备和网络之前，核对供应商清单的覆盖。区分实际用电场址和罐车路线。 | ghg-product-standard-2011; gsf-sci-1-1-0; bookwater-chennai-aar-2021 |
| b_other_offerings | 平台共享业务 | 排除单独租赁的传感器硬件及其维护、污水清运、包装饮用水，以及独立的支付或货运合同。实际用于适格订单结案的监测消息可支持案件凭证及平台处理用量归属。将该处理活动与传感器租赁及供应方履行的监测或水质义务区分。 | bookwater-chennai-aar-2021; unsd-cpc3-intro-2025; ghg-product-standard-2011 |
| b_money | 财务凭证 | 将交付原水及罐车费用、便利服务费、支付网关费用、适用税费、折让或退款，以及实收实付分别识别，作为财务凭证。依据真实台账核查有无各费用项。对可归属的实际网关处理计外购服务。金额与交付原水数量均不作为经纪清单的实体交换。 | bookwater-chennai-aar-2021; ghg-product-standard-2011 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| intake | 筛查买方订单并匹配供应方 | required | 核实买方条款、独立卖方及实际供应各方职责和罐车路线 | 经纪案件作业 | 每参考流 |
| coordinate | 核实供应商接单并协调罐车签收 | required | 匹配卖方接单、发运和买方交付凭证 | 经纪案件作业 | 每参考流 |
| reconcile | 核对交付、费用及供应商结算 | required | 记录适格结案或未解决、失败的结果 | 经纪参考产出 | 每参考流 |
| support | 提供平台资源 | required | 归属经纪范围内实际发生的运营及上游资源 | 前景支持 | 每参考流 |

### 过程：筛查买方订单并匹配供应方（`intake`）

将买方提交的条款与独立卖方、实际水源方或委托承运方以及实际非管网配送方式关联。在 `cp_shipment` 记录资格核查及变更。这些凭证供服务审核。在 `support` 中一次性记录可归属的资源交换。

### 过程：核实供应商接单并协调罐车签收（`coordinate`）

在 `cp_shipment` 中记录卖方接单、发运、失败或换送尝试、实交水量、实际交付及买方签收凭证。仅有发运和到达状态无法证明买方验收。保留拒收、水质等级争议或短量及其处理结果的对应凭证。

### 过程：核对交付、费用及供应商结算（`reconcile`）

#### 输出

##### 产品流

###### 已完成的原水罐车交付经纪服务（`reconciled_shipment`）

交付验收、买方签收和财务记录通过 `cp_shipment` 核查后，记录一次经纪参考产出。未解决的争议和最终没有履行的尝试计零个验收产出。换送尝试只有独立满足有凭证的范围、结清原订单义务且不重复计数时才计入。

- 选定流：已完成的原水罐车交付经纪服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：1 item
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_shipment`
- 来源：`unsd-cpc3-water-2025`、`bookwater-chennai-aar-2021`

### 过程：提供平台资源（`support`）

#### 输入

##### 产品流

###### 经纪办公室电网用电（`office_electricity`）

采用实际经纪办公地点及终端的可观察用电。记录场址、电压和供电边界。已纳入场址电表的工作终端仅在能量平衡中计一次。

- 选定流：供给经纪办公室的电网电力
- 流属性/单位：能量 / MJ
- 数量规则：可归属的实测办公用电，由 kWh 换算为 MJ。见 cp_office。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_office`
- 来源：`ghg-product-standard-2011`

###### 外购虚拟处理器容量（`cloud_compute`）

托管方按虚拟处理器小时计量实际外购容量时，使用本交换。供应商采用其他计量方式时，使用实际交付的服务及其单位。核查容量、工作负载、地区和供应商清单覆盖层。服务范围以外的重要托管资源应采用独立交换、单位及上游数据链接。

- 选定流：托管虚拟处理器容量服务
- 流属性/单位：按时段提供的虚拟处理器容量 / vCPU-hour
- 数量规则：可归属的虚拟处理器容量用量。见 cp_cloud。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_cloud`
- 来源：`bookwater-chennai-aar-2021`、`ghg-product-standard-2011`、`gsf-sci-1-1-0`

###### 外购在线支付网关处理服务（`gateway_service`）

当实际供应以处理事件为单位时，按活动投入记录网关实际处理的事件。相关冲正或重试使用该服务时一并记录。按供应商事件去重。核对匹配的托管服务清单已包括的支付处理层与独立外购处理服务的范围。

- 选定流：在线支付网关事件处理服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：以供应商事件单位计的可归属网关处理事件数。见 cp_gateway。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_gateway`
- 来源：`bookwater-chennai-aar-2021`、`ghg-product-standard-2011`

###### 经纪用笔记本电脑制造份额（`laptop_share`）

经纪人员实际使用笔记本电脑时，按有凭证的可用服务时长对实际型号设备计入制造份额。筛查其他重要设备，对适用设备分别记录。核查上游制造及报废处理覆盖层。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：可归属的笔记本电脑制造参考单位份额。见 cp_hardware。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_hardware`
- 来源：`ghg-product-standard-2011`、`gsf-sci-1-1-0`

## 7. 分配与联产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_subdivide | 直接与共用资源 | 首先按服务功能和实测活动拆分。将已核实的经纪资源直接归属。对剩余的实际共用量，按资源池和期间选用因果驱动量，例如托管负载用量或用于分配办公室共用负荷的人员登记工时。分母须涵盖该驱动量的全部受益方，包括不同业务。核对直接用量、共用及未解释的余量。披露剩余不确定性并检验重要分配选择的敏感性。 | ghg-product-standard-2011; gsf-sci-1-1-0 |
| a_cases | 失败和争议作业 | 将可识别的取消、拒收、改派、退款及返工归属到原始订单。无法对应单笔时归属到可比的尝试订单组。单列未结或未解决案件，跟踪至声明的截止点。其实际工作仍参与资源平衡。若实质性的未结工作或未解决用量影响归一化结果的代表性，不得声明清单完整。 | ghg-product-standard-2011 |
| a_money | 联产品筛查 | 实体原水及其物流由卖方提供，处于经纪联产品分配边界之外。单独的传感器租赁和污水服务应分摊适用的共用平台资源。采用有实测依据的资源驱动量。买方付款、便利服务费、网关费用和供应商收款仅作为结算依据，不作为默认环境分配依据。 | unsd-cpc3-intro-2025; bookwater-chennai-aar-2021; ghg-product-standard-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_shipment | reconcile | reconciled_shipment | 关联的买方、卖方、发运、签收与结算记录 | 去标识的买方订单及交付键; 买方条款及认可; 供应商、水源方及承运方职责; 供应商接单; 罐车发运与目的地; 原水等级和用途; 订购和实测交付水量; 约定的验收限值及买方签收; 卖方发票、经纪费及付款方、网关费用、税费、实收、汇付、更正及最终截止点; 异常和日期 | 将供应商接单和罐车发运与买方签收单或经认证的电子验收记录及已核对台账关联。按实际条款及证据核查质量和水量。解决冲突或重复记录，保存原始争议及其结果。 | item | 每次尝试和每个交付结果 | 从受理订单至最终适格结案或声明观察截止点 | 买方交付地点、实际供应商和承运方的业务界面，以及平台和结算方 | 每参考流 | 订单条款、独立各方记录、交付验收和结算金额的受控链接，或明确的未结异常 |
| cp_office | support | office_electricity | 电表、账单及占用记录 | 场址及电表边界; 电压; 期间 kWh; 直接测得的用量; 各服务功能的活动标签和工时 | 核对匹配时段的计量及账单。办公电表已计的终端，其记录仅用作归属凭证。 | kWh | 每计量时段及归属活动时段 | 涵盖案件作业及后续活动的时段 | 实际经纪工作地点 | 每参考流 | 电表或公用事业账单及具有凭证的场址和服务归属 |
| cp_cloud | support | cloud_compute | 托管账单、用量监测及供应商清单范围 | 供应商、服务、工作负载和地区; 实测虚拟处理器小时数; 预留或闲置容量; 案件及功能标签; 涵盖的电力、设备、冷却、存储和网络层 | 核对申报用量及计费容量。按实际交付服务及地区匹配清单，或记录覆盖缺口。识别已纳入的层，对未包含的层独立筛查。 | vCPU-hour | 每项任务或用量时段及计费期 | 结案截止点前的平台作业及可归属的支持性工作负载 | 实际供应商服务及托管地区 | 每参考流 | 消耗及供应商范围记录，以及列明无依据覆盖层的台账 |
| cp_gateway | support | gateway_service | 网关作业日志及服务记录 | 供应商唯一事件键和对应订单; 事件类型、状态、日期及供应商地区; 合同活动单位及账单; 已包括的处理覆盖层 | 去重并与供应商服务记录核对。作为服务事件提供的重试、冲正一并核对。另行核查供应商结算。 | item | 每个事件及计费期 | 截止至案件或订单组截止点的支付处理 | 实际支付网关服务 | 每参考流 | 事件日志、合同单位及上游清单范围证据，无需依据收费金额 |
| cp_hardware | support | laptop_share | 资产及实测使用记录 | 设备配置; 使用寿命及服务时长; 可归属的案件作业时长; 制造数据集边界和涵盖的生命周期阶段 | 核对实际使用日志及资产记录。核实制造交换与观察设备匹配，记录生命周期范围和寿命不确定性。 | item | 每项资产及每个计量或登记时段 | 截止点前的相关使用及有凭证的设备可用寿命 | 适格经纪工作场址及设备清单 | 每参考流 | 资产和服务时长记录、匹配清单及可用寿命敏感性 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| allocate_resource | office_electricity; cloud_compute; gateway_service; laptop_share | 对每个匹配的交换资源池扣除直接归属用量。将有证据的剩余量乘以经纪活动驱动量与使用该资源池的全部功能对应驱动量之比，再加上经纪直接用量。缺乏证据的余量明确列为缺口。 | cp_shipment; cp_office; cp_cloud; cp_gateway; cp_hardware | 按交换和订单组归属的用量 | ghg-product-standard-2011; gsf-sci-1-1-0 |
| convert_energy | office_electricity | 将可归属的 kWh 乘以 3.6 MJ/kWh。 | cp_office | 每参考流的 MJ | ghg-product-standard-2011 |
| share_hardware | laptop_share | 对各适格笔记本电脑，以归属使用时长除以有凭证的整机寿命可用服务时长。汇总等效制造份额，各设备在其寿命期内的份额不得超过一台。 | cp_hardware | 每参考流的笔记本电脑等效制造台数 | ghg-product-standard-2011; gsf-sci-1-1-0 |
| normalize_cohort | 经纪前景 | 按受理日期选取可比订单并声明跟踪及结果截止时间。按交换汇总唯一适格交付、以及有对应关系的失败或争议作业的可归属资源，在资源核对中保留已识别的未结工作。以同一订单组中唯一获验收并完成核对的交付批次数作为正分母。记录筛选、未结工作和实质缺口。计数为零时不生成每批交付数据集。 | cp_shipment; cp_office; cp_cloud; cp_gateway; cp_hardware | 每参考流各交换按原生单位计量的归属用量 | bookwater-chennai-aar-2021; ghg-product-standard-2011 |

### 数据质量要求

| requirement_id | 适用对象 | requirement | evidence |
| --- | --- | --- | --- |
| dq_transaction | reconciled_shipment | 保留能够追溯到实际买方验收条件、卖方责任、承运方和实体水源、签收、收费和结算的去标识证据。对商业敏感信息实行受控访问。 | cp_shipment |
| dq_inventory | support | 分别披露实测活动数据及匹配的上游清单覆盖范围。核查时段和地理重叠、重复覆盖层、服务单位和分配分母。将未计量的重要用量和缺乏支持的供应商清单录为缺口。 | cp_office; cp_cloud; cp_gateway; cp_hardware |
| dq_cohort | normalize_cohort | 报告截止时点的各自去重验收、失败、争议及未结数量、服务地区、路线及工作负载组合和匹配的分子边界。对重要共用负荷或未结案件造成的观测截尾进行敏感性核查。 | cp_shipment; cp_office; cp_cloud; cp_gateway; cp_hardware |

## 9. 验证规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_roles | reconciled_shipment | 核实获得独立报酬的中介、买方及独立原水卖方。识别实际水源方及实体交付方，核查所有权、作业责任及非管网罐车交付。自营供水、仅安排货运或管网中介、无关或无法拆分的活动不适用。 | unsd-cpc3-water-2025; unsd-cpc3-intro-2025; bookwater-chennai-aar-2021 |
| v_receipt | reconciled_shipment | 关联实际订单条款、供应商接单、发运、经核实的交付水量及质量等级证据、买方签收与验收。对照有记录的验收条件检查水量和水质。仅凭发票、订单状态或罐车容量不足以证明交付完成。 | bookwater-chennai-aar-2021; ghg-product-standard-2011 |
| v_finance | reconciled_shipment | 核实单独可识别的经纪费及付款方、实际买方付款、供应商汇款、适用收费及更正条目。核对台账识别未结款项和争议。只计适格结案，对重试去重，分派独立有据的拆批金额时，应关联原始台账。 | bookwater-chennai-aar-2021; ghg-product-standard-2011 |
| v_inventory | 平台支持和订单组 | 核实匹配的正产出数量、可归属失败工作计入情况、匹配的分配分母、原生服务单位和能量换算。确认实体罐车及原水活动在边界外，电力、硬件、托管及支付覆盖层分别计一次。缺失实质性记录、活动资源或关联未解决时，报告覆盖范围不完整。 | ghg-product-standard-2011; gsf-sci-1-1-0; unsd-cpc3-intro-2025 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一次适格原水罐车交付经纪服务的前景清单，载有资源归属及上游链接 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 独立卖方负责完成非管网原水交付，在明确识别且避免重复计入经纪负荷时，作为同等经纪服务投入 |
| excluded_use | 取水或已交付用水、罐车运输、水质达标或提升、自营供水、管网经纪、单独传感器租赁、污水业务或现行税务判断 |
| required_metadata | 参考限定信息和凭证键、研究期及跟踪截止点、去重案件结果及财务结案、平台资源计量、分配驱动量、上游服务及地理范围，以及清单缺口 |
| required_quality_disclosure | 选择范围和验收、失败、争议、未结数量、证据覆盖、实测与供应商清单范围、分配敏感性、标识缺口及缺乏支持的活动 |
| update_trigger | 所有权、交付责任、水质等级或签收标准、平台或付款安排、活动单位或地区，以及代表性采集证据发生实质变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| bookwater-chennai-aar-2021 | official_guidance | 泰米尔纳德邦预先裁定机构，BookWater Tech Private Limited，裁定书 TN/42/ARA/2021，2021 年 11 月 30 日，印刷页第 4 页第 2.1 节、第 8 页第 3.1–3.3 节及第 10–11 页第 6.1 节，https://gstchennai.gov.in/images/pdf/advance-ruling-under-gst/nov%2021%20BOOK.pdf#page=11 | 历史原水罐车模式、实际提交的买方侧文件、裁定机构查阅的供应商协议和发票事实、独立取供水及交付责任、代开票、线上支付及费用区别。逐笔签收及汇付仍须一手研究凭证。 |
| unsd-cpc3-intro-2025 | official_guidance | 联合国统计司，《中央产品分类 3.0 版导言》，第 33、96 段，https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Introduction.pdf#page=40 | 经济所有权与独立的有偿非金融中介产品 |
| unsd-cpc3-water-2025 | official_guidance | 联合国统计司，《中央产品分类 3.0 版说明》，2025 年 6 月 30 日，第 381、452 和 454 页，子类 69230、85630、85684 和 85686，https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=454 | 由另一供应方实际供水的非管网供水中介，以及自营供水、管网及货运的相邻边界 |
| ghg-product-standard-2011 | standard | 世界资源研究所及世界可持续发展工商理事会，《产品生命周期核算与报告标准》，第 7–9 章，https://pdf.wri.org/ghgp_product_life_cycle_standard.pdf | 生命周期清单边界、一手活动数据及归属次序 |
| gsf-sci-1-1-0 | standard | 绿色软件基金会，《软件碳强度规范》v1.1.0，边界、能耗及隐含排放条款，https://sci.greensoftware.foundation/ | 软件用能及设备活动筛查和归属。未采用软件碳强度结果或默认因子。 |
