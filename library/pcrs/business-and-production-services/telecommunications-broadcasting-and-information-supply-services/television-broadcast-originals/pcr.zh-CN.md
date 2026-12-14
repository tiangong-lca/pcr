---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.television-broadcast-originals
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 电视广播原作

## 1. 范围与适用性

本PCR覆盖可受知识产权保护、实际为无线传输制作的原创电视内容，适用于不同题材、演播室及外景、独立/内部/委托制作、预录、直播/实时及混合路线。已登记版权、商业发行或特定固定文件、编码或母版介质均非前提，实际直播原创纳入，以真实编辑/导播/输出举证，不虚构录制要求。

声明产出为原节目或明确原创增量，截止实际编辑/技术完成及约定必需交付/支持边界。每日频道组合、选择/排期/播送、家庭分发及在线内容供应是不同实际功能。透明分段组合合同及未解决重叠，不对同一功能重复报告为多个完整产出。不从制作完成推断观众接收/实际观看。

全部公式为使用实际前景证据的自拟归因方法，EBU仅制作指导支持过程/资源语境，不将其旧碳总量/节能/寿命案例作通用因子。不默认节目能耗、拍摄比、设备/布景寿命或未来重播/观众数。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.television-broadcast-originals |
| classification_refs | CPC3.0 84612; unsd-cpc3-2025 |
| covered_products | 为无线传输制作可保护原创电视内容、全部实际题材及演播室/外景/直播/预录路线，指定原创版本有明确基础关系 |
| excluded_products | 每日电视频道组合84622、排期/选择/组合播送84631、家庭节目分发及在线视频功能8433作为独立供应产出，采购上游投入不从原作生命周期排除 |
| representative_product | 一项已完成指定同质原节目/集或明确创作增量，不假定一次播出/观看/分钟 |
| production_route | 研究/写作/权益→准备/布景/团队→演播室/外景/直播制作→剪辑/图形/声音/质检→实际必需原作交付/保留/支持→匹配实体去向 |
| market_state | 实际作品/集/部分/题材/版本、可保护范围、语言/无障碍、编辑/技术质量、直播/预录时长、委托/权益/验收及支持约定 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一种所选profile_original或profile_increment，明确整作品或仅增量范围 |
| How much | 1 Item(s)指定已完成原作/版本，可选节目分钟强度另行转换且保留完整元数据 |
| How well | 定义编辑范围/题材、基础/版本/权益、语言/无障碍、图像/声音/创作质量、实际直播/预录时间线、技术端点/验收及必需修正/保留/支持 |
| How long or cycle | 实际制作生命周期及最终编辑播放时长，实际必需支持/保留期限及完整群组全部成员闭合，标注部分W吞吐另列 |
| reference_flow_link | tv_original |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 电视广播原作，声明节目画像 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 画像及完整/增量范围，可保护原创及拟无线功能，题材/作品/集/部分/基础/版本，实际编辑范围/语言/无障碍/图像/声音质量及权益，直播/预录实际时间线/无重叠秒，真实完成/验收/技术端点及必需修正/保留/支持，完整群组或部分W及D，历史来源/作品/复用份额及全部闲置/持有池，原生供应商/转播车/设施/客户端覆盖，日历寿命/原生质量/寿命终结及水/化学平衡，可选分钟或下游播送/观看边界，全部缺口 |

