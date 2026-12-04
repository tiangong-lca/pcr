---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-wood-product-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 使用客户自有实木在车间制作空画框的服务

## 1. 范围和适用性

本 PCR 适用于单独收费的车间制作服务，将已备妥的干燥实木料裁切、接合成一个新制的普通矩形画框框体。委托客户始终拥有主要木料和完成的框体。服务方在车间接收木料并保管，在首次有记录的车间交接中将已验收的组装框体交给客户或其授权接收方。框体为空且未装玻璃或透明面板，不含画作、卡纸、背板或悬挂件。用于框角接合的紧固件计入框体。

CPC 3.0 子类 88319 引用第 88 部门说明。该说明将加工他方拥有的实体投入、产出归服务方之外的主体所有的活动视为按服务费计价的制造服务。ISIC 第四版 1629 类明确包括木制画框制造，CPC 2.1 子类 31914 则显示相应实物商品的范围。两者与第 88 部门说明共同支持本 PCR 所界定的客户来料加工属于该子类中较窄的服务范围 [unsd-cpc30, unsd-isic4-1629, unsd-cpc21-31914]。

Mulbury 明确接受符合条件的客户来料，其案例展示了用客户农场提供的红桉木和一所学校提供的旧地板木料制作的画框，并说明按加工客户木料所需工时报价。AWISA 记载了车间接收客户自有木料、沟通收费及完成加工的情况，Soho Frames 也独立提供客户来料制作服务。公开案例支持该商业加工路径及相关工序。所建模订单的实际执行、单列制作收费、投入与产出所有权及实际验收，均须以场址记录核实 [mulbury-faq, mulbury-customer-wood, awisa-picture-frames, soho-customer-wood]。

排除使用服务方自有木料制作并出售的订单、旧框维修或重新粘接、透明面板更换、配卡纸、画作装裱、仅做饰面处理、雕花或曲线框制作、现场木作与安装、橱柜及家具，以及单独委托的运输或备料。合格制作过程中实际发生的常规砂磨和有记录的综合饰面处理属于同一车间边界。应披露实际饰面并分列各项材料和适用的直接排放。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-wood-product-manufacturing-services |
| classification_refs | CPC 3.0 88319, narrower |
| covered_products | 使用客户自有且已备妥的干燥实木制作新制、未装透明面板的空矩形画框框体的单独收费车间服务 |
| excluded_products | 服务方自有木料制品销售、维修、透明面板安装、画作装裱、单做饰面、特殊曲线或雕花框、建筑木作安装、橱柜、家具、单独备料及运输 |
| representative_product | 按记录的开口、截面和方正度要求制作一个经交接验收的实木空画框框体，已组装且未装透明面板 |
| production_route | 接收并保管已备妥的干燥木料，裁切并按需加工截面，组装并完成综合饰面，记录检查并首次验收交接 |
| market_state | 已完成并单独计价的制造服务，实物产出一直归客户所有 |

## 3. 参考流

### 功能单位

| 字段 | 值 |
| --- | --- |
| What | 使用客户已备妥的干燥实木，在车间完成新制普通空矩形画框框体的收费制作服务。 |
| How much | 首次验收交接时交付一个独立、已组装且未装透明面板的框体。按已关闭订单的框体编号计数，每个验收框体使用一个编号。 |
| How well | 按记录的验收准则，核查约定的净开口长宽、以对角线判据衡量的矩形方正度、接头完整性和指定饰面。 |
| How long or cycle | 从车间记录接收合格木料到首次验收交接的一个服务周期。计入交接前返工。 |
| reference_flow_link | `reference_product` |

### 参考流定义

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 使用客户自有实木在车间制作空画框的收费服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 场址和期间; 单列收费凭证及权属凭证; 可追溯的订单、木料批号及框体编号; 树种或声明的木料分组、再利用状态、来料状态和含水率基准; 指定开口与截面、对角线判据、接合和饰面路线; 各框体的首次验收与交接凭证; 适用时共用计量池和残余物流向的凭证 |

