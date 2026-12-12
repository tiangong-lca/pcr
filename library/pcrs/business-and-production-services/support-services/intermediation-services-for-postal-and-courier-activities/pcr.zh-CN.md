---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-postal-and-courier-activities
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 大不列颠境内单件快递包裹的独立在线预订中介服务

## 1. 范围与适用性

本规则适用于有偿、独立的在线预订中介服务，为一名寄件人安排一件普通可追踪包裹，寄往大不列颠境内一个收件地址，起讫点均在大不列颠。实际快递服务由具名独立承运商提供。中介将寄件需求与承运服务匹配，取得承运预订确认，向寄件人提供约定的预订文件，并完成本方商业对账。研究须证实承运商或其授权接收点已实际收件，且中介从客户取得可单独识别的撮合费，或从承运商取得可归属的佣金。此完成条件证明撮合已付诸履行。包裹最终投递仍属于快递承运服务。如适用的报酬协议以送达或其他承运结果为付款条件，须先核实该条件再计数。

Broads Authority 的 2019 年 6 月支出报告记录了实际经 PayPal 向 Parcel2Go 支付的 18.59 英镑，用于 DPD 的物品退回快递费用（6 月 6 日交易、6 月 17 日支付，审计编号 605659）。Parcel2Go 截至 2020 年 3 月 31 日的年度账目说明其实际运营的英国快递比价和预订业务，区分自有品牌渠道及白标渠道，并指出部分承运协议采用不同会计处理。其 2025 年账目明确区分仅确认佣金的代理交易，并披露交易组合向该类销售转移。这些资料不能证明 2019 年 DPD 交易属于代理交易，亦不能证实该单的线路、包裹数量、交接或中介报酬。Parcel2Go 的追踪指南说明预订号与承运追踪编号的联系及首次实物扫描。Refugee Relief Ynys Môn 的受托人另行说明，该机构使用 Parcel2Go 和 Parcel Monkey 选择承运商，并列明境内运输使用 Yodel 与 Hermes。报告没有逐单对应某笔境内预订所用的中介，混合运费总额也不能作为境内作业用量。另据 The Tanya's Courage Trust 的账簿，该机构于 2019 年实际向 Packlink 支付 eBay Delivery 费用。同年 10 月的 eBay 卖家公告列明可选承运商。这些资料证实有实际付款和运营中的预订撮合渠道。Packlink 现行公开条款说明中介与承运商的角色及预订文件要求，不能据此追认适用于 2019 年付款的条款。不得拼接不同案例的记录。

CPC 3.0 85640 涵盖通过数字或非数字渠道有偿撮合邮政或快递客户与服务提供方的业务。本规则的范围更窄。排除承运商直售及由白标供应商仅提供软件的承运商自营渠道，也排除货运和报关代理、信件、按需食品配送、跨境业务、多件托运、打包履约或保险组合。表面上的中介若实际从事承运，或作为主责方销售由外包商履行的承运产品，亦不适用。客户向中介付款或使用中介客服渠道，并不能证明由何方承担承运服务。须用该笔业务及双方当时适用的条款验证角色。证据如足以证明承运商另行提供承运产品以及中介角色，无须要求客户与承运商直接签约。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-postal-and-courier-activities |
| classification_refs | CPC 3.0 85640 邮政和快递活动中介服务，更窄范围 |
| covered_products | 独立提供且具有单独报酬的大不列颠境内普通单件可追踪快递包裹在线预订服务，承运商接收实物并核对报酬 |
| excluded_products | 实际承运、承运商直订、纯预订软件、主责承运转售、平台商品零售、包装、信件、食品配送、跨境及多件托运服务和其他货运代理 |
| representative_product | 由独立中介安排的一笔境内包裹数字预订，具有一条匹配的授权收件记录及已核对的撮合费或承运佣金 |
| production_route | 将需求匹配到独立承运商 → 确认预订并签发、提供预订文件 → 核实首次实物接收 → 核对撮合费或佣金及关联调整并结案 |
| market_state | 寄件人可取得有效预订文件，承运商或其授权接收点已接收对应实物包裹，中介已核对取得的撮合费或佣金 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为由独立承运商提供快递服务的一件境内可追踪包裹安排合格在线预订并对账 |
| How much | 1 笔已对账的独立快递预订中介服务 |
| How well | 预订和文件将单件普通包裹对应至具名承运商及经证实的首次实物接收，并核对适用角色和已取得的报酬 |
| How long or cycle | 从首次可归属的搜索或请求处理至中介财务结案，包括所披露观察截止点前的关联调整 |
| reference_flow_link | reconciled_parcel_booking |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已对账的境内单件快递包裹独立在线预订服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | 件 |
| 必需限定信息 | 中介、寄件人、付款方和承运商的角色及具日期的适用合同、渠道; 脱敏原订单、关联更正和承运运单标识; 境内起讫点、包裹件数、合格服务等级及收件方式; 预订确认、文件签发及寄件人可取得凭证; 经验证的承运商或授权点首次实物接收记录; 撮合费或佣金的依据、结算及冲销; 批组和结案截止点; 资源使用地点、供应方范围及共享分配依据 |

