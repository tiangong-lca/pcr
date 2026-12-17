---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.nursing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 护理服务

## 1. 范围与适用性

本类别覆盖非住院护理、护理建议及预防，包括居家护理、产妇护理及儿童卫生护理，由医生之外的合格从业者交付。跨供应方、品牌、年龄、临床需求、合格护理任务组合及实际适合场所/渠道；不局限某一种床旁操作、成人足不出户护理或某机构。可分离非住院护理服务可在家庭、诊所或住宿/照护场所交付，但同场所不使全部医疗或社会服务成为护理产出。须记录负责从业者资质及实际委派/团队角色；仅无资格家政协助不是本产出。[unsd-cpc3-2025]

排除医院住院服务内整合护理（9311）；整套住宿医疗或机构照护包（93210/9322、9330）；独立社会/生活协助；医生医疗咨询/治疗（93121/93122）；分娩及相关孕期/分娩/产后监督服务（93191）；理疗/作业疗法（93193）；独立救护运输、实验室和影像采集（93194/93195/93196）。产妇/儿童的卫生护理、建议或预防，在实际功能为护理而非分娩监督或整套产科服务时仍属93192。混合任务按有记录功能及供应方/阶段责任分类，拆分可分离功能，未解决重叠保留待审，不把整次访视自动归一个代码。出院后服务仅在住院已结束、交付功能为非住院护理时适用。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.nursing-services |
| classification_refs | CPC 3.0: 9 社区、社会和个人服务 > 93 人类健康和社会照护服务 > 931 人类健康服务 > 9319 其他人类健康服务 > 93192 护理服务 |
| covered_products | 跨实际需求/场所的非住院合格护理评估、实际照护、建议/预防及产妇儿童卫生分层 |
| excluded_products | 住院整合护理；整套机构照护；医疗/分娩/理疗功能及纯社会照护 |
| representative_product | 一个明确定义的同质护理服务单位F |
| production_route | 转介/需求评估 > 合格实际护理任务或建议/覆盖 > 记录完成/交接 |
| market_state | 已交付合格护理功能；临床获益不作保证或环境信用 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 选定F护理功能：已定义实际任务组合、合格评估/建议/预防事件、产妇儿童卫生护理事件或规定时长护理覆盖包 |
| How much | 1 Item(s)，一个完成合格F单位，携带实际任务/程度/时长；不跨不同需求或护理分层换算 |
| How well | 对象年龄/需求/急性程度及依赖；任务复杂度/强度；实际合格从业者/团队；所需与交付质量、人员/责任、沟通/可及性和安全结局 |
| How long or cycle | 实际任务/事件起终点或明确覆盖区间；计划、交付、未完成和待命时间分开；声明护理计划系列边界 |
| reference_flow_link | reference_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 有限定非住院护理服务单位 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | F功能/任务组合/程度; 年龄/需求/急性程度/依赖; 强度/时长; 资质及团队角色; 非住院状态; 场所/渠道; 实际交付终点; 计划/交付/待命/失败工作; 护理计划及产妇/社会照护拆分; W/N_F; 供应方/转介责任; 出行; 库存/资产/供应阶段; 分配/不确定性 |

每份前景包须声明适用限定。参考护理产品UUID未确认，保持空值。已核验数量属性/单位组只计一个已定义F单位，绝不提供护理产品身份。一分钟、一条文字、一次尝试出诊、预约或每名团队成员不自动构成完整护理单位。不将伤口护理、复杂持续照护与简短建议混成等价数量强度，须明确同质F分层。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| nursing_unit | reference_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | N_F>0计不同实际完成F终点，不是康复。实际照护组合须规定任务并记录交付程度；建议/预防须记录合格评估/建议及接收/闭环终点；远程多消息/通话线程用同一事件键，仅在事件定义完成时计一次。仅行政消息/自动回复不能完成。 |
| duration_and_team | reference_service | 服务时长与人员活动分开 | h | 规定时长F须声明覆盖小时、任务/强度和人员责任；实际交付覆盖与人员小时和分记。团队成员重叠不重复对象覆盖。部分未履行覆盖披露为未完成/另行定义分层，不四舍五入为完整块；不将待命计为已交付干预。待命/失败工作资源责任保留在分子。 |
| power_unit | nursing_power | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 交流kWh乘3.6=MJ，仅一次；供应组合/电压/地域保持实际限定，通用流不确定这些事实。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已评估护理需求的非住院对象、明确合格责任及选定F；记录既往出院/转介及供应材料 |
| starting_condition_role | 护理功能入口，不是省略上游材料、出行、资本或准备的许可 |
| product_classification_scope | CPC 3.0 93192 |
| recursive_input_rule | 按实际功能、数量、质量及供应阶段约束购入护理/运输/数字/维护模块；在核验模块停止递归，同时保留上游清单并去重 |
| upstream_dataset_requirement | 实际产品/制剂、公用工程、资产生命周期、数字、出行和废物处理数据集须匹配，具有限正原生R及阶段覆盖 |
| disclosure | F/需求/强度/渠道；非住院及相邻功能拆分；交付与失败/待命工作；W/队列；外包/家庭资源；库存、资产、出行及身份缺口 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| sb_tasks | delivery | 实际合格评估、实际护理、建议/预防、慢病、伤口/失禁/给药、安宁护理及产妇儿童卫生任务在属93192时纳入。临床/路径示例不规定干预、药品、年龄限制或频率。纯家政协助、分娩监督、理疗和医生功能保持范围外；护理采样与独立实验室分析分开。 | `unsd-cpc3-2025`; `nhs-district-nursing`; `gov-health-visiting` |
| sb_complete_resources | all inventory rows | 纳入实际可归属F的准备、服务/接触、监测、记录/交接、物理供应、出行、归属备用/失败尝试、资产生命周期及废物处理。适用时每种实际处方药/制剂、食品/肠内产品、织物/洗衣、能量/燃料、材料、部件、废物及基本排放分别增加；患者自供资源不因护士未购而归零。卡为最小具体路径示例，不是穷尽临床配方，也不允许省略其他实际流。 | `ghg-product-2011`; `who-waste-2024` |
| sb_absence | all inventory rows | 仅有证据物理缺席才可not_applicable。适用但未测数据、未知方法/路径、未解释平衡或身份不可得均是缺口，不是零。任何新增制冷剂、燃料、自有车辆或现场制气路径须建立库存/充注/碳及实际原生单位桥接；区分内部回收/生产及供应商已含阶段，不由补充量或临床活动推排放。 | `ghg-product-2011` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| support | 护理支持 | conditional | 实际可归属场所/公用工程 | foreground | 1 Item(s) |
| tasks | 护理任务及材料管理 | conditional | 实际物理任务/材料路径 | foreground | 1 Item(s) |
| mobile | 护理出诊交通 | conditional | 实际出诊交通 | foreground | 1 Item(s) |
| digital | 远程护理及记录 | conditional | 实际合格远程/记录路径 | foreground | 1 Item(s) |
| delivery | 合格护理交付 | required | 每个选定F | foreground | 1 Item(s) |

