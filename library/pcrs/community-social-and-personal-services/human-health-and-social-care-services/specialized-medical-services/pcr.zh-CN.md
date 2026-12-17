---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.specialized-medical-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 专科医疗服务

## 1. 范围与适用性

本类别覆盖专科咨询（含儿科、妇产科、神经科、精神科及外科咨询）、透析/化疗/胰岛素/呼吸/放射治疗及类似门诊治疗，以及包括X光、心电图、内镜在内的医学影像分析解释。跨专科诊所、门诊、家庭、企业、学校、电话和互联网交付，跨供应方及品牌。不以单一诊断、设备型号或治疗示例界定全类别。排除医院住院服务（9311）、非医生专业人员分娩服务（93191）、独立供应医学实验室服务（93195）及不含分析解释的诊断影像采集（93196）。全科医疗（93121）和牙科（93123）保持独立。整合采集/实验室/治疗投入可支持选定专科服务，但不能仅因被购入而另计93122产出。[unsd-cpc3-2025]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.specialized-medical-services |
| classification_refs | CPC 3.0: 9 社区、社会和个人服务 > 93 人类健康和社会照护服务 > 931 人类健康服务 > 9312 医疗和牙科服务 > 93122 专科医疗服务 |
| covered_products | 全部明确定义的专科咨询、治疗和医学影像解释分层 |
| excluded_products | 9311; 93191; 93195; 93196 不含解释；全科/牙科 |
| representative_product | 一个声明的同质专科服务分层F |
| production_route | 转介/评估 > 实际选定咨询/治疗/解释 > 有记录交付终点 |
| market_state | 已交付有限定服务；不假定治愈或临床疗效可比 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 仅提供一个选定分层F：咨询、明确定义的治疗单次、完整定义疗程或医学影像解释报告 |
| How much | 1 Item(s)，一个完成且有记录的F服务单位；不同分层类型及方式不可互换 |
| How well | 声明专科、临床功能/适应证、病例组合/严重程度/年龄、渠道、治疗方案/剂型/设备/质量和报告/终点定义；不推断临床优越性 |
| How long or cycle | 记录实际事件时长或完整起终点疗程/周期，含计划、准备、监测及声明随访；保留W及跨窗口资源归属 |
| reference_flow_link | reference_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 有限定专科医疗服务单位 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 分层F; 专科/适应证/病例组合; 咨询/单次/疗程/报告终点; 实际渠道/地点; 时长; 治疗剂型/剂量/质量; 计划与实际疗程/分次; 采集与解释边界; 转介/部分供应方阶段图; W/N_F; 失败/部分工作; 供应阶段; 资产/分配; 出行; 不确定性/结局 |

每份数据包须携带全部适用必需限定。服务产品UUID未解决。已核验数量属性/单位组仅计明确定义服务单位，绝不替代产品流身份。咨询、透析单次、输液单次、放疗分次、完整疗程及签署解释报告须分别作为F数据集/结果，不得相加为等价次数或推定跨分层换算。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| service_count | reference_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | N_F>0为实际完成F终点的去重数量。接收指交付规定医疗服务/报告，不是康复或正常诊断。部分/取消工作保留资源负担但不计完整单位，另行披露。一次实际远程交互不按每端点或每参与人各计一次。 |
| course_scope | reference_service | 有限定服务数 | Item(s) | 单次和完整疗程分别定义，记录实际方案、计划/交付剂量/分次及临床完成/终止终点。完整疗程负担须关联全部单次/供应方/窗口的完整资源，不用年度资源除疗程出院数代替，也不假定每疗程次数。 |
| power_unit | support_power, dialysis_power, radiation_power, concentrator_power | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 记录交流kWh乘3.6=MJ，仅换算一次；通用电力流不确定地域、供应方、电压及组合。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 声明转介/评估及选定服务责任；记录既往诊断、准备及设备由谁提供 |
| starting_condition_role | 功能服务入口，不用于将上游采购/资本或准备归零 |
| product_classification_scope | CPC 3.0 93122 |
| recursive_input_rule | 按准确功能/单位/质量/供应阶段约束购入专科模块，在核验模块处停止递归。部分供应服务仍是部分投入；不得将同一购入/报告阶段重复计为产出。 |
| upstream_dataset_requirement | 阶段覆盖匹配的材料/制剂、能水、设备/建筑、ICT、出行及废物处理数据集 |
| disclosure | 服务分层、实际路径、机构/家庭/远程范围、采集/报告拆分、未完成服务、疗程终点、资本、外包及未解决身份 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| sb_profiles | delivery | 咨询产出须记录专科评估/建议/计划交付；解释产出须有明确图像/曲线集、方式、签署/授权分析报告及接收终点。仅影像采集或实验室测量不是该产出。治疗产出记录实际交付单次或明确定义完整疗程。 | `unsd-cpc3-2025` |
| sb_resources | all inventory rows | 纳入可归属F的准备、交付、监测/恢复、药品/制剂、实际水处理、耗材、设备/建筑生命周期、公用工程、实际运输及废物处理。ICT和家庭资源须按实际共用归属。采集/计划/实验室投入可整合或购入，但范围/单位须匹配，防止供应模块和前景资源重叠。 | `ghg-product-2011`; `niddk-hemodialysis`; `nci-chemotherapy`; `nci-radiotherapy` |
| sb_allroutes | all inventory rows | 下列卡为具体条件示例，不是固定治疗配方或穷尽身份清单。只要UN边界适用，全部实际治疗，包括腹膜透析或其他肾替代、口服/注射药物、呼吸设备、放疗技术及专科操作均保留本类别。每种实际材料、剂型、燃料、制冷剂、设备服务、废物和物质特定基本排放各自增加原子交换及专属协议。物理缺席须有证据方可not_applicable；适用但未测量/未知的路径保持缺失，不得归零。 | `unsd-cpc3-2025`; `who-waste-2024` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| support | 共用临床支持 | required | 选定分层所需实际物理支持 | foreground | 1 Item(s) |
| delivery | 专科服务交付 | required | 选定F分层 | foreground | 1 Item(s) |
| dialysis | 透析路径 | conditional | 实际透析治疗 | foreground | 1 Item(s) |
| drugs | 药品配制及给药 | conditional | 实际药品/制剂使用 | foreground | 1 Item(s) |
| radiation | 放射治疗路径 | conditional | 实际放射治疗 | foreground | 1 Item(s) |
| respiratory | 呼吸治疗路径 | conditional | 实际呼吸治疗 | foreground | 1 Item(s) |

### 过程：共用临床支持 (`support`)

#### 输入

##### 产品流

###### 电力，交流电 (`support_power`)

实际专科交付/支持，包括解释工作站、远程终端及待机；剔除独立计量治疗用电。

