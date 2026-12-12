---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-articles-for-lighting
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 照明专门店完整底座式可调节LED台灯柜台零售

## 1. 范围与适用性

本增量零售服务方法针对实体照明专门店柜台路线的一种精确完整灯具配置。规范范围、完成及数量义务位于下列受支持表格。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-articles-for-lighting |
| classification_refs | CPC 3.0 62243; narrower; Specialized store retail trade services, of articles for lighting |
| covered_products | 全新完整底座支承可调节室内LED工作台灯，含原配远置低压驱动电源的实体专门店柜台服务；实际品牌/型号/地区/配置g，不设字面商业准入 |
| excluded_products | 夹持/壁装/落地/电池或其他照明结构；裸光源/部件；批发/仅在线；卖家配送/安装；家庭使用/电气维修 |
| representative_product | Flos Kelvin LED Base F3311030黑色完整台灯，含LED/远置24 V驱动电源，厂商列Type A/C/G插头选项而非已观察批次配置；要求实际原包装/批次BOM；仅有限证据案例，不是强制型号/地区/规格或实际批次/BOM/数量默认值 |
| production_route | 实际专门店收货、检查、干燥室内展示、可选受控演示、人工柜台及顾客自提；受控退回/弃置 |
| market_state | 单一同质完整原配置；未开封与可逆开封状态分开，破损弃置另计 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 一台完整底座式可调节LED台灯的照明专门实体店柜台零售服务 |
| 数量要求 | 一个最终有效不同原灯零售服务 |
| 性能要求 | 实际完整配置及合格最终验收，不推定符合标准或安全认证 |
| 使用寿命或周期 | 预先固定同配置服务池及以后原历史修订 |
| reference_flow_link | service_out |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一台完整底座式可调节LED台灯的照明专门实体店柜台零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际型号/地区/批次及说明修订; 实际匹配市电/插头及完整原配驱动/LED/全部随附插头BOM; 原完整包装; 实体专门店渠道; 收货及验收门; 池及截止; 通电/演示模式; 保管及S/F/T/O状态; 实际原生来源B/D; 完整支持范围; 未解决身份及科学审查状态 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | service_out; failed_original | 物品数量 | Item(s) | 点数实际完整原灯/服务；不得用名义质量、流明、额定寿命或功率换算Q或当前废物kg。 |
| normalization | 所有清单行 |  |  | 每最终数量以每参考流及reference_flow为基准；采集原始分子单位并统一最终/Q一次。原生来源D独立于目标q。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 零售收货门的实际完整原配置灯具 |
| starting_condition_role | 保管起点；失败W/I明确；成功商品背景另列 |
| product_classification_scope | CPC 3.0 62243 narrower; 465组 |
| recursive_input_rule | 服务不递归为灯具制造；failed_original为须表征产品输入 |
| upstream_dataset_requirement | 实际完整原供应商W/D及独立I；原生支持B/D及来源阶段重叠证据 |
| disclosure | 候选身份未验证且科学审查待完成；完整现场数据要求每具名来源门 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope | 所有清单行 | 准入实体专门店有人柜台购买、顾客现场领取的全新完整底座支承可调节室内LED工作台灯，含原配远置低压驱动电源。 原灯体/底座、LED模组、光学控制、线缆/连接器、远置驱动电源及全部随附可换插头均归一个完整原件BOM，不重复制造。颜色/型号、驱动输出、额定值及地区插头仅能按实际铭牌/BOM/说明分层，演示电源须匹配。不设Flos/黑色/24V/美国TypeA或Lightology门店准入；记录实际分店/渠道及地区市电/驱动匹配证据。案例光通量/体积/质量差异不产生默认值。实际受控演示仍按现有实测方法，不用额定功率乘虚构时数。适用前核验实际门店品类/渠道、批次/版本/状态、来源特定供应原件及完整套装；案例报价/规格不证明分店库存、完整LCI或验收。排除：夹持/壁装/落地/电池或其他照明结构；裸光源/部件；批发/仅在线；卖家配送/安装；家庭使用/电气维修。 | un-lighting; flos-kelvin-us; lightology-route |
| class_scope | 所有清单行 | 可复用类别：全新完整底座支承可调节室内LED工作台灯，含原配远置低压驱动电源。 原灯体/底座、LED模组、光学控制、线缆/连接器、远置驱动电源及全部随附可换插头均归一个完整原件BOM，不重复制造。颜色/型号、驱动输出、额定值及地区插头仅能按实际铭牌/BOM/说明分层，演示电源须匹配。不设Flos/黑色/24V/美国TypeA或Lightology门店准入；记录实际分店/渠道及地区市电/驱动匹配证据。案例光通量/体积/质量差异不产生默认值。实际受控演示仍按现有实测方法，不用额定功率乘虚构时数。 采集前按厂家/场址/地区、实际可调灯体/底座/光学件/LED/驱动及材料构造、制造路线、批次、原整套/BOM/封口、实际整包及组件质量、放行储存条件和验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-lighting; flos-kelvin-us; lightology-route |
| route | 所有清单行 | 准入路线在有记录的可逆外观/功能检查后保持完整销售单元及原包装，不拆解电气总成、不更换部件。合格验收要求实际匹配完整BOM/批次/区域，无观察到破损或缺失电气/机械部件，按零售商实际批准程序选择一个有证据的acceptance_branch：SEALED采用匹配同一原件的供应商出厂功能/放行记录及实际未开封封口/标签/包装检验，不在门店打开销售库存或通电；REQUEST_BOUND_OPENED针对该请求绑定可逆开封/演示，在声明运行模式下保留实际控制/亮灯检查。两分支均须顾客接受声明的开封/新货/演示状态，并有可追溯柜台移交/验收。这是零售验收规则，不是法律/安全认证；缺少程序或结果即不完整，不假定通过。同一原物临时演示不产生第二台灯。通电前冻结original_ID、声明销售库存目的、实际交易/顾客request_ID、允许的精确检查/演示任务及起止或取消记录；保留实际开包、受电状态及全历史。只有具备该证据的请求绑定可逆演示可保持销售库存。反复一般展示、照明其他SKU或不定期常亮从其实际首次该用途起为永久演示品，不能因后来卖出事后改称临时。缺原目的/历史即未知/不完整，保留全部资源。开封临时演示与从未开包密封交付是不同披露验收状态，不能推定等价。记录交流输入端每个通电时段及运行模式，含远置电源损耗与关闭/待机。永久演示品将同一原物W/I移至demo_lamp的T责任；其保持T资产直至实际终端处置，并排除于Q。永久演示品转售/回到销售库存不在本路线，纳入前必须另行撰写来源守恒扩展；不得给同一W/I完整寿命资本分配后再计另一笔GOODS制造。临时演示保持销售库存且无新资产制造，全部实际通电/测试资源仍在原池。禁止完整失败制造加新资产制造。其原包装弃置沿用同一寿命比例。不加零售袋、标签或纸质收据；要求实际数字记录和全期间不存在证据。其他实际新增活动在认定适用及完整前必须有具体卡及双语同步。日常展品干式除尘仅在实际地面清洁合同明确包含时进入该工作；否则须按同一固定方法记录单独真实清洁工作。 | flos-kelvin-us; lightology-route |
| responsibility | service_out; failed_original; demo_lamp | RETAIL覆盖收货至合格柜台服务、实际失败商品制造及入场运输、逆向活动和全部支持。W_i为供应商发运时一台完整原灯及其实际原厂包装的制造向量；I_i为独立发运至收货运输。按完整原物数量保持互斥状态S最终有效服务、F确认零售失败/牺牲质检、T具名外部/内部继续责任方、O待定。只有F进入failed_original；成功S的W/I只可在独立GOODS系统加入一次。T保留具名接收责任方，含演示资产；O保持开放。完整未开封/已开封原物均为同一原始来源等效件数；开包装不复制W。缺件或维修配置不得按任意质量比例拆整物背景；完整前必须有实际供应商互斥部件向量及严格来源守恒。每个F的实际入场运输必需保留，即使W不含运费；已证明整包含的阶段须分离或以有证非重叠方式计一次。 | ghg-product |
| custody | service_out; supplier_whole; supplier_opened; external_whole; external_opened | 实际总移动事件与最终验收是独立账簿。顾客留置而未最终合格验收不构成服务。以后撤销验收即使没有实物移动也须修改原状态；验收仍有效的纯折扣/退款不撤销服务。开封或隔离退回不自动成为F或废物。原销售、退回、重复检查、再售、供应商发出/接收、确认遗失及最终责任方均保留original_ID和event_ID及实际状态。退供应商及未验收外部移交卡只表示实际移动，不表示截止库存或另一笔W/I。仅本四行及废物载体发出行被明确作为不表征的实物流附属输出；failed_original及全部支持输入仍须表征。有效S的消费者回收属于单独声明的下游目的；其资源不得暗中撤销S或遗漏。 | ghg-product |
| complete_support | 所有清单行 | 下列具名支持覆盖真实建筑壳体/固定装置、货架/柜台、独立店铺照明、完整演示品、收银/IT/网络/安防/质检测量设备、后台/网络/支付/行政/清洁/热环境服务、运输及实际废物处理。每个完整实体资产保留实际型号、完整BOM、独立证实的供应商原生D和B。制造/安装、维护、资产运输及终端载体处理组成互斥完整寿命来源；本地运行另计。完整服务包仅在有实际签名原生单位合同、全部已执行阶段向量、独立来源分母、完整受益方映射和排除范围时准入；这些是必需证据，不表示已有某供应商。禁止通用金额模块或未固定的未来分配。现场缺少来源或合同即不完整。专为增量LCA研究的仪器仅可在预先固定独立目的及来源责任后排除；实际日常质检/记录仪器仍须覆盖。 | ghg-product |
| waste_state | waste_whole; waste_broken; waste_pack; treatment_whole; treatment_broken; treatment_pack; partial_handling | 区分完整未破碎报废电气灯具及其原配远置驱动电源、独立称量碎片/缺件的破损电气灯具载体、以及不含灯具的拆下原厂包装。必须有接收方对实际成分/状态的签名接收及匹配原生供应商门。它们是完整载体，不是纯铝、含汞灯或通用塑料；不得重复加入所含材料/排放。受损商品须经实际弃置决定才成为废物。发出D、接收方独立测量的处理前接收R、退回部分、唯一完整处理原始部分U和部分/失败处置分别记录；收到本身不证明U。原厂包装载体要求实际完整原始BOM；混合状态仅在真实接收载体和匹配处理下准入，不是选择器。分流或维修后改变状态在完整前必须有实际具体身份。资产终端载体在相应寿命来源内，不再计本前景输出。 | flos-kelvin-us |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 柜台服务及本地运行 | required | 实际路线及完整支持要求 | 柜台服务及本地运行 | Q |
| support | 具名资本及合同支持 | required | 实际路线及完整支持要求 | 具名资本及合同支持 | Q |
| freight | 互斥实际运输 | conditional | 实际互斥活动发生则纳入。只有完整实际穷尽缺席证据才能省略对应不存在过程及其未定义缺席比值。是否发生未知或缺证才判不完整。既定正原生D、资产L及最终Q要求不因此豁免。 | 互斥实际运输 | Q |
| residual | 实际弃置载体及处理 | conditional | 实际互斥活动发生则纳入。只有完整实际穷尽缺席证据才能省略对应不存在过程及其未定义缺席比值。是否发生未知或缺证才判不完整。既定正原生D、资产L及最终Q要求不因此豁免。 | 实际弃置载体及处理 | Q |

### 过程：柜台服务及本地运行 (`retail`)

#### 输入

##### 产品流

###### 零售交流输入端电力 (`electricity`)

实测本地收货、含驱动损耗的演示、照明、收银/IT/安防/质检运行；仅在确证嵌套边界后排除热环境及完整合同工作电表。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: 3.6*E_h/Q MJ
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_power`
- 来源:

###### 供应商发运时完整底座式可调节LED台灯及原厂包装，零售失败责任 (`failed_original`)

同质原物件数N_F选择W_F/N_F一次，内含原LED及远置电源。实际入场I_F独立；若穷尽原物证据确证N_F=0，则省略本分支，不计算W_F/N_F。

- 选定流: 供应商发运时完整底座式可调节LED台灯及原厂包装，零售失败责任
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_F/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_goods`
- 来源: flos-kelvin-us

#### 输出

##### 产品流

###### 一台完整底座式可调节LED台灯的照明专门实体店柜台零售服务 (`service_out`)

按不同原物最终有效的柜台服务，不是灯具制造、流明、通电小时或第二次实物移交。

- 选定流: 一台完整底座式可调节LED台灯的照明专门实体店柜台零售服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_goods`
- 来源: un-lighting; flos-kelvin-us

###### 退供应商的完整原灯及未开封原包装 (`supplier_whole`)

仅记录实际original_ID/event_ID总移动及具名继续责任，不把截止库存作输出，也不新增制造。缺件不属于本完整物状态。

- 选定流: 退供应商的完整原灯及未开封原包装
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: H_supplier_whole/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_goods`
- 来源:

