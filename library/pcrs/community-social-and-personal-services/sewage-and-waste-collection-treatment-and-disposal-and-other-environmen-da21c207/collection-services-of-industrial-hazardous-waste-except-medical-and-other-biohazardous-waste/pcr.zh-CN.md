---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.collection-services-of-industrial-hazardous-waste-except-medical-and-other-biohazardous-waste
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 固定式制造设备废矿物润滑油有偿收集服务

## 1. 范围与适用性

本规则适用于按明确服务项目付费，从固定式制造设备收集一种已分类为危险废物的非氯化矿物基废润滑油。工业产废单位在制造场址交付已登记的废油。专用柴油收集车辆在本服务中仅承运符合条件的油，从提货直到首个有资质接收方完成接收确认，并独立计量净质量。若各原始提货记录与最终接收批次可以核对，同一趟作业可按相同服务条件服务多个合格工厂。采用已完成业务的记录进行环境核算，并披露司法管辖区、适用废物编码和分类记录。英格兰环境署所列非氯化矿物基发动机油、齿轮油和润滑油的范围比本规则限定的固定式制造设备润滑油更广。废物编码本身不足以证明废物符合来源要求或客户购买了收集服务。

本服务属于联合国统计司 CPC 解释性说明中工业非医疗危险废物收集子类的较窄情形（`unsd-cpc3-94212`）。英格兰环境署将该油种列为危险废物，炼厂废物台账也在固定式工业设备处记录了同一废物代码（`ea-oily-waste`、`orlen-industrial-waste`）。氧化铝生产企业 Aughinish 的年度报告列明该代码下实际产生的危险废润滑油、收集承包商、场外回收承包商及年质量。该企业手册还对范围较广的收集处置服务要求竞争性询价、货运凭证与称量（`aughinish-aer`、`aughinish-waste`）。Slicker 的资料记录了商业上门收集、下游废油销售与原料收购。另一份美国证券交易委员会存档文件报告了来自包括工业工厂在内的客户的废润滑油收集服务费（`slicker-collection`、`slicker-accounts`、`safety-kleen-sec`）。对每项建模业务单独核实收集项目、约定接收节点与单列服务费，并区分这笔费用和油品收购、返利及销售交易。

排除液压油、氯化油或含多氯联苯的油、混合溶剂流、机加工液、合成油和油种未知或混合的批次。排除船舶和舱底来源、住宅及其他非工业场所、机动车和移动设备服务、医疗和生物危险废物以及普通非危险废物收集。废油产生、设备维护、分类及待交付准备处于前景边界之外。物料交接以首个有资质接收方接受为终点。接收后的独立干线运输、贮存、回收、再精炼、利用和处置属于独立业务，即使由同一企业提供。计入该业务所致的车辆返程和未完成作业的处置性往返。所有权和保留义务依实际合同记录，实际保管责任的转移单独记录。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.collection-services-of-industrial-hazardous-waste-except-medical-and-other-biohazardous-waste |
| classification_refs | CPC 3.0 94212，较窄范围 |
| covered_products | 固定式制造设备产生的一种已分类非氯化矿物基废润滑油，从有偿提货至首个有资质接收方完成称量并书面确认接收 |
| excluded_products | 废油收购、其他来源设备和其他油种、住宅及医疗收集、预先准备、独立干线运输、贮存、回收及处置 |
| representative_product | 以首个有资质接收方的已接收净质量计量的单一工业废油有偿收集 |
| production_route | 按合同在工业场址提货，核算承运方相关作业，并在首个接收方完成计量和接收确认 |
| market_state | 已交付的收集服务，具有接收部分和接收凭证记录 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 按合同实施的工业废润滑油收集及首个有资质接收方交接 |
| How much | 首个有资质接收方称量并接收的合格废油净质量 1 kg，采用收到时状态 |
| How well | 产地和已分类废物流可匹配，服务费单列，具有承运方保管责任记录、独立接收称量和明确接收决定 |
| How long or cycle | 声明派车期间，覆盖全部合格任务及其直到接收或异常最终结案前的可归属活动，包括关联的后续尝试和车辆返程 |
| reference_flow_link | `completed_collection` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 固定式制造设备废矿物润滑油有偿收集服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 制造场址和固定式设备；管辖区和已分类的单一废物流；单列的客户服务费和独立所有权条款；有资质的承运方和首个接收方；称量方式和收到时净质量；接收和保管责任凭证；派车期间和完整核算批次；车辆配置、可归属作业与燃料范围；异常、残余及限制 |

