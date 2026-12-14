---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.broadcasting-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 广播服务

## 1. 范围与适用性

本PCR覆盖电视及广播节目的选择、排期和实际播送，含实际组合节目制作与播送。覆盖模拟及数字有线、卫星和无线地面交付语境，须声明实际技术信号交接、覆盖、接收模式及质量。不限在线内容或独立原作，不以订阅商业模式为要求。

供应功能为合格信号业务，不是人实际接收/收听/观看的声明。选择一种同质信号小时或节目播送事件画像，保留节目/内容/权益、技术质量及组合制作范围。原作、供别人分发每日编排、家庭订户包、技术流媒体托管和流式内容为不同供应功能；实际上游阶段仍在广播生命周期内。

全部核算公式为自拟前景方法。UN支持类别含义，EBU仅支持条件制作活动，ITU-T L.1410支持限定信息生命周期/分配语境，数字地面电视手册支持条件数字地面信号链和统计覆盖语境。均不提供通用节目/频道能耗、射频/质量阈值、设备质量/寿命、卫星发射因子或实际交付履约证明。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.broadcasting-services |
| classification_refs | CPC3.0 84631; unsd-cpc3-2025 |
| covered_products | 广播/电视选择、排期、播送及实际组合节目制作/播送业务，跨有据模拟/数字地面/有线/卫星路线 |
| excluded_products | 独立原作84611/12、供别人分发编排84621/22、家庭包84632–34、技术流媒体83152及流式内容84322/32作为独立最终供应功能，上游资源生命周期不排除 |
| representative_product | 一声明合格频道业务小时或已完成指定节目播送事件，画像分开 |
| production_route | 实际来源/组合制作→节目选择/排期→播出控制/编码/贡献→地面/有线/卫星信号链→声明技术交接/覆盖/质检→必需支持及匹配去向 |
| market_state | 实际频道/节目/版本/权益/组合范围、模拟/数字路线、接收/交接、覆盖统计/质量、日历/时长及履约合同 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一种所选信号功能画像，具实际选择/排期/播送义务 |
| How much | 1 Item(s)代表一合格频道业务小时或一已完成节目播送事件，明确不同约定 |
| How well | 节目/频道/内容/权益及组合制作范围，实际信号接口/覆盖区/接收模式及声明实测/建模质量/可用/统计阈值和不确定性 |
| How long or cycle | 小时画像实际唯一合格秒数，完整事件群组实际完整节目时长及全部成员实际支持闭合，部分期间吞吐另标 |
| reference_flow_link | broadcast_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 广播业务，声明信号功能画像 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 信号小时/事件画像及D，节目/频道/版本/权益及实际选择/排期，组合制作/来源生命周期，模拟/数字实际路线及信号端点/覆盖/接收模式，质量阈值/时间空间统计/实测建模限度，实际合格区间/中断/支持/闭合及P/W/C/跨期，历史内容/完整日历池，供应商原生阶段覆盖含卫星空间/发射/地面缺口，资产/寿命/质量/去向，水/化学平衡，可选下游观众边界，全部未解决UUID/证据缺口 |

Item(s)仅为已核验量纲，尚无确认兼容广播产品UUID。信号小时/事件/原作/订户/观众身份不互换。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `profile_signal_hour` | 广播业务 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 一频道信号业务小时，具有实际选择/排期节目功能及指定技术端点或覆盖/接收模式/质量层。D_h为合格实际秒数唯一并集/3600，保留真实中断及部分小时。同频道多发射机中继不作多个产出小时。声明节目/权益/组合制作范围、射频或有线/卫星交接、接收安装、质量指标/阈值、时间空间统计及实测/预测证据。排期小时或发射机开机不是合格信号供给证明。 |
| `profile_programme_event` | 广播业务 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 一项实际已完成指定节目播送事件，具有实际时长、所选内容/版本/权益、技术覆盖/交接/质量及必需补播/修正/支持履约。D_event计完整纳入群组合格事件，全部失败/取消/重启事件保留分子；不同节目时长/题材/质量须分层或透明报告，不无条件等同。原创作品或重复内容不按每播次成为新原作。 |
| `event_temporal_modes` | 信号期间及事件群组 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 信号小时用实际业务期间P全部所分资源加匹配历史内容/资本贡献及必需支持，明确跨期及未完成义务。完整事件群组C含全部纳入成员真实实际终局及实际必需支持闭合，各完整生命周期资源及自身D。开放/删失/截止/预测支持为部分/情景，不因披露而完整。标明同W吞吐均值N_W/D_completed,W须期初/期末在制、历史内容及后续支持桥，不是生命周期事件结果或以仅W分子除多期D。 |
| `measurement_identity` | 技术信号及相邻功能 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 无实际功能特定证据，不相互转换覆盖人口/面积、订户、频道数、辐射瓦、源分钟、频道编排、原作或观众接收/观看。信号小时及事件画像为不同Item(s)约定，不无条件等效。客户接收/观看为可选声明下游扩展，具自身实际功能/资源/D；供应广播功能所需技术监测接收机纳入。数字地面电视覆盖具统计性及路线特定性，不作通用载噪比、场强或地点百分比。 |
| `measurement_units` | 实体及原生供应商数量 | 物理量 | h; MHz h; m; kg; GB; kWh | 1GB=10^9字节，GiB=2^30字节，1字节=8位，1小时=3600秒。保留接口/协议层/方向/副本/重试。原生频道小时及MHz小时保留真实预留频道/带宽、日历、轨道/波束/覆盖/质量，不是观众或能耗因子。实际电缆米乘实测千克每米、设备件乘实测配置千克每件仅桥接质量一次。交流实际电压/地域/组合及能量MJ1/kWh3.6核验，全部密度/寿命/合同月及单位桥须有据。不作通用每小时/频道/GB能耗或固定资产质量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际广播/电视播送功能、采购来源/编排及自有组合制作覆盖、所选信号画像/路线/交接/质量及实际支持义务 |
| starting_condition_role | 具兼容原作及实体生命周期贡献的前景选择/排期/实际信号供应 |
| product_classification_scope | CPC3.0 84631 |
| recursive_input_rule | 同类外包广播段按确切频道/时间/质量/原生阶段覆盖入一次，不另作完整最终广播产出，自有阶段排除供应商已含阶段一次 |
| upstream_dataset_requirement | 实际原作/编排创作、播出控制/软件/存储/网络、实际路线特定信号链/地面/空间、能量/站点/维护/运输及匹配寿命终结，缺阶段明确 |
| disclosure | 全部参考限定、实际功能/组合/路线/质量/覆盖及实测建模证据、完整/部分时间模式、历史来源/复用/完整池、供应商/实体及身份缺口、观众扩展另列 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_function` | 完整广播业务类别 | 纳入电视/广播选择、排期及实际播送，及实际组合节目制作/播送，跨模拟/数字有线、卫星及无线地面语境。原作84611/12及供别人分发每日编排84621/22为上游或独立供应功能，技术流媒体托管83152、流式音视频内容84322/32及家庭订户包84632–34为不同功能。本子类不以订阅为前提。映射实际合同并分段组合包，不丢必需阶段或对同一功能作两个完整产出。 | `unsd-cpc3-2025` |
| `boundary_chain` | 选择至实际技术信号供应 | 纳入实际节目采购/创作及选择/排期、权益/元数据、播出控制/编码/复用/贡献、实际发射/有线/卫星信号链、技术监测、供电/冷却/场址/网络及维护、必需保留/修正/补播/支持及匹配实体去向。数字地面电视源编码/复用/传送/实体射频/接收规划为条件路线语境，不作通用强制架构或完整符合证明。其他实际路线用有据合同/配置/测量。家庭接收机/观看在基本信号交接外，除非实际必需供应含有；技术接收机仍纳入。 | `itu-dtt-handbook-2021`; `itu-l1410-2024` |
| `boundary_history` | 来源原作、编排及组合创作 | 先按实际创作日期及窗口建完整历史原创/增量B_w/B_v，含原能量、存量/日历资本、运输/材料及匹配寿命终结。再按有限有据内容复用份额分全部实际受益者、其他功能及未解决剩余，和为1。自有实体资产份额与内容复用份额不同，各一次。兼容采购完整原作/编排仅替代已含创作/选择阶段，旧/免费/许可来源不为零。重复播送不重创完整原作，不虚构未来播次或无限寿命。当期播出控制/传输资源另保留。 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `boundary_pools` | 归一化前全部日历池 | 保留等待、失败/重试馈送、已排期但中断产出、内容持有/存储、事件前/间就绪、发射机/前端/上行/冷却/站点预留/闲置/待机基线。各互斥完整日历池按完整实测物理/预留/容量/时间权重分全部群组/功能/未完成/剩余，和1。即使变量流量/实播为零，所分基线在D前入所选N一次。实质未解释池阻断完整声明，不用假想未来产出消除负担。 | `itu-l1410-2024` |
| `boundary_supply` | 供应商阶段覆盖及实际资源 | 完整供应商按实际原生范围及独立履约功能仅替代一次已含自有实体阶段。卫星覆盖须所分航天器制造/发射/在轨运行/终末去向加地面上/下行/天线/能量/资本/寿命终结，或映射互斥自有阶段。缺发射/空间/地面数据仍明确缺口，不由MHz小时推完整LCI。地面/有线包同样映射实际发射机/天线/塔/前端/电缆/光路/放大器/地面/供电/寿命终结。仅实际经营或供应商排除范围才需自有路线资产。条件卡不是穷尽通用清单，补每项实际遗漏原子交换及受纳介质，含不论合规的意外/未获准释放。未知量/介质为缺口，不作零/淡水。 | `itu-l1410-2024` |
| `boundary_support` | 真实支持闭合及下游使用 | 实际必需修正/补播/保留/支持属于所选广播功能，可选后续自主观看或无关复用另列。完整供应商仅为已履约义务的资源证据，不证明实际信号交付或未来支持闭合。合理资产寿命/模型寿命终结另属清单约定。不自动计避免出行/媒体/回收收益。 | `itu-l1410-2024` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `development` | 条件性节目研究及原创开发 | conditional | 兼容原作/编排/供应商投入未含的实际自有或组合节目制作阶段 | 前景或兼容完整供应商生命周期 | 每参考流 |
| `production` | 条件性演播室、外景及直播节目制作 | conditional | 兼容原作/编排/供应商投入未含的实际自有或组合节目制作阶段 | 前景或兼容完整供应商生命周期 | 每参考流 |
| `postproduction` | 条件性原创剪辑、声音及视觉后期 | conditional | 兼容原作/编排/供应商投入未含的实际自有或组合节目制作阶段 | 前景或兼容完整供应商生命周期 | 每参考流 |
| `playout` | 节目选择、排期、播出控制及贡献链路 | required | 实际广播/电视选择/排期及信号播出控制/贡献义务 | 前景或兼容完整供应商生命周期 | 每参考流 |
| `transmission` | 实际广播/电视信号承载及技术覆盖 | required | 实际地面/有线/卫星路线或兼容完整供应商，信号链阶段互斥 | 前景或兼容完整供应商生命周期 | 每参考流 |
| `facilities` | 制作场所、公用工程、冷却及维护 | conditional | 完整演播室/外景/供应商供应外实际可归属设施及自有公用工程 | 前景或兼容完整供应商生命周期 | 每参考流 |
| `retirement` | 匹配广播资产及材料去向 | required | 实际生命周期阶段及具体处理/复用去向 | 前景或兼容完整供应商生命周期 | 每参考流 |

### 过程：条件性节目研究及原创开发 (`development`)

#### 输入

##### 产品流

###### 电视节目开发电力 (`development_electricity`)

仅本过程阶段实际交流终端用电：条件性节目研究及原创开发。匹配实际源制作或所选广播业务日历窗口，含所分闲置/待机/照明/制冷/供电损耗一次。互斥阶段计量与站点总量核对，不重复完整供应商及制冷/附加覆盖；calc_energy。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_energy`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_development_electricity)
  - 上限：max(H_development_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 development_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 电视脚本创作工作站 (`writer_workstation`)

实际脚本/研究/编辑电脑，不按软件角色各增电脑。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：电视脚本创作工作站
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 电视节目研究便携式电脑 (`research_laptop`)

实际独立研究/前期设备及完整项目份额。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：电视节目研究便携式电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 广播制作文件用未涂布纸 (`script_paper`)

实际脚本/通告/研究纸质量，不作通用每分钟纸量。 实际实体净数量及一次复用/制作份额；calc_materials。

- 选定流：广播制作文件用未涂布纸
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ebu-tech3367-2014`

###### 电视原创脚本供应 (`acquired_script`)

实际指定采购脚本/版本及内含研究/写作权益/生命周期，不重复自有完整创作；calc_content。

- 选定流：电视原创脚本供应
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`ebu-tech3367-2014`

###### 许可档案视频片段供应 (`archive_sequence`)

实际唯一标识源片段及原生秒数/权益/质量，保留历史制作生命周期及确切许可范围，源秒数不是成片节目时长；calc_content。

- 选定流：许可档案视频片段供应
- 流属性/单位：片段时长 / s
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`ebu-tech3367-2014`

###### 许可录音音乐片段供应 (`music_recording`)

实际录音音轨/片段/权益及兼容创作生命周期，不假定免费/旧内容为零或源时长等于产出；calc_content。

- 选定流：许可录音音乐片段供应
- 流属性/单位：片段时长 / s
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`ebu-tech3367-2014`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：条件性演播室、外景及直播节目制作 (`production`)

#### 输入

##### 产品流

###### 电视演播室及外景制作电力 (`production_electricity`)

仅本过程阶段实际交流终端用电：条件性演播室、外景及直播节目制作。匹配实际源制作或所选广播业务日历窗口，含所分闲置/待机/照明/制冷/供电损耗一次。互斥阶段计量与站点总量核对，不重复完整供应商及制冷/附加覆盖；calc_energy。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_energy`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_electricity)
  - 上限：max(H_production_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 production_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 广播制作摄像机机身 (`production_camera`)

多机位/演播室/外景/直播实际独立机身，内含手机/总成部件不重复。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：广播制作摄像机机身
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 电视摄像机可更换镜头 (`camera_lens`)

仅机身供应范围外实体独立镜头。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：电视摄像机可更换镜头
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 电视摄像机三脚架 (`camera_tripod`)

实际独立支撑，不假定每节目一件。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：电视摄像机三脚架
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 广播制作视频切换台 (`video_switcher`)

实际直播/演播室混合设备及可归属闲置预留。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：广播制作视频切换台
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 广播制作LED灯具 (`led_light`)

仅实际LED路线，不以假定节能替换其他照明。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：广播制作LED灯具
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 广播制作金属卤化物灯具 (`hmi_light`)

条件性实际独立金属卤化物照明，不用EBU案例通用因子。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：广播制作金属卤化物灯具
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 广播制作传声器 (`microphone`)

实际声音采集传声器，不重复完整内含总成。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：广播制作传声器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 电视外景录音机 (`sound_recorder`)

实际独立录音机及真实源作品份额。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：电视外景录音机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 电视无线传声器接收器 (`wireless_receiver`)

存在时实际独立无线接收设备。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：电视无线传声器接收器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 电视转播制作车辆 (`ob_vehicle`)

实际车体及安装设备资本覆盖须映射，完整车辆LCI与独立切换/信息设备排除重叠；运行燃料/出行分开，不是完整广播网络。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：电视转播制作车辆
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ob_vehicle)
  - 上限：max(H_ob_vehicle)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 ob_vehicle
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 广播制作锂离子蓄电池 (`production_battery`)

