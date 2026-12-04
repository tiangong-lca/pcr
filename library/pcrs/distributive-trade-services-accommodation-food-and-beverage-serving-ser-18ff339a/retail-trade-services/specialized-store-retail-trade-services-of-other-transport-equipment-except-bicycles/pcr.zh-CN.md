---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-other-transport-equipment-except-bicycles
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 完整供应方已装配直把平台手推车实体专门店现金零售

## 1. 范围与适用性

本候选方法覆盖全新完整供应方已装配非机动直把结构泡沫平台手推车，含全部原脚轮/连接/紧固和包装，实体专门店现金零售，适用受支持的b_route及class_scope规则。品牌/型号/颜色、尺寸/额定值、实际结构泡沫/树脂/增强/金属/把手/脚轮组分及原包装定义g，不设RubbermaidFG440000BLA/黑色/地区门槛。整车不是纯泡沫/塑料或仅平台交换。核验实际供应已装配状态/BOM/地区/版本，数量目检不装配调节承载试验修理通电清洁商品。保留手写纸笔现金、具名照明/完整外部服务及全期所排本地电子/设备缺席，不宣称上游零。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-other-transport-equipment-except-bicycles |
| classification_refs | CPC 3.0 62282; narrower |
| covered_products | 全新完整供应方已装配非机动直把结构泡沫平台手推车，含全部原脚轮/连接/紧固和包装，实体专门店现金零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 其他平台/结构/轮式设备、自行车摩托残疾人车/动力车/船轨航空；零件/批发转售/远程/租赁演示/有效验收后回收；现场装调负载测试修理使用清洁加包及所排电子设备 |
| representative_product | Rubbermaid FG440000BLA黑色直把非机动平台手推车；须实际已装配原物包装BOM；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 零售商从供应方接收→原物保管储存→现场货架选购→手写现金交易→顾客最终有效验收并在门店出口提走；之后真实撤销更正原池。 |
| market_state | 全新完整供应方已装配原物及真实包装，无零售装配使用；损坏退回状态独立记录 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 一件最终有效验收完整直把平台手推车的门店零售服务 |
| 数量要求 | 一个最终有效完整原物交付服务，不是手推车kg |
| 性能要求 | 按c_admission、c_reference核实完整配置消费验收，不推载重安全批准 |
| 使用寿命或周期 | 供应方至零售商接收到最终有效顾客提走及原池修订历史 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一件最终有效验收完整直把平台手推车的门店零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际SKU、地区、版本及完整已装配原物BOM; 实际原外包纸箱及附着部件，不从目录推质量; 实体专门店、现金及手写凭证; 零售商从供应方接收及出口顾客提货gate; 最终有效验收及原物互斥S/F/T/O责任; 事前固定同配置池及观察截止点; 全过程无服务设备及无IT路线实证; 实际完整寿命及服务原生来源与分母; 实际完整载体组分状态及接收准入; 原始实际数量、校准、不确定性及来源归属 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | h为事前声明同配置同批池，保留失败及零销售预约。Q_h计截止点仍有效顾客验收且有实际门店出口交付的完整original_ID去重数；临时选购、拒收、仅退款或外部持有但未有效验收不计。之后真实撤销即使无实物退回也仅移除原件一次；纯财务调整但验收有效不移除。同一原件之后向实际最终消费者合格零售再售，仅在原全新完整未变配置、无零售使用及全部既定状态渠道验收条件仍满足时，才可沿同一原历史恢复一个最终有效服务，不累计尝试。排除的转售用途是买方购入后继续转售或批发，不是该合格最终消费零售交付；不据此纳入二手物或先前验收仍有效时的回收。所有最终卡以Q=Q_h>0归一，retail_service=Q/Q=1 Item(s)。Q=0则不可归一，保留真实原始资源，不转嫁便利未来池。更正原Q及分子时保留原日期、池、来源版本及旧新差量。 |
| m_mass | trolley_waste; trolley_return; paper_waste; paper_return; complete_trolley_treatment; complete_paper_treatment | 质量 | kg | 同gate独立实际毛重减外部容器皮重；当前整载体质量不是原整物数、库存残差、目录质量或已完成处理；逐gate保留湿度状态，不虚构干基因子。 |
| m_native | 所有清单行 |  |  | 逐卡仅用本卡单一属性单位及关联固定规则；t*km、车km、车h、人h、预留m2、请求事件Item(s)、整物原件等效Item(s)各自独立；向量B不是活动标量，原总量不二次归一。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 零售商接收实际完整供应方已装配直把平台手推车原物，原来源W在发运gate及独立I按声明处理 |
| starting_condition_role | 独立证实保管gate，不是零上游负荷 |
| product_classification_scope | 仅CPC62282声明实体专门店子集，49930内真实非机械驱动手推车，不覆盖整个机械运输leaf |
| recursive_input_rule | 仅failed_original表征原F的W/I；全部原接收退回库存记录及实物丢弃载体移动卡为保管QA，不二次叠生产处理背景；具名实际管理仍表征一次。 |
| upstream_dataset_requirement | 实际匹配完整对象状态BOM原生D及来源阶段边界；身份供应方数量范围未知为不完整，不以同名批准代理 |
| disclosure | 增量RETAIL排除S原货背景及出口后顾客独立运输使用，保留F原负荷及全部纳入实际零售资源；GOODS可另加S一次。须披露候选完成缺口、假设、原始覆盖不确定性及全部实际排除。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_route | 所有清单行 | 仅准入全新完整供应方已装配非机动直把结构泡沫平台手推车及实际原包装的增量实体专门店现金零售。实际品牌/型号/颜色/地区/版本/尺寸按自身g/BOM/来源变化，不设RubbermaidFG440000BLA唯一门槛或笼统排除其他SKU。完整原件含实际平台/把手/全部脚轮/连接/紧固/材料，不是纯塑料。核验已装配收货及原物数量目检，不装配/调节/承载试验/维修/动力/清洁商品。排除不同结构运输路线、动力/自行车/摩托/残疾人车/船/轨/航空、零件/批发转售/远程/租赁演示/有效验收后回收。保留无零售加包、打印电子收据、本地支付/IT/网络/云/录像、湿清洁/供暖制冷购热冷/燃烧制冷剂；须全期直接共享房东临时备用闭店缺席证据。手写纸笔、具名照明人工、完整有界外部清洁银行卫生和真实货运处理仍纳入，含供方远端资源，缺席未知不完整。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | un-cpc-62282; un-cpc-49930; rubbermaid-fg440000 |
| class_scope | all inventory rows | 可复用类别：全新完整供应方已装配非机动直把结构泡沫平台手推车，含全部原脚轮/连接/紧固和包装，实体专门店现金零售。品牌/型号/颜色、尺寸/额定值、实际结构泡沫/树脂/增强/金属/把手/脚轮组分及原包装定义g，不设RubbermaidFG440000BLA/黑色/地区门槛。整车不是纯泡沫/塑料或仅平台交换。核验实际供应已装配状态/BOM/地区/版本，数量目检不装配调节承载试验修理通电清洁商品。保留手写纸笔现金、具名照明/完整外部服务及全期所排本地电子/设备缺席，不宣称上游零。 采集前按厂家/场址/地区、型号/版本/颜色、结构泡沫平台/树脂/增强及全部把手/金属/脚轮/紧固组分、供应方已装配放行路线、批次、完整原包装BOM、实测整物包装质量尺寸及独立有据供应方储存验收规格固定同质配置g。目录额定载荷仅为溯源，不是零售承载试验结果；不对耐用手推车要求内容物装量或物种字段。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62282; un-cpc-49930; rubbermaid-fg440000; ghg-product-2011 |
| b_admission | 所有清单行 | 必须核实实际SKU、地区、版本、供应方装配证据及完整原物BOM，含平台、直把、实际全部脚轮、紧固件和原包装。厂家网页仅证明存在真实产品，其载重、重量及包装字段存在冲突，不能据此确定实际数量、额定承载、包装或LCI。整箱数量或网上经销页不证明门店交易；须核查门店货类、顾客最终消费用途现金交付及现场路线。必须具备全部限定信息；实际排除渠道、状态或设备须先补经审查具名卡及方法，才能完整，不默认零。本PCR不确立法律合规、产品安全、承载等级或科学批准。 | un-cpc-62282; un-cpc-49930; rubbermaid-fg440000 |
| b_original | failed_original | 逐完整原件g独立恢复供应方发运gate的W_g：实际完整原件数1乘匹配整原件制造B_g/D_g，D_g为原件计数且覆盖完整包装及BOM。I_g另为供应方至零售商接收的真实运输搬运，按其自身原生单位恢复。W确含I阶段时须准确分离仅计一次，范围未知则不完整。每原生来源事件阶段按c_routes只有一个环境归属。逐原件固定互斥S/F/T/O：S为最终有效完整消费验收，F为无仍有效S的确定失败未验收原件，T为实际转交具名持续商品或资产责任方，O为无论存于何处的未定责任。增量RETAIL仅通过failed_original的N_F/Q（N_F=sum_g responsibility_F_g）及对应每原件接收gate向量纳入F的W_g+I_g，不得对已选向量再乘N_F。S仅纳入另行声明GOODS系统；T/O保留具名持续责任，非零或残余零售负担。不按任意材料比例拆原物向量，实物后代保留父ID。之后去向来源更正替换全部原责任池版本分子分母，含全部历史原收货资源。 |  |
| b_stock | failed_original; trolley_waste; trolley_return | 商品父物存在指original_ID至少一个实物在场且尚未丢弃子件位于零售商保管，不是完整合格配置数或kg。逐事件核查前后完整子件集。仅计真实互斥supplier_receipt_01、customer_return_01、internal_in_01的0→1，以及最后子件customer_handover_10、supplier_return_10、internal_out_10、discard_10、confirmed_missing_10的1→0。每原件事件仅一个原因或无父物变化；不改变父物存在的碎片进出另记总移动。P_close_pred=P_open+supplier_receipt_01+customer_return_01+internal_in_01-customer_handover_10-supplier_return_10-internal_out_10-discard_10-confirmed_missing_10。P_close_observed独立全盘，residual_P=P_close_observed-P_close_pred。不设状态变化调节项。财务验收编辑无移动；报废为商品转留置废物，之后废物发运不再扣商品。逐original_ID/event_ID去重外运退回，F并非Waste时仍保留实际外部接收方状态；仅实际丢弃物作Waste，未完整交付不等于处置。汇总匹配内部转移ID相消。 |  |
| b_routes | loaded_carriage; empty_carriage; stationary_carriage | 每原生原运输搬运阶段展开前只定一个去向：ORIGINAL_I归完整原W/I再S/F/T/O；ASSET_SOURCE归该原完整V_a再寿命份额；PAPER_SOURCE归原整纸包V_s再c_paper；BANK_SOURCE、CLEANING_SOURCE、SANITARY_SOURCE归对应原c_jobs；有实证内含TREATMENT_SOURCE归其实际匹配处理阶段。只有真实未内含接收后零售逆向失败废物移动展开独立运输卡。内含原生运输仍保留原始QA，不再活动背景。供应货运原F归属跟原整物责任，之后逆向废物搬运保持自身实际事件责任池，不按当前销量改写。实际门店出口后顾客独立运输及使用排除；约定出口前或处零售商付费安排或执行的装卸移动纳入。完整供应方内含搬运资源须确切来源事件时间排除证据，范围未知则不完整。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 原物保管及柜台交付 | required | 实际条件来源须判定发生完整缺席或未知，不自动零 | 声明范围的零售增量原始来源及保管QA | 每参考流 |
| facility | 适用照明供给 | required | 实际条件来源须判定发生完整缺席或未知，不自动零 | 声明范围的零售增量原始来源及保管QA | 每参考流 |
| supplies | 手写记录纸供给 | required | 实际条件来源须判定发生完整缺席或未知，不自动零 | 声明范围的零售增量原始来源及保管QA | 每参考流 |
| capital | 完整实物对象寿命供给 | required | 实际条件来源须判定发生完整缺席或未知，不自动零 | 声明范围的零售增量原始来源及保管QA | 每参考流 |
| support | 在岗及有边界支持服务 | required | 实际条件来源须判定发生完整缺席或未知，不自动零 | 声明范围的零售增量原始来源及保管QA | 每参考流 |
| transport | 未内含接收后运输 | required | 实际条件来源须判定发生完整缺席或未知，不自动零 | 声明范围的零售增量原始来源及保管QA | 每参考流 |
| residual | 实物丢弃载体移动 | required | 实际条件来源须判定发生完整缺席或未知，不自动零 | 声明范围的零售增量原始来源及保管QA | 每参考流 |
| treatment | 实际完整及未完整处理 | required | 实际条件来源须判定发生完整缺席或未知，不自动零 | 声明范围的零售增量原始来源及保管QA | 每参考流 |

