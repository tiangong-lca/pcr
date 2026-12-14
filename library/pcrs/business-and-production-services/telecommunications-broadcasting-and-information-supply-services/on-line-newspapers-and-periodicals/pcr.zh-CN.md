---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.on-line-newspapers-and-periodicals
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 在线报纸和期刊

## 1. 范围与适用性

本类覆盖主内容按固定间隔更新的互联网出版物，通常为日、周或月，采用订阅或单份销售；也覆盖每日或更频繁通过邮件发送的报纸新闻标题等部分及定期newsletter。符合定期出版功能的付费、免费、广告支持、网页/应用/文件及邮件交付均纳入。定期报纸内持续更新的文章不因异步修正而被排除。数字档案运营排除至84520；区分流新闻/其他在线内容84399，以及新闻稿/照片向媒体供应84410或视听媒体供应84420。用于制作本出版物的采购新闻机构内容为上游投入，不是另一项最终84312参考输出。来源：`unsd-cpc3-2025`，PDF440、442–443。

每个数据集选择一种明确功能画像及其质量/内容/权益/端点层。订阅访问、单期权益、期号或部分交付、定期newsletter交付和人阅读是不同功能。下述画像与公式是借鉴ICT生命周期指导的自拟操作方法，不是CPC规定的环境系数，也不声称每个出版商均实施NewsML-G2或特定HTTP/邮件协议。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.on-line-newspapers-and-periodicals |
| classification_refs | CPC3.0 84312; `unsd-cpc3-2025` |
| covered_products | 定期互联网报纸/期刊及有标识部分、邮件新闻标题及定期newsletter；订阅及单份路线 |
| excluded_products | 独立数字档案运营84520；流新闻供应84399；独立新闻机构输出84410/84420；独立接入/托管及纸质报刊销售 |
| representative_product | 一项声明画像特定的出版权益或完整技术交付单位，绝非通用网页请求/阅读 |
| production_route | 采访/采购内容→编辑/期号组装/版本→权益/源站/缓存/邮件→实际接入/接收端点；一致维护及退役 |
| market_state | 声明观测窗口内实际定期出版权益、期号/部分销售或具有技术证据的newsletter/内容交付 |


## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 从profile_entitlement、profile_single、profile_issue、profile_portion或profile_newsletter选择一种功能；声明质量/期限/版本/端点 |
| How much | 1个画像特定单位；D为相应合格计数/等效计数。共同Item(s)不使异质画像可相加或互换 |
| How well | 出版者/刊名、周期、完整期或确切部分、语言/无障碍/呈现形式、修正政策、权益/用户/设备及技术完整性证据，不推断阅读 |
| How long or cycle | 实际提供订阅期限或单期权益时长；事件画像注明出版日期/版本/周期及交付窗口。明确观测日期/时区及部分期间约定 |
| reference_flow_link | `publication_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 在线报纸或期刊业务，声明功能画像 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 所选画像；刊名/出版者/周期；期号/部分/邮件/作品标识及修正/版本；内容完整性/格式/语言；期限/权益/用户及设备；观测UTC/本地边界；接收者及确切技术端点/事件谓词；失败/重试/缓存/预取处理；D；内容复用分配；供应商/网络/接收/人使用边界；日历寿命/寿命终结模式及缺口 |

各必需限定信息须在数据集元数据或等效包字段声明。业务产品UUID尚未解决，已核验计数属性/单位身份仅建立计量尺度。无独立匹配证据，不允许由授权/请求/字节/点击换算人阅读。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| profile_entitlement | publication_service | 物品数量 | Item(s) | 一个指定合格账户/席位、刊名/组合/质量层的实际期限订阅权益。期限为实际出售/提供的年/月/周或其他声明日历期限，不强制为一年。D=Σ_e duration(union(同权益同层有效区间[e]) intersect W)/duration(T_e)，T_e为该合同实际UTC端点期限；采集互斥存量/时间变化片及部分期间。采用同质期限约定、权益及组合，披露不同实际期限时长。保留预留闲置及有效合同中断；剔除生效退订后的时间，保留失败工作。会话/设备不增加席位。这是期限等效访问就绪，不是交付期数、正常运行时长或阅读。 |
| profile_single | publication_service | 物品数量 | Item(s) | 一个向指定接收者/许可接受的完整期号/版本单份权益授权，注明实际访问/保留期限。D为W内唯一合格已接受期号权益授权计数，按披露规则扣除实际撤销/退款授权。授权不是成功交付或阅读。将一致完整授权期限支撑/生命周期分配至销售授权群组；任意年度账户数不能代替一次单份销售，未来支撑未完整时不能声称完整。 |
| profile_issue | publication_service | 物品数量 | Item(s) | 一个完整有标识期号/版本/修订，在声明完成窗口交付至一个指定技术接收端点。D按预先声明重复交付政策计W内唯一期号版本接收者合格完整事件。验证全部必需资源或约定等效呈现形式，不仅HTML外壳或响应200。重试/范围片段重建一个单位，替代格式不自动增加期数，单独304不是一次新完整正文交付。不推断访问权益或人阅读。 |
| profile_portion | publication_service | 物品数量 | Item(s) | 一个指定文章、标题集合、版面或其他确切报刊部分/版本，交付至一个声明技术端点。D计W内唯一部分版本接收者合格完整事件。标题集合须注明成员/完整性及周期，不是整份报纸。不把部分及其所属完整期号加作等效输出；不同部分范围/质量分别处理。 |
| profile_newsletter | publication_service | 物品数量 | Item(s) | 一期有标识定期newsletter/标题邮件版本在一个声明接收端点完整接收。D计W内满足已声明有证据完整性谓词的唯一邮件期号版本接收者事件。注明实际范围（接收邮箱服务器、完整客户端副本或其他可检验端点）；仅源站SMTP接受/排队、追踪像素、点击、重发或打开事件既不证明该完整端点，也不证明人阅读。最终证据缺失保持未完成/未知，不假定完成。采用单次交付计数，不虚构年度权益；若选择仅SMTP交接的中间研究，须标注其不同部分功能，不声称本最终画像。 |
| event_temporal_modes | profile_issue; profile_portion; profile_newsletter | 声明事件时间模式 | Item(s) | 声明一种事件模式。complete_cohort：C为按W内完成日期选择的确切合格完整事件群组，D=count(C)；分子包含C全部期间可归属原创/增量内容制作、准备/持有、失败/重试工作、交付及声明端点/支撑范围，功能需要时包含W前后期间。W选择完整事件，不裁历史制作。period_throughput：D计W内完整事件，分子仅实际同W资源清单，含未完成/期初转入/期末转出工作；结果标为期间资源/完整事件比并披露跨期/在制存量，不称每交付项完整生命周期。绝不混合两模式、隐藏缺失历史制作或由期间比推断因果每交付负担。在完整群组、未完成/未来群组及其他受益者间核对全部共享请求前、事件间持有/缓存及闲置/预留池；报告剩余/未知分配，不默默消失或强制仅分配给成功请求。 |
| measurement_strata | all profiles | 画像特定计数 | Item(s) | 每数据集严格选一种画像/内容/质量/权益/端点/期限层。异质画像、完整期与部分、范围不匹配刊名或不同端点里程碑不能采用一个相加分母。画像特定次指标要求独立匹配群组及完整定义，分别报告。 |
| measurement_bytes | technical workload | 数据量 | GB | 1GB=10^9字节；GiB=2^30字节；1字节=8位。保留原接口/协议层/上下行/头部/复位/压缩及重试语义。源站/缓存填充/副本/验证/失败/预取流量作为实际工作量，不全部计最终出版输出；不将路径副本相加为唯一有效载荷。不采用通用千瓦时每GB或字节转阅读因子。 |
| measurement_energy | electricity cards | 净热值, 低位热值 | kWh | 仅实际交流终端，声明电压/地域/组合。原生能量MJ，关联时1kWh=3.6MJ转换一次。电表层级区分信息设备、充电、设施制冷/供电及电网/发电供应，不因服务器角色重复用电。 |


## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 声明定期出版/内容群组、权益/交付画像及观测窗口W内实际供应商/自有资源 |
| starting_condition_role | 可追溯上游内容及ICT生命周期的前景活动边界 |
| product_classification_scope | CPC3.0 84312 |
| recursive_input_rule | 同类采购期号/部分业务按确切权益/内容/阶段范围仅入一次，不递归重建或另加内含采编/托管工作 |
| upstream_dataset_requirement | 兼容采访/许可内容、设备/土建制造、实际托管/内容分发/邮件/接入、电力/公用工程、维护及匹配寿命终结处理 |
| disclosure | 所选画像、窗口/群组、内容创作/复用/修正、自有/供应商网络/接收及可选阅读边界、原生单位、闲置/分配及缺口 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_content` | 内容生命周期 | 纳入可归属采访/研究、采购稿件/照片创作、核查、编辑/排版、软件/访问运营、期号组装、修正及实际支撑/出行。将既有内容群组按有据复用/分配，在数字、印刷、档案及其他输出间关联原创及增量更新。既有/许可/免费内容不为零，不向每次访问重复计全部原创。排除阶段标为不完整，不将仅访问运营称完整出版生命周期。 | `itu-l1410-2024`; `unsd-cpc3-2025` |
| `boundary_delivery` | 全部画像 | 在可归属分子内纳入实际源站/接口/缓存/邮件/权益/存储处理、失败/重试/部分请求、预取、机器人/安全流量、缓存填充/副本及保留闲置资源，即使不构成合格输出。按完整资源分配分离合理出版工作及无关站点业务。HTTP变体/验证器支持可追溯性；缓存命中不是零生命周期负担，任何协议状态均不能单独证明全部必需出版资源或人使用。 | `rfc9111-2022`; `itu-l1410-2024` |
| `boundary_receiving` | 网络及终端 | 纳入与所选功能一致的实际交付路径及技术接收端点工作，端点为邮箱供应商时包含该阶段。访问权益采用有据实际或明确建模机会/使用情景，同时保留零使用接入/托管基线，不推定成功下载。后续人阅读/播放/滚动分开，仅在声明实测/建模时长/内容情景时纳入，并分配其他/离线使用。研究比较须匹配该边界；未测阅读既不证明零，也不证明阅读完成。 | `itu-l1410-2024` |
| `boundary_supplier` | 自有及采购系统 | 选择完整兼容托管/内容分发/邮件/接入供应商生命周期，或有凭据互斥资源/阶段组成。资本/制造、运营含闲置/制冷/供电、软件/支撑及寿命终结仅覆盖一次；账单及金额本身不是生命周期清单。供应商原生小时/实例小时/GB月/GB/执行须保留等级及范围。变量活动不能消除零使用预留订阅，不由成本、存储GB或发送尝试虚构完整输出转换。实际固定、移动及卫星接入属于真实供应商网络生命周期，不同时强制全部路线。 | `itu-l1410-2024` |
| `boundary_material` | 实际设施及去向 | 纳入实际归属办公/设施、设备制造、备用、冷却、运输/维护及匹配退役，完整供应阶段仅替代一次。下列卡片是条件性实体交换。实际使用的遗漏燃料/制冷剂/终端/化学品、污染物及受纳介质均须独立原子卡，不用通用混合流。缺失水化学、物料去向或供应商阶段保持待审，不假定为零。 | `itu-l1410-2024` |


## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `editorial` | 内容获取、采访及编辑 | required | 可归属原创内容及各修正/复用群组，自有或采购 | 前景或兼容供应商生命周期 | 每参考流 |
| `publication` | 期号组装、权益及修正运营 | required | 实际组装、账户/权益、订阅/单份销售及修订活动 | 前景或兼容供应商生命周期 | 每参考流 |
| `delivery` | 源站、缓存及邮件交付 | required | 实际自有交付资源或兼容互斥采购包 | 前景或兼容供应商生命周期 | 每参考流 |
| `receiving` | 接入网及技术接收 | required | 与所选画像一致的实际网络及接收端点；可选人使用情景分开 | 前景或兼容供应商生命周期 | 每参考流 |
| `facilities` | 设施、冷却及维护 | conditional | 实际可归属办公/站点及未含供应商供应的自有冷却/供电 | 前景或兼容供应商生命周期 | 每参考流 |
| `retirement` | 匹配资产退役及外部处理 | conditional | 未含供应商包的每项实际自有资产生命周期及去向 | 前景或兼容供应商生命周期 | 每参考流 |

### 过程：内容获取、采访及编辑 (`editorial`)

#### 输入

##### 产品流

###### 采编工作场所电力 (`editorial_electricity`)

实际交流终端用电。无重叠分时/模式电表仅计一次可归属基线、闲置、备用及制冷/供电损耗；calc_energy。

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
  - 下限：min(H_editorial_electricity)
  - 上限：max(H_editorial_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 editorial_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 采编便携式电脑 (`editorial_laptop`)

实际采访/写作/编辑设备，集成硬件仅计一次。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：采编便携式电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 采编台式电脑 (`editorial_desktop`)

实际独立编辑/排版工作站，软件角色不是另一台实体设备。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：采编台式电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 数字新闻照相机 (`editorial_camera`)

实际用于所选出版内容的独立照相机，不在手机拍摄时重复。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：数字新闻照相机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 数字采访录音机 (`editorial_recorder`)

实际独立采访录音机，不重复手机功能。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：数字采访录音机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 采编智能手机 (`editorial_phone`)

实际移动采访/采集硬件及出版份额。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：采编智能手机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 许可新闻稿供应业务 (`acquired_manuscript`)

一项有标识外部供应新闻稿/版本及许可范围，具有上游采访/采编生命周期。仅采购版权不是创作负担为零的证据；calc_content。

- 选定流：许可新闻稿供应业务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_content`
- 来源：`unsd-cpc3-2025`; `itu-l1410-2024`

###### 许可新闻照片供应业务 (`acquired_photo`)

一项有标识外部新闻照片/版本及许可范围，分离稿件及自有相机活动；calc_content。

- 选定流：许可新闻照片供应业务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_content`
- 来源：`unsd-cpc3-2025`; `itu-l1410-2024`

###### 铁路旅客运输业务 (`reporting_rail`)

实际可归属采访/采编铁路行程，注明旅客距离、等级及地域；calc_transport。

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

###### 航空旅客运输业务 (`reporting_air`)

仅实际采访航空出行，具有路线/舱位及旅客距离证据，不假定每期均有航空出行；calc_transport。

- 选定流：航空旅客运输业务
- 流属性/单位：旅客距离 / passenger-km
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：`itu-l1410-2024`

###### 小客车运输业务 (`reporting_road`)

实际采访道路车辆出行，注明动力/乘员，避免燃料加完整运输重复；calc_transport。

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
  - 下限：min(H_reporting_road)
  - 上限：max(H_reporting_road)
  - 单位：vehicle-km
  - 基准：每参考流，按 qa_matched_records 独立核对 reporting_road
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：期号组装、权益及修正运营 (`publication`)

#### 输入

##### 产品流

###### 出版制作及权益电力 (`publication_electricity`)

实际交流终端用电。无重叠分时/模式电表仅计一次可归属基线、闲置、备用及制冷/供电损耗；calc_energy。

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
  - 下限：min(H_publication_electricity)
  - 上限：max(H_publication_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 publication_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 出版制作服务器 (`production_server`)

实际自管渲染/内容管理/账户服务器，共享角色/虚拟实例不增加实体存量。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：出版制作服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 出版制作存储设备 (`production_storage`)

实际单独盘存存储总成，不重复完整服务器包已含硬盘。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：出版制作存储设备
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
  - 下限：min(H_production_storage)
  - 上限：max(H_production_storage)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 production_storage
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 在线报纸或期刊业务，声明功能画像 (`publication_service`)

严格选择一种画像：实际期限订阅权益、单期权益、完整期交付、指定部分交付或定期newsletter交付。功能及分母遵循profile_entitlement/profile_single/profile_issue/profile_portion/profile_newsletter，绝不因单位均为Item(s)而视为同一功能。

- 选定流：在线报纸或期刊业务，声明功能画像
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

### 过程：源站、缓存及邮件交付 (`delivery`)

#### 输入

##### 产品流

###### 出版源站及交付电力 (`delivery_electricity`)

实际交流终端用电。无重叠分时/模式电表仅计一次可归属基线、闲置、备用及制冷/供电损耗；calc_energy。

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

###### 出版源站服务器 (`origin_server`)

实际独立源站/接口/网页/邮件服务器硬件，不为每种协议虚构设备，不重复内容管理服务器。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：出版源站服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 出版缓存服务器 (`cache_server`)

仅实际自有边缘/应用缓存，存储副本、验证及闲置保留于资源核算。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：出版缓存服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 出版站点路由器 (`delivery_router`)

完整供应商包以外实际自有站点网络设备。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：出版站点路由器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 出版站点以太网电缆 (`site_cable`)

实际在役实体电缆长度及配置，不是数据路径距离。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：出版站点以太网电缆
- 流属性/单位：长度 / m
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 预留出版虚拟机业务 (`hosted_compute`)

供应商原生预留实例小时，明确虚拟处理器/内存/地域/等级，保留闲置。完整托管生命周期替换内含服务器/能耗/制冷/退役；calc_suppliers。

- 选定流：预留出版虚拟机业务
- 流属性/单位：实例预留时长 / instance-h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_hosted_compute)
  - 上限：max(H_hosted_compute)
  - 单位：instance-h
  - 基准：每参考流，按 qa_matched_records 独立核对 hosted_compute
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 托管出版对象存储业务 (`hosted_storage`)

原生存储GB月，明确实际日历/部分月约定、副本、保留及存储等级，不是传输GB；calc_suppliers。

- 选定流：托管出版对象存储业务
- 流属性/单位：存储数据时长 / GB-month
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 内容分发网络出版数据交付业务 (`cdn_delivery`)

实际供应商原生内容分发网络出口GB/协议层/地域。注明缓存填充/存储/请求、闲置及完整生命周期覆盖，仅在未已包含时增互斥组成；calc_suppliers。

- 选定流：内容分发网络出版数据交付业务
- 流属性/单位：数据量 / GB
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 预留newsletter交付平台业务 (`mail_platform`)

指定平台容量、发件/收件范围及原生预留小时，含零发送就绪；采用完整供应商包或互斥基线；calc_suppliers。

- 选定流：预留newsletter交付平台业务
- 流属性/单位：平台预留时长 / h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_mail_platform)
  - 上限：max(H_mail_platform)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 mail_platform
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### newsletter邮件传输执行业务 (`mail_execution`)

