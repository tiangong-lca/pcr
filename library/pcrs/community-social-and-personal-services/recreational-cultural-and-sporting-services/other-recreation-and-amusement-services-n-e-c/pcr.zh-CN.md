---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.other-recreation-and-amusement-services-n-e-c
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 有管理的公众海滨沙滩访问

## 1. 范围与适用性

经营方在声明的开放和值守时窗，为公众提供指定的、有管理的海滨浴场岸段游憩准入。活动覆盖就绪、实体进入可用滩面、范围内日常访客保障及可归的恢复就绪作业。救生值守及水域限制为服务条件，已适用入场者无须实际下水。其他岸上游憩和经营方所供声明浴场条件分别识别。

联合国解释性说明在 96990 明列游憩园区与海滩服务。Seaside Heights 镇政府资料描述了实际管理的滨海岸段、受保护游泳水域及季节性救生值守。准入资料列日票、周牌、季牌及合资格免费。海滩运营资料说明现场收集桶。公共事务部门分别列海滨养护、木板步道养护、建筑维护、环卫回收和其他市政单位。这些原文证实实际运营的服务，不提供实访量、实比分配、设备型号或用量定额。[unsd-cpc-recreation-beach, seaside-designated-beach, seaside-beach-access, seaside-beach-operations, seaside-public-works]

排除独立停车交通、仅木板步道游憩、游乐场、饮食零售、体育俱乐部或场馆准入、教学、导览活动及保护区准入和独立保育。同期准备及清理须为同一管理沙滩准入服务。实际共同保洁、通道和设施只归确实服务该准入的份额。独立购买的滩面人工拾捡是供方投入，按实际验收面积和移交界面关联，适用时采用库内《游憩海滩人工垃圾捡拾服务》。海滩补沙、沙丘工程、环境修复和风暴重建须分开，可证确为本准入的日常供给组件时才计。[unsd-cpc-recreation-beach, seaside-public-works, pef-physical-allocation]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.other-recreation-and-amusement-services-n-e-c |
| classification_refs | CPC 3.0 96990 其他游憩娱乐服务，较窄候选范围 |
| covered_products | 在一个指定海滨浴场岸段合格开放和值守时窗提供公众游憩准入 |
| excluded_products | 仅步道购物、独立停车交通、保护区与保育、游乐场、体育场所或教学、无值守或无管理的海滩准入 |
| representative_product | 各人每实际日期在声明岸段和日访时窗的一次合格实访 |
| production_route | 指定岸段准备、实际准入和公众活动管理、声明设施和值守、残余收集移交 |
| market_state | 核实进入实际运行的可访问岸段，同时有准入及服务条件记录 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 向合格公众提供指定且可用的实体海滩准入，具声明的值守游憩条件 |
| How much | 每个指定岸段本地日访窗中，一名合格入场者的一次交付访问 |
| How well | 要求实际实体到访、声明区可用且在救生值守及准入条件内运行。核方向、资格、岸段和重复。实际付费和免费实入用同一实物基准。 |
| How long or cycle | 个人访问从声明的本地日访窗内首次合格实体准入至离场，同窗重入属同次。就绪、入界值守、日常清理及残余交接对齐同一运营期，阶段存量可追。 |
| reference_flow_link | qualified_beach_visit |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已交付的有管理公众海滨沙滩访问 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | 件 |
| 必需限定信息 | 经营方及岸段地图, 实际本地日访窗, 方向和去重法, 付费免费实入覆盖, 值守及下水限制, 天气及关闭状态, 开放和就绪期间, 共用资产设施范围, 水和废物流向, 实访计数及清单不确定性 |

