---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-live-animals-including-pet-animals
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 成年叙利亚仓鼠单笼暂养专门店零售服务

## 1. 范围与适用性

本候选规定完全断奶、成年、未妊娠叙利亚仓鼠的实体专门店增量零售及福利相关暂养；每池同一性别/配置并单笼饲养。scope_gate、retail_boundary和route_equipment固定适用性。属于活体动物零售的较窄子集，不覆盖全部动物或鱼。全部数量须在实际场址测量，不声称任何具体店已满足条件。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-live-animals-including-pet-animals |
| classification_refs | CPC 3.0 62214; narrower |
| covered_products | 成年叙利亚仓鼠单笼暂养专门店零售服务 |
| excluded_products | 繁殖；鱼；食用动物；其他物种；批发；混合店；远程履约；未扩展的店内给药 |
| representative_product | Mesocricetus auratus，完全断奶成年未妊娠，同一性别及实测到店体型/年龄配置 |
| production_route | 实物接收、单笼饲养、健康检查、有协助柜台交接；追踪实际其他保管/去向 |
| market_state | 健康宠物活体，使用适当承运盒；生物量和包装独立 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 成年叙利亚仓鼠单笼暂养专门店零售服务 |
| 数量要求 | 一只逐个体识别活体最终有效零售验收 |
| 性能要求 | scope_gate与retail_boundary健康验收、物种/阶段/配置及胜任福利检查 |
| 使用寿命或周期 | 事先固定完整池，全部居留/空置/失败期间及迟到退回修正至实际去向 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 成年叙利亚仓鼠单笼暂养专门店零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 物种及谱系; 性别及成年断奶状态; 到店年龄及实测体型范围; 健康及验收门槛; 门店及专门店渠道证据; 单笼配置; 池期间及截止; Q及未扣退回的实物总事件; S F T O原责任; 饲料水垫料路线; 外界化学组分及废物去向; 提供方阶段及资产历史 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | retail_service | 物品数量 | Item(s) | 每最终验收不同原个体一项服务；Q/Q。只数独立于实测动物kg、居留h及饲料kg；quantity_ledger固定核对。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 供应发出源W及独立I；门店实际活体接收且具完整身份/健康/质量 |
| starting_condition_role | foreground_boundary |
| product_classification_scope | CPC62214活体动物较窄子集，排除041鱼 |
| recursive_input_rule | 同类别零售不递归选作动物生产；源W/I具有准确生产边界且不重叠零售阶段 |
| upstream_dataset_requirement | F须有实际源W/I；S为可选独立GOODS；其他实际投入须匹配完整背景 |
| disclosure | RETAIL边界、身份/现场/提供方/基质证据缺口、不确定度、未结责任及科学审查 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_gate | all inventory rows | 仅纳入有证据的实体宠物专门店：经营狭窄相关品类，顾客现场选购，店员当面交接并提供饲养信息。UN622称店员往往提供协助；本规则选择有协助路线属于PCR设计。一个池限定一家店、事先固定期间、性别、供应谱系及同配置成年、完全断奶、未妊娠的叙利亚仓鼠（Mesocricetus auratus），记录到店实际年龄及体重范围并单笼饲养。不含繁殖、鱼、食用动物、批发、混合店销售、纯网络履约或送货上门。必须有真实场址、分店库存、物种与路线证据；网页商品列表不足。 | un-cpc622; un-cpc62214; defra-pets |
| retail_boundary | all inventory rows | RETAIL的运输责任起点为供应商发出，饲养实物起点为门店接收；终点为健康活体顾客最终有效验收或有证据的其他保管及去向，并追踪归属后续影响至实际处理和资产寿命终点。健康验收要求个体身份、实际物种/性别/阶段/质量、胜任人员健康检查、适当安全承运容器、饲养建议和签字交接。患病、受伤、死亡、逃逸、拒收或撤销验收者无服务量；福利责任及资源消耗仍继续。单纯退款不等于撤销验收。供应商发出时整只动物生产W和独立入场运输I依responsibility_owner归属；RETAIL仅包含失败F原个体。成功S生产和S入场运输仅进入另名GOODS系统，不作为RETAIL完成前提。O为当前未结、T为证据支持的外部继续责任，保留公开余额，不遗漏、不置零。 | defra-pets |
| route_equipment | support | 本路线使用逐件识别的非多孔笼具套件、实际一种完整干燥颗粒仓鼠饲料配方、无尘木刨花垫料、碎纸筑巢料、饮用水瓶、过氧化氢水溶液消毒剂、一次性纸板顾客承运盒及可重复清洁工具。无活植物或藻类，不给光合信用。记录实际准确材料/型号/物料清单，以及饲料配方适用性、批次成分与状态。不提供饲料因子、生理率、固定水损失或名义体重。额外食物、补充剂、药品、防护用品、清洁配方、包装、虫害防治或处理必须增设具体原子卡及同步方法后方可完成。店外兽医诊疗由vet_episode纳入；店内给药/安乐死不属本准入路线，须扩展，但不得延误护理。 | defra-pets |
| plant_gate | support | 纳入实测电照明、风机、零售IT、电阻热水和电阻空间采暖，分别记录运行电力与资产。必须有全期间房间舒适度/健康观测及全部服务区域设备调查：自有、共享、房东、租赁、临时和备用，以及营业/闭店/空闲/维护时段。燃烧、外购热、制冷剂采暖/制冷、购入压缩氧和瓶装气体须在这些范围内证明不存在；未知阻断准入。不存在声明不得排除已纳入电设备或员工热水卫生。冷藏饲料、冷冻尸体或主动制冷须增设真实设备扩展；常温尸体暂存仅在胜任人员确认合法、卫生、安全时间及去向证据下准入。 | defra-pets |
| provider_contract | all inventory rows | 每项提供方须有准确原始source_ID、对象状态、时空、边界、单位、原始分母和所含阶段向量。将相容提供方行恢复为原量，仅消除有据重叠，归属一次，再除Q一次；提供方每D的z先恢复z*D。收费服务小时不等于动物只数或千克。覆盖未知、原单位/分母缺失或部分处理均阻断完成。动物实物辅助流仅用于保管记账；上游生产仅经failed_original及另立GOODS系统表征。已证实完整包内的处理、电力、运输、维护、载体生产不再重复。 |  |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| animals | 个体保管及零售验收 | required | 全部实际路线事件；条件行须有存在/不存在证据 | 个体保管及零售验收 | 每参考流 |
| husbandry | 单笼饲养及实际化学组分传递 | required | 全部实际路线事件；条件行须有存在/不存在证据 | 单笼饲养及实际化学组分传递 | 每参考流 |
| support | 实际零售基础设施及运输支持 | required | 全部实际路线事件；条件行须有存在/不存在证据 | 实际零售基础设施及运输支持 | 每参考流 |
| residual | 整股残余载体至实际完整处理 | required | 全部实际路线事件；条件行须有存在/不存在证据 | 整股残余载体至实际完整处理 | 每参考流 |

### 过程：个体保管及零售验收 (`animals`)

#### 输入

##### 产品流

###### 供应商发出完整成年叙利亚仓鼠，门店负责失败 (`failed_original`)

当前归属F的完整原个体，按responsibility_owner展开准确W和独立I，不以当前生物量替代。

- 选定流：供应商发出完整成年叙利亚仓鼠，门店负责失败
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_F/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_animals`
- 来源：`defra-pets`

#### 输出

##### 产品流

###### 门店保管过程间内部移转的成年叙利亚仓鼠活体 (`internal_live`)

真实唯一内部交接，包括隔离移转，按移转配对抵销，仅保管辅助流。

- 选定流：门店保管过程间内部移转的成年叙利亚仓鼠活体
- 流属性/单位：物品数量 / Item(s)
- 数量规则：H/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_animals`
- 来源：`defra-pets`

###### 交接顾客的成年叙利亚仓鼠活体 (`customer_live`)

全部实际顾客总交接事件，包括验收失败及后续退回，独立于最终Q，不新增生产。

- 选定流：交接顾客的成年叙利亚仓鼠活体
- 流属性/单位：物品数量 / Item(s)
- 数量规则：X_customer/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_animals`
- 来源：`defra-pets`

###### 移交具名非顾客保管方的成年叙利亚仓鼠活体 (`external_live`)

供应商/兽医/保管方实际外出交接，保留接收方、健康、源及继续责任，不自动作废物。

- 选定流：移交具名非顾客保管方的成年叙利亚仓鼠活体
- 流属性/单位：物品数量 / Item(s)
- 数量规则：X_external/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_animals`
- 来源：`defra-pets`

###### 成年叙利亚仓鼠单笼暂养专门店零售服务 (`retail_service`)

最终健康活体验收有效零售服务；服务数量不计量动物质量或饲养时间。

- 选定流：成年叙利亚仓鼠单笼暂养专门店零售服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_animals`
- 来源：`defra-pets`

### 过程：单笼饲养及实际化学组分传递 (`husbandry`)

#### 输入

##### 产品流

###### 完整干燥颗粒仓鼠饲料 (`feed`)

实际单批配方湿产品质量，首次归于喂养或使用前损失，成分和适用性有据。

- 选定流：完整干燥颗粒仓鼠饲料
- 流属性/单位：质量 / kg
- 数量规则：G_feed/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`
- 来源：`defra-pets`

###### 无尘木刨花垫料 (`litter`)

实际供应木材种类/状态作垫料，水分独立测量。

- 选定流：无尘木刨花垫料
- 流属性/单位：质量 / kg
- 数量规则：G_litter/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`
- 来源：`defra-pets`

###### 碎纸筑巢材料 (`nesting`)

实际清洁纸源供筑巢，区别于纸板承运盒。

- 选定流：碎纸筑巢材料
- 流属性/单位：质量 / kg
- 数量规则：G_nesting/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`
- 来源：`defra-pets`

###### 过氧化氢水溶液消毒配方 (`peroxide`)

实测浓度的实际完整配方产品质量，具兽医/厂家适用与使用证据，不是纯活性物质量。

- 选定流：过氧化氢水溶液消毒配方
- 流属性/单位：质量 / kg
- 数量规则：G_peroxide/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`
- 来源：`defra-pets`

###### 供动物饮用的饮用水 (`drinking_water`)

实际外部供入补水体积，水瓶剩余、洒漏及留存状态另记。

- 选定流：供动物饮用的饮用水
- 流属性/单位：体积 / m3
- 数量规则：V_drink/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_water`
- 来源：`defra-pets`

###### 供笼具和洗手清洁的饮用水 (`cleaning_water`)

按source_share归属的实际笼/工具/房间/洗手供水，不含饮用补水。

- 选定流：供笼具和洗手清洁的饮用水
- 流属性/单位：体积 / m3
- 数量规则：V_clean/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_water`
- 来源：`defra-pets`

###### 已识别叙利亚仓鼠店外兽医诊疗事件 (`vet_episode`)

一项真实合同限定诊疗事件，含准确操作、药物、耗材、能源及临床废物处理向量，不含动物运输及门店护理。

- 选定流：已识别叙利亚仓鼠店外兽医诊疗事件
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_vet/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_vet`
- 来源：`defra-pets`

###### 单笼暂养接收的成年叙利亚仓鼠活体 (`internal_live_in`)

与internal_live相同唯一transfer_ID/original_ID事件，H/Q未表征实物中间流，不固定1或新增原个体。

- 选定流：单笼暂养接收的成年叙利亚仓鼠活体
- 流属性/单位：物品数量 / Item(s)
- 数量规则：H/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_holding`
- 来源：`defra-pets`

##### 基本流

###### 从室外空气摄入的氧 (`oxygen_in`)

空气资源介质中实测室外空气氧摄入，区别于外购氧。 O_ENV=IN_O2仅汇总不确定度可辨识向内E_O2_k的绝对量，不先跨路径/时段抵销。 符号/时间分辨未解按gas_flux阻断完成。

- 选定流：氧气 `e2fb04b0-6555-11dd-ad8b-0800200c9a66`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：O_ENV/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_gas`
- 来源：`sable-flow`

###### 从室外空气摄入的二氧化碳 (`co2_in`)

实测真实环境CO2摄入，不假设光合或自动信用。 CO2_IN=IN_CO2仅汇总不确定度可辨识向内E_CO2_k的绝对量，不以期间净量决定本输入。 符号/时间分辨未解按gas_flux阻断完成。

- 选定流：从室外空气摄入的二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：CO2_IN/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_gas`
- 来源：`sable-flow`

###### 从室外空气摄入的水蒸气 (`vapor_in`)

实测环境水蒸气摄入，与饮用液态供水分开。 H2O_IN=IN_H2O仅汇总不确定度可辨识向内E_H2O_k的绝对量，区别于实际向外水蒸气和饮用供水。 符号/时间分辨未解按gas_flux阻断完成。

- 选定流：从室外空气摄入的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：H2O_IN/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_gas`
- 来源：`sable-flow`

#### 输出

##### 基本流

###### 向室外空气释放的氧 (`oxygen_out`)

实测真实外界氧释放，包含实际过氧化氢分解贡献，不把仅内部生成算外排。 O_OUT=OUT_O2仅汇总不确定度可辨识向外E_O2_k，独立于oxygen_in。 符号/时间分辨未解按gas_flux阻断完成。

- 选定流：氧 `08a91e70-3ddc-11dd-9745-0050c2490048`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：O_OUT/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_gas`
- 来源：`sable-flow`

###### 向室外空气释放的生物源二氧化碳 (`co2_out`)

源区分的真实生物源外排CO2，不是含人员或供气的室内总CO2。 CO2_OUT=OUT_CO2仅汇总不确定度可辨识向外E_CO2_k，独立于co2_in。 符号/时间分辨未解按gas_flux阻断完成。

- 选定流：二氧化碳（生物源） `08a91e70-3ddc-11dd-9c15-0050c2490048`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：CO2_OUT/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_gas`
- 来源：`sable-flow`

###### 向室外空气释放的水蒸气 (`vapor_out`)

独立液/捕集库存下的真实外排水蒸气；库存只作QA，不再扣通量。 H2O_OUT=OUT_H2O仅汇总不确定度可辨识向外E_H2O_k，独立于vapor_in。 符号/时间分辨未解按gas_flux阻断完成。

- 选定流：水蒸气 `fe0acd60-3ddc-11dd-ac04-0050c2490048`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：H2O_OUT/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_gas`
- 来源：`sable-flow`

###### 向室外空气释放的氨 (`ammonia_out`)

排泄物/垫料源区分真实外排氨，不用整股废物氮含量替代。 NH3_OUT=OUT_NH3仅汇总已辨识向外格；任何实际向内NH3格均须匹配输入扩展，即使期间净量向外。 符号/时间分辨未解按gas_flux阻断完成。

- 选定流：氨 `08a91e70-3ddc-11dd-a2a9-0050c2490048`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：NH3_OUT/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_gas`
- 来源：`sable-flow`

