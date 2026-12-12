---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-other-industry-specific-machinery-and-e-7b012375
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含货物负担的半干式单针平缝工业缝纫机机头套件网络零售

## 1. 范围与适用性

共同适用scope_gate、retail_gate、configuration_work及source_contract。本规范为实质产品子类和指定网络路线；案例事实不能证明另一配置或商家活动。以下全部义务适用于实际来源实例，不只适用于最终产品名称。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-other-industry-specific-machinery-and-e-7b012375 |
| classification_refs | CPC 3.0 62388; narrower |
| covered_products | 全新正品标准型中厚料半干式单针平缝工业服装缝纫机机头组件，含匹配直驱/控制箱/面板套件及原装附件/包装，不含桌板/机架，向最终私人家庭爱好用户网络零售，不限品牌。 |
| excluded_products | 家用型或装订机器、其他针迹/针数/润滑/驱动结构、不匹配或不完整套件、含桌板/机架供应边界、企业/专业/转售、二手/改装、安装/装配/通电/缝制/试机/修理、门店自提及租赁。 |
| representative_product | 制造商商品仅为结构/功能/版本的证据案例，不限定品牌、型号或来源。各配置须有自身实际放行、合同、物料清单及计量证据，案例参数不得作为默认值。 |
| production_route | 完整原装货物及原厂包装制造 -> 供应商发运 -> 实际入库/直发 -> 网络订单/支付及履约保管 -> 货运合格交付 -> 购买权益观察与责任范围内退换/修正。 |
| market_state | 首次交付为全新、未使用、完整原装配置；其实际装配/液体/包装状态按configuration_work记录。开封、退回、拒收、损失和废弃状态独立追踪。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 含货物负担的原厂包装完整全新半干式单针平缝工业缝纫机机头及匹配直驱控制套件网络零售履约 |
| How much | 一项最终有效的原始购买权益，1 Item(s) |
| How well | 与声明配置匹配、完整合格交付；保留的合格替换品仅履行同一权益一次 |
| How long or cycle | 一次首次零售履约周期，按c_clock达到政策时钟及已知索赔关闭，后续事件通过版本修正 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 含货物负担的原厂包装完整全新半干式单针平缝工业缝纫机机头及匹配直驱控制套件网络零售履约 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际类别/配置/物料清单/修订及scope_gate参数; 原装及最终权益ID; 实际制造/包装/来源关口; 含货物边界; 客户用途/渠道; 供应商/零售商/承运商/接收方/期间; 实测质量及体积状态; 原生B/D/A/X及受益归属; 适用政策时钟及已知索赔; 身份及数据缺口 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | Rule |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | 物品数量 | Item(s) | 仅c_reference定义最终计数Q。内部原生A、库存数和向量独立，绝不强制为1。 |
| m_native | 所有其他行 |  |  | 各卡按c_source用原生单位；1000kg=1t，3600s=1h，1000000000byte=1GB。包裹/整机实测质量不以目录约重替代；记录实际含水、皮重、温度和配置。换算未知即不完整。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 完整原装货物从原材料获取至实际供应商发运关口的制造，包括所有原装部件及包装；前景保管从实际发运开始，收货不表示货物零负担。 |
| starting_condition_role | 含货物负担的上游接口及实物零售采集边界 |
| product_classification_scope | CPC3.0 62388中已声明具体货物类别的较窄网络零售子集，不覆盖整个叶。须验证最终用途和网络订立/交付路线。 |
| recursive_input_rule | 内部转移和退回不得递归投入最终零售服务。每件实际原装来源保留制造资源向量及成对移动记录；重入不产生新制造。 |
| upstream_dataset_requirement | 依source_contract匹配实际对象/配置/状态、来源关口、来源哈希、原生分母D及完整资源边界；完整原装整机与其已包含部件不得并列相加。 |
| disclosure | 声明含货物边界、发运/收货/交付关口、全部原始来源历史、实际政策及时钟、资源责任者、来源边界及未完成身份。本方法规定未来适用条件，不证明商家符合条件或已发生交易。 |

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | 全新正品标准型中厚料半干式单针平缝工业服装缝纫机机头组件，含匹配直驱/控制箱/面板套件及原装附件/包装，不含桌板/机架，向最终私人家庭爱好用户网络零售，不限品牌。 采集前按厂家/场址/地区、批次/修订、实际组成/制造路线、原厂包装、放行储存及验收规格定义同质配置g。实际标准型/中厚料用途及半干润滑、针/针迹机构、电机/控制箱/面板及地区电气规格、实际油装量状态、机头与控制单元接口、原厂匹配套件放行及附件/包装物料清单；不假定控制全部内置，也不从含桌架平均数据扣减。 各g及实际来源/提供者/阶段独立建池；逐g采集实际标签、放行、匹配BOM及合同。品牌为追溯字段，案例不证明其他g。不同g不得当作等价；只以实际归属总量除对应最终有效Q一次，披露混合构成。失败前序原件即使配置不同也保留自身来源向量。 | manufacturer; un-cpc |
| retail_gate | retail | 纳入每件责任范围内原装货物的实际制造、入库/末端/逆向/重送运输、保管、拣选、包装、网络浏览/订单/支付授权/扣款/结算/失败/取消/冲正/退款/争议、人工支持及责任范围内的退回准备。供应商直发采用同一责任图。合格实物交付即结束零售库存保管，权益观察可继续。普通下游使用、客户正常包装处置及厂家独立承担的使用后保修排除；之后实际由零售商处理的原订单支持修正原池。财务退款本身既不证明实物去向，也不自动否定已保留的合格履约。 | sewing-refunds |
| configuration_work | retail | 供应原装匹配套件，零售商不装桌、不装配、不操作油液、不通电、不试缝或编程。以实际供应套件放行及液体状态证据判定完整性，不凭营销图片。未受控泄漏或实际零售商干预须先明确增修原子清单，不得假定为零。 每件/批次收货及发运前核对原装部件数量、身份、封条和可见状态，实际检验人工计入merchant_work。不允许未记录操作；全期间设备/维修/损坏/泄漏台账及现场核查证明限定活动未发生，未知即不完整。实际不兼容活动发生时保留责任和数量，先明确增修卡、协议及源规则再完成，不能静默排除。 | manufacturer |
| construction_case | retail | JUKI Canada矩阵仅支持标准型AS-MS中厚料半干式案例，与重料/微量润滑及AB型区分。Sewing Machines UK公开网络商品包含British Stand，不证明本无桌架机头套件；其整机BOM/重量/LCI不可任意扣桌架转用。必须有实际原厂匹配机头、电机、控制箱/面板、附件及包装放行和明确无桌架订单；未知即阻断适用。 | manufacturer; sewing-offer |
| source_contract | retail | 每个具体交换实例须有实际对象、责任者/提供者、配置、阶段起止、原生来源总量B及分母D、准确来源模型与哈希、直接响应与回执。完整原装来源须覆盖：实际机加工/铸造机头及针/送料/旋梭机构、电机/控制电子/箱/面板、地区配线、出厂润滑状态、原装附件及包装、至发运的原厂装配/测试；使用套件专属来源，不取含桌架整套缝纫工位的任意比例。 任何谱缺口阻止数据集完成。完整原装/资产谱与有日期的真实更换范围分开。下述每项服务均为具有完整独立可查资源谱的单一原生计量活动，不用费用替代。外包才需实际第三方合同；自营须有真实责任者及同等资源证据。不准未知综合服务，亦不准用Item(s)替代h/kg/tkm。全部卡片及提供者共用实物资源/资产组件/区间责任图，计算、存储及网络谱互斥排除已表征组件，人工排除承运/仓储来源已含人员。来源已含能源/资本/维护/印刷/运输/处理不得再次追加；独立追加范围在使用完整谱前剔除。 | manufacturer |
| packing_gate | retail | 准入的新增包装为瓦楞纸板箱、干式压敏纸胶带，以及带硅化纸离型底纸的成品印刷纸质自粘运输标签组件；原厂包装仅在货物来源计入。每种实际纸/胶带/胶黏剂结构须匹配其来源实例。其他新增包装或湿水胶带须先明确修订清单。标签来源拥有履约包装工位签收成品标签前的基材、胶黏剂、底纸、油墨及实际印刷能源/资本/废品。客户新印退回标签采用同一关口和来源规则；复用包装不再制造。该关口后，前景负责未使用废标签、剥离底纸及实际拆下标签；仍附着的标签/胶带随实物载体。标签组件来源质量包含底纸；运输包裹质量扣除已剥离底纸。 新增条件包装还包括实际针叶木托盘及低密度聚乙烯拉伸膜，分别为pallet及stretchfilm；原厂包装均仅在goods来源计制造。每个实际新投入及原厂拆下包装成员按完整物料/复合结构独立计量：允许已列瓦楞纸板、纸质包纸、纸胶带/标签/硅化底纸、针叶木托盘、LDPE膜、EPE泡沫、EPS泡沫、PP带、钢带。原厂其他材料/复合结构或实际不同组成须先增补准确原子卡及来源协议；不得把它当同名近似物或零。标签/胶带仍附着时计在父载体毛重，分离后才转为子载体；不同时叠加。 |  |
| identity_and_function | retail | 下列身份/功能/排除共同约束全部卡、协议及来源：canonical_pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-other-industry-specific-machinery-and-e-7b012375; classification_refs: CPC 3.0 62388; narrower; covered_products: 全新正品标准型中厚料半干式单针平缝工业服装缝纫机机头组件，含匹配直驱/控制箱/面板套件及原装附件/包装，不含桌板/机架，向最终私人家庭爱好用户网络零售，不限品牌。; excluded_products: 家用型或装订机器、其他针迹/针数/润滑/驱动结构、不匹配或不完整套件、含桌板/机架供应边界、企业/专业/转售、二手/改装、安装/装配/通电/缝制/试机/修理、门店自提及租赁。; representative_product: 制造商商品仅为结构/功能/版本的证据案例，不限定品牌、型号或来源。各配置须有自身实际放行、合同、物料清单及计量证据，案例参数不得作为默认值。; production_route: 完整原装货物及原厂包装制造 -> 供应商发运 -> 实际入库/直发 -> 网络订单/支付及履约保管 -> 货运合格交付 -> 购买权益观察与责任范围内退换/修正。; market_state: 首次交付为全新、未使用、完整原装配置；其实际装配/液体/包装状态按configuration_work记录。开封、退回、拒收、损失和废弃状态独立追踪。; What: 含货物负担的原厂包装完整全新半干式单针平缝工业缝纫机机头及匹配直驱控制套件网络零售履约; How much: 一项最终有效的原始购买权益，1 Item(s); How well: 与声明配置匹配、完整合格交付；保留的合格替换品仅履行同一权益一次; How long or cycle: 一次首次零售履约周期，按c_clock达到政策时钟及已知索赔关闭，后续事件通过版本修正; reference_flow_link: retail_service | un-cpc; manufacturer |
| road_gate | retail | 从供应商发运关口至责任范围内每段入库、末端、投递尝试、逆向及重送，本限定路线仅准入道路货运。包裹与托盘道路活动按实际承运商/车辆/配置/路段分别实例化，匹配准确道路来源及实测毛重质量距离。航空、铁路或水路前景运输不得暗含在道路卡内：保留实际责任，先增补该方式独立原子卡、原生采集协议及经审查来源规则，再完成该路线。完整货物制造来源内部更早的运输保留其实际方式且仅计一次。 |  |
| packing_state | retail | 每张包装卡标识一种实际完整结构，不是选择器。新增托盘投入为随订单放行的新购单程针叶木托盘，包含实际金属紧固件；它不代表租赁、共用池或循环搬运资产。循环运输/仓储托盘仅在责任者的服务资源谱中计一次，按a_drivers采集实际维护、损失、运输及容量等效寿命分配，不再将购入质量作为第二次托盘材料投入。此前已归属的同一原装包装成员退回或复用时继承历史，不产生新制造。现有卡仅准入列明结构：未涂布干态牛皮防护包纸为一种纸结构；涂塑/复合纸须先增补自身准确复合卡及来源再完成。仍附着胶带/标签包含在实测父载体内，实际分离的子质量须从父载体扣减。完整废弃原装仅拥有真实保留的组成/包装，已拆包装不再留在waste_goods或treat_goods。真实组成/附着状态分别记录并匹配处理谱。整装缺少实际组成、载体结构不同或未受控泄漏均为明确范围/清单缺口，不得当作零。 |  |
| manufacturing_drivers | retail | a_drivers制造层次须按实际过程使用，不能以干材料质量分配整个电子设备、电机、含油机器或套件。先直接归属实测组成及任务资源。共享机加工/成形/电子装配/测试/包装运行余量按实际任务实测机器活跃秒分配，待机余量按不重叠预留容量时间分配，资本按实际寿命容量暴露量分配，覆盖全部受益者。一个任务仅生产同配置时，再按独立计数的合格完整原装数分其共同余量；废品负担仍留在原任务内。混配置任务须先有配置特定实测活跃加工时间，再在各配置内除合格件数；无法分开即阻断完整来源。仅同材料加工任务内物理同质材料共输出分离使用合格干质量，绝不用来分配不同设备或部件。焓驱动仅用于有证据的实际热过程，依据实测进/出组成、质量、相态、温度及可追溯热物性数据；缺失/未知不能变为默认比热或换算。供应方来源责任者须在来源模型公开原始任务ID、资源表计、全部合格/废品量、活跃/预留/寿命区间、完整受益者总量及准确归属图。 对实际场内或上游热电联产（CHP），有用电与有用热是能源共输出，不是材料共输出或合格整机计数。先将实测各流专属直接资源留在各自流内，仅将剩余不可分共同原生资源池按同一交付关口实测有用能量分配：electricity_share=E_MJ/(E_MJ+H_MJ)，heat_share=H_MJ/(E_MJ+H_MJ)。E_MJ取实测有用输出/交付电量kWh*3.6；H_MJ=sum(mass_kg*(h_supply_MJ_per_kg-h_return_MJ_per_kg))；mass_kg仅为同一交付关口实测有用交付热载体质量，h_supply_MJ_per_kg及h_return_MJ_per_kg均固定用MJ/kg，原始kJ/kg须先除以1000。实际介质/组成、温度、压力、相态及供应/返回焓来源记录和仪表校准须匹配；不假定恒定比热。仅实际有用交付电/热进入能量分母，排弃热不得纳入，内部回收载体不得因重复流转/计量而增加第二份有用输出。保留来源仪表、同一关口/期间及全部直接/共同流受益者；不假定效率、比热、温度或干质量份额，不再次分配已归属具体流的来源。内部回收能载体按内部转移成对记录，原始资源池仅计一次；输出不计避免制造或替代信用。共同池为正但有用能量分母缺失或为零时保留未结责任，阻断完整来源。 |  |
| evidence_scope | retail | 公开原件仅支持各自案例或分类。逐g实际标签/原厂放行、完整套件/包装BOM、最终家庭用途、准确客户/商家/承运合同版本和原生来源须独立核对；不得借用他家商店期限、费用、重量、工艺、库存或LCI。所有发生/未发生均有全期签字台账及校准/对账证据。 | manufacturer; un-cpc; sewing-refunds |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 含货物负担的半干式单针平缝工业缝纫机机头套件网络零售 | required | 所有实际符合子类的网络履约 | foreground | retail_service |

