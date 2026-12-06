---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-medical-precision-and-optical-instruments
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 站立式医用平台秤车间维修服务

## 1. 范围与适用性

本规则涵盖对一台可识别的客户自有站立式医用平台秤实施收费车间维修，以排除有记录的故障。客户在收运、维修及返还期间始终保留所有权。服务方记录由获授权方实施的修后计量核验，客户验收并收回同一台秤。代表性配置为用于站立称量的 seca 877 数字式医用平板秤，由服务方安排公路包裹运输送至获授权的维修车间。如制造商资料或资产记录能证明其他型号属于同一医用设备类别、配置类型和服务路线，也可纳入。［来源：`seca-877`、`seca-hospital-care`、`seca-nl-repair`、`seca-de-service-form`、`key-health-scales`］

CPC 3.0 子类 87154 涵盖测量、检查和测试仪器的维修，以及其他医疗、精密和光学仪器的维修。明确用于医疗用途的站立式平台秤属于医用测量仪器。所涵盖的维修是纠正故障并在返还环节完成相应核验。规定的路线比整个子类更窄。应以相应型号的预期医疗用途证明适用性。仅凭使用地点、显示器或零售秤也可能具有的衡器批准等级，证据均不充分。［来源：`unsd-cpc3-87154`、`seca-hospital-care`］

独立提供且不改变仪器的技术测试或认证属于 CPC 单列的技术测试概念，应与维修所附的核验区分，并排除在本规则之外。还应排除一般商业及零售秤、家用秤、其他形式的医用秤、现场维修、仅定期维护、仅诊断和未获验收的工单、免费保修、整机换机、技术升级及新设备制造。验收仅用作环境核算证据。本方法不规定计量测试程序、设置、限值、患者数据要求或临床使用条件。［来源：`unsd-cpc3-83449`、`marsden-medical-warranty`、`seca-us-service`］

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-medical-precision-and-optical-instruments |
| classification_refs | CPC 3.0 87154（较窄范围） |
| covered_products | 针对有明确标识的站立式医用平台秤，完成收费故障维修、获授权的修后计量核验，并返还同一台秤且获验收 |
| excluded_products | 独立核验、家用或商业秤、其他医用秤、仅维护、现场维修、免费保修、仅诊断及拒收工单、换机、升级和新制造 |
| representative_product | 对客户保有所有权的一台 seca 877 站立式医用平板秤完成收费车间维修 |
| production_route | 工单授权 → 由服务方安排公路包裹收运及车间收件 → 台位故障维修及清洁 → 留存获授权的核验结果 → 公路包裹返还并验收同一台秤 |
| market_state | 已验收的收费维修服务。返还的秤仍归客户所有。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 对客户自有的一台站立式医用平台秤实施符合本规则的车间故障维修，恢复该工单所记录的功能 |
| How much | 对一台已识别的秤完成并验收的一次收费维修服务 |
| How well | 收件与返还时核对型号及序列号或受控资产键。应有故障维修完工和功能结果记录、由获授权方记录的合格修后计量核验状态、维修收费凭据和返还验收。 |
| How long or cycle | 从服务方安排收运至同一台秤返还并验收的一个关联工单周期，包括归属于原工单的同故障重开，以及相关废物截至首次有凭据移交的保管。声明观察期和结单规则。 |
| reference_flow_link | `accepted_scale_repair` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一台站立式医用平台秤的已完成车间维修服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 秤的型号、预期用途和配置；去标识化资产键与根工单；维修场址和观察期；故障及实际维修类型；修后核验的授权方、状态与凭据标识；首次收运和返还验收日期；收费凭据；纳入的路线及重复作业；排除的服务和失败工单处理；备件、能源、废物和数据覆盖情况 |

