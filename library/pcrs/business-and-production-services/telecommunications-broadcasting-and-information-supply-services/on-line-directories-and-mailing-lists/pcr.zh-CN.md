---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.on-line-directories-and-mailing-lists
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 在线目录和邮寄名单

## 1. 范围与适用性

本PCR覆盖跨品牌在线目录邮寄名单电话簿及其他事实信息集合的供给内容，涵盖实际访问查询记录集整版分发，不限下载CSV或仅电话号码。在线邮寄名单为供给名单信息，发送营销消息、阅读消息或证明地址可达不是相同产出。

年度已开通内容访问、完整查询结果事务、限定记录集交付及指定整版交付为不同功能产品。各参考为自身限定功能的1 Item(s)，分母分别规范定义，单次交付无需虚构年度订阅。保留实际年度情景资源有效使用，不声称下载HTTP回执即真人阅读。

分类按供给内容合同功能，明确评估消费内容与生产数据所有权控制、受托客户数据处理及托管基础设施边界，商业使用数据库API文件格式不单独定类。排除网页搜索门户内容。DCAT3提供宽泛技术集合分发服务版本概念，不规定CPC边界或强制使用单位；RFC9111仅适用实际HTTP缓存，不提供能量因子。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.on-line-directories-and-mailing-lists |
| classification_refs | CPC 3.0: 84313 |
| covered_products | 作为在线内容供给的目录邮寄名单电话簿及其他事实信息数据库 |
| excluded_products | 网页搜索门户内容；另定义客户数据编制或生产数据所有权产品；单独托管存储应用基础设施；营销传输或推定阅读 |
| representative_product | 一个明确限定年度访问查询结果限定记录集或整版供给单位 |
| production_route | 采购采编更新、数据库索引、源站CDN缓存网络、条件性端点使用打印及生命周期支持 |
| market_state | 实际已开通内容权益或核实完成范围信息事务，不仅许可账单HTTP响应 |


## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在验收边界供给声明目录名单事实信息内容功能 |
| How much | 一个所选规范画像的1 Item(s)；年度访问D_p=Q_p，完整查询N_query，限定集N_set或整版N_full，不混合 |
| How well | 声明集合实体字段范围版本时间点、更新情景覆盖完整准确证据、结构语言表示、查询功能结果完整性、接收终点容量时延及实际质量 |
| How long or cycle | 实际UTC年度W=[t0,t1)观测情景资源，仅访问有年度已开通权益。事件画像为一次完整事务交付周期并披露跨年任务，本地留存使用另定范围 |
| reference_flow_link | profile_content_supply |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 画像特定在线目录名单信息供给 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 规范画像及D_p定义；W/H_ref年度情景；实际供给对象合同；集合键字段结构覆盖版本时间点更新；访问权益或事务身份；查询结果记录完整性零值；表示强验证；接收验收终点；质量容量；内容生产复用边界；供应阶段；端点本地留存打印；全部使用分配；观测存量寿命EOL口径 |


## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_profile | profile_content_supply | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 一份Item(s)为所选年度访问查询记录集整版画像恰好一个限定单位，不是通用信息件。D_p由各画像定义，事件交付不强加年度权益。 |
| observation | 年度基准事件 | 时间 | h | W=[t0,t1)为实际连续UTC观测年，H_ref为经过小时，不默认8760。权益运行存储使用与W求交，事件按最终终点完成时刻落W计。权益有效时停机保留在已开通访问权益，实际就绪质量另报。 |
| identity_units | 查询记录版本 | 明确事件身份 | query; record-copy; delivery | 完整零结果可一查询零记录。分页字段片联邦子查询不创造新逻辑事件记录，独立新接收任务可产生另一交付副本。集合实体记录版本字段单元字节交付及真人均不同。 |
| electricity | 电力卡 | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 实测交流kWh*3.6=MJ。使用点流未定电压地理供应或发电结构，须匹配供电LCI。直流电池PoE测量需有据供电损耗桥接一次。 |
| digital_activity | 存储供应传输 | 信息及容量时间 | GB; GB*h | 1GB=10^9字节且明确层，在匹配逻辑物理副本基准按W内经过小时积分实存字节。GiB/月压缩换算须实证日期，不设记录至字节或GB至能量默认。 |
| mass_bridge | 硬件纸张 | 质量 | kg | 实测匹配整机kg/Item(s)，或纸面积g/m2或kg每张，不设每设备质量寿命或页至张默认。水平衡用各流密度组成及水组分质量，不对混合残余体积套单密度。 |


## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 一个明确供给内容画像身份所有权阶段图及W，不对事件产出设通用年度权益 |
| starting_condition_role | 内容生产更新及实际可用交付，保留既有失败闲置资源 |
| product_classification_scope | 完整UN在线目录名单事实信息内容类别及邻类功能边界 |
| recursive_input_rule | 仅精确匹配内容单位质量阶段的同内容或技术供应模块，完整阶段替代已含前景 |
| upstream_dataset_requirement | 匹配内容生产电力ICT设备运输维修退役托管CDN网络及条件耗材处理 |
| disclosure | 画像特定功能分母年度情景内容版本质量、仅供应或端点使用、创作复用供应EOL范围 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| sb_category | 最终供给功能 | 覆盖UN84313在线目录邮寄名单电话簿及其他在线事实信息集合，排除网页搜索门户内容84394。生产用途数据所有权控制83710、客户数据受托处理83720、托管应用存储83152/83159须按供给对象及合同功能判定，商业受众API/CSV数据库技术或搜索框本身不定类。在线消费目录名单不能仅因客户工作使用而重分类，混合包不明须语义审查。 | `unsd-cpc3-2025` |
| sb_profile_access | profile_access | 一份参考Item(s)为固定内容集合覆盖字段、更新情景、用户群容量质量的一个限定参考年度已开通内容访问权益。D_p=Q_p，权益持续期间包括闲置停机，实际就绪交付质量另测。开放公共访问的j可为一个声明容量的已开通公共集合服务群体，不虚构每真人订阅或用匿名请求推订户数。查询记录副本整版交付保留独立使用指标，不是额外年度产出。 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| sb_profile_query | profile_query | 一份参考Item(s)为声明集合版本时间点、条件字段排序完整性及响应终点的一次完整逻辑查询结果事务。D_p=W内完成N_query。有效完整零匹配可完成查询但交付零记录；错误超时分页未完不算。分页联邦子查询重试验证不是新增逻辑查询。依明确身份规则独立请求的改变查询为新事务，不由HTTP次数或标签页推断；不假定年度权益。 | `unsd-cpc3-2025`; `w3c-dcat3-2024` |
| sb_profile_recordset | profile_recordset | 一份参考Item(s)为一次验收交付明确限定请求事实记录集至声明接收终点，具备键版本字段结构覆盖时间点及完成标准。D_p=W内完成N_set。同次逻辑交付跨分页来源的记录版本字段片去重，不按序列化副本倍增。空查询响应不自动变记录集产品；有意约定有效空集仍为零记录集，不是一条记录。不需年度权益。 | `unsd-cpc3-2025`; `w3c-dcat3-2024` |
| sb_profile_snapshot | profile_snapshot | 一份参考Item(s)为声明集合版次版本表示的一次验收完整分发至规定接收终点。D_p=W内完成N_full。要求约定版本记录字段清单、内容结构完整性及可读交付证据；不同保真度表示不默认等价。校验和证明特定字节而非事实准确或真人使用。重试范围缓存拼接仅在版本强验证一致且完整有证时每逻辑交付计一次，不虚构年度权益。 | `unsd-cpc3-2025`; `w3c-dcat3-2024`; `ietf-rfc9111-2022` |
| sb_content_lifecycle | 创作既有内容及更新 | 纳入应归属采集采购核验去重编辑、软件结构索引、纠正删除存储及持续更新。既有开放许可数据不因生产早于W或价格为零而无负担。内容生产批次与实际运行分开，每批采用单一有据专属交付群体或复用窗口分配，并匹配上游供应范围。历史生产清单寿命不可得仍为缺口，不把当前生产直接计后又摊销同批次。 | `itu-l1410-2024`; `w3c-dcat3-2024` |
| sb_cache | 源站CDN端点缓存 | 保留实际源站CDN缓存填充后台更新失效验证失败预取重复传输及闲置资源。HTTP304为验证不是新正文，200可不完整206为部分。接收方复用仅在本地内容有效且事务身份有证时可满足明确应用事务。缓存新鲜度是传输复用策略，不证明事实时效完整阅读或零生命周期负担。 | `ietf-rfc9111-2022`; `w3c-dcat3-2024` |
| sb_full_lifecycle | 供应方及端点边界 | 纳入实际内容供应软件支持及ICT制造初始部署运输、使用闲置维修和模型生命周期退役；披露设施建造范围选择。仅供应方结果止于声明接口，不能宣称完整用户使用。端点纳入须把实际订户接入设备本地存储使用及条件打印计一次。普通回执访问时长不证明真人阅读业务成功或名单地址可达。 | `itu-l1410-2024` |
| sb_supplier | 嵌套完整供应包 | 各内容托管存储CDN网络模块匹配准确单位版本覆盖容量地理质量所有权生命周期阶段。完整供应阶段仅一次替代单列硬件电力存储退役。许可件h/GB/GB*h不是钱至能量或记录至字节因子。缺失其他实际设备墨纸出行运输场址材料废物基本种类须另设原子卡，未知范围仍不完整。 | `itu-l1410-2024` |


## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| content_curation | 内容采购采编及更新 | required | 实际内容生产既有贡献及持续更新，自有或匹配上游 | 所选画像模块 | 1 Item(s) |
| database_operation | 数据库索引运行 | conditional | 实际托管数据库索引查询或留存存储资源 | 所选画像模块 | 1 Item(s) |
| distribution | 源站缓存互联网分发 | required | 实际供给交付路径，各自有CDN模块有条件 | 所选画像模块 | 1 Item(s) |
| user_endpoints | 条件性端点及打印 | conditional | 明确端点使用打印边界，数字交付不预设打印 | 所选画像模块 | 1 Item(s) |
| asset_support | 条件性资产部署维修 | conditional | 完整供应阶段外实际初始货运及W维修；退役运输须有证覆盖否则保留缺口 | 所选画像模块 | 1 Item(s) |
| site_utilities | 冷却备用公用工程 | conditional | 完整供应包外实际技术阶段 | 所选画像模块 | 1 Item(s) |
| content_delivery | 画像特定信息供给 | required | 选择一个明确同质功能画像及D_p | 所选画像模块 | 1 Item(s) |


### 过程：内容采购采编及更新（`content_curation`）

#### 输入

##### 产品流

###### 内容采集编辑用电（`curation_electricity`）

实测实际采集核验去重、记录纠正删除、编辑软件索引准备及支持工作，含失败拒收记录。已由可复用内容存量分配代表的专属批次生产电量，先从直接运行池移除，再加入内容存量份额。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_curation_electricity)
  - 上限：max(H_curation_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 curation_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 采编笔记本电脑制造份额（`curation_laptop`）

仅实际采集维护发布范围内内容的笔记本使用，不按每记录或编辑一台计。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 采编台式电脑制造份额（`curation_desktop`）

仅实际台式主机，完整工作站数据集未含时外置显示器另列。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：台式电脑主机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 采编显示器制造份额（`curation_display`）

仅选定电脑包外实际独立显示器。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：电脑显示器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_curation_display)
  - 上限：max(H_curation_display)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 curation_display
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 采购事实目录内容（`acquired_content`）

实际上游内容须明确集合版本字段覆盖权益更新期及内含创作维护资源。许可价格或免费访问不是环境清单。匹配完整内容生产模块替代已含内部批次资源，既有或开放内容不视为零负担。

- 选定流：许可事实目录信息内容
- 流属性/单位：物品数量 / Item(s)
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`

###### 条件性内容采集铁路出行（`rail_travel`）

仅实际相关采集核验支持行程，采集人公里及供应地理等级。完整外供内容已含出行不重复，其他实际运输方式另卡。

- 选定流：旅客铁路运输服务
- 流属性/单位：运输绩效 / passenger*km
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`

#### 输出

##### 废物流

###### 采编笔记本电脑退役份额（`curation_laptop_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是生命周期归属，不声称设备在W内实际丢弃；W内实际处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废笔记本电脑
- 流属性/单位：质量 / kg
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_curation_laptop_waste)
  - 上限：max(H_curation_laptop_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 curation_laptop_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 采编台式电脑退役份额（`curation_desktop_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是生命周期归属，不声称设备在W内实际丢弃；W内实际处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废台式电脑主机
- 流属性/单位：质量 / kg
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_curation_desktop_waste)
  - 上限：max(H_curation_desktop_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 curation_desktop_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 采编显示器退役份额（`curation_display_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是生命周期归属，不声称设备在W内实际丢弃；W内实际处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废电脑显示器
- 流属性/单位：质量 / kg
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_curation_display_waste)
  - 上限：max(H_curation_display_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 curation_display_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：数据库索引运行（`database_operation`）

#### 输入

##### 产品流

###### 数据库索引运行用电（`database_electricity`）

计量数据库索引查询入库重建、定时更新、备份及旧版留存，含闲置和失败工作。共享宿主不得又完整算作源站或内容服务器。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_database_electricity)
  - 上限：max(H_database_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 database_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 数据库服务器制造份额（`database_server`）

仅实际自有数据库索引服务器存量，同一物理宿主跨角色全部功能分摊。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：数据库服务器计算机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 采购数据库存储（`database_storage`）

匹配供应方逻辑物理副本基准、存储等级地理冗余及实际留存。按W内存储字节积分，含范围内跨年存量备份失败产物。完整托管数据库包已含时不再加。

- 选定流：托管数字数据存储服务
- 流属性/单位：容量时间 / GB*h
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_database_storage)
  - 上限：max(H_database_storage)
  - 单位：GB*h
  - 基准：每参考流，按 qa_matched_records 独立核对 database_storage
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 采购托管数据库处理（`hosted_database`）