### 过程：网络零售 (`retail`)

#### 输入

##### 产品流

###### 原厂包装完整全新半干式单针平缝工业缝纫机机头及匹配直驱控制套件 (`goods`)

一个保持配置特定的完整原装货物；c_goods拥有全部原装部件、制造及包装。不同原装货物分别实例化。

- 选定流: 原厂包装完整全新半干式单针平缝工业缝纫机机头及匹配直驱控制套件
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_goods/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_goods`
- 来源: `manufacturer`

###### 道路货运服务 (`freight`)

一个实际承运商/方式/配置/路段的公路货运服务，包裹与托盘服务分别实例化；c_transport固定原生活动，a_drivers固定其完整行驶/停留/空程/资本资源。

- 选定流: 道路货运服务
- 流属性/单位: 运输活动 / tkm
- 数量规则: A_freight/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_transport`

###### 订单处理计算服务 (`compute`)

一个实际配置的计算活动；含浏览及实际支付/订单各事件类型。A按实际CPU核秒/3600得core*h，独立于计算资源份额。

- 选定流: 订单处理计算服务
- 流属性/单位: 计算活动 / core*h
- 数量规则: A_compute/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_digital`

###### 订单记录数据存储服务 (`storage`)

一个实际配置存储活动，按真实半开小时积分保留字节，含失败/退款及要求保留期。

- 选定流: 订单记录数据存储服务
- 流属性/单位: 存储活动 / byte*h
- 数量规则: A_storage/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_digital`

