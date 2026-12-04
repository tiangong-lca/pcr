---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-office-and-accounting-machinery
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 客户自有零售收银机的现场实体安装

## 1. 范围与适用性

本规则适用于在一个已备妥的柜台上，对一套已交付、由客户所有的固定式零售收银机或无需接入支付系统即可核验的结账收银机实施就位和装配的可单独识别的有偿现场服务。申报设备包括收银机及适用时由客户所有的电源附件和直连本地外设，例如小票打印机和钱箱。现场阶段从记录设备交接接收开始。计入可归属的安装人员调度、场内搬运、必要的拆包、利用现有柜台和电源插座就位及固定装配、本地部件的直接实体连接，以及首次经授权并签署的实体就绪和本地输出核验。计入签收后发生的可归属收尾和返程。

CPC 解释性说明列明收银机、销售点终端、自动柜员机和售票机的安装。本规则覆盖所述收银机路线。场地电力或通信布线、单独的个人电脑安装以及办公或会计设备的后续维护修理分别适用各自的分类边界。排除自动柜员机、售票机、仅用于支付的终端、移动结账设备、收银机供应及进场运输、柜台施工、新设插座或布线、独立拆除、软件及培训、网络工作、支付或税务配置、交易及后续使用。仅在无需实时交易、接入运营系统、账户、凭据或配置，便可观察和签署经授权的本地实体核验时适用。仅保留核验结果和环境活动证据。

Solmio 单独报价现场安装。Metropolitan Cash Register 要求在报价中列明安装，并分别处理网络布线、培训和支持。EPoS Systems 说明现场部件实体连接，并将场地专业施工单独委托。North West Business Machines 在 Esthwaite Water 的派工记录表明其在现场实际装配了一套收银设备，另有超出本范围的工作。公开案例未载明单独收费、设备产权、本地签署验收或资源实测量。建模时按实际合同和记录逐单确认。若有偿实体工作、资源量或验收无法与合同中的其他活动区分，则该捆绑工单不属于本数据集适用总体。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-office-and-accounting-machinery |
| classification_refs | 办公与会计机械安装的官方叶类包含本规则限定的收银机路线。接受决定见规范映射。 |
| covered_products | 在准备就绪的柜台，对一套已交付且由客户所有的固定式零售收银机提供可单独识别的有偿实体安装和本地验收。 |
| excluded_products | 设备供应、其他设备和支付终端安装、场地施工、维护、网络或软件工作、运营调试及设备后续使用。 |
| representative_product | 柜台处一套可识别收银机的一次已验收现场实体装配，具有已签署的实体就绪及经授权的本地输出核验记录。 |
| production_route | 调度安装人员，在现场接收设备并搬运至已备妥柜台，完成装配与授权核验，交回安装后的设备并记录收尾处置。 |
| market_state | 已在现场验收的有偿实体安装服务。收银机、客户提供的线缆及申报外设始终归客户所有。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在一个已备妥柜台上，对客户自有的一套固定式零售收银机或符合范围的结账收银机进行现场实体安装和本地验收。 |
| How much | 一个柜台上同一授权工单所列同一套可识别收银机的一次已验收实体安装。 |
| How well | 经授权的合格安装人员记录摆放稳定性、实体装配和现有电源就绪情况。按实际设备组经批准的要求记录本地非交易输出结果，例如可见的就绪指示、明确标识的测试打印或安全的钱箱动作，视设备组配置而定。客户授权接收方对同一设备组及其验收要求和结果签署。 |
| How long or cycle | 一个已关闭工单，自首次可归属派工和现场接收至首次签署验收，计入可归属的重试、收尾和返程。记录实际日期和历时。 |
| reference_flow_link | `accepted_register_installation` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 零售收银机现场实体安装服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 可单独识别的有偿实体工作范围及客户产权连续性; 服务地区、受保护的柜台标识和现有柜台及电源就绪条件; 工单、收银机及配备外设的标识; 经授权的本地就绪和输出判据、结果、时间戳及接收方签署; 工单组、尝试历史和关闭期间; 资源覆盖与收尾去向 |

