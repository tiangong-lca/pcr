---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-dairy-products-eggs-and-edible-oils-and-fats
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 原厂密封不透明玻璃瓶特级初榨橄榄油的实体专门店现场零售服务

## 1. 范围与适用性

本方法按b_route及b_plant覆盖实体食用油专门店现场的可复用原装不透明玻璃瓶特级初榨橄榄油零售服务类别。商业案例示范可辩护的植物油子集，不覆盖整个乳品/蛋/油脂分类叶。任何实际数据集完整前均须取得现场/供应方/科学证据。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-dairy-products-eggs-and-edible-oils-and-fats |
| classification_refs | CPC3.0:62222，较窄植物油服务子集；官方大类标题保留于manifest classification_refs。 |
| covered_products | Olea europaea油橄榄经机械提取、无调味无添加的特级初榨橄榄油原厂密封不透明玻璃瓶实体专门店零售；实际品种、采收年份、容量、批次及BOM定义同质配置g，不限品牌 |
| excluded_products | 其他油、乳品、蛋、散装/分装、开瓶销售、品尝、批发、网上下单/提货/配送及供热制冷设备服务门店。 |
| representative_product | Castillo de Canena Primer Día de Cosecha Picual 500mL不透明樱桃色玻璃商品仅为证据案例；图片2025采收年份不是实际库存、容量要求、默认BOM或等级限值 |
| production_route | 供应商成品原瓶→零售接收/保管/货架→收银终端消费者验收，含常规独立牺牲质检及全部真实失败/退回支持。上游油提取/灌装为待核供应路线，不是零售制造。 |
| market_state | 完好不透明玻璃原包装内未开封液态食用油；实测常温光照/时间/温度及供应批次要求，不假定化学状态恒定。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 规定原瓶的合格专门店现场零售服务。 |
| 数量要求 | 一不同原瓶最终有效验收；参考是一项服务，不依赖标称容量及实际油/瓶质量 |
| 性能要求 | 核实实际SKU/批次/封口、合同品质验收及渠道；失败和撤销不计。 |
| 使用寿命或周期 | 从接收至最终收银验收及完整预定报告/更正窗口；原记录持续追踪后续退回。 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一原厂密封特级初榨橄榄油瓶的实体专门店现场零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际供应SKU/采收年份/批次、Olea europaea植物身份及品种; 原厂密封不透明玻璃规格、实测容量及完整实测BOM; 核实的供应商加工路线及组成; 食用油实体专门店货架/收银终端消费者渠道证据; 接收及最终验收门与唯一原件ID; 预先确定的场址/配置池及报告/更正日期; 最终有效Q及实际总事件/退回台账; 当前S/F/T/O及原出厂W/独立入场I责任; 实际光照/温度/储存时间及全期无供热制冷设备证明; 真实完整供应方合同及全受益归属; 常规牺牲质检计划及实际样品/载体去向; 不确定性及身份/科学完成未决披露 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 每参考流一最终有效original_ID服务，按c_goods；物理移动不代替最终验收。 |
| m_original | failed_original | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 实际完整来源等效失败原件N_F，独立于当前湿kg；c_goods/b_sources。 |
| m_energy | electricity | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | c_electric将实测归属kWh乘3.6转MJ一次；不得用油热值或声明包装容量。 |
| m_carrier | bottle_waste; board_waste; film_waste | 质量 | kg | 按c_waste独立测实际同状态完整载体湿kg，不以名义标称件数/体积转kg。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 零售门实际接收的完好指定供应瓶，附原出厂W及单独入场I责任；实际实物接收仅作保管QA，不把全部商品制造算入RETAIL。 |
| starting_condition_role | 增量零售服务，含失败原件制造/入场；须完整完成支持。 |
| product_classification_scope | 仅CPC62222植物油；按b_route较窄。 |
| recursive_input_rule | 不递归向自身添加本零售服务。保留实际原W/I及failed_original输入；原库存移动不重复表征。 |
| upstream_dataset_requirement | 实际逐原件出厂BOM/制造向量、独立入场阶段、具体完整供应方及资产向量，保留原单位/D；c_complete。 |
| disclosure | 完整场址/时段/池、渠道/设备门、S/F/T/O历史、Q、批次/BOM/供应方/身份/科学缺口及分类型分子/不确定性。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_route | all inventory rows | 仅准入有证据的食用油实体专门店内，终端消费者现场货架选购、收银台交接的Olea europaea油橄榄机械提取、无调味无添加的特级初榨橄榄油原厂密封不透明玻璃瓶。品牌、品种、采收年份和瓶容量为参数，不是必须采用的案例数值。按厂家/场址/地区、物种/品种、采收年份/批次、提取/灌装路线、声明组成与等级依据、油状态、标称/实测容量及净装量、瓶颜色/涂层/瓶体/封盖/内衬/标签/胶和外包装BOM、放行储存/保质期与验收合同固定同质g。核验实际供应放行、加工及原料声明、批次文件、实测完整BOM和净装量、门店/渠道/交易证据；图片和Castillo案例不能证明另一g。特级初榨状态须有实际放行/分析证据，并依据预先声明的适用等级依据，不能虚构通用过氧化值限值。各g及来源/供应方/阶段版本分别建池，保留自身W/I、测量和现有固定采集/计算规则；只以实际归属总量除以对应最终有效Q一次并披露产品构成。不得继承案例密度、500mL装量、等级限值或储存值。排除其他等级/油、调味/添加混合油、非玻璃或透明瓶、批发、网上下单/预约提货/配送、分装、品尝和开瓶销售；独立牺牲性质检仍纳入。其他乳品及蛋不属本较窄方法。身份或路线未知则阻断适用性，数量缺失保持未知；b_plant的全期间无服务设备条件仍强制适用。 | un-cpc-62222; castillo-picual |
| b_native | all inventory rows | 分别保留实际配置g、组分X、来源/事件/阶段/版本、实测原生活动n及其单位/产出门/状态/期间、原来源交换分子A和参考分母D。同一来源-阶段-范围固定一种互斥表示：以D为基准的RAW向量为A*n/D；NORMALIZED中x=A/D，采用x*n；EXACT_ATTRIBUTED_RAW采用已证确切责任方/池/版本的原实际已归属分子，仅跳有记录的已应用层。D绝不是实测n，已除最终Q的向量不得再次分配。原生质量/体积/计数仅用同g实测质量/密度/组成换算；正活动D或覆盖未知即不完整。完整物件/服务包与其内含X不得和独立组分重复；部分覆盖须实际签署阶段/组分映射并具名原子增补。核对原来源总量，只在同一实际采集范围内采用尚未分配的专用层，合计相容原交换分子并最终除匹配Q一次。其他符合b_route的厂家采用相同固定方法，不复用案例向量。 | ghg-product-2011 |
| b_plant | retail; hygiene; quality; digital; capital | 本准入门店不设供热制冷设备：须用全期图纸、设备与公用工程合同、房东/共享服务记录、现场核查及事件日志，证明所有直接/共享/租赁/房东/临时/备用服务区域在营业/停业/空闲/维护时段均不存在空间或工艺加热制冷（含外购热及非制冷剂加热器）、固定燃烧和制冷剂设备。没有账单不足以证明不存在；未知即阻断适用。必要的照明、收银、网络、安防及质检/清洁支持仍纳入。若存在设备，本路线不得宣称完整：准入前须采用另经审查、具体列明热/燃料/制冷剂、回收及外界介质方法的路线。电力不覆盖这些遗漏源。 | jrc-retail-2013 |
| b_sources | failed_original; retail_service; freight_loaded; freight_empty; freight_idle | RETAIL从零售商实际接收门开始，纳入真实运营、支持及全部失败原商品在供应商出厂门的制造W_F和独立入场运输I_F。逐原件定义出厂供应商向量W_o，含油、完整玻璃瓶、封盖/内衬、标签/胶及原外包装份额；独立取得实际批次净装量与部件BOM/LCI，不以纯玻璃千克、标称容量、营养值或网页1千克替代。每原件o当前具有唯一S_o/F_o/T_o/O_o状态（最终有效销售/零售失败/有名的后续责任方/保留未结责任），合计1。W_F=sum F_o*W_o；N_F=sum F_o。实际failed_original产品输入为N_F/Q，N_F>0时逐原件供应向量为W_F/N_F，仅展开W_F一次；独立证明N_F=0时分子确为零，不做除零。独立入场运输按同一F原件应用c_carriage。T将实际W/I责任移交有名接收方及版本，不虚构物理移动或消除未定责任。O保留原件待后续更正。仅在另列名GOODS系统中一次加入S制造/入场运输，不能以此作为RETAIL完整条件。W/I捆绑须验证阶段分拆并只计一次；阶段交叠未明则不完整。 | ghg-product-2011 |
| b_completion | all inventory rows | 实际存在的清单卡均为强制项。本方法准入的完整有界服务包，须有真实签署合同、原单位/分母、完整实测供应方清单、组成/阶段、时空边界及排除项。合同标题或许可证不构成证据。清洁服务包含其耗材、水、设备、运输及全部清洁来源残余物处置；分析服务包含实验室试剂/公用工程/仪器/耗材和实验室残余物处理，排除原商品样品及另列样品运输。资产包包含完整同型号/BOM制造、安装、实际维护及同一对象最终处理，排除现场运营电力和独立记录的资产运输。互联网、支付、行政、采集及存储是互异的具体供应阶段，不能互相代替。存在实际缺失交换/阶段或不兼容服务包时，须先增加具体两语原子卡/协议并审查，不能用泛化选择项。零售购物袋、打印小票或标签未经明确增补不得准入。 | jrc-retail-2013; ghg-product-2011 |
| b_physical | retail_service; bottle_waste; board_waste; film_waste | 原商品件数库存须与待处置废物当前湿千克、实际交接总事件和最终服务Q分开。按唯一(original_ID,event_ID)计真实保管事件，分别为接收、内部入、内部出、客户交接总事件（含验收及未验收）、客户退回和供应商交接；状态编辑不产生移动。最终客户保管、成功、失败及责任互相独立。开封/损坏退回不得重入可售库存；实际状态改变交接须有对应证据/卡。整原件牺牲质检只转F一次，并只转入待废/样品保管一次；样品离场不再算商品损失。验收有效的纯退款/折扣不改Q；撤销验收即使不退实物也取消服务。缺失原件、确认缺失废物、独立测得状态变化、样品退出和有符号未解释残差须分开。密封不证明不泄漏/不氧化/质量恒定；保留的对应同一物料须有无事件区间独立端点重量及油品质/完整性观察。未知或观察到的油/包装向外界转移，在完整前须有具体匹配化学组分/状态/介质的方法与卡；湿重差不是排放因子。 | castillo-picual; jrc-retail-2013 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 接收、货架保管及收银验收 | required | 全部准入无供热制冷设备路线；Q=0仍保留电力及失败背景。 | 前景可归属零售支持 | 每参考流；保留原始源分子 |
| hygiene | 完整合同地面清洁遍次 | required | 实际常规和事故清洁，不由瓶完好推断不存在。 | 前景可归属零售支持 | 每参考流；保留原始源分子 |
| quality | 常规独立牺牲油品质控制 | required | 实际质检计划及独立试样；方法研究单独声明。 | 前景可归属零售支持 | 每参考流；保留原始源分子 |
| digital | 零售网络、交易及安防数据 | required | 全部实际列名现场/远程阶段，含空/失败预留。 | 前景可归属零售支持 | 每参考流；保留原始源分子 |
| capital | 完整合同零售资产寿命提供 | required | 每项实际必要列名同质包；其他必要设备须实际增补。 | 前景可归属零售支持 | 每参考流；保留原始源分子 |
| carriage | 实际互斥道路运输阶段 | conditional | 未被已证明完整供应方包含的实际模式/阶段；不存在须路线/行程记录。 | 前景可归属零售支持 | 每参考流；保留原始源分子 |
| residual | 当前状态废物保管及最终处理 | conditional | 实际载体存在/状态/接收方接受；仅凭库存/发送证据确认不存在。 | 前景可归属零售支持 | 每参考流；保留原始源分子 |

