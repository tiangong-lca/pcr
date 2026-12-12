---
pcr_id: pcr.metal-products-machinery-and-equipment.special-purpose-machinery.parts-and-accessories-for-the-goods-of-subclass-44221-parts-and-accessories-of-machine-ea60c7f9
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 固定式石材锯机铸铝锯片护罩本体机加工

## 1. 范围与适用性

以干式机加工及去毛刺制造单独供货的铸铝锯片护罩本体，专用于HS8464固定式石材锯机。前景始于对应铸造毛坯，核对实际合金和铸态，加工所声明的安装及闭合接口，去毛刺并独立检验称量裸本体。成品为HS8466.91防护罩零件，不是工件夹持器、刀具、主轴或完整锯机。满足同样实际图纸、材质、完成状态和路线条件的各品牌均可适用。

排除8466.20真空工件夹持器及卡盘、通用罩壳、起吊吸盘、含泵喷嘴软管的完整护罩套件、锯片、轴及电机、塑料或钢护罩、厂内铸造、湿式加工、涂覆、整机装配、安装、安全认证声明及切割服务。裸本体不等于经过认证的已安装防护系统。

保留HS8464固定式石材锯机主机、专用防护罩件号图纸及HS8466.91判定。确认其既不夹持工件刀具，也不是通用五金；保留独立现有44251映射。

所引厂商示例支持产品架构，不代表通用配方、指定品牌型号或实际工厂数量。所选路线及材质须由当前生产者记录确认。本候选方法仍待科学审核，分类决定不代表数据已完成，也不批准安全或性能。来源：`unsd-cpc3-white-2026`; `gmm-stone-guard`。

## 2. 产品类别身份

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.metal-products-machinery-and-equipment.special-purpose-machinery.parts-and-accessories-for-the-goods-of-subclass-44221-parts-and-accessories-of-machine-ea60c7f9 |
| classification_refs | CPC 3.0:44252；narrower；已接受限定范围分类映射；docs/adr/pcr91-nine-classification-review-20261209.md |
| covered_products | 验收合格的固定式石材锯机专用裸机加工铸铝锯片护罩本体 |
| excluded_products | 排除8466.20真空工件夹持器及卡盘、通用罩壳、起吊吸盘、含泵喷嘴软管的完整护罩套件、锯片、轴及电机、塑料或钢护罩、厂内铸造、湿式加工、涂覆、整机装配、安装、安全认证声明及切割服务。裸本体不等于经过认证的已安装防护系统。 |
| representative_product | 验收合格的固定式石材锯机专用裸机加工铸铝锯片护罩本体 |
| production_route | 毛坯接收及接口干式机加工; 干式边缘去毛刺; 裸护罩本体验收称重及保护 |
| market_state | 在本制造门点独立验收的新制完整声明产品，可拆包装独立。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 制造所声明完整验收产品 |
| How much | 1 kg 验收净产品；逐件清单除以实际M |
| How well | 保留HS8464固定式石材锯机主机、专用防护罩件号图纸及HS8466.91判定。确认其既不夹持工件刀具，也不是通用五金；保留独立现有44251映射。 将实际毛坯质量与验收护罩本体、干铝屑、收集含磨料粉尘及实际废品库存核对。按图纸确认安装闭合接口和保留本体配置，不采用目录锯片直径、铸造配方、壁厚或安全性能默认值。 |
| How long or cycle | 所声明门点的一次制造验收周期，不假定寿命或等性能。 |
| reference_flow_link | finished_product |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 验收合格的固定式石材锯机专用裸机加工铸铝锯片护罩本体 |
| 参考流属性 | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 件号型号及放行图纸物料表版本；实际材质组成状态及供方门点；完整验收配置序列号批次；强制分类及所有权证据；实际场址时期和验收数量；同配置校准净质量M及原始读数皮重不确定性；实际耗用品和独立计量废物排放；仪表库存记录；实际因果分配及排除项; 固定式石材锯机主机及HS8464用途；专用护罩本体图纸及HS8466.91判定；实际铸造合金证书和毛坯成品供货状态；干式机加工计划；安装闭合接口及裸本体完成状态，不含泵喷嘴或安全认证等同 |

