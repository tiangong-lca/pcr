---
pcr_id: pcr.metal-products-machinery-and-equipment.transport-equipment.parts-of-trailers-and-semi-trailers-parts-of-other-vehicles-not-mechanically-propelled
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 半挂车底盘裸钢焊接横梁制造

## 1. 范围与适用性

以已识别非合金钢板经氮气辅助切割、折弯及实心焊丝MAG，将槽形本体与永久焊接端部连接板制造为单独供货的新制被动半挂车底盘横梁。按图纸定义的零件用于支承连接挂车底盘，不含齿轮、丝杠、千斤顶、执行器或独立升降功能。须与可识别专用挂车零件的HS8716.90身份相符。本类别覆盖符合相同实体产出和所声明路线的多个品牌，不限某型号或供方。

排除成对支腿、升降腿、千斤顶传动横轴及零件、完整底盘或挂车、卡车车身零件、通用未加工钢型材、车轴悬架制动件、铝材或管材或轧制梁或涂覆路线、客户安装、维修及载货服务。不能仅因安装于挂车，就将HS8425/8431起重机械物项纳入。

要求专用半挂车底盘零件图纸、HS8716.90判定、被动非升降功能、自营生产及实体裸成品验收。区分底盘横梁与机械驱动支腿的传动横轴或起重机械支架。

所引厂商示例支持产品架构，不代表通用配方、指定品牌型号或实际工厂数量。所选路线及材质须由当前生产者记录确认。本候选方法仍待科学审核，分类决定不代表数据已完成，也不批准安全或性能。来源：`unsd-cpc3-white-2026`; `swva-crossmembers`; `cbp-chassis-parts`; `gmi-fabrication`。

## 2. 产品类别身份

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.metal-products-machinery-and-equipment.transport-equipment.parts-of-trailers-and-semi-trailers-parts-of-other-vehicles-not-mechanically-propelled |
| classification_refs | CPC 3.0:49232；narrower；已接受限定范围分类映射；docs/adr/pcr91-nine-classification-review-20261209.md |
| covered_products | 验收合格的完整裸非合金钢半挂车底盘焊接横梁 |
| excluded_products | 排除成对支腿、升降腿、千斤顶传动横轴及零件、完整底盘或挂车、卡车车身零件、通用未加工钢型材、车轴悬架制动件、铝材或管材或轧制梁或涂覆路线、客户安装、维修及载货服务。不能仅因安装于挂车，就将HS8425/8431起重机械物项纳入。 |
| representative_product | 验收合格的完整裸非合金钢半挂车底盘焊接横梁 |
| production_route | 氮气辅助钢板切割及边缘准备; 折弯成形; 实心焊丝MAG焊接; 完整裸件验收称重及保护 |
| market_state | 在本制造门点独立验收的新制完整声明产品，可拆包装独立。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 制造所声明完整验收产品 |
| How much | 1 kg 验收净产品；逐件清单除以实际M |
| How well | 要求专用半挂车底盘零件图纸、HS8716.90判定、被动非升降功能、自营生产及实体裸成品验收。区分底盘横梁与机械驱动支腿的传动横轴或起重机械支架。 将钢板及保留焊缝金属与完整横梁质量、独立实测切余及切割焊接残渣和废品核对。按同一放行图纸核对两端底盘连接、成形截面及焊接端板；不规定通用跨距、钢强度、载荷或疲劳寿命。 |
| How long or cycle | 所声明门点的一次制造验收周期，不假定寿命或等性能。 |
| reference_flow_link | finished_product |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 验收合格的完整裸非合金钢半挂车底盘焊接横梁 |
| 参考流属性 | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 件号型号及放行图纸物料表版本；实际材质组成状态及供方门点；完整验收配置序列号批次；强制分类及所有权证据；实际场址时期和验收数量；同配置校准净质量M及原始读数皮重不确定性；实际耗用品和独立计量废物排放；仪表库存记录；实际因果分配及排除项; 半挂车底盘身份；专用横梁图纸及HS8716.90判定；被动非升降功能；实际槽形端板配置和两端连接接口；非合金钢板焊丝气体证书；裸完成状态区别主机千斤顶及涂覆 |

