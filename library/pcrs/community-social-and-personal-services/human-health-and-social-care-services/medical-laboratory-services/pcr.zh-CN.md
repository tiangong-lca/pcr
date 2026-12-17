---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.medical-laboratory-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 医学实验室服务

## 1. 范围与适用性

本类别覆盖跨临床目的、样本基质、分析技术、机构及品牌的人类医学实验室分析检验。包括作为实验室服务实际提供的临床化学、血液学、免疫、微生物、分子/遗传、细胞/组织及其他医学检测，不是仅一种PCR分析、分析物、平台或制造商的规则。每研究选择同质分析服务F，含实际分析前处理、分析/技术审核及声明实验室报告范围。排除宠物及家畜实验室服务（83510/83520）、其他兽医/非人体检测、非医学工业/环境检测、诊断影像（93196）及影像解释、不含分析的独立采样、独立医师诊断咨询和完整患者诊疗路径。采集、运输及临床咨询明确纳入时可为可归属投入阶段，但不另增实验室产出。必要实验室技术解释/审核保留，独立供应医师临床咨询为不同功能。[unsd-cpc3-2025]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.medical-laboratory-services |
| classification_refs | CPC 3.0: 9 社区、社会和个人服务 > 93 人类健康和社会照护服务 > 931 人类健康服务 > 9319 其他人类健康服务 > 93195 医学实验室服务 |
| covered_products | 声明基质/方法/范围的全部合格人类医学实验室分析分层 |
| excluded_products | 83510/83520 兽医；非医学检验；独立采样/影像/临床咨询；整诊疗 |
| representative_product | 一个规定分析或固定panel医学实验室服务F |
| production_route | 申请/样本接收 > 实际预处理和含QC分析 > 授权技术报告及声明保留/处置 |
| market_state | 已交付合格实验室结果，不保证临床获益，也不是治疗单位 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | F：准确分析目标/固定panel、人类基质、方法/技术、前处理及报告/交付范围 |
| How much | 1 Item(s)：一个完成授权F服务，不是未限定样本、试管、运行、分析物结果数或报告页 |
| How well | 所需/交付分析质量及报告范围、基质适宜性、适用检测/定量/不确定性、温时/周转、QC接受及方法等价 |
| How long or cycle | 实际申请/样本/运行/报告区间及声明保留；W及跨窗口责任明确，不假定每批检数或保留时长 |
| reference_flow_link | reference_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 有限定人类医学实验室检测服务单位 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | F目标/panel及基质; 实际方法/前处理; 申请/交付/报告授权范围; 样本/分样/运行/结果/panel映射; 分析质量/周转; W/N_F; 接受/拒收/重测; QC/校准/空白/启动/过期分配; 运输/冷链/保留; 样本/化学品归趋; 供应商/原生R/阶段; 资产及不确定性 |

每份前景包须携带全部适用限定。参考产品流未解决且保持空值；已核验数量属性/单位组只计已定义F，绝不提供产品身份。须声明固定panel组成及实际完整分析物覆盖；多个报告值或报告版本不自动新增服务。不同方法/基质/临床功能保持独立F数据集或明确有据比较。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_service | reference_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | N_F>0计满足实际技术QC及授权交付终点的唯一完成申请F服务，与阳性/阴性/异常临床结果无关。量不足/拒收/无效样本或部分panel不是完整完成申请panel，部分工作另行披露。 |
| count_bridges | reference_service | 数量身份保持区别 | Item(s) | 保留患者/医嘱/样本/分样/运行/分析物/panel/报告键及实际映射。技术重复、QC或再发报告不另作产出。独立新临床意图申请服务须独立服务键，无固定通用样本至结果或panel至检测倍数。 |
| energy_unit | lab_power | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 实际实测交流kWh乘3.6=MJ一次；通用流不定义供电地域/电压/供应方/组合。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 声明人体检验申请及样本接收/采集责任；识别既往前处理和供应材料 |
| starting_condition_role | 分析服务入口，不用于将上游采集、采购、冷链或资本归零 |
| product_classification_scope | CPC 3.0 93195 |
| recursive_input_rule | 按准确F/基质/方法/原生单位/质量及阶段约束转送/购入实验室模块；保留上游清单并在核验模块停递归，不重复实验室产出 |
| upstream_dataset_requirement | 实际配方/材料/能水、设备/建筑、运输/冷链、数据及废物数据集须匹配有限正原生R |
| disclosure | 采样/报告/医生拆分；QC/失败负担；外购或内部水；运输/冷藏/保留范围；供应商/阶段重叠；样本归趋；额外实际气体/材料 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| sb_process | all inventory rows | 范围适用时纳入实际采集用品、接收/识别/拒收、运输、分样/前处理、分析、QC/校准/纠正重复、技术审核/报告、所需保留及最终样本/试剂/容器处理。分包阶段、病房采集及独立临床解释的边界责任须明确。 | `who-lqms-2011`; `unsd-cpc3-2025` |
| sb_examples | all inventory rows | 卡为最小具体条件示例，不是仅葡萄糖类别或通用试剂/分析配方。每种实际其他分析物/配方/质控/基质、分子试剂、培养/染色/固定剂、耗材/包装、能源、设备、废物及基本物质均独立增补专属协议和直读身份证据，不用复数医疗用品/试剂/废物选择器。 | `unsd-cpc3-2025`; `who-lqms-2011` |
| sb_cold_routes | refrigerator, courier, purchased_water | 记录实际冷链温度、持有时间、负载和能源，不对每样本假定冷链。实际设备/车辆使用制冷剂时，逐气体识别并增加独立外供来源制冷剂消耗、空气释放及实际回收/处理流，建立完整库存+设备充注账，含设备进出充注、内部回收、外部转移和内部销毁。补充量不等于泄漏；保留负/未解释残差，排除资产模块初装重叠，不编气体身份/因子。未知适用冷却数据为缺口。现场制水同样采用实际进水/能源/滤芯/浓水资源；内部产水不重复外部生产。 | `who-lqms-2011`; `ghg-product-2011` |
| sb_missing | all inventory rows | 仅有据物理缺席才可not_applicable。适用活动缺失、样本/试剂组成未知、供应不匹配或身份缺口绝不是零。实测强度低时仍须明确安全/质量要求；不将拒收检测、跳过QC或降低分析质量作为环境改善信用。 | `who-lqms-2011`; `ghg-product-2011` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| support | 实验室支持 | required | 选定F的实际路径 | foreground | 1 Item(s) |
| preanalytical | 样本前处理 | conditional | 选定F的实际路径 | foreground | 1 Item(s) |
| analysis | 分析及质控 | required | 选定F的实际路径 | foreground | 1 Item(s) |
| cold_chain | 运输及冷链 | conditional | 选定F的实际路径 | foreground | 1 Item(s) |
| reporting | 报告及数据 | required | 选定F的实际路径 | foreground | 1 Item(s) |
| waste | 样本及化学品归趋 | required | 选定F的实际路径 | foreground | 1 Item(s) |

