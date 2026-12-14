---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.streamed-video-content
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 流视频内容

## 1. 范围与适用性

本PCR覆盖通过互联网发送的流视频数据，即`unsd-cpc30-video`的CPC3.0 84332完整定义。包含实际直播、预录/点播、时移/回看及混合服务；电影、体育、新闻、教育、娱乐、用户创作及其他实际视频。不限电影、平台、编码、码率、分辨率、时长、设备或付费模式。按实际功能profile包含分段/自适应或连续传输、字幕/隐藏字幕/口述影像等无障碍轨、多视角、广告插入、预告、缓冲及缓存/预加载。RFC9317高码率例仅为条件性技术语境，不是类别定义或LCA因子。

排除纯音频、作为本地保留完整文件供以后播放的视频下载、实物载体、无线广播供给及独立交互会议/软件游戏，除非实际组件就是互联网流视频内容服务。CDN/托管/视频传输本身是投入，不自动成为内容产出。混合产品及内容制作原作与所供流功能分开，已有/许可素材不自动零负担。

传输接收、有效媒体时间交付、权益/发行可用供给、渲染播放、真人注意和完整节目观看是不同事实。HTTP成功、许可/付款、分段接收或后台进程都不证明人观看。媒体钟与墙钟分开：倍速、暂停、跳转/重播、直播延迟、缓冲和卡顿作用不同。同时间线的替代码率、音频/字幕轨及重复重试不增加视频时长，实际独立多视角须声明视角/接收端边界。广告/预告/主内容资源及产出处理明确，不能隐藏在膨胀分母中。

每份数据集只选一个参考profile：ACCEPTED_MEDIA为在明确接收端可用验收的一小时视频媒体时间；AVAILABILITY为明确权益/受众/容量及质量的一个真实同质约定服务期。两单位不可互换，保留零播放/零交付可用服务类别而不虚构观看。包含可归属原创/直播制作、更新/编码/封装/客户端软件、源站/存储/CDN、真实接入/传输、必需用户解码/呈现、设备/资本/寿命终结与支持。兑现声明功能的必需义务在主口径；可选后续用户行为另列扩展。保留失败、请求前/间持有、预留、闲置/待机/停机及推测/淘汰缓存资源。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.streamed-video-content |
| classification_refs | CPC3.0 84332 Streamed video content；描述分类不是已接受映射证据 |
| covered_products | 实际全部互联网流视频内容、直播/点播/时移、多品质/视角及真实广告/无障碍/服务模式 |
| excluded_products | 纯音频、作为产品的本地保留视频下载、实物载体、地面广播供给、无关会议/游戏/软件、无实际明确内容服务的仅权益交易 |
| representative_product | 一个明确内容/直播范围、质量、端点、受众及实际使用的profile流视频服务单位 |
| production_route | 原创/直播采集或可归属继承内容→编辑/编码/封装/清单→源站/CDN/缓存/网络→接收端媒体可用及实际用户运行；完整供应或不重叠自有资源 |
| market_state | 实际所供流或真实同质可用承诺，不是点击、字节、订户数或推断观看结果 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 按唯一明确功能profile提供流视频内容服务 |
| How much | ACCEPTED_MEDIA为一个3600媒体秒接收端包；AVAILABILITY为一个明确权益/发行容量的真实有限同质服务期。profile不相加或直接等同。 |
| How well | 内容/版本/直播事件及时间范围、编码/ABR阶梯、分辨率/帧率/HDR/色彩/音频/字幕/无障碍、必需轨可用完整性、端点/视角、启动/卡顿/丢失/延迟及可用质量，明确质量分层 |
| How long or cycle | 接收媒体按匹配真实队列/资源日历，可用服务按实际期限/日历约定；媒体时间不是墙钟或真人观看时间。不用通用固定月长或默认节目看完。 |
| reference_flow_link | video_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 明确供给profile的流视频内容服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | profile ID；内容/节目/版本/直播及时间范围；真实可用期限/日历约定/权益/受众/并发或接收媒体边界；编码/阶梯/分辨率/帧率/HDR/色彩及音频/字幕/无障碍；验收/完整性/解码方法；媒体时间戳/时基及3600秒包；墙钟/倍速/暂停/卡顿/直播延迟/跳转/重播；独立视角/接收端及重复呈现/轨政策；前后台/静音/显示/播放证据且不推注意；广告/预告/主内容处理；完整队列或期间吞吐及逐成员终局/支持闭合；独立日历S/基线池；年度服务/零使用报告；历史/直播制作/受益者；供应商/原生单位/路由/阶段；真实设备/寿命/质量/寿命终结；分配及不确定性 |

