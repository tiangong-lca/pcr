---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-beverages
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 专门饮料店原厂密封PET瓶天然泉水柜台零售

## 1. 范围与适用性

本较窄方法适用于有人值守的专门饮料店柜台销售原厂密封PET瓶装无调味、非碳酸、无酒精天然泉水。每个数据集保留其实际同质厂家/水源/批次/地区/容量配置g。对象为增量RETAIL服务；另行声明的GOODS系统具有独立范围。产品原件不证明具体门店、批次、完整包装物料清单或供应商。所有强制义务均进入下列支持表。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-beverages |
| classification_refs | CPC 3.0 62226; narrower; 专门店饮料零售服务 |
| covered_products | 原厂密封PET瓶装非碳酸无酒精天然泉水的专门饮料店柜台服务；品牌/地区/容量为实际g参数 |
| excluded_products | 含酒精/碳酸/调味或处理饮用水路线；麦芽；非PET/开封/杯饮/分装销售；批发；网购/配送零售；混合品类综合店 |
| representative_product | evian日常系列美国500mL PET商品仅为有限商业案例，不是品牌/地区/规格门槛、实测装量/BOM/再生比例或LCI默认值 |
| production_route | 供应商收货；实际标签/密封检查；常温干燥货架；有人值守专门店柜台；顾客自提；受控退回、收集及载体交接 |
| market_state | 完整原厂未开封非碳酸、无酒精PET瓶；实际标签/温度及实测净内容物；不宣称干物质或恒定质量 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 专门饮料店柜台未开封 PET瓶天然泉水 瓶装水零售 |
| 数量要求 | 一项最终有效原瓶零售服务 |
| 性能要求 | SKU/批次匹配、密封完整且满足声明的标签/储存/交易验收条件；不隐含安全认证 |
| 使用寿命或周期 | 预先固定服务池至截止时间，后续修订原记录 |
| reference_flow_link | service_out |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 专门饮料店柜台一瓶未开封 PET瓶天然泉水 瓶装水零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际SKU与地区; 批次及非碳酸无酒精水身份; 原始实测净内容物及实际标称容量; 完整瓶身瓶盖防拆环标签胶粘剂物料清单; 实际二级包装; 实体专门饮料店柜台渠道; 收货及最终验收门; 服务池与截止时间; 退回实物状态及原始责任; 源覆盖; 供应商版本及未解决身份 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | service_out; failed_bottle | 物品数量 | Item(s) | 原瓶服务数、实际标称容量mL、实测液体净kg、完整包装kg和实际载体kg独立；不得用0.500 kg或标称体积换算服务或废物。 |
| normalization | all inventory rows |  |  | 所有最终量均为每参考流、reference_flow，仅最终除Q一次，原始台账不预除。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 零售收货门实际未开封均质原瓶 |
| starting_condition_role | 保管起点；失败制造/入场量仍明确纳入 |
| product_classification_scope | CPC 3.0 62226较窄子集；第244组瓶装水；不覆盖241/242/243组或整个244组 |
| recursive_input_rule | 服务不递归为商品生产；failed_bottle为实际外部产品输入，不是排除的保管卫星流 |
| upstream_dataset_requirement | 经核实的供应商发运门均质W_F/N_F制造及独立F运输；成功S保留在独立GOODS |
| disclosure | 具有固定完成方法的具名核心及支持清单；披露所有未验证身份、数量、源包及科学审核状态 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope | all inventory rows | 要求实体专门饮料店有人值守柜台购买、顾客现场领取原厂未开封PET瓶装非碳酸、无酒精、无调味天然泉水。核验实际水源身份、地区放行/标签、无碳酸/酒精/添加剂、批次及完整PET瓶体/瓶盖/防拆环/标签/胶和二级包装BOM；品牌、国家、标称容量可在分别g下变化。evian500mL及国际FAQ仅为案例证据，历史再生料比例不是实际树脂溯源或全包装系数。排除其他水处理/产品路线、酒精/碳酸/调味、麦芽、非PET/杯饮/倒装/补充灌装/饮水机/餐饮、批发、网购/配送及混合品类综合店。独立破坏性常规质检按qa_support提交原件并仅一次转F，实验室承担实际样品/载体资源和处理，不再重复现场废物发运。 | un-cpc-62226; evian-500; evian-faq |
| class_scope | all inventory rows | 可复用类别为原厂密封PET瓶无调味非碳酸无酒精天然泉水的常温实体专门柜台零售；实际水源处理/放行须证明天然泉水身份，容量和树脂再生比例须逐g举证，不能继承evian默认值。现有beverage_state密度/温度及样本代表性方法仍强制适用。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家或包装规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均袋/罐或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62226; evian-500; evian-faq |
| route | all inventory rows | 常温干燥货架路线要求实际标签/日期、密封及全期温度记录，清洁阴凉干燥、远离化学品/日光储存，不冷却商品。须证明直接/共享/房东/租赁/临时/备用服务空间在营业/闭店/闲置/维护期间无服务本路线的供暖/制冷（含外购及非制冷剂供热）、固定燃烧及制冷剂设备。照明、零售信息技术/安防及具名必要支持仍纳入。路线使用数字记录/收据、人工搬运和徒手拆二级包装，无零售另加袋/标签或独立搬运车辆/工具；须有全期缺席证据，出现时为不适用而非零。零售保持密封，已开瓶退回不再售卖或杯饮。报废破封/重新盖好完整瓶及收集水使用下列专门卡；完整组件收集且无未计量环境流失为适用门。组件缺失、额外化学品、混合杂物、未收集排放或新增设备未知或存在时，完整前须增加准确物理扩展及对齐协议。不为本非碳酸水路线杜撰酒精蒸发、CO2脱气或生物呼吸模型。 上述已有环境记录按ambient_observation_method/cp_ambient采集，实际物理器具按ambient_logger_method绑定；液体密度读数不是环境历史。 | evian-500; evian-faq |
| responsibility | failed_bottle; service_out | RETAIL为收货门至最终柜台服务的增量系统，包括失败原件制造及其独立入场运输、实际逆向移动、废物及全部支持模块。每个original_ID当前仅有一种责任：S为最终有效服务，F为终结零售失败或日常质检牺牲，T为有证据的持续责任转移，O为开放待定。W_i是供应商发运门完整原件水及经核实原包装制造量；I_i是独立发运至收货运输。均质F原件通过failed_bottle一次展开sum(W_i for F)，不得再加W_F。S制造和入场运输排除在RETAIL外，仅可在另名GOODS系统中加一次。T/O保留具名原始责任方及开放义务。即使无实物退回，撤销验收也替换原S状态；纯财务退款不撤销验收。责任转移不是实物交换。 | ghg-product |
| custody_fate | failed_bottle; service_out | 外部保留但无最终合格验收的原件不是服务，也不是零售商废物。须记录具名接收方、实际状态、保管及持续W_i/I_i责任；供应商退回须有实际接收回执及持续责任方。真实移动与S/F/T/O变化独立保留；内部转移ID在汇总抵销。不得删除未验收外部保留或把其背景分配为虚构零售处理。 | ghg-product |
| original_bundle | failed_bottle | 每个供应商原源采用互斥的实际单瓶原始向量W_i_x或有证据的原厂完整均质组合包向量V_bundle_x。组合包模式要求全部n_bundle>0个实际同SKU/批次/配置瓶original_ID、相同瓶制造范围、完整共享纸箱/膜物料清单及签署供应商源阶段/分母证明；每个列明原件仅一次W_i_x=V_bundle_x/n_bundle。该固定同单位原件数细分守恒sum_i(W_i_x)=V_bundle_x，不是按净水质量分配。实际瓶向量不同或供应商向量混入无关操作时须实际供应商细分，未知剩余保持不完整，不能用均分分支。供应商仅瓶向量与单独实测二级包装向量须先按源/阶段互斥后相容汇总，不能加到已完整组合包。原纸箱/膜源ID的F制造跟随相同原件已分份额；之后实际拆除/发运仅为实物保管/服务废物，不是新制造。实际F入场运输使用同原件包裹图及独立观察运输和模式匹配驱动量，不能用制造V作活动。后续S/F/T/O仅替换原商品责任，不改历史逆向/支持事件责任方。 | ghg-product; evian-500 |
| modules | all inventory rows | RETAIL包括核心及下列具名支持卡，必须纳入建筑壳体及固定装置、货架/柜台、照明及信息技术/安防/支付/管理资本和运行、网络/后台服务、日常质检、实际F入场运输、逆向及支持运输、修理和终端资产。以实际原子源向量及下列固定驱动量执行capital_method、support_method、transport_method及complete_method；缺席模块须有全期签署证据。每张支持卡固定一个实际可计量产品或服务及其原始活动。在该身份下按实际型号/实例/供应商分别记录，绝不能把异质型号向量当作一个物品相加。身份、数量或包证据未知须明确保留。缺失源或供应商边界不得用金额、零或泛化扩展声明替代。 | ghg-product |
| instrument_purpose | capture_vessel_support; balance_support; temperature_probe_support; density_vessel_support | 实际可重复使用收集容器只要执行真实零售漏水收集/存放即属于零售，其制造/维护/清洗/运输/寿命终结归capture_vessel_support。天平、液温探头及定容器卡仅在真实日常零售运行/质检使用时发生，须原任务用途/订单及有日期运行记录。仅为本次LCA研究或独立方法研究新增的专用器具为独立披露研究资源，排除在RETAIL外，保留预先固定用途/源ID，不能为负担高低事后改标签。共享日常/研究器具按预定用途台账细分实际预留设备小时，并执行全部受益方e/L生命周期方法；日常/零售份额仅纳入一次，互斥研究份额单独披露。日常运行同时提供LCA观察仍属于日常。用途/混用覆盖未知为不完整而非零。已包含于有证明完整qa_support源的供应商/实验室所有器具不再新增本地资产。 | ghg-product |
| waste_gate | intact_bottle_waste; opened_bottle_waste; liquid_waste; carton_waste; film_waste | 每种载体须实测状态及有接收方签署的匹配接收证明。未开封废瓶包含完整原包装及水，绝非标称容量或纯PET。已开瓶废物为实际完整原包装重新盖好并含实测残水，包括实际空瓶状态；不得假定缺失组件存在。液体废物为单独收集、未掺其他物质的原瓶渗漏/倒出水，称量收集载体并扣除收集容器皮重；瓶内残水或完整清洁包已带走的水不计本卡。纸箱与膜为单独发运的实际原瓦楞纸板和实际均质聚乙烯二级收缩膜；材料须批次/物料清单证明，未知复合膜或其他材料不能视为聚乙烯。同状态完整处理一次包含全部所含组分；不再把所含水作为基本排放、不另给PET抵扣或重复处理组件。D为发运净kg，独立称重的处理前接收门R及唯一完整处理U不同。拒收/部分处理仍按treatment_activity保留实际资源，不使用完整成功向量。 | evian-500; evian-faq |
| beverage_state | all inventory rows | 执行bottle_state_method及cp_bottle_state。原内容物参考质量m0_i独立于当前残液测量。标签标称体积不能确定实际净灌装质量；瓶盖/标签/防拆环质量不是PET瓶身质量。内容物首选毛重减完整空包装，采用同SKU/批次独立代表性牺牲原瓶，保留毛重/包装端点及取样代表性/不确定性。仅实际使用直接体积测量时，liquid_kg=V_L*rho_T，密度须在同实际温度及代表性溶解矿物基质下以独立校准定容称量获得；绝不用默认1 kg/L。不纳入冻结、碳酸或酒精混合物。整载体直接净kg不再换算。 直接实测m0_i仅属于其实际牺牲original_ID/sample_ID，不得复制为每个未开封售出原件的实际称重。批次抽样估计须预定随机原件ID抽样框、独立重复原瓶、校准同批端点、观察离散/覆盖、供应商收货净灌装记录及披露取样/代表性不确定性；批次身份/覆盖未解决保持不完整。原制造仍按有证据的均质数量/物料清单供应商基准，不杜撰净灌装系数。 原瓶身PET牌号及实际再生比例须签署批次/树脂链供应商声明及批次溯源；盖/环/标签/胶粘剂分别保留实际材料声明及同批独立称重组件质量。校准天平/皮重、保留全部组件及观察状态，组件合计与独立完整空包装称重闭合。目视、网页比例或仅瓶身再生比例均不证明整包装再生比例或生命周期清单。材料/批次/再生比例证据缺失保持未验证，不采用任一地区网页比例作默认。 | evian-500; evian-faq |
| return_states | failed_bottle; service_out; opened_bottle_waste; liquid_waste | 开瓶或顾客退回本身不证明报废或F。分别保留实际验收有效性、保管、隔离、报废及废物外运事件。无移动的撤销验收也移除S；纯财务变化保持有效S。仍有效S的消费者回收为另行声明的回收目的，保留实际源责任方/事件图，不新增F原件制造。实际历史服务/逆向/质检支持责任图按原目的固定，后续S/F/T/O不改写。原件报废仅一次转F，即使水及包装后来分载体运输；全部后代连接同original_ID，不再取得新的W_i/I_i。供应商退回及外部保留须实际接收方/状态和持续源责任，不能虚构现场废物。 | ghg-product |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 原瓶柜台服务 | required | scope及route | 服务及失败制造 | Q |
| cleaning | 合同地面清洁 | required | 实际合同完整服务包 | 支持清洁 | Q |
| waste | 残余载体交接 | conditional | 实际载体存在；不存在须签署缺席证据；未知不完整 | 整载体处理 | Q |
| support | 必需外部支持完成 | required | 固定模块完成；不得隐性排除 | 逐源原子扩展 | Q |

