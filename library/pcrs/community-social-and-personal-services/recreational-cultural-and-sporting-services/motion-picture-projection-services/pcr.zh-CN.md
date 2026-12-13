---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.motion-picture-projection-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 室内影院定时数字电影放映

## 1. 范围与适用性

影院经营方按排期使用数字电影包（DCP），在一间固定室内影厅为已入场观众放映一次单部 2D 正片。经营方核实可播的影片版与权限，准备并测试放映和音响设备，调节与开放影厅，播放完整约定节目，记录事件和完场，并复位厅内及设备。放映完成及归属结案后结束服务。DCP 属既有外供资产。计入放映所需接收、复制、核验、留存及返还；将影片制作、修复、DCP 制作和发行或权利交易置于本前景服务之外。

联合国解释说明将室内数字放映列入若干放映路线之一。Prince Charles Cinema 发布过使用 4K DCP 的正片场次介绍，其独立包场说明还记述送交、试播和返还放映媒体。节目与包场资料说明了格式和实作，未提供实际完场、入场或能源计量。Independent Cinema Office 描述 DCP 入库、加密时另发密钥及音响处理后经影厅扬声器播放。Barco 展示灯泡及激光设备边界，包括独立排热和可内置冷却。须查实际放映和建筑系统并读取现场仪表。[unsd-cpc-projection, pcc-4k-listing, pcc-dcp-hire, ico-cinema-technical, barco-cinema-hvac]

排除模拟胶片、露天及流动放映、居家流媒体、无放映的场地租用、电影制作和发行、不具有可比单部正片节目的企业活动放映、特殊 3D 或动感座椅、现场表演及卖品。茶点、无关门厅零售、另售广告和其他无关活动分别记账，共有公用负荷按物理关系分配。经营方控制且与已购观影不可分的映前节目如实际包含，则计入并声明时长和处理。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.motion-picture-projection-services |
| classification_refs | CPC 3.0 96150 电影放映服务，较窄候选范围 |
| covered_products | 经营方在一间固定室内影厅对入场观众按计划播完 2D DCP 正片 |
| excluded_products | 模拟、露天、流媒体、只租场、现场演出、发行、制作、3D 和卖品活动 |
| representative_product | 一场已验收完场的数字正片放映，包括归属技术准备及影厅复位 |
| production_route | 排片和媒体核准、核验入库及测试、入场及数字放映、结案与周转 |
| market_state | 面向观众已完成的电影放映，含可追溯运行复位 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在固定室内影厅为已入场观众播放约定单部 2D DCP 正片 |
| How much | 一场已完成并经经营方验收的放映 |
| How well | 播放正确 DCP 版，取景画幅、可用图像、映射正确且同步的声音及所约字幕或无障碍功能符合约定。核实际完场，按影院约定标准处理或披露中断。 |
| How long or cycle | 从归属排映准备或媒体接收，经入场、成功放映、观众离场至有记录结案。影厅和设备准备、复位若在公开节目时段之外仍计入。 |
| reference_flow_link | accepted_cinema_screening |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的室内影院定时数字放映服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | 件 |
| 必需限定信息 | 场所及影厅, 场次与节目身份, DCP 版和放映配置, 正片及映前时长, 实测影厅时间窗, 可用座位和实际入场, 设备与供电, 专用或共用冷却通风, 结案及异常处置, 卖品和其他分离负荷, 资产寿命及本地废物去向 |

