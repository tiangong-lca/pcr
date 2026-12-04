---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-flowers-and-plants
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 原育苗盆活体白鹤芋的辅助专门店零售

## 1. 范围与适用性

本方法适用于经证实的辅助专门店柜台路线销售的同质原盆活体栽培品种。其处理增量 RETAIL 服务、失败原件责任、真实养护及实测外界化学组分去向。其范围窄于 CPC62212，不代表全部花卉/植物零售，也不制造植物。全部现场数量、一手供应清单和科学方法资格均为数据生产要求，不能虚构默认值。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-flowers-and-plants |
| classification_refs | CPC 3.0 62212; narrower |
| covered_products | 一株带实际原基质/根团及标签的原育苗盆活体白鹤芋 |
| excluded_products | 其他植物属；切花；种子；新增装饰盆；繁殖及处理路线；远程/销售配送/批发 |
| representative_product | 零售商SPW-1示例；须有供应批植物身份及完整实际BOM |
| production_route | 原盆收货；检验；实际浇水和散射光养护；店员辅助柜台销售；原盆交付及电子小票 |
| market_state | 有根活体植物；湿基质；原盆/标签；不假定质量恒定或零呼吸 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 一株原育苗盆活体白鹤芋的辅助专门店零售服务 |
| 数量要求 | 一份最终有效验收的原盆零售服务 |
| 性能要求 | 经核实品种/配置；叶片存活及原盆/根团完整；按 b_gates 实际验收交付 |
| 使用寿命或周期 | 实际收货至最终验收交付，含原队列迟来退回修正；无固定养护时长默认值 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一株原育苗盆活体白鹤芋的辅助专门店零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际供应方品种/物种标签及SKU; 实际规格原盆完整型号/聚合物/BOM; 实际原基质/根团及标签; 供应发运 W 及独立入场运输 I; 实际门店专门品类及辅助路线; 起止验收及保管门; 池期间原件ID及最终Q; 单选S/F/T/O及迟来退回版本; 温度相对湿度光合有效辐射及实际浇水历史; 经核实的未施肥/未换盆及设备适用性门; 整盆科学及外界化学组分资格; 服务商阶段范围资产历史及不确定度; configuration_ID; 白鹤芋属内实际物种/栽培品种、育苗盆尺寸/材料、基质/根团、养护条件及标签; configuration_source_ID; configuration_BOM_revision |

每项必需限定信息须记录在数据集元数据或等效字段；未解决的限定信息阻止数据包完整。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_count | retail_service; failed_original; accepted_handover; unaccepted_external; supplier_return; internal_transfer | 物品数量 | Item(s) | 服务数量、原始门来源数量及全部实物移动数量是分开的不同类型账本；c_events/c_original。 |
| m_energy | electricity | 净热值 | MJ | 原始表计保留kWh；按 c_energy 归属后仅乘一次3.6 MJ/kWh。 |
| m_water | irrigation_water; cleaning_water; pot_drainage; cleaning_effluent | 质量 | kg | 互斥采用直接净质量或实际同载体体积密度模式；不得由湿重损失推断外界通量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 供应方已发运完整原盆于实物零售收货门 |
| starting_condition_role | 增量服务起始条件；失败原件 W 及独立 I 仍明确保留 |
| product_classification_scope | CPC3.0 62212 较窄范围；商品0196类的子集 |
| recursive_input_rule | 不递归制造同一零售服务；仅具名实物保管辅助流不表征。failed_original 为链接供应方 W 的实际须表征产品投入。 |
| upstream_dataset_requirement | c_modules 以原分母及固定责任还原实际原始供应/服务商向量；缺失来源则不完整 |
| disclosure | 分别报告 RETAIL 范围及可选 SUCCESS_GOODS_ONLY；披露每项未核实身份/来源/科学/现场缺口 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_parameters | all inventory rows | 本类别接纳分别有证据的配置：白鹤芋属内实际物种/栽培品种、育苗盆尺寸/材料、基质/根团、养护条件及标签。品牌、目录型号、品种名、具体尺寸及包装件数为溯源参数，不是排他准入门槛。保留已声明产品类别、零售渠道、养护/操作、设施及围护路线约束。采集前固定configuration_ID=g及实际完整BOM、原来源/分母与验收规格；配置变化须分别具备身份、来源和数量记录。一项参考服务仍为一个最终有效完整原件交接，内部部件、药片、纸张或枕套不增加服务Q。每个具体产品/废物流行绑定一个实际g、实物状态、流身份及属性/单位；不得把多配置混合物绑定到一个案例UUID，也不得沿用案例质量、组成、来源向量、性能或排放系数。新增实际材料、载体或资源路线须先具备自身原子行及固定方法才可完整，未知不作零。按原件及g分别核对库存、失败、退回与S/F/T/O。同质g按实际归属原始分子及独立对账Q_g计算；披露构成的同类混合汇总只在来源归属后合并相容交换身份/属性/单位的原始量，再除以全部最终有效服务数一次，保留各g及构成，不据此认定产品性能等同。Q_g=0不能生成单位结果，其实际归属失败/闲置负担须保留于原责任池及适用混合总量，不能丢弃。分类关系保持narrower；本候选范围修订不代表mapping已接受、独立科学批准或流身份已解决。 | rhs-peace-lily-class |
| b_scope | all inventory rows | 每池仅接纳一个经供应方识别的品种/SKU/配置：活体白鹤芋、原育苗盆、实际原基质/根团及原附标签。Palm Centre SPW-1 页面仅是存在与规格示例，不证明本地库存、最终分类学、BOM、数量或LCI。页面中的品种对比段落不能用于识别另一实际批次。收货时须核实批标签、实际品种/物种证据、盆体聚合物/完整BOM及基质成分；未知则不适用。不含装饰套盆、切花、种子、换盆、繁殖、修剪、药用/香料销售、网购、销售配送或批发。 | un-62212; un-622; palm-product; rhs-chico |
| b_gates | all inventory rows | 始于供应方发运后实物零售收货；含卸货、检验、光暗养护、浇水、辅助选择、收银、退回、失败及废物最终处理。终点是原盆实物交给客户，身份正确、盆/根团完整、叶片存活、有验收记录且无未解决的错SKU/损坏拒收。按 c_events 确定最终有效 Q。店员辅助和相关园艺商品窄品类是须用门店记录核实的路线事实；UN称辅助经常发生，非普遍强制。苗圃联系方式和店内大规格植物说明不证明该确切SKU通过该路线售出。 | un-622; palm-contact; palm-instore |
| b_care | holding; biology | 保留实际明亮散射光和每日基质/叶片观察，以及带时间戳的温度、相对湿度和光合有效辐射历史；采用实际实测浇水、自由排水和收集吐水。仅在养护责任人证明未发生且未需要现场施肥、农药、生长调节剂、加基质、换盆、修剪、加湿器或补光灯时接纳此零售养护路线。不得为适用范围而不做必要养护：应转入另行建模的养护路线，或在声明完整前在两语新增具体原子交换/协议。记录苗圃前次施肥及养护时长；养护历史未知则不完整。RHS施肥/养护建议是定性证据，不是零使用规则或虚构时限。 | rhs-chico; rhs-care |
| b_plant | support | 仅在完整期间设备/服务调查证明直接、房东、共用、租赁、临时及备用服务区域均无燃烧、外购/水循环供热、制冷及制冷剂，并覆盖关店、闲置、维护时段时接纳。实际电阻加热保留在 electricity 和 resistance_heater。照明、收银、安防及网络支持仍纳入。完整池须证明无纸小票及纯用水清洁；实际纸张、打印、化学品、新增包装或其他设备须在声明完整前具名原子扩展，不能默认不存在。设备覆盖未知则不完整；若发生，须在扩展前固定实际燃料/制冷剂/热流身份、计量及最终介质方法，不得声称仅用电已覆盖全部HVAC。 | jrc-retail |
| b_original | failed_original; accepted_handover; unaccepted_external; supplier_return; internal_transfer | 原件 W 为同一供应发运状态植物/盆/基质/标签的完整制造向量，排除零售、全部入场运输 I 和另行记录的运输套袋/纸箱。按 c_original，当前原件责任为 S/F/T/O 单选。成功 S 仅在另行命名的 SUCCESS_GOODS_ONLY 系统纳入，绝非完成增量 RETAIL 的前提。实物辅助流产出仅为不表征的保管量；failed_original 仍为须表征的产品投入。退回/调拨保留原始来源；生长及加水不得按当前湿重缩放 W。 | palm-product |
| b_complete | all inventory rows | RETAIL 数据集完整前，须按 c_modules 取得并展开失败原件、原件 F 入场运输、材料、完整资产生命周期、数字服务、各运输模式和完整废物处理的实际供应向量。资产卡代表完整已识别实物对象的生命周期供应服务，不是主要材料替代。服务商阶段须有签署/模型绑定；范围未知不得标记完整。质量残差、通用上游因子或同类零售递归均不能替代缺失来源。 | jrc-retail |
| b_qc | all inventory rows | 按签署的事先用途记录分类每个分析/测量作业。实际日常验收、库存及池数据质控属于RETAIL：纳入其真实运输、电力、材料/耗材、服务商服务及任何牺牲整盆原件F，保留实际残余/样品去向且不再次移出商品。声明完整前须为每个实际必需资源新增具体匹配原子卡/协议并将来源展开一次；缺少预先写好的检测材料卡不允许排除。独立方法开发/资格研究须以自身具名范围/记录披露，不得暗中归入日常服务。真正共用的日常/研究来源先直接实测分割，仅将共用剩余量按全部日常/研究/失败作业的实际处理秒数归属；保留已知正完整分母和全部原来源/事件/池/版本ID。不得在看到负荷后将日常质控改标为研究。 | jrc-retail |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| trade | 收货、辅助柜台销售及保管 | required | 接纳 b_scope/b_care/b_plant 路线；来源发生及不发生均须证据 | 前景数据生产 | 每参考流 |
| holding | 整盆养护、浇水及残余物 | required | 接纳 b_scope/b_care/b_plant 路线；来源发生及不发生均须证据 | 前景数据生产 | 每参考流 |
| biology | 整盆生理及最终外界交换 | required | 接纳 b_scope/b_care/b_plant 路线；来源发生及不发生均须证据 | 前景数据生产 | 每参考流 |
| support | 零售公用工程、实物资产及服务支持 | required | 接纳 b_scope/b_care/b_plant 路线；来源发生及不发生均须证据 | 前景数据生产 | 每参考流 |

### 过程：收货、辅助柜台销售及保管 (`trade`)

#### 输入

##### 产品流

###### 带原育苗盆和原基质的活体白鹤芋 (`failed_original`)

该原始门当量产品投入仅承载 c_original 的失败 F 完整原件制造责任，不是再次实物收货，也不是第二份废物数量。

- 选定流: 带原育苗盆和原基质的活体白鹤芋
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_F / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_trade`
- 来源: `palm-product`

#### 输出

##### 产品流

###### 一株原育苗盆活体白鹤芋的辅助专门店零售服务 (`retail_service`)

产出是最终有效服务 Q/Q=1个，不是新的植物生产事件；按 c_events 由最终有效原件ID确定 Q。

- 选定流: 一株原育苗盆活体白鹤芋的辅助专门店零售服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_trade`
- 来源: `un-62212`

###### 实物交给客户的原盆活体白鹤芋 (`accepted_handover`)

仅为实物保管辅助流量；每个实际(original_ID,event_ID)仅计一次。保留最终接收方及状态；c_events 与 c_original 将实物移动、服务及背景责任分开。

- 选定流: 实物交给客户的原盆活体白鹤芋
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: H_valid / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_trade`
- 来源: `palm-product`

###### 未获验收的实物客户交付处的原盆活体白鹤芋 (`unaccepted_external`)

仅为实物保管辅助流量；每个实际(original_ID,event_ID)仅计一次。保留最终接收方及状态；c_events 与 c_original 将实物移动、服务及背景责任分开。

- 选定流: 未获验收的实物客户交付处的原盆活体白鹤芋
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: H_unaccepted / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_trade`
- 来源: `palm-product`

###### 实际退还供应方的原盆活体白鹤芋 (`supplier_return`)

仅为实物保管辅助流量；每个实际(original_ID,event_ID)仅计一次。保留最终接收方及状态；c_events 与 c_original 将实物移动、服务及背景责任分开。

- 选定流: 实际退还供应方的原盆活体白鹤芋
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: H_supplier / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_trade`
- 来源: `palm-product`

###### 实际调拨至另一场址的原盆活体白鹤芋 (`internal_transfer`)

仅为实物保管辅助流量；每个实际(original_ID,event_ID)仅计一次。保留最终接收方及状态；c_events 与 c_original 将实物移动、服务及背景责任分开。

- 选定流: 实际调拨至另一场址的原盆活体白鹤芋
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: H_internal / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_trade`
- 来源: `palm-product`

