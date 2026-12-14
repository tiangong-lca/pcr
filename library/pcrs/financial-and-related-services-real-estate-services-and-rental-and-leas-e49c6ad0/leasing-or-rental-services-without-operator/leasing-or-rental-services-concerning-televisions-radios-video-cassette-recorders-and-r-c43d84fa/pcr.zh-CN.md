---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-televisions-radios-video-cassette-recorders-and-r-c43d84fa
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 家庭娱乐设备及预录音频媒介租赁

## 1. 范围与适用性

本类别覆盖跨品牌的电气或电子家庭娱乐设备非融资租赁、出租或租用：立体声系统、放大器、扬声器、磁带座、电视、收音机、录像机及类似设备；同时包含预录音频唱片、声音盒式磁带、音频光盘及类似附件。仅音频光盘与视频或游戏光盘按实际录制功能区分，不按载体名称判断。

按上位类定义，租赁时长不影响分类；小时服务包为编写的计量约定，不是分类阈值。

分层记录显示（LED 液晶、OLED、阴极射线管、冷阴极荧光灯液晶及其他实际技术）、音频放大或重放、广播接收、磁性或光学播放或录制、实体音频内容访问。仅电视或排除全部媒介均不能代表本类别。职责可为精确定义的功能套组；套组组件与附件不增加产出。

按 CPC 73220，预录视频磁带、视频光盘及电子游戏不属于本类；商用广播、电视及电信设备属于商用设备边界；融资租赁、设备销售、独立维修、广播及流媒体内容服务为不同产出。实际必需的外购支持仍为投入，不因供应商分类不同而被排除。

显示器报告仅支撑历史组件维修、聚合物或阻燃剂分选与拆解考虑，不提供音频或媒介全类清单、租赁寿命、质保默认值、现行法律、固定回收率或自动避免生产信用。音频媒介、阴极射线管和冷阴极荧光灯等旧技术及其他技术的数量与实际处理路线须有配置特定的一手证据；证据缺失须披露，不能移出范围。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-televisions-radios-video-cassette-recorders-and-r-c43d84fa |
| classification_refs | CPC 3.0:73210 |
| covered_products | 跨品牌家庭影音设备、预录音频媒介及附件；包括第 1 节全部功能层 |
| excluded_products | 预录视频或游戏媒介（73220）；商用电信设备；融资租赁；独立销售、维修、广播或流媒体产出 |
| representative_product | 一项明确功能租赁职责，不限定品牌、型号或技术 |
| production_route | 自有或有证据外购转租供应，含实际资产、合格可用性、运行维修及去向 |
| market_state | 无所有权转移的可运行家庭娱乐设备或可播放实体音频媒介 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 已履行的一项明确定义家庭娱乐功能或实体音频内容职责的可用性 |
| How much | 一项合格职责持续一个实际经过小时；同功能层分母 Q 独立，不是观看小时或合同数量 |
| How well | 声明兼容配置、实际能力及验收质量；适用时含显示尺寸、分辨率和亮度、声学重放或录制规格、广播制式或媒介节目、格式与可播放性 |
| How long or cycle | 声明左闭右开观察窗口中的 3600 实际经过秒；记录实际时区及 UTC 端点；无固定月或年时长 |
| reference_flow_link | rental_output |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已履行家庭娱乐租赁职责小时服务包 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 功能层与承诺职责构成; 资产或媒介标识及实际技术、材质、化学体系; 性能与质量验收，适用时含内容和格式; 已履行可用区间及物理冲突或替换记录; 观察窗口、时区、端点及实际经过日历约定; 自有与外购转租片段及供应边界; 实际通电使用模式与用户责任; 资产原始参考量、容量阶段、记账及闲置容量; 期间与完整已终止或前瞻生命周期边界及义务; 维修、更换、包装、运输及实际报废路线 |

须在前景元数据中声明全部限定信息。计数属性仅计本明确定义的服务包，不确立官方服务身份或通用件数与时间等价。设备职责与内容职责只有在构成可重现且无组件重复产出时才可组成一个声明篮子。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| duty_measure | rental_output | 合格时长及服务包计数 | s; Item(s) | Q=各职责 s 已履行合格区间并集秒数之和/(3600 s/服务包)。裁剪实际端点并对每项承诺职责的替换取并集；仅各有独立实物能力时才计不同并行多资产职责。Q 为零或未知不得归一化。 |
| energy_measure | op_electricity | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 表计 kWh*3.6=MJ；实测 W 乘秒/3600000=kWh。分配前汇总互斥设备状态时长及支持池。不得默认名义运行小时。 |
| native_units | 所有清单行 | 原始原生交换维度 | Item(s); kg; h; t km; 车辆 km | 件数、媒介租期、维修事件、质量和距离不可互换。测量原始原生资产量、货运及实际进料；仅凭实测维度及兼容供应方 R 转换。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 可追溯原始设备或媒介及支持资产制造参考量、旧资产既往记账、实际服务采购及职责观察窗口 |
| starting_condition_role | 具有明确全寿命资产及义务份额的前景服务清单 |
| product_classification_scope | 联合国 CPC 73210 上位及子类定义与相邻边界中的家庭娱乐设备和预录音频范围 |
| recursive_input_rule | 外购同类转租作为按兼容 R 的独立有证据供应服务；不得递归重建已含自有制造或宣称上游零负担 |
| upstream_dataset_requirement | 核实供应范围、配置、原始物理 R>0、制造使用处理切点、分配基准及证据；缺数据列为缺口 |
| disclosure | 功能层、观察期或全寿命或情景区分、Q、实际使用责任、资本阶段与闲置、未覆盖参与者支持、技术及待处理去向 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_lifecycle | 所有过程 | 纳入出租设备、媒介及必需附件制造、支持资产、配送退回、清洁测试、维修、实际运行、归属支持和报废。跨所有者或用户保留全生命周期责任；旧资产并非自动无负担。本 PCR 明确纳入资本，尽管所引产品温室气体标准不要求全部此类非归属性流。 | ghg-product-2011 |
| b_use | 运行 | 无论出租人或承租人付费，均纳入实现限定租赁功能所需且有证据的实际电力和其他物理使用，记录测量或调查的使用模式及情景限制。不得把客户全部家庭电力、宽带、观看内容、出行或独立购买视作租赁所致。实际新增归属性参与活动须增加具体服务或活动行并标记未解决数量。 | ghg-product-2011 |
| b_overlap | 所有清单行 | 供应方参考量 R 必须有限、正值且单位及配置兼容。制造、使用、维修、运输、处理和残余边界各有一位责任方；仅拆出未覆盖部分。整资产供应向量以原始资产尺寸或参考量为 R，不以分配片段为 R。不得重复组件清单、供应商已含电力、燃料、空驶、排放或处理。 | ghg-product-2011 |
| b_future | 资本; 维修; 报废 | 声明观察期间、已完成全寿命或前瞻全寿命。未来维修、更换、报废义务须有证据的数量或情景及不确定性，或明确缺口。以兼容的全寿命容量先向所有责任受益者分配原生全寿命义务，再匹配期间 Q；不得把全部报废负担压到报废年客户。实际结果替换原情景或采用守恒的版本差额，不得两者叠加。 | ghg-product-2011 |
| b_routes | 报废 | 处理卡是条件性编写候选，不证明路线发生或现时技术可获得性。匹配实际进料、含水率、涂层、聚合物、添加剂、灯管状态和组件拆除切点。供应范围须覆盖全部实际回收分数及下游拒收物、炉渣或粉尘、灰渣或烟气净化残余、废水与污泥，否则另设精确卡或缺口。发运不代表实际已处理。不得自动给予回收信用或假定未核实危险释放。 | jrc-displays-2020 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| capital | 自有设备、媒介与支持资本 | required | 始终评估自有资产；若无须证明仅外购供应 | 自有设备、媒介与支持资本 | 原始原生资产量与阶段容量 |
| service | 合同可用性与外购支持 | required | 全部已履行及失败承诺职责 | 合同可用性与外购支持 | Q 个合格职责小时服务包；原生外购服务 |
| operation | 运行、清洁、包装与管理 | required | 逐行采集实际活动或有证据的缺席 | 运行、清洁、包装与管理 | 原生 MJ 或 kg |
| repair | 组件更换 | conditional | 实际更换或前瞻义务 | 组件更换 | 按配置的原生件数 |
| logistics | 配送、回收与空驶调位 | conditional | 实际归属运输 | 配送、回收与空驶调位 | 载货 t km 与空驶车辆 km 分离 |
| retirement | 废物保管与实际处理 | required | 评估资产、媒介、耗材的实际与未来去向；记录无发生或待处理 | 废物保管与实际处理 | 发运 kg 与兼容实际处理 kg 分离 |

除必需参考产出外，各卡以真实发生为条件。交换不存在须有证据，不得虚构零。所列资产为具体起始候选；实际其他设备、有源扬声器、其他媒介基材、电池化学体系、维修件或去向须增加同等具体卡。重要数量范围尚未解决，须由兼容前景采集取得；不以无来源数值筛选范围暗示已覆盖。

### 过程：自有设备、媒介与支持资本（`capital`）

#### 输入

##### 产品流

###### LED 背光液晶电视（`asset_led_tv`）

必须执行的数量推导：由 cp_capital，对原始原生 N0 及有证据阶段驱动量应用 phase_capital；原生归属 B -> normalize_once B/Q -> 按原始兼容 R 一次 supplier_expansion。无寿命、质量或利用率默认值。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


LED 背光液晶显示职责；记录尺寸、分辨率、亮度与电源模式

