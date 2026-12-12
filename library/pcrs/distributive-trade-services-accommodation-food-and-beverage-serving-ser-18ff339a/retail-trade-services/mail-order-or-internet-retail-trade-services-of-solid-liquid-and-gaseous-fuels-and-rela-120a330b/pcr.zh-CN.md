---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-solid-liquid-and-gaseous-fuels-and-rela-120a330b
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含货物负担的原厂密封袋装未经处理的山核桃熏制木屑网络零售

## 1. 范围与适用性

共同适用scope_gate、retail_gate、configuration_work及source_contract。本规范为实质产品子类和指定网络路线；案例事实不能证明另一配置或商家活动。以下全部义务适用于实际来源实例，不只适用于最终产品名称。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-solid-liquid-and-gaseous-fuels-and-rela-120a330b |
| classification_refs | CPC 3.0 62391; narrower |
| covered_products | 原厂密封袋装未经处理无调味的山核桃食物熏制木屑，逐批核实实际分类学身份/组成及制备/干燥状态，经网络向最终家庭用户零售，不限品牌及标称装量。 |
| excluded_products | 其他木材身份/混合/添加剂或处理、木炭/颗粒/原木、散装/分装/浸泡或开封销售袋、客户燃烧/准备、石油/液化气/核燃料、企业/转售、门店自提及租赁。 |
| representative_product | 制造商商品仅为结构/功能/版本的证据案例，不限定品牌、型号或来源。各配置须有自身实际放行、合同、物料清单及计量证据，案例参数不得作为默认值。 |
| production_route | 完整原装货物及原厂包装制造 -> 供应商发运 -> 实际入库/直发 -> 网络订单/支付及履约保管 -> 货运合格交付 -> 购买权益观察与责任范围内退换/修正。 |
| market_state | 首次交付为全新、未使用、完整原装配置；其实际装配/液体/包装状态按configuration_work记录。开封、退回、拒收、损失和废弃状态独立追踪。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 含货物负担的完整全新原厂密封袋装未经处理无调味山核桃食物熏制木屑网络零售履约 |
| How much | 最终有效一密封原袋权益，1 Item(s)；售组按c_sale_group定义 |
| How well | 与声明配置匹配、完整合格交付；保留的合格替换品仅履行同一权益一次 |
| How long or cycle | 一次首次零售履约周期，按c_clock达到政策时钟及已知索赔关闭，后续事件通过版本修正 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 含货物负担的完整全新原厂密封袋装未经处理无调味山核桃食物熏制木屑网络零售履约 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际类别/配置/物料清单/修订及scope_gate参数; 原装及最终权益ID; 实际制造/包装/来源关口; 含货物边界; 客户用途/渠道; 供应商/零售商/承运商/接收方/期间; 实测质量及体积状态; 原生B/D/A/X及受益归属; 适用政策时钟及已知索赔; 身份及数据缺口 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | 物品数量 | Item(s) | 仅c_reference定义最终计数Q。内部原生A、库存数和向量独立，绝不强制为1。 |
| m_native | 所有其他行 |  |  | 各卡按c_source用原生单位；1000kg=1t，3600s=1h，1000000000byte=1GB。包裹/货物实测质量不以目录约重替代；记录实际含水、皮重、温度和配置。换算未知即不完整。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 完整原装货物从原材料获取至实际供应商发运关口的制造，包括所有原装部件及包装；前景保管从实际发运开始，收货不表示货物零负担。 |
| starting_condition_role | 含货物负担的上游接口及实物零售采集边界 |
| product_classification_scope | CPC3.0 62391中已声明具体货物类别的较窄网络零售子集，不覆盖整个叶。须验证最终用途和网络订立/交付路线。 |
| recursive_input_rule | 内部转移和退回不得递归投入最终零售服务。每件实际原装来源保留制造资源向量及成对移动记录；重入不产生新制造。 |
| upstream_dataset_requirement | 依source_contract匹配实际对象/配置/状态、来源关口、来源哈希、原生分母D及完整资源边界；完整原装货物与其已包含部件不得并列相加。 |
| disclosure | 声明含货物边界、发运/收货/交付关口、全部原始来源历史、实际政策及时钟、资源责任者、来源边界及未完成身份。本方法规定未来适用条件，不证明商家符合条件或已发生交易。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | 原厂密封袋装未经处理无调味的山核桃食物熏制木屑，逐批核实实际分类学身份/组成及制备/干燥状态，经网络向最终家庭用户零售，不限品牌及标称装量。 采集前按厂家/场址/地区、批次/修订、实际组成/制造路线、原厂包装、放行储存及验收规格定义同质配置g。实际木材分类学身份/组成/纯度及无添加/未经处理声明、切屑/干燥路线、干湿基准及同状态水分/密度、袋阻隔/封口及物料清单、净装量、供应批次、储存时间/条件及原标签。商品名山核桃不证明物种或纯度。 各g及实际来源/提供者/阶段独立建池；逐g采集实际标签、放行、匹配BOM及合同。品牌为追溯字段，案例不证明其他g。不同g不得当作等价；只以实际归属总量除对应最终有效Q一次，披露混合构成。失败前序原件即使配置不同也保留自身来源向量。 Weber案例网页将12位077924051517写在gtin13字段；须核对实际袋/供应商条码记录，不能据此声称已验证GTIN13。 | manufacturer; un-cpc |
| retail_gate | retail | 纳入每件责任范围内原装货物的实际制造、入库/末端/逆向/重送运输、保管、拣选、包装、网络浏览/订单/支付授权/扣款/结算/失败/取消/冲正/退款/争议、人工支持及责任范围内的退回准备。供应商直发采用同一责任图。合格实物交付即结束零售库存保管，权益观察可继续。普通下游使用、客户正常包装处置及厂家独立承担的使用后保修排除；之后实际由零售商处理的原订单支持修正原池。财务退款本身既不证明实物去向，也不自动否定已保留的合格履约。 分别记录订约商家、市场平台、支付/收单提供者、履约者及客户用途；全部责任者实际计算/网络/存储/人工/实物资源均进入同一不重叠责任图，平台/卖家费用不作环境活动量。仅最终私人家庭用途准入，企业/职业采购、转售及实体自提排除。实际地区标签/用途限制及客户用途须有证据，B2B商户页面不能证明家庭准入。有日期商户案例的时钟/费用不得作默认；c_clock使用真实订单适用合同及全部原始索赔。 | merchant-contract |
| configuration_work | retail | 不开袋、不浸泡、不混合或燃烧。袋完整不证明气体/水分交换为零：以匹配供应样品及保管监测应用bio_balance，保留零值证据或实测生物通量。气体组成未知或未受控损失阻止完成，直至增补实际物种/载体卡及有效计量方法。 每件/批次收货及发运前核对原装部件数量、身份、封条和可见状态，实际检验人工计入merchant_work。不允许未记录操作；全期间设备/维修/损坏/泄漏台账及现场核查证明限定活动未发生，未知即不完整。实际不兼容活动发生时保留责任和数量，先明确增修卡、协议及源规则再完成，不能静默排除。 | manufacturer |
| source_contract | retail | 每个具体交换实例须有实际对象、责任者/提供者、配置、阶段起止、原生来源总量B及分母D、准确来源模型与哈希、直接响应与回执。完整原装来源须覆盖：实际林业/原木获取、分类群特定制备/切屑/干燥、袋制造/充填/封口及至发运原厂包装；上游生物碳/土地利用及能源谱保留来源原生值。不计假想客户燃烧抵扣，不把案例体积当实测质量。 任何谱缺口阻止数据集完成。完整原装/资产谱与有日期的真实更换范围分开。下述每项服务均为具有完整独立可查资源谱的单一原生计量活动，不用费用替代。外包才需实际第三方合同；自营须有真实责任者及同等资源证据。不准未知综合服务，亦不准用Item(s)替代h/kg/tkm。全部卡片及提供者共用实物资源/资产组件/区间责任图，计算、存储及网络谱互斥排除已表征组件，人工排除承运/仓储来源已含人员。来源已含能源/资本/维护/印刷/运输/处理不得再次追加；独立追加范围在使用完整谱前剔除。 | manufacturer |
| packing_gate | retail | 准入的新增包装为瓦楞纸板箱、干式压敏纸胶带，以及带硅化纸离型底纸的成品印刷纸质自粘运输标签组件；原厂包装仅在货物来源计入。每种实际纸/胶带/胶黏剂结构须匹配其来源实例。其他新增包装或湿水胶带须先明确修订清单。标签来源拥有履约包装工位签收成品标签前的基材、胶黏剂、底纸、油墨及实际印刷能源/资本/废品。客户新印退回标签采用同一关口和来源规则；复用包装不再制造。该关口后，前景负责未使用废标签、剥离底纸及实际拆下标签；仍附着的标签/胶带随实物载体。标签组件来源质量包含底纸；运输包裹质量扣除已剥离底纸。 新增条件包装还包括实际针叶木托盘及低密度聚乙烯拉伸膜，分别为pallet及stretchfilm；原厂包装均仅在goods来源计制造。每个实际新投入及原厂拆下包装成员按完整物料/复合结构独立计量：允许已列瓦楞纸板、纸质包纸、纸胶带/标签/硅化底纸、针叶木托盘、LDPE膜、EPE泡沫、EPS泡沫、PP带、钢带。原厂其他材料/复合结构或实际不同组成须先增补准确原子卡及来源协议；不得把它当同名近似物或零。标签/胶带仍附着时计在父载体毛重，分离后才转为子载体；不同时叠加。 一次性新增材料在真实首次耗用或因果废弃时归属，不因收货即计耗用。可归还/循环托盘或复用箱保留为责任者资本资产：实际制造、维修、清洁及寿终处置通过唯一拥有相应阶段的货运/仓储边界服务组件纳入，按a_drivers寿命容量暴露量在全部真实循环/受益者间分配，不能每趟计整制造，也不能因复用将磨损/资源设零。采集托盘/资产ID、单程/循环状态、全部循环与预留区间、实测容量、完整寿命/服务来源及各责任者。已在goods计入的原装托盘制造从重叠服务谱中扣除。pallet卡仅为新单程托盘首次耗用质量；空托盘归还仍纳真实运输。已列纸包纸卡仅支持未涂布牛皮纸，聚乙烯涂层或其他复合令包纸须以准确完整复合载体卡及匹配处理补全，不得套纯纸。原装或复用成员不再重复新增纸箱/薄膜/标签制造。 |  |
| bio_balance | retail | 逐批逐原袋保留实际分类群/组成/纯度、袋阻隔/封口/几何及真实保管年龄、温湿度和时长。供应商匹配样品而非开封销售袋，按有记录且经校准的供应方法/终点测收到及干木质量：w=(m_received-m_dry)/m_received，dry=m_received*(1-w)；保留不确定性，不设终点、水分或密度默认。水分变化与干物质氧化分别处理。对完整未开包样品进行经校准气候舱试验，分别测外部顶空体积、实际匹配袋数、进出气流及各物种浓度。逐区间逐物种s采用相同实际质量/体积、温压及干湿气基准：S_s=integral(F_out*C_out,s-F_in*C_in,s)dt+[H_s(end)-H_s(start)]-blank_s，H_s=exterior_headspace_volume*C_s。F为m3/h，C为kg/m3，H及S为kg；保留仪表原生量及有效同状态换算/校准。干湿修正仅对匹配浓度/流量实施一次，不双乘。保留未舍入有符号结果及不确定性；仅有证据的真实向外交换计排放、向内交换计资源摄入，负值/噪声/低于检出结果不得静默截断或填零。密封产品袋内滞留气为产品/内部顶空存量，不是环境排放；以匹配供应样品测内部滞留气用于碳/整物质量对账，外部实验仅计实际跨袋—环境界面释放。不从失重推氧耗或一种气体。CO2、CO、CH4及O2须分别测定；VOC以吸附采样/GC-MS鉴定并按各化合物校准质量响应定量，不能将PID/异丁烯当量或总VOC当一种化学物质量。每个检出VOC须有物种、分子式、摩尔质量、真实介质及逐物种质量；完整数据集前以同一固定通量/责任方法及准确官方身份增加其原子交换，不写复数VOC集合卡。未知峰或未支持物种保留量化不确定性/未结责任，不填零或套通用代理。现有原子卡覆盖O2、水蒸气摄入/排出、生物源CO2/CO/CH4及山核桃木尘，不声称只有这些气体。未捕集木尘用校准重量采样测定，保留真实采样/排气流、空白、捕集效率、粒径基准和沉积评估；实际操作捕集的木尘归其真实废物载体，不同量再计环境空气排放。按实际袋几何/封口、年龄、水分、保管气候分层g，将实测逐袋随时间速率在各匹配原袋真实保管历史积分并汇总；不得套大堆云杉/颗粒因子，也不假定不同包装间按质量时间线性缩放。试验须覆盖完整真实年龄/气候/状态区间，外推未被支持则阻止完成。通量依c_goods归原件责任者/向量，包括失败及库存历史，再仅除Q一次。另行闭合原件库存、收货、合格交付、转移、剩余货物、废物、实际内部气体存量及实测环境交换间的湿/干质量与碳。碳闭合用实测木材/木尘碳比例，加CO2碳12/44、CO碳12/28、CH4碳12/16及按核实分子式确定的各VOC碳比例；不得把余额当实测气体，也不重复抵扣上游林业吸碳。气体/介质/排液未知须按此测量方法准确补全物种/载体；检测资源和样品废物归其真实供应/前景责任者一次。此为未来采集方法，所引大宗储存研究仅反驳假定零，不提供袋装排放因子、储存限值或法律标准。 | manufacturer; wood-storage-research |
| identity_and_function | retail | 下列身份/功能/排除共同约束全部卡、协议及来源：canonical_pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-solid-liquid-and-gaseous-fuels-and-rela-120a330b; classification_refs: CPC 3.0 62391; narrower; covered_products: 原厂密封袋装未经处理无调味的山核桃食物熏制木屑，逐批核实实际分类学身份/组成及制备/干燥状态，经网络向最终家庭用户零售，不限品牌及标称装量。; excluded_products: 其他木材身份/混合/添加剂或处理、木炭/颗粒/原木、散装/分装/浸泡或开封销售袋、客户燃烧/准备、石油/液化气/核燃料、企业/转售、门店自提及租赁。; representative_product: 制造商商品仅为结构/功能/版本的证据案例，不限定品牌、型号或来源。各配置须有自身实际放行、合同、物料清单及计量证据，案例参数不得作为默认值。; production_route: 完整原装货物及原厂包装制造 -> 供应商发运 -> 实际入库/直发 -> 网络订单/支付及履约保管 -> 货运合格交付 -> 购买权益观察与责任范围内退换/修正。; market_state: 首次交付为全新、未使用、完整原装配置；其实际装配/液体/包装状态按configuration_work记录。开封、退回、拒收、损失和废弃状态独立追踪。; What: 含货物负担的完整全新原厂密封袋装未经处理无调味山核桃食物熏制木屑网络零售履约; How much: 最终有效一密封原袋权益，1 Item(s)；售组按c_sale_group定义; How well: 与声明配置匹配、完整合格交付；保留的合格替换品仅履行同一权益一次; How long or cycle: 一次首次零售履约周期，按c_clock达到政策时钟及已知索赔关闭，后续事件通过版本修正; reference_flow_link: retail_service | un-cpc; manufacturer |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 含货物负担的原厂密封袋装未经处理的山核桃熏制木屑网络零售 | required | 所有实际符合子类的网络履约 | foreground | retail_service |