### 过程：实验室支持 (`support`)

#### 输入

##### 产品流

###### 电力，交流电 (`lab_power`)

实际分析、预处理、冷藏、安全通风及信息/支持负荷；计量及供应商已含负荷不重叠。

- 选定流: 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位: 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_lab_power`
- 来源: `ghg-product-2011`

###### 实验室去离子水 (`purchased_water`)

仅外购水路径。内部纯化水为物理转移，不再加外部去离子水生产背景。

- 选定流: 实验室去离子水
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_purchased_water`
- 来源: `who-lqms-2011`

###### 次氯酸钠水溶液消毒剂 (`disinfectant`)

仅实际配方/路径；其他清洁剂各自单列。不规定临床浓度。

- 选定流: 次氯酸钠水溶液消毒剂
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_disinfectant`
- 来源: `who-waste-2024`

###### 丁腈检查手套 (`glove`)

仅实际实验室防护；其他防护材料/去向分别增补。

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

###### 医学实验室建筑使用服务 (`building`)

实际实验室、安全及支持空间；声明通风、清洁及寿命阶段供应重叠。

- 选定流: 医学实验室建筑使用服务
- 流属性/单位: 面积时间 / m2*year
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_building`
- 来源: `ghg-product-2011`

### 过程：样本前处理 (`preanalytical`)

#### 输入

##### 产品流

###### K2EDTA涂层PET采血管 (`collection_tube`)

仅实际整合采集/供管路径；管/添加物规格不是临床默认，也不适于全部分析。

- 选定流: K2EDTA涂层PET采血管
- 流属性/单位: 试管数量 / Item(s)
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_collection_tube`
- 来源: `who-lqms-2011`

###### 台式离心机使用服务 (`centrifuge`)

仅实际设备路径；其他分析技术/仪器有独立原子身份。

- 选定流: 台式离心机使用服务
- 流属性/单位: 设备时间 / device*h
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_centrifuge`
- 来源: `ghg-product-2011`

### 过程：分析及质控 (`analysis`)

#### 输入

##### 产品流

###### 乙醇水溶液实验室试剂 (`ethanol`)

仅实际样本前处理/染色/清洗路径，声明组成；无默认方案。

- 选定流: 乙醇水溶液实验室试剂
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_ethanol`
- 来源: `who-lqms-2011`

###### 葡萄糖氧化酶-过氧化物酶检测试剂 (`glucose_reagent`)

仅具体条件临床化学示例；其他分析特定配方独立增补。

- 选定流: 葡萄糖氧化酶-过氧化物酶检测试剂
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_glucose_reagent`
- 来源: `who-lqms-2011`

###### D-葡萄糖水溶液校准液 (`glucose_calibrator`)

仅实际校准液组成/浓度；校准活动不是另一个患者结果。

- 选定流: D-葡萄糖水溶液校准液
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_glucose_calibrator`
- 来源: `who-lqms-2011`

###### 冻干人血清葡萄糖质控物 (`serum_control`)

实际干质控产品，具批次/基质/目标范围；不是无区别质控品集合。

- 选定流: 冻干人血清葡萄糖质控物
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_serum_control`
- 来源: `who-lqms-2011`

###### 胰蛋白胨大豆琼脂培养基 (`agar`)

仅实际微生物培养基；其他培养基、染色剂或菌株质控各自单列。

- 选定流: 胰蛋白胨大豆琼脂培养基
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_agar`
- 来源: `who-lqms-2011`

###### 中性缓冲福尔马林溶液 (`formalin`)

仅实际组织固定路径，具具体商业组成；不是全类别配方。

- 选定流: 中性缓冲福尔马林溶液
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_formalin`
- 来源: `who-lqms-2011`

