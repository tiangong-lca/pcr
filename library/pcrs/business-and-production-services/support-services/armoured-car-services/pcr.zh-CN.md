---
pcr_id: pcr.business-and-production-services.support-services.armoured-car-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 美国境内第三方现金装甲承运服务

## 1. 范围与适用性

本 PCR 用于核算一件美国境内第三方现金装甲公路承运服务的环境清单。该服务由独立承运方按合同实际提供，且有接收方验收凭证。承运方提供实物运输并承担对现金的保管职责，现金的经济所有权不转移给承运方。CPC 3.0 子类 85240 涵盖装甲车服务，包括银行现金的收取与交付。本 PCR 限于已验收的美国境内第三方现金装甲承运。

美国联邦储备系统监察长办公室 2018 年 12 月审计报告 2018-FMIC-B-021 从组合汇总层面记录了历史上的合同装甲承运及实际履行。审计概要支持服务已实施及委托方与承运方角色独立。单项服务验收和实体环境清单仍需核实。美国金融犯罪执法网络公开文件对实物承运及保管权益的描述支持角色区分。实际核算总体须使用独立核实、去标识化的验收和资源凭证。

参考计数仅适用于充分汇总且可比的已完成服务。环境记录使用边界有凭证的汇总资源数据及独立核对的验收计数。排除普通货运、独立守卫、金库服务、现金清点和处理、所有权转移、现金供应及金融交易。资源核算与承运运营分开，仅发布无法泄露运营信息的汇总环境结果。

## 2. 产品类别标识

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.armoured-car-services |
| classification_refs | CPC 3.0 85240 装甲车服务，适用范围较窄 |
| covered_products | 已验收的美国境内第三方现金装甲公路承运，使用可比汇总环境清单核算 |
| excluded_products | 普通货运、独立守卫、金库或现金处理服务、现金所有权或生产、金融交易及委托方自营承运 |
| representative_product | 一件独立、按合同履行且经接收方验收的现金装甲承运服务 |
| production_route | 核实资格与独立承运方角色，证明实际承运及验收，在汇总层面核对活动及资源，并报告一个归一化单位 |
| market_state | 按合同实际履行并验收，结案和更正已反映在汇总凭证中 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 提供一项经接收方验收的独立合同美国境内现金装甲承运服务 |
| How much | 一件独立已验收的承运服务，用于对可比样本组归一化 |
| How well | 核实独立实物承运与保管角色、匹配的接收方验收凭证，以及相容的汇总活动与资源覆盖范围 |
| How long or cycle | 从可归属的合同承运服务供应至接收方验收核对及相关行政结案，且汇总组已确认结案 |
| reference_flow_link | `accepted_currency_carriage` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的美国境内第三方现金装甲承运服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 国家层面的境内市场及合格服务类别; 已确认的独立承运及保管范围; 独立核对的汇总验收及结案计数; 汇总组可比性及排除项; 实测资源和供应方边界凭证; 物理分配基准; 汇总披露控制及重大缺口 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_carriage` | accepted_currency_carriage | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 一件独立已验收服务计为一。同一服务的更正、多条行政记录及重复提交均不增加产出。计数独立于现金、车辆、合同费用和资产份额。 |
| `measure_vehicle_energy` | carriage_diesel | 能量 | MJ | 使用有凭证的单种能源品类汇总消耗量，以 MJ 表示。由实测物理量换算时须有匹配的能量依据。成本或承运计数不得用来计量资源使用量。 |
| `measure_vehicle_share` | vehicle_asset_share | 物品数量 | Item(s) | 将匹配的车辆制造及寿命终结覆盖范围内可归属份额表示为车辆当量分数。将经核实的生命周期分配基准保留在汇总核算记录中。该输入与服务计数采用不同的物理意义。 |
| `measure_office_electricity` | closeout_office_electricity | 能量 | kWh | 使用核对后的办公计量 kWh 和同一资源范围有凭证的可分配工作量份额。使用预汇总的核算数据。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 可比核算组内第三方美国境内现金装甲承运的总体资格已核实 |
| starting_condition_role | foreground_start |
| product_classification_scope | 提供并结案所涉承运服务所需的承运方车辆能耗、车辆生命周期可归属份额、采购服务及实际行政支持 |
| recursive_input_rule | 每项实际采购组成在经核实的供应方边界关联一次。剔除承运方与采购供应方清单、车辆资产和能源的重复覆盖。 |
| upstream_dataset_requirement | 物理单位、资源或资产类别及涵盖阶段须与供应方汇总输入匹配。使用不会泄露供应场所或设备规格的相容性凭证。 |
| disclosure | 声明国家、服务类别、汇总归一化和分配方法、边界排除项及重大缺口。报告有证据可防止个案识别的汇总环境结果。研究数据包不保留运营描述或交易关联。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_roles` | provide_carriage | 计入承运方按合同提供的装甲实物运输，承运方负有保管职责但无经济所有权。排除普通货运、独立守卫、独立存储、承运之外的现金处理及金融活动。 | `unsd-cpc3-85240` `federal-reserve-oig-2018-overview` `fincen-custody-role` |
| `boundary_resources` | provide_carriage | 计入可归属的汇总车辆能源及车辆生命周期资源和单独有凭证的采购服务。承运方直接运营与车辆和能源供应分别核对。供应方提供的同一作业只核算一次。 | `ghgp-product-standard` |
| `boundary_closeout` | reconcile_accepted_services | 计入承运方实际可归属的办公支持和行政结案。接收方验收决定产出资格，委托方或接收方活动在承运方清单边界之外。 | `federal-reserve-oig-2018-overview` `ghgp-product-standard` |
| `boundary_disclosure` | 全部清单行 | 仅使用预汇总环境数据及核实后的计数凭证。若重合结果、小样本组或外部数据关联可能暴露单项服务活动、作业时段、地点、身份、货物详情或防护作业，暂缓发布相关结果和输入明细。 | `ghgp-product-standard` |

