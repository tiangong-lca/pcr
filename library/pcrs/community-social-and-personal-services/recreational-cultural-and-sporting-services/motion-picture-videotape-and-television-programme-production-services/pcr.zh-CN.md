---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.motion-picture-videotape-and-television-programme-production-services
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 受委托的实拍宣传视频制作

## 1. 范围与适用性

本规则适用于为确定的机构或商业客户委托制作的预录制宣传视频。服务采用新采集的实拍画面，由制作方统筹获批任务书、脚本或采访方案、外景拍摄、后期制作及约定成片交付。密苏里州立大学提供涵盖策划、拍摄和剪辑的非直播宣传视频制作。伍德兰兹镇的招标文件列有策划、拍摄、剪辑、字幕及平台专用导出，并区分全流程制作和独立订购的服务。文件要求供应商说明文件安全交换、存储和留存做法。(`missouri-promotional-production`、`woodlands-video-rfp`)

为已知客户受托制作的工作适用，即使双方同时约定录制素材授权或向客户转让权利。排除为整体出售而在无委托合同情况下自行制作的节目原作（CPC 3.0 96123）、仅处理客户所供素材的独立后期订单（9613）、不包含制作服务的场地或设备租赁、直播活动或广播、纯动画路线、纯音频制作和成片分发。按本规则，客户要求的平台短版本如由主片派生并列入约定成果包，计入同一项服务。(`unsd-cpc3-programme-production`、`woodlands-video-rfp`)

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.motion-picture-videotape-and-television-programme-production-services |
| classification_refs | CPC 3.0 96121，较窄范围 |
| covered_products | 含主片剪辑、完整数字成果包成功移交和客户正式验收的受委托预录制实拍宣传视频制作 |
| excluded_products | 自行制作供整体出售的节目原作、独立后期制作、单纯租赁、直播或广播制作、纯动画、纯音频及分发 |
| representative_product | 为一项委托任务采用外景采访和补充画面制作的已验收宣传片 |
| production_route | 获批任务书及场地策划 → 画面和声音采集 → 剪辑、完成处理及检查 → 交付并验收 |
| market_state | 符合所声明合同及验收要求的已完成数字视频制作服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为确定客户制作并初次交付已验收的预录制实拍宣传节目 |
| How much | 每项已完成的受委托制作服务计一件，以合同规定的完整成果包首次成功移交与客户对同一成果包正式验收中较晚的时点计数。成果包包括一部主片及合同约定的派生版本和字幕文件。 |
| How well | 达到约定的叙事、时长和交付规格，包括技术质量和合同要求的无障碍条款 |
| How long or cycle | 从任务书获批到完整数字成果包首次成功移交与客户正式验收中的较晚时点，包含范围内补拍和修改 |
| reference_flow_link | `accepted_video_production` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的受委托实拍宣传视频制作服务 |
| 参考流属性 | 件数 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | 件 |
| 必需限定信息 | 委托及客户验收标识; 预期用途及主片名称; 片长及纳入版本; 拍摄日与场址; 摄像和照明配置; 剧组及出行责任; 供电区域和方式; 后期及供应商范围; 交付格式及无障碍要求; 完整成果包首次成功移交日期及客户正式验收日期; 临时资产保留和下游截止点 |

