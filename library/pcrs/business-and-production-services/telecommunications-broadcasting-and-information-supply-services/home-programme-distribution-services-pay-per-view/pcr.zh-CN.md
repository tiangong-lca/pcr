---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.home-programme-distribution-services-pay-per-view
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 家庭节目分发服务，按次付费

## 1. 范围与适用性

本PCR覆盖向订户提供在家实际可观看指定节目（如电影或活动）的能力，费用独立于且额外于基本或附加节目月费。保留完整模拟/数字有线、卫星及无线地面父类语境，跨品牌、节目题材及实际交付技术。OTT、特定文件/编码或交易处理商均不定义本类别。

参考为一个实际供应的指定家庭节目能力，采用同质排期节目或有限接入窗画像。付费、授权元数据、预付未来权益、名义可用及人实际完成观看是不同对象。实际接收/解密技术质量与承诺窗可用、中断/恢复及必需支持建立所供应能力，不声称任何人已观看。零观看仍保留实际使能/基线负担。

全部参考/画像、群组/期间、历史内容、日历池及原生实体公式为须真实前景证据的自拟方法。UN支持类别含义，ETSI仅支持条件DVB元数据，ITU支持限定信息生命周期/分配，EBU仅支持条件节目制作，EPA支持化学库存语境。均不建立实际已履约按次能力、完整路线符合或通用能耗/质量/寿命/观看因子。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.home-programme-distribution-services-pay-per-view |
| classification_refs | CPC3.0 84634; unsd-cpc3-2025 |
| covered_products | 额外按次费用下订户家庭可观看一个指定节目的实际能力，全部实际模拟/数字有线/卫星/无线地面路线，排期及有限窗画像分开 |
| excluded_products | 基本/附加包84632/33、独立原作84611/12、编排84621/22、播送84631、技术托管83152及流式内容84322/32作为独立最终产出，仅付费/未来授权、推断人观看，实际上游生命周期保留 |
| representative_product | 一项实际履约指定家庭电影/活动/节目能力，具声明版本/权益/质量/技术端点/窗口/支持 |
| production_route | 实际来源创作/采购→准备/编码/持有→指定节目权益/控制→实际有线/卫星/地面分发→必需家庭接收/解密/质量可用→实际恢复/支持及匹配去向 |
| market_state | 指定节目/电影/活动/版本/权益、额外按次与基本/附加费用、家庭/地域/设备/并发/重播、实际排期或有限日历窗、质量/可用/端点、履约/支持义务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 实际家庭可观看一个指定节目能力，选择排期或有限接入窗画像 |
| How much | 1 Item(s)指定实际履约同质家庭节目能力，不是观看计数 |
| How well | 节目/版本/范围/权益及额外费用语境、允许设备/地域/并发/重播、实际家庭技术端点接收/解密图像/声音/无障碍质量及可用阈值，实测/建模/抽样不确定性明确 |
| How long or cycle | 实际排期节目范围/窗口或有限接入起止/激活/日历/时区/夏令时，必需中断恢复/补偿播送/支持实际闭合，群组/部分期间约定明确 |
| reference_flow_link | ppv_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 家庭节目按次付费可观看能力，声明指定节目画像 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 指定节目/版本/范围/权益及家庭额外费用与基本/附加关系，排期或有限窗画像及实际日历/时区/夏令时，实际家庭接收/解密/质量/可用/路线/端点及中断/支持/终局证据，D/P/W/C及完整群组/部分均值，历史Y_c/内容复用及跨基本/附加/按次/其他/剩余全部日历池，完整原生供应商范围或空间/发射/地面缺口，自有实体资产/存量/寿命/质量/去向/水/化学平衡，可选观看扩展，全部身份/证据缺口 |

