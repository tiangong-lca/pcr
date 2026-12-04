---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.fertilizer-manufacturing-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 硫酸钾肥料细粉委托干法造粒服务

## 1. 范围与适用性

本规则适用于车间仅收取加工费，为客户已分类为农用硫酸钾肥料、可明确识别且不属于危险物质或废物的细粉提供干法造粒的服务。客户始终拥有细粉和颗粒。加工方改变粒形，不添加黏结剂、包膜材料或其他物质。合同规定一个农用等级。加工方首次记录合格颗粒已放行且可在车间关口交给货主时，服务完成。[unsd-cpc3-2025; da-agriculture; da-toll; compass-ag]

CPC 3.0 子类 88422 援引第 88 部门说明，涵盖对其他单位所有的材料加工、加工成品的所有权及按服务费计价。ISIC 第 4 修订版 2012 类包括单一钾肥制造，为该活动提供分类背景。实体农用肥料归入 CPC 3.0 子类 34632。本规则覆盖 88422 中一个较窄的服务范围。排除自营肥料制造和商品销售、初次合成及矿产开采或选矿、铵盐或硝酸盐产品、掺混和包膜、危险或废物原料、单独包装合同、场外运输、分销及田间施用。[unsd-cpc3-2025; unsd-cpc3-34632; unsd-isic4-2012]

D&A 明确列出硫酸钾细粉，并对委托加工说明客户所有权、分批跟踪和原料加工后返还。Renovo 提供独立的转换加工费及批次检验合格证资料。QC Corporation 的投资公告佐证业内实际提供与肥料有关的委托造粒服务。Compass Minerals 产品标签证明颗粒状硫酸钾可用于农作物。公开资料未提供同一已完工订单关联的所有权、加工费、实测数量和放行凭证。[da-agriculture; da-toll; renovo-services; qc-investment-2014; compass-ag]

## 2. 产品类别身份

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.fertilizer-manufacturing-services |
| classification_refs | CPC 3.0 肥料制造服务，较窄关系。分类关系见清单和权威映射。 |
| covered_products | 仅收加工费、全程由客户持有所有权的已分类农用硫酸钾肥料细粉干法造粒服务。 |
| excluded_products | 自营肥料商品及销售、矿产开采及选矿、肥料合成、铵盐和硝酸盐产品、混合肥料、包膜产品、危险或废物原料、单独包装、场外运输、分销和田间施用。 |
| representative_product | 对应一个声明的未包膜农用硫酸钾颗粒等级的车间转换加工服务。 |
| production_route | 接收单独存放的细粉，进行干法造粒和粒径筛分，管理同一订单内返工，检验后首次放行合格物料。 |
| market_state | 车间关口首次有记录的合格放行，以发运前扣除容器、内衬和托盘实际皮重的质量为准。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 交付约定的干法造粒服务，以首次放行客户的合格农用硫酸钾颗粒为证。 |
| How much | 对应 1 千克首次验收合格的颗粒净质量的服务，采用放行时实测含水状态并扣除全部包装和皮重。 |
| How well | 符合合同约定的单一等级及放行标准。记录农用肥料标识、规格版本、约定的筛分粒级、含量测定基准、含水率要求、抽样方法和实际放行结果。[da-agriculture; da-toll; renovo-services; compass-ag] |
| How long or cycle | 各订单批群从车间接收到首次合格放行的周期，包括可归属的产线准备、抽样与返工。 |
| reference_flow_link | granulation_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 合格农用硫酸钾颗粒的委托干法造粒服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 客户对来料及成品的所有权; 仅收加工费的合同及收费凭证; 车间与产线; 订单以及入厂和验收批次标识; 报告期及结转状态; 来料肥料标识及状态; 单一声明等级与规格版本; 筛分粒级、含量测定及含水率基准; 抽样和验收证据及首次放行事件; 实测关口净质量和皮重; 可归属能耗及残余物去向 |