- 选定流: 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位: 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_support_power`
- 来源: `ghg-product-2011`

###### 外购热水热量 (`heat`)

外购交付热量时适用，不重复供应商燃料。

- 选定流: 外购热水热量
- 流属性/单位: 能量 / MJ
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_heat`
- 来源: `ghg-product-2011`

###### 饮用自来水 (`water`)

实际非透析支持用水；专用透析用水单列。

- 选定流: 饮用自来水
- 流属性/单位: 质量 / kg
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_water`
- 来源: `ghg-product-2011`

###### 次氯酸钠水溶液消毒剂 (`cleaner`)

仅实际使用该配方时适用；其他消毒剂分别增补原子行。

- 选定流: 次氯酸钠水溶液消毒剂
- 流属性/单位: 质量 / kg
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_cleaner`
- 来源: `who-waste-2024`

###### 丁腈检查手套 (`glove`)

实际使用；普通、感染性及细胞毒性污染处置路线分开。

- 选定流: 丁腈检查手套
- 流属性/单位: 质量 / kg
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_glove`
- 来源: `ghg-product-2011`

###### 聚丙烯注射器筒体 (`syringe`)

实际注射/输液使用；针头、密封件及包装分别建交换。

- 选定流: 聚丙烯注射器筒体
- 流属性/单位: 质量 / kg
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_syringe`
- 来源: `ghg-product-2011`

###### 专科医疗建筑使用服务 (`building`)

诊所、治疗室及实际归属的远程/家庭空间；覆盖生命周期阶段。

- 选定流: 专科医疗建筑使用服务
- 流属性/单位: 面积时间 / m2*year
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_building`
- 来源: `ghg-product-2011`

###### 患者道路运输服务 (`travel`)

纳入可归属出行时记录实际车辆方式及共乘/空驶段；员工/探视出行另行披露。

- 选定流: 患者道路运输服务
- 流属性/单位: 车辆距离 / vehicle*km
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_travel`
- 来源: `ghg-product-2011`

###### 视频咨询传输服务 (`remote_link`)

仅实际视频咨询或使用该服务的远程解释传输；纯电话及其他ICT服务分别记录。

- 选定流: 视频咨询传输服务
- 流属性/单位: 会话时间 / session*min
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_remote_link`
- 来源: `ghg-product-2011`

#### 输出

##### 废物流

###### 临床生活污水 (`support_wastewater`)

实际生活污水流，剔除单列透析排液。

- 选定流: 临床生活污水
- 流属性/单位: 质量 / kg
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_support_wastewater`
- 来源: `who-waste-2024`

###### 使用后皮下注射钢针 (`sharps`)

实际使用时；存在细胞毒性污染针头时另行分类。

- 选定流: 使用后皮下注射钢针
- 流属性/单位: 质量 / kg
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_sharps`
- 来源: `who-waste-2024`

###### 废瓦楞纸板 (`cardboard`)

仅实际瓦楞包装废物；无自动替代生产信用。

- 选定流: 废瓦楞纸板
- 流属性/单位: 质量 / kg
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_cardboard`
- 来源: `who-waste-2024`

### 过程：专科服务交付 (`delivery`)

#### 输出

##### 产品流

###### 有限定专科医疗服务单位 (`reference_service`)

一个已选择的同质功能分层；原始产出=N_F服务单位，归一化产出=N_F/N_F=1 Item(s)。

- 选定流: 有限定专科医疗服务单位
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_reference_service`
- 来源: `unsd-cpc3-2025`

### 过程：透析路径 (`dialysis`)

#### 输入

##### 产品流

###### 电力，交流电 (`dialysis_power`)

实际透析设备和现场水处理、准备/消毒、监测及归属待机。

- 选定流: 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位: 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_dialysis_power`
- 来源: `niddk-hemodialysis`

###### 透析纯化用饮用自来水 (`dialysis_feedwater`)

仅现场纯化进水；区分产水及浓水量；同一水不得同时计外购纯化水。

- 选定流: 透析纯化用饮用自来水
- 流属性/单位: 质量 / kg
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_dialysis_feedwater`
- 来源: `niddk-hemodialysis`

###### 血液透析用纯化水 (`purified_water`)

仅外购纯化水路径；供应阶段及水质须匹配。现场内部产水不作第二外部投入。

- 选定流: 血液透析用纯化水
- 流属性/单位: 质量 / kg
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_purified_water`
- 来源: `niddk-hemodialysis`

###### 碳酸氢钠粉末 (`bicarbonate`)

仅实际采用该组分现场配制；声明具体纯度/配方。

- 选定流: 碳酸氢钠粉末
- 流属性/单位: 质量 / kg
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_bicarbonate`
- 来源: `niddk-hemodialysis`

###### 血液透析酸性浓缩液 (`acid_concentrate`)

实际配方酸性浓缩液，声明组成/稀释；不是通用化学品选择器。

- 选定流: 血液透析酸性浓缩液
- 流属性/单位: 质量 / kg
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_acid_concentrate`
- 来源: `niddk-hemodialysis`

###### 即用型血液透析液 (`premixed_dialysate`)

仅外购预混路径；每种具体组成为独立流；不重复其供应商已含水或组分。

- 选定流: 即用型血液透析液
- 流属性/单位: 质量 / kg
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_premixed_dialysate`
- 来源: `niddk-hemodialysis`

###### 聚砜血液透析器 (`dialyzer`)

卡采用归属F队列的新滤器制造当量Q_filter_equiv，并包含期初在用滤器份额；实体新购库存P_new仅作核对，绝不追加为第二制造量。每种实际滤器技术独立命名，实际/有据复用寿命和历史修订明确。

- 选定流: 聚砜血液透析器
- 流属性/单位: 滤器数量 / Item(s)
- 数量规则: F队列新滤器当量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_dialyzer`
- 来源: `niddk-hemodialysis`

###### PVC血液透析血路管 (`dialysis_tube`)

仅实际PVC血路管；针头、其他聚合物及包装单列。

- 选定流: PVC血液透析血路管
- 流属性/单位: 质量 / kg
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_dialysis_tube`
- 来源: `niddk-hemodialysis`

###### 血液透析机使用服务 (`dialysis_machine`)

仅实际使用该设备路径时；制造、维护、退役及归属闲置均保留一次。

- 选定流: 血液透析机使用服务
- 流属性/单位: 设备时间 / device*h
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_dialysis_machine`
- 来源: `niddk-hemodialysis`

#### 输出

##### 废物流

###### 使用后血液透析液 (`spent_dialysate`)

实际排出透析液，与反渗透浓水及生活污水分开；声明污染及去向。