精确参考产品UUID尚未验证，保留此实体定义及实测质量基准，不强配宽泛类别、旧产品UUID或不匹配候选。全部必需限定信息须进入后续数据集元数据及原始记录。

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | reference product | Mass | kg | M = 同一配置的一个完整单元的验收净质量,单位 kg; 使用 cp_mass 采集 M。 |
| `electricity_unit` | cutting_electricity; forming_electricity; welding_electricity; release_electricity | Energy | MJ | 采集实际kWh，以1 kWh =3.6 MJ换算后应用normalize_mass；保留原始仪表及供电边界。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 尚未制造底盘横梁的接收未涂覆非合金钢板及独立供入加工耗材 |
| starting_condition_role | upstream_abstraction |
| product_classification_scope | CPC 3.0:49232; narrower |
| recursive_input_rule | 采购零件毛坯模块保留实际未达本成品完成程度的供货门点，不把同种成品作为自身制造投入。内部转移不是第二次外部采购，外购模块所含组成不重复计为原料。 |
| upstream_dataset_requirement | 按组成、完成状态、技术、地域和时期匹配各实际材料模块、供能者、运输及废物接收者。缺失上游链接明确披露，不作零负担。 |
| disclosure | 仅声明前景，投入生产铸造或子系统制造属于上游。在定量完成前将缺失实际操作按原子交换补齐，不自动声称完整摇篮到门或比较性能。 |

### 边界规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `classification_boundary` | dataset | 要求专用半挂车底盘零件图纸、HS8716.90判定、被动非升降功能、自营生产及实体裸成品验收。区分底盘横梁与机械驱动支腿的传动横轴或起重机械支架。 | `unsd-cpc3-white-2026`; `swva-crossmembers`; `cbp-chassis-parts`; `gmi-fabrication` |
| `completion_boundary` | reference product | 将钢板及保留焊缝金属与完整横梁质量、独立实测切余及切割焊接残渣和废品核对。按同一放行图纸核对两端底盘连接、成形截面及焊接端板；不规定通用跨距、钢强度、载荷或疲劳寿命。 | `unsd-cpc3-white-2026`; `swva-crossmembers`; `cbp-chassis-parts`; `gmi-fabrication` |
| `actual_operations` | all_processes | 纳入实际设置、除尘支持、可归属废品返工、检验保护，不把未来客户操作或永久设备质量计入验收产品。外包加工服务须有明确单位范围且不重复。 | `foreground-records` |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `cutting` | 氮气辅助钢板切割及边缘准备 | required | 实际已识别钢板及排版工单；仅纳入实际实施的干式边缘准备。 | foreground | 一件验收完整成品，使用M归一化 |
| `forming` | 折弯成形 | required | 实际声明的壳体或槽形截面及端部接口板；保留设置和废品。 | foreground | 一件验收完整成品，使用M归一化 |
| `welding` | 实心焊丝MAG焊接 | required | 实际锰硅钢实心焊丝及所供82体积%氩/18体积%二氧化碳预混气、工艺及焊缝处置记录；不规定通用耗气因子。 | foreground | 一件验收完整成品，使用M归一化 |
| `release` | 完整裸件验收称重及保护 | required | 同一图纸配置在下游涂覆安装前验收；仅在使用时计可拆保护膜。 | foreground | 一件验收完整成品，使用M归一化 |

### 过程：氮气辅助钢板切割及边缘准备 (`cutting`)

实际已识别钢板及排版工单；仅纳入实际实施的干式边缘准备。

#### 输入

##### 产品流

###### 未涂覆热轧非合金结构钢板 (`steel_sheet`)

实际净计量交换，记录批次状态及转移门点。