### 过程：网络零售 (`retail`)

#### 输入

##### 产品流

###### 完整全新原厂密封袋装未经处理无调味山核桃食物熏制木屑 (`goods`)

一个保持配置特定的完整原装货物；c_goods拥有全部原装部件、制造及包装。不同原装货物分别实例化。

- 选定流: 完整全新原厂密封袋装未经处理无调味山核桃食物熏制木屑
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

每个实际承运商/方式/配置/路段为一项原生货运活动，包裹、托盘及公路/铁路/海运/航空各方式分别实例化。依c_transport纳入全部真实入库、末端、失败、逆向及重送路段；a_drivers对同一服务的行驶、停留、空返及资本资源仅计一次。不用运费或假定全部公路替代。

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

###### 废弃山核桃熏制木屑货件处理服务 (`treat_goods`)

准确waste_goods载体及其实际组成/状态的一项接收方/过程/阶段处理，按该阶段实际验收实测kg计。保留部分处理/拒收及接收方资源谱；同一来源排除另属责任的运输。不假定全新完整物件身份，也不按每次发运算完整处理。

- 选定流: 废弃山核桃熏制木屑货件处理服务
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

###### 新单程针叶木货运托盘 (`pallet`)

仅实际新供、在原货物来源之外首次耗用于本目标的完整单程针叶木托盘，以实测整托盘kg计，含实际紧固件及水分。按c_amounts结转未用库存及原始来源继承向量。循环/可归还复用托盘为packing_gate的资产，不是此新增材料交换。

