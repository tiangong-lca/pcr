---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-household-furniture
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 专业实体店完整未组装未涂饰松木厨房餐桌套件自提零售


## 1. 范围与适用性

本PCR规定一套完整松木厨房餐桌套件在专业实体店的零售服务；确切范围、路线、证据门和不完整处理均由scope_guard、route_guard及plant_guard规定。其方法不扩展至整个分类叶。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-household-furniture |
| classification_refs | CPC3.0 62241; narrower |
| covered_products | 完整原厂未组装、未涂饰实心松木及胶黏剂室内厨房餐桌套件的家用家具专门实体店自提服务；实际品牌/尺寸/五金定义g |
| excluded_products | 不同材料/涂饰/已组装销售状态；38111金属框座椅及3812办公家具；部件/椅桌组合/旧展示物；route_guard以外路线 |
| representative_product | INGO146.300.09标称120x75x73cm未涂饰松木/胶四人餐桌仅为有限证据案例，尺寸/座位数/国家/包装数不是类别默认值 |
| production_route | 完整套件收货、人工搬运、储存、条件展示、实物选购、无纸柜台交易及未组装套件自提；含实际逆向及弃物对账 |
| market_state | 新原始完整未组装套件；已组装永久展示物是独立T资产状态，不与销售套件等同 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 在专业实体店完成对一套指定完整厨房餐桌套件的有效零售验收 |
| 数量要求 | 一套完整套件服务，不按箱或零件计 |
| 性能要求 | 实际批次、完整物料清单及五金、手册版本、未经涂饰未组装状态匹配，店门自提有效验收 |
| 使用寿命或周期 | 事前声明完整原池期间及全部晚修订，实际事件日期与原池版本并存 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一套完整未组装松木厨房餐桌套件的专业实体店零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际专业实体门店及期间; 松木厨房餐桌原件及批次编号; 完整套件物料清单及五金; 手册匹配版本; 未涂饰松木及胶黏剂状态; 实际原包装及箱数; 标称规格与实际测量区分; 人工搬运及无纸交易路线; 未组装自提与有效验收; 展示原件T及历史源; S/F/T/O与原池版本; 实际源原生D及范围; 无机组及干式路线证据; 退货与弃物终端证据 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | retail_service | 物品数量 | Item(s) | 一件参考流仅为一套完整匹配套件的有效验收服务；所有最终数量仅除一次Q，采用reference_flow基准。 |
| native_units | 所有清单行 |  |  | 保留各卡原生单位及实际服务商D；质量、计数、时间、面积、运输和数据存储单位不混加。3.6MJ/kWh为精确单位换算，不是用电因子；标称规格不换算实际净重。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际供应商发运的原始完整套件W与独立入场I，零售实物作业从门店保管起 |
| starting_condition_role | 原始背景责任门与实际保管门分开 |
| product_classification_scope | CPC3.0 62241；narrower；合格实际厨房家具38130 |
| recursive_input_rule | 零售服务不递归成为商品制造；failed_kit仅带原件F的W，S商品系统独立；见service_boundary |
| upstream_dataset_requirement | 实际同配置原W、独立I及每源完整B/nativeD、阶段和原件所有权 |
| disclosure | 实际场址、配置、状态、门、全部源及例外、所有权、期间版本及未知项 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_guard | 所有清单行 | 用于实际专业家用家具店实物选购、有人交易、门店自提的完整原厂未组装、未涂饰实心松木及胶黏剂室内厨房餐桌套件。品牌、尺寸、座位数和五金布局仅凭实际g变化。须有供应批次/材料/木材物种/胶及五金BOM、匹配原组装说明版本、完整工具/配件和包装证据。一完整套件始终为一个对象，不随实际箱数/部件数变化；标称尺寸/包装重量/默认国家不是实际净质量、载荷或LCI。INGO案例页面冲突依实际运单记录解决，不能规定其他型号。保持38130木制厨房家具，排除38111金属框座椅及3812办公家具，即使面向家用；排除其他木材/材料/涂饰路线、已组装销售套件/部件/椅桌组合及旧展示物销售，网页不证明实际场址/库存/批次/LCI。 | un-cpc-62241; un-cpc-38130; ikea-ingo-spec |
| class_scope | all inventory rows | 可复用类别为完整原厂未组装、未涂饰实心松木加实际胶/五金的室内家用厨房餐桌套件，专业家具实体选购自提。实际逐g说明/BOM决定route_guard内准入的手工展示组装及工具，不设INGO/货号/尺寸/工具数默认值。永久已组装展示物为独立资产状态，不等同销售套件。 采集前按厂家/场址/地区、实际松木物种及实木接合/胶黏剂/五金结构和制造路线、批次版本、完整原零件/配件/包装BOM、实际尺寸和直接实测套件/组分/包装质量、匹配组装说明及所需和随附手工工具、储存和未组装自提验收规格固定同质餐桌套件配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62241; un-cpc-38130; ikea-ingo-spec; ikea-ingo-assembly |
| route_guard | 所有清单行 | 纳入人工卸货、人力平板车搬运、干燥常温储存、已组装展示以及在可重复使用保护垫上进行的手动展示组装或紧固；顾客取得匹配的完整未组装套件。不纳入销售套件组装、换件、涂饰、涂装、切割、卖家安排的顾客送货、邮购或互联网零售及批发。最终处置前失败的移动尝试及逆向保管仍保留资源。拆包不自动成为F或废物；重新封装的完整匹配套件可仍为商品。缺件或换件套件、湿式清洁、现场打印或维修、新包装及不同路线保留为实际例外记录，在补充双语具名卡前阻止完整性；不得视为零或消失。 仅实际匹配说明及BOM决定工具要求，案例五金和工具数量绝非默认值。现有外部螺丝刀卡仅在该g实际需要时纳入手动十字螺丝刀。实际新增另行提供工具须在完整性前有自身具体双语卡及固定资产采集方法；不同的套件随附工具保留为已识别套件组分，不另造重复制造。 | ikea-ingo-assembly |
| plant_guard | power; assets | 无服务设备机组路线须以全期设备、公用工程、房东、租赁、临时及备用记录核实，覆盖全部直接或共享服务区域及营业、闭店、闲置和维护区间：无空间供暖或制冷，包括购热及无制冷剂供热，无燃烧、制冷剂设备或电动举升。实际LED、信息通信、安防、价格显示及日常检查的用电支持仍纳入并计量。不能确认不存在则完整性不通过；实际存在机组时，应用本PCR前须另行审查组分、阶段和介质扩展。 |  |
| service_boundary | retail | 增量RETAIL系统中，原始失败背景责任始于供应商发运门，零售作业始于实际门店保管，止于门店交付及原池晚退货、逆向和弃物对账。有效成功商品制造W_S及匹配入场I_S仅属于另行命名的GOODS系统，不是RETAIL完整性的条件。RETAIL必须计F制造及F入场；T保留于具名内部资产或接收方，O明确待定。实物保管附属输出customer_kit及supplier_return_kit不作特征化，只用于跟踪，不是商品生产抵扣；全部实际Waste载体及处理均须特征化。 |  |
| package_guard | assets; cleaning; inspection; digital; treatment | 完整实物对象或真实有界服务源，仅在具备实际原始对象或作业身份、完整物料清单及源阶段向量B、以卡片单位计的正值原生D、已执行阶段证据及逐项纳入或排除核验时可保留一张卡。本PCR规定源合同，并不声称已有服务商。不得把整桌或资产换成纯松木、把异质型号按数量混加，或把无关维修材料质量相加充作整机。实际事件更换和维护在同一对象版本内仍保留独立源编号。服务商远端资本及能源应保留，除非确切重叠的本地阶段编号证明排除。 |  |
| source_dedup | 所有清单行 | 每个确切源、事件、对象、阶段和区间只出现一次。门店运行用电独立于资本制造及安装、实际事件维护及末端；完整资产或作业向量排除相同本地运行。运输及处理先依freight_activity和complete_carrier_treatment形成资产、清洁、检查或服务商源向量，再仅接受一次该源所有权；不得在当前运输或处理卡再计。原生D和分子向量独立于已分配活动保留。 |  |
| study_boundary | assets; inspection | 零售收货、检查及展示所需的日常平台秤、卷尺、展示工具和保护垫均有具名完整实物供应卡。专用于增量LCA研究的仪器，只有具备事前冻结的独立研究用途及互斥源阶段所有权记录才可排除；不得事后为降低负荷改用途。日常作业和全部失败尝试仍是零售资源。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| land | 零售场址占用 | required | 按实际存在及本PCR固定路线门；有据不存在才不适用，未知不完整 | foreground | 每参考流 |
| retail | 收货、展示、销售及保管对账 | required | 按实际存在及本PCR固定路线门；有据不存在才不适用，未知不完整 | foreground | 每参考流 |
| power | 本地用电运行 | required | 按实际存在及本PCR固定路线门；有据不存在才不适用，未知不完整 | foreground | 每参考流 |
| assets | 完整实物零售资产供应 | required | 按实际存在及本PCR固定路线门；有据不存在才不适用，未知不完整 | foreground | 每参考流 |
| digital | 数字及管理服务 | required | 按实际存在及本PCR固定路线门；有据不存在才不适用，未知不完整 | foreground | 每参考流 |
| cleaning | 日常干式清洁 | required | 按实际存在及本PCR固定路线门；有据不存在才不适用，未知不完整 | foreground | 每参考流 |
| inspection | 日常套件检查 | required | 按实际存在及本PCR固定路线门；有据不存在才不适用，未知不完整 | foreground | 每参考流 |
| freight | 外部运输 | required | 按实际存在及本PCR固定路线门；有据不存在才不适用，未知不完整 | foreground | 每参考流 |
| waste | 零售弃物发出 | required | 按实际存在及本PCR固定路线门；有据不存在才不适用，未知不完整 | foreground | 每参考流 |
| treatment | 实际弃物处理及部分暂存 | required | 按实际存在及本PCR固定路线门；有据不存在才不适用，未知不完整 | foreground | 每参考流 |

### 过程：零售场址占用 （`land`）

#### 输入

##### 基本流

###### 已建零售场址土地占用 （`retail_land`）

实测实际占用场址土地面积及区间时长；零售运行占用仅凭源及区间身份排除与上游建造或资产源确切重叠的阶段。 数量方法：按land_activity计算N_land_m2d/Q。

- 选定流：已建零售场址土地占用
- 流属性/单位：面积时间 / m2*d
- 数量规则：N_land_m2d/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_land`

### 过程：收货、展示、销售及保管对账 （`retail`）

#### 输入

##### 产品流

###### 供应商发运门的松木厨房餐桌原始完整套件，失败责任 （`failed_kit`）

原始供应商发运套件的生产及原包装，包括实际五金及实际原厂随附组装工具；此输入表示背景责任，不是再收货一次。 每个实际original_ID保留独立逻辑failed_kit交换实例：activity_i=F_i/Q Item(s)，仅关联其自身每一原套件W_i（供应商source_W/W_D已展开一次）。显示汇总活动sum_i(activity_i)=N_F/Q，制造原分子sum_i(F_i*W_i)=W_F。绝不以N_F/Q再乘sum_i(W_i)、其他原件向量或W_F本身；这些逐原件实例不再展开W_F/N_F。 数量方法：按original_ownership计算N_F/Q；每个原件W仅展开一次，其实际F入场运输按freight_activity计算。

- 选定流：供应商发运门的松木厨房餐桌原始完整套件，失败责任
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_F/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retail`
- 来源：ikea-ingo-spec; ikea-ingo-assembly

#### 输出

##### 产品流

###### 一套完整未组装松木厨房餐桌套件的专业实体店零售服务 （`retail_service`）

在门店自提门完成对完整匹配套件的有效验收；箱数与组成零件不另计服务。 数量方法：1 Item(s)；按service_count计算Q/Q。

- 选定流：一套完整未组装松木厨房餐桌套件的专业实体店零售服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retail`

###### 实际交给顾客的完整松木厨房餐桌套件 （`customer_kit`）

原件编号、实际完整套件状态、接收方、事件和保管门独立于最终验收及W/I所有权保留。 数量方法：按custody_count计算H_customer/Q；仅为scope_guard规定的实物附属流。

- 选定流：实际交给顾客的完整松木厨房餐桌套件
- 流属性/单位：物品数量 / Item(s)
- 数量规则：H_customer/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retail`

###### 实际退给供应商的完整松木厨房餐桌套件 （`supplier_return_kit`）

原件编号、实际完整套件状态、接收方、事件和保管门独立于最终验收及W/I所有权保留。 数量方法：按custody_count计算H_supplier/Q；仅为scope_guard规定的实物附属流。