同一岸段按声明的本地日期，每人首次合格实体准入计一次。值守启动时已在滩段，只有经营方核实人在区内且当窗接受其合格准入方可计。有效季票和多日票若在不同适用日访窗实际入内方可分别计。只售票或财务验票、仅免费资格、无方向的扫描、拒绝、工作通行和仅在木板步道停留均不计。确证入内的免费访客全部纳代表覆盖核查。同窗重入包括跨不同入口，均去重。以观察出入口结合拒绝、逆向、抽样或可审计非识别匹配对账，含只用计数器的偏差。按实际运行记录结访客数，未匹配或缺测须注明，不从票量移用统一出席率。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_actual_beach_visits | qualified_beach_visit | 物品数量 | item | 以实际到访证据将每一合格人归本地访日及运营岸段，去重。值守、开关及活动受限实录约束计入条件。 |
| track_utility_branches | gate_grid, guard_radio_grid, amenity_grid, amenity_mains_water, amenity_sewer_wastewater | 按行列能量或体积 | 按行列 kWh 或 m3 | 用同期无重叠测量，包括实际饮用供水和入管废水或经证去向。按设施实际服务区分沙滩准入、步道及市政其他用途。 |
| track_assets_and_badges | access_kiosk_asset, guard_radio_asset, beach_bin_asset, paper_access_wristband | 按行列件或质量 | 按行列 item 或 kg | 耐用设备实用份额与可耗票标分开，记存量、材质与实际用途去向，发放量不等于实访。 |
| track_cleaning_activity | groomer_diesel, outsourced_manual_litter_service | 按行列体积或面积 | 按行列 L 或 m2 | 用真正作业燃料和工况或已证验收清理面积供方。自营与外购不重计。 |
| track_material_stock_and_residuals | amenity_cleaner, bin_liner, mixed_beach_waste, separated_pet_beach_waste, contracted_waste_transport | 按行列质量或货运周转量 | 按行列 kg 或 tkm | 对账供给、留存、移出及处理实量，声明干湿去皮与接收基准。运输仅在匹配供方范围时另计。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已运营的指定海滨游憩岸段，测绘入口、通道及运营窗，并明确管理职责。 |
| starting_condition_role | 滩面及设施支撑访问服务。其范围中可归实准备、日常运维及有证寿命份额纳入。 |
| product_classification_scope | 有人值守的指定海滨浴场公众游憩访问 |
| recursive_input_rule | 按实际经营、值守、准入、设施、清理和物理责任节点关联供应以及处置或回收各一次。 |
| upstream_dataset_requirement | 匹配本地公用来源及地域、实供服务、资产寿命、燃料与原料、废物流转处理及资料适用限制。 |
| disclosure | 声明运营和值守窗、限制、岸段及周边使用方、实访验证与质量、设备和能水范围、废物去向及未知项。 |

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| boundary_staffed_access | open_and_admit, qualified_beach_visit, maintain_guarded_zone | 指定可用区以实地值守时段和实体准入为证，区分通行资质与使用及实际免费。经营者全面暂停通常浴场使用或无救生服务时不适用。部分关闭只有已声明等效可用区域并确证相容条件才计。 | unsd-cpc-recreation-beach, seaside-designated-beach, seaside-beach-access |
| boundary_operator_readiness | open_and_admit, maintain_guarded_zone | 计实际开放前准备和归属常规闭后复位。分单独修理、防蚀或栖地工程、外区值守、停车及邻近业务。共用保障实际一次计。 | seaside-designated-beach, seaside-public-works, pef-physical-allocation |
| boundary_shared_amenities | serve_beach_amenities, amenity_grid, amenity_mains_water, amenity_sewer_wastewater | 实际经营供给且可归值守站、卫生间、淋浴与通行用能设施按凭据计。划步道来客、店铺及其他用方。按真实受益或分表计，留未分范围。 | seaside-public-works, seaside-designated-beach, pef-physical-allocation |
| boundary_residual_and_sanitation | collect_and_transfer, groomer_diesel, outsourced_manual_litter_service, mixed_beach_waste, contracted_waste_transport | 追本服务实际保洁、垃圾流、交易交接及接收物理边界。分步道、全镇环卫、自然滩料和独立工程或事故处置。另购人工拾捡与后续废物转运处理为独立活动，去包供和直用的重叠。 | seaside-beach-operations, seaside-public-works, pef-physical-allocation |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `open_and_admit` | 开放准入并核实管理海滩实际访问 | required | 按声明值守访窗运营并记实地合格访问，核区别和重复。计就绪及准入管理。 | 参考公众准入及访客管理 | 每参考流 |
| `maintain_guarded_zone` | 经营保护区游憩保障及实际滩面维护 | required | 记录实际值守游憩保障，分配开前、日常清理及复位。拆外包及市政作业。 | 值守运营条件和维护 | 每参考流 |
| `serve_beach_amenities` | 供应可识别的海滩访客设施 | conditional | 纳实用设施并核专属及共用方，匹配公用及排水接口。 | 设施及公用资源归属 | 每参考流 |
| `collect_and_transfer` | 岸段普通残余收集、分拣和交接 | required | 追指定日常实残及真实受纳，或记录库存延转。分其他市政及后续处理。 | 废物及材料去向 | 每参考流 |

