---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.other-gambling-and-betting-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 柜台终端纸质开奖型彩票销售服务

## 1. 范围与适用性

适用于有许可的实体零售点，经有人值守的零售终端受理一次付费单注、参加一期预定开奖，向彩票中心系统登记，并将一张匹配的纸票实际交给顾客。覆盖柜台销售及其可归属的中心登记支持。CPC 96929 纳入彩票销售服务。本 PCR 覆盖单注单期纸质路线。排除多注或多期组合、远程或应用及无人自助购买、即开票、博彩机、开奖执行、兑奖和无关零售。

宾夕法尼亚州规定区分有许可实体网点的终端、中心记录、彩票一注及能承载一注或多注的纸票。州彩票机构记载 Brookville 零售商确实售出一张 Treasure Hunt 开奖型彩票。该实例佐证实体销售渠道，其未载有单注配置及下文所需的逐笔交付、纸张或电力记录。（unsd-retail-lottery、pa-terminal-definitions、pa-ticket-purchase、pa-brookville-retail-case）

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.other-gambling-and-betting-services |
| classification_refs | CPC 3.0 `96929` 其他博彩与投注服务（范围较窄）。 |
| covered_products | 持牌值守零售点完成单注、单期的付费彩票开奖型销售并交付匹配纸票。 |
| excluded_products | 顾客线上购买、无人值守终端、多注或多期票、即开式彩票、单独印刷、开奖运营及兑奖。 |
| representative_product | 一件在持牌柜台付费，由中心系统登记并以一张纸票交付的单注单期销售。 |
| production_route | 受理申请及付款，确认中心登记，印制匹配纸票，交给顾客并核对结清及印制异常。 |
| market_state | 已完成面向一期未来开奖的现场柜台交易和实体移交，具匹配有效中心登记。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一注付费参加一期开奖，经一张获授权且匹配的纸票交付的柜台销售服务。 |
| How much | 一件合格付费销售。在付款已确认、中心登记已接受及纸票实际交付已匹配后，每个资格只计一次。印制尝试和耗纸独立计量。 |
| How well | 核实合格场所及渠道、单注单期、针对计划开奖出票，且明晰可用信息与获准的中心资料及付费订单相符。记录偏差及授权处置。开奖结果、中奖状态与兑奖批准不用于销售关口判定。 |
| How long or cycle | 从归属终端和存货备勤及该申请开始，至确认付款、中心记录及实际纸票移交均对账。纳入为证明及核对该销售所需的归属班次结账及实物处理。 |
| reference_flow_link | `paid_draw_ticket_sale` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的单注单期纸质开奖型彩票付费柜台销售服务 |
| 参考流属性 | 件数（01846770-4cfe-4a25-8ad9-919d8d378345） |
| 参考单位组 | 件数单位组（5beb6eed-33a9-47b8-9ede-1dfe8f679159） |
| 参考单位 | 件 |
| 必需限定信息 | 辖区、声明彩票游戏开奖及研究期间; 持牌实体场所及值守渠道; 单注单期一张匹配纸票; 付款、中心接受状态和有据实体移交相互匹配; 设备及存货及印制技术; 观测异常与换票状态; 分摊与处理覆盖。 |

