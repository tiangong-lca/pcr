---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-motor-vehicles-motorcycles-snowmobiles-and-r-d72e43c3
status: candidate
content_maturity: authored_methodology
language: zh-CN
sync_with: pcr.en-US.md
---

# 全新完整未喷漆后保险杠外罩人工汽车车身零件柜台零售

## 1. 范围与适用性

本候选方法覆盖全新完整未喷漆模塑聚合物本体汽车后保险杠外罩，实际单件原供货及包装，未经改变实体车身零件专门柜台零售，适用受支持的b_admission及class_scope规则。品牌/OEM或售后身份、料号/适配几何、地区/版本、实际聚合物/填料/嵌件/底漆/表面及完整组分包装定义g，不设Toyota52159-08902门槛。须实际供方模塑/材料/BOM/放行证明类别成员，案例料号名称不证明聚合物组成、无涂层、适配或安全。未喷漆可有实际底漆，不假定裸露/纯聚合物。一完整原罩为一参考，其他料号须自身g/来源，不能自动互换或复用W。保留人工现金/手写/人工搬运/电网照明及全期无IT无设备缺席路线。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-motor-vehicles-motorcycles-snowmobiles-and-r-d72e43c3 |
| classification_refs | CPC3.0:62281; narrower |
| covered_products | 全新完整未喷漆模塑聚合物本体汽车后保险杠外罩，实际单件原供货及包装，未经改变实体车身零件专门柜台零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 整车/其他部件结构、再制造旧件/已安装喷漆切割钻孔修理演示外罩；安装钣喷/个车适配；网邮电话及订单自提/批发/重包加袋/有效验收后回收 |
| representative_product | Toyota Genuine52159-08902；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 零售商从供应方接收→未经改变原件保管→实体柜台选购→顾客最终有效验收→原历史更正 |
| market_state | 全新完整出厂未喷漆零件，实际底漆表面地区版本包装须记录，不推纯材料或已安装适配 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 实体车身零件专门店柜台零售服务，不含成功商品S制造 |
| 数量要求 | 一次最终有效原服务；全部清单原分子仅除Q一次 |
| 性能要求 | 实际准确料号配置及零售渠道证据、未经改变原件、截止时顾客验收有效 |
| 使用寿命或周期 | 事前声明完整池期间及关联原更正；寿命来源保留全部历史责任 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一件最终验收有效的未喷漆后保险杠原外罩柜台零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际厂家/料号/配置g及地区版本; 出厂表面底漆及完整实际包装物料; 实体专门柜台及最终消费目的; 手工现金手写步行支持路线; 全过程无排除系统证据; 池日期版本及最终有效Q; 完整原S/F/T/O及W/I; 实测原纸kg及来源状态历史; 实际体积约束运输及原生范围; 完整来源寿命阶段排除; 实际载体接收方组分状态准入; 未验证身份及完整性不确定性 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | 物品数量 | Item(s) | 参考1即c_acceptance的Q/Q同一合格服务，计数货物体积载体kg不互换。 |
| m_origin | record_paper | 质量 | kg | 仅c_paper原关口等效整纸kg，当前湿保管kg独立。 |
| m_energy | lighting_electricity | 能量 | MJ | 表计kWh*3.6=MJ一次，按c_electricity明确原修正累计端点。 |
| m_typed | loaded_road; empty_road; powered_idle; staff_time; cover_carrier; paper_carrier; cover_return; paper_return |  |  | 逐卡使用准确单属性单位；km/h/person*h/kg活动、来源原生D及环境向量各自不同。秒仅/3600转h一次。实际质量仅扣外部不随行容器，不推标签质量干因子密度或金额换算。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 零售商实际从供应方接收完整新原件包装 |
| starting_condition_role | foreground_collection_boundary |
| product_classification_scope | 491/492商品专门零售的较窄子集，不视为覆盖整叶 |
| recursive_input_rule | 内部保管不递归同类别零售服务。failed_original是c_acceptance必要上游产品来源，不被本规则排除。原保管移动为QA，不自动表征流。 |
| upstream_dataset_requirement | 实际匹配原生来源范围单位B/D及来源阶段守恒，数据集完整前须完成全部未决身份 |
| disclosure | 增量RETAIL排除S制造，另行GOODS可加一次。明确条件性直接路线及无服务系统资格，不宣称已有现场供应商。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_admission | all inventory rows | 准入全新完整未喷漆模塑聚合物本体汽车后保险杠外罩，实际单件原供货/包装，实体车身零件专门柜台原状交付。品牌/OEM或售后、料号/适配几何/地区/版本可按独立证明g变化，须实际模塑/材料/完整组分及底漆表面BOM、放行/包装/来源与实测原配置。Toyota52159-08902只是案例料号描述，不证明其他部件适配、聚合物配方、裸态、库存、质量、LCI或安全；其他料号须自身实际来源，绝不自动物理替代。保留供应方接收至最终有效验收和原池后续更正。排除整车其他结构、再制造旧件/安装喷漆切钻修演示、安装钣喷/个车适配、远程及订单自提/批发/重包加袋/有效验收后回收。保留人工现金手写整页、人工搬运电网照明及全期自有共享房东租赁临时备用全部区域无电脑打印电话订单网络支付摄像供暖制冷制冷剂燃烧证明，发生须固定评审扩展，未知不完整。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | un-62281; toyota-5215908902 |
| class_scope | all inventory rows | 可复用类别：全新完整未喷漆模塑聚合物本体汽车后保险杠外罩，实际单件原供货及包装，未经改变实体车身零件专门柜台零售。品牌/OEM或售后身份、料号/适配几何、地区/版本、实际聚合物/填料/嵌件/底漆/表面及完整组分包装定义g，不设Toyota52159-08902门槛。须实际供方模塑/材料/BOM/放行证明类别成员，案例料号名称不证明聚合物组成、无涂层、适配或安全。未喷漆可有实际底漆，不假定裸露/纯聚合物。一完整原罩为一参考，其他料号须自身g/来源，不能自动互换或复用W。保留人工现金/手写/人工搬运/电网照明及全期无IT无设备缺席路线。 采集前按厂家/场址/地区、实际料号/版本/适配几何、聚合物/填料/嵌件及实际底漆表面组分、模塑放行路线、批次、完整原供货包装BOM、实测整物及独立包装质量和供应方储存验收规格固定同质配置g。不对耐用外罩要求内容物装量、物种或假定保质期字段。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-62281; toyota-5215908902; ghg-product-2011 |
| b_reference | all inventory rows | 完整前必须披露全部必需限定信息。同配置池Q为唯一最终分母，原台账及正原生供应D寿命L独立。实际配置条件来源服务系统数量未知即不完整。 |  |
| b_support | all inventory rows | 全部必要日常收货检验记录支持搬运能源资本载体阶段已具名。真实缺席条件阶段须完整证据；额外实际路线来源须在完整前有具名卡协议固定责任。独立增量LCA研究仅凭事前独立目的时钟来源证明排除；随后混合普通使用进入匹配来源，不改写旧历史。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 原零件保管及合格柜台服务 | required | 实际适用路线；条件来源须发生缺席证据 | 前景零售及固定上游来源阶段 | 每参考流 |
| clerical | 手写原纸记录 | required | 实际适用路线；条件来源须发生缺席证据 | 前景零售及固定上游来源阶段 | 每参考流 |
| facility | 适用店铺照明能源 | required | 实际适用路线；条件来源须发生缺席证据 | 前景零售及固定上游来源阶段 | 每参考流 |
| capital | 实际零售及日常计量资本 | required | 实际适用路线；条件来源须发生缺席证据 | 前景零售及固定上游来源阶段 | 每参考流 |
| support | 人员及实际完整支持服务 | required | 实际适用路线；条件来源须发生缺席证据 | 前景零售及固定上游来源阶段 | 每参考流 |
| freight | 分模式封闭道路运输 | required | 实际适用路线；条件来源须发生缺席证据 | 前景零售及固定上游来源阶段 | 每参考流 |
| residual | 实际载体保管及请求管理 | required | 实际适用路线；条件来源须发生缺席证据 | 前景零售及固定上游来源阶段 | 每参考流 |

### 过程：原零件保管及合格柜台服务 (`retail`)

#### 输入

##### 产品流

###### 零售商接收gate完整未喷漆后保险杠外罩及原供货包装 (`failed_original`)

按c_acceptance计当前F原整件等效量。实际完整零件表面包装物料、原发运W_i及独立入场I_i须恢复并于零售商接收gate合计一次。不是纯聚合物，内含I不再展开独立运输。

- 选定流: 零售商接收gate完整未喷漆后保险杠外罩及原供货包装
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_F/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_goods`
- 来源: `toyota-5215908902`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 一件最终验收有效的未喷漆后保险杠原外罩柜台零售服务 (`retail_service`)

按c_acceptance为一次完整最终有效实体柜台验收，不是安装喷漆或车辆适配批准。

- 选定流: 一件最终验收有效的未喷漆后保险杠原外罩柜台零售服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: `fixed_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `method_formula`
- 采集协议: `cp_goods`
- 来源: `un-62281`; `toyota-5215908902`

##### 废物流

##### 基本流

### 过程：手写原纸记录 (`clerical`)

#### 输入

##### 产品流

###### 原接收关口kg基准完整无涂层书写纸供给 (`record_paper`)

按c_paper计手写销售库存现金记录及互斥使用前损失的完整原纸，不是当前湿纸或零件出厂包装。