精确参考产品UUID尚未验证，保留此实体定义及实测质量基准，不强配宽泛类别、旧产品UUID或不匹配候选。全部必需限定信息须进入后续数据集元数据及原始记录。

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | reference product | Mass | kg | M = 同一配置的一个完整单元的验收净质量,单位 kg; 使用 cp_mass 采集 M。 |
| `electricity_unit` | machining_electricity; deburring_electricity; release_electricity | Energy | MJ | 采集实际kWh，以1 kWh =3.6 MJ换算后应用normalize_mass；保留原始仪表及供电边界。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 独立采购且尚未进行所声明接口机加工的铸铝护罩本体毛坯 |
| starting_condition_role | upstream_abstraction |
| product_classification_scope | CPC 3.0:44252; narrower |
| recursive_input_rule | 采购零件毛坯模块保留实际未达本成品完成程度的供货门点，不把同种成品作为自身制造投入。内部转移不是第二次外部采购，外购模块所含组成不重复计为原料。 |
| upstream_dataset_requirement | 按组成、完成状态、技术、地域和时期匹配各实际材料模块、供能者、运输及废物接收者。缺失上游链接明确披露，不作零负担。 |
| disclosure | 仅声明前景，投入生产铸造或子系统制造属于上游。在定量完成前将缺失实际操作按原子交换补齐，不自动声称完整摇篮到门或比较性能。 |

### 边界规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `classification_boundary` | dataset | 保留HS8464固定式石材锯机主机、专用防护罩件号图纸及HS8466.91判定。确认其既不夹持工件刀具，也不是通用五金；保留独立现有44251映射。 | `unsd-cpc3-white-2026`; `gmm-stone-guard` |
| `completion_boundary` | reference product | 将实际毛坯质量与验收护罩本体、干铝屑、收集含磨料粉尘及实际废品库存核对。按图纸确认安装闭合接口和保留本体配置，不采用目录锯片直径、铸造配方、壁厚或安全性能默认值。 | `unsd-cpc3-white-2026`; `gmm-stone-guard` |
| `actual_operations` | all_processes | 纳入实际设置、除尘支持、可归属废品返工、检验保护，不把未来客户操作或永久设备质量计入验收产品。外包加工服务须有明确单位范围且不重复。 | `foreground-records` |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `machining` | 毛坯接收及接口干式机加工 | required | 供方证书确认实际铸造合金及毛坯状态；记录机加工除尘和实测切屑。 | foreground | 一件验收完整成品，使用M归一化 |
| `deburring` | 干式边缘去毛刺 | required | 实际声明的结合氧化铝磨料及收集；不隐含湿式冷却液加工。 | foreground | 一件验收完整成品，使用M归一化 |
| `release` | 裸护罩本体验收称重及保护 | required | 实际安装闭合几何和完整裸本体，不含喷嘴泵或主机质量。 | foreground | 一件验收完整成品，使用M归一化 |

### 过程：毛坯接收及接口干式机加工 (`machining`)

供方证书确认实际铸造合金及毛坯状态；记录机加工除尘和实测切屑。

#### 输入

##### 产品流

###### 铸铝锯片护罩本体毛坯 (`rough_guard_casting`)

实际净计量交换，记录批次状态及转移门点。

- 选定流：铸铝锯片护罩本体毛坯
- 流属性/单位：Mass / kg
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_machining。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_machining`
- 来源：`foreground-records`

###### 交流电 (`machining_electricity`)

计量含所声明除尘支持的可归属实际kWh，再乘3.6 MJ/kWh；厂内发电与外购供电不得重复，不用目录功率乘假定时数。

- 选定流：交流电
- 流属性/单位：Energy / MJ
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_machining。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_machining`
- 来源：`foreground-records`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 交外部接收者的分选干式铸铝机加工切屑 (`aluminium_chips`)

实际净计量交换，记录批次状态及转移门点。