仅限定实际数据库处理等级，明确容量负荷查询更新功能时间及资产电力存储阶段。技术托管为上游投入，不证明最终内容归本PCR。

- 选定流：托管数据库处理服务
- 流属性/单位：时间 / h
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_hosted_database)
  - 上限：max(H_hosted_database)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 hosted_database
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 数据库服务器退役份额（`database_server_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是生命周期归属，不声称设备在W内实际丢弃；W内实际处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废数据库服务器计算机
- 流属性/单位：质量 / kg
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_database_server_waste)
  - 上限：max(H_database_server_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 database_server_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：源站缓存互联网分发（`distribution`）

#### 输入

##### 产品流

###### 自有内容分发用电（`delivery_electricity`）

实测自有源站缓存网络查询结果版本交付、缓存预热验证重试预取资源。核对不重叠电表，缓存命中不删除缓存端点网络或内容归属负担。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_delivery_electricity)
  - 上限：max(H_delivery_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 delivery_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 源站服务器制造份额（`origin_server`）

仅实际自有源站服务存量，与数据库控制同机时分摊而不重复服务器。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：内容源站服务器计算机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 缓存服务器制造份额（`cache_server`）

仅CDN包未含的实际自有中间缓存硬件，失效更新预热资源保留。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：内容缓存服务器计算机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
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

###### 自有分发路由器制造份额（`owned_router`）

仅完整网络模块外实际自有路由器存量。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：互联网协议路由器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 采购CDN分发（`cdn_distribution`）

采用匹配供应出网GB单位及明确缓存源站填充处理能量硬件范围。实测计费接口字节层须匹配数据集，按实际供应计费填充重试活动计，不设每记录默认GB；完整CDN阶段替代所含自有行。

- 选定流：内容分发网络分发服务
- 流属性/单位：数字信息 / GB
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cdn_distribution)
  - 上限：max(H_cdn_distribution)
  - 单位：GB
  - 基准：每参考流，按 qa_matched_records 独立核对 cdn_distribution
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 采购互联网传输（`provider_transport`）

匹配实际预留容量地理可用性及供应时间单位生命周期。h不是通用GB至能量桥接，完整CDN接入模块已含精确传输阶段时不重复。

- 选定流：限定互联网传输服务
- 流属性/单位：时间 / h
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_provider_transport)
  - 上限：max(H_provider_transport)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 provider_transport
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 源站服务器退役份额（`origin_server_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是生命周期归属，不声称设备在W内实际丢弃；W内实际处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废内容源站服务器计算机
- 流属性/单位：质量 / kg
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_origin_server_waste)
  - 上限：max(H_origin_server_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 origin_server_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 缓存服务器退役份额（`cache_server_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是生命周期归属，不声称设备在W内实际丢弃；W内实际处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废内容缓存服务器计算机
- 流属性/单位：质量 / kg
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cache_server_waste)
  - 上限：max(H_cache_server_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 cache_server_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 自有分发路由器退役份额（`owned_router_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是生命周期归属，不声称设备在W内实际丢弃；W内实际处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废互联网协议路由器
- 流属性/单位：质量 / kg
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_owned_router_waste)
  - 上限：max(H_owned_router_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 owned_router_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：条件性端点及打印（`user_endpoints`）

#### 输入

##### 产品流

###### 条件性端点用电（`endpoint_electricity`）

端点纳入交付使用时实测设备显示打印插座电量及有据全部使用份额。充电外置适配器PoE损耗在声明交流供电边界仅计一次，必要时有证DC至AC桥接；场址路由供电已含端点时替代已含能量。HTTP正文回执不证明真人阅读。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_endpoint_electricity)
  - 上限：max(H_endpoint_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 endpoint_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 用户笔记本电脑制造份额（`endpoint_laptop`）

仅声明端点使用边界内实际独立设备，集成完整电脑打印包替代内含组件；逻辑用户请求不增加物理设备。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 用户台式电脑制造份额（`endpoint_desktop`）

仅声明端点使用边界内实际独立设备，集成完整电脑打印包替代内含组件；逻辑用户请求不增加物理设备。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：台式电脑主机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 用户显示器制造份额（`endpoint_display`）

仅声明端点使用边界内实际独立设备，集成完整电脑打印包替代内含组件；逻辑用户请求不增加物理设备。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：电脑显示器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 用户智能手机制造份额（`endpoint_smartphone`）

仅声明端点使用边界内实际独立设备，集成完整电脑打印包替代内含组件；逻辑用户请求不增加物理设备。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：智能手机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 条件性打印机制造份额（`endpoint_printer`）

仅声明端点使用边界内实际独立设备，集成完整电脑打印包替代内含组件；逻辑用户请求不增加物理设备。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：办公激光打印机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 条件性订户接入（`subscriber_access`）

仅声明完整端点交付使用边界适用。采用实际接入容量技术地点及已开通时间，保留闲置停机负担并匹配供应参考。不是另一目录内容产出，也不重复供应CDN段。

- 选定流：限定零售互联网接入服务
- 流属性/单位：时间 / h
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

###### 条件性目录打印纸（`print_paper`）

仅选定端点研究内实际打印适用。采集张数物理纸面积、定量含水组成基准或实测kg每张。双面一张只有一个物理面积，失败打印耗真实纸张。数字查询结果记录不是纸张。

- 选定流：未涂布办公打印纸
- 流属性/单位：质量 / kg
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_endpoints`
- 来源：`itu-l1410-2024`

###### 条件性黑色墨粉（`black_toner`）

仅实际黑色激光打印路由，采用实测库存充注平衡。其他实际墨水颜色纸种另设交换，不假定每记录查询墨粉因子。

- 选定流：黑色激光打印机墨粉
- 流属性/单位：质量 / kg
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_endpoints`
- 来源：`itu-l1410-2024`

#### 输出

##### 废物流

###### 用户笔记本电脑退役份额（`endpoint_laptop_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是生命周期归属，不声称设备在W内实际丢弃；W内实际处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废笔记本电脑
- 流属性/单位：质量 / kg
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_endpoint_laptop_waste)
  - 上限：max(H_endpoint_laptop_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 endpoint_laptop_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 用户台式电脑退役份额（`endpoint_desktop_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是生命周期归属，不声称设备在W内实际丢弃；W内实际处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废台式电脑主机
- 流属性/单位：质量 / kg
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_endpoint_desktop_waste)
  - 上限：max(H_endpoint_desktop_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 endpoint_desktop_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 用户显示器退役份额（`endpoint_display_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是生命周期归属，不声称设备在W内实际丢弃；W内实际处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废电脑显示器
- 流属性/单位：质量 / kg
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_endpoint_display_waste)
  - 上限：max(H_endpoint_display_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 endpoint_display_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 用户智能手机退役份额（`endpoint_smartphone_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是生命周期归属，不声称设备在W内实际丢弃；W内实际处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废智能手机
- 流属性/单位：质量 / kg
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_endpoint_smartphone_waste)
  - 上限：max(H_endpoint_smartphone_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 endpoint_smartphone_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性打印机退役份额（`endpoint_printer_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是生命周期归属，不声称设备在W内实际丢弃；W内实际处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废办公激光打印机
- 流属性/单位：质量 / kg
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_endpoint_printer_waste)
  - 上限：max(H_endpoint_printer_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 endpoint_printer_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性印刷目录纸寿命末期（`printed_paper_waste`）

选择并标明一种口径：W内实际处置并实测质量组成来源群体，或所代表消耗群体未来模型EOL并有留存去向时间证据。同群体同阶段互斥。未来处理不是W内实处置，完整纸供应EOL替代所含阶段。

- 选定流：废印刷办公纸
- 流属性/单位：质量 / kg
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_endpoints`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_printed_paper_waste)
  - 上限：max(H_printed_paper_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 printed_paper_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：条件性资产部署维修（`asset_support`）

#### 输入

##### 产品流

###### 条件性硬件初始公路货运（`initial_hardware_freight`）

仅完整供应包未含的实际设备初始部署适用。记录匹配车型路线地理及实测货运吨公里、设备至批货份额。该资本部署活动随资产相同观测持有日历寿命归属，不当每年维修；不假定距离装载因子。

- 选定流：公路货物运输服务
- 流属性/单位：运输绩效 / tonne*km
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_initial_hardware_freight)
  - 上限：max(H_initial_hardware_freight)
  - 单位：tonne*km
  - 基准：每参考流，按 qa_matched_records 独立核对 initial_hardware_freight
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性实际设备维修（`hardware_repair`）

仅W内实际限定维修任务，具备设备任务身份、修复功能及内含替换件人员出行能量处理范围。采用匹配原生维修单位，任务数不是通用环境因子。完整维修阶段替代已含另列替换件出行一次；该观测活动不乘制造摊销因子。

- 选定流：电子设备维修服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_hardware_repair)
  - 上限：max(H_hardware_repair)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 hardware_repair
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：冷却备用公用工程（`site_utilities`）

#### 输入

##### 产品流

###### 备用发电机柴油（`backup_diesel`）

通过质量库存平衡纳入试机、停电与待机支持实际燃料；升至质量换算须有实测密度和温度。不得把内部发电另当一份采购投入。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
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

###### 外部R134a产品到货（`r134a_receipt`）

仅实际R134a系统适用：P_in为所代表设备及相应站内新料回收料仓储接收的外部产品，新料、再生及返还路由分别记录。内部回收复充相抵，不是新生产；外购设备带入充注记I_asset，不再算独立到货。

- 选定流：1,1,1,2-四氟乙烷制冷剂
- 流属性/单位：质量 / kg
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`

###### 冷却补水（`cooling_water`）

仅实际水冷或蒸发系统适用：保留原生补水m3及其来源状态。每个含水入口、排污、蒸气、液态飘水、其他转移及储量，采用该流有据温度组成对应密度与水质量分数，统一至水组分质量平衡。其他水源须独立原子身份，不能相加不同状态原始体积。

- 选定流：自来水
- 流属性/单位：体积 / m3
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_water)
  - 上限：max(H_cooling_water)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 铅酸备用电池份额（`backup_battery`）

