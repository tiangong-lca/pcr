---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.on-line-books
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 在线图书

## 1. 范围与适用性

本PCR覆盖`unsd-cpc30-books`完整在线图书类别，包括学校教科书、一般参考书、地图集及其他地图或海图类图书、词典和百科全书。地图/海图在图书或出版物语境纳入；不能把所有独立在线地图、图形、数据库或搜索结果都归为图书。报纸期刊、独立目录/数据库、独立音视频/软件及纸质印刷图书另属产品。持续更新的词典或百科全书不会仅因采用数据库技术被排除，应核实实际出版编辑产品及版本/时间范围。混合产品须有明确组件边界。

覆盖实际浏览器阅读、网络参考内容查阅、封装或多资源下载、固定/可重排版式、PDF/EPUB/HTML或其他真实格式、付费/免费/开放访问、个人/机构/图书馆许可、租借/订阅和单次购买交付。EPUB仅为条件性技术证据，不是所有图书的定义。完整作品、卷/版本、明确许可部分与不完整预览的内容范围不同。同一内容的替代格式/呈现或多个HTTP请求不会产生额外作品。包含实际出版物所需的插图、地图、字体、脚本、无障碍资源及内嵌/远程媒体；无关外链在内容包外并披露。

供给/权益、成功交付与实际阅读是不同功能。不得为单次下载虚构年度权益，不得由回执推断阅读、默认整本读完，或认为缓存/离线副本无负担。保留失败、重试、预览、预取、缓存填充/刷新/淘汰、闲置/待机和故障停机。生命周期包括内容原创与更新、出版转换/软件、源站/存储/CDN、实际接入/传输网络及用户设备/使用，并对供应商覆盖只核算一次。已有、复用、公版或免版税内容不自动无负担。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.on-line-books |
| classification_refs | CPC3.0 84311 On-line books；类别语境不构成已接受映射 |
| covered_products | 在线图书，包括教科书、参考书、地图集及地图/海图类图书、词典与百科全书；实际访问和下载方式 |
| excluded_products | 图书之外的独立在线地图/图形；报纸期刊；无关数据库/目录/搜索结果；独立音视频/软件；纸质图书供给 |
| representative_product | 一个有明确作品/版本/内容范围、质量、权益或交付端点和使用情景的供给profile单位 |
| production_route | 创作/更新及数字出版，经源站/存储/缓存/CDN/网络到实际用户呈现/离线使用；自有资源或不重叠完整供应商 |
| market_state | 有可追踪许可或开放条件、内容/版本范围的在线出版物；不是文件扩展名、价格或推断阅读结果 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 按且仅按一个声明功能profile供给明确在线图书出版服务 |
| How much | 一个profile单位：真实期限访问权益、指定内容完整交付，或声明期限开放出版物可用服务；不得相加或相互替代 |
| How well | 明确书名/作品/卷/版本或版本化参考内容、许可部分/完整程度、语言/版式/无障碍、可用资源、许可用户/并发、端点与质量；不同profile/质量分开数据集 |
| How long or cycle | 访问为实际约定期限T；交付为实际成功事件及对应资源观测范围；开放可用为实际声明T。T不自动为一年。适用时保留年度服务/使用报告。 |
| reference_flow_link | book_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 明确供给profile的在线图书服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | profile ID；完整作品/卷/版本或明确许可部分；版本/更新区间与资源清单；格式/呈现；语言/版式/无障碍及功能质量；实际权益/期限T或交付验收端点；用户/机构/图书馆并发与受众；观测日期/时区；年度服务/使用与零使用报告；成功/部分/失败/重试/缓存/预取事件；数据层/字节范围；实际用户/离线情景；内容制作与软件边界；供应商/原生单位/生命周期重叠；资产日期/寿命/质量与寿命终结模式；分配及不确定性 |

