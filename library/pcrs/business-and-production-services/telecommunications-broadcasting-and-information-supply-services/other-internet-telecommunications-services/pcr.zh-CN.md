---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.other-internet-telecommunications-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 其他互联网电信服务

## 1. 范围与适用性

本PCR覆盖经互联网供给、但不是互联网接入的电信功能。`unsd-cpc3-2025`中的互联网传真、电话、音频会议及视频会议为非穷尽示例。新增功能须有证据证明实际产出为互联网电信，并明确规范性功能画像；仅数字内容、软件托管或文件传输标签不能确立本类别。零售互联网接入及底层固定移动运营商服务，即使作投入，仍为不同产出。

主参考为一个配置特定年度画像服务，保留其可用性、有效使用、质量与边界。传真接收方页、完整电话会话分钟、会议会话分钟、参与实例分钟、端点、媒体流和真人数均为不同计量。不得混合异构画像或使用单一通用每分钟因子。已知传真电话音视频画像及其他功能准入门槛均为带稳定规则ID的规范性系统边界规则，并进入投影。

互联网传真包括实际存储转发及实时网关路由；纸张打印机和PSTN段为条件项，不是普遍必需。RFC2305与RFC3362提供路由示例，并不要求所有现代传真采用其中具体格式版本。实际RTP媒体可用`ietf-rfc7667-2015`区分点到点、中继转换、混合切换及选择转发拓扑；该文为Informational，不是功率模型，也不是传真或所有互联网通信的强制协议。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.other-internet-telecommunications-services |
| classification_refs | CPC 3.0: 84290 |
| covered_products | 互联网传真电话音视频会议；其他有证非接入互联网电信功能仅在明确规范性画像后纳入 |
| excluded_products | 以互联网接入为最终产出；单独内容创作分发或软件存储托管；未限定新增数字功能；独立底层运营商服务 |
| representative_product | 一个声明客户群、容量、质量及交付边界的年度画像特定互联网通信服务 |
| production_route | 画像特定控制、传真处理或实时媒体拓扑；实际网络网关；条件性端点打印；支持生命周期资源 |
| market_state | 已开通验收权益（含停机）及另行核实质量有效使用；不是许可账单、排队传真、原始媒体流或推测真人数 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 交付明确选定的非接入互联网电信功能及其声明验收边界 |
| How much | 1 Item(s)：一个限定年度画像服务；保留画像特定有效使用U_p及可用性Q_p，不用未限定混合服务数 |
| How well | 声明传真页面格式尺寸分辨率色彩及接收回执层级，或电话媒体编解码质量、时延丢包、参与状态规则、拓扑、网络端点范围、容量并发及实际与要求服务质量 |
| How long or cycle | W=[t0,t1)为指定连续UTC观测年及实际H_ref小时；有效传真页或连接参与会话区间与年度权益（含闲置停机）分开 |
| reference_flow_link | annual_profile_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 年度画像特定互联网电信服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 功能画像；客户群及容量；年度H_ref/Q_p；验收使用U_p及精确单位；成功回执终点；传真页规格；逻辑通信参与端点流映射；保持静音摄像关闭资格；拓扑编解码质量；网络网关所有权阶段；端点打印录制边界；实际留存；共享资源分配；资产持有观测时间片日历寿命 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| annual_reference | annual_profile_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 一件为声明年度一个明确同质功能画像配置，不是一传真页、呼叫、参与者、设备、媒体流或真人。不同画像保持独立数据集结果。 |
| annual_availability | 画像服务供给 | 时间 | h | 定义W=[t0,t1)为实际连续UTC观测年，H_ref=duration(W)小时，不假定8760。对唯一同质服务实例j，C_j为已开通验收服务权益区间，权益有效期间包括闲置、停机故障维修，直至到期退订停用。Q_p=sum_j duration(W与union C_j交集)/H_ref。主分母采用服务权益而非正常运行或实际就绪小时；停机及交付质量单报，不能暗中从Q_p剔除。一个j为声明客户群体容量服务包，不是每账户成员端口；合并其别名，不合并真正独立j。零使用不抹去权益。 |
| usage_units | 画像特定U_p | 精确定义使用量 | recipient-page；call-session-min；participation-instance-min | 仅采用选定规范画像定义单位。不假定页至分钟、会话至参与或端点至真人换算。会议会话时长及成员占用分别保留；名称相同的音视频单位仍为不同画像。 |
| electricity_unit | 电力卡片 | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 计量交流使用点kWh*3.6=MJ；该流未指定供应方电压地理供电结构。端点电池测量须有证插座电量充电桥接，不假定100%效率。 |
| storage_basis | 临时消息录制存储 | 容量时间 | GB*h | 1GB=10^9字节，采用实际存储字节及经过留存小时，逻辑物理副本基准匹配供应LCI。GiB/月计费须明确字节日历桥接，不设每页每分钟固定字节或假定副本因子。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 一个已开通验收功能画像权益配置（含停机）及观测W，附服务使用身份图及所有者阶段映射 |
| starting_condition_role | 年度能力及有效通信产出；保留闲置失败资源及既有硬件生命周期 |
| product_classification_scope | 非接入互联网电信；四示例及明确规范定义后的有源新增画像，不是所有在线内容托管 |
| recursive_input_rule | 按精确功能参考单位质量、所有权及生命周期阶段界定采购处理存储网络运营商应用模块；在该处停止递归并保留上游LCI。未知或不匹配模块为缺口，不是零 |
| upstream_dataset_requirement | 匹配电力、设备设施制造运输维护退役及实际网络云运营商模块；纳入打印时须匹配纸墨粉及有据下游去向 |
| disclosure | 仅供应方或端点纳入交付；传真回执层级打印边界；媒体拓扑及逻辑身份映射；画像分配留存供应重叠及生命周期遗漏 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| sb_profile_fax | profile_fax | 互联网传真保留年度已开通权益（含停机）及U_fax=成功接收方页面副本，固定页面格式尺寸分辨率色彩，明确终点验收层级：接收传真协议处理确认，或有证可读存储交付；仅明确纳入时包括打印。SMTP accepted或排队不证明最终传真处理打印。同一任务接收方页面成功跨日志重试去重；另行请求重送或另一已确认接收方为不同交付。整消息全成全败验收须整份文档成功；仅有支持页面确认时才计部分页。网关PSTN段及实际端点打印为条件项，失败仍承担资源。 以终点确认完成时刻落在W内计年度U；同年资源/完成比率不等于跨年任务群体完整足迹。 | `unsd-cpc3-2025`; `ietf-rfc2305-1998`; `ietf-rfc3362-2002` |
| sb_profile_voice | profile_voice | 互联网电话U_voice为声明交付质量及保持静音规则下的完整逻辑呼叫连接会话分钟。双端或多个SIP运营商媒体腿的呼叫，仅按合格连接时间线计一次，不逐端点流腿计。无人接听、建立失败及重试资源留年度分子，不创造完成呼叫使用。声明呼叫形态；真实升级音视频会议时切分相应画像，不重复同一功能区间。 先验证所需端到端各方路径及质量同时合格，再与W求交并去除完整呼叫重复表示；不是子腿连接区间任意并集。 | `unsd-cpc3-2025`; `ietf-rfc7667-2015`; `itu-l1410-2024` |
| sb_profile_audio | profile_audio | 音频会议U_audio为合格连接逻辑参与实例分钟，不是真人人分钟。参与键为一个明确映射应用会话成员；仅有核实成员映射时合并多个端点连接，否则参与单位仍未解决，不能由设备SSRC数推断。会议会话时长另测并记录N(t)。一会议室实例可服务多人，一人可有多个成员身份。允许静音收听保持状态须明确资格，候场失败加入不创造有效参与，但其资源保留。 计时须与明确观测W求交。 | `unsd-cpc3-2025`; `ietf-rfc7667-2015` |
| sb_profile_video | profile_video | 视频会议U_video采用同样核实逻辑参与实例计时方法，但为独立视频质量画像，须声明交付接收分辨率帧率、音频共享屏幕、摄像关闭状态、编解码层、布局及实际拓扑。同一成员的音视频流及录制不是新增参与者，视频会议音轨不能同时算另一完整音频会议产出。端点与真人占用另行测量。 | `unsd-cpc3-2025`; `ietf-rfc7667-2015` |
| sb_profile_other | profile_other_admission | 四示例不穷尽。其他功能仅在有源证明非接入互联网电信适用性，并新增明确规范画像，定义交付功能质量、可用性成功、身份及维度具体使用单位后纳入。不得自动把内容软件存储托管或无据功能映射本类别，也不能借用传真呼叫会议分母。 | `unsd-cpc3-2025` |
| sb_topology | 实际媒体路径 | 实际采用RTP时区分端到端、转换中继、媒体混合切换及SFM/SFU实现。测量真实端点服务器转发复制、解码混合转码加密工作；端点RTP会话SSRC数不是通信会话或真人数。RFC7667描述拓扑，不是固定每参与者流数或节能因子。不能把RTP拓扑强加存储转发传真。 | `ietf-rfc7667-2015` |
| sb_lifecycle | 物理生命周期 | 纳入应归属制造设施范围、部署运输、实际运行闲置失败支持、软件修理更换及退役。资产非使用阶段与计量使用分开，完整生命周期供应包已含使用能量须拆分替代。同机物理设备跨角色画像仅入清单一次。 | `itu-l1410-2024` |
| sb_supplier | 嵌套模块及网关腿 | 各云存储网络固定移动模块匹配自身限定单位接口，不同容量媒体质量留存地理分别实例化。完整模块替代已覆盖自有硬件电力上游阶段。传统电话腿分钟不是另一完整互联网呼叫或传真页；预留中继阶段仅保留一次，含零使用可用性。 | `itu-l1410-2024`; `ietf-rfc2305-1998`; `ietf-rfc3362-2002` |
| sb_endpoints_print | 交付端点及打印 | 声明仅供应方或端点纳入范围。完整用户通信须恰好一次加入实际端点设备电力及订户接入，并分摊所有功能使用。邮箱解码器传真回执与打印纸不同，纸墨粉打印及声明留存寿命末期仅在选定打印终点研究实际要求时纳入，否则披露下游边界。不假定设备真人或页至纸张比例。 在交流插座或PoE供电PSE输入测量，受电PD线缆转换器边界有证，损耗及端点供电仅计一次。网络场址电表已含PoE时替代已含端点供电，不再叠加。实际独立IP桌面电话、独立ATA及模拟电话各用自身资产卡；集成完整包替代所含组件。 | `itu-l1410-2024`; `ietf-rfc2305-1998` |
| sb_atomic_extensions | 实际额外物理流 | 卡为常见具体交换，不是封闭物料表。完整供应模块未覆盖时，按实际另设台式机显示摄像耳机、其他打印机墨纸、运输燃料制冷剂、处理废物及基本种类卡。不虚构每页每分钟功率墨粉排放密度因子，实际未表达阶段仍不完整。 | `itu-l1410-2024` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| service_control | 服务控制与支持 | required | 选定功能画像的实际可用性信令及运营支持 | 年度功能画像模块 | 1 Item(s) |
| fax_service | 互联网传真处理 | conditional | 实际互联网传真画像路由，含存储转发或实时网关变体 | 年度功能画像模块 | 1 Item(s) |
| realtime_media | 实时电话与会议 | conditional | 实际电话音视频画像拓扑；仅存在时有中央媒体处理 | 年度功能画像模块 | 1 Item(s) |
| network_gateway | 传输与电话网互通 | required | 实际通信传输；电话网关及腿按实际路由条件纳入 | 年度功能画像模块 | 1 Item(s) |
| user_endpoints | 条件性用户端点模块 | conditional | 纳入端点研究边界；纸墨粉仅实际范围内打印适用 | 年度功能画像模块 | 1 Item(s) |
| site_utilities | 冷却与备用公用工程 | conditional | 供应阶段尚未覆盖的实际站点冷却备用技术 | 年度功能画像模块 | 1 Item(s) |
| service_delivery | 年度功能画像交付 | required | 一个同质画像、客户群容量及年度区间 | 年度功能画像模块 | 1 Item(s) |