研究元数据须声明全部限定，Item(s)仅为量纲，不是已核验电视原作产品UUID或原作、版本、播出及观众等效。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `profile_original` | 电视原作 | 物品数量 | Item(s) | 一项指定原创电视节目/集或编辑上完整原创部分，可受知识产权保护且实际为无线传输制作。D在声明制作/技术验收门槛计唯一已完成原作，不是文件、副本、播出、观众或创作工时。覆盖新闻/时事、纪实/纪录片、戏剧、喜剧、体育/活动、娱乐、教育/少儿、动画及其他实际节目题材，含演播室、外景、直播/实时及预录路线。可保护不要求已登记、商业出版或固定文件格式。直播可由真实制作/导播提示/时间线/输出记录举证，不强加预录母版。声明标题/作品/集/版本、编辑范围、语言/无障碍、实际时长/质量/权益、完成及全部必需技术交付/修正/保留/支持义务。 |
| `profile_increment` | 电视原作 | 物品数量 | Item(s) | 一项指定实际完成原创增量版本，具有不同编辑/创作范围、实际改变素材及验收/支持门槛。D计唯一合格增量版本，不是每次编码/复制/纠错或重播。含有据原始基础B_w分配加实际增量B_v的完整版本结果，与明确关联基础的仅增量结果分开。仅增量结果不能代表完整新节目。未变技术转码/配音/无障碍工作有实际资源/质量，但不自动为独立可保护新原作。不同画像/基础及增量不可无条件聚合，记录全部版本关系，不重复原创产出。 |
| `measurement_minutes` | 可选原作强度 | 物品数量 | Item(s) | 节目分钟仅为同质原作范围/画像、题材/编辑及技术/无障碍质量、门槛及完整资源边界下可选转换：D_min=合格唯一无重叠编辑节目时长秒数之和/60。保留全部整节目元数据及原作计数。实际最终节目时长排除重播、重叠同时馈送、定义作品外广告间隔及重复语言/编码副本，除非真实不同编辑作品且资源另分配。不用拍摄/剪辑/人员工时、源素材、项目经过时间或观众观看分钟代替。同一匹配分子按D_min归一一次，不将已每原作值再除群组总量。不提供通用每分钟环境系数或节目题材/长度等效。 |
| `event_temporal_modes` | 制作群组及期间均值 | 物品数量 | Item(s) | 选择完整纳入制作/版本群组C，含实际成功、失败、取消及重启项目，各成员真实终局及必需完成/交付/修正/保留/支持实际履约，用其全部匹配生命周期资源及自身D。开放/删失项目、到期日/截点或披露不能成完整群组，未来预测支持/资源LCI不是履约事实。或报告明确部分同W吞吐均值：W内观察全部可归属制作/持有/支持资源除W内完成原作，保留期初/期末在制、历史原创/借入资源贡献及后续支持桥。不得声称已完成原作全生命周期足迹或用仅W分子除多期D。可选后续播出/观看是不同功能，其预测不作必需支持证明。 |
| `measurement_identity` | 功能、质量及单位 | 物品数量 | Item(s) | 原作、增量、采购源秒、渲染帧、技术副本、授权、每日频道组合、播出及观看事件/分钟为不同对象。仅同一声明原作画像、可比编辑范围/题材/质量/门槛及生命周期/时间约定可聚合，透明列时长及作品分布，否则分层。技术验收/可播放性验证不是实际传输或人观看。可选完整广播/观看扩展须自身实际功能及资源和独立结果/D，绝不合并原作产出。计数UUID仅建立Item(s)，不是电视原作身份。 |
| `measurement_units` | 实体及供应商数量 | 物理量 | GB; kWh | 1GB=10^9字节，GiB=2^30字节，1字节=8位。保留原接口/协议层/上下行/压缩/重试及各副本工作，不是唯一原作计数。原生帧/秒/分钟/客房夜/餐份/平方米小时/虚拟处理器小时/GB月及预留小时保留真实合同范围及日历，不静默改成支出、额度或其他单位。交流终端须实际电压/地域/组合，原生能量MJ1、kWh3.6换算一次。全部实际密度、寿命及原生质量/时间/单位桥须有据，不作通用每节目分钟/GB千瓦时或固定设备质量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际可保护原创电视作品/基础/版本、演播室/外景/直播/预录路线、声明制作/验收/必需支持门槛 |
| starting_condition_role | 关联实际历史投入及完整制作生命周期的前景原创内容创作，不是下游观众交付 |
| product_classification_scope | CPC3.0 84612 |
| recursive_input_rule | 采购同类原作按实际作品/权益/阶段覆盖及源生命周期仅入一次，源投入不重复为已完成最终原作产出 |
| upstream_dataset_requirement | 实际写作/来源/音乐/素材及制作、布景/服装/设备/场所生命周期、团队物流/住宿/餐饮、后期/软件/云/存储/链路、公用工程及匹配去向 |
| disclosure | 原作及频道/广播/在线功能，完整/增量/画像/质量/时长/门槛，实际闭合/时间模式、历史作品/复用及完整闲置池、供应商/原生阶段及实体缺口，可选下游使用 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_original` | 完整电视原作类别 | 按实际题材及直播/预录路线适用为无线传输制作的完整可保护原创电视内容类别。按实际供应功能及合同区分每日频道编排84622、选择/排期/组合播送84631、家庭分发及在线流/下载视频8433。文件格式、编码、登记或商业出版不是类别边界。制作/广播组合合同将真实原作及下游功能分段并分配一次，不对同一功能作两个完整产出。 | `unsd-cpc3-2025` |
| `boundary_creation` | 开发至已验收原作 | 纳入实际研究/开发、写作、权益/来源采购、前期/选角/计划、演播室/外景/布景/服装/道具、演职人员出行/住宿/餐饮、排练/失败拍次/重拍、直播制作/混合及需时采集、剪辑/图形/视觉效果/动画/声音/调色/无障碍/质检及实际技术交付。条件路线示例不限制完整类别，实际遗漏资源须具体补充。EBU仅提供制作活动/计量语境且明确排除分发，其旧案例百分比/排放总量/设备寿命不作默认。 | `ebu-tech3367-2014` |
| `boundary_history` | 原创基础、来源及复用 | 各历史自有原创B_w及实际创作增量B_v在真实制作窗口按原能量、有日期设备/存量日历资本及模型寿命终结/运输建立，再作内容复用分配。采购脚本/音乐/素材有兼容来源创作/权益生命周期，不因旧/免费/许可为零。基础/作品/版本/供应商/自有覆盖追溯一次，实体设备份额及作品/内容复用份额为不同因子各一次。新原作制作数据含所分配完整创作负担，不除虚构未来重播/观众或无限内容寿命。重播不重创同一原作，实际跨作品/版本或播次下游复用须另有完整有据受益者/阶段分配并明确关联原作，不按每重播再作完整原作产出。 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `boundary_support` | 持有、技术端点及必需义务 | 纳入实际源/母版/元数据/权益仓库、转码/副本/缓存填充/校验/重试及失败传输、预留闲置、必需修正、约定保留及通过所声明原作门槛的实际交付/支持。技术回执或文件/传输字节不是完整编辑原作或人观看。完整供应商资源LCI可替代已履约义务兼容资源，不证明履约或将预测未来支持变已闭合事实。合理实体设备寿命/模型寿命终结为不同清单约定。自主后续排期/播送/分发/观看为另行声明下游功能/扩展，不属基础原作，不将真实必需技术交付藏为可选。 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `boundary_pools` | 完整日历资源 | 保留开发等待、未用/失败/排练拍次、持有布景/服装/母版、制作前/制作间存储、站点/转播车/信息设备预留及闲置/待机容量。各互斥日历池用完整物理/预留/时间/容量键分配至全部纳入制作/版本群组、其他功能及明确未完成/未解决/剩余桶。即使拍摄/传输变量为零，归属基线在D前进入所选分子一次。不用仅成功分钟分配消除停工日或持有，实质未知/剩余阻断完整声明，不虚构未来原作。 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `boundary_supply` | 完整供应商及互斥实体阶段 | 兼容完整演播室/外景/转播车/布景/服装/出行/住宿/餐饮/后期/云/存储/链路生命周期仅替代一次内含资本、能量、材料、人员物流及寿命终结，保留原生单位/范围及独立实际履约。否则记录有凭据互斥阶段，含自有信息软件创作/维护及实体资产。不重复完整转播车及全部内含设备或完整运输及自有燃料。每项实际遗漏材料/化学品/燃料/道具/设备/废物/排放及受纳介质须具体原子卡。实际释放含意外/未获准均入清单，不论合规，未知量/介质仍缺口，不作零/淡水。不自动计避免出行/媒体/回收收益或通用制作因子。 | `ebu-tech3367-2014`; `itu-l1410-2024` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `development` | 节目开发、研究及原创作品 | required | 全部实际开展原创/采购及增量工作 | 前景或兼容完整供应商生命周期 | 每参考流 |
| `production` | 演播室、外景、直播及预录制作 | required | 实际题材及采集/实时制作路线 | 前景或兼容完整供应商生命周期 | 每参考流 |
| `postproduction` | 剪辑、声音、视觉效果及原作验收 | required | 实际后期/实时完成及技术端点 | 前景或兼容完整供应商生命周期 | 每参考流 |
| `holding` | 原作母版、必需保留及技术交付 | required | 所选原作实际记录/持有/转移/支持义务，需时含直播记录 | 前景或兼容完整供应商生命周期 | 每参考流 |
| `facilities` | 制作场所、公用工程、冷却及维护 | conditional | 完整演播室/外景/供应商供应外实际可归属设施及自有公用工程 | 前景或兼容完整供应商生命周期 | 每参考流 |
| `retirement` | 匹配设备、布景材料及介质去向 | required | 实际清单生命周期阶段及处理/复用去向 | 前景或兼容完整供应商生命周期 | 每参考流 |

### 过程：节目开发、研究及原创作品 (`development`)

#### 输入

##### 产品流

###### 电视节目开发电力 (`development_electricity`)

真实开发、制作、后期或持有/支持窗口实际交流终端用电，含可归属闲置、照明、制冷及供电损耗一次；calc_energy。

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

###### 电视制作文件用未涂布纸 (`script_paper`)

实际脚本/通告/研究纸质量，不作通用每分钟纸量。 实际实体净数量及一次复用/制作份额；calc_materials。

- 选定流：电视制作文件用未涂布纸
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

### 过程：演播室、外景、直播及预录制作 (`production`)

#### 输入

##### 产品流

###### 电视演播室及外景制作电力 (`production_electricity`)

真实开发、制作、后期或持有/支持窗口实际交流终端用电，含可归属闲置、照明、制冷及供电损耗一次；calc_energy。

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

###### 电视制作摄像机机身 (`production_camera`)

多机位/演播室/外景/直播实际独立机身，内含手机/总成部件不重复。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：电视制作摄像机机身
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

###### 电视制作视频切换台 (`video_switcher`)

实际直播/演播室混合设备及可归属闲置预留。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：电视制作视频切换台
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 电视制作LED灯具 (`led_light`)

仅实际LED路线，不以假定节能替换其他照明。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：电视制作LED灯具
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 电视制作金属卤化物灯具 (`hmi_light`)

条件性实际独立金属卤化物照明，不用EBU案例通用因子。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：电视制作金属卤化物灯具
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 电视制作传声器 (`microphone`)

实际声音采集传声器，不重复完整内含总成。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：电视制作传声器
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

###### 电视制作锂离子蓄电池 (`production_battery`)

已含摄像机/车辆供应外实际指定体系净存量。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：电视制作锂离子蓄电池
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

###### 电视制作餐饮餐份服务 (`catering_meal`)

实际指定餐食/服务及原生供应/订购餐份范围，含实际未用/厨余覆盖，不作通用每节目分钟餐饮；calc_suppliers。

- 选定流：电视制作餐饮餐份服务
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

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：剪辑、声音、视觉效果及原作验收 (`postproduction`)

#### 输入

##### 产品流

###### 电视后期制作电力 (`post_electricity`)

真实开发、制作、后期或持有/支持窗口实际交流终端用电，含可归属闲置、照明、制冷及供电损耗一次；calc_energy。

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

###### 电视广播原作，声明节目画像 (`tv_original`)

恰为一项声明完整同质原节目或指定原创增量版本，具有实际制作/验收/必需支持，不是一次播出、观看事件、授权或频道日。

- 选定流：电视广播原作，声明节目画像
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 采集协议：`cp_function`
- 来源：`unsd-cpc3-2025`; `ebu-tech3367-2014`

##### 废物流

##### 基本流

### 过程：原作母版、必需保留及技术交付 (`holding`)

#### 输入

##### 产品流

###### 电视原作仓库及交付电力 (`holding_electricity`)

真实开发、制作、后期或持有/支持窗口实际交流终端用电，含可归属闲置、照明、制冷及供电损耗一次；calc_energy。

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

###### 电视原作仓库服务器 (`repository_server`)

实际母版/元数据/权益/修正仓库，不按每副本一服务器或忽略闲置。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：电视原作仓库服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 电视原作固态存储盘 (`storage_drive`)

仅完整服务器/存储供应商总成外实际独立盘。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：电视原作固态存储盘
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 电视原作LTO磁带盒 (`archive_tape`)

实际实体母版/备份磁带盒及复用/寿命，不对全部原作强制文件格式或磁带路线。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：电视原作LTO磁带盒
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 电视原作交付路由器 (`repository_router`)

完整网络/连接业务覆盖外实际独立实体路由设备，具有实测件数及指定配置；不按逻辑路线数或字节计设备。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：电视原作交付路由器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 电视原作制作用铜以太网电缆 (`repository_cable`)

实际实体敷设电缆米，不是虚拟链路或交付字节数。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：电视原作制作用铜以太网电缆
- 流属性/单位：实体电缆长度 / m
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 电视原作托管存储业务 (`hosted_storage`)

实际预留/使用逻辑容量及真实合同月/日历、副本/耐久性及覆盖生命周期，含闲置基线，不重复实体盘；calc_suppliers。

- 选定流：电视原作托管存储业务
- 流属性/单位：存储容量时长 / GB month
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_suppliers`
- 来源：`ebu-tech3367-2014`