###### 向室外空气释放的生物源甲烷 (`methane_out`)

源区分真实生物源外排甲烷，保留测量不确定。 CH4_OUT=OUT_CH4仅汇总已辨识向外格；任何实际向内CH4格均须匹配输入扩展，即使期间净量向外。 符号/时间分辨未解按gas_flux阻断完成。

- 选定流：向室外空气释放的生物源甲烷
- 流属性/单位：质量 / kg
- 数量规则：CH4_OUT/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_gas`
- 来源：`sable-flow`

###### 向室外空气释放的氧化亚氮 (`nitrous_out`)

源区分真实外排氧化亚氮，不用文献生理默认值。 N2O_OUT=OUT_N2O仅汇总已辨识向外格；任何实际向内N2O格均须匹配输入扩展，即使期间净量向外。 符号/时间分辨未解按gas_flux阻断完成。

- 选定流：向室外空气释放的氧化亚氮
- 流属性/单位：质量 / kg
- 数量规则：N2O_OUT/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_gas`
- 来源：`sable-flow`

### 过程：实际零售基础设施及运输支持 (`support`)

#### 输入

##### 产品流

###### 门店供电交流电 (`electricity`)

实测运行电量；仅按utility_quantities扣本母表原已包含且准确证实为提供方内含的同一阶段电量。独立/互斥提供方电量不得扣除。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：E_MJ/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_support`
- 来源：

###### 完整一次性仓鼠活体纸板承运盒 (`paper_carrier`)

实际完整通风承运盒及准确BOM，首次使用或使用前损失独立计数；动物不是包装。

- 选定流：完整一次性仓鼠活体纸板承运盒
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_box/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_support`
- 来源：

###### 后续载货道路运输服务 (`loaded_freight`)

实际载货托运活动，与I_i及完整提供方运输分开。 transport_quantities固定直接实物活动与车次源服务归属模式及剩余原件/责任层。

- 选定流：后续载货道路运输服务
- 流属性/单位：运输活动 / tkm
- 数量规则：T_loaded/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：

###### 后续空驶道路车辆移动服务 (`empty_freight`)

实际因果空驶，以自身冻结预留容量分配。 transport_quantities固定直接实物活动与车次源服务归属模式及剩余原件/责任层。

- 选定流：后续空驶道路车辆移动服务
- 流属性/单位：运输活动 / vehiclekm
- 数量规则：T_empty/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：

###### 后续有动力静止道路车辆服务 (`idle_freight`)

实际有动力静止空闲时间，包括失败交接，不用零距离tkm。 transport_quantities固定直接实物活动与车次源服务归属模式及剩余原件/责任层。

- 选定流：后续有动力静止道路车辆服务
- 流属性/单位：运输活动 / vehicleh
- 数量规则：T_idle/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：

###### 完整已识别仓鼠笼具套件资本服务 (`cage_lease`)

完整具体笼具套件寿命向量按实测预留套件时间归属。

- 选定流：完整已识别仓鼠笼具套件资本服务
- 流属性/单位：服务暴露 / h
- 数量规则：H_cage/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整已识别门店建筑外壳资本服务 (`building_lease`)

限定完整建筑外壳向量按实测服务面积时间归属，明确排除设备。

- 选定流：完整已识别门店建筑外壳资本服务
- 流属性/单位：服务暴露 / m2*h
- 数量规则：AH_building/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整已识别无纸零售终端资本服务 (`pos_lease`)

准确完整终端生命周期，不含网络运行，按预留设备时间。

- 选定流：完整已识别无纸零售终端资本服务
- 流属性/单位：服务暴露 / h
- 数量规则：H_pos/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整已识别电灯具资本服务 (`light_lease`)

完整灯具资本含真实灯/驱动器BOM，不含运行。

- 选定流：完整已识别电灯具资本服务
- 流属性/单位：服务暴露 / h
- 数量规则：H_light/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整已识别通风机资本服务 (`fan_lease`)

完整风机资本，不含运行；通风空气不是排放因子。

- 选定流：完整已识别通风机资本服务
- 流属性/单位：服务暴露 / h
- 数量规则：H_fan/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整已识别电阻热水器资本服务 (`water_heater_lease`)

一种实际完整热水器型号及源，独立测预留时间。

- 选定流：完整已识别电阻热水器资本服务
- 流属性/单位：服务暴露 / h
- 数量规则：H_water_heater/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整已识别电阻空间加热器资本服务 (`space_heater_lease`)

一种实际完整空间加热器型号及源，独立测预留时间。

- 选定流：完整已识别电阻空间加热器资本服务
- 流属性/单位：服务暴露 / h
- 数量规则：H_space_heater/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整已识别可重复笼具清洁工具套件资本服务 (`tool_lease`)

一种实际完整可重复清洁工具套件合同/BOM含所有真实刷、刮具、水桶及房间清洁工具；记录预留套件时间，排除耗材。

- 选定流：完整已识别可重复笼具清洁工具套件资本服务
- 流属性/单位：服务暴露 / h
- 数量规则：H_tool/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整合同零售交易后台服务 (`backend`)

实际完整合同包交付小时，区别于backend_quantities下分别有类型的处理/订阅源分母；须有准确完整源向量。摄像或打印须扩展。

