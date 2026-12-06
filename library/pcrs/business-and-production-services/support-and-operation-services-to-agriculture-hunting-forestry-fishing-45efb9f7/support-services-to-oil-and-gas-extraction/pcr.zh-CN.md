---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-oil-and-gas-extraction
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 陆上停产常规油气井永久封井承包服务

## 1. 范围与适用性

本 PCR 用于一口具有唯一标识的陆上停产常规采油井或采气井的永久封井承包作业环境清单。委托方为运营方或主管机构，须提供井及其有据可查的初始状态。承包方提供封井服务。记录井的权属方、承担监管报送责任的一方、验收机构，以及各项物料交接的责任方。服务产出为通过验收的封井服务。既有井、土地及拆出物料须根据实际保管关系和去向分别追溯。

联合国统计司将封井弃井与多项其他油气开采支持活动列在同一子类中。本方法仅覆盖所述承包作业至主管机构有据可查地验收封井的范围。油气开采单元整体运营、地质或地球物理勘探咨询属于另行分类的服务。本画像排除新井建设、勘探干井封井、修井、暂时停用或临时弃井、单独提供的事故应急服务、注入井、海上井或非常规井，以及另行承包的后续地表修复与长期监测。

美国土地管理局的备忘录以非联邦井场进入联邦矿产的情形为例，说明后续报告获批后可将井状态变更为已封井弃井。适用时，美国联邦规则及该局复垦指南区分封井记录和土地修复最终验收。使用该井所在司法辖区的实际证据。如果唯一证据是合并作出的决定，只有当决定明确确认同一口井的永久封井已经验收且作业记录能够分离封井负荷时，才可采用。本 PCR 规定已完成作业的环境清单核算方法。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-oil-and-gas-extraction |
| classification_refs | 参见清单文件中的分类引用和正式分类映射。 |
| covered_products | 对具有唯一标识的陆上停产常规采油井或采气井开展永久封井承包作业，直至主管机构有据可查地验收封井 |
| excluded_products | 开采单元运营、地质或地球物理咨询、临时封井、新钻干井封井、海上井或非常规井、注入井、单独提供的后续治理、地表修复及长期监测 |
| representative_product | 委托工包所标识的同一口适用井的一项已验收永久封井服务 |
| production_route | 接收已授权工包并计入可归属的进场活动、现场封井及相关处置、记录核验和报送、主管机构验收及可归属的收尾 |
| market_state | 所标识井的永久封井已通过验收，任何单独的地表或封井后义务另行记录 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 对具有唯一标识的陆上停产常规采油井或采气井完成的永久封井承包服务 |
| How much | 一口井的一项经主管机构验收的永久封井事件 |
| How well | 主管机构明确确认同一口井的永久封井，可追溯至竣工报告以及适用的检查或验收记录。 |
| How long or cycle | 一个承包封井周期，从可归属的工包接收与进场至封井验收，相关返工与收尾纳入清单 |
| reference_flow_link | `accepted_plugging_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一口陆上停产常规油气井通过主管机构验收的永久封井服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 唯一监管井号或可审计的替代标识、场址及所属司法辖区和相关主管机构、陆上常规采油井或采气井及有凭据的停产初始状态、作业工包及运营方或委托方、日期及所覆盖阶段、竣工和主管机构验收文件、返工及截止时状态、单独的复垦或监测范围、物料及残余物的保管关系和去向、共用负荷及直接排放的数据覆盖范围 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| accepted_well_count | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 同一口井在一个永久封井周期内只计一次已验收封井。各单项封堵记录、现场往返、检查记录及返工均为同一事件的凭据。待验收或被拒的事件不产生已验收产出。 |
| fuel_and_water_volume | `diesel_fuel`、`supplied_freshwater` | 体积 | m3 | 使用归属于作业的净计量液体体积或可追溯的净交付量，并保留原单位。升转换为立方米时使用 1 L = 0.001 m3。其他换算应可追溯至记录单位和条件。分别记录采购燃料和消费燃料。 |
| net_material_mass | 固体和废井液 | 质量 | kg | 使用观测所得实际状态下的净质量并记录皮重。体积转质量须有同批物料同条件下可证明的密度。干水泥投入应与含水物料及接收状态下的废物分开核对。 |
| direct_release_basis | 基本流排放 | 质量 | kg | 浓度或瞬时流率本身不能证明作业期间的排放质量。使用实测质量，或有适用流率与持续时间依据的结果。采用任何估算因子时，须验证来源、活动量基准、单位及覆盖范围的适配性。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 一口具有唯一标识的既有陆上常规采油井或采气井，有停产凭据且列入承包方永久封井工包 |
| starting_condition_role | 井是接受服务的既有资产。其标识、状态及权属用于确认适用性和责任。必要时在更宽的产品系统中核算既有井建设与生产历史。 |
| product_classification_scope | 油气开采支持服务中，一口适用井经承包永久封井并由主管机构验收的部分 |
| recursive_input_rule | 对每一分包或外部供应活动，采用边界适配的分包清单或分别核算其构成交换。须匹配实际工包并避免进场、运输和处置等环节重叠。 |
| upstream_dataset_requirement | 将燃料牌号与市场、材料牌号、供水方式、实际运输方式及处理去向与有代表性的数据集匹配。记录所关联数据集是否已包括交付、燃料使用、燃烧或处理。 |
| disclosure | 声明司法辖区、验收节点凭据、所纳入的工包、资源供给方、分配及数据覆盖情况、中间库存、接收边界，以及单独的修复及封井后监测范围。既有作业装备和车辆的制造不纳入作业服务清单。披露所关联的设备数据集及其资本品覆盖范围。 |

### 边界规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| define_work_package | well_plugging | 先核定适用的井和获授权作业范围，再归集活动。纳入可归属的工包准备、进退场、施作、作业区即时清理、验收所需核验和重复现场作业，包括由其他方提供的资源。全部记录须关联至同一口井及同一服务周期。 | `unsd-cpc-3-0-explanatory-notes-2025`, `blm-pim-2018-014`, `us-cfr-3171-25-2025` |
| recognize_service_gate | accepted_plugging_service | 关联已竣工作业报告、主管机构决定或经认可的正式状态及其日期和井标识。仅有申请告知、报送签收、承包方竣工单或付款时，产出仍待验收。合并决定须明确指明封井已获验收及生效日期。 | `blm-pim-2018-014`, `us-cfr-3171-25-2025` |
| separate_surface_work | well_plugging | 纳入封井即时清理及相关残余物处置。最终地形整治、植被恢复、历史污染治理及长期监测单独核算。共用表计、运输或发票不足以合并这些活动。重要负荷无法分离时，标记为不满足本画像的完整性要求。 | `us-cfr-3171-25-2025`, `blm-oil-gas-site-reclamation` |
| track_actual_disposition | well_plugging | 追踪拆出物从标识来源到返还保管、库存、再利用、回收、处理或处置。记录第一接收方，并在已知时核验后续归宿。用适用分类及接收凭据判定废物状态。对后续清运按本工包存量核销记录且仅计一次。 | `epa-oil-gas-production-wastes-2019`, `blm-oil-gas-site-reclamation` |
| separate_release_windows | well_plugging | 作业前的井测量和独立的后续监测保留在单列的背景记录内。在服务窗口内，仅纳入归属源项及持续时间有证据的井源排放，包括验收前任何与作业有关的核验。分别记录边界内的测量投入和实际测得的残余甲烷。不得产生避免排放项或将作业期间观测外推至井的未来寿命。 | `netl-conventional-well-methane-2024`, `blm-oil-gas-site-reclamation` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| well_plugging | 永久封井承包作业、核验及收尾 | required | 标识明确的适用陆上停产常规生产井、作业委托及主管机构对永久封井的验收 | 在同一服务过程内分别标记进退场、井场作业、核验、残余物处置与收尾活动 | `accepted_plugging_service` |

清单卡片列出实际作业中可能出现的各单独交换。按独立交换补充其他实际物料、能源载体、运输服务、排放物种或废物流。记录纳入的运营方及承包方资源，以及各次转移的地点、期间和权属。供给、转移和排放台账应独立记录，即使相关交换标识尚未核实。

### 过程：永久封井承包作业、核验及收尾（`well_plugging`）

#### 输入

##### 产品流

###### 柴油（`diesel_fuel`）

分别记录归属到货供应、实际燃烧量及有证据的未燃烧损失，以设备计量或工包油罐核对。分开现场设备、实际行程和分包运输覆盖。

- 选定流：柴油
- 流属性/单位：体积 / m3
- 数量规则：工包归属柴油实际燃烧量及独立证实归属的未燃烧损失体积（m3）除以 N。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-ghg-emission-factors-2025`

