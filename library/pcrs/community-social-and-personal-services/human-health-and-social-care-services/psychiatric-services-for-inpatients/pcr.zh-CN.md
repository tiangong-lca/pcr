---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.psychiatric-services-for-inpatients
status: candidate
language: zh-CN
sync_with: pcr.en-US.md
---

# 住院精神科服务

## 1. 范围与适用性

本类别覆盖在医生指导下向正式入院患者提供、以治愈、恢复或维持健康为目的的医院精神科服务，跨机构、所有制、诊断、年龄和品牌。包括精神专科医院及综合医院精神科病区；急性、较长住院及封闭安全环境作为声明分层，不据此排除。排除门诊精神科（93122）、未入院的日间ECT、独立心理咨询、住宿社会照护（93301/93303）、住宿护理（93210）及独立提供的外科、产科或其他住院服务。机构名称、住院时长或诊断本身不能判定医院和住宿照护：须记录入院状态、负责医疗服务及实际照护功能。整合支持服务作为可归属投入，不另增精神科服务产出。[unsd-cpc3-2025]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.psychiatric-services-for-inpatients |
| classification_refs | CPC 3.0: 9 社区、社会和个人服务 > 93 人类健康和社会照护服务 > 931 人类健康服务 > 9311 住院服务 > 93113 住院精神科服务 |
| covered_products | 医生指导的精神科住院服务，覆盖所有已声明临床路径 |
| excluded_products | 未入院门诊及日间照护；93301/93303住宿社会照护；其他非精神科服务 |
| representative_product | 一个分层精神科住院患者日 |
| production_route | 入院或接收 > 评估及照护 > 出院或转出，含住宿及条件治疗 |
| market_state | 已提供的医院住院照护，不保证康复 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 声明分层内医生指导的精神科住院照护 |
| How much | 1 Item(s)：一个含24个实际占用患者小时的有限定患者日服务单位；完整住院病例作为单独伴随结果 |
| How well | 声明诊断组合、严重程度、年龄、观察及安全强度、合并症和实际照护；不假定疗效相同 |
| How long or cycle | 实际住院占用时段与W=[t0,t1)取交集；完整入院至出院病例另行追踪 |
| reference_flow_link | psychiatric_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 精神科住院患者日服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 入院状态; 医生指导; 队列/诊断/严重程度/年龄; 病区及安全级别; W; 占用小时及离院规则; 转院; 出院及仍住院病例; 药品/ECT路径; 餐食/洗衣边界; 基础设施寿命; 供应商重叠; 运输范围; 结局及随访边界 |

仅服务产品UUID仍未解决。经核验的数量属性及单位组用于计量一个已定义患者日服务单位，不能充当产品服务身份。一个Item(s)严格为24个实际占用患者小时，不是一次入院、一人、一床或一次ECT；实际不足整日允许小数服务单位。数据生产者须在交付绑定UUID的数据集前核验兼容服务流。上述限定信息须随每份前景包交付。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| service_basis | psychiatric_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 以实际占用小时/24计量，D>0；同日入院按经过小时计，不自动计满一天。空置预留床及准假离院单列；保留房间的固定负担仍须分配和披露。 |
| episode_basis | 完整病例 | 病例数 | episode | 病例以精神科出院、死亡或转出声明服务为终点；院内病区调动不新增病例。记录接收转入及开放病例；病例足迹须含完整病例资源，包括W之外时段。 |
| energy_unit | ward_power, ect_power | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 记录的kWh乘3.6换算MJ，且仅换算一次；实际电网组合、电压和地域仍须声明。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已入院且受医生指导的医院患者；记录既往照护及转入责任 |
| starting_condition_role | 照护交付入口；购入投入保留上游生产 |
| product_classification_scope | CPC 3.0 93113 |
| recursive_input_rule | 购入精神科照护作为与队列、单位及生命周期阶段匹配的有界服务模块；在该模块停止递归并去除重叠，不假定上游负担为零 |
| upstream_dataset_requirement | 逐项匹配实际投入的制造/供应、运输及处置数据集；核验服务包覆盖 |
| disclosure | 照护阶段、观察窗口、开放病例、基础设施、出行、外包及剩余排除项 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| sb_care | ward | 纳入实际提供的入院评估、精神科/护理、心理治疗、监测、药品和诊断、住宿、感染防控及出院计划。对下文未示例的每种实际药品、检测材料和治疗资源增补原子交换。[unsd-cpc3-2025] | `unsd-cpc3-2025` |
| sb_routes | ect, plant | ECT仅在实际住院路径适用；纳入准备、麻醉、氧气、监护、恢复及设备。临床指南仅确定可能资源，不确定必选药品身份或剂量。现场燃料及制冷剂泄漏与购入电热分开。 | `rcpsych-ect`; `ghg-product-2011` |
| sb_lifecycle | all inventory rows | 纳入上游采购、餐食、洗衣、建筑设备生命周期、实际可归属运输及分类废物处理。员工/探视出行和后续随访须明确范围决定，排除时作敏感性分析。不默认忽略长期资产或外包负担。 | `ghg-product-2011`; `who-waste-2024` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| ward | 精神科住院照护及病区支持 | required | 全部入院照护 | foreground | 1 patientday |
| ect | ECT准备治疗及恢复 | conditional | 实际向住院患者提供 | foreground | 1 patientday |
| plant | 现场公用工程 | conditional | 存在燃料燃烧或制冷剂泄漏 | foreground | 1 patientday |

以下具体卡片为最低路径检查结构，不是固定临床配方。有证据证明物理上不存在的条件交换记录不适用；每种新增实际物质、食品、能源、材料、废物和基本排放均须有独立原子交换、协议和单位。不得把药品、餐食原料或排放合并为类别流。

