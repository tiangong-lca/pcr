---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-household-appliances-articles-and-equipment
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
content_maturity: authored_methodology
---

# 单一批次大型家用电器批发清货的线上拍卖中介服务

## 1. 范围与适用性

本 PCR 适用于美国境内独立中介运营线上拍卖，为卖方将一个由清单界定的大型家用电器清货批次出售给一家以转售为目的的企业买方。该批次只有一个声明的品况等级，并有逐件记录可识别上拍及实际交接的电器。合格商品为拟继续作为电器转售的产品，例如全尺寸冰箱和冷柜。卖方是商品交易的销售主体。中介运营拍卖并撮合交易，取得可识别的报酬，报酬可由任一方支付。企业买方接受中介提供的成交确认及订单服务，并从卖方或卖方委托的承运人处接收商品。该范围窄于涵盖家用电器、用品及设备批发中介服务的 CPC 3.0 子类 85514。来源 `unsd-cpc3-85514`、`lowes-purchase-terms`、`lowes-auction-faq`。

B-Stock 的 Lowe's 拍卖存档 #11463 记载，加利福尼亚州特雷西有一批标为 36 台二手冰箱及冷柜的商品，于 2026 年 2 月 26 日结束拍卖。存档说明 B-Stock 按交易金额计算费用，并将其与竞价、运费及税费分别列示。台数和品况是挂牌信息。公开的结束标记、竞价页面及费用说明无法证实经核验的成交确认、商品实付金额、中介费的计收或支付、最终清单、所有权转移或实际收货。另一个海沃德挂牌 69884-LJ9-T58M 的二手品况清单摘要、型号构成、出价次数及注明日期的结束记录佐证该渠道的运营。其公开竞价面板未提供已完成付款或收货的证据。B-Stock 对 Camden Appliances 的 Jeff Miars 的采访记录了其实际通过 B-Stock 的电器市场采购商品，其中包括 Lowe's 渠道。Camden 自营的瑕疵电器专区佐证了其商业转售角色。该买方陈述另行证明服务曾被实际使用，未能与 #11463 或该批次的非公开付款、运营或交付记录建立联系。来源 `lowes-auction-11463`、`lowes-appliance-archives`、`bstock-camden-buyer`、`camden-resale`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-household-appliances-articles-and-equipment |
| classification_refs | CPC 3.0 85514，家用电器、用品及设备批发中介服务，较窄范围 |
| covered_products | 在美国境内为卖方与一家拟转售的企业买方提供单独计酬的线上拍卖中介服务，限于一个有清单且品况等级明确的大型家用电器批次 |
| excluded_products | 平台自营购销、消费者拍卖及零售、单纯刊登或广告、固定价格销售、混合百货、作为零部件或废料出售的批次、独立货运及仓储、电器制造、维修、翻新、买方测试及转售、废物处理 |
| representative_product | 一个明确界定的大型家用电器批次的已完成批发拍卖中介服务 |
| production_route | 接受卖方委托及接收批次信息 → 审核买方资格及挂牌 → 竞价与有效成交确认 → 核对货款和中介费 → 记录转移及交接 → 结清范围内的差异 |
| market_state | 有有效成交确认、中介费已核对、货款已结清、完成转移及交接且有凭证的中介服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为一个合格电器批次提供批发拍卖中介服务，具有有效成交确认、已结清货款、已核对中介费，以及转移和交接的证据 |
| How much | 一项已完成的批次中介服务 |
| How well | 将卖方授权、转售买方资格、最终批次清单及品况、有效成交确认、结算、转移及收货凭证匹配至同一批次及交易，记录差异、责任与处理结果。 |
| How long or cycle | 从中介接受卖方对该批次的委托起，至有证据的交接并结清中介负责的重大交易差异。纳入可归因的准备、重试及结案活动。 |
| reference_flow_link | `completed_auction` |

