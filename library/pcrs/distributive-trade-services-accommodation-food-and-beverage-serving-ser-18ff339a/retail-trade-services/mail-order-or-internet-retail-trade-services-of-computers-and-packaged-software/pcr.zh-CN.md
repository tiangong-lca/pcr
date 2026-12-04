---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-computers-and-packaged-software
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含货物负担的ARM片上系统迷你台式计算机网络零售

## 1. 范围与适用性

共同适用scope_gate、retail_gate、configuration_work及source_contract。本规范为实质产品子类和指定网络路线；案例事实不能证明另一配置或商家活动。以下全部义务适用于实际来源实例，不只适用于最终产品名称。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-computers-and-packaged-software |
| classification_refs | CPC 3.0 62384; narrower |
| covered_products | 全新原厂标准配置ARM片上系统迷你台式计算机，含集成CPU/GPU、统一内存、内置固态存储、以太网、完整地区电源线及原厂包装，经互联网下单销售给最终消费者。品牌型号为追溯参数。 |
| excluded_products | 其他处理器架构/形态；按单定制、翻新、演示或二手计算机；单售软件/许可证、安装/升级、转售批发、门店自提、租赁及普通下游使用。 |
| representative_product | 制造商商品仅为结构/功能/版本的证据案例，不限定品牌、型号或来源。各配置须有自身实际放行、合同、物料清单及计量证据，案例参数不得作为默认值。 |
| production_route | 完整原装货物及原厂包装制造 -> 供应商发运 -> 实际入库/直发 -> 网络订单/支付及履约保管 -> 货运合格交付 -> 购买权益观察与责任范围内退换/修正。 |
| market_state | 首次交付为全新、未使用、完整原装配置；其实际装配/液体/包装状态按configuration_work记录。开封、退回、拒收、损失和废弃状态独立追踪。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 含货物负担的含原装电源线及原厂包装的完整全新ARM片上系统迷你台式计算机网络零售履约 |
| How much | 一项最终有效的原始购买权益，1 Item(s) |
| How well | 与声明配置匹配、完整合格交付；保留的合格替换品仅履行同一权益一次 |
| How long or cycle | 一次首次零售履约周期，按c_clock达到政策时钟及已知索赔关闭，后续事件通过版本修正 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 含货物负担的含原装电源线及原厂包装的完整全新ARM片上系统迷你台式计算机网络零售履约 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际类别/配置/物料清单/修订及scope_gate参数; 原装及最终权益ID; 实际制造/包装/来源关口; 含货物边界; 客户用途/渠道; 供应商/零售商/承运商/接收方/期间; 实测质量及体积状态; 原生B/D/A/X及受益归属; 适用政策时钟及已知索赔; 身份及数据缺口 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | 物品数量 | Item(s) | 仅c_reference定义最终计数Q。内部原生A、库存数和向量独立，绝不强制为1。 |
| m_native | 所有其他行 |  |  | 各卡按c_source用原生单位；1000kg=1t，3600s=1h，1000000000byte=1GB。包裹/整机实测质量不以目录约重替代；记录实际含水、皮重、温度和配置。换算未知即不完整。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 完整原装货物从原材料获取至实际供应商发运关口的制造，包括所有原装部件及包装；前景保管从实际发运开始，收货不表示货物零负担。 |
| starting_condition_role | 含货物负担的上游接口及实物零售采集边界 |
| product_classification_scope | CPC3.0 62384中已声明具体货物类别的较窄网络零售子集，不覆盖整个叶。须验证最终用途和网络订立/交付路线。 |
| recursive_input_rule | 内部转移和退回不得递归投入最终零售服务。每件实际原装来源保留制造资源向量及成对移动记录；重入不产生新制造。 |
| upstream_dataset_requirement | 依source_contract匹配实际对象/配置/状态、来源关口、来源哈希、原生分母D及完整资源边界；完整原装整机与其已包含部件不得并列相加。 |
| disclosure | 声明含货物边界、发运/收货/交付关口、全部原始来源历史、实际政策及时钟、资源责任者、来源边界及未完成身份。本方法规定未来适用条件，不证明商家符合条件或已发生交易。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | 全新原厂标准配置ARM片上系统迷你台式计算机，含集成CPU/GPU、统一内存、内置固态存储、以太网、完整地区电源线及原厂包装，经互联网下单销售给最终消费者。品牌型号为追溯参数。 采集前按厂家/场址/地区、批次/修订、实际组成/制造路线、原厂包装、放行储存及验收规格定义同质配置g。片上系统代际及CPU/GPU配置、内存、固态存储、网络选件、地区电源线规格、随附操作系统权益、主板/机壳/电源/散热物料清单、修订、实际来源及包装。不得把不同架构或容量视为等价。 各g及实际来源/提供者/阶段独立建池；逐g采集实际标签、放行、匹配BOM及合同。品牌为追溯字段，案例不证明其他g。不同g不得当作等价；只以实际归属总量除对应最终有效Q一次，披露混合构成。失败前序原件即使配置不同也保留自身来源向量。 | manufacturer; un-cpc |
| retail_gate | retail | 纳入每件责任范围内原装货物的实际制造、入库/末端/逆向/重送运输、保管、拣选、包装、网络浏览/订单/支付授权/扣款/结算/失败/取消/冲正/退款/争议、人工支持及责任范围内的退回准备。供应商直发采用同一责任图。合格实物交付即结束零售库存保管，权益观察可继续。普通下游使用、客户正常包装处置及厂家独立承担的使用后保修排除；之后实际由零售商处理的原订单支持修正原池。财务退款本身既不证明实物去向，也不自动否定已保留的合格履约。 |  |
| configuration_work | retail | 仅准入零售商不通电、不安装/升级软件、不改硬件的未开封原厂标准配置发运。以签字批次放行及实际外封/标签核对完整随附件；目录内容不是库存实测。出厂软件准备归完整货物来源。 每件/批次收货及发运前核对原装部件数量、身份、封条和可见状态，实际检验人工计入merchant_work。不允许未记录操作；全期间设备/维修/损坏/泄漏台账及现场核查证明限定活动未发生，未知即不完整。实际不兼容活动发生时保留责任和数量，先明确增修卡、协议及源规则再完成，不能静默排除。 | manufacturer |
| source_contract | retail | 每个具体交换实例须有实际对象、责任者/提供者、配置、阶段起止、原生来源总量B及分母D、准确来源模型与哈希、直接响应与回执。完整原装来源须覆盖：至发运的实际半导体制造/封装、线路板制造装配、内存/存储、机壳、电源、散热、地区电源线、出厂软件准备及原厂包装。各实际阶段/配置须有完整独立可查来源，不用泛称计算机质量代替。 任何谱缺口阻止数据集完成。完整原装/资产谱与有日期的真实更换范围分开。下述每项服务均为具有完整独立可查资源谱的单一原生计量活动，不用费用替代。外包才需实际第三方合同；自营须有真实责任者及同等资源证据。不准未知综合服务，亦不准用Item(s)替代h/kg/tkm。全部卡片及提供者共用实物资源/资产组件/区间责任图，计算、存储及网络谱互斥排除已表征组件，人工排除承运/仓储来源已含人员。来源已含能源/资本/维护/印刷/运输/处理不得再次追加；独立追加范围在使用完整谱前剔除。 | manufacturer |
| packing_gate | retail | 新增包装限于分别实测的瓦楞纸板运输箱、无底纸干式压敏纸胶带、带硅化纸底纸的成品印刷纸质自粘标签组件、条件使用的LDPE拉伸膜，以及随本权益交付给客户、不返还的实际新增针叶木货运托盘。原厂包装制造仅在goods内计入。其他新增材料，包括新购EPE/EPS泡沫或PP/钢带及湿水胶带，须先明确修订原子清单、来源和协议再完成；已有泡沫/带废物卡仅追踪实际拆下的原厂部件，不能据此漏掉新增投入。复用或循环托盘保留实际责任者，其完整制造、维护及寿命终结资源谱归实际负责的运输/保管活动，依a_drivers以实际预留容量×时间在实测服务寿命内分配，不作为pallet中的新托盘质量。同一托盘资源组件在全部谱及新单向托盘卡间去重。实测真实紧固件、木材身份/处理/含水和包装组成；实际不同托盘须有自身准确来源/卡。标签来源拥有成品标签签收前基材、胶、底纸、油墨及实际印刷/资本/废品；签收后追踪未用废品、剥离底纸和实际拆下标签。原装/复用材料不再制造。附着标签/胶带属于实际父载体，该载体来源实例须包含准确组成，否则完成前明确增修复合载体卡。分离标签/胶带须先从父载体扣除质量才生成子载体。未涂布纸防护包纸卡仅准入有证据的未涂布纸；涂层/复合膜/蜡衬包纸须有自身准确复合卡和来源。商品网页不证明实际包装数量或未发生条件。 |  |
| contract_and_cohort | retail | 第11节来源仅为分类、商品结构或商家政策案例。具体来源实例准入前，须采其实际有日期合同或同等责任者声明、供应商发运/零售接收/合格交付状态、事件ID和实际责任图。某商家来源不能证明其他商家政策或本商品实际售出。本规范采集/计算/分配规则是声明的候选方法，不是厂家发布的LCI系数或独立核实的法律。保留每个实际订单/库存队列及全部来源受益者；失败浏览/订单/支付和无成交共享资源仍按其实测活动/资源驱动归属至符合条件类别，Q=0时保留，不能因未完成订单ID而删除。 | online-delivery; online-returns |
| identity_and_function | retail | 下列身份/功能/排除共同约束全部卡、协议及来源：canonical_pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-computers-and-packaged-software; classification_refs: CPC 3.0 62384; narrower; covered_products: 全新原厂标准配置ARM片上系统迷你台式计算机，含集成CPU/GPU、统一内存、内置固态存储、以太网、完整地区电源线及原厂包装，经互联网下单销售给最终消费者。品牌型号为追溯参数。; excluded_products: 其他处理器架构/形态；按单定制、翻新、演示或二手计算机；单售软件/许可证、安装/升级、转售批发、门店自提、租赁及普通下游使用。; representative_product: 制造商商品仅为结构/功能/版本的证据案例，不限定品牌、型号或来源。各配置须有自身实际放行、合同、物料清单及计量证据，案例参数不得作为默认值。; production_route: 完整原装货物及原厂包装制造 -> 供应商发运 -> 实际入库/直发 -> 网络订单/支付及履约保管 -> 货运合格交付 -> 购买权益观察与责任范围内退换/修正。; market_state: 首次交付为全新、未使用、完整原装配置；其实际装配/液体/包装状态按configuration_work记录。开封、退回、拒收、损失和废弃状态独立追踪。; What: 含货物负担的含原装电源线及原厂包装的完整全新ARM片上系统迷你台式计算机网络零售履约; How much: 一项最终有效的原始购买权益，1 Item(s); How well: 与声明配置匹配、完整合格交付；保留的合格替换品仅履行同一权益一次; How long or cycle: 一次首次零售履约周期，按c_clock达到政策时钟及已知索赔关闭，后续事件通过版本修正; reference_flow_link: retail_service | un-cpc; manufacturer |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 含货物负担的ARM片上系统迷你台式计算机网络零售 | required | 所有实际符合子类的网络履约 | foreground | retail_service |