应保留从公开数据集标识到原始订单凭证的可追溯关联。服务按交接框体计数。实物框体质量用于保管交接与木料平衡，定量参考仍只有服务产出。

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_frame_count | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 每个框体只在首次有记录的验收交接时计数一次。未关闭订单、被拒收的制作件及重复交接均不增加验收件数。 |
| frame_dimensions | 检查验收 | 长度 | mm | 采用一致单位记录净开口边长和两条对角线的规定值与实测值。使用该订单的实际准则并记录接头和饰面的判定。 |
| wood_basis | 保管交接及木料平衡 | 质量 | kg | 保留实测含水状态下的净质量，按各物流的实测或有依据的代表性干基含水率将木材部分换算为等效绝干质量以核对平衡。区分非木添加物、毛重及皮重。 |
| electricity_basis | 车间购入电力 | 能量 | kWh | 按设备及时间窗记录实测用电或经核实的归属用电。如以 MJ 报告电能，按 3.6 MJ/kWh 换算一次并保留原表计单位。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 在车间收料时已备妥的干燥实木料，具有可追溯的所有人、批号、接收数量、树种或分组、再利用状态及实测或有凭证的含水状态。 |
| starting_condition_role | 为单独收费的加工服务移交给车间保管的客户自有实物木料。 |
| product_classification_scope | CPC 3.0 88319 的较窄范围，以独立收费制作、客户所有权、矩形空框形态及首次车间交接为界。 |
| recursive_input_rule | 来料只作为保管交接记录一次。在模型中保留木料既往历史及与下游实物框体的关联。不得用本服务作为木料的上游数据集，也不得把交还的框体回连为本服务的投入。 |
| upstream_dataset_requirement | 对服务方实际购入并消耗的材料及公用工程匹配适用的上游数据集。若研究扩展到木料生产、先前回收或备料、进出场运输或废物处理，则在各接口仅连接一次不同的经核实数据集。 |
| disclosure | 声明所有权和保管责任、来料状态、实际加工及饰面、首次验收交接、实际使用的包装、服务方公用工程和材料投入，以及每项残余物的状态和去向。 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| charge_and_title_gate | 合格订单及客户木料 | 应具备已执行的订单记录，能单独证明支付的制作费用，且可追溯客户始终拥有主要木料及已验收框体。仅有报价、服务说明、收料单或客户提供画作不能证明适用。无法识别制作收费和范围的打包订单应排除。 | unsd-cpc30, mulbury-customer-wood, awisa-picture-frames |
| workshop_cycle | 制作及交接 | 从有记录接收合格备妥干燥木料时开始，计入合同内裁切、必要截面加工、组装、砂磨或有记录的综合饰面、交接前返工、除尘和清洁、检查及车间交接所需包装。以通过验收后的首次有记录交接为终点，后续提货运输或复检不增加计数。 | mulbury-customer-wood, awisa-picture-frames, hse-wood-dust |
| separate_deliverables | 其他路线及功能 | 单列空框服务收费及实物记录。排除自有木料商品销售、来料前的制材或干燥、维修、透明面板安装、装裱、单独出售的饰面作业、安装、家具以及车间边界外运输。 | unsd-cpc30, unsd-isic4-1629, unsd-cpc21-31914, mulbury-faq |
| residue_interface | 固态残余物、收集木尘及室外排放 | 记录实际分流、在场库存、接收方和可核实去向。区分除尘系统捕集量和实际室外排放量，并另外记录后续处理。不能依据质量差推定排放或避免的处理。 | hse-wood-dust, usda-fpl-moisture |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| frame_fabrication | 使用客户自有实木制作画框的车间服务 | required | 单独计价订单具有合格来料交接及首次验收交接记录 | 前景制造服务 | reference_product |

同一订单关联来料、机械加工、接合组装、饰面、检查和首次交接。木料台账保留实际退料和在制库存。实际使用的其他胶黏剂、紧固件、饰面物质、包装材料、能源载体、废物流或直接排放应逐一建为经识别的独立交换。凭证确认不存在时才标为不适用。明确标示未知量及待确认的原生流标识。在逐行核实流标识以前，通过第 8 节独立协议采集凭证。

### 过程：使用客户自有实木制作画框的车间服务（`frame_fabrication`）

#### 输入

##### 产品流

###### 客户自有的备妥实木料（`customer_solid_wood`）

主要实物投入在收料时仍归客户所有。

- 选定流： 客户自有的备妥实木料
- 流属性/单位： 质量 / kg
- 数量规则： 记录来料验收时的实测净质量及原始含水率基准，关联各客户批次，并在木料平衡中报告等效绝干质量。
- 数值来源模式： 计算值（`calculated_value`）
- 适用范围： 场址特定（`site_specific`）
- 归一化基准： 每参考流
- 基准类型： 参考流（`reference_flow`）
- 证据类型： 方法公式（`method_formula`）
- 采集协议：
- 来源： `mulbury-customer-wood`, `usda-fpl-moisture`

###### 购入的电网电力（`grid_electricity`）

本行涵盖可归属车间作业的电力。

- 选定流： 购入的电网电力
- 流属性/单位： 能量 / kWh
- 数量规则： 将购入电量归属至实际机械加工、接合、除尘及其他纳入边界的设备，计入返工，并检查总表与分表重叠。
- 数值来源模式： 计算值（`calculated_value`）
- 适用范围： 场址特定（`site_specific`）
- 归一化基准： 每参考流
- 基准类型： 参考流（`reference_flow`）
- 证据类型： 方法公式（`method_formula`）
- 采集协议：
- 来源： `awisa-picture-frames`, `hse-wood-dust`