在过程或数据集元数据中声明这些限定信息。参考输出量反映已交付的收集服务，实际移交的物料以独立废物流核算。趟次、吨公里、预约体积、废油收购量和下游回收量均不能代替已接收净质量。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `accepted_net_kg` | 参考服务和已接收废油 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 同一经核实的接收部分须具备经见证的校准秤票，采用记录的净值或可比的总重和皮重。交付净质量扣除车辆、人员、容器和车内留存的油。核对会影响配对称量的车辆配置变化或其他非油品重量变化。采用收到时并获接收的油质量，披露称量分辨率及原始单位。公吨乘以 1000 换算为 kg。 |
| `paired_mass_chain` | 提货、接收及异常记录 | 质量 | kg | 匹配任务、托运、车辆、批次或分批及回执标识。仅部分获接收时，采用单独称量的接收部分或可确定其净质量的配对称量记录。签收本身不足以证明净质量，秤值本身不足以证明接收。分别记录提货和接收质量。 |
| `record_fuel_as_consumed` | 道路柴油和尾气处理试剂 | 体积 | L | 对柴油及实际消耗的尾气处理试剂分开建账，保留原单位和规格。核对柴油发放量、库存变化与归属作业。需转换体积时，按每 L 等于 0.001 m3 转换。体积换算为质量时采用对应牌号与温度的密度。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 制造场址将固定式设备产生的、已有分类记录的一种非氯化矿物基废润滑油交付给合同承运方。 |
| starting_condition_role | 废油首次实际提取时进入前景系统。还应包含提货前承运方可归属的派车和前往现场作业。 |
| product_classification_scope | 有偿工业危险废物收集服务按合同于首个有资质接收方完成称量接收时结束。 |
| recursive_input_rule | 将每次重试、返运或暂留分批关联至原始任务和保管责任记录。关联尝试中，每一分批的新进入量及最终去向均各记一次。 |
| upstream_dataset_requirement | 链接与实际燃料及辅料匹配的生产数据集。在研究范围允许时评估具有实质影响的车辆维护与资本品。原润滑油的生产及使用归产废活动。 |
| disclosure | 披露来源资格、适用分类和资质证据、作业与接收节点、单列服务对价和所有权、派车及返程、拒收和暂留部分，以及与下游活动的界面。 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `collection_and_first_gate` | 纳入承运方派车、提货作业、载货运输、接收点等候及承运方交接，以及该任务所致的返程和纠正性作业。首个有资质接收方完成称量并确认接收后，才计为已交付服务。接收设施自身运营及接收后独立运输排除在外。合并开票时须有可分开的收集范围和活动记录。 | `unsd-cpc3-94212`, `ea-consignment`, `slicker-collection`, `safety-kleen-sec` |
| `chain_of_custody` | 分别为产废单位交付、承运方接管、计量交接和接收决定保留证据。记录各方、关联编号、日期时间、称量分批及状态。以业务文件查验资质、保管责任和所有权条款。废油及独立的财产权利与收集服务分别核算。 | `ea-consignment`, `aughinish-aer`, `aughinish-waste`, `slicker-accounts` |
| `exception_closure` | 未完成提货、失败或部分接收仍归原任务。符合条件的重新提交若仍属原任务，只在后续确认接收后将该部分计入一次。终局退回或拒收移交作为独立称量的去向记录。暂留部分记入保管台账直到结案有据。单列已观测到的残余物及损失，记录其去向或环境介质。 | `ea-consignment`, `ea-rejected` |
| `collection_vehicle_and_provider_coverage` | 将有记录的实际空驶与载货、启动、怠速、提货动力及返程或纠正作业归至纳入的承运方范围。车载发动机取力与实际独立用油发动机分开。外购运行服务仅在能够举证归属活动、资源与物种覆盖时采用。仅汇总未被同一供应方数据集涵盖的范围。首次接收后的接收设施作业、单独收集或下游服务不纳入。 | `eea-road-transport`, `epa-mobile-ghg`, `epa-heavy-road-2026`, `epa-nonroad-ci-exhaust-2021` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| industrial_oil_collection | 按合同收集废润滑油并完成首个接收 | required | 专用柴油收集车运送单一合格废物流，直至首个有资质接收方确认接收 | foreground | completed_collection |

### 过程：按合同收集废润滑油并完成首个接收（`industrial_oil_collection`）

#### 输入

##### 产品流

###### 收集作业供应的柴油（`collection_diesel`）

核算指定车辆归属实际燃烧及独立证实未燃烧损失对应的上游柴油供应，包括空驶、未完成提货和失败交接所致作业。扣除未用退回及期末库存。分别识别实际独立发动机与服务方覆盖。

- 选定流：供收集车辆使用的道路柴油
- 流属性/单位：体积 / L
- 数量规则：可归属的仅上游柴油供应升数除以同批次验收净质量 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：计算方法（`method_formula`）
- 采集协议：`cp_vehicle_resources`
- 来源：`eea-road-transport`, `slicker-accounts`