只有证据证明物理上不存在的条件路径才可标记`not_applicable`。适用但未测量或数据不可得的路径属于缺失数据，绝不是零或`not_applicable`；须保留交换、不确定性和阻断缺口。

### 过程：住院照护 (`ward`)

#### 输入

##### 产品流

###### 电力，交流电 (`ward_power`)

计量病区照明、暖通和信息系统用电，剔除独立计量的ECT及供应商已包含用电。

- 选定流: 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位: 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: 每参考流记录的可归属用量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_ward_power`
- 来源: `ghg-product-2011`

###### 外购热水热量 (`heat`)

外购热量时记录热表和交付边界。

- 选定流: 外购热水热量
- 流属性/单位: 能量 / MJ
- 数量规则: 每参考流记录的可归属用量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_heat`
- 来源: `ghg-product-2011`

###### 饮用自来水 (`water`)

计量供水，区分排入下水道体积和实际耗水。

- 选定流: 饮用自来水
- 流属性/单位: 质量 / kg
- 数量规则: 每参考流记录的可归属用量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_water`
- 来源: `ghg-product-2011`

###### 奥氮平片 (`medicine`)

仅为条件示例，不是标准治疗：核对活性成分规格、片数和制剂质量。每种其他给药药品须分别建卡并记录剂型。

- 选定流: 奥氮平片
- 流属性/单位: 质量 / kg
- 数量规则: 每参考流记录的可归属用量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_medicine`
- 来源: `ghg-product-2011`

###### 次氯酸钠水溶液消毒剂 (`cleaner`)

使用时记录购入溶液浓度和质量，不以有效氯质量代替溶液质量。其他清洁剂分别建卡。

- 选定流: 次氯酸钠水溶液消毒剂
- 流属性/单位: 质量 / kg
- 数量规则: 每参考流记录的可归属用量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_cleaner`
- 来源: `who-waste-2024`

###### 丁腈检查手套 (`glove`)

使用时核对领用记录、未用退库和实测单件质量。

- 选定流: 丁腈检查手套
- 流属性/单位: 质量 / kg
- 数量规则: 每参考流记录的可归属用量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_glove`
- 来源: `ghg-product-2011`

###### 配制住院午餐 (`meal`)

供应午餐时界定菜单、份量和供应商边界；早餐、晚餐、零食和饮品各自建卡；原料建模时每种食材和烹饪能源分别建卡。

- 选定流: 配制住院午餐
- 流属性/单位: 餐次 / meal
- 数量规则: 每参考流记录的可归属用量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_meal`
- 来源: `ghg-product-2011`

###### 棉床单洗涤服务 (`laundry`)

洗涤床单时采用干织物质量和供应商阶段；毛巾、衣物和毯子分别建卡；供应商已覆盖的水和洗涤剂不得重复计入。

- 选定流: 棉床单洗涤服务
- 流属性/单位: 质量 / kg
- 数量规则: 每参考流记录的可归属用量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_laundry`
- 来源: `ghg-product-2011`

###### 精神科病区建筑使用服务 (`building`)

按有证据的寿命及服务面积时间分配建设、装修、维护和报废；安全设施计入材料清单，不假定无负担。

- 选定流: 精神科病区建筑使用服务
- 流属性/单位: 面积时间 / m2*year
- 数量规则: 每参考流记录的可归属用量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_building`
- 来源: `ghg-product-2011`

###### 患者救护车运输服务 (`transport`)

纳入可归属入院或转院运输时，记录实际行程、共乘及返程或空驶规则；不与员工或探视出行合并。

- 选定流: 患者救护车运输服务
- 流属性/单位: 车辆距离 / vehicle*km
- 数量规则: 每参考流记录的可归属用量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_transport`
- 来源: `ghg-product-2011`

#### 输出

##### 产品流

###### 精神科住院患者日服务 (`psychiatric_service`)

1 patientday；这是已提供的服务活动量，不表示康复或治疗成功。

- 选定流: 精神科住院患者日服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_psychiatric_service`
- 来源: `unsd-cpc3-2025`

##### 废物流

###### 病区生活污水 (`wastewater`)

本行计混合生活污水总kg及处理去向，不是仅水组分kg；须采用混合物实测质量、同状态体积/密度或完整组成桥接。药物残留有据归趋模型仍按物质及受纳环境另记。

- 选定流: 病区生活污水
- 流属性/单位: 质量 / kg
- 数量规则: 每参考流记录的可归属用量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_wastewater`
- 来源: `who-waste-2024`

###### 使用后皮下注射钢针 (`sharps`)

条件锐器废物流：称量并追踪合规处理；注射器筒体和容器分别记录。

- 选定流: 使用后皮下注射钢针
- 流属性/单位: 质量 / kg
- 数量规则: 每参考流记录的可归属用量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_sharps`
- 来源: `who-waste-2024`

###### 废弃奥氮平片 (`drug_waste`)

过期或未用时，核对药房库存、退药和处置；区分未用药品与患者排泄；其他药品分别记录。

- 选定流: 废弃奥氮平片
- 流属性/单位: 质量 / kg
- 数量规则: 每参考流记录的可归属用量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_drug_waste`
- 来源: `who-waste-2024`

###### 感染性废丁腈手套 (`infectious_glove`)

仅在当地判为感染性时纳入；与非感染性废手套分开，保留处理路线。

- 选定流: 感染性废丁腈手套
- 流属性/单位: 质量 / kg
- 数量规则: 每参考流记录的可归属用量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_infectious_glove`
- 来源: `who-waste-2024`

###### 未食用配制午餐食物 (`food_waste`)

厨房和餐盘余食分别称量；包装不计入食物质量，并按材料单列。

- 选定流: 未食用配制午餐食物
- 流属性/单位: 质量 / kg
- 数量规则: 每参考流记录的可归属用量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_food_waste`
- 来源: `who-waste-2024`

