---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.motion-picture-videotape-and-television-programme-distribution-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 单项影片订映的电子院线发行服务

## 1. 范围与适用性

本 PCR 覆盖影片发行方向放映方授予和履行单项院线订映的服务，针对一个已制作片名及约定版本、同一影院场址、指定地域和放映时段。发行方或其服务商通过网络交付既有加密数字电影包（DCP），并为指定播放设备及有效时段供应密钥传递消息（KDM）。授权生效且放映方确认可用接收匹配的影像包和定时授权后，该服务完成。同一订映涵盖多个获授权的影厅播放设备时，应记录设备而不增加参考产出。影院仍负责公开放映与观众服务。

Park Circus 的公开授权合同条款用交易备忘录明确获授权场所、期限和放映次数等限制，并单列电子交付数字电影包选项。其与 Arts Alliance Media 的服务合同区分母版制作、数字发行与密钥管理，报道了《卡萨布兰卡》在英国数字银幕网络的发行。这项较广合作与历史案例证明相关活动，未披露该片单项订映的载送方式、收讫记录或资源量。Unique X 记录在营的电子 DCP 交付及 KDM 履约和收讫追踪。DCI 规定节目包完整性及有期限的密钥使用。本规则需核实具体适用订映。来源为 `park-terms`、`park-case`、`uniquex-delivery` 和 `dci-spec`。

冻结版 CPC 3.0 的 96140 覆盖发行方与放映方间的发行和授予放映许可，排除由版权人授予复制、发行或并入视听原作的权利（73320）。面向观众的展映和放映属于 96150。本方法亦排除制片、保存或母版制作、胶片或硬盘实物发送、卫星交付、家庭影像或流媒体授权、面向观众的宣传，以及发行履约完成后的申报或结算。联合销售须有据细分。来源为 `unsd-96140`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.motion-picture-videotape-and-television-programme-distribution-services |
| classification_refs | CPC 3.0 96140，较窄。发行方对放映方的数字院线授权及履约。 |
| covered_products | 对一个既有加密影片版本、单一影院场址及声明放映时段的单项订映，交付电子 DCP 及匹配 KDM。 |
| excluded_products | 独立知识产权或片库版权获取；放映及售票；广播或在线流媒体；实物载体或卫星；新制母版；独立宣传。 |
| representative_product | 为单一放映场址订映一部片库长片，具匹配影片版本、放映条款、已核实 DCP 和有效 KDM 时段。 |
| production_route | 核实订映及权限 → 选取既有 DCP 并确认目标播放设备 → 分发节目包及匹配密钥 → 确认收讫、准备可用并修正激活问题。 |
| market_state | 订映方已接收可用数字包和授权范围明确的影院订映许可，且有发行履约记录。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 有效的院线订映服务，按记录范围以电子 DCP 和限定设备与时间的 KDM 履约。 |
| How much | 一项已完成的发行订映，由订单及约定片名、播放版本、影院场址和合同订映时段识别。获授权放映场次及指定设备数另记。 |
| How well | 确认片名、版本和语言、订映地域及时间和播放版本所需全部包资产，核验 KDM 的设备、版本及有效时段匹配。记录放映方认可或等效的接收及在约定时段可用证据。密钥窗口尚未开始时，验证其覆盖范围及接收设备记录。不能据此认定已公开放映。 |
| How long or cycle | 自正式订映接收到有效授权与可用交付获确认中的较晚事件，含履约边界内实际修正和替换，记录截至该边界的发行方存储。后续独立服务须单独定义。 |
| reference_flow_link | `accepted_film_booking` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已履约的电子院线影片发行订映服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 发行方及放映方场址; 片名及播放版本编号; 地域及含时区时段; 授权场次和设备; DCP 和密钥收讫及可用证据; 供应者和传输及存储边界; 重试及结案; 用电和资产覆盖。 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `booking_quantity` | 已完成发行 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 每个匹配且已验收订映计一次。副本、密钥续发、重传或合同内设备变化仅计活动。增加场址或独立时段须能核实独立订映权利及活动范围，才另计。 |
| `transport_and_storage` | 数据量和容量时间 | 数据量及容量时长 | GB; GB·h | 实际字节除以 1,000,000,000 得十进制 GB。对各路径只在一个声明边界计实际传输及重试。共用组播或缓存路径只将实际共用流量计一次，末端分路独立观测；分配字节量不超过该实测总量。存储用实际占用 GB 乘时长，识别实际副本及截止。 |
| `key_time_and_energy` | 激活及计量设施 | 时间及能量 | h; kWh | 记录许可及 KDM 时区与时间戳，验证设备和版本匹配。使用真实任务或场址计量 kWh，或匹配 W × h 除以 1,000 的积分。只有实测相关性才用订映时长或 GB 做物理归属。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 发行方有片名订映权利及相关版本的既有加密 DCP。 |
| starting_condition_role | 确定投入的权利及托管；原片制作、包母版制作及上游版权取得属于增量作业之外。 |
| product_classification_scope | 对一项既有院线订映提供经授权的发行方至放映方数字传输和定时获取。 |
| recursive_input_rule | 文件缺损、延迟或重传、重新发密钥及接收设备变化应关联原订单；新合同订映单独标识。 |
| upstream_dataset_requirement | 按相符地点、时间、单位和废物去向，连接实用电力、托管交付或存储提供商及适用端点和设备阶段。 |
| disclosure | 说明交接端点及适用预检、权利与设备范围、排除的制作、安全网络与留存范围、共用负荷及失败。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `booking_and_authority` | 发行办公和节目包 | 纳入核实发行权限与可订映、出具订映指示以及验证既有版本和目标设备元数据。不适用订映剔除或分离。既有影片、版权获取、源母版制作和宣传在增量作业外。 | `unsd-96140`; `park-terms`; `park-case` |
| `handoff_and_screening` | 内容及密钥交付 | 纳入采用既有包、暂存、服务商网络传输、实际 KDM 请求和更正、接收与资产完整性及授权范围核查和发行交接所需技术验证。公开映出、影院放映排程、观众席和下游存储及播放属影院经营。用权利和节目包交接记录证实发行服务。 | `park-terms`; `uniquex-delivery`; `dci-spec`; `unsd-96140` |
| `site_provider_cut` | 设备和服务边界 | 纳入实际归属的办公室、受控交付及密钥服务和支撑设备生命周期。适配的捆绑服务已覆盖电力、存储及网络时，对重复项分离或以其取代。追踪活动证据范围及估计和实际电子废物处置。 | `park-case`; `itu-ict` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `book` | 放映订映及节目包指定 | required | 发送前确认授权、版本和场址及时间段。 | 权利及素材托管 | 每参考流 |
| `dispatch` | 电子节目包及定时密钥交付 | required | 分别追踪节目包及密钥并核实接收可用。 | 发行产出 | 每参考流 |
| `support` | 数字设施及设备处置 | required | 纳入实际本地和外购阶段并按边界核查。 | 支撑系统 | 每参考流 |

