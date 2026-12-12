---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-photographic-optical-and-precision-equipment
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 光学专门实体店完整全新被动中央调焦屋脊棱镜双筒望远镜套装零售

## 1. 范围与适用性

本候选方法覆盖含原配镜头盖、包、颈带、说明书及完整包装的全新完整被动中央调焦屋脊棱镜双筒望远镜原厂套装，实体光学专门柜台零售，适用受支持的scope及class_scope规则。品牌/型号、光学倍率/物镜直径、外观、国家/套件版本及实际附件BOM为g参数。不设尼康/P7/8x42/黑色/美国编码门槛，逐实际地区供应装箱单及说明匹配。异地区案例附件列表不能证明其他批次。标称尺寸/590g/运输磅重或箱尺寸不是实测质量、供应D或货运。排除通电/稳定器/电池设备、新增背带/清洁包、拆件及展示物再售，一完整套装为一项服务。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-photographic-optical-and-precision-equipment |
| classification_refs | CPC3.0:62252; narrower |
| covered_products | 含原配镜头盖、包、颈带、说明书及完整包装的全新完整被动中央调焦屋脊棱镜双筒望远镜原厂套装，实体光学专门柜台零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 其他光学结构/有源/稳定器/电池或测量控制设备；拆件/新增附件套装及展示再售；批发/线上自提/配送/冲印 |
| representative_product | Nikon PROSTAFF P7 8x42 黑色; USA16772; NK16772; UPC018208167722；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 收货计数外盒目检→保管咨询→电子结账→原盒交接；逆向事件和残余管理独立 |
| market_state | 全新完整原盒；完整已开盒退货状态独立，不自动为废物 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 完整全新被动中央调焦屋脊棱镜双筒望远镜套件的专卖店零售服务 |
| 数量要求 | 一件原始完整同配置套件的一次最终有效验收零售服务 |
| 性能要求 | 实际同质地区及型号套件身份、完整状态及当前有效验收；失败重复交接不增加服务 |
| 使用寿命或周期 | 预先固定收货池全观察周期，含迟到退货和历史修正 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 完整全新被动中央调焦屋脊棱镜双筒望远镜套件的专卖店零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 厂家型号及实际SKU或等效供应编码，有UPC时同时记录; 实际销售地区及原始批次; 原厂完整套件物料清单; 原始物与事件ID; 实际实体专卖门店及到店渠道; 收货池与版本; 验收有效性和Q; 全期间无供暖、制冷、外购热冷、固定燃烧及含制冷剂设备证明; 电子小票无附加包装证明; 逐源S/F/T/O责任; 原始B/D与阶段; 全历史资产和不确定性 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_reference | retail_service | 物品数量 | Item(s) | 参考流为1件服务；其余行分子保持各自原生单位且仅最终除Q。禁止以名义商品克重换算服务数量。 |
| native_units | loaded_freight; inbound_loaded | 运输活动 | t*km | 实际kg/1000=t；真实路段km；空载vehiclekm和怠速vehicleh保持独立。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际同地区完整套件进入专卖门店收货交接点 |
| starting_condition_role | foreground_retail_service |
| product_classification_scope | CPC62252下组483光学望远镜专卖零售的较窄子集 |
| recursive_input_rule | 失败原始套件W/I计入一次；成功S商品制造仅独立GOODS系统；具名交接为不表征附属流 |
| upstream_dataset_requirement | 实际同原始完整BOM范围、状态、原生D、阶段与来源守恒；制造网页不作LCI |
| disclosure | 实际场址路线、未核身份、范围缺口、Q=0原始池及历史修正均披露 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope | retail | 准入同一实际g的全新完整被动中央调焦屋脊棱镜双筒望远镜原厂套装，实体光学专门柜台选购、顾客现场领取。核验实际型号匹配光学/本体/涂层/材料/附件及包装BOM、地区供应放行、批次/套件版本、实际倍率/物镜尺寸和说明清单。品牌/规格/外观/地区为实际参数，不设尼康16772/NK16772/UPC/8x42门槛。不套用加拿大附件至其他地区批次，不将冲突标称长度/590g/运输质量转为实际数量、背景D或货运分母。排除通电/稳定器/电池/测控路线、新增背带/清洁笔、拆件、批发/网购/配送/冲印及旧展示物销售。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | nikon-p7-us; nikon-p7-global; nikon-p7-ca; gm-p7 |
| functional_class | retail_service; failed_original_kit; intact_handover; opened_handover | 一次最终有效专门零售服务对应一件完整同g原始被动中央调焦屋脊棱镜双筒望远镜套件，含原配镜头盖、包、颈带、说明书和包装。验收前实际地区型号身份及完整状态必须匹配供应商原始配置；单个镜头盖、镜筒、内袋、重复交接或后续再售均非另一项服务。整个预先固定收货池保留失败零销售期间及原历史迟到修正。本物理类别内其他厂家型号采用自身光学材料附件BOM及匹配来源版本，执行相同固定方法；地区配置无证明则不准入，不默认采用尼康案例。 |  |
| class_scope | all inventory rows | 可复用类别：含原配镜头盖、包、颈带、说明书及完整包装的全新完整被动中央调焦屋脊棱镜双筒望远镜原厂套装，实体光学专门柜台零售。品牌/型号、光学倍率/物镜直径、外观、国家/套件版本及实际附件BOM为g参数。不设尼康/P7/8x42/黑色/美国编码门槛，逐实际地区供应装箱单及说明匹配。异地区案例附件列表不能证明其他批次。标称尺寸/590g/运输磅重或箱尺寸不是实测质量、供应D或货运。排除通电/稳定器/电池设备、新增背带/清洁包、拆件及展示物再售，一完整套装为一项服务。 采集前按厂家型号及制造场址、销售地区、批次套件版本、被动中央调焦屋脊棱镜结构、倍率物镜直径、实际本体光学涂层材料、原配镜头盖包颈带说明书及完整包装物料清单、实际验收规格固定同质配置g。不同材料光学套件版本分别保留自身原始W/I和来源版本；套件及毛载体实测质量与实际几何在各实物交接点采集，不复制标称案例。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62252; nikon-p7-us; nikon-p7-global; nikon-p7-ca; gm-p7; gm-store |
| route | retail | 从实际专卖店收货交接点 开始，到合格完整套件顾客交接结束，并纳入后续验收和去向修正。包括收货、计数、外盒身份目检、储存、咨询、结账、全部失败零销售资源、支持及残余管理。GM 产品网页及实体店联系方式仅证明真实专卖经营者和实例；必须采集实际门店货架可售、到店购买（非线上配送自提、批发或照片冲印）、批次、所有权、保管、验收及场址记录。零售价或库存网页不是交易。排除消费者出行使用及仍有效 S 的消费者回收，后者另设消费者寿终系统；零售方造成的实际失败仍纳入。 | un-cpc-62252; gm-p7; gm-store |
| plant_gate | retail; support | 本有意限定路线要求全期间调查全部直接、共享、房东、租赁、临时、备用服务区域及开门、闭店、空闲、维护区间，证明不存在供暖、制冷、外购热冷、固定燃烧及含制冷剂设备。被动产品不能证明此事实。场址证明未知则不适用；仅省略证实不存在的来源。必要风扇、照明、信息设备及安防仍纳入。不得宣称 GM 已满足本路线。 |  |
| state_gate | retail; residual | 不强制常规开盒、光学台校准、气密试验或销售库存一次性清洁。实际供应商或零售 QA 申请采用 qa_service；完整已执行阶段物料清单及所需真实仪器进入该有边界作业，仅凭确切重叠证据移除单独计量本地资源。完整已开盒顾客退货可以是验收仍有效 S、待决定 O、转移 T 或实际零售失败 F；开盒、隔离、退款本身均不能决定。路线仅允许来源守恒且整源责任一致的完整套件。拆分、缺件、仅附件破坏须先有经审查组件来源清单和状态卡，不得按质量任意拆分 W。永久展示将同一 W/I 以 T 转入 demonstrator_asset；不记 F，也不记新采购。 |  |
| source_routing | retail; support; freight; residual | 每项原始来源、事件、阶段展开前固定唯一目的：ORIGINAL_I 进入原始 W/I，ASSET_SOURCE 进入资产 V，JOB_SOURCE 进入原始作业，PACKING_SOURCE 进入包装 V，SANITARY_SOURCE 进入使用场次，已含 TREATMENT_SOURCE 进入处理阶段。已含的原生载货、空载、怠速记录仅作 QA；仅真实剩余未含的收货后事件进入货运卡。每项实际活动以其自身匹配原生 B/D 和阶段 ID 恢复后才采用一次责任规则；不得遗漏事件或重复展开已含运输。不同供应商名称不能证明阶段互斥。 |  |
| paperless | retail; support | 仅允许完全电子小票、原厂盒交接，不添加手提袋、标签、二次包装，也不本地打印。须用实际收银配置、小票日志、物料采购库存和废物检查证明全期间均如此，含失败退货。未知则不完整。原厂套件包装仍属原始 W；外部运输纸箱为实际残余载体。不得在已允许有纸交易中默默遗漏纸、墨、打印机负担。 |  |
| ancillary | retail; support | 员工个人饮食通勤及无关冲印生产在本服务系统外；实际在岗零售卫生设施使用仍为 sanitary_service。这不豁免实际服务本零售路线的共享店铺地面、电力、行政、安防或任何真实来源阶段。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 套件保管咨询和验收交接 | required | 路线适用且实际存在；全部失败期间保留 | foreground_retail | Q |
| support | 建筑资产和真实支持作业 | required | 各具名源实际存在则纳入，完整证实不存在仅省略该源，未知不完整 | support | Q |
| freight | 原始入场责任及独立收货后运输 | conditional | 按实际完整路段原生证据；不存在须完整证明，未知不完整 | transport | Q |
| residual | 完整套件和运输纸箱残余管理 | conditional | 真实载体和作业发生则纳入，不存在须完整证明，未知不完整 | waste_management | Q |

### 过程：套件保管咨询和交接 (`retail`)

#### 输入

##### 产品流

###### 归零售 F 责任的供应商发运点原始完整被动中央调焦屋脊棱镜双筒望远镜原厂套件 (`failed_original_kit`)

供应商发运交接点的有形原始完整原厂套件来源当量，不是制造服务或过程；数量原生 W_s 包含其真实完整附件包装生产来源及已证明内含阶段。仅当前单一 F 原始来源进入此需表征产品输入。

- 选定流: 归零售 F 责任的供应商发运点原始完整被动中央调焦屋脊棱镜双筒望远镜原厂套件
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_F / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_goods`
- 来源: nikon-p7-us; nikon-p7-ca

###### 交流电 (`ac`)

使用点实测场址电力，含照明、风扇、收银及互斥本地支持；排除合同和资产维护已含的确切区间。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: E_h / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_energy`
- 来源:

#### 输出

##### 产品流

###### 完整全新被动中央调焦屋脊棱镜双筒望远镜套件的专卖店零售服务 (`retail_service`)

一件原始同配置完整套件对应的一次最终有效验收专卖店服务；商品是独立实物。

- 选定流: 完整全新被动中央调焦屋脊棱镜双筒望远镜套件的专卖店零售服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_goods`
- 来源: un-cpc-62252; nikon-p7-us; gm-p7

###### 实际交接的完整原厂盒装被动中央调焦屋脊棱镜双筒望远镜套件 (`intact_handover`)

按 original_ID/event_ID 计量的真实商品向顾客或供应商交接总量，独立记录最终接收方、目的及验收状态。此为不表征的保管附属流；该数量不产生新制造或服务 Q。

- 选定流: 实际交接的完整原厂盒装被动中央调焦屋脊棱镜双筒望远镜套件
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: H_intact / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_goods`
- 来源:

###### 实际交接的完整已开盒被动中央调焦屋脊棱镜双筒望远镜套件 (`opened_handover`)

按 original_ID/event_ID 计量的真实商品向顾客或供应商交接总量，独立记录最终接收方、目的及验收状态。此为不表征的保管附属流；该数量不产生新制造或服务 Q。