已含摄像机/车辆供应外实际指定体系净存量。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：广播制作锂离子蓄电池
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 电视布景胶合板 (`set_plywood`)

实际采购/存量/复用记录布景材料，完整布景供应生命周期已含组件排除。 实际实体净数量及一次复用/制作份额；calc_materials。

- 选定流：电视布景胶合板
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ebu-tech3367-2014`

###### 电视布景型钢 (`set_steel`)

实际独立钢材净质量、来源/留存/复用存量及实体去向。 实际实体净数量及一次复用/制作份额；calc_materials。

- 选定流：电视布景型钢
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ebu-tech3367-2014`

###### 电视服装棉织物 (`costume_cotton`)

实际棉织物制作/改装存量，不混服装材料，完整租用服装与自有织物互斥。 实际实体净数量及一次复用/制作份额；calc_materials。

- 选定流：电视服装棉织物
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ebu-tech3367-2014`

###### 电视布景水性丙烯酸涂料 (`acrylic_paint`)

实际配制涂料质量/组成及残余平衡，不替代通用化学品或水。 实际实体净数量及一次复用/制作份额；calc_materials。

- 选定流：电视布景水性丙烯酸涂料
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ebu-tech3367-2014`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_acrylic_paint)
  - 上限：max(H_acrylic_paint)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 acrylic_paint
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 电视拍摄场地预留业务 (`location_reservation`)

实际指定场地可用面积乘预留小时、条件及内含设施/清洁/供电范围，保留预留闲置并避免完整站点重复；calc_suppliers。

- 选定流：电视拍摄场地预留业务
- 流属性/单位：面积时长 / m2 h
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_suppliers`
- 来源：`ebu-tech3367-2014`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_location_reservation)
  - 上限：max(H_location_reservation)
  - 单位：m2 h
  - 基准：每参考流，按 qa_matched_records 独立核对 location_reservation
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 广播制作餐饮餐份服务 (`catering_meal`)

实际指定餐食/服务及原生供应/订购餐份范围，含实际未用/厨余覆盖，不作通用每节目分钟餐饮；calc_suppliers。

- 选定流：广播制作餐饮餐份服务
- 流属性/单位：餐份数量 / meal
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_suppliers`
- 来源：`ebu-tech3367-2014`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_catering_meal)
  - 上限：max(H_catering_meal)
  - 单位：meal
  - 基准：每参考流，按 qa_matched_records 独立核对 catering_meal
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 制作团队酒店客房夜服务 (`hotel_room`)

实际客房夜、入住人数/场址/等级及生命周期范围，没有真实人数转换不当人夜；calc_suppliers。