### 过程：服务控制与支持（`service_control`）

#### 输入

##### 产品流

###### 服务控制及支持用电（`control_electricity`）

计量开通认证信令排队监测、软件开发、运行及客服，含闲置可用性。采用不重叠插座或站点电表；同一设施开销已含时不能再乘冷却或PUE因子。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_control_electricity)
  - 上限：max(H_control_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 control_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 信令服务器制造份额（`signalling_server`）

仅实际应归属控制信令的物理服务器存量适用。传真媒体控制同机部署时划分其生命周期份额，不能每个角色都创造整台服务器；保留型号组件范围及日历寿命。

- 选定流：通信信令服务器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 采购托管通信处理（`hosted_processing`）

仅实际外供同质处理类别适用，保留容量拓扑、服务单位及覆盖控制传真媒体电力资产阶段。完整供应模块替代已覆盖自有处理与硬件；云计费小时或价格不是电量或物理服务器数量。

- 选定流：托管互联网通信处理服务
- 流属性/单位：时间 / h
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_hosted_processing)
  - 上限：max(H_hosted_processing)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 hosted_processing
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 应用服务器退役份额（`server_waste`）

选用服务器LCI未含退役时，采用每物理单元实测证明kg、相同观测期间日历寿命份额及回收情景。同一服务器不同角色记录不乘算退役质量，完整供应寿命末期替代本阶段。

