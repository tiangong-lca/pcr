---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.audiovisual-editing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 受托剪辑客户提供的纪录片画面

## 1. 范围与适用性

适用于独立委托的纪录片画面剪辑服务，以客户提供的数字实拍素材建立一个声明的纪录片序列，通常包含已同步的采访及辅助素材。剪辑供应方整理并选择镜头，在本地非线性剪辑工作站上完成组接和修订、锁定时序及镜头顺序，并交付约定的可重新链接时间线包及相符参考画面。既有同期声可保留同步，用于剪辑核验。服务持续至同一文件包首次成功交付及授权验收均完成。使用托管项目审阅和传输时，在该截止前纳入其实际活动。［来源：`unsd-cpc3-editing-2025`、`newdoc-picture-editorial`、`story-client-footage-case`、`adobe-ingest-proxy`、`adobe-xml-turnover`］

排除新拍摄和完整视听节目制作、以既有成品转换或复制为单独服务、调色或修复、视觉特效、动画、字幕或标题、创作性声轨编辑设计或混录，以及单独压缩或转码。这些活动即便纳入同一项目，也属不同供给。附带代理文件、临时指导声音及锁画参考渲染为剪辑服务，不额外增加产出单位。付费交付物为已完成锁画的剪辑服务，不属于最终节目、发行母版、所有权或许可出售。［来源：`unsd-cpc3-editing-2025`、`newdoc-picture-editorial`］

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.audiovisual-editing-services |
| classification_refs | CPC 3.0 96131 视听剪辑服务；受托画面剪辑的较窄范围 |
| covered_products | 对客户提供的纪录片素材独立本地非线性画面剪辑，至已核验验收的锁画剪辑包 |
| excluded_products | 新拍摄及整片制作、单独转换或复制、调色或修复、特效、动画、字幕、专门声音编辑及单独编码 |
| representative_product | 一份授权验收且已交付的剪辑，含可重新链接的时间线及相符参考画面 |
| production_route | 核对及导入素材 → 按需生成代理并挑选镜头 → 组接、审阅、重剪 → 锁画，核验回链及交付 |
| market_state | 受托剪辑交付已完成，批准和接收文件版本一致且有验证记录 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 交付已锁定画面的剪辑序列，含可重新链接的约定时间线交换文件或原生项目，以及准确对应的带时间码参考画面 |
| How much | 一个声明锁画序列范围对应的一项已验收剪辑服务 |
| How well | 镜头顺序及帧时序获批准，媒体与时间码正确映射，约定轨道及适用的余量完整，参考文件可播放，并在接收方声明的流程中验证导入及回链 |
| How long or cycle | 从实际收到可编辑素材至首次成功交付与授权验收的较晚者，含处理、失败版本及两终点之间的储存或修正 |
| reference_flow_link | `accepted_picture_edit` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的受托纪录片画面剪辑服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 服务及获批序列编号; 素材所有者及许可范围; 输入素材编号和源时间码; 声明剪辑时长及序列时基; 原生及代理格式和链接状态; 修订及最终锁画版本; 参考渲染和时间线交换; 接收系统和回链测试; 首次成功交付及验收实际时点; 工作站及支持场址及时段; 托管传输及保留范围; 共用设备和服务分配 |

只比较提供素材范围、剪辑时长、编辑工作量及修订或交付要求可比的服务。素材片段、导出文件、批准轮次、复本、项目文件和媒体时长均不增加完成服务数。

## 4. 计量与单位规则