###### 电视原作技术传输数据业务 (`delivery_transit`)

实际原生上下行/协议层供应商数据及全部失败/重试/验证副本，不是唯一成功原作计数，完整预留基线另保留；calc_suppliers。

- 选定流：电视原作技术传输数据业务
- 流属性/单位：数据量 / GB
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_suppliers`
- 来源：`ebu-tech3367-2014`

###### 电视原作交付链路预留业务 (`delivery_reservation`)

实际端点/带宽/质量/可用及预留小时，保留零使用基线，与流量卡采用互斥完整链路生命周期或固定/变量拆分；calc_suppliers。

- 选定流：电视原作交付链路预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_suppliers`
- 来源：`ebu-tech3367-2014`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：制作场所、公用工程、冷却及维护 (`facilities`)

#### 输入

##### 产品流

###### 电视制作设施结构钢 (`site_steel`)

实际设施结构净存量，完整建筑/演播室供应与组件映射一次。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：电视制作设施结构钢
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 电视制作基础混凝土 (`site_concrete`)

实际可归属基础存量及覆盖施工阶段。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：电视制作基础混凝土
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

###### 电视制作用冷水机 (`production_chiller`)

完整场所/供应商生命周期外实际独立冷水机及充注覆盖。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：电视制作用冷水机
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

###### 电视制作用区域热水供热 (`purchased_heat`)

实际采购热量/接口/温度及供应商生命周期，不另重复自有锅炉燃料；calc_utilities。

- 选定流：电视制作用区域热水供热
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

###### 电视制作用天然气燃料 (`natural_gas`)

实际有据天然气质量，原体积时按实际温度/压力/组成密度转换一次；calc_utilities。

- 选定流：电视制作用天然气燃料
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

###### 电视制作发电机及自有车辆用柴油 (`production_diesel`)

一种实际柴油交换及互斥发电机/自有车辆燃料平衡，完整运输或发电电力供应投入仅替代一次内含燃料；calc_utilities。

- 选定流：电视制作发电机及自有车辆用柴油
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

###### 电视制作非冷却用自来水 (`sanitary_water`)

实际卫生/清洁/保护用水，排除冷却及供应商已含投入，总表/分计量核对；calc_water。

- 选定流：电视制作非冷却用自来水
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

###### 电视制作冷却用自来水 (`cooling_water`)

实际外部补充溶液及有据水分数；calc_cooling。

- 选定流：电视制作冷却用自来水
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

###### 送外部处理的电视制作生活废水 (`sanitary_wastewater`)

实际有表征完整废水溶液作外送废物输出/转移，不是直接环境排放或假定全部入口水；calc_water。

- 选定流：送外部处理的电视制作生活废水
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

###### 送外部处理的电视制作冷却排污水 (`cooling_blowdown`)

仅实际完整排污溶液外送处理，直接受纳水排放用独立基本流卡；calc_cooling。

- 选定流：送外部处理的电视制作冷却排污水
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

###### 电视制作非冷却用水向空气排放的水蒸气 (`noncooling_vapour`)

