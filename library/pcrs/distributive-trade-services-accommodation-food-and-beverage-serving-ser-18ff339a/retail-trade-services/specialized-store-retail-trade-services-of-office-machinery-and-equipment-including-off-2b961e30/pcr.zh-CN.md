---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-office-machinery-and-equipment-including-off-2b961e30
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 完整原包装固定高度办公桌套件实体办公家具专门店零售

## 1. 范围与适用性

本候选方法覆盖一完整原厂木质板材桌面组件及一完整金属底架组件组成，采用实际原包装配置、配件兼容完整的全新未组装固定高度长方办公桌套件，实体办公家具专门零售，适用受支持的scope_gate及class_scope规则。品牌/货号、尺寸/颜色、板材/表面/边缘/胶和金属/涂层/紧固BOM、部件批次版本及包装为实际g字段，不设IKEA/TROTTEN59621917/白色120x70x75默认值。一匹配含全部声明原包装的完整桌套件为一服务，不是两次或单售部件。桌面/底架原件及实际二级包装逐来源完整向量和责任保留，整套仅汇总一次。实际原包装数量n_g为正整数，不从目录案例推定其他配置箱数；不销售品组装/坐站/电动。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-office-machinery-and-equipment-including-off-2b961e30 |
| classification_refs | CPC 3.0 62283; narrower |
| covered_products | 一完整原厂木质板材桌面组件及一完整金属底架组件组成，采用实际原包装配置、配件兼容完整的全新未组装固定高度长方办公桌套件，实体办公家具专门零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 单部件/不兼容材料或包装结构/坐站电动/二手；现场组装改制使用安装/批发/网邮购/配送；重包/纸收据/商品演示 |
| representative_product | IKEA TROTTEN596.219.17；406.134.46×1及404.747.56×1；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 实体专业办公家具门店，电子POS/银行卡结账、电子收据、顾客自提全部原密封包装；不现场组装 |
| market_state | 全新未使用、各部件批次已核对且修订兼容、完整匹配原厂全部包装及配件 |


## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 提供限定完整套件的一次合格门店零售验收服务 |
| 数量要求 | 一次最终有效完整套件服务，不按包装件数计服务 |
| 性能要求 | scope_gate及event_history所定配置、原包装状态与实际验收证据 |
| 使用寿命或周期 | 原始pool收货至最终有效验收及相关失败/支持/去向阶段；历史更正须保留 |
| reference_flow_link | retail_service |


| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一套完整固定高度办公桌原包装套件的门店零售验收服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 组合/两部件SKU; 颜色/尺寸/固定高度; 原状态/批次/修订; 完整包装/配件; 门店与顾客角色; 收货/验收gate; pool/截止/旧Q; S/F/T/O; 实际支持合同/来源/期间; 失败/废物/身份缺口; configuration_scope实际类别参数；配置g/BOM/来源版本 |


## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | reference product | 物品数量 | Item(s) | 参考流为一次完整套件零售服务；不按包数增加服务。其余卡为实际归属原分子/Q。 |
| mass_measurement | cp_goods; cp_residuals | 质量 | kg | 原接收及出入/退回/入场/完成部分分别同状态实测；标称包重不得替代。 |
| energy_conversion | electricity | 净热值, 低位热值 | MJ | 仅归属校正后的kWh乘3.6一次；见local_power。 |
| asset_dimensions | cp_assets | 物品数量 | Item(s) | 按asset_life对同对象/同表面/同层/同时间维度比较e和L；禁止假设每台质量。 |


## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 原厂包装商品在零售商收货口进入保管，逐原件保留供应商发运W及原入店I |
| starting_condition_role | received_trade_goods |
| product_classification_scope | CPC62283办公家具服务的较窄子集；对应3812办公家具，不主张整个leaf覆盖 |
| recursive_input_rule | 持续退回/转移须继承原责任与资源，不得另建无资源批次或重复制造 |
| upstream_dataset_requirement | 逐原件W/I、逐资产和逐服务实际原生来源及独立D，按source_contract |
| disclosure | 申明实际场址、期间、配置、gate、责任图、原始来源、所含阶段及全部未解条件 |


| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_gate | all inventory rows | 覆盖实际专业办公家具实体店供应全新完整未组装固定高度长方办公桌套件，一完整原厂木质板材桌面组件及一兼容金属底架组件，包含全部声明原包装和全部必要配件。品牌/部件货号、尺寸颜色及地区版本仅依实际g变化；核验完整材料/结构/整理/包装BOM、分部件批次及组合修订兼容、实际全部原密封包及整套放行/说明。不设TROTTEN59621917/40613446/40474756/白色120x70x75门槛或继承来源向量。起于零售收货门，终于消费者最终有效自提及归属失败/支持/残余；保留实物选购/POS银行卡/电子收据，目录/拟定合同不证明场址库存交易。排除不同包装/结构/材料、单售、电动坐站、二手、现场组装安装及scope_exclusions活动；展示资产和真实支持仍纳入。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | `ikea-trotten-59621917`; `un-cpc62283`; `ikea-trotten-instructions` |
| class_scope | all inventory rows | 可复用类别：一完整原厂木质板材桌面组件及一完整金属底架组件组成，采用实际原包装配置、配件兼容完整的全新未组装固定高度长方办公桌套件，实体办公家具专门零售。品牌/货号、尺寸/颜色、板材/表面/边缘/胶和金属/涂层/紧固BOM、部件批次版本及包装为实际g字段，不设IKEA/TROTTEN59621917/白色120x70x75默认值。一匹配含全部声明原包装的完整桌套件为一服务，不是两次或单售部件。桌面/底架原件及实际二级包装逐来源完整向量和责任保留，整套仅汇总一次。实际原包装数量n_g为正整数，不从目录案例推定其他配置箱数；不销售品组装/坐站/电动。 采集前按实际厂家/场址/地区、部件货号版本、板材基材/表面/封边/胶、金属牌号/涂层、塑料配件/紧固件套装、部件批次及匹配说明/放行版本、尺寸、原包装配置和独立实测完整部件毛质量固定g。木质板材桌面和金属底架可采用自身有证据且兼容的整理/配件BOM；非板材桌面或非金属底架及不兼容结构仍排除。完整供应方来源须一次纳入实际全部板材、涂层、胶、塑料及金属配件和包装，不得用纯木或纯钢来源替代。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。各g的Q_g为独立对账的最终有效服务计数，A_r_g为其原始归属分子。同质数据集采用A_r_g/Q_g。披露构成的同类混合汇总在全部原来源和主体归属后采用sum_g A_r_g / sum_g Q_g，不得对已归一化的变体数据集作无权平均；保留每个g/来源/Q历史并只除一次。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | `ikea-trotten-59621917`; `un-cpc62283`; `ikea-trotten-instructions` |
| configuration_scope | all inventory rows | 将实际正整数原包装数量n_g及包装与部件内容物的关系；一完整桌面组件加一兼容完整金属底架组件仍构成一套完整桌子作为实际配置g，不作为品牌/型号/案例门槛。保留的材料/结构及零售路线边界定义可复用类别，外观或原包装数量本身不改变服务输出。准入前逐g记录实际标签/批次、完整部件及包装BOM、实际原生数量/状态、来源阶段范围及独立原来源分母。实际制造/工艺/成分差异必须保留在本配置自己的W/I与废物/来源身份中，不借用案例向量、不假定存在缺失部件、不因名称相似沿用UUID。以证据记录可选部件确实不存在；现有部件特定字段仅在该部件存在时适用，存在性未知则不完整。参考输出保持一份最终有效完整原件服务，不按部件或包装数增加。库存、失败、退回、分配和实际载体处理全过程保留各g和各来源，含失败/零Q层；仅将兼容原始交换总量相加后除以匹配总Q一次。实际新增且现有命名卡未表示的物料、排放或路线事件，须先完成具体中英文原子扩展才可完整。本候选范围扩展不构成科学批准或实际供应方/场址证据。 原package_ID到component_origin_ID映射须列全每个包装及内容物，含桌面和底架共享的原包装。共享原包装来源保留一个独立原生向量，按两组件独立实测的原始预留包装体积及完整正值全组件分母仅分配一次给对应组件来源责任；保留实测互斥内容物及精确归属阶段。组件W已包含的包装不再相加。实物包装在载体账只记一次；按箱数分配不得替代完整组件W/I或子件kg。包装数n_g不产生额外组件原件或服务。 |  |
| scope_exclusions | all inventory rows | 排除部件单售、非板材桌面或非金属底架、不兼容部件组合、坐站或电动桌、二手/翻新商品、组装/改装、商品使用服务、安装、批发/为转售而购入、网络/邮购订购及零售商配送。同一原件后来向最终消费者进行合格零售转售时仍可适用，须保留全部状态与验收门槛。原厂密封包装随顾客交付：本路线不允许门店重新包装、纸质收据或商品演示。展示资产与实际不可避免的支持活动仍纳入。实际使用排除活动时，此路线无效，须先取得经单独审查的方法，不得将活动计零。 | `ikea-trotten-59621917`; `un-cpc62283` |
| source_partition | top_failure; frame_failure | 每个接收的完整原厂部件包均设不可变component_origin_ID，关联kit_parent_ID和原始retail_owner_ID/pool/version。原供应商发运gate界定W制造及原包装来源与I实际入店运输来源。每个原件互斥分为S最终有效零售交付、F不可逆失败/损失原件责任、T可追踪持续退回/转移责任、O未结库存/隔离。T/O须保留W/I及全部累计零售资源，传递至原始后继责任方，不得悄然丢弃。F包括交付前或实物退回后实际报废与确认损失，每个独立原件只计一次。完整部件不可逆报废即使实物废物分拆也只记一个F，存活碎片不得作为合格完整部件销售，后来碎片移动不得再记F。共享W包装及I阶段按原载重受限承运来源中全部原件同状态实际总质量分配，原生B/D与每个原责任方保持独立；精确已分配来源须证明仅一次且全责任闭合。仅通过两张Product输入卡为F恢复W+I；S的制造/原入店运输在增量零售服务之外。保留S/T/O账而不再增列商品制造投入。与替换件配套的完好部件不得同时报废。 |  |
| event_history | retail_service; cp_events; cp_goods | Q为申明原始pool内独立对账的最终有效完整套件自提事件数。须实际移交全部原包装及匹配商品、包装密封无损、原始标签/配置证据齐全、顾客验收并在截止日具有最终状态；不得由密封包装推断不可见的内部组装合格。各原包装分次移动时完整套件仍只算一次，缺包/拒收套件不计Q。实物退回是关联原始子件与事件的总流动；财务冲销、无移动更正、重复处理、内部转移、拒收和不可逆损失采用不同事件类型。取消原验收的退回须移除原Q并替换其分子/去向/历史；后来重新验收仍链接同一历史。更正不得建立无资源的新批次，须保留旧Q与有符号版本更正。Q=0保留全部活动，不能生成归一化数据集。 |  |
| support_scope | p_support | 纳入实际使用的门店电力、建筑主体、储存货架、收银台、手推车、秤、POS工作站、银行卡终端、路由器、安防摄像机及展示办公桌；每个实际实例须映射其适用卡及完整来源。依据下述分别有界的合同纳入外包暖通空调、保洁、盥洗室使用、托管POS、广域连接、支付处理及计量支持。这些合同排除另行记录的门店当地电力/资产/职员以及商品/废物运输。完整建筑来源的BOM阶段须明确包含固定照明/布线及安全设施，排除另有来源的HVAC机组。不得把实际新增物体或化学品藏进通用物品：未匹配资产、新材料/物种或直接运行的燃烧/制冷剂系统使数据集不完整，直至补齐经审查的具体卡/来源。未知不等于不存在。 |  |
| source_contract | all inventory rows | 每个实际来源阶段s须取得完整原生环境向量V_s、独立实测原生分母D_s和实际原生活动范围B_s；先以V_actual_s=V_s*B_s/D_s恢复完整实际来源，再应用固定的全责任方份额，最后仅除一次Q。D_s为原来源活动范围，不能从本目标需求或向量更正推导。保留source/stage/gate/period/unit/provider/region、所含能源/资产/维护/运输/处理、排除项及确切共享原始ledger_ID/record_ID。供应方公用资源属于所含阶段，不得再加为门店投入。阶段更正须替换原V_s中的该阶段，并通过原生D_s传递至全部历史owner/Q后继；只有独立计量更正才能改变D_s。来源缺失、正来源且D_s<=0或责任份额未分配均不完整。 |  |
| absence_evidence | all inventory rows | 条件性零值须有覆盖全期间的场址/供应方原始证据：调查、公用资源回路、业主及合同所含阶段、临时/待机/闭店设备、移动、人员和来源记录。银行卡交易、发运或废物来源不存在时，须有相关事件/来源账的完整覆盖证据。证据须与pool起止时间和区域相同。身份/数量未知、阶段不可访问或记录器缺口仍属不完整。厂家保证年限、最大载荷、标称包装尺寸/质量及顾客评论均不构成实测重量、资产寿命、现场比例、法定阈值或科学批准。 |  |
| treatment_stage_gates | p_freight; p_residuals; cp_residuals; cp_partial; cp_complete_w_top; cp_complete_w_frame; cp_complete_w_cardboard; cp_complete_w_film; cp_complete_w_residual | 每个原始资源stage_ID固定归于且仅归于一方：p_freight负责实际外部运输，即门店发运G_store_out至首接收方接管/称量G_receiver_in运输段、其空驶/怠速部分，以及实际接收方发出G_receiver_out至门店实物退回G_store_return运输段；完整处理服务负责G_receiver_in至最终彻底去向的已核实完成处理及其内部/后续终端阶段，但排除全部部分/入场前/非处理阶段；部分容量服务负责实际消耗的接收方准备、入场前检查、中断处理和等待阶段，排除上述外部承运车辆/驾驶员运输段。同一时钟时间内不同实物资源不得因此重复。原来源若捆绑运输、入场前或退回阶段，须先以原始阶段证据及各自独立实测原生B_s/D_s，确证排除阶段，或守恒细分原向量V_bundle=sum_exclusive_stage V_stage。向量细分不得把D_s改为目标U_w或D_out_w。分离阶段只进入固定责任卡，并在归一前从另一来源移除；已包含阶段不得经p_freight再次添加。须具备全来源/全责任阶段守恒、原生单位/期间闭合及source_stage_owner登记。若无法确证精确细分/排除，须保留实际活动并标为不完整，建模者不得另选责任方案。 |  |
| complete_service_identity | complete_w_top; complete_w_frame; complete_w_cardboard; complete_w_film; complete_w_residual; cp_complete_w_top; cp_complete_w_frame; cp_complete_w_cardboard; cp_complete_w_film; cp_complete_w_residual | 每张complete_w卡的选定流均为针对具名实物载体的独立Product处理服务，单位kg为实际到达彻底最终去向且唯一匹配的原处理前部分质量。须有实际具名合同/供应方/场址/技术路线、completion_ID/时间、来源向量V_complete_w及独立实测的全已完成原生分母D_Uw，后两者与U_w使用同一原处理前kg基准；来源及完成证据保留独立于发运记录的原始provenance。服务数量仅为U_w/Q，环境来源仅为V_complete_w*U_w/D_Uw/Q；U_w是实际已归属责任方的完成范围，不得改为D_out_w或入场R_w，不得再乘一次责任份额。须独立实测全责任方实际完成范围B_complete_w，且sum_all_owner U_owner=B_complete_w。先恢复V_actual_complete=V_complete_w*B_complete_w/D_Uw，再采用一次已证明的责任份额U_w/B_complete_w，恰等于V_complete_w*U_w/D_Uw；不得再次乘该责任份额。仅入场、留存或部分处理不得应用完整来源。五张实物Waste D_out_w/Q卡仍只代表实际发出载体。因此历史库存已匹配完成时，D_out_w=0且U_w>0有效；须将正完整服务活动保留在原owner/pool/version及原Q历史。Q=0或正来源而D_Uw缺失/非正时仍不完整。累计U内已完成原ID只出现一次；分拆/合并后须确认全部子件最终去向。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| p_trade | 完整套件零售与原件责任 | required | 限定路线 | foreground | 每参考流 |
| p_support | 门店资产与支持系统 | required | 实际存在或证明不存在 | foreground | 每参考流 |
| p_freight | 门店负责的逆向和支持运输 | conditional | 实际发生的限定运输段 | foreground | 每参考流 |
| p_residuals | 残余物保管及后续处理 | conditional | 实际产生/处理的载体 | foreground | 每参考流 |


### 过程：完整套件零售与原件责任 (`p_trade`)

#### 输入

##### 产品流

###### 原供应商关口的完整木质板材办公桌桌面组件 (`top_failure`)

仅为不可逆失败/损失的完整原桌面组件恢复原来源责任；不列验收库存制造投入。

- 选定流：原供应商关口的完整木质板材办公桌桌面组件
- 流属性/单位：物品数量 / Item(s)
- 数量规则：F_top/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_goods`
- 来源：`ikea-trotten-59621917`

###### 原供应商关口含原配件的完整金属办公桌底架组件 (`frame_failure`)

为独立失败/损失原底架恢复原来源责任；替换件及完好件保留各自历史。

- 选定流：原供应商关口含原配件的完整金属办公桌底架组件
- 流属性/单位：物品数量 / Item(s)
- 数量规则：F_frame/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_goods`
- 来源：`ikea-trotten-59621917`

#### 输出

##### 产品流

###### 一套完整固定高度办公桌原包装套件的门店零售验收服务 (`retail_service`)

Q>0时固定服务数量为Q/Q=1。仅当全部原包装商品满足scope_gate及event_history验收条件时，一次服务才完整。