参考输出为转换加工服务。清单另列实物保管移交，其验收合格质量同样为 Q。发票或发运单可在关联验收及称重记录后佐证合格放行。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_mass | 参考产品 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 首次合格放行时，用经校准的衡器称量合格批次或已分隔的子批，扣除容器、内衬和托盘的实际皮重。保留 Q 的实测放行含水状态及称重与放行记录。 |
| common_dry_basis | 物料衡算 | 质量及湿基水分质量分数 | kg, kg/kg | 在入厂、放行、库存盘点及相关残余物交接时，分别记录净质量 m 和代表性湿基含水率 w。干固体质量 D = m × (1 − w)，仅用于衡算。若检测采用干基含水率 w_d，保留原值并换算 w = w_d / (1 + w_d)。保留前后两期的各自实测数据，以及各自的基准、方法和不确定性。 |
| electricity_units | 电力投入 | 能量 | kWh, MJ | 保留原始电表读数 kWh。所选数据集需要 MJ 时，按 1 kWh = 3.6 MJ 对同一用电量换算，再按需要汇总和归一化。 |
| cohort_basis | 所有清单行 | 各行声明属性 | 各行声明单位 | 将结转量、公用工程和相关数量与同一首次放行批群匹配，再将各可归属量 A_i 除以 Q 一次。Q 采用关口实称净质量，物料闭合检验另采用干固体基准。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 接收单独存放的、客户所有的非危险且不属于废物的农用硫酸钾肥料细粉，记录批号、等级、原有物料状态、所有权、净质量、含水率基准和加工订单。 |
| starting_condition_role | foreground_boundary |
| product_classification_scope | 按本服务范围对同一客户所有的农用硫酸钾肥料提供仅收加工费的物理形态转换。物料保留独立的商品标识。 |
| recursive_input_rule | 按批号及记录状态结转厂内可返工洁净细粉及同一订单其他在制品，保留其原始入厂记录和此前已发生负担。另一个订单或场外返工需要单独明确边界。 |
| upstream_dataset_requirement | 纳入可归属的外购电力、实际服务投入及废物处置。以实际来料等级和质量基准，将上游肥料生产仅一次纳入货主的产品模型。保留实物保管记录以支持衔接。 |
| disclosure | 声明场址、产线、等级、批群、加工费和所有权凭证、入厂及首次放行关口、含水率基准、前期与期末库存、能源覆盖、残余物去向及货主侧物料衔接。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_gate | workshop_granulation | 纳入收货和可归属厂内运输、产线准备、干法造粒、筛分、粉尘捕集、质量抽样、同一订单的返工及首次验收放行。首次有记录的合格放行且可交付货主时结束。后续发运、场外运输及下游使用单列。 | da-agriculture; da-toll; renovo-services |
| b_fee_title | 加工费与保管 | 依据合同和保管记录核验来料及加工物料的所有权，并以可单独识别的转换加工费及订单收费凭证核验服务费。将两者关联至同一订单。加工方购入或出售肥料的情形超出范围。 | unsd-cpc3-2025; unsd-isic4-2012; da-toll; renovo-services |
| b_rework | 物料批次追溯 | 按物料批号和去向记录试加工物料、筛下细粉及不合格颗粒。仅将符合要求且有记录的物料投入同一范围内订单返工。已放行库存独立保管。暂缓放行、复检、改包装、重新称量或后续发运不构成新的首次放行。 | da-agriculture; da-toll |
| b_residual | 辅助活动和残余物 | 纳入批群实际投入、实测直接排放和残余物管理。有相关交换时，结合场址证据增列可独立识别的行。将捕集粉尘、库存和独立核算的排放分别记录，并记录实际去向。 | ec-pef-2021 |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| workshop_granulation | 委托干法造粒与车间首次放行 | required | 一个声明的车间产线、一个农用肥料等级及可追溯的首次放行批群。 | foreground | granulation_service |