下列卡片列出代表交换。仅按实际发生的条件采用各行，并按来源和流向确认实际单一交换。

### 过程：开放准入并核实管理海滩实际访问（`open_and_admit`）

#### 输入

##### 产品流

###### 管理海滩准入装置用到场电网电力（`gate_grid`）

实用门禁灯、扫描或收款设备按表，计相关通电准备。分毗邻步道及共表公共照明，去已含套餐供电。

- 选定流：管理海滩准入装置用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_gate_power 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_gate_power`
- 来源：`seaside-beach-access`

###### 管理海滩准入发放的纸腕带（`paper_access_wristband`）

已核采购及发放材质为纸腕带时计。记实际净发和作废量，长证和免费资质与实发材料及实访数分开。其他材质另列实际相应交换。

- 选定流：管理海滩准入发放的纸腕带
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_bands 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_bands`
- 来源：`seaside-beach-access`

###### 管理海滩准入用便携亭（`access_kiosk_asset`）

按实际识别亭体和有据寿命工况及已用就绪份额计。准入公告不能推定设备类型、寿命、配置、部件质量及覆盖。

- 选定流：管理海滩准入用便携亭
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_kiosk 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_kiosk`
- 来源：`seaside-beach-access`; `pef-physical-allocation`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

###### 已交付的有管理公众海滨沙滩访问（`qualified_beach_visit`）

一名符合者在本地指定日期窗实际进入声明可用管理滩段，一次计。实入免费人数纳入、同窗重复修正，核值守和范围条件。

- 选定流：已交付的有管理公众海滨沙滩访问
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_visits`
- 来源：`unsd-cpc-recreation-beach`; `seaside-beach-access`; `seaside-designated-beach`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

### 过程：经营保护区游憩保障及实际滩面维护（`maintain_guarded_zone`）

#### 输入

##### 产品流

###### 救生值守对讲机充电用到场电网电力（`guard_radio_grid`）

仅独立计得实充电时用，含实际支撑声明服务的活动和待机充电。去共用相同用量；适用且重要的其他车辆充电或电源另记。

- 选定流：救生值守对讲机充电用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_radio_power 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_radio_power`
- 来源：`seaside-designated-beach`

###### 管理岸段救生值守便携对讲机（`guard_radio_asset`）

用实识别对讲机、电池及设备边界，按同口径实际工况或可核有效备用占寿命。采购或合同未含实际复用退役才另列。

- 选定流：管理岸段救生值守便携对讲机
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_radio_asset 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_radio_asset`
- 来源：`seaside-designated-beach`; `pef-physical-allocation`

###### 海滩可证机械整理用柴油（`groomer_diesel`）

仅真实柴油设备及作业份额。留油单及工况、设备调度和他用。现场燃烧交换按真实及上游柴油范围一致纳入。其他燃料或电量另列真实流。

- 选定流：海滩可证机械整理用柴油
- 流属性/单位：体积 / L
- 数量规则：依据 cp_groomer 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_groomer`
- 来源：`seaside-public-works`

###### 指定滩段外购表层垃圾人工拾捡服务（`outsourced_manual_litter_service`）

确有独立合同并实交合格验收清理面积才用。链接匹配至真实交接的范围。合同已含人工保障物资和燃料不重计，下游处置责任另证。

- 选定流：指定滩段外购表层垃圾人工拾捡服务
- 流属性/单位：面积 / m2
- 数量规则：依据 cp_manual_clean 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_manual_clean`
- 来源：`seaside-beach-operations`; `seaside-public-works`; `pef-physical-allocation`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

该过程组若有实测交换，须逐一按实际流记录。

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

### 过程：供应可识别的海滩访客设施（`serve_beach_amenities`）

#### 输入

##### 产品流

###### 海滩访客设施用到场电网电力（`amenity_grid`）

仅实供设施和服务房间。按实记录该支路照明、机械或电加热水。其他供能另记。门禁或步道已含装置不重归。

- 选定流：海滩访客设施用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_amenity_power 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_amenity_power`
- 来源：`seaside-public-works`; `pef-physical-allocation`

###### 海滩访客设施市政供水（`amenity_mains_water`）

仅真实淋浴、卫生间或清洁供水净量。非饮用源、市政灌溉、存留及他用分开，海水不默认作供水资源。

- 选定流：海滩访客设施市政供水
- 流属性/单位：体积 / m3
- 数量规则：依据 cp_water 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water`
- 来源：`seaside-public-works`; `pef-physical-allocation`

