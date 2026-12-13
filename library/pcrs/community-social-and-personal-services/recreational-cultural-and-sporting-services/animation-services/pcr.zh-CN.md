---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.animation-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 单镜头受托实物定格动画服务

## 1. 范围与适用性

本规则适用于为委托方制作一个约定镜头的服务。在实体布景中对偶件或物件逐步作实体调整，并在各静止位置进行数字摄影，交付一个经验收的图像序列或代表该镜头的视频。服务始于依据批准要求的镜头专用准备，纳入所需布景或偶件作业、排练、动作预排、摄影与灯光测试、离散逐帧采集、帧序列组装、核查、合同要求的纠正和交付。运动来自实际拍摄的实物变化。可用数字模型可视化辅助实物制作，也可用数字画面文件表示所获镜头。

采用 CPC 3.0 96135 的较窄实物定格部分。排除连续录制的现场偶戏、曝光间不经动作控制的延时摄影、数字生成的角色运动、对供应素材单独施作的合成或特效、以整部受托视听作品制作包为参考产品、自营视听原创作品及下游分发。大型活动内的实物定格镜头，只有在其作业与范围可单独追溯至约定镜头与验收时才可建模。品牌付费项目本身不能证明有一个独立经验收的镜头。

Nicolas Ménard 的《Corona's History》制作记录明确了外部委托、模型制作和拍摄。Bray Leino 与 Aardman 记录了实际 Thatchers 活动所用实体微缩布景和硅胶偶件、可单独辨识的拍摄后 CG 工作，并举出后续活动在场更换部件。案例确立现实工艺路线。公开记录未提供符合本规则的逐镜头合同、独立终版交付收讫或清单数量。Dragonframe 记录实时预览、照明、实体运动控制和重拍，无法证实上述制作的设置或用电（unsd-cpc3-stop-motion；menard-corona；brayleino-thatchers；aardman-puppet-craft；aardman-prop-replacements；dragonframe-capture）。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.animation-services |
| classification_refs | CPC 3.0 96135，较窄映射 |
| covered_products | 逐次数字曝光采集并交付和验收的一个受托实体偶件或物件定格镜头 |
| excluded_products | 现场偶戏、无动作控制的延时摄影、纯数字动画、独立后期特效、整部视听作品制作包、自营视听原创及分发 |
| representative_product | 由实体微缩布景或台面布景制成的经验收定格动画镜头 |
| production_route | 镜头要求、实体模型与摄影棚、摄影和灯光设置、连续的分次实物姿态变化、数字静帧采集、序列编制及技术与委托方核查 |
| market_state | 受托实物动画镜头已完成且经验收 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 用分次实物姿态变化和离散数字曝光制成的一个受托定格动画镜头，按约定的图像序列或视频形式交付 |
| How much | 对应唯一合同和镜头标识的一件经验收镜头服务。分别记录约定镜头秒数、交付帧和实际曝光。 |
| How well | 符合已批准动作及时间、构图、图像格式和技术容差。核查最终曝光与焦点一致性、时间节奏、连续性、漏帧与意外重帧，以及验收版本实际收讫。 |
| How long or cycle | 始于镜头专用准备或实物供应运输中的较早者。采集、媒体和审看支持覆盖至经核实的首次成功交付和授权验收均完成。另行核算必要撤景和材料去向。 |
| reference_flow_link | `accepted_stop_motion_shot` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 经验收的受托实物定格动画镜头服务 |
| 参考流属性 | 件数（01846770-4cfe-4a25-8ad9-919d8d378345） |
| 参考单位组 | 件数单位组（5beb6eed-33a9-47b8-9ede-1dfe8f679159） |
| 参考单位 | 件 |
| 必需限定信息 | 委托及唯一镜头标识; 实物动画物件及布景路线; 动作节奏及批准构图; 交付帧数及帧节奏和画面秒数; 姿态保持与曝光通次及实际采集尝试; 约定栅格和色彩或图像格式及交付形态; 镜头版本与经核实首次收讫及签认; 场址及制作窗口和实物收尾 |