### 过程： 原物保管及柜台交付 (`retail`)

#### 输入

##### 产品流

###### 零售商接收gate归确定零售失败的完整原直把平台手推车 (`failed_original`)

实际同质完整原件等效N_F，含全部实际平台把手脚轮紧固件原包装及接收gate的W/I边界。全部原件实物接收及外部保管另作QA，本输入仅按c_original表征F。

- 选定流： 零售商接收gate归确定零售失败的完整原直把平台手推车
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： N_F/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_goods`
- 来源： `rubbermaid-fg440000`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 一件最终有效验收完整直把平台手推车的门店零售服务 (`retail_service`)

一个最终有效完整原物零售交付服务，不是手推车制造流、累计选购尝试或终身使用保证。c_reference定义独立采集分母。

- 选定流： 一件最终有效验收完整直把平台手推车的门店零售服务
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： 1 Item(s)
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_goods`
- 来源：

##### 废物流

##### 基本流

### 过程： 适用照明供给 (`facility`)

#### 输入

##### 产品流

###### 适用展厅照明入场交流电 (`lighting_electricity`)

仅使用点实测照明能量，实际供应方电压地域待核实；不藏泛热力燃料制冷剂或IT服务。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则： E_h_MJ/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_energy`
- 来源：

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程： 手写记录纸供给 (`supplies`)

#### 输入

##### 产品流

###### 含原始纸包的完整商业包无涂层书写纸 (`paper_ream`)

含核实原纸包BOM的完整实际纸包计数等效；按c_paper首次开包或互斥开包前整包损失仅归原来源一次；当前纸张纸包实物数kg另作QA。

- 选定流： 含原始纸包的完整商业包无涂层书写纸
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： q_paper_h/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_paper`
- 来源：

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程： 完整实物对象寿命供给 (`capital`)

#### 输入

##### 产品流

###### 实际完整展厅结构场所寿命供给 (`premises`)

一个明确结构壳体地面装修固定构件对象，排除另列货架柜台灯具笔秤容器；实测地面几何及真实拆除载体原生阶段按c_asset、c_asset_clock。

- 选定流： 实际完整展厅结构场所寿命供给
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： sum_f_premises_h/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_assets`
- 来源：

###### 实际完整手推车储存架寿命供给 (`storage_rack`)

实际整架含真实保护承托垫及紧固件，不作主要金属kg；全部水平架层独立测几何并保留一个整物历史台账。

- 选定流： 实际完整手推车储存架寿命供给
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： sum_f_storage_rack_h/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_assets`
- 来源：

###### 实际完整手写交易柜台寿命供给 (`sales_counter`)

实际完整柜台BOM及固定可用水平工作面；不从木材质量或当前销量推原生范围寿命。

- 选定流： 实际完整手写交易柜台寿命供给
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： sum_f_sales_counter_h/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_assets`
- 来源：

###### 实际完整展厅LED灯具寿命供给 (`luminaire`)

一件实际完整灯具含驱动外壳及来源安装维护终端阶段；运行电量仅归lighting_electricity。

- 选定流： 实际完整展厅LED灯具寿命供给
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： sum_f_luminaire_h/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_assets`
- 来源：

###### 实际完整不补墨圆珠笔寿命供给 (`writing_pen`)

一支实际笔含原墨水笔身笔尖及完整来源阶段，书写时长暴露含使用闲置预约；已核实整笔来源内墨水不另作材料输入。

- 选定流： 实际完整不补墨圆珠笔寿命供给
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： sum_f_writing_pen_h/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_assets`
- 来源：

###### 实际完整无电机械平台秤寿命供给 (`platform_scale`)

实际校准整件机械杠杆平台秤，含核实平台秤杆及匹配校准砝码BOM，不适用电力供给控制器；例行接收载体称量采用唯一实物设备时钟，不事后豁免为研究仪器。

- 选定流： 实际完整无电机械平台秤寿命供给
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： sum_f_platform_scale_h/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_assets`
- 来源：

###### 实际完整硬质聚丙烯外部称量容器寿命供给 (`weighing_bin`)

实际存在的完整不随行外部称量容器及其本体闭合件；真实皮重从载体kg扣除但保留自身来源及唯一占用闲置时间线。

- 选定流： 实际完整硬质聚丙烯外部称量容器寿命供给
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： sum_f_weighing_bin_h/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_assets`
- 来源：

###### 实际完整手动尺寸卷尺寿命供给 (`measuring_tape`)

实际完整无电卷尺及壳体，用于例行地面、逐架层、工作面和货物几何测量。c_asset及c_asset_clock纳入整物来源、校准测量任务时间线和实际维护，不用目录几何或免费仪器。

- 选定流： 实际完整手动尺寸卷尺寿命供给
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： sum_f_measuring_tape_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_assets`
- 来源：

###### 实际完整机械零售计时器寿命供给 (`mechanical_clock`)

实际完整发条机械计时器，无电池或外供电，用于例行人员、设备、接收和保管计时。c_asset及c_asset_clock保留其唯一实物时间线、来源和实际校准核验，不按每同时任务重复整钟。

- 选定流： 实际完整机械零售计时器寿命供给
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： sum_f_mechanical_clock_h/Q
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_assets`
- 来源：

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程： 在岗及有边界支持服务 (`support`)

#### 输入

##### 产品流

###### 实际零售人员在岗劳动服务 (`retail_staff`)

声明的实体接收保管柜台QA本地行政岗位计时人小时，服务环境原生范围须在工资单外另核；c_staff固定直接共享闲置归属。

- 选定流： 实际零售人员在岗劳动服务
- 流属性/单位： 人员时间 / person*h
- 数量规则： H_staff_h/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_support`
- 来源：

###### 隔离零售现金批的原始银行存款请求 (`cash_deposit`)

一个真实单池原请求，含实际阶段范围原生D及取消重试谱系，不是金额或未定义小时；完整原服务覆盖为核实门槛，不宣称已存在供应商。

- 选定流： 隔离零售现金批的原始银行存款请求
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： q_bank_h/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_support`
- 来源：

###### 实际外部卫生设施使用事件 (`sanitary_access`)

一个真实在岗零售人员进入至离开事件，按c_jobs使用同一实际person_ID/shift_ID及固定原班次分配；完整真实设施水材能资本清洁载体处理范围须证实才能完整。

- 选定流： 实际外部卫生设施使用事件
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： q_sanitary_h/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_support`
- 来源：

###### 原始预留人工干式展厅地面清洁服务面积 (`booked_cleaning`)

真实预约人工扫帚簸箕干式地面m2及固定原表面目的图，不适用现场湿洗或动力吸尘；完整实际资源阶段含失败未用结果及工具载体运输。验收实作面积另作QA，不默认原生分母。

- 选定流： 原始预留人工干式展厅地面清洁服务面积
- 流属性/单位： 面积 / m2
- 数量规则： q_clean_h/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_support`
- 来源：

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程： 未内含接收后运输 (`transport`)

#### 输入

##### 产品流

###### 未内含载货运输活动 (`loaded_carriage`)

按c_routes独立的接收后逆向废物移动实际匹配载荷吨公里；原货资产纸包任务运输保留原来源。

- 选定流： 未内含载货运输活动
- 流属性/单位： 运输活动 / t*km
- 数量规则： A_load_h/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_transport`
- 来源：

###### 未内含空载车辆运输距离 (`empty_carriage`)

实际观测空载车km，在每剩余层采用冻结原因果行程预留载荷质量距离图；当前载荷零不是活动零。

- 选定流： 未内含空载车辆运输距离
- 流属性/单位： 车辆距离 / km
- 数量规则： A_empty_h/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_transport`
- 来源：

###### 未内含动力静止运输容量时间 (`stationary_carriage`)

独立计时实际动力静止车辆h，使用自身预留容量时间图；不从距离0虚构或重复供应方内含闲置。

- 选定流： 未内含动力静止运输容量时间
- 流属性/单位： 时间 / h
- 数量规则： A_idle_h/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_transport`
- 来源：

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程： 实物丢弃载体移动 (`residual`)

#### 输入

##### 产品流

##### 废物流

###### 实际实物退回的丢弃手推车载体 (`trolley_return`)

独立实测实际退回事件、原载体份额责任谱系及当前状态，不另作制造或负外运。

- 选定流： 实际实物退回的丢弃手推车载体
- 流属性/单位： 质量 / kg
- 数量规则： R_trolley_h/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_residual`
- 来源：

###### 实际实物退回的丢弃纸载体 (`paper_return`)

独立实测实际退回事件、原载体份额责任谱系及当前状态，不另作制造或负外运。

- 选定流： 实际实物退回的丢弃纸载体
- 流属性/单位： 质量 / kg
- 数量规则： R_paper_h/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_residual`
- 来源：

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 接收方认可含实际附着原包装的完整丢弃直把平台手推车 (`trolley_waste`)

真实完整丢弃载体含每个实际平台把手脚轮紧固件及附着包装组分状态，不用纯塑料金属代替；仅按c_carrier实际移动，不二次自动处理。

- 选定流： 接收方认可含实际附着原包装的完整丢弃直把平台手推车
- 流属性/单位： 质量 / kg
- 数量规则： M_trolley_h/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_residual`
- 来源：

###### 接收方认可无涂层书写纸及原纸包丢弃载体 (`paper_waste`)

实测匹配载体内真实已写未写纸张及原无涂层纸包；墨迹状态及实际纸包BOM须签字准入，不默认纯纸。

- 选定流： 接收方认可无涂层书写纸及原纸包丢弃载体
- 流属性/单位： 质量 / kg
- 数量规则： M_paper_h/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_residual`
- 来源：

##### 基本流

### 过程： 实际完整及未完整处理 (`treatment`)

#### 输入

##### 产品流

###### 实际完成原手推车载体处理前份额的完整处理 (`complete_trolley_treatment`)

唯一原处理前kg真实完成匹配整组分状态处理，不是全部外运接收载体；背景仅含处理，排除原车制造。

- 选定流： 实际完成原手推车载体处理前份额的完整处理
- 流属性/单位： 质量 / kg
- 数量规则： U_trolley_h/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_treatment`
- 来源：

###### 实际完成原纸载体处理前份额的完整处理 (`complete_paper_treatment`)

唯一原处理前kg且真实完整处理，签字匹配已写未写纸包状态，不自动回收信用或纸制造。

- 选定流： 实际完成原纸载体处理前份额的完整处理
- 流属性/单位： 质量 / kg
- 数量规则： U_paper_h/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_treatment`
- 来源：

###### 直接细分实际未完整处理执行时间 (`partial_handling`)

真实专属工作站执行h，直接原责任资源细分、明确端点校准不确定性及完整事件谱系覆盖；不适用未测共享执行。