- 选定流：实际退给供应商的完整松木厨房餐桌套件
- 流属性/单位：物品数量 / Item(s)
- 数量规则：H_supplier/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retail`

### 过程：本地用电运行 （`power`）

#### 输入

##### 产品流

###### 使用点交流电 （`store_electricity`）

互斥的门店照明、收银、信息通信、安防及实际电动检测用电；仅凭确切重叠编号排除服务商已含的远端或清洁作业用电。 数量方法：按electricity_activity计算3.6*E_target_kWh/Q。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：3.6*E_target_kWh/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_power`

### 过程：完整实物零售资产供应 （`assets`）

#### 输入

##### 产品流

###### 完整零售建筑结构及固定地面供应 （`building`）

实测预留可用服务地面并集m2*h；排除土地、货架、柜台、灯具和全部已列设备。 每个实际同质对象须有独立完整物料清单、供应商原生D及阶段向量；只汇总已确定的同种对象数量。 数量方法：按asset_activity计算A_building/Q。

- 选定流：完整零售建筑结构及固定地面供应
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_building/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整手动仓储货架供应 （`rack`）

逐层板编号的实测预留可用层板表面m2*h；不得使用未测层数乘数。 每个实际同质对象须有独立完整物料清单、供应商原生D及阶段向量；只汇总已确定的同种对象数量。 数量方法：按asset_activity计算A_rack/Q。

- 选定流：完整手动仓储货架供应
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_rack/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整收银柜台供应 （`counter`）

实测预留柜台工位秒，保留失败及闲置预留；排除终端和密码键盘。 每个实际同质对象须有独立完整物料清单、供应商原生D及阶段向量；只汇总已确定的同种对象数量。 数量方法：按asset_activity计算A_counter/Q。

- 选定流：完整收银柜台供应
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_counter/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整LED灯具供应 （`luminaire`）

实际设备区间小时按实测服务地面并集划分；保留闭店预留区间。 每个实际同质对象须有独立完整物料清单、供应商原生D及阶段向量；只汇总已确定的同种对象数量。 数量方法：按asset_activity计算A_luminaire/Q。

- 选定流：完整LED灯具供应
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_luminaire/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整人力平板搬运车供应 （`trolley`）

实测搬运车预留秒，含未成功移动及未用预留；包括车轮，不含电动举升。 每个实际同质对象须有独立完整物料清单、供应商原生D及阶段向量；只汇总已确定的同种对象数量。 数量方法：按asset_activity计算A_trolley/Q。

- 选定流：完整人力平板搬运车供应
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_trolley/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整手动十字螺丝刀供应 （`screwdriver`）

展示组装、拆装及紧固的实际工具预留秒；实际原厂随附组装工具仍在原套件来源内，随附扳手仅为INGO案例。 每个实际同质对象须有独立完整物料清单、供应商原生D及阶段向量；只汇总已确定的同种对象数量。 数量方法：按asset_activity计算A_screwdriver/Q。

- 选定流：完整手动十字螺丝刀供应
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_screwdriver/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：ikea-ingo-assembly

###### 完整可重复使用组装保护垫供应 （`assembly_mat`）

每块垫编号的实测覆盖作业面m2*h，含预留失败作业；不重复同一时段的保护面积。 每个实际同质对象须有独立完整物料清单、供应商原生D及阶段向量；只汇总已确定的同种对象数量。 数量方法：按asset_activity计算A_assembly_mat/Q。

- 选定流：完整可重复使用组装保护垫供应
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_assembly_mat/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：ikea-ingo-assembly

###### 原始完整已组装松木厨房餐桌展示物供应 （`display_table`）

一个原始桌编号，按display_ownership记录实际预留展示小时和累积原源责任；不是另一个失败套件。 每个实际同质对象须有独立完整物料清单、供应商原生D及阶段向量；只汇总已确定的同种对象数量。 数量方法：按asset_activity及display_ownership计算A_display_table/Q。

- 选定流：原始完整已组装松木厨房餐桌展示物供应
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_display_table/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：ikea-ingo-assembly

###### 完整收银计算机供应 （`pos_computer`）

实际物理设备预留秒，含闲置和失败购物篮处理；仅包括集成屏幕和电源。 每个实际同质对象须有独立完整物料清单、供应商原生D及阶段向量；只汇总已确定的同种对象数量。 数量方法：按asset_activity计算A_pos_computer/Q。

- 选定流：完整收银计算机供应
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_pos_computer/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整支付密码键盘供应 （`pinpad`）

全部授权尝试的实际设备预留秒；远端支付服务独立。 每个实际同质对象须有独立完整物料清单、供应商原生D及阶段向量；只汇总已确定的同种对象数量。 数量方法：按asset_activity计算A_pinpad/Q。

- 选定流：完整支付密码键盘供应
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_pinpad/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整门店网络路由器供应 （`router`）

实际设备区间小时按全部预留端点连接秒划分。 每个实际同质对象须有独立完整物料清单、供应商原生D及阶段向量；只汇总已确定的同种对象数量。 数量方法：按asset_activity计算A_router/Q。

- 选定流：完整门店网络路由器供应
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_router/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整安防摄像机供应 （`camera`）

实际物理设备区间小时按冻结且互斥的视场面积时间图仅划分一次；不得每通道各计整台设备小时。 每个实际同质对象须有独立完整物料清单、供应商原生D及阶段向量；只汇总已确定的同种对象数量。 数量方法：按asset_activity计算A_camera/Q。

- 选定流：完整安防摄像机供应
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_camera/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整安防网络录像机供应 （`nvr`）

实际物理设备区间小时按全部实测预留通道容量秒划分，对整台录像机仅计一次。 每个实际同质对象须有独立完整物料清单、供应商原生D及阶段向量；只汇总已确定的同种对象数量。 数量方法：按asset_activity计算A_nvr/Q。

- 选定流：完整安防网络录像机供应
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_nvr/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整电子价格显示器供应 （`price_display`）

实际设备预留显示小时；实际控制器、外壳及供电源物料清单须匹配，不假定可更换电池不存在。 每个实际同质对象须有独立完整物料清单、供应商原生D及阶段向量；只汇总已确定的同种对象数量。 数量方法：按asset_activity计算A_price_display/Q。

- 选定流：完整电子价格显示器供应
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_price_display/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整日常平台秤供应 （`platform_scale`）

收货、载体及失败称重的实际秤预留秒；排除真正独立且事前声明用途的LCA研究仪器。 每个实际同质对象须有独立完整物料清单、供应商原生D及阶段向量；只汇总已确定的同种对象数量。 数量方法：按asset_activity计算A_platform_scale/Q。

- 选定流：完整日常平台秤供应
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_platform_scale/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整手动卷尺供应 （`tape_measure`）

实际预留测量秒，包括失败的日常规格核查及实际场址、层板、保护垫几何测量。 每个实际同质对象须有独立完整物料清单、供应商原生D及阶段向量；只汇总已确定的同种对象数量。 数量方法：按asset_activity计算A_tape_measure/Q。

- 选定流：完整手动卷尺供应
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_tape_measure/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整日常电能表供应 （`electricity_meter`）

实际物理设备区间小时按实测预留服务回路设备秒仅划分一次；确切供电服务商电表阶段须分开且仅计一次。 每个实际同质对象须有独立完整物料清单、供应商原生D及阶段向量；只汇总已确定的同种对象数量。 数量方法：按asset_activity计算A_electricity_meter/Q。

- 选定流：完整日常电能表供应
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_electricity_meter/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整日常电功率记录仪供应 （`power_logger`）

日常记录仪模式实际存在时，物理设备区间小时按全部实际预留通道秒仅划分一次，不每通道计整机小时；有据仅表计模式时可不适用，独立专用LCA研究仪器按study_boundary处理。 每个实际同质对象须有独立完整物料清单、供应商原生D及阶段向量；只汇总已确定的同种对象数量。 数量方法：按asset_activity计算A_power_logger/Q。

- 选定流：完整日常电功率记录仪供应
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_power_logger/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

### 过程：数字及管理服务 （`digital`）

#### 输入

##### 产品流

###### 门店互联网连接服务 （`network_access`）

原始唯一连接小时服务；记录远端网络阶段，仅凭确切源及阶段编号排除本地路由器资本和电力。 数量方法：按digital_activity计算N_network_h/Q。

- 选定流：门店互联网连接服务
- 流属性/单位：时间 / h
- 数量规则：N_network_h/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`

###### 支付授权尝试服务 （`payment_authorization`）

不同实际执行授权尝试编号，包括拒绝、失败、撤销和重复尝试；多品项购物篮内部仅分配一次。 数量方法：按digital_activity计算N_payment/Q。

- 选定流：支付授权尝试服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_payment/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`

###### 零售管理处理服务 （`administration`）

实际管理处理及预留失败及闲置时间；供应商作业向量涵盖实际远端资源，排除重叠本地对象及阶段。 数量方法：按digital_activity计算N_admin_h/Q。

- 选定流：零售管理处理服务
- 流属性/单位：时间 / h
- 数量规则：N_admin_h/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`

###### 安防视频帧采集服务 （`security_capture`）

实际不同视频帧编号；服务商参考分母为相同帧数。采集生产源排除已记录的本地摄像机及录像机阶段以及未来存储。 数量方法：按digital_activity计算N_capture_frames/Q。

- 选定流：安防视频帧采集服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_capture_frames/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`

###### 安防视频数据存储服务 （`security_storage`）

实际保留字节随时间积分，保留原始采集所有者图；仅含远端存储源，与原始采集及本地录像机互斥。 数量方法：按digital_activity计算N_storage_GBh/Q。

- 选定流：安防视频数据存储服务
- 流属性/单位：数据存储时间 / GB*h
- 数量规则：N_storage_GBh/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`

### 过程：日常干式清洁 （`cleaning`）

#### 输入

##### 产品流

###### 已预约日常地面干式清洁及干除尘服务 （`cleaning_job`）

实际单次作业的正值预约表面积，含实际交通、准备、失败或中止作业、设备、干式吸尘与除尘耗材及废物的完整已执行源阶段向量；不纳入湿式清洁剂、家具涂装或现场洗涤。 数量方法：按cleaning_activity计算N_clean_reserved_m2/Q。

- 选定流：已预约日常地面干式清洁及干除尘服务
- 流属性/单位：面积 / m2
- 数量规则：N_clean_reserved_m2/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cleaning`

### 过程：日常套件检查 （`inspection`）

#### 输入

##### 产品流

###### 日常完整餐桌套件检查尝试服务 （`inspection_job`）

实际原始已启动日常身份、尺寸、包装完整性及目视损伤检查尝试；包括首次预留、准备、实物检查前取消、中止、失败、重复及无结果阶段。按确切重叠编号区分本地秤、卷尺和工具源。 数量方法：按inspection_activity计算N_inspection/Q。

- 选定流：日常完整餐桌套件检查尝试服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_inspection/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_inspection`

### 过程：外部运输 （`freight`）

#### 输入

##### 产品流

###### 载货道路运输服务 （`loaded_freight`）

实际供应商至门店的F入场运输，加上声明服务门内的零售支持移动及供应商及顾客逆向保管路线；源、运单、事件及原始最终所有者各层采用同一模式匹配的因果驱动量。资产或作业运输先进入该源向量并在此排除。 数量方法：按freight_activity计算N_loaded_tkm/Q。

- 选定流：载货道路运输服务
- 流属性/单位：质量距离 / t*km
- 数量规则：N_loaded_tkm/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_freight`

###### 空驶返回道路车辆服务 （`empty_freight`）

实际供应商至门店的F入场运输，加上声明服务门内的零售支持移动及供应商及顾客逆向保管路线；源、运单、事件及原始最终所有者各层采用同一模式匹配的因果驱动量。资产或作业运输先进入该源向量并在此排除。 数量方法：按freight_activity计算N_empty_vkm/Q。

- 选定流：空驶返回道路车辆服务
- 流属性/单位：车辆距离 / vehicle*km
- 数量规则：N_empty_vkm/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_freight`

###### 有动力静止道路车辆服务 （`idle_freight`）

实际供应商至门店的F入场运输，加上声明服务门内的零售支持移动及供应商及顾客逆向保管路线；源、运单、事件及原始最终所有者各层采用同一模式匹配的因果驱动量。资产或作业运输先进入该源向量并在此排除。 数量方法：按freight_activity计算N_idle_vh/Q。

- 选定流：有动力静止道路车辆服务
- 流属性/单位：车辆时间 / vehicle*h
- 数量规则：N_idle_vh/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_freight`

