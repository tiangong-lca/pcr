---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-articles-of-clothing-articles-of-fur-and-clo-92c37d40
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 专门服装店全新未印花棉质圆领短袖T恤柜台零售

## 1. 范围与适用性

本PCR为单件明确配置上衣的增量实体柜台服务。适用窄路线、来源责任和全部具名支持方法均在以下可投影规则中规定。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-articles-of-clothing-articles-of-fur-and-clo-92c37d40 |
| classification_refs | CPC 3.0 62233; narrower; 衣物、毛皮制品和服装配饰的专门店零售贸易服务 |
| covered_products | 一件工厂全新完整未印花、棉质针织衣身、圆领短袖T恤的专门服装店柜台服务；颜色/尺码/品牌及实际结构定义g |
| excluded_products | 其他衣物结构/衣身纤维、毛皮/头饰/配饰；试穿/改制/洗涤/印花定制；批发/网购/配送 |
| representative_product | Fruit of the Loom ORIGINALT0610820白色M码仅为商业案例，不是强制品牌/尺码/颜色、完整纤维/整理/BOM、实际质量或LCI |
| production_route | 手工收货；折叠干燥货架展示；专门服装柜台；顾客自取；实际隔离退回处置 |
| market_state | 工厂全新完整棉标签上衣；不以名义纤维克重尺码换算质量LCI |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 未印花棉质圆领短袖T恤上衣的专门服装店单件柜台零售 |
| 数量要求 | 一次最终有效的原件单衣零售服务 |
| 性能要求 | 所声明g实际正确颜色、尺码体系及尺码、款式批次完整衣物及披露接受状态，合格柜台交付 |
| 使用寿命或周期 | 事先固定同质池截止及原始迟来修订历史 |
| reference_flow_link | service_out |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一件未印花棉质圆领短袖T恤上衣的专门服装店柜台零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际款式地区批次版本; 实际颜色和尺码标签的未印花完整棉质衣身上衣; 实际缝附标签及完整原包装BOM; 同原件直接衣物包装收货质量; 实体专门服装店柜台渠道; 完整期间无试穿无处理路线; 收货保管最终接受门槛; 池截止版本迟来修订; 总移动事件及独立S/F/T/O; 实际样品退回判废状态; 完整本征来源支持分母责任; 未验证身份及科学状态 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | service_out; failed_garment | 物品数量 | Item(s) | 一次完整单衣服务为一个Item(s)，不是箱套组分数；本征质量运输时间独立。 |
| normalization | 所有清单行 |  |  | 全部最终清单按每参考流且basis_kind reference_flow，只除最终Q一次；原始台账不预归一。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 门店收货处实际完整同质上衣及原包装 |
| starting_condition_role | 保管起点，F制造在供应商发货处且入场独立 |
| product_classification_scope | CPC 3.0 62233; narrower; 服装282组 |
| recursive_input_rule | 不递归零售服务；failed_garment为实际Product制造输入 |
| upstream_dataset_requirement | 实际完整原件W_i/BOM本征D及独立入场I_i；S仅另名GOODS |
| disclosure | 具名完整方法已定；实际提供方数量身份仍待采集核实 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope | 所有清单行 | 准入实体专门服装店有人柜台、顾客现场领取的工厂全新完整未印花棉质针织衣身圆领短袖T恤。颜色、尺码和品牌按实际g变化；核验实际衣身纤维及领口/线/标签/整理组分、针织/缝制/染色/整理路线、地区批次/版本、尺码体系、颜色、完整衣物及原运输包装BOM。一件衣物为一项参考，不是一箱/一包/一套。独立核实实际品类、库存与渠道，厂商目录不证明场址、批次、数量、LCI或密封状态。本类是282服装的较窄棉T恤子集，不含毛皮/头饰/配饰。排除其他衣身纤维/衣物结构、印花定制、试穿、改制、洗涤、批发、网上发运及配送。 | un-cpc-62233; fruit-original-t |
| class_scope | all inventory rows | 可复用类别为完整全新未印花棉质针织衣身圆领短袖T恤，在实体服装专门柜台干燥折叠货架/人工零售，不试穿。实际尺码/颜色/材料组分、染整和包装分别举证g，不设白色M码/型号门槛，不用标称克重换算整衣质量。 采集前按厂家/场址/地区、棉针织衣身组成及结构、领口/线/标签组分、针织/缝制/染色/整理路线、批次版本、实际颜色及尺码体系标签、完整原衣及包装BOM、同原件直接实测衣物和包装净重、储存及验收规格固定同质衣物配置g。要求棉纤维针织衣身；混纺衣身属另一材料路线，须经审查扩展，不能由棉标签案例推定等价。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62233; fruit-original-t |
| garment_route | 所有清单行 | 纳入手工收货计数标签目视尺码核查、折叠干燥货架展示、有人柜台自取、隔离及实际逆向事件。仅实际徒手开箱，无开箱工具、衣架、上身试穿、穿着演示或模特衣、改衣印花、洗涤干燥蒸汽熨烫、香氛及新增顾客包装。必须具备覆盖拒绝请求、闭店闲置临时共享区域的完整期间事件区域员工顾客接触证据；不得由厂家洗护标签推定缺席过程为零。打开或外部接触退货保持具体隔离商品身份，接受与S/F/T/O责任独立判断，不自动成为Waste/F；按全新重新入货须有实际未使用未处理及合格接受记录。已穿改洗衣物或接受仍有效S的消费后回收须先明确另立实际用途状态扩展，不能改称全新销售。 | fruit-original-t |
| facility_gate | 所有清单行 | 须证实直接共享房东租赁临时备用区域以及开闭店闲置维护区间内，所有服务区域均无供暖制冷（含购入及非制冷剂供热）、固定燃烧和制冷剂设备；未知不完整。实际照明、零售信息安防网络及具名记录仪仍纳入，不作为被排除的设备。仅电力运行不得声称已覆盖HVAC燃料制冷剂。无专用搬运车辆、纸票据、零售新增标签或载袋；实际数字票据及读取标签仍纳入。新增实际过程必须先有具名对齐卡协议及固定方法，方可完整。 | ghg-product |
| original_responsibility | failed_garment; service_out | RETAIL纳入收货至柜台逆向支持的增量活动，加失败F原件制造W_F及独立F入场I_F。每个original_ID当前恰属S最终有效成功、F终局零售失败或例行牺牲检验、T具名继续承担转移责任、O开放责任之一。W_i为供应商发货处实际完整上衣标签及独占原包装份额；实际提供方本征B_i/D_i与件数不同。W_F=sum_F(W_i)，N_F=count_F(original_ID)；仅N_F>0时failed_garment的N_F/Q活动展开W_F/N_F一次。完整原件证据证明N_F=0则不展开，绝不算0*(W_F/0)；F未知阻断完整性。成功S的W/I在增量RETAIL外，仅可在另名GOODS中加一次；T/O保留明确继续责任。厂家织物洗护包装认证零填埋声明不是实际衣重、来源组成份额、因子、实际箱件数或批准；不得以名义纤维质量拆环境向量。 | ghg-product |
| support_scope | 所有清单行 | 具名完整实体生命周期覆盖建筑固定装修及实际架柜灯收银摄像机行政机CPE录像机记录仪秤卷尺。必须采集每个实际型号BOM来源本征D及互斥阶段，不虚构已有完整提供方。建筑排除另列实体及相同阶段。完整实体制造安装、真实修理校准更换、资产货运及所见末端载体处理归capital_method；外部数字检验清洁提供方自身资本用电保留，只有证明完全相同本地来源阶段已含且独占分开后才排除。样品上衣W/I从检验向量排除，归failed_garment及F入场。实际本地电力从全部资本向量排除。全部地面清洁用品水污水工具人员货运处理归计量原始清洁作业，不得另列重复当前清洁数量。仅事先固定独立用途并记录原始活动的增量LCA研究仪器可排除，不得事后将常规零售检验改名。 | ghg-product |
| carrier_scope | garment_waste; package_waste; treatment_full_garment; treatment_full_package; treatment_partial_garment; treatment_partial_package | 废物须有实际判废、物理载体状态及接收方，不由退款打开隔离推定。garment_waste是含实际剩余缝附标签的完整衣物，不假定纯棉。package_waste是一只实际全部封口标签内衬共同保留的完整原始运输外箱，须有对实际组分的接收方签收接受；原来源组分及终局去向必须对账。不暗含脱离吊牌、下脚料、另分内包装、混合地面垃圾或其他新载体；实际拆分则完整前先新增具体双语卡协议。物理废物输出记录发运，处理负荷仅从按载体份额ID关联的实际处理输入展开，不能废物链接与服务输入重复。接收方完成状态未知或组分缺失保持不完整。 | ghg-product |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 上衣柜台零售 | required | 实际过程及签署发生缺席证据；未知不完整 | 上衣柜台零售 | Q |
| residual | 实际保留载体发运 | conditional | 实际过程及签署发生缺席证据；未知不完整 | 实际保留载体发运 | Q |
| capital | 具名完整实体生命周期 | required | 实际过程及签署发生缺席证据；未知不完整 | 具名完整实体生命周期 | Q |
| digital | 具名数字运行服务 | required | 实际过程及签署发生缺席证据；未知不完整 | 具名数字运行服务 | Q |
| cleaning | 原始地面清洁作业 | required | 实际过程及签署发生缺席证据；未知不完整 | 原始地面清洁作业 | Q |
| qa | 原始上衣检验作业 | conditional | 实际过程及签署发生缺席证据；未知不完整 | 原始上衣检验作业 | Q |
| freight | 实际分模式货运 | conditional | 实际过程及签署发生缺席证据；未知不完整 | 实际分模式货运 | Q |
| treatment | 实际完整部分载体处理 | conditional | 实际过程及签署发生缺席证据；未知不完整 | 实际完整部分载体处理 | Q |

### 过程：上衣柜台零售（`retail`）

#### 输入

##### 产品流

###### 门店供电表处的交流电（`electricity_in`）

实际手工收货、折叠库存展示、柜台、照明及本地零售信息/安防设备用电；门店计量来源排除完整外部支持来源已含用电。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: 3.6*E_h/Q MJ
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_power`
- 来源: ghg-product

###### 供应商发货处零售失败责任的完整原装未印花棉质圆领短袖T恤上衣（`failed_garment`）

每件当前F原件对应一份完整上衣来源，包括实际缝标、附着吊牌及守恒的原包装份额；仅N_F>0时展开W_F/N_F一次。

- 选定流: 供应商发货处零售失败责任的完整原装未印花棉质圆领短袖T恤上衣
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_F/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_goods`
- 来源: fruit-original-t

#### 输出

##### 产品流

###### 一件未印花棉质圆领短袖T恤上衣的专门服装店柜台零售服务（`service_out`）

一件最终合格交付且接受仍有效的独立上衣原件为一次服务，与货运批次及外箱数量独立。

- 选定流: 一件未印花棉质圆领短袖T恤上衣的专门服装店柜台零售服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: `fixed_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `method_formula`
- 采集协议: `cp_goods`
- 来源: ghg-product

###### 实际交回供应商的完整未改动未印花棉质衣身圆领短袖T恤上衣（`supplier_custody_out`）

真实交供应商总交接对(original_ID,event_ID)，与继续T/F/S/O背景及财务状态独立；此保管卫星不再表征新制造。

- 选定流: 实际交回供应商的完整未改动未印花棉质衣身圆领短袖T恤上衣
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_supplier_handover/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_goods`
- 来源: ghg-product

###### 实际向外部接收人交付但最终接受无效的完整未印花棉质衣身圆领短袖T恤上衣（`external_custody_out`）

最终分类接受无效的实际唯一物理交付对，含后续撤销但无新移动。保留实际接收人保管状态及独立W/I责任，不虚构零售商废物。

- 选定流: 实际向外部接收人交付但最终接受无效的完整未印花棉质衣身圆领短袖T恤上衣
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_external_invalid_handover/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_goods`
- 来源: ghg-product

### 过程：实际保留载体发运（`residual`）

#### 输出

##### 废物流

###### 实际剩余缝标和附着吊牌随附的废弃完整未印花棉质衣身圆领短袖T恤上衣（`garment_waste`）

仅实际判废的完整上衣载体，不包括全部退回或打开过的衣物；整载体发运与唯一已完整处理的入处理前份额分别计量。

- 选定流: 实际剩余缝标和附着吊牌随附的废弃完整未印花棉质衣身圆领短袖T恤上衣
- 流属性/单位: 质量 / kg
- 数量规则: D_garment_h/Q kg
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residual`
- 来源: ghg-product

