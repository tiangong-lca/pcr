---
schema_version: 1
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.non-specialized-store-retail-trade-services-of-computers-and-packaged-software
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 混合品类门店内原厂密封固态小型台式电脑整包零售服务——部分核心边界

## 1. 范围与适用性

本规则是按实际配置分别建模的可复用部分增量零售服务方法。完整定义条件与补齐义务见 b_scope 至 b_completion；采集及分配方法为强制要求，不是行业默认实测值。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.non-specialized-store-retail-trade-services-of-computers-and-packaged-software |
| classification_refs | CPC 3.0 62184；narrower；452硬件子集 |
| covered_products | b_scope 与 b_strata 规定的全新原厂密封、无内置显示器、固态存储小型台式主机完整原包的现场零售服务 |
| excluded_products | 笔记本/平板/一体机/机架服务器/塔式机；裸机准系统或零件；含机械硬盘或光驱配置；显示器/键鼠组合套装；独立软件/授权/下载；门店装配、定制升级、开箱/激活/演示服务；专门店、网购/邮购或送货路线；顾客使用/寿命终结；未补齐的完整经营声明 |
| representative_product | 仅作实物结构案例：Apple Mac mini（2024）主机和电源线；Lenovo ThinkCentre M75q Gen5 中已在工厂装配、含匹配适配器、无键盘/鼠标的 SSD 配置。二者均不证明实际批次 BOM、完整 LCI、密封整包或门店准入；品牌/型号不作为类别门槛 |
| production_route | 收货 -> 密封保管 -> 结账 -> 有证据的现场交付/验收，另含剩余去向；b_channel |
| market_state | 全新未用原厂密封完整主机、实际匹配供电附件及原零售包装；按实际批次核实电池、附件与材料，不推定无电池 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | b_scope 整包的零售保管、结账和已验收交付 |
| 数量要求 | 一个最终有效不同原始整包的验收；Q/Q |
| 性能要求 | 配置正确、未用原厂封条、包内容完整、接收方具名且验收有效 |
| 使用寿命或周期 | 声明池收货至验收周期，含失败尝试、闭店/空闲与后续更正 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 验收合格密封固态小型台式电脑原厂整包零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际场址; 服务池期间; 服务池版本; 制造商; 型号; 实际料号; 硬件修订; 原序列号集合; 地区; 配置; 外壳材料; 主板内存存储配置; 供电路线; 原始BOM; 整包内容; 原厂制造路线; 原来源g; 最终受益方h; 原生A_D_X; 内含电池状态; 原厂封条状态; 未运行; Q; S_F_T_O; 供应商向量边界; 部分核心; 缺失模块 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_count | retail_service; failed_pack; supplier_sealed; external_sealed; external_opened | 物品数量 | Item(s) | 服务个数、原始整包当量个数及实物事件个数独立；不得以标称主机质量/容量换算这些个数。最终量均为每参考流。 |
| m_energy | store_ac | 净热值, 低位热值 | MJ | 1kWh=3.6MJ；c_energy。实测来源先归属再除一次 Q。 |
| m_carrier | kit_waste; carton_waste; wrap_waste | 质量 | kg | 按 c_waste 采集实际完整、唯一最终接收且进入完整处理的载体 C_carrier 净 kg；总外运、拒收及退回 kg 独立保留作原始保管记录。载体 kg 不得代表供应商整包生产向量份额。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际同质原始整包进入门店保管；按 b_goods 保留原厂发运向量与入场责任 |
| starting_condition_role | 含明确失败商品背景输入的部分增量零售服务 |
| product_classification_scope | narrower；b_channel；外部接受映射权威 |
| recursive_input_rule | 不递归输入零售服务；原始整商品 failed_pack 按 b_core/b_goods 保持表征 |
| upstream_dataset_requirement | 原供应商发运门制造向量及独立举证的入场运输；不得从规格生成 LCI |
| disclosure | 部分核心、缺失来源/阶段、实际范围、身份缺口、不确定性和固定补齐义务 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_scope | receive; custody; checkout; residual | 适用于全新工厂装配完整、原厂密封、无内置显示器的小型台式自动数据处理主机：外壳内具有处理器、主板、内存与已装固态存储，采用内置电源加电源线或包内匹配外置适配器加电源线；无机械硬盘或光驱。原包须包含实际主机、所需供电附件和原零售包装，无单独显示器、键盘、鼠标或单卖软件授权。制造商、芯片架构、容量、尺寸和外壳材料可按 b_strata 改变，不采用人为数值范围。工厂完成电子装联、部件装配和如有的系统预置后交门店；门店仅接收、保管、结账和现场交付，不开箱、不通电、不下载/激活、不升级/装配。预置系统不形成第二参考产出。整包 BOM 包含真实板卡/芯片/存储、金属与聚合物结构、电源/线缆、任何内含电池、衬件/标签/油墨/胶黏剂/封口。其他制造商满足相同物理、状态和路线条件时可使用同一方法，但必须提供自己的原批次完整向量和实采。 | apple-mini-spec; lenovo-m75q-spec |
| b_strata | all inventory rows | 每数据集只含一个实际同质主机配置、原包、现场渠道和验收功能，绝非整个 PCR 仅允许一个商业 SKU。分别固定制造商/料号/硬件修订、处理器/板卡与装联工艺、内存焊接或插接、SSD 型式/数量、电源内置或包内适配器、线缆/电池、外壳材料及成形/表面处理、原包 BOM、地区/预置与实际供应商制造范围。不得把一个型号的数值或身份复制给其他层；不同原供应商来源 g 须保留独立原生 A/D/X 及所有最终受益方 h。Apple 和 Lenovo 仅证明若干结构变型的存在，不能证明任何完整批次 BOM、制造 LCI、能耗、密封包或真实非专门店交易。上述排除路线不得因名称相似视为等价；实际开箱/改变状态或额外活动仍须入账并补齐具体方法/卡片。 | apple-mini-spec; lenovo-m75q-spec |
| b_exclusions | all inventory rows | 明确排除笔记本、平板、一体机、机架服务器、塔式机、准系统/零件、机械硬盘或光驱配置、另配显示器/键鼠套装、独立软件/授权/下载，以及门店定制装配升级、开箱通电/激活/演示、专门店、网购/邮购和配送服务、顾客使用及寿命终结。原服务功能是一个最终有效原厂密封完整主机整包的现场交付验收，不是算力或软件功能。发生排除活动仍按原事件保留其实际负荷/物品去向；在有明确追加方法/原子卡且经适用性审查前不能变成准入密封服务。 |  |
| b_channel | receive; checkout | 起点为门店接收保管门，终点为有证据的顾客实物交付与有效验收，并保留后续更正。实际场址须经营非专门混合品类，以带日期的平面图、品类表及本配置仓储交易记录证明。保留的 Costco 菜单只证明混合商品类目，不能证明本类任一实际配置或本地可售情况。本配置的具名分店库存与现场交付必须有现场证据。本规则是 CPC3.0 62184 中452商品的较窄硬件路线，不涵盖整个452/478叶类。分类接受状态由外部映射与 ADR 记录管理。 | un-cpc62184; costco-mixed-mini |
| b_core | all inventory rows | 部分增量核心包含失败原始整包生产责任 failed_pack、独立门店运行电力 store_ac、零售产出 retail_service、明确列出的实物保管附属输出 supplier_sealed/external_sealed/external_opened，以及实际终端载体 kit_waste/carton_waste/wrap_waste。只有这三项明确列名的产品保管附属输出不作表征，仅用于实物核算。废物载体必须有完整处理背景。原始收货与顾客总实物流转是原始核对记录，不形成额外表征输入。failed_pack 是需表征的产品输入，绝不被保管排除条款排除。完整服务须执行 b_completion 和 a_completion；部分结果须保留部分边界标签。 |  |
| b_goods | failed_pack; retail_service | 对原厂发运门处每个同质原始整包供应商向量 V_s，建立互斥数量当量责任 S_s+F_s+T_s+O_s=N_source_s。S 为最终有效验收商品，F 为已确认丢失、报废或未完成服务但由本服务池承担原背景的外部留存商品，T 为原责任转交至具名持续责任方（含退供责任方或演示资产），O 为未决/期末存货。整包模式要求每个原始单位的全部组分具有同一责任归属。failed_pack=N_F/Q 将含原包装、电源线和原厂预置的完整原制造向量恰好连接一次。S 生产不进入本零售服务；独立的下游 GOODS 系统可将 sum(S_s*V_s)/Q 加入一次。T 与 O 不得被改写为零负荷。缺供应商向量/BOM 时，量化完整性被阻断。 此处 s 是原商品来源 g 的具体标识，V_s 是按 a_native 从自身原 A_gr/D_g 得到的每原包向量，绝非总批次向量；S_s/F_s/T_s/O_s 是对全部最终责任方 h 的互斥总和。应用于本数据集时仅取其 F_sh，按 c_source 归 h，不把其他池的 F 总数乘入本池，也不将当前 Q 当 D_g。 | apple-mini-spec; lenovo-m75q-spec |
| b_components | failed_pack; kit_waste; external_opened | 开箱、诊断使用、充电、软件下载/激活、更换、重新包装、二手转售或拆件不能计为密封产出。记录实际电池/附件/材料、使用与改变状态；额定功率、容量和性能不确定实测电量或完整 LCI。原始受损整套仅当接收方接受其真实全部组分/状态且处理范围完整时才可为一个载体；实际执行按 b_execution。整包与组分模式逐原来源/阶段互斥：若原组分 c 分属不同 S/F/T/O，须有原供应商可核对的组分原生向量 A_gcr/D_gc、每包实际组分数量 q_gc 及责任量 X_gch，按 c_native 逐项恢复；完整原包重构核对通过后，将这些完全相同的阶段/向量从 failed_pack 排除。未取得组分向量不能用质量或个数任意拆环境负荷，不能重复含在整包内的适配器/电源线/电池/原包装。 | apple-mini-spec; lenovo-m75q-spec |
| b_route_absence | receive; custody; checkout; residual | 本核心仅接纳以电力运行的收货/保管/结账路线，核心中不存在前景燃烧设备、燃料处理、含制冷剂暖通/冷却或现场化学清洁。责任人员须核查设备台账、全部占用/共享服务空间、服务合同及全期事件记录，逐设备/物种/阶段签署存在或不存在的证据。未知不等于不存在。实际共享暖通、燃料、清洁、泄漏或新增载体须在完整结果前执行 b_completion 原子扩展并审查路线；规格不能推出默认零排放、零泄漏或安全操作批准。 |  |
| b_completion | receive; custody; checkout; residual | 任何完整零售服务声明前，须完成并签署来源/阶段矩阵，覆盖建筑主体/装修/照明/风机、货架/搬运/结账资产、ICT/网络、支付后台、安防摄像/留存、行政、清洁、资本制造/安装/维护/退役及全部必要运输，另含外层运输包装制造/首次使用/入场责任。每个实际同质对象/服务/材料/载体均须有具名双语原子卡、真实过程/方向/类型、流属性/单位、数量、协议、原向量及所含阶段排除项，并在声明完整前同步。经签署且完整的真实整包可按实测分母和实际范围保留整体；去重依据是组分事件/时间/对象重叠，而非供应商编号不同。执行 a_shared/a_assets/a_digital/a_transport/a_cleaning/a_carriers/a_completion。缺实际来源或条件未知均阻断完整性，不允许下游自行选择方法。 |  |
| b_native_source | all inventory rows | 来源 g 是制造商/配置/批次/阶段/时期的原始事实，不是最终服务池 h。保留原始 A_gr、其原生分母 D_g 与实际责任活动 X_gh 的物理单位，逐交换 r 恢复再归 h；禁止把当前 Q、别处案例质量、标称功率或另一个型号当原生分母。实际全量、已归一化向量和已精确归 h 的量互斥，按 a_native/c_native 执行。每个原包、供电、材料、资产、服务、运输及处理原实例须有实际原生背景、包含阶段和所缺归属证据；一个 Count 或电力身份不证明任意实物。任何新增卡有其自身同过程协议；cp_support 仅是 custody 矩阵视图，不能给 receive/residual 行冒充采集协议。 |  |
| b_execution | retail_service; failed_pack; supplier_sealed; external_sealed; external_opened; kit_waste; carton_waste; wrap_waste | 商品实物台账和 S/F/T/O 原制造责任双账独立。逐事件记录收货、交付、实际退回、再入库、返工、拒收、重新发运及各状态的切换；退款/撤销无实物移动不造物流。相同原序列号再入库不制造第二整包或第二成功服务；已发生的保管、电力、支付、运输、检测、返工和处理保持原事件原量，不因退货/信用抵消。未接受/退回废物是原 J 库存/往返移动，不等于已经完成处理。废物流卡仅输出唯一实际最终接收且完整处理边界可核对的同状态载体 C_carrier；只发出后拒收/未处理/仅部分处理不得虚构完整处理，须保留实际已执行阶段的独立原子量并将剩余状态标未决。J 为相同实际废物库存的 W 台账视图，J_open=W_open、J_close=W_close；按 c_waste 的原始字段独立核对库存与直接最终处理进入量，不以净发运数掩盖往返活动。前使用损坏/丢失/报废仍承担原商品或耗材制造/入场责任；未知来源、未知责任或正量零产出子群不作零、不删。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| receive | 接收原始整包 | required | 全部原来源含零销售 | 来源责任 | 每参考流 |
| custody | 密封保管与门店支路 | required | 完整保管/空闲期间 | 运行核心与补齐矩阵 | 每参考流 |
| checkout | 交付与最终验收 | required | 全部尝试和更正 | 参考零售产出 | 每参考流 |
| residual | 退回/留存及实际终端载体 | conditional | 任何实际退回/留存/外运；否则须签署不存在；未知阻断完整性 | 实物附属输出与处理 | 每参考流 |