### 过程：零售弃物发出 （`waste`）

#### 输出

##### 废物流

###### 废弃松木厨房餐桌木材及五金餐桌载体 （`discarded_table`）

实际按完整载体单独接收，于发出门及接收门独立称重；不假定是纯木或纸板材料。包装与桌体五金载体互斥。 数量方法：按waste_activity计算D_discarded_table/Q；适用complete_carrier_treatment。

- 选定流：废弃松木厨房餐桌木材及五金餐桌载体
- 流属性/单位：质量 / kg
- 数量规则：D_discarded_table/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 废弃完整松木厨房餐桌原运输包装载体 （`discarded_package`）

实际按完整载体单独接收，于发出门及接收门独立称重；不假定是纯木或纸板材料。包装与桌体五金载体互斥。 数量方法：按waste_activity计算D_discarded_package/Q；适用complete_carrier_treatment。

- 选定流：废弃完整松木厨房餐桌原运输包装载体
- 流属性/单位：质量 / kg
- 数量规则：D_discarded_package/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

### 过程：实际弃物处理及部分暂存 （`treatment`）

#### 输入

##### 产品流

###### 松木厨房餐桌木材及五金餐桌载体完整处理服务 （`complete_table_treatment`）

此确切载体实际完全完成处理的唯一原始处理前接收份额；实际签认接收、材料及状态及完整终端服务商向量须匹配。 数量方法：按complete_carrier_treatment计算N_treated_table_U_kg/Q。

- 选定流：松木厨房餐桌木材及五金餐桌载体完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：N_treated_table_U_kg/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_treatment`

###### 松木厨房餐桌木材及五金餐桌载体部分处理及暂存服务 （`partial_table_handling`）

此确切载体实际已执行的部分、失败或拒收阶段，保留真实原生源小时；排除已完整处理阶段并要求匹配状态特定源。 数量方法：按complete_carrier_treatment计算N_partial_table_h/Q。

- 选定流：松木厨房餐桌木材及五金餐桌载体部分处理及暂存服务
- 流属性/单位：时间 / h
- 数量规则：N_partial_table_h/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_treatment`

###### 完整松木厨房餐桌原运输包装载体完整处理服务 （`complete_package_treatment`）

此确切载体实际完全完成处理的唯一原始处理前接收份额；实际签认接收、材料及状态及完整终端服务商向量须匹配。 数量方法：按complete_carrier_treatment计算N_treated_package_U_kg/Q。