### 过程：接收、货架保管及收银验收 (`retail`)

#### 输入

##### 产品流

###### 电力，交流电 (`electricity`)

零售实际运营回路的使用点电力；实测入口及互斥分表记录覆盖全期。官方流未特指电压、供应方、供电技术或电力组合，须另核实际供电背景，不得从本UUID推断。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: 3.6*R_E/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_electric`
- 来源: `jrc-retail-2013`

###### 完整原厂玻璃瓶特级初榨橄榄油，零售失败责任 (`failed_original`)

含油、完整封盖/标签及有据外包装份额的一实际原供应包装承载其出厂制造向量W_o。本来源等效产品输入表示F责任，独立于实物保管QA及后续湿载体。

- 选定流: 完整原厂玻璃瓶特级初榨橄榄油，零售失败责任
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_F/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_goods`
- 来源: `castillo-picual`

#### 输出

##### 产品流

###### 一原厂密封特级初榨橄榄油瓶的实体专门店现场零售服务 (`retail_service`)

仅在规定收银验收门后输出最终有效的原瓶服务；重复保管事件不创造额外服务。

- 选定流: 一原厂密封特级初榨橄榄油瓶的实体专门店现场零售服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_goods`
- 来源: `un-cpc-62222`

### 过程：完整合同地面清洁遍次 (`hygiene`)

#### 输入

##### 产品流

###### 完整合同机械零售地面清洁遍次 (`cleaning_service`)

一m2实际完成遍次含签署合同已证明的全部清洁资源及完整清洁来源残余物处理，按c_clean排除去重。实际溢出油独立于瓶内剩余载体，原F制造只计一次。

- 选定流: 完整合同机械零售地面清洁遍次
- 流属性/单位: 清洁面积 / m2
- 数量规则: R_clean/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_clean`
- 来源: `jrc-retail-2013`

### 过程：常规独立牺牲油品质控制 (`quality`)

#### 输入

##### 产品流

###### 橄榄油IOC Doc38目视过氧化值分析的完整合同任务 (`assay_service`)

一项有据完整分析任务具有固定方法、实际原供应分母及全部实验室阶段；商品样品制造和独立实测样品运输在此供应方之外。

- 选定流: 橄榄油IOC Doc38目视过氧化值分析的完整合同任务
- 流属性/单位: 已完成分析任务 / job
- 数量规则: R_qa/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_quality`
- 来源: `ioc-peroxide-2026`

### 过程：零售网络、交易及安防数据 (`digital`)

#### 输入

##### 产品流

###### 合同端点互联网连接服务 (`internet_service`)

实际唯一连接源小时排除独立支付、行政、采集及存储阶段。

- 选定流: 合同端点互联网连接服务
- 流属性/单位: 连接时长 / h
- 数量规则: R_net/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_digital`
- 来源: `jrc-retail-2013`

###### 合同零售支付授权处理服务 (`payment_service`)

一项实际授权尝试即使失败或撤销仍保留；同篮商品行共享该唯一尝试。

- 选定流: 合同零售支付授权处理服务
- 流属性/单位: 授权尝试 / event
- 数量规则: R_pay/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_digital`
- 来源: `jrc-retail-2013`

###### 合同库存及销售记录处理服务 (`admin_service`)

一项实际库存/销售记录仅含确定的供应方处理阶段；共享批须实测。

- 选定流: 合同库存及销售记录处理服务
- 流属性/单位: 已处理记录 / record
- 数量规则: R_admin/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_digital`
- 来源: `jrc-retail-2013`

###### 合同原始监控帧接收及索引服务 (`capture_service`)

原实测帧数及冻结完整视野图归属远程接收/索引生产；排除现场摄像/录像运营和资产及未来存储。

- 选定流: 合同原始监控帧接收及索引服务
- 流属性/单位: 原始接收帧 / frame
- 数量规则: R_capture/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_digital`
- 来源: `jrc-retail-2013`

###### 合同监控数据包保留服务 (`storage_service`)

实际数据包字节乘实际保留时长并采用原采集责任图；本服务排除原采集/接收生产。

- 选定流: 合同监控数据包保留服务
- 流属性/单位: 数据保留 / byte*h
- 数量规则: R_storage/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_digital`
- 来源: `jrc-retail-2013`

### 过程：完整合同零售资产寿命提供 (`capital`)

#### 输入

##### 产品流

###### 完整合同零售建筑外壳生命周期提供 (`building_package`)

预留服务m2*h；外壳包排除货架、通电灯具、收银/安防/网络/秤硬件及全部供热制冷设备。

- 选定流: 完整合同零售建筑外壳生命周期提供
- 流属性/单位: 完整资产寿命提供 / Item(s)
- 数量规则: R_building/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: `ghg-product-2011`

###### 完整合同零售瓶货架生命周期提供 (`shelf_package`)

预留货架占地m2*h追踪原完整货架型号，含未用预留；不用纯钢代理。

- 选定流: 完整合同零售瓶货架生命周期提供
- 流属性/单位: 完整资产寿命提供 / Item(s)
- 数量规则: R_shelf/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: `ghg-product-2011`

###### 完整合同零售电灯具生命周期提供 (`light_package`)

实测预留灯具设备*h标识完整灯/驱动/壳配置，独立于运营用电。

- 选定流: 完整合同零售电灯具生命周期提供
- 流属性/单位: 完整资产寿命提供 / Item(s)
- 数量规则: R_light/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: `ghg-product-2011`

