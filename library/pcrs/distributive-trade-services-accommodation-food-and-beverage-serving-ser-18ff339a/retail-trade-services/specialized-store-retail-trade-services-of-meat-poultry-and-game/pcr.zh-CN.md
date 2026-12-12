---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-meat-poultry-and-game
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 专门肉店柜台原厂密封金属罐装猪肉午餐肉零售

## 1. 范围与适用性

本较窄方法覆盖有人值守专门肉店柜台销售的原厂密封金属罐装、经热保存且含火腿的猪肉午餐肉。每个数据集固定一种实际同质配置g；品牌及装量为参数。参考对象为增量RETAIL服务。所有强制范围及完整性义务载于下列支持规则表。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-meat-poultry-and-game |
| classification_refs | CPC 3.0 62223; narrower; 专门店肉、禽及野味零售服务 |
| covered_products | 原厂密封金属罐内经热保存、常温稳定且含火腿的猪肉午餐肉专门肉店柜台服务；品牌、标称装量及型号为参数 |
| excluded_products | 活体动物；生鲜/冷藏/冷冻肉；非猪肉或混合物种、非午餐肉或不同保存路线；非金属/开封/分装商品；批发、配送及其他渠道 |
| representative_product | SPAM Classic 12 oz（340 g）、型号30074-13872仅为历史商业/配方案例；其他厂家/规格采用自身合格g及实际证据 |
| production_route | 供应商收货；标签/密封检查；常温干燥货架；有人值守柜台；顾客自提；受控退回及残余物 |
| market_state | 完整原厂未开封罐，已核实常温稳定标签；不宣称干物质或恒定质量 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 专门肉店柜台未开封 猪肉午餐肉 罐头零售 |
| 数量要求 | 一项最终有效原罐零售服务 |
| 性能要求 | SKU/批次匹配、密封完整且满足声明的标签/储存/交易验收条件；不隐含安全认证 |
| 使用寿命或周期 | 预先固定服务池至截止时间，后续修订原记录 |
| reference_flow_link | service_out |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 专门肉店柜台一罐未开封 猪肉午餐肉 罐头零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际SKU与地区; 批次及配方; 原始净灌装及完整容器物料清单; 常温稳定标签及密封; 实体专门店柜台渠道; 收货及最终验收门; 服务池与截止时间; 退回及责任状态; 支持源覆盖; 供应商版本及未解决身份 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | service_out; failed_can | 物品数量 | Item(s) | 原罐数量、实测内容物kg及完整废物kg独立；服务或载体不得用0.340换算。 |
| normalization | all inventory rows |  |  | 所有最终量均为每参考流、reference_flow，仅最终除Q一次，原始台账不预除。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 零售收货门实际未开封均质原罐 |
| starting_condition_role | 保管起点；失败制造/入场量仍明确纳入 |
| product_classification_scope | CPC 3.0 62223 narrower; group 211 |
| recursive_input_rule | 服务不递归为商品生产；failed_can为实际外部产品输入，不是排除的保管卫星流 |
| upstream_dataset_requirement | 经核实的供应商发运门均质W_F/N_F制造及独立F运输；成功S保留在独立GOODS |
| disclosure | 具有固定完成方法的具名核心及支持清单；披露所有未验证身份、数量、源包及科学审核状态 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope | all inventory rows | 要求实体专门肉店有人值守柜台购买并由顾客现场领取原厂未开封金属罐装、经热保存且常温稳定的含火腿猪肉午餐肉。核验实际地区批次标签、猪肉物种/火腿身份、完整配方和生产/放行记录、净装量及完整罐身/两端/接缝/内涂层/标签与供应二级包装。标称装量、品牌及型号不是准入门槛。排除活体动物、生鲜/冷藏/冷冻肉、其他物种或保存/产品路线、网购配送、批发、开罐/取样销售、分装及烹饪。独立破坏性常规质检经qa_support将未开封原件交独立实验室，仅一次转F且以sampled_exit_kg退出待运库存一次；实验室在完整服务内开罐并承担实测样品/载体处理，不再计作intact_can_waste发运。 | un-cpc-62223; hormel-classic; hormel-formulation; usda-canned |
| class_scope | all inventory rows | 可复用类别为原厂密封金属罐装、含火腿的热保存猪肉午餐肉，在实体专门肉店柜台未开封销售；配方比例/添加剂和装量为实际g值，不继承SPAM默认值，不宣称整叶或全部肉类覆盖。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家或包装规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均袋/罐或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62223; hormel-classic; hormel-formulation; usda-canned |
| route | all inventory rows | 常温干燥货架路线要求全期温度/标签及密封检查，不冷藏商品。须证明直接/共享/房东/租赁/临时/备用服务空间在营业/闭店/闲置/维护期间不存在服务本路线的供暖、制冷、外购热、固定燃烧及制冷剂设备。照明、零售信息技术和安防用电仍纳入。纳入路线使用数字源记录/收据，顾客自提且零售商不另加袋/标签；须核实全期无打印记录、零售另加包装、独立搬运车辆及独立开箱工具。纸箱徒手开启且商品人工搬运。出现这些排除的路线活动为不适用，不能记零消耗。设备覆盖未知时本路线不完整；不得把制冷剂/燃料设零或推广到其他肉柜。出现渗漏/开罐/受损罐物料转移或新增包装，须先增加实际状态卡、协议及双语投影才可完整。 必需测量所用本地日常balance_support及实际物理温度logger_support仍纳入，既有无服务供暖/制冷设备范围不排除这些仪器。 | hormel-classic; usda-canned |
| responsibility | failed_can; service_out | RETAIL为收货门至最终柜台服务的增量系统，包括失败原件制造及其独立入场运输、实际逆向移动、废物及全部支持模块。每个original_ID当前仅有一种责任：S为最终有效服务，F为终结零售失败或日常质检牺牲，T为有证据的持续责任转移，O为开放待定。W_i是供应商发运门完整原件肉及经核实原包装制造量；I_i是独立发运至收货运输。均质F原件通过failed_can一次展开sum(W_i for F)，不得再加W_F。S制造和入场运输排除在RETAIL外，仅可在另名GOODS系统中加一次。T/O保留具名原始责任方及开放义务。即使无实物退回，撤销验收也替换原S状态；纯财务退款不撤销验收。责任转移不是实物交换。 | ghg-product |
| custody_fate | failed_can; service_out | 外部保留但无最终合格验收的原件不是服务，也不是零售商废物。须记录具名接收方、实际状态、保管及持续W_i/I_i责任；供应商退回须有实际接收回执及持续责任方。真实移动与S/F/T/O变化独立保留；内部转移ID在汇总抵销。不得删除未验收外部保留或把其背景分配为虚构零售处理。 | ghg-product |
| modules | all inventory rows | RETAIL包括核心及下列具名支持卡，必须纳入建筑壳体及固定装置、货架/柜台、照明及信息技术/安防/支付/管理资本和运行、网络/后台服务、日常质检、实际F入场运输、逆向及支持运输、修理和终端资产。以实际原子源向量及下列固定驱动量执行capital_method、support_method、transport_method及complete_method；缺席模块须有全期签署证据。每张支持卡固定一个实际可计量产品或服务及其原始活动。在该身份下按实际型号/实例/供应商分别记录，绝不能把异质型号向量当作一个物品相加。身份、数量或包证据未知须明确保留。缺失源或供应商边界不得用金额、零或泛化扩展声明替代。 | ghg-product |
| waste_gate | intact_can_waste; carton_waste | intact_can_waste仅覆盖实际整罐未开封报废且有同状态接收证明的罐头；其数量包括实测完整罐及所含肉，绝不能用0.340 kg名义量替代载体质量或视为纯金属流。直接发运净kg为D；独立称重接收门kg为R。货权实物流、退回与最终完全处理量U不同。拒收/部分处理须保留实际运输/搬运/处理，完整处理前须补实际变化状态行。整载体处理一次纳入肉及金属，不再排放所含组分或另给金属抵扣。carton_waste为实测含水状态的原瓦楞纸板，不含罐头或捆带；其中源组分不得在别处重复输出。 | usda-canned |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 原罐柜台服务 | required | scope及route | 服务及失败制造 | Q |
| cleaning | 合同地面清洁 | required | 实际合同完整服务包 | 支持清洁 | Q |
| waste | 残余载体交接 | conditional | 实际载体存在；不存在须签署缺席证据；未知不完整 | 整载体处理 | Q |
| support | 必需外部支持完成 | required | 固定模块完成；不得隐性排除 | 逐源原子扩展 | Q |

### 过程：原罐柜台服务 (`retail`)

#### 输入

##### 产品流

###### 入场电表交流电 (`electricity_in`)

收货、密封/日期检查、干燥储存、柜台及纳入的信息技术/安防支持的实测电力，不用名义设备功率。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：3.6*E_h/Q MJ
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power`
- 来源：

###### 供应商发运门原厂未开封 猪肉午餐肉 整罐，零售失败责任 (`failed_can`)

每个F原件一次完整原件制造背景，含经核实的完整原包装。入场运输独立。它不是服务、当前废物kg或纯猪肉原料。

- 选定流：供应商发运门原厂未开封 猪肉午餐肉 整罐，零售失败责任
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_F/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_goods`
- 来源：hormel-classic; hormel-formulation

#### 输出

##### 产品流

###### 专门肉店柜台一罐未开封 猪肉午餐肉 罐头零售服务 (`service_out`)

最终有效合格原罐服务；不宣称肉类生产、营养功能或干质量。

- 选定流：专门肉店柜台一罐未开封 猪肉午餐肉 罐头零售服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_goods`
- 来源：un-cpc-62223

### 过程：合同地面清洁 (`cleaning`)

#### 输入

##### 产品流

###### 合同预留的干燥货架零售地面清洁服务 (`cleaning_in`)

实际原地面清洁合同的预留服务，以事前冻结的正地板m2计量。clean_method保留所有实际预约/路途/准备/失败/取消/未用阶段，即使实际作业及完成面积均为零；结果面积仅独立QA，不是分母。它不是金额或化学品选择项。

- 选定流：合同预留的干燥货架零售地面清洁服务
- 流属性/单位：面积 / m2
- 数量规则：R_clean_h_m2/Q m2
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clean`
- 来源：ghg-product

### 过程：残余载体交接 (`waste`)

#### 输出

##### 废物流

###### 报废未开封 猪肉午餐肉 罐及所含肉，完整载体 (`intact_can_waste`)