| 字段 | 值 |
| --- | --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一个明确界定的大型家用电器批次的已完成批发拍卖中介服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 持久的去标识化批次和交易标识, 清单版本及收货核对, 电器类型及品况等级与批次组成, 卖方主体及独立中介和合格转售买方的角色, 服务地点和日期, 有效成交确认和结算凭证, 费用支付方和可单独识别的费用项, 转移及交接证据, 异常及重新挂牌状态, 纳入的活动和供应商覆盖范围 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_closed_lot | 参考产品 | 物品数量 | Item(s) | 按 cp_lot 对每个已完成的合格批次计数一次。按参考流归一化各项交换。将电器台数及托盘数作为批次描述信息记录。 |
| electricity_unit | office_electricity, handling_electricity | 能量 | MJ | 采集 kWh 并记录适用场址和期间。按 1 kWh = 3.6 MJ 换算可归因电力。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 中介接受卖方对一个可识别的、由已有大型家用电器组成并拟用于批发转售的批次的委托。 |
| starting_condition_role | 卖方提供的批次信息和授权证据是服务的信息输入。将中介受理活动及核验批次时可归因的资源纳入清单。 |
| product_classification_scope | CPC 3.0 子类 85514 中针对一个明确界定的大型家用电器清货批次的线上拍卖中介服务 |
| recursive_input_rule | 对委托第三方完成的范围内工作，关联实际采购投入，或记录其可归因的组成交换。核对其与运营方记录的重叠，每项资源只计一次。 |
| upstream_dataset_requirement | 匹配实际供应商、服务覆盖内容、地点、期间、技术及用量单位。记录基础设施、能源、网络及其他内容的覆盖边界，标明重大缺口。 |
| disclosure | 披露角色、交接节点、服务场址、合同及品况分级版本、风险与所有权转移节点、费用拆分、品况及数量差异、排除项、数据缺口及资源归因。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_core | 委托、拍卖与结算 | 纳入可归因的受理、批次及清单核验、买方资格审核、挂牌和沟通、出价处理及成交确认、订单与付款核对、中介费管理、交接协调及服务结案前的异常处理。共用的市场身份验证及客服所耗资源重大时，用其实际记录归因。 | lowes-purchase-terms; lowes-auction-faq; ghg-product-standard |
| b_handoff | 转移、承运方及买方角色 | 按适用订单条款分别核验所有权、风险、占有及收货。所引 Lowe's 条款第 5.2 节规定，买方取得占有前所有权仍属卖方，风险另设转移触发点。已发运、交付承运人或仅有付款凭证不足以证实买方收货。纳入中介协调和确认交接的工作。服务清单排除承运人的实际运输、独立仓储以及买方卸货、查验和维修。采用更宽研究边界并纳入货运时，另建过程并以实际承运方、方式、路线、载荷和运输记录为依据。 | lowes-purchase-terms; lowes-auction-faq; lowes-receiving |
| b_handling | 中介责任内的实物作业 | 仅纳入中介依自身服务委托实际执行或委托供应商执行的批次查验、暂存待交、贴标、防护缠绕及类似附带作业。核验场址、保管及责任。卖方为自身商品经营进行的库存持有、备货及装车留在卖方边界内。照片或挂牌发货地不能证明运营方用能或使用包装。 | lowes-purchase-terms; lowes-auction-11463; ghg-product-standard |
| b_exceptions | 取消、短交及品况争议 | 将流拍、拒绝、违约失权、撤回、取消及替代成交确认关联至同一底层批次。区分已成交确认、已付款、已放行、已收货及已核对状态。全面撤销、未交付或无法核对的交易没有合格输出。出现短交或品况异常时，只有在记录了经接受的实收、货款和费用调整以及剩余合格批次范围后才计数一次。即使经拍卖成交，作为合同标的的报废品批次或混合百货批次仍排除。 | lowes-purchase-terms; lowes-auction-faq; lowes-receiving |
| b_resource | 环境清单 | 筛查实际的办公及远程工作、采购的计算、存储和网络、共用平台及设备、适用的附带活动及其废物。对各项重大的投入、废物及直接排放分别建立原子交换，包括适用的不同供电、包装、中介人员和设备的运输或燃料。排除电器制造、使用、翻新及寿命终止过程，以及假设替代商品或避免处置的减免。 | ghg-product-standard |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| operate_auction | 运营和核对拍卖及交接 | required | 单一合格卖方委托、批次、有效成交确认及匹配的完成证据链 | 中介工作及服务输出交付 | per reference flow |
| incidental_handling | 执行可归因的批次实物作业 | conditional | 中介在其自身服务范围内实际委托或执行实物作业 | 归属于同一服务的附带查验、暂存待交或防护 | per reference flow |