| rule_id | 适用对象 | required_property | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `unit_edit_output` | 参考产品 | 物品数量 | item | 用 cp_accept 确认一份实际验收的锁画序列包。仅独立委托并验收的序列才算另一项服务。 |
| `unit_power` | 剪辑及支持用电 | 能量 | kWh | 计量真实输入，或用实测运行状态功率配对相应时长。对接供应要求 MJ 时按 3.6 MJ/kWh 换算。 |
| `unit_digital` | 文件传输及托管服务 | 数据量及数据量乘时间 | GB; GB·h | 声明十进制 GB 或明确换算 GiB；按范围和时段保留原始媒体、代理、工作缓存、参考文件、备份及供应方副本，不把字节或计算时间作为能耗。 |
| `unit_timecode` | 输入媒体和剪辑版本 | 时间和顺序 | frame; timecode | 保留源及序列帧时基、起始时间码和丢帧标记，检验回链、时长及连续性，不强制固定参数。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已收到合同、现有素材及用于可编辑纪录片序列的授权和使用说明 |
| starting_condition_role | foreground_start |
| product_classification_scope | 从已有素材创作性选取、排序和定时镜头，并交付经核验的锁画剪辑包 |
| recursive_input_rule | 按来源追溯既有素材；对完整视听产品保留其已发生上游负荷，独立剪辑增量不重复记载拍摄清单 |
| upstream_dataset_requirement | 根据地区、分配及寿命证据匹配实际电力、工作站、显示器、存储、审阅或传输及其他相关供应方清单 |
| disclosure | 源素材权利和所有者、剪辑和后续制作方边界、版本及范围、排除拍摄、用电与信息技术/供应方范围、实际锁画交付验收日期及证据缺项 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_ingest` | 客户及提供的素材 | 核实媒体身份、许可范围及源制作阶段。追踪实际运送或数据传输至本地存储、复制、完整性检查、备份、生成代理及编目。独立剪辑增量只纳入新活动；完整制作模型对接已验证的既有源清单一次。不能用能访问文件推断版权已获许可，也不以已付许可费替代物理清单。 | story-client-footage-case; adobe-ingest-proxy; eu-pef-annex-i |
| `boundary_edit` | 序列选择及修订 | 核算实际组接、粗剪与精剪、客户和剪辑方审核、失败或替换渲染和纠正，至序列验收。单独划分调色、特效、动画、字幕、原创声轨及发行后期制作。附带渲染或代理用于支持剪辑。 | newdoc-picture-editorial; adobe-ingest-proxy; unsd-cpc3-editing-2025 |
| `boundary_handoff` | 锁画和截止 | 锁定和核验一个约定版本，以接收方兼容方式交付。分别记录首次成功接收和授权验收，采用较晚者。纳入两者完成前相关工作、储存、访问、重试、重新导出及审阅。截止之后的归档、后续制作和分发属于单独服务阶段。 | adobe-xml-turnover; story-client-footage-case |
| `boundary_ict` | 本地及供应方活动 | 追踪本地导入、代理制作、剪辑、渲染、核验和可归属的显示、存储、网络端点及场地支持。使用托管审阅或传输时保留采购供应方计算、占用和传输范围，避免重复。对接实质设备的制造、更换及报废，记录有据的直接排放或源素材运输。 | itu-ict-lca-2024; eu-pef-annex-i |

## 6. 过程清单结构

按实际路线逐项列出交换，依据所有权及供应者边界判断供应清单是否已含能源、基础设施和处置。媒体流量、备份和渲染增加活动但不新增参考产出。筛查其他离散资产、介质、运输、化学剂、备用电源和真实排放，避免虚构用量。通过托管和上游来源追踪既有素材。

### 过程图

| process_id | 过程名称 | inclusion | 纳入条件 | role | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| ingest | 接收、核对和准备源素材 | required | 实际移交的权利及素材和有凭证的复制或代理 | foreground_production | 每参考流 |
| cut | 组接、修订和锁画 | required | 本地剪辑计算、版本和核验 | foreground_production | 每参考流 |
| turnover | 核验交换并交付验收剪辑 | required | 接收方兼容性、交付及验收一致 | foreground_production | 每参考流 |
| support | 归属耐用装备和基础设施 | required | 实际资产及所用供应方范围 | foreground_support | 每参考流 |

### 过程：接收、核对和准备源素材（`ingest`）

#### 输入

##### 产品流

###### 既有客户提供的纪录片素材集合（`supplied_footage`）

按文件或片段编号、许可及托管记录识别素材集合，含拒用片段。剪辑增量不重新生产原素材。

- 选定流：既有客户提供的纪录片素材集合
- 流属性/单位：物品数量 / 件
- 数量规则：每参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_source`
- 来源：`adobe-ingest-proxy`

###### 源素材导入和本地代理用电网电力（`ingest_electricity`）

计量准备阶段数据复制、哈希、代理及工作存储。保留失败复制并识别本地端点。