- 选定流: 新单程针叶木货运托盘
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

###### 废弃未涂布牛皮纸包装包纸处理服务 (`treat_paper_wrap`)

准确分离未涂布牛皮纸包纸载体的一项实际接收方/阶段处理，使用该阶段实际验收kg，对账含水及附着状态；不替代其他包纸结构。仅计真实处理阶段，排除独立负责运输。

- 选定流: 废弃未涂布牛皮纸包装包纸处理服务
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

##### 基本流

###### 从环境空气摄入的氧 (`oxygen_uptake`)

仅实际前景货物通量，严格按bio_balance及cp_bio独立测量；保留实际环境资源输入或空气排放方向、状态和介质。来源已含通量不重复。未知不填零。

- 选定流: 从环境空气摄入的氧
- 流属性/单位: 质量 / kg
- 数量规则: A_oxygen_uptake/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_bio`

###### 从环境空气摄入的水蒸气 (`vapour_uptake`)

仅实际前景货物通量，严格按bio_balance及cp_bio独立测量；保留实际环境资源输入或空气排放方向、状态和介质。来源已含通量不重复。未知不填零。

- 选定流: 从环境空气摄入的水蒸气
- 流属性/单位: 质量 / kg
- 数量规则: A_vapour_uptake/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_bio`