仅实际铅酸路由适用；保留型号容量、存量、更换历史及含闲置保护的日历使用寿命。其他化学体系须另设卡片及供应LCI。

- 选定流：固定式铅酸蓄电池
- 流属性/单位：物品数量 / Item(s)
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`

#### 输出

##### 产品流

###### 可用R134a产品对外退回（`r134a_return`）

P_out记录实际对外输出或退回的可用产品，与回收废物及空气损失分开。该量用于闭合平衡，不自动产生避免新料生产抵扣。

- 选定流：可再用1,1,1,2-四氟乙烷制冷剂
- 流属性/单位：质量 / kg
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_return)
  - 上限：max(H_r134a_return)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_return
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

###### 铅酸电池退役份额（`spent_battery`）

上游生命周期数据未含时，采用相同日历存量寿命份额、实测电池质量及实际合格处理回收路径。不得重复完整电池包寿命末期阶段。

- 选定流：废铅酸蓄电池
- 流属性/单位：质量 / kg
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_spent_battery)
  - 上限：max(H_spent_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 spent_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的冷却排污水（`cooling_blowdown`）

计量实际排污水原生m3，记录其自身温度、组成、密度及水质量分数并送有据处理。其水组分质量仅用于平衡，原生交换不能换算两遍。直接排水须另用匹配受纳介质及污染物卡；收集后送处理的飘水不是空气排放。

- 选定流：冷却排污水
- 流属性/单位：体积 / m3
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_blowdown)
  - 上限：max(H_cooling_blowdown)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_blowdown
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 回收R134a外运（`recovered_r134a`）

W_out为离开设备仓储边界送外部再生或处理的回收废物，须有称重与去向。其不是内部回收或直接空气排放，避免与完整供应包处理重叠。

- 选定流：回收1,1,1,2-四氟乙烷制冷剂废物
- 流属性/单位：质量 / kg
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_recovered_r134a)
  - 上限：max(H_recovered_r134a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 recovered_r134a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 柴油化石CO2排入空气（`diesel_co2`）

按匹配实际发电机运行小时积分经校准工况特定CO2 kg/h，含试机启停及化石来源。测试负载覆盖缺失不等于零因子；其他实际燃烧种类须另设有证据卡片。

- 选定流：二氧化碳，化石，排入空气
- 流属性/单位：质量 / kg
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel_co2)
  - 上限：max(H_diesel_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### R134a损失至空气（`r134a_air`）

按calc_utilities闭合所代表设备及相应站内仓储完整质量平衡，外部产品、废物及带充注设备移动只记一次。采购或内部回收本身不等于空气损失。

- 选定流：1,1,1,2-四氟乙烷，排入空气
- 流属性/单位：质量 / kg
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_air)
  - 上限：max(H_r134a_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却水蒸发至空气（`water_evaporation`）

记录水蒸气组分kg，不是湿空气或混合排气总质量。仅在液态飘水、转移、储量等全部其他水质量项有支持时，才可按平衡推导；否则蒸气量仍未解决。清单kg不再换算，不得将未解释体积残差或全部补水当作蒸发。

- 选定流：水蒸气，排入空气
- 流属性/单位：质量 / kg
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_evaporation)
  - 上限：max(H_water_evaporation)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_evaporation
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 液态冷却飘水进入空气（`water_liquid_drift`）

仅液滴实际离开冷却系统进入空气时适用：基本流量为水组分kg W_drift，由液滴溶液实测质量乘有据水质量分数，或仅一次体积密度桥接取得。蒸气为独立交换；盐及其他夹带种类须各设卡。内部捕集返回不是空气产出；实际进入其他介质时须另设匹配基本流。

- 选定流：水，液态气溶胶，排入空气
- 流属性/单位：质量 / kg
- 数量规则：本交换一个所选画像单位的最终应归属数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_liquid_drift)
  - 上限：max(H_water_liquid_drift)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_liquid_drift
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：画像特定信息供给（`content_delivery`）

#### 输出

##### 产品流

###### 画像特定信息供给（`profile_content_supply`）

明确选定年度访问、查询结果、限定记录集交付或整版交付画像的一份Item(s)。各功能分母不同，不能因为均用数量而视为可比。

- 选定流：画像特定在线目录名单信息供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_profile`
- 来源：`itu-l1410-2024`