记录帧清单及约定姿态保持或回退替换。一个姿态可覆盖多个输出帧。一帧也可能需多次曝光。曝光、实时预览帧、排练、弃用素材、重拍段及媒体副本均不构成独立产出。比较时匹配镜头时长、布景尺度、帧节奏、制作通次、棚位占用与交付质量。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_count | 经验收定格镜头服务 | 件数 | 件 | 每个唯一委托且经验收的镜头计一件。将实际完整交付序列与验收版本核对。 |
| m_timing | 采集日志、帧清单与交付时长 | 数量及时间 | 帧；s；h | 分别保留实际相机曝光次数、验收的唯一源图像、交付帧和资源时长小时。定帧节奏下交付秒数为交付帧数除以确切约定的每秒帧数。其他时间制采用时间戳。不得仅凭帧数推算设施小时。 |
| m_material | 偶件、布景、耗材与废物 | 质量 | kg | 称量领用投入、归还材料与逐路线废物，或用经核实的存量质量和件数。可测量时按可识别库存、材料品种和用途拆分组装材料。使用实际材料身份，不设每镜头或每偶件标准重量。 |
| m_power | 实测电力 | 能量 | kWh | 对不重叠的运行状态用实测电量积分或用匹配的实测功率乘时长。按需换算 1 kWh = 3.6 MJ（nist-si-energy）。仅曝光时间或灯具规格不足以计算棚位用电。 |
| m_asset | 长寿命设备或复用制作部件 | 件数 | 件 | 按证据归属具体实物资产份额。仅在底层数据集需要且可由实测或有文件的型号质量支持时转换为质量。 |
| m_logistics | 分承运商和路段货运 | 质量距离 | t·km | 采用有记录的包装毛吨数及实际载货里程。具有物理依据时按可归属托运质量分配共用路段，使用运输方式专用投入。 |
| m_digital | 购买数据服务 | 信息量或信息时间 | 分别为 GB 或 GB·h | 声明 1 GB = 10^9 字节。实际传输字节、暂存持续时间与容量、现场用电分别核算。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 生效或可追溯的镜头委托、可辨识的已批准要求或动态分镜及实际提供的客户资产与参考资料 |
| starting_condition_role | 继承外部提供的故事及既有知识产权。纳入首次镜头专用准备、采购或制作及入站运输中的实际首项。既有自有或借用实物按实际状态、维护及有依据的寿命归属处理。 |
| product_classification_scope | CPC 3.0 96135 限于可独立辨识的客户委托实物定格镜头 |
| recursive_input_rule | 在兼容地理条件及覆盖下链接实际棚位用电和公用设施、资产制造与退役、偶件及布景供应与运输、外包子过程、废物处理和数据服务。增加前景组成前先匹配采购边界。 |
| upstream_dataset_requirement | 匹配实际材料组成与废物路径、所采项目的供应阶段、型号和使用寿命、电网地点和时段、运输方式和距离及数据服务层级和区域。标明未解析事实、数量及身份。 |
| disclosure | 声明实际布景及棚位布局、时间和格式及资产状态、排练和失败、计量、至完工的暂存、材料平衡与清单、参与方边界及相关实物收尾。 |

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_plan | 镜头要求与资产 | 纳入镜头专用分镜或动作预排、用于实物制作的建模、制作或改制、组装及修理、实际供应商生产和运输、设置与所需拍摄间的存放。借用或既有实物按经核实的状态和使用入账，不追加整个委托项目的制作负荷。 | unsd-cpc3-stop-motion; menard-corona; brayleino-thatchers; ec-pef-allocation-2021 |
| b_stage | 搭景、动画与摄影 | 纳入实景及偶件、相机与镜头及支撑、灯光和控制、支架定位、图像预览或辅助、相机及联机，以及与准备、操控、排练、实际曝光、复位与重拍相关的热、冷及空间支持。分别追踪测试、工作照明、曝光、待机和关机时段。记录实际部件更换及弃用拍摄的作业。 | aardman-puppet-craft; aardman-prop-replacements; dragonframe-capture; doe-metering-2010; dragonframe-reshoot |
| b_deliver | 镜头终版及委托方审看 | 纳入采集帧导入与组序、预定时间保持、技术质检、测试及预览渲染、授权纠正、暂存、重试、首次成功传输及必需客户审看，直至经核实收讫与实际验收均完成。排除后续节目剪辑、对已验收镜头的数字特效、分发及两项完工后持续留存。预览版本获准时须可追溯到技术合格的终版文件。 | dragonframe-capture; novytska-revisions; ec-pef-allocation-2021 |
| b_strike | 撤景与材料去向 | 纳入镜头专用布景拆除、作业所含的租借设备返还、废物收集及实际处理和复用移交。撤景晚于数字交付时也只计一次这些可归属作业。留用共享资产最终处理仅按寿命份额归属。额外归档、持续保管或制作后续变体不属于本服务。 | aardman-prop-replacements; ec-pef-allocation-2021 |
| b_supply | 多参与方供应及合同变更 | 跟踪模型制作人、摄影棚、租赁方、承运方、摄制供应商、媒体托管方和接收方的覆盖。使用匹配的捆绑服务仅补计确认未覆盖部分，或采用互不重叠的可归属交换重建完整采购边界。范围内重拍即使不收费亦纳入。具有独立经验收产出的另委托镜头或变更要求分别核算。 | menard-corona; novytska-revisions; ec-pef-allocation-2021 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| prepare_practical_set | 规划并准备实体模型与布景 | required | 按实际规格、专用建模或制作、采购、维修和支架准备 | foreground_production | 每参考流 |
| animate_and_capture | 操控实物并采集各帧 | required | 设置、动画、测试、选用及弃用拍摄和归属棚位占用 | foreground_production | 每参考流 |
| verify_and_deliver | 组装帧、核查及交付 | required | 预览与技术核查、纠正、交付包及经核实的验收与交付 | foreground_production | accepted_stop_motion_shot |
| strike_and_account | 撤除实体布景并核对物料 | required | 对存量、复用项与处置进行实物核算；仅纳入因果相关前景运输或处理 | foreground_production | 每参考流 |


### 过程：规划并准备实体模型与布景（`prepare_practical_set`）

#### 输入

##### 产品流

###### 模型制作工场用电（`shop_electricity`）

计量实际镜头专用模型规划、切割、浇注或固化、工作台照明和直接布景组装或修理用电。计入必要设置、测试和返工，去除采购已覆盖的组成。

- 选定流：实体模型与布景准备用外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_shop_electricity`
- 来源：menard-corona; aardman-puppet-craft; doe-metering-2010; nist-si-energy

###### 硅胶浇注基料（`silicone_base`）

对范围内使用的基料记实测领用减可收回未用退料。追溯初次、缺陷及更换部件。采购的成品偶件清单已包含这些投入时，只使用一次采购范围。

- 选定流：偶件外皮浇注用未固化硅橡胶基料
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_silicone_base`
- 来源：aardman-puppet-craft; aardman-prop-replacements; ec-pef-allocation-2021