- 选定流: 原接收关口kg基准完整无涂层书写纸供给
- 流属性/单位: 质量 / kg
- 数量规则: G_paper_h/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_paper`
- 来源:

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：适用店铺照明能源 (`facility`)

#### 输入

##### 产品流

###### 适用店内照明使用点交流电 (`lighting_electricity`)

按c_electricity实测入场电量；供应方电压电网组合另核，不在本卡隐藏供热燃料或信息设备运行。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: E_h_MJ/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_energy`
- 来源:

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：实际零售及日常计量资本 (`capital`)

#### 输入

##### 产品流

###### 完整店铺建筑结构寿命来源等效量 (`building`)

净水平服务地面，不含另名固定设备及本期运行。 按c_asset，每实际asset_id有自身完整来源且唯一映射本行。A_building_h=sum_a_in_row(f_a_h*1 Item(s))；逐实例f_a_h*V_a先汇总再/Q，不用总等效量乘任意单背景。实例暴露寿命另用m2*h。实际型号及完整实例集合待实采，不作假定。

- 选定流: 完整店铺建筑结构寿命来源等效量
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_building_h/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源:

###### 完整人工保险杠外罩储存支架寿命来源等效量 (`cover_trestle`)

实际完整支承架及保护接触部件，一条物理支承时隙时间线。 按c_asset，每实际asset_id有自身完整来源且唯一映射本行。A_cover_trestle_h=sum_a_in_row(f_a_h*1 Item(s))；逐实例f_a_h*V_a先汇总再/Q，不用总等效量乘任意单背景。实例暴露寿命另用h。实际型号及完整实例集合待实采，不作假定。

- 选定流: 完整人工保险杠外罩储存支架寿命来源等效量
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_cover_trestle_h/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源:

###### 完整手工服务柜台寿命来源等效量 (`counter`)

实际水平工作面及完整柜台物料，不是建筑地面。 按c_asset，每实际asset_id有自身完整来源且唯一映射本行。A_counter_h=sum_a_in_row(f_a_h*1 Item(s))；逐实例f_a_h*V_a先汇总再/Q，不用总等效量乘任意单背景。实例暴露寿命另用m2*h。实际型号及完整实例集合待实采，不作假定。

- 选定流: 完整手工服务柜台寿命来源等效量
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_counter_h/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源:

###### 完整店内灯具寿命来源等效量 (`luminaire`)

实际灯具驱动器安装部件整件，运行电量只在lighting_electricity。 按c_asset，每实际asset_id有自身完整来源且唯一映射本行。A_luminaire_h=sum_a_in_row(f_a_h*1 Item(s))；逐实例f_a_h*V_a先汇总再/Q，不用总等效量乘任意单背景。实例暴露寿命另用h。实际型号及完整实例集合待实采，不作假定。

- 选定流: 完整店内灯具寿命来源等效量
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_luminaire_h/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源:

###### 完整人工推进车身零件推车寿命来源等效量 (`hand_cart`)

含实际轮子约束件及平台，按c_asset体积约束保护货物预留。 按c_asset，每实际asset_id有自身完整来源且唯一映射本行。A_hand_cart_h=sum_a_in_row(f_a_h*1 Item(s))；逐实例f_a_h*V_a先汇总再/Q，不用总等效量乘任意单背景。实例暴露寿命另用h。实际型号及完整实例集合待实采，不作假定。

- 选定流: 完整人工推进车身零件推车寿命来源等效量
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_hand_cart_h/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源:

###### 完整圆珠书写笔寿命来源等效量 (`pen`)

实际笔身墨芯补充阶段，不按每写行另计整笔；执行c_asset。 按c_asset，每实际asset_id有自身完整来源且唯一映射本行。A_pen_h=sum_a_in_row(f_a_h*1 Item(s))；逐实例f_a_h*V_a先汇总再/Q，不用总等效量乘任意单背景。实例暴露寿命另用h。实际型号及完整实例集合待实采，不作假定。

- 选定流: 完整圆珠书写笔寿命来源等效量
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_pen_h/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源:

###### 完整机械台式天平寿命来源等效量 (`bench_balance`)

实际机械单盘天平用于原纸及小份额，完整物料清单含实际专用砝码组；无电池、电读数或外供电。校准量程分辨率须适配称量，例行校准核验资源按c_asset归自身维护来源。 按c_asset，每实际asset_id有自身完整来源且唯一映射本行。A_bench_balance_h=sum_a_in_row(f_a_h*1 Item(s))；逐实例f_a_h*V_a先汇总再/Q，不用总等效量乘任意单背景。实例暴露寿命另用h。实际型号及完整实例集合待实采，不作假定。

- 选定流: 完整机械台式天平寿命来源等效量
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_bench_balance_h/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源:

###### 完整机械平台秤寿命来源等效量 (`platform_scale`)

实际完整机械平台及机械指示用于外罩载体货物，无电池外供电，与台式天平区分。例行校准核验资源阶段归自身c_asset维护来源。 按c_asset，每实际asset_id有自身完整来源且唯一映射本行。A_platform_scale_h=sum_a_in_row(f_a_h*1 Item(s))；逐实例f_a_h*V_a先汇总再/Q，不用总等效量乘任意单背景。实例暴露寿命另用h。实际型号及完整实例集合待实采，不作假定。

- 选定流: 完整机械平台秤寿命来源等效量
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_platform_scale_h/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源:

###### 完整可重复使用外部称量容器寿命来源等效量 (`weighing_holder`)

实际不随行且扣为皮重的容器，保留完整容器封合范围，不是载体包装。 按c_asset，每实际asset_id有自身完整来源且唯一映射本行。A_weighing_holder_h=sum_a_in_row(f_a_h*1 Item(s))；逐实例f_a_h*V_a先汇总再/Q，不用总等效量乘任意单背景。实例暴露寿命另用h。实际型号及完整实例集合待实采，不作假定。

- 选定流: 完整可重复使用外部称量容器寿命来源等效量
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_weighing_holder_h/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源:

###### 完整人工尺寸卷尺寿命来源等效量 (`measuring_tape`)

实际壳体尺带用于日常货物表面测量，固定测量任务时隙时钟。 按c_asset，每实际asset_id有自身完整来源且唯一映射本行。A_measuring_tape_h=sum_a_in_row(f_a_h*1 Item(s))；逐实例f_a_h*V_a先汇总再/Q，不用总等效量乘任意单背景。实例暴露寿命另用h。实际型号及完整实例集合待实采，不作假定。

- 选定流: 完整人工尺寸卷尺寿命来源等效量
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_measuring_tape_h/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源:

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：人员及实际完整支持服务 (`support`)

#### 输入

##### 产品流

###### 零售雇佣及本地行政人时服务 (`staff_time`)

按c_staff计日常商品QA安全人工搬运现金工作的实际付薪人时，并含已证实内含机械工作计时工具资源阶段。准确接收前及资产维护人员资源阶段按原ID证据排除，不假定计时工具免费。

- 选定流: 零售雇佣及本地行政人时服务
- 流属性/单位: 人员时间 / person*h
- 数量规则: H_staff_h/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_support`
- 来源:

###### 步行到访银行原柜台现金存款请求服务 (`cash_deposit`)

实际独立发行单责任请求及全部真实阶段，不是存款货币质量或成功数；执行c_jobs。

- 选定流: 步行到访银行原柜台现金存款请求服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: J_cash_h/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_support`
- 来源:

###### 原预约单次地面清洁服务 (`floor_cleaning`)

按c_jobs单责任完整合同计实际预约水平m2，含失败未用阶段，须证明供应方工具材料和实际废物去向。

- 选定流: 原预约单次地面清洁服务
- 流属性/单位: 面积 / m2
- 数量规则: C_floor_h/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_support`
- 来源:

###### 外供相邻卫生设施原使用事件服务 (`sanitary_access`)

按c_jobs一次实际进入至离开事件，有事前唯一原目的及完整设施阶段，不复制整班次或个人食物通勤。

- 选定流: 外供相邻卫生设施原使用事件服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: J_sanitary_h/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_support`
- 来源:

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：分模式封闭道路运输 (`freight`)

#### 输入

##### 产品流

###### 体积约束载货封闭道路车辆距离服务 (`loaded_road`)

按c_transport计未内含接收后RETAIL实际原生载货车km。原I仅在failed_original内一次，此处排除；km标量不是t*km或环境向量。

- 选定流: 体积约束载货封闭道路车辆距离服务
- 流属性/单位: 车辆距离 / km
- 数量规则: K_loaded_h/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_freight`
- 来源:

###### 因果预约空驶封闭道路车辆距离服务 (`empty_road`)

按c_transport实测空驶车km及事前容量距离图，含失败未用预约。

- 选定流: 因果预约空驶封闭道路车辆距离服务
- 流属性/单位: 车辆距离 / km
- 数量规则: K_empty_h/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_freight`
- 来源:

###### 因果预约动力静止道路车辆时间服务 (`powered_idle`)

真实动力静止h及自身事前容量时间图，与行车及来源内含静止互斥；执行c_transport。

- 选定流: 因果预约动力静止道路车辆时间服务
- 流属性/单位: 时间 / h
- 数量规则: H_idle_h/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_freight`
- 来源:

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：实际载体保管及请求管理 (`residual`)

#### 输入

##### 产品流

###### 单责任外罩及包装载体原管理请求服务 (`cover_management`)

按c_jobs/c_treatment真实原单类请求，实际匹配完整部分非执行阶段各一次，即使零完成也保留。

- 选定流: 单责任外罩及包装载体原管理请求服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: J_cover_h/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residual`
- 来源:

