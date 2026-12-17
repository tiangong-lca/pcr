---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.other-human-health-services-n-e-c
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 其他未另分类人类健康服务

## 1. 范围与适用性

本类为其他未另分类辅助医疗人类健康服务的剩余类别，由医生之外合格从业者提供。UN完整示例为针灸、芳香疗法、言语治疗、顺势疗法和营养治疗，其后为“等”；这些是示例，不是五种可互换临床产品或封闭品牌清单。其他实际功能须有记录的人类健康/辅助医疗目的、合格非医师责任，并审核无更具体类别适用。仅商业健康/养生标签不足。跨供应方及品牌覆盖实际对象身体/功能需求、年龄、任务、强度、时长及适合场所/渠道，不缩为某一疗法或型号。[unsd-cpc3-2025]

排除医师医疗咨询/诊断/治疗（93121/93122）、牙科（93123）、医院住院服务（9311）、分娩及相关服务（93191）、护理（93192）、理疗/作业疗法（93193）、救护运输（93194）、医学实验室（93195）、诊断影像（93196）、血液/精子/器官库（93197）、社会/住宿照护、教育/语言教学、无合格健康功能的健身/运动/美容及商品销售。实际服务按具体功能分类，不因非医师提供或同场所就自动归93199。混合功能/供应阶段拆分，边界未解决保留待审。以健康功能为目的的言语治疗不等于普通语言教学，营养治疗不等于食品/补充品零售或一般健身建议。

统计纳入及本LCA方法不背书安全、有效性、专业资质或临床等价。计实际服务提供，不计所宣称健康改善。任何疗法、顺势稀释、低材料用量或较低足迹都不意味着治疗价值，也不允许给避免常规医疗信用。保留来源特定证据限制；清单不替代临床证据或安全审核。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.other-human-health-services-n-e-c |
| classification_refs | CPC 3.0: 9 社区、社会和个人服务 > 93 人类健康和社会照护服务 > 931 人类健康服务 > 9319 其他人类健康服务 > 93199 其他未另分类人类健康服务 |
| covered_products | 实际合格非医师剩余辅助医疗F分层，含全部UN示例 |
| excluded_products | 具体9311/93121–23/93191–97功能；社会照护；教育/健身；仅商品销售 |
| representative_product | 一个定义的实际功能/需求/疗法服务单次或有界疗程F |
| production_route | 合格评估/适用 > 实际选定任务/沟通 > 记录交付终点及实际随访 |
| market_state | 已提供合格服务，不是核验治愈或另一疗法替代品 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 准确选定F：实际疗法/功能、身体/沟通/营养或其他功能需求、任务及交付范围 |
| How much | 1 Item(s)，一个实际完成规定F单次或明确有界疗程；不同疗法/功能/需求不可互换 |
| How well | 合格非医师责任；对象/功能基线及需求/严重度；所需与交付任务质量/程度、安全约束及声明临床证据限制 |
| How long or cycle | 实际单次时长或完整定义疗程起终点、计划/交付单次/任务及随访；W/跨供应方边界明确 |
| reference_flow_link | reference_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 有限定剩余辅助医疗人类健康服务单位 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | F疗法/功能及剩余类别理由; 对象身体/功能需求/基线; 资质/供应角色; 任务/强度/实际质量/时长; 单次/疗程/终止范围; 渠道/地点; 完成/部分/失败; 安全/证据限制; W/N_F; 材料/供应R/阶段; 资产; 出行/数字/废物及不确定性 |