每场须已适用完场、核实放映并关联结案才计一件。已售票、空厅测试、未达约定而停映、同场重启及增加 DCP 文件不另生场数。实到和可用座位分别记录。若另报每入场观众负荷，须按实际入场数另披露，不能替代场次分母，也不能推定不同影厅或节目的服务等效。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_completed_shows | accepted_cinema_screening | 物品数量 | 件 | 关联唯一排片、实际入场、正片播放和经核结案。适用完场只计一件，含同场反复尝试。 |
| meter_ac_energy | ingest_power, projection_power, audio_power, auditorium_lighting, hvac_power, shared_grid_power, cleaning_power | 能量 | kWh | 实测墙端或公用电表在准备、放映、相关待机及复位窗口的电量。kWh 与 kW 额定功率、供冷能力及系统内排热分记。 |
| net_water_and_residues | cleaning_water, cleaning_effluent, cinema_sweepings, retired_xenon_lamp | 按行所列体积或质量 | 按行所列 m3 或 kg | 保留各流物理基准、实际交接、皮重及库存变化。匹配数量和来源或去向。换算时仅用有记录的现场或物品专属属性一次。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 定时影厅及可访问且获准的 DCP 版本；早于公开入场的准备或媒体接收亦属可归属前景起点。 |
| starting_condition_role | 获准的既有创作及制作媒体用于实际放映，先前创作和制作母版在本前景外。 |
| product_classification_scope | 室内影院经营方提供的在场 2D 数字电影展映 |
| recursive_input_rule | 将运行能源、实发包件处理、所需实物、设备生产和处置、清洁及废物连接到匹配的供应商或当地前景处理过程。计组件前区分已购范围。 |
| upstream_dataset_requirement | 匹配实供公用载体、供电方、电网、场所时期、设备、运送途径、物资和核实处理去向。声明排除或未完成连接。 |
| disclosure | 声明放映格式、人员和供应边界、地点气候、节目时长、入场、各厅与其他业务分配、结案及清单局限。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_media | prepare_media | 核准可用 DCP 及版本或组合播放清单，核实安全接收、加密内容适用时段和设备播放授权、入库及测试。一次进件或测试供数场时只计实物流一次，并分相应场次。计影院委托或负责的实际数字或实体末端运送，避免与发行途径重复。 | unsd-cpc-projection, ico-cinema-technical, pcc-dcp-hire |
| boundary_presentation | show_feature, operate_auditorium | 计经营方负责的投影、声音、影厅及安全照明、实际通风和热调节、入场及正片与声明不可分映前内容。另售广告及卖品工作共址也分开。 | unsd-cpc-projection, pcc-4k-listing, ico-cinema-technical |
| boundary_closure | show_feature, turn_auditorium | 按节目和技术约定完场、观众离场且归属设备和影厅复位后结案。记录重试、中断、取消、重约及后续补放，恢复负荷计一次并保留已结失败的实测负担。共用物资若可归属且有据，可在较晚发生处理。 | pcc-dcp-hire, pef-physical-allocation |
| boundary_cooling | show_feature, operate_auditorium | 识别实际机内风扇或散热器与独立供能机房冷却、影厅空调和共享机组。机内冷却随设备取电，独立实测负荷各计一次。投影余热可解释冷却驱动，属于内部路径。计显著的其他实供热载体及实际制冷剂泄漏。 | barco-cinema-hvac, pef-physical-allocation |
| boundary_responsibility | 研究范围 | 分开权利管理、创作、观众出行、卖品、通勤及公共发行。计归属场地保障、周转、资产和处理，单列并解释任何建筑截断。归属放映的共享门厅入场及通道仍计。 | unsd-cpc-projection, pef-physical-allocation |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `prepare_media` | DCP 接收、入库及技术测试 | required | 识别获准媒体，编定节目并在入场前试播。 | 媒体准备 | 每参考流 |
| `show_feature` | 数字正片投影及声音 | required | 向观众播放约定节目并记完场或失败。 | 参考服务交付 | 每参考流 |
| `operate_auditorium` | 影厅照明、环境调节及共享通道 | required | 记录开放前、占用、复位和可归属待机，以及共享范围。 | 影厅公用工程 | 每参考流 |
| `turn_auditorium` | 观众离场、设备关停及房间复位 | required | 关闭场次台账，计实物清洁、复位及残余实物流向。 | 结案作业 | 每参考流 |
| `operate_assets` | 设备寿命与更换 | required | 登记入界资产、使用及实际废物处理边界。 | 资本保障 | 每参考流 |

下列卡片列出代表交换。仅按实际发生的条件采用各行，并按来源和流向确认实际单一交换。

### 过程：DCP 接收、入库及技术测试（`prepare_media`）

#### 输入