- 选定流: 实际交接的完整已开盒被动中央调焦屋脊棱镜双筒望远镜套件
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: H_opened / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_goods`
- 来源:

### 过程：建筑资产和支持作业 (`support`)

#### 输入

##### 产品流

###### 完整店铺建筑生命周期包 (`building_asset`)

完整已识别建筑，含围护结构、地面、布线、安装电表、灯具、通风风扇、卫生设施和固定消防设施；排除货架、柜台、信息设备、安防套装及日常运行电力。本路线不允许服务供暖或制冷设备。

- 选定流: 完整店铺建筑生命周期包
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: sum_a_in_building_asset(f_a_h) / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_assets`
- 来源:

###### 完整望远镜展示储存货架生命周期包 (`shelf_asset`)

单一实际型号完整货架，含饰面和固定件，排除建筑与商品；暴露量采用全部可用水平层面。

- 选定流: 完整望远镜展示储存货架生命周期包
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: sum_a_in_shelf_asset(f_a_h) / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_assets`
- 来源:

###### 完整零售收银柜台生命周期包 (`counter_asset`)

一件完整柜台，含饰面和配件；不重复收银电子设备或建筑。

- 选定流: 完整零售收银柜台生命周期包
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: sum_a_in_counter_asset(f_a_h) / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_assets`
- 来源:

###### 完整收银工作站生命周期包 (`pos_asset`)

一套实际集成计算机、显示器、扫描器工作站及完整电源、线缆物料清单；排除支付终端和小票打印机。

- 选定流: 完整收银工作站生命周期包
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: sum_a_in_pos_asset(f_a_h) / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_assets`
- 来源:

###### 完整电子支付终端生命周期包 (`terminal_asset`)

一套实际完整银行卡支付终端、电源及连接附件；后台支付处理单列。

- 选定流: 完整电子支付终端生命周期包
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: sum_a_in_terminal_asset(f_a_h) / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_assets`
- 来源:

###### 完整本地网络路由器生命周期包 (`router_asset`)

一套实际路由器、电源和本地线缆，排除运营商远端网络设备。

- 选定流: 完整本地网络路由器生命周期包
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: sum_a_in_router_asset(f_a_h) / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_assets`
- 来源:

###### 完整本地摄像报警录像系统生命周期包 (`security_asset`)

一套有边界的实际安装系统，含全部摄像机、录像机、磁盘、传感器、电源和布线。远端安防监控单列；系统不存在须有完整证据。

- 选定流: 完整本地摄像报警录像系统生命周期包
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: sum_a_in_security_asset(f_a_h) / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_assets`
- 来源:

###### 完整零售行政工作站生命周期包 (`admin_pc_asset`)

一套实际办公计算机、显示器和外设；若确实共用收银工作站，须沿用原始 asset_ID 和互斥暴露量，不得另计一次采购。

- 选定流: 完整零售行政工作站生命周期包
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: sum_a_in_admin_pc_asset(f_a_h) / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_assets`
- 来源:

###### 完整永久被动中央调焦屋脊棱镜双筒望远镜展示样机生命周期包 (`demonstrator_asset`)

从销售库存转为永久重复展示的同一原始套件，从实际首次该用途起计，含移除原包装去向；不得既记 F 又另记制造。其后续再售不在本路线内。

- 选定流: 完整永久被动中央调焦屋脊棱镜双筒望远镜展示样机生命周期包
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: sum_a_in_demonstrator_asset(f_a_h) / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_assets`
- 来源:

###### 固定互联网连接服务 (`network_service`)

一个已识别实际连接区间，含远端网络资本和能源，排除本地路由器及电力。

- 选定流: 固定互联网连接服务
- 流属性/单位: 时间 / h
- 数量规则: H_network_h / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_jobs`
- 来源:

###### 电子支付授权尝试处理服务 (`payment_service`)

实际原始唯一授权尝试，含失败及冲正尝试；排除本地终端与本地能源。

- 选定流: 电子支付授权尝试处理服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_payment_h / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_jobs`
- 来源:

###### 零售会计及行政处理服务 (`admin_service`)

实际执行处理小时及单独恢复的真实预留待机阶段；排除本地工作站与场址电力。

- 选定流: 零售会计及行政处理服务
- 流属性/单位: 时间 / h
- 数量规则: H_admin_h / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_jobs`
- 来源:

###### 远端报警监控服务 (`monitor_service`)

实际监控连接小时，含空闲闭店时段及运营商远端资产和能源；排除已安装本地摄像报警套装。

- 选定流: 远端报警监控服务
- 流属性/单位: 时间 / h
- 数量规则: H_monitor_h / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_jobs`
- 来源:

###### 完整预留表面店铺清洁作业服务 (`cleaning_service`)

一个实际原始合同清洁作业，具有固定预留表面图及完整执行中止阶段、材料、工具、水、废水、运输和处理。这是以证据为门槛的前瞻合同，并不宣称已有供应商。

- 选定流: 完整预留表面店铺清洁作业服务
- 流属性/单位: 面积 / m2
- 数量规则: A_cleaning_h / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_jobs`
- 来源:

###### 完整卫生设施使用场次服务 (`sanitary_service`)

一次实际员工或顾客卫生设施使用场次；独立恢复该次用水、皂液、纸、设施运行、污水及废物阶段；排除已分配建筑卫生设施制造。 仅按来源阶段 ID 排除建筑 V 已含的确切设施制造维护末端阶段；实际卫生设施运行仍计一次，场址电力区间须确切分区。

- 选定流: 完整卫生设施使用场次服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_sanitary_h / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_jobs`
- 来源:

###### 原始光学缺陷评估申请服务 (`qa_service`)

从首次申请或资源预留起计的实际申请作业；保留全部尝试、失败取消的已耗预留资源和实际光学检验阶段。不得仅凭望远镜精度指标假定校准标准或仪器。

- 选定流: 原始光学缺陷评估申请服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_qa_h / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_jobs`
- 来源:

###### 含原附胶带标签的完整瓦楞运输纸箱 (`delivery_carton_source`)

商品 W/I 包装范围外的一件真实同质完整原始运输箱来源；保留实际完整物料清单及数量原生提供方。首次拆箱来源责任独立于当前废物千克。

- 选定流: 含原附胶带标签的完整瓦楞运输纸箱
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: G_carton_h / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_carton`
- 来源:

###### 完整经校准门店托运货物及发运盘点称量秤生命周期包 (`weighing_scale_asset`)

一套实际完整常规发运盘点秤，含秤台显示器电源；校准维护资源归其真实生命周期，不隐藏于远端 QA。提供方所有秤仍在提供方来源内，并有确切重叠证明。

- 选定流: 完整经校准门店托运货物及发运盘点称量秤生命周期包
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: sum_a_in_weighing_scale_asset(f_a_h) / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_assets`
- 来源:

###### 完整钢制卷尺生命周期包 (`geometry_tape_asset`)

一件实际完整长度测量器具，用于常规箱腔地面货架柜台测绘；一个有身份实物卷尺含完整盒尺锁物料清单及真实全历史设备小时暴露量。不得以目录几何替代实测。

- 选定流: 完整钢制卷尺生命周期包
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: sum_a_in_geometry_tape_asset(f_a_h) / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_assets`
- 来源:

###### 完整便携交流功率计生命周期包 (`power_meter_asset`)

仅 POWER 模式实际使用时计一件真实便携功率计；证明实际型号完整物料清单来源范围，不重复建筑已含安装电表。真正独立仅研究仪器遵守前瞻用途门槛。

- 选定流: 完整便携交流功率计生命周期包
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: sum_a_in_power_meter_asset(f_a_h) / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_assets`
- 来源:

### 过程：原始入场及独立收货后运输 (`freight`)

#### 输入

##### 产品流

###### 公路货运，实际载货移动 (`loaded_freight`)

仅纳入收货后真实未被其他来源包含的零售、逆向、失败及废物运输；原始入场、资产、作业、包装及处理已含运输先进入其所属来源向量。

- 选定流: 公路货运，实际载货移动
- 流属性/单位: 运输活动 / t*km
- 数量规则: T_loaded_h / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_transport`
- 来源:

###### 公路货运，实际空载移动 (`empty_freight`)

仅纳入收货后真实未被其他来源包含的零售、逆向、失败及废物运输；原始入场、资产、作业、包装及处理已含运输先进入其所属来源向量。

- 选定流: 公路货运，实际空载移动
- 流属性/单位: 运输活动 / vehicle*km
- 数量规则: T_empty_h / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_transport`
- 来源:

###### 公路货运，有动力静止怠速 (`idle_freight`)

仅纳入收货后真实未被其他来源包含的零售、逆向、失败及废物运输；原始入场、资产、作业、包装及处理已含运输先进入其所属来源向量。

- 选定流: 公路货运，有动力静止怠速
- 流属性/单位: 运输活动 / vehicle*h
- 数量规则: T_idle_h / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_transport`
- 来源:

###### 分配至失败套件的原始独立入场载货公路运输 (`inbound_loaded`)

实际独立原始入场原生活动，先经来源、托运批、原始责任分配，再单一选择 F；排除 W 已含阶段。T 转移原始向量，S 从 RETAIL 排除，O 保持待定。

- 选定流: 分配至失败套件的原始独立入场载货公路运输
- 流属性/单位: 运输活动 / t*km
- 数量规则: I_loaded_F / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_transport`
- 来源:

###### 分配至失败套件的原始独立入场空载公路运输 (`inbound_empty`)

实际独立原始入场原生活动，先经来源、托运批、原始责任分配，再单一选择 F；排除 W 已含阶段。T 转移原始向量，S 从 RETAIL 排除，O 保持待定。

- 选定流: 分配至失败套件的原始独立入场空载公路运输
- 流属性/单位: 运输活动 / vehicle*km
- 数量规则: I_empty_F / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_transport`
- 来源:

###### 分配至失败套件的原始独立入场有动力静止公路运输 (`inbound_idle`)

实际独立原始入场原生活动，先经来源、托运批、原始责任分配，再单一选择 F；排除 W 已含阶段。T 转移原始向量，S 从 RETAIL 排除，O 保持待定。

- 选定流: 分配至失败套件的原始独立入场有动力静止公路运输
- 流属性/单位: 运输活动 / vehicle*h
- 数量规则: I_idle_F / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_transport`
- 来源:

###### 分配至失败套件的原始独立收货转移装卸服务 (`inbound_handling`)

实际原始独立初始转移装卸执行 h，匹配自身原生提供方阶段，然后一次归 F；同址人工装卸保留资源而不捏造公路行程。即使执行 h 零，确切待机资源仍作为附加来源向量。

- 选定流: 分配至失败套件的原始独立收货转移装卸服务
- 流属性/单位: 时间 / h
- 数量规则: I_handling_F / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_transport`
- 来源:

### 过程：完整套件和纸箱残余管理 (`residual`)

#### 输入

##### 产品流

###### 废弃完整被动中央调焦屋脊棱镜双筒望远镜套件，实际完整载体的完整处理服务 (`kit_treatment`)

实际已完成完整处理的同状态唯一接收方处理前独立称重入场千克；不是发运千克、仅签收或部分处理。确切合同已含运输不得再次展开。

- 选定流: 废弃完整被动中央调焦屋脊棱镜双筒望远镜套件，实际完整载体的完整处理服务
- 流属性/单位: 质量 / kg
- 数量规则: U_kit_h / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_waste`
- 来源:

###### 废弃完整被动中央调焦屋脊棱镜双筒望远镜套件，实际完整载体的实际装卸及部分处理 (`kit_partial`)

实际执行的同载体装卸或部分处理小时，另恢复真实待机资源；保留拒收退回尝试，不赋予完整处理产出。

- 选定流: 废弃完整被动中央调焦屋脊棱镜双筒望远镜套件，实际完整载体的实际装卸及部分处理
- 流属性/单位: 时间 / h
- 数量规则: P_kit_h / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_waste`
- 来源:

###### 废弃瓦楞运输纸箱，实际状态的完整处理服务 (`carton_treatment`)

实际已完成完整处理的同状态唯一接收方处理前独立称重入场千克；不是发运千克、仅签收或部分处理。确切合同已含运输不得再次展开。