### 过程：护理支持 (`support`)

#### 输入

##### 产品流

###### 电力，交流电 (`nursing_power`)

声明边界内实际护理场所、家庭任务设备及数字终端/充电；避免独立设备计量/供应商重叠。

- 选定流: 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位: 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F的量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_nursing_power`
- 来源: `ghg-product-2011`

###### 外购热水热量 (`heat`)

仅实际可归属外购热量；不假定全部家庭/机构供暖均由护理引起。

- 选定流: 外购热水热量
- 流属性/单位: 能量 / MJ
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F的量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_heat`
- 来源: `ghg-product-2011`

###### 饮用自来水 (`water`)

实际任务、手卫生或可归属清洁用水；不默认全住所用水。

- 选定流: 饮用自来水
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F的量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_water`
- 来源: `ghg-product-2011`

###### 非住院护理场所使用服务 (`building`)

实际归属诊所、团队基地和家庭任务空间；不纳入本服务之外的整套住宿。

- 选定流: 非住院护理场所使用服务
- 流属性/单位: 面积时间 / m2*year
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F的量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_building`
- 来源: `ghg-product-2011`

### 过程：护理任务及材料管理 (`tasks`)

#### 输入

##### 产品流

###### 乙醇基手消毒溶液 (`handrub`)

仅实际使用商业配方；声明具体浓度/组成，不是通用临床配方。

- 选定流: 乙醇基手消毒溶液
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F的量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_handrub`
- 来源: `who-waste-2024`

###### 无菌棉纱布敷料 (`gauze`)

仅实际伤口护理路径；其他敷料材料、加压产品及包装分别增补。

- 选定流: 无菌棉纱布敷料
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F的量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_gauze`
- 来源: `nhs-district-nursing`

###### 0.9%氯化钠伤口冲洗液 (`irrigation_saline`)

仅实际采用该冲洗产品时；与注射制剂或其他浓度分开。

- 选定流: 0.9%氯化钠伤口冲洗液
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F的量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_irrigation_saline`
- 来源: `nhs-district-nursing`

###### 丁腈检查手套 (`glove`)

实际护理感染预防使用；不同污染去向分开。

- 选定流: 丁腈检查手套
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F的量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_glove`
- 来源: `who-waste-2024`

###### 硅胶导尿管 (`catheter`)

仅此实际导尿护理材料；其他导管材料/路径各自建行。

- 选定流: 硅胶导尿管
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F的量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_catheter`
- 来源: `nhs-district-nursing`

###### PVC尿液引流袋 (`drainage_bag`)

仅实际失禁/导尿护理路径；收集尿液不属于新购袋质量。

- 选定流: PVC尿液引流袋
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F的量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_drainage_bag`
- 来源: `nhs-district-nursing`

###### 聚丙烯注射器筒体 (`syringe`)

仅实际给药、采样或其他护理干预使用该部件时；每种实际药品另行建立，不由此卡推定。

- 选定流: 聚丙烯注射器筒体
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F的量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_syringe`
- 来源: `nhs-district-nursing`

###### 皮下注射钢针 (`needle`)

实际处方注射/采样路径；针头规格/尺寸是限定，不是默认临床指令。

- 选定流: 皮下注射钢针
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F的量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_needle`
- 来源: `nhs-district-nursing`

###### 电子血压计使用服务 (`bp_monitor`)

条件实际护理评估器械；不同监测器/设备分别表示。

- 选定流: 电子血压计使用服务
- 流属性/单位: 设备时间 / device*h
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F的量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_bp_monitor`
- 来源: `ghg-product-2011`

###### 婴儿体重秤使用服务 (`infant_scale`)

实际儿童生长监测护理路径；无默认评估或访视频率。

- 选定流: 婴儿体重秤使用服务
- 流属性/单位: 设备时间 / device*h
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F的量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_infant_scale`
- 来源: `gov-health-visiting`

#### 输出

##### 废物流

###### 感染性废棉纱布敷料 (`gauze_waste`)

仅实际污染被判感染性时；存在非感染性废敷料则另建行。

- 选定流: 感染性废棉纱布敷料
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F的量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_gauze_waste`
- 来源: `who-waste-2024`

###### 使用后硅胶导尿管 (`catheter_waste`)

仅实际报废导管；未更换的护理访视不是再次器械处置。

- 选定流: 使用后硅胶导尿管
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F的量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_catheter_waste`
- 来源: `who-waste-2024`