### 过程：整盆养护、浇水及残余物 (`holding`)

#### 输入

##### 产品流

###### 植物浇水入口的市政饮用水 (`irrigation_water`)

计量该组盆栽的实际新鲜入口供水；记录水质适用性、每次浇水、洒失和留存水。根吸收和循环水是内部流，不是再次供水投入。

- 选定流：自来水 `e5fef5ef-cb14-4e50-b037-cbf93e30b87c`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: Water_h / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_water`
- 来源: `rhs-care`

#### 输出

##### 废物流

###### 白鹤芋盆栽收集的完整液态排水 (`pot_drainage`)

该实际水性载体包含溶解和悬浮的基质成分及实际收集的吐水液。以实际净交运称重作为废物量，并匹配实际接收处理；所含水和养分不得再次作为排放。

- 选定流: 白鹤芋盆栽收集的完整液态排水
- 流属性/单位: 质量 / kg
- 数量规则: Drain_U_h / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_water`
- 来源: `rhs-care`

###### 带原育苗盆和原基质的整株报废白鹤芋 (`condemned_pot`)

仅在接收方书面接受实际盆体聚合物、基质和植物状态且有完整匹配处理边界时使用此完整混合载体。判废和后续交运是不同事件。

- 选定流: 带原育苗盆和原基质的整株报废白鹤芋
- 流属性/单位: 质量 / kg
- 数量规则: Pot_U_h / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_waste`
- 来源: `rhs-chico`

###### 作为植物废物收集的 白鹤芋脱落叶片 (`fallen_leaves`)

对单独收集的脱落叶片按实际湿态称重。其保留原整株责任，不获得另一份完整原件 W。本卡不覆盖人为修剪。

- 选定流: 作为植物废物收集的 白鹤芋脱落叶片
- 流属性/单位: 质量 / kg
- 数量规则: Leaf_U_h / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_waste`
- 来源: `rhs-care`

### 过程：整盆生理及最终外界交换 (`biology`)

#### 输入

##### 基本流

###### 取自室外空气的二氧化碳 (`co2_uptake`)

仅 c_biology 和 c_exterior 所确定的源解析最终室外转移才是基本流。完整原植物、根、实际基质微生物和盆表面均保留在商品系统内；光暗条件的不同方向分别积分。 Ext_CO2_in 按 c_exterior 保留逐实际路径/时间辨向的原始kg，含有来源标记的原池记忆/拖尾；不得从跨路径或跨时间净额得到。

- 选定流: 取自室外空气的二氧化碳
- 流属性/单位: 质量 / kg
- 数量规则: Ext_CO2_in / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_biology`
- 来源: `licor-custom`

###### 取自室外空气的氧气 (`o2_uptake`)

仅 c_biology 和 c_exterior 所确定的源解析最终室外转移才是基本流。完整原植物、根、实际基质微生物和盆表面均保留在商品系统内；光暗条件的不同方向分别积分。 Ext_O2_in 按 c_exterior 保留逐实际路径/时间辨向的原始kg，含有来源标记的原池记忆/拖尾；不得从跨路径或跨时间净额得到。

- 选定流：氧气 `e2fb04b0-6555-11dd-ad8b-0800200c9a66`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: Ext_O2_in / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_biology`
- 来源: `licor-custom`

###### 取自室外空气的水蒸气 (`h2o_uptake`)

仅 c_biology 和 c_exterior 所确定的源解析最终室外转移才是基本流。完整原植物、根、实际基质微生物和盆表面均保留在商品系统内；光暗条件的不同方向分别积分。 Ext_H2O_in 按 c_exterior 保留逐实际路径/时间辨向的原始kg，含有来源标记的原池记忆/拖尾；不得从跨路径或跨时间净额得到。

- 选定流: 取自室外空气的水蒸气
- 流属性/单位: 质量 / kg
- 数量规则: Ext_H2O_in / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_biology`
- 来源: `licor-custom`

#### 输出

##### 基本流

###### 排向室外空气的二氧化碳 (`co2_release`)

仅 c_biology 和 c_exterior 所确定的源解析最终室外转移才是基本流。完整原植物、根、实际基质微生物和盆表面均保留在商品系统内；光暗条件的不同方向分别积分。 Ext_CO2_out 按 c_exterior 保留逐实际路径/时间辨向的原始kg，含有来源标记的原池记忆/拖尾；不得从跨路径或跨时间净额得到。

- 选定流: 排向室外空气的二氧化碳
- 流属性/单位: 质量 / kg
- 数量规则: Ext_CO2_out / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_biology`
- 来源: `licor-custom`

###### 排向室外空气的氧气 (`o2_release`)

仅 c_biology 和 c_exterior 所确定的源解析最终室外转移才是基本流。完整原植物、根、实际基质微生物和盆表面均保留在商品系统内；光暗条件的不同方向分别积分。 Ext_O2_out 按 c_exterior 保留逐实际路径/时间辨向的原始kg，含有来源标记的原池记忆/拖尾；不得从跨路径或跨时间净额得到。

- 选定流：氧 `08a91e70-3ddc-11dd-9745-0050c2490048`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: Ext_O2_out / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_biology`
- 来源: `licor-custom`

###### 排向室外空气的水蒸气 (`h2o_release`)

仅 c_biology 和 c_exterior 所确定的源解析最终室外转移才是基本流。完整原植物、根、实际基质微生物和盆表面均保留在商品系统内；光暗条件的不同方向分别积分。 Ext_H2O_out 按 c_exterior 保留逐实际路径/时间辨向的原始kg，含有来源标记的原池记忆/拖尾；不得从跨路径或跨时间净额得到。

- 选定流：水蒸气 `fe0acd60-3ddc-11dd-ac04-0050c2490048`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: Ext_H2O_out / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_biology`
- 来源: `licor-custom`

### 过程：零售公用工程、实物资产及服务支持 (`support`)

#### 输入

##### 产品流

###### 交流电 (`electricity`)

计量互不重叠的养护、电阻加热、照明、收银、摄像及网络电路。c_energy 分配完整实际源池；数字服务已包含的服务商侧电力不在此重复计量。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: 3.6 * E_h / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_support`
- 来源: `jrc-retail`

###### 低密度聚乙烯植物套袋 (`sleeve`)

该运输/零售包装组件独立供应且不属于原件 W。c_material 在首次使用或使用前损失时，将原制造及独立入场运输责任归属一次；仍须取得实际BOM及来源。

- 选定流: 低密度聚乙烯植物套袋
- 流属性/单位: 质量 / kg
- 数量规则: sleeve_G / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_material`
- 来源: `jrc-retail`

###### 瓦楞纸板运输箱 (`carton`)

该运输/零售包装组件独立供应且不属于原件 W。c_material 在首次使用或使用前损失时，将原制造及独立入场运输责任归属一次；仍须取得实际BOM及来源。

- 选定流: 瓦楞纸板运输箱
- 流属性/单位: 质量 / kg
- 数量规则: carton_G / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_material`
- 来源: `jrc-retail`

###### 清洁入口的市政饮用水 (`cleaning_water`)

该路线仅允许用水清洁台架、托盘及地面。每个实际清洁作业计量；与植物浇水及服务商已含用水分开。

- 选定流：自来水 `e5fef5ef-cb14-4e50-b037-cbf93e30b87c`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: CleanWater_h / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_clean`
- 来源: `jrc-retail`

###### 一件聚丙烯浇水壶的生命周期供应服务 (`watering_can`)

仅对应一个经核实的同质完整型号/对象及BOM，不是无关维修质量的拼合。其实际完整向量 V 排除运行公用工程和ICT服务；a_asset 采用浇水秒数将制造/安装、维护、运输及最终处理归属至全部历史受益方。

- 选定流: 一件聚丙烯浇水壶的生命周期供应服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: f_watering_can_h / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_assets`
- 来源: `jrc-retail`

###### 一件聚丙烯排水托盘的生命周期供应服务 (`drainage_tray`)

仅对应一个经核实的同质完整型号/对象及BOM，不是无关维修质量的拼合。其实际完整向量 V 排除运行公用工程和ICT服务；a_asset 采用预留盆位数*秒将制造/安装、维护、运输及最终处理归属至全部历史受益方。

- 选定流: 一件聚丙烯排水托盘的生命周期供应服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: f_drainage_tray_h / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_assets`
- 来源: `jrc-retail`

###### 一件完整钢制植物陈列台的生命周期供应服务 (`plant_bench`)

仅对应一个经核实的同质完整型号/对象及BOM，不是无关维修质量的拼合。其实际完整向量 V 排除运行公用工程和ICT服务；a_asset 采用预留台面平方米*小时将制造/安装、维护、运输及最终处理归属至全部历史受益方。

- 选定流: 一件完整钢制植物陈列台的生命周期供应服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: f_plant_bench_h / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_assets`
- 来源: `jrc-retail`

###### 一件完整室内电阻加热器的生命周期供应服务 (`resistance_heater`)

仅对应一个经核实的同质完整型号/对象及BOM，不是无关维修质量的拼合。其实际完整向量 V 排除运行公用工程和ICT服务；a_asset 采用预留设备秒数将制造/安装、维护、运输及最终处理归属至全部历史受益方。

- 选定流: 一件完整室内电阻加热器的生命周期供应服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: f_resistance_heater_h / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_assets`
- 来源: `jrc-retail`

###### 一件完整LED零售灯具的生命周期供应服务 (`luminaire`)

仅对应一个经核实的同质完整型号/对象及BOM，不是无关维修质量的拼合。其实际完整向量 V 排除运行公用工程和ICT服务；a_asset 采用预留设备秒数将制造/安装、维护、运输及最终处理归属至全部历史受益方。

- 选定流: 一件完整LED零售灯具的生命周期供应服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: f_luminaire_h / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_assets`
- 来源: `jrc-retail`

###### 一件完整零售收银终端的生命周期供应服务 (`pos_terminal`)

仅对应一个经核实的同质完整型号/对象及BOM，不是无关维修质量的拼合。其实际完整向量 V 排除运行公用工程和ICT服务；a_asset 采用预留设备秒数将制造/安装、维护、运输及最终处理归属至全部历史受益方。

- 选定流: 一件完整零售收银终端的生命周期供应服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: f_pos_terminal_h / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_assets`
- 来源: `jrc-retail`

###### 一件完整闭路电视摄像机的生命周期供应服务 (`camera`)

仅对应一个经核实的同质完整型号/对象及BOM，不是无关维修质量的拼合。其实际完整向量 V 排除运行公用工程和ICT服务；a_asset 采用预留设备秒数将制造/安装、维护、运输及最终处理归属至全部历史受益方。

- 选定流: 一件完整闭路电视摄像机的生命周期供应服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: f_camera_h / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_assets`
- 来源: `jrc-retail`

###### 一件完整网络路由器的生命周期供应服务 (`router`)

仅对应一个经核实的同质完整型号/对象及BOM，不是无关维修质量的拼合。其实际完整向量 V 排除运行公用工程和ICT服务；a_asset 采用预留设备秒数将制造/安装、维护、运输及最终处理归属至全部历史受益方。

- 选定流: 一件完整网络路由器的生命周期供应服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: f_router_h / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_assets`
- 来源: `jrc-retail`

###### 一件完整零售建筑固定构造及固定服务设施的生命周期供应服务 (`building_shell`)

仅对应一个经核实的同质完整型号/对象及BOM，不是无关维修质量的拼合。其实际完整向量 V 排除运行公用工程和ICT服务；a_asset 采用服务面积平方米*小时将制造/安装、维护、运输及最终处理归属至全部历史受益方。

- 选定流: 一件完整零售建筑固定构造及固定服务设施的生命周期供应服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: f_building_shell_h / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_assets`
- 来源: `jrc-retail`

###### 零售支付授权服务 (`payment`)

须核实实际单一用途服务商合同及分母。c_digital 固定唯一事件、源份额及原始摄录归属；网络接入本身不包含支付、存储或行政处理。

- 选定流: 零售支付授权服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: Pay_h / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_digital`
- 来源: `jrc-retail`

###### 网络端点接入服务 (`network`)

须核实实际单一用途服务商合同及分母。c_digital 固定唯一事件、源份额及原始摄录归属；网络接入本身不包含支付、存储或行政处理。

- 选定流: 网络端点接入服务
- 流属性/单位: 时长 / h
- 数量规则: Net_h / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_digital`
- 来源: `jrc-retail`

###### 闭路电视录像存储服务 (`video_storage`)

须核实实际单一用途服务商合同及分母。c_digital 固定唯一事件、源份额及原始摄录归属；网络接入本身不包含支付、存储或行政处理。

- 选定流: 闭路电视录像存储服务
- 流属性/单位: 字节时间 / byte*h
- 数量规则: Store_h / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_digital`
- 来源: `jrc-retail`