- 选定流：LED 背光液晶电视
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capital`
- 来源：`jrc-displays-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_led_tv)
  - 上限：max(H_asset_led_tv)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_led_tv
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### OLED 电视（`asset_oled_tv`）

必须执行的数量推导：由 cp_capital，对原始原生 N0 及有证据阶段驱动量应用 phase_capital；原生归属 B -> normalize_once B/Q -> 按原始兼容 R 一次 supplier_expansion。无寿命、质量或利用率默认值。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


OLED 显示职责；区分面板构造与老化

- 选定流：OLED 电视
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capital`
- 来源：`jrc-displays-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_oled_tv)
  - 上限：max(H_asset_oled_tv)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_oled_tv
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 阴极射线管电视（`asset_crt_tv`）

必须执行的数量推导：由 cp_capital，对原始原生 N0 及有证据阶段驱动量应用 phase_capital；原生归属 B -> normalize_once B/Q -> 按原始兼容 R 一次 supplier_expansion。无寿命、质量或利用率默认值。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


阴极射线管显示职责；保留含铅玻璃与实际危险组件

- 选定流：阴极射线管电视
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capital`
- 来源：`jrc-displays-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_crt_tv)
  - 上限：max(H_asset_crt_tv)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_crt_tv
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷阴极荧光灯背光液晶电视（`asset_ccfl_tv`）

必须执行的数量推导：由 cp_capital，对原始原生 N0 及有证据阶段驱动量应用 phase_capital；原生归属 B -> normalize_once B/Q -> 按原始兼容 R 一次 supplier_expansion。无寿命、质量或利用率默认值。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


冷阴极荧光灯背光液晶显示职责；识别灯管汞及完整或破损状态

- 选定流：冷阴极荧光灯背光液晶电视
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capital`
- 来源：`jrc-displays-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_ccfl_tv)
  - 上限：max(H_asset_ccfl_tv)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_ccfl_tv
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 立体声音频放大器（`asset_amplifier`）

必须执行的数量推导：由 cp_capital，对原始原生 N0 及有证据阶段驱动量应用 phase_capital；原生归属 B -> normalize_once B/Q -> 按原始兼容 R 一次 supplier_expansion。无寿命、质量或利用率默认值。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


家庭立体声音频放大职责；记录输出规格与负载

- 选定流：立体声音频放大器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capital`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_amplifier)
  - 上限：max(H_asset_amplifier)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_amplifier
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 无源扬声器（`asset_speaker`）

必须执行的数量推导：由 cp_capital，对原始原生 N0 及有证据阶段驱动量应用 phase_capital；原生归属 B -> normalize_once B/Q -> 按原始兼容 R 一次 supplier_expansion。无寿命、质量或利用率默认值。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


无源声学重放职责；有源扬声器须另设配置特定卡

- 选定流：无源扬声器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capital`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_speaker)
  - 上限：max(H_asset_speaker)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_speaker
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 家用无线电接收机（`asset_radio`）

必须执行的数量推导：由 cp_capital，对原始原生 N0 及有证据阶段驱动量应用 phase_capital；原生归属 B -> normalize_once B/Q -> 按原始兼容 R 一次 supplier_expansion。无寿命、质量或利用率默认值。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


广播音频接收职责；记录接收制式与供电配置

- 选定流：家用无线电接收机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capital`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_radio)
  - 上限：max(H_asset_radio)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_radio
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 家用音频磁带座（`asset_tape_deck`）

必须执行的数量推导：由 cp_capital，对原始原生 N0 及有证据阶段驱动量应用 phase_capital；原生归属 B -> normalize_once B/Q -> 按原始兼容 R 一次 supplier_expansion。无寿命、质量或利用率默认值。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


音频磁带重放或录制职责；披露实际机芯

- 选定流：家用音频磁带座
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capital`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_tape_deck)
  - 上限：max(H_asset_tape_deck)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_tape_deck
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 家用录像机（`asset_vcr`）

必须执行的数量推导：由 cp_capital，对原始原生 N0 及有证据阶段驱动量应用 phase_capital；原生归属 B -> normalize_once B/Q -> 按原始兼容 R 一次 supplier_expansion。无寿命、质量或利用率默认值。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


录像带播放或录制设备职责；出租的预录视频内容不在本类

- 选定流：家用录像机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capital`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_vcr)
  - 上限：max(H_asset_vcr)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_vcr
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 家用音频光盘播放机（`asset_cd_player`）

必须执行的数量推导：由 cp_capital，对原始原生 N0 及有证据阶段驱动量应用 phase_capital；原生归属 B -> normalize_once B/Q -> 按原始兼容 R 一次 supplier_expansion。无寿命、质量或利用率默认值。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


音频光盘播放职责；其他类似播放器仍在范围内并须增加具体卡

- 选定流：家用音频光盘播放机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capital`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_cd_player)
  - 上限：max(H_asset_cd_player)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_cd_player
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 唱片播放机（`asset_turntable`）

必须执行的数量推导：由 cp_capital，对原始原生 N0 及有证据阶段驱动量应用 phase_capital；原生归属 B -> normalize_once B/Q -> 按原始兼容 R 一次 supplier_expansion。无寿命、质量或利用率默认值。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


音频唱片重放职责；记录驱动及拾音配置

- 选定流：唱片播放机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capital`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_turntable)
  - 上限：max(H_asset_turntable)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_turntable
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 预录聚氯乙烯音频唱片（`asset_vinyl_record`）

必须执行的数量推导：由 cp_capital，对原始原生 N0 及有证据阶段驱动量应用 phase_capital；原生归属 B -> normalize_once B/Q -> 按原始兼容 R 一次 supplier_expansion。无寿命、质量或利用率默认值。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


音频内容实体媒介可用职责；核实实际基材、节目、时长与状态

- 选定流：预录聚氯乙烯音频唱片
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capital`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_vinyl_record)
  - 上限：max(H_asset_vinyl_record)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_vinyl_record
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 预录聚对苯二甲酸乙二醇酯（PET）基音频盒式磁带（`asset_audio_cassette`）

必须执行的数量推导：由 cp_capital，对原始原生 N0 及有证据阶段驱动量应用 phase_capital；原生归属 B -> normalize_once B/Q -> 按原始兼容 R 一次 supplier_expansion。无寿命、质量或利用率默认值。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


音频内容实体媒介可用职责；记录磁带涂层、外壳与卷轴范围

- 选定流：预录聚对苯二甲酸乙二醇酯（PET）基音频盒式磁带
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capital`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_audio_cassette)
  - 上限：max(H_asset_audio_cassette)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_audio_cassette
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 预录聚碳酸酯音频光盘（`asset_audio_cd`）

必须执行的数量推导：由 cp_capital，对原始原生 N0 及有证据阶段驱动量应用 phase_capital；原生归属 B -> normalize_once B/Q -> 按原始兼容 R 一次 supplier_expansion。无寿命、质量或利用率默认值。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


音频内容实体媒介可用职责；记录涂层与盒体范围；视频或游戏光盘另类

- 选定流：预录聚碳酸酯音频光盘
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capital`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_audio_cd)
  - 上限：max(H_asset_audio_cd)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_audio_cd
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 红外遥控器（`asset_remote`）

必须执行的数量推导：由 cp_capital，对原始原生 N0 及有证据阶段驱动量应用 phase_capital；原生归属 B -> normalize_once B/Q -> 按原始兼容 R 一次 supplier_expansion。无寿命、质量或利用率默认值。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


声明的主要职责所需附件；随套组提供时不增加职责产出

- 选定流：红外遥控器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capital`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_remote)
  - 上限：max(H_asset_remote)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_remote
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 绝缘铜芯音频连接线（`asset_cable`）

必须执行的数量推导：由 cp_capital，对原始原生 N0 及有证据阶段驱动量应用 phase_capital；原生归属 B -> normalize_once B/Q -> 按原始兼容 R 一次 supplier_expansion。无寿命、质量或利用率默认值。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


声明系统所需附件；一致记录原始长度与配置

- 选定流：绝缘铜芯音频连接线
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capital`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_cable)
  - 上限：max(H_asset_cable)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_cable
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 租赁设备仓库建筑（`asset_warehouse`）

必须执行的数量推导：由 cp_capital，对原始原生 N0 及有证据阶段驱动量应用 phase_capital；原生归属 B -> normalize_once B/Q -> 按原始兼容 R 一次 supplier_expansion。无寿命、质量或利用率默认值。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


自有仓储支持建筑；原始建筑参考量与实际占用、闲置容量

- 选定流：租赁设备仓库建筑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capital`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_warehouse)
  - 上限：max(H_asset_warehouse)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_warehouse
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 租赁管理台式计算机（`asset_computer`）

必须执行的数量推导：由 cp_capital，对原始原生 N0 及有证据阶段驱动量应用 phase_capital；原生归属 B -> normalize_once B/Q -> 按原始兼容 R 一次 supplier_expansion。无寿命、质量或利用率默认值。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


自有管理硬件；区分其他业务与闲置容量

- 选定流：租赁管理台式计算机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capital`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_computer)
  - 上限：max(H_asset_computer)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_computer
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：合同可用性与外购支持（`service`）

#### 输入

##### 产品流

###### LED 背光液晶电视转租服务（`subrental_tv`）

必须执行的数量推导：由 cp_service，独立采集验收的原生服务小时或事件，细分职责，仅共享时 native_attribution；B -> normalize_once B/Q -> 按兼容服务 R 一次 supplier_expansion。不摊销自有资本。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


仅限外购液晶电视租赁小时；其他转租功能须设独立具体行。同一职责片段的自有制造负担与转租互斥。

