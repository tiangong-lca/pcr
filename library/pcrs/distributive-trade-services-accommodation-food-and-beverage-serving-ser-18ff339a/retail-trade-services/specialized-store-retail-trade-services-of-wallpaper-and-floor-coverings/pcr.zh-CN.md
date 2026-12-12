---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-wallpaper-and-floor-coverings
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 完整纸与木屑壁纸原卷实体专业商店零售

## 1. 范围与适用性

本候选方法覆盖完整未裁切未上胶未涂刷的家装纸与木屑壁纸原卷，实体专业商店消费者交接，适用受支持的admitted_route及class_scope规则。品牌/订货号/EAN、纹理/木屑级、卷长/宽、纸/添加剂/纸芯或无芯及包装为g字段，不设ERFURT52/1000266/33.50x0.53/17.75m2默认值。一完整原卷为一服务，实际面积/质量来源保留独立来源分母及明确换算，不假定标称面积产出或干质量。可开外箱不切原卷，保留逐卷ID及原箱来源。排除无纺、工业大卷/不同搬运、地毯/塑料地面、裁切/粘贴/涂刷/安装/配送。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-wallpaper-and-floor-coverings |
| classification_refs | CPC3.0:62263; narrower |
| covered_products | 完整未裁切未上胶未涂刷的家装纸与木屑壁纸原卷，实体专业商店消费者交接；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 无纺/工业大卷或其他材料/搬运结构；地毯/塑料地面；裁切长度/铺贴/上胶/涂刷；配送/网络/批发及专用一般展示 |
| representative_product | ERFURT Rauhfaser52 PRO1000266；EAN4000599797523；名义33.50x0.53m与目录17.75m2；实际纸芯或无芯与包装物料清单待原批次核实；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 供应商原发运→实际门店收货→直立存储与完整货架展示→店内收银验收；保留退回失效与全部支持 |
| market_state | 未上胶未涂刷完整纸与木纤维壁纸卷；不宣称无水干物质 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 一卷完整纸与木屑壁纸原卷的专业商店零售服务 |
| 数量要求 | 一个最终有效验收原卷服务 |
| 性能要求 | 实际准入同g同批次完整未裁切原卷、原标签及已核配置包装；实际终端消费者合格验收 |
| 使用寿命或周期 | 一个预先确定的完整池期含失败闲置；所有延迟更正回溯原池版本 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一卷完整纸与木屑壁纸原卷的专业商店零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际实体专业店消费者路线证据; 实际厂家型号订货标识及已有的EAN; 实际制造批次与原标签; 未裁切未上胶未涂刷原卷状态; 实际纸芯或无芯和全部包装物料清单; 名义尺寸与实测数量区别; 供应商发运与零售商收货关口; 原卷保管和最终有效验收; 原W/I与S/F/T/O责任; 预定池和延迟更正版本; 无机组电子收据路线全期证据; 实际原生D及全历史资产接收处理 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| service_basis | retail_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 参考数量1计数服务，所有最终卡按共同Q仅除一次；名义面积或实测kg不改变参考单位。 |
| energy_conversion | store_ac | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 经核实单位链1kWh=3.6MJ；采用power_amount，不推燃料热值。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际供应商整体原卷发运与对应零售商收货责任关口 |
| starting_condition_role | foreground_boundary |
| product_classification_scope | CPC3.0:62263; narrower |
| recursive_input_rule | 不递归同服务；仅具名供应商实物附属输出不表征，failed_original与废物处理须表征 |
| upstream_dataset_requirement | 整体原卷W、独立入场I、所有实际支持资产处理来源的完整原生D和向量 |
| disclosure | RETAIL不含成功S制造，GOODS另计；候选身份场址来源科学限制如实披露 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| admitted_route | all inventory rows | 准入完整未裁切未上胶未涂刷的家装纸与木屑壁纸原卷，每个预定池同一实际制造批次/配置，实体专业零售并消费者交接。品牌/订货号/标称长宽/纹理随实际g变化，须实际标签、纸/木纤维/添加剂/纸芯或无芯/个体包装/外箱完整BOM、供应制造路线、来源组分边界及实测原配置。不设ERFURT52/1000266/EAN/33.50x0.53/17.75m2门槛，不默认标称面积/质量/货运/背景D。开外箱不裁原卷，逐卷ID及原箱来源守恒。排除无纺/工业大卷或不同搬运路线、地毯/塑料砖、裁切长度、安装/上胶/涂刷及顾客配送；不宣称干物质。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | un-cpc-62263; erfurt-rauhfaser-2025; erfurt-range-2026 |
| class_scope | all inventory rows | 可复用类别：完整未裁切未上胶未涂刷的家装纸与木屑壁纸原卷，实体专业商店消费者交接。品牌/订货号/EAN、纹理/木屑级、卷长/宽、纸/添加剂/纸芯或无芯及包装为g字段，不设ERFURT52/1000266/33.50x0.53/17.75m2默认值。一完整原卷为一服务，实际面积/质量来源保留独立来源分母及明确换算，不假定标称面积产出或干质量。可开外箱不切原卷，保留逐卷ID及原箱来源。排除无纺、工业大卷/不同搬运、地毯/塑料地面、裁切/粘贴/涂刷/安装/配送。 采集前按实际厂家型号场址地区及批次、纸纤维再生链与木材物种等级添加剂身份及实际配方生产路线、纹理、未裁切未上胶未涂刷状态、实际卷长宽及同状态实测质量、纸芯或无芯和完整个体外箱包装BOM、放行储存及家装验收规格固定同质配置g。逐g保留自身厂家材料路线来源版本证据，通用木纤维或案例再生纸声明不证明实际物种添加剂或当地批次数量。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62263; erfurt-rauhfaser-2025; erfurt-range-2026; schupp-specialist-retail; ghg-product-2011 |
| physical_shop | retail | 以 Farbenhaus Schupp（Limburgerhof，Speyerer Str89）的第一方实体专业商店资料为路线实例；其网站明确也有批发与网店。仅纳入实际私人或最终使用者在店选货并于店内收银交接，须有门店库存、买方与渠道、经营品类、原卷身份发票与验收证明。商品网页或 PRO 名称不能证明门店库存或零售。网络、邮购、仅提取远程成交商品及批发均排除。来源只证明真实商店与商品网页，不证明实测研究场址或已取得来源合同。 | schupp-specialist-retail |
| no_plant_paperless | power; hygiene; assets; digital | 本路线采用地面干式吸尘、卫生设施供水与皂液、电子收据，不增加零售袋、包装、标签或印刷。须有实际全期采购、库存、事件与接收方证据；不得排除制造商原包装。任何直接、共享、房东、租赁、临时或备用服务区在营业、关闭、闲置或维护期间均不得有空间供热或制冷、外购热冷、固定燃烧或制冷剂设备；须以实际图纸、合同、设备台账与全期检查证明。不带加热的风机及另列信息和安防设备仍纳入。已证实不存在时只省略对应缺席交换；未知则不完整，若发现机组、其他化学品或印刷，须先补齐具名可执行扩展。 | erfurt-rauhfaser-2025 |
| retail_boundary | retail; transport | RETAIL 包括收货、直立阴凉干燥存放、普通完整展示、店内验收、退货失效、完整支持及实际废物处理。采用制造商存放说明；不得将施工温湿度当作储存限值。W 为实际供应商发运状态的整体原卷制造与原包装；I 为至收货点的独立入场运输。RETAIL 排除成功 S 的 W/I；单独 GOODS 系统可仅加一次 S。已确认 F 的 W/I 必须纳入；T 仅随已证明继续承担责任的具名接收方继续；O 为原W/I责任未解决或未知，与当前物理位置或是否在店库存无关。不得递归投入同一零售服务，退回不产生制造抵扣。只有 supplier_intact/supplier_incomplete 为不参与表征的实物附属输出；failed_original 和实际废物处理均参与表征。客户保留但未验收的失效物属于保管与接收方状态，不是虚构废物移动。 | erfurt-rauhfaser-2025; ghg-product-2011 |
| qa_scope | qa; assets; retail | 常规零售身份、批次、状态、计数与毛质量检查，以及重复、失败、无结果工作和常规校准均纳入。实际常规秤与全期温湿度记录仪已具名列为资产。不展开待售原卷检查；预先独立指定的牺牲原卷可为质检展开、测量或裁切，不形成有效服务，原卷只取得一次 F/T/O 责任并保留实测样品与在存载体去向。仅拆包装不自动构成废物或 F。本窄路线排除专用一般展示、裁切与安装；普通原状货架展示仍是商品。增量 LCA 研究仪器只有预先固定独立目的和实际来源分配时才可排除，不得事后按负担大小改标签。 常规外部称量容器、容积器具与液温探头已有独立条件资产卡；同一集成记录仪秤部件只有准确物料清单阶段证明才排除。员工客户个人营养、通勤与无关私人活动在声明零售功能外；实际场内卫生行政质检资源仍纳入。实际额外干燥清洁耗材或设备须具名计量扩展；没有采购观察不等于不存在而是未知。 | erfurt-rauhfaser-2025; erfurt-range-2026 |
| source_completeness | all inventory rows | 候选记录的来源、场址、身份与科学审查仍待补全。每项实际来源须绑定完整对象物料清单与状态、原生活动 n、独立证实的同单位正 D、带单位环境向量 B、原范围、所有者、池、版本和精确来源事件阶段重叠。V=n*B/D 是环境向量；n 为活动标量，不得在活动卡用 V 替代 n。直接实际展开 V 与由归一化 B/D 恢复的模式互斥。排除本地阶段前须证明其已包含；供应商远端能源与资本仍保留。本记录不声称已取得任何合同。完整服务或对象包只有实际完整范围、原生单位计量、全阶段守恒与核验均具备时才可保留整体；否则须按固定方法明确组装内部阶段。未知不完整，不是零；不得虚构 UUID、数值因子、区间或完全符合标准。 | ghg-product-2011 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 原卷保管与验收 | required | 所有实际存在来源必须纳入；仅证实缺席条件可省略相应交换 | 带单位原始分子 | 每参考流 |
| power | 商店用电运行 | required | 所有实际存在来源必须纳入；仅证实缺席条件可省略相应交换 | 带单位原始分子 | 每参考流 |
| hygiene | 卫生设施运行 | required | 所有实际存在来源必须纳入；仅证实缺席条件可省略相应交换 | 带单位原始分子 | 每参考流 |
| residual | 残余物存储与发运 | required | 所有实际存在来源必须纳入；仅证实缺席条件可省略相应交换 | 带单位原始分子 | 每参考流 |
| digital | 网络、支付、安防与行政 | required | 所有实际存在来源必须纳入；仅证实缺席条件可省略相应交换 | 带单位原始分子 | 每参考流 |
| qa | 常规零售质检 | required | 所有实际存在来源必须纳入；仅证实缺席条件可省略相应交换 | 带单位原始分子 | 每参考流 |
| transport | 未被其他来源包含的道路货运阶段 | required | 所有实际存在来源必须纳入；仅证实缺席条件可省略相应交换 | 带单位原始分子 | 每参考流 |
| treatment | 接收处理与部分阶段资源 | required | 所有实际存在来源必须纳入；仅证实缺席条件可省略相应交换 | 带单位原始分子 | 每参考流 |
| assets | 完整物理对象生命周期来源 | required | 所有实际存在来源必须纳入；仅证实缺席条件可省略相应交换 | 带单位原始分子 | 每参考流 |

### 过程：原卷保管与验收 （`retail`）

#### 输入

##### 产品流

###### 供应商发运状态的完整 纸与木屑壁纸 原卷 （`failed_original`）

依据 original_ownership 为当前已确认 F 原卷计入原来源等价制造投入；这不是新增实物收货。包括经核实的完整原卷及其实际原制造包装份额。

- 选定流：供应商发运状态的完整 纸与木屑壁纸 原卷
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_F/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_goods`
- 来源：`erfurt-rauhfaser-2025`; `erfurt-range-2026`

#### 输出

##### 产品流

###### 一卷完整纸与木屑壁纸原卷的专业商店零售服务 （`retail_service`）

依据 service_count 计数最终有效的原卷服务；现金退款独立记录。

- 选定流：一卷完整纸与木屑壁纸原卷的专业商店零售服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_goods`
- 来源：`un-cpc-62263`; `erfurt-rauhfaser-2025`; `erfurt-range-2026`; `schupp-specialist-retail`

###### 退回供应商的完整未裁切 纸与木屑壁纸 原卷 （`supplier_intact`）

按实际完整原卷向供应商交接的次数计数；个体包装已打开时，仍须证明原卷完整身份。仅作为实物流转附属记录；另行追溯 T 接收方责任。