###### 使用后皮下注射钢针 (`needle_waste`)

仅实际使用锐器；容器及非钢部件有独立材料/流身份。

- 选定流: 使用后皮下注射钢针
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F的量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_needle_waste`
- 来源: `who-waste-2024`

###### 废牛皮纸敷料包装 (`wrapper_waste`)

仅实际纸包装，独立污染/去向；实际聚合物复合层/涂层分别记录。

- 选定流: 废牛皮纸敷料包装
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F的量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_wrapper_waste`
- 来源: `who-waste-2024`

###### 护理任务废水 (`wastewater`)

仅实际可归属清洗/冲洗液流；匹配入网或收集临床废物路线。患者来源液体为独立平衡投入，不是购水或默认基本排放。

- 选定流: 护理任务废水
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F的量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_wastewater`
- 来源: `who-waste-2024`

### 过程：护理出诊交通 (`mobile`)

#### 输入

##### 产品流

###### 社区护士道路运输服务 (`nurse_travel`)

仅实际已交付/失败出诊、路线准备及归属返程/空驶道路段；不假定每护理单位一次驾车。

- 选定流: 社区护士道路运输服务
- 流属性/单位: 车辆距离 / vehicle*km
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F的量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_nurse_travel`
- 来源: `ghg-product-2011`

### 过程：远程护理及记录 (`digital`)

#### 输入

##### 产品流

###### 电话通话传输服务 (`telephone`)

实际合格远程护理事件及相关尝试；通话分钟是资源量，不是完整护理单位。

- 选定流: 电话通话传输服务
- 流属性/单位: 通话时间 / call*min
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F的量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_telephone`
- 来源: `nhs-digital-health-visiting`

###### 短信分段传输服务 (`sms`)

仅实际护理文字支持；计供应商原生物理分段，不计完整护理事件，也不自动每逻辑消息一个。

- 选定流: 短信分段传输服务
- 流属性/单位: 分段数量 / segment
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F的量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_sms`
- 来源: `nhs-digital-health-visiting`

###### 智能手机使用服务 (`phone_device`)

仅实际护理沟通/记录设备；私人或其他供应方共用及归属闲置须明确。