###### 订单数据网络传输服务 (`network`)

一个实际网络路径/配置，真实传输字节/1000000000；含重传，预留待机资源独立依a_drivers分配。

- 选定流: 订单数据网络传输服务
- 流属性/单位: 数据量 / GB
- 数量规则: A_network/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_digital`

###### 零售管理与履约工作服务 (`merchant_work`)

一个责任者/配置的工作小时，实测人秒/3600，含支持、拣选、包装及责任范围内客户退回准备。完整工作场所和设备为source_contract资源，不用工资；运输/保管谱排除同一人员重复。

- 选定流: 零售管理与履约工作服务
- 流属性/单位: 时间 / h
- 数量规则: A_merchant_work/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_work`

###### 包装货物保管服务 (`warehouse`)

一个实际仓区/配置，按占用与预留并集体积时间计，仅含收货至发运/实际退回保管。完整场所/搬运资产按a_drivers，人员仅计merchant_work。

- 选定流: 包装货物保管服务
- 流属性/单位: 体积时间 / m3*h
- 数量规则: A_warehouse/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_warehouse`

###### 瓦楞纸板运输箱 (`box`)

签收成品箱关口的实际新增纸箱；来源含完整纸板、胶及加工。原装包装不在此重复。

- 选定流: 瓦楞纸板运输箱
- 流属性/单位: 质量 / kg
- 数量规则: A_box/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_packing`