###### 废瓦楞纸板 (`paper_waste`)

存在时记录干质量和实际回收或处置，不自动赋予替代生产信用。

- 选定流: 废瓦楞纸板
- 流属性/单位: 质量 / kg
- 数量规则: 每参考流记录的可归属用量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_paper_waste`
- 来源: `ghg-product-2011`

### 过程：ECT (`ect`)

#### 输入

##### 产品流

###### 电力，交流电 (`ect_power`)

仅住院ECT：计量设备、准备、监护和恢复用电，包括归属于实际服务的待机用电。

- 选定流: 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位: 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: 每参考流记录的可归属用量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_ect_power`
- 来源: `rcpsych-ect`

###### 医用氧气 (`oxygen`)

实际ECT用氧记录钢瓶或管道用量及体积转质量条件，不采用默认每次剂量。

- 选定流: 医用氧气
- 流属性/单位: 质量 / kg
- 数量规则: 每参考流记录的可归属用量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_oxygen`
- 来源: `rcpsych-ect`

###### 丙泊酚注射乳剂 (`anaesthetic`)

仅实际使用该麻醉制剂时纳入；记录开封容器制剂质量和废弃余量；替代麻醉药分别建卡。

- 选定流: 丙泊酚注射乳剂
- 流属性/单位: 质量 / kg
- 数量规则: 每参考流记录的可归属用量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_anaesthetic`
- 来源: `rcpsych-ect`

###### 氯化琥珀胆碱注射液 (`relaxant`)

仅实际使用该肌松制剂时纳入；记录制剂和未用余量；不构成临床用药建议。

- 选定流: 氯化琥珀胆碱注射液
- 流属性/单位: 质量 / kg
- 数量规则: 每参考流记录的可归属用量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_relaxant`
- 来源: `rcpsych-ect`

###### 聚丙烯注射器筒体 (`syringe`)

使用时记录质量；针头、弹性密封件和包装分别建卡。

- 选定流: 聚丙烯注射器筒体
- 流属性/单位: 质量 / kg
- 数量规则: 每参考流记录的可归属用量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_syringe`
- 来源: `rcpsych-ect`

###### 电休克治疗设备使用服务 (`equipment`)

按有证据的寿命服务量及实际设备使用归属制造、维护和报废；披露闲置容量及分配。

- 选定流: 电休克治疗设备使用服务
- 流属性/单位: 设备时间 / device*h
- 数量规则: 每参考流记录的可归属用量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_equipment`
- 来源: `ghg-product-2011`

#### 输出

### 过程：公用工程 (`plant`)

#### 输入

##### 产品流

###### 天然气 (`gas`)

仅现场燃烧：计量燃料及实际热值基准；已含燃料的外购热量不得重复计入本行。

- 选定流: 天然气
- 流属性/单位: 能量 / MJ
- 数量规则: 每参考流记录的可归属用量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_gas`
- 来源: `ghg-product-2011`

###### HFC-134a制冷剂（`refrigerant_input`）

仅实际安装HFC-134a时适用：保留外供初充、实际补充和库存废弃/损失实体账及原生/再生供应路线；初装制造另按同资本全寿命受益者分摊，设备/建筑包已含时去重。场内回收再用非新外部投入。制造当量不是安装W实体流，实际补充和S+C空气排放仍按真实W。

- 选定流: HFC-134a制冷剂
- 流属性/单位: 质量 / kg
- 数量规则: 每参考流与阶段匹配的外供制冷剂制造当量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_refrigerant_input`
- 来源: `ghg-product-2011`

#### 输出

##### 基本流

###### 化石二氧化碳，排放至空气 (`co2`)

仅实际现场化石燃烧排放，采用有依据的燃料组成和氧化模型；上游背景排放保留在对应数据集中。

- 选定流: 化石二氧化碳，排放至空气
- 流属性/单位: 质量 / kg
- 数量规则: 每参考流记录的可归属用量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_co2`
- 来源: `ghg-product-2011`

###### HFC-134a，排放至空气 (`refrigerant`)

仅安装且泄漏该制冷剂时：核对维护加注、回收及充注量变化；其他制冷剂分别建卡。