- 选定流：交外部接收者的分选干式铸铝机加工切屑
- 流属性/单位：Mass / kg
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_machining。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_machining`
- 来源：`foreground-records`

##### 基本流

### 过程：干式边缘去毛刺 (`deburring`)

实际声明的结合氧化铝磨料及收集；不隐含湿式冷却液加工。

#### 输入

##### 产品流

###### 干式去毛刺用结合氧化铝磨片 (`abrasive_disc`)

实际净计量交换，记录批次状态及转移门点。

- 选定流：干式去毛刺用结合氧化铝磨片
- 流属性/单位：Mass / kg
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_deburring。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_deburring`
- 来源：`foreground-records`

###### 交流电 (`deburring_electricity`)

计量含所声明除尘支持的可归属实际kWh，再乘3.6 MJ/kWh；厂内发电与外购供电不得重复，不用目录功率乘假定时数。

- 选定流：交流电
- 流属性/单位：Energy / MJ
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_deburring。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_deburring`
- 来源：`foreground-records`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 带有保留铝的废结合氧化铝去毛刺磨片 (`spent_disc`)

实际净计量交换，记录批次状态及转移门点。

- 选定流：带有保留铝的废结合氧化铝去毛刺磨片
- 流属性/单位：Mass / kg
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_deburring。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_deburring`
- 来源：`foreground-records`

###### 收集交外部处理的含铝干式磨料粉尘 (`collected_abrasive_dust`)

实际净计量交换，记录批次状态及转移门点。

- 选定流：收集交外部处理的含铝干式磨料粉尘
- 流属性/单位：Mass / kg
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_deburring。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_deburring`
- 来源：`foreground-records`

##### 基本流

###### 释放至实际接收空气子区室的铝颗粒物 (`aluminium_dust_air`)

仅计实际收集后实测最终环境物种排放，不把全部切屑或职业粉尘质量当排放。

- 选定流：释放至实际接收空气子区室的铝颗粒物
- 流属性/单位：Mass / kg
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_deburring。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_deburring`
- 来源：`foreground-records`

### 过程：裸护罩本体验收称重及保护 (`release`)

实际安装闭合几何和完整裸本体，不含喷嘴泵或主机质量。

#### 输入

##### 产品流

###### 交流电 (`release_electricity`)

计量含所声明除尘支持的可归属实际kWh，再乘3.6 MJ/kWh；厂内发电与外购供电不得重复，不用目录功率乘假定时数。

- 选定流：交流电
- 流属性/单位：Energy / MJ
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_release。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_release`
- 来源：`foreground-records`

###### 未复合非黏性低密度聚乙烯运输膜 (`ldpe_wrap`)

仅实际可拆膜，从产品M排除。

- 选定流： 低密度聚乙烯薄膜（PE-LD） `2cecd3a7-d90e-44b4-aec5-1d9dfb907477`
- 流属性/单位：Mass / kg
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_release。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_release`
- 来源：`foreground-records`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 验收合格的固定式石材锯机专用裸机加工铸铝锯片护罩本体 (`finished_product`)

将实际毛坯质量与验收护罩本体、干铝屑、收集含磨料粉尘及实际废品库存核对。按图纸确认安装闭合接口和保留本体配置，不采用目录锯片直径、铸造配方、壁厚或安全性能默认值。

- 选定流：验收合格的固定式石材锯机专用裸机加工铸铝锯片护罩本体
- 流属性/单位：Mass / kg
- 数量规则：1 千克
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_mass`
- 来源：`foreground-records`

##### 废物流

##### 基本流

## 7. 分配及联产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocation_campaign` | shared resources | 优先按实际工单配置细分及分表；不可分共用工位试验除尘负担按有证据的因果时间负荷或其他实测驱动量分配，保留完整同期分母及敏感性。废品返工负担由同配置实际验收产出承担，不将废品增加至验收数量。 | `foreground-records` |
| `scrap_disposition` | waste outputs | 区别未用库存退回、内部复用、外部废物和另有依据的联产品；记录实际接收者及处理，不因售价自动给予材料回收避免负担、零废物或联产品身份。 | `foreground-records` |