### 过程：委托干法造粒与车间首次放行（`workshop_granulation`）

#### 输入

##### 产品流

###### 客户肥料细粉入厂（`sop_fines_receipt`）

将入厂状态的净质量及含水率追溯到每批来料肥料。按批次及期间保留未加工存货和结转记录。

- 选定流：农用硫酸钾肥料细粉
- 流属性/单位：质量 / kg
- 数量规则：同批群可归属总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：da-agriculture; da-toll; unsd-cpc3-34632

###### 车间外购电力（`grid_electricity`）

纳入服务于本批群的直接计量负荷和有证据的共用负荷，包括产线准备、筛分、捕尘及相关检验和返工。以供电点计量值核对各级分表。

- 选定流：车间供电点的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：同批群可归属总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ec-pef-2021

#### 输出

##### 产品流

###### 定量参考服务（`granulation_service`）

仅计入有记录、扣除皮重、在声明关口首次放行给货主的合格物料净质量。

- 选定流：合格农用硫酸钾颗粒的委托干法造粒服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-2025; da-toll; renovo-services

###### 可交付给货主的合格肥料（`accepted_granules`）

记录颗粒及用于确定 Q 的验收事件。实物移交与收费服务采用同一净质量，分别记录其作用。

- 选定流：合格未包膜农用硫酸钾肥料颗粒
- 流属性/单位：质量 / kg
- 数量规则：同批群可归属总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-34632; da-toll; compass-ag

###### 返还货主的未加工库存（`unused_fines_return`）

仅对可识别的未用细粉实际作为物料返还时记录，厂内存放的细粉保留在库存台账。

- 选定流：未用农用硫酸钾肥料细粉
- 流属性/单位：质量 / kg
- 数量规则：同批群可归属总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：da-toll

###### 返还货主的等外品（`off_grade_granules_return`）

仅适用于有记录证明作为非废物退还的等外颗粒。该质量不计入 Q，记录接收方和申报用途。

- 选定流：等外未包膜硫酸钾颗粒
- 流属性/单位：质量 / kg
- 数量规则：同批群可归属总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：da-toll; unsd-cpc3-2025

##### 废物流

###### 丢弃的筛下细粉（`discarded_sop_fines`）

称量交付废物处理的筛下细粉并记录接收去向。有记录证明用于厂内返工的物料保留在库存及返工日志。

- 选定流：丢弃的筛下硫酸钾细粉
- 流属性/单位：质量 / kg
- 数量规则：同批群可归属总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：da-agriculture

###### 丢弃的不合格颗粒（`discarded_sop_granules`）

记录称量并作为废物移交的不合格颗粒及其最终去向。试样在台账中单独追踪，丢弃物仅按核实的物流计入一次。

- 选定流：丢弃的硫酸钾颗粒
- 流属性/单位：质量 / kg
- 数量规则：同批群可归属总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：da-agriculture; renovo-services

###### 移交处理的捕集粉尘（`captured_sop_dust`）

称量丢弃的产线捕集粉尘，有移交记录前保留相应粉尘库存，区分该废物流和空气排放。

- 选定流：丢弃的捕集硫酸钾粉尘
- 流属性/单位：质量 / kg
- 数量规则：同批群可归属总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ec-pef-2021

##### 基本流

###### 独立量化的硫酸钾颗粒物排放（`sop_particulate_air`）

仅记录经核实用实测或场址估算方法量化的可归属直接大气硫酸钾颗粒物排放，并注明介质、粒径分级及时间覆盖。未解释的总质量或干固体质量差及捕集粉尘分别记录。

