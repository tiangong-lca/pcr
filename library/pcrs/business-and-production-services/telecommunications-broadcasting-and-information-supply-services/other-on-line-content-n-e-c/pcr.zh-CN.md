---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.other-on-line-content-n-e-c
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 其他未另分类在线内容

## 1. 范围与适用性

UN CPC3.0 84399包括统计或其他信息，含流新闻，以及前述未包括的其他在线内容，如贺卡、笑话、漫画、图形及地图。跨供应商、格式及免费/付费/广告支持路线覆盖这些完整实际内容功能，不限一个平台或一种文件。本类作为剩余类别须核查完整邻类定义，不是全部字节、网页或数字产品的兜底。来源：`unsd-cpc3-2025`，PDF442。

不吸收在线图书/地图集84311、报纸/期刊/邮件新闻标题/newsletter84312、目录/邮寄名单/数据库84313、明确音频/视频/软件下载或流84321–84342、在线游戏84391、在线软件84392、成人内容84393或网页搜索门户内容84394。单独地图不同于地图集/图书；统计信息明确纳入，但所供集合/数据库须对照84313评估。仅周期性、表格存储或浏览器不能决定供应产品。流新闻仍是84399明确例示，不能仅因有音视频就排除；按实际新闻信息功能及完整相邻音视频定义判断，未解决混合情形保留语义复核。区分新闻机构供应84410/84420及档案运营84520，实际采购投入/旧内容不自动为最终产品。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.other-on-line-content-n-e-c |
| classification_refs | CPC3.0 84399; `unsd-cpc3-2025` |
| covered_products | 实际剩余统计/其他信息、流新闻、贺卡、笑话、漫画、图形、地图及其他有证未另分类内容功能 |
| excluded_products | 按完整特定8431–84394注释归属的产品、独立新闻机构/档案/软件/平台/基础设施功能，未解决重叠须复核 |
| representative_product | 一个指定实义内容对象/集合交付、技术呈现、接收信息流窗口或同质实际内容访问期限 |
| production_route | 实际源观测/采访/美术/制图→分析/编辑/版本/修正→源站/缓存/邮件/信息流/网络→声明实际端点/呈现/访问；必需支持及实体生命周期 |
| market_state | 声明供应功能下实际内容范围/版本/权益/质量及端点或信息流窗口 |


## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一种profile_object_delivery、profile_presentation、profile_information_stream或profile_term_access，具有一种同质内容/功能/质量范围 |
| How much | 1个画像特定Item(s)，不是一个字节/请求；D为匹配合格对象/呈现/窗口计数或实际期限等效访问 |
| How well | 确切作品/对象/集合/版本/呈现形式，统计变量/单位/期间/覆盖，地图范围/坐标参考系统/图层/分辨率/图例，贺卡/漫画/文本范围，或信息流来源/更新/时延/窗口完整性，权益/支持及端点 |
| How long or cycle | 实际对象/请求/群组及支持闭合，固定声明信息流窗口约定/时长，同质提供访问期限/日历及真实UTC边界 |
| reference_flow_link | `residual_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 剩余在线信息或内容业务，声明功能画像 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 画像/时间模式；实际供应内容及特定邻类评估；作品/对象/集合/版本/呈现形式/成员清单；范围/保真度/统计/地理/时间元数据；接收者/技术完整/呈现检查点；信息流/来源事件/序列/修正/窗口/时延；重复/重试/预取/缓存规则；实际权益/支持/保留闭合；同质提供窗口/期限/日历；W/群组/资源窗口；原创/更新复用/闲置池；供应商/客户端/呈现/可选人使用及寿命/去向缺口 |

各限定信息须在元数据或等效包字段声明。已核验计数仅建立计量尺度，不建立本剩余内容产品身份，不使一幅地图等于一张统计表，也不证明人阅读。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| profile_object_delivery | residual_service | 物品数量 | Item(s) | 一个完整声明实义内容对象或集合/版本/呈现形式在指定技术端点接收。D按实际重复政策计唯一合格对象版本范围接收者完整事件，不计文件/瓦片/单元格/请求。声明集合内必需文本/图像/图层/数据/元数据/权益资源须完整且可兑现承诺功能；仅HTML外壳、预览、链接或SMTP交接不足。统计结果/表须变量/单位/期间/覆盖，地图须范围/坐标参考系统/比例尺或分辨率/图层/图例，或确切贺卡/笑话/漫画/图形对象。母集合及分格/瓦片/单元格不能计作等效输出；部分范围为不同声明功能。接收不是渲染或人阅读。 |
| profile_presentation | residual_service | 物品数量 | Item(s) | 明确扩展：一个声明内容对象/版本，在指定客户端视区/表示/质量检查点实际技术呈现，具全部承诺必需图层/资源及权益。D计具证唯一合格呈现终局，仅网络接收、打开页面或曝光/像素不足。声明地图视区/缩放/范围/图层及图形/文本完整性，不将一个视区称整个底层全球数据集或地图集。交付及必需客户端渲染计一次。任意后续滚动、打印、分析或人阅读/注意为另具证情景，绝不推断或作为等效输出。 |
| profile_information_stream | residual_service | 物品数量 | Item(s) | 一个流新闻/其他信息指定接收者信息流窗口，满足完整来源覆盖、更新/修正序列、端点及时延/新鲜度谓词。声明同质信息流/功能/窗口时长/日历约定及实际UTC起止；D计唯一完整观测合格接收者窗口，不计事件/包/字节，不将部分窗口分数当完整窗口。按实际出版者/事件记录及客户端接收验证必需源条目和修正。仅当明确承诺连续覆盖/就绪功能且来源/接收覆盖有证、无缺失必需更新时，无新事件窗口才可合格；未知来源状态不是零新闻。失败/不完整窗口保留分子，不默默丢弃。实际音视频新闻声明必需轨道/时间戳/质量，不仅因格式排除84399，邻类适用仍按供应功能评估。不推断人消费。 |
| profile_term_access | residual_service | 物品数量 | Item(s) | 条件性一个实际内容访问/就绪期限，具有相同内容范围/目录、权益、席位/容量/质量及同质所售期限/日历定义。不自动为目录/数据库、独立版权许可或完整消费。D=Σ同权益合格W区间并集/具有真实UTC端点的实际提供期限时长。不混月/年为等量1，不固定365日年；同种约定内自然日历差异保留。纳入有效预留闲置/中断及到期必需支持，不替换为正常运行时长或假定交付。分子匹配合格W区间及归属原创/更新份额，不以完整合同资源除部分D。 |
| event_temporal_modes | 对象、呈现及信息流窗口群组 | 画像特定计数 | Item(s) | 选择complete_cohort或period_throughput。完整C含W内启动的全部准入合格请求/窗口或明确有限群体，含失败/零输出尝试；D用其全部期间自身合格完整量，分子为匹配全部期间原创/更新/准备/持有/交付/客户端及必需支持。各成员须真实具证终局及全部承诺必需支持/保留闭合；截止/披露不是成功/失败或履约。未知/开放/删失终局或未闭合支持仅可部分/期间/情景结果。同W吞吐仅同W资源清单及完整量，附期初转入/期末转出/在制/失败工作桥，并标为部分期间比，不称完整每请求生命周期。绝不年度分子除多期D。 |
| measurement_identity | 全部内容功能 | 范围/版本/质量层 | Item(s) | 每数据集一种画像、实际实义内容族/对象/集合/版次/版本/呈现形式及同质质量/端点/窗口/期限范围。统计、地图、贺卡、笑话、漫画、图形及流新闻窗口不是一个相加计数。仅有实际信息/保真度证据时声明等效变体，格式相似或共同计数不足。源集合/数据库/输入图层与最终供应对象不同。同承诺终局重试/范围/缓存/替代格式副本去重而保留全部工作。不作母对象加部分、交付转呈现、访问转消费或时长转阅读换算，除非另有具证功能及分母。 |
| measurement_units | 实际流量及电力 | 物理量 | GB; kWh | 1GB=10^9字节，GiB=2^30字节，1字节=8位。保留原接口/协议层/上下行/头部/压缩/重试/复位，缓存填充/刷新及路径副本为工作，不是唯一输出。存储GB月、供应商任务及平方公里测图是实际范围下不同原生投入，不是内容计数。实际交流终端须电压/地域/组合，原生MJ1、kWh3.6换算一次。不采用通用千瓦时每GB/页/地图/新闻窗口或字节转阅读因子，不重复设备/设施/电网/发电机能量。 |


## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际剩余内容功能、实义对象或信息流、权益/质量/端点及所选画像/资源窗口 |
| starting_condition_role | 关联原创/更新及实际交付/接收生命周期的前景信息/内容供应 |
| product_classification_scope | CPC3.0 84399 |
| recursive_input_rule | 实际采购同类内容按作品/版本/阶段范围仅入一次，不重创原创或重复供应商/自有工作 |
| upstream_dataset_requirement | 实际源观测/采访/美术/制图及处理、原生平台/存储/内容分发/邮件/接入、实体资产/公用工程/运输及匹配寿命终结 |
| disclosure | 剩余及特定类别评估、确切内容/保真度/信息流/窗口或期限、历史作品/复用/闲置池、供应商/客户端/必需支持及可选使用、实体及履约缺口 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_residual` | 完整未另分类范围 | 保留全部UN例示，含流新闻。按图书/地图集、期刊/邮件标题/newsletter、数据库/目录、特定音频/视频/软件、游戏、成人及门户定义核对实际供应内容。表格或地图格式、更新频率或音视频形态本身不是绝对排除/纳入测试。保留未解决语义重叠，不虚构普遍分类法。同一实际功能/阶段不得在备选适用方法下重复计两个最终输出；真实不同输出须明确分段及一次完整资源分配。 | `unsd-cpc3-2025` |
| `boundary_creation` | 来源及原创/更新内容 | 纳入实际统计观测/采购/整理/分析、来源验证、采访/编辑/修正、美术/文本/排版及制图测量/图层处理/设计。追溯来源范围/质量/期间/地域及许可，采购数据库/图层/新闻机构投入不消除创作或决定最终分类。历史原创/增量B_c先按真实制作窗口计量、有日期资产存量/日历寿命/寿命终结/出行建立，再分配全部受益者/产品/版本。旧/免费/许可内容不为零，也不按每访问重创完整原创。 | `itu-l1410-2024` |
| `boundary_technical` | 标识、变体及交付工作 | 条件性NewsML-G2持续新闻作品/版本/呈现形式及DCAT数据集/分发/服务概念支持元数据区分，不作CPC分类或强制实施。分离源信息、其较低保真图形/呈现形式、访问URL及实际接收者事件。按归属纳入实际源/源站/接口/邮件/缓存、副本/刷新、失败/重试/损坏/预取/机器人/广告及零输出工作。通过实际自有记录或兼容供应商生命周期纳入可归属发布/渲染/信息流软件创作、更新/安全及运营，不将相同共享流水线重复作多个原创清单。缓存/304/HTTP/SMTP或链接不是完整对象/窗口/呈现或人阅读，缓存命中不为零负担。 | `iptc-newsml-g2-235`; `w3c-dcat3-2024`; `rfc9111-2022` |
| `boundary_support` | 必需支持及可选下游使用 | 主范围含声明功能内权益、实际承诺端点/呈现/信息流覆盖、必需元数据/图层及必需修正/保留/帮助。完整群组要求实际终局及这些义务履约，即使在初次传输后。供应商LCI可替代已实际履约支持的资源证据，绝不建立履约本身或将未来预测支持变为已完成事实。合理设备寿命/建模实体寿命终结是不同清单约定，不是支持闭合证明。任意后续阅读、解释、打印、分析或用户工作为明确具证扩展，不推断理解或生产率。 | `itu-l1410-2024` |
| `boundary_pools` | 请求前/请求间及闲置池 | 纳入持有来源/作品/呈现形式、仓库、存储/缓存刷新、信息流可用、权益/安全/控制及预留零使用容量。按完整有据物理/内容/预留时长权重，将各互斥日历池划分至实际群组/权益、其他功能及明确未完成/未来/未解决桶。即使变量活动为零，归属基线在D前进入单位分子一次；未解决实质剩余阻断完整声明，不以虚构未来副本/窗口或无限内容寿命消除。 | `itu-l1410-2024` |
| `boundary_supply` | 供应商及实际实体路线 | 选兼容完整来源/内容/处理/平台/存储/内容分发/邮件/接入资源生命周期，或有凭据互斥阶段，保留原生单位、闲置、实际供应商义务及客户端端点。完整包仅替代一次内含自有资本/能耗/制冷/网络/支持/寿命终结，不替代实际履约证明。实际遗漏设备/源采集材料/燃料/化学品/废物/污染物/介质均须独立原子卡。实际释放不论许可均入平衡，未知数量/介质保留缺口，不作零/淡水。不固定内容重量/寿命/复用/能耗因子，不自动计避免介质/出行/回收收益。 | `itu-l1410-2024` |


## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `creation` | 原创信息、采访、美术及制图 | required | 实际原创/采购及增量内容群组 | 前景或兼容供应商生命周期 | 每参考流 |
| `preparation` | 分析、编辑核查及内容准备 | required | 实际统计/图形/地图/新闻处理及修正 | 前景或兼容供应商生命周期 | 每参考流 |
| `delivery` | 实际对象及信息流交付 | required | 实际内容供应、端点及访问画像 | 前景或兼容供应商生命周期 | 每参考流 |
| `client` | 实际接收及声明内容呈现 | required | 与对象/信息流/扩展/访问画像一致的实际端点 | 前景或兼容供应商生命周期 | 每参考流 |
| `facilities` | 设施、冷却及维护 | conditional | 实际可归属办公/站点及未含供应商供应的自有冷却/供电 | 前景或兼容供应商生命周期 | 每参考流 |
| `retirement` | 匹配内容系统实体退役 | conditional | 未已含供应生命周期的实际自有资产/阶段去向 | 前景或兼容供应商生命周期 | 每参考流 |

### 过程：原创信息、采访、美术及制图 (`creation`)

#### 输入

##### 产品流

###### 剩余在线内容创作电力 (`creation_electricity`)

真实创作/业务/支持窗口实际交流终端用电，无重叠分时/模式计量纳入可归属待机/闲置/制冷/供电损耗一次；calc_energy。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_creation_electricity)
  - 上限：max(H_creation_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 creation_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 信息及图形制作工作站 (`creator_workstation`)

实际统计/制图/编辑/设计工作站，不按软件角色各增电脑。 用实际资源窗口实测存量及有据日历寿命；calc_assets。

- 选定流：信息及图形制作工作站
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 信息采访便携式电脑 (`reporter_laptop`)

实际独立采访/整理设备及内容份额。 用实际资源窗口实测存量及有据日历寿命；calc_assets。

- 选定流：信息采访便携式电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 数字美术绘图板 (`drawing_tablet`)

实际独立贺卡/漫画/图形输入设备，不对全部内容强制。 用实际资源窗口实测存量及有据日历寿命；calc_assets。

- 选定流：数字美术绘图板
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 数字新闻及信息照相机 (`news_camera`)

实际独立新闻或图形/地图源图像采集，排除已含手机相机。 用实际资源窗口实测存量及有据日历寿命；calc_assets。

- 选定流：数字新闻及信息照相机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 全球卫星导航系统制图测量接收机 (`survey_receiver`)

条件性实际地图实地测量仪器，不按每地图普遍配置。 用实际资源窗口实测存量及有据日历寿命；calc_assets。

- 选定流：全球卫星导航系统制图测量接收机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 许可统计源数据集供应业务 (`statistical_source`)

一个实际源数据集/版本，具观测期间、变量/单位/覆盖及上游采集/处理生命周期。源数据库投入不自动将最终产品变为84313；calc_content。

- 选定流：许可统计源数据集供应业务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`

###### 许可制图矢量图层供应业务 (`cartographic_source`)

一个实际图层/版本，具地理范围、坐标/参考系统、要素/分辨率及源生命周期，不将每图层当最终完整地图；calc_content。

- 选定流：许可制图矢量图层供应业务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`

###### 许可新闻稿供应业务 (`news_manuscript`)

实际有标识新闻作品/版本及权益，含采访/编辑生命周期，新闻机构供应可为上游而不成第二个最终84399输出；calc_content。

- 选定流：许可新闻稿供应业务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`

###### 许可新闻照片供应业务 (`news_photo`)

实际图像/版本及上游制作，与稿件及自有相机工作分开；calc_content。

- 选定流：许可新闻照片供应业务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`

###### 许可贺卡插图供应业务 (`card_artwork`)

实际有标识美术作品/版本/权益，原创加更新分配，不将许可费视为零负担；calc_content。

- 选定流：许可贺卡插图供应业务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`

###### 许可漫画作品供应业务 (`cartoon_artwork`)

实际有标识漫画条/分格集合/版本，具有完整作品范围，不将分格及母作品计作等效输出；calc_content。

- 选定流：许可漫画作品供应业务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`

###### 许可笑话文本供应业务 (`joke_text`)

实际有标识幽默作品/版本及权益，不是全部文本类型的通用组合；calc_content。

- 选定流：许可笑话文本供应业务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`

###### 航空制图测量业务 (`aerial_survey`)

仅实际供应商原生测图面积，具分辨率/地域/测量期间及完整任务生命周期。不采用通用面积能耗因子，也不强制全部地图航空测量；calc_sources。

- 选定流：航空制图测量业务
- 流属性/单位：测量面积 / km2
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_sources`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_aerial_survey)
  - 上限：max(H_aerial_survey)
  - 单位：km2
  - 基准：每参考流，按 qa_matched_records 独立核对 aerial_survey
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 铁路旅客运输业务 (`creation_rail`)