Count为配置服务包计数，不是页、字节、读者或阅读证明。唯一固定产出book_service保持1 Item(s)。计算前必须选择下述唯一规范profile；同为Item(s)不能使不同profile可比。单次销售可以采用交付profile而没有订阅。年度访问/开放供给时T才为真实声明年度时长；否则保留真实T，不虚构年度权益。ITU-T L.1410第7.2.2.3–7.2.2.4支持适用时年度服务使用及额外具体单位，不规定必须使用一本或一次下载单位。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| configured_reference | book_service及所有清单 | 物品数量 | Item(s) | 每份数据集仅选择一个profile/质量/内容范围；固定参考产出1 Item(s)。其余交换均按匹配且明确U分母的每参考流表示。 |
| observation_windows | 所有profile/资源 | 时间 | h | 各实际观测窗口W=[start,end)记录时间戳/时区及正时长H。采用互不重叠年度/资源片；交付队列保留完整声明多窗口范围。历史初始制作资源先按原项目窗口盘查再按内容寿命归属，不虚构当年制作事件。 |
| content_identity | 供给及交付台账 | 出版物标识 | version; resource ID | 记录完整作品/卷/版本或许可部分及版本化必需资源。替代格式、分段请求、重试与重复观测不增加作品数。预览不得默认为完整作品产出。 |
| traffic_units | 实际传输 | 数据量 | octet; GB | 固定协议层、报头/压缩、发送/接收交接与方向。GB=10^9个八位字节；GiB=2^30字节。一次传输两端观测不相加；内容字节与线路/控制/尝试流量分开。 |
| electrical_units | 计量电力 | 能量 | MJ | MJ=3.6*kWh。以电表和供应商电力/损耗边界为准，不重复UPS/冷却或已含电网损耗。 |
| electricity_identity | platform_power, creation_power, user_power, support_power | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 能量单位组`93a60a57-a3c8-11da-a746-0800200c9a66`；仅限实际低于1kV且地点/年份/组合/交付损耗边界兼容的终端消费电力。其他电压须另行核实流。 |
| asset_units | 设备/资本/寿命终结 | 物品数量；质量 | Item(s); kg | 观测实际投入/持有日期，包含闲置/关机/维修。实测kg/Item(s)将件数转为废物质量；kg库存保持相同质量基准。模型生命周期寿命终结与实际年度废物是不同模型/台账。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 内容/作品/版本/权益或交付profile及实际观测/使用情景，从内容原创/更新到用户访问/呈现及保留/离线使用 |
| starting_condition_role | 功能起点，不是继承内容/设备或外部供应商的零负担门槛 |
| product_classification_scope | 完整在线图书类别；地图/海图限图书/出版物语境；不限定格式或自动包含无关内容 |
| recursive_input_rule | 按准确交接点关联外购图书/内容/托管/CDN/网络阶段；兼容完整供应商已含阶段处停止展开，不重复计入 |
| upstream_dataset_requirement | 实际内容/软件制作、设备/材料/能源、供应商接入/存储/交付及处理清单，并有原生单位/质量/生命周期覆盖；未覆盖阶段保留缺口 |
| disclosure | 功能profile/U、内容/格式/远程资源、权益/端点、实际使用及年度情景、内容/ICT/用户生命周期、供应商矩阵、分配、遗漏和不确定性 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| boundary_content | 按适用情况包含可归属原创写作/编辑、参考或制图研究/图形、翻译/数字化/排版/无障碍、软件/DRM制作及实际更新。已有公版/许可内容不因购价为零而无负担。采用供应商完整内容制作或不重叠自有投入；与纸质/其他语言/格式/渠道共享创作按完整范围仅分配一次。未知历史创作保留缺口/敏感性，不虚构工时。 | itu-l1410-2024; unsd-cpc30-books |
| boundary_ict | 包含源站/副本/备份/归档保留、存储、CDN/缓存、认证/支付/许可、接入/传输网络、所需用户设备/呈现/离线存储/阅读、电力/冷却/备电、制造/交付/安装/维修和寿命终结。额外实际设备/材料/燃料/化学品/排放须增原子卡，不默认架构。用户纸质打印为明确单列实际情景，含纸/墨/打印机阶段，不默认阅读模式。 | itu-l1410-2024 |
| boundary_resource | 内容范围按实际必需资源/版本清单确定。EPUB包含必需容器及远程出版资源；无关外链页面不自动纳入。其他格式采用实际等价完整性准则，不强制EPUB结构。 | w3c-epub33 |
| boundary_supply | 保留预留/可用、失败/部分/损坏请求、重试、推测预取及刷新/淘汰、缓存运行、零使用和停机。缓存命中仅在实证时减少特定源站工作，不去掉缓存/服务器/网络/用户生命周期。HTTP200/206/304或传输回执本身不能证明完整出版物交付或人阅读。 | rfc9111-cache; itu-l1410-2024 |
| boundary_supplier | 完整原生供应商阶段与资源展开二选一。仅在物理不重叠且完整时拆预留计算/存储/网络基线与可变工作；无流量不去掉基线。标明供应商已含CDN/源站/网络/用户/内容/寿命终结。未含阶段，包括实际卫星空间/发射/地面或移动接入，须补充或披露缺口而非零。 | itu-l1410-2024 |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| content | 内容原创与出版制作 | required | 实际内容/更新/软件阶段；自有资源或不重叠供应商 | 初始内容、年度更新及转换 | 每参考流 |
| platform | 源站、存储与内容交付 | required | 实际源站/缓存/云/网络供给，排除供应商已含阶段 | 运行及固定配置服务产出 | 1 Item(s) |
| assets | ICT资本与寿命终结阶段 | required | 各过程实际自有/租赁队列及未覆盖货运/安装/寿命终结阶段 | 实际日期寿命当量或明确实际寿命终结 | 每参考流 |
| user | 用户接入与呈现 | required | 实际阅读系统/接入设备及观测或情景使用，排除供应包 | 设备/日历归属及在线/离线电力 | 每参考流 |
| support | 出版服务支持 | required | 可归属开通/计费/技术支持/办公与维修 | 实际工作/出行/计算 | 每参考流 |

### 过程：内容原创与出版制作 (`content`)

#### 输入

##### 产品流

###### 内容制作低压电力 (`creation_power`)

实际不重叠电表/情景状态；仅兼容低于1kV终端电力。保留活动/闲置/待机与失败，不重复供应商电力或已含配电损耗。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` (能量 `93a60a57-a3c8-11da-a746-0800200c9a66`) / MJ
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_creation_power)
  - 上限：max(H_creation_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 creation_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 在线图书原创与编辑制作服务 (`initial_content`)

配置完整内容制作任务，仅含实际覆盖的写作/研究/编辑/插图/制图。分阶段外购和自有资源替代其已含工作，不相加。初始版本队列按content_attribution生命周期归属。

- 选定流：在线图书原创与编辑制作服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`

###### 在线图书编辑更新制作服务 (`update_content`)

观测范围内实际版本更新任务；与初始版本及其他外购阶段互斥。持续词典/百科修订保留时间戳/资源。

- 选定流：在线图书编辑更新制作服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`

###### 图书制图图形制作服务 (`cartographic_content`)

仅实际图书/地图集制图且不在完整内容任务内；记录原始地理数据采集/许可和图形生命周期覆盖，不默认每地图计数。

- 选定流：图书制图图形制作服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`

###### 数字图书转换及无障碍制作服务 (`publication_conversion`)

实际配置格式/无障碍转换、OCR/数字化/排版或修复任务，明确范围。多格式仅分配一次共享底层制作。

- 选定流：数字图书转换及无障碍制作服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`

###### 在线图书阅读系统软件开发服务 (`software_creation`)

可归属应用/DRM/无障碍软件开发任务，区别于运行计算和平台已含通用软件。保留实际版本/复用/寿命及终端执行边界。

- 选定流：在线图书阅读系统软件开发服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`


### 过程：源站、存储与内容交付 (`platform`)

#### 输入

##### 产品流

###### 平台低压电力 (`platform_power`)

实际不重叠电表/情景状态；仅兼容低于1kV终端电力。保留活动/闲置/待机与失败，不重复供应商电力或已含配电损耗。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` (能量 `93a60a57-a3c8-11da-a746-0800200c9a66`) / MJ
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_platform_power)
  - 上限：max(H_platform_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 platform_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 配置虚拟机托管服务 (`cloud_compute`)

实际VM小时及vCPU/内存/地区/SLA、基线和生命周期范围，仅含声明完整云阶段。

- 选定流：配置虚拟机托管服务
- 流属性/单位：时间 / h
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

###### 对象存储预留1GB小时服务包 (`object_storage`)

一包为1十进制GB小时；实际预留字节乘小时积分/10^9。记录副本、备份和检索，不重复已含副本或云计算。

- 选定流：对象存储预留1GB小时服务包
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_object_storage)
  - 上限：max(H_object_storage)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 object_storage
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### CDN边缘内容交付1GB服务包 (`cdn_delivery`)

一包为供应商边缘出口明确层的1GB；实际传输按原生边界包含部分/重试/预取，不是完整图书数。

- 选定流：CDN边缘内容交付1GB服务包
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cdn_delivery)
  - 上限：max(H_cdn_delivery)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 cdn_delivery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 配置CDN边缘可用服务 (`cdn_reservation`)

实际预留边缘配置小时，含零交付；仅采用不重叠基线或完整供应包，不能两者重复。

- 选定流：配置CDN边缘可用服务
- 流属性/单位：时间 / h
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cdn_reservation)
  - 上限：max(H_cdn_reservation)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 cdn_reservation
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 互联网数据传输1GB服务包 (`network_transfer`)

实际网络交接/层及完整路由；按实测传输1GB包计数，不是图书。排除CDN/托管已含网络段，并含实际固定/移动/卫星路由阶段。

- 选定流：互联网数据传输1GB服务包
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_network_transfer)
  - 上限：max(H_network_transfer)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 network_transfer
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 配置互联网接入可用服务 (`network_availability`)

实际接入/预留容量小时及质量；按物理基础分配零使用基线，不仅按流量；避免完整订购网络重复。

- 选定流：配置互联网接入可用服务
- 流属性/单位：时间 / h
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

###### 配置数字图书许可与认证服务 (`licence_runtime`)

实际预留许可/认证平台小时及用户/并发范围、已含阶段；运行区别于内容权益价格和初始软件制作。

- 选定流：配置数字图书许可与认证服务
- 流属性/单位：时间 / h
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

###### 备用柴油（`backup_diesel`）

计算规则：`normalize_service`。纳入实际测试及中断运行，燃料供应排除另列现场燃烧。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fuel`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_backup_diesel)
  - 上限：max(H_backup_diesel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 backup_diesel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却补水（`cooling_water`）

计算规则：`water_balance`; `normalize_service`。仅实际水冷系统适用，核对存量、液流及纯水释放。

- 选定流：自来水
- 流属性/单位：体积 / m3
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_water)
  - 上限：max(H_cooling_water)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 独立购入R410A补充（`r410a_input`）