###### 退供应商的完整原灯及已开封原包装 (`supplier_opened`)

仅记录实际original_ID/event_ID总移动及具名继续责任，不把截止库存作输出，也不新增制造。缺件不属于本完整物状态。

- 选定流: 退供应商的完整原灯及已开封原包装
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: H_supplier_opened/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_goods`
- 来源:

###### 向外部保管方移交的未验收完整原灯及未开封原包装 (`external_whole`)

仅记录实际original_ID/event_ID总移动及具名继续责任，不把截止库存作输出，也不新增制造。缺件不属于本完整物状态。

- 选定流: 向外部保管方移交的未验收完整原灯及未开封原包装
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: H_external_whole/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_goods`
- 来源:

###### 向外部保管方移交的未验收完整原灯及已开封原包装 (`external_opened`)

仅记录实际original_ID/event_ID总移动及具名继续责任，不把截止库存作输出，也不新增制造。缺件不属于本完整物状态。

- 选定流: 向外部保管方移交的未验收完整原灯及已开封原包装
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: H_external_opened/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_goods`
- 来源:


### 过程：具名资本及合同支持 (`support`)

#### 输入

##### 产品流

###### 完整零售建筑壳体及固定非设备装置寿命 (`building`)

实际壳体、基础、围护结构、固定线缆插座及内装修；排除另列货架/柜台/照明/IT/热环境设备。拆除接收材料须为实际拆解载体，不是完整建筑。

- 选定流: 完整零售建筑壳体及固定非设备装置寿命
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_building_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: ghg-product

###### 完整零售展示货架寿命 (`rack`)

实际完整货架，含支撑/层板/紧固件/饰面；排除商品及独立通电灯具。

- 选定流: 完整零售展示货架寿命
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_rack_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: ghg-product

###### 完整人工销售柜台寿命 (`counter`)

实际完整柜台/台面/支撑/饰面；排除独立POS硬件和照明。

- 选定流: 完整人工销售柜台寿命
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_counter_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: ghg-product

###### 完整已安装店铺照明灯具寿命 (`fixture`)

实际完整灯具、内含驱动/光源/安装件/线缆；不是销售商品或演示品。本地运行电力另计。

- 选定流: 完整已安装店铺照明灯具寿命
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_fixture_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: ghg-product

###### 完整原底座式可调节LED演示台灯寿命 (`demo_lamp`)

同一原完整灯、原包装及I来源转至T；内含LED/远置驱动不能另计制造。区分可逆临时演示与永久资本转换。实际全部随附插头头及连接件/底座/灯体总成保持同一原来源；备件目录不产生额外采购部件。

- 选定流: 完整原底座式可调节LED演示台灯寿命
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_demo_lamp_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: flos-kelvin-us

###### 完整收银终端及集成支付读卡器寿命 (`pos`)

实际完整终端/读卡器/电源/线缆BOM；集成读卡器不能另计。独立硬件仅在有额外实际物体精确记录时另展。

- 选定流: 完整收银终端及集成支付读卡器寿命
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_pos_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: ghg-product

###### 完整零售行政电脑寿命 (`computer`)

实际电脑/显示屏/键盘/鼠标/电源为一个核实完整配置，不是未定义维修材料质量。

- 选定流: 完整零售行政电脑寿命
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_computer_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: ghg-product

###### 完整本地网络路由接入设备寿命 (`router`)

实际集成路由/AP/电源/线缆；实际独立AP按其来源展开，不能每通道重复整来源。

- 选定流: 完整本地网络路由接入设备寿命
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_router_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: ghg-product

###### 完整本地安防摄像机寿命 (`camera`)

实际摄像机/安装件/电源及内含光学部件；原始帧为运行产出活动，不是新整机制造。

- 选定流: 完整本地安防摄像机寿命
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_camera_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: ghg-product

###### 完整本地安防录像机寿命 (`recorder`)

实际录像机/硬盘/电源/线缆；本地设备资本与远端拍摄/存储供应商资本有别。

- 选定流: 完整本地安防录像机寿命
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_recorder_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: ghg-product

###### 完整日常交流有功电表寿命 (`power_meter`)

实际校准电表/引线/适配器/记录器完整型号；覆盖日常功能演示监测，不自动作为研究设备排除。

- 选定流: 完整日常交流有功电表寿命
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_power_meter_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: ghg-product

###### 完整日常发出称量秤寿命 (`balance`)

实际完整校准秤/台面/电子器件/电源；扣容器皮重不能抹除秤资本。

- 选定流: 完整日常发出称量秤寿命
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_balance_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: ghg-product

###### 完整可重复使用废物称量容器寿命 (`collection_container`)

实际完整托盘/箱/本体/衬层/闭合件BOM及可重复使用目的和寿命，不是减皮重后消失的物体。

- 选定流: 完整可重复使用废物称量容器寿命
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_collection_container_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: ghg-product

###### 完整日常场所几何测量仪器寿命 (`dimension_tool`)

实际使用的完整校准卷尺/激光几何设备，若有电源则内含；每来源一个实际型号。

- 选定流: 完整日常场所几何测量仪器寿命
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_dimension_tool_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: ghg-product

###### 完整日常事件时间记录设备寿命 (`clock_device`)

仅针对实际独立计时记录设备；若精确同设备/BOM/阶段已含电脑/POS来源，须有内含来源证据且不再计第二资本。

- 选定流: 完整日常事件时间记录设备寿命
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_clock_device_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: ghg-product

###### 完整合同预留表面地面清洁服务 (`cleaning`)

实际原始预约表面及全部执行/失败阶段；有证内含干式展品除尘仅在实际合同包含时准入。实际清洁配方/容器/工具/水/污水/布/设备/运输/劳动及处理均包含一次。

- 选定流: 完整合同预留表面地面清洁服务
- 流属性/单位: 面积 / m2
- 数量规则: q_cleaning_h/Q m2
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_services`
- 来源: ghg-product

###### 完整合同室内热环境服务 (`thermal`)

必须有实际完整签名服务边界及实测来源向量；不宣称该展厅有某设备/供应商。包含实际供能技术、设备、燃料/制冷剂、维护及终端处理。

- 选定流: 完整合同室内热环境服务
- 流属性/单位: 体积时间 / m3*h
- 数量规则: q_thermal_h/Q m3*h
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_services`
- 来源: ghg-product

###### 电子支付处理尝试服务 (`payment`)

实际授权/扣款/退款/撤销尝试及执行范围，含失败尝试；远端资源与本地内含硬件分开。

- 选定流: 电子支付处理尝试服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_payment_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_services`
- 来源: ghg-product

###### 预留零售行政劳动服务 (`admin`)

实际排班/任务预留职工时间，含无销售及中止工作；实际供应商来源只覆盖远端办公资源，排除具名本地电脑/电力/柜台。

- 选定流: 预留零售行政劳动服务
- 流属性/单位: 时间 / h
- 数量规则: q_admin_h/Q h
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_services`
- 来源: ghg-product

###### 零售后台处理请求服务 (`backend`)

实际独立标识后台请求及完整远端来源，含失败/无响应请求，保持原责任方。

- 选定流: 零售后台处理请求服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_backend_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_services`
- 来源: ghg-product

###### 零售双向数据传输服务 (`network`)

实际各方向已传输字节；载荷及协议/重试流量纳入实测来源，仅按精确重叠证据分离本地接入设备运行/资本。

- 选定流: 零售双向数据传输服务
- 流属性/单位: 数据量 / GB
- 数量规则: q_network_h/Q GB
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_services`
- 来源: ghg-product

###### 原始安防影像拍摄服务 (`capture`)

实际不同原始帧及原始来源分母；按冻结完整视野分区，不按保留时长。

- 选定流: 原始安防影像拍摄服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_capture_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_services`
- 来源: ghg-product

###### 安防影像保留存储服务 (`storage`)

实际互斥本地/远端存储阶段GB*h；精确已含录像机/硬盘/电力阶段排除一次。

- 选定流: 安防影像保留存储服务
- 流属性/单位: 数据时间 / GB*h
- 数量规则: q_storage_h/Q GB*h
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_services`
- 来源: ghg-product

###### 完整原始日常灯具检查任务处理服务 (`qa_job`)

一个由原始申请/预约实际发起且有证的检查任务，包含全部子尝试、无结果/中止/重复阶段及取消。Item(s)、原生D_job及目标q_qa_job_h均计原始任务，不能计子尝试或成功结果；保留原任务至子尝试映射、实际方法及全部已执行资源。破坏性牺牲原物成为F一次；实际样品/载体去向留在签名服务内，不再作零售商废物。日常本地电表仍明确列示，除非精确同物已含来源。

- 选定流: 完整原始日常灯具检查任务处理服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_qa_job_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_services`
- 来源: ghg-product


### 过程：互斥实际运输 (`freight`)

#### 输入

##### 产品流

###### 载货运输服务 (`loaded_freight`)

按本实际模式的来源/货运委托/事件/原始责任方已归属活动；排除精确已含资产或完整工作的运输。

- 选定流: 载货运输服务
- 流属性/单位: 运输活动 / t*km
- 数量规则: q_loaded_freight_h/Q t*km
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_freight`
- 来源: ghg-product

###### 车辆空驶服务 (`empty_freight`)

按本实际模式的来源/货运委托/事件/原始责任方已归属活动；排除精确已含资产或完整工作的运输。

- 选定流: 车辆空驶服务
- 流属性/单位: 运输活动 / vehicle*km
- 数量规则: q_empty_freight_h/Q vehicle*km
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_freight`
- 来源: ghg-product

###### 车辆通电静止空闲服务 (`idle_freight`)

按本实际模式的来源/货运委托/事件/原始责任方已归属活动；排除精确已含资产或完整工作的运输。

- 选定流: 车辆通电静止空闲服务
- 流属性/单位: 运输活动 / vehicle*h
- 数量规则: q_idle_freight_h/Q vehicle*h
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_freight`
- 来源: ghg-product


### 过程：实际弃置载体及处理 (`residual`)

#### 输入

##### 产品流

###### 完整未破碎报废底座式可调节LED台灯载体及内含远置驱动电源的完整处理服务 (`treatment_whole`)

仅计实际由匹配来源完整处理的唯一原始处理前kg；废物发出附属流不得重复表征。

- 选定流: 完整未破碎报废底座式可调节LED台灯载体及内含远置驱动电源的完整处理服务
- 流属性/单位: 质量 / kg
- 数量规则: U_whole_h/Q kg
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residual`
- 来源:

###### 含实测碎片的破损底座式可调节LED台灯载体的完整处理服务 (`treatment_broken`)

仅计实际由匹配来源完整处理的唯一原始处理前kg；废物发出附属流不得重复表征。

- 选定流: 含实测碎片的破损底座式可调节LED台灯载体的完整处理服务
- 流属性/单位: 质量 / kg
- 数量规则: U_broken_h/Q kg
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residual`
- 来源:

###### 不含灯具的弃置底座式可调节LED台灯原厂运输包装的完整处理服务 (`treatment_pack`)

仅计实际由匹配来源完整处理的唯一原始处理前kg；废物发出附属流不得重复表征。

- 选定流: 不含灯具的弃置底座式可调节LED台灯原厂运输包装的完整处理服务
- 流属性/单位: 质量 / kg
- 数量规则: U_pack_h/Q kg
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residual`
- 来源:

###### 实际废物接收及部分处理资源服务 (`partial_handling`)

实测实际部分/失败/搬运资源小时，各层均按同阶段质量停留归属；不假设成功完整处理。

- 选定流: 实际废物接收及部分处理资源服务
- 流属性/单位: 时间 / h
- 数量规则: q_partial_handling_h/Q h
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residual`
- 来源:

#### 输出

##### 废物流

###### 完整未破碎报废底座式可调节LED台灯载体及内含远置驱动电源 (`waste_whole`)

实际同状态载体净发出kg，不自动附完整处理系数。独立对账接收、退回、唯一完成部分及状态改变。

- 选定流: 完整未破碎报废底座式可调节LED台灯载体及内含远置驱动电源
- 流属性/单位: 质量 / kg
- 数量规则: D_whole_h/Q kg
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residual`
- 来源:

###### 含实测碎片的破损底座式可调节LED台灯载体 (`waste_broken`)

实际同状态载体净发出kg，不自动附完整处理系数。独立对账接收、退回、唯一完成部分及状态改变。

