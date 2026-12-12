---
pcr_id: pcr.business-and-production-services.legal-and-accounting-services.other-legal-services-n-e-c
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
content_maturity: authored_methodology
---

# 有限责任公司成员权益出售的法律托管

## 1. 范围与适用性

本规则适用于协商出售一家佛罗里达州有限责任公司成员权益时的现金交割托管。律师事务所作为托管代理人，依照单列的书面托管委托为买卖双方保管已结算的交割资金，处理共同签署的书面划付指令，核对划付记录后结案。交付给交易各方的是附条件保管、受控划付及可追溯的结案记录。即使同一事务所也提供法律工作，托管角色仍可单独识别。联合国分类明确将托管服务列入 CPC 3.0 子类 82199。本规则仅涵盖此处界定的现金交割托管。来源为 `unsd-cpc3-other-legal`。

2025 年 1 月 22 日，ZenaTech, Inc. 收购 KJM Land Surveying, LLC，该交易由 Schultz Law Group, P.L.L.C. 担任托管代理人。在编号 25.00017.L 的案卷中，附件 D 规定，划付前须取得两位卖方共同签署并明确收款人及金额的书面指令，且资金须已最终结算并记入代理人的信托账户。PDF 第 27 页的签名确认收到托管资金。同一案卷的已签署交割结算单列明该托管服务商为结算代理人，将结算日和划付日均记为 1 月 22 日，并载有代理人按结算单进行或将进行划付的签署声明。发行人也报告于 1 月 22 日完成对 KJM 的收购。这些资料证实托管委托、实际收款、记载的交割结算及收购结果。合格数据集还需要相匹配的实际划付、最终案卷台账核对证据和环境资源记录。收购协议第 1.6 节另提及成员留存现金。汇总各项余额前，依据委托及台账确认哪些收款属于所建模的交割资金托管服务。披露的金额说明交易和交割费用，无法确定该托管职能的独立收费、工作量、银行交易清单或实物数量。来源为 `kjm-escrow-agreement`、`kjm-settlement-statement` 和 `zenatech-2024-form-20f`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.legal-and-accounting-services.other-legal-services-n-e-c |
| classification_refs | CPC 3.0 82199，其他未另分类的法律服务；本规则的现金交割托管范围窄于该子类 |
| covered_products | 律师事务所为一宗佛罗里达州有限责任公司成员权益出售提供的可单独识别的已结算现金交割资金托管，以共同指令划付和核对结案为终点 |
| excluded_products | 独立法律咨询、谈判及交易文件起草、产权或权利转让服务、持续证券保管、投资管理、另行委托的受托管理、一般支付处理、融资、标的企业的收购及经营，以及以向法院交存资金终结的案件 |
| representative_product | 有限责任公司成员权益出售的已完成法律托管 |
| production_route | 接受托管委托 → 接收并核对已结算资金 → 核验划付指令并处理不符 → 划付资金 → 核对台账并出具结案凭证 |
| market_state | 已交付的服务，授权划付有证据且案卷已核对结清 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 完成一项委托，接收并保管现金交割资金，按核对一致的共同书面指令划付，为买卖双方核对托管案卷 |
| How much | 一宗已完成的托管委托 |
| How well | 将已接受的委托、最终结算的入账资金、生效的共同划付指令、实际划付、最终账目核对及结案凭证匹配至同一案卷。所选委托下的所有余额均须说明并结清。 |
| How long or cycle | 从服务商接受托管委托起，包括范围内的准备工作，直至有凭证的划付及核实结案账目。纳入指令的常规返工和保管期间的案件活动。 |
| reference_flow_link | `completed_escrow` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 有限责任公司成员权益出售的已完成法律托管 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 佛罗里达州有限责任公司权益出售路径及司法辖区; 去标识的委托标识、服务商及各方角色; 资金及资产范围; 生效的划付条件和指令版本; 收款及最终结算状态; 划付及台账核对证据; 异常和结案状态; 服务日期及开展方式; 工作场址、供应商覆盖及分配基准 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_reconciled_escrow | 参考产品 | 物品数量 | Item(s) | 使用 cp_case 对每项合格委托计数一次。清单数量按每参考流表示。存入款项、收款人、电汇、修订和交割文件不增加托管计数。 |
| measure_electricity | office_electricity | 能量 | MJ | 保留表计 kWh 及对应的供电地点和期间。按 1 kWh = 3.6 MJ 换算可归属的用电量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已生效接受一份书面有限托管委托，负责一宗佛罗里达州有限责任公司成员权益出售的现金交割资金 |
| starting_condition_role | 已签署的出售协议、托管委托及交割指令确定服务条件。纳入代理人为履行托管所作的文件接收和审核。 |
| product_classification_scope | CPC 3.0 子类 82199 中的法律托管，限于符合条件的有限责任公司权益出售和划付路径 |
| recursive_input_rule | 链接实际可归属的外购作业，例如银行电汇处理、托管存储和废纸销毁，或采集供应商可归属的实测资源。核对重叠的服务商、组成环节及组合服务清单。 |
| upstream_dataset_requirement | 将每项重要供给与实际地区、期间、技术、计量单位和责任方匹配。披露缺失覆盖及供应商边界的不确定性。 |
| disclosure | 说明案件阶段和结果、保管及划付条件、账目核对、与法律和银行服务的边界、异常情况、工作地点、供应商覆盖及结案后档案保管的截止边界。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_intake_hold | 接案及附条件保管 | 纳入接受委托、建档、记录收款，以及凭匹配的银行和案卷记录检查可用的已结算资金。纳入保管期间的案件沟通、记录维护和审核。以证据台账追溯代收代付金额和账户余额。 | unsd-cpc3-other-legal; kjm-escrow-agreement; florida-bar-trust-records |
| b_release_close | 划付和结案 | 纳入核验有效指令的授权、收款人及金额，处理委托内的指令不符或缺失，复核更正后的指令，授权并核实划付，向各方提供所需结算记录并核对托管案卷。将被拒或冲回的交易、未清事项及修订归于同一委托。向法院交存及正式的权利人争议提存程序（interpleader）不属于该完成路径。纳入核对结案前的档案保管活动，并披露截止边界之后的保管或工作。 | kjm-escrow-agreement; kjm-settlement-statement; florida-bar-trust-records |
| b_other_services | 相邻活动 | 排除可单独识别的咨询、谈判、交易或权利转让文件起草、经纪、证券保管、另行受托管理、一般银行及支付产品、购置融资，以及标的企业的收购与经营。纳入托管代理人开展的协调及托管实际使用的上游服务。同一事务所执行多个角色时，按活动记录和供应商范围识别托管环节。 | unsd-cpc3-other-legal; kjm-escrow-agreement; kjm-settlement-statement; zenatech-2024-form-20f |
| b_resource_screen | 可归属清单 | 筛查办公及远程活动、用电、场所供热和现场资产、硬件制造、托管签署、存储、备份、计算及网络服务、银行服务、耗纸、邮寄、出行与废物。记录实际用量，并按适用的类型、供应商覆盖、运输方式、废物处理或排放分别列出有条件发生的重要交换。 | kjm-escrow-agreement; kjm-settlement-statement; ghg-product-standard |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| legal_escrow | 管理法律托管并结案 | required | 合格委托、确认划付及案卷核对结案 | 整体服务过程，包括接案及保管、处理指令及划付、核对账目及结案 | 每参考流 |