###### 聚丙烯移液枪头 (`pipette_tip`)

实际选定枪头材料；有滤芯/其他聚合物/添加物/包装时分开。

- 选定流: 聚丙烯移液枪头
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_pipette_tip`
- 来源: `who-lqms-2011`

###### 聚丙烯微量离心管 (`microtube`)

仅实际管体；管盖/标签/其他材料及样本残余分开。

- 选定流: 聚丙烯微量离心管
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_microtube`
- 来源: `who-lqms-2011`

###### 玻璃显微镜载玻片 (`slide`)

仅实际显微镜载玻片；盖玻片、染色剂及包埋剂分别增补。

- 选定流: 玻璃显微镜载玻片
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_slide`
- 来源: `who-lqms-2011`

###### 自动临床化学分析仪使用服务 (`analyzer`)

仅实际设备路径；其他分析技术/仪器有独立原子身份。

- 选定流: 自动临床化学分析仪使用服务
- 流属性/单位: 设备时间 / device*h
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_analyzer`
- 来源: `ghg-product-2011`

###### 实验室光学显微镜使用服务 (`microscope`)

仅实际设备路径；其他分析技术/仪器有独立原子身份。

- 选定流: 实验室光学显微镜使用服务
- 流属性/单位: 设备时间 / device*h
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_microscope`
- 来源: `ghg-product-2011`

### 过程：运输及冷链 (`cold_chain`)

#### 输入

##### 产品流

###### 实验室样本冷藏柜使用服务 (`refrigerator`)

仅实际设备路径；其他分析技术/仪器有独立原子身份。

- 选定流: 实验室样本冷藏柜使用服务
- 流属性/单位: 设备时间 / device*h
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_refrigerator`
- 来源: `ghg-product-2011`

###### 冷藏样本道路运输服务 (`courier`)

仅实际温控道路段；常温/航空/其他方式为独立实际路径。

- 选定流: 冷藏样本道路运输服务
- 流属性/单位: 质量距离 / t*km
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_courier`
- 来源: `who-lqms-2011`

### 过程：报告及数据 (`reporting`)

#### 输入

##### 产品流

###### 实验室数据存储服务 (`data_storage`)

仅实际托管存储/保留，不将全部计算/报告服务混成推定服务包。

- 选定流: 实验室数据存储服务
- 流属性/单位: 存储时间 / GB*h
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_data_storage`
- 来源: `who-lqms-2011`

#### 输出

##### 产品流

###### 有限定人类医学实验室检测服务单位 (`reference_service`)

一个具规定人类基质、方法、前处理及授权报告范围的已定义分析或固定panel F。原始完成产出N_F变N_F/N_F=1 Item(s)。

- 选定流: 有限定人类医学实验室检测服务单位
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_reference_service`
- 来源: `unsd-cpc3-2025`

### 过程：样本及化学品归趋 (`waste`)

#### 输出

##### 废物流

###### 感染性废聚丙烯移液枪头 (`tip_waste`)

仅实际判为感染性枪头；化学/非感染性路线分开。

- 选定流: 感染性废聚丙烯移液枪头
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_tip_waste`
- 来源: `who-waste-2024`

###### 使用后乙醇水溶液试剂 (`ethanol_waste`)

仅实际废液路线/组成；不由采购/废物差推乙醇蒸发。

- 选定流: 使用后乙醇水溶液试剂
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_ethanol_waste`
- 来源: `who-waste-2024`

###### 使用后中性缓冲福尔马林溶液 (`formalin_waste`)

实际化学废液，与固定组织、容器及独立有据排放分开。

- 选定流: 使用后中性缓冲福尔马林溶液
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_formalin_waste`
- 来源: `who-waste-2024`

###### 人全血样本残余 (`blood_residue`)

仅实际全血残余；其他血清/血浆/组织/拭子/培养物基质各自有独立物理身份。

- 选定流: 人全血样本残余
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_blood_residue`
- 来源: `who-waste-2024`

###### 使用后PET采血管 (`tube_waste`)

实际报废PET管体；盖/添加物和血残余有独立组成/身份，不用通用临床废物集合。

- 选定流: 使用后PET采血管
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_tube_waste`
- 来源: `who-waste-2024`

###### 实验室清洗废水 (`wastewater`)

仅实际排水流；收集化学/生物危险废液不默改标入网水。