Item(s)仅为已核验量纲，不是已确认按次产品UUID，亦非许可、回执、实际能力及人观看等效。研究元数据须声明全部限定。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `profile_scheduled` | 按次付费业务 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 一个家庭实际可观看一项指定排期节目/电影/活动的能力，具有真实版本/权益、排期起止、节目范围、家庭接收/解密端点及质量/可用义务实际履约。保留预调谐、中断、恢复、实际补偿播送及支持证据。排期节目、预留频道、付费/授权或仅退款不是已履约能力。不要求或推断观众实际观看，未播放但实际可用节目可合格。 |
| `profile_access_window` | 按次付费业务 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 一个家庭在声明有限接入窗及实际允许开始/重播/并发/设备/地域/质量规则下可观看指定节目/版本的实际能力，须该窗全期真实就绪交付/解密且必需支持闭合。窗口可用为功能，不是完成观看或预付未来许可。声明真实起止/时区/夏令时及原生日历定义，含实际激活相关到期，不任意30天月或月年等效。仅同质实际期限、节目范围及质量聚合，排期及接入窗画像分层，不按标签转换。 |
| `measurement_temporal` | 完整能力群组及部分期间均值 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 完整群组C含各纳入订单/服务尝试实际成功/失败/取消/退款/重试终局及实际必需履约/支持闭合，全生命周期资源及自身已履约D。截止/未知/开放或预测支持不能建立完整性。同W观测吞吐明确为部分N_W/D_completed,W，具期初/期末在制、历史来源及后续支持桥，不以仅W分子除多期分母。信号/字节/传输成功非人观看证明。 |
| `measurement_native` | 原生量及身份 | 物理量 | GB; h; channel h; MHz h; m; kg; kWh | 1GB=10^9字节，GiB=2^30字节，1字节=8位，1小时=3600秒。保留原协议/层/上下行/副本/缓存/重试及真实日历。GB传输、预留小时、频道小时、MHz小时、虚拟处理器小时、GB月及实体件/米为不同交换，不转换为成功按次服务或观众。计数属性/组仅确认Item(s)，能量MJ1/kWh3.6一次及实际交流电压/地域/组合。实体件转千克及电缆米转千克须实测配置特定因子，不通用设备质量/寿命/能耗。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际订户指定节目/版本/权益/额外费用语境、家庭技术端点及所选实际履约排期或有限窗 |
| starting_condition_role | 具兼容历史内容及使能接收/分发生命周期的前景实际家庭按次能力，不推断人消费 |
| product_classification_scope | CPC3.0 84634 |
| recursive_input_rule | 同类外包按次段按实际家庭/节目/窗/原生阶段覆盖入一次，排除已含自有阶段，不另完整最终业务。基本/附加共享资源贡献分配一次，不每次服务完整套餐 |
| upstream_dataset_requirement | 实际来源节目创作/权益、准备/软件/存储/控制、路线特定网络/空间/地面/原生供应商及必需家庭使能链、站点/公用工程/维修/物流及匹配寿命终结，缺口明确 |
| disclosure | 全部限定、实际能力/质量/期限/闭合与付费/元数据/观看关系、实际路线/技术、群组/期间及历史/共享完整池/原生实体边界、来源/供应商/UUID缺口 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_category` | 完整家庭按次付费类别及相邻业务 | 供应在家可观看指定节目的实际能力，费用额外于基本/附加月度套餐。保留完整8463模拟/数字有线/卫星/无线地面语境，不限OTT、任意文件类型、全部单点频道或仅收费处理。基本84632及附加84633套餐、独立原作84611/12、频道编排84621/22、广播84631、技术流媒体83152及流式内容84322/32为不同最终功能，实际上游投入仍在。订阅/付费身份为必需合同语境，不是实际能力履约证明。 | `unsd-cpc3-2025` |
| `boundary_capability` | 实际指定家庭节目可用 | 纳入来源权益/版本及准备/编码/托管/缓存、接入控制/软件/客户支持和实际分发/接收/解密链，至必需家庭技术可观看端点，具真实质量窗、中断恢复/补偿播送及必需支持。SI/CAT/EMM元数据仅描述条件数字配置，不作实际可用、节目完整或人观看；模拟及其他实际路线用原生合同/配置/测量，不声明完整ETSI符合。可选自主观看/延伸显示使用另声明实际功能/资源/结果，不将必需接收设备或必需支持藏为可选。 | `etsi-en300468-2025`; `itu-l1410-2024` |
| `boundary_history` | 有限守恒复用前历史内容 | 自有来源原创及增量须真实Y_c制作窗口和完整原能量、有日期实体存量/日历资本/初始运输/模型寿命终结/材料/人员/运行清单，再有限有据复用。历史资产不裁成当前交付窗口。采购完整原作保留兼容创作负担，旧/免费/许可不为零。内容复用及实体资产份额不同各一次，不每次服务重创原作或虚构未来销量/无限寿命。条件原创制作卡为示例，各实际遗漏具体投入/废物/排放须独立原子卡。 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `boundary_calendar` | 完整基本/附加/按次共享资源池 | 保留请求前/间内容持有/存储/缓存填充、失败/重试/预载/控制、站点/前端/发射机/卫星/链路/家庭使能闲置/待机/预留基线。各互斥完整日历资源池按完整物理/预留/容量/时间键分全部实际基本/附加/按次/其他/未完成/未解决受益者，和1守恒。即使零观看/变量流量，所分按次基线在D前入N一次。不每次按次加完整基本包或重复分配全部网络资本。明确未分配实质剩余阻断完整声明，不虚构未来产出消除。 | `itu-l1410-2024` |
| `boundary_supply` | 完整供应商与实际自有路线阶段 | 兼容完整来源/云/存储/链路/承载/客户端设备租用/安装供应商按原生量仅替代一次已含自有资本/能量/软件/公用工程/运输/寿命终结阶段，实际履约功能独立具证。卫星完整范围须所分制造/发射/在轨/空间终末去向加地面上/下行/天线/能量/寿命终结或记载排除自有阶段，缺空间/发射/地面范围明确，不由MHz小时推完整。实际自有发射机/前端/电缆/光路/天线/路由器/客户端设备仅实际经营或供应商排除范围适用。完整供应商为已履约支持资源证据，不证明未来支持完成。 全部卡为条件候选交换，不是穷尽清单。各实际遗漏路线特定资产/材料/化学品/废物/排放须补原子交换，含无兼容完整卫星供应商覆盖时自有航天器制造/发射/在轨/终末去向阶段；缺阶段阻断完整生命周期声明。 | `itu-l1410-2024` |
| `boundary_physical` | 原生平衡及全部实际释放 | 保留实际初始资本部署与直接运行维修及一致日历存量/有据寿命核算。同资产/阶段模型寿命终结与实测期处置备选，不叠加。各水项共同组分千克，由原生溶液千克乘f_water或体积乘rho乘f_water一次；废水外送处理输出原生完整溶液千克，材料/食品/库存水转移非蒸发。整体设备/储存制冷剂预充若内含LCI仅库存，内含带出不另单独回收产品/废物，内部转移相抵。各实际排放含未获准/意外不论合规均入清单，未知量/介质/残差不作零/蒸气/淡水。 | `itu-l1410-2024`; `epa-refrigerant-2020` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `creation` | 条件性原节目创作及增量 | conditional | 兼容采购节目生命周期未含的实际自有来源创作/增量阶段 | 前景或兼容完整供应商生命周期 | 每参考流 |
| `preparation` | 指定节目采购、准备及接入控制 | required | 实际来源权益/版本、入库、编码、排期、授权、技术支持及持有 | 前景或兼容完整供应商生命周期 | 每参考流 |
| `distribution` | 实际有线、卫星或地面家庭分发 | required | 实际必需分发/条件接入链或兼容完整供应商，路线特定实体资产条件适用 | 前景或兼容完整供应商生命周期 | 每参考流 |
| `home` | 家庭接收、解码及实际按次可观看能力 | required | 实际必需家庭使能链及完整指定节目质量/窗口/闭合证据 | 前景或兼容完整供应商生命周期 | 每参考流 |
| `facilities` | 站点、供电、维护及实体平衡 | conditional | 兼容完整供应商生命周期外实际可归属自有设施/公用工程 | 前景或兼容完整供应商生命周期 | 每参考流 |
| `retirement` | 匹配实体资产及材料去向 | required | 实际模型生命周期阶段或具有一致制造/使用历史的实测期去向 | 前景或兼容完整供应商生命周期 | 每参考流 |

### 过程：条件性原节目创作及增量 (`creation`)

#### 输入

##### 产品流

###### 电视节目开发电力 (`development_electricity`)

仅本阶段实际交流终端用电：条件性原节目创作及增量，在真实历史来源或所选业务日历窗口，含所分闲置/就绪/待机/冷却/供电损耗一次，核对阶段及站点总计量与完整供应商；calc_energy。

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

###### 电视演播室及外景制作电力 (`production_electricity`)

仅本阶段实际交流终端用电：条件性原节目创作及增量，在真实历史来源或所选业务日历窗口，含所分闲置/就绪/待机/冷却/供电损耗一次，核对阶段及站点总计量与完整供应商；calc_energy。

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

###### 按次付费业务摄像机机身 (`production_camera`)

多机位/演播室/外景/直播实际独立机身，内含手机/总成部件不重复。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：按次付费业务摄像机机身
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 按次付费业务传声器 (`microphone`)

实际声音采集传声器，不重复完整内含总成。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：按次付费业务传声器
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

###### 按次付费业务LED灯具 (`led_light`)

仅实际LED路线，不以假定节能替换其他照明。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：按次付费业务LED灯具
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 按次付费业务文件用未涂布纸 (`script_paper`)

实际脚本/通告/研究纸质量，不作通用每分钟纸量。 实际实体净数量及一次复用/制作份额；calc_materials。

- 选定流：按次付费业务文件用未涂布纸
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ebu-tech3367-2014`

###### 电视后期制作电力 (`post_electricity`)

仅本阶段实际交流终端用电：条件性原节目创作及增量，在真实历史来源或所选业务日历窗口，含所分闲置/就绪/待机/冷却/供电损耗一次，核对阶段及站点总计量与完整供应商；calc_energy。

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

###### 按次付费业务餐饮餐份服务 (`catering_meal`)

实际指定餐食/服务及原生供应/订购餐份范围，含实际未用/厨余覆盖，不作通用每节目分钟餐饮；calc_suppliers。

- 选定流：按次付费业务餐饮餐份服务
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

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：指定节目采购、准备及接入控制 (`preparation`)

#### 输入

##### 产品流

###### 按次付费节目准备及接入控制电力 (`preparation_electricity`)

