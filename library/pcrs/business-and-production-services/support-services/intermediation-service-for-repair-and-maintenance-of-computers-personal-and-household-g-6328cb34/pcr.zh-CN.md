---
pcr_id: pcr.business-and-production-services.support-services.intermediation-service-for-repair-and-maintenance-of-computers-personal-and-household-g-6328cb34
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 乘用车上门制动维修的在线预约中介服务

## 1. 范围与适用性

本 PCR 适用于英国在线平台为私人乘用车安排更换制动盘和制动片，由独立上门维修商在客户所在地履行。消费者授权提交需求，并与独立维修商直接订立维修合同。平台提供匹配与预约服务，协调有关平台支持，并代表维修商处理预约付款。维修商收取维修费，并就已完成且已收款的预约向平台支付佣金。本 PCR 的范围窄于 CPC 3.0 子类 85850。该子类涵盖通过数字或非数字渠道为计算机、个人用品和家用物品、机动车和摩托车的维修保养提供有偿中介服务。［来源：`unsd-cpc3-intermediation` `clickmechanic-terms` `clickmechanic-commission`］

ClickMechanic 的 Milclaire Automotive 维修商页面收录了 2026 年 11 月 2 日的客户评价，记载一笔大众高尔夫预约。客户报告指定维修人员已到达并完成前后轴制动盘和制动片更换。ClickMechanic 声明仅付费客户可发表平台展示的评价。两处所载记录是同一客户陈述的重复展示，提供了服务接受方对真实平台预约及维修履行的证据。该材料无法核实车辆的私人用途、预约标识、该预约实际签署或接受的条款、单独佣金结算、退款历史或实物资源用量。公开条款和维修商常见问题说明商业模式。参与平台的维修商 Joe Gray 与 Brad Reynolds 在公开访谈中也证实曾通过该平台完成预约。这些较早组别不能核实本个案的具体工作、付款或佣金。计入该笔或其他预约之前，应查验实际记录以确认符合条件。［来源：`clickmechanic-milclaire` `clickmechanic-reviews` `clickmechanic-terms` `clickmechanic-commission` `pmm-clickmechanic-mechanics`］

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-service-for-repair-and-maintenance-of-computers-personal-and-household-g-6328cb34 |
| classification_refs | CPC 3.0 85850，较窄范围 |
| covered_products | 为英国私人乘用车提供一次已完成的上门制动盘和制动片更换预约的佣金制在线中介，可覆盖单轴或双轴 |
| excluded_products | 由平台作为主责方销售的维修、直接向维修商预约、到店维修或救援拖运、独立诊断及车辆检测（包括英国 MOT 年检）、零部件销售、其他维修类别、车队及商用车、摩托车和其他物品 |
| representative_product | 通过在线安排独立上门维修商在客户所在地更换乘用车制动盘和制动片的一次英国消费者预约 |
| production_route | 接收已授权需求、匹配独立维修商、确认和协调预约、核实履行、核对维修付款及平台佣金 |
| market_state | 已交付的在线中介服务，具有一笔独立维修履行、对应付款及已核对结清的平台佣金 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为英国私人乘用车上门更换制动盘和制动片交付在线预约中介服务 |
| How much | 一辆车与一个独立签约上门维修商的一次合格预约，同一预约可含合格的双轴维修项目 |
| How well | 以同一预约键关联消费者授权的需求、已披露的独立维修商、接受的维修范围、履行证据、终态付款与应得平台佣金。已知冲回事项须在计数前解决。以上标准用于证明中介交付及商务结项。 |
| How long or cycle | 从已关联个案的报价和授权需求开始，经过匹配与履行确认，直至财务核对，纳入截至声明结项日有据可查的平台支持与调整 |
| reference_flow_link | `completed_booking` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的乘用车上门制动维修预约在线中介服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 假名化的预约、申请人及维修商关联, 英国市场及私人乘用车用途, 在客户所在地上门履行, 维修类别及车轴范围, 授权、接受及完成记录与日期, 佣金角色、付款关联及费用核对状态, 取消、调整及支持截止日期, 清单地点、期间及供应商覆盖范围 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `booking_count` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 采用 cp_booking 核实实际匹配、完成与佣金核对后，计一次合格预约。车轴、维修项目、约定到访、付款与向维修商拨款均不单独计作产出。 |
| `metered_electricity` | grid_electricity | 能量 | kWh | 保留计量的有功电量，将记录的瓦时除以 1,000。峰值功率及设备额定功率不适用该换算。分配前核对终端与场址电表。 |
| `linked_service_unit` | hosted_application, hosted_database, sms_delivery, email_delivery, voice_connection, payment_processing | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 将一个供应商清单项声明为该数据集指定的服务时段或计量用量组合，按实际单位定义将兼容的活动量换算为声明清单项的份额。按原记录单位保留供应商运行时长、存储、消息、通话时长或交易活动数据。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已关联个案的报价或已获消费者授权的英国私人乘用车上门制动盘与制动片更换需求，且具备独立维修合同与成功后收取平台佣金的条款 |
| starting_condition_role | foreground_start |
| product_classification_scope | 已收佣金且独立履行的英国乘用车上门制动盘和制动片更换预约的在线匹配、协调、支持与结项 |
| recursive_input_rule | 将既有的维修商名录与维修参考数据视为起始信息。具有重大影响时，归属当期名录维护、托管和信息使用，核对各外购服务边界，以免重复纳入既往预约或重叠的供应商清单。 |
| upstream_dataset_requirement | 对平台用电、终端设备生产以及适用的外购托管、通信及支付处理匹配实际技术、期间和地理范围。只有当所采用供应商清单未覆盖时，才按供应商范围及记录单位另行归属具有重大影响的网络、数据中心或设备使用。 |
| disclosure | 记录个案或已结项组别、商业角色、覆盖阶段、设备和供应商所在地区、各外购服务边界、所用资源驱动量、共用及失败活动、支持截止时间和未解决缺口。 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `boundary_match_and_support` | 纳入有记录的报价处理、获准匹配、通知、状态和预约管理、必要的平台关联通信和支持，以及就该预约开展且具重大影响的供应商工作。标记各参与方角色。纳入与个案相关的重复消息、失败推送、改期和重新分派。对于共用名录或需求受理资源，在分配池中保留使用该资源的全部工作。 | `clickmechanic-terms` `clickmechanic-booking-stages` `heroku-clickmechanic` `talkdesk-clickmechanic` `ghgp-product-standard` |
| `boundary_repair_exclusion` | 将子类 87141 的机动车维修及独立维修商的零部件、工具、维修能耗、上门维修行程、运输和维修废物排除在中介清单之外。排除客户为维修而出行、车辆日常使用、修后车况、保修维修及避免的行程或更换。中介方以主责方身份承担维修义务的合同超出本范围。维修商的工作证据仅用于核实预约履行。 | `unsd-cpc3-intermediation` `clickmechanic-terms` |
| `boundary_commercial_close` | 跟踪预约至独立维修商完成履行，核对对应维修付款、已拨款或有记录的结算以及最终应得的佣金。纳入截至声明截止时间实际完成的预约结算平台活动及有记录的调整或调解。披露后续冲回并更新受影响的清单及计数。无法核对履行或费用时，将暂停或有争议的预约保留为待定。未履行、取消、仅产生收费或佣金全额冲回而已结项的预约，其合格产出为零。已结清的部分抵扣若仍有应得佣金，产出不增加。不得从付款推定保修届满或维修结果成功。 | `clickmechanic-terms` `clickmechanic-booking-stages` `clickmechanic-commission` `clickmechanic-booking-policies` |
| `boundary_failed_work` | 与所选成功预约有关的重复或失败尝试只归属一次。构建代表性已结项组别时，将同类已结项失败预约计入分子，合格产出为零。待定或无关预约排除在该组别之外，但其用量仍保留在共用池分母中。 | `clickmechanic-booking-policies` `ghgp-product-standard` |

