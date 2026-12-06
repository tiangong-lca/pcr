---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.metallurgy-machinery-manufacturing-services
status: candidate
language: zh-CN
sync_with: pcr.en-US.md
---

# 金属轧机新工作辊来料制造服务

## 1. 范围与适用性

本规则适用于独立收费的车间制造服务。由服务方以客户原已拥有、可追溯且接近成品形态的新铸铁辊坯，制成一件可单独识别的民用金属轧机专用新工作辊。自发料至首次验收交还，辊坯及制成轧辊的所有权始终归客户。可在服务方车间或客户场址内边界明确的承包作业区实施，前提是保管责任、作业责任及可归属的环境负荷均有独立记录。须以同一订单的权属、发票、成品验收和保管交接记录共同确认适用性。

联合国统计司将投入由其他单位所有、服务方从事冶金机械制造且无产出所有权的付费加工服务归入 CPC 88773。ISIC Rev.4 第 2823 类明确包括金属轧机的轧辊。完工轧辊实物属于 CPC 44320 的货物范围。印度商工部的最终裁定明确区分成品轧辊和辊坯。英国竞争及市场管理局和 Gontermann-Peipers 的资料记录了工作辊商品的商业制造和专用制品身份。来源为 `unsd-cpc-explanatory-2025`、`unsd-cpc-structure-2025`、`unsd-isic-2823`、`india-dgtr-rolls-2003`、`cma-ampco-akers-2016` 和 `gp-metal-mill-rolls`。

KÜZOCM 于 2025 年发布的单件上辊采购公告要求使用该买方的铸铁辊坯制造，并要求合格证明和质量文件，约定交付后付款。所述光面辊须经记录证实为订单要求的完整专用制品，才符合本规则。同一买方另在 3 月发布公告，将制造新上辊和处理已有下辊合并采购。AMR 的相关公告也表明，后续重车说明无法证明使用的是新坯。公开公告可用于确认采购意向和识别反例。仅在具体订单证实独立付费、所有权延续和首次验收放行后应用。Breitenbach 的完整加工服务报价也说明商业上存在接受客户辊坯的服务安排。来源为 `kuzocm-upper-roll-2025`、`kuzocm-combined-rolls-2025`、`amr-work-roll-bids-2023`、`amr-recut-bids-2023` 和 `breitenbach-contract-machining`。

排除普通货物销售或转售、服务方自有辊坯、通用轴件、仍需作业才能满足专用制品身份的坯件、整机、支撑辊、造纸辊、独立交付的处理或检验、已放行轧辊的维修或重磨、现场安装及客户的金属轧制产出。环境负荷归入有证据支持的车间服务。未完结、混合或无法识别的订单，须在有文件支持的合格部分确定后方可纳入。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.metallurgy-machinery-manufacturing-services |
| classification_refs | CPC 3.0 88773，范围更窄。CPC 44320 描述实物货物，ISIC Rev.4 2823 描述制造活动。 |
| covered_products | 以客户自有且接近成品形态的新铸铁辊坯，有偿首次制成一件民用金属轧机专用新工作辊。 |
| excluded_products | 货物销售、通用轴件或坯件、支撑辊及造纸辊、旧辊维修或重磨、仅检验或仅处理、整机供应、安装及金属轧制产出。 |
| representative_product | 一件已验收的专用工作辊制造服务，以同一件完整新辊的放行及客户保管交接记录为证据。 |
| production_route | 有记录的客户材料保管交接、可归属的车间加工、验收及交还客户。 |
| market_state | 客户始终保有所有权的已验收加工服务，工费独立列示。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 按付费工单以客户自有新铸铁辊坯制成一件金属轧机专用新工作辊。 |
| How much | 1 件已验收的制造服务，与一件新放行的完整工作辊对应。 |
| How well | 签署的验收记录可识别该件轧辊，且明确其按记录的适配类别和版本作为完整制品放行。 |
| How long or cycle | 同一订单自辊坯保管交接至首次验收交还的一个车间周期，包括放行前可归属的纠正作业。 |
| reference_flow_link | `roll_manufacture_service_out` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 金属轧机专用新工作辊来料制造服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 物品数量单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 工费明细行及合同范围; 两个交接点的所有人和服务方角色; 可追溯的辊坯和轧辊标识; 新辊坯及完整新制品状态; 工作辊适配类别及版本; 场址及报告日期; 验收放行和保管交还; 处置去向及环境负荷归属。 |