###### 零售交易行政处理服务 (`administration`)

须核实实际单一用途服务商合同及分母。c_digital 固定唯一事件、源份额及原始摄录归属；网络接入本身不包含支付、存储或行政处理。

- 选定流: 零售交易行政处理服务
- 流属性/单位: 时长 / s
- 数量规则: Admin_h / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_digital`
- 来源: `jrc-retail`

###### 载货货件道路运输 (`loaded_transport`)

使用匹配的实际车辆/服务商边界和 c_transport 对应模式份额。所有失败行程、供应方退货、资产、包装和废物载体均保留来源及最终责任人ID。

- 选定流: 载货货件道路运输
- 流属性/单位: 运输活动 / t*km
- 数量规则: Load_h / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_transport`
- 来源: `jrc-retail`

###### 预留空载道路车辆行驶 (`empty_transport`)

使用匹配的实际车辆/服务商边界和 c_transport 对应模式份额。所有失败行程、供应方退货、资产、包装和废物载体均保留来源及最终责任人ID。

- 选定流: 预留空载道路车辆行驶
- 流属性/单位: 运输活动 / vehicle*km
- 数量规则: Empty_h / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_transport`
- 来源: `jrc-retail`

###### 预留道路车辆有动力静止等候 (`idle_transport`)

使用匹配的实际车辆/服务商边界和 c_transport 对应模式份额。所有失败行程、供应方退货、资产、包装和废物载体均保留来源及最终责任人ID。

- 选定流: 预留道路车辆有动力静止等候
- 流属性/单位: 运输活动 / vehicle*h
- 数量规则: Idle_h / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_transport`
- 来源: `jrc-retail`

#### 输出

##### 废物流

###### 废弃低密度聚乙烯植物套袋 (`sleeve_waste`)

使用实际同态净载体交运量，匹配最终完整处理，并保留全部原始实物移动用于库存质控。复用、调拨和留存量不是交运废物。

- 选定流: 废弃低密度聚乙烯植物套袋
- 流属性/单位: 质量 / kg
- 数量规则: sleeve_U_h / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_material`
- 来源: `jrc-retail`

###### 废弃瓦楞纸板运输箱 (`carton_waste`)

使用实际同态净载体交运量，匹配最终完整处理，并保留全部原始实物移动用于库存质控。复用、调拨和留存量不是交运废物。

- 选定流: 废弃瓦楞纸板运输箱
- 流属性/单位: 质量 / kg
- 数量规则: carton_U_h / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_material`
- 来源: `jrc-retail`

###### 完整的纯用水零售清洁废液 (`cleaning_effluent`)

该实际完整湿载体包含被去除的污物和植物残留，不包含假想清洁剂。直接称量实际交运批次并匹配接收方完整处理；不得再次扣除蒸发或留存液体。