Item(s)计一个明确配置功能服务包。ACCEPTED_MEDIA计接收端可用验收媒体时间，不是数据量、实际观看或整片完成。AVAILABILITY仅计真实声明期限/约定及质量，含零播放服务。日历月合同不必改成固定天数，保留真实日期及约定；不能把月、年、活动通行证及不同范围权益都算等价1。唯一固定video_service保持1 Item(s)，其他交换仅按选定兼容U归一。ITU-T L.1410支持适用时年度服务及附加具体功能；此小时/期限包为作者方法，不是规定视频因子。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| configured_reference | video_service及全部清单 | 物品数量 | Item(s) | 每数据集仅一个profile/质量/内容范围，固定产出1 Item(s)。ACCEPTED_MEDIA的U采用3600媒体秒；AVAILABILITY用真实同质期限证据，字节、权益、播放和人数不可替代。 |
| observation_windows | 实际资源及时间钟 | 时间 | s; h | W=[start,end)及独立日历S有实际时间戳/时区、有限正时长。媒体时间戳/时基/不连续另于墙钟资源窗口核对，不默认倍速/暂停/卡顿/延迟等同。 |
| media_quality | 验收媒体台账 | 媒体时长 | s | 仅计声明质量/必需轨下有据接收可用时间线，重复分段/呈现及同步附属轨并集。实际独立视角、请求重播及后台/显示状态明确，不证明真人注意。 |
| traffic_units | 物理数据活动 | 数据量 | octet; GB | GB=10^9个八位字节；GiB=2^30字节。固定层/报头/压缩/方向及交接，不把同传输两端相加。保留控制/重试/未用预取及实际多呈现字节，无码率转能耗因子。 |
| electrical_units | 电力 | 能量 | MJ | MJ=3.6*kWh，积分实际实测状态/窗口，供应商电力、冷却/UPS及已含终端电网损耗仅一次。 |
| electricity_identity | platform_power, creation_power, user_power, support_power | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 能量单位组`93a60a57-a3c8-11da-a746-0800200c9a66`，仅实际<1kV且地点/年份/消费组合/交付损耗匹配流，其他供电另核身份。 |
| asset_units | 设备/寿命终结 | 物品数量；质量 | Item(s); kg | 实际库存变化片及观测持有交集，含闲置/关机/维修，采用有限有据日历寿命。实测kg/Item(s)将设备件数转一次，kg库存不变。模型寿命终结不是观测年废物。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 视频/服务profile、内容/直播及质量、接收端/权益边界、实际队列/期限及独立日历S，从可归属创作到必需用户运行/支持 |
| starting_condition_role | 功能边界，不是继承内容/设备或供应商的零负担门槛 |
| product_classification_scope | 实际各种内容/技术/服务模式互联网流视频内容，不仅电影或网络传输 |
| recursive_input_rule | 完整外购内容/云/CDN/网络/支持按原生边界计一次，不再展开已含创作/编码/电力/设备/用户/寿命终结 |
| upstream_dataset_requirement | 实际原创/直播内容/软件、设备/材料/能源、供应原生服务、用户运行/处理清单，明确质量/时间/阶段覆盖及缺口 |
| disclosure | 所选profile/U及时间钟、直播/点播/时移、媒体质量/验收、可用及实际用户状态、广告/视角/无障碍、历史/直播内容及日历/资产分配、供应及支持闭合 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| boundary_content | 按需含可归属脚本/研究/布景/采集/直播制作/编辑/图形/源内容、编码阶梯/清单、实际修订、字幕/隐藏字幕/口述影像及客户端/DRM软件。完整制作供应替代重叠自有资源。流式/下载/广播/实物/格式/渠道共享保留全部受益者。历史内容不为零，原制作先用真实窗口再作独立内容复用/寿命归属。直播为实际活动工作，不自动当历史母版摊销，后续点播复用另核。 | unsd-cpc30-video; itu-l1410-2024; rfc9317-media |
| boundary_ict | 包含源站/副本/备份/DVR/保留、CDN/缓存、认证/支付/DRM、实际固定/移动/卫星接入/传输/控制、用户接收/解码/显示及可归属运行、制造/交付/安装/维修/寿命终结、电力/冷却/备电及支持。实际额外拍摄/制作现场/场地/声学/建设/材料/设备/燃料/物种在完整供应外设具体原子卡，不是默认设备清单。 | itu-l1410-2024 |
| boundary_supply | 保留无播放/无交付供给、闲置/待机/停机、启动失败/部分/损坏传输、重试、ABR切换、预取/缓存填充刷新淘汰及请求前/间资源。传输接收不证明可用时间线或观看。缓存命中不删除缓存/网络/用户生命周期，304是验证不是额外媒体区间。 | rfc9111-cache; rfc9317-media; itu-l1410-2024 |
| boundary_advertising | 明确选择含广告完整服务profile或分开主内容/广告/预告功能。完整服务媒体时长仅包含声明且实际可用供给组件及匹配资源；仅主内容U排广告/预告时间，实际资源归属有证功能或有据共享义务，不暗删。实际广告选择/插入/服务器/采集/编码/客户端/网络计一次；CSAI/SSAI交接及供应已含分开。广告交付不是真人展示证明。 | rfc9317-media; itu-l1410-2024 |
| boundary_supplier | 完整原生供应或不重叠自有展开，明确内容/编码/CDN/网络/用户/寿命终结覆盖。仅不重叠时拆预留基线/可变，缺阶段补充或保留缺口，不为零；实际卫星空间/发射/地面或未知接收者须明确证据。 | itu-l1410-2024 |
| boundary_user_support | 兑现选定功能必需的接收端解码/呈现、权益/DRM/无障碍及其他支持在主清单，采用实际实测/标记情景状态。绝不默认真人注意/整片看完，后台/静音/隐藏显示分别取证。可选后续重看/贮存/无关行为可为有限声明扩展，不能用来排除必需义务。完整队列须逐成员终局及必需支持完成或完整清单覆盖，截止本身不结案。 | itu-l1410-2024; rfc9317-media |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| content | 视频内容制作及流准备 | required | 原创/直播/继承内容、更新/软件；供应或不重叠自有 | 历史原工作、实际活动及复用内容 | 每参考流 |
| platform | 源站、存储及视频流供给 | required | 真实源站/缓存/云/网络及可用/媒体profile | 运行及唯一配置功能产出 | 1 Item(s) |
| assets | ICT资本与寿命终结阶段 | required | 各过程实际自有/租赁队列及未覆盖货运/安装/寿命终结阶段 | 实际日期寿命当量或明确实际寿命终结 | 每参考流 |
| user | 接收端可用及用户运行 | required | 实际接收/解码/显示及兑现功能的用户支持，排供应已含 | 媒体验收、实际状态及设备生命周期 | 每参考流 |
| support | 视频发行服务支持 | required | 可归属开通/计费/技术支持/办公与维修 | 实际工作/出行/计算 | 每参考流 |

### 过程：内容原创与视频发行制作 (`content`)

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

###### 视频内容制作服务 (`video_production`)

配置实际原创/采集/直播活动任务，明确实际覆盖研究/脚本/表演/摄影/剪辑/音频/图形阶段。完整供应替代重叠自有。历史工作按原项目窗口再作独立内容复用；直播按实际匹配活动工作及全受益者，不默认复用或观众数。

- 选定流：视频内容制作服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`

###### 视频内容修订制作服务 (`video_revision`)

实际剪辑/重制/版本修订，明确源/新版本和阶段。实际持续更新与初始/新复用版本分开，不因每视角或码率重造原创。

- 选定流：视频内容修订制作服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`

###### 视频无障碍及封装制作服务 (`package_artwork`)

完整供应之外实际字幕/隐藏字幕/口述影像/图形/清单封装任务，明确内容/语言/质量及版本。替代轨不增加视频时长或原创。

- 选定流：视频无障碍及封装制作服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_package_artwork)
  - 上限：max(H_package_artwork)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 package_artwork
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 视频编码及流准备服务 (`video_encoding`)

