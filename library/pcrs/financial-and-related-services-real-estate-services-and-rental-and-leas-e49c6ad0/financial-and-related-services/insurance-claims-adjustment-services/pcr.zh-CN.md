---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.insurance-claims-adjustment-services
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 住宅建筑洪水损失的外部独立初次查勘理算

## 1. 范围与适用性

本 PCR 适用于美国洪水保险人，包括参与 Write Your Own 计划的保险机构，向外部独立理算方委托的一项住宅建筑洪水损失初次评估。理算方实施获授权的现场查勘与评估，编制仅涵盖建筑的初次理算报告档案并移交委托保险人。保险人接收并验收该项委托对应的已完成档案后计一次服务。保险人保留其承保范围审核、理赔决定和付款职责。[来源：`unsd-cpc3-claims-adjustment` `fifth-circuit-14-31125` `gao-flood-adjustment-2007`]

CPC 3.0 子类 71620 包括损害评估及其他保险理赔服务，本 PCR 的范围较窄。排除室内财物及非洪水损失评估、仅桌面评估、保险人员工和由产权人委托的理算、另行勘查或估值、后续补充或重新开展的理算及申诉、法律咨询、承保、承保范围及保险人的理赔结算决定，以及实物减损、修复或重建。混合委托只有在能够分别识别初次建筑洪水服务、报告和资源时才适用。[来源：`unsd-cpc3-claims-adjustment` `fifth-circuit-14-31125` `fifth-circuit-14-30944` `gao-flood-adjustment-2007`]

美国第五巡回上诉法院的两项历史记录提供了实际案例证据。第 14-31125 号中，保险人委托独立理算方完成损害查勘并提供建议，该建议用于建筑损失初次赔付。第 14-30944 号中，另一保险人采用独立理算方的初次建议作出首次赔付。后一案例中由产权人委托的后续评估属于另行委托。法院记录证明工作实际交付并由保险人采用。实际授权委托、获验收档案版本、参与方职责、相关服务报酬以及环境清单须由研究记录核实。美国政府问责局资料概述了服务采购及收费，以及保险人单独作出理赔决定的职责。[来源：`fifth-circuit-14-31125` `fifth-circuit-14-30944` `gao-flood-adjustment-2007` `gao-flood-adjustment-fees-2006`]

