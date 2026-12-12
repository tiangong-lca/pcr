---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-rental-and-leasing-of-other-tangible-goods-and-non-financia-c444297f
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 英国家用割草机租赁数字中介服务

## 1. 范围与适用性

本 PCR 适用于英国家庭之间租赁一台普通家用割草机的一次有偿数字平台中介服务。独立家庭出租方将割草机提供给家庭承租方，供普通家用。数字平台撮合双方并办理订单和结案。声明参考流前，应核实同一订单中的实际交付、出租方验收归还、租金结清及平台实际保留的正值报酬。CPC 3.0 子类 85660 涵盖由独立供应方提供租赁时的有偿中介业务，并明确包括家庭之间租用家用设备。本 PCR 将适用范围限定为实际完成的英国家庭之间有偿割草机租赁中介。

Hygglo 英国站商品 ddc-petrol-lawn-mower 的该商品评价中，承租人以第一人称报告实际租借并收到所列设备。该评价与平台公布的服务路径相符。按该路径，出租方确认归还后办理结案，结案后提示评价，确认归还后安排出款。平台亦公开说明误标状态可能触发出款。公开材料支持实际运营的服务路径，但无法核实该订单当事方是否以家庭身份参与、确切条款、实物归还记录、实际付款或费用。须用相互匹配的记录独立核实这些事实。早期平台流程和现行帮助资料均描述该服务路径。对实际订单使用当时适用的条款和付款记录。

家庭租赁及其实际物理活动在平台过程边界之外。排除平台自有设备或平台作为出租主体的租赁、商业或家商混合用途租赁、机动车租赁中介、设备销售、仅刊登信息及单独供应的物流、保险和支付处理。仅核算经凭证确认可归属的平台工作及其采购技术输入。清单不需记录设备操作方法、交接或归还地点的细节、用户出行或个人身份信息。

## 2. 产品类别标识

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-rental-and-leasing-of-other-tangible-goods-and-non-financia-c444297f |
| classification_refs | CPC 3.0 85660 其他有形货物及非金融无形资产的租赁中介服务，适用范围较窄 |
| covered_products | 独立英国家庭之间实际完成的一台普通家用割草机租赁的有偿数字平台中介 |
| excluded_products | 作为出租主体的租赁、商业或家庭与商业混合租赁、车辆、未完成中介的刊登、设备实物提供以及独立提供的物流、保险或金融活动 |
| representative_product | 一笔符合条件的独立订单，具有交付记录、归还验收及商业结案凭证 |
| production_route | 核实独立家庭角色，撮合订单，采集交付和归还证据，再核对结算及有记录的调整 |
| market_state | 平台实际提供服务，租赁已经完成，且在声明截止点报酬已结清 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 撮合并结案一次在声明英国市场范围内的家用割草机家庭租赁有偿数字中介交易 |
| How much | 一次独立、已完成、已验收且已财务结清的中介业务 |
| How well | 按同一合格的割草机租赁和独立家庭角色匹配实际平台行为、实物交付、已确认的归还验收、最终租金和结清的正值平台报酬 |
| How long or cycle | 从可归属的平台刊登和预订工作，经确认归还及结算，至声明截止点实际发生的异常处理 |
| reference_flow_link | `closed_mower_mediation` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已结案的家用割草机租赁有偿数字中介服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 去标识化的订单编号及英国市场; 普通家用割草机及已核实的家庭用途; 独立家庭出租方、承租方及平台角色; 平台实际订单工作; 相互匹配的交付和归还验收; 适用条款、付款方角色及已结清的平台报酬; 结算和异常截止点; 资源和供应方边界及重大缺口 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_episode` | closed_mower_mediation | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 一次独立合格业务计为一。重复订单、发票、扣款或退款记录、提醒、评价及同一连续租赁的常规延长均不增加产出。 |
| `measure_electricity` | booking_electricity, closeout_electricity | 能量 | kWh | 计量可归属用电，或以实测 kW 乘以匹配的运行时数。汇总前核对电表、资源范围、时段及重合。 |
| `measure_hosted_compute` | booking_compute | 服务时间 | h | 使用在有凭证的供应方容量类别内实际可归属的实例小时。租用天数和持有时间仅作背景信息，不用于计量平台工作量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 有凭证的英国数字平台委托，涉及一台普通家用割草机及两个独立合格家庭 |
| starting_condition_role | foreground_start |
| product_classification_scope | 可归属的刊登、物品和日期匹配、数字化交付或归还协调、付款管理、在声明覆盖期内保存凭证，以及实际结案和异常处理 |
| recursive_input_rule | 每项实际采购服务按核实边界关联一次。增列交换前核对平台自营及技术供应方的覆盖范围。 |
| upstream_dataset_requirement | 使电力及采购技术资源的地区、类别、时段和单位匹配。记录已由其他供应方涵盖的用电及设备资产。 |
| disclosure | 记录去标识化资格、供应方角色、有凭证的订单及验收、付款状态、截止点、实际资源覆盖及不确定性。发布内容不含确切地点、个人数据、单笔金额或设备活动。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_roles` | book_household_rental | 计入有凭证的独立平台为租赁一台家用割草机所提供的撮合和订单处理。家庭出租方的设备提供和承租方的实物使用在平台过程边界之外。核实实际角色，包括单独供应的平台技术。 | `unsd-cpc3-85660` `hygglo-uk-terms` `hygglo-mower-review` |
| `boundary_booking` | book_household_rental | 计入可归属的平台目录、可用日期匹配、订单处理及有记录的交付或归还数字化协调。即使平台保存相关记录，实物领取、运输和交接仍各属独立边界。 | `hygglo-workflow` `hygglo-uk-terms` `ghgp-product-standard` |
| `boundary_closeout` | reconcile_return | 计入平台实际办理的归还验收、付款核对、可留存电子凭证及适用的数字存储，以及由平台执行的个案工作。租金、平台费用、退款和税费作为背景凭证。独立资金划转、保险及其他不同服务单列。 | `hygglo-return-closure` `hygglo-lender-payout` `hygglo-uk-terms` `ghgp-product-standard` |
| `boundary_status` | reconcile_return | 独立于自动状态核对实际交付和归还验收，再将租金、出款和平台保留的正值报酬与订单匹配。单独的提前状态标记、评分或预订扣款均不能证明资格。 | `hygglo-return-closure` `hygglo-lender-payout` `hygglo-status-correction` |