实际直播或批量编码/ABR阶梯/封装/QA任务，明确源/目标编码、分辨率/帧率/HDR/音频和副本。保留失败编码及未用呈现，兼容预制流不虚构重编码。供应/自有电力硬件互斥。

- 选定流：视频编码及流准备服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_video_encoding)
  - 上限：max(H_video_encoding)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 video_encoding
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 视频流客户端软件开发服务 (`software_creation`)

实际可归属流客户端/DRM/ABR/无障碍软件制作，与运行分开。记录版本/应用/用户及有限复用，不重复完整供应已含软件。

- 选定流：视频流客户端软件开发服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`


###### 视频制作乘用车人员出行 (`production_travel`)

实际制作项目人员出行，采用真实乘员/路线人员公里及匹配服务LCI；历史初始项目进入原制作清单再作视频制作内容归属，当期修订按实际资源。不当作年度维修或资本货运，供应包已含出行互斥。

- 选定流：视频制作乘用车人员出行
- 流属性/单位：运输服务量 / person-km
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

一包为供应商边缘出口明确层的1GB；实际传输按原生边界包含部分/重试/预取，不是完整视频内容数。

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

实际网络交接/层及完整路由；按实测传输1GB包计数，不是视频内容。排除CDN/托管已含网络段，并含实际固定/移动/卫星路由阶段。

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

###### 配置数字视频内容许可与认证服务 (`licence_runtime`)

实际预留许可/认证平台小时及用户/并发范围、已含阶段；运行区别于内容权益价格和初始软件制作。

- 选定流：配置数字视频内容许可与认证服务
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

###### 明确供给profile的流视频内容服务 (`video_service`)

唯一明确ACCEPTED_MEDIA或AVAILABILITY profile/内容/质量的固定产出1 Item(s)，绝不分配或除数。媒体小时包、日历期承诺、接收端播放及真人观看不是相同单位。

- 选定流：明确供给profile的流视频内容服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 采集协议：`cp_function`
- 来源：`itu-l1410-2024`
- 数量范围：参考产出归一化校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：Item(s)
  - 基准：每参考流的合格参考产出
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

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

###### 机架式视频发行服务器 (`server_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：机架式视频发行服务器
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

###### 制作现场音频接口 (`production_interface_asset`)

完整视频母版/制作现场包之外条件性实际自有制作设备/配置。实测件数/质量/持有及项目使用。历史视频制作先按原制作窗口及设备寿命归属，再另作视频制作内容归属；集成组件和共享用途去重。

- 选定流：制作现场音频接口
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_interface_asset)
  - 上限：max(H_production_interface_asset)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 production_interface_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 制作现场视频制作话筒 (`production_microphone_asset`)

完整视频母版/制作现场包之外条件性实际自有制作设备/配置。实测件数/质量/持有及项目使用。历史视频制作先按原制作窗口及设备寿命归属，再另作视频制作内容归属；集成组件和共享用途去重。

- 选定流：制作现场视频制作话筒
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_microphone_asset)
  - 上限：max(H_production_microphone_asset)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 production_microphone_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 制作现场监听扬声器 (`production_loudspeaker_asset`)

完整视频母版/制作现场包之外条件性实际自有制作设备/配置。实测件数/质量/持有及项目使用。历史视频制作先按原制作窗口及设备寿命归属，再另作视频制作内容归属；集成组件和共享用途去重。

- 选定流：制作现场监听扬声器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_loudspeaker_asset)
  - 上限：max(H_production_loudspeaker_asset)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 production_loudspeaker_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 制作现场监听耳机 (`production_headphones_asset`)

完整视频母版/制作现场包之外条件性实际自有制作设备/配置。实测件数/质量/持有及项目使用。历史视频制作先按原制作窗口及设备寿命归属，再另作视频制作内容归属；集成组件和共享用途去重。

- 选定流：制作现场监听耳机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_headphones_asset)
  - 上限：max(H_production_headphones_asset)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 production_headphones_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 数字摄像机 (`video_camera_asset`)

完整制作/供应/接收总成之外实际条件性配置，测件数/质量/真实持有及使用，不默认功率寿命。历史制作先按原项目窗口，再作内容复用。电视/解码、摄影/编码集成及供应阶段仅一次。

- 选定流：数字摄像机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_video_camera_asset)
  - 上限：max(H_video_camera_asset)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 video_camera_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 直播视频编码设备 (`live_encoder_asset`)

完整制作/供应/接收总成之外实际条件性配置，测件数/质量/真实持有及使用，不默认功率寿命。历史制作先按原项目窗口，再作内容复用。电视/解码、摄影/编码集成及供应阶段仅一次。

- 选定流：直播视频编码设备
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_live_encoder_asset)
  - 上限：max(H_live_encoder_asset)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 live_encoder_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 制作LED灯板 (`production_light_asset`)

完整制作/供应/接收总成之外实际条件性配置，测件数/质量/真实持有及使用，不默认功率寿命。历史制作先按原项目窗口，再作内容复用。电视/解码、摄影/编码集成及供应阶段仅一次。

- 选定流：制作LED灯板
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_light_asset)
  - 上限：max(H_production_light_asset)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 production_light_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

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

###### 废数字摄像机 (`waste_video_camera`)

对应真实配置生命周期寿命终结当量，实测kg/Item(s)一次，实际退役/贮存/处理与模型互斥，不冒称年度废物。

- 选定流：废数字摄像机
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
  - 下限：min(H_waste_video_camera)
  - 上限：max(H_waste_video_camera)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_video_camera
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废直播视频编码设备 (`waste_live_encoder`)

对应真实配置生命周期寿命终结当量，实测kg/Item(s)一次，实际退役/贮存/处理与模型互斥，不冒称年度废物。

- 选定流：废直播视频编码设备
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
  - 下限：min(H_waste_live_encoder)
  - 上限：max(H_waste_live_encoder)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_live_encoder
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废制作LED灯板 (`waste_production_light`)

对应真实配置生命周期寿命终结当量，实测kg/Item(s)一次，实际退役/贮存/处理与模型互斥，不冒称年度废物。

- 选定流：废制作LED灯板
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
  - 下限：min(H_waste_production_light)
  - 上限：max(H_waste_production_light)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_production_light
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废制作现场音频接口 (`waste_production_interface`)

对应实际设备生命周期寿命终结当量，实测kg/Item(s)一次；不冒称观测年废物，实际处理台账和EOL模型互斥。