- 选定流：一套完整固定高度办公桌原包装套件的门店零售验收服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_events`
- 来源：`ikea-trotten-59621917`

### 过程：门店资产与支持系统 (`p_support`)

#### 输入

##### 产品流

###### 零售建筑主体生命周期提供 (`building`)

一个真实完整资产类别，每个实例分别取得来源；包含互斥生命周期阶段，排除当地运行。

- 选定流：零售建筑主体生命周期提供
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_building/Q，其中A_building=sum_a f_ao；asset_life；cp_assets
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 储存支承货架生命周期提供 (`rack`)

一个真实完整资产类别，每个实例分别取得来源；包含互斥生命周期阶段，排除当地运行。

- 选定流：储存支承货架生命周期提供
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_rack/Q，其中A_rack=sum_a f_ao；asset_life；cp_assets
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 收银台生命周期提供 (`counter`)

一个真实完整资产类别，每个实例分别取得来源；包含互斥生命周期阶段，排除当地运行。

- 选定流：收银台生命周期提供
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_counter/Q，其中A_counter=sum_a f_ao；asset_life；cp_assets
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 手动货物推车生命周期提供 (`trolley`)

一个真实完整资产类别，每个实例分别取得来源；包含互斥生命周期阶段，排除当地运行。

- 选定流：手动货物推车生命周期提供
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_trolley/Q，其中A_trolley=sum_a f_ao；asset_life；cp_assets
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 平台称重秤生命周期提供 (`scale`)

一个真实完整资产类别，每个实例分别取得来源；包含互斥生命周期阶段，排除当地运行。

- 选定流：平台称重秤生命周期提供
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_scale/Q，其中A_scale=sum_a f_ao；asset_life；cp_assets
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### POS工作站生命周期提供 (`pos_terminal`)

一个真实完整资产类别，每个实例分别取得来源；包含互斥生命周期阶段，排除当地运行。

- 选定流：POS工作站生命周期提供
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_pos_terminal/Q，其中A_pos_terminal=sum_a f_ao；asset_life；cp_assets
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 银行卡支付终端生命周期提供 (`card_terminal`)

一个真实完整资产类别，每个实例分别取得来源；包含互斥生命周期阶段，排除当地运行。

- 选定流：银行卡支付终端生命周期提供
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_card_terminal/Q，其中A_card_terminal=sum_a f_ao；asset_life；cp_assets
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 本地网络路由器生命周期提供 (`router`)

一个真实完整资产类别，每个实例分别取得来源；包含互斥生命周期阶段，排除当地运行。

- 选定流：本地网络路由器生命周期提供
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_router/Q，其中A_router=sum_a f_ao；asset_life；cp_assets
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 安防摄像机生命周期提供 (`camera`)

一个真实完整资产类别，每个实例分别取得来源；包含互斥生命周期阶段，排除当地运行。

- 选定流：安防摄像机生命周期提供
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_camera/Q，其中A_camera=sum_a f_ao；asset_life；cp_assets
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 完整固定高度办公展示桌生命周期提供 (`display_desk`)

一个真实完整资产类别，每个实例分别取得来源；包含互斥生命周期阶段，排除当地运行。

- 选定流：完整固定高度办公展示桌生命周期提供
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_display_desk/Q，其中A_display_desk=sum_a f_ao；asset_life；cp_assets
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 电力，交流电 (`electricity`)

门店回路实际使用点电力，交流电能量；供应方与电压未特指，来源电网组合须独立数据。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：A_electricity/Q；local_power；cp_power
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power`

###### 外包房间暖通空调容量 (`hvac`)

仅采用适用合同规则界定的特定有界服务及原生单位；须取得实际合同/来源。

- 选定流：外包房间暖通空调容量
- 流属性/单位：面积与时间乘积（描述性属性，未绑定） / m2*h
- 数量规则：A_hvac/Q；A_hvac = 采用固定驱动后实际归属责任方的实际服务净空调地面面积乘小时；contract_drivers；digital_metrology；source_contract
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_hvac`

###### 外包零售区域保洁容量 (`cleaning`)

仅采用适用合同规则界定的特定有界服务及原生单位；须取得实际合同/来源。

- 选定流：外包零售区域保洁容量
- 流属性/单位：时间（描述性属性，未绑定） / h
- 数量规则：A_cleaning/Q；A_cleaning = 采用固定驱动后实际归属责任方的实际消耗的专用保洁职员小时；contract_drivers；digital_metrology；source_contract
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cleaning`

###### 盥洗室使用服务 (`washroom`)

仅采用适用合同规则界定的特定有界服务及原生单位；须取得实际合同/来源。

- 选定流：盥洗室使用服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_washroom/Q；A_washroom = 采用固定驱动后实际归属责任方的实际逐人关联的进入至最终离开使用事件；contract_drivers；digital_metrology；source_contract
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_washroom`

###### 托管POS应用容量 (`hosted_pos`)

仅采用适用合同规则界定的特定有界服务及原生单位；须取得实际合同/来源。

- 选定流：托管POS应用容量
- 流属性/单位：时间（描述性属性，未绑定） / h
- 数量规则：A_hosted_pos/Q；A_hosted_pos = 采用固定驱动后实际归属责任方的实际消耗的原POS会话预留小时；contract_drivers；digital_metrology；source_contract
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_hosted_pos`

###### 路由器边界广域数据连接 (`connection`)

仅采用适用合同规则界定的特定有界服务及原生单位；须取得实际合同/来源。

- 选定流：路由器边界广域数据连接
- 流属性/单位：数据量（描述性属性，未绑定） / GB
- 数量规则：A_connection/Q；A_connection = 采用固定驱动后实际归属责任方的实际双向十进制GB并排除所含骨干；contract_drivers；digital_metrology；source_contract
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_connection`

###### 已提交银行卡授权处理尝试 (`payment`)

仅采用适用合同规则界定的特定有界服务及原生单位；须取得实际合同/来源。

- 选定流：已提交银行卡授权处理尝试
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_payment/Q；A_payment = 采用固定驱动后实际归属责任方的全部原始已提交授权attempt_ID，含不成功结果；contract_drivers；digital_metrology；source_contract
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_payment`

###### 专用校准及参考容量 (`metrology`)

仅采用适用合同规则界定的特定有界服务及原生单位；须取得实际合同/来源。

- 选定流：专用校准及参考容量
- 流属性/单位：时间（描述性属性，未绑定） / h
- 数量规则：A_metrology/Q；A_metrology = 采用固定驱动后实际归属责任方的实际消耗的专用计量/参考/计时会话小时；contract_drivers；digital_metrology；source_contract
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_metrology`

### 过程：门店负责的逆向和支持运输 (`p_freight`)

#### 输入

##### 产品流

###### 重载且载重受限货运 (`loaded`)

仅为零售商负责的收货口后支持运输段；实际原生来源及原全请求责任与首次入店I分开保留。

- 选定流：重载且载重受限货运
- 流属性/单位：货运活动（描述性属性，未绑定） / t*km
- 数量规则：A_loaded/Q；freight_ownership；cp_loaded; cp_empty; cp_idle
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_loaded`

###### 承运车辆空驶调位 (`empty`)

仅为零售商负责的收货口后支持运输段；实际原生来源及原全请求责任与首次入店I分开保留。

- 选定流：承运车辆空驶调位
- 流属性/单位：长度（描述性属性，未绑定） / km
- 数量规则：A_empty/Q；freight_ownership；cp_loaded; cp_empty; cp_idle
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_empty`

###### 承运车辆怠速容量 (`idle`)

仅为零售商负责的收货口后支持运输段；实际原生来源及原全请求责任与首次入店I分开保留。

- 选定流：承运车辆怠速容量
- 流属性/单位：时间（描述性属性，未绑定） / h
- 数量规则：A_idle/Q；freight_ownership；cp_loaded; cp_empty; cp_idle
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_idle`

### 过程：残余物保管及后续处理 (`p_residuals`)

#### 输入

##### 产品流

###### 针对保留原包装的报废木质板材办公桌桌面的完整处理服务 (`complete_w_top`)

本卡是针对该具名载体的独立有界完整处理，gate从接收方入场至核实彻底最终去向，须遵守complete_service_identity及treatment_stage_gates。保留实际供应方/来源/完成原记录与原部分身份链接。Waste发运卡属于另一gate及另一数量。

- 选定流：针对保留原包装的报废木质板材办公桌桌面的完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_w_top/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_complete_w_top`

###### 针对保留原包装的含原配件的报废金属办公桌底架的完整处理服务 (`complete_w_frame`)

本卡是针对该具名载体的独立有界完整处理，gate从接收方入场至核实彻底最终去向，须遵守complete_service_identity及treatment_stage_gates。保留实际供应方/来源/完成原记录与原部分身份链接。Waste发运卡属于另一gate及另一数量。

- 选定流：针对保留原包装的含原配件的报废金属办公桌底架的完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_w_frame/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_complete_w_frame`

###### 针对废弃运输瓦楞纸板的完整处理服务 (`complete_w_cardboard`)

本卡是针对该具名载体的独立有界完整处理，gate从接收方入场至核实彻底最终去向，须遵守complete_service_identity及treatment_stage_gates。保留实际供应方/来源/完成原记录与原部分身份链接。Waste发运卡属于另一gate及另一数量。

- 选定流：针对废弃运输瓦楞纸板的完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_w_cardboard/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_complete_w_cardboard`

###### 针对废弃运输LDPE包裹膜的完整处理服务 (`complete_w_film`)

本卡是针对该具名载体的独立有界完整处理，gate从接收方入场至核实彻底最终去向，须遵守complete_service_identity及treatment_stage_gates。保留实际供应方/来源/完成原记录与原部分身份链接。Waste发运卡属于另一gate及另一数量。

- 选定流：针对废弃运输LDPE包裹膜的完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_w_film/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_complete_w_film`

###### 针对收银区域非危险混合残余物载体的完整处理服务 (`complete_w_residual`)

本卡是针对该具名载体的独立有界完整处理，gate从接收方入场至核实彻底最终去向，须遵守complete_service_identity及treatment_stage_gates。保留实际供应方/来源/完成原记录与原部分身份链接。Waste发运卡属于另一gate及另一数量。

- 选定流：针对收银区域非危险混合残余物载体的完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_w_residual/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_complete_w_residual`

###### 针对保留原包装的报废木质板材办公桌桌面的专用未完成处理容量 (`partial_w_top`)

实际专用部分/入场前/非处理已消耗阶段，即使已完成U=0也纳入；排除完整U来源。

- 选定流：针对保留原包装的报废木质板材办公桌桌面的专用未完成处理容量
- 流属性/单位：时间（描述性属性，未绑定） / h
- 数量规则：partial_h_w_top/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_partial`

###### 针对保留原包装的含原配件的报废金属办公桌底架的专用未完成处理容量 (`partial_w_frame`)

实际专用部分/入场前/非处理已消耗阶段，即使已完成U=0也纳入；排除完整U来源。