宾州实例中，终端出票后即便印错也不能撤销或作废。主管方可用当期游戏中的等值票替换有缺陷的彩票。将原始印制、中心已接受或未结状态、纸票移交和授权补救分别记录。换票本身不新增付费销售，即使使用另一个获准标识也相同。只有授权纠正实际交付同一有据付费单注单期资格，才可将原订单结清一次。不同游戏的补救不证明原资格已交付。真实独立另付款且通过完整关口的订单分开核算。（pa-ticket-purchase、pa-ticket-validity）

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_sale | 合格参考销售 | 件数 | 件 | 每次确认付费且纸票移交并匹配中心登记的单注单期销售计一件。印制动作、屏幕确认、票据记录、结算及纠正作为不同凭证流。 |
| m_ticket_paper | 票用存货及各废物类型 | 按交换区分质量或件数 | kg 或件 | 区分实测净可用存货和实际废料。由计数估算用纸质量时记录卷宽、实测逐票裁切长度或实测单件质量。净票基材不含卷芯，卷芯独立平衡。 |
| m_power_assets | 电力与安装设备 | 按交换区分能量或件数 | kWh 或归属件当量 | 纳入通电空闲及供电切换的表计或逐工况观测用电，并以核实全用户寿命计实物资产。记录技术及供给方式，核对供应商清单边界。 |
| m_center | 网络和机房工作量 | 数据量或实测处理时间 | GB 或归属计算小时 | 采用匹配的供应方负荷，不能以全彩票流水或全部扫码票量替代销售专属活动。区分供方用电、托管、存储和网络传输覆盖。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 有许可且值守柜台，声明游戏、开奖期、已联网终端和纸票出票路线。按实有范围分离共用装备、支付渠道及中心销售服务。 |
| starting_condition_role | 可售游戏及获授权终端使销售可行。纳入登记该销售的联接系统以及所需柜台与纸票操作。 |
| product_classification_scope | 现场纸质开奖型彩票销售，范围窄于 CPC 96929。 |
| recursive_input_rule | 按实物边界，将实际采购纸张与印耗、设备、共用店面用电、归属网络和中心作业及处理各关联一次。 |
| upstream_dataset_requirement | 匹配纸张等级及实际涂层、打印与支付路线、电力地区与时间、远端服务实测分摊、保密票类废料的授权去向。 |
| disclosure | 说明场所、设备、终端与中心网络及台账覆盖；纳入存货和打印状态变化、可预见失败和异常、废物去向及不确定性，不公开受保护编码。 |

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| b_sale_support | 柜台纸票销售关口及必要的中心支持 | 纳入终端和打印机备勤、柜台受理及付款、销售专属中心请求和登记、匹配实体交付、日常收尾、补纸以及发售问题与废物的授权处理。能源和材料实耗与已接受交易状态分别记。 | pa-terminal-definitions; pa-ticket-purchase; pa-ticket-validity; pa-retailer-hardware |
| b_other_outputs | 分开的其他彩票及店面用途 | 区分联网终端实体零售商与顾客网络购买。其他游戏和不合格纸票购买作为共用设备的其他受益者单列。排除彩票项目行政管理、开奖及随机开奖机器、兑奖验证与付款、广告、顾客出行及无关购物。销售阶段办公台账仅计归属部分。 | unsd-retail-lottery; pa-terminal-definitions; pa-ticket-validity; pa-retailer-hardware |
| b_replace_scope | 换票及保密票据处理 | 将直接归属的印制缺陷、重试及延期交付纠正纳入原销售组。后续兑奖争议的换票不属于售票作业，且印制新纸不能据此计为付费销售。按实有授权的留存、退回或处理路线记录，确保失败交易及缺陷或未售纸票可核查，不假定已有登记的销售已作废。 | pa-ticket-purchase; pa-ticket-validity |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| sell_and_issue | 运营柜台并发售纸票 | required | 持牌值守终端及归属纸张、装备、付款、电力及实体交付。 | foreground_production | `paid_draw_ticket_sale` |
| reconcile_center | 处理和对账中心销售支持 | required | 分配出票及其对账所需的实际网络和中心交易支持。 | foreground_production | 每件合格完成销售的归属中心活动。 |

每卡代表单独交换的实物产品、废物或单独计量的服务。交付纸票作为产出内已售资格凭证。同一交付品不另成商业共产品。实际独立发生且实质、又未由设备、纸卷或服务数据集覆盖的维护、清洁或货运投入另计。印耗按核实设备类型及纸张规格有条件纳入。

### 过程：运营柜台并发售纸票（`sell_and_issue`）

#### 输入

##### 产品流

###### 供应卷内净票用纸（`lottery_ticket_roll`）

核实所装打印机使用的实际纸卷等级、结构、宽度及适配性。净票基材不含卷芯。只按该销售组实际耗用计入纸卷，含启动、重试及可用基材损失。实有未用整卷和残卷计期末存货或退回。供应方已内含包装及运输各计一次。

- 选定流：供应卷内净票用纸
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_lottery_ticket_roll`
- 来源：pa-ticket-purchase; pa-retailer-hardware

###### 票据打印机实际耗用更换色带（`lottery_ribbon`）

仅用于实测存在单独耗用色带的打印路线。记录装置及耗材类型、可归属任务及余量。若为有据的热敏或其他印制路线，则计该路线使用的供货纸及实际耗材。不添加假定色带或涂层。

- 选定流：票据打印机实际耗用更换色带
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_lottery_ribbon`
- 来源：pa-retailer-hardware