- 选定流：退回供应商的完整未裁切 纸与木屑壁纸 原卷
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_supplier_intact/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_goods`
- 来源：`erfurt-rauhfaser-2025`; `schupp-specialist-retail`

###### 移交供应商的未涂刷不完整纸与木屑壁纸原卷材料 （`supplier_incomplete`）

计量剩余卷材载体整体实际 kg，并声明实际包含的纸芯与包装；不得计作完整卷数或自动认作废物。保留 original_ID 与接收确认；原背景依据 original_ownership 归属，不按剩余 kg 改写。

- 选定流：移交供应商的未涂刷不完整纸与木屑壁纸原卷材料
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：M_supplier_incomplete/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_goods`
- 来源：`erfurt-rauhfaser-2025`

### 过程：商店用电运行 （`power`）

#### 输入

##### 产品流

###### 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` （`store_ac`）

依据 power_amount 计量商店使用点照明、风机、吸尘器、收银、本地信息与安防设备和常规质检用电。供应商、电压与上游供电模型须按实际场址补全。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：E_MJ/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_power`
- 来源：`ghg-product-2011`

### 过程：卫生设施运行 （`hygiene`）

#### 输入

##### 产品流

###### 商店入口供应的饮用水 （`water_inlet`）

计量卫生设施与仅用水清洁设施的供水；入口表读数不得再次扣除内部回用水。

- 选定流：自来水 `e5fef5ef-cb14-4e50-b037-cbf93e30b87c`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：Water_kg/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_hygiene`
- 来源：`ghg-product-2011`

###### 供应状态的即用液体洗手皂配方产品 （`hand_soap`）

一项经核实的均一供应商配方；依据 consumable_amount 计量原来源首次使用 kg，不含另行计量的容器制造。

- 选定流：供应状态的即用液体洗手皂配方产品
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：Soap_G/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_hygiene`
- 来源：`ghg-product-2011`

###### 完整原装一次性液体洗手皂容器 （`soap_container`）

每个原容器须有实际瓶体、封口、内衬、标签与胶黏剂完整物料清单；首次开启与开启前损失互斥归属，不含容纳的皂液。

- 选定流：完整原装一次性液体洗手皂容器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：Soap_container_G/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_hygiene`
- 来源：`ghg-product-2011`

###### 供应状态的未印刷卫生纸 （`toilet_tissue`）

计量包含完整纸张配方的实际原来源纸张 kg，不使用目录定量或湿污水 kg；包装另计。

- 选定流：供应状态的未印刷卫生纸
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：Tissue_G/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_hygiene`
- 来源：`ghg-product-2011`

###### 完整原装卫生纸包装套件 （`tissue_pack`）

实际相互配套的原纸芯与外包装、标签和胶黏剂，不含卫生纸；只有实际完整物料清单与独立供应商组分背景向量均具备时才可保留为一个完整包装套件。

- 选定流：完整原装卫生纸包装套件
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：Tissue_pack_G/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_hygiene`
- 来源：`ghg-product-2011`

#### 输出

##### 废物流

###### 商店排水口排出的整体卫生污水载体 （`sanitary_effluent`）

整体液体载体包括实际溶入的皂液、纸张与污物。直接排水体积乘独立实测同状态密度；不得再扣供水或蒸发。

- 选定流：商店排水口排出的整体卫生污水载体
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：Eff_D/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_hygiene`
- 来源：`ghg-product-2011`

### 过程：残余物存储与发运 （`residual`）

#### 输出

##### 废物流

###### 接收方认可的未涂刷壁纸、原包装、空皂液容器与吸尘灰尘混合商店残余物载体 （`shop_residual`）

仅纳入实际签收认可的整体载体：未涂刷失效壁纸、实际纸芯与包装及纸箱、空皂液容器、卫生纸包装和吸尘灰尘；组分状态与危险物排除条件须匹配接收处理范围。不得自动宣称纯纸回收。 此名称指该实际整体混合载体，不是全纸材料或纯纸处理路线；原纸芯、包膜、外箱及卫生纸包装仍须纳入签署的实际组分、状态与物料清单范围。

- 选定流：接收方认可的未涂刷壁纸、原包装、空皂液容器与吸尘灰尘混合商店残余物载体
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：Waste_D/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_residual`
- 来源：`ghg-product-2011`

### 过程：网络、支付、安防与行政 （`digital`）

#### 输入

##### 产品流

###### 互联网终端连接服务 （`network`）

依据 digital_amount 计量唯一实际终端连接小时，保留预留闲置区间；只有准确阶段证据才可排除已计入的本地接入设备与电力，远端供应商资源仍保留。

- 选定流：互联网终端连接服务
- 流属性/单位：连接时间 / h
- 数量规则：Network_h/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_digital`
- 来源：`ghg-product-2011`

###### 实际执行的电子支付处理服务 （`payment_exec`）

按实际供应商执行处理小时计量，与授权成功次数独立；保留原购物篮、请求、子阶段身份及失败执行。

- 选定流：实际执行的电子支付处理服务
- 流属性/单位：处理时间 / h
- 数量规则：Payment_exec_h/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_digital`
- 来源：`ghg-product-2011`

###### 实际消耗的电子支付非处理预留容量服务 （`payment_reserved`）

计量实际消耗的预留容量小时，采用独立同阶段向量与原生 D；仅有预订不构成资源活动。

- 选定流：实际消耗的电子支付非处理预留容量服务
- 流属性/单位：预留容量时间 / h
- 数量规则：Payment_res_h/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_digital`
- 来源：`ghg-product-2011`

###### 实际执行的零售行政处理服务 （`admin_exec`）

按实际原收货、验收、退货与库存行政处理小时计量，不使用工资或交易收入。

- 选定流：实际执行的零售行政处理服务
- 流属性/单位：处理时间 / h
- 数量规则：Admin_exec_h/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_digital`
- 来源：`ghg-product-2011`

###### 实际消耗的零售行政非处理预留容量服务 （`admin_reserved`）

保留实际消耗资源的非处理阶段小时，即使没有行政任务完成也须计入。

- 选定流：实际消耗的零售行政非处理预留容量服务
- 流属性/单位：预留容量时间 / h
- 数量规则：Admin_res_h/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_digital`
- 来源：`ghg-product-2011`

###### 安防图像帧采集服务 （`security_capture`）

每个唯一实际 frame_ID 为一帧图像；原全来源帧数 D 与冻结视野分配图独立于存储。

- 选定流：安防图像帧采集服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：Capture_n/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_digital`
- 来源：`ghg-product-2011`

###### 安防录像存储预留容量服务 （`security_storage`）

按实测原预留区间计量实际配置的十进制 GB 小时；已存字节时间为独立核对项，空录像机仍保留实际容量、电力与设备来源。

- 选定流：安防录像存储预留容量服务
- 流属性/单位：数据容量时间 / GB*h
- 数量规则：Storage_GBh/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_digital`
- 来源：`ghg-product-2011`

### 过程：常规零售质检 （`qa`）

#### 输入

##### 产品流

###### 实际执行的常规壁纸零售检查处理服务 （`qa_exec`）

计量实际执行的常规身份、损坏、计数与毛质量检查小时，包含失败、中止、重复及牺牲样品工作；不得使用成功结果因子。

- 选定流：实际执行的常规壁纸零售检查处理服务
- 流属性/单位：处理时间 / h
- 数量规则：QA_exec_h/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_qa`
- 来源：`ghg-product-2011`

###### 实际消耗的常规检查非处理预留容量服务 （`qa_reserved`）

依据 processing_amount 计量实际消耗的待机与预留阶段小时；没有执行不等于没有资源。

- 选定流：实际消耗的常规检查非处理预留容量服务
- 流属性/单位：预留容量时间 / h
- 数量规则：QA_res_h/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_qa`
- 来源：`ghg-product-2011`

### 过程：未被其他来源包含的道路货运阶段 （`transport`）

#### 输入

##### 产品流

###### 载货道路货运服务 （`loaded_carriage`）

按运输模式一致的来源、托运、事件与所有者层次归属实际吨公里；供应商环境向量另行保留。

- 选定流：载货道路货运服务
- 流属性/单位：运输功 / t*km
- 数量规则：T_loaded/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_transport`
- 来源：`ghg-product-2011`

###### 空载道路货运车辆行驶服务 （`empty_carriage`）

各剩余层均按冻结的因果预留容量与距离分配实际空载车辆公里，不使用零载重吨公里。

- 选定流：空载道路货运车辆行驶服务
- 流属性/单位：车辆距离 / vehicle*km
- 数量规则：T_empty/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_transport`
- 来源：`ghg-product-2011`

###### 道路货运车辆动力运行静止服务 （`idle_carriage`）

按容量时间分配实际动力运行静止车辆小时；不得因距离为零而抹去静止来源。

- 选定流：道路货运车辆动力运行静止服务
- 流属性/单位：车辆时间 / vehicle*h
- 数量规则：T_idle/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_transport`
- 来源：`ghg-product-2011`

### 过程：接收处理与部分阶段资源 （`treatment`）

#### 输入

##### 产品流

###### 卫生污水原始进场部分的完整处理服务 （`effluent_full`）

按实际完成完整处理的唯一原始预处理进场 kg U 计量，不使用发运 D 或收货 R。

- 选定流：卫生污水原始进场部分的完整处理服务
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：Eff_U/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`

###### 认可的商店混合残余物原始进场部分的完整处理服务 （`residual_full`）

实际完成的 U 须有签署的组分与状态边界匹配证明；不设置通用回收抵扣或假定完成。

- 选定流：认可的商店混合残余物原始进场部分的完整处理服务
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：Waste_U/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`

###### 实际部分卫生污水搬运处理容量服务 （`effluent_partial`）

计量该载体类别一个已识别接收方搬运处理容量服务单元的实际原生小时，须有证明其完整原范围的合同及独立h原生B_H_s/D_H_s。依treatment_amount对互斥实际执行与实际消耗的非处理容量服务时钟小时求和；不混合person*h与device*h，不计仅预订活动。进场前、U=0或发运=0均不得抹去实际已消耗来源。原生服务范围或计量未知即不完整，不假定已取得合同。

- 选定流：实际部分卫生污水搬运处理容量服务
- 流属性/单位：合同服务容量时间 / h
- 数量规则：Eff_partial_h/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`

###### 实际部分商店混合残余物搬运处理容量服务 （`residual_partial`）

计量该载体类别一个已识别接收方搬运处理容量服务单元的实际原生小时，须有证明其完整原范围的合同及独立h原生B_H_s/D_H_s。依treatment_amount对互斥实际执行与实际消耗的非处理容量服务时钟小时求和；不混合person*h与device*h，不计仅预订活动。进场前、U=0或发运=0均不得抹去实际已消耗来源。原生服务范围或计量未知即不完整，不假定已取得合同。

- 选定流：实际部分商店混合残余物搬运处理容量服务
- 流属性/单位：合同服务容量时间 / h
- 数量规则：Waste_partial_h/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`

### 过程：完整物理对象生命周期来源 （`assets`）

#### 输入

##### 产品流

###### 完整商店建筑与固定卫生基础设施 （`building`）

结构围护、地板、天花、门、固定饰面、布线、管道、便器与洗手盆；排除所有另列的可移动设施与设备。驱动量固定为实际封闭室内服务地面水平投影多边形 m2*h，使用同一平面，不使用货架层面积或立面面积。 采用 asset_amount；每个清单实例是一个独立识别的物理对象，原生对象计数为1。

- 选定流：完整商店建筑与固定卫生基础设施
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：f_building/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整直立壁纸卷存储架 （`roll_rack`）

完整架体、层板、饰面与紧固件，不以裸金属 kg 替代。驱动量为实际预留水平货架占地 m2*h，一个对象包含全部层位，不逐层重复。 采用 asset_amount；每个清单实例是一个独立识别的物理对象，原生对象计数为1。

- 选定流：完整直立壁纸卷存储架
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：f_roll_rack/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整收银柜台 （`counter`）

整体柜体、台面与紧固件，排除另列终端。驱动量为实际预留柜台水平投影 m2*h。 采用 asset_amount；每个清单实例是一个独立识别的物理对象，原生对象计数为1。

- 选定流：完整收银柜台
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：f_counter/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整商店照明灯具 （`lighting`）

整体灯具、驱动器与光源，排除建筑布线；采用物理设备 h，按受益方预留照明端点秒数分配。 采用 asset_amount；每个清单实例是一个独立识别的物理对象，原生对象计数为1。

- 选定流：完整商店照明灯具
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：f_lighting/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整不带加热的机械通风机 （`fan`）

完整风机、电机与控制器，不包含供热、制冷或制冷剂机组；以实测服务区域并集面积分区分配物理设备 h。 采用 asset_amount；每个清单实例是一个独立识别的物理对象，原生对象计数为1。

- 选定流：完整不带加热的机械通风机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：f_fan/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整电子收银与刷卡终端 （`pos`）