###### 单责任书写纸载体原管理请求服务 (`paper_management`)

独立真实单类原请求，联合外罩纸请求不得克隆入两卡；按c_treatment记录实际阶段完成。

- 选定流: 单责任书写纸载体原管理请求服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: J_paper_h/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residual`
- 来源:

##### 废物流

###### 实物退回原外罩及包装丢弃载体 (`cover_return`)

独立称重真实退回事件，保留实际原份额状态责任证据，不加新W背景或虚构负发运。

- 选定流: 实物退回原外罩及包装丢弃载体
- 流属性/单位: 质量 / kg
- 数量规则: R_cover_h/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residual`
- 来源:

###### 实物退回原无涂层书写纸丢弃载体 (`paper_return`)

独立实际纸退回gate及原责任份额，不是状态编辑或追加供给。

- 选定流: 实物退回原无涂层书写纸丢弃载体
- 流属性/单位: 质量 / kg
- 数量规则: R_paper_h/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residual`
- 来源:

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 丢弃未喷漆后保险杠外罩及原包装载体 (`cover_carrier`)

按c_carriers实际直接责任同状态完整载体，全部实际零件表面包装组分须接收方明确准入，不自动处理。

- 选定流: 丢弃未喷漆后保险杠外罩及原包装载体
- 流属性/单位: 质量 / kg
- 数量规则: M_cover_h/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residual`
- 来源:

###### 接收方准入已书写或未用无涂层书写纸载体 (`paper_carrier`)

实际直接责任无涂层书写纸载体，按准入含已写使用前碎片，不含外罩出厂包装；执行c_carriers。