### 过程：管理法律托管并结案（`legal_escrow`）

用同一案件标识分阶段、工作场址及服务商记录资源用量。收款、保管资金、收费及已付、报销或应付的金额均为财务证据。实物资源用量及外购活动单位以相应的清单记录为依据。

#### 输入

##### 产品流

###### 办公场所用电（`office_electricity`）

按时段记录归集办公室和远程工作点的用电。识别各电表已覆盖的计算机、打印机及现场服务器。

- 选定流：低压交流电
- 流属性/单位：能量 / MJ
- 数量规则：将可归属的计量电量由 kWh 换算为 MJ。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_power`
- 来源：`ghg-product-standard`

###### 办案用笔记本电脑的制造（`laptop`）

将实际所用设备的制造分摊与设备运行用电分别核算。逐项筛查存在实质差异的设备。

- 选定流：笔记本电脑
- 流属性/单位：质量 / kg
- 数量规则：以实际配置的设备质量乘以可归属使用量与预计寿命期总使用量之比，二者使用同一活动驱动量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_device`
- 来源：`ghg-product-standard`

###### 外购电子案卷存储（`hosted_storage`）

供应商按量提供存储时使用。识别供应商清单是否已覆盖备份、计算或数据传输。

- 选定流：托管式电子案卷存储服务
- 流属性/单位：数据存储量与时间之积 / GB h
- 数量规则：按计量时段将可归属存储量乘以对应小时数，再求和。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：路径特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_storage`
- 来源：`ghg-product-standard`

###### 外购境内银行电汇处理（`bank_wire`）

托管服务商采购境内电汇处理时，将其作为上游投入。匹配银行实际服务单位。筛查信托账户服务已涵盖的活动，以及银行实际处理的失败或退回尝试。

- 选定流：境内银行电汇处理服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：按匹配的清单单位计数已经处理的不同服务事件，并核对退回、重试及组合服务覆盖情况。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：路径特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_wire`
- 来源：`kjm-escrow-agreement`; `florida-bar-trust-records`