##### 产品流

###### 获准放映的正片 DCP（`dcp_received`）

按实际交付唯一版本记录一个既有正片包。核完整组件、组合、适用 KDM 及兼容。一次导入可供几场。包的既有制作及创作在服务外。

- 选定流：获准放映的正片 DCP
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_media 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_media`
- 来源：`ico-cinema-technical`; `pcc-4k-listing`

###### DCP 处理及本地存储用到场电网电力（`ingest_power`）

尽可能分计接收、完整性验证、本地留存及服务器负荷。服务机和放映机共表覆盖同一用电时只计一次并披露计量范围。

- 选定流：DCP 处理及本地存储用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_ingest 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_ingest`
- 来源：`ico-cinema-technical`

###### DCP 文件到场外购网络传输（`dcp_last_mile`）

影院委托且归属的数据传输使用该行。按外购范围记录实际交付和重试字节，避免与发行清单重叠。实际专用硬盘运输入界时据交接另列运输和介质。

- 选定流：DCP 文件到场外购网络传输
- 流属性/单位：传输数据量 / GB
- 数量规则：依据 cp_network 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_network`
- 来源：`pcc-dcp-hire`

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

### 过程：数字正片投影及声音（`show_feature`）

#### 输入

##### 产品流

###### 数字电影投影用到场电网电力（`projection_power`）

计公开播放前中后投影设备负荷，含预热、测试、待机及计量范围内机内冷却。外接冷却若另计，归相应空调支路。

- 选定流：数字电影投影用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_projector_power 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_projector_power`
- 来源：`barco-cinema-hvac`

###### 影院声音播放用到场电网电力（`audio_power`）

采集实际处理器及功放用电，含场次归属核查和待机。声音投影同表时按共同回路细分。

- 选定流：影院声音播放用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_audio 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_audio`
- 来源：`ico-cinema-technical`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

###### 已完成的室内影院定时数字放映服务（`accepted_cinema_screening`）

一件完场验收的面向观众放映，关联观众出场及复位台账。按场号匹配并登记实际入场。未达技术要求的重试取消不计产出。

- 选定流：已完成的室内影院定时数字放映服务
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_shows`
- 来源：`unsd-cpc-projection`; `pcc-4k-listing`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

### 过程：影厅照明、环境调节及共享通道（`operate_auditorium`）

#### 输入

##### 产品流

###### 影厅照明用到场电网电力（`auditorium_lighting`）

包含声明范围内的实用通道、作业照明及适用标识。可行时分别计映前、正片、退场、复位工况。零售专用照明排除。

- 选定流：影厅照明用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_light 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_light`
- 来源：`pef-physical-allocation`

###### 影院独立通风空调用到场电网电力（`hvac_power`）

实供独立机房排风、冷水机或散热器、占用影厅风机或热泵在计量电边界内采用。移除内置投影冷却，按有据分区关系分共享机组。燃料和制冷剂交换发生另记。

- 选定流：影院独立通风空调用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_hvac 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_hvac`
- 来源：`barco-cinema-hvac`; `pef-physical-allocation`

###### 影院空间供热用供给天然气（`boiler_natural_gas`）

现场燃气设备使用时按实供量匹配公用事业声明热值口径。连接独立锅炉和真实燃烧排放，并对实供各区分配，有用热不作另一购买。

- 选定流：影院空间供热用供给天然气
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_gas 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_gas`
- 来源：`pef-physical-allocation`

###### 影院共享入场运行用到场电网电力（`shared_grid_power`）

先直分，再按匹配运行记录归属门厅入口、检票及公共通道实耗电。用总表核对各已单计回路及排除卖品。

- 选定流：影院共享入场运行用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_common 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_common`
- 来源：`pef-physical-allocation`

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

### 过程：观众离场、设备关停及房间复位（`turn_auditorium`）

#### 输入

##### 产品流

###### 影厅清洁设备用到场电网电力（`cleaning_power`）

发生有动力清洁且未计入场所共表时计。归属机具至复位，并披露任何委外清洁范围。