- 选定流: 接收方准入已书写或未用无涂层书写纸载体
- 流属性/单位: 质量 / kg
- 数量规则: M_paper_h/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residual`
- 来源:

##### 基本流

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_priority | all inventory rows | 直接实测细分优先于固定适用共享驱动量；仅证实缺席专用才略比例。每正共享来源须全部受益方完整同单位有限正驱动量。不重归一已知份额以藏未知责任、不重复最终责任份额、不抹闲置失败资源。不允许金额分配或自动副产品回收信用。 | ghg-product-2011 |
| a_sources | failed_original; loaded_road; empty_road; powered_idle | c_acceptance固定当前原W/I互斥责任，c_transport固定来源批次份额最终责任层及阶段去向。S制造不作RETAIL完整条件。 |  |
| a_capital | building; cover_trestle; counter; luminaire; hand_cart; pen; bench_balance; platform_scale; weighing_holder; measuring_tape | 按c_asset，每实际asset_id唯一映射一个资本行r，并保留完整row_instance_ids集合。A_row_h=sum_a_in_row_r(f_a_h*1原对象Item(s))。逐实例按自身原生阶段B/D独立恢复完整V_a，再X_capital_row_h=sum_a_in_row_r(f_a_h*V_a)，环境贡献=X_capital_row_h/Q。不得将行总对象当量乘任意单实例背景或另乘寿命份额。各实例e/L仍按c_asset为物理h或同几何m2*h，不以时间或环境向量代计数。逐实例保留原来源责任及全历史替换后才汇总，不新购或强制每实例拆卡。 | ghg-product-2011 |
| a_jobs | cash_deposit; floor_cleaning; sanitary_access; cover_management; paper_management | c_jobs固定实际原生原服务单位及仅直接原最终责任。c_treatment完整已完成U及直接部分非执行来源独立于载体kg/Q。真实联合合同不机械拆；超出单责任单类范围须匹配扩展审查，不克隆来源ID。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_original; retail_service | 原始实测事件来源记录 | original_id; event_id; pool_id; pool_version; part_number; actual_revision; region; factory_finish; packing_BOM; customer_purpose; channel; acceptance_valid; acceptance_revocation; physical_custody; responsibility_class; source_W; source_I; source_native_activity; source_native_B; source_native_D; source_stage_id; original_Q; I_handling_worker_id; I_handling_start_s; I_handling_end_s; I_handling_person_h; I_handling_original_id; I_handling_source_id; I_handling_native_B; I_handling_native_D; I_handling_clock_calibration; I_handling_direct_scope; child_id; event_time; child_state; child_custody; presence_before; presence_after; transition_cause; open_present; close_present; opening_held_kg; generated_kg; dispatch_gross_kg; dispatch_tare_kg; return_gross_kg; return_tare_kg; closing_held_kg; confirmed_missing_kg; retained_portion_id; state_start_gross_kg; state_start_tare_kg; state_end_gross_kg; state_end_tare_kg; state_start_time; state_end_time; event_free_proof; weighing_calibration; clock_calibration | 在零售商从供应方实际接收及逐事件更正时核原标签料号版本表面完整包装、渠道及最终顾客目的。独立记录原子件前后保管和完整验收，计真实变化，不当托运批数。独立取得实际原W/I来源原生范围B/D、接收方状态及来源归属。以房东图纸账单、直接观察和完整区间覆盖核排除活动及服务设备。c_acceptance/c_custody原台账为同一原记录，cp_residual只查看相同ID，不重复测量。 保留原未归一总量及原来源ID，仅执行关联固定规则及一次最终Q。 | 原子件ID、存在指示、独立完整Item(s)、另列实物kg、原生来源单位及校准时间 | 逐接收事件验收撤销更正；独立期初期末盘点及全过程缺席覆盖 | 完整声明池期间及全部原来源寿命关联修订，含闲置失败取消区间 | 实际门店及具名供应接收来源边界，不假设现场供应方 | 每参考流 | 原始签字记录、校准量程分辨率时钟不确定性、完整来源责任闭合及残差调查，缺失不完整 |
| cp_paper | clerical | record_paper | 原始实测事件来源记录 | sheet_id; source_id; origin_time; origin_condition; origin_gross_kg; origin_external_tare_kg; source_m0_kg; origin_piece_kg; first_use_event; pre_use_loss_event; paper_reserved_area_h; paper_reserved_area_all; storage_reserved_m2h_h; storage_reserved_m2h_all; source_A; source_B; source_D; source_stage_id; old_owner_version; new_owner_version; unassigned_origin_kg; transferred_origin_kg; Q; origin_scale_id; origin_calibration_id; source_total_gross_kg; source_total_external_tare_kg; source_total_time; source_total_scale_id; source_total_calibration_id | 原接收gate储存状态变化前逐完整纸识别并用校准台式天平称毛皮重及独立来源总量，冻结原ID时间条件和原生完整供给来源。每整纸首次使用使用前损失事件保留实际事前书写面积或储存面积时间目的图、完整全部责任划分及旧新责任。于实物移动期末独立称当前纸作QA，不以当前湿kg替代原参考。执行c_paper。 保留原未归一总量及原来源ID，仅执行关联固定规则及一次最终Q。 | 原关口kg及独立当前实物kg；m2；m2*h；原生来源单位；ID时间戳 | 逐原纸接收首次使用使用前损失更正；实物期初期末及全部移动 | 完整声明池期间及全部原来源寿命关联修订，含闲置失败取消区间 | 实际门店及具名供应接收来源边界，不假设现场供应方 | 每参考流 | 原始签字记录、校准量程分辨率时钟不确定性、完整来源责任闭合及残差调查，缺失不完整 |
| cp_energy | facility | lighting_electricity | 原始实测事件来源记录 | meter_id; segment_id; open_time; close_time; raw_open_kWh; raw_close_kWh; correction_open_kWh; correction_close_kWh; boundary_event; old_last_reading; new_first_reading; calibration; coverage; included_submeter_ids; direct_kWh_h; shared_kWh; served_floor_m2h_h; served_floor_m2h_all; Q; metering_source_id; metering_tool_BOM; metering_native_scope; metering_included_stage_ids; metering_calibration_resource_proof; metering_timebase_source_id | 每同表无复位段边界读取原累计表底及适用有符号校准修正；独立记录真实复位换表旧最后新首仪器时间。以来源图核完整时间来源覆盖及确切内含分表阶段。实测照明地面多边形及全部用途预留区间，含闭店闲置，直接分表优先；执行c_electricity。 保留原未归一总量及原来源ID，仅执行关联固定规则及一次最终Q。 | 原修正kWh；MJ；米坐标；m2*h驱动量；校准时间；ID | 逐段边界复位换表；逐照明几何用途变化；实际全过程 | 完整声明池期间及全部原来源寿命关联修订，含闲置失败取消区间 | 实际门店及具名供应接收来源边界，不假设现场供应方 | 每参考流 | 原始签字记录、校准量程分辨率时钟不确定性、完整来源责任闭合及残差调查，缺失不完整 |
| cp_assets | capital | building; cover_trestle; counter; luminaire; hand_cart; pen; bench_balance; platform_scale; weighing_holder; measuring_tape | 原始实测事件来源记录 | asset_id; model; full_BOM; native_stage_id; stage_A; stage_B; stage_D; stage_unit; included_stages; interval_id; start_s; end_s; purpose_id; original_owner; original_pool; original_version; prior_reservation; class_driver_h; class_driver_all; survey_vertices_m; surface_voids; expected_L; expected_life_evidence; actual_all_history_exposure; old_e; new_e; old_L; new_L; old_V; new_V; old_Q; source_version; actual_terminal_carrier; terminal_receipt_kg; Q; reserved_support_slots_h; reserved_cargo_m3_h; reserved_writing_area_m2_h; reserved_pan_slots_h; reserved_platform_slots_h; reserved_holder_slots_h; reserved_measuring_slots_h; served_floor_union_m2_h; all_owner_class_records; prior_surface_polygon_h; whole_surface_polygon; surface_reservation_proof; cargo_bay_geometry; cargo_payload_kg; cargo_allowable_kg; cargo_capacity_proof; cargo_volume_binding_proof; asset_row_id; row_instance_ids; row_membership_record_id; row_membership_version; complete_instance_inventory; asset_energy_state; energy_state_BOM_proof; calibration_event_id; verification_event_id; metrology_asset_id; metrology_stage_A; metrology_stage_B; metrology_stage_D; metrology_stage_unit; metrology_full_scope; reference_tool_ids; reference_tool_scope_proof; metrology_staff_interval_ids; metrology_source_owner; metrology_included_stage_ids | 购置配置及逐来源维修报废事件核每完整物理资产型号物料、实际原生范围B/D及准确内含阶段。实测建筑柜台多边形孔洞、货物几何容量及c_asset逐类驱动量，在校准区间边界记录。每对象一条实物时钟，实际事前全部用途预留，不编时刻表。独立取得同单位预期寿命依据及全部历史受益方责任池Q原向量版本。独立称实际终端准入载体及来源范围后再同寿命归属。执行c_asset，须真实完整对象原来源及不确定性。 在每期初期末购置报废变化时，独立盘点全部实际实例及唯一asset_row_id、完整row_instance_ids和归属版本；汇总当量前核逐实例原生来源。逐两秤检查机械无电池外供电状态。每实际例行校准核验事件采其资产资源工具来源原生A/B/D及原人员区间ID，含真实消耗失败阶段。cp_assets/cp_support读取同一metrology_staff_interval_ids及原来源记录，每来源只入ASSET维护一次后寿命归属，不另作本期人员量。 保留原未归一总量及原来源ID，仅执行关联固定规则及一次最终Q。 | 完整对象Item(s)；原生阶段单位；设备h；同几何m2*h；特定时隙s、m3*s、m2*s；终端kg；ID | 逐寿命来源修订；逐实际区间用途配置变化；对象全历史 | 完整声明池期间及全部原来源寿命关联修订，含闲置失败取消区间 | 实际门店及具名供应接收来源边界，不假设现场供应方 | 每参考流 | 原始签字记录、校准量程分辨率时钟不确定性、完整来源责任闭合及残差调查，缺失不完整 |
| cp_support | support | staff_time; cash_deposit; floor_cleaning; sanitary_access | 原始实测事件来源记录 | worker_id; shift_id; cell_start_s; cell_end_s; original_purpose; prior_reserved_person_seconds_h; prior_reserved_person_seconds_all; direct_person_h; native_scope; native_B; native_D; source_id; Q; timebase_tool_id; timebase_model_BOM; timebase_energy_state; timebase_work_interval_ids; timebase_source_id; timebase_source_native_A; timebase_source_native_B; timebase_source_native_D; timebase_source_native_unit; timebase_period_exposure_h; timebase_expected_life_h; timebase_all_history_exposure; timebase_source_scope_proof; timebase_included_stage_ids; timebase_calibration_maintenance_ids; timebase_original_owner_pool_version; metrology_staff_interval_ids; metrology_staff_source_exclusion_proof; timebase_interval_start_s; timebase_interval_end_s; timebase_interval_source_owner; timebase_all_history_source_periods; timebase_old_fraction; timebase_new_fraction; timebase_old_vector; timebase_new_vector; timebase_historical_source_period_D; timebase_historical_owner_Q; timebase_source_stage_id; job_id; job_type; original_request_time; first_resource_time; original_owner; original_pool; original_version; native_contract; actual_stage_id; actual_stage_A; actual_stage_B; actual_stage_D; actual_stage_unit; source_assignment_proof; included_stage_ids; reserved_surface_m2; reserved_occasion_id; facility_ingress; facility_egress; source_clock; source_uncertainty; actual_outcome | 观察完整原付薪人员时钟及事前目的预约台账、实际银行请求步行到访、独立预约清扫表面多边形、实际设施进入离开事件及事前唯一原目的证据。首次预约申请即识别原请求，不按成功识别。逐真实完整合同取得原生D、全部实际执行失败非执行阶段、实际阶段范围B/D、准确最终责任来源细分及独立完整来源闭合。记录真实自有内含工具水能源废物资本及准确本地来源排除，不默认完整供应商。完整缺席须真实来源期间证据，未知仍不完整。执行c_staff/c_jobs。 读取实际机械工作计时器型号物料供能状态及独立有证完整内含来源、原生阶段A/B/D、原设备区间来源期间用途及全历史。核实期间e/L和全部历史替换先于供应person*h D；已内含资源只作证据，不二次展开。与cp_assets仅记录同一ASSET计量人员区间一次，并从本期H_staff_h排除；时基资源内含未知仍不完整。 保留原未归一总量及原来源ID，仅执行关联固定规则及一次最终Q。 | person*h；独立单实物计时器h及同单位寿命；实际内含来源原生A/B/D单位；原生请求使用事件Item(s)；预约m2与完成m2分列；校准秒；ID | 逐付薪单元、实际请求预约到访清洁作业使用事件阶段更正，含失败无结果事件 | 完整声明池期间及全部原来源寿命关联修订，含闲置失败取消区间 | 实际门店及具名供应接收来源边界，不假设现场供应方 | 每参考流 | 原始签字记录、校准量程分辨率时钟不确定性、完整来源责任闭合及残差调查，缺失不完整 |
| cp_freight | freight | loaded_road; empty_road; powered_idle | 原始实测事件来源记录 | transport_source_id; event_id; stage_id; destination_owner; starting_scope; assigned_quantity; applied_layers; source_native_activity; provider_B; provider_D; provider_unit; vehicle_id; cargo_bay_vertices_m; actual_cargo_configuration; allowable_payload_kg; actual_loaded_kg; load_gross_kg; external_holder_tare_kg; cargo_owner; cargo_original_id; envelope_vertices_m; actual_exclusions; capacity_proof; volume_binding_proof; original_reserved_m3; reservation_time; segment_km; empty_segment_km; idle_seconds; all_beneficiary_driver; original_owner_pool_version; Q; vehicle_metering_tool_ids; vehicle_metering_native_scope; vehicle_metering_included_stage_ids; vehicle_metering_calibration_resource_proof | 逐真实装载出发前路线模式变化测货舱及保护包络米坐标长方体、实际质量容量资格及原全部受益方事前容积预约。记录实际里程GNSS分段，独立计动力静止时间，匹配供应原生载货空驶静止边界。原毛重仅扣外部不随行称量容器，所有随行零件包装约束件保留在已核实载荷定义内。排除载物互斥且继续实际来源责任。按c_transport观察原来源批次份额责任归属、真实已分量及已应用层、阶段去向与确切内含来源排除。 保留原未归一总量及原来源ID，仅执行关联固定规则及一次最终Q。 | 车辆km；动力车辆h；m3；独立kg；m3*km及m3*s驱动量；原生供应B/D单位；ID | 逐真实装卸出发前预约分段空驶动力静止区间修订 | 完整声明池期间及全部原来源寿命关联修订，含闲置失败取消区间 | 实际门店及具名供应接收来源边界，不假设现场供应方 | 每参考流 | 原始签字记录、校准量程分辨率时钟不确定性、完整来源责任闭合及残差调查，缺失不完整 |
| cp_residual | residual | cover_carrier; paper_carrier; cover_return; paper_return; cover_management; paper_management | 原始实测事件来源记录 | original_id; child_id; event_id; event_time; child_state; child_custody; presence_before; presence_after; transition_cause; open_present; close_present; opening_held_kg; generated_kg; dispatch_gross_kg; dispatch_tare_kg; return_gross_kg; return_tare_kg; closing_held_kg; confirmed_missing_kg; retained_portion_id; state_start_gross_kg; state_start_tare_kg; state_end_gross_kg; state_end_tare_kg; state_start_time; state_end_time; event_free_proof; weighing_calibration; clock_calibration; job_id; job_type; original_request_time; first_resource_time; original_owner; original_pool; original_version; native_contract; native_D; actual_stage_id; actual_stage_A; actual_stage_B; actual_stage_D; actual_stage_unit; source_assignment_proof; included_stage_ids; reserved_surface_m2; reserved_occasion_id; facility_ingress; facility_egress; source_clock; source_uncertainty; actual_outcome; Q; carrier_id; carrier_class; original_portion_id; original_owner_pool_version; direct_segregation_proof; dispatch_event_id; return_event_id; actual_constituents; actual_state; receiver_admission; dispatch_D_kg; receiver_R_kg; original_intake_portion_id; unique_completed_U_kg; completion_evidence; full_stage_B; full_stage_D; actual_partial_start_s; actual_partial_end_s; partial_clock_error_s; partial_resolution_s; partial_scope; partial_native_A; partial_native_B; partial_native_D; consumed_nonprocessing_A; nonprocessing_native_B; nonprocessing_native_D; exclusive_stage_ids; all_owner_source_closure; old_vector_version; new_vector_version | 逐生成丢弃发运退回识别实际原载体子件责任池，直接隔离并经校准称同状态份额毛皮重。按c_custody/c_carriers独立观测暂存、全部真实移动、确认失踪及同留存份额无事件端点状态变化；商品废物为同一原保管台账，与cp_goods仅查看一次。取得全部实际组分状态物料清单的接收方签字准入。独立观测接收方处理前R、唯一原完全处理U、原单类单责任请求、实际直接部分执行时钟谱系资源及真实消耗非执行来源；完整原生范围B/D及来源闭合，不把接收当完成。按c_jobs/c_treatment记录旧新阶段向量并替换历史。 保留原未归一总量及原来源ID，仅执行关联固定规则及一次最终Q。 | 独立原物存在Item(s)、载体kg及D/R/U kg；原请求Item(s)；阶段h原生单位；端点秒误差；ID | 逐实物状态接收管理事件区间；独立期初期末及逐修订 | 完整声明池期间及全部原来源寿命关联修订，含闲置失败取消区间 | 实际门店及具名供应接收来源边界，不假设现场供应方 | 每参考流 | 原始签字记录、校准量程分辨率时钟不确定性、完整来源责任闭合及残差调查，缺失不完整 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_acceptance | retail_service; failed_original | 在活动采集前事前固定同一配置的池h及覆盖期间，保留零销售、失败和闲置期间。Q按h内当前最终有效且符合实体柜台条件的完整original_id去重计数；真实撤销即使没有移动也取消有效性，纯财务变更不取消。重复移动不增加最终服务。按实际原始零件包装核实全部配置组分，其他或旧料号须按b_admission及class_scope提供自身当前材料/模塑/底漆/BOM/包装/来源证据，不自动互换或笼统排除料号。每完整原件i只保留一个当前来源责任类别：S为有效合格销售，F为实际不可逆非销售消耗、丢弃或确认丢失，T为具名退回转移系统继续承担来源，O为任何地点仍未决或开放的原来源责任。隔离、开包或退回本身不证明F或验收撤销。原整件W_i含供应方发运gate的实际完整零件及原包装制造；I_i为独立实测该gate至零售商接收的运输搬运向量。逐实际阶段按V=A_native*B_native/D_native恢复，D须独立为正并匹配状态单位；原产品阶段实际原件数为1，运输搬运使用自身原生单位。若有证据的完整W已含某I阶段，标明并省略该确切独立阶段，不得两计。增量RETAIL仅计sum_F W_i和I_i各一次；S只可在另名GOODS系统加一次。T保留实际来源向量、接收方及状态，不虚构移动；O披露未决，不作零。N_F为当前F独立完整原件数；failed_original=N_F/Q，只有N_F>0时使用匹配完整接收gate来源均值(W_F+I_F)/N_F，其中W_F=sum_F W_i、I_F=sum_F I_i。本输入代表零售商接收gate完整原件，含W及全部实际I阶段各一次。证实N_F=0可省略该展开，未知不可以。子碎片不得另获整件W。后续来源、验收和责任更正须替换原分子、Q及全部历史版本，不塞入新的方便期间。Q=0池保留原量，不能归一化。仅当Q已知且为正，retail_service=Q/Q=1。 接收前人工装卸I阶段须直接实测原目的专属人员区间：I_handling_person_h=sum_worker_intervals((I_handling_end_s-I_handling_start_s)/3600)，保留原工人零件时间来源证据及原生搬运B/D。同时多工人加人时，不增原件数；未分共享搬运不在本直接路线，须先审查。独立记录实际消耗取消搬运资源。这些准确接收前区间设备来源阶段按来源事件阶段ID从接收后人员资本来源排除，不得省失。 | original_id; event_id; pool_id; pool_version; part_number; actual_revision; region; factory_finish; packing_BOM; customer_purpose; channel; acceptance_valid; acceptance_revocation; physical_custody; responsibility_class; source_W; source_I; source_native_activity; source_native_B; source_native_D; source_stage_id; original_Q; I_handling_worker_id; I_handling_start_s; I_handling_end_s; I_handling_person_h; I_handling_original_id; I_handling_source_id; I_handling_native_B; I_handling_native_D; I_handling_clock_calibration; I_handling_direct_scope | Q；互斥S/F/T/O来源责任；N_F；W_F；I_F | un-62281; toyota-5215908902 |
| c_custody | failed_original; cover_carrier; cover_return; paper_carrier; paper_return | 商品总体为至少一个实物在场、未丢弃商品子件的original_id；逐事件观测完整实际子件集合及前后状态。仅计互斥真实0→1类别supplier_receipt_01/customer_return_01/internal_in_01，及最后子件真实1→0类别customer_handover_10/supplier_return_10/internal_out_10/discard_10/confirmed_missing_10。pred_close_present=open_present+supplier_receipt_01+customer_return_01+internal_in_01-customer_handover_10-supplier_return_10-internal_out_10-discard_10-confirmed_missing_10。部分碎片或无移动状态修订不产生父物变化。原件事件总移动另记，不等于上述变化计数。现场实际丢弃仅将商品内部转为暂存废物，之后废物发运不再扣商品。已离开原件不得因之后无移动F决定再次退出。父物数、完整合格配置和kg独立。逐实物载体在目标加权前于每次真实外运退回称毛重及外部称量容器皮重：D=gross-tare，R=return_gross-return_tare，不从D净扣退回。独立称实际生成、期初期末暂存kg及确认失踪。state_change=sum_event_free_same_retained_portions((state_end_gross_kg-state_end_tare_kg)-(state_start_gross_kg-state_start_tare_kg))；保留独立端点、时间、无移动及校准证据，不由闭合反算。pred_close_kg=opening_held_kg+generated_kg+sumR+state_change-sumD-confirmed_missing_kg。每个分类型台账residual=observed_close-predicted_close，正为实际观测更多，负为更少；任一符号均调查，不强制成转移、排放、零或平衡状态变化。仅在汇总中抵销准确匹配的内部转移ID。 | original_id; child_id; event_id; event_time; child_state; child_custody; presence_before; presence_after; transition_cause; open_present; close_present; opening_held_kg; generated_kg; dispatch_gross_kg; dispatch_tare_kg; return_gross_kg; return_tare_kg; closing_held_kg; confirmed_missing_kg; retained_portion_id; state_start_gross_kg; state_start_tare_kg; state_end_gross_kg; state_end_tare_kg; state_start_time; state_end_time; event_free_proof; weighing_calibration; clock_calibration | 独立父物存在数平衡及暂存载体kg残差 |  |
| c_paper | record_paper | 本记录媒介仅为完整原始无涂层书写纸，不含卷纸或裁切库存。在储存状态变化前的原接收gate逐张识别并独立称量：origin_piece_kg=origin_gross_kg-origin_external_tare_kg。冻结实际条件、时间、校准，并独立称source_m0_kg；sum_piece(origin_piece_kg)须在实测不确定性内对账source_m0_kg，不能缩放强闭合。首次使用或互斥使用前损失时仅分配该原kg一次。原目的直接证据优先；真正共享纸按事前互斥书写预留面积比paper_reserved_area_h/paper_reserved_area_all，包含空白失败部分且完整并集覆盖纸张。共享使用前损失另按同张纸实际事前储存水平面积时间比storage_reserved_m2h_h/storage_reserved_m2h_all，涵盖全部受益方。G_paper_h累计原kg乘该唯一固定份额。正共享来源须完整、正、同单位分母；证实专用或缺席才省略比例，未知表示不完整。record_paper=G_paper_h/Q，单位原接收关口等效kg。先按逐实际阶段恢复完整供应V_s=sum_actual_stages(A_s*B_s/D_s)，含原入场运输，再乘G_s_h/source_m0_kg一次。当前湿纸kg及已用未用碎片另作实物保管QA。原责任source_m0_kg=sum_allh G_s_h+unassigned_origin_kg+transferred_origin_kg使用互斥原状态ID；已用纸不再取得供给。原测量更正替换全部原来源责任Q历史，不作为丢弃修正。保险杠出厂包装在原W内，不另作纸输入。 独立source_m0_kg=source_total_gross_kg-source_total_external_tare_kg，位于同原关口，保留自身source_total_time/scale_id/calibration_id；每原件保留origin_scale_id/origin_calibration_id。原来源残差=实测source_m0_kg-(sum_allh G_s_h+unassigned_origin_kg+transferred_origin_kg)，即实见减已计；正负均带不确定性调查，不再加回强闭合。 | sheet_id; source_id; origin_time; origin_condition; origin_gross_kg; origin_external_tare_kg; source_m0_kg; origin_piece_kg; first_use_event; pre_use_loss_event; paper_reserved_area_h; paper_reserved_area_all; storage_reserved_m2h_h; storage_reserved_m2h_all; source_A; source_B; source_D; source_stage_id; old_owner_version; new_owner_version; unassigned_origin_kg; transferred_origin_kg; Q; origin_scale_id; origin_calibration_id; source_total_gross_kg; source_total_external_tare_kg; source_total_time; source_total_scale_id; source_total_calibration_id | G_paper_h及完整原来源责任 |  |
| c_electricity | lighting_electricity | 逐实际同仪器无复位段E_kWh=(raw_close_kWh+correction_close_kWh)-(raw_open_kWh+correction_open_kWh)，修正为实际有符号真值减示值累计表底校准kWh。汇总覆盖期间全部互斥完整段；真实复位换表须独立记录旧表最后及新表首个仪器时间修正端点。不得跨仪器复位相减或再加复位修正。端点、校准修正或覆盖缺口未解决表示不完整。仅扣确实包含的供应方内含分表阶段一次，不互扣独立互斥表。直接细分优先。共享照明残余按全部受益方实际照明地面水平并集面积时间分配，含闲置闭店失败预留：E_h_kWh=direct_kWh_h+shared_kWh*served_floor_m2h_h/served_floor_m2h_all。正共享残余须完整正分母，缺席或专用省略比例。E_h_MJ=3.6*E_h_kWh，卡为E_h_MJ/Q。不以名义瓦数、面积或无设备声明替代实测用电。 供应方所有的表计时基硬件、实际运行能量及例行校准核验资源，须以实际原生范围及准确内含阶段ID证明位于匹配完整电力供应计量来源，直至已声明店内照明交付点。它们不是额外灯耗电或免费记录。未证明内含于该来源的现场另有自有动力表工具，在本固定适用范围外须先经完成审查，不将未知消耗作零。 | meter_id; segment_id; open_time; close_time; raw_open_kWh; raw_close_kWh; correction_open_kWh; correction_close_kWh; boundary_event; old_last_reading; new_first_reading; calibration; coverage; included_submeter_ids; direct_kWh_h; shared_kWh; served_floor_m2h_h; served_floor_m2h_all; Q; metering_source_id; metering_tool_BOM; metering_native_scope; metering_included_stage_ids; metering_calibration_resource_proof; metering_timebase_source_id | E_h_MJ |  |
| c_asset | building; cover_trestle; counter; luminaire; hand_cart; pen; bench_balance; platform_scale; weighing_holder; measuring_tape | 每a为一个独立识别、实际型号完整物料清单的物理对象，数量1，含内置部件。逐实际制造、安装、入场运输、维护、终端阶段按自身原生单位恢复V_a_stage=stage_A*stage_B/stage_D，或保留已证实展开的实际原阶段向量；仅汇总兼容环境交换成完整V_a。单对象事件不得再除多对象制造D。实际运行照明、原商品及人员阶段不在V_a内，其他行不得重复内置部件或内含阶段。建筑暴露为实际净服务地面水平并集m2*h；柜台为实际可用水平工作面并集m2*h，用实测米坐标多边形、互斥并集及有向鞋带面积扣实际孔洞；寿命L必须用完全相同几何及m2*h。支架、灯具、推车、笔、两种秤、称量容器及卷尺使用物理设备h。逐单一物理时间线划分真实互斥区间i：dt_i=end_s-start_s，device_h_i=dt_i/3600；sum dt_i须等于实测外层跨度，不留缺口重叠。直接专属区间归已证明用途。共享类别驱动量固定为：支架实际预留支承时隙秒，推车在已核实体积约束下实际事前预留可用货物包络m3*秒，笔预留原手写纸面积m2*秒，台式秤预留单秤盘时隙秒，平台秤预留平台时隙秒，容器预留实物占用秒，卷尺预留真实测量任务时隙秒，灯具实际照明地面并集m2*秒。各本类驱动量含使用前固定的实际闲置失败未用目的及完整全部受益方分母，不用当前销量或任意泛容量。设备e_a_h=sum_i(device_h_i*class_driver_h_i/class_driver_all_i)；仅正共享区间求比，专用省略。并行任务或通道不产生额外物理h。运行中f=e_a_h/expected_L，证据支持同单位预期总寿命，expected_L不短于实际累计暴露；数量1完整寿命来源的A_a_h=f。仅真实最终报废时，以e_actual_a_h/sum_ALL_historical_owners e_actual_a_h替换预期份额。保留全部旧新V/e/L/责任方池原Q，并替换每个历史原分子：delta_h=f_new_h*V_new_a-f_old_h*V_old_a，之后仅除原Q一次。期中寿命物料来源修正仍用修正预期总L，不强制历史和为1，不重启制造。实际终端载体kg及原生终端向量先入V_a，再按同一寿命责任一次，不作额外本期零售废物。暴露来源未解释残差仍不完整，不塞给报废期。披露几何容量时钟及寿命不确定性。 实际逐区间本类原记录按asset_id/interval_id/purpose_id索引。八类设备的class_driver_h_i分别定义为dt_i乘reserved_support_slots_h、reserved_cargo_m3_h、reserved_writing_area_m2_h、reserved_pan_slots_h、reserved_platform_slots_h、reserved_holder_slots_h、reserved_measuring_slots_h或served_floor_union_m2_h。class_driver_all_i为完整all_owner_class_records中同类别同维度同区间之和，不加不同设备驱动量。这些class_driver别名为派生量，不替代原测量。建筑柜台e_a_h=sum_i(area(prior_surface_polygon_h_i)*dt_i/3600)，实际事前全部责任表面多边形须互斥且覆盖whole_surface_polygon，含闲置未用目的预留及原surface_reservation_proof。共同表面责任未知不得事后挑选。货物预约几何技术载荷及实际载体质量须独立证明所声明推车体积约束条件。 asset_id为不可变的逐个物理实例，不是型号数量。将asset_row_id固定为唯一匹配具名资本类别，按行池独立盘点完整row_instance_ids集合，保留row_membership_record_id/版本及购置报废转移谱系。每实际适用实例仅出现一次，不选任意代表实例或默认每行数量1。A_row_h=sum_a_in_row(f_a_h*1 Item(s))，X_capital_row_h=sum_a_in_row(f_a_h*V_a)，行环境贡献=X_capital_row_h/Q。各实例保留自身e/L、完整V_a及旧新来源责任Q历史；更正先替换受影响实例历史再汇总，不以总等效计数乘任意背景。完整实例覆盖或唯一行来源映射未知表示不完整。bench_balance及platform_scale适用实际供能状态为机械，无电池、电读数或外供电，须实际型号物料检查证据。动力仪器须另经明确来源方法审查，不置零或藏入照明耗电。两种秤及尺寸卷尺的实际例行校准和核验均为被识别资产的维护来源事件：逐实际原生单位恢复metrology_stage_A*metrology_stage_B/metrology_stage_D后入V_a，再按同一历史寿命份额。metrology_full_scope/reference_tool_scope_proof须涵盖实际使用可追溯砝码、测试夹具、参考仪器时基及其完整资本维护、耗材、供应方人员出行残余管理，不虚构已有服务或把工具证据当免费。每真实事件及消耗失败阶段保留。本地实际付薪计量人员区间按匹配person*h供应向量归该ASSET维护来源，从本期staff_time排除；完整维护来源已内含准确阶段不再次展开。以真实来源事件工具区间ID及完整原生来源闭合证明内含，不凭供应商名字。实际资源来源范围缺失则不完整，不能事后贴研究专用标签。 | asset_id; model; full_BOM; native_stage_id; stage_A; stage_B; stage_D; stage_unit; included_stages; interval_id; start_s; end_s; purpose_id; original_owner; original_pool; original_version; prior_reservation; class_driver_h; class_driver_all; survey_vertices_m; surface_voids; expected_L; expected_life_evidence; actual_all_history_exposure; old_e; new_e; old_L; new_L; old_V; new_V; old_Q; source_version; actual_terminal_carrier; terminal_receipt_kg; Q; reserved_support_slots_h; reserved_cargo_m3_h; reserved_writing_area_m2_h; reserved_pan_slots_h; reserved_platform_slots_h; reserved_holder_slots_h; reserved_measuring_slots_h; served_floor_union_m2_h; all_owner_class_records; prior_surface_polygon_h; whole_surface_polygon; surface_reservation_proof; cargo_bay_geometry; cargo_payload_kg; cargo_allowable_kg; cargo_capacity_proof; cargo_volume_binding_proof; asset_row_id; row_instance_ids; row_membership_record_id; row_membership_version; complete_instance_inventory; asset_energy_state; energy_state_BOM_proof; calibration_event_id; verification_event_id; metrology_asset_id; metrology_stage_A; metrology_stage_B; metrology_stage_D; metrology_stage_unit; metrology_full_scope; reference_tool_ids; reference_tool_scope_proof; metrology_staff_interval_ids; metrology_source_owner; metrology_included_stage_ids | 逐实例e_a_h/f_a_h/A_a_h及历史差量；A_row_h Item(s)；X_capital_row_h原交换向量 | ghg-product-2011 |
| c_staff | staff_time | 实际付薪人时覆盖收货、安全人工搬运、柜台、检验盘点、记录、现金保管、步行银行及卫生设施和本地行政。逐人实际时钟划互斥校准单元，直接实际目的优先，真正共享闲置单元采用完整事前预留人秒映射，含失败未用目的。H_staff_h=sum已归属实际人秒/3600，同单元不同时作搬运和行政。实际雇佣行政来源须匹配person*h原生D及有证据完整范围；排除已另计本地建筑用电资产清洁银行卫生准确阶段。不从工资或工作h推环境食物、通勤或家庭活动。个人消费及日常通勤明确在增量RETAIL外。 c_acceptance准确接收前原I人员资源阶段须按原来源事件阶段时间证据从本接收后来源排除，不两计或静默删除。 本地日常时间戳使用已识别发条驱动机械工作计时器，无电池外供电，并由具名完整雇佣行政服务实际作为已证实内含工作工具阶段供给。须实际timebase_tool_id、型号物料供能状态、工作区间、校准核验维护资源及来源阶段证据证明范围，不假定已有供应方。保留其真实原生A/B/D/单位及责任：内含资本贡献先按实际期间物理设备exposure_h/独立有证同单位总expected_life_h乘完整实际对象向量，采用单一设备时间线及固定寿命方法的全历史预期最终替换；不按每person*h或每时间戳买整表。完整历史暴露含全部实际非工作及其他责任方，不按并行佩戴任务复制；这是来源阶段证明要求，不另作清单流或再乘目标份额。完整人员来源分子须在独立实际匹配person*h原生D之前内含该期间阶段一次，再按已有人员秒规则分配一次。保留原来源责任池版本及准确内含阶段，已内含计时器校准量仅作QA，不再次添加。内含工具未证或固定来源外另有现场时基，须先经来源完成审查，不免费、不将未知作零或事后称研究专用。归c_asset的本地资产校准核验人员区间凭准确原区间来源证据从H_staff_h排除，普通商品检验记录仍在本行。 内含时基明确方法为：每互斥时钟区间i只归一个有证原来源期间用途，包括工作或非工作闲置，dt_h_i=(timebase_interval_end_s-timebase_interval_start_s)/3600；区间和等于唯一物理时钟跨度。period_exposure_t_s为该来源期间dt_h_i之和，不是工人数乘时钟h。V_t=sum_actual_tool_stages(A_tk*B_tk/D_tk)，含实际维护校准一次。运行中f_t_s=period_exposure_t_s/expected_life_t_h，预期寿命不短于实见累计暴露；仅真实最终报废时替换为period_actual_exposure_t_s/sum_ALL_actual_history_exposure_t。各修正原来源期间工具delta_s=f_new_t_s*V_new_t-f_old_t_s*V_old_t替换原时钟工具阶段向量及其所在人员来源分子和版本，不替换原生分母。对同一原人员来源期间s，B_s为完整native_B分子，D_s为独立实测正native_D，单位person*h，H_s_h为已有来源期间人员时钟及预约图得到的实际原责任方person*h。D_s及实测人员量归属图未变时，B_new_s=B_old_s+delta_s，delta_N_s_h=H_s_h*delta_s/D_s，历史归一差量为delta_N_s_h/Q_original_h。替换每个原阶段来源版本并向全部历史原责任Q后代传播，保留实际D_s和H_s_h原值。D_s仅可因其原分母测量另有独立证据的更正而改变；H_s_h仅可因其原人员时间或原责任图另有独立证据的更正而改变；否则各自保留原值，两者均不得由环境向量delta替代。该另有证据的更正按保留的独立旧新测量重算delta_N_s_h=H_new_s_h*B_new_s/D_new_s-H_old_s_h*B_old_s/D_old_s，再按c_acceptance原Q历史处理。不塞本期残差或重启制造。保留全部原用途来源期间及非工作谱系。实际完整人员供应分子在独立person*h原生D之前仅内含f_t_s*V_t一次，不在已内含来源上追加重复量。 工具阶段别名A_tk/B_tk/D_tk分别为按timebase_tool_id/timebase_source_stage_id索引、以timebase_source_native_unit计的timebase_source_native_A/B/D。expected_life_t_h=timebase_expected_life_h；period_exposure_t_s及最终实见别名period_actual_exposure_t_s均为原来源期间s的timebase_period_exposure_h。sum_ALL_actual_history_exposure_t为独立观测timebase_all_history_source_periods/timebase_all_history_exposure之和，不作闭合调节项。旧新份额向量字段保留带原量关联的历史派生f/V，不替代原区间阶段证据。 | worker_id; shift_id; cell_start_s; cell_end_s; original_purpose; prior_reserved_person_seconds_h; prior_reserved_person_seconds_all; direct_person_h; native_scope; native_B; native_D; source_id; Q; timebase_tool_id; timebase_model_BOM; timebase_energy_state; timebase_work_interval_ids; timebase_source_id; timebase_source_native_A; timebase_source_native_B; timebase_source_native_D; timebase_source_native_unit; timebase_period_exposure_h; timebase_expected_life_h; timebase_all_history_exposure; timebase_source_scope_proof; timebase_included_stage_ids; timebase_calibration_maintenance_ids; timebase_original_owner_pool_version; metrology_staff_interval_ids; metrology_staff_source_exclusion_proof; timebase_interval_start_s; timebase_interval_end_s; timebase_interval_source_owner; timebase_all_history_source_periods; timebase_old_fraction; timebase_new_fraction; timebase_old_vector; timebase_new_vector; timebase_historical_source_period_D; timebase_historical_owner_Q; timebase_source_stage_id | H_staff_h |  |
| c_jobs | cash_deposit; floor_cleaning; sanitary_access; cover_management; paper_management | 完整服务卡以真实合同、明确原生单位、来源边界、全部实际执行失败取消未用资源阶段及独立正原生D为条件；不宣称已获得供应商。本JOB路线要求每个原请求在首次资源预约或申请两者较早时即有一个最终原责任方池版本；直接实测细分须证明每阶段实际量归该请求。跨池联合请求不得克隆成数量1子行；真实未分共享来源须先经方法扩展审查。即使零执行零成功，原请求仍保留；重复尝试为子阶段，除非真实另有原请求。cash_deposit计实际步行到访银行并发起的原柜台存款请求；银行内部资本能源行政在完整来源，本地人员步行在staff_time，不虚构车程。floor_cleaning计每原单次清洁作业实际事前预约水平地面m2，含预约未做失败部分；已完成m2仅结果QA，不作分母。仅允许真实单责任原清扫预约、实测预留表面，恢复供应方自备工具材料用水废水运输处理及全部实际消耗阶段；不自动用泛组成或隐去残余载体。卫生服务按相邻外供设施实际进入至离开的一次事件，记录使用者、事件及时间；该事件必须有事前唯一用途证据，混合用途不在本直接路线。实际设施供水能源资本清洁废物在完整原来源；店内独立照明表须边界互斥。银行卫生机动车出行或个人生活消费不在该步行路线，不能缺证即假定无。管理计一个真实发行的单载体类单责任原请求，不克隆联合外罩纸请求。每请求向量V_j按匹配单位累计独立恢复实际阶段A_jk*B_jk/D_jk，或已证实展开的准确原阶段量；保留完整来源原生范围及独立全部责任方来源闭合。计数面积活动与V_j向量不同：卡数量分别J_cash_h/Q、C_floor_h/Q、J_sanitary_h/Q、J_cover_h/Q、J_paper_h/Q，各单位只代表匹配完整原阶段来源一次，不再整请求展开。已分准确本地资产电力人员阶段按来源事件阶段ID排除一次，不因供应商名字不同就算互斥。完整处理运输阶段先分别执行c_treatment/c_transport，资产来源先c_asset，再进入V_j。泛阶段秒数代理不得覆盖这些物理规则。合同、实际来源归属、组分或结果未知仍不完整，不默认成功或零。 各适用原来源活动定义d_j=1 Item(s)，对应一次现金、卫生、外罩或纸请求使用事件；清扫d_j为独立实测正reserved_surface_m2。q_row_h=sum_j d_j，保留逐j完整V_j。匹配来源强度为V_j/d_j，故环境贡献=sum_j(d_j*(V_j/d_j))/Q，不得用q_row_h乘一个整请求向量。供应阶段D独立于该派生原请求d_j，不再除阶段向量供应D。实际清扫来源未确立正预约面积则本路线不完整，不置零丢弃。 | job_id; job_type; original_request_time; first_resource_time; original_owner; original_pool; original_version; native_contract; native_D; actual_stage_id; actual_stage_A; actual_stage_B; actual_stage_D; actual_stage_unit; source_assignment_proof; included_stage_ids; reserved_surface_m2; reserved_occasion_id; facility_ingress; facility_egress; source_clock; source_uncertainty; actual_outcome; Q | J_cash_h；C_floor_h；J_sanitary_h；J_cover_h；J_paper_h及准确原阶段向量 | ghg-product-2011 |
| c_transport | loaded_road; empty_road; powered_idle | 适用道路车辆来源为已核实体积约束的封闭货舱路线，运送体积较大的未喷漆外罩包装，以及实际因果相连空驶和动力静止区间。核实实际可用货舱米坐标长方体分区、排除孔洞及允许载荷皮重；另测实际完整载重并证明质量约束不控制。按实际配置测每货物保护包络及必要互斥约束间隙，使用实测互斥长方体体积sum(length_m*width_m*height_m)，不默认目录包装体积。不规则大件用实际正交保护包络，不当作实心零件体积；嵌套共享包络须直接实测细分，否则不完整。模式活动标量为：载货来源实际车km、空驶来源实际车km、动力静止来源实际秒/3600 h。供应B/D须匹配原生模式单位、载荷运行期间及准确已含阶段，载体数量与环境向量区分。在每个尚未分配的来源→批次→原份额→责任层，载货均按实际匹配占用包络m3*segment_km；空驶用出发前冻结真实因果货物预约m3*empty_segment_km，含失败未用预约；静止用该事前预留m3*actual_idle_seconds。逐层保留全部受益方同单位有限正分母，不用当前空载荷或成功销售代替空驶闲置驱动量。起点要么完整来源实际原生活动，要么证实已在明确层分配的实际量；只略已证明层，各剩余层仅乘一次。证实专用来源省略共享比例；正共享来源分母未知或为零则不完整。展开前逐原阶段只定一次责任：ORIGINAL_I归原整件I_i后按c_acceptance当前S/F/T/O；ASSET归V_a后一次寿命份额；JOB归原V_j；PAPER归原纸来源后首次使用份额；未内含的接收后零售退回废物阶段归独立卡。资产请求纸内含原生运输只在独立卡作QA，不再展开。已证实完整供应方可含实见空驶静止阶段，仅排除准确独立阶段一次并留原生QA；内含未知不完整。K_loaded_h/K_empty_h/H_idle_h仅累计最终责任接收后RETAIL活动，为/Q前km/km/h标量。全部ORIGINAL_I模式在c_acceptance完整接收gate的failed_original来源内，仅在那里选F一次；其原生记录在这些独立行只作QA，不再次展开。空运海运个人机动车或质量约束路线不视为等价，须另经固定方法审查。实际失败退回行程即使未接收未处理仍保留。 保留每实际模式来源s的已分标量A_h_s及自身实际B_s/D_s，环境贡献=sum_s(A_h_s*B_s/D_s)/Q。兼容km或h之和仅用于报告，不得乘任意单一供应方或将已恢复向量再除D。 实际承运方里程GNSS时基及例行测量校准资源归已核实匹配车辆供应方模式来源，含实际能源资本维护阶段及原生B/D；保留工具来源阶段ID，准确已内含阶段从本地来源排除。日志本身不等于免费计量或内含证明。 | transport_source_id; event_id; stage_id; destination_owner; starting_scope; assigned_quantity; applied_layers; source_native_activity; provider_B; provider_D; provider_unit; vehicle_id; cargo_bay_vertices_m; actual_cargo_configuration; allowable_payload_kg; actual_loaded_kg; load_gross_kg; external_holder_tare_kg; cargo_owner; cargo_original_id; envelope_vertices_m; actual_exclusions; capacity_proof; volume_binding_proof; original_reserved_m3; reservation_time; segment_km; empty_segment_km; idle_seconds; all_beneficiary_driver; original_owner_pool_version; Q; vehicle_metering_tool_ids; vehicle_metering_native_scope; vehicle_metering_included_stage_ids; vehicle_metering_calibration_resource_proof | K_loaded_h；K_empty_h；H_idle_h；另行归属的原I及资产请求阶段向量 |  |
| c_carriers | cover_carrier; paper_carrier; cover_return; paper_return | 仅允许实物隔离、直接识别最终责任方的载体；每次外运和退回gate均以实际逐份额毛皮重证明原责任方池版本，不从装载比例推退回比例。各c=cover/paper的M_c_h=sum_actual_owned_dispatch(gross-tare)，R_c_h=sum_actual_owned_return(gross-tare)，不净扣退回或另加原制造。卡为M_c_h/Q废物输出及R_c_h/Q废物输入，仅实物保管记录，不自动获得处理生产背景。c_treatment及实际管理请求仅表征真实阶段一次。真实外罩加原包装混合载体只有接收方签字准入涵盖每一实际存在零件、出厂表面底漆、标签胶、保护膜纸箱封合物及真实碎片状态时才可保持完整；缺席组分另有独立证据，并非纯聚合物废料。纸载体为实际无涂层书写纸，按实际准入含已写未用碎片，不含随行外罩包装。联合责任载体或未证变化污染状态不得静默按比例分配，须先经匹配扩展审查及实际方法。c_custody保留全部实际原实物移动及独立暂存，不再作目标加权修正。 | carrier_id; carrier_class; original_portion_id; original_owner_pool_version; direct_segregation_proof; dispatch_event_id; dispatch_gross_kg; dispatch_tare_kg; return_event_id; return_gross_kg; return_tare_kg; actual_constituents; actual_state; receiver_admission; Q | M_cover_h；M_paper_h；R_cover_h；R_paper_h |  |
| c_treatment | cover_management; paper_management | 独立发运D、接收方处理前接收R及实际完成匹配完整处理的唯一原始处理前份额U为不同gate，不从发运接收或库存闭合推U。完整载体处理使用独立实测唯一已完成原接收kg U和匹配完整阶段B/D，D仅含对应已完成U原接收，不含拒收未完R。部分执行只允许直接细分单责任专用工作站区间：H_partial=sum((actual_partial_end_s-actual_partial_start_s)/3600)，保留完整原子件谱系、实际时钟校准漂移及端点分辨率。扣合计端点误差分辨率后的时长下界须为正；缺口端点谱系缺失则不完整，不插值或用接收质量代理。直接实测阶段量partial_native_A按自身原生B/D恢复一次，不用H_partial乘不相关完整处理因子；证明独立全部责任方来源闭合，无未解决共享来源。真实消耗的接收前非执行资源保留consumed_nonprocessing_A及自身同单位B/D、直接原请求来源归属时钟合同证据，即使U=0、H_partial=0也保留；预约本身不等于资源消耗。完整部分非执行阶段按来源事件阶段ID互斥。之后完成而内含时须替换旧责任来源阶段向量和每个历史分子差量，不再追加完整处理。不自动给回收信用、去向组成倍数或零失败假设。完整供应方内含载体及内部组分不再次排放处理。全部资源按c_jobs构成原管理V_j；载体kg不另自动触发背景。 逐部分区间的partial_clock_error_s为实际始末时钟校准加漂移界限之保守总和，partial_resolution_s为实际端点分辨率界限总和。duration_lower_h=(actual_partial_end_s-actual_partial_start_s-partial_clock_error_s-partial_resolution_s)/3600须为正，独立披露原界限，不作默认容差。 | job_id; carrier_class; original_owner_pool_version; dispatch_D_kg; receiver_R_kg; original_intake_portion_id; unique_completed_U_kg; completion_evidence; full_stage_B; full_stage_D; actual_partial_start_s; actual_partial_end_s; partial_clock_error_s; partial_resolution_s; partial_scope; partial_native_A; partial_native_B; partial_native_D; consumed_nonprocessing_A; nonprocessing_native_B; nonprocessing_native_D; exclusive_stage_ids; all_owner_source_closure; old_vector_version; new_vector_version | 实际完整U、部分及已消耗非执行原请求阶段向量 |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| q_identity | all inventory rows | 每流须待实际官方直读UUID公开状态双语baseName类型状态属性单位介质及receipt哈希匹配真实角色后绑定；支持属性单位不绑定服务产品废物流。名称为候选描述，不宣称官方流名。 | 实际官方响应receipt及实际前景角色状态原生范围 |
| q_complete | all inventory rows | 实际量供应接收方可待采，但所保留方法卡gate分母及来源阶段责任已固定。每实际来源纳入，完整缺席只省该来源，未知仍不完整。不默认零名义质量行业范围或法律安全结论。 | 完整期间来源清单及明确实见缺失缺席状态 |
| q_uncertainty | all inventory rows | 独立报告原精度校准时钟几何来源寿命不确定性；负值残差调查，不夹零或虚构排放。不假设样本外推湿度化学或运输容量换算。 | 原日志、不确定性推导及保留更正谱系 |
| q_projection | all inventory rows | 每强制来源义务进入支持规则协议计算并同步行ID原字段Inputs，源Markdown为准。双语比较实际对象状态方向单位公式否定强度，不止中文非空。 | 实际双语解析字段源单元比较及当前再生成投影 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_scope | all inventory rows | 作为完整guidance使用前以真实原件门店来源证据核全部限定信息及b_admission。原生合同背景范围不确立临床安装法律或安全使用批准。 |  |
| v_quantities | all inventory rows | 检查唯一最终Q、分类型单位、独立原生D、同单位e/L、互斥来源阶段去向、实际W/I S/F/T/O守恒及全历史替换。父子计数载体gate各自独立，残差身份覆盖未决阻止完整性。 |  |
| v_services | cash_deposit; floor_cleaning; sanitary_access; cover_management; paper_management | 要求实际完整原生合同来源、直接原责任及真实全阶段守恒，不静默拆有效组合或假定已取得服务。失败部分非执行资源零结果仍保留，完整处理新增须替换旧阶段。 |  |
| v_machine | all inventory rows | 从canonical Markdown再生成structured，要求当前源内容指纹schema及真实语义覆盖，含全部普通正文强义务。主agent整合后比较真实guidance字段。校验marker不证明科学或发布批准。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 须审查的该确切配置路线增量实体零售服务 |
| allowed_use | 实际来源完成、同边界兼容RETAIL及一次Q；另行GOODS明确去重加S一次 |
| excluded_use | 整车、所准入模塑聚合物本体后外罩类别之外的结构、再制造或旧件、已安装、重新喷漆、切割、钻孔、修复或演示的外罩、安装钣喷作业、个别车辆适配评估、线上邮购电话订单及其自提、批发、零售商重新包装或追加袋、有效销售后消费目的回收均排除。本适用路线为手工现金柜台、整张手写记录、人工搬运及电网照明，不使用服务本路线的电脑、打印机、电话订单系统、网络、支付终端、摄像机、供暖制冷、制冷剂或固定燃烧设备。真实发生须先经单独审查固定方法扩展；完整缺席证据须覆盖自有、房东、共享、租赁、临时和备用系统、全部服务区域，以及营业闭店闲置维护期间。未知表示不完整，不得当作零。 |
| required_metadata | 全部必需限定信息、准确原来源责任池版本、采集区间现场、原生单位阶段范围边界决定 |
| required_quality_disclosure | 未绑定身份、缺失缺席证据、原生合同背景缺口、不确定性及科学审查待完成；无默认数量范围 |
| update_trigger | 实际来源配置路线合同寿命验收责任更正须替换全部原量及双语投影历史 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-62281 | official_guidance | UN Statistics Division, CPC Version3.0,62281. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62281 | 实际491/492范围，不规定数量或证明覆盖整叶。 |
| toyota-5215908902 | handbook | Toyota Genuine, Rear Bumper Cover Without Paint52159-08902. https://autoparts.toyota.com/products/product/cover-rr-bumper-l-p-5215908902 | 料号、未喷漆车身外板规格及不同旧料号；网页不证明实际包装物料现货实体路线适配或LCI。 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard,2011, chapter9 tables9.1/9.2. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅一般细分及一致合理分配原则，本PCR具体驱动量、直接路线和公式为方法设计，不是来源强制或符合科学批准。 |