- 选定流：未涂覆热轧非合金结构钢板
- 流属性/单位：Mass / kg
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_cutting。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cutting`
- 来源：`foreground-records`

###### 供干式激光辅助切割的气态氮 (`cutting_nitrogen`)

实测耗用气体质量，或用有记录的实际状态体积换算；区分液氮和氮氧化物排放。

- 选定流： 氮气 `4f19ca0f-7b3b-11dd-ad8b-0800200c9a66`
- 流属性/单位：Mass / kg
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_cutting。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cutting`
- 来源：`foreground-records`

###### 交流电 (`cutting_electricity`)

计量含所声明除尘支持的可归属实际kWh，再乘3.6 MJ/kWh；厂内发电与外购供电不得重复，不用目录功率乘假定时数。

- 选定流：交流电
- 流属性/单位：Energy / MJ
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_cutting。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cutting`
- 来源：`foreground-records`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 交外部接收者的分选非合金钢切余料 (`steel_offcuts`)

实际净计量交换，记录批次状态及转移门点。

- 选定流： 钢废料，边角料 `57ac39af-dc0e-4c66-b357-56a68b7d892b`
- 流属性/单位：Mass / kg
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_cutting。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cutting`
- 来源：`foreground-records`

###### 收集的钢材激光切割熔渣氧化残渣 (`cutting_residue`)

实际净计量交换，记录批次状态及转移门点。

- 选定流：收集的钢材激光切割熔渣氧化残渣
- 流属性/单位：Mass / kg
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_cutting。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cutting`
- 来源：`foreground-records`

##### 基本流

###### 释放至实际接收空气子区室的氮 (`cutting_nitrogen_air`)

实际氮排放保留平衡及接收区室；不得由未计量采购推断排放质量。

- 选定流：释放至实际接收空气子区室的氮
- 流属性/单位：Mass / kg
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_cutting。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cutting`
- 来源：`foreground-records`

### 过程：折弯成形 (`forming`)

实际声明的壳体或槽形截面及端部接口板；保留设置和废品。

#### 输入

##### 产品流

###### 成形压力机中保留或补充的矿物液压油 (`hydraulic_oil`)

仅归属实际净维护补充量，不向每个工单计入整箱循环油。

- 选定流：成形压力机中保留或补充的矿物液压油
- 流属性/单位：Mass / kg
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_forming。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_forming`
- 来源：`foreground-records`

###### 交流电 (`forming_electricity`)

计量含所声明除尘支持的可归属实际kWh，再乘3.6 MJ/kWh；厂内发电与外购供电不得重复，不用目录功率乘假定时数。

- 选定流：交流电
- 流属性/单位：Energy / MJ
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_forming。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_forming`
- 来源：`foreground-records`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 收集交外部处理的废矿物液压油 (`spent_oil`)

仅实际移出时计量，与保留油库存及泄漏吸附物独立称量。

- 选定流：收集交外部处理的废矿物液压油
- 流属性/单位：Mass / kg
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_forming。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_forming`
- 来源：`foreground-records`

##### 基本流

### 过程：实心焊丝MAG焊接 (`welding`)

实际锰硅钢实心焊丝及所供82体积%氩/18体积%二氧化碳预混气、工艺及焊缝处置记录；不规定通用耗气因子。

#### 输入

##### 产品流

###### MAG锰硅钢实心焊丝 (`weld_wire`)

实际净计量交换，记录批次状态及转移门点。

- 选定流：MAG锰硅钢实心焊丝
- 流属性/单位：Mass / kg
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_welding。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_welding`
- 来源：`foreground-records`

###### 所供82体积%氩18体积%二氧化碳MAG保护预混气 (`shielding_mix`)

一个供入配方，不虚构其组分的独立采购；保留实际组成、净耗用及碳来源。