###### 干式压敏纸质包装胶带 (`tape`)

实际新增供货态完整纸/胶组件，不用活化水。须记录供应商结构和有无底纸；准入胶带无底纸。

- 选定流: 干式压敏纸质包装胶带
- 流属性/单位: 质量 / kg
- 数量规则: A_tape/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_packing`

###### 含硅化纸底纸的成品印刷纸质自粘运输标签组件 (`label`)

实际新增完成印刷验收的组件，含底纸。完整印刷来源拥有验收前损失；前景验收后部件去向依c_stock。

- 选定流: 含硅化纸底纸的成品印刷纸质自粘运输标签组件
- 流属性/单位: 质量 / kg
- 数量规则: A_label/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_packing`

###### 废弃完整半干式单针平缝工业缝纫机机头及匹配直驱控制套件处理服务 (`treat_goods`)

一个实际接收者/阶段对waste_goods准确实际剩余组成及附着状态的处理，按该阶段真实验收kg；完整谱含该载体实际液体及部件处理，已拆包装排除，运输不重复。缺失组成或未受控泄漏须先补准确原子卡。

- 选定流: 废弃完整半干式单针平缝工业缝纫机机头及匹配直驱控制套件处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_goods/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`


###### 带实际附着运输标签及胶带的废瓦楞纸板箱处理服务 (`treat_board`)

此准确载体的一项实际接收方/阶段处理；按c_stock用该阶段真实验收量，完整来源谱排除另行负责的运输。

- 选定流: 带实际附着运输标签及胶带的废瓦楞纸板箱处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_board/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 分离的硅化纸标签离型底纸处理服务 (`treat_liner`)

此准确载体的一项实际接收方/阶段处理；按c_stock用该阶段真实验收量，完整来源谱排除另行负责的运输。

- 选定流: 分离的硅化纸标签离型底纸处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_liner/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃未附着印刷纸质自粘运输标签处理服务 (`treat_label`)

此准确载体的一项实际接收方/阶段处理；按c_stock用该阶段真实验收量，完整来源谱排除另行负责的运输。

- 选定流: 废弃未附着印刷纸质自粘运输标签处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_label/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 分离的干式压敏纸质包装胶带处理服务 (`treat_tape`)

此准确载体的一项实际接收方/阶段处理；按c_stock用该阶段真实验收量，完整来源谱排除另行负责的运输。

- 选定流: 分离的干式压敏纸质包装胶带处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_tape/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 新增单程针叶木货运托盘 (`pallet`)

实际首次耗用或因果废弃的新单程完整针叶木托盘，包括紧固件，且在原厂货物来源之外。追踪期初库存结转及随单放行；循环资产按packing_state及a_drivers进入责任服务资源谱，不在此按采购kg追加；未发生须有cp_packing证据。

- 选定流: 新增单程针叶木货运托盘
- 流属性/单位: 质量 / kg
- 数量规则: A_pallet/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_packing`


###### 新低密度聚乙烯拉伸包装膜 (`stretchfilm`)

实际新增加LDPE膜净质量；原厂包膜制造不重复，新旧/复用分别记录。其他树脂不得视为此膜。