- 选定流：制作团队酒店客房夜服务
- 流属性/单位：客房夜 / room-night
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_suppliers`
- 来源：`ebu-tech3367-2014`

###### 制作团队铁路客运业务 (`crew_rail`)

实际可归属演职人员铁路出行、行程及目的份额，不按每原作固定行程；calc_transport。

- 选定流：制作团队铁路客运业务
- 流属性/单位：旅客距离 / passenger-km
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：`ebu-tech3367-2014`

###### 制作团队航空客运业务 (`crew_air`)

实际演职人员航空出行及舱等/路线，声明供应商边界，不自动计避免飞行收益；calc_transport。

- 选定流：制作团队航空客运业务
- 流属性/单位：旅客距离 / passenger-km
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：`ebu-tech3367-2014`

###### 制作团队汽车运输业务 (`crew_car`)

实际车辆公里、乘员/其他目的分配及内含燃料/车辆生命周期，不假定旅客公里；calc_transport。

- 选定流：制作团队汽车运输业务
- 流属性/单位：车辆距离 / vehicle-km
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：`ebu-tech3367-2014`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_crew_car)
  - 上限：max(H_crew_car)
  - 单位：vehicle-km
  - 基准：每参考流，按 qa_matched_records 独立核对 crew_car
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 广播节目制作调音台 (`audio_production_console`)

实际独立演播室/外景/直播音频制作调音台，同一实体兼播出控制时不重复。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：广播节目制作调音台
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：条件性原创剪辑、声音及视觉后期 (`postproduction`)

#### 输入

##### 产品流

###### 电视后期制作电力 (`post_electricity`)

仅本过程阶段实际交流终端用电：条件性原创剪辑、声音及视觉后期。匹配实际源制作或所选广播业务日历窗口，含所分闲置/待机/照明/制冷/供电损耗一次。互斥阶段计量与站点总量核对，不重复完整供应商及制冷/附加覆盖；calc_energy。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_energy`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_post_electricity)
  - 上限：max(H_post_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 post_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 电视剪辑工作站 (`edit_workstation`)

实际剪辑/图形/软件制作电脑，共享角色不分作多台完整机器。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：电视剪辑工作站
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 电视调色监视器 (`grading_monitor`)

实际独立关键监看/验收显示器及声明技术质量。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：电视调色监视器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 电视声音监听扬声器 (`audio_monitor`)

完整演播室供应外实际独立扬声器。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：电视声音监听扬声器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 电视渲染服务器 (`render_server`)

实际自有渲染/图形服务器，与兼容完整云任务生命周期互斥。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：电视渲染服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 电视视觉效果帧处理业务 (`vfx_frames`)

实际指定帧/版本/任务复杂度/分辨率及供应商生命周期，不由整节目时长推帧量；calc_suppliers。

- 选定流：电视视觉效果帧处理业务
- 流属性/单位：处理帧数 / frame
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_suppliers`
- 来源：`ebu-tech3367-2014`

###### 电视节目声音混合业务 (`audio_mix`)

实际原生混音节目分钟及声道/版本/验收任务和修订，不是观众收听或自动等于原作产出；calc_suppliers。

- 选定流：电视节目声音混合业务
- 流属性/单位：混音节目时长 / min
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_suppliers`
- 来源：`ebu-tech3367-2014`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_audio_mix)
  - 上限：max(H_audio_mix)
  - 单位：min
  - 基准：每参考流，按 qa_matched_records 独立核对 audio_mix
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 电视渲染计算预留业务 (`cloud_render`)

实际指定实例/虚拟处理器容量乘预留小时及执行/闲置区分，含能耗/资本/制冷/网络生命周期，须原生供应合同；calc_suppliers。

- 选定流：电视渲染计算预留业务
- 流属性/单位：虚拟处理器预留时长 / vCPU h
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_suppliers`
- 来源：`ebu-tech3367-2014`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cloud_render)
  - 上限：max(H_cloud_render)
  - 单位：vCPU h
  - 基准：每参考流，按 qa_matched_records 独立核对 cloud_render
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：节目选择、排期、播出控制及贡献链路 (`playout`)

#### 输入

##### 产品流

###### 广播节目仓库及交付电力 (`holding_electricity`)

仅本过程阶段实际交流终端用电：节目选择、排期、播出控制及贡献链路。匹配实际源制作或所选广播业务日历窗口，含所分闲置/待机/照明/制冷/供电损耗一次。互斥阶段计量与站点总量核对，不重复完整供应商及制冷/附加覆盖；calc_energy。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_energy`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_holding_electricity)
  - 上限：max(H_holding_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 holding_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 广播节目仓库服务器 (`repository_server`)

实际母版/元数据/权益/修正仓库，不按每副本一服务器或忽略闲置。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：广播节目仓库服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 广播节目固态存储盘 (`storage_drive`)

仅完整服务器/存储供应商总成外实际独立盘。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：广播节目固态存储盘
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 广播节目LTO磁带盒 (`archive_tape`)

实际实体母版/备份磁带盒及复用/寿命，不对全部原作强制文件格式或磁带路线。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：广播节目LTO磁带盒
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 广播节目交付路由器 (`repository_router`)

完整网络/连接业务覆盖外实际独立实体路由设备，具有实测件数及指定配置；不按逻辑路线数或字节计设备。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：广播节目交付路由器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 广播节目制作用铜以太网电缆 (`repository_cable`)

实际实体敷设电缆米，不是虚拟链路或交付字节数。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：广播节目制作用铜以太网电缆
- 流属性/单位：实体电缆长度 / m
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 广播节目托管存储业务 (`hosted_storage`)

实际预留/使用逻辑容量及真实合同月/日历、副本/耐久性及覆盖生命周期，含闲置基线，不重复实体盘；calc_suppliers。

- 选定流：广播节目托管存储业务
- 流属性/单位：存储容量时长 / GB month
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_suppliers`
- 来源：`ebu-tech3367-2014`

###### 广播节目技术传输数据业务 (`delivery_transit`)

实际原生上下行/协议层供应商数据及全部失败/重试/验证副本，不是唯一成功原作计数，完整预留基线另保留；calc_suppliers。

- 选定流：广播节目技术传输数据业务
- 流属性/单位：数据量 / GB
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_suppliers`
- 来源：`ebu-tech3367-2014`

###### 广播贡献链路预留业务 (`delivery_reservation`)

实际贡献端点/带宽/时延/质量及预留小时，保留零使用基线，完整链路与固定变量拆分互斥，不是家庭观看；calc_suppliers。

- 选定流：广播贡献链路预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 广播节目选择及排期工作站 (`schedule_workstation`)

实际选择/排期/播出管理电脑及软件生命周期，共享角色不分作多台机器。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：广播节目选择及排期工作站
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 广播节目播出调音台 (`radio_console`)

实际独立广播/音频播出控制调音台，不是观众收听设备。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：广播节目播出调音台
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 广播节目音视频编码器 (`programme_encoder`)

实际专用节目编码器配置，仅完整播出控制/传输供应商及服务器总成外。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：广播节目音视频编码器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 供播送的广播节目原作 (`radio_programme`)

实际源作品/版本/权益及分配真实使用池的完整创作生命周期，不按每播次新增原作产出或因旧而免费；calc_content。

- 选定流：供播送的广播节目原作
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`ebu-tech3367-2014`

###### 供播送的电视节目原作 (`tv_programme`)

实际源电视作品/版本/权益及完整原创制作覆盖，与互斥自有组合制作阶段核对；calc_content。

- 选定流：供播送的电视节目原作
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`ebu-tech3367-2014`

###### 供播送的每日频道节目编排 (`channel_lineup`)

实际指定广播/电视每日编排投入及内含选择/组合/内容范围，不重复已含自有排期或原创作品；calc_content。

- 选定流：供播送的每日频道节目编排
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`ebu-tech3367-2014`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：实际广播/电视信号承载及技术覆盖 (`transmission`)

#### 输入

##### 产品流

###### 广播及电视信号传输电力 (`transmission_electricity`)

仅本过程阶段实际交流终端用电：实际广播/电视信号承载及技术覆盖。匹配实际源制作或所选广播业务日历窗口，含所分闲置/待机/照明/制冷/供电损耗一次。互斥阶段计量与站点总量核对，不重复完整供应商及制冷/附加覆盖；calc_energy。 纳入实际射频链/地面站/前端/放大器用电，辐射射频输出瓦数不是电力投入。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_transmission_electricity)
  - 上限：max(H_transmission_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 transmission_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 调幅广播发射机 (`am_transmitter`)

实际模拟调幅广播发射机配置及实测闲置/运行耗能。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：调幅广播发射机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 调频广播发射机 (`fm_transmitter`)

实际模拟调频广播发射机，不作全部广播通用硬件。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：调频广播发射机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 数字广播发射机 (`digital_radio_transmitter`)

实际数字广播标准/配置及信号业务质量，不假定与调频/调幅同覆盖或瓦数。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：数字广播发射机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 模拟电视广播发射机 (`analogue_tv_transmitter`)

条件性实际模拟电视路线，不因数字假设而消除。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：模拟电视广播发射机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 数字地面电视发射机 (`digital_tv_transmitter`)

实际数字地面电视调制/复用/质量及发射机配置，射频输出功率不是墙端耗电。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：数字地面电视发射机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`; `itu-dtt-handbook-2021`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_digital_tv_transmitter)
  - 上限：max(H_digital_tv_transmitter)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 digital_tv_transmitter
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 调幅广播桅杆辐射体 (`am_mast`)

完整塔/发射机供应外实际调幅辐射结构，净总成范围与站点结构钢分开。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：调幅广播桅杆辐射体
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 甚高频至特高频广播板状天线 (`panel_antenna`)

实际指定甚高频/特高频天线配置及馈电边界，不按任意路线计数转换。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：甚高频至特高频广播板状天线
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 广播射频带通滤波器 (`rf_filter`)

完整发射机/天线总成外实际独立配置射频滤波器。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：广播射频带通滤波器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 广播技术信号监测接收机 (`signal_monitor`)

实际场强/传输/质量验证技术接收机，不是观众接收机数或人使用。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：广播技术信号监测接收机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 广播贡献微波中继设备 (`microwave_relay`)

实际独立贡献/回传中继，映射内含天线/生命周期组件。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：广播贡献微波中继设备
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 广播卫星上行高功率放大器 (`satellite_hpa`)

完整卫星承载包外实际地面上行高功率放大器。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：广播卫星上行高功率放大器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_satellite_hpa)
  - 上限：max(H_satellite_hpa)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 satellite_hpa
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 广播卫星地面站抛物面天线 (`satellite_dish`)

完整上/下行供应商生命周期外实际地面终端碟形天线/馈源。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：广播卫星地面站抛物面天线
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 卫星广播综合接收解码器 (`satellite_ird`)

声明广播交接端点实际专业地面接收/解密/解码器，不假定订户电视机。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：卫星广播综合接收解码器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 有线电视前端射频调制器 (`cable_modulator`)

实际模拟/数字有线前端配置及交付信号接口，家庭订户包除实际供应内外另列。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：有线电视前端射频调制器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cable_modulator)
  - 上限：max(H_cable_modulator)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 cable_modulator
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 广播光纤传输设备 (`optical_transmitter`)

完整承载供应商外实际独立光传输设备，不按每频道整台路由器。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：广播光纤传输设备
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 同轴射频广播馈线 (`rf_feeder`)

实际敷设实体馈线长度及指定直径/材料，完整天线/线路包外。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：同轴射频广播馈线
- 流属性/单位：实体电缆长度 / m
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_rf_feeder)
  - 上限：max(H_rf_feeder)
  - 单位：m
  - 基准：每参考流，按 qa_matched_records 独立核对 rf_feeder
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 广播传输光纤电缆 (`broadcast_fibre`)

实际敷设实体电缆米/配置，不是GB或虚拟波长。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：广播传输光纤电缆
- 流属性/单位：实体电缆长度 / m
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 地面广播频道承载业务 (`terrestrial_carriage`)

实际频道/带宽/覆盖/接收模式/质量及预留小时，含完整发射机/天线/塔/地面/公用工程/维护/寿命终结生命周期或明确互斥缺口，不是观众小时；calc_suppliers。

- 选定流：地面广播频道承载业务
- 流属性/单位：频道预留时长 / channel h
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`; `itu-dtt-handbook-2021`

###### 卫星广播转发器容量预留业务 (`satellite_capacity`)

实际指定轨道/波束/转发器带宽乘预留小时/链路质量，兼容生命周期须含所分航天器制造/发射/在轨运行/终末去向及地面上/下行/天线/公用工程/寿命终结，或明确排除所映射自有地面阶段。缺发射/空间/地面范围仍缺口，绝不假定完整或由MHz h推得；calc_suppliers。

- 选定流：卫星广播转发器容量预留业务
- 流属性/单位：带宽时长 / MHz h
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 有线广播频道承载业务 (`cable_carriage`)

实际频道/信号/交接/带宽/质量及预留时长，完整兼容前端/电缆/光路/放大/地面能量/资本/寿命终结或映射互斥阶段，不转换订户/观众；calc_suppliers。

- 选定流：有线广播频道承载业务
- 流属性/单位：频道预留时长 / channel h
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cable_carriage)
  - 上限：max(H_cable_carriage)
  - 单位：channel h
  - 基准：每参考流，按 qa_matched_records 独立核对 cable_carriage
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 广播业务，声明信号功能画像 (`broadcast_service`)