###### 值守终端出票柜台购入电网电力（`lottery_counter_grid`）

实测场所终端、打印机、支付装置以及可归属备勤、控制和柜台照明电耗。尽可能隔离服务其他活动的回路，记录空闲、印票、报表及兑奖模式功率。确有其他电源时分列适当能源交换。

- 选定流：值守终端出票柜台购入电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_lottery_counter_grid`
- 来源：pa-terminal-definitions; pa-retailer-hardware

###### 可复用值守彩票零售终端（`lottery_retail_terminal`）

按所装机型与组件边界跨全部用途的观测任务或占用运营容量归属。运营的供方可能不同于柜台经营方，应采实物覆盖、服务及合同证据。打印机和支付外设仅在终端清单外时分计。

- 选定流：可复用值守彩票零售终端
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_lottery_retail_terminal`
- 来源：pa-terminal-definitions; pa-retailer-hardware

###### 可复用彩票零售票据打印机（`lottery_ticket_printer`）

以匹配装置的全寿命使用归属独立打印装置，分母含其他彩票及报表。前配和替换组件，以及一体终端已内含的打印机不得重计。铭牌电压不作电耗。

- 选定流：可复用彩票零售票据打印机
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_lottery_ticket_printer`
- 来源：pa-terminal-definitions; pa-retailer-hardware

###### 可复用无现金支付密码键盘（`lottery_pin_pad`）

仅在合格无现金销售实际使用且购入支付套餐未覆盖时计安装外设归属份额。现金和无关商品的实际设备使用分开归属。以终端或会计台账支持支付份额，不含卡片资料。

- 选定流：可复用无现金支付密码键盘
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_lottery_pin_pad`
- 来源：pa-retailer-hardware

#### 输出

##### 产品流

###### 已完成的单注单期纸质开奖型彩票付费柜台销售服务（`paid_draw_ticket_sale`）

一件独立核实的付费单位仅计一次，须有一注和一期获授权开奖、中心记录及实际匹配纸票交付。使用不透明的对账订单引用和时间凭证。研究中不披露凭证、票面安全标识、选号、顾客或付款明细。

- 选定流：已完成的单注单期纸质开奖型彩票付费柜台销售服务
- 流属性/单位：件数 / 件
- 数量规则：1 件
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_paid_draw_ticket_sale`
- 来源：unsd-retail-lottery; pa-terminal-definitions; pa-ticket-purchase; pa-ticket-validity; pa-brookville-retail-case

##### 废物流

###### 经授权处置的废弃已印开奖型彩票（`lottery_print_waste`）

记录实际损坏、不可用或留存已印物中，最终进入有据授权废物路线的份额。在记录交接或处置前按适用授权留存或退回。未结留存纸票或已交给顾客的纸票不是零售点处置废物。不含未印废料及退回卷芯质量。

- 选定流：经授权处置的废弃已印开奖型彩票
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_lottery_print_waste`
- 来源：pa-ticket-purchase; pa-ticket-validity

###### 废弃未印彩票纸裁边（`lottery_unused_paper_waste`）

将已称重的不可继续利用未用纸或未印裁边与可用退库纸及受控已印物分开。指定处理前匹配实际基材及涂层和废物运营方接收凭证。

- 选定流：废弃未印彩票纸裁边
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_lottery_unused_paper_waste`
- 来源：pa-ticket-purchase; pa-retailer-hardware

###### 废弃票纸卷纸板芯（`lottery_paper_core_waste`）

实际为纸板且柜台处置时才计纸板卷芯。供应商可回收退回另记；实有塑料或其他材料时按真实交换分列。采购卷料包装已含芯材时不再重复投入。

- 选定流：废弃票纸卷纸板芯
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_lottery_paper_core_waste`
- 来源：pa-retailer-hardware

### 过程：处理和对账中心销售支持（`reconcile_center`）

#### 输入

##### 产品流

###### 柜台彩票登记的归属中心计算服务（`lottery_central_sale_compute`）

采用供应方分配到销售登记及确认、账簿同步更新、订单对账等处理的计算时长。关联小时量时用匹配的实例及负荷基准。声明关口的存储、网络、支付处理、设备、电力和废物按实际边界，已内含组件只计一次。排除线上购票、开奖结果和兑付审批负荷。