- 选定流: 使用后血液透析液
- 流属性/单位: 质量 / kg
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_spent_dialysate`
- 来源: `niddk-hemodialysis`

###### 反渗透浓水 (`ro_reject`)

仅现场反渗透浓水；记录复用去向，不自动赋予淡水信用。

- 选定流: 反渗透浓水
- 流属性/单位: 质量 / kg
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_ro_reject`
- 来源: `niddk-hemodialysis`

###### 使用后聚砜血液透析器 (`used_dialyzer`)

卡采用同一F队列的寿命处置归属质量Q_filter_waste_attr；实体当期报废M_ret另账报告，不与之相加。完整滤器寿命模块已含处置时不再加本拆分处置背景。

- 选定流: 使用后聚砜血液透析器
- 流属性/单位: 质量 / kg
- 数量规则: F队列寿命处置归属质量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_used_dialyzer`
- 来源: `who-waste-2024`

### 过程：药品配制及给药 (`drugs`)

#### 输入

##### 产品流

###### 盐酸多柔比星注射液 (`doxorubicin`)

仅实际使用该成品制剂的条件示例，绝不是推荐方案；其他化疗药品/剂型各自建行。

- 选定流: 盐酸多柔比星注射液
- 流属性/单位: 质量 / kg
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_doxorubicin`
- 来源: `nci-chemotherapy`

###### 0.9%氯化钠输液 (`saline`)

实际稀释/冲洗/支持液，与化疗药品分开；其他浓度单列。

- 选定流: 0.9%氯化钠输液
- 流属性/单位: 质量 / kg
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_saline`
- 来源: `nci-chemotherapy`

###### 人胰岛素注射液 (`insulin`)

胰岛素治疗实际采用该制剂时；声明具体规格；其他胰岛素产品分别记录。

- 选定流: 人胰岛素注射液
- 流属性/单位: 质量 / kg
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_insulin`
- 来源: `unsd-cpc3-2025`

###### PVC静脉输液管 (`infusion_tube`)

实际输液聚合物；药物残留及非PVC部件分别追踪。

- 选定流: PVC静脉输液管
- 流属性/单位: 质量 / kg
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_infusion_tube`
- 来源: `nci-chemotherapy`

###### 医用输液泵使用服务 (`infusion_pump`)

仅实际使用该设备路径时；制造、维护、退役及归属闲置均保留一次。

- 选定流: 医用输液泵使用服务
- 流属性/单位: 设备时间 / device*h
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_infusion_pump`
- 来源: `nci-chemotherapy`

#### 输出

##### 废物流

###### 废弃盐酸多柔比星注射液 (`doxorubicin_waste`)

实际未用/过期溶液及明确药物残余流；其他细胞毒性制剂分别记录。

- 选定流: 废弃盐酸多柔比星注射液
- 流属性/单位: 质量 / kg
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_doxorubicin_waste`
- 来源: `who-waste-2024`

###### 多柔比星污染PVC输液管 (`cytotoxic_tube`)

实际污染管路流；干聚合物及残留药液质量核对，防重复液体废物。

- 选定流: 多柔比星污染PVC输液管
- 流属性/单位: 质量 / kg
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_cytotoxic_tube`
- 来源: `who-waste-2024`

### 过程：放射治疗路径 (`radiation`)

#### 输入

##### 产品流

###### 电力，交流电 (`radiation_power`)

实际放疗设备、冷却、计划、定位/核查及归属待机；不以处方剂量能量代替。

- 选定流: 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位: 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_radiation_power`
- 来源: `nci-radiotherapy`

###### 医用直线加速器使用服务 (`linac`)

仅实际直线加速器路径；质子、电子、密封源及近距离技术适用时须分别增加设备/放射源及废物流。

- 选定流: 医用直线加速器使用服务
- 流属性/单位: 设备时间 / device*h
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_linac`
- 来源: `nci-radiotherapy`

###### 聚己内酯固定面罩 (`mask`)

仅实际使用该患者特定材料时；其他支具/材料分别命名。

- 选定流: 聚己内酯固定面罩
- 流属性/单位: 质量 / kg
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_mask`
- 来源: `nci-radiotherapy`

### 过程：呼吸治疗路径 (`respiratory`)

#### 输入

##### 产品流

###### 医用氧气 (`oxygen`)

本产品投入卡仅记录跨外部边界的外供医用氧来源消耗量。现场制氧产物为内部转移/物理核对，绝不绑定同量外部氧气生产背景；现场制氧用电、设备和其他实际资源分开。混合模式逐来源分计，同一kg不重复表示。

- 选定流: 医用氧气
- 流属性/单位: 质量 / kg
- 数量规则: 可归属外供氧气量除以N_F，每参考流；内部产氧不进入本卡
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_oxygen`
- 来源: `unsd-cpc3-2025`

###### 沙丁胺醇雾化溶液 (`salbutamol`)

仅实际采用该制剂；其他吸入药/推进剂有独立原子身份。

- 选定流: 沙丁胺醇雾化溶液
- 流属性/单位: 质量 / kg
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_salbutamol`
- 来源: `unsd-cpc3-2025`

###### PVC氧气面罩 (`oxygen_mask`)

仅实际PVC接口；管路及其他材料分别记录。

- 选定流: PVC氧气面罩
- 流属性/单位: 质量 / kg
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_oxygen_mask`
- 来源: `unsd-cpc3-2025`

###### 医用雾化器使用服务 (`nebulizer`)

仅实际使用该设备路径时；制造、维护、退役及归属闲置均保留一次。

- 选定流: 医用雾化器使用服务
- 流属性/单位: 设备时间 / device*h
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_nebulizer`
- 来源: `unsd-cpc3-2025`

###### 电力，交流电 (`concentrator_power`)

仅现场制氧路径；计量实际产氧、待机及辅助用电并归属F一次，剔除支持总表重叠和供应商已含阶段。

- 选定流: 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位: 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_concentrator_power`
- 来源: `ghg-product-2011`

###### 医用制氧机使用服务 (`concentrator`)

仅现场制氧路径；设备制造、维护、退役和闲置按实际寿命服务账归属一次；不得再绑定内部氧的外部制氧背景。