原生计数单位为 Item(s)，换算因子为 1。一个合格原始预订中介服务计一件。报价、收据、补发面单、相关扫描或资金往来均不增加计数。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_bookings | reconciled_parcel_booking | 物品数量 | 件 | 用 cp_bookings 在核实实物接收和报酬结案后，对每个合格原预订计数一次。各参考流用量使用所得 N。包裹质量、距离、扫描次数、支付事件和收入均有独立含义，不能代替 N。 |
| preserve_units | 所有清单行 | 各交换相应属性 | 各交换的记录单位 | 保留实际供应商或计量单位，记录转换及匹配的背景单位。区分配置容量、实测工作量和计费服务单位。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 中介开始处理可能符合范围的境内单件包裹搜索或请求。 |
| starting_condition_role | 中介报价、预订或辅助支持渠道开始提供前景撮合活动。 |
| product_classification_scope | 在 CPC 3.0 85640 更广的范围内，由中介独立提供并有单独报酬的境内单件包裹在线预订服务。 |
| recursive_input_rule | 仅在服务角色可独立确认、外购范围可核实且不重复计入预订产品或资源池时，单列外购中介活动。撮合与承运无法分离时应审查适用性。 |
| upstream_dataset_requirement | 按功能、计量口径、地点、期间和边界匹配中介方用电、托管处理、支付及其他可归属外购活动。 |
| disclosure | 披露合同条款及法律主体和实际运营角色、服务等级、实物收件及报酬证据、批组截止点、供应商与场址边界、分配依据和重要缺口。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| verify_roles | 服务与承运商 | 核实安排交易、取得撮合费或佣金、以及实际提供承运服务的各方。核对具日期的预订条款和实际流程，包含承运商选择方式、销售何方商业产品，以及中介在提供该服务时是否曾保管实物。排除承运商自有预订、纯结账系统托管以及由表面中介作为主责方销售并外包的实际承运。 | unsd-cpc-85640, packlink-terms, parcel2go-fy2020, parcel2go-fy2025, rrym-shipping-2020 |
| prove_intake | 预订交付与承运开始 | 纳入撮合、订单交换、确认、面单或凭证签发、寄件人通知、核实承运商首次实物收件和中介对账及关联支持。匹配实际承运商揽收扫描、承运网络收件扫描，或明确证实该包裹已实际接收且由承运商认可的交接回执。面单、排定揽收、电子预报或无法对应运单的投放事件均不能代替实物收件证据。清单不纳入实物接收操作、寄件人出行与打印、包裹包装、分拣、车辆、干线运输、最终投递和退件运输。 | packlink-terms, parcel2go-dpd-tracking, parcel2go-tracking |
| isolate_remuneration | 付款与索赔 | 单独核对有凭证的撮合费或承运商佣金，并确认付款方和确认条件。分别记录实际承运费、适用税费、平台商品销售款、退款、拒付、附加费和赔偿。纳入截止前中介本方的相关行政工作。资金划转用于财务取证，清单用量按实际处理活动计量。公开面单报价或报价间差额不能证明该笔中介报酬。 | broads-expenses-2019, tc-trust-2020, ebay-packlink-2019, parcel2go-fy2025, packlink-terms |
| screen_resources | 可归属运营及上游投入 | 当活动实际发生时，覆盖可归属的办公用电、预订托管计算和范围内的外购支付处理。筛查共享场所能源和用水、持有的 IT 设备及其退役、单独采购的数据存储与网络传输、中介印制材料及其废物、适用的直接排放。逐项识别和量化重要交换，并查验估算与供应商数据集的覆盖重叠。已计入外购服务的数据中心用电、冷却或网络投入不得重复计入。 | parcel2go-fy2020, ghg-product-standard |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| arrange_parcel_booking | 安排并核对一笔独立快递预订 | required | 在线撮合由独立承运商承运，具备关联的文件签发及经验证实物收件，已对账且取得正额报酬 | 撮合、预订、核实、结案及关联支持 | 1 件 |