###### 实际使用的柴油尾气处理试剂（`diesel_exhaust_fluid`）

对配备相应装置的车辆，记录单独归属的实际供应。将未用退回与库存同后处理实际消耗及有据未反应损失分开。

- 选定流：用于柴油尾气处理的尿素水溶液
- 流属性/单位：体积 / L
- 数量规则：可归属的仅上游尿素水溶液供应升数除以同批次验收净质量 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：计算方法（`method_formula`）
- 采集协议：`cp_vehicle_resources`
- 来源：`eea-road-transport`, `ipcc-mobile-urea-2006`

##### 废物流

###### 承运方首次接管的合格废油（`oil_received_at_pickup`）

按源端证据将新接管的废油质量计入一次，与暂留或再交接的部分分开记录。如提货质量须依目的地记录重建，应披露依赖关系并保留独立的保管责任凭证。

- 选定流：首次由承运方接管的非氯化矿物基废润滑油
- 流属性/单位：质量 / kg
- 数量规则：新增净接管量 kg 除以同批次验收净质量 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：计算方法（`method_formula`）
- 来源：`ea-oily-waste`, `ea-consignment`, `orlen-industrial-waste`, `aughinish-aer`

#### 输出

##### 产品流

###### 已交付的收集服务（`completed_collection`）

服务交付按已接收的废油净质量计量。服务交换与物料转移应分别记录。

- 选定流：固定式制造设备废矿物润滑油有偿收集服务
- 流属性/单位：质量 / kg
- 数量规则：1 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：计算方法（`method_formula`）
- 来源：`unsd-cpc3-94212`, `ea-consignment`, `safety-kleen-sec`

##### 废物流

###### 首个有资质接收方接受的合格废油（`oil_accepted_at_receiver`）

在实际接收的核算批次中，对该物料废物流仅链接一次。区分接收节点与接收方后续活动。

- 选定流：首个接收方接受的非氯化矿物基废润滑油
- 流属性/单位：质量 / kg
- 数量规则：已接收净质量 kg 除以同批次验收净质量 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：计算方法（`method_formula`）
- 来源：`ea-consignment`, `aughinish-aer`, `aughinish-waste`

###### 仍符合声明油种的终局拒收废油（`oil_reject_terminal`）

适用于经计量、最终拒收并已转出保管责任的原油种废油。后来获合格接收的部分计入接收废物流。有证据表明其他已识别残余物越过边界时，使用独立的原子交换。

- 选定流：终局移交的拒收非氯化矿物基废润滑油
- 流属性/单位：质量 / kg
- 数量规则：终局拒收净质量 kg 除以同批次验收净质量 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：计算方法（`method_formula`）
- 来源：`ea-rejected`

##### 基本流

###### 车辆运行产生的化石二氧化碳（`tailpipe_fossil_co2`）

采用实测燃料来源化石二氧化碳，或以相容因子乘实际归属的燃烧量及有记录化石碳基准。燃料来源不同的碳份额、试剂碳及供应方已涵盖部分互不重叠。

- 选定流：排入空气的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：可归属排放量 kg 除以同批次验收净质量 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：计算方法（`method_formula`）
- 采集协议：`cp_vehicle_resources`
- 来源：`epa-mobile-ghg`

###### 车辆尾气氮氧化物（`tailpipe_nox`）

采用匹配实际车辆工况和物种覆盖且具有已核实二氧化氮当量质量基准的合计量。不得从合计量推定一氧化氮或二氧化氮分子质量，或同时计入同一覆盖的物种。

- 选定流：排入空气的尾气氮氧化物，以二氧化氮当量计
- 流属性/单位：质量 / kg
- 数量规则：可归属排放量 kg 除以同批次验收净质量 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：计算方法（`method_formula`）
- 采集协议：`cp_vehicle_resources`
- 来源：`eea-road-transport`

###### 车辆尾气细颗粒物（`tailpipe_pm25`）

采用有证据的尾气空气动力学组分及相容测量基准，包括适用的可过滤与可凝结覆盖。制动磨损、轮胎磨损及其他非尾气颗粒物分别处理。重叠粒径不得合计。

- 选定流：排入空气的空气动力学直径不超过 2.5 微米的尾气颗粒物
- 流属性/单位：质量 / kg
- 数量规则：可归属排放量 kg 除以同批次验收净质量 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：计算方法（`method_formula`）
- 采集协议：`cp_vehicle_resources`
- 来源：`eea-road-transport`

上述交换构成核心清单。对实际源项评估重大排放，其他独立物种须有证据才报告。适用时，按独立的交换记录辅助用水、能源、维护、排放及承运活动产生的残余物处理。仍由承运方保管的废油计入库存。已观测损失须有去向证据。使用前须按具体数据集核验尚未确定的原生流身份。

