---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-household-appliances
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 专门实体店完整未开封钢壶身电水壶原盒柜台零售

## 1. 范围与适用性

本候选规则规定合格专门实体店柜台中同质市电水壶配置的完整增量零售服务。以下支持的规则中规定强制边界、原始来源责任及实际准入门槛。本规则不声称已有实测门店数据或科学批准。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-household-appliances |
| classification_refs | CPC3.0 62244 家用电器的专门商店零售服务；narrower 子集 |
| covered_products | 全新完整未开封原厂盒装不锈钢壶身家用电水壶，含独立通电底座、壶盖、滤网及原电线的实体专门店柜台服务；实际品牌/型号/地区/配置g，不设字面商业准入 |
| excluded_products | 其他家电结构/单售部件/早餐组合；开盒再售；批发/网购/线上下单提货/配送/安装/维修/消费者使用 |
| representative_product | Bosch TWK4P440GB DesignLine 拉丝钢款，EAN4242005188314，标称1.7L，完整原壶、底座、滤网、电线及出厂盒；仅有限证据案例，不是强制型号/地区/规格或实际批次/BOM/数量默认值 |
| production_route | 供应商完整原盒→实际门店接收→封装货架储存→到店柜台选购支付→最终有效验收；保留实际失败逆向事件 |
| market_state | 实际g型号/地区配置的全新完整未开封干态原厂盒装水壶；例外不得成为等价产出 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 指定完整盒装水壶的专门实体店柜台零售服务 |
| 数量要求 | 声明同配置池中一次最终有效原件服务 |
| 性能要求 | 门店记录核实正确原配置封签、客户持有及最终有效验收；无通电演示 |
| 使用寿命或周期 | 一次接收至最终验收周期，实际逆向及迟到更正闭合；不使用额定家庭寿命 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一件完整盒装 钢壶身 电水壶的专门实体店柜台零售服务 |
| Reference flow property | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| 必需限定信息 | 实际原型号、货号、地区、插头配置及说明; 实际整机清单及出厂包装; 门店柜台渠道证据; 池队列起止及更正; 接收及最终验收关口; 实际保管及最终有效台账; S/F/T/O 原始来源责任; 无演示及设备准入证据; 独立原生来源 D 及完整 B; 共享驱动量及确切责任范围; 废物 D、R、U 及实际处理; 未核实身份及完整性缺口 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | retail_service | 物品数量 | Item(s) | 一次参考服务为一个最终有效不同 original_ID；Q 是服务数量，不是体积、质量、额定功率或货币值。 |
| energy_conversion | site_electricity | 净热值, 低位热值 | MJ | electricity 采用实际 kWh 来源，按3.6 MJ/kWh 换算一次。不以水壶额定值代替。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 完整供应商原盒实际进入门店；W/I 原来源另留 |
| starting_condition_role | 前景接收关口 |
| product_classification_scope | CPC62244及448组的 narrower 子集 |
| recursive_input_rule | 零售服务不是商品制造；内部转移及原壶不得递归增加零售服务。F 来源耦合按明确规则。 |
| upstream_dataset_requirement | 实际供应商 W_F、I_F 及全部纳入支持资产来源向量，具有独立原生 D、核实阶段及确切责任 |
| disclosure | 无实测门店结果；除历史交流电及数量支持外候选身份未绑定。要求实际边界及不存在证据；科学审核待完成。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope | 所有清单行 | 准入实体专门店有人柜台购买、顾客现场领取的全新完整未开封原厂盒装不锈钢壶身家用电水壶，含独立通电底座、壶盖、滤网及原电线。 一个original_ID为实际恰含一台完整水壶的零售销售包装，不随外箱/托盘数变化；核验完整壶身/底座/滤网/电线/盖/插头/BOM及实际包装层级。品牌、型号、外观、额定容量/功率及地区插头为匹配实际供应放行、铭牌和说明的g参数，不设Bosch/英规/1.7L/EAN门槛，不默认装箱数2。销售保持干态未开封，仅到店实物选购/支付/交付并保留现有路线缺席条件，不虚构加热测试或消费者使用。适用前核验实际门店品类/渠道、批次/版本/状态、来源特定供应原件及完整套装；案例报价/规格不证明分店库存、完整LCI或验收。排除：其他家电结构/单售部件/早餐组合；开盒再售；批发/网购/线上下单提货/配送/安装/维修/消费者使用。 | un-cpc62244; bosch-twk4p440gb; joe-graham-route |
| class_scope | 所有清单行 | 可复用类别：全新完整未开封原厂盒装不锈钢壶身家用电水壶，含独立通电底座、壶盖、滤网及原电线。 一个original_ID为实际恰含一台完整水壶的零售销售包装，不随外箱/托盘数变化；核验完整壶身/底座/滤网/电线/盖/插头/BOM及实际包装层级。品牌、型号、外观、额定容量/功率及地区插头为匹配实际供应放行、铭牌和说明的g参数，不设Bosch/英规/1.7L/EAN门槛，不默认装箱数2。销售保持干态未开封，仅到店实物选购/支付/交付并保留现有路线缺席条件，不虚构加热测试或消费者使用。 采集前按厂家/场址/地区、实际不锈钢壶身及加热件/底座/盖/滤网/电线/插头构造、制造路线、批次、原单壶销售包/BOM/封口及外箱层级、实际组件及整包质量、放行储存条件和验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc62244; bosch-twk4p440gb; joe-graham-route |
| route | 所有清单行 | 准入门店及支持路线为干态自然通风零售，使用市电照明及实际便携风扇，无燃烧、供暖制冷机组、外购热量或房东共享温控、商品通电演示、水壶调试煮水、充电或销售单元店内开盒。须以全期间整栋建筑服务空间及房东共享服务证明、门店电路和设备登记、例外日志、退回单元检查及共享供应商阶段证据证明不存在，而不仅是销售政策。真实发生时保留资源并阻止完整使用，直至新增命名状态、过程及固定方法并双语同步；不得将未知或例外置零。真实 Luton 展厅与精确型号页面仅证明渠道可行；预订不是库存，网页不是柜台交易。 | joe-graham-route; bosch-twk4p440gb |
| gates | retail | 起点为完整原盒实际进入门店；终点为最终有效店内验收及零售商负责的后续残余处理。纳入全部接收、储存、柜台、逆向、待机、闭店、失败资源及必要命名支持。参考服务为增量服务：成功 S 原件的发运制造和原始入场 I_S 属另行披露的 GOODS 系统背景，本处排除。最终 F 原件须有 failed_box 及自身入场 I_F。T 转移保留指定后续责任人及原 W/I；O 未解决或待定原件保持不完整。不得以毛利或售价分配实体来源。 |  |
| components | 所有清单行 | 同一水壶原始来源贯穿接收、拒收、退回和转移；其底座、滤网及电线不是额外完整家电投入。不得把标称净重、毛重或容量当作实测载荷、废物质量、用电、寿命或 Q。已开盒退回单元保留真实状态、保管人及验收有效性；开盒或隔离不自动成为 F 或废物。无位移状态变更替换原记录。原验收仍有效 S 的消费者回收具有自身声明用途，不得改名为销售失败。 | bosch-twk4p440gb |
| sources | 所有清单行 | 每个实际来源模块保留原始 source_ID、版本、边界、原生正值且独立举证的 D 及完整分类型向量 B_x，或 z_x=B_x/D，单位为交换单位/原生参考单位。先以 z_x*D 还原再合计原始量。比较确切来源、事件、资产及阶段范围，不以供应商名称去重；每个范围仅归属一次。供应商远程资产和能源仍保留，除非证明同一实际本地范围已包含且只归一个模块。实际供应商、型号和数量待采集，不虚构已有服务包。 |  |
| instruments | 所有清单行 | 实际日常检查和采集设备归入命名资产或确切证明的完整作业清单。供应商日常载荷和入场称量的秤、容器及计时校准资源归入其实测物流、处理向量，并确切排除重复阶段。独立增量 LCA 研究称量、长度及功率仪器仅能在事先冻结独立研究用途并披露边界时排除；日常使用即撤销该排除。额外日常仪器须在完整性成立前新增命名实体卡。 |  |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 盒装水壶柜台服务 | required | 实际来源发生或不存在及全期间覆盖证据；条件行仅在实际发生时纳入 | 增量零售服务组成 | 每参考流 |
| capital | 零售实体资产 | required | 实际来源发生或不存在及全期间覆盖证据；条件行仅在实际发生时纳入 | 增量零售服务组成 | 每参考流 |
| consumables | 收据及手提袋消耗 | required | 实际来源发生或不存在及全期间覆盖证据；条件行仅在实际发生时纳入 | 增量零售服务组成 | 每参考流 |
| digital | 数字及行政服务 | required | 实际来源发生或不存在及全期间覆盖证据；条件行仅在实际发生时纳入 | 增量零售服务组成 | 每参考流 |
| support | 清洁及目视质量检查 | required | 实际来源发生或不存在及全期间覆盖证据；条件行仅在实际发生时纳入 | 增量零售服务组成 | 每参考流 |
| logistics | 来源归属公路物流 | required | 实际来源发生或不存在及全期间覆盖证据；条件行仅在实际发生时纳入 | 增量零售服务组成 | 每参考流 |
| residual | 废物保管及实际处理 | required | 实际来源发生或不存在及全期间覆盖证据；条件行仅在实际发生时纳入 | 增量零售服务组成 | 每参考流 |