### 过程：网络零售 (`retail`)

#### 输入

##### 产品流

###### 含原装电源线及原厂包装的完整全新ARM片上系统迷你台式计算机 (`goods`)

一个保持配置特定的完整原装货物；c_goods拥有全部原装部件、制造及包装。不同原装货物分别实例化。

- 选定流: 含原装电源线及原厂包装的完整全新ARM片上系统迷你台式计算机
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_goods/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_goods`
- 来源: `manufacturer`

###### 货运运输服务 (`freight`)

一个实际承运商、运输方式、车辆/配置和移动路段，包裹、托盘及其他实际货运腿分别实例化。c_transport固定实测吨公里，a_drivers归属匹配方式的行驶、停留、空程/预留运力及资本资源；运费标量不是此活动。

- 选定流: 货运运输服务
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

###### 废弃原装ARM片上系统迷你台式计算机载体处理服务 (`treat_goods`)

一个实际接收者、处理路线和阶段服务，接收waste_goods定义的实测废弃货物载体及保留组成。按实际阶段验收kg及部分处理，不按完整新设备质量或重复发运毛量；排除独立负责运输和已在别处处理的拆下部件。

- 选定流: 废弃原装ARM片上系统迷你台式计算机载体处理服务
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

###### 随权益交付的新不返还针叶木货运托盘 (`pallet`)

实际新增、随权益作为包装交付的不返还完整针叶木托盘，不在goods原厂包装内；其来源含真实紧固件及木材处理/含水。复用/循环资产依packing_gate由完整寿命运输/保管谱承担，不能因没有新材料量而漏计。归属此质量一次前对账来源范围及责任者。

- 选定流: 随权益交付的新不返还针叶木货运托盘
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

###### 废弃未涂布纸防护包纸处理服务 (`treat_paper_wrap`)

对准确未涂布纸包纸的一项实际接收者/阶段处理服务，依c_stock以实际阶段验收kg计。涂层/复合膜/蜡衬包纸或该准确来源未含附着材料，须完成前明确独立复合卡及来源。

- 选定流: 废弃未涂布纸防护包纸处理服务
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

###### 含货物负担的含原装电源线及原厂包装的完整全新ARM片上系统迷你台式计算机网络零售履约 (`retail_service`)

按c_reference计一项最终有效履约；全部原始失败仍保留在分子。

- 选定流: 含货物负担的含原装电源线及原厂包装的完整全新ARM片上系统迷你台式计算机网络零售履约
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_goods`