- 选定流：所供82体积%氩18体积%二氧化碳MAG保护预混气
- 流属性/单位：Mass / kg
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_welding。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_welding`
- 来源：`foreground-records`

###### 交流电 (`welding_electricity`)

计量含所声明除尘支持的可归属实际kWh，再乘3.6 MJ/kWh；厂内发电与外购供电不得重复，不用目录功率乘假定时数。

- 选定流：交流电
- 流属性/单位：Energy / MJ
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_welding。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_welding`
- 来源：`foreground-records`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 收集交外部处理的钢材MAG焊接烟尘残渣 (`collected_fume`)

实际净计量交换，记录批次状态及转移门点。

- 选定流：收集交外部处理的钢材MAG焊接烟尘残渣
- 流属性/单位：Mass / kg
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_welding。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_welding`
- 来源：`foreground-records`

##### 基本流

###### 释放至实际接收空气子区室的元素锰 (`manganese_air`)

仅依据物种及接收子区室证据计实际最终环境排放，区别于产生或收集烟尘及职业暴露；不虚构排放因子。

- 选定流：释放至实际接收空气子区室的元素锰
- 流属性/单位：Mass / kg
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_welding。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_welding`
- 来源：`foreground-records`

###### 释放至实际接收空气子区室的氩 (`argon_air`)

依据实际供入混合气组成、保留气体及最终排放平衡；体积分数不是质量分数。

- 选定流：释放至实际接收空气子区室的氩
- 流属性/单位：Mass / kg
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_welding。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_welding`
- 来源：`foreground-records`

###### 释放至实际接收空气子区室的生物源二氧化碳 (`biogenic_co2_air`)

仅有记录的生物源碳及实际排放，与化石源行分开，不重复供方碳源份额。

- 选定流：释放至实际接收空气子区室的生物源二氧化碳
- 流属性/单位：Mass / kg
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_welding。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_welding`
- 来源：`foreground-records`

###### 释放至实际接收空气子区室的化石二氧化碳 (`fossil_co2_air`)

以化石碳来源和实际混合气焊丝碳释放平衡为条件；供入混合气质量不是CO2质量；其他碳来源须另列实际流。