###### 案卷打印纸（`print_paper`）

纳入边界内指令、往来文件及结案文件的耗纸，包括错印和被替换的材料。

- 选定流：未涂布办公打印纸
- 流属性/单位：质量 / kg
- 数量规则：使用耗用纸张净质量，或将领用张数乘以单张面积和经证实的定量后换算为 kg。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_paper`
- 来源：`ghg-product-standard`

###### 案件往来信件邮寄（`letter_post`）

实际发生邮寄时，将寄件记录与采购的承运产品、邮类及重量档匹配。

- 选定流：境内信函寄递服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：按承运服务对有证据的边界内寄件及重寄进行计数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：路径特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_post`
- 来源：`ghg-product-standard`

###### 外购案件相关出租车出行（`taxi_travel`）

实际使用时，将已完成行程的可归属份额计入案卷。分别筛查实际发生的其他交通方式。仅凭交割地址无法证明出行。

- 选定流：出租车客运服务
- 流属性/单位：旅客周转量 / passenger-km
- 数量规则：将实际分段距离乘以边界内乘客人数，再乘以有记录支持的案件份额。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：路径特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_travel`
- 来源：`ghg-product-standard`

#### 输出

##### 产品流

###### 有限责任公司成员权益出售的已完成法律托管（`completed_escrow`）

产出是服务商在一项已核对结清的委托下有证据支持的附条件保管和授权划付。将收款、指令及结算或划付凭证与同一委托关联。

- 选定流：有限责任公司成员权益出售的已完成法律托管
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_case`
- 来源：`kjm-escrow-agreement`; `florida-bar-trust-records`

##### 废物流

###### 涉密办公废纸（`confidential_paper_waste`）

记录结案前可归属案件的废纸，包括交由保密销毁的废纸。区分供应商处理及其运输覆盖与场内活动。