##### 废物流

###### 废弃原装ARM片上系统迷你台式计算机载体 (`waste_goods`)

仅为实测状态的实际废弃原装载体，不再声称仍为全新、未开封或完整可售状态。称实际保留部件及附着原厂包装，排除所有独立拆下部件/包装质量，依c_stock对账实际BOM。净新起源G仅作保管核查，无额外处理背景；treat_goods仅承担匹配实际阶段处理。未覆盖的拆解部件或泄漏须先明确原子修订再完成。

- 选定流: 废弃原装ARM片上系统迷你台式计算机载体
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

###### 废弃未涂布纸防护包纸 (`waste_paper_wrap`)

仅为实际拆下、有结构和含水状态证据的原厂未涂布纸防护包纸，不是令包纸选择器、涂层/复合替代物或默认值。依c_stock计净新起源kg；真实附着部件仅在准确匹配复合来源/卡中保留。处理仅由treat_paper_wrap计一次。

- 选定流: 废弃未涂布纸防护包纸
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

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_layers | retail | 每个来源阶段/组件只用一条归属路径。保留已直接归属目标的T。若B为来源毛池，先扣除所有受益者互斥实测直接部分，再分配余量：R=B-sum_j direct_j；X_target=T+R*w_target/sum_j w_j。若B已是有证据净余量，则R=B，不再扣除。须保持同层原生单位、完整受益者及非负对账。有正R但驱动缺失/为零即未结责任，不能作零。已归属目标量不得再次分配。不按收入/费用分配，不计共产品信用；真实回收产品保留实测量及处理，不抵扣避免制造。 |  |
| a_drivers | retail | 采集前固定组件驱动：人工按活跃人秒；工作站运行电力按实测设备瓦秒，剩余按占用面积×时间；场所运行供热/制冷/水/清洁/废物按服务面积×时间；仓库调温保管按不重叠占用及预留m3*h；数字计算按实测CPU核秒，存储按byte*h，网络运行按字节、待机按预留带宽×时间。支付操作保留实际操作类型及时间。运输行驶按实测包裹吨公里；停留/装卸按占用体积×时间；空返资源按前次载货行程所有受益者质量距离；预留未用运力按预订质量容量×时间。资本按实际容量等效预留寿命暴露量/(实际可用容量×实际寿命)；重叠占用/预留/闲置区间求并集，仅加真实未预留占用。全部受益者和未用容量仅计一次。服务原生A不乘这些资本分数，仅资源X使用。 制造材料组件按实际干态组成质量；加工运行余量按实测机器活跃秒，待机按预留机器容量×时间。热处理批次余量按实际质量/组成/温度/相态实测投料焓，不假定温度或比热。印刷基材/胶/油墨先按直接实测质量；印刷运行余量按全部同来源任务实际机器活跃秒。印刷资本按实际容量等效寿命暴露量。加工废品/共产品为实测互斥原始部件。制造按以下层次仅归属一次：先归属实测直接组件；再按上述机器秒/预留容量/焓驱动，将各运行/待机/热余量池归属至真实批次/任务；最后才将任务内不可避免的共同余量按共同生产的合格共输出干质量拆分。质量拆分不得替代前一步批次/任务驱动，也不得重新分配直接组件。废品负担保留在原任务池；良率为零但有正资源保留未结责任。货物/包装谱须可查这些固定上游驱动及全部受益者。 此任务内干质量拆分仅适用于材料共输出，绝不适用于能源载体。实际存在上游或场内热电联供时，先将独立实测直接资源流归属于其实际电力或有用热输出；仅把不可分的共同原生资源余量按同一交付关口实测有用能量拆分：electricity_share=useful_electricity_MJ/(useful_electricity_MJ+useful_heat_MJ)，heat_share=useful_heat_MJ/(useful_electricity_MJ+useful_heat_MJ)。useful_electricity_MJ=实际交付electricity_kWh*3.6；useful_heat_MJ=实际交付carrier_mass_kg*(supply_enthalpy_MJ_per_kg-return_enthalpy_MJ_per_kg)，采用匹配实测组成、温压/相态、供回状态、真实流量及仪表证据。不假定换算效率、温度或比热，不按干质量分配能源输出，出口不计避免生产信用。内部回收能源载体用成对转移仅一次保留同一来源资源责任，不重复追加其继承资源向量。共同池为正但有用能量分母缺失或为零时仍未解并阻断完整数据集。supply_enthalpy_MJ_per_kg及return_enthalpy_MJ_per_kg均为匹配同关口实测供回焓，单位MJ/kg；原始kJ/kg须先除1000转为MJ/kg再算热量。useful_heat_MJ仅含实际有用交付热，排弃/弃散热不进入分母。记录实际介质身份/组成、匹配供回温度/压力/相态、焓来源/方法及经校准质量/能量仪表；不假定常数比热、温度或效率。 |  |
| a_electronics | goods; compute; storage; network | 对于半导体/电子制造，本规则优先于a_drivers按共同干质量分配的通用规则。先保留直接计量材料/配方组件。剩余半导体化学耗材池按实际加工晶圆面积×有记录工序遍数在真实任务间分配；运行设备能源先按实测活跃设备秒归属至实际任务。对不可避免的共同批次/任务，再将上述共同余量按共同加工合格半导体输出的功能芯片面积拆分，真实良率及废芯片负担留在任务来源。待机及资本池按实际预留设备容量×时间占可用寿命容量的份额分配，它们是独立池，不额外乘到晶圆原生活动。线路板加工的剩余工艺耗材池按实际加工拼板面积×有记录遍数分配，运行能源按实测活跃机器秒，任务内不可避免共同拼板余量按合格板面积拆分。电子装配/测试运行余量按各真实任务活跃设备秒，待机/资本按预留容量×时间。每个池/归属层只应用一个指定驱动，同一余量不得重复相乘面积和时间份额。技术、配方、节点、基板、结构、地区及来源版本分开。来源准入前须记录原始B/D、全部受益者、良率、各实测面积/遍数/时间/容量驱动和直接/余量分类；驱动证据缺失即不完整，不用泛称计算机每kg系数。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | goods; retail_service | 原装及权益历史 | original_id；final_entitlement_id；g；实际配置/物料清单/修订；原装部件/包装；实际最终用途；实际组分身份/BOM；实际装配/液体状态；供应商发运/零售接收/客户交付状态；来源B/D/模型/哈希；移动/保管；验收/拒收/替换；实际合同/政策版本；触发/时长/日历/节假日/时区；最终实物及财务去向；损失/期初/期末库存；继承向量及成对归属修正 | 各实际供应商发运、零售接收、发运前及客户交付关口扫描原件/批次和权益ID；核对签字原厂放行部件表、外封/标签、实际装配/液体状态及匹配BOM，不作被排除开封或测试。下单时及后续每项实物/财务事件记录实际合同及时钟；用供应商/商家/承运商/客户/接收方签字证据分别对账件数、质量及继承来源向量归属。依c_reference、c_clock、c_goods、c_stock，仅除Q一次，每参考流。 | Item(s) | 每件原装、每次事件及修正 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |
| cp_transport | retail | freight | 路段及行程记录 | movement_id；配对ID；承运商/方式/车辆；实测毛重/皮重/内容物/直接及共同包装；GPS公里；载货/空驶/停留；全部受益者；容量/寿命；原生B/D/A/X；质量状态温度/含水；附着包装状态；称量仪器/校准；距离证据；计量不确定性 | 每次包裹状态变化用校准秤称量；逐路段用承运商签字扫描及GPS/路线日志；核实实际承运合同及完整谱，不用运费。 每参考流；依已列规则仅除Q一次  c_transport；a_layers；a_drivers；c_source | kg; km; tkm | 每个路段及空返行程 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |
| cp_digital | retail | compute; storage; network | 原生数字计量 | event/request_id；订单/受益者；操作类型；提供者/配置；CPU核秒；保留字节/保留区间；传输字节；预留；技术核映射；组件B/D/A/X；来源模型/哈希 |导出浏览、订单、支付授权/扣款/结算/取消/冲正/退款/失败/争议实际提供者计数器和配置日志；对账商家与支付提供者事件ID。仅凭实测提供者等效关系映射vCPU至物理容量，不假定1:1。 每参考流；依已列规则仅除Q一次  a_layers；a_drivers；c_source | core*h; byte*h; GB | 每事件及计量区间 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |
| cp_work | retail | merchant_work | 责任人工工作 | person/task_id；起止；活跃秒；责任者/场址；全部受益任务；设备/空间区间；运行B/D；资本完整寿命/容量；来源谱与哈希；客户准备 |有日期任务工时、观察交叉核查及校准工作场所分表；调查实际设备、面积及共享/房东系统。并行人员与映射资产区间分开。实际客户责任退回印刷/包装人工和资源仅计一次。 每参考流；依已列规则仅除Q一次  a_layers；a_drivers；c_source | h | 每人员任务及仪表区间 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |
| cp_warehouse | retail | warehouse | 实物保管单元 | zone_id；原装/部件；实测米尺寸；m3体积；占用/预留半开小时；全部受益者；温度；实际设施B/D/X；容量/寿命 |用校准尺/仓区图测包装对象占用外尺寸及指定仓单元容量；实际保管扫描及预留记录附时间。无交付后客户保管。供应商直发仍保留实际来源仓库证据。 每参考流；依已列规则仅除Q一次  a_layers；a_drivers；c_source；c_stock | m3*h | 每保管/预留区间 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |
| cp_packing | retail | box; tape; label; pallet; stretchfilm | 新增材料部件台账 | member/lot_id；实际完整材料/胶/底纸/定量/BOM；新增/原装/复用/循环状态；托盘责任者/返还性/寿命/容量；实际紧固件/木材处理/含水；干态及接收态质量；实测水分方法/校准；责任者/印刷关口；来源B/D/模型/哈希；验收/领用/未用/复用/拒收质量；父子附着/剥离/拆下状态；全期发生/未发生证据；未用期初；新收货；转入；首次耗用；因果未用报废；转出；未用期末；原始成员/来源/责任者；来源状态变化；目标权益 | 各实际新增材料验收/领用、退回包装及原厂部件拆下关口用校准秤和真实逐成员皮重，取匹配批次完整组成及水分方法。需要干/接收态换算时，对匹配代表性供应样品按有文件验证的干燥终点前后称量：湿基w=(m_received-m_dry)/m_received，m_dry=m_received*(1-w)；方法、批次/状态及不确定性须匹配，不假定数值干燥终点或密度。称整标签组件，再称分离底纸及真实附着父/子载体；签收印刷标签并依c_stock对账材料库存。调查全期包装及全部新增/复用/循环托盘历史，循环托盘须有实际寿命/资源谱，不能无采购就推定未发生。a_layers/c_source前识别各实际印刷责任者及同来源受益者；仅除Q一次，每参考流。 按原始部件/来源和责任者记录未用期初、新收货、配对转入/转出、首次耗用、因果未用报废及未用期末；在同一原供货等效kg下核对未用期初+新收货+转入=首次耗用+因果未用报废+转出+未用期末。独立实测状态变化另行核对，不当耗用。各首次耗用/报废关联目标权益，未用向量结转下期/下一个责任者，排除已归属制造负担的复用；这些字段及汇总方法按c_amounts为必需。 | kg | 每个新增/原装/复用成员事件及实际包装操作 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |
| cp_waste | retail | 所有废物及处理行 | 载体生成及处理阶段 | origin/member_id；母子关系；实际组成/状态；接收方/许可/过程；期初/新生成/重入/转移/期末/遗失；阶段验收/拒收kg；部分去向；处理B/D/A/X；运输责任者 |生成及每个保管/接收关口用校准皮/毛重；接收方签字地磅及阶段日志含拒收/部分处理。原厂包装依真实结构追踪：与列明载体不同须实例化独立准确载体，不把复合物虚构为均质材料。实物移动输出仅作保管核查；处理投入仅一次拥有实际处理。 每参考流；依已列规则仅除Q一次  c_stock；a_layers；a_drivers；c_source | kg | 每起源、移动及处理阶段 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_reference | retail_service | 全部权益结果及适用索赔时钟解决后，Q=sum_e v_e。仅最终保留的合格完整履约v_e=1；有证据最终取消或拒收且未保留履约才v_e=0。结果未决是未知，不是零：保留该权益、全部资源及未结责任，不声明完整Q或完整单位参考流结果。替换仅履行同一权益一次。保留Q=0但有正资源的层。组合结果=全部应归属分子之和/全部最终Q之和，不能删除零Q层后求平均。 | v_e; entitlement_id | Q |  |
| c_clock | retail_service | 下单时保留每项实际有日期零售商/国家/渠道政策、客户类型、约定例外及责任证据；案例政策不是已核实通用法律规则。每项适用退回、取消、短缺、损坏及季节/特殊时钟记录触发时刻、持续量、日历日/工作日单位、节假日、时区和来源版本。逐项算截止并用最晚者，且已知原始索赔和责任实物移动全部对账后才关闭。合同所有权、实物保管/风险、财务退款和合格履约分开，不能互相替代。适用时钟未知或冲突则不完整。案例退货/保证期限、费用或百分比都不是类别默认。后续责任原始事件经版本重开责任，普通下游保修不属库存保管。 | policy; trigger; duration; calendar; timezone; claims | 关闭的权益观察 | online-delivery; online-returns |
| c_goods | goods | 按不可变原装对象/配置/批次计每件原厂全新货物，并保留独立实测来源合格原装分母D_o。组件原生继承制造向量W_ok=B_ok/D_o覆盖匹配整件至供应商发运。跨全部目标权益和库存责任者，每件向量仅归属一次：最终保留销售拥有该向量；不可恢复消耗/毁损或有证据遗失的原件归因果责任权益；完好拒收/退回后转库存或再售时，向量移交真实库存责任者及最终销售，不给每次失败尝试都计整件制造。失败尝试的搬运和移动资源仍归负责的尝试。再售/找回后重开须以版本化成对归属修正冲回先前制造归属，全部向量责任对账为一件原件，不能重复投入货物。制造废品/良率已含B和D，不再追加。最终去向、归属或不可分来源未解则不完整，不假定部分向量。 | B_ok; D_o; original_id; ownership | 原装计数台账及组件原生货物向量 |  |
| c_source | 全部服务及材料投入 | 按a_layers从原始活动独立推导服务原生活动A_target。每个k按a_layers/a_drivers从原生B、D推导X_target,k。再f_k=X_target,k/A_target，n=A_target/Q；n*f_k=X_target,k/Q，仅归一化一次。材料来源按原验收供货状态kg或Item(s)采用f_k=B_k/D_native，验收前废品保留在B。目标数量为c_amounts定义的首次耗用或因果报废量，包含应归属未用期初库存的耗用，排除未耗期末及转出库存；来源合格产出D_native不是目标耗用分子。不得混用提供者配置，不得将资源/寿命分数乘到A。X>0但A=0或Q=0保留未结分子；有效分母出现前无完整单位结果。 对goods投入，c_goods已给出组件原生每原件系数W_ok=B_ok/D_o。采用f_goods,o,k=W_ok和n_goods,o=N_attributed,o/Q，货物归属贡献=sum_o(N_attributed,o*W_ok)/Q，仅一次。N_attributed,o为按c_goods独立对账归属的原件数，不能默认等于最终参考数量。相乘前不得再次将W_ok除以D_o或Q，不给同一继承系数再乘一遍制造/资源份额，也不并列追加第二套完整货物来源或已包含部件。此goods专用路径对货物优先于通用材料来源B/D指令，c_goods的原件归属/冲回方法保持不变。 | B; D; A; X; Q | 原生来源系数及最终量 |  |
| c_transport | freight | 每个实际移动路段A=sum(包裹实测毛kg/1000×GPS/发运日志km)；kg仅含实际运载货物和附着包装。记录温度/含水/皮重；厂家约重不作实测。混包内：b_i=实测内容物_i+直接包装_i；共同包装_i=共同包装总量×b_i/sum b_j，再包裹份额=(b_i+共同包装_i)/实际总毛重。共同质量>0但b为零即不完整。全部投递尝试、逆向及空返资源按a_drivers纳入；来源已含空驶时不得再乘空程系数。 | gross_kg; tare; distance; b_i; source_scope | 实测吨公里及应归属运输资源 |  |
| c_stock | 货物及废物 | 原装计数N、每个实际包装/材料载体kg及各组件原生资源向量分别用同单位平衡。原装计数台账：N_open+N_new+N_external_reentry+N_internal_in=N_qualified_release+N_supplier_transfer+N_internal_out+N_to_waste+N_close+N_documented_loss。N_to_waste为独立链接至称重子载体的原装件数，绝不能从Item(s)扣废物kg。各材料载体：opening_kg+new_generation_kg+external_reentry_kg+transfer_in_kg=actual_treatment_accepted_kg+transfer_out_kg+closing_kg+documented_loss_kg。内部转移配对，依c_goods保留原件继承向量；客户合格交付结束零售保管，权益观察继续。实物起源新废物G只生成一次。接收方拒收/重发是转移，不是新生成。处理资源仅用实际阶段验收量和真实部分处理一次。废弃整件载体质量仅含实际仍保留部件及原厂包装；已独立拆下包装从其质量中排除并进入自身准确废物卡。缺失/拆解组分或逸散物若这些载体卡未覆盖，须先明确增修原子卡、来源和协议，不能仍称全新完整货物废物或缺失作零。 | member_id; movement_id; custody; generation; accepted_stage; vector | 有符号计数/质量平衡及资源归属 |  |
| c_amounts | retail | 逐卡r：A_goods为c_goods将其继承制造向量归属于本目标的完整原厂全新整机数，含期初库存售出整机及因果失败/遗失整机；已入账制造向量向后结转且仅归属一次，出售或重入不再制造；A_box/A_tape/A_label/A_pallet/A_stretchfilm为本目标真实首次耗用或因本目标而不可恢复报废的原生kg，包含携带原来源向量的未用期初库存首次耗用。新验收但期末仍未用的库存及转给其他责任者的材料保留未耗来源向量，不进入本目标分子。原厂包装和已经归属过制造负担的复用部件不新增制造，但保留实际搬运与运输。来源验收确定匹配来源系数和原生D，不决定目标耗用量；A_freight为c_transport实测tkm；A_compute/A_storage/A_network/A_merchant_work/A_warehouse为依各卡及a_layers独立实测原生活动；A_treat_carrier为c_stock中的实际阶段验收kg。G_waste_carrier为c_stock中实物起源净新生成，排除转移/重入。卡数量为原生分子/Q，仅一次；来源资源系数依c_source。不得令计数标量等于资源向量。 | native_card_numerators; Q | 每参考流的原生卡数量 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | retail | 每个实际流实例（包括最终参考流）须有准确官方直接身份，含中英文名、状态、方向/类型/属性/单位、基本流介质及响应与回执哈希。当前具体流身份未绑定；完成各manifest条件后才可称数据集完整。计数支持仅绑定流属性和单位组。 | 每个独特实例的准确原始响应、回执与来源哈希 |
| q_complete | retail | 每个完整对象/服务谱须逐项列明并对账全部阶段实际电力、热、燃料、水、清洁、卫生、制冷剂/排放、耗材、资本、维护、损失、废物及提供者分包。通过全期责任者签字台账、发票、仪表区间及设施/设备调查判断发生/未发生，含房东/共享/待机系统。不存在须有证据；数量、D、政策、路线、身份或提供者谱缺失均为未知，不作零。候选现场量可待采，方法及驱动不可留任选。 | 覆盖矩阵；仪表校准证书；组件台账；来源模型与哈希 |
| q_time | retail | 采集前声明实际完整池期、全部场所/提供者/时区及半开区间；按事件/资产/人员/容量单元ID对重叠求并集。原始总量与台账及期初/末状态对账。分别保留仪表精度、缺失、来源代表性及其他实际配置的不确定性界限；不用虚构默认或费用替代。 | 期间声明；区间对账；不确定性登记 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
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
| un-cpc | official_guidance | UNSD CPC Version 3.0 62384; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62384 | 仅支持分类范围解释，不证明实际商品/渠道/计量或整个叶等价。 |
| manufacturer | handbook | Apple, Mac mini (2024) - Tech Specs. https://support.apple.com/en-us/121555 | 制造商结构/功能/地区版本的案例及反证，仅此；不证明实际库存、渠道合同、数量、BOM、LCI、法律或安全合规。实际标签/用途限制及供应放行必须逐g验证。 |
| online-delivery | standard | Apple US Shipping and Pickup; https://www.apple.com/shop/help/shipping_delivery | 实际订单/发运追踪、承运尝试和退回标签过程案例；不证明实际合同，不给运费/活动或通用路线默认。 |
| online-returns | standard | Apple US Returns and Refunds; https://www.apple.com/shop/help/returns_refund | 有日期的季节/标准政策、实物/财务和所有权/风险区别案例；不设通用14日规则或已核实法律。 |