- 选定流：释放至实际接收空气子区室的化石二氧化碳
- 流属性/单位：Mass / kg
- 数量规则：对 q_item 应用 normalize_mass；reference_mass；cp_welding。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流；采集基准为每个验收成品单元
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_welding`
- 来源：`foreground-records`

### 过程：完整裸件验收称重及保护 (`release`)

同一图纸配置在下游涂覆安装前验收；仅在使用时计可拆保护膜。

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

仅计实际可拆膜，独立称量并从产品M排除；其他包装须独立原子行。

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

###### 验收合格的完整裸非合金钢半挂车底盘焊接横梁 (`finished_product`)

将钢板及保留焊缝金属与完整横梁质量、独立实测切余及切割焊接残渣和废品核对。按同一放行图纸核对两端底盘连接、成形截面及焊接端板；不规定通用跨距、钢强度、载荷或疲劳寿命。

- 选定流：验收合格的完整裸非合金钢半挂车底盘焊接横梁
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
| `cp_cutting` | cutting | 逐项交换 | production_record | row_id；工单配置批次；验收件数；原始数量单位；领用退回期初期末库存；仪表分配；实际废物接收者物种；废品返工；分类证据 | 用校准称量或原始电表逐行采集实际交换，以退回及实际库存变动核对净领用；区别保留产品组成、废物转移和最终排放。汇总前将电量kWh换算MJ，区别缺记录、真实零和有证据的不适用。 | 质量为kg；电量为MJ | 逐工单批次及实际观察 | 完整声明时期及库存日期 | 氮气辅助钢板切割及边缘准备 | 可归属交换数量 / 验收成品单元数量 | 原始数量库存、实际同配置件数、供方接收者记录及校准 |
| `cp_forming` | forming | 逐项交换 | production_record | row_id；工单配置批次；验收件数；原始数量单位；领用退回期初期末库存；仪表分配；实际废物接收者物种；废品返工；分类证据 | 用校准称量或原始电表逐行采集实际交换，以退回及实际库存变动核对净领用；区别保留产品组成、废物转移和最终排放。汇总前将电量kWh换算MJ，区别缺记录、真实零和有证据的不适用。 | 质量为kg；电量为MJ | 逐工单批次及实际观察 | 完整声明时期及库存日期 | 折弯成形 | 可归属交换数量 / 验收成品单元数量 | 原始数量库存、实际同配置件数、供方接收者记录及校准 |
| `cp_welding` | welding | 逐项交换 | production_record | row_id；工单配置批次；验收件数；原始数量单位；领用退回期初期末库存；仪表分配；实际废物接收者物种；废品返工；分类证据 | 用校准称量或原始电表逐行采集实际交换，以退回及实际库存变动核对净领用；区别保留产品组成、废物转移和最终排放。汇总前将电量kWh换算MJ，区别缺记录、真实零和有证据的不适用。 | 质量为kg；电量为MJ | 逐工单批次及实际观察 | 完整声明时期及库存日期 | 实心焊丝MAG焊接 | 可归属交换数量 / 验收成品单元数量 | 原始数量库存、实际同配置件数、供方接收者记录及校准 |
| `cp_release` | release | 逐项交换 | production_record | row_id；工单配置批次；验收件数；原始数量单位；领用退回期初期末库存；仪表分配；实际废物接收者物种；废品返工；分类证据 | 用校准称量或原始电表逐行采集实际交换，以退回及实际库存变动核对净领用；区别保留产品组成、废物转移和最终排放。汇总前将电量kWh换算MJ，区别缺记录、真实零和有证据的不适用。 | 质量为kg；电量为MJ | 逐工单批次及实际观察 | 完整声明时期及库存日期 | 完整裸件验收称重及保护 | 可归属交换数量 / 验收成品单元数量 | 原始数量库存、实际同配置件数、供方接收者记录及校准 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_mass` | 所有清单行 | q_ref = q_item / M; q_item = 每个验收成品单元的交换数量; q_ref = 每 1 kg 参考流的交换数量。 | q_item; M; cp_mass | q_ref |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `product_completion` | reference product | 将钢板及保留焊缝金属与完整横梁质量、独立实测切余及切割焊接残渣和废品核对。按同一放行图纸核对两端底盘连接、成形截面及焊接端板；不规定通用跨距、钢强度、载荷或疲劳寿命。 | 同配置物料表图纸、独立完整产品原始称量及实际验收 |
| `classification_evidence` | dataset | 要求专用半挂车底盘零件图纸、HS8716.90判定、被动非升降功能、自营生产及实体裸成品验收。区分底盘横梁与机械驱动支腿的传动横轴或起重机械支架。 | 非操作性的供方产品分类、所有权及生产账户记录 |
| `quantity_evidence` | all inventory rows | 尚无实际生产者数量、M或可辩护经验范围，须采集原件、不确定性及实际条件观察，不为消除警告虚构重量配方因子。精确参考产品UUID及未明确选定UUID的清单身份继续标为未验证；已有UUID的选定流仍须遵守所声明的实体和供货状态范围。 | 定量完成发布前的实际采集及独立身份核对 |

## 9. 验证规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_classification` | dataset | 要求专用半挂车底盘零件图纸、HS8716.90判定、被动非升降功能、自营生产及实体裸成品验收。区分底盘横梁与机械驱动支腿的传动横轴或起重机械支架。 | `unsd-cpc3-white-2026`; `swva-crossmembers`; `cbp-chassis-parts`; `gmi-fabrication` |
| `validate_mass` | all inventory rows | 要求独立实测同配置正M及cp_mass。每个非参考行按实际协议应用normalize_mass，finished_product行恰为1千克。原始件数、实际仪表换算及单位须在双语一致核对。 |  |
| `validate_boundary` | dataset | 排除成对支腿、升降腿、千斤顶传动横轴及零件、完整底盘或挂车、卡车车身零件、通用未加工钢型材、车轴悬架制动件、铝材或管材或轧制梁或涂覆路线、客户安装、维修及载货服务。不能仅因安装于挂车，就将HS8425/8431起重机械物项纳入。 将钢板及保留焊缝金属与完整横梁质量、独立实测切余及切割焊接残渣和废品核对。按同一放行图纸核对两端底盘连接、成形截面及焊接端板；不规定通用跨距、钢强度、载荷或疲劳寿命。 | `unsd-cpc3-white-2026`; `swva-crossmembers`; `cbp-chassis-parts`; `gmi-fabrication` |
| `validate_atomic` | inventory | 每行一个物理或化学交换，缺失实际材料包装公用废物或物种逐一补列，不把集合占位、未验证UUID、假定排放或隐藏上游负担称作已验证或完整。 | `foreground-records` |