#### 输出

##### 产品流

###### 含货物负担的完整全新原厂密封袋装未经处理无调味山核桃食物熏制木屑网络零售履约 (`retail_service`)

按c_reference计一项最终有效履约；全部原始失败仍保留在分子。

- 选定流: 含货物负担的完整全新原厂密封袋装未经处理无调味山核桃食物熏制木屑网络零售履约
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_goods`

##### 废物流

###### 废弃山核桃熏制木屑货件 (`waste_goods`)

一件实际废弃原装实物载体，按真实剩余材料、开封/未开封及附着包装状态，匹配原件/成员ID和接收验收。不默认完整、全新或仍带全部原包装。称该准确载体kg；分离包装/子件另列前须从父件扣除。不同载体、状态或接收路线不得合成未知组成。c_stock仅计新生成一次，treat_goods仅拥有实际阶段处理一次；实际出现独立不同材料载体时须先以准确独立卡补全。

- 选定流: 废弃山核桃熏制木屑货件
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

###### 废弃未涂布牛皮纸包装包纸 (`waste_paper_wrap`)

仅实际分离的未涂布牛皮纸包纸，记录有证据的含水及组成状态；不包括整令纸、塑料涂层或其他防护纸。身份不符须先列准确独立载体卡再完成。依c_stock仅计一次，实际处理归treat_paper_wrap。

- 选定流: 废弃未涂布牛皮纸包装包纸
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

##### 基本流

###### 排放至环境空气的生物源二氧化碳 (`biogenic_co2`)

仅实际前景货物通量，严格按bio_balance及cp_bio独立测量；保留实际环境资源输入或空气排放方向、状态和介质。来源已含通量不重复。未知不填零。

- 选定流: 排放至环境空气的生物源二氧化碳
- 流属性/单位: 质量 / kg
- 数量规则: A_biogenic_co2/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_bio`

###### 排放至环境空气的生物源甲烷 (`biogenic_ch4`)

仅实际前景货物通量，严格按bio_balance及cp_bio独立测量；保留实际环境资源输入或空气排放方向、状态和介质。来源已含通量不重复。未知不填零。