单数标记 `item` 与原生 `Item(s)` 的计数相同。服务产出计一次。在保管台账中匹配记录临时入库和同一台秤的返还，两次实物交接均不作为购入、销售或另一项参考产出。

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_accepted_repairs` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 对每个唯一的已验收资产与根工单组合，仅计一次。同工单的再次检测、重复运输及返修均归入该组合。以该计数作为可归属前景活动的分母。 |
| `bench_energy_basis` | bench_electricity | 能量 | kWh | 在同一电表计量区间内核对各直接计量电量和共享电量。MJ 除以 3.6 换算成 kWh。时长与实测负荷或经验证的电量分配份额相结合，才能用于归属。 |
| `shipment_mass_distance` | inbound_road_parcel, outbound_road_parcel | 质量距离 | tkm | 按段使用归属的包裹总质量（吨）和有记录的公路里程（km）。运输载荷包括实际包装质量。保留供应商原始单位，必要时使用有证据支持的换算。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 发生故障、在用配置可识别且归客户所有的站立式医用平台秤，接受收费维修后，在服务方安排收运时进入保管 |
| starting_condition_role | foreground_start |
| product_classification_scope | 实际车间故障维修，涵盖站立式医用平台秤的获授权修后核验和同一台秤的返还验收 |
| recursive_input_rule | 客户资产作为保管交接，记录收件时的配置，不递归建模其生产。每个分包环节选择有记录的供应方过程或该环节的直接前景清单，且只纳入一次。 |
| upstream_dataset_requirement | 将实际电力供应、清洁物料、备件、包装和包裹运输关联至相符的供应过程。将首次接收边界之后有凭据的废物运输和处理建模为关联过程。披露缺失的关联。 |
| disclosure | 声明保管边界、接收和核验场址、授权证据类型、送修和返还路线、共享负担分配依据、失败工单去向、排除项、废物去向及未量化流。 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `custody_gate` | scale_repair | 纳入所涵盖的进厂公路收运、收件、检查和故障维修、可归属的清洁和场址能源、修后核验、包装、返还以及客户验收。纳入维修工单中有凭据的外包核验。所有保管事件均应匹配同一资产。 | seca-nl-repair; seca-de-service-form; key-health-scales |
| `scope_separation` | scale_repair | 既往制造及运行、临床使用、备用借用设备服务、资本设备、独立检测及无关作业均在本运行核算范围之外。利用工单及发票记录，从组合订单中分离实际适用的服务，并披露各分离作业的范围。 | unsd-cpc3-87154; unsd-cpc3-83449; seca-us-service |
| `failure_closure` | scale_repair | 初次核验失败、同故障重开工单、额外备件和重复运输纳入最终通过验收的相应工单。另行跟踪最终拒收、无经济维修价值或未结工单及其作业和去向。之后有记录的新故障，须有自身符合要求的起点及验收才算作新服务。 | seca-de-service-form; marsden-medical-warranty |
| `residual_custody` | scale_repair | 按实际去向记录各拆下部件、清洁废弃物和包装类别。纳入场内可归属的收集和贮存至首次有凭据的移交，包括秤返还后完成的移交。后续去向通过关联的承运及处理过程建模。返还供应商及包装复用作为可追溯的保管流转记录。 |  |
| `actual_exchanges` | scale_repair | 边界内实际发生的每种材料、废物流、公用工程或直接排放均独立建行。有证据证明未发生时才记为零或不适用。数量或去向未知则保留为数据缺口。已经由关联的承运或处理过程覆盖的燃料和排放仅在其对应过程中计一次。 |  |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| scale_repair | 站立式医用平台秤车间维修及返还验收 | required | 有一份对应的收费工单，记录故障维修、获授权的核验及同一台秤的返还验收 | foreground_production | 每参考流 |

### 过程：站立式医用平台秤车间维修及返还验收（`scale_repair`）

在同一根工单下分别建立收件运输、维修台维修及核验、返还验收和废弃物移交记录。以下流卡对应这一服务路线。候选备件、清洁剂、废物和直接排放仅在场址证据与具体流相符时适用。生成具体数据集并链接前应先核实每种流的身份。第 8 节场址台账用于工单级数据采集，核实相应流身份后再建立正式的交换级采集协议链接。实际出现其他交换时，应按实际材质、状态及接收区室单独建卡。

#### 输入

##### 产品流

###### 进厂公路包裹运输服务（`inbound_road_parcel`）

记录承运方收运已包装客户秤并送至纳入车间的服务。

- 选定流：进厂公路包裹货运服务
- 流属性/单位：质量距离 / tkm
- 数量规则：按分配到此工单的包裹总质量（吨）乘以有记录的进厂公路里程并求和。分段记录实际路线，并保持承运数据集的计量基准一致。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：seca-nl-repair; seca-de-service-form

###### 维修台与核验用电（`bench_electricity`）

纳入场址的维修台与可归属核验设备使用的电力。

- 选定流：维修场址低压电力
- 流属性/单位：能量 / kWh
- 数量规则：汇总维修台及检测的实测电量，包括维修、返工与可分摊的维修台待机电量。保留供电地理范围及共享用电的溯源记录。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）

###### 替换称重传感器（`replacement_load_cell`）

更换直接等效的传感器可修复局部称量故障，同时保留同一资产及配置。

- 选定流：适用于申报秤配置的应变式称重传感器
- 流属性/单位：物品数量 / item
- 数量规则：按明细统计安装的替换传感器，以及同工单返工所耗用的领用传感器。制造商退件与其他部件类型单独记录。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：seca-nl-repair

###### 替换碱性电池（`replacement_alkaline_cell`）

仅当服务方把 AA 型碱性电池作为维修或检测耗材供给时，使用此行。

- 选定流：AA 型碱性一次电池
- 流属性/单位：物品数量 / item
- 数量规则：仅在该工单确实领用并消耗此类电池时计入。实际使用的其他电池类型单独分类。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：seca-877

###### 清洁液（`ipa_cleaner`）

仅在现场记录表明实际使用体积分数为 70% 的异丙醇溶液时采用此配方。投入量为完整溶液质量。保留供应批次及用于另行核算异丙醇的浓度基准。

- 选定流：体积分数 70% 的异丙醇水溶液
- 流属性/单位：质量 / kg
- 数量规则：实际可归属净领用溶液质量除以 N。核实批次及配方并保留原始读数。按体积计量时使用相容条件下该溶液的有据密度换算。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）

###### 洁净擦拭布（`clean_polyester_wipe`）

记录收件、维修台作业或返还准备中有凭据的清洁所用擦拭布基材。

- 选定流：一次性聚酯无纺布擦拭布
- 流属性/单位：物品数量 / item
- 数量规则：仅统计实际消耗的此成分洁净擦拭布，包括可归属的收件或返还清洁用量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）

###### 瓦楞运输纸箱（`corrugated_box`）

记录此服务实际新增消耗的纸箱或有据的复用份额。单独计入纸箱制造或包装服务前，核实去程及返程供应方覆盖范围。有据周转或退回的纸箱按实际保管状态记录。

- 选定流：瓦楞纸板运输纸箱
- 流属性/单位：质量 / kg
- 数量规则：采用实际运输路线可归属的包装质量。重复使用的纸箱根据箱重及有凭据的使用次数分配。其他包装部件分开记录。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）

###### 返还公路包裹运输服务（`outbound_road_parcel`）

服务方安排的公路包裹返还运输与进厂运输分段记录。

- 选定流：返还公路包裹货运服务
- 流属性/单位：质量距离 / tkm
- 数量规则：采用有凭据的返还路线及分配到工单的返程包裹总质量。纳入可归属同工单的重复返程，并剔除承运服务数据集已覆盖的重复路段。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：seca-nl-repair; seca-de-service-form

#### 输出

##### 产品流

###### 已验收维修服务（`accepted_scale_repair`）

服务产出为一台秤完成收费维修并返还验收。仅当保管链匹配、实际实施故障维修、获授权的修后计量核验、维修费付款和返还验收均有凭据时计一次。

- 选定流：一台站立式医用平台秤的已完成车间维修服务
- 流属性/单位：物品数量 / item
- 数量规则：1 item
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：seca-nl-repair; seca-de-service-form

##### 废物流

###### 废弃称重传感器（`discarded_load_cell`）

用有编码的拆卸记录及接收凭据确定传感器是否成为废物流。

- 选定流：申报设备配置的废弃应变式称重传感器
- 流属性/单位：质量 / kg
- 数量规则：采用实际交给废物接收方的净质量。分开记录返还供应商、留作维修库存和去向未决的部件。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）

###### 废弃碱性电池（`discarded_alkaline_cell`）

核算转入有记录接收渠道的废碱性电池。

- 选定流：废弃 AA 型碱性一次电池
- 流属性/单位：质量 / kg
- 数量规则：采用有凭据的收集去向对应的移交净质量。出现其他电池化学类型时，应单列。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）

###### 废擦拭布（`used_polyester_wipe`）

按接收时状态记录实际转出的受污染擦拭布。采用溶剂平衡时，独立于总湿重核实擦拭布所含异丙醇量。记录接收方及皮重。

- 选定流：含异丙醇溶液残留的废聚酯无纺布擦拭布
- 流属性/单位：质量 / kg
- 数量规则：记录实际移交至该独立废物流的净质量及接收去向。转入其他有凭据去向的擦拭布不计入此行。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）

###### 废瓦楞纸箱（`discarded_corrugated_box`）

服务边界内废弃的瓦楞纸板与其他包装分开记录。

- 选定流：废瓦楞纸板运输纸箱
- 流属性/单位：质量 / kg
- 数量规则：统计边界内废弃包装的净质量。继续重复使用或作为包装随秤返还的纸箱按保管去向记录。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）

##### 基本流

###### 异丙醇向大气排放（`ipa_to_air`）

仅用于纳入范围的维修及残余物处理边界内实际释放到环境空气中的可归属异丙醇。同一时段和接收路径只计一次。

- 选定流：向大气排放的异丙醇
- 流属性/单位：质量 / kg
- 数量规则：有据的可归属异丙醇空气释放质量除以 N。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `direct_before_shared` | scale_repair | 优先追溯到实际工单的输入和输出。多个工单共用电表时，按同一计量区间内用实测功率加权的设备运行时间或有独立依据的物理驱动量分摊电表剩余量。分配分母包括共享该资源的所有符合驱动量口径的工单，包括不符合本服务范围的工单。按源记录总量核对分配，披露实测待机负荷及其处理。 | ghgp-product-allocation |
| `account_attempts` | scale_repair | 将最终未成功的工单直接负担记入独立的维修尝试账。与已验收工单一并报告失败尝试及未结工单的数量和负担，使结果能够按验收工单的表现解释。已验收和其他工单的共享负荷使用相同的因果驱动量分配。披露失败工单的处理，并另外报告包含所有尝试的整体比较。 |  |
| `residual_no_credit` | scale_repair | 本服务仅有一项参考产出。拆下部件、退回供应商的物件和可复用包装按有凭据的实际去向管理。销售或外部回收应在维修清单之外另行报告。不可从实测前景交换中扣除废料价值、假定避免的新秤制造或处置抵扣。 | ghgp-product-allocation |
| `routing_and_packaging` | inbound_road_parcel, outbound_road_parcel, corrugated_box | 优先采用对应包裹的承运活动数据。合单运输按统一记录的包裹总质量或有证据的承运容量驱动量分配，并与运单核对。按有凭据的使用次数分配复用包装负担并披露次数及损耗处理。 | seca-nl-repair; seca-de-service-form |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | scale_repair | 参考计数及保管 | 工单台账与财务核对 | 根工单、型号和预期用途、序列号或资产键、收件状况及故障、维修作业及功能结果、保管事件、获授权核验的状态和记录编号、返还验收、收费凭据、关联返修及最终结果 | 交叉核对工单、收件扫描、核验记录、返还确认、已结清发票、收据或经核对的等效维修费付款凭据。共享证据中使用去标识的资产键和工单键。 | item | 每次收运、维修尝试、核验、交接和结单 | 跟踪已验收队列至结单，并纳入其在报告期外留有记录的活动。核对未结、失败及排除工单。 | 指定的获授权车间、核验方、起运及返还边界 | 每个达到最终验收的资产与根工单组合计一次，并归入此前同故障尝试。其他结果单独记录。 | 保管匹配记录、签字或等效验收单、维修收费明细及付款凭据、获授权核验记录及关联日志 |
| cp_energy | scale_repair | 台位和设施用电 | 分电表及设备活动账 | 电表和区间编号、kWh 或 MJ、设备通道、工单和场址、时间戳、加权驱动量及待机负荷 | 将电表读数与工单活动日志匹配。分开直接计量的工单用电，在同一电表区间核对共享电量的分配。 | kWh | 每项工单事件和计量区间 | 同一队列的所有关联事件及共享电表区间服务的全部工单 | 车间及所有纳入的核验场址 | 汇总直接计量与分配的适用电量，保留总量及未知份额。 | 电表记录、功率证据、作业时序及区间核对 |
| cp_materials | scale_repair | 备件、清洁及包装 | 工单领用、库存及质量账 | 资产键和根工单键、物料号、供应商和配方、装用数量或耗用数量及包装皮重、实测净质量、去向与复用情况 | 物料领用及退回须与实际安装或消耗核对。质量采用可追溯称量或实际批次数据。记录包装复用次数并查明未知成分。 清洁剂须保留批次或配方标识、原始数量及单位、浓度口径，以及需要时的匹配密度和参比温度。分别记录开封库存、未用退回量及进入清洁边界的净领用量。将包装库存及复用记录与供应方实际覆盖范围核对。 | 按各交换以 item 或 kg 计 | 每次领用、安装、拆卸、清洁、包装或退库 | 首次及重复事件至最终结单 | 车间及服务方包装点 | 按工单和交换汇总实际耗用，包括可归属的返工和有凭据的复用份额，并核对未用退料。 | 供应商零件资料、配方资料、领退记录、称量记录及包装复用日志 |
| cp_transport | scale_repair | 收运及返还 | 承运路段和交接台账 | 路段编号、根工单、包裹总质量、运输模式、路段里程、计费依据、拼载驱动量、保管时间戳及运输数据集范围 | 关联运单、含包装质量的称量及承运分段记录。各纳入路段使用有凭据的公路里程，并识别已被关联过程覆盖的分包运输。 | tkm | 每次收运、中转和返还运输 | 匹配队列的所有纳入路段，包括重复路段 | 起运点、车间、使用的核验场址及返还点 | 以实际方向和已计路段归集可归属的吨公里，并用同一来源边界进行分配。 | 运单、承运路线凭据、载荷核对及成对交接记录 |
| cp_residuals | scale_repair | 废弃物及直接排放 | 拆卸、废物与排放台账 | 根工单、材质与去向、净质量、贮存移交日期、收运接收凭据、清洁剂实测或平衡所得排放量及保留量 | 在保管期内匹配拆卸、称量和接收记录。核查贮存变动、供应商退件和溶剂直接排放证据，并保留未知去向。 异丙醇须保留身份、互不重叠的各库存或去向中该组分的 kg 数和接收路径，以及计量基准和不确定性。采用另有依据的残留份额或组分质量，分别核实擦拭布及废液中留存、回收或其他移交量。经核实擦拭布湿态净质量作为废物流量保留。 | 按各交换以 kg 计 | 每次拆卸、废物移交和排放监测区间 | 各可归属废物至首次有凭据转移，包括返还后的移交 | 车间、关联核验场址及首个接收方 | 按原子流汇总。关联不同工单的已知物料质量和数量，或采用有凭据的混合废物数据并保留去向差异。 | 称量单、接收方记录、库存及保管核对、附不确定性的实测或溶剂平衡 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| accepted_count | accepted_scale_repair | N = 有实际收费的维修、有记录的合格核验并返还同一台秤且获验收的不同资产与根工单组合数。N 为零时停止。 | cp_order | N 次已验收服务 | seca-nl-repair; seca-de-service-form |
| attributable_quantity | scale_repair | 对每项交换，汇总已验收队列中关联的数量，包括同工单重复作业，并加上分摊的共享用量。按该交换的原计量单位除以 N。按已验收结单日期组成队列，保留此前的关联活动。 | cp_order; cp_energy; cp_materials; cp_transport; cp_residuals | 各交换每参考流的数量 | ghgp-product-allocation |
| energy_share | bench_electricity | 区间内工单用电等于该工单直接计量电量，加上可分配的未分派电量乘以该工单在区间内全部用电工单中的驱动量份额。分配量、明确排除量和未知量与实测总量核对。 | cp_energy; cp_order | 各工单可归属的台位 kWh | ghgp-product-allocation |
| road_leg_work | inbound_road_parcel, outbound_road_parcel | 将各纳入路段匹配的包裹总质量（吨）乘以该段公路里程（km）后求和。有凭据的共享运输分配只应用一次。分别保留实测与估算路线的覆盖情况。 | cp_transport; cp_order | 各工单可归属的进厂和返还 tkm | seca-nl-repair; seca-de-service-form |
| calculate_ipa_release | ipa_to_air | 有代表性实测释放质量时采用实测。否则在匹配工单及时段边界内，按异丙醇 kg 建立平衡。使用经核实的质量分数将溶液质量换算为组分质量。仅有体积分数时，用 M_IPA = V_solution × phi_v × rho_IPA，其中 V_solution 为经核实的溶液体积，phi_v 为有据体积分数，rho_IPA 为相容参比条件下纯异丙醇的密度，溶液按 L 计量时采用 kg/L。需要时以实测溶液质量除以实际溶液密度取得 V_solution。体积分数 70% 不能确证质量分数为 70%。对互不重叠的各项，以可归属期初组分存量和总投入量之和减去期末组分存量、未用退回量及有据的非空气转移。核实留在擦拭布和废液中、回收及其他有据去向的组分量。仅在相关去向和空气接收路径在声明不确定性内有依据时，将差额作为空气释放。将无法解释的差额、缺失密度及未核清的去向保留为证据缺口。监测已覆盖的质量或关联废物处理占用的量不得再次计入前景释放。 | cp_materials；cp_residuals；实际浓度口径及密度、经核实的同一组分质量、接收边界或监测资料 | 除以 N 前释放到有据空气环境介质的可归属异丙醇质量，单位 kg | epa-cleaning-solvent-balance; ghgp-product-allocation |
| attempt_control | scale_repair | 将适用的根工单核对为已验收、最终失败、排除或尚未结单。每项事件归入一种结果，非验收结果的直接负担与已验收队列分开保留。 | cp_order; cp_energy; cp_materials; cp_transport; cp_residuals | 结果核对表和各单列直接负担总量 |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_asset | cp_order | 全部保管及维修事件应对应同一资产键及配置。取得责任方的授权及最终核验状态，以及实际收费和返还验收的明确凭据。 | 收返记录匹配、获授权报告编号、最终处置及收费凭据 |
| dq_complete_cohort | scale_repair | 报告期内分别报告已验收、失败、排除及未结工单。纳入已验收工单在报告期前的关联尝试。披露未匹配记录、缺失阶段以及未知负担对结果解释的影响。 | 期初至期末工单核对表、事件台账及例外状态记录 |
| dq_measured_coverage | cp_energy, cp_materials, cp_transport, cp_residuals | 按交换保留单位、来源、实测或分配基准、供应方覆盖及不确定性。数量未知且重大的交换保持未解决，不赋零值。本范围没有可用的公开场址强度区间。 | 场址计量及称量记录、区间分配、承运数据及废物接收凭据 |
| dq_privacy_scope | cp_order | 使用工单和资产键保留作业授权及处置元数据。患者信息和仪器读数均不纳入环境清单。 | 去标识化证据清单、获授权的工单和核验记录引用 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_route` | scale_repair | 要求有证明适用的站立式医用平台秤的产品资料，以及实际收费故障维修的工单凭据。排除仅诊断、独立核验、替代资产及无法辨别范围或类型的工单。 | unsd-cpc3-87154; unsd-cpc3-83449; seca-hospital-care |
| `validate_one_output` | accepted_scale_repair | 要求单一 1 item 的参考产品产出、唯一的功能单位参考行和相容的流技术支持。核对型号和资产键、获授权核验方和最终状态、返还验收与收费。单凭发票、报价、运送记录或证书不足以确认产出。 | seca-nl-repair; seca-de-service-form; seca-us-service |
| `validate_inventory_cohort` | scale_repair | 将各活动及移交匹配至已验收队列或另有记录的剩余负担分配。核对验收数量大于零、事件键和运输键唯一、失败及同故障重复尝试均已核算，以及直接和分配量与记录总量相符。 |  |
| `validate_actual_burdens` | scale_repair | 核实独立命名的原子交换、单位、地理及供应范围、适用流身份、运输路段覆盖和废弃物去向。零值应有凭据。重大关联缺失或去向不明时标记覆盖不完整。 |  |
| `validate_ipa_and_packaging` | 异丙醇计算基准及包装实际覆盖 | 核实相容的实测释放质量，或核实同一浓度、密度、阶段、库存及残余物记录支持的组分平衡。核对擦拭布湿重与其残余组分质量分列，以及供应方已经覆盖的包装仅计一次。保留不确定性，无法解释的差额不作为观测排放。 | epa-cleaning-solvent-balance; seca-nl-repair; ghgp-product-allocation |
| `validate_method_limit` | scale_repair | 明确报告实际校验观察及尚未解决的方法证据。完整的环境清单校验不能证明仪器校准、法规符合性、临床适用性或仪器获批。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 在同一车间和资产边界的生命周期维修情景中作为前景或二次服务投入 |
| allowed_use | 已验收的申报配置站立式医用秤收费维修及其核验路线，具有匹配的服务和运输覆盖 |
| excluded_use | 新秤供应、其他设备维修、独立认证、临床或计量决策、假定避免的换机和全体维修服务平均值 |
| required_metadata | 参考流限定信息、管辖范围和车间、观察期和队列结单、范围与保管边界、运输方式与汇总、电量分配、外部供应方及处理链接、排除项及未解决交换 |
| required_quality_disclosure | 各类工单数量、实测和分配份额、分阶段数据完整性、不确定性及限制、未解决流身份、去向及供应覆盖、任何单独核算的资本设备边界 |
| update_trigger | 资产配置、服务或授权路线、参考验收、物流、备件、清洁、能源分配、废物处置或重要证据的变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-87154 | official_guidance | [联合国统计司 CPC 3.0 解释性说明，第 468 至 469 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=468) | 测量仪器维修的官方纳入范围及较窄类别归属依据 |
| unsd-cpc3-83449 | official_guidance | [联合国统计司 CPC 3.0 解释性说明，第 428 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=428) | 不改变被测物的独立技术测试和分析 |
| seca-877 | handbook | [seca 877 制造商产品资料](https://www.seca.com/en_nl/products/all-products/product-details/seca877.html) | 站立式平板配置及电池供电设备标识 |
| seca-hospital-care | handbook | [seca 医院护理技术资料，seca 877](https://www.seca.com/fileadmin/documents/Marketing_Material/HOSPITALCARE_4-pager_en-calibrated.pdf) | 制造商声明的站立式医疗称量预期用途 |
| seca-nl-repair | handbook | [seca 荷兰维修服务](https://www.seca.com/en_nl/support/technical-service/repair-service.html) | 收费取件、实际维修、有凭据的重新检验、清洁和返还路线 |
| seca-de-service-form | handbook | [seca 维修与取件表，第 1 页](https://www.seca.com/fileadmin/downloads/service/Reparatur/seca_Pick_up_Service_Formular_de.pdf) | 型号及序列号等收件字段、平板秤维修收费、单列核验和返程运费 |
| seca-us-service | handbook | [seca 美国维修服务资料，第 2 页](https://us.secashop.com/documents/en/seca_SUS_repair_service_information.pdf) | 独立的服务中心和运输路线、固定服务收费及按请求出具的校准凭据 |
| key-health-scales | handbook | [Key Health Solutions 医用秤服务及设备清单](https://www.keyhealth.uk/service-equipment/weighing-scales-and-height-measures) | 独立确认 877 属于医用秤服务范围，服务形式和获批准合作方渠道存在差异 |
| marsden-medical-warranty | handbook | [Marsden 医用秤保修及服务条款](https://www.marsden-weighing.co.uk/pages/warranty-policy) | 独立佐证报价收费的非保修维修有别于免费保修工作及换机 |
| ghgp-product-allocation | standard | [WRI 与 WBCSD《产品生命周期核算与报告标准》，第 8 至 9 章](https://ghgprotocol.org/product-standard) | 本运行核算采用的场址数据质量、过程拆分及物理分配原则 |
| epa-cleaning-solvent-balance | method_factor | [美国 EPA，《工业清洁溶剂控制技术指南》，EPA 453/R-06-001，附录 C 图 C-1 及印刷第 C-3 页的平衡式](https://www3.epa.gov/airquality/ctg_act/200609_voc_epa453_r-06-001_ind_cleaning_solvents.pdf#page=148) | 用于在声明的边界内区分溶剂与水、杂质、收集废液及擦拭布残留量。未采用排放因子。 |