###### 完整合同收银终端生命周期提供 (`checkout_package`)

实测预留终端设备*h覆盖完整屏幕/处理器/读卡配置；运营电力及远程支付分开。

- 选定流: 完整合同收银终端生命周期提供
- 流属性/单位: 完整资产寿命提供 / Item(s)
- 数量规则: R_checkout/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: `ghg-product-2011`

###### 完整合同监控摄像机生命周期提供 (`camera_package`)

实测预留摄像设备*h覆盖实际完整机身/光学/电子部分，排除录像机及远程处理。

- 选定流: 完整合同监控摄像机生命周期提供
- 流属性/单位: 完整资产寿命提供 / Item(s)
- 数量规则: R_camera/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: `ghg-product-2011`

###### 完整合同监控录像机生命周期提供 (`recorder_package`)

实测预留录像设备*h覆盖实际完整录像机及内置存储硬件，不含远程保留服务。

- 选定流: 完整合同监控录像机生命周期提供
- 流属性/单位: 完整资产寿命提供 / Item(s)
- 数量规则: R_recorder/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: `ghg-product-2011`

###### 完整合同互联网路由器生命周期提供 (`router_package`)

实测预留路由设备*h追踪完整通电路由器，独立于互联网连接活动及运营电力。

- 选定流: 完整合同互联网路由器生命周期提供
- 流属性/单位: 完整资产寿命提供 / Item(s)
- 数量规则: R_router/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: `ghg-product-2011`

###### 完整合同质检称重秤生命周期提供 (`scale_package`)

实测预留秤设备*h覆盖实际完整秤及已证明包内校准/维护；独立实验室设备归分析供应方。

- 选定流: 完整合同质检称重秤生命周期提供
- 流属性/单位: 完整资产寿命提供 / Item(s)
- 数量规则: R_scale/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: `ghg-product-2011`

### 过程：实际互斥道路运输阶段 (`carriage`)

#### 输入

##### 产品流

###### 质量约束载货道路货运服务 (`freight_loaded`)

实际载货载荷距离仅代表互斥直接零售/失败/来源阶段；资产运输先累计入自身生命周期向量。

- 选定流: 质量约束载货道路货运服务
- 流属性/单位: 运输活动 / tkm
- 数量规则: R_L/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_carriage`
- 来源: `ghg-product-2011`

###### 道路车辆空驶调位服务 (`freight_empty`)

实际空驶车辆距离使用独立发车前冻结的空驶预留，不能用载货载荷份额。

- 选定流: 道路车辆空驶调位服务
- 流属性/单位: 车辆距离 / vehiclekm
- 数量规则: R_Etrip/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_carriage`
- 来源: `ghg-product-2011`

###### 道路车辆通电静止等待服务 (`freight_idle`)

实际通电怠速时间在行驶距离为零时仍非零，使用自身预留容量时间映射。

- 选定流: 道路车辆通电静止等待服务
- 流属性/单位: 车辆时长 / vehicleh
- 数量规则: R_H/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_carriage`
- 来源: `ghg-product-2011`

### 过程：当前状态废物保管及最终处理 (`residual`)

#### 输出

##### 废物流

###### 含残油、封盖及标签的废原橄榄油玻璃瓶 (`bottle_waste`)

实际混合瓶载体保留真实剩余油/封盖/标签；已作为实验室或清洁载体外出的部分不再出现。接收方须接受此具体混合物/状态。

- 选定流: 含残油、封盖及标签的废原橄榄油玻璃瓶
- 流属性/单位: 质量 / kg
- 数量规则: R_bottle/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_waste`
- 来源: `jrc-retail-2013`

###### 废瓦楞纤维纸板外箱 (`board_waste`)

仅包括实际独立发送且确认为瓦楞纸板的原外包装；原制造已在W_o内，复用/保留纸箱库存仅作QA。