- 选定流: 新低密度聚乙烯拉伸包装膜
- 流属性/单位: 质量 / kg
- 数量规则: A_stretchfilm/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_packing`

###### 废弃针叶木货运托盘处理服务 (`treat_wood_pallet`)

一个实际接收者/处理路线/阶段对准确载体的处理服务，以该阶段实际验收kg计；按c_stock保留拒收、部分处理和重新发运，运输归属单独排除已含范围。

- 选定流: 废弃针叶木货运托盘处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_wood_pallet/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃低密度聚乙烯包装薄膜处理服务 (`treat_ldpe`)

一个实际接收者/处理路线/阶段对准确载体的处理服务，以该阶段实际验收kg计；按c_stock保留拒收、部分处理和重新发运，运输归属单独排除已含范围。

- 选定流: 废弃低密度聚乙烯包装薄膜处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_ldpe/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃发泡聚乙烯防护泡沫处理服务 (`treat_epe`)

一个实际接收者/处理路线/阶段对准确载体的处理服务，以该阶段实际验收kg计；按c_stock保留拒收、部分处理和重新发运，运输归属单独排除已含范围。

- 选定流: 废弃发泡聚乙烯防护泡沫处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_epe/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃发泡聚苯乙烯防护泡沫处理服务 (`treat_eps`)

一个实际接收者/处理路线/阶段对准确载体的处理服务，以该阶段实际验收kg计；按c_stock保留拒收、部分处理和重新发运，运输归属单独排除已含范围。

- 选定流: 废弃发泡聚苯乙烯防护泡沫处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_eps/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃未涂布干态牛皮防护包纸处理服务 (`treat_paper_wrap`)

一个实际接收者/处理路线/阶段对准确载体的处理服务，以该阶段实际验收kg计；按c_stock保留拒收、部分处理和重新发运，运输归属单独排除已含范围。

- 选定流: 废弃未涂布干态牛皮防护包纸处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_paper_wrap/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃聚丙烯包装打包带处理服务 (`treat_pp_band`)

一个实际接收者/处理路线/阶段对准确载体的处理服务，以该阶段实际验收kg计；按c_stock保留拒收、部分处理和重新发运，运输归属单独排除已含范围。

- 选定流: 废弃聚丙烯包装打包带处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_pp_band/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃钢质包装打包带处理服务 (`treat_steel_band`)

一个实际接收者/处理路线/阶段对准确载体的处理服务，以该阶段实际验收kg计；按c_stock保留拒收、部分处理和重新发运，运输归属单独排除已含范围。

- 选定流: 废弃钢质包装打包带处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_steel_band/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

#### 输出

##### 产品流

###### 含货物负担的原厂包装完整全新半干式单针平缝工业缝纫机机头及匹配直驱控制套件网络零售履约 (`retail_service`)

按c_reference计一项最终有效履约；全部原始失败仍保留在分子。

- 选定流: 含货物负担的原厂包装完整全新半干式单针平缝工业缝纫机机头及匹配直驱控制套件网络零售履约
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_goods`

##### 废物流

###### 废弃完整半干式单针平缝工业缝纫机机头及匹配直驱控制套件 (`waste_goods`)

仅记录实际废弃原装的完整实际剩余组成及仍附着包装；开封/损坏/失效状态不称全新原包装。拆下包装须从母载体实测扣减后进入准确子载体，不能与整机质量重叠。c_stock记录净新生成kg而非重新发运量，仅作保管核查，不另挂背景处理；实际处理由treat_goods承担。