- 选定流：柜台彩票中心登记分配计算服务
- 流属性/单位：时间 / h
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_lottery_central_sale_compute`
- 来源：pa-terminal-definitions; pa-ticket-validity; pa-retailer-hardware

###### 值守彩票销售的归属网络数据传输（`lottery_sale_data_transfer`）

采用合格售票动作及相关重试的实测发收数据，方向和边界须匹配网络数据集。其他零售和彩票功能通信分开。中心登记套餐已含相关流量时，外部传输只有实物独立及已测部分另计。

- 选定流：值守彩票销售的归属网络数据传输
- 流属性/单位：数据量 / GB
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_lottery_sale_data_transfer`
- 来源：pa-terminal-definitions; pa-ticket-validity; pa-retailer-hardware

## 7. 分配与共产品处理

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| a_terminal | 柜台终端、台面及外设共用 | 先直接归属专属设备、实耗票纸及表计，再分配共用回路、支付装置与面积。采用实测活跃或专属时间、分工况能耗；共用照明采用有据因果面积时间。分母纳入所用资源池的全部功能，包括其他游戏、即开票存货、报表、兑奖及普通购物。支路与上级表分摊不重叠。 | pa-terminal-definitions; pa-retailer-hardware |
| a_full_life | 全部受益用途的装置及替换件寿命 | 按合格使用或专属容量时间除以同口径全部用途寿命，分配设备核实的制造、维修及退役范围。含过去、当前及未来剩余受益用途，估算余量不确定性。跨全部使用者与时段的累计份额于退役对账为一。使用供应套餐时仅补有据未覆盖组件，或以完整互斥组成重建替换。 | pa-retailer-hardware |
| a_center | 共用网络、支付及彩票中心服务 | 优先使用供应方独立测量或任务追踪。销售专属作业采用实测计算、通信或容量占用，并将共用固定作业按因果消耗或专属保留量在全部受支持渠道或工序间划分。关联匹配且经核的供应套餐并补一次未覆盖组件，或建立完整互斥的替换清单。匹配存储时间及实测负荷；费用收入或含兑奖请求的总数量都不能确定售票份额。 | pa-terminal-definitions; pa-ticket-validity; pa-retailer-hardware |
| a_exceptions | 未结、失败、重复或换票及已完成销售 | 重试与授权出具纠正的负荷对原订单归属一次。保留期初与期末未结记录，最终结转到完成或失败组一次。用可比完成组估算常规服务时，只有因果且可比的分组支持，方把永久失败订单未收回负荷归入该组。否则分列失败负荷并披露未归一到完成产出。没有实际独立新付费且通过移交完整关口，不能将换票重新分类为付费销售。 | pa-ticket-purchase; pa-ticket-validity |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_lottery_ticket_roll | sell_and_issue | lottery_ticket_roll | 可追溯订单或供应商记录 | 纸张规格及到货、秤或卷重与芯重、期初期末及退回长度或质量、实印数和裁切长度及损纸 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_lottery_ribbon | sell_and_issue | lottery_ribbon | 可追溯订单或供应商记录 | 打印机实际身份、采购记录、更换色带或周期、未用余量及供应方材料范围 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_lottery_counter_grid | sell_and_issue | lottery_counter_grid | 时段电表或匹配设备状态 | 零售表及时段、观测设备工况与时长、所接装置或总表、销售与其他用途组合、实际电网和充电边界 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kWh | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_lottery_retail_terminal | sell_and_issue | lottery_retail_terminal | 可追溯订单或供应商记录 | 场址、品牌或身份、序列或保密替代资产码、功能、各实耗、覆盖及完整服役寿命 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_lottery_ticket_printer | sell_and_issue | lottery_ticket_printer | 可追溯订单或供应商记录 | 打印机型号及内含组件；件数、工况或归属打印周期、预期寿命和维修 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_lottery_pin_pad | sell_and_issue | lottery_pin_pad | 可追溯订单或供应商记录 | 支付设备安装覆盖和型号、匿名活动与工况计数、跨销售类型使用、寿命 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_lottery_print_waste | sell_and_issue | lottery_print_waste | 可追溯订单或供应商记录 | 受控类别、已对账印制台账、期初期末留存质量、授权出库实物及称量、处置日期、处理覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_lottery_unused_paper_waste | sell_and_issue | lottery_unused_paper_waste | 可追溯订单或供应商记录 | 未用废料及裁边分类、秤读数及涂层或等级、卷料存货平衡及匹配去向 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_lottery_paper_core_waste | sell_and_issue | lottery_paper_core_waste | 可追溯订单或供应商记录 | 卷芯材料、件数及实测样本质量、供应商退回、是否卷料内含、废物交接单及实际路线 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_paid_draw_ticket_sale | sell_and_issue | paid_draw_ticket_sale | 可追溯订单或供应商记录 | 匿名替代订单码、单注单期、中心接受状态、实际移交凭证、付款状态、对账、授权异常或补救标志 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_lottery_central_sale_compute | reconcile_center | lottery_central_sale_compute | 可追溯订单或供应商记录 | 实际服务方及实例类型、任务分列已接收或重试请求总数或处理秒数、计量期间、存储与能源和设施覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | h | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_lottery_sale_data_transfer | reconcile_center | lottery_sale_data_transfer | 可追溯订单或供应商记录 | 核实流量计、字节口径及传输路径、供应归属、活动状态归属与供应商套餐内含 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | GB | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_gate | 参考件及对账截止 | 将唯一付费订单、匹配合格中心单注单期记录与核实的实体移交关联，在三项均有据时计一次。以不透明引用保护保密标识，并以不识别个体的汇总计数。每组将期初未结与本期新活动减仍未结量，对账至最终合格或失败记录，含出票待存或选择的保密印制状态。临时接收、单独付款或不同游戏换票均不能算完成。 | cp_paid_draw_ticket_sale、付款与中心状态、纸质出票及实有移交凭证、未结及授权补救台账 | 已对账、为正的合格销售件数，与实印数分列 | pa-terminal-definitions; pa-ticket-purchase; pa-ticket-validity; pa-brookville-retail-case |
| c_paper | 票用存货及各废物材料 | 期初加收货净基材质量，减期末可用存货及未用退供应商，与已交付基材、实际分类边角和印损、已印留存净变动及其他有凭证损失或偏差对账。无质量记录时用核实的宽、长及克重或称量匹配样本计算净裁切质量。用实际纸张件数核对打印信号计数，出品率只核一次。卷芯按材料独立对账。 | cp_lottery_ticket_roll、cp_lottery_print_waste、cp_lottery_unused_paper_waste、cp_lottery_paper_core_waste、存货及处置记录 | 按状态、处理及期间组对账的实物数量 | pa-ticket-purchase; pa-ticket-validity; pa-retailer-hardware |
| c_energy | 电能及远端交易服务 | 采用表计时段差值或分工况实测功率乘时长求和并解决表级关系。按实际受益者分配匹配的销售、报表、兑奖和其他负荷。在完整远端服务内采用供应方已覆盖用能，或以实测电及设施份额完整匹配重建；不能重计计算或网络服务的内含用电。 | cp_lottery_counter_grid、cp_lottery_central_sale_compute、cp_lottery_sale_data_transfer；工况功率与时长；供应服务分配证据 | 组实物电能或不重叠匹配远端服务 | pa-terminal-definitions; pa-retailer-hardware |
| c_normalize | 全部已归属前景交换 | 核对材料、电能、设备及服务覆盖后，按同期组的合格付费销售件数，对每项已闭合归属数量仅除一次。披露纳入的不合格作业并说明期间售出件、印制票、中心已结记录及作业次数差异。分母不是正值或无法核实时不生成每销售结果。 | 组清单、为正的获接受销售件数及分摊平衡记录 | 每参考流的归属数量 | unsd-retail-lottery; pa-terminal-definitions; pa-ticket-purchase; pa-ticket-validity |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_gate_state | 付款、中心及纸票凭证 | 保留显示各关口的匹配批准记录、匿名交付观察或对账，不使用包含保密票据细节的截图。记录采样或分摊及未解决事件比例。 | 可审计且留有语境的汇总、异常及日期凭证 |
| q_print_material | 打印供应及材料成分 | 核实所建模场址或范围实际打印机、纸张耗用及废物。不能由官方终端机型示例推断打印方式、纸张涂层、零售点材料质量或设备实耗电。 | 场址观测、材料文件、设备及卷纸清单、实测用能及本地处理审计 |
| q_centre | 远端供应及清单覆盖 | 要求供应商或服务账户日志将覆盖的销售登记与共用店面支持、开奖计算、兑奖及远程线上渠道分开。数据缺失时标范围和不确定性，不能用销售总流水作电耗。 | 供应方覆盖说明及可追溯实测负荷分配 |