###### 聚醋酸乙烯酯木工胶黏剂（`pvac_adhesive`）

本行用于配方已核实的聚醋酸乙烯酯胶黏剂。

- 选定流： 聚醋酸乙烯酯木工胶黏剂
- 流属性/单位： 质量 / kg
- 数量规则： 确有使用时，按已识别产品批次记录发放后实际消耗的净胶量，与木材质量分别记录。
- 数值来源模式： 计算值（`calculated_value`）
- 适用范围： 场址特定（`site_specific`）
- 归一化基准： 每参考流
- 基准类型： 参考流（`reference_flow`）
- 证据类型： 方法公式（`method_formula`）
- 采集协议：
- 来源： `awisa-picture-frames`

###### 画框接合用钢制 V 形钉（`steel_v_nails`）

接合紧固件与悬挂件分别处理。

- 选定流： 画框接合用钢制 V 形钉
- 流属性/单位： 质量 / kg
- 数量规则： 紧固件确认为钢制时，使用实测消耗质量，或用实际数量乘同型号经核实的单件质量。订单台账应保留未用退料及失败组装用量。
- 数值来源模式： 计算值（`calculated_value`）
- 适用范围： 场址特定（`site_specific`）
- 归一化基准： 每参考流
- 基准类型： 参考流（`reference_flow`）
- 证据类型： 方法公式（`method_formula`）
- 采集协议：
- 来源： `awisa-picture-frames`

###### 画框用牛皮纸包装（`kraft_wrap`）

本包装用于车间交接前保护框体。

- 选定流： 画框用牛皮纸包装
- 流属性/单位： 质量 / kg
- 数量规则： 首次车间交接前实际使用时，称量消耗的牛皮纸，框体实物净质量中排除该包装。
- 数值来源模式： 计算值（`calculated_value`）
- 适用范围： 场址特定（`site_specific`）
- 归一化基准： 每参考流
- 基准类型： 参考流（`reference_flow`）
- 证据类型： 方法公式（`method_formula`）
- 采集协议：
- 来源： `mulbury-faq`

###### Libéron 纯桐油（`liberon_pure_tung_oil_in`）

仅计入同一制作工单所包含合同内表面处理实际单独供应并领用的纯桐油。采用供货状态质量并核实产品、批号及已记录的其他添加物。其他实际使用的油品或稀释剂采用各自可识别交换。

- 选定流：Libéron 纯桐油
- 流属性/单位：质量 / kg
- 数量规则：有证据的可归属净质量（kg）除以匹配的正值首次验收框体件数 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`liberon-pure-tung-oil`

###### Libéron Black Bison 中性抛光蜡膏（`liberon_black_bison_neutral_paste_in`）

仅计入纳入框体表面处理、实际独立供应的中性蜡膏。按供货整体配方记录。另行领用的油或蜡按实际等级记录，区分其他膏体、液体及色调品种。

- 选定流：Libéron Black Bison 中性抛光蜡膏
- 流属性/单位：质量 / kg
- 数量规则：有证据的可归属净质量（kg）除以匹配的正值首次验收框体件数 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`liberon-black-bison-neutral`

###### 框体工序内表面处理用棉布（`cotton_finish_applicator`）

仅计入独立供应、有材质依据并实际用于该范围内表面处理的棉布。可复用棉布记入库存和使用台账，按有据用量或更换量分配一次。沾有涂饰剂的废布按实际状态及接收方识别。

- 选定流：框体工序内表面处理用棉布
- 流属性/单位：质量 / kg
- 数量规则：有证据的可归属净质量（kg）除以匹配的正值首次验收框体件数 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`liberon-pure-tung-oil`

#### 输出

##### 产品流

###### 使用客户自有实木在车间制作空画框的收费服务（`reference_product`）

本制作服务是唯一的定量参考。同一成品框体仅在其首次有记录的合格车间交接中计数。

- 选定流： 使用客户自有实木在车间制作空画框的收费服务
- 流属性/单位： 物品数量 / item
- 数量规则： 1 item
- 数值来源模式： 计算值（`calculated_value`）
- 适用范围： 场址特定（`site_specific`）
- 归一化基准： 每参考流
- 基准类型： 参考流（`reference_flow`）
- 证据类型： 方法公式（`method_formula`）
- 采集协议：
- 来源： `unsd-cpc30`, `mulbury-customer-wood`

###### 客户所有的实木空画框框体（`finished_frame_transfer`）

客户的框体按同一服务订单办理车间实物交接。