## 7. 分配与联产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| al_physical | 共享物理池 | 先拆直接过程再分配。公共宿主场址内容批次跨全部产品用户角色含非目录功能仅划分一次，采用实测物理预留工作关系；查询记录字节年度权益不同维度不可相加作驱动。有限份额在[0,1]并含单披露范围外份额核对为一。 | `itu-l1410-2024` |
| al_idle | 闲置失败工作 | 保留已开通闲置停机冗余、失败查询空结果预取缓存预热更新。证明基础预留可用性承诺及可变CPU/IO存储网络负荷关系，分母覆盖完整池。免费内容零流量缓存命中不把固定负担置零，驱动缺失须另有证划分或待审。 | `itu-l1410-2024` |
| al_content | 内容批次版本 | 初始采集及每更新批次按实际复用功能版本群体时间窗声明因果分配。记录数文件大小不是采集难度更新工作事实质量的通用代理。专属一次内容可归其交付群体，复用既有内容须有生产资源窗口份额或明确缺口。全部版本功能批次分配含退役失败内容须核对。 | `itu-l1410-2024`; `w3c-dcat3-2024` |
| al_endpoints | 共享端点使用 | 实际端点设备能量按有据服务主动使用及全部相关主动离线并发使用分配，与ITU情景一致；有理由专属预留替代须披露。不由账户请求推真人设备数，保留持有闲置硬件生命周期，并行使用不能各拿一整台。 | `itu-l1410-2024` |
| al_eol | 退役回收 | 评估ITU7.3.3.6后采用选定供应回收约定，模型生命周期退役区别于W内实际废物。同资产群体阶段采用一种代表处理口径或完整供应阶段，不叠加。留存资产纸不假定即弃，不自动给避免邮寄打印或回收抵扣。 | `itu-l1410-2024` |


## 8. 前景数据采集计算及质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_profile | content_delivery | 参考画像及完成 | 画像权益验收记录 | 画像p供给对象合同功能；内容集合版本结构字段覆盖时间点；接收群体容量质量；UTC W=[t0,t1)、H_ref；仅访问画像的唯一权益j及C_j停机到期；事件画像逻辑查询交付ID完成时刻；供应端点打印边界 | 按自身画像核实已开通权益或实际验收事务，账单技术格式不证明功能。各画像保留年度运行情景总量，单次交付不虚构年度权益。 | h; Item(s) | 事件状态；每月核对 | 同明确W，观测运行积分裁剪；内容资产生命周期时间另标 | 全部所代表内容用户宿主供应方及完整共享分母 | 每声明的参考流 | 归属归一前原始事件资源阶段身份、单位桥接、正且有限分母及不确定性 |
| cp_content | content_curation | 内容创作及更新 | 批次来源资源账户 | 采集批次更新ID；实际核验编辑索引删除工作；初始生产Y_c制作期W_prod,c及历史设备能量货运范围；完整专属群体成员结果D_C；画像事件结果时期互斥alpha_c,b含失败放弃待定未来残余份额及跨年转入转出闭合；实际复用窗H_c小时及替代版本功能份额；失败拒收工作；上游模块范围；软件支持出行；非个人化汇总证据 | 核对完整群体Y_c、有据年度子集分配及跨年残余和持续运行，不把全部专属Y_c塞入部分年度成功子集或跨年重复。历史制作设备归制作期，从当前运行移除已由批次存量供应份额代表生产。采既有生产证据，不将既有免费内容置零，保留合同内容边界及全部复用功能；本PCR不需真实个人名单载荷。 | batch; resource units; h; passenger*km | 事件状态；每月核对 | 同明确W，观测运行积分裁剪；内容资产生命周期时间另标 | 全部所代表内容用户宿主供应方及完整共享分母 | 每声明的参考流 | 归属归一前原始事件资源阶段身份、单位桥接、正且有限分母及不确定性 |
| cp_query | database_operation | 逻辑查询及记录 | 非个人化事件谱系计量 | 逻辑请求结果ID；重试联邦分页子关系；条件字段结构排序；集合版本时间点一致性；预期结果边界续页；完整零错误超时状态；完成时刻；记录键版本字段片图；独立请求规则 | 核实声明完整结果含有证零匹配。同逻辑查询内子请求分页重试去重，区分独立新事务。每结果内按交付记录身份去重，不按HTTP序列化重复计，完成版本未知保持未解决。 | query; record-copy; s; bytes | 事件状态；每月核对 | 同明确W，观测运行积分裁剪；内容资产生命周期时间另标 | 全部所代表内容用户宿主供应方及完整共享分母 | 每声明的参考流 | 归属归一前原始事件资源阶段身份、单位桥接、正且有限分母及不确定性 |
| cp_delivery | distribution | 记录集或整版交付 | 清单接收完整性图 | 逻辑任务接收方ID；画像版次版本表示；请求记录键字段范围预期清单；文件范围块偏移强验证；重试缓存本地状态；结构解析内容校验覆盖；声明可读回执终点完成时刻 | 核对目标终点范围内完整信息，不仅传输状态字节。完成性核对中重复字节范围版本片仅合并一次，实际传输工作仍保留。独立接收请求可不同，重复任务日志不增加交付；不推阅读或地址可达。 | delivery; record-copy; bytes; s | 事件状态；每月核对 | 同明确W，观测运行积分裁剪；内容资产生命周期时间另标 | 全部所代表内容用户宿主供应方及完整共享分母 | 每声明的参考流 | 归属归一前原始事件资源阶段身份、单位桥接、正且有限分母及不确定性 |
| cp_usage | user_endpoints | 实测访问使用 | 设备使用状态证据 | 非个人化权益设备会话映射；实测主动闲置离线并发区间；W裁剪；采样未知状态；本地留存；仅独立测得时真人阅读证据 | 以明确置信采集技术访问设备状态。会话下载HTTP回执不证明阅读人数业务使用。主动使用分母缺失阻止相应分配，不填默认。 | s; device; h | 事件状态；每月核对 | 同明确W，观测运行积分裁剪；内容资产生命周期时间另标 | 全部所代表内容用户宿主供应方及完整共享分母 | 每声明的参考流 | 归属归一前原始事件资源阶段身份、单位桥接、正且有限分母及不确定性 |
| cp_capacity | content_curation; database_operation; distribution; user_endpoints; asset_support; site_utilities | 共享物理池 | 预留工作电表核对 | 唯一宿主池角色；全部相关功能用户；基础可变状态；物理预留；CPU/IO查询更新存储网络实测工作；负荷类别；闲置失败预取缓存填充；完整驱动总量 | 每物理池和有据负载关系仅核对一次，不将异构查询记录数GB相加作驱动，不把云账单等同功率。 | resource-specific work; h | 事件状态；每月核对 | 同明确W，观测运行积分裁剪；内容资产生命周期时间另标 | 全部所代表内容用户宿主供应方及完整共享分母 | 每声明的参考流 | 归属归一前原始事件资源阶段身份、单位桥接、正且有限分母及不确定性 |
| cp_energy | content_curation; database_operation; distribution; user_endpoints | 实际电力 | 电表校准状态测试 | 不重叠交流电表层级；插座kWh；基础可变负荷；覆盖校准；全部角色功能；冷却PUE边界；适配充电PoE桥接；供应重叠 | 在W内核对总分表，设施总表已含其开销。内容批次仅归属一次，路由场址表已含端点供电不再加。 | kWh; h | 事件状态；每月核对 | 同明确W，观测运行积分裁剪；内容资产生命周期时间另标 | 全部所代表内容用户宿主供应方及完整共享分母 | 每声明的参考流 | 归属归一前原始事件资源阶段身份、单位桥接、正且有限分母及不确定性 |
| cp_assets | content_curation; database_operation; distribution; user_endpoints; asset_support; site_utilities | 观测资产运输 | 存量型号寿命处理记录 | 唯一型号组件清单；观测W/H_ref；实际持有在役起止及不重叠存量片；有据日历寿命年桥接；匹配整机kg；全部使用份额；初始部署批货吨数实际km路线设备批货份额；W内实际维修任务身份零件出行能量内含阶段；退役收集运输处理供应覆盖或单测缺口；EOL模型或W内实际处理口径；供应范围 | 物理存量跨角色用户计一次，保留持有闲置关机停机保护。用观测年交集，不用历史年龄通电小时。实测件至kg及实际初始货运桥接，初始资本部署随相同生命周期份额，W内实际维修为独立运行活动。 | Item(s); kg; h; year; tonne*km | 事件状态；每月核对 | 同明确W，观测运行积分裁剪；内容资产生命周期时间另标 | 全部所代表内容用户宿主供应方及完整共享分母 | 每声明的参考流 | 归属归一前原始事件资源阶段身份、单位桥接、正且有限分母及不确定性 |
| cp_supplier | content_curation; database_operation; distribution; user_endpoints | 上游模块 | 限定单位阶段所有权矩阵 | 内容或技术SKU功能；版本覆盖；容量负荷留存；准确原生单位换算；逻辑物理副本；存储出网计量层接口；地理质量；自有供应阶段；硬件能量EOL全部重叠 | 绑定匹配内容托管存储CDN接入传输单位并替代已含阶段。实际h/GB/GB*h各有容量接口范围，不从钱记录或技术名称设通用因子。 | Item(s); h; GB; GB*h; supplier unit | 事件状态；每月核对 | 同明确W，观测运行积分裁剪；内容资产生命周期时间另标 | 全部所代表内容用户宿主供应方及完整共享分母 | 每声明的参考流 | 归属归一前原始事件资源阶段身份、单位桥接、正且有限分母及不确定性 |
| cp_endpoints | user_endpoints | 打印实际端点 | 电表打印库存去向记录 | 物理设备成员映射；插座充电PoE供电及全部使用状态；张数面积_m2尺寸双面失败；定量_g_m2及含水组成或实测kg每张；期初收货期末未用退货库存；墨粉平衡；W内实际处置来源群体或未来消耗群体去向时间留存 | 实测真实打印设备使用，不从记录至纸张账户至设备推。纸面积定量或kg每张仅选一次。纸W内实处置与未来同群体生命周期情景互斥，未来去向不称本年处置。 | kWh; sheets; m2; g/m2; kg | 事件状态；每月核对 | 同明确W，观测运行积分裁剪；内容资产生命周期时间另标 | 全部所代表内容用户宿主供应方及完整共享分母 | 每声明的参考流 | 归属归一前原始事件资源阶段身份、单位桥接、正且有限分母及不确定性 |
| cp_utilities | site_utilities | 流体燃料基本平衡 | 库存、计量及回收测试 | 柴油库存密度及校准负荷特定CO2 kg/h和h；R134a设备仓储B0/B1外部产品P_in/P_out回收废物W_out设备充注I_asset/O_asset内部循环；各水流V_i/m_i相态温度组成rho_i/f_water,i；蒸气飘水水kg；库存转移 | 闭合所代表实际设备相关仓储及共同水组分质量边界。保留校准实测及回收处理证据，未知排放流不置零。 | kg; kg/h; h; m3; kg/m3; kg/kg | 事件状态；每月核对 | 同明确W，观测运行积分裁剪；内容资产生命周期时间另标 | 全部所代表内容用户宿主供应方及完整共享分母 | 每声明的参考流 | 归属归一前原始事件资源阶段身份、单位桥接、正且有限分母及不确定性 |