恰为一种所选同质频道信号业务小时或已完成节目播送事件，具有实际选择/排期/播送义务、声明技术覆盖/端点/质量及可选实际组合制作范围，信号供应不是人接收/收听/观看。

- 选定流：广播业务，声明信号功能画像
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 采集协议：`cp_function`
- 来源：`unsd-cpc3-2025`; `itu-dtt-handbook-2021`

##### 废物流

##### 基本流

### 过程：制作场所、公用工程、冷却及维护 (`facilities`)

#### 输入

##### 产品流

###### 广播制作设施结构钢 (`site_steel`)

实际设施结构净存量，完整建筑/演播室供应与组件映射一次。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：广播制作设施结构钢
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 广播制作基础混凝土 (`site_concrete`)

实际可归属基础存量及覆盖施工阶段。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：广播制作基础混凝土
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 制作场所固定式铅酸备用蓄电池 (`backup_battery`)

实际铅酸体系净存量，完整设施供应已含蓄电池排除。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：制作场所固定式铅酸备用蓄电池
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 广播制作用冷水机 (`production_chiller`)

完整场所/供应商生命周期外实际独立冷水机及充注覆盖。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：广播制作用冷水机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_chiller)
  - 上限：max(H_production_chiller)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 production_chiller
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 广播制作用区域热水供热 (`purchased_heat`)

实际采购热量/接口/温度及供应商生命周期，不另重复自有锅炉燃料；calc_utilities。

- 选定流：广播制作用区域热水供热
- 流属性/单位：能量 / MJ
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_utilities`
- 来源：`ebu-tech3367-2014`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_purchased_heat)
  - 上限：max(H_purchased_heat)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 purchased_heat
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 广播制作用天然气燃料 (`natural_gas`)

实际有据天然气质量，原体积时按实际温度/压力/组成密度转换一次；calc_utilities。

- 选定流：广播制作用天然气燃料
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_utilities`
- 来源：`ebu-tech3367-2014`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_natural_gas)
  - 上限：max(H_natural_gas)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 natural_gas
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 电视设备部署及维护厢式货车运输业务 (`maintenance_transport`)

实际初始资本部署、当期运行维修及匹配回收分开追踪，不重复制作物流行程；calc_transport。

- 选定流：电视设备部署及维护厢式货车运输业务
- 流属性/单位：车辆距离 / vehicle-km
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：`ebu-tech3367-2014`

###### 广播制作发电机及自有车辆用柴油 (`production_diesel`)

一种实际柴油交换及互斥发电机/自有车辆燃料平衡，完整运输或发电电力供应投入仅替代一次内含燃料；calc_utilities。

- 选定流：广播制作发电机及自有车辆用柴油
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_utilities`
- 来源：`ebu-tech3367-2014`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_diesel)
  - 上限：max(H_production_diesel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 production_diesel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 广播制作非冷却用自来水 (`sanitary_water`)

实际卫生/清洁/保护用水，排除冷却及供应商已含投入，总表/分计量核对；calc_water。

- 选定流：广播制作非冷却用自来水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_water`
- 来源：`ebu-tech3367-2014`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_sanitary_water)
  - 上限：max(H_sanitary_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 sanitary_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 广播制作冷却用自来水 (`cooling_water`)

实际外部补充溶液及有据水分数；calc_cooling。

- 选定流：广播制作冷却用自来水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cooling`
- 来源：`ebu-tech3367-2014`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_water)
  - 上限：max(H_cooling_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 散装供应的R134a制冷剂 (`r134a_input`)

仅实际外部散装R134a供应，设备LCI已含工厂预充仅入内含库存，不作重复散装采购；calc_cooling。

- 选定流：散装供应的R134a制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cooling`
- 来源：`epa-refrigerant-2020`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 作为产品外返的可用回收R134a (`r134a_product`)

实际单独回收可用化学产品实测跨出边界，不是废物或仍随设备带出充注，不自动计避免生产收益；calc_cooling。

- 选定流：作为产品外返的可用回收R134a
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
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

###### 送外部处理的广播制作生活废水 (`sanitary_wastewater`)

实际有表征完整废水溶液作外送废物输出/转移，不是直接环境排放或假定全部入口水；calc_water。

- 选定流：送外部处理的广播制作生活废水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_water`
- 来源：`ebu-tech3367-2014`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_sanitary_wastewater)
  - 上限：max(H_sanitary_wastewater)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 sanitary_wastewater
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送外部处理的广播制作冷却排污水 (`cooling_blowdown`)

仅实际完整排污溶液外送处理，直接受纳水排放用独立基本流卡；calc_cooling。

- 选定流：送外部处理的广播制作冷却排污水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cooling`
- 来源：`ebu-tech3367-2014`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_blowdown)
  - 上限：max(H_cooling_blowdown)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_blowdown
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送外部回收处理的废R134a制冷剂 (`r134a_waste`)

实际单独抽出废R134a交处理，不是可用产品或退役设备内带出同一充注；calc_cooling。

- 选定流：送外部回收处理的废R134a制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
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

###### 广播制作非冷却用水向空气排放的水蒸气 (`noncooling_vapour`)

仅实际有据非冷却向空气蒸发，材料内含水在cp_water/calc_water中单列存量/转移，除非实际蒸发，不归入水蒸气；calc_water。

- 选定流：广播制作非冷却用水向空气排放的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_water`
- 来源：`ebu-tech3367-2014`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_noncooling_vapour)
  - 上限：max(H_noncooling_vapour)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 noncooling_vapour
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 向空气排放的化石二氧化碳 (`combustion_co2`)

实际化石燃烧排放或有据燃料碳平衡，44/12为二氧化碳/碳质量化学计量推导，不是EBU/ITU默认因子，其他实际污染物须独立卡；calc_utilities。

- 选定流：向空气排放的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_utilities`
- 来源：`ebu-tech3367-2014`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_combustion_co2)
  - 上限：max(H_combustion_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 combustion_co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 广播制作冷却向空气排放的水蒸气 (`water_vapour`)

仅实际有据向空气蒸发水，不混液态飘水/内含水转移；calc_cooling。

- 选定流：广播制作冷却向空气排放的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cooling`
- 来源：`ebu-tech3367-2014`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_vapour)
  - 上限：max(H_water_vapour)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_vapour
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 向空气排放的液态冷却飘水 (`water_drift`)

实际液态飘水及水组分分数与蒸气分开，溶解/悬浮污染物另标识；calc_cooling。

- 选定流：向空气排放的液态冷却飘水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cooling`
- 来源：`ebu-tech3367-2014`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_drift)
  - 上限：max(H_water_drift)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_drift
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 直接排向淡水的冷却水 (`water_discharge`)

仅有据实际直接淡水释放，不论许可/合规，含意外/未获准，其他实际介质/污染物须各自卡，未知介质/量保留缺口，绝不假定淡水或零；calc_cooling。

- 选定流：直接排向淡水的冷却水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cooling`
- 来源：`ebu-tech3367-2014`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_discharge)
  - 上限：max(H_water_discharge)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_discharge
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 向空气释放的R134a制冷剂 (`r134a_air`)

实际测量或完整核对向空气损失，不以库存采购作泄漏，不论许可纳入全部实际释放；calc_cooling。

- 选定流：向空气释放的R134a制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cooling`
- 来源：`epa-refrigerant-2020`

### 过程：匹配广播资产及材料去向 (`retirement`)

#### 输入