- 选定流： 客户所有的实木空画框框体
- 流属性/单位： 质量 / kg
- 数量规则： 在验收时称量扣除包装的组装框体，另记录有依据的同基准木材质量，并将框体编号关联至实物保管交接。
- 数值来源模式： 计算值（`calculated_value`）
- 适用范围： 场址特定（`site_specific`）
- 归一化基准： 每参考流
- 基准类型： 参考流（`reference_flow`）
- 证据类型： 方法公式（`method_formula`）
- 采集协议：
- 来源： `mulbury-customer-wood`, `usda-fpl-moisture`

###### 交还客户再利用的实木边角料（`returned_wood_offcut`）

记录经核实拟再利用且属于非废物的退料。

- 选定流： 交还客户再利用的实木边角料
- 流属性/单位： 质量 / kg
- 数量规则： 仅在退还保管交接及再利用状态有记录时，记录退回边角料净重。材料台账中区分未用库存退回和加工边角料。
- 数值来源模式： 计算值（`calculated_value`）
- 适用范围： 场址特定（`site_specific`）
- 归一化基准： 每参考流
- 基准类型： 参考流（`reference_flow`）
- 证据类型： 方法公式（`method_formula`）
- 采集协议：
- 来源： `usda-fpl-moisture`

##### 废物流

###### 归为废物的实木加工边角料（`waste_wood_offcut`）

未接合的废边角料与已接合废品分别跟踪。

- 选定流： 归为废物的实木加工边角料
- 流属性/单位： 质量 / kg
- 数量规则： 称量分流后的边角料净量，并将实际废物认定和转移关联至接收方或待运的有记录场内库存。
- 数值来源模式： 计算值（`calculated_value`）
- 适用范围： 场址特定（`site_specific`）
- 归一化基准： 每参考流
- 基准类型： 参考流（`reference_flow`）
- 证据类型： 方法公式（`method_formula`）
- 采集协议：
- 来源： `usda-fpl-moisture`

###### 归为废物的已接合实木画框废品（`rejected_frame_waste`）

本行适用于作为废物弃置的完整组装废品。

- 选定流： 归为废物的已接合实木画框废品
- 流属性/单位： 质量 / kg
- 数量规则： 记录实际废弃的拒收组装件净质量，另标识其中的木材份额。废品拆解后的物料按实际归属物流仅计一次。
- 数值来源模式： 计算值（`calculated_value`）
- 适用范围： 场址特定（`site_specific`）
- 归一化基准： 每参考流
- 基准类型： 参考流（`reference_flow`）
- 证据类型： 方法公式（`method_formula`）
- 采集协议：
- 来源： `awisa-picture-frames`, `usda-fpl-moisture`

###### 归为废物的已收集木尘（`captured_wood_dust`）

记录除尘设备捕集或相关清洁作业收集的细木尘。

- 选定流： 归为废物的已收集木尘
- 流属性/单位： 质量 / kg
- 数量规则： 用袋或容器净重及实测或有依据的分配量归属到批组。记录废物认定、库存及有凭证的去向，并从木材质量中分离杂质。
- 数值来源模式： 计算值（`calculated_value`）
- 适用范围： 场址特定（`site_specific`）
- 归一化基准： 每参考流
- 基准类型： 参考流（`reference_flow`）
- 证据类型： 方法公式（`method_formula`）
- 采集协议：
- 来源： `hse-wood-dust`, `usda-fpl-moisture`

###### 单独移交的纯桐油涂饰残余物（`separate_tung_oil_finish_residue`）

实际接收证据保留涂饰油身份且单独移交时，计入实测量。可用退回留在库存；废含油布或混合残余物各按其已表征移交核算，不计入该油品数量。

- 选定流：单独移交的纯桐油涂饰残余物
- 流属性/单位：质量 / kg
- 数量规则：有证据的可归属净质量（kg）除以匹配的正值首次验收框体件数 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`liberon-pure-tung-oil`

###### 单独移交的 Black Bison 中性涂饰蜡膏残余物（`separate_black_bison_wax_residue`）

仅计入单独计量并由实际移交及接收方证实的废蜡膏。混有油的蜡、涂饰用具或清洁残渣按已表征接收物流核算。该含涂饰剂材料不得计入清洁木废物。

- 选定流：单独移交的 Black Bison 中性涂饰蜡膏残余物
- 流属性/单位：质量 / kg
- 数量规则：有证据的可归属净质量（kg）除以匹配的正值首次验收框体件数 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`liberon-black-bison-neutral`

##### 基本流

###### 排入室外空气的木尘（`outdoor_wood_dust`）

经核实的室外排放与已收集木尘分别记录。