一份合同可涵盖多部独立主片各自有明确范围的制作服务。每项服务以完整约定成果包首次成功移交和客户正式验收中较晚的时点计一件。先识别各项服务及其活动，再归集共享资源。任务书获批仅启动策划，不能据此确认服务完成。文件版本、字幕、拍摄日、发票、片长和观看曝光量均不得作为已完成制作服务件数。清单与分母采用同一服务组和合格条件。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `commission_count` | 参考产品 | 件数 | 件 | 按唯一服务或成果包标识计数。约定完整成果包首次成功移交并经客户正式验收后，每项受委托制作服务计一次。记录两个事件，并以较晚者为计数时点。补拍、重剪和更正传输的交换仍归该项服务。 |
| `stage_energy` | 电力投入 | 能量 | MJ | 记录电网输入 kWh 或已核验的状态功率 kW 和实际持续时间。可归属的实测 kWh 乘以 3.6 MJ/kWh。燃料输入如需换算，使用其实际质量或体积及匹配的热值。自发电不得加计为外购电。 |
| `trip_basis` | 人员出行及设备货运 | 距离 × 人数或载荷 | 人·km 或 吨·km | 从出行记录保留分路段里程、载员及载重。供应商客运或货运清单可分别使用相应单位。制作方运营的车辆按同次出行实测燃料或充电量及资产份额记录。 |
| `file_basis` | 文件保管及传输 | 数据量或容量时数 | GB 或 GB·h | 核实截至交付及验收均完成时的实际容量和留存情况。声明十进制或二进制口径，并使用供应商的归属记录。文件量、上传时长和代理文件数量不推导能耗。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 制作方接受委托并开始项目专属工作，明确既有资产和单独列出的客户投入 |
| starting_condition_role | foreground_start |
| product_classification_scope | 受委托新制作的预录制实拍宣传视频，直至完整数字成果包首次成功移交与客户正式验收中的较晚时点 |
| recursive_input_rule | 每项单独取得的库存片段、受委托组件或其他外部来源，按其可归属的经核验供应、范围身份及协议连接。供应商工序已纳入时不再重复重建。内部拍摄的画面和声音承接拍摄过程的采集负荷。 |
| upstream_dataset_requirement | 识别实际能源供应、临时材料、设备及场址、物流、后期服务商、文件交付和废物处理。匹配地区、路线、单位、时期和供应商覆盖范围。 |
| disclosure | 声明委托范围、阶段和场址划分、客户和分包职责、资产和出行基础、既有内容连接、交付与验收日期、排除项及数据缺口。 |

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| `commission_boundary` | 合格的受委托制作服务 | 纳入项目专属策划、脚本或采访设计、排期、许可及勘景。纳入人员与设备物流、布置、画面及同期声采集、临时照明、撤场及场地恢复。纳入素材导入、剪辑、审片渲染、调色、声音后期、约定字幕及质检。按 delivery_cutoff 纳入范围内的实际支持、文件留存和重传。 | missouri-promotional-production, woodlands-video-rfp, ec-pef-allocation-2021 |
| `production_support` | 实际项目资源 | 筛查拍摄场地及非拍摄空间能耗、公用工程能源及释放、直接制作出行、货运、必要住宿及相关交通、剧组餐饮、临时材料和废物。区分实际提供和再利用。制作所需的客户提供场地、人员物流或设备应纳入委托制作清单，即使未列在制作方发票。 | bafta-albert-accelerate-2025, ec-pef-allocation-2021 |
| `content_and_suppliers` | 合同包含外部素材或制作工作 | 保留库存素材角色、版本及重要时的实际制作归属份额。许可条款识别范围，但不量化实物负荷。按活动、日期、边界、表计或行程核对代理公司、制作方、客户和供应商的工作。自行制作资产及独立服务分别记录。 | unsd-cpc3-programme-production, woodlands-video-rfp, ec-pef-allocation-2021 |
| `delivery_cutoff` | 委托交付与正式验收 | 本规则以完整约定数字成果包首次成功移交和客户对同一成果包正式验收中较晚的时点作为清单截止。分别记录两个时点。纳入后段范围内全部支持。另列结单后归档、广播、平台发布、付费广告投放、观看者反复传输及观看。验收后因任务范围变更而新增的服务单独记录范围及订单。 | ec-pef-allocation-2021 |

## 6. 过程清单结构