- 选定流：排入大气的硫酸钾颗粒物
- 流属性/单位：质量 / kg
- 数量规则：同批群可归属总量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ec-pef-2021

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_subdivide | workshop_granulation | 优先用直接计量及运行记录按订单和产线细分。将产线准备、服务于订单的空载、失败试制、返工和检验归于相应批群。未结订单的负担随存货和在制品结转。无后续放行的失败订单，根据有依据的损失核算规则单独处理并披露。 | ec-pef-2021 |
| a_shared | 共用电力 | 按相同时段核对上级电表与分表读数。根据计量用量或同步运行时间和实测负载，将相关剩余用量仅分给实际服务对象，包括有证据的共用待机。与源表总量核对，披露未归属用量并检验重大不确定性。 | ec-pef-2021 |
| a_custody | 服务和物料移交 | 范围内转换负担归于收费服务。合格颗粒、未用物料及可返还等外品是客户保管物料的移交，并非独立销售的共产品。纳入有记录的废物处理，不设假定替代抵扣。另行提供的产品或回收服务须单独审查范围和分配。 | unsd-cpc3-2025; da-toll; ec-pef-2021 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

采用以下场址台账生成前景数量。各交换行经确认兼容的原生流标识后才建立正式链接。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody | workshop_granulation | 适用性、来料和物料保管 | 合同、收费、物料标识及保管台账 | 场址和产线、签署订单、客户所有权条款、加工费发票及独立收费项目、来料批号和肥料声明、来料验收、容器及皮重、毛重与净质量、含水率及抽样基准、时间、货主及接收方 | 将加工费证据及所有权证据分别关联到同一签署订单，再将物料声明和校准衡器的称重单关联到批次及保管交接记录。 | kg, kg/kg | 每个订单、每次收货和移交 | 批群可归属的全部入厂和移交记录，包括此前入厂记录 | 车间收货和已确认的存放区域 | 按原始批次汇总可追溯净来料，分别记录未用量和已移交量。 | 含批次和衡器标识的签署文件及称重单，独立的收费及所有权证据 |
| cp_release | workshop_granulation | 首次合格放行 | 等级、试验和放行台账 | 订单、来料批次追溯、唯一验收批号或隔离子批号、毛重、实际分项皮重、关口净质量、试验方法、筛分及含量结果及各自基准、实测含水率、放行授权、时间、先前状态及事件 | 将订单等级规格、检验合格证或试验单和校准后的皮重、称重记录与首次授权交付货主的放行记录对应。 | kg, kg/kg | 每个试验批次或子批及每次放行 | 选定报告期以及各首次放行对应的此前订单记录 | 车间检验及放行关口 | 单一等级下，各唯一首次合格放行净质量仅汇总一次。保留暂缓、拒收、复检和发运的独立标识。 | 校准称重、记载抽样和试验的凭证及签署验收记录 |
| cp_energy | workshop_granulation | 可归属用电 | 电表时序和设备状态记录 | 仪表标识及上级关联、起止读数、时间、kWh、订单活动、辅助设备、运行时长、实测功率、共用待机、校准或校查 | 将计量时段与车间订单及设备日志匹配。采用直接电表及能够支持共用量分摊的测量记录，与供电点记录核对。 | kWh, kW, h | 每个计量时段及订单或设备状态变更 | 服务于批群的全部时段，包括前期工作、产线准备、返工及适用的待定时段 | 车间产线、计量的辅助设备及共用供电点 | 核对上级及分支电表，区分归属批群及未分配的用量。未完成作业的负担随批次结转。 | 电表层级、时间记录、现场校查、共用负荷测量及总用电量核对 |
| cp_stock_residue | workshop_granulation | 库存、返工和残余物去向 | 移动、库存、抽样、处置及直接排放记录 | 原始批号及返工关联、前后库存盘点的净质量与基准、代表性含水率、已发生电力和其他负担、拒收及再用及丢弃数量、废物移交和接收方、颗粒物测量或估算及粒径分级 | 按批号连接入厂、在制品及库存盘点记录。按称重及接收凭证核实样品和残余物。按原批号追溯符合条件的厂内返工。直接排放采用独立的场址方法。 | kg, kg/kg, kWh | 每次移动、处置或测量及每次期初和期末盘点 | 完整批群历史、期初及期末盘点，并包括实测或明确不完整的残余物证据 | 车间库存、加工、捕尘、废物交接和直接排放点位 | 每个终端去向仅计一次，关联前期数量和已发生负担，衡算库存、合格品、退回、废物及实测排放。 | 有校准皮重的库存记录、匹配的含水率、移动及废物接收凭证、抽样记录及适用的排放量化证据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_release | granulation_service | Q 为可交付给货主的各唯一首次合格放行批次或隔离子批的毛重扣除实测皮重后的总和。计算前要求 Q 有限且大于零。未结批次的负担保留到原批次，无放行的失败订单单独核算。 | cp_custody, cp_release, cp_stock_residue | 车间关口实测状态下的 Q，单位 kg | da-toll; renovo-services |
| c_stock | 批群库存和干固体质量 | 对期初原料及在制品、首次收货量与期末原料及在制品、合格颗粒、其他实物退回、实测丢弃固体和独立量化的干固体排放进行衡算。采用各自实测含水率将可比净质量换算为干固体。凭追溯记录向订单结转前一盘点时点数量与累积负担，保留差额和量化不确定性。内部循环仅保留在移动台账中。未解释差额不得作为排放或废物估计。 | cp_custody, cp_release, cp_stock_residue, cp_energy | 干固体衡算的已解释及未解释差额，单位 kg，以及按批群结转的负担 | |
| c_energy | grid_electricity | 合计直接计量用电和有证据支持的共用剩余电力分摊，包括已放行批群此前累积电量。与场址电表核对，将期末在制品及其他负荷排除在已放行批群分子之外。按所需单位换算能量。 | cp_energy, cp_stock_residue | 批群可归属电量，单位 kWh 或 MJ | ec-pef-2021 |
| c_normalize | 所有清单行 | 核对批群和去向后，将各可归属量 A_i 除以 Q 一次。服务行与合格品实物移交行的 A_i 均为同一正值 Q，两种不同作用各为每参考流 1 千克。 | cp_custody, cp_release, cp_energy, cp_stock_residue | 按各自单位表示的每 1 kg 参考流交换量 | |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | 合同和肥料 | 分别核验所有权和加工费凭证、单一农用硫酸钾等级及来料适用状态。要求从入厂批次到放行的连续记录。 | 合同、加工费发票、来料声明、保管台账和放行规格 |
| dq_gate | 首次放行和净质量 | 核验实际皮重、正值净质量、首次验收事件，并对拆分批次、此前已放行批次和复检去重。试验结果须列明方法及基准，并达到合同验收要求。 | 衡器校查及称重单、去重后的批次关联、试验记录或检验证书及授权放行 |
| dq_balance | 库存、返工和残余物 | 按声明的统一基准比对代表性实测水分，记录期初及期末的数量和负担，结合测量不确定性解释差额，并记录返工、废物及试样去向。重大差额未解释时，完整性待定。 | 带时间的盘点、匹配抽样、称量后的移动、返工日志、废物交接及适用的排放证据 |
| dq_power | 可归属能耗 | 核验电表覆盖和层级、能源衡算及共用负荷所选的物理分摊基础。重要的未计量或未归属用量须披露并审查。 | 电表记录、共用负荷观测、分摊依据和敏感性检验 |