对各次验收的服务按件去重计数。对客户的轧辊称重，用于实物对账，并记入保管交还记录。轧辊质量、工费、服务到访次数及客户产量均不决定服务件数。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_accepted | 服务参考产出 | 物品数量 | item | 按订单与唯一轧辊标识对首次验收交还计数一次。检验和开票重复记录予以去重。排除拒收件、不具备成品身份的部分完工件和待放行件。 |
| custody_net_mass | 客户所有的轧辊金属及残余物 | 质量 | kg | 使用可追溯的校准称重记录并扣除皮重。验收制品净质量与包装、分类残余物分别对账。湿态称重残余物中的液体或其他材料，须以同一样本或同一批次中独立测定的数量扣除，并关联两份记录。 |
| electric_unit | 车间交流电力 | 能量 | kWh, MJ | 保留分时计量电能和供电边界。需要时以 1 kWh = 3.6 MJ 换算一次。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 客户按付费工单从自有库存发出可追溯且接近成品形态的新铸铁辊坯，并在保管交接处记录其新坯状态。 |
| starting_condition_role | 客户材料进入服务方有记录的保管范围及可归属的环境清单边界。 |
| product_classification_scope | 民用金属轧机专用铸铁新工作辊的首次车间来料制造。 |
| recursive_input_rule | 对同一标识辊坯及在制品追踪其内部流转、纠正和暂存。合并车间边界清单时抵消内部转移。 |
| upstream_dataset_requirement | 客户的产品系统对实际辊坯制造和进厂运输各衔接一次。根据实际地域、时段和计量单位分别衔接购入的前景流和环境处理服务。 |
| disclosure | 声明两个交接点及其保管方、匹配时段、实际范围、分开计量的公用工程、拒收品和残余物、外部衔接及证据缺口。 |

仅凭场址边界无法区分企业自行生产和外部委托加工。应用下列规则前，须核对交易文件和计量覆盖边界。

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_title_and_fee | 接收至交还的范围 | 核实已发近净新坯及新制品在两个交接点前后均由服务方之外的客户拥有，并核对同一合同的独立加工费。客户图样、在客户场址作业或报价中的产品描述本身均不能证明权属和应付工费。 | `unsd-cpc-explanatory-2025`、`kuzocm-upper-roll-2025` |
| b_workshop_gate | 可归属的场址清单 | 纳入收料、可归属的车间加工及辅助活动、验收、放行前纠正、可归属的残余物处理和保管期内必要的交还防护。以车间签署验收放行并向客户交还为终点。排除辊坯制造、外部货运、轧机安装及随后使用。第三方处理在实际转移点单独记录。 | `kuzocm-upper-roll-2025`、`eu-pef-2021` |
| b_finished_state | 放行适用性 | 要求有记录证明进料为新坯并在交还时成为完整的新专用工作辊。排除通用或尚未完工的坯件、已放行轧辊的重车和仍须作业才能满足专用制品身份的部分完工件。若一份合同同时包含新制和维修，仅在新辊范围有独立收费且物理环境负荷可归属时采纳。 | `india-dgtr-rolls-2003`、`kuzocm-combined-rolls-2025`、`amr-recut-bids-2023` |
| b_site_exchanges | 输入、留存及对外排放 | 对有依据的每项实际能源、材料投入、残余物及排放物质分别增加原子交换。转出处理的已捕集物和实测边界直接排放分别分类。仅凭证据认定交换不存在。保留未解决项，关键数据缺失时不得判定清单完整。 | `epa-metal-working`、`eu-pef-2021` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `roll_workshop` | 车间保管、加工与首次放行 | required | 一个边界明确的订单组，可追溯初始发料和首次验收交还，并有可归属的环境记录。 | foreground | 每参考流 |