###### 海滩访客设施用多表面清洁剂（`amenity_cleaner`）

按实包装产品和使用范围计净质量，必要时记录组分稀释，稀释水仅一次，核场所和保洁供方独立活动。

- 选定流：海滩访客设施用多表面清洁剂
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_detergent 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_detergent`
- 来源：`seaside-public-works`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

该过程组若有实测交换，须逐一按实际流记录。

##### 废物流

###### 海滩访客设施交污水网废水（`amenity_sewer_wastewater`）

仅确认交实际污水网或处理方的废水。分非管排水、蒸散、回用及水箱存量，实证重要直排按实际交换独立列。

- 选定流：海滩访客设施交污水网废水
- 流属性/单位：体积 / m3
- 数量规则：依据 cp_sewer 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_sewer`
- 来源：`seaside-public-works`; `pef-physical-allocation`

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

### 过程：岸段普通残余收集、分拣和交接（`collect_and_transfer`）

#### 输入

##### 产品流

###### 公众海滩耐用垃圾收集桶（`beach_bin_asset`）

用真实识别桶及实用寿命归属。记共用收集区、实更换及处理或复用。内衬耗材及处理边界分开。

- 选定流：公众海滩耐用垃圾收集桶
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_bin 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_bin`
- 来源：`seaside-beach-operations`; `pef-physical-allocation`

###### 海滩垃圾收集用聚乙烯内衬袋（`bin_liner`）

按实料及净耗库存及去皮记，分一次性和复用桶活动。外包已含内衬不重复。

- 选定流：海滩垃圾收集用聚乙烯内衬袋
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_liner 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_liner`
- 来源：`seaside-beach-operations`

###### 可归海滩废物的外包货车运输（`contracted_waste_transport`）

实际关联外运独立于已含收集处置且供方以吨公里计时用。记录实运滩废质量、实际区段及适用返程。无称量和距离时列缺或用有据相符基准。

- 选定流：可归海滩废物的外包货车运输
- 流属性/单位：货运周转量 / tkm
- 数量规则：依据 cp_waste_transport 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste_transport`
- 来源：`seaside-public-works`; `pef-physical-allocation`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

该过程组若有实测交换，须逐一按实际流记录。

##### 废物流

###### 管理海滩收集的混合生活垃圾（`mixed_beach_waste`）

按声明干湿基准计实际滩收混合净重及接收方，分步道和全镇份额，标夹带海水、砂及天然物。按收集责任，不推生成源或新料生产。

- 选定流：管理海滩收集的混合生活垃圾
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_mixed_waste 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_mixed_waste`
- 来源：`seaside-beach-operations`; `seaside-public-works`

###### 公众海滩单独收集的 PET 废瓶（`separated_pet_beach_waste`）

只用于查实所收 PET 瓶流且分流接收。实际分离的瓶盖或其他料各留真实去向。交接混收时仅列一次实物流。