### 过程：安排并核对一笔独立快递预订（`arrange_parcel_booking`）

#### 输入

##### 产品流

###### 预订运营用电（`office_electricity`）

以核实的供电口径记录中介预订和支持场所实际取得的电力。共用设备和办公负荷按匹配的实测功率与时间分配，或使用经论证的物理驱动因素。

- 选定流：低压办公用电
- 流属性/单位：能量 / kWh
- 数量规则：可归属的办公用电 kWh 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_power`
- 来源：`ghg-product-standard`

###### 预订的托管计算（`booking_compute`）

当实际供应商以 vCPU-hour 计量或计费时，记录虚拟处理器服务。区分配置小时数和实际使用处理器小时数。实际采用其他计算产品或单位时，使用经核实的供应商单位及匹配的上游交换，并披露覆盖变更。

- 选定流：托管虚拟处理器服务
- 流属性/单位：虚拟处理器时间 / vCPU-hour
- 数量规则：同一核实口径的可归属托管处理器小时数除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_compute`
- 来源：`parcel2go-fy2020`、`ghg-product-standard`

###### 外购预订付款扣款处理（`booking_capture`）

仅对经核实并符合所声明供应商口径的事件建模外购支付扣款处理服务。可归属且合并承运费与中介费的一次扣款只计一次。其他重要支付处理服务按各自报告的活动单列，完整覆盖范围内已确认和未成功的工作。

- 选定流：外部支付扣款处理服务
- 流属性/单位：处理事件数量 / 件
- 数量规则：可归属且去重的扣款处理事件数除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_capture`
- 来源：`packlink-terms`、`ghg-product-standard`

###### 外购预订付款退款处理（`booking_refund`）

实际单独供应的退款处理与其他支付处理覆盖可区分时，对该处理服务建模。将退款事件与原业务匹配，包括作废预订或费用更正的事件。披露任何已包含在扣款组合服务中的供应覆盖。

- 选定流：外部支付退款处理服务
- 流属性/单位：处理事件数量 / 件
- 数量规则：可归属且去重的独立覆盖退款处理事件数除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_refund`
- 来源：`packlink-terms`、`ghg-product-standard`

#### 输出

##### 产品流

###### 独立安排且已对账的包裹预订（`reconciled_parcel_booking`）

使用匹配的合格预订、文件签发、实物接收和撮合费或佣金结算记录。此预订是中介产出，不受承运距离及其后运输事件影响，每笔计一件。