订映、节目包及密钥标识作为运营数据追踪。实物供给、提供商服务及电子废物按身份分列；另有实质交换时单独记录。

### 过程：放映订映及节目包指定（`book`）

#### 输入

##### 产品流

###### 发行方托管的既有加密数字电影包（`existing_encrypted_dcp`）

记录指定的既有节目的片名、版本及必需资产；原片与母版制作不作为新增投入。

- 选定流：发行方托管的既有加密数字电影包
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_booking_book`
- 来源：`park-case`; `dci-spec`

###### 订映办理及节目包验证用电（`booking_electricity`）

计量订映、元数据核验及发送准备的工作站和相关设备活动，匹配同期用途及期间。

- 选定流：订映办理及节目包验证用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power_book`
- 来源：`park-terms`; `itu-ict`

#### 输出

### 过程：电子节目包及定时密钥交付（`dispatch`）

#### 输入

##### 产品流

###### 外购固定网络数字电影包交付（`electronic_package_delivery`）

按具名供应范围的真实电子传输及重试计量。共用流量、缓存和接收端分路均只计一次。综合订购时披露所含部分并排重。

- 选定流：外购固定网络数字电影包交付
- 流属性/单位：数据量 / GB
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_data_dispatch`
- 来源：`park-terms`; `uniquex-delivery`; `itu-ict`

###### 外购定时影院密钥履约服务（`managed_timed_key_delivery`）

仅对独立购买的 KDM 分发按实际面向设备的任务计，含重复或重新签发，并匹配供应边界。自营采用实际场址活动，或只在兼容的综合交付清单中计一次。

- 选定流：外购定时影院密钥履约服务
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_booking_dispatch`
- 来源：`park-case`; `uniquex-delivery`; `dci-spec`

###### 本地发送及发行交接验证用电（`dispatch_electricity`）

实测实际发送准备、发行方密钥操作、完整性或可用校核和处置作业。剔除外购服务已含电力或装备及影院面向观众的放映负荷。