在数据集元数据或关联的可审计台账中声明上述限定信息。item 对应原生计数单位 Item(s)。单次上门、单台设备、测试打印、未签署核验或设备移动均不能独立产生一个服务单位。本地输出核验应针对实际设备组约定，并限于授权的实体工作边界。约定核验无法在该边界内完成时，按未验收状态关闭或保留工单，记录已实施的合格实体工作。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| accepted_register_count | 参考流 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 仅计同一工单、柜台和完整申报设备组的首次合格签署验收。汇总前核对工单修订、重复及失败尝试。 |
| metered_service_electricity | 现场装配、核验和可归属的车辆充电 | 能量 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 保留可归属的电表或充电时段电量及原始 kWh 值。以 MJ 表示交换量时按 1 kWh = 3.6 MJ 换算一次。 |
| isolated_material_mass | 装配耗材和材料交接 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 按材质、用途和去向保留可追溯的净质量，使用实测皮重或实测批次质量。分开记录实物交管数量、建模供料量及废物量。 |
| matched_register_cohort | 全部交换 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 以同一关闭工单组的验收数量归一化合格资源量和转移量，计入已关闭的失败或取消工单的合格活动。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 可单独识别的有偿实体工单，已交付到约定现场暂存点的同一客户设备组，以及具有适用现有电源的已备妥零售柜台。从首次服务派工起归属行程。 |
| starting_condition_role | 确认现场就绪和客户产权连续性。服务资源在实际消耗或由经验证的共同活动归属时进入清单。 |
| product_classification_scope | 固定式零售收银机的现场装配，至首次签署的授权本地实体就绪和输出核验及设备交回。 |
| recursive_input_rule | 内部重复工作及重访归入原工单。同类别分包工作选用可追溯的阶段清单或可归属的等效供应商服务数据集，保证该阶段仅计一次。 |
| upstream_dataset_requirement | 对有证据支持的归属行程、服务耗材供应、电力和处理各连接一次。客户设备的制造、原始供应和进场运输计入各自产品系统。 |
| disclosure | 声明收费区分、现场就绪、实物交管、参考验收节点和工单组、实测行程、耗材与能源覆盖、残余物接收方及责任、排除项和计量缺口。 |

### 边界规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| verify_paid_scope | 已备妥零售柜台的适用性 | 将有偿实体服务条目或单独计价的合同工作关联到工单和签署验收。核对可识别收银机及申报直连附件的先前交付、客户产权和实物交管。分开设备销售、场地工程和范围外任务。范围与实体工作计量无法分离时排除此路线。 | `unsd-cpc3-office-installation-2025`, `solmio-till-installation-2026`, `metropolitan-installation-terms` |
| gate_physical_work | 现场装配和首次签署验收 | 记录同一设备组的场内搬运、拆包、状态、装配，以及经授权的实体就绪和本地输出的核验结果。仅保留约定的实体判据、观察结果、相关时间戳和授权签署。排除实时交易、凭据、访问活动、软件、网络、支付及税务活动。首次签署时确认唯一验收产出，并继续计入可归属收尾及返程的资源。 | `epos-systems-installation-faq`, `nwbm-esthwaite-register-dispatch`, `vista-clinkard-installation-case` |
| trace_dispatch_and_handoff | 行程、交回和废物 | 计入可归属专用与共用路段，包括返程和关联重访。排除日常通勤及单独提供的设备配送。分开记录客户设备交回、附着耗材和材料实际去向，注明接收方及日期。凭接收方和处理边界证据计入应负责的安装废物处理。交还和复用按实物转移记录，废物认定以实际处置为准。 | `metropolitan-installation-terms`, `nwbm-esthwaite-register-dispatch`, `vista-clinkard-installation-case`, `ghgp-product-standard-2011` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| installer_mobilization | 安装人员派工及返程 | conditional | 安装人员或分包运输可归属于本服务时使用。 | 按实际派工方式记录专用及归属的共用路段。 | 每参考流的归属行程活动量 |
| physical_register_fitup | 收银机搬运、装配及验收 | required | 有偿实体作业可使用申报的客户自有设备组和已备妥柜台。 | 记录现场耗材、能源及辅助工具使用、核验状态和验收服务产出。 | `accepted_register_installation` |
| register_closeout | 实物交回与材料收尾 | required | 每个已关闭工单均有去向记录。材料量仅在发生可计量转移时适用。 | 核对设备交管和材料去向并关联应负责的处理。 | 每参考流的材料净转移量 |