###### 干态油井水泥（`dry_well_cement`）

按实际供应的干料牌号和批次记录。保留票据并记录未用库存或退料。按实际供料基准登记交付材料的其他组分，避免重复计入。

- 选定流：干态油井水泥
- 流属性/单位：质量 / kg
- 数量规则：实际耗用干态油井水泥的净质量，含使用后形成作业残余物的部分，单位为千克。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`us-cfr-3171-25-2025`

###### 外供淡水（`supplied_freshwater`）

外供淡水确有交付时使用此产品流，记录供方和供应途径。若使用直接取水或其他水源，应另列交换。

- 选定流：外供淡水
- 流属性/单位：体积 / m3
- 数量规则：按计量或交付量对账确定归属用水体积，扣除未经使用而退回的水，单位为 m3。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`us-cfr-3171-25-2025`

###### 独立供应的水基井液（`supplied_water_based_well_fluid`）

仅用于独立采购且实际用于纳入封井工包的水基井液产品。记录供应状态及配方用于原生链接。排除井内原有液体、未投入库存、已由组分投入覆盖的场内配用水及供应服务已涵盖的井液。

- 选定流：独立供应的水基井液
- 流属性/单位：质量 / kg
- 数量规则：归属供应产品净 kg 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_materials`
- 来源：`epa-well-plugging-materials`

###### 工包即时清理用聚丙烯吸附材料（`job_polypropylene_sorbent`）

仅用于有记录并实际发放至纳入封井即时清理的聚丙烯吸附材料。排除未用退回、无关历史污染及清理承包方清单已涵盖的物料。

- 选定流：工包即时清理用聚丙烯吸附材料
- 流属性/单位：质量 / kg
- 数量规则：归属供应吸附材料干 kg 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_materials`
- 来源：`epa-job-sorbent-identity`