###### 废油收集车辆尾气排放的生物源二氧化碳（`tailpipe_biogenic_co2`）

仅用于有证据的生物源尾气部分。核实实际燃料混合比例及生物源碳基准。采用互不重叠的碳量，将化石源与生物源部分同一总二氧化碳量核对。 适用于实际归属的车辆发动机源项及工况，包括有独立证据且方法相容、未由服务方涵盖的提货动力。物料保管产生的释放另行处理。

- 选定流：收集车辆尾气排向空气的生物源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气生物源二氧化碳千克数除以同批次验收净千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_vehicle_resources`
- 来源：`epa-mobile-ghg`；`uk-naei-road-emissions-2024`

###### 废油收集车辆尾气排放的甲烷（`tailpipe_ch4`）

采用源项专项甲烷测量数据，或采用与实际发动机、燃料和工况匹配的活动量及因子。尾气与非燃烧释放分开。 适用于实际归属的车辆发动机源项及工况，包括有独立证据且方法相容、未由服务方涵盖的提货动力。物料保管产生的释放另行处理。

- 选定流：收集车辆尾气排向空气的甲烷
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气甲烷千克数除以同批次验收净千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_vehicle_resources`
- 来源：`epa-mobile-ghg`；`uk-naei-road-emissions-2024`

###### 废油收集车辆尾气排放的氧化亚氮（`tailpipe_n2o`）

使用相容的道路源项实测或明确覆盖实际车辆、燃料、尾气后处理及工况的因子。无关发动机过程或缺失的覆盖不能提供估算。 适用于实际归属的车辆发动机源项及工况，包括有独立证据且方法相容、未由服务方涵盖的提货动力。物料保管产生的释放另行处理。

- 选定流：收集车辆尾气排向空气的氧化亚氮
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气氧化亚氮千克数除以同批次验收净千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_vehicle_resources`
- 来源：`epa-mobile-ghg`；`uk-naei-road-emissions-2024`

###### 废油收集车辆尾气排放的一氧化碳（`tailpipe_co`）

采用涵盖实际发动机控制装置、冷态或暖态及负载的物种专项尾气证据。其他一氧化碳来源另计。 适用于实际归属的车辆发动机源项及工况，包括有独立证据且方法相容、未由服务方涵盖的提货动力。物料保管产生的释放另行处理。

- 选定流：收集车辆尾气排向空气的一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气一氧化碳千克数除以同批次验收净千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_vehicle_resources`
- 来源：`uk-naei-road-emissions-2024`；`epa-heavy-road-2026`

###### 废油收集车辆尾气排放的二氧化硫（`tailpipe_so2`）

采用匹配的气态二氧化硫实测，或使用实际油品硫含量、实际燃烧量及进入排放二氧化硫份额的相容方法。区分颗粒硫酸盐及其他硫去向。燃料硫限值或实测总硫本身不足以确定二氧化硫质量。 适用于实际归属的车辆发动机源项及工况，包括有独立证据且方法相容、未由服务方涵盖的提货动力。物料保管产生的释放另行处理。

- 选定流：收集车辆尾气排向空气的二氧化硫
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气二氧化硫千克数除以同批次验收净千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_vehicle_resources`
- 来源：`uk-naei-road-emissions-2024`；`epa-heavy-road-2026`；`epa-road-fuel-sulfur`

###### 收集道路车辆尾气排放的氨（`tailpipe_nh3`）

用于实际道路发动机和尾气控制使氨排出的实测或相匹配的经核实排放量，相关时包括有记录的选择性催化还原装置氨逃逸。单凭尿素溶液采购或用量不能确定氨排放量。废物或下游处理的氨不归为道路尾气。

- 选定流：收集车辆尾气排向空气的氨
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气氨千克数除以同批次验收净千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_vehicle_resources`
- 来源：`uk-naei-road-emissions-2024`；`epa-heavy-road-2026`

###### 柴油后处理试剂实际耗用产生的二氧化碳（`urea_reagent_co2`）

仅用于实际运行的尿素尾气后处理产生的试剂来源二氧化碳。记录该装置消耗的溶液质量和有凭据的尿素质量分数，或使用独立证实的试剂专项排放。与燃料碳燃烧及上游溶液制造分开。尾气合计实测值不得与其自身的估算试剂组分叠加。原生绑定需记录已核实的试剂碳来源；未知时保留未定流身份。