### 过程：原瓶柜台服务 (`retail`)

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

###### 供应商发运门原厂未开封 PET瓶天然泉水 整瓶水，零售失败责任 (`failed_bottle`)

每个F原件一次完整原件制造背景，含经核实的完整原包装。入场运输独立。它不是服务、当前废物kg或纯水原料。

- 选定流：供应商发运门原厂未开封 PET瓶天然泉水 整瓶水，零售失败责任
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_F/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_goods`
- 来源：evian-500; evian-faq

#### 输出

##### 产品流

###### 专门饮料店柜台一瓶未开封 PET瓶天然泉水 瓶装水零售服务 (`service_out`)

最终有效合格原瓶服务；不宣称瓶装水生产、营养功能或干质量。

- 选定流：专门饮料店柜台一瓶未开封 PET瓶天然泉水 瓶装水零售服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_goods`
- 来源：un-cpc-62226

### 过程：合同地面清洁 (`cleaning`)

#### 输入

##### 产品流

###### 合同预留干燥货架零售地面清洁服务 (`cleaning_in`)

按实测预留m2计量的一项实际原合同地面清洁服务。clean_method固定正原预约分母及全部真实执行/失败/取消/未用阶段资源；作业/完成面积为零也不删除预约/运输/准备或其他实际资源。每个原任务/目标记录保留其自身源向量及精确已分范围；本方法不宣称已有完整供应商。

- 选定流：合同预留干燥货架零售地面清洁服务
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

###### 报废未开封 PET瓶天然泉水 瓶及所含水，完整载体 (`intact_bottle_waste`)

发运门实际未开封密封整瓶废物，与纸箱分离；须接收方确认完整载体处理、实际状态和数量。

- 选定流：报废未开封 PET瓶天然泉水 瓶及所含水，完整载体
- 流属性/单位：质量 / kg
- 数量规则：sum(D_bottle_target)/Q kg
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：evian-faq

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

###### 报废完整已开封 PET瓶天然泉水 瓶及实测残水 (`opened_bottle_waste`)

实际完整原包装重新盖好收集，当前残液独立测量；仅实测为空时包括完整空包装。不得视为纯PET或标称内容物。

- 选定流：报废完整已开封 PET瓶天然泉水 瓶及实测残水
- 流属性/单位：质量 / kg
- 数量规则：sum(D_opened_target)/Q kg
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：evian-500; evian-faq

###### 单独收集待处理的未掺杂原天然泉水 (`liquid_waste`)

实际分离水载体，扣收集容器皮重；不含瓶内保留液或合同清洁输出已包含的液体。

- 选定流：单独收集待处理的未掺杂原天然泉水
- 流属性/单位：质量 / kg
- 数量规则：sum(D_liquid_target)/Q kg
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：evian-500; evian-faq

###### 废弃原聚乙烯二级收缩膜 (`film_waste`)

批次/物料清单核实的实际均质聚乙烯膜，按观察状态称量，与纸箱及完整瓶分开发运。未知多层组成不完整。

- 选定流：废弃原聚乙烯二级收缩膜
- 流属性/单位：质量 / kg
- 数量规则：sum(D_film_target)/Q kg
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：evian-500; evian-faq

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

###### 完整可重复使用液体收集容器生命周期服务 (`capture_vessel_support`)

一个按Item(s)计量的实际完整型号/物料清单物理资产，保留实际D_a/D_provider_a及全部受益方预留、使用、存放和闲置区间实测预留设备小时e_a_h。执行capital_method及capital_activity，含实际维护、校准、清洗/污水、修理、更换、资产运输及终端处理。实际液体/容器皮重与收集液体独立，容器制造及最终容器处理不计liquid_waste。门店运行电力仍在electricity_in；独立实验室所有器具归qa_support，不再作本地资产源。不宣称已有生命周期供应商，须实际组件/源阶段及完整原单位向量证明。

- 选定流：完整可重复使用液体收集容器生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整经校准零售质量天平生命周期服务 (`balance_support`)

按instrument_purpose仅在实际日常零售/质检使用时发生；已证仅方法研究用途单独披露，不作RETAIL交换。一个按Item(s)计量的实际完整型号/物料清单物理资产，保留实际D_a/D_provider_a及全部受益方预留、使用、存放和闲置区间实测预留设备小时e_a_h。执行capital_method及capital_activity，含实际维护、校准、清洗/污水、修理、更换、资产运输及终端处理。实际液体/容器皮重与收集液体独立，容器制造及最终容器处理不计liquid_waste。门店运行电力仍在electricity_in；独立实验室所有器具归qa_support，不再作本地资产源。不宣称已有生命周期供应商，须实际组件/源阶段及完整原单位向量证明。

- 选定流：完整经校准零售质量天平生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整环境温度记录仪生命周期服务 (`ambient_logger_support`)

用于全期路线观测的实际完整物理环境记录仪，按ambient_logger_method保留型号/物料清单/原单位数量及全部用途设备小时归属。不能假定其兼任液温探头；已证集成硬件仅计一个对象。实际日常及预先独立研究用途按instrument_purpose处理。须完整原生命周期源证据，不虚构已有供应商。