按实际情况使用所列交换。将实际跨越边界的具体能源载体、直接排放物种、资产部件、道具、可复用布景、废物、来源素材、公用工程和服务各自建行。不同交换不得合并在一行。区分缺少记录与已核实不存在。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `plan_video` | 按任务书制定拍摄计划 | required | 项目专属创意、排期及场地工作 | foreground_production | 每参考流 |
| `film_location` | 采集画面和声音 | required | 布置、人员与设备调运、拍摄、补拍和撤场 | foreground_production | 每参考流 |
| `finish_video` | 剪辑、完成处理和核验约定文件 | required | 实际导入、剪辑、纠正和约定后期 | foreground_production | 每参考流 |
| `deliver_video` | 交付及核实验收 | required | 首次成功交付及验收，连同两者均完成前的支持 | foreground_production | 每参考流 |

### 过程：按任务书制定拍摄计划（`plan_video`）

#### 输入

##### 产品流

###### 交流电（`planning_power`）

计量任务书、排期和勘景策划所需的信息设备用电及归属办公场所运行用电。

- 选定流：交流电
- 流属性/单位：能量 / MJ
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_energy`
- 来源：bafta-albert-accelerate-2025

### 过程：采集画面和声音（`film_location`）

#### 输入

##### 产品流

###### 交流电（`location_power`）

记录归属于拍摄空间、照明、充电、采录和撤场的外部电网电力。内部发电机产电不计入此电网投入。

- 选定流：交流电
- 流属性/单位：能量 / MJ
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_energy`
- 来源：bafta-albert-accelerate-2025

###### 石油柴油（`generator_diesel`）

现场发电机使用柴油时，核对拍摄边界内发放、退回及消耗燃料。已包括燃料的外购发电服务对其涵盖工序只连接一份匹配清单。

- 选定流：石油柴油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_fuel`
- 来源：bafta-albert-accelerate-2025

###### 石油柴油（`owned_van_diesel`）

记录制作方控制的设备运输厢式车行程实际归属柴油。依据 cp_trip 核对里程、车辆分配和燃料台账，与固定式发电燃料分别记录。

- 选定流：石油柴油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_fuel`
- 来源：bafta-albert-accelerate-2025

###### 汽油乘用车客运服务（`contracted_car`）

采用该车种外购客运时，保留已安排的拍摄或勘景路段及实际乘员，匹配声明车辆和路线的供应商清单。

- 选定流：汽油乘用车客运服务
- 流属性/单位：客运周转量 / 人·km
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_trip`
- 来源：bafta-albert-accelerate-2025

###### 柴油轻型厢式车货运服务（`contracted_diesel_freight`）

单独购买该车种设备运输时，记录实际载货路段及载荷，并说明回程处理。服务中所含燃料及车辆仅计一次。

- 选定流：柴油轻型厢式车货运服务
- 流属性/单位：货运周转量 / 吨·km
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_trip`
- 来源：bafta-albert-accelerate-2025

###### 酒店客房住宿服务（`hotel_room_night`）

拍摄需住宿时，核对实际客房间夜、同住和入住记录，以及与交通和酒店服务账单的边界。

- 选定流：酒店客房住宿服务
- 流属性/单位：客房间夜 / 间夜
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_trip`
- 来源：bafta-albert-accelerate-2025

###### 数字电影摄影机机身（`camera_share`）

对每台实际投入的摄影机机身，按序列号或租赁资产清单及匹配负荷配置，依据其有证据的全寿命累计使用量分配。

- 选定流：数字电影摄影机机身
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_asset`
- 来源：ec-pef-allocation-2021

###### 可换式电影镜头（`lens_share`）

若机身数据集未包含镜头，单独分配镜头寿命份额。按稳定设备标识核对租赁套装。

- 选定流：可换式电影镜头
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_asset`
- 来源：ec-pef-allocation-2021

###### LED 影视灯具（`led_fixture_share`）

按有依据的寿命期使用量分配实际使用的每盏已安装或租用影视灯具的制造负荷。用电在对应工序的供电行记录。

- 选定流：LED 影视灯具
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_asset`
- 来源：ec-pef-allocation-2021