- 选定流：废制作现场音频接口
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
  - 下限：min(H_waste_production_interface)
  - 上限：max(H_waste_production_interface)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_production_interface
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废制作现场视频制作话筒 (`waste_production_microphone`)

对应实际设备生命周期寿命终结当量，实测kg/Item(s)一次；不冒称观测年废物，实际处理台账和EOL模型互斥。

- 选定流：废制作现场视频制作话筒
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
  - 下限：min(H_waste_production_microphone)
  - 上限：max(H_waste_production_microphone)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_production_microphone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废制作现场监听扬声器 (`waste_production_loudspeaker`)

对应实际设备生命周期寿命终结当量，实测kg/Item(s)一次；不冒称观测年废物，实际处理台账和EOL模型互斥。

- 选定流：废制作现场监听扬声器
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
  - 下限：min(H_waste_production_loudspeaker)
  - 上限：max(H_waste_production_loudspeaker)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_production_loudspeaker
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废制作现场监听耳机 (`waste_production_headphones`)

对应实际设备生命周期寿命终结当量，实测kg/Item(s)一次；不冒称观测年废物，实际处理台账和EOL模型互斥。

- 选定流：废制作现场监听耳机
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
  - 下限：min(H_waste_production_headphones)
  - 上限：max(H_waste_production_headphones)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_production_headphones
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废机架式视频发行服务器 (`waste_server`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废机架式视频发行服务器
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


### 过程：接收端可用及用户运行 (`user`)

#### 输入

##### 产品流

###### 接收端解码呈现低压电力 (`user_power`)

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

###### 视频流机顶盒 (`set_top_box_asset`)

完整电视/供应包之外实际接收解码盒，真实配置/持有和实测质量。智能电视集成解码不是第二机顶盒。功能所需用户运行/支持纳入，不默认观众/注意。

- 选定流：视频流机顶盒
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_set_top_box_asset)
  - 上限：max(H_set_top_box_asset)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 set_top_box_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 电视显示设备 (`television_asset`)

完整制作/供应/接收总成之外实际条件性配置，测件数/质量/真实持有及使用，不默认功率寿命。历史制作先按原项目窗口，再作内容复用。电视/解码、摄影/编码集成及供应阶段仅一次。

- 选定流：电视显示设备
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_television_asset)
  - 上限：max(H_television_asset)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 television_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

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

###### 废视频流机顶盒 (`waste_set_top_box`)

实际盒生命周期寿命终结当量，实测kg/Item(s)一次，不是实际年度废物；实际退役/贮存/处理和模型分开。

- 选定流：废视频流机顶盒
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
  - 下限：min(H_waste_set_top_box)
  - 上限：max(H_waste_set_top_box)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_set_top_box
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废电视显示设备 (`waste_television`)

对应真实配置生命周期寿命终结当量，实测kg/Item(s)一次，实际退役/贮存/处理与模型互斥，不冒称年度废物。

- 选定流：废电视显示设备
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
  - 下限：min(H_waste_television)
  - 上限：max(H_waste_television)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_television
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


### 过程：视频发行服务支持 (`support`)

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

###### 配置视频发行支持虚拟机服务 (`support_compute`)

完整平台包之外实际计费/帮助台/管理计算，明确VM原生单位/配置。