- 选定流：源素材导入和本地代理用电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power_ingest`
- 来源：`adobe-ingest-proxy`

###### 汽油轻型货车实物介质运送（`source_courier`）

仅在实际用匹配汽油轻型货车运载源介质或交付介质时用。核实是否已含于供应者清单或另一服务，其他方式与燃料及关联路段分别记录。

- 选定流：汽油轻型货车实物介质运送
- 流属性/单位：车辆距离 / vehicle-km
- 数量规则：每参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_logistics_ingest`
- 来源：`eu-pef-annex-i`

### 过程：组接、修订和锁画（`cut`）

#### 输入

##### 产品流

###### 画面剪辑及本地修订渲染用电网电力（`cut_electricity`）

追踪剪辑和渲染期间工作站、显示器及范围内本地设备用电。含不另行录制的播放、失败或重复版本及实际共用空闲份额。

- 选定流：画面剪辑及本地修订渲染用电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power_cut`
- 来源：`itu-ict-lca-2024`

### 过程：核验交换并交付验收剪辑（`turnover`）

#### 输入

##### 产品流

###### 锁画核验及交付用电网电力（`handoff_electricity`）

实测导入和回链测试、参考渲染、本地核对、储存及重试，至成功收货和授权验收较晚时点；已计于本地剪辑阶段份额的用电不再计。

- 选定流：锁画核验及交付用电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power_turnover`
- 来源：`adobe-xml-turnover`

###### 随剪辑包移交的外置固态硬盘（`delivery_ssd`）

实际交付实体介质时才用。记录实际新件或有据既有资产份额；记录真实所有权及可拆分的包装和运输。

- 选定流：随剪辑包移交的外置固态硬盘
- 流属性/单位：物品数量 / 件
- 数量规则：每参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_logistics_turnover`
- 来源：`eu-pef-annex-i`

#### 输出

##### 产品流

###### 已验收的受托纪录片画面剪辑服务（`accepted_picture_edit`）

获授权验收并已交付的锁画剪辑时间线及相符参考画面构成一项服务。临时版本、交付复制和另行委托的专业后期不增计。

- 选定流：已验收的受托纪录片画面剪辑服务
- 流属性/单位：物品数量 / 件
- 数量规则：1 件
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_accept`
- 来源：`newdoc-picture-editorial`

### 过程：归属耐用装备和基础设施（`support`）

#### 输入

##### 产品流

###### 固定宽带视听数据传输服务（`network_transfer`）

采用供应方及端点已识别的实际传输量，含截止时重试。避免与已涵盖的云端传输和网络设备重复。

- 选定流：固定宽带视听数据传输服务
- 流属性/单位：数据量 / GB
- 数量规则：每参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_data`
- 来源：`itu-ict-lca-2024`

###### 托管审阅视频文件存储服务（`hosted_review_storage`）

追踪审阅副本及供应方托管工作原件的实际体积和保留期；供应方清单中处理实际复制，明确本地及托管边界。

- 选定流：托管审阅视频文件存储服务
- 流属性/单位：容量时间 / GB·h
- 数量规则：每参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_data`
- 来源：`story-client-footage-case`

###### 托管审阅预览视频转码服务（`hosted_review_compute`）

有编辑审阅托管预览作业凭证且服务及机器数据相符时，单独记录。共用加速器路线用专门单位。排除独立委托的最终编码服务。

- 选定流：托管审阅预览视频转码服务
- 流属性/单位：处理器时长 / CPU·h
- 数量规则：每参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_data`
- 来源：`itu-ict-lca-2024`

###### 剪辑室照明用电网电力（`lighting_electricity`）

纳入分阶段表计未覆盖且可归属的实测照明用电，按可追踪分区和相应会话归属。

- 选定流：剪辑室照明用电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power_support`
- 来源：`eu-pef-annex-i`

###### 剪辑室冷却用电网电力（`cooling_electricity`）

根据实际热负荷及设施范围纳入可归属的通风或冷却用电；将实测制冷剂排放与采购电力分开。

- 选定流：剪辑室冷却用电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power_support`
- 来源：`itu-ict-lca-2024`

###### 台式非线性剪辑工作站（`editor_workstation`）

按可比的活动及已分配空闲设备小时对接真实安装或租用配置。仅在整机清单未覆盖时另列部件。

- 选定流：台式非线性剪辑工作站
- 流属性/单位：物品数量 / 件
- 数量规则：每参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict-lca-2024`