###### 硅胶固化组分（`silicone_curing_part`）

实际固化组分独立建清单时使用本交换。按供应商文件匹配其配方并记录实际投料。采购浇注系统数据集已捆绑组分时，仅链接一次有证据的整项供应链。

- 选定流：所用偶件浇注硅胶系统的独立固化组分
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_silicone_curing_part`
- 来源：aardman-puppet-craft; ec-pef-allocation-2021

###### 微缩布景胶合板（`scenery_plywood`）

仅对核实的胶合板建此流。记录领用板材、回收可用存量及边角料。按有记录的受益寿命归属复用布景，每镜头无需再次链接整套材料制造。实际替代材料分别建模。

- 选定流：实物定格动画布景用胶合板
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_scenery_plywood`
- 来源：menard-corona; brayleino-thatchers; ec-pef-allocation-2021

###### 可复用偶件骨架（`puppet_armature`）

对独立建清单的骨架，归属其覆盖全部受益工作的使用和修理。已含于供应偶件数据集时不单列其制造。替换外皮或手部与复用骨架分开记录。

- 选定流：定格偶件用可复用关节金属骨架
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_puppet_armature`
- 来源：aardman-puppet-craft; aardman-prop-replacements; ec-pef-allocation-2021

###### 采购模型与布景公路货运（`incoming_scene_freight`）

纳入归属于偶件、道具及布景交付的采购公路运输。按适用情况分开其他方式或自有车队燃料。核对采购的布景或模型是否已含货运。

- 选定流：采购定格动画实体布景公路货运服务
- 流属性/单位：质量距离 / t·km
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_incoming_scene_freight`
- 来源：menard-corona; ec-pef-allocation-2021

### 过程：操控实物并采集各帧（`animate_and_capture`）

#### 输入

##### 产品流

###### 棚位照明用电（`stage_lighting_electricity`）

按设备和状态记录曝光灯与动画师工作灯。计量归属的保持、待机、预热及重布光时段，包括弃用拍摄及部件更换。调光百分比或快门时长均不能确定实际灯具用电。

- 选定流：实物定格布光外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_stage_lighting_electricity`
- 来源：aardman-puppet-craft; dragonframe-capture; doe-metering-2010; nist-si-energy

###### 摄影和采集设备用电（`capture_rig_electricity`）

纳入相机供电或可归属充电、联机工作站、预览显示及实际电动控制。分开采集、观感核查、复位及重复定位，包括中止拍摄及预约待机。

- 选定流：逐帧采集及相机运动控制外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_capture_rig_electricity`
- 来源：dragonframe-capture; doe-metering-2010; nist-si-energy

###### 摄影棚公用设施用电（`stage_utility_electricity`）

按实际棚位占用分配计量的电热、通风和公共支持，包括拍摄间持续摆置的布景。仅在电路及时段匹配时扣重叠设备表电量。适用时将外购热、燃气、可归属制冷剂泄漏按实际分别建流。

- 选定流：已占用定格棚位使用的外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_stage_utility_electricity`
- 来源：dragonframe-capture; doe-metering-2010; ec-pef-allocation-2021; nist-si-energy

###### 逐帧数字相机（`digital_still_camera`）

用实际序列资产及对应实际使用和预留的全用途寿命份额。纳入预览设备使用及范围内实际重拍时段。单独供给且实质性的镜头和机械或支撑部件另列。

- 选定流：定格逐帧采集用数字静态图像相机
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_digital_still_camera`
- 来源：dragonframe-capture; ec-pef-allocation-2021

###### LED 棚拍灯具（`led_fixture`）

所选灯具经核实为 LED 时使用本资产流。声明实际型号与涵盖光源类型、运行或预留时间。不同实际灯具技术使用单独命名的交换。

- 选定流：定格拍摄用 LED 照明灯具
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_led_fixture`
- 来源：dragonframe-capture; ec-pef-allocation-2021

###### 相机电动运动支架（`motor_camera_rig`）

实际使用时，归属支架的测试、运动、复位和必要帧的重复作业。仅数据集已涵盖时将控制器随支架核算。设备区别于相机及被动支撑。

- 选定流：定格拍摄用电动相机定位支架
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_motor_camera_rig`
- 来源：dragonframe-capture; ec-pef-allocation-2021

### 过程：组装帧、核查及交付（`verify_and_deliver`）

#### 输入

##### 产品流

###### 帧组装及终版质检用电（`assembly_electricity`）

纳入实际文件读写、帧组装、预览导出、终版渲染、质检和必需首次接收端核查，覆盖至收讫和验收。去除采集时已计量或采购处理已包含的时段。

- 选定流：定格镜头组装及交付核查外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assembly_electricity`
- 来源：dragonframe-capture; novytska-revisions; doe-metering-2010; nist-si-energy

###### 镜头组装工作站（`assembly_workstation`）

按全部用途纳入实际工作站。相同资产执行采集、核查和组装时，保留一份资产台账并归属一次合并寿命份额，同时分开采集运行用电。

- 选定流：用于定格图像组装的工作站计算机
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assembly_workstation`
- 来源：dragonframe-capture; ec-pef-allocation-2021

###### 采购镜头文件传输（`shot_network`）

独立建模时，纳入素材、必需预览、出站镜头及纠正版的实际传输，包括失败尝试。单独链接供应商清单前核实托管及本地端点覆盖。