### 过程：盒装水壶柜台服务（`retail`）

#### 输入

##### 产品流

###### 完整原盒 钢壶身 电水壶，零售失败责任（`failed_box`）

仅最终 F 原件的完整供应商发运对象，含原配底座、滤网、电线和出厂包装。连接其确切逐原件向量；不得在此投入成功 S 原件。

- 选定流：完整原盒 钢壶身 电水壶，零售失败责任
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_F/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retail`
- 来源：`bosch-twk4p440gb`

###### 电力，交流电（`site_electricity`）

实际使用点零售用电，含照明待机、闭店时段及所列本地设备；不得按水壶铭牌功率估算。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：3.6*E_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity`
- 来源：

#### 输出

##### 产品流

###### 一件完整盒装 钢壶身 电水壶的专门实体店柜台零售服务（`retail_service`）

一次最终有效的柜台服务，不是一个水壶制造产出。

- 选定流：一件完整盒装 钢壶身 电水壶的专门实体店柜台零售服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retail`
- 来源：`un-cpc62244`; `bosch-twk4p440gb`; `joe-graham-route`

### 过程：零售实体资产（`capital`）

#### 输入

##### 产品流

###### 完整零售建筑结构生命周期（`asset_building`）

结构、基础、屋顶、固定饰面及固定布线；排除另列货架、柜台、灯具、风扇、电表及全部设备。实际拆除材料份额及接收方入场属于本生命周期向量。

- 选定流：完整零售建筑结构生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum(f_asset_h*n_asset)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整小家电展示货架生命周期（`asset_rack`）

一件已识别货架，含层板、框架及紧固件；不得假定为纯钢质量。

- 选定流：完整小家电展示货架生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum(f_asset_h*n_asset)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整收银柜台生命周期（`asset_counter`）

一件实际柜台本体和饰面；排除收银电脑、支付终端、打印机及其用电。

- 选定流：完整收银柜台生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum(f_asset_h*n_asset)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整零售灯具生命周期（`asset_light`）

一套实际灯具含驱动器和光源；运行用电另计。

- 选定流：完整零售灯具生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum(f_asset_h*n_asset)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整便携通风电风扇生命周期（`asset_fan`）

一台实际市电风扇含电机、防护罩、支架和电线；不代表制冷剂设备。

- 选定流：完整便携通风电风扇生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum(f_asset_h*n_asset)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整收银工作站生命周期（`asset_pos`）

一套实际工作站含电脑、显示器和条码扫描器，须有核实的整套物料清单；排除另列支付终端和打印机。

- 选定流：完整收银工作站生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum(f_asset_h*n_asset)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整银行卡支付终端生命周期（`asset_terminal`）

一台实际银行卡终端及原配电源；排除远程授权处理。

- 选定流：完整银行卡支付终端生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum(f_asset_h*n_asset)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整热敏收据打印机生命周期（`asset_printer`）

一台实际打印机、原配电源和切刀；纸卷另计。

- 选定流：完整热敏收据打印机生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum(f_asset_h*n_asset)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整网络用户端路由器生命周期（`asset_router`）

一台实际路由器含原配电源和实际本地线缆清单；远程网络资产保留在接入服务中。

- 选定流：完整网络用户端路由器生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum(f_asset_h*n_asset)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整安防摄像机生命周期（`asset_camera`）

一台实际摄像机含外壳和镜头；排除另列录像机。

- 选定流：完整安防摄像机生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum(f_asset_h*n_asset)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整网络录像机生命周期（`asset_nvr`）

一台实际网络录像机含实际安装硬盘和电源；不得重复另计硬盘制造。

- 选定流：完整网络录像机生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum(f_asset_h*n_asset)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整电能表生命周期（`asset_meter`）

一台实际来源电能表及原配传感通信部件；排除另行计量的供电运行。

- 选定流：完整电能表生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum(f_asset_h*n_asset)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整有功功率记录仪生命周期（`asset_powerlogger`）

一台实际日常区间有功功率记录仪及原配传感器；事先声明独立 LCA 研究仪器另行披露。

- 选定流：完整有功功率记录仪生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum(f_asset_h*n_asset)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整经校准卷尺生命周期（`asset_tape`）

一件实际日常几何或纸卷测量用回卷尺，含尺带、外壳及弹簧；确切供应商原始实测记录可证明本地不使用。

- 选定流：完整经校准卷尺生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum(f_asset_h*n_asset)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整行政工作站生命周期（`asset_office`）

一套实际后台行政电脑、显示器和外设，采用自身核实的物料清单。

- 选定流：完整行政工作站生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum(f_asset_h*n_asset)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

### 过程：收据及手提袋消耗（`consumables`）

#### 输入

##### 产品流

###### 完整原装热敏收据纸卷（`paper_roll`）

一卷原始纸卷当量，具有实际纸张、涂层、卷芯和原包装清单。实测纸张首次使用面积归属整个源；不是纯纸质量投入。

- 选定流：完整原装热敏收据纸卷
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum(G_roll_h/A_roll)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_consumables`
- 来源：

###### 完整未使用牛皮纸手提袋（`carry_bag`）

一件实际成品纸袋，供应商清单含提手、印刷及胶粘剂；不重复另投组分。