- 选定流：公众海滩单独收集的 PET 废瓶
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_pet_waste 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_pet_waste`
- 来源：`seaside-beach-operations`; `seaside-public-works`

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

## 7. 分配与多功能性

| rule_id | applies_to | 规则 | 证据 | source_ids |
| --- | --- | --- | --- | --- |
| subdivide_operator_and_neighbors | open_and_admit, maintain_guarded_zone, serve_beach_amenities, collect_and_transfer | 先按岸段、接收方、责任车及工单、设施和合同直接归入真实滩面作业，再拆共同任务。海滩准入与非海滩市政单位、单独票务和独立服务分开。记录经营者实际职责与外购范围。 | 实际市政单位职责及分表、合同、运行台账和范围对账 | seaside-public-works, seaside-designated-beach, pef-physical-allocation |
| allocate_power_water_amenities | gate_grid, guard_radio_grid, amenity_grid, amenity_mains_water, amenity_sewer_wastewater | 优先不重叠计量和实际服务区。余量按物理验证的相容设施用途及时间工况分，包括实测设施水量、照明区实负荷，或有据的气候和占用驱动。步道和其他受益方都计入同基准正分母，无据未分量保留。 | 经核独立实总量、相容设施分区、实际用方、实测负荷及资源平衡 | seaside-public-works, pef-physical-allocation |
| allocate_cleaning_and_materials | groomer_diesel, outsourced_manual_litter_service, amenity_cleaner, bin_liner, mixed_beach_waste, separated_pet_beach_waste, contracted_waste_transport | 按适用实任务、工作或收集区、载荷及工况分车队和材料与其他市政用途。分外购已验收手工捡拾、机械清整及独立环卫。按声明交接各实收物流仅接一次实际处理。夹带天然物已分时另记。 | 车队任务及票据、作业面积验收及界面、核废物区域、实重或运输及受纳凭证 | seaside-beach-operations, seaside-public-works, pef-physical-allocation |
| allocate_durable_items | access_kiosk_asset, guard_radio_asset, beach_bin_asset | 耐用设备按实际合格工况除以有据同口径正全寿命，含实测必要就绪。核全功能占用和使用以去寿命部件重计。采用真实寿命及退役证据，不以一年实访或声明容量推。 | 设备档、实际寿命和用量、报废及维护覆盖 | seaside-designated-beach, seaside-public-works, pef-physical-allocation |
| align_day_and_failed_access | open_and_admit, maintain_guarded_zone, qualified_beach_visit, collect_and_transfer | 本实访同期确有的准备和共用保障计，包括例行清理、拒绝或失败。全面暂停无服务期单列，确证为随后适用期服务才关联。未完及后续交接保留存量，不把未核发出作为新交换。 | 实入、值守闭馆、准备关联工况及残余存留凭证 | seaside-designated-beach, seaside-beach-access, pef-physical-allocation |

## 8. 前景数据采集、计算和质量规则

以岸段、本地日访窗、实际访客使用条件及资源结案匹配同期。按入口和时段保留实覆盖，核同步步道及其他设施。区分无运行、有据零和量缺失。水及废物通过实际营运及供方界面对齐。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_gate_power` | `open_and_admit` | 管理海滩准入装置用到场电网电力 | 入口或亭体回路台账 | 表和回路、实际日窗、设备范围、电量和其他共线负荷 | 核不重叠准入实耗及必要就绪，共路只在同实测总量验证时按设备工况分。 | kWh | 逐实际窗口或计量期 | 准备、开放至日常复位 | 滩侧装置或已界定通行设施 | 每参考流 | 校表及电量范围不重叠 |
| `cp_bands` | `open_and_admit` | 管理海滩准入发放的纸腕带 | 发放及存量记录 | 实料、发用退废数、净干重或去皮、季牌效期 | 核转移存量、实质材质及净耗，不从发放和收费倒推实访。 | kg | 逐领用或对账窗 | 同期访问支持活动 | 指定入场库存含便携登记点 | 每参考流 | 核供应材质、件数质量及存量 |
| `cp_kiosk` | `open_and_admit` | 管理海滩准入用便携亭 | 资产及服务窗记录 | 实际亭体、资产界面、位置、寿命、服务期及他用 | 实设备就绪和使用关联同基准寿命，按登记件核保障结构一致及实更换。 | item | 每季或有关工况 | 实管理期及同口径全寿命 | 实际场亭或有据相容使用站 | 每参考流 | 资产、用途归属和寿命终末证据 |
| `cp_visits` | `open_and_admit` | 已交付的有管理公众海滨沙滩访问 | 出入方向及实供访问记录 | 岸段、日访窗、关闭和值守状态、票种免费组、安全的首访重入方向及核验 | 核全部实际入口和实访人含付费免费重入员工，独立样本或批准记录测试方向、日期及条件误差。只传必要聚合。 | item | 逐访问窗口及统计期结案 | 实际值守可用及相配访窗 | 已标入口及管理滩段 | 每参考流 | 覆盖付费免费及重复和逆向校正、员工与关闭核验 |
| `cp_radio_power` | `maintain_guarded_zone` | 救生值守对讲机充电用到场电网电力 | 值守设备电力台账 | 充电器、实耗电量、用时、非海滩份额和同路设备 | 实测本值守充电保障，去通行和站区共用已计电，核工况份额及能源。 | kWh | 按充电表窗和值守班 | 适用季或实际日常保障 | 独立值守充电位及相关任务 | 每参考流 | 校表及实来源，与设施去重 |
| `cp_radio_asset` | `maintain_guarded_zone` | 管理岸段救生值守便携对讲机 | 便携设备工况及寿命记录 | 设备及电池充电器供方覆盖、工时或等效天、全用户、日期及状态 | 实证使用及同口径技术寿命，按据归保障待机，另购电池更换和实处置各一次。 | item | 每用窗或更换 | 实季节及共同全寿命负荷 | 实际救生值守设备 | 每参考流 | 资产身份、寿命、组件及负荷有据 |
| `cp_groomer` | `maintain_guarded_zone` | 海滩可证机械整理用柴油 | 燃料及滩面车队工单 | 实领耗油、设备、海滩工作面、工况、用量及其他车队 | 按核工况路线记实用，油收支与存量对账，现场燃烧在同口径归。适用时查共用及质量体积换算。 | L | 逐任务班随车队燃料对账 | 滩面维护及实调度期 | 指定设备用油及任务 | 每参考流 | 活动、油凭和存量，地块及全镇去混用 |
| `cp_manual_clean` | `maintain_guarded_zone` | 指定滩段外购表层垃圾人工拾捡服务 | 外包实做验收面积记录 | 实岸段工作面、验收、拾捡交接、承包商活动及接收 | 仅采购且已验收非重叠面积，需和工作及移交范围一致，去未作业和重复，记实存量。 | m2 | 逐承包任务及签移交 | 实作地图及声明保障时段 | 非步道或一般市政清理的管理岸段 | 每参考流 | 验收范围、供方职责及下游与输入去重 |
| `cp_amenity_power` | `serve_beach_amenities` | 海滩访客设施用到场电网电力 | 设施分表和共用房区实录 | 表类、独立用量、服务设备区、海滩步道时段及供电范围 | 支路实测装置，分其他房区及用户，记经核物理负荷时量驱动、缩时开放或分摊不确定性。 | kWh | 逐服务段及电表窗 | 实际使用及必要待用清理 | 专属及共同设施边界 | 每参考流 | 计量、共用全范围、能源类型及供方界面 |
| `cp_water` | `serve_beach_amenities` | 海滩访客设施市政供水 | 饮用供水及净用账 | 源类、水表读量、服务窗、设施归属、内回收或存留 | 用实测净进水，另计外补，分受供区和据实际或核实量的各用水。 | m3 | 逐水表窗 | 设施开放及相关清洁至结算 | 实滩面设施水源和区域 | 每参考流 | 源水计量、净量残余对账 |
| `cp_detergent` | `serve_beach_amenities` | 海滩访客设施用多表面清洁剂 | 清洁产品及用量记录 | 制剂及采购净领、配比及清洁区 | 核容器和实用净量。保留收料退料及供方已含情况，稀释水分记一次。 | kg | 每领用批 | 海滩设施及实际归属卫生任务 | 实际经营或有据供应作业 | 每参考流 | 核配方、质量及指定使用凭证 |
| `cp_sewer` | `serve_beach_amenities` | 海滩访客设施交污水网废水 | 排水体积及接收方资料 | 出水点图、排水体积、存回用、接收及水质基准 | 核实出水口及去向与处理，用实测和水平衡互证，不默认污水等进水。 | m3 | 逐排去监测或接收窗 | 同窗用水及待转交期 | 实际管网交接及其他分排水线 | 每参考流 | 接收市政或处理资料与实量 |
| `cp_bin` | `collect_and_transfer` | 公众海滩耐用垃圾收集桶 | 垃圾桶及用方资产账 | 实际设备材质、部署、维修更换、范围、寿命 | 记录实用桶及寿命；按服务点和时段分共用设施，核供方维修和去向。 | item | 逐季和设备更换或移动 | 受影响海滩及全寿命同口径 | 实滩面收集桶 | 每参考流 | 实际装配、件数份额及寿命 |
| `cp_liner` | `collect_and_transfer` | 海滩垃圾收集用聚乙烯内衬袋 | 内衬领用及收运账 | 实材质、发出质量及件数、皮重、未耗返和归属范围 | 核留存后取净耗及分共用，记是否已含于出废质量及服务采购。 | kg | 逐领料或收集期 | 已声明海滩运营及相关收运 | 适用海滩收集桶及有据手工区 | 每参考流 | 存量对账、材质及同袋不重复 |
| `cp_mixed_waste` | `collect_and_transfer` | 管理海滩收集的混合生活垃圾 | 按接收流的称重交接账 | 收集地点、毛重及皮重、真实含水和夹带、存量、接收者和去向 | 核混流但可归桶及地点，分步道和市政他用，无证组成去向不指定。 | kg | 逐收集分流或移交 | 服务窗至已知交接或转下期存量 | 已归来源及经核接收 | 每参考流 | 有证接收质量及收集身份不确定度 |
| `cp_pet_waste` | `collect_and_transfer` | 公众海滩单独收集的 PET 废瓶 | PET分流及收运记录 | 已核聚合物及件型、净实重、存量组分、真实单独流 | 核分拣、交接和实际处理，出界前证实混装则只列实混流。 | kg | 逐独立物料转移 | 实用和收集至独立接收 | 真滩面且实际接收范围 | 每参考流 | 材质核验、实际收集及处理凭据 |
| `cp_waste_transport` | `collect_and_transfer` | 可归海滩废物的外包货车运输 | 货运及废物交接账 | 供方单位、路线、各实区段载重、空返约定、处理重合情况 | 以同吨公里口径的供方按此计量时记实际质量乘相符距离。核合运及路线，供方燃料已含不另计。 | tkm | 每经核区段和结案 | 滩出至实际处理及中间存放 | 处置合同未含的真实外运服务 | 每参考流 | 称单、路线和外部处理范围去重 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| compute_eligible_visits | qualified_beach_visit | N 为已对账值守运营期内去重的合格人、岸段及日期日访量。全数统计保留去重校核记录。需要估计时以文件化方案观察合格进出，证全部入口时段和票种覆盖，校正方向、拒入和同窗重入。列估计分母及不确定度，不用售票代实访。N须为正，覆盖不足以立分母时暂停结果。 | 有方向实进出或已核访问记录、值守及关闭、资格容量、重入和抽样核查 | 同界面可证实访日正数或合格估计 | unsd-cpc-recreation-beach, seaside-beach-access, seaside-designated-beach |
| normalize_eligible_visits | 所有清单行 | 已结同窗各直归与已核共用交换除以 N。纳实际服务可归运行、准备及复位量。未证、排除、未结活动分别记。无有效访问时列实量而无单次结果。实际活动只有证明服务另一合格批且无重复归属时才转该批。 | 实访分母、实际直接及分配量、覆盖边界及结案 | 每次管理访问的实物交换量 | pef-physical-allocation |
| reconcile_energy_water | gate_grid, guard_radio_grid, amenity_grid, amenity_mains_water, amenity_sewer_wastewater | 同口径时段从实测总量扣独立及直归份额。余量乘合格物理需求除以可适用全量正需求。实供水和期初存量与实际入管、直排、回用去向、其他实测损失及期末库存对账。内循环转段不作新增供给。未测差量不能硬归某类排放。 | 实电水量、设施界面、包括全用户的适用份额及实际下水接收凭证 | 可唯一归属资源净量及实际出流 | seaside-public-works, pef-physical-allocation |
| reconcile_litter_and_logistics | groomer_diesel, outsourced_manual_litter_service, paper_access_wristband, amenity_cleaner, bin_liner, mixed_beach_waste, separated_pet_beach_waste, contracted_waste_transport | 实物供应、活动、交接与存量核对。滩收或接收废物加期初存量与净交付、期末及已证分流变化同含水基准对账，报告差量。实移出及实承运以去皮量记录。分场外处理，以实际界面划分 PET 及混收，区分夹带天然物和砂。燃料连实际海滩任务，自营设备入界燃烧计一次。独立货运同吨公里口径时求各段实滩废吨数乘实际里程，核空返覆盖。 | 净重、实工作时段、实际工单燃料、实际点位分流、可证路线与接收和存量 | 实归材料残余、处置转运无重叠实量 | seaside-beach-operations, seaside-public-works, pef-physical-allocation |
| calculate_durable_item_share | access_kiosk_asset, guard_radio_asset, beach_bin_asset | 各实运或供给设备单位清单乘实际适用同口径工况除以全用途有据正寿命工况。仅证实实际工作或等能力有物理支持的备用。区分自营、购供、报废和复用路径。 | 设备标识配置、实工况或同口径寿命、维修及真实末端 | 按 N 归一前的设备份额 | seaside-designated-beach, seaside-public-works, pef-physical-allocation |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| quality_access | 实访分母 | 证实实际区域、值守开放条件、日期及入口覆盖，按现场资格、重入和免费实际进出测验不同门点资料。身份记录只在授权环境保留。 | 有方向及关闭信息、实体出现、计数控制与审计及不确定度 |
| quality_operator_and_services | 经营及受益活动 | 确定海滨、木板步道、设施、车队和垃圾职责，标明不同时窗的工作、实际独立供应方及重叠，核服务限制和季节可比。 | 职责、合同、实际用况、作业区、值守及天气服务变化 |
| quality_material_and_recipient | 公用、废物及设施 | 追真实电燃、供水、清洁与准入材料、残余存留、去向及设备寿命。分湿混废、来源不确定、回收及流身份，有据零与缺项区分。 | 现场和供方计量、处理凭据、实际库存及校准 |
| quality_representativeness | 结果条件 | 列运营窗、关闭和暂停、开放前后相关作业、实际覆盖范围、已核共用方及对其他覆盖和计数假设的敏感性。 | 日志、天气、路线、值守实运和物理分配及不相容分层的注记 |