- 选定流：针对保留原包装的含原配件的报废金属办公桌底架的专用未完成处理容量
- 流属性/单位：时间（描述性属性，未绑定） / h
- 数量规则：partial_h_w_frame/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_partial`

###### 针对废弃运输瓦楞纸板的专用未完成处理容量 (`partial_w_cardboard`)

实际专用部分/入场前/非处理已消耗阶段，即使已完成U=0也纳入；排除完整U来源。

- 选定流：针对废弃运输瓦楞纸板的专用未完成处理容量
- 流属性/单位：时间（描述性属性，未绑定） / h
- 数量规则：partial_h_w_cardboard/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_partial`

###### 针对废弃运输LDPE包裹膜的专用未完成处理容量 (`partial_w_film`)

实际专用部分/入场前/非处理已消耗阶段，即使已完成U=0也纳入；排除完整U来源。

- 选定流：针对废弃运输LDPE包裹膜的专用未完成处理容量
- 流属性/单位：时间（描述性属性，未绑定） / h
- 数量规则：partial_h_w_film/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_partial`

###### 针对收银区域非危险混合残余物载体的专用未完成处理容量 (`partial_w_residual`)

实际专用部分/入场前/非处理已消耗阶段，即使已完成U=0也纳入；排除完整U来源。

- 选定流：针对收银区域非危险混合残余物载体的专用未完成处理容量
- 流属性/单位：时间（描述性属性，未绑定） / h
- 数量规则：partial_h_w_residual/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_partial`

#### 输出

##### 废物流

###### 保留原包装的报废木质板材办公桌桌面 (`w_top`)

一个实际识别的实物废物载体，保留内含物整体称量一次。两张报废商品卡包含其保留包装；纸板/薄膜卡排除那些相同包装。混合残余物须有实际非危险组成证据，并排除所有另列载体。

- 选定流：保留原包装的报废木质板材办公桌桌面
- 流属性/单位：质量 / kg
- 数量规则：D_out_w_top/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residuals`

###### 保留原包装的含原配件的报废金属办公桌底架 (`w_frame`)

一个实际识别的实物废物载体，保留内含物整体称量一次。两张报废商品卡包含其保留包装；纸板/薄膜卡排除那些相同包装。混合残余物须有实际非危险组成证据，并排除所有另列载体。

- 选定流：保留原包装的含原配件的报废金属办公桌底架
- 流属性/单位：质量 / kg
- 数量规则：D_out_w_frame/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residuals`

###### 废弃运输瓦楞纸板 (`w_cardboard`)

一个实际识别的实物废物载体，保留内含物整体称量一次。两张报废商品卡包含其保留包装；纸板/薄膜卡排除那些相同包装。混合残余物须有实际非危险组成证据，并排除所有另列载体。

- 选定流：废弃运输瓦楞纸板
- 流属性/单位：质量 / kg
- 数量规则：D_out_w_cardboard/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residuals`

###### 废弃运输LDPE包裹膜 (`w_film`)

一个实际识别的实物废物载体，保留内含物整体称量一次。两张报废商品卡包含其保留包装；纸板/薄膜卡排除那些相同包装。混合残余物须有实际非危险组成证据，并排除所有另列载体。

- 选定流：废弃运输LDPE包裹膜
- 流属性/单位：质量 / kg
- 数量规则：D_out_w_film/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residuals`

###### 收银区域非危险混合残余物载体 (`w_residual`)

一个实际识别的实物废物载体，保留内含物整体称量一次。两张报废商品卡包含其保留包装；纸板/薄膜卡排除那些相同包装。混合残余物须有实际非危险组成证据，并排除所有另列载体。