###### 随封口件、标签及保留原内衬一起废弃的完整上衣原始运输外箱（`package_waste`）

开箱后作为完整实际物理载体保留的一只带原ID运输包装；必须具备整包装接收方接受证明及组分BOM。

- 选定流: 随封口件、标签及保留原内衬一起废弃的完整上衣原始运输外箱
- 流属性/单位: 质量 / kg
- 数量规则: D_package_h/Q kg
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residual`
- 来源: ghg-product

### 过程：具名完整实体生命周期（`capital`）

#### 输入

##### 产品流

###### 所服务服装门店完整建筑围护及固定装修生命周期（`building_life`）

一件实际同型号同BOM实体，含制造安装、真实维护校准更换、资产货运和实际末端载体处理；capital_method固定独立来源分母及寿命暴露。

- 选定流: 所服务服装门店完整建筑围护及固定装修生命周期
- 流属性/单位: 面积 / m2
- 数量规则: A_building_h/Q m2
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: ghg-product

###### 完整折叠服装存储展示架生命周期（`shelf_life`）

一件实际同型号同BOM实体，含制造安装、真实维护校准更换、资产货运和实际末端载体处理；capital_method固定独立来源分母及寿命暴露。

- 选定流: 完整折叠服装存储展示架生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_shelf_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: ghg-product

###### 完整有人服务服装柜台生命周期（`counter_life`）

一件实际同型号同BOM实体，含制造安装、真实维护校准更换、资产货运和实际末端载体处理；capital_method固定独立来源分母及寿命暴露。

- 选定流: 完整有人服务服装柜台生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_counter_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: ghg-product

###### 完整门店照明灯具生命周期（`lighting_life`）

一件实际同型号同BOM实体，含制造安装、真实维护校准更换、资产货运和实际末端载体处理；capital_method固定独立来源分母及寿命暴露。

- 选定流: 完整门店照明灯具生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_lighting_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: ghg-product

###### 完整收银及标签核对终端生命周期（`checkout_life`）

一件实际同型号同BOM实体，含制造安装、真实维护校准更换、资产货运和实际末端载体处理；capital_method固定独立来源分母及寿命暴露。

- 选定流: 完整收银及标签核对终端生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_checkout_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: ghg-product

###### 完整零售安防摄像机生命周期（`camera_life`）

一件实际同型号同BOM实体，含制造安装、真实维护校准更换、资产货运和实际末端载体处理；capital_method固定独立来源分母及寿命暴露。

- 选定流: 完整零售安防摄像机生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_camera_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: ghg-product

###### 完整门店行政计算机生命周期（`admin_device_life`）

一件实际同型号同BOM实体，含制造安装、真实维护校准更换、资产货运和实际末端载体处理；capital_method固定独立来源分母及寿命暴露。

- 选定流: 完整门店行政计算机生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_admin_device_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: ghg-product

###### 完整门店网络用户端设备生命周期（`cpe_life`）

一件实际同型号同BOM实体，含制造安装、真实维护校准更换、资产货运和实际末端载体处理；capital_method固定独立来源分母及寿命暴露。

- 选定流: 完整门店网络用户端设备生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_cpe_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: ghg-product

###### 含实际存储介质的完整安防录像机生命周期（`nvr_life`）

一件实际同型号同BOM实体，含制造安装、真实维护校准更换、资产货运和实际末端载体处理；capital_method固定独立来源分母及寿命暴露。

- 选定流: 含实际存储介质的完整安防录像机生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_nvr_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: ghg-product

###### 完整实体温湿度记录仪生命周期（`logger_life`）

一件实际同型号同BOM实体，含制造安装、真实维护校准更换、资产货运和实际末端载体处理；capital_method固定独立来源分母及寿命暴露。

- 选定流: 完整实体温湿度记录仪生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_logger_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: ghg-product

###### 完整门店发运收货秤生命周期（`balance_life`）

一件实际同型号同BOM实体，含制造安装、真实维护校准更换、资产货运和实际末端载体处理；capital_method固定独立来源分母及寿命暴露。

- 选定流: 完整门店发运收货秤生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_balance_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: ghg-product

###### 完整门店上衣和几何测量卷尺生命周期（`tape_life`）

一件实际同型号同BOM实体，含制造安装、真实维护校准更换、资产货运和实际末端载体处理；capital_method固定独立来源分母及寿命暴露。

- 选定流: 完整门店上衣和几何测量卷尺生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_tape_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: ghg-product

###### 完整可重复使用上衣废物收集容器生命周期（`collection_container_life`）

用于保留衣物包装称量的实际tare_container_ID，完整含容器体盖内衬标签BOM、制造安装、真实清洁校准修理更换、容器货运及末端载体处理；排除原厂运输外箱。

- 选定流: 完整可重复使用上衣废物收集容器生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_collection_container_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: ghg-product

### 过程：具名数字运行服务（`digital`）

#### 输入

##### 产品流

###### 实际门店互联网连接服务（`network_in`）

原始连接区间唯一计数，含闲置与失败；共享区间按预留端点连接秒数分配。

- 选定流: 实际门店互联网连接服务
- 流属性/单位: 时间 / h
- 数量规则: n_network_h/Q h
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_digital`
- 来源: ghg-product

###### 实际执行的收银库存记录后台处理服务（`backend_in`）

实际执行处理及失败未用的预留处理，与互联网接入区分。

- 选定流: 实际执行的收银库存记录后台处理服务
- 流属性/单位: 时间 / h
- 数量规则: n_backend_h/Q h
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_digital`
- 来源: ghg-product

###### 实际支付授权尝试服务（`payment_in`）

每次真实授权尝试有唯一ID；篮内品项处理份额和为一，保留失败及重复尝试。

- 选定流: 实际支付授权尝试服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: n_payment_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_digital`
- 来源: ghg-product

###### 实际执行的零售行政处理服务（`admin_in`）

实际逐来源行政处理，包括失败和闭店期间工作。

- 选定流: 实际执行的零售行政处理服务
- 流属性/单位: 时间 / h
- 数量规则: n_admin_h/Q h
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_digital`
- 来源: ghg-product

###### 实际零售安防图像帧采集制作服务（`capture_in`）

实际不同frame_ID，冻结互斥视野受益者足迹图，独立计量原始逐帧提供方向量。

- 选定流: 实际零售安防图像帧采集制作服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: n_capture_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_digital`
- 来源: ghg-product

###### 实际安防图像存储字节时间服务（`storage_in`）

独立计量原始字节和保留区间；沿用原采集受益者图，不按后续销售重分配。

- 选定流: 实际安防图像存储字节时间服务
- 流属性/单位: 数据量时间 / GB*h
- 数量规则: n_storage_h/Q GB*h
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_digital`
- 来源: ghg-product

### 过程：原始地面清洁作业（`cleaning`）

#### 输入

##### 产品流

###### 按原始预留表面计量的服装店地面清洁合同服务（`cleaning_in`）

以实际原始正值预约预留表面为基准，保留全部执行、失败、取消及未用预留资源；完成面积仅为结果质量核对。

- 选定流: 按原始预留表面计量的服装店地面清洁合同服务
- 流属性/单位: 面积 / m2
- 数量规则: R_clean_h/Q m2
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_cleaning`
- 来源: ghg-product

### 过程：原始上衣检验作业（`qa`）

#### 输入

##### 产品流

###### 实际执行的原始上衣检验实验室作业服务（`qa_in`）

一项实际原始约定检验作业，含完整执行尝试及样品载体历史；不假定成功结果系数。

- 选定流: 实际执行的原始上衣检验实验室作业服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: n_qa_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_qa`
- 来源: ghg-product

### 过程：实际分模式货运（`freight`）

#### 输入

##### 产品流

###### 实际载货道路货运服务（`freight_loaded`）

计量F入场和实际逆向及零售支持运输的对应模式活动；资产或作业货运先归资产作业分子，不得再次列于此。

- 选定流: 实际载货道路货运服务
- 流属性/单位: 质量距离 / t*km
- 数量规则: T_loaded_h/Q t*km
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_freight`
- 来源: ghg-product

###### 实际因本货运需求发生的空车道路行驶服务（`freight_empty`）

计量F入场和实际逆向及零售支持运输的对应模式活动；资产或作业货运先归资产作业分子，不得再次列于此。

- 选定流: 实际因本货运需求发生的空车道路行驶服务
- 流属性/单位: 距离 / vehicle*km
- 数量规则: T_empty_h/Q vehicle*km
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_freight`
- 来源: ghg-product

###### 实际通电或发动机运行的道路车辆静止怠速服务（`freight_idle`）

计量F入场和实际逆向及零售支持运输的对应模式活动；资产或作业货运先归资产作业分子，不得再次列于此。

- 选定流: 实际通电或发动机运行的道路车辆静止怠速服务
- 流属性/单位: 时间 / vehicle*h
- 数量规则: T_idle_h/Q vehicle*h
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_freight`
- 来源: ghg-product

### 过程：实际完整部分载体处理（`treatment`）

#### 输入

##### 产品流

###### 废弃完整带标签未印花棉质衣身圆领短袖T恤上衣的实际完整处理服务（`treatment_full_garment`）

本卡一类实际物理载体状态的完整处理，匹配自身真实接收方合同本征向量及唯一原始入处理前份额。

- 选定流: 废弃完整带标签未印花棉质衣身圆领短袖T恤上衣的实际完整处理服务
- 流属性/单位: 质量 / kg
- 数量规则: U_garment_h/Q kg
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_treatment`
- 来源: ghg-product

###### 废弃完整带标签未印花棉质衣身圆领短袖T恤上衣的实际失败部分搬运处理服务（`treatment_partial_garment`）

本类同载体实际搬运部分阶段时间，含失败拒收退回资源及自身实际阶段向量。

- 选定流: 废弃完整带标签未印花棉质衣身圆领短袖T恤上衣的实际失败部分搬运处理服务
- 流属性/单位: 时间 / h
- 数量规则: H_partial_garment_h/Q h
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_treatment`
- 来源: ghg-product

###### 废弃完整原始上衣运输包装的实际完整处理服务（`treatment_full_package`）

本卡一类实际物理载体状态的完整处理，匹配自身真实接收方合同本征向量及唯一原始入处理前份额。