- 选定流：已对账的境内单件快递包裹独立在线预订服务
- 流属性/单位：物品数量 / 件
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_bookings`
- 来源：`packlink-terms`、`parcel2go-dpd-tracking`、`parcel2go-fy2025`

## 7. 分配与联产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| attribute_work | 直接与共用工作量 | 尽可能直接归属已计量资源。共用办公负荷按实测设备功率与运行时间分配，也可用已证实资源强度相近的实测任务时间。按能驱动供应商实测单位的匹配计数分配共享托管用量。用有凭证的因果因素分配可归属的开发、空闲容量与支持，核对各资源池内的合格工作、其他产品和未解决的剩余量。 | ghg-product-standard |
| count_once | 取消、更换与更正订单 | 核实首次实物收件并完成报酬对账后，每笔合格原预订计一次。收件前取消、未使用或失效面单、未对账异常或中介报酬全部冲销均不产生合格产出。将补发面单、收件前更换承运商与重复记录归到同一原订单。新增计数须有独立合格实物接收、预订和已获报酬。核实收件后的承运失败或承运费退款，只有在中介仍取得合格报酬且该单已结案时才可保留计数，并须另行披露。 | packlink-terms, parcel2go-tracking, parcel2go-fy2025 |
| retain_attempt_work | 失败尝试和非预订工作 | 已计量的重试、失败和取消工作可归入合格渠道或工作量池时，即使没有可计数的预订，也须分摊资源。分别归集承运商直销、无关平台业务、广告和其他服务工作。记录分配依据，以及放弃搜索、未分派工作及待机负荷归属的敏感性。N 等于零时不能归一化合格产出。 | packlink-terms, ghg-product-standard |
| keep_money_separate | 物理分配口径 | 优先用可分别计量的子过程及有因果关系的工作量驱动因素。没有独立物理证据时，不以包裹总价、撮合费、佣金、零售价值或包裹重量作为预订活动驱动因素。无法分配的重要资源池应记录为未解决缺口。 | parcel2go-fy2025, ghg-product-standard |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_bookings | arrange_parcel_booking | 产出与商业结案 | 合同、预订、面单签发、追踪和结算记录 | 具日期条款、角色、脱敏预订和包裹键、起讫点、包裹件数、服务等级、接收方式、签发时间与可取得凭证、承运商接收标识和状态、各项收费、撮合费或佣金、币种、付款方、结算及退款和更换标识 | 按原订单与承运运单标识将预订和文件签发记录与承运商掌握的实物接收记录及对账凭证相连。核实影响报酬取得的任何后续条件，并逐笔追踪异常。 | 件 | 每笔预订及关联事件 | 按首次签发划定批组和有依据的结案截止时间 | 实际预订及结算渠道与关联承运商记录 | 每参考流 | 按时间排序且已去重的关联事件、具日期角色条款及已对账的报酬证据 |
| cp_work | arrange_parcel_booking | 共用及失败作业 | 工作量、活动和运行日志 | 场所或账户、活动、渠道、事件状态、运行周期、实测时长或计数、订单或资源池键 | 将各任务和未成功的作业归到适当渠道及批组，再核对资源池、空闲作业及未归属剩余量。 | min | 每项任务或有记录的代表性测量周期 | 预订批组及可归属的后续结案工作 | 预订系统、办公室和支持场所 | 每参考流 | 因果驱动因素定义、观测覆盖及独立交叉检查 |
| cp_power | arrange_parcel_booking | 办公用电 | 电表、账单和设备日志 | 场址、计量边界、供电电压、运行状态、功率、记录时长和期间用电 | 按范围及时间窗核对计量用电，结合 cp_work 与观测到的物理用量分配共享负荷。 | kWh | 各计量或计费区间 | 可归属给批组活动的区间 | 中介实际办公场所及设备 | 每参考流 | 供电及计量凭证和观测运行时段 |
| cp_compute | arrange_parcel_booking | 托管计算 | 供应商用量导出及工作量日志 | 供应商、服务、区域、账户、工作量标签、实例、处理器口径、时间和用量 | 将资源用量导出匹配到合格工作量，或将分配用量与共享服务总量核对。说明是配置还是实际使用的时长，并筛查组合覆盖。 | vCPU-hour | 每供应商区间 | 可归属给批组活动和结案工作的区间 | 实际相关账户和托管区域 | 每参考流 | 匹配的资源身份、处理器口径及账单或用量记录 |
| cp_capture | arrange_parcel_booking | 外购扣款服务 | 处理商用量及交易记录 | 脱敏扣款与原订单键、处理商、渠道、扣款状态、计费口径及时间 | 将处理商扣款活动与合格渠道及可归属工作关联，对同一事件去重并核对组合服务范围。 | 件 | 每个实际扣款事件 | 截止日前归属批组的作业 | 签约中介与支付处理商 | 每参考流 | 已核对的处理用量和事件范围，扣款处理无重复 |
| cp_refund | arrange_parcel_booking | 外购退款服务 | 处理商用量及退款记录 | 脱敏退款事件键及原扣款和订单键、状态、时间、供应商边界 | 将退款工作联至受影响订单和处理商事件。单独覆盖的活动应与扣款组合服务区分。 | 件 | 每个实际退款事件 | 截止日前归属批组的作业 | 签约中介与支付处理商 | 每参考流 | 独立的处理商事件及不重叠证据 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_eligible | reconciled_parcel_booking | 连接合同、预订、实物接收和报酬记录后，按不同合格原预订的数量计算 N。应用 count_once 并确定所披露截止点的最终状态。 | cp_bookings | 合格计数 N | unsd-cpc-85640, packlink-terms, parcel2go-tracking, parcel2go-fy2025 |
| normalize_power | office_electricity | 将批组直接归属及按物理依据分配的 kWh 除以 N。 | cp_power, cp_work, N | 每笔对账预订的 kWh | ghg-product-standard |
| normalize_compute | booking_compute | 按同一匹配的供应商口径，将可归属的批组处理器小时数除以 N。 | cp_compute, cp_work, N | 适用时每笔对账预订的 vCPU-hour | ghg-product-standard |
| normalize_capture | booking_capture | 按经核实的供应商口径，将可归属且去重的扣款事件数除以 N。 | cp_capture, cp_bookings, N | 每笔对账预订的扣款处理事件数 | ghg-product-standard |
| normalize_refund | booking_refund | 将可归属、独立覆盖且去重的退款处理事件数除以 N。 | cp_refund, cp_bookings, N | 每笔对账预订的退款处理事件数 | ghg-product-standard |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_join | 合格预订及已核实报酬 | 保持订单、签发、承运商实物接收和财务结案记录的关联。供应商营销材料、通用资费及合并付款流水不能证明具体预订已结案。研究受控记录保存精确匹配键，公开证据仅用脱敏及不可用于发货的凭证。 | 具日期的条款、关联及脱敏的订单记录、承运商控制的事件数据及结算单 |
| dq_period | 批组及异常 | 声明预订签发区间，并根据实际承运和结算窗口选定结案截止点。披露合格、被排除和尚未结案的数量与原因，并在下一次留痕的数据集修订中记录后续变更。资源覆盖应纳入可归属的未完成工作。 | 批组台账、状态及对账核查、截止点依据和变更日志 |
| dq_resources | 资源覆盖与交换身份 | 留存实际用量、数据完整性、口径、地理范围和不确定性。区分数据缺失与有凭证的未使用。未核实交换或未计量的重要活动应保留为缺口，直至完成匹配。历史资金记录不能作为定量清单、默认费用或活动量范围。 | 用量导出、计量、匹配的供应方或背景过程证据及资源池对账 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_scope | 角色与产品范围 | 核实单独取得报酬的在线中介、具名独立承运商、单件合格普通可追踪包裹和大不列颠境内两个端点。排除纯软件供应商、主责销售或承运商直售。 | unsd-cpc-85640, parcel2go-fy2020, parcel2go-fy2025, packlink-terms |
| validate_count | 预订、接收与结算关联 | 核实原预订、可取得的面单或其他所需文件、相关联的承运商实际收件、及已结算的撮合费或佣金。标记可能重复、冲销、没有依据或未结案的订单。仅有付款台账、生成面单或电子预报不能证明所需关联。 | broads-expenses-2019, tc-trust-2020, packlink-terms, parcel2go-dpd-tracking, parcel2go-tracking |
| validate_resources | 清单完整性 | 要求 N 大于零，范围及单位匹配，共用及未成功工作量分配可重现，承运和上游边界不重叠。定量使用前识别重要用量、交换身份或背景匹配方面的缺失。 | ghg-product-standard |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 合格交易、资源及供应商证据和适用审查能够支持时，可用作 secondary_dataset 或 background_dataset |
| downstream_use | 在单独纳入所需实际承运的兼容境内包裹系统中，单列已识别的独立预订服务投入 |
| allowed_use | 可比期间、渠道、服务等级、收件方式、地理范围及资源口径的一笔合格独立在线预订 |
| excluded_use | 承运或完整送达包裹的强度、CPC 3.0 85640 整类平均、包装强度、商品足迹和资金划转核算 |
| required_metadata | 适用角色及具日期条款、线路和包裹服务等级、接收方式及凭证、报酬及结算条件、批组截止点、场址、供应范围、共享驱动因素、单位和 N |
| required_quality_disclosure | 失败、冲销和未结案预订的比例与处理方式、收件后异常、缺失或未匹配交换、供应商和背景覆盖、不确定性及敏感性 |
| update_trigger | 法律或服务角色、结算或佣金条件、预订或面单技术、可接受的实物收件凭证、批组规则或重要资源供应商和驱动因素变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-85640 | official_guidance | [联合国统计司 CPC 3.0 注释，2025 年 6 月 30 日，第 453 页，85640](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=453) | 跨渠道的有偿邮政和快递中介范围及与提供所撮合实际快递服务的区别 |
| broads-expenses-2019 | dataset | [Broads Authority 采购卡支出，2019 年 6 月，PDF 第 1 页，审计编号 605659](https://www.broads-authority.gov.uk/__data/assets/pdf_file/0021/122754/Procurement-Card-Jun-19.pdf#page=1) | 涉及实际购买方、Parcel2Go 和具名承运商 DPD 的实付记录及交易和付款日期。无完整预订或实物交接记录。 |
| tc-trust-2020 | dataset | [The Tanya's Courage Trust 2019–20 年申报，Internet Delivery Expenses，PDF 第 340 页，编号 01646139 和 01862651](https://register-of-charities.charitycommission.gov.uk/en/charity-search?_uk_gov_ccew_onereg_charitydetails_web_portlet_CharityDetailsPortlet_objectiveId=A11108455&_uk_gov_ccew_onereg_charitydetails_web_portlet_CharityDetailsPortlet_priv_r_p_mvcRenderCommandName=%2Ffull-print&_uk_gov_ccew_onereg_charitydetails_web_portlet_CharityDetailsPortlet_priv_r_p_organisationNumber=4020674&p_p_cacheability=cacheLevelPage&p_p_id=uk_gov_ccew_onereg_charitydetails_web_portlet_CharityDetailsPortlet&p_p_lifecycle=2&p_p_mode=view&p_p_resource_id=%2Faccounts-resource&p_p_state=maximized#page=340) | 2019 年 12 月 2 日与 16 日通过 PayPal 实付给 Packlink eBay Delivery 的两条记录，含税总额分别为 6.80 与 7.56 英镑。未列所订承运商、实际接收、确切线路或独立报酬。 |
| ebay-packlink-2019 | literature | [eBay 英国卖家公告，2019 年 10 月 16 日起的 Packlink 费率](https://community.ebay.co.uk/forum/announcements-28/topic/ebay-delivery-by-packlink-rates-are-increasing-245/) | 同期可预订具名承运商经 Packlink 提供的面单及上门揽收或投放选项。公开报价不能确立具体订单或费用。 |
| packlink-terms | standard | [eBay Delivery Powered by Packlink 通用条款，第 3–5 和 10–14 节](https://support-ebay.packlink.com/hc/en-gb/articles/360004768420-eBay-Delivery-Powered-by-Packlink-Terms-and-Conditions) | 目前公开的中介角色、所选承运商及其适用条款、预订及包裹文件、付款、调整和取消。不能据此追认历史交易条款。 |
| rrym-shipping-2020 | literature | [Refugee Relief Ynys Môn 受托人报告，Fuel and shipping costs，PDF 第 4 页](https://register-of-charities.charitycommission.gov.uk/cy/charity-search?_uk_gov_ccew_onereg_charitydetails_web_portlet_CharityDetailsPortlet_objectiveId=A10121670&_uk_gov_ccew_onereg_charitydetails_web_portlet_CharityDetailsPortlet_priv_r_p_mvcRenderCommandName=%2Ffull-print&_uk_gov_ccew_onereg_charitydetails_web_portlet_CharityDetailsPortlet_priv_r_p_organisationNumber=5135301&p_p_cacheability=cacheLevelPage&p_p_id=uk_gov_ccew_onereg_charitydetails_web_portlet_CharityDetailsPortlet&p_p_lifecycle=2&p_p_mode=view&p_p_resource_id=%2Faccounts-resource&p_p_state=maximized#page=4) | 购买方记录使用两个中介网站选择独立承运商，并列明境内承运商。没有逐笔配对的境内订单或分列的用量。 |
| parcel2go-fy2020 | literature | [Parcel2Go.com Limited 截至 2020 年 3 月 31 日的年报，印刷页 1–2](https://find-and-update.company-information.service.gov.uk/company/02591405/filing-history/MzI4Nzg4NjE2OGFkaXF6a2N4/document#page=3) | 实际运营的英国境内快递比价和预订业务、不同渠道、承运商协议的影响及单列的客户服务和 IT 活动 |
| parcel2go-fy2025 | literature | [Parcel2Go.com Limited 截至 2025 年 3 月 31 日的年报，战略报告和附注 1 营业收入，印刷页 1 和 15](https://find-and-update.company-information.service.gov.uk/company/02591405/filing-history/MzQ5NTE2NjkzN2FkaXF6a2N4/document#page=3) | 部分承运协议下实际发生的仅确认佣金的代理业务，以及与主责业务营收确认的区别。未披露 2019 年代理费率或该笔具体合同。 |
| parcel2go-dpd-tracking | handbook | [Parcel2Go DPD 追踪说明，预订确认及包裹追踪](https://www.parcel2go.com/couriers/dpd/tracking) | 预订文件同时列中介预订号及承运专用追踪号，并说明独立运营的 DPD 网络 |
| parcel2go-tracking | handbook | [Parcel2Go 包裹追踪，追踪起始时间](https://www.parcel2go.com/tracking) | 实物揽收扫描或承运商场站首次扫描，区别于生成面单或预约揽收 |
| ghg-product-standard | standard | [世界资源研究所及世界可持续发展工商理事会《产品生命周期核算和报告标准》，2011 年，第 7–9 章](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 清单边界、采集与质量、过程分割及按物理依据归属 |