## 6. 过程清单结构

对其他有实际汇总证据的重大交换，按其物理定义分别记录。这包括单独的能源品类、采购承运组成、其他承运方办公用能、可归属的资产服务及废物处理。使用相容且覆盖范围有凭证的清单核算能源供应及汇总运营排放。若关联清单已包含车辆制造、寿命终结、电力、燃料供应或运营，添加其他交换前须核对覆盖范围。所得清单仅用于环境核算。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| provide_carriage | 提供合同现金装甲承运 | required | 有实际合格承运工作，可单独建立汇总物理资源边界 | 在汇总层面核算可归属的承运资源 | 每 accepted_currency_carriage |
| reconcile_accepted_services | 核对已验收承运总体 | required | 已核对的汇总组具有接收方验收及结案凭证 | 核算结案活动并核实去重服务数 | accepted_currency_carriage |

### 过程：提供合同现金装甲承运（`provide_carriage`）

#### 输入

##### 产品流

###### 柴油车辆汇总能耗（`carriage_diesel`）

仅在已有经核实的汇总用量及相容燃料清单时计入本项单一燃料交换。本卡定义该交换的计量方法。其他有凭证的能源品类采用各自匹配的交换。

- 选定流：供应承运运营的道路车辆柴油
- 流属性/单位：能量 / MJ
- 数量规则：使用 cp_vehicle_energy 中有记录能量依据的、可归属汇总柴油能量，以 MJ 表示。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_vehicle_energy`
- 来源：`ghgp-product-standard`

###### 分配的车辆资产（`vehicle_asset_share`）

当供应方能证明其生命周期分配及匹配的制造和寿命终结覆盖范围时，计入合格资源汇总组的通用车辆当量份额。以核算范围为凭证，避免重复计入采购车辆或服务清单。

- 选定流：用于承运运营的道路车辆资产
- 流属性/单位：物品数量 / Item(s)
- 数量规则：使用 cp_vehicle_asset 按有凭证的使用寿命分配份额获得的汇总可归属车辆当量，并按合格承运服务数归一化。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_vehicle_asset`
- 来源：`ghgp-product-standard`

### 过程：核对已验收承运总体（`reconcile_accepted_services`）

#### 输入

##### 产品流

###### 承运方结案办公用电（`closeout_office_electricity`）

计入承运方行政凭证处理及核对可单独归属的办公用电。核对办公共用负荷及外包覆盖。