## 6. 过程清单结构

对其他重大的平台交换分别记录实际数量、物理基准和匹配的上游边界。这包括重大且可归属的额外数字存储、凭证保存、数据传输、设备服务、办公场所资源及废物处理。核对凭证实际存储量和覆盖的保存时长与已纳入的供应方清单范围。采购技术须与合同范围及观测到的服务类别匹配。设备制造、使用及家庭方面的实物租用活动均在清单边界之外。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| book_household_rental | 撮合并办理家用割草机租赁订单 | required | 从可归属的刊登和可用日期处理至实际订单办理和有记录的数字化协调 | 为符合条件的租赁撮合独立家庭出租方和承租方 | 每 closed_mower_mediation |
| reconcile_return | 核对归还验收和报酬结清 | required | 至声明截止点有凭证的最终状态 | 核实合格交付、归还和结算，记录平台实际执行的结案及异常处理 | closed_mower_mediation |

### 过程：撮合并办理家用割草机租赁订单（`book_household_rental`）

#### 输入

##### 产品流

###### 平台订单处理用电（`booking_electricity`）

计入平台自营目录、撮合及订单资源可归属的用电。核对公用电表负荷及已由供应方涵盖的技术资源。

- 选定流：输送至平台订单作业场所的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：使用 cp_booking_power 的可归属计量 kWh，或实测 kW 乘以匹配的运行时数。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_booking_power`
- 来源：`ghgp-product-standard`

###### 采购的平台订单计算服务（`booking_compute`）

有实际可归属供应及匹配供应方清单的凭证时，计入采购的计算服务。划分其他商品类别的作业，核对已包含的用电与技术资源。

- 选定流：平台订单处理采购的虚拟计算服务
- 流属性/单位：服务时间 / h
- 数量规则：使用 cp_booking_compute 中匹配容量类别及供应方覆盖的可归属运行实例小时。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_booking_compute`
- 来源：`hygglo-uk-terms` `ghgp-product-standard`

### 过程：核对归还验收和报酬结清（`reconcile_return`）

#### 输入

##### 产品流

###### 平台结案用电（`closeout_electricity`）

计入可单独归属的归还和财务核对用电、电子记录处理及有凭证的更正工作。核对已在订单处理阶段计量的资源或供应方覆盖的资源。