- 选定流: HFC-134a，排放至空气
- 流属性/单位: 质量 / kg
- 数量规则: 每参考流记录的可归属用量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_refrigerant`
- 来源: `ghg-product-2011`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| alloc_physical | all inventory rows | 优先以患者或病区独立计量避免分配。剩余共用暖通按有证据的调节面积时间和负荷、洗衣按干织物质量、餐饮按实际份量菜单及烹饪负荷、设备按占用设备小时及待机责任分配。分子分母须同一W及设施；份额和为一。不能仅以床日证明所有资源分配。 | `ghg-product-2011` |
| alloc_overlap | all inventory rows | 每项活动仅归属一次：采用拆分洗衣/餐食/ECT/废物过程或具有明确阶段的供应商服务数据集。内部转移不是共产品；不为出院、康复、腾空床位或缩短住院提供信用。经济分配须证明物理关系不适用并作敏感性分析。 | `ghg-product-2011` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_ward_power | ward | ward_power | 实测活动与计算桥接 | 表初读数kWh；表末读数kWh；进出电寄存器含义；分表覆盖；重叠ECT/供应商kWh；物理驱动d；总驱动H；D | 读取校准交流电表，核对电费和下级表；采用calc_power和calc_share | MJ | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 电表校准；不重复扣减；明确供电边界 |
| cp_heat | ward | heat | 实测活动与计算桥接 | 热表期初读数 meter_start_MJ 和期末读数 meter_end_MJ；计量单位因子u；共用负荷d；总量H；供应商阶段；D | 读取交付热能表；核验单位因子及损失边界；采用calc_meter/calc_share | MJ | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 热表校准；热量不含重复燃料负担 |
| cp_water | ward | water | 实测活动与计算桥接 | 水表期初读数 meter_start_m3 和期末读数 meter_end_m3；水温；密度rho_water kg/m3；驱动d；总量H；D | 读取饮用水表及记录条件下有据密度；采用calc_water；供水不直接等同排水 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 水表校准；密度来源；独立污水平衡 |
| cp_medicine | ward | medicine | 实测活动与计算桥接 | 剂型/规格；批次；N_open；N_received；N_close；N_unused_return；N_outside_transfer；N_admin；N_discard；片剂质量m_tab kg；活性成分规格mg/片；D | 按剂型和批次核对药房与给药日志；称量成品片剂或取得供应商质量；calc_tablet对已给药及可归属废弃制剂仅计一次 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 库存守恒；制剂质量不等于活性成分质量；废物流单列 |
| cp_cleaner | ward | cleaner | 实测活动与计算桥接 | 溶液身份；浓度；购入/领用kg；期初末库存；未用退回；以体积记录时的溶液密度；d/H；D | 按配方核对溶液库存；采用实测质量或体积乘密度；有效氯为限定信息，不是成品溶液质量 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 浓度/密度证据；库存核对 |
| cp_glove | ward | glove | 实测活动与计算桥接 | 丁腈规格；领用数量；未用退回；实测单只质量；库存变化；D | 核对使用数量和质量；采用calc_material；区分感染性与非感染性去向 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 数量核对；代表性干单件质量称量 |
| cp_meal | ward | meal | 实测活动与计算桥接 | 餐食/菜单ID；份量质量；配送午餐数；病区接收；供应商覆盖；d/H；D | 统计实际交付的配制午餐服务；食物损失为独立废物；不从已生产餐食负担中扣除未食用份量 | meal | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 菜单/份量一致；配送/接收；原料与整餐服务重叠 |
| cp_laundry | ward | laundry | 实测活动与计算桥接 | 床单织物ID；干投入kg；干净返回kg；损失/更换质量；供应商循环及阶段；D | 称量每个实际洗涤循环送洗的干床单；循环数与购置/更换织物制造分开累计 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 干湿基准；循环日志；供应商阶段覆盖 |
| cp_building | ward | building | 实测活动与计算桥接 | 建筑/装修资产ID；面积A m2；投用/退役；有据寿命L年；与W重合y年；服务面积时间驱动d；全部服务H；建设/维护/报废阶段；D | 盘点资产并采用阶段完整的建筑服务数据集；calc_building只用一个寿命分母，明确闲置/预留空间责任分配 | m2*year | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 资产台账；寿命证据；面积图；供应商参考A*L；全用户/全时期累计份额账及寿命修订；单一表示不重复摊销 |
| cp_transport | ward | transport | 实测活动与计算桥接 | 行程ID；起终点；目的；载客km；返程/空驶km；车辆类型；分段患者人数；可归属乘客km驱动d；全部用户H；救护运输服务阶段；D | 核对调度/GPS及分段载客；calc_transport逐实际车辆路段仅分配一次并包括声明的空驶责任 | vehicle*km | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 行程去重；路线距离；共乘规则；供应商阶段 |
| cp_psychiatric_service | ward | psychiatric_service | 患者时间线派生 | cp_census；合格占用小时；D；W及分层；接收/转出；出院/死亡；持续住院病例 | 直接使用cp_census去重占用时间线；不使用发票或出院数作为产出计量 | Item(s) | 逐入院/转院/离院事件 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 原始总产出D Item(s)；归一化产出D/D=1 Item(s)，D>0；不对字面量1再次除D |
| cp_wastewater | ward | wastewater | 实测活动与计算桥接 | 混合污水净质量或入网体积V_mix；匹配组成/温度/状态rho_mix及不确定性；同边界W全部液体/非水组成进出、储量变化、回用及独立废液；水组分路径的各进量水含量、非入网水/储水及有据w_H2O或完整M_nonwater；溶液水/非水去重；处理；d/H；D | 采用calc_support混合物路径：实测质量或V_mix*rho_mix，或完整混合物平衡/有据组成桥接；不把供水减非排水直接作混合污水kg；一次归属再/D | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 混合密度/水质量分数/非水完整性及同边界证据；水/溶液/回用/独立废液去重；残差/不确定性；缺证留缺口或实测 |
| cp_sharps | ward | sharps | 实测活动与计算桥接 | 针头专属毛重kg；容器皮重；非针头组分kg；分类；处理联单；D | 扣除容器和单列注射器部件后称量针头废物流；采用calc_waste | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 分类；皮重证据；合规处理 |
| cp_drug_waste | ward | drug_waste | 实测活动与计算桥接 | 奥氮平剂型；过期/未用片数；m_tab kg；退药与处置区别；药房废物联单；D | 与cp_medicine核对片剂处置；废物质量=N_discard*m_tab，不再次添加其上游制造 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 库存至处置链；排除患者排泄 |
| cp_infectious_glove | ward | infectious_glove | 实测活动与计算桥接 | 丁腈手套专属净kg或数量及干单件质量；污染类别；容器皮重；处理路线；D | 计量分类手套废物流，或用数量乘单件质量并声明污染基准；采用calc_waste | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 当地感染性分类；不重复分类 |
| cp_food_waste | ward | food_waste | 实测活动与计算桥接 | 午餐厨房余食kg；午餐餐盘余食kg；容器皮重；包装kg；含水基准；去向；D | 分别称量厨房和餐盘余食再求互不重叠午餐食物质量和；排除包装；采用calc_waste | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 来源分类；皮重；不重叠；实际处理 |
| cp_paper_waste | ward | paper_waste | 实测活动与计算桥接 | 瓦楞纸板净kg；含水率；容器皮重；回收联单；污染；D | 按声明干基称量纸板并核对回收接收；采用calc_waste；信用须另有经审查规则 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 干基；回收接收单；无自动替代生产 |
| cp_ect_power | ect | ect_power | 实测活动与计算桥接 | ECT治疗室表初/末kWh；治疗及恢复日志；待机kWh；住院份额驱动d；全治疗室服务驱动H；D | 计量含准备、监护、恢复及归属待机的实际治疗室用电；区分住院与日间患者；采用calc_power/calc_share | MJ | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 电表/治疗室边界与患者时间线；待机归属 |
| cp_oxygen | ect | oxygen | 实测活动与计算桥接 | 供氧方式；钢瓶使用前后质量和皮重；或管道体积V；体积单位因子uV；基准/实际温度T与压力p；密度rho(p,T,composition)；排空/泄漏；住院驱动d；总量H；D | 采用钢瓶质量差或有据体积密度换算calc_oxygen；标况/基准体积使用同一基准状态密度，不用病区环境密度 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 校准；氧气纯度；压力温度约定匹配；排空纳入 |
| cp_anaesthetic | ect | anaesthetic | 实测活动与计算桥接 | 丙泊酚制剂浓度；批次；V_open_mL；V_admin_mL；V_discard_mL；未开封退库；乳剂密度rho kg/L；库存变化；D | 核对开封瓶及给药记录；calc_injection采用实际开封制剂质量，同时保留实测瓶内制剂质量路径 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 制剂密度和体积单位；开封量=给药量+废弃量；不以活性成分代替 |
| cp_relaxant | ect | relaxant | 实测活动与计算桥接 | 氯化琥珀胆碱制剂浓度；批次；V_open_mL；V_admin_mL；V_discard_mL；未开封退库；溶液密度rho kg/L；库存变化；D | 按剂型独立核对肌松药瓶和给药日志，与麻醉药分开；采用calc_injection | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 实际剂型、密度和开封体积核对 |
| cp_syringe | ect | syringe | 实测活动与计算桥接 | 聚丙烯筒体规格；使用数量；未用退回；仅干筒体质量；D | 统计使用筒体并称量代表性筒体质量；calc_material排除针头/密封件/包装 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 拆分范围及单件质量样本 |
| cp_equipment | ect | equipment | 实测活动与计算桥接 | ECT设备ID；有据全寿命有效服务H_life device*h；W内使用h_W；可归属闲置/待机h_idle；全用户份额d/H；制造/维护/报废清单B_life；供应商参考单位；D | 采集设备台账及治疗时长日志；calc_equipment对全部生命周期阶段及闲置容量仅归属一次，与运行用电分开 | device*h | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 寿命驱动证据；共用ECT用户；闲置责任；服务数据集单位；全用户/全时期累计份额账及寿命修订；单一表示 |
| cp_gas | plant | gas | 实测活动与计算桥接 | 燃料表初/末；体积或质量单位；温压基准；热值c及高/低位基准；驱动d/H；D；燃料牌号及期间、计量点、库存变化、燃烧器入口量、燃烧前损耗物种和去向、原始读数及换算依据 | 核对燃气表及供应商热值资料；calc_fuel按同一声明热值基准仅换算一次 | MJ | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 计量状态及热值证据；不重复计入外购热量已含燃料 |
| cp_co2 | plant | co2 | 实测活动与计算桥接 | 逐批实际燃烧质量m_fuel；化石碳质量分数w_C；氧化比例f_ox；摩尔质量M_CO2及M_C；驱动d/H；或校准的直接化石CO2测量；D | 采用与燃料范围匹配的calc_co2；直接监测质量为单独声明的实测路径，不与计算质量叠加 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 燃料分析；氧化证据；化石/生物碳区分；碳平衡 |
| cp_refrigerant | plant | refrigerant | 实测活动与计算桥接 | 物质HFC-134a；容器库存S0/S1 kg；设备充注C0/C1 kg；外部接收P kg；外送回收R kg；未用退回U kg；废物外送G kg；其他转移T_in/T_out kg；回收/再充注事件账；D_inside kg及销毁证据；驱动d/H；D | 采用全场库存加设备充注平衡calc_refrigerant；内部回收/再充注为内部流并抵消，供应商回收外送不算空气排放 | kg | 逐事件/计量区间；按月及W核对 | W=[t0,t1) | 声明病区/队列及关联供应方 | 每参考流 | 秤/皮重校准；互斥外送项；无默认泄漏因子或负值截断 |
| cp_census | ward | service_denominator | 患者时间线 | 去标识病例键；入院/出院/转院/死亡时刻；离院；W；分层；ECT次数；结局 | 将入院登记与病区在院及转院记录去重核对 | patient-hour | 逐事件 | W=[t0,t1) | 声明精神科服务 | D=W内实际合格占用小时之和/24；保留持续住院病例；同期病区转移不重复计数 | 已核对在院数、时间戳、开放病例清单 |
| cp_refrigerant_input | plant | refrigerant_input | 实测活动与计算桥接 | HFC-134a供应批次/原生再生路线；外供库M0/M1、P_new/U_new/T_new；实体初充Q_init_W、补充Q_rep_W、库废弃/有据损失Q_dis_W及互斥证据；系统ID/W；实际运行d/H及D；历史初装质量Q_init_life/来源；同资本全寿命驱动H_life与已归属u_WF、全用户全时期份额/剩余寿命历史账；期初已充装资产；制造包覆盖/实际原生供应R kg及阶段；非制造事件实账/不确定性 | 分别核对实体Q_sup与制造账，采用calc_refrigerant_supply；未覆盖初装制造只按全寿命份额一次，不全部归安装W；补充/实际库废弃按同系统W一次calc_share；分阶段匹配正供应R后只按D归一，不改S+C | kg | 逐批次接收、充注及回收 | W=[t0,t1) | 声明HFC-134a装置及其库存 | 每参考流 | 实体/制造账分离；初装历史/正寿命驱动/累计<=1及闭合1；包覆盖去重；实际W补充/排放；缺寿命/阶段证据留缺口 |

### 计算规则

下列桥接是本PCR作者提出的前景操作化方法，待独立科学审核；引述标准仅支持通用功能单位、边界及分配原则，不声称规定这些医疗公式。所有输入须有限，质量、距离、时间及活动量非负；密度、单位质量、寿命和总驱动分母须为正，且物质/剂型/场址/分层/W一致。无法核对的残差、未知适用路径或未知转换保持缺口，不用默认值或零替代。先形成逐交换原生量，再在同一分层W内归一化。

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_share | all inventory rows | s=d/H；X_attr=X_direct+s*X_residual；H>0；0<=d<=H；X_residual剔除独立归属/直接计量/供应商已覆盖活动。采用交换特定物理驱动，各接收方份额和为1。闲置/预留容量责任纳入d及H，不默默删去。 | cp_census; 交换专属协议 | X_attr，交换原生单位 | `ghg-product-2011` |
| calc_power | ward_power, ect_power | E_raw=(meter_end_kWh-meter_start_kWh)*3.6 MJ/kWh；E_residual=E_raw-E_separately_attributed；E_attr按calc_share。核验翻表和进/出电符号，不重复扣减。 | cp_ward_power; cp_ect_power | E_attr MJ | `ghg-product-2011` |
| calc_meter | heat | Q_raw=(meter_end-meter_start)*u；Q_attr按calc_share。u为有据的MJ换算因子且须匹配表计能量基准；不单凭水质量推定热量。 | cp_heat | Q_attr MJ | `ghg-product-2011` |
| calc_water | water | m_water=(V_end-V_start)*rho_water；rho_water>0，单位kg/m3，条件须记录；m_attr按calc_share。 此式仅给供水质量/水组分，rho_water不能代替混合污水rho_mix；排水总kg须另按calc_support桥接。 | cp_water | m_attr kg | `ghg-product-2011` |
| calc_tablet | medicine, drug_waste | N_open和N_close为W期初末库存片数，不是开封药瓶数。N_use=N_open+N_received-N_close-N_unused_return-N_outside_transfer=N_admin+N_discard；m_formulation=N_use*m_tab；m_discard=N_discard*m_tab；m_tab>0。活性成分质量=N_admin*strength并明确mg至kg换算，只作独立核对，不替代制剂交换。投入对废弃制剂仅计一次；废物流仅记录处理。 | cp_medicine; cp_drug_waste | 成品制剂kg；废弃制剂kg | `ghg-product-2011` |
| calc_injection | anaesthetic, relaxant | 库存/未用退回核对后V_open=V_admin+V_discard，单位mL；m_formulation=V_open/1000*rho，rho单位kg/L且rho>0。实测质量路径改用核验的开封制剂净kg，不叠加两种路径。活性剂量另记；其他制剂和废弃注射制剂各自增加原子行。 | cp_anaesthetic; cp_relaxant | m_formulation kg | `ghg-product-2011` |
| calc_oxygen | oxygen | m_O2=m_cylinder_before-m_cylinder_after，须同一钢瓶和皮重；或m_O2=V*uV*rho(p,T,composition)，不可叠加。V*uV为m3，温压基准须与rho kg/m3一致。rho>0；按声明交付边界纳入可归属排空/损失；m_attr按calc_share。 | cp_oxygen | m_attr kg | `ghg-product-2011` |
| calc_building | building | Q_area=A*y*s，单位m2*year；整栋建筑全寿命清单B_life采用B_attr=B_life*(Q_area/(A*L))，A>0、L>0且生命周期覆盖有据。供应商数据已按m2*year计时，直接乘Q_area，不再除A*L。s=d/H包含归属空置/预留空间；B_life未覆盖的W内维护直接记录并防重叠。Q_area是原生服务交换量；B_attr是替代的全寿命展开核算，不是新增交换。两种表示择一，不得同时记账或再次摊销。建立跨全部用户、全部时期的历史资产分配账，保证全寿命sum(Q_area/(A*L))<=1。累计超出或寿命修订时，须重估剩余份额并保留原始分配账及修订历史，不得默默重置或改写既往分配。 | cp_building; cp_census | Q_area m2*year；资本清单份额 | `ghg-product-2011` |
| calc_equipment | equipment | Q_device=(h_W+h_idle)*s，单位device*h；B_attr=B_life*Q_device/H_life，H_life>0且Q_device和H_life使用同一有效服务/闲置约定。寿命清单覆盖制造、维护和退役。已按device*h计的数据集乘Q_device，不再次除寿命。纳入闲置责任时，不将物理使用小时与仅运行时间寿命分母混用。Q_device是原生服务交换量；B_attr是替代的全寿命展开核算，不是新增交换。两种表示择一，不得同时记账或再次按寿命分摊。建立跨全部用户、全部时期的历史资产分配账，保证全寿命sum(Q_device/H_life)<=1。累计超出或寿命修订时，须重估剩余份额并保留原始分配账及修订历史；不得默默重置分母或改写既往分配。 | cp_equipment; cp_census | Q_device device*h；设备清单份额 | `ghg-product-2011` |
| calc_transport | transport | Q_vehicle=sum_leg distance_leg*s_leg，单位vehicle*km；s_leg=d_leg/H_leg，H_leg>0。载客段按实际合格乘客距离或有据专用行程责任分配；返程/空驶按同一责任图仅分配一次。不以乘客km代替车辆km。增补燃料或车辆资本前须匹配供应商服务边界。 | cp_transport | Q_vehicle vehicle*km | `ghg-product-2011` |
| calc_fuel | gas | E_meter=(meter_end-meter_start)*u_fuel*c；c>0，为供应商每换算质量/体积单位的MJ热值，温压及高/低位基准匹配。仅计量体积或能量时，碳计算所需燃料质量须有据密度/组成桥接。 对院内燃气逐燃料、逐期在分配前对账。统一质量基准后，consumed_kg = burned_kg + noncombustion_loss_kg。全部净耗用量承担燃料供应负担。燃烧器入口实测量不再扣减损耗，也可从净耗用量中扣除有据且互斥的燃烧前损耗求 burned_kg。先在库存账内核清转移及可复用退回量。泄漏、溢洒和放空按实际物种与去向分别记录回收、处理或释放，各计一次。各项须有限非负。证据不足或不闭合时标记复核，不能默认零损耗或把不明差额当作燃烧量。 E_meter 仅代表计量点的流量所对应的能量。供气总表须核对库存变化及退回量，使用燃烧端读数时须补入场内表前有据损耗一次。将全部净耗用质量按同一热值基准折为 E_fuel，按 calc_share 分配供应负担得到 E_attr。 | cp_gas | E_attr MJ | `ghg-product-2011` |
| calc_co2 | co2 | 碳核算按批次采用 calc_fuel 核对的 m_fuel = burned_kg，不得代入燃气供应总量。m_CO2=sum_batch m_fuel*w_C*f_ox*(M_CO2/M_C)；0<=w_C<=1且0<=f_ox<=1；摩尔质量比为化学计量关系。仅用化石碳且燃料质量/组成/周期一致。直接实测化石CO2为替代路径；不得任意扣除生物碳或抵消。m_attr按calc_share；不重复上游背景CO2。 | cp_gas; cp_co2; 逐批 burned_kg | m_attr kg化石CO2 | `ghg-product-2011` |
| calc_refrigerant_supply | refrigerant_input | 保留实体账Q_sup=M0+P_new-M1-U_new-T_new=Q_init_W+Q_rep_W+Q_dis_W，均为同系统/W外供批次kg，初充、实际补充及库废弃/有据损失互斥且>=0。M0/M1非设备充注或内部回收，内部再用非新购。另立制造账：Q_init_life为该资本有据初装质量，含W前已充装资产历史；alpha_WF=u_WF/H_life，H_life>0，u_WF与H_life采用同资本实际全用户服务/归属可用容量驱动及同单位。u_WF已含F物理份额，不再calc_share；Q_init_eq=Q_init_life*alpha_WF，不把全部初装制造归给安装W。跨全部用户/时期累计alpha<=1且完整寿命闭合1，寿命变化/提前退役/超额须保留历史、重估剩余份额，不重置；初装历史或寿命证据不足留缺口。设备/建筑全寿命包已含初装制造时，保留实体量并剔除该制造贡献，不重复分摊。实际Q_rep_W和Q_dis_W按同系统/W的calc_share形成Q_oper_attr，运行废弃/处理责任仍按实际W，非初充制造摊销项。仅相同制造路线/覆盖阶段时，未覆盖制造量Q_mfg_attr=Q_init_eq+Q_oper_attr；已覆盖初装时此行仅Q_oper_attr。用实际正供应R kg缩放相应制造向量并仅/D一次，或按有据既已归一量不再/D；制造当量非实体Q_sup。初装运输/安装等非制造阶段保留实际事件记录，沿用既已声明的资本/运行分配及包覆盖；须拆分/匹配阶段，不将制造当量一概套完整供应包或省略/重复阶段。运行库存处置仍按实际W。实际补充及完整S+C空气排放仍按其真实W，绝不因制造分摊删改S0/C0/P等实体项或calc_refrigerant。 | cp_refrigerant_input; cp_refrigerant | Q_sup实体kg；分阶段制造当量kg及负担 | `ghg-product-2011` |
| calc_refrigerant | refrigerant | E_HFC=S0+C0+P+T_in-S1-C1-R-U-G-T_out-D_inside，全部kg，且同一场址/W/物质边界；外送R（回收）、U（未用退回）、G（废物）及T_out（其他转移）互斥。S含容器库存，C为设备充注。内部回收/再充注在S+C内抵消。须在声明测量不确定性核对下证明E_HFC>=0；负值或无法解释残差保持未解决，不截断为零。E_HFC按calc_share分配。R和G保留独立回收/处理记录及实际处理废物流；其他制冷剂分别建交换。 D_inside为边界内经核实实际销毁的该物质kg。已经作为出界量扣除的物流，不再扣除其下游销毁量。现场销毁实际发生时，另列处理的实际投入与排放。 | cp_refrigerant; cp_refrigerant_input | kg HFC-134a排至空气 | `ghg-product-2011` |
| calc_material | cleaner, glove, syringe | 制剂/材料净消耗=期初库存+接收-期末库存-未用退回-外部转移；数量按实测单件质量换算，溶液体积按匹配密度换算。每卡仅保留其指定材料/制剂；可归属废弃投入只计一次，处理为独立废物流。 | cp_cleaner; cp_glove; cp_syringe | 原生kg | `ghg-product-2011` |
| calc_support | meal, laundry, wastewater | 餐食=声明菜单实际供应午餐份数和；洗衣=逐实际循环送洗干床单kg和；两者规则不变且不与污水互换。污水M_mix为同边界/W混合物总kg：采用实测净质量，或V_mix_m3*rho_mix_kg_per_m3，rho_mix>0且实测/有据匹配实际污水组成/温度/状态，不能代净水密度。替代路径为完整混合物质量平衡M_mix=sum全部进混合物质量-储量增加-sum非入网出口质量，实际项互斥且涵盖水和非水。若先用水平衡，只得到M_water：须覆盖全部实际含水进量、储水及非入网水（含制剂内水一次）；再用同混合物有据水质量分数0<w_H2O<=1得到M_mix=M_water/w_H2O，或用完整非水证据M_mix=M_water+M_nonwater。各路径择一不叠加；成品溶液及其水/非水组分、内部回用、独立收集废液不重复计入。污染物/COD/元素指标不能直接替代总非水质量。核对范围、组成完整性、测量不确定性和残差；缺密度/组成/完整性证据时，水组分不能冒充混合物kg，留缺口或实测，不截负残差为零。形成M_mix后仅calc_share一次再/D一次，保留实际处理供应阶段。 | cp_meal; cp_laundry; cp_wastewater | 餐次；kg干床单；kg污水，分别记录 | `ghg-product-2011` |
| calc_waste | sharps, drug_waste, infectious_glove, food_waste, paper_waste | Waste_i = gross_i - tare_i - components_i，三项依次为实测毛重、容器皮重和非选定组分质量；或独立有据的数量乘单件质量路径；逐明确废物流及含水/污染基准与处置记录核对。不从生产负担中扣除上游产品质量，也不单凭废物质量推定排放。 | cp_sharps; cp_drug_waste; cp_infectious_glove; cp_food_waste; cp_paper_waste | kg具体废物 | `ghg-product-2011` |
| calc_normalize | all inventory rows | D=sum eligible occupied hours/24；D>0。非参考交换i的归一化用量=X_attr_i/D，其中X_attr_i来自对应原生量桥接。参考服务原始产出=D Item(s)，归一化产出=D/D=1 Item(s)；绝不将字面量1再次除D。完整病例资源/完成病例数只用于匹配且无截断完整队列；不把年度资源/出院数称为完整病例足迹。 | cp_census; all 交换专属协议s | 各交换每参考流用量；完整病例另报 | `ghg-product-2011` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_coverage | all inventory rows | 可行时覆盖完整连续年，否则披露季节性及代表性；不假定入住率、药量、治疗次数或医疗废物范围。计量缺失、估算和供应方不匹配单列。 | `ghg-product-2011`; `who-waste-2024` |
| dq_strata | ward | 按诊断/严重程度、年龄、安全/观察强度、合并症和ECT分层；披露样本数、不确定性及无截断病例终点。安全与临床结局和活动量分开报告；住院缩短不自动代表环境更优。保护患者隐私。 | `unsd-cpc3-2025`; `ghg-product-2011` |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_basis | all inventory rows | 要求D为正、入院/转院/离院时间线完整、分子周期一致及单位一致。仍住院患者贡献活动量，但不计完成病例。分母为零时无强度结果，不表示零影响。 | `ghg-product-2011` |
| validate_identity | all inventory rows | 核查产品/废物/基本流类型、原子身份、实际路径及所有UUID属性单位兼容性。缺失UUID保持未解决并阻止绑定UUID的下游交付；属性/时间/数量ID不能替代服务流。 | `ghg-product-2011` |
| validate_comparison | ward | 比较要求临床功能、队列及终点匹配，提供患者日和完整病例背景，外包/出行/基础设施边界、分配及不确定性一致。披露结局、死亡、转院和再入院/随访范围；不得从较少活动量推断治疗成功或优越性。 | `ghg-product-2011`; `unsd-cpc3-2025` |
| validate_refrigerant_capital | refrigerant_input, refrigerant | 核对初装/补充/库废弃实体分账与制造账；未覆盖初装制造须同资本正寿命驱动、跨全用户/时期累计<=1并闭合1及历史，不能全部归安装W或对已归属量再分配。已覆盖包不重计制造；阶段向量按正R匹配、仅/D一次；运行补充/废弃及完整S+C排放保留实际W且原实体平衡不变；寿命/覆盖未知留缺口。 | `ghg-product-2011` |
| validate_wastewater_mass | water, wastewater | 本行须为混合污水总kg：核对实测质量/同状态混合密度或完整混合物/水质量分数/非水桥接，供水水平衡不是总量证明。水/成品溶液/回用/独立废液不重复，指标不是总非水质量；缺证或未解残差留缺口，不用净水密度或零替代；同边界一次归属和归一。 | `ghg-product-2011` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 归因型精神科住院服务清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 身份及研究审核后用于限定匹配服务模型 |
| excluded_use | 临床决策；无条件机构排名；替代门诊或住宿照护 |
| required_metadata | 全部参考限定；W；D；完整病例队列；来源覆盖；实际路径；单位及分配桥接 |
| required_quality_disclosure | 未解决身份；缺失阶段；隐私聚合；估算；不确定性；结局可比性 |
| update_trigger | 照护路径、建筑、能源供应、药品/剂型、外包、废物路线或队列改变 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 506–510. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 医院精神科类别及相邻边界 |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), chapters 6–9, PDF pp. 30, 33, 38, 44, 64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 通用服务功能单位、生命周期边界及物理分配；本PCR患者统计和驱动为明确的作者操作化规则，不是本标准的临床规定 |
| who-waste-2024 | official_guidance | WHO, Health-care waste, 24 October 2024, Types of waste and Waste management. https://www.who.int/news-room/fact-sheets/detail/health-care-waste | 分类及实际处理路径；未采用全球比例或医院数字作为精神科范围 |
| rcpsych-ect | official_guidance | Royal College of Psychiatrists, Electroconvulsive therapy (ECT), What does ECT involve? https://www.rcpsych.ac.uk/patients-and-carers/treatments-and-wellbeing/ect | 仅条件ECT资源路径；未采用默认药品、剂量、频率或疗效因子 |