- 选定流： 排入室外空气的木尘
- 流属性/单位： 质量 / kg
- 数量规则： 仅在证实存在室外排放途径时记录。使用匹配的实测数据或有理由的方法，识别环境空气介质及粒径分级。原生流可用时按已核实的不同粒级建独立交换。不得依据捕集木尘、职业暴露浓度或未解释的平衡差推定排放。
- 数值来源模式： 计算值（`calculated_value`）
- 适用范围： 场址特定（`site_specific`）
- 归一化基准： 每参考流
- 基准类型： 参考流（`reference_flow`）
- 证据类型： 方法公式（`method_formula`）
- 采集协议：
- 来源： `hse-wood-dust`

## 7. 分配和联产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| direct_assignment | 可归属订单的消耗及材料 | 将单独计量的木材、耗材、用电、产出及返工直接归入原订单或框体。最终实现合格交接的订单，其损失或拒收尝试仍计入该订单的分子。另行登记取消、开放及超范围订单，并披露在已完工批组之外核算的环境量。 | mulbury-customer-wood, awisa-picture-frames |
| shared_equipment | 加工、除尘或压缩空气设备的共用 | 优先采用互不重叠的分表计量。确属共用时，选用同一设备及运行模式下经验证的物理因子，例如可比载荷下记录的运行时间，或在负载不同时记录的除尘支路需求及运行时长。核对所有使用方、运行模式、待机电耗及公用负荷。各计量池应剔除其分表中已计入的电能。若仍无可验证的归属依据，应披露未匹配的量并暂不出具完整结果。 | awisa-picture-frames, hse-wood-dust |
| transfers_and_fates | 保管交接、产品及废物 | 仅以制作服务为参考产出。将客户所有的框体和退回木料记为实物移交。核查接收方、废物或再利用状态及实际去向。车间废物作业纳入边界，研究如纳入外部处理则在接口仅连接一次。不得根据拟议去向计入避免的木材生产、处理或燃料负担。超出规定路线另有联产的可售产出时，应拆分或进行专项审查。 | unsd-cpc30, mulbury-customer-wood, hse-wood-dust |

## 8. 前景数据采集、计算和质量规则