- 选定流：LED 背光液晶电视转租服务
- 流属性/单位：时长 / h
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_service`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_subrental_tv)
  - 上限：max(H_subrental_tv)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 subrental_tv
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 立体声放大器维修服务（`outsourced_repair`）

必须执行的数量推导：由 cp_service，独立采集验收的原生服务小时或事件，细分职责，仅共享时 native_attribution；B -> normalize_once B/Q -> 按兼容服务 R 一次 supplier_expansion。不摊销自有资本。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


仅限有正值供应方参考量及明确维修内容的外购放大器维修事件；其他设备外包维修增加具体卡。

- 选定流：立体声放大器维修服务
- 流属性/单位：维修事件数 / 维修事件
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_service`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_outsourced_repair)
  - 上限：max(H_outsourced_repair)
  - 单位：repair event
  - 基准：每参考流，按 qa_matched_records 独立核对 outsourced_repair
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 产品流

###### 已履行家庭娱乐租赁职责小时服务包（`rental_output`）

必须执行的数量推导：1 Item(s) 的已定义单职责小时服务包；Q 来自 duty_hours 及 cp_service。参考产出不进入采购或处理清单展开。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


一种具有明确性能的功能，实际可用一个经过小时。参考产出不是采购交换。

- 选定流：已履行家庭娱乐租赁职责小时服务包
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_service`
- 来源：`ghg-product-2011`
- 数量范围：参考产出归一化校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：Item(s)
  - 基准：每参考流的合格参考产出
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：运行、清洁、包装与管理（`operation`）

#### 输入

##### 产品流

###### 交流电（`op_electricity`）

必须执行的数量推导：由 cp_operation，采集本项确切原生量，转换单位，仅共享时作互斥 native_attribution；归属 B -> normalize_once B/Q -> 一次 supplier_expansion。已归属数量绕过再次分配。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


实际设备开机、待机、关机、测试、仓储及归属管理用电；分开保存表计与状态时长。排除供应商已含电力。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_operation`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_op_electricity)
  - 上限：max(H_op_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 op_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 自来水（`water`）

必须执行的数量推导：由 cp_operation，采集本项确切原生量，转换单位，仅共享时作互斥 native_attribution；归属 B -> normalize_once B/Q -> 一次 supplier_expansion。已归属数量绕过再次分配。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


仅限实际跨界清洁用水；清洁废水单列。

- 选定流：自来水
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_operation`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water)
  - 上限：max(H_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 异丙醇（`isopropanol`）

必须执行的数量推导：由 cp_operation，采集本项确切原生量，转换单位，仅共享时作互斥 native_attribution；归属 B -> normalize_once B/Q -> 一次 supplier_expansion。已归属数量绕过再次分配。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


仅限实际清洁消耗及此前未记上游负担批次的不可逆损失或丢弃；记录组成，不得把废溶剂视作空气排放。

- 选定流：异丙醇
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_operation`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_isopropanol)
  - 上限：max(H_isopropanol)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 isopropanol
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 聚酯超细纤维清洁布（`cloth`）

必须执行的数量推导：由 cp_reusable，按原始干态或调湿原生质量 M0_kg 及守恒残余容量阶段使用 reusable_mass B_kg=M0_kg*f_r*d_r/C_r；绕过耗材发出路径及再次 native_attribution。随后 normalize_once B_kg/Q -> 按原始兼容质量参考量 R_kg 一次 supplier_expansion。这是制造负担当量 kg，不是每次发出时实际消耗质量；实物损失与报废另记。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


可重复用清洁布；负担随有证据的服务容量、实际更换及最终去向分配。

- 选定流：聚酯超细纤维清洁布
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_reusable`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cloth)
  - 上限：max(H_cloth)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 cloth
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 瓦楞纸板箱（`carton`）

必须执行的数量推导：由 cp_reusable，按原始干态或调湿原生质量 M0_kg 及守恒残余容量阶段使用 reusable_mass B_kg=M0_kg*f_r*d_r/C_r；绕过耗材发出路径及再次 native_attribution。随后 normalize_once B_kg/Q -> 按原始兼容质量参考量 R_kg 一次 supplier_expansion。这是制造负担当量 kg，不是每次发出时实际消耗质量；实物损失与报废另记。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


跟踪同一纸箱反复使用中的原始制造质量；真实更换另立原始质量批次，不按每次发出重新购入。实物损失或报废及其去向与制造负担分配分开。

- 选定流：瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_reusable`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_carton)
  - 上限：max(H_carton)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 carton
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 低密度聚乙烯包装膜（`film`）

必须执行的数量推导：由 cp_operation，采集本项确切原生量，转换单位，仅共享时作互斥 native_attribution；归属 B -> normalize_once B/Q -> 一次 supplier_expansion。已归属数量绕过再次分配。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


实际消耗或不可逆损失的膜；区分库存与退回批次。

- 选定流：低密度聚乙烯包装膜
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_operation`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_film)
  - 上限：max(H_film)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 film
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 基本流

###### 异丙醇，排放至空气（`ipa_air`）

必须执行的数量推导：由 cp_operation，独立有证据的归属基本质量 E -> 仅 normalize_once E/Q；不做产品或处理供应商展开，不以未解释残差为空气量。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


仅限有独立证据的前景空气边界溶剂蒸发量；收集的溶液及未解释平衡残差不得视为排放。

- 选定流：异丙醇，排放至空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_operation`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ipa_air)
  - 上限：max(H_ipa_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 ipa_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：组件更换（`repair`）

#### 输入

##### 产品流

###### LED 背光液晶替换面板组件（`panel`）

必须执行的数量推导：由 cp_repair，采集本项确切原生量，转换单位，仅共享时作互斥 native_attribution；归属 B -> normalize_once B/Q -> 一次 supplier_expansion。已归属数量绕过再次分配。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


仅限匹配替换组件；同次维修不得再次采购整机负担。

- 选定流：LED 背光液晶替换面板组件
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_repair`
- 来源：`jrc-displays-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_panel)
  - 上限：max(H_panel)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 panel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 电视替换电源电路板（`power_board`）

必须执行的数量推导：由 cp_repair，采集本项确切原生量，转换单位，仅共享时作互斥 native_attribution；归属 B -> normalize_once B/Q -> 一次 supplier_expansion。已归属数量绕过再次分配。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


实际兼容电路板替换；供应商组件已含的元件不重复。

- 选定流：电视替换电源电路板
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_repair`
- 来源：`jrc-displays-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_power_board)
  - 上限：max(H_power_board)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 power_board
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 电视替换主电路板（`main_board`）

必须执行的数量推导：由 cp_repair，采集本项确切原生量，转换单位，仅共享时作互斥 native_attribution；归属 B -> normalize_once B/Q -> 一次 supplier_expansion。已归属数量绕过再次分配。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


实际主板更换；需配置与供应范围。

- 选定流：电视替换主电路板
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_repair`
- 来源：`jrc-displays-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_main_board)
  - 上限：max(H_main_board)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 main_board
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 橡胶音频磁带传动带（`belt`）

必须执行的数量推导：由 cp_repair，采集本项确切原生量，转换单位，仅共享时作互斥 native_attribution；归属 B -> normalize_once B/Q -> 一次 supplier_expansion。已归属数量绕过再次分配。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


实际磁带机芯维修；识别弹性体与尺寸。

- 选定流：橡胶音频磁带传动带
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_repair`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_belt)
  - 上限：max(H_belt)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 belt
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 音频光盘光学拾取组件（`pickup`）

必须执行的数量推导：由 cp_repair，采集本项确切原生量，转换单位，仅共享时作互斥 native_attribution；归属 B -> normalize_once B/Q -> 一次 supplier_expansion。已归属数量绕过再次分配。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


实际兼容音频光盘机维修。

- 选定流：音频光盘光学拾取组件
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_repair`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_pickup)
  - 上限：max(H_pickup)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 pickup
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 碱性锌二氧化锰电池（`alkaline_cell`）

必须执行的数量推导：由 cp_repair，采集本项确切原生量，转换单位，仅共享时作互斥 native_attribution；归属 B -> normalize_once B/Q -> 一次 supplier_expansion。已归属数量绕过再次分配。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


实际遥控器或收音机耗用电池；说明化学体系与壳体范围；不得替代锂离子电池。

- 选定流：碱性锌二氧化锰电池
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_repair`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_alkaline_cell)
  - 上限：max(H_alkaline_cell)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 alkaline_cell
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：配送、回收与空驶调位（`logistics`）

#### 输入

##### 产品流

###### 租赁设备公路货运服务（`loaded_freight`）

必须执行的数量推导：由 cp_logistics，按本卡原生单位使用 freight_separation；已经行程归属的量绕过再次分配；原生 B -> normalize_once B/Q -> 一次 supplier_expansion。不得添加供应商已含空驶。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


外购载货运输；记录不含车辆的货物质量与分段距离，声明供应方是否包含空驶返回。

- 选定流：租赁设备公路货运服务
- 流属性/单位：货运（质量*距离） / t km
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_logistics`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_loaded_freight)
  - 上限：max(H_loaded_freight)
  - 单位：t km
  - 基准：每参考流，按 qa_matched_records 独立核对 loaded_freight
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 轻型厢式车空驶调位服务（`empty_van`）

必须执行的数量推导：由 cp_logistics，按本卡原生单位使用 freight_separation；已经行程归属的量绕过再次分配；原生 B -> normalize_once B/Q -> 一次 supplier_expansion。不得添加供应商已含空驶。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


仅限货运供应范围外实际厢式车空驶路段；需兼容的车辆距离供应商，不乘载货质量。