- 选定流: 实验室清洗废水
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
| alloc_batch | all inventory rows | 优先患者/运行/物件直接归属，再对共用QC/校准/批次/设施支持按物理分配一次。匹配批次/支持区间及全部受益者，含失败、待机和纠正工作；保留累计支持及资产历史。仅数量份额不能证明不同分析负载相同。 | `who-lqms-2011`; `ghg-product-2011` |
| alloc_supplier | all inventory rows | 同一阶段采用实际供应模块或拆分资源，不并用。转送实验室、采集方、报告版本及panel组分共用阶段/功能图，防重复产出。经济回退须证明并作敏感性分析。不在分析功能/质量及完整边界未匹配时，为异常/正常诊断、跳过质控、减少重复或缩短周转给信用。 | `ghg-product-2011` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_lab_power | support | lab_power | 实测原生量及阶段账 | 交流表初/末kWh；设备/支持/待机分量；直接F或全用户池；d/H；电压/组合；充电边界；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | 校准交流表及运行日志；calc_power；直流测量须有据充电桥接 | MJ | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_purchased_water | support | purchased_water | 实测原生量及阶段账 | 外部接收/库存/退回kg或m3/rho；纯度；交付边界；现场或外部来源；实际配制/冲洗使用；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_stock；计量实际外供消耗。现场制水须独立进水/用电/滤芯/浓水行及实测平衡，不套同量外部背景 | kg | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_disinfectant | support | disinfectant | 实测原生量及阶段账 | 产品浓度；库存；接收/退回/转移；溶液V/rho；使用/废弃；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | 库存及成品配方质量平衡；calc_stock，不用有效氯质量 | kg | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_ethanol | analysis | ethanol | 实测原生量及阶段账 | 批次；浓度约定；库存；开封/使用/废弃V；rho；批次/分样关联；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_stock/calc_batch；成品溶液与纯乙醇分开 | kg | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_glucose_reagent | analysis | glucose_reagent | 实测原生量及阶段账 | 配方/批次；库存；实际患者/QC/校准/空白/启动体积；废弃/死体积；rho；设备/运行；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | 批次库存及仪器分配液量；calc_stock/calc_batch；不固定每报告试剂量 | kg | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_glucose_calibrator | analysis | glucose_calibrator | 实测原生量及阶段账 | 参考批次；浓度/不确定性；开封/使用/废弃体积；rho；校准有效区间；受益运行；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_stock/calc_batch；跨全部受益队列追踪共用校准支持，不每期复用全部负担 | kg | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_serum_control | analysis | serum_control | 实测原生量及阶段账 | 干产品质量；批次；复溶水；分装；使用/过期/废弃；质控运行及支持队列键；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_stock/calc_batch；干产品、复溶水及滞留液分开；不假定每批质控数 | kg | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_agar | analysis | agar | 实测原生量及阶段账 | 配方；干基或即用培养基基准；库存；配制平板；使用/QC/废弃质量；灭菌阶段；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_stock/calc_batch；外购即用培养基与干组分/水/配制拆分互斥 | kg | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_formalin | analysis | formalin | 实测原生量及阶段账 | 配方；甲醛比例/约定；库存；使用/废弃溶液V/rho；组织/运行关联；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_stock；实际溶液质量不是纯甲醛；废液与组织分开 | kg | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_pipette_tip | analysis | pipette_tip | 实测原生量及阶段账 | 使用数；每枪头干PP质量；库存/退回；QC/校准/重复/患者运行标签；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | 实测单件质量及库存/数量核对；calc_stock/calc_batch | kg | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_microtube | analysis | microtube | 实测原生量及阶段账 | 新使用数；干管质量；库存/退回；样本/分样/运行关联；复用状态；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_stock；实际新消耗，不假定每报告一个 | kg | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_slide | analysis | slide | 实测原生量及阶段账 | 使用/报废玻片数；玻璃质量；库存；复用或一次性；前处理/染色关联；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_stock并声明一次性路径；复用玻片寿命使用及清洗须独立有据账 | kg | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_collection_tube | preanalytical | collection_tube | 实测原生量及阶段账 | 管规格/批次；数量；库存/退回；采集责任方；样本/重采键；供应商盖/添加物/包装范围；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_stock；一次成品供管与拆分组分互斥；同一实体样本不按每分析物新计一管 | Item(s) | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_glove | support | glove | 实测原生量及阶段账 | 使用数；干单件质量；库存/退回；任务/污染类别；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_stock；实际数量及质量，无通用每检手套对数 | kg | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_analyzer | analysis | analyzer | 实测原生量及阶段账 | 资产；使用/归属闲置小时；直接F或全用户池；H_life；期初在用；维护/退役；累计账；患者/QC/校准/启动运行时长；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | 使用/事件及资产寿命账；calc_device；冷藏共用采用实际隔室体积时间及预留容量责任 | device*h | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_centrifuge | preanalytical | centrifuge | 实测原生量及阶段账 | 资产；使用/归属闲置小时；直接F或全用户池；H_life；期初在用；维护/退役；累计账；转子负载；样本批次/分样时长；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | 使用/事件及资产寿命账；calc_device；冷藏共用采用实际隔室体积时间及预留容量责任 | device*h | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_microscope | analysis | microscope | 实测原生量及阶段账 | 资产；使用/归属闲置小时；直接F或全用户池；H_life；期初在用；维护/退役；累计账；玻片/视野/阅片工作量及使用时长；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | 使用/事件及资产寿命账；calc_device；冷藏共用采用实际隔室体积时间及预留容量责任 | device*h | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_refrigerator | cold_chain | refrigerator | 实测原生量及阶段账 | 资产；使用/归属闲置小时；直接F或全用户池；H_life；期初在用；维护/退役；累计账；隔室容量；样本体积*时间；保留；温度日志；实际制冷剂ID/充注状态；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | 使用/事件及资产寿命账；calc_device；冷藏共用采用实际隔室体积时间及预留容量责任 | device*h | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_courier | cold_chain | courier | 实测原生量及阶段账 | 批件/样本及路段l的关联ID；逐段装卸/承运范围、distance_km_l和gross_carried_mass_kg_l（按实际载荷约定含样本/包装）；逐段直接F质量或全载荷池及d_l/H_l；原生单位/R/供应全载荷服务覆盖及已归属记录；温度/时间、失败/拒收/转送、返程/空驶责任及实际原生服务；供应冷却/包装覆盖；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | 采用calc_transport逐段相乘再求和；已为F批件载荷不再分配，全载荷池仅逐段分一次，保留quantity_state；匹配实际供应R/原生单位和阶段，再按既有supplier_scale/归一一次，不用样本克数充车辆km；完整快递与自营同阶段互斥，空驶无虚构载荷/零负担 | t*km | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_data_storage | reporting | data_storage | 实测原生量及阶段账 | 分时存储字节；GB/GiB；逻辑/物理副本；保留；报告/分析关联；供应R/阶段；失败/修订；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_data；实际字节乘保留，不假定每检存储；其他计算/传输/设备资源分别增补 | GB*h | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_building | support | building | 实测原生量及阶段账 | A_all；有据L；W重合y；直接F面积时间或全用户池；d/H；预留/闲置；寿命阶段/历史账；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_building；原生服务与展开全寿命向量互斥 | m2*year | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_tip_waste | waste | tip_waste | 实测原生量及阶段账 | 枪头净kg；容器皮重；滞留样本/试剂；污染；处理联单；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | 分类实际称量；calc_waste；核对滞留液组成 | kg | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_ethanol_waste | waste | ethanol_waste | 实测原生量及阶段账 | 溶液净质量；乙醇/水/污染物组成；储存/转移；固体所含量；去向；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_waste；每种实测空气物质须独立基本流及有据平衡 | kg | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_formalin_waste | waste | formalin_waste | 实测原生量及阶段账 | 溶液净kg；实际浓度/污染；组织/固体滞留；处置/退回；处理；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_waste；不重复随组织滞留福尔马林 | kg | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_blood_residue | waste | blood_residue | 实测原生量及阶段账 | 样本/分样ID及cp_specimen同边界/W；期初末全血存量；实际跨边界全血废物净质量、时间/污染/去向；分析/分样仅中间事件；与管内滞留血/单列液体或其他混合物去重；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | 采用cp_specimen/calc_specimen/calc_waste核对实际终末全血废物流，不用已分析质量或样本数另增废物；其他基质/试剂混合物独立识别。人体样本是检测对象，不编造血制品制造供应 | kg | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_tube_waste | waste | tube_waste | 实测原生量及阶段账 | 报废数；仅PET单件质量；污染；血/添加物残余；容器皮重；去向；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_waste；管体和样本残余不重复称计 | kg | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_wastewater | waste | wastewater | 实测原生量及阶段账 | 外供/内部任务水；实测排水；密度；非入网收集；滞留液；储量变化；处理；quantity_state；直接F/全用户模式及d/H；供应商R/U/功能/质量/容量/阶段；既往归属/归一证据；F/W/N_F | calc_liquid；明确处置路径及物质特定归趋模型 | kg | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 每参考流 | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_reference_service | reporting | reference_service | 实测原生量及阶段账 | 医嘱/样本/分样/分析/panel/报告键；申请与交付范围；授权；患者重复；QC关联；报告版本；W | cp_service终点去重；QC、校准、技术重复及无效/拒收样本不增加完成患者产出 | Item(s) | 逐批次/运行/事件/计量区间；核对W | W=[t0,t1) | 声明人类F及供应方/系统阶段 | 原始产出N_F Item(s)；归一化N_F/N_F=1 Item(s) | 身份/单位/状态；原运行/库存轨迹；质量；阶段重叠；不确定残差 |
| cp_service | reporting | analytical_endpoint | 授权服务身份账 | F目标/panel/基质/方法/前处理；患者医嘱/样本/分样/运行/结果/报告键；完成/授权/范围；拒收/部分/无效/修订状态；W | 临床实验室医嘱和授权交付去重；保留实际一对多映射及报告版本 | Item(s) | 逐服务终点 | W=[t0,t1) | 单一同质人体F | N_F=完成授权患者F服务数，不是每运行/数值/页 | 申请/交付范围；QC关联；去标识键；失败服务清单 |
| cp_batch | analysis | QC_calibration_allocation | 运行/支持账 | 批次及校准支持区间；试剂/质控批号；患者/QC/校准/空白/启动/重复数量及原生液量/时间/槽位；通过/失败；纠正工作；全受益者d/H及累计份额 | 核对设备日志、质控放行及库存；每支持运行跨受益队列/时期仅关联一次 | 原生kg/MJ/h/槽位分开 | 逐运行/支持事件 | actual batch/support interval | 全部人体F队列及其他实际受益者 | 生产者支持量先经native_state/calc_batch，再一次N_F归一 | 正驱动分母；QC结局；份额/历史及失败轨迹 |
| cp_specimen | preanalytical | matrix_and_fate | 样本/分样保管账 | 固定物理边界及W；基质/混合物、父子样本ID；期初M_open及期末M_close实物存量（含W前已留存、已分析仍保留及在制）；外部接收M_external_in、实际添加试剂M_reagents_added及批次；互斥实际外转M_external_out、固废M_solid_waste、独立液废M_liquid_waste、其他有据实物出口M_verified_other_out；分析/分样/内部转移事件与父子质量链接（仅中间轨迹）；固体中滞留液与独立液废去重；日期/温度/实测质量或匹配组成密度；拒收/召回、最终处置责任及残差/不确定性 | 采用calc_specimen同边界/W期初至期末终末账；称量或各流按自身状态/组成密度换算，不假定体积可加；分析、分样、内部转移不增新进入患者样本或终末汇；持续保管事件追至跨W最终责任 | kg | 逐转移/分样/处置事件 | complete actual custody including W boundaries | 声明人体基质及实验室/转送阶段 | 物理样本账与N_F服务数分开 | 期初末与实际外部去向质量守恒；中间状态不作附加汇；固液成分互斥；有据其他实物出口/转化质量账；样本身份及跨W责任；未知残差留gap |