- 选定流：本地发送及发行交接验证用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power_dispatch`
- 来源：`uniquex-delivery`; `dci-spec`; `itu-ict`

#### 输出

##### 产品流

###### 已履约的电子院线影片发行订映服务（`accepted_film_booking`）

一项已生效订映的匹配 DCP 和 KDM 可用并获独立验收时，计一件。密钥交付次数、文件数、放映场次、售出票数和购票人数均不得作为已完成发行订映服务的件数。

- 选定流：已履约的电子院线影片发行订映服务
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：`fixed_value`
- 适用范围：`generic`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_booking_dispatch`
- 来源：`unsd-96140`; `park-terms`; `dci-spec`

### 过程：数字设施及设备处置（`support`）

#### 输入

##### 产品流

###### 外购临时待发 DCP 文件存储（`contracted_dcp_storage`）

单独采购时按授权工作副本实占文件量和存续时间计。分开已含的传输和接收活动，不计门槛后的归档或播放。

- 选定流：外购临时待发 DCP 文件存储
- 流属性/单位：容量时长 / GB·h
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_data_support`
- 来源：`park-case`; `uniquex-delivery`; `itu-ict`

###### 独立计量的发行办公室照明用电（`site_support_electricity`）

仅用独立实测负荷及有因果依据的面积时长等驱动。实际重要的制冷或存储电路单列，同时与运营表计排重。

- 选定流：独立计量的发行办公室照明用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power_support`
- 来源：`itu-ict`

###### 已安装发行订映工作站份额（`booking_workstation_share`）

采用真实不同设备配置及整寿命归属活动。投入配置已含芯片、硬盘及连接设备不得重复列入。

- 选定流：已安装发行订映工作站份额
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict`

###### 已安装独立发行文件存储设备份额（`dispatch_storage_device_share`）

只计已安装的独立本地实物存储设备及有据的适当寿命驱动，如实际容量时长。剔除供应方或工作站已含的重复。

- 选定流：已安装独立发行文件存储设备份额
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict`

#### 输出

##### 废物流

###### 送电子设备处理的退役发行工作站（`retired_distribution_workstation`）

实际退役单独对接时称量或核实净设备质量、接收路线和实际处理。上游清单未覆盖时仅纳入相应寿命份额。