###### 便携式制作计算机（`production_laptop_share`）

同一设备进行策划、素材管理或现场回放时，按一台物理设备分配其份额，并对跨工序使用统一核对一次。

- 选定流：便携式制作计算机
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_asset`
- 来源：ec-pef-allocation-2021

###### 阻燃胶合板（`flame_retardant_plywood`）

实物背景采用此材料时，记录等级、购入质量、修补、返还、再用和去向。可复用布景按记录使用次数分配其制造清单。

- 选定流：阻燃胶合板
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_material`
- 来源：bafta-albert-accelerate-2025

#### 输出

##### 废物流

###### 阻燃胶合板边角废料（`plywood_offcut`）

产生时称量边角料并记录实际处理去向。区分废弃边角料与退回可复用板材。

- 选定流：阻燃胶合板边角废料
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_material`
- 来源：bafta-albert-accelerate-2025

##### 基本流

###### 排入空气的化石源二氧化碳（`generator_fossil_co2`）

使用化石柴油发电机时，采用可追溯的燃料碳含量或经验证排放依据核算其直接化石源 CO₂。匹配供应商清单已含燃烧排放的，不再重复计入。另行筛查其他实际排放物种。

- 选定流：排入空气的化石源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_fuel`
- 来源：bafta-albert-accelerate-2025

### 过程：剪辑、完成处理和核验约定文件（`finish_video`）

#### 输入

##### 产品流

###### 交流电（`finishing_power`）

归属实际导入、代理文件制作、剪辑、调色、声音后期、字幕、审片及导出用电，以及可归属机房配套负荷。专用及共享负荷使用同一活动台账归集。

- 选定流：交流电
- 流属性/单位：能量 / MJ
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_energy`
- 来源：bafta-albert-accelerate-2025

###### 视频剪辑工作站计算机（`editing_workstation`）

按有依据的资产全寿命及记录的剪辑和渲染使用，连接实际工作站制造与维护清单。核对租赁机房和后期供应商清单。

- 选定流：视频剪辑工作站计算机
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_asset`
- 来源：ec-pef-allocation-2021

###### 已授权动态画面素材片段（`stock_video_clip`）

对于外部发行且身份明确的库存片段，能连接经核验的制作负荷时使用。依片段、复用及分配记录归属上游份额。独立的授权录音单列。

- 选定流：已授权动态画面素材片段
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_supplier`
- 来源：ec-pef-allocation-2021

###### 受委托的视听调色服务（`outsourced_grading`）

外包时连接实际调色供应商范围及可归属工作量。已连接其工序清单时，删除该时段重复推计的本地电力、设备和场地。

- 选定流：受委托的视听调色服务
- 流属性/单位：服务时长 / h
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_supplier`
- 来源：woodlands-video-rfp

### 过程：交付及核实验收（`deliver_video`）

#### 输入

##### 产品流

###### 交流电（`delivery_power`）

计量本地核验和约定文件传输或重传的可归属用电，直至实际验收和成功交付均完成。纳入等待较晚端点期间在本地临时存储。

- 选定流：交流电
- 流属性/单位：能量 / MJ
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_energy`
- 来源：bafta-albert-accelerate-2025

###### 托管数字视频存储服务（`hosted_storage`）

外购时记录供应商工作量、范围内副本、区域、留存时长及截至验收和交付均完成的截止日期。仅在其范围及容量归属有证据时连接供应商存储清单。

- 选定流：托管数字视频存储服务
- 流属性/单位：容量时数 / GB·h
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_delivery`
- 来源：woodlands-video-rfp

###### 托管数字视频文件传输服务（`managed_transfer`）

单独记录 delivery_cutoff 范围内的外部传输工作量和重传。连接第二个供应商前核对存储方是否已经包含实际网络使用。