计算规则：`normalize_service`。仅独立购入散装R410A。设备清单内工厂预充不作为第二次散装输入，但所含质量是库存边界外部带入。其他实际制冷剂另列具体流。

- 选定流：R410A制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`

#### 输出

##### 产品流

###### 回收R410A散装产品外运（`recovered_r410a`）

计算规则：`normalize_service`。仅独立回收散装气体被接收为可再用产品时适用。内部存储转移及离开设备内残余充注不构成第二次气体外运，不自动抵扣避免生产。

- 选定流：回收R410A制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_recovered_r410a)
  - 上限：max(H_recovered_r410a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 recovered_r410a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 明确供给profile的在线图书服务 (`book_service`)

仅一个明确选择profile/内容/质量的固定产出。访问/开放期限或成功交付U不是额外联产品。

- 选定流：明确供给profile的在线图书服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 采集协议：`cp_function`
- 来源：`itu-l1410-2024`

##### 废物流

###### 回收R410A散装废物外运（`waste_r410a`）

计算规则：`normalize_service`。实际独立外运再生/销毁废物；带充设备退出是独立内含质量移动，除非退出前已回收气体。后续处理释放不是现场泄漏。

- 选定流：废R410A制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_r410a)
  - 上限：max(H_waste_r410a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_r410a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却排污水（`cooling_blowdown`）

计算规则：`water_balance`; `normalize_service`。送处理废水，与蒸发及液态漂水分开，不是直接基本排放。

- 选定流：冷却塔排污废水
- 流属性/单位：体积 / m3
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_blowdown)
  - 上限：max(H_cooling_blowdown)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_blowdown
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 冷却蒸发（`water_vapour`）

计算规则：`water_balance`; `normalize_service`。纯水质量，密度/组成/存量及其他全部水输出须有依据。未知损失不自动视为蒸发，漂水重要化学品另列物种。

- 选定流：水蒸气，排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_vapour)
  - 上限：max(H_water_vapour)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_vapour
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却液滴漂水（`water_drift`）

计算规则：`water_balance`; `normalize_service`。纯水质量，密度/组成/存量及其他全部水输出须有依据。未知损失不自动视为蒸发，漂水重要化学品另列物种。

- 选定流：水滴，排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_drift)
  - 上限：max(H_water_drift)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_drift
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 机组二氧化碳（`diesel_co2`）

计算规则：`combustion_species`; `normalize_service`。采用实际发动机/负载/治理措施特定实测或有依据物种因子及原始燃料消耗，不重复上游电力发电排放。

- 选定流：化石二氧化碳，排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fuel`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel_co2)
  - 上限：max(H_diesel_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 机组氮氧化物（`diesel_nox`）

计算规则：`combustion_species`; `normalize_service`。采用实际发动机/负载/治理措施特定实测或有依据物种因子及原始燃料消耗，不重复上游电力发电排放。

- 选定流：氮氧化物，以二氧化氮计，排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fuel`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel_nox)
  - 上限：max(H_diesel_nox)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_nox
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 机组细颗粒物（`diesel_pm25`）

计算规则：`combustion_species`; `normalize_service`。采用实际发动机/负载/治理措施特定实测或有依据物种因子及原始燃料消耗，不重复上游电力发电排放。

- 选定流：小于2.5微米颗粒物，排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fuel`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel_pm25)
  - 上限：max(H_diesel_pm25)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_pm25
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### HFC-32释放（`hfc32_air`）

计算规则：`refrigerant_release`; `normalize_service`。采用实际整体边界释放及完整释放混合物分数，有限非负且合计为1；化学质量不是二氧化碳当量质量。