### 过程：车间保管、加工与首次放行（`roll_workshop`）

将收料、加工与放行作为同一前景过程内相互关联的证据阶段。场址数量来自实际记录。无默认成品率、质量、能耗、用水量、排放量或残余物数量范围。

#### 输入

##### 产品流

###### 客户辊坯进入保管（`roll_blank_in`）

本项输入标识客户的库存发料。其上游制造在客户的货物产品系统中衔接。

- 选定流：接近成品形态的新铸铁工作辊坯
- 流属性/单位：质量 / kg
- 数量规则：每参考流可追溯的辊坯接收净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`kuzocm-upper-roll-2025`

###### 车间电力（`workshop_electricity_in`）

仅记录可归属于合格订单组的电量。按计量边界核实供电方式和供电市场，包括客户供电的情况。

- 选定流：电力，交流电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流经实测和物理归属的电能总量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-pef-2021`

#### 输出

##### 产品流

###### 交付的来料制造服务（`roll_manufacture_service_out`）

以有偿加工为定量参考。每件服务对应一件可识别且首次验收的轧辊。轧辊实物另记入保管台账。

- 选定流：金属轧机专用新工作辊来料制造服务
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc-explanatory-2025`、`kuzocm-upper-roll-2025`

###### 验收合格并交还的新工作辊（`accepted_work_roll_custody_out`）

服务数量之外，另行记录客户验收后的完整制品。本条目记入实物对账台账。

- 选定流：金属轧机完整铸铁新工作辊
- 流属性/单位：质量 / kg
- 数量规则：每参考流交还的可识别合格新工作辊的净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc-structure-2025`、`gp-metal-mill-rolls`

###### 退回客户保管的未用辊坯（`unused_roll_blank_return`）

已发辊坯未加工而退回时，核对退回记录与原始坯件标识。件数和实物交接须与验收放行及废物记录区分。

- 选定流：未使用的近净铸铁工作辊坯
- 流属性/单位：质量 / kg
- 数量规则：实际发生时记录每参考流退回未加工辊坯的净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-pef-2021`

###### 退回客户的拒收工作辊（`rejected_work_roll_custody_out`）

拒收辊整件退回客户保管且处置权仍归客户时予以记录。待处置的拒收件不计验收服务。手续齐全的废物转移记入废物流。

- 选定流：整件拒收铸铁工作辊
- 流属性/单位：质量 / kg
- 数量规则：实际发生时记录每参考流整件退回客户保管的拒收轧辊净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-pef-2021`

##### 废物流

###### 交付有记录接收方的铸铁切屑（`cast_iron_chips_waste`）

仅用于按材质分开并作为废物管理的铸铁切屑。声明称重基准并独立跟踪夹带的液体。出售或退回可证明为独立产品的物料时，需另行归类和评审。

- 选定流：废铸铁切屑
- 流属性/单位：质量 / kg
- 数量规则：每参考流分类收集的废铸铁切屑实测净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-metal-working`

###### 作为废物转出的拒收轧辊（`rejected_work_roll_waste`）

仅用于有文件证实作为整件废物转移的可识别铸铁拒收辊。暂存或退回的拒收辊在实际处置前按各自保管状态追踪。