- 选定流：完整松木厨房餐桌原运输包装载体完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：N_treated_package_U_kg/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_treatment`

###### 完整松木厨房餐桌原运输包装载体部分处理及暂存服务 （`partial_package_handling`）

此确切载体实际已执行的部分、失败或拒收阶段，保留真实原生源小时；排除已完整处理阶段并要求匹配状态特定源。 数量方法：按complete_carrier_treatment计算N_partial_package_h/Q。

- 选定流：完整松木厨房餐桌原运输包装载体部分处理及暂存服务
- 流属性/单位：时间 / h
- 数量规则：N_partial_package_h/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_treatment`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| original_ownership | failed_kit; retail_service; display_table; loaded_freight; empty_freight; idle_freight | 每个original_ID保留每个实际完整发运套件W_i=source_W/W_D，实际原生W_D套件数>0，并保留原始源边界及版本；I_i=source_I为freight_activity形成的实际已分配原件供应商至店入场向量，保留逐模式I_D及源范围，不是另一个整运单或包装质量因子。当前仅有一个责任S_i/F_i/T_i/O_i=1且总和为1：最终有效验收顾客商品S，实际零售失败、报废或确认丢失F，具名内部展示或有据供应商或接收方继续承担T，待定O。拆包退货或隔离本身不意味F，也不撤销有效S；实际撤销验收会改变S，包括无实物移动的撤销。验收仍有效的单纯退款或折扣不改Q或所有权。N_F=sum_i F_i；failed_kit展开sum_i F_i*W_i/Q，而不是N_F乘不同型号平均向量；每件W_i分母保留为1原始套件。F入场=sum_i F_i*I_i/Q仅在运输活动计一次。供应商退货保留确切接收方、继续责任及原W/I；财务贷项不证明环境责任转移。O阻止完整性。变化应连同Q一起替换每个旧原池和源版本分子；不得因后续F/S状态改写历史逆向事件资源归属。 每个实际original_ID保留独立逻辑failed_kit交换实例：activity_i=F_i/Q Item(s)，仅关联其自身每一原套件W_i（供应商source_W/W_D已展开一次）。显示汇总活动sum_i(activity_i)=N_F/Q，制造原分子sum_i(F_i*W_i)=W_F。绝不以N_F/Q再乘sum_i(W_i)、其他原件向量或W_F本身；这些逐原件实例不再展开W_F/N_F。 |  |
| display_ownership | display_table; failed_kit | 永久专用展示物以实际original_ID按T离开销售套件库存。其完整原W/I、五金、实际原厂随附组装工具及原包装属于display_table生命周期源，不属于failed_kit或另计随附工具制造。展示组装、拆装及紧固分别使用实际螺丝刀、保护垫、实测运行和实际作业资源，除非确切证据证明阶段已含而排除。展示物再利用、转让或重新包装出售时，不是新原始套件，也不自动成为合格服务：保留使用后状态及原源，加入真实后续受益者暴露，修订寿命并按asset_activity替换全部历史f*V。不得保留旧展示物全部制造负荷后又新增整件制造投入。实际旧展示桌销售须明确扩展范围；其资源此前仍留源历史。 |  |
| asset_activity | assets | 每个实际同质对象a的供应商原生D_a为正值整件数量，B_a为完整源向量；V_a=B_a/D_a为每件向量，绝非维修kg或包装毛质量。当前原池暴露e_a_h采用该资产卡规定的确切几何或时间以及同单位正值预期总寿命L_a。A_a_h=e_a_h/L_a；A_<asset_row_ID>仅汇总相容对象a的A_a_h，不在购置和暴露两次计制造。仅直接受益者的对象也须真实L。共享物理设备区间仅划分一次：device_h_h=device_h_total*driver_h/sum_all driver；不重复通道。采集全部实际、闲置、闭店、失败受益者及预留区间。累积分配比例须<=1。每次寿命或向量修订均替换全部历史记录f_old*V_old为f_new*V_new并保留差额，不能重启整件负荷。退役时f_final_a_h=e_a_h/sum_all_history e_a_h，替换全部旧分配；未知暴露或未解释残差保持不完整，不分给退役池。实际制造及安装、事件维护及更换、资产运输及接收门末端载体在V_a内互斥，并仅接受同一个f一次；建筑末端是实际接收的拆除载体，不是完整建筑。当前本地用电留在V_a之外。 | ghg-product-2011 |
| shared_source | 所有清单行 | 直接实测分表优先：实际目标q_h=q_direct_h+q_shared*driver_h/sum_all driver。仅对存在且为正的未分配共享源计算比值；有证据不存在共享源时直接用q_direct_h，不计算0乘未定义比值。未知不是零。正共享源分母须完整、已知、有限且为正，包含全部实际未用及失败预留。EXACT_FINAL_OWNER源从实际已分配q_assigned_h起算；SOURCE、CONSIGNMENT或EVENT已分配范围只跳过有据已施加层级，保留其余模式匹配层。不得用去掉因子的整源q代替实际已分配量，或对确切已分配量再乘目标比例。即使纯直接分支，服务商原生D也独立要求为正。 | ghg-product-2011 |
| bounded_job | cleaning_job; inspection_job; administration; payment_authorization | 每个实际有界原作业以互斥源、事件及阶段编号划分完整B_job_all=B_unassigned_job+sum_all_h B_exact_h。目标原始向量B_job_h=(q_job_h/D_job)*B_unassigned_job+B_exact_h；只有未分配余项接受冻结且完整的同作业原生预留或活动比例。确切所有者阶段保留实际已分配量及原始源原生D及向量；在下文NATIVE_QUANTITY分支中B_exact_h=sum_exact_source(exact_assigned_quantity*exact_source_B/exact_native_D)，实际已分配活动保留原生单位，匹配exact_native_D独立要求为正。只跳过已施加层级，进入B_exact_h一次。卡片原生q_job_h/Q仅展开其未分配每原生单位向量；确切关联阶段向量在final_aggregation另加一次，不再乘整作业q/D。实际运输、处理及资产先按其物理方法形成作业分子；通用人员秒不能覆盖这些方法。无结果、取消、中止、零成功及重复作业均保留实际已执行资源，不乘全成功向量因子。 每个原始作业须识别实际source_stage_portion_ID、物理source_stage_extent、源属性与单位及分配证明。JOB_UNASSIGNED与EXACT_FINAL_OWNER为同一原始范围互斥且完备的归属；记录exact_owner_ID、exact_original_pool_ID及版本、实际assignment_scope、already_applied_layers及证明，包括不重叠和所有权覆盖证明。依据original_job_total_evidence独立保留原始完整B_job_all，逐交换、属性及单位核对其等于B_unassigned_job+sum_ALL_OWNERS B_exact_h。所有者、范围或份额不明时，不得降为JOB、遗漏、重新归一化或回填整源量；全部有关未核实源仍不完整。仅JOB_UNASSIGNED接受q_job_h/D_job。EXACT_FINAL_OWNER的NATIVE_QUANTITY份额，以exact_assigned_quantity*exact_source_B/exact_native_D形成一次原始量，原生D独立为正并有实际已分配量证明。若原始证明确立RAW_FINAL_VECTOR且native_expansion_applied，则直接保留实际exact_raw_final_B，不再展开原生D。剩余物理层仅在达到最终所有者范围前施加，有据已用层跳过。B_exact_h仅加一次所得原始量，不再乘目标比例、寿命比例或展开原生D。确切源、事件、份额、所有者、池及版本身份传递至final_aggregation，不能仅把量称为exact。 |  |
| no_credit | waste; treatment | 不按市场价值分配，不自动给予避免生产抵扣，也不计负弃物载体。仅当实际接收方接受确切材料、物料清单和状态且服务商向量覆盖该载体完整边界时，才可保留整载体处理。组成、状态、终端路径或背景未确定时，保留已知实际资源并标为不完整。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_retail | retail | retail_service; failed_kit; customer_kit; supplier_return_kit | 原始套件事件及验收台账 | pool_ID; version; original_ID; SKU; lot_ID; manual_revision; BOM; packing_ID; source_W; source_I; W_D; I_D; event_ID; event_class; event_time; recipient_ID; recipient_state; custody_location; acceptance_valid; acceptance_revoked; financial_only; opening_goods_count; receipt_count; internal_in_count; internal_out_count; gross_customer_count; customer_return_count; supplier_return_count; display_transfer_count; condemned_count; confirmed_missing_count; observed_closing_goods_count; held_waste_ID; S_i; F_i; T_i; O_i; original_pool_ID; original_version; no_move_revision; exception_ID; module_mode; raw_module_B; normalized_module_z; D_module; module_reference_unit; module_exchange_units; module_source_ID; module_version; module_applicability_evidence; E_unaccepted; external_snapshot_time; external_stock_evidence_ID | 在实际收货、交付、供应商退货及内部转移门记录每个唯一original_ID/event_ID。完整套件数量独立于箱数或零件数；扫描签认验收及状态证据，核实实际原始物料清单及手册及接收状态。无移动状态修订作为修订，不是实物事件；取消或重复编号不新增移动。时钟及计数设备核查、完整实物盘点用于custody_count对账。 对实际外部模块读取确切原源及版本、RAW或NORMALIZED模式、原D_module及参考单位和交换单位；非模块源须有模块字段不适用证据。以上实物活动采集方法保持适用。 截止点独立核实外部保管原件、接收方、实际状态及验收，E_unaccepted为必须的库存QA，不是第二实物输出。 | 套件及W_D为Item(s)；I_D为逐模式实际运输原生单位；各源向量交换单位；事件时间戳；原始模块B为各交换单位；归一化z为交换单位/模块参考单位；D_module为模块参考单位；编号为无物理单位字符串 | 每次收货、实物事件、验收或状态变化及期末盘点 | 事前固定同配置全池，包括零销售或失败批群及晚修订 | 门店及每个实际外部保管接收方 | 每参考流 | 实际原始记录、独立对账、匹配校准、完整覆盖及源阶段去重证据；未知保持不完整 |
| cp_power | power | store_electricity | 互斥电表及记录仪记录 | meter_ID; meter_mode; source_ID; stage_ID; interval_ID; initial_kWh; final_kWh; reset_kWh; replacement_kWh; included_submeter_ID; included_submeter_kWh; mean_W; delta_seconds; direct_target_kWh; shared_kWh; power_driver_class; reserved_device_seconds_h; all_reserved_device_seconds; served_union_m2h_h; all_served_union_m2h; served_area_ID; beneficiary_ID; calibration_ID; gap_ID; module_mode; raw_module_B; normalized_module_z; D_module; module_reference_unit; module_exchange_units; module_source_ID; module_version; module_applicability_evidence | 电表模式使用实际始末、复位及更换读数；记录仪模式使用经校准mean_W*delta_seconds/3600000求和；每源区间两模式互斥。扣分表前核实母表是否包含。收银、信息通信及安防活动或闲置源测预留物理设备秒，固定照明测服务地面并集m2*h；先划分实测不同源类别。保留缺口及闭店、失败及闲置期。 对实际外部模块读取确切原源及版本、RAW或NORMALIZED模式、原D_module及参考单位和交换单位；非模块源须有模块字段不适用证据。以上实物活动采集方法保持适用。 | kWh；W；s；m2*h；无量纲比值；原始模块B为各交换单位；归一化z为交换单位/模块参考单位；D_module为模块参考单位；编号为无物理单位字符串 | 每个表计区间及实际功率记录频率，含全部缺口 | 全池，含营业、闭店、闲置及维护区间 | 全部直接或共享服务门店回路及无机组证据 | 每参考流 | 实际原始记录、独立对账、匹配校准、完整覆盖及源阶段去重证据；未知保持不完整 |
| cp_assets | assets | building; rack; counter; luminaire; trolley; screwdriver; assembly_mat; display_table; pos_computer; pinpad; router; camera; nvr; price_display; platform_scale; tape_measure; electricity_meter; power_logger | 整件物料清单、生命周期及全历史暴露台账 | asset_ID; asset_row_ID; model; configuration; BOM; source_ID; stage_ID; source_B; native_D_count; native_unit; vector_exchange_units; manufacture_ID; installation_ID; maintenance_event_ID; replacement_event_ID; freight_source_ID; terminal_carrier_ID; terminal_received_kg; local_operation_exclusion_ID; interval_ID; start_time; end_time; reserved_seconds_h; all_reserved_seconds; served_union_area_m2_h; all_served_union_area_m2h; reserved_deck_area_m2h; all_reserved_deck_area_m2h; covered_mat_area_m2h; all_covered_mat_area_m2h; FOV_map_ID; device_h_total; device_driver_h; all_device_driver; e_a_h; L_a; lifetime_unit; expected_life_evidence; all_history_exposures; old_fraction; old_vector; new_vector; original_pool_ID; historical_version; retirement_status; unexplained_residual; calibration_ID; geometry_record_ID; module_mode; raw_module_B; normalized_module_z; D_module; module_reference_unit; module_exchange_units; module_source_ID; module_version; module_applicability_evidence; floor_ID; polygon_vertices_m; exclusion_polygons_m; polygon_beneficiary_map; geometry_date; geometry_instrument_ID; geometry_error_m; geometry_calibration_ID; geometry_version | 逐一核实实际整件对象及型号、完整厂家及实际维护物料清单、供应商原B/D及阶段排除；实测地面、层板及保护垫几何和区间时钟，不用目录层数或假定寿命。按每张卡规定记录所有受益者、失败及未用预留的暴露。一台摄像机、路由器、录像机或记录设备区间仅划分一次，再关联其全历史对象台账。接收门独立称末端载体，区分整机与建筑拆除物。按asset_activity保留全部历史替换差额。 对实际外部模块读取确切原源及版本、RAW或NORMALIZED模式、原D_module及参考单位和交换单位；非模块源须有模块字段不适用证据。以上实物活动采集方法保持适用。 几何边界固定如下：建筑服务地面为逐层编号、沿完成面内墙边测得的实际净水平地面多边形并集；扣除内墙和柱脚占地、孔洞、楼梯井开口及楼梯梯段投影，但包括货架和柜台下方的实际地面及共享水平通道。共享通道多边形按同区间冻结的全部受益者实际预留服务占地比例仅划分一次；映射不明，或共享分母缺失、不完整、未经核实、非有限或非正，均使分配不完整。任何实际求值的共享分母均须完整、已知、有限、为正，并覆盖全部实际受益者。货架逐层板采用实际边缘内的净水平承载面，扣立柱及孔洞，不以标称层板乘层数。保护垫采用实际受其保护的水平作业面接触多边形，扣孔洞、无支撑悬垂及同一表面重复重叠。记录顶点、排除区多边形、实际预留及受益者映射、测量日期、仪器与校准、尺寸误差及几何版本。e、预期L及全部历史及最终修订使用这些相同定义及单位；几何变化须替换受影响历史。实际场址土地占地m2独立于多层服务地面m2实测。 | 原生D为Item(s)；各向量交换单位；s或h；按卡定义的m2*h；末端载体kg；同单位e/L；原始模块B为各交换单位；归一化z为交换单位/模块参考单位；D_module为模块参考单位；编号为无物理单位字符串；多边形顶点与尺寸误差m；净几何m2 | 每个实际资产、区间、维护、寿命或向量修订及退役 | 实际整件对象所有受益者和期间的完整历史 | 全部具名门店资产及实际关联供应商或接收方 | 每参考流 | 实际原始记录、独立对账、匹配校准、完整覆盖及源阶段去重证据；未知保持不完整 |
| cp_digital | digital | network_access; payment_authorization; administration; security_capture; security_storage | 原生数字活动及原始所有者记录 | provider_ID; source_ID; stage_ID; job_ID; native_unit; native_D; source_B; vector_exchange_units; assigned_scope; actual_assigned_quantity; beneficiary_ID; original_pool_ID; original_version; direct_quantity; shared_quantity; connection_ID; connection_start; connection_end; reserved_endpoint_seconds_h; all_reserved_endpoint_seconds; attempt_ID; line_processing_seconds_h; all_line_processing_seconds; admin_reserved_seconds_h; all_admin_reserved_seconds; frame_ID; frame_count; frame_time; FOV_map_ID; footprint_time_h; all_footprint_time; storage_interval_ID; stored_bytes; storage_delta_h; stored_capture_ID; q_job_h; D_job; B_job_all; B_unassigned_job; B_exact_h; exact_source_ID; exact_stage_ID; exact_native_D; exact_source_B; exact_assigned_quantity; local_overlap_ID; clock_calibration_ID; coverage_gap_ID; module_mode; raw_module_B; normalized_module_z; D_module; module_reference_unit; module_exchange_units; module_source_ID; module_version; module_applicability_evidence; source_stage_portion_ID; source_stage_extent; assignment_class; exact_owner_ID; exact_original_pool_ID; exact_original_version; assignment_scope; already_applied_layers; assignment_proof_ID; source_portion_nonoverlap_proof; original_job_total_evidence; source_property_unit; exact_vector_form; exact_raw_final_B; native_expansion_applied; ownership_coverage_status | 读取原始连接起止计数及端点预留、唯一授权尝试及完整购物篮各行实测处理时间、实际管理区间时钟。计实际不同frame_ID及服务商匹配帧数D，冻结完整互斥带时间戳的视场受益者面积图，含未用及失败预留区域；采集生产量须为原服务商单位实测值。以原采集图对实际保留字节时间积分，存储源阶段独立，不按后续销售重分采集。原B/D、实际已分配范围数量及互斥作业分区须可检查；时钟及计数器校准及缺口记录为必需。 对实际外部模块读取确切原源及版本、RAW或NORMALIZED模式、原D_module及参考单位和交换单位；非模块源须有模块字段不适用证据。以上实物活动采集方法保持适用。 每个原始作业须识别实际source_stage_portion_ID、物理source_stage_extent、源属性与单位及分配证明。JOB_UNASSIGNED与EXACT_FINAL_OWNER为同一原始范围互斥且完备的归属；记录exact_owner_ID、exact_original_pool_ID及版本、实际assignment_scope、already_applied_layers及证明，包括不重叠和所有权覆盖证明。依据original_job_total_evidence独立保留原始完整B_job_all，逐交换、属性及单位核对其等于B_unassigned_job+sum_ALL_OWNERS B_exact_h。所有者、范围或份额不明时，不得降为JOB、遗漏、重新归一化或回填整源量；全部有关未核实源仍不完整。仅JOB_UNASSIGNED接受q_job_h/D_job。EXACT_FINAL_OWNER的NATIVE_QUANTITY份额，以exact_assigned_quantity*exact_source_B/exact_native_D形成一次原始量，原生D独立为正并有实际已分配量证明。若原始证明确立RAW_FINAL_VECTOR且native_expansion_applied，则直接保留实际exact_raw_final_B，不再展开原生D。剩余物理层仅在达到最终所有者范围前施加，有据已用层跳过。B_exact_h仅加一次所得原始量，不再乘目标比例、寿命比例或展开原生D。确切源、事件、份额、所有者、池及版本身份传递至final_aggregation，不能仅把量称为exact。 | 连接及管理h；尝试及帧count；预留s；视场m2*h；bytes；存储h；GB*h；各向量交换单位及原生D单位；原始模块B为各交换单位；归一化z为交换单位/模块参考单位；D_module为模块参考单位；编号为无物理单位字符串 | 每个实际区间、尝试、帧或采集批及存储区间 | 完整源期间，含失败、闲置、闭店活动及保留尾期 | 本地端点及实际远端服务商阶段和完整全受益者图 | 每参考流 | 实际原始记录、独立对账、匹配校准、完整覆盖及源阶段去重证据；未知保持不完整 |
| cp_cleaning | cleaning | cleaning_job | 预约干式清洁原作业及已执行阶段 | job_ID; source_ID; stage_ID; native_unit; D_job; q_job_h; B_job_all; B_unassigned_job; B_exact_h; exact_source_ID; exact_stage_ID; exact_native_D; exact_source_B; exact_assigned_quantity; booked_surface_ID; booked_reserved_m2_h; all_booked_reserved_m2; worked_m2; completed_m2; booking_time; execution_start; execution_end; failed_stage_ID; unused_reservation_ID; equipment_BOM; consumable_BOM; transport_source_ID; waste_carrier_ID; treatment_source_ID; local_overlap_ID; original_pool_ID; version; geometry_calibration_ID; module_mode; raw_module_B; normalized_module_z; D_module; module_reference_unit; module_exchange_units; module_source_ID; module_version; module_applicability_evidence; source_stage_portion_ID; source_stage_extent; assignment_class; exact_owner_ID; exact_original_pool_ID; exact_original_version; assignment_scope; already_applied_layers; assignment_proof_ID; source_portion_nonoverlap_proof; original_job_total_evidence; source_property_unit; exact_vector_form; exact_raw_final_B; native_expansion_applied; ownership_coverage_status | 在实际预约时冻结每个互斥表面或受益者的正值预留m2及同作业完整总量；实测几何，不把成功作业面积作为分母。保留全部实际交通、准备、清洁或中止源向量、设备及耗材物料清单及实际废物阶段。保留原始运输、处理、资产计算及确切最终所有者分区。逐作业检查干式路线是否存在；未知湿化学品或未分解混合范围不完整。 对实际外部模块读取确切原源及版本、RAW或NORMALIZED模式、原D_module及参考单位和交换单位；非模块源须有模块字段不适用证据。以上实物活动采集方法保持适用。 每个原始作业须识别实际source_stage_portion_ID、物理source_stage_extent、源属性与单位及分配证明。JOB_UNASSIGNED与EXACT_FINAL_OWNER为同一原始范围互斥且完备的归属；记录exact_owner_ID、exact_original_pool_ID及版本、实际assignment_scope、already_applied_layers及证明，包括不重叠和所有权覆盖证明。依据original_job_total_evidence独立保留原始完整B_job_all，逐交换、属性及单位核对其等于B_unassigned_job+sum_ALL_OWNERS B_exact_h。所有者、范围或份额不明时，不得降为JOB、遗漏、重新归一化或回填整源量；全部有关未核实源仍不完整。仅JOB_UNASSIGNED接受q_job_h/D_job。EXACT_FINAL_OWNER的NATIVE_QUANTITY份额，以exact_assigned_quantity*exact_source_B/exact_native_D形成一次原始量，原生D独立为正并有实际已分配量证明。若原始证明确立RAW_FINAL_VECTOR且native_expansion_applied，则直接保留实际exact_raw_final_B，不再展开原生D。剩余物理层仅在达到最终所有者范围前施加，有据已用层跳过。B_exact_h仅加一次所得原始量，不再乘目标比例、寿命比例或展开原生D。确切源、事件、份额、所有者、池及版本身份传递至final_aggregation，不能仅把量称为exact。 | 预约、作业及完成m2；时钟s；各源原生D及向量交换单位；原始模块B为各交换单位；归一化z为交换单位/模块参考单位；D_module为模块参考单位；编号为无物理单位字符串 | 每次预约、实际阶段、失败及状态修订 | 全部预约作业，包括零完成及取消资源 | 实际门店表面及完整清洁作业源边界 | 每参考流 | 实际原始记录、独立对账、匹配校准、完整覆盖及源阶段去重证据；未知保持不完整 |
| cp_inspection | inspection | inspection_job | 实际日常检查尝试及源阶段 | attempt_ID; job_ID; original_ID; purpose; source_ID; stage_ID; native_unit; D_job; q_job_h; B_job_all; B_unassigned_job; B_exact_h; exact_source_ID; exact_stage_ID; exact_native_D; exact_source_B; exact_assigned_quantity; attempt_count; result_status; observed_dimensions_cm; observed_complete_kit; observed_damage; opened_state; acceptance_ID; actual_execution_seconds; reserved_processing_seconds_h; all_reserved_processing_seconds; scale_ID; tape_ID; tool_ID; local_overlap_ID; transport_source_ID; treatment_source_ID; original_pool_ID; version; calibration_ID; sample_fate_ID; module_mode; raw_module_B; normalized_module_z; D_module; module_reference_unit; module_exchange_units; module_source_ID; module_version; module_applicability_evidence; attempt_open_time; attempt_request_ID; attempt_reservation_ID; first_actual_resource_ID; preparation_stage_ID; cancellation_stage_ID; initiated_attempt_status; all_initiated_attempt_count; source_stage_portion_ID; source_stage_extent; assignment_class; exact_owner_ID; exact_original_pool_ID; exact_original_version; assignment_scope; already_applied_layers; assignment_proof_ID; source_portion_nonoverlap_proof; original_job_total_evidence; source_property_unit; exact_vector_form; exact_raw_final_B; native_expansion_applied; ownership_coverage_status | 观察确切批次、手册、物料清单匹配及原套件完整性；用经校准卷尺量尺寸，任何所需实际载体质量使用具名日常秤，独立毛皮重保留于cp_waste或cp_freight。登记全部实际执行尝试，包括无结果及重复。作业前冻结用途；不假定日常破坏性试验。实际破坏样品按原件F及实际样品或暂存废物去向和资源记录，完整性前须扩展状态特定卡。q_job_h及原生D为实际尝试数，不是成功报告数。 对实际外部模块读取确切原源及版本、RAW或NORMALIZED模式、原D_module及参考单位和交换单位；非模块源须有模块字段不适用证据。以上实物活动采集方法保持适用。 当一个针对已识别原始套件及用途的实际原始检查请求首次预留或消耗准备或处理资源时建立attempt_ID；随后准备、预留时间、中止、取消及无结果阶段均属于同一已启动尝试。每个此类实际已启动尝试按Item(s)仅计一次，包括实物检查前取消，不按成功报告或阶段计数。q_job_h为目标实际已启动尝试数；D_job为同一原作业这些已启动尝试的正值完整数。执行、有效或成功检查为零，绝不删除实际准备、预留或取消源资源，也不能把其原生D变为0。保留原请求、预留、首次资源、时间及状态证据；实际独立原生源范围按bounded_job保留实际D及数量，不假定新服务商或乘成功因子。 每个原始作业须识别实际source_stage_portion_ID、物理source_stage_extent、源属性与单位及分配证明。JOB_UNASSIGNED与EXACT_FINAL_OWNER为同一原始范围互斥且完备的归属；记录exact_owner_ID、exact_original_pool_ID及版本、实际assignment_scope、already_applied_layers及证明，包括不重叠和所有权覆盖证明。依据original_job_total_evidence独立保留原始完整B_job_all，逐交换、属性及单位核对其等于B_unassigned_job+sum_ALL_OWNERS B_exact_h。所有者、范围或份额不明时，不得降为JOB、遗漏、重新归一化或回填整源量；全部有关未核实源仍不完整。仅JOB_UNASSIGNED接受q_job_h/D_job。EXACT_FINAL_OWNER的NATIVE_QUANTITY份额，以exact_assigned_quantity*exact_source_B/exact_native_D形成一次原始量，原生D独立为正并有实际已分配量证明。若原始证明确立RAW_FINAL_VECTOR且native_expansion_applied，则直接保留实际exact_raw_final_B，不再展开原生D。剩余物理层仅在达到最终所有者范围前施加，有据已用层跳过。B_exact_h仅加一次所得原始量，不再乘目标比例、寿命比例或展开原生D。确切源、事件、份额、所有者、池及版本身份传递至final_aggregation，不能仅把量称为exact。 | 尝试及套件count；尺寸cm；处理s；各源原生D及向量交换单位；原始模块B为各交换单位；归一化z为交换单位/模块参考单位；D_module为模块参考单位；编号为无物理单位字符串 | 每次实际尝试及无移动结果修订 | 全部收货、展示及退货检查，含失败和零结果 | 实际门店日常作业及有界检查作业阶段 | 每参考流 | 实际原始记录、独立对账、匹配校准、完整覆盖及源阶段去重证据；未知保持不完整 |
| cp_freight | freight | loaded_freight; empty_freight; idle_freight | 有类型路线、源及分配记录 | trip_ID; segment_ID; mode; source_ID; stage_ID; source_activity; native_D; native_unit; source_B; vector_exchange_units; assigned_scope; actual_assigned_quantity; consignment_ID; event_ID; original_ID; original_purpose_owner; F_i; T_i; source_I; I_D; original_pool_ID; version; loaded_payload_kg; segment_distance_km; payload_gross_kg; payload_tare_kg; weighing_calibration_ID; binding_capacity_unit; binding_capacity_evidence; frozen_reserved_capacity; reserved_owner_ID; empty_distance_km; powered_idle_seconds; direct_target_activity; shared_source_activity; source_driver_target; source_driver_all; consignment_driver_target; consignment_driver_all; event_driver_target; event_driver_all; owner_driver_target; owner_driver_all; included_route_stage_ID; asset_or_job_parent_ID; gate_start; gate_end; route_clock_calibration_ID; module_mode; raw_module_B; normalized_module_z; D_module; module_reference_unit; module_exchange_units; module_source_ID; module_version; module_applicability_evidence; capacity_record_ID; vehicle_capacity_limit_kg; vehicle_actual_tare_kg; capacity_weighing_ID; cargo_segment_ID; cargo_length_m; cargo_width_m; cargo_height_m; obstruction_void_m3; package_envelope_ID; package_length_m; package_width_m; package_height_m; reservation_record_ID; reservation_owner_ID; reservation_quantity; reservation_unit; reservation_time; reservation_overlap_check; dimension_instrument_ID; dimension_calibration_ID; dimension_error_m | 在实际行程门独立称载荷毛皮重，记录实际分段行驶距离及有动力静止时钟，不以标称包装15kg替代。出发前冻结实际约束kg或m3预留货载容量及全部原始用途所有者预留，含未用或失败。核实实际模式、路线、服务商原生活动/D及已分配范围；在源、运单、事件、所有者各层分别测完整匹配驱动量台账。资产或作业运输先标至实际父源再接受寿命或作业所有权，不在本卡再计。 对实际外部模块读取确切原源及版本、RAW或NORMALIZED模式、原D_module及参考单位和交换单位；非模块源须有模块字段不适用证据。以上实物活动采集方法保持适用。 loaded_payload_kg=payload_gross_kg-payload_tare_kg，采用独立实际毛皮重票，单位kg。出发前，kg容量分支记录匹配车辆配置的实际技术货载限额及独立实称的当前车辆和设备皮重，并保留包括未用及失败预留的完整互斥签认kg预留。m3容量分支采用经校准长宽高实测值划分实际货舱互不重叠分段，扣实测障碍物及不可用空洞；逐packing_ID实测封闭包装的外包络，箱内封闭空气占用货载容量，不能扣除。保留货舱包络分段、包装尺寸、仪器与校准、误差及日期、原预留和所有者、时间与单位证据，不用网页77x7x121cm或15kg。仅依实际约束容量证据选择kg或m3，各空驶及闲置分配层保持同一单位。载货原生t*km及每个载货层始终用实际kg*距离，不以m3替代实测载荷kg。 | 载荷kg；km；s；容量kg或m3；载货kg*km；空驶容量*km；闲置容量*s；原生t*km或vehicle*km或vehicle*h；各向量交换单位；原始模块B为各交换单位；归一化z为交换单位/模块参考单位；D_module为模块参考单位；编号为无物理单位字符串；包络分段及包装长宽高m、障碍空洞m3、约束质量kg | 每个实际载货、空驶、闲置分段、预留及范围修订 | 全部原始入场、逆向或支持移动及失败或未用预留 | 全部实际源、运单、事件、最终所有者层及父源阶段 | 每参考流 | 实际原始记录、独立对账、匹配校准、完整覆盖及源阶段去重证据；未知保持不完整 |
| cp_waste | waste | discarded_table; discarded_package | 独立弃物保管及整载体门质量 | carrier_ID; carrier_row_ID; original_ID; source_origin_ID; state; BOM; event_ID; event_class; event_time; recipient_ID; acceptance_ID; dispatch_gross_kg; dispatch_tare_kg; receiver_gross_kg; receiver_tare_kg; opening_held_kg; generated_kg; returned_kg; sample_exit_kg; confirmed_missing_kg; observed_closing_held_kg; retained_portion_ID; start_gross_kg; start_tare_kg; end_gross_kg; end_tare_kg; start_time; end_time; event_free_proof; state_change_kg; scale_ID; clock_calibration_ID; source_ID; stage_ID; assigned_scope; actual_assigned_kg; direct_target_kg; shared_carrier_kg; current_same_state_target_kg; all_current_same_state_kg; original_pool_ID; version; treatment_attempt_ID; unfinished_state_ID; tare_object_ID; tare_object_scope; tare_object_source_ID; pair_ID; portion_start_ID; portion_end_ID; pair_nonoverlap_proof; no_addition_proof; no_removal_proof; no_sample_proof; no_unresolved_transfer_proof; start_scale_calibration_ID; end_scale_calibration_ID; pair_scope_coverage | 实际发出及独立接收门用经校准秤称整载体，分别记毛皮重及状态及物料清单。用独立毛重及外部皮重仅计算一次净重；原记录已为净重时不再次扣皮重，也不把原载体组分再次扣除。实物库存核查保留全部真实退回及发出，与唯一完成处理分开。暂存状态变化须对同一可识别保留份额在无事件起止端独立称毛皮重及时间并取证，不能从闭合反算变化。整载体直接量优先；共享源份额按waste_activity以同状态直接分表或实测当前同状态kg仅划分一次。 皮重仅指实际外部称量装置或载具，须识别并独立实测。原桌五金、实际原厂随附组装工具及本身属于discarded_package载体的原箱或原内衬均不得扣为皮重。秤集成台面属于platform_scale完整物料清单；真实额外外部容器须在完整性前扩展为具名完整实际源，固定物料清单、原生D、寿命及所有权，不能假定已含，也不机械要求新增卡。state_change采用互不重叠pair_ID，对确切同一保留份额在独立原始起止时刻用经校准秤测量。每对均须证明无新增、移除、取样或未决转移，保留独立原毛皮净端点及两端校准与时间记录。state_change_kg仅为符合条件的成对净末减净初差值在有据覆盖份额上的求和。禁止样本外推至全部暂存库存、同份额重复配对、从闭合导出修正或计未测余量；未知余量保持不完整。 | 各独立门毛皮净kg；实际移动或事件计数Item(s)；编号为无物理单位字符串；时间戳；无量纲同状态比例 | 每次实际发出、接收、退回、取样、盘点及无事件变化区间 | 完整暂存载体历史，含拒收、退回及未完成份额 | 门店暂存、实际载体、独立接收方及实际后代份额 | 每参考流 | 实际原始记录、独立对账、匹配校准、完整覆盖及源阶段去重证据；未知保持不完整 |
| cp_treatment | treatment | complete_table_treatment; partial_table_handling; complete_package_treatment; partial_package_handling | 唯一原始处理份额及实际已执行阶段资源 | provider_ID; source_ID; stage_ID; native_D; native_unit; source_B; vector_exchange_units; assigned_scope; actual_assigned_quantity; carrier_ID; carrier_row_ID; original_portion_ID; pre_intake_kg; receipt_ID; attempt_ID; completion_ID; completion_status; unique_completed_U_kg; all_completed_U_kg; target_completed_U_kg; consignment_completed_U_kg; all_consignment_completed_U_kg; event_completed_U_kg; all_event_completed_U_kg; owner_completed_U_kg; all_owner_completed_U_kg; partial_source_h; mean_stage_net_kg; stage_delta_seconds; mass_logger_ID; mass_interval_ID; same_stage_portion_ID; stage_gross_tare_samples; mass_log_cadence; mass_log_gaps; mass_logger_calibration_ID; source_partial_driver_target; source_partial_driver_all; consignment_partial_driver_target; consignment_partial_driver_all; event_partial_driver_target; event_partial_driver_all; owner_partial_driver_target; owner_partial_driver_all; direct_target_activity; shared_source_activity; original_pool_ID; version; excluded_complete_stage_ID; receiver_acceptance_ID; terminal_fate_ID; clock_calibration_ID; weighing_calibration_ID; module_mode; raw_module_B; normalized_module_z; D_module; module_reference_unit; module_exchange_units; module_source_ID; module_version; module_applicability_evidence | 读取独立原始处理前接收质量及实际阶段、完成或退回记录。同一原始份额在多次尝试间去重，实际完全完成U独立于接收、拒收及部分作业。实测实际执行的部分处理或暂存阶段小时及每个共享层的同阶段独立时间加权mean_stage_net_kg*stage_delta_seconds；全部实际正分母须覆盖完整参与份额。每个可识别同阶段份额或子区间的独立时间加权净kg须来自经校准连续积分阶段称量：保留带时间戳毛皮重样本、区间或时间积分设置、实际频率、时钟、缺口及质量记录仪校准。在真实份额或状态变化处分段，对完整互斥子区间求和mean_stage_net_kg*stage_delta_seconds；接收kg或闭合残差不能替代。积分、频率或缺口未解决则不完整。接收方日常质量及时间仪器须以实际对象及物料清单明确进入处理源，并确切排除本地重叠。保留确切已分配活动及源原生D，要求载体特定签认接收及完整终端边界。 对实际外部模块读取确切原源及版本、RAW或NORMALIZED模式、原D_module及参考单位和交换单位；非模块源须有模块字段不适用证据。以上实物活动采集方法保持适用。 | 原始处理前接收及唯一U的kg；实际部分活动h；部分驱动量kg*s；各服务商原生D及向量交换单位；原始模块B为各交换单位；归一化z为交换单位/模块参考单位；D_module为模块参考单位；编号为无物理单位字符串 | 每个原始份额、实际阶段或尝试、完成及无移动修订 | 完整实际处理历史，含失败及未完成作业 | 全部实际接收方或服务商及完整源、运单、事件或所有者层 | 每参考流 | 实际原始记录、独立对账、匹配校准、完整覆盖及源阶段去重证据；未知保持不完整 |
| cp_land | land | retail_land | 实际场址几何及预留服务地面历史 | site_ID; source_ID; stage_ID; interval_ID; site_occupied_m2; interval_start; interval_end; interval_seconds; direct_target_m2d; shared_site_m2d; served_floor_union_m2h_h; all_served_floor_union_m2h; beneficiary_ID; original_pool_ID; version; geometry_calibration_ID; clock_calibration_ID; source_overlap_ID; floor_ID; polygon_vertices_m; exclusion_polygons_m; polygon_beneficiary_map; geometry_date; geometry_instrument_ID; geometry_error_m; geometry_version | 实测实际场址土地占用面积及全部服务地面可用并集几何；记录各实际区间边界、时钟及全部受益者冻结预留，含闭店、未用及失败期。区分纯直接与正共享源区间；保留确切同期间上游阶段排除，不重复重叠占地及时间。 几何边界固定如下：建筑服务地面为逐层编号、沿完成面内墙边测得的实际净水平地面多边形并集；扣除内墙和柱脚占地、孔洞、楼梯井开口及楼梯梯段投影，但包括货架和柜台下方的实际地面及共享水平通道。共享通道多边形按同区间冻结的全部受益者实际预留服务占地比例仅划分一次；映射不明，或共享分母缺失、不完整、未经核实、非有限或非正，均使分配不完整。任何实际求值的共享分母均须完整、已知、有限、为正，并覆盖全部实际受益者。货架逐层板采用实际边缘内的净水平承载面，扣立柱及孔洞，不以标称层板乘层数。保护垫采用实际受其保护的水平作业面接触多边形，扣孔洞、无支撑悬垂及同一表面重复重叠。记录顶点、排除区多边形、实际预留及受益者映射、测量日期、仪器与校准、尺寸误差及几何版本。e、预期L及全部历史及最终修订使用这些相同定义及单位；几何变化须替换受影响历史。实际场址土地占地m2独立于多层服务地面m2实测。 | 土地m2；区间s；预留服务地面并集m2*h；占用m2*d；无量纲比值；多边形顶点与尺寸误差m；净几何m2 | 每次实际场址范围或预留区间变化 | 完整纳入占用期间，含闲置及闭店时间 | 实际占用场址及全部实际服务受益者 | 每参考流 | 实际原始记录、独立对账、匹配校准、完整覆盖及源阶段去重证据；未知保持不完整 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_count | retail_service | Q=在声明截止点具有一次最终有效合格验收的不同original_ID数，含后续退货或撤销对原池的替换修订；不得从该最终集合再次扣撤销编号。一套件须具完整实际物料清单及五金、匹配批次及手册和未组装自提状态。重复或部分交付不新增Q。全部失败或零销售批群保留于事前固定同配置池；Q=0时不可归一化，必须保留，不能删除。 | original_ID; acceptance_valid; acceptance_revoked; original_pool_ID; original_version; BOM; manual_revision; cp_retail | Q；Q>0时一单位retail_service=Q/Q |  |
| custody_count | customer_kit; supplier_return_kit | 每次实际毛实物移动按唯一(original_ID,event_ID)计数，收货、内部入、内部出、顾客交付、顾客退回、供应商退回、展示转移及报废事件类互斥。opening_goods_count+receipt_count+internal_in_count+customer_return_count-gross_customer_count-supplier_return_count-internal_out_count-display_transfer_count-condemned_count-confirmed_missing_count预测期末商品数；有符号残差=observed_closing_goods_count-predicted，正为未解释盈余，负为短缺。汇总时内部转移编号抵消。报废是商品转暂存废物状态，不是对外发出；后续kg弃物发出不再从商品扣除。H_customer=sum gross_customer_count；H_supplier=sum supplier_return_count；E_unaccepted为截止点实际外部保管而无有效验收的完整原套件数，独立于累积事件数。无移动修订不新增保管事件。 E_unaccepted为必须独立观察并采集的截止点外部未验收保管库存QA，逐原件记录接收方、实际状态、位置及有效验收，不能视为另一个期间实物出口，不能叠加至H_customer或Q；全部真实移动仍按原event_ID保留。 | opening_goods_count; receipt_count; internal_in_count; customer_return_count; gross_customer_count; supplier_return_count; internal_out_count; display_transfer_count; condemned_count; confirmed_missing_count; observed_closing_goods_count; event_class; original_ID; event_ID; acceptance_valid; custody_location; no_move_revision; cp_retail; E_unaccepted; recipient_ID; recipient_state | H_customer；H_supplier；E_unaccepted；有符号商品残差 |  |
| electricity_activity | store_electricity | 表计E_kWh=final_kWh-initial_kWh+reset_kWh+replacement_kWh；只有证明母表包含且须排除的确切分表源才扣included_submeter_kWh。互斥记录仪E_kWh=sum(mean_W*delta_seconds)/3600000，不再积分一次时长。先划分实测活动、闲置及固定源池，并以同单位kWh核对母表。收银、信息通信及安防活动或闲置源采用实际预留物理设备秒；固定照明采用实测互斥服务地面并集m2*h。E_target_kWh=sum实际direct_target_kWh及每个正shared_kWh乘其匹配完整同类目标/全部驱动量一次；不存在共享源时不算比值。不把秒与m2*h相加作驱动量，不从互斥表计再扣分表。 | meter_mode; initial_kWh; final_kWh; reset_kWh; replacement_kWh; included_submeter_ID; included_submeter_kWh; mean_W; delta_seconds; direct_target_kWh; shared_kWh; power_driver_class; reserved_device_seconds_h; all_reserved_device_seconds; served_union_m2h_h; all_served_union_m2h; cp_power | E_target_kWh；MJ_target=3.6*E_target_kWh |  |
| digital_activity | network_access; payment_authorization; administration; security_capture; security_storage | 网络源h=(connection_end-connection_start)换为小时；目标为直接h加正未分配共享h乘reserved_endpoint_seconds_h/all_reserved_endpoint_seconds。支付实际不同尝试数在每个购物篮尝试内按实测line_processing_seconds_h/all_line_processing_seconds划分，包括失败行；不得每SKU计整次尝试。管理实际源h先直接分表，再按同阶段admin_reserved_seconds_h/all_admin_reserved_seconds划分。采集实际原始帧数采用直接帧数，或frame_count*footprint_time_h/all_footprint_time，视场图须冻结、互斥、完整。每个frame_ID及服务商D为相同帧数；未分解生产源未知则阻止完整性。存储N_storage_GBh=sum(stored_bytes/1000000000*storage_delta_h*original_capture_share)；original_capture_share为共享帧冻结原footprint_time_h/all_footprint_time，或有据直接目标帧的1，绝非后续按存储重分采集比例。1GiB=1073741824bytes，GB=1000000000bytes。保留原采集图及版本，直接和汇总集合互斥；未来保留不重分采集生产。每个原生源/D向量及确切已分配量遵循shared_source或bounded_job；仅凭确切源阶段重叠排除本地设备运行用电或资本。 | connection_start; connection_end; reserved_endpoint_seconds_h; all_reserved_endpoint_seconds; attempt_ID; line_processing_seconds_h; all_line_processing_seconds; admin_reserved_seconds_h; all_admin_reserved_seconds; frame_ID; frame_count; FOV_map_ID; footprint_time_h; all_footprint_time; stored_bytes; storage_delta_h; stored_capture_ID; assigned_scope; actual_assigned_quantity; direct_quantity; shared_quantity; native_D; source_B; q_job_h; D_job; B_job_all; B_unassigned_job; B_exact_h; exact_assigned_quantity; exact_native_D; exact_source_B; local_overlap_ID; cp_digital; source_stage_portion_ID; source_stage_extent; assignment_class; exact_owner_ID; exact_original_pool_ID; exact_original_version; assignment_scope; already_applied_layers; assignment_proof_ID; source_portion_nonoverlap_proof; original_job_total_evidence; source_property_unit; exact_vector_form; exact_raw_final_B; native_expansion_applied; ownership_coverage_status | N_network_h；N_payment；N_admin_h；N_capture_frames；N_storage_GBh；实际原始源向量 |  |
| cleaning_activity | cleaning_job | D_job=实际预约时冻结的正值all_booked_reserved_m2；q_job_h=booked_reserved_m2_h；N_clean_reserved_m2=sum实际q_job_h。对实际已执行B及确切所有者阶段适用bounded_job，包括准备、中止及零完成作业。worked_m2及completed_m2是独立结果核查，不作分母或成功因子。实际所含设备、运输或处理先按物理方法进入完整作业分子，不再乘第二目标比例。已为FINAL_OWNER的源保留实际已分配量，不把整作业全部阶段B再乘q/D。 | D_job; q_job_h; booked_reserved_m2_h; all_booked_reserved_m2; worked_m2; completed_m2; B_job_all; B_unassigned_job; B_exact_h; exact_source_ID; exact_stage_ID; exact_native_D; exact_source_B; exact_assigned_quantity; transport_source_ID; treatment_source_ID; cp_cleaning; source_stage_portion_ID; source_stage_extent; assignment_class; exact_owner_ID; exact_original_pool_ID; exact_original_version; assignment_scope; already_applied_layers; assignment_proof_ID; source_portion_nonoverlap_proof; original_job_total_evidence; source_property_unit; exact_vector_form; exact_raw_final_B; native_expansion_applied; ownership_coverage_status | N_clean_reserved_m2；目标清洁完整原始向量 |  |
| inspection_activity | inspection_job | N_inspection=sum目标实际已启动attempt_count；D_job为原服务商这些实际尝试数，q_job_h为目标尝试数。直接实际原套件尝试保留原用途所有者；共享且真正同阶段的处理源仅在作业分区前采用实测reserved_processing_seconds_h/all_reserved_processing_seconds。对实际原阶段适用bounded_job，保留失败、重复、零结果及中止资源。不得改用成功报告数，也不得按人员秒重分运输、处理或资产阶段。实际日常秤、卷尺及工具源须具名或确切证明已含，不能消失在想象的实验室内。 当一个针对已识别原始套件及用途的实际原始检查请求首次预留或消耗准备或处理资源时建立attempt_ID；随后准备、预留时间、中止、取消及无结果阶段均属于同一已启动尝试。每个此类实际已启动尝试按Item(s)仅计一次，包括实物检查前取消，不按成功报告或阶段计数。q_job_h为目标实际已启动尝试数；D_job为同一原作业这些已启动尝试的正值完整数。执行、有效或成功检查为零，绝不删除实际准备、预留或取消源资源，也不能把其原生D变为0。保留原请求、预留、首次资源、时间及状态证据；实际独立原生源范围按bounded_job保留实际D及数量，不假定新服务商或乘成功因子。 | attempt_count; attempt_ID; original_ID; purpose; result_status; D_job; q_job_h; B_job_all; B_unassigned_job; B_exact_h; exact_assigned_quantity; exact_native_D; exact_source_B; reserved_processing_seconds_h; all_reserved_processing_seconds; local_overlap_ID; scale_ID; tape_ID; tool_ID; cp_inspection; attempt_open_time; attempt_request_ID; attempt_reservation_ID; first_actual_resource_ID; preparation_stage_ID; cancellation_stage_ID; initiated_attempt_status; all_initiated_attempt_count; source_stage_portion_ID; source_stage_extent; assignment_class; exact_owner_ID; exact_original_pool_ID; exact_original_version; assignment_scope; already_applied_layers; assignment_proof_ID; source_portion_nonoverlap_proof; original_job_total_evidence; source_property_unit; exact_vector_form; exact_raw_final_B; native_expansion_applied; ownership_coverage_status | N_inspection；目标检查完整原始向量 |  |
| freight_activity | loaded_freight; empty_freight; idle_freight | 每个实际源分段定义互斥载货活动(loaded_payload_kg/1000)*segment_distance_km，单位t*km；空驶活动empty_distance_km，单位vehicle*km；有动力闲置活动powered_idle_seconds/3600，单位vehicle*h；服务商原生D和实际B须匹配模式及范围。每个未分配源→运单→事件→原始用途所有者层，均以匹配载货实际loaded_payload_kg*segment_distance_km、空驶出发前冻结约束frozen_reserved_capacity*empty_distance_km，或闲置frozen_reserved_capacity*powered_idle_seconds作该层目标/全部驱动量。包括全部失败或未用预留，kg或m3约束容量须有物理证据且不混加。q_target从实际源活动或与其assigned_scope匹配的实际actual_assigned_quantity起算，仅乘尚未施加层。直接最终所有者量不需比值；正值剩余共享层须完整、有限、正分母。后续S/F/T/O选择原W/I责任，不改写原服务或逆向所有者图。相容实际服务商模式的q_target汇总为N_loaded_tkm/N_empty_vkm/N_idle_vh；不能以空驶0t*km、下层当前载体kg0/0或第二目标比例计算。阶段重叠证据核实观察到的空驶或闲置是否已含，服务商覆盖不明即不完整。资产或作业运输先属于其源分子，仅接受一次寿命或作业所有权，并排除于这些当前卡。 loaded_payload_kg=payload_gross_kg-payload_tare_kg，采用独立实际毛皮重票，单位kg。出发前，kg容量分支记录匹配车辆配置的实际技术货载限额及独立实称的当前车辆和设备皮重，并保留包括未用及失败预留的完整互斥签认kg预留。m3容量分支采用经校准长宽高实测值划分实际货舱互不重叠分段，扣实测障碍物及不可用空洞；逐packing_ID实测封闭包装的外包络，箱内封闭空气占用货载容量，不能扣除。保留货舱包络分段、包装尺寸、仪器与校准、误差及日期、原预留和所有者、时间与单位证据，不用网页77x7x121cm或15kg。仅依实际约束容量证据选择kg或m3，各空驶及闲置分配层保持同一单位。载货原生t*km及每个载货层始终用实际kg*距离，不以m3替代实测载荷kg。 | mode; source_activity; native_D; source_B; assigned_scope; actual_assigned_quantity; loaded_payload_kg; segment_distance_km; frozen_reserved_capacity; empty_distance_km; powered_idle_seconds; direct_target_activity; shared_source_activity; source_driver_target; source_driver_all; consignment_driver_target; consignment_driver_all; event_driver_target; event_driver_all; owner_driver_target; owner_driver_all; original_purpose_owner; included_route_stage_ID; asset_or_job_parent_ID; cp_freight; payload_gross_kg; payload_tare_kg; capacity_record_ID; vehicle_capacity_limit_kg; vehicle_actual_tare_kg; capacity_weighing_ID; cargo_segment_ID; cargo_length_m; cargo_width_m; cargo_height_m; obstruction_void_m3; package_envelope_ID; package_length_m; package_width_m; package_height_m; reservation_record_ID; reservation_owner_ID; reservation_quantity; reservation_unit; reservation_time; reservation_overlap_check; dimension_instrument_ID; dimension_calibration_ID; dimension_error_m | N_loaded_tkm；N_empty_vkm；N_idle_vh；确切实际阶段源向量 |  |
| waste_activity | discarded_table; discarded_package | 每个实际载体事件D_net=dispatch_gross_kg-dispatch_tare_kg；R_net=receiver_gross_kg-receiver_tare_kg独立计算。直接目标已分配kg保留实测；实际正值共享同状态载体源仅计算一次direct_target_kg+shared_carrier_kg*current_same_state_target_kg/all_current_same_state_kg；确切已分配量跳过该层。D_row汇总已分配实际发出净kg，绝非生成量减库存修正；sum_dispatch_D_net为该库存台账全部原始实物D_net事件之和，独立于目标归属。D_discarded_table和D_discarded_package排除父源V/B已含的资产或作业末端载体；全部原始实物质量保留于父源核查并仅接受一次父源比例。全部实物暂存载体核查预测期末=opening_held_kg+generated_kg+returned_kg+state_change_kg-sum_dispatch_D_net-sample_exit_kg-confirmed_missing_kg；有符号残差=observed_closing_held_kg-predicted，正为盈余、负为短缺。state_change_kg=sum_qualified_nonoverlapping_pairs((end_gross_kg-end_tare_kg)-(start_gross_kg-start_tare_kg))，须由同一编号无事件保留份额独立测得，不从闭合推算，也不据此推干质量或排放。包装、桌体载体及样品按原始份额互斥。已知丢失不是虚构发出或处理；实物退回及重复发出kg独立于唯一U。 皮重仅指实际外部称量装置或载具，须识别并独立实测。原桌五金、实际原厂随附组装工具及本身属于discarded_package载体的原箱或原内衬均不得扣为皮重。秤集成台面属于platform_scale完整物料清单；真实额外外部容器须在完整性前扩展为具名完整实际源，固定物料清单、原生D、寿命及所有权，不能假定已含，也不机械要求新增卡。state_change采用互不重叠pair_ID，对确切同一保留份额在独立原始起止时刻用经校准秤测量。每对均须证明无新增、移除、取样或未决转移，保留独立原毛皮净端点及两端校准与时间记录。state_change_kg仅为符合条件的成对净末减净初差值在有据覆盖份额上的求和。禁止样本外推至全部暂存库存、同份额重复配对、从闭合导出修正或计未测余量；未知余量保持不完整。 | dispatch_gross_kg; dispatch_tare_kg; receiver_gross_kg; receiver_tare_kg; assigned_scope; actual_assigned_kg; direct_target_kg; shared_carrier_kg; current_same_state_target_kg; all_current_same_state_kg; opening_held_kg; generated_kg; returned_kg; state_change_kg; sample_exit_kg; confirmed_missing_kg; observed_closing_held_kg; retained_portion_ID; start_gross_kg; start_tare_kg; end_gross_kg; end_tare_kg; event_free_proof; cp_waste; tare_object_ID; tare_object_scope; tare_object_source_ID; pair_ID; portion_start_ID; portion_end_ID; pair_nonoverlap_proof; no_addition_proof; no_removal_proof; no_sample_proof; no_unresolved_transfer_proof; start_scale_calibration_ID; end_scale_calibration_ID; pair_scope_coverage; start_time; end_time | D_discarded_table；D_discarded_package；独立R_net；有符号暂存载体残差 |  |
| complete_carrier_treatment | discarded_table; discarded_package; complete_table_treatment; complete_package_treatment; partial_table_handling; partial_package_handling | U是唯一实际完全处理的原始处理前接收kg，绝非发出D、全部接收R或假定成功质量。多次重试保留original_portion_ID，区分未完成、退回及变更状态，要求实际匹配终端证据。全处理源原生D为完整源Ukg；每个共享源、运单、事件、所有者层的目标/全部驱动量均为匹配唯一完成的原始处理前U，完成U分母不含拒收或未完成R。q_target从直接实际已分配全处理kg或未分配源U起算，仅施加尚余层一次；N_treated_<table/package>_U_kg=sum按原始carrier_row_ID分组的目标唯一U，不混合桌体及包装服务商向量。部分或暂存源h是独立实际执行阶段小时；每个剩余共享层均采用相同参与原份额独立实测同阶段mean_stage_net_kg*stage_delta_seconds，不得只在源层正确后改用质量比。直接分表或确切最终所有者已分配源h保留实际已分配量。N_partial_<table/package>_h=sum按原始carrier_row_ID分组的目标部分h；不乘第二目标比例，不对拒收或部分作业套全成功向量。每个真实源原生D>0；完成或份额覆盖及签认接收未知则不完整。整终端载体处理向量只计一次所含材料，不另计所含组分排放或产品抵扣。 | carrier_row_ID; pre_intake_kg; original_portion_ID; completion_status; unique_completed_U_kg; all_completed_U_kg; target_completed_U_kg; consignment_completed_U_kg; all_consignment_completed_U_kg; event_completed_U_kg; all_event_completed_U_kg; owner_completed_U_kg; all_owner_completed_U_kg; partial_source_h; mean_stage_net_kg; stage_delta_seconds; mass_logger_ID; mass_interval_ID; same_stage_portion_ID; stage_gross_tare_samples; mass_log_cadence; mass_log_gaps; mass_logger_calibration_ID; source_partial_driver_target; source_partial_driver_all; consignment_partial_driver_target; consignment_partial_driver_all; event_partial_driver_target; event_partial_driver_all; owner_partial_driver_target; owner_partial_driver_all; assigned_scope; actual_assigned_quantity; direct_target_activity; shared_source_activity; native_D; source_B; receiver_acceptance_ID; cp_treatment | N_treated_table_U_kg；N_treated_package_U_kg；N_partial_table_h；N_partial_package_h；互斥载体特定目标原始向量 |  |
| final_aggregation | 所有清单行 | 每个相容交换、属性及单位分子保持原始：RETAIL_j=(core_raw_j+sum互斥还原外部原始量_j+sum确切所有者阶段原始量_j)/Q，仅一次。core含F制造、F入场、实际运行、资产、服务、弃物、处理及其他全部纳入卡，不含W_S或重复F。module_mode=NORMALIZED时，normalized_module_z单位为各交换单位/module_reference_unit，D_module为该原模块参考单位；先还原normalized_module_z*D_module再施加固定尚余源或所有者归属；module_mode=RAW时直接用各交换单位的raw_module_B。保留原D_module>0及module_source_ID及版本；不能从编号推算活动。卡片已显示numerator/Q时不再除一次。每卡仅用确切实际源B/native_D和规定方法展开；实物保管附属流仅供核查，整载体Waste处理与其匹配complete_table_treatment或complete_package_treatment是同一关联处理责任，不是两个处理数据集。保留全部确切编号及版本，历史差额为替换，不把旧新版本相加。不将kg与MJ相加，也不按Item(s)混加不同型号向量。最终Q及每个正原生D或寿命分母须已知、有限且为正；未知数量、身份或背景阻止完整数据集使用，不默认零。 所有exact阶段须带bounded_job规定的实际份额、原始所有者及池版本证明；已形成最终原始向量的exact源不重复施加q/D、寿命比例或原生D。 | Q; module_mode; raw_module_B; normalized_module_z; D_module; module_reference_unit; module_exchange_units; module_source_ID; module_version; source_B; native_D; original_pool_ID; version; actual_assigned_quantity; B_unassigned_job; B_exact_h; source_ID; stage_ID; cp_retail; cp_power; cp_land; cp_assets; cp_digital; cp_cleaning; cp_inspection; cp_freight; cp_waste; cp_treatment; source_stage_portion_ID; source_stage_extent; assignment_class; exact_owner_ID; exact_original_pool_ID; exact_original_version; assignment_scope; already_applied_layers; assignment_proof_ID; source_portion_nonoverlap_proof; original_job_total_evidence; source_property_unit; exact_vector_form; exact_raw_final_B; native_expansion_applied; ownership_coverage_status | 每个交换一个相容原始分子及一次最终归一化RETAIL向量 |  |
| land_activity | retail_land | 每个实际区间源占用=site_occupied_m2*interval_seconds/86400，单位m2*d。N_land_m2d=sum直接direct_target_m2d及每个正共享shared_site_m2d*served_floor_union_m2h_h/all_served_floor_union_m2h。完整分母为实测全部受益者预留可用服务地面并集面积时间，含闭店、未用及失败预留；多层楼分别实测互不重叠实际地面多边形，不用虚构楼层乘数。有据纯直接源使用实际直接量，不计算未定义共享比例。确切重叠实际源或区间仅从建筑或上游与此运行占用中的一处排除一次，不可泛化遗漏土地。 服务地面采用asset_quantity固定的净水平地面、扣除区及共享通道定义及同版测量；site_occupied_m2是另行实测的实际场址占地，不可由多层地面面积相加推算。 | site_occupied_m2; interval_seconds; direct_target_m2d; shared_site_m2d; served_floor_union_m2h_h; all_served_floor_union_m2h; source_overlap_ID; cp_land; floor_ID; polygon_vertices_m; exclusion_polygons_m; polygon_beneficiary_map; geometry_date; geometry_instrument_ID; geometry_error_m; geometry_calibration_ID; geometry_version | N_land_m2d |  |
| asset_quantity | building; rack; counter; luminaire; trolley; screwdriver; assembly_mat; display_table; pos_computer; pinpad; router; camera; nvr; price_display; platform_scale; tape_measure; electricity_meter; power_logger | 每个实际资产D_a=native_D_count>0且B_a=source_B，V_a=B_a/D_a；适用asset_activity。e_a_h由逐卡实测原始量导出：建筑served_union_area_m2_h；货架reserved_deck_area_m2h；保护垫covered_mat_area_m2h；柜台、搬运车、螺丝刀、收银计算机、密码键盘、秤或卷尺为以秒计的reserved_seconds_h。物理设备小时行，仅对实际正共享区间采用e_a_h=device_h_total*device_driver_h/all_device_driver，否则采用实际已直接分配设备小时。逐卡确切因果device_driver_h为：展示桌或价格显示器的预留显示h，路由器的预留端点秒，摄像机冻结视场面积时间，录像机或记录仪预留通道秒，电能表预留服务回路设备秒；灯具采用服务地面面积时间。每个原始区间仅划分一次物理设备。L_a须为相同实际暴露单位，A_<asset_row_ID>=sum_a(e_a_h/L_a)。按asset_activity保留全部历史暴露、版本及最终实际替换，所含运输或接收末端载体不再乘第二资产比例。 几何边界固定如下：建筑服务地面为逐层编号、沿完成面内墙边测得的实际净水平地面多边形并集；扣除内墙和柱脚占地、孔洞、楼梯井开口及楼梯梯段投影，但包括货架和柜台下方的实际地面及共享水平通道。共享通道多边形按同区间冻结的全部受益者实际预留服务占地比例仅划分一次；映射不明，或共享分母缺失、不完整、未经核实、非有限或非正，均使分配不完整。任何实际求值的共享分母均须完整、已知、有限、为正，并覆盖全部实际受益者。货架逐层板采用实际边缘内的净水平承载面，扣立柱及孔洞，不以标称层板乘层数。保护垫采用实际受其保护的水平作业面接触多边形，扣孔洞、无支撑悬垂及同一表面重复重叠。记录顶点、排除区多边形、实际预留及受益者映射、测量日期、仪器与校准、尺寸误差及几何版本。e、预期L及全部历史及最终修订使用这些相同定义及单位；几何变化须替换受影响历史。实际场址土地占地m2独立于多层服务地面m2实测。 | asset_ID; asset_row_ID; source_B; native_D_count; native_unit; vector_exchange_units; reserved_seconds_h; served_union_area_m2_h; reserved_deck_area_m2h; covered_mat_area_m2h; FOV_map_ID; device_h_total; device_driver_h; all_device_driver; e_a_h; L_a; lifetime_unit; expected_life_evidence; all_history_exposures; old_fraction; old_vector; new_vector; original_pool_ID; historical_version; terminal_received_kg; local_operation_exclusion_ID; cp_assets; floor_ID; polygon_vertices_m; exclusion_polygons_m; polygon_beneficiary_map; geometry_date; geometry_instrument_ID; geometry_error_m; geometry_calibration_ID; geometry_version | A_<asset_row_ID>；逐对象V及全部历史替换差额 |  |
| failed_kit_quantity | failed_kit | 按original_ownership：每个original_ID的S_i+F_i+T_i+O_i=1，N_F=sum_i F_i；W_i=source_W/W_D，边界为实际原始发运套件。W_F=sum_i F_i*W_i，原完整套件、五金及包装仅计一次。failed_kit的N_F/Q直接关联这些逐原件向量，不再做W_F/N_F第二次分配。若完整原件证据证明N_F=0，省略W_F/N_F及不存在的F入场，不计算0/0；未知F保持不完整。实际I_i=source_I由freight_activity从原逐模式运输源还原，当前F_i仅选择一次F入场；T展示原源保留于display_ownership或asset_quantity，成功S在RETAIL外。 每个实际original_ID保留独立逻辑failed_kit交换实例：activity_i=F_i/Q Item(s)，仅关联其自身每一原套件W_i（供应商source_W/W_D已展开一次）。显示汇总活动sum_i(activity_i)=N_F/Q，制造原分子sum_i(F_i*W_i)=W_F。绝不以N_F/Q再乘sum_i(W_i)、其他原件向量或W_F本身；这些逐原件实例不再展开W_F/N_F。 | original_ID; S_i; F_i; T_i; O_i; source_W; W_D; source_I; I_D; original_pool_ID; original_version; cp_retail; cp_freight | N_F；W_F及另行选择的实际F入场 |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| identity_complete | 所有清单行 | 完整数据集使用前，每个实际行须绑定经核实匹配的流、类型、状态、属性、单位及实际源B/D；候选未绑定UUID不是零流。数量支持仅为历史计量身份，不证明零售服务或餐桌身份。核实完整原材料、五金、包装物料清单及实际供应商向量，不用标称包装质量。 | 实际原记录及保留的状态、名称、属性及单位证据；实际物料清单及批次收据 |
| full_period | 所有清单行 | 覆盖完整原池、全部失败或零产出批群、晚修订及实际源期间；缺口保持不完整。保留校准、时钟、复位、独立实物盘点及实际源阶段重叠对账。不允许未经观察的不存在、服务成功或服务商覆盖假定。 | 完整事件及源登记、源阶段对照、校准及独立盘点 |
| mass_gates | waste; freight; assets | 实际独立称量的发出、载荷、接收及原始处理前接收门各有自身状态、毛皮净重、单位及证据。不得以包装标称15kg、密度猜测、干物质声明或从闭合反算损失替代。日常所需称重或记录工具保留完整生命周期源。 | 独立门称重票及匹配校准、份额及时间记录 |
| route_complete | 所有清单行 | 编号字符串无物理单位；计数须实测可识别套件、对象、移动、尝试或视频帧。通用数字或作业协议采集前选择实际服务类型：网络用连接时钟及端点预留，支付用尝试及行处理，管理用处理区间，采集用帧及视场，存储用字节时间及原采集图。其余字段族须有不适用证据，不能自动为零。先逐原源或作业计算原生活动及确切阶段向量，再汇总池。每个条件源须有全纳入期间实际存在正值或有据不存在。无服务机组、干式清洁、人工搬运、无纸交易及无额外包装均须实际场址、合同、公用工程及库存证据。实际差异保留例外资源，并在准确双语扩展前阻止完整性。 | 实际场址检查及源清单、合同和完整适用性台账 |
| source_conservation | 所有清单行 | 完整原始源B/nativeD、确切已分配量、实物库存及原始责任台账各自对账，不强制闭合。完整作业分区及全部尚余共享分母覆盖每个受益者且比例和为1；不得归一化已知比例来隐藏未知。每项历史修订均跨原池替换旧值。 | 源、物料清单及阶段守恒、全受益者图及替换差额台账 |
| scientific_status | 所有清单行 | 披露未绑定身份、未测实际量、源及物料清单缺口、时间、地区、服务商限制及未完成审查。Schema、指纹、有限一致性或双语结构对齐不代表科学批准、实际服务商LCI核验或发布授权。 | 明确完整性及不确定性清单，关联原证据和版本 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_scope | 所有清单行 | 按scope_guard及route_guard核对确切厨房餐桌配置、完整套件及实际专业实体店自提路线。拒绝扩展至办公类或金属框架座椅；仅家庭营销不足为据。 | un-cpc-62241; un-cpc-38130; ikea-ingo-spec |
| v_reference | retail_service | 要求最终Q>0，每个最终有效original_ID一套完整套件，实物毛保管独立平衡且无重复归一化。Q=0池保持保留且不可归一化。 |  |
| v_ownership | retail; assets | 核对唯一S/F/T/O及全部历史原W/I版本；F有实际Product输入及匹配入场，成功S在RETAIL外。展示原件及实际原厂随附组装工具不得重复计失败套件或新资产制造。 |  |
| v_sources | 所有清单行 | 要求实际逐源原生D、B、分配范围及互斥阶段证据。逐列检查每个采集协议及实际Raw/Inputs标识成员；未支持强制正文须进入支持规则后方可完整。 |  |
| v_lifetime | assets | 核对逐卡确切暴露单位、单物理设备区间划分、L>0、累积比例<=1、全历史实际退役比例及全部旧fV记录替换。未解释残差不得成为退役负荷。 |  |
| v_transport_treatment | freight; waste; treatment | 独立核实各尚余层有类型的载货、空驶或闲置驱动量及实际已分配量。D发出、独立R接收和唯一原始完成U保持不同；全U及部分kg*s分支各层采用自身完整分母并保留失败资源。 |  |
| v_bilingual | 所有清单行 | 比较中英文对象、状态、方向及类型、单位、全部公式、分母、约束、协议字段、来源用途及限定信息。有限或Schema通过不证明此语义对照或源数据完整。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 增量专业实体店零售服务数据集 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 实际完整匹配松木厨房餐桌套件的手动、无机组、干式、无纸交易自提路线；所有量和背景完整后使用 |
| excluded_use | 商品制造全生命周期、整个62241叶、办公类家具、送货安装、旧展示桌销售、未知条件或未完成源数据的合规声明 |
| required_metadata | 全部限定信息、源B/D、原件与原池版本、实际场址与路线路径及完整性 |
| required_quality_disclosure | 未绑定身份、未知实际量、物料清单及背景缺口、不确定性及未完成科学审查 |
| update_trigger | 配置、手册、物料清单、状态、路线、来源、接收方、机组或寿命变化及晚验收修订 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62241 | official_guidance | UN Statistics Division, CPC Version3.0, subclass62241 explanatory note. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62241 | 家具381排除38111及3812；仅用于实际窄映射边界。 |
| un-cpc-38130 | official_guidance | UN Statistics Division, CPC Version3.0, subclass38130, Other wooden furniture of a kind used in the kitchen. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/38130 | 合格厨房家具标题；对该实际厨房餐桌配置的应用是PCR解释，不是官方SKU分类。 |
| ikea-ingo-spec | handbook | IKEA Türkiye, INGO kitchen table, article146.300.09, pine, seats4,120x75cm, product information/material/size/packing. https://www.ikea.com.tr/en/product/ingo-pine-seats-4-kitchen-table-14630009 | 具体产品及未涂饰室内家用状态；不是实际场址、库存、批次物料清单、净质量或源LCI。包装数量文本冲突及所列原产国须依实际记录确认。 |
| ikea-ingo-assembly | handbook | Inter IKEA Systems B.V., INGO assembly instructions AA-22375-8,2014-06-24,8pages. https://image-ikea.mncdn.com//montaj-kilavuzu/14630009_14630009_1.pdf | 整桌组装路线、随附套筒扳手及另需螺丝刀及保护面；须实际匹配版本、五金及物料清单，不作LCI数值默认。 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard2011, chapter9 printedp63/PDF65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅用于一般细分及因果物理分配原则。PCR特定寿命、驱动量及公式为独立制定；不提供数值默认或整标准符合性声明。 |