实际可归属采集/采访/创作行程，不按每对象一趟；calc_transport。

- 选定流：铁路旅客运输业务
- 流属性/单位：旅客距离 / passenger-km
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：`itu-l1410-2024`

###### 小客车运输业务 (`creation_road`)

实际动力/乘员/路线，不重复完整运输加内含燃料；calc_transport。

- 选定流：小客车运输业务
- 流属性/单位：车辆里程 / vehicle-km
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_creation_road)
  - 上限：max(H_creation_road)
  - 单位：vehicle-km
  - 基准：每参考流，按 qa_matched_records 独立核对 creation_road
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：分析、编辑核查及内容准备 (`preparation`)

#### 输入

##### 产品流

###### 在线信息准备电力 (`preparation_electricity`)

真实创作/业务/支持窗口实际交流终端用电，无重叠分时/模式计量纳入可归属待机/闲置/制冷/供电损耗一次；calc_energy。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_preparation_electricity)
  - 上限：max(H_preparation_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 preparation_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 在线信息处理服务器 (`preparation_server`)

实际分析/制图/渲染/验证/封装硬件，共享软件角色不增加实体服务器。 用实际资源窗口实测存量及有据日历寿命；calc_assets。

- 选定流：在线信息处理服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_preparation_server)
  - 上限：max(H_preparation_server)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 preparation_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 在线源内容存储设备 (`preparation_storage`)

实际独立内容/源/呈现形式存储，不重复完整服务器总成已含硬盘。 用实际资源窗口实测存量及有据日历寿命；calc_assets。

- 选定流：在线源内容存储设备
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 预留信息处理虚拟机业务 (`reserved_compute`)

实际内容分析/渲染原生实例小时/配置/地域，含闲置及失败工作。完整供应商供应替换内含硬件/供电/制冷/寿命终结；calc_sources。

- 选定流：预留信息处理虚拟机业务
- 流属性/单位：实例预留时长 / instance-h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_sources`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_reserved_compute)
  - 上限：max(H_reserved_compute)
  - 单位：instance-h
  - 基准：每参考流，按 qa_matched_records 独立核对 reserved_compute
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：实际对象及信息流交付 (`delivery`)

#### 输入

##### 产品流

###### 剩余在线内容交付电力 (`delivery_electricity`)

真实创作/业务/支持窗口实际交流终端用电，无重叠分时/模式计量纳入可归属待机/闲置/制冷/供电损耗一次；calc_energy。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_delivery_electricity)
  - 上限：max(H_delivery_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 delivery_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 在线内容源站服务器 (`origin_server`)

实际独立源站/访问/权益/信息流服务器，不重复准备服务器角色。 用实际资源窗口实测存量及有据日历寿命；calc_assets。

- 选定流：在线内容源站服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 在线内容缓存服务器 (`cache_server`)

完整内容分发网络包以外实际独立边缘/镜像缓存。 用实际资源窗口实测存量及有据日历寿命；calc_assets。

- 选定流：在线内容缓存服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cache_server)
  - 上限：max(H_cache_server)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 cache_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 在线内容站点路由器 (`delivery_router`)

完整供应网络范围以外实际自有网络设备。 用实际资源窗口实测存量及有据日历寿命；calc_assets。

- 选定流：在线内容站点路由器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 在线内容站点以太网电缆 (`site_cable`)

实际实体在役电缆配置及长度，不是路线距离。 用实际资源窗口实测存量及有据日历寿命；calc_assets。

- 选定流：在线内容站点以太网电缆
- 流属性/单位：长度 / m
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 托管内容对象存储业务 (`hosted_storage`)

实际原生存储GB月，具等级/副本/保留及真实日历/部分月约定，不是传输GB；calc_sources。

- 选定流：托管内容对象存储业务
- 流属性/单位：存储数据时长 / GB-month
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_sources`
- 来源：`itu-l1410-2024`

###### 内容分发网络信息内容交付业务 (`cdn_delivery`)

实际原生出口GB/协议层/地域，具请求/缓存填充/闲置生命周期。源站/内容分发传输不是最终接收者对象/信息流完成；calc_sources。

- 选定流：内容分发网络信息内容交付业务
- 流属性/单位：数据量 / GB
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_sources`
- 来源：`itu-l1410-2024`

###### 预留信息发布及信息流平台业务 (`reserved_platform`)

实际原生平台小时/容量，含零输出就绪及必需支持，具有完整或互斥供应商生命周期；calc_sources。

- 选定流：预留信息发布及信息流平台业务
- 流属性/单位：平台预留时长 / h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_sources`
- 来源：`itu-l1410-2024`

###### 贺卡邮件传输执行业务 (`mail_execution`)

实际供应商原生邮件尝试/重试及指定载荷范围，通知/链接/SMTP接受不自动等于完整贺卡接收；calc_sources。

- 选定流：贺卡邮件传输执行业务
- 流属性/单位：执行次数 / execution
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_sources`
- 来源：`itu-l1410-2024`

###### 在线信息互联网转接传输业务 (`transit`)

重叠内容分发/托管/接入覆盖以外实际原生转接，不将路径副本相加为唯一内容；calc_sources。

- 选定流：在线信息互联网转接传输业务
- 流属性/单位：数据量 / GB
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_sources`
- 来源：`itu-l1410-2024`

###### 在线信息互联网链路预留业务 (`reserved_link`)

实际链路小时及端点/带宽/质量，保留预留闲置并与完整网络业务互斥；calc_sources。

- 选定流：在线信息互联网链路预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_sources`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 剩余在线信息或内容业务，声明功能画像 (`residual_service`)

一种所选完整实义对象交付、声明技术呈现扩展、信息流窗口或同质实际访问期限；画像及内容族为不同功能。

- 选定流：剩余在线信息或内容业务，声明功能画像
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 采集协议：`cp_function`
- 来源：`unsd-cpc3-2025`; `itu-l1410-2024`

##### 废物流

##### 基本流

### 过程：实际接收及声明内容呈现 (`client`)

#### 输入

##### 产品流

###### 在线信息客户端电力 (`client_electricity`)

真实创作/业务/支持窗口实际交流终端用电，无重叠分时/模式计量纳入可归属待机/闲置/制冷/供电损耗一次；calc_energy。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_client_electricity)
  - 上限：max(H_client_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 client_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 在线内容接收台式电脑 (`client_desktop`)

实际声明技术接收/呈现，不假定人阅读。 用实际资源窗口实测存量及有据日历寿命；calc_assets。

- 选定流：在线内容接收台式电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 在线内容接收便携式电脑 (`client_laptop`)

实际客户端及相对其他/离线使用的实测内容份额。 用实际资源窗口实测存量及有据日历寿命；calc_assets。

- 选定流：在线内容接收便携式电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 在线内容接收智能手机 (`client_phone`)

实际移动或固定无线局域网端点及正确真实接入路线。 用实际资源窗口实测存量及有据日历寿命；calc_assets。

- 选定流：在线内容接收智能手机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 在线内容接收平板电脑 (`client_tablet`)

实际兼容平板及呈现范围。 用实际资源窗口实测存量及有据日历寿命；calc_assets。

- 选定流：在线内容接收平板电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 在线信息接口接收服务器 (`machine_client`)

实际机器/信息流/数据接收者，不假定人阅读。 用实际资源窗口实测存量及有据日历寿命；calc_assets。

- 选定流：在线信息接口接收服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 在线内容场所路由器 (`client_router`)

完整接入生命周期以外实际客户设备，不按每对象一台完整路由器。 用实际资源窗口实测存量及有据日历寿命；calc_assets。

- 选定流：在线内容场所路由器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 在线内容固定互联网接入预留业务 (`fixed_access`)

实际连接小时/等级/路线/生命周期，具有有理由内容份额及闲置基线；完整接入替换内含客户设备/网络/寿命终结；calc_sources。

- 选定流：在线内容固定互联网接入预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_sources`
- 来源：`itu-l1410-2024`