#### 输出

##### 产品流

###### 一口陆上停产常规油气井通过主管机构验收的永久封井服务（`accepted_plugging_service`）

根据主管机构针对同一口适用井作出的有记录决定，确认该项封井服务已完成。

- 选定流：一口陆上停产常规油气井通过主管机构验收的永久封井服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`unsd-cpc-3-0-explanatory-notes-2025`, `blm-pim-2018-014`, `us-cfr-3171-25-2025`

##### 废物流

###### 弃置钢制井管（`removed_waste_steel_tubing`）

仅纳入作为废物转移的井管。返还客户并保有可用状态的井管应登记在保管台账。记录实际接收方及归宿。

- 选定流：弃置钢制井管
- 流属性/单位：质量 / kg
- 数量规则：以相互匹配的出运与接收凭据核实弃置井管的实测净质量，单位为千克。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-oil-gas-production-wastes-2019`

###### 废水基井液（`spent_water_based_well_fluid`）

仅用于实际清出且作为废物处理的特定水基井液。其他类别的井液或分离的固体应单列。区分处理与暂存。

- 选定流：废水基井液
- 流属性/单位：质量 / kg
- 数量规则：按转移状态记录净质量，以实测取得，或由所声明条件下同批次的密度和计量体积换算。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-oil-gas-production-wastes-2019`

###### 弃置的固化油井水泥（`discarded_set_cement`）

仅用于作业中单独观测到的弃置固化水泥。区分留井材料以及另外清出的井屑或浆液。

- 选定流：弃置的固化油井水泥
- 流属性/单位：质量 / kg
- 数量规则：按称重批次及有凭据的接收去向记录实际处置状态下的实测净质量，单位为千克。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`us-cfr-3171-25-2025`, `epa-oil-gas-production-wastes-2019`

###### 移交废物接收方的废聚丙烯吸附材料（`job_spent_polypropylene_sorbent`）

纳入实测单独称量且有废物分类与接收证据的废吸附材料。记录移交实测状态及含液。相同捕集液体不得在独立井液移交或环境排放中重计。

- 选定流：移交废物接收方的废聚丙烯吸附材料
- 流属性/单位：质量 / kg
- 数量规则：归属移交状态废吸附材料净 kg 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_custody_and_waste`
- 来源：`epa-job-sorbent-identity`；`epa-well-plugging-materials`

##### 基本流

###### 柴油燃烧排入空气的化石二氧化碳（`fossil_co2_to_air`）

有证据时记录边界内柴油燃烧排入空气的化石二氧化碳。核查所链接的运输或设备数据集是否已包含同一次燃烧。

- 选定流：柴油燃烧排入空气的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：使用实测化石 CO₂ 质量，或以有凭据的燃料用量乘以适用性经核实的化石 CO₂ 因子，确保单位和设备范围一致。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-ghg-emission-factors-2025`

###### 服务期间井源甲烷空气排放（`well_methane_to_air`）

仅用于在服务窗口内观测到且可归属于所标识井的甲烷。作业前及后续读数作为背景记录。分别保留检出、未检出和缺测情况。

- 选定流：服务期间井源甲烷空气排放
- 流属性/单位：质量 / kg
- 数量规则：采用实测甲烷质量，或对有依据的排放速率在证据覆盖时段内积分。明确观测未覆盖时段及检出限。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`netl-conventional-well-methane-2024`

###### 有记录的混配燃料燃烧排放的生物源二氧化碳（`diesel_biogenic_co2_to_air`）