- 选定流: 废弃瓦楞运输纸箱，实际状态的完整处理服务
- 流属性/单位: 质量 / kg
- 数量规则: U_carton_h / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_waste`
- 来源:

###### 废弃瓦楞运输纸箱，实际状态的实际装卸及部分处理 (`carton_partial`)

实际执行的同载体装卸或部分处理小时，另恢复真实待机资源；保留拒收退回尝试，不赋予完整处理产出。

- 选定流: 废弃瓦楞运输纸箱，实际状态的实际装卸及部分处理
- 流属性/单位: 时间 / h
- 数量规则: P_carton_h / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_waste`
- 来源:

#### 输出

##### 废物流

###### 废弃完整被动中央调焦屋脊棱镜双筒望远镜套件，实际完整载体 (`kit_waste`)

实际净发运载体千克；报废是商品转为留存废物的内部状态变化，并非又一次出库。签收必须匹配完整实际成分和状态；开盒或退货不得自动视为废物。

- 选定流: 废弃完整被动中央调焦屋脊棱镜双筒望远镜套件，实际完整载体
- 流属性/单位: 质量 / kg
- 数量规则: D_kit_h / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_waste`
- 来源:

###### 废弃瓦楞运输纸箱，实际状态 (`carton_waste`)

实际净发运载体千克；报废是商品转为留存废物的内部状态变化，并非又一次出库。签收必须匹配完整实际成分和状态；开盒或退货不得自动视为废物。

- 选定流: 废弃瓦楞运输纸箱，实际状态
- 流属性/单位: 质量 / kg
- 数量规则: D_carton_h / Q
- 数值来源模式: 前景记录 (`foreground_record`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 采集记录 (`collected_record`)
- 采集协议: `cp_waste`
- 来源:

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| goods | failed_original_kit; retail_service | 预先固定同 SKU、地区、物料清单收货池 h 及失败零销售子池；不得删除零销售池。每个原始 s 仅保留一个当前 S/F/T/O 责任及完整原始 W_s=(1/D_W_s)*B_W_s，D_W_s 为实际整件数量参考。W 只含实际原厂套件和其已含入场阶段。独立 I_s=sum 实际模式或装卸活动*B_I/D_I，不得用件数/tkm；或采用有证明的同原始已展开原始向量。W 已含 I 与独立 I 互斥。RETAIL 经 failed_original_kit 和原始入场展开纳入 sum_F(W_s+I_s)；成功 S 排除，T 随明确继续责任方，O 仍未分配。下游另设 GOODS 系统可加入一次 S，但这不是增量 RETAIL 完整性的条件。每个完整来源只选择一次，已选择向量不得再乘 N_F。确认丢失或实际牺牲整套失败成为 F 并记录实际去向；丢失不自动成为废物。 |  |
| pool | retail | Q 为 h 中当前完整套件服务验收最终有效的不同 original_ID 数。真实验收撤销以当前状态移除该 ID，不再次扣减；仅财务调整且验收仍有效则保留 Q。实物保管独立。迟到退货或去向修正替换原池 Q、全部分子版本及下游披露，不把旧资源再次分配到再售池；同一原始物仅一个最终服务。完全 Q=0 的池保留原始向量且不可归一化，只能加入预先固定同配置采集池；不得删除或任意新分母。 |  |
| native | support; residual; freight | 每个实际同身份来源 m 保留原始交换向量 B_m、独立证明的正原生 D_m 及真实单位、实际同来源活动 n_m、全部阶段物料清单状态。恢复 V_m=n_m*B_m/D_m；归一化 z_m 的单位为交换单位/原生单位，原始 B 的单位为交换单位。有证明的确切最终责任原始 x 保留实际数量、来源范围、责任方、池、版本、阶段及已应用层证明，仅跳过已证明层。分区 B_job_all=B_job_unassigned+sum_all_h(B_job_exact_h)；目标 V_job_h=(q_job_h/D_job)*B_job_unassigned+B_job_exact_h，D_job 是独立全责任方原生分母，不是目标加共享件数。同一范围不得同时属于两个分区。不得对已确切归属资源再次施加整作业比例。这些前瞻方法不宣称已有供应商。 泛化 q_job_h/D_job 来源分配仅适用网络支付监控清洁卫生 QA 作业。行政、原始初始装卸、部分处理的执行非执行阶段改用 source_stage_extents/shared_stage_execution，在这些范围替代泛化公式；完整处理采用 completed_pre_layers。 |  |
| assets | support | 每个 a 为独立识别的实际1件物体及同质完整型号、物料清单、范围。V_a=(1/D_man_a)*B_man_a + sum 实际独立安装维护货运退役事件活动*自身 B_event/D_event，或互斥采用一份经核实完整生命周期包。单物事件不得再除制造商 D；排除日常运行及单列包阶段。f_a_h=actual_e_a_h/expected_L_a，累计预期比例<=1。L 与 e 使用同一物体单位：建筑实测可用地面面积*h，货架全部层面实际可用水平面积*h，柜台实际可用台面面积*h，设备实际可用物理设备*h（秒/3600 一次）。固定地面几何排除空洞墙体；共享通道按冻结互斥受益方预留货架面积*time 图分配，含未用失败预留，不用商品价值。设备活跃物理区间按实测任务行处理秒分区一次；空闲闭店物理区间按预先冻结全受益方设备容量*h 预留图分配。并发申请或通道不得创造额外设备小时。正共享来源必须具有已知有限正全受益方同单位驱动量。直接专用来源省略不存在比例；未知则不完整。OPERATIONAL_CORRECTION 与 FINAL_RETIREMENT 为互斥模式。运行期间以 new_f_a_h=new_e_a_h/new_expected_L_a 修正每个旧历史池，分母采用同单位且独立有依据的更新预期总寿命，不能采用截至目前历史暴露量；保留 old_e_a_h、old_expected_L_a、new_e_a_h、new_expected_L_a、old_f_a_h、new_f_a_h、old_V_a、new_V_a 及原始 old_pool_Q。要求预期寿命有限正且 sum_all_history(new_f_a_h)<=1；预期寿命短于已覆盖观测暴露量则不一致不完整，不得截零或强制归一化。只有独立证明真实最终退役且全部受益方寿命覆盖完整后，才采用 new_f_a_h=all_history_e_a_h/sum_all_h(all_history_e_a_h)，最终实际暴露分母须完整正值。两模式均以 delta_h=new_f_a_h*new_V_a-old_f_a_h*old_V_a 替换全部历史分子，随后采用原始 old_pool_Q；不得在中期将全部制造分配至截至目前历史。调查暴露量不明残差，不得分配至退役 h 或重启制造。展示样机原包装及全部原始 W/I 随相同比例；后续再售排除。 每卡 sum_a_in_ROW 仅含本卡同质型号物料清单范围的实际独立识别实物，不含其他资产卡或异型号。设备可用时间包含观测闭店断电待机区间；固定图先分区单一完整可用时间线，再用一次 e/L。 建筑末端事件按接收方实际收到的拆除材料载体及其真实材料状态处理提供方原生 D 计量，不在接收方计完整建筑件数。完整支持作业内实际使用的场址本地来源区间资产，要么是确切排除重叠，要么仍是真实计入来源部分；分区由来源ID时间物料清单守恒证明，而非不同发票。 |  |
| jobs | support | 网络来源小时将单一实际物理连接时间线分为互斥活跃和空闲区间；各活跃完整区间向量及其物理 h 按全部实际受益方实测报文字节比例分配，各空闲完整区间向量及 h 按冻结预留连接容量*h 比例分配。提供方固定资本能源归同一区间，不能另计连接小时。远端监控连接 h 及完整向量采用实际服务视场地面并集面积*h 的固定实测图，在全部受益方含闭店失败预留间分区一次；重叠摄像通道不得重复并集面积或物理连接 h。保留拍摄前原始用途面积图；后续存储销售不得改写原拍摄责任。不得相加字节、面积*h 或容量*h 驱动量。支付 q 采用实际唯一尝试，按实测购物篮行处理秒分区；保留失败冲正，同行共享比例之和为1。行政执行小时及全部非执行范围仅采用 source_stage_extents/shared_stage_execution；真实共享层和零执行待机绝不采用泛化执行 q_job/D_job。QA 原生 D 从首次申请预留起计全责任方原始申请；重试是子阶段，q 含实际直接申请及按申请前预留仪器处理秒分区的共享申请。零成功结果仍保留实际资源。清洁原生 D 是预订时实际正原合同预留 m2，q 是冻结全受益方互斥目标预留 m2；已完成面积仅作 QA，保留中止、出行、准备的实际阶段。卫生原生 D 依 sanitary_occasion 计唯一实际 accesser_ID/occasion_ID；强制固定连续在场会话、独立实测使用起止、冻结互斥用途单元及完整正闭合分母，不得后选到店或班次窗口。建筑卫生设施制造、匹配维护及末端阶段按确切原始来源 stage_ID 保留在建筑 V；卫生场次仅排除已证明重复的这些生命周期范围。真实设施运行、水皂纸污水工具及场次货运处理仍以自身原生 B/D 恢复进完整场次向量；确切本地运行电力阶段电表区间互斥保留在场址 ac 或卫生向量，不得泛化遗漏或重复计量。实际完整合同须列全部组成来源、阶段、载体 ID，并排除每项本地已计阶段；合同范围不完整则不得完成，不得假定零或使用未计量泛化包。 |  |
| transport | freight | 每个实际路段 j 用实测载荷千克和路线千米：载货 tkm=sum(m_c_j/1000*d_j)。记录真实车辆法规及运行载荷能力与校准皮重；仅实际容量证明质量为约束基准时适用本路线。空载 vehiclekm=sum d_empty_j，受益方比例为冻结因果预留载荷 kg*d_empty_j / 全部该类 kg*km，含失败未用预留；有动力静止 vehicleh=sum seconds_idle_j/3600，比例为冻结预留载荷 kg*idle_h / 全部受益方 kg*h。载荷零不能抹去真实空载怠速活动。在 SOURCE→CONSIGNMENT→EVENT→FINAL_OWNER 各剩余层使用本层完整同模式载货实际 kg*km、空载冻结 kg*km 或怠速 kg*h 图、有限正分母及确切来源事件阶段范围。已分配托运批数量保留真实原已分配量，不是整来源省略比例；仅跳过已证明层。供应商 B/D 匹配实际 tkm、vehiclekm 或 vehicleh 以及所见空载怠速范围。体积约束运输不在本质量约束路线内，使用前须审查方法。独立入场先恢复 I 再选原始 S/F/T/O；资产、作业、包装、卫生、处理先归所属来源再用固定责任；独立货运保留历史实际零售责任，不被后续 S/F/T/O 改写。 |  |
| waste | residual | 直接实测发运 D 和实际退回总量 R 是独立实物托运批载体交接点；直接千克不得再乘库存比例。仅共享实物发运载体数量采用互斥同状态来源责任称重千克图一次；该发运图绝不分配部分非执行资源或完整处理强度，后者仅采用 shared_stage_execution/source_stage_extents/completed_pre_layers。完整处理 U 是具有匹配合同阶段完成证明的唯一实际同状态接收方处理前净千克，排除拒收、退回、部分处理；完整处理服务已含末端排放和次生残余，不重复为前景载体。实际执行装卸小时 P 用自身实际事件 B/D，并经 native 规则保留全部真实预留待机确切资源，即使 P=0。发运退回总库存记录仅作 QA，不是 U。状态改变拆解套件或不允许的混合纸流须先有匹配实际经审查卡及供应商，才可完成；不得对仅签收采用完整处理因子。不自动给避免产品或回收信用。 |  |
| carton_source | delivery_carton_source; carton_waste; carton_treatment; carton_partial | 每个独立识别完整原始纸箱 c 采用实际1件及完整纸板胶带标签胶黏剂物料清单，核实其在原商品 W/I 范围之外；否则仅保留确切已含来源作 QA，不增加本输入。责任分配前恢复 V_c=(1/D_carton_count)*B_carton 加实际独立原箱入场事件*自身 B/D。在原始首次零售拆箱或互斥拆箱前确认损失时，依实际实测箱腔及冻结完整全受益方包装前预留图计算 f_c_h=reserved_internal_volume_c_h/all_reserved_internal_volume_c，含已分给原受益方的未用空间。直接专用原始省略不存在比例；正共享来源须完整有限正 m3 分母及独立实测商品箱体几何。G_carton_h=sum 新首次承担来源实际1件*f_c_h；旧复用箱不重复制造入场。未用转移退回来源保留原未分配或当前责任历史。修正替换全部历史来源责任。废物发运千克及完整处理 PRE 入场千克为单独实测当前载体；废弃复用不二次制造。接收方签署完整状态验收须含附着胶带标签，否则路线不完整。 |  |
| sanitary_occasion | sanitary_service | 一个原生场次是一个有身份使用者在 occasion_start_s 实际跨入卫生设施入口，至同一使用者在 occasion_end_s 最终离开；独立观测两时点及全部实际阶段，最终离开后再跨入为新场次，状态修正不创造场次。唯一固定用途窗口为同一使用者连续实物在场会话：session_start_s 为实际门店进入，session_end_s 为下一次实际门店离开；任何离开结束会话，重入形成新会话，与员工顾客角色或班次到店标签无关。每个 occasion_ID 仅归一个包含其全部使用的 presence_session_ID，保留实际 accesser_role；建模者不能另选窗口。每个在场区间开始前冻结互斥 purpose_cell_ID 起止、责任方、池、预留记录，覆盖该会话区间；已声明空闲失败取消预留单元保留原责任，无关用途明确记 OTHER。延长须在该区间开始前冻结，不能看销售后补选。独立实测最终会话结束仅截去未经过单元，全部已经过单元保留。purpose_seconds_h=sum 归 h 的已经过实际单元秒；all_purpose_seconds=sum 全部责任方已经过单元秒=session_end_s-session_start_s>0，禁止重叠缺口并独立定时闭合。整场实际1件来源仅按 purpose_seconds_h/all_purpose_seconds 分一次；完整会话单一责任直接专用时省略不存在共享比例。全部实际用途含 OTHER 的 sum_h 比例=1；不得将整个人时复制至每个 SKU。进入离开记录缺失、事后用途图、缺口、无责任用途或范围未知则场次不完整，不是零。此来源用途分配不使失败到店成为合格服务 Q。 用途单元描述预留零售非零售受益目的，不能以卫生来源自身为受益目的，不形成自分配循环。 |  |
| source_stage_extents | admin_service; inbound_handling; kit_partial; carton_partial | 每个原始行政、初始转移装卸或部分处理来源，先将互斥 stage_extent_ID 分成 PERFORMED_EXECUTION 与 NONPROCESSING_RESERVED 范围，各自保留 source_ID、版本、事件、状态、原生单位及原始实测 stage_n_m、stage_B_m、独立正 stage_D_m。每范围仅属一个模式；分配前以全部互斥阶段向量之和对账完整原始向量。按实际原生单位恢复 V_stage_m=stage_n_m*stage_B_m/stage_D_m，或采用有证明的实际已分配原始 x_stage_m，附确切来源范围、责任、池、版本、applied_layers；不能将整来源 B 直接省略比例。PERFORMED_EXECUTION 采用 shared_stage_execution。NONPROCESSING_RESERVED 是真实实测预留待机准备资源，含实际取消资源；未用预订本身不创造资源。执行 h=0 时仍可有真实正来源。各剩余 SOURCE→JOB_OR_CONSIGNMENT→CARRIER→FINAL_OWNER 层，按 frozen_stage_requested_seconds_target_layer/frozen_stage_requested_seconds_all_layer 分配已恢复实际非执行向量，采用全部直接共享责任方在预留前冻结的同阶段申请处理容量秒图，含失败取消未用申请。各分母须独立完整有限正；申请容量只是分配驱动量，不是原生 stage_n_m 或提供方 stage_D_m。有证明确切最终责任原始向量仅跳过已证明施加层；直接专用来源省略不存在比例。范围图原生单位未知则不完整。V_nonprocess_h=sum 已一次归属实际非执行向量，完全绕过泛化 q_job/D_job 执行小时公式，在 Q 前加入原始量，不除执行小时，也不再乘 q_job/D_job 或 P_h。行政保留历史实际零售责任；初始装卸先进入原始 I_s 再单一选择原始 F 一次；处理待机保留实际原始载体作业责任，独立于后续已完成 U。真实货运资产先以自身物理方法归原始阶段，已有确切最终责任后不得再用泛化申请秒分配。 保留原始字段视图为这些同一来源范围的别名或 QA：handling_performed_seconds=sum 原始装卸执行阶段秒，handling_native_B/D 为同阶段提供方原件，handling_standby_vector 为同原始 NONPROCESSING_RESERVED 恢复向量，actual_performed_seconds/actual_standby_source 指同一部分阶段时间线来源 ID。performed_admin_seconds_h 为与 stage_execution_amount 对账的目标任务秒台账。这些视图绝非附加向量或第二次分配。 |  |
| shared_stage_execution | admin_service; inbound_handling; kit_partial; carton_partial | 本装卸部分处理路线仅允许各物理执行来源阶段具有独立观测的逐任务单载体顺序占用。每个完整互斥实际区间记录 stage_exec_start_s/end_s、时钟采样节奏缺口、task_interval_ID、载体责任池；无独立直接细分的同时混合载体处理不在此路线内，属不完整，不得按发运千克分配。各剩余 SOURCE→JOB_OR_CONSIGNMENT→CARRIER→FINAL_OWNER 层，exec_driver_all_layer 为该同来源阶段范围内全部真实受益任务的实际占用处理秒之和，含失败中止任务；exec_driver_target_layer 为其中互斥实际目标任务秒。要求无缺口不重叠区间覆盖，各责任目标单元合计等于独立定时整执行阶段秒，且每个正共享来源分母有限正。先恢复来源原生执行 h 及实际来源向量；仅乘仍需的 exec_driver_target_layer/exec_driver_all_layer，分配 h_stage_h 和 V_execution_h。实际直接确切起始 h 或原始向量保留真实原范围，仅跳过已证明施加层；跳过层的区间图仅作 QA。之后不再施加目标 h/来源 h 或载体质量比例。完全证实直接专用来源省略不存在共享比例。执行阶段秒零而资源正时不能强套此分母：须依 source_stage_extents 分类计量实际 NONPROCESSING_RESERVED 范围。H_admin_h 汇总目标行政执行 h；I_handling_F 仅在原始 I 恢复后从已归属初始装卸 h 选择原始 F；P_kit_h/P_carton_h 汇总该状态已归属实际部分装卸 h。来源和分母单位分开；准备待机不得冒充执行。完整处理 U 采用独立已完成 PRE 方法，不采用这些处理秒。 |  |
| completed_pre_layers | kit_treatment; carton_treatment | 完整处理提供方先识别原始 COMPLETE 阶段来源，以及具有完成证明且确实完整处理的互斥唯一原始 PRE_intake_ID、载体、状态部分。original_completed_PRE_kg 仅为这些唯一已完成原始部分在处理前独立称重的同状态质量，排除全部拒收退回未完及仅部分处理部分；接收方签收、发运千克、处理 h 均不能替代。各实际完整来源原生 n_m、正原生 D_m 及完整 B_m 匹配该确切完整阶段和已完成原始范围；真实其他阶段资源依 shared_stage_execution 和 source_stage_extents 单列保留。各剩余 SOURCE→CONSIGNMENT_OR_JOB→CARRIER→FINAL_OWNER 层，full_driver_all_layer=sum 该来源范围内全部唯一已完成原始部分实际 original_completed_PRE_kg，full_driver_target_layer 为其中互斥目标部分合计。先恢复原始实际原生向量，各剩余 full_driver_target_layer/full_driver_all_layer 仅用一次；保留实际已分配原生千克原始向量及其确切原始范围已施加层，跳过层的图仅作 QA。U_state_h 汇总这些一次归属的唯一已完成原始 PRE 千克。每个正共享来源须有完整有限正匹配分母；直接专用省略不存在比例。即使 U=0，失败部分待机资源仍在 COMPLETE 阶段外保留，不采用完整处理提供方强度。后续状态修正替换原始证据归属，不重计原始部分。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | retail_service; failed_original_kit; intact_handover; opened_handover | 原始套件保管验收来源台账 | pool_ID; pool_version; original_ID; SKU; UPC; serial_or_lot_ID; region; optical_construction; magnification; objective_diameter_mm; body_optical_coating_materials; kit_revision; accessory_instruction_packing_BOM; supplier_configuration_evidence; supplier_BOM; factory_pack_ID; component_source_ID; event_ID; event_time; event_class; intact_or_opened; sender; recipient; title_owner; acceptance_valid; acceptance_time; revocation_reason; S_F_T_O; opening_count; receipt_count; internal_in_count; internal_out_count; gross_customer_handover_count; customer_return_count; supplier_handover_count; supplier_return_count; condemnation_count; confirmed_missing_count; closing_goods_count; held_external_count; cohort_rule; B_W_s; D_W_s; contained_I_stage_ID; source_scope; source_version; original_I_ID; T_destination; full_kit_evidence; no_print_bag_evidence; plant_absence_evidence | 收货时依据同型号同地区供应商原件记录实际被动屋脊棱镜及中央调焦结构、倍率物镜直径、本体光学涂层材料、套件版本及完整附件说明书包装物料清单；读取同原始供应商套件、地区、物料清单，逐一计数有身份盒件；不常规开盒，保留序列批号及目检状态。按 (original_ID,event_ID) 记录每次真实移动，冻结来源范围整套门槛，独立记录当前验收；状态修正时重读原始记录。独立盘点实物期末量和外部保管快照，不从销售倒推。采集原厂物料清单及清单背景，不从加拿大附件或名义值推断。 由唯一事件一次导出 goods_state、service_q、N_F、H_intact、H_opened；原始数量不除 Q | 对象事件计数 Item(s)；时间戳 s；B_W_s 为各交换单位；D_W_s 为实际套件数量；ID 无量纲 | 每次收货移动决定及期初期末；迟到退货修订原始历史 | 完整所声明池，含失败空闲零销售及截止后修正 | 实际门店收货货架收银及顾客供应商具名转移交接点 | 每参考流 | 供应商签署原件、套件批次照片、验收移动对账、当前责任方及全部原始版本 |
| cp_energy | retail | ac | 计量区间电力台账 | meter_ID; boundary_ID; initial_kWh; final_kWh; reset_kWh; replacement_meter_ID; interval_start_s; interval_end_s; mean_W; delta_seconds; mode; submeter_in_parent; direct_E_h; shared_E_active; shared_E_idle; shared_E_fixed; active_task_seconds_h; all_active_task_seconds; reserved_floor_m2h_h; all_reserved_floor_m2h; exact_excluded_stage_ID; calibration_ID; clock_ID; gap_start; gap_end; uncertainty; electricity_provider_ID; supply_voltage; supply_region; B_ac_x; D_ac_MJ | 互斥采用 REGISTER 模式（终值减初值加有记录复位更换）或 POWER 模式 sum(mean_W*delta_seconds)/3600000 kWh；不得二次积分时长。追踪电表边界，仅在确切父表已含时扣除分表。优先直接测量；活跃设备共享池用任务秒，照明风扇空闲固定池用冻结互斥服务地面 m2*h。全父表 kWh 对账，含闭店失败期间。区间缺失则不完整。 将实际使用点电压地区供电范围匹配提供方原始 B_ac_x 及独立证明正原生 D_ac_MJ；不得从泛称交流电身份推断电网组合。 energy_attribution 分配产生原始 E_h MJ；1kWh=3.6MJ 一次；仅最终步骤归一化 | kWh；W；s；m2*h 驱动量；输出 MJ | 每个读数边界或经限定功率记录区间，以及每次复位更换 | 完整开门闭店空闲维护期间 | 实际店铺及共享服务区域电表拓扑 | 每参考流 | 校准电表时钟、拓扑图、原始读数及完整受益方对账 |
| cp_assets | support | building_asset; shelf_asset; counter_asset; pos_asset; terminal_asset; router_asset; security_asset; admin_pc_asset; demonstrator_asset; weighing_scale_asset; geometry_tape_asset; power_meter_asset | 实物全历史生命周期台账 | asset_ID; model; actual_count; full_BOM; object_scope; source_stage_ID; source_version; D_man_a; B_man_a; event_native_activity; event_native_unit; B_event; D_event; complete_package_mode; contained_stage_ID; physical_start_s; physical_end_s; installation_date; retirement_date; measured_geometry; usable_plane_ID; reserved_beneficiary_map; task_line_seconds; idle_reserved_capacity_h; actual_e_a_h; expected_L_a; all_history_e_a_h; old_f_a_h; new_f_a_h; old_V_a; new_V_a; owner_ID; pool_ID; old_pool_Q; correction_version; calibration_ID; demonstrator_original_ID; original_pack_fate; correction_mode; old_e_a_h; new_e_a_h; old_expected_L_a; new_expected_L_a; lifetime_basis_unit; final_retirement_evidence; complete_final_history_evidence | 逐一识别完整实物；审计完整物料清单及互斥生命周期阶段，制造采用原生数量 D，各独立事件采用自身原生活动 B/D。调查实际可用建筑货架柜台几何，含顶点空洞排除。记录单一物理设备时间线及完整受益方图，不重复并发通道。采集预期寿命证据和最终全历史实际暴露量；保留每个旧新分配向量及原池分母。展示样机从首次重复展示用途起计，原 W/I 和包装保留来源 ID。 记录互斥 correction_mode、旧新预期总寿命及历史暴露量，采用相同 lifetime_basis_unit；中期修正保留预期总寿命分母，最终实际暴露分母须有签署退役及独立完整最终历史。保留各原始 old_pool_Q，并替换旧新向量，不能新增制造。 asset_lifecycle 产生 f_a_h 和 V_a，随后原始 f_a_h*V_a；一次最终 Q 前替换全部旧历史 | 每物实际1件 Item(s)；m2；s；e/L 为 m2*h 或设备*h；事件原生单位；每个 B 为各交换单位 | 每个安装实物、实际区间事件、寿命物料清单修订及退役 | 实物全部历史，跨全部受益方及修正原池 | 具名实际建筑货架柜台信息安防及展示样机场址；实际本地托运批秤、卷尺和便携功率计 | 每参考流 | 实物照片物料清单、签署来源原生 D 阶段图、几何及校准时钟测绘证明、累计历史 |
| cp_jobs | support | network_service; payment_service; admin_service; monitor_service; cleaning_service; sanitary_service; qa_service | 分类型原始支持作业原生来源台账 | job_ID; service_type; original_request_ID; application_time; reservation_time; execution_start_s; execution_end_s; cancellation_time; child_attempt_ID; source_ID; source_scope; source_version; full_stage_BOM; constituent_state; n_m; B_m; D_m; native_unit; B_job_all; B_job_unassigned; B_job_exact_h; exact_owner_ID; applied_layers; direct_q_h; all_owner_original_count; active_bytes_h; all_active_bytes; reserved_connection_capacity_h; all_reserved_connection_capacity_h; basket_line_processing_seconds_h; all_basket_line_processing_seconds; performed_admin_seconds_h; all_performed_admin_seconds; requested_processing_seconds_h; all_requested_processing_seconds; reserved_QA_seconds_h; all_reserved_QA_seconds; contracted_reserved_m2_h; all_contracted_reserved_m2; completed_m2; accesser_ID; occasion_ID; presence_session_ID; purpose_seconds_h; all_purpose_seconds; exact_overlap_stage_ID; local_meter_ID; provider_remote_stage_ID; actual_carrier_fates; calibration_ID; clock_ID; absence_evidence; uncertainty; FOV_floor_m2h_h; all_FOV_floor_m2h; original_capture_map; n_shared_m; connection_ID; connection_start_s; connection_end_s; monitored_connection_start_s; monitored_connection_end_s; FOV_zone_geometry; FOV_start_s; FOV_end_s; packet_ID; packet_bytes; packet_time; packet_owner_line_ID; accesser_role; occasion_start_s; occasion_end_s; session_start_s; session_end_s; purpose_cell_ID; purpose_cell_start_s; purpose_cell_end_s; purpose_cell_owner; purpose_cell_pool; cell_frozen_at_s; cell_reservation_state; session_entry_evidence; session_exit_evidence; purpose_closure_residual_s; stage_extent_ID; stage_mode; stage_source_ID; stage_source_version; stage_event_ID; stage_state; stage_native_unit; stage_n_m; stage_B_m; stage_D_m; x_stage_m; stage_start_scope; stage_exact_owner_ID; stage_original_pool_ID; stage_applied_layers; stage_complete_partition_proof; frozen_stage_requested_seconds_target_layer; frozen_stage_requested_seconds_all_layer; stage_reservation_frozen_at_s; stage_requested_capacity_map; stage_exec_start_s; stage_exec_end_s; task_interval_ID; task_interval_start_s; task_interval_end_s; task_interval_carrier_ID; task_interval_owner_ID; task_interval_pool_ID; exec_driver_target_layer; exec_driver_all_layer; whole_stage_performed_seconds; exec_coverage_gap_start_s; exec_coverage_gap_end_s; exec_coverage_cadence_s; exec_clock_calibration_ID; sequential_occupancy_proof; stage_quantity_mode; stage_assigned_native_activity | 对每个真实原始作业采集合约申请、独立全责任方原生分母、原始阶段来源物料清单及实际执行取消待机状态。网络记录唯一连接物理起止及互斥活跃空闲区间图、原始 packet_ID 字节时间责任行、汇总对账及冻结空闲预留；监控记录独立定时连接区间及实测原始视场并集几何时间受益图；支付记录唯一尝试及购物篮行处理时钟；行政记录实际执行和单独真实预留资源；QA 在最早申请预留时冻结原始请求及全部子尝试；清洁记录原始正预订预留 m2 几何，独立于实作 m2；卫生独立记录实际唯一使用门槛进入最终离开，以及唯一包含其全部使用的连续在场会话门店进入下一次离开、实际角色、各区间前冻结全部用途单元；证明互斥无缺口单元秒闭合至独立定时整会话，含 OTHER 空闲失败预留；不得事后选窗或跨 SKU 重复场次。每个完整作业证明全部水材料废水工具货运处理原生来源或不存在，仅排除确切本地重叠。采集原始数据，不能以后选择分母。 对适用行政初始装卸部分处理，依 source_stage_extents/shared_stage_execution 读取相同原始互斥 PERFORMED_EXECUTION 与 NONPROCESSING_RESERVED 阶段台账；检查实际原生范围 B/D、已分配起始范围、各剩余层完整冻结预留图或独立定时顺序执行图及原始整阶段守恒。零执行不删除真实预留资源，也不创造完整处理产出。 support_jobs 产生原始 H_network_h、N_payment_h、H_admin_h、H_monitor_h、A_cleaning_h、N_sanitary_h、N_qa_h 及相容恢复 V_job_h；即使 q 零仍保留确切责任资源 | 连接执行 h；尝试申请场次 Item(s)；清洁预留 m2；字节、s、容量*h 为独立驱动量；来源原生单位；B 为各交换单位；视场 m2*h；stage_n_m 与 stage_D_m 各实际匹配原生单位；stage_B_m/x_stage_m 各交换单位；执行 s/h；预留和执行层驱动量分别为处理容量秒与实际占用秒 | 每个原始申请预留、连接区间、尝试、场次及来源阶段修正 | 完整实际提供方作业区间及全部责任方，含中止失败闭店零成功活动 | 实际店铺及具名远端提供方、清洁、QA 及卫生设施出入口 | 每参考流 | 实际完整来源合同范围、原生 D 全责任图、原始时钟计量阶段、不存在证据及提供方本地排除对账 |
| cp_transport | freight | loaded_freight; empty_freight; idle_freight; inbound_loaded; inbound_empty; inbound_idle; inbound_handling | 分模式原始公路路段台账 | source_ID; source_stage_ID; source_version; destination_owner; original_ID; consignment_ID; event_ID; carrier_ID; final_owner_ID; original_pool_ID; attribution_level; actual_assigned_activity; applied_layers; vehicle_ID; actual_allowable_payload_kg; calibrated_tare_kg; mode; segment_ID; route_km; payload_kg; empty_reserved_kg; idle_reserved_kg; idle_seconds; all_layer_loaded_kgkm; target_layer_loaded_kgkm; all_layer_empty_kgkm; target_layer_empty_kgkm; all_layer_idle_kgh; target_layer_idle_kgh; provider_B; provider_D; provider_native_unit; contained_stage_ID; W_contains_I; S_F_T_O; scale_ID; clock_ID; uncertainty; handling_performed_seconds; handling_standby_vector; handling_native_D; handling_native_B; stage_extent_ID; stage_mode; stage_source_ID; stage_source_version; stage_event_ID; stage_state; stage_native_unit; stage_n_m; stage_B_m; stage_D_m; x_stage_m; stage_start_scope; stage_exact_owner_ID; stage_original_pool_ID; stage_applied_layers; stage_complete_partition_proof; frozen_stage_requested_seconds_target_layer; frozen_stage_requested_seconds_all_layer; stage_reservation_frozen_at_s; stage_requested_capacity_map; stage_exec_start_s; stage_exec_end_s; task_interval_ID; task_interval_start_s; task_interval_end_s; task_interval_carrier_ID; task_interval_owner_ID; task_interval_pool_ID; exec_driver_target_layer; exec_driver_all_layer; whole_stage_performed_seconds; exec_coverage_gap_start_s; exec_coverage_gap_end_s; exec_coverage_cadence_s; exec_clock_calibration_ID; sequential_occupancy_proof; stage_quantity_mode; stage_assigned_native_activity | 读取实际行程路段及运行容量证明，以校准皮重独立称载荷托运批并追踪路线距离和有动力怠速时钟。出发前冻结全部因果空载怠速预留，含未用失败分配。每层来源托运批事件最终责任保留确切起始范围、实际已分配数量或整源量及实际仍需同模式图。已含阶段唯一归至原始 W/I、资产、作业、包装、卫生或处理来源，先用原生 B/D；已含记录仅保留 QA。 对适用行政初始装卸部分处理，依 source_stage_extents/shared_stage_execution 读取相同原始互斥 PERFORMED_EXECUTION 与 NONPROCESSING_RESERVED 阶段台账；检查实际原生范围 B/D、已分配起始范围、各剩余层完整冻结预留图或独立定时顺序执行图及原始整阶段守恒。零执行不删除真实预留资源，也不创造完整处理产出。 transport_activity 产生原始独立 T_loaded_h、T_empty_h、T_idle_h；原始独立 I 活动一次选择 F 得 I_loaded_F、I_empty_F、I_idle_F；其他已归属阶段保留其来源 V | kg；km；s；t*km；vehicle*km；vehicle*h；kg*km 和 kg*h 驱动量；提供方原生 D；每个 B 为各交换单位；装卸 h；stage_n_m 与 stage_D_m 各实际匹配原生单位；stage_B_m/x_stage_m 各交换单位；执行 s/h；预留和执行层驱动量分别为处理容量秒与实际占用秒 | 每个实际路段、预留修订、失败退回尝试及提供方来源修订 | 完整原始行程来源及至最终责任方的全部受益层 | 实际上游及收货后路线、具名货站门店接收交接点 | 每参考流 | 签署货单、容量皮重证明、校准秤时钟、路线日志、已应用层来源守恒 |
| cp_waste | residual | kit_waste; kit_treatment; kit_partial; carton_waste; carton_treatment; carton_partial | 分类型商品转废物及处理载体台账 | carrier_ID; original_ID; state; full_constituent_BOM; condemnation_event_ID; condemned_net_kg; opening_held_kg; closing_held_kg; dispatch_ID; dispatch_net_kg; return_ID; returned_net_kg; receiver_ID; PRE_intake_ID; PRE_net_kg; completion_ID; actual_fully_treated_net_kg; partial_stage_ID; actual_performed_seconds; actual_standby_source; source_owner_map_kg; independent_event_free_start_kg; independent_event_free_end_kg; event_free_portion_ID; event_free_start_s; event_free_end_s; additions_kg; sample_exits_kg; confirmed_missing_kg; gross_kg; tare_kg; calibration_ID; scale_ID; clock_ID; provider_B; provider_D; provider_native_unit; source_version; applied_layers; contained_transport_ID; acceptance_scope; rejection_reason; uncertainty; stage_extent_ID; stage_mode; stage_source_ID; stage_source_version; stage_event_ID; stage_state; stage_native_unit; stage_n_m; stage_B_m; stage_D_m; x_stage_m; stage_start_scope; stage_exact_owner_ID; stage_original_pool_ID; stage_applied_layers; stage_complete_partition_proof; frozen_stage_requested_seconds_target_layer; frozen_stage_requested_seconds_all_layer; stage_reservation_frozen_at_s; stage_requested_capacity_map; stage_exec_start_s; stage_exec_end_s; task_interval_ID; task_interval_start_s; task_interval_end_s; task_interval_carrier_ID; task_interval_owner_ID; task_interval_pool_ID; exec_driver_target_layer; exec_driver_all_layer; whole_stage_performed_seconds; exec_coverage_gap_start_s; exec_coverage_gap_end_s; exec_coverage_cadence_s; exec_clock_calibration_ID; sequential_occupancy_proof; original_completed_PRE_kg; original_complete_stage_ID; unique_completed_portion_ID; full_driver_target_layer; full_driver_all_layer; complete_source_native_extent; complete_source_native_unit; complete_source_B; complete_source_D; complete_applied_layers; complete_start_scope; stage_quantity_mode; stage_assigned_native_activity; complete_quantity_mode; complete_assigned_native_kg; complete_assigned_raw_vector; complete_exact_owner_ID; complete_original_pool_ID; complete_source_version | 每次实际发运及实物退回直接称毛重减实际皮重；另在处理前独立称同状态接收方 PRE 入场量，并对唯一部分取得完整处理证明。实际部分执行小时和实际预留资源原件单列。独立称期初期末库存、观测无事件同保留部分端点变化、实际添加和样品移出；不得从闭合倒推变化排放。套件保持含全部实际附件包装的完整载体；纸箱为完整实际瓦楞运输载体，含原附胶带标签且无外来混合物。仅真正共享实测来源采用互斥目标责任图，不重加权直接量。 对适用行政初始装卸部分处理，依 source_stage_extents/shared_stage_execution 读取相同原始互斥 PERFORMED_EXECUTION 与 NONPROCESSING_RESERVED 阶段台账；检查实际原生范围 B/D、已分配起始范围、各剩余层完整冻结预留图或独立定时顺序执行图及原始整阶段守恒。零执行不删除真实预留资源，也不创造完整处理产出。 对 COMPLETE 来源读取 completed_pre_layers 唯一实际原始 PRE 质量完成证明及互斥完整阶段原生来源，随后读取各剩余仅已完成 PRE 层图；不得采用发运质量或未完成部分。 waste_state 产生原始 D_kit_h、D_carton_h、U_kit_h、U_carton_h、P_kit_h、P_carton_h 及带符号实物残差；最终一次归一化 | 每实物载体状态交接点 为 kg；处理 s 和 h；提供方原生 D 与 B 各交换单位；ID 无量纲；stage_n_m 与 stage_D_m 各实际匹配原生单位；stage_B_m/x_stage_m 各交换单位；执行 s/h；预留和执行层驱动量分别为处理容量秒与实际占用秒 | 每次报废发运实物退回 PRE 入场处理阶段及独立盘点 | 完整载体历史，含拒收部分未定状态及截止留存库存 | 实际店铺留存废物交接点、每个承运方和接收处理交接点 | 每参考流 | 校准毛皮重时钟原件、签署完整状态验收及完整阶段凭证、独立库存来源对账 |
| cp_carton | support | delivery_carton_source | 完整原始运输纸箱来源及首次开箱台账 | carton_ID; original_factory_pack_ID; whole_BOM; actual_carton_count; outside_W_I_proof; source_ID; source_version; B_carton; D_carton_count; carton_inbound_activity; carton_inbound_native_unit; B_carton_inbound; D_carton_inbound; cavity_geometry; reserved_internal_volume_c_h; all_reserved_internal_volume_c; first_unpack_event_ID; pre_unpack_loss_ID; current_unused_count; transfer_count; return_count; reuse_event_ID; old_owner_map; new_owner_map; pool_ID; calibration_ID; uncertainty | 识别每个实际完整原始纸箱及完整附着材料状态；读取供应商数量原生来源和独立原箱入场自身 B/D，排除原套件已含包装。独立测箱腔及原始完整包装前容积预留图，一次计首次开箱或此前损失，追踪复用未用转移退回，并在修正时替换原始责任。 每参考流 | 完整原始纸箱 Item(s)；预留箱腔 m3；原入场原生活动；B 各交换单位 | 每个原箱收货开箱损失复用转移退回及来源修正 | 全部原纸箱历史及全部受益池 | 实际供应商收货拆箱及当前载体交接点 | 每参考流 | 供应商完整物料清单数量来源、校准几何、原冻结预留及来源守恒 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| goods_state | retail_service; failed_original_kit; intact_handover; opened_handover | 采用仅商品件数平衡：predicted_close=opening_count+receipt_count+internal_in_count+customer_return_count+supplier_return_count-gross_customer_handover_count-supplier_handover_count-internal_out_count-condemnation_count-confirmed_missing_count；residual_count=closing_goods_count-predicted_close（正为观测多余，负为观测短缺）。每次实际顾客交接，无论已验收或从未验收，均按 original_ID/event_ID 在 gross_customer_handover_count 计一次。供应商交接互斥；无移动状态编辑不创造事件。报废仅一次商品转留存废物；废物发运不再扣商品。匹配内部 ID 在汇总抵消。H_intact 和 H_opened 按实测完整套件状态汇总不同真实交接事件，含最终接收方责任方但不暗示验收。外部截止保管快照为 QA，并非期间产出。N_F 为当前单一 F 原始 s 数，每件原始实际1件；穷尽历史证明 N_F=0 则省略不存在来源及未定义 F 比例，未知则不完整。来源状态和原始 W/I 责任独立。 | cp_goods; opening_count; receipt_count; internal_in_count; customer_return_count; supplier_return_count; gross_customer_handover_count; supplier_handover_count; internal_out_count; condemnation_count; confirmed_missing_count; closing_goods_count; original_ID; event_ID; intact_or_opened; S_F_T_O; B_W_s; D_W_s; contained_I_stage_ID; T_destination | predicted_close; residual_count; H_intact; H_opened; N_F; W_s |  |
| service_q | retail_service | Q 为预先固定 h 中当前 acceptance_valid=true 且完整套件服务合格的不同 original_ID 数；保留实际事件历史及最新有效性，不再次扣撤销。同一原始物再售修订原记录；依 pool 替换全部旧分子分母版本。任何最终除法前 Q 必须有限正值；Q=0 保留原始向量并报告不可归一化。 | cp_goods; original_ID; pool_ID; pool_version; cohort_rule; acceptance_valid; acceptance_time; revocation_reason; full_kit_evidence | Q |  |
| energy_attribution | ac | 互斥电表模式产生 E_total_kWh。E_h=3.6*(direct_E_h+shared_E_active*active_task_seconds_h/all_active_task_seconds+shared_E_idle*reserved_floor_m2h_h/all_reserved_floor_m2h+shared_E_fixed*reserved_floor_m2h_h/all_reserved_floor_m2h)，其中 direct_E_h 和 shared_E_* 均为原始 kWh。先将实测父表分成互斥直接、活跃、空闲、固定同单位池，仅排除确切已含来源区间。比例计算前省略证实不存在的零共享项；每个正共享项须有有限正完整匹配驱动量。对账 sum_all_h 分配 kWh=实测父表减确切记录排除量，含失败空闲预留；未知则不完整。 | cp_energy; mode; initial_kWh; final_kWh; reset_kWh; mean_W; delta_seconds; direct_E_h; shared_E_active; shared_E_idle; shared_E_fixed; active_task_seconds_h; all_active_task_seconds; reserved_floor_m2h_h; all_reserved_floor_m2h; submeter_in_parent; exact_excluded_stage_ID | E_total_kWh; E_h |  |
| asset_lifecycle | building_asset; shelf_asset; counter_asset; pos_asset; terminal_asset; router_asset; security_asset; admin_pc_asset; demonstrator_asset; weighing_scale_asset; geometry_tape_asset; power_meter_asset | 逐个实际1件实物执行 assets。以每个独立事件自身原生范围 B/D 恢复 V_a，或互斥采用完整包；e_a_h 为固定实测几何时间或分区单设备时间线，L_a 单位相同。f_a_h=actual_e_a_h/expected_L_a；历史预期 f 合计<=1。OPERATIONAL_CORRECTION 采用每原始历史池 new_f_a_h=new_e_a_h/new_expected_L_a 及更新预期总寿命；保留旧新同单位暴露寿命、来源向量且累计合计<=1。仅 FINAL_RETIREMENT 使用完整最终全历史实际暴露比例。两者均替换全部历史分子 delta_h=new_f_a_h*new_V_a-old_f_a_h*old_V_a。保留真实旧新实物来源版本范围实际1件、原责任池 Q 及每个末端载体。实物退役直接净称重已排除移除组件；物料清单重建互斥，不二次扣减。实际维护退役资源运输保留于 V 并随相同全历史比例，不得全归退役期间。 描述性 e_a_h 与 L_a 分别指实际原始 actual_e_a_h 和 expected_L_a；公式保留这些字段名。退役时 new_f_a_h=all_history_e_a_h/sum_all_h(all_history_e_a_h)，每个旧历史池暴露量仅一次。 | cp_assets; asset_ID; actual_count; full_BOM; object_scope; B_man_a; D_man_a; event_native_activity; event_native_unit; B_event; D_event; complete_package_mode; contained_stage_ID; measured_geometry; usable_plane_ID; physical_start_s; physical_end_s; reserved_beneficiary_map; task_line_seconds; idle_reserved_capacity_h; actual_e_a_h; expected_L_a; all_history_e_a_h; old_f_a_h; new_f_a_h; old_V_a; new_V_a; owner_ID; pool_ID; old_pool_Q; correction_version; demonstrator_original_ID; original_pack_fate; correction_mode; old_e_a_h; new_e_a_h; old_expected_L_a; new_expected_L_a; lifetime_basis_unit; final_retirement_evidence; complete_final_history_evidence | V_a; f_a_h; delta_h; new_f_a_h; correction_mode |  |
| support_jobs | network_service; payment_service; admin_service; monitor_service; cleaning_service; sanitary_service; qa_service | 按服务类型专属图执行 jobs 和 native。H_network_h=sum 直接连接 h + sum 实际活跃区间 h*active_bytes_h/all_active_bytes + sum 实际空闲区间 h*reserved_connection_capacity_h/all_reserved_connection_capacity_h；活跃空闲物理区间互斥完整，固定阶段仍在各区间向量内。H_monitor_h=sum 实际物理监控区间 h*FOV_floor_m2h_h/all_FOV_floor_m2h，采用冻结原始服务并集图；直接专用已证明来源省略不存在共享比例。各原始区间来源向量原生 D 保持匹配该区间，不跨区间假定统一强度。N_payment_h=sum direct_q_h+n_shared_m*basket_line_processing_seconds_h/all_basket_line_processing_seconds。H_admin_h 及全部实际行政来源向量仅由 stage_execution_amount 和 stage_extent_restore 产生；不对其采用泛化执行小时 q_job/D_job。N_qa_h=sum direct_q_h+n_shared_m*reserved_QA_seconds_h/all_reserved_QA_seconds；独立 D_qa=all_owner_original_count。A_cleaning_h=contracted_reserved_m2_h，D_cleaning=all_contracted_reserved_m2，含未用取消预留。N_sanitary_h 仅由 sanitary_occasion_amount 按独立闭合固定连续在场会话及唯一实际场次产生，D 为独立全责任方原生场次。仅网络支付监控清洁卫生 QA 各原始来源依 native 分区 V_job_h=(q_job_h/D_job)*B_job_unassigned+B_job_exact_h；实际 n_m*B_m/D_m 恢复一次，货运资产先归来源再分配，即使 q_job_h=0 也保留确切责任资源。所有正 D 强制。证实不存在共享来源仅省略未定义比例；未知阻止完成。 各匹配原始来源服务类型中，direct_q_h 是实际目标直接原生活动，n_shared_m 是独立原始未分配共享原生范围；仅汇总该服务类型原始来源，不跨不同单位。n_m=全部责任方真实原始直接范围加 n_shared_m，独立于目标 q。每个来源原生 D 仍须独立证明并匹配原始向量。 | cp_jobs; service_type; job_ID; original_request_ID; child_attempt_ID; n_m; B_m; D_m; native_unit; B_job_all; B_job_unassigned; B_job_exact_h; exact_owner_ID; applied_layers; direct_q_h; all_owner_original_count; active_bytes_h; all_active_bytes; reserved_connection_capacity_h; all_reserved_connection_capacity_h; basket_line_processing_seconds_h; all_basket_line_processing_seconds; performed_admin_seconds_h; requested_processing_seconds_h; all_requested_processing_seconds; reserved_QA_seconds_h; all_reserved_QA_seconds; contracted_reserved_m2_h; all_contracted_reserved_m2; completed_m2; purpose_seconds_h; all_purpose_seconds; exact_overlap_stage_ID; actual_carrier_fates; absence_evidence; FOV_floor_m2h_h; all_FOV_floor_m2h; original_capture_map; n_shared_m; presence_session_ID; occasion_start_s; occasion_end_s; session_start_s; session_end_s; purpose_cell_ID; cell_frozen_at_s; purpose_closure_residual_s; V_execution_h; V_nonprocess_h | H_network_h; N_payment_h; H_admin_h; H_monitor_h; A_cleaning_h; N_sanitary_h; N_qa_h; V_job_h |  |
| transport_activity | loaded_freight; empty_freight; idle_freight; inbound_loaded; inbound_empty; inbound_idle; inbound_handling | 采用实际模式和各剩余 SOURCE→CONSIGNMENT→EVENT→FINAL_OWNER 层执行 transport。载货基量=payload_kg*route_km/1000 tkm；空载基量=route_km vehiclekm；有动力怠速基量=idle_seconds/3600 vehicleh。每剩余层仅按模式乘 target_layer_loaded_kgkm/all_layer_loaded_kgkm、target_layer_empty_kgkm/all_layer_empty_kgkm 或 target_layer_idle_kgh/all_layer_idle_kgh；实际已分配活动从自身起算且有已应用层证明。各来源向量以各自原生 provider_D 恢复；强制实际车辆资格及完整正驱动图。ORIGINAL_I 先归来源再单一选择原始 F 得 I_loaded_F、I_empty_F、I_idle_F；实际独立目标零售事件汇总 T_loaded_h、T_empty_h、T_idle_h。历史独立事件不得后乘 S/F/T/O。 原始独立执行装卸 h 向量仅采用 stage_execution_amount 的实际自身原生范围 B/D 及各剩余顺序任务秒层；handling_standby_vector 为 stage_extent_restore 下独立原始 NONPROCESSING_RESERVED 范围，须有实际确切直接或未分配冻结申请容量各层，即使执行 h=0。两者均先进入原始 I_s，再单一选择 F 一次。非执行资源不施加泛化执行 h 因子。不得遗漏真实人工初始转移或重复后续场址电表资产区间。 V_retail_transport_h 是一次归属真实独立 T_loaded_h/T_empty_h/T_idle_h 的匹配原生提供方展开，保留逐源 B/D，不假定统一平均提供方；原入场展开仅留在 I_s。 | cp_transport; mode; payload_kg; route_km; idle_seconds; empty_reserved_kg; idle_reserved_kg; actual_allowable_payload_kg; calibrated_tare_kg; all_layer_loaded_kgkm; target_layer_loaded_kgkm; all_layer_empty_kgkm; target_layer_empty_kgkm; all_layer_idle_kgh; target_layer_idle_kgh; source_ID; source_stage_ID; destination_owner; original_ID; consignment_ID; event_ID; final_owner_ID; original_pool_ID; attribution_level; actual_assigned_activity; applied_layers; provider_B; provider_D; provider_native_unit; contained_stage_ID; W_contains_I; S_F_T_O; handling_performed_seconds; handling_standby_vector; handling_native_D; handling_native_B; V_execution_h; V_nonprocess_h | T_loaded_h; T_empty_h; T_idle_h; I_loaded_F; I_empty_F; I_idle_F; I_s; I_handling_F; V_retail_transport_h |  |
| waste_state | kit_waste; kit_treatment; kit_partial; carton_waste; carton_treatment; carton_partial | 各套件纸箱状态留存预测千克=opening_held_kg+condemned_net_kg+returned_net_kg+additions_kg+(independent_event_free_end_kg-independent_event_free_start_kg)-dispatch_net_kg-sample_exits_kg-confirmed_missing_kg；带符号 residual_kg=closing_held_kg-预测千克，正为多余负为短缺。仅纳入具有身份时间校准的实际同保留部分无事件端点差，不能由库存倒推变化。D_state_h 为直接称量目标发运，或一次互斥共享状态分配；R 为全部真实退回供 QA；U_state_h 与 V_complete_h 仅依 completed_pre_amount 在每个剩余已完成原始 PRE 层产生，不得假定 D-R。P_state_h 与 V_execution_h 仅依 stage_execution_amount 在每剩余层采用实际顺序任务秒；actual_standby_source 是 stage_extent_restore 下原始 NONPROCESSING_RESERVED 来源范围，必须证明确切直接或具有各层冻结申请容量图的真实未分配来源，即使 P=0。source_owner_map_kg 仅作发运实物状态 QA，绝不作为部分装卸或待机资源驱动量。不扣凝结量或从残差推断排放。完整提供方末端阶段仅处理一次；载体状态未定或残差未解释阻止完整性。 | cp_waste; carrier_ID; state; full_constituent_BOM; opening_held_kg; closing_held_kg; condemned_net_kg; returned_net_kg; additions_kg; independent_event_free_start_kg; independent_event_free_end_kg; event_free_portion_ID; event_free_start_s; event_free_end_s; dispatch_net_kg; sample_exits_kg; confirmed_missing_kg; PRE_intake_ID; PRE_net_kg; actual_fully_treated_net_kg; completion_ID; actual_performed_seconds; actual_standby_source; source_owner_map_kg; provider_B; provider_D; provider_native_unit; applied_layers; contained_transport_ID; acceptance_scope; V_execution_h; V_nonprocess_h; V_complete_h; original_completed_PRE_kg; original_complete_stage_ID; unique_completed_portion_ID; full_driver_target_layer; full_driver_all_layer; complete_source_native_extent; complete_source_native_unit; complete_source_B; complete_source_D; complete_applied_layers; complete_start_scope | D_kit_h; D_carton_h; U_kit_h; U_carton_h; P_kit_h; P_carton_h; residual_kg |  |
| final_once | 所有清单行 | 全部最终原生卡数量将一次归属原始原生分子仅除有限正 Q 一次；retail_service=1 Item(s)。各确切相容交换属性单位 x 的表征 RETAIL 分子为实际供电 E_h*B_ac_x/D_ac_MJ + sum_current_F(W_s_x+I_s_x) + sum_assets(f_a_h*V_a_x) + sum_cartons(f_c_h*V_c_x) + sum_network_payment_monitor_cleaning_sanitary_QA(V_job_h_x) + V_retail_transport_h_x + sum_admin_partial(V_execution_h_x+V_nonprocess_h_x) + sum_complete_treatment(V_complete_h_x)，随后仅 /Q 一次。初始装卸执行非执行向量在 F 前已进入原始 I_s，不再作为行政部分处理加入。确切责任阶段向量已含在唯一对应来源结果中，不另作最终加项。阶段恢复采用自身原生范围 n*B/D 或已证明真实已分配原始 x；逐源真实 B/D 不能被目标活动来源总量替代。原生 H_admin_h/I_handling_F/P_state_h/U_state_h 卡是同一来源向量接口，不允许再对已归属向量乘 h/来源 h 或 U/来源 U。相加前证明完整原始阶段分区来源ID守恒及单位相容；不加不同单位或已归一化值。零 Q 保留全部原始来源修正，不归一化。仅 intact_handover/opened_handover 为不表征实物保管附属流；failed_original_kit 和真实废物处理仍表征。 | Q; E_h; N_F; W_s; I_s; f_a_h; V_a; delta_h; H_network_h; N_payment_h; H_admin_h; H_monitor_h; A_cleaning_h; N_sanitary_h; N_qa_h; V_job_h; T_loaded_h; T_empty_h; T_idle_h; I_loaded_F; I_empty_F; I_idle_F; H_intact; H_opened; D_kit_h; D_carton_h; U_kit_h; U_carton_h; P_kit_h; P_carton_h; G_carton_h; V_c; f_c_h; I_handling_F; B_ac_x; D_ac_MJ; V_execution_h; V_nonprocess_h; V_complete_h; V_retail_transport_h | 每参考流原生卡数量及完整相容表征交换向量 |  |
| carton_first_ownership | delivery_carton_source | 执行 carton_source：仅正共享原始来源计算 f_c_h=reserved_internal_volume_c_h/all_reserved_internal_volume_c；直接专用 f=1，不计算比例。V_c=(1/D_carton_count)*B_carton+sum carton_inbound_activity*B_carton_inbound/D_carton_inbound。G_carton_h=sum 新首次开箱或互斥开箱前丢失原箱 actual_carton_count*f_c_h，每原始实际1件。保留全部旧版本并替换旧来源贡献；强制完整原生单位及不变原始来源范围。 | cp_carton; actual_carton_count; outside_W_I_proof; B_carton; D_carton_count; carton_inbound_activity; B_carton_inbound; D_carton_inbound; reserved_internal_volume_c_h; all_reserved_internal_volume_c; first_unpack_event_ID; pre_unpack_loss_ID; old_owner_map; new_owner_map; pool_ID | f_c_h; V_c; G_carton_h |  |
| sanitary_occasion_amount | sanitary_service | 逐个原始真实场次实际1件，要求 occasion_start_s>=session_start_s 且 occasion_end_s<=session_end_s，起止时长独立实测为正并具有唯一包含 presence_session_ID。elapsed_cell_s=max(0,min(purpose_cell_end_s,session_end_s)-max(purpose_cell_start_s,session_start_s)) 仅截未经过的预冻结预留，不改写已经过用途。all_purpose_seconds=sum_all_cells(elapsed_cell_s)=session_end_s-session_start_s；purpose_closure_residual_s=sum_all_cells(elapsed_cell_s)-(session_end_s-session_start_s)=0，并另证不重叠无缺口。purpose_seconds_h=sum_h_cells(elapsed_cell_s)。N_sanitary_h=sum 直接原始实际1件 + sum 共享原始实际1件*purpose_seconds_h/all_purpose_seconds；独立原生 D 计全部真实原始场次，不是目标比例。先恢复每完整原始场次真实 n_m*B_m/D_m，再仅采用该原始冻结比例；确切最终责任阶段资源仅跳过已证明施加比例，不得再次对整场次乘比例。证明缺失则不完整。 | cp_jobs; accesser_ID; occasion_ID; accesser_role; presence_session_ID; occasion_start_s; occasion_end_s; session_start_s; session_end_s; purpose_cell_ID; purpose_cell_start_s; purpose_cell_end_s; purpose_cell_owner; purpose_cell_pool; cell_frozen_at_s; cell_reservation_state; session_entry_evidence; session_exit_evidence; purpose_seconds_h; all_purpose_seconds; purpose_closure_residual_s; n_m; B_m; D_m; applied_layers | N_sanitary_h; elapsed_cell_s; purpose_closure_residual_s |  |
| stage_extent_restore | admin_service; inbound_handling; kit_partial; carton_partial | 逐原始 stage_extent_ID 执行 source_stage_extents。互斥 RAW 模式 V_stage_m=stage_n_m*stage_B_m/stage_D_m，要求实际原生单位匹配及独立正 stage_D_m；互斥 ASSIGNED_RAW 模式 V_stage_m=x_stage_m 保留实际已分配范围起始责任池已应用层。对账原始完整来源向量=sum 互斥 PERFORMED_EXECUTION 与 NONPROCESSING_RESERVED 阶段向量。实际非执行向量各剩余层乘 frozen_stage_requested_seconds_target_layer/frozen_stage_requested_seconds_all_layer，采用完整预留前同阶段全责任方图；直接确切模式仅跳过已证明层。V_nonprocess_h=sum 结果目标向量，即使 whole_stage_performed_seconds=0 仍保留实际正来源；完全绕过 q_job/D_job、执行 h 和 P_h。仅计实际已耗阶段，不计未消耗预订资源。来源路由将初始装卸先归 I_s 再选 F，处理行政归原历史实际责任方。最终 Q 前保留相容分类型原始向量。 stage_quantity_mode 单独记录 RAW 或 ASSIGNED_RAW，stage_mode 记录 PERFORMED_EXECUTION 或 NONPROCESSING_RESERVED，两者不可混用。ASSIGNED_RAW 保留实际 stage_assigned_native_activity 及原生单位和 x_stage_m 向量，不得由整源量省略比例来冒充。 | cp_jobs; cp_transport; cp_waste; stage_extent_ID; stage_mode; stage_source_ID; stage_source_version; stage_event_ID; stage_state; stage_native_unit; stage_n_m; stage_B_m; stage_D_m; x_stage_m; stage_start_scope; stage_exact_owner_ID; stage_original_pool_ID; stage_applied_layers; stage_complete_partition_proof; frozen_stage_requested_seconds_target_layer; frozen_stage_requested_seconds_all_layer; stage_reservation_frozen_at_s; stage_requested_capacity_map; stage_exec_start_s; stage_exec_end_s; task_interval_ID; task_interval_start_s; task_interval_end_s; task_interval_carrier_ID; task_interval_owner_ID; task_interval_pool_ID; exec_driver_target_layer; exec_driver_all_layer; whole_stage_performed_seconds; exec_coverage_gap_start_s; exec_coverage_gap_end_s; exec_coverage_cadence_s; exec_clock_calibration_ID; sequential_occupancy_proof; stage_quantity_mode; stage_assigned_native_activity | V_stage_m; V_nonprocess_h |  |
| stage_execution_amount | admin_service; inbound_handling; kit_partial; carton_partial | 以独立观测逐载体任务顺序来源时间线执行 shared_stage_execution。h_stage_raw=whole_stage_performed_seconds/3600；h_stage_h 和 V_execution_h 从实际来源原生 h 向量或有证明实际已分配起始量开始，各仍需 exec_driver_target_layer/exec_driver_all_layer 仅乘一次。每层 exec_driver_all_layer=sum 同原始来源阶段范围内全部实际占用任务区间秒，exec_driver_target_layer 为互斥目标子集；独立实测整阶段秒须与完整区间分区闭合，并有校准时钟、采样节奏和无缺口。保留真实失败中止任务。正共享分母强制，直接专用不存在比例省略；无独立直接细分的同时混合占用不在路线内。H_admin_h=sum 已归属行政执行 h；I_handling_F=sum 原始 I 恢复后当前原始 F 的已归属原装卸 h；P_state_h=sum 该状态已归属真实部分执行 h。真实非执行资源独立采用 stage_extent_restore，不用本执行小时分母或第二次 P_h 比例。 ASSIGNED_RAW 模式的原生 h 从实际 stage_assigned_native_activity、向量从 x_stage_m 开始，不从整来源 h_stage_raw 开始；实际已分配阶段范围责任池已施加层证明须将二者绑定。 对行政初始装卸部分处理的执行服务来源本身，stage_native_unit=h，stage_n_m=whole_stage_performed_seconds/3600，stage_D_m 为独立证明同执行小时提供方分母；ASSIGNED_RAW 的 stage_assigned_native_activity 为真实已归属执行 h。其他原生单位组成资源来源作为同阶段内实际互斥来源向量恢复，不用猜测因子换算为 h。 | cp_jobs; cp_transport; cp_waste; stage_extent_ID; stage_mode; stage_source_ID; stage_source_version; stage_event_ID; stage_state; stage_native_unit; stage_n_m; stage_B_m; stage_D_m; x_stage_m; stage_start_scope; stage_exact_owner_ID; stage_original_pool_ID; stage_applied_layers; stage_complete_partition_proof; frozen_stage_requested_seconds_target_layer; frozen_stage_requested_seconds_all_layer; stage_reservation_frozen_at_s; stage_requested_capacity_map; stage_exec_start_s; stage_exec_end_s; task_interval_ID; task_interval_start_s; task_interval_end_s; task_interval_carrier_ID; task_interval_owner_ID; task_interval_pool_ID; exec_driver_target_layer; exec_driver_all_layer; whole_stage_performed_seconds; exec_coverage_gap_start_s; exec_coverage_gap_end_s; exec_coverage_cadence_s; exec_clock_calibration_ID; sequential_occupancy_proof; stage_quantity_mode; stage_assigned_native_activity | h_stage_raw; h_stage_h; V_execution_h; H_admin_h; I_handling_F; P_kit_h; P_carton_h |  |
| completed_pre_amount | kit_treatment; carton_treatment | 执行 completed_pre_layers。来源实际完整原生范围向量以 complete_source_native_extent*complete_source_B/complete_source_D 恢复，或采用带 complete_start_scope/complete_applied_layers 的实际已分配原始量。各剩余完整层乘 full_driver_target_layer/full_driver_all_layer，二者仅来自有独立真实 PRE 称重和各 unique_completed_portion_ID 完成证明的唯一同状态 original_completed_PRE_kg。要求独立正 complete_source_D，及每个正共享 full_driver_all_layer 为正。U_kit_h/U_carton_h=sum 该状态一次归属的唯一实际已完成原始 PRE 千克；V_complete_h 为匹配完整阶段向量，不再乘 U/来源 U。直接专用省略不存在比例。即使 U=0，部分失败待机来源向量仍在各互斥阶段规则保留。 明确 complete_quantity_mode 区分 RAW 来源范围与 ASSIGNED_RAW：后者 U 从实际 complete_assigned_native_kg 开始，向量从 complete_assigned_raw_vector 开始，绑定 complete_exact_owner_ID/complete_original_pool_ID/complete_source_version 和已施加层；不得用完整原始已完成千克默默省略比例。 complete_source_native_unit 为同一唯一实际已完成原始 PRE 载体 kg；complete_source_native_extent、complete_source_D、complete_assigned_native_kg 采用完全相同 kg 基准。提供方小时、发运 kg 或仅签收来源不得冒充本完整 PRE kg 服务。 | cp_waste; original_completed_PRE_kg; original_complete_stage_ID; unique_completed_portion_ID; full_driver_target_layer; full_driver_all_layer; complete_source_native_extent; complete_source_native_unit; complete_source_B; complete_source_D; complete_applied_layers; complete_start_scope; PRE_intake_ID; PRE_net_kg; completion_ID; actual_fully_treated_net_kg; carrier_ID; state; applied_layers; complete_quantity_mode; complete_assigned_native_kg; complete_assigned_raw_vector; complete_exact_owner_ID; complete_original_pool_ID; complete_source_version | U_kit_h; U_carton_h; V_complete_h |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| source_completeness | 所有清单行 | 实际完整来源、原生D、BOM、阶段和单次责任；未知不能为零，所有条件须证实存在或不存在。 | 逐源原件、全责任图和互斥阶段对账 |
| measurement | 所有清单行 | 原始量、校准、单位、覆盖缺口、不确定性及独立库存残差均保留；所有比例单位匹配，正共享驱动量完整。 | 原始秤表时钟、独立盘点、全历史修正 |
| bilingual | 所有清单行 | 逐卡及逐规则协议字段比较双语；源表实际Type/Reference/Used for必须完整；数量和义务条件一致。 | 实际双语解析及人工语义对照 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| identity | 所有清单行 | 仅当官方公开原始流记录、凭证及哈希证明 UUID、状态、确切双语名称、产品废物类型、实物状态、属性单位及实际提供方范围后绑定各实际行。当前未绑定行保留逐行身份数量背景缺口；供应商网页不是 LCI 或官方身份。数量支持仅为历史官方计量身份，不批准服务或方法。 |  |
| complete | 所有清单行 | 要求每项具名来源卡及采集计算门槛、正的已计算 Q/D/L/驱动量、完整套件实际门店无供暖、制冷、外购热冷、固定燃烧及含制冷剂设备的无纸路线证明、原始 S/F/T/O 来源完整守恒且无阶段重复。条件过程证实不存在则仅省略不存在交换及未定义比例；实际存在须纳入；未知或证据缺失则不完整，绝非零。常规场址目检计数及外盒身份无需捏造分析设备；实际常规 QA 所需任何真实仪器必须进入 qa_service 完整组成来源图，含来源资产运输资源历史。真正独立前瞻 LCA 研究设备记录用途时间，后续用于零售或混合时进入匹配来源并保留历史。 常规本地托运批称重、长度测绘及实际便携功率计量，在真实存在时采用具名本地 weighing_scale_asset、geometry_tape_asset 和 power_meter_asset；安装电表在建筑物料清单中。强制其来源暴露校准历史；确切提供方所有或仅研究边界须有证明，不得假定不存在。 |  |
| uncertainty | 所有清单行 | 不得捏造数字质量能源寿命、校准合规限值或来源比例。报告实际测量不确定性覆盖缺口、提供方范围及每个带符号残差调查。套件计数不能证明附件身份、实际净千克或完整背景。完整实质双语对比须含实际解析各卡数量基准、来源 Type/Reference/Used for、协议12字段、计算 Inputs/Output 及受支持普通义务；结构 Schema 指纹有限检查不证明科学批准。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 限定配置实体专卖增量零售服务 |
| allowed_use | 在全部适用门槛和身份数量背景完成后采用 |
| excluded_use | 完整商品生命周期、整个CPC叶覆盖、其他店铺工艺、科学批准或无证明的零排放 |
| required_metadata | 完整参考限定信息、来源版本、每源阶段和未核身份 |
| required_quality_disclosure | 不确定性、覆盖缺口、Q=0池、失败和历史修订 |
| update_trigger | 套件地区BOM、渠道场址、合同原生D、生命周期或验收去向变化 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62252 | official_guidance | United Nations Statistics Division, CPC3.0 subclass62252, explanatory note, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62252 | 组482及483分类范围；仅较窄望远镜零售子集。 |
| nikon-p7-us | literature | Nikon USA, PROSTAFF P7 8x42, product16772, Overview and Tech Specs, https://www.nikonusa.com/p/prostaff-p7-8x42/16772/overview | 美国型号原始光学规格；不提供完整附件物料清单或 LCI 实测量；保留长度表述差异。 |
| nikon-p7-global | literature | Nikon Corporation, PROSTAFF P7 8x42/10x42, Key Features and Specifications (8x42 column), https://imaging.nikon.com/sport-optics/lineup/binoculars/prostaff/prostaff_p7_x42/ | 被动屋脊棱镜及内部含氮光学配置；对比地区型号规格，不作为名义质量或内含气体排放默认值。 |
| nikon-p7-ca | literature | Nikon Canada, PROSTAFF P7 8X42 product16772, What is included, https://store.nikon.ca/p/prostaff-p7-8x42/16772 | 加拿大附目镜盖、物镜盖、包、颈带；仅案例地区证据；每个实际地区套件须匹配自身供应商原件，加拿大内容不能核实另一地区。 |
| gm-p7 | literature | Green Mountain Camera, Nikon Prostaff P7 8x42 Binoculars (Black), MPN NK16772, SKU WP63243, UPC018208167722, https://www.gmcamera.com/product/nikon-prostaff-p7-8x42-binoculars/ | 真实专卖商产品列表及确切型号 UPC；网页库存不是实际门店交易，运输字段不是物体 LCI 质量。 |
| gm-store | literature | Green Mountain Camera, Contact / retail store location, 861 Williston Road, South Burlington VT05403, https://www.gmcamera.com/elements/pages/contact/ | 真实实体摄影光学专卖经营者实例；不核实场址资源、无供暖制冷外购热冷固定燃烧及含制冷剂设备、批次或套件物料清单。 |