### 过程：运营和核对拍卖及交接（`operate_auction`）

准备、拍卖、成交确认、核对、交接及相关异常活动使用同一批次标识。将有工时或日志记录的供应商工作和采购投入关联至工作场址、实际供应商边界和资源记录。

#### 输入

##### 产品流

###### 运营方办公场所用电 （`office_electricity`）

匹配办公或远程工作场址的电力供应及计量期间。核对已纳入电表的工作站负荷。

- 选定流：低压交流电
- 流属性/单位：能量 / MJ
- 数量规则：归因实测办公场所电量并将 kWh 换算为 MJ。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_office_power`
- 来源：`ghg-product-standard`

###### 支持拍卖的笔记本电脑制造 （`laptop`）

在影响重大时纳入实际配置设备的可归因份额。将运行负荷计入适用的办公场所供电行。

- 选定流：笔记本电脑
- 流属性/单位：质量 / kg
- 数量规则：以实际配置质量乘以在同一使用基准上有证据归于该服务的设备全寿命使用比例。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_device`
- 来源：`ghg-product-standard`

###### 采购的拍卖云计算 （`auction_compute`）

采用实际工作负载、供应商区域及报告的处理器基准。分别保留分配容量及实际使用量的基准。

- 选定流：托管虚拟处理器服务
- 流属性/单位：虚拟处理器时间 / vCPU-hour
- 数量规则：在同一供应商基准上合计直接匹配及经分配的 vCPU 小时。采用匹配的上游数据集。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：路径特定（`route_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_compute`
- 来源：`ghg-product-standard`

###### 采购的拍卖电子记录存储 （`auction_storage`）

采用供应商对挂牌、清单、出价和订单记录及适用备份的实际覆盖。当存储不在计算数据集范围内时单独筛查。

- 选定流：托管电子记录存储服务
- 流属性/单位：存储容量时间量 / GB h
- 数量规则：对各实测时间段，将可归因存储容量 GB 乘以小时并求和。保留供应商十进制或二进制单位约定并一致换算。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：路径特定（`route_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_storage`
- 来源：`ghg-product-standard`

###### 采购的互联网数据传输 （`auction_network`）

核算其他采购清单遗漏且影响重大的网络区段。核验计入的端点、流量方向、边缘缓存及重叠。

- 选定流：互联网数据传输服务
- 流属性/单位：数据量 / GB
- 数量规则：对确定区段按统一约定合计可归因传输字节并换算为匹配的供应商单位。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：路径特定（`route_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_network`
- 来源：`ghg-product-standard`

#### 输出

##### 产品流

###### 已完成的拍卖中介服务 （`completed_auction`）

交付成果包括有效成交确认、已核对结算，以及向合格买方完成转移及交接的证据。 批次通过各项合格性及结算检查后才计数。

- 选定流：一个明确界定的大型家用电器批次的已完成批发拍卖中介服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：路径特定（`route_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_lot`
- 来源：`lowes-purchase-terms`; `lowes-auction-faq`

### 过程：执行可归因的批次实物作业（`incidental_handling`）

仅在有可归因的活动和场址证据时适用。保留保管及职责记录。留存计量、用品、重大设备的制造及使用，以及实际废物或排放的记录。每项其他已核验的交换分别建行。