- 选定流: 医用制氧机使用服务
- 流属性/单位: 设备时间 / device*h
- 数量规则: 可归属原生交换量除以N_F，每参考流
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_concentrator`
- 来源: `ghg-product-2011`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| alloc_subdivide | all inventory rows | 优先以患者/分层直接归属及分表避免分配。共用剩余量按calc_share使用实测因果物理驱动，含支持/待机负担。不同F保留独立结果；仅数量份额不能证明临床资源强度相同。经济回退须证明无法采用物理关系并披露敏感性。 | `ghg-product-2011` |
| alloc_partial | all inventory rows | 转介/供应方阶段仅映射一次。转介咨询与独立交付治疗/报告是不同功能，不是同一F重复完成。购入采集/实验室/ICT/透析/输液/放疗模块须明确覆盖阶段；服务包或拆分资源择一，不重复制造、水、药品、能源或处置。不为治疗成功、减少单次、腾出预约或缩短疗程赋默认信用。 | `ghg-product-2011` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_support_power | support | support_power | 实测活动及计算归一化 | 表初/末kWh；治疗分表重叠；待机；物理驱动d/H；供电边界; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 校准交流电计量；calc_power仅扣重叠分表负荷一次 | MJ | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_heat | support | heat | 实测活动及计算归一化 | 热表初/末；单位因子；交付边界；d/H; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 读取热表及MJ换算因子；calc_meter | MJ | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_water | support | water | 实测活动及计算归一化 | 水表m3；记录温度下密度rho；d/H；扣除透析分表; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 计量体积或称量质量；calc_water；不重复透析进水 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_cleaner | support | cleaner | 实测活动及计算归一化 | 溶液浓度；期初末库存；接收；未用退回；溶液质量/密度; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 核对配方库存；calc_material；有效氯不替代溶液质量 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_glove | support | glove | 实测活动及计算归一化 | 使用数；未用退回；干单件质量；污染/去向; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 库存/数量核对及单件质量称量；calc_material | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_syringe | support | syringe | 实测活动及计算归一化 | 筒体使用数；仅干筒体质量；库存/退回; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 称量拆分筒体或数量乘单件质量；calc_material | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_building | support | building | 实测活动及计算归一化 | 资产；面积A；有据寿命L；W重合y；全用户驱动d/H；寿命阶段；累计分配账; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除；A_all/y_all或F直接面积时间；原始队列Q_area归属状态 | 资产/寿命账；calc_building；原生服务或展开寿命清单择一 | m2*year | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_travel | support | travel | 实测活动及计算归一化 | 行程ID；车辆；载客/返程km；乘客距离d/H；出行责任; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 调度/GPS/患者行程记录；calc_transport；不假定每服务行程 | vehicle*km | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_remote_link | support | remote_link | 实测活动及计算归一化 | 会话/传输键；连接分钟；流量/端点；供应商覆盖阶段；终端分配; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 匹配有界传输数据集单位及交付边界；calc_remote；不重复供应商已含端点 | session*min | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_support_wastewater | support | support_wastewater | 实测活动及计算归一化 | 表计/平衡ID、进水或排水测点及W；边界模式 boundary_mode 取 whole_site_total 或 isolated_non_dialysis；实际包含流/已扣项记录（含calc_water已剔除进水标记）；混合污水净kg或各流m3及同组成/温度/状态rho_mix；总表中确已包含且互斥的单列透析流、同W混合kg及必要水组分；完整进/出混合物、储量变化、非入网/回用/独立废液；各实际溶液含水量、有据水质量分数w_H2O或完整M_nonwater、残差/不确定性及处理去向；F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 按calc_wastewater核对混合质量/组成桥接及互斥总表或非透析分表路径；只有实际已包含且原生基准相同的透析流才扣一次，已隔离或calc_water已扣透析进水的支持水账不再扣透析排流；保留quantity_state/阶段证据，不默认药物排放因子 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 表计范围/已扣项/单列透析流包含证据；各流匹配混合密度或完整水/非水桥接；一次扣除/归属/归一；组成/残差/不确定性及供应阶段缺证留gap |
| cp_sharps | support | sharps | 实测活动及计算归一化 | 针头专属毛重；皮重；非针头部件；分类；处置联单; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 净称量或针头数乘单件质量；calc_waste | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_cardboard | support | cardboard | 实测活动及计算归一化 | 干基净kg；皮重；含水；回收/处置接收单; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 分类称量及去向核对；calc_waste | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_reference_service | delivery | reference_service | 实测活动及计算归一化 | 分层F；唯一服务键；完成/报告接收；取消/部分工作；方式；起止；转介/供应方阶段图; F; W; N_F | 用cp_service对实际交付服务终点去重；计临床交付，不计临床治愈 | Item(s) | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 原始产出=N_F Item(s)；归一化N_F/N_F=1 Item(s)；不再对字面量1除一次 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_dialysis_power | dialysis | dialysis_power | 实测活动及计算归一化 | 透析/水处理表kWh；待机；透析路径；d/H；支持电表重叠; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 校准计量和设备日志；calc_power | MJ | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_dialysis_feedwater | dialysis | dialysis_feedwater | 实测活动及计算归一化 | 进水体积V_feed；产水V_p；浓水V_r；冲洗V_f；rho；状态；d/H; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 计量水处理平衡；calc_dialysis_water | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_purified_water | dialysis | purified_water | 实测活动及计算归一化 | 交付kg或体积/rho；批次；水质；供应商阶段；d/H; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 交付/体积密度核对；calc_dialysis_water | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_bicarbonate | dialysis | bicarbonate | 实测活动及计算归一化 | 批次；粉末kg；期初末库存；接收/退回；配制透析液体积; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 库存平衡及混合日志；calc_dialysate；其他组分分别记录 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_acid_concentrate | dialysis | acid_concentrate | 实测活动及计算归一化 | 具体配方；浓缩液体积/rho或kg；混合比例；库存/退回；产液体积; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 供应商配方及库存/混合核对；calc_dialysate | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_premixed_dialysate | dialysis | premixed_dialysate | 实测活动及计算归一化 | 配方；交付kg；库存/退回；供应商阶段；使用/废弃体积; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 库存及供应商边界核对；calc_dialysate | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_dialyzer | dialysis | dialyzer | 实测活动及计算归一化 | 滤器ID；规格；新滤器数；实际复用循环；消毒阶段；供应商生命周期; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除；期初在用ID；逐滤器u_jF及H_j；未用采购/在用/报废分账；累计份额及寿命修订；制造与处置模块阶段 | 实体采购账仅作核对；卡内用calc_filter的F队列Q_filter_equiv，不用P_new；期初在用份额纳入，仅归一一次 | Item(s) | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_dialysis_tube | dialysis | dialysis_tube | 实测活动及计算归一化 | 使用长度/数量；单位纯PVC质量；退回；复用状态; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 材料库存/数量换算；calc_material | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_spent_dialysate | dialysis | spent_dialysate | 实测活动及计算归一化 | 排液体积/rho；患者净超滤量；配制/供应体积；滞留体积；处理路线; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 排液计量或有据液体平衡；calc_dialysis_water；超滤液不是购入进水 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_ro_reject | dialysis | ro_reject | 实测活动及计算归一化 | 浓水/冲洗体积；rho；复用或入网去向；水平衡; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 单独计量浓水并核对进水平衡；calc_dialysis_water | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_used_dialyzer | dialysis | used_dialyzer | 实测活动及计算归一化 | 报废滤器ID/数量；实际滤器净质量；滞留液；污染；处理; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除；实体报废M_ret；各滤器实际或待审预期m_retire_j；F队列a_jF；处置阶段覆盖 | 实体报废记录与calc_filter队列寿命废物量分账；卡采用Q_filter_waste_attr，不再相加M_ret；完整供应模块与拆分处置互斥 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_doxorubicin | drugs | doxorubicin | 实测活动及计算归一化 | 制剂浓度；批次；库存/退回；开封体积；给药体积；废弃体积；制剂rho; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 核对药房/配制/给药日志；calc_drug，制剂质量不等于活性成分质量 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_saline | drugs | saline | 实测活动及计算归一化 | 配方；袋体积/rho；库存/退回；使用/废弃体积; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 核对溶液库存及使用；calc_drug | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_insulin | drugs | insulin | 实测活动及计算归一化 | 产品/规格IU每mL；库存；开封/给药/废弃mL；密度；退回; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | calc_drug；生物活性IU另存，不经制剂桥接不得以IU充当质量 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_infusion_tube | drugs | infusion_tube | 实测活动及计算归一化 | 使用数/长度；PVC干单件质量；污染；库存/退回; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | calc_material和处理路线日志；不与血路管计同一物件 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_doxorubicin_waste | drugs | doxorubicin_waste | 实测活动及计算归一化 | 多柔比星批次；废弃mL/rho或净kg；处置/退回区别；细胞毒废物处理联单; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | calc_drug和calc_waste；保留处理负担；制造已在投入中计一次 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_cytotoxic_tube | drugs | cytotoxic_tube | 实测活动及计算归一化 | 管路净kg；残药kg；处置组成；联单；排除非PVC; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 分类称量/组成及calc_waste；不合并全部细胞毒性废物 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_radiation_power | radiation | radiation_power | 实测活动及计算归一化 | 治疗/计划/冷却表kWh；机房闲置；分次/出束时长；d/H; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 设备/能源计量核对；calc_power；剂量为临床限定，不是购入MJ | MJ | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_linac | radiation | linac | 实测活动及计算归一化 | 资产；有效寿命H_life；服务h_W；归属闲置h_idle；用户份额d/H；制造/维护/退役；历史账; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除；h_W_all/h_idle_all或h_W_F/h_idle_F；全用户池/直接F时长互斥；输出已归属Q_device | 资产与分次日志；calc_equipment；冷却/能源仅在供应商未覆盖时单列；按时长模式仅分配一次，输出作为direct不再乘s | device*h | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_mask | radiation | mask | 实测活动及计算归一化 | 患者/疗程面罩键；材料净kg；跨分次实际使用；报废；废物路线; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 按实际使用账仅计一次实测材料；calc_material/疗程分配 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_oxygen | respiratory | oxygen | 实测活动及计算归一化 | 钢瓶前后质量；或体积V及基准p/T；密度rho(p,T,purity)；排空/损失；d/H; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除；外购/现场/混合供氧模式；外供库存来源；Q_O2_ext/Q_O2_internal分计；生产/交付/设备/电力阶段图 | calc_oxygen仅外部Q_O2_ext进入本投入卡；现场Q_O2_internal仅物理核对，真实用电和设备独立记录；同一kg不绑定两个供氧背景 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_salbutamol | respiratory | salbutamol | 实测活动及计算归一化 | 制剂浓度；库存；开封/使用/废弃体积；密度；退回; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | calc_drug；无固定呼吸治疗配方或剂量 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_oxygen_mask | respiratory | oxygen_mask | 实测活动及计算归一化 | 面罩使用数；PVC干单件质量；复用/消毒；处置; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除 | 库存/数量及材料称量；calc_material | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_dialysis_machine | dialysis | dialysis_machine | 实测活动及计算归一化 | 资产ID；实际治疗h_W；归属闲置h_idle；全用户d/H；有据H_life；寿命阶段覆盖；累计分配历史; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除；h_W_all/h_idle_all或h_W_F/h_idle_F；全用户池/直接F时长互斥；输出已归属Q_device | 资产/事件账及寿命证据；calc_equipment；供应商服务包与展开生命周期互斥；按时长模式仅分配一次，输出作为direct不再乘s | device*h | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_infusion_pump | drugs | infusion_pump | 实测活动及计算归一化 | 资产ID；实际治疗h_W；归属闲置h_idle；全用户d/H；有据H_life；寿命阶段覆盖；累计分配历史; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除；h_W_all/h_idle_all或h_W_F/h_idle_F；全用户池/直接F时长互斥；输出已归属Q_device | 资产/事件账及寿命证据；calc_equipment；供应商服务包与展开生命周期互斥；按时长模式仅分配一次，输出作为direct不再乘s | device*h | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_nebulizer | respiratory | nebulizer | 实测活动及计算归一化 | 资产ID；实际治疗h_W；归属闲置h_idle；全用户d/H；有据H_life；寿命阶段覆盖；累计分配历史; F; W; N_F；quantity_state；attribution_mode；全用户池或F直接量标记；已归一证据；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除；h_W_all/h_idle_all或h_W_F/h_idle_F；全用户池/直接F时长互斥；输出已归属Q_device | 资产/事件账及寿命证据；calc_equipment；供应商服务包与展开生命周期互斥；按时长模式仅分配一次，输出作为direct不再乘s | device*h | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明选定F及供应阶段 | 每参考流 | 原生单位/状态；库存/计量或服务轨迹；重叠/不确定性；供应阶段及物理驱动证据 |
| cp_concentrator_power | respiratory | concentrator_power | 实测活动及计算归一化 | 制氧机ID；供氧模式；独立kWh表初末；生产/待机/辅助分量；h和产氧物理账；全用户d/H或F直接计量；支持表重叠；quantity_state；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除；F；W；N_F | 采用实际kWh计量和calc_power；仅一次归属F，不由默认产氧率或效率估能耗 | MJ | 逐事件/计量区间；W核对 | W=[t0,t1) | 声明F及现场制氧系统 | 每参考流 | 计量/寿命证据；来源阶段图；归属状态和供应商R核对 |
| cp_concentrator | respiratory | concentrator | 实测活动及计算归一化 | 制氧机ID；h_W_all/h_idle_all或h_W_F/h_idle_F；有据H_life；全用户d/H；寿命制造/维护/退役范围；累计分配账；quantity_state；供应商R及U；功能/质量/容量；覆盖阶段；阶段重叠排除；F；W；N_F | 按calc_equipment选择全用户池或直接F时长路径；原生服务与展开寿命互斥 | device*h | 逐事件/计量区间；W核对 | W=[t0,t1) | 声明F及现场制氧系统 | 每参考流 | 计量/寿命证据；来源阶段图；归属状态和供应商R核对 |
| cp_service | delivery | profile_count | 服务终点及阶段账 | F；服务/疗程/转介键；供应阶段；方式；实际起止；完成/部分/取消；报告接收/签署；方案/分次；W；资源关联ID | 将临床记录、预约/治疗日志及报告接收去重；追踪跨供应方/跨窗口疗程资源 | Item(s) | 逐实际服务或疗程终点 | W=[t0,t1) | 一个同质选定F，不混合分层计数 | N_F=不同已完成选定F终点数；原始产出N_F Item(s) | 去标识键；来源关联；完整/终止疗程区别；缺失/部分清单 |

### 计算规则

公式为本PCR作者提出的前景操作化方法，待科学审核。来源确定类别、通用LCA原则或可能治疗路径，不是通用临床配方。所有输入有限；质量/体积/时间/活动量非负；密度、单件质量、寿命及总驱动为正，且F/场址/物质/剂型/W匹配。未知适用性、换算或平衡残差为缺口，不是零。先求各原生量，再分配并归一化一次。每种新增设备、放射源、燃料或制冷剂须增加专属原子行和实际库存/充注/归趋或碳平衡；不由临床剂量或废物质量推基本排放。

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_share | all inventory rows | 每个原生量生产者声明quantity_state及attribution_mode：pool_unallocated为全用户未分配原生池；cohort_attributed为已归属F的原生量；per_F为已归一量。仅对互斥原生池使用s=d/H；X_attr=X_direct_F+s*X_shared_all，H>0且0<=d<=H，全用户份额和为1。X_direct_F不乘s。X_shared_all剔除供应商已含/已归属活动。已归属的Q_device、Q_area、运输、滤器当量、气体或其他生产者输出作为direct，剩余共享池=0，不再分配一次。采用交换特定因果驱动，纳入归属闲置/预留责任。per_F量不再分配或除N_F，并保留原始归属/归一证据。 | 专属协议; cp_service | X_attr | `ghg-product-2011` |
| calc_power | support_power, dialysis_power, radiation_power, concentrator_power | E=(meter_end_kWh-meter_start_kWh)*3.6 MJ/kWh；一次扣除重叠后按calc_share归属。直接MJ计量为替代路径。核验翻表/符号，区分待机、治疗冷却及共用支持。 | cp_support_power; cp_dialysis_power; cp_radiation_power; cp_concentrator_power | E_attr MJ | `ghg-product-2011` |
| calc_meter | heat | Q=(meter_end-meter_start)*u_to_MJ，换算因子为有据正值并明确交付热边界；按calc_share归属。不单凭水质量推热量。 | cp_heat | Q_attr MJ | `ghg-product-2011` |
| calc_water | water | m_water=(V_end-V_start)*rho，单位kg，体积m3、rho kg/m3且条件匹配；rho>0。实测质量可替代。剔除单列透析进水；按calc_share归属。 | cp_water | m_attr kg | `ghg-product-2011` |
| calc_dialysis_water | dialysis_feedwater, purified_water, spent_dialysate, ro_reject | 现场纯化m_feed=m_p+m_r+m_f+delta_storage_mass+unrecovered_loss_mass，各互不重叠计量项为质量。逐流以实测体积和匹配状态/组成密度换算质量，或直接称量。透析液体质量平衡m_drain=m_dialysate_supplied+m_patient_net_ultrafiltration+m_other_liquid_inputs-m_retained-m_other_outlets；不由患者体液反推购水，也不假定不同液体体积可加。外购纯化水是V_p的替代外部来源，不重复现场进水或外购预混液。记录实际路径及全部准备、浓水、冲洗、消毒资源；未解释残差保持缺口。 | cp_dialysis_feedwater; cp_purified_water; cp_spent_dialysate; cp_ro_reject | 各水/排液原生kg | `ghg-product-2011` |
| calc_dialysate | bicarbonate, acid_concentrate, premixed_dialysate | 逐具体组分/配方X=期初库存 opening_stock + 接收量 receipts - 期末库存 closing_stock - 未用退回量 unused_returns - 外部转移量 external_transfers，使用实际kg；体积按配方特定密度换算。按记录稀释/组成核对混合产液及配制损失；无通用浓度或处方剂量。外购即用液对供应商已含组分/水只计一次；或者分别记录现场各组分及实际纯化/配制能源，同一供应混合物不可两种表示并记。 | cp_bicarbonate; cp_acid_concentrate; cp_premixed_dialysate | 原生制剂kg | `ghg-product-2011` |
| calc_drug | doxorubicin, saline, insulin, salbutamol, doxorubicin_waste | 逐具体剂型/批次，Q_cons=期初库存 opening_stock + 接收量 receipts - 期末库存 closing_stock - 未用退回量 unused_returns - 外部转移量 external_transfers=Q_admin + Q_discard + 有据损失 evidenced_loss。液体体积为mL时，m_formulation=Q_cons/1000*rho_kg_per_L，rho>0；实测制剂kg为替代路径。开封体积=给药+废弃+有据损失。活性成分mg或胰岛素IU为独立活性限定，不得未经具体制剂桥接代替成品质量。投入对废弃制剂制造仅计一次；废物加实际处理，不再加制造。可复用退库不是处置。 | cp_doxorubicin; cp_saline; cp_insulin; cp_salbutamol; cp_doxorubicin_waste | 成品制剂kg；废弃制剂kg | `ghg-product-2011` |
| calc_material | cleaner, glove, syringe, dialysis_tube, infusion_tube, mask, oxygen_mask | X=期初库存 opening_stock + 接收量 receipts - 期末库存 closing_stock - 未用退回量 unused_returns - 外部转移量 external_transfers。使用数量/长度乘实测正单位材料质量，或制剂体积乘匹配正密度。患者特定固定材料按实际疗程/使用仅计一次，并以份额和为1分至观察分次；除实际消耗外，不按每分次新购面罩。不同聚合物、药物残留、部件及包装有独立身份。 | 交换专属材料协议 | 原生kg | `ghg-product-2011` |
| calc_filter | dialyzer, used_dialyzer | 将三类账分开：(a)实体新购/未用库存P_new = 期初未用量 opening_unused + 接收量 receipts - 期末未用量 closing_unused - 未用退回量 unused_returns - 外部转移量 external_transfers；(b)含期初在用库存的每个在用滤器ID、实际使用和报废；(c)当前F生命周期份额。P_new仅作库存控制，不是dialyzer投入量，不能在寿命分配后再次相加。对滤器j，u_jF为当前F队列实际使用驱动，H_j>0为相同驱动的实际或有据全寿命使用量，a_jF=u_jF/H_j。dialyzer卡采用Q_filter_equiv=sum_j a_jF，单位为新滤器当量Item(s)；即使W内未购新件，也包括u_jF>0的期初在用滤器。未用采购不会仅因购入就产生F使用份额。跨全部用户/时期sum a_j<=1，保留原始分配历史及寿命/复用修订；未知H_j须有明确证据/不确定性情景并待审，不填默认复用次数。原始队列Q_filter_equiv仅除N_F一次。实体报废M_ret=实际报废滤器净质量之和，作为独立库存/转移记录，不是第二次新滤器当量或附加寿命处置费。used_dialyzer清单卡采用Q_filter_waste_attr=sum_j a_jF*m_retire_j（报废净质量或同规格核验预期质量，区分观察值与情景值），再仅除N_F一次。滞留液为独立流。选择仅制造阶段滤器清单加本单列处置，或已覆盖该处置的完整寿命滤器模块，不并计两种寿命处理表示。W内实际处置可另报运营废物转移，但不再加入队列归属寿命处置。实际清洗/消毒资源单列。 仍待使用的物品保留在库存账。经核实首次使用前即遗失或报废且无正寿命服务驱动时，将一件实物的制造负担及实际发生、单列范围的处置负担追溯到有据责任池。核对退货、替换及供应商已覆盖阶段。不得虚构使用次数或对同一物品再计寿命份额。 | cp_dialyzer; cp_used_dialyzer | F队列新滤器当量Item(s)；归属寿命废物kg，与实体账分开 | `ghg-product-2011` |
| calc_oxygen | oxygen | 对同一氧气量，外部供氧与现场制氧为互斥表示。外购路径：以同皮重/同钢瓶质量差，或匹配m3及kg/m3的V*uV*rho(p,T,purity)计跨边界消耗的供应商来源净气体，rho>0；核对外供来源库存、接收/退回及排空/损失，再仅归属F一次。仅此外部Q_O2_ext_attr可匹配外部氧气生产/供应背景，不重复供应阶段。现场制氧机路径：Q_O2_internal另记为内部物理转移/平衡量，不进入氧气产品投入卡，不乘外部氧气生产背景。采用真实concentrator_power和concentrator设备服务，将实测生产/待机/资源仅归属F一次；实际分子筛/滤器/维护材料适用时另增原子行。匹配供应商模块，防重复用电/设备阶段。混合运行把外供与内部产量分开记录，同一kg不记两个来源。不假定默认供氧率、纯度、能耗或产氧效率。 | cp_oxygen; cp_concentrator_power; cp_concentrator | 外部Q_O2_ext_attr kg；内部物理量不作外购投入 | `ghg-product-2011` |
| calc_equipment | linac, dialysis_machine, infusion_pump, nebulizer, concentrator | 明确时长模式及互斥人群。全用户池路径：Q_device=(h_W_all+h_idle_all)*s，s=d/H且H>0，两项时长均覆盖该池全部用户。F直接路径：Q_device=h_W_F+h_idle_F，不乘s。混合路径仅用calc_share将互斥F直接时长和另测全用户共享池合并一次。结果为cohort_attributed原生device*h，不再次分配。替代寿命展开B_attr=B_life*Q_device/H_life，H_life>0且使用/闲置约定匹配。原生服务Q_device和展开B_attr互斥，不再除寿命。跨全用户/全时期累计sum(Q_device/H_life)<=1；超限或寿命变化须保留原账/修订并重估。声明制造、维护、退役、放射源更换及冷却阶段。每种实际设备包括制氧机分别采用。 | cp_linac; cp_dialysis_machine; cp_infusion_pump; cp_nebulizer; cp_concentrator | Q_device device*h或展开B_attr | `ghg-product-2011` |
| calc_building | building | 全用户资产池采用Q_area=A_all*y_all*s，单位m2*year；A_all和y_all描述完整池，s=d/H且H>0。直接实测F面积时间采用Q_area=sum A_F*y_F，含归属闲置/预留空间，不再乘s。混合直接/共用空间须互斥并仅分配一次。结果为cohort_attributed，进入calc_share时作为direct且共享剩余为零。完整资产A_all>0、有据寿命L>0时，选择原生Q_area服务或替代展开B_attr=B_life*Q_area/(A_all*L)，不并用或再除寿命。跨全部用户/时期累计sum(Q_area/(A_all*L))<=1；保留历史并重估超限/寿命修订。声明建设、装修、维护、退役及实际家庭/远程空间责任。 | cp_building | Q_area m2*year或展开B_attr | `ghg-product-2011` |
| calc_transport | travel | Q_vehicle=sum_leg km_leg*s_leg，s_leg=合格乘客距离/全用户乘客距离（分母正），或有据专用行程责任。返程/空驶按声明责任仅归属一次。不以患者km替代车辆km，不重复完整运输服务已含车辆制造/燃料。 | cp_travel | Q_vehicle vehicle*km | `ghg-product-2011` |
| calc_remote | remote_link | Q_remote=按服务键去重后的合格连接会话分钟和；记录多方/端点及实际传输模块单位/质量。网络、服务器/存储及终端生命周期采用有界供应商模块或活动量匹配的独立原子资源；不假定所有互联网渠道有相同资源基准。实际终端/设备闲置份额遵循物理分配账。 | cp_remote_link | Q_remote session*min | `ghg-product-2011` |
| calc_wastewater | support_wastewater | 本行为支持生活污水混合物总kg，不是仅供水或水组分kg。先声明实际排水表/平衡边界与W以及已扣项。混合物质量采用直接称量，或各实际流V_mix_m3*rho_mix_kg_per_m3，rho_mix>0且匹配该流组成/温度/状态，不用净水密度。替代路径为完整同边界混合物平衡M_mix=sum进混合物质量-储量增加-sum非入网出口质量，实际水和非水项完整且互斥。若先作水平衡，仅得M_water，须含全部实际含水进量（制剂内水一次）、储水及非入网水；再用同混合物有据0<w_H2O<=1计算M_mix=M_water/w_H2O，或完整非水证据M_mix=M_water+M_nonwater。供水表独量不证明全部进量完整。两种互斥边界路径：(A)全场总排水表或完整同边界平衡确含单列透析流时，M_support=M_site_mix-sum实际已包含且互斥透析流的M_dialysis_mix，同W先逐流转匹配混合kg再扣一次，不假定不同液体体积可加；(B)已隔离非透析分表/平衡，M_support=M_non_dialysis_mix，绝不再扣透析。calc_water已剔除透析进水的支持水账属已隔离水组分基础，不再减透析排流；它仍须上述水至混合物桥接。水平衡若需扣透析，只可扣同边界确已包含的水组分，不能从水kg减混合排液kg；缺组成/范围证据须留gap或实测。保留既有calc_dialysis_water含患者净超滤的各流质量平衡及现场/外购互斥，不用供水替代该排液平衡。制剂及其水/非水组分、回用和独立收集废液不重复；COD/污染物/元素指标不是总非水质量。按quantity_state仅作一次calc_share及normalize_service，已归属/per_F不重复分配/归一。保留范围、密度/组成、残差及不确定性，损失未知或缺少换算依据时，不得按零处理或标为 not_applicable，负残差不截零；基本污染物排放仍须物质特定归趋/介质及独立原子行。 | cp_support_wastewater | 生活污水kg | `ghg-product-2011` |
| calc_waste | sharps, cardboard, doxorubicin_waste, cytotoxic_tube | Waste_i=gross_i - container_tare_i - nonselected_components_i（三项依次为毛重、容器皮重及非选定组分质量），或独立有据数量乘单件质量路径；各项有限、原生质量非负且污染/含水与处理数据集匹配。污染管路按一份有据质量组成记录干聚合物及残留多柔比星一次，不再将该残液加入废弃注射液。每种实际药品、聚合物、感染性、放射性及普通废物单独识别，不用医疗废物集合选择器或通用排放因子。 滤器实体报废称量仅为calc_filter的证据输入；used_dialyzer库存卡的寿命归属质量由calc_filter给出，不在本规则另加实体M_ret。 | 各明确废物协议 | 具体废物kg | `ghg-product-2011` |
| supplier_scale | all inventory rows | 每个实际供应商清单向量B_R须记录原生参考量R、原生单位U、具体功能/分层、质量/容量、边界/覆盖阶段、分配历史及输入量为原始队列或已per_F。R有限且>0。活动量须匹配U/功能/质量/容量/阶段；跨量纲转换须有实际证据，否则保持待审。原始队列路径：multiplier=X_attr/R，B_cohort=B_R*multiplier，B_perF=B_cohort/N_F，仅一次。已每F路径：x_perF=X_attr/N_F或经核验已归一量，multiplier=x_perF/R，B_perF=B_R*multiplier，不再除N_F。同一供应阶段的两条路径互斥，不相加。设备/建筑采用原生服务缩放或替代展开寿命B_attr，不并用。废物处理供应商采用其准确原生废物量及组成，不用任意服务次数。缩放前记录阶段重叠排除。 | 各实际供应商协议; quantity_state; N_F | B_perF | `ghg-product-2011` |
| normalize_service | all inventory rows | 声明F下，N_F=唯一已完成服务终点数且N_F>0。非参考交换i，intensity_i=X_attr_i/N_F。参考原始产出=N_F Item(s)，归一化=N_F/N_F=1 Item(s)，不对字面量1再除。W内完成服务强度包括另行披露可归属失败/部分工作负担；除非纳入全部关联疗程资源，否则不是完整疗程队列足迹。完整疗程分层仅计明确定义已完成疗程，并跨窗口追踪每单次/供应方/资源；终止疗程有单独定义分层/结果。 所有生产者先声明quantity_state。pool_unallocated量先仅分配一次成为cohort_attributed，再除N_F一次；已经cohort_attributed量不再乘s；per_F量不得再除N_F。供应商向量按supplier_scale两条互斥路径进入每F结果。 | cp_service; 交换专属协议 | 每参考流原生交换；仅同质F | `ghg-product-2011` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_route | all inventory rows | 观察须代表实际季节及病例组合；披露短窗口、样本量、缺表、供应缺口、不确定性和估算。不假定通用数量范围、治疗剂量、单次时长或单次/疗程换算。 | `ghg-product-2011` |
| dq_clinical | delivery | 临床适应证、交付质量及不良结局与资源数量分开；环境强度不确定医疗疗效。服务/终点/病例组合/生命周期边界未匹配时不排名机构或渠道。保护患者隐私并保留可检查去标识关联。 | `unsd-cpc3-2025`; `ghg-product-2011` |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_profile | delivery | 要求单一明确F、正N_F、服务键/供应阶段去重及完整终点/限定记录。咨询、治疗单次/疗程和影像解释不能互相替代；仅采集/实验室/住院产出不属本类。 | `unsd-cpc3-2025` |
| validate_balance | all inventory rows | 归一化前核对单位、库存变化、实际药物制剂、水/透析液平衡、患者液体、供应覆盖、设备寿命历史及分配。任何负值/无法解释残差或未知适用路径均保持研究阻断缺口，不得截断残差或标为不适用（not_applicable）。 对support_wastewater须核混合物质量/组成桥接和总表或已隔离非透析边界；只扣实际已包含且同原生基准透析流一次，calc_water已排除进水的支持水账不得再扣透析排流。水/混合kg、不同密度液体、制剂组分/回用须去重；缺混合密度/水质量分数/非水完整性证据留gap。 | `ghg-product-2011` |
| validate_identity | all inventory rows | 绑定UUID交付前逐原子流核验直读身份、类型、正式本地名及属性/单位链。参考产品身份未解决须保留声明，数量属性不是产品流。逐项核验新增实际材料、废物、核素及基本排放。机械检查不提供科学批准或完整身份。 | `ghg-product-2011` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 归因型同质专科服务清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 研究/身份审核后的匹配F服务建模 |
| excluded_use | 临床处方或疗效声明；混合不可比数量；通用专科服务因子 |
| required_metadata | 全部参考限定；F及N_F；实际路径；疗程/单次区别；部分/转介供应阶段图；原生单位/库存/资产/分配桥接 |
| required_quality_disclosure | 身份/数据/阶段缺失；临床可比性；实际剂量/质量；供应重叠；资本；隐私；不确定性 |
| update_trigger | 分层、方案、方式/渠道、供应方、设备寿命、制剂、能水或处置路线改变 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), PDF pp. 507–509. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整类别及相邻产出边界 |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), chapters 6–9, PDF pp. 30, 33, 38, 44, 64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅通用服务单位/边界/物理分配；临床采集公式及资本/ICT/出行扩展为PCR作者方法 |
| who-waste-2024 | official_guidance | WHO Health-care waste (24 October 2024), Types of waste / Waste management. https://www.who.int/news-room/fact-sheets/detail/health-care-waste | 废物分类和实际处理；不采用全球医院废物强度 |
| niddk-hemodialysis | official_guidance | NIDDK Hemodialysis, What happens during hemodialysis? https://www.niddk.nih.gov/health-information/kidney-disease/kidney-failure/hemodialysis | 滤器、液体及管路路径及中心/家庭范围；不采用通用水量、配方或时间表 |
| nci-chemotherapy | official_guidance | NCI Chemotherapy to Treat Cancer, How chemotherapy is given / Where / How often. https://www.cancer.gov/about-cancer/treatment/types/chemotherapy | 药品/输液路径及周期与单次区别；具体药品为条件示例，不是NCI处方方案 |
| nci-radiotherapy | official_guidance | NCI External Beam Radiation Therapy for Cancer (reviewed 15 May 2025), Types / What to expect. https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy/external-beam | 设备/计划/定位/核查及疗程/分次区别；不采用默认时长、能耗或方式优越性 |