### 过程：收货（`receive`）

#### 输入

##### 产品流

###### 固态小型台式电脑原厂完整零售包（`failed_pack`）

承担 F 生产负荷的原来源完整供应商整包当量输入，含实际匹配供电附件与原零售包装；不是第二次实物收货。只允许一种同质原始配置/向量。各原来源行保留实际匹配向量；若型号/BOM/制造范围不同，量化使用前须增设独立具名输入卡，不得将汇总个数乘一个异质向量。

- 选定流：固态小型台式电脑原厂完整零售包
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_F/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_receiving`
- 来源：`apple-mini-spec`

### 过程：密封保管（`custody`）

#### 输入

##### 产品流

###### 交流电（`store_ac`）

实际门店收货、保管和结账支路的实测供电；本行不意味着开箱或通电使用密封商品。使用点电压/供应方未特指的流身份须另行匹配供电背景。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 / MJ
- 数量规则：E_MJ/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_electricity`
- 来源：

### 过程：结账与交付（`checkout`）

#### 输出

##### 产品流

###### 验收合格密封固态小型台式电脑原厂整包零售服务（`retail_service`）

服务产出为一个不同原序列号密封完整配置的最终有效验收；实际序列号责任及后续撤销决定 Q。不将计算性能或软件授权作为独立参考流。