- 选定流：配置视频发行支持虚拟机服务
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
| allocation_partition | 先拆直接工作/计量边界/供应商阶段。对每个余下同质资源池p及互斥时间片，f_p=目标驱动量/全部功能兼容完整驱动量之和；Q_attributed=sum(raw_Q_p*f_p)。活动/负荷相关与预留/闲置基线分池。设备活动时间、存储字节小时、实测CPU/工作、预留容量及分组流量仅用于物理相关池，不采用通用每字节因子。分母保留其他作品/服务/用户/格式/渠道。所有选定profile在归一前还须采用calendar_pool_reconciliation闭合完整声明日历池，含请求前/请求间持有；不得以请求活动窗口替代日历资源池。不因免费视零；有据经济替代须敏感性。 | itu-l1410-2024 |
| allocation_lifecycle | 资产/内容/资本先按日期寿命或实际事件归属原始阶段，再仅应用尚未实施物理共享份额，最后除U一次。供应商已分配或作品专属阶段不再次分配。逐步保存范围/驱动/因子台账。固定video_service绝不分配/归一。无自动回收/替代实物发行抵扣；处理模型与替代声明另有证据。 | itu-l1410-2024 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_function | platform | 接收媒体或实际可用供给 | 接收/清单/权益及资源原始记录 | profile/内容/活动/版本；直播/点播/时移；清单/分段/视角/接收端/epoch ID；媒体戳/时基/时长；编码/ABR/质量及必需音频/字幕/无障碍；接收完整性/解码；实收/呈现/后台/静音/显示及媒体/墙钟；倍速/暂停/卡顿/跳转/重播/直播延迟；广告/预告；真实权益/原生期限/日历日期/受众/容量；终局/必需支持；日历S/池/残差；年度总量 | 采用profile_denominator及media_time_accounting。核对服务器/CDN及明确限定接收遥测/采样、必需轨/质量及功能验收；HTTP不是可用时长或观看。验收媒体、呈现及注意分开。原生可用期限/质量同质，月/年/活动证不混当等价1。完整队列须每成员真实终局及必需支持闭合/整清单覆盖，截点不是失败。完整日历基线/队列/其他产出/残差守恒，不虚构未来媒体/用户。 | s; h; Item(s); octet | 每会话/分段/质量/权益变化及期间核对 | 真实功能队列/原生期限及独立日历S | 实际源站/CDN/网络/接收端/可用实例 | 每参考流 | 质量/时基/解码/条款/终局支持及守恒记录 |
| cp_energy | all | 电力 | 电表/状态遥测及供应商LCI | 电表/拓扑；电压/组合/损耗；区间kWh；活动/闲置/关机/待机；PUE组件；设备状态时间；共享功能；供应商覆盖 | 实际区间电表积分；非计量状态估算须有配置特定实测功率/时间证据。不用通用kWh/GB因子或由通电时间推真人观看。设施总表与IT电表/PUE分开，每个冷却/UPS组件仅计一次 | kWh; MJ; h | 区间或逐月及配置改变 | 与profile资源窗口相同，保留年度总量 | 实际场址/内容工作及用户样本 | 每参考流 | 电表校准；状态样本；完整电表/供应商重叠图 |
| cp_supplier | platform | 云/存储/CDN/网络/认证 | 原生合同/计数及供应商LCI | 配置；原生单位；副本/缓存层；预留与可变范围；地区；交接/层；实际GB/h/请求；全部制造/使用/寿命终结/内容/用户阶段；供应商段 | 匹配实际原生单位及配置/质量。存储1GB小时包=sum(预留字节*小时)/10^9；传输1GB包=匹配实测字节/10^9。区分预留/使用容量及完整或不重叠基线/可变模型。追踪实际固定/移动/卫星接入、全部生命周期或明确缺口，不展开已含段 | h; Item(s); octet; GB | 逐月及供应商/配置改变 | 全部profile资源窗口及零使用基线 | 实际有界供应段 | 每参考流 | 原生账单/计数及精确阶段/网段/副本矩阵 |
| cp_content | content | 原创/直播/修订/编码/无障碍/软件 | 真实原项目/直播/供应记录 | 内容/直播/版本/源内容；原项目/活动/修订日期；实际采集/表演/布景/摄影/照明/音频/编辑/编码/ABR/无障碍/软件；历史设备/能源/出行/场地；供应任务/原生单位；全部流式/下载/广播/实物/格式受益者；复用版本寿命/持有；日历S/驱动/未决池 | 历史自有任务先按原真实制作窗口及设备/资本/寿命终结份额建账，再作独立有限复用内容归属。直播采集/编码是匹配期限实际活动工作，不默认每接收者新母版或虚构历史寿命。直播转点播/归档时以有据守恒受益者/阶段台账处理，不重复或默认未来观看。修订/字幕/广告/编码呈现为阶段互斥实际任务，完整供应替代已含自有。内容日历持有/基线进入calendar_pool_reconciliation；未知历史/寿命/正分配是完整生命周期阻断缺口。 | Item(s); h; kWh; kg; person-km | 每活动/项目/版本及受益者改变 | 原制作/活动与内容服务日历分开 | 实际内容制作及全部受益者 | 每参考流 | 项目/活动/供应LCI/设备/能源及分配台账 |
| cp_assets | assets; user | 各硬件/寿命终结队列 | 实物登记及实际处理记录 | 唯一ID/配置；实测库存Item(s)/kg；实际投入/退出；时间片/库存变化；持续持有证明；总寿命小时；kg/Item(s)；全部用途；供应阶段；寿命终结模式；退役/存储/处理质量日期 | 按实际库存变化片与半开观测持有交集，含闲置/关机/维修。不用假设年末库存乘整年。按配置实测质量，集成设备/组件互斥。实际退役台账区别于模型生命周期寿命终结，每队列/阶段仅一模式。额外实际主机/接入设备须独立具体原子卡，不用混合设备选择行 | Item(s); kg; h | 每次投入/退出/库存变化及年度核对 | 实际资源窗口及有日期寿命证据 | 供应包之外实际平台/内容/用户设备 | 每参考流 | 登记；实际称重/规格及寿命；退役/贮存/处理平衡 |
| cp_capital | assets | 初始货运/安装及寿命终结运输 | 货运单/安装/收集记录 | 阶段/队列；原生LCI/方式；实际载荷/路线/km/返程；包装范围；配置任务/小时/工具/能源；实际人员/乘员；供应覆盖；资产phi；寿命终结模式/日期/跨期 | 要求完整供应商交付/安装/寿命终结运输覆盖或实测不重叠原生阶段。同一阶段道路吨公里与车辆公里、安装任务与工时互斥；任务/小时须精确配置服务LCI。按关联队列capital_attribution；年度维修仍用cp_support | tkm; vehicle-km; person-km; Item(s); h; kg; km | 每次交付/安装/运输 | 初始阶段可在观测前；明确寿命终结事件/日期桥接 | 供应商未覆盖关联资产/队列阶段 | 每参考流 | 载荷/路线/乘员与任务日志；原生单位/LCI/阶段台账 |
| cp_cooling | platform | 水/制冷剂及释放 | 全边界计量/库存/设备台账 | 水进/出/存；密度/水分数；蒸发/漂滴；物种；设备+库存气体期初/末；散装/预充设备入；带充设备出；外运回收产品/废物；内部转移；混合物分数 | 用实际数据闭合全边界水和已安装+仓储制冷剂平衡。内部充注/回收转移抵消。出厂预充进入库存但不再作为第二散装购入；带充退出与散装回收出口不同。直接释放与外部处理分开。未知残差未决，不默认蒸发或固定泄漏率 | kg; m3; h | 每事件及月度/年度库存闭合 | 相同资源窗口，期初/末按确切日期 | 仅实际水冷/R410A系统；其他化学品/物种另设卡 | 每参考流 | 计量；密度/组分；维修/称重及预充/退出记录；守恒检查 |
| cp_fuel | platform | 柴油及燃烧物种 | 燃料库存/计量及烟气/发动机记录 | 期初/进/出/期末kg；实际测试/负荷/小时；各物种实测质量或因子；控制/发动机范围；上游已含排放 分批燃料碳源与碳含量、各来源氧化及捕集量、净排放测量边界、净排放中化石份额及依据。 | 核对实际燃烧柴油及测试/停机运行。各直接物种采用实测排放或适用物种因子乘实际燃料一次；不把碳质量直接当CO2e或重复上游发电 按来源核对各股净排放与同边界总量。 | kg; h | 每次燃料/运行事件及年度闭合 | 相同资源窗口 | 仅实际柴油发电机 | 每参考流 | 燃料质量平衡；烟气/发动机/控制特定证据 |
| cp_support | support | 办公/管理/维修 | 有日期供应/工作/出行记录 | 任务/配置；计算小时；办公电力；实际维修方式/人员/km/乘员；供应包含；全部支持功能 | 以完整驱动把实际支持归属内容/平台/用户功能。维修人员公里保留实际乘员/路线，绝不替代初始资本货运。自有与供应商完整阶段互斥 | h; kWh; person-km | 逐月及事件 | 相同profile资源窗口 | 可归属视频发行/支持活动 | 每参考流 | 工作/出行和供应记录；完整共享台账 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| profile_denominator | video_service | 只选一个同质profile/内容/质量范围。ACCEPTED_MEDIA：U=D_media_seconds/3600，D按media_time_accounting累计接收端可用验收视频时间线，不是墙钟、渲染/注意观看、权益或整片数。AVAILABILITY：明确真实有限原生约定期限/日历及容量/权益/受众；各真实实例i的U_i=与观测范围相交并集有效承诺供给区间/有据日历基准的完整原生期限实际时长_i。仅同一真实期限/日历约定及同质质量/容量内U=sum U_i，不把月/年/活动通行证/不同权益都当等价1，不把所有月份强改固定天数。一个承诺的别名/登录并集去重，真实独立服务另计。闲置/无播放及运行故障在承诺有效时保留，真实有日期合同暂停/取消区别于故障/退款。匿名/开放服务采用真实具名发行/频道可用实例及受众/容量，不虚构每观众许可。另存实测运行可用/质量。profile不因同Count而相加/比较。固定video_service保持1 Item(s)。归一须U有限>0，零/未知验收媒体保留全部资源且无成功媒体小时结果；真实正可用服务仍可按自身profile报告。 | cp_function；media_time_accounting；真实条款/区间/期限与质量 | 仅所选profile的兼容正U | unsd-cpc30-video; rfc9317-media; itu-l1410-2024 |
| media_time_accounting | ACCEPTED_MEDIA及质量台账 | 按实际请求会话/接收端/视角及有据交付epoch，将验收分段/帧的媒体时间戳/时基/版本和全部必需解码/音频/无障碍依赖映射到可用半开视频时间区间。实际时基转秒，同时间线的重试/分段/ABR呈现及同步音频/字幕/元数据重叠并集，不相加音视频时长或构成一个承诺呈现的立体双眼。真实独立承诺摄像视角/接收流仅在声明边界下可另计，重复镜像/预览不默认额外单位。D=sum(所选质量层各并集长度)，须完整性/解码证据或明确限定接收样本。低于品质、无效或未知区间在相关队列/日历池中保留失败/降质资源，不能藏入无证其他产出桶或将缺质量默认为成功。实际新请求重播/交付epoch可增加新供给可用区间，无新流供给的缓冲重读不增加。重置/跳转/不连续留日志，不补齐缺失时间。未证接收功能验收的推测预取/缓存填充不增D，资源全留。已交付但未呈现可用媒体仍是交付，不是观看。媒体秒、墙钟、倍速、暂停/卡顿、直播延迟及实际呈现/后台/静音/显示另记：2倍播放不使接收时间线翻倍，暂停/卡顿不加新媒体，直播延迟不等于额外内容。无另证真人注意/看完未知。广告/预告仅按boundary_advertising声明profile及匹配资源计，不能把其时长膨胀主内容U。 | cp_function; receiver/manifest/timestamp/quality logs | D_media_seconds，非观看/墙钟 | rfc9317-media; rfc9111-cache |
| scope_matching | 固定video_service外全部清单 | 归一前声明所选profile及result_kind=complete_cohort或period_throughput。ACCEPTED_MEDIA完整队列须每提交会话/请求成员有据验收/真实失败/取消/期限终止，报告截点本身不等于失败/结案。含完整匹配期限全部实际直接工作、后续重试及兑现功能必需支持，其须完成或由有据兼容完整清单覆盖全部范围。任一在制/开放必需支持阻止完整生命周期，仅用有界部分/期间或另标估算情景，不虚构未来产出资源。按calendar_pool_reconciliation加请求前/间日历S份额。记录期初/末在制/缓冲/缓存/权益/支持及跨年桥接，不用一年资源除多年产出。period_throughput采用同期间完整归属资源及同期间媒体U，仅吞吐均值，不是全队列/会话生命周期。AVAILABILITY匹配资源/日历及真实期限/质量，保留无播放/闲置/失败；完整期限/队列声明须真实期限闭合及必需支持覆盖，否则声明有界比例期间结果。适用时保留完整年度/日历基本资源/产出/使用报告，含零媒体。历史内容先用原制作窗口，再以完整实际声明服务S有据归属内容复用。必需用户解码/呈现/DRM/无障碍/支持在主口径，可选无关后续另列，不能借此排承诺功能。 | cp_function；全部功能/事件/日历/义务台账 | 匹配profile资源及年度/队列结果 | itu-l1410-2024; rfc9317-media |
| calendar_pool_reconciliation | 所选流视频profile；共享发行内容/内容/ICT日历资源 | 独立声明有限日历制作/服务范围S及真实起止、全部互斥持有/服务时间片，以视频发行/保留/预留记录支持；不必为一个日历年，也不能缩为请求活动时间。对每资源/阶段池p，包含S内首次请求前及请求间全部实际持有：content_attribution的初始内容视频制作发行服务当量、预留资本/容量、存储/副本/缓存、待机/电力及支持。直接请求工作另列以免重复。以该池完整有据物理驱动及基线（如可归属预留/容量时间或持续存储/可用服务）分到互斥已跟踪请求队列/实际可用实例及实际其他兼容产出/功能；仅活动字节/时间不能去掉基线。每池每时间片Q_total_p=sum(各队列Q_assigned_p)+Q_other_outputs_p+Q_unresolved_p。记录驱动、份额、单位及边界，使每份资源恰计一次，并将时间片台账汇总回完整S池。有证其他产出须真实功能所有者和驱动证据，不是无法解释目标负担的桶。对所选实际服务队列/profile，将其日历分配量（即使早于请求进入）加上不重叠直接事件及声明交付后资源，再以所选profile的U归一一次。零产出池及无证/零驱动分配保留明确未决量，绝不虚构未来交付、强制年度、仅对活动窗口重归一或丢弃闲置库存。任何目标相关池缺少有据正归属或存在未决量时，即使所选profile的U>0，完整生命周期交付归一仍不可用；披露缺口，仅允许清楚有界部分/期间结果。 | cp_function；cp_content；真实日历S；完整基线/资源/驱动台账；全部队列/其他产出ID | normalize_service前守恒日历池及匹配互斥队列资源总量 | itu-l1410-2024 |
| normalize_service | video_service之外全部清单行 | 每参考交换=已归属Q_scope除以所选功能profile、品质及结果口径对应的U，不再次施加共享或寿命份额。固定video_service保持1 Item(s)，绝不分配/除数。U无效/零时归一不可用/人工复核，不删除年度/闲置/失败负担或生成零影响服务。每单位标记不将期间吞吐均值提升为完整队列生命周期，也不将可用期限结果等同媒体小时。 | profile_denominator的U；已归属Q_scope | 每1 Item(s)所选功能profile、品质及结果口径的数量（完整队列、有界期间或实际可用期限按已声明范围） | itu-l1410-2024 |
| asset_attribution | 全部设备投入及硬件废物流 | 实际库存变化分为互不重叠片j。a=max(实际持有进入,资源窗口开始)；b=min(实际持有退出,资源窗口结束)，持续持有有证据则用窗口末。overlap_h=max(0,b-a)。原始投入当量=q_stock,j*overlap_h/L_h，总日历寿命有限正且有据并兼容已知年龄，含闲置/关机/维修。仅累加不重叠窗口，不重复重叠队列窗口。默认模型寿命终结用相同phi及实测kg/Item(s)，kg库存不变，完整处理/保留分数仅一次。实际退役质量/日期/贮存/处理台账另存。明确论证实际寿命终结模型使用匹配范围内事件，替代而不叠加相同供应/模型寿命终结。自有/供应/总成组件互斥，之后物理分配和归一各一次。 | cp_assets；实际日期/库存；实测质量；L_h；寿命终结模式 | 日期有据的原始设备/寿命终结当量 | itu-l1410-2024 |
| content_attribution | video_production, package_artwork, video_encoding, software_creation及相关自有制作资源；video_revision | 每制作任务归入实际初始版本/软件队列或实际当期更新，阶段不重叠。自有初始制作先构建完整历史任务清单：实测原项目能源/工作，其设备制造/寿命终结/资本阶段按真实制作窗口、设备寿命及共享归属，再把完整任务清单作为q_complete_cohort。不可把这些历史制作资产又算为当前视频发行运行资产。两个寿命因子针对不同对象（制作设备服务、后续内容视频制作发行服务），各仅一次。初始原始年度内容阶段当量=q_complete_cohort*实际发布/持有版本片overlap_h/有据内容总寿命小时，再施加尚未应用下载/流式/实物发行/格式/渠道分配。不用无限寿命、虚构终身观众/媒体交付数或已有内容零负担。核对已知年龄/撤回及更新替代，避免初始任务+自有工作或每呈现重复创作。当期更新资源在匹配范围观测，不乘初始版本寿命份额；实质新版可采用另有据新队列。其他寿命方法须有明确有据分母及敏感性，历史数据不足保留缺口。随后allocation_partition及normalize_service各一次。 | cp_content；内容阶段日期/寿命/复用及供应商图 | 内容制作资源当量与实际更新资源 | itu-l1410-2024 |
| live_content_attribution | video_production, video_revision, video_encoding及实际直播资源 | 实际直播制作/捕获/编码/场地/出行/能源/设备服务按真实活动/准备收尾窗口盘查，含失败与未播工作；设备先按该真实窗口与自身寿命归属一次。不要再以虚构内容寿命对同次纯直播工作摊第二次。活动与点播/归档/其他渠道共享时先按完整有据受益者及阶段分配，实际复用内容另建有据版本/有限寿命或闭合受益者池；原始制作/素材不重复，不能用假想未来观看消负担。再经日历池与一次profile归一。 | cp_content; actual event/production and reuse ledger | 实际活动资源及有据复用内容份额 | itu-l1410-2024; rfc9317-media |
| capital_attribution | capital_road_tkm, capital_road_vkm, capital_sea, capital_air, capital_install, capital_install_hour, capital_crew, eol_road_tkm, eol_road_vkm | 初始整阶段队列j数量乘asset_attribution的phi_j=overlap_h/L_h，不把整队列货运/任务再次乘安装件数。共享载荷/任务先按完整实测计费质量/体积/工作驱动拆一次，再按各队列phi。仅匹配LCI时原生tkm=(实际载荷kg/1000)*实际归属km；车辆公里/人员公里保留真实路线/返程/乘员范围。不默认质量/距离/乘员或工时因子。寿命终结模型阶段用相同phi；实际退役运输按匹配事件/日期及退役/贮存/货运跨期桥接，不再乘phi。完整供应/处理运输排除重叠自有阶段。随后物理分配/归一一次；维修仍是cp_support观测期资源。 | cp_capital；队列phi/原生阶段 | 原生单位资本与寿命终结阶段当量 | itu-l1410-2024 |
| water_balance | cooling_water, cooling_blowdown, water_vapour, water_drift | 按纯水kg基准，总释放=期初水+外部水入-期末水-外部液体/其他水出。体积采用实际有限正密度乘[0,1]有限水质量分数；kg水保持相同质量基准。分别按实测/有据观测确定蒸汽和漂滴，闭合其他物流/贮水及化学品所含水。负值/不明残差为错误/复核，不自动蒸发。废水处理不是直接向空气排水。 | cp_cooling；贮存/密度/组分及释放 | 分别记录纯水质量流 | itu-l1410-2024 |
| refrigerant_release | r410a_input, recovered_r410a, waste_r410a, hfc32_air, hfc125_air | 对已安装设备+仓储全边界：释放=期初含量+外部散装入+预充设备入-期末含量-外运回收产品/废物-带充设备出-其他有据外出。设备与仓储充注/回收内部转移抵消。出厂预充不重复散装购入，带充退出不重复回收出口。物种s质量=全释放*实际释放混合物分数_s；分数有限非负<=1，全部真实组分合计1并有不确定性。不暗自归一消除缺失组分，有分馏时不默认泄漏组分等于出厂配比。其他真实物种另设原子卡。外部再生/销毁排放不是现场泄漏。 | cp_cooling；完整库存/设备/组分台账 | 按释放物种记录真实化学质量 | itu-l1410-2024 |
| combustion_species | diesel_co2, diesel_nox, diesel_pm25 | 各直接物种质量为实测烟气质量或实际燃烧柴油*适用发动机/负荷/控制特定kg物种/kg柴油因子，仅一次。保留测试/停机燃料；因子不确定性/单位及任何碳转CO2证据必需。不虚构通用燃烧因子或重复上游发电排放。 化石 CO2 行仅接收化石源净排放。按来源核算实际氧化为 CO2 的化石碳，折算后仅扣一次同源捕集量。实测量或因子已限定化石净排放时直接采用。对混合净烟气，以净 CO2 总质量乘有证据的净排放化石份额（0 至 1），生物源另列。不得直接套用燃料混配比、再次扣除捕集或重复分配。 | cp_fuel；实际燃烧及物种证据 | 分别记录直接排放质量 | itu-l1410-2024 |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | 证据 |
| --- | --- | --- | --- |
| dq_function | 功能profile及年度/队列结果 | 参考限定、所选profile/同质期限/质量、媒体时基/接收验收或可用权益及U完整。媒体/墙钟/播放/观看不混，零播放可用服务保留。年度报告含全部资源、接受媒体/权益/实际用户状态、失败/在制/闲置和守恒基线；未决相关池或未闭合成员/必需支持阻止完整生命周期。 | cp_function; profile_denominator; media_time_accounting; scope_matching; calendar_pool_reconciliation |
| dq_resources | 视频质量/轨/广告/视角 | 核对清单/版本/分段时基、必需轨及可用解码证据，重复码率/音视频轨不增媒体时长。真实多视角、重播epoch、广告/预告/主内容、前后台/显示状态分别限定；不推真人注意。 | cp_function; actual manifest/receiver/quality and resource evidence |
| dq_content | 内容/软件制作 | 内容初始/更新/格式/渠道阶段不重叠，已有内容不自动零。有据寿命/复用/撤回匹配实际版本年龄和持有，历史资源缺失/预测寿命不确定须敏感性。 | cp_content；供应商/项目及版本台账 |
| dq_hardware | 设备/资本/寿命终结 | 实际库存变化时间片、实测质量、总日历寿命及阶段覆盖支持硬件/货运/安装/寿命终结量。空日期交集允许零重叠，实际进入/退出日期须有序。模型寿命废物区别于实际处理及贮存跨期。 | cp_assets；cp_capital；实际登记/货运/处理 |
| dq_supplier | 供应商/用户重叠 | 各阶段一个所有者/原生单位且明确已含资源；完整服务替代其已含硬件/电力/内容/用户/寿命终结，未覆盖段保留缺口。保留固定容量及实际接收解码/呈现/必需支持在主口径，可选后续另列，未知真人观看明确披露。 | cp_supplier；cp_energy；完整供应商矩阵 |
| dq_identity | 身份/数量不确定性 | 参考及未验证流身份在直接确认前保留缺口。Count/能量支持不代表服务适用或科学批准。不虚构全类别数量/寿命/观看速率，具体研究须披露实测量、不确定性、校准与代表性。 | manifest缺口；实际记录及canonical之外身份回执 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| validation_profile | 须唯一profile、同质实际期限/质量及正U；ACCEPTED_MEDIA的媒体小时不同墙钟或观看，AVAILABILITY不把月/年/不同权益当等价1；固定video_service为1 Item(s)。完整队列须每成员真实终局及必需支持完成或兼容完整清单覆盖，截点不是失败。开放成员/义务或相关未决池仅可报有界部分/期间或另标估算情景，不虚构未来产出。 | unsd-cpc30-video; itu-l1410-2024; rfc9317-media |
| validation_conservation | 核对资源/版本、接收者/分段/重复计数、队列跨期桥接、供应阶段矩阵、完整共享驱动、calendar_pool_reconciliation等式及库存/水/物种平衡。即使所选profile的U为正，相关未决日历池也阻止完整生命周期交付结果；无证其他产出桶不得隐藏目标适用基线。不把传输两端或已含供应/总成阶段相加。 | itu-l1410-2024; rfc9317-media; rfc9111-cache |
| validation_numeric | 所有数量、日期/时长、功率、载荷、计数、寿命、权重、密度和因子须有限；数量/权重非负；全部所用分母U,L_h,真实完整原生期限时长,媒体时基转换,共享驱动总量,转换密度或强度计数严格正。分数有限且[0,1]，完整物种/去向混合合计1。无效负残差、缺测量、单位/时间范围不匹配或未知分母均错误/人工复核。空日期交集可为零，不删除有效年度/闲置资源。 | itu-l1410-2024; rfc9317-media; rfc9111-cache |
| validation_scope | 实际额外设备/燃料/化学品/媒介及组分均设具体原子交换，遗漏须有证据，不因示例清单默认不存在。官方低压流仅用于实际兼容终端供电。不虚构UUID、范围、通用强度、观看完成或科学批准。 | itu-l1410-2024; rfc9317-media; rfc9111-cache |
| verify_fossil_origin | 缺少化石来源证据时将化石 CO2 数量标为未解决，不得把未分源总量全部记为化石排放。 | itu-l1410-2024; rfc9317-media; rfc9111-cache |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 含必需内容/ICT/用户/支持生命周期的特定profile流视频内容清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅匹配profile、内容/直播范围、质量、接收端/期限、时间钟及实际服务/使用/日历范围 |
| excluded_use | 未限定每观众/节目/字节影响、真人注意声明、不同可用/媒体小时比较或漏必需支持 |
| required_metadata | 全部参考限定及规范profile规则；完整日历/队列/权益/质量台账；原创/直播/用户/供应阶段分配 |
| required_quality_disclosure | 未知接收/注意、质量/时基/样本覆盖；历史/直播/供应缺口、未决池及期限/支持闭合；数量/寿命/质量不确定 |
| update_trigger | profile/权益/日历期限/质量/直播内容/ABR/广告/视角/无障碍、供应/设备/能源/使用或证据改变 |

## 11. 数据来源

| Source id | Type | Reference | 用途 |
| --- | --- | --- | --- |
| unsd-cpc30-video | official_guidance | UNSD CPC3.0 Explanatory Notes30June2025,printed441,84331/84332; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整互联网流视频数据类别及邻近下载边界，无默认品质/格式/LCA因子 |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),7.2.2.4,7.2.3.5,7.3.3.9; https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 适用时年度服务、真实使用、ICT/用户/服务生命周期及物理分配；媒体/期限、历史/直播内容和日历/队列公式为需实际记录作者方法，不是规定视频因子 |
| rfc9111-cache | standard | IETF RFC9111 HTTP Caching,June2022,3.3–3.4,4.3.3; https://www.rfc-editor.org/rfc/rfc9111.txt | 部分/组合响应、验证符和304，不推缓存命中生命周期零或观看 |
| rfc9317-media | standard | IETF RFC9317 Operational Considerations for Streaming Media,October2022,1.1–1.2,3.4,4.4,5.1–5.2,5.4; https://www.rfc-editor.org/rfc/rfc9317.txt | 流式/端点/直播/点播、缓存/预取/截断、自适应呈现/轨及广告插入；高码率技术例不限制类别或提供能耗/观看因子 |