仅实际有据非冷却向空气蒸发，材料内含水在cp_water/calc_water中单列存量/转移，除非实际蒸发，不归入水蒸气；calc_water。

- 选定流：电视制作非冷却用水向空气排放的水蒸气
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

###### 电视制作冷却向空气排放的水蒸气 (`water_vapour`)

仅实际有据向空气蒸发水，不混液态飘水/内含水转移；calc_cooling。

- 选定流：电视制作冷却向空气排放的水蒸气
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

### 过程：匹配设备、布景材料及介质去向 (`retirement`)

#### 输入

##### 产品流

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 送处理的退役电视脚本创作工作站 (`retired_writer_workstation`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役电视脚本创作工作站
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_writer_workstation)
  - 上限：max(H_retired_writer_workstation)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_writer_workstation
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视节目研究便携式电脑 (`retired_research_laptop`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役电视节目研究便携式电脑
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_research_laptop)
  - 上限：max(H_retired_research_laptop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_research_laptop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视制作摄像机机身 (`retired_production_camera`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役电视制作摄像机机身
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_production_camera)
  - 上限：max(H_retired_production_camera)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_production_camera
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视摄像机可更换镜头 (`retired_camera_lens`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役电视摄像机可更换镜头
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_camera_lens)
  - 上限：max(H_retired_camera_lens)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_camera_lens
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视摄像机三脚架 (`retired_camera_tripod`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役电视摄像机三脚架
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_camera_tripod)
  - 上限：max(H_retired_camera_tripod)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_camera_tripod
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视制作视频切换台 (`retired_video_switcher`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役电视制作视频切换台
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_video_switcher)
  - 上限：max(H_retired_video_switcher)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_video_switcher
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视制作LED灯具 (`retired_led_light`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役电视制作LED灯具
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_led_light)
  - 上限：max(H_retired_led_light)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_led_light
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视制作金属卤化物灯具 (`retired_hmi_light`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役电视制作金属卤化物灯具
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_hmi_light)
  - 上限：max(H_retired_hmi_light)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_hmi_light
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视制作传声器 (`retired_microphone`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役电视制作传声器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_microphone)
  - 上限：max(H_retired_microphone)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_microphone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视外景录音机 (`retired_sound_recorder`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役电视外景录音机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_sound_recorder)
  - 上限：max(H_retired_sound_recorder)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_sound_recorder
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视无线传声器接收器 (`retired_wireless_receiver`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役电视无线传声器接收器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_wireless_receiver)
  - 上限：max(H_retired_wireless_receiver)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_wireless_receiver
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视转播制作车辆 (`retired_ob_vehicle`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役电视转播制作车辆
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_ob_vehicle)
  - 上限：max(H_retired_ob_vehicle)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_ob_vehicle
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视制作锂离子蓄电池 (`retired_production_battery`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役电视制作锂离子蓄电池
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_production_battery)
  - 上限：max(H_retired_production_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_production_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视剪辑工作站 (`retired_edit_workstation`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役电视剪辑工作站
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_edit_workstation)
  - 上限：max(H_retired_edit_workstation)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_edit_workstation
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视调色监视器 (`retired_grading_monitor`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役电视调色监视器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_grading_monitor)
  - 上限：max(H_retired_grading_monitor)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_grading_monitor
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视声音监听扬声器 (`retired_audio_monitor`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役电视声音监听扬声器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_audio_monitor)
  - 上限：max(H_retired_audio_monitor)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_audio_monitor
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视渲染服务器 (`retired_render_server`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役电视渲染服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_render_server)
  - 上限：max(H_retired_render_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_render_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视原作仓库服务器 (`retired_repository_server`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役电视原作仓库服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_repository_server)
  - 上限：max(H_retired_repository_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_repository_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视原作固态存储盘 (`retired_storage_drive`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役电视原作固态存储盘
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_storage_drive)
  - 上限：max(H_retired_storage_drive)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_storage_drive
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视原作LTO磁带盒 (`retired_archive_tape`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役电视原作LTO磁带盒
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_archive_tape)
  - 上限：max(H_retired_archive_tape)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_archive_tape
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视原作交付路由器 (`retired_repository_router`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役电视原作交付路由器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_repository_router)
  - 上限：max(H_retired_repository_router)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_repository_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视原作制作用铜以太网电缆 (`retired_repository_cable`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役电视原作制作用铜以太网电缆
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_repository_cable)
  - 上限：max(H_retired_repository_cable)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_repository_cable
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视制作设施结构钢 (`retired_site_steel`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役电视制作设施结构钢
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_site_steel)
  - 上限：max(H_retired_site_steel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_site_steel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视制作基础混凝土 (`retired_site_concrete`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役电视制作基础混凝土
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_site_concrete)
  - 上限：max(H_retired_site_concrete)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_site_concrete
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役制作场所固定式铅酸备用蓄电池 (`retired_backup_battery`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役制作场所固定式铅酸备用蓄电池
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_backup_battery)
  - 上限：max(H_retired_backup_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_backup_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的退役电视制作用冷水机 (`retired_production_chiller`)

实际指定实体资产/总成外送处理，材料/体系兼容且质量实测；同一资产/阶段模型日历等效寿命终结及实测期事件处置为互斥一致模式，复用/保留/未知去向不假定废物；calc_retirement。

- 选定流：送处理的退役电视制作用冷水机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retirement`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_production_chiller)
  - 上限：max(H_retired_production_chiller)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_production_chiller
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废未涂布制作文件纸 (`waste_paper`)

实际化学/实体指定废物，由材料平衡及实测外送质量，保留/复用存量不自动作废物，完整供应商废物阶段不重复；calc_materials。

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

###### 废电视布景胶合板 (`waste_plywood`)

实际化学/实体指定废物，由材料平衡及实测外送质量，保留/复用存量不自动作废物，完整供应商废物阶段不重复；calc_materials。

- 选定流：废电视布景胶合板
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

###### 废电视布景型钢 (`waste_set_steel`)

实际化学/实体指定废物，由材料平衡及实测外送质量，保留/复用存量不自动作废物，完整供应商废物阶段不重复；calc_materials。

- 选定流：废电视布景型钢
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

###### 废电视服装棉织物 (`waste_cotton`)

实际化学/实体指定废物，由材料平衡及实测外送质量，保留/复用存量不自动作废物，完整供应商废物阶段不重复；calc_materials。

- 选定流：废电视服装棉织物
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

实际化学/实体指定废物，由材料平衡及实测外送质量，保留/复用存量不自动作废物，完整供应商废物阶段不重复；calc_materials。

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

##### 基本流

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocation_work` | 原创、版本及不同产品 | 先用项目/阶段直接记录。不同实际原作、增量、采购来源及组合广播/在线功能有明确完整受益者及覆盖矩阵。B_w/B_v真实历史资源清单先于作品复用份额，资源/资产及内容份额为不同对象各一次。不按虚构未来播次或仅成功文件分配原创创作，也不每次播出重创完整原创。完整原作与仅增量及可选分钟转换不视为相同产品。 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `allocation_pools` | 演播室、布景、团队、信息设备及持有基线 | 先直接计量，再按物理/预留/容量/时间分配。各完整互斥日历池覆盖全部纳入群组/其他功能/未完成/剩余桶，权重及归属核对为一个完整总量。闲置/待机/预留/持有布景/母版及源作品就绪在D前分配一次，含零拍摄/GB。失败拍次/取消项目消耗资源且留在匹配群组/期间，D零无产出保留清单，不作零影响。实质未解释池阻断完整声明。 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `allocation_lifecycle` | 供应包、耐用复用及寿命终结 | 逐实际阶段/原生功能选择兼容完整供应商生命周期或互斥前景资源，仅排除一次共享组件。布景/服装/设备/转播车资本复用随有据存量寿命/业务及全部真实受益者，不假定免费复用或每次使用新资本。同一资产/阶段模型寿命终结与实测期处置为互斥一致清单，不叠加，实际复用/保留/未知/废物去向分开，不自动计避免生产/回收收益。必需实际制作/支持履约独立于资源模型。 | `ebu-tech3367-2014`; `itu-l1410-2024` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_function` | development; production; postproduction; holding | 原作完成及实际端点 | 编辑/制作/版本/验收及支持台账 | 作品/集/部分/题材/画像，可保护范围及拟无线传输路线，实际直播/预录时间线及编辑秒数，技术/创作质量/语言/无障碍/权益，基础/版本关系，群组纳入/全部结果/真实终局，技术转移/验收及必需修正/保留/支持，W/跨期/D | 按制作/合同/质检/直播导播记录核对唯一实际完成编辑原作，不是文件/重播/观众。完整群组须各成员终局及必需实际履约，开放/删失/截止仅部分/情景。同W吞吐桥保留历史作品及未完成/支持义务，可选分钟用实际无重叠最终节目秒，不用制作工时。 | Item(s); s; actual calendar time | 逐真实制作/版本/验收/支持事件及期间核对 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部实际所选原作/版本及自有/供应商制作/设施/技术端点，不推断观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_content` | development; production; postproduction; holding | 原创作品、采购来源及增量 | 来源/权益/物料表及历史制作记录 | B_w/B_v/脚本/素材/音乐标识、源秒/权益/原生单位，历史原能量/资产日期/存量/寿命/运输/材料及完整供应商覆盖，实际受益作品/版本/复用份额，实际已履约采购/支持 | 复用前建立原创完整历史制作清单，不将资产裁当前验收W或因旧/免费/许可来源推零。完整作品及实体资源/阶段份额和供应商分开追踪。原创制作不按重播乘算，完整下游复用池及未归属桶明确，不以预测未来播次消除原创。 | Item(s); source s; native source units | 逐原创/来源/版本及历史窗口核对 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部实际所选原作/版本及自有/供应商制作/设施/技术端点，不推断观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_assets` | development; production; postproduction; holding; facilities | 实体存量及日历资本 | 资产/群组及部署/物料表/寿命记录 | 资产/型号/总成/体系，实际件数/净千克/实体电缆米，存量/日期变化及源制作或观测窗口交集，日历寿命，内含供应商/转播车/摄像机部件，各资源/功能份额 | 用相关真实源或业务窗口内存量片及在役日历时长，含闲置/关机/休眠，不是开机小时或历史总年龄。具证实体寿命、总成范围及历史复用，不用财务折旧。完整包及同一内含部件互斥，缺寿命/存量/历史仍缺口。 | Item(s); kg; m; calendar time | 逐存量/部署变化及源/观测期间 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部实际所选原作/版本及自有/供应商制作/设施/技术端点，不推断观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_materials` | development; production; retirement | 纸、布景、服装、涂料及废物 | 采购/存量/复用及实测废物记录 | 具体材料/等级/组成，期初/采购/内含供应/期末/保留/复用/外送废物/产品输出，实测净千克及体积时密度，全部实际项目/材料份额及完整供应范围 | 核对实际材料存量/流，不设每分钟纸/布景/服装质量。耐用/复用布景建立不同件/群组制造清单及有据日历/业务分配，不按每出场新制完整布景或免费复用。保留已发生准备/边角料/失败拍次，存量内含水与蒸发分开，具体去向实测。 | kg; actual native units | 逐接收/使用/复用/处置及期间存量核对 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部实际所选原作/版本及自有/供应商制作/设施/技术端点，不推断观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_energy` | development; production; postproduction; holding; facilities | 实际电力及完整日历池 | 经校准计量/分计量/模式及供应商记录 | 计量边界/窗口/电压/地域/组合，区间/千瓦时或实测瓦乘小时，闲置/待机/照明/制冷/损耗，电网/发电机/供应商覆盖，全部制作/其他/未解决份额 | 核对总/分计量互斥区间及全部制作/持有日历池，复用前历史创作与当期运行分开。铭牌/峰值瓦不是平均耗电。归属闲置/预留基线进入分子，不因零拍摄/流量消除，发电机燃料与发电电力供应互斥。 | kWh; W; h | 连续/分时采集及完整期间核对 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部实际所选原作/版本及自有/供应商制作/设施/技术端点，不推断观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_suppliers` | production; postproduction; holding | 原生供应业务及预留基线 | 合同/原生使用/预留及供应商生命周期记录 | 场地面积/小时，餐份/配方/废物，客房夜/入住人数，视觉效果帧/任务/质量，混音分钟，指定虚拟处理器容量/小时，存储GB/实际月/副本，数据接口/上下行/重试，链路端点/带宽/小时，已履约范围/闲置/固定变量及生命周期覆盖 | 采集原生实际合同数量及已履约功能，预留容量/时长在零使用仍保留。选完整兼容包或有据互斥固定基线/变量组件，不以零GB代表全部网络资源。替代自有卡前匹配原生供应商功能单位及完整能耗/资本/寿命终结/公用工程覆盖一次，不假定等效或支出转换。 | native meal; room-night; frame; min; m2 h; vCPU h; GB month; GB; h | 逐任务/合同/预留/使用及期间核对 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部实际所选原作/版本及自有/供应商制作/设施/技术端点，不推断观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_transport` | production; facilities | 实际团队、制作及资产物流 | 行程/乘员/货物及生命周期阶段记录 | 旅客/车辆模式/等级/路线/公里/乘员/目的，资本初始运输/群组，运行出行/维修日期，实际回收/寿命终结模式，内含车辆/燃料/包装/供应商范围 | 映射实际路线及原生旅客公里/车辆公里，不自动按每原作/分钟一行程。资本初始交付/部署随关联存量/群组/窗口/寿命，年度真实演职人员/外景/维修运行事件直接进入，不二次摊销，回收随所选资产寿命终结模式。完整出行/车辆供应商生命周期排除内含自有燃料/资本一次。 | passenger-km; vehicle-km; kg km if specified | 逐实际行程及阶段/群组核对 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部实际所选原作/版本及自有/供应商制作/设施/技术端点，不推断观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_utilities` | facilities; production | 燃料、供热及燃烧 | 供应商供热、燃料存量及排放记录 | 载能体/场址/接口，期初/采购/期末燃料，自有车辆/发电机/锅炉使用，原体积/温度/压力/组成/密度，热MJ，碳/氧化/保留，实测污染物/介质及全部份额 各燃料批次期初期末、外部收发、燃烧设备进料表、燃前泄漏和报废的实测质量及去向、已记供应负担。  逐批记录燃料碳源、各来源捕集量、同一时段的净烟气 CO2 及其化石来源份额和依据。 | 保留实际燃料/供热及互斥路线，不设每制作分钟柴油或发电机效率。实际体积按有据有限正密度转质量一次。直接排放按测量或物种特定有据碳/氧化平衡，不将全部采购作燃烧，其他污染物须独立实际卡及介质。 | kg; m3; MJ | 逐存量/使用及期间平衡 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部实际所选原作/版本及自有/供应商制作/设施/技术端点，不推断观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_water` | facilities; production | 非冷却水及外送废物转移 | 总/分计量、溶液/组成及存量记录 | 无重叠子系统入口/出口/存量，原立方米/溶液千克、实际温度/密度/水分数，市政/材料内含/复用投入，完整外送废水溶液千克，实际蒸气/材料转移/直接释放/污染物/介质 | 原立方米用有据有限正密度转溶液千克一次，再按有据[0,1]水分数转组分千克。生活废水保留完整溶液千克作外送处理废物输出/转移。材料内含水单列存量/转移，非真实蒸发不归蒸气。核对整体/子系统冷却/供应商覆盖，不论许可纳入全部实际释放，未知量/介质仍缺口不作零/淡水。 | kg; m3 | 逐实际转移及期间平衡 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部实际所选原作/版本及自有/供应商制作/设施/技术端点，不推断观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_cooling` | facilities | 冷却水及R134a整体库存 | 计量/化学充注/回收及设备记录 | 水原立方米/溶液千克/实际温度密度/水分数，外部补水、存量、蒸气/飘水/内含/直接/外送处理，R134a设备加储存期初/期末、散装/内含流入、内含带出、单独可用/废物回收、内部转移及空气损失，供应商/预充覆盖 | 全部水平衡项为组分千克，体积按实际有限正密度及有据[0,1]分数转换一次，外送废物处理转移用完整溶液千克。蒸气/液态飘水/直接受纳介质/污染物分开，实际许可不影响清单。整体制冷剂库存含设备内及储存，设备LCI已含工厂预充仅库存，不作第二次散装采购，内含带出及单独回收产品/废物互斥，内部回收相抵。未知泄漏/去向不得设零通过。 | kg; m3 | 逐充注/存量/回收/释放及期间平衡 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部实际所选原作/版本及自有/供应商制作/设施/技术端点，不推断观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_retirement` | retirement; facilities | 实体去向及原生质量桥 | 有日期存量/物料表及称重处理/复用记录 | 匹配资产/群组/阶段/件数/实体米/净千克，实际千克每件或千克每米及实测皮重/总成范围，日历T/L，去向分数/复用/保留/未知，处理技术/地点，模型或实测期模式及运输覆盖 | 件数乘实测千克每件、实体电缆米乘实测千克每米、原生钢/混凝土/蓄电池千克直接，或净外送称重，互斥。不编造设备质量。模型寿命终结用匹配存量质量乘观测日历T/L及具体外送处理分数，或真实有日期处置事件及一致制造/使用分配，同一资产/阶段绝不两者相加。拆下组件及完整总成互斥，复用及未知不假定废物/收益。 | kg; Item(s); m; calendar time | 逐实际存量/去向事件及期间核对 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部实际所选原作/版本及自有/供应商制作/设施/技术端点，不推断观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 投入 | 产出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_function` | 电视原作；可选分钟 | 选择同质画像/时间模式及匹配资源分子N。D计实际成员终局及必需义务履约的合格唯一已完成原作/版本，完整C保留全部纳入失败/取消/重试工作及其完整生命周期。同W比仅以N_W/D_completed,W作部分吞吐，具有历史/跨期/支持桥。可选D_min=唯一无重叠最终编辑秒之和/60且保留原作元数据，不用人员/拍摄/来源/观看时间。q_original=1Item(s)固定，各原资源归属一次后按所选D恰除一次。D零无完整强度，清单/池保留为无产出/部分，不是零影响。 | cp_function | 固定产出及画像特定分母 | `unsd-cpc3-2025`; `ebu-tech3367-2014` |
| `calc_content` | 采购脚本；档案片段；录音音乐；原创历史 | B_w及各B_v按真实历史制作窗口和实体资本/能量/材料/运输/寿命终结建立后再内容分配。原生采购量q_source乘兼容完整来源生命周期或互斥自有阶段仅入一次，源时长不是产出时长。所选完整原作/版本N_content=各B_k乘有据实际作品/受益者份额a_k之和加实际增量，完整份额加其他/剩余=1，不以预测未来播次除原创数据。资源/资产份额及内容复用份额为不同对象，各一次。仅增量/完整版本范围明确。全部所分基础/增量及匹配持有/支持进入后仅除D一次。 | cp_content; cp_assets; cp_function | 每参考流所分来源/原创贡献 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_assets` | 全部cp_assets行 | 各存量片j位于相关真实源制作窗口或所选完整群组/W期间，Q_equiv=各原生存量n_j乘T_j/L_j乘资源份额之和。T_j为与该窗口交集的在役日历时长，含闲置/关机，L_j同时间单位，不是历史年龄或开机小时。存量变化分片。历史B_w/B_v资产清单先建立再单独内容份额，当期持有资产用自身匹配窗口，不重复完整源及当期。原生件、千克及实体电缆米分开。日历寿命、n/T及实际来源覆盖须有据，必要不同作品份额一次后q=Q_equiv/D。 | cp_assets; cp_content; cp_function | 每参考流原生资本等效量 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_materials` | 具体纸/布景/服装/涂料投入及废物 | 按原生质量/组成核对期初加外部投入=期末加保留/外送复用产品加具体外送废物加实际排放/其他转移，内部复用相抵。一次性材料用实际消耗/已发生制作份额，不是全部采购或仅成功拍次。耐用布景/服装制造资本按有据存量/业务寿命及完整受益者覆盖一次，不作免费复用或每出场新整套，实际运行清洁/维修/改装另列。各材料/废物实际千克乘一次制作/复用份额除D，完整供应商制作/废物阶段替代自有已含投入一次。未知去向/组成仍缺口。 | cp_materials; cp_content; cp_function | 每参考流具体投入/废物千克 | `ebu-tech3367-2014` |
| `calc_energy` | 实际交流电行及全部日历池 | E_window为互斥实测千瓦时之和或实测平均瓦乘实际小时/1000之和，含所分照明/信息设备/制冷/闲置/供电损耗。分开B分配前历史源能量、完整群组资源，或有桥的同W吞吐当期能量，不用仅当期计量除多期D。各完整日历池p，a_p=所选有据权重/全部受益者加其他加未完成/剩余权重之和，全部a之和=1，固定基线在D前入。q=各E_p乘a_p之和/D，不重复源/内容或设施/PUE/发电机/供应商因子，不用铭牌或EBU节能作实测功率。 | cp_energy; cp_content; cp_function | 每参考流千瓦时 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_suppliers` | 原生合同业务行 | 用实际兼容原生q：指定平方米乘预留小时、实际餐份、实际客房夜、验收/失败视觉效果帧工作及混音分钟、指定虚拟处理器容量乘预留小时、GB乘真实供应商月比例、实际协议层GB、链路预留小时/质量。q_attributed=q乘一次匹配份额/D，变量使用为零仍保留实际固定预留。完整链路/包或有据互斥固定容量及变量流量资源组件，不两者完整生命周期。不得仅单位标签转换异质原生功能。完整供应商生命周期仅替代一次已含自有资本/能量/公用工程/运输/寿命终结，实际履约/质量独立具证。 | cp_suppliers; cp_function | 每参考流原生供应商数量 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_transport` | 团队及阶段匹配资产物流 | 实际原生旅客公里=人数乘路线公里及舱等/目的份额之和，车辆公里=真实路线公里乘车辆/目的份额之和，不将完整车辆业务再乘旅客。初始资本部署Q_initial乘关联存量/群组T/L乘一次资源份额，匹配模型回收随该资产寿命终结基准，或实际去向模式下真实有日期回收事件。相关窗口实际制作/团队/外景/维修行程直接入，不再摊销。完整运输生命周期与自有车辆/燃料排除重叠，历史源行程在内容复用前入B。所分互斥阶段之和仅除D一次。 | cp_transport; cp_assets; cp_retirement; cp_function | 每参考流原生出行/物流 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_utilities` | 供热；天然气；柴油；燃烧二氧化碳 | 消耗燃料=期初加实际外部收入减期末减其他有据转移减燃前泄漏和报废量，匹配发电机/车辆/锅炉实际范围，q_fuel=(归属进料千克+归属燃前损失千克)/D，q_heat=实际MJ乘份额/D。原燃料体积按有据实际密度>0转千克一次。combustion_co2 采用直接实测的净化石 CO2，或用混合净烟气 CO2 质量乘有据的净排放化石份额（0 至 1），不得以燃料混配比代替。也可对燃烧进料扣除保留碳及其他碳物种后，将实际氧化为 CO2 的化石碳千克数乘 44/12，再扣一次对应的化石 CO2 捕集量。净实测量不得再扣捕集量。生物源 CO2 单列。各股净排放只归属一次，归属量之和只除以 D 一次。44/12为化学质量计量不是EBU/ITU因子。其他实际气体/颗粒须独立排放/介质卡，未知不为零。排除完整供应商内含燃料/热量，不作通用发电效率。 各项按同一批次和质量基准互斥记录。燃烧因子仅适用于实际进入燃烧设备的燃料，按仪表核对。供应量含进料及燃前损失，已记供应负担不再计入。按实际去向另记泄漏或废物。实测排放与因子法择一。 | cp_utilities; cp_function | 每参考流具体千克/MJ交换 | `ebu-tech3367-2014` |
| `calc_water` | 非冷却自来水；生活废水；非冷却水蒸气 | 各互斥非冷却子系统全部按水组分千克：实际立方米乘有据温度/组成密度千克每立方米一次转溶液千克，再乘有据[0,1]水分数转水千克。期初加全部外部水组分投入=期末加外送处理废水含水加实际蒸气加材料内含/输出/其他有据出口，内部复用相抵。材料带水存量/转移除有据实际蒸发外不作蒸气。外送处理废物输出保留完整溶液千克，不仅水且不假定全部入口成排水。排除总/分计量/冷却/供应商重叠。实际直接释放/污染物不论许可须具体介质/卡，未知量/介质仍缺口。各实际交换乘一次份额/D。 | cp_water; cp_function | 每参考流具体水/溶液千克 | `ebu-tech3367-2014` |
| `calc_cooling` | 冷却水及R134a行 | 冷却水组分千克：期初加外部补水/其他实际投入=期末加外送处理排污所含水加蒸气加液态飘水加指定介质直接释放加其他实际输出，内部复用相抵。原立方米按有据有限正实际密度转溶液千克一次，再按有据[0,1]分数转水组分千克，废物转移为完整溶液千克，污染物另列。整体R134a设备加储存库存：期初加外部散装加内含流入=期末加内含带出加单独回收可用产品加废物加实际空气损失加其他有据出口。设备LCI工厂预充仅内含库存，不再散装采购，仍随设备带出气体不可另作单独回收产品/废物。内部回收相抵，含未获准/意外释放。缺量/介质/未闭合负损失为未解决，不默认零。各不同实际交换乘一次份额/D。 | cp_cooling; cp_function | 每参考流具体水/化学品千克交换 | `ebu-tech3367-2014`; `epa-refrigerant-2020` |
| `calc_retirement` | 全部退役资产行 | 原生存量质量：实际件数乘实测配置特定千克每件、实体电缆米乘实测千克每米、原生钢/混凝土/蓄电池千克直接，或实测净外送称重，不相加这些备选桥。含实际总成/皮重/体系。模型生命周期寿命终结Q_waste=各存量质量乘观测在役日历T_j/L_j乘具体外送处理去向分数乘资源份额之和，或实际期间模式真实有日期净处置事件千克乘一致所分份额且匹配制造/使用历史。同一资产/阶段模型及实际处置绝不叠加，失败/复用/保留/未知去向核对，完整总成及拆下部件互斥。回收运输随同模式。历史源寿命终结在内容份额前入B，q=所分千克/D一次。 | cp_retirement; cp_assets; cp_function | 每参考流具体废物千克 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | 证据 |
| --- | --- | --- | --- |
| `quality_function` | 原创编辑范围及实际完成 | 保留完整UN可保护电视原作范围及直播/预录/题材路线，不限格式或已登记商业母版。分开完整原作、增量版本、源秒、技术副本、频道日、播出/观看及授权。匹配画像/范围/质量/门槛/权益/必需义务，节目分钟用真实唯一无重叠编辑时长并保留整作品元数据，不用制作工时。题材/长度/质量/时间约定或完整/仅增量结果不可无条件聚合。 | `unsd-cpc3-2025`; `ebu-tech3367-2014` |
| `quality_temporal` | 群组、历史作品及必需支持 | 完整原作/版本群组含全部纳入结果、各真实成员终局及实际必需交付/修正/保留/支持履约。开放/删失/截点/预测为部分/情景，不因披露而完成。完整供应商LCI仅替代已履约义务资源证据，设备寿命/模型寿命终结另属清单约定。同W制作均值仍为部分，具有在制/历史/支持桥。B_w/B_v从真实历史源制作窗口起再内容复用，不仅当前验收窗口。自主后续播出/观看分开。 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `quality_accounts` | 完整池及原生生命周期平衡 | 全部等待/排练/失败/重拍/持有布景/母版/存储/闲置/预留日历池核对全部群组/其他/未完成/剩余份额，基线入单位分子一次。核验原生供应/实际履约及完整/自有组件，不重复完整转播车加内含设备/燃料。实测存量/日历寿命/原生质量/寿命终结模式及实际出行、材料、水组分与溶液、整体制冷剂预充/带出/回收平衡可追溯。全部实际释放不论许可，未知量/介质/去向不作零/默认。 | `ebu-tech3367-2014`; `itu-l1410-2024`; `epa-refrigerant-2020` |
| `quality_identity` | 身份及证据限度 | state100官方直读类型/名称/属性/组/单位及本地完整性收据仅支持兼容UUID使用，不作新在线认证或科学审批。计数/能量不建立电视原作身份。EBU制作活动指导/旧案例、信息生命周期标准及化学库存指导仅提供限定语境，不作实际完成/使用证明或通用分钟/GB/出行/照明/寿命因子。须实际记录，实测/建模/不存在/缺失分开，无支撑关系仍待审/失败。 | 官方直读响应、实际制作/合同/质检/履约及资源证据 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_function` | 参考原作及可选强度 | 要求固定1Item(s)、一种同质实际原作或明确增量画像、为无线用途制作可保护原创范围、整元数据及全部限定/实际编辑门槛。不以登记/固定文件为前提，允许真实直播时间线。原作/来源/副本/授权/频道/播出/观看功能不混，实际完成及必需交付/支持不假定HTTP/文件/发射/观众。可选节目分钟用实际唯一无重叠最终编辑秒/60及同一匹配完整分子，不用拍摄/工时/来源/观看时间或再除D。 | `unsd-cpc3-2025`; `ebu-tech3367-2014` |
| `validate_history` | 群组、来源及日历完整性 | 匹配完整全部成员制作/必需支持生命周期分子及自身D，或标明同W吞吐与W完成分母及历史/未完成/后续支持桥。未知/开放/预测不可因截止/披露而完整，供应商LCI为资源不是实际履约证明，设备寿命/寿命终结另列。历史B_w/B_v先真实源窗口/能量/资产再内容复用，不裁当期或按每重播重创原创。完整制作前/制作间/持有/闲置/预留池在D前分配全部受益者/剩余一次，不虚构未来产出。 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `validate_finite` | 各原值、份额及除数 | 全部原始实体量有限非负，全部资源/内容/去向/水/碳/氧化分数有限[0,1]且完整分配权重/去向总量核对。各D/D_min、完整/观测/源窗口时长、用到的真实日历月/年/期限时长、有效寿命L、密度及实测千克每件或千克每米桥、全部分配总量及其他分母有限严格正。缺失、非有限、零/负除数或无支撑单位/时间/质量/功能桥须失败或明确待审，绝不默认通过。零产出资源保留披露清单，不作零强度。 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `validate_physical` | 原生供应商、资产及全部释放 | 核验实际原生供应商范围/完整生命周期替代一次及独立履约功能，资本观测/源日历交集、实测原生质量桥及同一资产/阶段模型寿命终结与实际处置备选，初始部署及直接实际维修/回收分开。平衡材料及溶液/组分水、蒸气与液态飘水/材料转移、完整外送废物处理及具体介质直接释放。不论合规纳入实际未获准/意外释放，未知量/介质未解决。整体R134a储存加设备预充已在设备LCI仅入库存不第二次散装采购，内含带出及单独抽出产品/废物互斥，内部回收相抵。负数/未闭合平衡不通过，不作无支撑默认因子或科学审批。 | `ebu-tech3367-2014`; `itu-l1410-2024`; `epa-refrigerant-2020` |
| verify_fuel_draw | natural_gas; production_diesel | 本 PCR 自定校验规则。分别按统一质量口径核对天然气和柴油的库存变动、供应、燃烧进料及燃前损失。不得跨燃料抵销差额，未解释的差额保留为未解决。 |  |
| verify_fossil_origin | combustion_co2 | 按本 PCR 的 calc_utilities 校验。不得将未分源的混合 CO2 全部计为化石排放，缺少来源依据时化石排放量保留为未解决。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一种声明同质作品/版本画像的归因型电视原作制作 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 匹配可保护原作/画像/完整增量范围、编辑/技术/无障碍质量、实际门槛/支持及时间/资源边界，可选匹配节目分钟强度 |
| excluded_use | 替代观众广播/观看/频道/租用/在线内容，混合原作及仅增量比较，通用制作小时/GB/分钟因子或假定未来支持完成 |
| required_metadata | 全部参考限定、实际原作/题材/集/部分/基础/版本及最终时长，制作/直播/质检/门槛/支持记录、群组/W/D、历史来源/复用/池、供应商原生阶段覆盖及实体存量/寿命/质量/去向 |
| required_quality_disclosure | 实测/建模/部分实际制作/支持、未完成/失败/重试/重拍/闲置及基线分配、历史作品及供应商/实体/UUID缺口，清单设备寿命/寿命终结与实际履约分开 |
| update_trigger | 作品/题材/版本/权益/编辑或技术质量/门槛/时长/支持、制作路线/来源/供应商/原生单位、观测/群组/分配、实体寿命/材料/去向或化学/水平衡变化 |

## 11. 数据源

| 来源标识 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes,30June2025,PDF444,8461–8463. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整可保护电视原作类别及相邻广播/频道/播送/分发定义，不作文件/登记规则或数量参数 |
| ebu-tech3367-2014 | official_guidance | EBU Tech3367 Sustainable Production–Overview,November2014,Scope/glossary and§§1–3.1,PDF5–8. https://tech.ebu.ch/docs/tech/tech3367.pdf | 仅制作阶段/资源、出行/住宿/餐饮/照明/技术及能量/运输/水/废物监测语境，明确非分发，不采用旧温室气体总量、节能、车辆/照明/寿命案例参数及目标/抵消声明，全部画像/群组/历史/池/原生分配公式为自拟 |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),§§7.2.2.4,7.2.3.5,7.3.2.3,7.3.3.1,7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 仅信息设备/软件/网络/业务生命周期、情景/日历及共享资源分配语境，不是完整制作实体因子或实际原作/支持完成证明 |
| epa-refrigerant-2020 | official_guidance | U.S.EPA Direct Fugitive Emissions from Refrigeration,Air Conditioning,Fire Suppression,and Industrial Gases,December2020,§§2.3,3.3. https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | 仅化学库存/收入/转出原则，实际内含预充/带出/回收及水组分公式自拟，不用默认泄漏/全球变暖潜势因子 |