仅用于纳入作业实际燃烧燃料中经核实的生物源碳，采用来源可辨实测或适用组分因子。合计实测、化石来源及单列分项保持互斥。来源未知保留未解决。

- 选定流：有记录的混配燃料燃烧排放的生物源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：归属直接生物源 CO2 kg 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_air`
- 来源：`epa-well-job-mobile-ghg`；`epa-ghg-emission-factors-2025`

###### 纳入设备燃烧排放的甲烷（`equipment_combustion_methane_to_air`）

采用记录的匹配燃料、设备、控制和工况的实测或因子。记录已核实的碳来源覆盖。发动机甲烷与未燃烧井源甲烷分开，不仅凭燃料体积混配比例分配甲烷来源。

- 选定流：纳入设备燃烧排放的甲烷
- 流属性/单位：质量 / kg
- 数量规则：归属燃烧 CH4 kg 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_air`
- 来源：`epa-ghg-emission-factors-2025`；`epa-well-job-mobile-ghg`

###### 纳入设备燃烧排放的氧化亚氮（`equipment_combustion_n2o_to_air`）

按记录的道路、非道路或固定发动机实际活动量、控制、机型年代和燃料匹配经核实相容的 N2O 因子或尾气实测质量。证据区分启动、负载运行与怠速时保留实际覆盖。

- 选定流：纳入设备燃烧排放的氧化亚氮
- 流属性/单位：质量 / kg
- 数量规则：归属燃烧 N2O kg 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_air`
- 来源：`epa-ghg-emission-factors-2025`；`epa-well-job-mobile-ghg`

###### 纳入设备尾气排放的一氧化碳（`equipment_exhaust_co_to_air`）

使用有记录的负载及控制与适用匹配的源项 CO 实测或因子。无关燃烧源分开。

- 选定流：纳入设备尾气排放的一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：归属纳入设备尾气排放的一氧化碳 kg 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_air`
- 来源：`epa-well-job-stationary-diesel`；`epa-well-job-road-exhaust`

###### 纳入设备尾气排放的以二氧化氮计的氮氧化物（`equipment_exhaust_nox_to_air`）

仅采用有记录的以 NO2 计的合计量和相容的原生覆盖。同一覆盖的单列组分与合计量保持互斥。

- 选定流：纳入设备尾气排放的以二氧化氮计的氮氧化物
- 流属性/单位：质量 / kg
- 数量规则：归属纳入设备尾气排放的以二氧化氮计的氮氧化物 kg 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_air`
- 来源：`epa-well-job-stationary-diesel`；`epa-well-job-road-exhaust`

###### 纳入设备尾气排放的 PM2.5（`equipment_exhaust_pm25_to_air`）

采用相容的尾气空气动力学 PM2.5，记录实际控制、可过滤或可凝结覆盖。分开交通磨损、再悬浮粉尘及重叠粒级。

- 选定流：纳入设备尾气排放的 PM2.5
- 流属性/单位：质量 / kg
- 数量规则：归属纳入设备尾气排放的 PM2.5 kg 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_air`
- 来源：`epa-well-job-stationary-diesel`；`epa-well-job-road-exhaust`

###### 纳入设备尾气排放的二氧化硫（`equipment_exhaust_so2_to_air`）

采用匹配的气态 SO2 实测，或实际燃烧燃油、经核实含硫量和相容的气态转换或控制基准。分开颗粒硫酸盐，不由燃油限值推定硫含量。