### 计算规则

全部数量权重有限。使用的D_p/H_ref寿命复用窗换算及分配全部使用分母正且有限，份额在[0,1]。未知零分母不填默认。硬件内容摊销端点及公用公式为一次最终归属归一展开，不重复分配。

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_reference | profile_content_supply | W=[t0,t1)为实际连续UTC观测年，H_ref=duration(W)小时。仅profile_access的Q_p=sum_j duration(W与已开通权益C_j并集之交)/H_ref；C_j含闲置停机维修至实际到期停用，D_p=Q_p。profile_query为W内合格逻辑查询N_query；profile_recordset为W内验收限定集交付N_set；profile_snapshot为W内验收完整版本交付N_full，各自D_p取对应值。事件画像不需或虚构年度权益。专属批次Y_c仅经calc_content有据年度子集跨年桥接进入本年度结果；单报完整群体足迹使用匹配全时期资源D_C，不暗用年度D_p。参考产出均为自身画像恰好1 Item(s)，不是D_p，异构画像分开。观测运行存储使用裁剪W，历史未来内容硬件归属阶段保留实际模型时点。D_p为零未知则不能生产归一结果，年度资源失败仍可报告。 | cp_profile; W; H_ref; C_j; cp_query; cp_delivery | D_p and 1 Item(s) reference | `itu-l1410-2024` |
| calc_query | profile_query; record-copy metrics | 由请求功能条件字段版本时间点及父子重试分页联邦图构造一个逻辑结果事务，先用声明完整性质量，再按完成t落W计数。有证完整零匹配对N_query加1而记录副本加0。每独立结果事务计一次，内部搜索分页重试不增加N_query。事务k内R_k为合并字段片及重复分页来源后约定记录键版本的基数。sum R_k仅作交付记录副本，不是唯一真人或集合记录数，同一记录两个独立请求交付可为两副本。未知失败结果仍保留资源，不推缺页记录数。 | cp_query; W; logical graph; version/key/field scope; complete-result evidence | N_query; separately R_k | `unsd-cpc3-2025`; `w3c-dcat3-2024` |
| calc_delivery | profile_recordset; profile_snapshot | 每规范任务接收交付，将实际可读交付信息与限定集或整版清单、请求字段结构版本时间点验收终点核对。W内合格完成仅加自身N_set或N_full，同功能不同时加两者。仅版本强验证及应用内容范围一致时，完成性核对中重复字节范围记录片取并集，实际全部传输尝试资源保留。HTTP状态宣称长度孤立校验和或单个304不证明最终完整信息。有证有效本地副本可满足另定义应用交付而无需再传整正文，但不每缓存命中自动新增交付。跨年任务使X(W)/N(W)为同年运营比率而非完整任务群体足迹；年度比率中的专属生产须按calc_content匹配完整群体子集跨年转入转出桥接；另报完整群体足迹需全时期资源、完整成员失败放弃结果及自身匹配D_C，不借年度N(W)。 | cp_delivery; W; manifest; version/validators; receipt/completion | N_set or N_full | `w3c-dcat3-2024`; `ietf-rfc9111-2022` |
| calc_content | 内容采购生产及更新 | 每唯一初始更新批次c保留生产清单Y_c、制作期W_prod,c及完整专属群体C_c或有据复用功能时间窗H_c>0小时。两种报告口径不同。完整专属群体足迹仅在全部时期群体资源、完整成员结果身份及匹配完整群体成功分母D_C齐备时纳入全部Y_c；含失败放弃工作，D_C零未知时仅报总量。该群体结果单独标明，不能将Y_c除以仅部分完成群体的年度D_p。年度X(W)/D_p须采用有据不重叠完整群体分配桶b，关联实际所代表画像事件结果子集及时期，含失败放弃和待定未来剩余分配。经核对alpha_c,b有限且在[0,1]，在整个所代表群体合计1，跨年转入转出残余闭合且不重复。归p,W专属生产为Y_c*sum(归p,W的alpha_c,b)，不是自动在生产年或每年放全部Y_c。归W内失败放弃服务的份额仍留本画像年度分子，即使成功D_p=0；未供给未来残余份额及时间明确保留，不删除。群体份额结果缺失是缺口，不默认alpha或年度分母。真实可复用存量可另选Y_c*duration_hours(W与实际复用区间_c交集)/H_c*有据功能份额，总版本功能时间份额受所代表Y_c约束。每批只选一种方法，完整外供内容阶段替代。Y_c内历史制作设备能量货运属于W_prod,c及实际生产阶段使用寿命归属，不是当前W运行硬件。加入批次存量供应份额前，从当前直接采编池移除已由其代表生产。未入所代表批次的实际当前运行及新更新另作W活动。最终年度画像归属行只除自身D_p一次，单报完整群体结果不再除年度D_p。 | cp_content; Y_c; W_prod,c; complete C_c/D_C; alpha_c,b; actual event/outcome subsets; carry-in/out/residuals; H_c; reuse shares; supplier scopes; D_p | Annual row-unit burden per declared reference flow; separate full-cohort result only | `itu-l1410-2024`; `w3c-dcat3-2024` |
| calc_attribution | 全部非参考交换 | 在W内建立每唯一不重叠物理资源池b，保留失败重试预取缓存填充闲置及全部其他功能。完成有据内容存量供应替代后X_x,p=sum_b(X_x,b*w_b,p)。专属份额1，共享份额有证并跨全部使用核对。所选画像A_x,p=X_x,p/D_p。能量资产端点公用公式为同次归属归一展开，不是额外轮次；固定1 Item(s)产出排除。 | cp_capacity; X_x,b; w_b,p; content/supplier scope; D_p | Row-unit amount per declared reference flow | `itu-l1410-2024` |
| calc_energy | 全部电力行 | 实测交流kWh*3.6=MJ。各实际池拆实测基础B_b和可变V_b，B+V核对总量。基础按有据可比预留r_b,p/sum r_b,all，可变按实测工作负荷关系d_b,p/sum d_b,all归属。使用的全部驱动总量须正且有限，缺失零值须另有证划分或人工待审，不删除正电量。实际端点充电适配PoE边界只计一次，不重复PUE。批次供应分配已代表的内容生产从此直接池移除。仅除D_p一次。 | cp_energy; cp_capacity; measured baseline/variable relationship; D_p | MJ per declared reference flow | `itu-l1410-2024` |
| calc_assets | 硬件制造初始部署及模型退役 | 每唯一物理资产g拆不重叠存量变化片s。T_g,s=duration(W与实际在役持有区间_g与片s之交)/H_ref，不是历史年龄；持有闲置关机停机保护保留。每资产片合计至多一个观测年。L_g为同一声明年约定下正且有限实际有据日历寿命，不用通电年或默认8760。原始年度等效制造=sum_s N_g,s*T_g,s/L_g；资产实际初始部署货运随同因子：在匹配供应参考下批货吨数*实际路线km，共享批货仅分配一次。W内实际维修任务维护按限定原生单位直接计，不按资本摊销，已含替换件出行替代另列阶段。模型生命周期EOL kg用相同因子乘实测证明匹配整机kg及[0,1]有据处理份额，全部去向核对。该摊销EOL不是W内实废，同资产阶段只选一表示或替代完整供应阶段。须明确核实EOL收集运输处理覆盖，初始部署货运不覆盖退役运输；未覆盖EOL货运需自身实际流距离质量及生命周期归属，有证前保留明确缺口。全部使用功能份额及D_p只应用一次，不跨角色重复存量。 | cp_assets; W; H_ref; N_g,s; T_g,s; L_g; measured kg/unit; freight; treatment fractions; D_p | Item(s), kg or freight-unit per declared reference flow | `itu-l1410-2024` |
| calc_storage | database_storage；实际本地存储 | 各匹配存储等级原始活动为在W内按小时积分stored_bytes_p(t)/10^9。纳入相关跨入物件备份版本，跨出留存仅计至t1，未来存储不入观测年度活动。逻辑物理副本基准匹配供应LCI，副本只计一次。GiB/月须明确字节日历桥接，不设每记录字节固定月份副本。归属除D_p一次，完整托管模块已替代时不再列。 | cp_supplier; cp_usage; W; storage timelines; replica basis; D_p | GB*h per declared reference flow | `itu-l1410-2024`; `w3c-dcat3-2024` |
| calc_transfer | cdn_distribution；网络工作驱动 | 保留指定供应接口方向层的实测实际字节，按匹配单位计重试填充预取验证及开销。GB=10^9字节仅用于同层，压缩解压正文应用记录及线路帧字节不同。核对传输图，同一交接源端收端观测不相加为额外整次交付，真实不同耗资源网络腿保留。流量仅驱动有据匹配供应负荷关系，不设通用每GB能量因子。 | cp_supplier; cp_delivery; interface/direction/layer; actual byte counters; D_p | Matched GB or work driver per declared reference flow | `itu-l1410-2024`; `ietf-rfc9111-2022` |
| calc_endpoints | endpoint_electricity; print_paper; black_toner; printed_paper_waste | 实测设备状态能量及有据主动全部使用份额，并发仅划分一次。W内耗纸采用sum_i 张数_i*面积_i_m2*定量_i_g_m2/1000或sum_i 张数_i*实测每张kg_i，二者不叠加。面积质量桥接正且有限，含水组成匹配；双面一张一个物理面积，失败打印耗真实纸。核对期初+收货-期末-未用退货外运。墨粉用实测库存充注平衡。纸EOL采用W内实处置来源群体或所代表消耗群体明确未来去向，同群体同阶段互斥；未来处理不叫W内处置。耗材去向不按硬件寿命摊销。归属除D_p一次。 | cp_usage; cp_endpoints; W; sheets/area/grammage or kg/sheet; stocks; toner; fate/cohort; D_p | MJ or kg per declared reference flow | `itu-l1410-2024` |
| calc_utilities | site_utilities各行 | 柴油用实际库存质量桥接，化石CO2=sum校准负荷特定kg/h*实际匹配h，含测试启动。所代表设备及新料回收仓储的R134a空气损失E=B0+P_in+I_asset-B1-P_out-W_out-O_asset：B0/B1设备仓储，P_in外部产品，P_out外运可用产品，W_out外运回收废物，I_asset/O_asset设备内含充注。内部回收复充抵消不作新生产，完整采购设备已含充注不再独立投入。每外运kg仅一类，已抽空量不再计O_asset。负残差不闭合须调查。水用共同水组分kg平衡W_makeup+W_other_in=W_blowdown+W_vapour+W_drift+W_other_out+delta_W_storage。各液流分别W_i=V_i*rho_i*f_water,i，采用自身温度组成的正且有限rho_i及[0,1]有限水分数；原生液质量用m_i*f_water,i，原生水组分蒸气飘水kg已是W_i。两库存状态分别按自身条件求质量。投入排污原生m3与水组分基本流kg分列，适用量只转换一次，不能原始体积相加后套单密度或把未知残差全作蒸气。其他夹带溶质另设种类。各原始行归属仅除D_p一次。 | cp_utilities; calibrated CO2; B0/B1/P_in/P_out/W_out/I_asset/O_asset; stream quantities/rho/f_water/storage; D_p | kg or m3 per declared reference flow | `itu-l1410-2024` |
| calc_optional_use | 画像内补充强度 | 年度情景资源X_x,p、实际画像分母D_p及全部使用单位分开。可选J_x,p=X_x,p/U_p仅限相同范围时期有证正且有限U_p且明确查询记录副本交付技术使用单位；等价J=A_x,p/(U_p/D_p)。已归一查询交付A不能再除其年度事件数，不从查询推记录、账户推人、秒推阅读、字节大小推版本等价。U_p零未知则派生值不可得而不抹资源。不同字段覆盖版本质量权益画像不能凭未限定Item(s)或每记录值比较。 | X_x,p; A_x,p; D_p; cp_query; cp_delivery; cp_usage; U_p | Explicit supplementary unit only | `itu-l1410-2024`; `w3c-dcat3-2024` |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |


### 数据质量要求

| requirement_id | 适用对象 | Requirement | 证据 |
| --- | --- | --- | --- |
| dq_function | Reference and category | 比较前匹配功能画像内容合同版本字段质量实际回执边界，单独技术格式不足。 | cp_profile; System Boundary profiles |
| dq_identity | Events and records | 保留逻辑父子记录版本字段图，未完未知成功不假定完成，仅需计量必要汇总非个人化证据。 | cp_query; cp_delivery |
| dq_lifecycle | Resources and coverage | 采实际创作更新既有清单物理池观测存量寿命质量精确供应流体平衡，披露缺失阶段置信。 | cp_content; cp_assets; cp_supplier; cp_utilities |
| dq_no_defaults | First inventory production | 不提供通用每查询记录GB能量、每用户记录数真人阅读率功率PUE硬件质量寿命内容复用寿命流体因子，按前景要求和明确缺口。 | Declared collection protocols |


## 9. 验证规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| vr_profile | 适用性参考 | 须实际最终内容功能、一个明确规范画像、全部版本覆盖质量终点限定、自身正且有限D_p及恰好1 Item(s)。事件画像归一不用年度Q，不作未限定跨画像比较。 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| vr_success | 逻辑事件记录 | 按W完成计数前核实完整应用结果交付，接纳有效零匹配查询但不虚构记录。拒绝分页子查询重试HTTP计数至真人捷径，最终完成版本未知仍未解决。 | `w3c-dcat3-2024`; `ietf-rfc9111-2022` |
| vr_allocation | 资源有限分母 | 全部数量权重有限，使用的D_p/H_ref寿命复用窗换算及分配全部使用分母正且有限。份额有限且在[0,1]，完整池份额去向核对。保留失败闲置预取更新负担，仅归属归一一次。 | `itu-l1410-2024` |
| vr_lifecycle | 内容资产供应流体 | 核对既有更新生产，避免直接存量供应份额重复；核对观测持有存量片、初始货运与实际维修、模型与实际EOL、供应替代、原生单位及完整制冷剂共同水质量平衡。缺失阶段身份不是零。 | `itu-l1410-2024` |
| vr_claims | 结果宣称 | 供应接口交付不证明完整端点使用阅读接收可达事实准确或科学审批。同年运营事件比率不是跨年任务群体足迹。参考供应UUID未核验仍明确，不宣称生产清单完整。 | `itu-l1410-2024`; `ietf-rfc9111-2022` |


## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 画像特定在线事实目录名单清单，年度情景及限定事件参考分开报告 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 匹配内容功能画像覆盖版本质量及供应或明确端点边界 |
| excluded_use | 未限定跨画像比较；替代网页搜索托管客户处理；推定阅读人数可达；边际或避免营销打印 |
| required_metadata | 画像D_p/W/H_ref、年度情景事件成功；集合键字段结构版本时间点更新完整性；接收边界；内容生产复用供应阶段；端点留存打印；资产存量寿命EOL及分配证据 |
| required_quality_disclosure | 匹配缺失身份阶段、实测模型资源、事实置信、事件回执完整性及真人使用不确定性，零派生单位限制 |
| update_trigger | 内容功能权益画像版本结构覆盖变化；更新留存查询完整回执变化；缓存CDN端点供应资产能量边界变化 |


## 11. 数据来源

| 来源标识 | 类型 | 参考 | 用途 |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version3.0 Explanatory Notes,30June2025: PDF440–441 subclass84313; PDF442 subclass84394; PDF431 subclass83710/83720 and PDF418–419 subclass83152/83159. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整类别及邻类供给功能区别，不给LCA因子 |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),7.2.2.4,7.2.3.5.1,7.3.2.3,7.3.3.1,7.3.3.6,7.3.3.8–9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 年度情景及可选具体功能单位、ICT服务生命周期分配；画像计数内容存量流体方法为声明作者协议，不是来源规定通用因子或完整符合证明 |
| w3c-dcat3-2024 | standard | W3C Data Catalog Vocabulary(DCAT) Version3,Recommendation22August2024;6.6–6.6.2,6.8 introduction,6.8.9–12,6.9–6.9.2 and11–11.1.1 before example. https://www.w3.org/TR/vocab-dcat-3/ | 条件性宽泛集合分发服务版本背景，可供给不等于实际交付，表示可不同保真，版本讨论非规范；不确定CPC范围事实质量或强制查询单位 |
| ietf-rfc9111-2022 | standard | IETF RFC9111, HTTP Caching,2022;2,3.3–3.4,4.2 introduction,4.3.3. https://www.rfc-editor.org/rfc/rfc9111.txt | 条件HTTP缓存部分正文强验证304技术证据，不证明应用成功真人阅读或环境因子 |