- 选定流：尿素尾气后处理排向空气的二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：归属的试剂来源二氧化碳千克数除以同批次验收净千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_vehicle_resources`
- 来源：`ipcc-mobile-urea-2006`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `one_service_no_recovery_credit` | 将匹配的专用车辆作业归入收集服务。把交接油作为实体废物，排除再精炼、废油销售、燃料替代和处置收益抵扣。查明合同中单列的收购对价或返利。针对合并定价，仅在收集服务费和可归属作业均有独立证据时才纳入。 | `unsd-cpc3-94212`, `slicker-accounts`, `safety-kleen-sec` |
| `subdivide_and_pool` | 归一化前按合格作业与无关作业细分测得的活动和燃料。将空驶及纠正性作业归入其服务的收集任务。无法区分任务份额时，在可核对的最小层级汇总同类任务。场站或车队共有开支处于研究范围时，按实际用途划分，或记录具有因果关系的活动分配依据并进行敏感性分析。若不能解决的划分会显著改变结果，则不得以单列的完整结果表述。 | `slicker-accounts`, `eea-road-transport`, `ea-consignment` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_scope_and_dispatch` | industrial_oil_collection | 服务范围及承运作业 | 采购、分类、派车和保管责任台账 | 订单和费用项、废油交易条款、任务编号、场址来源和设备类型、废物代码、承运与接收资质、车辆、托运及分批编号、事件与状态、时间戳、实际载货及空车作业、重试关联 | 将服务和分类证据逐一与派车任务匹配，以同期日志核对车辆作业，共享记录使用不含可识别信息的场址标识 | count, km, min | 每笔订单、每次尝试及每个保管责任事件 | 原派车窗口直至关联结案及车辆返程 | 合格制造场址、承运方及首个有资质接收方 | 分别去重任务及到访。保留取消和零接收作业，并将后续结案关联回原任务。 | 合同或发票费用项、资质及分类记录、派车与保管责任链 |
| `cp_receiver_mass` | industrial_oil_collection | 接收净质量和物料移交 | 经见证的称量记录和接收决定 | 任务及托运编号、车辆、批次及分批编号、时间戳、质量单位、总重与皮重或已验证净重、秤号、校准信息、见证记录、合格类别与分批、接收方处置决定和修订记录 | 将独立测得的秤票与接收决定和提货记录匹配，确认称量配对的可比性或单独核算已接收分批，核对重复与更正项。 | kg | 每次交接及更正或部分接收决定 | 同一核算批次，包括重试后的首个合格接收 | 承运方交接点和有资质接收节点 | 结案的核算批次中，仅将确认接收的唯一合格分批按收到时净质量累计一次。单独跟踪拒收和暂留。 | 已签署或核验的接收记录、经见证秤票、校准及称量配对证据 |
| `cp_exception_balance` | industrial_oil_collection | 物料平衡及异常 | 承运方质量及异常台账 | 源端质量及不确定性、期初和期末留存、分批编号、终局拒收或退回质量、更正、实测添加量、经记录的损失与去向、事件报告 | 有条件时匹配独立的提货和接收证据，按实际保管记录跟踪结案、移交及待处理分批，保留重建提货量的依据。 | kg, count | 每项异常和批次起止 | 同一派车批次直到异常结案 | 产废方、承运保管责任及最终接收方 | 新提货物料计入一次，并与已接收及单独的终局输出和有据库存变动核对。 | 源端称重或有据重建、事件及签署的拒收记录、独立保管责任核对 |
| `cp_vehicle_resources` | industrial_oil_collection | 可归属消耗及排放因子 | 车辆遥测、燃料及试剂账、核验后的实测或模型记录 | 车类及发动机、排放等级或型号年份、油品与掺混及真实硫含量、领用与未用退回、期初及期末库存与独立证实的损失去向、分工况实际燃烧、汇总载货及空驶距离和启动或怠速、归属的提货动力、试剂浓度及密度与实际消耗、库存及损失、实际控制、工况及物种因子或测量基础、供应方准确覆盖及未涵盖活动 | 按资源和发动机分别核对供应与实际消耗。匹配派车接收批次。归属前核实实际设备和提货动力工况、控制、测试覆盖期及相容测量或因子及已含供应方覆盖。 | L, km, min, kg | 每次作业及发放、库存起止及模型分层 | 同一派车批次及全部关联作业 | 承运车辆及车场 | 每 1 kg 参考流 | 仪表检定、车辆日志、库存核对、因子资料及覆盖情况 |


### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `cohort_accepted_mass` | completed_collection, oil_accepted_at_receiver | A 为同一已结案派车批次中合格接收分批经更正和去重后的净质量 kg 之和。纳入原服务下后续符合条件的结案。A 须为有限正数。若存在重要任务、相关负荷或其去向未解决，暂不提供归一化总量。 | 接收分批证据、配对净质量记录、派车和异常台账 | 核算批次接收净质量 kg | `ea-consignment`, `ea-rejected` |
| `custody_mass_balance` | 实体废物流及留存物料 | 对可归属的期初库存、新提货和有据添加量，与接收量、终局退回与拒收、记录的损失及期末库存进行平衡核对。内部重复流转不得计为新提货或终局移交。依据称量和核对不确定性解释差异，并注明依赖其他数据的重建。 | 提货和接收证据、异常与库存台账、事件记录 | 净质量平衡、不确定性和待解决差额 | `ea-consignment`, `ea-rejected`, `aughinish-waste` |
| `normalize_matched_inventory` | 所有纳入的交换 | 针对决定 A 的同一组任务及已结案异常作业，逐项汇总可归属数量并除以 A。同批次零接收作业仍纳入。实体接收废物流按 A 除以 A，另列一个参考服务产品流。使用总量之比，并披露任务组覆盖范围。 | 可归属消耗和活动、实体交换、直接排放记录及接收批次净质量 | 每参考流交换量 | `ea-consignment`, `eea-road-transport` |
| `collection_diesel_supply_and_burn` | 道路柴油及有证据的单独燃料 | 按已核实油品及源项池，将期初可用量加收货与转入与期末库存、未用退回及转出、实际燃烧和有据非燃烧损失核对。领用量只有在扣除未用的内部退回、排液、旁通或回流及其他非燃烧用途后才可作为实际燃烧量。直接建模的仅上游归属供应量等于实际燃烧量及有独立证据的非燃烧损失，损失仅计一次。将已核实的围护、废物转交或环境去向单列，未解释的库存差额不能证明燃烧或释放。实际品级不同则采用分别适用的供应交换与源项池，再合并相容单位。车载发动机提货动力采用原发动机记录与互不重叠的工况区间，不因假定独立泵而重复计入同一燃料或源项时段。包含式外购服务仅用于已核实的匹配部分。其他服务数量及结案返程等仍按原批次分别记录。 | 实际油品、燃料实测及工况、库存、未用退回、损失及去向、范围及权属归属 | 未归一化归属上游供应升数、实际燃烧或其他相关工况，以及单列燃料损失去向 | `eea-road-transport`, `epa-mobile-ghg`, `epa-heavy-road-2026`, `epa-nonroad-ci-exhaust-2021` |
| `urea_solution_carbon_dioxide` | 尿素尾气后处理直接二氧化碳 | 采用试剂专项实测排放，或使用经核实的后处理装置实际归属消耗的尿素溶液。对相容的实测溶液质量，按 IPCC 化学计量基准，将已消耗溶液千克数乘已核实尿素质量分数，再乘每千克纯尿素对应 44/60 千克二氧化碳。液体升数只按真实相容溶液密度换算。以库存、实际消耗、未用或退回试剂、溢出及有记录的未反应损失对账。排除有证据的未用或未反应量。不能仅凭柴油用量、车辆类别或发票推定尿素浓度或用量。实测或建模尾气二氧化碳合计已含试剂份额时，另算量不得加到同一合计。采用已证实的不重叠燃料及试剂碳分配，无法分开时保留缺口。上游溶液供应独立记录。 | 已核实的实际溶液质量或升数及密度、实际等级及尿素质量分数、有证据的运行后处理消耗或相容专项实测、源项与供应方覆盖 | 未归一化归属试剂二氧化碳千克数，与燃料碳及其他覆盖分开 | `ipcc-mobile-urea-2006`, `eea-road-transport` |
| `distinct_species_totals` | 直接排放 | 在载货、空驶、启动、怠速、提货动力与返程互不重叠的工况中汇总实际源项排放质量，或汇总相容活动量乘相应物种因子。匹配实际车辆或独立发动机类别、油品及控制、地方与源项时段。燃料型排放率使用真实燃烧量，其余按适用实际距离、启动次数、做功或工时。动力提货覆盖另行核实，通用怠速因子仅在证明与实际提货动力相容时采用。气态二氧化硫采用匹配实测，或对已实际燃烧燃料按已核实含硫量及相容的气态二氧化硫分配核算。区分颗粒硫酸盐并记录硫转化基准。氮氧化物重叠覆盖只保留合计或不重叠的物种表征之一。化石与生物源二氧化碳采用同一燃料碳基准，与有证据的试剂二氧化碳分开。供应方合计仅替代相容的已覆盖活动及物种，估算不得同实测或供应方质量重叠。实际保管物料释放、库存、接收去向及未量化物种分开留存。 | 排放实测或相符的因子与活动、实际燃料与发动机信息、数据集边界 | 归一化前的物种质量 kg 及缺失工况披露 | `eea-road-transport`, `epa-mobile-ghg` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_qualifying_job` | 服务边界和分类 | 证明来源、废物代码与油种合格，服务费与废油交易可区分，并具有承运合同范围和指定有资质接收方。通用废物代码或供应商介绍不足以证明具体任务结果。 | 匹配的订单或发票明细、产废及分类凭证、监管资质及保管责任链 |
| `dq_mass_and_custody` | 接收、暂留与拒收部分 | 分别报告接收决定和质量，披露称量分辨率与不确定性、重建的输入、物料平衡和异常结案。分开跟踪未匹配或被拒记录的数量和计量规模。 | 秤票、签署决定、异常和更正记录、清单核对 |
| `dq_duty_and_pollutants` | 运行投入和影响 | 披露作业、燃料、辅料、维护、资本品和排放覆盖范围。区分实测、分配、估计和缺失数量。评估重要未解决负荷及缺失数据对预期用途的影响，缺失数量不得当作零。 | 匹配批次与资源覆盖核对、原生流兼容性凭证、分配敏感性和因子适用性 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_service_purchase_and_gate` | 确认独立收集费、固定式制造设备来源处已有且合格的分类、首个有资质接收方，以及源端和接收方的不同保管责任事件。无法从合并结果中分离收购、贮存、其他油种、接收后运输或处理的，判定为不适用。 | `unsd-cpc3-94212`, `ea-oily-waste`, `ea-consignment`, `safety-kleen-sec` |
| `validate_closed_accepted_mass` | 已核对且结案的批次只纳入净质量有限且为正的唯一合格分批。核查单位、分批和车辆配置匹配、称量证据、接收决定、更正以及退回、拒收及重试作业是否完整纳入核算。参考量排除拒收、暂留、只有毛重或仅以估算得出的接收质量。使用前调查未平衡的实质性差额。 | `ea-consignment`, `ea-rejected` |
| `validate_coverage_and_linkage` | 核对全部派车任务和可归属燃料与接收质量批次的一致性。报告已执行的核查、缺口、单位不确定性、缺乏依据的影响及分配敏感性。分别保留服务及废物流链接，导出前核验原生流兼容性。数据不足以支持完整结论时应保留这一限制。 | `ea-consignment`, `eea-road-transport`, `epa-mobile-ghg` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 用作在首个有资质接收节点结束的可比工业采购收集服务的前景或二级数据输入 |
| allowed_use | 对有证据且与所记录来源、废油类别、采购服务及接收边界相符的收集作业进行归一化 |
| excluded_use | 单纯运输、采购价格对标、混合油种、许可或安全评估、回收产品、处理及处置 |
| required_metadata | 参考流限定信息、服务和权属条款、管辖区及资质、范围和活动、匹配的接收净质量及移交凭证、去向和结案、原生流身份和清单基准 |
| required_quality_disclosure | 数据覆盖和缺失工况、质量及因子不确定性、缺乏依据的排放及残余假设、分配敏感性与局限。公开来源未提供有代表性的服务费、燃料、排放或回收数值范围，本规则也未指定数值。 |
| update_trigger | 来源或分类准入、合同或保管责任边界、首个接收方、车辆或工况、称重核对方法或因子覆盖发生实质变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-94212 | official_guidance | [联合国统计司，《中心产品分类》第3.0版解释性说明，2025-06-30，第513页，2026-11-30查阅](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=513) | 工业危险废物收集范围及对医疗、生物和非工业场所收集的划分 |
| ea-oily-waste | official_guidance | [英格兰环境署，《车辆及油类废物分类》，油类及燃料表，2026-11-30查阅](https://www.gov.uk/guidance/vehicle-and-oily-wastes-how-to-classify) | 英格兰将非氯化矿物基发动机油、齿轮油及润滑油单列为危险废物 |
| ea-consignment | official_guidance | [英格兰环境署，《危险废物托运单填写指引》，E部分，2026-11-30查阅](https://www.gov.uk/guidance/hazardous-waste-consignment-note-supplementary-guidance) | 分代码记录所收质量、接收方独立记录及接收或拒收状态 |
| ea-rejected | official_guidance | [英格兰环境署，《危险废物拒收指引》，2026-11-30查阅](https://www.gov.uk/guidance/hazardous-waste-rejected-loads-supplementary-guidance) | 拒收证据和关联的后续去向凭证 |
| slicker-collection | extension_guidance | [Slicker Recycling，废油收集与回收服务，2026-11-30查阅](https://www.slickerrecycling.com/services/waste-oil-collection/) | 商业废油上门收集及独立的下游再精炼 |
| slicker-accounts | literature | [Slicker Recycling Limited，2023年度法定财务报表和战略报告，第1至3页，2026-11-30查阅](https://find-and-update.company-information.service.gov.uk/company/08652156/filing-history/MzQzNzU1MTQ2OWFkaXF6a2N4/document) | 专业收集业务已运营的证据，并显示废油销售与独立核价的原料采购 |
| safety-kleen-sec | literature | [Safety-Kleen HoldCo，向美国证券交易委员会提交的S-1/A表，2008年，管理层讨论及分析，2026-11-30查阅](https://www.sec.gov/Archives/edgar/data/1373516/000104746908007483/a2186272zs-1a.htm) | 包括工业工厂客户在内的历史废润滑油收集收费，与油品销售收入分别记录 |
| orlen-industrial-waste | handbook | [ORLEN Lietuva，《废物管理规则》，2023-11-10，附件2，PDF第24页，2026-11-30查阅](https://www.orlenlietuva.lt/EN/ForBusiness/DocumentsForContractors/Documents/Atlieku%20tvarkymo%20taisykles_EN.pdf#page=24) | 固定式炼厂设备处已分类废润滑油的工业来源一手证据 |
| aughinish-aer | literature | [Aughinish Alumina，《2018年度环境报告》，2019年3月，表22，第34页，2026-11-30查阅](https://leap.epa.ie/docs/e47f129a-ea97-4448-bdc0-ea3a6072543b.pdf#page=34) | 实际危险废润滑油清单，分列收集和回收承包商及年质量，未披露任务级接收记录或单列费用 |
| aughinish-waste | handbook | [Aughinish Alumina，提交给爱尔兰环境保护署的《废物管理手册》，第09版，2019年，第6.33节，2026-11-30查阅](https://leap.epa.ie/docs/af28f2f5-6218-4233-8fd4-8e52a12fbd19.pdf#page=56) | 工业采购方案要求竞争性采购外包废油外运服务、货运凭证和承包商称量，其适用废油和处置范围较广 |
| eea-road-transport | method_factor | [欧洲环境署，2023年EMEP/EEA大气污染物排放清单指南，道路交通章节及附录，2026-11-30查阅](https://www.eea.europa.eu/en/analysis/publications/emep-eea-guidebook-2023) | 道路车辆尾气因子的车型范围、物种与活动基准 |
| epa-mobile-ghg | method_factor | [美国环境保护署，2025年温室气体清单排放因子，表2和表4，2026-11-30查阅](https://www.epa.gov/system/files/documents/2025-01/ghg-emission-factors-hub-2025.pdf) | 按燃料和车辆活动的温室气体因子示例，适用性取决于地域、燃料牌号和工况 |
| uk-naei-road-emissions-2024 | official_guidance | [英国国家大气排放清单《2024 年清单道路交通排放因子》，过程方法](https://naei.energysecurity.gov.uk/sites/default/files/2026-04/2024_Road_Transport_Emission_Factor_Note.html) | 说明车类专项活动匹配、热态及冷启动尾气与磨损的区分，以及有条件的柴油催化与硫影响。全国车队加权因子不确定实际收集线路的排放率。 |
| epa-heavy-road-2026 | method_factor | [美国环保署《MOVES6 重型道路车辆尾气排放率》，表 1-1、第 2–5 节](https://www.epa.gov/system/files/documents/2026-09/420r26007.pdf) | 说明重型道路车辆发动机、控制和工况证据的适用区分。不默认将美国数据集或平均因子移用至英格兰线路。 |
| epa-road-fuel-sulfur | method_factor | [美国环保署《MOVES3 道路车辆燃料对尾气排放的影响》，第 9.7 节](https://www.epa.gov/sites/default/files/2020-11/documents/420r20016.pdf) | 说明气态二氧化硫核算的活动量基准及单独硫分配处理。使用前核实实际品级及道路工况。 |
| epa-road-nox-basis | official_guidance | [美国环保署《MOVES 中氮氧化物包含的污染物》](https://www.epa.gov/moves/what-pollutants-are-included-oxides-nitrogen-moves) | 说明氮氧化物合计覆盖与单列含氮组分的关系。核实所用模型的实际换算基准及覆盖。 |
| ipcc-mobile-urea-2006 | method_factor | [IPCC《2006 年指南》第 2 卷第 3 章第 3.2.1.1、3.3.1.1 节，式 3.2.2、3.3.4](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | 按记录的质量分数单独核算尿素添加剂实际使用产生的非燃烧二氧化碳。不移用添加剂耗用或配比的缺省值。 |
| epa-nonroad-ci-exhaust-2021 | method_factor | [美国环保署《MOVES3.0.2 非道路压燃式发动机尾气与曲轴箱排放因子》，第 2、4–6 节](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1013KWQ.TXT) | 支持核查独立非道路发动机、实际工况、控制及燃料硫含量；不自动适用于车载取力作业。 |