即使交换的原生流标识尚未核实，也需保留下列独立证据记录。核实原生流和兼容的计量链后，才将具体交换与采集协议建立关联。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_acceptance | frame_fabrication | 收费订单资格及已完成服务 | 合同、结算及签署的检查或交接记录 | 订单、客户及框体编号，授权人，单列制作收费及结算凭证，投入和已验收产出的所有权，交接，开口边长和对角线，规定范围和实测值，接头和饰面签收，拒收或返工记录 | 关联合同、收费、保管交接、查验和首次车间签收。在公开数据集中隐去个人信息并保留受控关联。 | 按记录使用 item 和 mm | 收料、各次检查或返工、首次交接 | 从收料至首次车间验收交接 | 声明车间及其保管边界 | 各合格框体编号只在合格交接后计一次。单列拒收、开放和排除订单。 | 已执行订单、权属声明、已结算发票或结算凭证、签署的交接及验收检查 |
| cp_stock_frame_mass | frame_fabrication | 客户木料和组装框体质量 | 批次台账、称重及含水率测量记录 | 订单及木料批号、框体编号、树种或分组、再利用状态、来料等级和形态、时间、仪器、毛重和皮重、净重、含水率基准、含水率测法、各组成部分用量、期末及期初库存 | 在收入及验收时分别称量投入和框体并剔除包装。测量有代表性的木材含水率及木材部件重量，保留原始含水率基准并分离接合材料及饰面。将组装前后记录与框体编号核对。 | kg、干基含水率百分数及 mm | 每次收料、交接及库存界点 | 每个匹配订单或批组及库存变动日期 | 声明车间及分开管理的订单、批次或有凭证的批组 | 分列实际净质量和木材等效绝干质量。计入库存变化后对合格批组的同基准量求和。 | 校准和分度、皮重和称重单、树种校正或干基取样记录、组成部件和保管记录追溯 |
| cp_job_equipment | frame_fabrication | 电力及车间资源归属 | 表计及设备活动记录 | 成对表计读数、时间和单位、设备及状态、除尘支路、实际使用的压缩空气设备、订单编号、活动和待机时段、有依据的负荷因子、校准及计量层级、返工事件及作业记录 | 匹配局部计量、设备作业及除尘记录。先记录直接计量的能耗，再用覆盖所有使用方的已验证物理因子核对剩余共用量。 | kWh 和记录的分钟 | 每次运行或可归属的计量时段 | 匹配从来料到交接的作业以及返工和分配时窗 | 支持规定作业的车间设备 | 保留订单直接用量及不重叠的分配份额，披露未能解释或另行归属的能耗。 | 表计记录、经核实的因子和所有使用方的分配分母、计量池核对及局限 |
| cp_job_consumables | frame_fabrication | 单独识别的消耗或留存材料 | 发料、消耗和退料台账 | 订单、供应商批号和物质或材料等级、用途工序、发放和退还数量、留存及废弃质量、适用时的件数及经核实单件重量、饰面及包装适用性 | 逐项核对每种购入材料的称重或可追溯发料、未用退回和废弃或留存数量。饰面与包装应独立于木材入账，同时维持透明面板的排除。 | kg 或换算前经核实件数 | 各次发料、退料和返工 | 从接收合格来料至交接 | 可归属的车间作业及交接包装 | 按实际材料及匹配订单汇总净用量，分别保留实际留存和废弃去向。 | 产品规格、经校准秤或单件质量凭证、发退料记录 |
| cp_integrated_finish | frame_fabrication | 工序内表面处理供应与独立去向 | 供应商配方、库存、工单领用、涂饰及接收记录 | 工单、框体标识及批准涂饰、准确料号或版本及批次、实际净质量或体积及密度、期初期末库存、未用退回、实测施工与复用、有据的膜层留存、按接收方记录的残余物及媒介、存在独立证据时的排放方法和排口 | 将实际独立油、蜡及涂饰用具采购追溯到范围内工单。核对匹配的施工及实际废物去向，分别验证产品和排放属性。 | 供货 kg 或单独移交 kg，保留原始单位与捕集方法 | 每次纳入的涂饰、领退或有据移交，并核对期末库存 | 同一匹配制作及验收交接归集批次 | 范围内工坊表面处理及实际库存、接收及已核实的空气界面 | 实际配方或实物各自核对。合并移交只计一次，排放有独立出口证据才链接。 | 供应商等级及安全数据表、校准记录、成品批次及实际接收或排放证据 |
| cp_residual_fates | frame_fabrication | 木质残余物、已捕集木尘及核实的排放途径 | 分流台账、接收凭证和环境测量 | 库存和物流编号、订单或批组、日期、木材或杂质份额、毛重与皮重、含水率基准、废物或再利用状态、接收方和凭证、待运库存、排风途径、测量及粒径基准、不确定性 | 分别称量已识别的物流，凭交接凭证核实状态和实际去向，保留待运库存记录。只有存在适用且有记录的测量或有依据的估算方法时才记录室外排放。 | kg，适用时记录干基含水率百分数 | 各次残余库存变化、转移或相关排放时段 | 车间作业周期及实测作业时段，另记有凭证的后续处置日期 | 车间及其有记录的接收与室外排放接口 | 按物流及批组匹配木材质量和流向，区分环境排放、已捕集木尘及待运库存。 | 校准称重、去向或库存凭证、含室外介质记录的浓度和流量或其他方法、计量限值 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| eligible_frame_count | reference_product | N 为边界内收费订单中不同框体编号的数量，这些框体须核实来料及产出所有权，满足尺寸、接头及饰面要求，并已首次在车间验收交接。每个合格框体只计一次，返工后亦然。 | cp_order_acceptance | N，以 item 表示的完工框体数 | unsd-cpc30, mulbury-customer-wood |
| wood_oven_dry | customer_solid_wood, finished_frame_transfer, returned_wood_offcut, waste_wood_offcut, rejected_frame_waste, captured_wood_dust, outdoor_wood_dust | 对每项已测的木材部分，在其实际含水条件下使用 m_dry = m_net_wood / (1 + MC_dry / 100)，MC_dry 为按绝干质量计算的含水率百分数。保留原始计量值和基准。木材份额或换算依据不足时，等效质量标为待确认。 | cp_stock_frame_mass, cp_job_consumables, cp_residual_fates | 各物流木材等效绝干 kg 和另行保留的实际净质量 | usda-fpl-moisture |
| reconcile_owner_wood | 客户木材、验收框体、残余物及库存 | 在统一的干木质量基准上，将木料来料与期初库存相加，减去已验收框体中的木材、各项实测外流木材及期末库存。未用库存退料与边角料分别记录，经核实的木质环境排放单列。以同一截止点采用互不重叠的记录，即使期末库存后来运出。将质量差与合成测量不确定性比较，调查未匹配质量并披露未决量。胶黏剂、紧固件及饰面材料不纳入木材平衡。 | wood_oven_dry, cp_stock_frame_mass, cp_job_consumables, cp_residual_fates | 木材等效绝干质量差 kg 及其说明、不确定性和去向台账 | usda-fpl-moisture, hse-wood-dust |
| attributed_power | grid_electricity | 将直接归属且未重复的电量与各合格订单在剩余计量池中的用电份额相加。对共用的活跃负荷，用计量池电量乘以合格对象的因子值并除以同一时间窗内所有合格及其他参与方的因子值之和。待机及公用负荷另按可靠凭证核对。每项表计边界只计一次。 | cp_job_equipment, cp_order_acceptance | 可归属的 kWh 以及各计量池未解或排除的量 | awisa-picture-frames, hse-wood-dust |
| reconcile_integrated_finish | 实际工序内油饰、蜡饰、涂饰用具及已核实去向 | 核对供货净量、未用库存和退回、实际领用及同一归集批次内适用返工。需要时核实供货状态产品的体积到质量换算。涂饰施用量、剩余产品、经证实固化或留存涂饰及弃置残余量采用有记录的相容基准。留存涂饰与干木台账分开。可复用棉布按有据工况和实际更换核对。使用独立实测废物移交或一条有据合并移交，并区分含涂饰剂物料与清洁木材。披露未解决差额；实际某物种排放需要实测或其他有据的匹配出口、质量、工况和治理证据。各可归属原始总量按 per_accepted_frame 的首次验收件数归一化一次。 | cp_integrated_finish、cp_job_consumables、cp_residual_fates、eligible_frame_count | 可归属供货产品或实物 kg 和独立废物 kg，并记录有证据的各去向 | mulbury-integrated-frame-finish, liberon-pure-tung-oil, liberon-black-bison-neutral |
| per_accepted_frame | 所有清单行 | 单个合格框体使用实测或有依据的归属量。对匹配且 N 大于零的批组，每项有独立凭证的交换总量除以 N，计入可归属的交接前返工，并保留交换原有单位。库存、设备计量池、残余物及验收数量均对应相同订单。 | eligible_frame_count, reconcile_owner_wood, attributed_power, cp_job_consumables, cp_residual_fates | 每个已验收服务件数对应的原单位交换量，缺失时明确标示 | unsd-cpc30, mulbury-customer-wood, usda-fpl-moisture |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_charge_title_handoff | 订单及框体资格 | 需有本项制作收费已支付的证据，并证明主要来料和产出始终归委托客户。将签署的首次交接与该框体的开口、对角线、接头和饰面验收要求对应。 | 已执行条款、已结算单列收费、保管及权属追溯、检查和交接记录 |
| dq_measurement | 木材质量及状态、用电和尺寸 | 保留日期、仪器编号和校准、分度或分辨率、净重和皮重、含水率测法和基准、数据不确定性及任何有明确依据的估值。确保木材和非木材料的净量账相互兼容。 | 原始测量记录、方法及批次和设备日志 |
| dq_cohort | 验收框体计数及所有分子 | 声明场址、作业期、开口尺寸及截面分类、木料分组、来料及饰面状态、接合路线和有记录的纳入范围。核对各分子所对应的合格订单，并核对排除项以及各共用计量池的所有使用方。无法匹配的批组标为不完整。 | 订单关系表、批组条件、测量时窗及分配核对 |
| dq_residuals | 废物、再利用、待运库存及大气排放 | 将每项实测转移与实际保管责任、状态和去向核对。将后续处理标为已核实或待确认。验证已捕集木尘、场内库存及室外排放没有重复计量，并申报各自测量局限。 | 物流标识、库存及称量记录、转移凭证、排放测法 |
| dq_identity | 原生流绑定 | 绑定前应取得直接的原生流、参考流属性和兼容单位组凭证。已知单位组仅能核实计数基准。声明测量覆盖并单列未核实的清单行。 | 已核实的原生记录以及逐行明确决定 |