## 2. 产品类别身份

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.insurance-claims-adjustment-services |
| classification_refs | CPC 3.0 71620，较窄 |
| covered_products | 保险人委托外部独立方开展的美国一项住宅建筑洪水损失初次现场查勘理算，委托范围包含建筑保障，且档案获验收 |
| excluded_products | 保险人员工和产权人委托的作业、仅桌面服务、财物、非洪水损失、一般调查或估值、补充服务、保险人决定及付款、理赔争议和修复 |
| representative_product | 独立理算方完成的一项仅涵盖建筑的初次洪水损失理算，有保险人验收的档案为证 |
| production_route | 核实仅建筑委托 → 完成现场查勘 → 编制并移交初次理算档案 → 核对保险人验收及合格结项 |
| market_state | 依据保险人授权委托已交付并获验收的外部独立初次理算 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 向委托保险人交付已完成的建筑洪水损失初次评估档案 |
| How much | 一项编码住宅建筑损失委托下已完成且验收的初次独立现场查勘理算 |
| How well | 核实委托保险人、独立供应方、获授权的建筑和洪水范围、实际现场作业，以及同一档案版本的出具、接收及保险人验收。验收针对受托服务的完成。 |
| How long or cycle | 从委托授权至保险人验收初次档案，包括必要修订及交付结项。另行追溯后续独立服务。 |
| reference_flow_link | `accepted_initial_dossier` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一项已完成且报告档案获保险人验收的住宅建筑洪水损失外部独立初次理算 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 编码的保险人及独立供应方, 获授权的理赔与建筑委托, 合格的洪水及仅建筑范围, 已确认到场和汇总工作范围, 地理区域及研究期间, 对应已出具档案版本, 保险人接收及验收, 资源及供应商覆盖 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_initial_adjustment` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 根据 cp_dossier，为指定住宅建筑及洪水损失委托中每项唯一已完成且获保险人验收的初次理算计 1 Item(s)。赔付款项、到访、版本及支持文件均不另计产出。 |
| `measure_field_travel` | field_car_travel | 旅客周转距离 | pkm | 按交通方式加总纳入旅客经核实的实际行程距离。需要关联车辆里程清单时采用有据的乘员数。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 获授权的独立供应方委托，以及已识别需作初次现场查勘理算的住宅建筑洪水损失 |
| starting_condition_role | foreground_start |
| product_classification_scope | 保险人委托的美国住宅建筑洪水损失初次外部评估，以验收有版本标识的档案为完成条件 |
| recursive_input_rule | 将既有保险合同、建筑和洪水损失视为起始条件。纳入受托查勘理算本期资源以及保险人必需的增量交接和验收，核实供应商覆盖并排除重复交换。 |
| upstream_dataset_requirement | 将实际现场运输、能源、设备、数字或其他外购支持、耗材及处理匹配至实测单位、地区、期间及系统覆盖。 |
| disclosure | 声明独立角色、仅建筑范围、编码场所及案例标识、实际现场工作、已验收档案版本承接、重叠、不确定性及另列后续活动。 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `include_initial_adjustment` | 纳入可归属的委托管理、已完成的现场出行及到访、初次档案编制、传输、修订和验收。仅在有该项委托计量时归属合同支持及保险人直接所需的接口工作。排除原保险、受保财产、家庭资源、修复和法律活动。 | `fifth-circuit-14-31125` `fifth-circuit-14-30944` `gao-flood-adjustment-2007` `ghgp-product-standard` |
| `separate_acceptance_and_claim_decision` | 要求保险人实际接收并验收获授权的仅建筑初次委托档案。有实际履行及验收证据时，零赔付档案仍可符合条件。付款决定和财务记录与产出及实物交换分开。后续补充、产权人委托或争议评估分别界定。 | `fifth-circuit-14-31125` `fifth-circuit-14-30944` `gao-flood-adjustment-2007` |
| `track_versions_and_unfinished_work` | 将再次到访、必要更正及版本关联至原初次委托。未完成、已放弃和未验收的委托合格产出为零。代表性样本组中可比已结项的未成功工作在相关资源池各计一次。 | `gao-flood-adjustment-fees-2006` `ghgp-product-standard` |

## 6. 过程清单结构

按活动及角色记录实际委托、现场和办公室工作、外购支持、文件出具与验收。每项重大运输、公用工程、设备、物料或服务采用各自原子交换。适用时增列已核实的其他运输方式、实际设备处理及独立外购支持流。使用编码标识和粗粒度地区保存出行及工作总量。建筑物、其受损部位及受保物品、修复材料及废料、理赔款、保险费和理算报酬均排除于实物清单之外。管理类货币支出、采购和报销凭据保留在商务台账。仅在有据基本流交换且受纳环境明确时纳入前景基本流清单。

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| initial_building_adjustment | 评估并交付一项建筑洪水损失初次查勘理算 | required | 获授权的外部仅建筑洪水现场评估，已接收并验收初次档案 | foreground_production | 每参考流 |

### 过程：评估并交付一项建筑洪水损失初次查勘理算（`initial_building_adjustment`）

#### 输入

##### 产品流

###### 小客车现场出行（`field_car_travel`）

有重大影响时纳入实际完成的可归属小客车行程。将地区、车辆和乘员情况匹配至运输清单。

- 选定流：小客车客运服务
- 流属性/单位：旅客周转距离 / pkm
- 数量规则：由 cp_travel 取得每参考流应归属的小客车客运人公里。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_travel`
- 来源：`ghgp-product-standard`

###### 可归属的电网电力（`office_electricity`）

纳入获授权范围的实际办公室及终端用电。分配前核对计量表、设备充电和外购服务覆盖。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：由 cp_electricity 取得每参考流应归属的实测电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity`
- 来源：`ghgp-product-standard`

###### 现场照相机生产份额（`field_camera`）

如现场记录实际使用独立的数码照相机且有重大影响，纳入其生命周期内可归属的生产份额。其他设备按实际用途记录。

- 选定流：数码照相机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由 cp_assets 取得每参考流应归属的照相机生产份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ghgp-product-standard`