一个实际集成终端配置与物料清单；排除柜台、网络接入设备与远端支付供应商。按完整预留终端秒数分配物理设备 h。 采用 asset_amount；每个清单实例是一个独立识别的物理对象，原生对象计数为1。

- 选定流：完整电子收银与刷卡终端
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：f_pos/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整本地网络接入设备 （`cpe`）

实际路由器、调制解调器或交换机集成产品物料清单含适配器；保留远端网络来源。按预留终端秒数分配物理设备 h。 采用 asset_amount；每个清单实例是一个独立识别的物理对象，原生对象计数为1。

- 选定流：完整本地网络接入设备
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：f_cpe/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整安防摄像机 （`camera`）

完整摄像机、镜头、支架与适配器，排除录像机。按原冻结的互斥视野占地分配图分配物理设备 h，包含空置预留。 采用 asset_amount；每个清单实例是一个独立识别的物理对象，原生对象计数为1。

- 选定流：完整安防摄像机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：f_camera/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整安防录像机及所装存储器 （`recorder`）

完整录像机、存储硬件及物料清单，排除摄像机；按实测预留存储容量时间分配物理设备 h，不单用已存字节。 采用 asset_amount；每个清单实例是一个独立识别的物理对象，原生对象计数为1。

- 选定流：完整安防录像机及所装存储器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：f_recorder/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整零售行政计算机 （`admin_pc`）

实际完整计算机、显示器、输入设备与适配器套件，不得同时包含在收银终端或远端行政来源。按预留端点秒数分配物理设备 h。 采用 asset_amount；每个清单实例是一个独立识别的物理对象，原生对象计数为1。

- 选定流：完整零售行政计算机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：f_admin_pc/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整常规收货与残余物称量秤 （`balance`）

完整实际秤、秤盘、控制器、电源与常规校准生命周期；一个物理设备 h 包含闲置与失败预留，不因扣除皮重而排除该设备。 采用 asset_amount；每个清单实例是一个独立识别的物理对象，原生对象计数为1。

- 选定流：完整常规收货与残余物称量秤
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：f_balance/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整常规温湿度记录仪 （`logger`）

一个实际物理记录仪及所有探头、通道与物料清单；按同时服务区域并集分配一个设备区间 h，不得每通道各分一整台。 采用 asset_amount；每个清单实例是一个独立识别的物理对象，原生对象计数为1。

- 选定流：完整常规温湿度记录仪
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：f_logger/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整商店干式吸尘器 （`vacuum`）

完整吸尘器、软管、过滤器、集尘器与物料清单。物理设备 h 包含实际闲置；执行阶段按每次实际清洁 m2 分配，实际消耗的未执行资源阶段按同次预留 m2 分配，不使用成功服务数。 采用 asset_amount；每个清单实例是一个独立识别的物理对象，原生对象计数为1。

- 选定流：完整商店干式吸尘器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：f_vacuum/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整手动卷材搬运车 （`cart`）

完整手推车、车轮与物料清单，不是道路货运车辆。按实际预留手推车区间计量物理设备 h，包含失败搬运。 采用 asset_amount；每个清单实例是一个独立识别的物理对象，原生对象计数为1。

- 选定流：完整手动卷材搬运车
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：f_cart/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整可重复使用残余物收集箱 （`bin`）

完整箱体、箱盖与配件，不使用一次性内衬；固定实测内部容积 m3*h，使用完整全受益方预留容积时间分配图。 采用 asset_amount；每个清单实例是一个独立识别的物理对象，原生对象计数为1。

- 选定流：完整可重复使用残余物收集箱
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：f_bin/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整常规外部称量容器 （`weighing_holder`）

实际完整容器封口物料清单，用作外部皮重容器，与已包含箱体秤盘区分。普通或混合用途按预留称量阶段秒数分配本对象物理设备h；专用增量研究而不纳入须预先目的和全期证明，未知不完整。 采用asset_amount，一个独立物理对象计数1。

- 选定流：完整常规外部称量容器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：f_weighing_holder/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整常规校准容积器具 （`volume_vessel`）

实际已知容积器具完整对象物料清单；普通或混合用途按预留测量阶段秒数分配物理设备h。只有预先完整来源时间目的证据才能按独立增量LCA研究排除，不自动加研究标签。 采用asset_amount，一个独立物理对象计数1。

- 选定流：完整常规校准容积器具
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：f_volume_vessel/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整常规液体温度探头 （`temperature_probe`）

实际探头显示电源物料清单，仅排除已证在记录仪内的探头；按预留测量阶段秒数分配物理设备h。普通混合用途纳入，预先证实单独研究专用才排除，未知不完整。 采用asset_amount，一个独立物理对象计数1。