- 选定流：涉密办公废纸
- 流属性/单位：质量 / kg
- 数量规则：对单独废物流称重，或按有记录支持的案件废纸处置量分摊实测批次质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：`ghg-product-standard`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_direct | 资源与共产品 | 将专用交换直接归至承担责任的服务及案件。一项合格的划付并核对结案产生一个产出。将本金、费用、利息、划付款、融资、转让的成员权益及交割结算单作为财务或服务证据。同一事务所交付独立法律服务时，将有记录的相关资源及共用资源份额归至该服务。 | kjm-escrow-agreement; kjm-settlement-statement; ghg-product-standard |
| a_shared | 共用间接资源 | 记录允许时先按阶段和场址细分。每个剩余资源池使用同期间、同场址且有记录支持的实际用量进行分配。有依据时，设备采用运行时间，场所用电采用有人员使用的工位时间。按共享资源池的所有其他服务和案件结果核对分子、分母及残差。银行供应商交换单独计量时使用其活动量。 | ghg-product-standard |
| a_exception | 返工及未完成委托 | 将常规指令冲突、更正及失败尝试纳入其发生的案件活动。将正式提存争议程序、向法院交存资金及另行委托的争议代理工作标记为例外路径，将实际资源及共用份额归至该路径。计算有代表性的常规服务均值时，将取消或放弃委托所耗的常规资源纳入同一有记录的立案案件组。未结委托及资源作为在制工作追踪至处置，记录结转并避免重复归属。单一已完成案件采用该案件自身可归属的资源。 | kjm-escrow-agreement; ghg-product-standard |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | legal_escrow | 已完成委托 | 委托及核对结案记录 | 去标识案件标识、服务商和各方角色、委托、收款及已结算入账凭证、指令版本及授权、划付及退回记录、案卷台账余额、对账及结案状态 | 将托管委托及生效指令与实际结算和划付、案卷台账及向各方出具的结案证据匹配。保留访问受控的记录并发布匿名化限定信息。 | Item(s) | 每次案件事件 | 自接受委托至处置 | 代理人、交易各方及信托银行接口 | 每参考流 | 已签委托、指令、银行确认、案卷台账、对账和结案凭证 |
| cp_activity | legal_escrow | 工作及异常归属 | 阶段、时间及责任记录 | 案件标识、日期、阶段、场址、经办人员、耗时、服务责任方、供应商重叠、错误或争议状态、路径及最终结果 | 核对同期案件和供应商日志，标记单独委托的工作以及正式程序或向法院交存资金。覆盖未计费工作。 | h | 每项任务或异常 | 自接受委托至处置 | 办公、远程及外购工作的场址 | 每参考流 | 有日期的任务记录及时段或案件组核对 |
| cp_power | legal_escrow | 工作场所用电 | 电表及用量记录 | 场址、电压和地区、时段 kWh、设备覆盖、案件用量及总使用驱动量 | 匹配仪表读数和使用日志，优先采用分表用量，核对剩余分配。 | kWh | 每个计量时段 | 自接受委托至处置 | 实际工作场址 | 每参考流 | 电表或供电记录及核对后的驱动量 |
| cp_device | legal_escrow | 笔记本电脑制造 | 资产与使用记录 | 设备型号、实际配置质量、使用寿命、案件使用量、预计寿命期总使用量及证据 | 将实际资产与有证据的质量、预计或记录的寿命期使用量匹配。披露使用寿命假设。 | kg | 每项使用的资产 | 案件活动期及设备寿命期 | 设备实际使用场址 | 每参考流 | 资产及设备使用记录 |
| cp_storage | legal_escrow | 托管案卷存储 | 供应商用量及范围 | 供应商地区、可归属 GB、时段小时数、备份及计算与传输覆盖 | 将范围明确的供应商用量及计量时段与案件关联。披露估计值及服务环节重叠。 | GB h | 每个计量时段 | 自接受委托至处置 | 供应商实际服务地区 | 每参考流 | 供应商用量导出及声明的覆盖范围 |
| cp_wire | legal_escrow | 境内银行电汇处理 | 服务及信托账户记录 | 案件标识、采购方及银行角色、服务事件标识、方向、服务单位、地点、状态及组合服务范围 | 将已执行、拒收或退回的事件与实际银行服务匹配。识别重试及采购服务的一方。 | Item(s) | 每项处理事件 | 自接受委托至处置 | 银行实际服务地区 | 每参考流 | 银行事件确认、订购单或发票及匹配的服务说明 |
| cp_paper | legal_escrow | 打印纸 | 耗材及打印记录 | 纸张等级、质量或张数、面积、定量、重印及错印 | 对领用纸张称重，或将纸张规格及打印日志与库存记录核对。 | kg | 每次领用或打印任务 | 自接受委托至处置 | 实际打印场址 | 每参考流 | 库存领用及打印记录或称重量 |
| cp_post | legal_escrow | 信函寄递 | 寄件及承运记录 | 寄件及案件标识、承运商、日期、目的地区、邮类、重量档及数量 | 逐一将寄件和重寄与承运清单或收发室记录匹配。 | Item(s) | 每次寄件 | 自接受委托至处置 | 实际始发地及目的地 | 每参考流 | 寄件清单和承运服务明细 |
| cp_travel | legal_escrow | 出租车客运出行 | 行程及案件活动记录 | 案件标识、路线、交通方式、已完成行程距离、乘客及共同目的份额 | 将预订及已完成出行与案件匹配，核实实际交通方式、乘客数量及行程距离。 | passenger-km | 每个已完成的行程分段 | 自接受委托至处置 | 实际行程地区 | 每参考流 | 行程日志、承运记录及归属依据 |
| cp_waste | legal_escrow | 涉密废纸 | 废物流及供应商记录 | 场址、废物流、称量批次质量、案件归属、保密销毁路径及供应商运输覆盖 | 对不同废物流分别称重，或将实测批次与可归属的案卷记录及有凭证的处理方式核对。 | kg | 每次批次或转交 | 自接受委托至处置 | 工作场址和实际处理地区 | 每参考流 | 称量、废物转交或销毁记录及供应商覆盖 |