- 选定流：收银区域非危险混合残余物载体
- 流属性/单位：质量 / kg
- 数量规则：D_out_w_residual/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residuals`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| subdivide | all inventory rows | 优先采用专用实物分表/作业/来源细分。每个保留的共享层须枚举全部责任方，包括目标、其他商品、失败订单、未结库存、取消作业及空置/闲置/预留部分；份额须在同一实测驱动单位内合计为一。正来源而驱动总量缺失/非正时不完整。不得将已知份额重新归一、另选后备驱动或对已分配数量再乘组成/去向份额。同一实物事件的不同单过程协议视图须读取确切同一不可变ledger_ID/record_ID，不得重复计量。不同发运、入场、完整服务、部分会话和来源事件须保留各自原始ledger_ID/record_ID及provenance；通过共同载体/部分ID链接，不得强迫不同实物事件共用一个称量记录。 |  |
| asset_life | cp_assets; p_support | 对每个资产a定义完整原生来源V_a，制造/BOM/安装/入场、实际维修/部件/运输及终端阶段互不重叠；排除运行和另有来源的支持。每个不重叠区间i满足duration_i=end_i-start_i、hours_i=duration_i/3600；先求同一区间owner_share_ai，再求e_ao=sum_i(driver_ai*owner_share_ai)。建筑和收银台分别采用测绘净可用地面/工作表面m2*h；货架在每个shelf_level_ID内部对净水平支承面求并集减孔，再相加不同层面积，即使XY重叠；展示办公桌采用其实际桌面支承m2*h。手推车/秤/POS/银行卡终端/路由器/摄像机采用实际实体device-h，完整预留责任图包含闲置。e与独立证据支持的预期全寿命L_a采用同一对象/层集合/面积/时钟维度，并包含全部历史责任方/期间。f_ao=e_ao/L_a、sum_all f<=1、预期L_a>=实际累计暴露；每次L_a或V_a具有独立证据支持的修订均须立即替换原寿命/来源版本，并以有符号更正重算全部历史owner/pool/version/Q分子，保留旧Q且不得重复计delta；退役时以最终实际寿命替换预期L_a只是其中一种修订，并非唯一触发。A_row=sum_a f_ao*1、V_row=sum_a f_ao*V_a，不得仅用一个代表V。终端来源沿同一完整寿命历史计一次，不得再乘制造份额或归给退役时买方。残余历史未知仍不完整。 display_desk仅允许采用独立取得的专用资产来源：须提供原资产收据/所有权、asset_id、完整来源/BOM及原部件身份证据，证明两部件均未进入本商品S/F/T/O或restore_failed账。商品转展示不适用此资产来源方法，须在另有经审查且不重复的谱系方法之前保持数据集不完整；不得隐藏实际资源，也不得同时计F_W和display_V。 |  |
| local_power | electricity; cp_power | 专用仪表直接计量各设备/回路。共享设备电量采用与该资产相同区间的device预留h责任图；共享照明/安防残余采用全部责任方受益净地面面积*h，包含闭店时间与空置预留。同一仪表无复位片段kWh=end-start+有符号true-minus-indicated校正；保留已观察复位/换表端点，不得跨仪表相减或另加复位校正。母表只减经证实包含的子表一次，独立分离仪表不得相减。归属kWh仅乘一次3.6转为MJ。通用交流电身份不证明电压、电网组合/供应方/地域或供电损失。 |  |
| contract_drivers | cp_hvac; cp_cleaning; cp_washroom; cp_hosted_pos; cp_connection; cp_payment; cp_metrology | 各有界支持来源分别固定：HVAC容量采用实际服务净空调面积m2*h，包含机组能源、燃料/制冷剂/泄漏、资产、维修、运输与去向，排除建筑主体和门店回路；目标份额采用实际服务房间地面面积*h，包含无人/闭店时间。保洁排除已包含于盥洗室使用来源的盥洗室清洁。保洁容量h为实际指派职员时钟，包含准备/失败/部分/已消耗闲置阶段，采用专用作业或测绘清洁面积*h的全责任份额，并包含实际用水/洗剂/设备及自身废物。一次盥洗室使用定义为一人实际进入至最终离开的事件，含部分使用；供应方全期间用水、消耗品、污水、资产、清洁/待机来源以独立全使用次数D_access恢复；职员accessor person_ID匹配原shift_ID，顾客匹配原订单/事件，保留访客/其他/闲置责任方；D_access=0而资源为正时不完整。不得让职员/访客借用他人班次。 |  |
| digital_metrology | cp_hvac; cp_cleaning; cp_washroom; cp_hosted_pos; cp_connection; cp_payment; cp_metrology; cp_staff | 托管POS容量h采用原始会话实际预留起止，包含本地路由器之外的托管服务器/软件/骨干；失败/部分/已实际消耗的闲置会话仍计h，未来预订不计。广域连接在路由器边界计量双向十进制GB，排除已包含于托管POS的供应方骨干；来源须分离这些网络阶段。一次支付处理为终端之外原始提交的授权attempt_ID，包含批准/拒绝/取消/错误结果；退款尝试另记并关联，排除本地终端/电力。独立供应方D计全部上述尝试及全期间待机来源。计量容量h包含实际专用校准/参考/计时会话，含部分/未执行但已消耗区间、实际参考设备、可追踪时钟、试样及其去向/能源/运输/职员；证书或参考时钟不得无环境负担。每个来源记录实际阶段能源状态与独立原生D。门店职员person-h仅作驱动，来自一条实际班次时钟按原订单/库存/管理/失败/闲置分割；不得采用工资因子、通勤或饮食。当地职员工作资源记入实际卡，合同所含职员阶段不得重计。 |  |
| freight_ownership | cp_loaded; cp_empty; cp_idle | 仅接纳有文件证明载重受限的承运装载下、零售商负责的收货口之后逆向/转移/残余物运输段；保留全部责任方实际总载重m_oj kg与实际重载里程km，A_loaded=sum(m_oj*km_j/1000)。完整原生重载来源D_tkm为独立实测全责任方t*km。空驶调位km与发动机/装卸怠速h采用独立原生来源，按原行程请求reserved_payload_kg在全部实际受益方间分配，含失败/空载请求；空驶段保留该原责任图。无正预留责任图的来源仍不完整。只有确切来源阶段证据证明包含时，运输才包含车辆生命周期/能源、职员及循环托盘/笼箱周期，否则不完整。首次原入店I只属于部件F恢复，不能再计这些卡。自提后顾客自有出行在边界外；门店安排出行不适用本路线，不得计零。 |  |
| fixed_owner_geometry | cp_assets; cp_power; cp_hvac; cp_cleaning; cp_washroom; cp_hosted_pos; cp_connection; cp_payment; cp_metrology | 每个实际区间须在同一受益房间/表面测绘互斥原责任方预留多边形及孔洞；空置/未分配预留多边形须明确标为idle责任方，不得归目标。建筑/共同支持区域、HVAC及摄像机/路由器device-h采用同一区间share_oi=reserved_benefiting_area_oi/sum_all reserved_benefiting_area_ki；纳入全部已占/空置/预留多边形，并独立测量完整受益面积边界。货架净层支承多边形按实际支承原部件/责任方分割，空槽保留记录的预留/idle责任方。收银台工作表面、POS/银行卡终端、秤及手推车时钟须有限分割为实际原订单/库存/失败/闲置预留，不能重复全时钟；责任方重叠时须采用同区间实测预留面积，不得改用事件数/收入后备法。展示办公桌桌面暴露采用实际预留展示责任及完整原时钟。托管POS会话h按原订单/库存/失败/闲置会话预留分割。路由器字节直接关联原设备/会话责任方；真正共用的更新/控制字节采用同区间全受益预留面积份额，并闭合全部字节。支付尝试直接归原订单，含失败/退款尝试。计量作业h先直接绑定实际受服务资产及校准有效区间，再按该资产在有独立文件支持的区间内同单位暴露，分配给含闲置的全部原受益方；有效期/计量改变时替换历史责任。已包含在资产/来源阶段的作业须从计量卡排除并证明仅一次。未知余量不得重分配。 |  |


## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_events | p_trade | retail_service | original_foreground_record | ledger_ID；record_ID；pool；version；event_ID；order_ID；kit_parent_ID；两component_origin_ID；截止时点；验收/冲销/退回类型；顾客最终消费声明；Q | 零售商独立于付款记录每次实际自提和最终验收；匹配POS与保管账，核对全部原包装密封标签，全部迟到状态回溯原事件。 汇总细则：最终有效完整套件唯一事件计为Q；每参考流。 | Item(s) | 每事件/状态变更及期初末 | 完整原始pool及被修订历史期间 | 实际场址/供应方/接收方，覆盖同一责任区域 | 每参考流 | 原始不可变证据、仪器/校准/能源状态、签署全责任对账；缺口不完整 |
| cp_goods | p_trade | top_failure; frame_failure | original_foreground_record |ledger_ID；record_ID；component_origin_ID；child_portion_ID；kit_parent_ID；来源/gate/批次/修订；原接收重量；configuration_g；实际部件材料/配件/包装BOM及兼容说明/放行版本；P_open；P_close_observed；count_actual_0to1；count_actual_1to0；有限真实实物转换原因；S/F/T/O；原因/时间；原生W/I向量B/D；原owner/pool/version；总移动；独立观察库存; disposition_ID; goods_state_before; goods_state_after; waste_state_before; waste_state_after; disposition_net_kg; n_g; package_ID; package_component_map | 零售商追踪每个原部件/包装及实际碎片；用经校准秤称量同状态原件及退回部分，不得用后来潮湿或不完整质量替换原来源基准；供应商/承运方提供含完整阶段的原W/I来源。 汇总细则：逐类唯一F部件计数；先恢复原来源再F_c/Q；保管按physical_stock；每参考流。 | Item(s) | 每事件/状态变更及期初末 | 完整原始pool及被修订历史期间 | 实际场址/供应方/接收方，覆盖同一责任区域 | 每参考流 | 原始不可变证据、仪器/校准/能源状态、签署全责任对账；缺口不完整 |
| cp_assets | p_support | building; rack; counter; trolley; scale; pos_terminal; card_terminal; router; camera; display_desk | original_foreground_record | ledger_ID；record_ID；asset_id；row_id；完整BOM/来源V_a；互斥阶段ID；地面/工作面/货架层多边形；区间起止；实体device_ID；责任预留；预期L_a证据；全历史e/f/Q；维修和终端来源；独立展示资产收据/所有权及原部件ID；未入商品账交叉核查；L_a/V_a独立修订证据及新旧版本；仪器/校准/能源状态 | 场址测绘实际表面/孔洞和实例；操作者记录原对象时钟及含闲置的全部受益方；资产责任方提供寿命与完整原生阶段；验证全区间并集无重叠，寿命与使用测量集合相同。 汇总细则：逐卡sum_a f_ao及sum_a f_ao*V_a；最后仅/Q一次；每参考流。 | Item(s) | 每事件/状态变更及期初末 | 完整原始pool及被修订历史期间 | 实际场址/供应方/接收方，覆盖同一责任区域 | 每参考流 | 原始不可变证据、仪器/校准/能源状态、签署全责任对账；缺口不完整 |
| cp_power | p_support | electricity | original_foreground_record | ledger_ID；record_ID；仪表/回路/device_ID；起止值/时间；观察复位端点；有符号true-minus-indicated校正；所含子表证明；责任区间area/device-h；仪器/校准来源与能源状态 | 门店能源责任人在每个起止/复位/换表及原责任变更时读取全部当地回路表，含闭店时间；按local_power并对账母表/所含阶段。 汇总细则：归属校正片段kWh合计*3.6/Q；每参考流。 | MJ | 每事件/状态变更及期初末 | 完整原始pool及被修订历史期间 | 实际场址/供应方/接收方，覆盖同一责任区域 | 每参考流 | 原始不可变证据、仪器/校准/能源状态、签署全责任对账；缺口不完整 |
| cp_hvac | p_support | hvac | original_foreground_record | ledger_ID；record_ID；合同/阶段/供应方；所含/排除资源；V_s；D_s；B_s；实际原生单位；区间/作业/会话/尝试/使用ID；起止；房间多边形；全责任图；字节；accessor person_ID/shift_ID/订单；结果；实际阶段电力/参考/运输/去向 | 供应方与零售商保留完整原生原始账、合同阶段图及独立实测D；仪表日志与顾客/职员原件固定contract_drivers/digital_metrology的逐卡驱动；不得虚构合格供应方。 汇总细则：逐来源恢复原生环境向量V_actual_s=V_s*B_s/D_s、采用固定全责任份额、同卡同单位汇总后仅/Q一次；每参考流。 | m2*h | 每事件/状态变更及期初末 | 完整原始pool及被修订历史期间 | 实际场址/供应方/接收方，覆盖同一责任区域 | 每参考流 | 原始不可变证据、仪器/校准/能源状态、签署全责任对账；缺口不完整 |
| cp_cleaning | p_support | cleaning | original_foreground_record | ledger_ID；record_ID；合同/阶段/供应方；所含/排除资源；V_s；D_s；B_s；实际原生单位；区间/作业/会话/尝试/使用ID；起止；房间多边形；全责任图；字节；accessor person_ID/shift_ID/订单；结果；实际阶段电力/参考/运输/去向 | 供应方与零售商保留完整原生原始账、合同阶段图及独立实测D；仪表日志与顾客/职员原件固定contract_drivers/digital_metrology的逐卡驱动；不得虚构合格供应方。 汇总细则：逐来源恢复原生环境向量V_actual_s=V_s*B_s/D_s、采用固定全责任份额、同卡同单位汇总后仅/Q一次；每参考流。 | h | 每事件/状态变更及期初末 | 完整原始pool及被修订历史期间 | 实际场址/供应方/接收方，覆盖同一责任区域 | 每参考流 | 原始不可变证据、仪器/校准/能源状态、签署全责任对账；缺口不完整 |
| cp_washroom | p_support | washroom | original_foreground_record | ledger_ID；record_ID；合同/阶段/供应方；所含/排除资源；V_s；D_s；B_s；实际原生单位；区间/作业/会话/尝试/使用ID；起止；房间多边形；全责任图；字节；accessor person_ID/shift_ID/订单；结果；实际阶段电力/参考/运输/去向 | 供应方与零售商保留完整原生原始账、合同阶段图及独立实测D；仪表日志与顾客/职员原件固定contract_drivers/digital_metrology的逐卡驱动；不得虚构合格供应方。 汇总细则：逐来源恢复原生环境向量V_actual_s=V_s*B_s/D_s、采用固定全责任份额、同卡同单位汇总后仅/Q一次；每参考流。 | Item(s) | 每事件/状态变更及期初末 | 完整原始pool及被修订历史期间 | 实际场址/供应方/接收方，覆盖同一责任区域 | 每参考流 | 原始不可变证据、仪器/校准/能源状态、签署全责任对账；缺口不完整 |
| cp_hosted_pos | p_support | hosted_pos | original_foreground_record | ledger_ID；record_ID；合同/阶段/供应方；所含/排除资源；V_s；D_s；B_s；实际原生单位；区间/作业/会话/尝试/使用ID；起止；房间多边形；全责任图；字节；accessor person_ID/shift_ID/订单；结果；实际阶段电力/参考/运输/去向 | 供应方与零售商保留完整原生原始账、合同阶段图及独立实测D；仪表日志与顾客/职员原件固定contract_drivers/digital_metrology的逐卡驱动；不得虚构合格供应方。 汇总细则：逐来源恢复原生环境向量V_actual_s=V_s*B_s/D_s、采用固定全责任份额、同卡同单位汇总后仅/Q一次；每参考流。 | h | 每事件/状态变更及期初末 | 完整原始pool及被修订历史期间 | 实际场址/供应方/接收方，覆盖同一责任区域 | 每参考流 | 原始不可变证据、仪器/校准/能源状态、签署全责任对账；缺口不完整 |
| cp_connection | p_support | connection | original_foreground_record | ledger_ID；record_ID；合同/阶段/供应方；所含/排除资源；V_s；D_s；B_s；实际原生单位；区间/作业/会话/尝试/使用ID；起止；房间多边形；全责任图；字节；accessor person_ID/shift_ID/订单；结果；实际阶段电力/参考/运输/去向 | 供应方与零售商保留完整原生原始账、合同阶段图及独立实测D；仪表日志与顾客/职员原件固定contract_drivers/digital_metrology的逐卡驱动；不得虚构合格供应方。 汇总细则：逐来源恢复原生环境向量V_actual_s=V_s*B_s/D_s、采用固定全责任份额、同卡同单位汇总后仅/Q一次；每参考流。 | GB | 每事件/状态变更及期初末 | 完整原始pool及被修订历史期间 | 实际场址/供应方/接收方，覆盖同一责任区域 | 每参考流 | 原始不可变证据、仪器/校准/能源状态、签署全责任对账；缺口不完整 |
| cp_payment | p_support | payment | original_foreground_record | ledger_ID；record_ID；合同/阶段/供应方；所含/排除资源；V_s；D_s；B_s；实际原生单位；区间/作业/会话/尝试/使用ID；起止；房间多边形；全责任图；字节；accessor person_ID/shift_ID/订单；结果；实际阶段电力/参考/运输/去向 | 供应方与零售商保留完整原生原始账、合同阶段图及独立实测D；仪表日志与顾客/职员原件固定contract_drivers/digital_metrology的逐卡驱动；不得虚构合格供应方。 汇总细则：逐来源恢复原生环境向量V_actual_s=V_s*B_s/D_s、采用固定全责任份额、同卡同单位汇总后仅/Q一次；每参考流。 | Item(s) | 每事件/状态变更及期初末 | 完整原始pool及被修订历史期间 | 实际场址/供应方/接收方，覆盖同一责任区域 | 每参考流 | 原始不可变证据、仪器/校准/能源状态、签署全责任对账；缺口不完整 |
| cp_metrology | p_support | metrology | original_foreground_record | ledger_ID；record_ID；合同/阶段/供应方；所含/排除资源；V_s；D_s；B_s；实际原生单位；区间/作业/会话/尝试/使用ID；起止；房间多边形；全责任图；字节；accessor person_ID/shift_ID/订单；结果；实际阶段电力/参考/运输/去向 | 供应方与零售商保留完整原生原始账、合同阶段图及独立实测D；仪表日志与顾客/职员原件固定contract_drivers/digital_metrology的逐卡驱动；不得虚构合格供应方。 汇总细则：逐来源恢复原生环境向量V_actual_s=V_s*B_s/D_s、采用固定全责任份额、同卡同单位汇总后仅/Q一次；每参考流。 | h | 每事件/状态变更及期初末 | 完整原始pool及被修订历史期间 | 实际场址/供应方/接收方，覆盖同一责任区域 | 每参考流 | 原始不可变证据、仪器/校准/能源状态、签署全责任对账；缺口不完整 |
| cp_staff | p_support | allocation driver only | original_foreground_record | ledger_ID；record_ID；person_ID；shift_ID；起止；订单/库存/管理/失败/闲置时间分区；实际盥洗室使用事件；原资源来源链接 | 主管核对一条实际人员时钟；时长不得重叠或超过实班；实际职员使用须匹配原ID，不得采用工资估计。 汇总细则：采用实际时钟驱动且全责任闭合；不单列劳动排放；每参考流。 | person*h | 每事件/状态变更及期初末 | 完整原始pool及被修订历史期间 | 实际场址/供应方/接收方，覆盖同一责任区域 | 每参考流 | 原始不可变证据、仪器/校准/能源状态、签署全责任对账；缺口不完整 |
| cp_loaded | p_freight | loaded | original_foreground_record | ledger_ID；record_ID；行程/运输段/请求ID；stage_ID；source_stage_owner；G_store_out/时间；G_receiver_in/时间；G_receiver_out/时间；G_store_return/时间；V_bundle；互斥V_stage；独立原生B_s/D_s；排除/细分证据；车辆/容量约束；原责任方；实测总kg；实际km；怠速起止；全部请求reserved_payload_kg；逐t*km/km/h来源V/B/D；可循环载体所含范围 | 承运方地磅/秤与原里程表/时钟/舱单覆盖每段、失败请求与调位；零售商匹配原来源责任方并分离首次原入店I。 汇总细则：按freight_ownership分别算重载t*km、空驶km和怠速h，最后仅/Q一次；每参考流。 | t*km | 每事件/状态变更及期初末 | 完整原始pool及被修订历史期间 | 实际场址/供应方/接收方，覆盖同一责任区域 | 每参考流 | 原始不可变证据、仪器/校准/能源状态、签署全责任对账；缺口不完整 |
| cp_empty | p_freight | empty | original_foreground_record | ledger_ID；record_ID；行程/运输段/请求ID；stage_ID；source_stage_owner；G_store_out/时间；G_receiver_in/时间；G_receiver_out/时间；G_store_return/时间；V_bundle；互斥V_stage；独立原生B_s/D_s；排除/细分证据；车辆/容量约束；原责任方；实测总kg；实际km；怠速起止；全部请求reserved_payload_kg；逐t*km/km/h来源V/B/D；可循环载体所含范围 | 承运方地磅/秤与原里程表/时钟/舱单覆盖每段、失败请求与调位；零售商匹配原来源责任方并分离首次原入店I。 汇总细则：按freight_ownership分别算重载t*km、空驶km和怠速h，最后仅/Q一次；每参考流。 | km | 每事件/状态变更及期初末 | 完整原始pool及被修订历史期间 | 实际场址/供应方/接收方，覆盖同一责任区域 | 每参考流 | 原始不可变证据、仪器/校准/能源状态、签署全责任对账；缺口不完整 |
| cp_idle | p_freight | idle | original_foreground_record | ledger_ID；record_ID；行程/运输段/请求ID；stage_ID；source_stage_owner；G_store_out/时间；G_receiver_in/时间；G_receiver_out/时间；G_store_return/时间；V_bundle；互斥V_stage；独立原生B_s/D_s；排除/细分证据；车辆/容量约束；原责任方；实测总kg；实际km；怠速起止；全部请求reserved_payload_kg；逐t*km/km/h来源V/B/D；可循环载体所含范围 | 承运方地磅/秤与原里程表/时钟/舱单覆盖每段、失败请求与调位；零售商匹配原来源责任方并分离首次原入店I。 汇总细则：按freight_ownership分别算重载t*km、空驶km和怠速h，最后仅/Q一次；每参考流。 | h | 每事件/状态变更及期初末 | 完整原始pool及被修订历史期间 | 实际场址/供应方/接收方，覆盖同一责任区域 | 每参考流 | 原始不可变证据、仪器/校准/能源状态、签署全责任对账；缺口不完整 |
| cp_residuals | p_residuals | w_top; w_frame; w_cardboard; w_film; w_residual | original_foreground_record | ledger_ID；record_ID；waste_row；原部分/父/owner/pool/version；组成/状态；实际产生；open/observed_close；D_out；退回子集；R；complete_U；关联独立完成/来源ledger_ID/record_ID及D_U/V_complete；接收方/最终处理证据；全责任载体kg；有符号残差 | 废物责任人与接收方使用经校准秤，在实际产生/发运/退回/入场/留存及各期初末分别独立称量同状态部分；完成确认须独立匹配可追踪原计量所载的唯一原处理前kg与实际彻底去向，不得用转化后的输出kg替换U；独立完整服务记录保留自身provenance；独立原处理前ID贯穿分拆/合并。共享载体采用实测同状态责任方部分；共同载体组件按实际原用途图计一次，不得套商品W/I份额。 汇总细则：仅记录实物发出D_out_w/Q；独立链接留存库存及对应完整处理协议（w_top: cp_complete_w_top; w_frame: cp_complete_w_frame; w_cardboard: cp_complete_w_cardboard; w_film: cp_complete_w_film; w_residual: cp_complete_w_residual）完成/来源原件，不在Waste行应用完整处理数量或向量；每参考流。 | kg | 每事件/状态变更及期初末 | 完整原始pool及被修订历史期间 | 实际场址/供应方/接收方，覆盖同一责任区域 | 每参考流 | 原始不可变证据、仪器/校准/能源状态、签署全责任对账；缺口不完整 |
| cp_partial | p_residuals | partial_w_top; partial_w_frame; partial_w_cardboard; partial_w_film; partial_w_residual | original_foreground_record | 关联cp_residuals原载体/部分的origin ledger_ID与ID链接；独立service_ledger_ID/service_record_ID及source_ledger_ID/source_record_ID原始provenance；专线/作业/来源/会话ID；stage_ID；source_stage_owner；固定gate/时间；V_bundle；互斥V_stage；排除/细分证据；启停；原表/参考/运输/时钟端点；instrument_ID；校准有效性；有符号校正；不确定度；能源状态；执行/入场前/部分/已消耗等待状态；操作者；实际V_partial_s和原生D_s/B_s；后续替换版本 | 接收方将实物生产线及仪表来源专用于各原载体作业；在每次状态变更采端点并独立界定实际来源，完整覆盖时钟/误差；时钟或能源记录缺失/替代均阻止完成。 汇总细则：逐废物卡累计实际专用已消耗h_s；实际部分向量与完整处理互斥；partial_h_w/Q；每参考流。 | h | 每事件/状态变更及期初末 | 完整原始pool及被修订历史期间 | 实际场址/供应方/接收方，覆盖同一责任区域 | 每参考流 | 原始不可变证据、仪器/校准/能源状态、签署全责任对账；缺口不完整 |
| cp_complete_w_top | p_residuals | complete_w_top | original_foreground_record | origin_carrier_ID；original_portion_ID；origin_ledger_ID/origin_record_ID身份链接；独立service_ledger_ID/service_record_ID；completion_ID/时间；completion_evidence_ID；独立source_ledger_ID/source_record_ID；供应方/场址/合同/技术；原处理前状态/kg；唯一已完成部分；U_w_top；独立实测全责任方实际完成B_complete_w及U_owner闭合；独立实测全已完成D_Uw_top；V_complete_w_top；原owner/pool/version/Q；source_stage_owner；原stage_ID；V_bundle；互斥V_stage；独立阶段B_s/D_s；排除/细分证据；独立仪器/校准/不确定度/时钟证据 | 接收方及处理来源责任方分别记录独立完成证据和原生来源：将原处理前部分kg贯穿全部分拆/合并匹配至彻底最终去向，保留完成/来源原始provenance，仅以身份链接发运/入场。独立测量同原状态/kg基准的全已完成原生D_Uw_top，不得从目标U或D_out推定；记录实际供应方/技术与固定阶段gate。分别应用V_complete_w_top*U_w_top/D_Uw_top及U_w_top/Q；不得再乘责任份额，不要求本期发运。按treatment_stage_gates守恒排除运输和部分阶段；来源或部分匹配未解时不完整。 | kg | 每次完成/来源/状态变更及期初末 | 覆盖原pool及当前完成/全部修订历史期间 | 实际接收方/处理场址/技术及原责任范围 | 每参考流 | 独立完成/来源原件、原处理前部分匹配、全原生D及阶段守恒；缺口不完整 |
| cp_complete_w_frame | p_residuals | complete_w_frame | original_foreground_record | origin_carrier_ID；original_portion_ID；origin_ledger_ID/origin_record_ID身份链接；独立service_ledger_ID/service_record_ID；completion_ID/时间；completion_evidence_ID；独立source_ledger_ID/source_record_ID；供应方/场址/合同/技术；原处理前状态/kg；唯一已完成部分；U_w_frame；独立实测全责任方实际完成B_complete_w及U_owner闭合；独立实测全已完成D_Uw_frame；V_complete_w_frame；原owner/pool/version/Q；source_stage_owner；原stage_ID；V_bundle；互斥V_stage；独立阶段B_s/D_s；排除/细分证据；独立仪器/校准/不确定度/时钟证据 | 接收方及处理来源责任方分别记录独立完成证据和原生来源：将原处理前部分kg贯穿全部分拆/合并匹配至彻底最终去向，保留完成/来源原始provenance，仅以身份链接发运/入场。独立测量同原状态/kg基准的全已完成原生D_Uw_frame，不得从目标U或D_out推定；记录实际供应方/技术与固定阶段gate。分别应用V_complete_w_frame*U_w_frame/D_Uw_frame及U_w_frame/Q；不得再乘责任份额，不要求本期发运。按treatment_stage_gates守恒排除运输和部分阶段；来源或部分匹配未解时不完整。 | kg | 每次完成/来源/状态变更及期初末 | 覆盖原pool及当前完成/全部修订历史期间 | 实际接收方/处理场址/技术及原责任范围 | 每参考流 | 独立完成/来源原件、原处理前部分匹配、全原生D及阶段守恒；缺口不完整 |
| cp_complete_w_cardboard | p_residuals | complete_w_cardboard | original_foreground_record | origin_carrier_ID；original_portion_ID；origin_ledger_ID/origin_record_ID身份链接；独立service_ledger_ID/service_record_ID；completion_ID/时间；completion_evidence_ID；独立source_ledger_ID/source_record_ID；供应方/场址/合同/技术；原处理前状态/kg；唯一已完成部分；U_w_cardboard；独立实测全责任方实际完成B_complete_w及U_owner闭合；独立实测全已完成D_Uw_cardboard；V_complete_w_cardboard；原owner/pool/version/Q；source_stage_owner；原stage_ID；V_bundle；互斥V_stage；独立阶段B_s/D_s；排除/细分证据；独立仪器/校准/不确定度/时钟证据 | 接收方及处理来源责任方分别记录独立完成证据和原生来源：将原处理前部分kg贯穿全部分拆/合并匹配至彻底最终去向，保留完成/来源原始provenance，仅以身份链接发运/入场。独立测量同原状态/kg基准的全已完成原生D_Uw_cardboard，不得从目标U或D_out推定；记录实际供应方/技术与固定阶段gate。分别应用V_complete_w_cardboard*U_w_cardboard/D_Uw_cardboard及U_w_cardboard/Q；不得再乘责任份额，不要求本期发运。按treatment_stage_gates守恒排除运输和部分阶段；来源或部分匹配未解时不完整。 | kg | 每次完成/来源/状态变更及期初末 | 覆盖原pool及当前完成/全部修订历史期间 | 实际接收方/处理场址/技术及原责任范围 | 每参考流 | 独立完成/来源原件、原处理前部分匹配、全原生D及阶段守恒；缺口不完整 |
| cp_complete_w_film | p_residuals | complete_w_film | original_foreground_record | origin_carrier_ID；original_portion_ID；origin_ledger_ID/origin_record_ID身份链接；独立service_ledger_ID/service_record_ID；completion_ID/时间；completion_evidence_ID；独立source_ledger_ID/source_record_ID；供应方/场址/合同/技术；原处理前状态/kg；唯一已完成部分；U_w_film；独立实测全责任方实际完成B_complete_w及U_owner闭合；独立实测全已完成D_Uw_film；V_complete_w_film；原owner/pool/version/Q；source_stage_owner；原stage_ID；V_bundle；互斥V_stage；独立阶段B_s/D_s；排除/细分证据；独立仪器/校准/不确定度/时钟证据 | 接收方及处理来源责任方分别记录独立完成证据和原生来源：将原处理前部分kg贯穿全部分拆/合并匹配至彻底最终去向，保留完成/来源原始provenance，仅以身份链接发运/入场。独立测量同原状态/kg基准的全已完成原生D_Uw_film，不得从目标U或D_out推定；记录实际供应方/技术与固定阶段gate。分别应用V_complete_w_film*U_w_film/D_Uw_film及U_w_film/Q；不得再乘责任份额，不要求本期发运。按treatment_stage_gates守恒排除运输和部分阶段；来源或部分匹配未解时不完整。 | kg | 每次完成/来源/状态变更及期初末 | 覆盖原pool及当前完成/全部修订历史期间 | 实际接收方/处理场址/技术及原责任范围 | 每参考流 | 独立完成/来源原件、原处理前部分匹配、全原生D及阶段守恒；缺口不完整 |
| cp_complete_w_residual | p_residuals | complete_w_residual | original_foreground_record | origin_carrier_ID；original_portion_ID；origin_ledger_ID/origin_record_ID身份链接；独立service_ledger_ID/service_record_ID；completion_ID/时间；completion_evidence_ID；独立source_ledger_ID/source_record_ID；供应方/场址/合同/技术；原处理前状态/kg；唯一已完成部分；U_w_residual；独立实测全责任方实际完成B_complete_w及U_owner闭合；独立实测全已完成D_Uw_residual；V_complete_w_residual；原owner/pool/version/Q；source_stage_owner；原stage_ID；V_bundle；互斥V_stage；独立阶段B_s/D_s；排除/细分证据；独立仪器/校准/不确定度/时钟证据 | 接收方及处理来源责任方分别记录独立完成证据和原生来源：将原处理前部分kg贯穿全部分拆/合并匹配至彻底最终去向，保留完成/来源原始provenance，仅以身份链接发运/入场。独立测量同原状态/kg基准的全已完成原生D_Uw_residual，不得从目标U或D_out推定；记录实际供应方/技术与固定阶段gate。分别应用V_complete_w_residual*U_w_residual/D_Uw_residual及U_w_residual/Q；不得再乘责任份额，不要求本期发运。按treatment_stage_gates守恒排除运输和部分阶段；来源或部分匹配未解时不完整。 | kg | 每次完成/来源/状态变更及期初末 | 覆盖原pool及当前完成/全部修订历史期间 | 实际接收方/处理场址/技术及原责任范围 | 每参考流 | 独立完成/来源原件、原处理前部分匹配、全原生D及阶段守恒；缺口不完整 |


### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_once | all inventory rows | A_r=sum_actual_attributed_raw_r; amount_r=A_r/Q。分别保留原分子、分配及Q；除retail_service之外任何卡均不得自动等于1。 | A_r; Q; cp_events | amount_r |  |
| restore_failed | top_failure; frame_failure | F_c=sum unique irreversible original_component_count_c; amount_c=F_c/Q。每个原件c先以V_c=W_c*B_Wc/D_Wc+I_c*B_Ic/D_Ic恢复互不重叠的实际原生阶段，再归于原责任方；来源范围及分母均来自独立记录。保留全部原包装/芯材/外载体来源阶段，或证实仅包含一次。 | F_c; W_c; B_Wc; D_Wc; I_c; B_Ic; D_Ic; Q; cp_goods | F_c/Q及恢复的V_c |  |
| physical_stock | top_failure; frame_failure; retail_service | 商品父件人口中，每个原component_origin_ID仅在至少一个未废弃商品子件仍由零售商商品账保管时计1；已实际转入暂存废物账的后代不在商品人口内。独立观察期初P_open、期末P_close_observed及每事件前后子件/状态集合。互斥0->1原因为首个商品子件实际收货、实物商品退回、内部商品转入；互斥1->0原因为最后商品子件实际交付、供应商退回、内部转出、实际处置转入暂存废物、实物销毁或独立确认丢失。每原件/事件只属一原因或无转换。实际商品转暂存废物须有同一disposition_ID、实际child/portion ID、同状态实测kg及商品/废物前后状态；仅最后商品子件退出商品人口时扣减父件，并在waste_carrier的generated中加入同一实际物料一次。这是内部状态转移，不是外部发运；后续暂存废物外运不再扣减该商品父件。仅财务报废或验收改签、没有有据的实际处置或实物保管变化时，不产生库存转换。部分处置后仍有商品子件则父件仍计1。另记子件/包装实际总流动。P_close_predicted=P_open+count_actual_0to1-count_actual_1to0；residual_P=P_close_observed-P_close_predicted。独立残差不生成移动、F制造、排放或抵免。完整套件须一完整合格桌面组件与一兼容完整底架组件匹配同一kit_parent_ID，验收时全部n_g原包装齐全；包装数及部件父件数都不是服务Q。 |component_origin_ID; child_portion_ID; kit_parent_ID; event_ID; P_open; P_close_observed; count_actual_0to1; count_actual_1to0; cp_goods; disposition_ID; goods_state_before; goods_state_after; waste_state_before; waste_state_after; disposition_net_kg | 部件及完整套件保管闭合 |  |
| waste_carrier | w_top; w_frame; w_cardboard; w_film; w_residual | 每张废物卡w的实物D_out_w、returned_w、接收方入场R_w和原处理前彻底处理U_w，均独立称量且匹配同状态部分，不得推定相等。留存predicted_close=open+generated+physical_returns+measured_same_retained_portion_state_change-dispatched-confirmed_missing；residual=独立observed_close-predicted_close。记录实际退回子集ID/状态/质量，不得假设份额不变。正残差为无法解释的额外留存质量，负为短缺；二者均不得创造排放、转移、信用或制造原件。 | open; generated; physical_returns; measured_same_retained_portion_state_change; dispatched; confirmed_missing; independently_observed_close; D_out_w; R_w; U_w; cp_residuals | D_out_w/Q及有符号库存残差 |  |
| complete_partial_treatment | w_top; w_frame; w_cardboard; w_film; w_residual; partial_w_top; partial_w_frame; partial_w_cardboard; partial_w_film; partial_w_residual ; complete_w_top; complete_w_frame; complete_w_cardboard; complete_w_film; complete_w_residual | 各w须关联独立原处理前部分ID、最终彻底处理U_w及独立全已完成来源D_Uw。完整原生向量仅按V_complete_w*U_w/D_Uw应用；仅有入场R_w不得合格。专用部分/入场前/非处理会话采用分别计量的实际原生资源V_partial_s与已消耗时钟h_s=(end_s-start_s)/3600；以专用生产线/作业/来源边界及所记启停/电力/参考/运输责任识别每一片段，误差/时钟缺口使完整性无效。cp_partial即使U_w=0也记录未执行但已消耗会话。V_complete_w排除部分阶段来源；后来完成须替换原阶段/owner/pool/version及全部旧Q后继。排除仅预订的未来容量，纳入已消耗等待。不得使用kg*h积分或默认缺失区间。 | U_w; D_Uw; V_complete_w; V_partial_s; start_s; end_s; cp_residuals; cp_partial; cp_complete_w_top; cp_complete_w_frame; cp_complete_w_cardboard; cp_complete_w_film; cp_complete_w_residual | 完整处理来源及partial_h_w/Q |  |
| derived_aliases | all inventory rows | 全部别名是指定不可变协议账的派生视图，并非独立原始数据。cp_events最终有效标记和唯一event_ID确定Q。cp_goods部件类型及互斥F标记按原ID唯一计数确定F_top及F_frame，每个original_component_count_c=1仅一次，与碎片数无关。cp_assets实际row_id/asset_id及e/L确定该卡A_asset=sum_a f_ao。cp_power校正后的责任片段确定MJ单位A_electricity。cp_hvac/cp_cleaning/cp_washroom/cp_hosted_pos/cp_connection/cp_payment/cp_metrology的实际逐卡原生B及固定责任图确定对应A_hvac/A_cleaning/A_washroom/A_hosted_pos/A_connection/A_payment/A_metrology。cp_loaded实际责任方总kg及重载km确定A_loaded；cp_empty/cp_idle实际km/h乘原预留载重份额确定A_empty/A_idle。每张废物卡w由cp_residuals的waste_row及实测D_out/returned/intake/complete_U字段定义D_out_w/returned_w/R_w/U_w；身份关联的cp_partial原服务记录waste_row及h_s定义partial_h_w=sum_s h_s，须保留该事件/来源自身provenance。对应独立完整处理协议（w_top: cp_complete_w_top; w_frame: cp_complete_w_frame; w_cardboard: cp_complete_w_cardboard; w_film: cp_complete_w_film; w_residual: cp_complete_w_residual）服务完成/来源记录定义U_w及D_Uw；cp_residuals仅链接这些原件，不另造第二次完成计量。不得把这些派生别名再作为额外实物事件采集。 | Q; F_top; F_frame; A_r; cp_events; cp_goods; cp_assets; cp_power; cp_hvac; cp_cleaning; cp_washroom; cp_hosted_pos; cp_connection; cp_payment; cp_metrology; cp_loaded; cp_empty; cp_idle; cp_residuals; cp_partial; cp_complete_w_top; cp_complete_w_frame; cp_complete_w_cardboard; cp_complete_w_film; cp_complete_w_residual | 关联的派生别名 |  |


### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| identity_completion | all inventory rows | 使用前，每张当前未绑定卡须绑定实际公开流，其实物对象/状态/方向/类型/属性/单位及所需介质须确切匹配。核对官方原始直读及双语名称；属性/单位支持不等于流绑定。不得把完整家具绑定为钢、把废物载体绑定为内含化学品、把内部转移绑定为基本流排放。 | 官方原始身份记录及逐卡适配决定；保留来源历史。 |
| metrology_quality | cp_goods; cp_power; cp_assets; cp_loaded; cp_empty; cp_idle; cp_residuals; cp_partial; cp_complete_w_top; cp_complete_w_frame; cp_complete_w_cardboard; cp_complete_w_film; cp_complete_w_residual | 实际重量、电量、测绘表面及时钟须采用经校准可追踪仪器；保留instrument_ID、量程/分辨率、不确定度、有符号校正、校准有效性、能源状态、操作者和原始端点。实际计量/参考/核验资源须进入有界计量来源或证实所含来源，不得在当地再计。厂家标称包装质量不得代替称量，质量残差不得推导水/空气/物种排放，间歇环境观察不得证明连续验收。 | 仪器/校准来源及原实测账。 |
| coverage_reconciliation | all inventory rows | 对整个申明pool、每个原责任方、实际资产实例、来源原生分母、移动、库存状态、失败尝试及供应方阶段进行对账。宣称完整前须记录真实场址/供应方/接收方、合同范围、时间/面积和原始数据。未知值保留不确定性并阻止完成；候选方法与对齐翻译不批准科学、现场数据、合同取得或发布。 | 完整原始账、原生来源图、有签署审查及不确定性日志。 |


## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| acceptance_validation | retail_service | 须Q>0、完整套件事件唯一、商品/批次/修订确切、原状态记录完整且事件/保管/去向独立闭合；拒绝用总销售额、收入或按包装件数重复计服务。 |  |
| source_validation | all inventory rows | 须具备全部原分子/协议/规则/owner/原生D关联；暴露/寿命同单位、资产全历史、sum_all f<=1、全责任份额闭合、互斥F的W/I恢复且供应方所含阶段不重计。全部未解身份及数据/合同/接收方/去向缺口须明确保持不完整。 |  |
| waste_validation | cp_residuals; cp_partial; cp_complete_w_top; cp_complete_w_frame; cp_complete_w_cardboard; cp_complete_w_film; cp_complete_w_residual | 独立核验D_out/R/U/退回子集并使全部实物载体只计一次；须匹配已完成U及互斥实际部分会话来源（含U=0）、调查有符号残差并传递历史更正。未匹配的入场不等于彻底处理；不得自动给回收信用。 |  |


## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | incremental_retail_service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 在限定完整套件/实体路线及实际证据覆盖内建模 |
| excluded_use | 不得推断整张分类leaf、家具制造、组装、使用或已验证现场/科学批准 |
| required_metadata | 参考流必需限定信息、原始pool/version/Q、原生来源与分母、逐实例/责任/去向历史 |
| required_quality_disclosure | 所有未绑定流、缺失现场/合同/来源/处理证据、不确定性及更正影响 |
| update_trigger | 配置/路线/来源/所有权/寿命/最终处理/迟到退回或独立计量更正时重算原历史 |


## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| ikea-trotten-59621917 | handbook | IKEA UK, TROTTEN desk white120x70cm596.219.17, product page, snapshot2026-11-23. https://www.ikea.com/gb/en/p/trotten-desk-white-s59621917/ | 历史案例的板材桌面、涂层钢/PP底架及两包装组合；各准入g仍须自身部件/配件/说明/BOM证据。页面标称包装质量/保证/载荷不得当实测值或寿命。 |
| un-cpc62283 | official_guidance | UN Statistics Division, CPC Version3.0,62283. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62283 | 分类上下文包含3812办公家具；不证明门店交易或整leaf方法覆盖。 |
| ikea-trotten-instructions | handbook | IKEA，TROTTEN底架组装说明AA-2241565-4，2026-11-30取得官方PDF。 https://www.ikea.com/gb/en/assembly_instructions/trotten-underframe-for-table-top-white__AA-2241565-4-2.pdf | 仅为历史案例组装/配件及桌面连接图；各实际g仍须兼容说明/配件及供应方BOM。不将组装过程、配件质量或案例螺钉数量当零售默认值。 |