- 选定流：废通信应用服务器
- 流属性/单位：质量 / kg
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_server_waste)
  - 上限：max(H_server_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 server_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：互联网传真处理（`fax_service`）

#### 输入

##### 产品流

###### 传真处理用电（`fax_electricity`）

仅实际互联网传真路由适用，核算图像转换、存储转发队列、校验、实时传真中继网关处理及全部重试失败。直接实时路由未必有邮件队列，不重复控制媒体电表或供应模块已含处理。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_fax_electricity)
  - 上限：max(H_fax_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 fax_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 传真服务器制造份额（`fax_server`）

按物理宿主及观测日历寿命分配纳入实际自有传真处理服务器存量。逻辑传真通道、文档、页面或云实例不是另一整台物理服务器。

- 选定流：互联网传真服务器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 临时传真消息存储（`fax_storage`）

仅其他完整托管模块范围外实际消息图像存储适用。存储字节及实际留存时长的逻辑或物理副本基准须匹配供应方；页面不是字节，失败重试消息仍消耗存储。

- 选定流：临时传真消息存储服务
- 流属性/单位：存储容量时间 / GB*h
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

### 过程：实时电话与会议（`realtime_media`）

#### 输入

##### 产品流

###### 实时媒体处理用电（`media_electricity`）

实际电话音视频路由按真实位置测量编解码、中继、选择转发、混合转码及加密工作。端到端直连媒体可无中央媒体处理器，但仍有端点网络控制资源；拓扑名称不提供功率因子。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_media_electricity)
  - 上限：max(H_media_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 media_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 媒体服务器制造份额（`media_server`）

仅实际使用的物理媒体服务器适用，保留CPU/GPU型号及同机分配。RTP流、SSRC、参与成员或混合进程不是独立物理机器；采用与退役相同观测日历区间及供应阶段范围。

- 选定流：实时通信媒体服务器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 条件性通信录制存储（`recording_storage`）

仅声明通信服务实际包含录制留存时适用，保留压缩副本时长。不自动纳入无限期内容归档，不因录制流创造另一会议参与者，也不叠加完整托管模块已含存储。

- 选定流：通信录制存储服务
- 流属性/单位：存储容量时间 / GB*h
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

### 过程：传输与电话网互通（`network_gateway`）

#### 输入

##### 产品流

###### 自有网络网关用电（`network_electricity`）

纳入实际单独计量连接中继与协议互通设备；排除宿主服务器或供应电表已含网卡网关工作。失败加入、振铃及传真尝试即使无成功使用单位，仍为资源负荷。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_network_electricity)
  - 上限：max(H_network_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 network_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 网络路由器制造份额（`network_router`）

仅完整供应或宿主网络数据未含的实际单独自有路由硬件适用，映射物理资产ID及容量份额，不按每会话一台路由器计。

- 选定流：通信网络路由器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 互联网电话网关制造份额（`protocol_gateway`）

仅实际自有传真电话网互通设备适用。记录固定移动接口及编解码传真角色；完整传真媒体服务器或运营商模块已含的功能不是额外设备。

- 选定流：互联网至电话网络网关设备
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 供应方互联网传输（`provider_transport`）

采用实际供应方网络容量时间交接及匹配供应生命周期模块；不同地理容量分别实例化。小时或字节收费不能暗示能量，完整传输模块替代其已含路由器资产电力阶段。

- 选定流：供应方侧互联网数据传输服务
- 流属性/单位：时间 / h
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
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

###### 条件性订户互联网接入（`subscriber_access`）

仅端点纳入服务或研究需要供应方传输外实际订户接入腿时适用。声明位置技术容量所有权及上游阶段，不经重叠供应包重复末端或骨干阶段。

- 选定流：订户互联网接入服务
- 流属性/单位：时间 / h
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

###### 条件性固定电话网腿（`fixed_call_leg`）

仅实际经固定电话网网关发起或终接传真电话时适用。保留腿方向及不含计费取整的实际连接时长；供应分钟为资源投入，不是额外成功传真页或完整呼叫分钟。须包含或另识别预留闲置中继覆盖。

- 选定流：固定网络电话呼叫服务
- 流属性/单位：时间 / min
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

###### 条件性移动电话网腿（`mobile_call_leg`）

仅互联网通信实际与移动运营商互通时适用。记录腿接口及实际供应单位；最终互联网服务不能把全部移动接入终端活动变成自身产出。保留失败闲置覆盖且不重复供应阶段。

- 选定流：移动网络电话呼叫服务
- 流属性/单位：时间 / min
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

###### 条件性电话中继可用性（`trunk_availability`）

仅呼叫服务模块未含、且单独供给的预留闲置网关中继阶段适用。保留线路容量及实际就绪区间；连接分钟为零不能删除其负荷。完整整中继供应包替代其已覆盖可用性及呼叫阶段投入。

- 选定流：电话网关中继可用服务
- 流属性/单位：时间 / h
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_trunk_availability)
  - 上限：max(H_trunk_availability)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 trunk_availability
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 网络路由器退役份额（`router_waste`）

上游未含时采用实际路由器每件kg、观测期间日历寿命比例及回收处理情景。虚拟网络或会话数量不创造另一退役路由器。