## 9. 验证规则

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| verify_visit_gate | open_and_admit, maintain_guarded_zone, qualified_beach_visit | 核确实在合格值守运行期进指定可用区域。保留付费和免费实入，去重入、员工及路过，限制依据实际记录。票证、销量总计、未校准装置和整条步道客流均不能建立 N。 | seaside-beach-access, seaside-designated-beach, unsd-cpc-recreation-beach |
| verify_disjoint_activities | open_and_admit, maintain_guarded_zone, serve_beach_amenities, collect_and_transfer | 核混合市政职责下的同窗资源及全受益方。对账经营、外购及资产寿命重叠，及关联的人工清洁、燃料和车队。开场日常保障与独立建设或公用服务分列。 | seaside-public-works, seaside-beach-operations, pef-physical-allocation |
| verify_received_destinations | amenity_sewer_wastewater, mixed_beach_waste, separated_pet_beach_waste, contracted_waste_transport | 核真实受纳及不重叠实交、供排水和留存，各混分流只一次。去市政供方运输和处置重计、未经核实排放及默认废物减少或回收抵扣。 | seaside-beach-operations, seaside-public-works, pef-physical-allocation |
| verify_comparable_operations | 结果 | 比较须地图范围相容、季节和实际值守一致或可比、参考窗分母质量相容、实地状况及运营范围含限制服务分割有据。披露设施、其他用方及实际排除事项。 | seaside-designated-beach, seaside-beach-access, seaside-public-works, pef-physical-allocation |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 指定海滨浴场有管理且实际值守的公众访问经营前景服务 |
| downstream_use | 对实际管理海滩准入独立建模或按已知条件对合格对等实访比较 |
| allowed_use | 经核分母及可分实测运营量支持的管理、开放和值守海滨游憩 |
| excluded_use | 整个游憩区或市政、准入票证、体育和游乐或零售、保护区、教学及无管理海岸 |
| required_metadata | 范围图、值守开放的实证、实访和重复及免费覆盖、实物运营养护及真实废物和用排水 |
| required_quality_disclosure | 未测客群及供应范围、缺项、关闭后重新开放负荷、场地和资产及废物不确定性 |
| update_trigger | 场地或值守变化、准入方式、设施维护、责任供方、残余服务、停开模式或实际测量改进 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-recreation-beach | official_guidance | 联合国统计司《CPC 3.0解释性说明》，2025年6月30日，PDF第530页（96990），第527–529页（96422、96520和96910）。 https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 包括游憩公园和海滩服务，区别保护区、体育设施及游乐。 |
| seaside-beach-access | literature | Seaside Heights 镇政府《Beach Fees/Rules》，员工、收费及免费优惠。 https://www.seaside-heightsnj.org/247/Beach-Fees-Rules | 现实有付费、各长短周期及合格免费访客。无实体计数、所用腕带材质、电量或实出席率。 |
| seaside-beach-operations | literature | Seaside Heights 镇政府《Beach Operations》，滩面保洁。 https://www.seaside-heightsnj.org/248/Beach-Operations | 海滩实际收集桶及服务人员职责。不推收集设备、实际量、组成及处理地点。 |
| seaside-public-works | literature | Seaside Heights 镇政府《Public Works》，职责及单位。 https://seaside-heightsnj.org/178/Public-Works | 海滨、木板步道、建筑维护、环卫回收及其他市政业务区分。无定额和实机组。 |
| seaside-designated-beach | literature | Seaside Heights 镇政府《Know Your Beach》，岸段范围与救生及保护水域。 https://www.seaside-heightsnj.org/250/Know-Your-Beach | 实际管理指定区、季节性值守和保护区条件，以逐日运行证据核实际保障。 |
| pef-physical-allocation | method_factor | 欧盟委员会建议(EU) 2021/2279修正合并文本，附件一§4.5，PDF第87–88页。 https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | 先拆分再以实际有据物理联系分余下共用资源。 |