- 选定流: 智能手机使用服务
- 流属性/单位: 设备时间 / device*h
- 数量规则: 已归属原始原生量仅除N_F一次，每参考流；已per_F的量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_phone_device`
- 来源: `ghg-product-2011`

### 过程：合格护理交付 (`delivery`)

#### 输出

##### 产品流

###### 有限定非住院护理服务单位 (`reference_service`)

原始产出=N_F个已定义护理功能/程度分层F的完成单位；归一化产出=N_F/N_F=1 Item(s)，不是一条消息、护理人员分钟或未完成访视。

- 选定流: 有限定非住院护理服务单位
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_reference_service`
- 来源: `unsd-cpc3-2025`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| alloc_physical | all inventory rows | 优先拆分/直接计量；仅未分配剩余池按有据因果份额分配一次。人员任务时长或强度可帮助解释物理支持/待命驱动，但不自动是产出数量、通用分配权重或环境排放本身。相同F队列与其他需求、临床功能及供应责任分开。经济分配须证明物理关系不适用并披露敏感性。 | `ghg-product-2011` |
| alloc_boundaries | all inventory rows | 同一阶段外购护理/数字/运输/资产模块与拆分资源互斥。共用家庭/机构资源及跨供应方联合访视仅映射一次；两护士覆盖一对象不是两个相同完整产出。保留无法接触、备用、预留容量和实际升级/转介负担。不自动为临床改善、避免住院、减少访视、缩短时长或释放人员容量给信用。 | `ghg-product-2011` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_nursing_power | support | nursing_power | 实测记录及明确原生桥接 | 交流表初/末kWh；护理与其他家庭/机构负荷；充电边界；共用d/H；闲置责任；quantity_state；直接F或全用户池；共用时实际d/H；供应商R/U/功能/质量/容量/覆盖阶段；既往归属/归一证据；F/W/N_F | 校准交流计量；calc_power；仅电池/直流能量不确定墙端用电 | MJ | 逐任务/事件/计量区间；核对W | W=[t0,t1) | 选定F及其实际供应方/系统阶段 | 每参考流 | 记录身份；单位/状态；库存/寿命历史；阶段重叠；不确定性及核对 |
| cp_heat | support | heat | 实测记录及明确原生桥接 | 热表；MJ换算；调节面积/负荷时间；d/H；交付热阶段；quantity_state；直接F或全用户池；共用时实际d/H；供应商R/U/功能/质量/容量/覆盖阶段；既往归属/归一证据；F/W/N_F | 计量交付热量及因果份额；calc_utilities；剔除供应商已含燃料 | MJ | 逐任务/事件/计量区间；核对W | W=[t0,t1) | 选定F及其实际供应方/系统阶段 | 每参考流 | 记录身份；单位/状态；库存/寿命历史；阶段重叠；不确定性及核对 |
| cp_water | support | water | 实测记录及明确原生桥接 | 水表/收集体积；实际条件rho；任务日志；存储/非排水流；d/H；quantity_state；直接F或全用户池；共用时实际d/H；供应商R/U/功能/质量/容量/覆盖阶段；既往归属/归一证据；F/W/N_F | 计量kg或体积乘匹配密度；calc_utilities | kg | 逐任务/事件/计量区间；核对W | W=[t0,t1) | 选定F及其实际供应方/系统阶段 | 每参考流 | 记录身份；单位/状态；库存/寿命历史；阶段重叠；不确定性及核对 |
| cp_building | support | building | 实测记录及明确原生桥接 | 资产；A_all；有据L；y_W；直接A_F*y_F或全用户池；闲置/预留责任；寿命阶段/历史账；quantity_state；直接F或全用户池；共用时实际d/H；供应商R/U/功能/质量/容量/覆盖阶段；既往归属/归一证据；F/W/N_F | 资产及实测面积时间账；calc_building；服务与展开生命周期互斥 | m2*year | 逐任务/事件/计量区间；核对W | W=[t0,t1) | 选定F及其实际供应方/系统阶段 | 每参考流 | 记录身份；单位/状态；库存/寿命历史；阶段重叠；不确定性及核对 |
| cp_handrub | tasks | handrub | 实测记录及明确原生桥接 | 配方；期初末库存；接收/退回/转移；使用溶液体积；rho/浓度；quantity_state；直接F或全用户池；共用时实际d/H；供应商R/U/功能/质量/容量/覆盖阶段；既往归属/归一证据；F/W/N_F | 库存/配方核对；calc_consumption；有效乙醇质量不是成品溶液质量 | kg | 逐任务/事件/计量区间；核对W | W=[t0,t1) | 选定F及其实际供应方/系统阶段 | 每参考流 | 记录身份；单位/状态；库存/寿命历史；阶段重叠；不确定性及核对 |
| cp_gauze | tasks | gauze | 实测记录及明确原生桥接 | 敷料规格；使用数；仅干敷料单件质量；库存/退回；包装质量；供应商包装/灭菌阶段；quantity_state；直接F或全用户池；共用时实际d/H；供应商R/U/功能/质量/容量/覆盖阶段；既往归属/归一证据；F/W/N_F | 数量/库存及产品称量；calc_consumption；不固定每任务敷料数 | kg | 逐任务/事件/计量区间；核对W | W=[t0,t1) | 选定F及其实际供应方/系统阶段 | 每参考流 | 记录身份；单位/状态；库存/寿命历史；阶段重叠；不确定性及核对 |
| cp_irrigation_saline | tasks | irrigation_saline | 实测记录及明确原生桥接 | 产品/规格；开封/使用/废弃体积；库存/退回；rho；排液路线；quantity_state；直接F或全用户池；共用时实际d/H；供应商R/U/功能/质量/容量/覆盖阶段；既往归属/归一证据；F/W/N_F | 溶液库存/体积密度核对；calc_consumption；无规定使用量 | kg | 逐任务/事件/计量区间；核对W | W=[t0,t1) | 选定F及其实际供应方/系统阶段 | 每参考流 | 记录身份；单位/状态；库存/寿命历史；阶段重叠；不确定性及核对 |
| cp_glove | tasks | glove | 实测记录及明确原生桥接 | 使用数；未用退回；丁腈干单件质量；污染类别；quantity_state；直接F或全用户池；共用时实际d/H；供应商R/U/功能/质量/容量/覆盖阶段；既往归属/归一证据；F/W/N_F | 库存/数量乘实测单件质量；calc_consumption | kg | 逐任务/事件/计量区间；核对W | W=[t0,t1) | 选定F及其实际供应方/系统阶段 | 每参考流 | 记录身份；单位/状态；库存/寿命历史；阶段重叠；不确定性及核对 |
| cp_catheter | tasks | catheter | 实测记录及明确原生桥接 | 导管材料/规格；领用与未用退回数；干单件质量；既往/在用器械ID；更换/报废记录；quantity_state；直接F或全用户池；共用时实际d/H；供应商R/U/功能/质量/容量/覆盖阶段；既往归属/归一证据；F/W/N_F | 记录实际新消耗导管及期初在用状态；calc_consumption；不假定每访更换 | kg | 逐任务/事件/计量区间；核对W | W=[t0,t1) | 选定F及其实际供应方/系统阶段 | 每参考流 | 记录身份；单位/状态；库存/寿命历史；阶段重叠；不确定性及核对 |
| cp_drainage_bag | tasks | drainage_bag | 实测记录及明确原生桥接 | 袋材料；实际新袋数；PVC干单件质量；复用/更换日志；所含液体；quantity_state；直接F或全用户池；共用时实际d/H；供应商R/U/功能/质量/容量/覆盖阶段；既往归属/归一证据；F/W/N_F | 袋库存/数量及干质量；calc_consumption；区分器械与患者来源液体 | kg | 逐任务/事件/计量区间；核对W | W=[t0,t1) | 选定F及其实际供应方/系统阶段 | 每参考流 | 记录身份；单位/状态；库存/寿命历史；阶段重叠；不确定性及核对 |
| cp_syringe | tasks | syringe | 实测记录及明确原生桥接 | 筒体使用数；仅筒体质量；库存/退回；药物/剂型或样本关联；部件边界；quantity_state；直接F或全用户池；共用时实际d/H；供应商R/U/功能/质量/容量/覆盖阶段；既往归属/归一证据；F/W/N_F | 分离筒体称量/数量乘单件质量；calc_consumption；针头/密封/包装不合并同一PVC/PP质量 | kg | 逐任务/事件/计量区间；核对W | W=[t0,t1) | 选定F及其实际供应方/系统阶段 | 每参考流 | 记录身份；单位/状态；库存/寿命历史；阶段重叠；不确定性及核对 |
| cp_needle | tasks | needle | 实测记录及明确原生桥接 | 针头数；仅钢干单件质量；型号；库存/退回；使用后处置轨迹；quantity_state；直接F或全用户池；共用时实际d/H；供应商R/U/功能/质量/容量/覆盖阶段；既往归属/归一证据；F/W/N_F | 数量及核验钢质量；calc_consumption；材料及制剂增补保持原子化 | kg | 逐任务/事件/计量区间；核对W | W=[t0,t1) | 选定F及其实际供应方/系统阶段 | 每参考流 | 记录身份；单位/状态；库存/寿命历史；阶段重叠；不确定性及核对 |
| cp_bp_monitor | tasks | bp_monitor | 实测记录及明确原生桥接 | 资产ID；直接F小时或全用户池小时；归属闲置；H_life；校准/维护/退役；期初在用；累计份额；quantity_state；直接F或全用户池；共用时实际d/H；供应商R/U/功能/质量/容量/覆盖阶段；既往归属/归一证据；F/W/N_F | 使用/事件及资产账；calc_device；不按每访购新监测器 | device*h | 逐任务/事件/计量区间；核对W | W=[t0,t1) | 选定F及其实际供应方/系统阶段 | 每参考流 | 记录身份；单位/状态；库存/寿命历史；阶段重叠；不确定性及核对 |
| cp_infant_scale | tasks | infant_scale | 实测记录及明确原生桥接 | 秤ID；实际使用/归属闲置小时；直接F或池；H_life；校准；期初在用；寿命账；quantity_state；直接F或全用户池；共用时实际d/H；供应商R/U/功能/质量/容量/覆盖阶段；既往归属/归一证据；F/W/N_F | 临床测量及设备日志；calc_device；体重作临床限定，不作服务产出 | device*h | 逐任务/事件/计量区间；核对W | W=[t0,t1) | 选定F及其实际供应方/系统阶段 | 每参考流 | 记录身份；单位/状态；库存/寿命历史；阶段重叠；不确定性及核对 |
| cp_gauze_waste | tasks | gauze_waste | 实测记录及明确原生桥接 | 纱布废物净kg；毛重/皮重；滞留液；干湿基；当地污染分类；处理；quantity_state；直接F或全用户池；共用时实际d/H；供应商R/U/功能/质量/容量/覆盖阶段；既往归属/归一证据；F/W/N_F | 分类称量及去向；calc_waste；不单凭产品类型推定感染 | kg | 逐任务/事件/计量区间；核对W | W=[t0,t1) | 选定F及其实际供应方/系统阶段 | 每参考流 | 记录身份；单位/状态；库存/寿命历史；阶段重叠；不确定性及核对 |
| cp_catheter_waste | tasks | catheter_waste | 实测记录及明确原生桥接 | 报废导管ID/数；硅胶净质量；滞留液；感染类别；转移/处理；quantity_state；直接F或全用户池；共用时实际d/H；供应商R/U/功能/质量/容量/覆盖阶段；既往归属/归一证据；F/W/N_F | 实际报废账及净称量；calc_waste；识别既往使用及当前责任 | kg | 逐任务/事件/计量区间；核对W | W=[t0,t1) | 选定F及其实际供应方/系统阶段 | 每参考流 | 记录身份；单位/状态；库存/寿命历史；阶段重叠；不确定性及核对 |
| cp_needle_waste | tasks | needle_waste | 实测记录及明确原生桥接 | 针头毛kg；容器皮重；非钢kg；药物污染；处置联单；quantity_state；直接F或全用户池；共用时实际d/H；供应商R/U/功能/质量/容量/覆盖阶段；既往归属/归一证据；F/W/N_F | 分类称量实际针头废物流；calc_waste | kg | 逐任务/事件/计量区间；核对W | W=[t0,t1) | 选定F及其实际供应方/系统阶段 | 每参考流 | 记录身份；单位/状态；库存/寿命历史；阶段重叠；不确定性及核对 |
| cp_wrapper_waste | tasks | wrapper_waste | 实测记录及明确原生桥接 | 仅干纸kg；包装数；含水；污染；供应商包装覆盖；处理；quantity_state；直接F或全用户池；共用时实际d/H；供应商R/U/功能/质量/容量/覆盖阶段；既往归属/归一证据；F/W/N_F | 材料特定称量；calc_waste；敷料供应商已含包装时不重复其制造 | kg | 逐任务/事件/计量区间；核对W | W=[t0,t1) | 选定F及其实际供应方/系统阶段 | 每参考流 | 记录身份；单位/状态；库存/寿命历史；阶段重叠；不确定性及核对 |
| cp_wastewater | tasks | wastewater | 实测记录及明确原生桥接 | 液体来源体积/密度；冲洗使用/排出；患者来源液；滞留体积；储量变化；入网/收集去向；quantity_state；直接F或全用户池；共用时实际d/H；供应商R/U/功能/质量/容量/覆盖阶段；既往归属/归一证据；F/W/N_F | 计量流或闭合有据质量平衡；calc_liquid；不重复固废所含滞留液 | kg | 逐任务/事件/计量区间；核对W | W=[t0,t1) | 选定F及其实际供应方/系统阶段 | 每参考流 | 记录身份；单位/状态；库存/寿命历史；阶段重叠；不确定性及核对 |
| cp_nurse_travel | mobile | nurse_travel | 实测记录及明确原生桥接 | 路线/路段ID；实际方式；路段km；停靠/服务键；失败停靠；共用责任d/H；自有或外购运输阶段；quantity_state；直接F或全用户池；共用时实际d/H；供应商R/U/功能/质量/容量/覆盖阶段；既往归属/归一证据；F/W/N_F | GPS/调度及因果路线责任；calc_transport；完整运输模块与自有车辆/燃料阶段互斥 | vehicle*km | 逐任务/事件/计量区间；核对W | W=[t0,t1) | 选定F及其实际供应方/系统阶段 | 每参考流 | 记录身份；单位/状态；库存/寿命历史；阶段重叠；不确定性及核对 |
| cp_telephone | digital | telephone | 实测记录及明确原生桥接 | 通话/线程键；供应商原生通话/承载分钟；连接/建立/失败尝试；供应商R/单位/阶段；端点；quantity_state；直接F或全用户池；共用时实际d/H；供应商R/U/功能/质量/容量/覆盖阶段；既往归属/归一证据；F/W/N_F | 实际通话/供应商活动；calc_digital；模块未含建立/闲置时据实补充，不宣称零 | call*min | 逐任务/事件/计量区间；核对W | W=[t0,t1) | 选定F及其实际供应方/系统阶段 | 每参考流 | 记录身份；单位/状态；库存/寿命历史；阶段重叠；不确定性及核对 |
| cp_sms | digital | sms | 实测记录及明确原生桥接 | 逻辑线程/消息键；实际编码分段数；重试；交付/失败状态；供应商分段与消息定义；quantity_state；直接F或全用户池；共用时实际d/H；供应商R/U/功能/质量/容量/覆盖阶段；既往归属/归一证据；F/W/N_F | 供应商/日志实际分段，供应单位不同时须有据转换；calc_digital | segment | 逐任务/事件/计量区间；核对W | W=[t0,t1) | 选定F及其实际供应方/系统阶段 | 每参考流 | 记录身份；单位/状态；库存/寿命历史；阶段重叠；不确定性及核对 |
| cp_phone_device | digital | phone_device | 实测记录及明确原生桥接 | 资产；直接F小时或全用户池小时；闲置；H_life；充电边界；维修/退役；全用户累计账；quantity_state；直接F或全用户池；共用时实际d/H；供应商R/U/功能/质量/容量/覆盖阶段；既往归属/归一证据；F/W/N_F | 实际活动/资产寿命证据；calc_device；不重复数字供应商模块已含设备阶段 | device*h | 逐任务/事件/计量区间；核对W | W=[t0,t1) | 选定F及其实际供应方/系统阶段 | 每参考流 | 记录身份；单位/状态；库存/寿命历史；阶段重叠；不确定性及核对 |
| cp_reference_service | delivery | reference_service | 实测记录及明确原生桥接 | F任务/需求/强度/时长/对象；唯一护理个案/接触键；合格负责从业者；完成记录；实际任务/覆盖程度；交接/转介；失败；W | cp_service临床护理记录去重；仅行政联系或尝试不计完成 | Item(s) | 逐任务/事件/计量区间；核对W | W=[t0,t1) | 选定F及其实际供应方/系统阶段 | 原始完成产出N_F Item(s)；归一化N_F/N_F=1 Item(s) | 记录身份；单位/状态；库存/寿命历史；阶段重叠；不确定性及核对 |
| cp_service | delivery | nursing_endpoint | 合格任务/覆盖及护理记录账 | F需求/对象/任务/强度/时长；非住院状态；负责资质；人员小时与对象覆盖小时；临床线程/护理计划键；计划/交付/失败/取消/待命；实际起止；交接/转介；供应阶段；W | 签署护理记录及交付任务/覆盖/远程事件终点去重；核对调度、联系及人员日志，含开放事件和共用团队工作 | Item(s) | 逐实际终点；适用时记录持续覆盖区间 | W=[t0,t1) | 单一同质F；病例组合和责任明确 | N_F=不同实际完成F终点数；部分/失败/待命数量及负担另列 | 去标识键；资质证据；实际程度；临床记录闭环；不走消息至服务捷径 |