- 选定流: 废瓦楞纤维纸板外箱
- 流属性/单位: 质量 / kg
- 数量规则: R_board/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_waste`
- 来源: `jrc-retail-2013`

###### 废聚乙烯运输拉伸膜 (`film_waste`)

仅包括独立发送且供应商证实的实际聚乙烯膜；其他聚合物或状态改变/污染状态须有匹配新卡。证实不存在可不适用，未知不可以。

- 选定流: 废聚乙烯运输拉伸膜
- 流属性/单位: 质量 / kg
- 数量规则: R_film/Q
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_waste`
- 来源: `jrc-retail-2013`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_pool | all inventory rows | 预先固定场址/配置及连续报告池h、全部实际受益方、时段边界及晚更正规则。纳入停业、空闲、失败尝试及零Q群体；不得丢弃全零产出池。Q_h为h内最终有效验收的不同original_ID数，在退回/再售全历史中每原件至多一次。Q=0不能归一化，保留原始池，仅可按结果前已固定的未来同配置合池规则明确合并。晚撤销/退回须更正原Q、S/F/T/O、物理/去向链接及每受影响来源分子/版本，替换旧历史，不再次收费新群体。不用经济/收入分配或无损归一化。 | ghg-product-2011 |
| a_direct | electricity; internet_service; payment_service; admin_service; capture_service; storage_service; cleaning_service; assay_service | 每同质原来源事件j，先直接细分实测q_direct_j_h；仅互斥剩余q_shared_j采用a_j_h=d_j_h/sum_all_h d_j_h。q_j_h=q_direct_j_h+q_shared_j*a_j_h；sum q_j_h等于原实测q_j。保留全部实际受益方、空预留及失败/零售出时段；全分母为零/未知则不完整，不重归一化已知份额。不同单位驱动量不能相加。后续来源/责任计算采用已归属q_j_h，不再分配全q_j*a_j_h。供应方分配仅跳过已证完成的具体阶段/责任方/池/版本。 | ghg-product-2011 |
| a_capital | building_package; shelf_package; light_package; checkout_package; camera_package; recorder_package; router_package; scale_package | 每实际同质资产k仅有一个型号/BOM及互斥完整生命周期提供向量V_k，排除运营电力和独立运输。一Item(s)表示提供一项有证据的完整资产寿命，不是一小时或若干无关维修材料的和。每原h记录用实测e_recorded_k_h/预期expected_L_k=f_old_k_h；相同单位：建筑/货架为实测预留m2*h，通电灯具/收银机/摄像机/录像机/路由器/秤为实测预留设备*h。含未使用预留/空闲受益方。安装、部件变更、维修及同状态终端载体纳入经验证完整合同V_k，不重复列为前景交换。退役时final_E_k=sum_all_history_h e_actual_k_h，f_new_k_h=e_actual_k_h/final_E_k；寿命修订替换全部历史分配，delta_k_h=f_new_k_h*V_new_k-f_old_k_h*V_old_k。最终对账前份额合计<=1；调查残余，不倾倒给退役池或重启制造。独立资产运输先进入V_k，再随f一次；已分至确切最终责任方的运输不再乘f。 有文件证明完整使用前损失且最终暴露为零时，仅按c_capital事前采购预留固定方法，不得计算普通最终暴露份额0/0。 | ghg-product-2011 |
| a_residues | bottle_waste; board_waste; film_waste | 不默认共产品/回收信用。测实际完整终端载体，并取得接收方对实际组成/状态的接受证据。保留每次实际发送/退回及真实运输/搬运/处理。U_intake_source_j为唯一carrier_ID/状态/treatment_attempt_ID在处理前独立称得的接收湿净质量，仅在实际证据确认同一接收量由匹配供应方最终完整处理后，才纳入完整处理数量。它不是处理后残余量、全部发送量、仅接收量或由处理结果倒推的量。拒收、失败及部分处理仍保留真实资源：按实际处理前状态、实测阶段活动和原阶段分母重建互斥逐阶段供应向量，完整前增补确切两语原子阶段卡；不能因不采用全处理向量就遗漏这些负担。实际状态改变/分离须匹配载体/阶段。已完成的零售废物处理按原事件池归属，不因后续S/F/T/O而改变，按c_waste固定层次各一次。完整载体含其油/部件，不再把所含油/玻璃作为排放，也不重复W。清洁/实验室/资产包内废物仍归已证明包，并从此排除。外界保留的被拒瓶须列明接收方/状态及W/I责任，不虚构零售商废物。 | jrc-retail-2013 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_original; retail_service | 原始实测及可追溯原供应记录 | original_ID; event_ID; transfer_ID; final_valid; C_open; N_receipt; N_internal_in; N_customer_return; N_internal_out; N_customer_gross; N_supplier_handoff; N_condemned; N_missing_confirmed; C_close_observed; S_o; F_o; T_o; O_o; W_o; harvest; lot_ID; botanical_identity; processing_route; net_oil_kg; glass_kg; closure_liner_kg; label_adhesive_kg; outer_pack_share; acceptance_reason; recipient_state; W_version; I_source_ID; pool_config; timestamps; site_channel_evidence; g; source_representation; native_activity_n; native_activity_unit; native_gate; original_exchange_A; original_denominator_D; normalized_exchange_x; component_X; source_stage_extent; applied_layers; actual_original_quantity_ID; exact_owner_pool_version; R_core_e; R_z_e; z_e; D_z; source_ID; object_ID; stage_ID; version; Q | 逐接收/物理/状态事件扫描原件ID；以独立牺牲原件和校准秤独立称实际内容物及完整BOM部分；核封口/批标及签署供应证据。每日独立盘点并对最终有效验收/接收方对账；失败/重复/内部事件及晚更正不虚构移动。 c_goods原件数及W/F责任；仅最终每参考流，原始记录不预除。 按b_native保留实际g/A/D/n/X及原实际数量/范围/已用层记录，参考D不是观察活动。 控制人将全部实际协议/供应方来源记录汇入相容交换补全主账R_core_e/R_z_e或z_e/D_z，保留原数量/阶段/组分/责任/版本，按准确ID去重后执行c_complete。这些是有记录的派生来源分子，不是新实测或另一完整供应活动。 | 原始Item(s)、kg、时间戳；标称mL仅为身份 | 逐事件及每日截止；完整晚更正历史 | 完整预定池及保留原历史/晚更正；原量不除Q | 实体专门店及每原供应商/客户/转移接收方 | 每参考流 | 校准秤证、原事件记录、供应BOM/LCI、货架/收银渠道证据、盘点/撤销审计。 |
| cp_electric | retail | electricity | 原始实测及可追溯原供应记录 | meter_ID; source_ID; mean_W_j_t; delta_seconds_j_t; E_j_kWh; q_direct_j_h; q_shared_j; reserved_device_seconds_j_h; served_area_seconds_j_h; Q; g; source_representation; native_activity_n; native_activity_unit; native_gate; original_exchange_A; original_denominator_D; normalized_exchange_x; component_X; source_stage_extent; applied_layers; actual_original_quantity_ID; exact_owner_pool_version | 连续读入口/分表及区间时间戳并校准有功功率；标识父/子表成员关系。分配前冻结活动/空闲/固定回路图及全受益设备预留或服务面积时间图。 c_electric及a_direct；保留原R_E，最终每参考流。 按b_native保留实际g/A/D/n/X及原实际数量/范围/已用层记录，参考D不是观察活动。 | 原始kWh、W、秒、m2、同单位驱动量总数 | 逐计量区间，含停业/空闲/维护 | 完整预定池及保留原历史/晚更正；原量不除Q | 每直接/共享/房东提供的真实零售回路 | 每参考流 | 计量层级、校准、账单、功率区间及全分配对账。 |
| cp_clean | hygiene | cleaning_service | 原始实测及可追溯原供应记录 | pass_ID; source_ID; A_j_m2; A_direct_j_h; A_shared_j; d_j_h_m2; D_clean_m2; clean_provider_vector; contract_version; Q; g; source_representation; native_activity_n; native_activity_unit; native_gate; original_exchange_A; original_denominator_D; normalized_exchange_x; component_X; source_stage_extent; applied_layers; actual_original_quantity_ID; exact_owner_pool_version | 在图纸上测每完成遍次范围及全受益方，记录重清/泄漏。取得签署的全供应方原清单、分母及来源阶段排除图，含实际物料/水及湿载体去向，不能仅凭账单认完整服务。 c_clean先直接遍次细分；最终每参考流。 按b_native保留实际g/A/D/n/X及原实际数量/范围/已用层记录，参考D不是观察活动。 | 原始逐遍m2；供应方原m2分母；供应清单实际kg/m3/资源分类型保留 | 全报告期每常规或泄漏响应遍次 | 完整预定池及保留原历史/晚更正；原量不除Q | 全部真实门店/共享受益区域及完整清洁供应方 | 每参考流 | 面积调查、任务完成记录、完整供应清单/阶段审计、实际残余接受/处理。 |
| cp_quality | quality | assay_service | 原始实测及可追溯原供应记录 | original_ID; sample_ID; aliquot_ID; sample_gross_kg; sample_tare_kg; m_g; c_mol_L; V_s_mL; V_b_mL; n_qa_j; D_qa_jobs; sample_processing_seconds_j_h; all_sample_processing_seconds_j; qa_provider_vector; Q; c_nom_mol_L; F_titer; iodate_mass_g; iodate_purity_g_per100g; V1_mL; V2_mL; V3_mL; reagent_volumes_mL; reaction_seconds; endpoint_seconds; sample_temperature_C; method_qualification; n_qa_direct_j_h; n_qa_shared_j; g; source_representation; native_activity_n; native_activity_unit; native_gate; original_exchange_A; original_denominator_D; normalized_exchange_x; component_X; source_stage_extent; applied_layers; actual_original_quantity_ID; exact_owner_pool_version | 对独立实际原油试样执行c_quality固定Doc38目视法；留样品链、原样/平行空白滴定、滴定液标定、试剂/时间/终点记录及独立合格橄榄油回收/精密度。测全原件/样品交接及真实去向。供应任务分母及完整实验室资源/处理向量独立于检测结果验证。 c_quality；原样F归cp_goods，运输归cp_carriage；不重复来源/Q。 按b_native保留实际g/A/D/n/X及原实际数量/范围/已用层记录，参考D不是观察活动。 | 原始g、kg、mL、mol/L、秒、摄氏度、任务、处理秒；PV meq活性氧/kg仅为派生品质值 | 每计划接收/储存龄期检查及全部重复/空白/失败任务 | 完整预定池及保留原历史/晚更正；原量不除Q | 实际批次独立原件；完整实验室合同及全任务受益方 | 每参考流 | 保管链、原Doc38版本、校准、独立回收/精密度资格、实际任务资源及样品去向账。 |
| cp_digital | digital | internet_service; payment_service; admin_service; capture_service; storage_service | 原始实测及可追溯原供应记录 | source_ID; event_ID; n_net_j; D_net_h; reserved_endpoint_seconds_j_h; all_endpoint_connection_seconds; n_pay_j; D_pay; source_line_processing_seconds; all_basket_processing_seconds; n_admin_j; D_admin; target_record_processing_seconds; all_batch_processing_seconds; n_capture_j; capture_unit_frame; D_capture_j; footprint_m2_j_h; coverage_seconds_j_h; all_FOV_map; all_FOV_area_seconds_j; capture_vector; capture_version; storage_mode; b_bytes_j; retention_h_j; n_storage_s; D_storage; storage_vector; storage_version; Q; n_net_direct_j_h; n_net_shared_j; n_pay_direct_j_h; n_pay_shared_j; n_admin_direct_j_h; n_admin_shared_j; n_capture_direct_j_h; n_capture_shared_j; n_storage_direct_s_h; n_storage_shared_s; g; source_representation; native_activity_n; native_activity_unit; native_gate; original_exchange_A; original_denominator_D; normalized_exchange_x; component_X; source_stage_extent; applied_layers; actual_original_quantity_ID; exact_owner_pool_version | 记唯一区间/事件ID、原供应源活动及分母。采实测端点预留、篮/批内处理秒、原帧数n_capture_j及原D_capture_j（均严格为frame，capture_unit_frame=frame）和完整互斥视野面积/时间；冻结图/版本。仅为存储独立记录实际数据包字节及保留起止，直接/汇总模式互斥。 c_digital及a_direct；分类型原始分子后最终每参考流。 按b_native保留实际g/A/D/n/X及原实际数量/范围/已用层记录，参考D不是观察活动。 | 原始h、事件、记录、帧、字节、保留h、秒、m2；供应向量保留自身单位与D | 逐连接/授权/批/采集/存储区间，含失败 | 完整预定池及保留原历史/晚更正；原量不除Q | 每真实端点、篮、批及视野受益方；全部远程来源阶段 | 每参考流 | 供应清单/阶段审计、原n/D、完整视野图、商品行日志、字节时间保留历史及去重。 |
| cp_capital | capital | building_package; shelf_package; light_package; checkout_package; camera_package; recorder_package; router_package; scale_package | 原始实测及可追溯原供应记录 | asset_ID; model; BOM_version; contract_version; e_recorded_k_h; expected_L_k; e_actual_k_h; final_E_k; f_old_k_h; f_new_k_h; V_old_k; V_new_k; R_asset_freight_k; Q; g; source_representation; native_activity_n; native_activity_unit; native_gate; original_exchange_A; original_denominator_D; normalized_exchange_x; component_X; source_stage_extent; applied_layers; actual_original_quantity_ID; exact_owner_pool_version; preuse_loss_ID; procurement_reserved_exposure_k_h; all_procurement_reserved_exposure_k; reservation_record_ID | 清点实际完整型号/BOM资产和签署完整生命周期合同；独立记全受益方全历史实测预留/暴露。留初始预期依据及每实际生命周期/运输修订，替换全责任方原记录，并最终退役核查。 a_capital/c_capital；资产运输先入V_k再乘f，最终每参考流。 按b_native保留实际g/A/D/n/X及原实际数量/范围/已用层记录，参考D不是观察活动。 | 原始完整包实例；外壳/货架实测m2*h或通电设备device*h，各自独立；同单位预期L | 每预留及每月对账；每维修/寿命修订/退役 | 完整预定池及保留原历史/晚更正；原量不除Q | 每实际必要列名资产的全部历史受益方，不按池重置 | 每参考流 | 实际资产/BOM登记、签署完整合同/资源向量、实测e、有据L及全历史版本/差量账。 |
| cp_carriage | carriage | freight_loaded; freight_empty; freight_idle | 原始实测及可追溯原供应记录 | trip_ID; segment_ID; mode; consignment_ID; source_ID; original_ID; owner_ID; pool_ID; version; attribution_level; actual_payload_kg_j_c; distance_km_j; empty_distance_km_j; idle_seconds_j; reserved_capacity_j_c; all_reserved_capacity; original_capacity_portion; all_original_capacity; D_mode; mode_vector; F_o; f_k_h; Q; source_capacity_j_c_o; all_source_capacity_j_c; event_class; original_event_pool; g; source_representation; native_activity_n; native_activity_unit; native_gate; original_exchange_A; original_denominator_D; normalized_exchange_x; component_X; source_stage_extent; applied_layers; actual_original_quantity_ID; exact_owner_pool_version; provider_actual_activity_c; provider_actual_activity_owner; provider_actual_activity_extent; provider_actual_record_ID; provider_activity_unit; provider_activity_scope; remaining_layer_records; remaining_layer_denominators | 记录每行程/段/模式及实测载荷/距离/怠速时长，发车前冻结实际对应模式预留。验证质量约束资格及原供应分母/源范围。保留原托运/来源/最终责任层及全部真实失败/退回尝试；完整来源已含运输须互斥。 c_carriage三层各一次；直接零售原R_L/R_Etrip/R_H与资产V_k分开，最终每参考流一次。 按b_native保留实际g/A/D/n/X及原实际数量/范围/已用层记录，参考D不是观察活动。 | 原始kg、km、秒、kg容量预留；独立派生tkm、vehiclekm、vehicleh；原供应D_mode | 每真实路段及静止通电区间 | 完整预定池及保留原历史/晚更正；原量不除Q | 全受益托运/原来源含未用/失败预留；原责任/池及资产 | 每参考流 | 定位/里程/时间日志、校准载荷重、冻结预留图、供应模式单位/源排除及分层凭证。 |
| cp_waste | residual | bottle_waste; board_waste; film_waste | 原始实测及可追溯原供应记录 | carrier_ID; consignment_ID; attempt_ID; return_ID; original_ID; state; H_open_kg; B_cond_kg; R_phys_kg; A_added_kg; delta_state_kg; D_phys_kg; Sample_kg; Missing_kg; H_close_observed_kg; D_waste_kg; waste_vector; Q; treatment_attempt_ID; treatment_event_pool; U_intake_source_j; U_direct_j_h; I_j_c_kg; all_I_j_kg; I_j_c_o_kg; all_I_j_c_kg; original_event_owner_map; attribution_level; owner_ID; pool_ID; version; intake_timestamp; intake_state; intake_gross_kg; intake_tare_kg; complete_treatment_evidence_ID; stage_ID; state_before_stage; state_after_stage; stage_activity; stage_unit; D_stage; stage_vector; stage_I_j_c_kg; all_stage_I_j_kg; stage_I_j_c_o_kg; all_stage_I_j_c_kg; stage_direct_owner_quantity; stage_shared_quantity; stage_event_owner_map; g; source_representation; native_activity_n; native_activity_unit; native_gate; original_exchange_A; original_denominator_D; normalized_exchange_x; component_X; source_stage_extent; applied_layers; actual_original_quantity_ID; exact_owner_pool_version; provider_actual_intake_c; provider_actual_intake_owner; provider_actual_intake_extent; provider_actual_stage_extent; provider_actual_record_ID; provider_activity_unit; provider_activity_scope; remaining_layer_records; remaining_layer_denominators | 每发送/退回/样品事件及截止时，以实际皮重独立称当前状态完整载体；匹配同一保留物料，独立测无事件区间端点状态。取得签署具体混合物/状态接受及最终全处理证据。记录全部尝试/部分变更及独立实际总库存。独立称接收方处理前毛/皮重并记接收状态/时间，将确切载体/状态/尝试关联最终完整处理证据，测每共享接收份额并冻结原处理事件责任；保留拒收/失败/部分处理实际阶段活动及匹配供应原分母/向量。 c_waste采用唯一匹配独立称得的处理前接收湿kg，实际完整处理确认后仅计一次；来源/托运/原事件责任图分开。实际库存及部分/失败阶段资源独立；最终每参考流。 按b_native保留实际g/A/D/n/X及原实际数量/范围/已用层记录，参考D不是观察活动。 | 原始当前湿kg，原件数ID独立；实际来源份额无量纲 | 每真实载体移动/状态变化及每日/截止库存核查 | 完整预定池及保留原历史/晚更正；原量不除Q | 零售保管原瓶/纸板/膜载体及具体接收方；排除清洁/实验室/资产包内载体 | 每参考流 | 秤校准/皮重、独立库存/状态记录、签署接收方接受、实际最终处理状态及全部尝试/退回。 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_goods | retail_service; failed_original | Q=count distinct final_valid original_ID，归原始池；retail_service=Q/Q=1 Item(s)。仅商品件数预测C_pred=C_open+N_receipt+N_internal_in+N_customer_return-N_internal_out-N_customer_gross-N_supplier_handoff-N_condemned-N_missing_confirmed。N_customer_gross对每次真实已验收/未验收物理交接只计一次。r_count=C_close_observed-C_pred；正为未解释盈余，负为未解释短缺。N_condemned对整牺牲原件仅计一次；其样品移动归独立废物/样品台账。汇总时相同internal transfer_ID抵销。N_F=sum F_o；W_F=sum F_o*W_o；failed_original=N_F/Q。独立保留截止时最终外界保管及S/F/T/O，含无移动的验收撤销。应用b_sources/a_pool，晚更正替换原版本。 | original_ID; event_ID; transfer_ID; final_valid; C_open; N_receipt; N_internal_in; N_customer_return; N_internal_out; N_customer_gross; N_supplier_handoff; N_condemned; N_missing_confirmed; C_close_observed; S_o; F_o; T_o; O_o; W_o | Q; N_F; W_F; r_count及版本化原件责任 | ghg-product-2011 |
| c_electric | electricity | 用校准入口/分表，或互斥的实际有功功率积分E_j_kWh=sum(mean_W_j_t*delta_seconds_j_t)/3600000。仅在父表包含子表时扣子表；独立表相加不扣。互斥拆分活动、空闲及固定源池，对账全部源电量。按a_direct优先直接细分。共享通电设备用全受益方实测预留设备秒；设施固定照明用全受益方实测服务m2*秒；不得把这两类驱动量相加。R_E=sum q_j_h_kWh；electricity=3.6*R_E/Q MJ。现场电力含照明、收银机、路由器、摄像/录像、秤及安防运营；供应方明确排除的现场部分在此，已纳入的部分按来源阶段证据仅排除一次。 | meter_ID; source_ID; mean_W_j_t; delta_seconds_j_t; E_j_kWh; q_direct_j_h; q_shared_j; reserved_device_seconds_j_h; served_area_seconds_j_h; Q | R_E及每参考流电力MJ | ghg-product-2011 |
| c_clean | cleaning_service | 每项签署完整机械地面/油泄漏清洁服务的实际清洁遍次j，记录互斥实际清洁面积A_j_m2及全部实际受益范围d_j_h_m2；先直接测目标遍次，剩余A_shared_j*d_j_h_m2/sum_all_h d_j_h_m2。R_clean=sum A_direct_j_h+A_shared_j*a_j_h；cleaning_service=R_clean/Q m2已完成清洁遍次。真实重清按真实面积计；状态编辑不产生遍次。供应方每原D_clean_m2完整向量含实际用水、若使用的化学品、擦拭物、拖把及清洁设备寿命、全部清洁运输、完整清洁来源液/固载体及处理。逐合同版本验证完整组成/阶段/来源范围及所排除现场电力。不得重复清洁水/废液/油/擦拭物；合同不完整须先补具体卡再完整。 | pass_ID; source_ID; A_j_m2; A_direct_j_h; A_shared_j; d_j_h_m2; D_clean_m2; clean_provider_vector; contract_version; Q | R_clean; 每参考流经验证完整清洁m2 | jrc-retail-2013 |
| c_quality | assay_service | 常规批次/储存龄期质检计划在接收、储存检查及最终货架龄期固定有代表性的独立牺牲original_ID，记实际日期、条件、保管链及独立毛/皮/净样质量；不得重复使用消耗的试样或替代为瓶标称内容物。实验室对原油按固定IOC Doc38（2026）目视碘量法：实际m_g试样、标定硫代硫酸盐c_mol_L、实际样品/平行空白体积V_s_mL/V_b_mL，不采用已扣空白模式或未记稀释。PV=(V_s_mL-V_b_mL)*c_mol_L*1000/m_g，单位meq活性氧/kg油；仅扣空白一次。保留原方法要求的试剂/时间/温度/终点控制、重复试样、独立橄榄油基质回收/精密度/不确定性和仪器校准；分析空白不含油，不能把完整商品基质当扣除项。PV为品质信息，不是O2外界摄入或排放因子，本PCR不设销售安全/法律PV限值。按供应方原D_qa_jobs记完整实际分析任务n_qa_j，含空白/重做/失败；共享批任务按直接实测样品处理秒/sum_all样品处理秒分配，含失败/未用预留工作。n_qa_j_h=n_qa_direct_j_h+n_qa_shared_j*a_qa_j_h；R_qa=sum n_qa_j_h；assay_service=R_qa/Q。整牺牲瓶只计F一次；实验室剩油/包装和用后试样须有实际载体/接收去向，由实验室合同或具体新增卡仅覆盖一次；样品运输仍按c_carriage。方法/供应方/物理去向未合格则不完整。 采用Doc38第4/6/7.1节：独立样品避光、冷藏于装满并密封的玻璃容器；不加热/曝气均质，优先取过氧化值试样并立即分析。预期>1–30用5 g、0–1用10 g，均记实重；超范围须记录对应方法资格。用50 mL 60:40乙酸/异辛烷溶解，加入0.5 mL饱和KI，无曝气反应准确60 s，加100 mL水，以名义0.01 mol/L硫代硫酸盐及淀粉滴定至无色持续30 s；平行空白<=0.1 mL仅为分析试剂准则。c_mol_L=c_nom_mol_L*F_titer，来自实际可溯源碘酸盐标定，不再乘F_titer。记录实际配制/控制字段及重做/更换试剂任务，不能仅保留最终PV。 固定F_titer=(iodate_mass_g*V1_mL*6*1000*iodate_purity_g_per100g)/(214*V2_mL*V3_mL*c_nom_mol_L*100)：V1_mL为移取碘酸盐等份体积，V2_mL为碘酸盐全部配液体积，V3_mL为实际标定硫代硫酸盐体积。LCI记录实际试剂用量、样质量及重复任务；规定分析条件不是前景消耗默认值。 | original_ID; sample_ID; aliquot_ID; sample_gross_kg; sample_tare_kg; m_g; c_mol_L; V_s_mL; V_b_mL; n_qa_j; D_qa_jobs; sample_processing_seconds_j_h; all_sample_processing_seconds_j; qa_provider_vector; Q; c_nom_mol_L; F_titer; iodate_mass_g; iodate_purity_g_per100g; V1_mL; V2_mL; V3_mL; reagent_volumes_mL; reaction_seconds; endpoint_seconds; sample_temperature_C; method_qualification; n_qa_direct_j_h; n_qa_shared_j | PV; R_qa; 每参考流分析任务; 实际样品去向 | ioc-peroxide-2026 |
| c_digital | internet_service; payment_service; admin_service; capture_service; storage_service | 互联网按唯一源连接区间记录原源n_net_j小时/D_net_h，先直接细分，再按实测预留端点连接秒/all_endpoint_connection_seconds分配，不重叠计算源小时。支付含失败及撤销的唯一event_ID授权，目标份额为实际商品行处理秒/all_basket_processing_seconds；行政批同理用实际目标记录处理秒/all_batch_processing_seconds。原摄像采集j采用实测n_capture_j帧及原供应分母D_capture_j帧，两量单位均固定为frame，capture_unit_frame实记frame。实际合同接收/索引向量须已有证据的逐帧分母；时间、任务或字节分母不得改标签为帧，不兼容供应方须另经审查的卡/方法后方可完整；冻结完整互斥带时间戳视野区图a_capture_j_h=sum footprint_m2_j_h*coverage_seconds_j_h/all_FOV_area_seconds_j，all_FOV_area_seconds_j为每互斥实际受益范围footprint_m2*coverage_seconds之和，含空预留及全受益方。验证原每采集源向量/单位/分母；不可分解的采集/存储总量则不完整。R_capture=sum按下文明确细分的n_capture_j_h。存储有独立原来源/向量：直接模式测逐包b_bytes_j*retention_h_j并保留原采集图；汇总模式按原供应方byte*h单位实测n_storage_s，以sum包byte*h*a_capture/sum_all包byte*h分配，含实际失败/空预留。模式互斥；未来存储时长不改原采集生产责任。1 GB=10^9字节；1 GiB=2^30字节。R_net/R_pay/R_admin/R_capture/R_storage均是已归属原量，最终卡各为R_x/Q一次，供应向量展开R_x/D_x；现场运营电力仍按c_electric，具体供应方已含电力/硬件的相同来源阶段不得重复。 明确x=net/pay/admin/capture时：n_x_j_h=n_x_direct_j_h+n_x_shared_j*a_x_j_h；R_x=sum n_x_j_h。共享剩余是原n_x_j扣全部互斥直接细分量，并与原量对账。存储直接模式R_storage=sum packet_bytes*retention_h*a_capture_owner，不再做来源分配。汇总模式n_storage_s_h=n_storage_direct_s_h+n_storage_shared_s*a_storage_s_h，R_storage=sum n_storage_s_h；原n_storage_s=sum_all_h n_storage_direct_s_h+n_storage_shared_s。同来源不能叠加直接及汇总模式。 | source_ID; event_ID; n_net_j; D_net_h; reserved_endpoint_seconds_j_h; all_endpoint_connection_seconds; n_pay_j; D_pay; source_line_processing_seconds; all_basket_processing_seconds; n_admin_j; D_admin; target_record_processing_seconds; all_batch_processing_seconds; n_capture_j; capture_unit_frame; D_capture_j; footprint_m2_j_h; coverage_seconds_j_h; all_FOV_map; all_FOV_area_seconds_j; capture_vector; capture_version; storage_mode; b_bytes_j; retention_h_j; n_storage_s; D_storage; storage_vector; storage_version; Q; n_net_direct_j_h; n_net_shared_j; n_pay_direct_j_h; n_pay_shared_j; n_admin_direct_j_h; n_admin_shared_j; n_capture_direct_j_h; n_capture_shared_j; n_storage_direct_s_h; n_storage_shared_s | R_net; R_pay; R_admin; R_capture; R_storage及冻结原映射 | jrc-retail-2013 |
| c_capital | building_package; shelf_package; light_package; checkout_package; camera_package; recorder_package; router_package; scale_package | 对每准入完整合同k应用a_capital，不把异质型号/向量合为一个Item(s)。R_asset_h=sum_k f_k_h仅限分别建模的同质包；每资产卡用自身兼容完整包实例/Q，供应方V_k对应一项完整实际寿命。追踪当期实测e_recorded_k_h、独立有据expected_L_k、全历史实际e_actual_k_h、新旧f/V及差量。完整实际维修/部件/寿终阶段向量替换原包范围一次，不作为另耗一件全资产。全部资产运输R_asset_freight_k先累计再乘f_k_h，不先归退役池。验证具体签署完整生命周期包，排除现场运营/远程供应方硬件交叠。 R_building/R_shelf/R_light/R_checkout/R_camera/R_recorder/R_router/R_scale分别仅汇总该卡实际同质完整包记录的f_k_h，并逐型号独立保留V_k。 完整使用前损失且final_E_k=0时不得采用0/0：损失前冻结签署的procurement_reserved_exposure_k_h，单位同该资产暴露，含全部失败/未用采购受益者，all_procurement_reserved_exposure_k=sum_all_h procurement_reserved_exposure_k_h>0。损失f_k_h=procurement_reserved_exposure_k_h/all_procurement_reserved_exposure_k，对完整实际制造/安装及互斥实际损失/修理/运输/处理各归属一次。专用采购须证明唯一受益者份额1。预留总量未知/零则阻止完成，不追溯等分或套默认。 | asset_ID; model; BOM_version; contract_version; e_recorded_k_h; expected_L_k; e_actual_k_h; final_E_k; f_old_k_h; f_new_k_h; V_old_k; V_new_k; R_asset_freight_k; Q; preuse_loss_ID; procurement_reserved_exposure_k_h; all_procurement_reserved_exposure_k; reservation_record_ID | 每型号寿命份额及每参考流全历史替换差量 | ghg-product-2011 |
| c_carriage | freight_loaded; freight_empty; freight_idle | 分别保留载货tkm L_j=sum actual_payload_kg_j_c/1000*distance_km_j、空驶vehiclekm E_j=empty_distance_km_j、通电静止怠速vehicleh H_j=idle_seconds_j/3600。载货按质量分配须验证实际受质量容量约束且无体积约束，否则完整前须有经审查匹配容量方法。来源→托运层：a_load_j_c=actual_payload_kg_j_c/sum_all actual_payload_kg_j_c。空驶a_empty_j_c=reserved_capacity_j_c*empty_distance_km_j/sum_all reserved_capacity*empty_distance，采用发车前冻结的实际约束kg预留，含失败/未用；怠速a_idle_j_c=reserved_capacity_j_c*idle_seconds_j/sum_all reserved_capacity*idle_seconds，采用独立实际怠速预留。全分母为零/未知则不完整。须选对应模式份额。托运→原来源层按实际同模式预留/实际容量份额及实测全原来源分母，不把先前托运分配当最终责任。原来源→责任层：商品入场用F_o；真实搬运、质检、失败及退回事件按原记录零售事件池归属，不取决于当前S/F/T/O；资产先累积全部运输再乘f_k_h一次；其他确切零售来源用a_direct已归属量。若供应量已归托运，仅跳来源→托运；若已归确切最终原来源责任方/池/版本，仅跳已证完成层。R_L/R_Etrip/R_H为互斥已归属阶段量之和，最终各除Q；供应向量按实际匹配单位activity/D_mode展开。覆盖全部失败运输、客户/供应商退回、质检样品及每次废物尝试；仅排除已证明供应方包含的确切路段。资产运输止于V_k，不再同时独立进入直接零售行。完整供应方是否含空驶/怠速未知不能归零；除非证明同包涵盖同一实测阶段，否则保留活动。 托运至原来源份额明确为b_j_c_o=source_capacity_j_c_o/all_source_capacity_j_c，选对应模式同一约束容量单位，含全部未用/失败预留。零售搬运、质检、失败及实际退回事件均归原事件池，责任份额1，不取决于当前S/F/T/O；仅与W相关的首次商品入场来源对RETAIL用F_o（S进GOODS，T/O保留原有名责任）。其他直接来源事件仅按其有据最终源责任一次。退供应商不得自动取消已发生零售运输。 数量模式由原实际记录固定，不是在全L_j/E_j/H_j中删掉比例。SOURCE模式采用该全实测模式活动乘全部必要份额。CONSIGNMENT模式必须采用该准确c实际provider_actual_activity_c，单位与D_mode相同，再仅乘剩余原来源/责任份额；跳托运份额时绝不能保留全活动量。准确最终责任模式采用provider_actual_activity_owner，其他已用层组合采用provider_actual_activity_extent，仅乘在该准确实际采集范围内实测的剩余份额。采原实际数量ID、范围/单位、各已用层及剩余实测记录/分母；较小范围原实际量或证据未知则阻止完成。 | trip_ID; segment_ID; mode; consignment_ID; source_ID; original_ID; owner_ID; pool_ID; version; attribution_level; actual_payload_kg_j_c; distance_km_j; empty_distance_km_j; idle_seconds_j; reserved_capacity_j_c; all_reserved_capacity; original_capacity_portion; all_original_capacity; D_mode; mode_vector; F_o; f_k_h; Q; source_capacity_j_c_o; all_source_capacity_j_c; event_class; original_event_pool; provider_actual_activity_c; provider_actual_activity_owner; provider_actual_activity_extent; provider_actual_record_ID; provider_activity_unit; provider_activity_scope; remaining_layer_records; remaining_layer_denominators | 直接零售R_L; R_Etrip; R_H及独立V_k资产运输 | ghg-product-2011 |
| c_waste | bottle_waste; board_waste; film_waste | 逐当前状态载体记录期初H_open_kg、实际独立称量的判废进入B_cond_kg、全部实际废物退回R_phys_kg、实际新增载体A_added_kg、独立测得同一保留物料无事件区间状态变化delta_state_kg、真实发送总量D_phys_kg、样品离开Sample_kg、确认缺失Missing_kg及独立期末H_close_observed_kg。H_pred=H_open_kg+B_cond_kg+R_phys_kg+A_added_kg+delta_state_kg-D_phys_kg-Sample_kg-Missing_kg；r_wet=H_close_observed_kg-H_pred（正为未解释盈余，负为短缺）。不得由闭合反算delta_state_kg或把残差变为排放。整牺牲原件只进B_cond一次，样品只退出一次；商品件数判废不是kg。当前状态重独立于冻结原来源参考量。逐废物卡独立测U_intake_source_j，即唯一carrier_ID/状态/treatment_attempt_ID在任何处理前接收的湿净kg，将确切称量和状态记录关联到同一接收量真实最终完整处理证据；U_intake_source_j=intake_gross_kg-intake_tare_kg，采用实际接收称量并扣除处理载体之外的运输容器皮重。确认后仅计此接收量一次。U_intake_source_j不是处理后残余kg、全部发送kg、仅收货量或从结果倒推量。上文库存/移动QA仍独立。先用互斥直接实测最终责任接收量U_direct_j_h；U_shared_j=U_intake_source_j-sum_all_h U_direct_j_h仅为互斥共享剩余，实际接收来源份额须对账。对该剩余，来源至托运份额a_j_c=I_j_c_kg/all_I_j_kg，all_I_j_kg=sum_all_c I_j_c_kg=U_shared_j；I_j_c_kg为托运c内实际处理前同状态共享来源接收份额。托运至原来源份额b_j_c_o=I_j_c_o_kg/all_I_j_c_kg，all_I_j_c_kg=sum_all_o I_j_c_o_kg=I_j_c_kg；全部原来源份额含失败/退回部分，均须在同一接收湿重状态独立识别。分母为零/未知或组成/份额未知则不完整，不重归一化已知份额。原来源至事件责任rho_j_c_o_h对该部分有记录的原零售treatment_event_pool为1，对其他池为0；完整已知事件池图合计1，后续S/F/T/O变化不消除已发生零售处理。R_waste_h=sum_j U_direct_j_h+sum_j U_shared_j*sum_c(a_j_c*sum_o(b_j_c_o*rho_j_c_o_h))。供应量已归托运仅跳a_j_c，仍保留b及rho；仅有证据已归确切原来源/事件责任方/池/版本的量才跳过相同已完成层。直接量不得重入U_shared_j。以R_waste_h/D_waste_kg应用同状态完整处理向量，D_waste_kg为实际原处理前接收分母；最终卡R_waste_h/Q一次。每次拒收、失败或部分处理阶段均保留实际stage_ID、state_before_stage、state_after_stage、stage_activity、stage_unit、D_stage及stage_vector；按实际D_stage把归一化阶段向量恢复为兼容原始分子，完整前按c_complete加入互斥逐阶段原子增补，并排除最终采用完整处理供应方已含的相同阶段。逐真实阶段R_stage_e=stage_activity/D_stage*stage_vector_e，保留其原兼容交换单位；stage_activity与D_stage须为相同且有据的实际阶段活动单位，不能把湿kg改标签为小时或任务。共享阶段量按相同且互异的来源/托运/原事件责任方程，使用该实际处理前载体/状态独立实测stage_I_j_c_kg及stage_I_j_c_o_kg，并用all_stage_I_j_kg=sum_all_c stage_I_j_c_kg和all_stage_I_j_c_kg=sum_all_o stage_I_j_c_o_kg；不能用完整处理接收量U替代。完整正且已知的阶段质量图仅适用于已验证同质同状态阶段；来源/组分覆盖未知则阻断完整。优先直接实测阶段责任量，并在应用这些图前从共享源扣除；供应方已完成层仅跳相同且有证据的层。原阶段事件责任不随后续S/F/T/O改变。不能采用全处理不等于资源为零。不再扣期末库存、不重复原W、不为确认缺失虚构发送。R_bottle、R_board及R_film分别为bottle_waste、board_waste及film_waste的此R_waste_h。原瓶送至清洁/实验室的部分是独立真实路线，不再重复保留于瓶接收量。 对有证已归托运的接收模式，以该c实际provider_actual_intake_c替换全U_shared_j，仅保留剩余b/rho；准确最终责任接收用实际provider_actual_intake_owner，其他组合用provider_actual_intake_extent。剩余部分/分母须在同一实际接收记录范围内独立测量，不用全来源总量。不得保留全U_shared_j却删除份额。已归属部分阶段也须先采用与D_stage相同单位的实际provider_actual_stage_extent，再仅乘同范围剩余份额。原实际记录ID/范围/单位/已用层及剩余记录强制采集，量或范围未知即不完整。 | carrier_ID; consignment_ID; attempt_ID; return_ID; original_ID; state; H_open_kg; B_cond_kg; R_phys_kg; A_added_kg; delta_state_kg; D_phys_kg; Sample_kg; Missing_kg; H_close_observed_kg; D_waste_kg; waste_vector; Q; treatment_attempt_ID; treatment_event_pool; U_intake_source_j; U_direct_j_h; I_j_c_kg; all_I_j_kg; I_j_c_o_kg; all_I_j_c_kg; original_event_owner_map; attribution_level; owner_ID; pool_ID; version; intake_timestamp; intake_state; intake_gross_kg; intake_tare_kg; complete_treatment_evidence_ID; stage_ID; state_before_stage; state_after_stage; stage_activity; stage_unit; D_stage; stage_vector; stage_I_j_c_kg; all_stage_I_j_kg; stage_I_j_c_o_kg; all_stage_I_j_c_kg; stage_direct_owner_quantity; stage_shared_quantity; stage_event_owner_map; provider_actual_intake_c; provider_actual_intake_owner; provider_actual_intake_extent; provider_actual_stage_extent; provider_actual_record_ID; provider_activity_unit; provider_activity_scope; remaining_layer_records; remaining_layer_denominators | 逐载体归属处理前湿接收量R_waste_h；r_wet；独立物理移动及真实阶段资源 | jrc-retail-2013 |
| c_complete | all inventory rows | 逐相同交换/属性/单位/阶段e保留原始核心分子R_core_e（含失败W_F及电力各一次）。每经验证互斥外部模块z，要么直接留原始R_z_e，要么由已归一化z_e乘原D_z恢复，二者不能同时。仅按原来源/事件/对象/阶段ID及版本去重后相加兼容原始分子：R_total_e=R_core_e+sum互斥R_z_e；final_e=R_total_e/Q。供应包按实际原分母展开，不能把名义价格/账单当因子。成功S仅进列名GOODS。未知模块或状态/供应方/身份不匹配仍为不完整；不得加kg与MJ或混合已归一化和原量。 此汇总前执行b_native互斥来源表示；D_z还原只恢复原向量分子，再由实测原生活动和剩余分配确定实际贡献。 | R_core_e; R_z_e; z_e; D_z; source_ID; event_ID; object_ID; stage_ID; version; Q; g; source_representation; native_activity_n; native_activity_unit; native_gate; original_exchange_A; original_denominator_D; normalized_exchange_x; component_X; source_stage_extent; applied_layers; actual_original_quantity_ID; exact_owner_pool_version | 分类型完整RETAIL分子及一次最终参考流归一化 | ghg-product-2011 |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| dq_identity | all inventory rows | 核实实际原对象/状态/BOM及确切源边界、EN/ZH名称、类型/属性/单位/介质和逐行未决UUID完成；不用泛代理或属性冒充流。 | 供应批次/BOM原件、官方直读原响应及凭证、独立对象匹配。 |
| dq_coverage | all inventory rows | 每适用原协议覆盖全源时段/全受益、失败及晚修订；不存在须肯定证据，未知不完整；范围缺证保留未决而非编造。 | 时段/源完整矩阵、不存在调查及不确定性/缺数登记。 |
| dq_quantity | retail_service; failed_original; bottle_waste; board_waste; film_waste | Q件数、W/I源、真实总事件、最终保管、待废湿质量/状态/样品/确认缺失及有符号残差独立；最终退回/验收更正替换原账。 | c_goods/c_waste独立测量及完整事件历史。 |
| dq_provider | all inventory rows | 完整合同须有实测原n/D及全资源向量、真实匹配组成/阶段/状态和互斥来源ID去重。不可分解总量、不完整分析/清洁/资产包及任何实际资源缺失均阻完整。 | 签署范围、来源清单、供应分母/单位审计及c_complete阶段账。 |
| dq_science | quality; retail_service | 实际批次稳定性及分析方法资格仍为现场/供应方义务。PV不能证明EVOO全部真实性或环境氧平衡。除PV/完整性外的实际常规质检，完整前须有明确匹配完整服务或原子卡，含样品/运输/去向；不能为了维持本路线排除。 | 实际计划/回收/精密度/频次、样品保管、原品质结果及独立完成审查。 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_release | all inventory rows | 完整数据集须有适用性/实体渠道证据、批次/BOM身份、全部原始及原来源/责任台账、Q>0、供应方阶段兼容性、全期全受益方分配、实际常规质检和全部强制卡/协议。候选、分类映射语境、解析器/Schema/指纹检查及中文对齐，均不证明科学批准、发布、法规符合或实际现场完成。逐行未绑定UUID明确未验证；仅可用带完整性凭证、公开状态且EN/ZH/类型/属性单位/介质准确匹配的官方原响应绑定，不能把属性UUID当产品流。 | ghg-product-2011 |
| v_uncertainty | all inventory rows | 保留校准、计量地图、检出限、供应商版本、调查覆盖、测量和模型不确定性、有符号残差解释及缺数影响。不得虚构零、名义密度/脂肪/水分、数值限值、范围或排放因子。密封/常温储存不能证明无化学变化。按观察到的光照/时间/温度独立确认实际批次稳定性/完整性及任何外界转移；未知完成状态须明确。纳入常规零售质检资源和牺牲原件；独立预先计划的方法研究目的与共享资源分配须在测量前披露，不能为降低负担临时改标。 | castillo-picual; ghg-product-2011 |
| v_projection | all inventory rows | 逐卡核对EN/ZH对象、方向/类型、单位、表达式/Inputs/Output、全部十二项分号限定信息、条件、否定、责任及排除。解析每个实际业务字段；协议process_id须为一个真实过程，flow_role仅列该过程内行。正常重新生成structured，第二次同步须字节一致。缺少范围证据应披露，不用虚构筛选范围填充。 | ghg-product-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 仅在实际证据完成及独立审查后的完整可归属RETAIL服务清单。 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 相同实际有界原瓶实体专门店现场零售配置，按c_complete及原晚更正。 |
| excluded_use | 整商品全生命周期足迹、整子类覆盖、批发/电商、供热制冷设备服务门店、安全/EVOO真实性认证、法规符合或未核实流绑定。 |
| required_metadata | 全部十二项限定；具体分类型来源/供应D/向量/版本、原池Q及S/F/T/O、实际场址/时间/渠道与范围排除。 |
| required_quality_disclosure | 现场/供应方/身份/科学状态的实际或未知、计量及取样资格、测量不确定性、残差及全部未完成增补。 |
| update_trigger | 批次/BOM/采收年、路线/渠道、供热制冷设备状态、合同/供应范围、资产寿命、方法有效性或晚验收/去向变化；替换受影响原历史。 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62222 | official_guidance | UN Statistics Division. CPC Version3.0, subclass62222 explanatory note. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62222 (retrieved 2026-11-01) | 植物油及保存/煮熟蛋的分类纳入；较窄渠道/商品适用性，不是环境清单。 |
| castillo-picual | handbook | Castillo de Canena. Primer Día de Cosecha Picual 500ml, official product page and product photograph. https://www.castillodecanena.com/producto/primer-dia-de-cosecha-picual/ (retrieved 2026-11-01) | 一手商业油/规格、不透明樱桃色玻璃、皮夸尔标签/500mL及阴凉避光储存；实际批次/BOM、实体门店、净重及定量LCI仍须独立取得。 |
| ghg-product-2011 | standard | WRI/WBCSD. Product Life Cycle Accounting and Reporting Standard (2011), chapters6,7,9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 服务功能单位、可归属过程披露和有据物理分配前优先细分；本PCR具体方程是编写的实施方法，不宣称整标准符合。 |
| jrc-retail-2013 | official_guidance | European Commission JRC. Best Environmental Management Practice in the Retail Trade Sector (2013), EUR25998EN; executive summary, sections2.1.6.7 and2.4.6. https://susproc.jrc.ec.europa.eu/activities/emas/documents/RetailTradeSector.pdf | 零售运营/间接能源、照明、物流及废物覆盖；行业基准不能作为场址数量或截断值。 |
| ioc-peroxide-2026 | standard | International Olive Council. COI/T.20/Doc.No38, February2026. Determination of the Peroxide Value, sections4,6,7.1,8 and precision annex. https://www.internationaloliveoil.org/wp-content/uploads/2026/03/COI-T.20Doc_No-38_Peroxide_Value_ENG_18032026.pdf (retrieved 2026-11-01) | 固定目视碘量品质法、原样/空白/滴定标定/试样及控制；不提供门店PV、氧化通量、法律限值或完整供应LCI。 |