###### LCD 画面剪辑显示器（`edit_monitor`）

按实际显示运行时长及使用对接真实安装或租用配置。仅在整机清单未覆盖时另列部件。

- 选定流：LCD 画面剪辑显示器
- 流属性/单位：物品数量 / 件
- 数量规则：每参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict-lca-2024`

###### 本地剪辑缓存用固态硬盘（`local_cache_ssd`）

按有据的存储容量时长及读写活动对接真实安装或租用配置。仅在整机清单未覆盖时另列部件。

- 选定流：本地剪辑缓存用固态硬盘
- 流属性/单位：物品数量 / 件
- 数量规则：每参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict-lca-2024`

###### 剪辑备份用外置机械硬盘（`media_backup_hdd`）

按有据的全部用途占用时长及写入活动对接真实安装或租用配置。仅在整机清单未覆盖时另列部件。

- 选定流：剪辑备份用外置机械硬盘
- 流属性/单位：物品数量 / 件
- 数量规则：每参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict-lca-2024`

###### 本地场址固定宽带路由器（`site_router`）

按有记录的活动和共用占用时长并有物理驱动依据对接真实安装或租用配置。仅在整机清单未覆盖时另列部件。

- 选定流：本地场址固定宽带路由器
- 流属性/单位：物品数量 / 件
- 数量规则：每参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict-lca-2024`

#### 输出

##### 废物流

###### 剪辑存储废弃固态硬盘（`retired_cache_ssd`）

记录实际可归属退役量和真实电子废物处理或有依据未来路线。安全删除或重复使用不是处置；资产清单已含处理时不重计。