## 10. 发布数据集描述

| 字段 | 值 |
| --- | --- |
| dataset_role | foreground manufacturing dataset |
| downstream_use | 定量完成及独立研究科学审查后作为声明兼容产品投入 |
| allowed_use | 验收合格的完整裸非合金钢半挂车底盘焊接横梁 |
| excluded_use | 排除成对支腿、升降腿、千斤顶传动横轴及零件、完整底盘或挂车、卡车车身零件、通用未加工钢型材、车轴悬架制动件、铝材或管材或轧制梁或涂覆路线、客户安装、维修及载货服务。不能仅因安装于挂车，就将HS8425/8431起重机械物项纳入。 |
| required_metadata | 件号型号及放行图纸物料表版本；实际材质组成状态及供方门点；完整验收配置序列号批次；强制分类及所有权证据；实际场址时期和验收数量；同配置校准净质量M及原始读数皮重不确定性；实际耗用品和独立计量废物排放；仪表库存记录；实际因果分配及排除项; 半挂车底盘身份；专用横梁图纸及HS8716.90判定；被动非升降功能；实际槽形端板配置和两端连接接口；非合金钢板焊丝气体证书；裸完成状态区别主机千斤顶及涂覆 |
| required_quality_disclosure | 限定候选方法；实际M件数库存不确定性分配；分类产品所有权证据；未解身份及范围证据；实际上游运输接收者链接和科学审核状态。分类接受不代表产品安全或足迹完成。 |
| update_trigger | 实体产出、完成状态、材质路线、分类所有权、配置供方或接收者改变时，须重新进行适用性及数据审查。 |

## 11. 数据来源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-white-2026 | official_guidance | UNSD CPC Version3.0, October2026 white-cover pre-edited publication, code49232; https://unsdsna.azure-api.net/files/pages/cpc/CPC3_Ver3_Draft_Publication_2026-10-23_for_Website.pdf | 仅分类及所关联HS分支，不代表全叶覆盖或方法学批准。 |
| swva-crossmembers | handbook | SWVA Truck Trailer Market, undated publisher page, crossmember and customization paragraphs; https://www.swvainc.com/Home/TruckTrailer | 支持专用挂车横梁产品类别及图纸端夹孔型；轧制工字梁示例不证明本方法另行声明的折弯板路线牌号截面或涂层。 |
| cbp-chassis-parts | official_guidance | U.S. CBP N119544,27August2010, chassis/component-parts discussion; https://rulings.cbp.gov/api/ruling/N119544 | 历史HS8716.90底盘组件及横梁分类佐证，不是本产品当前裁定或税率；N117597起重机械反证仍予排除。 |
| gmi-fabrication | handbook | Groupe Maillard Industrie, cutting/forming/welding capability sections, undated; https://www.groupgmi.com/en/expertise/metallurgy/machine-welding/ | 仅通用切割成形成焊能力；实际工单须确认所选材质路线和裸完成状态，不声称厂商示例全部采用本组合。 |
| foreground-records | dataset | 须后续采集的实际生产者记录，尚未提供工厂实测数据。 | 原始校准计量、库存批次、供方接收方身份及实际放行证据，无定量默认值。 |