- 选定流：托管数字视频文件传输服务
- 流属性/单位：数据量 / GB
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_delivery`
- 来源：woodlands-video-rfp

#### 输出

##### 产品流

###### 已完成的受委托实拍宣传视频制作服务（`accepted_video_production`）

主片及合同要求的全部版本和字幕文件首次成功移交并经客户正式验收后，记录一项已完成的受委托制作服务。以 cp_accept 核验两个时点，并以较晚者计数。

- 选定流：已完成的受委托实拍宣传视频制作服务
- 流属性/单位：件数 / 件
- 数量规则：1 件
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_accept`
- 来源：ec-pef-allocation-2021

## 7. 分配与共产品处理

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| `direct_before_shared` | 多项客户任务共用剧组、拍摄、素材或场地 | 共享前使用唯一任务或镜头批次直接归集场景、行程、场地及后期工作。依据共同拍摄活动的布置和机位使用时长、用电设备负荷或有记录且实测的计划素材复用等动因分配共享余量。核对时纳入其他独立产出及取消的工作。分配后数量必须守恒。 | bafta-albert-accelerate-2025, ec-pef-allocation-2021 |
| `version_handling` | 主片产生派生版本或向另一项独立委托节目供料 | 与主片同时约定的字幕、语种版本、画幅裁剪和替代剪辑保留在同一验收包。单独委托时记录独立项目版本及未重复的额外工序。一个拍摄或负荷池服务多部可比且已验收主片时，只拆分一次。 | woodlands-video-rfp, ec-pef-allocation-2021 |
| `asset_lifetime` | 复用摄影机、镜头、灯具、计算机、车辆、场所装修或布景 | 使用具体资产清单和使用寿命证据。将实际占用或使用的动因时数或有证据的等效使用次数匹配到本任务，同时将全部其他使用方计入寿命总量。以匹配份额连接各资产的制造、大修与退役处理，将资产制造和本期公用工程分开。 | ec-pef-allocation-2021 |
| `supplier_boundary` | 分包商、客户、场地方或运输方记录发生重叠 | 识别每个场地、行程、设备和工序的提供方。重叠工序采用有证据的供应商清单，或细分其经核实的底层活动；将未覆盖的新增工序单列。以表计覆盖范围及路段标识防止燃料、充电、占用和排放重复计入。 | bafta-albert-accelerate-2025, woodlands-video-rfp, ec-pef-allocation-2021 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_accept` | deliver_video | 已完成服务分母 | 签署委托、媒体清单和验收凭证 | 服务或成果包标识、约定范围及主片、要求的版本与字幕、完整成果包首次成功移交及客户正式验收时间戳、场地、工序及供应商范围、修订和取消状态 | 将有日期的首次成功移交凭证和客户正式验收凭证匹配到同一完整规定成果包。未完成移交和修订关联原服务，独立服务另作标识。 | 件 | 每项服务及修订 | 从任务书获批到完整成果包首次成功移交与客户正式验收中的较晚时点 | 制作相关方和交付商 | 每参考流 | 工单、约定任务书、资产或字幕清单、完整成果包首次成功移交记录及有据的客户正式验收记录 |
| `cp_energy` | film_location | 归属电力 | 读数及表计层级 | 场址、连接与工序、分时时间戳、倍率、kWh、实际设备模式、实测 kW、运行时数、电池来源及充电量 | 可行时计量各工序终端用量。未分表设备记录实测模式功率及实际模式时长。按照上级边界、回路来源标识核对电网供电、现场发电及预先充电的电池。 | kWh、kW、h | 每次拍摄、剪辑及支持时段 | 准备到两项完成事件及全部共用表计时间窗 | 场址回路、办公室、场地、后期机房、交付设备 | 每参考流 | 表计导出、负载状态日志和设施公用工程凭证 |
| `cp_fuel` | film_location | 固定及交通燃料 | 燃料台账与碳含量依据 | 能源载体、购买、发放、退回和消耗量、实际发电机或车辆标识、行程、供应商边界、热值或碳含量及凭证 | 按车辆或发电机核对采购、库存和运行阶段。分别追踪租入资产及燃料记录，对各直接燃烧清单使用燃料及碳数据或直接计量。 | kg、L、km、h | 每次收货、加注和运行时段 | 项目专属出行、布置、拍摄和撤场 | 制作方运营车队及现场电源 | 每参考流 | 收据、发放和退库日志、资产标识及质量凭证 |
| `cp_trip` | film_location | 人员调运及物流 | 通告单、车辆调度及供应商账单 | 路线及路段、方式、出行参与方、距离、乘员、载荷、回程载员、酒店客房间夜及客户提供部分 | 将通告单及交货单与行程或预约记录连接。追踪勘景、设备调运、返程及实际乘员。按路段区分外购服务和制作方运营车辆。 | km、人·km、吨·km、间夜 | 每次行动及入住 | 整个委托周期的人员和设备调运 | 客户、制作方和外购交通住宿 | 每参考流 | 调度、乘员或货运收据和角色台账 |
| `cp_material` | film_location | 临时材料及废弃物 | 采购及库存台账 | 单一材料、等级、期初库存、采购、领用、安装、退回、复用、废弃、采集质量、废物路线 | 由实际称重或经核实材料记录取得质量。核对工序库存及实际处置。布景装饰和耗材分开记录。 | kg、件 | 每次领取、归还和处置 | 准备、拍摄和撤场 | 制作项目及处理方 | 每参考流 | 材料清单、退货及库存台账、废物收据和称量记录 |
| `cp_asset` | film_location | 设备及已建成资源 | 序列号资产清单、工序和寿命日志 | 资产标识、配置、制造清单、每项目时长或次数、寿命动因总量、其他使用方、剩余服务、维护及退役范围 | 将各摄影机、灯具、镜头、计算机或其他资产与匹配组件连接。追踪实际跨工序使用和所有使用方累计或预计寿命期使用。标明未经核实假设并开展敏感性分析。 | 件、h、实际次数、m²·h | 每次部署或更换 | 项目任务及有依据的完整运行寿命 | 自有、租赁及客户提供的资产 | 每参考流 | 资产清单、预订日志、供应商表、再用及退役凭证 |
| `cp_supplier` | finish_video | 外购工序和既有素材 | 供应商范围及组件说明 | 供应商、工作包及日期、源片段版本、归属服务、技术和地域、已纳入资源、重叠、份额 | 将工作包与场景、场次及时间台账核对。取得兼容供应商清单或经核实的实际底层活动。匹配权利作为范围证明，记录项目份额和清单排除项。 | h、件或供应商活动单位 | 每项供应商工作或资产 | 委托工作已分派供应商的完整边界 | 指定的供应商设施、资产和运输 | 每参考流 | 供应商活动凭证、源材许可和范围台账 |
| `cp_delivery` | deliver_video | 临时存储和传输 | 传输、文件及服务商日志 | 原始及派生文件清单、批准版本、保留 TB 或 GB 及副本政策、上传与下载字节及日期、重试、端点时间戳、服务商纳入范围 | 取得历时存储容量及实际网络活动量。核验格式、播放、所需字幕和验收，核对工作量重叠，将持续归档列在已完成服务边界外。 | GB、GB·h、h | 每次文件操作和留存时段 | 生产文件管理直至 delivery_cutoff | 本地采集、存储和信息技术及外部托管和网络 | 每参考流 | 上传及验收记录、服务商工作量与覆盖说明 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_commission` | 所有清单行 | N 为同一清单组中已完成的不同受委托制作服务件数，每项服务的完整规定成果包均已首次成功移交并经客户正式验收。以两个事件中较晚者为计数时点。仅在 N 为正时，各项归属交换总量除以 N 一次。一项合格受委托制作服务的 N 为 1。已完成服务相关的失败活动仍计入各自分子。独立取消的工作若应纳入共用间接负荷池，披露该池和有实物依据的拆分。取消的服务不产生完成产出。 | cp_accept、交换合计及分配日志 | 每参考流数量 | ec-pef-allocation-2021 |
| `partition_electricity` | planning_power, location_power, finishing_power, delivery_power | 按工序归属实测时段。无法直接计量工序电量时，使用实际 kW 乘以运行时数。划分共用余量前从上级表中扣除互不重叠的直接下级负荷，按适当加权的负载时数分配，暖通需求可比时可用受调节面积时数。区分并发负荷，保留未核对的表计余量。将归属的 kWh 乘以 3.6 后应用 normalize_commission。 | cp_energy、cp_fuel、cp_accept、表计图 | 按工序的每参考流 MJ | bafta-albert-accelerate-2025, ec-pef-allocation-2021, nist-si-energy |
| `reconcile_trip` | owned_van_diesel, contracted_car, contracted_diesel_freight, hotel_room_night | 实际客运周转量等于各路段距离乘以可归属乘员后求和；货运周转量等于各路段距离乘以实际发运吨数后求和。用经验证供应商范围或有依据的物理动因归属共用或回程路段。外购运输清单仅包括其声明的能源载体及车辆负荷。应用 normalize_commission 前按行程标识去重。 | cp_trip、cp_fuel、cp_supplier | 每参考流的路线特定运输活动量 | bafta-albert-accelerate-2025, ec-pef-allocation-2021 |
| `asset_fraction` | camera_share, lens_share, led_fixture_share, production_laptop_share, editing_workstation | 每台有独立序列号的资产或有独立记录的同类车队设备群，以有证据的归属使用量除以有依据且使用同种动因单位的全寿命有效使用量。以所得份额乘以代表的物理数量或组件清单。已分配、剩余和未解决份额总和为一，各在零与一之间。使用 normalize_commission 前核对实际更换、退役和资产清单，并评估预测使用量敏感性。 | cp_asset、cp_supplier 及可归属预订时数 | 每参考流资产当量 | ec-pef-allocation-2021 |
| `delivery_activity` | hosted_storage, managed_transfer | 将分配的存储容量按实际留存时段积分。按声明的单位约定汇总实际传输及重试字节量。将范围匹配的供应商清单应用于实际工作量，使用 normalize_commission 前拆分重叠的存储、传输或能耗。 | cp_delivery、cp_accept、服务商记录 | 各独立服务每参考流的 GB·h 或 GB | woodlands-video-rfp, ec-pef-allocation-2021 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_brief` | 参考产品和全部交换 | 将来源活动关联至各项合格完成的制作服务、主片及实际日期范围。对各版本和合同范围一致分类。检查公司、场地、供能区域、首次移交完整性及客户验收。 | 带日期的任务书、验收、剪辑清单及供应商职责图 |
| `dq_stage_balance` | 能源、行程、材料及供应商 | 保留原单位、计量数量及不确定性。核对表计层级、燃料及材料平衡、退回再用、交通重叠、实际与预约使用。区分缺少覆盖和用量为零。 | 日志、燃料收据、调度凭证、处置和供应商边界依据 |
| `dq_asset` | 设备、布景及其他多用途资产 | 记录配置和兼容生命周期清单，论证全寿命分母及各项目份额。重要的估计寿命至少报告一个有依据的敏感性情景。 | 资产规格、维护、处置及实际预约记录 |
| `dq_delivery` | 后期和交付 | 核验约定交付文件清单、实际成功交付及验收。要求托管部分提供工作负载、能耗或清单依据，记录同类供应商或表计的不确定性。 | 参考文件清单、字幕检查、传输及验收日志 |

## 9. 校验规则

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| `scope_guard` | 拟建模服务 | 要求事先委托制作预录制实拍宣传片，含新拍画面与有记录的后期工序。独立剪辑、单纯租赁及独立销售的节目资产应适用各自范围。 | unsd-cpc3-programme-production, woodlands-video-rfp |
| `completion_guard` | 已验收产出 | 要求每个完整规定成果包具备有日期的首次成功移交凭证和客户正式验收凭证。按 delivery_cutoff 在较晚时点计一次。拒绝零或重复计数以及基于片长或文件数的分母。核对撤销订单、重剪、补拍和后段交付支持。 | ec-pef-allocation-2021 |
| `duplication_guard` | 共用工序、出行、供应商及能源核算 | 拒绝重叠的总表与分表、自发电和对应燃料重复计入、同一车辆行程既外购又自营、重复资产份额，以及不平衡的废物或寿命期分配。 | bafta-albert-accelerate-2025, ec-pef-allocation-2021 |
| `inventory_guard` | 声明数据集完整 | 存在未经核实的排除项、缺失供应商边界或重要负荷、无法说明的表计或库存余量、无证据寿命和缺失的实际成分或物种数据时，在相关情况下视为不完整。 | ec-pef-allocation-2021 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一项已完成的受委托实拍宣传视频制作服务的单元过程清单 |
| downstream_use | 将可归属制作清单一次性连接到委托宣传活动或其他下游模型 |
| allowed_use | 比较有记录的技术规格、时间及制作方边界充分相似的委托主片及交付包 |
| excluded_use | 对广播、观看者分发、独立商业化节目原作、独立剪辑或单纯租赁服务建模 |
| required_metadata | 全部参考限定信息、制作和供应商活动、合同职责、研究窗口、首次交付和验收、材料资产边界及能源输入 |
| required_quality_disclosure | 数据缺口、直接及共用归属、路线及场址、无依据数量、资产寿命敏感性、源材复用及后期供应商边界 |
| update_trigger | 实际摄影照明或剪辑技术、剧组拍摄配置、交付包、场所和运输路线、原有授权投入或交付服务商变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-programme-production | official_guidance | 联合国统计司《CPC 3.0 解释性说明》，2025-06-30，PDF 第 522–523 页，96121、96123 及 9613。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 宣传制作，受委托服务与自行制作原作及独立后期的边界 |
| missouri-promotional-production | literature | 密苏里州立大学视频营销办公室 Video Production，Our services 和 Production rates。https://www.missouristate.edu/MarCom/VideoMarketing/default.htm | 实际非直播宣传视频制作及其工序，无清单或数量数据 |
| woodlands-video-rfp | official_guidance | 伍德兰兹镇 RFP C-2026-0451，第 2–4 页，Primary Scope of Work、Content Development 和 Secure File Transfer。https://www.thewoodlandstownship-tx.gov/files/sharedassets/main/v/1/finance/documents/bids/2026/request-for-proposals-rfp-video-production-services-c-2026-0451.pdf | 全流程工作或独立订购工序、成果格式及版本，的招标实例，以及招标文件对供应商说明安全交换、存储和留存做法的要求。 |
| bafta-albert-accelerate-2025 | literature | BAFTA Albert《ACCELERATE 2025》，印刷第 2–3、12–13、22–23、28–29、32–33 及 42–43 页。https://baftaalbert.org/wp-content/uploads/2026/04/ACCELERATE-2025-BAFTA-albert-report.pdf | 拍摄场地、用能、物流等工序的数据类别及区分。行业样本主要为未经审计的自主报告，汇总量不适用于本范围。 |
| ec-pef-allocation-2021 | official_guidance | 欧盟委员会建议 (EU) 2021/2279 附件 I §§3.2.1、4.4.4、4.5，PDF 第 32、59、87 页，更正文本。https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | 功能单位的一般描述、基于场址的资本品相关性及物理分配顺序。完成截止和方程由本规则定义。 |
| nist-si-energy | standard | NIST 国际单位制指南 SP 811，B.9 的 Energy (includes Work)。https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9 | kWh 至 MJ 的精确换算 |