### 计算规则

| rule_id | 适用对象 | formula_or_rule | inputs | output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_mandates | completed_escrow | 对款项最终结算、授权划付适用且有实际划付证据、案卷台账已核对并有结案凭证的案件标识去重计数。每项合格委托计一。 | cp_case | 已完成合格委托数量 | kjm-escrow-agreement; florida-bar-trust-records |
| allocate_resources | office_electricity, laptop, hosted_storage, confidential_paper_waste | 优先直接归属有证据的专用资源。从重叠的资源池扣除直接归属资源及其驱动量。将剩余总量乘以案件驱动量与剩余总驱动量之比。核对各项分配及残差。归属的用电量按 kWh 乘以 3.6 换算为 MJ。 | cp_activity, cp_power, cp_device, cp_storage, cp_waste | 可归属交换数量 | ghg-product-standard |
| per_mandate | 所有清单行 | 对一项合格已完成委托的可归属资源数量求和。计算供应商平均值时，选取范围可比的立案案件组，跟踪至结案或有凭证的处置，核对未结案件和前期结转，将该组常规服务资源总量除以合格已完成委托数量。纳入同组失败委托已耗的常规资源。单独报告未解决结转。重要案件处置或资源归属尚未解决时，不得给出最终平均值。计数为零时不计算平均值。 | cp_case, cp_activity, 可归属交换数量 | 每参考流的数量 | ghg-product-standard |

### 数据质量要求