## 9. 校验规则

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| v_gate | 参考资格及产出闭合 | 检查一件付费单注单期及匹配的中心接受记录和实体移交。分别校验重复打印、印错、未结和纠正去向；后续授权奖励或兑付结果不决定早先销售清单。特定辖区规则仅在有据覆盖内断言。 | pa-terminal-definitions; pa-ticket-purchase; pa-ticket-validity; pa-brookville-retail-case |
| v_balance | 观测交换及共用服务分配 | 核查纸料和卷芯分开、保密票据未结及实际废物签收；核查打印耗材、设备构成与全用户寿命份额；实测期间工况和空闲电力，并按合同核对等同中心、数据和支付系统各计一次。保留可比计量证据。 | pa-terminal-definitions; pa-ticket-purchase; pa-ticket-validity; pa-retailer-hardware |
| v_compare | 比较、可追溯与保密 | 仅比较声明游戏和开奖售票条件等效、印制或品项、实物负荷范围、与开奖无关的交付、期间及异常处理和共用设施相容的服务。披露未绑定流或缺数据。不输出凭证、验证字符串、完整顾客标识或保密程序逻辑。 | unsd-retail-lottery; pa-terminal-definitions; pa-ticket-purchase; pa-ticket-validity; pa-retailer-hardware; pa-brookville-retail-case |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 现场单注单期纸质彩票已完成销售的候选单元过程。 |
| downstream_use | 将一件合格终端销售服务关联至相容彩票零售研究。 |
| required_metadata | 辖区、游戏和期开奖、值守实体终端、实际耗材与装备、匹配的三个关口记录、销售期间覆盖、相关远端作业与处理。 |
| required_quality_disclosure | 出票、登记与移交分列，实际测量投入与分摊分列，未结量或 UUID，以及相邻服务未被推定覆盖。 |
| allowed_use | 所声明持牌零售途径中实体出票并移交的已完成单次付费开奖资格销售。 |
| excluded_use | 多注、多期、线上或无人终端产出、即开票业务、单独印票、开奖及兑奖作业。 |
| update_trigger | 辖区路线、付款或中心登记规则、纸张打印系统、重要装备和覆盖变动。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-retail-lottery | official_guidance | [联合国统计司，CPC 3.0 解释性说明，PDF 第529页，子类96929](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 明列彩票销售；只建模声明的柜台纸票子集。 |
| pa-terminal-definitions | official_guidance | [61 Pa. Code §875.3，中心系统、零售商、单注及终端彩票定义](https://www.pacodeandbulletin.gov/secure/pacode/data/061/chapter875/s875.3.html) | 区分持牌实体零售商、中心登记、一注及可能有多注的纸票。研究单注限制由本方法设定。 |
| pa-ticket-purchase | official_guidance | [61 Pa. Code §875.8(a)–(c)，终端彩票购买及票据特征](https://www.pacodeandbulletin.gov/secure/pacode/data/061/chapter875/s875.8.html) | 宾州销售印票凭证及印错后不能取消。未推定普遍撤销或保密票据处置规则。 |
| pa-ticket-validity | official_guidance | [61 Pa. Code §875.10(a)(5)、(8)、(10) 及 (b)(1)–(3)，票据验证和要求](https://www.pacodeandbulletin.gov/secure/pacode/data/061/chapter875/s875.10.html) | 持牌出票、开奖前记录匹配及可处理性，区分授权换票和下游兑奖验证。不采用保密机制。 |
| pa-retailer-hardware | official_guidance | [宾夕法尼亚州彩票零售设备快速参考指南，PDF 第1页，WAVE 8 及外设](https://www.palottery.pa.gov/PaLotteryWebSite/media/Retailer-Documents/QRG/Retailer-Equipment_QRG_10-31-2025.pdf) | 当地实例提供独立打印机、终端及多功能设备证据。不采用所列尺寸、电压或假定纸种及环境系数。 |
| pa-brookville-retail-case | literature | [宾夕法尼亚州彩票 SalesMaker 2025 夏刊，PDF 第5页，Making Waves / Treasure Hunt](https://www.palottery.pa.gov/PaLotteryWebSite/media/Retailer-Documents/News/SalesMaker_Summer2025.pdf) | 观察到具名 Brookville 实体网点的开奖型彩票销售。报道未核实票据配置、完整关口记录或资源实测。 |