##### 产品流

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 送处理的退役电视脚本创作工作站 (`retired_writer_workstation`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役电视脚本创作工作站
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_writer_workstation)
  - 上限：max(H_retired_writer_workstation)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_writer_workstation
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视节目研究便携式电脑 (`retired_research_laptop`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役电视节目研究便携式电脑
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_research_laptop)
  - 上限：max(H_retired_research_laptop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_research_laptop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役广播制作摄像机机身 (`retired_production_camera`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役广播制作摄像机机身
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_production_camera)
  - 上限：max(H_retired_production_camera)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_production_camera
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视摄像机可更换镜头 (`retired_camera_lens`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役电视摄像机可更换镜头
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_camera_lens)
  - 上限：max(H_retired_camera_lens)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_camera_lens
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视摄像机三脚架 (`retired_camera_tripod`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役电视摄像机三脚架
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_camera_tripod)
  - 上限：max(H_retired_camera_tripod)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_camera_tripod
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役广播制作视频切换台 (`retired_video_switcher`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役广播制作视频切换台
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_video_switcher)
  - 上限：max(H_retired_video_switcher)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_video_switcher
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役广播制作LED灯具 (`retired_led_light`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役广播制作LED灯具
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_led_light)
  - 上限：max(H_retired_led_light)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_led_light
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役广播制作金属卤化物灯具 (`retired_hmi_light`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役广播制作金属卤化物灯具
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_hmi_light)
  - 上限：max(H_retired_hmi_light)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_hmi_light
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役广播制作传声器 (`retired_microphone`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役广播制作传声器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_microphone)
  - 上限：max(H_retired_microphone)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_microphone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视外景录音机 (`retired_sound_recorder`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役电视外景录音机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_sound_recorder)
  - 上限：max(H_retired_sound_recorder)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_sound_recorder
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视无线传声器接收器 (`retired_wireless_receiver`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役电视无线传声器接收器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_wireless_receiver)
  - 上限：max(H_retired_wireless_receiver)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_wireless_receiver
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视转播制作车辆 (`retired_ob_vehicle`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役电视转播制作车辆
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_ob_vehicle)
  - 上限：max(H_retired_ob_vehicle)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_ob_vehicle
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役广播制作锂离子蓄电池 (`retired_production_battery`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役广播制作锂离子蓄电池
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_production_battery)
  - 上限：max(H_retired_production_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_production_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视剪辑工作站 (`retired_edit_workstation`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役电视剪辑工作站
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_edit_workstation)
  - 上限：max(H_retired_edit_workstation)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_edit_workstation
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视调色监视器 (`retired_grading_monitor`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役电视调色监视器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_grading_monitor)
  - 上限：max(H_retired_grading_monitor)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_grading_monitor
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视声音监听扬声器 (`retired_audio_monitor`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役电视声音监听扬声器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_audio_monitor)
  - 上限：max(H_retired_audio_monitor)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_audio_monitor
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视渲染服务器 (`retired_render_server`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役电视渲染服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_render_server)
  - 上限：max(H_retired_render_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_render_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役广播节目仓库服务器 (`retired_repository_server`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役广播节目仓库服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_repository_server)
  - 上限：max(H_retired_repository_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_repository_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役广播节目固态存储盘 (`retired_storage_drive`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役广播节目固态存储盘
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_storage_drive)
  - 上限：max(H_retired_storage_drive)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_storage_drive
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役广播节目LTO磁带盒 (`retired_archive_tape`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役广播节目LTO磁带盒
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_archive_tape)
  - 上限：max(H_retired_archive_tape)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_archive_tape
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役广播节目交付路由器 (`retired_repository_router`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役广播节目交付路由器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_repository_router)
  - 上限：max(H_retired_repository_router)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_repository_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役广播节目制作用铜以太网电缆 (`retired_repository_cable`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役广播节目制作用铜以太网电缆
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_repository_cable)
  - 上限：max(H_retired_repository_cable)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_repository_cable
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役广播节目选择及排期工作站 (`retired_schedule_workstation`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役广播节目选择及排期工作站
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_schedule_workstation)
  - 上限：max(H_retired_schedule_workstation)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_schedule_workstation
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役广播节目播出调音台 (`retired_radio_console`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役广播节目播出调音台
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_radio_console)
  - 上限：max(H_retired_radio_console)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_radio_console
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役广播节目音视频编码器 (`retired_programme_encoder`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役广播节目音视频编码器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_programme_encoder)
  - 上限：max(H_retired_programme_encoder)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_programme_encoder
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役调幅广播发射机 (`retired_am_transmitter`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役调幅广播发射机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_am_transmitter)
  - 上限：max(H_retired_am_transmitter)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_am_transmitter
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役调频广播发射机 (`retired_fm_transmitter`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役调频广播发射机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_fm_transmitter)
  - 上限：max(H_retired_fm_transmitter)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_fm_transmitter
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役数字广播发射机 (`retired_digital_radio_transmitter`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役数字广播发射机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_digital_radio_transmitter)
  - 上限：max(H_retired_digital_radio_transmitter)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_digital_radio_transmitter
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役模拟电视广播发射机 (`retired_analogue_tv_transmitter`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役模拟电视广播发射机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_analogue_tv_transmitter)
  - 上限：max(H_retired_analogue_tv_transmitter)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_analogue_tv_transmitter
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役数字地面电视发射机 (`retired_digital_tv_transmitter`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役数字地面电视发射机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_digital_tv_transmitter)
  - 上限：max(H_retired_digital_tv_transmitter)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_digital_tv_transmitter
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役调幅广播桅杆辐射体 (`retired_am_mast`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役调幅广播桅杆辐射体
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_am_mast)
  - 上限：max(H_retired_am_mast)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_am_mast
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役甚高频至特高频广播板状天线 (`retired_panel_antenna`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役甚高频至特高频广播板状天线
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_panel_antenna)
  - 上限：max(H_retired_panel_antenna)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_panel_antenna
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役广播射频带通滤波器 (`retired_rf_filter`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役广播射频带通滤波器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_rf_filter)
  - 上限：max(H_retired_rf_filter)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_rf_filter
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役广播技术信号监测接收机 (`retired_signal_monitor`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役广播技术信号监测接收机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_signal_monitor)
  - 上限：max(H_retired_signal_monitor)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_signal_monitor
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役广播贡献微波中继设备 (`retired_microwave_relay`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役广播贡献微波中继设备
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_microwave_relay)
  - 上限：max(H_retired_microwave_relay)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_microwave_relay
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役广播卫星上行高功率放大器 (`retired_satellite_hpa`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役广播卫星上行高功率放大器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_satellite_hpa)
  - 上限：max(H_retired_satellite_hpa)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_satellite_hpa
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役广播卫星地面站抛物面天线 (`retired_satellite_dish`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役广播卫星地面站抛物面天线
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_satellite_dish)
  - 上限：max(H_retired_satellite_dish)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_satellite_dish
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役卫星广播综合接收解码器 (`retired_satellite_ird`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役卫星广播综合接收解码器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_satellite_ird)
  - 上限：max(H_retired_satellite_ird)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_satellite_ird
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役有线电视前端射频调制器 (`retired_cable_modulator`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役有线电视前端射频调制器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_cable_modulator)
  - 上限：max(H_retired_cable_modulator)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_cable_modulator
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役广播光纤传输设备 (`retired_optical_transmitter`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役广播光纤传输设备
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_optical_transmitter)
  - 上限：max(H_retired_optical_transmitter)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_optical_transmitter
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役同轴射频广播馈线 (`retired_rf_feeder`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役同轴射频广播馈线
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_rf_feeder)
  - 上限：max(H_retired_rf_feeder)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_rf_feeder
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役广播传输光纤电缆 (`retired_broadcast_fibre`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役广播传输光纤电缆
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_broadcast_fibre)
  - 上限：max(H_retired_broadcast_fibre)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_broadcast_fibre
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役广播制作设施结构钢 (`retired_site_steel`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役广播制作设施结构钢
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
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

###### 送处理的退役广播制作基础混凝土 (`retired_site_concrete`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役广播制作基础混凝土
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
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

###### 送处理的退役制作场所固定式铅酸备用蓄电池 (`retired_backup_battery`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役制作场所固定式铅酸备用蓄电池
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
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

###### 送处理的退役广播制作用冷水机 (`retired_production_chiller`)

实际指定实体资产/总成外送处理，原生质量/体系实测，同一资产/阶段模型日历寿命终结及实测期处置为互斥一致模式，不叠加，复用/保留/未知不自动为废物；calc_retirement。

- 选定流：送处理的退役广播制作用冷水机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_production_chiller)
  - 上限：max(H_retired_production_chiller)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_production_chiller
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废未涂布制作文件纸 (`waste_paper`)

实际指定制作材料废物及实测净去向，不重复兼容完整供应商阶段；calc_materials。

- 选定流：废未涂布制作文件纸
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ebu-tech3367-2014`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_paper)
  - 上限：max(H_waste_paper)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_paper
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废节目布景胶合板 (`waste_plywood`)

实际指定制作材料废物及实测净去向，不重复兼容完整供应商阶段；calc_materials。

- 选定流：废节目布景胶合板
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ebu-tech3367-2014`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_plywood)
  - 上限：max(H_waste_plywood)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_plywood
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废节目布景型钢 (`waste_set_steel`)

实际指定制作材料废物及实测净去向，不重复兼容完整供应商阶段；calc_materials。

- 选定流：废节目布景型钢
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ebu-tech3367-2014`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_set_steel)
  - 上限：max(H_waste_set_steel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_set_steel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废节目服装棉织物 (`waste_cotton`)

实际指定制作材料废物及实测净去向，不重复兼容完整供应商阶段；calc_materials。

- 选定流：废节目服装棉织物
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ebu-tech3367-2014`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_cotton)
  - 上限：max(H_waste_cotton)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_cotton
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废水性丙烯酸布景涂料 (`waste_paint`)

实际指定制作材料废物及实测净去向，不重复兼容完整供应商阶段；calc_materials。

- 选定流：废水性丙烯酸布景涂料
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ebu-tech3367-2014`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_paint)
  - 上限：max(H_waste_paint)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_paint
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役广播节目制作调音台 (`retired_audio_production_console`)

实际具体实体音频调音台及实测配置质量，模型寿命终结与实际处置备选一次；calc_retirement。

- 选定流：送处理的退役广播节目制作调音台
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_audio_production_console)
  - 上限：max(H_retired_audio_production_console)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_audio_production_console
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocation_content` | 历史及组合节目资源 | 先直接记录，实际独立原作、编排、选择、播送及下游功能具互斥阶段/资源归属。真实历史创作窗口及完整原作B先于有限守恒复用，不每重播完整原作或旧内容零负担，完整组合制作保留所分创作及当期运行。 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `allocation_calendar` | 共享信号链及持有基线 | 先直接计量，再有据物理/预留/容量/时间键。各完整日历池核对全部频道/业务/群组/其他/未完成/剩余份额和1，运行、失败/重试、闲置/预留/持有基线在D前入分子一次。共享复用器/转发器/塔不按各频道重复完整计入。D零留清单，实质未解决池阻断完整声明。 | `itu-l1410-2024` |
| `allocation_lifecycle` | 原生供应商、实体存量及去向 | 完整供应商或互斥自有阶段一次，实际存量变化及日历窗口交集T/L与有据寿命，初始资本物流及直接运行维修分开。资产件/长度至质量实测，不固定质量。同资产/阶段模型寿命终结与实测期处置为互斥一致模式绝不相加。复用/保留/废物/未知核对，回收运输随模式，不自动回收收益。 | `itu-l1410-2024` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_function` | playout; transmission | 实际选择/排期信号业务及事件完成 | 节目/排期/实播/传输/覆盖/质检及义务台账 | 广播/电视/频道/版本/内容/权益，业务画像/组合范围，实际网络路线及交接/覆盖区/接收模式/质量阈值，UTC时间戳，合格实播区间唯一并集/中断，事件起止/修正/补播/支持，实测或预测覆盖及不确定性，纳入结果/终局，W/跨期/D | 按实播节目身份及经校准信号链/质量观测核对真实选择/排期，不仅排期或发射机状态。合格时长须声明端点/空间/质量条件，建模覆盖保持建模、缺口未解决，不证明每地点或人观看。同频道多发射机中继为一个声明业务，重叠路径不重复小时。完整事件群组须全部真实终局及必需实际履约，开放/截止为部分/情景。 | Item(s); s; 实际日历时间 | 逐排期/实播/信号/质量/中断/支持事件及完整期间核对 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部实际所选频道/节目/路线及自有/供应商制作/播出控制/传输/站点/技术端点，不推断观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_content` | development; production; postproduction; playout | 采购原作、编排及组合制作 | 权益/来源/版本/编排覆盖及历史制作记录 | 广播/电视作品/基础/版本/脚本/音乐/素材/编排标识，原生源单位/权益/期间，完整投入覆盖及自有选择/排期/制作，B_w/B_v真实历史能量/资产/寿命/材料/运输/寿命终结，完整实际使用/受益者权重及剩余，制作/持有及实际广播义务窗口 | 按实际创作日期先建历史原创/增量资源清单再内容复用。映射完整原作/编排/供应商覆盖及互斥自有组合制作/选择/排期一次。实际重播复用原作，不重创或因旧/免费/许可为零，完整复用池/剩余及匹配窗口须有据，不虚构未来播次/无限寿命。原创作品/资源份额与当期广播运行份额不同。 | Item(s); 源秒; 实际原生单位 | 逐作品/版本/编排及实际使用/制作窗口核对 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部实际所选频道/节目/路线及自有/供应商制作/播出控制/传输/站点/技术端点，不推断观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_assets` | development; production; postproduction; playout; facilities; transmission | 实体存量及日历资本 | 资产/群组及部署/物料表/寿命记录 | 资产/型号/总成/体系，实际件数/净千克/实体电缆米，存量/日期变化及源制作或观测窗口交集，日历寿命，内含供应商/转播车/摄像机部件，各资源/功能份额 | 用相关真实源或业务窗口内存量片及在役日历时长，含闲置/关机/休眠，不是开机小时或历史总年龄。具证实体寿命、总成范围及历史复用，不用财务折旧。完整包及同一内含部件互斥，缺寿命/存量/历史仍缺口。 | Item(s); kg; m; 日历时间 | 逐存量/部署变化及源/观测期间 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部实际所选频道/节目/路线及自有/供应商制作/播出控制/传输/站点/技术端点，不推断观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_materials` | development; production; retirement | 纸、布景、服装、涂料及废物 | 采购/存量/复用及实测废物记录 | 具体材料/等级/组成，期初/采购/内含供应/期末/保留/复用/外送废物/产品输出，实测净千克及体积时密度，全部实际项目/材料份额及完整供应范围 | 核对实际材料存量/流，不设每分钟纸/布景/服装质量。耐用/复用布景建立不同件/群组制造清单及有据日历/业务分配，不按每出场新制完整布景或免费复用。保留已发生准备/边角料/失败拍次，存量内含水与蒸发分开，具体去向实测。 | kg; 实际原生单位 | 逐接收/使用/复用/处置及期间存量核对 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部实际所选频道/节目/路线及自有/供应商制作/播出控制/传输/站点/技术端点，不推断观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_energy` | development; production; postproduction; playout; facilities; transmission | 实际电力及完整日历池 | 经校准计量/分计量/模式及供应商记录 | 计量边界/窗口/电压/地域/组合，区间/千瓦时或实测瓦乘小时，闲置/待机/照明/制冷/损耗，电网/发电机/供应商覆盖，全部制作/其他/未解决份额 | 核对总/分计量互斥区间及全部制作/持有日历池，复用前历史创作与当期运行分开。铭牌/峰值瓦不是平均耗电。归属闲置/预留基线进入分子，不因零拍摄/流量消除，发电机燃料与发电电力供应互斥。 | kWh; W; h | 连续/分时采集及完整期间核对 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部实际所选频道/节目/路线及自有/供应商制作/播出控制/传输/站点/技术端点，不推断观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_suppliers` | production; postproduction; playout; transmission | 原生供应业务及预留基线 | 合同/原生使用/预留及供应商生命周期记录 | 场地面积/小时，餐份/配方/废物，客房夜/入住人数，视觉效果帧/任务/质量，混音分钟，指定虚拟处理器容量/小时，存储GB/实际月/副本，数据接口/上下行/重试，链路端点/带宽/小时，已履约范围/闲置/固定变量及生命周期覆盖；地面/有线频道小时及信号端点/覆盖，卫星轨道/波束/MHz小时、所分空间制造/发射/在轨/终末去向及地面范围，完整供应商及自有组件 | 采集原生实际合同数量及已履约功能，预留容量/时长在零使用仍保留。选完整兼容包或有据互斥固定基线/变量组件，不以零GB代表全部网络资源。替代自有卡前匹配原生供应商功能单位及完整能耗/资本/寿命终结/公用工程覆盖一次，不假定等效或支出转换。 广播频道/承载/卫星预留具有指定带宽/波束/覆盖区/质量及全部基线，供应商缺发射/空间/地面/寿命终结数据仍不完整，不从业务单位标签推定。 | 原生餐份; room-night; frame; min; m2 h; vCPU h; GB month; GB; h | 逐任务/合同/预留/使用及期间核对 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部实际所选频道/节目/路线及自有/供应商制作/播出控制/传输/站点/技术端点，不推断观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_transport` | production; facilities; transmission | 实际团队、制作及资产物流 | 行程/乘员/货物及生命周期阶段记录 | 旅客/车辆模式/等级/路线/公里/乘员/目的，资本初始运输/群组，运行出行/维修日期，实际回收/寿命终结模式，内含车辆/燃料/包装/供应商范围 | 映射实际路线及原生旅客公里/车辆公里，不自动按每原作/分钟一行程。资本初始交付/部署随关联存量/群组/窗口/寿命，年度真实演职人员/外景/维修运行事件直接进入，不二次摊销，回收随所选资产寿命终结模式。完整出行/车辆供应商生命周期排除内含自有燃料/资本一次。 | passenger-km; vehicle-km; kg km 若指定 | 逐实际行程及阶段/群组核对 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部实际所选频道/节目/路线及自有/供应商制作/播出控制/传输/站点/技术端点，不推断观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_utilities` | facilities; production | 燃料、供热及燃烧 | 供应商供热、燃料存量及排放记录 | 载能体/场址/接口，期初/采购/期末燃料，自有车辆/发电机/锅炉使用，原体积/温度/压力/组成/密度，热MJ，碳/氧化/保留，实测污染物/介质及全部份额 各燃料批次期初期末、外部收发、燃烧设备进料表、燃前泄漏和报废的实测质量及去向、已记供应负担。  逐批记录燃料碳源、各来源捕集量、同一时段的净烟气 CO2 及其化石来源份额和依据。 | 保留实际燃料/供热及互斥路线，不设每制作分钟柴油或发电机效率。实际体积按有据有限正密度转质量一次。直接排放按测量或物种特定有据碳/氧化平衡，不将全部采购作燃烧，其他污染物须独立实际卡及介质。 | kg; m3; MJ | 逐存量/使用及期间平衡 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部实际所选频道/节目/路线及自有/供应商制作/播出控制/传输/站点/技术端点，不推断观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_water` | facilities; production | 非冷却水及外送废物转移 | 总/分计量、溶液/组成及存量记录 | 无重叠子系统入口/出口/存量，原立方米/溶液千克、实际温度/密度/水分数，市政/材料内含/复用投入，完整外送废水溶液千克，实际蒸气/材料转移/直接释放/污染物/介质 | 原立方米用有据有限正密度转溶液千克一次，再按有据[0,1]水分数转组分千克。生活废水保留完整溶液千克作外送处理废物输出/转移。材料内含水单列存量/转移，非真实蒸发不归蒸气。核对整体/子系统冷却/供应商覆盖，不论许可纳入全部实际释放，未知量/介质仍缺口不作零/淡水。 | kg; m3 | 逐实际转移及期间平衡 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部实际所选频道/节目/路线及自有/供应商制作/播出控制/传输/站点/技术端点，不推断观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_cooling` | facilities | 冷却水及R134a整体库存 | 计量/化学充注/回收及设备记录 | 水原立方米/溶液千克/实际温度密度/水分数，外部补水、存量、蒸气/飘水/内含/直接/外送处理，R134a设备加储存期初/期末、散装/内含流入、内含带出、单独可用/废物回收、内部转移及空气损失，供应商/预充覆盖 | 全部水平衡项为组分千克，体积按实际有限正密度及有据[0,1]分数转换一次，外送废物处理转移用完整溶液千克。蒸气/液态飘水/直接受纳介质/污染物分开，实际许可不影响清单。整体制冷剂库存含设备内及储存，设备LCI已含工厂预充仅库存，不作第二次散装采购，内含带出及单独回收产品/废物互斥，内部回收相抵。未知泄漏/去向不得设零通过。 | kg; m3 | 逐充注/存量/回收/释放及期间平衡 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部实际所选频道/节目/路线及自有/供应商制作/播出控制/传输/站点/技术端点，不推断观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_retirement` | retirement; facilities | 实体去向及原生质量桥 | 有日期存量/物料表及称重处理/复用记录 | 匹配资产/群组/阶段/件数/实体米/净千克，实际千克每件或千克每米及实测皮重/总成范围，日历T/L，去向分数/复用/保留/未知，处理技术/地点，模型或实测期模式及运输覆盖 | 件数乘实测千克每件、实体电缆米乘实测千克每米、原生钢/混凝土/蓄电池千克直接，或净外送称重，互斥。不编造设备质量。模型寿命终结用匹配存量质量乘观测日历T/L及具体外送处理分数，或真实有日期处置事件及一致制造/使用分配，同一资产/阶段绝不两者相加。拆下组件及完整总成互斥，复用及未知不假定废物/收益。 | kg; Item(s); m; 日历时间 | 逐实际存量/去向事件及期间核对 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部实际所选频道/节目/路线及自有/供应商制作/播出控制/传输/站点/技术端点，不推断观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 投入 | 产出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_function` | 广播业务 | 选择同质技术信号画像及匹配资源分子N。D_h=在P内声明频道/端点/覆盖/质量层的实际合格频道业务秒数唯一并集/3600，不因多发射机/路径或观众重叠，允许实际部分小时。D_event计匹配完整纳入群组实际已履约完整节目播送事件，含全部失败及必需支持。完整事件分子跨各实际成员生命周期，标明部分同W均值用N_W/D_completed,W并有历史/跨期/后续支持桥。q_service=1Item(s)固定，各实际资源归属一次后按所选D仅除一次。覆盖人口/面积/订户/辐射瓦/名义排期不是D或观众。D零保留清单，不作零强度。 | cp_function | 固定产出及画像特定分母 | `unsd-cpc3-2025`; `itu-dtt-handbook-2021` |
| `calc_content` | 广播节目；电视节目；频道编排；采购来源；组合制作 | 各历史B_w/B_v先按真实制作窗口组装能量/有日期资产/日历资本/寿命终结/材料/出行，再于声明有限兼容核算窗口按有据内容复用分至全部实际不同播送/使用/其他/未完成/剩余受益者。份额和1，未知剩余保留，不假设未来播次/无限内容寿命或旧/免费为零。兼容完整来源/编排生命周期替代已含自有原创/选择/排期阶段一次，组合制作包保留完整所分实际创作加当期选择/播出控制/传输。设备/资源份额及作品复用份额为不同因子各一次。匹配当期技术小时P或完整事件群组内容贡献及全部持有/支持，q=所分来源/创作贡献/D一次。不每播次新增完整原创或以仅当期W制作除全部历史播次。 | cp_content; cp_assets; cp_function | 每参考流所分原作/编排/制作贡献 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_assets` | 全部cp_assets行 | 各存量片j位于相关真实源制作窗口或所选完整群组/W期间，Q_equiv=各原生存量n_j乘T_j/L_j乘资源份额之和。T_j为与该窗口交集的在役日历时长，含闲置/关机，L_j同时间单位，不是历史年龄或开机小时。存量变化分片。历史B_w/B_v资产清单先建立再单独内容份额，当期持有资产用自身匹配窗口，不重复完整源及当期。原生件、千克及实体电缆米分开。日历寿命、n/T及实际来源覆盖须有据，必要不同作品份额一次后q=Q_equiv/D。 | cp_assets; cp_content; cp_function | 每参考流原生资本等效量 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_materials` | 具体纸/布景/服装/涂料投入及废物 | 按原生质量/组成核对期初加外部投入=期末加保留/外送复用产品加具体外送废物加实际排放/其他转移，内部复用相抵。一次性材料用实际消耗/已发生制作份额，不是全部采购或仅成功拍次。耐用布景/服装制造资本按有据存量/业务寿命及完整受益者覆盖一次，不作免费复用或每出场新整套，实际运行清洁/维修/改装另列。各材料/废物实际千克乘一次制作/复用份额除D，完整供应商制作/废物阶段替代自有已含投入一次。未知去向/组成仍缺口。 | cp_materials; cp_content; cp_function | 每参考流具体投入/废物千克 | `ebu-tech3367-2014` |
| `calc_energy` | 实际交流电行及全部日历池 | E_window为互斥实测千瓦时之和或实测平均瓦乘实际小时/1000之和，含所分照明/信息设备/制冷/闲置/供电损耗。分开B分配前历史源能量、完整群组资源，或有桥的同W吞吐当期能量，不用仅当期计量除多期D。各完整日历池p，a_p=所选有据权重/全部受益者加其他加未完成/剩余权重之和，全部a之和=1，固定基线在D前入。q=各E_p乘a_p之和/D，不重复源/内容或设施/PUE/发电机/供应商因子，不用铭牌或EBU节能作实测功率。 | cp_energy; cp_content; cp_function | 每参考流千瓦时 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_suppliers` | 原生合同业务行 | 用实际兼容原生q：指定平方米乘预留小时、实际餐份、实际客房夜、验收/失败视觉效果帧工作及混音分钟、指定虚拟处理器容量乘预留小时、GB乘真实供应商月比例、实际协议层GB、链路预留小时/质量。q_attributed=q乘一次匹配份额/D，变量使用为零仍保留实际固定预留。完整链路/包或有据互斥固定容量及变量流量资源组件，不两者完整生命周期。不得仅单位标签转换异质原生功能。完整供应商生命周期仅替代一次已含自有资本/能量/公用工程/运输/寿命终结，实际履约/质量独立具证。 广播原生频道小时=指定预留频道乘实际小时，卫星MHz小时=指定预留带宽MHz乘实际小时并具轨道/波束/覆盖/质量，不以容量作观众产出。完整供应商生命周期覆盖所分航天器制造/发射/运行/终末去向及地面馈送/天线/公用工程/寿命终结，或明确映射排除的自有地面阶段。缺发射/空间/地面范围阻断完整声明，不用通用载荷/发射因子或隐含每MHz换算。 | cp_suppliers; cp_function | 每参考流原生供应商数量 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_transport` | 团队及阶段匹配资产物流 | 实际原生旅客公里=人数乘路线公里及舱等/目的份额之和，车辆公里=真实路线公里乘车辆/目的份额之和，不将完整车辆业务再乘旅客。初始资本部署Q_initial乘关联存量/群组T/L乘一次资源份额，匹配模型回收随该资产寿命终结基准，或实际去向模式下真实有日期回收事件。相关窗口实际制作/团队/外景/维修行程直接入，不再摊销。完整运输生命周期与自有车辆/燃料排除重叠，历史源行程在内容复用前入B。所分互斥阶段之和仅除D一次。 | cp_transport; cp_assets; cp_retirement; cp_function | 每参考流原生出行/物流 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_utilities` | 供热；天然气；柴油；燃烧二氧化碳 | 消耗燃料=期初加实际外部收入减期末减其他有据转移减燃前泄漏和报废量，匹配发电机/车辆/锅炉实际范围，q_fuel=(归属进料千克+归属燃前损失千克)/D，q_heat=实际MJ乘份额/D。原燃料体积按有据实际密度>0转千克一次。combustion_co2 采用直接实测的净化石 CO2，或用混合净烟气 CO2 质量乘有据的净排放化石份额（0 至 1），不得以燃料混配比代替。也可对燃烧进料扣除保留碳及其他碳物种后，将实际氧化为 CO2 的化石碳千克数乘 44/12，再扣一次对应的化石 CO2 捕集量。净实测量不得再扣捕集量。生物源 CO2 单列。各股净排放只归属一次，归属量之和只除以 D 一次。44/12为化学质量计量不是EBU/ITU因子。其他实际气体/颗粒须独立排放/介质卡，未知不为零。排除完整供应商内含燃料/热量，不作通用发电效率。 各项按同一批次和质量基准互斥记录。燃烧因子仅适用于实际进入燃烧设备的燃料，按仪表核对。供应量含进料及燃前损失，已记供应负担不再计入。按实际去向另记泄漏或废物。实测排放与因子法择一。 | cp_utilities; cp_function | 每参考流具体千克/MJ交换 | `ebu-tech3367-2014` |
| `calc_water` | 非冷却自来水；生活废水；非冷却水蒸气 | 各互斥非冷却子系统全部按水组分千克：实际立方米乘有据温度/组成密度千克每立方米一次转溶液千克，再乘有据[0,1]水分数转水千克。期初加全部外部水组分投入=期末加外送处理废水含水加实际蒸气加材料内含/输出/其他有据出口，内部复用相抵。材料带水存量/转移除有据实际蒸发外不作蒸气。外送处理废物输出保留完整溶液千克，不仅水且不假定全部入口成排水。排除总/分计量/冷却/供应商重叠。实际直接释放/污染物不论许可须具体介质/卡，未知量/介质仍缺口。各实际交换乘一次份额/D。 | cp_water; cp_function | 每参考流具体水/溶液千克 | `ebu-tech3367-2014` |
| `calc_cooling` | 冷却水及R134a行 | 冷却水组分千克：期初加外部补水/其他实际投入=期末加外送处理排污所含水加蒸气加液态飘水加指定介质直接释放加其他实际输出，内部复用相抵。原立方米按有据有限正实际密度转溶液千克一次，再按有据[0,1]分数转水组分千克，废物转移为完整溶液千克，污染物另列。整体R134a设备加储存库存：期初加外部散装加内含流入=期末加内含带出加单独回收可用产品加废物加实际空气损失加其他有据出口。设备LCI工厂预充仅内含库存，不再散装采购，仍随设备带出气体不可另作单独回收产品/废物。内部回收相抵，含未获准/意外释放。缺量/介质/未闭合负损失为未解决，不默认零。各不同实际交换乘一次份额/D。 | cp_cooling; cp_function | 每参考流具体水/化学品千克交换 | `ebu-tech3367-2014`; `epa-refrigerant-2020` |
| `calc_retirement` | 全部退役资产行 | 原生存量质量：实际件数乘实测配置特定千克每件、实体电缆米乘实测千克每米、原生钢/混凝土/蓄电池千克直接，或实测净外送称重，不相加这些备选桥。含实际总成/皮重/体系。模型生命周期寿命终结Q_waste=各存量质量乘观测在役日历T_j/L_j乘具体外送处理去向分数乘资源份额之和，或实际期间模式真实有日期净处置事件千克乘一致所分份额且匹配制造/使用历史。同一资产/阶段模型及实际处置绝不叠加，失败/复用/保留/未知去向核对，完整总成及拆下部件互斥。回收运输随同模式。历史源寿命终结在内容份额前入B，q=所分千克/D一次。 | cp_retirement; cp_assets; cp_function | 每参考流具体废物千克 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | 证据 |
| --- | --- | --- | --- |
| `quality_function` | 信号功能、质量及路线 | 保留完整广播/电视选择/排期/播送及组合制作范围，核验真实实播身份及技术端点/质量/覆盖，实测/预测及空间时间不确定性分开。数字地面统计限度仅用于该路线，其他路线须真实合同/测量。不推断每地点接收或人观看，不作通用射频阈值。 | 实际合同/实播/信号测量及覆盖模型文档 |
| `quality_temporal` | 期间、群组及真实支持闭合 | 信号期间P匹配全部所分日历资源及历史内容贡献，完整事件C含全部纳入终局加实际必需支持。截止/预测/开放仍部分，供应商LCI不是履约证明。同W均值具仅W的D及跨期/历史/后续支持桥。 | 有日期义务/结果台账及全部成员履约核对 |
| `quality_accounts` | 守恒池、生命周期及释放 | 全部完整日历/内容池在一次D前核对，真实历史源窗口先于复用，原生供应商及卫星空间/发射/地面缺口明确。存量/日历寿命/质量/寿命终结模式及水组分/溶液、整体制冷剂预充/带出/回收平衡可追溯，含实际意外/未获准排放，缺量/介质仍缺口。 | 经校准实体/资源/存量/去向及供应商阶段记录 |
| `quality_identity` | 身份及证据限度 | 官方直读响应哈希/属性/组/原生单位仅支持兼容身份，计数/能量不建立广播产品身份或质量。本地复用收据不是新在线认证或科学审批。EBU仅制作、ITU信息生命周期及数字地面路线覆盖为限定语境，自拟公式须真实前景数据，不默认能耗/寿命/质量。 | 官方直读响应及真实前景证据 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_function` | 参考画像及合格产出 | 要求固定1Item(s)，所选信号小时或节目事件约定具实际选择/排期/播送及匹配质量/权益/端点/路线/组合范围。合格实际秒唯一并集/3600与完整履约事件为不同D。不以仅排期产出、发射机数、覆盖人口、订户、射频功率或观看作分母，不无条件路线/画像等效。 | `unsd-cpc3-2025`; `itu-dtt-handbook-2021` |
| `validate_temporal` | 全部日历/历史/群组资源 | 匹配实际P或完整全部成员事件/支持生命周期分子及其D，部分同W均值明确且有历史/跨期/未来必需支持桥。开放/截止/预测不因披露完成，供应商LCI非实际履约。历史B用原窗口/资本先于有限守恒内容复用，当期运行另列。全部基线池在D前，不虚构未来产出。 | `itu-l1410-2024` |
| `validate_finite` | 全部原值、份额及除数 | 原量有限非负，分数有限[0,1]且完整分配/去向总量守恒。各D_h/D_event、用到的实际窗口/日历时长、寿命L、密度、千克每件/米桥及分配总量有限严格正。缺失/非有限/零/负或无支撑单位/功能/时间/质量关系须失败或明确待审，不默认通过。D零留清单不作强度。 | `itu-l1410-2024` |
| `validate_physical` | 原生供应商、存量及化学平衡 | 核验原生范围及完整供应商阶段替代一次，卫星制造/发射/空间终末去向/地面/能量或诚实缺口，不由MHz小时推完整生命周期。日历存量交集及实际寿命、质量桥、初始运输与实际维修、同资产模型与实际寿命终结绝不相加。水组分平衡区分完整废物溶液、蒸气、液态飘水及具体直接介质。整体R134a设备/储存预充若内含LCI仅入库存，内含带出不另作单独回收产品/废物，内部转移相抵。不论合规纳入全部实际释放，缺量/介质及负/未闭合平衡仍未解决。 | `itu-l1410-2024`; `epa-refrigerant-2020` |
| verify_fuel_draw | natural_gas; production_diesel | 本 PCR 自定校验规则。分别按统一质量口径核对天然气和柴油的库存变动、供应、燃烧进料及燃前损失。不得跨燃料抵销差额，未解释的差额保留为未解决。 |  |
| verify_fossil_origin | combustion_co2 | 按本 PCR 的 calc_utilities 校验。不得将未分源的混合 CO2 全部计为化石排放，缺少来源依据时化石排放量保留为未解决。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一种声明同质信号小时或节目事件画像的归因型广播信号业务 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 匹配广播/电视选择/排期/播送功能、组合制作/来源范围、实际路线/交接/覆盖/质量及期间/群组/支持/资源边界 |
| excluded_use | 替代观众观看/订户权益/原作/编排/在线流媒体，无条件频道/事件/路线等效，通用射频/能耗/寿命/质量因子或预测支持作履约事实 |
| required_metadata | 全部参考限定、实际实播/质量/覆盖/不确定性/支持记录及P/W/C/D、真实历史内容/复用/日历池、实际原生供应商及路线特定空间/地面阶段、实体存量/寿命/质量/去向 |
| required_quality_disclosure | 实测/预测信号证据、部分/未闭合支持、失败/重试/中断及基线分配、历史内容及卫星/其他供应商缺口、未解决UUID及实体平衡，模型寿命终结与履约分开 |
| update_trigger | 功能/画像/频道/节目/权益/组合范围、路线/交接/覆盖/质量、日历/群组/支持、来源/复用/供应商阶段/原生单位、实体寿命/质量/去向或化学/水平衡变化 |

## 11. 数据源

| 来源标识 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes,30June2025,PDF444–445,8461–8463. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整选择/排期/播送及组合制作类别，模拟/数字有线/卫星/无线地面父类语境及相邻原作/编排/家庭包/流媒体功能，无数量因子 |
| itu-dtt-handbook-2021 | official_guidance | ITU Handbook on digital terrestrial television broadcasting networks and systems implementation,2021,§1.5/Fig1.1 PDF19–20;§4.5 opening PDF45;§4.5.7 PDF51–52. https://www.itu.int/dms_pub/itu-r/opb/hdb/R-HDB-63-2021-PDF-E.pdf | 仅条件数字地面编码/复用/传送/实体/接收链及统计覆盖/不确定性，不作模拟/有线/卫星符合、通用射频/载噪比/地点阈值、能耗因子或人观看证明，信号小时/事件及核算公式自拟 |
| ebu-tech3367-2014 | official_guidance | EBU Tech3367 Sustainable Production–Overview,November2014,Scope/glossary and§§1–3.1,PDF5–8. https://tech.ebu.ch/docs/tech/tech3367.pdf | 仅条件广播/电视节目制作活动/资源/计量，明确排除播送/分发，旧排放/节能/寿命/车辆/照明/纸案例不作通用因子 |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),§§7.2.2.4,7.2.3.5,7.3.2.3,7.3.3.1,7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 限定信息设备/网络/业务生命周期、日历及共享资源分配语境，无通用广播/卫星因子或实际履约证明，历史内容/完整日历/群组/原生实体公式自拟 |
| epa-refrigerant-2020 | official_guidance | U.S.EPA Direct Fugitive Emissions from Refrigeration,Air Conditioning,Fire Suppression,and Industrial Gases,December2020,§§2.3,3.3. https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | 仅化学库存/收入/转出语境，整体内含预充/带出/回收及水组分公式自拟，不采用默认泄漏/全球变暖潜势 |