- 选定流：完整合同零售交易后台服务
- 流属性/单位：时间 / h
- 数量规则：H_backend/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_backend`
- 来源：

### 过程：整股残余载体至实际完整处理 (`residual`)

#### 输出

##### 废物流

###### 含排泄物及剩余饲料的湿仓鼠污垫料 (`bedding_waste`)

整股实际混合载体进入匹配完整处理，不重复内含尿粪、水或饲料。

- 选定流：含排泄物及剩余饲料的湿仓鼠污垫料
- 流属性/单位：质量 / kg
- 数量规则：U_bedding/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 死亡叙利亚仓鼠尸体 (`carcass_waste`)

实际另称尸体进入合法完整处理；F生产独立于当前尸体质量。

- 选定流：死亡叙利亚仓鼠尸体
- 流属性/单位：质量 / kg
- 数量规则：U_carcass/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 整股笼具清洁液态污水 (`effluent_waste`)

实际整股液体及溶解/悬浮内含物按实测密度进入匹配完整处理。

- 选定流：整股笼具清洁液态污水
- 流属性/单位：质量 / kg
- 数量规则：U_effluent/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃完整仓鼠纸板承运盒 (`carrier_waste`)

实际湿态完整已用/损坏盒进入匹配完整处理；新盒生产仅首次使用计一次。

- 选定流：废弃完整仓鼠纸板承运盒
- 流属性/单位：质量 / kg
- 数量规则：U_carrier/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| responsibility_owner | failed_original | 每个original_ID保留供应商发出时整只动物生产向量W_i与独立实际入场运输向量I_i。不得按后续生长或饮水增重拆分冻结W_i。当前互斥独热S_i+F_i+T_i+O_i=1；S为最终有效服务，F为门店负责的已确认不可逆失败（包括死亡或确认无法找回的逃逸），T为有签收的具名外部继续责任，O为未结/当前存栏。供应商拒收/退回不自动成为T或F，按真实合同与去向追踪。当前F原量为sum F_i*(W_i+I_i)，以N_F/Q整只原个体及逐原个体向量表达，不使用当前活体质量。后续再售或找回逃逸替换旧归属/版本并修正原池，不重复购买生产。成功商品仅在GOODS中使用sum S_i*(W_i+I_i)。责任/向量/阶段拆分未知均未完成。 |  |
| source_share | all inventory rows | 优先直接实测细分源：q_h=q_direct_h+q_shared*a_h；所有直接部分与共享余量须对原源。笼养剩余公用量按全部服务笼的实际预留笼体积*时间（含空笼/失败预留）分配。一般房间固定公用量按互斥服务面积*时间；电设备活动量用分路表，共享空闲/固定部分用预留设备时间。清洁投入及整股污水优先逐清洁遍直接细分，否则按全部受益者该遍实际清洁面积分配。交易活动源事件按所有明细（含失败尝试）的实测处理秒数分配。网络订阅/空闲源期间另按全部端点实际预留端点连接秒（含空/失败预留）分配，保留原期间/源小时。H_backend仅使用backend_quantities另行实测合同包交付gate；源处理与订阅分母保留为独立有类型向量。包拆分或端点分母未知即未完成。这些驱动为独立同质池，不跨量纲相加。必须有已知正的完整分母及全部受益者图；驱动为零/未知保留未分配源。已归属q_h不再次分配。 utility_quantities、transport_quantities和backend_quantities固定有类型源量与互斥源模式；其实际原始字段均强制，q_h在归一化前已完成归属。 |  |
| assets_history | cage_lease; building_lease; pos_lease; light_lease; fan_lease; water_heater_lease; space_heater_lease; tool_lease | 逐件实际完整资产包含生产/安装、自身取得运输、逐事件维护/替换及寿命终结；不含运行电/水/饲料、动物运输和耗材。笼具套件按准确笼、水瓶、食碗、躲避屋和跑轮物料清单；建筑排除另列设备与工具。灯、风机、电阻加热器、终端为独立完整设备，不是主要材质千克。资产j保留每一历史受益者/版本的实测预留暴露e_jh：建筑为面积*h，其余资产为预留设备h。f_jh=e_jh/L_j，L_j为有据预期同单位完整寿命。每次修订L替换全部旧分配；退役用实测E_j=sum全部历史e_jh，并将每个f替换为e_jh/E_j。各暴露卡H_j=sum e_jh（建筑为AH_j），提供方每暴露向量为V_j/L_j，最终归属向量先为H_j*V_j/L_j再除Q；退役后全部历史记录以E_j替换L_j。取得/维护/运输/寿命终结完整向量各随此同一比例一次。余量/历史不确定阻断完成，不归给退役期间销售。无完整提供方时，按同一固定方法将各真实向量扩为具名原子行；缺失模块清单不等于完成。 |  |
| transport_modes | loaded_freight; empty_freight; idle_freight | 纳入每次真实后续活体/废物/材料/资产运输及退回、失败交付与兽医往返。供应商发出入场I_i仅归responsibility_owner，不进入这些后续行。material_ownership下其他原源入场I、water_mass下供水配送和assets_history已含资产取得/维护/寿命终结运输，同样按准确源/阶段ID排除；仅额外真实且不属这些已覆盖阶段的移动进入本行。逐车核实实际限制容量为质量或体积，并在出发前冻结预留。直接实物载货tkm为实际托运湿载荷kg/1000*载货km；共享车辆总量先用实际限制载荷比例，再实际托运内源比例，再原最终责任/池比例。空驶vehiclekm用其自身全部受益者预留限制容量*空驶km比例；有动力静止vehicleh用自身预留限制容量*空闲h比例，保留失败/未用预留及正完整分母。须选择实际模式比例，不把载货比例用于空驶或空闲。提供方已归托运仅跳过该层；仅已有准确最终源/责任/池归属可跳过其余层。容量/提供方范围未知阻断完成。不得以零tkm替代空驶/空闲。 |  |
| fates | bedding_waste; carcass_waste; effluent_waste; carrier_waste | 动物、垫料或废物不给避免生产信用。整股湿木屑/纸/排泄物/饲料混合载体为一股bedding_waste，不再将内含尿/粪/水列为独立排放。尸体另行实称，不以名义体重把只数换算质量。整股实测液态污水包含实际溶解消毒剂/排泄物和悬浮物，内含组分不得再次排放。以不同carrier/consignment/attempt/return/source-owner_ID保留全部实际发出/退回供库存核对，仅最终完整处理的唯一同状态净载体kg使用匹配完整处理提供方。接收/拒收/部分处理不等于完整处理，须扩展实际处理/状态变化，不置零。退回替换当前载体状态，不重复原生产或判废。实际直接净发出质量不再次扣留存库存。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_animals | animals | failed_original; internal_live; customer_live; external_live; retail_service | 事件与库存台账 | original_ID; individual_identity_evidence; nonpregnancy_evidence; stage_evidence; housing_evidence; event_ID; transfer_ID; event_class; species; sex; age; health; arrival_kg; actual_biomass_kg; measured_biomass_state_change_kg; sample_exit_kg; sample_fate; observed_count; original_pool; cutoff; final_acceptance; S; F; T; O; W_i; I_i; N_F; H; X_customer; X_external; Q; confirmed_missing; sacrificial_whole; source_owner; version; body_interval_ID; start_original_ID; end_original_ID; start_body_net_kg; end_body_net_kg; start_body_tare_kg; end_body_tare_kg; body_start_time; body_end_time; no_custody_change_evidence; actual_feed_drink_excretion_records; sacrificed_initial_original_ID; sacrificed_terminal_original_ID; full_body_assay_recovery | 接收、每次实物交接及每日笼检查记录个体、胜任人员健康检查及最小福利干扰下校准个体湿体重；按quantity_ledger核对保管。保留未扣退回的唯一实物事件对，状态编辑不产生移动；附供应发出W/I记录。 用quantity_ledger同原个体实测湿体端点差，不用均体重/只数或源W分配。独立牺牲样本为不同原个体且F一次；原件只数与活体kg分开。 | 计数; kg; 日期; 无量纲份额; kg; s | 逐事件；每日盘点；周期可追溯称量 | 原池全期间及实际全部历史修正 | 供应商发出、全部笼/隔离、柜台及实际接收方；原池全期间含迟到退回 | 每参考流 | 验收及接收方签字；校准秤；原源合同；余差/版本审计 |
| cp_material | husbandry | feed; litter; nesting; peroxide | 源取用台账 | source_ID; lot; retained_unsoiled_reuse_ID; m0; W; I; BOM; composition; water_assay; sample_ID; sample_fate; withdrawal_ID; q_direct_h; q_shared; a_h; all_reserved_source_qty; reserved_source_qty_h; preloss; G_feed; G_litter; G_nesting; G_peroxide; current_states; final_exports; version; endpoint_ID; retained_portion_ID; sample_event_ID; m_sample_g; m_extract_g; m_aliquot_g; V_s_raw_mL; B_s_cell_mL; certified_standard_water_mg; V_std_raw_mL; B_std_cell_mL; t_mg_mL; V_b_raw_mL; B_b_cell_mL; m_blank_extract_g; m_blank_aliquot_g; m_solvent_sample_g; m_solvent_blank_g; E_s_mg; E_b_mg; E_spiked_net_mg; E_unspiked_net_mg; certified_spike_water_mg; R_water; W_sample_mg; f_water_kgkg; represented_wet_lot_kg; extraction_solvent_ID; extraction_T; extraction_time; endpoint_settings; raw_titration_curve; known_peroxide_challenge; matrix_side_reaction_bias; assay_covariance; assay_validation_coverage; spike_delivered_mass_g; spike_certified_water_mass_fraction | 校准秤逐实际批投入及事件取用称量；固定真实配方/材料/健康安全使用。水分仅按water_mass测。依material_ownership，跨湿状态变化保留独立实测原源份额。 按kf_water测原始体积/质量/配对空白/回收，使用独立样本ID；保留过氧化氢挑战验证及每真实样本/溶剂废物去向。 保留真实有证纯水加标交付与纯度。 | kg; 无量纲份额; 计数; 测定回收率; g; mg; mL; mg/mL; kg/kg; K; s | 每接收、取用、损失、状态变化及截止 | 原池全期间及实际全部历史修正 | 全部饲料/垫料/筑巢/消毒源及原受益者 | 每参考流 | 供应配方/BOM；秤校准；基质空白/回收及原源守恒 |
| cp_water | husbandry | drinking_water; cleaning_water | 水表及清洁遍台账 | source_ID; meter_ID; parent_scope; V_drink; V_clean; refill; residual; leak; sample_ID; T; rho; cleaned_m2_h; all_cleaned_m2; q_direct_h; q_shared; a_h; retention; reuse; version; reading_start_m3; reading_end_m3; V_direct_eh; V_shared_e; cleaned_m2_eh; all_cleaned_m2_e; V_eh; V_dispatch_eff; rho_dispatch_eff; V_intake_eff; rho_intake_eff; filled_pycnometer_kg; tare_pycnometer_kg; calibrated_pycnometer_m3 | 逐补水和清洁遍读取互斥校准供入表；实测体积、温度，需要换算时重力法密度。仅母表包含分表时才扣分表。测全部受益清洁遍、泄漏及留存状态，不从补水独自推定饮入。 用water_mass准确供入体积/逐遍归属及独立整污水密度；发出与完整处理入料gate分开。 | m3; kg/m3; degC; m2; 无量纲份额 | 逐补水/遍；连续外部供入总量 | 原池全期间及实际全部历史修正 | 水瓶补水及笼/工具/房间/洗手全部支路 | 每参考流 | 校准、表嵌套图、遍受益图及实测留存状态证据 |
| cp_vet | husbandry | vet_episode | 临床提供方记录 | episode_ID; original_ID; source_ID; procedures; quantities; original_D; vector; included_stages; excluded_transport; N_vet; outcome; source_owner; version | 逐限定诊疗事件取得真实兽医临床及完整生命周期服务记录；按原D恢复提供方向量。动物移动链接cp_animals，运输链接cp_transport，不重复包内阶段。 | 计数; 提供方实际单位 | 每实际诊疗事件 | 原池全期间及实际全部历史修正 | 店外兽医设施至实际治疗及废物去向 | 每参考流 | 临床记录、准确药物/数量及提供方阶段/分母核实 |
| cp_support | support | electricity; paper_carrier | 公用量及一次性载体记录 | source_ID; kWh; E_MJ; parent_scope; q_direct_h; q_shared; a_h; active_device_h; reserved_device_h; all_reserved_device_h; served_m2_h; all_served_m2_h; cage_m3_h; all_cage_m3_h; carrier_ID; N_box; all_reserved_carrier_count; reserved_carrier_count_h; BOM; W; I; source_owner; version; electric_parent_ID; source_component_ID; source_state; meter_start_e; meter_end_e; registered_meter_factor; K_parent_e; K_direct_eh; K_shared_ek; K_excluded_e; exclusion_same_stage_evidence; active_input_W; actual_active_seconds; reserved_device_seconds; served_m2; reserved_cage_m3; actual_seconds; d_ekh; all_driver_d_ek; K_eh; active_interval_ID_l; active_interval_start_s_l; active_interval_end_s_l; mean_actual_input_W_l; delta_active_seconds_l; synchronized_power_samples; active_interval_mapping; power_time_calibration | 分表计实际活动电路；依source_share拆分且对账空闲/固定/房间/笼池。完整盒按ID记首次使用或使用前失败及预留只数图。按plant_gate保留真实舒适度/设备调查和不存在证据。 用utility_quantities真实互斥母子回路及时间状态池；仅扣准确已含阶段，再由有类型直接/共享kWh换MJ及除Q。 utility_quantities用实测均值W乘自身实际时段秒离散求和一次；保留真实同步/状态边界及原轨迹，不再乘时长或积分。 | kWh; MJ; h; m2*h; m3*h; 计数; 无量纲份额; W; s; m2; m3; kWh; MJ; W; s; kWh | 连续电量；每盒事件；全期间调查 | 原池全期间及实际全部历史修正 | 全部相关电路、房东/共享服务、承运盒及受益者 | 每参考流 | 表校准、电路嵌套、准确源BOM/向量及互斥分配图 |
| cp_transport | support | loaded_freight; empty_freight; idle_freight | 行程及预留记录 | trip_ID; leg_ID; consignment_ID; source_ID; original_owner; original_pool; loaded_kg; loaded_km; empty_km; idle_h; binding_capacity_unit; reserved_capacity; all_reserved_capacity; payload_share; source_share; owner_share; attribution_level; provider_D; included_stages; T_loaded; T_empty; T_idle; version; mode_m; U_m; n_em; D_e; z_er; N_er; actual_payload_kg_c; loaded_km_c; actual_empty_vehiclekm; measured_powered_stationary_seconds; payload_capacity_c; all_payload_capacity; frozen_reserved_capacity_c; empty_km_c; idle_h_c; original_portion_ID; original_portion_capacity_i; all_consignment_portion_capacity; original_reserved_capacity_i; all_original_mode_reservations; a_emc; b_emci; c_ih; owner_rule_ID; owner_numerator; owner_denominator; owner_unit; G_ih; m0_i; e_ih; L_i; E_i; final_owner_carrier_portion_kg; whole_same_state_carrier_kg; prior_attribution_evidence; q_direct_emh; n_shared_em; q_shared_emh; q_emh; d_module; original_module_vector; normalized_per_unit_vector; module_scaling_evidence; all_consignment_empty_capacitykm; all_consignment_idle_capacityh; empty_km_i; idle_h_i; all_original_empty_capacitykm; all_original_idle_capacityh; a_loaded_ec; a_empty_ec; a_idle_ec; b_loaded_ci; b_empty_ci; b_idle_ci; origin_lot_ID; original_reference_portion_mass; N_erh | 保留真实GPS/里程、称重/体积和静止动力时间记录、事先全部受益预留及已核限制容量。按transport_modes分别选择载货、空驶、空闲段。逐源/托运/原责任层及准确已有归属审计。 仅按实际模式、准确提供方原分母及原份额/最终责任台账用transport_quantities；直接实物载荷与源服务分配互斥，仅跳过有据已完成层。 保留原模块单位量与实际存档源D=n的区别。 保留准确完整all_*容量分母及已运份额首次使用历史，不用整批平均。 | kg; m3; km; h; tkm; vehiclekm; vehicleh; 无量纲份额; 同单位责任分子/分母; 无量纲份额 | 每实物路段及静止期间 | 原池全期间及实际全部历史修正 | 全部实际后续货运/退回/兽医/失败/资产/废物移动，排除原W/I、供水配送、资产生命周期运输及完整提供方内含阶段 | 每参考流 | GPS、预留、称量、提供方单位/覆盖证据及原层图 |
| cp_assets | support | cage_lease; building_lease; pos_lease; light_lease; fan_lease; water_heater_lease; space_heater_lease; tool_lease | 资产全历史暴露台账 | asset_ID; model; full_BOM; source_ID; vector_manufacture; vector_install; vector_freight; maintenance_event; vector_EOL; e_jh; L_j; E_j; beneficiary; original_pool; historical_version; f_old; f_new; H_cage; AH_building; H_pos; H_light; H_fan; H_water_heater; H_space_heater; H_tool; excluded_operation | 检查准确完整资产/BOM及源向量；活动/空置/闭店全时段测预留设备时间或建筑服务面积*时间。保留全部先前受益历史，寿命修订/退役时按assets_history替换全部旧分配，不把余量归退役期。 | h; m2*h; 无量纲份额; 提供方实际单位 | 连续暴露；每维护/寿命修订/退役 | 原池全期间及实际全部历史修正 | 各实际完整资产全部历史受益者 | 每参考流 | 型号/BOM、完整向量、校准时间/面积记录及替换差量审计 |
| cp_backend | support | backend | 服务源处理台账 | contract_ID; source_ID; original_D; vector; included_stages; event_ID; line_ID; actual_processing_s; all_processing_s; source_interval_h; reserved_endpoint_s; all_reserved_endpoint_s; component_scope; H_backend; source_owner; original_pool; version; U_e; D_e; V_er; N_er; source_quantity_mode; processing_seconds_e; p_direct_eh; p_shared_e; actual_line_processing_s_eh; all_line_processing_s_e; p_eh; source_interval_h_e; H_direct_eh; H_shared_e; reserved_endpoint_s_eh; all_reserved_endpoint_s_e; H_eh; bundle_delivery_gate_ID; bundle_h_direct_eh; bundle_h_shared_e; reserved_bundle_gate_seconds_eh; all_reserved_bundle_gate_seconds_e; bundle_h_eh; per_bundle_h_vector; source_stage_deduplication; d_module; original_module_vector; normalized_per_unit_vector; module_scaling_evidence; actual_bundle_availability_evidence | 取得实际完整合同后台边界/向量和实测服务处理秒数；对真实活动处理和订阅/空闲端点预留组分按互斥源期间分别应用source_share。连接订阅小时本身不证明处理量；未分解提供方不匹配即未完成。 按backend_quantities区分处理秒与订阅小时源向量并实测合同包交付gate；保留各原单位/D及协方差，不造混合小时分母。 核实真实完整源活动D及独立有证预留包可用gate。 | s; h; 无量纲份额; 提供方实际单位; s; h; 原提供方/向量实际单位 | 每源事件及实际处理期间 | 原池全期间及实际全部历史修正 | 全部实际支付/管理/网络任务含失败及空闲预留 | 每参考流 | 合同/源分母及全部受益处理证据 |
| cp_waste | residual | bedding_waste; carcass_waste; effluent_waste; carrier_waste | 载体移动及处理台账 | carrier_ID; consignment_ID; attempt_ID; return_ID; source_ID; owner_map; original_pool; state; opening_kg; generated_kg; returned_kg; state_mass_change; dispatched_kg; sample_exit_kg; observed_closing_kg; confirmed_missing_kg; residual; V_eff; rho_eff; T; U_bedding; U_carcass; U_effluent; U_carrier; treatment_stage; receiver; provider_D; version; sample_ID; endpoint_ID; retained_portion_ID; sample_event_ID; sample_fate; m_sample_g; m_extract_g; m_aliquot_g; V_s_raw_mL; B_s_cell_mL; certified_standard_water_mg; V_std_raw_mL; B_std_cell_mL; t_mg_mL; V_b_raw_mL; B_b_cell_mL; m_blank_extract_g; m_blank_aliquot_g; m_solvent_sample_g; m_solvent_blank_g; E_s_mg; E_b_mg; E_spiked_net_mg; E_unspiked_net_mg; certified_spike_water_mg; R_water; W_sample_mg; f_water_kgkg; represented_wet_lot_kg; extraction_solvent_ID; extraction_T; extraction_time; endpoint_settings; raw_titration_curve; known_peroxide_challenge; matrix_side_reaction_bias; assay_covariance; assay_validation_coverage; segment_ID; preceding_event_ID; next_event_ID; M_start_kg; M_end_kg; start_tare_kg; end_tare_kg; start_time; end_time; initial_sample_ID; terminal_sample_ID; f_start; f_end; delta_wet; delta_water; delta_nonwater; predicted_closing_kg; first_dispatch_gate_ID; D_attempt_kg; R_attempt_kg; final_treatment_intake_ID; final_treatment_intake_net_kg; completion_evidence_ID; actual_processed_qty; actual_processed_unit; partial_provider_source_ID; partial_provider_D; partial_provider_vector; V_dispatch_eff; rho_dispatch_eff; V_intake_eff; rho_intake_eff; filled_pycnometer_kg; tare_pycnometer_kg; calibrated_pycnometer_m3; spike_delivered_mass_g; spike_certified_water_mass_fraction | 发出/退回及最终接收逐实称独立整股湿载体；按water_mass测污水体积和整体密度。保留全部实物尝试，仅按waste_stock/fates对唯一最终同状态U应用匹配完整处理。当前湿状态平衡独立于冻结源责任。 执行wet_state_change独立留存部分端点称量/水测及treatment_quantities不同入料/完成链；确认缺失kg单独有据并扣一次。不从闭合反推状态变化；各失败/部分处理实测并保留强制原子完成扩展。 保留真实有证纯水加标交付与纯度。 | kg; m3; kg/m3; degC; 计数; 无量纲份额; g; mg; mL; mg/mL; kg/kg; s; 实际处理量单位 | 每发出/退回/状态变化/样本；截止库存 | 原池全期间及实际全部历史修正 | 全部暂存及转移垫料/尸体/污水/承运盒废物及真实接收方 | 每参考流 | 秤/体积/密度校准；保管链；完整处理证据；余差审计 |
| cp_gas | husbandry | oxygen_in; co2_in; vapor_in; oxygen_out; co2_out; vapor_out; ammonia_out; methane_out; nitrous_out | 绝对物种通量及控制体记录 | path_ID; volume_ID; time; raw_mode_absolute; raw_zero_drift; actual_pipe_geometry; non_system_source_map; care_system_source_map; wet_flow_in; wet_flow_out; T_in; T_out; P_in; P_out; Z_in; Z_out; R; wet_n_in; wet_n_out; y_wet_H2O_in; y_wet_H2O_out; y_wet_in; y_wet_out; dry_n_in; dry_n_out; y_dry_in; y_dry_out; MW_s; opening_air_stock; closing_air_stock; capture_stock; capture_export; internal_generation; internal_transfer_ID; matched_background; source_isolation; matrix_recovery; blank; uncertainty; RawExterior_s; NonSystemExterior_s; Exterior_s; O_ENV; O_OUT; CO2_IN; CO2_OUT; H2O_IN; H2O_OUT; NH3_OUT; CH4_OUT; N2O_OUT; version; observation_functional_ID; observation_type; source_column_ID; source_class; source_time_bin; initial_stock_source_ID; observation_channel_ID; y_s_kg; q_challenge_sc_kg; y_challenge_on_sj; y_challenge_off_sj; challenge_flow; challenge_mixture; challenge_T; challenge_P; challenge_water_fraction; calibration_geometry; calibration_matrix; calibration_state_domain; A_s; a_ext_s; Sigma_s; calibration_covariance; all_raw_covariance; J; rank; conditioning; xhat_s; heldout_challenge_ID; heldout_known_source_kg; heldout_known_exterior_kg; validation_coverage; validation_residual_criterion; validation_recovery; validated_operating_state; y_sj; y_s; xhat_sc; exterior_path_ID; exterior_time_bin_k; k_grid_ID; k_start_s; k_end_s; exterior_coefficient_k; exterior_coefficient_c; RawExterior_s_k; a_ext_s_kc; NonSystemExterior_s_k; E_s_k; E_s_k_covariance; E_s_k_uncertainty_lower; E_s_k_uncertainty_upper; direction_class_k; OUT_s; IN_s; path_time_cadence; reversing_challenge_ID; reversing_challenge_recovery; instrument_response_time; subcell_reversal_evidence; sign_resolution_eligibility | 执行gas_flux固定绝对双流量法，连续同步分析仪、有证校准及基质回收。调查全部路径与源隔离/仅房间设计，追踪内部转移及全部空气/捕集库存。须实测完整期间，不用箱体率外推、标准大气或生理默认。外部通量与生物及整载体台账独立对账。 依gas_source_gls用固定独立标定满秩GLS及留出已知挑战验证；各字段按实际观测/标定窗测，拟合前冻结A。照护源不是空白，不用当前y反标定。 保留具标识实测观测行y_sj及A_s使用的冻结y_s向量顺序。 gas_flux与gas_source_gls要求每真实外界路径/时段格、索引独立标定a_ext_s_kc及协方差，先解析不确定度可辨识方向再汇总向外/向内总量。全期净量/汇总a_ext_s仅供核对。时间分辨不足或符号区间未解即未完成，不置0或作抵销流。 | m3/s; K; Pa; mol/s; mol/mol; kg/mol; kg; s; 无量纲份额; kg; 无量纲矩阵; 匹配kg量的协方差（kg2）; s; 每路径/时段格kg; 跨格协方差（kg2）; 无量纲索引传递系数 | 每实际期间/路径连续；每部署校准及源隔离核查 | 原池全期间及实际全部历史修正 | 嵌套笼、废物暂存、清洁及互斥仅房间控制体与真实外界并集 | 每参考流 | 有证气体、流量/温压/露点校准、泄漏/回收/背景/源可识别证据 |
| cp_holding | husbandry | internal_live_in | 同一原保管台账视图 | original_ID; individual_identity_evidence; nonpregnancy_evidence; stage_evidence; housing_evidence; event_ID; transfer_ID; event_class; species; sex; age; health; arrival_kg; actual_biomass_kg; measured_biomass_state_change_kg; sample_exit_kg; sample_fate; observed_count; original_pool; cutoff; final_acceptance; S; F; T; O; W_i; I_i; N_F; H; X_customer; X_external; Q; confirmed_missing; sacrificial_whole; source_owner; version; body_interval_ID; start_original_ID; end_original_ID; start_body_net_kg; end_body_net_kg; start_body_tare_kg; end_body_tare_kg; body_start_time; body_end_time; no_custody_change_evidence; actual_feed_drink_excretion_records; sacrificed_initial_original_ID; sacrificed_terminal_original_ID; full_body_assay_recovery | 只读取同一cp_animals原台账/记录ID一次；选取相同transfer_ID配对的实际入笼接收，不新增测量、源或归一化。 | 计数; kg; 日期; 无量纲份额 | 每实物移转 | 原池全期间及实际全部历史修正 | 与cp_animals同原池/保管范围 | 每参考流 | 相同源/记录/版本与移转配对核对 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| quantity_ledger | retail_service; internal_live; customer_live; external_live; failed_original | Q为截止时健康活体顾客最终有效验收的不同original_ID数；Q必须为正。每次实物移动计唯一(original_ID,event_ID)，event_class为receipt、internal_in、internal_out、customer_out、customer_return、supplier_out、supplier_return、veterinary_out或veterinary_return。相同internal transfer_ID配对在全店汇总抵销。customer_out总交接包括从未验收交接且仅一次。活体期末预测只数=open+receipt+customer_return+supplier_return+veterinary_return+internal_in-customer_out-supplier_out-veterinary_out-internal_out-death-confirmed_missing-sacrificial_whole，与实际盘点对账。死亡和整只牺牲样本成为F一次并移入暂存废物；样本流出不得重复减少个体。Residual=observed-predicted；正为未解释盈余，负为未解释短缺，不自动成为排放/废物。生物量kg独立：实际生长/状态变化、破坏样本去向、湿载体变化和有符号余差均独立实测，不以只数乘默认体重。验收状态编辑不产生实物移动；迟到退回按实际日期/版本修订原Q及原量。 各已识别活原个体的measured_biomass_state_change_kg=sum其无保管变化观测期间(end_body_net_kg-start_body_net_kg)，在两实际端点按相同配置、扣除容器皮重后称活体净重，记实际时间，附带容器/材料以另测皮重排除。喂食、饮水、排泄及健康状态保留真实伴随记录；此为实测活体湿质量变化，不是反推干组织生长或含水率。本非繁殖路线不含出生。不得用只数乘均重或全库存闭合估缺失个体端点。此湿体变化不要求也不推断体水/组织分区；若另报告整动物化验，初终观测须用独立真实牺牲original_ID，各F一次，并有实测整个动物样本及分取样品的回收和kf_water，不把已消耗初动物作自身终样。非动物留存载体变化另依wet_state_change。 | Q; cp_animals; original_ID; individual_identity_evidence; nonpregnancy_evidence; stage_evidence; housing_evidence; event_ID; transfer_ID; event_class; species; sex; age; health; arrival_kg; actual_biomass_kg; measured_biomass_state_change_kg; sample_exit_kg; sample_fate; observed_count; original_pool; cutoff; final_acceptance; S; F; T; O; W_i; I_i; N_F; H; X_customer; X_external; confirmed_missing; sacrificial_whole; source_owner; version; body_interval_ID; start_original_ID; end_original_ID; start_body_net_kg; end_body_net_kg; start_body_tare_kg; end_body_tare_kg; body_start_time; body_end_time; no_custody_change_evidence; actual_feed_drink_excretion_records; sacrificed_initial_original_ID; sacrificed_terminal_original_ID; full_body_assay_recovery | Q; N_F; H; X_customer; X_external; 有符号只数余差; 独立生物量台账 |  |
| material_ownership | feed; litter; nesting; peroxide; paper_carrier | 每批源保留实际发出原量m0、完整生产W、独立入场I及一套持续实物源台账。当前互斥状态为未开封、已开未用、笼/食物/水瓶内、保留清洁复用、固体暂存、液体暂存、最终外出；状态变化替换旧状态。清洁后实际回放的未污垫料/筑巢料为同源内部复用，不新增生产/领用，也不判为最终废物。冻结原源份额，不随当前湿载体kg改变。首次使用G_h为实测源取用q_direct_h+q_shared*a_h，加互斥使用前损失/判废（按所有原受益者实际预留同单位源量分配），须有正已知分母。废物发出、复用或跨期不再分配已归属份额。sum G加剩余未归属原源份额等于m0，未解释差额保留未完成。W和I各随G_h/m0一次。完整一次性承运盒按carrier_ID在首次使用或使用前整盒损失独立计数，二者不重复，并使用全部受益者实际预留盒数；后续损坏不新增生产。完整盒BOM包括实际存在的封口/内衬/印刷/胶，不再加组件。可回供应容器和清洁工具为重复使用资产，不作重复耗材。 | Q; cp_material; cp_support; source_ID; lot; retained_unsoiled_reuse_ID; m0; W; I; BOM; composition; water_assay; sample_ID; sample_fate; withdrawal_ID; q_direct_h; q_shared; a_h; all_reserved_source_qty; reserved_source_qty_h; preloss; G_feed; G_litter; G_nesting; G_peroxide; current_states; final_exports; version; endpoint_ID; retained_portion_ID; sample_event_ID; m_sample_g; m_extract_g; m_aliquot_g; V_s_raw_mL; B_s_cell_mL; certified_standard_water_mg; V_std_raw_mL; B_std_cell_mL; t_mg_mL; V_b_raw_mL; B_b_cell_mL; m_blank_extract_g; m_blank_aliquot_g; m_solvent_sample_g; m_solvent_blank_g; E_s_mg; E_b_mg; E_spiked_net_mg; E_unspiked_net_mg; certified_spike_water_mg; R_water; W_sample_mg; f_water_kgkg; represented_wet_lot_kg; extraction_solvent_ID; extraction_T; extraction_time; endpoint_settings; raw_titration_curve; known_peroxide_challenge; matrix_side_reaction_bias; assay_covariance; assay_validation_coverage; spike_delivered_mass_g; spike_certified_water_mass_fraction; kWh; E_MJ; parent_scope; active_device_h; reserved_device_h; all_reserved_device_h; served_m2_h; all_served_m2_h; cage_m3_h; all_cage_m3_h; carrier_ID; N_box; all_reserved_carrier_count; reserved_carrier_count_h; source_owner; electric_parent_ID; source_component_ID; source_state; meter_start_e; meter_end_e; registered_meter_factor; K_parent_e; K_direct_eh; K_shared_ek; K_excluded_e; exclusion_same_stage_evidence; active_input_W; actual_active_seconds; reserved_device_seconds; served_m2; reserved_cage_m3; actual_seconds; d_ekh; all_driver_d_ek; K_eh; active_interval_ID_l; active_interval_start_s_l; active_interval_end_s_l; mean_actual_input_W_l; delta_active_seconds_l; synchronized_power_samples; active_interval_mapping; power_time_calibration | G_feed; G_litter; G_nesting; G_peroxide; N_box; 原源责任向量 |  |
| water_mass | drinking_water; cleaning_water; effluent_waste | 饮用与清洁供水用互斥校准外部供入表体积。逐源e，V_e=reading_end_m3-reading_start_m3；共享清洁遍V_eh=V_direct_eh+V_shared_e*cleaned_m2_eh/all_cleaned_m2_e，须有已知正的全部受益分母。直接水瓶供水按其已识别笼/源责任归属一次，不假设补水等于饮入。V_drink和V_clean分别汇总已归属实际源体积再除Q。需要质量时m_water=V*rho，温度/状态实测。供水背景按已证实处理/配送边界对实际供入V计一次，不再作G/m0生产。水瓶剩余、泄漏、饮用、动物/湿垫料留存及未污清洁复用为独立观测状态。整股污水密度rho_eff=(filled_pycnometer_kg-tare_pycnometer_kg)/calibrated_pycnometer_m3，在实测T下用匹配基质/体积校准、空白及不确定度。直接外出污水质量D_eff=V_dispatch_eff*rho_dispatch_eff；唯一完整处理入料U_effluent=V_intake_eff*rho_intake_eff仅按treatment_quantities计算。两者均非供水减蒸发，不再扣留存/复用，D_eff不得暗换为U_effluent。端点/批水分仅用kf_water；wet_state_change固定实物留存部分端点及样本移出。供水/库存闭合只作QA，不再修正污水/外界量。 | Q; cp_water; cp_material; cp_waste; source_ID; lot; retained_unsoiled_reuse_ID; m0; W; I; BOM; composition; water_assay; sample_ID; sample_fate; withdrawal_ID; q_direct_h; q_shared; a_h; all_reserved_source_qty; reserved_source_qty_h; preloss; G_feed; G_litter; G_nesting; G_peroxide; current_states; final_exports; version; endpoint_ID; retained_portion_ID; sample_event_ID; m_sample_g; m_extract_g; m_aliquot_g; V_s_raw_mL; B_s_cell_mL; certified_standard_water_mg; V_std_raw_mL; B_std_cell_mL; t_mg_mL; V_b_raw_mL; B_b_cell_mL; m_blank_extract_g; m_blank_aliquot_g; m_solvent_sample_g; m_solvent_blank_g; E_s_mg; E_b_mg; E_spiked_net_mg; E_unspiked_net_mg; certified_spike_water_mg; R_water; W_sample_mg; f_water_kgkg; represented_wet_lot_kg; extraction_solvent_ID; extraction_T; extraction_time; endpoint_settings; raw_titration_curve; known_peroxide_challenge; matrix_side_reaction_bias; assay_covariance; assay_validation_coverage; spike_delivered_mass_g; spike_certified_water_mass_fraction; meter_ID; parent_scope; V_drink; V_clean; refill; residual; leak; T; rho; cleaned_m2_h; all_cleaned_m2; retention; reuse; reading_start_m3; reading_end_m3; V_direct_eh; V_shared_e; cleaned_m2_eh; all_cleaned_m2_e; V_eh; V_dispatch_eff; rho_dispatch_eff; V_intake_eff; rho_intake_eff; filled_pycnometer_kg; tare_pycnometer_kg; calibrated_pycnometer_m3; carrier_ID; consignment_ID; attempt_ID; return_ID; owner_map; original_pool; state; opening_kg; generated_kg; returned_kg; state_mass_change; dispatched_kg; sample_exit_kg; observed_closing_kg; confirmed_missing_kg; V_eff; rho_eff; U_bedding; U_carcass; U_effluent; U_carrier; treatment_stage; receiver; provider_D; segment_ID; preceding_event_ID; next_event_ID; M_start_kg; M_end_kg; start_tare_kg; end_tare_kg; start_time; end_time; initial_sample_ID; terminal_sample_ID; f_start; f_end; delta_wet; delta_water; delta_nonwater; predicted_closing_kg; first_dispatch_gate_ID; D_attempt_kg; R_attempt_kg; final_treatment_intake_ID; final_treatment_intake_net_kg; completion_evidence_ID; actual_processed_qty; actual_processed_unit; partial_provider_source_ID; partial_provider_D; partial_provider_vector | V_drink; V_clean; rho_eff; U_effluent; 独立水平衡核对 |  |
| gas_flux | oxygen_in; oxygen_out; co2_out; co2_in; vapor_out; vapor_in; ammonia_out; methane_out; nitrous_out | 对每个笼/储存/清洁控制体及独立仅房间控制体，连续同时测绝对湿进气和出气流量/组成，覆盖占用、空置、闭店、清洁和失败期间。不假设进出等流量，也不用Haldane惰性气体捷径。逐管wet_n=P_abs*V_wet/(Z*R*T_K)，dry_n=wet_n*(1-y_wet_H2O)，y_dry_s=y_wet_s/(1-y_wet_H2O)；P为绝对Pa，V_wet为实际m3/s，T_K实测K，R用相容SI单位，Z由状态/成分校准有效性证据取得，不暗用标准流量/理想气体默认。两端各自换算；O2用顺磁分析，CO2/H2O用校准红外吸收及露点验证，NH3/CH4/N2O用基质验证红外光谱分析，配有证多气体零点/跨度、交叉干扰与回收试验。记录时间对齐、泄漏、所有路径、起止空气和液/固捕集库存及实际捕集外出。投运时冻结真实外界路径/时段格k=(exterior_path_ID，实际同步时段)，保留原高时间分辨观测。逐k，RawExterior_s_k=MW_s*integral_k(dry_n_out*y_dry_out-dry_n_in*y_dry_in)，仅对应该真实路径；水用实测湿流量及实测湿摩尔分数。gas_source_gls为每个k固定独立标定外界传递系数。NonSystemExterior_s_k=sum具声明非系统列c的a_ext_s[k,c]*xhat_sc；E_s_k=RawExterior_s_k-NonSystemExterior_s_k。实测进气项已扣供气/背景气体，不得再扣。分方向前须将完整联合协方差传播至每个E_s_k及跨k关系。按预先声明的已验证扩展不确定度覆盖，仅当E_s_k整个不确定区间为正才属向外，仅当整个区间为负才属向内。含0区间保留为未解有符号观测，不置零或钳定方向。OUT_s=sum向外k的E_s_k；IN_s=-sum向内k的E_s_k。Exterior_s=sum_k E_s_k、RawExterior_s=sum_k RawExterior_s_k及NonSystemExterior_s=sum_k NonSystemExterior_s_k仅为净量核对，不定义交换方向，不替代分开的总OUT_s/IN_s。实际方向反转须在独立已知反转挑战及仪器响应/回收验证的路径/时间采样节奏下解析；格内反转未解、混叠或时间分辨率不足均阻断完成。分清单方向前不得让相反路径或时段抵销。内部笼到房间转移在并集抵销，不是外部排放。独立实测内部生成、库存变化和捕集外出只闭合QA，不再从已测外部通量扣除。非系统归属仅将独立识别实测非目标生成源通量扣一次，所有源均强制用gas_source_gls独立标定源区分，不扣猜测室内常数。照护系统源包括动物、排泄物、饲料、已用垫料、清洁和废物暂存，均不得作空动物背景扣除；仅独立识别的非系统供气/人员/背景源扣一次。仪器零点/漂移从保留原始绝对读数校正一次，已差分/已扣空白数据不得进入此绝对模式。实际双端管路方向及几何定义本方法。不从湿质量损失推断物种。O_ENV=IN_O2，O_OUT=OUT_O2，CO2_IN=IN_CO2，CO2_OUT=OUT_CO2，H2O_IN=IN_H2O，H2O_OUT=OUT_H2O，各自由分别分类的路径/时段格取得，不用期间净量。NH3_OUT=OUT_NH3，CH4_OUT=OUT_CH4，N2O_OUT=OUT_N2O；NH3/CH4/N2O任何已识别向内k即须在完成前增设实际匹配输入卡/原子扩展，即使期间净量仍向外。新化学组分同样须匹配扩展。不钳方向或自动给摄入信用。整股废物载体内捕集组分不再排放。通量、方向、源可识别性、未观测期间或基质回收未知均阻断完成；检出限保留区间不确定度，不置零。 来源区分仅用gas_source_gls；其A_s、独立挑战记录、实测y_s和标定外界路径/时段行固定各NonSystemExterior_s_k。不准另选源隔离或拟合指纹方法。内部控制体库存修正用于来源识别的y_s；RawExterior_s_k仍是另行实测外界路径/时段通量，不再扣库存/捕集。 | Q; cp_gas; path_ID; volume_ID; time; raw_mode_absolute; raw_zero_drift; actual_pipe_geometry; non_system_source_map; care_system_source_map; wet_flow_in; wet_flow_out; T_in; T_out; P_in; P_out; Z_in; Z_out; R; wet_n_in; wet_n_out; y_wet_H2O_in; y_wet_H2O_out; y_wet_in; y_wet_out; dry_n_in; dry_n_out; y_dry_in; y_dry_out; MW_s; opening_air_stock; closing_air_stock; capture_stock; capture_export; internal_generation; internal_transfer_ID; matched_background; source_isolation; matrix_recovery; blank; uncertainty; RawExterior_s; NonSystemExterior_s; Exterior_s; O_ENV; O_OUT; CO2_IN; CO2_OUT; H2O_IN; H2O_OUT; NH3_OUT; CH4_OUT; N2O_OUT; version; observation_functional_ID; observation_type; source_column_ID; source_class; source_time_bin; initial_stock_source_ID; observation_channel_ID; y_s_kg; q_challenge_sc_kg; y_challenge_on_sj; y_challenge_off_sj; challenge_flow; challenge_mixture; challenge_T; challenge_P; challenge_water_fraction; calibration_geometry; calibration_matrix; calibration_state_domain; A_s; a_ext_s; Sigma_s; calibration_covariance; all_raw_covariance; J; rank; conditioning; xhat_s; heldout_challenge_ID; heldout_known_source_kg; heldout_known_exterior_kg; validation_coverage; validation_residual_criterion; validation_recovery; validated_operating_state; y_sj; y_s; xhat_sc; exterior_path_ID; exterior_time_bin_k; k_grid_ID; k_start_s; k_end_s; exterior_coefficient_k; exterior_coefficient_c; RawExterior_s_k; a_ext_s_kc; NonSystemExterior_s_k; E_s_k; E_s_k_covariance; E_s_k_uncertainty_lower; E_s_k_uncertainty_upper; direction_class_k; OUT_s; IN_s; path_time_cadence; reversing_challenge_ID; reversing_challenge_recovery; instrument_response_time; subcell_reversal_evidence; sign_resolution_eligibility | RawExterior_s_k; NonSystemExterior_s_k; E_s_k; direction_class_k; OUT_s; IN_s; O_ENV; O_OUT; CO2_IN; CO2_OUT; H2O_IN; H2O_OUT; NH3_OUT; CH4_OUT; N2O_OUT; 期间净量核对 | sable-flow |
| waste_stock | bedding_waste; carcass_waste; effluent_waste; carrier_waste | 只数和当前湿载体质量采用独立台账。预测湿期末=期初+实际产生+实际实物退回+独立实测state_mass_change-实际实物发出-实际破坏样本外出-confirmed_missing_kg。Residual=observed-predicted，正为盈余、负为短缺；独立确认缺失质量与未解余差分开。水分变化不改变原m0源归属。各同状态最终完整处理U使用实测唯一接收净质量，并使用源责任图一次；全部尝试移动保留为D/R核对。拒收、变性、分离或部分处理载体须有新实际状态/源图及相容原子提供方，不重新归一化未知份额。笼内尿粪计入整股污垫料；顾客带走污垫料份额按真实交接去向和未来处理责任，不作门店发出。 明确预测式为predicted_closing_kg=opening_kg+generated_kg+returned_kg+state_mass_change-dispatched_kg-sample_exit_kg-confirmed_missing_kg。confirmed_missing_kg须有独立事件/测量证据，与已发出/已采样材料及有符号未解余差互斥。state_mass_change依wet_state_change，U依treatment_quantities；接收量不得改写原实物D/R库存台账。 | Q; cp_waste; carrier_ID; consignment_ID; attempt_ID; return_ID; source_ID; owner_map; original_pool; state; opening_kg; generated_kg; returned_kg; state_mass_change; dispatched_kg; sample_exit_kg; observed_closing_kg; confirmed_missing_kg; residual; V_eff; rho_eff; T; U_bedding; U_carcass; U_effluent; U_carrier; treatment_stage; receiver; provider_D; version; sample_ID; endpoint_ID; retained_portion_ID; sample_event_ID; sample_fate; m_sample_g; m_extract_g; m_aliquot_g; V_s_raw_mL; B_s_cell_mL; certified_standard_water_mg; V_std_raw_mL; B_std_cell_mL; t_mg_mL; V_b_raw_mL; B_b_cell_mL; m_blank_extract_g; m_blank_aliquot_g; m_solvent_sample_g; m_solvent_blank_g; E_s_mg; E_b_mg; E_spiked_net_mg; E_unspiked_net_mg; certified_spike_water_mg; R_water; W_sample_mg; f_water_kgkg; represented_wet_lot_kg; extraction_solvent_ID; extraction_T; extraction_time; endpoint_settings; raw_titration_curve; known_peroxide_challenge; matrix_side_reaction_bias; assay_covariance; assay_validation_coverage; segment_ID; preceding_event_ID; next_event_ID; M_start_kg; M_end_kg; start_tare_kg; end_tare_kg; start_time; end_time; initial_sample_ID; terminal_sample_ID; f_start; f_end; delta_wet; delta_water; delta_nonwater; predicted_closing_kg; first_dispatch_gate_ID; D_attempt_kg; R_attempt_kg; final_treatment_intake_ID; final_treatment_intake_net_kg; completion_evidence_ID; actual_processed_qty; actual_processed_unit; partial_provider_source_ID; partial_provider_D; partial_provider_vector; V_dispatch_eff; rho_dispatch_eff; V_intake_eff; rho_intake_eff; filled_pycnometer_kg; tare_pycnometer_kg; calibrated_pycnometer_m3; spike_delivered_mass_g; spike_certified_water_mass_fraction | U_bedding; U_carcass; U_effluent; U_carrier; 有符号湿载体余差 |  |
| normalization | all inventory rows | 每原子行r保留原始有类型量n_r、源ID/版本、实测归属a及固定责任；先跨原源事件汇总已归属n_r_h，最终数量=sum n_r_h/Q。参考服务为Q/Q=1件；实物内部交接H/Q、未扣退回的外部总交接X/Q与失败原个体N_F/Q为独立只数，不全固定1。kg、m3、MJ、h、tkm、vehiclekm、vehicleh和只数分别保留；仅实测电力可kWh*3.6=MJ。Q=0保留全池且不可归一化。外部已归一化交换z按原D先恢复z*D再汇总；匹配流/状态/属性/单位/源阶段及原池/版本，去准确重复后除共同Q一次。迟到修正须替换每个受影响历史池的旧原量归属。 utility_quantities、transport_quantities和backend_quantities为强制有类型原量计算；其已归属源/交换记录进入本共同最终Q，不重复全源比例。treatment_quantities将U与实际发运量分开，kf_water/wet_state_change/gas_source_gls须有原始实测字段后方可声称完成。 | Q; cp_animals; cp_material; cp_water; cp_vet; cp_support; cp_transport; cp_assets; cp_backend; cp_waste; cp_gas; cp_holding; original_ID; individual_identity_evidence; nonpregnancy_evidence; stage_evidence; housing_evidence; event_ID; transfer_ID; event_class; species; sex; age; health; arrival_kg; actual_biomass_kg; measured_biomass_state_change_kg; sample_exit_kg; sample_fate; observed_count; original_pool; cutoff; final_acceptance; S; F; T; O; W_i; I_i; N_F; H; X_customer; X_external; confirmed_missing; sacrificial_whole; source_owner; version; body_interval_ID; start_original_ID; end_original_ID; start_body_net_kg; end_body_net_kg; start_body_tare_kg; end_body_tare_kg; body_start_time; body_end_time; no_custody_change_evidence; actual_feed_drink_excretion_records; sacrificed_initial_original_ID; sacrificed_terminal_original_ID; full_body_assay_recovery; source_ID; lot; retained_unsoiled_reuse_ID; m0; W; I; BOM; composition; water_assay; sample_ID; withdrawal_ID; q_direct_h; q_shared; a_h; all_reserved_source_qty; reserved_source_qty_h; preloss; G_feed; G_litter; G_nesting; G_peroxide; current_states; final_exports; endpoint_ID; retained_portion_ID; sample_event_ID; m_sample_g; m_extract_g; m_aliquot_g; V_s_raw_mL; B_s_cell_mL; certified_standard_water_mg; V_std_raw_mL; B_std_cell_mL; t_mg_mL; V_b_raw_mL; B_b_cell_mL; m_blank_extract_g; m_blank_aliquot_g; m_solvent_sample_g; m_solvent_blank_g; E_s_mg; E_b_mg; E_spiked_net_mg; E_unspiked_net_mg; certified_spike_water_mg; R_water; W_sample_mg; f_water_kgkg; represented_wet_lot_kg; extraction_solvent_ID; extraction_T; extraction_time; endpoint_settings; raw_titration_curve; known_peroxide_challenge; matrix_side_reaction_bias; assay_covariance; assay_validation_coverage; spike_delivered_mass_g; spike_certified_water_mass_fraction; meter_ID; parent_scope; V_drink; V_clean; refill; residual; leak; rho; cleaned_m2_h; all_cleaned_m2; retention; reuse; reading_start_m3; reading_end_m3; V_direct_eh; V_shared_e; cleaned_m2_eh; all_cleaned_m2_e; V_eh; V_dispatch_eff; rho_dispatch_eff; V_intake_eff; rho_intake_eff; filled_pycnometer_kg; tare_pycnometer_kg; calibrated_pycnometer_m3; episode_ID; procedures; quantities; original_D; vector; included_stages; excluded_transport; N_vet; outcome; kWh; E_MJ; active_device_h; reserved_device_h; all_reserved_device_h; served_m2_h; all_served_m2_h; cage_m3_h; all_cage_m3_h; carrier_ID; N_box; all_reserved_carrier_count; reserved_carrier_count_h; electric_parent_ID; source_component_ID; source_state; meter_start_e; meter_end_e; registered_meter_factor; K_parent_e; K_direct_eh; K_shared_ek; K_excluded_e; exclusion_same_stage_evidence; active_input_W; actual_active_seconds; reserved_device_seconds; served_m2; reserved_cage_m3; actual_seconds; d_ekh; all_driver_d_ek; K_eh; active_interval_ID_l; active_interval_start_s_l; active_interval_end_s_l; mean_actual_input_W_l; delta_active_seconds_l; synchronized_power_samples; active_interval_mapping; power_time_calibration; trip_ID; leg_ID; consignment_ID; original_owner; loaded_kg; loaded_km; empty_km; idle_h; binding_capacity_unit; reserved_capacity; all_reserved_capacity; payload_share; source_share; owner_share; attribution_level; provider_D; T_loaded; T_empty; T_idle; mode_m; U_m; n_em; D_e; z_er; N_er; actual_payload_kg_c; loaded_km_c; actual_empty_vehiclekm; measured_powered_stationary_seconds; payload_capacity_c; all_payload_capacity; frozen_reserved_capacity_c; empty_km_c; idle_h_c; original_portion_ID; original_portion_capacity_i; all_consignment_portion_capacity; original_reserved_capacity_i; all_original_mode_reservations; a_emc; b_emci; c_ih; owner_rule_ID; owner_numerator; owner_denominator; owner_unit; G_ih; m0_i; e_ih; L_i; E_i; final_owner_carrier_portion_kg; whole_same_state_carrier_kg; prior_attribution_evidence; q_direct_emh; n_shared_em; q_shared_emh; q_emh; d_module; original_module_vector; normalized_per_unit_vector; module_scaling_evidence; all_consignment_empty_capacitykm; all_consignment_idle_capacityh; empty_km_i; idle_h_i; all_original_empty_capacitykm; all_original_idle_capacityh; a_loaded_ec; a_empty_ec; a_idle_ec; b_loaded_ci; b_empty_ci; b_idle_ci; origin_lot_ID; original_reference_portion_mass; N_erh; asset_ID; model; full_BOM; vector_manufacture; vector_install; vector_freight; maintenance_event; vector_EOL; e_jh; L_j; E_j; beneficiary; historical_version; f_old; f_new; H_cage; AH_building; H_pos; H_light; H_fan; H_water_heater; H_space_heater; H_tool; excluded_operation; contract_ID; line_ID; actual_processing_s; all_processing_s; source_interval_h; reserved_endpoint_s; all_reserved_endpoint_s; component_scope; H_backend; U_e; V_er; source_quantity_mode; processing_seconds_e; p_direct_eh; p_shared_e; actual_line_processing_s_eh; all_line_processing_s_e; p_eh; source_interval_h_e; H_direct_eh; H_shared_e; reserved_endpoint_s_eh; all_reserved_endpoint_s_e; H_eh; bundle_delivery_gate_ID; bundle_h_direct_eh; bundle_h_shared_e; reserved_bundle_gate_seconds_eh; all_reserved_bundle_gate_seconds_e; bundle_h_eh; per_bundle_h_vector; source_stage_deduplication; actual_bundle_availability_evidence; attempt_ID; return_ID; owner_map; state; opening_kg; generated_kg; returned_kg; state_mass_change; dispatched_kg; observed_closing_kg; confirmed_missing_kg; V_eff; rho_eff; U_bedding; U_carcass; U_effluent; U_carrier; treatment_stage; receiver; segment_ID; preceding_event_ID; next_event_ID; M_start_kg; M_end_kg; start_tare_kg; end_tare_kg; start_time; end_time; initial_sample_ID; terminal_sample_ID; f_start; f_end; delta_wet; delta_water; delta_nonwater; predicted_closing_kg; first_dispatch_gate_ID; D_attempt_kg; R_attempt_kg; final_treatment_intake_ID; final_treatment_intake_net_kg; completion_evidence_ID; actual_processed_qty; actual_processed_unit; partial_provider_source_ID; partial_provider_D; partial_provider_vector; path_ID; volume_ID; time; raw_mode_absolute; raw_zero_drift; actual_pipe_geometry; non_system_source_map; care_system_source_map; wet_flow_in; wet_flow_out; T_in; T_out; P_in; P_out; Z_in; Z_out; R; wet_n_in; wet_n_out; y_wet_H2O_in; y_wet_H2O_out; y_wet_in; y_wet_out; dry_n_in; dry_n_out; y_dry_in; y_dry_out; MW_s; opening_air_stock; closing_air_stock; capture_stock; capture_export; internal_generation; internal_transfer_ID; matched_background; source_isolation; matrix_recovery; blank; uncertainty; RawExterior_s; NonSystemExterior_s; Exterior_s; O_ENV; O_OUT; CO2_IN; CO2_OUT; H2O_IN; H2O_OUT; NH3_OUT; CH4_OUT; N2O_OUT; observation_functional_ID; observation_type; source_column_ID; source_class; source_time_bin; initial_stock_source_ID; observation_channel_ID; y_s_kg; q_challenge_sc_kg; y_challenge_on_sj; y_challenge_off_sj; challenge_flow; challenge_mixture; challenge_T; challenge_P; challenge_water_fraction; calibration_geometry; calibration_matrix; calibration_state_domain; A_s; a_ext_s; Sigma_s; calibration_covariance; all_raw_covariance; J; rank; conditioning; xhat_s; heldout_challenge_ID; heldout_known_source_kg; heldout_known_exterior_kg; validation_coverage; validation_residual_criterion; validation_recovery; validated_operating_state; y_sj; y_s; xhat_sc; exterior_path_ID; exterior_time_bin_k; k_grid_ID; k_start_s; k_end_s; exterior_coefficient_k; exterior_coefficient_c; RawExterior_s_k; a_ext_s_kc; NonSystemExterior_s_k; E_s_k; E_s_k_covariance; E_s_k_uncertainty_lower; E_s_k_uncertainty_upper; direction_class_k; OUT_s; IN_s; path_time_cadence; reversing_challenge_ID; reversing_challenge_recovery; instrument_response_time; subcell_reversal_evidence; sign_resolution_eligibility | 最终每参考流原子数量 |  |
| gas_source_gls | oxygen_in; oxygen_out; co2_out; co2_in; vapor_out; vapor_in; ammonia_out; methane_out; nitrous_out | 对化学组分s，源列c=(物理源区、实际时间格、源类别)，包括动物、饲料、已用垫料/排泄物、清洁、暂存废物及各独立识别非系统源；期初库存记忆须另测并作具标识初始库存列。照护源均不是空白。对各积分有符号管路组分通量、各独立实测空气/捕集组分库存端点或变化、各捕集外出记录，分别定义同步观测行j，单位kg。投运时冻结各物理观测泛函及协方差；y_sj是该泛函实际读数，不是重叠通道平衡之和。保留路径符号及相关性，嵌套通道是观测，不是可加外排清单。清单拟合前以各实际源区/时间独立可追溯已知组分注入或抽出q_challenge_sc_kg标定无量纲A_s[j,c]，实测混合气/流量/温压/干湿状态并配对挑战关闭观测；A_s[j,c]=(y_challenge_on_sj-y_challenge_off_sj)/q_challenge_sc_kg，采用同一单次仪器/背景修正。仅在无动物的受控匹配装置施加已知安全挑战；对真实运行状态验证实际几何、流量、水分、吸附/捕集和材料基质，不伤害动物。挑战关闭记录不得删真实照护负荷。以同批独立已知挑战在每个真实外界路径/时段格k标定索引a_ext_s[k,c]，包括完整观测期限内实测延迟释放/初始库存路径；逐带标识系数以a_ext_s_kc及真实k/c ID和完整协方差保存。按准确冻结路径/时间采样节奏验证反方向挑战回收及响应。汇总a_ext_s[c]=sum_k a_ext_s[k,c]只供核对，不替代索引行。观测拟合y_s之前冻结标定源ID、源与外界路径/时段格、A_s、每个a_ext_s[k,c]及协方差；不得用当前未知y_s反拟合A或源指纹。用独立实测正定观测协方差Sigma_s，仅算xhat_s=(A_s^T*Sigma_s^-1*A_s)^-1*A_s^T*Sigma_s^-1*y_s，允许有符号源贡献。逐k仅用NonSystemExterior_s_k=sum具声明非系统列c的a_ext_s[k,c]*xhat_sc及E_s_k=RawExterior_s_k-NonSystemExterior_s_k。须按gas_flux先作路径/时段不确定度可辨识的方向分类，再分别求OUT_s与IN_s；全期净量仅供核对。由保留独立标定核验满列秩、条件性及运行状态适用性；以完整一阶雅可比J传播y、A、全部索引a_ext_s[k,c]、RawExterior_s_k及挑战/库存的联合协方差：Cov(output)=J*Cov(all_raw)*J^T，保留交叉相关。独立留出的已知混合挑战不得用于A或Sigma，须在验证数据预先声明的投运扩展不确定度覆盖及残差准则内回收已知源及各外界路径/时段量（含两个方向）。秩缺失、初始库存未识别、源未覆盖、验证失败、漂移、观测时段缺失或运行状态超标定范围均阻断完成；不得正则化、合并源、重归一化已知部分或另选拟合使之通过。 | Q; cp_gas; path_ID; volume_ID; time; raw_mode_absolute; raw_zero_drift; actual_pipe_geometry; non_system_source_map; care_system_source_map; wet_flow_in; wet_flow_out; T_in; T_out; P_in; P_out; Z_in; Z_out; R; wet_n_in; wet_n_out; y_wet_H2O_in; y_wet_H2O_out; y_wet_in; y_wet_out; dry_n_in; dry_n_out; y_dry_in; y_dry_out; MW_s; opening_air_stock; closing_air_stock; capture_stock; capture_export; internal_generation; internal_transfer_ID; matched_background; source_isolation; matrix_recovery; blank; uncertainty; RawExterior_s; NonSystemExterior_s; Exterior_s; O_ENV; O_OUT; CO2_IN; CO2_OUT; H2O_IN; H2O_OUT; NH3_OUT; CH4_OUT; N2O_OUT; version; observation_functional_ID; observation_type; source_column_ID; source_class; source_time_bin; initial_stock_source_ID; observation_channel_ID; y_s_kg; q_challenge_sc_kg; y_challenge_on_sj; y_challenge_off_sj; challenge_flow; challenge_mixture; challenge_T; challenge_P; challenge_water_fraction; calibration_geometry; calibration_matrix; calibration_state_domain; A_s; a_ext_s; Sigma_s; calibration_covariance; all_raw_covariance; J; rank; conditioning; xhat_s; heldout_challenge_ID; heldout_known_source_kg; heldout_known_exterior_kg; validation_coverage; validation_residual_criterion; validation_recovery; validated_operating_state; y_sj; y_s; xhat_sc; exterior_path_ID; exterior_time_bin_k; k_grid_ID; k_start_s; k_end_s; exterior_coefficient_k; exterior_coefficient_c; RawExterior_s_k; a_ext_s_kc; NonSystemExterior_s_k; E_s_k; E_s_k_covariance; E_s_k_uncertainty_lower; E_s_k_uncertainty_upper; direction_class_k; OUT_s; IN_s; path_time_cadence; reversing_challenge_ID; reversing_challenge_recovery; instrument_response_time; subcell_reversal_evidence; sign_resolution_eligibility | xhat_s; 索引a_ext_s_kc; NonSystemExterior_s_k; E_s_k; 联合路径/时段协方差; 验证结果 |  |
| kf_water | feed; litter; nesting; peroxide; bedding_waste; carcass_waste; effluent_waste; carrier_waste | 只用一种原始绝对容量法卡尔费休提取/滴定模式，预调滴定池、双铂电位终点，不自动扣漂移/空白。保留真实终点设置、提取溶剂身份/批次、密闭提取温度/时间、湿样m_sample_g、完整实际提取液m_extract_g及滴定份样m_aliquot_g。各标准/样本/空白用原始滴定管体积V_raw_mL和同历时/操作配对空加样池空白B_cell_mL；B_cell已含池漂移一次，不再扣漂移。滴定度t_mg_mL=certified_standard_water_mg/(V_std_raw_mL-B_std_cell_mL)，采用真实有证交付水质量及同次原始标准。样本提取水E_s_mg=t_mg_mL*(V_s_raw_mL-B_s_cell_mL)*(m_extract_g/m_aliquot_g)。独立溶剂/过程提取空白E_b_mg=t_mg_mL*(V_b_raw_mL-B_b_cell_mL)*(m_blank_extract_g/m_blank_aliquot_g)*(m_solvent_sample_g/m_solvent_blank_g)。溶剂空白与池空白互斥，不重复修正溶剂/漂移。独立处理的等基质质量份样，R_water=(E_spiked_net_mg-E_unspiked_net_mg)/certified_spike_water_mg，其中各E_net已扣自身匹配提取空白。样本水W_sample_mg=(E_s_mg-E_b_mg)/R_water；f_water_kgkg=W_sample_mg/(1000*m_sample_g)；代表批水kg=represented_wet_lot_kg*f_water_kgkg，按真实抽样放大及实测样间不确定度。样本/份样/溶剂质量与回收须已知正值，并具以匹配同状态基质独立有证总水参考核验真实均匀代表提取（仅游离水加标回收不证明内在/结合水释放）、有证/体积/秤校准及完整不确定度传播；修正后负值须查明，不截零。初始和终末破坏样本为真实代表部分的不同sample_ID，已消耗初始份样不得再采。各提取份样、溶剂废物及余样按实际实测样本/去向一次链接。各实际基质（含接触过氧化氢材料）的投运试验须将已知水加标、独立配制已知过氧化氢挑战及未加标匹配基质经完整提取/温度/时间/终点链独立组合，保留原滴定曲线、挑战浓度及回收/偏差协方差。仅在真实状态范围内过氧化物/氧化剂/基质副反应偏差不能区别于独立建立的已验证扩展不确定度包络时准入此模式。不得从名义配方推断无干扰、扣理论过氧化氢水、热分解质量或借用其他基质回收；验证失败/未知均未完成，须审定方法修订。不以干燥重差测水。 回收加标用独立有证纯水参考并实称交付：certified_spike_water_mg=1000*spike_delivered_mass_g*spike_certified_water_mass_fraction。不得在该加标中暗含未测载体溶剂水；纯度和交付不确定度与滴定标准校准分开保留。 | Q; cp_material; cp_waste; source_ID; lot; retained_unsoiled_reuse_ID; m0; W; I; BOM; composition; water_assay; sample_ID; sample_fate; withdrawal_ID; q_direct_h; q_shared; a_h; all_reserved_source_qty; reserved_source_qty_h; preloss; G_feed; G_litter; G_nesting; G_peroxide; current_states; final_exports; version; endpoint_ID; retained_portion_ID; sample_event_ID; m_sample_g; m_extract_g; m_aliquot_g; V_s_raw_mL; B_s_cell_mL; certified_standard_water_mg; V_std_raw_mL; B_std_cell_mL; t_mg_mL; V_b_raw_mL; B_b_cell_mL; m_blank_extract_g; m_blank_aliquot_g; m_solvent_sample_g; m_solvent_blank_g; E_s_mg; E_b_mg; E_spiked_net_mg; E_unspiked_net_mg; certified_spike_water_mg; R_water; W_sample_mg; f_water_kgkg; represented_wet_lot_kg; extraction_solvent_ID; extraction_T; extraction_time; endpoint_settings; raw_titration_curve; known_peroxide_challenge; matrix_side_reaction_bias; assay_covariance; assay_validation_coverage; spike_delivered_mass_g; spike_certified_water_mass_fraction; carrier_ID; consignment_ID; attempt_ID; return_ID; owner_map; original_pool; state; opening_kg; generated_kg; returned_kg; state_mass_change; dispatched_kg; sample_exit_kg; observed_closing_kg; confirmed_missing_kg; residual; V_eff; rho_eff; T; U_bedding; U_carcass; U_effluent; U_carrier; treatment_stage; receiver; provider_D; segment_ID; preceding_event_ID; next_event_ID; M_start_kg; M_end_kg; start_tare_kg; end_tare_kg; start_time; end_time; initial_sample_ID; terminal_sample_ID; f_start; f_end; delta_wet; delta_water; delta_nonwater; predicted_closing_kg; first_dispatch_gate_ID; D_attempt_kg; R_attempt_kg; final_treatment_intake_ID; final_treatment_intake_net_kg; completion_evidence_ID; actual_processed_qty; actual_processed_unit; partial_provider_source_ID; partial_provider_D; partial_provider_vector; V_dispatch_eff; rho_dispatch_eff; V_intake_eff; rho_intake_eff; filled_pycnometer_kg; tare_pycnometer_kg; calibrated_pycnometer_m3 | t_mg_mL; E_s_mg; E_b_mg; R_water; W_sample_mg; f_water_kgkg; 代表批水kg | metrohm-kf-faq |
| wet_state_change | bedding_waste; carcass_waste; effluent_waste; carrier_waste | 各真实载体历史在每次加入、取出、退回、发出、采样或保管事件处分段。相邻事件间留存portion_ID须实物隔离/识别同一剩余部分；校准净M_start_kg在前事件后称，M_end_kg在后事件前称，皮重独测并记真实时间。段内不得有未记录加入/移出。按kf_water取得不同初终代表性破坏sample_ID：初样在M_start前移出，终样在M_end后移出；各sample_exit仅在邻接事件台账计一次。各端点须验证代表抽样、真实拆分/回收/放大及不确定度；样本不是可互换的已消耗材料。同一留存部分delta_wet=M_end_kg-M_start_kg；delta_water=M_end_kg*f_end-M_start_kg*f_start；delta_nonwater=M_end_kg*(1-f_end)-M_start_kg*(1-f_start)。state_mass_change=sum实际互斥段delta_wet，独立于全局期初/期末库存余差测量。水与非水变化仅诊断状态，不另作投入/产出或推断外排。实际转移/新增部分及样本各记事件量，不同时进入留存段变化；部分/端点/回收未匹配保留未知，不作闭账修正。湿变化不改变冻结原发出m0及已归属G。 | Q; cp_waste; carrier_ID; consignment_ID; attempt_ID; return_ID; source_ID; owner_map; original_pool; state; opening_kg; generated_kg; returned_kg; state_mass_change; dispatched_kg; sample_exit_kg; observed_closing_kg; confirmed_missing_kg; residual; V_eff; rho_eff; T; U_bedding; U_carcass; U_effluent; U_carrier; treatment_stage; receiver; provider_D; version; sample_ID; endpoint_ID; retained_portion_ID; sample_event_ID; sample_fate; m_sample_g; m_extract_g; m_aliquot_g; V_s_raw_mL; B_s_cell_mL; certified_standard_water_mg; V_std_raw_mL; B_std_cell_mL; t_mg_mL; V_b_raw_mL; B_b_cell_mL; m_blank_extract_g; m_blank_aliquot_g; m_solvent_sample_g; m_solvent_blank_g; E_s_mg; E_b_mg; E_spiked_net_mg; E_unspiked_net_mg; certified_spike_water_mg; R_water; W_sample_mg; f_water_kgkg; represented_wet_lot_kg; extraction_solvent_ID; extraction_T; extraction_time; endpoint_settings; raw_titration_curve; known_peroxide_challenge; matrix_side_reaction_bias; assay_covariance; assay_validation_coverage; segment_ID; preceding_event_ID; next_event_ID; M_start_kg; M_end_kg; start_tare_kg; end_tare_kg; start_time; end_time; initial_sample_ID; terminal_sample_ID; f_start; f_end; delta_wet; delta_water; delta_nonwater; predicted_closing_kg; first_dispatch_gate_ID; D_attempt_kg; R_attempt_kg; final_treatment_intake_ID; final_treatment_intake_net_kg; completion_evidence_ID; actual_processed_qty; actual_processed_unit; partial_provider_source_ID; partial_provider_D; partial_provider_vector; V_dispatch_eff; rho_dispatch_eff; V_intake_eff; rho_intake_eff; filled_pycnometer_kg; tare_pycnometer_kg; calibrated_pycnometer_m3; spike_delivered_mass_g; spike_certified_water_mass_fraction | delta_wet; delta_water; delta_nonwater; state_mass_change |  |
| utility_quantities | electricity; drinking_water; cleaning_water | 逐实际电母回路e，K_parent_e=(meter_end_e-meter_start_e)*registered_meter_factor，单位kWh。按真实回路/时间/状态建立互斥源分区：专用直接源、共享活动源、设备空闲/固定源、房间固定源和笼服务源。K_parent_e=sum K_direct_eh+sum K_shared_ek+K_excluded_e；仅母表原已包含且另有准确实测的提供方内含同一阶段可进入K_excluded_e。不得扣互斥提供方表或母表两次。各子源只计一次并对真实母表，不一概按销售分配。源组分k，K_eh=K_direct_eh+sum_k K_shared_ek*d_ekh/sum_all_h d_ekh。仅用离散同步真实活动时段l：delta_active_seconds_l=active_interval_end_s_l-active_interval_start_s_l；d_ekh=sum_l(mean_actual_input_W_l*delta_active_seconds_l)/3600000，单位kWh，保留每真实设备/任务/失败尝试。mean_actual_input_W_l是同一l内同步实际输入功率样本的实测时间加权均值，不是铭牌功率。active_input_W保留原功率轨迹；actual_active_seconds=sum_l delta_active_seconds_l只供核对，不再作乘数或时间积分。各l归于唯一源/组分/受益者/状态图，并须有校准、实际边界时间和足够分辨率；缺时段或状态变化未解即未完成；优先专用分表量，并先移出再构成共享余量。设备空闲/固定d=预留设备秒；房间固定d=服务m2*实际秒；笼服务d=预留笼m3*实际秒。这些是独立k池，不汇成一个驱动。分母须为已知正的全部受益量，包含空置、闭店、失败及备用预留；未知/零则未解。E_MJ=3.6*sum_e K_eh，最终电力=E_MJ/Q。供入计量水用water_mass自身m3直接/共享逐遍公式，不用电力驱动。最终归一化前保留实测排除量、源母表ID及原归属版本。 | Q; cp_support; cp_water; source_ID; meter_ID; parent_scope; V_drink; V_clean; refill; residual; leak; sample_ID; T; rho; cleaned_m2_h; all_cleaned_m2; q_direct_h; q_shared; a_h; retention; reuse; version; reading_start_m3; reading_end_m3; V_direct_eh; V_shared_e; cleaned_m2_eh; all_cleaned_m2_e; V_eh; V_dispatch_eff; rho_dispatch_eff; V_intake_eff; rho_intake_eff; filled_pycnometer_kg; tare_pycnometer_kg; calibrated_pycnometer_m3; kWh; E_MJ; active_device_h; reserved_device_h; all_reserved_device_h; served_m2_h; all_served_m2_h; cage_m3_h; all_cage_m3_h; carrier_ID; N_box; all_reserved_carrier_count; reserved_carrier_count_h; BOM; W; I; source_owner; electric_parent_ID; source_component_ID; source_state; meter_start_e; meter_end_e; registered_meter_factor; K_parent_e; K_direct_eh; K_shared_ek; K_excluded_e; exclusion_same_stage_evidence; active_input_W; actual_active_seconds; reserved_device_seconds; served_m2; reserved_cage_m3; actual_seconds; d_ekh; all_driver_d_ek; K_eh; active_interval_ID_l; active_interval_start_s_l; active_interval_end_s_l; mean_actual_input_W_l; delta_active_seconds_l; synchronized_power_samples; active_interval_mapping; power_time_calibration | K_eh; E_MJ; V_eh; 已归属公用量原量 |  |
| transport_quantities | loaded_freight; empty_freight; idle_freight | 逐车次源e及模式m保留准确活动单位U_m（载货tkm、空驶vehiclekm、有动力静止vehicleh）、实际原活动n_em及同单位提供方原D_e。原实物载货活动=sum actual_payload_kg_c*loaded_km_c/1000；空驶为actual_empty_vehiclekm；空闲为measured_powered_stationary_seconds/3600。匹配已归一化提供方给原D_e对应向量z_er时，底层原交换N_er=z_er*D_e，不直接用z_er；活动单位不匹配须审定匹配原子扩展，不以猜测载荷换算。每源选一种真实attribution_level：trip、consignment、original或exact_final_owner。trip层载货a_emc=actual binding payload_capacity_c/sum_all_c payload_capacity_c，容量按有据限制量实测kg或占用m3；空驶=frozen_reserved_capacity_c*empty_km_c/sum_all_c(frozen_reserved_capacity_c*empty_km_c)；空闲=frozen_reserved_capacity_c*idle_h_c/sum_all_c(frozen_reserved_capacity_c*idle_h_c)。直接托运载货湿载荷tkm保留为实物核对；按车次分配tkm是归属源服务量，不得冒充该托运实物载荷tkm。托运到原件层b_emci：载货为实际原份额占用限制容量_i/该托运全部实际份额容量；空驶/空闲为该原份额冻结预留容量*其模式距离/时间除全部原件预留对应量。用同状态实测实物portion_ID，含失败/未用预留，不仅对已知部分重归一化。最终c_ih按原源类型固定：动物事件用cp_animals原责任/池独热；耗材用material_ownership首次使用G_ih/m0_i；独立资产用assets_history的e_ih/L_i或最终e_ih/E_i；整股废物载体用实测最终责任部分kg/同状态整载体kg，或source_share已固定逐遍清洁面积图，不再用内含配方G。保留实际分子/分母、同单位及原责任/池/版本。全共享源q_emh=n_em*sum_c sum_i(a_emc*b_emci*c_ih)；底层提供方交换为N_er乘完全相同剩余比例。attribution_level为consignment时仅将准确具名c的既有a层置1；为original时仅跳过其准确a与b；仅证据绑定exact_final_owner/源/池/版本才跳过全部。最终直接实测q_direct_emh优先，先从源活动扣sum direct，仅对对账共享余量应用剩余比例，再q_emh=q_direct_emh+q_shared_emh。T_loaded/T_empty/T_idle各以自身单位汇总已完成最终责任归属量后除Q一次；同源/阶段的直接实物托运模式与源服务分配模式互斥。失败/部分处理运输保持真实且独立于U。 D_e为声明归属层同一存档源/范围的实际原活动U_m量，归一化z_er为每1 U_m交换；要求D_e=n_em。供应模块原以d_module U_m声明时，先将实际模块向量除d_module表达每1 U_m，再乘实测n_em；d_module及此缩放证据与实际源D_e分开保留。原整源向量不得再乘D_e。 明确分母字段：a_loaded_ec=payload_capacity_c/all_payload_capacity；a_empty_ec=frozen_reserved_capacity_c*empty_km_c/all_consignment_empty_capacitykm；a_idle_ec=frozen_reserved_capacity_c*idle_h_c/all_consignment_idle_capacityh。各all_*来自冻结完整对应托运图求和。b_loaded_ci=original_portion_capacity_i/all_consignment_portion_capacity；b_empty_ci=original_reserved_capacity_i*empty_km_i/all_original_empty_capacitykm；b_idle_ci=original_reserved_capacity_i*idle_h_i/all_original_idle_capacityh，各all_*来自该托运完整原份额预留图。材料i的m0_i和G_ih必须对应准确已运original portion_ID及实测取用到责任历史，不用无关整批均摊；保留origin_lot_ID和实际原参考份额质量。仅知整批历史却不能恢复已运部分受益者时，责任未完成。n_shared_em=n_em-sum_h q_direct_emh；q_shared_emh=n_shared_em*sum_c sum_i(a_emc*b_emci*c_ih)，仅用记录attribution_level剩余层；q_emh=q_direct_emh+q_shared_emh。同源n_em为正时N_erh=N_er*q_emh/n_em；非零提供方原向量却对应活动零/未知者不得用此比例，须真实不同源/单位扩展，不置0。 | Q; cp_transport; cp_material; cp_assets; cp_animals; cp_waste; original_ID; individual_identity_evidence; nonpregnancy_evidence; stage_evidence; housing_evidence; event_ID; transfer_ID; event_class; species; sex; age; health; arrival_kg; actual_biomass_kg; measured_biomass_state_change_kg; sample_exit_kg; sample_fate; observed_count; original_pool; cutoff; final_acceptance; S; F; T; O; W_i; I_i; N_F; H; X_customer; X_external; confirmed_missing; sacrificial_whole; source_owner; version; body_interval_ID; start_original_ID; end_original_ID; start_body_net_kg; end_body_net_kg; start_body_tare_kg; end_body_tare_kg; body_start_time; body_end_time; no_custody_change_evidence; actual_feed_drink_excretion_records; sacrificed_initial_original_ID; sacrificed_terminal_original_ID; full_body_assay_recovery; source_ID; lot; retained_unsoiled_reuse_ID; m0; W; I; BOM; composition; water_assay; sample_ID; withdrawal_ID; q_direct_h; q_shared; a_h; all_reserved_source_qty; reserved_source_qty_h; preloss; G_feed; G_litter; G_nesting; G_peroxide; current_states; final_exports; endpoint_ID; retained_portion_ID; sample_event_ID; m_sample_g; m_extract_g; m_aliquot_g; V_s_raw_mL; B_s_cell_mL; certified_standard_water_mg; V_std_raw_mL; B_std_cell_mL; t_mg_mL; V_b_raw_mL; B_b_cell_mL; m_blank_extract_g; m_blank_aliquot_g; m_solvent_sample_g; m_solvent_blank_g; E_s_mg; E_b_mg; E_spiked_net_mg; E_unspiked_net_mg; certified_spike_water_mg; R_water; W_sample_mg; f_water_kgkg; represented_wet_lot_kg; extraction_solvent_ID; extraction_T; extraction_time; endpoint_settings; raw_titration_curve; known_peroxide_challenge; matrix_side_reaction_bias; assay_covariance; assay_validation_coverage; spike_delivered_mass_g; spike_certified_water_mass_fraction; trip_ID; leg_ID; consignment_ID; original_owner; loaded_kg; loaded_km; empty_km; idle_h; binding_capacity_unit; reserved_capacity; all_reserved_capacity; payload_share; source_share; owner_share; attribution_level; provider_D; included_stages; T_loaded; T_empty; T_idle; mode_m; U_m; n_em; D_e; z_er; N_er; actual_payload_kg_c; loaded_km_c; actual_empty_vehiclekm; measured_powered_stationary_seconds; payload_capacity_c; all_payload_capacity; frozen_reserved_capacity_c; empty_km_c; idle_h_c; original_portion_ID; original_portion_capacity_i; all_consignment_portion_capacity; original_reserved_capacity_i; all_original_mode_reservations; a_emc; b_emci; c_ih; owner_rule_ID; owner_numerator; owner_denominator; owner_unit; G_ih; m0_i; e_ih; L_i; E_i; final_owner_carrier_portion_kg; whole_same_state_carrier_kg; prior_attribution_evidence; q_direct_emh; n_shared_em; q_shared_emh; q_emh; d_module; original_module_vector; normalized_per_unit_vector; module_scaling_evidence; all_consignment_empty_capacitykm; all_consignment_idle_capacityh; empty_km_i; idle_h_i; all_original_empty_capacitykm; all_original_idle_capacityh; a_loaded_ec; a_empty_ec; a_idle_ec; b_loaded_ci; b_empty_ci; b_idle_ci; origin_lot_ID; original_reference_portion_mass; N_erh; asset_ID; model; full_BOM; vector_manufacture; vector_install; vector_freight; maintenance_event; vector_EOL; e_jh; L_j; E_j; beneficiary; historical_version; f_old; f_new; H_cage; AH_building; H_pos; H_light; H_fan; H_water_heater; H_space_heater; H_tool; excluded_operation; carrier_ID; attempt_ID; return_ID; owner_map; state; opening_kg; generated_kg; returned_kg; state_mass_change; dispatched_kg; observed_closing_kg; confirmed_missing_kg; residual; V_eff; rho_eff; U_bedding; U_carcass; U_effluent; U_carrier; treatment_stage; receiver; segment_ID; preceding_event_ID; next_event_ID; M_start_kg; M_end_kg; start_tare_kg; end_tare_kg; start_time; end_time; initial_sample_ID; terminal_sample_ID; f_start; f_end; delta_wet; delta_water; delta_nonwater; predicted_closing_kg; first_dispatch_gate_ID; D_attempt_kg; R_attempt_kg; final_treatment_intake_ID; final_treatment_intake_net_kg; completion_evidence_ID; actual_processed_qty; actual_processed_unit; partial_provider_source_ID; partial_provider_D; partial_provider_vector; V_dispatch_eff; rho_dispatch_eff; V_intake_eff; rho_intake_eff; filled_pycnometer_kg; tare_pycnometer_kg; calibrated_pycnometer_m3 | q_emh; N_er已归属向量; T_loaded; T_empty; T_idle |  |
| backend_quantities | backend | 各实际后台源e保留准确合同/源/阶段、提供方向量V_er、原分母D_e及单位U_e。V已归一化时恢复底层原交换N_er=V_er*D_e；原整源向量则直接用，不再乘D。活动处理源用实际processing_seconds_e及逐明细直接秒p_direct_eh；共享余量p_shared_e=processing_seconds_e-sum_h p_direct_eh，p_eh=p_direct_eh+p_shared_e*actual_line_processing_s_eh/all_line_processing_s_e。订阅/空闲源另用真实source_interval_h_e及独立观测端点预留，H_eh=H_direct_eh+H_shared_e*reserved_endpoint_s_eh/all_reserved_endpoint_s_e，其中H_shared_e=source_interval_h_e-sum_h H_direct_eh。分母含全部实际明细/端点及失败/未用预留，且总量须已知正值。底层源比例：处理源为p_eh/processing_seconds_e，订阅源为H_eh/source_interval_h_e；各N_er仅乘自身匹配比例一次。不以订阅小时除处理小时或视作同一源分母。实际一个完整包合同可保留backend，但其源记录必须保留该有类型向量集合。H_backend仅计合同交付gate实测已归属规范包服务h：bundle_h_eh=bundle_h_direct_eh+bundle_h_shared_e*reserved_bundle_gate_seconds_eh/all_reserved_bundle_gate_seconds_e，覆盖全部原预留已交付/失败包期间。此gate量不是源处理h与订阅h之和。匹配提供方每包h向量须由独立归属底层原交换除同一已归属bundle_h_eh得到，保留各源ID/单位/D及零产出源负荷，再H_backend=sum bundle_h_eh，backend=H_backend/Q。gate/源分母为零或未知、合同重叠未拆、提供方gate未实测或源向量缺失均阻断完成，不以收费订阅小时或建模者自选驱动替代。 存档归一化源的D_e为其准确源范围实际原处理秒或订阅小时，不是通用服务单位模块分母；归一化V_er是每1 U_e交换。D_e须等于源比例使用的实测完整源活动。以d_module U_e给出的模块须先除d_module再乘该实际活动，模块分母和实际源分母分开保留。合同gate小时为真实有证预留完整包可用小时，包含同一合同明确约定的真实失败/空闲义务，不是假设成功任务小时或源单位之和。 | Q; cp_backend; contract_ID; source_ID; original_D; vector; included_stages; event_ID; line_ID; actual_processing_s; all_processing_s; source_interval_h; reserved_endpoint_s; all_reserved_endpoint_s; component_scope; H_backend; source_owner; original_pool; version; U_e; D_e; V_er; N_er; source_quantity_mode; processing_seconds_e; p_direct_eh; p_shared_e; actual_line_processing_s_eh; all_line_processing_s_e; p_eh; source_interval_h_e; H_direct_eh; H_shared_e; reserved_endpoint_s_eh; all_reserved_endpoint_s_e; H_eh; bundle_delivery_gate_ID; bundle_h_direct_eh; bundle_h_shared_e; reserved_bundle_gate_seconds_eh; all_reserved_bundle_gate_seconds_e; bundle_h_eh; per_bundle_h_vector; source_stage_deduplication; d_module; original_module_vector; normalized_per_unit_vector; module_scaling_evidence; actual_bundle_availability_evidence | p_eh; H_eh; 已归属N_er; bundle_h_eh; H_backend; per_bundle_h_vector |  |
| treatment_quantities | bedding_waste; carcass_waste; effluent_waste; carrier_waste | 载体j保留不同first_dispatch_gate_ID、各D_attempt_kg/R_attempt_kg及final_treatment_intake_ID。D_attempt是每次真实向外移动发出秤的同状态净质量；R_attempt为实际实物退回质量。即使处理失败，它们仍是运输和库存量。U_j=sum具有匹配完整处理提供方全部声明链确已完成证据的原份额唯一final_treatment_intake_net_kg。U称量gate是处理前匹配处理入料，并链接后续完成证据；不是处理后灰/产物质量、首次发运质量、首次接收签收或重复失败入料。发出/接收质量不同时，保留两真实读数及状态/样本/变化/拒收证据与不确定度，不暗换量或修库存。整载体直接细分/责任图仅对U用一次，不用内含源G。即使U=0，失败入料、拒收、中间处理、部分加工、实际样本及全部退回/再发运运输仍强制纳入。每项实际发生未完整处理事件保留提供方源/阶段、实际处理量/单位及原分母/向量，恢复原向量并去准确重叠，数据集完成前须有匹配具名原子服务/材料/排放扩展。不得给部分量套完整处理提供方或暗删真实负荷；中间处理/去向未解即未完成。 | Q; cp_waste; cp_transport; trip_ID; leg_ID; consignment_ID; source_ID; original_owner; original_pool; loaded_kg; loaded_km; empty_km; idle_h; binding_capacity_unit; reserved_capacity; all_reserved_capacity; payload_share; source_share; owner_share; attribution_level; provider_D; included_stages; T_loaded; T_empty; T_idle; version; mode_m; U_m; n_em; D_e; z_er; N_er; actual_payload_kg_c; loaded_km_c; actual_empty_vehiclekm; measured_powered_stationary_seconds; payload_capacity_c; all_payload_capacity; frozen_reserved_capacity_c; empty_km_c; idle_h_c; original_portion_ID; original_portion_capacity_i; all_consignment_portion_capacity; original_reserved_capacity_i; all_original_mode_reservations; a_emc; b_emci; c_ih; owner_rule_ID; owner_numerator; owner_denominator; owner_unit; G_ih; m0_i; e_ih; L_i; E_i; final_owner_carrier_portion_kg; whole_same_state_carrier_kg; prior_attribution_evidence; q_direct_emh; n_shared_em; q_shared_emh; q_emh; d_module; original_module_vector; normalized_per_unit_vector; module_scaling_evidence; all_consignment_empty_capacitykm; all_consignment_idle_capacityh; empty_km_i; idle_h_i; all_original_empty_capacitykm; all_original_idle_capacityh; a_loaded_ec; a_empty_ec; a_idle_ec; b_loaded_ci; b_empty_ci; b_idle_ci; origin_lot_ID; original_reference_portion_mass; N_erh; carrier_ID; attempt_ID; return_ID; owner_map; state; opening_kg; generated_kg; returned_kg; state_mass_change; dispatched_kg; sample_exit_kg; observed_closing_kg; confirmed_missing_kg; residual; V_eff; rho_eff; T; U_bedding; U_carcass; U_effluent; U_carrier; treatment_stage; receiver; sample_ID; endpoint_ID; retained_portion_ID; sample_event_ID; sample_fate; m_sample_g; m_extract_g; m_aliquot_g; V_s_raw_mL; B_s_cell_mL; certified_standard_water_mg; V_std_raw_mL; B_std_cell_mL; t_mg_mL; V_b_raw_mL; B_b_cell_mL; m_blank_extract_g; m_blank_aliquot_g; m_solvent_sample_g; m_solvent_blank_g; E_s_mg; E_b_mg; E_spiked_net_mg; E_unspiked_net_mg; certified_spike_water_mg; R_water; W_sample_mg; f_water_kgkg; represented_wet_lot_kg; extraction_solvent_ID; extraction_T; extraction_time; endpoint_settings; raw_titration_curve; known_peroxide_challenge; matrix_side_reaction_bias; assay_covariance; assay_validation_coverage; segment_ID; preceding_event_ID; next_event_ID; M_start_kg; M_end_kg; start_tare_kg; end_tare_kg; start_time; end_time; initial_sample_ID; terminal_sample_ID; f_start; f_end; delta_wet; delta_water; delta_nonwater; predicted_closing_kg; first_dispatch_gate_ID; D_attempt_kg; R_attempt_kg; final_treatment_intake_ID; final_treatment_intake_net_kg; completion_evidence_ID; actual_processed_qty; actual_processed_unit; partial_provider_source_ID; partial_provider_D; partial_provider_vector; V_dispatch_eff; rho_dispatch_eff; V_intake_eff; rho_intake_eff; filled_pycnometer_kg; tare_pycnometer_kg; calibrated_pycnometer_m3; spike_delivered_mass_g; spike_certified_water_mass_fraction | D_attempt_kg; R_attempt_kg; U_bedding; U_carcass; U_effluent; U_carrier; 实际部分阶段向量 |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| quantity_quality | all inventory rows | 要求事先固定池全覆盖、可追溯实际记录、校准秤/表/分析仪、供应BOM/配方和健康证据；各条件不存在声明须经全期间证据检查。区分实测不存在、未测、未知和低于检出限。未知不等于0，数值例子不作默认或法定限值。完成要求原台账、物种/基质回收、全部提供方向量/阶段、原子身份绑定和不确定度审查，以及准确过程/协议/行关联。即使顾客销售禁止破坏测试，独立牺牲QC仍可进行；整只牺牲者无有效服务并仅一次进入F/暂存/样本台账。 | 实际原源/现场/提供方/校准记录及独立审查 |
| completion_quality | all inventory rows | 本候选不含现场已观测数值、核实天工身份或科学批准排放模型。数据集完成须逐卡有官方直读响应：准确UUID、观测公开状态、正式双语名、类型、属性/单位及介质匹配，并有全现场/提供方/基质证据。近名搜索或服务账单自身不完成身份或背景。机械及双语对齐检查后科学审查仍待完成。 | 实际原源/现场/提供方/校准记录及独立审查 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_closure | all inventory rows | Q<=0、有符号余差未解、原责任缺失、源重复归属、气体干湿基准错配、遗漏空驶/空闲/失败期间、提供方阶段无支持或实际交换未解均拒绝完成。分别核对实测只数、生物量、源m0、当前湿废物、公用量母表、运输模式与资产全历史向量。数量闭合只作QA，不证明生态或福利有效性。 |  |
| validate_alignment | all inventory rows | 各卡及强制规则须在双语与生成指导中具相同ID、方向/类型、单位、公式、限定信息数组、门槛条件和义务强度。各协议限定一个过程并列其真实行。aligned/authored/atomic标记不是科学、接受映射或发布批准。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 全部完成后的增量RETAIL；可选独立GOODS加和 |
| excluded_use | 全叶覆盖、福利认证、科学批准、身份未绑定最终数据集 |
| required_metadata | 全部十二项参考限定信息、源/责任/池/版本和提供方原D |
| required_quality_disclosure | 身份/现场/提供方/基质/不确定缺口及科学待审状态 |
| update_trigger | 迟到退回、验收变化、真实配方/资产/设备/路线/源或寿命变化 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc622 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/622 | 狭窄相关品类及往往协助，不规定普遍必须协助 |
| un-cpc62214 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62214 | 021活体及041非食用活鱼；仓鼠为较窄路线 |
| defra-pets | official_guidance | https://www.gov.uk/government/publications/animal-activities-licensing-guidance-for-local-authorities/selling-animals-as-pets-licensing-statutory-guidance-for-local-authorities--2 | 一般5/6/9及H部分：成年叙利亚仓鼠单笼、饲料/水/垫料、卫生、隔离及实际护理/去向义务。英格兰许可背景，来源更新于2026年6月1日、保留快照2026年10月27日；不采为全球数值限值。 |
| sable-flow | method_factor | https://www.sablesys.com/deriving-the-respirometry-equations/ | 仅支持流量/组成物种平衡与进出不等警示；PCR双表/外边界方法为作者规定，须现场验证，不是来源已证零售因子。 |
| metrohm-kf-faq | method_factor | https://www.metrohm.com/en_au/discover/blog/20-21/frequently-asked-questions-in-karl-fischer-titration---part-2.html | 制造商关于氧化剂副反应、漂移及方法验证的定性警示；不采数值默认，也不证明本实际过氧化氢基质。kf_water为作者规定且须现场验证的方法。 |