全部适用限定随包交付。参考服务产品UUID未确认并留空；已核验数量属性/单位组只计定义F，不代表产品身份或临床等价。会话分钟、消息、参与人、症状变化或商品销售不自动为一个完成服务。远程评估/建议是独立实际功能，不因有视频连接就把实体任务计为远程完成。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| service_count | reference_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | N_F>0计同一F去重实际履行任务/评估/沟通终点，不计疗效、治愈或避免医疗。记录实际时长、任务程度、对象需求及供应资质；无资格或功能适用未解决不得默接受。 |
| session_course | reference_service | 定义功能数量及实际时长 | Item(s) | 单次与有界疗程分层独立，临床/行政完成或终止及实际计划/交付任务明确。疗程不是假定单次数；完整疗程清单须关联跨窗口全部阶段/资源。团队成员、重复消息、随访副本和行政预约不重复完整产出。 |
| energy_unit | service_power | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 实测交流kWh乘3.6=MJ一次；通用流不指定供应商、电压、地域或能源组合。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 记录实际人类功能需求及合格非医师责任、剩余类别审核及选定F |
| starting_condition_role | 服务入口，不证明治疗价值，也不用于省略上游资源 |
| product_classification_scope | CPC 3.0 93199 |
| recursive_input_rule | 按准确F或材料/功能/原生单位/质量及阶段约束购入健康/数字/运输/洗涤/资产模块；保留上游清单，在核验模块停递归并去重 |
| upstream_dataset_requirement | 实际配方/材料、公用工程、设备/场所、出行/数字/洗涤及废物来源匹配，具有正原生R及阶段覆盖 |
| disclosure | 剩余适用；疗法及证据限制；单次/疗程/渠道/任务；供应阶段及共享容量；实际材料/归趋；失败/备用；库存/资产历史；身份缺口 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| sb_scope | delivery | 全部五种UN示例保持类别输入：针灸、芳香疗法、言语治疗、顺势疗法、营养治疗。实际数据集须定义具体功能/需求，不用通用养生/治疗平均。即使供应任务重叠，医师诊断、护理、理疗及其他具体类别仍独立；普通教育/运动、自行商品使用及零售不作合格F产出。 | `unsd-cpc3-2025` |
| sb_actual_resources | all inventory rows | 纳入实际评估/准备、交付任务/接触、所需卫生、设备/场所寿命、记录/随访、出行/数字支持、洗涤及废物责任。卡为最小条件资源集合，不是某疗法处方或穷尽清单。每种实际其他配方、载体、食物、织物寿命供应、设备、能源/燃料/制冷剂、包装、废物及基本物质分别增补，不用通用制剂/医疗用品/废物选择器。顾客自供投入不因从业者未购而归零。 | `ghg-product-2011`; `who-waste-2024` |
| sb_absence | all inventory rows | 仅有据物理缺席才可not_applicable。适用测量/身份缺失、油/材料归趋不确定或服务质量未知均为缺口，不是零。实际冷却/燃料/现场生产纳入时须建立准确物质及原生库存/充注/碳/能量/归趋桥接，区分内部回收/转移及供应已含阶段；补充量或产品使用不证明空气释放。 | `ghg-product-2011` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| support | 服务支持 | conditional | 选定F实际路径 | foreground | 1 Item(s) |
| tasks | 实际辅助医疗任务 | conditional | 选定F实际路径 | foreground | 1 Item(s) |
| digital | 实际远程接触 | conditional | 选定F实际路径 | foreground | 1 Item(s) |
| delivery | 合格剩余健康服务 | required | 选定F实际路径 | foreground | 1 Item(s) |
| waste | 实际材料归趋 | conditional | 选定F实际路径 | foreground | 1 Item(s) |

### 过程：服务支持 (`support`)

#### 输入

##### 产品流

###### 电力，交流电 (`service_power`)

实际场所、任务设备、通风及数字/充电负荷；共用/供应已含负荷剔除一次。

- 选定流: 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位: 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_service_power`
- 来源: `ghg-product-2011`

###### 饮用自来水 (`water`)

仅实际任务/洗手/归属清洁用水，不默认全部住所/设施用水。

- 选定流: 饮用自来水
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_water`
- 来源: `ghg-product-2011`

###### 棉毛巾洗涤服务 (`laundry`)

仅实际干棉毛巾洗涤循环；毛巾供应/寿命若在范围内为额外独立有据材料服务，洗涤不自动涵盖。

- 选定流: 棉毛巾洗涤服务
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_laundry`
- 来源: `ghg-product-2011`

###### 辅助医疗服务场所使用服务 (`building`)

实际可归属诊所/家庭/服务房间，不因同场所就计全部住宿或教育/运动设施负担。

- 选定流: 辅助医疗服务场所使用服务
- 流属性/单位: 面积时间 / m2*year
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_building`
- 来源: `ghg-product-2011`

### 过程：实际辅助医疗任务 (`tasks`)

#### 输入

##### 产品流

###### 乙醇基手消毒溶液 (`handrub`)

仅实际配方；记录具体浓度/组成，不是通用治疗配方。

- 选定流: 乙醇基手消毒溶液
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_handrub`
- 来源: `who-waste-2024`

###### 不锈钢针灸针 (`acupuncture_needle`)

仅实际实心针灸针路径；不是皮下注射针，也不规定每次针数。

- 选定流: 不锈钢针灸针
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_acupuncture_needle`
- 来源: `nccih-acupuncture`

###### 棉纱布拭子 (`swab`)

仅实际接触/清洁拭子；其他材料、所载溶液或包装分别表示。

- 选定流: 棉纱布拭子
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_swab`
- 来源: `who-waste-2024`

###### 丁腈检查手套 (`glove`)

仅实际防护使用；不假定各疗法/每次手套数。

- 选定流: 丁腈检查手套
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_glove`
- 来源: `who-waste-2024`

###### 狭叶薰衣草精油 (`lavender_oil`)

仅实际使用时的条件物理芳香疗法资源示例；不推荐物种、适应证或剂量。其他实际精油/载体/配方产品各自建行。

- 选定流: 狭叶薰衣草精油
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_lavender_oil`
- 来源: `ghg-product-2011`

###### 未涂布印刷纸 (`paper`)

选定健康服务内实际功能评估/练习或营养建议材料，不作一般教育产出。

- 选定流: 未涂布印刷纸
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_paper`
- 来源: `ghg-product-2011`