## 6. 过程清单结构

采用一个前景过程，分别标记报价和匹配、协调和支持、预约与费用核对等阶段。所选产品输出为中介服务。外购云服务、通信和支付运营所用的资源通过匹配的供应商清单计入。报价、通话日志及支付事件用于举证或作为工作量驱动因素。将佣金、退款、税费和维修商拨款记入商务账簿。对于实际发现的其他重大交换，例如办公用纸、独立网络接入服务、用水或报废设备，为每项另列一个原子流清单行。核实实物来源、供应商覆盖和实际用量，或者报告缺口。直接基本流需有实际排放及受纳环境的证据。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| booking_intermediation | 匹配、协调并核对已收佣金的制动维修预约 | required | 已授权的英国私人乘用车需求、独立上门履行及已结项佣金预约 | foreground_production | 每参考流 |

### 过程：匹配、协调并核对已收佣金的制动维修预约（`booking_intermediation`）

#### 输入

##### 产品流

###### 平台工作场所的计量用电（`grid_electricity`）

区分工作时段的终端读数与场址电表覆盖范围，仅归属与预约有关的平台及必要参与活动用电。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：来自 cp_electricity 的每参考流计量归属电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity`
- 来源：`ghgp-product-standard`

###### 笔记本电脑生产份额（`laptop_share`）

实际用于范围内工作的笔记本电脑如具重大影响，采用有据可查的设备生产清单。运行用电计入电力投入。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：来自 cp_assets 的每参考流笔记本电脑生产份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ghgp-product-standard`