- 选定流：纳入设备尾气排放的二氧化硫
- 流属性/单位：质量 / kg
- 数量规则：归属气态燃烧 SO2 kg 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_air`
- 来源：`epa-well-job-stationary-diesel`；`epa-well-job-fuel-sulfur`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| direct_job_assignment | well_plugging | 优先按井和活动细分。用该井的记录直接归集专用设备、燃料、交付、物料、残余物处置及工包收尾，包括边界内运营方实际供给或分包投入的资源。 | `blm-pim-2018-014`, `us-cfr-3171-25-2025` |
| measured_common_pool | 共用进退场或设备 | 直接归集后，方可分配有据可查的共用负荷。共用物料运输可根据分段行程与载重距离归因，共用燃料可根据设备实测负荷及对应作业时段归因。保留完整共用总量、各受益对象的分摊量、排除量、未能分摊的量及不确定性。不得按井数、付款金额或封堵数量平分整批总量。重要负荷无法分离时标记为不完整。 | `epa-ghg-emission-factors-2025` |
| retries_and_open_work | accepted_plugging_service | 同一口井所有可归属的失败尝试、核查、等待负荷、再次进退场及返工均留在原封井周期。未关闭的工包及其清单一并跨期结转。取消且未验收的工包应另行追踪，负荷不得转给另一口井。经返工验收的封井只计一次。 | `blm-pim-2018-014`, `us-cfr-3171-25-2025` |
| retained_asset_and_fates | well_plugging | 将边界内清单归给封井服务。记录井及返还或再利用资产的保管关系，另行追踪废物归宿。不得按回收钢材价值分配，也不得计入回收或甲烷避免排放抵扣。记录本画像外任何独立提供的共同功能，并披露其负荷分离方式。 | `unsd-cpc-3-0-explanatory-notes-2025`, `epa-oil-gas-production-wastes-2019`, `netl-conventional-well-methane-2024` |

## 8. 前景数据采集、计算与质量规则

在本地流标识获得核实之前，使用下列台账记录场址证据。交换尚待构建时，仍须保留基础数量、原始单位和凭据引用。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_closure | well_plugging | 井的适用性与竣工验收 | 工单、竣工报告、机构决定及异常台账 | 井标识、场址、司法辖区、井类型、初始状态、运营方、委托方、承包方、工单、报告号、竣工日期、主管机构、验收号、生效日期、决定范围、尝试编号、状态、相关工单 | 交叉核对工包、竣工报告与主管机构经核实的决定或正式状态。记录单独的复垦或监测工包，审计历次返工的关联关系。 | Item(s) | 每次工包授权、验收决定、状态变化和返工 | 工包接收到获验收及可归属收尾，包括跨期衔接 | 各台账标识一致的同一口适用井和同一工包 | 每参考流 | 原始凭据副本或经核实的文件号、相符的井标识与决定日期以及历次尝试对账 |
| cp_fuel_and_haul | well_plugging | 设备燃料耗用和工包行程及运输 | 计量、库存及运输台账 | 井标识、设备编号、任务、班次、表计编号、起止读数、倍率、燃料牌号及掺混、体积单位、罐存、交付、未用退回或转拨、实际燃烧证据、未燃烧损失及去向、趟次、距离、载重、共用负荷、分配驱动量 | 计量实际燃烧量，或用未使用退回、转拨、已证实未燃烧损失和独立发动机活动核对油罐收支。用供应量作为燃烧量之前记录计量表涵盖内容。将行程和分包活动与工包匹配，避免重复计油。记录未覆盖部分。 | 按实际记录使用 m3、km、kg | 每个计量时段、燃料移动及适用趟次 | 进场至退场，包括核验及返工 | 实际归属该工包的设备、分段行程及接收路线 | 每参考流 | 设备校验、表计读数、燃料和运输票据、作业记录及共用负荷对账 |
| cp_materials | well_plugging | 封井现场作业投入 | 交付、领用、库存和使用台账 | 井标识、任务、供应商、供给方、产品牌号、水源、批次、供货状态、交付量、期初库存、未用退还量、期末库存、计量单位、密度、计量凭据 | 对每种物料核对供应票据、称重或表计观测、实际使用、剩余库存和转移。分别记录独立供给的各组分。 | 按物料记录 kg 或 m3 | 每批交付、边界内使用、库存转移、退料及收尾 | 工包准备至可归属作业、返工及收尾 | 实际工包仓储与使用点，以及负责相关物料的承包方或运营方 | 每参考流 | 批次及供应方记录、可核验表计或称重记录、库存对账 |
| cp_custody_and_waste | well_plugging | 拆出物、废物与接收归宿 | 库存、发运及接收台账 | 井标识、物流标识、来源活动、状态、计量单位、毛重、皮重、净重、期初库存、期末库存、保管方、发运号、接收方、接收票据、归宿、后续证据 | 按计量时的物料状态记录产生量，交叉核对发运、接收凭据、库存及后续处理证据。说明首次移交，明确后续处理未知的情况。区分原权属方保留物品与弃置物。 | kg，或记录 m3 并采用有依据的密度换算 | 每次产生登记、转移、库存变动及接收 | 工包内产生至可追溯的工包残余库存清运 | 所标识井、暂存点及实际接收或处理地点 | 每参考流 | 匹配的称重票据或液体计量记录、签署的移交文件、接收记录及库存对账 |
| cp_air | well_plugging | 直接排放与测量覆盖范围 | 可分辨来源的排放及凭据台账 | 井标识、活动编号、源项编号、物质、受体环境介质、时段、观测时间、仪器、校准、方法、检出限、流率单位、质量、时长依据、发动机或井源类别、设备年代、牌号和掺混碳来源、控制及负荷、实际燃烧及相容活动量和燃料记录、因子来源和原生报告基准、不确定性、数据状态 | 分别记录实测排放和有证据的计算输入。登记直接燃烧排放前核查燃料、运输和设备数据集边界。仅在观测源项及有据可查的时间覆盖可归属本工包时使用井源甲烷数据。 | 按物质用 kg，并保留观测流率单位与时长 | 每个监测时段、重大事件和因子计算 | 所声明的服务窗口，分别识别作业前、作业中、边界内验收核验及后续记录 | 所标识井、作业设备及有记录的受体环境介质 | 每参考流 | 观测记录、校准、源项及时段归属、兼容因子来源、燃料覆盖情况及不确定性 |
| cp_noncombustion_fate | well_plugging | 实际非燃烧液体及材料损失 | 工包事故、库存、采样及接收记录 | 井标识、作业时段、源活动、有记录的井液配方及原始状态、经核实源项及到达介质、实测量及组分基准、收集或留存量、接收方及日期、过程与排放覆盖 | 交叉核对独立观察、实际接收凭证和存量转移。分开新增供应井液与井内移出的原有内容物，按记录路径保留边界内非燃烧泄漏及残余物。 | kg 或有依据单位及成文换算 | 各可归属事件及有记录清运 | 纳入的同井作业及匹配即时清理，历史污染及独立后续监测分开 | 可识别纳入井及实际环境介质或废物接收方 | 每参考流 | 核实收集与实际排放物流互斥，缺乏匹配数量、介质或相关物料证据时保留未解决。 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| recognize_one_closure | accepted_plugging_service | 核对委托工包、竣工报告及主管机构决定，确认同一井标识及同一封井周期。有凭据的一项已验收封井采用 N = 1。未关闭、被拒或取消时，N = 0，且不产出归一化数据集。每次重做仍归同一封井标识。 | cp_closure | 已验收数量 N 及对应工包或活动窗口 | `blm-pim-2018-014`, `us-cfr-3171-25-2025` |
| reconcile_material_and_fuel | 已计量投入和实际燃烧 | 计量量为时段末读数减初读数再乘经核实倍率，仅据记录修正复位。逐牌号对账期初及收货与期末、未使用退回或转拨、实际燃烧及另有证据未燃烧损失。脱离发动机的库存、旁通及未燃烧排液不计燃烧。上游供给可归属燃烧及独立证实可归属的未燃烧损失仅一次计入，另记实际去向，排除无关数量并保留未知存量差异。先细分各动因及源项再分配共用负荷，核对实测、归属及剩余份额。 | cp_fuel_and_haul、cp_materials 及 cp_noncombustion_fate | 按记录单位的可归属供应及燃烧和物料原始量 | `epa-ghg-emission-factors-2025`, `epa-well-job-mobile-ghg` |
| reconcile_waste_fates | 废物及保管台账 | 按各物流及其计量基准核对期初存量与产生量之和，等于发运量、获准现场处置量和期末存量之和。称重净质量为毛重减皮重。延迟收到的接收凭据应回溯至原工包，报告待核实的质量、身份或归宿。原井拆出物、含水量变化和新增组分决定了不能用干水泥投入替代总废物量。 | cp_materials, cp_custody_and_waste | 以实测基准记录的各物流经核实数量及去向 | `epa-oil-gas-production-wastes-2019` |
| quantify_job_material_fates | 分开供应的井液、实耗清理吸附材料及有记录非燃烧释放或交接 | 按实测基准结清各实际库存，仅将独立交货且用于本工包的新增供应计入投入。预混井液产品和独立采购组分避免重复。分别记录井内拆出原有物质及单独称量残余物。独立记录实耗干基吸附材料及实际移交湿重。工包特定环境损失仅在源项估算或实测独立支持且已识别物质及核实到达的介质时计量。留存、捕集液和已签收移交与环境损失分开。单凭存量差值、吸附容量、可见污迹或废物联单不能确定直接排放。 | cp_materials、cp_custody_and_waste、cp_noncombustion_fate、实际质量测量、组分及接收证据 | 归一化前归属的相容供应、废物及实际独立排放原始质量 | `epa-well-plugging-materials`, `epa-job-sorbent-identity` |
| quantify_direct_air | fossil_co2_to_air, well_methane_to_air, diesel_biogenic_co2_to_air, equipment_combustion_methane_to_air, equipment_combustion_n2o_to_air, equipment_exhaust_co_to_air, equipment_exhaust_nox_to_air, equipment_exhaust_pm25_to_air, equipment_exhaust_so2_to_air | 按物种汇总相容且互不重叠的排放质量，或对有据可核的同一源项服务时段内流率积分。井源甲烷独立记录，仅纳入可归属工包并经实测或可辩护积分的至验收核验时段。服务外前后比较不计入分子。燃烧采用尾气实测或匹配物种因子乘实际燃烧量、燃料净能量、做功量或源项专项作业活动，保留原始单位。按实际安装或设备用途区分道路、非道路与固定类别，匹配燃料、年代、负荷、控制及启动、怠速或行驶覆盖。二氧化碳采用经核实的碳来源，甲烷来源已知时据实保留。匹配的外购运输或完整设备运营已覆盖的交换排除。记录未覆盖工况、检出限、互斥范围及未解决覆盖。 | cp_air、cp_fuel_and_haul 及真实工包或源项边界 | 按源项归一化前的归属空气排放物种原始 kg | `netl-conventional-well-methane-2024`, `epa-ghg-emission-factors-2025`, `epa-well-job-mobile-ghg`, `epa-well-job-stationary-diesel` |
| normalize_service | 实测工包清单 | 对已验收井，各可归属交换总量只除以 N 一次，分子和分母对应同一口井及同一服务周期。纳入该周期相关的返工及有凭据的收尾。保留归一化前的实测总量和归集过程。 | cp_closure, cp_fuel_and_haul, cp_materials, cp_custody_and_waste, cp_air | 每项经主管机构验收的封井服务的工包特定交换量 | `blm-pim-2018-014`, `us-cfr-3171-25-2025` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| accepted_gate_evidence | accepted_plugging_service | 核实作出验收决定的机构和日期、决定范围及与同一口适用井和已完成工包的关联。缺少主管机构凭据时记录为待验收。 | 匹配的井及工包标识、竣工报告和验收决定或经确认的正式状态 |
| complete_attribution | well_plugging | 声明窗口的观测覆盖、核实单位、计量准确度、工包归属、排除负荷及不确定性。按实测总量核对共用负荷，识别重要未分配量。 | 计量和运输台账、分配底稿、工包活动明细及核验记录 |
| traceable_fate | 所有重要交换 | 要求实际交换物料、数量基准、供应方或接收方、角色和归宿有记录。区分经证实不存在的交换和数量或归宿未知或待确认的情况。区分环境直接排放和受管理转移。 | 清单台账、计量及移交记录、库存对账及接收凭据 |
| distinguish_emissions_evidence | 基本流排放 | 报告观测覆盖时段、检出限和任何向更宽模型的转用方式，转用不得超出证据覆盖时段。公开资料提供文件及计量背景，但不能提供有代表性的逐井基准或通用甲烷因子。 | 场址源项记录、合格的计量凭据、单位核查及任何源项特定因子的文件 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| check_contract_scope | well_plugging | 核验井的适用性、停产初始状态、承包方工包、作业范围及单独义务。标记重要负荷不能分离的捆绑修复或监测工包。 | `unsd-cpc-3-0-explanatory-notes-2025`, `blm-oil-gas-site-reclamation` |
| check_service_quantity | accepted_plugging_service | 要求唯一井标识、一项已验收服务事件及可独立追溯的主管机构凭据。未验收作业、返工尝试、往返和封堵数量均不产生已验收计数。 | `blm-pim-2018-014`, `us-cfr-3171-25-2025` |
| check_matching_coverage | 所有重要清单行 | 将分子和分母对齐至同一工包、对象和时间窗口。复核单位换算、净量、投入供给及计量覆盖。记录未覆盖时段、未核实的标识、直接排放缺口及未分配的重要负荷。 | `epa-ghg-emission-factors-2025`, `us-cfr-3171-25-2025` |
| check_atomic_fates_and_air | 废物流和基本流 | 核查各物料和物种标识及有证据且不重叠的处置与排放覆盖范围。要求首个接收方、实际归宿或已声明缺口的证据。禁止将报送签收、未检出或未知排放转为零排放或避免负荷。 | `epa-oil-gas-production-wastes-2019`, `netl-conventional-well-methane-2024` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | `secondary_dataset` |
| downstream_use | 在完成所需审查和证据核验后，可将此场址特定作业服务清单用于适配的生命周期末端或封井研究。 |
| allowed_use | 关联边界及井况有据可查且具可比性的一项已验收永久封井服务。适用时，在更宽研究中明确关联另行覆盖的复垦及监测。 |
| excluded_use | 通用区域封井平均值、开采生产清单、监管结论、工程设计、完整井场修复或甲烷减排抵扣 |
| required_metadata | 参考服务计数及井和工包限定信息、主管机构验收、地域、期间、已覆盖作业、供给及处理数据集边界、分配及数据质量 |
| required_quality_disclosure | 披露数据缺口、数量或归宿的不确定性、直接空气排放覆盖及检出限、实际作业路径，以及任何未经核实的本地流与属性关联。适用性依据该井的权威凭据。 |
| update_trigger | 作业变更、决定被替代、取得残余物延迟处置凭据、计量修正，或适用场址及供应或处理条件发生重大变化时更新。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-0-explanatory-notes-2025 | official_guidance | [联合国统计司《产品总分类》第 3.0 版解释性说明，2025 年 6 月 30 日，第 465 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=465) | 封井弃井属于该子类，并与开采单元整体运营及地质或地球物理勘探咨询区分 |
| blm-pim-2018-014 | official_guidance | [美国土地管理局 PIM 2018-014《从非联邦井场定向钻入联邦矿产》，检查与执法部分](https://www.blm.gov/policy/pim-2018-014) | 特定权属情形下，后续弃井报告获批并变更井状态的实例，区分地表恢复责任 |
| us-cfr-3171-25-2025 | official_guidance | [美国《联邦法规汇编》第 43 篇第 3171.25 条第 (a) 至 (b) 款，弃井，2025 年版，第 508–509 页](https://www.govinfo.gov/content/pkg/CFR-2025-title43-vol2/pdf/CFR-2025-title43-vol2-part3170.pdf) | 相关美国联邦管辖情形下，事前批准、封井竣工报告及最终地表复垦验收分别记录 |
| blm-oil-gas-site-reclamation | official_guidance | [美国土地管理局《油气井场复垦》，作业后及长期阶段](https://www.blm.gov/programs/energy-and-minerals/oil-and-gas/reclamation) | 区分封井、场址最终验收、恢复作业和长期监测 |
| epa-oil-gas-production-wastes-2019 | official_guidance | [美国环境保护署《油气勘探与生产废物管理》及 2019 年审查报告](https://www.epa.gov/hw/management-oil-and-gas-exploration-and-production-waste) | 可追溯的废物标识、组分差异及去向凭据，仍须采用适用本地分类和接收数据 |
| netl-conventional-well-methane-2024 | official_guidance | [美国能源部国家能源技术实验室《边际常规井甲烷测量指南》，1.0 版，2024 年 4 月 17 日](https://netl.doe.gov/sites/default/files/2024-06/DOE-NETL%20Methane%20Measurement%20Guidelines%20for%20Marginal%20Conventional%20Wells%20April%202024.pdf) | 封井前后具有明确时段的场址特定甲烷观测证据背景 |
| epa-ghg-emission-factors-2025 | official_guidance | [美国环境保护署《温室气体清单排放因子》，2025 年 1 月 15 日，燃烧及运输表](https://www.epa.gov/system/files/documents/2025-01/ghg-emission-factors-hub-2025.pdf) | 核查适用的燃烧因子或运输清单时使用的燃料活动单位及边界区别，不采纳逐井缺省因子 |
| epa-well-plugging-materials | official_guidance | [美国环保署《勘探、开发及生产废物管理》，2019 年，第 2 章，封井与弃置](https://www.epa.gov/sites/default/files/2019-04/documents/management_of_exploration_development_and_production_wastes_4-23-19.pdf#page=30) | 记载可能出现独立井液及残余物流的情况。仅采用实际工包的采购及组成证据。 |
| epa-job-sorbent-identity | official_guidance | [美国环保署《NCP 产品及吸附材料清单指南》，2024 年，第 5.1 节](https://www.epa.gov/system/files/documents/2024-06/ncpsubpartj_listing_guidance-_6-11-2024_partial508.pdf#page=31) | 识别聚丙烯为独立吸附材料。核实实际工包即时清理、污染及接收方，不推定材料使用要求或废物身份。 |
| epa-well-job-mobile-ghg | official_guidance | [美国环保署《移动燃烧源直接排放》，生物燃料及第 2–4 节](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | 区分道路及非道路源项温室气体因子、实际燃烧与购油，以及有证据掺混燃料的分碳来源报告。 |
| epa-well-job-stationary-diesel | method_factor | [美国环保署 AP-42，第 3.3 节工业汽油和柴油发动机及第 3.4 节大型固定柴油发动机，技术源项类别](https://www.epa.gov/air-emissions-factors-and-quantification/ap-42-fifth-edition-volume-i-chapter-3-stationary-0) | 针对实际发动机、燃料及负荷证据提供固定源专项类别。仅凭标题或发动机标签不能确认相容因子。 |
| epa-well-job-road-exhaust | method_factor | [美国环保署《MOVES6 重型道路车辆尾气排放率》，表 1-1 及第 2–5 节](https://www.epa.gov/system/files/documents/2026-09/420r26007.pdf) | 区分部分重型道路车辆的车型年、控制和运行类别。仅匹配实际类别及工况，不类推至井场非道路发动机。 |
| epa-well-job-fuel-sulfur | method_factor | [美国环保署《MOVES3 道路车辆燃料对尾气排放的影响》，第 9.4 及 9.7 节](https://www.epa.gov/sites/default/files/2020-11/documents/420r20016.pdf) | 识别不同的气态硫与颗粒硫酸盐。核实对实际燃料及源项的适用性，或采用单独实测。 |