###### 平板电脑使用服务 (`tablet`)

仅实际使用的评估/沟通/身体支撑资产；其他设备种类分开。

- 选定流: 平板电脑使用服务
- 流属性/单位: 设备时间 / device*h
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_tablet`
- 来源: `ghg-product-2011`

###### 成人体重秤使用服务 (`scale`)

仅实际使用的评估/沟通/身体支撑资产；其他设备种类分开。

- 选定流: 成人体重秤使用服务
- 流属性/单位: 设备时间 / device*h
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_scale`
- 来源: `ghg-product-2011`

###### 可调式治疗床使用服务 (`couch`)

仅实际使用的评估/沟通/身体支撑资产；其他设备种类分开。

- 选定流: 可调式治疗床使用服务
- 流属性/单位: 设备时间 / device*h
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_couch`
- 来源: `ghg-product-2011`

### 过程：实际远程接触 (`digital`)

#### 输入

##### 产品流

###### 视频咨询传输服务 (`video`)

仅实际合格远程评估/建议/治疗沟通；视频分钟是原生资源，不证明实体干预在远程发生。

- 选定流: 视频咨询传输服务
- 流属性/单位: 会话时间 / session*min
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_video`
- 来源: `ghg-product-2011`

### 过程：合格剩余健康服务 (`delivery`)

#### 输入

##### 产品流

###### 健康从业者道路运输服务 (`travel`)

实际服务从业者出行、失败出诊及归属返程/空驶；声明F边界含患者出行时另计。

- 选定流: 健康从业者道路运输服务
- 流属性/单位: 车辆距离 / vehicle*km
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_travel`
- 来源: `ghg-product-2011`

#### 输出

##### 产品流

###### 有限定剩余辅助医疗人类健康服务单位 (`reference_service`)

一个明确选定剩余类别F功能/需求/任务/质量/时长分层；原始产出N_F，归一N_F/N_F=1 Item(s)，不是临床成功。

- 选定流: 有限定剩余辅助医疗人类健康服务单位
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_reference_service`
- 来源: `unsd-cpc3-2025`

### 过程：实际材料归趋 (`waste`)

#### 输出

##### 废物流

###### 使用后不锈钢针灸针 (`needle_waste`)

仅实际报废锐器；针柄/导管/容器材料及残液有独立身份。

- 选定流: 使用后不锈钢针灸针
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_needle_waste`
- 来源: `who-waste-2024`

###### 感染性废棉纱布拭子 (`swab_waste`)

仅实际感染性分类；非感染性或化学污染拭子为独立实际流。

- 选定流: 感染性废棉纱布拭子
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_swab_waste`
- 来源: `who-waste-2024`

###### 废狭叶薰衣草精油 (`oil_waste`)

仅实际单独收集油残余；拭子所含油、混入载体或释放成分须独立实测组成/归趋，不另复制本原油废物。

- 选定流: 废狭叶薰衣草精油
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_oil_waste`
- 来源: `who-waste-2024`

###### 废未涂布纸 (`paper_waste`)

实际材料特定废张/使用后纸；保密处置及涂层/其他聚合物另行披露。

- 选定流: 废未涂布纸
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_paper_waste`
- 来源: `who-waste-2024`

###### 辅助医疗任务清洗废水 (`wastewater`)

实际可归属清洗流；收集油/化学废物及固体滞留液不默作为入网排放。