供应商原生实际发送执行/尝试，含失败/重试执行。这是供应商工作量，不是完整newsletter输出；排除完整平台包已含执行；calc_suppliers。

- 选定流：newsletter邮件传输执行业务
- 流属性/单位：执行次数 / execution
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_mail_execution)
  - 上限：max(H_mail_execution)
  - 单位：execution
  - 基准：每参考流，按 qa_matched_records 独立核对 mail_execution
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 出版互联网转接传输业务 (`origin_transit`)

按接口及协议层实际原生转接GB，不重复内容分发网络/原生接收副本；仅与内容分发/托管/网络包互斥时适用；calc_suppliers。

- 选定流：出版互联网转接传输业务
- 流属性/单位：数据量 / GB
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 出版互联网上行链路预留业务 (`reserved_link`)

实际预留链路小时，明确端点/带宽/可用性；保留闲置零流量基线。仅证据证明不重叠时分离变量转接；calc_suppliers。

- 选定流：出版互联网上行链路预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：接入网及技术接收 (`receiving`)

#### 输入

##### 产品流

###### 出版接收端点电力 (`receiving_electricity`)

实际交流终端用电。无重叠分时/模式电表仅计一次可归属基线、闲置、备用及制冷/供电损耗；calc_energy。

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
  - 下限：min(H_receiving_electricity)
  - 上限：max(H_receiving_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 receiving_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 出版接收便携式电脑 (`reader_laptop`)

实际技术接收/声明使用，在出版活动及其他/离线工作间分配。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：出版接收便携式电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 出版接收台式电脑 (`reader_desktop`)

实际台式接收端点，其他终端接收时不强制加入。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：出版接收台式电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 出版接收智能手机 (`reader_phone`)

实际移动或固定无线局域网接收硬件，网络类别按实际接入而非手机名称。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：出版接收智能手机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 出版接收平板电脑 (`reader_tablet`)

实际平板端点及部分接收/使用份额。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：出版接收平板电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 出版电子阅读器 (`reader_ereader`)

仅声明呈现形式实际兼容电子阅读器，不普遍假定使用电子阅读器。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：出版电子阅读器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 出版接收场所路由器 (`reader_router`)

仅未已含所选完整接入供应商生命周期的实际客户路由设备。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：出版接收场所路由器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 出版固定互联网接入预留业务 (`fixed_access`)

实际固定订户连接小时、容量/质量及技术，具有完整接入生命周期并保留基线；另证出版份额，不按每次下载重复完整连接；calc_suppliers。

- 选定流：出版固定互联网接入预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 出版移动数据传输业务 (`mobile_access`)

实际移动供应商原生数据GB及网络协议层/质量/生命周期。基线在完整供应商业务内分配或用有凭据互斥预留卡，绝不假定闲置为零；calc_suppliers。

- 选定流：出版移动数据传输业务
- 流属性/单位：数据量 / GB
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 出版移动接入预留业务 (`mobile_reservation`)

条件性原生接入小时，明确实际覆盖/容量/质量及闲置就绪；仅与完整移动传输互斥，出版字节为零时仍保留订阅基线；calc_suppliers。

- 选定流：出版移动接入预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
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

###### 出版设施结构钢 (`site_steel`)

实际设施结构净存量，不重复完整建筑。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：出版设施结构钢
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 出版基础混凝土 (`site_concrete`)

实际可归属基础净存量。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：出版基础混凝土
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

仅实际铅酸备用体系/净存量，其他化学体系须不同卡片。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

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

###### 出版冷却自来水 (`cooling_water`)

实际外部补充水，保留完整溶液质量及有据水组分分数；calc_cooling。

- 选定流：出版冷却自来水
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

仅实际获准直接向地表淡水排放、水组分千克及已知受纳介质。不同水体及实际溶质须各自卡片；calc_cooling。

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

### 过程：匹配资产退役及外部处理 (`retirement`)

#### 输入

##### 产品流

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 退役采编便携式电脑 (`retired_editorial_laptop`)

仅本匹配实体资产/群组。互斥采用实测净千克、数量×实测千克每件、实体电缆米×实测千克每米或原生材料千克；calc_retirement。

- 选定流：退役采编便携式电脑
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
  - 下限：min(H_retired_editorial_laptop)
  - 上限：max(H_retired_editorial_laptop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_editorial_laptop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役采编台式电脑 (`retired_editorial_desktop`)

仅本匹配实体资产/群组。互斥采用实测净千克、数量×实测千克每件、实体电缆米×实测千克每米或原生材料千克；calc_retirement。

- 选定流：退役采编台式电脑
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
  - 下限：min(H_retired_editorial_desktop)
  - 上限：max(H_retired_editorial_desktop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_editorial_desktop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役数字新闻照相机 (`retired_editorial_camera`)

仅本匹配实体资产/群组。互斥采用实测净千克、数量×实测千克每件、实体电缆米×实测千克每米或原生材料千克；calc_retirement。

- 选定流：退役数字新闻照相机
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
  - 下限：min(H_retired_editorial_camera)
  - 上限：max(H_retired_editorial_camera)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_editorial_camera
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役数字采访录音机 (`retired_editorial_recorder`)

仅本匹配实体资产/群组。互斥采用实测净千克、数量×实测千克每件、实体电缆米×实测千克每米或原生材料千克；calc_retirement。

- 选定流：退役数字采访录音机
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
  - 下限：min(H_retired_editorial_recorder)
  - 上限：max(H_retired_editorial_recorder)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_editorial_recorder
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役采编智能手机 (`retired_editorial_phone`)

仅本匹配实体资产/群组。互斥采用实测净千克、数量×实测千克每件、实体电缆米×实测千克每米或原生材料千克；calc_retirement。

- 选定流：退役采编智能手机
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
  - 下限：min(H_retired_editorial_phone)
  - 上限：max(H_retired_editorial_phone)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_editorial_phone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役出版制作服务器 (`retired_production_server`)

仅本匹配实体资产/群组。互斥采用实测净千克、数量×实测千克每件、实体电缆米×实测千克每米或原生材料千克；calc_retirement。

- 选定流：退役出版制作服务器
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
  - 下限：min(H_retired_production_server)
  - 上限：max(H_retired_production_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_production_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役出版制作存储设备 (`retired_production_storage`)

仅本匹配实体资产/群组。互斥采用实测净千克、数量×实测千克每件、实体电缆米×实测千克每米或原生材料千克；calc_retirement。

- 选定流：退役出版制作存储设备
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
  - 下限：min(H_retired_production_storage)
  - 上限：max(H_retired_production_storage)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_production_storage
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役出版源站服务器 (`retired_origin_server`)

仅本匹配实体资产/群组。互斥采用实测净千克、数量×实测千克每件、实体电缆米×实测千克每米或原生材料千克；calc_retirement。

- 选定流：退役出版源站服务器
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

###### 退役出版缓存服务器 (`retired_cache_server`)

仅本匹配实体资产/群组。互斥采用实测净千克、数量×实测千克每件、实体电缆米×实测千克每米或原生材料千克；calc_retirement。

- 选定流：退役出版缓存服务器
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

###### 退役出版站点路由器 (`retired_delivery_router`)

仅本匹配实体资产/群组。互斥采用实测净千克、数量×实测千克每件、实体电缆米×实测千克每米或原生材料千克；calc_retirement。

- 选定流：退役出版站点路由器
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

###### 退役出版站点以太网电缆 (`retired_site_cable`)

仅本匹配实体资产/群组。互斥采用实测净千克、数量×实测千克每件、实体电缆米×实测千克每米或原生材料千克；calc_retirement。

- 选定流：退役出版站点以太网电缆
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

###### 退役出版接收便携式电脑 (`retired_reader_laptop`)

仅本匹配实体资产/群组。互斥采用实测净千克、数量×实测千克每件、实体电缆米×实测千克每米或原生材料千克；calc_retirement。

- 选定流：退役出版接收便携式电脑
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
  - 下限：min(H_retired_reader_laptop)
  - 上限：max(H_retired_reader_laptop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_reader_laptop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役出版接收台式电脑 (`retired_reader_desktop`)

仅本匹配实体资产/群组。互斥采用实测净千克、数量×实测千克每件、实体电缆米×实测千克每米或原生材料千克；calc_retirement。

- 选定流：退役出版接收台式电脑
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
  - 下限：min(H_retired_reader_desktop)
  - 上限：max(H_retired_reader_desktop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_reader_desktop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役出版接收智能手机 (`retired_reader_phone`)

仅本匹配实体资产/群组。互斥采用实测净千克、数量×实测千克每件、实体电缆米×实测千克每米或原生材料千克；calc_retirement。

- 选定流：退役出版接收智能手机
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
  - 下限：min(H_retired_reader_phone)
  - 上限：max(H_retired_reader_phone)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_reader_phone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役出版接收平板电脑 (`retired_reader_tablet`)

仅本匹配实体资产/群组。互斥采用实测净千克、数量×实测千克每件、实体电缆米×实测千克每米或原生材料千克；calc_retirement。

- 选定流：退役出版接收平板电脑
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
  - 下限：min(H_retired_reader_tablet)
  - 上限：max(H_retired_reader_tablet)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_reader_tablet
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役出版电子阅读器 (`retired_reader_ereader`)

仅本匹配实体资产/群组。互斥采用实测净千克、数量×实测千克每件、实体电缆米×实测千克每米或原生材料千克；calc_retirement。

- 选定流：退役出版电子阅读器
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
  - 下限：min(H_retired_reader_ereader)
  - 上限：max(H_retired_reader_ereader)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_reader_ereader
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役出版接收场所路由器 (`retired_reader_router`)

仅本匹配实体资产/群组。互斥采用实测净千克、数量×实测千克每件、实体电缆米×实测千克每米或原生材料千克；calc_retirement。

- 选定流：退役出版接收场所路由器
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
  - 下限：min(H_retired_reader_router)
  - 上限：max(H_retired_reader_router)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_reader_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役出版设施结构钢 (`retired_site_steel`)

仅本匹配实体资产/群组。互斥采用实测净千克、数量×实测千克每件、实体电缆米×实测千克每米或原生材料千克；calc_retirement。

- 选定流：退役出版设施结构钢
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

###### 退役出版基础混凝土 (`retired_site_concrete`)

仅本匹配实体资产/群组。互斥采用实测净千克、数量×实测千克每件、实体电缆米×实测千克每米或原生材料千克；calc_retirement。

- 选定流：退役出版基础混凝土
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

仅本匹配实体资产/群组。互斥采用实测净千克、数量×实测千克每件、实体电缆米×实测千克每米或原生材料千克；calc_retirement。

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
| `allocation_hierarchy` | 共享采编/ICT资源 | 优先专用内容/资源记录，拆分可分离工作，再采用有理由物理驱动量及完整资源分母。分离刊名/期号/内容创作和交付，分离固定就绪与负载工作。按证据将一个资源总量分配至出版画像、其他业务、印刷/档案及未使用承诺。权重总量包括全部受益者，应用一次业务/群组份额，再除匹配D一次。仅物理关联不可得时可将收入/成本作披露敏感性备选，不作通用默认。 | `itu-l1410-2024` |
| `allocation_content` | 复用及修正内容 | 维护原创作品/版本/复用群组台账：将原创及各增量修正按有据制作投入、内容范围或其他有理由驱动量，在全部许可/印刷/数字/档案受益者间仅分配一次。分离作品标识、呈现形式及母期号/部分。相同作品原创采购与自有制作为互斥方案；许可价格不替代上游负担。未来复用总量/寿命须证据及不确定性，不假定无限复用、每下载全部重创或既有内容零负担。 | `iptc-newsml-g2-235`; `itu-l1410-2024` |
| `allocation_idle` | 基线、失败及用户设备 | 可归属失败/重试/机器人/预取/修正/缓存填充工作保留在所选业务分子，不计完整输出。按有据权益/容量/时长分配预留平台/存储/链路闲置；零流量不消除预留负担。接收设备按有理由技术接收及可选人使用份额与全部其他/离线工作分配。完整供应商包替换内含设备、能耗及退役，不相加。 | `itu-l1410-2024`; `rfc9111-2022` |
| `allocation_life` | 资本、回收及声明 | 采用观测窗口内在役日历交集，不用历史年龄或开机小时，并有据有效寿命。退役匹配相同资产/群组/时间模式及实测质量桥。内部回收化学品转移相抵，可用回收产品与废物为不同批次，不自动计回收/避免纸张/出行收益。没有单独匹配比较系统，数字出版不能声称避免一份印刷版。 | `itu-l1410-2024` |


## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_function` | publication | 画像分母及端点 | 合同、期号/版本清单及端点日志 | 画像及event_temporal_modes；所选完整群组及全部期间资源窗口或W；刊名/周期；完整期号/部分成员；作品/版本/呈现形式；接收者/权益/席位；合同期限/起止；W/时区/UTC；授权/退订/退款；缓存/范围/重试/预取/304；实际端点回执/完整性谓词；失败/未知；D | 核对唯一画像特定合同/授权/完整性台账及独立内容完整性/资源清单。去重片段/尝试/呈现形式而保留工作量。仅计声明谓词，不由HTTP/SMTP状态或点击推断完整接收/阅读 | Item(s); actual calendar time | 逐授权/变化/完整事件及窗口核对 | 完整画像特定资源窗口：合格W权益区间、完整单次授权期限、仅W期间吞吐或匹配全部期间事件群组；明确抽样/缺口 | 全部所选刊名/画像资源及实际技术端点 | 每参考流 | 原始日志、合同、校准、定义、供应商范围及核对 |
| `cp_content` | editorial; publication | 内容创作、采购及复用 | 工单、许可及原创作品/版本台账 | 作品/期号/部分/版本；作者/供应商；原创及增量；实际制作起止/窗口及历史采访/编辑/排版电表、资产在役日期/存量/寿命及其他物理投入/工时；采购稿件/照片数量/许可；全部印刷/数字/档案/复用受益者及权重；来源/生命周期；份额 | 追溯各内容创作/修正群组及全部复用范围。将采购内容关联供应商原始生命周期或明确上游缺口。投入工时为分配/活动记录，不是实体排放流，版权费不是能量单位 | Item(s); effort-h | 逐原创/更新/复用合同 | 完整画像特定资源窗口：合格W权益区间、完整单次授权期限、仅W期间吞吐或匹配全部期间事件群组；明确抽样/缺口 | 全部所选刊名/画像资源及实际技术端点 | 每参考流 | 原始日志、合同、校准、定义、供应商范围及核对 |
| `cp_energy` | editorial; publication; delivery; receiving | 用电及分配 | 校准电表/模式记录 | 资源/站点/设备/电表；交流电压/组合；分时千瓦时及模式/群体；闲置/待机/充电/制冷；供应商范围；份额/完整权重总量 | 采用无重叠分时电表层级及代表性实际模式抽样，核对站点/电网/发电机/信息设备/设施平衡；铭牌功率不是年度实测消耗 | kWh; h | 分时/季节/模式、完整适用资源窗口 | 完整画像特定资源窗口：合格W权益区间、完整单次授权期限、仅W期间吞吐或匹配全部期间事件群组；明确抽样/缺口 | 全部所选刊名/画像资源及实际技术端点 | 每参考流 | 原始日志、合同、校准、定义、供应商范围及核对 |
| `cp_assets` | editorial; publication; delivery; receiving; facilities | 物理存量及日历寿命 | 资产/配置及工程记录 | 资产/群组/型号；实际数量/净千克/实体米；总成/组成；安装/退役及画像特定实际资源窗口（含历史制作）；互斥存量变化片；日历有效寿命及证据；相应交集T；受益者/份额 | 核对实际存量及集成套件、新/复用/租赁资产，以及虚拟角色间同一实体仅一次。在役日历包含关机/睡眠/闲置；活跃使用仅作另有证据分配键 | Item(s); kg; m; calendar time | 逐存量变化、完整适用资源窗口 | 完整画像特定资源窗口：合格W权益区间、完整单次授权期限、仅W期间吞吐或匹配全部期间事件群组；明确抽样/缺口 | 全部所选刊名/画像资源及实际技术端点 | 每参考流 | 原始日志、合同、校准、定义、供应商范围及核对 |
| `cp_suppliers` | delivery; receiving | 原生供应商资源及基线 | 供应商原始清单、合同及计数 | 供应商/阶段/地域；实际原生实例小时/GB月/GB/小时/执行；实例/平台/链路/邮件/存储容量/等级/副本；原始日历月部分约定；流量协议层；尝试/失败；预留闲置；内容/能耗/资本/制冷/网络/终端/寿命终结覆盖；重叠；份额 | 按实际容量/端点及生命周期核验原生单位；选完整包或互斥基线/变量/阶段组成。保留预留零使用/失败工作。供应商采用其他原生单位时须写具体原子卡及有据转换，不强套这些示例单位 | instance-h; GB-month; GB; h; execution | 逐预留/使用/月、完整W | 完整画像特定资源窗口：合格W权益区间、完整单次授权期限、仅W期间吞吐或匹配全部期间事件群组；明确抽样/缺口 | 全部所选刊名/画像资源及实际技术端点 | 每参考流 | 原始日志、合同、校准、定义、供应商范围及核对 |
| `cp_transport` | editorial; facilities | 采访、资本部署、维修及回收 | 有日期行程、工单及匹配群组路线 | 阶段/日期/工作/资产/群组；旅客/车辆公里；实际路线/等级/乘员；资本部署/回收全寿命路线；W/日历T/L；实际年度维护及更换部署；供应商覆盖；份额 | 分离原生旅客及车辆距离。采访和实际W维修直接用观测行程；初始资本部署及年度等效回收遵循关联资产/群组日历模式。避免完整运输加内含燃料重复 | passenger-km; vehicle-km | 逐行程/阶段及寿命/群组计划 | 完整画像特定资源窗口：合格W权益区间、完整单次授权期限、仅W期间吞吐或匹配全部期间事件群组；明确抽样/缺口 | 全部所选刊名/画像资源及实际技术端点 | 每参考流 | 原始日志、合同、校准、定义、供应商范围及核对 |
| `cp_utilities` | facilities | 备用燃料及排放 | 燃料库存、发电机计量及烟气/碳证据 | 期初/收入/期末/外部转移；柴油千克；发电边界；化石碳分数/氧化率或实测烟气千克；份额 分批燃料碳源与碳含量、各来源氧化及捕集量、净排放测量边界、净排放中化石份额及依据。 各燃料批次期初期末、外部收发、燃烧设备进料表、燃前泄漏和报废的实测质量及去向、已记供应负担。 | 核对全部库存转移及实测使用，不假定排放/含碳分数。发电电力不再作为采购供应加入 按来源核对各股净排放与同边界总量。 | kg; kWh | 逐燃料/使用事件及W平衡 | 完整画像特定资源窗口：合格W权益区间、完整单次授权期限、仅W期间吞吐或匹配全部期间事件群组；明确抽样/缺口 | 全部所选刊名/画像资源及实际技术端点 | 每参考流 | 原始日志、合同、校准、定义、供应商范围及核对 |
| `cp_cooling` | facilities | 水组分及化学库存 | 计量、组成/密度及整系统充注/转移记录 | 全部入口/出口/库存；溶液千克或原始立方米；实际温度/组成/密度千克每立方米；水分数；水组分千克；蒸气/飘水/排污/直接淡水及污染物；设备加钢瓶R134a期初末、单购散装及设备内含预充、设备LCI充注覆盖/缺口、设备内充注带入带出及回收散装可用/废物批次/接收者、内部回收；份额 | 一个完整设备加储存边界。立方米按有据有限正密度转溶液千克一次，再按有据有限水分数[0,1]转水千克；平衡用水组分千克，废溶液流保留全质量。设备LCI已含设备内充注仅进入库存核对，不作为第二次散装采购。各转出批次按仍含于设备的充注或单独回收散装可用/废物择一追溯，绝不两者并计。内部化学品回收/再充注相抵，不扣两次 | kg | 逐转移/维护；月度/W平衡 | 完整画像特定资源窗口：合格W权益区间、完整单次授权期限、仅W期间吞吐或匹配全部期间事件群组；明确抽样/缺口 | 全部所选刊名/画像资源及实际技术端点 | 每参考流 | 原始日志、合同、校准、定义、供应商范围及核对 |
| `cp_retirement` | retirement | 资产/群组质量及去向 | 校准净称重、群组及处理台账 | 资产/群组/型号/配置；数量或实际实体电缆米；匹配实测千克每件或千克每米；原生结构/电池千克；批量净称重；包装/内含部件；年度等效T/L或实际有日期事件；外部废物/可用/原位/未知去向分数；接收方/处理及供应商覆盖；份额 | 各废物卡匹配资产，选一个实测原生质量桥。分离建模生命周期寿命终结及实际W事件台账，并与制造/群组时间一致。未知/未回收去向不默认为收集废物或零 | kg; Item(s); physical m; calendar time | 逐实测批次/事件及匹配群组 | 完整画像特定资源窗口：合格W权益区间、完整单次授权期限、仅W期间吞吐或匹配全部期间事件群组；明确抽样/缺口 | 全部所选刊名/画像资源及实际技术端点 | 每参考流 | 原始日志、合同、校准、定义、供应商范围及核对 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_function` | publication_service | 仅按第4节所选规范画像计算D：profile_entitlement采用期限等效区间并集；profile_single采用唯一已接受/核对期号授权；profile_issue/profile_portion/profile_newsletter采用唯一完整期号/部分/邮件版本接收者事件。采用实际本地转UTC日历边界、部分期间及预先声明去重/里程碑政策。D必须有限正。应用event_temporal_modes：W选择完整事件；complete_cohort采用匹配全部期间资源，period_throughput采用同W资源且明确为部分吞吐比。持续profile_entitlement仅采用与其合格W交集权益区间匹配的实际资源期间及其归属内容份额；profile_single采用一致完整授权期限群组。输出=1Item(s)。不相加异质画像，不默认失败/预取/范围/304/SMTP交接为完整单位。 | cp_function | 一个指定功能单位 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `calc_content` | acquired_manuscript; acquired_photo; editorial resources | 先按各历史原创/修正作品实际制作窗口电表、有日期资产存量/日历T/L及其他物理活动建立清单B_c，再分配受益者；当前交付W不得裁去该历史制作窗口。不同的资源至作品分配和作品至复用受益者分配，各自在其完整总量上划分一次；各最终物理行采用合并归属，仅除匹配D一次。随后将B_c及采购作品生命周期/数量分配至有据匹配受益者；自有创作与采购原创为互斥方案。不再运行日历摊销，不另加B_c已覆盖的当前采编电表。complete_cohort纳入全部期间匹配B_c及更新；period_throughput仅包含W内制作资源并披露历史内容遗漏，绝不声称完整生命周期。原创加增量创作在全部可追溯复用受益者间分配，不按每次浏览、许可或呈现形式乘全部原创。单期权益采用一致完整授权期限制作/支撑；基于W持续权益采用有凭据群组时间份额一次，不再乘第二寿命分数。实体ICT投入仍遵循其电表/日历规则；内容投入工时不相加为排放。 | cp_content; cp_function | 每参考流具体作品/物理投入 | `itu-l1410-2024`; `iptc-newsml-g2-235` |
| `calc_energy` | editorial_electricity; publication_electricity; delivery_electricity; receiving_electricity | 各电力卡=Σ(无重叠实测分时千瓦时×一次可归属资源/画像份额)/D。份额前按代表性实测模式功率×实际模式/群体小时积分。固定就绪、失败/重试/预取及可归属制冷/供电损耗仅计一次。按画像及event_temporal_modes选择实际资源时间窗口：complete_cohort覆盖其关联全部期间工作；period_throughput仅覆盖W。历史采编B_c先用实际历史制作电表再作复用分配，绝不裁至当前W或重复计当前电表。持续profile_entitlement的电表/模型及内容份额须匹配D中W内合格权益区间；不得以完整合同消耗除部分观测权益分母。仅profile_single采用完整授权期限电表/模型覆盖，缺失时明确不完整阶段标志。在全部群组含未完成/未来工作间核对请求前/事件间/缓存/闲置池；未知份额阻断完整性，不默认为零。 | cp_energy; cp_function | 每参考流千瓦时 | `itu-l1410-2024` |
| `calc_assets` | editorial_laptop; editorial_desktop; editorial_camera; editorial_recorder; editorial_phone; production_server; production_storage; origin_server; cache_server; delivery_router; site_cable; reader_laptop; reader_desktop; reader_phone; reader_tablet; reader_ereader; reader_router; site_steel; site_concrete; backup_battery | 各实体资产投入=Σ_s(互斥变化片s内净实体存量数量/千克/米×T_s/L_s×一次可归属份额)/D。T_s为在役日历时长与相关实际资源窗口的交集：持续profile_entitlement用合格W交集权益资源区间（匹配其部分D），profile_single用一致完整授权期限，period_throughput用W，complete_cohort用全部关联工作期间；历史原创内容B_c在内容复用分配前采用其实际制作窗口，不用当前交付W。不对已建B_c二次摊销；L_s为相同单位有据日历有效寿命。包含关机/睡眠/闲置，绝不用历史总年龄或开机小时。核对变化/集成套件，生命周期寿命终结采用相同时间基准。缺失寿命/存量不默认为一或零。 | cp_assets; cp_function | 每参考流各资产原生投入 | `itu-l1410-2024` |
| `calc_suppliers` | delivery; fixed_access; mobile_access; mobile_reservation | 各供应商卡=匹配W/群组内实际原生实例小时/GB月/GB/小时/执行×一次可归属份额/D。仅相加兼容区间，保留实际日历月约定及有限正时长。流量/发送为零仍保留预留基线。完整包或有凭据互斥基线/变量/阶段组成；移除其已含自有能耗/资本/制冷/网络/寿命终结。供应商尝试计工作量，绝不计newsletter完整输出。不在存储GB、流量、预留小时、金额及交付单位间虚构转换。生命周期/阶段/数量未知保持待审。 | cp_suppliers; cp_function | 每参考流各原生供应商投入 | `itu-l1410-2024` |
| `calc_transport` | reporting_rail; reporting_air; reporting_road; maintenance_transport | 实际采访/支撑及W维护/维修行程：Σ观测原生旅客公里或车辆公里×一次可归属份额/D，不再乘T/L。初始资产部署：匹配全寿命部署路线×关联存量/群组日历T/L×一次份额/D；更换部署遵循更换资产/群组，不当作普通维修。回收采用全寿命路线×匹配年度等效T/L，或实际有日期W回收路线且明确核对实际事件寿命终结/制造模式，绝不两者相加。实际返程/动员计一次，保留车辆及旅客单位，不重复完整供应商阶段或完整运输加内含燃料。 | cp_transport; cp_assets; cp_retirement; cp_function | 每参考流原生距离 | `itu-l1410-2024` |
| `calc_utilities` | backup_diesel; combustion_co2 | 燃料使用=期初+外部收入-期末-外部转出减燃前泄漏和报废量，核对实际发电机使用。柴油投入=(燃料使用+燃前损失)×一次份额/D。化石二氧化碳=(实测烟气千克或燃料千克×有据化石碳质量分数×有据氧化分数×44/12)×一次份额/D；择一方法。44/12由CO2/C分子质量平衡推导，不是有来源ITU默认排放因子。其他实际燃烧污染物须独立卡片/证据。不重复燃料加采购发电电力。 化石 CO2 行仅接收化石源净排放。按来源核算实际氧化为 CO2 的化石碳，折算后仅扣一次同源捕集量。实测量或因子已限定化石净排放时直接采用。对混合净烟气，以净 CO2 总质量乘有证据的净排放化石份额（0 至 1），生物源另列。不得直接套用燃料混配比、再次扣除捕集或重复分配。 各项按同一批次和质量基准互斥记录。燃烧因子仅适用于实际进入燃烧设备的燃料，按仪表核对。供应量含进料及燃前损失，已记供应负担不再计入。按实际去向另记泄漏或废物。实测排放与因子法择一。 | cp_utilities; cp_function | 每参考流千克 | `itu-l1410-2024` |
| `calc_cooling` | all cooling cards | 对全部水入口/出口/库存，实测立方米按实际有据温度/组成密度>0转溶液千克一次，再按水组分千克=溶液千克×有据水分数[0,1]转换。水平衡：组分期初+全部组分投入=组分期末+蒸气+液态飘水+送处理排污所含水+直接水排放+其他有据水出口；全部项为千克。废溶液产品/废物数量保留全溶液千克而非仅水。污染物/溶质输出及实际其他受纳水体须独立基本流卡。R134a释放=设备加钢瓶期初库存+全部外部收入/预充带入-期末库存-外部预充带出-废物转出-可用产品转出-其他有据外部转移。设备制造LCI已含工厂预充仅作为内含充注库存变动，绝不作第二次R134a采购；独立建模缺失充注须设备阶段无重叠证据。外部预充设备带出仅含仍在设备内充注；单独回收气体仅按可用产品或废物散装转出一次，不再计该设备带出。内部回收/再充注相抵，各物理批次仅分类一次。各实际交换×一次份额/D；负数/未闭合/未知残差保持待审，不默认损失分数/收益。 | cp_cooling; cp_function | 每参考流具体千克交换 | `itu-l1410-2024`; `epa-refrigerant-2020` |
| `calc_retirement` | retirement | 先匹配资产/群组，再选一个互斥净质量桥：直接校准批量净千克；设备Item(s)×匹配实测千克每件；实体站点电缆米×匹配实测千克每米；原生钢/混凝土/铅酸存量千克直接用。不采用固定设备重量、路线/纤芯长度替代或重复内含部件。年度等效生命周期寿命终结：Σ(净存量质量×观测日历T/L×有据外部废物去向分数×一次份额)/D，变化片/寿命与制造相同；其建模最终去向，不是实际W处置。分离可用回收、原位/未回收及未知去向，分数核对至完整存量去向。实际有日期W退役台账仅在明确一致制造/群组/时间核对后进入，采用实测事件质量×去向×一次份额/D，不再乘T/L。绝不相加两模式或供应商已含寿命终结；实际无退役不消除建模全寿命寿命终结。处理接收方及可用/废物状态须有证据。 | cp_retirement; cp_assets; cp_function | 每参考流各匹配废物千克 | `itu-l1410-2024` |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | 证据 |
| --- | --- | --- | --- |
| quality_function | publication_service | 一种画像及同质质量/权益/内容/端点/期限层、唯一台账和实际期限/周期。完整期、部分、newsletter及作品、版本/呈现形式保持区别。仅SMTP/HTTP/打开/点击状态不建立阅读或未指明最终完整性。 | `unsd-cpc3-2025`; `rfc9111-2022`; `iptc-newsml-g2-235` |
| quality_cohort | all inventories | 声明event_temporal_modes，并在内容创作/复用、电表、原生供应单位、日历资产及寿命终结间匹配D及资源窗口：持续权益采用合格W区间/内容份额，单次授权采用完整授权期限，事件遵循所选模式；匹配受益者。历史B_c先按真实制作日期/电表/资产建立，再归属一次；在完整、未完成/未来及其他群组间核对全部请求前/事件间/闲置池。期间吞吐比披露期初转入/期末转出/在制及历史遗漏，绝不称完整事件生命周期。区分实测/建模/抽样/不存在/缺失，披露代表性季节覆盖。不由部分观测年声称完整未来单份支撑。 | `itu-l1410-2024` |
| quality_accounts | resource and material accounts | 一个资源总量、完整分配权重、一次份额及D一次；完整包/组成及活跃/闲置/失败工作量核对。全部物理量有限非负，分数在[0,1]，时长/寿命/密度/权重总量及其他除数有限正。未知/零分母、质量桥或未闭合水/化学/去向平衡须失败或明确待审，绝不默认通过。 | `itu-l1410-2024`; `epa-refrigerant-2020` |
| quality_identity | UUID and claim scope | 官方直读响应及本地完整性收据仅建立实际身份/类型/属性/单位证据，不是认证、方法审批或研究完整性。业务及未验证行明确保留语义候选，不采用通用内容重量、寿命、复用次数、网络因子或人阅读率。 | 官方直读证据及研究原始记录 |


## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_function` | 参考及画像 | 要求1Item(s)参考及一种所选规范画像、全部限定信息、匹配有限正D及窗口/群组。计数属性不使通用托管/电信流成为本出版业务。检查订阅有效区间并集及实际期限分母；单份接受授权及一致完整期限支撑；事件交付完整性/唯一接收政策。不相加异质功能，不重复会话，不将母期号加部分或将未知回执提升为完整。 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `validate_finite` | 全部计算 | 全部原物理量有限非负，全部份额/组成/碳/氧化/去向分数有限[0,1]；全部受益者分配总量核对。D、各实际W/年/月/期限时长、日历有效寿命、实测密度、千克每件或千克每米桥、分配权重总和及其他所有除数必须有限严格正。缺失/非有限/零负分母及无支撑转换须失败或明确待审，不默认一/零或报告通过。 | `itu-l1410-2024` |
| `validate_lifecycle` | 内容、供应商、资产及物料账 | 要求一种声明事件时间模式，并保持全部期间群组或同W部分比资源一致；原创/增量B_c在复用分配前须保留实际历史制作日期/电表/日历资产，不裁至当前W/不二次摊销。在完整、未完成/未来及其他受益者间核对请求前/事件间/缓存/闲置池，明确剩余。要求内容/复用证据、完整供应商范围且无包/组成重复。分子失败/闲置/缓存工作与完整输出分离。匹配观测资本日历T/L及实测原生寿命终结质量桥/模式；分离真实W维护与初始部署及回收。核验水组分/溶液、蒸气/飘水及受纳介质、废物送处理，以及整R134a库存/外部批次及内部相抵，无设备LCI工厂充注加散装采购重复或设备带出加回收散装重复。未知/负数/未闭合账不通过。 | `itu-l1410-2024`; `epa-refrigerant-2020` |
| `validate_claims` | 比较及状态 | 比较要求匹配画像、刊名/内容范围、质量、期限/版本/权益、端点、使用情景及生命周期。不采用通用千瓦时每GB、请求转阅读或自动避免印刷/回收收益。报告不完整供应商/内容/回执/退役及UUID缺口。机械PCR检查不是TIDAS验证、科学审批、认证或发布许可。 | `itu-l1410-2024` |
| verify_fossil_origin | combustion_co2 | 缺少化石来源证据时将化石 CO2 数量标为未解决，不得把未分源总量全部记为化石排放。 | `itu-l1410-2024` |
| verify_fuel_draw | backup_diesel | 不得将库存差额直接当作燃烧量。核对燃料供应、设备进料和燃前损失，差额未解释时保留缺口。 | `itu-l1410-2024` |


## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一种声明画像的归因型定期在线出版业务 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 匹配刊名/内容/质量/期限/权益/端点画像及限定群组/生命周期，采用实际平台/接入路线 |
| excluded_use | 互换权益、交付及阅读；异质计数；流新闻/档案/新闻机构替代；通用流量因子或无支撑完整生命周期 |
| required_metadata | 全部参考限定、唯一画像分母/群组、作品/期号/版本/呈现形式、真实原生供应单位、内容及日历分配、端点回执及可选使用情景 |
| required_quality_disclosure | 实测/建模范围、原创内容及复用、失败/缓存/预取/闲置、接收及阅读区别、供应商重叠/缺口、资本/寿命终结模式、公用工程平衡、未验证身份 |
| update_trigger | 出版周期/内容/权益或端点变化；新期限/年度/群组；修正/复用或平台/网络/设备迁移；寿命、供应单位或去向变化 |


## 11. 数据源

| 来源标识 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes,30June2025,PDF440,442–443. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整定期出版/部分/newsletter及订阅/单份范围；档案排除及相邻新闻/新闻机构区别 |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),§§7.2.2.4,7.2.3.5,7.3.2.3,7.3.3.1,7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT生命周期含供应商/软件/支撑/网络/终端、适用具体功能单位、日历物品及分配/闲置注意。画像/群组/端点/内容公式为自拟应用，无默认因子 |
| rfc9111-2022 | standard | RFC9111 HTTP Caching,June2022,§§2,3.3–3.4,4.3.3. https://www.rfc-editor.org/rfc/rfc9111.txt | 条件性HTTP缓存/变体/不完整/范围/304技术语义，无人阅读、通用完整出版保证或能耗因子 |
| iptc-newsml-g2-235 | standard | IPTC NewsML-G2 Specification2.35,§§2.1–2.3. https://iptc.org/std/NewsML-G2/2.35/specification/NewsML-G2-2.35-specification.html | 条件性新闻项标识、替代呈现形式及更新版本，不强制出版者实施，无复用/寿命/能耗因子 |
| epa-refrigerant-2020 | official_guidance | U.S.EPA Direct Fugitive Emissions from Refrigeration,Air Conditioning,Fire Suppression,and Industrial Gases,December2020,§§2.3,3.3. https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | 仅化学库存/转移记录原则；整站及水组分平衡为自拟应用，无默认泄漏/全球变暖潜势因子 |