### 过程：安装人员派工及返程（`installer_mobilization`）

#### 输入

##### 产品流

###### 车用汽油（`travel_motor_gasoline`）

记录服务方自营汽油车合格路段的实际耗油量，核对行程记录和燃料台账。

- 选定流：车用汽油
- 流属性/单位：体积 / L
- 数量规则：可归属的汽油消耗量除以同一关闭工单组的验收安装数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：源规则（`source_rule`）
- 采集协议：
- 来源：`ghgp-product-standard-2011`

###### 车用柴油（`travel_road_diesel`）

记录服务方自营柴油车合格路段的实际耗油量，核对行程记录和燃料台账。

- 选定流：车用柴油
- 流属性/单位：体积 / L
- 数量规则：可归属的车用柴油消耗量除以同一关闭工单组的验收安装数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：源规则（`source_rule`）
- 采集协议：
- 来源：`ghgp-product-standard-2011`

###### 道路车辆充电点供应电力（`travel_charging_electricity`）

核对服务方自营车辆合格路段的充电时段和派工记录。

- 选定流：道路车辆充电点供应电力
- 流属性/单位：能量 / MJ
- 数量规则：充电供能点的归属电量除以同一关闭工单组的验收安装数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：源规则（`source_rule`）
- 采集协议：
- 来源：`ghgp-product-standard-2011`

###### 外购小客车道路客运服务（`travel_purchased_car`）

记录由有凭证的外购小客车客运提供的可归属路段。其他有凭证的出行方式单独记录。

- 选定流：外购小客车道路客运服务
- 流属性/单位：长度 / 车辆公里
- 数量规则：外购小客车客运的归属车辆距离除以同一关闭工单组的验收安装数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：源规则（`source_rule`）
- 采集协议：
- 来源：`ghgp-product-standard-2011`

#### 输出

##### 基本流

###### 排入空气的化石二氧化碳（`travel_fossil_co2_air`）

服务方自营行程的道路直接燃烧排放单独建清单时适用。在同一有证据支持的排放范围内分别记录其他适用污染物。

- 选定流：排入空气的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：归属的实测或依据因子推算的化石二氧化碳量除以同一关闭工单组的验收安装数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：源规则（`source_rule`）
- 采集协议：
- 来源：`ghgp-product-standard-2011`

### 过程：收银机搬运、装配及验收（`physical_register_fitup`）

#### 输入

##### 产品流

###### 低压电网电力（`fitup_grid_electricity`）

计量服务工具和申报设备组在合格作业及核验时段内的用电，包括失败和重复核验。联合计量的电量仅计一次。

- 选定流：低压电网电力
- 流属性/单位：能量 / MJ
- 数量规则：现场工具及实体核验的归属电量除以同一关闭工单组的验收安装数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：源规则（`source_rule`）
- 采集协议：
- 来源：`epos-systems-installation-faq`, `ghgp-product-standard-2011`

###### 钢制安装螺钉（`fitup_steel_screw`）

在已准备的安装点以服务方提供且有记录的钢制螺钉进行经批准装配时使用。分开记录装入、损耗和退库。