- 选定流：完整未使用牛皮纸手提袋
- 流属性/单位：物品数量 / Item(s)
- 数量规则：G_bag_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_consumables`
- 来源：

### 过程：数字及行政服务（`digital`）

#### 输入

##### 产品流

###### 受管理固定互联网接入服务（`network`）

实际唯一接入连接小时；保留远程网络资产及运行。

- 选定流：受管理固定互联网接入服务
- 流属性/单位：时间 / h
- 数量规则：q_network_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：

###### 银行卡授权尝试处理服务（`payment`）

不同实际授权尝试，含拒绝、取消及重复尝试。

- 选定流：银行卡授权尝试处理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：q_payment_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：

###### 零售行政人员服务（`administration`）

实际行政处理及预留人员时间，含失败交易工作；排除家庭使用与通勤。

- 选定流：零售行政人员服务
- 流属性/单位：时间 / h
- 数量规则：q_admin_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：

###### 安防视频帧采集服务（`capture`）

一个不同原始 frame_ID 为一项；保留实际原生采集生产来源。

- 选定流：安防视频帧采集服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：q_capture_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：

###### 安防视频数据保存服务（`storage`）

实测字节数和实际保存时长，独立于帧采集生产。

- 选定流：安防视频数据保存服务
- 流属性/单位：数据量与时间乘积 / GB*h
- 数量规则：q_storage_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：

### 过程：清洁及目视质量检查（`support`）

#### 输入

##### 产品流

###### 已预订零售表面清洁服务（`cleaning`）

核实的实际完整清洁作业，按预订时冻结的保留表面平方米计量，含中止及未使用预约，不仅为成功清洁面积。

- 选定流：已预订零售表面清洁服务
- 流属性/单位：面积 / m2
- 数量规则：q_clean_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 不通电盒装水壶目视检查申请处理服务（`visual_qa`）

一项不同的原始检查申请预约事项，从实际收到申请或实际预约较早者开始。执行前取消、准备、无结果及重复子尝试资源仍纳入；实际执行尝试是独立结果，不是原生分母。开盒、通电测试和修理不属于本合格路线。

- 选定流：不通电盒装水壶目视检查申请处理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：q_qa_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

### 过程：来源归属公路物流（`logistics`）

#### 输入

##### 产品流

###### 载货公路运输服务（`freight_loaded`）

一项与实际供应商向量匹配的分模式活动。纳入失败、逆向路线及 F 入场运输；资产或作业运输先归属该来源，不再额外归本零售卡。

- 选定流：载货公路运输服务
- 流属性/单位：货物运输 / t*km
- 数量规则：T_loaded_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：

###### 空载公路车辆调位服务（`freight_empty`）

一项与实际供应商向量匹配的分模式活动。纳入失败、逆向路线及 F 入场运输；资产或作业运输先归属该来源，不再额外归本零售卡。

- 选定流：空载公路车辆调位服务
- 流属性/单位：车辆距离 / vehicle*km
- 数量规则：T_empty_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：

###### 货运车辆有动力静止服务（`freight_idle`）

一项与实际供应商向量匹配的分模式活动。纳入失败、逆向路线及 F 入场运输；资产或作业运输先归属该来源，不再额外归本零售卡。

- 选定流：货运车辆有动力静止服务
- 流属性/单位：车辆时间 / vehicle*h
- 数量规则：T_idle_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：

### 过程：废物保管及实际处理（`residual`）

#### 输入

##### 产品流

###### 完整废电水壶的全程处理服务（`treat_weee`）

实际完成合同全程处理的唯一原始预处理入场 kg，绝不是出场 kg 或仅接收 kg。

- 选定流：完整废电水壶的全程处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_weee_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

###### 水壶废物未完成处理及搬运服务（`partial_weee`）

实际同阶段搬运及部分处理小时，含被拒收、中断及退回部分，采用自身原生向量。

- 选定流：水壶废物未完成处理及搬运服务
- 流属性/单位：时间 / h
- 数量规则：H_weee_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

###### 已接受干态包装废物的全程处理服务（`treat_pack`）

实际完成合同全程处理的唯一原始预处理入场 kg，绝不是出场 kg 或仅接收 kg。

- 选定流：已接受干态包装废物的全程处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_pack_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

###### 包装废物未完成处理及搬运服务（`partial_pack`）

实际同阶段搬运及部分处理小时，含被拒收、中断及退回部分，采用自身原生向量。

- 选定流：包装废物未完成处理及搬运服务
- 流属性/单位：时间 / h
- 数量规则：H_pack_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

#### 输出

##### 废物流

###### 完整废弃电水壶（`waste_weee`）

实际出场载体净质量 kg；须有状态及实际组分的签署接受证明。保留原始库存平衡和独立接收、完成处理量。

- 选定流：完整废弃电水壶
- 流属性/单位：质量 / kg
- 数量规则：D_weee_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

###### 接收方接受的干态零售包装废物载体（`waste_pack`）

实际出场载体净质量 kg；须有状态及实际组分的签署接受证明。保留原始库存平衡和独立接收、完成处理量。

- 选定流：接收方接受的干态零售包装废物载体
- 流属性/单位：质量 / kg
- 数量规则：D_pack_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| once | 所有清单行 | 在 Q 之前采集原始量。逐交换 x 组装单位兼容的原始核心 C_h_x 及不重叠来源展开 B_h_x，随后 X_h_x=(C_h_x+sum(B_h_x))/Q，仅一次。卡活动 a_h 仅以有证据的来源 z_x 和实际已归属量展开，不再施加第二次整源份额；kg、MJ、件、小时之间不得相加。仅最终有效 Q 参考分母共用。 |  |
| job_ownership | cleaning; visual_qa | 每项实际作业具有独立原始正值 D_job：清洁为全部预订保留表面 m2；QA 为所有责任人全部不同的原始检查申请预约事项，含执行前取消；任务从实际收到申请及实际预约较早者开始，独立于执行及成功结果。q_job_h 是目标直接活动加未归属活动的冻结份额，与 D_job 独立。按不相交原始范围证明分为 B_job_all=B_job_unassigned+sum_allowners(B_job_exact_h)。B_job_h=(q_job_h/D_job)*B_job_unassigned+B_job_exact_h；实际 FINAL_OWNER 量仅跳过已施加层。q_job_h=0 不抹去确切责任资源。人员和设备处理来源可按含失败及未用预约的预留处理秒计量。运输、废物处理和资产先采用各自固定物理方法并只进入作业 B 一次；不得再乘通用秒数或目标份额。仅直接分支或已证实不存在未归属来源时，计算前省略其比值。 | ghg-allocation |
| capital_ownership | capital | 逐实际同质资产型号、清单和来源向量，n_asset 计数不同完整原始对象，D_asset 为独立实测原始对象数量，不是目标暴露量。建筑暴露为实际预留净室内地面 m2*h，逐实际楼层按室内完成内墙面测量，扣除永久不可进入结构投影。货架暴露为每个已识别实际层板的预留净可承载层板平面 m2*h，排除孔洞及固定不可用层板区，绝不是货架地面投影或建筑地面面积。两种几何分别测量，保留各自原始对象、层板、楼层 ID 及经校准或竣工实测记录。共享过道按该时段所有实际受益者预留建筑地面面积形成完整互斥分区，保留空置预约；过道面积不加进层板平面暴露。预期 L 和最终全历史暴露均采用与记录 e 相同的对象专属几何、单位及责任映射基准，不得互换几何。柜台、灯具、风扇、收银电脑、终端、打印机、路由器、摄像机、录像机、行政电脑、电表、功率记录仪及卷尺采用实际预留实体设备小时，同时受益者按实测预留处理秒分配一次（摄像机采用冻结视场面积，灯具风扇采用实际服务地面多边形）；不得重复通道或设备时间。电表设备时间按实际服务电路地面面积时间分区；记录仪按完整被测电路预约秒、卷尺按含失败待机预约的实际预订测量秒分区。直接专用设备省略共享比值；正共享设备来源要求完整有限正值同单位全部受益者驱动映射，未知即不完整。e_asset_h 为记录的目标暴露量。L_asset 为同一暴露单位的有证据全部受益者预期寿命。最终退役前 f_asset_h=e_asset_h/L_asset。最终退役采用全历史 f_asset_h=e_actual_h/sum_allowners(e_actual_h)；L、B 或责任变更时替换每个旧历史记录。对同一经核实原始 asset_ID 集，按各原始来源版本、独立原生正值对象数量 D、实际对象数量 n 及不重叠完整阶段边界构造 V_asset_old_x=(n_asset_old/D_asset_old)*B_asset_old_x、V_asset_new_x=(n_asset_new/D_asset_new)*B_asset_new_x。先将新旧 x 换算到同一交换单位，再计算 delta_h_x=f_asset_new_h*V_asset_new_x-f_asset_old_h*V_asset_old_x。每个历史分子以完整新 f*V 替换，记录新旧来源、对象集、数量、原生 D 及边界证明；数量版本更正替换旧来源，绝不重启制造。旧 B 保留旧原始 D，不以目标暴露量代替 D 或 n。份额和<=1；未解释残余保持不完整，不能都归退役期。制造、安装、维护、部件更换、运输及实际末端载体构成资产 B 的不重叠阶段，再施加这一次份额。全部普通本地当前运行用电从资产 B 排除，保留在 site_electricity。实际维护作业来源阶段及当前电表阶段须实测确切来源 ID，且仅在上级表包含时扣除；否则保留独立不重叠电表。阶段无法拆分阻止完整性。末端载体直接净称重和部件重构互斥，不重复扣除已拆部件。 | ghg-allocation |
| waste_ownership | residual | 实体 D_h 归属按完整原载体责任映射中实际实测同状态部分 kg 仅一次，与制造首次使用 G 及完成处理独立；确切最终责任 D 从实际已归属 kg 开始。未知部分不得重归一。废物实际出场 D、独立接收方入场 R 和唯一实际完成全程处理的原始预处理 U kg 是不同关口。仅接收、拒收或未完成部分不获得全程处理因子。每个共享来源、托运、载体、责任人层的全程处理份额均仅采用唯一完成 U。实际按 h 计的部分处理和搬运来源，以独立实测部分质量停留积分 integral(m_kg(t)dt) 分配各同阶段量；每个下层均保留同一匹配驱动量。逐原始 portion_ID、partial_stage_ID 记录原始经校准 partial_entry_timestamp、partial_exit_timestamp 和全部原始 partial_timestamp 观测。各 [t_i,t_i_next] 是同一部分阶段从准确进入至准确离开的完整互斥区间分区，无重叠或未记录区间。m_i=partial_gross_kg_i-partial_external_tare_kg_i，保留整个原载体，仅扣外部称量容器。partial_dt_s_i=t_i_next-t_i，采用实测秒；A_partial_kg_s=sum_i((m_i+m_i_next)*partial_dt_s_i/2)。梯形积分须有独立响应及采样间隔验证、匹配进入离开边界的全部实际载荷变化记录；未解决缺口或漏采变化阻止完整性。每个来源、托运、载体、责任人层均使用匹配同阶段原始 A_partial_kg_s 及完整全部受益者 kg*s 映射，不用当前入场质量。仅当部分、阶段、区间、观测及校准覆盖核实相同时，允许独立已积分原记录。若 original_partial_integral_unit=kg*h，则 A_partial_kg_s=3600*original_partial_integral_value；若为 kg*s，保留原值。此值替代同一序列积分，不相加。任何层之前仅换算一次；实际搬运 h 和原生供应商 D_partial_h 独立，绝不再次积分。不得替用接收质量或库存残差。已直接归属原范围从实际归属量开始，仅跳过有证据的已施加层。确切目标量不再乘第二份额。保留全部失败搬运、退回运输及未完成残余。完成状态未知则完整性不成立。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_retail | retail | retail_service; failed_box | 原件保管及验收台账 |original_ID; event_ID; physical_event_date; custody_from_ID; custody_to_ID; seal_status; EAN; branch_ID; counter_receipt_ID; merchant_transaction_type; actual_no_demo_plant_register; landlord_shared_absence_proof; zero_sale_cohort_register; direct_shared_exception_logs; pool_ID; configuration_ID; final_valid_counter_acceptance; acceptance_date; reversal_date; financial_only; physical_event_class; K_open; N_receive; N_customer_return; N_transfer_in; N_gross_customer_handover; N_transfer_out; N_supplier_return; N_condemn; N_confirmed_missing; observed_close; event_state; recipient_ID; exception_state; source_ID; source_version; supplier_BOM; packing_list; actual_factory_pack_hierarchy; master_carton_ID; observed_original_count; supplier_original_reference_unit; original_status; W_original_x; I_original_x; vector_unit_x; supplier_D; stage_scope; owner_ID; actual_assigned_quantity; assignment_level; applied_layers; original_dispatch_gate; branch_receiving_gate; component_owner_proof; actual_region; instruction_revision_ID; actual_plug_type; sales_pack_ID; master_carton_ID; actual_kettles_per_sales_pack; measured_sales_pack_count; measured_master_carton_count; supplier_package_hierarchy_proof |在实际接收、柜台交付、实际退回转移和独立期末盘点逐原盒扫码记录 ID、EAN；匹配门店柜台票据、原供应商发运清单、物料及装箱单、最终验收和独立纯财务变更。穷尽全部原件，含缺失、失败和零销售单元。依据匹配供应商原件观察封签、状态及完整底座插头滤网配置，不开封销售库存。独立期末数量与事件推得 K_close 对账。 逐原件核对实际地区/插头及说明版本，保留单壶零售销售包ID、实际外箱ID、独立计数及供应商包装层级证明。actual_kettles_per_sales_pack须有实际恰为1的原始证明；外箱装量另记实测，不默认制造商案例装箱数2，也不将一外箱计一次服务或拆出两个虚构服务。完整BOM用匹配供应原件验证，不拆销售盒测量。 | Item(s)；各 B_x 交换单位；supplier_D 原生单位；日期 | 每次保管、状态事件及每池期初期末；保留迟到更正 | 完整事先声明池、全部来源失败待机时段及迟到历史更正 | 实际门店及每个纳入原供应商供应方来源关口，覆盖完整全部受益者范围 | 每参考流 | 原始签署事件、独立来源接收读数、校准 ID、全部责任人对账及确切来源阶段版本证据 |
| cp_electricity | retail | site_electricity | 电路表码或区间功率观测 | source_ID; source_version; E_s; meter_ID; mode; initial_register_kWh; final_register_kWh; reset_correction_kWh; replacement_record; interval_start; interval_end; mean_W; delta_seconds; parent_ID; contained_child_ID; circuit_stage_map; E_exact_h; E_shared_device; E_shared_floor; d_device_h; all_device_driver; d_floor_h; all_floor_driver; calibration_ID; supply_metadata; absent_shared_proof | 在实际源电表记录初末、复位、更换表码；或用经校准有功功率记录仪测区间平均功率和实际秒数。扣除前建立上级包含关系及全部直接共享设备、服务地面预约映射。保留待机闭店覆盖、停电和缺口；用实测子表加残余 kWh 与上级表对账，账单作独立核验。 | kWh；W；s；m2*s；比值；换算后 MJ | 每个表码区间、复位、更换或每个记录仪区间；不静默填补缺口 | 完整事先声明池、全部来源失败待机时段及迟到历史更正 | 实际门店及每个纳入原供应商供应方来源关口，覆盖完整全部受益者范围 | 每参考流 | 原始签署事件、独立来源接收读数、校准 ID、全部责任人对账及确切来源阶段版本证据 |
| cp_assets | capital | asset_building; asset_rack; asset_counter; asset_light; asset_fan; asset_pos; asset_terminal; asset_printer; asset_router; asset_camera; asset_nvr; asset_meter; asset_powerlogger; asset_tape; asset_office | 持续整资产来源与暴露台账 | asset_ID; asset_model; asset_BOM; source_ID; source_version; B_asset_x; vector_unit_x; D_asset; n_asset; stage_scope; installation_events; maintenance_events; replacement_events; freight_sources; treatment_sources; geometry_polygons; inaccessible_polygons; building_floor_ID; finished_internal_wall_polygon; building_net_floor_m2; rack_ID; shelf_ID; shelf_net_loadable_polygon; shelf_void_polygon; fixed_unusable_shelf_polygon; shelf_net_reserved_area_m2; common_aisle_partition_map; source_exposure_basis; expected_lifetime_unit; history_actual_exposure_unit; geometry_measurement_record_ID; reserved_device_seconds; beneficiary_driver_map; vacant_reservations; FOV_map_version; e_asset_h; L_asset; lifetime_evidence; all_history_actual_exposure; prior_fractions; prior_vector_versions; asset_original_ID_set; n_asset_old; n_asset_new; D_asset_old; D_asset_new; B_asset_old_x; B_asset_new_x; source_version_old; source_version_new; asset_scope_old; asset_scope_new; old_exchange_unit; new_exchange_unit; unit_conversion_proof; f_asset_old_h; f_asset_new_h; prior_allocation_record_ID; original_object_count_correction_proof; final_retirement; terminal_carrier_net_kg; removed_part_ID; assignment_level; actual_assigned_quantity; applied_layers; direct_only_proof | 调查实际对象型号、物料清单和计数原始来源分母；读取制造商供应商生命周期清单及实际阶段记录。测量规定投影多边形及全部受益者预约时钟，或只分配一次的单实体设备时钟。记录安装、修理、运输、载体变更和退役，并实测净载体；保留每个历史责任份额版本、同一原资产对象集、实际新旧数量、独立新旧原生 D、来源 B 边界单位版本及完整新旧 f*V 分子差额，修订时替换全部旧分配。 | Item(s)；m2；h；device*s；m2*h；kg；各 B_x 交换单位/D_asset Item(s)；份额 | 每个资产暴露区间及安装、维护、更换、退役事件 | 完整事先声明池、全部来源失败待机时段及迟到历史更正 | 实际门店及每个纳入原供应商供应方来源关口，覆盖完整全部受益者范围 | 每参考流 | 原始签署事件、独立来源接收读数、校准 ID、全部责任人对账及确切来源阶段版本证据 |
| cp_consumables | consumables | paper_roll; carry_bag | 原始纸卷纸袋首次使用及来源库存台账 | consumable_source_ID; source_version; roll_ID; bag_ID; source_BOM; B_consumable_x; D_consumable; vector_unit_x; original_available_area; length_segments_m; width_segments_m; A_roll; received_bags; first_use_event_ID; owner_ID; pool_ID; first_printed_area; first_withdrawn_area; pre_use_loss_area; frozen_reservation_area_map; frozen_bag_reservation_map; line_rectangles; blank_cut_partition; first_handed_bags; pre_use_failed_bags; current_exclusive_state; cumulative_exports; original_area_final_exports; original_area_current_states; unique_bag_final_exports; bag_current_counts; uniformity_evidence; actual_measuring_asset_ID; observed_accounted_area; stock_transfer_ID; freight_sources; calibration_ID; direct_only_proof | 读取可追溯同原件经校准供应商纸卷长度和分段宽度记录，或在源接收时用另列实际经校准卷尺测量原纸卷分段。按面积归源前验证同来源材质厚度涂层均匀性；否则取得实际守恒分段向量，不用目录定量替代。保留实际清单、卷芯、外包装及首次打印领用记录。记录实测行矩形及完整互斥空白切边分区、纸袋首次交付 ID、首次使用前损失、采购时冻结全部受益者预约及期末互斥库存。实际独立面积数量盘点与累计源出场对账；不得用目录定量或皮重替代。 | m；m2；Item(s)；各源 B_x 交换单位/原生 D；份额 | 每次接收、打印领用、首次交付、损失、转移及池期末 | 完整事先声明池、全部来源失败待机时段及迟到历史更正 | 实际门店及每个纳入原供应商供应方来源关口，覆盖完整全部受益者范围 | 每参考流 | 原始签署事件、独立来源接收读数、校准 ID、全部责任人对账及确切来源阶段版本证据 |
| cp_digital | digital | network; payment; administration; capture; storage | 原始接入、授权、人员、帧及保存观测 | source_ID; source_version; stage_scope; independent_original_D_proof; all_owner_native_activity_map; D_network; D_payment; D_admin; D_capture; D_storage; B_digital_x; vector_unit_x; actual_source_activity; native_activity_unit; connection_ID; connection_start; connection_end; all_endpoint_reserved_seconds; target_endpoint_reserved_seconds; attempt_ID; basket_line_seconds_map; staff_active_task_seconds_map; staff_idle_reservation_seconds_map; frame_ID; n_frame; FOV_polygons; FOV_coverage_seconds; frozen_capture_owner_map; capture_source_ID; storage_source_ID; object_version_ID; bytes; retention_start; retention_end; retention_h; all_byte_time_map; assignment_level; actual_assigned_quantity; applied_layers; exact_owner_stage_map; direct_only_proof | 独立于目标活动读取供应商实际来源原生单位、计数和完整向量；采集连接起止及端点预约、不同尝试和篮内处理计时、人员任务待机预约、实际帧 ID 和实测冻结视场多边形及持续时间。从对象日志记录实际字节数及保存起止。校准时钟并保留缺失区间；审计全部责任映射及确切本地远程阶段重叠。 | h；s；Item(s)尝试及帧；m2*s；bytes；byte*h；GB*h；B_x 交换单位/D 原生单位 | 每个连接、任务、尝试、帧及每个保存区间版本 | 完整事先声明池、全部来源失败待机时段及迟到历史更正 | 实际门店及每个纳入原供应商供应方来源关口，覆盖完整全部受益者范围 | 每参考流 | 原始签署事件、独立来源接收读数、校准 ID、全部责任人对账及确切来源阶段版本证据 |
| cp_support | support | cleaning; visual_qa | 实际有界清洁及目视检查作业记录 | job_ID; contract_ID; job_type; source_ID; source_version; D_job; all_owner_native_activity_map; independent_original_D_proof; target_direct_activity; unassigned_native_activity; frozen_surface_reservation_map; booked_surface_polygons; booked_reserved_surface_m2; completed_surface_m2; qa_case_ID; request_received_at; reservation_at; case_start_at; cancellation_at; case_status; all_original_case_register; new_case_authorization_ID; prior_case_ID; subattempt_stage_owner_map; attempt_ID; target_reserved_processing_seconds; all_reserved_processing_seconds; actual_executed_stages; failed_stage_records; actual_BOM; B_job_all; B_job_unassigned; B_job_exact_h; exact_owner_stage_map; vector_unit_x; cleaning_water_m3; effluent_carrier_kg; formulation_source_kg; wipe_carrier_kg; device_lifecycle_sources; calibration_ID; freight_sources; treatment_sources; qa_condemn_original_ID; qa_condemn_decision_ID; actual_goods_to_held_event_ID; no_physical_sample_exit_proof; assignment_level; actual_assigned_quantity; applied_layers; absent_shared_proof | 读取实际签署作业边界、物料清单、独立全部责任人原始 D 及原生参考。预订时测量预留表面多边形；从申请预约较早者登记每个原始检查事项，含执行前取消，保留真实事项及子尝试时刻、独立全部责任人原事项计数和阶段归属，独立于执行成功结果。观察全部申请、预订、取消、准备、执行、中止及无结果阶段及原始来源 ID、直接未归属确切责任分区和每个所含实体组分阶段。核查供应商水、废液、配方、工具、设备、运输、处理记录及校准和确切载体去向；不存在须有完整实际记录，不默认。 | m2预约及完成；Item(s)原始QA事项；s；m3水；kg配方及整个载体；各 B_x 交换单位/D_job 原生单位 | 每个原始申请、预约、取消、子尝试及实际阶段，含失败及未用预约 | 完整事先声明池、全部来源失败待机时段及迟到历史更正 | 实际门店及每个纳入原供应商供应方来源关口，覆盖完整全部受益者范围 | 每参考流 | 原始签署事件、独立来源接收读数、校准 ID、全部责任人对账及确切来源阶段版本证据 |
| cp_transport | logistics | freight_loaded; freight_empty; freight_idle | 实际分模式来源及路线台账 | source_ID; source_version; trip_ID; segment_ID; mode; consignment_ID; carrier_ID; event_ID; original_owner_ID; pool_ID; purpose; original_inbound_ID; D_mode; B_mode_x; vector_unit_x; actual_source_activity; actual_assigned_quantity; assignment_level; applied_layers; payload_gross_kg; payload_tare_kg; payload_kg; segment_km; empty_km; powered_idle_h; frozen_reserved_capacity_kg_map; all_layer_payload_distance_maps; all_layer_empty_capacity_distance_maps; all_layer_idle_capacity_time_maps; mass_capacity_eligibility; vehicle_ID; technical_payload_limit_kg; vehicle_technical_payload_original; licensed_gross_limit_kg; legal_axle_limit_map_kg; actual_vehicle_operating_tare_kg; actual_vehicle_tare_axle_map_kg; actual_laden_gross_kg; actual_laden_axle_map_kg; qualified_axle_payload_allowance_kg; qualified_loading_plan_original; actual_cargo_dimensions_volume_map; usable_loadspace_geometry; all_original_reservation_IDs; reserved_parcel_gross_kg; reserved_external_container_tare_kg; reserved_net_cargo_kg; reservation_scale_calibration_ID; source_reserved_mass_kg; all_reservation_owner_mass_map; departure_freeze_time; failed_reservation_records; route_clock_records; weighing_calibration_ID; distance_clock_calibration_ID; provider_covered_stages; exact_overlap_exclusions; direct_only_proof | 逐原托运采集实测载荷毛重皮重、实际里程表或 GPS 路段距离及有动力静止计时；出发前冻结因果预留质量容量及责任用途映射，含失败未用预约。读取车辆原技术载荷和法定总重轴荷约束，独立实测运行皮重及真实载货总重轴重，保留校准及准确装载图证明。出发前实称逐原预约包装毛重及外部容器皮重，冻结完整全部责任人匹配原始净 kg 映射，含失败未用预约；出厂及运输包装仍为货物，不采用目录质量。核实实际尺寸空间及质量约束适用性、kg 至 t 换算和供应商来源 B、原生 D、单位边界。保留每个下层匹配驱动量和实际已归属来源量、全部已施加层证明、秤时钟距离校准及确切覆盖空载静止阶段。 | kg；t*km；km；h；vehicle*km；vehicle*h；kg*km；kg*h；各 B_x 交换单位/D_mode 原生单位 | 每个来源路段托运事件及预约冻结修订 | 完整事先声明池、全部来源失败待机时段及迟到历史更正 | 实际门店及每个纳入原供应商供应方来源关口，覆盖完整全部受益者范围 | 每参考流 | 原始签署事件、独立来源接收读数、校准 ID、全部责任人对账及确切来源阶段版本证据 |
| cp_residual | residual | waste_weee; treat_weee; partial_weee; waste_pack; treat_pack; partial_pack | 出场、独立入场和实际完成台账 | carrier_ID; consignment_ID; event_ID; portion_ID; original_owner_ID; pool_ID; source_ID; source_version; carrier_state; actual_constituents; signed_receiver_acceptance; dispatch_gross_kg; dispatch_tare_kg; receiver_gross_kg; receiver_tare_kg; W_hold_open; condemned_kg; returned_waste_kg; recovered_transfer_kg; confirmed_missing_waste_kg; observed_held_close; retained_portion_ID; held_interval_ID; held_start_at; held_end_at; held_start_gross_kg; held_start_external_tare_kg; held_end_gross_kg; held_end_external_tare_kg; endpoint_scale_ID; endpoint_scale_calibration_ID; endpoint_clock_calibration_ID; no_add_remove_sample_transfer_proof; event_free_endpoint_proof; retained_complete_interval_partition; independent_aggregate_close_kg; completion_proof; completed_original_intake_kg; actual_handling_h; partial_stage_portion_mass_time_series; partial_stage_ID; partial_entry_timestamp; partial_exit_timestamp; partial_timestamp; partial_interval_partition; partial_interval_coverage_proof; partial_gross_kg_i; partial_external_tare_kg_i; partial_gross_kg_next; partial_external_tare_kg_next; partial_dt_s_i; original_partial_integral_unit; original_partial_integral_value; load_change_records; independent_response_cadence_validation; sample_clock_records; sampling_cadence; gaps; calibration_ID; D_full_U_kg; D_partial_h; B_full_x; B_partial_x; original_carrier_owner_map; vector_unit_x; all_completed_U_maps; all_partial_mass_residence_maps; assignment_level; actual_assigned_quantity; applied_layers; exact_overlap_exclusions; direct_only_proof | 在来源逐托运状态实称载体毛重皮重；取得独立接收方预处理毛重皮重、签署组分接受及原始部分完成 ID。实际称量待处置期初期末及真实退回、回收转移、缺失载体。逐同一保留原始部分各无事件区间起止独立测量毛重、外部皮重、时刻和校准，保留无添加移除取样转移证明、完整互斥区间覆盖及独立汇总期末。记录原始部分阶段进入离开及完整不重叠观测区间、实际毛重外部皮重、秒数和已验证响应采样间隔缺口；每层保留驱动量 kg*s，独立于执行搬运 h；每层保留全部责任人完成 U 和匹配部分质量停留映射。接收、出场、完成不得相互代替。 | D、R、U 关口整个载体 kg；h搬运；kg*s部分停留；各 B_full_x 交换单位/D_full_U_kg kg；各 B_partial_x 交换单位/D_partial_h h | 每次报废判定出场接收退回完成、部分阶段区间及待处置库存期末 | 完整事先声明池、全部来源失败待机时段及迟到历史更正 | 实际门店及每个纳入原供应商供应方来源关口，覆盖完整全部受益者范围 | 每参考流 | 原始签署事件、独立来源接收读数、校准 ID、全部责任人对账及确切来源阶段版本证据 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_count | retail_service; failed_box | Q=count(事先固定同配置池中 final_valid_counter_acceptance=true 的不同 original_ID)。每个原件仅计一次最终服务；纯财务退款不撤销验收。逐实际观察事件类计唯一 original_ID、event_ID 对得 N_event_class，并保留前后保管及日期；仅状态修订不进入实体计数。实际位移事件计唯一(original_ID,event_ID)对：K_close=K_open+N_receive+N_customer_return+N_transfer_in-N_gross_customer_handover-N_transfer_out-N_supplier_return-N_condemn-N_confirmed_missing。报废判定将商品转入待处置废物；废物出场不再扣商品。失败外部交付保留原始保管和责任记录，不自动成为废物。residual_count=observed_close-K_close；正负均调查，不强行修正闭合。Q 与商品库存独立。迟到验收撤销及实际历史分子、去向在原池更正；保留零产出队列。Q<=0 不可归一化，不能删除。 | original_ID; event_ID; physical_event_date; custody_from_ID; custody_to_ID; seal_status; EAN; branch_ID; counter_receipt_ID; merchant_transaction_type; actual_no_demo_plant_register; landlord_shared_absence_proof; zero_sale_cohort_register; direct_shared_exception_logs; pool_ID; configuration_ID; final_valid_counter_acceptance; acceptance_date; reversal_date; financial_only; physical_event_class; K_open; N_receive; N_customer_return; N_transfer_in; N_gross_customer_handover; N_transfer_out; N_supplier_return; N_condemn; N_confirmed_missing; observed_close; event_state; recipient_ID; exception_state | Q；K_close；residual_count |  |
| goods_background | failed_box | 逐原供应商来源保留单一 S/F/T/O 状态、制造及完整出厂包装发运 W_original_x，并独立保留该发运至门店接收的 I_original_x。N_F=count(唯一最终 F original_ID)。failed_box=N_F/Q，其确切逐原件背景 W_F_x/N_F 只展开 W_F_x 一次。若穷尽原件 ID 证明确实 N_F=0，则在除法前省略失败投入和 W_F_x/N_F 分支。未知不是零。S 在此排除 W/I；F 纳入 W_F 和独立 I_F；T 携 W/I 至指定下一责任人；O 保持暂定。状态修改替换全部历史 W/I 分配。不得按部件质量拆环境向量；原包装及整机须保留同一责任，否则完整性成立前须有供应商实际部件向量和状态卡。出厂原配底座、滤网和电线不得再成为额外新家电。W 若捆绑 I，必须独立核实阶段拆分；无法拆分则不完整。 | original_ID; pool_ID; source_ID; source_version; supplier_BOM; packing_list; actual_factory_pack_hierarchy; master_carton_ID; observed_original_count; supplier_original_reference_unit; original_status; W_original_x; I_original_x; vector_unit_x; supplier_D; stage_scope; owner_ID; actual_assigned_quantity; assignment_level; applied_layers; original_dispatch_gate; branch_receiving_gate; component_owner_proof | N_F；W_F_x；I_F_x；failed_box | bosch-twk4p440gb |
| electricity | site_electricity | 逐原始不重叠电路源 s 保留原始 kWh E_s、初末表码、复位、更换及实际时段。互斥模式为含复位修正的表码差，或 sum(mean_W*delta_seconds)/3600000，不得并用。先划分直接活动设备、其待机预留时段及固定设施源；兼容 kWh 总和与实际上级表对账。仅当上级实际包含子表时才扣除。E_h=sum(E_exact_h)+sum(E_shared_device*d_device_h/sum_all(d_device))+sum(E_shared_floor*d_floor_h/sum_all(d_floor))。d_device=所有受益者实测预留实体设备秒，含失败及空置预约；d_floor=实际服务地面多边形 m2*秒，含闭店及空置时段。仅直接或已证明无共享来源时，在计算前省略相应比值；正共享来源要求完整、有限、正值同单位分母。仅换算实际 E_h：MJ=3.6*E_h。另留供电组合、电压、地点和损耗；不默认额定功率乘时长。 | source_ID; source_version; E_s; meter_ID; mode; initial_register_kWh; final_register_kWh; reset_correction_kWh; replacement_record; interval_start; interval_end; mean_W; delta_seconds; parent_ID; contained_child_ID; circuit_stage_map; E_exact_h; E_shared_device; E_shared_floor; d_device_h; all_device_driver; d_floor_h; all_floor_driver; calibration_ID; supply_metadata; absent_shared_proof | E_h；site_electricity |  |
| asset_lifetime | asset_building; asset_rack; asset_counter; asset_light; asset_fan; asset_pos; asset_terminal; asset_printer; asset_router; asset_camera; asset_nvr; asset_meter; asset_powerlogger; asset_tape; asset_office | 逐实际同质资产来源独立采用 capital_ownership，不把不同型号、清单向量合成一项。V_asset_x=(n_asset/D_asset)*B_asset_x 为 f_asset_h 之前实际完整原始资产来源分子；来源 D 与 n 采用同一完整对象计数单位。历史更正采用 capital_ownership 明确的新旧 V_asset 构造及完整分子替换，两版本均保留 n/D。asset_activity_h=sum(f_asset_h*n_asset)。每个维护及更换阶段具有实际事件资源、部件清单和自身原生 D，并守恒来源 ID；维修不制造第二个完整资产。实际资产运输及处理先按 transport_activity 和 waste_chain 及匹配物理驱动量形成 B_asset_x，随后仅施加同一全历史寿命份额一次。实际拆下部件与末端实测载体互斥。保留每个原池记录及更正；预期寿命不是实测零售暴露。 | asset_ID; asset_model; asset_BOM; source_ID; source_version; B_asset_x; vector_unit_x; D_asset; n_asset; stage_scope; installation_events; maintenance_events; replacement_events; freight_sources; treatment_sources; geometry_polygons; inaccessible_polygons; building_floor_ID; finished_internal_wall_polygon; building_net_floor_m2; rack_ID; shelf_ID; shelf_net_loadable_polygon; shelf_void_polygon; fixed_unusable_shelf_polygon; shelf_net_reserved_area_m2; common_aisle_partition_map; source_exposure_basis; expected_lifetime_unit; history_actual_exposure_unit; geometry_measurement_record_ID; reserved_device_seconds; beneficiary_driver_map; vacant_reservations; FOV_map_version; e_asset_h; L_asset; lifetime_evidence; all_history_actual_exposure; prior_fractions; prior_vector_versions; asset_original_ID_set; n_asset_old; n_asset_new; D_asset_old; D_asset_new; B_asset_old_x; B_asset_new_x; source_version_old; source_version_new; asset_scope_old; asset_scope_new; old_exchange_unit; new_exchange_unit; unit_conversion_proof; f_asset_old_h; f_asset_new_h; prior_allocation_record_ID; original_object_count_correction_proof; final_retirement; terminal_carrier_net_kg; removed_part_ID; assignment_level; actual_assigned_quantity; applied_layers; direct_only_proof | f_asset_h；asset_activity_h；V_asset_x；V_asset_old_x；V_asset_new_x；delta_h_x；historical_replacement_records | ghg-allocation |
| first_use | paper_roll; carry_bag | 每个原始纸卷用经校准展开、长度及分段宽度记录实测完整纸张面积 A_roll，排除卷芯及外包装面积；整个来源 B 包含其实际清单。采购时冻结全部受益者打印预约。first_printed_area 与 first_withdrawn_area 是互斥原始部分首次使用类：先打印时其后领用仅核验，先切割领用时后续打印保留来源责任。G_roll_h 是 h 负责的累计唯一首次使用面积，加首次使用前损失面积乘原冻结预约面积份额。多行打印作业采用实测不重叠行矩形，含失败空白行；这些矩形之外的独占空白、切边按全部实际行预约面积归属。共享空白及切边不分配两次。G_bag_h 计实际不同首次交给客户纸袋，加首次使用前失败纸袋按冻结全部受益者预约袋数份额归属。直接原件省略不存在共享比值。sum_all(G_roll)<=A_roll，sum_all(G_bag)<=received_bags。未用完好库存及供应商退回携未归属来源；已打印、已用库存保留原责任，领用时不再次获得制造、入场运输。修订替换历史。实体来源平衡跟踪累计唯一最终出场及互斥当前未用、已打印在制、再用、待处置状态，不重复计状态转换。observed_accounted_area=sum(original_area_final_exports)+sum(original_area_current_states)；bag_residual=sum(unique_bag_final_exports)+sum(bag_current_counts)-received_bags。residual_area=observed_accounted_area-original_available_area；正负均调查，不将残差补入强行闭合。整源和部件向量模式互斥；原 B 已含卷芯、外包装时不额外制造。运输先进入原始来源再施加同一首次使用份额；实际纸张、纸袋废物处理仅采用自身实测载体事件一次。 | consumable_source_ID; source_version; roll_ID; bag_ID; source_BOM; B_consumable_x; D_consumable; vector_unit_x; original_available_area; length_segments_m; width_segments_m; A_roll; received_bags; first_use_event_ID; owner_ID; pool_ID; first_printed_area; first_withdrawn_area; pre_use_loss_area; frozen_reservation_area_map; frozen_bag_reservation_map; line_rectangles; blank_cut_partition; first_handed_bags; pre_use_failed_bags; current_exclusive_state; cumulative_exports; original_area_final_exports; original_area_current_states; unique_bag_final_exports; bag_current_counts; uniformity_evidence; actual_measuring_asset_ID; observed_accounted_area; stock_transfer_ID; freight_sources; calibration_ID; direct_only_proof | G_roll_h；G_bag_h；residual_area；bag_residual；paper_roll；carry_bag |  |
| digital_services | network; payment; administration; capture; storage | 各原生 D_network、D_payment、D_admin、D_capture、D_storage 是独立的原始全部责任人供应商活动，正值且完整，不得从目标 q 推断 D。q_network_h 合计实际唯一来源连接小时，按所有实际预留端点连接秒分配，含失败及空置预约。q_payment_h 合计不同尝试乘篮内实测处理行秒/全部行秒和；保留拒绝及重复尝试。q_admin_h 按活动任务秒及另行冻结的待机人员预约秒分配实测人员小时，合计前对账各池。q_capture_h 合计实际原始帧 n_frame 乘其冻结不重叠视场受益者 m2*覆盖秒份额；直接及共享 frame_ID 集互斥，不将整帧对每 SKU 重复。实际来源生产 z_capture_x 采用自身原始 D_capture=count(全部原始 frame_ID)，不得采用未来存储归属。逐不可变对象版本 retention_h=(retention_end-retention_start)，采用实测小时。q_storage_h 以实际原始 bytes*retention_h/1000000000 和原采集责任映射计算；汇总存储来源量按完整匹配 byte*h 映射分配一次，直接已归属范围仅跳过已施加层。GB 为十进制，GiB=1073741824 字节。按原生 B/D 正确还原，即使 q_h=0 也保留确切 FINAL_OWNER 资源量。采集和存储来源阶段互斥；保留远程供应商资产及能源；与本地摄像机、录像机、路由器及用电重叠须有确切来源阶段证据。仅直接或有证据无共享集时省略比值；正共享集要求已知、有限、正值、完整全部责任人分母。 | source_ID; source_version; stage_scope; independent_original_D_proof; all_owner_native_activity_map; D_network; D_payment; D_admin; D_capture; D_storage; B_digital_x; vector_unit_x; actual_source_activity; native_activity_unit; connection_ID; connection_start; connection_end; all_endpoint_reserved_seconds; target_endpoint_reserved_seconds; attempt_ID; basket_line_seconds_map; staff_active_task_seconds_map; staff_idle_reservation_seconds_map; frame_ID; n_frame; FOV_polygons; FOV_coverage_seconds; frozen_capture_owner_map; capture_source_ID; storage_source_ID; object_version_ID; bytes; retention_start; retention_end; retention_h; all_byte_time_map; assignment_level; actual_assigned_quantity; applied_layers; exact_owner_stage_map; direct_only_proof | q_network_h；q_payment_h；q_admin_h；q_capture_h；q_storage_h |  |
| bounded_jobs | cleaning; visual_qa | 逐实际合同及作业采用 job_ownership。清洁原生活动为预订时冻结正值保留表面 m2，预订时测量完整不重叠实际地面及柜台多边形；成功清洁 m2 为独立结果核验，不是 D。q_clean_h 含目标直接预约，加按冻结全部受益者映射归属的未归属共享预约。完整清洁 B 须证明全部实际出行、准备、中止、未用阶段；实际清洁剂配方和容器清单、入口水及整个废液和抹布载体、拖把桶布及设备生命周期、运行能源、维护、运输和实际处理，保留全部单位、原生 D 及确切本地重叠 ID。QA 原生活动为从实际 request_received_at 与 reservation_at 较早者准入的不同原始 qa_case_ID。D_job=count(全部直接责任人原始事项加全部未归属原始事项)，以完整来源事项登记独立举证，含后来执行前取消，绝不是目标数或执行成功数。q_qa_h=count(目标直接原始事项)+unassigned_native_activity*target_reserved_processing_seconds/all_reserved_processing_seconds。后续 attempt_ID 保持同一原始事项的子尝试；仅在具有自身原始事项 ID 的另行授权新申请预约时新建事项，并排除已归前事项的阶段。保留实际申请处理、预订、取消、准备、无结果、拒绝、中止及重复子尝试资源，含零执行或零成功尝试。QA B 含实际人员、目视及条码设备、校准、出行及耗材的确切阶段，不采用通用成功系数。本未开盒不通电路线不要求牺牲实物样本出场。真实报废决定仅按 N_condemn、condemned_kg 将实际原商品转入待处置一次，随后仅按真实 D_j 出场；仅 QA 状态不是 F、废物或出场。超出路线的 QA 实物移交、破坏或开包在本处不适用，完整性成立前须具体状态过程扩展，不成为另一合格未开包服务。不得为测量清单虚构销售盒开封。若确切来源阶段及服务包证据不能核实真实完整作业，则阻止完整性，直至新增实际命名不重叠实体卡并同步，不得虚构已有全包供应商。B 内运输、处理、资产按各自固定物理方法只计一次。 | job_ID; contract_ID; job_type; source_ID; source_version; D_job; all_owner_native_activity_map; independent_original_D_proof; target_direct_activity; unassigned_native_activity; frozen_surface_reservation_map; booked_surface_polygons; booked_reserved_surface_m2; completed_surface_m2; qa_case_ID; request_received_at; reservation_at; case_start_at; cancellation_at; case_status; all_original_case_register; new_case_authorization_ID; prior_case_ID; subattempt_stage_owner_map; attempt_ID; target_reserved_processing_seconds; all_reserved_processing_seconds; actual_executed_stages; failed_stage_records; actual_BOM; B_job_all; B_job_unassigned; B_job_exact_h; exact_owner_stage_map; vector_unit_x; cleaning_water_m3; effluent_carrier_kg; formulation_source_kg; wipe_carrier_kg; device_lifecycle_sources; calibration_ID; freight_sources; treatment_sources; qa_condemn_original_ID; qa_condemn_decision_ID; actual_goods_to_held_event_ID; no_physical_sample_exit_proof; assignment_level; actual_assigned_quantity; applied_layers; absent_shared_proof | q_clean_h；q_qa_h；B_job_h | ghg-allocation |
| transport_activity | freight_loaded; freight_empty; freight_idle | 选择并保留实际路段模式。载货原生活动为实测 payload_t*distance_km，须有实际质量容量适用证明；空载为实际 vehicle*km；有动力静止为实际 vehicle*h，不能取零 t*km。payload_kg=payload_gross_kg-payload_tare_kg。供应商原始 D_mode 为独立完整来源原生活动，匹配不重叠 B_mode_x。从实际有证据归属层 SOURCE、CONSIGNMENT、CARRIER、FINAL_OWNER 开始，采用实际已归属活动量，不是省去因子的整源量。逐未施加来源至托运、事件至原用途责任人层 l，采用同一模式匹配驱动量：载货=实际匹配 payload_kg*segment_km；空载=出发前冻结因果预留质量容量 kg*empty_km；静止=对应预留质量容量 kg*powered_idle_h。每层乘 d_target_l/sum_allbeneficiaries(d_l)，保留失败及未用预约，分母完整、有限、正值。最终原生目标和为 T_loaded_h、T_empty_h、T_idle_h；实际供应商 B/D 与这些驱动量独立。仅直接路径跳过证实不存在的比值。纳入全部实际中止及逆向路线，保留来源、托运、责任、版本证明。当前 F 状态选择原始入场 I_F，绝不改写历史逆向或服务事件责任映射。资产、耗材及作业运输停在原始来源分子，再施加自身单次寿命、首次使用或作业归属；不再加入本零售卡。若供应商已含观察到的空载或静止阶段，须证明从独立卡排除确切来源阶段；覆盖未知则不完整。非质量容量路线须另行编写并审核匹配驱动量，不得静默改选。 mass_capacity_eligibility 须依据实际车辆技术载荷铭牌证书、许可总重轴荷限值及独立经校准同期运行皮重，皮重含人员、燃料、车辆装备但排除全部货物及其包装。核对实际载货总重、轴荷及摆放均符合适用限值。allowed_payload_kg=min(technical_payload_limit_kg,licensed_gross_limit_kg-actual_vehicle_operating_tare_kg,qualified_axle_payload_allowance_kg)；轴荷余量须有实际实测轴皮重载荷及冻结摆放图。以实际货物尺寸体积和可用载货空间摆放记录证明本原路线由质量容量约束，不以标签代替。出发前冻结独立完整全部责任人原始预约映射，逐原始预约运输包装实称毛重减外部称量容器皮重得真实预留净货物 kg，保留 ID 及校准；出厂包装及真实归属运输托盘包装部分仍为货物，不能扣作皮重。保留失败、取消、未用原预约及每个下层包装责任分区；合计与原始预约 kg、实际装载毛皮重对账。不用目录0.9或1.2kg、标称容量或倒算份额。payload_t=payload_kg/1000，载货 t*km=(payload_kg/1000)*segment_km；全部下层载货驱动量仍为 kg*km，匹配相同实际部分路线。 | source_ID; source_version; trip_ID; segment_ID; mode; consignment_ID; carrier_ID; event_ID; original_owner_ID; pool_ID; purpose; original_inbound_ID; D_mode; B_mode_x; vector_unit_x; actual_source_activity; actual_assigned_quantity; assignment_level; applied_layers; payload_gross_kg; payload_tare_kg; payload_kg; segment_km; empty_km; powered_idle_h; frozen_reserved_capacity_kg_map; all_layer_payload_distance_maps; all_layer_empty_capacity_distance_maps; all_layer_idle_capacity_time_maps; mass_capacity_eligibility; vehicle_ID; technical_payload_limit_kg; vehicle_technical_payload_original; licensed_gross_limit_kg; legal_axle_limit_map_kg; actual_vehicle_operating_tare_kg; actual_vehicle_tare_axle_map_kg; actual_laden_gross_kg; actual_laden_axle_map_kg; qualified_axle_payload_allowance_kg; qualified_loading_plan_original; actual_cargo_dimensions_volume_map; usable_loadspace_geometry; all_original_reservation_IDs; reserved_parcel_gross_kg; reserved_external_container_tare_kg; reserved_net_cargo_kg; reservation_scale_calibration_ID; source_reserved_mass_kg; all_reservation_owner_mass_map; departure_freeze_time; failed_reservation_records; route_clock_records; weighing_calibration_ID; distance_clock_calibration_ID; provider_covered_stages; exact_overlap_exclusions; direct_only_proof | T_loaded_h；T_empty_h；T_idle_h；I_F_x |  |
| waste_chain | waste_weee; waste_pack; treat_weee; treat_pack; partial_weee; partial_pack | 逐类型载体 j 记录实际毛重减皮重出场 D_j，独立接收方毛重减皮重入场 R_j。W_hold_close=W_hold_open+condemned_kg+returned_waste_kg+held_state_change_kg-D_j-recovered_transfer_kg-confirmed_missing_waste_kg；实际内部报废仅记一次，实际出场不再按此核验平衡修正。signed_residual_kg=observed_held_close-W_hold_close。 对每个保留的同一实际原始部分及每个无事件区间，独立记录 held_start_at 时 held_start_gross_kg、held_start_external_tare_kg 和 held_end_at 时 held_end_gross_kg、held_end_external_tare_kg，保留实际秤及计时校准 ID、部分身份及无添加移除取样转移的独立证明。端点皮重仅为外部称量容器；原家电部件及原载体包装均保留在净载体质量。held_state_change_kg=sum((held_end_gross_kg-held_end_external_tare_kg)-(held_start_gross_kg-held_start_external_tare_kg))，覆盖保留库存完整互斥部分区间分区。实际事件在独立观察端点处分割区间；不得从闭合或未解释质量残差倒推变化。独立实测汇总期末库存，observed_held_close=independent_aggregate_close_kg；端点身份、无事件或覆盖证明缺失则不完整。实测保留质量变化仅为库存变化，不推断为空气排放、水流或新原件制造；不准入的变化载体状态仍须完整性成立前具体编写该状态。每个唯一原始预处理 portion_ID 匹配完成处理证明，仅以实际完成部分得到 U_j；同一部分再次处理不产生另一原始 U。出场与接收变更及退回湿态、变化状态须有真实状态记录及匹配独立载体定义；纸面退货或财务冲销不产生位移。全程处理原生 D_full_U_kg 为独立举证的全部唯一完成原始入场 kg；部分处理原生 D_partial_h 为独立实测全部来源实际执行部分处理搬运 h。二者都不是出场接收 kg 或目标活动。z_full_x=B_full_x/D_full_U_kg，z_partial_x=B_partial_x/D_partial_h，匹配这些原始来源范围。采用 waste_ownership 得实际 D_weee_h、D_pack_h、U_weee_h、U_pack_h 和 H_weee_h、H_pack_h。废物输出为关联实际全程、部分处理的实体链转移，仅表征此实际链一次，不在废物流再加第二个假想处理。不得给仅接收 R 施加成功处理因子。实际电子废物须为定义的整壶及底座、滤网、电线，不再重复其中金属或内部部件；整个混合包装载体须有实际纸板、塑料、纸张、纸袋组分及状态的签署接受，不假定回收抵扣。期末库存保留保管核验，不成为新期间产品输出。 | carrier_ID; consignment_ID; event_ID; portion_ID; original_owner_ID; pool_ID; source_ID; source_version; carrier_state; actual_constituents; signed_receiver_acceptance; dispatch_gross_kg; dispatch_tare_kg; receiver_gross_kg; receiver_tare_kg; W_hold_open; condemned_kg; returned_waste_kg; recovered_transfer_kg; confirmed_missing_waste_kg; observed_held_close; retained_portion_ID; held_interval_ID; held_start_at; held_end_at; held_start_gross_kg; held_start_external_tare_kg; held_end_gross_kg; held_end_external_tare_kg; endpoint_scale_ID; endpoint_scale_calibration_ID; endpoint_clock_calibration_ID; no_add_remove_sample_transfer_proof; event_free_endpoint_proof; retained_complete_interval_partition; independent_aggregate_close_kg; completion_proof; completed_original_intake_kg; actual_handling_h; partial_stage_portion_mass_time_series; partial_stage_ID; partial_entry_timestamp; partial_exit_timestamp; partial_timestamp; partial_interval_partition; partial_interval_coverage_proof; partial_gross_kg_i; partial_external_tare_kg_i; partial_gross_kg_next; partial_external_tare_kg_next; partial_dt_s_i; original_partial_integral_unit; original_partial_integral_value; load_change_records; independent_response_cadence_validation; sample_clock_records; sampling_cadence; gaps; calibration_ID; D_full_U_kg; D_partial_h; B_full_x; B_partial_x; original_carrier_owner_map; vector_unit_x; all_completed_U_maps; all_partial_mass_residence_maps; assignment_level; actual_assigned_quantity; applied_layers; exact_overlap_exclusions; direct_only_proof | D_weee_h；D_pack_h；U_weee_h；U_pack_h；H_weee_h；H_pack_h；held_state_change_kg；A_partial_kg_s；W_hold_close；signed_residual_kg |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| identity | 所有清单行 | 每个未核实行仅在实际原始公开状态 UUID、名称、类型、状态、属性、单位、介质直读及匹配字节完整性凭证后绑定。相似名称或旧审查不足。数据集完整前取得实际供应商、场址、批次、物料清单及匹配完整背景；候选方法不是科学批准。 | 逐行原始响应、凭证、哈希；实际供应商阶段清单及合同 |
| coverage | 所有清单行 | 证明整个事先声明池各过程发生或不存在，含零销售、待机、闭店、失败、退回和重复事件。缺失未知为不完整，不能置零或省略。须有门店实际封装库存和柜台验收；目录、额定值及网上预订不证明现场数量或路线。 | 完整事件来源登记、例外、时间覆盖及分母闭合 |
| measure | 所有清单行 | 记录实际单位、校准证书及 ID、时钟同步、复位更换及观测不确定性。区分直接读数、供应商原总量及已归一化模块。不虚构默认值区间，不把闭合残差当实测。独立研究仪器仅具有已声明独立用途。 | 原始读数时间序列、校准、明确缺口及不确定性预算 |
| conservation | 所有清单行 | 核实不重叠实际原始范围、完整全部责任人同单位驱动映射、独立原生正值 D、无第二次目标归属及一次最终 Q。仅直接及证实无共享集合时省略未定义比值；映射未知阻止完成。不强行平衡地核对累计资产份额及全部历史替换版本、原商品耗材库存及独立 D、R、U 关口。 | 来源、向量、责任矩阵，独立盘点及全历史更正台账 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| valid_reference | retail_service | Q 须为有限正值、最终有效不同原件服务数量；核验全部必需限定信息及同一未开盒准确英规配置。保留失败零产出队列及迟到变更。无 Q 时报告不可归一化原始清单，不发布单位服务。 |  |
| valid_methods | 所有清单行 | 每个实际卡具有一个过程、方向类型状态、实际属性单位及兼容方法协议原始输入。计算前要求完整来源及当前原始范围、独立原生 D 和匹配实体来源责任映射；未知使完整性失败。确切责任来源量为实际已归属量，不是删去乘数的源总量。核实源 B 守恒及逐行最终 reference_flow 基准。 |  |
| valid_chain | waste_weee; waste_pack; treat_weee; treat_pack; partial_weee; partial_pack | 要求签署实际载体接收方接受、独立 R、匹配实际供应商的唯一完成 U，以及全部失败搬运运输。不能从出场或回收目的地虚构全程处理。整容器设备与所含组分不得重复。接收方、去向、变化状态或来源覆盖未知保持不完整。 |  |
| valid_language | 所有清单行 | 候选交付前独立阅读每个双语卡、规则、协议、计算、来源及实际解析字段。保留相同 ID、变量、方向类型、单位、边界否定、原始 D 及单次 Q 含义。译文单元格非空不证明对齐或科学审核。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 每次最终有效指定服务的增量零售组成 |
| allowed_use | 具有完整原来源和前景证据的合格相同配置渠道 |
| excluded_use | 未另加一次 S GOODS 背景的完整水壶产品足迹；一般家电零件零售；网购配送修理开盒服务 |
| required_metadata | 全部必需限定信息、池队列及更正版本、原供应商供应方原生 D/B 及确切归属映射 |
| required_quality_disclosure | 实际覆盖、原实测单位不确定性缺口、未绑定身份、科学审核待完成；本 PCR 不声称现场数据 |
| update_trigger | 配置清单渠道关口来源阶段变更、迟到验收去向、校准寿命或供应方向量更正 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc62244 | official_guidance | UNSD CPC Version3.0, 62244 explanatory note and group448 breakdown. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62244 ; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/448 | 专门商店家用电器及零件贸易为分类范围；准确水壶盒装服务为更窄子集。不提供现场清单数量。 |
| bosch-twk4p440gb | handbook | Bosch TWK4P440GB official UK product page and manufacturer specification sheet, p1 Technical Data. https://www.bosch-home.co.uk/en/product/kitchen-tools/kettles/TWK4P440GB ; https://media3.bosch-home.com/Documents/specsheet/en-GB/TWK4P440GB.pdf | 准确型号、EAN、1.7L市电水壶、英规插头及原配底座滤网电线配置。制造商标称尺寸质量功率及装箱数量仅为规格，不是实际零售用电载荷寿命或 Q；仍需实际完整清单装箱证据。 |
| joe-graham-route | handbook | Joe Graham & Son Ltd, exact product listing TWK4P440GB and About Us showroom sections. https://www.joegraham.co.uk/bosch-twk4p440gb-silver-250832 ; https://www.joegraham.co.uk/about-us | 第一方专门电器零售商及 Luton 实体展厅与准确型号页面示例。页面称预订；不证明门店库存、分店成交、实际设备配置或无演示条件。实际到店路线须门店事件证据。 |
| ghg-allocation | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), Chapter9, printed p63 / PDF p65, Tables9.1/9.2. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅为一般细分、物理分配及一致性原则。本 PCR 自行固定实际驱动量及责任方法；不声称标准规定数值因子或完全符合整标准。 |