发运门实际未开封密封整罐废物，与纸箱分离；须接收方确认完整载体处理、实际状态和数量。

- 选定流：报废未开封 猪肉午餐肉 罐及所含肉，完整载体
- 流属性/单位：质量 / kg
- 数量规则：sum(D_can_target)/Q kg
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：usda-canned

###### 废弃干燥瓦楞纸板原运输纸箱 (`carton_waste`)

按实测含水状态称量的瓦楞纸板；实际金属捆带、缠绕膜或其他组分须各有卡片，不属于本身份。

- 选定流：废弃干燥瓦楞纸板原运输纸箱
- 流属性/单位：质量 / kg
- 数量规则：sum(D_carton_target)/Q kg
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：

### 过程：必需外部支持完成 (`support`)

#### 输入

##### 产品流

###### 完整零售建筑壳体及固定装置生命周期服务 (`building_support`)

一个声明asset_ID/型号/物料清单的实际完整零售建筑壳体及固定装置生命周期服务，以m2计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。

- 选定流：完整零售建筑壳体及固定装置生命周期服务
- 流属性/单位：面积 / m2
- 数量规则：D_a*f_a_h/Q m2
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整干货零售货架生命周期服务 (`shelf_support`)

一个声明asset_ID/型号/物料清单的实际完整干货零售货架生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。

- 选定流：完整干货零售货架生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整有人值守销售柜台生命周期服务 (`counter_support`)

一个声明asset_ID/型号/物料清单的实际完整有人值守销售柜台生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。

- 选定流：完整有人值守销售柜台生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整零售电照明灯具生命周期服务 (`lighting_support`)

一个声明asset_ID/型号/物料清单的实际完整零售电照明灯具生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。

- 选定流：完整零售电照明灯具生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整零售收银终端生命周期服务 (`checkout_support`)

一个声明asset_ID/型号/物料清单的实际完整零售收银终端生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。 排除归network_support的独立本地路由器/调制解调器/CPE生命周期及归storage_support的独立录像机/NVR/存储介质生命周期；核实实际物料清单/源ID，不假定包含。

- 选定流：完整零售收银终端生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整零售安防相机生命周期服务 (`camera_support`)

一个声明asset_ID/型号/物料清单的实际完整零售安防相机生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。 排除归network_support的独立本地路由器/调制解调器/CPE生命周期及归storage_support的独立录像机/NVR/存储介质生命周期；核实实际物料清单/源ID，不假定包含。

- 选定流：完整零售安防相机生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整零售管理计算机生命周期服务 (`admin_device_support`)

一个声明asset_ID/型号/物料清单的实际完整零售管理计算机生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。

- 选定流：完整零售管理计算机生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 零售互联网端点连接服务 (`network_support`)

按固定活动单位计的实际零售互联网端点连接服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：零售互联网端点连接服务
- 流属性/单位：时间 / h
- 数量规则：network_h_h/Q h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product

###### 零售支付授权处理服务 (`payment_support`)

按固定活动单位计的实际零售支付授权处理服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：零售支付授权处理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：payment_n_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product

###### 零售后台管理处理服务 (`admin_support`)

按固定活动单位计的实际零售后台管理处理服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：零售后台管理处理服务
- 流属性/单位：时间 / h
- 数量规则：admin_h_h/Q h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product

###### 零售安防图像帧处理服务 (`capture_support`)

按固定活动单位计的实际零售安防图像帧处理服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。 一个Item(s)是一帧由frame_ID识别的实际不同已处理图像，绝不是拍摄任务、片段或秒；原始capture_n与capture_provider_D均以同一Item(s)单位统计帧数。

- 选定流：零售安防图像帧处理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：capture_n_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product

###### 零售安防图像存储服务 (`storage_support`)

按固定活动单位计的实际零售安防图像存储服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：零售安防图像存储服务
- 流属性/单位：数据存储时间 / GB*h
- 数量规则：storage_GBh_h/Q GB*h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product

###### 独立日常零售罐装食品实验室检验服务 (`qa_support`)

按固定活动单位计的实际独立日常零售罐装食品实验室检验服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。 一个Item(s)是一项以原整罐提交且由qa_job_ID唯一识别的检验合同任务，包括无有效结果或执行中止的任务。重复尝试属于同一任务及其实际阶段向量，不得另套成功检验因子；support_activity固定全部资源归属。

- 选定流：独立日常零售罐装食品实验室检验服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：qa_n_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product

###### 实际载货公路货物运输服务 (`loaded_transport`)

按固定活动单位计的实际载货公路货物运输服务；transport_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：实际载货公路货物运输服务
- 流属性/单位：运输活动 / t*km
- 数量规则：loaded_tkm_h/Q t*km
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：ghg-product

###### 公路货运车辆空驶调位服务 (`empty_transport`)

按固定活动单位计的实际公路货运车辆空驶调位服务；transport_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：公路货运车辆空驶调位服务
- 流属性/单位：车辆行驶距离 / vehicle*km
- 数量规则：empty_vkm_h/Q vehicle*km
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：ghg-product

###### 公路货运车辆有动力静止闲置服务 (`idle_transport`)

按固定活动单位计的实际公路货运车辆有动力静止闲置服务；transport_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：公路货运车辆有动力静止闲置服务
- 流属性/单位：车辆时间 / vehicle*h
- 数量规则：idle_vh_h/Q vehicle*h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：ghg-product

###### 完整日常零售称量衡器生命周期服务 (`balance_support`)

一个实际physical_device_ID/型号/物料清单，含完整传感器/机体/显示器或探头及实际电池，原生参考D_a为完整对象。device_method固定全部受益方物理小时寿命分配、完整制造/校准维护/运输/终端阶段，以及门店运行电力/源阶段唯一去重。这是本地日常零售仪器，不是独立实验室服务。