- 选定流: 废弃完整半干式单针平缝工业缝纫机机头及匹配直驱控制套件
- 流属性/单位: 质量 / kg
- 数量规则: G_waste_goods/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`


###### 带实际附着运输标签及胶带的废瓦楞纸板箱 (`waste_board`)

按c_stock计实物净新生成载体G，不按重复发运毛量。仅作保管核查交换，无第二次处理背景；实际处理在treat_board。真实附着/分离状态分别实例化。

- 选定流: 带实际附着运输标签及胶带的废瓦楞纸板箱
- 流属性/单位: 质量 / kg
- 数量规则: G_waste_board/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 分离的硅化纸标签离型底纸 (`waste_liner`)

按c_stock计实物净新生成载体G，不按重复发运毛量。仅作保管核查交换，无第二次处理背景；实际处理在treat_liner。真实附着/分离状态分别实例化。

- 选定流: 分离的硅化纸标签离型底纸
- 流属性/单位: 质量 / kg
- 数量规则: G_waste_liner/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃未附着印刷纸质自粘运输标签 (`waste_label`)

按c_stock计实物净新生成载体G，不按重复发运毛量。仅作保管核查交换，无第二次处理背景；实际处理在treat_label。真实附着/分离状态分别实例化。

- 选定流: 废弃未附着印刷纸质自粘运输标签
- 流属性/单位: 质量 / kg
- 数量规则: G_waste_label/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 分离的干式压敏纸质包装胶带 (`waste_tape`)

按c_stock计实物净新生成载体G，不按重复发运毛量。仅作保管核查交换，无第二次处理背景；实际处理在treat_tape。真实附着/分离状态分别实例化。

- 选定流: 分离的干式压敏纸质包装胶带
- 流属性/单位: 质量 / kg
- 数量规则: G_waste_tape/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃针叶木货运托盘 (`waste_wood_pallet`)

仅实际产生的该载体，按c_stock记录净新生质量及完整实际附着状态；无第二背景处理，处理由treat_wood_pallet承担。无发生须由全期物料/损坏/库存台账证明；身份/组成不符先改卡。

- 选定流: 废弃针叶木货运托盘
- 流属性/单位: 质量 / kg
- 数量规则: G_waste_wood_pallet/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃低密度聚乙烯包装薄膜 (`waste_ldpe`)

仅实际产生的该载体，按c_stock记录净新生质量及完整实际附着状态；无第二背景处理，处理由treat_ldpe承担。无发生须由全期物料/损坏/库存台账证明；身份/组成不符先改卡。

- 选定流: 废弃低密度聚乙烯包装薄膜
- 流属性/单位: 质量 / kg
- 数量规则: G_waste_ldpe/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃发泡聚乙烯防护泡沫 (`waste_epe`)

仅实际产生的该载体，按c_stock记录净新生质量及完整实际附着状态；无第二背景处理，处理由treat_epe承担。无发生须由全期物料/损坏/库存台账证明；身份/组成不符先改卡。

- 选定流: 废弃发泡聚乙烯防护泡沫
- 流属性/单位: 质量 / kg
- 数量规则: G_waste_epe/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃发泡聚苯乙烯防护泡沫 (`waste_eps`)

仅实际产生的该载体，按c_stock记录净新生质量及完整实际附着状态；无第二背景处理，处理由treat_eps承担。无发生须由全期物料/损坏/库存台账证明；身份/组成不符先改卡。

- 选定流: 废弃发泡聚苯乙烯防护泡沫
- 流属性/单位: 质量 / kg
- 数量规则: G_waste_eps/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃未涂布干态牛皮防护包纸 (`waste_paper_wrap`)

仅实际产生的该载体，按c_stock记录净新生质量及完整实际附着状态；无第二背景处理，处理由treat_paper_wrap承担。无发生须由全期物料/损坏/库存台账证明；身份/组成不符先改卡。

- 选定流: 废弃未涂布干态牛皮防护包纸
- 流属性/单位: 质量 / kg
- 数量规则: G_waste_paper_wrap/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃聚丙烯包装打包带 (`waste_pp_band`)

仅实际产生的该载体，按c_stock记录净新生质量及完整实际附着状态；无第二背景处理，处理由treat_pp_band承担。无发生须由全期物料/损坏/库存台账证明；身份/组成不符先改卡。

- 选定流: 废弃聚丙烯包装打包带
- 流属性/单位: 质量 / kg
- 数量规则: G_waste_pp_band/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃钢质包装打包带 (`waste_steel_band`)

仅实际产生的该载体，按c_stock记录净新生质量及完整实际附着状态；无第二背景处理，处理由treat_steel_band承担。无发生须由全期物料/损坏/库存台账证明；身份/组成不符先改卡。

- 选定流: 废弃钢质包装打包带
- 流属性/单位: 质量 / kg
- 数量规则: G_waste_steel_band/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

## 7. 分配与共产品处理

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| a_layers | retail | 每个来源阶段/组件只用一条归属路径。保留已直接归属目标的T。若B为来源毛池，先扣除所有受益者互斥实测直接部分，再分配余量：R=B-sum_j direct_j；X_target=T+R*w_target/sum_j w_j。若B已是有证据净余量，则R=B，不再扣除。须保持同层原生单位、完整受益者及非负对账。有正R但驱动缺失/为零即未结责任，不能作零。已归属目标量不得再次分配。不按收入/费用分配，不计共产品信用；真实回收产品保留实测量及处理，不抵扣避免制造。 |  |
| a_drivers | retail | 固定运行/待机/资本及全部受益者驱动，按下列服务规则与manufacturing_drivers适用，不得由后续建模任选。 采集前固定组件驱动：人工按活跃人秒；工作站运行电力按实测设备瓦秒，剩余按占用面积×时间；场所运行供热/制冷/水/清洁/废物按服务面积×时间；仓库调温保管按不重叠占用及预留m3*h；数字计算按实测CPU核秒，存储按byte*h，网络运行按字节、待机按预留带宽×时间。支付操作保留实际操作类型及时间。道路运输行驶按实测货运单元吨公里；停留/装卸按占用体积×时间；空返资源按前次载货行程所有受益者质量距离；预留未用运力按预订质量容量×时间。资本按实际容量等效预留寿命暴露量/(实际可用容量×实际寿命)；重叠占用/预留/闲置区间求并集，仅加真实未预留占用。全部受益者和未用容量仅计一次。服务原生A不乘这些资本分数，仅资源X使用。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | goods; retail_service | 原装及权益历史 |original_id；final_entitlement_id；实际配置/物料清单/修订；原装部件/包装；实际最终用途；收货/发运/交付状态；来源B/D/模型/哈希；g；实际组成身份/BOM；实际装配/液体状态；移动/保管；验收/拒收/替换；政策/时钟；损失/库存；来源组件property/native_unit；供应任务ID；资源表计；各配置合格/废品数；活跃/预留/寿命区间；热过程实测组成/相态/温度及可追溯热物性 | 逐实际关口扫描个体/批次ID并计完整配置；核查拍摄原装部件表及实际原厂装配/液体状态，不作未记录干预。对账供应商/零售商/客户/接收方签字记录及实际合同版本。供应方来源责任者保留manufacturing_drivers要求的任务ID、原始资源计量、全部合格/废品量及机器活跃/预留/寿命区间和归属图。每参考流；依c_reference、c_clock、c_goods、c_stock仅除Q一次。 | Item(s) | 每件原装、每次事件及修正 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |
| cp_transport | retail | freight | 路段及行程记录 | movement_id；配对ID；承运商/方式/车辆；实测毛重/皮重/内容物/直接及共同包装；GPS公里；载货/空驶/停留；全部受益者；容量/寿命；原生B/D/A/X |每次道路货运单元（包裹/托盘）状态变化用校准秤称量；逐路段用承运商签字扫描及GPS/路线日志；核实实际承运合同及完整谱，不用运费。 每参考流；依已列规则仅除Q一次  c_transport；a_layers；a_drivers；c_source | kg; km; tkm | 每个路段及空返行程 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |
| cp_digital | retail | compute; storage; network | 原生数字计量 | event/request_id；订单/受益者；操作类型；提供者/配置；CPU核秒；保留字节/保留区间；传输字节；预留；技术核映射；组件B/D/A/X；来源模型/哈希 |导出浏览、订单、支付授权/扣款/结算/取消/冲正/退款/失败/争议实际提供者计数器和配置日志；对账商家与支付提供者事件ID。仅凭实测提供者等效关系映射vCPU至物理容量，不假定1:1。 每参考流；依已列规则仅除Q一次  a_layers；a_drivers；c_source | core*h; byte*h; GB | 每事件及计量区间 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |
| cp_work | retail | merchant_work | 责任人工工作 | person/task_id；起止；活跃秒；责任者/场址；全部受益任务；设备/空间区间；运行B/D；资本完整寿命/容量；来源谱与哈希；客户准备 |有日期任务工时、观察交叉核查及校准工作场所分表；调查实际设备、面积及共享/房东系统。并行人员与映射资产区间分开。实际客户责任退回印刷/包装人工和资源仅计一次。 每参考流；依已列规则仅除Q一次  a_layers；a_drivers；c_source | h | 每人员任务及仪表区间 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |
| cp_warehouse | retail | warehouse | 实物保管单元 | zone_id；原装/部件；实测米尺寸；m3体积；占用/预留半开小时；全部受益者；温度；实际设施B/D/X；容量/寿命 |用校准尺/仓区图测包装对象占用外尺寸及指定仓单元容量；实际保管扫描及预留记录附时间。无交付后客户保管。供应商直发仍保留实际来源仓库证据。 每参考流；依已列规则仅除Q一次  a_layers；a_drivers；c_source；c_stock | m3*h | 每保管/预留区间 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |
| cp_packing | retail | box; tape; label; pallet; stretchfilm | 新增材料部件台账 | member/lot_id；实际材料/胶黏剂/底纸/纸定量；责任者/印刷关口；供应来源B/D/模型/哈希；期初/新收货/转入/首次耗用/新废弃/转出/期末kg；因果订单/原装ID；新增/复用/单程或循环资产状态；木材/紧固件/树脂/泡沫/打包带组成；含水基准/方法/皮重；标签剥离/附着/拆除；发生/未发生证据 | 用校准秤逐成员/批次称毛重及皮重，测实际木材/纸含水并记录湿/干基及供应方可追溯测量方法，不用固定含水或名义密度。核实完整托盘紧固件、LDPE树脂及原装拆下泡沫/带/包纸真实组成；复合物不当纯材料。称标签组件剥前量及剥后底纸，包装工位签收成品；识别印刷责任者及同来源全部任务。按packing_state、c_stock及c_amounts对账各件首次耗用、因果废弃和期初/末库存；每参考流仅除Q一次。 | kg | 每新增/复用/废弃批次、库存变动及实际包装事件 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |
| cp_waste | retail | 所有废物及处理行 | 载体生成及处理阶段 | origin/member_id；母子关系；实际组成/状态；接收方/许可/过程；期初/新生成/重入/转移/期末/遗失；阶段验收/拒收kg；部分去向；处理B/D/A/X；运输责任者 |生成及每个保管/接收关口用校准皮/毛重；接收方签字地磅及阶段日志含拒收/部分处理。原厂包装依真实结构追踪：与列明载体不同须实例化独立准确载体，不把复合物虚构为均质材料。实物移动输出仅作保管核查；处理投入仅一次拥有实际处理。 每参考流；依已列规则仅除Q一次  c_stock；a_layers；a_drivers；c_source | kg | 每起源、移动及处理阶段 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_reference | retail_service | 在已关闭的声明池内Q=sum_e v_e：仅最终保留的合格完整权益v_e=1，仅有证据最终取消或拒收的权益v_e=0。结果未定时v_e不赋值，最终Q及完整每参考流结果不可用；单独报告未定计数和正资源未结责任，不得以零替代。替换发运履行同一权益，绝不增加Q。最终配置轴e与每件原装o分开。已关闭Q=0但有正资源的层仍留在组合分子中；所有应归属原始分子之和仅除完整匹配Q之和一次，不得删掉失败层或平均比率。 | v_e; entitlement_id | Q |  |
| c_clock | retail_service | 下单时保留各项实际有日期零售政策、客户类型、合法约定例外及责任。每项退回/取消/短缺/损坏通知时钟记录触发时刻、持续量、日历日/工作日单位、节假日及时区；分别计算截止，采用最晚者，且全部已知原始索赔及责任实物移动对账后才关闭。冲突/未知时钟使结果不完整；不用任何案例退回或保证期限作默认。普通下游保修不是零售库存时钟；后续责任事件通过版本重开原始责任。 | policy; trigger; duration; calendar; timezone; claims | 关闭的权益观察 | sewing-refunds |
| c_goods | goods | 按不可变原装对象/配置/批次计新原装数N。每个原生资源组件k，原装向量W_ok=B_ok/D_o，来源为匹配的供应商发运完整谱；D_o为独立实测合格原装数。整向量仅一次归属于最终权益原装或因果失败/遗失原装，内部转移/退回继承向量。期初/期末未售及外转原装将完整向量交真实责任者，不假定属于目标销售。不可分联合来源向量责任未解即阻止完成；不得任意分摊部分制造。制造废品/良率已在B、D内，不再追加。 | B_ok; D_o; original_id; ownership | 原装计数台账及组件原生货物向量 |  |
| c_source | 全部服务及材料投入 | 按a_layers从原始活动独立推导服务原生活动A_target。每个k按a_layers/a_drivers从原生B、D推导X_target,k。再f_k=X_target,k/A_target，n=A_target/Q；n*f_k=X_target,k/Q，仅归一化一次。材料来源采用f_k=B_k/D_native与实测目标合格kg或Item(s)，验收前废品保留在B。不得混用提供者配置，不得将资源/寿命分数乘到A。X>0但A=0或Q=0保留未结分子；有效分母出现前无完整单位结果。 仅对goods，唯一完整原装系数为c_goods已经得到的f_goods,o,k=W_ok=B_ok/D_o，单位是每合格原装的资源k。每个准确原装/来源/配置实例o的N_o为c_amounts在A_goods中的应归属原装计数，包含结转或失败原装责任；其最终货物贡献为N_o*W_ok/Q，对互斥实际o实例求和。上述通用材料来源B_k/D_native规则不得再次除W_ok：不得重复除D_o或Q，不得重建并列第二份整货背景来源，也不得再加完整原装已拥有的组成向量。 | B; D; A; X; Q; N_o; W_ok | 原生来源系数及最终量 |  |
| c_transport | freight | 每个实际移动路段A=sum(货运单元（包裹/托盘）实测毛kg/1000×GPS/发运日志km)；kg仅含实际运载货物和附着包装。记录温度/含水/皮重；厂家约重不作实测。混合道路货运单元内：b_i=实测内容物_i+直接包装_i；共同包装_i=共同包装总量×b_i/sum b_j，再货运单元份额=(b_i+共同包装_i)/实际总毛重。共同质量>0但b为零即不完整。全部投递尝试、逆向及空返资源按a_drivers纳入；来源已含空驶时不得再乘空程系数。 | gross_kg; tare; distance; b_i; source_scope | 实测吨公里及应归属运输资源 |  |
| c_stock | 货物及废物 | 完整原装计数、每种部件/载体原生kg及原生资源向量分别建账，每个平衡式各项须与所属账本同属性同单位。原装计数处置记录被处置完整原装件数，绝不是kg。每个互斥保管/部件账本：期初+新收货+外部重入+内部入=合格交付+转供应商+内部出+新处置+期末+有记录遗失。仅凭实测原装/部件ID及同状态称重关联计数和质量，不用目录默认。内部移动配对，合格交付结束零售库存保管。每种废物载体kg：期初暂存+新生成+外部重入+转入=处理验收+转出+期末暂存+有记录遗失。每个实物起源只计一次新生成，接收方拒收/重发不产生新废物。实际拆下标签、打包带、泡沫、包纸或托盘时，将其实测质量从剩余父载体移至准确真实子载体，不产生第二次制造或载体重叠。阶段处理仅用实际验收kg和真实部分过程一次，重发不得重复套完整处理系数。未售货物及未耗用新增包装将原始制造向量结转至真实下一责任者，含以后才放行的期初库存。 | member_id; movement_id; custody; generation; accepted_stage; vector | 有符号计数/质量平衡及资源归属 |  |
| c_amounts | retail | A_goods计c_goods将继承制造向量归属目标的完整原厂新原装件数，含期初库存放行及因果失败/遗失前序件。A_box、A_tape、A_label、A_pallet、A_stretchfilm为首次用于目标原装或因果归属目标而废弃的新材料实际原生kg，包含已结转来源向量的期初新材料库存实际耗用。已采购/验收但未耗用期末库存及转给其他责任者的量不计目标耗用；原厂包装及复用成员在此不再制造。cp_packing按期初+新收货+转入=首次耗用+新废弃+转出+期末对账，分别保留因果归属。A_freight为实际道路tkm，计算/存储/网络/人工/仓储依a_layers独立计原生计量活动；A_treat_carrier为阶段验收kg。G_waste_carrier为c_stock下实物起源净新生成kg，不含重入/转移。每个原生分子仅除最终完整Q一次，c_source系数仅用一次；分母未知或为零但有正资源时保持未结。 | native_card_numerators; Q | 每参考流的原生卡数量 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | retail | 每个实际流实例（包括最终参考流）须有准确官方直接身份，含中英文名、状态、方向/类型/属性/单位、基本流介质及响应与回执哈希。当前具体流身份未绑定；完成各manifest条件后才可称数据集完整。计数支持仅绑定流属性和单位组。 | 每个独特实例的准确原始响应、回执与来源哈希 |
| q_complete | retail | 每个完整对象/服务谱须逐项列明并对账全部阶段实际电力、热、燃料、水、清洁、卫生、制冷剂/排放、耗材、资本、维护、损失、废物及提供者分包。通过全期责任者签字台账、发票、仪表区间及设施/设备调查判断发生/未发生，含房东/共享/待机系统。不存在须有证据；数量、D、政策、路线、身份或提供者谱缺失均为未知，不作零。候选现场量可待采，方法及驱动不可留任选。 | 覆盖矩阵；仪表校准证书；组件台账；来源模型与哈希 |
| q_time | retail | 采集前声明实际完整池期、全部场所/提供者/时区及半开区间；按事件/资产/人员/容量单元ID对重叠求并集。原始总量与台账及期初/末状态对账。分别保留仪表精度、缺失、来源代表性及其他实际配置的不确定性界限；不用虚构默认或费用替代。 | 期间声明；区间对账；不确定性登记 |

## 9. 校验规则

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| v_qualifiers | retail | 每个必需限定信息须记录在数据集元数据/过程说明/参考备注或等效字段。核查行/协议/来源ID均可解析、实际实例身份与名称/类型/状态/单位匹配、双语义务保留、一次归一化、来源归属完整及全部平衡。任何身份/数据/时钟/来源未解或正资源零分母使数据集不完整；候选方法不代表合规批准。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | unit_process |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 功能、关口及来源边界匹配的声明子类/配置特定含货物零售比较 |
| excluded_use | 整叶覆盖；产品使用寿命声明；零售商/法律/科学认证；不同配置等价；身份未绑定却称完整结果 |
| required_metadata | 全部必需限定信息；实际原装及最终配置双轴；原始B/D/A/X/Q及来源哈希 |
| required_quality_disclosure | 覆盖/未发生证据、未结责任、身份缺口、时钟、计量不确定性及来源代表性 |
| update_trigger | 实际产品/材料/路线/提供者/政策/来源变化或原始后续事件 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc | official_guidance | UNSD CPC Version 3.0 62388; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62388 | 仅支持分类范围解释，不证明实际商品/渠道/计量或整个叶等价。 |
| manufacturer | handbook | JUKI Canada, DDL-8000A Series, 制造商产品／型号表. https://juki.ca/ddl-8000a-series | 制造商结构/功能/地区版本的案例及反证，仅此；不证明实际库存、渠道合同、数量、BOM、LCI、法律或安全合规。实际标签/用途限制及供应放行必须逐g验证。 |
| sewing-refunds | standard | https://sewingmachinesuk.co.uk/policies/refund-policy | Sewing Machines UK退款政策；仅为退回授权/实物检验及买方承担退回的案例；须采集准确机头套件/客户合同及全部时钟，不设期限或费用默认。 |
| sewing-offer | handbook | https://sewingmachinesuk.co.uk/products/juki-simply-smart-ddl-8000a-series | 实际网络商品含British Stand，仅作不同供应边界的反证，不证明无桌架套件库存、实际交易或完整制造谱。 |