仅本阶段实际交流终端用电：指定节目采购、准备及接入控制，在真实历史来源或所选业务日历窗口，含所分闲置/就绪/待机/冷却/供电损耗一次，核对阶段及站点总计量与完整供应商；calc_energy。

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
  - 下限：min(H_preparation_electricity)
  - 上限：max(H_preparation_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 preparation_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 按次付费节目权益控制服务器 (`rights_server`)

完整供应商范围外实际实体接入控制服务器，共享角色不按每权益一台。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：按次付费节目权益控制服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 按次付费节目准备工作站 (`preparation_workstation`)

实际内容/权益/质检电脑及份额，不重复同一自有创作工作站。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：按次付费节目准备工作站
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 按次付费节目编码器 (`encoder`)

实际配置独立编码器，原生节目版本/质量及内含总成范围。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：按次付费节目编码器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 按次付费节目源存储服务器 (`origin_server`)

实际源/母版/元数据服务器及保留闲置日历基线。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：按次付费节目源存储服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 按次付费节目固态存储盘 (`storage_drive`)

完整服务器/供应商总成外实际实体独立盘。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：按次付费节目固态存储盘
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 供家庭按次付费分发的广播节目来源 (`radio_programme`)

实际具名节目/基础/版本/权益及分至真实按次使用池的完整历史原创生命周期，不按每订户新原作；calc_content。

- 选定流：供家庭按次付费分发的广播节目来源
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`

###### 供家庭按次付费分发的电视节目来源 (`tv_programme`)

实际电影/活动/其他指定电视节目/版本及权益，兼容历史创作覆盖与互斥自有创作核对；calc_content。

- 选定流：供家庭按次付费分发的电视节目来源
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`

###### 按次付费节目托管存储业务 (`hosted_storage`)

实际原生预留/使用GB及真实供应商日历月比例、副本/质量及完整存储生命周期或明确缺口，零访问留基线；calc_suppliers。

- 选定流：按次付费节目托管存储业务
- 流属性/单位：存储容量时长 / GB month
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 按次付费接入控制计算预留业务 (`cloud_compute`)

实际指定虚拟处理器/实例容量及预留小时，映射完整能量/资本/冷却/软件支持覆盖或缺口，实际接入履约另证；calc_suppliers。

- 选定流：按次付费接入控制计算预留业务
- 流属性/单位：虚拟处理器预留时长 / vCPU h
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
  - 下限：min(H_cloud_compute)
  - 上限：max(H_cloud_compute)
  - 单位：vCPU h
  - 基准：每参考流，按 qa_matched_records 独立核对 cloud_compute
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：实际有线、卫星或地面家庭分发 (`distribution`)

#### 输入

##### 产品流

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
- 来源：`itu-l1410-2024`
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

本卡仅覆盖实际模拟/数字有线前端调制器总成及交付信号接口。必需家庭接收/解密仍在本PCR整体可观看能力边界内，不论该调制器供应商是否覆盖，均在home或兼容完整供应商下计入一次。 用实际存量/日历窗口交集及有据寿命；calc_assets。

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
- 来源：`itu-l1410-2024`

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

###### 家庭按次付费分发网络电力 (`network_electricity`)

仅本阶段实际交流终端用电：实际有线、卫星或地面家庭分发，在真实历史来源或所选业务日历窗口，含所分闲置/就绪/待机/冷却/供电损耗一次，核对阶段及站点总计量与完整供应商；calc_energy。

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
  - 下限：min(H_network_electricity)
  - 上限：max(H_network_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 network_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 家庭按次付费分发路由器 (`distribution_router`)

完整网络供应商外实际实体路由器件数/配置，不是GB、逻辑路线或每节目一台。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：家庭按次付费分发路由器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 家庭按次付费边缘缓存服务器 (`edge_server`)

实际实体边缘服务器及完整缓存填充/持有/闲置/重试工作量，不按每副本一台。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：家庭按次付费边缘缓存服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 家庭按次付费数据传输业务 (`delivery_transit`)

实际原生协议层上下行GB，含重试、失败、信令/缓存/副本流量及供应商生命周期范围，GB不是实体路由件数或节目可观看能力证明，固定预留另保留或完整供应商覆盖一次；calc_suppliers。

- 选定流：家庭按次付费数据传输业务
- 流属性/单位：数据量 / GB
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 家庭按次付费分发链路预留业务 (`link_reservation`)

实际端点/带宽/质量及预留小时，含零流量；互斥完整链路生命周期或固定容量组件与变量流量，绝不两次完整LCI；calc_suppliers。

- 选定流：家庭按次付费分发链路预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：家庭接收、解码及实际按次可观看能力 (`home`)

#### 输入

##### 产品流

###### 家庭按次付费使能接收设备电力 (`home_electricity`)

仅本阶段实际交流终端用电：家庭接收、解码及实际按次可观看能力，在真实历史来源或所选业务日历窗口，含所分闲置/就绪/待机/冷却/供电损耗一次，核对阶段及站点总计量与完整供应商；calc_energy。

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
  - 下限：min(H_home_electricity)
  - 上限：max(H_home_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 home_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 家庭按次付费条件接收机顶盒 (`set_top_box`)

完整租用/供应商范围外实际必需家庭解码/接收机生命周期及待机/预留份额，内置电视总成不重复。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：家庭按次付费条件接收机顶盒
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 家庭按次付费住宅网关 (`home_gateway`)

实际必需独立家庭网关及跨全部业务基线，不按每次付费一个网关。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：家庭按次付费住宅网关
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 家庭按次付费接收抛物面天线 (`home_dish`)

仅完整订阅/租用/安装供应商生命周期外实际必需家庭卫星碟形天线，与上游地面碟分开。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：家庭按次付费接收抛物面天线
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 家庭按次付费地面接收天线 (`home_antenna`)

实际必需独立地面接收天线，不假定有线/卫星路线也有。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：家庭按次付费地面接收天线
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 家庭按次付费条件接收智能卡 (`access_card`)

实际独立实体卡及复用/寿命，不是逻辑授权数。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：家庭按次付费条件接收智能卡
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 家庭按次付费同轴接收电缆 (`home_coax`)

实际敷设实体电缆米/配置、实测质量桥，不是GB交换。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：家庭按次付费同轴接收电缆
- 流属性/单位：实体电缆长度 / m
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 家庭按次付费接收显示器 (`home_display`)

仅声明技术可观看端点实际必需显示/接收资源，含可归属就绪/待机/技术校验，不假定人完成观看或通用屏幕/时间。可选自主观看扩展另建模，不重叠。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：家庭按次付费接收显示器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 家庭节目按次付费可观看能力，声明指定节目画像 (`ppv_service`)

恰为一项实际履约家庭指定节目可观看能力业务，具有声明排期节目或有限接入窗、质量/权益/端点及必需支持。付费、预付未来权益或接入控制元数据本身不是产出，人观看也非产出；calc_function。

- 选定流：家庭节目按次付费可观看能力，声明指定节目画像
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_function`
- 来源：`unsd-cpc3-2025`; `etsi-en300468-2025`

##### 废物流

##### 基本流

### 过程：站点、供电、维护及实体平衡 (`facilities`)

#### 输入

##### 产品流

###### 按次付费业务设施结构钢 (`site_steel`)

实际设施结构净存量，完整建筑/演播室供应与组件映射一次。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：按次付费业务设施结构钢
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 按次付费业务基础混凝土 (`site_concrete`)

实际可归属基础存量及覆盖施工阶段。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：按次付费业务基础混凝土
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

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
- 来源：`itu-l1410-2024`

###### 按次付费业务用冷水机 (`production_chiller`)

完整场所/供应商生命周期外实际独立冷水机及充注覆盖。 用实际存量/日历窗口交集及有据寿命；calc_assets。

- 选定流：按次付费业务用冷水机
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
  - 下限：min(H_production_chiller)
  - 上限：max(H_production_chiller)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 production_chiller
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 按次付费业务用区域热水供热 (`purchased_heat`)

实际采购热量/接口/温度及供应商生命周期，不另重复自有锅炉燃料；calc_utilities。

- 选定流：按次付费业务用区域热水供热
- 流属性/单位：能量 / MJ
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_purchased_heat)
  - 上限：max(H_purchased_heat)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 purchased_heat
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 按次付费业务用天然气燃料 (`natural_gas`)

实际有据天然气质量，原体积时按实际温度/压力/组成密度转换一次；calc_utilities。

- 选定流：按次付费业务用天然气燃料
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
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
- 来源：`itu-l1410-2024`

###### 按次付费业务发电机及自有车辆用柴油 (`production_diesel`)

一种实际柴油交换及互斥发电机/自有车辆燃料平衡，完整运输或发电电力供应投入仅替代一次内含燃料；calc_utilities。

- 选定流：按次付费业务发电机及自有车辆用柴油
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_diesel)
  - 上限：max(H_production_diesel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 production_diesel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 按次付费业务非冷却用自来水 (`sanitary_water`)

实际卫生/清洁/保护用水，排除冷却及供应商已含投入，总表/分计量核对；calc_water。

- 选定流：按次付费业务非冷却用自来水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_water`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_sanitary_water)
  - 上限：max(H_sanitary_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 sanitary_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 按次付费业务冷却用自来水 (`cooling_water`)

实际外部补充溶液及有据水分数；calc_cooling。

- 选定流：按次付费业务冷却用自来水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`; `epa-refrigerant-2020`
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
- 来源：`itu-l1410-2024`; `epa-refrigerant-2020`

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
- 来源：`itu-l1410-2024`; `epa-refrigerant-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_product)
  - 上限：max(H_r134a_product)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_product
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

###### 送外部处理的按次付费业务生活废水 (`sanitary_wastewater`)

实际有表征完整废水溶液作外送废物输出/转移，不是直接环境排放或假定全部入口水；calc_water。

- 选定流：送外部处理的按次付费业务生活废水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_water`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_sanitary_wastewater)
  - 上限：max(H_sanitary_wastewater)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 sanitary_wastewater
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送外部处理的按次付费业务冷却排污水 (`cooling_blowdown`)

仅实际完整排污溶液外送处理，直接受纳水排放用独立基本流卡；calc_cooling。

- 选定流：送外部处理的按次付费业务冷却排污水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`; `epa-refrigerant-2020`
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
- 来源：`itu-l1410-2024`; `epa-refrigerant-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_waste)
  - 上限：max(H_r134a_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 按次付费业务非冷却用水向空气排放的水蒸气 (`noncooling_vapour`)

仅实际有据非冷却向空气蒸发，材料内含水在cp_water/calc_water中单列存量/转移，除非实际蒸发，不归入水蒸气；calc_water。

- 选定流：按次付费业务非冷却用水向空气排放的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_water`
- 来源：`itu-l1410-2024`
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
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_combustion_co2)
  - 上限：max(H_combustion_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 combustion_co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 按次付费业务冷却向空气排放的水蒸气 (`water_vapour`)

仅实际有据向空气蒸发水，不混液态飘水/内含水转移；calc_cooling。

- 选定流：按次付费业务冷却向空气排放的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节逐行计算获得每参考流可归属数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`; `epa-refrigerant-2020`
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
- 来源：`itu-l1410-2024`; `epa-refrigerant-2020`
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
- 来源：`itu-l1410-2024`; `epa-refrigerant-2020`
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
- 来源：`itu-l1410-2024`; `epa-refrigerant-2020`

### 过程：匹配实体资产及材料去向 (`retirement`)

#### 输入

##### 产品流

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 送外部处理的退役电视脚本创作工作站 (`retired_writer_workstation`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役电视脚本创作工作站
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

###### 送外部处理的退役按次付费业务摄像机机身 (`retired_production_camera`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役按次付费业务摄像机机身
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

###### 送外部处理的退役按次付费业务传声器 (`retired_microphone`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役按次付费业务传声器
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

###### 送外部处理的退役电视外景录音机 (`retired_sound_recorder`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役电视外景录音机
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

###### 送外部处理的退役按次付费业务LED灯具 (`retired_led_light`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役按次付费业务LED灯具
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

###### 送外部处理的退役电视剪辑工作站 (`retired_edit_workstation`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役电视剪辑工作站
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

###### 送外部处理的退役按次付费节目权益控制服务器 (`retired_rights_server`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役按次付费节目权益控制服务器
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
  - 下限：min(H_retired_rights_server)
  - 上限：max(H_retired_rights_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_rights_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送外部处理的退役按次付费节目准备工作站 (`retired_preparation_workstation`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役按次付费节目准备工作站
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
  - 下限：min(H_retired_preparation_workstation)
  - 上限：max(H_retired_preparation_workstation)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_preparation_workstation
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送外部处理的退役按次付费节目编码器 (`retired_encoder`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役按次付费节目编码器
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
  - 下限：min(H_retired_encoder)
  - 上限：max(H_retired_encoder)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_encoder
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送外部处理的退役按次付费节目源存储服务器 (`retired_origin_server`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役按次付费节目源存储服务器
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
  - 下限：min(H_retired_origin_server)
  - 上限：max(H_retired_origin_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_origin_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送外部处理的退役按次付费节目固态存储盘 (`retired_storage_drive`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役按次付费节目固态存储盘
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

###### 送外部处理的退役调幅广播发射机 (`retired_am_transmitter`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役调幅广播发射机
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

###### 送外部处理的退役调频广播发射机 (`retired_fm_transmitter`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役调频广播发射机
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

###### 送外部处理的退役数字广播发射机 (`retired_digital_radio_transmitter`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役数字广播发射机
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

###### 送外部处理的退役模拟电视广播发射机 (`retired_analogue_tv_transmitter`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役模拟电视广播发射机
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

###### 送外部处理的退役数字地面电视发射机 (`retired_digital_tv_transmitter`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役数字地面电视发射机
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

###### 送外部处理的退役调幅广播桅杆辐射体 (`retired_am_mast`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役调幅广播桅杆辐射体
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

###### 送外部处理的退役甚高频至特高频广播板状天线 (`retired_panel_antenna`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役甚高频至特高频广播板状天线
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

###### 送外部处理的退役广播射频带通滤波器 (`retired_rf_filter`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役广播射频带通滤波器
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

###### 送外部处理的退役广播贡献微波中继设备 (`retired_microwave_relay`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役广播贡献微波中继设备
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

###### 送外部处理的退役广播卫星上行高功率放大器 (`retired_satellite_hpa`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役广播卫星上行高功率放大器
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

###### 送外部处理的退役广播卫星地面站抛物面天线 (`retired_satellite_dish`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役广播卫星地面站抛物面天线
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

###### 送外部处理的退役卫星广播综合接收解码器 (`retired_satellite_ird`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役卫星广播综合接收解码器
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

###### 送外部处理的退役有线电视前端射频调制器 (`retired_cable_modulator`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役有线电视前端射频调制器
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

###### 送外部处理的退役广播光纤传输设备 (`retired_optical_transmitter`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役广播光纤传输设备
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

###### 送外部处理的退役同轴射频广播馈线 (`retired_rf_feeder`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役同轴射频广播馈线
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

###### 送外部处理的退役广播传输光纤电缆 (`retired_broadcast_fibre`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役广播传输光纤电缆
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

###### 送外部处理的退役家庭按次付费分发路由器 (`retired_distribution_router`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役家庭按次付费分发路由器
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
  - 下限：min(H_retired_distribution_router)
  - 上限：max(H_retired_distribution_router)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_distribution_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送外部处理的退役家庭按次付费边缘缓存服务器 (`retired_edge_server`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役家庭按次付费边缘缓存服务器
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
  - 下限：min(H_retired_edge_server)
  - 上限：max(H_retired_edge_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_edge_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送外部处理的退役家庭按次付费条件接收机顶盒 (`retired_set_top_box`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役家庭按次付费条件接收机顶盒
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
  - 下限：min(H_retired_set_top_box)
  - 上限：max(H_retired_set_top_box)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_set_top_box
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送外部处理的退役家庭按次付费住宅网关 (`retired_home_gateway`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役家庭按次付费住宅网关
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
  - 下限：min(H_retired_home_gateway)
  - 上限：max(H_retired_home_gateway)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_home_gateway
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送外部处理的退役家庭按次付费接收抛物面天线 (`retired_home_dish`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役家庭按次付费接收抛物面天线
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
  - 下限：min(H_retired_home_dish)
  - 上限：max(H_retired_home_dish)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_home_dish
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送外部处理的退役家庭按次付费地面接收天线 (`retired_home_antenna`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役家庭按次付费地面接收天线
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
  - 下限：min(H_retired_home_antenna)
  - 上限：max(H_retired_home_antenna)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_home_antenna
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送外部处理的退役家庭按次付费条件接收智能卡 (`retired_access_card`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役家庭按次付费条件接收智能卡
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
  - 下限：min(H_retired_access_card)
  - 上限：max(H_retired_access_card)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_access_card
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送外部处理的退役家庭按次付费同轴接收电缆 (`retired_home_coax`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役家庭按次付费同轴接收电缆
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
  - 下限：min(H_retired_home_coax)
  - 上限：max(H_retired_home_coax)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_home_coax
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送外部处理的退役家庭按次付费接收显示器 (`retired_home_display`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役家庭按次付费接收显示器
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
  - 下限：min(H_retired_home_display)
  - 上限：max(H_retired_home_display)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_home_display
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送外部处理的退役按次付费业务设施结构钢 (`retired_site_steel`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役按次付费业务设施结构钢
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

###### 送外部处理的退役按次付费业务基础混凝土 (`retired_site_concrete`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役按次付费业务基础混凝土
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

###### 送外部处理的退役制作场所固定式铅酸备用蓄电池 (`retired_backup_battery`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役制作场所固定式铅酸备用蓄电池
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

###### 送外部处理的退役按次付费业务用冷水机 (`retired_production_chiller`)

实际具体实体资产/总成、实测配置质量及去向，同资产/阶段模型日历寿命终结与实测期处置为备选模式，绝不叠加；calc_retirement。

- 选定流：送外部处理的退役按次付费业务用冷水机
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

###### 废未涂布节目制作文件纸 (`waste_paper`)

实际具体纸废物由存量平衡及实测外送千克，不假定全部采购投入为废物；calc_materials。

- 选定流：废未涂布节目制作文件纸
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

##### 基本流

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocation_source` | 原创及真实按次内容复用 | 先真实来源/阶段直接记录，完整原创/增量Y_c历史先于全部真实受益者/其他/剩余间有限内容复用。不同原作/编排/广播/基本/附加/按次产出具互斥阶段/资源归属，不每次服务完整原作或无据未来复用。实体资产与内容份额不同各一次。 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `allocation_shared` | 完整基本/附加/按次日历池 | 先直接计量再有据物理/预留/容量/时间分配，完整互斥池及全部实际功能/未完成/剩余键和1守恒。全部闲置/持有/缓存/待机/失败/预载/预留基线在D前分，含无观看。原生完整供应商包或互斥固定变量部分，不两者完整LCI；不每次按次加完整基本包或各层计全部资本。缺实质池未解决。 | `itu-l1410-2024` |
| `allocation_assets` | 日历存量、物流及实体去向 | 实际变化存量/日历交集及有据寿命、原生件/长度/质量桥，初始资本物流按匹配资本基准，实际运行维修直接。同实体资产/阶段模型寿命终结与实际处置为一致备选绝不叠加，整总成与部件互斥，实际复用/保留/废物/未知去向核对。不自动避免生产/回收或基线为零收益。 | `itu-l1410-2024` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_function` | preparation; distribution; home | 指定节目实际家庭能力及闭合 | 有日期原始合同、实体日志及经校准记录 | 节目/电影/活动/版本/权益及额外按次费用与基本/附加套餐，家庭端点及必需解码/接收，排期或有限窗画像，实际起止/日历/时区/夏令时，质量阈值/可用/中断/恢复/支持，全部纳入结果/终局，P/W/C/D，实测/建模/抽样/缺口 | 以交付/质检/中断/支持证据核验指定节目在承诺窗全期按合同质量可接收/解密/观看的实际能力，不仅付费/授权/元数据或人实际观看。完整群组全部成员实际终局及必需支持履约，截止/开放为部分；calc_function。 | Item(s); s; h; 实际日历时间 | 逐事件/存量变化及完整实际日历核对 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部所选家庭节目/窗口/路线及自有/供应商创作/准备/分发/家庭使能/站点，不推断实际观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_content` | creation; preparation | 完整历史节目创作及有限真实复用 | 有日期原始合同、实体日志及经校准记录 | 来源/节目/基础/增量/版本/权益，原生件/秒，真实历史Y_c，原能量/存量/质量/寿命/材料/出行/寿命终结B_w/B_v，完整真实受益者/剩余及一次来源与实体份额，采购完整与自有阶段覆盖 | 完整真实历史创作清单先于有限守恒复用，既有/旧/免费节目不为零，不想象未来销量，原生权益/生命周期兼容；calc_content。 | Item(s); 源秒; 实际原生单位 | 逐事件/存量变化及完整实际日历核对 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部所选家庭节目/窗口/路线及自有/供应商创作/准备/分发/家庭使能/站点，不推断实际观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_assets` | creation; preparation; distribution; home; facilities | 实体存量及日历资本 | 资产/群组及部署/物料表/寿命记录 | 资产/型号/总成/体系，实际件数/净千克/实体电缆米，存量/日期变化及源制作或观测窗口交集，日历寿命，内含供应商/转播车/摄像机部件，各资源/功能份额 | 用相关真实源或业务窗口内存量片及在役日历时长，含闲置/关机/休眠，不是开机小时或历史总年龄。具证实体寿命、总成范围及历史复用，不用财务折旧。完整包及同一内含部件互斥，缺寿命/存量/历史仍缺口。 实际家庭按次付费语境及互斥基本/附加/按次完整日历池。calc_assets。 | Item(s); kg; m; 日历时间 | 逐存量/部署变化及源/观测期间 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部所选家庭节目/窗口/路线及自有/供应商创作/准备/分发/家庭使能/站点，不推断实际观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_materials` | creation; retirement | 纸、布景、服装、涂料及废物 | 采购/存量/复用及实测废物记录 | 具体材料/等级/组成，期初/采购/内含供应/期末/保留/复用/外送废物/产品输出，实测净千克及体积时密度，全部实际项目/材料份额及完整供应范围 | 核对实际材料存量/流，不设每分钟纸/布景/服装质量。耐用/复用布景建立不同件/群组制造清单及有据日历/业务分配，不按每出场新制完整布景或免费复用。保留已发生准备/边角料/失败拍次，存量内含水与蒸发分开，具体去向实测。 实际家庭按次付费语境及互斥基本/附加/按次完整日历池。calc_materials。 | kg; 实际原生单位 | 逐接收/使用/复用/处置及期间存量核对 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部所选家庭节目/窗口/路线及自有/供应商创作/准备/分发/家庭使能/站点，不推断实际观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_energy` | creation; preparation; distribution; home; facilities | 实际电力及完整日历池 | 经校准计量/分计量/模式及供应商记录 | 计量边界/窗口/电压/地域/组合，区间/千瓦时或实测瓦乘小时，闲置/待机/照明/制冷/损耗，电网/发电机/供应商覆盖，全部制作/其他/未解决份额 | 核对总/分计量互斥区间及全部制作/持有日历池，复用前历史创作与当期运行分开。铭牌/峰值瓦不是平均耗电。归属闲置/预留基线进入分子，不因零拍摄/流量消除，发电机燃料与发电电力供应互斥。 实际家庭按次付费语境及互斥基本/附加/按次完整日历池。calc_energy。 | kWh; W; h | 连续/分时采集及完整期间核对 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部所选家庭节目/窗口/路线及自有/供应商创作/准备/分发/家庭使能/站点，不推断实际观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_suppliers` | creation; preparation; distribution | 原生供应业务及预留基线 | 合同/原生使用/预留及供应商生命周期记录 | 场地面积/小时，餐份/配方/废物，客房夜/入住人数，视觉效果帧/任务/质量，混音分钟，指定虚拟处理器容量/小时，存储GB/实际月/副本，数据接口/上下行/重试，链路端点/带宽/小时，已履约范围/闲置/固定变量及生命周期覆盖；地面/有线频道小时及信号端点/覆盖，卫星轨道/波束/MHz小时、所分空间制造/发射/在轨/终末去向及地面范围，完整供应商及自有组件；实际频道小时/MHz小时/原生GB/小时预留及实体阶段覆盖，含卫星制造/发射/空间终末/地面 | 采集原生实际合同数量及已履约功能，预留容量/时长在零使用仍保留。选完整兼容包或有据互斥固定基线/变量组件，不以零GB代表全部网络资源。替代自有卡前匹配原生供应商功能单位及完整能耗/资本/寿命终结/公用工程覆盖一次，不假定等效或支出转换。 广播频道/承载/卫星预留具有指定带宽/波束/覆盖区/质量及全部基线，供应商缺发射/空间/地面/寿命终结数据仍不完整，不从业务单位标签推定。 实际家庭按次付费语境及互斥基本/附加/按次完整日历池。calc_suppliers。 | 原生餐份; room-night; frame; min; m2 h; vCPU h; GB month; GB; h | 逐任务/合同/预留/使用及期间核对 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部所选家庭节目/窗口/路线及自有/供应商创作/准备/分发/家庭使能/站点，不推断实际观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_transport` | creation; distribution; home; facilities | 实际团队、制作及资产物流 | 行程/乘员/货物及生命周期阶段记录 | 旅客/车辆模式/等级/路线/公里/乘员/目的，资本初始运输/群组，运行出行/维修日期，实际回收/寿命终结模式，内含车辆/燃料/包装/供应商范围 | 映射实际路线及原生旅客公里/车辆公里，不自动按每原作/分钟一行程。资本初始交付/部署随关联存量/群组/窗口/寿命，年度真实演职人员/外景/维修运行事件直接进入，不二次摊销，回收随所选资产寿命终结模式。完整出行/车辆供应商生命周期排除内含自有燃料/资本一次。 实际家庭按次付费语境及互斥基本/附加/按次完整日历池。calc_transport。 | passenger-km; vehicle-km; kg km 若指定 | 逐实际行程及阶段/群组核对 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部所选家庭节目/窗口/路线及自有/供应商创作/准备/分发/家庭使能/站点，不推断实际观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_utilities` | facilities | 燃料、供热及燃烧 | 供应商供热、燃料存量及排放记录 | 载能体/场址/接口，期初/采购/期末燃料，自有车辆/发电机/锅炉使用，原体积/温度/压力/组成/密度，热MJ，碳/氧化/保留，实测污染物/介质及全部份额 各燃料批次期初期末、外部收发、燃烧设备进料表、燃前泄漏和报废的实测质量及去向、已记供应负担。  逐批记录燃料碳源、各来源捕集量、同一时段的净烟气 CO2 及其化石来源份额和依据。 | 保留实际燃料/供热及互斥路线，不设每制作分钟柴油或发电机效率。实际体积按有据有限正密度转质量一次。直接排放按测量或物种特定有据碳/氧化平衡，不将全部采购作燃烧，其他污染物须独立实际卡及介质。 实际家庭按次付费语境及互斥基本/附加/按次完整日历池。calc_utilities。 | kg; m3; MJ | 逐存量/使用及期间平衡 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部所选家庭节目/窗口/路线及自有/供应商创作/准备/分发/家庭使能/站点，不推断实际观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_water` | facilities | 非冷却水及外送废物转移 | 总/分计量、溶液/组成及存量记录 | 无重叠子系统入口/出口/存量，原立方米/溶液千克、实际温度/密度/水分数，市政/材料内含/复用投入，完整外送废水溶液千克，实际蒸气/材料转移/直接释放/污染物/介质；各存量/出口共同水组分千克，原生溶液千克或立方米、rho、f_water，材料/食品/产品/废物/库存转移带水 | 原立方米用有据有限正密度转溶液千克一次，再按有据[0,1]水分数转组分千克。生活废水保留完整溶液千克作外送处理废物输出/转移。材料内含水单列存量/转移，非真实蒸发不归蒸气。核对整体/子系统冷却/供应商覆盖，不论许可纳入全部实际释放，未知量/介质仍缺口不作零/淡水。 实际家庭按次付费语境及互斥基本/附加/按次完整日历池。calc_water。 原生溶液质量乘f_water或体积乘rho乘f_water一次，外送处理为原生完整溶液千克，未知残差非蒸发。 | kg; m3 | 逐实际转移及期间平衡 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部所选家庭节目/窗口/路线及自有/供应商创作/准备/分发/家庭使能/站点，不推断实际观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_cooling` | facilities | 冷却水及R134a整体库存 | 计量/化学充注/回收及设备记录 | 水原立方米/溶液千克/实际温度密度/水分数，外部补水、存量、蒸气/飘水/内含/直接/外送处理，R134a设备加储存期初/期末、散装/内含流入、内含带出、单独可用/废物回收、内部转移及空气损失，供应商/预充覆盖；各存量/出口共同水组分千克，原生溶液千克或立方米、rho、f_water，材料/食品/产品/废物/库存转移带水 | 全部水平衡项为组分千克，体积按实际有限正密度及有据[0,1]分数转换一次，外送废物处理转移用完整溶液千克。蒸气/液态飘水/直接受纳介质/污染物分开，实际许可不影响清单。整体制冷剂库存含设备内及储存，设备LCI已含工厂预充仅库存，不作第二次散装采购，内含带出及单独回收产品/废物互斥，内部回收相抵。未知泄漏/去向不得设零通过。 实际家庭按次付费语境及互斥基本/附加/按次完整日历池。calc_cooling。 原生溶液质量乘f_water或体积乘rho乘f_water一次，外送处理为原生完整溶液千克，未知残差非蒸发。 | kg; m3 | 逐充注/存量/回收/释放及期间平衡 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部所选家庭节目/窗口/路线及自有/供应商创作/准备/分发/家庭使能/站点，不推断实际观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |
| `cp_retirement` | retirement | 实体去向及原生质量桥 | 有日期存量/物料表及称重处理/复用记录 | 匹配资产/群组/阶段/件数/实体米/净千克，实际千克每件或千克每米及实测皮重/总成范围，日历T/L，去向分数/复用/保留/未知，处理技术/地点，模型或实测期模式及运输覆盖 | 件数乘实测千克每件、实体电缆米乘实测千克每米、原生钢/混凝土/蓄电池千克直接，或净外送称重，互斥。不编造设备质量。模型寿命终结用匹配存量质量乘观测日历T/L及具体外送处理分数，或真实有日期处置事件及一致制造/使用分配，同一资产/阶段绝不两者相加。拆下组件及完整总成互斥，复用及未知不假定废物/收益。 实际家庭按次付费语境及互斥基本/附加/按次完整日历池。calc_retirement。 | kg; Item(s); m; 日历时间 | 逐实际存量/去向事件及期间核对 | 真实历史来源及所选完整群组/观测/支持窗口，全部跨期及抽样/缺口明确 | 全部所选家庭节目/窗口/路线及自有/供应商创作/准备/分发/家庭使能/站点，不推断实际观众 | 每参考流 | 原始合同/制作/质检/履约台账、经校准实体记录、完整池/供应商/存量/原生单位核对 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 投入 | 产出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_function` | 按次付费业务 | 选择同质排期节目或有限接入窗画像并匹配分子N。D计唯一实际履约家庭指定节目可观看能力：合同/权益加兼容必需家庭交付/解密/质量在实际承诺窗内可用，且必需恢复/补偿播送/支持闭合。不以预付、未来授权、元数据/CAT/HTTP成功、排期传输、仅退款或实测观看替代。不使用但实际提供的能力可合格，失败/未供应/部分不可用结果保留资源且另分类，不名义成功。完整纳入群组C含全部结果真实成员终局及必需实际履约，各完整生命周期资源，D仅已履约成员。部分同W吞吐N_W/D_completed,W标部分且具期初/期末在制、历史内容及后续支持桥，不用仅W分子除多期D。q_service=1Item(s)固定，各已分资源仅按所选D除一次。D零留清单，不作强度。 | cp_function | 固定1Item(s)及匹配能力D | `unsd-cpc3-2025`; `etsi-en300468-2025` |
| `calc_content` | 广播节目；电视节目；采购来源；自有创作 | 先于真实历史创作窗口Y_c建B_w及各B_v，含完整原能量、有日期实体存量/日历制造/初始运输/模型寿命终结、材料及实际人员/运行资源。再按有限有据真实内容使用/版本/订户/其他/未完成/剩余受益者分B，份额和1，未知剩余保留且实质时阻断完整声明，不虚构未来按次服务或无限寿命。自有实体资源份额及内容复用份额为不同因子各一次。兼容完整采购节目/来源仅替代已覆盖自有创作阶段，不替代当期准备/分发/家庭使能。来源投入件/秒保留实际权益/质量，不按每次服务重创原作或旧/免费内容为零。q=所分来源/创作贡献/D一次，不以仅当期创作除全部历史使用。 | cp_content; cp_assets; cp_function | 每参考流所分内容贡献 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_assets` | 全部cp_assets行 | 各存量片j位于相关真实源制作窗口或所选完整群组/W期间，Q_equiv=各原生存量n_j乘T_j/L_j乘资源份额之和。T_j为与该窗口交集的在役日历时长，含闲置/关机，L_j同时间单位，不是历史年龄或开机小时。存量变化分片。历史B_w/B_v资产清单先建立再单独内容份额，当期持有资产用自身匹配窗口，不重复完整源及当期。原生件、千克及实体电缆米分开。日历寿命、n/T及实际来源覆盖须有据，必要不同作品份额一次后q=Q_equiv/D。 | cp_assets; cp_content; cp_function | 每参考流原生资本等效量 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_materials` | 具体纸/布景/服装/涂料投入及废物 | 按原生质量/组成核对期初加外部投入=期末加保留/外送复用产品加具体外送废物加实际排放/其他转移，内部复用相抵。一次性材料用实际消耗/已发生制作份额，不是全部采购或仅成功拍次。耐用布景/服装制造资本按有据存量/业务寿命及完整受益者覆盖一次，不作免费复用或每出场新整套，实际运行清洁/维修/改装另列。各材料/废物实际千克乘一次制作/复用份额除D，完整供应商制作/废物阶段替代自有已含投入一次。未知去向/组成仍缺口。 | cp_materials; cp_content; cp_function | 每参考流具体投入/废物千克 | `ebu-tech3367-2014` |
| `calc_energy` | 实际交流电行及全部日历池 | E_window为互斥实测千瓦时之和或实测平均瓦乘实际小时/1000之和，含所分照明/信息设备/制冷/闲置/供电损耗。分开B分配前历史源能量、完整群组资源，或有桥的同W吞吐当期能量，不用仅当期计量除多期D。各完整日历池p，a_p=所选有据权重/全部受益者加其他加未完成/剩余权重之和，全部a之和=1，固定基线在D前入。q=各E_p乘a_p之和/D，不重复源/内容或设施/PUE/发电机/供应商因子，不用铭牌或EBU节能作实测功率。 | cp_energy; cp_content; cp_function | 每参考流千瓦时 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_suppliers` | 原生合同业务行 | 用实际兼容原生q：指定平方米乘预留小时、实际餐份、实际客房夜、验收/失败视觉效果帧工作及混音分钟、指定虚拟处理器容量乘预留小时、GB乘真实供应商月比例、实际协议层GB、链路预留小时/质量。q_attributed=q乘一次匹配份额/D，变量使用为零仍保留实际固定预留。完整链路/包或有据互斥固定容量及变量流量资源组件，不两者完整生命周期。不得仅单位标签转换异质原生功能。完整供应商生命周期仅替代一次已含自有资本/能量/公用工程/运输/寿命终结，实际履约/质量独立具证。 广播原生频道小时=指定预留频道乘实际小时，卫星MHz小时=指定预留带宽MHz乘实际小时并具轨道/波束/覆盖/质量，不以容量作观众产出。完整供应商生命周期覆盖所分航天器制造/发射/运行/终末去向及地面馈送/天线/公用工程/寿命终结，或明确映射排除的自有地面阶段。缺发射/空间/地面范围阻断完整声明，不用通用载荷/发射因子或隐含每MHz换算。 实际频道小时=预留频道数乘实际小时，卫星MHz小时=指定预留MHz乘实际小时并具轨道/波束/质量。完整卫星生命周期含所分航天器制造/发射/在轨/终末去向及地面馈送/天线/能量/寿命终结或映射排除自有阶段，缺阶段明确，不推发射因子。GB流量、小时链路预留及实体设备件数为不同量，完整供应商或互斥固定变量组件，不两次完整生命周期。 | cp_suppliers; cp_function | 每参考流原生供应商数量 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_transport` | 团队及阶段匹配资产物流 | 实际原生旅客公里=人数乘路线公里及舱等/目的份额之和，车辆公里=真实路线公里乘车辆/目的份额之和，不将完整车辆业务再乘旅客。初始资本部署Q_initial乘关联存量/群组T/L乘一次资源份额，匹配模型回收随该资产寿命终结基准，或实际去向模式下真实有日期回收事件。相关窗口实际制作/团队/外景/维修行程直接入，不再摊销。完整运输生命周期与自有车辆/燃料排除重叠，历史源行程在内容复用前入B。所分互斥阶段之和仅除D一次。 匹配业务窗口实际家庭特定按次激活、修正及支持访问为直接运行出行，不作再次摊销的初始资本部署；任何基本连接贡献仅分底层资源池一次。 | cp_transport; cp_assets; cp_retirement; cp_function | 每参考流原生出行/物流 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| `calc_utilities` | 供热；天然气；柴油；燃烧二氧化碳 | 消耗燃料=期初加实际外部收入减期末减其他有据转移减燃前泄漏和报废量，匹配发电机/车辆/锅炉实际范围，q_fuel=(归属进料千克+归属燃前损失千克)/D，q_heat=实际MJ乘份额/D。原燃料体积按有据实际密度>0转千克一次。combustion_co2 采用直接实测的净化石 CO2，或用混合净烟气 CO2 质量乘有据的净排放化石份额（0 至 1），不得以燃料混配比代替。也可对燃烧进料扣除保留碳及其他碳物种后，将实际氧化为 CO2 的化石碳千克数乘 44/12，再扣一次对应的化石 CO2 捕集量。净实测量不得再扣捕集量。生物源 CO2 单列。各股净排放只归属一次，归属量之和只除以 D 一次。44/12为化学质量计量不是EBU/ITU因子。其他实际气体/颗粒须独立排放/介质卡，未知不为零。排除完整供应商内含燃料/热量，不作通用发电效率。 各项按同一批次和质量基准互斥记录。燃烧因子仅适用于实际进入燃烧设备的燃料，按仪表核对。供应量含进料及燃前损失，已记供应负担不再计入。按实际去向另记泄漏或废物。实测排放与因子法择一。 | cp_utilities; cp_function | 每参考流具体千克/MJ交换 | `ebu-tech3367-2014` |
| `calc_water` | 非冷却自来水；生活废水；非冷却水蒸气 | 各互斥非冷却子系统全部存量/投入/输出项用共同水组分千克。原生溶液千克乘有据有限f_water[0,1]一次，或原生立方米乘实际有限正密度rho千克每立方米再乘f_water一次，原生千克不再按rho转换。期初水组分加全部外部水组分投入=期末加外送处理废水含水加实际向空气蒸气加材料/食品/产品/废物/库存内含水及其他实际转移/指定介质直接释放。内部复用相抵，材料/食品/库存带水为转移，除实际向空气释放外不是蒸发。未知残差不作蒸气/零/淡水。送处理废水输出保留原生完整溶液千克，不仅水组分或假定全部入口水；自来水原生量保留。全部量有限非负，负/不闭合平衡或未知单位/介质阻断完整性。实际互斥原生交换分配一次再/D；calc_water。 | cp_water; cp_function | 每参考流具体水/溶液千克 | `ebu-tech3367-2014` |
| `calc_cooling` | 冷却水及R134a行 | 冷却水组分千克：期初加外部补水/其他实际投入=期末加外送处理排污所含水加蒸气加液态飘水加指定介质直接释放加其他实际输出，内部复用相抵。原立方米按有据有限正实际密度转溶液千克一次，再按有据[0,1]分数转水组分千克，废物转移为完整溶液千克，污染物另列。整体R134a设备加储存库存：期初加外部散装加内含流入=期末加内含带出加单独回收可用产品加废物加实际空气损失加其他有据出口。设备LCI工厂预充仅内含库存，不再散装采购，仍随设备带出气体不可另作单独回收产品/废物。内部回收相抵，含未获准/意外释放。缺量/介质/未闭合负损失为未解决，不默认零。各不同实际交换乘一次份额/D。 各水项全部用共同水组分千克：原生溶液千克乘有限有据f_water[0,1]，或体积立方米乘实际有限正rho乘f_water一次，含存量/排污/输出；原生千克不重复转，外送处理输出完整原生溶液千克。材料/食品/产品/废物/库存带水均为转移，不是蒸气；未知残差绝非蒸发/零/默认介质。 | cp_cooling; cp_function | 每参考流具体水/化学品千克交换 | `ebu-tech3367-2014`; `epa-refrigerant-2020` |
| `calc_retirement` | 全部退役资产行 | 原生存量质量：实际件数乘实测配置特定千克每件、实体电缆米乘实测千克每米、原生钢/混凝土/蓄电池千克直接，或实测净外送称重，不相加这些备选桥。含实际总成/皮重/体系。模型生命周期寿命终结Q_waste=各存量质量乘观测在役日历T_j/L_j乘具体外送处理去向分数乘资源份额之和，或实际期间模式真实有日期净处置事件千克乘一致所分份额且匹配制造/使用历史。同一资产/阶段模型及实际处置绝不叠加，失败/复用/保留/未知去向核对，完整总成及拆下部件互斥。回收运输随同模式。历史源寿命终结在内容份额前入B，q=所分千克/D一次。 | cp_retirement; cp_assets; cp_function | 每参考流具体废物千克 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | 证据 |
| --- | --- | --- | --- |
| `quality_capability` | 指定节目实际家庭能力，非付费/观看 | 保留完整模拟/数字有线/卫星/无线按次类别及真实额外费用/指定节目语境。举证匹配排期或有限窗全期实际家庭可接收/解密/观看能力、权益/版本/范围/质量/端点及必需支持。付费/预付未来许可/元数据/传输字节非履约，不推断观看。窗口真实日历/时区/夏令时，异质期限/质量分层。 | 实际合同、交付/解密/质检/中断/支持及端点证据 |
| `quality_temporal` | 真实终局群组、支持及历史 | 完整全部成员群组资源匹配自身已履约D及实际必需支持闭合，全部失败/退款/取消/重试资源保留。截止/开放/未知/预测仍部分/情景，完整供应商LCI非实际履约。同W均值仅W的D且具在制/历史/后续支持桥。真实Y_c完整B先有限复用，不裁当前交付窗。 | 有日期全部成员结果/支持及历史制作台账 |
| `quality_balances` | 守恒基线池及原生实体流 | 全部基本/附加/按次/其他/未完成/剩余日历及内容份额在D前核对。原生GB/小时/设备交换匹配确切卡/计算，供应商发射/空间/地面缺口明确，完整与自有阶段一次。存量/日历寿命/质量/寿命终结模式核对。全部水项共同组分千克、具证分数及一次转换，送处理输出完整溶液，库存/材料转移非蒸气。整体制冷剂库存及全部实际释放可追溯，未知/负/未闭合缺口阻断完整性。 | 经校准实体/原生单位、完整池及供应商阶段记录 |
| `quality_identity` | 身份/来源适用性及不确定性 | 官方直读名称/属性/组/单位及确切本地复用收据仅支持兼容身份，不建立按次最终产品身份、新在线认证或科学审批。UN含义、ETSI条件数字元数据、ITU信息生命周期、EBU仅制作及EPA库存语境有限，实际记录及自拟公式分开，实测/建模/抽样/不存在/缺失披露，不通用能耗/质量/寿命/观看因子。 | 确切官方原始响应及限定原文/前景证据 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_function` | 固定按次业务及实际能力 | 要求固定1Item(s)，一种指定同质实际排期节目或有限窗家庭能力画像、额外费用/权益/节目/版本/质量/端点/期限及必需义务。D为已履约能力，不是付费/未来权益/订单/元数据/GB/频道或仅家庭数，亦非实际完成观看。不同画像/期限/原生功能不无条件转换。实际未使用但完整供应能力具证可纳入，失败/部分/仅退款非成功。 | `unsd-cpc3-2025`; `etsi-en300468-2025` |
| `validate_history` | 全部成员生命周期、完整日历及来源清单 | 完整C全部真实成员终局/必需实际支持闭合且完整生命周期N及自身D，或标部分同W的N/D及在制/历史/后续支持桥。截止/预测/LCI非履约事实。真实历史创作Y_c/B及实体来源资产先于有限真实复用，不按每次服务重创。完整请求前/间持有/闲置/预留池跨基本/附加/按次/全部其他/剩余守恒且D前一次，不想象未来产出。 | `itu-l1410-2024` |
| `validate_finite` | 各数量、份额及分母 | 全部实际原始N/资源/存量数量有限非负，全部份额/f_water/去向/碳分数有限[0,1]且完整总量守恒。各实际使用的正归一化/采集件数N_c、D、有效寿命L、分配总量、密度rho、转换除数、千克每件/米因子及实际窗口/日历时长除数有限严格正。空存量/窗口交集T可0，绝非正除数。零产出留清单，不零强度。缺失/非有限/负/不闭合平衡、零/负除数或无支撑单位/功能桥阻断相关完整声明并须审查，不编默认。 | `itu-l1410-2024` |
| `validate_physical` | 供应商、日历资产及实际释放 | 原生量/卡/协议/计算一致，完整供应商与自有生命周期阶段一次，含卫星制造/发射/空间终末/地面/能量或明确缺口。观测存量/寿命/原生质量桥及同资产模型寿命终结与实际处置绝不叠加。各平衡项共同水组分千克，原生千克乘f_water或立方米乘rho乘f_water一次，原生废水外送输出完整溶液千克；材料/食品/产品/废物/库存带水为转移，仅实际向空气蒸气为蒸发。整体R134a内含预充为库存非重复采购，带充设备输出不单独回收产品/废物，内部转移相抵。纳入实际意外/未获准释放，未知介质/量/残差不淡水/零/蒸气，负/不闭合平衡不通过相关完整性。 | `itu-l1410-2024`; `epa-refrigerant-2020` |
| verify_fuel_draw | natural_gas; production_diesel | 本 PCR 自定校验规则。分别按统一质量口径核对天然气和柴油的库存变动、供应、燃烧进料及燃前损失。不得跨燃料抵销差额，未解释的差额保留为未解决。 |  |
| verify_fossil_origin | combustion_co2 | 按本 PCR 的 calc_utilities 校验。不得将未分源的混合 CO2 全部计为化石排放，缺少来源依据时化石排放量保留为未解决。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 实际家庭指定节目按次能力归因数据，一种声明同质排期或有限窗画像 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 匹配节目/版本/权益/范围/额外费用/家庭端点、实际质量/期限/闭合及原生资源/来源/共享池边界，排期及有限窗群组分开 |
| excluded_use | 付费/预付授权/元数据/名义容量作实际业务、推断实际观看、替代完整基本/附加套餐、无条件期限/画像/路线等效或通用每观看/GB/小时能耗/质量/寿命因子 |
| required_metadata | 全部参考限定及能力/质检/中断/实际支持/终局记录、真实日历及D/P/W/C/跨期、历史Y_c/B/有限复用、全部日历基本/附加/按次池/剩余、原生供应商阶段/空间/地面缺口及实体存量/寿命/质量/去向/平衡 |
| required_quality_disclosure | 实际实测/建模/抽样能力及部分/开放/失败结果、不推观看、完整供应商资源非履约证据、历史内容/完整基线及UUID/原生实体缺口、资产模型寿命终结与实际支持分开 |
| update_trigger | 节目/版本/权益/范围/额外费用/画像/期限/日历/质量/端点/支持、路线/供应商/来源/复用/共享分配、观测存量/寿命/质量/去向或水/化学变化 |

## 11. 数据源

| 来源标识 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes,30June2025,PDF444–445,8461–84634. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整家庭指定节目额外费用按次含义、模拟/数字有线/卫星/无线父类语境及相邻类别，不作实际接入/观看证明或数量因子 |
| etsi-en300468-2025 | standard | ETSI EN300468 V1.19.1(2025-02),§1 PDF10;§3.1 PDF14/16;§4 PDF20–21;§5.2.2 opening PDF30. https://www.etsi.org/deliver/etsi_en/300400_300499/300468/01.19.01_60/en_300468v011901p.pdf | 仅条件DVB SI/业务/节目包/条件接入/交付系统及PSI/CAT/PMT/BAT/SDT/EIT元数据语境，不定义UN基本/附加/按次边界或证明实际能力/观看、全路线符合或能耗/寿命/质量，自拟按次画像须真实证据 |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),§§7.2.2.4,7.2.3.5,7.3.2.3,7.3.3.1,7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 仅限定信息设备/网络/业务生命周期/情景/日历及共享资源分配语境，不作通用按次/卫星因子或实际能力/支持履约，完整历史/群组/池/原生实体公式自拟 |
| ebu-tech3367-2014 | official_guidance | EBU Tech3367 Sustainable Production–Overview,November2014,Scope/glossary and§§1–3.1 PDF5–8. https://tech.ebu.ch/docs/tech/tech3367.pdf | 仅条件实际来源广播/电视制作活动/资源/监测，明确排除播送/分发，不采旧排放/节能/车辆/照明/寿命/纸案例作通用因子 |
| epa-refrigerant-2020 | official_guidance | U.S.EPA Direct Fugitive Emissions from Refrigeration,Air Conditioning,Fire Suppression,and Industrial Gases,December2020,§§2.3,3.3. https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | 仅化学库存/收入/转出记录语境，内含预充/带出/回收及水组分公式自拟，不采用默认泄漏/全球变暖潜势 |