- 选定流：送电子设备处理的退役发行工作站
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `shared_infrastructure` | 共用发送、影片副本及办公室 | 先归属可分表活动。多个场址或订映共用待发副本或网络段时，仅计实际物理负担一次，以有因果关系的容量时长、实际增量传输或实测工况在全部用户间分配，末端接收支路分开。按期间和所有用户核对本地电力、设备及共用基载。费用、权利价格、片长或观众量不能替代物理证据。 | `uniquex-delivery`; `itu-ict` |
| `attempts_and_lifecycle` | 失败、在制及资本品 | 纳入适用路线的重试、密钥替换、未成功或取消尝试。以订映台账核对在制，累计负担结案时只计一次；分母仅含验收履约。按实际安装资产的归属物理活动占全部用途整寿命活动比例计量，包括历史、当期和有据剩余用途。匹配上游、维修及退役边界，退役时寿命份额合计为一。不存在另售副本或运输避免抵扣。 | `park-terms`; `itu-ict` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_booking_book` | book | existing_encrypted_dcp | 订映及节目包指定记录 | 订单编号、已批准交易备忘录、片名版本及 CPL、授权地域及场址、设备编号、许可窗口及时区、节目包及 PKL 编号 | 用签署订单及授权窗口核查指定和预检元数据。按同一订单编号保留节目版本及拟接收凭据供交付使用。订妥服务不计为已验收。 | item; 含时区时间 | 每个订单、指定及授权修订 | 正式订单至移交发送 | 发行方订映系统及约定场址 | 每参考流 | 合同授权和版本关联预检记录 |
| `cp_booking_dispatch` | dispatch | managed_timed_key_delivery; accepted_film_booking | 节目包、密钥发放及可用台账 | 订单编号、指定节目包及获授权设备和窗口、接收节目包校验及 PKL 结果、密钥发放或更换时间及实际兼容性、可用确认、更换及失败、验收或取消 | 按批准订映记录比对实际发送、密钥接收方、日期及时区。根据实收节目包、合格放映设备及有效密钥窗口核实可用状态。重试和更换负荷归入同一订单，唯一验收只计一次。数据证据不含密钥秘密。 | item; 含时区时间 | 每次发送、密钥变动、收讫及结案 | 放行至核实可用、验收或取消 | 发送方及实际权威收讫界面 | 每参考流 | 发放核验日志、可用确认和结案 |
| `cp_data_dispatch` | dispatch | electronic_package_delivery | 发送链路传输台账 | 订单及传输编号、路径和边界、方向、实传字节、时间及失败或重发片段、供应方及已计传输范围 | 对每次物理传输使用单一权威界面计量字节，包括真实重发片段。核对发送方、承运方及接收方编号，对供应方或缓存记录去重。将留存副本关联至保障存储记录，不把传输字节视为容量时。 | GB | 每次实传及重试 | 声明履约窗口 | 发送方、实际签约承运方及接收界面 | 每参考流 | 相符端点及供应证据、不重叠的路径边界 |
| `cp_data_support` | support | contracted_dcp_storage | 待发存储容量及供应台账 | 订单及副本编号、缓存版本、地点、实际占用 GB 与起讫、存储层级及供应方捆绑存储或传输边界 | 按实际各待发副本的实证占用容量和时长积分。依据发送记录核对缓存编号，扣除匹配供应范围内已纳入的存储或电力。区分本地和供应方，用实际容量时计量。 | GB·h | 每次有记录的占用时段及副本变更 | 仅边界内的履约及准备占用 | 实际待发主机或签约存储设施 | 每参考流 | 副本清单及供应方时段、地点和范围证据 |
| `cp_power_book` | book | booking_electricity | 订映工作站计量记录 | 订单编号、场址、设备或支路及总表编号、时段、实测 kWh 或 W 和小时、订映与待机状态及同期其他负荷 | 按实际时段归属实测订映与节目包选择电量及可归属待机。以源表和时段与发送、场站保障及其他用途核对共用总量，每项计量负荷只计一次。 | kWh; W; h | 每个实测订映或待机时段 | 订映及节目包指定 | 实际订映工作站或支路 | 每参考流 | 相配订单台账和同步校准电量记录 |
| `cp_power_dispatch` | dispatch | dispatch_electricity | 发送和核验计量记录 | 订单和发送编号、设备或支路及总表编号、时段、准备、发送、密钥核验、重试和待机用电 kWh 或实测功率及时长、承运方边界 | 仅归属实际本地发送及核验负荷。按公共总表和时段将发送及其他分配量核对至总量。排除供应方交换已计承运用电，不根据实传字节或放映时长推导用电。 | kWh; W; h | 每个实测发送、重试或待机时段 | 实际发送至核实履约 | 运营方控制的发送及核验设备 | 每参考流 | 相符事件和表计日志、校准及供应边界 |
| `cp_power_support` | support | site_support_electricity | 边界内共用设施计量和分配台账 | 总表及分表编号和读数、同期时段、实际共用动因、供应方已纳入服务、可追溯订映或发送负荷、待机、其他使用方及残差 | 在相同时段将总表核对至互不重叠的订映、发送、可归属共用设施、其他或未解释份额。只分配相符实测辅助用电，说明所用动因及排除的供应方范围。已计总量不再加分表。 | kWh; W; h | 每个匹配的共用负荷时段 | 相同报告窗口及履约组 | 经核实边界内本地共用设施 | 每参考流 | 核对后的表计图、校准及分配依据 |
| `cp_assets` | support | 设备与处理 | 资产登记及接收凭证 | 安装资产和版本、历史和当期与剩余活动、边界和相依项、更换、净重与接收路线 | 匹配供应资产清单和实际安装配置。确认因果活动或占用、完整范围及累计份额，核实实际电子废物处理或相符生命周期数据。 | item; h; GB·h; kg | 安装、使用、维修及退役 | 整个寿命及无重叠报告组 | 经营方本地及单独建模的实物 | 每参考流 | 配置、供方范围、寿命及接收证据。 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_fulfilment` | 实测前景 | 将同一已结案合格组内直接归属或按实物动因分配的活动总量，除以该组经确认验收且去重后的订映服务件数。分母必须为正。同一订单的副本重发及密钥作业均归入该单负荷，期初在制负荷在结案时仅结转一次。 | cp_booking_book; cp_booking_dispatch; 配对活动台账 | 每参考流交换量 | `park-terms`; `itu-ict` |
| `bytes_time_and_power` | 传输、待发存储和本地表计 | 字节换算十进制 GB，按实际存储 GB 乘小时形成各占用 GB·h，只合计不同路径负荷。实测 W 乘匹配小时积分除以 1,000，或直接累计不重叠表计 kWh。相符分配各共用边界并扣除捆绑重复。 | cp_data_dispatch; cp_data_support; cp_power_book; cp_power_dispatch; cp_power_support | 各流的 GB、GB·h 及 kWh | `uniquex-delivery`; `itu-ict` |
| `lifetime_attribution` | 设备及电子废物 | 将相符资产寿命清单或记录退役量乘归属工序或期间驱动量占其整寿命驱动量比例，再按订映量归一。累计份额闭合且不重计单独列示阶段。 | cp_assets; cp_power_book; cp_power_dispatch; cp_power_support; cp_data_dispatch; cp_data_support | 每参考流设备份额或处置量 | `itu-ict` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `usable_and_authorized` | 交付服务 | 核实真实有效及匹配的放映权限、接收方接受及包、设备和期限相符的证据。密钥缺失或路径缺陷为未履约。 | 交易备忘录、版本及清单验证、匹配授权和验收。 |
| `complete_operational_scope` | 活动及寿命归属 | 核对真实设备、网络、存储、工作人员所在工作站及辅助能量计量、取消及整寿命使用，损失和重试仅计一次。 | 表计用途日志、实际网络及留存范围、资产寿命和退役凭证。 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_service_gate` | 适用性及唯一性 | 拒绝非院线或实体路线、仅取得原作版权、片名或设备及时段不相符、许可未生效、只有上传而未证明可用接收及确认，以密钥、观众或场次增计产出。 | `unsd-96140`; `park-terms`; `dci-spec` |
| `validate_resource_balance` | 数量及比较 | 要求验收订映分母有限且正、地域和计量相符、共用总量闭合、路径有据、归属失败及设备份额。只比较相符地域、场址和窗口及等效交付。无法核实的服务商覆盖是证据缺口。 | `uniquex-delivery`; `itu-ict` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 建模既有院线影片一项经授权的电子发行订映。 |
| allowed_use | 对单一地点和合同窗口发行方向放映方验证的 DCP 及 KDM 履约。 |
| excluded_use | 原作权利资产、观众放映、实体载体、流媒体平台及每场或每 GB 通用排放因子。 |
| required_metadata | 权利及影片包范围、设备窗口、可比较交付及可用记录、实测资源及外购 ICT 和资产边界。 |
| required_quality_disclosure | 重试、存储、电力、共用路径及设备寿命的覆盖和估计。 |
| update_trigger | 权利、电子载送或加密激活路线、交付范围、比较基准或场址供方数据变动。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-96140 | official_guidance | UN Statistics Division, Central Product Classification 3.0 Explanatory Notes, 30 June 2025, PDF pp. 524–525, 96140 and 96150. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 发行人与放映方间交易及放映许可、对原作版权许可（73320）的明文排除及另列的影院放映（96150）。 |
| park-terms | dataset | Park Circus, Outbound Licence Terms, Deal Memo, §1 Rights and §4 Materials: Digital File Delivery, accessed 10 December 2026. https://parkcircus.com/terms_and_conditions | 商业订映条款及电子 DCP 履约选择。记载权利及实物选择，不能确定某一历史数字交付或用量。 |
| park-case | dataset | Park Circus, Digital Cinema deal with Arts Alliance, page dated 12 June 2012, accessed 10 December 2026. https://parkcircus.com/latest/P1314-Digital%20Cinema%20deal%20with%20Arts%20Alliance | 已签合作区分母版制作、发行和密钥管理，记载《卡萨布兰卡》在英国影院网络发行。未披露单一场址、载送方式、收讫及活动量。 |
| uniquex-delivery | handbook | Unique X, MovieTransit Content Services, electronic delivery, delivery monitoring and KDM fulfilment, accessed 10 December 2026. https://uniquex.com/solutions/movie-transit/ | 在营供应路线含发行和放映端点、传输追踪、DCP 和 KDM 服务及实物备用。没有采用资源或服务时长默认值。 |
| dci-spec | standard | Digital Cinema Initiatives, Digital Cinema System Specification v1.4.2, §§5.5.2–5.5.3 and 9.3.2 and 9.4.3.5. https://dcss.dcimovies.com/0c0cff34d231b516cb89ae3fad352d5cf37a9515/dcss.pdf | DCP 和打包清单完整、设备及时段限制密钥及播放版本。核实实际使用版本，仅用于技术机理。 |
| itu-ict | standard | ITU-T Recommendation L.1410, November 2024, §§7.1.5, 7.2.3.5 and 7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 真实 ICT 及关联设备活动、地域及供应范围、因果分配和寿命。无通用数值。 |