###### 笔记本电脑生产份额（`laptop_production`）

有重大影响时纳入实际笔记本电脑中可归属的生产份额，运行电量归入对应能源或供应商清单。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由 cp_assets 取得每参考流应归属的笔记本电脑生产份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ghgp-product-standard`

###### 托管理赔案件管理服务（`hosted_case_service`）

服务小时单位及包含的基础设施匹配时，纳入编制或出具档案实际使用且有重大影响的供应商服务。其他受托支持以其经核实单位分别报告。

- 选定流：托管理赔案件管理服务
- 流属性/单位：时间 / h
- 数量规则：由 cp_hosting 取得每参考流应归属的经核实案件管理服务小时。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_hosting`
- 来源：`ghgp-product-standard`

###### 实际消耗的办公纸张（`office_paper`）

纳入范围内编制、出具或验收工作实际消耗的纸张。

- 选定流：办公打印纸
- 流属性/单位：质量 / kg
- 数量规则：由 cp_materials 取得每参考流应归属的纸张消耗质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ghgp-product-standard`

#### 输出

##### 产品流

###### 已完成且验收的初次理算档案（`accepted_initial_dossier`）

采用与已出具版本、现场证据及获授权的仅建筑委托相匹配的保险人验收记录。同一项委托计一次。

- 选定流：一项已完成且报告档案获保险人验收的住宅建筑洪水损失外部独立初次理算
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_dossier`
- 来源：`unsd-cpc3-claims-adjustment` `fifth-circuit-14-31125` `fifth-circuit-14-30944`

##### 废物流

###### 单独收集的办公废纸（`office_paper_waste`）

纳入实际可归属且单独移交至有据处理的办公废纸。其他废物流采用各自匹配交换记录。