- 选定流：影厅清洁设备用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_clean_power 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_clean_power`

###### 影厅清洁用自来水（`cleaning_water`）

计地面或表面清洁所需实供水。将批次归属所服务场次或区域。洗手间用水显著时另记。

- 选定流：影厅清洁用自来水
- 流属性/单位：体积 / m3
- 数量规则：依据 cp_water_in 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water_in`

###### 地面清洁用商品配方洗涤剂（`floor_detergent`）

按实测清洁周期称配方产品净耗，记录厂家配方或供应商及实际核得投料形态和关联包装。

- 选定流：地面清洁用商品配方洗涤剂
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_detergent 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_detergent`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

该过程组若有实测交换，须逐一按实际流记录。

##### 废物流

###### 排入管网的影厅清洁废水（`cleaning_effluent`）

记实际允许进入管网的排水体积。核留存、蒸发及另处置液体，不假定全投入进管网。

- 选定流：排入管网的影厅清洁废水
- 流属性/单位：体积 / m3
- 数量规则：依据 cp_water_out 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water_out`

###### 交处理的影厅混合清扫废物（`cinema_sweepings`）

混合交接实际去皮称一次，独收材料和纯卖品负荷另列。观众座席废屑仍按实收作废物，即使部分物品非经营方采购。

- 选定流：交处理的影厅混合清扫废物
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_sweepings 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_sweepings`

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

### 过程：设备寿命与更换（`operate_assets`）

#### 输入

##### 产品流

###### 专业数字电影放映机（`projector_asset`）

记录所购实装整机及内置件。按匹配设备使用时长分资产寿命；记灯泡或固态光源及供应清单处置边界。只对供货外替换另计。

- 选定流：专业数字电影放映机
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_projector_life 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_projector_life`
- 来源：`barco-cinema-hvac`; `pef-physical-allocation`

###### 独立数字影院播放服务器（`media_server_asset`）

仅投影整机外购置的独立服务器采用，以实用或有据可比寿命时间或容量份额分配。同机放映准备使用放入同一个资产台账。

- 选定流：独立数字影院播放服务器
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_server_life 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_server_life`
- 来源：`ico-cinema-technical`; `pef-physical-allocation`

###### 固定室内电影放映银幕（`screen_asset`）

以可比节目使用分实装银幕寿命，声明面积及可用性能。银幕清单除特指外排除更换材料及建筑固定部件。

- 选定流：固定室内电影放映银幕
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_screen_life 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_screen_life`
- 来源：`ico-cinema-technical`; `pef-physical-allocation`

###### 更换用氙灯电影放映光源（`replacement_xenon_lamp`）

仅适用投影更换独立氙灯时用。以实际点灯小时占同口径有据寿命分配，区分整机内原灯。核供应维护范围及处理要求。

- 选定流：更换用氙灯电影放映光源
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_lamp_life 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_lamp_life`
- 来源：`barco-cinema-hvac`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

该过程组若有实测交换，须逐一按实际流记录。

##### 废物流

###### 送处理的废氙灯电影放映光源（`retired_xenon_lamp`）

独立弃置时追踪特定灯泡实核净质量和真实专门接收方。按供应商安全、分类及包装要求处理，资产清单已含退役则不重计。

- 选定流：送处理的废氙灯电影放映光源
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_lamp_out 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_lamp_out`
- 来源：`barco-cinema-hvac`

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