- 选定流: 排放至环境空气的生物源甲烷
- 流属性/单位: 质量 / kg
- 数量规则: A_biogenic_ch4/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_bio`

###### 排放至环境空气的水蒸气 (`vapour_emission`)

仅实际前景货物通量，严格按bio_balance及cp_bio独立测量；保留实际环境资源输入或空气排放方向、状态和介质。来源已含通量不重复。未知不填零。

- 选定流: 排放至环境空气的水蒸气
- 流属性/单位: 质量 / kg
- 数量规则: A_vapour_emission/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_bio`

###### 排放至环境空气的山核桃木尘 (`wood_dust`)

仅实际前景货物通量，严格按bio_balance及cp_bio独立测量；保留实际环境资源输入或空气排放方向、状态和介质。来源已含通量不重复。未知不填零。

- 选定流: 排放至环境空气的山核桃木尘
- 流属性/单位: 质量 / kg
- 数量规则: A_wood_dust/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_bio`

###### 排放至环境空气的生物源一氧化碳 (`biogenic_co`)

仅实际跨前景包装—环境界面的木材来源CO，依bio_balance/cp_bio独立专属校准、空白及外部顶空存储测定，实际接收介质为空气。供应商发运前或燃烧/服务来源已含CO不在此重复。不套云杉试验因子，也不将干燥包装设零。

- 选定流: 排放至环境空气的生物源一氧化碳
- 流属性/单位: 质量 / kg
- 数量规则: A_biogenic_co/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_bio`
- 来源: `wood-storage-research`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_layers | retail | 每个来源阶段/组件只用一条归属路径。保留已直接归属目标的T。若B为来源毛池，先扣除所有受益者互斥实测直接部分，再分配余量：R=B-sum_j direct_j；X_target=T+R*w_target/sum_j w_j。若B已是有证据净余量，则R=B，不再扣除。须保持同层原生单位、完整受益者及非负对账。有正R但驱动缺失/为零即未结责任，不能作零。已归属目标量不得再次分配。不按收入/费用分配，不计共产品信用；真实回收产品保留实测量及处理，不抵扣避免制造。 |  |
| a_drivers | retail | 采集前固定组件驱动：人工按活跃人秒；工作站运行电力按实测设备瓦秒，剩余按占用面积×时间；场所运行供热/制冷/水/清洁/废物按服务面积×时间；仓库调温保管按不重叠占用及预留m3*h；数字计算按实测CPU核秒，存储按byte*h，网络运行按字节、待机按预留带宽×时间。支付操作保留实际操作类型及时间。运输行驶按实测包裹吨公里；停留/装卸按占用体积×时间；空返资源按前次载货行程所有受益者质量距离；预留未用运力按预订质量容量×时间。资本按实际容量等效预留寿命暴露量/(实际可用容量×实际寿命)；重叠占用/预留/闲置区间求并集，仅加真实未预留占用。全部受益者和未用容量仅计一次。服务原生A不乘这些资本分数，仅资源X使用。 制造材料组件按实际干态组成质量；加工运行余量按实测机器活跃秒，待机按预留机器容量×时间。热处理批次余量按实际质量/组成/温度/相态实测投料焓，不假定温度或比热。印刷基材/胶/油墨先按直接实测质量；印刷运行余量按全部同来源任务实际机器活跃秒。印刷资本按实际容量等效寿命暴露量。加工废品/共产品为实测互斥原始部件。制造按以下层次仅归属一次：先归属实测直接组件；再按上述机器秒/预留容量/焓驱动，将各运行/待机/热余量池归属至真实批次/任务；最后才将任务内不可避免的共同余量按共同生产的合格共输出干质量拆分。质量拆分不得替代前一步批次/任务驱动，也不得重新分配直接组件。废品负担保留在原任务池；良率为零但有正资源保留未结责任。货物/包装谱须可查这些固定上游驱动及全部受益者。 上述任务内干质量拆分仅适用于物质共输出。上游真实热电联产共同交付电力及有用热时，先保留可直接归属流，仅不可分共同热电联产原生资源池按实测有用交付能量分配：electricity_MJ/(electricity_MJ+heat_MJ)及heat_MJ/(electricity_MJ+heat_MJ)。电力用实际电表kWh*3.6；有用热用同一交付关口实测质量乘实测供回流焓差。电力/热不用干质量分母，不假定效率/温度，不给外送能源信用。内部回收燃料/蒸汽/电力为配对内部转移，不是额外外部生产，其来源资源仅计一次。共同池为正而有用能量分母缺失/为零则保持未完成。 明确定义heat_MJ=mass_kg*(h_supply_MJ_per_kg-h_return_MJ_per_kg)。原始焓若为kJ/kg，先除1000转为MJ/kg再相乘。分配分母仅含真实有用交付热，不含排弃/弃用热。逐供回关口匹配实际传热介质、组成、实测温度/压力/相态及可追溯焓来源/模型与校准，不能假定定比热、温度或效率。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | goods; retail_service | 原装及权益历史 | original_id；final_entitlement_id；group_id；group_member_id；ordered_group_count；actual_member_count；sampled_member_mass_kg；shared_original_packing_kg；g；实际配置/物料清单/修订；原装成员/包装；实际最终用途；实际组成身份/物料清单；实际装配/物料/液体状态；收货/发运/交付状态；来源B/D/模型/哈希；移动/保管；验收/拒收/替换；有日期实际政策/时钟；损失/库存；vector_owner；recovery_status；实际热电联产直接共同资源；electricity_kWh；有用热质量焓差；内部能源转移ID；heat_mass_kg；h_supply_native；h_return_native；enthalpy_unit；传热介质组成；供回温度压力相态；焓来源校准；有用或排弃热状态 | 在供应商发运、收货、每次真实交付/退回及原队列关闭扫描实际售组/成员ID，数原件并保留g特定组成/物料清单/修订及物料/包装状态证据。通过供应商实数放行和真实接收/交付记录核实成员数，不能将售组标称件数当实测。拍摄原封状态，不开销售原件；破坏性成员质量/组成/水分由可追溯同批供应样品测定。逐项记录实际政策版本、触发及关闭、制造向量责任者和可恢复状态。按c_reference/c_sale_group/c_clock/c_goods/c_stock对账供应商/零售商/承运商/客户/接收方签字历史。每参考流；应归属原生分子仅除Q一次。 | Item(s) | 每件原装、每次事件及修正 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |
| cp_transport | retail | freight | 路段及行程记录 | movement_id；配对ID；承运商/方式/车辆；实测毛重/皮重/内容物/直接及共同包装；GPS公里；载货/空驶/停留；全部受益者；容量/寿命；原生B/D/A/X |每次包裹状态变化用校准秤称量；逐路段用承运商签字扫描及GPS/路线日志；核实实际承运合同及完整谱，不用运费。 每参考流；依已列规则仅除Q一次  c_transport；a_layers；a_drivers；c_source | kg; km; tkm | 每个路段及空返行程 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |
| cp_digital | retail | compute; storage; network | 原生数字计量 | event/request_id；订单/受益者；操作类型；提供者/配置；CPU核秒；保留字节/保留区间；传输字节；预留；技术核映射；组件B/D/A/X；来源模型/哈希 |导出浏览、订单、支付授权/扣款/结算/取消/冲正/退款/失败/争议实际提供者计数器和配置日志；对账商家与支付提供者事件ID。仅凭实测提供者等效关系映射vCPU至物理容量，不假定1:1。 每参考流；依已列规则仅除Q一次  a_layers；a_drivers；c_source | core*h; byte*h; GB | 每事件及计量区间 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |
| cp_work | retail | merchant_work | 责任人工工作 | person/task_id；起止；活跃秒；责任者/场址；全部受益任务；设备/空间区间；运行B/D；资本完整寿命/容量；来源谱与哈希；客户准备 |有日期任务工时、观察交叉核查及校准工作场所分表；调查实际设备、面积及共享/房东系统。并行人员与映射资产区间分开。实际客户责任退回印刷/包装人工和资源仅计一次。 每参考流；依已列规则仅除Q一次  a_layers；a_drivers；c_source | h | 每人员任务及仪表区间 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |
| cp_warehouse | retail | warehouse | 实物保管单元 | zone_id；原装/部件；实测米尺寸；m3体积；占用/预留半开小时；全部受益者；温度；实际设施B/D/X；容量/寿命 |用校准尺/仓区图测包装对象占用外尺寸及指定仓单元容量；实际保管扫描及预留记录附时间。无交付后客户保管。供应商直发仍保留实际来源仓库证据。 每参考流；依已列规则仅除Q一次  a_layers；a_drivers；c_source；c_stock | m3*h | 每保管/预留区间 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |
| cp_packing | retail | box; tape; label; pallet; stretchfilm | 新增材料部件台账 | member/lot_id；实际材料/胶黏剂/底纸/纸定量；责任者/印刷关口；供应来源B/D/模型/哈希；验收/新增/复用/废弃质量；含水/皮重；标签剥离/附着/拆除；first_use_event；causal_discard；opening_unused_kg；closing_unused_kg；vector_owner；pallet_id；pallet_oneway_or_pooled；cycle_intervals；lifetime_capacity；发生或未发生证据 | 校准批次秤配合逐部件皮重计数；纸张实测含水/干基，保留供应商实际组成。剥前称组件、剥后称底纸；包装工位签收印刷成品。余量分配前识别现场/外包/客户印刷责任者及同来源所有印刷受益者。 每参考流；依已列规则仅除Q一次  packing_gate；c_source；c_stock；a_layers 逐成员及来源向量责任者对账期初、收货、首次耗用、复用、因果废弃及期末；按packing_gate区分原装/新增包装与单程/循环资产，采集全期发生/未发生证据，不用旧试纸测试事件记录。 | kg | 每成员批次、首次耗用/复用/废弃事件及资产循环 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |
| cp_waste | retail | 所有废物及处理行 | 载体生成及处理阶段 | origin/member_id；母子关系；实际组成/状态；接收方/许可/过程；期初/新生成/重入/转移/期末/遗失；阶段验收/拒收kg；部分去向；处理B/D/A/X；运输责任者 |生成及每个保管/接收关口用校准皮/毛重；接收方签字地磅及阶段日志含拒收/部分处理。原厂包装依真实结构追踪：与列明载体不同须实例化独立准确载体，不把复合物虚构为均质材料。实物移动输出仅作保管核查；处理投入仅一次拥有实际处理。 每参考流；依已列规则仅除Q一次  c_stock；a_layers；a_drivers；c_source | kg | 每起源、移动及处理阶段 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |
| cp_bio | retail | oxygen_uptake; vapour_uptake; biogenic_co2; biogenic_co; biogenic_ch4; vapour_emission; wood_dust; 逐物种鉴定VOC的补全 | 批次样品及保管通量 | lot_id；original_id；g；实际分类群；组成纯度；袋阻隔封口几何；袋数；制造后年龄；保管区间；温湿度；sample_received_kg；sample_dry_kg；供应方法终点；校准；物种分子式摩尔质量；仪表原生浓度单位；干湿质量摩尔基准；进出流量；外部顶空体积；顶空期初末；袋内气体存量；背景空白；时间戳；GCMS峰与响应；木尘捕集效率沉积；木材木尘碳比例；检出限；不确定性；vector_owner | 供应检测责任者以同批匹配样品测水分/碳及包内气体，不开销售原件。保管责任者对匹配完整未开袋进行校准外部流动舱采样，连续记录实际进出流量和各气体、真实顶空初末和气候/年龄历史；保留完整原始时序、空白及不确定性。吸附样送GC-MS逐物种鉴定并按各自校准响应定量，不将总VOC读数称一种排放化合物。严格按bio_balance计外部顶空储存并区分产品内气体，逐真实原袋年龄/气候/几何区间匹配后积分。每个有记录样品的真实资源及废物归实际责任者一次。覆盖/物种/发生状态/校准未知阻止完成。 | kg; h; K; Pa; 仪表原生浓度单位 | 每批及封口/气候/年龄分层改变；连续试验气体/流量日志及全部初末储存记录 | 完整池期间及全部关联原件保管 | 所有实际前景保管/运输责任者及匹配供应样品 | 每参考流 | 校准/空白/检出限/原始实验记录及全期对账 |