- 选定流：验收合格密封固态小型台式电脑原厂整包零售服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_checkout`
- 来源：`ghg-product2011`

### 过程：剩余去向（`residual`）

#### 输出

##### 产品流

###### 实物交付供应商的密封固态小型台式电脑完整包（`supplier_sealed`）

完整退供包实际跨门店门交付，与持续 T 背景责任分别举证。本实物附属输出不再次表征制造。

- 选定流：实物交付供应商的密封固态小型台式电脑完整包
- 流属性/单位：物品数量 / Item(s)
- 数量规则：physical_handover_count/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fates`
- 来源：

###### 无有效验收但外部留存的密封固态小型台式电脑完整包（`external_sealed`）

实际接收方在服务失败/撤销后仍留存完整密封包；计量接收方/状态，不自动作废物。背景按 c_source 保留 F 或签署的 T。

- 选定流：无有效验收但外部留存的密封固态小型台式电脑完整包
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sealed_retained_count/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fates`
- 来源：

###### 无有效验收但外部留存的已开封固态小型台式电脑完整套件（`external_opened`）

已开封实际完整套件仍含原主机、匹配供电附件和包装，接收方具名并记录状态/使用史；不得计为密封产出。缺件/拆件须按 b_components 扩展。

- 选定流：无有效验收但外部留存的已开封固态小型台式电脑完整套件
- 流属性/单位：物品数量 / Item(s)
- 数量规则：opened_complete_retained_count/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fates`
- 来源：

##### 废物流

###### 含匹配供电附件与零售包装的废弃固态小型台式电脑原始完整套件（`kit_waste`）

直接称量实际完整终端载体，含实际内含电池及受损/开封状态。仅在有签署接收与匹配完整载体处理时接纳；相同套件不得再计组分废物/制造流。 数量仅取 b_execution/c_waste 的唯一实际最终接收完整处理进入量 C_carrier；总外运、拒收/退回及部分已处理阶段独立保留，不得虚构完整处理。

- 选定流：含匹配供电附件与零售包装的废弃固态小型台式电脑原始完整套件
- 流属性/单位：质量 / kg
- 数量规则：D_kit/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fates`
- 来源：

###### 原零售包之外的废弃瓦楞运输纸箱（`carton_waste`）

实际唯一最终接收且进入完整处理的外层瓦楞运输纸箱载体净质量；若该载体接收真实标签/胶带则保留其中；排除 failed_pack/kit_waste 内的原零售盒及单独外运 PE 膜。 数量仅取 b_execution/c_waste 的唯一实际最终接收完整处理进入量 C_carrier；总外运、拒收/退回及部分已处理阶段独立保留，不得虚构完整处理。

- 选定流：原零售包之外的废弃瓦楞运输纸箱
- 流属性/单位：质量 / kg
- 数量规则：D_carton/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fates`
- 来源：

###### 废弃聚乙烯运输缠绕膜（`wrap_waste`）

入场搬运后实际单独外运的聚乙烯缠绕膜载体；核实真实聚合物/状态与接收方。留在另一已计量载体中的膜须从本行排除。 数量仅取 b_execution/c_waste 的唯一实际最终接收完整处理进入量 C_carrier；总外运、拒收/退回及部分已处理阶段独立保留，不得虚构完整处理。