| requirement_id | 适用对象 | requirement | evidence |
| --- | --- | --- | --- |
| dq_completion | 案件和产出 | 保留从托管委托、结算凭证、实际收款与划付事件、核对后的台账到结案的关联。披露文件同时覆盖出售或其他角色的范围。 | 访问受控的案卷、银行和台账记录、可公开的匿名化证据 |
| dq_allocation | 共享及异常活动 | 记录范围、用量驱动量、分子、分母、残差、阶段、期间、责任及无法关联的工作。核对取消及未结案件和例外程序。 | 工时与阶段日志、计量和供应商数据、案件状态结转 |
| dq_resources | 实物交换 | 核实重要清单环节及供应商重叠。区分实测为零、有依据的不适用及数量未知。记录缺口、估计方法及对下游用途的影响。 | 活动筛查、数量、计量时段、匹配的供应商及缺口记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_eligibility | 范围 | 要求有佛罗里达州有限责任公司成员权益出售、由律师事务所单独承担的现金交割资金托管委托以及对托管角色的归属依据。企业收购、交易方活动或独立的法律、受托或银行服务均不得合并计作托管产出。 | unsd-cpc3-other-legal; kjm-escrow-agreement; kjm-settlement-statement |
| v_count | 参考产出 | 仅对同一委托下已核实的共同指令划付及台账核对结案计数。检查入账资金的最终结算及入账、实际划付证据、指令不符的处理记录及案卷最终余额。仅有签收或签署的交割结算单时证据不完整。未结、取消、交由法院处理及未完成对账的事项不计数。 | kjm-escrow-agreement; kjm-settlement-statement; florida-bar-trust-records |
| v_pool | 归属 | 要求案件组可比、处置记录完整、保留的失败委托常规活动有证据、例外程序单独归属。比较平均值前须明确分母并解决资源重复计入。 | kjm-escrow-agreement; ghg-product-standard |
| v_quantity | 清单及证据 | 拒绝仅按本金、资产价值、费用或持有历时推断资源用量或分配驱动量。要求单位量纲一致，地区和期间适用，活动有记录或采用有依据的估计，每项供应商交换只计一个层级。标记重要但未知的活动。 | kjm-settlement-statement; zenatech-2024-form-20f; ghg-product-standard |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 所定义成员权益出售的一宗已完成现金法律托管，或有记录支持的同路径平均值的从摇篮到服务交付的归因型单元过程 |
| downstream_use | 在已确定且相匹配的有限责任公司权益出售交易或服务供应链研究中作为外购法律托管投入 |
| allowed_use | 对齐完成凭证和数据覆盖时，评估可归属的托管资源及比较服务范围 |
| excluded_use | 所转让权益或经营企业的估值或环境足迹、一般保管或投资管理、法律合规认定、收费基准或提存争议程序 |
| required_metadata | 参考限定信息、案件和服务边界、场址及期间、账目结清证据、供应商范围、纳入的资源、异常路径、分配及案件组基准 |
| required_quality_disclosure | 一手及估计数量、重要清单缺口、服务商与背景清单重叠核对、不确定性、未结案件资源结转及档案保管截止点 |
| update_trigger | 托管路径、划付或账目核对条件、供应商模式或重要资源覆盖发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-other-legal | official_guidance | [联合国统计司 CPC 3.0 解释性说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=411)，印刷页码与 PDF 页码均为第 411 页，子类 82199 | 上位法律服务子类明确包含托管服务 |
| kjm-escrow-agreement | dataset | [ZenaTech 向 SEC 提交的 6-K 表附录 99.4](https://www.sec.gov/Archives/edgar/data/1997403/000137647425000458/zt_ex99z4.pdf#page=25)，收购协议第 1.2、1.3 和 1.6 节，已签署的附件 D（PDF 第 25 至 27 页），第 1 至 2、4、6 至 7 条及收款签名 | 单列的托管角色、收款、最终结算入账及共同指令划付条件、冲突及正式提存路径 |
| kjm-settlement-statement | dataset | [ZenaTech 向 SEC 提交的 6-K 表附录 99.2](https://www.sec.gov/Archives/edgar/data/1997403/000137647425000458/zt_ex99z2.pdf#page=59)，已签署的 HUD-1，PDF 第 59 至 60 页 G 至 I 栏、L 栏及结算代理人签名 | 匹配的托管案卷及所记结算和划付日期、具名服务商、已签署的结算记录以及不同活动收费 |
| zenatech-2024-form-20f | dataset | [ZenaTech 2024 年 20-F/A 表](https://www.sec.gov/Archives/edgar/data/1997403/000137647426000218/zena-20241231_20fz.htm)，第 36 页第 4.B 项及第 171 页财务报表附注 21.A | 报告的 2025 年 1 月 22 日收购及分别列示的现金与票据对价 |
| florida-bar-trust-records | official_guidance | [佛罗里达州律师协会，信托账户基本记录和程序](https://www.floridabar.org/the-florida-bar-news/trust-accounting-basic-records-and-procedures/)，银行记录、日记账、案卷台账、对账和比对 | 案卷层级的现金对账证据链及关联依据 |
| ghg-product-standard | standard | [《温室气体核算体系产品生命周期核算与报告标准》](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf)，第 7 至 9 章 | 活动边界、初级数据质量、共用资源分配和证据要求 |