### 计算规则

| rule_id | 适用对象 | formula_or_rule | inputs | output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_sale_group | goods; retail_service | 每个参考权益e对应一密封原袋，即使一个实际订单行按未拆售组出售n个同类成员。保留一个真实订单/合同/售组ID及n个唯一编号成员ID；这些为核算成员，不是虚构独立购买合同。实际n须以放行及交付记录核实，并追踪部分保留/退回成员历史。Q计最终有效成员，不计售组或包裹。五令箱、十卷包仅为案例，n须核实而非继承；披露g特定张数/尺寸/装量及售组几何，不声称不同售组大小或成员规格等价。同质原厂完整售组来源B的D为实际合格成员数；先直接归属各成员真实制造，仅共同原包装按实测裸成员质量份额分配（只有证据证明成员质量相同才均分）。成员向量之和等于唯一完整售组来源，不再追加共同外包装。整售组运输、保管、数字/人工活动依固定a_layers/a_drivers另行归属，并仅除同一Q一次。实际成员数或不可分售组结果未定则阻止完成。 | group_id; group_member_id; actual_member_count; sampled_member_mass_kg; shared_original_packing_kg; Q | 原件成员权益及完整售组对账 | merchant-contract |
| c_reference | retail_service | 仅在声明的原始队列关闭后计算Q=sum_e v_e。按c_sale_group，每个e是一件符合类别的完整原件权益，不是订单、包裹、支付或发运次数。最终保留合格权益v_e=1；已关闭取消/拒收且无保留合格履约v_e=0。结果未定则v_e=unknown，完整Q及完整单位结果不可得，禁止静默编码为0。保留的替换品仅履行同一e一次。最终配置g与每个前序原件o分开。正资源零Q层及失败订单活动均保留；组合分子为应归属原生分子之和、分母为已关闭Q之和，披露构成，不删除失败层求平均，也不宣称不同g等价。 | v_e; entitlement_id; group_id; original_id; closure_status | Q |  |
| c_clock | retail_service | 下单时保留各项实际有日期零售政策、客户类型、合法约定例外及责任。每项退回/取消/短缺/损坏通知时钟记录触发时刻、持续量、日历日/工作日单位、节假日及时区；分别计算截止，采用最晚者，且全部已知原始索赔及责任实物移动对账后才关闭。冲突/未知时钟使结果不完整；不用案例退回或保证时长作默认。普通下游保修不是零售库存时钟；后续责任事件通过版本重开原始责任。 | policy; trigger; duration; calendar; timezone; claims | 关闭的权益观察 |  |
| c_goods | goods | 逐实际原件o、同质配置g、售组父件/成员ID记录唯一制造向量责任者。每件组件向量W_ok取匹配完整发运来源B_ok/D_o；D_o为实际合格原生原件数，共同原厂包装按c_sale_group处理。向量仅一次归属最终保留的合格履约或因果责任明确、不可恢复的原件遗失/废弃。可恢复完整退回、拒收或未售原件随库存/真实后继责任者结转未耗用继承向量，不得在失败尝试计全制造后又于再售重计。原失败订单的运输/支持仍归该因果失败尝试。内部移动、替换追踪及重入均不再制造。期初/末及外转向量依真实责任者证据结转，归属未定阻止完成。来源制造废品/良率已在B、D内，不再追加。 | B_ok; D_o; original_id; group_id; ownership | 原生原件数及唯一归属组件向量 |  |
| c_source | 全部服务及材料投入 | 按a_layers从原始活动独立推导服务原生活动A_target。每个k按a_layers/a_drivers从原生B、D推导X_target,k。再f_k=X_target,k/A_target，n=A_target/Q；n*f_k=X_target,k/Q，仅归一化一次。材料来源采用f_k=B_k/D_native与实测目标合格kg或Item(s)，验收前废品保留在B。不得混用提供者配置，不得将资源/寿命分数乘到A。X>0但A=0或Q=0保留未结分子；有效分母出现前无完整单位结果。 对goods，每原件系数f_k就是c_goods已经推导的W_ok；应归属原生原件数/Q仅乘该系数一次。不得再将W_ok除D_o或Q，也不得在继承向量之外并列第二完整货物来源。 | B; D; A; X; Q | 原生来源系数及最终量 |  |
| c_transport | freight | 每个实际移动路段A=sum(包裹实测毛kg/1000×GPS/发运日志km)；kg仅含实际运载货物和附着包装。记录温度/含水/皮重；厂家约重不作实测。混包内：b_i=实测内容物_i+直接包装_i；共同包装_i=共同包装总量×b_i/sum b_j，再包裹份额=(b_i+共同包装_i)/实际总毛重。共同质量>0但b为零即不完整。全部投递尝试、逆向及空返资源按a_drivers纳入；来源已含空驶时不得再乘空程系数。 | gross_kg; tare; distance; b_i; source_scope | 实测吨公里及应归属运输资源 |  |
| c_stock | 货物及废物 | 分别设同单位台账：原件计数仅用Item(s)平衡，各实际包装/货物/废物成员的物料状态仅用实测kg平衡；环境/资源向量既不是计数也不是载体质量。各互斥保管范围内，期初+新收货+外部重入+内部入=合格放行+供应商/外部转移+内部出+新不可恢复废弃+期末+有记录遗失，各项保持该台账单位。转移配对并保留原件归属；合格交付结束零售库存，责任退回仅重开实际保管。未耗包装、可恢复退回货物将未耗来源向量带入期末/后继责任者，复用成员不再制造。废物载体kg：期初暂存+新生成+外部重入+转入=实际阶段处理验收+转出+期末暂存+有记录遗失。每实物起源仅生废一次，拒收/重送为转移。分离时从父件扣实际子件质量，父件与内容不得重计。实物破坏损失不能静默当额外件数平衡；已知未解释余额阻止完成。处理投入卡拥有处理负担时，保管核查废物输出不另接第二背景处理。 | member_id; ledger_unit; movement_id; custody; generation; accepted_stage; vector | 分别同单位平衡及向量归属 |  |
| c_amounts | retail | A_goods为c_goods将唯一继承制造向量归本目标的原生原件数，含合格期初库存放行及因果归属的不可恢复失败，不默认等于全部采购。A_box/A_tape/A_label/A_stretchfilm及单程托盘质量A_pallet为真实首次耗用于本目标的材料kg，含因本目标而废弃的未用废品。期初库存继承原来源向量；期末未用或已转出当期收货保留库存/真实责任者向量，不作目标耗用。复用不新增制造，但真实运输/搬运/清洁/维修资源仍归相应责任边界服务，不能抹掉活动。A_pallet排除packing_gate规定的循环资产。A_freight为c_transport实际tkm；数字、人工、保管A分别实测原生活动；A_treat_carrier为c_stock实际阶段验收kg。G_waste_carrier只含实物起源新生成，排除移动/重入。卡数量仅为应归属原生分子/Q一次；c_source仅转换同一来源资源向量一次。分子为正而分母未定/为零时保留为未完成。 | native_card_numerators; first_use; source_owner; Q | 每参考流原生卡数量 |  |