### 计算规则

以下为本PCR作者提出的前景操作化方法，待科学审核。WHO手册支持样本、库存及QC/报告背景；GHG指导提供通用功能单位/边界/分配原则。来源不规定这些LCA公式、特定分析配方或任何行业资源范围。所有输入有限；原生量/时间非负；密度、单件质量、寿命及驱动/供应分母为正，且F/基质/配方/场址/系统/周期匹配。负/未解释平衡或适用路径缺失为审查缺口，不是零。实体样本保管与经济供应清单分开。

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| native_state | all inventory rows | 声明pool_unallocated（原始全用户原生池）、cohort_attributed（已归属F）或per_F（已归一）。仅互斥原生量采用X_attr=X_direct_F+(d/H)*X_shared_all，H>0，全用户份额和为1。直接F或已归属输出不再乘份额，剩余共享池=0。per_F保留既往归属/归一证据，不再次除N_F。采用试剂/运行/设备/负载/阶段特定实测因果驱动，含待机及失败负担，不跨不同方法用无条件检测数。 | 全部数量协议; cp_service | X_attr | `ghg-product-2011`; `who-lqms-2011` |
| calc_power | lab_power | E=(meter_end_kWh-meter_start_kWh)*3.6 MJ/kWh，核对重置/进出电；直接F或互斥共用池仅归属一次。含可归属预处理、仪器/QC/重复运行、冰箱、通风及IT待机。电池/直流数据须实际充电/损失桥接至交流。不加供应商模块已含能源。 | cp_lab_power | E_attr MJ | `ghg-product-2011`; `who-lqms-2011` |
| calc_stock | purchased_water, disinfectant, ethanol, glucose_reagent, glucose_calibrator, serum_control, agar, formalin, pipette_tip, microtube, slide, collection_tube, glove | 逐具体配方/材料/批次，Q_cons=期初未用量 opening_unused + 外部接收量 external_receipts - 期末未用量 closing_unused - 未用退回量 unused_returns - 外部转移量 external_transfers。Q_cons须与患者使用+QC/校准/空白/启动使用+可归属过期/废弃+有据损失核对。采购后仍未用不是消耗。数量/长度乘实测正单件质量，或m_solution=V_mL/1000*rho_kg_per_L，rho>0；原生采血管数量仍Item(s)。浓度保留质量/体积约定；有效分析物/溶剂质量不自动是成品配方质量。干质控/培养基与即用/复溶混合物对供应商已含组分/水/配制的表示互斥。耗材投入对废弃材料制造只计一次；废物加处理，不重复制造。复用玻璃器皿须实际寿命/使用/清洗账，不按每检新件。 | 各库存/配方协议 | 原生消耗kg或原生Item(s) | `ghg-product-2011`; `who-lqms-2011` |
| calc_batch | glucose_reagent, glucose_calibrator, serum_control, agar, ethanol, pipette_tip | 患者分样直接使用/重测追溯原始拟检测F个案，不论最终成功；技术重复不新增参考产出。批次/支持区间b的共用QC/校准/空白/启动/共用失败运行负担为X_shared_ib。采用a_iFb=d_iFb/sum_g d_igb，全受益分母为正且分析时长/分配液量/槽位负载等物理驱动有据；X_iF=sum_b(X_direct_iFb+a_iFb*X_shared_ib)。包括全部受益患者/分析队列及失败尝试，不仅成功报告。跨未来批次/窗口有效的校准/质控支持保持一份支持账，累计份额<=1且终结至1，不每批/每年独立重复全负担。未知受益者/驱动为缺口。X_iF成为cohort_attributed后不再用native_state乘份额。 | cp_batch; 分析特定耗材/运行记录 | X_iF原生队列量 | `ghg-product-2011`; `who-lqms-2011` |
| calc_device | analyzer, centrifuge, microscope, refrigerator | 全用户路径Q_device=(h_active_all+h_idle_all)*(d/H)，H>0；直接F路径Q_device=h_active_F+h_idle_F，不额外乘份额；混合时长池互斥且只分一次。冰箱按实际隔室体积*时间/温度/预留容量驱动分配整机小时，样本停留时长本身不等于整机时长。期初在用资产贡献份额。替代展开B_attr=B_life*Q_device/H_life，有据H_life>0且驱动/闲置约定一致。原生服务q/R与展开寿命互斥；全用户/全时期累计sum(Q_device/H_life)<=1，完整寿命终结=1，含归属闲置/提前退役。保留旧份额及不确定寿命情景；修订时重估剩余份额，不编默认寿命。 | 各设备协议; cp_batch | Q_device device*h或B_attr | `ghg-product-2011`; `who-lqms-2011` |
| calc_building | building | 池Q_area=A_all*y_W*(d/H)，H>0；直接F Q_area=sum A_F*y_F，不再乘份额。完整资产A_all>0、有据L>0，原生Q_area服务或B_attr=B_life*Q_area/(A_all*L)择一，不并用或再次除寿命。全用户/全时期累计份额<=1且终结至1，纳入闲置/安全容量/提前退役责任并保留修订账。记录实际生物安全/通风要求，无通用每检m2。 | cp_building | Q_area m2*year或B_attr | `ghg-product-2011`; `who-lqms-2011` |
| calc_transport | courier | 匹配质量距离供应参考时，q_tkm=sum_l[(gross_carried_mass_kg_l/1000)*distance_km_l]，每段质量kg和距离km均来自该段实际承运批件/包装及载荷约定；装卸后载荷变化须更新，不能先加质量再乘某段距离。全载荷池路线先形成q_l_all=(m_l_all/1000)*distance_km_l，再用该段实际因果负载/路线责任s_l=d_l/H_l（H_l>0）得到q_l_F；直接F批件路线q_l_F=(m_l_F/1000)*distance_km_l，不再乘s_l；混合路线仅含互斥直接/共享池，q_attr=sum_l q_l_F，保留quantity_state且按native_state不再分摊。供应商全载荷参考R是匹配函数/单位/质量/容量/阶段的实际正原生参考，不能拿R作第二次载荷分配；既有supplier_scale按q_attr/R及N_F一次，已per_F不再归一。纳入可归属失败/拒收/转送样本、返程和声明空驶责任；空驶的实体payload tkm为零但不等于零负担，须由供应已覆盖返空阶段或独立匹配原生行程/车辆资源承担，不虚构载荷。R为包裹/行程/车辆km等而非t*km时，采用实际有据原生量/桥接，不由样本质量推服务等价。完整快递/冷链与相同自营车辆/燃料/制冷/资本拆分阶段互斥。温时偏差、包装及患者样本与载荷质量分别记录，无默认载荷/乘载/路程/冷链因子。 | cp_courier; cp_specimen | q_attr t*km或有据匹配原生单位 | `ghg-product-2011`; `who-lqms-2011` |
| calc_data | data_storage | q_GBh = sum_interval[(bytes_stored_interval / 10^9) × elapsed_hours_interval]；GiB采用实际字节换算及实际日历区间。逻辑/物理副本和供应复制/保留约定须匹配原生R，无默认副本、每结果字节或保留时间。样本/运行/QC/报告版本及失败仅映射一次；存储q/R不覆盖未声明计算/传输/设备阶段。结果仅归属一次；已per_F存储不再除。 | cp_data_storage | q_attr GB*h | `ghg-product-2011`; `who-lqms-2011` |
| calc_specimen | blood_residue | 对固定物理边界及W，以kg追踪每样本/子分样的同范围基质与混合物：M_open+M_external_in+M_reagents_added=M_close+M_external_out+M_solid_waste+M_liquid_waste+M_verified_other_out。期初末包括未处理、已分析仍保留及在制实体，W前保留量进入M_open；W后仍保留量为M_close并转下期M_open，不能又作当期处置。右侧由边界内期末库存M_close及相互互斥的实际跨边界终末外流两部分组成；分析、分样和内部转移仅为中间状态/事件，不作额外sink或新增患者样本，内部流抵消。添加试剂按实际质量一次纳入，试剂背景与本实体账分开。固体滞留液与独立液废只分一次，管材质量除物理边界明确包含同等进量外不混入样本/试剂质量账；记录选定样本/混合物组分基准。有据损失或转化只有经核验的实际物质外流才进入M_verified_other_out，单纯分析或内部化学转化不销毁质量；记录物种/出口/条件/证据，未知残差非默认释放/汇，不截负值或置零。残余全血废物仅计实际称量准确全血流，不从已分析质量或送检数推；其他基质及含试剂混合物单独识别、建实际原子行。患者生物样本是检测对象，不编为血制品制造供应；采集耗材/运输/实际处理仍有负担。保留温时、拒收/召回、跨W保管及最终处置责任；实体账不改变F/N_F或把分样/QC变新服务。 | cp_specimen; cp_blood_residue; 相关试剂/废物日志 | 实际基质/混合物平衡及残余kg | `ghg-product-2011`; `who-lqms-2011` |
| calc_waste | tip_waste, ethanol_waste, formalin_waste, blood_residue, tube_waste | Waste_i=gross_i - container_tare_i - nonselected_components_i（三项依次为毛重、容器皮重及非选定组分质量），或核验数量乘单件质量，污染/含水/组成匹配处理。滞留样本/试剂液仅在固液流间分一次；不重复PET管及血残余。化学/感染性/普通路线按实际，不套通用因子。复用资产/容器当期实体报废不等于队列寿命处置；供应完整寿命处置与拆分处置不并加。每新增基质/聚合物/化学品/锐器有独立原子流及协议。 | 各具体废物协议; cp_specimen | 具体废物kg | `ghg-product-2011`; `who-lqms-2011` |
| calc_liquid | wastewater | 实测排水kg，或实际输入液质量和减单列收集废液、固体滞留液、转移、储量变化和有据损失。各自体积乘匹配状态/组成密度，不假定不同溶液体积可加或rho等于水。实际样本来源液纳入物理账，不算购水。负值/未解释平衡保持缺口。物质特定空气/水基本排放须独立数量/归趋/介质证据及独立行；废物处理背景不重复。 | cp_wastewater; cp_specimen; 液体/化学协议 | 排水kg | `ghg-product-2011`; `who-lqms-2011` |
| supplier_scale | all inventory rows | 记录有限正供应商原生R及U、具体功能/基质/配方、质量/容量及覆盖阶段。量须语义及量纲匹配，跨量纲转换须实际证据。原始队列路径：B_cohort=B_R*(X_attr/R)，再B_perF=B_cohort/N_F一次。已per_F路径：B_perF=B_R*(x_perF/R)，不再除N_F。同一阶段两路互斥，不假定R=1，不互换分析/报告/试剂盒、kg、设备小时、包裹或数据单位。原生服务缩放与展开寿命表示为替代，不相加；缩放前排除重叠。 | 各实际供应商协议; quantity_state; N_F | B_perF | `ghg-product-2011`; `who-lqms-2011` |
| normalize_service | all inventory rows | N_F>0为申请分析/panel范围已交付的完成授权患者F服务去重数。拒收/无效/取消样本、技术重复、QC/校准/空白运行和报告副本/修订不增加完成F单位，其可归属资源保留。每非参考原始队列X_attr，amount_per_F=X_attr/N_F一次；已per_F不再除。参考原始产出=N_F Item(s)，归一化=N_F/N_F=1 Item(s)，绝不字面量1/N_F。样本、分样、分析运行、分析物结果、固定panel及报告是不同数量；换算须明确实际一对多映射及完整交付panel定义，不套通用比例。 | cp_service; cp_batch; 全部数量协议 | 每个合格F的原生量 | `ghg-product-2011`; `who-lqms-2011` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | reference_service | 保留准确F、基质、前处理、技术、申请/报告范围、分析质量及周转。同数量或相似检验名不推临床等价。记录样本拒收、无效结果、重复/QC/校准负担及失败批次，不排除资源使用。采用可追溯去标识键保护隐私。 | `who-lqms-2011` |
| dq_trace | all inventory rows | 实际抽样须代表工作量/季节/批条件；披露短窗口、计量/身份/阶段缺失、寿命/驱动假设及不确定性。不假定通用试剂体积、每运行质控数、冷链温时、容量、批大小或设备寿命。 | `ghg-product-2011`; `who-lqms-2011` |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_service | reference_service | 要求人体F及正N_F、完整目标/panel/基质/方法/报告限定、实际技术授权及数量映射；不完整panel、无效样本及QC不另算完成患者检验。 | `unsd-cpc3-2025`; `who-lqms-2011` |
| validate_quantities | all inventory rows | 审计原生量状态、库存/配方/密度、批次/支持分配、冷链/运输载荷、样本归趋和资产累计账。同阶段供应商q/R及单次N_F归一须明确不重复。未知适用路径或未解释/负平衡仍阻断研究，不得截断残差或标为不适用（not_applicable）。 样本须核同边界/W期初+外入+试剂=期末+互斥外转/固废/液废/有据其他实物流，分析/分样/内部转移不作附加sink，滞留液不重复；未知转化/损失留gap。运输须核每段质量乘该段距离后求和、装卸/直接F与全载荷一次分配，R仅供应缩放而非第二分配，空驶责任不因零载荷消失；保留唯一N_F归一。 | `ghg-product-2011` |
| validate_identity | all inventory rows | 绑定UUID交接前逐原子流/类型/正式本地名/属性单位链核验。参考产品及未核验行保持manifest追踪，不以数量/时间属性替代。机械通过不等于身份完整、科学批准、分析有效或临床疗效。 | `ghg-product-2011` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 归因型同质人类医学实验室服务清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 研究/身份审核后的匹配F实验室模型 |
| excluded_use | 临床诊断/处方；替代兽医；通用每样本/panel/结果因子；质量未匹配平台排名 |
| required_metadata | 全部参考限定；F/N_F/W；数量映射；实际QC/失败支持；供应R/原生状态/阶段；库存/冷链/资产/样本归趋账 |
| required_quality_disclosure | 身份/资源/阶段缺失；拒收/无效及重复工作量；分析可比性；情景/不确定性；隐私/代表性 |
| update_trigger | 分析/panel/基质/方法/前处理、QC政策、供应商/配方、设备寿命、冷链、保留或处置路线改变 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), PDF 508, adjacent 507–510. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 人体医学实验室类别及明确宠物/家畜排除 |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), PDF 30, 33, 38, 44, 64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅通用服务参考、边界及物理分配；实验室公式及资本/数据/出行选择为作者扩展 |
| who-waste-2024 | official_guidance | WHO Health-care waste, 24 October 2024, Types of waste/Waste management. https://www.who.int/news-room/fact-sheets/detail/health-care-waste | 具体感染性/化学及其他实际废物归趋；不移用通用医院/实验室废物强度 |
| who-lqms-2011 | handbook | WHO Laboratory quality management system: handbook, 2011 Version 1.1, chapter 4 inventory, 5 sample management, 6–8 QC; original PDF 49–76, 89–102. https://www.who.int/publications/i/item/9789241548274 | 原始库存/样本采集/拒收/保留/运输/处置及QC/重复/报告背景。具体试剂/材料例为条件实际路径候选，不是WHO分析配方。此历史手册不确定当前认可，也不复现现行ISO标准。 |