- 选定流：完整常规液体温度探头
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：f_temperature_probe/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| guarded_attribution | all inventory rows | 优先采用直接实测细分：q_h=q_direct_h+q_shared*a_h，直接与共享身份互斥且全来源总量守恒。证明 q_shared=0 时省略该比值；正共享来源须有完整、有限、正的同阶段同单位全受益方驱动量，包含失败与未用预留。未知不等于不存在。各方法已固定驱动量，不使用货币销售或成功 Q。凡使用处原生 D、预期寿命 L、最终全历史 E 与最终 Q 仍须为正；直接分支不得豁免。 | ghg-product-2011 |
| transport_layers | loaded_carriage; empty_carriage; idle_carriage; assets; failed_original | 在来源→托运→事件→原目的所有者每条边均使用同一模式驱动量：载货为实际载重 t*实测区段 km，空载为出发前冻结因果预留容量*空载 km，动力运行静止为冻结容量*实际闲置 h。适用性固定为受质量约束的车辆载重 kg，须有技术与运行许可载重、实际皮重和实测货物记录证明质量为约束；容积或其他约束路线须经审查扩展，不得等份分配。kg/1000=t 与秒/3600=h 仅转换一次。保留全部失败与未用预留；空载下层不得出现当前载体质量0/0。每个已精确分配范围从实际已分配活动开始，不从全来源开始；只跳过已记录完成的层，并保留独立供应商 B/D。模式、直接共享集合与各边均守恒活动。 载重称量采用两种互斥实测模式。CARGO_GROSS：独立称已识别的实际托运货物对象集，payload_kg=cargo_gross_kg-external_weighing_holder_tare_kg，只扣实际不随货运输的外部称重托具皮重。VEHICLE_DIFFERENCE：payload_kg=loaded_vehicle_gross_kg-matched_operating_vehicle_tare_kg，须匹配同一车辆配置、实际乘员司机、燃料、工具与运行装备及称量时刻；实际差异须记录并各修正一次。货物毛重不得再扣车辆皮重。实际制造商原包装与随载托盘、手推车、容器须准确匹配供应商原生载重定义：若纳入其运输载重，保留实际kg；若排除，独立测对应实际对象集kg并仅移出一次，但完整来源与运输责任须在其他对应处保留。全受益托运和来源载重图在每层采用同一声明对象集与基准，并对账独立实测车辆载重；皮重状态时刻或供应商基准不匹配即不完整。名义卷尺寸、网页运输重量2.621kg、来源制造质量或目录箱数都不能提供载重。匹配实际kg/1000=t仅转换一次。 VEHICLE_DIFFERENCE中独立实测operating_state_correction_kg为载货时减皮重时非货物运行质量；matched_operating_vehicle_tare_kg=measured_operating_vehicle_tare_kg+operating_state_correction_kg，再仅用所示差值一次。实载独立闭合为independent_vehicle_payload_kg=sum_all_provider_matched_payload_kg+sum_disjoint_provider_excluded_loaded_object_kg，余量为观察减核算；供应商基准排除实际随载对象时不能强令纯货物相等。其运输可能已含于实际完整供应商阶段；任何另行展开前须有准确包含重叠证明，不自动另乘运输因子。 | ghg-product-2011 |
| asset_lifetime | assets | 每个实际 a 为一个物理对象（计数1），具有均一型号、物料清单与完整原生供应商 D；e 与 L 均采用卡片固定几何与物理区间 h 的相同单位。制造安装、独立运输、每次实际维护校准更换和末端处理阶段，先各自按原生 n_s*B_s/D_s 或实际 RAW V_s 恢复，再求 V_a=sum互斥V_s；不得将单对象事件再除多对象制造 D。只有另行实测时才排除运行电力与卫生耗材；包内维护水、污水、能源与运输不得重复。当前 f_ah=e_recorded_ah/L_expected，预期 L 不得小于已观察总暴露；仅最终退役时使用 f_final_ah=e_actual_ah/E_allhistory。任何物料清单、来源或寿命更正均须以 delta_h=f_new_ah*V_new_a-f_old_ah*V_old_a 替换全部历史池原分子，再用原 Q。运行中更正不得将历史归一到1。未解释余量不完整，不得派给退役受益方。末端载体仅乘同一寿命份额一次；整体净重直接称量与物料清单重建互斥，不得重复扣已取出部件。 建筑退役末端量为实际接收方认可的拆除材料载体，须有实测状态、组分物料清单与接收边界，不是在接收方的完整建筑。各拆除载体来源部分保留在V_a内，采用独立处理运输原生D和一次寿命份额。 | ghg-product-2011 |
| source_firstuse | hand_soap; soap_container; toilet_tissue; tissue_pack | 每个原皂液或纸张来源 c 固定实际原参考质量 m0_c 与实际供应商组分向量及原生 D，不用名义填充或定量。先恢复整体 V_c=actual_native_extent_c*B_c/D_c 再归属。G_ch=sum互斥实际首次使用直接来源kg + 共享首次使用来源kg*(同次卫生事件personseconds_h/all_personseconds) + 互斥使用前损失来源kg*(冻结预留原来源kg_h/all_reserved_sourcekg)。精确所有者损失保留实际量并排除共享集合；证明无共享或使用前损失时跳过比值。投入活动 G_c 是来源 kg，环境贡献只计一次 (G_ch/m0_c)*V_c。完整原来源状态台账包含累计最终输出与确认遗失，以及当前互斥的原封未用、已开未用、溶液、膜层、工具与在存状态；状态变化替换旧状态，不得将已用→冲洗再次计数。新增冲洗水与污物不是配方来源 kg。带符号余量=可用来源kg减已核算来源kg，负值为过量核算；须调查，不得将余量加回观察侧。包装按每个容器或套件独立计数1，在首次开启与开启前整体损失中互斥选一；共享时按冻结预留同原容器或套件数分配。完整包装向量排除已包含的皂液或纸张制造，须有实际 B/D 证明，不得任意按质量拆环境向量。 | ghg-product-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_original; retail_service; supplier_intact; supplier_incomplete | 原卷与实物事件台账 | original_ID; pool_ID; version; event_ID; event_time; acceptance_state; acceptance_revocation_ID; financial_only_flag; customer_purpose; period_start; period_end; event_class; C_open; C_close; N_supplier_in; N_customer_return; N_internal_in; N_gross_handover; N_supplier_out; N_internal_out; N_condemned; N_confirmed_missing; gross_kg; tare_kg; net_kg; state; recipient_ID; receiver_acceptance; core_wrap_inclusion; external_custody_state; N_stateconverted; M_open; M_close; M_converted_actual; M_customer_return; M_internal_in; M_supplier_out; M_external_handover; M_internal_out; M_condemned; M_sample_exit; M_confirmed_missing; retained_portion_ID; pair_start_time; pair_end_time; pair_start_gross_kg; pair_start_tare_kg; pair_start_net_kg; pair_end_gross_kg; pair_end_tare_kg; pair_end_net_kg; event_free_proof_ID; calibration_ID; clock_ID; environment_log_ID; original_count; supplier_BOM; source_ID; source_version; original_D; W_mode; W_raw; W_normalized; W_native_extent; inbound_stage_ID; inbound_activity; inbound_B; inbound_D; inbound_contained_flag; responsibility_state; carton_ID; carton_actual_rollcount; carton_component_vector; component_overlap_ID; actual_custodian_ID; actual_custody_location; continuing_WI_responsibility_proof_ID; responsibility_unknown_flag; responsibility_resolution_event_ID; actual_SKU; EAN; lot_ID; manufacturer_site_region; paper_fibre_recycled_evidence; wood_species_grade_evidence; additive_formulation_evidence; manufacturing_route; W_native_basis; W_native_unit; original_measured_area_m2; original_measured_net_kg; original_measurement_basis; original_quantity_measurement_evidence; individual_pack_BOM; core_or_no_core_proof; original_length_width_label; store_branch_ID; consumer_channel_proof; physical_till_record; carton_opening_ID; actual_carton_original_IDs; supplier_dispatch_gate; supplier_receiving_gate; original_source_count; supplier_return_state; actual_discard_decision; original_pool_revision_ID | 收货时取得实际纸纤维再生链、木材物种等级添加剂配方和制造路线供应方原件、完整纸芯包装BOM及来源COUNT/AREA/MASS原生定义。AREA取得校准实际生产逐卷长宽表计记录，不展开待售卷；预先指定牺牲原卷可按qa_scope完整展开测量。MASS采用同状态校准毛皮重，独立实测实际排除对象部分及供应方基准。保留实际状态水分温度、原始校准和不确定性。在供应商发运与零售商收货时记录每个原卷身份，实际计数原卷与箱内原卷，拍摄实际标签、EAN、批次和原封卷状态，取得实际纸芯或无芯、卷包装与共享外箱分配的签署完整物料清单。每次保管、验收与状态事件独立记录实物移动、有效性、买方渠道和实际接收状态。不完整退回载体用校准秤称毛重减实际外部称量容器皮重，不用网页运输重量。独立盘点期初期末商品并追溯当前 S/F/T/O。关联原生 D 与完整发运及独立入场原记录，不从库存闭合反推基线。不完整材料期初期末库存、实际转换退回转移判废样品遗失部分独立称重；无事件保留部分端点毛皮净重时刻与校准时钟环境关联独立采集。 采用 service_count/custody_balance/original_ownership；原始量在共同Q前保留，唯一实物移动与唯一责任独立 | 有身份的原卷与事件计数；载体毛皮净kg；标签m/m2仅核配置，另按original_ownership实测原卷m2/kg来源范围；B交换单位与原生D单位分开 | 每次原卷收货、移动、状态更正与交接；期初期末独立盘点 | 预先确定的全同批次池，含失败、关闭、闲置、零产出期及所有后续原更正 | 实际供应商发运、门店收货、货架与收银及具名退回接收方 | 每参考流 | 实际标签、物料清单、批次、门店消费者证据，签署收验退记录、独立计数、秤与时钟校准以及原始B/D来源阶段回执 |
| cp_power | power | store_ac | 表计读数与功率积分台账 | meter_ID; parent_meter_ID; circuit_ID; power_mode; opening_register; closing_register; reset_correction; replacement_correction; interval_start; interval_end; mean_W; delta_seconds; kWh_direct_h; kWh_shared; source_phase; occupancy_seconds_h; all_occupancy_seconds; reserved_seconds_h; all_reserved_seconds; served_floor_m2h_h; all_served_floor_m2h; contained_stage_quantity; calibration_ID; clock_ID; pool_ID; version; source_ID; source_stage_ID; direct_shared_partition_ID; absence_proof_ID; unknown_flag | 各表计回路保留原始起止读数、每次复位更换区间、序号与父子嵌套图。互斥记录仪模式保留校准后的实际平均W及每个独立秒区间与缺口时间。在因果细分前计量实际执行、闲置和固定来源；保留完整直接共享全受益时钟与地面多边形。不用设备名义瓦数，也不重复积分时长。 power_amount 与 guarded_attribution；守恒全部同单位来源池后按参考流归一 | kWh读数；W；s；设备或端点s；服务地面m2*h；归属MJ；B与D单位分开 | 每个读数区间、复位、更换或合格记录仪区间，覆盖所有运行状态 | 原全期，含营业、关闭、闲置、失败、预留与全部子表区间 | 实际门店使用点回路与准确供应商重叠阶段 | 每参考流 | 表计拓扑、校准分辨率与不确定性、原始区间与时钟同步、分配图及全阶段合同 |
| cp_hygiene | hygiene | water_inlet; hand_soap; soap_container; toilet_tissue; tissue_pack; sanitary_effluent | 卫生访问、液体与原耗材来源台账 | occasion_ID; user_ID; ingress_time; egress_time; purpose_cell_ID; purpose_ID; personseconds_h; all_personseconds; inlet_meter_ID; drain_meter_ID; water_mode; opening_register; closing_register; reset_correction; replacement_correction; V_inlet; V_drain; density_sample_ID; gross_liquid_kg; vessel_tare_kg; known_volume_m3; actual_temperature; representative_solids; rho_inlet; rho_effluent; water_direct_h; water_shared; eff_direct_h; eff_shared; calibration_ID; clock_ID; source_c; source_portion_ID; m0_c; actual_native_extent_c; B_c; D_c; source_state; receipt_gross_kg; receipt_tare_kg; receipt_net_kg; firstuse_direct_kg; firstuse_shared_kg; preuse_direct_loss_kg; preuse_shared_loss_kg; reserved_sourcekg_h; all_reserved_sourcekg; source_final_exports_kg; source_confirmed_missing_kg; source_current_stock_kg; container_ID; pack_set_ID; pack_BOM; pack_B; pack_D; first_opening_ID; preopening_loss_ID; pack_direct_count_h; pack_shared_count; frozen_reserved_count_h; all_reserved_count; retained_portion_ID; pair_start_time; pair_end_time; pair_start_gross_kg; pair_start_tare_kg; pair_start_net_kg; pair_end_gross_kg; pair_end_tare_kg; pair_end_net_kg; event_free_proof_ID; environment_log_ID; pool_ID; version; source_ID; source_stage_ID; direct_shared_partition_ID; source_available_kg; source_final_destination_ID; source_baseline_revision_ID; actual_absence_ID | 观察一次实际使用者进入离开事件及冻结的全目的时间格。入口与排口独立读数并记录复位更换修正。密度按实际温度及代表性固体，用校准已知容积容器毛皮净液称重，不用默认密度；实际容器探头称量容器须采用具名条件普通资产卡，或预先证明独立增量研究专用并保留实际完整来源时间边界；用途未知仍不完整。使用前称量实际原收货和每次直接或共享取用；记录原容器套件数、首次开启、损失、完整供应商组分B/D与全部当前来源库存及最终去向。独立称量无事件同保留部分端点并记录时间和环境日志关联。不从通用皂液名称推配方，不从湿载体推来源质量。 依 sanitary_amount/source_firstuse/consumable_amount 优先直接归属，来源kg、实物载体kg与原包装数分开；仅按参考流一次 | 访问事件容器套件计数；s；液体m3；kg/m3；温度degC；来源与毛皮净kg；供应商原生D及B交换单位 | 每次访问、表计区间复位、同状态密度样、原收货取用开启损失及每次库存状态转换；无事件配对端点 | 完整访问时钟与跨全部池期间退回的原皂液纸张容器持续历史 | 实际门店卫生入口排口与使用区域及原供应商接收方关口 | 每参考流 | 校准表计秤容积温度与时钟、实际完整目的图、原组分物料清单向量计数、来源状态去向守恒及签署废物准入 |
| cp_residual | residual | shop_residual | 整体残余物载体实物台账 | carrier_ID; consignment_ID; source_owner_map; dispatch_gross_kg; dispatch_tare_kg; dispatch_net_kg; H_open; H_close; received_condemned_kg; physical_returned_waste_kg; actual_additions_kg; dispatch_kg; sample_exit_kg; confirmed_missing_kg; retained_portion_ID; pair_start_time; pair_end_time; pair_start_gross_kg; pair_start_tare_kg; pair_start_net_kg; pair_end_gross_kg; pair_end_tare_kg; pair_end_net_kg; event_free_proof_ID; receiver_ID; signed_constituent_acceptance; calibration_ID; clock_ID; environment_log_ID; pool_ID; version; original_ID; source_portion_ID; sample_ID; return_attempt_ID; source_stage_overlap_ID | 每次实际发运退回及独立期初期末盘点均称同状态整体载体毛皮净重；保留来源部分与实际签署接收准入。直接净发运量不得再按产生或库存修正。独立观察新增、样品、遗失事件及无事件保留部分端点质量时间，不以闭合求湿变化或排放。 residual_amount；原始直接载体分子只归属一次后按参考流；保管计数另行保留 | 整体载体与来源部分kg；独立原卷计数；UTC时间戳与s；带符号余量kg | 每次载体移动、取样、状态变化和独立期初期末；端点区间无移动 | 全累计载体历史，含失败、退回、在存载体与当前独立期末 | 门店在存废物区、实际发退关口与具名接收方 | 每参考流 | 秤皮重时钟校准、照片状态物料清单、独立库存端点实测、签署接收以及确认遗失与带符号余量证据 |
| cp_digital | digital | network; payment_exec; payment_reserved; admin_exec; admin_reserved; security_capture; security_storage | 原连接采集容量与处理阶段台账 | connection_ID; endpoint_ID; connection_source_h; assigned_connection_h; reserved_endpoint_seconds_h; all_reserved_endpoint_seconds; frame_ID; capture_source_ID; original_frame_count; B_capture; D_capture; FOV_map_ID; FOV_m2_h; all_FOV_m2; storage_source_ID; provisioned_bytes; reserved_byte_seconds_h; all_reserved_byte_seconds; stored_byte_seconds; interval_seconds; byte_unit; storage_B; storage_D; network_B; network_D; source_ID; stage_ID; applied_layers; pool_ID; version; sum_all_actual_direct_connection_h; capture_direct_n_h; capture_shared_n; storage_direct_GBh_h; sum_all_actual_direct_storage_GBh; direct_source_partition_ID; exact_owner_quantity_proof; request_ID; request_type; parent_request_ID; request_start_time; purpose_ID; attempt_ID; stage_state; source_extent_h; actual_assigned_h; direct_owner_map; shared_resource_h; phase; occupancy_seconds_h; all_occupancy_seconds; reserved_processing_seconds_h; all_reserved_processing_seconds; execution_clock_start; execution_clock_end; consumed_resource_proof_ID; B_exec; D_exec; B_res; D_res; native_unit; overlap_ID; frozen_capture_zone_polygon; empty_FOV_reservation_ID; actual_request_count; direct_shared_partition_ID; absence_proof_ID; unknown_flag | 读取实际供应商原生单位来源合同及原活动范围、D、B。记录唯一连接区间端点预留、每个实际frame_ID及原冻结互斥视野图、实际配置字节容量区间及全受益方预留；另保留实际已存字节时间核对。从实际处理时钟独立测执行与已消耗非处理来源h，绑定原请求、子尝试、阶段以及顺序占用或冻结预留图。通用互联网包不能替代支付行政采集存储，不统一排除本地或远端。 digital_amount 与 processing_amount；先原生标量，分来源阶段恢复B/D，仅采用剩余固定层后按参考流 | 连接处理与预留资源h；请求尝试与帧计数；视野m2；字节；容量byte*s和GB*h；占用预留s；B交换单位及D原生单位 | 每个原请求子阶段采集及互斥连接容量区间，保留实际时钟采样间隔与缺口 | 全部采集保留来源期历史，含闲置失败零成功与空预留 | 实际本地端点摄像机录像机与具名远端支付行政网络存储来源边界 | 每参考流 | 原合同来源向量原生D、实际时钟帧数视野多边形容量预留及完整来源阶段重叠守恒审计 |
| cp_qa | qa | qa_exec; qa_reserved | 原常规检查阶段与环境观察台账 | request_ID; request_type; parent_request_ID; request_start_time; purpose_ID; attempt_ID; stage_ID; stage_state; source_ID; source_extent_h; actual_assigned_h; direct_owner_map; shared_resource_h; phase; occupancy_seconds_h; all_occupancy_seconds; reserved_processing_seconds_h; all_reserved_processing_seconds; execution_clock_start; execution_clock_end; consumed_resource_proof_ID; B_exec; D_exec; B_res; D_res; native_unit; applied_layers; overlap_ID; pool_ID; version; original_ID; sample_ID; sample_original_ID; actual_sample_fate; environment_log_ID; logger_asset_ID; probe_ID; zone_ID; timestamp_UTC; temperature_degC; RH_percent; actual_cadence_s; gap_start; gap_end; gap_reason; coverage_start; coverage_end; clock_sync_record; calibration_ID; resolution; uncertainty; actual_storage_release_spec; measurement_purpose | 常规请求申请或预留前识别原卷、样品与目的；实际执行和消耗资源的非处理阶段分别记录时钟。核对标签、EAN、批次、完整状态及实际计数与校准常规秤毛包装kg。保留存储全期实际温湿度探头、区域、时刻、值、间隔、缺口、覆盖、校准和时钟关联，不只收货温度。依据实际放行规格核实阴凉干燥直立存放，不用施工数值。牺牲 original_ID 独立于待售原卷并有实际样品去向。预先记录专用研究目的及后来普通或混合用途开始，不得永久按研究排除。 依据 processing_amount 计实际QA h；原环境记录只作核对关联，不新增记录仪设备负担；仅按参考流一次 | 实际执行非处理资源h；原卷请求样品数；实测degC与RH%；UTC与s；毛皮净kg；B与原生D单位 | 每个原请求与子阶段；校准的全期实际记录间隔、每个缺口和原卷样品状态事件 | 完整存储零售池以及失败中止重复预留和全部相关原卷样品历史 | 实际门店收货存储质检区、普通秤记录仪及实际外部检查阶段 | 每参考流 | 原目的请求样品链、实测校准时钟与记录值间隔缺口、实际批次放行规格、原来源原生D及准确本地重叠 |
| cp_transport | transport | loaded_carriage; empty_carriage; idle_carriage | 原行程区段模式与已用层台账 | trip_ID; segment_ID; mode; vehicle_ID; allowable_payload_kg; actual_tare_kg; binding_capacity_proof; observed_distance_km; payload_kg; predeparture_reservation_ID; frozen_capacity_kg; powered_idle_seconds; source_activity; source_scope; actual_assigned_activity; layer_ID; parent_ID; child_ID; child_mode_driver; all_sibling_mode_driver; direct_activity; shared_activity; applied_layers; routing_owner; original_ID; purpose_ID; provider_B; provider_D; provider_native_unit; contained_stage_ID; source_ID; stage_ID; pool_ID; version; payload_weighing_mode; cargo_object_set_ID; cargo_gross_kg; external_weighing_holder_ID; external_weighing_holder_tare_kg; loaded_vehicle_gross_kg; matched_operating_vehicle_tare_kg; operating_configuration_ID; loaded_weigh_time; tare_weigh_time; occupants_fuel_tools_state; operating_state_correction_kg; provider_payload_basis; provider_included_object_IDs; provider_excluded_object_IDs; excluded_object_measured_kg; original_packaging_object_IDs; co_carried_carrier_IDs; same_payload_basis_proof_ID; independent_vehicle_payload_kg; payload_balance_residual_kg; measured_operating_vehicle_tare_kg; noncargo_loaded_time_mass_kg; noncargo_tare_time_mass_kg; sum_all_provider_matched_payload_kg; sum_disjoint_provider_excluded_loaded_object_kg; excluded_object_freight_containment_proof_ID; reservation_time; all_beneficiary_reservations; driver_qualification_ID; route_start_time; route_end_time; actual_direct_quantity_proof; zero_stage_absence_ID; unknown_flag | 保留实际路线里程表或GNSS距离与动力静止时钟。使用前固定payload_weighing_mode。CARGO_GROSS独立称实际已识别托运对象集，只扣实际外部托具皮重，不扣车皮。VEHICLE_DIFFERENCE独立称载货整车毛重与实际同车辆配置运行皮重，保留两时刻匹配乘员燃料工具装备记录；matched_operating_vehicle_tare_kg=measured_operating_vehicle_tare_kg+operating_state_correction_kg，带符号修正为独立观察的载货称量时非货物质量减皮重称量时非货物质量。相同状态零修正须证据，不是默认。保留原包装和随载载具身份实际kg及准确供应商原生载重基准；只有独立实测对应对象才可从该基准排除一次，同时保留其来源与运输包含证明。独立车辆实载须对账全匹配供应商货物加互斥已排除随载对象，不只对账货物总量。核实际技术运行质量容量，冻结所有因果出发前预留容量图含失败未用目的。每个来源托运事件所有者层均记录模式匹配驱动量、完整同级分母、实际已分配量与已用层。省略前核空载静止供应商覆盖，未知不完整。不用名义运输质量或目录数量。 transport_layers/transport_amount；原生标量活动与恢复向量分开，每个剩余匹配层仅一次；按参考流 | 实际货物外托具与车辆毛重运行皮重kg；带符号非货物修正kg；实际原包装随载对象kg；预留kg_capacity；实测km；s/h；标量t*km、vehicle*km、vehicle*h；独立B交换单位和D原生单位 | 每次行程区段预留及动力静止区间，全部层级归属与更正 | 全部实际入场反向失败废物及已路由资产工作来源运输，含空载闲置和未用预留 | 实际供应商门店资产支持与接收路线端点及准确关口时间分区 | 每参考流 | 校准实际货物托具或整车匹配皮重称量对象集及时间状态记录；签署供应商载重基准组分包含；独立实际载重闭合、实际容量预留路线时钟与完整模式图原生B/D |
| cp_treatment | treatment | effluent_full; residual_full; effluent_partial; residual_partial | 接收方原进场完成、物理在场阶段与已消耗非处理容量服务台账 | receiver_ID; carrier_ID; consignment_ID; original_portion_ID; dispatch_D_kg; receiver_R_kg; returned_carrier_kg; completion_ID; completion_state; original_preintake_U_kg; source_U_kg; child_U_kg; all_sibling_U_kg; treatment_scope; actual_assigned_treatment; applied_layers; B_U; D_U; source_ID; stage_ID; pool_ID; version; service_capacity_unit_ID; carrier_class; actual_service_contract_ID; native_service_capacity_definition; native_h_scope_proof_ID; service_clock_ID; actual_start_s; actual_end_s; actual_resource_consumption_proof_ID; stage_phase; B_H_s; D_H_s; partial_source_mode; already_expanded_V_s; whole_stage_source_conservation_ID; local_contained_overlap_ID; portion_gross_kg; portion_tare_kg; portion_net_kg; portion_sample_time; portion_entry_time; portion_exit_time; actual_cadence_s; qualified_response_ID; gap_start; gap_end; gap_reason; coverage_proof; sampling_uncertainty; reservation_ID; reservation_created_time; reservation_request_ID; reservation_purpose_ID; reservation_carrier_partition_ID; predeparture_or_preapplication_frozen_reserved_capacity_kg; reserved_capacity_unit; causal_capacity_proof_ID; actual_consumed_reservation_start; actual_consumed_reservation_end; actual_consumed_reservation_overlap_seconds; failed_unused_reservation_map_ID; layer_ID; parent_ID; child_ID; driver_mode; child_matching_g; all_sibling_matching_g; direct_assigned_n_s_h; all_direct_assigned_n_s_h; remaining_shared_n_s_h; actual_FINAL_OWNER_assigned_n_s_h; assigned_scope_quantity_proof_ID; same_stage_driver_cell_IDs; shared_zero_absence_proof_ID; original_owner_ID; original_pool_ID; original_version; old_partial_inclusion_ID; new_full_containment_proof_ID; V_full_new_h; V_partial_new_h; V_full_old_h; V_partial_old_h; original_Q; interval_mean_net_kg; interval_seconds; interval_start_time; interval_end_time; instrument_timeweighted_mean_record_ID; averaging_window_proof_ID; independent_response_challenge_ID; portion_split_merge_event_ID; portion_source_lineage_ID; assigned_treatment_native_unit; calibration_ID; clock_ID; source_portion_lineage; actual_assigned_quantity_proof; zero_shared_absence_ID; unknown_flag | 独立称接收方原始预进场，分别保留D/R/U、退回完成部分与签署组分状态范围。各部分服务须先核实际原合同服务容量单元、其时钟h及原生D_H_s、完整同来源B_H_s、原来源范围与准确全阶段边界，再使用h卡；不得改用员工或设备h，不声称已有合同。每单元阶段记录一条互不重叠原容量服务时钟、实际起止、资源消耗证据、直接与已用层量，即使载体尚未进场或无发运和U也保留。PRESENT阶段在入出事件边界独立采同保留阶段部分：校准毛皮净kg、样本时刻、实际响应间隔缺口与区间覆盖，积分实际kg*s，不外推或由闭合反推停留。已消耗NONPROCESSING阶段保留预先签署的原因果kg_capacity预留、原请求目的载体图、实际消耗重叠起止时长及资源证据，含全部失败未用预留；每剩余层均采用匹配kg_capacity*s。证明仅预订无消耗不造来源，未知仍不完整。准确原生n_s_h与n_s_h*B_H_s/D_H_s向量独立保留。核同阶段全所有者图与全来源闭合、完整部分阶段互斥，以及后来完整处理包含阶段时替换全部原池向量。 PRESENT记录原校准质量样本和仪器记录时间加权interval_mean_net_kg、interval_seconds及准确平均窗口，覆盖完整同部分入出分合边界；用已知独立挑战质量时间路径核响应间隔。求sum(interval_mean_net_kg*interval_seconds)，不以收货端点质量或缺口外推代替。实际部分已分配范围须明确原生单位。 treatment_amount：完整层仅U；先直接实际原生容量h，余层均按PRESENT的kg*s或已消耗NONPROCESSING的kg_capacity*s；来源与原生D独立；历史替换后最终仅按参考流一次 | 独立D/R/U与退回原载体kg；一条服务时钟的原生合同服务容量h与秒；实测部分毛皮净kg与采样s；PRESENT的kg*s；NONPROCESSING预留kg_capacity*s；原生h的D_H_s与环境B_H_s交换单位分开 | 每次原进场退回完成与容量单元来源阶段；每实际消耗时钟区间；PRESENT实际合格间隔及入出事件边界样；NONPROCESSING原预留与每消耗重叠；每次后续来源纳入替换 | 完整原载体请求容量来源历史，含进场前、无发运无U、失败未用预留、被拒退回及全部部分完整替换期 | 具名实际接收方服务容量资源范围与预进场实际处理位置；原进场前预留消耗可以实物早于接收，须有准确来源时钟证据 | 每参考流 | 实际完整来源合同原生容量h定义D/B范围与真实消耗时钟；签署原因果预留；校准预进场部分kg及样本间隔缺口证据；完整全所有者驱动来源闭合及原完整部分包含替换回执 |
| cp_assets | assets | building; roll_rack; counter; lighting; fan; pos; cpe; camera; recorder; admin_pc; balance; logger; vacuum; cart; bin; weighing_holder; volume_vessel; temperature_probe | 单个物理对象生命周期与暴露持续台账 | asset_ID; inventory_row_id; model; BOM; native_object_count; native_D; stage_ID; stage_native_extent; stage_B; stage_D; stage_RAW_V; source_mode; source_ID; constituent_ID; event_ID; interval_start; interval_end; physical_device_h; geometry_polygon_ID; geometry_m2; internal_volume_m3; direct_exposure_h; shared_device_h; map_ID; target_driver; all_driver; driver_unit; expected_L; observed_e_h; all_history_E; old_f_h; old_V_a; new_V_a; pool_ID; version; retirement_ID; terminal_gross_kg; terminal_tare_kg; terminal_net_kg; terminal_mode; removed_part_ID; calibration_ID; clock_ID; stage_native_unit; full_object_original_D_proof; all_history_pool_Q; all_history_exposure_record_ID; expected_life_evidence; driver_geometry_measurements; lifecycle_overlap_ID; absence_evidence_ID; unknown_flag | 逐件盘点实际具名对象型号物料清单并计数1，核实完整原生供应商参考和全部来源阶段。按实际顶点尺寸测卡片固定几何多边形与箱体内部容积，e/L 使用同对象与排除项。观察一条实际物理时间线及完整直接共享固定驱动量图、所有闲置关闭失败受益方和预期总寿命证据。保留每次原维护校准运输末端原生活动B/D或展开RAW向量及准确包含阶段。更正或最终退役时用新旧向量份额与原Q重算全部历史池；实际末端载体独立称重，直接与物料清单模式互斥。 asset_lifetime/asset_amount；同对象固定e/L仅一次，各阶段自己的原生nB/D，全历史替换后按原参考流 | 一个物理对象计数；完整原生阶段活动与D单位；物理设备h；平面m2*h或内部m3*h；驱动秒m2或byte*s；向量交换单位；末端kg | 每个原资产阶段暴露区间及每次维护物料清单寿命退役更正，覆盖全历史 | 完整对象自原发运安装至预期寿命和最终实际退役的全寿命，含全部受益方池 | 实际门店对象与准确制造维护运输末端阶段边界 | 每参考流 | 实际完整对象物料清单来源参考、几何时钟驱动校准证明、完整历史暴露与预期寿命证据、原阶段回执及替换差额 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_count | retail_service | Q=原预先确定池中当前有最终有效合格客户验收的不同 original_ID 数。退回且撤销验收时仅从 Q 移除该原卷一次；后续再售只恢复一个最终有效服务，不增加原卷。仅财务退款或折扣但验收仍有效时 Q 不变。隔离本身不是撤销。在观察前冻结同型号同批次池并保留所有关闭、闲置、失败和零销售期间。延迟更正须替换原池分子及 Q 与去向并保留原事件日期；Q=0 不可归一，不能抹去。 | original_ID; pool_ID; version; event_ID; event_time; acceptance_state; acceptance_revocation_ID; financial_only_flag; customer_purpose; period_start; period_end | Q | erfurt-rauhfaser-2025; schupp-specialist-retail |
| custody_balance | retail_service; supplier_intact; supplier_incomplete | 仅完整商品类计数台账：C_pred=C_open+N_supplier_in+N_customer_return+N_internal_in-N_gross_handover-N_supplier_out-N_internal_out-N_condemned-N_stateconverted-N_confirmed_missing。上述数仅含完整原卷保管类别。按唯一(original_ID,event_ID)实物移动计数；毛交接包含已验收与从未验收事件，不得再扣未验收。无移动撤销不改变保管。只拆包装不改变完整类别。首次实际破坏性或不可恢复的完整转不完整材料，通过N_stateconverted移除一个完整原卷，不得将同事件又计判废。式中N_supplier_out和N_customer_return仅计完整原卷；不完整余料采用下述独立kg台账。判废只将完整商品转在存废物一次，随后废物发运不是第二次商品出库。同内部转移身份在汇总抵消。C_close独立观察，residual_count=C_close-C_pred，正值为未核算多出。不完整商品载体台账M_pred=M_open+M_converted_actual+M_customer_return+M_internal_in+M_wet_delta-M_supplier_out-M_external_handover-M_internal_out-M_condemned-M_sample_exit-M_confirmed_missing；residual_material_kg=M_close-M_pred，符号同为观察减预测。全部kg须为独立实测实际整体同状态部分，不得以名义因子把转换原卷参考数变kg。M_wet_delta采用无事件同保留部分独立起止毛皮净重、时刻校准环境证明，不从闭合反推。材料状态转移保留original_ID及实际芯包装包含状态。M_supplier_incomplete=sum实际发运M_supplier_out；N_supplier_intact=sum实际完整供应商交接事件。已实际向外交接原卷，不因后来无移动F或撤销再次出库；外部失效是保管接收快照，不新增当期流。 M_wet_delta=sum(pair_end_net_kg-pair_start_net_kg)，只覆盖完整互斥无事件同保留部分区间；各端点net=gross-tare，须另有独立整体期末。 | original_ID; event_ID; event_class; event_time; C_open; C_close; N_supplier_in; N_customer_return; N_internal_in; N_gross_handover; N_supplier_out; N_internal_out; N_condemned; N_confirmed_missing; gross_kg; tare_kg; net_kg; state; recipient_ID; receiver_acceptance; core_wrap_inclusion; external_custody_state; N_stateconverted; M_open; M_close; M_converted_actual; M_customer_return; M_internal_in; M_wet_delta; M_supplier_out; M_external_handover; M_internal_out; M_condemned; M_sample_exit; M_confirmed_missing; retained_portion_ID; pair_start_time; pair_end_time; pair_start_gross_kg; pair_start_tare_kg; pair_start_net_kg; pair_end_gross_kg; pair_end_tare_kg; pair_end_net_kg; event_free_proof_ID; calibration_ID; clock_ID; environment_log_ID | C_pred; residual_count; N_supplier_intact; M_supplier_incomplete; M_pred; residual_material_kg; M_wet_delta | erfurt-rauhfaser-2025 |
| original_ownership | failed_original; loaded_carriage; empty_carriage; idle_carriage | 每个供应商原卷 c 按原来源、物料清单与版本只保留当前唯一 S/F/T/O，独立于实物移动。S=有效服务；F=零售商实际失效、消耗或判废责任，含牺牲质检；T=随具名接收方继续的转移；O=原W/I责任未解决或未知，与当前物理位置或是否在店保留无关。开封或损坏退回不自动为 F 或废物；须查实际验收、丢弃与接收方责任。N_F 计不同 F original_ID。failed_original 的 N_F/Q 采用实际每原卷整体制造 W_F/N_F 展开，须按下述实际实测COUNT/AREA/MASS基准具备完整供应商同原生单位D；穷尽证明 N_F=0 时两者均省略，不算0/0。独立原入场 I_c 先按自己的实际原生载货、空载、静止或手工搬运阶段及 D 恢复，F 仅选 I_c 一次。W已含I 与独立 I 互斥；捆绑时须证实实际阶段分离，否则不完整。成功 S 仅进 GOODS。整体 W 只有组分向量与实际原外箱卷数守恒均证明时才含纸芯、包装和共享外箱制造；整体 W 与独立组分组装互斥，不按质量拆环境向量。后续来源或批次基线更正须替换 W/I、来源数、S/F/T/O 及全部历史，不作为废物调整。 O可以实际由客户、供应商、承运方或其他接收方在外部持有。仅有实物退给供应商或具名接收方，但未核实其继续承担W/I责任，不能证明T；须保留O及未结完整原来源历史，不得把负担当零。实物保管和移动仍采用独立带单位计数与kg台账。责任解决后替换原责任记录及全部依赖历史分子版本，不虚构实物事件。  每个完整原卷制造来源按实际供应方参考确定W_native_basis：COUNT取W_native_extent=1原卷；AREA取可追溯实际生产逐卷长宽表计记录的独立观察original_measured_area_m2，或预先指定牺牲原卷完整展开后校准长乘宽；MASS取匹配供应方对象集的独立校准同状态original_measured_net_kg，实际排除托具纸芯包装部分须独立实称。恢复W_c=W_native_extent*W_normalized/original_D，original_D为完全相同单位的独立有据正范围；互斥RAW模式保留已证完整W_raw。标签33.50x0.53、取整17.75m2、运输质量、面积得率及其他批次均值不得替代实际范围。不推干质量，记录实际温度水分状态及匹配供应方基准。不得展开待售卷，缺可追溯生产面积记录时，该原卷的AREA来源不可用。整体W范围须真实覆盖卷体纸芯包装；只含卷体的面积kg来源须先以独立原生单位恢复互斥真实组件来源，不能按质量份额拆环境向量。W原生单位不同也保持每完整原卷一服务。 | original_ID; original_count; supplier_BOM; source_ID; source_version; original_D; W_mode; W_raw; W_normalized; W_native_extent; inbound_stage_ID; inbound_activity; inbound_B; inbound_D; inbound_contained_flag; responsibility_state; recipient_ID; carton_ID; carton_actual_rollcount; carton_component_vector; component_overlap_ID; actual_custodian_ID; actual_custody_location; continuing_WI_responsibility_proof_ID; responsibility_unknown_flag; responsibility_resolution_event_ID; W_native_basis; W_native_unit; original_measured_area_m2; original_measured_net_kg; original_measurement_basis; original_quantity_measurement_evidence; W_native_extent; W_normalized; original_D; W_raw;| N_F; W_F; I_F | erfurt-rauhfaser-2025; erfurt-range-2026; ghg-product-2011 |
| power_amount | store_ac | 表计模式 E_kWh=期末读数减期初读数加实际复位与更换修正；记录仪模式 E_kWh=sum(mean_W*delta_seconds)/3600000，采用互斥实际区间；两模式互斥。只有父表包含相同区间与回路才减子表。先细分实际直接、执行与固定闲置余池并守恒完整 kWh。执行设备池采用实际顺序占用秒，固定闲置本地设备池采用完整预留端点或设备秒，设施固定池采用服务水平地面 m2*h。保留失败、关闭和未用预留，采用 guarded_attribution。仅扣准确已包含阶段量。E_MJ=3.6*sum归属kWh。 | meter_ID; parent_meter_ID; circuit_ID; power_mode; opening_register; closing_register; reset_correction; replacement_correction; interval_start; interval_end; mean_W; delta_seconds; kWh_direct_h; kWh_shared; source_phase; occupancy_seconds_h; all_occupancy_seconds; reserved_seconds_h; all_reserved_seconds; served_floor_m2h_h; all_served_floor_m2h; contained_stage_quantity; calibration_ID; clock_ID | attributed_kWh; E_MJ | ghg-product-2011 |
| sanitary_amount | water_inlet; sanitary_effluent | 每个原卫生事件固定为一名实际使用者从进入设施到离开的访问；此固定窗口包括该次全部卫生使用与预留，不得后续改选班次。分配前冻结完整互斥目的时间格；personseconds_h 为目标目的实际秒数含失败与未用预留，all_personseconds 覆盖整次访问时钟。入口与排口独立计量，保留期初期末、复位与更换。按实际温度和代表性固体，采用经校准已知容积重力法独立测同状态液体密度，即净液质量除已知容积。Water_source_kg=V_inlet*rho_inlet；Eff_source_kg=V_drain*rho_effluent，不得从直接计量量再扣回用、蒸发或存储变化。优先直接细分，余共享来源按同次 personseconds_h/all_personseconds 分配，供水与排水分别执行。Water_kg 与 Eff_D 为归属 kg 之和。独立供水平衡仅作核对。未知覆盖不完整，不是零。 | occasion_ID; user_ID; ingress_time; egress_time; purpose_cell_ID; purpose_ID; personseconds_h; all_personseconds; inlet_meter_ID; drain_meter_ID; water_mode; opening_register; closing_register; reset_correction; replacement_correction; V_inlet; V_drain; density_sample_ID; gross_liquid_kg; vessel_tare_kg; known_volume_m3; actual_temperature; representative_solids; rho_inlet; rho_effluent; water_direct_h; water_shared; eff_direct_h; eff_shared; calibration_ID; clock_ID | Water_source_kg; Eff_source_kg; Water_kg; Eff_D | ghg-product-2011 |
| consumable_amount | hand_soap; soap_container; toilet_tissue; tissue_pack | 分别对实际皂液配方 kg 与未印刷卫生纸原来源 kg 采用 source_firstuse。用校准秤计量原收货、来源部分与实际取用毛、皮、净 kg，不用名义填充或样本估计。Soap_G=sum G_soap_h；Tissue_G=sum G_tissue_h。期末每个原部分只有一个当前状态；独立实测无事件同一保留部分的起止毛皮净重和时刻给出实际湿状态变化，不改变来源基线制造，也不以闭合反推损失。容器或套件 G=sum唯一首次开启或开启前损失直接数 + 余共享数*frozen_reserved_count_h/all_reserved_count。当前湿废物 kg 独立记录。每个原来源与完整容器套件向量保留自己的原生 D、物料清单、首次使用所有者、池、版本与阶段排除。 | source_c; source_portion_ID; m0_c; actual_native_extent_c; B_c; D_c; source_state; receipt_gross_kg; receipt_tare_kg; receipt_net_kg; firstuse_direct_kg; firstuse_shared_kg; preuse_direct_loss_kg; preuse_shared_loss_kg; personseconds_h; all_personseconds; reserved_sourcekg_h; all_reserved_sourcekg; source_final_exports_kg; source_confirmed_missing_kg; source_current_stock_kg; container_ID; pack_set_ID; pack_BOM; pack_B; pack_D; first_opening_ID; preopening_loss_ID; pack_direct_count_h; pack_shared_count; frozen_reserved_count_h; all_reserved_count; retained_portion_ID; pair_start_time; pair_end_time; pair_start_gross_kg; pair_start_tare_kg; pair_start_net_kg; pair_end_gross_kg; pair_end_tare_kg; pair_end_net_kg; event_free_proof_ID; calibration_ID; clock_ID; environment_log_ID | G_soap_h; G_tissue_h; Soap_G; Tissue_G; Soap_container_G; Tissue_pack_G; source_residual_kg; wet_state_delta_kg | ghg-product-2011 |
| digital_amount | network; payment_exec; payment_reserved; admin_exec; admin_reserved; security_capture; security_storage | Network_h=唯一连接区间内已直接归属实际来源h之和，加余共享来源h*(reserved_endpoint_seconds_h/all_reserved_endpoint_seconds)，含闲置。Capture_n=每个完整互斥原帧的实际原帧数乘冻结目标 FOV_m2/all_FOV_m2 之和，保留空置预留。帧原生 D 与 n 是独立实际帧计数；先恢复 n*B_capture/D_capture 再乘视野份额，后续存储不得重新分配采集。Storage_GBh=sum实际配置预留字节容量*interval_seconds/1e9/3600，按完整全受益方预留字节容量时间图归属；实际已存字节时间仅核对，不得虚构闲置分母。1GB=1e9字节；供应商若用GiB，只按实际2^30字节转换一次。采集、存储与网络身份、阶段向量、D 及本地精确重叠均分开。支付与行政执行及已消耗预留量依据 processing_amount，以实际原生小时和互斥来源阶段计量。 明确互斥直接共享标量公式：Network_h=sum(assigned_connection_h+network_shared_h*reserved_endpoint_seconds_h/all_reserved_endpoint_seconds)，其中network_shared_h=connection_source_h-sum_all_actual_direct_connection_h。Capture_n=sum(capture_direct_n_h+capture_shared_n*FOV_m2_h/all_FOV_m2)，原直接帧集合先从capture_shared_n移除且来源帧数守恒。Storage_source_GBh=provisioned_bytes*interval_seconds/1e9/3600；Storage_GBh=sum(storage_direct_GBh_h+storage_shared_GBh*reserved_byte_seconds_h/all_reserved_byte_seconds)，其中storage_shared_GBh=Storage_source_GBh-sum_all_actual_direct_storage_GBh。精确直接来源分区须有来源阶段所有者池版本证据；全部剩余共享驱动量仅匹配其余来源范围。证实共享项为零时跳过比值；正共享项须完整有限正原分母；未知不完整。上述原生标量项不含B/D环境向量。 | connection_ID; endpoint_ID; connection_source_h; assigned_connection_h; reserved_endpoint_seconds_h; all_reserved_endpoint_seconds; frame_ID; capture_source_ID; original_frame_count; B_capture; D_capture; FOV_map_ID; FOV_m2_h; all_FOV_m2; storage_source_ID; provisioned_bytes; reserved_byte_seconds_h; all_reserved_byte_seconds; stored_byte_seconds; interval_seconds; byte_unit; storage_B; storage_D; network_B; network_D; source_ID; stage_ID; applied_layers; pool_ID; version; sum_all_actual_direct_connection_h; capture_direct_n_h; capture_shared_n; storage_direct_GBh_h; sum_all_actual_direct_storage_GBh; direct_source_partition_ID; exact_owner_quantity_proof | Network_h; Capture_n; Storage_GBh; network_shared_h; Storage_source_GBh; storage_shared_GBh | ghg-product-2011 |
| processing_amount | payment_exec; payment_reserved; admin_exec; admin_reserved; qa_exec; qa_reserved | 每个实际原支付、行政或质检请求记录首次申请与实际资源预留中较早时刻；尝试与重试是子阶段，不得为方便新增原请求。执行来源 n_exec_h 是实际执行来源范围；非处理 n_res_h 是实际消耗的预留资源范围，不是仅预订时间。保留独立同阶段原生 B_exec/D_exec 与 B_res/D_res 及所有实际失败、无结果和取消资源。最终所有者直接资源 h 保持精确量；余共享执行 h 按独立观察同阶段顺序目标占用 occupancy_seconds_h/all_occupancy_seconds 分配；余共享已消耗非处理 h 用冻结因果 reserved_processing_seconds_h/all_reserved_processing_seconds。无执行仍保留实际消耗预留来源。一个物理设备时钟不是并发请求时间之和；仅准确重叠才排除本地电力与资产。对 Payment/Admin/QA，k_exec_h=sum归属实际执行原生h，k_res_h=sum归属实际非处理原生h。原生标量与恢复环境 V_stage=n_stage*B_stage/D_stage 分开；全请求原始计数只是核对，不是供应商 h 分母。 | request_ID; request_type; parent_request_ID; request_start_time; purpose_ID; attempt_ID; stage_ID; stage_state; source_ID; source_extent_h; actual_assigned_h; direct_owner_map; shared_resource_h; phase; occupancy_seconds_h; all_occupancy_seconds; reserved_processing_seconds_h; all_reserved_processing_seconds; execution_clock_start; execution_clock_end; consumed_resource_proof_ID; B_exec; D_exec; B_res; D_res; native_unit; applied_layers; overlap_ID; pool_ID; version | Payment_exec_h; Payment_res_h; Admin_exec_h; Admin_res_h; QA_exec_h; QA_res_h | ghg-product-2011 |
| transport_amount | loaded_carriage; empty_carriage; idle_carriage | 逐行程、区段与模式采用 transport_layers，先从共享池分出实际直接量。每个剩余边的 actual child_activity=parent_remaining_activity*child_mode_driver/all_sibling_mode_driver；直接已分配子量先移出余池。来源范围与供应商 D 独立。T_loaded=sum最终归属载货t*km；T_empty=sum最终归属vehicle*km；T_idle=sum最终归属vehicle*h，均为标量，不是 B/D 向量。展开前每阶段只路由一次：ORIGINAL_I 进入 W/I 后再选原 F；ASSET_SOURCE 进入 V_a 后乘历史 f；PACK_SOURCE 进入原耗材 V 后乘首次使用份额；JOB_SOURCE 进入匹配处理来源；SANITARY_SOURCE 进入实际卫生阶段；准确 TREATMENT_SOURCE 进入匹配处理。独立F原入场及真正未被包含的收货后、反向、失败或废物事件展开独立运输卡。已包含观察活动只保留核对，并从独立活动与向量同时省略。后续 S/F/T/O 不改写历史实际服务和反向目的图。手工初始转移保留实际搬运资源，不虚构道路公里。 独立ORIGINAL_I按当前F选择的实际原生活动只计入T_loaded/T_empty/T_idle一次；路由后的I_F是它们同一展开向量核对视图，不是另一核心加项。证实W已含I时，从独立活动与向量同时省略。ASSET/PACK/JOB/SANITARY/TREATMENT已包含阶段在这些运输卡只作核对，仅由匹配父来源展开。 payload_kg仅按transport_layers固定互斥对象集称量模式、实际匹配供应商载重基准和一次运行状态修正确定。actual_tare_kg只在VEHICLE_DIFFERENCE中表示matched_operating_vehicle_tare_kg，不得从CARGO_GROSS再扣。 | trip_ID; segment_ID; mode; vehicle_ID; allowable_payload_kg; actual_tare_kg; binding_capacity_proof; observed_distance_km; payload_kg; predeparture_reservation_ID; frozen_capacity_kg; powered_idle_seconds; source_activity; source_scope; actual_assigned_activity; layer_ID; parent_ID; child_ID; child_mode_driver; all_sibling_mode_driver; direct_activity; shared_activity; applied_layers; routing_owner; original_ID; purpose_ID; provider_B; provider_D; provider_native_unit; contained_stage_ID; source_ID; stage_ID; pool_ID; version; payload_weighing_mode; cargo_object_set_ID; cargo_gross_kg; external_weighing_holder_ID; external_weighing_holder_tare_kg; loaded_vehicle_gross_kg; matched_operating_vehicle_tare_kg; operating_configuration_ID; loaded_weigh_time; tare_weigh_time; occupants_fuel_tools_state; operating_state_correction_kg; provider_payload_basis; provider_included_object_IDs; provider_excluded_object_IDs; excluded_object_measured_kg; original_packaging_object_IDs; co_carried_carrier_IDs; same_payload_basis_proof_ID; independent_vehicle_payload_kg; payload_balance_residual_kg; measured_operating_vehicle_tare_kg; noncargo_loaded_time_mass_kg; noncargo_tare_time_mass_kg; sum_all_provider_matched_payload_kg; sum_disjoint_provider_excluded_loaded_object_kg; excluded_object_freight_containment_proof_ID | T_loaded; T_empty; T_idle | ghg-product-2011 |
| residual_amount | shop_residual | Waste_D=sum实际直接称量整体载体净发运kg，按准确原载体与来源所有者图归属，不再用产生量减库存调整。独立整体在存载体核对：H_pred=H_open+received_condemned_kg+physical_returned_waste_kg+actual_additions_kg+wet_state_delta_kg-dispatch_kg-sample_exit_kg-confirmed_missing_kg；residual_kg=H_close-H_pred，正值为未核算多出。wet_state_delta 须独立实测无事件同一保留部分端点毛皮净kg与时刻，不能由闭合反推。发运、退回和判废原卷数采用独立带单位记录。整体湿灰尘、纸与塑料载体不再作为基本排放；完整接收合同须允许实际未涂刷壁纸、添加剂、包装、皂液残余与灰尘，否则须具名状态扩展。 | carrier_ID; consignment_ID; source_owner_map; dispatch_gross_kg; dispatch_tare_kg; dispatch_net_kg; H_open; H_close; received_condemned_kg; physical_returned_waste_kg; actual_additions_kg; wet_state_delta_kg; dispatch_kg; sample_exit_kg; confirmed_missing_kg; retained_portion_ID; pair_start_time; pair_end_time; pair_start_gross_kg; pair_start_tare_kg; pair_start_net_kg; pair_end_gross_kg; pair_end_tare_kg; pair_end_net_kg; event_free_proof_ID; receiver_ID; signed_constituent_acceptance; calibration_ID; clock_ID; environment_log_ID | Waste_D; H_pred; residual_kg | ghg-product-2011 |
| treatment_amount | effluent_full; residual_full; effluent_partial; residual_partial | 发运D、独立实测接收R与唯一实际完整处理的原始预处理进场U分开；无移动状态更正替换原记录。完整处理在来源托运载体所有者各层仅用对应唯一已完成U kg，排除被拒未完R。Eff_U/Waste_U为实际最终所有者U之和；精确已分配量从实际已分配范围开始，只跳过证实完成层。两张部分载体类别卡各固定一个实际接收方合同搬运处理容量服务单元c及其同一h原生范围；一个c服务时钟小时是原生单位，不是员工小时、设备小时或异质资源时钟之和。实际完整合同来源须证明该可计量容量单元定义、组分机组支持阶段、计量及同单位独立正D_H_s；不假定已有合同。不同原生单位范围不得改名为h或隐藏混合；实际不匹配服务须具名审查扩展后才能完整，同时保留每个已观察原始资源。对该已定义服务单元阶段s，n_s_h=(actual_end_s-actual_start_s)/3600，来自一条互不重叠的服务容量时钟和实际资源消耗证明。实际执行与已消耗非处理阶段互斥；证明没有实际资源消耗的预留预订n_s_h=0且不造向量，消耗未知则不完整。V_s=n_s_h*B_H_s/D_H_s为原完整同阶段环境向量；n_s_h是活动标量，不能用V_s代替。RAW已展开V_s与B/D恢复互斥。远端供应商资本能源保留，精确已包含本地阶段只扣一次且全来源守恒。进场前或U=0、dispatch_D_kg=0的实际已消耗来源，仍保留正的实测n_s_h与V_s。固定分阶段共享：PRESENT为物理载体部分实际在搬运处理单元内的阶段，采用g_P=integral(实际同阶段portion_net_kg(t)*dt)，单位kg*s。须有独立校准毛皮净重入出和事件边界样本、预先合格响应间隔、完整互斥区间覆盖及每个缺口不确定性，不用默认收货质量或闭合反推停留。NONPROCESSING为实际已消耗资源但载体不在场的阶段，采用g_N=sum(predeparture_or_preapplication_frozen_reserved_capacity_kg*actual_consumed_reservation_overlap_seconds)，单位kg_capacity*s。原签署容量预留记录须在分配前独立证明实际因果质量容量kg、原请求目的载体分区与资源阶段关联；这是预留容量，不是虚构当前进场质量。保留实际未用失败预留及准确实际消耗重叠起止时刻，不留待选驱动量，不以零物理停留代替。在每个剩余来源→托运→载体→原目的所有者边，均用同一匹配阶段g_P或g_N和完整同阶段全同级分母。先直接实测细分，将精确来源阶段量及匹配驱动格移出余共享范围。实际已归FINAL_OWNER的n保留其实际量，不得用漏乘因子的全来源代替；未分配child_n=parent_remaining_n*child_matching_g/all_sibling_matching_g。证实shared_n=0省略比值；正shared_n须独立完整有限正匹配all_sibling_matching_g，未知或零分母不完整，不得删除实际原资源。所有被求值直接共享分支的供应商D_H_s始终独立为正。Eff_partial_h与Waste_partial_h各只在自己的载体类别内，对互斥PRESENT/NONPROCESSING阶段归属n_s_h求和，使用同一原生服务容量h；展开向量为归属n_s_h*B_H_s/D_H_s之和，各阶段来源仍分开。完整U与部分实际阶段互斥。后来完成使原部分阶段真实包含在完整处理内时，原活动保留核对，但须替换旧部分卡向量纳入状态及每个原所有者池版本分子；逐兼容环境交换计算delta_h=(V_full_new_h+V_partial_new_h)-(V_full_old_h+V_partial_old_h)，然后只用原Q一次。不得再加现已包含部分来源或把历史派给当前接收退役池。D/R/U、实际预留或在场活动与来源范围独立保留；资产载体处理先入V_a，独立运输仍依据transport_amount。 assigned_partial_n_s_h为上述剩余层后守恒的最终所有者child_n；partial_replacement_delta_h为上述逐交换delta_h。g_P/g_N是原生驱动标量，不是环境向量。实际时钟h虽与所有者索引h同形，单位证据仍须绑定每个具体变量与物理服务容量来源。 真实跨载体类别共享来源保留一条原来源时钟B_H_s/D_H_s及完整跨类别受益图；两部分卡仅接收该图之后互斥归属原生h份额，不克隆整来源小时或完整向量。缺同原生单位完整来源合同或覆盖则不完整，不得据此删除实际资源记录。 PRESENT积分固定为g_P=sum(interval_mean_net_kg*interval_seconds)，覆盖同原部分全部互斥物理在场区间。保留原校准带时间质量样本及每个仪器记录的时间加权区间均值和准确起止平均窗口证明；采实际入出及每次部分分合边界，保留原来源谱系，并在使用前以独立挑战质量时间路径核合格仪器响应与实际间隔。仅端点收货质量不是区间均值。缺区间均值、响应间隔未合格或有缺口均不完整，不能外推或从U库存闭合反求。NONPROCESSING另有独立实测实际消耗重叠区间和冻结预留图，不采用这些物理在场区间均值。 | receiver_ID; carrier_ID; consignment_ID; original_portion_ID; dispatch_D_kg; receiver_R_kg; returned_carrier_kg; completion_ID; completion_state; original_preintake_U_kg; source_U_kg; child_U_kg; all_sibling_U_kg; treatment_scope; actual_assigned_treatment; applied_layers; B_U; D_U; source_ID; stage_ID; pool_ID; version; service_capacity_unit_ID; carrier_class; actual_service_contract_ID; native_service_capacity_definition; native_h_scope_proof_ID; service_clock_ID; actual_start_s; actual_end_s; actual_resource_consumption_proof_ID; stage_phase; B_H_s; D_H_s; partial_source_mode; already_expanded_V_s; whole_stage_source_conservation_ID; local_contained_overlap_ID; portion_gross_kg; portion_tare_kg; portion_net_kg; portion_sample_time; portion_entry_time; portion_exit_time; actual_cadence_s; qualified_response_ID; gap_start; gap_end; gap_reason; coverage_proof; sampling_uncertainty; reservation_ID; reservation_created_time; reservation_request_ID; reservation_purpose_ID; reservation_carrier_partition_ID; predeparture_or_preapplication_frozen_reserved_capacity_kg; reserved_capacity_unit; causal_capacity_proof_ID; actual_consumed_reservation_start; actual_consumed_reservation_end; actual_consumed_reservation_overlap_seconds; failed_unused_reservation_map_ID; layer_ID; parent_ID; child_ID; driver_mode; child_matching_g; all_sibling_matching_g; direct_assigned_n_s_h; all_direct_assigned_n_s_h; remaining_shared_n_s_h; actual_FINAL_OWNER_assigned_n_s_h; assigned_scope_quantity_proof_ID; same_stage_driver_cell_IDs; shared_zero_absence_proof_ID; original_owner_ID; original_pool_ID; original_version; old_partial_inclusion_ID; new_full_containment_proof_ID; V_full_new_h; V_partial_new_h; V_full_old_h; V_partial_old_h; original_Q; interval_mean_net_kg; interval_seconds; interval_start_time; interval_end_time; instrument_timeweighted_mean_record_ID; averaging_window_proof_ID; independent_response_challenge_ID; portion_split_merge_event_ID; portion_source_lineage_ID; assigned_treatment_native_unit | Eff_U; Waste_U; n_s_h; V_s; g_P; g_N; assigned_partial_n_s_h; Eff_partial_h; Waste_partial_h; partial_replacement_delta_h | ghg-product-2011 |
| asset_amount | assets | 逐具名对象类别采用 asset_lifetime，不汇总异质型号或物料清单。建筑、货架与柜台 e 采用卡片固定实测平面多边形 m2*h 与相同全几何 L；箱体采用固定内部 m3*h 与相同 L。其他卡均用一个物理对象区间 h。先取直接实际 e；余设备 h 按固定完整图分配：一般设备按预留端点秒；风机与记录仪按同时服务区域并集面积；摄像机按原视野面积；录像机按预留字节容量时间；吸尘器执行阶段按每次实清面积，实际非处理阶段按同次预留面积。共享余量只有证实不存在才跳过比值；闲置、关闭、失败与预留区间仍保留。多通道记录仪只分一条时间线；所有图份额和为1，不按探头重复设备。设备卡 e_h=sum区间h*同图份额；f_row=sum同类别各实际独立对象 e_h/L_expected，每对象保留自己完整 V_a/计数1 来源。最终退役与全历史替换依据 asset_lifetime；每来源、事件、组分和载体只记录一次。 本assets过程每个字面清单行r的f_r就是该inventory_row_id的f_row；据此定义所有显示的f_building至f_temperature_probe，实际对象集和单位不变，不另加来源或份额。条件常规测量对象在实际普通混合用途时纳入；已证明独立研究目的排除只省略研究范围，不省略后来普通来源。 | asset_ID; inventory_row_id; model; BOM; native_object_count; native_D; stage_ID; stage_native_extent; stage_B; stage_D; stage_RAW_V; source_mode; source_ID; constituent_ID; event_ID; interval_start; interval_end; physical_device_h; geometry_polygon_ID; geometry_m2; internal_volume_m3; direct_exposure_h; shared_device_h; map_ID; target_driver; all_driver; driver_unit; expected_L; observed_e_h; all_history_E; old_f_h; old_V_a; new_V_a; pool_ID; version; retirement_ID; terminal_gross_kg; terminal_tare_kg; terminal_net_kg; terminal_mode; removed_part_ID; calibration_ID; clock_ID | V_a; f_row; delta_h; f_building; f_roll_rack; f_counter; f_lighting; f_fan; f_pos; f_cpe; f_camera; f_recorder; f_admin_pc; f_balance; f_logger; f_vacuum; f_cart; f_bin; f_weighing_holder; f_volume_vessel; f_temperature_probe | ghg-product-2011 |
| complete_once | all inventory rows | 每个相同交换、状态、属性与单位 r 分别计算 total_r=(互斥原始core_r+sum互斥已恢复external_r)/Q。外部归一 z_r 按其实际原 D_original 恢复；直接保留原始分子模式互斥。核心包括使用点交流电、F制造与独立F入场、卫生耗材、处理数字运输处理和fV资产来源，不将活动卡再作为额外环境向量重复。原生活动标量是显示数量；来源展开仅按原来源层 B/D 与剩余归属层计一次。不得将kg加MJ、n标量加V，或fV重复加入。每项绑定精确来源、事件、阶段、组分去重及原所有者、池和版本；完整处理须替换此前同阶段部分处理。延迟退货、来源基线与寿命更正须替换全部依赖历史分子与原Q，不只改当期。 I_F为原生运输卡已含F入场运输来源的同一展开视图，不再额外恢复加入。活动卡量与匹配来源环境交换向量是不同表示，不是两个可相加负担。 对处理来源阶段，即使发运或U为0，实际已消耗NONPROCESSING原始分子仍纳入；每个精确所有者或正确共享的n_s_h*B_H_s/D_H_s依treatment_amount只进入一次，不乘U或执行成功率。后续完整包含时依partial_replacement_delta_h替换旧原所有者池向量分子，不另加来源份额或归一。  输入显式追溯：raw_core_r是上述列明互斥已恢复核心来源逐交换r贡献之和；raw_external_r是仅应用剩余责任层后的实际外部来源已恢复逐交换r原分子。normalized_z_r是实际来源提供的已归一逐交换r向量；D_original是该来源同单位独立有据的原始归一范围，绝不是最终Q；raw_external_r=normalized_z_r*D_original后仅应用剩余层，或互斥已证RAW模式。native_unit_r为匹配来源及清单卡记录的实际交换属性单位，仅同单位相加。original_owner与具名协议记录的original_owner_ID或明确来源所有者图为同一原始受益方身份，不是另可指定的责任者。 | Q; raw_core_r; raw_external_r; normalized_z_r; D_original; source_mode; source_ID; event_ID; stage_ID; constituent_ID; original_owner; pool_ID; version; native_unit_r; n_s_h; B_H_s; D_H_s; partial_replacement_delta_h | total_r | ghg-product-2011 |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| identity_completion | all inventory rows | 仅 store_ac 采用历史观察到的公开流身份，指供应商电压未特指的使用点交流电。计数质量能量支持只定义计量惯例。其余逐行保持明确未绑定：须用官方直读公开记录、原回执与哈希核实际中英文名、类型、状态、属性、单位和介质，补齐实际供应商型号接收方数量原生D与完整来源边界。逐行身份义务与该卡范围一致，不允许换成通用流。候选、Schema与有限检查标记均不批准科学适用性。 | 原始记录与回执哈希、实测校准与全历史审计；独立科学审查仍待完成 |
| measurement_uncertainty | all inventory rows | 保留原未取整测量、校准溯源分辨率、实际时钟缺口间隔与不确定性；按实际供应商说明和仪器不确定性固定场址放行与对账准则，不虚构数值默认。负带符号余量须调查，不能截零或变成排放抵扣。净称只减实际外部称量容器皮重，普通容器仪器生命周期仍须覆盖。整体记录和原来源随状态转移持续保留。数量缺失、缺席未知、来源接收方未知或最终Q为零均阻断数据集完整性。 | 原始记录与回执哈希、实测校准与全历史审计；独立科学审查仍待完成 |
| projection_translation | all inventory rows | 比较实际EN/ZH解析卡片的角色类型方向属性单位公式基准、有序限定与规则身份、每协议十二语义字段、逐字Raw与计算Inputs/Output、来源Type/Reference/Used for及全部强制普通段落。更正原Markdown后正常同步两次字节一致，不编辑structured。机器形状及完整零跳过有限检查外，还须逐项人工审中英文对象条件否定与约束强度。 | 原始记录与回执哈希、实测校准与全历史审计；独立科学审查仍待完成 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_scope | retail_service; failed_original; supplier_intact; supplier_incomplete | 须满足 admitted_route/physical_shop 及独立 service_count/custody_balance/original_ownership。仅实际完整准入同g纸与木屑家装壁纸原卷及原物料清单；不完整、已涂刷、已安装、无纺或大规格库存不合格。供应商退回、外部保留失效、有效S回收目的、隔离、撤销与实物废物分开。验收仍有效的消费者使用后回收在本验收更正路线外，须明确独立目的边界，不得倒改F。 | un-cpc-62263; erfurt-rauhfaser-2025; erfurt-range-2026; schupp-specialist-retail |
| validate_resources | all inventory rows | 须有完整 no_plant_paperless 证据与每个存在具名卡的实际核心支持来源。原生活动标量与环境向量分审，核所有原供应商D、来源范围与一次Q。比值前先核直接共享缺席分支、每个运输边模式匹配、完整处理仅用U、实际部分来源、资产同单位预期寿命与最终退役区别、全历史差额及来源阶段去重。不得把未知来源当零或丢弃全零产出池。 | ghg-product-2011 |
| validate_projection | all inventory rows | 须实际存在每个预期卡规则来源协议，行与协议过程引用准确，采集十二列语义均正确。每项计算Input须在关联逐字Raw列表记录，或由具名规则及完整输入明确导出，不留变量别名或逗号拆索引。两语言每个最终数量basis.kind均为reference_flow。来源指纹、当前Schema和完整零跳过有限检查是必要条件但非科学批准；未解决的来源场址UUID与科学限制须持续披露。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 仅完成并审查的同原卷同实体渠道RETAIL可复用；成功商品制造在GOODS另加 |
| allowed_use | 同配置批次区域期间及已证路线，保持来源不确定性 |
| excluded_use | 全壁纸地板平均、施工涂刷、面积质量等价、认证或自动科学批准 |
| required_metadata | 全部12限定、原卷来源池版本验收记录、原生D、全生命周期与接收处理边界 |
| required_quality_disclosure | 候选UUID场址来源科学缺口、原始失败与零产出、无机组证明、数据不确定性 |
| update_trigger | 验收退回与批次包装更正、新机组路线、原生来源或全历史寿命更正 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62263 | official_guidance | United Nations Statistics Division, CPC Version3.0,62263 explanatory note; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62263; original2026-11-03 | 实际272、32194与3691范围；本记录只编写纸壁纸原卷子集，属narrower关系。 |
| erfurt-rauhfaser-2025 | handbook | ERFURT & SOHN KG, ERFURT-Rauhfaser PRO Technical Data Sheet03/2025, PDF2–3; https://www.erfurt.com/fileadmin/download/service/Techn_Datenblaetter_Profi/Technisches_Merkblatt_Rauhfaser_Profi_EN.pdf | 产品系列、纸与木纤维身份、原卷规格及直立阴凉干燥存放；施工涂刷为下游，施工温湿度不是储存限值。不提供实际批次纸芯包装物料清单质量LCI或符合性声明。 |
| erfurt-range-2026 | handbook | ERFURT Product Range2026, printed/PDF7 Rauhfaser52 PRO; https://www.erfurt.com/fileadmin/user_upload/Erfurt/Folder/Produktprogramm_2026_GB.pdf | 1000266/EAN4000599797523及名义33.50x0.53m/17.75m2/6卷箱；排除1000265规格。全部名义包装面积信息须实际批次计数实测核实，不设定量默认。 |
| schupp-specialist-retail | handbook | Farbenhaus Schupp, physical store homepage https://www.farbenhaus-schupp.de/ and ERFURT Rauhfaser52 Art3004 listing https://www.farbenschupp-shop.de/erfurter-rauhfaser-grobkorn-nr-52.html; originals2026-11-03 | 只证明真实专业商店地址、零售批发区别与商品网页；不证明门店库存消费者交易实际服务合同或现场数量。网页运输重量与取整面积不是原卷净实测。 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard2011, Chapter9 printed63/PDF65; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅支持一般细分与物理因果分配优先原则。具体来源运输处理资产计量公式为本PCR设计，不是该来源规定公式或完全符合标准。 |