- 选定流：输送至平台结案作业场所的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：使用 cp_closeout_power 中的可归属计量电量，或实测 kW 乘以匹配的运行时数。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_closeout_power`
- 来源：`hygglo-status-correction` `ghgp-product-standard`

#### 输出

##### 产品流

###### 已结案的割草机租赁有偿中介（`closed_mower_mediation`）

以相互匹配的记录证明平台工作、家庭角色、实物交付、归还验收及最终报酬结清后，记录一次独立业务。

- 选定流：已结案的家用割草机租赁有偿数字中介服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_closed_rental`
- 来源：`unsd-cpc3-85660` `hygglo-uk-terms` `hygglo-return-closure` `hygglo-lender-payout`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct` | 平台直接及采购资源 | 按实际供应方、作业和资源覆盖细分。独占工作量直接归属，平台自营和单独供应的技术资源仅核算一次。 | `hygglo-uk-terms` `ghgp-product-standard` |
| `allocate_shared` | 共用目录、订单和结案资源 | 对不可细分的物理总量使用有记录的因果分配因子，例如可比计算类别的实测工作量，或可比负荷下实测的人员操作系统时间。全部相关用途进入同一正值分母，并核对归属量与剩余量。费用、租赁时长和数字状态记录数不得代替资源计量。 | `ghgp-product-standard` |
| `allocate_exceptions` | 更正、失败及结案案例组 | 将平台实际办理的归还更正、延期和退款或取消工作关联原业务并去重。结案的案例组保留可比失败或取消尝试的可归属工作，并记零产出。家庭及第三方实际工作单列。 | `hygglo-uk-terms` `hygglo-status-correction` `ghgp-product-standard` |

## 8. 前景数据采集、计算与质量规则

对同一业务使用可留存、去标识化的商业记录及交付归还记录。状态更正或重开订单时，保留记录沿革，并以实物凭证核对经确认的最新状态。连续租赁的延期纳入同一产出。后续独立租赁须有本次交付、归还和财务结案证据方可计入。实际履行及归还验收仍有凭证且最终租金与平台正值报酬均已结清的，部分退款可保留一个产出。经确认未交付、已取消或完全撤销的计零。未核实的交付、归还或财务状态标为待定。代表性归一化应使用可比已启动业务的结案案例组，合格结案数须为正，失败工作的资源须计入。若重大状态或资源仍未确定，披露缺口并暂缓代表性归一化。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_booking_power | book_household_rental | booking_electricity | 电表和范围明确的订单作业记录 | 表计及供应范围、计量 kWh 或实测 kW 和匹配运行时数、可归属工作量、覆盖重合 | 将实测用量与目录及实际订单作业核对，并记录共用资源归属 | kWh | 每个相关资源时段 | 平台实际目录和订单工作 | 平台用电供应区域 | 每参考流 | 电表或实测负荷、匹配的工作量和分配凭证 |
| cp_booking_compute | book_household_rental | booking_compute | 采购计算活动及供应方记录 | 供应方范围、资源类别、实例小时、已归属工作量及覆盖资源 | 按容量类别和时段匹配实际计算用量，核对关联供应方资源与其他交换 | h | 每个适用供应时段 | 合格订单工作实际采购活动 | 供应方运营地区及边界 | 每参考流 | 实际用量记录及匹配的供应方清单 |
| cp_closeout_power | reconcile_return | closeout_electricity | 电表及平台结案作业记录 | 去标识化业务或案例组、计量 kWh 或实测 kW 及运行时长、平台结案作业、记录保存覆盖及重合 | 核对有凭证的处理或支持作业用电，剔除供应方及前序覆盖重合 | kWh | 每个适用结案时段 | 至声明截止点实际结案及异常处理 | 平台结案用电供应区域 | 每参考流 | 电表或匹配实测负荷及平台工作量记录 |
| cp_closed_rental | reconcile_return | closed_mower_mediation | 相匹配的订单、履行和商业记录 | 去标识化订单编号、家庭及用途资格、设备类别、供应方角色、订单及实物交付和归还验收、适用条款及付款方、可留存凭证和结清报酬、更正及截止点 | 跨实际订单、交付归还和已结清租金及平台报酬记录核对同一业务。对重开及更正记录去重。 | Item(s) | 每次最终结案或有凭证的更正 | 从实际订立订单至声明的最终状态 | 英国市场及有记录的家庭和平台角色 | 每参考流 | 带版本的平台记录、交付和归还验收凭证及相匹配的已结清费用和租金记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_closed` | closed_mower_mediation | 每次独立的合格业务，在截止点有平台实际中介、实物交付、归还验收、已结清租金和正值平台报酬的凭证时计 1 Item(s)。已证实的取消或撤销业务计零，未确定业务单列。 | cp_closed_rental 及同一次业务的资格、实际服务、归还和付款记录 | 独立的合格已结案中介业务数 | `hygglo-uk-terms` `hygglo-return-closure` `hygglo-lender-payout` `hygglo-status-correction` |
| `calculate_power` | booking_electricity, closeout_electricity | 加总可归属计量 kWh，或加总实测 kW 与匹配运行时数之积。汇总前按实测资源归属并剔除重合。 | cp_booking_power、cp_closeout_power 和有记录的物理分配 | 按资源及阶段划分的可归属 kWh | `ghgp-product-standard` |
| `normalize_inventory` | 全部清单行 | 对同一个案或案例组，将每类已核对物理交换总量除以对应的正值且去重的合格结案业务数，仅归一化一次。保持互不重叠的供应范围。 | 已核实并分配的物理量与 cp_closed_rental 合格业务数 | 每个声明参考流的环境清单 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_roles` | book_household_rental | 核实家庭角色及家用目的、设备资格、英国平台以及独立供应方职责。 | 去标识化、范围明确的资格与订单记录 |
| `quality_closeout` | closed_mower_mediation | 核实同一订单的实物交付、归还验收、租金结清及正值平台报酬。核实更正，发布不含个人资料、交接地点或交易金额。 | cp_closed_rental、相匹配的数字凭证、状态记录和独立履行证据 |
| `quality_resources` | 全部清单行 | 核实物理单位、过程和供应方边界、运营时段及分配基准。区分已确认未使用与未确定的资源。 | 作业场所、供应方及实测工作量记录 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | book_household_rental | 要求实际的独立英国平台中介、合格割草机，以及核实为家庭当事人并供家庭使用的租赁。排除平台作为出租主体的供货及未完成中介的刊登。 | `unsd-cpc3-85660` `hygglo-uk-terms` `hygglo-mower-review` |
| `validate_closeout` | closed_mower_mediation | 仅对实际履行的中介服务且有交付、归还验收和商业结案凭证时计 1 Item(s)。标出未解决的归还、未经核实的出款、仅取消费用及重复状态或订单记录。 | `hygglo-return-closure` `hygglo-lender-payout` `hygglo-status-correction` |
| `validate_inventory` | 全部清单行 | 要求实际可归属的中介资源、已核实的供应方覆盖、匹配的单位和正值合格业务分母。标出以付款、收费、租赁天数或未经核实数字活动为依据的用量。 | `ghgp-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一次已结案的英国家用割草机租赁有偿中介环境清单 |
| downstream_use | background_dataset |
| allowed_use | 家用割草机数字租赁中介服务的环境核算，要求履约、付款和平台边界相匹配 |
| excluded_use | 家用设备生产、出租主体服务、设备使用、私人出行、物流、金融、保险或租赁建议 |
| required_metadata | 去标识化的资格及角色、选定市场、截止点、履行与结算状态和供应方范围 |
| required_quality_disclosure | 资源证据缺口、共用资源分配、有记录的更正、取消业务及第三方重合 |
| update_trigger | 供应方角色、订单和结案证据、设备或家庭资格、平台实际工作范围或资源归属出现变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85660 | `official_guidance` | 联合国统计司《CPC 3.0 解释说明》，2025 年 6 月 30 日，第 453 页，子类 85660。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=453 | 有偿中介区别于出租供给，包括家庭间租用家用设备 |
| hygglo-mower-review | `literature` | Hygglo 英国站商品 ddc-petrol-lawn-mower，限该商品的 Reviews 栏及承租评价，访问于 2026 年 12 月 3 日。https://hygglo.com/uk/i/ddc-petrol-lawn-mower | 评价者以第一人称报告实际租借所列设备，其他商品评价另列 |
| hygglo-uk-terms | `literature` | Hygglo 英国站《使用条款》，2025 年 11 月 24 日生效，第 1 节和第 4 至 8 节，访问于 2026 年 12 月 3 日。https://hygglo.com/uk/tos | 英国各方及供应方角色、订单及不同财务与收费范围 |
| hygglo-workflow | `literature` | Hygglo 帮助中心《Hygglo 如何运作》，承租方和出租方交付、归还、付款及评价段落，访问于 2026 年 12 月 3 日。https://help.hygglo.info/en/articles/10415333-how-hygglo-works | 平台原始流程说明，将订单与实际交付和归还、付款及评价环节关联 |
| hygglo-return-closure | `literature` | Hygglo 帮助中心《怎样完成租赁周期》，承租方及出租方章节，现行修订日期 2026 年 10 月 22 日，访问于 2026 年 12 月 3 日。https://help.hygglo.info/en/articles/10566831-how-to-complete-a-rental-period | 出租方确认归还、结案后提示评价及出款资格 |
| hygglo-lender-payout | `literature` | Hygglo 帮助中心《如何及何时向出租方付款》，付款时间及费用明细章节，访问于 2026 年 12 月 3 日。https://help.hygglo.info/en/articles/10439823-how-and-when-do-lenders-get-paid | 归还、出款状态、第三方支付范围及租赁发票证据 |
| hygglo-status-correction | `literature` | Hygglo 帮助中心《误标租物领取或归还时怎么办？》，出租方及状态更正章节，访问于 2026 年 12 月 3 日。https://help.hygglo.info/en/articles/11532267-what-if-a-rental-was-marked-as-picked-up-or-returned-by-mistake | 误标状态与出款触发，以及平台更正与实物状态的区分 |
| ghgp-product-standard | `standard` | WRI 和 WBCSD《产品生命周期核算和报告标准》，2011 年，第 7 至 9 章。https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 物理归属、边界、分配及数据质量 |