- 选定流：完整环境温度记录仪生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_ambient_asset`
- 来源：ghg-product

###### 完整经校准液温探头生命周期服务 (`temperature_probe_support`)

若为同一有证明的完整物理环境记录仪，ambient_logger_method在ambient_logger_support下仅一次承担该对象及物理区间；本卡仅覆盖实际独立液温探头，不重复设备。按instrument_purpose仅在实际日常零售/质检使用时发生；已证仅方法研究用途单独披露，不作RETAIL交换。一个按Item(s)计量的实际完整型号/物料清单物理资产，保留实际D_a/D_provider_a及全部受益方预留、使用、存放和闲置区间实测预留设备小时e_a_h。执行capital_method及capital_activity，含实际维护、校准、清洗/污水、修理、更换、资产运输及终端处理。实际液体/容器皮重与收集液体独立，容器制造及最终容器处理不计liquid_waste。门店运行电力仍在electricity_in；独立实验室所有器具归qa_support，不再作本地资产源。不宣称已有生命周期供应商，须实际组件/源阶段及完整原单位向量证明。

- 选定流：完整经校准液温探头生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整经校准定容密度容器生命周期服务 (`density_vessel_support`)

按instrument_purpose仅在实际日常零售/质检使用时发生；已证仅方法研究用途单独披露，不作RETAIL交换。一个按Item(s)计量的实际完整型号/物料清单物理资产，保留实际D_a/D_provider_a及全部受益方预留、使用、存放和闲置区间实测预留设备小时e_a_h。执行capital_method及capital_activity，含实际维护、校准、清洗/污水、修理、更换、资产运输及终端处理。实际液体/容器皮重与收集液体独立，容器制造及最终容器处理不计liquid_waste。门店运行电力仍在electricity_in；独立实验室所有器具归qa_support，不再作本地资产源。不宣称已有生命周期供应商，须实际组件/源阶段及完整原单位向量证明。

- 选定流：完整经校准定容密度容器生命周期服务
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

###### 独立日常零售瓶装水实验室检验服务 (`qa_support`)

按固定活动单位计的实际独立日常零售瓶装水实验室检验服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。 一个Item(s)是一项以原整瓶提交且由qa_job_ID唯一识别的检验合同任务，包括无有效结果或执行中止的任务。重复尝试属于同一任务及其实际阶段向量，不得另套成功检验因子；support_activity固定全部资源归属。

- 选定流：独立日常零售瓶装水实验室检验服务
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

按固定活动单位计的实际实际载货公路货物运输服务；transport_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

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

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| pool_method | all inventory rows | 预先声明pool_ID、相同SKU/路线/场址配置及截止时间。纳入营业、闭店、闲置、拒收、隔离、失败及零销售批次。Q=count(distinct original_ID with final valid qualified handover)；重复再销售不增加同一原件有效数量。Q=0保持不可归一化。迟到验收变化替换原池/版本的分子、分母和去向，不能再计入另一池。不提供共产品抵扣或价格分配。 | ghg-product |
| shared_method | electricity_in; cleaning_in | 优先实测细分：q_h=q_direct_h+q_shared*a_h。电力先拆互不重叠的实际照明/设施固定源及信息技术/柜台运行/闲置源，前者按服务面积×时间，后者按所有受益方预留设备秒分配，包含失败和未用预留。每个照明/固定源d_h=served_m2_h*served_h_h；每个信息技术/柜台源d_h=reserved_device_seconds_h；a_h=d_h/all_driver，all_driver=sum_all(d_h)>0且已知。保持源单位独立并使完整子池与总表核对。只有总表包括子表时才扣子表。清洁仅使用clean_method原冻结合同预留地面面积图及直接/正共享/精确已分分支；作业/完成面积为独立结果核对，不作份额或分母。不得围绕未知受益方重新归一化已知比例。 | ghg-product |
| capital_method | all inventory rows | 对资产a的一个实际型号/物料清单，D_a为建筑壳体完整安装参考面积m2，或其他资产卡完整设备实际数量Item(s)，不是暴露量。供应商每D_provider_a的B_a_x给出V_a_x=(D_a/D_provider_a)*B_a_x，参考单位须相同；若供应商已给完整实际实例原始V_a_x，则保留V_a_x。D_provider_a与D_a独立记录。f_a_h=e_a_h/L_a，建筑壳体/货架/柜台实测预留m2*h，照明/收银/相机/管理设备实测预留设备*h，覆盖每个受益方及包括闲置的每期。正共享暴露分母须完整已知有限且同单位。清单卡活动为D_a*f_a_h/Q，供应商单位向量为V_a_x/D_a，展开仅为f_a_h*V_a_x/Q一次，绝不再乘D_a。每项生命周期服务包含实际完整对象制造/安装、真实维护/更换、资产运输及终端收集/处理；须有全部原组分型号/阶段、原单位/分母及签署完整包证据。排除门店电力、网络/支付/管理/采集/存储运行、地面清洁包及商品/废物载体。证据未完整时不得宣称生命周期供应商存在或把缺阶段设零：具名卡保持未验证，并按complete_method组装其互斥实际源向量。报废时f_final_a_h=e_actual_a_h/all_history_e，all_history_e为每个历史受益方实测暴露量合计。每次寿命/向量修订替换所有旧记录：delta_a_h=f_new_a_h*V_new_a-f_old_a_h*V_old_a。未解释余量保持不完整，绝不归报废期。 每种资产分别固定exposure_area_basis_ID：building_support采用内墙面内实际服务的室内水平地板，扣结构柱/孔洞/楼梯井多边形，但包含货架/柜台下地板；shelf_support采用逐一识别实际物理层的可用水平搁板表面积之和，扣立柱/孔洞部分，绝不用地板占地或垂直正面；counter_support采用实际水平服务工作面，扣垂直前饰面、地板及孔洞，每个符合条件的独立工作面单独识别。使用经校准测距仪以米测量每个实际表面多边形，记录surface_ID/level_ID、顶点、排除孔洞、日期及不确定性；surface_area_m2为外多边形面积减实测排除多边形面积。逐实际表面求和，不乘未经核实的名义层数。实测e_a_h=sum(reserved_area_m2_h*reserved_interval_h)，来自有证据带时间戳的表面单元预留台账，覆盖每个原受益方，包括未用/闲置预留；单元/时间分区不得重叠，未解释共享/未分配覆盖保持不完整，不能任意选正面/地板/层数分配。预期L_a以同一资产专属几何基准对有证据完整预期寿命全部受益方预留历史积分；最终all_history_e以同一基准对每个实际历史受益方/区间积分。保留几何修订并按capital_method替换全部受影响寿命记录。暴露面积与供应商参考D_a不同，不能再乘一次D_a。 四个具名本地收集/测量资产用e_a_h=reserved_instrument_h，为完整互斥器具预留历史中的实际设备小时，包含闲置/存放；L_a及最终all_history_e使用同一设备小时基准。完整生命周期源承担实际校准、容器清洗/水/污水、维护及终端材料去向，按原源阶段与cleaning_in及qa_support去重。已在本资产生命周期内的清洗不另加清洁源。天平/探头运行电力在实测电源，其制造/更换在此。 对兼任环境观测的物理对象，ambient_logger_method先控制唯一物理设备时间/通道/服务并集暴露，再执行本f及向量展开；cp_capital与cp_ambient_asset读取同asset_ID/源记录，不形成独立整对象向量或再加泛设备小时。已证集成环境/液温对象仅归ambient_logger_support，temperature_probe_support不再对该对象产生第二个D_a活动。 | ghg-product |
| support_method | all inventory rows | 实际共享支付/管理事件按实测各行处理秒/全部行处理秒分配，失败保留在源内。网络唯一连接区间按全部受益方预留端点连接秒分配实际源小时。独立安防采集使用实际供应商单位活动n及每原始向量B/D，并冻结包含空预留区的互斥视场m2×时间图。后续存储按全部保留数据包实测字节×时间分配并保留原采集图，绝不因后续存储重新分配采集制造。使用字节和秒，明确十进制GB=10^9字节或GiB=2^30字节。日常质检资源按实测直接源量或同事件实测处理时间分配；科学方法开发研究须预先独立。供应商阶段不兼容或缺少实际n/D/图时为不完整，不由建模者另选驱动量。 | ghg-product |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_bottle; service_out | 实测源台账 | original_ID; event_ID; SKU; region; lot; formula; net_fill; container_BOM; original_count; responsibility; final_valid; W_F; W_i; I_i; supplier_source_ID; bundle_ID; bundle_original_IDs; n_bundle; V_bundle_x; W_i_x; original_source_mode; N_F; I_F; Q; opening; receipts; customer_returns; internal_in; gross_customer_handovers; supplier_returns; internal_out; condemned; confirmed_missing; observed_close; recipient; state; pool_ID; version; N_F_status; zero_failure_evidence_ID | 在收货/柜台/供应商/内部交接门追踪每个原件及每个真实移动；核对标签、批次、密封、日期及实际接收方，分别保留实物总次数和验收状态。校准的原始净灌装/整载体测量及供应商物料清单/向量证据独立；标称容量不是实测内容物或载体质量。隔离仍为库存；日常破坏性质检原件仅一次转F并实测样品去向。 在同一池/截止时间/版本，以完整原件ID/当前责任台账记录正值、已证零或未知的N_F_status；用zero_failure_evidence_ID链接实际完整零失败证明。记录缺失或责任未解决绝不能证明为零。 | 件; kg; 比例 | 逐事件/清洁次数/区间及截止修订 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原始ID；签署阶段/缺席证据；完整性核对 |
| cp_bottle_state | retail | failed_bottle; service_out | 独立内容物及包装测量 | original_ID; sample_ID; SKU; region; lot; state; label_volume_mL; gross_original_kg; complete_empty_package_kg; m0_i; V_L; density_gross_kg; density_tare_kg; calibrated_volume_L; temperature_C; rho_T; liquid_kg; contents_mode; package_BOM; uncertainty; receiver_ID; pool_ID; version; sampling_frame_ID; sampled_original_IDs; replicate_sample_IDs; sample_spread; sample_coverage; supplier_net_fill_record_ID; sampling_uncertainty; component_ID; component_material; component_net_kg; supplier_batch_material_declaration_ID; resin_grade; actual_recycled_fraction; recycled_fraction_basis; supplier_chain_receipt_ID; component_sum_kg; independently_weighed_empty_package_kg | 独立称量同批代表性牺牲原瓶，先毛重再完整排空包装（含盖/环/标签）；使用实际独立样品及其质检去向。仅实际体积模式下校准定容容器及天平、平衡实测温度、称同基质等分样毛重/皮重，保留重复、清洁/污染空白及溯源；rho_T=(density_gross_kg-density_tare_kg)/calibrated_volume_L。不得从标称灌装推密度或复用已消耗样品。 取得实际供应商批次/组件声明、树脂牌号、再生比例基准和链记录；按有记录材料回收方法独立分离并称量同批完整瓶身、封盖、防拆环、标签及胶粘剂，不删除无法回收残余。component_sum_kg与independently_weighed_empty_package_kg核对；回收/材料证据未解决阻止完整物料清单。 | 数量; kg; L; mL; kg/L; 摄氏度; 无量纲比例 | 每批次/状态及测量事件 | 原始收货样品及全部修订 | 同实际SKU/批次/状态 | 每参考流 | 校准；独立原端点；同基质密度及不确定性；原样品去向 |
| cp_ambient | retail | service_out; failed_bottle | 全期环境观测 | logger_ID; ambient_asset_ID; model; serial_ID; channel_ID; zone_ID; monitored_source_portion_IDs; interval_ID; timestamp_UTC; raw_clock_timestamp; clock_offset_s; clock_calibration_ID; temperature_C; sensor_calibration_ID; calibration_uncertainty_C; placement_validation_ID; configured_interval_s; observed_interval_s; cadence_qualification_ID; expected_timestamp; actual_timestamp; gap_start; gap_end; missing_record_ID; coverage_start; coverage_end; actual_label_condition_source_ID; actual_label_condition_text; lot; condition_assessment; excursion_ID; affected_original_IDs; pool_ID; version | 通过cp_ambient落实已有的全期环境温度要求，覆盖实际收货/储存/柜台/待运载体区域及全部营业/闭店/闲置/维护区间。记录原UTC/原时钟时间戳、实测温度、实际传感器/记录仪/通道/区域和原商品位置，保留时钟偏差及校准不确定性。服务池开始前依据实际标签/批次条件及场址热响应/布点验证，通过cadence_qualification_ID固定实际原生记录间隔，记录configured_interval_s，不虚构数值默认，也不把家庭保养措辞当安全阈值。覆盖整个coverage_start/coverage_end，将每个预期时间戳与实际时间戳对照，记录缺口、超条件事件及受影响original_ID；缺失区间或采样频度/布点资格不足为不完整，不以标称温度、插值或零补齐。实测值及不确定性与准确actual_label_condition_source_ID/text比较，保留未解决适用性。cp_bottle_state的密度液温为独立液体测量，不是环境观察。实际观测器具关联ambient_logger_method及instrument_purpose；未明确探头物料清单或功率记录仪记录不证明环境覆盖。 | 摄氏度; 时间戳; s; 无量纲条件状态 | 每个已配置原生观测及每次缺口/超条件/时钟修正 | 整个服务池、全部营业/闭店/闲置/维护区间及原位置 | 每个实际收货/储存/柜台/待运载体服务区域 | 每参考流 | 原记录仪文件；区域/批次溯源；实际条件来源；校准时钟/传感器；频度/布点/缺口核对 |
| cp_power | retail | electricity_in | 实测源台账 | source_ID; meter_ID; parent_ID; mode; opening_kWh; closing_kWh; reset_offset_kWh; replacement_meter_ID; interval_start; interval_end; mean_W; delta_seconds; q_direct_h; q_shared; a_h; d_h; E_h; served_m2_h; served_h_h; reserved_device_seconds_h; all_driver; Q; pool_ID; version | 在实际边界读取校准电表期初/期末及每次复位/换表；q=closing_kWh-opening_kWh+reset_offset_kWh仅用有证据的实际复位/回绕修正，各换表区间独立。记录仪模式记录实际mean_W、interval_start/interval_end及delta_seconds且仅积分一次。覆盖全部营业/闭店/闲置区间并校准时钟/电表；按shared_method映射不重叠运行/闲置/固定源及全部受益方。保留签署电路及全期路线缺席证据。 | kWh; W; s; m2; h; ratio; MJ | 逐事件/清洁次数/区间及截止修订 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原始ID；签署阶段/缺席证据；完整性核对 |
| cp_clean | cleaning | cleaning_in | 原合同及实际阶段资源台账 | source_ID; pass_ID; clean_job_ID; original_contract_ID; reservation_freeze_ID; reserved_surface_map_ID; reserved_polygon_vertices_m; R_clean_job_m2; R_clean_direct_h_m2; R_clean_shared_m2; R_clean_target_m2; R_clean_all_m2; R_clean_h_m2; D_clean_job_m2; B_clean_job_x; clean_stage_raw_x; clean_unassigned_job_x; clean_exact_h_raw_x; B_clean_h_x; q_clean_job_h; provider_ID; scope; overlap_stage; Q; owner_ID; pool_ID; version; worked_surface_m2; completed_surface_m2; cleaning_attempt_ID; executed_stage; job_status; assigned_scope; assigned_quantity; assigned_unit; assigned_layer_proof_ID; clean_mode; clean_vector_exchange_units; liquid_to_cleaning_kg; carrier_ID; capture_ID; original_ID; source_portion_ID | 实际预约时用校准几何测量以米测绘原地面表面多边形，冻结实测正预留m2、clean_job_ID/pass_ID、original_contract_ID、reservation_freeze_ID及经独立签署的全部受益方完整互斥reserved_surface_map_ID。全部直接/共享预留与R_clean_job_m2核对，包含失败/取消/未用预留。逐cleaning_attempt_ID/executed_stage记录实际资源/源ID、原单位实测活动、向量交换单位、原B/D、job_status及范围，再归一化一次；配方/水/工具/洗涤须实际表读数/称重/源供应商记录，运输/处理/资本须按其固定方法实际路线/阶段/寿命证据。即使无作业/完成面积也保留预约/运输/准备/中止/取消资源。作业worked_surface_m2及完成completed_surface_m2独立测绘作结果核对，绝非原单位分母。跳已应用层前核实实际已分数量/单位/层/责任方/池/版本证明；按clean_method区分已分最终h原始源与未分原任务源，并核对合计B_clean_job_x。检查实际完整签署包，按精确源阶段与门店电力、四个具名本地器具、独立实验室源及单独发运废物载体去重。把原liquid_to_cleaning_kg、carrier_ID/capture_ID/original_ID/source_portion_ID关联cp_carrier_state，不重测或重复液体发运。仅发票或完工证不能证明原资源向量覆盖。 | 预留/作业/完成面积m2（独立量）; 几何m; 液体kg; 时长h/s; 无量纲份额; 实际源活动/参考单位及每个向量交换流属性/单位 | 每次原预约、预留、实际尝试/阶段、失败/中止/取消及修订 | 完整原任务及全部受益方预留/资源历史和迟到更正 | 实际门店地面及完整原合同清洁供应商边界 | 每参考流 | 校准几何/源测量；原签署任务/预留图；全部阶段B/D及已分范围证明；向量守恒及精确重叠ID |
| cp_waste | waste | intact_bottle_waste; carton_waste; opened_bottle_waste; liquid_waste; film_waste | 实测源台账 | intake_carrier_kg; actual_stage_residence_s; treatment_source_mode; n_j; B_j; D_j; measured_consignment_activity; all_source_consignment_activity; independent_same_state_receiver_intake_g; all_consignment_same_state_receiver_intake; original_owner_carrier_reference_kg; all_original_carrier_reference_kg; alpha_j_c; beta_c_g; gamma_g_h; q_j_c; q_j_g; q_j_h; attribution_level; assigned_activity; source_extent; carrier_ID; event_ID; owner_ID; source_ID; film_ID; film_opening; film_received; film_returned; film_internal_in; film_customer_handover; film_supplier_return; film_internal_out; film_dispatch; film_sample; film_confirmed_missing; film_state_change; film_observed_close; carton_ID; carton_opening; carton_received; carton_returned; carton_internal_in; carton_customer_handover; carton_supplier_return; carton_internal_out; carton_dispatch; carton_sample; carton_confirmed_missing; carton_state_change; carton_observed_close; consignment_ID; attempt_ID; return_ID; carrier_state; gross_kg; tare_kg; D_opened_target; D_liquid_target; D_film_target; D_bottle_target; D_carton_target; D_g_target; D_g_consignment; m_g_target; all_m_g; m_g_source; R_g; U_g; D_provider; opening_held; condemned_kg; actual_returned_kg; dispatched_kg; sampled_exit_kg; independently_measured_state_change_kg; confirmed_missing_kg; observed_close_held; recipient; acceptance; treatment_stage; Q; pool_ID; version; carrier_stage_driver; all_consignment_carrier_stage_driver; owner_stage_driver; all_carrier_owner_stage_driver; paired_portion_set_ID; retained_portion_IDs; paired_carrier_class; state_change_interval_ID; paired_start_time; paired_end_time; paired_start_gross_kg; paired_start_tare_kg; paired_start_net_kg; paired_end_gross_kg; paired_end_tare_kg; paired_end_net_kg; delta_retained_kg; event_free_evidence_ID; paired_balance_ID; paired_scale_calibration_ID; paired_clock_ID; paired_clock_calibration_ID | 逐运单校准称发运毛/皮重，独立记录处理前接收净入量及最终完整处理证据；分别保留全部真实发运/退回和同状态唯一U。独立称期初/期末、同一保留部分无事件状态变化、真实样品退出及接收方去向。不得由平衡倒推质量调整。 按retained_state_change_method采集同一具名保留部分的独立毛重/皮重/净重起止kg、时间戳、无事件证明及秤/时钟校准链接；cp_waste/cp_carrier_state为同原配对ID视图，不重复测量。 | kg; s; kg*s; 数量; 无量纲比例; n_j的供应商原始资源单位及B_j/D_j匹配交换与参考单位; 时间戳; h | 逐事件/清洁次数/区间及截止修订 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原始ID；签署阶段/缺席证据；完整性核对 |
| cp_carrier_state | waste | intact_bottle_waste; opened_bottle_waste; liquid_waste; carton_waste; film_waste | 载体状态质量台账 | carrier_ID; original_ID; event_ID; state_ID; source_portion_ID; capture_ID; liquid_opening_kg; liquid_captured_kg; liquid_returned_kg; liquid_internal_in_kg; liquid_dispatch_kg; liquid_to_cleaning_kg; liquid_internal_out_kg; liquid_sample_kg; liquid_confirmed_missing_kg; liquid_state_change_kg; liquid_observed_close_kg; bottle_liquid_retained_kg; bottle_package_kg; captured_net_kg; capture_gross_kg; capture_tare_kg; source_owner_ID; physical_custody_ID; owner_purpose; pool_ID; version; Q; paired_portion_set_ID; retained_portion_IDs; paired_carrier_class; state_change_interval_ID; paired_start_time; paired_end_time; paired_start_gross_kg; paired_start_tare_kg; paired_start_net_kg; paired_end_gross_kg; paired_end_tare_kg; paired_end_net_kg; delta_retained_kg; event_free_evidence_ID; paired_balance_ID; paired_scale_calibration_ID; paired_clock_ID; paired_clock_calibration_ID | 追踪实际独立水收集及每次同原件状态/转移；校准天平称收集毛重/皮重、独立完整包装/残水及待运液体期初/期末。liquid_to_cleaning_kg仅进入已核实完整清洁源，不作liquid_waste发运。状态变化须同一保留部分无事件配对称量，剔除实际加入/移出/取样，不得平衡倒推。原责任与保管图独立；未收集流失不能静默设零。 按retained_state_change_method采集同一具名保留部分的独立毛重/皮重/净重起止kg、时间戳、无事件证明及秤/时钟校准链接；cp_waste/cp_carrier_state为同原配对ID视图，不重复测量。 | kg; 数量; 比例; 时间戳; h; s | 每次实际移动/状态及截止修订 | 完整原件历史 | 实际保管及载体门 | 每参考流 | 原始配对端点；源图；签署接收/阶段范围 |
| cp_capital | support | building_support; shelf_support; counter_support; lighting_support; checkout_support; camera_support; admin_device_support; capture_vessel_support; balance_support; temperature_probe_support; density_vessel_support | 实测源台账 | mode; core_raw_x; z_m_x; D_m; external_raw_m_x; exchange_identity; exchange_property; exchange_unit; original_module_pool; original_module_version; overlap_stage; asset_ID; model; BOM; stage_ID; D_a; D_a_unit; B_a_x; B_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_new_a_h; f_old_a_h; V_new_a; V_old_a; reserved_m2_h; reserved_device_h; all_beneficiary_exposure; provider_ID; owner_ID; pool_ID; version; Q; D_provider_a; f_a_h; exposure_area_basis_ID; surface_ID; level_ID; surface_count; polygon_vertices_m; excluded_void_polygons_m; geometry_measurement_date; geometry_instrument_ID; surface_area_m2; beneficiary_reservation_ID; reserved_area_m2_h; reserved_interval_h; expected_lifetime_reservation_history; all_actual_lifetime_reservation_history; asset_class; reserved_instrument_h; instrument_reservation_ID; calibration_event_ID; maintenance_source_ID; prospectively_declared_purpose_ID; original_order_ID; purpose_declaration_date; routine_job_ID; study_source_ID; routine_reserved_h; study_reserved_h | 记录实际完整安装实例、原面积/数量、供应商原始参考D_provider_a及完整源向量单位；测每个受益方暴露量并保留全部历史版本。读取签署完整生命周期范围/物料清单、原维护/更换/运输/终结记录及包排除项，不用目录材料代理。 使用校准几何测量，以米测实际建筑地板、各层水平搁板及柜台工作面；保留不重叠单元/时间预留及同基准预期/实际寿命历史。 对capture_vessel_support、balance_support、temperature_probe_support及density_vessel_support，实测实际实例预留起止时钟，保留全部存放/使用/闲置设备小时；instrument_reservation_ID把全部受益方仅分一次，reserved_instrument_h=e_a_h。独立识别完整对象/型号/物料清单、维护/校准/清洗源阶段记录、原单位及供应商分母；液体皮重记录不是生命周期证明。 按instrument_purpose先核实实际日常/研究用途及有日期原订单/任务记录，再分类器具资源；routine_reserved_h和study_reserved_h为全部用途互斥实测预留。 | m2; Item(s); m2*h; 设备*h; 比例; m | 逐原事件及修订 | 全池及全部寿命历史 | 实际全部受益方源边界 | 每参考流 | 校准；原始ID；完整分母及签署阶段范围 |
| cp_ambient_asset | support | ambient_logger_support; temperature_probe_support | 物理环境器具生命周期台账 | asset_ID; ambient_asset_owning_row; model; serial_ID; BOM; D_a; D_a_unit; D_provider_a; B_a_x; B_a_unit; V_a_x; interval_ID; physical_interval_start; physical_interval_end; delta_device_h; channel_ID; purpose_ID; c_ambient_i; c_liquid_h_i; c_other_h_i; all_channel_capacity_i; channel_capacity_unit; channel_reservation_ID; channel_owner_ID; served_union_polygon_ID; beneficiary_polygon_ID; surveyed_polygon_vertices_m; union_area_h_i; all_union_area_i; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new_a_h; f_old_a_h; V_new_a; V_old_a; integrated_device_proof_ID; stage_ID; overlap_source_ID; prospectively_declared_purpose_ID; purpose_declaration_date; owner_ID; pool_ID; version; Q | 对每个实际物理记录仪，按capital_method使用一个真实完整对象/型号/物料清单/原单位数量D_a及其制造/校准/维护/更换/运输/寿命终结向量，包含实际传感器/存储器/供电组件；门店运行电力仍独立计量。独立液体密度探头仍归temperature_probe_support，不能默认环境记录仪就是该探头。仅同一物理asset_ID/型号/物料清单的实际integrated_device_proof_ID、独立通道/观测记录和完整覆盖证明才允许同一对象兼任；此时ambient_asset_owning_row=ambient_logger_support承担这唯一整对象向量，temperature_probe_support不再取得第二次整设备制造。每个唯一物理区间delta_device_h=(physical_interval_end-physical_interval_start)/3600仅计一次，含预留闲置区间。受益方归属前先按实际同单位预留物理通道容量分割：all_channel_capacity_i=c_ambient_i+sum_h(c_liquid_h_i+c_other_h_i)>0，覆盖完整实际channel_ID/预留/责任记录及未用/失败预留；不得推断容量或围绕缺失用途重归一化。环境用途内，以米测绘实际水平服务区域多边形，地理并集仅形成一次，再分成全部受益方完整互斥多边形，含空预留；all_union_area_i=sum_all_h(union_area_h_i)>0。重叠传感器/温湿度区域或重复通道不倍增该并集。e_a_h=sum_i(delta_device_h*((c_ambient_i/all_channel_capacity_i)*(union_area_h_i/all_union_area_i)+(c_liquid_h_i+c_other_h_i)/all_channel_capacity_i))，因此sum_all_h(e_interval_a_h)=delta_device_h，不是每通道各计整设备小时。有证据的唯一责任方区间直接分其实际设备区间，不计算不存在的共享面积比；无环境用途时先省略该项。共享用途/面积覆盖未知为不完整。L_a为完整全用途预期寿命的总物理设备小时，采用相同原设备时间分割；最终all_history_e=sum_all_h(e_actual_a_h)，覆盖全部实际区间和受益方。全部旧记录按capital_method执行f=e/L及最终f=e_actual/all_history_e替换，不能重启生命周期或加退休剩余量。用途执行instrument_purpose的预定日常/研究规则；日常环境设备纳入，有证明的额外仅方法研究源独立披露，不事后改标签。 | Item(s); 设备*h; h; s; m; m2; 实际预留通道容量数; 无量纲比例; 原生命周期向量交换单位 | 每个实际设备/通道/区域预留区间及生命周期修订 | 完整全部用途预期及实际设备寿命 | 实际完整物理器具及全部服务受益方 | 每参考流 | 物料清单/身份/原D；校准区间/几何/通道记录；集成对象证明；完整全历史替换及不重复源阶段 |
| cp_services | support | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | 实测源台账 | source_ID; d_h; event_ID; provider_ID; provider_stage; provider_D; provider_D_unit; provider_B_x; provider_B_unit; actual_n; source_hours; direct_n_h; shared_n; line_seconds_h; all_line_seconds; endpoint_seconds_h; all_endpoint_seconds; capture_n; FOV_m2_seconds_h; all_FOV_m2_seconds; byte_seconds_h; all_byte_seconds; direct_byte_seconds_h; shared_byte_seconds; bytes_per_GB; network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h; scope; presence; owner_ID; pool_ID; version; Q; mode; local_hardware_ID; local_hardware_model; local_hardware_BOM; hardware_stage; hardware_owning_row; hardware_contract_ID; hardware_original_denominator; hardware_source_owner; capture_n_unit; capture_provider_D; capture_provider_D_unit; frame_ID; qa_job_ID; qa_attempt_ID; qa_original_ID; qa_job_status; qa_job_owner_h; qa_job_stage; qa_stage_actual_n; qa_stage_provider_D; qa_stage_provider_B_x; qa_stage_direct_h; qa_stage_shared_n; qa_stage_reserved_seconds_h; all_qa_stage_reserved_seconds; qa_job_V_x; qa_job_D; qa_job_count_unit | 测真实唯一网络区间、购物篮/管理事件行秒、图像帧、冻结视场图、字节×时间及独立日常检验事件。保留直接/共享模式、所有受益方、原始n/B/D及源阶段排除项。统计原始整瓶提交的唯一qa_job_ID任务，不统计已完成有效结果检验数。保留qa_attempt_ID、每个实际执行阶段、取消/失败/无结果状态、原单一任务责任方、实际阶段活动/单位及完整任务参考向量。测量整瓶样品交接及实验室所有实际样品/载体去向。实际实验室资源、样品处置、实验室资本、运输及样品处理仍在实测任务向量内；牺牲原瓶W/I仍属failed_bottle及F运输，不在实验室向量重复。记录同单位实际帧数capture_n/capture_provider_D，核对独立CPE/路由器及NVR/介质合同/物料清单归属，并保留远端供应商资本/能源覆盖。不宣称现场安全或符合标准。 | h; s; Item(s); 字节; GB*h; m2*s; 比例 | 逐原事件及修订 | 全池及全部寿命历史 | 实际全部受益方源边界 | 每参考流 | 校准；原始ID；完整分母及签署阶段范围 |
| cp_transport | support | loaded_transport; empty_transport; idle_transport | 实测源台账 | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; n_s; B_s; D_s; source_mode; attribution_level; assigned_activity; assigned_unit; assigned_scope; source_total; d_s_c; all_d_s; payload_kg; payload_m3; loaded_km; reserved_capacity; empty_km; idle_h; all_alpha_s_c; beta_c_e; gamma_e_h; o_c_h; event_mode_driver; all_consignment_event_mode_driver; owner_mode_driver; all_event_owner_mode_driver; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; owner_ID; pool_ID; version; Q | 按原始单位测实际完整载货/空驶/有动力闲置阶段及供应商活动；事件服务前冻结运单/事件/责任方图。在SOURCE、CONSIGNMENT及FINAL_OWNER模式保留实际已分配量、精确池/版本及跳层证据；原件ID及全部分母历史均可审计。 用区间日志/定位记录采实际路程，独立载荷净质量或核实体积测量、冻结发运预留记录及发动机启动静止起止时钟；建立transport_activity同模式源/运单/事件/责任方分区，保留全部失败/未用预留。 | kg; m3; km; h; s; kg*km; m3*km; kg*h; m3*h; t*km; vehicle*km; vehicle*h; 无量纲比例; n_s的供应商原始活动单位及B_s/D_s匹配交换与参考单位 | 逐原事件及修订 | 全池及全部寿命历史 | 实际全部受益方源边界 | 每参考流 | 校准；原始ID；完整分母及签署阶段范围 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_method | service_out | Q=count(distinct final_valid original_ID)；满足SKU/质量门禁后，output=Q/Q=1 Item(s)。不得再次减去已撤销验收。 | original_ID; final_valid; pool_ID; version; Q | 1 Item(s)；service_out |  |
| goods_method | failed_bottle | N_F=count(distinct original_ID whose current responsibility is F)；failed_bottle=N_F/Q。仅N_F>0时，才以供应商实际原件数/物料清单/参考向量构造均质每原件制造背景W_F/N_F并仅展开一次。若完整original-ID及当前责任证据证明N_F=0，则failed_bottle输入不发生，且不计算W_F/N_F；保留该池/截止时间/版本的N_F_status、zero_failure_evidence_ID及完整原件ID/责任台账。失败状态未知或不完整不能当作零，并阻止采用该缺席分支。F入场I_F独立按transport_method恢复。保留仅商品数量平衡predicted_close=opening+receipts+customer_returns+internal_in-gross_customer_handovers-supplier_returns-internal_out-condemned-confirmed_missing。gross_customer_handovers按unique(original_ID,event_ID)统计已验收或从未验收的实物交付。residual=observed_close-predicted_close：正为未解释超额，负为未解释短缺；不得把residual加回实测期末数。隔离仍属商品。报废仅一次把商品转到待运废物，后续发运不能再扣商品。 | original_ID; event_ID; responsibility; W_F; supplier_source_ID; bundle_ID; bundle_original_IDs; n_bundle; V_bundle_x; W_i_x; original_source_mode; N_F; I_F; Q; opening; receipts; customer_returns; internal_in; gross_customer_handovers; supplier_returns; internal_out; condemned; confirmed_missing; observed_close; pool_ID; version; N_F_status; zero_failure_evidence_ID | N_F/Q；独立商品数量余差 | ghg-product |
| bottle_state_method | failed_bottle; service_out | 直接内容物模式在独立牺牲同批代表性原瓶上测m0_i=gross_original_kg-complete_empty_package_kg；保留独立original_ID/sample_ID及实际质检去向。替代的实际体积模式为liquid_kg=V_L*rho_T；rho_T=(density_gross_kg-density_tare_kg)/calibrated_volume_L，采用实测temperature_C及匹配的溶解矿物基质；同一量两模式互斥。label_volume_mL仅描述标称标签，不是实测V_L或m0_i。完整原件供应商制造向量跟随唯一原件数及实际完整物料清单，不能以净水kg代表整包装制造。当前液体/整载体状态独立称重作核查，不改原W_i。 | original_ID; sample_ID; gross_original_kg; complete_empty_package_kg; m0_i; V_L; density_gross_kg; density_tare_kg; calibrated_volume_L; temperature_C; rho_T; liquid_kg; contents_mode; package_BOM; label_volume_mL; sampling_frame_ID; sampled_original_IDs; replicate_sample_IDs; sample_spread; sample_coverage; supplier_net_fill_record_ID; sampling_uncertainty | 独立原内容物kg及实际同状态液体kg；不换算服务数 | evian-500; evian-faq |
| power_method | electricity_in | E_h=sum_source(q_direct_h+q_shared*a_h)；原始q以kWh计，electricity_in=3.6*E_h/Q MJ。功率记录模式q=sum(mean_W*delta_seconds)/3600000 kWh；区间kWh电表模式使用校准的closing_kWh-opening_kWh+reset_offset_kWh及有证据的实际复位/换表区间，二者互斥。不得对已积分区间再次积分。 | q_direct_h; q_shared; a_h; served_m2_h; served_h_h; reserved_device_seconds_h; all_driver; mean_W; delta_seconds; opening_kWh; closing_kWh; reset_offset_kWh; replacement_meter_ID; interval_start; interval_end; mode; E_h; Q | 3.6*E_h/Q MJ |  |
| clean_method | cleaning_in | 每个实际原合同clean_job_ID/pass_ID固定D_clean_job_m2=R_clean_job_m2>0，即预约时冻结的实际实测原地面面积，保留原合同、测绘表面多边形及全部受益方完整互斥图；它不是成功作业/完成面积。B_clean_job_x=sum(clean_stage_raw_x)保留每个实际原任务阶段，包括预留/预约/运输/准备、作业、重复/失败尝试、取消及未用预留资源；worked_surface_m2=completed_surface_m2=0的中止不能删除实际阶段或套成功任务系数。相容原始量汇总前保留各原源活动、向量交换单位和供应商原单位分母独立。完整原任务图满足R_clean_job_m2=sum_all_h(R_clean_direct_h_m2)+R_clean_shared_m2，直接/共享预留集合互斥。实际精确分至h的预留面积优先；无共享面积时q_clean_job_h=R_clean_direct_h_m2，不计算不存在的共享比值。仅R_clean_shared_m2>0时，要求同原任务R_clean_all_m2=sum_all_h(R_clean_target_m2)=R_clean_shared_m2，为完整已知有限正值，包含全部失败/取消/未用预留；此时q_clean_job_h=R_clean_direct_h_m2+R_clean_shared_m2*R_clean_target_m2/R_clean_all_m2。精确已分记录从匹配assigned_unit/源范围/原责任方/池/版本的实际assigned_quantity开始，不能仅省比例就用全源；保留assigned_layer_proof_ID，覆盖未知为不完整。尚未分至最终h的源阶段，其相容实际原任务原始合计为clean_unassigned_job_x。clean_exact_h_raw_x为互斥的已精确分至h/原池/版本的实际原始量，保留且不再乘预留面积份额。B_clean_job_x=clean_unassigned_job_x+sum_all_h(clean_exact_h_raw_x)，B_clean_h_x=(q_clean_job_h/D_clean_job_m2)*clean_unassigned_job_x+clean_exact_h_raw_x，守恒sum_all_h(B_clean_h_x)=B_clean_job_x。无阶段已分至最终责任方时，简化为q_clean_job_h*B_clean_job_x/D_clean_job_m2。R_clean_h_m2=sum_job(q_clean_job_h)，cleaning_in=R_clean_h_m2/Q m2。保留原任务/目标供应商记录：q_clean_job_h>0时，实际组装的每预留m2向量为B_clean_h_x/q_clean_job_h，因此仅展开B_clean_h_x/Q一次。已证q为零且归属资源为零时省略该记录、不算0/0；q为零却有实际归属资源时为须修复的矛盾图，不能删除资源或虚构面积。作业/完成面积仅为独立结果核对。已证实际完整清洁包包含真实配方、水、工具、洗涤、清洁载体废物/污水、人员/设备运输、资本及终端阶段；合同金额不是生命周期清单。实际运输/处理/资本先按transport_activity/treatment_activity/capital_method形成各原任务源，在原任务处停止后才按清洁受益方图分配；已有精确最终h归属仅保留在clean_exact_h_raw_x，绝不再乘一次目标份额。按精确源/事件/资产/阶段排除相同门店电力、收集容器/天平/液温探头/定容器生命周期及其中已含维护/清洗、独立实验室源及单独记录的cp_waste载体处理。明确通过liquid_to_cleaning_kg转移的原水仍在已核实实际完整清洁载体及处理中，不再作liquid_waste发运；所含配方/水/污水及全部重叠仅计一次。包覆盖未知或原单位B/D缺失保持未验证，不能虚构供应商或设零。 | source_ID; pass_ID; clean_job_ID; original_contract_ID; reservation_freeze_ID; reserved_surface_map_ID; reserved_polygon_vertices_m; R_clean_job_m2; R_clean_direct_h_m2; R_clean_shared_m2; R_clean_target_m2; R_clean_all_m2; R_clean_h_m2; D_clean_job_m2; B_clean_job_x; clean_stage_raw_x; clean_unassigned_job_x; clean_exact_h_raw_x; B_clean_h_x; q_clean_job_h; provider_ID; scope; overlap_stage; Q; owner_ID; pool_ID; version; worked_surface_m2; completed_surface_m2; cleaning_attempt_ID; executed_stage; job_status; assigned_scope; assigned_quantity; assigned_unit; assigned_layer_proof_ID; clean_mode; clean_vector_exchange_units; liquid_to_cleaning_kg; carrier_ID; capture_ID; original_ID; source_portion_ID | R_clean_h_m2/Q m2; B_clean_h_x/Q | ghg-product |
| waste_method | intact_bottle_waste; carton_waste; opened_bottle_waste; liquid_waste; film_waste | 每个互斥载体状态g，D_g_target为实际实测目标独占发运净kg，或D_g_consignment*m_g_target/all_m_g，其中all_m_g=sum_all(m_g_source)>0来自独立测得完整同状态源质量；若供应商已分至目标/池/版本则保留实际已分配D_g_target，不能用整运单量。不得重复乘源比例。g=bottle、carton、opened、liquid、film分别对应D_bottle_target、D_carton_target、D_opened_target、D_liquid_target、D_film_target。output=sum(D_g_target)/Q kg；独立保留实测接收门R_g及其当前同状态源图，绝不由D推断R。待运废物predicted_close=opening_held+condemned_kg+actual_returned_kg-dispatched_kg-sampled_exit_kg+independently_measured_state_change_kg-confirmed_missing_kg；residual=observed_close_held-predicted_close，正为超额/负为短缺。不得由余差倒推状态变化或由湿重减少推断排放。U_g为按运单/尝试/退回/源追踪、最终完全处理的唯一同状态接收净kg，不能假定等于D。完整处理一次使用供应商U_g/D_provider向量；实际拒收/部分处理使用其实际活动/向量，不宣称完整处理。无移动状态修改替换原记录。 仅通过retained_state_change_method得出匹配实测状态变化字段，不用余差闭合。 | D_g_target; D_opened_target; D_liquid_target; D_film_target; D_bottle_target; D_carton_target; D_g_consignment; m_g_target; all_m_g; m_g_source; gross_kg; tare_kg; R_g; U_g; D_provider; consignment_ID; attempt_ID; return_ID; source_ID; opening_held; condemned_kg; actual_returned_kg; dispatched_kg; sampled_exit_kg; independently_measured_state_change_kg; confirmed_missing_kg; observed_close_held; Q; paired_portion_set_ID; retained_portion_IDs; paired_carrier_class; state_change_interval_ID; paired_start_time; paired_end_time; paired_start_gross_kg; paired_start_tare_kg; paired_start_net_kg; paired_end_gross_kg; paired_end_tare_kg; paired_end_net_kg; delta_retained_kg; event_free_evidence_ID; paired_balance_ID; paired_scale_calibration_ID; paired_clock_ID; paired_clock_calibration_ID | 发运kg/Q；独立接收门及待运库存核对 |  |
| carrier_state_method | intact_bottle_waste; opened_bottle_waste; liquid_waste; carton_waste; film_waste | captured_net_kg=capture_gross_kg-capture_tare_kg。对独立计量的待运分离水，liquid_predicted_close=liquid_opening_kg+liquid_captured_kg+liquid_returned_kg+liquid_internal_in_kg-liquid_dispatch_kg-liquid_to_cleaning_kg-liquid_internal_out_kg-liquid_sample_kg-liquid_confirmed_missing_kg+liquid_state_change_kg。liquid_residual=liquid_observed_close_kg-liquid_predicted_close；正为超额、负为短缺，均调查。liquid_dispatch_kg为实测发运，不是预测期末或标称灌装。同一原件水仅可为bottle_liquid_retained_kg、单独收集库存/外运、实际实验室样品去向、实际外部保管/消费者去向、核实清洁包载体或独立确认缺失状态，不可同时重复。中间开瓶/倒出/收集改变状态，不改变原制造责任。每个原件及实物事件仅计一次；原W_i按整源S/F/T/O一次承担，不按后代液体/包装质量份额重复分配。每个实际原载体按独立观察端点核对，不用库存闭合创造排放或供给。缺组件、未收集液体或未解决残差阻止完整。 仅通过retained_state_change_method得出匹配实测状态变化字段，不用余差闭合。 | carrier_ID; original_ID; event_ID; state_ID; source_portion_ID; capture_ID; liquid_opening_kg; liquid_captured_kg; liquid_returned_kg; liquid_internal_in_kg; liquid_dispatch_kg; liquid_to_cleaning_kg; liquid_internal_out_kg; liquid_sample_kg; liquid_confirmed_missing_kg; liquid_state_change_kg; liquid_observed_close_kg; bottle_liquid_retained_kg; bottle_package_kg; captured_net_kg; capture_gross_kg; capture_tare_kg; source_owner_ID; physical_custody_ID; owner_purpose; pool_ID; version; Q; cp_carrier_state; paired_portion_set_ID; retained_portion_IDs; paired_carrier_class; state_change_interval_ID; paired_start_time; paired_end_time; paired_start_gross_kg; paired_start_tare_kg; paired_start_net_kg; paired_end_gross_kg; paired_end_tare_kg; paired_end_net_kg; delta_retained_kg; event_free_evidence_ID; paired_balance_ID; paired_scale_calibration_ID; paired_clock_ID; paired_clock_calibration_ID | captured_net_kg；独立载体库存及有符号残差 |  |
| retained_state_change_method | intact_bottle_waste; opened_bottle_waste; liquid_waste; carton_waste; film_waste | cp_waste及cp_carrier_state读取同一配对源记录，不再测一次或新增清单输入。每个无事件区间前冻结paired_portion_set_ID/retained_portion_IDs及paired_carrier_class，关联original_ID/source_portion_ID/carrier_ID和精确物理状态。使用具名校准天平独立称期初/期末毛重/皮重/净重，记录两端时间戳、秤和时钟校准链接，以及证明区间内无加入/移出/退回/取样/处理的event_free_evidence_ID。破坏性消耗样品不能作为自身保留终点。paired_start_net_kg=paired_start_gross_kg-paired_start_tare_kg；paired_end_net_kg=paired_end_gross_kg-paired_end_tare_kg；delta_retained_kg=paired_end_net_kg-paired_start_net_kg。互斥匹配保留部分区间仅一次合计为实际待运载体视图的independently_measured_state_change_kg、单独待运水的liquid_state_change_kg、纸箱carton_state_change或膜film_state_change；它们是同一原配对记录的具名视图，绝不能跨嵌套核对平衡再次相加。实际转移/取样在无事件配对外的事件台账记录，不再从其已测差值扣一次。端点/身份/无事件证明缺失为不完整；不得从库存残差倒推差值、由其推环境水/排放或改变冻结原制造参考量。 | paired_portion_set_ID; retained_portion_IDs; paired_carrier_class; state_change_interval_ID; paired_start_time; paired_end_time; paired_start_gross_kg; paired_start_tare_kg; paired_start_net_kg; paired_end_gross_kg; paired_end_tare_kg; paired_end_net_kg; delta_retained_kg; event_free_evidence_ID; paired_balance_ID; paired_scale_calibration_ID; paired_clock_ID; paired_clock_calibration_ID; independently_measured_state_change_kg; liquid_state_change_kg; carton_state_change; film_state_change | delta_retained_kg; independently_measured_state_change_kg; liquid_state_change_kg; carton_state_change; film_state_change |  |
| ambient_observation_method | service_out; failed_bottle | 通过cp_ambient落实已有的全期环境温度要求，覆盖实际收货/储存/柜台/待运载体区域及全部营业/闭店/闲置/维护区间。记录原UTC/原时钟时间戳、实测温度、实际传感器/记录仪/通道/区域和原商品位置，保留时钟偏差及校准不确定性。服务池开始前依据实际标签/批次条件及场址热响应/布点验证，通过cadence_qualification_ID固定实际原生记录间隔，记录configured_interval_s，不虚构数值默认，也不把家庭保养措辞当安全阈值。覆盖整个coverage_start/coverage_end，将每个预期时间戳与实际时间戳对照，记录缺口、超条件事件及受影响original_ID；缺失区间或采样频度/布点资格不足为不完整，不以标称温度、插值或零补齐。实测值及不确定性与准确actual_label_condition_source_ID/text比较，保留未解决适用性。cp_bottle_state的密度液温为独立液体测量，不是环境观察。实际观测器具关联ambient_logger_method及instrument_purpose；未明确探头物料清单或功率记录仪记录不证明环境覆盖。 | logger_ID; ambient_asset_ID; model; serial_ID; channel_ID; zone_ID; monitored_source_portion_IDs; interval_ID; timestamp_UTC; raw_clock_timestamp; clock_offset_s; clock_calibration_ID; temperature_C; sensor_calibration_ID; calibration_uncertainty_C; placement_validation_ID; configured_interval_s; observed_interval_s; cadence_qualification_ID; expected_timestamp; actual_timestamp; gap_start; gap_end; missing_record_ID; coverage_start; coverage_end; actual_label_condition_source_ID; actual_label_condition_text; lot; condition_assessment; excursion_ID; affected_original_IDs; pool_ID; version | condition_assessment; excursion_ID; missing_record_ID | evian-500; evian-faq |
| ambient_logger_method | ambient_logger_support; temperature_probe_support | 对每个实际物理记录仪，按capital_method使用一个真实完整对象/型号/物料清单/原单位数量D_a及其制造/校准/维护/更换/运输/寿命终结向量，包含实际传感器/存储器/供电组件；门店运行电力仍独立计量。独立液体密度探头仍归temperature_probe_support，不能默认环境记录仪就是该探头。仅同一物理asset_ID/型号/物料清单的实际integrated_device_proof_ID、独立通道/观测记录和完整覆盖证明才允许同一对象兼任；此时ambient_asset_owning_row=ambient_logger_support承担这唯一整对象向量，temperature_probe_support不再取得第二次整设备制造。每个唯一物理区间delta_device_h=(physical_interval_end-physical_interval_start)/3600仅计一次，含预留闲置区间。受益方归属前先按实际同单位预留物理通道容量分割：all_channel_capacity_i=c_ambient_i+sum_h(c_liquid_h_i+c_other_h_i)>0，覆盖完整实际channel_ID/预留/责任记录及未用/失败预留；不得推断容量或围绕缺失用途重归一化。环境用途内，以米测绘实际水平服务区域多边形，地理并集仅形成一次，再分成全部受益方完整互斥多边形，含空预留；all_union_area_i=sum_all_h(union_area_h_i)>0。重叠传感器/温湿度区域或重复通道不倍增该并集。e_a_h=sum_i(delta_device_h*((c_ambient_i/all_channel_capacity_i)*(union_area_h_i/all_union_area_i)+(c_liquid_h_i+c_other_h_i)/all_channel_capacity_i))，因此sum_all_h(e_interval_a_h)=delta_device_h，不是每通道各计整设备小时。有证据的唯一责任方区间直接分其实际设备区间，不计算不存在的共享面积比；无环境用途时先省略该项。共享用途/面积覆盖未知为不完整。L_a为完整全用途预期寿命的总物理设备小时，采用相同原设备时间分割；最终all_history_e=sum_all_h(e_actual_a_h)，覆盖全部实际区间和受益方。全部旧记录按capital_method执行f=e/L及最终f=e_actual/all_history_e替换，不能重启生命周期或加退休剩余量。用途执行instrument_purpose的预定日常/研究规则；日常环境设备纳入，有证明的额外仅方法研究源独立披露，不事后改标签。 | asset_ID; ambient_asset_owning_row; model; serial_ID; BOM; D_a; D_a_unit; D_provider_a; B_a_x; B_a_unit; V_a_x; interval_ID; physical_interval_start; physical_interval_end; delta_device_h; channel_ID; purpose_ID; c_ambient_i; c_liquid_h_i; c_other_h_i; all_channel_capacity_i; channel_capacity_unit; channel_reservation_ID; channel_owner_ID; served_union_polygon_ID; beneficiary_polygon_ID; surveyed_polygon_vertices_m; union_area_h_i; all_union_area_i; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new_a_h; f_old_a_h; V_new_a; V_old_a; integrated_device_proof_ID; stage_ID; overlap_source_ID; prospectively_declared_purpose_ID; purpose_declaration_date; owner_ID; pool_ID; version; Q | e_a_h; f_a_h; D_a*f_a_h/Q | ghg-product |
| transport_method | all inventory rows | 逐段/趟保留实际供应商活动n_s和同单位参考向量B_s/D_s。载货源按实际限制容量的载荷kg*km分配（仅有体积约束证据时用m3*km）；空驶源按发车前冻结的预留限制容量×空驶km在全部因果受益方间分配，包括未用预留；有动力静止闲置按预留容量×idle_h，不能用距离0。source_mode a_s_c=d_s_c/sum_all(d_s)。q_s_c=n_s*a_s_c；若供应商已给实际运单活动q_s_c，则保留该实际量。q_s_h=sum_c(q_s_c*o_c_h)，o_c_h为实际原件责任比例；仅精确分配到最终责任方/池/版本才跳过责任层并保留实际已分配q_s_h。n、D、B独立。F入场仅合计原F部分；供应商/顾客/废物退回纳入所有真实尝试。核实供应商精确载货/空驶/闲置覆盖；未覆盖阶段增加互斥vehiclekm/vehicleh模块。资产运输先入V_a，再乘一次寿命比例。 o_c_h仅按transport_activity的模式匹配原事件图定义为sum_e(beta_c_e*gamma_e_h)；对历史逆向/支持事件，它不是后来的S/F/T/O份额。 | n_s; B_s; D_s; source_mode; attribution_level; d_s_c; all_d_s; payload_kg; payload_m3; loaded_km; reserved_capacity; empty_km; idle_h; q_s_c; o_c_h; q_s_h; owner_ID; pool_ID; version | 分单位原始运输分子 | ghg-product |
| complete_method | all inventory rows | 对每个相同交换身份/属性/单位x，把外部归一化z_m_x恢复为原始分子z_m_x*D_m；实际原始分子保持原始量。每个实际源按shared_method/capital_method/support_method/transport_method仅分配一次。RETAIL_x=(core_raw_x+sum(disjoint attributed external_raw_m_x))/Q。core_raw含已展开F制造及已在核心的电力，不能遗漏或再加一次。按原始源/事件/资产/时间/生命周期阶段去重，不能仅比较供应商ID。不得把kg与MJ相加或把归一化量加至原始量。每张具名支持卡须配实际身份及原始分母；所有存在的型号/供应商记录必须完整。GOODS_x=RETAIL_x+sum(S original W_i+I_i for matching x)/Q仅为可选另名系统；完整RETAIL不要求加入S。 | core_raw_x; z_m_x; D_m; external_raw_m_x; source_ID; stage_ID; owner_ID; pool_ID; version; Q; W_i; I_i | RETAIL_x；可选GOODS_x | ghg-product |
| capital_activity | building_support; shelf_support; counter_support; lighting_support; checkout_support; camera_support; admin_device_support; capture_vessel_support; balance_support; temperature_probe_support; density_vessel_support | D_a为原始实际安装面积/数量；V_a_x=(D_a/D_provider_a)*B_a_x与实际已完整原始V_a_x两模式互斥。f_a_h=e_a_h/L_a；最终报废时f_a_h=e_actual_a_h/all_history_e。activity_a_h=D_a*f_a_h/Q，单位为原始D_a_unit；供应商单位向量=V_a_x/D_a；展开仅f_a_h*V_a_x/Q一次。完整阶段包及所有历史替换差量执行capital_method，不再乘D_a或走报废余量捷径。 | asset_ID; model; BOM; mode; D_a; D_a_unit; D_provider_a; B_a_x; B_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new_a_h; f_old_a_h; V_new_a; V_old_a; pool_ID; version; Q; exposure_area_basis_ID; surface_ID; level_ID; surface_count; polygon_vertices_m; excluded_void_polygons_m; geometry_measurement_date; geometry_instrument_ID; surface_area_m2; beneficiary_reservation_ID; reserved_area_m2_h; reserved_interval_h; expected_lifetime_reservation_history; all_actual_lifetime_reservation_history; asset_class; reserved_instrument_h; instrument_reservation_ID; calibration_event_ID; maintenance_source_ID | activity_a_h; f_a_h*V_a_x/Q | ghg-product |
| direct_branch | all inventory rows | 纯直接源记录用attributed_n=direct_n_h，不计算不存在的共享分母。shared_n>0时，attributed_n=direct_n_h+shared_n*d_h/all_driver；all_driver为所有实际受益方同单位d_h之和，必须完整、已知、有限、为正，含闲置/失败/未用预留。驱动量覆盖未知为不完整，不围绕已知部分重归一化。direct_n_h/shared_n是电力q_direct_h/q_shared及清洁R_clean_direct_h_m2/R_clean_shared_m2的分单位别名，不是重复测量。运输和处理各直接图保留其实际已分配量。本分支不取消capital_method中必需的正寿命L_a或all_history_e。实际共享公用工程、清洁、网络/管理/支付/安防/质检及运输图均执行本分支。 | mode; direct_n_h; shared_n; d_h; all_driver | attributed_n | ghg-product |
| support_activity | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | 逐实际源保留原单位provider_B_x/provider_D及actual_n；仅展开attributed_n/provider_D*provider_B_x一次。network_h_h=direct_n_h+shared_n*endpoint_seconds_h/all_endpoint_seconds（网络源实际小时）；payment_n_h=direct_n_h+shared_n*line_seconds_h/all_line_seconds（唯一原授权尝试）；admin_h_h对实际处理小时用相同行时间事件图。capture_n_h=direct_n_h+capture_n*FOV_m2_seconds_h/all_FOV_m2_seconds，使用包含空预留区的互斥冻结完整视场图。storage_GBh_h=(direct_byte_seconds_h+shared_byte_seconds*byte_seconds_h/all_byte_seconds)/(bytes_per_GB*3600)；GB的bytes_per_GB=10^9，不是GiB。每个存储数据包保留原采集图；存储不重分配采集。qa_n_h=sum(qa_job_owner_h over distinct submitted qa_job_ID)。一项原整瓶合同任务具有冻结且有证据的原用途单一责任方/池；qa_job_owner_h对该责任方为1，对其他已证明责任方为0，绝不由后期验收或S/F/T/O变化推断。中止/无有效结果任务仍按已提交任务统计；同一任务状态修改或重复qa_attempt_ID不增加任务数。每项任务qa_job_D=1 Item(s)，实际qa_job_V_x为所有尝试中唯一识别的已执行阶段资源向量之和，包括准备、预留/闲置、失败、取消处置、实际实验室运输及样品/载体去向。共享阶段资源用attributed_stage_n=qa_stage_direct_h+qa_stage_shared_n*qa_stage_reserved_seconds_h/all_qa_stage_reserved_seconds，执行direct_branch，使用全部任务受益方同单位实测预留处理秒完整分母，含未用/失败预留；然后仅展开attributed_stage_n/qa_stage_provider_D*qa_stage_provider_B_x一次。每个原任务绑定其自身实测阶段构成供应商向量qa_job_V_x/qa_job_D；相容原始量合计前保留独立任务/状态供应商记录。无有效结果或完成检验数为零不能删除实际阶段资源，也不得套用完整成功检验因子。独立订立的检验合同具有新qa_job_ID，但同一未开封原件实际再提交时仍保留实际qa_original_ID；仅实际新瓶使用新original_ID。所有重复尝试、真实发运/退回event_ID及样品处理保留原制造责任，不产生第二个F原件；sampled_exit_kg及actual_returned_kg对每次真实不同移动仅记录一次，状态修改不产生移动。仅共享源存在时按direct_branch计算完整正分母。网络排除另行记录的支付/管理/安防后台阶段。资本/本地电力排除仅针对已在building_support、shelf_support、counter_support、lighting_support、checkout_support、camera_support、admin_device_support或electricity_in中的精确原本店源/资产/阶段，须记录排除源ID及阶段。每个远端网络/银行/后台/采集/存储/实验室供应商自身必需的建筑、设备、能源、维护、运输及寿命终结仍由实际完整服务背景承担。不同供应商ID本身不能证明互斥。本地路由器/调制解调器/CPE生命周期仅归实际network_support端点连接合同，含真实完整对象/型号/物料清单、制造/安装、维护/更换、资产运输及终端处理；本地录像机/NVR/存储介质生命周期按相同完整对象要求仅归实际storage_support的GB*h合同。记录local_hardware_ID、hardware_owning_row、hardware_contract_ID及精确原hardware_stage；camera_support和checkout_support明确排除这些独立硬件对象，网络/存储排除已计量门店电力。完整服务向量须证明按capital_method分配硬件寿命、原始分母及全历史更正；源区间至SKU仅归属一次，已分至最终责任方的源量保留其实际已分配量。合同/物料清单/阶段覆盖缺失保持未验证，绝不设零或假定相机/收银包含它。采集单位为一帧实际已处理图像Item(s)：capture_n_unit=capture_provider_D_unit=Item(s)，capture_provider_D统计实际帧，不是任务或秒；使用实际采集provider_B_x/capture_provider_D向量，按实际不同frame_ID计数。直接frame_ID集合与原始共享源capture_n的frame_ID集合互斥，合并后与原源帧台账核对；capture_n为实测共享集合，不是直接细分后再计一次全源帧数。纯直接帧源不计算共享视场分母。qa_original_ID与cp_goods的original_ID为同一身份，不是新瓶身份。存储仍为上述十进制GB*h实际保留；不得从帧数或存储收费推断供应商向量。这些服务排除商品制造，F原件制造独立在failed_bottle中。 | source_ID; event_ID; provider_ID; provider_stage; provider_D; provider_D_unit; provider_B_x; provider_B_unit; actual_n; source_hours; direct_n_h; shared_n; line_seconds_h; all_line_seconds; endpoint_seconds_h; all_endpoint_seconds; capture_n; FOV_m2_seconds_h; all_FOV_m2_seconds; byte_seconds_h; all_byte_seconds; direct_byte_seconds_h; shared_byte_seconds; bytes_per_GB; network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h; scope; presence; owner_ID; pool_ID; version; Q; mode; local_hardware_ID; local_hardware_model; local_hardware_BOM; hardware_stage; hardware_owning_row; hardware_contract_ID; hardware_original_denominator; hardware_source_owner; capture_n_unit; capture_provider_D; capture_provider_D_unit; frame_ID; qa_job_ID; qa_attempt_ID; qa_original_ID; qa_job_status; qa_job_owner_h; qa_job_stage; qa_stage_actual_n; qa_stage_provider_D; qa_stage_provider_B_x; qa_stage_direct_h; qa_stage_shared_n; qa_stage_reserved_seconds_h; all_qa_stage_reserved_seconds; qa_job_V_x; qa_job_D; qa_job_count_unit | network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h | ghg-product |
| transport_activity | loaded_transport; empty_transport; idle_transport | 对每个观察区间及实际供应商原单位活动n_s和独立B_s/D_s，在每层使用模式匹配、完整同单位驱动量：SOURCE至运单alpha_s_c=d_s_c/all_d_s；运单至事件beta_c_e=event_mode_driver/all_consignment_event_mode_driver；事件至原用途责任方gamma_e_h=owner_mode_driver/all_event_owner_mode_driver。载货模式每个驱动量为实际限制性载荷kg*loaded_km，仅证明体积限制时用m3*loaded_km；空驶模式为实际出发前冻结的因果预留限制性容量*empty_km，包括失败/未用预留；有动力静止模式为冻结因果预留容量*idle_h，包括失败/未用预留。每个下层驱动量使用其实际互斥已分部分/区间/时间，不重复整运单质量、不用当前废物零质量，也不为载货/空驶任意用时间份额。容量kg或m3按实际限制性证据固定，分母不得混用。all_*为全部实际下层受益方同单位完整合计，共享时须有限正值；未知/零共享覆盖阻止完整，纯直接执行direct_branch而不算0/0。SOURCE从实际全n_s开始，q_s_c=n_s*alpha_s_c、q_s_e=q_s_c*beta_c_e、q_s_h=sum(q_s_e*gamma_e_h)。CONSIGNMENT从其实际已分q_s_c开始，仅跳alpha；事件已分量保留实际q_s_e，仅跳alpha/beta；FINAL_OWNER从精确源/区间/事件/责任方/池/版本实际已分q_s_h开始，仅跳已证明包含层。不能只省比例就使用全源量。历史逆向/支持责任图按实际事件用途冻结；后续S/F/T/O仅选择原商品入场I_F，不重分已执行服务。资产运输先进入原V_a再乘一次寿命份额，除非已精确分至该资产期间。t*km源loaded_tkm_h=q_s_h（实际kg*km/1000），vehicle*km源empty_vkm_h=q_s_h，vehicle*h源idle_vh_h=q_s_h。实际原活动、实际源范围和供应商参考向量分母独立。完整供应商含多个阶段仅限原阶段证据证明；排除/已含阶段不再加。 | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; n_s; B_s; D_s; source_mode; attribution_level; assigned_activity; assigned_unit; assigned_scope; source_total; d_s_c; all_d_s; payload_kg; payload_m3; loaded_km; reserved_capacity; empty_km; idle_h; all_alpha_s_c; beta_c_e; gamma_e_h; o_c_h; event_mode_driver; all_consignment_event_mode_driver; owner_mode_driver; all_event_owner_mode_driver; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; owner_ID; pool_ID; version; Q | loaded_tkm_h; empty_vkm_h; idle_vh_h | ghg-product |
| treatment_activity | intact_bottle_waste; carton_waste; opened_bottle_waste; liquid_waste; film_waste | 处理源j保留实际已完成活动n_j及其实际单位向量B_j/D_j。完整整载体处理源的measured_consignment_activity为该运单独立称量、唯一且最终完全处理的处理前入量kg，all_source_consignment_activity为全部此类运单kg。实际拒收/搬运/部分阶段资源源的measured_consignment_activity为该运单sum(intake_carrier_kg*actual_stage_residence_s)，all_source_consignment_activity为完整全部运单同阶段kg*s暴露量；实际资源n_j及其原始B_j/D_j独立保留。SOURCE模式源至运单alpha_j_c=measured_consignment_activity/all_source_consignment_activity；每个下层用同一实际处理阶段模式：beta_c_g=carrier_stage_driver/all_consignment_carrier_stage_driver；gamma_g_h=owner_stage_driver/all_carrier_owner_stage_driver。完整处理驱动量为各实际已分载体/原责任份额独立计量、最终完全处理的唯一处理前接收kg。拒收/搬运/部分资源阶段各驱动量为该实际已分接收载体kg乘实测actual_stage_residence_s，保留完整阶段/时间/源图；原责任份额不是整个载体量。实际原丢弃用途图冻结，后续S/F/T/O不重分已执行资源。全部分母覆盖完整、模式匹配，共享时须有限正值；实际已分量仅跳已证明层。 q_j_h=sum(n_j*alpha_j_c*beta_c_g*gamma_g_h)。CONSIGNMENT从实际已分配q_j_c开始仅跳alpha；CARRIER从实际已分配q_j_g开始仅跳alpha/beta；FINAL_OWNER从精确源/载体/事件/池/版本的实际已分配q_j_h开始。每个跳层须有分配记录、实际已分配量及源范围。纯直接层用direct_branch，共享分母完整有限正且同单位。U_g为随后证明完全处理的唯一原同状态载体部分在处理前独立称量的接收净kg；完成状态绑定原入量，绝非处理后灰或发运D。完整处理q_j_h取U来源份额；拒收或部分处理原入量保留实际运输/搬运/处理n_j及其阶段向量，绝不使用完整处理因子。载体及责任图仅用一次；当前变化/分离状态须实测替换图。废物输出供应商以实际D_g_target为分母，将上述分配后的完整及部分源向量恢复为原始合计，仅相同身份/属性/单位相加后除原发运D_g_target一次；输出D_g_target/Q展开后即原处理分子/Q。不得对全部D用统一处理因子，或在本废物输出旁再加产品处理输入。 | intake_carrier_kg; actual_stage_residence_s; treatment_source_mode; n_j; B_j; D_j; measured_consignment_activity; all_source_consignment_activity; independent_same_state_receiver_intake_g; all_consignment_same_state_receiver_intake; original_owner_carrier_reference_kg; all_original_carrier_reference_kg; alpha_j_c; beta_c_g; gamma_g_h; q_j_c; q_j_g; q_j_h; attribution_level; assigned_activity; source_extent; source_ID; consignment_ID; carrier_ID; event_ID; owner_ID; pool_ID; version; D_g_target; U_g; Q; carrier_stage_driver; all_consignment_carrier_stage_driver; owner_stage_driver; all_carrier_owner_stage_driver | 实际归属处理向量 | ghg-product |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| identity_gate | all inventory rows | 绑定前每行须有精确实际身份/类型/状态/属性/单位及官方原件直读UUID证据，不推断UUID。未绑定候选行须完成相应数量及供应商边界。 | 逐行原件及回执；实际供应商向量 |
| coverage_gate | all inventory rows | 已知缺席须有全期直接/共享/房东证据；未知为不完整。实物总移动、最终有效验收及S/F/T/O责任独立。所有协议flow_role行必须属于其过程，复用台账ID且不重复归一化。 | 签署完整台账；协议审计；修订历史 |
| carton_stock | carton_waste | 追踪原始carton_ID及收货门独立原纸箱净kg，排除捆带/薄膜/瓶并保留实际含水状态；干燥仅指常温干燥储存，不作烘干校正。carton_predicted_close=carton_opening+carton_received+carton_returned+carton_internal_in-carton_customer_handover-carton_supplier_return-carton_internal_out-carton_dispatch-carton_sample-carton_confirmed_missing+carton_state_change；carton_residual=carton_observed_close-carton_predicted_close，正为超额/负为短缺。拆平纸箱或报废仅是商品至待运状态内部变化，不是另一次退出。状态变化须用同一保留具名部分无事件配对重量独立测得，不能由平衡倒推。制造保持仅在经核实原始W_i向量中一次；纸箱当前湿kg不是新制造输入。 对该载体类别使用retained_state_change_method匹配原配对端点，不跨核对视图重复合计。 | 校准源收货及全部转移路径；匹配纸箱/运单ID；独立端点重量 |
| film_stock | film_waste | 执行carton_stock相同的独立计量、有单位原源实物库存方程，把每个carton_*字段换为对应film_*字段。film_ID识别实际批次/物料清单确认的均质聚乙烯膜；未使用膜、已拆待运膜、实际顾客/供应商/内部交接、取样及发运为互斥当前库存/去向。拆瓶装多联包为内部状态变化，不是第二次退出或制造。完整原件制造已一次包含有证据的供应商二级包装；不另加膜制造输入，不用净水kg代替包装。实际其他聚合物/复合膜须准确独立卡后才完整。 对该载体类别使用retained_state_change_method匹配原配对端点，不跨核对视图重复合计。 | 实际完整源历史；校准端点；原瓶/多联包/膜源图 |
| support_gate | all inventory rows | 资本、运行、信息技术/安防/支付/管理、清洁、日常质检、运输及实际废物源行满足complete_method前不得宣称完整RETAIL；独立审核前科学审核保持待定。 | 具名原子支持记录；向量阶段去重；审核记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_identity | all inventory rows | 执行scope、route、beverage_state及return_states；244组瓶装水是CPC62226较窄部分，不构成酒精/碳酸/杯饮零售方法依据。核实实际非碳酸无酒精天然泉水原SKU及完整包装、实际渠道和独立的数量/体积/质量门。 | un-cpc-62226; evian-500; evian-faq |
| validate_beverage_carriers | intact_bottle_waste; opened_bottle_waste; liquid_waste; carton_waste; film_waste | 执行waste_gate、return_states、carrier_state_method、carton_stock、film_stock、waste_method及treatment_activity；cp_waste与cp_carrier_state读取同一实际台账，不重复计量。完整前须全部实际身份、数量及供应商阶段证据；退回不自动为F/废物，后续S/F/T/O不改变历史真实逆向事件责任方。 | evian-500; evian-faq |
| validate_ledgers | all inventory rows | 核对独立原件数量及待运废物质量，分别调查有符号余差及已确认遗失，汇总时抵销匹配内部转移ID，保留零产出池。要求接收门R及唯一已处理U，不能用发运D替代。 |  |
| validate_complete | all inventory rows | 要求精确兼容原始源合计后除Q一次；所有阶段责任、供应商分母、资产历史替换、不重复分配及双语行/规则/协议/输入一致。缺失模块/身份/未知观测均明确保持不完整，不得默认通过。 | ghg-product |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | unit_process |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 完成固定方法及身份后，仅用于匹配的较窄瓶装水柜台RETAIL；可另名建立GOODS |
| excluded_use | 整叶饮料零售；含酒精/碳酸/杯饮路线；冷链；仅水生产；含未验证记录的完整声明 |
| required_metadata | SKU/地区/批次/物料清单；门；Q/池/版本；全部源/供应商/分母；S/F/T/O；路线证据 |
| required_quality_disclosure | 未绑定身份；未验证具名支持记录；未解决观测余差；科学审核待定 |
| update_trigger | SKU/配方/瓶/供应商/边界/寿命变化；后续退回或验收；原始源更正 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62226 | official_guidance | UNSD CPC Version 3.0 62226 explanatory note, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62226; 获取2026-11-02 | 仅分类241/242/243/244组；本方法为244组瓶装水服务较窄子集，不是整叶方法 |
| evian-500 | standard | evian, evian Water 500 mL Bottle, US everyday range, https://www.evian.com/en_us/natural-spring-water/bottled-water/500ml; 原件快照2026-10-27 | 实际具名500mL瓶及美国地区规格；100%再生塑料说法排除瓶盖和标签，不采为批次/物料清单/生命周期清单系数。不证明门店库存或交易。 |
| evian-faq | standard | evian, Questions, https://www.evian.com/en_int/faq; 原件快照2026-10-27 | 一般天然矿泉水、PET瓶及清洁阴凉干燥储存说明；不同地区名称及历史再生比例须实际地区/批次核实。不证明实际货架条件、回收率或完整包装物料清单。 |
| ghg-product | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard2011, Chapter9, PDF page65 printed63, https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅一般细分/物理关系原则；本PCR通过前景协议固定实际驱动量和服务范围，不宣称符合整项标准。 |