- 选定流：轻型厢式车空驶调位服务
- 流属性/单位：车辆距离 / vehicle km
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_logistics`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_empty_van)
  - 上限：max(H_empty_van)
  - 单位：vehicle km
  - 基准：每参考流，按 qa_matched_records 独立核对 empty_van
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：废物保管与实际处理（`retirement`）

#### 输入

##### 产品流

###### 废 LED 背光液晶电视人工拆解去污染服务（`treat_lcd`）

必须执行的数量推导：由 cp_retirement，使用兼容的实际处理进料 kg；区分情景或待处理并替换既往情景。互斥义务分配 -> 原生 B -> normalize_once B/Q -> 一次 supplier_expansion。闭合技术特定残余，不再次展开已含去向。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


为 waste_lcd_tv 编写的条件技术候选；必须有实际路线证据，历史文献不确立此路线。拆解前称量的完整 LED 液晶电视；供应范围须闭合面板、电路板、聚合物、金属及实际残余。

- 选定流：废 LED 背光液晶电视人工拆解去污染服务
- 流属性/单位：质量 / kg处理投入
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`jrc-displays-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_lcd)
  - 上限：max(H_treat_lcd)
  - 单位：kg feed treated
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_lcd
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废冷阴极荧光灯液晶电视拆灯拆解服务（`treat_ccfl`）

必须执行的数量推导：由 cp_retirement，使用兼容的实际处理进料 kg；区分情景或待处理并替换既往情景。互斥义务分配 -> 原生 B -> normalize_once B/Q -> 一次 supplier_expansion。闭合技术特定残余，不再次展开已含去向。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


为 waste_ccfl_tv 编写的条件技术候选；必须有实际路线证据，历史文献不确立此路线。完整冷阴极荧光灯电视，须有灯管完整或破损证据；明确含汞灯管回收及残余闭合。

- 选定流：废冷阴极荧光灯液晶电视拆灯拆解服务
- 流属性/单位：质量 / kg处理投入
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`jrc-displays-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_ccfl)
  - 上限：max(H_treat_ccfl)
  - 单位：kg feed treated
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_ccfl
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废阴极射线管电视分离去污染服务（`treat_crt`）

必须执行的数量推导：由 cp_retirement，使用兼容的实际处理进料 kg；区分情景或待处理并替换既往情景。互斥义务分配 -> 原生 B -> normalize_once B/Q -> 一次 supplier_expansion。闭合技术特定残余，不再次展开已含去向。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


为 waste_crt_tv 编写的条件技术候选；必须有实际路线证据，历史文献不确立此路线。完整阴极射线管电视；区分屏玻璃、含铅锥玻璃、荧光粉尘及电路板，核实下游玻璃路线及危险残余闭合。

- 选定流：废阴极射线管电视分离去污染服务
- 流属性/单位：质量 / kg处理投入
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`jrc-displays-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_crt)
  - 上限：max(H_treat_crt)
  - 单位：kg feed treated
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_crt
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废立体声放大器人工拆解服务（`treat_amp`）

必须执行的数量推导：由 cp_retirement，使用兼容的实际处理进料 kg；区分情景或待处理并替换既往情景。互斥义务分配 -> 原生 B -> normalize_once B/Q -> 一次 supplier_expansion。闭合技术特定残余，不再次展开已含去向。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


为 waste_amplifier 编写的条件技术候选；必须有实际路线证据，历史文献不确立此路线。实际放大器进料及变压器、电路板、壳体清单；铜、金属、塑料分数与未回收残余仍有归属。

- 选定流：废立体声放大器人工拆解服务
- 流属性/单位：质量 / kg处理投入
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_amp)
  - 上限：max(H_treat_amp)
  - 单位：kg feed treated
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_amp
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废家用录像机人工拆解服务（`treat_vcr`）

必须执行的数量推导：由 cp_retirement，使用兼容的实际处理进料 kg；区分情景或待处理并替换既往情景。互斥义务分配 -> 原生 B -> normalize_once B/Q -> 一次 supplier_expansion。闭合技术特定残余，不再次展开已含去向。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


为 waste_vcr 编写的条件技术候选；必须有实际路线证据，历史文献不确立此路线。实际家用录像机进料；包含电机、走带机构、电路板、壳体及下游残余。

- 选定流：废家用录像机人工拆解服务
- 流属性/单位：质量 / kg处理投入
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_vcr)
  - 上限：max(H_treat_vcr)
  - 单位：kg feed treated
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_vcr
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废聚氯乙烯唱片机械材料回收服务（`treat_vinyl`）

必须执行的数量推导：由 cp_retirement，使用兼容的实际处理进料 kg；区分情景或待处理并替换既往情景。互斥义务分配 -> 原生 B -> normalize_once B/Q -> 一次 supplier_expansion。闭合技术特定残余，不再次展开已含去向。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


为 waste_vinyl 编写的条件技术候选；必须有实际路线证据，历史文献不确立此路线。经核实的聚氯乙烯唱片，不含已单独拆除的封套；实际粉碎分选及添加剂兼容性；污染物与拒收物须有下游责任方。

- 选定流：废聚氯乙烯唱片机械材料回收服务
- 流属性/单位：质量 / kg处理投入
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_vinyl)
  - 上限：max(H_treat_vinyl)
  - 单位：kg feed treated
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_vinyl
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废音频光盘机械分离及聚合物回收服务（`treat_cd`）

必须执行的数量推导：由 cp_retirement，使用兼容的实际处理进料 kg；区分情景或待处理并替换既往情景。互斥义务分配 -> 原生 B -> normalize_once B/Q -> 一次 supplier_expansion。闭合技术特定残余，不再次展开已含去向。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


为 waste_audio_cd 编写的条件技术候选；必须有实际路线证据，历史文献不确立此路线。聚碳酸酯音频光盘，测定涂层和标签范围；盒体已单列时排除；记录实际脱层分选残余。

- 选定流：废音频光盘机械分离及聚合物回收服务
- 流属性/单位：质量 / kg处理投入
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_cd)
  - 上限：max(H_treat_cd)
  - 单位：kg feed treated
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_cd
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废聚对苯二甲酸乙二醇酯（PET）音频磁带受控焚烧服务（`treat_tape`）

必须执行的数量推导：由 cp_retirement，使用兼容的实际处理进料 kg；区分情景或待处理并替换既往情景。互斥义务分配 -> 原生 B -> normalize_once B/Q -> 一次 supplier_expansion。闭合技术特定残余，不再次展开已含去向。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


为 waste_cassette 编写的条件技术候选；必须有实际路线证据，历史文献不确立此路线。有证据拆除壳体卷轴后的聚对苯二甲酸乙二醇酯（PET）磁带分数；测定金属涂层与含水率；壳体卷轴、灰渣与烟气净化残余须闭合；完整磁带盒不得套用磁带参考量。

- 选定流：废聚对苯二甲酸乙二醇酯（PET）音频磁带受控焚烧服务
- 流属性/单位：质量 / kg处理投入
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_tape)
  - 上限：max(H_treat_tape)
  - 单位：kg feed treated
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_tape
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废电视电路板铜冶炼回收服务（`treat_pcb`）

必须执行的数量推导：由 cp_retirement，使用兼容的实际处理进料 kg；区分情景或待处理并替换既往情景。互斥义务分配 -> 原生 B -> normalize_once B/Q -> 一次 supplier_expansion。闭合技术特定残余，不再次展开已含去向。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


为 waste_pcb 编写的条件技术候选；必须有实际路线证据，历史文献不确立此路线。已拆除、称量且实际铜冶炼路线接受的电视电路板；金属分数、炉渣、粉尘及尾气处理由供应方承担或列明缺口。