- 选定流: 废弃完整原始上衣运输包装的实际完整处理服务
- 流属性/单位: 质量 / kg
- 数量规则: U_package_h/Q kg
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_treatment`
- 来源: ghg-product

###### 废弃完整原始上衣运输包装的实际失败部分搬运处理服务（`treatment_partial_package`）

本类同载体实际搬运部分阶段时间，含失败拒收退回资源及自身实际阶段向量。

- 选定流: 废弃完整原始上衣运输包装的实际失败部分搬运处理服务
- 流属性/单位: 时间 / h
- 数量规则: H_partial_package_h/Q h
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_treatment`
- 来源: ghg-product

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| shared_sources | electricity_in; network_in; backend_in; payment_in; admin_in; capture_in; storage_in | 计量来源区间事件保留互斥直接分表q_direct_h与正值共享q_shared：q_h=q_direct_h+q_shared*d_h/d_all，d_all=sum_all_h(d_h)>0且完整有限已知。证明仅直接或共享缺席不算比例，未知不等于缺席。已有FINAL_OWNER分配保留原责任池版本证明和实际数量，不重复分配。来源受益者集合含失败闲置闭店未用预留及零销售池；未知未解差额不完整，不重归一隐藏。设施固定用电按实际服务水平地板m2*区间h；本地设备运行和闲置按冻结实体设备预留秒，不把面积秒相加。网络连接h按端点预留连接秒；后台行政处理h和支付尝试按唯一实际事件内逐品项处理秒，含失败未用处理预留。每类来源分子只拆一次并核对父量，维度不得混合。 | ghg-product |
| capital_method | 所有清单行 | 对每个实际资产a型号BOM，安装本征D_a为完整建筑地板m2或完整实体件数；独立提供方参考D_provider_a>0且单位相同。V_a_x=(D_a/D_provider_a)*B_a_x；若已有实际完整实例原始V_a_x则直接保留，不再乘。卡a的A_a_h=D_a*f_a_h；提供方向量V_a_x/D_a只展开为f_a_h*V_a_x一次。f_a_h=e_a_h/L_a，分子实测暴露，分母独立证实完整预期寿命且单位相同。建筑几何为内墙面以内实际服务水平地板多边形，扣实测孔柱楼梯井，含家具下方；架为逐层实测可用水平架面多边形，扣立柱孔洞；柜为实测水平工作面，扣立面地板。用具名校准卷尺测顶点；预留面元时间互斥。其e=sum(eligible_reserved_m2_h*interval_h)，涵盖每个受益者及闲置未用。其他设备含秤卷尺使用唯一实体设备h，按全部受益者设备预留秒分配，不按读数次数。记录仪单个实体设备h按所服务区域并集面积只分一次，不按温湿通道重复。预期L及最终E_all在全历史使用相同几何设备单位。终局f=e_actual_h/sum_all_history_h(e_actual_h)。每次寿命向量几何修订均替换每个原池旧记录，delta=f_new*V_new-f_old*V_old；累计预期份额<=1，未知差额不完整，绝不末期兜底。完整生命周期的独立修理货运末端来源先归该资产，再适用同一寿命份额一次。实际拆除载体是所接收拆除材料，不在接收方假定完整建筑。 最终全历史暴露和必须已知有限正值，零或未知不能豁免寿命归属。 collection_container_life为另具名实际皮重保留容器，含完整体盖内衬标签及所见全部组分来源阶段。排除原外箱及清洁实验室货运已包含的同容器阶段，组合前须精确来源证明。使用下述container_exposure，不用普通设备秒模式。真实维护清洁水污水电力货运处理先归其生命周期分子，不再重复当前地面清洁或零售来源。 | ghg-product |
| transport_method | freight_loaded; freight_empty; freight_idle | 实际载货t*km、空车vehicle*km和运行静止怠速vehicleh分别计量，并与各原提供方B_s_x/D_s区分（D_s>0为真实本征参考）。对每个来源→托运批→事件→原用途责任人层，正值未分配共享数量使用完整同模式驱动比例：载货为实际约束载荷单位kg或m3乘观测路段km；空车为出发前冻结的因果预留同单位容量乘实际空驶km，含失败未用预留；怠速为预留约束容量乘实测运行静止h。按实际约束容量证据固定资格，不能事后挑方便质量。每个下层均保留同模式及相应实测预留路线时间，不改用当前载体质量或任意普通事件时长。优先直接测量分割；已确实分配SOURCE/CONSIGNMENT/EVENT/FINAL_OWNER范围从其实际已分配本征数量出发，仅跳过有证据已用层，其他层保留。最终事件归原用途责任池版本；后续S/F/T/O仅选择原商品W/I，不重写历史逆向事件图。最终实际活动乘B_s_x/D_s一次。F入场含实际F原件载货空车怠速责任，与发货W独立；供应商T退回保留运输与继续W/I。支持作业资产货运先归其分子，再用作业寿命规则一次，并排除零售货运卡。覆盖分母未知不完整；载货tkm模块不能无精确阶段证据暗含真实空车怠速。 | ghg-product |
| treatment_method | garment_waste; package_waste; treatment_full_garment; treatment_full_package; treatment_partial_garment; treatment_partial_package | 保留实际发运净kg的D、独立称量原始入处理前kg的R、唯一同原件入处理前最终确实完整处理份额U。完整处理本征U_h在每个共享来源载体责任层均仅使用已完成U；分母为所有实际完整处理受益者同单位完整U，不用含未完拒收份额的R或D。实际部分搬运时间H_partial保留失败退回中止资源。共享同阶段部分资源在每个来源载体责任层均按实测portion_kg*actual_residence_s；优先实测直接分割，已归终责数量保留真实范围不重复乘。部分尝试不能套完整成功向量。每个提供方实际执行阶段有独立正值本征D及匹配B/D，失败作业不用完整成功预估。处理货运资产先按transport_method/capital_method形成实际阶段分子，再不得重复目标责任份额。核对来源接收份额ID、退回kg、状态变化、完未完库存和全部资源。份额完成未知缺失或新载体须补全后使用。废物发运输出不得在这些关联服务向量之外再次表征处理，不假定回收信用。 portion_kg为treatment_quantity定义的同物理份额阶段状态独立实测驻留时间加权均值，portion_kg*actual_residence_s等于完整分段实测质量驻留积分。每个下层保留相同积分及实际质量变化谱系覆盖，不以收货快照或闭合残差替代。g_owner仅在原责任层一次，实际已归责任活动不再乘。 | ghg-product |
| bounded_jobs | cleaning_in; qa_in | 完整实际清洁检验原始合同只有具备原合同、完整BOM阶段本征D、全部实际执行失败中止取消未用资源及独立全向量守恒时才保留单项实体服务。每个有类型原始来源阶段份额x互斥分为JOB未分配及实际精确FINAL_OWNER：B_job_all_x=B_job_unassigned_x+sum_all_h(B_exact_h_x)。原作业D_job>0时，B_job_h_x=(q_job_h/D_job)*B_job_unassigned_x+B_exact_h_x。FINAL_OWNER从含责任池版本证明的实际本征贡献出发，不能只省略系数却用全来源；不再乘作业本征D目标寿命份额。q/D仅适用JOB剩余。直接图不算共享比例；正值共享必须完整有限已知同单位图。清洁q为原始正值预约预留水平表面m2，冻结互斥受益者多边形；D为全部原预留面含失败未用，不是完成面积。检验q为实际唯一原始作业数，由直接原件合同归属，或按共享作业内实测受益者预留处理秒含失败未用分配（完整同单位分母），不用成功结果数。物理货运处理资产先按其固定控制方法，不能以普通作业秒覆盖。合同来源阶段覆盖未知则未验证，不虚构提供方。 service_type=qa时D_job=qa_original_native_job_count>0，是独立证实覆盖全部责任人的完整原合同作业本征计数。须原计数记录范围及完整全部责任图证明qa_original_native_job_count=sum_all_owners(direct_job_count_owner)+shared_job_count。direct_job_count仅为目标h实际已归直接数；shared_job_count为尚未分配原作业数，与全部责任人直接集合互斥。其他直接责任人绝不进入目标q_job_h。目标q_job_h可0而独立原D_job仍正，B_exact_h_x保留实际已证贡献且不乘q/D直接加；尝试重试不造新原作业。这些检验本征字段对真实清洁作业为NOT_APPLICABLE，不填0或unknown；适用未知仍不完整。 | ghg-product |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_garment; service_out; supplier_custody_out; external_custody_out | 原件衣物保管来源台账 | original_ID; event_ID; final_valid; responsibility; opening; receipts; customer_returns; internal_in; reentry_from_held; gross_customer_handovers; supplier_returns; internal_out; condemned; to_QA; confirmed_missing; observed_goods_close; W_i; I_i; acceptance_event_ID; revocation_ID; financial_only; pool_ID; version; supplier_handover_event_ID; external_recipient_ID; external_custody_state; externally_retained; customer_handover_event_ID; final_event_acceptance; physical_event_class; source_mode; D_supplier; B_supplier_i; original_BOM; source_package_ID; source_package_BOM; source_package_vector; source_package_count; reserved_original_count_h; all_reserved_original_count; supplier_garment_net_kg; supplier_package_net_kg; source_stage_ID; package_component_ID; count_open_k; count_received_k; count_returned_k; count_handed_to_customer_k; count_supplier_out_k; count_dispatch_k; count_confirmed_missing_k; count_observed_close_k; component_state_event_ID; n_package_i; all_package_original_count; package_original_owner_map_ID; article_ID; size_label; colour; actual_dimensions_cm; label_record_ID; lot; region; manufacturer_revision; supplier_record_ID; specialized_store_proof_ID; no_tryon_route_ID; original_tag_ID; original_sewn_label_ID; observed_condition; supplier_original_weight_proof_ID; balance_asset_ID; tape_asset_ID | 收货逐件计数并实物核实际标签款式颜色尺码体系及尺码、完整袖身领缝标吊牌、实际原包装及供应商同原件直接实称衣物整包净重记录和校准链接。用实际卷尺尺寸只核批次尺码，不把任何标称尺码标签当质量。取得供应商完整原向量本征参考及精确互斥原包装组分模式。每个真实保管事件按原件事件ID记录，匹配内部转移ID；状态编辑不造移动。独立查实际退回用途使用处理、接收接受及原S/F/T/O。按goods_ledger核件数，original_source核原来源计数BOM；记录完整期间无试穿无处理路线和真实专门店渠道。不允许样本估重。 供应商同原件上衣净kg与完整原包装净kg分别采集，各带独立原称重记录校准链接；均不是衣物加包装毛重或目录估计。 | Item(s): 实际不同衣物原件数及真实保管事件、包装和组分数量，不是ID; original_ID/event_ID/source_package_ID: 无物理单位标识; cm: actual_dimensions_cm; kg: supplier_garment_net_kg与supplier_package_net_kg分别采集; D_supplier: Item(s); B_supplier_i/source_package_vector: exchange_unit_x; UTC; ratio | 每次收货交付退回状态截止及原来源修订 | 全池全部原历史，含失败闲置零销售及迟来修订 | 实际门店供应商柜台接收方 | 每参考流 | 原始不可变记录；校准时钟证据；全部来源受益者独立对账 |
| cp_power | retail | electricity_in | 电表功率区间台账 | meter_ID; mode; opening_kWh; closing_kWh; reset_correction_kWh; reset_ID; replacement_ID; interval_start; interval_end; mean_active_W; delta_seconds; parent_includes_ID; source_ID; q_direct_h; q_shared; d_h; d_all; Q; meter_calibration_ID; clock_calibration_ID; served_floor_m2; reserved_device_seconds; source_component; overlap_proof_ID | 区间边界实读期初末表数并记复位更换；或导出原校准有功平均W时间记录，两模式互斥。查实电路边界及包含互斥子表。逐固定运行和闲置互斥来源冻结全部受益者地板设备预留，按shared_sources一次。保留开闭店闲置区间，不用铭牌洗护周期电量。 | kWh; W; s; m2; MJ; ratio | 每个表记录区间复位更换校准及图修订 | 全池全部原历史，含失败闲置零销售及迟来修订 | 全部实际服务门店电路和受益者 | 每参考流 | 原始不可变记录；校准时钟证据；全部来源受益者独立对账 |
| cp_capital | capital | building_life; shelf_life; counter_life; lighting_life; checkout_life; camera_life; admin_device_life; cpe_life; nvr_life; logger_life; balance_life; tape_life; collection_container_life | 实际资产寿命来源台账 | asset_ID; asset_model; asset_BOM; D_a; D_provider_a; B_a_x; V_a_x; native_unit; source_stage_ID; polygon_outer_m2; void_polygon_m2; reserved_surface_m2_h; interval_h; start_UTC; end_UTC; direct_device_h; shared_device_h; reserved_device_seconds_h; all_reserved_device_seconds; beneficiary_union_m2; all_served_union_m2; e_a_h; L_a; all_history_e; old_f; old_V; owner_ID; pool_ID; version; Q; asset_type; vertices_m; surface_ID; level_ID; reservation_ID; geometry_revision; logger_zone_ID; channel_ID; channel_overlap_proof_ID; expected_lifetime_proof_ID; terminal_carrier_ID; terminal_carrier_state; included_stage_ID; excluded_stage_ID; calibration_ID; clock_calibration_ID; tare_container_ID; direct_container_h; container_reservation_ID; shared_status; shared_zero_proof_ID | 盘点每个具名实体型号完整BOM、实际安装本征量及独立提供方B/D。用实际校准卷尺测建筑架柜多边形和扣除孔洞顶点，逐层逐工作面ID。记录原时间预留及互斥全部受益者表面设备区间，含闲置设置失败校准。一个实体记录仪测服务区足迹并集时间并冻结单一受益者面积图，同步温湿通道共用该设备h。记完整预期寿命证据及全部历史实测暴露、真实修理货运末端阶段；资产货运处理先用物理方法。比对整包BOM阶段与另列实体排精确重叠，保留全历史替换版本。 记录实际仅直接或共享状态及签署shared_zero_proof_ID。证明共享为零的普通设备记录仪区间用e_a_h=direct_device_h，不求缺席驱动比例；仅正共享区间要求完整正值对应驱动。状态未知不完整，D/L全历史Q义务保留。 | m: vertices_m; m2: D_a/polygon_outer_m2/void_polygon_m2/reserved_surface_m2_h; Item(s): D_a; m2*h: e_a_h/L_a/all_history_e; device*h: e_a_h/L_a/all_history_e; s: reserved_device_seconds_h/all_reserved_device_seconds; ratio: old_f; B_a_x/V_a_x/old_V: exchange_unit_x; D_provider_a: native_unit; UTC; container*h: direct_container_h/e_a_h/L_a/all_history_e | 每个实际资产预留修理校准退役寿命向量修订 | 全池全部原历史，含失败闲置零销售及迟来修订 | 各实际资产全部历史受益者 | 每参考流 | 原始不可变记录；校准时钟证据；全部来源受益者独立对账 |
| cp_digital | digital | network_in; backend_in; payment_in; admin_in; capture_in; storage_in | 原始数字来源事件台账 | digital_source_ID; service_type; interval_ID; connection_h; event_ID; processing_h; line_seconds_h; all_line_seconds; q_direct_h; q_shared; d_h; d_all; frame_ID; frame_count; beneficiary_union_m2; all_FOV_union_m2; bytes_j; retention_h_j; capture_owner_share_j; provider_B_x; provider_D; provider_native_unit; assigned_activity; attribution_level; included_layers; owner_ID; pool_ID; version; Q; endpoint_ID; reserved_endpoint_seconds; frame_timestamp; FOV_polygon_ID; FOV_vertices_m; FOV_revision; capture_source_ID; storage_source_ID; byte_register_open; byte_register_close; clock_calibration_ID; full_scope_proof_ID; overlap_stage_ID; interval_start_UTC; interval_end_UTC; retention_start_UTC; retention_end_UTC; deletion_UTC; original_reservation_ID; line_start_UTC; line_end_UTC | 逐具名服务导出实际来源本征活动区间、原执行失败预留记录和提供方B/D。唯一授权处理事件保留真实原篮内品项处理秒及完整和。每个不同采集帧记时间戳及实测互斥FOV多边形受益者并集和冻结来源图；实际产帧数与提供方参考帧数一致。存储独立记录实际字节及保留起终删除，沿原采集责任图；采集存储来源阶段互斥。网络端点预留含失败空闲区间。保留实际已分配数量及已用层证据，不替换全来源数量。 | h: connection_h/processing_h; s: line_seconds_h/all_line_seconds/reserved_endpoint_seconds; Item(s): 实际不同授权尝试数及实际frame_count; event_ID/frame_ID: 无物理单位标识; m/m2: FOV_vertices_m/beneficiary_union_m2/all_FOV_union_m2; bytes: bytes_j; h: retention_h_j; GB*h: n_storage_h; provider_D/assigned_activity: provider_native_unit; provider_B_x: exchange_unit_x; ratio; UTC | 每个原区间授权处理尝试帧存储生命周期及图修订 | 全池全部原历史，含失败闲置零销售及迟来修订 | 实际本地端点远程提供方及全部原受益者 | 每参考流 | 原始不可变记录；校准时钟证据；全部来源受益者独立对账 |
| cp_cleaning | cleaning | cleaning_in | 原始清洁预留作业台账 | job_ID; service_type; contract_ID; source_stage_portion_ID; source_extent; source_native_activity; source_native_D; source_B_x; source_exchange_unit; R_clean_direct_h; R_clean_shared; reserved_surface_h; all_reserved_surface; total_m2; worked_m2; completed_m2; direct_job_count; shared_job_count; reserved_processing_seconds_h; all_reserved_processing_seconds; attempt_ID; executed_stage; result_status; B_job_all_x; B_job_unassigned_x; B_exact_h_x; assigned_activity; attribution_level; included_layers; owner_ID; pool_ID; version; Q; reservation_freeze_ID; reserved_polygon_vertices_m; source_proof_ID; complete_BOM; carrier_state; attempt_start; attempt_end; independent_all_source_x; transport_record_ID; treatment_record_ID; capital_record_ID; native_unit; field_applicability; not_applicable_evidence_ID; applicable_field_status; qa_original_native_job_count; qa_original_native_count_record_ID; qa_original_contract_scope_ID; qa_original_job_ID; qa_all_owner_count_map_ID; qa_owner_ID; direct_job_count_owner; qa_count_map_completeness_proof_ID; qa_direct_shared_disjoint_proof_ID | 真实预约时测绘冻结完整互斥预留地面多边形和正值原作业面积；记原合同BOM及全部实际执行取消失败未用预留阶段。采集完整来源向量内实际用品水整污水工具人员外部出行末端载体及其原本征活动B/D；不猜提供方不按完成面积默认。固定JOB和精确FINAL_OWNER来源阶段份额范围并独立核全来源向量。货运处理资产在作业分配前用控制方法，保留真实已分配范围原证明。 仅按job_quantity求本实际唯一job_ID/service_type。清洁m2族与检验计数预留处理秒族有条件适用；另一族按原合同service_type证据记NOT_APPLICABLE，不测不求不填0或unknown。适用数据未知不完整。先形成每个作业局部q_job_h及向量，再把局部清洁R_clean_job_h或检验n_qa_job_h求和成全池活动，绝不全池活动逐原作业展开。 仅检验适用的本征字段使用独立实际原qa_original_native_count_record_ID/qa_original_contract_scope_ID及qa_all_owner_count_map_ID。逐实际原作业及每个责任人直接计数、原未分配共享数记录，并有互斥完整性证明，核qa_original_native_job_count=sum_all_owners(direct_job_count_owner)+shared_job_count。direct_job_count仅为目标h已归数量，不是全来源直接数。即使目标q_job_h=0，D_job仍为独立qa_original_native_job_count>0；实际已证B_exact_h_x仍直接保留。尝试重试结果不造新本征作业。清洁分支这些检验本征记录字段有证据记NOT_APPLICABLE，不测不求不填0或unknown；适用缺失仍不完整。 | m: reserved_polygon_vertices_m; m2: R_clean_direct_h/R_clean_shared/reserved_surface_h/all_reserved_surface/total_m2/worked_m2/completed_m2; UTC: attempt_start/attempt_end; source_native_activity/source_native_D: native_unit; source_B_x/B_job_all_x/B_job_unassigned_x/B_exact_h_x: source_exchange_unit; ratio; UTC; 仅service_type=qa适用，否则NOT_APPLICABLE: Item(s) qa_original_native_job_count/direct_job_count_owner; qa_original_job_ID/qa_owner_ID/qa_all_owner_count_map_ID/qa_original_native_count_record_ID/qa_original_contract_scope_ID/qa_count_map_completeness_proof_ID/qa_direct_shared_disjoint_proof_ID: 无物理单位标识 | 每个原预约尝试阶段取消修订 | 全池全部原历史，含失败闲置零销售及迟来修订 | 实际整项清洁作业及全部受益者 | 每参考流 | 原始不可变记录；校准时钟证据；全部来源受益者独立对账 |
| cp_qa | qa | qa_in | 原始检验作业样品台账 | job_ID; service_type; contract_ID; source_stage_portion_ID; source_extent; source_native_activity; source_native_D; source_B_x; source_exchange_unit; R_clean_direct_h; R_clean_shared; reserved_surface_h; all_reserved_surface; total_m2; worked_m2; completed_m2; direct_job_count; shared_job_count; reserved_processing_seconds_h; all_reserved_processing_seconds; attempt_ID; executed_stage; result_status; B_job_all_x; B_job_unassigned_x; B_exact_h_x; assigned_activity; attribution_level; included_layers; owner_ID; pool_ID; version; Q; reservation_freeze_ID; reserved_polygon_vertices_m; source_proof_ID; complete_BOM; carrier_state; attempt_start; attempt_end; independent_all_source_x; transport_record_ID; treatment_record_ID; capital_record_ID; sample_original_ID; sample_frame_ID; selected_original_ID; selection_count; random_seed_record; sample_dispatch_ID; sample_dispatch_kg; sample_return_ID; sample_return_kg; sample_final_fate_ID; routine_purpose_ID; native_unit; field_applicability; not_applicable_evidence_ID; applicable_field_status; qa_original_native_job_count; qa_original_native_count_record_ID; qa_original_contract_scope_ID; qa_original_job_ID; qa_all_owner_count_map_ID; qa_owner_ID; direct_job_count_owner; qa_count_map_completeness_proof_ID; qa_direct_shared_disjoint_proof_ID | 结果前声明实际例行检验用途、原作业范围全部尝试。现场目视尺码检验用具名本地资产电力。实际独立实验室上衣作业保留完整原合同本征作业数参考及全部执行失败中止无结果阶段资源，与成功结果独立。整衣牺牲使用事先冻结同质原件ID框架及记录ID种子数量的不放回简单随机选择；为一个F原件，不估其他衣物质量。追每次样品真实发运退回保留判废去向，QA向量排原衣W/I。精确责任阶段按bounded_jobs保留实际贡献。 仅按job_quantity求本实际唯一job_ID/service_type。清洁m2族与检验计数预留处理秒族有条件适用；另一族按原合同service_type证据记NOT_APPLICABLE，不测不求不填0或unknown。适用数据未知不完整。先形成每个作业局部q_job_h及向量，再把局部清洁R_clean_job_h或检验n_qa_job_h求和成全池活动，绝不全池活动逐原作业展开。 仅检验适用的本征字段使用独立实际原qa_original_native_count_record_ID/qa_original_contract_scope_ID及qa_all_owner_count_map_ID。逐实际原作业及每个责任人直接计数、原未分配共享数记录，并有互斥完整性证明，核qa_original_native_job_count=sum_all_owners(direct_job_count_owner)+shared_job_count。direct_job_count仅为目标h已归数量，不是全来源直接数。即使目标q_job_h=0，D_job仍为独立qa_original_native_job_count>0；实际已证B_exact_h_x仍直接保留。尝试重试结果不造新本征作业。清洁分支这些检验本征记录字段有证据记NOT_APPLICABLE，不测不求不填0或unknown；适用缺失仍不完整。 | Item(s): direct_job_count/shared_job_count/selection_count; sample_original_ID/selected_original_ID: 无物理单位标识; s: reserved_processing_seconds_h/all_reserved_processing_seconds; UTC: attempt_start/attempt_end; kg: sample_dispatch_kg/sample_return_kg; source_native_activity/source_native_D: native_unit; source_B_x/B_job_all_x/B_job_unassigned_x/B_exact_h_x: source_exchange_unit; ratio; UTC; 仅service_type=qa适用，否则NOT_APPLICABLE: Item(s) qa_original_native_job_count/direct_job_count_owner; qa_original_job_ID/qa_owner_ID/qa_all_owner_count_map_ID/qa_original_native_count_record_ID/qa_original_contract_scope_ID/qa_count_map_completeness_proof_ID/qa_direct_shared_disjoint_proof_ID: 无物理单位标识 | 每次已声明作业尝试样品移动结果状态修订 | 全池全部原历史，含失败闲置零销售及迟来修订 | 实际门店及真实检验实验室样品接收方 | 每参考流 | 原始不可变记录；校准时钟证据；全部来源受益者独立对账 |
| cp_freight | freight | freight_loaded; freight_empty; freight_idle | 实际模式路线预留台账 | transport_source_ID; mode; segment_ID; vehicle_count; payload_t; segment_km; empty_km; idle_h; binding_capacity_unit; binding_capacity_proof_ID; binding_payload; frozen_reserved_capacity; reservation_ID; freeze_time; a_source; a_direct_child; a_shared_parent; driver_child; all_driver_mode; consignment_ID; transport_event_ID; original_purpose_ID; assigned_activity; attribution_level; included_layers; provider_B_x; provider_D; native_activity_unit; owner_ID; pool_ID; version; Q; start_UTC; end_UTC; route_GPS_ID; payload_weighing_ID; reserved_capacity_map_ID; included_stage_proof_ID; independent_source_total; calibration_ID; clock_calibration_ID; payload_gross_kg; payload_tare_kg; loaded_unit_ID; length_m; width_m; height_m; envelope_m3; occupied_envelope_map_ID | 读取实际行程路段GPS距离、装载毛重、皮重与载荷、运行怠速起终、车辆数、原提供方单位及出发前冻结全部预留。证明实际行程由质量或体积何者约束。来源托运事件原责任层采集完整同模式驱动记录含失败未用；仅实际正值共享量要求已知正分母。记实际提供方已归范围数量和精确已用层，不能只删份额却用全来源。保留实际失败退回重复行程供应商转移，即使Q或载荷为零。 | t: payload_t; kg/m3: binding_payload/frozen_reserved_capacity; km: segment_km/empty_km; h: idle_h; t*km/vehicle*km/vehicle*h: a_source/a_direct_child/a_shared_parent/assigned_activity; kg*km/m3*km/kg*h/m3*h: driver_child/all_driver_mode; provider_D: native_activity_unit; provider_B_x: exchange_unit_x; ratio; UTC; kg: payload_gross_kg/payload_tare_kg; m: length_m/width_m/height_m; m3: envelope_m3 | 每个实际来源行程路段预留怠速事件修订 | 全池全部原历史，含失败闲置零销售及迟来修订 | 实际承运托运批及全部原用途责任人 | 每参考流 | 原始不可变记录；校准时钟证据；全部来源受益者独立对账 |
| cp_residual | residual | garment_waste; package_waste | 实际保留载体发运台账 | carrier_ID; portion_ID; original_ID; source_package_ID; dispatch_ID; dispatch_gross_kg; dispatch_tare_kg; dispatch_net_kg; owner_map_ID; held_open; condemned_net_kg; QA_return_kg; waste_return_kg; other_actual_held_in_kg; measured_state_change_kg; held_to_QA_kg; held_sample_exit_kg; held_to_goods_kg; confirmed_held_missing_kg; observed_held_close; retained_portion_ID; start_gross_kg; start_tare_kg; start_net_kg; end_gross_kg; end_tare_kg; end_net_kg; state_start_UTC; state_end_UTC; event_free_proof_ID; scale_calibration_ID; clock_calibration_ID; Q; n_package_target; all_package_original_count; package_original_owner_map_ID; discard_decision_ID; receiver_acceptance_ID; actual_carrier_BOM; physical_state; scale_ID; tare_container_ID; actual_garment_count; waste_return_event_ID; sample_event_ID; endpoint_pair_ID; endpoint_no_event_proof_ID; endpoint_pair_overlap_audit_ID; retained_portion_coverage_ID; tare_scope_ID; tare_object_BOM; actual_carrier_constituent_record_ID; tare_asset_stage_proof_ID | 实际判废发运时计原件组分，用具名校准秤独立称每个同状态完整载体毛重及其容器皮重；记唯一载体份额发运ID和接收方组分状态签署接受。从原来源保留库存真实去向核完整包装组分，不用目录箱数。商品至保留内部转移独立于出口；真实退回废物和实验室样品路径不造第二发运。保留载体状态实际变化时独立起终称相同无事件份额毛重、皮重和净重并带时间证明校准，独立汇总变化再核观测期末，不由闭合反算。脱离拆分新载体必须具体扩展才完整。 每个合格端点对独立称相同保留物理份额及实际外部重复使用称量容器平台。起终毛重皮重分别记录，净重分别毛减皮，仅按carrier_quantity累计完整互斥无事件端点对的观测终净减初净。核整个配对期间无实际新增移除采样转移或未解事件，保留完整份额区间重叠覆盖审计。不把抽样小份额外推全部保留库存。衣物标签及原外箱所含原内包装为载体组分，绝非皮重；实际完整collection_container_life或秤集成平台BOM阶段仍一次保留。 | kg: dispatch_gross_kg/dispatch_tare_kg/dispatch_net_kg/held_open/condemned_net_kg/QA_return_kg/waste_return_kg/other_actual_held_in_kg/measured_state_change_kg/held_to_QA_kg/held_sample_exit_kg/held_to_goods_kg/confirmed_held_missing_kg/observed_held_close/start_gross_kg/start_tare_kg/start_net_kg/end_gross_kg/end_tare_kg/end_net_kg; Item(s): actual_garment_count; UTC; Item(s): n_package_target/all_package_original_count | 每次库存判废样品退回发运状态端点截止 | 全池全部原历史，含失败闲置零销售及迟来修订 | 实际门店保留商品包装废物及真实接收方 | 每参考流 | 原始不可变记录；校准时钟证据；全部来源受益者独立对账 |
| cp_treatment | treatment | treatment_full_garment; treatment_full_package; treatment_partial_garment; treatment_partial_package | 原始接收份额阶段台账 | receiver_ID; carrier_ID; portion_ID; pre_intake_portion_ID; pre_intake_portion_kg; receiver_gross_kg; receiver_tare_kg; complete_status; completed_portion_ID; completed_U_all_kg; completed_U_target_kg; stage_ID; stageh; portion_kg; actual_residence_s; partial_driver_child; partial_driver_all; direct_activity; shared_activity; actual_assigned_activity; attribution_level; included_layers; provider_B_x; provider_D; native_unit; owner_ID; pool_ID; version; Q; original_dispatch_ID; receiver_intake_UTC; completion_UTC; returned_kg; unfinished_kg; stage_start_UTC; stage_end_UTC; complete_contract_ID; constituent_state_proof_ID; weighing_calibration_ID; independent_all_U_kg; independent_all_partial_h; transport_record_ID; capital_record_ID; carrier_class; original_ID; n_package_target; all_package_original_count; package_original_owner_map_ID; g_owner; stage_mass_segment_ID; mass_mode; segment_start_UTC; segment_end_UTC; segment_mean_gross_kg; segment_mean_tare_kg; segment_mean_net_kg; mass_sample_ID; mass_sample_timestamp_UTC; mass_sample_gross_kg; mass_sample_tare_kg; mass_sample_net_kg; mass_configured_cadence_s; mass_cadence_effective_start; mass_cadence_effective_end; mass_gap_start_UTC; mass_gap_end_UTC; mass_gap_coverage_status; mass_sensor_ID; mass_calibration_ID; mass_clock_ID; mass_clock_calibration_ID; mass_response_qualification_ID; mass_change_event_ID; mass_change_timestamp_UTC; independently_measured_added_kg; independently_measured_removed_kg; original_portion_lineage_ID; portion_state_ID | 独立称接收方入处理前毛重、皮重和净重，逐原份额追全部完成拒收未完退回变状态尝试。核原合同接受实际载体全部组分状态及实际完整执行阶段；唯一完整处理原入处理前份额只计一次，不以接收kg当成功。逐分配层采集全部实际部分搬运阶段时钟与匹配份额质量停留，含失败。保留真实本征已分配范围原提供方B/D，全部受益者U与部分驱动分开；实际货运资产先按其方法再形成阶段向量。 对每个实际同物理份额阶段状态，导出每条原质量样本及可追溯完整区间传感器积分毛重皮重净重均值、原分段起终时钟及配置间隔生效区间。按treatment_quantity互斥RAW_GROSS或ALREADY_NET模式，实际变化质量皮重不固定为收货值。每次增减状态份额阶段间隔转换均分段，保留独立实测变化及原谱系。采实际质量时钟校准及对所见变化的独立响应间隔资格。记每个缺口覆盖，均值资格不足或变化未覆盖为不完整，不插值、不用收货质量或库存残差替代；g_owner仅一次。 | kg: pre_intake_portion_kg/receiver_gross_kg/receiver_tare_kg/completed_U_all_kg/completed_U_target_kg/portion_kg/returned_kg/unfinished_kg; h: stageh; s: actual_residence_s; kg*s: partial_driver_child/partial_driver_all; direct_activity/shared_activity/actual_assigned_activity/provider_D: native_unit; provider_B_x: exchange_unit_x; ratio; UTC; Item(s): n_package_target/all_package_original_count; ratio: g_owner; kg: segment_mean_gross_kg/segment_mean_tare_kg/segment_mean_net_kg/mass_sample_gross_kg/mass_sample_tare_kg/mass_sample_net_kg/independently_measured_added_kg/independently_measured_removed_kg; s: mass_configured_cadence_s; UTC: segment_start_UTC/segment_end_UTC/mass_sample_timestamp_UTC/mass_cadence_effective_start/mass_cadence_effective_end/mass_gap_start_UTC/mass_gap_end_UTC/mass_change_timestamp_UTC; kg*s: partial_mass_residence_kg_s; portion_kg: kg，阶段驻留时间加权均值 | 按事先独立合格配置间隔采每条实际原质量样本；每个完整连续积分均值区间；每次质量份额状态阶段间隔变化缺口校准及处理尝试 | 全池全部原历史，含失败闲置零销售及迟来修订 | 实际接收方及完整来源载体原责任链 | 每参考流 | 原始不可变记录；校准时钟证据；全部来源受益者独立对账 |
| cp_complete_retail | retail | electricity_in; failed_garment; service_out; supplier_custody_out; external_custody_out | 原始有类型模块汇总视图 | C_x; z_m_x; D_m; B_m_x; module_ID; source_stage_ID; attribution_level; included_layers; owner_ID; pool_ID; version; Q; full_stage_BOM; module_original_D; actual_scope_proof_ID; source_extent; source_portion_ID; independent_source_total_x; source_native_activity; native_unit; exchange_unit_x; module_mode | 本单过程视图读取同一不可变原模块来源阶段份额记录一次。保留实际本征量B/D、原始或归一模式、精确已归范围责任池版本及重叠证明；仅剩余层适用complete_vector及物理控制方法。按相同交换属性单位对全部已归份额独立核原来源向量。本视图不新造测量归一。 | source_native_activity/module_original_D/D_m: native_unit; C_x/B_m_x/independent_source_total_x: exchange_unit_x; z_m_x: exchange_unit_x / native_unit(D_m); Q: Item(s); ratio | 每个原模块来源阶段修订 | 全池全部原历史，含失败闲置零销售及迟来修订 | 该过程原始来源及全部受益者 | 每参考流 | 原始不可变记录；校准时钟证据；全部来源受益者独立对账 |
| cp_complete_capital | capital | building_life; shelf_life; counter_life; lighting_life; checkout_life; camera_life; admin_device_life; cpe_life; nvr_life; logger_life; balance_life; tape_life; collection_container_life | 原始有类型模块汇总视图 | C_x; z_m_x; D_m; B_m_x; module_ID; source_stage_ID; attribution_level; included_layers; owner_ID; pool_ID; version; Q; full_stage_BOM; module_original_D; actual_scope_proof_ID; source_extent; source_portion_ID; independent_source_total_x; source_native_activity; native_unit; exchange_unit_x; module_mode | 本单过程视图读取同一不可变原模块来源阶段份额记录一次。保留实际本征量B/D、原始或归一模式、精确已归范围责任池版本及重叠证明；仅剩余层适用complete_vector及物理控制方法。按相同交换属性单位对全部已归份额独立核原来源向量。本视图不新造测量归一。 | source_native_activity/module_original_D/D_m: native_unit; C_x/B_m_x/independent_source_total_x: exchange_unit_x; z_m_x: exchange_unit_x / native_unit(D_m); Q: Item(s); ratio | 每个原模块来源阶段修订 | 全池全部原历史，含失败闲置零销售及迟来修订 | 该过程原始来源及全部受益者 | 每参考流 | 原始不可变记录；校准时钟证据；全部来源受益者独立对账 |
| cp_complete_digital | digital | network_in; backend_in; payment_in; admin_in; capture_in; storage_in | 原始有类型模块汇总视图 | C_x; z_m_x; D_m; B_m_x; module_ID; source_stage_ID; attribution_level; included_layers; owner_ID; pool_ID; version; Q; full_stage_BOM; module_original_D; actual_scope_proof_ID; source_extent; source_portion_ID; independent_source_total_x; source_native_activity; native_unit; exchange_unit_x; module_mode | 本单过程视图读取同一不可变原模块来源阶段份额记录一次。保留实际本征量B/D、原始或归一模式、精确已归范围责任池版本及重叠证明；仅剩余层适用complete_vector及物理控制方法。按相同交换属性单位对全部已归份额独立核原来源向量。本视图不新造测量归一。 | source_native_activity/module_original_D/D_m: native_unit; C_x/B_m_x/independent_source_total_x: exchange_unit_x; z_m_x: exchange_unit_x / native_unit(D_m); Q: Item(s); ratio | 每个原模块来源阶段修订 | 全池全部原历史，含失败闲置零销售及迟来修订 | 该过程原始来源及全部受益者 | 每参考流 | 原始不可变记录；校准时钟证据；全部来源受益者独立对账 |
| cp_complete_cleaning | cleaning | cleaning_in | 原始有类型模块汇总视图 | C_x; z_m_x; D_m; B_m_x; module_ID; source_stage_ID; attribution_level; included_layers; owner_ID; pool_ID; version; Q; full_stage_BOM; module_original_D; actual_scope_proof_ID; source_extent; source_portion_ID; independent_source_total_x; source_native_activity; native_unit; exchange_unit_x; module_mode | 本单过程视图读取同一不可变原模块来源阶段份额记录一次。保留实际本征量B/D、原始或归一模式、精确已归范围责任池版本及重叠证明；仅剩余层适用complete_vector及物理控制方法。按相同交换属性单位对全部已归份额独立核原来源向量。本视图不新造测量归一。 | source_native_activity/module_original_D/D_m: native_unit; C_x/B_m_x/independent_source_total_x: exchange_unit_x; z_m_x: exchange_unit_x / native_unit(D_m); Q: Item(s); ratio | 每个原模块来源阶段修订 | 全池全部原历史，含失败闲置零销售及迟来修订 | 该过程原始来源及全部受益者 | 每参考流 | 原始不可变记录；校准时钟证据；全部来源受益者独立对账 |
| cp_complete_qa | qa | qa_in | 原始有类型模块汇总视图 | C_x; z_m_x; D_m; B_m_x; module_ID; source_stage_ID; attribution_level; included_layers; owner_ID; pool_ID; version; Q; full_stage_BOM; module_original_D; actual_scope_proof_ID; source_extent; source_portion_ID; independent_source_total_x; source_native_activity; native_unit; exchange_unit_x; module_mode | 本单过程视图读取同一不可变原模块来源阶段份额记录一次。保留实际本征量B/D、原始或归一模式、精确已归范围责任池版本及重叠证明；仅剩余层适用complete_vector及物理控制方法。按相同交换属性单位对全部已归份额独立核原来源向量。本视图不新造测量归一。 | source_native_activity/module_original_D/D_m: native_unit; C_x/B_m_x/independent_source_total_x: exchange_unit_x; z_m_x: exchange_unit_x / native_unit(D_m); Q: Item(s); ratio | 每个原模块来源阶段修订 | 全池全部原历史，含失败闲置零销售及迟来修订 | 该过程原始来源及全部受益者 | 每参考流 | 原始不可变记录；校准时钟证据；全部来源受益者独立对账 |
| cp_complete_freight | freight | freight_loaded; freight_empty; freight_idle | 原始有类型模块汇总视图 | C_x; z_m_x; D_m; B_m_x; module_ID; source_stage_ID; attribution_level; included_layers; owner_ID; pool_ID; version; Q; full_stage_BOM; module_original_D; actual_scope_proof_ID; source_extent; source_portion_ID; independent_source_total_x; source_native_activity; native_unit; exchange_unit_x; module_mode | 本单过程视图读取同一不可变原模块来源阶段份额记录一次。保留实际本征量B/D、原始或归一模式、精确已归范围责任池版本及重叠证明；仅剩余层适用complete_vector及物理控制方法。按相同交换属性单位对全部已归份额独立核原来源向量。本视图不新造测量归一。 | source_native_activity/module_original_D/D_m: native_unit; C_x/B_m_x/independent_source_total_x: exchange_unit_x; z_m_x: exchange_unit_x / native_unit(D_m); Q: Item(s); ratio | 每个原模块来源阶段修订 | 全池全部原历史，含失败闲置零销售及迟来修订 | 该过程原始来源及全部受益者 | 每参考流 | 原始不可变记录；校准时钟证据；全部来源受益者独立对账 |
| cp_complete_residual | residual | garment_waste; package_waste | 原始有类型模块汇总视图 | C_x; z_m_x; D_m; B_m_x; module_ID; source_stage_ID; attribution_level; included_layers; owner_ID; pool_ID; version; Q; full_stage_BOM; module_original_D; actual_scope_proof_ID; source_extent; source_portion_ID; independent_source_total_x; source_native_activity; native_unit; exchange_unit_x; module_mode | 本单过程视图读取同一不可变原模块来源阶段份额记录一次。保留实际本征量B/D、原始或归一模式、精确已归范围责任池版本及重叠证明；仅剩余层适用complete_vector及物理控制方法。按相同交换属性单位对全部已归份额独立核原来源向量。本视图不新造测量归一。 | source_native_activity/module_original_D/D_m: native_unit; C_x/B_m_x/independent_source_total_x: exchange_unit_x; z_m_x: exchange_unit_x / native_unit(D_m); Q: Item(s); ratio | 每个原模块来源阶段修订 | 全池全部原历史，含失败闲置零销售及迟来修订 | 该过程原始来源及全部受益者 | 每参考流 | 原始不可变记录；校准时钟证据；全部来源受益者独立对账 |
| cp_complete_treatment | treatment | treatment_full_garment; treatment_full_package; treatment_partial_garment; treatment_partial_package | 原始有类型模块汇总视图 | C_x; z_m_x; D_m; B_m_x; module_ID; source_stage_ID; attribution_level; included_layers; owner_ID; pool_ID; version; Q; full_stage_BOM; module_original_D; actual_scope_proof_ID; source_extent; source_portion_ID; independent_source_total_x; source_native_activity; native_unit; exchange_unit_x; module_mode | 本单过程视图读取同一不可变原模块来源阶段份额记录一次。保留实际本征量B/D、原始或归一模式、精确已归范围责任池版本及重叠证明；仅剩余层适用complete_vector及物理控制方法。按相同交换属性单位对全部已归份额独立核原来源向量。本视图不新造测量归一。 | source_native_activity/module_original_D/D_m: native_unit; C_x/B_m_x/independent_source_total_x: exchange_unit_x; z_m_x: exchange_unit_x / native_unit(D_m); Q: Item(s); ratio | 每个原模块来源阶段修订 | 全池全部原历史，含失败闲置零销售及迟来修订 | 该过程原始来源及全部受益者 | 每参考流 | 原始不可变记录；校准时钟证据；全部来源受益者独立对账 |
| cp_route | retail | electricity_in; failed_garment; service_out | 完整期间路线环境条件台账 | zone_ID; logger_ID; climate_record_ID; timestamp_UTC; temperature_C; RH_percent; cadence_s; effective_start; effective_end; gap_start; gap_end; gap_coverage; clock_calibration_ID; sensor_calibration_ID; response_qualification_ID; actual_condition_source_ID; actual_limit; actual_limit_unit; actual_limit_time_basis; no_numerical_limit_evidence_ID; route_event_ID; no_tryon_proof_ID; no_treatment_proof_ID; absent_plant_proof_ID; access_record_ID; owner_map_ID; pool_ID; version | 按实际批次标签接受条件来源及独立合格记录仪响应，事先固定采样间隔布局，导出全部服务门店区域每条原始实际温湿记录，保留时间戳、间隔空缺变化及校准。无数值来源限值则披露真实无数值事实和观测，不取洗护温度默认。完整期间覆盖收货储存展示退回隔离及开闭店闲置维护共享备用区间的无试穿、无衣物加工，以及无供暖制冷、固定燃烧和制冷剂设备的证据；实际照明、零售信息安防网络及记录仪仍纳入。空缺条件路线未知不完整，不插值为零。实际记录仪生命周期仅logger_life一次。 | C: temperature_C; %: RH_percent; s: cadence_s; UTC: timestamp_UTC/effective_start/effective_end/gap_start/gap_end; actual_limit: actual_limit_unit; actual_limit_time_basis: 原条件适用依据，例如瞬时或期间平均，不是单位除数 | 每条合格间隔原环境样本事件空缺来源路线修订 | 全池全部原历史，含失败闲置零销售及迟来修订 | 全部实际服务区域及原受益者 | 每参考流 | 原始不可变记录；校准时钟证据；全部来源受益者独立对账 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| goods_ledger | service_out; failed_garment; supplier_custody_out; external_custody_out | Q=截止时final_valid=1的不同original_ID数；N_F=当前F的不同original_ID数。一件原件退回再售全程至多一次最终有效服务；真实重复交付保留不同(original_ID,event_ID)，不另算服务。Goods_pred_close=opening+receipts+customer_returns+internal_in+reentry_from_held-gross_customer_handovers-supplier_returns-internal_out-condemned-to_QA-confirmed_missing。Goods_residual=observed_goods_close-Goods_pred_close（正值为观测多出，负值未解短缺），不能回填强迫闭合。判废检验转入仅是商品至保留样品库存内部转移，之后废物发运不再扣商品。当前接受与物理保管独立；撤销只改接受不造移动，纯财务更改保留有效接受。原件单一S/F/T/O选择W_F/I_F，保留T/O继续责任；全部失败零销售同配置池保留。Q=0不可归一。迟来变化替换原分子分母去向并记原版本差额。 N_supplier_handover计真实交供应商(original_ID,event_ID)唯一对；N_external_invalid_handover计最终接受无效的顾客总交付唯一对，含外部保留接收人状态。状态更正替换原事件分类，不造新移动。供应商物理交接独立于当前S/F/T/O。两张具名保管卫星输出不带新制造处理提供方；实际W/I仍仅按original_source/original_responsibility一次，实际逆向货运仍纳入。接受仍有效的外部保留原件为S，不是无效接受输出。 | original_ID; event_ID; final_valid; responsibility; opening; receipts; customer_returns; internal_in; reentry_from_held; gross_customer_handovers; supplier_returns; internal_out; condemned; to_QA; confirmed_missing; observed_goods_close; W_i; I_i; acceptance_event_ID; revocation_ID; financial_only; pool_ID; version; supplier_handover_event_ID; external_recipient_ID; external_custody_state; externally_retained; customer_handover_event_ID; final_event_acceptance; physical_event_class | Q; N_F; W_F; I_F; Goods_pred_close; Goods_residual; N_supplier_handover; N_external_invalid_handover | ghg-product |
| original_source | failed_garment | 对每个原件i，互斥WHOLE_BUNDLE模式W_i=(1/D_supplier)*B_supplier_i使用核实完整原装衣物及原包装份额；ORIGINAL_PLUS_PACK模式用仅衣物向量，加独立提供的原包装组分向量，按每个来源包装实际原件预留件数归属一次，不能按质量拆环境向量。实际D_supplier件数、B_supplier_i/BOM、包装原件预留计数收货记录须对每个来源及全部S/F/T/O原件守恒。完整实际缝附标签BOM随上衣，除非有实际脱离的具名来源状态扩展。供应商同原件独立实称衣物和完整包装记录建立原始收货参考质量，不用名义克重乘纸样面积或样本平均。发货W排除独立入场I；若包含则须精确独占阶段分离，否则不完整。 每个来源运输包装仅含此同质配置衣物，实际原件数实物清点，不用目录120。对包装来源组分k，count_pred_close_k=count_open_k+count_received_k+count_returned_k-count_handed_to_customer_k-count_supplier_out_k-count_dispatch_k-count_confirmed_missing_k；residual=count_observed_close_k-count_pred_close_k。保留原库存去向事件ID，状态替换不并计新旧。原包装向量按实际同原件衣物件数n_package_i/all_package_original_count一次分配且完整核来源件数；已归具体原件包装向量保留实际贡献。包装废物责任按实际收货原件计数图冻结，不按后续销售F或当前湿包装重。实际外箱组分移动与整来源W/I责任分开。 | original_ID; source_mode; D_supplier; B_supplier_i; original_BOM; source_package_ID; source_package_BOM; source_package_vector; source_package_count; reserved_original_count_h; all_reserved_original_count; supplier_garment_net_kg; supplier_package_net_kg; source_stage_ID; W_i; I_i; package_component_ID; count_open_k; count_received_k; count_returned_k; count_handed_to_customer_k; count_supplier_out_k; count_dispatch_k; count_confirmed_missing_k; count_observed_close_k; component_state_event_ID; n_package_i; all_package_original_count; package_original_owner_map_ID | W_i; W_F; I_F; count_pred_close_k; package_component_residual | ghg-product |
| power_quantity | electricity_in | 互斥表寄存器模式E_source_kWh=sum(closing_kWh-opening_kWh+reset_correction_kWh)，覆盖实际表区间；互斥记录仪模式E_source_kWh=sum(mean_active_W*delta_seconds)/3600000，不再次时间积分。只有父表真实包含精确来源阶段子表时才扣；独立互斥表不扣。按shared_sources将实际直接共享来源分配得E_h，electricity=3.6*E_h/Q MJ。 | meter_ID; mode; opening_kWh; closing_kWh; reset_correction_kWh; reset_ID; replacement_ID; interval_start; interval_end; mean_active_W; delta_seconds; parent_includes_ID; source_ID; q_direct_h; q_shared; d_h; d_all; Q | E_source_kWh; E_h | ghg-product |
| capital_quantity | building_life; shelf_life; counter_life; lighting_life; checkout_life; camera_life; admin_device_life; cpe_life; nvr_life; logger_life; balance_life; tape_life; collection_container_life | 每个原型号来源独立适用capital_method。Surface_area_m2=polygon_outer_m2-sum(void_polygon_m2)；建筑架柜e_a_h=sum(reserved_surface_m2_h*interval_h)。实体设备区间device_h=(end_UTC-start_UTC)/3600；仅正值共享区间e_a_h=direct_device_h+shared_device_h*reserved_device_seconds_h/all_reserved_device_seconds。记录仪e为直接设备h加正值共享实体设备h*beneficiary_union_m2/all_served_union_m2，每个互斥区域时间一次；通道不重复设备h或面积。A_a_h=D_a*e_a_h/L_a；退役按实际全历史暴露与原向量替换每个原记录。每卡仅纳入一种实际同型号BOM本征参考范围，同型号实体实例分别识别。实际新增异型号须在完整前有具体对齐卡协议，不能在此卡求和不同型号活动。 对纳入的asset_type k（building、shelf、counter、lighting、checkout、camera、admin_device、cpe、nvr、logger、balance、tape），A_k_h=sum(类型k实际同型号实例的D_a*f_a_h)为对应卡分子，不求和不同本征单位或异型号范围。以下输出逐一列明卡变量。 实际tare_container_ID=asset_ID使用container_exposure：纳入保留称量容器在每个互斥实体容器区间有一个事先固定的独占受益者预留，含闲置设置核查失败及空容器预留。记录container_reservation_ID、原责任池版本及start_UTC/end_UTC；container_h=(end_UTC-start_UTC)/3600，e_a_h=sum(direct_container_h)，direct_container_h为该受益者预留的container_h。本窄支持路线不含同时共享，实际共享须在完整前有具体固定对齐扩展，不得假称独占。预期L_a及最终all_history_e均用全历史每个独占受益者预留的相同实体容器h，并完整覆盖日历退役。A_collection_container_h=sum(D_a*e_a_h/L_a)，capital_method含每个全历史向量寿命替换仅一次。 每个普通设备区间有shared_zero_proof_ID证明shared_device_h=0时，e_a_h=direct_device_h，不求all_reserved_device_seconds比例。只有实际shared_device_h>0才求direct_device_h+shared_device_h*reserved_device_seconds_h/all_reserved_device_seconds，且all_reserved_device_seconds完整已知有限正值。每个记录仪区间证明shared_device_h=0时，e_a_h=direct_device_h，不求面积比例；只有shared_device_h>0才加shared_device_h*beneficiary_union_m2/all_served_union_m2，且all_served_union_m2完整已知有限正值。共享状态覆盖未知不完整，不是零。有限正值本征D_a/D_provider_a、L_a、最终all_history_e及Q义务仍必须。 | asset_ID; asset_model; asset_BOM; D_a; D_provider_a; B_a_x; V_a_x; native_unit; source_stage_ID; polygon_outer_m2; void_polygon_m2; reserved_surface_m2_h; interval_h; start_UTC; end_UTC; direct_device_h; shared_device_h; reserved_device_seconds_h; all_reserved_device_seconds; beneficiary_union_m2; all_served_union_m2; e_a_h; L_a; all_history_e; old_f; old_V; owner_ID; pool_ID; version; Q; tare_container_ID; direct_container_h; container_reservation_ID; shared_status; shared_zero_proof_ID | A_building_h; A_shelf_h; A_counter_h; A_lighting_h; A_checkout_h; A_camera_h; A_admin_device_h; A_cpe_h; A_nvr_h; A_logger_h; A_balance_h; A_tape_h; f_a_h; V_a_x; lifetime_delta_x; A_collection_container_h | ghg-product |
| digital_quantity | network_in; backend_in; payment_in; admin_in; capture_in; storage_in | n_network_h按shared_sources累计实际唯一连接h；n_backend_h/n_admin_h累计实际执行预留原始处理h，按唯一事件逐品项秒份额；n_payment_h累计唯一授权尝试乘篮内实际品项处理秒份额。n_capture_h=sum(实际不同frame_ID数*原冻结FOV beneficiary_union_m2/all_FOV_union_m2)，直接独占帧不算比例。采集提供方D为实际帧数，B/D独立，无成功图像默认。n_storage_h=sum(bytes_j/1000000000*retention_h_j*capture_owner_share_j)，原采集责任固定。GB=10^9bytes，GiB=2^30bytes；实测提供方GB*h分母匹配，不偷换单位。精确FINAL_OWNER数量保留实际本征活动并仅跳过有证据已用层。提供方自身远程用电资本保留，本地相同来源排除须精确阶段证明。每个最终n/Q仅展开自身匹配实际本征B/D一次。 | digital_source_ID; service_type; interval_ID; connection_h; event_ID; processing_h; line_seconds_h; all_line_seconds; q_direct_h; q_shared; d_h; d_all; frame_ID; frame_count; beneficiary_union_m2; all_FOV_union_m2; bytes_j; retention_h_j; capture_owner_share_j; provider_B_x; provider_D; provider_native_unit; assigned_activity; attribution_level; included_layers; owner_ID; pool_ID; version; Q | n_network_h; n_backend_h; n_admin_h; n_payment_h; n_capture_h; n_storage_h | ghg-product |
| job_quantity | cleaning_in; qa_in | 只对实际原始唯一job_ID的service_type分支求值。service_type=cleaning时，R_clean_direct_h/R_clean_shared/reserved_surface_h/all_reserved_surface/total_m2/worked_m2/completed_m2均为该作业局部实测m2；证明仅直接且R_clean_shared=0时R_clean_job_h=R_clean_direct_h，不求比例。仅正值共享时R_clean_job_h=R_clean_direct_h+R_clean_shared*reserved_surface_h/all_reserved_surface，且all_reserved_surface完整已知有限正值。q_job_h=R_clean_job_h，D_job=total_m2>0为原预约预留面积。service_type=qa时，direct_job_count为该原作业局部实际已直接分配给目标h的作业计数，shared_job_count为该原作业局部真实尚未分配的作业计数；其物理原作业集合互斥，不是目标数与全来源数的同义。每次实际原作业由原合同范围计数记录识别，不按尝试重试结果数识别。qa_original_native_job_count为独立证实覆盖全部责任人的完整原作业合同本征实际计数，不由目标h拼造。全部责任人计数图须核对qa_original_native_job_count=sum_all_owners(direct_job_count_owner)+shared_job_count，目标direct_job_count=责任人h的direct_job_count_owner。真实唯一qa_original_job_ID可按其实际合同计数记录识别一次原作业，这不是PCR把现场值固定估计为1。仅目标直接数进入q_job_h，不含其他责任人直接数。reserved_processing_seconds_h/all_reserved_processing_seconds为该原作业局部实际原预留处理秒，含失败未用。证明仅直接且shared_job_count=0时n_qa_job_h=direct_job_count，不求比例；仅正值共享时n_qa_job_h=direct_job_count+shared_job_count*reserved_processing_seconds_h/all_reserved_processing_seconds，且all_reserved_processing_seconds完整已知有限正值。q_job_h=n_qa_job_h，D_job=qa_original_native_job_count>0，从完整原本征范围独立计量并与全部责任人图核对。目标q_job_h可为0而D_job仍正，独立证实的实际B_exact_h_x仍直接加，不能因目标活动缺席删精确责任贡献。独立本征数缺失、责任图不完整或直接共享分割未证均不完整，不用目标分母替代。D_job与每个source_native_D分开。每个原作业向量仅对B_job_unassigned_x用自身q_job_h/D_job，实际精确B_exact_h_x按bounded_jobs直接加；绝不用全池活动逐作业展开。仅形成各局部作业数量向量后，R_clean_h=sum_cleaning_job_ID(R_clean_job_h)，n_qa_h=sum_qa_job_ID(n_qa_job_h)；最终卡仅除Q一次。完成m2和成功结果仍为独立结果核对，不作原预留驱动。协议联合字段结构有条件：清洁m2族对qa作业为NOT_APPLICABLE；检验计数处理秒族对cleaning作业为NOT_APPLICABLE。按真实原合同service_type记录field_applicability和not_applicable_evidence_ID。不测不求不适用数值，不以0或unknown填充；适用数据未知仍不完整。公共来源阶段责任执行尝试字段适用两种真实作业；精确责任拆分及货运处理资本物理方法不变。 独立检验本征计数及全部责任图字段仅适用service_type=qa；在清洁分支按原合同service_type证据记NOT_APPLICABLE，与既有检验计数处理秒族相同。 | job_ID; service_type; contract_ID; source_stage_portion_ID; source_extent; source_native_activity; source_native_D; source_B_x; source_exchange_unit; R_clean_direct_h; R_clean_shared; reserved_surface_h; all_reserved_surface; total_m2; worked_m2; completed_m2; direct_job_count; shared_job_count; reserved_processing_seconds_h; all_reserved_processing_seconds; attempt_ID; executed_stage; result_status; B_job_all_x; B_job_unassigned_x; B_exact_h_x; assigned_activity; attribution_level; included_layers; owner_ID; pool_ID; version; Q; field_applicability; not_applicable_evidence_ID; applicable_field_status; qa_original_native_job_count; qa_original_native_count_record_ID; qa_original_contract_scope_ID; qa_original_job_ID; qa_all_owner_count_map_ID; qa_owner_ID; direct_job_count_owner; qa_count_map_completeness_proof_ID; qa_direct_shared_disjoint_proof_ID | R_clean_job_h; n_qa_job_h; R_clean_h; n_qa_h; B_job_h_x; q_job_h; D_job | ghg-product |
| freight_quantity | freight_loaded; freight_empty; freight_idle | 每个观测原始模式路段保留提供方本征t*km/vehicle*km/vehicle*h活动a_source。载货活动用实测实际payload_t*segment_km，空车用实际车辆数*empty_km，怠速用实际运行车辆数*idle_h。每层来源托运事件责任遵守transport_method：仅正值共享a_child=a_direct_child+a_shared_parent*driver_child/sum_all_child(driver_child)，真实已分配a_child直接从该处出发。driver_mode为实际binding_payload*segment_km、冻结frozen_reserved_capacity*empty_km或冻结frozen_reserved_capacity*idle_h，含全部同模式受益者记录。不再给已分配数量乘来源比例。T_mode_h累计实际最终零售责任数量；F原件入场选择与实际历史逆向用途图分开。真实提供方本征B/D独立。 payload_t=(payload_gross_kg-payload_tare_kg)/1000，装载毛重与皮重独立实测。体积约束路线实测实际互斥载货单元占用包络length_m*width_m*height_m，按来源托运事件责任累计真实envelope_m3，不用名义尺码任意密度。全部空车怠速预留在出发前冻结此相同已证实约束kg/m3容量，各下层有独立原预留记录。 mode=loaded时T_loaded_h=T_mode_h，mode=empty时T_empty_h=T_mode_h，mode=idle时T_idle_h=T_mode_h；全程分别保留同模式来源单位。 | transport_source_ID; mode; segment_ID; vehicle_count; payload_t; segment_km; empty_km; idle_h; binding_capacity_unit; binding_capacity_proof_ID; binding_payload; frozen_reserved_capacity; reservation_ID; freeze_time; a_source; a_direct_child; a_shared_parent; driver_child; all_driver_mode; consignment_ID; transport_event_ID; original_purpose_ID; assigned_activity; attribution_level; included_layers; provider_B_x; provider_D; native_activity_unit; owner_ID; pool_ID; version; Q; payload_gross_kg; payload_tare_kg; loaded_unit_ID; length_m; width_m; height_m; envelope_m3; occupied_envelope_map_ID | T_loaded_h; T_empty_h; T_idle_h | ghg-product |
| carrier_quantity | garment_waste; package_waste | 每个实际唯一发运份额D_carrier=dispatch_gross_kg-dispatch_tare_kg，不再次扣重复用或保留库存。衣物D为托运汇总前逐实际原衣独立同状态称重及精确原用途责任，无虚构目标份额。完整原包装独占责任直接保留D；仅正值共享包装按冻结实际收货原衣件数n_package_target/all_package_original_count一次。完整同质来源包装件数涵盖所有实际原件受益者及失败零销售池，正值有限已知；有证据独占包装不算缺席比例。整实际包装发运保留原物理D核对，D_package_h为归属份额，不按当前包装湿重或F重分配。D_garment_h、D_package_h分别有类型求和。Held_pred_close=held_open+condemned_net_kg+QA_return_kg+waste_return_kg+other_actual_held_in_kg+measured_state_change_kg-held_to_QA_kg-dispatch_net_kg-held_sample_exit_kg-held_to_goods_kg-confirmed_held_missing_kg。Held_residual=observed_held_close-Held_pred_close，符号同商品。measured_state_change_kg保留同一份额无事件独立起终毛重、皮重和净kg、起终UTC、无事件证明、时钟秤校准，不由闭合反算，不称排放干基变化。判废计数样品去向与kg为关联独立台账；完整衣物牺牲为一个F原件，不在样品离开时再扣商品。 对相同保留物理份额的每个独立合格endpoint_pair_ID，start_net_kg=start_gross_kg-start_tare_kg，end_net_kg=end_gross_kg-end_tare_kg；measured_state_change_kg=sum_qualified_disjoint_pairs(end_net_kg-start_net_kg)。整个配对区间须证明没有实际新增移除采样转移，也无未解事件或谱系。不得重复端点对，或在两对中重复包含相同物理份额与时间区间；互斥区间可沿用同一原portion_ID，但各自独立合格，保留原份额ID覆盖，每个独立实际移动另留其台账。仅实测合格份额计自身观测差值，不把抽样小份额变化外推全部保留库存，不由闭合推变化。皮重仅为同端点独立实测的实际外部重复使用称量容器平台，并链接具名collection_container_life或实际balance_life集成部件BOM及来源阶段证明。剩余上衣标签属于衣物本体，package_waste的原外箱和所含原内包装属于载体本体，绝非皮重，不得从完整载体净kg扣掉。真实皮重容器平台生命周期仍完整纳入一次；本规则不改Q/W/I或接收方入处理前U。 | carrier_ID; portion_ID; original_ID; source_package_ID; dispatch_ID; dispatch_gross_kg; dispatch_tare_kg; dispatch_net_kg; owner_map_ID; held_open; condemned_net_kg; QA_return_kg; waste_return_kg; other_actual_held_in_kg; measured_state_change_kg; held_to_QA_kg; held_sample_exit_kg; held_to_goods_kg; confirmed_held_missing_kg; observed_held_close; retained_portion_ID; start_gross_kg; start_tare_kg; start_net_kg; end_gross_kg; end_tare_kg; end_net_kg; state_start_UTC; state_end_UTC; event_free_proof_ID; scale_calibration_ID; clock_calibration_ID; Q; n_package_target; all_package_original_count; package_original_owner_map_ID; endpoint_pair_ID; endpoint_no_event_proof_ID; endpoint_pair_overlap_audit_ID; retained_portion_coverage_ID; tare_scope_ID; tare_object_BOM; actual_carrier_constituent_record_ID; tare_asset_stage_proof_ID | D_garment_h; D_package_h; Held_pred_close; Held_residual; start_net_kg; end_net_kg; measured_state_change_kg | ghg-product |
| treatment_quantity | treatment_full_garment; treatment_full_package; treatment_partial_garment; treatment_partial_package | U_h为实际complete_status=1且精确责任图的唯一原始pre_intake_portion_kg之和，每个未分配共享层按treatment_method已完成U份额；最终已归责任U直接保留。R=receiver_gross_kg-receiver_tare_kg在入处理前独立计量。完整U提供方仅匹配实际U。H_partial_h累计实际执行stageh，各未分配层均用直接分割或同阶段portion_kg*actual_residence_s驱动；已归数量保留真实本征量。提供方B/D独立且阶段特定。U=0仍保留失败拒收退回部分资源，不算零乘未定义共享比例。 对carrier_class=garment或package分别执行，保留U_garment_h、U_package_h、H_partial_garment_h、H_partial_package_h及各自接收方B/D；不混合处理因子。这些为四张独立卡活动，不再加目标份额。 实际原衣只有一个精确原用途责任人（该人g_owner=1，否则0）。完整原包装完成后，g_owner=n_package_target/all_package_original_count，来自冻结原收货件数责任图；直接独占包装g_owner=1，不算共享比例。责任层仅对实际唯一已完成份额定义completed_U_owner_kg=pre_intake_portion_kg*g_owner。部分阶段partial_driver_owner=portion_kg*actual_residence_s*g_owner。其为同模式责任驱动份额，不是额外最终目标系数：责任层已用则保留实际已归U活动，绝不再次乘g_owner。接收量独立实测，不由发运kg缩放强求一致；完成责任图未知不完整。 portion_kg仅为同一实际原物理份额、实际阶段状态在实际驻留区间内独立实测的时间加权平均质量，不是接收kg。每个完整连续实测stage_mass_segment_ID，duration_s=segment_end_UTC-segment_start_UTC。互斥RAW_GROSS模式segment_mean_net_kg=segment_mean_gross_kg-segment_mean_tare_kg，皮重为同区间实际容器独立实测；互斥ALREADY_NET模式直接保留实测segment_mean_net_kg，不再次扣皮重。partial_mass_residence_kg_s=sum(segment_mean_net_kg*duration_s)，actual_residence_s=sum(duration_s)>0，portion_kg=partial_mass_residence_kg_s/actual_residence_s。区间均值必须为实际完整区间传感器积分均值，并保留原始样本及独立合格质量时钟响应证明，不是端点插值估计。每次实际质量增减、原份额状态阶段转换、记录采样间隔改变均分段，保留实际变更份额谱系及独立实测变化记录。不以入场快照、库存闭合残差或未经资格证明插值作均值。缺段变化未解或响应间隔资格不足为不完整，不以零或收货质量替代。全部来源载体责任部分处理驱动均用此相同实际积分；partial_driver_owner=partial_mass_residence_kg_s*g_owner恰等于portion_kg*actual_residence_s*g_owner，保持原g_owner仅一次及真实已归范围。 | receiver_ID; carrier_ID; portion_ID; pre_intake_portion_ID; pre_intake_portion_kg; receiver_gross_kg; receiver_tare_kg; complete_status; completed_portion_ID; completed_U_all_kg; completed_U_target_kg; stage_ID; stageh; portion_kg; actual_residence_s; partial_driver_child; partial_driver_all; direct_activity; shared_activity; actual_assigned_activity; attribution_level; included_layers; provider_B_x; provider_D; native_unit; owner_ID; pool_ID; version; Q; carrier_class; original_ID; n_package_target; all_package_original_count; package_original_owner_map_ID; g_owner; stage_mass_segment_ID; mass_mode; segment_start_UTC; segment_end_UTC; segment_mean_gross_kg; segment_mean_tare_kg; segment_mean_net_kg; mass_sample_ID; mass_sample_timestamp_UTC; mass_sample_gross_kg; mass_sample_tare_kg; mass_sample_net_kg; mass_configured_cadence_s; mass_cadence_effective_start; mass_cadence_effective_end; mass_gap_start_UTC; mass_gap_end_UTC; mass_gap_coverage_status; mass_sensor_ID; mass_calibration_ID; mass_clock_ID; mass_clock_calibration_ID; mass_response_qualification_ID; mass_change_event_ID; mass_change_timestamp_UTC; independently_measured_added_kg; independently_measured_removed_kg; original_portion_lineage_ID; portion_state_ID | U_garment_h; U_package_h; H_partial_garment_h; H_partial_package_h; R; completed_U_owner_kg; partial_driver_owner; partial_mass_residence_kg_s; portion_kg; actual_residence_s | ghg-product |
| complete_vector | 所有清单行 | 对每个相同身份属性单位来源阶段的交换x，保留原始核心分子C_x，电力F仅一次。已归一外部模块z_m_x还原为原兼容分子z_m_x*D_m（实际原分母池版本），或直接保留有证据实际原始B_m_x，两模式互斥。求和前只适用以上仍未用物理来源责任作业寿命规则。最终X_x=(C_x+sum(B_m_x))/Q；此处B_m_x为互斥已归属实际原始支持货运处理资本交换分子，已经互斥还原且仅用剩余归属层。B_m_x不再含核心C_x中的F及电力。本征服务活动本身不证明原B/D覆盖；数据完整前每个具名模块均须完整实际向量、正值本征D、来源阶段重叠审计及原始已分配范围证明。不把kg与MJ或原始总量与归一数相加。 | C_x; z_m_x; D_m; B_m_x; module_ID; source_stage_ID; attribution_level; included_layers; owner_ID; pool_ID; version; Q; module_mode | X_x | ghg-product |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| identities | 所有清单行 | 数据完整前以匹配原证据绑定每个实际流状态类型属性单位及提供方型号分母；candidate空UUID为未验证，不是零或虚构已验证流；科学方法审查仍待完成。 | 实际原件receipt哈希及字段比较 |
| coverage | 所有清单行 | 全部具名模块须有实际数量完整BOM阶段来源；正值共享比例须完整有限正值同单位分母，直接且证明共享缺席不算未定义比例；提供方D资产L最终Q仍须正值已知。 | 完整原来源全部受益者对账 |
| bilingual | 所有清单行 | 每卡规则公式协议字段条件均有完整中文对应且ID限定单位义务相同；机器投影须有定义方法及完整Raw/Inputs，仅保存源单元格不够。 | 实际解析中英逐字段审计及语义阅读 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| valid_scope | 所有清单行 | 必须具备每项限定、实际厂商批次BOM及实体专门柜台路线证据，叶名目录不能单独证明范围；完整期间无试穿处理供热制冷等设备门槛及环境空缺须在路线完整前核实。 | ghg-product |
| valid_ledgers | 所有清单行 | 分别验证商品件数、保留载体kg、原来源BOM守恒、真实总保管移动、最终接受及S/F/T/O；无隐藏未知双判废重复制造或以当前去向重写历史事件。Q=0池保留全部实际资源且不可归一。 | ghg-product |
| valid_sources | 所有清单行 | 核每个原本征B/D、实际已归范围、物理模式层次、完整部分处理门槛、资产全历史及作业精确责任拆分。核来源向量完整载体组分历史，保留全部失败闲置未用资源。有限计量投影通过不代表数据包完整或科学批准。 | ghg-product |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 实际完整来源补全后的指定单衣实体柜台增量服务 |
| excluded_use | 整叶覆盖；等同衣物制造；科学质量认证批准；缺席路线默认 |
| required_metadata | 全部12限定；实际原来源责任本征D池版本精确范围；未解决身份 |
| required_quality_disclosure | Candidate；实际数量提供方身份覆盖；科学审查待定；零产出迟来历史 |
| update_trigger | 实际产品路线BOM阶段来源寿命接受退回接收方变化及原始修订 |

## 11. 数据源

| source_id | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62233 | official_guidance | UN Statistics Division, CPC Version 3.0, 62233; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62233 | 仅实际分类说明；较窄服装路线，不提供产品零售LCI |
| fruit-original-t | handbook | Fruit of the Loom ORIGINAL T 0610820 official sell sheet; https://www.fruitoftheloom.eu/shop/ecom_PrintableSellSheet?lang=en_GB&style=0610820 ; current print view https://www.fruitoftheloom.eu/p/0610820/print?lang=en_GB&style=0610820 | 实际款式白色M码棉标签圆领配置。保留PDF白140彩145g/m2；当前页131–149g/m2分组而描述140/145存在展示差异。均非实际衣重批次BOM包装状态LCI库存证据。M箱120仅目录名义计数；洗护认证无塑零填埋为厂家声明，不是零售默认或批准。 |
| ghg-product | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), Chapter9 printed63 PDF65 Tables9.1–9.2; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅过程分割与物理关系分配原则。PCR驱动来源寿命作业退回方程为须科学审查的声明设计，不是标准规定因子或完全符合声明。 |