## 9. 验证规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_job_eligibility | 纳入订单及参考产出 | 核实实际执行订单、单列制作收费及主要木料和新框体持续归客户所有。每一参考件须对应一个已验收的矩形空框，关联所有权、尺寸、日期和合格交接。排除开放订单、自有木料销售和无法拆分的打包订单。 | unsd-cpc30, unsd-isic4-1629, mulbury-customer-wood |
| validate_cohort_and_energy | 计算范围和计量 | 重建独立的已验收计数，并核对各活动时窗、拒收尝试、共用负荷分配、独立排除活动及物理分配因子。保留原始单位，防止分表、总表和空压设备用电重叠。 | awisa-picture-frames, hse-wood-dust |
| validate_wood_and_fate | 木材平衡及残余物 | 对同一截止点检查净重、含水率基准与换算、在制库存和实物转移。核实接收方和实际去向。分别核查已捕集木尘和室外排放，调查超出记录不确定性的质量差。 | usda-fpl-moisture, hse-wood-dust |
| validate_integrated_finish | 工序内表面处理及有证据的物料去向 | 核实合同纳入范围、实际订购涂饰、单独供应的配方和用具及有据匹配用量。将未用退回、涂饰留存、实际单独或合并废物及任何独立证实的排放追溯至正确的保管或接收路径。不得从产品安全数据表或未核平的涂饰台账推定释放。 | mulbury-integrated-frame-finish, liberon-pure-tung-oil, liberon-black-bison-neutral |
| validate_native_readiness | 覆盖度和所报告的完整性 | 区分服务和实物框体，分开记录服务方投入与客户交接。分别标明待核实的数量、物料去向和流标识。必要量测、流绑定或支持记录未解决时，应暂缓认定建模完整及原生交换验证通过。 | unsd-cpc30, usda-fpl-moisture, hse-wood-dust |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 在更广的画框研究中建模已核实的委外制作服务，分别追溯起始木料、验收框体的保管移交，以及后续运输或废物管理。 |
| allowed_use | 对特定场址及批组报告制作服务，或在开口及截面、木料状态、路线、边界及首次验收交接条件相当时进行限定比较。 |
| excluded_use | 全画框生命周期、自有木料商品制造、混合框型、装裱或透明面板安装、家具和安装业务，或通用木工平均数据。 |
| required_metadata | 车间及报告期间、来料来源及权属、单独收费范围、框体编号和总件数、规格及验收、饰面及接合路线、材料和适用能源、库存变化、实物转移及残余物流向。 |
| required_quality_disclosure | 实测和分配数量、计量覆盖、含水率及质量基准、排除及不确定性、首次接收方及已知后续处理、待核实原生流及缺失量。公开凭证不能给出代表性的场址木料含水率、成品率、用电量、耗材或木尘排放范围。 |
| update_trigger | 来料权属、计价方式、木料备料、形状、机械加工或饰面、车间边界、计量或已观察到的残余物流向改变时重新评估。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc30 | official_guidance | [联合国统计司，CPC 3.0 版说明，2025 年 6 月 30 日，第 473 和 477 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=477) | 第 88 部门关于所有权、服务费的边界及子类 88319。 |
| unsd-isic4-1629 | official_guidance | [联合国统计司，ISIC 第四版 1629 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/1629) | 明确包括木制画框制造，排除家具制造。 |
| unsd-cpc21-31914 | official_guidance | [联合国统计司，CPC 2.1 版 31914 子类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/1074/31914) | 木制画框的商品属性及与 ISIC 第四版 1629 类的对应关系。 |
| mulbury-faq | extension_guidance | [Mulbury，画框常见问题中关于客户提供自有木料的问答](https://www.mulbury.com.au/pages/faqs) | 服务方确认可以接收符合条件的客户来料。同一问答区分装裱和透明面板安装服务。 |
| mulbury-customer-wood | extension_guidance | [Mulbury，客户来料制作的已完成案例及报价方式](https://www.mulbury.com.au/blogs/helpful-tips/my-timber-picture-frames) | 客户农场及学校来料案例、收料和报价依据，未提供本路线已执行合同、价格或批组计量。 |
| awisa-picture-frames | literature | [AWISA 杂志第 50 期，关于再用木材制作画框的报道，第 26–28 页](https://awisa.com/brochure/50.pdf#page=27) | 车间直接陈述的客户来料制作及收费情况，以及设备、接合耗材和实际制作背景。 |
| soho-customer-wood | extension_guidance | [Soho Frames，圆角画框页面关于客户来料的问答](https://www.sohoframes.co.uk/framing-services/rounded-corner-frames/) | 独立服务方对客户来料制作的直接说明。圆角框产品不属于本路线。 |
| usda-fpl-moisture | handbook | [美国农业部林产品实验室，《木材手册》第 13 章，木材干燥、含水率控制与尺寸变化](https://research.fs.usda.gov/treesearch/62261) | 木材含水率的绝干质量基准与测量注意事项。 |
| hse-wood-dust | official_guidance | [英国健康与安全执行局，木尘技术资料 WIS23 第 3 版](https://www.hse.gov.uk/pubns/wis23.pdf) | 木尘产生、捕集、除尘设备和监测注意事项。职业暴露浓度不能直接量化环境排放。 |
| mulbury-integrated-frame-finish | extension_guidance | [Mulbury《相框：手工作业的耐心技艺》，表面处理说明](https://www.mulbury.com.au/blogs/general/picture-frames-the-patient-art-of-the-handmade-process) | 工坊确认天然、油饰及蜡饰框体选项，未确认所建模工单的实际配方和用量。 |
| liberon-pure-tung-oil | literature | [Libéron 纯桐油产品资料](https://liberon.co.uk/product/pure-tung-oil/) | 识别一种裸露室内木材用供货油饰产品及可能的布擦涂方式。实际用量和其他供给由场址记录确定。 |
| liberon-black-bison-neutral | literature | [Libéron Black Bison 中性抛光蜡膏安全数据表第 1 节](https://liberon.co.uk/wp-content/uploads/2016/11/LIBERON-WAX-POLISH-BLACK-BISON-PASTE-NEUTRAL-SDS.pdf#page=1) | 识别中性蜡膏供货品种。供应商资料仅用于判断可能适用，实际配方领用、组分损失和场址数量须验证。 |