###### 移动电话终端生产份额（`handset_share`）

移动电话终端的生产清单仅归属有证据的预约与支持用途。区分维修工作用途及已计入供应商清单的终端。

- 选定流：移动电话终端
- 流属性/单位：物品数量 / Item(s)
- 数量规则：来自 cp_assets 的每参考流移动电话终端生产份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`talkdesk-clickmechanic` `ghgp-product-standard`

###### 平台应用托管（`hosted_application`）

关联报价、匹配、预约和收据流程有证据的应用运行。记录运行时长与负载，包括生产队列及处于清单覆盖范围的分配后空闲容量。

- 选定流：托管应用运行服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：来自 cp_digital 的每参考流应用托管清单项份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：`heroku-clickmechanic` `ghgp-product-standard`

###### 托管数据库（`hosted_database`）

应用托管清单未覆盖数据库托管时，单独纳入。将运行、存储、备份和副本与实际数据库供应商清单核对。

- 选定流：托管数据库服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：来自 cp_digital 的每参考流托管数据库清单项份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：`heroku-clickmechanic` `ghgp-product-standard`

###### 预约短信递送（`sms_delivery`）

平台实际使用供应商单独覆盖的短信递送服务时予以纳入。将重试事件与供应商记录及合同边界核对。

- 选定流：短信递送服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：来自 cp_communications 的每参考流短信服务清单项份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_communications`
- 来源：`heroku-clickmechanic` `ghgp-product-standard`

###### 预约邮件递送（`email_delivery`）

纳入单独覆盖的电子邮件递送，例如预约确认和收据邮件。排除已在托管或通信清单中覆盖的部分。

- 选定流：事务性电子邮件递送服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：来自 cp_communications 的每参考流电子邮件服务清单项份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_communications`
- 来源：`clickmechanic-booking-stages` `heroku-clickmechanic` `ghgp-product-standard`

###### 预约支持通话（`voice_connection`）

用实际预约协调或支持通话时长归属独立语音服务。排除维修方独立进行的维修沟通，并避免重复纳入其他供应商已覆盖的部分。

- 选定流：语音通话服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：来自 cp_communications 的每参考流语音服务清单项份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_communications`
- 来源：`clickmechanic-booking-stages` `talkdesk-clickmechanic` `ghgp-product-standard`

###### 预约款项处理（`payment_processing`）

关联授权、处理、结算和任何可归属的冲回事件的计量供应商工作量。区分平台协调、支付处理商运营以及转移的款额。

- 选定流：电子支付处理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：来自 cp_payment 的每参考流支付处理清单项份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_payment`
- 来源：`clickmechanic-terms` `clickmechanic-commission` `ghgp-product-standard`


#### 输出

##### 产品流

###### 已完成并已核对的预约中介（`completed_booking`）

cp_booking 将独立维修履行、客户付款及佣金核对关联至同一授权预约后，计入一个产出。