- 选定流：单独收集的办公废纸
- 流属性/单位：质量 / kg
- 数量规则：由 cp_materials 取得每参考流应归属的办公废纸质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ghgp-product-standard`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `subdivide_resource_pools` | 优先将直接出行、工作时间、耗材及外购服务归属同一建筑损失委托。区分室内财物、混合灾因、其他案件及后续工作。按匹配的实测设备用量、场所使用时长、实际服务工作量或行程依据分配共用负荷。核对各匹配期间的总量、归属量及余额。 | `gao-flood-adjustment-2007` `ghgp-product-standard` |
| `reconcile_trip_and_supplier` | 实际出行仅计一次。按有据行程段或工作量驱动量细分涉及多个委托的行程，并核对出行、供应商和费用记录。将设备生产、电力、托管服务及现场支持匹配至相同边界，去除重复计量。 | `ghgp-product-standard` |
| `separate_assignment_outcomes` | 到访、草稿、报告和支持文件均为一项服务的组成。区分后续委托以及保险人自有业务。报酬、理赔金额、付款及报销用作背景追溯，按实际活动或其他具有实物因果关系的记录计算资源份额。 | `fifth-circuit-14-30944` `gao-flood-adjustment-fees-2006` `ghgp-product-standard` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_dossier | initial_building_adjustment | accepted_initial_dossier | 委托、交付及验收记录 | 编码的保险人及供应方、建筑及委托标识、获授权边界、完成及现场证据、初次版本和出具、收件、验收及界外标记 | 将合同范围、实际作业及供应方交付与保险人对相同版本的验收核对。关联修订并区分后续范围与付款证据。 | Item(s) | 各项委托及修订 | 获授权作业至初次验收结项 | 委托地区及保险人接口 | 每参考流 | 委托授权、带版本的接收及验收和现场履行证据 |
| cp_travel | initial_building_adjustment | field_car_travel | 行程及作业记录 | 编码行程和委托关联、已完成的方式及行程段、距离、乘员情况、供应商或报销标识、分配行程份额 | 核实实际行程并与范围内工作关联。分开通勤及其他工作，对交通和付款记录去重。 | pkm | 各实际行程段 | 已完成的可归属现场出行 | 粗粒度交通地区 | 每参考流 | 可追溯行程距离、方式、完成状态、分配及适用的乘员证据 |
| cp_electricity | initial_building_adjustment | office_electricity | 电量表及用电记录 | 实测 kWh、供应方地区及来源、电表与区间、设备或工作空间用量及同池总量 | 追溯实际终端和办公室负荷，扣除下级计量表及供应商重叠，按实测驱动量分配余额。 | kWh | 各电表或覆盖期间 | 可归属的现场支持及报告工作 | 供应方及纳入场所的地区 | 每参考流 | 读数、作业用量及平衡核查 |
| cp_assets | initial_building_adjustment | field_camera, laptop_production | 设备登记及案件工作量 | 实际设备类型、生产清单与实测用量匹配、可用寿命及总用量、供应商重叠、有重大影响时的后续处理 | 记录实际使用设备的生产份额，按有据用量分配，核对剩余寿命和供应商覆盖。 | Item(s) | 各设备及期间 | 有据使用及寿命范围 | 使用及设备供货地区 | 每参考流 | 设备台账、使用证据及匹配的生产清单 |
| cp_hosting | initial_building_adjustment | hosted_case_service | 供应商范围及服务用量 | 实际服务小时定义及计量单位、涵盖的服务器、电力与网络、工作负荷范围、适用期间及地理 | 将实际用量匹配经核实的供应单位并记录覆盖。分别处理其他供应作业和电力重叠。 | h | 各供应商及作业期间 | 实际归属的托管及支持期间 | 范围内供应商运营地区 | 每参考流 | 供应商范围、有据用量及重叠核对 |
| cp_materials | initial_building_adjustment | office_paper, office_paper_waste | 物料领用及废物移交记录 | 实际品种、领用量、重量、使用归属、分类废物及处理范围 | 将使用和处理匹配至作业记录，并采用称量或有据单位质量。核对实测废物边界。 | kg | 各领用或移交 | 工作及相关处理期间 | 纳入的作业及处理地区 | 每参考流 | 库存和称量记录、实际处理凭据 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_initial_dossiers` | accepted_initial_dossier | 对各关联获授权现场工作及有据保险人验收的唯一合格初次档案计一次。去除重复版本、附加申报类别及其他委托。 | cp_dossier | 获验收的初次档案数，单位 Item(s) | `fifth-circuit-14-31125` `fifth-circuit-14-30944` `gao-flood-adjustment-2007` |
| `attribute_travel` | field_car_travel | 加总有据的纳入旅客距离。在转换为车辆里程清单前，按有据距离及乘员核对共同行程的分配。 | cp_travel | 可归属的人公里 | `ghgp-product-standard` |
| `attribute_other_resources` | office_electricity, field_camera, laptop_production, hosted_case_service, office_paper, office_paper_waste | 将直接量与各剩余实测资源池乘以可归属驱动量占该池正总量份额所得的分配量相加。匹配同一期间、范围及分子单位，对计量与供应商交换去重。 | cp_electricity、cp_assets、cp_hosting、cp_materials | 以各交换单位计量的可归属资源 | `ghgp-product-standard` |
| `normalize_resources` | 所有清单行 | 将可归属交换量除以同范围内为正的合格获验收档案数。单档案采用实际委托资源。对于有据且可比的已结项样本组，汇总纳入的成功及未成功作业各一次，并除以该组验收档案数。 | cp_dossier、可归属交换量 | 每参考流的交换数量 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_acceptance` | accepted_initial_dossier | 核实独立委托、仅建筑洪水损失范围、实际现场到访、对应已出具版本、接收及保险人验收。理赔结果另行记录。单独的通用案件状态、估价或付款证据不足。 | cp_dossier 及可追溯的供应方与保险人记录 |
| `quality_resource_scope` | 所有清单行 | 重大出行、设备、能源、支持及处理均须有据实际活动与数量。追溯已分配资源，披露重大缺口、未获支持的流标识及敏感性。 | cp_travel、cp_electricity、cp_assets、cp_hosting、cp_materials 及资源平衡 |
| `quality_case_privacy` | 所有清单行 | 采用假名化关联及粗粒度研究地理。确切场所、私人主体、照片、保险金额和私人理赔内容排除在分析数据之外。 | 编码台账和受控证据索引 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_initial_field_scope` | 核实保险人授权、独立供应方和实际完成的住宅建筑洪水损失初次现场工作。拒绝无据范围，区分室内财物、产权人委托、补充或后续理算、保险决定以及修复。 | `unsd-cpc3-claims-adjustment` `fifth-circuit-14-31125` `fifth-circuit-14-30944` `gao-flood-adjustment-2007` |
| `validate_dossier_count` | 对各已匹配接收及验收的唯一授权初次理算核实 1 Item(s)。核对修订、再次到访和重复文件。合格的零赔付案例采用同一基准。 | `fifth-circuit-14-31125` `gao-flood-adjustment-2007` |
| `validate_resource_inventory` | 核查实际重大交换、单位和匹配的正分母。确认活动、出行、供应商、计量及报销记录无重叠。重大计量或分配缺口解决后方可确认完整。 | `ghgp-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一个已验收的外部住宅建筑洪水损失初次查勘理算档案 |
| downstream_use | 匹配美国保险人委托、仅建筑初次现场理算且资源可比时，用作背景服务投入 |
| allowed_use | 已完成并验收的初次外部委托或已结项可比理算的有据样本组 |
| excluded_use | 保险保单、赔付或保障决定、室内财物、产权人委托及补充评估、洪水损失修复及通用咨询 |
| required_metadata | 编码案例、各方及建筑、获授权范围、粗粒度地区、现场及资源覆盖、档案版本和验收、时间、排除项及供应商 |
| required_quality_disclosure | 实际计量或标识缺口、工作方式和交通、多用途活动及分配、有据范围及档案结项 |
| update_trigger | 合格损失范围、供应方或保险人关系、工作方式、验收、地区、设备或重大供应商覆盖变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-claims-adjustment | official_guidance | 联合国统计司，《CPC 3.0 解释性说明》，2025 年 6 月 30 日，印刷页 393，子类 71620。 https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=393 | 包括损害评估及保险理赔服务。 |
| fifth-circuit-14-31125 | literature | 美国第五巡回上诉法院，第 14-31125 号未刊载裁判文书，2016 年 1 月 15 日，背景部分，第 2–3 页。 https://www.ca5.uscourts.gov/opinions/unpub/14/14-31125.0.pdf#page=2 | 保险人委托的历史独立现场查勘和用于建筑损失初次赔付的建议。后续事项和室内财物另行处理。确切服务合同、验收档案及实物数量需研究证据。 |
| fifth-circuit-14-30944 | literature | 美国第五巡回上诉法院，第 14-30944 号裁判文书，2015 年 8 月 6 日，背景部分，第 2–3 页。 https://www.govinfo.gov/content/pkg/USCOURTS-ca5-14-30944/pdf/USCOURTS-ca5-14-30944-0.pdf#page=2 | 另一项保险人派出的独立初次建议与首次赔付，区别于产权人后续委托评估。无实际研究清单、私人理算报酬或确切验收档案。 |
| gao-flood-adjustment-2007 | literature | 美国政府问责局，GAO-08-28，2007 年 12 月，背景章节及图 1 洪水受损财产理赔活动。 https://www.gao.gov/assets/a270819.html | 保险人外购独立理算的历史资料，包括报告提交及保险人独立决定。未提供研究案例合同或设备清单。 |
| gao-flood-adjustment-fees-2006 | literature | 美国政府问责局，GAO-07-169，2006 年 12 月，PDF 第 19 页及印刷页 13，角色说明及费用讨论。 https://www.gao.gov/assets/gao-07-169.pdf#page=19 | 历史服务及单列理算报酬惯例，无个案费用或实物数量。 |
| ghgp-product-standard | standard | 世界资源研究所及世界可持续发展工商理事会，《产品生命周期核算与报告标准》，第 6–9 章。 https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 功能边界、实物计量及资源分配。无个案数值。 |