- 选定流：二氟甲烷（HFC-32），排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_hfc32_air)
  - 上限：max(H_hfc32_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 hfc32_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### HFC-125释放（`hfc125_air`）

计算规则：`refrigerant_release`; `normalize_service`。采用实际整体边界释放及完整释放混合物分数，有限非负且合计为1；化学质量不是二氧化碳当量质量。

- 选定流：五氟乙烷（HFC-125），排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_hfc125_air)
  - 上限：max(H_hfc125_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 hfc125_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


### 过程：ICT资本与寿命终结阶段 (`assets`)

#### 输入

##### 产品流

###### 机架式出版服务器 (`server_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：机架式出版服务器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 数据存储设备 (`storage_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：数据存储设备
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 分组路由器 (`router_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：分组路由器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 以太网交换机 (`switch_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：以太网交换机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 固定式铅酸蓄电池 (`battery_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：固定式铅酸蓄电池
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 内容制作台式计算机 (`creation_desktop_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：内容制作台式计算机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 内容制作计算机显示器 (`creation_monitor_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：内容制作计算机显示器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 重型货车道路货运服务 (`capital_road_tkm`)

仅关联队列未覆盖实际阶段。记录实际方式/原生LCI数量、载荷/路线/任务配置及供应边界。同一阶段道路吨公里/车辆公里及安装任务/工时基准互斥。初始寿命因子及寿命终结模式按capital_attribution；年度经常维修另计。

- 选定流：重型货车道路货运服务
- 流属性/单位：运输服务量 / tkm
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：`itu-l1410-2024`

###### 重型货车车辆运输服务 (`capital_road_vkm`)

仅关联队列未覆盖实际阶段。记录实际方式/原生LCI数量、载荷/路线/任务配置及供应边界。同一阶段道路吨公里/车辆公里及安装任务/工时基准互斥。初始寿命因子及寿命终结模式按capital_attribution；年度经常维修另计。

- 选定流：重型货车车辆运输服务
- 流属性/单位：运输服务量 / vehicle-km
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：`itu-l1410-2024`

###### 集装箱船货运服务 (`capital_sea`)

仅关联队列未覆盖实际阶段。记录实际方式/原生LCI数量、载荷/路线/任务配置及供应边界。同一阶段道路吨公里/车辆公里及安装任务/工时基准互斥。初始寿命因子及寿命终结模式按capital_attribution；年度经常维修另计。

- 选定流：集装箱船货运服务
- 流属性/单位：运输服务量 / tkm
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：`itu-l1410-2024`

###### 货运飞机货运服务 (`capital_air`)

仅关联队列未覆盖实际阶段。记录实际方式/原生LCI数量、载荷/路线/任务配置及供应边界。同一阶段道路吨公里/车辆公里及安装任务/工时基准互斥。初始寿命因子及寿命终结模式按capital_attribution；年度经常维修另计。

- 选定流：货运飞机货运服务
- 流属性/单位：运输服务量 / tkm
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：`itu-l1410-2024`

###### 配置ICT设备安装服务 (`capital_install`)

仅关联队列未覆盖实际阶段。记录实际方式/原生LCI数量、载荷/路线/任务配置及供应边界。同一阶段道路吨公里/车辆公里及安装任务/工时基准互斥。初始寿命因子及寿命终结模式按capital_attribution；年度经常维修另计。

- 选定流：配置ICT设备安装服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：`itu-l1410-2024`

###### ICT设备安装工服务 (`capital_install_hour`)

仅关联队列未覆盖实际阶段。记录实际方式/原生LCI数量、载荷/路线/任务配置及供应边界。同一阶段道路吨公里/车辆公里及安装任务/工时基准互斥。初始寿命因子及寿命终结模式按capital_attribution；年度经常维修另计。

- 选定流：ICT设备安装工服务
- 流属性/单位：时间 / h
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：`itu-l1410-2024`

###### 初始安装乘用车人员出行 (`capital_crew`)

仅关联队列未覆盖实际阶段。记录实际方式/原生LCI数量、载荷/路线/任务配置及供应边界。同一阶段道路吨公里/车辆公里及安装任务/工时基准互斥。初始寿命因子及寿命终结模式按capital_attribution；年度经常维修另计。

- 选定流：初始安装乘用车人员出行
- 流属性/单位：运输服务量 / person-km
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：`itu-l1410-2024`

###### 重型货车废物收集道路货运服务 (`eol_road_tkm`)

仅关联队列未覆盖实际阶段。记录实际方式/原生LCI数量、载荷/路线/任务配置及供应边界。同一阶段道路吨公里/车辆公里及安装任务/工时基准互斥。初始寿命因子及寿命终结模式按capital_attribution；年度经常维修另计。

- 选定流：重型货车废物收集道路货运服务
- 流属性/单位：运输服务量 / tkm
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_capital`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_eol_road_tkm)
  - 上限：max(H_eol_road_tkm)
  - 单位：tkm
  - 基准：每参考流，按 qa_matched_records 独立核对 eol_road_tkm
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 重型货车废物收集车辆运输服务 (`eol_road_vkm`)

仅关联队列未覆盖实际阶段。记录实际方式/原生LCI数量、载荷/路线/任务配置及供应边界。同一阶段道路吨公里/车辆公里及安装任务/工时基准互斥。初始寿命因子及寿命终结模式按capital_attribution；年度经常维修另计。

- 选定流：重型货车废物收集车辆运输服务
- 流属性/单位：运输服务量 / vehicle-km
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_capital`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_eol_road_vkm)
  - 上限：max(H_eol_road_vkm)
  - 单位：vehicle-km
  - 基准：每参考流，按 qa_matched_records 独立核对 eol_road_vkm
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 废机架式出版服务器 (`waste_server`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废机架式出版服务器
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_server)
  - 上限：max(H_waste_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废数据存储设备 (`waste_storage`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废数据存储设备
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_storage)
  - 上限：max(H_waste_storage)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_storage
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废分组路由器 (`waste_router`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废分组路由器
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_router)
  - 上限：max(H_waste_router)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废以太网交换机 (`waste_switch`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废以太网交换机
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_switch)
  - 上限：max(H_waste_switch)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_switch
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废固定式铅酸蓄电池 (`waste_battery`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废固定式铅酸蓄电池
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_battery)
  - 上限：max(H_waste_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废内容制作台式计算机 (`waste_creation_desktop`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废内容制作台式计算机
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_creation_desktop)
  - 上限：max(H_waste_creation_desktop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_creation_desktop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废内容制作计算机显示器 (`waste_creation_monitor`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废内容制作计算机显示器
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_creation_monitor)
  - 上限：max(H_waste_creation_monitor)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_creation_monitor
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


### 过程：用户接入与呈现 (`user`)

#### 输入

##### 产品流

###### 用户在线/离线低压电力 (`user_power`)

实际不重叠电表/情景状态；仅兼容低于1kV终端电力。保留活动/闲置/待机与失败，不重复供应商电力或已含配电损耗。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` (能量 `93a60a57-a3c8-11da-a746-0800200c9a66`) / MJ
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_user_power)
  - 上限：max(H_user_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 user_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 电子书阅读器 (`ereader_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：电子书阅读器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 平板计算机 (`tablet_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：平板计算机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 智能手机 (`smartphone_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：智能手机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 笔记本计算机 (`laptop_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：笔记本计算机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 台式计算机 (`desktop_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：台式计算机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 家庭互联网接入路由器 (`home_router_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：家庭互联网接入路由器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 光纤互联网接入终端 (`optical_modem_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：光纤互联网接入终端
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

#### 输出

##### 废物流

###### 废电子书阅读器 (`waste_ereader`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废电子书阅读器
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_ereader)
  - 上限：max(H_waste_ereader)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_ereader
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废平板计算机 (`waste_tablet`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废平板计算机
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_tablet)
  - 上限：max(H_waste_tablet)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_tablet
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废智能手机 (`waste_smartphone`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废智能手机
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_smartphone)
  - 上限：max(H_waste_smartphone)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_smartphone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废笔记本计算机 (`waste_laptop`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废笔记本计算机
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_laptop)
  - 上限：max(H_waste_laptop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_laptop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废台式计算机 (`waste_desktop`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废台式计算机
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_desktop)
  - 上限：max(H_waste_desktop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_desktop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废家庭互联网接入路由器 (`waste_home_router`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废家庭互联网接入路由器
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_home_router)
  - 上限：max(H_waste_home_router)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_home_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废光纤互联网接入终端 (`waste_optical_modem`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废光纤互联网接入终端
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_optical_modem)
  - 上限：max(H_waste_optical_modem)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_optical_modem
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


### 过程：出版服务支持 (`support`)

#### 输入

##### 产品流

###### 支持活动低压电力 (`support_power`)

实际不重叠电表/情景状态；仅兼容低于1kV终端电力。保留活动/闲置/待机与失败，不重复供应商电力或已含配电损耗。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` (能量 `93a60a57-a3c8-11da-a746-0800200c9a66`) / MJ
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_support_power)
  - 上限：max(H_support_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 support_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 乘用车维修出行服务 (`maintenance_travel`)

实际观测期维修/支持出行，人员公里采用实际乘员与路线。不是初始资本交付或废物运输，排除完整供应商已含出行。

- 选定流：乘用车维修出行服务
- 流属性/单位：运输服务量 / person-km
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`itu-l1410-2024`

###### 配置出版支持虚拟机服务 (`support_compute`)

完整平台包之外实际计费/帮助台/管理计算，明确VM原生单位/配置。

- 选定流：配置出版支持虚拟机服务
- 流属性/单位：时间 / h
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`itu-l1410-2024`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| allocation_partition | 先拆直接工作/电表/供应商阶段。对每个余下同质资源池p及互斥时间片，f_p=目标驱动量/全部功能兼容完整驱动量之和；Q_attributed=sum(raw_Q_p*f_p)。活动/负荷相关与预留/闲置基线分池。设备活动时间、存储字节小时、实测CPU/工作、预留容量及分组流量仅用于物理相关池，不采用通用每字节因子。分母保留其他作品/服务/用户/格式/渠道。DELIVERY在队列归一前还须采用calendar_pool_reconciliation闭合完整声明日历池，含请求前/请求间持有；不得以请求活动窗口替代日历资源池。不因免费视零；有据经济替代须敏感性。 | itu-l1410-2024 |
| allocation_lifecycle | 资产/内容/资本先按日期寿命或实际事件归属原始阶段，再仅应用尚未实施物理共享份额，最后除U一次。供应商已分配或作品专属阶段不再次分配。逐步保存范围/驱动/因子台账。固定book_service绝不分配/归一。无自动回收/替代印刷抵扣；处理模型与替代声明另有证据。 | itu-l1410-2024 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_function | platform | 配置图书服务 | 许可/出版/交易记录 | profile；作品/卷/版本/部分；资源清单/hash；格式；权益/接收者/并发；T；日期/时区；队列进入/截止；日历范围S及时间片；资源池/阶段ID；全部互斥队列/其他产出；基线驱动及未分配残差；验收端点；全部尝试/分段/304/缓存/预取；年度使用；合规采集使用证据 | 严格按profile_denominator选择唯一profile。真实访问权益不同于出版物可用性；永久/期限不明购买不虚构年度权益。资源与U按完整相同profile/队列范围配套。独立依据真实出版物持有/服务记录定义日历S，不按请求时间戳截取；计量请求前/请求间全部基线，并按calendar_pool_reconciliation核对向队列/其他产出/残差的分配。证明必需资源可用/验收，不仅HTTP状态。保留年度总量及零使用/失败/在制台账 | Item(s); h; octet | 每个合同/版本/请求事件及年度核对 | 实际W时间片及完整声明交付队列期限 | 明确出版物/profile和目标接收者 | 每参考流 | 合同/配置；版本/资源hash；接收验收；原始日志及跨边界在制桥接 |
| cp_energy | all | 电力 | 电表/状态遥测及供应商LCI | 电表/拓扑；电压/组合/损耗；区间kWh；活动/闲置/关机/待机；PUE组件；设备状态时间；共享功能；供应商覆盖 | 实际区间电表积分；非计量状态估算须有配置特定实测功率/时间证据。不用通用kWh/GB因子或由通电时间推阅读。设施总表与IT电表/PUE分开，每个冷却/UPS组件仅计一次 | kWh; MJ; h | 区间或逐月及配置改变 | 与profile资源窗口相同，保留年度总量 | 实际场址/内容工作及用户样本 | 每参考流 | 电表校准；状态样本；完整电表/供应商重叠图 |
| cp_supplier | platform | 云/存储/CDN/网络/认证 | 原生合同/计数及供应商LCI | 配置；原生单位；副本/缓存层；预留与可变范围；地区；交接/层；实际GB/h/请求；全部制造/使用/寿命终结/内容/用户阶段；供应商段 | 匹配实际原生单位及配置/质量。存储1GB小时包=sum(预留字节*小时)/10^9；传输1GB包=匹配实测字节/10^9。区分预留/使用容量及完整或不重叠基线/可变模型。追踪实际固定/移动/卫星接入、全部生命周期或明确缺口，不展开已含段 | h; Item(s); octet; GB | 逐月及供应商/配置改变 | 全部profile资源窗口及零使用基线 | 实际有界供应段 | 每参考流 | 原生账单/计数及精确阶段/网段/副本矩阵 |
| cp_content | content | 原创/更新/转换/软件 | 有日期创作/编辑/项目及供应商记录 | 作品/版本/资源ID；初始/更新任务日期；写作/研究/制图/插图/翻译/数字化/无障碍/软件范围；自有工作/能源/设备/出行；供应商原生任务；纸质/格式/语言/渠道复用；实际持有/发布/撤回；有据总寿命；版本服务日历S；全部队列/其他产出驱动；内容池核对；份额 | 盘查实际自有资源阶段或完整供应商任务，不把版税价格或劳动小时当环境因子。初始内容/软件队列与当期更新任务分开；按真实寿命/复用证据采用content_attribution。对全部真实声明S区间建立版本服务资源池，含请求前/请求间持有；按calendar_pool_reconciliation映射到互斥队列/其他产出，不仅请求活动时间。纸质/其他渠道共享保留在完整驱动量中；未知历史创作为缺口。未来变更/撤回不确定须情景，不用无限寿命或默认图书数 | configured Item(s); h; kWh; kg | 每次版本/更新/制作任务 | 初始创作可先于观测使用；实际日期与寿命另存 | 实际内容及阅读系统软件制作 | 每参考流 | 项目日志；完整供应任务LCI；实测资源；版本变更及多渠道分配台账 |
| cp_assets | assets; user | 各硬件/寿命终结队列 | 实物登记及实际处理记录 | 唯一ID/配置；实测库存Item(s)/kg；实际投入/退出；时间片/库存变化；持续持有证明；总寿命小时；kg/Item(s)；全部用途；供应阶段；寿命终结模式；退役/存储/处理质量日期 | 按实际库存变化片与半开观测持有交集，含闲置/关机/维修。不用假设年末库存乘整年。按配置实测质量，集成设备/组件互斥。实际退役台账区别于模型生命周期寿命终结，每队列/阶段仅一模式。额外实际主机/接入设备须独立具体原子卡，不用混合设备选择行 | Item(s); kg; h | 每次投入/退出/库存变化及年度核对 | 实际资源窗口及有日期寿命证据 | 供应包之外实际平台/内容/用户设备 | 每参考流 | 登记；实际称重/规格及寿命；退役/贮存/处理平衡 |
| cp_capital | assets | 初始货运/安装及寿命终结运输 | 货运单/安装/收集记录 | 阶段/队列；原生LCI/方式；实际载荷/路线/km/返程；包装范围；配置任务/小时/工具/能源；实际人员/乘员；供应覆盖；资产phi；寿命终结模式/日期/跨期 | 要求完整供应商交付/安装/寿命终结运输覆盖或实测不重叠原生阶段。同一阶段道路吨公里与车辆公里、安装任务与工时互斥；任务/小时须精确配置服务LCI。按关联队列capital_attribution；年度维修仍用cp_support | tkm; vehicle-km; person-km; Item(s); h; kg; km | 每次交付/安装/运输 | 初始阶段可在观测前；明确寿命终结事件/日期桥接 | 供应商未覆盖关联资产/队列阶段 | 每参考流 | 载荷/路线/乘员与任务日志；原生单位/LCI/阶段台账 |
| cp_cooling | platform | 水/制冷剂及释放 | 全边界计量/库存/设备台账 | 水进/出/存；密度/水分数；蒸发/漂滴；物种；设备+库存气体期初/末；散装/预充设备入；带充设备出；外运回收产品/废物；内部转移；混合物分数 | 用实际数据闭合全边界水和已安装+仓储制冷剂平衡。内部充注/回收转移抵消。出厂预充进入库存但不再作为第二散装购入；带充退出与散装回收出口不同。直接释放与外部处理分开。未知残差未决，不默认蒸发或固定泄漏率 | kg; m3; h | 每事件及月度/年度库存闭合 | 相同资源窗口，期初/末按确切日期 | 仅实际水冷/R410A系统；其他化学品/物种另设卡 | 每参考流 | 计量；密度/组分；维修/称重及预充/退出记录；守恒检查 |
| cp_fuel | platform | 柴油及燃烧物种 | 燃料库存/计量及烟气/发动机记录 | 期初/进/出/期末kg；实际测试/负荷/小时；各物种实测质量或因子；控制/发动机范围；上游已含排放 分批燃料碳源与碳含量、各来源氧化及捕集量、净排放测量边界、净排放中化石份额及依据。 | 核对实际燃烧柴油及测试/停机运行。各直接物种采用实测排放或适用物种因子乘实际燃料一次；不把碳质量直接当CO2e或重复上游发电 按来源核对各股净排放与同边界总量。 | kg; h | 每次燃料/运行事件及年度闭合 | 相同资源窗口 | 仅实际柴油发电机 | 每参考流 | 燃料质量平衡；烟气/发动机/控制特定证据 |
| cp_support | support | 办公/管理/维修 | 有日期供应/工作/出行记录 | 任务/配置；计算小时；办公电力；实际维修方式/人员/km/乘员；供应包含；全部支持功能 | 以完整驱动把实际支持归属内容/平台/用户功能。维修人员公里保留实际乘员/路线，绝不替代初始资本货运。自有与供应商完整阶段互斥 | h; kWh; person-km | 逐月及事件 | 相同profile资源窗口 | 可归属出版/支持活动 | 每参考流 | 工作/出行和供应记录；完整共享台账 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| profile_denominator | book_service | 严格选择一个profile并在各行保留ID/质量。ACCESS：一个实际许可/接收者/机构服务实例，采用明确约定有限T小时；U=范围内并集有效权益小时总和/T，别名/登录去重，实际独立许可另计。故障/闲置/关机/零阅读仍在有效权益内；仅有日期真实合同取消/暂停改变权益。永久/期限不明购买不能虚构T/年度，应采用明确单次交付/供给对象或另有证据有限访问安排。OPEN_AVAILABILITY：一个具名出版物/版本及明确端点/受众/容量，按声明有限T供给；U=范围内实际出版供给区间总和/T；这是出版供给，不是假想用户许可或读者。按声明可用质量另记停机，不暗删仍有效承诺供给。DELIVERY：一个目标接收交易，完整约定作品/卷/版本或许可部分在端点验收/可用；U=N_complete，来自配套完整队列。每逻辑承诺交付计一次，有完整性/强验证符证据时合并同版本分段/资源。重试/多格式/304/重复/预览不自动增加完整交付。另行真实约定重复交付须独立声明交易。各profile仅在U有限且>0时归一；U=0/未知保留总清单，无成功单位结果。不能因Count相同相加或比较profile/内容。 | cp_function；T；权益/资源/交易日志 | 匹配profile的U，不是阅读计数 | unsd-cpc30-books; w3c-epub33; rfc9111-cache; itu-l1410-2024 |
| scope_matching | 固定产出之外全部清单 | ACCESS/OPEN资源窗口与供给区间必须匹配。DELIVERY采用声明提交请求队列、截止和完成/质量规则，配套从进入到声明失败/完成截止的全部直接请求事件资源，含后续重试及声明交付后支持/保留/离线使用情景；跨年累加匹配年度片。另按calendar_pool_reconciliation加入独立声明完整出版物日历资源池的队列份额，含请求前/间；直接事件窗口不是全部生命周期资源窗口。不用一年资源除依赖其他年资源完成的队列成功数。保留期初/末在制、跨期重试、缓存副本及未来支持范围。无法确定完整队列资源时，仅标为同期间完成事件吞吐平均并明确未完成边界，不称完整队列/单事件生命周期足迹。初始内容队列的第二层内容寿命因子使用完整声明版本服务日历S，含请求前/间，不用创作窗口或仅请求活动时间；内容当量先进入日历池，再分到互斥队列，不重复乘内容寿命因子。即使零成功交付/使用，也保留年度总功能资源、profile产出、尝试/完成、预留/闲置及观测/情景使用。未知交付后阅读不暗设零或默认读完，另设有界情景。 | cp_function；完整时间事件/资源台账 | 一致资源范围与年度报告 | itu-l1410-2024; rfc9111-cache |
| calendar_pool_reconciliation | DELIVERY；共享出版物/内容/ICT日历资源 | 独立声明有限日历制作/服务范围S及真实起止、全部互斥持有/服务时间片，以出版/保留/预留记录支持；不必为一个日历年，也不能缩为请求活动时间。对每资源/阶段池p，包含S内首次请求前及请求间全部实际持有：content_attribution的初始内容版本服务当量、预留资本/容量、存储/副本/缓存、待机/电力及支持。直接请求工作另列以免重复。以该池完整有据物理驱动及基线（如可归属预留/容量时间或持续存储/可用服务）分到互斥已跟踪请求队列及实际其他兼容产出/功能；仅活动字节/时间不能去掉基线。每池每时间片Q_total_p=sum(各队列Q_assigned_p)+Q_other_outputs_p+Q_unresolved_p。记录驱动、份额、单位及边界，使每份资源恰计一次，并将时间片台账汇总回完整S池。有证其他产出须真实功能所有者和驱动证据，不是无法解释目标负担的桶。对交付队列，将其日历分配量（即使早于请求进入）加上不重叠直接事件及声明交付后资源，再以其N_complete归一一次。零产出池及无证/零驱动分配保留明确未决量，绝不虚构未来交付、强制年度、仅对活动窗口重归一或丢弃闲置库存。任何目标相关池缺少有据正归属或存在未决量时，即使N_complete>0，完整生命周期交付归一仍不可用；披露缺口，仅允许清楚有界部分/期间结果。 | cp_function；cp_content；真实日历S；完整基线/资源/驱动台账；全部队列/其他产出ID | normalize_service前守恒日历池及匹配互斥队列资源总量 | itu-l1410-2024 |
| normalize_service | book_service之外全部清单行 | 每参考交换=已归属Q_scope/唯一选定profile的U，不再次施加共享或寿命份额。固定book_service保持1 Item(s)，绝不分配/除数。U无效/零时归一不可用/人工复核，不删除年度/闲置/失败负担或生成零影响服务。 | profile_denominator的U；已归属Q_scope | 每1 Item(s)所选profile数量 | itu-l1410-2024 |
| asset_attribution | 全部设备投入及硬件废物流 | 实际库存变化分为互不重叠片j。a=max(实际持有进入,资源窗口开始)；b=min(实际持有退出,资源窗口结束)，持续持有有证据则用窗口末。overlap_h=max(0,b-a)。原始投入当量=q_stock,j*overlap_h/L_h，总日历寿命有限正且有据并兼容已知年龄，含闲置/关机/维修。仅累加不重叠窗口，不重复重叠队列窗口。默认模型寿命终结用相同phi及实测kg/Item(s)，kg库存不变，完整处理/保留分数仅一次。实际退役质量/日期/贮存/处理台账另存。明确论证实际寿命终结模型使用匹配范围内事件，替代而不叠加相同供应/模型寿命终结。自有/供应/总成组件互斥，之后物理分配和归一各一次。 | cp_assets；实际日期/库存；实测质量；L_h；寿命终结模式 | 日期有据的原始设备/寿命终结当量 | itu-l1410-2024 |
| content_attribution | initial_content, cartographic_content, publication_conversion, software_creation及相关自有制作资源；update_content | 每制作任务归入实际初始版本/软件队列或实际当期更新，阶段不重叠。自有初始制作先构建完整历史任务清单：实测原项目能源/工作，其设备制造/寿命终结/资本阶段按真实制作窗口、设备寿命及共享归属，再把完整任务清单作为q_complete_cohort。不可把这些历史制作资产又算为当前出版运行资产。两个寿命因子针对不同对象（制作设备服务、后续内容版本服务），各仅一次。初始原始年度内容阶段当量=q_complete_cohort*实际发布/持有版本片overlap_h/有据内容总寿命小时，再施加尚未应用纸质/数字/格式/语言/用户/profile分配。不用无限寿命、虚构终身读者/下载数或已有内容零负担。核对已知年龄/撤回及更新替代，避免初始任务+自有工作或每呈现重复创作。当期更新资源在匹配范围观测，不乘初始版本寿命份额；实质新版可采用另有据新队列。其他寿命方法须有明确有据分母及敏感性，历史数据不足保留缺口。随后allocation_partition及normalize_service各一次。 | cp_content；内容阶段日期/寿命/复用及供应商图 | 内容制作资源当量与实际更新资源 | itu-l1410-2024 |
| capital_attribution | capital_road_tkm, capital_road_vkm, capital_sea, capital_air, capital_install, capital_install_hour, capital_crew, eol_road_tkm, eol_road_vkm | 初始整阶段队列j数量乘asset_attribution的phi_j=overlap_h/L_h，不把整队列货运/任务再次乘安装件数。共享载荷/任务先按完整实测计费质量/体积/工作驱动拆一次，再按各队列phi。仅匹配LCI时原生tkm=(实际载荷kg/1000)*实际归属km；车辆公里/人员公里保留真实路线/返程/乘员范围。不默认质量/距离/乘员或工时因子。寿命终结模型阶段用相同phi；实际退役运输按匹配事件/日期及退役/贮存/货运跨期桥接，不再乘phi。完整供应/处理运输排除重叠自有阶段。随后物理分配/归一一次；维修仍是cp_support观测期资源。 | cp_capital；队列phi/原生阶段 | 原生单位资本与寿命终结阶段当量 | itu-l1410-2024 |
| water_balance | cooling_water, cooling_blowdown, water_vapour, water_drift | 按纯水kg基准，总释放=期初水+外部水入-期末水-外部液体/其他水出。体积采用实际有限正密度乘[0,1]有限水质量分数；kg水保持相同质量基准。分别按实测/有据观测确定蒸汽和漂滴，闭合其他物流/贮水及化学品所含水。负值/不明残差为错误/复核，不自动蒸发。废水处理不是直接向空气排水。 | cp_cooling；贮存/密度/组分及释放 | 分别记录纯水质量流 | itu-l1410-2024 |
| refrigerant_release | r410a_input, recovered_r410a, waste_r410a, hfc32_air, hfc125_air | 对已安装设备+仓储全边界：释放=期初含量+外部散装入+预充设备入-期末含量-外运回收产品/废物-带充设备出-其他有据外出。设备与仓储充注/回收内部转移抵消。出厂预充不重复散装购入，带充退出不重复回收出口。物种s质量=全释放*实际释放混合物分数_s；分数有限非负<=1，全部真实组分合计1并有不确定性。不暗自归一消除缺失组分，有分馏时不默认泄漏组分等于出厂配比。其他真实物种另设原子卡。外部再生/销毁排放不是现场泄漏。 | cp_cooling；完整库存/设备/组分台账 | 按释放物种记录真实化学质量 | itu-l1410-2024 |
| combustion_species | diesel_co2, diesel_nox, diesel_pm25 | 各直接物种质量为实测烟气质量或实际燃烧柴油*适用发动机/负荷/控制特定kg物种/kg柴油因子，仅一次。保留测试/停机燃料；因子不确定性/单位及任何碳转CO2证据必需。不虚构通用燃烧因子或重复上游发电排放。 化石 CO2 行仅接收化石源净排放。按来源核算实际氧化为 CO2 的化石碳，折算后仅扣一次同源捕集量。实测量或因子已限定化石净排放时直接采用。对混合净烟气，以净 CO2 总质量乘有证据的净排放化石份额（0 至 1），生物源另列。不得直接套用燃料混配比、再次扣除捕集或重复分配。 | cp_fuel；实际燃烧及物种证据 | 分别记录直接排放质量 | itu-l1410-2024 |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | 证据 |
| --- | --- | --- | --- |
| dq_function | profile及年度报告 | 保留所选profile、准确作品/版本/部分/资源完整性、质量/权益/T/接收端点和U；访问供给、下载回执及实际阅读分开。年度报告保留功能/产出计数、逐阶段资源总量、预留/闲置/失败工作及实际/情景用户使用范围，含零使用和不可归一。不相加profile或虚构年度权益。DELIVERY须完整日历池分配/守恒，而非仅披露未分配闲置总量；相关池缺少有据正分配时阻止完整生命周期交付结果。 | cp_function；profile_denominator；scope_matching |
| dq_resources | 出版物及交付 | 资源清单/hash/版本与接收验收核对声明对象完整性；同版本分段/重复/304/缓存不计新完整作品。远程资源及可选无障碍/媒体明确。 | cp_function；实际资源清单/日志 |
| dq_content | 内容/软件制作 | 内容初始/更新/格式/渠道阶段不重叠，已有内容不自动零。有据寿命/复用/撤回匹配实际版本年龄和持有，历史资源缺失/预测寿命不确定须敏感性。 | cp_content；供应商/项目及版本台账 |
| dq_hardware | 设备/资本/寿命终结 | 实际库存变化时间片、实测质量、总日历寿命及阶段覆盖支持硬件/货运/安装/寿命终结量。空日期交集允许零重叠，实际进入/退出日期须有序。模型寿命废物区别于实际处理及贮存跨期。 | cp_assets；cp_capital；实际登记/货运/处理 |
| dq_supplier | 供应商/用户重叠 | 各阶段一个所有者/原生单位且明确已含资源；完整服务替代其已含硬件/电力/内容/用户/寿命终结，未覆盖段保留缺口。保留固定容量及实际在线/离线用户情景，不凭假设排除未观测阅读。 | cp_supplier；cp_energy；完整供应商矩阵 |
| dq_identity | 身份/数量不确定性 | 参考及未验证流身份在直接确认前保留缺口。Count/能量支持不代表服务适用或科学批准。不虚构全类别数量/寿命/阅读速率，具体研究须披露实测量、不确定性、校准与代表性。 | manifest缺口；实际记录及canonical之外身份回执 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| validation_profile | 仅一个profile、内容范围/质量及兼容U须经参考限定和profile_denominator供机器读取。book_service固定1 Item(s)。缺profile、虚构年度/永久权益、混产出或推断阅读均失败/人工复核。 | itu-l1410-2024; w3c-epub33; rfc9111-cache |
| validation_conservation | 核对资源/版本、接收者/分段/重复计数、队列跨期桥接、供应阶段矩阵、完整共享驱动、calendar_pool_reconciliation等式及库存/水/物种平衡。即使N_complete为正，相关未决日历池也阻止完整生命周期交付结果；无证其他产出桶不得隐藏目标适用基线。不把传输两端或已含供应/总成阶段相加。 | itu-l1410-2024; w3c-epub33; rfc9111-cache |
| validation_numeric | 所有数量、日期/时长、功率、载荷、计数、寿命、权重、密度和因子须有限；数量/权重非负；全部所用分母T,U,L_h,共享驱动总量,转换密度或强度计数严格正。分数有限且[0,1]，完整物种/去向混合合计1。无效负残差、缺测量、单位/时间范围不匹配或未知分母均错误/人工复核。空日期交集可为零，不删除有效年度/闲置资源。 | itu-l1410-2024; w3c-epub33; rfc9111-cache |
| validation_scope | 实际额外设备/燃料/化学品/打印及组分均设具体原子交换，遗漏须有证据，不因示例清单默认不存在。官方低压流仅用于实际兼容终端供电。不虚构UUID、范围、通用强度、阅读完成或科学批准。 | itu-l1410-2024; w3c-epub33; rfc9111-cache |
| verify_fossil_origin | 缺少化石来源证据时将化石 CO2 数量标为未解决，不得把未分源总量全部记为化石排放。 | itu-l1410-2024; w3c-epub33; rfc9111-cache |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 特定profile在线图书供给方法及前景清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅匹配作品/内容/质量/profile/权益/端点/使用及时间范围，复用完整单元/祖先条件 |
| excluded_use | 未限定订阅/下载/阅读、替代印刷收益或不同作品/版本/profile比较 |
| required_metadata | 全部参考限定、所选profile及分母、年度/队列报告、实际资源及供应/生命周期分配 |
| required_quality_disclosure | 未验证身份、历史内容/供应阶段缺失、实际与估算阅读/离线范围、零使用/在制、数量/寿命/质量不确定及敏感性 |
| update_trigger | 内容/版本/许可/profile/格式/资源、供应组合/配置、实际寿命/库存/使用、方法或证据改变 |

## 11. 数据来源

| Source id | Type | Reference | 用途 |
| --- | --- | --- | --- |
| unsd-cpc30-books | official_guidance | UNSD CPC Version3.0 Explanatory Notes30June2025, printed440,84311 and adjacent84312/84313; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整在线图书类别及教科书/参考/地图集和地图海图类图书/词典/百科全书，不代表所有独立地图/数据库 |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024), clauses7.2.2.3–7.2.2.4,7.2.3.5 and7.3.3; https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 适用时年度功能、真实使用、生命周期边界及物理分配；本PCR的profile/内容/日期/库存实现为需真实前景证据的作者方法，不是标准规定图书因子 |
| w3c-epub33 | standard | W3C EPUB3.3 Recommendation13January2026,1.1–1.2,terminology and3.1–3.1.1; https://www.w3.org/TR/epub-33/ | 条件性出版资源、清单/阅读序列、远程资源及外链，不是通用图书格式、能耗因子或阅读证明 |
| rfc9111-cache | standard | IETF RFC9111 HTTP Caching,June2022,2,3.3–3.4,4.3.3; https://www.rfc-editor.org/rfc/rfc9111.txt | 缓存变体/部分完整性/强验证符/304验证，不支持命中零负担或阅读声明 |