- 选定流：已完成的乘用车上门制动维修预约在线中介服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_booking`
- 来源：`unsd-cpc3-intermediation` `clickmechanic-terms` `clickmechanic-commission` `clickmechanic-milclaire`
- 数量范围：确切合格参考流数量
  - 范围角色：`allowed_range`
  - 下限：1
  - 上限：1
  - 单位：Item(s)
  - 基准：每参考流
  - 基准类型：`reference_flow`
  - 证据类型：`method_formula`
  - 来源：`clickmechanic-terms` `clickmechanic-commission`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `allocate_direct_first` | 按预约阶段、供应商与计量时段进行细分，优先归属直接记录的交换。归属同一预约相关的成功与未成功工作。维修履行、付款金额以及单独销售的广告等独立产出排除在预约分子之外，共用清单的资源仍须分配。 | `unsd-cpc3-intermediation` `ghgp-product-standard` |
| `allocate_shared_use` | 依据计量或有据证明的因果驱动量分配剩余资源，采用单位、期间、地理及边界一致的正值池总量。仅在代表计量需求时，用已计量的用电活动或工作位有效工时分配电力。设备生产采用生命周期用量，数字服务采用可追溯的供应商工作量，如计量计算量、有据的存储用量或分渠道事件及时长。纳入共用池全部使用者，包括其他服务、未结工作及失败工作。核对各份额，单独报告未归属数量和驱动量选择造成的重大敏感性。 | `heroku-clickmechanic` `talkdesk-clickmechanic` `ghgp-product-standard` |
| `allocate_no_double_count` | 在每类边界内，电力、设备、设施和网络只计一次，包括供应商清单已纳入的底层资源。即使有多个维修项目、通知或结算，同一关联预约仅计一个合格参考产出。不得用佣金、维修价格、零部件费用、维修商所得或退款代替实物资源用量。 | `clickmechanic-terms` `clickmechanic-commission` `ghgp-product-standard` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_booking | booking_intermediation | completed_booking | 预约、接受、完成与费用记录 | 假名化预约与参与方键、私人乘用车及维修范围、地点类别、适用条款、日期及接受预约的维修商、关联修订、收据、付款、向维修商拨款或结算核对、佣金和冲回状态 | 通过受控的假名化关联匹配预约历史，由收据或客户确认佐证的独立维修商履行记录，以及处理商和平台对账记录。保留结算及支持截止时间。 | Item(s) | 每笔预约及重大事件 | 初始个案报价至声明结项 | 英国消费者预约及相应平台和维修商记录 | 每参考流 | 已关联的条款及活动证据、独立维修履行及匹配的最终佣金 |
| cp_electricity | booking_intermediation | grid_electricity | 终端与场址用电记录 | 计量的 kWh 或 Wh、场址、期间、设备负载、相关容量、预约活动及池驱动量总量、电表重叠 | 记录实际读数，核对电表上下级关系，然后归属专用负荷与有据的剩余负荷份额。 | kWh | 每个实际供电及工作时段 | 预约流程和纳入的结项活动 | 实际办公地点或终端所在地点 | 每参考流 | 电表、日期、地理范围、核对记录及驱动量出处 |
| cp_assets | booking_intermediation | laptop_share, handset_share | 设备与使用记录 | 实际设备、生产清单范围、使用寿命证据、使用时长与预约相关用量、匹配的设备总用量、供应商覆盖 | 将实物设备与明确的上游产品清单匹配，并利用有记录的使用情况归属生产份额。 | Item(s) | 每台重要设备及使用时段 | 已记录的预约活动及设备寿命或已核对的期间 | 平台和必要终端设备 | 每参考流 | 资产依据、设备用途、寿命假设证据和覆盖检查 |
| cp_digital | booking_intermediation | hosted_application, hosted_database | 托管工作量及清单边界 | 供应商、工作阶段、资源类型、租户、期间、区域、运行时间、存储、计量负荷、兼容工作量总量及所选服务单位 | 将活动日志关联至匹配的供应商运营，分配共用工作量，核对应用、数据库和网络清单重叠。 | Item(s) | 每项服务及供应商活动时段 | 平台各有据阶段 | 已观测的实际托管区域和合同范围 | 每参考流 | 供应商服务单位及过程覆盖、资源日志与工作量总量 |
| cp_communications | booking_intermediation | sms_delivery, email_delivery, voice_connection | 消息与电话用量及供应商记录 | 关联事件、目的、渠道、报告的递送或重试、适用时长、供应商及范围、时段与区域、工作量及总量 | 将通知或通话与预约匹配，并按渠道核对各供应商清单。每种供应商服务保留单独的单位定义。 | Item(s) | 每个事件及供应商报告时段 | 需求受理、支持和结项 | 实际涉及的服务商与终端 | 每参考流 | 平台事件日志、供应商范围及活动核对 |
| cp_payment | booking_intermediation | payment_processing | 处理活动和供应商清单记录 | 假名化事件、预约关联、角色、授权、扣款、结算、调整、适用的重试、计量工作量、活动总量、期间、区域及单位 | 匹配每项范围内的处理事件和供应商资源范围，分别核对重复事件凭证、覆盖和款额。 | Item(s) | 每个事件及供应商时段 | 从授权至有记录的核对和调整截止时间 | 实际支付处理商与预约平台集成环节 | 每参考流 | 已审计的平台与供应商日志、供应商单位和覆盖 |

### 计算规则

| rule_id | 适用对象 | 规则 | inputs | output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_closed_bookings` | completed_booking | 计数满足所有履行、付款和佣金检查的唯一预约键。多笔收费及部分调整仍最多保留一个合格结果。已结项的失败或全额冲回个案贡献零项。 | cp_booking | 合格预约件数，Item(s) | `clickmechanic-terms` `clickmechanic-commission` |
| `attribute_electricity` | grid_electricity | 汇总彼此无重叠的实测量，按预约在同一时段的核实驱动份额归属各时段的剩余计量用电。以 Wh 为单位的数量除以 1,000 后以 kWh 报告。 | cp_electricity | 每参考流归属电量（kWh） | `ghgp-product-standard` |
| `attribute_assets_and_suppliers` | laptop_share, handset_share, hosted_application, hosted_database, sms_delivery, email_delivery, voice_connection, payment_processing | 将各明确定义的设备生产或供应商清单数量乘以本预约兼容的计量活动量除以匹配的正值活动总量。可完全归属的专用清单项无需分摊。汇总前核对覆盖重叠。 | cp_assets, cp_digital, cp_communications, cp_payment | 每参考流归属设备生产或供应商清单（Item(s)） | `ghgp-product-standard` |
| `normalize_booking_inventory` | all inventory rows | 单个个案采用归属于其一个合格产出的交换。代表性已结项组别须汇总全部同类已结项预约的各项归属交换，包括产出为零的失败个案，再除以合格预约的正值件数。对前序阶段与结项只核对计入一次。 | cp_booking, 归属交换量 | 每参考流交换量 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | 适用对象 | requirement | evidence |
| --- | --- | --- | --- |
| `quality_delivered_service` | completed_booking | 核实独立合同角色，以及一笔已获授权、完成并核对的预约。公开案例、客户评分、电子邮件提醒、授权预留或供应商合计均不能证明全部合格事实。 | 实际条款、cp_booking 记录链和经确认的核对结果 |
| `quality_physical_coverage` | all inventory rows | 披露期间、地理范围、计量、供应商覆盖、背景匹配、分配和技术层间的去重。区分有证据的未发生与缺失数据，保留未解决的重大用量、原生交换标识及经验区间。不得将允许的参考计数用作实物资源经验范围。 | 电表、资产与工作量记录、供应商边界说明和归属账簿 |
| `quality_private_records` | all inventory rows | 仅公开假名化证据引用与汇总活动数据，联系方式、准确维修地址、车牌和付款明细由授权保管方保存。 | 受控来源登记及可复核的引用关联 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_route_and_roles` | 要求获授权的英国私人乘用车上门制动盘与制动片更换经在线中介匹配，并与独立维修商另行订立合同。拒绝范围之外的车辆、工作、履行方式或中介作为维修主责方的安排。 | `unsd-cpc3-intermediation` `clickmechanic-terms` `clickmechanic-milclaire` |
| `validate_count_and_settlement` | 匹配获授权预约、独立履行、付款和应得佣金后，每个合格参考流须恰好为关联至 completed_booking 的 1 件。区分改期、匹配失败、修订、取消或重复预约、部分抵扣与全额冲回。争议未解决或核对未完成的预约不得计入。 | `clickmechanic-terms` `clickmechanic-commission` `clickmechanic-booking-policies` |
| `validate_normalization` | 检查各独立交换的计量单位、证据、过程阶段和供应商覆盖。拒绝重复供应、非正值或不匹配的分母、货币计量及无证据的零值。要求为各项重大不确定性提供证据或如实披露不完整，并确认将维修与车辆影响保留在中介清单之外。 | `clickmechanic-terms` `ghgp-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 独立履行的乘用车上门制动维修预约中介服务的生命周期清单 |
| downstream_use | 在相匹配的英国乘用车上门制动维修场景中，将所购平台服务作为独立投入或活动建模 |
| allowed_use | 一笔经核对的合格预约，或按每一核实合格预约归一化的代表性已结项组别 |
| excluded_use | 制动维修或零部件清单、安全或质量评价、车队或其他物品、避免维修声明、或根据佣金或维修价格估算的足迹 |
| required_metadata | 预约限定信息、个案或组别基准、日期及截止时间、角色与履行证据、费用核对、活动地点及期间、供应商与分配边界 |
| required_quality_disclosure | 纳入缺失或估计的用量、供应商或原生交换缺口、失败个案处理方式、覆盖及不确定性，以及履行后的支持范围 |
| update_trigger | 维修范围、维修商角色、平台匹配、佣金或结项条款、地理范围、供应商技术或分配依据有重大变化时修订 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-intermediation | official_guidance | 联合国统计司，《CPC 3.0 解释性说明》，2025 年 6 月 30 日，PDF 第 457 页，子类 85850。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=457 及 PDF 第 467 页子类 87141。 | 单独客户与服务商的有偿撮合、服务渠道与报酬，以及与机动车维修活动的区别。 |
| clickmechanic-terms | standard | ClickMechanic，《汽车服务条款与条件》，2025 年 12 月 3 日更新，第 1、3 至 6、19 节。https://www.clickmechanic.com/terms | 平台和维修商独立合同、授权、履行、收款、保修和平台投诉。仅提供一般合同条款。 |
| clickmechanic-booking-stages | handbook | ClickMechanic 支持中心，第 49 号文章，提交预约、分派维修商和预约完成三阶段。https://www.clickmechanic.com/help/articles/49/what-happens-after-a-booking-has-been-confirmed | 平台活动与完成收据，区别于维修商的零部件采购与履行。不提供单次预约工作量或时间的默认值。 |
| clickmechanic-commission | handbook | ClickMechanic 维修商支持中心，第 117 号文章，按使用付费的佣金段落。https://www.clickmechanic.com/help/articles/117/does-it-cost-anything-to-join-the-network-as-a-mechanic | 须接受预约、完成并已向维修商付款才符合计费条件。费率可能不同。条款无法证明个案的实际核对结果。 |
| clickmechanic-booking-policies | standard | ClickMechanic，《汽车服务预约政策》，额外工作、改期、取消、强制取消及更改各节。https://www.clickmechanic.com/terms/booking-policies | 区分已付款工作、失败工作、变更，以及取消或改期收费。不采用一般收费额度或时限。 |
| clickmechanic-milclaire | literature | ClickMechanic，Milclaire Automotive 维修商页面，2026 年 11 月 2 日的大众高尔夫客户条目，列有前后轴制动盘和制动片项目。https://www.clickmechanic.com/mechanics/8340/milclaire-automotive | 客户亲历证据，表明平台预约和独立维修商履行。资源、账户用途和商务结项仍待核实。 |
| clickmechanic-reviews | literature | ClickMechanic，客户评价页开头的付费客户条件及 Milclaire Automotive 2026 年 11 月 2 日对应条目，观察时为第 69 页。https://www.clickmechanic.com/reviews 和 https://www.clickmechanic.com/reviews?page=69 | 平台对评价资格的说明以及同一客户陈述的重复展示。评价位置会变化。 |
| pmm-clickmechanic-mechanics | literature | Professional Motor Mechanic，《在线汽车维修预约平台的益处》，2021 年 7 月 7 日，Alite Motor Services 的 Joe Gray 和 Brad Reynolds 的参与者陈述。https://pmmonline.co.uk/article/the-benefits-of-online-car-repair-booking-platforms/ | 历史证据说明独立维修商确曾完成平台预约。不能推定个案的具体工作类别、付款方、对账或实物清单。 |
| heroku-clickmechanic | literature | Heroku，ClickMechanic 客户案例的报价、需求及 Heroku 平台内部应用各节。https://www.heroku.com/customers/clickmechanic/ | 历史上实际使用的托管、数据库、通知及工作量变化。无单笔预约的托管、能耗或数量证据。 |
| talkdesk-clickmechanic | literature | Talkdesk，ClickMechanic 客户案例，PDF 第 2 至 3 页，Choosing the right make and model 与 Shifting into high gear。https://prd-cdn-talkdesk.talkdesk.com/talkdesk_com/2018/09/28152808/customer-story-clickmechanic.pdf#page=2 | 实际发生的历史必要支持通话、指标和支持工作流程。无现行预约层面的设备或负荷证据。 |
| ghgp-product-standard | standard | 世界资源研究所和世界可持续发展工商理事会，《产品生命周期核算和报告标准》，第 6 至 9 章。https://ghgprotocol.org/product-standard | 清单边界、数据证据、细分与分配。无预约专用的默认用量或范围。 |