## 7. 分配与联产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocate_shows | 完成、中止及重排场次 | 优先直归逐场资源。属于本服务供给且已终止的失败尝试归同场所、同设备路线的可比成功组。未结或重订负担与原场次保持关联至结果已知，同一准备只分一次。披露未结余量及无作业的已排除取消。 | pcc-dcp-hire, pef-physical-allocation |
| allocate_packages | prepare_media | 共享入库及试播的进件、已核传输和准备，只在关联实际完成或尝试场次间按有据受用场次或工作量分一次。资产及作业跨期时附可追溯场次表。 | ico-cinema-technical, pef-physical-allocation |
| allocate_venue | 机房、影厅及共享区 | 可行时分表及作业细分，直归专用投影与声音工况和所归空闲。共享运行用同负荷物理驱动量，例如经需求校核的实供空调分区小时、共享机组实测热份额、可比检票及通道流量。每个分母包含其他受用方。 | barco-cinema-hvac, pef-physical-allocation |
| allocate_asset | 设备与资本 | 逐资产以归属场次工况除以有据寿命总工况，在使用方间分摊翻修、原配、更换和退役各一次。用同口径实测放映、机房运行小时，服务器活动或共享容量时间，银幕时间或经核周期及灯泡点灯小时。披露运行寿命和实装不确定性。 | barco-cinema-hvac, pef-physical-allocation |
| allocate_cleanup | 清洁及残余 | 用有据清洁活动、占用面积或经核驱动将实用清洁批归对应区域、单场或相容场组。识别零售和卖品子功能，归属运输及实际处置按路线独列。已分部分加披露余量与实测供应及废物核对。 | pef-physical-allocation |

## 8. 前景数据采集、计算与质量规则