## 9. 验证规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_scope | 模型和收费边界 | 拒绝超范围的活动或物料。加工费、客户持续持有所有权、农用肥料适用性、独立的商品关联或同一订单内保管无法单独证明时，验证结果保持不完整。 | unsd-cpc3-2025; unsd-cpc3-34632; unsd-isic4-2012; da-toll |
| v_reference | granulation_service | 要求一个等级且仅有一个服务参考输出。核对 Q 有限且大于零，验收批次互不重叠，首次放行关口、衡器、皮重和水分基准相符，Q 等于单列的已验收物料移交质量。不得采用发运量、发票估计、投料质量、养分折算量、干固体质量、拒收量或重复放行量作分母。 | da-toll; renovo-services |
| v_reconcile | 活动与物料数据 | 核验入厂、放行、退回、返工、废物、库存及用电均归于同一批群。结转保留前期数量和负担。核验含水率基准、物料去向及能耗分摊。未解释差额或无依据零值使验证不完整。独立核验直接排放数据，并区分捕集粉尘。 | ec-pef-2021 |
| v_disclose | 完整性 | 披露已做核验、缺失证据及未解决的原生交换流标识或单位兼容性。零值须有实测为零或确实不存在的证据。公开来源支持范围和典型证据类型。能耗、收率和残余物采用场址实际数据，禁止以商品规格数值填补缺失数据。 | da-agriculture; renovo-services; compass-ag |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 将独立验证的车间服务贡献接入货主产品模型，适用时分别纳入一次上游肥料生产及后续阶段。 |
| allowed_use | 相同的收费与保管安排、符合范围的农用硫酸钾细粉、干法路线、等效的声明等级、关口与质量基准，以及有代表性的场址及报告期。 |
| excluded_use | 肥料全供应链、农艺效果、田间排放、自营肥料制造、其他肥料来料及造粒路线，或等级等效性未经验证的比较。 |
| required_metadata | 参考流限定信息、所有权和收费证据、关口验收规格及首次放行、校准实测净质量、电力边界、批次追溯、去向、库存及结转和物料关联。 |
| required_quality_disclosure | 称重、水分、仪表归属、共用量和物料衡算的场址覆盖及不确定性，以及原生流标识状态与场址证据完整性。公开证据未给出可转用的用电、收率、返工及残余物数量范围。 |
| update_trigger | 物料所有权、收费基础、肥料等级、路线、测量或验收基准、共用电力归属、在制品结转或残余物处理变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，第 473 及 478 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 第 88 部门的客户所有权及按服务费计价规则、88422 子类及与邻近化学品和农用化学品服务的区别。 |
| unsd-cpc3-34632 | official_guidance | [联合国统计司，CPC 3.0 子类 34632](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/34632) | 农用硫酸钾属于矿物或化学钾肥下的独立商品。 |
| unsd-isic4-2012 | official_guidance | [联合国统计司，ISIC 第 4 修订版 2012 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2012) | 肥料制造活动类别包括单一钾肥制造。 |
| da-agriculture | handbook | [D&A Granulation，农业及肥料委托造粒](https://dandagranulation.com/agriculture-fertilizer) | 农用硫酸钾细粉及商业化物理造粒和粒径筛分的一手证据。 |
| da-toll | handbook | [D&A Granulation，委托加工方式](https://dandagranulation.com/how-toll-processing-works) | 客户所有权、批次追溯、原物料加工后返还、收费方式、规格核查和称重。 |
| renovo-services | handbook | [Renovo Sustainable Products，造粒、包膜及掺混委托服务](https://renovo.eco/services) | 商业转换收费及批次检验合格证，包括粒径和含水率检测能力。 |
| qc-investment-2014 | handbook | [Paine and Partners 与 QC Corporation，战略投资公告，2014 年 5 月 12 日](https://www.sdaventures.com/_files/ugd/d9e73d_75322cfce08041698035d3d0ffb1a1e9.pdf) | 交易双方的公告佐证业内提供与肥料有关的定制造粒和委托加工。 |
| compass-ag | handbook | [Compass Minerals，Protassium+ 农用颗粒产品标签](https://s3-us-west-2.amazonaws.com/protassium-product-collateral-2023/Ag_Granular.pdf) | 声明用于农作物的颗粒状硫酸钾肥料，以及相互独立的养分指标和净重声明。 |
| ec-pef-2021 | official_guidance | [欧盟委员会建议 (EU) 2021/2279，附件 I 第 4.2 和 4.5 节](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | 供应及清单覆盖，以及基于细分和有证据的物理分摊层级。 |