- 选定流：供应承运方办公运营的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：使用 cp_closeout_power 中的汇总计量 kWh 及匹配的已记录分配份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_closeout_power`
- 来源：`ghgp-product-standard`

#### 输出

##### 产品流

###### 已验收的境内现金装甲承运（`accepted_currency_carriage`）

仅在实际合格承运及接收方验收经核实、结案汇总组已核对时计量归一化服务。参考数量不附带单项服务定位信息。

- 选定流：已验收的美国境内第三方现金装甲承运服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_accepted_carriage`
- 来源：`unsd-cpc3-85240` `federal-reserve-oig-2018-overview`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct` | 直接计量及采购资源 | 按有凭证的资源和合同范围细分。直接计量的合格资源直接归属，将采购组成与已有覆盖核对。 | `ghgp-product-standard` |
| `allocate_shared` | 共用车辆、办公及供应方资源 | 对不可细分的物理总量使用已核对、能反映该资源使用的汇总分配因子。对匹配的资产覆盖应用有凭证的车辆生命周期份额。分母须为正值且覆盖全部相关用途，核对归属量及剩余量。费用和货物价值不得用作分配因子。 | `ghgp-product-standard` |
| `allocate_incomplete` | 调整及未成功的服务 | 在同一代表性汇总组保留已结案未成功服务中有证明的合格类别作业，这些服务计零。返工与更正归同一产出，最终状态只核对一次。划分不同服务的资源，披露重大的未解决事项。 | `ghgp-product-standard` |

## 8. 前景数据采集、计算与质量规则

记录保管方在其有权使用的源系统核实实际服务验收、去重及重开记录。仅传递保管方对汇总计数及宽口径范围的证明，以及匹配的汇总物理量和边界凭证。研究采集协议不收集单项验收文件、源记录编号或运输过程细节。使用可比、已结案的汇总组，计数须为正且资源覆盖一致，并纳入经确认未成功事项的可归属工作。验收、分配基准或重大资源尚未查明时，应暂缓代表性结果。发布数据前应核查汇总结果合并后可关联或重建的风险。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_vehicle_energy | provide_carriage | carriage_diesel | 汇总物理能耗证明 | 汇总物理量、有凭证的能量基准、资源覆盖、分配份额及重合处置 | 取得核实的汇总消耗量，采用匹配且有凭证的换算和物理归属 | MJ | 每个已结案核算组 | 覆盖范围与已验收总体一致 | 匿名合格承运汇总组 | 每参考流 | 经审计汇总用量及匹配能量因子，并已核查重复 |
| cp_vehicle_asset | provide_carriage | vehicle_asset_share | 汇总资产分配证明 | 可归属的汇总车辆当量、经确认的分配依据及重合资产覆盖 | 核实运营方汇总制造及寿命终结覆盖和匹配的生命周期比例分配，不复制资产记录 | Item(s) | 每个已结案核算组 | 资产分配基准上的服务覆盖一致 | 匿名合格承运汇总组 | 每参考流 | 已确认的汇总分配份额及匹配的资产清单凭证 |
| cp_closeout_power | reconcile_accepted_services | closeout_office_electricity | 汇总办公资源及工作量证明 | 汇总计量 kWh、有凭证的工作量份额、所涵盖活动及采购重合 | 核实汇总可归属用电，并与其他供应范围核对 | kWh | 每个已结案核算组 | 覆盖范围与已验收总体一致 | 匿名承运方办公资源汇总组 | 每参考流 | 汇总计量范围、相容的物理分配和供应方覆盖 |
| cp_accepted_carriage | reconcile_accepted_services | accepted_currency_carriage | 由记录保管方证实的服务验收汇总 | 去重合格服务汇总计数、范围及经核实的结案或未解决状态 | 获取保管方独立核对接收方验收及汇总前去重的证明 | Item(s) | 每个已结案核算组 | 同一汇总核算基准已确认结案 | 仅国家层面境内范围及匿名供应方汇总组 | 每参考流 | 有证明的汇总计数，与范围匹配且无可归于单项服务的数据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_eligible` | accepted_currency_carriage | 保管方汇总总体内每件独立且已按合同履行并验收的合格服务计 1 Item(s)。经确认未成功的计零，未解决范围另行记录。 | cp_accepted_carriage 和已独立核对的汇总状态凭证 | 用于归一化的正值合格服务计数 | `unsd-cpc3-85240` `federal-reserve-oig-2018-overview` |
| `calculate_shares` | carriage_diesel, vehicle_asset_share, closeout_office_electricity | 使用各交换的可归属汇总物理总量，必要时采用匹配的资源或生命周期份额。将结果与单独采购的资源覆盖核对。 | cp_vehicle_energy、cp_vehicle_asset、cp_closeout_power 和匹配分配凭证 | 按交换划分的不重叠物理量 | `ghgp-product-standard` |
| `normalize_inventory` | 全部清单行 | 各核对后的汇总物理总量分别除以对应的去重已验收服务正值计数，仅归一化一次。仅披露经评估无法识别个案的汇总环境结果。 | 已核实的汇总资源量以及 cp_accepted_carriage 合格验收计数 | 每个声明参考流的清单 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_scope` | provide_carriage | 核实美国境内资格、第三方承运、仅保管而无经济所有权，以及合格资产和活动的资源覆盖，研究不包含单项服务定位信息。 | 范围及供应方汇总证明 |
| `quality_acceptance` | accepted_currency_carriage | 使用匹配的汇总数据核实实际验收服务计数及去重。将已确认未成功与未解决结果分别记录。 | cp_accepted_carriage 及结案范围凭证 |
| `quality_resources` | 全部清单行 | 核实物理单位、汇总覆盖匹配、分配及供应方重合。发布前审核标识符留存和披露及潜在的可重建性。 | 资源与供应方证明、分配记录及披露审核 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | provide_carriage | 核实独立供应方在美国境内实际提供现金装甲实物承运，并区分其他安保、货运和金融活动。 | `unsd-cpc3-85240` `federal-reserve-oig-2018-overview` `fincen-custody-role` |
| `validate_output` | accepted_currency_carriage | 合格声明参考量须为 1 Item(s)，同一前景汇总组须有独立核对的正值计数。发票、货物价值或公开审计汇总量不得作为验收产出证据。 | `unsd-cpc3-85240` `federal-reserve-oig-2018-overview` |
| `validate_inventory` | 全部清单行 | 核实实际相容且不重叠的物理量和汇总边界。标记重大缺口、货币代理量，以及可用于重建单项服务、活动或设备的研究信息。 | `ghgp-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一件已验收的美国境内第三方现金装甲承运服务的汇总环境清单 |
| downstream_use | background_dataset |
| allowed_use | 对验收及资源边界有凭证的可比汇总承运服务开展环境核算 |
| excluded_use | 运营特征描述、安保分析、单项承运资料、设备性能、现金业务及金融或法律建议 |
| required_metadata | 国家层面边界、已验收服务基准、匿名汇总组条件、供应覆盖、物理分配及披露审核 |
| required_quality_disclosure | 汇总证据缺口和不确定性、无法匹配的范围、排除的服务及披露无法识别单项服务或运营的依据 |
| update_trigger | 核算范围、验收计数准则、汇总代表性或资源覆盖发生重大变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85240 | `official_guidance` | 联合国统计司《CPC 3.0 解释说明》，2025 年 6 月 30 日，第 448 页，子类 85240 和 85250。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=448 | 银行现金装甲收取交付及与独立守卫的区别 |
| federal-reserve-oig-2018-overview | `literature` | 美国联邦储备系统监察长办公室，2018-FMIC-B-021，2018 年 12 月 3 日，官方概览开头的合同承运、实际汇总服务及审计范围。https://oig.federalreserve.gov/reports/board-rbops-currency-shipments-dec2018.htm | 组合层面的历史采购及履行证据 |
| fincen-custody-role | `official_guidance` | 美国金融犯罪执法网络，FIN-2014-R010，2014 年 9 月 24 日，第 1 节及第 3 节 a 项关于实物承运和保管权益的说明。https://www.fincen.gov/resources/statutes-regulations/administrative-rulings/administrative-ruling-application-fincen | 承运方的实物运输及保管角色及其与经济所有权和其他服务的区别 |
| ghgp-product-standard | `standard` | WRI 和 WBCSD《产品生命周期核算和报告标准》，2011 年，第 7 至 9 章。https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 环境边界、物理归属、数据采集及分配 |