#### 输入

##### 产品流

###### 中介实物作业用电 （`handling_electricity`）

纳入经核验的中介暂存待交及作业范围内用电。在适用供电边界内将电动作业设备充电计入一次。

- 选定流：低压交流电
- 流属性/单位：能量 / MJ
- 数量规则：对同场址、同期间计量电量进行分配并将 kWh 换算为 MJ。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_handling_power`
- 来源：`ghg-product-standard`

###### 新增线性低密度聚乙烯缠绕膜 （`new_stretch_film`）

仅在核验为该聚合物并用于中介服务范围时计入新耗用的膜。区分留在商品上的膜与作业场址丢弃的膜。

- 选定流：线性低密度聚乙烯缠绕膜
- 流属性/单位：质量 / kg
- 数量规则：在统一质量基准下称量领用膜并扣除归还的未用膜。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_wrap`
- 来源：`ghg-product-standard`

#### 输出

##### 废物流

###### 废线性低密度聚乙烯缠绕膜 （`waste_stretch_film`）

记录中介实物作业范围内实际单独识别的废膜及其处理路径。排除随商品离开的薄膜及买方废物。

- 选定流：废线性低密度聚乙烯缠绕膜
- 流属性/单位：质量 / kg
- 数量规则：称量该废物流，或依据有证据的实物用量及分拣记录分配已称量的批次质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：`ghg-product-standard`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_subdivision | 直接及共用的中介资源 | 优先按实际批次专属计量、工作及供应商记录直接归因。对每个剩余的共用资源池，批次分子和全部服务工作负载分母使用相同的实测驱动量、场址或供应商区域、期间及技术，其中包括其他卖方、商品类别和未成功的尝试。例如，在有证据支持时采用活跃工作站或设备记录时间、可比的处理器工作量或存储容量时间量。分配前剔除已直接归因的资源和对应活动，并与实测池核对且披露残余。重大资源池的归因有不确定性时测试其他驱动量。 | ghg-product-standard |
| a_finance | 商品货款及中介费 | 分别保留商品货款、买方或卖方支付的中介费、货运、税费、退款、抵扣和代收代付款项。以实际费用核对支持服务记录。竞价总额、代卖方收付的资金、折扣、品况和电器价值均不提供实物驱动量、第二产品输出或避免负荷。 | lowes-purchase-terms; lowes-auction-11463; ghg-product-standard |
| a_failed_work | 重新挂牌及结案队列 | 将同一批次的未成功挂牌、重复核验和范围内异常归入该批次。代表性队列应纳入可归因于流拍、取消及撤回批次的活动，以及分配给该队列的共用工作。上述流拍、取消和撤回批次输出为零。追踪跨期批次至已知结果并说明期初转入、期末转出及未匹配残余。不得将不相关失败活动转入单批次清单，也不得从共用资源分母省略平台范围内的活动。 | lowes-purchase-terms; lowes-auction-faq; ghg-product-standard |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_lot | operate_auction | 已完成的合格批次 | 委托、成交确认、订单及收货证据链 | 持久的批次及订单与事件标识、角色及资格、挂牌与最终清单版本、逐件及品况记录、成交确认时间及中标方标识、货款和中介费支付方及金额和币种、付款确认、抵扣、运费与税费字段、转移条款、收货及差异状态 | 将卖方和运营方的委托及清单与有效成交通知或订单、已结算账目、已核对中介费、买方或承运方提供的交付凭证及差异核对记录相匹配。保留脱敏记录或可审计来源标识。 | Item(s) | 每个事件 | 委托至交接及范围内结案 | 中介、卖方、买方及承运方证据接口 | per reference flow | 注明日期的匹配记录及明确的解决或未完成状态 |
| cp_activity | operate_auction | 任务及分配驱动量依据 | 人员、系统及供应商日志 | 事件及批次标识、任务、执行方、场址、期间、已核验工时或资源驱动量、结果、供应商覆盖范围、工作负载队列及共用池总量 | 将实际人员及系统工作、供应商职责关联至批次各阶段或已记录的可比队列。将失败和重新挂牌事件匹配到批次。 | h | 每个事件或实测时间段 | 匹配资源及批次期间 | 所有范围内运营场址及供应商 | per reference flow | 工作日志、经核对的总体、归因及重叠记录 |
| cp_office_power | operate_auction | 办公场所用电 | 电表及工位日志 | 场址及电压、kWh、计量时间段、覆盖设备、活动驱动量及总体 | 核对场址电表、记录用量及所涵盖的负荷。有分表时，采用分表计量。 | kWh | 每个计量时间段 | 匹配资源及批次期间 | 运营方实际办公或远程工作场址 | per reference flow | 电表、供电记录和场址归因 |
| cp_device | operate_auction | 笔记本电脑制造份额 | 资产和利用记录 | 配置、质量、实际归因使用量、预期寿命及同基准的总使用量 | 将资产及制造商数据与实测活动匹配。记录寿命基准和不确定性。 | kg | 每件已使用资产 | 批次工作及设备使用寿命 | 实际设备使用场址 | per reference flow | 资产及利用记录和匹配的上游范围 |
| cp_compute | operate_auction | 托管计算 | 供应商工作负载和计量导出 | 服务、区域、租户、工作负载标识、处理器容量或用量、处理器小时、匹配时间段及其他工作负载 | 按匹配的资源基准将分配或实际使用的虚拟处理器时间与供应商计量核对。记录可归因的未成功工作负载和共用容量。 | vCPU-hour | 每个计量时间段 | 匹配资源及批次期间 | 托管区域及服务覆盖范围 | per reference flow | 租户计量、批次活动及匹配的供应商边界 |
| cp_storage | operate_auction | 托管记录 | 存储计量 | 区域、归因容量及时间段小时、备份、复制及保留边界 | 按时间累加记录容量，识别上游数据集涵盖的备份或副本。 | GB h | 每个实测时间段 | 范围内存储时间段 | 托管区域及可归因的记录 | per reference flow | 供应商用量导出及覆盖范围 |
| cp_network | operate_auction | 网络传输 | 流量计量 | 网络区段、端点及方向、时间段字节量、缓存及重叠 | 将可归因字节量与相应网络层核对并剔除同一网络区段的重复覆盖。 | GB | 每个实测时间段 | 范围内传输时间段 | 实际网络及供应商地理范围 | per reference flow | 流量计量导出及供应商边界 |
| cp_handling_power | incidental_handling | 场址电力 | 场址电表及保管与工作记录 | 场址、保管、责任方、kWh、时间段、设备充电、实际资源及总驱动量 | 将可归因实物作业或暂存待交时间及设备运行与电表读数匹配，去除重复充电记录。 | kWh | 每个计量时间段 | 匹配场址及批次期间 | 中介实际作业场址 | per reference flow | 电表及委托和活动的证据 |
| cp_wrap | incidental_handling | 新耗用的线性低密度聚乙烯膜 | 库存和使用记录 | 场址、聚合物、领用质量、未用退回量、废料和随货交接的膜、批次标识 | 称量和核对领用、未用退回、留在商品上及分别弃置的膜。 | kg | 每次有记录的领用或批次 | 实际且在范围内的作业窗口 | 已核验的缠绕膜作业场址 | per reference flow | 聚合物识别、质量记录和批次用量 |
| cp_waste | incidental_handling | 废线性低密度聚乙烯膜 | 称量及转移记录 | 场址、聚合物、质量、转移日期、处理方式及接收方、共用废物流驱动量 | 单独称量，或按实物用量基准分配已称量的分类废物流。匹配处理记录。 | kg | 每批商品或每批实测废物 | 范围内产生的废物及确认的处理路径 | 作业场址及接收处理设施 | per reference flow | 质量、废物流识别及处理证明 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_count | completed_auction | 将最终有效成交确认、已核对货款及费用记录、转移及被接受的交接匹配后，按不同的持久合格批次标识各计一次。只有最终成交确认及范围仍为向一家买方的一次合格销售时，同一原批次的拆分交付或替代成交确认才合计为一个参考量。合格计数为零时无参考流。 | cp_lot | 合格已完成批次计数 | lowes-purchase-terms; lowes-auction-faq; lowes-receiving |
| calc_pool | 共用资源数量 | 对每个计量资源池及时间段，扣除已直接归因的数量及对应活动。用批次剩余驱动量除以所覆盖全部工作负载的剩余驱动量，将剩余数量分配。核对已分配份额及单独披露的残余，使其与实测剩余量一致。匹配能源供应、数字用量、场址及设备范围。将已归因的 kWh 乘以 3.6 得到 MJ。 | cp_activity, cp_office_power, cp_device, cp_compute, cp_storage, cp_network, cp_handling_power, cp_waste | 按清单单位表示的可归因交换 | ghg-product-standard |
| calc_normalize | 所有清单数量 | 合计一个已完成批次的实际可归因数量，并按参考流报告。计算代表性平均时，声明拍卖路线及品况相匹配且以接受委托时间为窗口的队列，跟踪每个批次至合格完成或有记录的其他结果，保留相关异常及零输出工作，并将匹配数量除以合格的去重已完成批次数。分别说明每个池的活动分母与该输出计数。披露排除或未核对的资源及未完成批次。 | cp_lot, cp_activity 及可归因的交换数量 | 每参考流的数量 | ghg-product-standard |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_match | 已完成交易及商品状态 | 核验卖方和转售买方角色、版本、清单、被接受的成交确认、已结清的货款、单独的中介费核对、所有权及风险、实际收货及任何协商调整。公开挂牌、结束标记、竞价界面或一般费用政策不足以认定批次合格。 | 匹配的委托、经授权的成交确认或订单、付款及费用账目、收货及已核对差异 |
| dq_amounts | 实物及采购资源 | 区分有证据的零量、不适用及缺少数量。核验实际场址、电网及托管区域、任务或工作负载记录、电表、材料用量、责任供应商，以及采购清单是否已覆盖相关组成部分。价格、挂牌品况或电器台数不能导出默认实物数量。 | 电表、供应商用量导出、资产和耗材记录、实际责任与边界证据 |
| dq_cohort | 共用池及比较 | 记录合格批次总体及其结果、期间、每个实测池的分子及全部使用者、归因质量、残余及不确定性。仅在服务类型具有可比的品况等级、批次范围、中介职责及交付证明时进行比较。 | 分配核对、实际供应商记录和敏感性评估 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_scope | 路线及责任 | 要求一个由清单及品况界定的大型家用电器批次、一家合格的转售企业买方，以及作为商品销售主体且独立于中介运营方的卖方。拒绝自营转售、混合商品或废料批次，以及无法拆分独立货运、卖方活动或买方工作的合并记录。 | unsd-cpc3-85514; lowes-purchase-terms; lowes-auction-faq |
| v_complete | 完成及异常 | 同一批次须有一次有效成交确认、匹配且已结清货款、费用项及支付方和付款或净额结算的记录、转移证据及被接受的实收。解决重大不一致，否则记录无合格输出。不得从排期或发运推断收货，也不得从收货推断电器功能正常。 | lowes-purchase-terms; lowes-auction-faq; lowes-receiving |
| v_amount | 资源证据 | 要求实际资源和驱动量证据、在地理和时间上相容、单位匹配、重叠检查及已核对的已完成输出类别作为归一化依据。报告缺失的重大投入数量和背景数据匹配。不得从费用、竞价、挂牌台数、单独的收货记录或日历拍卖时长推导资源或货运数量。 | lowes-auction-11463; ghg-product-standard |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一项符合条件的已完成批发拍卖中介服务或有记录的匹配平均值的归因型单元过程 |
| downstream_use | 转售供应链中的中介贡献，研究所包含的电器、卖方、货运与买方过程分别关联 |
| allowed_use | 在结案证据、批次及供应商边界证据、清单覆盖范围均一致时，对可比服务合同量化或比较 |
| excluded_use | 电器或货运足迹、自营差价、维修或废物服务、收入预测、假设避免的产品制造或处置 |
| required_metadata | 参考限定信息、批次及清单范围、各方及场址责任、日期及条款版本、交换及供应商边界、覆盖范围与交易证据 |
| required_quality_disclosure | 证据来源及可访问性限制、缺失的实物数量、截断项、拆分及重新挂牌事件、分配驱动量及残余、队列详细情况和不确定性 |
| update_trigger | 拍卖或支付或转移路线、批次类型和品况、场址和供应商模式、边界证据或代表性发生重大变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85514 | official_guidance | [联合国统计司 CPC 3.0 解释说明，2025 年 6 月 30 日](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=450)，PDF 第 450 页，类 8551、子类 85514 | 批发中介上位类及电器中介子类标题 |
| lowes-purchase-terms | standard | [Lowe's 清货采购条款](https://bstock.com/lowes/terms-of-purchase/)，标注于 2019 年 10 月 20 日更新，及[同版 PDF](https://docserv.bstock.com/v1/documents/69b84d90b98375f100509888)，第 1.1、2.2、3.1–3.3、4.1–4.3 及 5.1–5.4 节 | 该公示版本下的商品销售主体和平台角色、成交与未付款、付款、所有权与风险、验收和争议。要求采用订单实际适用条款。 |
| lowes-auction-11463 | dataset | [Lowe's 清货拍卖存档 #11463](https://bstock.com/lowes/auction/auction/view/id/11463/)，2026 年 2 月 26 日，挂牌标题、结束日期、费用及确认出价面板 | 实际已结束的电器挂牌、公布的台数及品况和独立费用项目。公开记录截至经核验成交确认、付款及交接之前。 |
| lowes-appliance-archives | dataset | [Lowe's 电器清货市场](https://bstock.com/lowes/appliances/)及[海沃德挂牌 69884-LJ9-T58M](https://bstock.com/buy/listings/details/6afc745a54510b4dac19e59b)，2026 年 11 月 19 日，清单、详情及拍卖结束面板 | 佐证该渠道运营、另一批次的声明组成和出价，未提供付款或收货证据链 |
| lowes-auction-faq | handbook | [Lowe's 清货拍卖常见问题](https://bstock.com/lowes/faq/)，申请、当前出价、中标通知、付款、付款后、运送及订单争议各条目 | 转售买方资格、订单与结算记录的使用、区分出价、通知、放行和发运，以及单独证明买方收货的证据 |
| lowes-receiving | handbook | [Lowe's 清货收货程序](https://bstock.com/lowes/receiving-procedures/)，核验货物、交货回单或提单、品况记录及报告 | 支持对收货的单独举证及交接后的品况争议处理。采用订单适用条款所规定的时限。 |
| bstock-camden-buyer | literature | [B-Stock 买方访谈，Camden Appliances 的 Jeff Miars](https://bstock.com/blog/buyer-spotlight-jeff-miars-camden-appliances/)，通过 B-Stock 电器市场采购的陈述 | 具名企业买方实际从平台采购的陈述，包括 Lowe's 渠道，未与 #11463 建立关联 |
| camden-resale | dataset | [Camden Appliance 瑕疵电器专区](https://www.camdenappliance.com/catalog/special/brandsource_point_of_sale_marketing/Scratch%20and%20Dent)，转售商自营渠道 | 佐证转售商角色，未提供拍卖订单证据 |
| ghg-product-standard | standard | [《温室气体核算体系产品生命周期核算与报告标准》](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf)，第 7–9 章 | 服务边界、数据采集及共用资源的过程拆分或物理归因 |