### 数据质量要求

| requirement_id | 适用对象 | requirement | evidence |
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

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc | official_guidance | UNSD, CPC Version3.0 subclass62391; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62391 | 正式网络零售分类列明312组木屑/颗粒，仅证明分类，不证明实际商品/批次、渠道或LCI。 |
| manufacturer | handbook | Weber, Hickory Wood Chips17143; https://amer.weber.com/en-us/products/hickory-wood-chips-17143 | 历史制造商袋装木屑贸易描述案例及木尘/燃烧警示，仅此。标称192立方英寸/0.003m3及条码不是实测质量、已核分类群/纯度/处理声明或清单因子。 |
| merchant-contract | standard | Weber, Ordering Shipping and Returns Information; https://amer.weber.com/en-us/pages/ordering-shipping-returns | 真实网络渠道案例：预授权、分批发运/扣款、追踪、缺失/损坏索赔、取消及原包装退回。案例日期/时钟、承运商名、费用及客户地区不是类别默认或真实前景证据。 |
| wood-storage-research | literature | Simpson AT, Hemingway MA, Seymour C (2016), Dangerous (toxic) atmospheres in UK wood pellet and wood chip fuel storage. DOI10.1080/15459624.2016.1167279; https://pmc.ncbi.nlm.nih.gov/articles/PMC5020344/ | 原始研究方法及表2/脚注反驳无依据的零气体假定，支持CO/CO2/O2/CH4/VOC分析及逐物种采样。试验为松/云杉大宗储存/实验室，不量化袋装山核桃、通用储存限值或法律合规。PCR通量/归属公式为声明的采集方法，不采用研究因子或试验数值气候。 |