- 选定流: 辅助医疗任务清洗废水
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_wastewater`
- 来源: `who-waste-2024`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| alloc_physical | all inventory rows | 优先拆分/直接计量；仅未分配剩余池按有据因果份额分配一次。共用场所、人员时间、团体会话及设备须有实际功能/负荷/容量责任，不假定治疗价值相等。人员时间是驱动记录，不自动是完成对象服务数或基本排放。 | `ghg-product-2011` |
| alloc_overlap | all inventory rows | 同阶段供应服务包与拆分资源互斥。实际联合/团体任务及容量只分配一次；重复参与者、供应方或报告/沟通副本不另造整次服务。经济回退须证明物理驱动不适用并作敏感性分析。宣称治愈、症状变化、避免医疗、减少访视或替代疗法，无独立匹配证据及明确审核研究模型时不给信用；本PCR不提供该默认。 | `ghg-product-2011` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service_power | support | service_power | 实测原生记录及明确桥接 | 交流表kWh；设备与支持/待机；直接F/池；d/H；充电边界；实际供应；quantity_state；直接F/全用户池及d/H；实际供应R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | 计量及活动日志；calc_power；电池/直流须实际交流充电桥接 | MJ | 逐事件/批次/计量区间；核对W | W=[t0,t1) | 声明实际F及供应方/系统阶段 | 每参考流 | 身份/单位/库存/寿命轨迹；阶段重叠；实际质量及不确定残差 |
| cp_water | support | water | 实测原生记录及明确桥接 | 计量/收集体积；实际条件rho；任务；直接F或全用户池；非排水/滞留液；quantity_state；直接F/全用户池及d/H；实际供应R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | 测质量或体积乘密度；calc_water | kg | 逐事件/批次/计量区间；核对W | W=[t0,t1) | 声明实际F及供应方/系统阶段 | 每参考流 | 身份/单位/库存/寿命轨迹；阶段重叠；实际质量及不确定残差 |
| cp_handrub | tasks | handrub | 实测原生记录及明确桥接 | 配方/批号；期初末未用库存；接收/退回/转移；实际使用/废弃体积；rho；quantity_state；直接F/全用户池及d/H；实际供应R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_stock；成品溶液质量与有效乙醇及包装分开 | kg | 逐事件/批次/计量区间；核对W | W=[t0,t1) | 声明实际F及供应方/系统阶段 | 每参考流 | 身份/单位/库存/寿命轨迹；阶段重叠；实际质量及不确定残差 |
| cp_acupuncture_needle | tasks | acupuncture_needle | 实测原生记录及明确桥接 | 实际无菌针规格；仅钢单件质量；新使用数；未用退回；供应商针柄/导管/包装阶段；处置轨迹；quantity_state；直接F/全用户池及d/H；实际供应R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | 数量及实测钢质量；calc_stock；保留实际标示一次性状态，不假定复用节省 | kg | 逐事件/批次/计量区间；核对W | W=[t0,t1) | 声明实际F及供应方/系统阶段 | 每参考流 | 身份/单位/库存/寿命轨迹；阶段重叠；实际质量及不确定残差 |
| cp_swab | tasks | swab | 实测原生记录及明确桥接 | 使用数；干棉单件质量；库存/退回；润湿液；污染/去向；quantity_state；直接F/全用户池及d/H；实际供应R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_stock；干材料、实际液体及供应灭菌范围明确 | kg | 逐事件/批次/计量区间；核对W | W=[t0,t1) | 声明实际F及供应方/系统阶段 | 每参考流 | 身份/单位/库存/寿命轨迹；阶段重叠；实际质量及不确定残差 |
| cp_glove | tasks | glove | 实测原生记录及明确桥接 | 使用/退回数；干丁腈质量；库存；污染；实际任务；quantity_state；直接F/全用户池及d/H；实际供应R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_stock配合实测单件质量及实际任务关联 | kg | 逐事件/批次/计量区间；核对W | W=[t0,t1) | 声明实际F及供应方/系统阶段 | 每参考流 | 身份/单位/库存/寿命轨迹；阶段重叠；实际质量及不确定残差 |
| cp_lavender_oil | tasks | lavender_oil | 实测原生记录及明确桥接 | 物种/部位/提取/产品组成；批次库存；实际消耗体积/rho；施用/回收/废弃/滞留质量；使用路径；quantity_state；直接F/全用户池及d/H；实际供应R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_stock/calc_oil_fate；不是精油混合物选择器，不自动按整油空气排放 | kg | 逐事件/批次/计量区间；核对W | W=[t0,t1) | 声明实际F及供应方/系统阶段 | 每参考流 | 身份/单位/库存/寿命轨迹；阶段重叠；实际质量及不确定残差 |
| cp_paper | tasks | paper | 实测原生记录及明确桥接 | 纸克重/尺寸/张数；使用与未用库存；对象/副本；废张；实际墨水/碳粉范围；quantity_state；直接F/全用户池及d/H；实际供应R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | 库存/称量；calc_stock；实际墨水/碳粉及各复合/部件分别增补 | kg | 逐事件/批次/计量区间；核对W | W=[t0,t1) | 声明实际F及供应方/系统阶段 | 每参考流 | 身份/单位/库存/寿命轨迹；阶段重叠；实际质量及不确定残差 |
| cp_tablet | tasks | tablet | 实测原生记录及明确桥接 | 资产；实际直接F时长或全用户使用/归属闲置池；H_life；容量；维护/退役；期初在用；历史；quantity_state；直接F/全用户池及d/H；实际供应R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | 实际使用及寿命账；calc_device；计合格健康服务使用，不按每访购新资产 | device*h | 逐事件/批次/计量区间；核对W | W=[t0,t1) | 声明实际F及供应方/系统阶段 | 每参考流 | 身份/单位/库存/寿命轨迹；阶段重叠；实际质量及不确定残差 |
| cp_scale | tasks | scale | 实测原生记录及明确桥接 | 资产；实际直接F时长或全用户使用/归属闲置池；H_life；容量；维护/退役；期初在用；历史；quantity_state；直接F/全用户池及d/H；实际供应R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | 实际使用及寿命账；calc_device；计合格健康服务使用，不按每访购新资产 | device*h | 逐事件/批次/计量区间；核对W | W=[t0,t1) | 声明实际F及供应方/系统阶段 | 每参考流 | 身份/单位/库存/寿命轨迹；阶段重叠；实际质量及不确定残差 |
| cp_couch | tasks | couch | 实测原生记录及明确桥接 | 资产；实际直接F时长或全用户使用/归属闲置池；H_life；容量；维护/退役；期初在用；历史；quantity_state；直接F/全用户池及d/H；实际供应R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | 实际使用及寿命账；calc_device；计合格健康服务使用，不按每访购新资产 | device*h | 逐事件/批次/计量区间；核对W | W=[t0,t1) | 声明实际F及供应方/系统阶段 | 每参考流 | 身份/单位/库存/寿命轨迹；阶段重叠；实际质量及不确定残差 |
| cp_laundry | support | laundry | 实测原生记录及明确桥接 | 逐实际循环干毛巾质量；供应阶段/单位/R；复用毛巾ID/寿命；洗涤剂/水/能源重叠；负载分配；quantity_state；直接F/全用户池及d/H；实际供应R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_laundry；洗涤服务包与现场水/化学品/能源展开互斥 | kg | 逐事件/批次/计量区间；核对W | W=[t0,t1) | 声明实际F及供应方/系统阶段 | 每参考流 | 身份/单位/库存/寿命轨迹；阶段重叠；实际质量及不确定残差 |
| cp_building | support | building | 实测原生记录及明确桥接 | A_all；寿命L；W重合y；直接F面积时间或全用户池；d/H；闲置/预留；建设/装修/维护/退役/历史；quantity_state；直接F/全用户池及d/H；实际供应R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_building；原生服务或展开寿命清单择一 | m2*year | 逐事件/批次/计量区间；核对W | W=[t0,t1) | 声明实际F及供应方/系统阶段 | 每参考流 | 身份/单位/库存/寿命轨迹；阶段重叠；实际质量及不确定残差 |
| cp_travel | delivery | travel | 实测原生记录及明确桥接 | 路线/路段/停靠ID；实际方式；km；多对象/任务；失败停靠；因果责任d/H；自营或外购阶段；quantity_state；直接F/全用户池及d/H；实际供应R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | 实际路线/调度日志；calc_transport；不假定每次一次驾车 | vehicle*km | 逐事件/批次/计量区间；核对W | W=[t0,t1) | 声明实际F及供应方/系统阶段 | 每参考流 | 身份/单位/库存/寿命轨迹；阶段重叠；实际质量及不确定残差 |
| cp_video | digital | video | 实测原生记录及明确桥接 | 实际会话/线程键；连接分钟；参与者/端点；重试/建立/闲置；供应参考范围；其他ICT阶段；quantity_state；直接F/全用户池及d/H；实际供应R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_digital；匹配实际供应单位/质量及端点覆盖；其他渠道/数据资源另增补 | session*min | 逐事件/批次/计量区间；核对W | W=[t0,t1) | 声明实际F及供应方/系统阶段 | 每参考流 | 身份/单位/库存/寿命轨迹；阶段重叠；实际质量及不确定残差 |
| cp_needle_waste | waste | needle_waste | 实测原生记录及明确桥接 | 使用数；实际钢净质量；容器皮重；污染；处理联单；quantity_state；直接F/全用户池及d/H；实际供应R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | 分类数量/称量；calc_waste；不推复用或处置信用 | kg | 逐事件/批次/计量区间；核对W | W=[t0,t1) | 声明实际F及供应方/系统阶段 | 每参考流 | 身份/单位/库存/寿命轨迹；阶段重叠；实际质量及不确定残差 |
| cp_swab_waste | waste | swab_waste | 实测原生记录及明确桥接 | 棉/滞留液净质量；毛重/皮重；污染；处理路线；quantity_state；直接F/全用户池及d/H；实际供应R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_waste；干湿质量及液体归属明确，不用通用医疗废物流 | kg | 逐事件/批次/计量区间；核对W | W=[t0,t1) | 声明实际F及供应方/系统阶段 | 每参考流 | 身份/单位/库存/寿命轨迹；阶段重叠；实际质量及不确定残差 |
| cp_oil_waste | waste | oil_waste | 实测原生记录及明确桥接 | 残余批次/组成；净质量；库存/转移/退回；材料滞留量；处理；quantity_state；直接F/全用户池及d/H；实际供应R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_oil_fate/calc_waste；不把全部施用油等同废物或排放 | kg | 逐事件/批次/计量区间；核对W | W=[t0,t1) | 声明实际F及供应方/系统阶段 | 每参考流 | 身份/单位/库存/寿命轨迹；阶段重叠；实际质量及不确定残差 |
| cp_paper_waste | waste | paper_waste | 实测原生记录及明确桥接 | 干纸kg；含水；墨/涂层；容器皮重；回收/处置单；quantity_state；直接F/全用户池及d/H；实际供应R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | 实测纸及去向；calc_waste；无自动替代生产信用 | kg | 逐事件/批次/计量区间；核对W | W=[t0,t1) | 声明实际F及供应方/系统阶段 | 每参考流 | 身份/单位/库存/寿命轨迹；阶段重叠；实际质量及不确定残差 |
| cp_wastewater | waste | wastewater | 实测原生记录及明确桥接 | 任务/清洁用水；实测排水；液体密度/组成；滞留/非排水口；储量变化；处理；quantity_state；直接F/全用户池及d/H；实际供应R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_liquid；任何基本污染物须独立物质/归趋/介质证据 | kg | 逐事件/批次/计量区间；核对W | W=[t0,t1) | 声明实际F及供应方/系统阶段 | 每参考流 | 身份/单位/库存/寿命轨迹；阶段重叠；实际质量及不确定残差 |
| cp_reference_service | delivery | reference_service | 实测原生记录及明确桥接 | 服务/疗程键；疗法/功能；身体或功能需求领域；资质；实际任务/质量/时长/渠道；完成/部分/失败；疗程边界；W | cp_service核验交付终点及相邻排除；不走健康标签、消息或症状改善捷径 | Item(s) | 逐事件/批次/计量区间；核对W | W=[t0,t1) | 声明实际F及供应方/系统阶段 | 原始产出N_F Item(s)；归一N_F/N_F=1 Item(s) | 身份/单位/库存/寿命轨迹；阶段重叠；实际质量及不确定残差 |
| cp_service | delivery | qualified_F_endpoint | 功能服务/疗程账 | F疗法/功能/需求及相邻排除理由；负责非医师资质；对象基线；任务/强度/质量/时长；实际渠道；单次/疗程/终止/部分/失败/转介；实际资源键；W | 按服务记录核验实际交付任务/评估/沟通；参与者/消息/副本去重；跨供应方/窗口追踪有界疗程全部资源 | Item(s) | 逐实际终点；疗程历史 | W and complete defined course where selected | 单一同质剩余合格F | N_F=实际完成已定义F单位数，不是改善或宣称避免照护 | 合格责任；实际需求/功能/时长；适用审核；安全/证据限制；未完成及不良事件记录 |

### 计算规则

以下为作者前景LCA操作方法，待科学审核。来源定义统计类别、方法/证据限制或通用服务LCA原则，不规定这些资源公式、临床配方或行业剂量/范围。所有输入有限；数量/时间非负；密度、单件质量、寿命及驱动/供应分母为正，并匹配实际F、配方、单位、系统及周期。未知适用性、归趋或换算为缺口，不是零。LCA数量不是疗法有效或安全证据。

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| native_state | all inventory rows | 声明pool_unallocated、cohort_attributed或per_F。互斥原始原生池采用X_attr=X_direct_F+(d/H)*X_shared_all，H>0、0<=d<=H且全用户份额和为1。直接或已归属设备/面积/运输/原生输出共享剩余为0，不再分配。per_F保留既往归属/归一证据，不再除N_F。采用含失败工作和归属闲置/待机的实际因果任务/负载/时间/空间驱动；仅数量份额不证明不同疗法或需求强度相同。 | 全部原生协议; cp_service | X_attr | `ghg-product-2011` |
| calc_power | service_power | E=(meter_end_kWh-meter_start_kWh)*3.6 MJ/kWh，核对重置/进出电及实际交流边界；直接F或互斥共享池只归属一次。电池/直流须实际充电/损失桥接，不假定100%效率。供应商已含/分表设备/织物/数字能源仅扣一次。 | cp_service_power | E_attr MJ | `ghg-product-2011` |
| calc_water | water | m=V_m3*rho_kg_per_m3，密度有限正有据且条件匹配，或直接质量。求直接F任务水或实测全用户池并只归属一次，保留储量/非排水使用。不在无因果驱动时从家庭总量推服务用水。 | cp_water | m_attr kg | `ghg-product-2011` |
| calc_stock | handrub, acupuncture_needle, swab, glove, lavender_oil, paper | 逐实际产品/配方/批次，Q_cons=期初未用量 opening_unused + 外部接收量 external_receipts - 期末未用量 closing_unused - 未用退回量 unused_returns - 外部转移量 external_transfers。核对使用+可归属废弃+有据损失，不计采购后仍未用。数量/长度乘实测正单位材料质量；溶液/油m_kg=V_mL/1000*rho_kg_per_L，rho>0且组成实际。有效成分或顺势稀释标记不是成品配方质量，也不证明零清单。实际顺势制剂/载体、芳香混合物、食品/营养份量、补充品或其他产品作为F供应/使用时，须识别每种准确实际配方及供应阶段，增补具体原子行，不用通用制剂/饮食/精油选择器。仅商品销售仍不作服务产出。产品、包装、活性组分、载体及实际废物范围分开，不重复供应已含阶段。 | 各实际库存/配方协议 | 原生消耗kg | `ghg-product-2011` |
| calc_oil_fate | lavender_oil, oil_waste | 对实际植物产品，从未用库存账消耗的油质量=单独收集废物+声明终点材料/对象所含油+过程内储量变化+独立有据组分释放/销毁+未在未用库存账扣除的有据过程边界转移。各项为同一声明边界/时间的互斥终端质量项，不将施用剂量再加其后续归趋，并保留实际组成。未知释放/归趋为缺口，不等于全部油入空气、零释放或默认VOC因子。混合载体/拭子/废物流须实际配方/组成及匹配处理，不重复原油废物。任何基本排放为独立识别组分及受纳介质，数量实测或有据。此处数量/浓度不推荐临床使用。 | cp_lavender_oil; cp_oil_waste; 实际组成/归趋证据 | 实际产品/组分质量平衡 | `ghg-product-2011` |
| calc_device | tablet, scale, couch | 全用户Q_device=(h_active_all+h_idle_all)*(d/H)，H>0；或直接F Q_device=h_active_F+h_idle_F，不额外乘份额，混合池互斥。结果为cohort_attributed device*h，含期初在用资产责任。有据H_life>0且驱动/闲置约定匹配时，展开B_attr=B_life*Q_device/H_life为原生服务q/R的替代，不并用或再次除寿命。全用户/全时期累计sum(Q_device/H_life)<=1且含归属闲置/提前退役终结至1。未知寿命须明确证据/不确定性情景并待审，不给默认寿命。保留原始份额/修订历史，变化时重估剩余份额。 | cp_tablet; cp_scale; cp_couch | Q_device device*h或B_attr | `ghg-product-2011` |
| calc_building | building | 全用户池Q_area=A_all*y_W*(d/H)，H>0；直接F Q_area=sum A_F*y_F，不再乘份额。完整资产A_all>0、实际/有据L>0时选择原生Q_area服务或B_attr=B_life*Q_area/(A_all*L)，不并用或再次除寿命。全用户/全时期累计份额<=1且终结至1，保留预留/闲置/提前退役责任及历史修订。未知寿命保持声明待审情景，无固定各疗法面积/寿命。 | cp_building | Q_area m2*year或B_attr | `ghg-product-2011` |
| calc_laundry | laundry | q_laundry=逐实际洗涤循环送洗干毛巾kg之和，匹配实际共用负载责任及供应R/干质量/阶段。织物制造/更换/退役不是洗涤：纳入时采用独立具体织物产品/寿命当量账，含期初在用毛巾及实际/有据全寿命使用，累计份额<=1并终结至1、未知寿命情景及修订保留；寿命归属后不再加实体新购和当期实体处置。完整织物/洗涤服务包与拆分寿命/洗涤阶段互斥。不假定每次毛巾或洗涤数。 | cp_laundry | q_attr干织物kg | `ghg-product-2011` |
| calc_transport | travel | q_vehicle_attr=sum_leg km_leg*a_legF，实际因果路线/停靠责任a_legF=d_legF/H_leg，H_leg>0且各受益份额和为1。保留多对象路线、实际方式、失败接触及归属返程/空驶；同停靠多任务/参与者不重复整趟。结果已归属F。完整外购运输q/R或自营车辆/燃料/能源/资本/排放展开逐路段阶段互斥。自营燃烧须实际燃料/组成/碳桥接及独立物质排放；不通过假定远程和实体干预等价推避免出行。 | cp_travel | q_attr vehicle*km | `ghg-product-2011` |
| calc_digital | video | q_session=实际与供应商匹配连接会话分钟和，关联参与者/端点；重试/建立/失败联系/备用资源按供应覆盖保留或另有据原生阶段。一次会话不按每参与者或流各计一单位。实际设备、网络、计算、存储及保留原生单位/R须匹配；其他渠道为独立实际交换，无默认字节/复制或消息至服务转换。结果状态明确；已per_F量不再除N_F。 | cp_video; cp_tablet | q_attr session*min | `ghg-product-2011` |
| calc_waste | needle_waste, swab_waste, oil_waste, paper_waste | Waste_i=gross_i - container_tare_i - nonselected_components_i（三项依次为毛重、容器皮重及非选定组分质量），或核验数量乘单件质量，污染/含水/组成及处理匹配。拭子滞留油/溶液在固液流间仅分一次。当期实体处置和寿命归属复用产品退役有独立账/视图，完整寿命处理和拆分处置不并加。每种实际锐器、金属/聚合物、临床/化学/普通废物、容器和包装部件有独立原子身份，无集合流或自动回收信用。 | 各具体废物协议 | 具体废物kg | `ghg-product-2011` |
| calc_liquid | wastewater | 实测清洗排水质量，或实际输入液质量和减材料滞留、单列收集油/化学废物、转移、储量变化及有据损失。各体积按各自状态/组成密度换算，不假定混液体积可加或油密度等于水。未知/负残差保持未解决；物质特定基本释放须实际数量/归趋/介质及独立行。供应商处理阶段不再重复作前景排放。 | cp_water; cp_handrub; cp_wastewater; cp_lavender_oil; cp_oil_waste | 排水kg | `ghg-product-2011` |
| supplier_scale | all inventory rows | 记录有限正供应原生R、U、实际功能/配方、质量/容量和覆盖阶段。q须匹配量纲及服务/材料语义；跨量纲转换须实际证据，否则待审。原始队列路径B_cohort=B_R*(X_attr/R)，B_perF=B_cohort/N_F一次。已per_F路径B_perF=B_R*(x_perF/R)，不再除N_F。同阶段两路互斥，不假定R为1，设备数/小时、kg、行程/km或疗法单位不互换。原生服务向量与替代展开寿命B_attr不相加。缩放前排除已含阶段重叠。 | 各实际供应商协议; quantity_state; N_F | B_perF | `ghg-product-2011` |
| normalize_service | all inventory rows | 对单一同质合格剩余类别F，N_F>0计实际完成定义交付终点，不计改善/安全/成功。有界疗程须声明完成/终止及实际计划与交付任务/单次、随访；完整疗程负担追踪跨窗口/供应方全部关联资源，不用固定单次倍数或年度资源/出院比。单次与疗程保持独立F结果。参考原始产出=N_F Item(s)，归一N_F/N_F=1 Item(s)，绝非字面量1/N_F。非参考原始队列X_attr/N_F一次；已per_F不变。失败/部分/取消、备用及实际不良事件/升级资源保留其责任，但不伪造完成F单位。 | cp_service; 全部原生协议 | 每个定义F的原生量 | `ghg-product-2011` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_function | reference_service | 保留疗法/功能需求、对象基线、实际任务/质量/时长及专业责任；不同疗法或渠道不因均计1就可比。临床安全/有效/等价须独立证据；统计纳入、低材料或稀释不是背书。 | `unsd-cpc3-2025`; `nccih-acupuncture`; `nccih-homeopathy` |
| dq_trace | all inventory rows | 按实际工作量/季节/病例组合代表性观察；披露样本量、身份/归趋未知、寿命/驱动情景、失败/不良事件及随访范围、估算和不确定性。不从标签推固定单次时长、疗程大小、针/油/制剂量或环境因子。保护对象隐私。 | `ghg-product-2011` |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_applicability | reference_service | 要求合格非医师责任、实际人类辅助医疗功能、无更具体类别及明确F需求/任务/质量/时长/渠道。健康/养生品牌、医生活动、零售或普通教学/健身不自动作剩余类产出。 | `unsd-cpc3-2025` |
| validate_pipeline | all inventory rows | 要求正N_F和实际任务完成、原始/已归属/per_F状态、一次物理份额、实际同量纲正供应R、一次归一及供应/资产/库存/废物阶段不重复。单次/疗程换算须实际历史，不套通用倍数。未解释/负材料平衡或未知适用路线仍阻断，不得截断残差或标为不适用（not_applicable）。 | `ghg-product-2011` |
| validate_identity | all inventory rows | 绑定UUID交接前按实际直读逐原子流核验身份、类型、正式本地名及属性单位链。参考产品按候选契约保持未解决，数量属性不替代身份。机械通过不确定身份完整、科学/临床批准或安全有效治疗。 | `ghg-product-2011` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 归因型同质剩余辅助医疗服务清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 适用/研究/身份审核后的匹配实际F资源建模 |
| excluded_use | 临床背书/处方；任意养生目录；治疗可互换；避免医疗信用；通用疗法足迹 |
| required_metadata | 全部限定；F/N_F/W；剩余理由；实际单次/疗程/渠道/任务；资质/证据限制；库存/资产/归趋；供应R/原生状态/阶段 |
| required_quality_disclosure | 安全/有效与清单分开；适用身份/数据/阶段缺失；未完成/不良/随访责任；情景/不确定性及可比限制 |
| update_trigger | 实际功能/资质/任务/需求/疗法/疗程/渠道、配方/设备/供应商、资产寿命、出行或归趋改变 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), PDF 509 (93199) and 506–510 neighbors. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整剩余类别、全部五种原文示例、合格非医师注释及相邻区别 |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), PDF 30, 33, 38, 44, 64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅通用服务单位/边界/分配；原生公式和资本/数字/出行/归趋选择为作者扩展 |
| who-waste-2024 | official_guidance | WHO Health-care waste (24 October 2024), Types of waste/Waste management. https://www.who.int/news-room/fact-sheets/detail/health-care-waste | 实际锐器/化学/其他废物分类及处理；不采用通用医疗数量范围 |
| nccih-acupuncture | official_guidance | NCCIH Acupuncture: Effectiveness and Safety, What is acupuncture?/Is acupuncture safe? https://www.nccih.nih.gov/health/acupuncture-effectiveness-and-safety | 实际针/电刺激方法示例及来源特定安全/证据边界，不是通用剂量/针数或比较疗效因子 |
| nccih-homeopathy | official_guidance | NCCIH Homeopathy, What is homeopathy?/effectiveness and safety sections. https://www.nccih.nih.gov/health/homeopathy | 不同物理配方/载体可能性、证据/安全限制及不从稀释推零材料或疗效；不采用配方或法规断言 |