- 选定流：废通信网络路由器
- 流属性/单位：质量 / kg
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_router_waste)
  - 上限：max(H_router_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 router_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 电话网关退役份额（`gateway_waste`）

仅完整供应寿命末期范围外单独建模的实际设备适用，采用实测证明件质量及相同日历寿命份额基准。

- 选定流：废互联网电话网络网关设备
- 流属性/单位：质量 / kg
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_gateway_waste)
  - 上限：max(H_gateway_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 gateway_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：条件性用户端点模块（`user_endpoints`）

#### 输入

##### 产品流

###### 条件性端点用电（`endpoint_electricity`）

端点纳入画像或研究中实测实际设备媒体状态电量，包含有证充电损耗。一个参与实例不是一台设备，并行功能非通信使用只分摊一次。在交流插座或PoE供电PSE输入测量，受电PD线缆转换器边界有证，损耗及端点供电仅计一次。网络场址电表已含PoE时替代已含端点供电，不叠加。实际独立IP桌面电话、独立ATA及模拟电话各用自身资产卡；集成完整包替代所含组件。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_endpoints`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_endpoint_electricity)
  - 上限：max(H_endpoint_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 endpoint_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 笔记本电脑制造份额（`laptop`）

仅声明端点模块内实际笔记本路由适用，保留唯一物理存量型号寿命及全部相关使用分配。不按RTP流乘算制造，也不从参与者数推断。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 智能手机制造份额（`smartphone`）

仅实际智能手机互联网通信端点适用。其接入充电及其他应用须明确范围份额；互联网电话会议活动不自动等于整个手机生命周期。

- 选定流：智能手机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### IP桌面电话制造份额（`ip_desk_phone`）

仅实际端点纳入的IP桌面电话路由适用。采用唯一物理型号组件、观测持有片、有据日历寿命及全部使用份额。集成ATA听筒电子组件和完整供应模块不再重复。网络互通网关为另一角色非本端点，交流PoE供电损耗遵循端点电量仅计一次边界。

- 选定流：IP桌面电话
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ip_desk_phone)
  - 上限：max(H_ip_desk_phone)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 ip_desk_phone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 模拟电话适配器制造份额（`analogue_adapter`）

仅实际独立ATA将模拟终端接入互联网服务适用。记录实际型号端口组件、观测持有片日历寿命及全部使用份额，端口注册数不增加物理设备。路由器电话集成ATA或完整端点供应包替代所含单独ATA制造。实际交流USB或PoE供电损耗仅计一次。

- 选定流：模拟电话适配器（ATA）
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_analogue_adapter)
  - 上限：max(H_analogue_adapter)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 analogue_adapter
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 模拟电话制造份额（`analogue_telephone`）

仅独立ATA后实际单独模拟电话适用。保留型号听筒底座组件供电边界、观测持有片有据日历寿命及全部使用分配。不假定每参与者一电话或零电耗，经ATA线路或其他适配器供电只计一次。集成电话ATA包替代所含单独组件。

- 选定流：模拟电话设备
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_analogue_telephone)
  - 上限：max(H_analogue_telephone)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 analogue_telephone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 传真终端制造份额（`fax_terminal`）

仅范围内实际互联网感知或互通的收发传真设备适用。记录扫描打印是否集成；无纸邮箱路由不需要虚构传真机扫描仪打印机。

- 选定流：传真终端设备
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 会议室会议终端份额（`conference_terminal`）

仅实际完整会议室端点适用，并注明内含显示摄像音频组件。一台会议室设备可代表多人，不能由设备数推导真人数，也不能重复内含外设。

- 选定流：会议室视频会议端点设备
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 条件性传真打印纸（`print_paper`）

仅选定传真终点研究范围实际打印适用。采集物理纸张面积尺寸、定量基准及含水组成，或实测每张kg。各纸类m_paper=sum(张数_i*面积_i_m2*定量_i_g_m2/1000)，也可sum(张数_i*实测每张kg_i)，二者不叠加。双面也仅一张物理面积，实际失败浪费打印照计耗纸。期初+收货-期末-未用退货外运与W内消耗张数质量核对。成功接收方页及图像面不是纸张；热敏其他纸另卡。

- 选定流：未涂布办公打印纸
- 流属性/单位：质量 / kg
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_endpoints`
- 来源：`itu-l1410-2024`

###### 条件性黑色墨粉（`black_toner`）

仅实际黑色激光打印路由适用，使用墨盒墨粉质量平衡与打印记录，不设每传真页默认墨粉因子。其他墨水颜色须单独具体化学品或产品卡；集成打印机不是额外整台传真终端。

- 选定流：黑色激光打印机墨粉
- 流属性/单位：质量 / kg
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_endpoints`
- 来源：`itu-l1410-2024`

#### 输出

##### 废物流

###### 笔记本退役份额（`laptop_waste`）

供应生命周期数据未含时，采用实际每台kg、相同持有观测比例寿命及有据回收处理。

- 选定流：废笔记本电脑
- 流属性/单位：质量 / kg
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_laptop_waste)
  - 上限：max(H_laptop_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 laptop_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 智能手机退役份额（`smartphone_waste`）

仅上游未含退役时适用，采用实测证明件质量及匹配设备使用服务份额；重新连接不代表另一台手机退役。

- 选定流：废智能手机
- 流属性/单位：质量 / kg
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_smartphone_waste)
  - 上限：max(H_smartphone_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 smartphone_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### IP桌面电话退役份额（`ip_desk_phone_waste`）

仅实际独立设备且上游完整包未含退役时适用。采用实测证明整机kg/台、相同观测持有片日历寿命及全部使用份额、有据回收处理。不重复集成组件或网络互通网关，不设默认质量寿命。

- 选定流：废IP桌面电话
- 流属性/单位：质量 / kg
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ip_desk_phone_waste)
  - 上限：max(H_ip_desk_phone_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 ip_desk_phone_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 模拟电话适配器退役份额（`analogue_adapter_waste`）

仅实际独立设备且上游完整包未含退役时适用。采用实测证明整机kg/台、相同观测持有片日历寿命及全部使用份额、有据回收处理。不重复集成组件或网络互通网关，不设默认质量寿命。

- 选定流：废模拟电话适配器（ATA）
- 流属性/单位：质量 / kg
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_analogue_adapter_waste)
  - 上限：max(H_analogue_adapter_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 analogue_adapter_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 模拟电话退役份额（`analogue_telephone_waste`）

仅实际独立设备且上游完整包未含退役时适用。采用实测证明整机kg/台、相同观测持有片日历寿命及全部使用份额、有据回收处理。不重复集成组件或网络互通网关，不设默认质量寿命。

- 选定流：废模拟电话设备
- 流属性/单位：质量 / kg
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_analogue_telephone_waste)
  - 上限：max(H_analogue_telephone_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 analogue_telephone_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 传真终端退役份额（`fax_terminal_waste`）

完整设备包未含时采用物理终端存量寿命及实测每台kg，不再重复计内含扫描打印部分。

- 选定流：废传真终端设备
- 流属性/单位：质量 / kg
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_fax_terminal_waste)
  - 上限：max(H_fax_terminal_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 fax_terminal_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 会议室终端退役份额（`conference_terminal_waste`）

仅实际完整会议室端点单独需要寿命末期时适用，采用实测质量、相同观测日历寿命份额及回收情景，不乘参会人数。

- 选定流：废会议室视频会议端点设备
- 流属性/单位：质量 / kg
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_conference_terminal_waste)
  - 上限：max(H_conference_terminal_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 conference_terminal_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性打印传真纸寿命末期（`printed_paper_waste`）

对本纸张流选择并标明互斥归属基准：W内实际发生处置（实测质量组成及来源群体，可含往年留存文档），或本年度研究所代表耗纸群体的未来最终寿命末期模型。后者跟踪消耗群体留存库存、有证未来去向时间及墨粉组成桥接，是未来情景，不是观测年度已处置。不将同群体同阶段两种方法相加，不假定新纸即弃；完整纸LCI寿命末期包替代已含阶段。

- 选定流：废印刷办公纸
- 流属性/单位：质量 / kg
- 数量规则：声明年度画像最终应归属交换数量；每声明的参考流。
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

### 过程：冷却与备用公用工程（`site_utilities`）

#### 输入

##### 产品流

###### 备用发电机柴油（`backup_diesel`）

通过质量库存平衡纳入试机、停电与待机支持实际燃料；升至质量换算须有实测密度和温度。不得把内部发电另当一份采购投入。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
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
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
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
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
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
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

#### 输出

##### 产品流

###### 可用R134a产品对外退回（`r134a_return`）

P_out记录实际对外输出或退回的可用产品，与回收废物及空气损失分开。该量用于闭合平衡，不自动产生避免新料生产抵扣。

- 选定流：可再用1,1,1,2-四氟乙烷制冷剂
- 流属性/单位：质量 / kg
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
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
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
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
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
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
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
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
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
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
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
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
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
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
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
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

### 过程：年度功能画像交付（`service_delivery`）

#### 输出

##### 产品流

###### 年度画像特定服务（`annual_profile_service`）

主产出为一个声明年度功能画像配置。传真页、语音会话及音视频参与单位保留画像特定派生使用量，不悄然混合画像或单位。

- 选定流：年度画像特定互联网电信服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_service`
- 来源：`itu-l1410-2024`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| al_profiles | 功能画像及混合宿主 | 优先拆直接计量画像资源，否则逐实际共享物理池按有支持预留处理使用关系分配。传真页与呼叫会议分钟不是可相加工作驱动。同机服务器客户设备角色份额须在所有相关画像功能含非通信使用间合计为一。 | `itu-l1410-2024` |
| al_baseline | 闲置可用性及可变负载 | 保留已开通闲置失败冗余容量、信令队列及备用。基础量按有证明可比硬件资源预留或服务就绪承诺分配，可变工作采用测量负载关系下实际CPU/GPU媒体网络存储活动。席位通道许可数或云账单无核实桥接不能当功率。有效使用为零不能删除可用性负荷。 | `itu-l1410-2024` |
| al_media_work | 媒体拓扑 | 实际编解码混合转码、选择转发副本、加密中继存储按发生处归属。多传输腿SSRC可产生真实工作，但不能创造额外逻辑呼叫参与者；P2P无中央媒体工作时仍有端点网络负荷。不假定通用混合器SFU因子。 | `itu-l1410-2024`; `ietf-rfc7667-2015` |
| al_endpoints | 共享用户设备 | 按ITU指导在适当情况下采用实测主动服务时间及其他相关使用分摊用户设备；重叠使用须有支持划分，不能两份全量。短使用不删除年度持有闲置生命周期。专属预留端点可需其他有证明可用性驱动，零未知分母须待审。不从会议室设备推真人，也不由原始端点流推参与者。 | `itu-l1410-2024` |
| al_lifecycle | 非使用阶段及纸张去向 | 硬件纳入阶段采用匹配资产观测持有日历寿命份额，保留供应回收约定，声明一致性前评估ITU7.3.3.6。纸墨粉消耗采用实际年度消耗，不按硬件折摊。退回产品回收废物或避免打印出行不自动产生额外抵扣，完整供应阶段替代单独建模副本。 | `itu-l1410-2024` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | service_delivery | 年度画像及质量 | 开通验收及服务规格 | 唯一服务实例j及别名；客户群体容量服务包；画像配置质量；UTC W=[t0,t1)/H_ref；已开通验收权益区间C_j含停机维修；另计实际就绪及质量区间；完成使用时间戳及跨入流出年任务链接；成功终点；U准确单位；供应端点打印记录边界；实际协议 | 核实实际已开通验收权益及声明质量边界而非仅付款；权益未终止的停机不从Q_p剔除，就绪质量另报；配置变化分开，同W资源与完成时刻裁剪；保留失败零使用，年度运营比率不冒充跨年任务群体足迹 | h; Item(s); profile-specific units | 事件状态记录；每月核对 | 相同明确观测W；事件数量积分裁剪；采样外推显式 | 全部所代表画像用户宿主端点供应方 | 每声明的参考流 | 归一前保留年度原始资源、成功身份质量证据、全部正分母、观测片单位桥接及供应范围 |
| cp_fax | fax_service | 确认接收方页 | 任务接收方页及回执日志 | 规范任务请求ID；接收方；页序；文档页数格式尺寸分辨率色彩；路由版本；尝试重复；排队SMTP处理传真协议打印状态时间；实际回执终点证明；部分或全成全败规则；打印映射 | 核对接收网关完成及宣称终点，同任务接收方页成功去重；最终回执无支持则成功页U未知，不能用排队页代替，保留全部失败重试资源 | recipient-page; document; actual seconds/bytes | 事件状态记录；每月核对 | 相同明确观测W；事件数量积分裁剪；采样外推显式 | 全部所代表画像用户宿主端点供应方 | 每声明的参考流 | 归一前保留年度原始资源、成功身份质量证据、全部正分母、观测片单位桥接及供应范围 |
| cp_voice | realtime_media | 完整电话呼叫计时 | 逻辑呼叫会话及腿图 | 逻辑通信ID；请求分叉重连图；完整呼叫所需双方各方及端到端路径质量映射；端点SIP运营商媒体腿ID；连接保持静音失败未知区间；方向；编解码质量；实际画像转变；W及原始振铃重试工作 | 先核实所需端到端各方路径同时可用及质量合格，完整呼叫时间线与W求交，再对其重复表示取并集，不能对任意已连接子腿取并集。子腿流是资源记录非更多完整呼叫；升级会议互斥切分，未知合格性保持未解决。 | s; call-session-min | 事件状态记录；每月核对 | 相同明确观测W；事件数量积分裁剪；采样外推显式 | 全部所代表画像用户宿主端点供应方 | 每声明的参考流 | 归一前保留年度原始资源、成功身份质量证据、全部正分母、观测片单位桥接及供应范围 |
| cp_conference | realtime_media | 逻辑会议参与 | 会话成员端点状态图 | 逻辑通信会话ID；参与实例键；核实成员端点重连映射；加入离开合格媒体状态；候场静音摄像关闭规则；实际N(t)；独立会话时长；端点SSRC媒体源层映射；编解码分辨率帧率布局拓扑；仅直接观测时有人数 | 会话及成员区间先与W求交，再将同一核实成员合格重叠区间取并集；不同成员流端点真人分开，成员映射或合格状态未知保持未解决，不以端点SSRC数回退。 | s; participation-instance-min; session-min | 事件状态记录；每月核对 | 相同明确观测W；事件数量积分裁剪；采样外推显式 | 全部所代表画像用户宿主端点供应方 | 每声明的参考流 | 归一前保留年度原始资源、成功身份质量证据、全部正分母、观测片单位桥接及供应范围 |
| cp_capacity | service_control; fax_service; realtime_media; network_gateway | 共享资源承诺及工作 | 物理宿主资源及工作负载记录 | 唯一设备池；所有画像功能预留；实际CPU/GPU编解码中继混合存储网络工作；闲置可变状态；宿主角色重叠；可比驱动单位；测量负载关系；全部其他用户功能 | 计量物理池仅划分一次，不将页分钟参与维度合成一个驱动，也不由标签账单许可推功率。保留实际扇出处理而不乘功能使用 | resource-specific units; h; bytes | 事件状态记录；每月核对 | 相同明确观测W；事件数量积分裁剪；采样外推显式 | 全部所代表画像用户宿主端点供应方 | 每声明的参考流 | 归一前保留年度原始资源、成功身份质量证据、全部正分母、观测片单位桥接及供应范围 |
| cp_energy | service_control; fax_service; realtime_media; network_gateway | 计量电力及开销 | 电表及媒体状态负载测试 | 电表宿主层级；插座kWh；画像站点；实测基础可变功率；编解码状态拓扑；冷却PUE边界；闲置失败备用；时间覆盖；供应重叠 | 跨实际负载媒体状态核对总表及不重叠分表，并有校准覆盖。不对设施总表再加PUE冷却，也不使用编解码名称功率因子 | kWh; h | 事件状态记录；每月核对 | 相同明确观测W；事件数量积分裁剪；采样外推显式 | 全部所代表画像用户宿主端点供应方 | 每声明的参考流 | 归一前保留年度原始资源、成功身份质量证据、全部正分母、观测片单位桥接及供应范围 |
| cp_assets | service_control; fax_service; realtime_media; network_gateway; user_endpoints; site_utilities | 观测硬件生命周期 | 资产型号使用及供应阶段记录 | 唯一物理存量型号组件；观测UTC起止H_ref；资产服务持有起止及不重叠库存片；日历寿命年桥接；每完整设备kg；回收比例处理；宿主画像功能端点使用份额含其他使用；完整供应阶段 | 同机角色及全部端点成员中每物理资产计一次，采用观测持有交集，不用总年龄或通电小时。测件质量换算并保留实际处理原位情景 | Item(s); kg; h; year | 事件状态记录；每月核对 | 相同明确观测W；事件数量积分裁剪；采样外推显式 | 全部所代表画像用户宿主端点供应方 | 每声明的参考流 | 归一前保留年度原始资源、成功身份质量证据、全部正分母、观测片单位桥接及供应范围 |
| cp_supplier | service_control; fax_service; realtime_media; network_gateway | 采购处理存储网络运营商 | 限定供应活动及阶段矩阵 | 供应SKU功能；实际单位有支持换算；容量拓扑编解码；逻辑物理存储字节留存；网络电话交接腿方向；实际连接秒及计费区别；预留中继覆盖；地理质量；资产使用退役范围；所有者阶段重叠 | 绑定匹配完整或部分供应模块并拆不同类。服务h、GBh、呼叫min不是未限定钱能量或最终成功；保留零使用供应可用性并替代已覆盖自有阶段 | h; GB*h; min; supplier reference unit | 事件状态记录；每月核对 | 相同明确观测W；事件数量积分裁剪；采样外推显式 | 全部所代表画像用户宿主端点供应方 | 每声明的参考流 | 归一前保留年度原始资源、成功身份质量证据、全部正分母、观测片单位桥接及供应范围 |
| cp_endpoints | user_endpoints | 实际端点能量打印去向 | 设备使用插座电表打印库存去向记录 | 物理设备型号组件边界及核实成员映射；插座PoE供电PSE受电PD充电电表层级损耗；全部主动并发离线使用；打印终点；物理张数面积_m2尺寸双面失败打印；定量_g_m2及含水组成基准或实测kg每张；期初收货期末未用退货库存；墨粉平衡；纸EOL基准为W内实处置及来源群体或未来消耗群体情景时间留存去向；供应重叠 | 实测设备打印及全部使用份额；纸面积定量或实测质量仅桥接一次，核对库存失败双面。实际观测年处置与未来耗纸群体EOL区分，同群体同阶段互斥。PoE供电充电损耗边界仅计一次，不设设备人页至张默认比例。 | kWh; s; sheets; kg; profile units | 事件状态记录；每月核对 | 相同明确观测W；事件数量积分裁剪；采样外推显式 | 全部所代表画像用户宿主端点供应方 | 每声明的参考流 | 归一前保留年度原始资源、成功身份质量证据、全部正分母、观测片单位桥接及供应范围 |
| cp_utilities | site_utilities | 完整流体及排放平衡 | 库存电表回收及测量记录 | 柴油库存密度、校准CO2 kg/h及观测h；R134a设备新料回收B0/B1、来源P_in、可用P_out、废物W_out、设备充注I_asset/O_asset及内部回收；各水流相态原生V_i或m_i、温度组成密度rho_i及水分数f_water,i；蒸气飘水水kg、储量转移及夹带溶质 | 以有证条件、签署回收处理及校准覆盖核对实际设备仓储及共同水组分质量边界。缺失流因子保持缺失，不置零 | kg; kg/h; h; m3; kg/m3; kg/kg | 事件状态记录；每月核对 | 相同明确观测W；事件数量积分裁剪；采样外推显式 | 全部所代表画像用户宿主端点供应方 | 每声明的参考流 | 归一前保留年度原始资源、成功身份质量证据、全部正分母、观测片单位桥接及供应范围 |

### 计算规则

每个画像p及其客户群容量质量类别保持分开。画像转换须切分，不能以全量重复资源计多个完整功能。Q_p表示已开通验收年度权益（含停机），不是实际就绪运行时间或使用U_p；失败尝试、静音闲置可用性及修理保留在相应年度资源分子。U_p未知或为零时派生强度不可用，不能删除年度资源。

全部数量权重须有限。H_ref、Q_p、寿命、实际单位换算支持及使用的各分配使用分母须正且有限；水回收份额有限且在[0,1]。零未知参与、主动使用或成功页分母不能填默认值。保留观测不确定性及身份质量缺口，不宣称完整使用结果。

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_service | annual_profile_service | W=[t0,t1)为声明UTC观测年，H_ref=duration(W)小时。每唯一同质画像客户群体容量质量服务实例j的C_j为已开通验收权益区间。Q_p=sum_j duration(W与union C_j交集)/H_ref。权益持续期间C_j保留停机维修闲置，并非实际就绪运行时间，后者与质量失败另测。同j别名合并，日期重叠的真正独立j仍保留。主产出=1 Item(s)，不是Q_p。原始观测年度运行资源行、使用区间及存储积分均用相同W。应归属非使用阶段及明确选定耗纸未来EOL情景保留实际模型时间，年度归属不声称未来处理在W内发生；失败部分工作及未知状态资源负担保留，不虚构有效使用。 | cp_service; W; unique service-instance j; H_ref; commissioned entitlement intervals C_j; outage/quality records | Q_p | `itu-l1410-2024` |
| calc_fax_usage | profile_fax | U_fax=声明合格接收处理存储打印层级中，不同（规范请求任务、接收方、页序）已确认完成之和。先应用实际页文档成功规则再计数，整文档失败不能产生完成页，除非有支持独立页面成功规则。尝试重试及中间SMTP接受不创造另一成功。独立请求交付接收方仍不同，不设文档至页或页至纸张固定换算。 仅计声明终点确认完成时刻落在W内者，跨入年任务亦去重。年度资源X(W)/W内完成U_fax为同年运营比率，不是任务群体足迹；跨年进入流出任务处理存储使两者不同。跨年任务群体足迹须另行关联全部时期资源及完整群体结果，不与此年度分母混用。 | cp_fax; page specification; verified receipt scope; W; endpoint completion timestamp; carry-in/out job links | 确认接收方页 | `ietf-rfc2305-1998`; `ietf-rfc3362-2002` |
| calc_voice_usage | profile_voice | 对完整逻辑呼叫c，先由全部所需端到端双方或各方同时具备连接、路径可用且交付质量有证并满足保留静音规则，构建E_c。单独已连接子腿不是E_c。E_c与W及互斥语音画像区间求交后，才对已经合格完整呼叫时间线的重复表示取并集。U_voice=sum_c duration(W与union E_c交集)/60，duration以秒计。禁止任意端点SIP/PSTN/RTP连接子腿并集拼出完整呼叫。部分腿振铃失败及质量无支持未知区间仍保留资源，未知合格性保持未确定。不相加两端或并发重复日志，转会议区间互斥。 | cp_voice; W; required parties/path and quality map; logical call graph; whole-call eligibility E_c | 连接呼叫会话分钟 | `ietf-rfc7667-2015`; `itu-l1410-2024` |
| calc_conference_usage | profile_audio; profile_video | 对合格会话区间I_s和核实逻辑成员k，A_s,k=W与I_s与合格成员连接区间并集之交。U_p=sum_s,k duration(A_s,k)/60=sum_s在(W与I_s交集)积分N_s(t)dt/60，时间以秒计。另行S_p=sum_s duration(W与I_s交集)/60为会话分钟，不是U_p。仅按核实映射去除端点重连重复表示，真实不同成员保留。未知状态质量合格性保持未确定，其资源仍保留。不假定固定参与者数、真人占用或SSRC至成员换算，音视频分开。 | cp_conference; W; verified membership graph; eligibility windows I_s | 参与实例分钟U_p；独立会话分钟S_p | `ietf-rfc7667-2015` |
| calc_attribution | 所有非参考交换 | 按不重叠物理池状态片b形成原始年度资源X_b。专属画像份额为1，共享池在所有功能用户间采用有证明w_b,p。X_p=sum(X_b*w_b,p)；原子行x的A_x,p=X_p/Q_p。仅归属归一一次。能量资产端点公用工程公式为同一A_x,p展开，不是额外轮次，固定年度产出排除。 | cp_capacity; X_b; w_b,p; Q_p | 每声明的参考流的A_x,p | `itu-l1410-2024` |
| calc_energy | control_electricity; fax_electricity; media_electricity; network_electricity; endpoint_electricity | 实测kWh*3.6=MJ。X_p=直接能量+sum(B_b*r_b,p/sum r_b,all+V_b*d_b,p/sum d_b,all)，基础r采用有证可比预留，可变d采用实测随负荷增量的实际工作，B+V须在全部用户间核对电表。驱动总量缺失为零须另有合理基线划分或待审，不能删除正计量负荷。端点插座充电桥接采用cp_endpoints，不重复PUE，仅除Q_p一次。 | cp_energy; cp_endpoints; cp_capacity; r_b,p; d_b,p; Q_p | 每声明的参考流的MJ | `itu-l1410-2024` |
| calc_assets | 硬件制造及单独硬件退役，不含纸墨粉消耗 | 每个唯一物理服务器路由器网关端点电池拆为不重叠库存变化片s。T_g,s仅为观测年、资产为本服务在役持有区间、时间片s交集除以H_ref，不是历史总年龄。交集内闲置关机停机保护保留，每物理资产时间片合计至多一个观测年。L_g采用相同有据参考日历年约定（寿命小时/H_ref，以日期或声明年桥接换算，不假定8760）。原始年度等效制造=sum_s(N_g,s*T_g,s/L_g)。单独硬件退役kg采用相同因子乘实测证明kg_per_item_g及有据回收份额f_rec,g，后者在[0,1]；保留未回收情景另评，不给回收废物抵扣。同机物理存量跨全部角色画像功能权重只共享一次，端点使用分配由cp_endpoints支持。最终时间片份额及Q_p仅应用一次，完整供应阶段替代单独制造退役。纸墨粉消耗及印纸去向不在本资产公式内。 | cp_assets; cp_endpoints; observation/held bounds; disjoint slices; N_g,s; T_g,s; H_ref; L_g; kg_per_item_g; f_rec,g; role/profile weights; Q_p | 每声明的参考流的行单位量 | `itu-l1410-2024` |
| calc_storage | fax_storage; recording_storage | 原始存储活动=在W内按小时积分stored_bytes_p(t)/10^9，采用供应方核实逻辑物理副本基准。跨入年物件在W内存储纳入，跨出年留存仅计至t1，未来存储不在本年度总量。失败工作及副本只计一次，GiB或月须有据字节日历桥接，不假定固定月份副本数。匹配画像份额及Q_p仅应用一次，完整托管模块替代已含存储。 | cp_supplier; W; retention and stored-byte timeline; Q_p | 每声明的参考流的GB*h | `itu-l1410-2024`; `ietf-rfc2305-1998` |
| calc_endpoints | endpoint_electricity; print_paper; black_toner; printed_paper_waste | 实测物理设备能量及主动全部使用份额，并发成员不增加设备。交流插座或PSE供电含实测PoE充电适配器损耗仅计一次；网络场址电表或完整包已含时拆分替代，不再加端点电量。W内消耗纸类i采用张数_i*面积_i_m2*定量_i_g_m2/1000或张数_i*实测每张kg_i（二者互斥），面积质量桥接正且有限并明确实际含水组成基准。双面纸只一张物理面积，失败打印耗实际纸张。核对期初+收货-期末-未用退货外运。墨粉用库存充注平衡。纸EOL采用W内实处置及来源群体或所代表耗纸群体未来去向，同群体同阶段不叠加，未来处理不冒充W内发生。耗材去向不按资产寿命摊销。画像份额及Q_p只应用一次。 | cp_endpoints; W; cp_capacity; measured physical sheets; area_m2; grammage_g_m2 or kg/sheet; stocks; toner; EOL basis/cohort/fate; Q_p | 每声明的参考流的MJ或kg，按行 | `itu-l1410-2024` |
| calc_utilities | backup_diesel; r134a_receipt; r134a_return; recovered_r134a; r134a_air; diesel_co2; cooling_water; cooling_blowdown; water_evaporation; water_liquid_drift | 柴油使用采用质量库存平衡；年度化石CO2 kg=sum(校准负载特定kg/h*匹配h)，含试机启停。R134a边界为所代表网络设备及相应站内新料回收料仓储：E=B0+P_in+I_asset-B1-P_out-W_out-O_asset。B0/B1为设备仓储库存和；P_in为分新料再生返还路由外部产品；P_out为可用产品外出；W_out为回收废物外运；I_asset/O_asset为设备进出带充注。内部回收复充相抵，不是新生产；外购设备已含充注不再计独立到货。每外出kg仅一类别，已抽出充注不再计O_asset。负残差须调查。水采用共同水组分kg平衡：W_makeup+W_other_in=W_blowdown+W_vapour+W_drift+W_other_out+delta_W_storage。每个液体体积流i分别采用W_i=V_i*rho_i*f_water,i，rho_i为其自身有据温度组成密度，正且有限，f_water,i为有限且位于[0,1]的水质量分数。原生液体质量采用W_i=m_i*f_water,i；原生蒸气或飘水水组分kg已是W_i。期初期末储量须按各自条件先算水质量，再取delta_W_storage。不能相加不同状态原始m3后给残差乘一个密度，也不能把全部未测损失分给蒸气。投入排污保留原生m3，基本水流保留各自kg；每个适用m3至kg桥接仅作一次平衡或有支持产出计算，已换算量不得再换。实际夹带溶质各设独立种类。逐原始年度行归属后只除以Q_p一次。 | cp_utilities; B0; B1; P_in; P_out; W_out; I_asset; O_asset; stream_i native V_i/m_i; temperature/composition; rho_i; f_water,i; water stocks; Q_p | 每声明的参考流的kg或m3，按行 | `itu-l1410-2024` |
| calc_usage_intensity | 可选画像内强度 | 匹配年度已归属资源X_p及核实同期间有效U_p>0时，J_x,p=X_p/U_p，等价J_x,p=A_x,p/(U_p/Q_p)。不能不经Q_p修正就把年度服务已归一A_x,p除以全期间U_p。单位传真为行单位/接收方页，电话为/呼叫会话分钟，特定音视频画像为/参与实例分钟。U_p为零未知则J不可用而年度A保留，不允许跨画像换算混合求和。 | X_p; A_x,p; U_p; Q_p; cp_fax; cp_voice; cp_conference | 画像标明使用强度；年度结果保留 | `itu-l1410-2024` |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | 证据 |
| --- | --- | --- | --- |
| dq_profile | 适用及等效性 | 采用明确规范画像，不用通用混合电信托管标签。比较前匹配客户群容量、成功终点、媒体页质量及边界，新增功能须自有有源规范单位定义。 | cp_service; System Boundary profile rules |
| dq_success_identity | 有效使用 | 保留接收完成证明及逻辑呼叫成员图。SMTP接受、计费分钟、RTP/SSRC或原始设备数不确立成功传真页完整呼叫真人或逻辑参与，缺证保持未解决。 | cp_fax; cp_voice; cp_conference |
| dq_resources | 年度范围及物理完整性 | 原始资源Q_p/U_p匹配同一观测画像，披露闲置失败采样不确定性。核实实际资产生命周期、端点全部使用份额、供应单位阶段、打印去向、存储留存及流体平衡，缺失阶段UUID不是零。 | cp_assets; cp_endpoints; cp_supplier; cp_utilities |
| dq_no_defaults | 首份数据生产 | 采集实际页格式回执、媒体身份拓扑工作、电表资产及组件质量；不提供通用页每分钟、设备每人、流每参与者、每分钟瓦、寿命PUE墨粉密度或排放因子。 | Declared collection protocols |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| vr_profile | 参考及画像 | 要求一个规范功能配置全部限定信息、明确W、实际已开通权益（含停机）、正且有限H_ref/Q_p及恰好1 Item(s)产出。传真电话音视频及新增准入功能分开；内容托管标签不足以纳入。 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| vr_usage | 传真呼叫参与身份 | 核实接收回执层级、不同成功任务接收方页、完整逻辑呼叫时间线及映射逻辑参与实例区间。拒绝自动SMTP至页、腿至呼叫、SSRC至成员、端点至真人或纸张至页等同，失败保留分子资源。仅自有派生强度要求U_p>0。 | `ietf-rfc2305-1998`; `ietf-rfc3362-2002`; `ietf-rfc7667-2015` |
| vr_physical_allocation | 共享资源及单位 | 各物理池画像角色份额有限在[0,1]，在所有相关用户功能间和为一。基础可变核对电表，保留闲置失败零使用负荷，不同驱动单位分开；云账单或拓扑标签不是功率因子。仅归一一次，派生结果用匹配U_p/Q_p。 | `itu-l1410-2024` |
| vr_lifecycle_balances | 资产供应流体阶段 | 核实观测持有交集及不重叠库存片，不用年龄；寿命换算密度正有限，水回收份额有限在[0,1]。检查完整供应与自有阶段、端点打印范围、逐流共同水质量原生单位及完整制冷剂库存外运的遗漏重复。 | `itu-l1410-2024` |
| vr_claims | 就绪及解释 | 未核实参考供应身份及成功参与证据须显式。仅供应方结果不能声称完整用户或打印交付，实例分钟不是真人分钟。结构检查不确立科学审批、协议符合性或完整可生产LCI。 | `itu-l1410-2024` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 年度画像配置特定互联网电信清单；可选精确画像有效使用强度 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 匹配互联网传真电话音视频功能或明确准入新增规范画像，声明供应端点成功边界 |
| excluded_use | 互联网接入本身；内容托管自动归类；混合画像通用每分钟因子；从实例设备推真人；边际避免影响 |
| required_metadata | 全部参考画像限定；H_ref/Q_p/U_p精确单位；成功终点页规格或呼叫成员映射；媒体拓扑质量；端点打印录制存储边界；阶段所有者映射；日历寿命观测片；分配及精确上游锁定 |
| required_quality_disclosure | 使用身份回执可信度、实测缺失模型量、闲置失败分配、设备角色份额、供应范围UUID缺口；U无支持则每使用结果不可用 |
| update_trigger | 功能画像或回执终点变化；参与端点身份模型、编解码拓扑质量容量变化；网络网关云留存打印边界变化；能量寿命去向重大变化 |

## 11. 数据源

| 来源id | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version3.0 Explanatory Notes,30June2025, original PDF440 subclass84290 and neighbouring Internet-access/content categories. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 非接入互联网电信及非穷尽传真电话音视频示例；无LCA系数 |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024), Methodology for environmental life cycle assessments of information and communication technology goods, networks and services;7.2.2.4,7.2.3.5,7.3.2.3,7.3.3.1,7.3.3.6,7.3.3.8–9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 年度ICT服务、完整服务端点生命周期及物理分配；前景画像使用单位观测打印流体方法实现声明协议，不含通用因子或完整符合性声明 |
| ietf-rfc7667-2015 | official_guidance | IETF RFC7667, RTP Topologies,November2015, Informational;2.2,3.1,3.2.1,3.6.1,3.7. https://www.rfc-editor.org/rfc/rfc7667.txt | 条件RTP端点会话流区分及中继混合选择转发工作；不是功率模型协议强制真人数或节能系数 |
| ietf-rfc2305-1998 | standard | IETF RFC2305, A Simple Mode of Facsimile Using Internet Mail,March1998;Summary,1,2.2.3–2.3.2,3–4. https://www.rfc-editor.org/rfc/rfc2305.txt | 存储转发互联网传真示例、多部分处理失败及G3出口；区分消息传输和接收处理，不是通用传真格式或保证打印回执 |
| ietf-rfc3362-2002 | standard | IETF RFC3362, Real-time Facsimile(T.38) - image/t38 MIME Sub-type Registration,2002;3–3.1. https://www.rfc-editor.org/rfc/rfc3362.txt | 实时IP传真网关示例及与邮件用途区别；不提供通用部署T.38版本、页速率、RTP要求或环境因子 |