###### 在线内容移动数据传输业务 (`mobile_access`)

实际原生移动GB/接口/协议层/质量及生命周期，不是额度或内容消费计数；calc_sources。

- 选定流：在线内容移动数据传输业务
- 流属性/单位：数据量 / GB
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_sources`
- 来源：`itu-l1410-2024`

###### 在线内容移动接入预留业务 (`mobile_reservation`)

条件性原生接入小时，保留预留覆盖/容量/就绪，与完整移动数据生命周期互斥；calc_sources。

- 选定流：在线内容移动接入预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_sources`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：设施、冷却及维护 (`facilities`)

#### 输入

##### 产品流

###### 在线内容设施结构钢 (`site_steel`)

实际设施结构净存量，不重复完整建筑。 用实际资源窗口实测存量及有据日历寿命；calc_assets。

- 选定流：在线内容设施结构钢
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 在线内容基础混凝土 (`site_concrete`)

实际可归属基础净存量。 用实际资源窗口实测存量及有据日历寿命；calc_assets。

- 选定流：在线内容基础混凝土
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 固定式铅酸备用蓄电池 (`backup_battery`)

仅实际铅酸备用体系/净存量，其他化学体系须不同卡片。 用实际资源窗口实测存量及有据日历寿命；calc_assets。

- 选定流：固定式铅酸备用蓄电池
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 轻型商用车辆运输业务 (`maintenance_transport`)

分别记录实际初始资产部署、观测期间维护及回收阶段；calc_transport。

- 选定流：轻型商用车辆运输业务
- 流属性/单位：车辆里程 / vehicle-km
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：`itu-l1410-2024`

###### 柴油 (`backup_diesel`)

由燃料平衡确定实际备用发电机柴油，与采购发电电力互斥；calc_utilities。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_backup_diesel)
  - 上限：max(H_backup_diesel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 backup_diesel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 在线内容冷却自来水 (`cooling_water`)

实际外部补充水，保留完整溶液质量及有据水组分分数；calc_cooling。

- 选定流：在线内容冷却自来水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_water)
  - 上限：max(H_cooling_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 1,1,1,2-四氟乙烷制冷剂（R134a） (`r134a_input`)

仅单独采购散装R134a补充，或有独立证据且未含设备LCI的设备阶段充注。完整设备LCI已含工厂预充仅为内含库存带入，不再作为本卡散装投入。其他制冷剂须不同卡片；calc_cooling。

- 选定流：1,1,1,2-四氟乙烷制冷剂（R134a）
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`epa-refrigerant-2020`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 回收可用R134a制冷剂 (`r134a_product`)

仅具有可用规格及接收方证据的外部转移产品，替代废物分类仅计一次，不自动计避免生产收益；calc_cooling。

- 选定流：回收可用R134a制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`epa-refrigerant-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_product)
  - 上限：max(H_r134a_product)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_product
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

###### 送外部处理的冷却排污废水 (`cooling_blowdown`)

仅转送明确外部废水处理的废溶液，直接环境排放不是本废物流；calc_cooling。

- 选定流：送外部处理的冷却排污废水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_blowdown)
  - 上限：max(H_cooling_blowdown)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_blowdown
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送回收的废R134a制冷剂 (`r134a_waste`)

实际外部送回收废物批次，不与可用返还产品或内部回收同批重复；calc_cooling。

- 选定流：送回收的废R134a制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`epa-refrigerant-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_waste)
  - 上限：max(H_r134a_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 向空气排放的化石二氧化碳 (`combustion_co2`)

实际向空气化石燃烧，采用测量或有据燃料碳平衡；44/12为二氧化碳/碳质量化学计量推导，不是ITU排放因子；calc_utilities。

- 选定流：向空气排放的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_combustion_co2)
  - 上限：max(H_combustion_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 combustion_co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却向空气排放的水蒸气 (`water_vapour`)

实际向空气水组分蒸发，与夹带液态飘水分开；calc_cooling。

- 选定流：冷却向空气排放的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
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

###### 冷却飘水向空气排放的液态水 (`water_drift`)

实际飘水水组分千克进入空气，溶质须实际独立基本流卡，不隐藏于水质量；calc_cooling。

- 选定流：冷却飘水向空气排放的液态水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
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

###### 冷却向地表淡水排放的液态水 (`water_discharge`)

按有证实际直接向地表淡水排放的水组分千克计，不论许可/合规状态，含未获准或意外释放。适用时另记合规信息。未知数量或受纳介质保持明确未解决释放/平衡缺口，绝不视为零或自动归入本淡水流。其他受纳水体及实际溶质/污染物须独立基本流卡，外送废水处理转移仍为废物流；calc_cooling。

- 选定流：冷却向地表淡水排放的液态水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_discharge)
  - 上限：max(H_water_discharge)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_discharge
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 向空气排放的1,1,1,2-四氟乙烷（R134a） (`r134a_air`)

完整设备加钢瓶边界实际测量/平衡得到的R134a向空气释放；calc_cooling。

- 选定流：向空气排放的1,1,1,2-四氟乙烷（R134a）
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`epa-refrigerant-2020`

### 过程：匹配内容系统实体退役 (`retirement`)

#### 输入

##### 产品流

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 退役信息及图形制作工作站 (`retired_creator_workstation`)

匹配实际实体资产/群组、实测原生质量及一个一致模型/事件去向模式；calc_retirement。

- 选定流：退役信息及图形制作工作站
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_creator_workstation)
  - 上限：max(H_retired_creator_workstation)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_creator_workstation
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役信息采访便携式电脑 (`retired_reporter_laptop`)

匹配实际实体资产/群组、实测原生质量及一个一致模型/事件去向模式；calc_retirement。

- 选定流：退役信息采访便携式电脑
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_reporter_laptop)
  - 上限：max(H_retired_reporter_laptop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_reporter_laptop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役数字美术绘图板 (`retired_drawing_tablet`)

匹配实际实体资产/群组、实测原生质量及一个一致模型/事件去向模式；calc_retirement。

- 选定流：退役数字美术绘图板
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_drawing_tablet)
  - 上限：max(H_retired_drawing_tablet)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_drawing_tablet
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役数字新闻及信息照相机 (`retired_news_camera`)

匹配实际实体资产/群组、实测原生质量及一个一致模型/事件去向模式；calc_retirement。

- 选定流：退役数字新闻及信息照相机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_news_camera)
  - 上限：max(H_retired_news_camera)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_news_camera
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役全球卫星导航系统制图测量接收机 (`retired_survey_receiver`)

匹配实际实体资产/群组、实测原生质量及一个一致模型/事件去向模式；calc_retirement。

- 选定流：退役全球卫星导航系统制图测量接收机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_survey_receiver)
  - 上限：max(H_retired_survey_receiver)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_survey_receiver
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线信息处理服务器 (`retired_preparation_server`)

匹配实际实体资产/群组、实测原生质量及一个一致模型/事件去向模式；calc_retirement。

- 选定流：退役在线信息处理服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_preparation_server)
  - 上限：max(H_retired_preparation_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_preparation_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线源内容存储设备 (`retired_preparation_storage`)

匹配实际实体资产/群组、实测原生质量及一个一致模型/事件去向模式；calc_retirement。

- 选定流：退役在线源内容存储设备
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_preparation_storage)
  - 上限：max(H_retired_preparation_storage)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_preparation_storage
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线内容源站服务器 (`retired_origin_server`)

匹配实际实体资产/群组、实测原生质量及一个一致模型/事件去向模式；calc_retirement。