以共同核算周期关联场次、场地、DCP、试播、公用工程、入场、复位及处理记录。售票及座位上限分开于实际入场。记录分段时长、仪表校准、可比温湿及排映时间窗和缺量来源。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_media` | `prepare_media` | 获准放映的正片 DCP | DCP 接收与试播台账 | 版本、播放清单、格式与组件、适用授权、接收途径和所供场次 | 对供应记录及可播放检验核包件，关联唯一接收、更换和排期使用。 | item | 逐包、测试和修改 | 首次处理至所归末场 | 影院接收或外供硬盘 | 每参考流 | 版本及试播核对和交接台账 |
| `cp_ingest` | `prepare_media` | DCP 处理及本地存储用到场电网电力 | 媒体服务器及回路表 | 设备、工况、运行待机电量、占用、回路及共表 | 量测本地服务器和接收功能，以档案及时间将共享电量归属并核对投影表。 | kWh | 逐接收及留存服务区间 | 至有关场组实物处理结束 | 影院接收和本地存储 | 每参考流 | 电量曲线、范围匹配及媒体留存 |
| `cp_network` | `prepare_media` | DCP 文件到场外购网络传输 | 传输台账及供应范围 | 实字节、重试、方向、途径、外购边界及发行重合 | 按事件取账单或实测流量，核未重复物理介质或发行运送。 | GB | 逐事件及账期 | 与实供片及场次实际关联 | 影院委托的进场广域网 | 每参考流 | 路径、事件凭证及去重 |
| `cp_projector_power` | `show_feature` | 数字电影投影用到场电网电力 | 投影电表及节目台账 | 机号回路、场日和片长、运行待机、测试、冷却边界及共供 | 通过准备、播放和复位读经校有功电量，识别内置冷却并排除独立交易热。 | kWh | 逐场或匹配工况样本 | 含预热、异常及待机 | 投影机及实物识别设备 | 每参考流 | 电表范围、校准及场次日志 |
| `cp_audio` | `show_feature` | 影院声音播放用到场电网电力 | 音响链计量及工况台账 | 功放和处理器回路、通电及电量、重试和重复 | 以分表或同一实际时段实测组件负荷细分，空调归属单独验证。 | kWh | 逐场或工况批 | 放映、音响测试及归属待机 | 影院音响回路 | 每参考流 | 电量及匹配运行台账 |
| `cp_shows` | `show_feature` | 已完成的室内影院定时数字放映服务 | 场次平衡与品质记录 | 排片号、实际入场、内容技术核查、中断、结束、清场复位 | 核对节目播放、检票入场、异常结果与复位。核实后结一可计场，保留失败和未结场。 | item | 逐排期及结案交接 | 准备开始至复位 | 唯一适用室内放映 | 每参考流 | 完场、入场及复位证据 |
| `cp_light` | `operate_auditorium` | 影厅照明用到场电网电力 | 按作业方式分回路 | 回路、调光、时间、覆盖面积、门厅或零售区分 | 按开关台账和占用窗计实际照明工况。 | kWh | 逐方式及场次窗 | 覆盖开放及复位 | 影厅侧照明回路 | 每参考流 | 实际运行状态及校准 |
| `cp_hvac` | `operate_auditorium` | 影院独立通风空调用到场电网电力 | 分表及空调运行台账 | 机组和调节分区、通风冷暖期、设定、运行待机电量、面积 | 分表计专用设备并核场所回路，共供采用实测分区能量或经验证需求及时窗，区分热冷量和电力。 | kWh | 逐场及气候季节 | 预调、放映、空档与复位 | 机房及所供影厅分区 | 每参考流 | 空调拓扑、表计记录及实作比较口径 |
| `cp_gas` | `operate_auditorium` | 影院空间供热用供给天然气 | 供气及设备燃烧台账 | 表及锅炉、气量或供气能量、热值、热供区及排放 | 计燃气，必要时按供方或实测热值换一次，以核定有用热负荷分配并计对应锅炉实际排放。 | kWh | 每公用窗及热需求抽样 | 相关气候及供热期限 | 场内燃气供热系统 | 每参考流 | 账单、换算口径及燃烧边界 |
| `cp_common` | `operate_auditorium` | 影院共享入场运行用到场电网电力 | 总分表和占用台账 | 电网总量、回路图、直归量、流动分区工况及共用方 | 核总分表，仅以实际使用分相关共用物理负荷。 | kWh | 逐账期及事件窗 | 同期非放映使用及全部场次 | 经营方负责的共用区域 | 每参考流 | 电表平衡及用次工况依据 |
| `cp_clean_power` | `turn_auditorium` | 影厅清洁设备用到场电网电力 | 设备回路和复位记录 | 设备、工况、电量、归属清洁或分包及重合 | 计实测复位设备有功取电，核捆绑服务，非放映作业按实测分摊才计入。 | kWh | 逐复位或实测清洁批 | 确需实作过程和闭合订单组 | 归属影院清洁区域 | 每参考流 | 对应复位、表读及合同范围 |
| `cp_water_in` | `turn_auditorium` | 影厅清洁用自来水 | 供水台账 | 供水源、活动取水、时间、表计、面积、场组及留存 | 实计取水或核实实际设定下注水量或流量。有共址洗手间或他用则分开。 | m3 | 逐场组及用水周期 | 实测复位覆盖 | 影院清洁实供作业水 | 每参考流 | 核算记录、校准及供水链接 |
| `cp_detergent` | `turn_auditorium` | 地面清洁用商品配方洗涤剂 | 投料及库存台账 | 产品号配方、投料及必要密度、覆盖、退回及包装 | 称施用配方净量或以实际密度换实测体积，关联领用及作业账单，其他产品另列。 | kg | 逐清洁批 | 实供及例行运行期 | 清洁供应方或影院复位 | 每参考流 | 物料标签、质量基准及领用平衡 |
| `cp_water_out` | `turn_auditorium` | 排入管网的影厅清洁废水 | 污水体积及路线 | 管网或其他排口、体积、进水、留存、交接及处理 | 可行时读排口，否则用实测净进水和有据带走损失核排量。核真实去向。 | m3 | 逐用水及清洁周期 | 匹配废水和耗用周期 | 该行仅真实入管网流 | 每参考流 | 体积核对和管网标识 |
| `cp_sweepings` | `turn_auditorium` | 交处理的影厅混合清扫废物 | 净废物及收运台账 | 容器、起源、皮重净量、收集、接收及混合组成 | 混合箱实际去皮称量并核独立分流。追踪真实接收和观众物品贡献，不强行与采购平衡。 | kg | 逐收集和交接 | 结案场组及移出时段 | 经营方影厅及归属通道 | 每参考流 | 废物凭单、源区划分及去向 |
| `cp_projector_life` | `operate_assets` | 专业数字电影放映机 | 投影资产及工况台账 | 机号、投运、运行方式时长、寿命口径、原机及退役范围 | 追踪匹配可用寿命和实装设备，区分配置、采购和维护部件。 | item | 逐工况窗及资产更新 | 全寿命或有据代理及不确定性 | 实装数字投影机清单 | 每参考流 | 设备台账、可信寿命及节目日志 |
| `cp_server_life` | `operate_assets` | 独立数字影院播放服务器 | 设备号及活动历史 | 服务器型号、整套边界、工况、必要时存储占用、退役、共用 | 关联独立服务器接收及放映工况到同一资产，应用可比全寿命分母。 | item | 逐设备及观测期 | 可比通电寿命及所有共用方 | 独立购租播放服务器 | 每参考流 | 供应清单及工况历史 |
| `cp_screen_life` | `operate_assets` | 固定室内电影放映银幕 | 资产名录和占用记录 | 银幕号及尺寸、寿命使用窗、可比用次时长、换新 | 记录制造边界、寿命内实用量及位置。非该采购内的建筑及构架排除。 | item | 逐场组及银幕更换 | 覆盖银幕使用寿命 | 固定直接使用的银幕 | 每参考流 | 库存名录和可信寿命用量证据 |
| `cp_lamp_life` | `operate_assets` | 更换用氙灯电影放映光源 | 光源使用维护记录 | 灯及型号、装配退役时点、点灯小时及更换状态 | 核实替换光源工况及实测或有据可比寿命，独列原装。 | item | 逐运行样本及换灯 | 本系列实际寿命活动 | 仅适用氙灯放映 | 每参考流 | 灯库存及维护台账 |
| `cp_lamp_out` | `operate_assets` | 送处理的废氙灯电影放映光源 | 退役及废物接收 | 规格与灯净重、退役因由、留存、封装及真实接收方 | 记录实际交接灯质量、处置及正确交接，核对外份额和上游边界覆盖。 | kg | 逐有据废灯事件 | 完整光源情况及结案后暂存 | 独立处理的设备废物 | 每参考流 | 真实处置凭单及维护资产历史 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| completed_slot_count | accepted_cinema_screening | N 为核实实际入场、播放达标且归属复位的唯一结案场次数，须为正。同一订场的准备和重试不新增输出。 | 排片、场次、技术及复位台账 | 场组验收场数 N | unsd-cpc-projection, pcc-4k-listing |
| normalize_show | 所有清单行 | 非参考行按结案组的直接归属和合理分配总量除 N，含可比失败负荷，将未解决和未完工作量结转至其对应场组。 | 实测交换、文件化分配、未完工作及 N | 每参考流实测量 | pef-physical-allocation |
| residual_allocation | ingest_power, projection_power, audio_power, auditorium_lighting, hvac_power, shared_grid_power, cleaning_power | 从实测总量扣除互不重叠直归支路。实共享余额乘本服务驱动量除以全部受用者驱动总量。不能将设计热功率或电铭牌功率替代实测余量。 | 同时段分表, 总表电量, 分区及工况记录 | 各服务归属物理量及披露余额 | barco-cinema-hvac, pef-physical-allocation |
| equipment_use_share | projector_asset, media_server_asset, screen_asset, replacement_xenon_lamp, retired_xenon_lamp | 实际归属工况除对应资产有据全寿命用量。将份额施用于制造及同资产单独归属处理各一次，再除 N。 | 设备标识, 实装清单, 可比工况及寿命, 结案数 | 每参考流资产当量及分计的处理废物 | barco-cinema-hvac, pef-physical-allocation |
| reconcile_turnaround | cleaning_water, floor_detergent, cleaning_effluent, cinema_sweepings | 核适用期供应、留存、蒸发、有据观众残余及实物交接。保持独收与混合出口不重复，确认真实去向。 | 供应及去皮处置, 场组, 相关空闲及处理 | 可审查交换量与处理 | pef-physical-allocation |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| quality_session | 放映产出 | 核场所、入场及座位上限、DCP 版、不间断或经接受补放完成、技术品质与实际下一场就绪。 | 场组事件及设备播放、结案声明和实到数 |
| quality_power | 场所及设备 | 记电网及时点、仪表不确定性、实装照明、音响及通风空调连接。分配前比对电热边界，显著则核季节或排片敏感性。 | 总分表验证、回路图、维护和环境控制记录 |
| quality_assets | 设备及服务 | 披露真实设备部件材质、工况及寿命、放映光源类别、单独维护和资产处置范围。 | 资产标识与供货及换新记录 |
| quality_material | 流量及残余范围 | 显著实用水、污染排放、耗材、供货包装、委外清洁及设备处置按实物流另列。标实测、有据零、不适用、代理或未知。重要未知待测。 | 采购及实际处理凭单、干湿换算证据和截断 |

## 9. 验证规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| verify_actual_exhibition | accepted_cinema_screening | 拒绝无观众入场、内容未核、只有演示或空厅测试、未证实按约完成及复位。相同已闭场次不得多计。 | unsd-cpc-projection, ico-cinema-technical |
| verify_media_and_rerun | prepare_media, show_feature | 核可用性、版本、获准放映和共供媒体正确归属。识别技术重试、替换版、提前停映及实际另订新场。 | ico-cinema-technical, pcc-dcp-hire |
| verify_operating_energy | operate_auditorium, show_feature | 检兼容设备和份额边界、交流 kWh 及公用资源不重复设备、热及外部冷却。共享分母须可物理关联。 | barco-cinema-hvac, pef-physical-allocation |
| verify_support_and_waste | turn_auditorium, operate_assets | 核投影机及灯采购退役、适合且正的寿命分母、卖品划出依据及实际残余去向。显著实发漏列废物和公用工程须加原子流。 | barco-cinema-hvac, pef-physical-allocation |
| verify_comparison | 多项服务 | 仅比较范围、技术交付、影厅使用、入场、时长和声明支持等效的场次。相同件数本身不建立到场或设备利用等效。 | pcc-4k-listing, pef-physical-allocation |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 前景已完成室内 2D 数字电影放映 |
| downstream_use | 场所放映建模或有记录的可比放映研究 |
| allowed_use | 配套固定影厅、已完成 DCP 节目及验收产出与场所支持 |
| excluded_use | 电影投影设备制造、发行版权、全格式放映、居家流媒体、零售或单场地出租 |
| required_metadata | 限定项、场次及影厅记录、结案及复位、回路逻辑、实际采集计量范围 |
| required_quality_disclosure | 场组失败及未结、入场、媒体归属、共享辅助负荷、设备及处置覆盖和不确定性 |
| update_trigger | 格式、场所或影厅、观众及技术范围、实际供电冷暖、处置或供应边界改变 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-projection | official_guidance | 联合国统计司《CPC 3.0 解释说明》，2025 年 6 月 30 日，96150 第 524–525 页；相邻 96140 第 524 页。 https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 室内数字放映与邻项发行范围。 |
| pcc-4k-listing | literature | Prince Charles Cinema《Scum - 4K Restoration》影院节目及 DCP 说明。 https://princecharlescinema.com/film/31617098/scum-4k-restoration/ | 实际影院安排的 DCP 正片案例。无入场、完场或用电证据。 |
| pcc-dcp-hire | literature | Prince Charles Cinema《Cinema Hire》，包场提供格式与试播常见问答。 https://princecharlescinema.com/cinema-hire/ | 有据 DCP 收取返还和试播。其提前时限与途径不外推到其他排映。 |
| ico-cinema-technical | extension_guidance | Independent Cinema Office《Technical and Equipment Issues》数字视频和声音小节。 https://www.independentcinemaoffice.org.uk/advice-support/how-to-start-a-cinema/technical-and-equipment-issues/ | DCP 入库及加密时准入、应记录的实际声音播放链。 |
| barco-cinema-hvac | handbook | Barco《HVAC considerations for lamp and laser projectors in cinema》，2021 更新版，第 5 页能量与热及第 10 页图 7 和相邻文字。 https://assets.barco.com/m/65ae111e10a381ba/original/Whitepaper-HVAC.pdf | 区分取电、散热、外部通风和内置或其他冷却，不将设计值带入清单。 |
| pef-physical-allocation | method_factor | 欧盟委员会建议 (EU) 2021/2279 校正合并版附件 I §4.5，第 87–88 页。 https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | 先细分，再据物理关系分配。 |