## 8. 前景数据采集计算及质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_mass` | release | reference product | weighing_record | 型号；配置；序列号批次；验收净质量 M；实测皮重；校准秤读数；不确定性；完整物料表及放行身份 | 使用经校准的秤称量已验收的完整单元，排除运输包装；核对同一配置和验收记录。 | kg | 逐验收配置批次 | 实际声明时期 | 声明产品放行门点 | 每个验收单元净质量 | 原始读数、校准皮重不确定性及独立完整配置闭合 |
| `cp_machining` | machining | 逐项交换 | production_record | row_id；工单配置批次；验收件数；原始数量单位；领用退回期初期末库存；仪表分配；实际废物接收者物种；废品返工；分类证据 | 用校准称量或原始电表逐行采集实际交换，以退回及实际库存变动核对净领用；区别保留产品组成、废物转移和最终排放。汇总前将电量kWh换算MJ，区别缺记录、真实零和有证据的不适用。 | 质量为kg；电量为MJ | 逐工单批次及实际观察 | 完整声明时期及库存日期 | 毛坯接收及接口干式机加工 | 可归属交换数量 / 验收成品单元数量 | 原始数量库存、实际同配置件数、供方接收者记录及校准 |
| `cp_deburring` | deburring | 逐项交换 | production_record | row_id；工单配置批次；验收件数；原始数量单位；领用退回期初期末库存；仪表分配；实际废物接收者物种；废品返工；分类证据 | 用校准称量或原始电表逐行采集实际交换，以退回及实际库存变动核对净领用；区别保留产品组成、废物转移和最终排放。汇总前将电量kWh换算MJ，区别缺记录、真实零和有证据的不适用。 | 质量为kg；电量为MJ | 逐工单批次及实际观察 | 完整声明时期及库存日期 | 干式边缘去毛刺 | 可归属交换数量 / 验收成品单元数量 | 原始数量库存、实际同配置件数、供方接收者记录及校准 |
| `cp_release` | release | 逐项交换 | production_record | row_id；工单配置批次；验收件数；原始数量单位；领用退回期初期末库存；仪表分配；实际废物接收者物种；废品返工；分类证据 | 用校准称量或原始电表逐行采集实际交换，以退回及实际库存变动核对净领用；区别保留产品组成、废物转移和最终排放。汇总前将电量kWh换算MJ，区别缺记录、真实零和有证据的不适用。 | 质量为kg；电量为MJ | 逐工单批次及实际观察 | 完整声明时期及库存日期 | 裸护罩本体验收称重及保护 | 可归属交换数量 / 验收成品单元数量 | 原始数量库存、实际同配置件数、供方接收者记录及校准 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_mass` | 所有清单行 | q_ref = q_item / M; q_item = 每个验收成品单元的交换数量; q_ref = 每 1 kg 参考流的交换数量。 | q_item; M; cp_mass | q_ref |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `product_completion` | reference product | 将实际毛坯质量与验收护罩本体、干铝屑、收集含磨料粉尘及实际废品库存核对。按图纸确认安装闭合接口和保留本体配置，不采用目录锯片直径、铸造配方、壁厚或安全性能默认值。 | 同配置物料表图纸、独立完整产品原始称量及实际验收 |
| `classification_evidence` | dataset | 保留HS8464固定式石材锯机主机、专用防护罩件号图纸及HS8466.91判定。确认其既不夹持工件刀具，也不是通用五金；保留独立现有44251映射。 | 非操作性的供方产品分类、所有权及生产账户记录 |
| `quantity_evidence` | all inventory rows | 尚无实际生产者数量、M或可辩护经验范围，须采集原件、不确定性及实际条件观察，不为消除警告虚构重量配方因子。精确参考产品UUID及未明确选定UUID的清单身份继续标为未验证；已有UUID的选定流仍须遵守所声明的实体和供货状态范围。 | 定量完成发布前的实际采集及独立身份核对 |

## 9. 验证规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_classification` | dataset | 保留HS8464固定式石材锯机主机、专用防护罩件号图纸及HS8466.91判定。确认其既不夹持工件刀具，也不是通用五金；保留独立现有44251映射。 | `unsd-cpc3-white-2026`; `gmm-stone-guard` |
| `validate_mass` | all inventory rows | 要求独立实测同配置正M及cp_mass。每个非参考行按实际协议应用normalize_mass，finished_product行恰为1千克。原始件数、实际仪表换算及单位须在双语一致核对。 |  |
| `validate_boundary` | dataset | 排除8466.20真空工件夹持器及卡盘、通用罩壳、起吊吸盘、含泵喷嘴软管的完整护罩套件、锯片、轴及电机、塑料或钢护罩、厂内铸造、湿式加工、涂覆、整机装配、安装、安全认证声明及切割服务。裸本体不等于经过认证的已安装防护系统。 将实际毛坯质量与验收护罩本体、干铝屑、收集含磨料粉尘及实际废品库存核对。按图纸确认安装闭合接口和保留本体配置，不采用目录锯片直径、铸造配方、壁厚或安全性能默认值。 | `unsd-cpc3-white-2026`; `gmm-stone-guard` |
| `validate_atomic` | inventory | 每行一个物理或化学交换，缺失实际材料包装公用废物或物种逐一补列，不把集合占位、未验证UUID、假定排放或隐藏上游负担称作已验证或完整。 | `foreground-records` |