- 选定流：退役在线内容源站服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_origin_server)
  - 上限：max(H_retired_origin_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_origin_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线内容缓存服务器 (`retired_cache_server`)

匹配实际实体资产/群组、实测原生质量及一个一致模型/事件去向模式；calc_retirement。

- 选定流：退役在线内容缓存服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_cache_server)
  - 上限：max(H_retired_cache_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_cache_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线内容站点路由器 (`retired_delivery_router`)

匹配实际实体资产/群组、实测原生质量及一个一致模型/事件去向模式；calc_retirement。

- 选定流：退役在线内容站点路由器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_delivery_router)
  - 上限：max(H_retired_delivery_router)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_delivery_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线内容站点以太网电缆 (`retired_site_cable`)

匹配实际实体资产/群组、实测原生质量及一个一致模型/事件去向模式；calc_retirement。

- 选定流：退役在线内容站点以太网电缆
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_site_cable)
  - 上限：max(H_retired_site_cable)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_site_cable
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线内容接收台式电脑 (`retired_client_desktop`)

匹配实际实体资产/群组、实测原生质量及一个一致模型/事件去向模式；calc_retirement。

- 选定流：退役在线内容接收台式电脑
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_client_desktop)
  - 上限：max(H_retired_client_desktop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_client_desktop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线内容接收便携式电脑 (`retired_client_laptop`)

匹配实际实体资产/群组、实测原生质量及一个一致模型/事件去向模式；calc_retirement。

- 选定流：退役在线内容接收便携式电脑
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_client_laptop)
  - 上限：max(H_retired_client_laptop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_client_laptop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线内容接收智能手机 (`retired_client_phone`)

匹配实际实体资产/群组、实测原生质量及一个一致模型/事件去向模式；calc_retirement。

- 选定流：退役在线内容接收智能手机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_client_phone)
  - 上限：max(H_retired_client_phone)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_client_phone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线内容接收平板电脑 (`retired_client_tablet`)

匹配实际实体资产/群组、实测原生质量及一个一致模型/事件去向模式；calc_retirement。

- 选定流：退役在线内容接收平板电脑
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_client_tablet)
  - 上限：max(H_retired_client_tablet)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_client_tablet
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线信息接口接收服务器 (`retired_machine_client`)

匹配实际实体资产/群组、实测原生质量及一个一致模型/事件去向模式；calc_retirement。

- 选定流：退役在线信息接口接收服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_machine_client)
  - 上限：max(H_retired_machine_client)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_machine_client
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线内容场所路由器 (`retired_client_router`)

匹配实际实体资产/群组、实测原生质量及一个一致模型/事件去向模式；calc_retirement。

- 选定流：退役在线内容场所路由器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_client_router)
  - 上限：max(H_retired_client_router)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_client_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线内容设施结构钢 (`retired_site_steel`)

匹配实际实体资产/群组、实测原生质量及一个一致模型/事件去向模式；calc_retirement。

- 选定流：退役在线内容设施结构钢
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_site_steel)
  - 上限：max(H_retired_site_steel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_site_steel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役在线内容基础混凝土 (`retired_site_concrete`)

匹配实际实体资产/群组、实测原生质量及一个一致模型/事件去向模式；calc_retirement。

- 选定流：退役在线内容基础混凝土
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_site_concrete)
  - 上限：max(H_retired_site_concrete)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_site_concrete
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役固定式铅酸备用蓄电池 (`retired_backup_battery`)

匹配实际实体资产/群组、实测原生质量及一个一致模型/事件去向模式；calc_retirement。