- 选定流：采购受托定格镜头数据传输服务
- 流属性/单位：信息量 / GB
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_shot_network`
- 来源：dragonframe-capture; novytska-revisions; ec-pef-allocation-2021

###### 采购镜头临时托管（`temporary_shot_hosting`）

存在时计入工作状态和终版交付副本的采购存储，直至首次实际收讫和验收均完成。核实供应商层级、副本基准、硬件和能耗覆盖。两个事件后的留存不计。

- 选定流：采购定格镜头文件临时暂存服务
- 流属性/单位：信息时间 / GB·h
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_temporary_shot_hosting`
- 来源：dragonframe-capture; novytska-revisions; ec-pef-allocation-2021

#### 输出

##### 产品流

###### 经验收的受托定格镜头（`accepted_stop_motion_shot`）

每个有记录的实物拍摄镜头服务计一件，将获准时间和技术质量对应到实际收到的合格文件和授权验收。测试、其他媒体副本和替换帧不增加件数。

- 选定流：经验收的受托实物定格动画镜头服务
- 流属性/单位：件数 / 件
- 数量规则：1 件
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_accepted_stop_motion_shot`
- 来源：unsd-cpc3-stop-motion; menard-corona; dragonframe-capture

### 过程：撤除实体布景并核对物料（`strike_and_account`）

#### 输入

##### 产品流

###### 摄影棚撤景用电（`strike_electricity`）

计量镜头所需撤景电力，包括拆卸、分拣及归库。棚位分配或租用服务已涵盖时，仅在对应项记一次。即使晚于数字交付也记录实际时间。

- 选定流：实体定格布景拆除外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_strike_electricity`
- 来源：doe-metering-2010; ec-pef-allocation-2021; nist-si-energy

###### 采购返还公路货运（`return_scene_freight`）

计入返还实体资产有记录的可归属货运。核对供应或租赁已含返还。后续作业搬运归属其实际受益方。

- 选定流：采购可复用实体动画布景的返还公路货运服务
- 流属性/单位：质量距离 / t·km
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_return_scene_freight`
- 来源：menard-corona; ec-pef-allocation-2021

#### 输出

##### 废物流

###### 报废固化偶件硅胶（`waste_cured_silicone`）

记录弃用外皮或报废硅胶部件的分流废物质量并追溯实际处理。区别留用备用件、未固化混合物、受污染残余和修复继续用件。

- 选定流：定格偶件部件固化硅橡胶废物
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste_cured_silicone`
- 来源：aardman-puppet-craft; aardman-prop-replacements; ec-pef-allocation-2021

###### 报废胶合板边角料（`waste_plywood_offcuts`）

仅胶合板分拣并弃置时录此废物。标明表面处理及实际处置。归库复用板材当前不产生废物流。留用布景资产仅计入其可归属的后续处理。