## 10. 发布数据集描述

| 字段 | 值 |
| --- | --- |
| dataset_role | foreground manufacturing dataset |
| downstream_use | 定量完成及独立研究科学审查后作为声明兼容产品投入 |
| allowed_use | 验收合格的固定式石材锯机专用裸机加工铸铝锯片护罩本体 |
| excluded_use | 排除8466.20真空工件夹持器及卡盘、通用罩壳、起吊吸盘、含泵喷嘴软管的完整护罩套件、锯片、轴及电机、塑料或钢护罩、厂内铸造、湿式加工、涂覆、整机装配、安装、安全认证声明及切割服务。裸本体不等于经过认证的已安装防护系统。 |
| required_metadata | 件号型号及放行图纸物料表版本；实际材质组成状态及供方门点；完整验收配置序列号批次；强制分类及所有权证据；实际场址时期和验收数量；同配置校准净质量M及原始读数皮重不确定性；实际耗用品和独立计量废物排放；仪表库存记录；实际因果分配及排除项; 固定式石材锯机主机及HS8464用途；专用护罩本体图纸及HS8466.91判定；实际铸造合金证书和毛坯成品供货状态；干式机加工计划；安装闭合接口及裸本体完成状态，不含泵喷嘴或安全认证等同 |
| required_quality_disclosure | 限定候选方法；实际M件数库存不确定性分配；分类产品所有权证据；未解身份及范围证据；实际上游运输接收者链接和科学审核状态。分类接受不代表产品安全或足迹完成。 |
| update_trigger | 实体产出、完成状态、材质路线、分类所有权、配置供方或接收者改变时，须重新进行适用性及数据审查。 |

## 11. 数据来源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-white-2026 | official_guidance | UNSD CPC Version3.0, October2026 white-cover pre-edited publication, code44252; https://unsdsna.azure-api.net/files/pages/cpc/CPC3_Ver3_Draft_Publication_2026-10-23_for_Website.pdf | 仅分类及所关联HS分支，不代表全叶覆盖或方法学批准。 |
| gmm-stone-guard | handbook | GMM Extra400 CN2, undated brochure, physical PDFpages6-7/printed6-7; https://www.gmm.it/Sites/315/WebExplorer/Products/download/Extra400.pdf | 支持石材锯防护罩附件及铸铝结构，并与工件夹持区分；实际合金及毛坯到机加工供货门点和接口须有记录，不采用目录尺寸配方或性能。 |
| foreground-records | dataset | 须后续采集的实际生产者记录，尚未提供工厂实测数据。 | 原始校准计量、库存批次、供方接收方身份及实际放行证据，无定量默认值。 |