- 选定流：退役固定式铅酸备用蓄电池
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_backup_battery)
  - 上限：max(H_retired_backup_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_backup_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流


## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocation_content` | 原创/更新/来源及复用 | 优先专用作品/来源/版本记录。历史B_c为复用前完整实际采集/采访/美术/制图/分析/编辑/支持实体清单。资源至作品及作品至产品/版本/受益者划分分别按自己的完整总量应用一次，最终合并归属仅除匹配D一次。内容复用不是硬件寿命。采购完整来源/作品替代相同自有创作，不重复相加。费用、单元格、像素、瓦片、文件大小或点击不是默认创作投入/环境因子，有理由代理须不确定性/敏感性。 | `itu-l1410-2024` |
| `allocation_pools` | 就绪、失败交付及持有 | 按完整有据权重将全部来源/内容/副本/刷新/信息流/就绪/权益/控制/闲置日历池划分至全部实际请求/窗口/访问群组、其他功能及明确未完成/未来/未解决桶。变量使用为零仍使归属基线进入单位分子一次，保留可归属失败/重试/预取/机器人/广告工作，不计完整输出。不仅按成功字节分配，不虚构未来读者/副本/新闻消纳资源。 | `itu-l1410-2024`; `rfc9111-2022` |
| `allocation_lifecycle` | 供应商、客户端及实体去向 | 完整供应商资源仅替代一次所含资本/能耗/制冷/网络/软件/支持/寿命终结，不替代实际履约证据。客户端接收/呈现及可选人使用份额按实际情景相对全部其他/离线工作分配，不默认设备等于读者。实体资本用实际日历交集/寿命，与内容复用分离。同一资产/阶段模型生命周期寿命终结及实测期处置为一致备选模式，绝不叠加，删除内容或权益到期不是实体退役。不自动计避免印刷/出行/回收/生产率收益。 | `itu-l1410-2024` |


## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_function` | delivery; client | 对象、呈现、信息流窗口或访问终局 | 合同/内容清单及源/客户端/权益/支持日志 | 实际供应类别/画像/模式；作品/对象/集合/成员/版本/呈现形式；统计变量/单位/期间/覆盖/质量；地图范围/坐标参考系统/图层/分辨率/图例；确切文本/贺卡/漫画/图形范围；接收者/端点/检查点；来源/信息流事件/修正序列及实际完整窗口/时延；重复/重试/缓存/预取/部分资源；呈现视区/质量；相同提供期限/席位/目录/日历及W/UTC；全部准入尝试含失败/开放/删失；各真实终局及必需支持/保留闭合；D | 验证承诺端点完整实义集合及确切元数据/保真度，不仅HTML/链接/SMTP/HTTP。将信息流必需源事件/修正与实际客户端接收及完整观测窗口核对，零事件须真实覆盖证据。呈现须实际渲染器/视区证据，不表示人阅读。完整群组须真实成员终局及实际必需支持闭合，供应商LCI/预测/截止不能替代。访问W并集采用一种同质期限定义 | Item(s); 实际日历时长 | 逐请求/对象/状态/更新/窗口/支持/期限事件 | 真实来源/创作及所选画像窗口：完整全部期间群组、部分同W比或合格访问区间；披露抽样/缺口 | 全部所选来源/作品/画像及实际供应商/自有/接收者资源 | 每参考流 | 原始内容/来源/履约日志、校准记录、完整供应商/池/群组核对及不确定性 |
| `cp_content` | creation; preparation; delivery | 来源/原创/增量内容及复用 | 来源/作品/版本及有日期制作记录 | 源供应商/采集方法/期间/地域/单位/不确定性；原始及整理/分析/图形输出；地图测量/图层/坐标参考系统/范围/分辨率；新闻作品/修正；文本/美术/漫画/贺卡成员；原创/增量内容及发布软件制作窗口/计量/资产日期/寿命/寿命终结/出行；上游供应生命周期及实际采购；全部产品/版本/受益者/权重 | 先按实际历史创作日期及实际源采集/处理范围建立原创/增量B_c，再分配作品复用一次。数据库/新闻机构/地图图层来源不是最终实义身份，也不因许可为零。实际采购作品/业务履约须记录，不仅模型LCI。分离完整采购创作及相同自有工作，投入/费用元数据不是排放或能量单位 | Item(s); effort-h; 源物理单位 | 逐原创/来源/更新/复用及真实创作窗口 | 真实来源/创作及所选画像窗口：完整全部期间群组、部分同W比或合格访问区间；披露抽样/缺口 | 全部所选来源/作品/画像及实际供应商/自有/接收者资源 | 每参考流 | 原始内容/来源/履约日志、校准记录、完整供应商/池/群组核对及不确定性 |
| `cp_energy` | creation; preparation; delivery; client | 实际创作/服务器/客户端/设施电力 | 校准分时/模式及资源记录 | 资源/站点/设备/交流供应；真实历史创作或所选画像窗口；分时千瓦时/模式时长/群体；源处理/渲染/信息流/客户端/充电/制冷/备用范围；完整持有/闲置/刷新/预取/失败池、全部受益者及份额 | 核对无重叠设备/站点/电网/发电机/供应商计量及代表性实际模式。历史来源/创作能量在复用前用实际窗口，不用当前交付W。纳入完整固定/变量/客户端开销及闲置，不只成功请求CPU或额定功率 | kWh; h | 真实资源窗口内分时/模式/季节 | 真实来源/创作及所选画像窗口：完整全部期间群组、部分同W比或合格访问区间；披露抽样/缺口 | 全部所选来源/作品/画像及实际供应商/自有/接收者资源 | 每参考流 | 原始内容/来源/履约日志、校准记录、完整供应商/池/群组核对及不确定性 |
| `cp_assets` | creation; preparation; delivery; client; facilities | 实体存量、日历寿命及份额 | 资产/配置/群组/工程记录 | 资产/型号/总成；原生Item(s)/千克/实体米；实际安装/退役/持有及互斥存量变化片；实际历史制作或画像资源窗口；在役日历交集T/有据寿命L；供应商/组成范围及全部受益者份额 | 核对在役/复用/租赁实体存量、总成及共享角色。日历含关机/睡眠/闲置，不用活跃小时/历史年龄。历史B_c硬件因子在内容复用前用实际源窗口，后续删除内容不使资产退役。模型设备寿命/寿命终结是清单约定，不证明必需供应商支持已实际发生 | Item(s); kg; m; 日历时长 | 逐存量变化及实际源/业务窗口 | 真实来源/创作及所选画像窗口：完整全部期间群组、部分同W比或合格访问区间；披露抽样/缺口 | 全部所选来源/作品/画像及实际供应商/自有/接收者资源 | 每参考流 | 原始内容/来源/履约日志、校准记录、完整供应商/池/群组核对及不确定性 |
| `cp_sources` | creation; preparation; delivery; client | 原生来源/测量/处理/交付供应 | 供应商原始生命周期、合同、采购/交付及计数 | 具体供应商/业务/阶段/版本及实际履约来源/支持记录；原生测量平方公里及地域/分辨率/期间/任务、计算实例小时/配置、GB月等级/副本/日历、内容分发/转接GB协议层、平台/链路小时容量、邮件执行范围；实际源/资源窗口、闲置/持有/失败池及全部权重；完整/部分采集/创作/硬件/能耗/制冷/网络/客户端/支持/寿命终结 | 核验各实际原生单位及完整生命周期/阶段范围，再用完整供应资源或互斥基线/变量/阶段。实际采购测量/数据/作品及承诺接收/支持履约须独立记录，完整供应商LCI仅为资源证据，未来预测不是完成事实。保留请求前/请求间及零使用池，不由成本/面积/字节/任务等效为内容。其他原生单位须具体原子卡/证据 | km2; instance-h; GB-month; GB; h; execution | 逐实际采购/预留/使用/邮件/月及完整池 | 真实来源/创作及所选画像窗口：完整全部期间群组、部分同W比或合格访问区间；披露抽样/缺口 | 全部所选来源/作品/画像及实际供应商/自有/接收者资源 | 每参考流 | 原始内容/来源/履约日志、校准记录、完整供应商/池/群组核对及不确定性 |
| `cp_transport` | creation; facilities | 来源/创作/支持行程及实体部署/维修/回收 | 有日期行程/工单及匹配资产路线 | 阶段/日期/来源/作品/资产/群组；原生旅客/车辆距离及路线/乘员；真实历史/当前资源窗口；初始/回收全寿命路线及关联T/L；实际维修及更换部署；供应商覆盖及份额 | 实际来源/创作/支持/维修在真实窗口直接计入，不再摊销。初始资本及年度等效回收遵循关联资产/群组T/L，实际事件回收须一致制造/寿命终结模式。分离旅客/车辆距离及完整运输/内含燃料 | passenger-km; vehicle-km | 逐有日期行程/阶段 | 真实来源/创作及所选画像窗口：完整全部期间群组、部分同W比或合格访问区间；披露抽样/缺口 | 全部所选来源/作品/画像及实际供应商/自有/接收者资源 | 每参考流 | 原始内容/来源/履约日志、校准记录、完整供应商/池/群组核对及不确定性 |
| `cp_utilities` | facilities | 备用燃料及排放 | 燃料库存、发电机计量及烟气/碳证据 | 期初/收入/期末/外部转移；柴油千克；发电边界；化石碳分数/氧化率或实测烟气千克；份额 分批燃料碳源与碳含量、各来源氧化及捕集量、净排放测量边界、净排放中化石份额及依据。 各燃料批次期初期末、外部收发、燃烧设备进料表、燃前泄漏和报废的实测质量及去向、已记供应负担。 | 核对全部库存转移及实测使用，不假定排放/含碳分数。发电电力不再作为采购供应加入 按来源核对各股净排放与同边界总量。 | kg; kWh | 逐燃料/使用事件及匹配资源窗口平衡 | 真实来源/创作及所选画像窗口：完整全部期间群组、部分同W比或合格访问区间；披露抽样/缺口 | 全部所选来源/作品/画像及实际供应商/自有/接收者资源 | 每参考流 | 原始内容/来源/履约日志、校准记录、完整供应商/池/群组核对及不确定性 |
| `cp_cooling` | facilities | 水组分及化学库存 | 计量、组成/密度及整系统充注/转移记录 | 全部入口/出口/库存；溶液千克或原始立方米；实际温度/组成/密度千克每立方米；水分数；水组分千克；蒸气/飘水/排污/直接淡水及污染物；设备加钢瓶R134a期初末、单购散装及设备内含预充、设备LCI充注覆盖/缺口、设备内充注带入带出及回收散装可用/废物批次/接收者、内部回收；份额 | 一个完整设备加储存边界。立方米按有据有限正密度转溶液千克一次，再按有据有限水分数[0,1]转水千克；平衡用水组分千克，废溶液流保留全质量。设备LCI已含设备内充注仅进入库存核对，不作为第二次散装采购。各转出批次按仍含于设备的充注或单独回收散装可用/废物择一追溯，绝不两者并计。内部化学品回收/再充注相抵，不扣两次 | kg | 逐转移/维护；月度/W平衡 | 真实来源/创作及所选画像窗口：完整全部期间群组、部分同W比或合格访问区间；披露抽样/缺口 | 全部所选来源/作品/画像及实际供应商/自有/接收者资源 | 每参考流 | 原始内容/来源/履约日志、校准记录、完整供应商/池/群组核对及不确定性 |
| `cp_retirement` | retirement | 资产/群组质量及去向 | 校准净称重、群组及处理台账 | 资产/群组/型号/配置；数量或实际实体电缆米；匹配实测千克每件或千克每米；原生结构/电池千克；批量净称重；包装/内含部件；年度等效T/L或实际有日期事件；外部废物/可用/原位/未知去向分数；接收方/处理及供应商覆盖；份额 | 各废物卡匹配资产，选一个实测原生质量桥。分离建模生命周期寿命终结及实际资源窗口事件台账，并与制造/群组时间一致。未知/未回收去向不默认为收集废物或零 | kg; Item(s); 实体m; 日历时长 | 逐实测批次/事件及匹配群组 | 真实来源/创作及所选画像窗口：完整全部期间群组、部分同W比或合格访问区间；披露抽样/缺口 | 全部所选来源/作品/画像及实际供应商/自有/接收者资源 | 每参考流 | 原始内容/来源/履约日志、校准记录、完整供应商/池/群组核对及不确定性 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_function` | residual_service | D按所选同质画像及重复政策计合格唯一完整声明对象/集合交付、具证技术呈现或完全合格接收者信息流窗口。不计组成瓦片/分格/单元格/请求、不将不完整窗口分数充完整，也不推断人阅读。同质访问期限D=Σ同权益合格W区间并集/实际提供期限时长，不混月/年或固定365日。完整群组用整个准入群体含失败/零输出、全部期间完整量及匹配资源，各成员真实终局及实际必需支持须闭合；未知/开放/删失/截止/预测支持仅可部分/期间/情景。期间比用同W清单及完整量和跨期/在制桥。输出固定1Item(s)。 | cp_function | 一个声明内容功能 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `calc_content` | 实际来源/作品投入及创作资源 | 各来源/原创/增量B_c先按实际历史采集/采访/美术/制图/分析/编辑/支持计量、实体存量×真实源窗口日历T/L、出行及匹配寿命终结建立，再用业务D。资源至作品及作品至全部产品/版本/受益者划分各在完整总量上应用一次，最终合并归属/D一次。实际完整采购来源/作品及相同自有创作互斥。完整群组纳入匹配全部期间B_c/实际支持，访问按证据归作品份额至合格W，部分吞吐仅同W创作并披露历史遗漏，绝不完整生命周期。不再摊销B_c硬件或重复已覆盖当前计量。 | cp_content; cp_assets; cp_energy; cp_function | 每参考流具体作品/实体投入 | `itu-l1410-2024` |
| `calc_energy` | creation_electricity; preparation_electricity; delivery_electricity; client_electricity | 各电力行=Σ(无重叠实测分时电量×一次最终可归属份额)/D，份额前可用实测模式功率×实际群体/状态小时。采用复用前真实历史B_c窗口、全部期间完整群组/交付/支持/持有窗口、合格W访问区间或仅W部分比。完整固定/变量准备、存储/缓存/信息流/控制/失败/预取/闲置/客户端池核对全部受益者/剩余，零输出仍使归属基线入分子一次。不裁历史至当前W，不重复B_c/完整供应商/信息设备/客户端/设施或电网/发电机能量。 | cp_energy; cp_content; cp_function | 每参考流千瓦时 | `itu-l1410-2024` |
| `calc_assets` | creator_workstation; reporter_laptop; drawing_tablet; news_camera; survey_receiver; preparation_server; preparation_storage; origin_server; cache_server; delivery_router; site_cable; client_desktop; client_laptop; client_phone; client_tablet; machine_client; client_router; site_steel; site_concrete; backup_battery | 投入=Σ_s(互斥变化片s内净实体Item(s)/千克/米存量×T_s/L_s×一次最终可归属份额)/D。T_s为在役日历与真实历史来源/创作、全部期间群组/必需支持窗口、合格W访问或部分同W期间的交集；L_s为相同单位有据日历寿命。含关机/睡眠/闲置，不用历史年龄/活跃小时。核对复用/租赁/完整总成及变化，内容复用与设备寿命分离，已建B_c不再摊销。同一资产/阶段模型生命周期寿命终结及实测期处置为一致备选模式，绝不叠加，删除内容不是硬件退役。合理寿命/寿命终结清单建模绝不证明实际承诺业务支持已履约。 | cp_assets; cp_content; cp_function | 每参考流原生实体投入 | `itu-l1410-2024` |
| `calc_sources` | 实际原生来源/处理/交付/接入卡 | 各具体原生平方公里/实例小时/GB月/GB/小时/执行投入=实际匹配窗口数量×一次可归属份额/D。保留测量分辨率/范围/期间/任务、原生计算/存储/网络/平台/邮件质量/等级/副本/日历范围及完整供应商生命周期。实际来源采购及必需接收/支持履约须独立真实证据，完整供应商LCI仅替代资源证据，不替代实际闭合义务，也不将未来预测作完成事实。完整请求前/请求间持有/闲置/预留池核对全部受益者，不因零使用消除。完整包或互斥阶段，不重复内含自有资产/能耗/制冷/网络/支持/寿命终结。不由成本/面积/字节/邮件转换实义输出，其他原生单位须具体卡/证据。 | cp_sources; cp_function | 每参考流原生供应投入 | `itu-l1410-2024` |
| `calc_transport` | creation_rail; creation_road; maintenance_transport | 真实源/业务窗口实际有日期来源/创作/支持/维修行程×一次份额/D，不再乘T/L。初始资本部署用匹配全寿命路线×关联资产/群组日历T/L×份额/D，更换部署遵循更换资产。回收用匹配全寿命路线×年度等效T/L，或一致制造/实际事件寿命终结模式下实际有日期路线，不两者并计。实际返程/动员一次，原生旅客/车辆距离分开，不重复完整运输加内含燃料。 | cp_transport; cp_assets; cp_retirement; cp_function | 每参考流原生距离 | `itu-l1410-2024` |
| `calc_utilities` | backup_diesel; combustion_co2 | 燃料使用=期初+外部收入-期末-外部转出减燃前泄漏和报废量，核对实际发电机使用。柴油投入=(燃料使用+燃前损失)×一次份额/D。化石二氧化碳=(实测烟气千克或燃料千克×有据化石碳质量分数×有据氧化分数×44/12)×一次份额/D；择一方法。44/12由CO2/C分子质量平衡推导，不是有来源ITU默认排放因子。其他实际燃烧污染物须独立卡片/证据。不重复燃料加采购发电电力。 化石 CO2 行仅接收化石源净排放。按来源核算实际氧化为 CO2 的化石碳，折算后仅扣一次同源捕集量。实测量或因子已限定化石净排放时直接采用。对混合净烟气，以净 CO2 总质量乘有证据的净排放化石份额（0 至 1），生物源另列。不得直接套用燃料混配比、再次扣除捕集或重复分配。 各项按同一批次和质量基准互斥记录。燃烧因子仅适用于实际进入燃烧设备的燃料，按仪表核对。供应量含进料及燃前损失，已记供应负担不再计入。按实际去向另记泄漏或废物。实测排放与因子法择一。 | cp_utilities; cp_function | 每参考流千克 | `itu-l1410-2024` |
| `calc_cooling` | 全部冷却卡 | 对全部水入口/出口/库存，实测立方米按实际有据温度/组成密度>0转溶液千克一次，再按水组分千克=溶液千克×有据水分数[0,1]转换。水平衡：组分期初+全部组分投入=组分期末+蒸气+液态飘水+送处理排污所含水+直接水排放+其他有据水出口；全部项为千克。废溶液产品/废物数量保留全溶液千克而非仅水。记录全部实际水/污染物释放，不论许可/合规状态，含未获准或意外释放；合规另作元数据，不得移除物理平衡项。未知数量/介质保持明确未解决释放/平衡缺口，绝不视零或假定淡水去向。污染物/溶质输出及实际其他受纳水体须独立基本流卡，外送处理废水是废物转移，不是直接淡水排放。R134a释放=设备加钢瓶期初库存+全部外部收入/预充带入-期末库存-外部预充带出-废物转出-可用产品转出-其他有据外部转移。设备制造LCI已含工厂预充仅作为内含充注库存变动，绝不作第二次R134a采购；独立建模缺失充注须设备阶段无重叠证据。外部预充设备带出仅含仍在设备内充注；单独回收气体仅按可用产品或废物散装转出一次，不再计该设备带出。内部回收/再充注相抵，各物理批次仅分类一次。各实际交换×一次份额/D；负数/未闭合/未知残差保持待审，不默认损失分数/收益。 | cp_cooling; cp_function | 每参考流具体千克交换 | `itu-l1410-2024`; `epa-refrigerant-2020` |
| `calc_retirement` | retirement | 先匹配资产/群组，再选一个互斥净质量桥：直接校准批量净千克；设备Item(s)×匹配实测千克每件；实体站点电缆米×匹配实测千克每米；原生钢/混凝土/铅酸存量千克直接用。不采用固定设备重量、路线/纤芯长度替代或重复内含部件。年度等效生命周期寿命终结：Σ(净存量质量×实际资源窗口日历T/L×有据外部废物去向分数×一次份额)/D，变化片/寿命与制造相同；其建模最终去向，不是实际资源窗口处置。分离可用回收、原位/未回收及未知去向，分数核对至完整存量去向。实际有日期资源窗口退役台账仅在明确一致制造/群组/时间核对后进入，采用实测事件质量×去向×一次份额/D，不再乘T/L。绝不相加两模式或供应商已含寿命终结；实际无退役不消除建模全寿命寿命终结。处理接收方及可用/废物状态须有证据。 | cp_retirement; cp_assets; cp_function | 每参考流各匹配废物千克 | `itu-l1410-2024` |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | 证据 |
| --- | --- | --- | --- |
| quality_function | residual_service | 实际供应功能须支持剩余适用性而不吞特定邻类，保留全部UN例示含流新闻，不仅因音视频格式排除。一种同质画像/内容族/实义对象或窗口/版本/范围/保真度/质量/权益/端点/期限。统计/地图/贺卡/笑话/漫画/图形/新闻及交付/呈现/窗口/访问不可相加，不作一个字节/请求计数。等效表示须实际信息/保真度证据及匹配分母/资源分配。不推断阅读、理解或从一瓦片/视区推整幅地图。 | `unsd-cpc3-2025`; `w3c-dcat3-2024`; `iptc-newsml-g2-235` |
| quality_windows | 历史作品及实际支持闭合 | B_c在复用前用真实来源/创作计量、有日期资产/日历/寿命终结，绝不用当前交付W。完整群组含全部实际尝试及真实成员终局/支持/保留履约，完整供应商LCI仅为已履约义务资源证据，不能证明实际支持或将未来预测支持作完成。未知/开放/删失/截止仅可部分/期间/情景。合理设备寿命/模型寿命终结为不同清单约定。部分同W比保留跨期/在制桥，访问用合格W及内容份额，不以完整期限分子除部分D。必需支持在主范围，任意下游使用分开。 | `itu-l1410-2024` |
| quality_accounts | 完整池、供应商及物理平衡 | 将全部来源/作品/副本/存储/刷新/信息流/控制/闲置/预留日历池与全部群组/其他/未完成/剩余份额核对，变量使用为零仍使归属基线入单位分子一次。独立于生命周期资源模型核验实际来源采购/供应商履约、原生单位/范围及完整/组成无重叠。实测/建模/不存在/缺失分开，实际存量/寿命/原生质量/去向模式及水/化学平衡可追溯。同一资产/阶段模型寿命终结及实测期处置不叠加。全部实际释放不论许可均计，未知数量/介质为缺口，不作零/淡水。 | `itu-l1410-2024`; `epa-refrigerant-2020` |
| quality_identity | 身份及证据限度 | 官方直读类型/名称/属性/单位响应及本地完整性收据仅支持兼容UUID使用，不是新的在线认证或科学审批。计数/能量身份不建立剩余内容产品身份或通用每地图/页/新闻/GB系数。元数据/规范或已出版来源不证明实际接收/呈现/使用/支持闭合。语义分类、端点/信息流、来源/持有/供应商及物理参数缺口保持明确，未知不默认/通过。 | 官方直读证据及实际原始研究/履约记录 |


## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_function` | 参考及内容画像 | 要求固定1Item(s)、对照完整特定邻类的剩余供应功能证据及全部参考限定，一种同质画像/内容/范围/保真度/质量/端点/窗口/期限。保留全部例示含流新闻，不笼统排除音视频。验证完整对象/成员/元数据、实际技术呈现或完整接收信息流来源/修正/时延覆盖；链接/HTML/HTTP/SMTP/源站出口不足，不推断人阅读。期限访问须同质实际日历/席位/目录/质量，不混月/年或固定365日。异质类型/画像及母/部分保留不同功能/D，同一实际功能不跨分类重复。 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `validate_temporal` | 群组、履约及历史作品 | 完整群组要求各真实终局及必需支持/保留实际履约，含传输之后。完整供应商LCI或来源出版可替代资源证据，不替代实际接收/使用/支持记录，未来预测支持不是履约事实。未知/开放/删失/截止仅可部分/期间/情景，清单设备寿命/模型寿命终结另属约定。匹配全部期间分子/D或同W部分比及跨期/在制，访问合格W/内容份额。历史B_c在复用前用真实源窗口，全部请求前/请求间持有/闲置/信息流池核对全部受益者/剩余，不虚构未来输出或重复资产因子。 | `itu-l1410-2024` |
| `validate_finite` | 全部实体计算 | 原物理量有限非负，各资源/复用/水/碳/氧化/去向份额有限[0,1]且完整权重/去向核对。D、全部实际源/窗口/期限/月/年时长、有效日历寿命、实测密度/千克每件/千克每米桥、分配总量及各除数有限严格正。缺失/非有限/零负分母或无支撑单位/质量/时间/功能转换须失败或明确待审，绝不默认/通过。 | `itu-l1410-2024` |
| `validate_lifecycle` | 供应商、资产及物理平衡 | 核验兼容完整供应商资源仅替代一次且独立实际履约证明、真实资本窗口/原生质量及寿命终结模式，同一资产/阶段模型寿命终结及实测期处置绝不叠加。初始部署、实际维修及匹配回收分开。纳入全部实际水/污染物释放，不论许可，含未获准/意外，合规另记，未知数量/介质不为零或假定淡水。分离水组分千克及全溶液、蒸气/飘水/直接受纳介质及外送处理废物。整R134a设备加储存库存：设备LCI预充仅库存不作第二次散装投入，设备内带出及单独回收可用/废制冷剂互斥，内部回收相抵。负数/未闭合/未知平衡不通过，不作通用内容/GB/窗口因子、自动避免印刷/回收/生产率或科学审批。 | `itu-l1410-2024`; `epa-refrigerant-2020` |
| verify_fossil_origin | combustion_co2 | 本 PCR 自定校验规则。缺少化石来源证据时将化石 CO2 数量标为未解决，不得把未分源总量全部记为化石排放。 |  |
| verify_fuel_draw | backup_diesel | 本 PCR 自定校验规则。不得将库存差额直接当作燃烧量。核对燃料供应、设备进料和燃前损失，差额未解释时保留缺口。 |  |


## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一种声明画像的归因型剩余在线内容/信息业务 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 匹配实际剩余内容/功能、对象/窗口或期限范围/版本/保真度/质量/端点/支持及时间/生命周期边界 |
| excluded_use | 跨类型通用网页字节/请求平均，自动纳入特定邻类或排除音视频新闻，混合交付/呈现/信息流/访问/人使用功能，无支撑履约支持或完整生命周期声明 |
| required_metadata | 全部限定、分类理由、对象/成员/版本/保真度及实际接收/信息流/呈现/支持台账、画像/D/窗口、历史作品/复用/闲置池、供应商原生范围及实际实体寿命/质量/去向 |
| required_quality_disclosure | 实际/建模/部分来源/接收/支持范围，开放/删失/失败/重试/预取/缓存/闲置，实义/信息流/变体缺口，池/供应商剩余，独立清单寿命/寿命终结模型及物理平衡/UUID不确定性 |
| update_trigger | 内容分类/功能/族、来源/作品/版本/元数据/保真度/范围、接收者/窗口/质量/权益/支持，新群组/W/期限，供应商/原生单位、实体寿命/去向/分配变化 |


## 11. 数据源

| 来源标识 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes,30June2025,PDF440–443. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整84399统计/其他信息/流新闻/贺卡/笑话/漫画/图形/地图例示及完整8431–84394/新闻机构/档案邻类，不按仅格式分类 |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),§§7.2.2.4,7.2.3.5,7.3.2.3,7.3.3.1,7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT业务/物品生命周期、现实情景、日历及共享分配。对象/窗口/群组/持有/支持/来源/原生实体公式为自拟方法，不提供默认因子或实际履约证明 |
| iptc-newsml-g2-235 | standard | IPTC NewsML-G2 Specification2.35,§§2.1–2.3. https://iptc.org/std/NewsML-G2/2.35/specification/NewsML-G2-2.35-specification.html | 仅条件性新闻作品标识/呈现形式/更新版本语境，不强制实施、不作CPC分类或实际接收使用/支持证明 |
| w3c-dcat3-2024 | standard | W3C Data Catalog Vocabulary(DCAT)Version3,22August2024,§§6.6,6.8,6.9 scoped definitions. https://www.w3.org/TR/2024/REC-vocab-dcat-3-20240822/ | 数据集、不同保真度分发及访问服务元数据区别，不自动作CPC数据库分类、实际访问事件或环境因子 |
| rfc9111-2022 | standard | RFC9111 HTTP Caching,June2022,§§2,3.3–3.4,4.3.3. https://www.rfc-editor.org/rfc/rfc9111.txt | 条件性缓存/变体/部分/范围/304语义，不证明实义对象/窗口/呈现、人阅读或能耗 |
| epa-refrigerant-2020 | official_guidance | U.S.EPA Direct Fugitive Emissions from Refrigeration,Air Conditioning,Fire Suppression,and Industrial Gases,December2020,§§2.3,3.3. https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | 仅化学库存/收入/转出记录原则，实际内含充注/预充及水组分方法为自拟，不采用默认泄漏/全球变暖潜势因子 |