- 选定流： 直接细分实际未完整处理执行时间
- 流属性/单位： 时间 / h
- 数量规则： H_partial_h/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_treatment`
- 来源：

###### 实际消耗的非执行处理工作站容量时间 (`nonprocessing_handling`)

真实原生合同来源时钟实测单工作站容量h，位于完整部分执行之外；仅预约或未知资源不作零或默认执行。

- 选定流： 实际消耗的非执行处理工作站容量时间
- 流属性/单位： 时间 / h
- 数量规则： H_reserved_h/Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_treatment`
- 来源：

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_stage | 所有清单行 | 各卡单位的实物活动A与环境交换向量X必须分开。逐实际原来源事件阶段保留实测原生范围n、独立匹配供应商参考D_native>0及向量B_native，恢复V=n*B_native/D_native；或保留有证据的已展开实际已归属向量X_exact及其实际已分范围数量。不得用整来源n而仅略分配因子。核心及来源原始分子不得先除Q。直接实测细分优先，逐剩余来源批次事件最终责任层仅按固定c_transport、c_treatment、c_jobs、c_asset一次。必须独立来源守恒及旧新对象集、责任池版本和已分层证明。以确切来源阶段责任及无重叠证据去重，不以供应商名称不同判断。已证实缺席仅省略该真实来源及未定义比例；正共享来源须完整同单位有限正驱动量，未知则不完整。兼容原生单位换算后只加兼容交换属性单位原始分子，再除原共同Q一次；不得加kg与MJ或活动与环境向量。 | ghg-product-2011 |
| a_asset | premises; storage_rack; sales_counter; luminaire; writing_pen; platform_scale; weighing_bin; measuring_tape; mechanical_clock | 每a仅为一个独立识别实际完整实物对象型号BOM，不混异质计数池。按c_stage、c_routes、c_transport、c_jobs、c_treatment，从真实建造制造包装安装、单独实际维护更换运输及真实终端原生阶段恢复互斥完整V_a。各阶段先按自身原生范围*B/D恢复再加，不将事件除以其他制造商分母。排除他处记录运行。场所仅含实际结构壳体地面装修固定构件；货架、柜台、灯具、秤、容器、笔另列，不重复内含对象。笔含实际原墨水笔身笔尖；未经审查扩展不适用补墨路线。建筑终端为实际实测具名组分状态拆除载体及真实接收范围，不是接收端完整建筑。设备终端称实际剩余整物包装并独立记录移除物，不重复内含部件。各对象固定暴露e_a_h及同单位预期总寿命L_a按c_asset_clock；e_recorded_a_h为保留原几何时钟驱动关联的派生实测e_a_h，不是独立便利替代量；expected_L仅存储派生L_a别名，不是未限定寿命字段。运行中f_a_h=e_recorded_a_h/L_a，要求L_a>=累计已观测暴露且累计份额<=1。对premises、storage_rack、sales_counter、luminaire、writing_pen、platform_scale、weighing_bin、measuring_tape、mechanical_clock各行r定义派生别名sum_f_r_h=sum_a_in_row_r f_a_h，卡=sum_f_r_h/Q；sum_f_premises_h至sum_f_weighing_bin_h为对应行和，不是另采计数。逐个保留同质同绑定实际对象及自身V_a，实际不同对象型号BOM不能对应同一个流时须具名审查扩展，不混异质计数。逐实例X_row_h=sum_a_in_row(f_a_h*V_a)，环境贡献=X_row_h/Q，不能以总等效计数乘任意单对象背景或再次寿命分配。BOM来源寿命更正替换每个历史分子：delta_h=f_new_h*V_new_a-f_old_h*V_old_a，保留原Q责任来源版本。仅真实最终报废从同一原责任池完整更正原实测暴露历史推导e_actual_a_h，每原区间版本一次，再以E_a=sum_all_h e_actual_a_h>0及f_final_h=e_actual_a_h/E_a替换全部历史。未解释暴露来源残差为不完整，不分给报废期销量。实际秤、卷尺和机械计时器的每个例行校准/核验事件，以metrology_parent_asset_ID关联真实父资产；按各实际阶段metrology_native_extent*metrology_B_native/metrology_D_native恢复完整参考器/砝码/夹具、人员、电能、出行、耗材及残余来源并先加入该父V_a，再按同一父寿命份额归属。须证明真实参考资源完整生命周期及独立原生分母/范围，不声称已有供应商。准确本地人员区间按local_metrology_staff_interval_ID只进入该ASSET维护来源，并从当前H_staff_h排除一次；原记录仍共享QA，未知内含不得遗漏或重复。固定路线仅允许参考工具实际完全包含于有证完整维护来源；另有自有参考器而无匹配方法时须先审查完成，不当免费。终端资源仅跟同一份额一次，不再乘制造份额或改分当前批。 | ghg-product-2011 |
| a_asset_clock | premises; storage_rack; sales_counter; luminaire; writing_pen; platform_scale; weighing_bin; measuring_tape; mechanical_clock | 场所独立测米坐标净服务地面多边形，扣孔洞重叠，以平面并集面积（有向鞋带面积扣孔洞）计算。货架须用shelf_level_ID标记每个实际承托多边形及孔洞，在每一层内部独立做平面并集并扣该层孔洞，level_usable_m2_l为该层实测净承托面积。再按不同实际层whole_object_usable_m2=sum_l level_usable_m2_l求和，即使XY投影重叠也相加，不得把不同shelf_level_ID压成同一个XY并集。事前目标预留保留同样层标签：reserved_m2_h_i=sum_l level_reserved_m2_h_l_i，因此e_rack_h=sum_i(sum_l level_reserved_m2_h_l_i)*duration_s_i/3600，L_rack=(sum_l level_usable_m2_l)*expected_total_hours_a使用相同实际层集合及逐层测量逻辑。柜台用实际可用水平工作面扣空洞。固定实际事前目的预留，含空置失败闭店。e_a_h=sum_i reserved_m2_h_i*duration_s_i/3600，单位m2*h；L_a=whole_object_usable_m2*expected_total_hours_a，以同一独立实测完整对象几何及预期总实物寿命计相同m2*h；whole_object_usable_m2分别为实际净地面并集、各独立架层内净并集面积之和或净工作面并集，不压平不同重叠架层，不后来选择地面正面或体积。灯具、笔、平台秤、称量容器、卷尺及机械计时器的唯一外层实物时间线分实际互斥单元i：duration_s_i=end_s_i-start_s_i>0，device_h_i=duration_s_i/3600，sum_i duration_s_i=outer_end_s-outer_start_s。灯具驱动为事前服务地面并集m2*s；笔为事前书写时隙秒，同时用途仅按实际事前已发出原凭证行数在该时隙内细分一次；秤运行用实际专属称量时隙秒，每时一原载体任务，闲置用事前时隙预约；容器占用用独立实测同状态责任份额kg*实际占用秒，闲置用事前容器时隙秒。共享混装容器须混前独立称责任份额并证明实际同状态覆盖，否则仅允许直接专属容器区间或先审查扩展。卷尺共享驱动固定为实际事前预留测量任务时隙秒，含闲置及失败目的；机械计时器固定为实际服务地面并集m2×秒，全部用途同单位覆盖。两者的e/L均使用同一唯一实物设备h及完整历史替换，不按时间戳或同时任务复制。逐单元模式alpha_i_h=driver_i_h/sum_all_h driver_i_h，e_a_h=sum_i device_h_i*alpha_i_h为实物设备h，L_a=expected_total_hours_a同为包含实际运行闲置预约可用期间的完整实物设备h。实见直接专用单元alpha=1且不算不存在共享比例。含全部实际受益未用目的，不因并行任务重复整设备h，不相加不同驱动单位。时钟几何责任校准预约证据缺失为不完整，不接受事后便利时刻表。 |  |
| a_staff | retail_staff | 零售人员H_staff为实际接收保管选购、外观数量QA、手写柜台及本地行政的独立计时在岗受薪人*h，不将工资换排放。逐人保留唯一实物时间线及全部实际用途。专属任务修正秒/3600直接归属；真实同时混合原接收凭证任务仅按任务前固定原始已发出行数细分一次，h秒=task_seconds*target_lines/all_original_lines。真实未用闲置单元按事前各目的人员柜台时隙秒，不按之后成功Q。H_staff_h只加已归属兼容人h。要求匹配实际服务原生D及互斥来源向量范围，工资单不等于环境LCI。私人饮食、通勤及出口后顾客使用归声明其他系统；实际受薪零售工作及具名卫生事件仍纳入。准确local_metrology_staff_interval_ID及其匹配原生人员来源已归ASSET维护时，以原事件/区间证据从当前H_staff_h排除一次，例行商品检查仍在本行。不得再加已包含在清洁银行卫生来源中的整人员阶段。 |  |
| a_jobs | cash_deposit; sanitary_access; booked_cleaning | 每cash_deposit为独立发出的原始银行存款请求，从实际首次请求或资源预约较早者开始，不从完成算；重试为子阶段。本路线要求事前隔离的单池原现金批及真实来源条目ID；共享混合银行请求须先审查固定扩展，不克隆请求或后来选货币销量份额。q_bank_h计实际目标原请求，含真实取消失败零结果。每sanitary_access仅为真实在岗零售人员设施进入至离开事件；必须以实际人员班次原记录及原目的图证明accesser_ID=retail_staff.person_ID为同一真人，且卫生shift_ID等于该人同一原retail_staff shift_ID。实际设施进出须落在匹配实际班次内；顾客访客非在岗者及其他用途不得借用员工班次，实际纳入须先有单独已审方法才能完整。分配窗口固定为该匹配使用者包含事件的实际在岗班次，事前冻结全部目的互斥时间戳预留，含闲置失败。原班次时钟仅修正一次，all_reserved_shift_seconds=sum_disjoint_shift_cells(shift_cell_end_s-shift_cell_start_s)，target_reserved_shift_seconds只加原目标责任池单元；完整和须等于实际修正班次终减始，不能缺失重叠或事后选目的，保留时钟校准不确定性。q_sanitary_h=sum_occasions(target_reserved_shift_seconds/all_reserved_shift_seconds)，直接专用证据略共享比例。每booked_cleaning为预约时固定正原始预留人工扫帚簸箕干式展厅地面m2合同，不适用现场湿洗动力吸尘，完整合同含实际干式工具收集载体及其来源终端运输，不是成功清洁面积：q_clean_h=sum_j original_reserved_m2_j*target_prior_reserved_m2_j/all_original_prior_reserved_m2_j，采用完整互斥原表面目的图；实作验收m2另作结果QA。原生D_j为独立证明全部直接共享责任方原来源活动，单位分别为银行原请求、卫生事件或预留m2，不是目标q。真实完整来源须覆盖实际执行失败取消及消耗非执行阶段、自身工具资本材料水能运输及真实载体处理，并有原合同BOM原生计量及确切排除；不宣称已取得此类供应商。按c_stage恢复阶段，运输处理资产先用各自物理方法，不套通用任务秒。按实际原来源阶段ID分B_job_all=B_job_unassigned+sum_all_h B_exact_h：X_job_h=(q_job_h/D_j)*B_job_unassigned+B_exact_h，最终责任已分实际量保留已分层证据，不再乘目标份额。实际零结果作业及消耗非执行资源保留，仅预约不等于消耗。范围原生分母阶段闭合未知保持不完整，不套全成功因子或默认零。 | ghg-product-2011 |
| a_transport | loaded_carriage; empty_carriage; stationary_carriage |每实际原来源→批次→事件→最终责任层从实测完整原生活动或有已分层证据的实际已归属范围数量开始。载货活动为实际载荷t*km，即kg/1000乘实测路线km。每原称量记录只有一种有实证互斥payload_measurement_mode，不事后按结果选择：cargo_scale时payload_kg=payload_gross_kg-external_holder_tare_kg，仅扣不随行外部容器；same_configuration_vehicle_scale时payload_kg=vehicle_loaded_kg-same_configuration_tare_kg-noncargo_correction_kg。noncargo_correction_kg为独立实测有载称量非货物质量减皮重称量非货物质量，保留实际驾驶员燃料设备状态及校准时间，不从闭合推修正；已证非货物状态相同才证明修正零，未知不是零。适用匹配供应方载荷基准须含实际随行完整原物包装载体对象集；互斥其他装载对象须独立识别称量并保留自身来源责任。对象集未知不匹配须先审查扩展，不从目录体积猜质量。本共享方法仅适用于以实际允载皮重及全部出发前货重几何证明质量约束的车辆；其他体积空间混合约束须先审查固定扩展，不套目录默认。每剩余层载货驱动为实际匹配货物kg*段km，空载为事前实际因果行程预留货物kg*空载段km（含未用失败预约），动力静止为事前预留货物kg*实测动力静止秒。当前载荷零时空载闲置图仍保留原因果货物目的。共享层份额=目标同模式驱动/全部受益方同模式驱动；不得在空载闲置下层用载货kg，不相加不同模式。实见直接专属范围略不存在共享比例。保留真实范围数量，仅乘剩余层份额一次。定义A_load_scope=sum_loaded_segments(payload_kg/1000*segment_km)，A_empty_scope=sum_empty_segments(segment_km)，A_idle_scope=sum_powered_stationary_intervals(powered_stationary_seconds/3600)。逐模式A_mode_h=sum_scopes(actual_scope_A_mode*product_remaining_layers alpha_mode_l_h)，actual_scope_A_mode为该实测完整范围活动或已证明真实已分同单位量，不用整来源替代。A_load_h为t*km，A_empty_h为车km，A_idle_h为车h，分别汇总；各来源先以自身匹配活动*B/D恢复向量再最终Q，静止秒/3600一次。已证完整供应方覆盖空载闲置搬运仅排除确切同阶段独立展开并留证；覆盖未知或正共享来源驱动零缺失为不完整。 实际车辆里程/GNSS/时基仪器的能量资本校准核验，须以vehicle_metering_source_ID及vehicle_metering_scope_proof证明纳入准确匹配模式原生来源，保留原阶段及供应方分母；记录本身不证明工具免费或已内含。 |  |
| a_carrier | trolley_waste; trolley_return; paper_waste; paper_return | 分别仅接纳实际丢弃手推车及附着原包装，或实际无涂层已写未写纸及原纸包的完整载体。接收方须签字接受每个实际组分及状态：车平台、把手、全部实际脚轮、紧固件和实际附着原包装，不称纯塑料金属。其他未知材料状态须先审查具体扩展。逐真实外运退回按实测完整载体毛重减不随行外部称量容器皮重，保留同事件校准证据；随行原纸包不是皮重。实测直接分拣责任份额优先；真正共享完整载体须混前独立称全部同状态责任载荷d_k_g及公共载体组分m_common，alpha_k_h=d_k_h/sum_all_g d_k_g，独立核对整kg=各载荷和+公共组分，不强闭合。退回子集须独立识别同状态重称，保留原父份额ID及实际退回责任质量，不默认外运比例。M_c_h=sum_direct_dispatch_h+sum_shared_k actual_dispatch_net_kg_k*alpha_k_h；R_c_h=sum_direct_return_h+sum_shared_k actual_return_net_kg_k*alpha_return_k_h。卡为实际总外运退回移动量，仅扣称量容器皮重，分别M_c_h/Q及R_c_h/Q，不再次净退回，不自动叠输入生产输出处理。实物载体映射独立于原W/I及管理活动映射。每个独立有边界的零售商留置载体库存，在目标加权前定义actual_gross_dispatch_net_kg=sum_all_real_dispatch(gross_kg-external_holder_tare_kg)，actual_physical_returns_kg=sum_all_real_return(return_gross_kg-return_tare_kg)，均非目标加权量。H_pred=H_open+actual_generated_kg+actual_physical_returns_kg+state_change_kg-actual_gross_dispatch_net_kg-actual_sample_exit_kg-confirmed_missing_kg。state_change_kg为互斥无事件同留存份额独立称终净减始净之和，有身份时间校准无移动证据，不从闭合反推。H_observed独立期末称量，residual_H=H_observed-H_pred，正多负少均须调查，不变排放虚构运输。商品报废与留置废物发运是不同gate。 |  |
| a_treatment | complete_trolley_treatment; complete_paper_treatment; partial_handling; nonprocessing_handling | 独立量实际外运D_c、接收方处理前R_c及真正完成匹配完整处理的唯一原始处理前份额U_c，三者不同gate，不由闭合推成功因子。c=trolley或paper。每个已完成原处理前份额u，在处理混合前独立称同状态责任载荷pretreatment_owner_net_kg_u_h及公共载体pretreatment_common_kg_u，并保留完整原份额谱系。真正共享份额beta_u_h=pretreatment_owner_net_kg_u_h/sum_all_h pretreatment_owner_net_kg_u_h；含公共载体的整原U_u仅乘beta一次，且与独立载荷和加公共kg对账。直接责任证据略不存在共享比例。每剩余共享来源批次事件最终责任层l仅用对应真实已完成U原接收kg驱动completed_U_driver_l_h，完整全部责任同单位分母；U_c_h=sum_direct_U_c_h+sum_shared_scopes(actual_assigned_U_scope*product_remaining_l(completed_U_driver_l_h/sum_all_h completed_U_driver_l_h))。已归h的U略已经应用的层，不再目标加权；U_trolley_h、U_paper_h为对应c的派生输出，完整处理卡U_c_h/Q。每完整处理共享分母只含对应真实已完成U原处理前份额，不含全部拒收未完R。原生完整B/D须匹配全部实际载体组分状态及完整执行阶段，排除他处已分来源制造，不自动给回收信用。实际部分执行仅允许直接细分：专用真实工作站资源份额最终责任区间采校准start_s、end_s、直接原生资源读数及独立全部责任来源闭合。H_partial_h=sum_direct_intervals(end_s-start_s)/3600；责任资源进出拆合边界停止重启并观测子谱系，不复制父资源给子件。端点不确定u_s=start_error_s+end_error_s+start_resolution_s+end_resolution_s包含实际校准漂移，u_h=u_s/3600；duration_lower_h=(end_s-start_s)/3600-u_h须正且完整观测覆盖。缺口范围端点谱系未知保持不完整，不用采样kg*time替代；同时共享执行须先审查扩展。实际消耗接收前非执行H_reserved为真实原生合同原时钟独立实测单工作站容量h：逐实际消耗区间actual_consumed_capacity_h=(reserved_end_s-reserved_start_s)/3600，有校准端点误差覆盖及真实资源消耗证明，不用仅预约或虚构执行。直接细分优先，共享非执行h在每剩余来源批次事件最终责任层按事前全部受益同工作站容量单位*秒分配，完整正分母含未用失败。定义H_reserved_h=sum_direct_consumed_capacity_h+sum_shared_scopes(actual_assigned_consumed_capacity_h*product_remaining_l(target_reserved_capacity_s_l_h/all_reserved_capacity_s_l))，保留该范围实测h及同工作站逐层图。各实际阶段以自身原生范围*B/D或已证实际已分向量恢复，准确最终责任阶段仅略已证明已分份额。完整、部分及消耗非执行集合互斥；之后完整完成替换全部历史原来源责任池版本原始分子及原Q差量，不再叠同阶段。仅接收或U为零不抹实际部分预约消耗。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_original; retail_service | 原始事件及一手来源记录 | actual_sku; actual_region; actual_revision; complete_BOM; supplier_assembly_proof; original_packing; branch_assortment; transaction_channel; consumer_purpose; route_absence_proof; original_ID; acceptance_ID; handover_event_ID; acceptance_state; revocation_ID; cutoff; pool_ID; original_Q; old_numerator; new_numerator; source_version; source_ID; stage_ID; original_count; B_native; D_native; native_extent; native_unit; included_I_stage; responsibility_S; responsibility_F; responsibility_T; responsibility_O; continuing_owner; child_ID; event_ID; child_state; physical_custody; presence_before; presence_after; transition_cause; P_open; P_close_observed; gross_movement_count; external_recipient; discard_proof; confirmed_missing_proof; internal_transfer_ID; ledger_ID; record_ID; actual_original_gross_kg; actual_original_tare_kg; weighing_record_ID; calibration_ID | 在供应方至零售商接收、每保管验收状态事件及截止点检查原标签SKU地区版本完整BOM装配包装；完整配置数独立于父物存在，保留实际接收方目的渠道证据。按c_stock观测完整子件集有限变化，按c_original保留原W/I原生来源及互斥S/F/T/O。调查每区域实际营业闭店备用期间全部适用排除服务系统，含房东来源。cp_goods、cp_residual读取同一不可变原保管ledger_ID、record_ID，不重复测量。按c_reference采原完整验收交付历史及原Q；本外观数量路线不要求破坏QC样，但实际取样其他状态须先补具名审查扩展才能完整。 | ID状态；原父物存在指示及Item(s)；独立完整配置Item(s)；实际来源原生单位；时间戳 | 逐原件接收移动验收更正；独立期初末盘点及全期间路线证据 | 声明实际期间及完整原来源资产历史和之后修订 | 实际零售商及已识别原供应商服务方车辆接收方 | 每参考流 | 原ID时间及签字范围；校准计量不确定性；全部责任来源闭合及原版本对账 |
| cp_energy | facility | lighting_electricity | 原始事件及一手来源记录 | meter_ID; segment_ID; open_utc; close_utc; raw_open_kWh; raw_close_kWh; correction_open_kWh; correction_close_kWh; reset_replacement_ID; before_meter_ID; after_meter_ID; before_last_kWh; after_first_kWh; clock_calibration; meter_calibration; gap_start; gap_end; circuit_scope; included_submeter_ID; direct_kWh_h; served_m2_h_i; all_purpose_reservation_map; pool_ID; Q; metering_source_ID; metering_scope_proof; metering_included_stage_ID | 采实际同表无复位段端点及有符号适用校准修正；逐复位换表独立观测前末后首表底仪器UTC、实际覆盖缺口及上级分表内含。勘测米坐标服务地面多边形预留及完整全部用途来源单元；c_electricity固定唯一分配及3.6换算。供应方内含阶段视图共用来源事件阶段ID一次。 | 原修正累计kWh；MJ；m2；m2*h；s；ID及UTC；无量纲份额 | 逐实际段复位换表；逐目的服务边界变化；完整声明期间 | 声明实际期间及完整原来源资产历史和之后修订 | 实际零售商及已识别原供应商服务方车辆接收方 | 每参考流 | 原ID时间及签字范围；校准计量不确定性；全部责任来源闭合及原版本对账 |
| cp_paper | supplies | paper_ream | 原始事件及一手来源记录 | ream_ID; original_package_count; sheet_count; wrapper_BOM; source_ID; native_extent; B_native; D_native; first_open_event_ID; pre_open_loss_ID; direct_purpose_proof; reserved_sheets_s_h; all_owner_reserved_sheets; old_owner_map; new_owner_map; original_Q; paper_physical_state; paper_gross_kg; paper_tare_kg; paper_event_ID; paper_original_owner; ledger_ID; record_ID; record_scope; calibration_ID | 原完整纸包接收时检查计数真实整包纸包纸张BOM及原生W/I；首次开包或确认开包前损失前固定全部用途实际预留张数及时间来源责任池版本，按c_paper每事件一次。当前未用已用纸张纸包及全部实际转移去向独立计数称量，不以之后湿kg替原计数。仅对真实纸丢弃实物事件视图，ledger_ID/record_ID必须是cp_residual读取的完全相同不可变台账及记录对，并声明record_scope=paper_discard_physical_event及真实paper_event_ID。独立纸供给接收开包记录使用record_scope=paper_supply及其自身实际供给ledger_ID/record_ID与source_ID/ream_ID，不是丢弃事件别名；只有真实已记录实物事件才把有关原来源纸包关联到共享丢弃记录。两个过程视图只读一个原实物测量，不重复采集数量来源展开或归一。 | 完整原纸包Item(s)；纸张Item(s)；独立当前实物kg；原生来源单位；ID时间 | 逐纸包接收首次开包开前损失预约变化及实物库存事件 | 声明实际期间及完整原来源资产历史和之后修订 | 实际零售商及已识别原供应商服务方车辆接收方 | 每参考流 | 原ID时间及签字范围；校准计量不确定性；全部责任来源闭合及原版本对账 |
| cp_assets | capital | premises; storage_rack; sales_counter; luminaire; writing_pen; platform_scale; weighing_bin; measuring_tape; mechanical_clock | 原始事件及一手来源记录 | asset_ID; object_model; complete_BOM; stage_ID; native_extent; native_unit; B_native; D_native; contained_stage_ID; expected_L; expected_total_hours_a; life_evidence; e_recorded_a_h; all_history_exposure; actual_terminal_state; terminal_net_kg; removed_part_ID; receiver_admission; old_f; new_f; old_V; new_V; original_Q; source_version; whole_object_usable_m2; geometry_vertices_m; holes_m; shelf_level_ID; level_reserved_m2_h_l_i; purpose_ID; reservation_ID; reservation_created_utc; original_document_line_ID; all_original_line_counts; outer_start_s; outer_end_s; interval_ID; start_s_i; end_s_i; served_floor_m2_i; reserved_m2_h_i; writing_slot_s_h; weighing_slot_s_h; bin_owner_portion_ID; bin_owner_same_state_kg; bin_occupancy_s; idle_slot_s_h; all_owner_drivers; clock_calibration; geometry_calibration; scale_calibration; measurement_task_slot_s_h; metrology_parent_asset_ID; metrology_event_ID; metrology_native_extent; metrology_B_native; metrology_D_native; metrology_native_unit; reference_tool_ID; metrology_complete_scope; local_metrology_staff_interval_ID; local_metrology_source_exclusion_proof | 逐真实完整实物对象型号BOM及独立原生参考识别，采实际来源阶段范围、全部运行排除、真实维护更换运输终端及预期寿命证据。勘测真实净地面工作面多边形孔洞；货架逐多边形孔洞及预留保留shelf_level_ID，层内净并集后对不同层求和，暴露e和寿命L使用同层集合，不跨层压平XY。保留一个校准外层设备时间线及每互斥原用途运行闲置单元，按c_asset_clock采准确本类原驱动及全部受益预约，不用泛容量或之后选基准。例行零售计量所需秤容器均覆盖。按c_asset保留全部旧新完整原始向量、e/L、原责任池Q及全历史报废替换。外部称量容器皮重及内含来源视图不重复同设备。 | 原对象Item(s)；阶段实际原生单位；m2；m2*h；实物设备h；s；同状态责任kg；各实际本类驱动分别记录 | 逐取得配置预约使用维护报废及原历史修订 | 声明实际期间及完整原来源资产历史和之后修订 | 实际零售商及已识别原供应商服务方车辆接收方 | 每参考流 | 原ID时间及签字范围；校准计量不确定性；全部责任来源闭合及原版本对账 |
| cp_support | support | retail_staff; cash_deposit; sanitary_access; booked_cleaning | 原始事件及一手来源记录 | person_ID; shift_ID; task_ID; start_s; end_s; clock_correction; paid_scope; purpose_ID; pool_ID; preissued_line_ID; target_lines; all_original_lines; prior_staff_slot_s_h; all_staff_slot_s; source_ID; B_native; D_native; included_staff_stage; original_job_ID; request_created_utc; first_resource_reservation_utc; child_stage_ID; cash_batch_ID; cash_source_entry_ID; single_pool_segregation_proof; accesser_ID; facility_ingress_utc; facility_egress_utc; shift_start_utc; shift_end_utc; target_reserved_shift_seconds; all_reserved_shift_seconds; prior_shift_map; shift_cell_start_s; shift_cell_end_s; shift_cell_owner_pool; clock_calibration; clock_uncertainty_s; original_reserved_m2_j; target_prior_reserved_m2_j; all_original_prior_reserved_m2_j; worked_m2; accepted_m2; native_D_j; native_contract; complete_service_BOM; stage_ID; actual_native_extent; B_job_unassigned; B_exact_h; all_owner_source_closure; source_version; original_Q; local_metrology_staff_interval_ID; local_metrology_source_exclusion_proof | 按c_staff独立计实际人员班次任务受薪范围及完整直接共享闲置目的单元。银行从首次请求预约采真实原请求及单池现金条目证据；卫生采真实在岗零售人员进出、accesser_ID=person_ID及同人同一实际retail_staff shift_ID和其事前冻结完整在岗班次图，独立核查员工身份班次真实区间并禁止顾客访客借员工班次；清洁采真实原预约地面m2几何目的及结果。按c_jobs取真实原合同及全部责任原生D、完整来源阶段BOM和本地供应方确切重叠，保留原真实失败取消及消耗非执行资源。使用阶段实际计量物理方法，不用通用仅发票协议。不从本候选方法默认实际供应商完整范围。 | 人h；校准秒；原请求事件Item(s)；原预留实作验收m2独立；各来源原生单位 | 逐真实班次目的单元请求预约事件阶段结果及原修订 | 声明实际期间及完整原来源资产历史和之后修订 | 实际零售商及已识别原供应商服务方车辆接收方 | 每参考流 | 原ID时间及签字范围；校准计量不确定性；全部责任来源闭合及原版本对账 |
| cp_transport | transport | loaded_carriage; empty_carriage; stationary_carriage | 原始事件及一手来源记录 | source_ID; event_ID; stage_ID; environmental_destination; contained_stage_ID; original_ID; asset_ID; ream_ID; original_job_ID; retailer_responsibility_gate; actual_event_owner; applied_layers; source_version; trip_ID; consignment_ID; mode; attribution_level; actual_assigned_quantity; payload_measurement_mode; payload_gross_kg; external_holder_tare_kg; vehicle_loaded_kg; same_configuration_tare_kg; noncargo_correction_kg; noncargo_state_proof; weighing_record_time; weighing_calibration; matching_payload_object_set; other_loaded_object_kg; technical_allowable_payload_kg; cargo_geometry_m; binding_capacity_proof; segment_km; powered_stationary_seconds; target_loaded_kg_km; all_loaded_kg_km; target_reserved_kg_km; all_reserved_kg_km; target_reserved_kg_s; all_reserved_kg_s; predeparture_reservation_ID; B_native; D_native; native_unit; all_owner_source_closure; vehicle_metering_source_ID; vehicle_metering_scope_proof; vehicle_metering_included_stage_ID | 逐原行程来源批次事件保留实际路由去向、范围已分层及准确责任已分量。独立采同基准货物毛重及不随行外部称量容器皮重或同配置整车称量、技术允载皮重、全部货物几何、完整出发前目的预约、段里程表GNSS距离及动力静止始末时钟校准。共享c_transport先证质量约束；区分载货空载闲置及每剩余层目标全部驱动图，保留失败未用因果预约。取得自身实际原生B/D及来源守恒；c_routes原I资产纸包任务处理内含视图仅QA，不重复独立活动。 | kg；t*km；车km；车h；s；米几何；载货预留kg*km及预留kg*s分别；各供应商原生单位 | 逐真实行程段闲置容量预约来源责任边界及修订 | 声明实际期间及完整原来源资产历史和之后修订 | 实际零售商及已识别原供应商服务方车辆接收方 | 每参考流 | 原ID时间及签字范围；校准计量不确定性；全部责任来源闭合及原版本对账 |
| cp_residual | residual | trolley_waste; trolley_return; paper_waste; paper_return | 原始事件及一手来源记录 | carrier_class; carrier_ID; portion_ID; original_ID; owner_pool_version; dispatch_event_ID; return_event_ID; gross_kg; external_holder_tare_kg; same_state_owner_kg; common_component_kg; return_gross_kg; return_tare_kg; return_owner_same_state_kg; return_common_component_kg; direct_owner_proof; receiver_admission; actual_constituents; actual_state; H_open; H_observed; actual_generated_kg; actual_sample_exit_kg; confirmed_missing_kg; event_free_portion_ID; event_free_start_gross_kg; event_free_start_tare_kg; event_free_end_gross_kg; event_free_end_tare_kg; event_free_start_time; event_free_end_time; no_movement_proof; weighing_calibration; clock_calibration; child_ID; event_ID; child_state; physical_custody; presence_before; presence_after; transition_cause; P_open; P_close_observed; gross_movement_count; external_recipient; discard_proof; confirmed_missing_proof; internal_transfer_ID; ledger_ID; record_ID; record_scope | 逐真实丢弃生成外运实物退回，校准称当前同状态整载体毛重及外部容器皮重。混前独立称全部原责任份额公共组分，查全部组分状态BOM及接收方签字；退回识别原子集并实际同状态重称。独立量期初末留置库存、真实移动丢失及无事件同留存份额端点毛皮重时间校准无移动证据。c_carrier固定全部归属、实物平衡符号及移动量，不二次请求来源份额。cp_goods、cp_paper仅同原ledger_ID、record_ID的分类型计数kg视图，不重复计量数量来源。真实纸丢弃视图以record_scope=paper_discard_physical_event标明cp_paper使用的完全相同记录对及实物事件；独立paper_supply记录仅作来源关联，不得因供给接收开包就变成废物生成。 | 当前实物整物责任公共组分kg；独立原父物存在Item(s)；ID；实际时间校准 | 逐真实实物事件；独立期初末及每无事件端点对 | 声明实际期间及完整原来源资产历史和之后修订 | 实际零售商及已识别原供应商服务方车辆接收方 | 每参考流 | 原ID时间及签字范围；校准计量不确定性；全部责任来源闭合及原版本对账 |
| cp_treatment | treatment | complete_trolley_treatment; complete_paper_treatment; partial_handling; nonprocessing_handling | 原始事件及一手来源记录 | source_ID; stage_ID; carrier_class; carrier_ID; original_pretreatment_portion_ID; D_dispatch_kg; R_intake_kg; U_completed_kg; all_completed_U_kg; pretreatment_owner_net_kg_u_h; pretreatment_common_kg_u; actual_assigned_U_scope; completed_U_driver_l_h; all_completed_U_driver_l; original_same_state_owner_map; receiver_completion_proof; native_extent; B_native; D_native; actual_assigned_quantity; attribution_level; applied_layers; dedicated_workstation_ID; execution_interval_ID; direct_final_owner; start_s; end_s; start_error_s; end_error_s; start_resolution_s; end_resolution_s; clock_calibration; direct_resource_readings; all_owner_source_closure; split_merge_lineage; missing_coverage; actual_consumed_capacity_h; reserved_start_s; reserved_end_s; consumed_resource_proof; native_contract; original_source_clock; actual_assigned_consumed_capacity_h; target_reserved_capacity_s_l_h; all_reserved_capacity_s_l; old_source_version; new_source_version; original_Q | 独立称实际接收方R及唯一原始已完成U处理前份额，关联实物外运D及真实接收证据，不从闭合推断。保留原同状态责任谱系及每完整处理层仅已完成分母。部分执行按c_treatment采真实专用工作站份额最终责任端点、直接原生资源读数、校准误差分辨率漂移、所有真实边界拆合谱系及独立覆盖来源闭合。非执行另用原时钟原生合同实测实际消耗容量h及事前完整全部责任同容量时间图，区分预约执行。须全部来源范围B/D已分层及之后完整完成的全历史替换；发票不单独证明完成。 | 独立外运接收唯一完成处理前kg；执行h；消耗容量h；校准秒误差；实际容量单位*s驱动；来源原生单位 | 逐接收完成执行始末谱系消耗资源边界及修订 | 声明实际期间及完整原来源资产历史和之后修订 | 实际零售商及已识别原供应商服务方车辆接收方 | 每参考流 | 原ID时间及签字范围；校准计量不确定性；全部责任来源闭合及原版本对账 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_admission | 所有清单行 | 必须核实实际SKU、地区、版本、供应方装配证据及完整原物BOM，含平台、直把、实际全部脚轮、紧固件和原包装。厂家网页仅证明存在真实产品，其载重、重量及包装字段存在冲突，不能据此确定实际数量、额定承载、包装或LCI。整箱数量或网上经销页不证明门店交易；须核查门店货类、顾客最终消费用途现金交付及现场路线。必须具备全部限定信息；实际排除渠道、状态或设备须先补经审查具名卡及方法，才能完整，不默认零。本PCR不确立法律合规、产品安全、承载等级或科学批准。 | actual_sku; actual_region; actual_revision; complete_BOM; supplier_assembly_proof; original_packing; branch_assortment; transaction_channel; consumer_purpose; route_absence_proof | 有边界的适用原配置 | un-cpc-62282; un-cpc-49930; rubbermaid-fg440000 |
| c_reference | retail_service; failed_original | h为事前声明同配置同批池，保留失败及零销售预约。Q_h计截止点仍有效顾客验收且有实际门店出口交付的完整original_ID去重数；临时选购、拒收、仅退款或外部持有但未有效验收不计。之后真实撤销即使无实物退回也仅移除原件一次；纯财务调整但验收有效不移除。同一原件之后向实际最终消费者合格零售再售，仅在原全新完整未变配置、无零售使用及全部既定状态渠道验收条件仍满足时，才可沿同一原历史恢复一个最终有效服务，不累计尝试。排除的转售用途是买方购入后继续转售或批发，不是该合格最终消费零售交付；不据此纳入二手物或先前验收仍有效时的回收。所有最终卡以Q=Q_h>0归一，retail_service=Q/Q=1 Item(s)。Q=0则不可归一，保留真实原始资源，不转嫁便利未来池。更正原Q及分子时保留原日期、池、来源版本及旧新差量。 | original_ID; acceptance_ID; handover_event_ID; acceptance_state; revocation_ID; cutoff; pool_ID; original_Q; old_numerator; new_numerator; source_version | Q及一个最终服务 |  |
| c_original | failed_original | 逐完整原件g独立恢复供应方发运gate的W_g：实际完整原件数1乘匹配整原件制造B_g/D_g，D_g为原件计数且覆盖完整包装及BOM。I_g另为供应方至零售商接收的真实运输搬运，按其自身原生单位恢复。W确含I阶段时须准确分离仅计一次，范围未知则不完整。每原生来源事件阶段按c_routes只有一个环境归属。逐原件固定互斥S/F/T/O：S为最终有效完整消费验收，F为无仍有效S的确定失败未验收原件，T为实际转交具名持续商品或资产责任方，O为无论存于何处的未定责任。增量RETAIL仅通过failed_original的N_F/Q（N_F=sum_g responsibility_F_g）及对应每原件接收gate向量纳入F的W_g+I_g，不得对已选向量再乘N_F。S仅纳入另行声明GOODS系统；T/O保留具名持续责任，非零或残余零售负担。不按任意材料比例拆原物向量，实物后代保留父ID。之后去向来源更正替换全部原责任池版本分子分母，含全部历史原收货资源。 | original_ID; source_ID; stage_ID; original_count; B_native; D_native; native_extent; native_unit; included_I_stage; responsibility_S; responsibility_F; responsibility_T; responsibility_O; continuing_owner; pool_ID; source_version; original_Q | N_F及逐原件W/I向量 |  |
| c_stock | failed_original; trolley_waste; trolley_return | 商品父物存在指original_ID至少一个实物在场且尚未丢弃子件位于零售商保管，不是完整合格配置数或kg。逐事件核查前后完整子件集。仅计真实互斥supplier_receipt_01、customer_return_01、internal_in_01的0→1，以及最后子件customer_handover_10、supplier_return_10、internal_out_10、discard_10、confirmed_missing_10的1→0。每原件事件仅一个原因或无父物变化；不改变父物存在的碎片进出另记总移动。P_close_pred=P_open+supplier_receipt_01+customer_return_01+internal_in_01-customer_handover_10-supplier_return_10-internal_out_10-discard_10-confirmed_missing_10。P_close_observed独立全盘，residual_P=P_close_observed-P_close_pred。不设状态变化调节项。财务验收编辑无移动；报废为商品转留置废物，之后废物发运不再扣商品。逐original_ID/event_ID去重外运退回，F并非Waste时仍保留实际外部接收方状态；仅实际丢弃物作Waste，未完整交付不等于处置。汇总匹配内部转移ID相消。 | original_ID; child_ID; event_ID; child_state; physical_custody; presence_before; presence_after; transition_cause; P_open; P_close_observed; gross_movement_count; external_recipient; discard_proof; confirmed_missing_proof; internal_transfer_ID | 分类型父物存在及实物保管QA |  |
| c_stage | 所有清单行 | 各卡单位的实物活动A与环境交换向量X必须分开。逐实际原来源事件阶段保留实测原生范围n、独立匹配供应商参考D_native>0及向量B_native，恢复V=n*B_native/D_native；或保留有证据的已展开实际已归属向量X_exact及其实际已分范围数量。不得用整来源n而仅略分配因子。核心及来源原始分子不得先除Q。直接实测细分优先，逐剩余来源批次事件最终责任层仅按固定c_transport、c_treatment、c_jobs、c_asset一次。必须独立来源守恒及旧新对象集、责任池版本和已分层证明。以确切来源阶段责任及无重叠证据去重，不以供应商名称不同判断。已证实缺席仅省略该真实来源及未定义比例；正共享来源须完整同单位有限正驱动量，未知则不完整。兼容原生单位换算后只加兼容交换属性单位原始分子，再除原共同Q一次；不得加kg与MJ或活动与环境向量。 | source_ID; event_ID; stage_ID; native_extent; native_unit; B_native; D_native; attribution_level; actual_assigned_quantity; X_exact; applied_layers; all_owner_source_closure; pool_ID; source_version; original_Q | 原生活动标量及互斥原始向量 | ghg-product-2011 |
| c_electricity | lighting_electricity |本路线零售入场电力仅含适用照明电路。逐同仪器无复位段i采实际raw_open_kWh、raw_close_kWh及有符号真值减示值correction_open_kWh、correction_close_kWh。E_i=(raw_close_kWh+correction_close_kWh)-(raw_open_kWh+correction_open_kWh)。每次复位换表独立观测之前最后及之后首个仪器ID、端点与UTC，不跨表相减或分段后另加复位因子。须完整实际期间覆盖及校准不确定性；缺口、修正未知及未解决负观测保持不完整。互斥直接目标电路优先；其余共享照明按事前全部用途实际服务地面并集面积×时间分实际E_i，含闭店、闲置、失败预约且覆盖所有服务目的。alpha_i_h=served_m2_h_i/sum_all_h(served_m2_h_i)；E_h_MJ=3.6*(sum_direct_kWh_h+sum_shared_i E_i*alpha_i_h)，卡=E_h_MJ/Q。上级表只扣确含分表一次，独立互斥表不互扣；已证明完整供应方内含同照明阶段不再展开。 供应方表计/时基和实际运行能量、资本、例行校准核验资源，须以metering_source_ID、metering_scope_proof及准确内含阶段证明位于匹配完整照明供给来源。无此证明的独立现场动力表计须先有审查方法，不能免费或置零。 | meter_ID; segment_ID; open_utc; close_utc; raw_open_kWh; raw_close_kWh; correction_open_kWh; correction_close_kWh; reset_replacement_ID; before_meter_ID; after_meter_ID; before_last_kWh; after_first_kWh; clock_calibration; meter_calibration; gap_start; gap_end; circuit_scope; included_submeter_ID; direct_kWh_h; served_m2_h_i; all_purpose_reservation_map; pool_ID; Q | E_h_MJ及单位服务照明电量 |  |
| c_paper | paper_ream; paper_waste; paper_return | 输入为一个实际完整商业包的无涂层书写纸及其原始无涂层纸包，不将纸内容物kg套在整包B/D。记录真实ream_ID、独立完整原包数、纸张数及完整外包BOM和原生W/I。未知塑料、涂层或附加包装不得藏入，须先补实际具名范围卡才能完整。首次开包或与之互斥的开包前完整包已确认损失仅归原来源一次。事前记录各原用途责任池h实际预留纸张数；直接专用证据alpha=1，否则alpha_s_h=reserved_sheets_s_h/sum_all_h reserved_sheets_s_h，含未用失败预约。q_paper_h=sum_original_s alpha_s_h为原包等效Item(s)，卡=q_paper_h/Q。实际完整原V_s含c_stage、c_routes的独立制造包装入场阶段，仅乘alpha一次。之后消耗再用不重新获得制造；原预约来源更正替换全部原历史及原Q。未开包库存携带未分W/I；当前纸张纸包kg及已用未用输出碎片和全部真实去向另作计数称量QA，不替原来源计数或湿度因子。实际纸包及已写未写纸须为接收方认可完整纸载体并保留原实物责任，整包不自动等于纯纸LCI。 | ream_ID; original_package_count; sheet_count; wrapper_BOM; source_ID; native_extent; B_native; D_native; first_open_event_ID; pre_open_loss_ID; direct_purpose_proof; reserved_sheets_s_h; all_owner_reserved_sheets; old_owner_map; new_owner_map; original_Q; paper_physical_state; paper_gross_kg; paper_tare_kg; paper_event_ID; paper_original_owner | 原包等效q_paper_h及独立实物库存 |  |
| c_asset | premises; storage_rack; sales_counter; luminaire; writing_pen; platform_scale; weighing_bin; measuring_tape; mechanical_clock | 每a仅为一个独立识别实际完整实物对象型号BOM，不混异质计数池。按c_stage、c_routes、c_transport、c_jobs、c_treatment，从真实建造制造包装安装、单独实际维护更换运输及真实终端原生阶段恢复互斥完整V_a。各阶段先按自身原生范围*B/D恢复再加，不将事件除以其他制造商分母。排除他处记录运行。场所仅含实际结构壳体地面装修固定构件；货架、柜台、灯具、秤、容器、笔另列，不重复内含对象。笔含实际原墨水笔身笔尖；未经审查扩展不适用补墨路线。建筑终端为实际实测具名组分状态拆除载体及真实接收范围，不是接收端完整建筑。设备终端称实际剩余整物包装并独立记录移除物，不重复内含部件。各对象固定暴露e_a_h及同单位预期总寿命L_a按c_asset_clock；e_recorded_a_h为保留原几何时钟驱动关联的派生实测e_a_h，不是独立便利替代量；expected_L仅存储派生L_a别名，不是未限定寿命字段。运行中f_a_h=e_recorded_a_h/L_a，要求L_a>=累计已观测暴露且累计份额<=1。对premises、storage_rack、sales_counter、luminaire、writing_pen、platform_scale、weighing_bin、measuring_tape、mechanical_clock各行r定义派生别名sum_f_r_h=sum_a_in_row_r f_a_h，卡=sum_f_r_h/Q；sum_f_premises_h至sum_f_weighing_bin_h为对应行和，不是另采计数。逐个保留同质同绑定实际对象及自身V_a，实际不同对象型号BOM不能对应同一个流时须具名审查扩展，不混异质计数。逐实例X_row_h=sum_a_in_row(f_a_h*V_a)，环境贡献=X_row_h/Q，不能以总等效计数乘任意单对象背景或再次寿命分配。BOM来源寿命更正替换每个历史分子：delta_h=f_new_h*V_new_a-f_old_h*V_old_a，保留原Q责任来源版本。仅真实最终报废从同一原责任池完整更正原实测暴露历史推导e_actual_a_h，每原区间版本一次，再以E_a=sum_all_h e_actual_a_h>0及f_final_h=e_actual_a_h/E_a替换全部历史。未解释暴露来源残差为不完整，不分给报废期销量。实际秤、卷尺和机械计时器的每个例行校准/核验事件，以metrology_parent_asset_ID关联真实父资产；按各实际阶段metrology_native_extent*metrology_B_native/metrology_D_native恢复完整参考器/砝码/夹具、人员、电能、出行、耗材及残余来源并先加入该父V_a，再按同一父寿命份额归属。须证明真实参考资源完整生命周期及独立原生分母/范围，不声称已有供应商。准确本地人员区间按local_metrology_staff_interval_ID只进入该ASSET维护来源，并从当前H_staff_h排除一次；原记录仍共享QA，未知内含不得遗漏或重复。固定路线仅允许参考工具实际完全包含于有证完整维护来源；另有自有参考器而无匹配方法时须先审查完成，不当免费。终端资源仅跟同一份额一次，不再乘制造份额或改分当前批。 | asset_ID; object_model; complete_BOM; stage_ID; native_extent; native_unit; B_native; D_native; contained_stage_ID; expected_L; expected_total_hours_a; life_evidence; e_recorded_a_h; all_history_exposure; actual_terminal_state; terminal_net_kg; removed_part_ID; receiver_admission; old_f; new_f; old_V; new_V; original_Q; source_version | 逐对象f、派生sum_f_r_h别名及完整原寿命向量 | ghg-product-2011 |
| c_asset_clock | premises; storage_rack; sales_counter; luminaire; writing_pen; platform_scale; weighing_bin; measuring_tape; mechanical_clock | 场所独立测米坐标净服务地面多边形，扣孔洞重叠，以平面并集面积（有向鞋带面积扣孔洞）计算。货架须用shelf_level_ID标记每个实际承托多边形及孔洞，在每一层内部独立做平面并集并扣该层孔洞，level_usable_m2_l为该层实测净承托面积。再按不同实际层whole_object_usable_m2=sum_l level_usable_m2_l求和，即使XY投影重叠也相加，不得把不同shelf_level_ID压成同一个XY并集。事前目标预留保留同样层标签：reserved_m2_h_i=sum_l level_reserved_m2_h_l_i，因此e_rack_h=sum_i(sum_l level_reserved_m2_h_l_i)*duration_s_i/3600，L_rack=(sum_l level_usable_m2_l)*expected_total_hours_a使用相同实际层集合及逐层测量逻辑。柜台用实际可用水平工作面扣空洞。固定实际事前目的预留，含空置失败闭店。e_a_h=sum_i reserved_m2_h_i*duration_s_i/3600，单位m2*h；L_a=whole_object_usable_m2*expected_total_hours_a，以同一独立实测完整对象几何及预期总实物寿命计相同m2*h；whole_object_usable_m2分别为实际净地面并集、各独立架层内净并集面积之和或净工作面并集，不压平不同重叠架层，不后来选择地面正面或体积。灯具、笔、平台秤、称量容器、卷尺及机械计时器的唯一外层实物时间线分实际互斥单元i：duration_s_i=end_s_i-start_s_i>0，device_h_i=duration_s_i/3600，sum_i duration_s_i=outer_end_s-outer_start_s。灯具驱动为事前服务地面并集m2*s；笔为事前书写时隙秒，同时用途仅按实际事前已发出原凭证行数在该时隙内细分一次；秤运行用实际专属称量时隙秒，每时一原载体任务，闲置用事前时隙预约；容器占用用独立实测同状态责任份额kg*实际占用秒，闲置用事前容器时隙秒。共享混装容器须混前独立称责任份额并证明实际同状态覆盖，否则仅允许直接专属容器区间或先审查扩展。卷尺共享驱动固定为实际事前预留测量任务时隙秒，含闲置及失败目的；机械计时器固定为实际服务地面并集m2×秒，全部用途同单位覆盖。两者的e/L均使用同一唯一实物设备h及完整历史替换，不按时间戳或同时任务复制。逐单元模式alpha_i_h=driver_i_h/sum_all_h driver_i_h，e_a_h=sum_i device_h_i*alpha_i_h为实物设备h，L_a=expected_total_hours_a同为包含实际运行闲置预约可用期间的完整实物设备h。实见直接专用单元alpha=1且不算不存在共享比例。含全部实际受益未用目的，不因并行任务重复整设备h，不相加不同驱动单位。时钟几何责任校准预约证据缺失为不完整，不接受事后便利时刻表。 | asset_ID; whole_object_usable_m2; expected_total_hours_a; geometry_vertices_m; holes_m; shelf_level_ID; level_reserved_m2_h_l_i; purpose_ID; reservation_ID; reservation_created_utc; original_document_line_ID; all_original_line_counts; outer_start_s; outer_end_s; interval_ID; start_s_i; end_s_i; served_floor_m2_i; reserved_m2_h_i; writing_slot_s_h; weighing_slot_s_h; bin_owner_portion_ID; bin_owner_same_state_kg; bin_occupancy_s; idle_slot_s_h; all_owner_drivers; clock_calibration; geometry_calibration; scale_calibration | 固定同单位逐对象实测暴露、派生level_usable_m2_l及逐层求和货架几何 |  |
| c_staff | retail_staff | 零售人员H_staff为实际接收保管选购、外观数量QA、手写柜台及本地行政的独立计时在岗受薪人*h，不将工资换排放。逐人保留唯一实物时间线及全部实际用途。专属任务修正秒/3600直接归属；真实同时混合原接收凭证任务仅按任务前固定原始已发出行数细分一次，h秒=task_seconds*target_lines/all_original_lines。真实未用闲置单元按事前各目的人员柜台时隙秒，不按之后成功Q。H_staff_h只加已归属兼容人h。要求匹配实际服务原生D及互斥来源向量范围，工资单不等于环境LCI。私人饮食、通勤及出口后顾客使用归声明其他系统；实际受薪零售工作及具名卫生事件仍纳入。准确local_metrology_staff_interval_ID及其匹配原生人员来源已归ASSET维护时，以原事件/区间证据从当前H_staff_h排除一次，例行商品检查仍在本行。不得再加已包含在清洁银行卫生来源中的整人员阶段。 | person_ID; shift_ID; task_ID; start_s; end_s; clock_correction; paid_scope; purpose_ID; pool_ID; preissued_line_ID; target_lines; all_original_lines; prior_staff_slot_s_h; all_staff_slot_s; source_ID; B_native; D_native; included_staff_stage | H_staff_h人h |  |
| c_jobs | cash_deposit; sanitary_access; booked_cleaning | 每cash_deposit为独立发出的原始银行存款请求，从实际首次请求或资源预约较早者开始，不从完成算；重试为子阶段。本路线要求事前隔离的单池原现金批及真实来源条目ID；共享混合银行请求须先审查固定扩展，不克隆请求或后来选货币销量份额。q_bank_h计实际目标原请求，含真实取消失败零结果。每sanitary_access仅为真实在岗零售人员设施进入至离开事件；必须以实际人员班次原记录及原目的图证明accesser_ID=retail_staff.person_ID为同一真人，且卫生shift_ID等于该人同一原retail_staff shift_ID。实际设施进出须落在匹配实际班次内；顾客访客非在岗者及其他用途不得借用员工班次，实际纳入须先有单独已审方法才能完整。分配窗口固定为该匹配使用者包含事件的实际在岗班次，事前冻结全部目的互斥时间戳预留，含闲置失败。原班次时钟仅修正一次，all_reserved_shift_seconds=sum_disjoint_shift_cells(shift_cell_end_s-shift_cell_start_s)，target_reserved_shift_seconds只加原目标责任池单元；完整和须等于实际修正班次终减始，不能缺失重叠或事后选目的，保留时钟校准不确定性。q_sanitary_h=sum_occasions(target_reserved_shift_seconds/all_reserved_shift_seconds)，直接专用证据略共享比例。每booked_cleaning为预约时固定正原始预留人工扫帚簸箕干式展厅地面m2合同，不适用现场湿洗动力吸尘，完整合同含实际干式工具收集载体及其来源终端运输，不是成功清洁面积：q_clean_h=sum_j original_reserved_m2_j*target_prior_reserved_m2_j/all_original_prior_reserved_m2_j，采用完整互斥原表面目的图；实作验收m2另作结果QA。原生D_j为独立证明全部直接共享责任方原来源活动，单位分别为银行原请求、卫生事件或预留m2，不是目标q。真实完整来源须覆盖实际执行失败取消及消耗非执行阶段、自身工具资本材料水能运输及真实载体处理，并有原合同BOM原生计量及确切排除；不宣称已取得此类供应商。按c_stage恢复阶段，运输处理资产先用各自物理方法，不套通用任务秒。按实际原来源阶段ID分B_job_all=B_job_unassigned+sum_all_h B_exact_h：X_job_h=(q_job_h/D_j)*B_job_unassigned+B_exact_h，最终责任已分实际量保留已分层证据，不再乘目标份额。实际零结果作业及消耗非执行资源保留，仅预约不等于消耗。范围原生分母阶段闭合未知保持不完整，不套全成功因子或默认零。 | original_job_ID; request_created_utc; first_resource_reservation_utc; child_stage_ID; cash_batch_ID; cash_source_entry_ID; single_pool_segregation_proof; person_ID; accesser_ID; facility_ingress_utc; facility_egress_utc; shift_ID; shift_start_utc; shift_end_utc; target_reserved_shift_seconds; all_reserved_shift_seconds; prior_shift_map; shift_cell_start_s; shift_cell_end_s; shift_cell_owner_pool; clock_calibration; clock_uncertainty_s; original_reserved_m2_j; target_prior_reserved_m2_j; all_original_prior_reserved_m2_j; worked_m2; accepted_m2; native_D_j; native_contract; complete_service_BOM; stage_ID; actual_native_extent; B_job_unassigned; B_exact_h; all_owner_source_closure; source_version; original_Q | q_bank_h、q_sanitary_h、q_clean_h及原始来源向量 | ghg-product-2011 |
| c_routes | loaded_carriage; empty_carriage; stationary_carriage | 每原生原运输搬运阶段展开前只定一个去向：ORIGINAL_I归完整原W/I再S/F/T/O；ASSET_SOURCE归该原完整V_a再寿命份额；PAPER_SOURCE归原整纸包V_s再c_paper；BANK_SOURCE、CLEANING_SOURCE、SANITARY_SOURCE归对应原c_jobs；有实证内含TREATMENT_SOURCE归其实际匹配处理阶段。只有真实未内含接收后零售逆向失败废物移动展开独立运输卡。内含原生运输仍保留原始QA，不再活动背景。供应货运原F归属跟原整物责任，之后逆向废物搬运保持自身实际事件责任池，不按当前销量改写。实际门店出口后顾客独立运输及使用排除；约定出口前或处零售商付费安排或执行的装卸移动纳入。完整供应方内含搬运资源须确切来源事件时间排除证据，范围未知则不完整。 | source_ID; event_ID; stage_ID; environmental_destination; contained_stage_ID; original_ID; asset_ID; ream_ID; original_job_ID; retailer_responsibility_gate; actual_event_owner; applied_layers; source_version | 唯一来源去向及互斥独立活动 |  |
| c_transport | loaded_carriage; empty_carriage; stationary_carriage |每实际原来源→批次→事件→最终责任层从实测完整原生活动或有已分层证据的实际已归属范围数量开始。载货活动为实际载荷t*km，即kg/1000乘实测路线km。每原称量记录只有一种有实证互斥payload_measurement_mode，不事后按结果选择：cargo_scale时payload_kg=payload_gross_kg-external_holder_tare_kg，仅扣不随行外部容器；same_configuration_vehicle_scale时payload_kg=vehicle_loaded_kg-same_configuration_tare_kg-noncargo_correction_kg。noncargo_correction_kg为独立实测有载称量非货物质量减皮重称量非货物质量，保留实际驾驶员燃料设备状态及校准时间，不从闭合推修正；已证非货物状态相同才证明修正零，未知不是零。适用匹配供应方载荷基准须含实际随行完整原物包装载体对象集；互斥其他装载对象须独立识别称量并保留自身来源责任。对象集未知不匹配须先审查扩展，不从目录体积猜质量。本共享方法仅适用于以实际允载皮重及全部出发前货重几何证明质量约束的车辆；其他体积空间混合约束须先审查固定扩展，不套目录默认。每剩余层载货驱动为实际匹配货物kg*段km，空载为事前实际因果行程预留货物kg*空载段km（含未用失败预约），动力静止为事前预留货物kg*实测动力静止秒。当前载荷零时空载闲置图仍保留原因果货物目的。共享层份额=目标同模式驱动/全部受益方同模式驱动；不得在空载闲置下层用载货kg，不相加不同模式。实见直接专属范围略不存在共享比例。保留真实范围数量，仅乘剩余层份额一次。定义A_load_scope=sum_loaded_segments(payload_kg/1000*segment_km)，A_empty_scope=sum_empty_segments(segment_km)，A_idle_scope=sum_powered_stationary_intervals(powered_stationary_seconds/3600)。逐模式A_mode_h=sum_scopes(actual_scope_A_mode*product_remaining_layers alpha_mode_l_h)，actual_scope_A_mode为该实测完整范围活动或已证明真实已分同单位量，不用整来源替代。A_load_h为t*km，A_empty_h为车km，A_idle_h为车h，分别汇总；各来源先以自身匹配活动*B/D恢复向量再最终Q，静止秒/3600一次。已证完整供应方覆盖空载闲置搬运仅排除确切同阶段独立展开并留证；覆盖未知或正共享来源驱动零缺失为不完整。 实际车辆里程/GNSS/时基仪器的能量资本校准核验，须以vehicle_metering_source_ID及vehicle_metering_scope_proof证明纳入准确匹配模式原生来源，保留原阶段及供应方分母；记录本身不证明工具免费或已内含。 | source_ID; trip_ID; consignment_ID; event_ID; stage_ID; mode; environmental_destination; attribution_level; actual_assigned_quantity; applied_layers; payload_measurement_mode; payload_gross_kg; external_holder_tare_kg; vehicle_loaded_kg; same_configuration_tare_kg; noncargo_correction_kg; noncargo_state_proof; weighing_record_time; weighing_calibration; matching_payload_object_set; other_loaded_object_kg; technical_allowable_payload_kg; cargo_geometry_m; binding_capacity_proof; segment_km; powered_stationary_seconds; target_loaded_kg_km; all_loaded_kg_km; target_reserved_kg_km; all_reserved_kg_km; target_reserved_kg_s; all_reserved_kg_s; predeparture_reservation_ID; actual_event_owner; B_native; D_native; native_unit; all_owner_source_closure | A_load_h、A_empty_h、A_idle_h及独立恢复向量 |  |
| c_carrier | trolley_waste; trolley_return; paper_waste; paper_return | 分别仅接纳实际丢弃手推车及附着原包装，或实际无涂层已写未写纸及原纸包的完整载体。接收方须签字接受每个实际组分及状态：车平台、把手、全部实际脚轮、紧固件和实际附着原包装，不称纯塑料金属。其他未知材料状态须先审查具体扩展。逐真实外运退回按实测完整载体毛重减不随行外部称量容器皮重，保留同事件校准证据；随行原纸包不是皮重。实测直接分拣责任份额优先；真正共享完整载体须混前独立称全部同状态责任载荷d_k_g及公共载体组分m_common，alpha_k_h=d_k_h/sum_all_g d_k_g，独立核对整kg=各载荷和+公共组分，不强闭合。退回子集须独立识别同状态重称，保留原父份额ID及实际退回责任质量，不默认外运比例。M_c_h=sum_direct_dispatch_h+sum_shared_k actual_dispatch_net_kg_k*alpha_k_h；R_c_h=sum_direct_return_h+sum_shared_k actual_return_net_kg_k*alpha_return_k_h。卡为实际总外运退回移动量，仅扣称量容器皮重，分别M_c_h/Q及R_c_h/Q，不再次净退回，不自动叠输入生产输出处理。实物载体映射独立于原W/I及管理活动映射。每个独立有边界的零售商留置载体库存，在目标加权前定义actual_gross_dispatch_net_kg=sum_all_real_dispatch(gross_kg-external_holder_tare_kg)，actual_physical_returns_kg=sum_all_real_return(return_gross_kg-return_tare_kg)，均非目标加权量。H_pred=H_open+actual_generated_kg+actual_physical_returns_kg+state_change_kg-actual_gross_dispatch_net_kg-actual_sample_exit_kg-confirmed_missing_kg。state_change_kg为互斥无事件同留存份额独立称终净减始净之和，有身份时间校准无移动证据，不从闭合反推。H_observed独立期末称量，residual_H=H_observed-H_pred，正多负少均须调查，不变排放虚构运输。商品报废与留置废物发运是不同gate。 | carrier_class; carrier_ID; portion_ID; original_ID; owner_pool_version; dispatch_event_ID; return_event_ID; gross_kg; external_holder_tare_kg; same_state_owner_kg; common_component_kg; return_gross_kg; return_tare_kg; return_owner_same_state_kg; return_common_component_kg; direct_owner_proof; receiver_admission; actual_constituents; actual_state; H_open; H_observed; actual_generated_kg; actual_sample_exit_kg; confirmed_missing_kg; event_free_portion_ID; event_free_start_gross_kg; event_free_start_tare_kg; event_free_end_gross_kg; event_free_end_tare_kg; event_free_start_time; event_free_end_time; no_movement_proof; weighing_calibration; clock_calibration | M_c_h、R_c_h及独立有符号H残差 |  |
| c_treatment | complete_trolley_treatment; complete_paper_treatment; partial_handling; nonprocessing_handling | 独立量实际外运D_c、接收方处理前R_c及真正完成匹配完整处理的唯一原始处理前份额U_c，三者不同gate，不由闭合推成功因子。c=trolley或paper。每个已完成原处理前份额u，在处理混合前独立称同状态责任载荷pretreatment_owner_net_kg_u_h及公共载体pretreatment_common_kg_u，并保留完整原份额谱系。真正共享份额beta_u_h=pretreatment_owner_net_kg_u_h/sum_all_h pretreatment_owner_net_kg_u_h；含公共载体的整原U_u仅乘beta一次，且与独立载荷和加公共kg对账。直接责任证据略不存在共享比例。每剩余共享来源批次事件最终责任层l仅用对应真实已完成U原接收kg驱动completed_U_driver_l_h，完整全部责任同单位分母；U_c_h=sum_direct_U_c_h+sum_shared_scopes(actual_assigned_U_scope*product_remaining_l(completed_U_driver_l_h/sum_all_h completed_U_driver_l_h))。已归h的U略已经应用的层，不再目标加权；U_trolley_h、U_paper_h为对应c的派生输出，完整处理卡U_c_h/Q。每完整处理共享分母只含对应真实已完成U原处理前份额，不含全部拒收未完R。原生完整B/D须匹配全部实际载体组分状态及完整执行阶段，排除他处已分来源制造，不自动给回收信用。实际部分执行仅允许直接细分：专用真实工作站资源份额最终责任区间采校准start_s、end_s、直接原生资源读数及独立全部责任来源闭合。H_partial_h=sum_direct_intervals(end_s-start_s)/3600；责任资源进出拆合边界停止重启并观测子谱系，不复制父资源给子件。端点不确定u_s=start_error_s+end_error_s+start_resolution_s+end_resolution_s包含实际校准漂移，u_h=u_s/3600；duration_lower_h=(end_s-start_s)/3600-u_h须正且完整观测覆盖。缺口范围端点谱系未知保持不完整，不用采样kg*time替代；同时共享执行须先审查扩展。实际消耗接收前非执行H_reserved为真实原生合同原时钟独立实测单工作站容量h：逐实际消耗区间actual_consumed_capacity_h=(reserved_end_s-reserved_start_s)/3600，有校准端点误差覆盖及真实资源消耗证明，不用仅预约或虚构执行。直接细分优先，共享非执行h在每剩余来源批次事件最终责任层按事前全部受益同工作站容量单位*秒分配，完整正分母含未用失败。定义H_reserved_h=sum_direct_consumed_capacity_h+sum_shared_scopes(actual_assigned_consumed_capacity_h*product_remaining_l(target_reserved_capacity_s_l_h/all_reserved_capacity_s_l))，保留该范围实测h及同工作站逐层图。各实际阶段以自身原生范围*B/D或已证实际已分向量恢复，准确最终责任阶段仅略已证明已分份额。完整、部分及消耗非执行集合互斥；之后完整完成替换全部历史原来源责任池版本原始分子及原Q差量，不再叠同阶段。仅接收或U为零不抹实际部分预约消耗。 | source_ID; stage_ID; carrier_class; carrier_ID; original_pretreatment_portion_ID; D_dispatch_kg; R_intake_kg; U_completed_kg; all_completed_U_kg; pretreatment_owner_net_kg_u_h; pretreatment_common_kg_u; actual_assigned_U_scope; completed_U_driver_l_h; all_completed_U_driver_l; original_same_state_owner_map; receiver_completion_proof; native_extent; B_native; D_native; actual_assigned_quantity; attribution_level; applied_layers; dedicated_workstation_ID; execution_interval_ID; direct_final_owner; start_s; end_s; start_error_s; end_error_s; start_resolution_s; end_resolution_s; clock_calibration; direct_resource_readings; all_owner_source_closure; split_merge_lineage; missing_coverage; actual_consumed_capacity_h; reserved_start_s; reserved_end_s; consumed_resource_proof; native_contract; original_source_clock; actual_assigned_consumed_capacity_h; target_reserved_capacity_s_l_h; all_reserved_capacity_s_l; old_source_version; new_source_version; original_Q | U_trolley_h、U_paper_h、H_partial_h、H_reserved_h |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| q_identity | 所有清单行 | 每未绑定候选卡完整前须真实官方直读及receipt哈希核对准确对象状态类型属性单位介质中英文；历史计数支持不是产品服务身份或当前供应方证明。 | 官方原响应及匹配receipt、来源哈希、逐行完成条件 |
| q_measurement | 所有清单行 | 未知缺失不是零，不编名义质量密度寿命产率因子合规限值。保留校准真实状态时间覆盖、已评估有限正分母及不确定性，已确认丢失与有符号未解释残差分开。 | 独立原现场数据、完整时钟来源库存闭合及缺口表 |
| q_semantics | 所有清单行 | 完整设备商业包签字完整服务仅在实际范围原生计量BOM来源守恒证据下保留，不以marker或schema批准科学现场符合。全部强制方法条件须实际源到structured及guidance投影并做中英语义比较。 | 真实解析规则卡协议Inputs审读、源指纹及候选缺口 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_admission | 所有清单行 | 必须满足全部c_admission及参考限定和实际更窄路线证据，不从网页推实体零售消费交易；新增真实状态路线完整使用前须具名来源卡及审查方法。 | un-cpc-62282; un-cpc-49930; rubbermaid-fg440000 |
| v_quantity | 所有清单行 | 核对每标量单位公式原字段派生、原生D/L/Q及责任来源闭合；先判直接缺席分支，不允许正共享量配未知零分母；后续原状态来源更正替换全部历史，不抹零产出或重复Q。 |  |
| v_identity | 所有清单行 | 每未绑定候选卡完整前须真实官方直读及receipt哈希核对准确对象状态类型属性单位介质中英文；历史计数支持不是产品服务身份或当前供应方证明。 |  |
| v_projection | 所有清单行 | 每卡协议规则来源须两语实际解析存在，稳定ID方向类型单位原字段公式一致，义务例外状态gate等价；正常重生structured并核实际guidance，不仅指纹。aligned、atomic标记不构成外部科学翻译发布批准。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 实际完成后声明实体零售增量服务的须审查指导 |
| allowed_use | 仅匹配配置状态渠道gate并披露原来源Q责任；GOODS另加S一次 |
| excluded_use | 整分类叶覆盖、线上批发及准入类别外结构、仅手推车制造LCI、使用安全载重法律批准及未核完整背景声明 |
| required_metadata | 实际SKU、地区、版本及完整已装配原物BOM; 实际原外包纸箱及附着部件，不从目录推质量; 实体专门店、现金及手写凭证; 零售商从供应方接收及出口顾客提货gate; 最终有效验收及原物互斥S/F/T/O责任; 事前固定同配置池及观察截止点; 全过程无服务设备及无IT路线实证; 实际完整寿命及服务原生来源与分母; 实际完整载体组分状态及接收准入; 原始实际数量、校准、不确定性及来源归属 |
| required_quality_disclosure | 实际未绑定身份、原生来源现场缺口、范围排除、Q=0池、校准不确定性、残差、全历史修订及来源日期；无数值默认因子 |
| update_trigger | 配置装配BOM渠道gate设备服务原生来源身份寿命验收变化；保留原历史并重新审适用 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62282 | official_guidance | UNSD CPC3.0 62282 — https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62282 | 实际官方纳入493/495/496/499但排除49921，不指示扩本子集 |
| un-cpc-49930 | official_guidance | UNSD CPC3.0 49930 — https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/49930 | 仅非机械驱动车辆分类范围，不证明零售现场或产品合规 |
| rubbermaid-fg440000 | handbook | Rubbermaid Commercial Products, FG440000BLA — https://www.rubbermaidcommercial.com/material-handling/platform-trucks/triple-trolleys/?sku=FG440000BLA | 实际型号商业整物识别；载重重量包装字段矛盾须核真实版本BOM计量，不是定量LCI、库存、现场装配或安全批准。 |
| ghg-product-2011 | standard | GHG Protocol, Product Life Cycle Accounting and Reporting Standard (2011), Chapter9 — https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅支持一般细分、有依据分配及一致性原则；本PCR准确驱动公式条件合同为声明设计，不是标准强制、已取得供应方或全标准符合。 |