- 选定流：废弃聚乙烯运输缠绕膜
- 流属性/单位：质量 / kg
- 数量规则：D_wrap/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fates`
- 来源：

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_pool | all inventory rows | 预先固定同一配置、场址、接收门范围及观察期间服务池，保留全部失败、闭店、空闲和零销售子批。Q 为截止时最终有效合格验收的不同原序列号数；同序列号再次验收只计一次，实际验收撤销即使无实物退回也须取消有效状态，验收仍有效的财务调整不取消。Q=0 明确不可归一化，保留原始负荷，不得删除或为方便而事后合并。迟到退货以真实事件日期替换原池版本的 Q、F/S/T/O 与全部分子，不重复计入新批次。 | ghg-product2011 |
| a_shared | store_ac | 优先计量互斥支路电量。父表包含子表时仅扣除一次；独立表之间不得相减。将剩余实测 kWh 来源池分为设备活动、设备预约空闲/固定及场所固定组分，完整合计须与父表相符；不得相加不同量纲的驱动量。活动设备用日志中实际占用设备秒数；其空闲/固定池用覆盖全部受益方（含失败/空置预约）的实测预约设备秒数。照明/风机/场所池按互斥供给面积 m2×实际时长 h 分配给全部受益方并含空置预约。每个来源 c、服务池 h 使用 w_c_h=d_c_h/sum_all_h(d_c_h)，E_h=sum_c(E_c*w_c_h)。有正来源但总驱动量为零或未知时阻断完整性。保留闭店时段，并排除供应商已包含的数字模块电量。 | ghg-product2011 |
| a_assets | custody; checkout; residual | 对每个实际同质资产型号/BOM/阶段向量 V_a，在其原始受益服务池采集 e_recorded_a_h：结账/ICT/搬运设备及动力照明/风机装置分别按各同质型号/来源池的实测预约设备小时；建筑主体/无动力固定结构/货架在独立同单位来源池中按受供面积 m2*h；可复用擦拭资产为实际清洁面积 m2。按相同单位定义有证据的预计寿命暴露 L_a，f_a_h=e_recorded_a_h/L_a，累计份额不得超过1；标称寿命或预计暴露不得替代实测分子。退役时 E_actual_a=sum_all_h(e_actual_a_h) 覆盖全部历史受益方，f_final_a_h=e_actual_a_h/E_actual_a。每次寿命/向量修订均以 delta_a_h=f_new_a_h*V_new_a-f_old_a_h*V_old_a 替换全部历史记录。剩余份额只作核对，不得代替暴露变化后的重算。区分发运门制造、安装、维护事件和退役；整包已含阶段须排除重复模块。由原商品转为演示资产时，将同一原始 V_s 转至 T 与资产台账，不得全额 F 加新增制造；拆除原包装与全部资产运输遵循相同的版本化历史份额。 |  |
| a_digital | custody; checkout | 互联网供应商区间 i 保留唯一实际起止、sourceh_i 及全部预约端点连接秒数 r_i_h；n_i_h=sourceh_i*r_i_h/sum_all_h(r_i_h)，包括失败/空置预约。区间不得重叠或再次作为另一活动/空闲/固定来源小时。一笔支付授权或行政批处理事件 j 只保留一次；按其互斥行的实测处理秒数 p_j_h=t_j_h/sum_all_h(t_j_h)，sum_h(p_j_h)=1，将该事件向量分配一次。互联网接入不能涵盖无关后台处理。摄像原捕获映射按带时间戳的实际视场内受益方占地面积×覆盖时长建立，区时互斥、覆盖全部受益方/空置预约，冻结原始映射/版本；对每个原捕获区域/区间 i，camera_fraction_i_h=(capture_area_m2_i_h*capture_duration_h_i_h)/sum_all_h(capture_area_m2_i_h*capture_duration_h_i_h)。将其捕获来源向量按该份额分配一次；retention_source_i_h=(captured_bytes_i*retention_h_i)*camera_fraction_i_h，使用原映射，不随后续销售/留存重新分配。采集真实字节和时长；1GB=10^9字节，1GiB=2^30字节。范围未知或有正来源但驱动量为零时阻断补齐。只有证据已归至精确最终责任方/原池/版本时才免责任分配；仅有供应商区间/货件分配不足以免除。 |  |
| a_transport | receive; custody; checkout; residual | 保留行程/路段 c -> 实际货件/材料/资产 s -> 最终责任方/原池/版本 h。载货来源 q_c 仅用一种有证据的约束容量：确认质量约束时用实际 m_s/sum(m_s)，确认体积约束时用 v_s/sum(v_s)，并保留实测毛重/占用体积与车辆装载证据；约束未知或为其他类型时须审查，并阻断完整使用。空驶返程来源与静止怠速来源分别保留正量，按实测预约容量*h、真实空驶/怠速时长及全部受益方分配；距离为零不能抹去怠速燃料。q_h=sum_c_s(q_c*w_c_s*owner_s_h)。供应商已归至货件的 q_c_s 只免 w；已归至精确最终责任方/原池/版本的来源才免 owner。商品接收门入场运输按原 S/F/T/O 分责：服务只含 F 入场一次，S 随独立 GOODS，T/O 保留来源责任。首次使用耗材（含尚未纳入供应商范围的外层运输包装）与资产/维护/退役运输分别遵循原责任份额；资产运输修订须覆盖全部历史受益方。排除原供应商/制造/处理整包已含运输。 | ghg-product2011 |
| a_cleaning | custody; residual | 补齐实际清洁时，首先对每项实际完整制剂输入、入场供水、可复用布/型号和实际湿废物载体建立独立卡。按供应商批次、原始实测净制剂 m_b kg 与发运门制造向量 V_b 固定每个同质原制剂来源 b。V_b/m_b 为其 kg 基准背景；签署来源范围须明确是否已含原瓶/盖/标签制造，未含包装须有自身实际来源卡且不得重叠。从首次使用至最终处置，保留原来源及全部历史受益服务池。每个截止/版本 v 的原来源守恒为 m_b=sum_j(M_b_j_v)+confirmed_missing_b_v+signed_source_residual_b_v。M_b_j_v 是按实际最终状态和原责任方分类的互斥原制剂来源 kg：累计已用外排、泄漏外排、冲洗液原来源外排、外运容器残留、实测其他最终外排，以及当前使用中留存、当前已开封或受损残留、从未使用且完好原厂密封库存、未用退供和未用继续转移。留存未用来源即使已开封也可保持未分配；运行状态与未分配/首次使用责任方是独立记录字段。外排总量自原收货起累计，暂存状态使用当前实测库存；不得每期丢弃早期外排，也不得将已用->冲洗/留存等中间状态重复计入。每次新事件或更正替换受影响原状态/版本，保留来源 ID 与此前全部事件 ID；修订全部受影响历史责任记录，不重新向当前期间收费。制造/入场责任执行 c_clean_source。不得把新增冲洗水/污物算为制剂 kg。入口供水已排除内部复用，不得再次扣除。直接完整液体外运质量为实测温度/组成下 V_discharge*rho 或净称重，不能从直接外运量再扣库存/蒸发。完整湿布/容器/液体载体须有接收方接受实际组分及匹配处理边界；分别外运载体互斥。实际去向未知或来源残差未决均阻断完整性。仅在实测物种/路径/外部介质明确时增设真实排放卡；内部空气和产品标签均不能建立环境排放。 |  |
| a_carriers | kit_waste; carton_waste; wrap_waste | 保留三个独立层级：实际同状态载体/货件总量 -> 载体内原始来源 s -> 最终责任方/原池/版本 h。使用互斥 direct_exact 或 source_share 模式。direct_exact 中，allocated_i_h=exact_owner_net_kg_i_h，即已举证归至该精确原来源及最终责任方/原池/版本的实测净 kg，不得再乘来源或责任份额。source_share 中，a_i_s=measured_source_origin_same_state_kg_i_s/sum_all_s(measured_source_origin_same_state_kg_i_s)，sum_s(a_i_s)=1，全部原来源 kg 之和须与实际 gross_kg_i-tare_kg_i 对账。随后 allocated_i_h=(gross_kg_i-tare_kg_i)*a_i_s*owner_s_h。供应商仅分至载体/货件总量，不能免去 a_i_s：载体可能含多个原来源/SKU。只有证据已归至该特定原来源时，才可用 provider_source_net_kg_i_s*owner_s_h 而不再乘 a_i_s；只有证据已归至精确最终责任方/原池/版本时，才免去已证实的责任份额。记录 provider_attribution_level 及其原来源/责任方/池/版本证据。有正量但来源/责任部分未分配或未知时，须明确保留并阻断完整性，不得默认零或将已知份额重归一化而掩盖未知。不得再乘组成比例/扣库存。实际处理须覆盖该完整载体，单独建模的来源组分不得重复其处理。已由供应商使用的外箱/膜保留原供应商来源阶段责任；拆包不创造新的首次使用或再次制造。零售商新增耗材按首次实际使用归责，未用库存/转移保留未分配来源。 |  |
| a_completion | all inventory rows | 逐项相容交换/流属性/单位补齐：保留核心原始分子 C_x_h（含 failed_pack 的 N_F 和 store_ac 的 MJ，绝非其已除分母的显示量）、直接保留外部原始模块 R_x_k_h，或将已归一化外部量 z_x_k_h 乘其有证据的原始 D_k_h 恢复。N_complete_x_h=C_x_h+sum_k(R_x_k_h)+sum_k(z_x_k_h*D_k_h)；q_complete_x_h=N_complete_x_h/Q_h，仅一次。每个原来源 ID 的原始与已归一化模式互斥。相加前按 a_assets/a_digital/a_transport 补齐尚缺最终责任分配。核实来源组分/时间/对象/阶段互斥及原版本；不得将 kg 加至 MJ、合并异质资产 Item、丢失已含 F/AC、重复 F 或把模块再除 Q 一次。报告全部缺失原子行与完整性阻断项。 这里 D_k_h 仅指已完成原生恢复及精确责任归属后，外部模块自身的原输出归一化分母；a_native 的原生 z_gr 不等于此 z_x_k_h。原生恢复所得 N_grh 只进入原始 R 分支，不能再乘 D_k_h；原始来源一旦通过链接输入表征，不能再加入同向量的环境流。 |  |
| a_native | all inventory rows | 逐原来源 g、相容交换 r 与最终受益方 h 使用互斥模式：原始总量 A_gr 及其覆盖的原生物理分母 D_g，或已按原生单位归一化 z_gr=A_gr/D_g；实际活动 X_gh 用同一物理单位。raw 模式 N_grh=A_gr*X_gh/D_g；normalized 模式 N_grh=z_gr*X_gh，绝不再除 D_g；direct_h 模式直接保留证实已精确归最终 h/原池/版本的 N_grh，绝不再乘来源/责任份额。原始 g 的全部 h 和有名持续责任/未决部分守恒至原总量；正来源配零/未知 D_g 或零/未知活动驱动阻断完整性。整包制造 D_g 为原供应商同质完整包个数，X_gh=N_F_gh；每 g 使用其自己的背景，异质包的总 N_F/Q 只是清单显示，绝不能乘单一背景。组分模式 X_gch=q_gc*N_F_gch，q_gc 和 D_gc 同单位，各原组分重构整包原向量/责任守恒；组分与整包向量无重叠。所有 N_grh 进入 a_completion，再除最终 Q_h 一次。 |  |
| a_preuse | all inventory rows | 前使用损失不得用零运行时长免除制造/入场。每个原耗材批次 g，以首次不可逆取用、使用前泄漏/失踪/报废的互斥原份额实际原生量 X_first_or_loss_gh 归至有证据的原接收/预约目的 h；未用可继续的存货/退回/转移保持具名持续原责任。按 a_native 恢复其制造/入场一次，已取用后再泄漏/清洁不重复原制造。未投用就损毁/丢失的整资产，按实际同质资产个数和原采购/部署预约责任归 h（共同采购按事前有记录的原预约同单位活动份额），原资产向量与入场由这些责任方一次承接，不冒充寿命运行暴露或另生新资产；无活动/无责任证据是未决阻断。已投用资产依 a_assets 对全部历史受益方寿命校正，不能把同一原向量同时分给前损失和在役寿命。原来源的全部实物状态/责任份额及运输同源守恒。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_receiving | receive | failed_pack | 序列号与来源台账 | source_id; original_serial; actual_part_number; hardware_revision; lot; region; seal_photo; original_BOM; contained_cell_state; N_source_s; S_s; F_s; T_s; O_s; V_s; final_owner; original_pool; pool_version; G_open; receipts; customer_returns; internal_in; gross_customer_handover; initially_accepted; never_accepted; supplier_handover; internal_out; condemnation_count; confirmed_missing_count; observed_G_close; event_id; cutoff; manufacturer; model; enclosure_material; board_memory_storage_configuration; power_supply_route; package_contents; factory_manufacturing_route; original_source_g; final_beneficiary_h; native_mode; A_gr; D_g; z_gr; X_gh; N_grh; N_F_gh; component_c; q_gc; A_gcr; D_gc; z_gcr; X_gch; N_F_gch; N_gcrh; source_unit; source_scope_version; included_stages; source_applied_level; reentry_event_id; rework_event_id; rejected_event_id; redispatch_event_id; state_before; state_after; performed_stage_id; X_first_or_loss_gh; receiving_reservation_purpose_h; original_reserved_activity; precommission_asset_count; commissioning_event_id; preuse_loss_event_id; S_sh; F_sh; T_sh; O_sh; N_F_h; Q_h | 收货责任人逐个扫描实际序列号/批次，记录完整原厂整包和变化状态，必要时独立称量来源/运输包装；供应商签署的制造发运向量及入场阶段图须与实际配置相符。两端截止时盘点个数，追踪每个原来源的退货/再售。 逐原来源收集原生总量/分母/活动及全部h，保留组分原生向量与整包重构、实物再入库/返工/拒收及已执行阶段；校准与供应商签署范围核对后逐实例计算。 | 个数及独立 kg 证据 | 逐事件及两个截止点 | 完整原池及迟到更正 | 收货区及原供应商门 | 每参考流 | 签署序列号个数/BOM/向量边界；称重时保留秤校准；责任人与复核人签名 |
| cp_checkout | checkout | retail_service | 验收台账 | original_serial; acceptance_event; final_valid_serials; revocation_event; physical_return_event; financial_only_event; gross_customer_handover; initially_accepted; never_accepted; cutoff; pool_version; actual_site; mixed_assortment; seal_state; power_on_history | 结账责任人核对序列号/配置、原厂封条及供应商收货证据中的完整所列包内容；实际交付与合格验收独立于付款记录。不得将开箱/通电检查当作密封验收。分别审计迟到验收撤销与实际退回。 | 个数 | 逐次尝试及截止复核 | 整个声明服务池含失败尝试 | 具名实际混合品类门店交付点 | 每参考流 | 带时间戳验收/退回台账、实际门店品类与未运行证据；收银责任人/复核人 |
| cp_electricity | custody | store_ac | 实测电量与驱动区间 | circuit_id; source_id; start; end; E_kWh_c; meter_unit; parent_contains_child; occupied_equipment_seconds; reserved_equipment_seconds; served_area_m2; duration_h; d_c_h; w_c_h; provider_included_scope; original_pool; pool_version | 计量互斥的收货/保管/结账供电支路，含空闲/闭店时段；操作人绘制父/子边界并记录每个实际受益预约/供给区域。另记供电地区/电压/供应方；核对表计校准、时钟同步与完整来源对账。 | kWh；设备秒；m2*h | 连续区间数据及期间对账 | 全池含零销售/空闲 | 实际场址具名支路 | 每参考流 | 表计校准/单位记录、支路图、全受益方驱动日程、设施责任人 |
| cp_fates | residual | supplier_sealed; external_sealed; external_opened; kit_waste; carton_waste; wrap_waste | 接收方状态与终端货件台账 | event_id; original_serial; actual_recipient; actual_state; physical_handover_count; sealed_retained_count; opened_complete_retained_count; gross_kg; tare_kg; carrier_type; carrier_mode; attribution_level; measured_source_origin_same_state_kg_i_s; a_i_s; owner_s_h; source_id; final_owner; original_pool; pool_version; carrier_state; receiver; consignment_id; W_open; generated_kg; received_waste_kg; dispatched_kg; internal_waste_transfer_kg; confirmed_waste_missing_kg; observed_W_close; condemnation_count; generated_kit_kg; provider_attribution_level; provider_original_source_id; provider_final_owner; provider_original_pool; provider_pool_version; provider_source_net_kg_i_s; exact_owner_net_kg_i_h; unknown_source_origin_kg; unknown_owner_kg; C_carrier; final_acceptance_id; executed_stage_id; treatment_start; treatment_completed; rejected_kg; returned_kg; redispatched_kg; J_open; J_close; reentry_event_id; state_before; state_after | 退货责任人逐件记录实际接收方与密封/开封完整套件状态。废物责任人用经校准秤及实测皮重直接称量每项实际外运同状态完整载体，将外层瓦楞纸箱及 PE 薄膜与原零售包区分。接收方签署实际组分/内含电池状态及处理/运输边界。不得默认废物分类，单有许可证不构成接收。 逐原载体核实最终接收、实际处理开始/完成和已执行阶段；拒收/退回/重发保持总量实物流转与独立J库存，未处理/部分处理不形成完整处理卡；实际运行量不会因退货抵消。 | 个数；独立 kg | 逐状态/事件/货件及截止 | 原池及后续接收方更正 | 门店退货/暂存废物区及具名接收方门 | 每参考流 | 秤/皮重校准、签署交接单、接收方处理模型、个数-kg事件图；废物责任人 |
| cp_support | custody | store_ac | 强制补齐来源台账 | source_id; stage; object_model; actual_BOM; original_unit; original_denominator; mode; source_boundary; included_stages; provider_included_scope; final_owner; original_pool; pool_version; e_recorded_a_h; L_a; e_actual_a_h; E_actual_a; V_old_a; V_new_a; f_old_a_h; f_new_a_h; sourceh_i; interval_start; interval_end; endpoint_id; r_i_h; t_j_h; event_line_id; capture_area_m2; capture_duration_h; capture_area_m2_i_h; capture_duration_h_i_h; captured_bytes_i; retention_h_i; capture_map_version; captured_bytes; retention_h; trip_c; segment_c; q_c; w_c_s; owner_s_h; attribution_level; m_s; v_s; capacity_constraint_evidence; reserved_capacity; empty_duration_h; idle_duration_h; formulation_source_kg; final_source_state; gross_kg; tare_kg; V_discharge; rho; measured_temperature; C_x_h; R_x_k_h; z_x_k_h; D_k_h; Q; absence_register; formulation_source_id; original_supplier_lot; m_b; V_b; I_b; source_scope_version; packaging_included_scope; original_receipt_date; cutoff_version_v; source_event_id; source_portion_id; state_before; state_after; original_owner; owner_assignment_status; M_b_j_v; cumulative_export_origin_kg; current_retained_origin_kg; unused_supplier_return_origin_kg; unused_transfer_origin_kg; confirmed_missing_b_v; signed_source_residual_b_v; virgin_first_use_withdrawal_kg; irreversible_pre_use_loss_kg; unused_condemnation_kg; g_first_b_h; G_first_b_h; f_b_h; f_old_b_h; f_new_b_h; V_old_b; V_new_b; actual_event_date; prior_source_version; manufacturer; model; enclosure_material; board_memory_storage_configuration; power_supply_route; package_contents; factory_manufacturing_route; original_source_g; final_beneficiary_h; native_mode; A_gr; D_g; z_gr; X_gh; N_grh; N_F_gh; component_c; q_gc; A_gcr; D_gc; z_gcr; X_gch; N_F_gch; N_gcrh; source_unit; source_applied_level; reentry_event_id; rework_event_id; rejected_event_id; redispatch_event_id; performed_stage_id; X_first_or_loss_gh; receiving_reservation_purpose_h; original_reserved_activity; precommission_asset_count; commissioning_event_id; preuse_loss_event_id | 设施/IT/财务/物流责任人共同采集 a_assets/a_digital/a_transport/a_cleaning/c_clean_source 的原始记录，使用经校准表计/秤、同步事件时钟、实测空间/时间与供应商组分边界。本 custody 视图保留来源矩阵；每个新增原子卡须有匹配单过程视图，不得用多过程协议单元格。原始量保留原单位；作者须在完整性前增设双语卡并重算。  使用经校准质量记录采集原净制剂 kg、逐原来源份额/状态/责任转换及全部历史首次使用事件；以原收货对账累计外排、当前库存、确认损失与未决残差。 逐原来源收集原生总量/分母/活动及全部h，保留组分原生向量与整包重构、实物再入库/返工/拒收及已执行阶段；校准与供应商签署范围核对后逐实例计算。 | 每个同质来源实际单位；秒；m2*h；字节*h；kg；m3 | 逐事件/区间；每次寿命版本及最终退役 | 全部原始历史受益方与观察期间 | 实际门店及供应商/后台/运输/接收边界 | 每参考流 | 签署矩阵、校准、原模型、全受益份额、历史替换差额与复核证据 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_accept | retail_service | Q=count_distinct(final_valid_serials)；仅当 Q>0 时产出=Q/Q。有效集合已完成更正，不得再次减去撤销 ID。 | final_valid_serials; original_serial; acceptance_event; revocation_event; physical_return_event; financial_only_event; cutoff; pool_version; cp_checkout | 一项验收合格零售服务 |  |
| c_goods_balance | failed_pack | 仅商品个数平衡：G_close=G_open+receipts+customer_returns+internal_in-gross_customer_handover-supplier_handover-internal_out-condemnation_count-confirmed_missing_count；signed_goods_residual=observed_G_close-G_close。gross_customer_handover 由互斥的 initially_accepted 和 never_accepted 出库组成。无实物移动的撤销不是第二次出库。报废将商品转为暂存废物，外运不得再次扣商品。 | G_open; receipts; customer_returns; internal_in; gross_customer_handover; initially_accepted; never_accepted; supplier_handover; internal_out; condemnation_count; confirmed_missing_count; observed_G_close; original_serial; event_id; cp_receiving | 独立商品个数对账 |  |
| c_source | failed_pack | 原商品来源 s 对应事实来源 g：N_source_s=sum_all_h(S_sh+F_sh+T_sh+O_sh)，S_s/F_s/T_s/O_s 各为其全部 h 总和。当前数据集 h 的 N_F_h=sum_s(F_sh)，F_sh=N_F_gh，显示 N_F=N_F_h、Q=Q_h，failed_pack=N_F_h/Q_h。h 是有证据的最终责任方/原池/版本，不将一个来源总 F 错当每个 h 的 F。原 F 包当量与实际退回/接收个数和废物 kg 独立。无有效服务的外部留存保留原 h 的 F，除非签署持续 T 责任；b_goods/a_native 保留每个 g 自己的每包 V_s 及原入场责任。 | N_source_s; S_s; F_s; T_s; O_s; V_s; source_id; original_serial; final_owner; original_pool; pool_version; Q; cp_receiving; S_sh; F_sh; T_sh; O_sh; N_F_h; Q_h; original_source_g; final_beneficiary_h; N_F_gh | 每参考流的原始整包生产输入 |  |
| c_energy | store_ac | E_MJ=3.6*sum_c(E_kWh_c*w_c_h)；store_ac=E_MJ/Q。按 a_shared 分配完整实测来源池，不得从额定功率、CPU性能或内存/SSD容量推算用电。 | E_kWh_c; circuit_id; parent_contains_child; occupied_equipment_seconds; reserved_equipment_seconds; served_area_m2; duration_h; d_c_h; w_c_h; Q; cp_electricity | 每参考流分配实测 MJ |  |
| c_custody | supplier_sealed; external_sealed; external_opened | 每项附属输出量=sum(其所述接收方/状态的实际独立实物事件个数)/Q。退供交付、外部密封留存和外部已开封完整套件留存的事件/状态记录互斥。背景 T/F 标签不创造实物流转；具有已验收服务的顾客实物交付只在原始结账台账记录。 退供卡计真实独立交付事件；两项外部留存卡是在原唯一交付事件上的截止状态归属视图，不是后来开箱/复查再造一次移动。每个原事件在同一版本只进入一个留存状态；跨截止只替换原事件状态，不重复累计外部留存次数。 | event_id; original_serial; actual_recipient; actual_state; physical_handover_count; sealed_retained_count; opened_complete_retained_count; Q; cp_fates | 每参考流实物附属输出个数 |  |
| c_waste | kit_waste; carton_waste; wrap_waste | 逐唯一原事件和载体状态，仅已实际最终接收并有完整处理范围的 C_carrier 依 a_carriers 作来源/最终h归属；D_carrier=sum(仅最终接收C_carrier的allocated_i_h)，D_kit/D_carton/D_wrap 分别对应 kit/carton/wrap，数量=D_carrier/Q。直接 C 净 kg 不扣库存/复用；独立保留全部 gross dispatch、拒收/退回/重新发运和 J 台账。按 b_execution 对账废物：W_close=W_open+generated_kg+received_waste_kg-dispatched_kg-internal_waste_transfer_kg-confirmed_waste_missing_kg，signed_waste_residual=observed_W_close-W_close；received_waste_kg 包含实际废物退回，dispatched_kg 为总实物外运。报废个数通过事件联系 generated_kit_kg，Item(s) 不等于 kg。保留部分已执行处理阶段，未知/未处理不虚构完整 C 或环境去向。 | gross_kg; tare_kg; carrier_type; carrier_mode; attribution_level; measured_source_origin_same_state_kg_i_s; a_i_s; owner_s_h; source_id; final_owner; original_pool; pool_version; carrier_state; receiver; consignment_id; C_carrier; final_acceptance_id; executed_stage_id; treatment_start; treatment_completed; rejected_kg; returned_kg; redispatched_kg; W_open; generated_kg; received_waste_kg; dispatched_kg; internal_waste_transfer_kg; confirmed_waste_missing_kg; observed_W_close; condemnation_count; generated_kit_kg; event_id; Q; cp_fates; provider_attribution_level; provider_original_source_id; provider_final_owner; provider_original_pool; provider_pool_version; provider_source_net_kg_i_s; exact_owner_net_kg_i_h; unknown_source_origin_kg; unknown_owner_kg | 实际最终完整处理进入 kg 和独立类型化废物库存核对 |  |
| c_clean_source | custody; residual | 对每个原制剂来源 b，g_first_b_h 为新分配原来源 kg = 原始未用部分首次使用取用量 + 使用前不可逆泄漏/损失量 + 未用来源报废量，以互斥事件/份额 ID 记录；取出后再泄漏或冲洗的部分不得再次进入 g_first。G_first_b_h=sum_original_history(g_first_b_h)；f_b_h=G_first_b_h/m_b，sum_all_h(G_first_b_h)<=m_b。其余未分配未用库存/退回/转移保持原制造/入场责任并具名持续责任方。实际制剂产品输入为 G_first_b_h/Q kg，背景为 V_b/m_b；等价原始制造负荷 f_b_h*V_b 仅作计算核对，绝非另一输入或第二次乘数。原入场来源 I_b 遵循同一 f_b_h，除非证据已归至精确最终责任方/原池/版本；运输仅分至货件时不能免除此责任份额。复用/留存/冲洗衍生物保留首次使用责任方，不重复制造/入场。来源质量/向量/责任更正时，以 delta_b_h=f_new_b_h*V_new_b-f_old_b_h*V_old_b 替换全部受影响历史分配，并类似替换入场来源，记录实际事件日期和原版本。最终来源状态守恒执行 a_cleaning，不得只做当前期间平衡。全部原始制造/入场分子进入 a_completion 后只除一次 Q。 | formulation_source_id; original_supplier_lot; m_b; V_b; I_b; source_scope_version; packaging_included_scope; original_receipt_date; cutoff_version_v; source_event_id; source_portion_id; state_before; state_after; original_owner; owner_assignment_status; M_b_j_v; cumulative_export_origin_kg; current_retained_origin_kg; unused_supplier_return_origin_kg; unused_transfer_origin_kg; confirmed_missing_b_v; signed_source_residual_b_v; virgin_first_use_withdrawal_kg; irreversible_pre_use_loss_kg; unused_condemnation_kg; g_first_b_h; G_first_b_h; f_b_h; f_old_b_h; f_new_b_h; V_old_b; V_new_b; actual_event_date; prior_source_version; source_id; final_owner; original_pool; pool_version; Q; cp_support | 原制剂制造/入场分子及持续来源守恒 |  |
| c_extension | all inventory rows | 执行 a_assets/a_digital/a_transport/a_cleaning/c_clean_source，cp_support 仅作为原始 custody 来源矩阵证据；每个新增实际原子交换须按 b_native_source 建立自身同过程协议视图，cp_support 不能充当 receive/residual 行协议。最终汇总执行 a_completion，记录原来源为原始或已归一化模式；同一来源不得同时进入两种模式。 | e_recorded_a_h; L_a; e_actual_a_h; E_actual_a; V_old_a; V_new_a; f_old_a_h; f_new_a_h; sourceh_i; r_i_h; t_j_h; capture_area_m2; capture_duration_h; capture_area_m2_i_h; capture_duration_h_i_h; captured_bytes_i; retention_h_i; captured_bytes; retention_h; trip_c; segment_c; q_c; w_c_s; owner_s_h; attribution_level; m_s; v_s; reserved_capacity; empty_duration_h; idle_duration_h; formulation_source_kg; final_source_state; C_x_h; R_x_k_h; z_x_k_h; D_k_h; source_id; final_owner; original_pool; pool_version; Q; cp_support | 相容的补齐原始分子及一次共同归一化 |  |
| c_native | all inventory rows | 按 a_native 逐来源 g/交换 r/最终 h 恢复原生量。raw: N_grh=A_gr*X_gh/D_g；normalized: N_grh=z_gr*X_gh；direct_h: N_grh 为已证精确归 h 的实际量，三模式互斥。制造整包 X_gh=N_F_gh；组分 X_gch=q_gc*N_F_gch，组分原生 N_gcrh=A_gcr*X_gch/D_gc 或 z_gcr*X_gch。每个 g 的真实原生单位、分母、责任活动、所含阶段、历史受益/未决部分须完整核对；相容原始 N 相加后按 a_completion 仅除 Q_h 一次，不能把背景向量既作为输入又作为额外环境流。 | original_source_g; final_beneficiary_h; native_mode; A_gr; D_g; z_gr; X_gh; N_grh; N_F_gh; component_c; q_gc; A_gcr; D_gc; z_gcr; X_gch; N_F_gch; N_gcrh; source_unit; source_scope_version; included_stages; source_applied_level; Q; cp_receiving; cp_support | 相容原生量的最终受益分子；一次最终Q |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| dq_identity | all inventory rows | 未绑定流身份逐行保持未核实。量化完整使用前须取得官方直读原响应及匹配哈希回执、观察状态、双语名/限定信息、类型、流属性/单位链与介质，再匹配实际供应/处理背景。个数/单位支持不能建立服务或整包身份。AC 历史身份不能建立当前供电技术或地区。 | 原始记录、签署完整性矩阵与双语解析/实读审计 |
| dq_quantities | all inventory rows | 必须有实际现场证据、全池覆盖、采集责任人、带日期的场址/期间、校准与签署对账。原厂规格仅为配置证据：不得据此推定实际批次 BOM、实测质量/能量、量化 LCI、环境信用、安全/合规批准或各仓普遍库存。未知必须明确保留，不得编造范围/默认值/因子。 | 原始记录、签署完整性矩阵与双语解析/实读审计 |
| dq_completion | receive; custody; checkout; residual | 在 b_completion 矩阵、全部实际新增原子卡/协议、签署的无燃烧/制冷剂适用性、接收处理及 a_completion 来源对账完成前，报告部分核心及缺失模块。没有完整设备/期间证据的存在/不存在勾选不足以证明。双语审计须涵盖实际解析字段、来源用途、规则范围、Inputs、单位、否定与例外。 | 原始记录、签署完整性矩阵与双语解析/实读审计 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_accept | retail_service; failed_pack | 配置/地区/料号/封条/未用状态或实际混合门店交付未知时，拒绝同质密封服务适用性；改变状态的退回保留为明确实物去向，绝不计为密封产出。校验最终有效不同序列号集合、实物交付互斥分区、类型化商品/废物平衡、S/F/T/O 守恒及 Q=0 失败。 |  |
| v_sources | all inventory rows | 逐卡核查原始总量 -> 固定归属 -> 一次 Q；协议过程/flow_role 须包含该行。不得从通用 AC 身份取得背景因子；不得漏 F 或重复 S；直接外运与有符号残差保持独立。非零未解释残差、废物失踪、组分责任变化或未知接收方/供应商范围均阻断完整结果。 |  |
| v_completion | all inventory rows | 完整服务结果须通过 b_completion 与 a_completion，包含全部历史资产替换、全受益数字/空间驱动量、空驶/怠速运输来源、完整实际处理与精确来源阶段去重。候选元数据/中文对齐及机械投影通过，均不建立科学、翻译审查或发布批准。 |  |
| v_class_native | all inventory rows | 核查 b_scope/b_strata 的真实功能、材料/配置、制造与密封现场渠道，不因品牌、商家或料号直接准入；逐 g/h 原生A/D/X及组分互斥重构、全历史受益/开放责任守恒，按 a_native/c_native 一次最终Q。核查 b_execution 双账、真实处理C与原始总往返/已执行阶段；前使用损失不得漏制造/入场，正来源零Q或未知分母不得删或默认为零。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 部分增量零售服务前景数据集 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 同一准入产品类、每数据集一个实测同质配置/原包/现场渠道；执行 b_completion/a_completion 后方可完整服务；独立 GOODS 可加 S 一次 |
| excluded_use | 整个 CPC 叶类；独立软件/下载/授权；计算服务；产品碳中和或安全声明；以部分核心作完整经营比较 |
| required_metadata | b_scope; b_strata; b_channel; Q; 原来源g/最终h/原生A_D_X; 原池/版本; S/F/T/O; 来源/阶段边界; 实际BOM与身份; 双账/已执行阶段 |
| required_quality_disclosure | 部分范围/缺失模块；未绑定行；未知项；类型化平衡残差；全受益/寿命更正覆盖 |
| update_trigger | 配置/BOM/场址/路线/供应商改变；迟到退货/撤销；资产寿命修订/退役；原证据或身份改变 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc62184 | official_guidance | United Nations CPC Version3.0 subclass62184 explanatory note — https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62184 | 包含452与478商品；仅采用较窄硬件范围 |
| un-cpc452 | official_guidance | United Nations CPC3.0 group452 computing machinery — https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/452 | 计算主机属于452硬件子集的分类上下文；不扩至整个叶类或软件 |
| apple-mini-spec | standard | Apple, Mac mini(2024) Tech Specs — https://support.apple.com/en-us/121555 | 真实配置和包内容；只用于所述规格及局限，不提供量化 LCI/实际 BOM/批准 |
| lenovo-m75q-spec | standard | Lenovo, ThinkCentre M75q Gen5 PSREF, November24 2026 — https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M75q_Gen_5/ThinkCentre_M75q_Gen_5_Spec.pdf | 独立制造商小型台式机结构变型案例：工厂配置、SSD、适配器及无键鼠选项；不证明本批次整包/BOM/制造LCI/密封/非专门店准入，不导入规格数值 |
| costco-mixed-mini | official_guidance | Costco, retained Compare Products page menu — https://www.costco.com/CompareProductsDisplay?partNumbers=4000225148 | 仅用于混合商品类目菜单；不证明 Mac SKU/配置或本地可售性；实际具名场址路线须现场门槛证据 |
| ghg-product2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard(2011), chapters6,7,9 — https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅用于服务单位与细分/物理分配概念；PCR 公式为声明采集方法；不声明整套标准符合性 |