- 选定流: 完整的纯用水零售清洁废液
- 流属性/单位: 质量 / kg
- 数量规则: Clean_U_h / Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_clean`
- 来源: `jrc-retail`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_direct | all inventory rows | 保留互不重叠的源事件及不可变原始池/版本ID。直接实测分割 q_direct_h 优先：q_h=q_direct_h+q_shared*a_h；每个来源仅用一种量纲一致的分配驱动量，覆盖全部实际受益方/空置预留，包括失败及关店/闲置期；全部 q_h 之和等于实测来源量。后续方法对 q_h 求和，不再分配整个事件。总量未知或完整驱动量分母为零则不完整，不能记零负荷。前瞻保留同配置池的零销售队列；全部 Q 为零则无法归一化。 | jrc-retail |
| a_asset | watering_can; drainage_tray; plant_bench; resistance_heater; luminaire; pos_terminal; camera; router; building_shell | 每个资产向量仅限其实际已识别完整对象。building_shell 包含实际固定建筑构造/地基/地面/墙/屋顶/窗以及有证据的固定管道/布线，排除全部单列台架、可移动设备及其安装，因此须精确分开来源组件。摄像机预留设备秒按冻结的原始互斥视场受益方占地份额（含空置预留）乘实际时段秒数划分；其和等于实际预留摄像机秒数。路由器预留设备秒按实际端点预留秒_h/全部端点秒乘路由器时段秒数，不得对已归属最终责任人的数量再次乘份额。对每个实际完整对象 A/型号/BOM保留生命周期来源向量 V_A，并按该卡指定单位计量受益方暴露 e_A_h。供应份额 f_A_h=e_A_h/L_A，其中 L_A 为有证据的预期总生命周期暴露；记录全部历史受益方且份额和<=1。退役时将每个历史份额替换为实际 e_A_h/sum_all_actual_e，每次向量变化均按 delta_h=f_new_h*V_new-f_old_h*V_old 替换，并保留原始池版本。寿命变化应替换原分配，不能重新启动整份制造。V 覆盖互斥的制造/安装、实际维护、取得/维修/退役运输及完整报废处理；排除运行电力、水及数字服务。上述阶段仅按同一生命周期受益方归属一次，不能将残余全归退役期。无法解释的残差保持调查/不完整。V 已含的资产报废载体不再作为前景重复计量。确已证明的 V 之外维修件须新增具体事件扩展并沿用同一资产历史。 | jrc-retail |
| a_no_credit | all inventory rows | 折价、退款、回收盆、回用水、生物量增长或供应方回收均不采用经济分配或避免生产抵扣。保留实际实物产出及具名接收方/来源责任。改变状态且组件责任不同的情况须有经核实的来源向量分解和新增原子卡；不得按任意组分湿重拆分 W 环境向量。 | jrc-retail |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_class_configuration | trade | all inventory rows | 供应方身份、原配置及收货证据 | configuration_ID; configuration_source_ID; configuration_BOM_revision; actual_label; original_ID; configuration_parameters; actual_component_count; measured_mass_state; source_native_D; source_stage_ID; original_owner; pool_ID; Q_version | 准入前逐配置记录实际标签、完整供应方BOM及来源范围，核实原件收货、部件数量和包装状态。采集scope_parameters及参考限定信息要求的每项参数，核实而非复制目录案例。 | 实际声明尺寸/件数；适用时独立实测同状态kg；保留各来源原单位 | 每次原件收货及配置/来源/BOM修订 | 完整原批群，含失败/退回/持有原件及更正 | 实际准入专门店路线及其来源供应方 | 按configuration_ID及原来源分层，每原件只对账一次，保留失败/零产出层。不以标称替代实际质量，不跨不相容来源身份平均。 | 匹配批次/标签/BOM、独立测量、来源边界、原件ID及明确未解决缺口 |
| cp_trade | trade | failed_original; retail_service; accepted_handover; unaccepted_external; supplier_return; internal_transfer | 事件及来源账本 | original_ID; event_ID; pool_ID; version; actual_gate_BOM; W_s; I_s; S_s; F_s; T_s; O_s; final_acceptance; N_open; N_receive; N_internal_in; N_customer_return; N_all_customer_handover; N_supplier_out; N_internal_out; N_condemn; N_confirmed_missing; N_observed_close; handover_event_acceptance_status; current_external_custody; recipient_ID; date; source_ID; external_vector_ID; z_e; D_e; source_scope; stage_ID; attribution_level; QA_job_ID; QA_purpose; QA_source_ID; QA_direct_quantity; QA_shared_quantity; QA_task_seconds_h; QA_all_task_seconds; qualification_research_disclosure_ID | 每个保管/状态/验收事件核对条码/批次和状态；原供应门来源向量及独立入场运输按 c_events/c_original 匹配。实际记录保留原始事实，不预除分母。 原服务商账本视图仅保留实际 z_e/D_e/阶段/责任人标识一次，不重复测量。 | 数量；日期；实际来源向量单位；实际外部向量属性/单位 | 逐事件；每日库存结账 | 全部收货队列直至最终验收、迟来退回及持续责任 | 确切零售门店及上游原始批 | 每参考流 | 收银/保管日志、签署状态/验收、完整BOM及来源核对 |
| cp_water | holding | irrigation_water; pot_drainage | 供水及排水账本 | original_ID; event_ID; fresh_volume_m3; fresh_net_kg; rho_kg_m3; temperature_C; runoff_net_kg; spills_kg; wet_pot_kg; PAR; RH; source_ID; q_direct_h; q_shared; a_h; carrier_ID; consignment_ID; receiver_ID; treatment_complete; K_open; K_generated; K_returned; K_statechange; K_gross_dispatch; K_sample_exit; K_confirmed_missing; K_observed_close; U; external_vector_ID; z_e; D_e; source_scope; stage_ID; attribution_level; measured_delivered_kg; direct_spill_kg; dedicated_event_scope; nursery_last_feed_date; nursery_feed_formulation; nursery_feed_quantity; nursery_feed_units; holding_age_h; caretaker_daily_condition; b_care_absence_events; actual_prior_care_source; water_source_ID; water_quality_report; actual_fluoride_result; pot_surface_dry_observation; irrigation_start_stop; portion_ID; retention_segment_ID; portion_lineage_ID; endpoint_start_time; endpoint_end_time; k_start_p_v; k_end_p_v; actual_tare_kg; portion_balance_ID; custody_evidence_ID; physical_event_ID; event_add_kg; event_remove_kg; event_balance_ID; sample_ID; sample_net_kg; sample_fate; check_balance_ID; independent_close_measurement_ID; close_operator_ID; attempt_ID; return_ID; state; K_condemn; Q; QA_job_ID; QA_purpose; QA_source_ID; QA_direct_quantity; QA_shared_quantity; QA_task_seconds_h; QA_all_task_seconds; qualification_research_disclosure_ID; event_class; missing_quantity_evidence_ID; missing_state_uncertainty | 每次浇水/排水使用校准入口表/量壶及容器净称重；仅互斥体积模式在实际温度测完整载体密度。每日记录盆状态、养护人提供的未施肥/未换盆证据、苗圃前次施肥及养护时长。遵循 c_water 与 c_carriers。 原服务商账本视图仅保留实际 z_e/D_e/阶段/责任人标识一次，不重复测量。 当前湿态变化须按 c_carriers 同留持部分无事件端点称重、独立事件称量及独立总体结账实施；共用账本视图仅复用原测量ID一次。 | kg；m3；kg/m3；摄氏度；h；光合有效辐射；相对湿度；数量质控；实际外部向量属性/单位；端点当前湿kg；事件kg；时间戳；独立复核kg | 每次浇水和载体移动；每日状态；每实物事件前后及留持分段端点 | 完整开/关店养护及失败暂存期 | 实际入口、每个整盆及匹配接收方 | 每参考流 | 校准、皮重单、状态历史、密度及接收方完整处理证据 |
| cp_waste | holding | condemned_pot; fallen_leaves | 暂存废物载体账本 | carrier_ID; original_ID; consignment_ID; attempt_ID; return_ID; state; receiver_ID; treatment_complete; K_open; K_condemn; K_generated; K_returned; K_statechange; K_gross_dispatch; K_sample_exit; K_confirmed_missing; K_observed_close; U; source_ID; external_vector_ID; z_e; D_e; source_scope; stage_ID; attribution_level; portion_ID; retention_segment_ID; portion_lineage_ID; endpoint_start_time; endpoint_end_time; k_start_p_v; k_end_p_v; actual_tare_kg; portion_balance_ID; custody_evidence_ID; physical_event_ID; event_add_kg; event_remove_kg; event_balance_ID; sample_ID; sample_net_kg; sample_fate; check_balance_ID; independent_close_measurement_ID; close_operator_ID; q_direct_h; q_shared; a_h; Q; QA_job_ID; QA_purpose; QA_source_ID; QA_direct_quantity; QA_shared_quantity; QA_task_seconds_h; QA_all_task_seconds; qualification_research_disclosure_ID; event_class; missing_quantity_evidence_ID; missing_state_uncertainty | 将实际商品数量判废与校准当前湿kg分开。称量全部产生、退回、取样及交运的同态载体；独立实测湿态变化。按 c_carriers 取得签署的实际完整处理及混合盆/基质接收证据。 原服务商账本视图仅保留实际 z_e/D_e/阶段/责任人标识一次，不重复测量。 当前湿态变化须按 c_carriers 同留持部分无事件端点称重、独立事件称量及独立总体结账实施；共用账本视图仅复用原测量ID一次。 | kg；数量质控；实际外部向量属性/单位；端点当前湿kg；事件kg；时间戳；独立复核kg | 每次状态/移动；每日结账；每实物事件前后及留持分段端点 | 全部暂存期直至完整处理 | 零售暂存及实际下游接收方 | 每参考流 | 校准秤、精确状态/退回ID及接收方证据 |
| cp_biology | biology | co2_uptake; co2_release; o2_uptake; o2_release; h2o_uptake; h2o_release | 整盆及室外化学组分计量 | original_ID; stratum_k; actual_pot_hours; actual_pot_hours_s_k; sample_duration_s; g_s_j_k; G_pool_j; measurement_mode; F_in; F_out; y_in_j; y_out_j; y_H2O_wet; P; T; dt; M_j; Delta_n_air_j; Delta_capture_j; instrument_blank_j; corrected_rate_j; analyzer_original_basis; sample_leaf_area; sample_complete_mass_g; recovery; lag; PAR; RH; source_ID; G_j; H_j; matrix_version; instrument_uncertainty; non_target_sources; holdout_recovery; room_F_in; room_F_out; room_y_in_j; room_y_out_j; room_air_stocks; surface_capture_stocks; carrier_export_j; path_ID; time_bin; Q; headspace_screen_ID; paired_headspace_in_out; FTIR_raw_spectra; TD_GCMS_fullscan; compound_identity; calibration_standards; matrix_blank; method_detection_limits; screening_recovery; screen_uncertainty; g_j; n_j; source_channel_ID; source_time_order; A_j; C_j; challenge_ID; challenge_signed_dose_kg; challenge_dose_method; challenge_purity; challenge_recovery; paired_no_challenge_history; u_cal_l_n; W_cal_l; H_T_j; H_N_j; X_j; rank_A; rank_H; rank_X; frozen_qualification_intervals; Sigma_y; Sigma_inputs; Sigma_holdout; W_y; beta_hat_j; non_target_uncertainty_intervals; holdout_ID; holdout_known_dose_kg; holdout_response_kg; occupancy_ID; personnel_source_kg; cleaning_pass_source_kg; other_pot_source_kg; instrument_calibration_ID; y_j; T_j; epsilon_j; J_T; QA_job_ID; QA_purpose; QA_source_ID; QA_direct_quantity; QA_shared_quantity; QA_task_seconds_h; QA_all_task_seconds; qualification_research_disclosure_ID; C_j_l_n; A_j_k_n; replicate_variances; certificate_variances; C_holdout_b; A_holdout_b; r_b; n_holdout; actual_exposure_hours_s_k_t; g_j_s_t; source_position_ID; exposure_start_time; exposure_end_time; t0; horizon_end_time; reporting_cutoff; initial_stock_compartment_ID; initial_stock_total_j_kg; initial_stock_source_j_kg; initial_stock_reference_j_kg; source_state_reconstruction_ID; initial_stock_origin_ID; stock_source_history_ID; source_tracer_recovery; original_owner; original_pool_ID; source_version; stock_channel_type; stock_transfer_event_ID; stock_transfer_time; stock_transfer_j_kg; inlet_history_ID; k_T_j; k_N_j; H_KT_j; H_KN_j; memory_challenge_ID; memory_challenge_known_kg; memory_holdout_ID; memory_holdout_response; lag_response_horizon; post_cutoff_tail_event_ID; original_numerator_version; numerator_replacement_delta; unfinished_memory_state_ID; T_j_p_t; Sigma_T_path_time; direction_partition_ID; reversal_time; time_response_validation_ID; S_direction; Sigma_direction; Net_j_QA | 按固定科学方法实施 c_biology/c_exterior：匹配条件层的完整盆栽及房间路径/来源模型；使用双CO2/H2O红外和O2顺磁检测、实际进出流量校准、仅仪器空白、回收、时延及独立留出验证。保留原始绝对/已校正模式标志和连续全状态覆盖。 对实际整盆和房间进/出气体，使用校准多气体傅里叶红外测CH4/N2O/NH3，并以热脱附全扫描气相色谱-质谱测挥发性有机物，配对仅仪器空白、实际基质回收/干扰及留存谱图。任何已识别的额外实际化学组分均须有自身匹配原子卡和完整外界路径计量；未识别峰或检测覆盖不足阻止完整性，不能证明零。 c_exterior 固定训练A/C实测有符号kg挑战、独立留出及现场y/n/g；保留每个原始矩阵坐标、协方差、来源/时间顺序及逐来源测量历史。当前y不得重校H，实测绝对出减进后不得再次扣环境本底。 汇总前保留实际路径/时间方向及完整相关协方差。采集有来源标记的初始空气/吸附/捕集状态、前史责任人/池/版本、实际延迟时域及库存事件/拖尾历史，作为已知前向输入；记忆不得默认0或作为目标拟合。保留截止后拖尾对原池的修正。原始字段名仅保留首次出现。 | mol/s；湿/干基mol/mol；Pa；K；s；kg/mol；kg；每整盆kg/h；盆*h；摄氏度；光合有效辐射；相对湿度；无量纲响应矩阵；挑战/响应/来源kg；协方差kg^2；W为kg^-2；无量纲H/X；beta为kg；有来源标记的初始/延迟/事件化学kg；每个路径/时间索引分量kg；完整协方差kg^2；无量纲记忆响应及方向选择矩阵 | 各实际状态连续原始记录；全部昼夜及浇水条件层 | 全部实际原件停留、失败、关店期及最终外界路径 | 实际整盆测量箱及互斥房间/室外 | 每参考流 | 气体/流量证书、泄漏/回收/时延/吸附/凝结试验、独立科学及可识别性 |
| cp_support | support | electricity | 时段表计及路线调查 | source_ID; interval_ID; parent_scope; meter_kWh; activity_kWh; idle_fixed_kWh; facility_kWh; device_reserved_seconds; served_area_m2; duration_h; q_direct_h; q_shared; a_h; full_equipment_survey; actual_open_closed_maintenance_state; external_vector_ID; z_e; D_e; source_scope; stage_ID; attribution_level; QA_job_ID; QA_purpose; QA_source_ID; QA_direct_quantity; QA_shared_quantity; QA_task_seconds_h; QA_all_task_seconds; qualification_research_disclosure_ID | 读取校准分路/总表时段表计及设备预留日志。调查 b_plant 全部服务区域及时段；核对实际覆盖电路和 c_energy 分配。 原服务商账本视图仅保留实际 z_e/D_e/阶段/责任人标识一次，不重复测量。 | kWh；MJ；s；m2；h；份额；实际外部向量属性/单位 | 连续时段；逐设备变化 | 完整池含闲置及关店 | 直接、房东、共用、租赁、临时及备用范围 | 每参考流 | 表计校准、电路图、完整调查及预留覆盖 |
| cp_material | support | sleeve; carton; sleeve_waste; carton_waste | 包装来源及实物载体账本 | source_lot_ID; m0_s; W_s; I_s; source_portion_ID; portion_original_reference_kg; original_reference_partition_ID; event_ID; first_use_or_preuse_loss; measured_withdrawal_kg; reserved_reference_kg_h; all_beneficiary_reserved_reference_kg; q_direct_h; q_shared; cumulative_final_exports_ref_kg_s; exclusive_current_states_ref_kg_s; confirmed_missing_ref_kg_s; baseline_adjustment_ref_kg_s; baseline_correction_evidence_ID; observed_accounted_s; available_ref_s; R_source_s; G_s_h; G_s; remaining_unassigned_ref_s; actual_unassigned_portions; continuing_owner_ID; source_ID; pool_ID; version; Q; carrier_ID; portion_ID; retention_segment_ID; portion_lineage_ID; endpoint_start_time; endpoint_end_time; k_start_p_v; k_end_p_v; actual_tare_kg; portion_balance_ID; custody_evidence_ID; physical_event_ID; event_add_kg; event_remove_kg; event_balance_ID; sample_ID; sample_net_kg; sample_fate; check_balance_ID; independent_close_measurement_ID; close_operator_ID; consignment_ID; attempt_ID; return_ID; state; receiver_ID; treatment_complete; K_open; K_condemn; K_generated; K_returned; K_statechange; K_gross_dispatch; K_sample_exit; K_confirmed_missing; K_observed_close; U; a_h; external_vector_ID; z_e; D_e; source_scope; stage_ID; attribution_level; QA_job_ID; QA_purpose; QA_source_ID; QA_direct_quantity; QA_shared_quantity; QA_task_seconds_h; QA_all_task_seconds; qualification_research_disclosure_ID; event_class; missing_quantity_evidence_ID; missing_state_uncertainty | 称量原同态来源包装及每次首次使用/使用前损失/库存转态，记录完整实际BOM及独立入场运输。按 c_material/c_carriers 保留全部载体退回及接收方完整处理。 原服务商账本视图仅保留实际 z_e/D_e/阶段/责任人标识一次，不重复测量。 当前湿态变化须按 c_carriers 同留持部分无事件端点称重、独立事件称量及独立总体结账实施；共用账本视图仅复用原测量ID一次。 分开冻结原参考实物账与累计首次使用/使用前责任G；R_source=观测已说明量减可用量须单列，不得用虚构实物流平账。 | 原来源kg；当前湿载体kg；份额；日期；实际外部向量属性/单位；端点当前湿kg；事件kg；时间戳；独立复核kg | 逐来源事件及每日库存；每实物事件前后及留持分段端点 | 持续完整原来源寿命 | 供应发运、零售商及接收方 | 每参考流 | BOM、校准秤、原/当前态核对及处理证据 |
| cp_clean | support | cleaning_water; cleaning_effluent | 纯用水作业及载体账本 | pass_ID; source_ID; carrier_ID; state; inlet_kg; whole_effluent_kg; q_direct_h; q_shared; cleaned_m2_h; all_cleaned_m2; D_h; R_h; U_h; source_owner_map; consignment_ID; attempt_ID; return_ID; receiver_ID; treatment_complete; K_open; K_generated; K_returned; K_statechange; K_gross_dispatch; K_sample_exit; K_confirmed_missing; K_observed_close; external_vector_ID; z_e; D_e; source_scope; stage_ID; attribution_level; portion_ID; retention_segment_ID; portion_lineage_ID; endpoint_start_time; endpoint_end_time; k_start_p_v; k_end_p_v; actual_tare_kg; portion_balance_ID; custody_evidence_ID; physical_event_ID; event_add_kg; event_remove_kg; event_balance_ID; sample_ID; sample_net_kg; sample_fate; check_balance_ID; independent_close_measurement_ID; close_operator_ID; K_condemn; U; a_h; Q; QA_job_ID; QA_purpose; QA_source_ID; QA_direct_quantity; QA_shared_quantity; QA_task_seconds_h; QA_all_task_seconds; qualification_research_disclosure_ID; event_class; missing_quantity_evidence_ID; missing_state_uncertainty | 计量每个实际作业，独立实测清洁占地及完整载体；证明无清洁化学品并分开排水/凝结水份额。按 c_clean/c_carriers 保留全部移动及唯一处理。 原服务商账本视图仅保留实际 z_e/D_e/阶段/责任人标识一次，不重复测量。 当前湿态变化须按 c_carriers 同留持部分无事件端点称重、独立事件称量及独立总体结账实施；共用账本视图仅复用原测量ID一次。 | kg；m2；份额；数量质控；实际外部向量属性/单位；端点当前湿kg；事件kg；时间戳；独立复核kg | 每次清洁作业及载体事件；每实物事件前后及留持分段端点 | 完整池含其他受益方/被清洁空置面积 | 实际台架/托盘/地面及接收方 | 每参考流 | 校准、作业图、未使用清洁化学品的记录及接收方处理 |
| cp_assets | support | watering_can; drainage_tray; plant_bench; resistance_heater; luminaire; pos_terminal; camera; router; building_shell | 持续完整对象生命周期账本 | asset_ID; model; serial_ID; complete_BOM; V_A; source_ID; original_denominator; e_A_h; L_A; all_actual_exposures; f_old_h; f_new_h; V_old; V_new; original_owner; original_pool; version; manufacture_installation_scope; maintenance_events; freight_segments; terminal_treatment; external_vector_ID; z_e; D_e; source_scope; stage_ID; attribution_level; frozen_capture_map; capture_footprint_m2; all_capture_footprint_m2; camera_interval_s; endpoint_seconds_h; all_endpoint_seconds; router_interval_s; QA_job_ID; QA_purpose; QA_source_ID; QA_direct_quantity; QA_shared_quantity; QA_task_seconds_h; QA_all_task_seconds; qualification_research_disclosure_ID; capture_zone_time_ID; capture_area_c_z_h_m2; capture_interval_c_z_s; all_area_time_c_m2s; b_c_h; unresolved_zone_time_cells | 盘点/称量/识别每个实际完整对象及完整来源向量。按各卡指定单位计量实际暴露；更新预期寿命和全部受益方历史，退役时按 a_asset 实际替换。签署/模型绑定的 V 证明资本阶段互斥且排除运行。 原服务商账本视图仅保留实际 z_e/D_e/阶段/责任人标识一次，不重复测量。 | 完整已识别对象数量；浇水s；预留盆位*s；台面m2*h；设备s；建筑m2*h；来源向量单位；实际外部向量属性/单位 | 每暴露时段、维护、寿命修订及退役 | 全部历史受益方直至最终结账 | 确切型号/场址对象及实际上下游服务商 | 每参考流 | 完整BOM/来源范围、实测暴露及全历史替换差量 |
| cp_digital | support | payment; network; video_storage; administration | 服务商事件、端点及摄录账本 | attempt_ID; batch_ID; source_ID; processing_seconds_h; all_processing_seconds; provider_connection_h; endpoint_seconds_h; all_endpoint_seconds; capture_ID; capture_zone_time_ID; capture_area_c_z_h_m2; capture_interval_c_z_s; all_area_time_c_m2s; frozen_capture_map; unresolved_zone_time_cells; b_c_h; capture_provider_source_ID; capture_stage_ID; u_e; D_cap_e; z_cap_e_j; N_cap_e_j; capture_vector_mode; n_capture_e_c; capture_quantity_evidence_ID; N_capture_e_c_j; Capture_raw_h_j; actual_bytes_c; actual_retained_hours_c; byte_time_c; storage_provider_source_ID; storage_stage_ID; storage_vector_mode; z_store_v_j; N_store_v_j; all_provider_byte_time_v; provider_unit; attribution_level; original_owner; pool_ID; version; Q; external_vector_ID; z_e; D_e; source_scope; stage_ID; QA_job_ID; QA_purpose; QA_source_ID; QA_direct_quantity; QA_shared_quantity; QA_task_seconds_h; QA_all_task_seconds; qualification_research_disclosure_ID | 使用实际服务商分母、行处理计时、唯一连接时段和原摄录/字节留存导出；摄录时冻结视场图。c_digital 和 c_modules 固定份额及阶段去重。 原服务商账本视图仅保留实际 z_e/D_e/阶段/责任人标识一次，不重复测量。 按唯一经核实服务商单位计数/实测实际n_capture及原D_cap，并调查完整互斥摄录视场面积时间，含空置/未解决区域；摄录/存储来源模式及分母分开。 | 尝试次数；s；连接h；字节；字节*h；m2*s；来源向量单位；实际外部向量属性/单位；n_capture和D_cap的实际摄录服务商单位u_e；m2*s完整图分母 | 每次源事件/连接/摄录；连续留存 | 全部受益方和失败/空置/闲置必需活动 | 零售端点及确切服务商服务边界 | 每参考流 | 服务商构成合同、时间戳、完整分母及冻结图 |
| cp_transport | support | loaded_transport; empty_transport; idle_transport | 行程及来源责任账本 | segment_ID; source_ID; mode_m; U_m; D_e; z_e_j; N_source_e_j; provider_vector_mode; N_event_e_m_j; A_r_m; gross_all_payload_r_kg; gross_payload_r_c_kg; loaded_distance_r_km; loaded_mass_proportional_eligibility; actual_empty_distance_r_km; actual_powered_idle_r_h; capacity_unit_B; capacity_eligibility; consignment_ID; reserved_capacity_r_c_B; causal_empty_distance_r_c_km; causal_idle_r_c_h; all_mode_reservation_denominator; a_r_m_c; q_source_r_m_c_s_B; q_all_sources_r_m_c_B; source_portion_ID; source_quantity_measurement_ID; s_r_m_c_s; owner_stage; F_s; original_pool_s; original_event_pool_s; G_s_h; m0_s; reserved_capacity_time_s_h; all_reserved_capacity_time_s; o_r_s_h; attribution_level; prior_attribution_quantity_scope; asset_ID; N_to_asset_A_j; V_A_freight_source_ID; original_owner; pool_ID; version; Q; QA_job_ID; QA_purpose; QA_source_ID; QA_direct_quantity; QA_shared_quantity; QA_task_seconds_h; QA_all_task_seconds; qualification_research_disclosure_ID; available_ref_s; provider_stage_scope; provider_stage_ID; external_vector_ID; source_scope; stage_ID | 称量载荷、追溯实际路线及有动力等候，出发前冻结实际预留并证明限制容量。直读实际服务商来源范围和归属层级；按 c_transport/c_modules 实施。 原服务商账本视图仅保留实际 z_e/D_e/阶段/责任人标识一次，不重复测量。 实测全部货载总质量kg（含该运输包装），含每份包装一次，并测货件内逐来源同单位数量及最终责任来源记录。保留实际服务商D及A活动；资产运输在完整资产分子处停止，尚不乘任何生命周期f。 | kg；t*km；vehicle*km；vehicle*h；同段kg或m3容量；kg*km或m3*km空载驱动量；kg*h或m3*h怠速驱动量；来源向量交换单位；无量纲分层份额 | 每段载货/空载/怠速及失败/返程尝试 | 完整原件、材料、资产及废物历史 | 实际服务商路线及原始/最终责任人门 | 每参考流 | GPS/发运/称重、实际预留/容量证据及服务商重叠核对 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_events | retail_service; accepted_handover; unaccepted_external; supplier_return; internal_transfer | Q=原始池内最终有效验收的不同 original_ID 数量；撤销验收替换该状态，包括无实物移动的撤销，不能扣减两次。纯价格变化保留有效服务。H_valid 和 H_unaccepted 按各事件当前有效或未验收/已撤销状态，将全部实物客户交付事件互斥划分；H_valid+H_unaccepted=N_all_customer_handover。它们是实物移动事件数量，不是最终外部保管库存或 Q。H_supplier=N_supplier_out；H_internal=N_internal_out。收货、内部调入/调出、客户交付、客户退回及供应方退回按唯一(original_ID,event_ID)统计实物移动；状态编辑不产生移动。仅商品数量平衡为 N_close=N_open+N_receive+N_internal_in+N_customer_return-N_all_customer_handover-N_supplier_out-N_internal_out-N_condemn-N_confirmed_missing。汇总时同一内部ID相消。判废从商品转入暂存废物；后续废物交运不得再次减少商品。返工产生活动，但同一最终有效原件不产生第二份服务。残差 R_N=N_observed_close-N_predicted_close：正值为未解释盈余，负值为未解释短缺；与确认缺失分列。保留外部未验收留持人的身份和最终状态，不虚构零售商废物。迟来退回按实际日期和差量替换原始分子、Q及S/F/T/O。 | original_ID; event_ID; pool_ID; version; final_acceptance; N_open; N_receive; N_internal_in; N_customer_return; N_all_customer_handover; N_supplier_out; N_internal_out; N_condemn; N_confirmed_missing; N_observed_close; handover_event_acceptance_status; current_external_custody | Q; H_valid; H_unaccepted; H_supplier; H_internal; R_N | un-62212 |
| c_original | failed_original; loaded_transport; empty_transport; idle_transport | 对每个原件 s，S_s+F_s+T_s+O_s=1，为当前完整来源的互斥状态：S 为最终有效成功；F 为不可逆失败原件，含确认缺失和牺牲整盆检测；T 为有记录地交给具名供应方/场址/外部接收人或内部资产的责任；O 为实物尚开放未定库存。N_F=sum F_s。W_F=sum F_s*W_s，W_s 为供应发运时每个完整原件的向量；failed_original 的 N_F/Q 将 W_F/N_F 展开一次（N_F=0 表示无此交换）。独立计算 I_F=sum F_s*I_s，对应实际供应发运至收货的入场运输，含失败。若 W 服务商捆绑入场运输，完整前须有实际经核实的阶段分离。S 不纳入 RETAIL，仅在另行声明 SUCCESS_GOODS_ONLY 时加入一次；T/O 将原 W 和 I 引用交给持续责任人。全部原始来源含确认缺失和样品均核对 S/F/T/O；当前植物湿态生长或浇水不改变原始门数量/BOM。整盆破坏性测试仅成为一次 F 及暂存废物；后续取样只属于暂存废物账。 | original_ID; W_s; I_s; S_s; F_s; T_s; O_s; N_F; Q; actual_gate_BOM; recipient_ID; source_ID; pool_ID; version | W_F; I_F; N_F；持续的 W 和 I 责任人 | palm-product |
| c_water | irrigation_water; pot_drainage | 本手动逐盆路线的每次浇水均在输送入口设置独占来源事件，实测供水及实际相关洒失；未经直接分割不得接纳混SKU来源事件。按事件互斥采用实测温度的 fresh_volume_m3*rho_kg_m3 或直接 fresh_net_kg，并汇总已直接归属的新鲜入口量得 Water_h；内部回用不能扣两次。每次浇水以校准量壶/流量计按 original_ID 记录实际径流收集、洒失、盆状态、湿kg及同步温度/相对湿度/光合有效辐射。按 c_carriers 直接称量完整排水净交运kg；仅在同一完整载体密度和互斥直接体积模式下允许体积*rho。植物/盆湿重变化仅为质控，不是单独水蒸发、养分损失、干物质或环境通量。不得用供水减排水推断吸收。数量服务和原 W 不使用干湿转换；若实际声明干物质，使用前须新增针对基质验证的水特异性分析协议及独立破坏性样品。 | original_ID; event_ID; fresh_volume_m3; fresh_net_kg; rho_kg_m3; temperature_C; runoff_net_kg; spills_kg; wet_pot_kg; PAR; RH; source_ID; q_direct_h; q_shared; a_h; Q | Water_h；实际排水载体及水量质控 | rhs-care |
| c_biology | co2_uptake; co2_release; o2_uptake; o2_release; h2o_uptake; h2o_release | 计量完整活体植物+根+实际原基质+微生物+盆表面，覆盖光暗、浇水脉冲及全部收货/退回/失败暂存时长。使用容纳同一整盆且充分混合的自定义流通箱，不能用仅叶片的默认速率。每个条件层 k 独立实测实际入口/出口 mol/s F_in/F_out，用校准双红外气体分析器测 CO2 和 H2O，用校准顺磁分析器测 O2；按 y_wet=y_dry*(1-y_H2O_wet) 将各干基分数换成湿基，并用实测P、T及仪器有据的压缩系数将实际体积换成mol；不得在缺少精确定义时使用名义标准流量。绝对模式 G_j=M_j*(integral(F_out*y_out_j-F_in*y_in_j)dt+Delta_n_air_j)+Delta_capture_j-instrument_blank_j，质量为kg，分子质量 M_j 为kg/mol。instrument_blank_j 是相应匹配空箱、仅仪器的完整计算kg，含其自身实测空气/捕集变化；此完整空白仅减一次，不能既减组分空白又减另一完整空白。实际基质/盆不是空白。差分或仪器已经空白校正的输出为互斥模式，使用其有据的 mol/s 基准，不再扣入口/空白。验证流量闭合、泄漏、响应时延、光照/温度/湿度等效、凝结/吸附、标准气体回收率及实际速率下的噪声/不确定度。Delta_capture_j 是完整实际盆栽对象之外独立实测的取样箱壁吸附/凝结伪差，不是植物/根/基质/盆吸收或生长的修正。通过匹配的仅仪器试验将此伪差恢复一次。G_j 是包含实际植物和原基质/盆表面的、向房间的完整对象有符号净气体交换，既不是内部生化总产生量，也不是室外排放。按 b_qc 区分实际零售池质控资源与单独披露的方法研究/资格试验；实际日常池取样、分析服务、耗材、运输及牺牲原件不得自动排除。须证明测量箱重现实际未封箱的光照、温度、湿度及气体梯度，否则该取样条件层不完整。若分析仪报告面积/质量归一化输出，先按原实测叶面积或完整取样对象质量还原实际样品mol/s（输入克数须按有据的kg基准换算一次）；仅叶片数据不能代表本完整盆栽系统。对每个 original_ID 在其实际占据的每个条件层测量，不能由另一盆/品种替代。同一原件条件层 g_s_j_k=G_j/(sample_duration_s/3600) 为每一整盆kg/h；G_pool_j=sum g_s_j_k*actual_pot_hours_s_k。对实际原件s/来源位置及时间段t，构建外界来源历史分量 g_j_s_t=sum_k g_s_j_k*actual_exposure_hours_s_k_t，并按 source_time_order 将这些项排列成g_j。其和为有符号 G_pool_j；不得把池总量标量给每个来源/时间段各投一次。仅使用同原件/条件的实测速率，并独立验证层内时间代表性；未覆盖时段不完整。不得用植物kg、叶面积或任意零值外推。条件层缺失、来源回收失败或分辨能力不足均保留有界不确定度并记不完整。 | original_ID; stratum_k; actual_pot_hours; actual_pot_hours_s_k; sample_duration_s; g_s_j_k; G_pool_j; measurement_mode; F_in; F_out; y_in_j; y_out_j; y_H2O_wet; P; T; dt; M_j; Delta_n_air_j; Delta_capture_j; instrument_blank_j; corrected_rate_j; analyzer_original_basis; sample_leaf_area; sample_complete_mass_g; recovery; lag; PAR; RH; source_ID; QA_job_ID; QA_purpose; QA_source_ID; actual_exposure_hours_s_k_t; g_j_s_t; source_position_ID; source_time_order; exposure_start_time; exposure_end_time | G_j; g_s_j_k; G_pool_j；内部整盆转移账本 | licor-custom; sable-oxygen; rhs-care |
| c_exterior | co2_uptake; co2_release; o2_uptake; o2_release; h2o_uptake; h2o_release | 保持整盆与房间剩余控制体互斥；联合体的内部 G_pool_j 转移相消。对每个化学组分 j，将现场观测 y_j 定义为实际室外路径逐时间段净向外kg列向量：每项=M_j*integral(room_F_out*room_y_out_j-room_F_in*room_y_in_j)dt，独立测量实际绝对mol/s、湿基摩尔分数、压力/温度、路径方向并同步时钟。仪器偏移仅按有记录的仪器校准修正一次；入流环境空气已在此出减进计量中，禁止再减第二次 ambient_blank。外界库存/捕集独立实测用于质控，不再从 y_j 扣减。计算前固定来源通道及时间段维度：T 包含每个实际目标植物+根+原基质/微生物+盆表面在实际位置/时段的来源；N 包含其他全部实际来源。g_j 为 c_biology 独立测得的有符号目标整盆kg历史；n_j 为独立实测的有符号非目标来源kg历史。 固定实际响应时域，t0始于当前池之前，并覆盖全部相关实际截止后拖尾或明确结转的未完成状态。实测初始房间空气、表面吸附及捕集化学组分库存，保留来源标记、原责任人/池/版本、实测化学kg及独立验证的来源历史/示踪回收。任何有符号来源归属偏差均须保留实测总量/参考量及重建证据，不得虚构负实物库存。将已知 k_T_j 和 k_N_j 定义为目标责任人及其他责任人的初始库存/滞留延迟状态，加实际后续库存转移事件kg，明确通道类型、隔室、事件时间及来源身份。t0前事件仅由其实际剩余初始/延迟状态表示；g_j/n_j来源历史仅包含t0后的产生事件，不能将同一储存量再作为早先来源剂量重放。房间记忆隔室位于整盆及其他已测来源控制体之外：实测G已代表的植物/根/基质/盆表面状态，不得同时成为初始房间库存通道。正常内部空气/表面/捕集转移及其释放已由校准g/n或初始状态前向响应表示，须保留库存账，但不再作为独立k输入相加。只有实际外加库存新增/移出（含载体出口）才更新一次已知状态干预通道，并排除已在g/n中的量；这些既不是新增气体排放，也不是从实测y_j再扣一次。非目标已知边界延迟通道保留独立实测的入口时间历史；同时入口环境空气已计入出减进 y_j，不是额外拟合的内部来源或第二次环境校正。独立训练A/C/H须扩展覆盖分别制备、定量且有来源标记的初始库存及滞留/延迟/状态转移挑战，并覆盖该完整实际时域；其释放、捕集、路径及时间响应须经独立留出验证。任何初始或延迟状态均不得默认零；库存来源、前史、延迟覆盖、质量归属或响应验证缺失即不完整。全部k输入均为独立已知化学kg，不是以beta拟合的记忆。跨截止日期保留完整来源标记状态及响应拖尾，沿用原责任人/池/版本。截止后实际路径/时间转移须替换原池分子/版本并使用其最终Q，不能归给新池。未完成结转及后续替换差量须保留至实际去向/响应覆盖闭合，不得按名义时限截断或假设拖尾为零。 人员采用独立的同人/同活动流通式呼吸测量并关联实际在场时间戳；清洁采用隔离来源的同作业气体测量并关联实际作业历史；其他活盆采用相同整盆方法。同时入口环境空气不是额外内部N来源；仍须保留上述独立已知边界延迟状态。人员、其他盆、表面或其他来源未测则 N 不完整，不能把残差归给 T。H_j 仅以独立训练试验校准：A_j 为 m个来源通道乘n次挑战的矩阵，内容为在相应来源位置/时间段可追溯实测的有符号引入/移除化学组分kg，独立于当前现场 y_j/g_j。正挑战以校准气瓶质量损失或称量水蒸气供给确定实际剂量，负挑战以独立定量的选择性抽取/收集确定；保留纯度/组成、输送/抽取回收及全部实际捕集。C_j 为 d个观测乘n次挑战的室外增量kg响应，由相同绝对进/出路径仪器相对独立记录的配对无挑战历史测得，并保留实际完整植物/基质/盆。此配对差仅分离新增挑战，不能把实际活基质/盆当作现场 g_j 中的零来源。对每个响应行 l，h_l=(A_j*W_cal_l*A_j^T)^(-1)*A_j*W_cal_l*c_l；c_l 为 C_j 第l行转置，W_cal_l=diag(1/u_cal_l_n^2)，单位kg^-2，固定精度权重 u_cal_l_n^2=Var(C_j_l_n)+sum_k Var(A_j_k_n)，来自独立记录的重复/证书方差；另保留完整剂量/响应联合协方差用于最终传播；无量纲 H_j 的第l行为 h_l^T。要求 rank(A_j)=m，以识别训练系数，并在声明实际条件下独立验证正/负线性及延迟/吸附/凝结回收。H是对独立实测来源的前向传递，不用于由现场y反求未知目标剂量。现场归属前冻结 A/C/H、来源/时间顺序、协方差、版本及资格接受区间；不能以当前未知现场 y_j 估计 H_j。拆分 H_j=[H_T_j H_N_j H_KT_j H_KN_j]，包含独立已知记忆通道。X_j=H_N_j 为无量纲；beta_j 仅为独立测量的非目标 n_j 的未知加性kg修正，不是自由拟合的目标幅度。以 W_y=Sigma_y^(-1)，单位kg^-2，求 beta_hat_j=(X_j^T*W_y*X_j)^(-1)*X_j^T*W_y*(y_j-H_T_j*g_j-H_KT_j*k_T_j-H_N_j*n_j-H_KN_j*k_N_j)。要求 rank(X_j)=N通道数、实测 Sigma_y 正定，且每个所拟合的非目标修正可识别；目标g仍为独立已知量，故不假设对合并前向H作满列秩求逆；无待拟合N通道时仅用 y_j-H_T_j*g_j-H_KT_j*k_T_j-H_KN_j*k_N_j 作残差，不求beta。每个 beta_hat 须在事先记录的独立非目标测量不确定度区间内，否则不完整；不得截断或并入目标。目标外界贡献严格为 T_j=H_T_j*g_j+H_KT_j*k_T_j；独立以冻结资格不确定度/闭合区间检验 epsilon_j=y_j-T_j-H_N_j*(n_j+beta_hat_j)-H_KN_j*k_N_j。另一次有已知有符号剂量的留出试验不得复用于 A/C 或现场拟合，并须通过相同回收/可识别性/响应状态门；失败则不完整。将训练 A/C、已知目标g、已知初始/延迟/转移状态k_T_j/k_N_j及校准时间/流量/分数的联合实测协方差，按固定方程的雅可比传播：Sigma_T=J_T*Sigma_inputs*J_T^T+Sigma_holdout，单位均kg^2；Sigma_holdout=sum_b(r_b*r_b^T)/n_holdout，独立已知剂量残差 r_b=C_holdout_b-H_j*A_holdout_b 必须采用相同观测时间段及已取得资格的剂量/状态范围，n_holdout为正且保留全部实际b；保留相关性及独立实测留出模型偏差。现场 y/n 不确定度也须传播至 beta/残差检验。协方差、秩、状态覆盖或响应线性未知则不完整。从T_j保留每个实际路径/时间分量 T_j_p_t 及完整相关的 Sigma_T_path_time=Sigma_T。须用已验证的仪器延迟/时间响应，在每个实际方向反转处切分时间段；段内反转未解决或响应分辨率不足即不完整。任何路径或时间求和前，先按传播不确定度确定每个p,t方向。Ext_j_out=对T_j_p_t>0的全部p,t求和T_j_p_t；Ext_j_in=-对T_j_p_t<0的全部p,t求和T_j_p_t。不得先将不同路径或时间段净额相消。Net_j_QA=sum_all_p_t T_j_p_t仅用于质控，绝非方向数量。对方向明确的划分，保留两行有符号选择矩阵S_direction（输出行对正项系数+1、其余0；输入行对负项系数-1、其余0）及Sigma_direction=S_direction*Sigma_T_path_time*S_direction^T，含全部路径/时间及输入/输出相关性。传播不确定度不能确定符号时，须调查/不完整，不得截为零或抵扣。已证实的负室外O2为正氧气投入；实际释氧、CO2吸收及水蒸气方向分别使用对应卡。G_pool_j 与室外、独立实测空气/表面/捕集库存变化及实际载体出口的闭合仅作质控。完整期间检查全部实际表面/收集点的凝结水发生/不发生。收集的房间凝结水在声明完整前须有自身匹配完整水性废物卡/协议/接收图；仅已证明实际物理混合的同态排水可使用现有载体且保留互斥份额。完整液/固载体所含组分不再作为排放；任何实际额外组分或液态室外释放均须新增匹配身份/状态/介质的扩展。 | G_pool_j; g_j; n_j; source_channel_ID; source_time_order; A_j; C_j; challenge_ID; challenge_signed_dose_kg; challenge_dose_method; challenge_purity; challenge_recovery; paired_no_challenge_history; u_cal_l_n; W_cal_l; H_j; H_T_j; H_N_j; X_j; rank_A; rank_H; rank_X; matrix_version; frozen_qualification_intervals; Sigma_y; Sigma_inputs; Sigma_holdout; W_y; beta_hat_j; non_target_uncertainty_intervals; holdout_ID; holdout_known_dose_kg; holdout_response_kg; room_F_in; room_F_out; room_y_in_j; room_y_out_j; P; T; dt; M_j; room_air_stocks; surface_capture_stocks; carrier_export_j; path_ID; time_bin; occupancy_ID; personnel_source_kg; cleaning_pass_source_kg; other_pot_source_kg; instrument_calibration_ID; y_j; T_j; epsilon_j; J_T; Q; C_j_l_n; A_j_k_n; replicate_variances; certificate_variances; C_holdout_b; A_holdout_b; r_b; n_holdout; t0; horizon_end_time; reporting_cutoff; initial_stock_compartment_ID; initial_stock_total_j_kg; initial_stock_source_j_kg; initial_stock_reference_j_kg; source_state_reconstruction_ID; initial_stock_origin_ID; stock_source_history_ID; source_tracer_recovery; original_owner; original_pool_ID; source_version; stock_channel_type; stock_transfer_event_ID; stock_transfer_time; stock_transfer_j_kg; inlet_history_ID; k_T_j; k_N_j; H_KT_j; H_KN_j; memory_challenge_ID; memory_challenge_known_kg; memory_holdout_ID; memory_holdout_response; lag_response_horizon; post_cutoff_tail_event_ID; original_numerator_version; numerator_replacement_delta; unfinished_memory_state_ID; T_j_p_t; Sigma_T_path_time; direction_partition_ID; reversal_time; time_response_validation_ID; S_direction; Sigma_direction; Net_j_QA | T_j; T_j_p_t; Sigma_T_path_time; S_direction; Sigma_direction; Net_j_QA; k_T_j; k_N_j; beta_hat_j; epsilon_j; Ext_CO2_in; Ext_CO2_out; Ext_O2_in; Ext_O2_out; Ext_H2O_in; Ext_H2O_out; numerator_replacement_delta; unfinished_memory_state_ID | licor-custom; sable-oxygen |
| c_carriers | pot_drainage; condemned_pot; fallen_leaves; sleeve_waste; carton_waste; cleaning_effluent | 暂存载体当前湿kg与商品数量分账：K_predicted_close=K_open+K_condemn+K_generated+K_returned+K_statechange-K_gross_dispatch-K_sample_exit-K_confirmed_missing。不用池闭合残差确定 K_statechange：标记每个实际留持部分 p，并将其历史切成两独立记录端点之间无实物新增、移出或取样的留持分段 v。用校准的部分称量秤测净湿 k_start_p_v 和 k_end_p_v，保留实际皮重、时间戳、状态、位置及不间断保管证据；Delta_k_p_v=k_end_p_v-k_start_p_v。K_statechange 为全部实际部分/分段 Delta_k_p_v 之和，仅一次。任何浇水、新增载体、回收洒失物、取样、退回或交运均在事件前立即终止原分段；用独立事件容器/货件称量其新增/移出量，并在事件后为剩余部分开启新分段。不得同时用跨越该事件的差量记状态变化。每个独立实测 event_add_kg 仅属于 K_condemn/K_generated/K_returned 之一；每个实物 event_remove_kg 仅属于 K_gross_dispatch/K_sample_exit 之一。确认缺失须另有实际缺失部分记录及可追溯同态数量/不确定度；当前状态量不可得时不完整，不能虚构为已称重出口。记录 event_class 并拒绝重叠事件归属。取样仅按其实际实测样品kg销毁/移出一次；牺牲整盆原件已进入一次 K_condemn/F，不得再次从商品账移出。以实际拆分/合并谱系保持部分互斥；保管观察中断或端点未匹配时不完整，不能算实测状态变化或确认缺失。结账时用独立复核秤/测量ID及操作员，另行盘点和重称留持总体；不能复制用于 Delta_k 的端点求和来构造 K_observed_close。R_K=K_observed_close-K_predicted_close：正值未解释盈余，负值未解释短缺。R_K 及由其反算的量均不能定义 K_statechange 或实物废物移动。当前湿变化是实测物理状态质控，不是推断蒸发/排放、干物质或冻结原 W 改变。本方法不声明干物质。保留全部交运及实际实物退回用于质控。U 是匹配实际接收方最终完整处理的唯一同态净载体kg；仅接收、拒收及部分处理不能取得完整处理 U。c_clean 对清洁载体目标份额仅归属一次；专属植物载体仍直接归属。保留失败/返程运输、操作及部分加工；改态/分离状态在声明完整前须有新增原子卡/图。直接净交运kg不得再次扣留存/复用库存或组分；所含水/养分/基质/盆体聚合物不是第二份排放。 | carrier_ID; portion_ID; retention_segment_ID; portion_lineage_ID; endpoint_start_time; endpoint_end_time; k_start_p_v; k_end_p_v; actual_tare_kg; portion_balance_ID; custody_evidence_ID; physical_event_ID; event_add_kg; event_remove_kg; event_balance_ID; sample_ID; sample_net_kg; sample_fate; check_balance_ID; independent_close_measurement_ID; close_operator_ID; consignment_ID; attempt_ID; return_ID; state; receiver_ID; treatment_complete; K_open; K_condemn; K_generated; K_returned; K_statechange; K_gross_dispatch; K_sample_exit; K_confirmed_missing; K_observed_close; U; source_ID; q_direct_h; q_shared; a_h; Q; event_class; missing_quantity_evidence_ID; missing_state_uncertainty | K_statechange; R_K; Drain_U_h; Pot_U_h; Leaf_U_h; sleeve_U_h; carton_U_h; Clean_U_h | jrc-retail |
| c_energy | electricity | 用时段分表/记录仪将源表kWh分为互斥的实际作业、闲置/固定设备及设施源池；仅当总表包含相应电路时核对分池和与总表。按 a_direct 计算 q_h=q_direct_h+q_shared*a_h。设备/收银/加热器/摄像机/路由器/照明共用源池，使用全部受益方/空置预留的实测预留设备秒；建筑面积固定供电使用服务平方米*小时。不同量纲驱动量不得相加。保留开店/关店/维护/失败时段。E_h 为已归属源kWh之和；电力分子MJ=3.6*E_h。不再扣独立表计，也不对整个事件kWh重复乘同一份额。 | source_ID; interval_ID; parent_scope; meter_kWh; activity_kWh; idle_fixed_kWh; facility_kWh; device_reserved_seconds; served_area_m2; duration_h; q_direct_h; q_shared; a_h; Q | E_h；电力MJ | jrc-retail |
| c_material | sleeve; carton; sleeve_waste; carton_waste | 对每个套袋/纸箱来源批 s 保留实测原参考kg m0_s、完整发运制造 W_s 及独立入场运输 I_s。存储前为每个 source_portion_ID 记录其实测原参考kg；当前湿kg仅为独立质控。使用/退回/调拨时保留该冻结参考量；后续拆分须有可追溯原参考部分划分，不能按任意当前湿重分割。维护两个独立账本。实物参考账：observed_accounted_s=cumulative_final_exports_ref_kg_s+exclusive_current_states_ref_kg_s+confirmed_missing_ref_kg_s，其中当前从未用/已用/在途/暂存废物状态互斥，实际转态替换原状态。baseline_adjustment_ref_kg_s 仅为原 m0 一手记录的有符号更正（正值减少所记录原始基线）；实物退回/出口、首次使用及确认缺失不能同时作为基线调整。available_ref_s=m0_s-baseline_adjustment_ref_kg_s。R_source_s=observed_accounted_s-available_ref_s：正值为观测盈余，负值为未解释短缺。R_source 单列；等价表达为 observed_accounted_s=available_ref_s+R_source_s。不得把 R_source 加到观测一侧强行闭合，也不得把它当实物流或责任量。制造/入场责任账：每个原部分仅可有一次首次使用事件，或与之互斥的首次使用前损失/判废事件；G_s_h 为这些事件中归属受益方 h 的实测原参考部分kg之和。直接实测分割优先；真实共用事件仅将共用剩余量按 q_shared*reserved_reference_kg_h/all_beneficiary_reserved_reference_kg 归属一次，保留全部未使用/失败预留，并要求完整分母已知且为正。G_s 为全部 G_s_h 之和；remaining_unassigned_ref_s=available_ref_s-G_s，须与实际未分配原部分及持续具名责任人核对，不能用于隐藏 R_source。已经首次使用的部分后续缺失仍保留原 G 记录，不再作为未分配缺失或使用前损失相加。首次使用前的确认缺失仅生成一次有实际责任人的使用前事件；责任未知则保持未分配/不完整。实物从未用退回/调拨将未分配 W/I 引用交给具名责任人。复用包装不重复首次使用。当前已更正 W_s/I_s 向量的范围须恰为 available_ref_s 原参考kg，且分母已知为正；h 的制造及入场责任分别为 (G_s_h/available_ref_s)*W_s 和 (G_s_h/available_ref_s)*I_s，仅一次。无更正时 available_ref_s=m0_s。一手更正须同时替换原参考部分数量、全部受影响G记录、来源向量/分母版本及历史责任记录；不得仅改分母隐藏 R_source。实物出口/当前状态不得第二次加入 G。当前湿纸箱废物kg不是原发运参考kg或再次制造量。 | source_lot_ID; m0_s; W_s; I_s; source_portion_ID; portion_original_reference_kg; original_reference_partition_ID; event_ID; first_use_or_preuse_loss; measured_withdrawal_kg; reserved_reference_kg_h; all_beneficiary_reserved_reference_kg; q_direct_h; q_shared; cumulative_final_exports_ref_kg_s; exclusive_current_states_ref_kg_s; confirmed_missing_ref_kg_s; baseline_adjustment_ref_kg_s; baseline_correction_evidence_ID; observed_accounted_s; available_ref_s; R_source_s; G_s_h; G_s; remaining_unassigned_ref_s; actual_unassigned_portions; continuing_owner_ID; source_ID; pool_ID; version; Q | sleeve_G; carton_G; G_s_h; remaining_unassigned_ref_s; R_source_s；原制造及入场运输责任 | jrc-retail |
| c_clean | cleaning_water; cleaning_effluent | 每个实际纯用水清洁作业 c，分别测量源入口kg及完整废液实际同态净kg。直接分割优先；共用量为该确切作业/来源 q_h=q_direct_h+q_shared*(cleaned_m2_h/sum_all_cleaned_m2)。含其他受益方及被清洁的空置面积；完整分母零/未知则不完整。供水和载体分别应用；记录原作业/载体/来源责任图及状态。完整原始实物移动仍作质控；已归属目标 D/R/U 份额不再分配或做库存修正。盆排水和清洁废液共用排水管时须有实测互斥载体份额；未知份额则不完整。 | pass_ID; source_ID; carrier_ID; state; inlet_kg; whole_effluent_kg; q_direct_h; q_shared; cleaned_m2_h; all_cleaned_m2; D_h; R_h; U_h; source_owner_map; Q | CleanWater_h; Clean_U_h | jrc-retail |
| c_digital | payment; network; video_storage; administration | 支付/行政处理使用实际唯一尝试/批次，含失败/退款/闲置必需活动：先直接分割，再按每事件实际行处理 processing_seconds_h/all_processing_seconds 在全部购物篮/SKU间归属，份额和为1。Pay_h 为授权次数当量；Admin_h 为来源处理秒。Net_h 为唯一服务商连接小时乘 endpoint_seconds_h/all_endpoint_seconds，含空置/失败预留。对每个原始摄录 c，在摄录时冻结完整互斥时空图：b_c_h=sum_z(capture_area_c_z_h_m2*capture_interval_c_z_s)/sum_all_h_z(capture_area_c_z_h_m2*capture_interval_c_z_s)。纳入全部实际观测受益方、其他来源及空置预留区域/时段；重叠占地须细分成实际互斥区域-时间单元，不得重复；未知单元须具名保留为未解决/不完整，不能从分母删除。保留实际完整视场图及其完整分母 all_area_time_c_m2s；分母零/未知则不完整。本地摄像/编码电力和摄像机生命周期供应保持为自身来源。任何额外外部摄录生产来源 e，须证明阶段互斥，并有实际原来源单位 u_e、同单位原实测分母 D_cap_e，以及每 u_e 的归一化交换向量 z_cap_e_j 或原始分子向量 N_cap_e_j。归一化模式还原 N_cap_e_j=z_cap_e_j*D_cap_e；原始模式保留原 N_cap_e_j，不再乘D。对每个唯一摄录 c，按该实际服务商相同单位计量 n_capture_e_c（实际帧数、实际录像秒或实际服务商定义完整摄录次数，须匹配唯一有证据的合同单位，不由建模者选择/换算）。N_capture_e_c_j=N_cap_e_j*(n_capture_e_c/D_cap_e)；Capture_raw_h_j=sum_e_c N_capture_e_c_j*b_c_h。记录实际 n/D 来源分配、全部摄录及精确阶段ID；不得由后续存储字节或存储总量计算摄录生产。若实际存在该外部来源，声明完整前须新增具体且匹配服务商单位的摄录生产原子卡/协议；网络/存储本身不能默认为包含该来源。存储 byte_time_c=actual_bytes_c*actual_retained_hours_c。生产来源 e 与存储来源 v 分开。直接归一化存储模式按实际兼容服务商单位采用 z_store_v_j*byte_time_c，再乘 b_c_h；汇总原始存储模式采用 N_store_v_j*(byte_time_c/all_provider_byte_time_v)，再乘 b_c_h。两模式互斥；归一化汇总量须在原始模式前还原原分子一次，不得对已原始向量再乘其分母。已经精确归属摄录仅跳过摄录份额；只有已证明精确归属原责任人/池才跳过 b_c_h。Store_h=sum actual byte_time_c*b_c_h 为匹配的原始已归属存储活动。未来留存不得改变原摄录生产或冻结 b。字节=8比特；GB=10^9字节；GiB=2^30字节，保留实际服务商单位换算。摄录/存储范围未分解、n_capture 单位/数量未知、完整图分母未知或服务商阶段未知均不完整。全部原始分子直至 c_modules 最终Q之前不归一化。 | attempt_ID; batch_ID; source_ID; processing_seconds_h; all_processing_seconds; provider_connection_h; endpoint_seconds_h; all_endpoint_seconds; capture_ID; capture_zone_time_ID; capture_area_c_z_h_m2; capture_interval_c_z_s; all_area_time_c_m2s; frozen_capture_map; unresolved_zone_time_cells; b_c_h; capture_provider_source_ID; capture_stage_ID; u_e; D_cap_e; z_cap_e_j; N_cap_e_j; capture_vector_mode; n_capture_e_c; capture_quantity_evidence_ID; N_capture_e_c_j; Capture_raw_h_j; actual_bytes_c; actual_retained_hours_c; byte_time_c; storage_provider_source_ID; storage_stage_ID; storage_vector_mode; z_store_v_j; N_store_v_j; all_provider_byte_time_v; provider_unit; attribution_level; original_owner; pool_ID; version; Q | Pay_h; Net_h; Store_h; Admin_h; Capture_raw_h_j | jrc-retail |
| c_transport | loaded_transport; empty_transport; idle_transport | 分开服务商归一化、实际事件活动及三层归属。对来源 e/模式m，记录实际服务商单位 U_m、同单位原实际活动分母 D_e，以及每 U_m 的归一化向量 z_e_j 或原始分子 N_source_e_j。归一化模式还原 N_source_e_j=z_e_j*D_e；原始模式保留 N_source_e_j。实际事件/路段 r 为 N_event_e_m_j=N_source_e_j*(A_r_m/D_e)，不得把原始及归一化向量相乘。载货 A_r_L=(gross_all_payload_r_kg/1000)*loaded_distance_r_km，单位t*km；每个实际货件毛重含其运输包装一次。本载货卡要求已证明的质量成比例服务商/实际kg限制容量适用证据；实际m3限制路线若无此证据，须在完整前新增匹配且经审核的容量活动卡，不得默认质量分配。载货货件份额 a_r_L_c=gross_payload_r_c_kg/gross_all_payload_r_kg。空载 A_r_E=actual_empty_distance_r_km，单位vehicle*km，a_r_E_c=(reserved_capacity_r_c_B*causal_empty_distance_r_c_km)/sum_all_c(reserved_capacity_r_c_B*causal_empty_distance_r_c_km)。有动力静止 A_r_I=actual_powered_idle_r_h，单位vehicle*h，a_r_I_c=(reserved_capacity_r_c_B*causal_idle_r_c_h)/sum_all_c(reserved_capacity_r_c_B*causal_idle_r_c_h)。B 为该空载/怠速路段唯一有证据的限制容量kg或m3预留单位；出发前冻结实际因果预留，含失败/未使用/空置预留。不得给空载/怠速复用载货载荷份额。三种完整分母均须已知且为正；tkm零不能抹去空载/怠速。货件内来源层 s_r_m_c_s=q_source_r_m_c_s_B/q_all_sources_r_m_c_B。载货B=kg，q为装载时实际同态实测来源载体总质量kg；空载/怠速B为该段限制预留单位，q为冻结的逐来源预留容量。全部实际来源组件、包装/资产及未知部分，按该相同单位计量/记录一次；分母覆盖完整货件预留/载体，非仅已知部分。原植物 W 身份及原参考kg不能被此当前载体/空间量替代。最终责任层 o_r_s_h 按阶段固定定义：原商品到零售收货门的入场运输对 RETAIL 使用 F_s*indicator(h=original_pool_s)，S入场仅留给另行声明的成功商品；原材料供应使用相同当前已更正 c_material 来源范围的 G_s_h/available_ref_s，不用当前废物kg；直接识别的后续零售保管/退回/废物事件使用 indicator(h=original_event_pool_s)，不受S/F/T/O制造责任状态影响。真实共用后续事件使用独立实测的逐来源 reserved_capacity_time_s_h/sum_all_h reserved_capacity_time_s_h，单位同为 B*时间，覆盖全部受益方/失败预留。阶段/责任人/来源量或分母未知则不完整，不能对已知份额重新归一化。非资产原责任分子 N_r_s_h_j=N_event_e_m_j*a_r_m_c*s_r_m_c_s*o_r_s_h。已证明服务商归属到货件的量仅跳过a；精确到原来源的量仅跳过a和s；只有已证明精确到原责任人/池/版本才跳过三层。每个跳过层须指明其对应数量/来源/接收范围，ID本身不是证据。资产A取得/维护/退役运输在 N_to_asset_A_j=sum N_event_e_m_j*a_r_m_c*s_r_m_c_A 停止，此处不乘生命周期f。该事件仅一次纳入匹配完整 V_A 运输阶段，由 a_asset 对全历史f及替换仅应用一次。此类资产阶段记录不得同时成为独立最终载货/空载/怠速前景负荷；完整服务商 V_A 已含该事件时仅保留该原来源。Load_h/Empty_h/Idle_h 仅分别对非资产 A_r_m*a*s*o 求和一次；资产运输仍在资产供应内。W发运制造与入场I互斥；I_F仍必需。全部实际失败/返程/部分处理运输仍计量，完整服务商包含证明仅消除已证明重叠的实际路段/模式/阶段。 | segment_ID; source_ID; mode_m; U_m; D_e; z_e_j; N_source_e_j; provider_vector_mode; N_event_e_m_j; A_r_m; gross_all_payload_r_kg; gross_payload_r_c_kg; loaded_distance_r_km; loaded_mass_proportional_eligibility; actual_empty_distance_r_km; actual_powered_idle_r_h; capacity_unit_B; capacity_eligibility; consignment_ID; reserved_capacity_r_c_B; causal_empty_distance_r_c_km; causal_idle_r_c_h; all_mode_reservation_denominator; a_r_m_c; q_source_r_m_c_s_B; q_all_sources_r_m_c_B; source_portion_ID; source_quantity_measurement_ID; s_r_m_c_s; owner_stage; F_s; original_pool_s; original_event_pool_s; G_s_h; m0_s; reserved_capacity_time_s_h; all_reserved_capacity_time_s; o_r_s_h; attribution_level; prior_attribution_quantity_scope; asset_ID; N_to_asset_A_j; V_A_freight_source_ID; original_owner; pool_ID; version; Q; available_ref_s; provider_stage_scope; provider_stage_ID; external_vector_ID; source_scope; stage_ID | Load_h; Empty_h; Idle_h; I_F; N_to_asset_A_j | jrc-retail |
| c_modules | all inventory rows | 保留来源身份/阶段/事件/资产/时段/属性/单位互斥，不能仅凭服务商ID不同。取得 F 发运 W及独立 I；套袋/纸箱原 W/I；全部具名资产完整对象向量，含完整BOM/维护/运输/报废；实际支付/网络/行政/存储及任何摄录服务；匹配载货/空载/怠速服务商；完整同态废物处理。每个外部归一化向量 z_e 以原实际分母 D_e 还原原分子 N_e=z_e*D_e；原始分子来源保持原始量。按固定 c_original/c_material/a_asset/c_digital/c_transport 和载体 U 规则归属一次，带原始来源/责任人/池/版本及明确归属层级。仅按实际匹配原子交换身份/属性/单位/介质展开为行键分子。RETAIL_j=(core_raw_j+sum 互斥已归属 external_N_e_j)/Q，仅合并相同兼容 j；不混加原始及归一化量、不混单位、不再加入第二份 F。core_raw 含全部已写实际分子，包括 failed_original 的 W_F 展开一次和电力；不能再经另一模块加入 W_F。RETAIL不含成功 W_S/I_S。定义仅商品背景 SUCCESS_GOODS_ONLY_j=(W_S_j+I_S_j)/Q，其中不含RETAIL服务。最终增广包为 RETAIL_PLUS_GOODS_j=RETAIL_j+SUCCESS_GOODS_ONLY_j。使用时仅可将RETAIL与该仅商品背景合并一次，或直接使用已增广的RETAIL_PLUS_GOODS包一次；不得再向增广包加入RETAIL。这些名称不产生第二次商品生产或零售事件。确切组件分解、服务商范围、处理、资本、输入向量分母或额外实际交换缺失时，须在声明完整前新增具体原子卡/协议并双语同步，不能由后续建模者自定。 | core_raw_j; z_e; D_e; N_e; source_ID; event_ID; asset_ID; property; unit; medium; attribution_level; original_owner; pool_ID; version; W_F; I_F; W_S; I_S; Q | RETAIL_j; SUCCESS_GOODS_ONLY_j; RETAIL_PLUS_GOODS_j | jrc-retail |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| q_identity | all inventory rows | 每个绑定UUID须有留存官方原始响应、相符精确SHA-256收据、观察状态、正式双语名称、实际类型/属性/单位/介质及来源范围匹配。未绑定身份须在数据集交换绑定前逐行解决；搜索结果或外部标签不能成为天工UUID。 | 官方直读证据及独立字段匹配。 |
| q_measure | all inventory rows | 原始记录包含时间/场址/池/来源/事件/操作员/仪器ID、实际单位、校准及不确定度。保留全部观察时段及原始替换记录。未知不等于0；本PCR任何数值因子/范围均非现场默认值或合规限值。 全部十二项必需限定信息须记录在数据集元数据、过程说明、参考流备注、产品描述或等效字段；任一缺失/未解决限定信息均阻止数据包完整。 | 校准证书、原始导出、完整期间账本及签署核对。；十二项限定信息至实际字段的证据图 |
| q_biology | co2_uptake; co2_release; o2_uptake; o2_release; h2o_uptake; h2o_release | 仪器一手资料支持气体交换物理原理，不证明 具体栽培品种速率或整个房间源模型。使用实测室外基本流前，必须独立科学验证实际整盆箱和室外可识别性/回收；库存残差不能替代。 | 完整植物/基质/盆纳入证据、方法/原始/校准/留出结果及不确定度、实际方向/介质审查。 |
| q_close | all inventory rows | 按 c_events/c_carriers 要求独立签署的数量及当前湿载体核对；观测减预测残差符号一致。确认缺失须明确列出，不是虚构废物交运。分别保留破坏性样品、状态变化及原 W 责任。 | 含实物/事件ID、状态变化实测和持续责任记录的数量/kg账本。 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_scope | all inventory rows | 拒绝错误品种/配置/渠道及未获证明的养护要求/设备不存在的适用性证据门。数据生产前完成全部相应原始协议和精确行链接。 | un-62212; rhs-care |
| v_q | all inventory rows | 要求最终 Q>0，全部已归属原始交换仅按相同 Q 归一化一次。全零产出池仍披露为无法归一化，不能删除失败队列。实物保管及 F 上游责任不能相互替代。 | jrc-retail |
| v_science | all inventory rows | 有限解析/计量检查及翻译对齐不批准方法学或现场科学。室外去向未知、服务商阶段缺证、残差未解释、数据集身份未绑定或资产历史不完整，均不能声明数据集完整。 | licor-custom |
| v_sync | all inventory rows | 两语同步全部强制支持规则、原始字段、计算输入、按过程限定的协议及实际受影响行ID，并正常重生投影。任何额外实际交换须在声明完整前新增；不得手改结构化产物。 | jrc-retail |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 确切接纳路线的增量RETAIL；SUCCESS_GOODS_ONLY是无RETAIL的仅商品背景；RETAIL_PLUS_GOODS是已增广包，不得再次加入RETAIL。 |
| allowed_use | 完成全部采集、科学及服务商展开后的来源绑定同质场址期间数据 |
| excluded_use | 全部花卉零售平均；植物制造替代；自动分类学/UUID/科学批准；带缺口的完整数据声明 |
| required_metadata | 必需限定信息；原来源/池/版本；边界门；Q；S/F/T/O；实际来源范围及模块分母 |
| required_quality_disclosure | 未绑定身份；现场及供应方缺口；科学验证/不确定度；全部残差；零Q队列；阶段去重及全部资产历史 |
| update_trigger | 实际SKU/BOM/状态/路线/养护/服务商变化、迟来退回、来源修正、资产寿命变化或新科学证据 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-62212 | official_guidance | UNSD CPC3.0 62212; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62212 | 仅0193/0196范围；2026-10-30检索 |
| un-622 | official_guidance | UNSD CPC3.0 622; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/622 | 专门窄品类及常见辅助路线；2026-10-30检索 |
| palm-product | official_guidance | The Palm Centre, Spathiphyllum Sweet Chico SPW-1; https://palmcentre.co.uk/products/indoor-plants/aroids/spathiphyllum-sweet-chico/ | 零售商一手13厘米原盆规格示例；非现场库存/BOM/LCI；排除矛盾Sweet Rocco段；2026-10-30检索 |
| palm-contact | official_guidance | The Palm Centre, Contact; https://palmcentre.co.uk/contact/ | 实体苗圃及独立网购联系方式；不声称该SKU门店成交；2026-10-30检索 |
| palm-instore | official_guidance | The Palm Centre, Items available in store only; https://palmcentre.co.uk/our-nursery/in-store-only/ | 大规格植物实体店辅助路线一手证据；确切目标SKU路线仍须现场证据；2026-11-01检索 |
| rhs-chico | extension_guidance | RHS, Spathiphyllum Sweet Chico; https://www.rhs.org.uk/plants/147540/spathiphyllum-sweet-chico/details | 活体栽培品种、散射光及浇水/施肥语境；非实测速率或固定现场条件；2026-10-30检索 |
| rhs-care | extension_guidance | RHS, How to grow peace lilies; https://www.rhs.org.uk/plants/peace-lilies/how-to-grow-peace-lilies | 浇水、排水、湿度及施肥适用性；非零生理或默认水因子；2026-10-30检索 |
| licor-custom | method_factor | LI-COR, Jason Hupp, Using Custom Chambers with the LI-6800 (2022); https://www.licor.com/support/LI-6800/topics/chamber-custom-note.html | 流通CO2/H2O原理、完整箱体设计、吸附/凝结/时延/精度风险；PCR来源至房间方法为须独立验证的明确作者设计，不是仪器商认可；2026-10-30检索 |
| sable-oxygen | method_factor | Sable Systems International, PA-10 Oxygen Analyzer; https://www.sablesys.com/wp-content/uploads/PA-10.pdf | 仅顺磁O2检测原理；须实际整盆验证/精度，不采用广告植物速率；2026-11-01检索 |
| jrc-retail | official_guidance | European Commission JRC, Best Environmental Management Practice in the Retail Trade Sector, EUR25998EN (2013); https://susproc.jrc.ec.europa.eu/activities/emas/documents/RetailTradeSector.pdf | 零售能源、水、运输、材料及废物过程完整性；无标杆清单默认值。分配/生命周期公式为通过前景证据实施的明确PCR设计。 |
| rhs-peace-lily-class | extension_guidance | RHS, How to grow peace lilies; https://www.rhs.org.uk/plants/peace-lilies/how-to-grow-peace-lilies; accessed 2026-12-01 | 植物属层面的园艺背景；实际品种、盆、养护和整盆/外界测量仍须对应具体来源；不提供气体交换速率或去除系数默认值。 |