- 选定流: 含实测碎片的破损底座式可调节LED台灯载体
- 流属性/单位: 质量 / kg
- 数量规则: D_broken_h/Q kg
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residual`
- 来源:

###### 不含灯具的弃置底座式可调节LED台灯原厂运输包装 (`waste_pack`)

实际同状态载体净发出kg，不自动附完整处理系数。独立对账接收、退回、唯一完成部分及状态改变。

- 选定流: 不含灯具的弃置底座式可调节LED台灯原厂运输包装
- 流属性/单位: 质量 / kg
- 数量规则: D_pack_h/Q kg
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residual`
- 来源:

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| pool_method | 所有清单行 | 在看到负担前按同一SKU/配置/场所/路线及日历区间预先固定池h。纳入全部无销售、失败、重复活动及首次进入该池的每个original_ID；迟发退回替换原池分子、最终责任及分母。Q为该池当前最终有效合格验收S的不同original_ID件数，不能用总移交减重复撤销。保留零产出群组；Q=0不可归一化。全部目标原始分子仅除Q一次。不得借新群组跨期间迁移负担。 | ghg-product |
| capital_method | building; rack; counter; fixture; demo_lamp; pos; computer; router; camera; recorder; power_meter; balance; collection_container; dimension_tool; clock_device | 每个a是一件由physical_object_ID标识的唯一实体物体，即使型号相同也如此；分组发票在计算暴露前须展开为逐件核实物体ID。original_object_count_a=1必须有实际库存/收货证据，不是未识别分组的默认值。独立供应商来源D_a仍为其实际原生件数，不能被该目标件数替代。对每个实际实体资产a，B_a_x为完整互斥寿命交换分子，单位为交换单位x，D_a为独立证实的原始完整物体件数。V_a_x=B_a_x/D_a单位为x/Item(s)。按asset_geometry的固定暴露定义及同单位实际预期全历史L_a以f_a_h=e_a_h/L_a归属h；q_asset_h=sum_a(f_a_h*original_object_count_a)；各q_namedasset_h只汇总其实际asset_row_ID。N_asset_h_x=sum_a(f_a_h*original_object_count_a*V_a_x)。L/B/BOM改变时须对每个历史h替换旧分配：N_old_a_h_x=prior_f_a_h*prior_object_count_a*prior_V_a_x；N_new_a_h_x=revised_f_a_h*revised_object_count_a*revised_V_a_x；delta_a_h_x=N_new_a_h_x-N_old_a_h_x。这些是最终/Q前的原始x单位分子；对同一已核实physical_object_ID，prior_object_count_a=revised_object_count_a=original_object_count_a=1。保留不可改写的旧版和修订版物体/来源/责任方/池/版本记录；替换每个原历史分子，当最终全历史比例之和为一时，核对sum_allh(N_new_a_h_x)=original_object_count_a*revised_V_a_x。错误重复/遗漏的物体ID须按实际原日期的原实物成员/收据及全部受影响历史修正，不得暗改件数、重启制造或把残量归退役期。退役时用e_actual_a_h/sum_allh(e_actual_a_h)替换全部预期比例，覆盖全历史全部受益方。未解释残量须调查/判不完整，不得甩给退役池h；累计比例不能超过一。演示转换使用原W/I，不产生新采购来源。维护事件及实际终端接收载体来源须先按各自物理方法计入一次，再分配寿命；修改寿命不重新开始制造。 | ghg-product |
| asset_geometry | building; rack; counter; fixture; demo_lamp; pos; computer; router; camera; recorder; power_meter; balance; collection_container; dimension_tool; clock_device | 建筑壳体排除具名货架/柜台/灯具/IT/HVAC：暴露为实际独占预留净室内地面投影m2乘时段h；共享通道按相邻实测预留展示投影比例分配，要求完整互斥实测平面图并排除空洞、楼梯和机房。货架逐实际层使用水平占用/预留货架投影m2*h；柜台使用实际预留工作台面m2*h。不得混合这些几何量。对建筑/货架/柜台，e_a_h=sum_t(interval_h_t*reserved_footprint_a_h_t)，采用该精确物体及层次实际互斥且已分通道的分区。对设备h资产，e_a_h=direct_device_h_a_h+sum_t(shared_device_h_a_t*driver_a_h_t/sum_allh(driver_a_h_t))；driver是此处逐设备固定的面积、处理秒、终端秒或摄像通道h，不能相加。实际仅直接来源省去确证不存在的共享比。所有设备资产的e_a_h及其全历史L_a一律使用实体设备h，含POS及电脑。每个实测physical_device_interval_h=(physical_interval_end_s-physical_interval_start_s)/3600，取自一条校准实体设备时间线。POS/电脑reserved_processing_seconds仅为driver_a_h_t及完整全部责任方分母的责任方/时间预留图，不能作h暴露或直接加到direct_device_h_a_h。直接实测设备秒须/3600后形成direct_device_h_a_h；共享实测设备h按通用设备h公式及这些原始同单位预留秒驱动量分配。同步请求按原始冻结调度预留分割同一个实测实体时段；归属设备h之和必须等于该实测实体时段，不能把并发请求时长相加当额外设备时间。通电店铺灯具和demo_lamp使用含关闭/待机的预留实体设备h，按冻结互斥服务展示投影图分配；不得用名义流明/功率/寿命驱动。POS/电脑/支付硬件使用该实测时间线的实际实体设备h，含失败/空闲预留会话；原预留处理秒仅分割这些h；router在每设备时段按实际各终端预留连接秒数分配实体设备h；camera用实体设备h乘冻结可见目标展示m2/完整原视野m2，含其他及空白区域；recorder在每时段按全部连接录像通道实际预留摄像通道h分配实体设备h。同步通道共享一个实体录像机时段，不能各得整设备小时。power_meter按每次测试预留实体设备h，含失败尝试；balance、collection_container和dimension_tool按称量/几何会话实际预留实体物体h分配，含失败会话；clock_device按全部日常记录会话分配实体设备h。确证仅直接服务的设备省去不存在的共享比；正的共享设备时段只在全部实际受益方分配一次。同步多通道不得各获整设备小时。全历史L与e严格使用同一暴露单位和几何定义。 | ghg-product |
| native_service | cleaning; thermal; payment; admin; backend; network; capture; storage; qa_job | 原生来源B_job_x及独立实测D_job覆盖全部直接责任方及未归属共享集合的所有实际原始服务预留/活动。目标q_job_h另算：实际责任方直接原生活动之和，加每个共享原生活动乘其固定完整因果受益方比例；q_job_h=direct_activity_h+sum(shared_activity*shared_driver_h/shared_driver_all)。穷尽证据确证无共享活动时省略该比；正共享活动要求完整有限正shared_driver_all。各q_row_h与q_namedcard_h是同一独立计算具名服务/卡的原生活动，不是第二次分配。原始D_job并不自动等于目标直接加共享件数，必须独立证明。保留无结果/中止/失败/重复/未使用预留阶段；q_job_h=0不抹除已经精确归属责任方的资源。按实际来源/阶段/责任方/版本/已应用层次证据将每个来源阶段划为JOB未归属B_unassigned_job_x与精确FINAL_OWNER数量B_exact_job_h_x，并守恒B_job_x=B_unassigned_job_x+sum_allh(B_exact_job_h_x)。然后N_job_h_x=(q_job_h/D_job)*B_unassigned_job_x+B_exact_job_h_x。仅未归属余部接收服务系数；精确实际已归属数量只跳过有证已应用层。D_job始终须为正。不得再对N应用目标比例。实际运输、处理、资本先用transport_method/treatment_method/capital_method形成来源阶段，不适用通用预留秒数法。 | ghg-product |
| service_drivers | cleaning; thermal; payment; admin; backend; network; capture; storage; qa_job | cleaning原生单位及D为每原始工作在执行前冻结的实际正数预约预留表面m2；不依赖成功清扫面积，保留实际出行/准备/失败/未使用阶段。目标直接预留m2加共享预留m2乘完整互斥预约责任比例形成q；已清扫m2只作结果质检。thermal为实际完整合同室内热环境来源，本PCR定义的完整服务原生参考为预留受热环境服务m3*h，与每个原始能源/燃料/制冷剂/设备来源的原生D（kWh/kg/件及其实际来源单位）分开，不能用m3*h代替这些D。固定供热/制冷模式和实际温湿度用途、设定及实测受服务条件；不同用途/温度范围不能仅因都用m3*h视为可比。 热环境服务几何量采用校准实际内部边界顶点/长度/净高m、地面面积m2及独立实测不合格固体/机房体积m3，保留实际测绘位置/时间/校准。合格区域m3=实测完整内部边界区域多边形面积乘实际净高减互斥实测不合格体积。体积扣减前使用完整边界地面面积thermal_bounded_floor_area_m2；每个固体/机房/空洞排除项有唯一精确空间标签，只扣一次，不能还从完整地面多边形移除。预留区域体积由同一实际净高/合格空间分区确定，净高不同时不能套无关纯地面比例。原生m3*h按每个完整互斥预留合格区域体积乘同步记录的实际受服务起止秒数/3600积分；保留精确服务区的模式/用途、实际设定和实测温湿度时间序列、传感器校准、配置条件监测周期、缺口/覆盖及不确定性。可比性要求同一有证热环境模式、温湿度服务用途、合格空间定义和合同服务范围；不相容范围须分开，不能合并m3*h。仅在有证物理可比的同一服务范围内，q_thermal_h为实际责任方直接预留合格m3*h，加共享预留合格m3*h乘该精确区域/时段冻结目标预留合格体积时间/全部受益方完整预留合格体积时间比例。完整互斥实测体积时间预留图包含关闭/空闲小时；不得再乘第二次地面面积比。要求真实签名完整设备/服务BOM、全部实际供热/制冷/燃料/制冷剂/资本/维护/终端处理、实际原生B/D及精确本地电表排除；没有这种实际完整来源时本路线不完整，不能仅以电力替代。支付单位为实际不同provider attempt_ID，含失败/撤销及其实际执行范围；后台单位为实际request_ID；qa_job为从同一工作中有实际证据的原申请事件或原资源预约事件之最早者开始的独立标识原始日常检查job_ID，包含早于申请的预约；不以成功结果起算。qa_job_start_s=min(全部实际存在且有证的原申请/原预约事件时刻)，qa_job_start_event_ID标识该实际最早事件。缺少一类事件须在qa_request_absence_proof或qa_reservation_absence_proof中有肯定缺席证据，不能虚造其时刻或用零。未知/缺证使工作时序不完整。建立工作起点须至少有一个实际有证原事件；若两类均无证但资源实际发生，保留这些资源并标时序不完整，不得虚造工作或起点。保留两类原事件ID、时刻及证据链接，保留从最早真实事件到取消/结束的全部实际资源，含晚登记申请之前的资源。保留qa_original_request_ID、qa_request_time_s、qa_reservation_start_s、qa_reservation_end_s、qa_cancel_time_s、qa_cancel_reason及qa_attempt_ID，以及全部申请/预约/准备/失败/无结果/重复/取消的实际执行阶段和资源；测试前取消不抹除已发生行政/准备/运输/设备资源。重复尝试各有实际不同attempt ID并关联原请求，原生D_job统计覆盖全部责任方且独立证实的完整原工作集合，含已登记取消预留；不能用成功工作分母或完整成功系数。各自独立统计覆盖全部责任方的D及目标h的q；共享尝试按全部受益方冻结预留处理秒数分配。行政原生预留职工h按实际排班/任务时段及各时段全部受益方预留秒数。网络GB采用实际传输双向字节/10^9，优先直接数据包责任证据，共享流量按实际冻结终端预留秒数；保留失败及空闲协议流量。拍摄为实际不同frame_ID；D与n用同一帧数，共享影像按冻结互斥可见目标展示m2/实际完整视野m2分配一次，含其他及空白区域。存储GB*h单独对实测保留字节/10^9乘实际时段h积分，保持原数据包/帧责任冻结；以后保留时长不得重分拍摄制造。远端供应商资本/能耗仍在其来源内，只有精确证明重复的本地来源阶段可以排除。 | ghg-product |
| transport_method | loaded_freight; empty_freight; idle_freight; failed_original; building; rack; counter; fixture; demo_lamp; pos; computer; router; camera; recorder; power_meter; balance; collection_container; dimension_tool; clock_device; cleaning; thermal; qa_job; treatment_whole; treatment_broken; treatment_pack; partial_handling | 对每个原始车辆区段来源、货运委托、事件及原始目的责任方层都使用匹配类型活动及完整同单位正驱动量：载货=sum(实际载荷吨*实际载货km)；空驶=sum(发车前冻结的因果预留货容*实际空驶km)；通电静止空闲=sum(冻结因果预留货容*实际静止h)。每车辆来源冻结一种实际约束货容单位kg或m3，禁止相加异维。 frozen_reserved_capacity必须由原运输方发车前审定的实际约束及完整原受益方预留账确定，不能由以后建模选择。kg模式取得实际车辆允许总质量记录及独立校准的当前运行皮重，须在校准整车地磅上称完全无货运行车辆并记录实际车体/驾驶员/燃料状态（在该确证无货称量中vehicle_operating_tare_kg=vehicle_operating_gross_kg，不用铭牌/默认皮重）；合格载荷容量为允许总质量减实际运行皮重。全部受益方含失败/未使用预留的实际预留kg须在发车前记录，并与实际可用容量对账且不得超额预留。实际载货毛重只减外部搬运承托容器皮重；原灯、原厂箱、内含驱动和插头头属于货物，不能扣作皮重。m3模式以校准实际内长/内宽/净高m或实测地面多边形乘高度测绘合格货舱分段；逐个实测固体固定件、阻挡/禁用体积及不可用空洞只扣一次，形成完整互斥货舱图。记录全部受益方含未使用预留的实际搬运包络及允许朝向，用实测外包装尺寸m；预留必须适合实测互斥合格容量。原运输规划记录须明确该来源/区段哪种实际货容单位构成约束；缺失或冲突证据即不完整，不能以灯具名义质量或含糊目录包装体积代替。载货活动用实测货物kg/1000*loaded_km；适用时以实测路线m/1000得km；stationary_h=(actual_stop_end_s-actual_stop_start_s)/3600，采用同步原时钟。空驶货容距离和空闲货容时间在每层保持同一记录kg或m3单位；禁止以假定密度换算kg/m3。每个剩余层按实际输入已归属活动乘目标匹配驱动量/sum_all匹配驱动量。SOURCE从实际全来源活动开始；已归属CONSIGNMENT/EVENT/FINAL_OWNER范围从其实际独立证实已分配活动开始，不能从整来源仅省去一个系数；只跳过确证已应用层。载货供应商原生tkm、空驶vehiclekm、空闲vehicleh各有独立正D及B，不是这些归属分母。完整供应商若确证覆盖实际空驶/空闲区段，按精确来源ID排除重复阶段；覆盖未知即不完整。保留失败/未使用预留。以后S/F/T/O只选择原商品W/I，不能改写历史逆向/支持服务责任图。资产运输先进入资产B再乘一次寿命比；处理/清洁工作运输进入未归属或精确责任阶段一次，不能再受整工作目标系数。 | ghg-product |
| treatment_method | waste_whole; waste_broken; waste_pack; treatment_whole; treatment_broken; treatment_pack; partial_handling | 按直接校准毛重减皮重kg记录发出D，独立记录接收方处理前R及实际portion_ID在接收/拒收/退回/部分/完整阶段的历史。完整处理原生U仅含实际经该精确匹配供应商完整处理的唯一原始处理前部分，不能用全部D/R或重复尝试。来源至载体至原始责任方各层均使用匹配唯一完成U kg；完成U来源分母排除未完成/拒收部分。原生D_treat是独立完整原始供应商处理前kg，z=B/D_treat；实际目标U只驱动z一次。U_s_h为经上述完成U映射归属h且匹配状态s的unique_completed_U_kg之和；q_partial_handling_h为固定直接或J层之后的actual_resource_h之和；q_mode_h为各运输模式产生的已归属活动。确证无U时不采用完整处理来源，实际部分资源仍保留。对实际部分/搬运阶段r，用原始时长t_r及独立采样的同部分随时间质量m_r(t)形成J_r=integral(m_r(t)dt) kg*h；在每个剩余层都按完整同阶段部分/载体/责任方J分配实际实测阶段资源h。优先固定直接实测细分。采集校准且独立的阶段质量/时间记录及缺口； stage_mass_time_samples每个记录采用以下精确键：stage_sample_stage_ID；stage_sample_portion_ID；stage_sample_original_owner_pool_version；stage_sample_time_s；stage_sample_gross_kg；stage_sample_external_holder_tare_kg；stage_sample_holder_ID；stage_sample_scale_ID；stage_sample_scale_calibration_ID；stage_sample_clock_ID；stage_sample_clock_calibration_ID。逐实际观察计算stage_sample_net_kg=stage_sample_gross_kg-stage_sample_external_holder_tare_kg。净载体质量包含原包装/所含部件；仅外部测量承托容器可作皮重。独立记录实际部分进入/离开时间及每次添加/移除/拆分/合并边界；把原时间线划为同阶段连续互斥区间，子部分保持原责任方及数量一次。日常使用前须对实际秤/记录器/过程变化固定实测响应时间/阶跃试验资格及配置采样周期；保留资格试验、response_time_s、configured_cadence_s、验收证据及不确定性，证明该观察能解析实际质量变化。对合格无事件区间内相邻实测端点k与k+1，J_interval_kg_h=0.5*(stage_sample_net_kg_k+stage_sample_net_kg_k1)*(stage_sample_time_s_k1-stage_sample_time_s_k)/3600；只有独立资格证据支持这两个实测端点间插值时才用梯形积分。仅从实际阶段进入至离开的完整连续实测区间求和。缺口记录包含起止s、受影响部分/阶段、缺失覆盖、原因及量化不确定性；缺失/未合格覆盖仍不完整，不能赋接收kg、猜停留或跨缺口插值。同一观察J部分及同阶段kg*h分母须在每个来源/载体/原责任层保留。保留载体无事件状态变化端点对须标识、互不重叠且覆盖每个已观察状态变化；独立称量同部分起止对保留外部承托容器身份/皮重、校准原时刻及无事件证据，实际材料事件变化另记。未知或未观察变化覆盖仍不完整；原包装绝不可扣作外部承托容器。 不能用接收质量乘猜测停留、下层通用质量比例或目标h再乘目标比例。失败/退回运输按实际模式。发出整Waste仅为不表征实物载体附属流；只表征实际匹配完整及部分来源输入，不在发出时自动套完整处理或重复所含材料。 | ghg-product |
| complete_method | 所有清单行 | 每个实际输入保留来源ID/版本/BOM/范围、原生来源单位、独立正D、未归一化B_x、责任阶段及精确重叠ID。将每个归一化模块z_x乘原始D恢复原分子，再归属；不得对z第二次乘D。目标原生活动q对原z只展开一次，精确责任阶段按native_service保留。仅对交换身份/属性/单位相同者将原始核心分子与互斥外部/资产分子相加，然后final amount_x=(core_h_x+external_h_x)/Q。计failed_original的W_F一次及其独立F入场运输；成功S及演示T不进F。禁止kg加MJ、归一化值加原始值，或将载体附属流再作背景。未知身份/背景/数量均不完整；不存在必须有实际穷尽原ID/场所/期间来源证据，并在计算前省略不存在的未定义比。正来源D、资产L/全历史暴露及最终Q不能因仅直接归属而免除。 | ghg-product |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_original; service_out; supplier_whole; supplier_opened; external_whole; external_opened | 原物事件及来源账簿 |pool_h; pool_start; pool_cutoff; original_ID; event_ID; event_time; event_class; source_ID; source_version; source_BOM; W_i_x; I_i_x; D_original; configuration; region; plug_type; supplier_lot; nameplate; observed_package_state; included_driver_ID; included_LED_ID; acceptance_valid; actual_inspection_procedure_ID; inspection_mode; inspection_attempt_ID; inspection_control_result; inspection_illumination_result; observed_damage_missing_parts; declared_new_opened_demo_state; customer_condition_acceptance; acceptance_time; revocation_time; physical_custodian; responsibility_SFTO; continuing_owner; opening_goods_count; receipt_events; internal_in_events; internal_out_events; gross_customer_handover_events; customer_return_events; supplier_return_events; condemnation_events; demo_transfer_events; sample_exit_events; confirmed_missing_events; closing_goods_count; opening_held_count; waste_dispatch_events; waste_return_events; closing_held_count; unexplained_count_residual; site_channel_proof; all_supplied_plug_heads_BOM; pre_demo_purpose; pre_demo_request_ID; allowed_demo_task; demo_start; demo_end; demo_cancel_record; actual_energized_state; actual_opened_state; complete_demo_history; first_general_display_use; actual_mains_voltage_V; actual_mains_frequency_Hz; driver_input_rating; driver_output_rating; actual_driver_instruction_ID; original_supplied_plug_head_IDs; matched_supply_record_ID; Q; acceptance_branch; factory_acceptance_release_ID; factory_functional_record_ID |在实际收货逐实际原物/批次/型号/地区/铭牌及实际随附插头/完整灯体底座电源LED包装配置对照签名供应商BOM及原W/I/D；在店内独立点数期初/期末及每事件实际标识原物。关联带时间戳保管/验收/状态事件及接收方收据。不得从退款推定实物退回。记录通电/演示转换及原来源，不改原物身份。点数唯一original_ID/event_ID对；无移动编辑替换旧状态。 在实际供电点保留实测市电电压/频率及对应供电记录，对照实际原配驱动输入/输出铭牌和型号地区说明，记录全部实际随附插头ID及匹配证明；不得从案例24V或TypeA推断。全部原配插头/LED/驱动均保持同一整件BOM和W/I，不另计采购制造。 保留count_method按当前最终有效S原件ID集合派生的Q并链接其验收/责任原记录，不采集第二个独立服务计数。 记录acceptance_branch：SEALED保留精确同原件出厂放行/功能证据ID及未开封封口/标签/包装检验；REQUEST_BOUND_OPENED保留实际请求关联运行模式下控制/亮灯结果。分支必需程序/来源/结果缺失仍未完成，不推定门店开封或虚构测试通过。 | 已标识物体/事件件数；W/I交换单位；独立原生D Item(s)；时间戳 | 每原物收货/移动/状态变化；独立期初/期末点数 | 全池及全部以后修订与原来源历史 | 实际收货、货架、柜台、退回、质检及具名外部保管方 | 每参考流 | 签名场所/渠道/批次/BOM/验收及点数记录；时钟同步及完整来源责任证据 |
| cp_power | retail | electricity | 实际交流电表/记录器时段 | meter_ID; meter_boundary; meter_mode; register_initial_kWh; register_final_kWh; reset_kWh; replacement_kWh; interval_start; interval_end; mean_active_W; delta_seconds; powered_mode; device_ID; original_ID; source_stage_ID; E_direct_h; E_shared_pool; source_shared_kWh; reserved_device_seconds_h; reserved_device_seconds_all; served_display_m2_h; served_display_m2_all; thermal_nested_kWh; job_nested_kWh; overlap_source_ID; calibration_ID; gap_records | 每精确电路/时间互斥选择校准有功累计电能表差值加有证复位/换表修正，或校准带时戳功率记录sum(mean_active_W*delta_seconds)/3600000。观察实际来源匹配的收货/演示/控制/关闭/待机及本地IT/灯具/质检时段；案例Green模式仅实际具备且有记录时适用。只有父表确含热环境/工作分表电路才可相减；独立互斥电表不相减。保留时钟/校准/缺口及失败/无销售/营业/关闭时段。 | kWh；有功W；秒；预留设备秒；服务m2；换算后MJ | 每电表时段/复位/换表；记录频次须解析实际模式变化 | 全部池时段，含关闭/空闲/演示/失败工作 | 仅实际本地交流父表及互斥/嵌套电路 | 每参考流 | 边界线路图、原始表读数/功率样本、校准和时钟/缺口对账 |
| cp_assets | support | building; rack; counter; fixture; demo_lamp; pos; computer; router; camera; recorder; power_meter; balance; collection_container; dimension_tool; clock_device | 持久完整资产暴露及向量账簿 | asset_ID; asset_row_ID; model; complete_BOM; original_object_count_a; physical_object_ID; physical_object_count_proof; prior_object_count_a; revised_object_count_a; prior_physical_object_ID; revised_physical_object_ID; prior_source_owner_pool_version; revised_source_owner_pool_version; historical_raw_numerator_records; original_membership_correction_proof; B_a_x; D_a; exchange_unit_x; native_unit; source_ID; source_version; source_stage_ID; excluded_overlap_ID; e_a_h; L_a; e_actual_a_h; all_history_owner_map; floor_polygon; measured_clear_height; void_plant_stair_exclusions; shelf_level_ID; reserved_footprint_m2; shared_aisle_m2; served_display_map; physical_device_interval_h; physical_interval_start_s; physical_interval_end_s; physical_timeline_clock_calibration_ID; interval_h_t; reserved_footprint_a_h_t; direct_device_h_a_h; shared_device_h_a_t; driver_a_h_t; all_driver_a_t; terminal_reserved_connection_seconds; camera_reserved_channel_h; visible_target_display_m2; original_full_FOV_m2; exclusive_scheduler_reservation_map; reserved_processing_seconds; direct_only_proof; shared_positive_proof; acquisition_event; maintenance_event; terminal_receiver_state; terminal_carrier_kg; transport_stage_proof; prior_f_a_h; prior_V_a_x; revised_f_a_h; revised_V_a_x; calibration_ID | 启用时逐件标识实际实体物体，保留原收据及实际库存件数证据，将分组采购展开为不同physical_object_ID，逐已核实物体记录original_object_count_a=1。取得实际型号/签名完整BOM/原生B/D/来源阶段及实测图纸/设备会话记录。每次修订保留不可改写的旧/新实体ID、件数、来源责任方池版本及每历史原始分子；核对N_new减N_old与全历史修正总量及原来源守恒。寿命改变或账簿ID修正不产生新物体/制造。测绘实际多边形、货架层、台面；实测净高/空洞及互斥共享图。观察每条单一实体设备时间线的physical_interval_start_s/physical_interval_end_s及physical_timeline_clock_calibration_ID；观察秒只换算实体设备h一次。对POS/电脑/支付硬件，采集含空闲/失败/同步活动的因果预留秒图，仅作为分配驱动量分割同一实测设备h，全历史L匹配h。服务来源内的日常称量须有实际秤/容器/皮重完整型号；体积/密度须有该来源内实际量器/探头完整型号，不因减皮重抹除资本。每次维修/寿命/向量/退役修改均替换全部历史分配；核查实际接收拆解终端载体。 | 一件已核实实体物体Item(s)，原始/旧/新件数=1；各x历史原始分子单位及独立来源D单位；建筑/货架/柜台暴露m2*h；所有设备e及L为实体设备h；原实体时间线s以/3600转h；预留处理/终端秒、摄像面积m2及预留摄像通道h仅作各自固定同单位分配驱动量，不能作为暴露加到实体设备h；载体kg | 每时段/会话、维护及寿命/向量修订；终端对账 | 每实体设备/物体全部历史/预期受益方 | 具名实际本地资本；来源维护/运输/终端场所 | 每参考流 | 原始独立B/D、物体/BOM影像、实测几何、时钟/电表校准、全历史替换及精确重叠审核 |
| cp_services | support | cleaning; thermal; payment; admin; backend; network; capture; storage; qa_job | 实际原始合同、活动及来源阶段账簿 |job_ID; service_row_ID; contract_ID; native_unit; D_job; D_job_all_owner_map; B_job_x; B_unassigned_job_x; B_exact_job_h_x; source_ID; source_version; source_stage_ID; actual_assigned_scope; applied_layers; owner_h; direct_activity_h; shared_activity; shared_driver_h; shared_driver_all; reserved_surface_m2; worked_surface_m2; reserved_zone_m3h; zone_polygon; clear_height; solid_void_exclusions; thermal_plant_BOM; thermal_mode; temperature_humidity_purpose; setpoint_records; actual_served_conditions; thermal_boundary_vertices_m; thermal_geometry_calibration_ID; thermal_survey_time_location; thermal_bounded_floor_area_m2; thermal_exclusion_spatial_tags; thermal_clear_height_m; thermal_ineligible_volume_m3; reserved_eligible_zone_m3; served_interval_start_s; served_interval_end_s; thermal_clock_calibration_ID; thermal_sensor_ID; thermal_sensor_calibration_ID; thermal_sample_time_s; thermal_temperature_value_unit; thermal_humidity_value_unit; thermal_monitoring_cadence_s; thermal_gap_coverage_uncertainty; original_component_B_x; original_component_D; original_component_native_unit; fuel_refrigerant_source_vectors; nested_local_meter_stage; payment_attempt_ID; request_ID; qa_attempt_ID; qa_original_request_ID; qa_request_time_s; qa_request_event_ID; qa_request_event_evidence; qa_reservation_event_ID; qa_reservation_event_time_s; qa_reservation_event_evidence; qa_request_absence_proof; qa_reservation_absence_proof; qa_job_start_s; qa_job_start_event_ID; qa_reservation_start_s; qa_reservation_end_s; qa_cancel_time_s; qa_cancel_reason; qa_original_request_attempt_map; qa_executed_stage_resources; executed_stage_status; reserved_processing_seconds_h; reserved_processing_seconds_all; reserved_staff_h; directional_transmitted_bytes; frame_ID; frame_count; visible_target_m2; full_FOV_m2; retained_bytes; storage_interval_h; original_frame_owner; sample_original_ID; sample_carrier_fate; source_asset_BOM; source_transport_records; source_treatment_records; source_calibration_ID; absence_proof; scope_overlap_ID; core_h_x; external_h_x | 在计算目标前取得各实际原始签名服务、独立原生D及完整原始B/阶段/责任图。独立点数全部直接和共享原尝试/帧/请求，含失败/无结果/重复预留。预约时冻结完整互斥清洁表面；实际工作另测。测绘热环境区域多边形/净高/空洞并观察全部预留服务小时；要求覆盖全部技术的完整合同B及燃料/制冷剂/设备维护/终端来源、电表排除。采集实际数据包字节及帧ID、冻结完整视野；单独记录保留字节/时间。质检同一工作从实际存在且有证的原申请或原资源预约事件中最早者开始，记录qa_job_start_s及qa_job_start_event_ID。读取qa_request_event_ID/qa_request_time_s/qa_request_event_evidence与qa_reservation_event_ID/qa_reservation_event_time_s/qa_reservation_event_evidence；保留qa_original_request_ID、实际qa_reservation_start_s/qa_reservation_end_s及qa_attempt_ID。缺少一类事件须有肯定qa_request_absence_proof或qa_reservation_absence_proof；未知即不完整，不得虚造时间。纳入从该最早原事件开始的每项实际资源，即使预约先于申请；即使以后没有测试/结果也保留qa_cancel_time_s/qa_cancel_reason及qa_executed_stage_resources。记录实际测试方法、尝试、本地设备及样品接收/弃置/处理，不只成功结果。热环境按service_drivers固定可比范围采集完整边界m/m2/m3几何及互斥排除、实际同步受服务秒、原校准条件时间序列/周期/缺口；m3*h以秒/3600计算，与每个部件原生来源D独立。不得从q推算独立来源D。各服务仅用适用原生字段族；无关字段族须有证不适用，不自动为零。 按complete_method保留core_h_x为同单位核心电力及F原件卡原分子的派生合计，external_h_x为native_service/capital_method/transport_method/treatment_method互斥原贡献的派生合计。保留确切定义卡/规则/来源ID；这些仅为派生审计总量，不是额外实测来源或第二次目标归属。 | 原始几何m/m2/m3；原热环境/质检预约/取消/样本/缺口/周期时间戳s及h=s/3600；实际温度值及记录温度单位、实际湿度值及记录湿度单位；按各行原生m2、m3*h、支付尝试/后台请求/原始质检任务/安防帧Item(s)、职工h、GB或GB*h；x交换单位；独立D同原生单位；驱动秒/m2另列 | 每原始工作/活动/尝试/时段及合同/来源修订 | 全部原生来源责任方和执行阶段，含失败/未使用预留 | 实际本地支持/远端供应商/质检/清洁/热环境区域及接收场所 | 每参考流 | 实际签名完整范围/BOM/B/D、完整互斥责任图、来源阶段守恒、校准及适用/不存在证据 |
| cp_freight | freight | loaded_freight; empty_freight; idle_freight | 实际分类路线及已归属范围账簿 | transport_source_ID; segment_ID; consignment_ID; event_ID; original_owner_ID; source_version; actual_assigned_scope; actual_assigned_activity; applied_layers; mode; payload_tonnes; loaded_km; empty_km; stationary_h; binding_capacity_unit; frozen_reserved_capacity; carrier_binding_constraint_record; vehicle_permissible_gross_kg; vehicle_operating_gross_kg; vehicle_operating_tare_kg; operating_tare_calibration_ID; cargo_gross_kg; external_holder_tare_kg; cargo_scale_calibration_ID; reserved_capacity_all_beneficiary_map; compartment_segment_ID; compartment_internal_dimensions_m; compartment_floor_polygon_m2; compartment_clear_height_m; solid_fixture_volume_m3; blocked_keepout_volume_m3; unusable_void_volume_m3; disjoint_eligible_compartment_map; package_outer_dimensions_m; permitted_package_orientation; geometry_calibration_ID; route_m; actual_stop_start_s; actual_stop_end_s; source_matching_driver_map; consignment_matching_driver_map; event_matching_driver_map; owner_matching_driver_map; B_transport_x; D_transport; provider_native_unit; vehicle_ID; clock_ID; distance_evidence; payload_weighing_evidence; empty_idle_included_proof; asset_or_job_parent_ID; overlap_ID | 每行程区段记录实际路线距离/载荷/空驶距离及静止起止时钟，发车前含失败/未使用的因果预留，以及全部来源/货运委托/事件/责任方匹配图。按transport_method固定kg运行皮重或m3分段几何法，取得实际约束/车辆/秤/几何原件及完整同单位预留；记录每原始尺寸/空洞/承托容器/时钟字段及校准。目录名义质量/体积不能提供货容或载荷。以校准毛皮重或合格原发货方实测净重记录确定载荷。保留独立供应商原生B/D及精确实际已归属范围，不得通过删除全来源比例倒造已归属活动。 | 货物/车辆/承托容器kg及t=kg/1000；实际尺寸/路线m及km=m/1000；多边形m2及体积m3；时钟s及h=s/3600；一种约束货容kg或m3；载货t*km、空驶vehicle*km、空闲vehicle*h；各原生D与x单位另列 | 每来源/货运委托/区段/事件/责任记录及修订 | 全部实际F入场、逆向及支持运输，含失败/空驶/空闲 | 实测发运/接收/退回/资产/质检/处理路线门 | 每参考流 | 原路线/时钟/载荷/预留/供应商B/D及逐层已归属范围收据 |
| cp_residual | residual | waste_whole; treatment_whole; waste_broken; treatment_broken; waste_pack; treatment_pack; partial_handling | 实际状态特定废物部分及阶段账簿 | carrier_ID; carrier_state; constituent_BOM; original_ID; original_owner_ID; dispatch_ID; receiver_ID; attempt_ID; portion_ID; dispatch_gross_kg; dispatch_tare_kg; D_kg; receiver_gross_kg; receiver_tare_kg; R_kg; returned_kg; unique_completed_U_kg; completion_proof; held_open_kg; held_close_kg; newly_condemned_carrier_kg; actual_state_change_kg; state_change_portion_ID; start_gross_kg; start_tare_kg; end_gross_kg; end_tare_kg; event_free_start_time; event_free_end_time; event_free_proof; sample_exit_kg; confirmed_missing_kg; stage_start; stage_end; stage_mass_time_samples; stage_sample_stage_ID; stage_sample_portion_ID; stage_sample_original_owner_pool_version; stage_sample_time_s; stage_sample_gross_kg; stage_sample_external_holder_tare_kg; stage_sample_holder_ID; stage_sample_scale_ID; stage_sample_scale_calibration_ID; stage_sample_clock_ID; stage_sample_clock_calibration_ID; actual_portion_entry_s; actual_portion_exit_s; portion_add_remove_split_merge_events; child_original_owner_quantity_map; response_qualification_test_ID; response_time_s; configured_cadence_s; cadence_qualification_acceptance; sample_uncertainty_kg; stage_gap_records; gap_start_s; gap_end_s; gap_portion_stage_ID; gap_missing_coverage; gap_cause; gap_quantified_uncertainty; eventfree_pair_ID; eventfree_pair_nonoverlap_coverage_map; external_holder_ID; external_holder_tare_proof; actual_resource_h; source_stage_J_map; carrier_stage_J_map; owner_stage_J_map; D_treat; B_treat_x; native_unit; source_ID; source_version; actual_assigned_scope; applied_layers; scale_calibration_ID; clock_calibration_ID; signed_receiver_acceptance; overlap_ID | 每次发出在校准秤上称实际同状态完整载体毛皮重；独立称接收方处理前毛皮重。追踪唯一原部分的尝试/退回/完成、每次状态变化及保留库存。无事件状态变化须对同一标识保留部分在两端独立称量，只减实测容器皮重一次，并保留时间/无事件/校准证据，不能从闭合推算。部分阶段须有逐称重样本原始量及校准时钟关联、实际部分进出/材料事件边界、原责任子部分图、预先合格的实际响应/配置周期、完整实测区间覆盖及明确缺口不确定性，按treatment_method固定。仅对连续互斥阶段区间内合格相邻实际观察积分；秒以/3600换h。不得跨缺口或用接收kg替代质量历史。独立记录实际资源h，并在每层保留完全相同kg*h部分。状态变化端点对须完整、独立称量、无事件且不重叠；原包装保持载体净kg内，只有实际外部承托容器作皮重。来源日常秤/容器/时钟设备在其服务范围有完整实际资本。 | 毛/外部承托容器皮重/净/部分/载体及样本不确定性kg；原时钟/进出/响应/周期/缺口s及h=s/3600；部分驱动kg*h；资源h；独立原生处理D kg；各B的x单位 | 每发出/接收/退回/部分状态/阶段及独立期初/期末库存 | 全部报废商品、原拆下包装及失败/部分处理历史 | 零售保留废物及独立实际接收/处理门 | 每参考流 | 校准独立秤/时钟记录、实际BOM/状态签名接收、唯一完成部分证据及完整阶段图 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_method | service_out | Q=count_distinct(池pool_h内当前最终有效acceptance_valid=true且responsibility_SFTO=S的original_ID)；一参考输出=Q/Q=1 Item(s)。要求Q>0；保留无销售池。 | original_ID; acceptance_valid; responsibility_SFTO; pool_h; cp_goods | Q; 1 Item(s) 参考服务 |  |
| movement_method | supplier_whole; supplier_opened; external_whole; external_opened | H_row=count_unique(移动时符合实际行状态/目的地的original_ID,event_ID)；数量=H_row/Q；无移动状态修订不新增事件。 | original_ID; event_ID; observed_package_state; event_class; physical_custodian; cp_goods | H_row; 移动附属件数 |  |
| goods_method | failed_original | N_F=当前F的不同original_ID件数；W_F_x=sum_F W_i_x。N_F>0时原物失败单位向量=W_F_x/N_F，N_F*该向量=W_F_x。确证N_F=0时省略分支；未知即不完整。I_F独立按实际transport_method计一次。 | original_ID; responsibility_SFTO; W_i_x; I_i_x; D_original; source_BOM; source_ID; source_version; cp_goods; cp_freight | N_F; W_F_x; 独立 I_F_x |  |
| stocks_method | service_out; failed_original | Goods_pred=opening_goods_count+receipt_events+internal_in_events+customer_return_events-internal_out_events-gross_customer_handover_events-supplier_return_events-condemnation_events-demo_transfer_events-sample_exit_events-confirmed_missing_events。事件类为互斥点数集合；总移交包含全部初始验收及未验收事件各一次。未解释残量=closing_goods_count-Goods_pred，正为实测多余，负为亏缺。condemnation_events仅点数实际现场商品至保留转移，与直接移交独立质检的sample_exit_events互斥；牺牲F状态本身不是另一实物报废事件。报废决定将商品转至保留废物，不是外部发出；演示转移进入资产库存；sample_exit按实际独立质检接收，不再作废物发出。内部ID汇总抵消。Q独立于实物平衡。 | opening_goods_count; receipt_events; internal_in_events; internal_out_events; gross_customer_handover_events; customer_return_events; supplier_return_events; condemnation_events; demo_transfer_events; sample_exit_events; confirmed_missing_events; closing_goods_count; cp_goods | Goods_pred; unexplained_count_residual |  |
| power_method | electricity | E_raw=register_final_kWh-register_initial_kWh+reset_kWh+replacement_kWh或sum(mean_active_W*delta_seconds)/3600000，每电路/时间互斥一种模式。仅减精确已含嵌套thermal_nested_kWh/job_nested_kWh，互斥电表不减。优先直接E_direct_h。按实体电路/设备阶段细分共享实测来源；共享活动设备用reserved_device_seconds_h/reserved_device_seconds_all，共享一般展示照明用served_display_m2_h/served_display_m2_all，要求完整时段覆盖。E_h=E_direct_h+sum(source_shared_kWh*matching_share)。确证不存在共享源则省略比；正共享源须有完整正同单位分母。数量=3.6*E_h/Q。 | register_initial_kWh; register_final_kWh; reset_kWh; replacement_kWh; mean_active_W; delta_seconds; E_direct_h; E_shared_pool; source_shared_kWh; reserved_device_seconds_h; reserved_device_seconds_all; served_display_m2_h; served_display_m2_all; thermal_nested_kWh; job_nested_kWh; meter_boundary; meter_mode; gap_records; cp_power | E_raw; E_h; 3.6*E_h/Q MJ |  |
| waste_dispatch | waste_whole; waste_broken; waste_pack | D_kg=dispatch_gross_kg-dispatch_tare_kg；D_s_h为完整来源/载体/责任分区后的实际唯一已归属发出kg之和，不由库存倒算产生量。数量=D_s_h/Q。接收R_kg=receiver_gross_kg-receiver_tare_kg独立测量；两者互不推算。 | dispatch_gross_kg; dispatch_tare_kg; receiver_gross_kg; receiver_tare_kg; portion_ID; original_owner_ID; actual_assigned_scope; cp_residual | D_s_h; 独立 R_kg |  |
| waste_stocks | waste_whole; waste_broken; waste_pack | Held_pred_kg=held_open_kg+newly_condemned_carrier_kg+returned_kg+actual_state_change_kg-D_kg-sample_exit_kg-confirmed_missing_kg；残量=held_close_kg-Held_pred_kg，正为多余、负为亏缺。actual_state_change_kg=(end_gross_kg-end_tare_kg)-(start_gross_kg-start_tare_kg)仅针对同一保留无事件portion_ID；不得把残量加回强行闭合或从重量变化推断成分/排放。报废决定及以后发出分别为商品至保留、保留至外部，不能重复扣商品。 | held_open_kg; held_close_kg; newly_condemned_carrier_kg; D_kg; returned_kg; actual_state_change_kg; start_gross_kg; start_tare_kg; end_gross_kg; end_tare_kg; event_free_start_time; event_free_end_time; event_free_proof; state_change_portion_ID; sample_exit_kg; confirmed_missing_kg; cp_residual | Held_pred_kg; 带符号保留库存残量 |  |
| capital_method | building; rack; counter; fixture; demo_lamp; pos; computer; router; camera; recorder; power_meter; balance; collection_container; dimension_tool; clock_device | 每个a是一件由physical_object_ID标识的唯一实体物体，即使型号相同也如此；分组发票在计算暴露前须展开为逐件核实物体ID。original_object_count_a=1必须有实际库存/收货证据，不是未识别分组的默认值。独立供应商来源D_a仍为其实际原生件数，不能被该目标件数替代。对每个实际实体资产a，B_a_x为完整互斥寿命交换分子，单位为交换单位x，D_a为独立证实的原始完整物体件数。V_a_x=B_a_x/D_a单位为x/Item(s)。按asset_geometry的固定暴露定义及同单位实际预期全历史L_a以f_a_h=e_a_h/L_a归属h；q_asset_h=sum_a(f_a_h*original_object_count_a)；各q_namedasset_h只汇总其实际asset_row_ID。N_asset_h_x=sum_a(f_a_h*original_object_count_a*V_a_x)。L/B/BOM改变时须对每个历史h替换旧分配：N_old_a_h_x=prior_f_a_h*prior_object_count_a*prior_V_a_x；N_new_a_h_x=revised_f_a_h*revised_object_count_a*revised_V_a_x；delta_a_h_x=N_new_a_h_x-N_old_a_h_x。这些是最终/Q前的原始x单位分子；对同一已核实physical_object_ID，prior_object_count_a=revised_object_count_a=original_object_count_a=1。保留不可改写的旧版和修订版物体/来源/责任方/池/版本记录；替换每个原历史分子，当最终全历史比例之和为一时，核对sum_allh(N_new_a_h_x)=original_object_count_a*revised_V_a_x。错误重复/遗漏的物体ID须按实际原日期的原实物成员/收据及全部受影响历史修正，不得暗改件数、重启制造或把残量归退役期。退役时用e_actual_a_h/sum_allh(e_actual_a_h)替换全部预期比例，覆盖全历史全部受益方。未解释残量须调查/判不完整，不得甩给退役池h；累计比例不能超过一。演示转换使用原W/I，不产生新采购来源。维护事件及实际终端接收载体来源须先按各自物理方法计入一次，再分配寿命；修改寿命不重新开始制造。 | asset_ID; asset_row_ID; model; complete_BOM; original_object_count_a; physical_object_ID; physical_object_count_proof; prior_object_count_a; revised_object_count_a; prior_physical_object_ID; revised_physical_object_ID; prior_source_owner_pool_version; revised_source_owner_pool_version; historical_raw_numerator_records; original_membership_correction_proof; B_a_x; D_a; exchange_unit_x; native_unit; source_ID; source_version; source_stage_ID; excluded_overlap_ID; e_a_h; L_a; e_actual_a_h; all_history_owner_map; floor_polygon; measured_clear_height; void_plant_stair_exclusions; shelf_level_ID; reserved_footprint_m2; shared_aisle_m2; served_display_map; physical_device_interval_h; physical_interval_start_s; physical_interval_end_s; physical_timeline_clock_calibration_ID; interval_h_t; reserved_footprint_a_h_t; direct_device_h_a_h; shared_device_h_a_t; driver_a_h_t; all_driver_a_t; terminal_reserved_connection_seconds; camera_reserved_channel_h; visible_target_display_m2; original_full_FOV_m2; exclusive_scheduler_reservation_map; reserved_processing_seconds; direct_only_proof; shared_positive_proof; acquisition_event; maintenance_event; terminal_receiver_state; terminal_carrier_kg; transport_stage_proof; prior_f_a_h; prior_V_a_x; revised_f_a_h; revised_V_a_x; calibration_ID; cp_assets | q_asset_h; N_asset_h_x; N_old_a_h_x; N_new_a_h_x; delta_a_h_x; 全部历史替换差量 | ghg-product |
| asset_geometry | building; rack; counter; fixture; demo_lamp; pos; computer; router; camera; recorder; power_meter; balance; collection_container; dimension_tool; clock_device | 建筑壳体排除具名货架/柜台/灯具/IT/HVAC：暴露为实际独占预留净室内地面投影m2乘时段h；共享通道按相邻实测预留展示投影比例分配，要求完整互斥实测平面图并排除空洞、楼梯和机房。货架逐实际层使用水平占用/预留货架投影m2*h；柜台使用实际预留工作台面m2*h。不得混合这些几何量。对建筑/货架/柜台，e_a_h=sum_t(interval_h_t*reserved_footprint_a_h_t)，采用该精确物体及层次实际互斥且已分通道的分区。对设备h资产，e_a_h=direct_device_h_a_h+sum_t(shared_device_h_a_t*driver_a_h_t/sum_allh(driver_a_h_t))；driver是此处逐设备固定的面积、处理秒、终端秒或摄像通道h，不能相加。实际仅直接来源省去确证不存在的共享比。所有设备资产的e_a_h及其全历史L_a一律使用实体设备h，含POS及电脑。每个实测physical_device_interval_h=(physical_interval_end_s-physical_interval_start_s)/3600，取自一条校准实体设备时间线。POS/电脑reserved_processing_seconds仅为driver_a_h_t及完整全部责任方分母的责任方/时间预留图，不能作h暴露或直接加到direct_device_h_a_h。直接实测设备秒须/3600后形成direct_device_h_a_h；共享实测设备h按通用设备h公式及这些原始同单位预留秒驱动量分配。同步请求按原始冻结调度预留分割同一个实测实体时段；归属设备h之和必须等于该实测实体时段，不能把并发请求时长相加当额外设备时间。通电店铺灯具和demo_lamp使用含关闭/待机的预留实体设备h，按冻结互斥服务展示投影图分配；不得用名义流明/功率/寿命驱动。POS/电脑/支付硬件使用该实测时间线的实际实体设备h，含失败/空闲预留会话；原预留处理秒仅分割这些h；router在每设备时段按实际各终端预留连接秒数分配实体设备h；camera用实体设备h乘冻结可见目标展示m2/完整原视野m2，含其他及空白区域；recorder在每时段按全部连接录像通道实际预留摄像通道h分配实体设备h。同步通道共享一个实体录像机时段，不能各得整设备小时。power_meter按每次测试预留实体设备h，含失败尝试；balance、collection_container和dimension_tool按称量/几何会话实际预留实体物体h分配，含失败会话；clock_device按全部日常记录会话分配实体设备h。确证仅直接服务的设备省去不存在的共享比；正的共享设备时段只在全部实际受益方分配一次。同步多通道不得各获整设备小时。全历史L与e严格使用同一暴露单位和几何定义。 | asset_ID; asset_row_ID; model; complete_BOM; original_object_count_a; physical_object_ID; physical_object_count_proof; prior_object_count_a; revised_object_count_a; prior_physical_object_ID; revised_physical_object_ID; prior_source_owner_pool_version; revised_source_owner_pool_version; historical_raw_numerator_records; original_membership_correction_proof; B_a_x; D_a; exchange_unit_x; native_unit; source_ID; source_version; source_stage_ID; excluded_overlap_ID; e_a_h; L_a; e_actual_a_h; all_history_owner_map; floor_polygon; measured_clear_height; void_plant_stair_exclusions; shelf_level_ID; reserved_footprint_m2; shared_aisle_m2; served_display_map; physical_device_interval_h; physical_interval_start_s; physical_interval_end_s; physical_timeline_clock_calibration_ID; interval_h_t; reserved_footprint_a_h_t; direct_device_h_a_h; shared_device_h_a_t; driver_a_h_t; all_driver_a_t; terminal_reserved_connection_seconds; camera_reserved_channel_h; visible_target_display_m2; original_full_FOV_m2; exclusive_scheduler_reservation_map; reserved_processing_seconds; direct_only_proof; shared_positive_proof; acquisition_event; maintenance_event; terminal_receiver_state; terminal_carrier_kg; transport_stage_proof; prior_f_a_h; prior_V_a_x; revised_f_a_h; revised_V_a_x; calibration_ID; cp_assets | e_a_h; L_a 匹配单位; physical_device_interval_h | ghg-product |
| native_service | cleaning; thermal; payment; admin; backend; network; capture; storage; qa_job | 原生来源B_job_x及独立实测D_job覆盖全部直接责任方及未归属共享集合的所有实际原始服务预留/活动。目标q_job_h另算：实际责任方直接原生活动之和，加每个共享原生活动乘其固定完整因果受益方比例；q_job_h=direct_activity_h+sum(shared_activity*shared_driver_h/shared_driver_all)。穷尽证据确证无共享活动时省略该比；正共享活动要求完整有限正shared_driver_all。各q_row_h与q_namedcard_h是同一独立计算具名服务/卡的原生活动，不是第二次分配。原始D_job并不自动等于目标直接加共享件数，必须独立证明。保留无结果/中止/失败/重复/未使用预留阶段；q_job_h=0不抹除已经精确归属责任方的资源。按实际来源/阶段/责任方/版本/已应用层次证据将每个来源阶段划为JOB未归属B_unassigned_job_x与精确FINAL_OWNER数量B_exact_job_h_x，并守恒B_job_x=B_unassigned_job_x+sum_allh(B_exact_job_h_x)。然后N_job_h_x=(q_job_h/D_job)*B_unassigned_job_x+B_exact_job_h_x。仅未归属余部接收服务系数；精确实际已归属数量只跳过有证已应用层。D_job始终须为正。不得再对N应用目标比例。实际运输、处理、资本先用transport_method/treatment_method/capital_method形成来源阶段，不适用通用预留秒数法。 | job_ID; service_row_ID; contract_ID; native_unit; D_job; D_job_all_owner_map; B_job_x; B_unassigned_job_x; B_exact_job_h_x; source_ID; source_version; source_stage_ID; actual_assigned_scope; applied_layers; owner_h; direct_activity_h; shared_activity; shared_driver_h; shared_driver_all; reserved_surface_m2; worked_surface_m2; reserved_zone_m3h; zone_polygon; clear_height; solid_void_exclusions; thermal_plant_BOM; thermal_mode; temperature_humidity_purpose; setpoint_records; actual_served_conditions; thermal_boundary_vertices_m; thermal_geometry_calibration_ID; thermal_survey_time_location; thermal_bounded_floor_area_m2; thermal_exclusion_spatial_tags; thermal_clear_height_m; thermal_ineligible_volume_m3; reserved_eligible_zone_m3; served_interval_start_s; served_interval_end_s; thermal_clock_calibration_ID; thermal_sensor_ID; thermal_sensor_calibration_ID; thermal_sample_time_s; thermal_temperature_value_unit; thermal_humidity_value_unit; thermal_monitoring_cadence_s; thermal_gap_coverage_uncertainty; original_component_B_x; original_component_D; original_component_native_unit; fuel_refrigerant_source_vectors; nested_local_meter_stage; payment_attempt_ID; request_ID; qa_attempt_ID; qa_original_request_ID; qa_request_time_s; qa_request_event_ID; qa_request_event_evidence; qa_reservation_event_ID; qa_reservation_event_time_s; qa_reservation_event_evidence; qa_request_absence_proof; qa_reservation_absence_proof; qa_job_start_s; qa_job_start_event_ID; qa_reservation_start_s; qa_reservation_end_s; qa_cancel_time_s; qa_cancel_reason; qa_original_request_attempt_map; qa_executed_stage_resources; executed_stage_status; reserved_processing_seconds_h; reserved_processing_seconds_all; reserved_staff_h; directional_transmitted_bytes; frame_ID; frame_count; visible_target_m2; full_FOV_m2; retained_bytes; storage_interval_h; original_frame_owner; sample_original_ID; sample_carrier_fate; source_asset_BOM; source_transport_records; source_treatment_records; source_calibration_ID; absence_proof; scope_overlap_ID; cp_services | q_job_h; N_job_h_x; 独立 D_job | ghg-product |
| service_drivers | cleaning; thermal; payment; admin; backend; network; capture; storage; qa_job | cleaning原生单位及D为每原始工作在执行前冻结的实际正数预约预留表面m2；不依赖成功清扫面积，保留实际出行/准备/失败/未使用阶段。目标直接预留m2加共享预留m2乘完整互斥预约责任比例形成q；已清扫m2只作结果质检。thermal为实际完整合同室内热环境来源，本PCR定义的完整服务原生参考为预留受热环境服务m3*h，与每个原始能源/燃料/制冷剂/设备来源的原生D（kWh/kg/件及其实际来源单位）分开，不能用m3*h代替这些D。固定供热/制冷模式和实际温湿度用途、设定及实测受服务条件；不同用途/温度范围不能仅因都用m3*h视为可比。 热环境服务几何量采用校准实际内部边界顶点/长度/净高m、地面面积m2及独立实测不合格固体/机房体积m3，保留实际测绘位置/时间/校准。合格区域m3=实测完整内部边界区域多边形面积乘实际净高减互斥实测不合格体积。体积扣减前使用完整边界地面面积thermal_bounded_floor_area_m2；每个固体/机房/空洞排除项有唯一精确空间标签，只扣一次，不能还从完整地面多边形移除。预留区域体积由同一实际净高/合格空间分区确定，净高不同时不能套无关纯地面比例。原生m3*h按每个完整互斥预留合格区域体积乘同步记录的实际受服务起止秒数/3600积分；保留精确服务区的模式/用途、实际设定和实测温湿度时间序列、传感器校准、配置条件监测周期、缺口/覆盖及不确定性。可比性要求同一有证热环境模式、温湿度服务用途、合格空间定义和合同服务范围；不相容范围须分开，不能合并m3*h。仅在有证物理可比的同一服务范围内，q_thermal_h为实际责任方直接预留合格m3*h，加共享预留合格m3*h乘该精确区域/时段冻结目标预留合格体积时间/全部受益方完整预留合格体积时间比例。完整互斥实测体积时间预留图包含关闭/空闲小时；不得再乘第二次地面面积比。要求真实签名完整设备/服务BOM、全部实际供热/制冷/燃料/制冷剂/资本/维护/终端处理、实际原生B/D及精确本地电表排除；没有这种实际完整来源时本路线不完整，不能仅以电力替代。支付单位为实际不同provider attempt_ID，含失败/撤销及其实际执行范围；后台单位为实际request_ID；qa_job为从同一工作中有实际证据的原申请事件或原资源预约事件之最早者开始的独立标识原始日常检查job_ID，包含早于申请的预约；不以成功结果起算。qa_job_start_s=min(全部实际存在且有证的原申请/原预约事件时刻)，qa_job_start_event_ID标识该实际最早事件。缺少一类事件须在qa_request_absence_proof或qa_reservation_absence_proof中有肯定缺席证据，不能虚造其时刻或用零。未知/缺证使工作时序不完整。建立工作起点须至少有一个实际有证原事件；若两类均无证但资源实际发生，保留这些资源并标时序不完整，不得虚造工作或起点。保留两类原事件ID、时刻及证据链接，保留从最早真实事件到取消/结束的全部实际资源，含晚登记申请之前的资源。保留qa_original_request_ID、qa_request_time_s、qa_reservation_start_s、qa_reservation_end_s、qa_cancel_time_s、qa_cancel_reason及qa_attempt_ID，以及全部申请/预约/准备/失败/无结果/重复/取消的实际执行阶段和资源；测试前取消不抹除已发生行政/准备/运输/设备资源。重复尝试各有实际不同attempt ID并关联原请求，原生D_job统计覆盖全部责任方且独立证实的完整原工作集合，含已登记取消预留；不能用成功工作分母或完整成功系数。各自独立统计覆盖全部责任方的D及目标h的q；共享尝试按全部受益方冻结预留处理秒数分配。行政原生预留职工h按实际排班/任务时段及各时段全部受益方预留秒数。网络GB采用实际传输双向字节/10^9，优先直接数据包责任证据，共享流量按实际冻结终端预留秒数；保留失败及空闲协议流量。拍摄为实际不同frame_ID；D与n用同一帧数，共享影像按冻结互斥可见目标展示m2/实际完整视野m2分配一次，含其他及空白区域。存储GB*h单独对实测保留字节/10^9乘实际时段h积分，保持原数据包/帧责任冻结；以后保留时长不得重分拍摄制造。远端供应商资本/能耗仍在其来源内，只有精确证明重复的本地来源阶段可以排除。 | job_ID; service_row_ID; contract_ID; native_unit; D_job; D_job_all_owner_map; B_job_x; B_unassigned_job_x; B_exact_job_h_x; source_ID; source_version; source_stage_ID; actual_assigned_scope; applied_layers; owner_h; direct_activity_h; shared_activity; shared_driver_h; shared_driver_all; reserved_surface_m2; worked_surface_m2; reserved_zone_m3h; zone_polygon; clear_height; solid_void_exclusions; thermal_plant_BOM; thermal_mode; temperature_humidity_purpose; setpoint_records; actual_served_conditions; thermal_boundary_vertices_m; thermal_geometry_calibration_ID; thermal_survey_time_location; thermal_bounded_floor_area_m2; thermal_exclusion_spatial_tags; thermal_clear_height_m; thermal_ineligible_volume_m3; reserved_eligible_zone_m3; served_interval_start_s; served_interval_end_s; thermal_clock_calibration_ID; thermal_sensor_ID; thermal_sensor_calibration_ID; thermal_sample_time_s; thermal_temperature_value_unit; thermal_humidity_value_unit; thermal_monitoring_cadence_s; thermal_gap_coverage_uncertainty; original_component_B_x; original_component_D; original_component_native_unit; fuel_refrigerant_source_vectors; nested_local_meter_stage; payment_attempt_ID; request_ID; qa_attempt_ID; qa_original_request_ID; qa_request_time_s; qa_request_event_ID; qa_request_event_evidence; qa_reservation_event_ID; qa_reservation_event_time_s; qa_reservation_event_evidence; qa_request_absence_proof; qa_reservation_absence_proof; qa_job_start_s; qa_job_start_event_ID; qa_reservation_start_s; qa_reservation_end_s; qa_cancel_time_s; qa_cancel_reason; qa_original_request_attempt_map; qa_executed_stage_resources; executed_stage_status; reserved_processing_seconds_h; reserved_processing_seconds_all; reserved_staff_h; directional_transmitted_bytes; frame_ID; frame_count; visible_target_m2; full_FOV_m2; retained_bytes; storage_interval_h; original_frame_owner; sample_original_ID; sample_carrier_fate; source_asset_BOM; source_transport_records; source_treatment_records; source_calibration_ID; absence_proof; scope_overlap_ID; cp_services | q_row_h 采用实际行原生单位; 独立 D_job; qa_job_start_s; qa_job_start_event_ID | ghg-product |
| transport_method | loaded_freight; empty_freight; idle_freight; failed_original; building; rack; counter; fixture; demo_lamp; pos; computer; router; camera; recorder; power_meter; balance; collection_container; dimension_tool; clock_device; cleaning; thermal; qa_job; treatment_whole; treatment_broken; treatment_pack; partial_handling | 对每个原始车辆区段来源、货运委托、事件及原始目的责任方层都使用匹配类型活动及完整同单位正驱动量：载货=sum(实际载荷吨*实际载货km)；空驶=sum(发车前冻结的因果预留货容*实际空驶km)；通电静止空闲=sum(冻结因果预留货容*实际静止h)。每车辆来源冻结一种实际约束货容单位kg或m3，禁止相加异维。 frozen_reserved_capacity必须由原运输方发车前审定的实际约束及完整原受益方预留账确定，不能由以后建模选择。kg模式取得实际车辆允许总质量记录及独立校准的当前运行皮重，须在校准整车地磅上称完全无货运行车辆并记录实际车体/驾驶员/燃料状态（在该确证无货称量中vehicle_operating_tare_kg=vehicle_operating_gross_kg，不用铭牌/默认皮重）；合格载荷容量为允许总质量减实际运行皮重。全部受益方含失败/未使用预留的实际预留kg须在发车前记录，并与实际可用容量对账且不得超额预留。实际载货毛重只减外部搬运承托容器皮重；原灯、原厂箱、内含驱动和插头头属于货物，不能扣作皮重。m3模式以校准实际内长/内宽/净高m或实测地面多边形乘高度测绘合格货舱分段；逐个实测固体固定件、阻挡/禁用体积及不可用空洞只扣一次，形成完整互斥货舱图。记录全部受益方含未使用预留的实际搬运包络及允许朝向，用实测外包装尺寸m；预留必须适合实测互斥合格容量。原运输规划记录须明确该来源/区段哪种实际货容单位构成约束；缺失或冲突证据即不完整，不能以灯具名义质量或含糊目录包装体积代替。载货活动用实测货物kg/1000*loaded_km；适用时以实测路线m/1000得km；stationary_h=(actual_stop_end_s-actual_stop_start_s)/3600，采用同步原时钟。空驶货容距离和空闲货容时间在每层保持同一记录kg或m3单位；禁止以假定密度换算kg/m3。每个剩余层按实际输入已归属活动乘目标匹配驱动量/sum_all匹配驱动量。SOURCE从实际全来源活动开始；已归属CONSIGNMENT/EVENT/FINAL_OWNER范围从其实际独立证实已分配活动开始，不能从整来源仅省去一个系数；只跳过确证已应用层。载货供应商原生tkm、空驶vehiclekm、空闲vehicleh各有独立正D及B，不是这些归属分母。完整供应商若确证覆盖实际空驶/空闲区段，按精确来源ID排除重复阶段；覆盖未知即不完整。保留失败/未使用预留。以后S/F/T/O只选择原商品W/I，不能改写历史逆向/支持服务责任图。资产运输先进入资产B再乘一次寿命比；处理/清洁工作运输进入未归属或精确责任阶段一次，不能再受整工作目标系数。 | transport_source_ID; segment_ID; consignment_ID; event_ID; original_owner_ID; source_version; actual_assigned_scope; actual_assigned_activity; applied_layers; mode; payload_tonnes; loaded_km; empty_km; stationary_h; binding_capacity_unit; frozen_reserved_capacity; carrier_binding_constraint_record; vehicle_permissible_gross_kg; vehicle_operating_gross_kg; vehicle_operating_tare_kg; operating_tare_calibration_ID; cargo_gross_kg; external_holder_tare_kg; cargo_scale_calibration_ID; reserved_capacity_all_beneficiary_map; compartment_segment_ID; compartment_internal_dimensions_m; compartment_floor_polygon_m2; compartment_clear_height_m; solid_fixture_volume_m3; blocked_keepout_volume_m3; unusable_void_volume_m3; disjoint_eligible_compartment_map; package_outer_dimensions_m; permitted_package_orientation; geometry_calibration_ID; route_m; actual_stop_start_s; actual_stop_end_s; source_matching_driver_map; consignment_matching_driver_map; event_matching_driver_map; owner_matching_driver_map; B_transport_x; D_transport; provider_native_unit; vehicle_ID; clock_ID; distance_evidence; payload_weighing_evidence; empty_idle_included_proof; asset_or_job_parent_ID; overlap_ID; cp_freight | q_mode_h; 已归属实际原生运输活动 | ghg-product |
| treatment_method | waste_whole; waste_broken; waste_pack; treatment_whole; treatment_broken; treatment_pack; partial_handling | 按直接校准毛重减皮重kg记录发出D，独立记录接收方处理前R及实际portion_ID在接收/拒收/退回/部分/完整阶段的历史。完整处理原生U仅含实际经该精确匹配供应商完整处理的唯一原始处理前部分，不能用全部D/R或重复尝试。来源至载体至原始责任方各层均使用匹配唯一完成U kg；完成U来源分母排除未完成/拒收部分。原生D_treat是独立完整原始供应商处理前kg，z=B/D_treat；实际目标U只驱动z一次。U_s_h为经上述完成U映射归属h且匹配状态s的unique_completed_U_kg之和；q_partial_handling_h为固定直接或J层之后的actual_resource_h之和；q_mode_h为各运输模式产生的已归属活动。确证无U时不采用完整处理来源，实际部分资源仍保留。对实际部分/搬运阶段r，用原始时长t_r及独立采样的同部分随时间质量m_r(t)形成J_r=integral(m_r(t)dt) kg*h；在每个剩余层都按完整同阶段部分/载体/责任方J分配实际实测阶段资源h。优先固定直接实测细分。采集校准且独立的阶段质量/时间记录及缺口； stage_mass_time_samples每个记录采用以下精确键：stage_sample_stage_ID；stage_sample_portion_ID；stage_sample_original_owner_pool_version；stage_sample_time_s；stage_sample_gross_kg；stage_sample_external_holder_tare_kg；stage_sample_holder_ID；stage_sample_scale_ID；stage_sample_scale_calibration_ID；stage_sample_clock_ID；stage_sample_clock_calibration_ID。逐实际观察计算stage_sample_net_kg=stage_sample_gross_kg-stage_sample_external_holder_tare_kg。净载体质量包含原包装/所含部件；仅外部测量承托容器可作皮重。独立记录实际部分进入/离开时间及每次添加/移除/拆分/合并边界；把原时间线划为同阶段连续互斥区间，子部分保持原责任方及数量一次。日常使用前须对实际秤/记录器/过程变化固定实测响应时间/阶跃试验资格及配置采样周期；保留资格试验、response_time_s、configured_cadence_s、验收证据及不确定性，证明该观察能解析实际质量变化。对合格无事件区间内相邻实测端点k与k+1，J_interval_kg_h=0.5*(stage_sample_net_kg_k+stage_sample_net_kg_k1)*(stage_sample_time_s_k1-stage_sample_time_s_k)/3600；只有独立资格证据支持这两个实测端点间插值时才用梯形积分。仅从实际阶段进入至离开的完整连续实测区间求和。缺口记录包含起止s、受影响部分/阶段、缺失覆盖、原因及量化不确定性；缺失/未合格覆盖仍不完整，不能赋接收kg、猜停留或跨缺口插值。同一观察J部分及同阶段kg*h分母须在每个来源/载体/原责任层保留。保留载体无事件状态变化端点对须标识、互不重叠且覆盖每个已观察状态变化；独立称量同部分起止对保留外部承托容器身份/皮重、校准原时刻及无事件证据，实际材料事件变化另记。未知或未观察变化覆盖仍不完整；原包装绝不可扣作外部承托容器。 不能用接收质量乘猜测停留、下层通用质量比例或目标h再乘目标比例。失败/退回运输按实际模式。发出整Waste仅为不表征实物载体附属流；只表征实际匹配完整及部分来源输入，不在发出时自动套完整处理或重复所含材料。 | carrier_ID; carrier_state; constituent_BOM; original_ID; original_owner_ID; dispatch_ID; receiver_ID; attempt_ID; portion_ID; dispatch_gross_kg; dispatch_tare_kg; D_kg; receiver_gross_kg; receiver_tare_kg; R_kg; returned_kg; unique_completed_U_kg; completion_proof; held_open_kg; held_close_kg; newly_condemned_carrier_kg; actual_state_change_kg; state_change_portion_ID; start_gross_kg; start_tare_kg; end_gross_kg; end_tare_kg; event_free_start_time; event_free_end_time; event_free_proof; sample_exit_kg; confirmed_missing_kg; stage_start; stage_end; stage_mass_time_samples; stage_sample_stage_ID; stage_sample_portion_ID; stage_sample_original_owner_pool_version; stage_sample_time_s; stage_sample_gross_kg; stage_sample_external_holder_tare_kg; stage_sample_holder_ID; stage_sample_scale_ID; stage_sample_scale_calibration_ID; stage_sample_clock_ID; stage_sample_clock_calibration_ID; actual_portion_entry_s; actual_portion_exit_s; portion_add_remove_split_merge_events; child_original_owner_quantity_map; response_qualification_test_ID; response_time_s; configured_cadence_s; cadence_qualification_acceptance; sample_uncertainty_kg; stage_gap_records; gap_start_s; gap_end_s; gap_portion_stage_ID; gap_missing_coverage; gap_cause; gap_quantified_uncertainty; eventfree_pair_ID; eventfree_pair_nonoverlap_coverage_map; external_holder_ID; external_holder_tare_proof; actual_resource_h; source_stage_J_map; carrier_stage_J_map; owner_stage_J_map; D_treat; B_treat_x; native_unit; source_ID; source_version; actual_assigned_scope; applied_layers; scale_calibration_ID; clock_calibration_ID; signed_receiver_acceptance; overlap_ID; cp_residual | U_s_h; q_partial_handling_h; stage_sample_net_kg; J_interval_kg_h; 阶段J | ghg-product |
| complete_method | 所有清单行 | 每个实际输入保留来源ID/版本/BOM/范围、原生来源单位、独立正D、未归一化B_x、责任阶段及精确重叠ID。将每个归一化模块z_x乘原始D恢复原分子，再归属；不得对z第二次乘D。目标原生活动q对原z只展开一次，精确责任阶段按native_service保留。仅对交换身份/属性/单位相同者将原始核心分子与互斥外部/资产分子相加，然后final amount_x=(core_h_x+external_h_x)/Q。计failed_original的W_F一次及其独立F入场运输；成功S及演示T不进F。禁止kg加MJ、归一化值加原始值，或将载体附属流再作背景。未知身份/背景/数量均不完整；不存在必须有实际穷尽原ID/场所/期间来源证据，并在计算前省略不存在的未定义比。正来源D、资产L/全历史暴露及最终Q不能因仅直接归属而免除。 | Q; core_h_x; external_h_x; source_ID; source_version; D_job; B_job_x; D_a; B_a_x; D_transport; B_transport_x; D_treat; B_treat_x; cp_goods; cp_assets; cp_services; cp_freight; cp_residual | 每参考流最终amount_x | ghg-product |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| coverage | 所有清单行 | 逐具名路线、事件及来源证明实际适用/不存在；全池及以后历史纳入失败、无销售、空闲及未知期间。缺口明确保持不完整。 | 原签名场所/事件/合同覆盖及缺口图 |
| measurement | 所有清单行 | 保留独立原始单位/校准/时钟/几何、完整B/D及实际当前状态。无默认质量/功率/寿命/密度，不自动件数转kg。 | 实际完整原字段、不确定性及仪器/来源范围 |
| dedup | 所有清单行 | 按精确来源/事件/阶段/责任方/版本ID守恒整原物W/I、完整资产及原生服务向量。互斥原来源展开一次，最终Q仅除一次；证明每D独立于目标q。 | 来源向量守恒、独立D证据及全历史替换账簿 |
| bilingual | 所有清单行 | 逐对应英中字段阅读对象、方向/类型、公式/单位/分母、否定/条件/例外及义务强度；实际解析非空数组补充人工审核。 | 成对语义及实际解析字段审核 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| identity_complete | 所有清单行 | 每个未解决行在数据包完整前须有官方公开身份/类型/状态/属性/单位/介质直读证据及兼容背景来源。件数支持UUID仅证明件数，不证明服务/灯具身份。对照原BOM/来源/数量及实际接收方/供应商范围；禁止近名替代、把厂家目录当LCI或虚构零。 |  |
| ledger_check | 所有清单行 | 独立对账实物商品、保留废物、演示资产、最终S/F/T/O、Q、每实际来源向量/D及逐层责任。带符号未解释多余/亏缺及未知处理/设备/来源覆盖阻断完整；不得零截断、抵消失败工作或给回收信用。逐阶段核对原ID、单位、分母，并在迟发退回/寿命改变后替换全部历史版本。 |  |
| projection_check | 所有清单行 | 本候选科学审查仍待完成。要求完整双语规则/卡/协议/Raw/Inputs/Used-for审核、正常确定同步及目标有限检查；标记/schema/检查状态不批准方法学，也不验证现场测量。不得从本候选宣称已审/已发布。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 按最终有效原灯服务的增量RETAIL；可选独立GOODS加入S W/I一次 |
| allowed_use | 来源完成后仅限本配置实体专门店柜台路线 |
| excluded_use | 泛化全照明行业；灯具制造/使用LCA；批准/合规声明 |
| required_metadata | 全部必需限定信息；精确原生B/D/来源版本；来源责任历史；完整支持合同及未解决身份 |
| required_quality_disclosure | 候选/科学审查待完成、实际测量不确定性/缺口、每零/不存在证据及来源重叠决定 |
| update_trigger | 批次/BOM/配置/路线/供应商/来源/寿命/迟发退回改变时替换受影响原历史及投影 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-lighting | official_guidance | UNSD CPC Version 3.0, 62243 explanatory note, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62243; retrieved 2026-11-02 | 分类范围为465组照明设备及部件的专门零售；不要求本PCR覆盖所有品种。 |
| flos-kelvin-us | handbook | Flos, Kelvin Led Base F3311030 US technical specification, four pages, printed 10/31/2026; https://flospro.s3.eu-central-1.amazonaws.com/tech-spec-prod/tech-spec-kelvin-led-base-f3311030_us-en-US.pdf; retrieved 2026-11-02 | 第1-2页支持真实型号、内含LED及远置驱动电源、无电池及多个插头选项；第3-4页标识备件总成。规格和图纸不能证明批次BOM、质量、零售能耗、服务寿命或LCI。 |
| lightology-route | handbook | Lightology first-party About, product FLO159095/F3311030 and Contact pages; https://www.lightology.com/index.php?module=about ; https://www.lightology.com/index.php?module=prod_detail&prod_id=159095 ; https://www.lightology.com/index.php?module=contact ; retrieved 2026-11-02 | 芝加哥照明实体展厅和列示SKU只支持路线真实可行。零售页旧性能参数与当前厂家规格有差异；两者均不证明实际门店库存、柜台成交、配置或退货。 |
| ghg-product | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), Chapter 9 p.63, https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅支持优先细分和一致物理分配的一般原则。下列方程、服务边界及采集方法是本候选PCR设计，并非该来源规定的默认值，也不构成符合整项标准的声明。 |