- 选定流：废弃铸铁工作辊
- 流属性/单位：质量 / kg
- 数量规则：实际发生时记录每参考流作为废物转出的整件拒收辊实测净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-pef-2021`

## 7. 分配与共产品处理

识别服务订单组并完成保管台账对账后，应用下列分配规则。单一场址的作业安排不能为另一场址设定默认值。

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_direct_first | 实测与有记录的场址负荷 | 先归属互不重叠的直接记录。对于余下实测共用负荷，采用有文件支持、与同一时段全部使用方的消耗相关的物理驱动量。将直接量与分配量对照上级计量核对，并列示空闲或未归属差额。工费份额或轧辊质量本身不足以支持归属。 | `eu-pef-2021` |
| a_reject_and_correction | 相关拒收品、纠正和在制工单 | 将有证据的失败作业、纠正及其残余物归入同一验收订单组。未完成作业保留在原订单，待后续结单处理。若订单只有失败结果，则验收服务记为零，环境负荷另行评估，除非可以追溯至关联的验收订单。 | `eu-pef-2021` |
| a_custody_and_fate | 所有权延续与残余物 | 将轧辊交还记为客户材料保管的转移，不按可销售共产品分摊示意性的服务负荷。残余物即使有回收价值，也须记录其权属和处理。确定存在真正的独立共产品时，须在声明结果完整前明确其角色、接收方和研究的分配规则。不得计入假设的回收收益。 | `unsd-cpc-explanatory-2025`、`epa-metal-working`、`eu-pef-2021` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_work_order | roll_workshop | 服务适用性与验收件数 | 合同、分项发票及保管记录 | 订单及工费行、所有人、服务方、辊坯标识及进料状态、关联轧辊标识及适配版本、交接时间、验收状态、实物接收方 | 逐件核对初始发料、工费记录与首次签署放行，另行记录例外。 | item | 每次发料与放行 | 从首次接收到验收交还的已关闭订单组 | 实际服务方车间，或客户场址内边界明确的承包作业区 | 汇总匹配且已结单的订单组中各件验收服务。 | 已签署的交接单、关联的坯件与轧辊标识、单列的工费和权属条款 |
| cp_roll_metal | roll_workshop | 金属保管与对账 | 经校准称重票据及库存记录 | 订单和批次、制品状态、称量质量和皮重、留存及退回材料、分期库存、测量不确定性 | 接收、退回、放行称重记录关联同一保管台账。区分制品或金属净质量、包装、夹带液体和另行分类的残余物。 | kg | 每次转移及库存结转 | 与订单接收和结束匹配，包括有记录的期初在制品 | 独立记录的库存与交接点称重 | 按订单核对期初库存、接收、制品放行、退回、实测残余物及期末库存。 | 秤具校准、成对毛重和皮重记录、保管记录及有据可查的质量差额 |
| cp_workshop_energy | roll_workshop | 电能 | 电表层级与区间读数 | 电表、上级表、供电类别、地域、计量时段、实测 kWh、订单和全部供电对象、物理驱动量、不确定性 | 核对电表，直接和共用负荷各计一次。对剩余实测共用负荷使用直接计量数据或合理的物理驱动量。 | kWh | 各匹配计量区间 | 对应已结单订单组的车间作业时段 | 可归属于服务方的负荷与场址辅助活动 | 将互不重叠的可归属电量汇总后除以订单组验收件数。未解的部分作为数据缺口。 | 电表记录、对账、用电对象记录和供电凭证 |
| cp_disposition | roll_workshop | 实测残余物与直接排放 | 废物联单、物料登记册及环境监测记录 | 订单组、物料流、质量和皮重或排放物质量、环境介质、暂存量、权属及去向、接收方、测量方法 | 按每个实际分类流追踪处置与测量情况。直接排放采用独立的环境记录。 | 各原子流的原始单位 | 每次转移及每个监测时段 | 订单组时段，未处置库存独立结转 | 作业车间与有记录的首次转移接收方 | 按具体流及去向汇总无重叠数量，不将实物转移计为直接排放。 | 匹配的联单、校准测量、采样或许可记录及保管交接 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_accepted_count | roll_manufacture_service_out | N 为满足条件的工费行对应的各件首次验收并交还的轧辊数量。排除未完工、暂存、拒收件及重复记录。归一化数据集要求 N 大于零。 | cp_work_order | N 件验收服务 | `unsd-cpc-explanatory-2025` |
| c_normalize | 所有清单行 | 将各可归属订单组总量除以同一个 N。服务行是 N 除以 N。保留原始测量和各行分子单位。 | cp_work_order, cp_roll_metal, cp_workshop_energy, cp_disposition | 每参考流的交换量 | `eu-pef-2021` |
| c_metal_closure | roll_blank_in, accepted_work_roll_custody_out, unused_roll_blank_return, rejected_work_roll_custody_out, cast_iron_chips_waste, rejected_work_roll_waste | 采用一致的金属净质量基准，从期初库存和发料金属之和扣除验收、未用退回、拒收退回、废物、其他实测金属排放及期末库存。将差额与有文件支持的测量不确定性比较。液体单独核对。 | cp_roll_metal, cp_disposition | 无法解释的金属净质量差额及不确定性，单位 kg | `epa-metal-working`、`eu-pef-2021` |
| c_meter_remainder | workshop_electricity_in | 从共用计量总量减去已直接归属的计量值。将非负剩余量乘以该订单的物理驱动量在全部匹配负荷中的份额。再加上无重叠的直接量。声明并解决未匹配差额后方可判定完整。 | cp_workshop_energy, cp_work_order | 可归属订单组用电量，单位 kWh | `eu-pef-2021` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_order | 服务适用性 | 将新起始辊坯和完整轧辊对应到同一工费行，核实客户持续权属及签署的首次交还。权属、起始状态、收费或完成状态未明确的订单不纳入清单。 | 合同、工费行、保管记录及签署的验收单 |
| q_quantity | 分母及每笔归属交换 | 实际记录须能表征同一已结单且可识别的订单组。报告计量覆盖及不确定性，包括尚未关闭的临时分配。产量或成品率代理值、商业报价均不能替代场址证据。 | 验收件数、已核对的电表及称重记录、跨期库存衔接和质量说明 |
| q_native | 流身份、遗漏及外部衔接 | 给交换赋予链接前核实各原生流的类型、定义、属性、单位及研究中对应的供应方或接收方。保留未解决事项，并与有证据证明不存在的情形区分。 | 原生数据直读、环境记录和实际供应方及接收方对应资料 |

## 9. 校验规则

用下列规则判断数据包是否代表本规则界定的服务。计量关系通过检查本身不能证明制品适用性或清单完整。

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_eligible | 合同及交接点 | 要求同一订单具有新坯来源、客户持续权属、单独付费以及专用工作辊首次签署完成和交还记录。供应商货物采购、旧辊服务、不完整产出或权属未知时，均判定不适用。 | `unsd-cpc-explanatory-2025`、`kuzocm-upper-roll-2025`、`kuzocm-combined-rolls-2025` |
| v_count | 参考流与订单组 | 每次合格的首次交还对应一件服务，订单组验收件数须可核实且大于零。所有归一化分子采用同一时段的该分母，不以实物质量替代。 | `eu-pef-2021` |
| v_reconcile | 质量、电能与处置 | 拒收负数或重复数量。金属净质量差额须在有证据支持的不确定性内，直接及共用电能须能对账，每笔实测转移须有一个记录的去向。实测排放、废物和继续保管的实物分别报告。 | `epa-metal-working`、`eu-pef-2021` |
| v_completion_claim | 数据集限度 | 声明实际遗漏、未确认的原生或供应方衔接，以及客户是否独立衔接辊坯清单。重大缺口未解决时不得声称结果完整。不得计入未实现的服务件数、隐含收益或无法溯源的行业均值。 | `unsd-cpc-explanatory-2025`、`eu-pef-2021` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 边界明确的工作辊来料制造服务门到门前景清单，配有独立材料保管台账。 |
| downstream_use | 仅在客户实际订单具有可比性、合格证据完整且衔接关系经核实的情况下，用作 `secondary_dataset` 或 `background_dataset`。 |
| allowed_use | 在对应客户的供料和完工制品系统中，将场址服务清单计入一次。 |
| excluded_use | 完整轧辊货物的摇篮到大门结果、金属轧制产出、维修、通用轴件或坯件加工，以及适用性或实物证据不可比的跨场址外推。 |
| required_metadata | 场址与时段、合同模式及工费关联、辊坯和成品身份及状态、权属与交接点、验收件数、计量边界、废物去向及衔接依据。 |
| required_quality_disclosure | 报告未解决的身份、缺失的实测流、共用负荷归属方法、质量差额和不确定性以及不完整的上下游衔接。公开来源未建立可归属的默认数值。 |
| update_trigger | 场址、保管或工费模式、物料或制品状态、验收交接点、负荷归属、残余物去向或原生衔接发生变化时重新评估。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-explanatory-2025 | official_guidance | [联合国统计司 CPC 3.0 注释，2025 年 6 月 30 日，第 473 及 483 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 第 88 部门的权属和计价规则及 88773 服务范围。 |
| unsd-cpc-structure-2025 | official_guidance | [联合国统计司 CPC 3.0 分类结构，2025 年 6 月 30 日，44320](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Structure_30Jun2025.csv) | 对应实物制品的货物类别。 |
| unsd-isic-2823 | official_guidance | [联合国统计司 ISIC Rev.4 第 2823 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2823) | 包含金属轧机及其轧辊的制造活动。 |
| india-dgtr-rolls-2003 | official_guidance | [印度政府 2003 年 7 月 2 日最终裁定，第 C.4(ii)–(iii) 节](https://dgtr.gov.in/sites/default/files/2024-06/Final-Finding_8.pdf) | 区分完整轧辊制品与辊坯，货物供应属于独立范围。 |
| cma-ampco-akers-2016 | official_guidance | [英国竞争及市场管理局的 Ampco-Pittsburgh/Åkers 裁决，第 25–30 段](https://assets.publishing.service.gov.uk/media/5704d9bd40f0b6038500004b/Decision_160226_-_AmpcoAkers.pdf) | 实际商业工作辊类别与定制制造。 |
| gp-metal-mill-rolls | extension_guidance | [Gontermann-Peipers 轧辊产品组合的工作辊部分](https://www.gontermann-peipers.de/en/rolls/) | 制造商记录的商业制造以及工作辊作为独立制品的身份。 |
| kuzocm-upper-roll-2025 | extension_guidance | [KÜZOCM 在 Tender.Pro 的 1040850 号采购公告，2025 年 5 月 6 日，第一个标项及付款条件](https://www.komtender.ru/tender/2316417706) | 所链接原公告导出件由买方编制。采用买方辊坯单独制造上辊，并要求合格文件。无可核实的中标或实际放行。 |
| kuzocm-combined-rolls-2025 | extension_guidance | [KÜZOCM 在 Tender.Pro 的 1017928 号采购公告，2025 年 3 月 13 日，第一个标项](https://www.komtender.ru/tender/2351027508) | 所链接原公告导出件由买方编制。同一合并要约中区分新上辊制作和旧下辊处理。 |
| amr-work-roll-bids-2023 | extension_guidance | [AMR 在 B2B-Center 的 3468400 号公告，2023 年 10 月 23 日](https://www.b2b-center.ru/market/view.html?id=3468400) | 以委托方辊坯制造工作辊并就作业对价征集报价，归档显示零份应标。 |
| amr-recut-bids-2023 | extension_guidance | [AMR 在 B2B-Center 的 3478505 号公告，2023 年 11 月 1 日](https://www.b2b-center.ru/market/view.html?id=3478505) | 相关重车采购。工单描述本身不能证明投入是新坯。 |
| breitenbach-contract-machining | extension_guidance | [Breitenbach 合同加工服务，部分和完整加工](https://www.breitenbach.de/en/turning) | 使用客户所供坯料进行完整加工的一般商业要约。 |
| epa-metal-working | official_guidance | [美国环保署工业污染预防与能源效率评估指南，第 5.4.1–5.4.2 节](https://www.epa.gov/system/files/documents/2021-07/pretreatment_industrial_assessments.pdf) | 合同加工车间背景及有测量依据的不同环境清单和废物流类别，不采用默认数量。 |
| eu-pef-2021 | method_factor | [欧盟委员会建议 (EU) 2021/2279，附件 I 第 3.2、4.2、4.5–4.6 节](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A32021H2279) | 通用前景清单、过程拆分、物理归属和数据质量方法。 |