- 选定流：实体布景制作胶合板边角废料
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste_plywood_offcuts`
- 来源：menard-corona; ec-pef-allocation-2021

## 7. 分配与共产品处理

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_split | 专用订单及可拆分活动 | 按实际记录把镜头专用偶件作业、人员或设备时长、运输、重拍和维修直接归属。另委托数字特效、剪辑和其他镜头不纳入该镜头。同一产出的纠正重交仍归属原镜头，收费方式不改变归属。 | menard-corona; brayleino-thatchers; novytska-revisions; ec-pef-allocation-2021 |
| a_shared | 共享制作批次、台位、摄影棚或公用设施 | 先拆分实际作业及电表。对无法细分的资源池择用成比例因果驱动量，例如各完成部件的实测材料及加工量、净占用棚位面积小时或记录灯具及状态用量。同一池的受益者包括其他订单、并行使用及实际预留。仅用配电盘、空间和设备重合部分计算实测剩余，并一致归属剩余量及披露未分配用量。 | doe-metering-2010; ec-pef-allocation-2021; aardman-puppet-craft |
| a_life | 共享设备、长寿命偶件与布景 | 跟踪具体资产的制造、维修、更换与处理边界。用各受益方同单位的占用、使用或维修磨损，在各资产或部件有证据的全部实际受益寿命分摊制造和翻修，含非定格用途。在用时保留剩余用量估算及不确定性；退役时核对实际总使用，并要求每项纳入的全寿命负荷份额在全部订单和期间合计为一。已含组成材料的聚合资产不再重复链接组成材料的全量供给或处理。 | aardman-puppet-craft; aardman-prop-replacements; ec-pef-allocation-2021 |
| a_inventory | 材料领用、废物、归库及维修 | 区分未用退料、留用布景和部件、拆除废物、加工损耗、对外复用及待处理废物。复用改变物料平衡及受益使用台账。同一实物材料不得产生第二次制造负荷；无另行指定的方法和证据不得生成替代抵扣。 | menard-corona; aardman-prop-replacements; ec-pef-allocation-2021 |
| a_failed | 失败拍摄、订单及跨期待结作业 | 逐镜头台账保留准备、弃用试拍、失败拍摄、部件故障、重拍和纠正，不受付款或预览验收影响。按唯一活动和镜头标识将所有未结工作在期初和期末台账只结转一次。最终失败的相关镜头纳入同质已结组分子，无验收件数。实物收尾义务与经验收镜头在同一组结清；镜头重开时冲回并核对先前结案。 | aardman-prop-replacements; dragonframe-capture; novytska-revisions; ec-pef-allocation-2021; dragonframe-reshoot |
| a_provider | 服务采购及单独废物或数据供应 | 采用经核实供应商清单，仅补计确认未覆盖的物理交换；或由边界互斥的各组成重建完整活动。对终版打包、传输及必要接收端作业按供应商和场址声明用电、网络、临时托管、硬件及处理覆盖。重要未知覆盖披露为缺口，不作零。 | menard-corona; novytska-revisions; doe-metering-2010; ec-pef-allocation-2021 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_shop_electricity | prepare_practical_set | shop_electricity | 电表或实测运行状态 | 时段、地点、设备与电路、kWh 或实测 kW 和小时、分包范围 | 将制作工单与实际工作台或插座计量关联。 | kWh | 每订单或独立材料及设备事件 | 直至交付及验收均完成的实际订单时段 | 实际制作间、工场、棚位或接收端点 | 每参考流 | 可追溯批次或活动、计量及重叠对账 |
| cp_silicone_base | prepare_practical_set | silicone_base | 关联边界的实际作业记录 | 供应材料及批号、领用和退料质量、制作批与镜头、模具废物 | 将组分专用称量与库存记录关联浇注或维修批。 | kg | 每订单或独立材料及设备事件 | 直至交付及验收均完成的实际订单时段 | 实际制作间、工场、棚位或接收端点 | 每参考流 | 可追溯批次或活动、计量及重叠对账 |
| cp_silicone_curing_part | prepare_practical_set | silicone_curing_part | 关联边界的实际作业记录 | 产品组分及安全数据表与批次、实测投料与退料、套件覆盖 | 称量实际领料及未用退料，并核对采购套件范围。 | kg | 每订单或独立材料及设备事件 | 直至交付及验收均完成的实际订单时段 | 实际制作间、工场、棚位或接收端点 | 每参考流 | 可追溯批次或活动、计量及重叠对账 |
| cp_scenery_plywood | prepare_practical_set | scenery_plywood | 关联边界的实际作业记录 | 板材规格、领用及退料质量、留用布景资产标识与废物去向 | 称量实际板材及边角料，或用核实件数与匹配单件质量。 | kg | 每订单或独立材料及设备事件 | 直至交付及验收均完成的实际订单时段 | 实际制作间、工场、棚位或接收端点 | 每参考流 | 可追溯批次或活动、计量及重叠对账 |
| cp_puppet_armature | prepare_practical_set | puppet_armature | 关联边界的实际作业记录 | 规格与复用资产标识、跨订单使用、维护、全用途寿命和套件边界 | 将领用及复用事件与匹配设备清单和维护证据核对。 | 件 | 每订单或独立材料及设备事件 | 订单窗口及资产全寿命 | 实际制作间、工场、棚位或接收端点 | 每参考流 | 可追溯批次或活动、计量及重叠对账 |
| cp_incoming_scene_freight | prepare_practical_set | incoming_scene_freight | 关联边界的实际作业记录 | 包装毛重、车辆及载货路线长度、受益份额及承运覆盖 | 逐路段使用实际承运凭证及托运范围。 | t·km | 每订单或独立材料及设备事件 | 直至交付及验收均完成的实际订单时段 | 实际制作间、工场、棚位或接收端点 | 每参考流 | 可追溯批次或活动、计量及重叠对账 |
| cp_stage_lighting_electricity | animate_and_capture | stage_lighting_electricity | 电表或实测运行状态 | 灯具和仪表标识、区间及状态、kWh 或状态 kW、失败及重试时长 | 计量灯具或电路实际用电，关联曝光和工作照明状态。 | kWh | 每订单或独立材料及设备事件 | 直至交付及验收均完成的实际订单时段 | 实际制作间、工场、棚位或接收端点 | 每参考流 | 可追溯批次或活动、计量及重叠对账 |
| cp_capture_rig_electricity | animate_and_capture | capture_rig_electricity | 电表或实测运行状态 | 相机及支架和计算机标识、状态区间、实测仪表量、采集及拍摄日志 | 将设备状态记录与仪表以及实际拍摄和排练标识关联。 | kWh | 每订单或独立材料及设备事件 | 直至交付及验收均完成的实际订单时段 | 实际制作间、工场、棚位或接收端点 | 每参考流 | 可追溯批次或活动、计量及重叠对账 |
| cp_stage_utility_electricity | animate_and_capture | stage_utility_electricity | 电表或实测运行状态 | 面积及占用或保留小时、暖通状态、父表及设备计量、其他受益方 | 用实测分区负载或有依据的面积小时核对相关剩余量。 | kWh | 每订单或独立材料及设备事件 | 直至交付及验收均完成的实际订单时段 | 实际制作间、工场、棚位或接收端点 | 每参考流 | 可追溯批次或活动、计量及重叠对账 |
| cp_digital_still_camera | animate_and_capture | digital_still_camera | 关联边界的实际作业记录 | 设备身份及型号、独立镜头或控制器覆盖、使用量、全寿命实物驱动量 | 用序列与时长记录核对购买或租赁范围及实际受益寿命。 | 件 | 每订单或独立材料及设备事件 | 订单窗口及资产全寿命 | 实际制作间、工场、棚位或接收端点 | 每参考流 | 可追溯批次或活动、计量及重叠对账 |
| cp_led_fixture | animate_and_capture | led_fixture | 关联边界的实际作业记录 | 灯具型号与标识、实际作业与预留、全用途寿命、租赁所含内容 | 用实际设备清单、领用与全用户资产记录。 | 件 | 每订单或独立材料及设备事件 | 订单窗口及资产全寿命 | 实际制作间、工场、棚位或接收端点 | 每参考流 | 可追溯批次或活动、计量及重叠对账 |
| cp_motor_camera_rig | animate_and_capture | motor_camera_rig | 关联边界的实际作业记录 | 支架标识、预约及电机使用、全寿命驱动量、物理覆盖 | 用实际运动控制日志及包含范围明确的资产清单分配设备寿命。 | 件 | 每订单或独立材料及设备事件 | 订单窗口及资产全寿命 | 实际制作间、工场、棚位或接收端点 | 每参考流 | 可追溯批次或活动、计量及重叠对账 |
| cp_assembly_electricity | verify_and_deliver | assembly_electricity | 电表或实测运行状态 | 场址与仪表或主机、文件及任务标识、实测 kWh 或实测状态时长、重导出及验收范围 | 将操作者、端点及任务日志与实测用电关联。避免设备状态重复。 | kWh | 每订单或独立材料及设备事件 | 直至交付及验收均完成的实际订单时段 | 实际制作间、工场、棚位或接收端点 | 每参考流 | 可追溯批次或活动、计量及重叠对账 |
| cp_assembly_workstation | verify_and_deliver | assembly_workstation | 关联边界的实际作业记录 | 型号和序列、集成硬件边界、实测订单使用、全受益寿命 | 使用实际资产及时长记录。按实测用量划分并行作业。 | 件 | 每订单或独立材料及设备事件 | 订单窗口及资产全寿命 | 实际制作间、工场、棚位或接收端点 | 每参考流 | 可追溯批次或活动、计量及重叠对账 |
| cp_shot_network | verify_and_deliver | shot_network | 关联边界的实际作业记录 | 分方向实际字节、路线、版本、重试与供应技术、纳入的端点 | 读取实测路线计量和供应商日志，核对覆盖边界。 | GB | 每订单或独立材料及设备事件 | 直至交付及验收均完成的实际订单时段 | 实际制作间、工场、棚位或接收端点 | 每参考流 | 可追溯批次或活动、计量及重叠对账 |
| cp_temporary_shot_hosting | verify_and_deliver | temporary_shot_hosting | 关联边界的实际作业记录 | 存储供应方与地区、分配或占用字节、实际时长、副本与覆盖 | 用对象与账单记录核实托管使用及覆盖至两个事件。 | GB·h | 每订单或独立材料及设备事件 | 直至交付及验收均完成的实际订单时段 | 实际制作间、工场、棚位或接收端点 | 每参考流 | 可追溯批次或活动、计量及重叠对账 |
| cp_accepted_stop_motion_shot | verify_and_deliver | accepted_stop_motion_shot | 关联边界的实际作业记录 | 委托及镜头标识、拍摄和帧至终版映射、终版哈希或等效证据、收讫及签认时间 | 将获准帧清单与解码核查关联经核实收讫与验收。 | 件 | 每订单或独立材料及设备事件 | 直至交付及验收均完成的实际订单时段 | 实际制作间、工场、棚位或接收端点 | 每参考流 | 可追溯批次或活动、计量及重叠对账 |
| cp_strike_electricity | strike_and_account | strike_electricity | 电表或实测运行状态 | 撤景日期、状态功率与时间、电路及租赁边界 | 将拆除及分拣活动匹配实测电路或经核实捆绑范围。 | kWh | 每订单或独立材料及设备事件 | 实物收尾追溯至订单 | 实际工场、棚位、承运或获准废物接收方 | 每参考流 | 可追溯批次或活动、计量及重叠对账 |
| cp_return_scene_freight | strike_and_account | return_scene_freight | 关联边界的实际作业记录 | 包装毛吨数、载货路线、承运方、返还义务及覆盖 | 用托运记录并区分已含往返的服务。 | t·km | 每订单或独立材料及设备事件 | 实物收尾追溯至订单 | 实际工场、棚位、承运或获准废物接收方 | 每参考流 | 可追溯批次或活动、计量及重叠对账 |
| cp_waste_cured_silicone | strike_and_account | waste_cured_silicone | 关联边界的实际作业记录 | 实际废物质量、状态、批次或资产来源及处理路线 | 称量各分流批并匹配其收集及处理文件。 | kg | 每订单或独立材料及设备事件 | 实物收尾追溯至订单 | 实际工场、棚位、承运或获准废物接收方 | 每参考流 | 可追溯批次或活动、计量及重叠对账 |
| cp_waste_plywood_offcuts | strike_and_account | waste_plywood_offcuts | 关联边界的实际作业记录 | 逐板材和饰面的实际净质量、库存标识、复用或处理路线和凭单 | 匹配边角料重量、存量分类和处理文件。 | kg | 每订单或独立材料及设备事件 | 实物收尾追溯至订单 | 实际工场、棚位、承运或获准废物接收方 | 每参考流 | 可追溯批次或活动、计量及重叠对账 |
| cp_shot_capture_identity | animate_and_capture | 采集与序列证据 | 逐帧和拍摄日志 | 镜头、拍摄及版本、姿态序号、计划及实际曝光通次、使用或未选帧标识、动作、重拍及保持实际时段、输出帧映射 | 将曝光日志与班次时长对应镜头意图，核查验收映射中的有意保持及替换帧。 | 帧；曝光次数；h | 每次曝光、重新布景及弃用拍摄 | 从设置至验收终版 | 实际棚位及采集系统 | 每参考流 | 拍摄记录、帧清单及质检签认 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_throughput | 已结组、产出计数与活动分母 | 关联唯一活动及镜头标识。N 为经核实首次成功交付且获终版授权验收的不同委托镜头数。按期报告仅计同一已结组的负荷与验收件数。核对期初加本期新增减期末的未结活动，以及重开产出的冲回。对应活动均可结清时纳入最终失败和已入账撤景。仅 N 为正值时将归属总量除以 N 一次。无验收时分别披露负荷及零件数。 | 订单与镜头台账、活动及期初期末未结、收讫及验收、撤景与处置 | 验收件数及归一化交换总量 | unsd-cpc3-stop-motion; novytska-revisions; ec-pef-allocation-2021 |
| c_stock | 相同已识别物料及核算组 | 按相同质量与状态口径核对实测领料及加料，与未用退料、构成或留用部件的质量、实测废物及有记录损耗对应。多种物质形成固化部件时，用配比及过程台账核对合计批质量。追踪未解释差异，不指定为某项排放。过程弃置质量与设备制造及寿命末负荷分配区分。 | 计量秤与见证批、领用与退还批、状态明确存量、移交或复用及处理证据 | 实测逐材料质量核对及每件已识别交换 | aardman-puppet-craft; aardman-prop-replacements; ec-pef-allocation-2021 |
| c_energy | 各阶段用电 | 对各互不重叠阶段和场址，累计实测电量或实测各状态 kW 乘不重叠实际小时。具因果时保留预留制作的待机及保留时段。仅在父表匹配覆盖和相同时段扣除子表 kWh。按所有受益方有证据的实物用量分配实测剩余，结算同组后除以 N。 | 标记电路及设备、状态功率、不重叠小时、全用途池及份额 | 每件经验收服务归属 kWh | dragonframe-capture; doe-metering-2010; nist-si-energy; ec-pef-allocation-2021 |
| c_asset | 一项可识别实物资产 | 一项资产用一件乘订单驱动量除该资产有依据的同驱动全用途寿命量。累计相关组份额并除以 N。各部件仅按有记录使用寿命及覆盖链接。仅按需用实际匹配型号质量换算。已覆盖处理时不重列，未覆盖而有核实处置质量时采用同一相关份额分配。 | 资产、型号、占用或使用或磨损、对应全寿命证据、过去和剩余用途、寿命末覆盖 | 每件服务分数件或按实际换算的质量 | ec-pef-allocation-2021 |
| c_freight | 指定搬运及模式 | 按每条匹配路段将本单归属的有记录货运毛吨数乘实际载货公里，按兼容货运交换累加。按包括其他订单在内的实际托运物理量分配共享路段。不重复链接配套供应商清单已含的运输。 | 路线及路段和方式、包装与发运质量、匹配供应商边界 | 除以 N 后每件验收服务逐运输方式 t·km | menard-corona; ec-pef-allocation-2021 |
| c_data | 采购传输及暂存 | 对指定供应商路径采用有证据跨越的实际 GB，包括必需预览和失败重试；另累计有依据的副本 GB 乘服务窗口小时。分别除以 N 归一化。按供应商边界将实测现场设备及存储用量与不同外部活动整合。不得通用以体量换算功率。 | 端点与路径记录、字节计量、占用、时段及副本与覆盖 | 每件验收服务分别计 GB 和 GB·h | dragonframe-capture; novytska-revisions; ec-pef-allocation-2021 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_commission | 镜头适用性与比较 | 保留外部委托及指定镜头、获准动作及技术规范。区别作品级合同与本镜头的验收阶段和版本。说明哪些运动来自实物姿态以及下游特效是否在本项以外。明确比较镜头时长、棚位尺度及分配范围。 | 有日期的需求或合同、镜头清单、源采集记录及终版映射 |
| dq_take | 逐帧节奏、连续性及验收 | 检查完整交付帧序列、文件规格和实际解码。核对有意保持帧、姿态、节奏、构图、焦点、闪烁及曝光一致性和未批准漏帧或重帧。追溯终版文件标识或哈希、客户收讫及实际批准。记录已采集但未用帧和重试。 | 采集与重拍日志、解码帧清单、质检签认与可追溯接收确认 |
| dq_resource | 场址作业量与代表性 | 报告工场与棚位地理、拍摄设置、面积和时间及分计量的实际作业、曝光及控制状态。记录共享供应商、本地数据系统及设备寿命估算。在具实质性时检验棚位保持、用灯、失败或拒收拍摄、复用及估计寿命的敏感性。披露不确定性和假设。 | 工作台及电路计量、预约、资产及使用记录、敏感性记录 |
| dq_stock | 材料、复用品及实际废物 | 将实测材料接收、退料及库存变动与摊分后的产品负荷分开核实。按实际材料和路线追溯处理，明确未知类别或去向的缺口。对硅胶或胶合板的通用交换须核实实际材料。 | 材料清单、称量及保管记录、复用或废物标识、收集和供应商证据 |

## 9. 校验规则

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_identity | 声称经验收服务件 | 要求一个采用实物离散曝光获得且与有日期外部委托及获准镜头规范相符的唯一授权镜头。均须有产出清单、经核实首次收讫和实际验收。未获准的阶段性素材、仅预览批准及未获批准的替换版交付不产生验收件数。 | unsd-cpc3-stop-motion; menard-corona; novytska-revisions |
| v_clock | 布景、相机、灯具及公用设施时长 | 核对姿态、帧及重拍日志、运行状态时长、棚位预约及存放布景的保留时间。扣子表前核查匹配电路与时段。负剩余量或分配分母不匹配须修正或保留未解决，不使用假设小时或逐帧因子。 | dragonframe-capture; doe-metering-2010; nist-si-energy; ec-pef-allocation-2021; dragonframe-reshoot |
| v_actors | 采购、借用或已分配活动或组成 | 核查各材料、作业、运输及处置边界归属。核实实际数量且不与供应商、租赁、生命周期用能、存量制造及处理重叠。要求批次与质量对账，各跟踪复用历史结清时累计寿命份额为一。 | aardman-puppet-craft; aardman-prop-replacements; ec-pef-allocation-2021 |
| v_close | 报告横跨交付、验收或撤景 | 主动媒体支持截止至首次经核实成功收讫及授权验收中的较晚事件。必要归属撤景或归还即使晚于数字交付亦随同一件只计一次。核对期初期末未结及收费或未收费失败及返工台账。仅将已结组分子归其验收镜头件数。 | dragonframe-capture; novytska-revisions; ec-pef-allocation-2021 |
| v_evidence | 使用基准值或材料及资产因子 | 要求适用有记录方法及匹配实体。案例项目时长、活动预算、手部替换数量和素材产出速度不可移作默认值。逐项核实未解析身份，不经实际场址证据不复制特定型号负载或材料品种。 | menard-corona; brayleino-thatchers; aardman-puppet-craft; aardman-prop-replacements; dragonframe-capture; ec-pef-allocation-2021 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 单个受托实物定格镜头的候选单元过程或适当聚合 |
| downstream_use | 在适用制作或剪辑研究中作为实物动画镜头投入 |
| allowed_use | 经委托方验收且实体和技术路线匹配、边界相同并有实际证据的可比镜头 |
| excluded_use | 自营制作、缺少独立镜头证据的项目、独立特效、全片组装或分发及普通延时摄影 |
| required_metadata | 参考限定、棚位及工场、采集节奏、实物材料及复用追踪、实际设备与分包覆盖、成功交付及验收 |
| required_quality_disclosure | 帧或重试对账、撤景及处理收尾、覆盖不足、全寿命用途、分配驱动量及未解析流 UUID |
| update_trigger | 受托产出、实物拍摄技术或供给路线、格式与交付、棚位设置或计量及材料变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-stop-motion | official_guidance | [联合国统计司《CPC 3.0 解释性说明》，PDF 第 523 页，96134–96136](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 动画技术包括黏土动画，区别相邻特效及字幕服务。不提供逐镜头或定量因子。 |
| menard-corona | literature | [Nicolas Ménard《Corona's History》，开篇制作说明及制作名单](https://www.nicolasmenard.com/projects/corona-history) | 导演注明 Corona Mexico 与 Observatory 委托、数字蓝图辅助实物制作及棚拍。记录在活动层级，不证明单镜头验收或可通用量。 |
| brayleino-thatchers | literature | [Bray Leino《Bray Leino and Aardman create Pint Sized Perfection》，活动及代理方和客户说明](https://www.brayleino.co.uk/news/bray-leino-and-aardman-create-pint-sized-perfection/) | 品牌代理方记录外部委托活动、微缩布景和模型制作。不推断投入材质、镜头收讫或行业因子。 |
| aardman-puppet-craft | literature | [Aardman《Behind the Craft: Thatchers Cider》，2023 年 5 月 26 日，动画技术及开发](https://www.aardman.com/latest-news/2023/may/behind-the-craft-thatchers-cider-pint-sized-perfection/) | 制作人区别实物骨架、硅胶浇注、拍摄照明和拍摄后 CG 面部。广告整体混合方法；不推断单镜头数量或未指明材质。 |
| aardman-prop-replacements | literature | [Aardman《Aardman and Thatchers Cider collaborate on new campaign》，2024 年 5 月 21 日，在场道具与手部更换](https://www.aardman.com/latest-news/2024/may/aardman-and-thatchers-cider-collaborate-on-new-campaign/) | 制作方指出实体部件更换及失效。活动数值、具体材料及速度不作清单默认值。 |
| dragonframe-capture | extension_guidance | [Dragonframe《Software Features》，Animation、Cinematography、DMX Lighting、Motion Control 和 Export](https://www.dragonframe.com/dragonframe-software/) | 技术流程区别预览、相机曝光、工作灯与拍摄灯及帧装配或导出。功能不辨识所引广告的设备或实测使用。 |
| dragonframe-reshoot | handbook | [《Using Dragonframe》，PDF 第 162–163 页（印刷第 146–147 页），Reshooting Frames from the Timeline](https://www.dragonframe.com/download/Using%20Dragonframe%202025.pdf) | 区分替换曝光及帧与留在交付序列的位置。工具流程不提供案例重拍率或实际消耗。 |
| novytska-revisions | literature | [Kate Novytska《Client FAQ》，修改或变更及道具供应条款](https://www.katenovytska.com/client-faq) | 商业实例区分供应方错误纠正重拍与另一个收费作业。不推断统一合同条款或重拍率。 |
| ec-pef-allocation-2021 | official_guidance | [欧盟委员会建议 (EU) 2021/2279，更正版附件 I §§3.2.1、4.4.4 及 4.5，PDF 第 32、59 及 87 页](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230) | 适配功能参考、相关资本品与物理归属。不提供动画因子。 |
| doe-metering-2010 | official_guidance | [美国能源部 FEMP《运行维护最佳实践指南 3.0 版》，第 8 章 §§8.4.5、8.5.1 及 8.8](https://www1.eere.energy.gov/femp/pdfs/OM_8.pdf) | 用于计量规划及仪表层级，未提供设备功率或摄影棚布局数据。 |
| nist-si-energy | standard | [美国国家标准与技术研究院 SP 811 附录 B.9，Energy 中千瓦时至兆焦](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9) | 单位换算，1 kWh = 3.6 MJ。 |