- 选定流：完整日常零售称量衡器生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_devices`
- 来源：ghg-product

###### 完整本地零售温度记录器生命周期服务 (`logger_support`)

一个实际physical_device_ID/型号/物料清单，含完整传感器/机体/显示器或探头及实际电池，原生参考D_a为完整对象。device_method固定全部受益方物理小时寿命分配、完整制造/校准维护/运输/终端阶段，以及门店运行电力/源阶段唯一去重。这是本地日常零售仪器，不是独立实验室服务。

- 选定流：完整本地零售温度记录器生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_devices`
- 来源：ghg-product

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| pool_method | all inventory rows | 预先声明pool_ID、相同SKU/路线/场址配置及截止时间。纳入营业、闭店、闲置、拒收、隔离、失败及零销售批次。Q=count(distinct original_ID with final valid qualified handover)；重复再销售不增加同一原件有效数量。Q=0保持不可归一化。迟到验收变化替换原池/版本的分子、分母和去向，不能再计入另一池。不提供共产品抵扣或价格分配。 | ghg-product |
| shared_method | electricity_in; cleaning_in | 优先实测细分：q_h=q_direct_h+q_shared*a_h。电力先拆互不重叠的实际照明/设施固定源及信息技术/柜台运行/闲置源，前者按服务面积×时间，后者按所有受益方预留设备秒分配，包含失败和未用预留。每个照明/固定源d_h=served_m2_h*served_h_h；每个信息技术/柜台源d_h=reserved_device_seconds_h；a_h=d_h/all_driver，all_driver=sum_all(d_h)>0且已知。保持源单位独立并使完整子池与总表核对。只有总表包括子表时才扣子表。清洁仅按clean_method使用原冻结合同预留地板面积图及纯直接/正共享分支；实际作业/完成地板面积仅独立QA，不能作驱动量或分母。不得围绕未知受益方重新归一化已知比例。 | ghg-product |
| capital_method | all inventory rows | 对资产a的一个实际型号/物料清单，D_a为建筑壳体完整安装参考面积m2，或其他资产卡完整设备实际数量Item(s)，不是暴露量。供应商每D_provider_a的B_a_x给出V_a_x=(D_a/D_provider_a)*B_a_x，参考单位须相同；若供应商已给完整实际实例原始V_a_x，则保留V_a_x。D_provider_a与D_a独立记录。f_a_h=e_a_h/L_a，建筑壳体/货架/柜台实测预留m2*h，照明/收银/相机/管理设备实测预留设备*h，覆盖每个受益方及包括闲置的每期。正共享暴露分母须完整已知有限且同单位。清单卡活动为D_a*f_a_h/Q，供应商单位向量为V_a_x/D_a，展开仅为f_a_h*V_a_x/Q一次，绝不再乘D_a。每项生命周期服务包含实际完整对象制造/安装、真实维护/更换、资产运输及终端收集/处理；须有全部原组分型号/阶段、原单位/分母及签署完整包证据。排除门店电力、网络/支付/管理/采集/存储运行、地面清洁包及商品/废物载体。证据未完整时不得宣称生命周期供应商存在或把缺阶段设零：具名卡保持未验证，并按complete_method组装其互斥实际源向量。报废时f_final_a_h=e_actual_a_h/all_history_e，all_history_e为每个历史受益方实测暴露量合计。每次寿命/向量修订替换所有旧记录：delta_a_h=f_new_a_h*V_new_a-f_old_a_h*V_old_a。未解释余量保持不完整，绝不归报废期。 每种资产分别固定exposure_area_basis_ID：building_support采用内墙面内实际服务的室内水平地板，扣结构柱/孔洞/楼梯井多边形，但包含货架/柜台下地板；shelf_support采用逐一识别实际物理层的可用水平搁板表面积之和，扣立柱/孔洞部分，绝不用地板占地或垂直正面；counter_support采用实际水平服务工作面，扣垂直前饰面、地板及孔洞，每个符合条件的独立工作面单独识别。使用经校准测距仪以米测量每个实际表面多边形，记录surface_ID/level_ID、顶点、排除孔洞、日期及不确定性；surface_area_m2为外多边形面积减实测排除多边形面积。逐实际表面求和，不乘未经核实的名义层数。实测e_a_h=sum(reserved_area_m2_h*reserved_interval_h)，来自有证据带时间戳的表面单元预留台账，覆盖每个原受益方，包括未用/闲置预留；单元/时间分区不得重叠，未解释共享/未分配覆盖保持不完整，不能任意选正面/地板/层数分配。预期L_a以同一资产专属几何基准对有证据完整预期寿命全部受益方预留历史积分；最终all_history_e以同一基准对每个实际历史受益方/区间积分。保留几何修订并按capital_method替换全部受影响寿命记录。暴露面积与供应商参考D_a不同，不能再乘一次D_a。 | ghg-product |
| support_method | all inventory rows | 实际共享支付/管理事件按实测各行处理秒/全部行处理秒分配，失败保留在源内。网络唯一连接区间按全部受益方预留端点连接秒分配实际源小时。独立安防采集使用实际供应商单位活动n及每原始向量B/D，并冻结包含空预留区的互斥视场m2×时间图。后续存储按全部保留数据包实测字节×时间分配并保留原采集图，绝不因后续存储重新分配采集制造。使用字节和秒，明确十进制GB=10^9字节或GiB=2^30字节。日常质检资源按实测直接源量或同事件实测处理时间分配；科学方法开发研究须预先独立。供应商阶段不兼容或缺少实际n/D/图时为不完整，不由建模者另选驱动量。 | ghg-product |
| device_method | balance_support; logger_support | balance_support是一台实际本地日常称量衡器完整对象，含秤体/传感器/显示器及实际电池，用于收货/发运/待运库存/保留部分测量。logger_support是一台实际本地温度记录器及其实际探头/电池完整对象，不是独立实验室检验，也不因多个数据通道变成两台。按capital_method记录实际physical_device_ID/型号/物料清单，以及完整制造/安装、校准/维护/更换、资产运输及终端对象阶段、原D_a/D_provider_a、原B_a_x及排除阶段；不用纯主材料代理。已在electricity_in中的运行电力仅排除一次，实际电池/对象生命周期仍纳入。每个物理设备区间有实测device_interval_h及覆盖每个受益方（含闲置/失败/未用期间）的互斥直接/共享预留。balance_support的e_a_h=sum(direct_device_h_h+shared_device_h*reserved_device_h_h/all_reserved_device_h)，仅shared_device_h>0时，all_reserved_device_h须为同设备/区间全部受益方完整已知有限正预留小时。logger_support的e_a_h=sum(direct_device_h_h+shared_device_h*served_union_m2_seconds_h/all_served_union_m2_seconds)；该图为同一物理记录器实际同时代表的室内水平地板区域/时间的互斥并集，须传感器位置/空间覆盖证据验证，不能按通道或重叠受益声明再累计。所有服务受益预留、失败/闲置/未用区域均保留。两者若有证据证明纯直接源shared_device_h=0，则保留实际direct_device_h_h，不计算共享比值。全部受益方已分配物理小时须与device_interval_h核对，未解释/未分配覆盖保持不完整，不记零。L_a及最终all_history_e分别为同一基准、有证据的预期及实际全历史物理设备小时；仅一次采用capital_method完整向量比例f及每条历史替换差量，不向报废期分配余量。不得假定本地日常仪器含在qa_support外部实验室或清洁合同内。只有实际同一物理对象/源/阶段已证明在具名完整包内时才唯一去重，保留唯一责任及源历史；专属增量方法研究仪器须另有事前目的证据，不能吸收日常零售测量。 device_interval_h由实际同步interval_end_UTC减interval_start_UTC的秒数除3600计算；每个互斥物理区间核对device_interval_h=sum_all_h(direct_device_h_h)+shared_device_h。分配结果为物理小时，不能以服务面积×时间作为寿命单位。 | ghg-product |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_can; service_out | 实测源台账 | original_ID; event_ID; SKU; region; lot; formula; net_fill; container_BOM; original_count; responsibility; final_valid; W_F; N_F; I_F; Q; opening; receipts; customer_returns; internal_in; gross_customer_handovers; supplier_returns; internal_out; condemned; confirmed_missing; observed_close; recipient; state; pool_ID; version; N_F_status; zero_failure_evidence_ID; temperature_record_ID; physical_device_ID; sensor_location_ID; deployment_ID; raw_temperature_C; temperature_C; calibration_correction_C; temperature_value_mode; timestamp_raw; time_zone; clock_offset_s; timestamp_UTC; clock_sync_ID; temperature_calibration_ID; calibration_validity; declared_interval_s; observed_interval_s; cadence_validation_ID; gap_start_UTC; gap_end_UTC; gap_reason; gap_resolution; spatial_coverage_map_ID; label_condition_record_ID; label_condition_source; observed_label_text; label_temperature_condition; label_condition_unit; label_storage_instruction; pool_start_UTC; pool_end_UTC; seal_inspection_ID; seal_status; label_photo_ID; inspection_time_UTC | 在收货/柜台/供应商/内部交接门追踪每个原件及每个真实移动；核对标签、批次、密封、日期及实际接收方，分别保留实物总次数和验收状态。校准的原始净灌装/整载体测量及供应商物料清单/向量证据独立；340 g标签不是实测内容物或载体质量。隔离仍为库存；日常破坏性质检原件仅一次转F并实测样品去向。 在同一池/截止时间/版本，以完整原件ID/当前责任台账记录正值、已证零或未知的N_F_status；用zero_failure_evidence_ID链接实际完整零失败证明。记录缺失或责任未解决绝不能证明为零。 按temperature_method读取实际全期记录器记录、标签条件原件及校准/时钟/节奏/缺口/空间证据，交易快照不足。本地仪器生命周期仅在cp_devices记录一次，与qa_support独立。 | 件; kg; 比例; °C; s; UTC时间戳 | 逐事件/清洁次数/区间及截止修订 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原始ID；签署阶段/缺席证据；完整性核对 |
| cp_power | retail | electricity_in | 实测源台账 | source_ID; meter_ID; parent_ID; mode; opening_kWh; closing_kWh; mean_W; delta_seconds; q_direct_h; q_shared; a_h; E_h; served_m2_h; served_h_h; reserved_device_seconds_h; all_driver; Q; pool_ID; version | 在实际电表边界测量所有营业/闭店/闲置区间，校准时钟/电表且仅用一种积分模式；按shared_method映射不重叠运行/闲置/固定源及全部受益方。保留签署电路及全期路线缺席证据。 | kWh; W; s; m2; h; ratio; MJ | 逐事件/清洁次数/区间及截止修订 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原始ID；签署阶段/缺席证据；完整性核对 |
| cp_clean | cleaning | cleaning_in | 实测源台账 | source_ID; pass_ID; clean_job_ID; original_contract_ID; reservation_freeze_ID; reserved_surface_map_ID; reserved_polygon_vertices_m; R_clean_job_m2; R_clean_direct_h_m2; R_clean_shared_m2; R_clean_target_m2; R_clean_all_m2; q_clean_job_h; R_clean_h_m2; D_clean_job_m2; B_clean_total_job_x; B_clean_job_x; clean_stage_raw_x; clean_stage_n; clean_stage_n_unit; clean_stage_D; clean_stage_D_unit; clean_stage_B_x; clean_stage_B_exchange_units; clean_stage_attribution_level; clean_stage_assigned_scope; clean_stage_assigned_n; clean_stage_assigned_proof_ID; B_clean_exact_h_x; V_clean_job_h_x; cleaning_attempt_ID; executed_stage; job_status; worked_surface_m2; completed_surface_m2; provider_ID; scope; overlap_stage; clean_mode; assigned_scope; assigned_layer_proof_ID; clean_vector_exchange_units; owner_ID; pool_ID; version; Q | 在实际预约时点以米测原合同水平地板多边形，计算实际预留m2，冻结正R_clean_job_m2、原任务/合同及所有受益方完整互斥直接/共享图，并签核面积核对。D_clean_job_m2=R_clean_job_m2独立于worked_surface_m2/completed_surface_m2。逐cleaning_attempt_ID/executed_stage/job_status记录预约/路途/准备/运行/失败/取消/未用预留的实际资源n、原供应商B/D及交换单位，即使零作业中止仍保留。实际作业/完成面积独立测作QA。精确预分配源保留实际量/范围/证明，不再乘面积份额；预分配源向量不得放回未分配全任务B。取得实际完整地面清洁包及原始源阶段证据，含清洁自生废物/废水处理及供应商设备生命周期；仅排除相同已列本店源阶段及商品整罐/纸箱处理。合同面积或源覆盖未知保持不完整，不记零。 | 预留/作业/完成地板面积：m2，独立量；几何：m；阶段时长：h/s；分配份额：比例；ID：标识符；clean_stage_n_unit=clean_stage_D_unit：实际原资源/服务参考单位；clean_stage_B_exchange_units及clean_vector_exchange_units：每项原交换属性/单位，与预留m2分开保留 | 每个原预约及实际尝试/阶段/中止/取消/修订 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原始ID；签署阶段/缺席证据；完整性核对 |
| cp_waste | waste | intact_can_waste; carton_waste | 实测源台账 | treatment_source_mode; n_j; B_j; D_j; alpha_j_c; beta_c_g; gamma_g_h; q_j_c; q_j_g; q_j_h; attribution_level; assigned_activity; source_extent; carrier_ID; event_ID; owner_ID; source_ID; carton_ID; carton_opening; carton_received; carton_returned; carton_internal_in; carton_customer_handover; carton_supplier_return; carton_internal_out; carton_dispatch; carton_sample; carton_confirmed_missing; carton_state_change; carton_observed_close; consignment_ID; attempt_ID; return_ID; carrier_state; gross_kg; tare_kg; D_can_target; D_carton_target; D_g_target; D_g_consignment; m_g_target; all_m_g; m_g_source; R_g; U_g; D_provider; opening_held; condemned_kg; actual_returned_kg; dispatched_kg; sampled_exit_kg; independently_measured_state_change_kg; confirmed_missing_kg; observed_close_held; recipient; acceptance; treatment_stage; Q; pool_ID; version; stage_ID; portion_ID; interval_ID; completion_proof_ID; portion_owner_map_ID; U_p; u_j_c; U_j_all; u_c_g; U_c_all; u_g_h; U_g_all; stage_mean_portion_kg; stage_portion_residence_s; stage_portion_state; k_j_c; K_j_all; k_c_g; K_c_all; k_g_h; K_g_all; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; zero_child_evidence_ID; intake_event_ID; completion_event_ID; n_j_unit; D_j_unit; B_j_exchange_units; weighing_record_ID; physical_device_ID; weighing_time_UTC; weighing_calibration_ID; weighing_capacity_range_record_ID; zero_check_ID; dispatch_event_ID; receiver_weighing_record_ID; receiver_scale_ID; receiver_time_UTC; receiver_gross_kg; receiver_tare_kg; retained_portion_ID; endpoint_state; endpoint_start_record_ID; endpoint_end_record_ID; endpoint_start_time_UTC; endpoint_end_time_UTC; endpoint_start_gross_kg; endpoint_start_tare_kg; endpoint_end_gross_kg; endpoint_end_tare_kg; endpoint_start_net_kg; endpoint_end_net_kg; event_free_proof_ID; independent_close_weighing_record_ID; endpoint_start_balance_ID; endpoint_end_balance_ID; endpoint_start_calibration_ID; endpoint_end_calibration_ID; endpoint_start_zero_check_ID; endpoint_end_zero_check_ID; endpoint_start_tare_record_ID; endpoint_end_tare_record_ID; D_dispatch_net_kg; R_receiver_net_kg; tare_object_ID; tare_object_BOM_owner; endpoint_start_tare_object_ID; endpoint_end_tare_object_ID; carrier_component_exclusion_check_ID | 逐运单校准称发运毛/皮重，独立记录处理前接收净入量及最终完整处理证据；分别保留全部真实发运/退回和同状态唯一U。独立称期初/期末、同一保留部分无事件状态变化、真实样品退出及接收方去向。不得由平衡倒推质量调整。 保留唯一原处理前部分入量质量及完成证明，使完整模式在源/运单/载体/责任各层使用U来源kg；在相同层级对每个部分/搬运阶段区间独立测时间加权实际部分质量及驻留秒。D/R/U、原部分责任图、实际原始n/B/D、完整同模式子分母及分配跳层证明独立保留；不得用全部接收R作完整beta或用仅质量作部分beta。 按weighing_method记录实际本地衡器/校准/量程/零点、独立接收毛皮重/时间、同部分无事件配对毛皮重端点及另行称量的期末库存。不假定本地独立物理仪器包含在实验室或清洁合同内。 | D/R/U及部分/库存质量：kg；实际阶段驻留：s；完整处理驱动量：唯一U来源kg；部分/搬运驱动量：kg*s；份额：比例；ID：标识符，无物理单位；n_j_unit=D_j_unit：源n_j与供应商分母D_j的实际原始资源/服务参考单位，按每个真实源保留；B_j_exchange_units：每项原B_j交换的实际属性/单位，与n_j/D_j及驱动量kg或kg*s分开保留 | 逐事件/清洁次数/区间及截止修订 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原始ID；签署阶段/缺席证据；完整性核对 |
| cp_capital | support | building_support; shelf_support; counter_support; lighting_support; checkout_support; camera_support; admin_device_support | 实测源台账 | mode; asset_ID; model; BOM; stage_ID; D_a; D_a_unit; B_a_x; B_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_new_a_h; f_old_a_h; V_new_a; V_old_a; reserved_m2_h; reserved_device_h; all_beneficiary_exposure; provider_ID; owner_ID; pool_ID; version; Q; D_provider_a; f_a_h; exposure_area_basis_ID; surface_ID; level_ID; surface_count; polygon_vertices_m; excluded_void_polygons_m; geometry_measurement_date; geometry_instrument_ID; surface_area_m2; beneficiary_reservation_ID; reserved_area_m2_h; reserved_interval_h; expected_lifetime_reservation_history; all_actual_lifetime_reservation_history | 记录实际完整安装实例、原面积/数量、供应商原始参考D_provider_a及完整源向量单位；测每个受益方暴露量并保留全部历史版本。读取签署完整生命周期范围/物料清单、原维护/更换/运输/终结记录及包排除项，不用目录材料代理。 使用校准几何测量，以米测实际建筑地板、各层水平搁板及柜台工作面；保留不重叠单元/时间预留及同基准预期/实际寿命历史。 | m2; Item(s); m2*h; 设备*h; 比例; m | 逐原事件及修订 | 全池及全部寿命历史 | 实际全部受益方源边界 | 每参考流 | 校准；原始ID；完整分母及签署阶段范围 |
| cp_services | support | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | 实测源台账 | source_ID; event_ID; provider_ID; provider_stage; provider_D; provider_D_unit; provider_B_x; provider_B_unit; actual_n; source_hours; direct_n_h; shared_n; line_seconds_h; all_line_seconds; endpoint_seconds_h; all_endpoint_seconds; capture_n; FOV_m2_seconds_h; all_FOV_m2_seconds; byte_seconds_h; all_byte_seconds; direct_byte_seconds_h; shared_byte_seconds; bytes_per_GB; network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h; scope; presence; owner_ID; pool_ID; version; Q; mode; local_hardware_ID; local_hardware_model; local_hardware_BOM; hardware_stage; hardware_owning_row; hardware_contract_ID; hardware_original_denominator; hardware_source_owner; capture_n_unit; capture_provider_D; capture_provider_D_unit; frame_ID; qa_job_ID; qa_attempt_ID; qa_original_ID; qa_job_status; qa_job_owner_h; qa_job_stage; qa_stage_actual_n; qa_stage_provider_D; qa_stage_provider_B_x; qa_stage_direct_h; qa_stage_shared_n; qa_stage_reserved_seconds_h; all_qa_stage_reserved_seconds; qa_job_V_x; qa_job_D; qa_job_count_unit | 测真实唯一网络区间、购物篮/管理事件行秒、图像帧、冻结视场图、字节×时间及独立日常检验事件。保留直接/共享模式、所有受益方、原始n/B/D及源阶段排除项。统计原始整罐提交的唯一qa_job_ID任务，不统计已完成有效结果检验数。保留qa_attempt_ID、每个实际执行阶段、取消/失败/无结果状态、原单一任务责任方、实际阶段活动/单位及完整任务参考向量。测量整罐样品交接及实验室所有实际样品/载体去向。实际实验室资源、样品处置、实验室资本、运输及样品处理仍在实测任务向量内；牺牲原罐W/I仍属failed_can及F运输，不在实验室向量重复。记录同单位实际帧数capture_n/capture_provider_D，核对独立CPE/路由器及NVR/介质合同/物料清单归属，并保留远端供应商资本/能源覆盖。不宣称现场安全或符合标准。 | h; s; Item(s); 字节; GB*h; m2*s; 比例 | 逐原事件及修订 | 全池及全部寿命历史 | 实际全部受益方源边界 | 每参考流 | 校准；原始ID；完整分母及签署阶段范围 |
| cp_transport | support | loaded_transport; empty_transport; idle_transport | 实测源台账 | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; owner_ID; pool_ID; version; n_s; B_s; D_s; source_mode; capacity_basis; capacity_binding_evidence_ID; reservation_freeze_ID; payload_s_c; payload_c_e; payload_e_h; loaded_km_s_c; loaded_km_c_e; loaded_km_e_h; causal_reserved_capacity_s_c; causal_reserved_capacity_c_e; causal_reserved_capacity_e_h; empty_km_s_c; empty_km_c_e; empty_km_e_h; reserved_capacity_s_c; reserved_capacity_c_e; reserved_capacity_e_h; idle_h_s_c; idle_h_c_e; idle_h_e_h; d_s_c; all_d_s; d_c_e; all_d_c; d_e_h; all_d_e; alpha_s_c; beta_c_e; gamma_e_h; o_c_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_total; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; Q; zero_child_evidence_ID; n_s_unit; D_s_unit; B_s_exchange_units | 三个层级均实测源/运单/事件/责任方载荷×载货距离、发车前冻结因果容量×空驶距离、因果容量×有动力闲置时长。分别记录模式、实际限制kg/m3证据、完整互斥子分区、原预留及原始供应商n/B/D。保留实际已分配量、精确分配范围及每个跳层证明，未知/失败/未用记录不得重归一化。 | 载荷/预留容量：kg或有体积限制证据的m3；距离：km；闲置时长：h；载货/空驶驱动量：kg*km或m3*km；有动力闲置驱动量：kg*h或m3*h；份额：比例；n_s_unit=D_s_unit：实际供应商原始活动/参考单位（对应具名服务的t*km、vehicle*km或vehicle*h）；B_s_exchange_units：每项原向量交换的属性/单位，逐项保留，不以驱动量单位替代 | 逐原事件及修订 | 全池及全部寿命历史 | 实际全部受益方源边界 | 每参考流 | 校准；原始ID；完整分母及签署阶段范围 |
| cp_devices | support | balance_support; logger_support | 实测设备台账 | source_ID; asset_ID; physical_device_ID; device_model; device_BOM; D_a; D_a_unit; D_provider_a; B_a_x; B_a_unit; V_a_x; device_interval_ID; interval_start_UTC; interval_end_UTC; device_interval_h; direct_device_h_h; shared_device_h; reserved_device_h_h; all_reserved_device_h; served_union_map_ID; sensor_location_ID; served_polygon_vertices_m; served_union_m2_seconds_h; all_served_union_m2_seconds; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new_a_h; f_old_a_h; V_new_a; V_old_a; calibration_service_ID; battery_model; included_stage_ID; excluded_same_source_stage_ID; allocation_mode; owner_ID; pool_ID; version; Q | 记录实际完整本地仪器型号/物料清单/原供应商D/B及每个物理区间。衡器测设备小时预留，记录器测经验证不重叠服务地板面积/时间并集；直接/共享集合覆盖所有受益方及闲置/失败/未用期间。保留校准/电池/维护/运输/终端源阶段、运行电表排除项及全历史寿命修订；读取关联温度/称量记录ID，不重复测量。 | Item(s); 物理设备h; 预留h; 服务并集m2*s; 几何m; 比例; 原D/B交换单位 | 每次部署/物理区间及源/寿命修订 | 全部原设备历史及全零售池 | 实际本地仪器及全部受益方 | 每参考流 | 实际型号/物料清单；校准/时钟；完整预留并集；唯一源阶段历史 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_method | service_out | Q=count(distinct final_valid original_ID)；满足SKU/质量门禁后，output=Q/Q=1 Item(s)。不得再次减去已撤销验收。 | original_ID; final_valid; pool_ID; version; Q | 1 Item(s)；service_out |  |
| goods_method | failed_can | N_F=count(distinct original_ID whose current responsibility is F)；failed_can=N_F/Q。仅N_F>0时，才以供应商实际原件数/物料清单/参考向量构造均质每原件制造背景W_F/N_F并仅展开一次。若完整original-ID及当前责任证据证明N_F=0，则failed_can输入不发生，且不计算W_F/N_F；保留该池/截止时间/版本的N_F_status、zero_failure_evidence_ID及完整原件ID/责任台账。失败状态未知或不完整不能当作零，并阻止采用该缺席分支。F入场I_F独立按transport_method恢复。保留仅商品数量平衡predicted_close=opening+receipts+customer_returns+internal_in-gross_customer_handovers-supplier_returns-internal_out-condemned-confirmed_missing。gross_customer_handovers按unique(original_ID,event_ID)统计已验收或从未验收的实物交付。residual=observed_close-predicted_close：正为未解释超额，负为未解释短缺；不得把residual加回实测期末数。隔离仍属商品。报废仅一次把商品转到待运废物，后续发运不能再扣商品。 | original_ID; event_ID; responsibility; W_F; N_F; I_F; Q; opening; receipts; customer_returns; internal_in; gross_customer_handovers; supplier_returns; internal_out; condemned; confirmed_missing; observed_close; pool_ID; version; N_F_status; zero_failure_evidence_ID | N_F/Q；独立商品数量余差 | ghg-product |
| power_method | electricity_in | E_h=sum_source(q_direct_h+q_shared*a_h)；原始q以kWh计，electricity_in=3.6*E_h/Q MJ。功率记录模式q=sum(mean_W*delta_seconds)/3600000 kWh；区间kWh电表模式使用校准的终读数减初读数，二者互斥。不得对已积分区间再次积分。 | q_direct_h; q_shared; a_h; served_m2_h; served_h_h; reserved_device_seconds_h; all_driver; mean_W; delta_seconds; opening_kWh; closing_kWh; mode; E_h; Q | 3.6*E_h/Q MJ |  |
| clean_method | cleaning_in | 每个实际原地面清洁合同clean_job_ID/pass_ID固定D_clean_job_m2=R_clean_job_m2>0，为预约时实测并在original_contract_ID/reservation_freeze_ID/reserved_surface_map_ID下冻结的实际预留水平地板面积，保留原池/版本。对象为干燥货架门店地板，不是搁板面积、柜台正面或虚构最小值；原正预留证据缺失则不完整，绝不能删除已发生资源。逐真实预约/路途/准备/运行/失败/取消/未用预留阶段及重复cleaning_attempt_ID保留资源，包含任何作业前中止且worked_surface_m2=completed_surface_m2=0的情况。上述两个实测结果面积仅为独立QA，绝不是分母、分配驱动量或成功因子。每个实际阶段保留同参考单位的clean_stage_n及原始clean_stage_D，并以逐项记录的交换单位保留clean_stage_B_x；实际已分配原活动量乘clean_stage_B_x/clean_stage_D仅展开一次，形成clean_stage_raw_x。除Q前先构建原始原单位资源向量，保留失败/取消/未用资源及完整阶段覆盖；合同金额或预期成功任务向量不是LCI。实际原预留图优先采用直接已分配R_clean_direct_h_m2。没有共享预留量时，q_clean_job_h=R_clean_direct_h_m2，不计算不存在的共享比值。存在R_clean_shared_m2>0时，q_clean_job_h=R_clean_direct_h_m2+R_clean_shared_m2*R_clean_target_m2/R_clean_all_m2，其中R_clean_all_m2=sum_all_h(R_clean_target_m2)=R_clean_shared_m2为同任务所有受益方（含失败/取消/未用预留）的完整互斥、已知有限正预留面积图。直接和共享集合互斥，R_clean_job_m2=sum_all_h(R_clean_direct_h_m2)+R_clean_shared_m2，且sum_all_h(q_clean_job_h)=R_clean_job_m2。精确目标/原池/版本已分配预留须保留实际已分配量及证明，不能用整任务量省因子替代；预留覆盖未知或零面积却承担非零资源的责任保持不完整，不能记零或另选任意新驱动量。即使许多阶段记录复用，每个原任务预留也只计一次。尚未分至最终零售受益方的阶段，其互斥全任务原向量为B_clean_job_x；已分至精确h/原池/版本的阶段，保留实际clean_stage_assigned_n及clean_stage_assigned_scope/证明，B_clean_exact_h_x为这些实际已分配原阶段向量之和，不再乘面积份额。仅分至运单/任务的源仅跳有证明的较早层，不能跳仍必需的最终受益图。按精确源/事件/阶段去重，并以B_clean_total_job_x=B_clean_job_x+sum_all_h(B_clean_exact_h_x)核对实际完整原任务。对每个相同交换/属性/单位x，V_clean_job_h_x=q_clean_job_h*B_clean_job_x/D_clean_job_m2+B_clean_exact_h_x；不存在预分配阶段时即普通原供应商B_clean_job_x/D_clean_job_m2展开。R_clean_h_m2=sum_job(q_clean_job_h)；cleaning_in=R_clean_h_m2/Q m2；对正已分配预留，实际h专属原任务供应商向量为V_clean_job_h_x/q_clean_job_h，因此q_clean_job_h*(V_clean_job_h_x/q_clean_job_h)/Q=V_clean_job_h_x/Q，仅一次。已分至目标的阶段不得重新放入全任务B_clean_job_x后再次分摊。实际完整地面清洁服务含真实配方/水/工具/洗涤、清洁自生废物/废水、人员/设备运输、清洁设备资本/维护及终端阶段，包含每个真实失败/取消/重复阶段。包内运输/处理/资本先按transport_activity/treatment_activity/capital_method固定分单位源/层/寿命方程形成实际原任务源；已精确分至最终责任方的阶段再走上述预分配分支，未分配任务阶段仅走一次原预留面积图。这不另造前景载体输出。仅有实际源/物料清单证明与electricity_in或具名本地building_support/shelf_support/counter_support/lighting_support/checkout_support/camera_support/admin_device_support/balance_support/logger_support相同源/对象/阶段时才排除；清洁供应商自身必需设备/能源仍纳入。商品报废整罐和纸箱残余物处理仅在cp_waste的intact_can_waste/carton_waste中，不同时藏在清洁包内。本普通地面清洁合同不准入scope/route已排除的现场开罐/渗漏肉、分装或新商品废物身份。已证明包内水/化学品/清洁废水不在包外重复增加。 | source_ID; pass_ID; clean_job_ID; original_contract_ID; reservation_freeze_ID; reserved_surface_map_ID; reserved_polygon_vertices_m; R_clean_job_m2; R_clean_direct_h_m2; R_clean_shared_m2; R_clean_target_m2; R_clean_all_m2; q_clean_job_h; R_clean_h_m2; D_clean_job_m2; B_clean_total_job_x; B_clean_job_x; clean_stage_raw_x; clean_stage_n; clean_stage_n_unit; clean_stage_D; clean_stage_D_unit; clean_stage_B_x; clean_stage_B_exchange_units; clean_stage_attribution_level; clean_stage_assigned_scope; clean_stage_assigned_n; clean_stage_assigned_proof_ID; B_clean_exact_h_x; V_clean_job_h_x; cleaning_attempt_ID; executed_stage; job_status; worked_surface_m2; completed_surface_m2; provider_ID; scope; overlap_stage; clean_mode; assigned_scope; assigned_layer_proof_ID; clean_vector_exchange_units; owner_ID; pool_ID; version; Q | R_clean_h_m2/Q m2; V_clean_job_h_x/Q （分单位原向量） | ghg-product |
| waste_method | intact_can_waste; carton_waste | 每个互斥载体状态g，D_g_target为实际实测目标独占发运净kg，或D_g_consignment*m_g_target/all_m_g，其中all_m_g=sum_all(m_g_source)>0来自独立测得完整同状态源质量；若供应商已分至目标/池/版本则保留实际已分配D_g_target，不能用整运单量。不得重复乘源比例。g=can对应D_can_target，g=carton对应D_carton_target。output=sum(D_g_target)/Q kg；独立保留实测接收门R_g及其当前同状态源图，绝不由D推断R。待运废物predicted_close=opening_held+condemned_kg+actual_returned_kg-dispatched_kg-sampled_exit_kg+independently_measured_state_change_kg-confirmed_missing_kg；residual=observed_close_held-predicted_close，正为超额/负为短缺。不得由余差倒推状态变化或由湿重减少推断排放。U_g为按运单/尝试/退回/源追踪、最终完全处理的唯一同状态接收净kg，不能假定等于D。完整处理一次使用供应商U_g/D_provider向量；实际拒收/部分处理使用其实际活动/向量，不宣称完整处理。无移动状态修改替换原记录。 | D_g_target; D_can_target; D_carton_target; D_g_consignment; m_g_target; all_m_g; m_g_source; gross_kg; tare_kg; R_g; U_g; D_provider; consignment_ID; attempt_ID; return_ID; source_ID; opening_held; condemned_kg; actual_returned_kg; dispatched_kg; sampled_exit_kg; independently_measured_state_change_kg; confirmed_missing_kg; observed_close_held; Q | 发运kg/Q；独立接收门及待运库存核对 |  |
| transport_method | all inventory rows | transport_activity是源/运单/事件/责任方方程、分模式驱动量、完整子分母及已证明分配范围跳层的唯一控制规则；其实际分层Inputs在此适用，不另设第二套分配规则，也不另选o_c_h。实际原单位供应商n_s/B_s/D_s及其单位与分配驱动量独立保留。F入场仅选择原F部分；供应商/顾客/废物退回保留所有真实尝试。核实精确载货/空驶/有动力闲置供应商覆盖；未覆盖阶段采用已有具名且互斥的loaded_transport/empty_transport/idle_transport活动。资产运输先入V_a再乘一次寿命比例，已覆盖阶段不在其他模块重复。 | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; owner_ID; pool_ID; version; n_s; B_s; D_s; source_mode; capacity_basis; capacity_binding_evidence_ID; reservation_freeze_ID; payload_s_c; payload_c_e; payload_e_h; loaded_km_s_c; loaded_km_c_e; loaded_km_e_h; causal_reserved_capacity_s_c; causal_reserved_capacity_c_e; causal_reserved_capacity_e_h; empty_km_s_c; empty_km_c_e; empty_km_e_h; reserved_capacity_s_c; reserved_capacity_c_e; reserved_capacity_e_h; idle_h_s_c; idle_h_c_e; idle_h_e_h; d_s_c; all_d_s; d_c_e; all_d_c; d_e_h; all_d_e; alpha_s_c; beta_c_e; gamma_e_h; o_c_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_total; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; Q; zero_child_evidence_ID; n_s_unit; D_s_unit; B_s_exchange_units | 分单位原始运输分子 | ghg-product |
| complete_method | all inventory rows | 对每个相同交换身份/属性/单位x，把外部归一化z_m_x恢复为原始分子z_m_x*D_m；实际原始分子保持原始量。每个实际源按shared_method/capital_method/support_method/transport_method仅分配一次。RETAIL_x=(core_raw_x+sum(disjoint attributed external_raw_m_x))/Q。core_raw含已展开F制造及已在核心的电力，不能遗漏或再加一次。按原始源/事件/资产/时间/生命周期阶段去重，不能仅比较供应商ID。不得把kg与MJ相加或把归一化量加至原始量。每张具名支持卡须配实际身份及原始分母；所有存在的型号/供应商记录必须完整。GOODS_x=RETAIL_x+sum(S original W_i+I_i for matching x)/Q仅为可选另名系统；完整RETAIL不要求加入S。 | core_raw_x; z_m_x; D_m; external_raw_m_x; source_ID; stage_ID; owner_ID; pool_ID; version; Q; W_i; I_i | RETAIL_x；可选GOODS_x | ghg-product |
| capital_activity | building_support; shelf_support; counter_support; lighting_support; checkout_support; camera_support; admin_device_support | D_a为原始实际安装面积/数量；V_a_x=(D_a/D_provider_a)*B_a_x与实际已完整原始V_a_x两模式互斥。f_a_h=e_a_h/L_a；最终报废时f_a_h=e_actual_a_h/all_history_e。activity_a_h=D_a*f_a_h/Q，单位为原始D_a_unit；供应商单位向量=V_a_x/D_a；展开仅f_a_h*V_a_x/Q一次。完整阶段包及所有历史替换差量执行capital_method，不再乘D_a或走报废余量捷径。 | asset_ID; model; BOM; mode; D_a; D_a_unit; D_provider_a; B_a_x; B_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new_a_h; f_old_a_h; V_new_a; V_old_a; pool_ID; version; Q; exposure_area_basis_ID; surface_ID; level_ID; surface_count; polygon_vertices_m; excluded_void_polygons_m; geometry_measurement_date; geometry_instrument_ID; surface_area_m2; beneficiary_reservation_ID; reserved_area_m2_h; reserved_interval_h; expected_lifetime_reservation_history; all_actual_lifetime_reservation_history | activity_a_h; f_a_h*V_a_x/Q | ghg-product |
| direct_branch | all inventory rows | 纯直接源记录用attributed_n=direct_n_h，不计算不存在的共享分母。shared_n>0时，attributed_n=direct_n_h+shared_n*d_h/all_driver；all_driver为所有实际受益方同单位d_h之和，必须完整、已知、有限、为正，含闲置/失败/未用预留。驱动量覆盖未知为不完整，不围绕已知部分重归一化。direct_n_h/shared_n是电力q_direct_h/q_shared及清洁R_clean_direct_h_m2/R_clean_shared_m2的分单位别名，不是重复测量。运输和处理各直接图保留其实际已分配量。本分支不取消capital_method中必需的正寿命L_a或all_history_e。实际共享公用工程、清洁、网络/管理/支付/安防/质检及运输图均执行本分支。 | mode; direct_n_h; shared_n; d_h; all_driver | attributed_n | ghg-product |
| support_activity | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | 逐实际源保留原单位provider_B_x/provider_D及actual_n；仅展开attributed_n/provider_D*provider_B_x一次。network_h_h=direct_n_h+shared_n*endpoint_seconds_h/all_endpoint_seconds（网络源实际小时）；payment_n_h=direct_n_h+shared_n*line_seconds_h/all_line_seconds（唯一原授权尝试）；admin_h_h对实际处理小时用相同行时间事件图。capture_n_h=direct_n_h+capture_n*FOV_m2_seconds_h/all_FOV_m2_seconds，使用包含空预留区的互斥冻结完整视场图。storage_GBh_h=(direct_byte_seconds_h+shared_byte_seconds*byte_seconds_h/all_byte_seconds)/(bytes_per_GB*3600)；GB的bytes_per_GB=10^9，不是GiB。每个存储数据包保留原采集图；存储不重分配采集。qa_n_h=sum(qa_job_owner_h over distinct submitted qa_job_ID)。一项原整罐合同任务具有冻结且有证据的原用途单一责任方/池；qa_job_owner_h对该责任方为1，对其他已证明责任方为0，绝不由后期验收或S/F/T/O变化推断。中止/无有效结果任务仍按已提交任务统计；同一任务状态修改或重复qa_attempt_ID不增加任务数。每项任务qa_job_D=1 Item(s)，实际qa_job_V_x为所有尝试中唯一识别的已执行阶段资源向量之和，包括准备、预留/闲置、失败、取消处置、实际实验室运输及样品/载体去向。共享阶段资源用attributed_stage_n=qa_stage_direct_h+qa_stage_shared_n*qa_stage_reserved_seconds_h/all_qa_stage_reserved_seconds，执行direct_branch，使用全部任务受益方同单位实测预留处理秒完整分母，含未用/失败预留；然后仅展开attributed_stage_n/qa_stage_provider_D*qa_stage_provider_B_x一次。每个原任务绑定其自身实测阶段构成供应商向量qa_job_V_x/qa_job_D；相容原始量合计前保留独立任务/状态供应商记录。无有效结果或完成检验数为零不能删除实际阶段资源，也不得套用完整成功检验因子。独立订立的检验合同具有新qa_job_ID，但同一未开封原件实际再提交时仍保留实际qa_original_ID；仅实际新罐使用新original_ID。所有重复尝试、真实发运/退回event_ID及样品处理保留原制造责任，不产生第二个F原件；sampled_exit_kg及actual_returned_kg对每次真实不同移动仅记录一次，状态修改不产生移动。仅共享源存在时按direct_branch计算完整正分母。网络排除另行记录的支付/管理/安防后台阶段。资本/本地电力排除仅针对已在building_support、shelf_support、counter_support、lighting_support、checkout_support、camera_support、admin_device_support或electricity_in中的精确原本店源/资产/阶段，须记录排除源ID及阶段。每个远端网络/银行/后台/采集/存储/实验室供应商自身必需的建筑、设备、能源、维护、运输及寿命终结仍由实际完整服务背景承担。不同供应商ID本身不能证明互斥。本地路由器/调制解调器/CPE生命周期仅归实际network_support端点连接合同，含真实完整对象/型号/物料清单、制造/安装、维护/更换、资产运输及终端处理；本地录像机/NVR/存储介质生命周期按相同完整对象要求仅归实际storage_support的GB*h合同。记录local_hardware_ID、hardware_owning_row、hardware_contract_ID及精确原hardware_stage；camera_support和checkout_support明确排除这些独立硬件对象，网络/存储排除已计量门店电力。完整服务向量须证明按capital_method分配硬件寿命、原始分母及全历史更正；源区间至SKU仅归属一次，已分至最终责任方的源量保留其实际已分配量。合同/物料清单/阶段覆盖缺失保持未验证，绝不设零或假定相机/收银包含它。采集单位为一帧实际已处理图像Item(s)：capture_n_unit=capture_provider_D_unit=Item(s)，capture_provider_D统计实际帧，不是任务或秒；使用实际采集provider_B_x/capture_provider_D向量，按实际不同frame_ID计数。直接frame_ID集合与原始共享源capture_n的frame_ID集合互斥，合并后与原源帧台账核对；capture_n为实测共享集合，不是直接细分后再计一次全源帧数。纯直接帧源不计算共享视场分母。qa_original_ID与cp_goods的original_ID为同一身份，不是新罐身份。存储仍为上述十进制GB*h实际保留；不得从帧数或存储收费推断供应商向量。这些服务排除商品制造，F原件制造独立在failed_can中。 | source_ID; event_ID; provider_ID; provider_stage; provider_D; provider_D_unit; provider_B_x; provider_B_unit; actual_n; source_hours; direct_n_h; shared_n; line_seconds_h; all_line_seconds; endpoint_seconds_h; all_endpoint_seconds; capture_n; FOV_m2_seconds_h; all_FOV_m2_seconds; byte_seconds_h; all_byte_seconds; direct_byte_seconds_h; shared_byte_seconds; bytes_per_GB; network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h; scope; presence; owner_ID; pool_ID; version; Q; mode; local_hardware_ID; local_hardware_model; local_hardware_BOM; hardware_stage; hardware_owning_row; hardware_contract_ID; hardware_original_denominator; hardware_source_owner; capture_n_unit; capture_provider_D; capture_provider_D_unit; frame_ID; qa_job_ID; qa_attempt_ID; qa_original_ID; qa_job_status; qa_job_owner_h; qa_job_stage; qa_stage_actual_n; qa_stage_provider_D; qa_stage_provider_B_x; qa_stage_direct_h; qa_stage_shared_n; qa_stage_reserved_seconds_h; all_qa_stage_reserved_seconds; qa_job_V_x; qa_job_D; qa_job_count_unit | network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h | ghg-product |
| transport_activity | loaded_transport; empty_transport; idle_transport | 按持久源/路段/模式/池/版本记录映射源s -> 运单c -> 原事件e -> 原责任方h。固定capacity_basis=kg；仅有实际体积限制capacity_binding_evidence_ID时用m3，同一父分母不得混合kg与m3。三个层级保持同一source_mode。载货模式：d_s_c=payload_s_c*loaded_km_s_c；d_c_e=payload_c_e*loaded_km_c_e；d_e_h=payload_e_h*loaded_km_e_h，均采用每个子项实际载荷及实际路段距离。空驶模式：d_s_c=causal_reserved_capacity_s_c*empty_km_s_c；d_c_e=causal_reserved_capacity_c_e*empty_km_c_e；d_e_h=causal_reserved_capacity_e_h*empty_km_e_h；每个容量均为该次发车前在reservation_freeze_ID下冻结且与空驶有因果关系的预留量，包括失败/未用预留。有动力静止闲置模式：d_s_c=reserved_capacity_s_c*idle_h_s_c；d_c_e=reserved_capacity_c_e*idle_h_c_e；d_e_h=reserved_capacity_e_h*idle_h_e_h，采用实测闲置时长及该区间实际因果预留容量，包括失败/未用预留。空驶层不能复用载货载荷份额，任何闲置层均不能用距离0或只用时间。每个精确父项的all_d_s=sum_all_c(d_s_c)、all_d_c=sum_all_e(d_c_e)、all_d_e=sum_all_h(d_e_h)；alpha_s_c=d_s_c/all_d_s、beta_c_e=d_c_e/all_d_c、gamma_e_h=d_e_h/all_d_e，且o_c_h=sum_e(beta_c_e*gamma_e_h)。每个精确物理范围内核对all_d_c=d_s_c及all_d_e=d_c_e，缺口或重叠保持不完整，不得强行闭合。子记录构成父项实际同模式范围的完整互斥分区；共享分母须已知、有限、为正、同单位，不围绕未知子项重归一化。若完整zero_child_evidence_ID证明子项驱动量及已分配量均为零，该子项不发生交换，不计算其零分母后代比值；任何实际正活动或未知子项均保留，且除有证明的直接分配外保持不完整。有证明的纯直接层按direct_branch保留实际已分配活动，不计算零/不存在的共享比值。SOURCE模式从实际全源n_s开始：q_s_h=sum_c_e(n_s*alpha_s_c*beta_c_e*gamma_e_h)。CONSIGNMENT模式从精确源/路段/模式/运单实际已分配q_s_c开始，仅跳过有证明已纳入的alpha：q_s_h=sum_c_e(q_s_c*beta_c_e*gamma_e_h)。FINAL_OWNER模式仅保留精确源/路段/模式/事件/责任方/池/版本的实际已分配q_s_h。assigned_scope、included_layers及assigned_layer_proof_ID须证明每个跳层及实际已分配量；较宽源或运单量绝不能仅省略因子就变成目标量。每个未证明下游层仍须一次使用同模式比值。支持/逆向事件责任在活动发生时冻结；后续商品S/F/T/O仅选择原商品入场I_F，不改写已发生支持/逆向活动责任。原始实际活动n_s/q与供应商B_s/D_s独立；仅展开q_s_h*B_s/D_s一次。t*km供应商的loaded_tkm_h=q_s_h（仅原始活动为kg*km时用实际kg*km/1000）；vehicle*km供应商的empty_vkm_h=q_s_h；vehicle*h供应商的idle_vh_h=q_s_h。完整供应商须有绑定源的载货/空驶/闲置活动及原分母证据，已覆盖阶段不得重复外加。 用n_s_unit=D_s_unit记录实际供应商参考活动单位，并以B_s_exchange_units记录每项原向量交换单位；分配驱动量kg*km/m3*km/kg*h/m3*h不能替代这些原单位。 | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; owner_ID; pool_ID; version; n_s; B_s; D_s; source_mode; capacity_basis; capacity_binding_evidence_ID; reservation_freeze_ID; payload_s_c; payload_c_e; payload_e_h; loaded_km_s_c; loaded_km_c_e; loaded_km_e_h; causal_reserved_capacity_s_c; causal_reserved_capacity_c_e; causal_reserved_capacity_e_h; empty_km_s_c; empty_km_c_e; empty_km_e_h; reserved_capacity_s_c; reserved_capacity_c_e; reserved_capacity_e_h; idle_h_s_c; idle_h_c_e; idle_h_e_h; d_s_c; all_d_s; d_c_e; all_d_c; d_e_h; all_d_e; alpha_s_c; beta_c_e; gamma_e_h; o_c_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_total; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; Q; zero_child_evidence_ID; n_s_unit; D_s_unit; B_s_exchange_units | loaded_tkm_h; empty_vkm_h; idle_vh_h; 按模式逐层的alpha_s_c/beta_c_e/gamma_e_h | ghg-product |
| treatment_activity | intact_can_waste; carton_waste | 发运D_g_target、独立称量处理前接收R_g及唯一已证完整处理的原始入量U_g独立保留。以portion_ID及completion_proof_ID识别每个原同状态处理前入量部分p：仅该精确部分随后已证完全处理时，U_p才为其独立实测入量净kg；绝不是处理后灰、发运D、全部接收R或重复退回/尝试/状态记录。未证明完成就不能分配完整处理，实际失败/未知活动仍保留，完成状态未知为不完整。完整源j每一层都用U来源kg：u_j_c=sum_p_in_j_c(U_p)；u_c_g=sum_p_in_c_g(U_p)；u_g_h=sum_p_in_g_h(U_p)。p_in_j_c、p_in_c_g及p_in_g_h集合仅将同一源j/阶段及精确父运单/载体/责任范围内这些已完成原入量部分划成互斥分区。U_j_all=sum_all_c(u_j_c)、U_c_all=sum_all_g(u_c_g)、U_g_all=sum_all_h(u_g_h)；alpha_j_c=u_j_c/U_j_all、beta_c_g=u_c_g/U_c_all、gamma_g_h=u_g_h/U_g_all。拒收、未完成或仅接收的部分绝不进入这些完整U分母，原载体层及责任层也不例外。原事件责任来源为报废/丢弃时冻结的完整portion_owner_map_ID，不是后期销售或任意新责任方；未知部分来源不能靠已知部分重归一化填补。拒收/搬运/部分阶段资源源j固定实际stage_ID及实际物理部分区间：k_j_c=sum_p_interval_in_j_c(stage_mean_portion_kg*stage_portion_residence_s)；k_c_g合计该运单/载体相同实际阶段kg*s记录；k_g_h合计该载体/原事件责任方相同实际阶段kg*s记录。stage_mean_portion_kg是实测stage_portion_residence_s内独立观测的实际部分时间加权平均质量，不是旧收货kg或由平衡倒推的质量。保留实际阶段/状态/时间观测及变化，区间质量/来源不能解析则保持不完整。K_j_all=sum_all_c(k_j_c)、K_c_all=sum_all_g(k_c_g)、K_g_all=sum_all_h(k_g_h)；alpha_j_c=k_j_c/K_j_all、beta_c_g=k_c_g/K_c_all、gamma_g_h=k_g_h/K_g_all。同一精确父范围内，完整模式核对U_c_all=u_j_c及U_g_all=u_c_g，部分模式核对K_c_all=k_j_c及K_g_all=k_c_g；缺口/重叠保持不完整，不能强制修正。任何部分/搬运层都不能改用仅接收kg或仅责任参考kg份额。完整与部分源池须由实测物理互斥阶段/资源记录组成，与原源总量核对，同一资源不得在两模式重复；未拆开的全部接收供应商向量不能改标签冒充仅完整U源。每个共享分母覆盖该父项所有实际子项，须已知、有限、为正且模式一致（完整为kg，部分为kg*s）；保留拒收/失败/未用因果记录，不能隐藏未解释源资源。有zero_child_evidence_ID证明的零子项，其完整/部分已分配量为零，对该缺席分配不计算后代比值；拒收/搬运/部分真实资源仍保留在各自实际源记录，未知绝不当零。纯直接层按direct_branch用实际已证明分配量，不求0/0，也不另留建模者可选驱动量。实际n_j及原单位供应商B_j/D_j与这些驱动量独立。SOURCE：q_j_h=sum_c_g(n_j*alpha_j_c*beta_c_g*gamma_g_h)。CONSIGNMENT从实际已分配q_j_c开始，仅跳已证明alpha，保留beta/gamma。CARRIER从实际已分配q_j_g开始，仅跳已证明alpha/beta，保留gamma。FINAL_OWNER仅保留精确源/阶段/模式/部分/事件/责任方/池/版本的实际已分配q_j_h。assigned_scope、included_layers及assigned_layer_proof_ID须证明每个已纳入层及实际已分配量；未证明下游层仅应用一次，全源量不能替代已分配量。实际归属原分子q_j_h*B_j/D_j仅展开一次。废物输出供应商把这些互斥完整/部分向量恢复为原始合计，仅相同身份/属性/单位相加，再除原发运D_g_target一次；输出D_g_target/Q展开为处理分子/Q。迟到处理更正用原历史发运分母及原责任方/池/版本，当期发运0不是新分母。不得对D或R统一套完整处理因子、由二者推断U，或在此废物输出旁再加重复产品处理输入。 用n_j_unit=D_j_unit记录该实际源资源/服务的参考单位，以B_j_exchange_units记录每项原向量交换的属性/单位；完整kg与部分kg*s仅为分配驱动量，不能替代原源或向量单位。 | treatment_source_mode; source_ID; treatment_stage; stage_ID; consignment_ID; carrier_ID; portion_ID; interval_ID; event_ID; owner_ID; pool_ID; version; completion_proof_ID; portion_owner_map_ID; U_p; u_j_c; U_j_all; u_c_g; U_c_all; u_g_h; U_g_all; stage_mean_portion_kg; stage_portion_residence_s; stage_portion_state; k_j_c; K_j_all; k_c_g; K_c_all; k_g_h; K_g_all; n_j; B_j; D_j; alpha_j_c; beta_c_g; gamma_g_h; q_j_c; q_j_g; q_j_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_extent; D_g_target; R_g; U_g; Q; zero_child_evidence_ID; intake_event_ID; completion_event_ID; n_j_unit; D_j_unit; B_j_exchange_units | q_j_h; q_j_h*B_j/D_j; 完整U来源kg或部分阶段kg*s逐层归属处理向量 | ghg-product |
| device_activity | balance_support; logger_support | 按device_method采用固定实际衡器/记录器暴露驱动量，以物理设备小时保留e_a_h及原D_a/B_a_x。f_a_h=e_a_h/L_a，最终全历史替换f_a_h=e_actual_a_h/all_history_e。activity=D_a*f_a_h/Q Item(s)；按capital_method仅展开f_a_h*V_a_x/Q一次，保留每条旧记录差量及精确包排除。 | source_ID; asset_ID; physical_device_ID; device_model; device_BOM; D_a; D_a_unit; D_provider_a; B_a_x; B_a_unit; V_a_x; device_interval_ID; interval_start_UTC; interval_end_UTC; device_interval_h; direct_device_h_h; shared_device_h; reserved_device_h_h; all_reserved_device_h; served_union_map_ID; sensor_location_ID; served_polygon_vertices_m; served_union_m2_seconds_h; all_served_union_m2_seconds; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new_a_h; f_old_a_h; V_new_a; V_old_a; calibration_service_ID; battery_model; included_stage_ID; excluded_same_source_stage_ID; allocation_mode; owner_ID; pool_ID; version; Q | D_a*f_a_h/Q Item(s); f_a_h*V_a_x/Q | ghg-product |
| temperature_method | failed_can; service_out | 对既有常温未开封整罐路线，在所有准入的直接/共享/房东/备用储存及柜台区间、营业/闭店/闲置期间采集全期实际温度/标签/密封证据，使用实际本地logger_support物理设备及spatial_coverage_map_ID。保留原时间戳/时区、实际时钟更正及一次同步UTC、校准ID/有效性、raw_temperature_C及更正值；temperature_value_mode为原始模式时temperature_C=raw_temperature_C+calibration_correction_C，或保留已更正temperature_C而不再更正。事前固定declared_interval_s，以cadence_validation_ID证明实际空间位置、节奏及不确定性足以核验实际标签储存指示；保留observed_interval_s、实际起止覆盖及每个缺口的原因/解决记录，不对未记录缺口插值，也不从交易快照推定全期。匹配label_condition_record_ID/来源及实际地区批次标签/储存原文，保留定性条件及单位，标签未给数值不得虚构限值。标签适用性、时钟/校准/节奏/空间覆盖未知或缺口未解决时，该路线必需证据不完整，不默认接受；不推断食品安全认证。同一记录器数据由cp_goods读取用于商品/服务QA；cp_devices仅分配该实际物理仪器一次，不另计温度测量或设备数。 对原罐/批次事件保留seal_inspection_ID/状态、实际标签照片/来源及inspection_time_UTC，不能用其替代全期温度。 | temperature_record_ID; physical_device_ID; sensor_location_ID; deployment_ID; raw_temperature_C; temperature_C; calibration_correction_C; temperature_value_mode; timestamp_raw; time_zone; clock_offset_s; timestamp_UTC; clock_sync_ID; temperature_calibration_ID; calibration_validity; declared_interval_s; observed_interval_s; cadence_validation_ID; gap_start_UTC; gap_end_UTC; gap_reason; gap_resolution; spatial_coverage_map_ID; label_condition_record_ID; label_condition_source; observed_label_text; label_temperature_condition; label_condition_unit; label_storage_instruction; pool_start_UTC; pool_end_UTC; pool_ID; version; seal_inspection_ID; seal_status; label_photo_ID; inspection_time_UTC | temperature_C; 全期标签/温度/密封覆盖及缺口QA | hormel-classic; usda-canned |
| weighing_method | intact_can_waste; carton_waste | 在实际发运门用具名本地balance_support，证明量程/校准适用且有同时零点核验：D_dispatch_net_kg=gross_kg-tare_kg为weighing_time_UTC独立观测的完整实物发运量，并链接weighing_record_ID/dispatch_event_ID。R_receiver_net_kg=receiver_gross_kg-receiver_tare_kg使用实际receiver_scale_ID/时间/记录，独立于发运。目标/源部分D_g_target及R_g遵循既有实际源图，不能把完整共享运单量叫作目标已分配量。对同状态具名retained_portion_ID，在起止端点独立称完整部分加容器毛重及各端点实际匹配容器皮重：endpoint_start_net_kg=endpoint_start_gross_kg-endpoint_start_tare_kg；endpoint_end_net_kg=endpoint_end_gross_kg-endpoint_end_tare_kg。保留实际端点时间、状态、原记录及校准。event_free_proof_ID须证明配对端点之间无收货/移出/转移/取样/输出；有事件的区间按实际事件切分，仅实际匹配的无事件保留部分进入状态变化核对。independently_measured_state_change_kg=sum(endpoint_end_net_kg-endpoint_start_net_kg)，仅合计这些互斥保留部分，不能由库存平衡倒推。待运库存期末总量来自另行独立测量的independent_close_weighing_record_ID，不能用这些差值拼造。所有真实样品退出/退回及发运各保留独立事件ID一次，皮重或事件不重复扣除。净变化仅为质量QA，不能推断气体/水排放、干燥因子或新制造输入。部分身份/皮重/时间/无事件证据/校准未知保持不完整。 每个端点独立识别实际衡器、有效校准、同时零点核验及匹配皮重记录，不能由首端点或期末平衡推断另一端点。 皮重仅为实际外部测量承载器，绝不是原罐体/封口或瓦楞纸板废物载体本身；这些载体组分全部保留在废物净质量内。记录tare_object_ID及其实际生命周期物料清单/源责任方（实际衡器一体秤盘属于完整衡器）；不存在承载器时仅有证据才能记零皮重，不能默认。每个端点识别匹配皮重对象，独立承载器生命周期未解决须明确保留，不能假定含在实验室中。 | weighing_record_ID; physical_device_ID; weighing_time_UTC; weighing_calibration_ID; weighing_capacity_range_record_ID; zero_check_ID; dispatch_event_ID; receiver_weighing_record_ID; receiver_scale_ID; receiver_time_UTC; receiver_gross_kg; receiver_tare_kg; retained_portion_ID; endpoint_state; endpoint_start_record_ID; endpoint_end_record_ID; endpoint_start_time_UTC; endpoint_end_time_UTC; endpoint_start_gross_kg; endpoint_start_tare_kg; endpoint_end_gross_kg; endpoint_end_tare_kg; endpoint_start_net_kg; endpoint_end_net_kg; event_free_proof_ID; independent_close_weighing_record_ID; independently_measured_state_change_kg; gross_kg; tare_kg; D_g_target; R_g; observed_close_held; pool_ID; version; endpoint_start_balance_ID; endpoint_end_balance_ID; endpoint_start_calibration_ID; endpoint_end_calibration_ID; endpoint_start_zero_check_ID; endpoint_end_zero_check_ID; endpoint_start_tare_record_ID; endpoint_end_tare_record_ID; D_dispatch_net_kg; R_receiver_net_kg; tare_object_ID; tare_object_BOM_owner; endpoint_start_tare_object_ID; endpoint_end_tare_object_ID; carrier_component_exclusion_check_ID | endpoint_start_net_kg; endpoint_end_net_kg; independently_measured_state_change_kg; 独立发运/接收/期末QA |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| identity_gate | all inventory rows | 绑定前每行须有精确实际身份/类型/状态/属性/单位及官方原件直读UUID证据，不推断UUID。未绑定候选行须完成相应数量及供应商边界。 | 逐行原件及回执；实际供应商向量 |
| coverage_gate | all inventory rows | 已知缺席须有全期直接/共享/房东证据；未知为不完整。实物总移动、最终有效验收及S/F/T/O责任独立。所有协议flow_role行必须属于其过程，复用台账ID且不重复归一化。 | 签署完整台账；协议审计；修订历史 |
| carton_stock | carton_waste | 追踪原始carton_ID及收货门独立原纸箱净kg，排除捆带/薄膜/罐并保留实际含水状态；干燥仅指常温干燥储存，不作烘干校正。carton_predicted_close=carton_opening+carton_received+carton_returned+carton_internal_in-carton_customer_handover-carton_supplier_return-carton_internal_out-carton_dispatch-carton_sample-carton_confirmed_missing+carton_state_change；carton_residual=carton_observed_close-carton_predicted_close，正为超额/负为短缺。拆平纸箱或报废仅是商品至待运状态内部变化，不是另一次退出。状态变化须用同一保留具名部分无事件配对重量独立测得，不能由平衡倒推。制造保持仅在经核实原始W_i向量中一次；纸箱当前湿kg不是新制造输入。 | 校准源收货及全部转移路径；匹配纸箱/运单ID；独立端点重量 |
| support_gate | all inventory rows | 资本、运行、信息技术/安防/支付/管理、清洁、日常质检、运输及实际废物源行满足complete_method前不得宣称完整RETAIL；独立审核前科学审核保持待定。 | 具名原子支持记录；向量阶段去重；审核记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_identity | all inventory rows | 执行scope及route；不得把CPC211加工肉混同活体动物或把常温稳定标签当作所有罐头安全证明。 | un-cpc-62223; usda-canned |
| validate_ledgers | all inventory rows | 核对独立原件数量及待运废物质量，分别调查有符号余差及已确认遗失，汇总时抵销匹配内部转移ID，保留零产出池。要求接收门R及唯一已处理U，不能用发运D替代。 |  |
| validate_complete | all inventory rows | 要求精确兼容原始源合计后除Q一次；所有阶段责任、供应商分母、资产历史替换、不重复分配及双语行/规则/协议/输入一致。缺失模块/身份/未知观测均明确保持不完整，不得默认通过。 | ghg-product |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | unit_process |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 完成固定补全及身份后用于匹配的较窄整罐柜台RETAIL；GOODS须独立命名 |
| excluded_use | 整个叶类肉零售；活体动物；冷链路线；单独商品制造；以未验证记录宣称完整 |
| required_metadata | SKU/地区/批次/物料清单；门；Q/池/版本；全部源/供应商/分母；S/F/T/O；路线证据 |
| required_quality_disclosure | 未绑定身份；未验证具名支持记录；未解决观测余差；科学审核待定 |
| update_trigger | SKU/配方/罐/供应商/边界/寿命变化；迟到退回或验收；源更正 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62223 | official_guidance | UNSD CPC Version 3.0 62223, explanatory note, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62223; retrieved 2026-11-01 | 仅211肉制品分类；较窄服务边界 |
| hormel-classic | standard | Hormel Foods, SPAM Classic manufacturer product specification, https://www.spam.com/varieties/spam-classic; retrieved 2026-11-01 | 实际品种及成分说明；网页要求以货架实物包装为准。不是生命周期清单、当前批次或门店证据。 |
| hormel-formulation | standard | Hormel Foods signed Product Formulation Statement, SPAM CLASSIC 12OZ (340g), code30074-13872, signature dated2023-01-10, PDF page2, retained publisher-authored sheet mirrored at https://www.daycareresources.org/uploads/training/PFS-%20Retail/Spam/Spam%20Classic%2030074-13872%2001-10-24%20v2.pdf; retrieved2026-11-01 | 仅历史型号/规格及猪肉身份；镜像文件名日期与签署日期不同。不以膳食折算产率作制造产率，也不以340g作现场测量。 |
| usda-canned | official_guidance | USDA FSIS, Shelf-Stable Food Safety, PDF pages1-4, https://www.govinfo.gov/content/pkg/GOVPUB-A110-PURL-gpo38739/pdf/GOVPUB-A110-PURL-gpo38739.pdf; retrieved2026-11-01 | 常温稳定与需冷藏的区别、包装完整性检查及追踪代码。不是现场批准、统一有效期或生命周期清单因子。 |
| ghg-product | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard2011, Chapter9, PDF page65 printed63, https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅一般细分/物理关系原则；本PCR通过前景协议固定实际驱动量和服务范围，不宣称符合整项标准。 |