### 计算规则

以下为本PCR作者提出的前景操作化方法，待独立科学审核。UN定义类别；护理/健康访视来源示例任务及变化需求/渠道；GHG指导提供通用功能单位/边界/分配原则。均未规定这些公式、清单剂量/范围或通用临床配方。所有输入有限；原生量及时长非负，密度/单件质量/寿命及供应商/驱动分母为正，且F、单位、组成、场址/系统及周期匹配。未知换算/残差保持缺口。原生量生产、一次物理归属、供应商q/R缩放及一次N_F归一为独立阶段。

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| native_state | all inventory rows | 每个生产者声明quantity_state：pool_unallocated为原始全用户原生池；cohort_attributed为已归属F；per_F为已归一。仅互斥池采用X_attr=X_direct_F+(d/H)*X_shared_all，H>0、0<=d<=H且全用户份额和为1。直接或已归属设备/面积/运输/废物输出不再乘份额，剩余共享池=0。per_F须有既往归属/归一证据，不再除N_F。物理驱动及责任含失败工作、必要备用/待命及闲置容量；不假定不同护理分层强度相同。 | 全部原生协议; cp_service | X_attr | `ghg-product-2011` |
| calc_power | nursing_power | E=(meter_end_kWh-meter_start_kWh)*3.6 MJ/kWh，核对电表重置/外送符号。求直接F交流量或互斥全用户池，再仅按native_state一次。实测电池/直流负荷须经实际充电/损失桥接至墙端交流，不假定完美效率。供应商已含/设备分表阶段仅扣一次。 | cp_nursing_power | E_attr MJ | `ghg-product-2011` |
| calc_utilities | heat, water | 热量Q=(meter_end-meter_start)*u_to_MJ，因子有限正且有据。水m=V_m3*rho_kg_per_m3，密度有限正并匹配温度/组成，或直接测kg。两者量纲不同，不能互代。仅归属有据护理任务/支持需求；直接F与共用池明确并仅分配一次。 | cp_heat; cp_water | 原生MJ；kg分别记录 | `ghg-product-2011` |
| calc_consumption | handrub, gauze, irrigation_saline, glove, catheter, drainage_bag, syringe, needle | 逐具体材料/配方，consumed=期初未用量 opening_unused + 外部接收量 external_receipts - 期末未用量 closing_unused - 未用退回量 unused_returns - 外部转移量 external_transfers。实际领用/开封产品须与使用及可归属废弃核对，不将未来剩余库存计本期消耗。数量/长度乘实测正单位材料质量；溶液m_kg=V_mL/1000*rho_kg_per_L，rho>0，或直接质量。活性成分或药物IU不替代制剂质量。既有在用导管/袋须跟踪但不按每护理访视重购，仅计实际新更换。外购成品已含包装/灭菌阶段与拆分组分互斥；每种其他聚合物、药品/剂型、包装件及实际属于F的处方给药（含患者自供药）均须独立原子行及库存/制剂桥接。本PCR不规定任意药品清单。 | 各具体库存/制剂协议 | 原生消耗kg | `ghg-product-2011` |
| calc_device | bp_monitor, infant_scale, phone_device | 选择时长模式：全用户Q_device=(h_active_all+h_idle_all)*(d/H)，H>0且两项时长覆盖完整共享池；直接F Q_device=h_active_F+h_idle_F，不再乘d/H。混合路径仅用互斥直接/共享时长一次。结果为cohort_attributed device*h。期初在用资产即使未新购也贡献当前F寿命份额。有据H_life>0且寿命驱动/闲置约定一致时，替代展开B_attr=B_life*Q_device/H_life。原生服务供应缩放与展开寿命互斥，不再次除寿命。跨全用户/时期累计sum(Q_device/H_life)<=1，完整寿命终结须将含归属闲置/提前退役的全部受益对象核对至1。未知寿命须明确证据/不确定性情景并待审，不设默认寿命。保留历史份额，寿命修订时重估剩余份额，不默改历史。 | cp_bp_monitor; cp_infant_scale; cp_phone_device | Q_device device*h或展开B_attr | `ghg-product-2011` |
| calc_building | building | 全用户池Q_area=A_all*y_W*(d/H)，H>0；直接F Q_area=sum A_F*y_F，不再乘份额。空间须互斥，含归属预留/闲置责任。结果为cohort_attributed m2*year。完整资产面积A_all>0、有据寿命L>0时，选择原生服务q/R或替代展开B_attr=B_life*Q_area/(A_all*L)，不并用或再次除寿命。全用户/全时期累计sum(Q_area/(A_all*L))<=1；完整寿命分配核对至1，含归属非生产/提前退役责任。保留旧账，寿命变化重估剩余份额；未知寿命为声明待审情景。仅同处家庭/机构不使全部建筑负担归护理。 | cp_building | Q_area m2*year或展开B_attr | `ghg-product-2011` |
| calc_transport | nurse_travel | Q_vehicle_attr=sum_leg km_leg*a_legF，路段份额采用有据因果路线/停靠/服务责任驱动d_legF/H_leg，H_leg>0且各接收者份额和为1。保留关联多停靠路线、实际方式及失败/中止出诊；返程/空驶/待命仅归属一次，不编每单位一次驾车均值。同停靠多个护理任务不重复整趟行程。结果为cohort_attributed，不再乘共享份额。完整外购运输q/R与自营展开逐路段/阶段互斥。自有车辆须独立建立实际燃料/电力、车辆生命周期及每项有据燃烧排放，并有物理计量/碳或能源桥接；供应商模块已含则不再加。无实际路线证据为缺口，不是零出行。 | cp_nurse_travel | Q_vehicle_attr vehicle*km | `ghg-product-2011` |
| calc_digital | telephone, sms | 区分原生资源：电话q_call为实际与供应商匹配的通话/承载分钟；q_SMS为实际编码传输分段，按供应覆盖包括重试。逻辑消息可多分段；供应商按消息、字节、连接段或其他单位时须实际证据转换。逐资源关联临床线程/事件及共用待机/值班责任；不把一消息、通话分钟或员工回复自动计一个护理产出。声明来源量为pool_unallocated/cohort_attributed/per_F并走单一归属路径。实际数据/服务器/存储/其他渠道须有独立准确原生量及实际供应商R/阶段；无默认字节、复制或保留时间。匹配端点寿命和交流充电阶段，防重复覆盖。 | cp_telephone; cp_sms; cp_phone_device | q_call call*min；q_SMS segment分开 | `ghg-product-2011` |
| calc_liquid | wastewater | m_out=m_task_water+m_irrigation+m_patient_origin+m_other_actual_inputs-m_retained-m_nonsewer_outlets-delta_storage，各质量项独立实测或按匹配状态/组成密度由体积换算。患者来源液体不是购入护理用水。不将导管/纱布/袋废物所含滞留液与本流重复。声明入网或收集临床废物处理。负值/未解释残差保持未解决，不截断。任何基本污染物排放须物质/归趋/介质证据并独立原子行，不从废水kg套通用因子。 | cp_water; cp_irrigation_saline; cp_wastewater; 相关固废记录 | m_out kg | `ghg-product-2011` |
| calc_waste | gauze_waste, catheter_waste, needle_waste, wrapper_waste | 实体waste_i=gross_i - container_tare_i - nonselected_components_i（三项依次为毛重、容器皮重及非选定组分质量），或实际报废/使用数乘核验单件质量，污染/含水/残余组成须匹配处理数据集。复用资产/产品跨用户/时期时，当前实体报废/转移与寿命归属处置分账。选择的归属视图须匹配F：完整寿命模块已含处置不再相加；拆分制造/使用/处置须分配同一实际或有据寿命责任，保留历史及情景账。患者液体、药物残留、非选定聚合物/金属及包装均有独立身份，不用医疗废物集合流。 | 各具体废物协议 | 原生或寿命归属废物kg，声明视图 | `ghg-product-2011` |
| supplier_scale | all inventory rows | 每个实际供应商清单向量B_R须记录有限正原生参考R、原生单位U、功能/质量/容量、覆盖阶段及边界。q须匹配U及服务/材料语义；跨量纲转换须实际证据，否则待审。原始队列路径：multiplier=X_attr/R，B_cohort=B_R*multiplier，B_perF=B_cohort/N_F，仅一次。已每F路径：x_perF=X_attr/N_F或经核验既往归一量；multiplier=x_perF/R，B_perF=B_R*multiplier，不再除N_F。同一阶段两路互斥。原生服务供应向量与展开寿命清单为替代，绝不相加。不假定R=1，不互换设备数/小时、材料kg、运输距离或护理单位。缩放前记录排除重叠阶段。 | 各实际供应商协议; quantity_state; N_F | B_perF | `ghg-product-2011` |
| normalize_service | all inventory rows | 对单一同质F且N_F>0，先求原始原生量，未分配池仅归属一次为X_attr；cohort_attributed非参考每服务量=X_attr/N_F，严格一次。已经per_F的量不再除。参考原始产出=N_F Item(s)，归一产出=N_F/N_F=1 Item(s)，不再对字面量1除一次。失败、无法接触、取消/部分工作及备用负担保留在匹配分子/责任账，不伪造完整产出。完整护理计划/疗程结果须关联全部任务/资源及跨供应方/窗口明确起终点/交接，不以年度资源除出院数代替。 | cp_service; 全部原生协议 | 每一个F的原生量 | `ghg-product-2011` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_need | delivery | 保留对象需求/急性程度/依赖、任务组成、强度、实际时长、团队资质、交付程度及结局；不跨不同服务混用护理分钟或访视因子。描述代表性抽样、季节、样本量、未完成/开放事件及不确定性，保护患者隐私。 | `unsd-cpc3-2025`; `gov-health-visiting`; `nhs-district-nursing` |
| dq_trace | all inventory rows | 保留库存、计量、实际供应商R、资产历史、路线/联系及服务终点关联。披露估算、遗漏任务、容量不足、身份不可得及缺失阶段，不编造用量、因子或临床等价。实际缺席流须有证据；适用缺失流不能变零。 | `ghg-product-2011` |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_boundary | delivery | 核验非住院状态、合格护理责任及实际任务功能；拆分分娩监督、医生/理疗、社会照护及整机构产出。仅场所、人员职称或收费标签不能证明93192适用。 | `unsd-cpc3-2025` |
| validate_quantity | all inventory rows | 要求同质F及正N_F；不重复团队/远程/消息/服务计数。原生状态、一次分配、实际同量纲供应商R及一次归一须可追踪；服务原始N_F变1，不是1/N_F。核对库存变化、消耗与采购、废水及复用寿命历史。未解释/负平衡或未知适用路线保持研究阻断。 | `ghg-product-2011` |
| validate_identity | all inventory rows | 绑定UUID交付前按官方直读记录逐原子流核验身份/类型/本地名及属性/单位链。参考产品身份按候选契约保持未解决；数量/能量支持不提供产品流。机械通过不等于身份完整、科学批准或治疗获益证据。 | `ghg-product-2011` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 归因型同质非住院护理服务清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 研究及身份审核后用于匹配F服务建模 |
| excluded_use | 临床处方；替代社会照护；整机构足迹改标护理；通用访视/分钟因子或机构/渠道优越性声明 |
| required_metadata | 全部参考限定；N_F/W；实际任务/需求/时长/团队；非住院/功能拆分；失败/待命工作；库存/资产/运输/数字/原生状态/供应商R阶段 |
| required_quality_disclosure | 适用资源/身份/阶段缺失；不确定性；照护质量/可比性；闲置容量；隐私和样本代表性 |
| update_trigger | 护理任务/需求/强度/渠道/团队责任、库存/配方、路线、资产、供应商或处置改变 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 506–510 (93192 and neighbors on 508). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整类别/功能及相邻产出边界 |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), chapters 6–9, PDF pp. 30, 33, 38, 44, 64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅通用服务功能单位、范围及分配；护理公式/资本/出行/数字选择为作者扩展 |
| who-waste-2024 | official_guidance | WHO Health-care waste (24 October 2024), Types of waste and Waste management. https://www.who.int/news-room/fact-sheets/detail/health-care-waste | 分类及实际处理路线；不采用通用医院/护理废物强度 |
| nhs-district-nursing | official_guidance | Sandwell and West Birmingham NHS Trust, District Nursing, Services / What happens during your visit? https://www.swbh.nhs.uk/services/district-nursing/ | 实际护理评估/任务/建议示例；当地成人/足不出户资格不强加全类别，不规定具体材料/剂量 |
| gov-health-visiting | official_guidance | GOV.UK Part 2: health visiting (ages 0 to 5), updated 12 March 2026, needs/levels/reviews/growth monitoring. https://www.gov.uk/government/publications/delivery-of-the-healthy-child-programme/part-2-health-visiting-ages-0-to-5 | 产妇儿童预防护理、变化需求/强度及责任；当地法定时间表和年龄限制不通用化 |
| nhs-digital-health-visiting | official_guidance | Kent Community Health NHS Foundation Trust, Contact health visiting. https://family.kentcht.nhs.uk/support/your-family/health-visiting-services-for-you/contact-health-visiting/ | 仅实际电话/文字/诊所建议入口示例；渠道/联系邀请不能证明合格完整护理事件 |