- 选定流：钢制安装螺钉
- 流属性/单位：质量 / kg
- 数量规则：归属的已消耗或装入钢制螺钉净质量除以同一关闭工单组的验收安装数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：源规则（`source_rule`）
- 采集协议：
- 来源：`ghgp-product-standard-2011`

###### 尼龙扎带（`fitup_nylon_tie`）

耗用服务方供应的尼龙扎带以整理申报设备组的本地线缆时使用。记录实际附着或丢弃去向。

- 选定流：尼龙扎带
- 流属性/单位：质量 / kg
- 数量规则：归属尼龙扎带消耗净质量除以同一关闭工单组的验收安装数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：源规则（`source_rule`）
- 采集协议：
- 来源：`epos-systems-installation-faq`, `ghgp-product-standard-2011`

###### 热敏小票纸（`fitup_thermal_paper`）

记录合格非交易输出核验及重试的纸张耗用量。记录供料方，区分客户留存的可用库存或余量。

- 选定流：热敏小票纸
- 流属性/单位：质量 / kg
- 数量规则：归属热敏纸消耗净质量（扣除芯管）除以同一关闭工单组的验收安装数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：源规则（`source_rule`）
- 采集协议：
- 来源：`nwbm-esthwaite-register-dispatch`, `ghgp-product-standard-2011`

#### 输出

##### 产品流

###### 零售收银机现场实体安装服务（`accepted_register_installation`）

同一已装设备组的首次合格本地实体验收签署产生一个服务单位。客户保有产权并接回实物。

- 选定流：零售收银机现场实体安装服务
- 流属性/单位：物品数量 / 件
- 数量规则：1 件
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：源规则（`source_rule`）
- 采集协议：
- 来源：`unsd-cpc3-office-installation-2025`, `nwbm-esthwaite-register-dispatch`

### 过程：实物交回与材料收尾（`register_closeout`）

#### 输出

##### 废物流

###### 废瓦楞纸板包装（`closeout_corrugated_board`）

拆开已交付设备后产生经识别的瓦楞包装并移交废物管理时适用。可复用包装的交回或留存应记入交管台账。

- 选定流：废瓦楞纸板包装
- 流属性/单位：质量 / kg
- 数量规则：归属的废瓦楞纸板包装转移净质量除以同一关闭工单组的验收安装数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：源规则（`source_rule`）
- 采集协议：
- 来源：`vista-clinkard-installation-case`, `ghgp-product-standard-2011`

###### 废弃热敏小票纸（`closeout_thermal_paper`）

合格作业中产生废弃热敏测试纸时适用。留存的验收样张记入去向台账。

- 选定流：废弃热敏小票纸
- 流属性/单位：质量 / kg
- 数量规则：归属的废热敏纸转移净质量除以同一关闭工单组的验收安装数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：源规则（`source_rule`）
- 采集协议：
- 来源：`ghgp-product-standard-2011`

###### 废弃小票纸卷纸板芯（`closeout_paperboard_roll_core`）

仅用于合格本地实体核验专用纸卷耗尽后，已确认材质且实际移交废物管理的纸板芯。仍装在打印机中、退回、复用或待移交的芯管按实际去向记录。既往作业留下或材质未经识别的芯管不计入本行。