- 选定流：废电视电路板铜冶炼回收服务
- 流属性/单位：质量 / kg处理投入
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`jrc-displays-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_pcb)
  - 上限：max(H_treat_pcb)
  - 单位：kg feed treated
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_pcb
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废碱性电池机械及湿法冶金回收服务（`treat_alkaline`）

必须执行的数量推导：由 cp_retirement，使用兼容的实际处理进料 kg；区分情景或待处理并替换既往情景。互斥义务分配 -> 原生 B -> normalize_once B/Q -> 一次 supplier_expansion。闭合技术特定残余，不再次展开已含去向。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


为 waste_alkaline 编写的条件技术候选；必须有实际路线证据，历史文献不确立此路线。实际碱性锌二氧化锰电池，不是锂离子电池；核实工厂接收、电解液废水、滤饼及金属产物闭合。

- 选定流：废碱性电池机械及湿法冶金回收服务
- 流属性/单位：质量 / kg处理投入
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_alkaline)
  - 上限：max(H_treat_alkaline)
  - 单位：kg feed treated
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_alkaline
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废瓦楞纸箱制浆回收服务（`treat_carton`）

必须执行的数量推导：由 cp_retirement，使用兼容的实际处理进料 kg；区分情景或待处理并替换既往情景。互斥义务分配 -> 原生 B -> normalize_once B/Q -> 一次 supplier_expansion。闭合技术特定残余，不再次展开已含去向。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


为 waste_carton 编写的条件技术候选；必须有实际路线证据，历史文献不确立此路线。实际含水率、污染及被接收纸分数；覆盖拒收物和污泥去向。

- 选定流：废瓦楞纸箱制浆回收服务
- 流属性/单位：质量 / kg处理投入
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_carton)
  - 上限：max(H_treat_carton)
  - 单位：kg feed treated
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_carton
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废低密度聚乙烯膜机械回收服务（`treat_film`）

必须执行的数量推导：由 cp_retirement，使用兼容的实际处理进料 kg；区分情景或待处理并替换既往情景。互斥义务分配 -> 原生 B -> normalize_once B/Q -> 一次 supplier_expansion。闭合技术特定残余，不再次展开已含去向。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


为 waste_film 编写的条件技术候选；必须有实际路线证据，历史文献不确立此路线。实际分选后的单一低密度聚乙烯膜；记录污染和含水率；闭合清洗废水及拒收物。

- 选定流：废低密度聚乙烯膜机械回收服务
- 流属性/单位：质量 / kg处理投入
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_film)
  - 上限：max(H_treat_film)
  - 单位：kg feed treated
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_film
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废异丙醇溶液受控焚烧服务（`treat_solvent`）

必须执行的数量推导：由 cp_retirement，使用兼容的实际处理进料 kg；区分情景或待处理并替换既往情景。互斥义务分配 -> 原生 B -> normalize_once B/Q -> 一次 supplier_expansion。闭合技术特定残余，不再次展开已含去向。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


为 waste_solvent 编写的条件技术候选；必须有实际路线证据，历史文献不确立此路线。实际收集且非空气排放的废溶剂溶液及其含水率；闭合接收、燃烧、尾气、灰渣和烟气净化范围。

- 选定流：废异丙醇溶液受控焚烧服务
- 流属性/单位：质量 / kg处理投入
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_solvent)
  - 上限：max(H_treat_solvent)
  - 单位：kg feed treated
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_solvent
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 清洁废水活性污泥及二次沉淀处理服务（`treat_water`）

必须执行的数量推导：由 cp_retirement，使用兼容的实际处理进料 kg；区分情景或待处理并替换既往情景。互斥义务分配 -> 原生 B -> normalize_once B/Q -> 一次 supplier_expansion。闭合技术特定残余，不再次展开已含去向。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


为 waste_wastewater 编写的条件技术候选；必须有实际路线证据，历史文献不确立此路线。仅限实际常规好氧活性污泥处理并经二次沉淀的已接收湿态清洁废水；测量化学需氧量、异丙醇或其他溶剂含量、含水率及毒性。核实运营方接收与按已接收湿进水 kg 的兼容 R；不假定溶剂浓度限值或去除效率。供应范围须负责曝气、沉淀、出水及其排放清单、剩余活性污泥或浮渣及其实际处理；未覆盖出水、污泥或残余须设具体卡或缺口。实际其他处理技术仍在范围内，须有独立具体候选卡与证据，不自动由本路线代表。

- 选定流：清洁废水活性污泥及二次沉淀处理服务
- 流属性/单位：质量 / kg处理投入
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_water)
  - 上限：max(H_treat_water)
  - 单位：kg feed treated
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 废 LED 背光液晶电视（`waste_lcd_tv`）

必须执行的数量推导：由 cp_retirement，实测发运原生 kg -> 互斥全寿命或期间义务分配 -> B -> normalize_once B/Q，仅作为废物台账；绝不展开此发运供应商。记录待处理暂存；实际处理另卡。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


条件性的实际发运流，须明确采样或交接切点、组成、含水率与组件拆除状态；发运本身不展开负担。其他真实废物须设独立具体行。

- 选定流：废 LED 背光液晶电视
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_lcd_tv)
  - 上限：max(H_waste_lcd_tv)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_lcd_tv
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废冷阴极荧光灯背光液晶电视（`waste_ccfl_tv`）

必须执行的数量推导：由 cp_retirement，实测发运原生 kg -> 互斥全寿命或期间义务分配 -> B -> normalize_once B/Q，仅作为废物台账；绝不展开此发运供应商。记录待处理暂存；实际处理另卡。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


条件性的实际发运流，须明确采样或交接切点、组成、含水率与组件拆除状态；发运本身不展开负担。其他真实废物须设独立具体行。

- 选定流：废冷阴极荧光灯背光液晶电视
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_ccfl_tv)
  - 上限：max(H_waste_ccfl_tv)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_ccfl_tv
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废阴极射线管电视（`waste_crt_tv`）

必须执行的数量推导：由 cp_retirement，实测发运原生 kg -> 互斥全寿命或期间义务分配 -> B -> normalize_once B/Q，仅作为废物台账；绝不展开此发运供应商。记录待处理暂存；实际处理另卡。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


条件性的实际发运流，须明确采样或交接切点、组成、含水率与组件拆除状态；发运本身不展开负担。其他真实废物须设独立具体行。

- 选定流：废阴极射线管电视
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_crt_tv)
  - 上限：max(H_waste_crt_tv)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_crt_tv
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废立体声放大器（`waste_amplifier`）

必须执行的数量推导：由 cp_retirement，实测发运原生 kg -> 互斥全寿命或期间义务分配 -> B -> normalize_once B/Q，仅作为废物台账；绝不展开此发运供应商。记录待处理暂存；实际处理另卡。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


条件性的实际发运流，须明确采样或交接切点、组成、含水率与组件拆除状态；发运本身不展开负担。其他真实废物须设独立具体行。

- 选定流：废立体声放大器
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_amplifier)
  - 上限：max(H_waste_amplifier)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_amplifier
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废家用录像机（`waste_vcr`）

必须执行的数量推导：由 cp_retirement，实测发运原生 kg -> 互斥全寿命或期间义务分配 -> B -> normalize_once B/Q，仅作为废物台账；绝不展开此发运供应商。记录待处理暂存；实际处理另卡。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


条件性的实际发运流，须明确采样或交接切点、组成、含水率与组件拆除状态；发运本身不展开负担。其他真实废物须设独立具体行。

- 选定流：废家用录像机
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_vcr)
  - 上限：max(H_waste_vcr)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_vcr
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废聚氯乙烯唱片（`waste_vinyl`）

必须执行的数量推导：由 cp_retirement，实测发运原生 kg -> 互斥全寿命或期间义务分配 -> B -> normalize_once B/Q，仅作为废物台账；绝不展开此发运供应商。记录待处理暂存；实际处理另卡。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


条件性的实际发运流，须明确采样或交接切点、组成、含水率与组件拆除状态；发运本身不展开负担。其他真实废物须设独立具体行。

- 选定流：废聚氯乙烯唱片
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_vinyl)
  - 上限：max(H_waste_vinyl)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_vinyl
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废聚对苯二甲酸乙二醇酯（PET）基音频盒式磁带（`waste_cassette`）

必须执行的数量推导：由 cp_retirement，实测发运原生 kg -> 互斥全寿命或期间义务分配 -> B -> normalize_once B/Q，仅作为废物台账；绝不展开此发运供应商。记录待处理暂存；实际处理另卡。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


条件性的实际发运流，须明确采样或交接切点、组成、含水率与组件拆除状态；发运本身不展开负担。其他真实废物须设独立具体行。

- 选定流：废聚对苯二甲酸乙二醇酯（PET）基音频盒式磁带
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_cassette)
  - 上限：max(H_waste_cassette)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_cassette
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废聚碳酸酯音频光盘（`waste_audio_cd`）

必须执行的数量推导：由 cp_retirement，实测发运原生 kg -> 互斥全寿命或期间义务分配 -> B -> normalize_once B/Q，仅作为废物台账；绝不展开此发运供应商。记录待处理暂存；实际处理另卡。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


条件性的实际发运流，须明确采样或交接切点、组成、含水率与组件拆除状态；发运本身不展开负担。其他真实废物须设独立具体行。

- 选定流：废聚碳酸酯音频光盘
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_audio_cd)
  - 上限：max(H_waste_audio_cd)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_audio_cd
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废电视印刷电路板（`waste_pcb`）

必须执行的数量推导：由 cp_retirement，实测发运原生 kg -> 互斥全寿命或期间义务分配 -> B -> normalize_once B/Q，仅作为废物台账；绝不展开此发运供应商。记录待处理暂存；实际处理另卡。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


条件性的实际发运流，须明确采样或交接切点、组成、含水率与组件拆除状态；发运本身不展开负担。其他真实废物须设独立具体行。

- 选定流：废电视印刷电路板
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_pcb)
  - 上限：max(H_waste_pcb)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_pcb
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废碱性锌二氧化锰电池（`waste_alkaline`）

必须执行的数量推导：由 cp_retirement，实测发运原生 kg -> 互斥全寿命或期间义务分配 -> B -> normalize_once B/Q，仅作为废物台账；绝不展开此发运供应商。记录待处理暂存；实际处理另卡。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


条件性的实际发运流，须明确采样或交接切点、组成、含水率与组件拆除状态；发运本身不展开负担。其他真实废物须设独立具体行。

- 选定流：废碱性锌二氧化锰电池
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_alkaline)
  - 上限：max(H_waste_alkaline)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_alkaline
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废瓦楞纸板箱（`waste_carton`）

必须执行的数量推导：由 cp_retirement，实测发运原生 kg -> 互斥全寿命或期间义务分配 -> B -> normalize_once B/Q，仅作为废物台账；绝不展开此发运供应商。记录待处理暂存；实际处理另卡。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


条件性的实际发运流，须明确采样或交接切点、组成、含水率与组件拆除状态；发运本身不展开负担。其他真实废物须设独立具体行。

- 选定流：废瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_carton)
  - 上限：max(H_waste_carton)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_carton
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废低密度聚乙烯包装膜（`waste_film`）

必须执行的数量推导：由 cp_retirement，实测发运原生 kg -> 互斥全寿命或期间义务分配 -> B -> normalize_once B/Q，仅作为废物台账；绝不展开此发运供应商。记录待处理暂存；实际处理另卡。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


条件性的实际发运流，须明确采样或交接切点、组成、含水率与组件拆除状态；发运本身不展开负担。其他真实废物须设独立具体行。

- 选定流：废低密度聚乙烯包装膜
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_film)
  - 上限：max(H_waste_film)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_film
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废异丙醇清洗液（`waste_solvent`）

必须执行的数量推导：由 cp_retirement，实测发运原生 kg -> 互斥全寿命或期间义务分配 -> B -> normalize_once B/Q，仅作为废物台账；绝不展开此发运供应商。记录待处理暂存；实际处理另卡。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


条件性的实际发运流，须明确采样或交接切点、组成、含水率与组件拆除状态；发运本身不展开负担。其他真实废物须设独立具体行。

- 选定流：废异丙醇清洗液
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_solvent)
  - 上限：max(H_waste_solvent)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_solvent
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 清洁废水（`waste_wastewater`）

必须执行的数量推导：由 cp_retirement，实测发运原生 kg -> 互斥全寿命或期间义务分配 -> B -> normalize_once B/Q，仅作为废物台账；绝不展开此发运供应商。记录待处理暂存；实际处理另卡。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


条件性的实际发运流，须明确采样或交接切点、组成、含水率与组件拆除状态；发运本身不展开负担。其他真实废物须设独立具体行。

- 选定流：清洁废水
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_wastewater)
  - 上限：max(H_waste_wastewater)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_wastewater
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 汞，排放至空气（`mercury_air`）

必须执行的数量推导：由 cp_retirement，独立有证据的归属基本质量 E -> 仅 normalize_once E/Q；不做产品或处理供应商展开，不以未解释残差为空气量。

原始采集及归一化条件：每参考流；一个同功能层合格职责小时服务包


仅限自有保管中破损冷阴极荧光灯实际独立测量或有依据的释放，记录来源、废物流、事件及隔室。按 cp_retirement 核对所含汞与匹配总废物流独立平衡；发运仅含实测释放后剩余汞。不得加上供应商已含释放、收集的含汞废物或整灯质量，不得从实测发运再次扣空气损失。

- 选定流：汞，排放至空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_mercury_air)
  - 上限：max(H_mercury_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 mercury_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_stage | 所有清单行 | 每个数量有唯一类型责任链：原始记录 -> 原生单位转换 -> 互斥分配 -> 归属原生量 B -> B/Q -> 可选供应商展开。直接或已经归属的量绕过共享分配。已展开环境向量 I 不是原生量 B，不得反馈为资本量或再次除以 Q。 | ghg-product-2011 |
| a_shared | 共享池 | 优先按直接记录细分。对正值共享池 T，使用 B=T*d_target/sum(d_all)，驱动量须完整、有限、非负，包含全部产品、失败工作和闲置容量；分母为正且目标受限。零池绕过除法；未知正池保持未解决。行程或供应商已分配后不得再分配。租金或收入不是通用物理驱动量。 | ghg-product-2011 |
| a_capital | 资本 | 对每个原始原生资产数量 N0，阶段 p 同时冻结期初残余比例 f_p 和剩余容量 C_p；分配 B_p,t=N0*f_p*d_p,t/C_p。要求有限 N0>0、C_p>0、0<=f_p<=1，且全部受益者或闲置驱动量互斥、非负且 sum(d)<=C_p。保留闲置，不默默重新分给已履行小时。寿命修订采用完整版本重述或守恒剩余阶段，不在已有记账后重新摊销原始总量。报废残余为 N0*f_p 减去全部当前阶段记账，包含闲置。全历史分配加残余等于 N0。 | ghg-product-2011 |
| a_services | 服务 | 外购转租小时及维修事件是独立采集的原生服务，具有自身供应方 R 和范围。不得对外购服务套用自有资本残余分配。分配前拆分自有与转租职责片段；同一已履行职责不得同时获得两套完整供应路线。 | ghg-product-2011 |
| a_material | 运行; 维修 | 材料使用期初、收货、退回、期末台账及子批次既往记账状态。仅为此前未记上游的消耗质量及归属不可逆损失或丢弃新增上游供应；部分消耗母批仅记消耗或损失子量。未用且未记负担的余量随转移保留负担；已记账的内部回收或退回不是新供应。已扣未用退回的净供应不得再给予退回产出信用。可复用清洁布或纸箱制造遵循 a_reusable，不经过本耗材路径；替换物另立原始质量批次。 | ghg-product-2011 |
| a_vector | 所有清单行 | 原生分配后使用 I_ref=sum_purchased[(B_i/Q)/R_i*V_i]+sum_actual_treatment[(B_j/Q)/R_j*V_j]+sum_direct[E_k/Q]+sum_inherited[H_l/Q or H_l_ref]。采购集与实际处理集互斥；V 为声明正值 R 下已展开供应商清单；直接基本量不做供应商展开。H_l 是未归一化的归属已展开总量；H_l_ref 已按完全兼容 Q 归一化，原样保留。继承基准未知则未解决。参考产出和废物发运台账不进入这些求和。待处理保留缺口或带标签情景并在后续替换，不得由发运推定处理量。 | ghg-product-2011 |
| a_reusable | cloth; carton | 可复用供应品与消耗或丢失材料分开记账。对经称量且与供应参考基准一致的原始质量 M0_kg，阶段 r 同时冻结剩余制造负担比例 f_r 和有证据的剩余服务容量 C_r；B_kg=M0_kg*f_r*d_r/C_r。要求所有输入有限，M0_kg>0、C_r>0、f_r 在 [0,1]，目标及其他受益者、失败和闲置的驱动量完整、互斥、非负且总和不超过 C_r。原生输出保持制造负担当量 kg；不是实际消耗 kg，也不经过按件资本规则。跨期既往记账与当前阶段全部分配加残余守恒于原始质量；寿命修订同时更新残余与剩余容量。提前丢失或报废的未分配义务以守恒版本重述归属于全部责任受益者或闲置账户，无法归属则列缺口，不能丢弃。重复发出不重新购入或重复分配；替换物另立原始质量批次。分配后不再乘共享份额。 | ghg-product-2011 |

上述方程为按本边界和守恒逻辑编写的核算实现；所引方法支撑单位、边界与分配原则，不是这些精确公式的来源。复用、转售收入、可回收性或回收质量本身不产生避免原生生产信用。任何单独共产品分配须有可记录物理关系及一致边界。

## 8. 前景数据采集、计算与质量规则

采集结果交付约定：数量规则声明在参考流基准上的最终原生交换数量。流卡的必须执行数量推导及协议采集方法仍为规范要求，包含全部计算规则引用、换算、归属、库存平衡、原生量与展开向量区分及匹配Q。汇总规则标识交付结果基准，不声称原始观测已归一。供应展开得到独立环境清单向量，不得把它作为同一原生交换的实体分子重复记账。计量基准检查只核对已声明的最终基准，不证明所保留推导的算术、经验输入、适用性或科学批准。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_capital | capital | 资产 | 逐项资产及义务阶段台账 | 资产标识; 功能; 原始 N0 与供应方 R; 制造、购入、报废日期; 实际配置; 原寿命或容量证据; 既往记账; 阶段 f_p 与 C_p; 起止时间戳; 全部职责、失败及闲置驱动区间; 修订版本; 未来义务记录 | 核对序列登记、组件或媒介组成及供应方制造范围；从不重叠经过区间或独立论证的磨损指标推导容量和目标驱动量。核实前所有者负担，保留原尺寸供应参考量。每次修订同时冻结残余与容量。 交付前必须执行的推导及核对：对原始原生 N0 使用 phase_capital；不得从影响向量倒算资产数量。原生分配义务具有独立证据或情景记账；随后仅一次按 Q 归一化。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | Item(s); s; h; 无量纲比例 | 购入、每个区间、阶段修订和报废时 | 完整资产历史、声明观察窗口与未来情景 | 全部实际租赁及支持资产，含闲置和失败职责 | 每参考流 | 供应商原参考量; 序列保管; 完整阶段及闲置台账; 有限容量及守恒证据 |
| cp_service | service | 职责产出及外购服务 | 合同、验收、替换及供应服务日志 | 职责标识; 功能层; 承诺资产套组; 资产标识; 能力和状态测试; 承诺及履行 UTC 端点; 观察窗口和时区; 停机或取消; 替换重叠; 冲突承诺; 转租方及小时; 维修服务内容或事件; 供应方 R 及范围 | 将每项承诺职责关联到实际具备能力的设备或媒介。对同一职责的替换区间取并集，裁剪到 [start,end) 窗口，扣除未履行或不合格区间；拒绝同一实物同时满足不兼容承诺。根据服务验收独立采集外购转租小时及维修事件；仅发票不能证明物理产出。 交付前必须执行的推导及核对：Q=同功能层独立职责的合格秒数并集之和/(3600 s/服务包)；附件或替换不乘职责数。服务量以实际验收小时或事件 -> 互斥分配 -> 原生 B -> B/Q；不套自有资本分配。未知或非正 Q 阻断归一化，零产出保留原始负担。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | s; h; Item(s); 维修事件 | 每项职责、变更及服务验收 | UTC 实际经过区间；日历年按实际闰日及日长，不默认每月 30 天 | 全部已履行、失败、取消、替换、多资产与采购片段 | 每参考流 | 能力测试; 验收及停机日志; 实物冲突审计; 供应服务参考量; 分母重构 |
| cp_operation | operation | 电力及消耗供应；直接空气释放 | 表计、通电模式、材料批次与溶剂保管记录 | 表计起止读数; 无表计时各模式功率 W 与秒数; 来源、场址及供应商; 设备标识; 归属支持池及完整驱动量; 材料批次期初、收货、退回、期末 kg; 子批既往记账状态; 消耗、损失、丢弃 kg; 单列收集溶剂 kg; 独立证实的空气释放; 包装复用次数 | 读取匹配表计，或测量全部通电模式与经过时长，含归属闲置、测试、待机。称量或核对具体批次，区分既往记账和未用转移。按可靠测量或经验证蒸发核算计量实际异丙醇直接空气释放；未解释残差列为缺口。匹配废水与废溶剂采样切点。 交付前必须执行的推导及核对：kWh*3.6 -> MJ，或 sum W*秒/3600000 -> kWh；随后一次互斥分配得到 B，再 B/Q。消耗或丢失材料新增供应记账遵循 a_material，不仅按总购买量；可复用清洁布和纸箱制造质量仅由 cp_reusable 与 a_reusable 分配，不在此重复按发出计供应。直接空气量 E/Q 不做供应商展开。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kWh; W; s; MJ; kg | 每个表计区间及批次或事件 | 同一观察窗口；未来运行情景单独标记 | 承租人或出租人保管设备及归属支持场址 | 每参考流 | 校准; 模式时长; 供应商与来源披露; 批次平衡及既往记账; 无发生证据; 独立排放证据 |
| cp_repair | repair | 替换零件 | 配置特定零件及工单台账 | 资产标识; 故障组件; 替换零件序列或配置; 数量; 安装拆除日期; 供应商 R 及范围; 库存未用退回; 子量记账状态; 拆出废物质量; 未来替换证据 | 将兼容零件关联真实工单；仅计此前未记账且实际消耗或损失零件，并将拆出件交废物保管。自修材料与已含零件的外包维修拆分。匹配碱性化学体系；其他电池或组件须新增精确卡或列明缺口。 交付前必须执行的推导及核对：原生零件量 -> 直接或共享分配 -> B -> B/Q -> 一次兼容供应商展开。未来义务单独对全寿命受益者守恒分配；实际替换替代预测记账。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | Item(s); kg | 每次维修及未来情景更新 | 资产全寿命并区分期间与未来 | 实际维修点与供应商维修范围 | 每参考流 | 工单; 零件规格; 化学体系; 供应边界; 废物交接及预测核对 |
| cp_logistics | logistics | 载货及空驶 | 货运及车辆路段日志 | 路段标识; 载货或空驶状态; 货物 kg; 距离 km; 全部托运货; 车型; 供应方参考量与范围; 空驶返回覆盖; 既往直接分配 | 称量各载货路段实际租赁物及包装，使用路线证据。未覆盖空驶路段以实际车辆距离供应方单列。参与者自提须有新增目的、乘员证据及具体客运或车辆路径；不得假定整个行程归属。 交付前必须执行的推导及核对：载货原生 t km=sum(kg/1000*km)，仅在未按行程或托运货归属时才做共享分配。空驶原生车辆 km=未覆盖空驶 km 之和，不乘质量；不得将 km 与 t km 相加。两者分别 B/Q 并按兼容 R 展开。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; km; t km; 车辆 km | 每个实际路段 | 声明窗口及实际返回路段 | 全部配送退回承运方及托运货 | 每参考流 | 货物质量; 路线与空驶日志; 供应边界; 完整受益者 |
| cp_retirement | retirement | 废物和处理；汞释放 | 废物保管、进料接收与处理证明 | 行或资产标识; 状态; 化学体系或材质; 含水率; 组件拆除切点; 期初暂存; 产生; 收入; 发运; 实际处理进料; 期末暂存; 日期、工厂、技术; 回收分数; 残余及供应范围闭合; 被替换情景; 独立汞空气量; 来源、废物流、事件标识; 总废物流与所含汞的期初、产生、收入、发运、期末量; 外部或组件配对转移; 独立证实其他非发运损失; 供应商释放责任 | 在明确交接切点称量发运；另采兼容技术下实际接收或处理进料，并保留待处理暂存及在途记录。仅磁带进料排除已拆壳体卷轴；冷阴极荧光灯及汞、阴极射线管玻璃及荧光粉、电路板冶炼、涂层聚合物和媒介须有实际接收及下游分数证据。直接汞释放独立测量，不得采用未解释平衡余差。 交付前必须执行的推导及核对：同一废物流与交接切点的自有总质量期末=期初+产生+收入-实测发运-其他配对外部转移-独立有证据的自有空气损失-其他有证据非发运损失。另设所含汞平衡：Hg_期末=Hg_期初+Hg_产生+Hg_收入-Hg_实测发运所含-Hg_其他配对外部转移-Hg_自有空气-Hg_其他非发运损失；全部汞项为 kg Hg，并以来源、废物流、事件标识关联。已发运回收汞包含于 Hg_实测发运所含，不再次扣除；同一汇总边界内组件内部转移相互抵消。总质量损失与所含汞损失描述同一事件，不是同一台账扣两次。下游期末=期初+接收-实际处理-该下游边界有证据的其他转移或损失。发运保留原实测量，不按平衡或自有汞释放再次调整；实际下游进料及汞量使用释放后的交接证据。mercury_air 排除供应商已含释放。原生实际处理进料（不能假设整批发运质量） -> 义务分配 -> B -> B/Q -> 一次处理供应商展开；直接汞仅 E/Q。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | 废物流总质量 kg; 实际处理进料 kg; kg Hg | 每次发运、接收、处理及情景替换 | 分别记录资产全寿命与报告窗口；标记待处理或未来 | 自有保管与实际下游工厂；每项残余责任方 | 每参考流 | 地磅或交接证明; 实际工厂进料、技术及接收; 处理完成与发运分离; 全部回收与残余闭合; 待处理情景登记 |
| cp_reusable | operation | 可复用清洁布及纸箱制造质量份额 | 逐件或批次复用质量、服务机会及跨期负担台账 | 复用品标识; 清洁布或纸箱行标识; 原始干态或调湿质量 M0_kg; 原始供应参考质量 R_kg 和含水率基准; 购入、发出、回收、更换、清洗和报废事件; 总服务容量依据; 既往各期记账; 阶段残余 f_r; 同时冻结的剩余容量 C_r; 全部目标、其他受益者、失败及闲置机会驱动 d_r; 实物损失 kg; 转移配对标识; 版本 | 称量原始清洁布或纸箱，并核实与供应清单一致的干态或调湿基准。跟踪同一实物跨期发出与返回；按有依据的使用机会、耐用循环或时长建立总及剩余服务容量，各阶段驱动必须采用同一维度，不能混加循环和小时。独立记录清洗、维护与去向；仅对实际归属且未被供应商包含部分采集已有用水和用电卡，实际清洗剂、外购洗涤及布磨损释放或终端处理须新增具体卡或保留明确缺口。 交付前必须执行的推导及核对：只对制造负担原生质量应用 reusable_mass；当前阶段期初质量当量 M0_kg*f_r 减全部当前阶段分配得期末残余，连同先前阶段记账核对原始 M0_kg。不得把同一物品每次发出或返回作为新增质量供应；实物质量损失与已分配制造负担分开。已归属 B_kg 仅一次除 Q 和按原始质量 R_kg 展开，不再共享分配。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | 原生 kg; 与同一阶段容量匹配的循环或 h; 无量纲比例 | 每次发出、返还、清洗、损失及阶段修订；每期结账 | 同一复用品完整多期历史与有证据剩余容量 | 清洁、仓储及使用场址；全部受益者与闲置账户 | 每参考流 | 校准称量、含水率基准、复用标识、服务容量依据、完整受益者与闲置台账、既往记账及跨期守恒、实际清洗和去向证据 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| duty_hours | rental_output | Q=职责合格秒并集之和/(3600 s/服务包)；同一职责内替换取并集，裁剪窗口并排除未履行区间；要求有限 Q>0。 | cp_service; 已履行区间 | Q 个服务包 | ghg-product-2011 |
| native_attribution | 所有清单行 | B=直接原生量，或正共享池 T 的 T*d_target/sum(d_all)；完整互斥驱动含失败与闲置。T=0 绕过除法；缺失正池未解决。 | cp_capital; cp_service; cp_operation; cp_reusable; cp_repair; cp_logistics; cp_retirement | 各原生单位的 B | ghg-product-2011 |
| phase_capital | asset_led_tv, asset_oled_tv, asset_crt_tv, asset_ccfl_tv, asset_amplifier, asset_speaker, asset_radio, asset_tape_deck, asset_vcr, asset_cd_player, asset_turntable, asset_vinyl_record, asset_audio_cassette, asset_audio_cd, asset_remote, asset_cable, asset_warehouse, asset_computer | d_phase_target=d_p,t（阶段 p 中目标受益者 t 的单一驱动量）；B_p,t=N0*f_p*d_phase_target/C_p；阶段残余与容量同时冻结，均有限，N0>0 且 C_p>0，f_p 在 [0,1]，驱动之和<=C_p；残余=N0*f_p-全部当前阶段 B 之和。另核对全历史。 | cp_capital; N0; f_p; d_phase_target; C_p | 原生资产 B；保留闲置与残余 | ghg-product-2011 |
| freight_separation | loaded_freight; empty_van | 载货=sum(m_goods_kg/1000*distance_km) t km；空驶=未覆盖空驶 km 之和，单位车辆 km，分开记录。仅一次分配。 | cp_logistics; kg; km | 两项独立原生交换量 | ghg-product-2011 |
| normalize_once | 所有清单行 | 产品、处理或台账原生量 x_ref=B/Q，直接基本量为 E/Q；仅未归一化的归属已展开 H 使用 H/Q；已归一且兼容的 H_ref 原样保留；参考产出=1 服务包。 | B; E; H; H_ref; Q; cp_service | 有类型归一化数量或保留向量 | ghg-product-2011 |
| supplier_expansion | 所有清单行 | 仅互斥的采购产品及实际处理 x_ref 以 x_ref/R*V 展开，要求有限兼容 R>0 及核实供应 V。排除直接基本量、发运台账、继承已展开向量及参考产出。按 a_vector 最终类型求和；不得二次除法或向量倒算原生量。 | x_ref; R; V; cp_capital; cp_service; cp_operation; cp_reusable; cp_repair; cp_logistics; cp_retirement | 按环境交换及兼容维度的 I_ref | ghg-product-2011 |
| reusable_mass | cloth; carton | B_kg=M0_kg*f_r*d_r/C_r；M0_kg>0、C_r>0、f_r 在 [0,1] 且全部输入有限；同维度完整非负互斥驱动之和<=C_r。阶段残余=M0_kg*f_r-全部当前阶段 B_kg；与既往阶段记账合计守恒于 M0_kg。物理损失与制造负担质量当量分开；不再次共享分配。 | cp_reusable; M0_kg; f_r; d_r; C_r | 制造负担原生质量当量 B_kg 及剩余阶段质量当量 | ghg-product-2011 |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| dq_identity | 所有清单行 | 官方 UUID 支持链或精确未解决字段；译准具体名称及实际配置；规范 UUID 不附版本 | 官方直读负载及引用链；原供应商规格 |
| dq_complete | 所有过程 | 完整实际所有权及物理流，含闲置失败、客户供电使用、未来义务和未覆盖残余。缺失数量或范围保持证据缺口，不作零。 | 过程或行发生矩阵、原生台账、供应范围闭合及情景登记 |
| dq_time | 所有采集协议 | 对齐经过区间、场址、功能；披露实际时序、维修、阶段修订及全寿命情景不确定性 | 原始时间戳、校准、来源范围及版本记账 |

### 编写的合成守恒算例

同一承诺职责中，A 合格 9000 s，替代 B 合格 6300 s，重叠 900 s。并集=14400 s，Q=14400/(3600 s/服务包)=4 服务包，不是 4.25。具有相同能力但真正独立的实物职责各可计量；同一资产不得满足冲突承诺。外购转租片段 4500 s=1.25 h；供应 R=2 h 意味着按 Q 前为 0.625 个供应参考量，不是自有资产分数。

原 N0=2 资产；先前已闭阶段记 0.6 资产当量，故 f_p=0.7。剩余容量由 14 个保留时段*300 h/时段=4200 h 推导。当前目标驱动=3 时段*280 h=840 h；其他受益者=1960 h；闲置=1400 h，总计 4200 h。目标 B=2*0.7*840/4200=0.28 资产，其他=0.653333...，闲置=0.466666...；阶段合计=1.4，全部阶段记账后残余=0。全历史 0.6+1.4=2。若仅目标记账后报废，残余=1.4-0.28=1.12；其他与闲置记账后也须扣除。在 Q=210 时目标原生量=0.001333...资产/服务包。供应 V 的 R=原始 2 资产时使用 0.000666...*V，不以目标份额为 R。

不假定通电模式日志：实测 80 W 持续 4500 s、2 W 持续 10800 s，得 (80*4500+2*10800)/3600000=0.106 kWh=0.3816 MJ。Q=4 时为 0.0954 MJ/服务包；按供应 R=1 MJ 展开一次。18 kg 货物运输 35 km=0.63 t km；未含空驶厢式车返程 14 km 仍为 14 车辆 km。Q=4 时分别为每服务包 0.1575 t km 与 3.5 车辆 km，绝不相加。

此前未记账异丙醇批次期初 5 kg，收入 3 kg，未用退回 1 kg，期末 4 kg：净收货=3-1=2 kg，期初加净收货的期末扣除前可用量=5+2=7 kg，消耗或损失=7-4=3 kg；7 kg 不是净收货。若 3 kg 中 0.4 kg 异丙醇含量以溶液收集（溶液湿总质量另采）、2.6 kg 具有独立空气释放证据，新增上游供应记 3 kg；不得把收集的 0.4 kg 作额外投入或空气量。发运废物 12 kg，实际处理 8 kg，则下游待处理 4 kg（期初零且无其他转移）；仅 8 kg 展开实际处理。Q=20 时发运台账 0.6 kg/服务包，处理 0.4 kg 进料/服务包；4 kg 缺口不假定为零处理。

可复用清洁布原始干质量 M0_kg=2.4 kg，有证据容量为 120 次服务机会。第一期目标 30 次、其他受益者 20 次、闲置 10 次，分别记 0.6、0.4、0.2 kg 制造负担当量，共 1.2 kg，剩余 1.2 kg，并非实物消耗 1.2 kg。修订时据更新证据同时冻结 f_r=0.5 与剩余容量 C_r=90 次；第二期目标驱动从 4 个实际时段各 7 次推导为 28 次，其他 32 次、闲置 30 次，共 90 次。目标 B=1.2*28/90=0.373333... kg，其他 0.426666... kg、闲置 0.4 kg，合计再分 1.2 kg；全历史 1.2+1.2=2.4 kg。若该目标 Q=14 服务包，则为 0.026666... kg/服务包；供应 R_kg=原始 2.4 kg 时仅一次展开为 0.011111...*V。实物质量、实际清洗和最终去向仍另记；本例无默认寿命或洗涤强度。

一个虚构闭合自有保管批次期初总废物 100 kg，所含 Hg 为 0.005 kg，且无新增收入或转移。独立实测自有空气释放为 0.0002 kg Hg，释放后实际发运总质量 99.9998 kg，其中含 Hg 0.0048 kg。总质量期末=100-99.9998-0.0002=0 kg；所含汞期末=0.005-0.0048-0.0002=0 kg。上述精确合成量假定足够测量分辨率，不要求实际达到该精度，也不是排放因子。Q=40 时，自有直接汞为 0.000005 kg/服务包；供应商处理采用实际接收进料及其中 0.0048 kg Hg，不再次扣发运或重复供应商释放。其他有证据损失须另设互斥项，不能假定为空气量。

上述虚构值仅检验维度、仅一次记账与守恒，不是经验默认值或完整自动语义验证。

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | 参考产品 | 核实功能层、技术或内容及全部限定信息；未证明功能篮子等价前不得混合不同功能小时产出。 | ghg-product-2011 |
| v_q | rental_output | 从取并集并裁剪的合格职责区间及实际实物重构 Q。替换或附件不得新增产出；同时不兼容承诺判失败。未知或非正 Q 阻断归一化，同时保留原始、闲置和失败负担。 | ghg-product-2011 |
| v_types | 所有清单行 | 核查原始量、原生量、B、Q、R、向量的维度、来源边界及仅一次分配展开。保留不展开的发运台账与直接基本排放；核实继承向量基准。不得把有限检查器 manual_review 理解为方法审批。 | ghg-product-2011 |
| v_capacity | 资本 | 依据实际原始区间核对既往及当前阶段受益者或闲置记账、残余和容量；输入有限、比例受限、容量为正。未来义务及实际替换或去向采用版本替代而非重复。 | ghg-product-2011 |
| v_evidence | 所有清单行 | 每项条件行须有发生或缺席证据。未列实际技术、耗材、燃料、支持、其他电池化学体系、维修、排放及废物须新增原子行或协议及精确身份缺口。不得编造经验默认值。带 UUID 名称及支持链须有官方证据；计数支持本身不确立租赁身份。 | ghg-product-2011 |
| v_fate | 报废 | 核对保管、实际进料技术或组成及供应商已含残余。正值发运但未实际处理为待处理；保留缺口或带标签情景。路线候选、可回收标签或历史研究不能证明实际去向、释放或信用。 | ghg-product-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 生产证据与独立审核允许时，用于可审计的同功能家庭娱乐租赁服务模型 |
| allowed_use | 兼容的声明功能、质量、时间、所有权及生命周期范围，并明确不确定性 |
| excluded_use | 未限定跨功能比较、自动方法审批、融资或销售、视频游戏内容租赁以及缺失数据的零负担主张 |
| required_metadata | 全部限定信息、精确 Q 重构、原生或供应维度、官方身份或精确缺口、场址时间、资本阶段、来源哈希及边界责任 |
| required_quality_disclosure | 证据角色与限制；实际与情景或待处理清单；范围、身份、技术、残余缺口；已执行及跳过检查与不完整性 |
| update_trigger | 功能、设备或媒介技术、供应边界、所有权或容量寿命修订、实际维修使用去向或证据变化 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF396–400; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 仅分类上位、子类及相邻 731/732 边界；无物理数量或 LCA 方法 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), PDF29–32,37–40,64–65; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 功能或参考单位、过程图、声明生命周期与分配原则。仅产品温室气体方法，不代表全影响 LCA 完整性；不采用精确编写方程、资产默认值或数值情景 |
| jrc-displays-2020 | official_guidance | Vidal-Abarca, Dodd and Wolf, Revision of EU Ecolabel Criteria for Electronic Displays (previously Televisions), Final Technical Report: Final criteria, September 2020, JRC121693, DOI10.2760/483848, PDF1–3,9–10,44–45,49–56; https://publications.jrc.ec.europa.eu/repository/bitstream/JRC121693/jrc121693_final_tr_displays_with_identifiers.pdf | 历史显示器可维修组件、聚合物或添加剂兼容性、拆解与残余问题；不确立音频媒介路线、实际当前去向、法规阈值、寿命或质保默认值、回收率或信用。条件路线卡须独立的实际运营方证据 |