- 选定流：剪辑存储废弃固态硬盘
- 流属性/单位：质量 / kg
- 数量规则：每参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_logistics_support`
- 来源：`eu-pef-annex-i`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocate_compute` | 本地剪辑和共用场地 | 分配前按工作分拆表计、运行和支持。共用时用实测运行状态功率和实际设备运行量追踪活动、空闲及待机；CPU/GPU 记录须与物理负载成因相符。核对剪辑、其他工作、空闲、支持总量与实测值；单列分区冷却或照明并披露实质未分配量。 | itu-ict-lca-2024; eu-pef-annex-i |
| `allocate_storage` | 媒体和托管审阅 | 区分本地及托管的工作数据、代理、审阅副本及备份。采用有记录的占用容量和保留时长、读取写入或传输活动以及有据的服务用量或能耗曲线。核验存储或传输清单是否已含复制、主机处理、网络或场地开销；合同内相关审阅播放归属一次。实质缺口单列，不以通用因子将字节换算为能耗。 | itu-ict-lca-2024; story-client-footage-case |
| `allocate_life` | 实际设备 | 持续保存资产编号，区分制造、维修、使用负荷与报废边界。按可比设备时长、存储容量乘时间、带适当空闲归属的实测活动等物理驱动量分配全寿命负荷。含所有项目、其他用户、历史及剩余寿命。历史及本期归属份额与剩余份额之和为 1；退役时核对实际累计份额为 1，记录有据敏感性。观测期只分配其有据份额，资产不重置。 | itu-ict-lca-2024; eu-pef-annex-i |
| `allocate_output` | 验收剪辑和复用 | 将可归属的拒收或重复作业、共用源及实际支持归入约定范围，保留取消工作且无产出。拆开合并采购的无关服务。记录实际独立约定的产出并核对其余物理活动。同一源素材及锁画序列清单不可因参考或交付形式变化再次计为实物生产。 | newdoc-picture-editorial; eu-pef-annex-i |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_source | ingest | supplied_footage | 托管和版本清单 | 媒体编号及哈希；所有者及许可范围；格式时长和时间码；传输类型；核实的原生与代理映射 | 对照源编号、范围和完整性；记录复制、重复、缺失文件和许可用途，不公开敏感源素材 | item; GB; frame | 每个输入批次及替换项 | 实际接收至最终核实链接 | 客户及剪辑方文件端点 | 每参考流 | 源清单、权限凭证及完整性校验 |
| cp_power_ingest | ingest | ingest_electricity | 阶段设备表计及作业台账 | 场址、工单、供电来源和总分表编号、素材接收、校验与代理文件生成设备的实测 kWh 或实测 W 及时长、待机及供应边界 | 对素材接收、校验与代理文件生成设备用表计差值或在相符运行时段积分实测功率，记录实际用电。按总表和时段编号与其他活动核对以闭合，仅归属一次本支路，并排除供应方清单已计负荷。 | kWh; W; h | 逐计量时段读表，或逐项登记素材接收、复制、校验和核验或代理文件生成。 | 覆盖首次素材接收、重传、完整性核验、导入备份及代理文件或链接修正，直至核实；保留服务截止前其后发生的可归属导入作业。 | 实际剪辑方的导入工作站、本地存储和代理生成设备输入端或计量支路；标识相应场址及供电。 | 每参考流 | 表计或功率测量仪器的校准记录；将带时间戳的功率轨迹与接收、代理生成及校验和日志匹配；将导入、待机及其他负载归属量核对到总表。 |
| cp_power_cut | cut | cut_electricity | 阶段设备表计及作业台账 | 场址、工单、供电来源和总分表编号、实际剪辑状态下的工作站、显示器及项目播放的实测 kWh 或实测 W 及时长、待机及供应边界 | 对实际剪辑状态下的工作站、显示器及项目播放用表计差值或在相符运行时段积分实测功率，记录实际用电。按总表和时段编号与其他活动核对以闭合，仅归属一次本支路，并排除供应方清单已计负荷。 | kWh; W; h | 逐计量时段或作业段记录剪辑、回放及草稿导出。 | 覆盖组接、粗剪及精剪、审看、空闲或待机以及失败或被替代的导出，直至锁定；纳入收件及验收均完成前的修正剪辑。 | 工单实际使用的剪辑场址内的剪辑工作站、显示器和项目回放设备或其支路。 | 每参考流 | 经校准的功率轨迹或设备状态实测功率曲线；标识审看、空闲、修正及各次导出的序列和作业日志；核对实测总量及工单归属电量。 |
| cp_power_turnover | turnover | handoff_electricity | 阶段设备表计及作业台账 | 场址、工单、供电来源和总分表编号、质检播放、合规导出及交付和核验设备的实测 kWh 或实测 W 及时长、待机及供应边界 | 对质检播放、合规导出及交付和核验设备用表计差值或在相符运行时段积分实测功率，记录实际用电。按总表和时段编号与其他活动核对以闭合，仅归属一次本支路，并排除供应方清单已计负荷。 | kWh; W; h | 逐计量时段读表，或分别登记兼容性检查、符合范围的导出、交付或重试。 | 覆盖锁定版本核验、符合范围的导出、回放和交付，直至首次成功收件及授权验收均完成，保留两记录端点之间的重新导出、存储和审看。 | 实际交接场址内由剪辑方控制的质检回放、导出及传输端设备输入或支路；标识相应供电及已纳入的供应商范围。 | 每参考流 | 校准记录及带日期的功率轨迹；关联质检回放、导出及重试日志和同一版本的收件及验收记录；适用时将归属总量核对到共用表计。 |
| cp_power_support | support | lighting_electricity; cooling_electricity | 共用场地计量和负荷分配台账 | 场址、工单、供电来源和总分表编号、与直接剪辑设备不同的共用场所照明及制冷负荷的实测 kWh 或实测 W 及时长、待机及供应边界 | 按支路计量与直接剪辑设备不同的共用场所照明及制冷负荷。总表和分表的同期读数只核对一次，将直接归属工序用电、可归属共用负荷、损失及无关用途核对至总表。排除供应清单已计用电。 | kWh; W; h | 逐个照明或冷却计量时段读表，并记录用于分配的各分区使用或设备运行状态时段。 | 覆盖素材导入起直至接收方首次成功收取锁定成稿及同一版本获授权验收中的较晚者的可归属照明和冷却，包括待机、返工及两端点之间的活动。 | 实际剪辑场所和共用照明及冷却分区；分别记录场所总表、相应照明和冷却支路表与设备负载。 | 每参考流 | 供电及分表校准和时段轨迹；分区占用及运行日志；将阶段、配套、损失及无关份额与同一实测总量核对闭合，并与同一版本的收件及验收记录核对截止点。 |
| cp_data | support | 本地和托管占用及传输 | 存储和审阅平台活动 | 容量及工作路径编号；原始、代理、渲染、缓存字节及占用时长；供应者副本和覆盖；上传下载及重试量；托管地域和计算活动 | 读取工作、源素材及供应者的存储、计量、传输和算力日志；追踪占用时长和服务边界，记录间接网络、能源及托管是否已涵盖 以同一服务台账记录本地容量占用、进出传输及临时托管活动。以工单、文件版本和端点核对同一次传输，识别供应方已纳入的用电。 | GB; GB·h; CPU·h | 每次传输及时段变化 | 覆盖初次接收源素材、审阅、传输和临时留存，截止于接收方首次成功收取锁定成稿及同一版本获授权验收中的较晚者。 | 本地存储及实际供应服务和端点 | 每参考流 | 时间及地域日志、供应方和源素材边界及传输去重；以交付版本的成功收件及授权验收记录核实留存截止点。 |
| cp_assets | support | 工作站、显示、存储和网络资产 | 资产与报废台账 | 编号、安装配置、全部工作负载、运行小时或容量时长、制造、维修、预计/实际寿命、历史/当期/剩余份额及退役 | 持续沿用编号，核实真实驱动量、全寿命范围和寿命依据；上游不含维护及处置时独立对接 | item; h; GB·h | 每工作期及资产事件 | 实际全寿命或有据预期寿命并核对 | 实际采用的本地或供应方设备 | 每参考流 | 资产登记、相符供应者范围及总份额 |
| cp_accept | turnover | accepted_picture_edit | 批准、交付及播放清单 | 锁画序列和版本；范围、时长、轨道、余量及哈希；预期接收系统；结果及故障；验收授权方及时间；成功收货时间 | 核对校验和，测试导入及对原生素材重新链接，对比代表及关键剪辑点，核对准确运行时长、时间码和播放；记录纠正，至两个终点完成 | item; frame | 每次交付或拒收 | 至同一成功版本交付及验收 | 剪辑方及接收核验端点 | 每参考流 | 交付文件清单、兼容性及验收记录 |
| cp_logistics_ingest | ingest | source_courier | 实物介质共用车辆运输台账 | 订单、介质或保管、行程和路段编号；收件、交件、重新交付或相关回程；实际车辆方式及燃料、装载或空驶状态、距离、载荷和供应方清单覆盖范围 | 源介质收件及成稿交件或重新交付共用一份车辆台账。将每段实际运输关联至相应订单及介质或保管编号。source_courier 仅归属匹配的汽油轻型货车路段，包括工单引起的空驶及回程。其他方式和燃料单列。两个工序间每个实际路段只计一次，并排除承运方清单或其他服务已经覆盖的里程。 | vehicle-km; tonne-km; item | 逐次记录实物介质收件、交件和重新交付的实际运输段，以及各相关空驶或回程路段。 | 从源介质寄出覆盖至同一锁定成稿首次成功收取及授权验收中的较晚者。纳入该时段内可归属的纠正及重新交付；这些运输已触发的相关回程或空驶路段即使在结案后完成也只分配一次。 | 实际源介质寄出点和剪辑方接收点、剪辑方寄出及接收方保管点、纳入的中转点及路线，包括相关空驶或回程路线。 | 每参考流 | 将订单及介质保管记录与派送和接收回执核对，保留失败尝试。以行程或承运记录核实路段编号、距离、运输方式及燃料、载荷和关联回程或空驶路段；核对运营方及供应方清单，确保每个实际路段仅有一笔车辆运输记录。 |
| cp_logistics_turnover | turnover | delivery_ssd | 交片固态硬盘交接台账 | 订单、硬盘及版本编号、新用或复用状态、所有权、发放件数和保管确认，以及适用时共用运输台账的路段编号 | 按实物硬盘编号登记各固态硬盘，按版本及保管记录关联 cp_accept，区分新件及有据的归属复用份额。按订单、介质和路段编号将运输关联到 cp_logistics_ingest。同一固态硬盘重复移交不增加件数，固态硬盘件数不增加运输车次或承运活动。 | item | 逐次登记硬盘领用、实物移交及退回，包括锁定版本的重新送达。 | 覆盖实物交付固态硬盘的准备及移交，截止于同一锁定成稿首次成功收取和授权验收中的较晚者，纳入可归属的重新交付。复用硬盘份额以有依据的寿命为基础，关联车辆路段的覆盖范围和归属沿用共用运输台账。 | 实际运营方库存及寄出点、实物配送路线及接收方保管或退回点。 | 每参考流 | 保留硬盘及版本编号、所有权和新用或复用证据的介质库存及保管记录。将接收方确认和验收与成功交付版本匹配，并按路段编号将行程或承运记录与 cp_logistics_ingest 核对。 |
| cp_logistics_support | support | retired_cache_ssd | 缓存固态硬盘退役记录 | 持续资产编号及配置、退役件数、扣皮净质量 kg、称量记录或配置相同的可核实净质量、分离部件、接收方及供应方处理覆盖 | 将实际硬盘和退役凭证关联 cp_assets。核实扣除包装和单列部件的净质量。仅计设备和供应方清单未纳入的处理，废物净质量乘以有据相符寿命份额，再一次除以正的剪辑验收件数。 | kg; item | 逐次记录缓存硬盘退役、分拣称重和向接收方的交接。 | 覆盖项目相关缓存固态硬盘至服务截止的使用，并关联实际退役事件及废物分配所用的有依据全寿命记录。 | 硬盘实际使用及退役设施、称重或收集点，以及实际废物接收方和处理供应方。 | 每参考流 | 持久硬盘及资产编号和寿命份额核对；同配置的可追溯皮重及净质量；库存退役记录、交接凭证和供应方处理证据。 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_accepted` | 所有清单行 | 汇总同一范围的已归属交换，含返工及弃稿；合并多个可比作业时，除以已完成验收及交付的可比范围数量。每份合格文件包为一件；队列无验收版本则不完整。 | cp_accept; 交换合计 | 每参考流交换量 | newdoc-picture-editorial; eu-pef-annex-i |
| `reconcile_energy` | 本地用电 | 汇总实际定时计量用电，或匹配状态实测功率乘持续时间。将专属、共用、空闲、支持和无关用电与观测总值核对，避免重复计场内供应能耗。 | cp_power_ingest; cp_power_cut; cp_power_turnover; cp_power_support; cp_assets | 每参考流 kWh | itu-ict-lca-2024; eu-pef-annex-i |
| `reconcile_data` | 存储、审阅和传输 | 按实际时段计算占用容量时长，按一致端点汇总传输量；区分主数据、版本、重试和实际副本使用。按供应方有据活动和范围归属电力及设施；仅 GB 不构成环境负荷量。 | cp_data; cp_source; cp_accept | 每参考流实际 GB、GB·h 及对接服务 | itu-ict-lca-2024; story-client-footage-case |
| `reconcile_asset_use` | 自有和供应资产 | 使用各已核实驱动量、对应全寿命分母和匹配资产清单进行分配；核对所有累计及剩余份额，处置只计一次。预期假设须作敏感性并按后续记录修正。 | cp_assets; cp_logistics_ingest; cp_logistics_turnover; cp_logistics_support; cp_power_ingest; cp_power_cut; cp_power_turnover; cp_power_support | 每参考流耐用资产和废物 | itu-ict-lca-2024; eu-pef-annex-i |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_scope` | 项目及锁画 | 核实版本谱系、使用权限、技术剪辑范围及关闭；不能解析的源片段及后续制作活动单列。 | cp_source; cp_accept |
| `quality_activity` | 能源、信息技术及物流 | 保留实测时段、地点和供应者设备、地区及边界；说明审阅、重试、空闲及副本是实测还是估计，明确未知项。 | cp_power_ingest; cp_power_cut; cp_power_turnover; cp_power_support; cp_data; cp_assets; cp_logistics_ingest; cp_logistics_turnover; cp_logistics_support |
| `quality_shares` | 耐用资产分配 | 要求已全部归属并计剩余份额或退役时全量核对，记录来源日期、假设不确定范围和匹配上游边界。 | cp_assets; cp_power_ingest; cp_power_cut; cp_power_turnover; cp_power_support; itu-ict-lca-2024 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_editorial` | 合格服务 | 要求受托独立剪辑所提供素材，交付有镜头选择和编排。拒绝单独复制、编码、调色或修复、特效、动画、字幕、声音设计或混录、整片制作及范围不明。 | unsd-cpc3-editing-2025; newdoc-picture-editorial |
| `validate_inputs` | 供应权利和数据 | 要求源编号、披露处理所需许可、原生媒体及经认证版本链接。保留缺口；无证据不得声称许可获批、共用供应者覆盖或已重建源清单。 | adobe-ingest-proxy; eu-pef-annex-i |
| `validate_lock` | 已闭合交付包 | 要求正确验收序列、关联源或明确余量、参考文件一致及收货和验收均有时点。拒绝版本不匹配、实质导入/回链/连续性问题未结、单独计审阅稿或以归档或分发为产出。 | adobe-xml-turnover; story-client-footage-case |
| `validate_attribution` | 电力、装备及托管 | 拒绝将铭牌或标称存储容量作为实测用量、整场电分配缺依据、无依据 GB 换算能量或简单均摊设备、重置寿命份额及重复供应者对接。实质证据不足不得声称完整足迹。 | itu-ict-lca-2024; eu-pef-annex-i |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | contracted_documentary_picture_editing |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 将一项已关闭、可追溯的画面剪辑服务对接至创作阶段、输入及交付边界匹配的视听制作 |
| excluded_use | 整体节目足迹、源录制、发行母版、单独专业后期、库存许可、分发及永久归档 |
| required_metadata | 范围和限定信息、源谱系、批准剪辑及交付时间、资产和供应者覆盖及日期、拆分的能源和分配 |
| required_quality_disclosure | 重试活动和储存、未确定身份或份额、数据或供应方缺口、分配敏感性和上游覆盖 |
| update_trigger | 序列范围、版本或周转、工作站和托管服务、供电区域、传输路线、数据布局或核验验收合同变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-editing-2025 | official_guidance | 联合国统计司《CPC 3.0 解释性注释》，2025 年 6 月 30 日，PDF 第 522–524 页，9612–9613。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 区分创作性剪辑、制作、原件及专门后期 |
| newdoc-picture-editorial | literature | New Doc Editing 剪辑服务常见问题，“Does editing include other tasks such as color correction and sound mix?” 和 “What are the stages of your post-production?”。https://newdocediting.com/about/faq-about-our-editing-service/ | 独立纪录片剪辑业务，组接剪、粗剪、精剪及锁画，排除专门调色和混录；不采用期限或资源数值 |
| story-client-footage-case | literature | Story Productions，2021 年 “Remote post-production: virtual business conference”， “Workflow and cloud-based tech”。https://www.storyproductions.com/remote-post-production-new-york-client | 客户采访素材、本地剪辑、托管审阅、修订及交付实案。项目附带的动态图形和翻译字幕不纳入 |
| adobe-ingest-proxy | handbook | Adobe Premiere，“Ingest and proxy workflows”，“Ingest workflow”和“Proxy workflow”。https://helpx.adobe.com/premiere/desktop/organize-media/ingest-proxy-workflow/ingest-and-proxy-workflow.html | 有条件复制、本地缓存和代理关联的技术实例，无指定设置 |
| adobe-xml-turnover | handbook | Adobe Premiere，“Export a project as a Final Cut Pro XML file”，“Before you begin”及导出操作。https://helpx.adobe.com/uk/premiere/desktop/render-and-export/export-files/export-a-project-as-a-final-cut-pro-xml-file.html | 原生或交换路径实例，媒体链接和转换损失核对，不要求指定方言格式 |
| itu-ict-lca-2024 | standard | ITU-T L.1410，2024 年 11 月，第 7.1.5、7.2.3.5、7.3.3.9 节。https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 信息技术设备寿命、生命周期边界、使用活动、数据中心和供应方分配，不采用通用能耗强度 |
| eu-pef-annex-i | official_guidance | 欧盟委员会 2021/2279 号建议更正后附件 I 第 4.2、4.5、4.6.5 节，PDF 第 39–40、87–88、100 页。https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | 通用生命周期范围、分拆、物理分配和数据质量 |