- 选定流：小票纸卷纸板芯废物
- 流属性/单位：质量 / kg
- 数量规则：将归属于同一关闭工单组、有凭证的纸板芯废物移交净质量除以该组验收安装计数 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_register_roll_core`
- 来源：`kroonpak-cash-register-roll-cores`；`ghgp-product-standard-2011`

###### 废弃尼龙扎带（`closeout_nylon_tie`）

适用于合格安装产生的已确认废尼龙扎带，包括实际产生且单独归集的边角余料。

- 选定流：废弃尼龙扎带
- 流属性/单位：质量 / kg
- 数量规则：归属的废尼龙扎带转移净质量除以同一关闭工单组的验收安装数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：源规则（`source_rule`）
- 采集协议：
- 来源：`ghgp-product-standard-2011`

仅对有证据支持的供应、材料和派工方式使用这些清单卡。其他实测活动在确认流身份和实际单位后按原子交换分别加入。在独立台账中记录工具使用、场址辅助活动和核验时段。发现相关活动时，记录可归属用电、电池充电或经核实的共享辅助工具使用。复用工具的交管和一般工时作为活动证据，避免将整件工具计入单次工单。原生流身份核实前，在证据台账保留暂定流名和实测活动。分别记录实测为零、确认不存在和缺少证据。来源用于支持实体作业路线和核算方法。数量、波动及容差由相关工单组确定。

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| subdivide_service_work | 实测电量、材料、辅助用量及混合作业 | 按实际工单归集专用读数、库存领用和有记录的活动。先按活动窗口细分，再分配。对于不可细分的实测负荷，按经核实的功率与时长等有依据的物理驱动因素分配，核对份额及余量之和与总量，并披露不确定性。拒绝仅按发票金额确定的份额。范围、验收和资源不可追溯拆分的捆绑工单不符合适用条件。 | `solmio-till-installation-2026`, `metropolitan-installation-terms`, `ghgp-product-standard-2011` |
| apportion_shared_routes | 共用派工及返程路段 | 直接归集由某工单单独引发的行程。对无法拆分的共用路段，以车辆活动可比的有据距离或时间分配。核对已归属和排除份额、返程与重访，核实线路总量。仅在有证据证明需求可比时可平均分配。因果关系无充分证据时报告覆盖不完整。 | `metropolitan-installation-terms`, `ghgp-product-standard-2011` |
| retain_nonpassing_work | 返工及失败或取消的工单 | 将失败及重复尝试关联原工单。计入关闭工单组内已消耗的合格资源，未通过而关闭的工单验收产出为零。未关闭工单和相关数量一起结转。无任何验收单位的关闭工单组不能生成归一化数据集。 | `ghgp-product-standard-2011` |
| transfer_without_coproduct | 客户财产、装入物料、废物及留存材料 | 按交接方和去向记录客户资产、可复用包装、样张和实际转移。实物交管和废物移交无共产品产出。采购耗材计入一次，随设备附着的耗材记入设备交回记录。按责任计入经核实的废物处理一次。仅有验收或交接记录不能计入避免的设备供应或回收抵扣。 | `vista-clinkard-installation-case`, `ghgp-product-standard-2011` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_register_job | physical_register_fitup | 有偿工作、实物交管与验收 | 工单、实物交管台账及已签署的实体核验表 | 工单及关联尝试标识、付费范围证据、受保护的设备及柜台标识、先前交付和产权、现场现有就绪条件、判据、安全本地输出结果、时间戳、授权核验人员及接收方和关闭结果 | 将收费条目及实物交接事件关联到已签署的合格验收或失败与取消关闭记录。仅保留本地输出状态并保护内部标识。 | 件、事件 | 每次尝试、交接和验收事件 | 关闭工单组全部工单和关联的早期尝试，未关闭工作单独对账 | 指定零售场址及可比的已备妥柜台类型 | 按工单、设备组和柜台对首次验收进行去重。同步保留关闭状态与尝试历史。 | 范围明确的报价或合同、服务账单或有偿义务、交管台账及已签验收或关闭证据 |
| cp_installer_trips | installer_mobilization | 归属安装人员行程 | 派工及行程记录、燃料或充电记录和承运方证明 | 工单、行程和路段标识、停靠点及方式、日期、派工往返地点、公里数、实际燃料或充电量、无关停靠点及供应方覆盖范围 | 核对司机或承运方行程证据、里程表或车载记录及对应的燃料或充电量。记录外购出行边界及份额的分配依据。 | km、L、kWh | 每个可归属的专用或共用路段 | 同一关闭工单组的去程、返程、重访及共用行程 | 派工出发地、零售场址及记录的中途停靠点 | 按方式归集专用路段与实测的因果份额，并核对各份额和全程。 | 与派工关联的行程、供应方及电量记录和分配对账 |
| cp_fitup_activity | physical_register_fitup | 核验和辅助活动电量 | 含时间戳的活动台账、电表或分表读数及工具使用记录 | 尝试标识、作业阶段、电表或工具标识、起止时间及读数、核验实际状态、实际电源、并行负荷、工具和共用情况 | 可行时隔离读取装配和授权本地核验时段的可归属电量。共用负荷使用有记录的读数差值或有据物理归属。将工具记录关联到实际活动，留存证据不包含操作指令。 | kWh、min | 每个装配和核验时段，包括重试及未完成尝试 | 关闭工单组内的全部范围内现场工作 | 已备妥柜台、核验用插座及可识别的现场辅助电源 | 汇总可归属数量前核对工具和核验负荷及重叠读数。 | 表计核查、区域供电证据、经核实的活动时段、实测工具使用及分配余量 |
| cp_material_fate | register_closeout | 耗材、留存设备、包装及残余物移交 | 库存台账、材料称量台账、实物交接记录及收据 | 工单、库存及材料标识、供应方、数量、原始质量和皮重、装入用途、期初和期末库存、复用或退回货物、状态和去向、接收方及责任、接收日期 | 核对库存领用和退回，按材料实测消耗净量。交回时核对已识别设备及包装。以有日期的收讫记录核实实际废物移交，识别留存或入库材料。 | kg、交管事件 | 每次领用、使用、退回、库存变化及交接 | 至可归属的收尾，跨期核对期初期末库存 | 暂存点、装配柜台、存放地和实际接收地点 | 按库存、附着、交回、留存及废弃去向平衡材料，汇总边界外转移前去除重复的内部移动。 | 可追溯的称量和库存记录、材料识别、接收凭证和交管与废物的区分记录 |
| cp_register_roll_core | register_closeout | 小票纸卷纸板芯的识别和去向 | 纸卷规格或标识、专用领用与核验记录、称量和废物接收凭证 | 工单和核验尝试编号、纸卷批次、芯管材质、专用领用及耗尽记录、芯管净重或毛重和皮重、暂存和移交去向、接收方与日期 | 核对专用纸卷的消耗和芯管去向。单独识别并称量纸板芯、热敏纸和瓦楞纸板，核实实际移交。 | kg | 每次相关领用、耗尽及移交 | 合格现场核验及其可归属收尾 | 安装柜台、可归属暂存点与移交点 | 每参考流 | 纸卷批次和物料记录、可追溯实测质量及有日期的废物接收凭证 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_signed_acceptance | `accepted_register_installation` | 将关闭工单组内按工单、柜台和设备组去重的首次合格签署验收计为 N。因失败或取消关闭的工单贡献零单位。 | cp_register_job | 验收数量 N，单位为件 | `nwbm-esthwaite-register-dispatch`, `ghgp-product-standard-2011` |
| calc_matched_inventory | 行程、装配和收尾交换 | 在同一关闭工单组内，按交换汇总直接实测量和已核对的物理份额，含失败或取消关闭工单的合格已耗用量。仅在 N 大于零时除以 N。未关闭工单和其活动记录同步结转到关闭。 | N, cp_register_job, cp_installer_trips, cp_fitup_activity, cp_material_fate | 每参考流的可归属交换量 | `ghgp-product-standard-2011` |
| calc_electricity | 场址和充电表计 | 核对基线或共享负荷后，汇总可追溯、可归属且互不重叠的 kWh 读数或对齐时段的差值。以 MJ 记录时乘以 3.6 一次。 | cp_fitup_activity, cp_installer_trips | 按过程归属的能量，单位 MJ | `ghgp-product-standard-2011` |
| calc_trip_resources | 行程与直接排放 | 按方式汇总专用量和有据的路段份额。服务方自营车辆燃烧单独建模时，使用适于实际燃料、车辆和排放边界的经验证因子。使用综合运输过程时，其中已涵盖的燃料、能源和排放仅计一次。 | cp_installer_trips, 适用因子、经核实的运输过程边界 | 行程活动量及具有独立证据支持的直接排放 | `ghgp-product-standard-2011` |
| calc_net_material_fate | 安装耗材、包装和废物 | 用毛重减皮重或可追溯的实测批次质量求净量。将期初库存和合格接收量与使用、退回、有记录的期末库存和外部转移量核对。关联耗材及其已识别残余物，设备及复用包装按其实际交管状态记录。 | cp_material_fate, 可追溯净重、归类和收讫证据 | 按材质区分的净供应量、留存量和对外移交废物量 | `vista-clinkard-installation-case`, `ghgp-product-standard-2011` |
| calc_register_roll_core_waste | `closeout_paperboard_roll_core` | 仅汇总有凭证的外部废物移交中可归属纸板芯的净质量，按 calc_matched_inventory 除以同批正数 N。热敏纸和瓦楞纸板质量另行核算。核查纸卷供应数据是否包含芯管，已计入的供应只核算一次。 | cp_register_roll_core, 工单归属, N | 每参考流纸板芯废物 kg | `kroonpak-cash-register-roll-cores`, `ghgp-product-standard-2011` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_order_and_gate | 路线与产出证据 | 每个验收单位须有可单独识别的有偿工作、从接收到交还的同一设备组交管证据、可观察的实体判据及首次签署验收。保留失败和取消记录。 | 范围证据及可单独识别的收费条目、暂存和交管记录、授权签署的核验表及工单台账 |
| dq_observed_resources | 时段、行程、能源和材料覆盖 | 为每项适用活动记录来源、日期、场址及方式，区分实测为零、证实不存在与证据缺失，披露不确定性、剩余分配和无据份额。 | 原始表计读数、工具或派工记录、库存或称量证据及工单组对账 |
| dq_traceable_fate | 实物交接和收尾 | 记录实际接收方、材料身份或设备标识、状态及交接日期。提供接收路线及范围证据，支持应负责的处理链接。 | 交回记录、废物称量移交记录及接收方证明 |
| dq_verified_native_links | 服务流和其他交换 | 连接原生数据集前确认与已验证计数属性和单位组兼容的专用服务，按实际单位及边界验证所用供应流、废物流和基本流。将未解析的量留在场址台账并披露缺口。 | 原生流及定量直读记录、所连能源、行程或废物边界和现场实测记录 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_scope_and_custody | 适用性及实体边界 | 核实有偿范围可独立识别、设备和已备妥柜台符合要求、先前交付和产权证据及同一设备组交回。拒绝无法拆分的捆绑工单，要求约定本地实体核验与交易、设备供应、软件、场地施工和其他排除活动分开。 | `unsd-cpc3-office-installation-2025`, `solmio-till-installation-2026`, `metropolitan-installation-terms`, `epos-systems-installation-faq` |
| validate_reference_and_cohort | 唯一产出及分子匹配 | 每个首次签署的合格验收对应唯一一个 1 件的参考产品流行。核实同一工单和柜台、可追溯的验收前及收尾资源、全部尝试及去重。对分母及分子一并核实关闭，N 为零时拒绝归一化结果。 | `nwbm-esthwaite-register-dispatch`, `ghgp-product-standard-2011` |
| validate_material_and_load_balances | 实物交管、能源、行程及处理 | 核对专用和共用资源、电表重复及换算、库存及皮重、最终去向及责任接收方。确认选定运输过程及直接排放对每个路段仅覆盖一次。将未知处理、无据分配及材料计量缺失标为覆盖缺口。 | `vista-clinkard-installation-case`, `ghgp-product-standard-2011` |
| validate_native_release_claim | 原生数据和资格 | 核实申报的流 UUID、属性、单位、处理链接和各项重要完整性主张。流身份或关键活动量不可获得时，原生打包或受影响模型仍不完整。不得由实体服务记录推断交易或支付验收、认证或更广的生命周期覆盖。 | `unsd-cpc3-office-installation-2025`, `ghgp-product-standard-2011` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 适用证据和审查要求满足后，可作为单独建模的实体安装服务 `secondary_dataset` 或 `background_dataset` |
| downstream_use | 在客户产品系统的安装阶段，一套通过可比验收的收银机连接一个安装服务单位。将单独供应的设备、场地和其他阶段接入各自的产品系统。 |
| allowed_use | 同类客户设备组在已备妥零售柜台上有记录的等效有偿装配，具有经授权的同类本地验收节点、工单组边界和有代表性的行程、电量及材料覆盖。 |
| excluded_use | 设备供应、场地基础设施、更广的技术部署、支付或税务调试、设备使用、抵消或完整设备生命周期声明。 |
| required_metadata | 关闭工单组及各结果数量、场址、范围和就绪条件、工单及受保护的设备和柜台标识、授权及核验记录、行程和电表覆盖、单位及分配、材料接收方和处理边界及原生流链接。 |
| required_quality_disclosure | 披露代表性、来源覆盖、失败活动、实测数量和排除项、未解析链接、不确定份额、截断决定及残余物责任。公开报价和案例说明未提供可转用的安装时长、能源、耗材、行程距离、失败率或验收率默认值。 |
| update_trigger | 申报设备组、装配路线、现场条件、输出核验、派工方式、电源、耗材组成或残余物处理责任变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-office-installation-2025 | official_guidance | [联合国统计司，CPC 3.0 解释性说明，第 472 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=472) | 上位类别涵盖收银机及销售点终端安装，并与其他电子设备安装和场地布线区分。 |
| solmio-till-installation-2026 | literature | [Solmio，收银系统成本说明，定价常见问题](https://solmiokassa.fi/en/oppaat/kassajarjestelma-hinta-yritykselle) | 公开提供与其他设置分开报价的现场安装，支持商业可区分性，未披露已收费工单或资源计量。 |
| metropolitan-installation-terms | literature | [Metropolitan Cash Register，销售条款第 25 至 29 条](https://metropolitan-cash-register.myshopify.com/pages/terms-conditions) | 报价列明安装、可能归属的差旅收费及场地布线、培训和支持分开约定的合同证据。 |
| epos-systems-installation-faq | literature | [EPoS Systems，常见问题第 1 和 3 项](https://www.epossystems.com/faq.php) | 服务方现场部件实体作业与场地布线及其他工种的区分。现场服务可包含培训。 |
| nwbm-esthwaite-register-dispatch | literature | [North West Business Machines，Esthwaite Water（Hawkshead）案例](https://www.nwbm.co.uk/case-studies) | 分开的场外工作之后，到现场实际装配一套收银机、小票打印机和钱箱。案例包含更广活动，未披露单独收费、产权、本地签署和实测清单。 |
| vista-clinkard-installation-case | literature | [Vista Technology Support，Charles Clinkard 全国电子收银系统升级案例](https://vistasupport.com/case-studies/charles-clinkard-nationwide-epos-systems-upgrade/) | 较广项目中的现场核验和实际包装处理。该项目及其时长未提供本路线的建模清单。 |
| kroonpak-cash-register-roll-cores | literature | [Kroonpak，收银小票纸卷，定制性能中的芯管选项](https://kroonpak.com/cash-register-rolls-high-quality-and-sustainable-solutions-from-kroonpak/) | 生产商分别说明带纸板芯和无芯的热敏纸卷。工单适用性、芯管材质、数量和去向以实际记录为准。 |
| ghgp-product-standard-2011 | standard | [温室气体核算体系产品生命周期核算与报告标准，第 8 至 10 章](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 边界内活动采集、数据质量、分配前细分和透明的清单对账。 |
