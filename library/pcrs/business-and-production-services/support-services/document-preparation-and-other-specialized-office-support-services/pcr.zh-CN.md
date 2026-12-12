---
pcr_id: pcr.business-and-production-services.support-services.document-preparation-and-other-specialized-office-support-services
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 实体私人信箱的周期性商业租用服务

## 1. 范围与适用性

本 PCR 适用于美国商业信箱运营方持续向有记录的租用方有偿提供一个已分配的实体私人信箱。运营方在有据的服务期内为租用方保留该信箱，并按约提供可用性。同一租用条款包含普通现场收件时，纳入运营方实际执行的接收、将物件放入已分配信箱的工作，以及收件所必需的关联工作或短期现场暂存。即使未收到邮件且租用方未到访，仍可按约提供已生效信箱的可用性。单独记录实际收件作业量，以及为经核实的租用方实际保留信箱的占用时间。[来源：`unsd-cpc3-mailbox-rental` `postal-connections-fy2005` `fl-second-district-mailbox-2024`]

CPC 3.0 子类 85939 明确纳入信箱租用及其他专业办公支持服务。本服务范围小于该子类。排除公共邮政信箱和其他公共邮政服务、承运方揽收与运输、转寄、外寄打包与托运、单独供应的包裹或收发室处理服务、文书编制、复印、文具与办公用品零售、不动产租赁，以及单独计价的虚拟地址或门户服务。组合协议仅在可分离实体信箱分配及其包含的收件工作，并可核对资源时适用。承运方送达现场是纳入收件作业的交接点。租用方往返行程和对收到内容物的使用在本服务边界之外。[来源：`unsd-cpc3-mailbox-rental` `postal-connections-fy2005` `ghgp-product-standard`]

三项历史资料分别证明这一商业服务的不同环节。Postal Connections 的发行人报告描述了实体信箱的周期性租用协议、商业收件业务及单列的托运和零售业务。佛罗里达州第二区上诉法院的 2024 年裁判文书回顾了运营方为商业租用方实际保留实体私人信箱，并接收物件后将其放入信箱的早期实例。另一份官方公开记录载明曾查阅签署的私人信箱租用合同，并记载一位运营方确认某信箱账户开立时收取了费用。这些资料涉及不同业务实例。将其用于确定服务边界，并另行获取与研究期对应的条款、交付记录和实物资源数据。[来源：`postal-connections-fy2005` `fl-second-district-mailbox-2024` `usdoj-paid-private-mailbox-2019`]

## 2. 产品类别身份

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.document-preparation-and-other-specialized-office-support-services |
| classification_refs | CPC 3.0 85939，较窄 |
| covered_products | 美国实体私人信箱的有偿商业租用，涵盖有据服务期内一个已分配信箱的可用性，以及合同纳入且实际执行的普通现场收件 |
| excluded_products | 公共邮政信箱、承运方揽收运输、转寄、外寄打包与托运、单独供应的包裹或收发室处理、单列的虚拟地址或门户、不动产租赁、文书编制、复印及文具或办公用品零售 |
| representative_product | 可比信箱尺寸类别和约定收件范围内，一个已分配私人信箱实际履约的一个日历月当量 |
| production_route | 核对有偿条款及实体信箱分配 → 按约提供可用性 → 发生时执行约定现场收件 → 核对交付时间、处理量及范围 |
| market_state | 由第三方按商业条款向有记录的租用方交付的租用服务，将已提供的可用性与费用核对到同一信箱租用关系 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 向有记录的租用方提供一个已分配实体私人信箱的可用性，以及租期内实际执行的约定普通现场收件 |
| How much | 一个信箱在已声明服务类别下实际交付合格分配时间的一个日历月当量 |
| How well | 将有偿协议、运营方的实际分配及状态与租用方确认或等效的租用方可用性证据相核对。依据实际服务记录核实纳入的收件工作。记录范围、正常服务时段约定、中断和变动。 |
| How long or cycle | 完整的有效分配按当地一个日历月计量。对于不足一个月的合格期间，按当月实际日历天数折算。跨月租期按日历月切分。 |
| reference_flow_link | `mailbox_month` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一个日历月当量的已交付实体私人信箱租用服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 商业运营方及假名化的场所与租用分配标识, 信箱尺寸类别, 服务及所含收件范围, 本地日历口径及实际租期, 已交付有效天数及中断, 费用核对, 实际收件工作量, 容量, 资源及供应商覆盖范围 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_mailbox_month` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 根据 cp_assignment，将完整的合格日历月计为 1 Item(s)。不足一个月时在每个本地日历月内应用 normalize_assignment_time。占用、资源及实际收件量须采用相匹配的统计边界。 |
| `measure_capacity_and_uptake` | 所有清单行 | 时间及事件数量 | day 和 Item(s) | 分开保留已安装、可出租及实际分配信箱的箱日数。独立记录收件事件及工作时间。已接收件数和已安装信箱数均不能用于衡量实际交付的分配时间。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已签署的有偿合同与经核实的实体信箱分配，明确约定可用性及任何纳入的普通现场收件 |
| starting_condition_role | foreground_start |
| product_classification_scope | 在美国运营的实体私人信箱周期性商业租用，限于在确定租期内有据分配的一个信箱，以及协议包含且实际执行的普通现场收件 |
| recursive_input_rule | 运营方采购范围内的外包现场收件时，应将同一信箱分配、期间和作业活动与供应商覆盖范围核对。前景服务产出计量一次。选用匹配的一体化供应商清单或其有据的分项清单，追加其中尚未覆盖的投入。 |
| upstream_dataset_requirement | 将实际电力、设施制造和维护、材料投入及废物处理匹配至适用的供应地区、技术、期间及处理范围。若有重大影响，匹配或建模实际使用的场所空间及基础设施，并在适用时记录其供应和寿命依据。 |
| disclosure | 声明服务类别、研究期、租用方核对、纳入的收件活动、未产生收件的已保留时间、容量及空置、实体场地及分配、排除的业务线、资产和处理证据及供应商重叠。 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `include_rental_availability` | 纳入可归属的分配、可用性、期末核对、信箱柜和可归属的场所空间、维护、资源和记录作业，以及匹配的生命周期投入和处理。将设置和结项活动归属于有据的交付期，在相应资源池中考虑可比的未履约分配和空置。 | `unsd-cpc3-mailbox-rental` `postal-connections-fy2005` `usdoj-paid-private-mailbox-2019` `ghgp-product-standard` |
| `bound_onsite_receipt` | 仅当协议包含普通现场收件且实际执行时纳入。保留可归属的接收、入箱和必要的短期暂存。分开处理承运方运输、单独采购的服务、租用方行程及其邮件使用或处置。按运营方和外包方的边界，对实际采购且纳入范围的支持服务记录一次。 | `postal-connections-fy2005` `fl-second-district-mailbox-2024` `ghgp-product-standard` |
| `verify_delivered_term` | 将运营方的实际分配历史与约定租期内租用方证据及相同商务账户相匹配。计入有据的有效可用时间，包括证据表明已提供可用性但未收到邮件的期间。产出排除未分配、停用、取消或其他未交付时段，相关资源仍须可追溯。单独的预订、发票、费用或续期记录不足以证明服务产出。 | `postal-connections-fy2005` `usdoj-paid-private-mailbox-2019` `ghgp-product-standard` |

## 6. 过程清单结构

分别保留分配及结项、信箱柜及空间供应、收件作业和记录、维护及处理证据。记录所有实际发生且有重大影响的交换，每项交换使用独立流并记录单位、场所、期间及适用性。除下列卡片外，识别尚未覆盖且有重大影响的电力、热量、燃料、用水、制冷剂泄漏、设施或备用部件、电子记录服务、外包收件、外购维护、物料、废物或直接排放。采用相同参考流归一化方法，根据证据增列相应交换。信箱柜占用空间及工作时间仅用于分配或活动计量。工资、租用费、抵扣、税费和押金作为商务信息或背景资料。替租用方暂存的来件或包裹排除在租用服务的材料清单之外。证实未发生的交换须留存依据，缺少计量时须披露。

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| private_mailbox_rental | 按约提供并核对实体信箱可用性 | required | 有据的合格有效分配，另行识别实际执行的约定收件 | foreground_production | 每参考流 |

### 过程：按约提供并核对实体信箱可用性（`private_mailbox_rental`）

#### 输入

##### 产品流

###### 外购电网电力（`site_electricity`）

将专用电表、信箱柜占用区域及记录或收件负荷与场所共用电表相核对。扣除下级电表和供应商清单的已覆盖用电后，分配余额。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：由 cp_electricity 取得每参考流应归属的电网电量，单位 kWh。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity`
- 来源：`ghgp-product-standard`

###### 可重复使用的信箱柜生产份额（`cabinet_production`）

对实际使用的信箱柜建模，核对制造、安装及维护覆盖范围。将其生产份额按有据的全寿命服务供应分配，再归属到可比的已交付服务资源池。若有重大影响，另行保留采购的备用部件及辅助设施。

- 选定流：可重复使用的私人信箱柜
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由 cp_fixtures 取得每参考流应归属的信箱柜生产份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fixtures`
- 来源：`ghgp-product-standard`

###### 可归属的记录作业用纸（`office_paper`）

纳入范围内管理工作或约定收件实际消耗、可单独识别的纸张。排除租用方来件中的纸张。

- 选定流：办公打印纸
- 流属性/单位：质量 / kg
- 数量规则：由 cp_materials 取得每参考流应归属的纸张质量，单位 kg。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ghgp-product-standard`

#### 输出

##### 产品流

###### 已交付的实体信箱租用月（`mailbox_month`）

采用已核对的、属于所声明服务类别的实际交付分配时间。收件记录证明实际收件，已付发票证明商务范围。采用彼此匹配的运营方和租用方记录证明实际交付时段。

- 选定流：一个日历月当量的已交付实体私人信箱租用服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assignment`
- 来源：`unsd-cpc3-mailbox-rental` `postal-connections-fy2005` `usdoj-paid-private-mailbox-2019`

##### 废物流

###### 整体退役的钢制信箱柜（`retired_steel_cabinet`）

退役钢制信箱柜以整柜形式移交废物处理时采用此卡。通过资产登记追溯再使用或迁移。现场拆解后释放的不同材料或废物流分别记录。

- 选定流：废弃的完整钢制信箱柜
- 流属性/单位：质量 / kg
- 数量规则：由 cp_fixtures 取得每参考流应归属的实测或有据信箱柜废物质量，单位 kg。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fixtures`
- 来源：`ghgp-product-standard`

###### 单独收集的办公废纸（`discarded_office_paper`）

用于范围内工作产生、单独收集并移交处理的办公废纸。核对处理过程及前序清单边界。另行记录其他实际废物流。

- 选定流：分类收集的办公废纸
- 流属性/单位：质量 / kg
- 数量规则：由 cp_materials 取得每参考流应归属的办公废纸质量，单位 kg。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ghgp-product-standard`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `separate_shared_service_pools` | 先将直接工作和采购归属于有据的信箱分配或业务线。按服务和资源池细分混合业务场所。依据实测信箱柜区域的楼面面积与占用时间，以及可取得的有关实测建筑负荷，归属随空间变化的剩余负荷。按有日志的工时或经资源消耗校准的实测工作量，归属共用收件和记录工作。保留其他业务线及必要供应商的可识别范围，核对各资源池已分配量和余额之和。 | `postal-connections-fy2005` `ghgp-product-standard` |
| `attribute_availability_resources` | 将同池信箱柜区域份额和支持可比租用类别的可用空置资源等固定可用性资源，按实际已交付的占用箱时归属。纳入支持本服务且具有重大影响的已安装容量待用资源，单列永久停用及供其他用途的容量。不同箱格容量差异有重大影响时，应按实体容量加权，记录各资源池和驱动量依据。将变动的收件资源直接归属于实际工作。核对全部份额，披露未分配量，检验占用率、信箱柜尺寸及重大分配选择的敏感性。 | `postal-connections-fy2005` `ghgp-product-standard` |
| `trace_assets_and_suppliers_once` | 跨期间和场所追溯设施生产、运行、维修和报废处理。在再使用或迁移后跟踪剩余寿命份额。按实际活动及覆盖范围核对采购的必要工作，确保供应商之间仅计一次。费用和邮件件数不得用于分配固定容量。纳入的收件属于组合服务；单独供应的服务应另行归类建模。 | `postal-connections-fy2005` `ghgp-product-standard` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_assignment | private_mailbox_rental | mailbox_month | 合同、分配及租用方核对记录 | 假名化场所、分配及租用方标识，实体信箱类别、约定可用性和收件工作、实际起止、中断和移交、租用方确认、费用、实付及调整 | 核对协议的实际履行、运营方状态和租用方证据，匹配相应的商务证明。计量前处理重叠并排除未交付时间。 | Item(s) | 每次分配变动及每个日历月 | 约定租期及实际交付区间，跨研究边界核对 | 纳入的运营方场所及租用方接口 | 每参考流 | 匹配的协议、实际分配历史、租用方证据及商务台账 |
| cp_site_work | private_mailbox_rental | 资源驱动量 | 场所、容量和工作日志 | 各类别的已安装、可出租、实际分配和空置箱日，信箱柜区域和共用楼面的实测面积、运营期间、分配及记录作业分钟数、实际收件事件及纳入的收件分钟数、供应商资源及匹配的资源池合计 | 核对容量与分配历史。按服务标记作业，在同一计量池、单位及期间内分配。将纳入的外包资源和供应商覆盖与运营方清单匹配。 | m2 day、day、min 和 Item(s) | 每次状态变更、工作记录及资源统计期间 | 实际运营、空置和工作期间 | 运营方空间、相关共享区域及纳入的供应商接口 | 每参考流 | 楼面测量、设施及分配登记、工作抽样或日志及供应商范围 |
| cp_electricity | private_mailbox_rental | site_electricity | 计量及电力供应记录 | 供电区域及电压，电表层级、专用及剩余电量、日期、共用驱动量及对应总量 | 将读数和发票匹配到同一期间。去除重叠，按实体信箱柜区域、实测工作负荷或场所驱动量归属剩余电量。 | kWh | 每个计量区间 | 纳入的用电期间及已核对的重叠 | 运营方及纳入范围的场所供电 | 每参考流 | 带日期的读数、供电依据和电表平衡核对 |
| cp_fixtures | private_mailbox_rental | cabinet_production, retired_steel_cabinet | 设施、供应商、维护和处理记录 | 资产类型、材料及实测质量、安装和投用日期、容量、计划和有据的总寿命、期间利用、维修、迁移、处置质量和接收途径 | 将已安装资产匹配到生产与支持清单。追溯连续使用期间并在全寿命内分配有据份额。退役资产匹配实际处理移交，缺少报废处理证据时披露。 | Item(s) 和 kg | 每项资产事件及期间 | 制造、实际使用和再使用及有据处理 | 信箱柜场所及匹配的供应和处理地区 | 每参考流 | 资产台账、材料或采购凭据、使用历史及适用的处理收据 |
| cp_materials | private_mailbox_rental | office_paper, discarded_office_paper | 材料采购、领用、使用和废物记录 | 实际用纸品种、数量及计量单位、库存变动、活动标记、分类废物质量及处理途径 | 采用领用记录或库存平衡及适用的实测质量。将分类收集的废物与处理信息匹配，并扣除供应商已覆盖部分。 | kg | 每次领用、库存周期和移交 | 实际材料使用及废物事件，核对至同一研究范围 | 运营方场所及适用的处理地点 | 每参考流 | 采购及现场使用记录、称量凭据和处理记录 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_assignment_time` | mailbox_month | 各唯一分配区间的合格有效箱日，分别除以所在本地日历月的实际天数，再对所得当量求和。各日期采用同一有据的边界口径，禁止重叠计量。核对移交和中断。按可用性条款约定的正常停业时段计入租期，排除未按约提供可用性的时间。完整合格月份计为一。 | cp_assignment、cp_site_work | 已交付日历月当量，Item(s) | `postal-connections-fy2005` `ghgp-product-standard` |
| `attribute_capacity_and_use` | site_electricity, cabinet_production, retired_steel_cabinet | 将累计设施生产及废物处理数量与有据寿命及空间资源池匹配。在全寿命范围内依据有据的可用性口径确定研究期份额，并核对再使用及迁移。按匹配的实体驱动量细分场所共用资源。将包含空置份额的固定租用资源池按池内实际占用箱日或经容量加权的占用箱日分配。按实测驱动量份额分配收件和记录的变动间接资源。归总前核对交换数量、分项和期间。 | cp_site_work、cp_electricity、cp_fixtures | 各服务类别及研究资源池应归属的用电量、信箱柜生产份额及废弃信箱柜质量 | `ghgp-product-standard` |
| `normalize_resources` | 所有清单行 | 对各纳入交换，以核对后的资源池中直接实测与分配所得数量之和，除以在相同类别、边界和期间内已交付且为正的日历月当量。保留可归属的未交付及空置资源。在无正分母的完全停用期间，单列资源，仅在明确核对后纳入更长的有据可比资源期间。 | cp_assignment、cp_site_work、cp_electricity、cp_fixtures、cp_materials | 各交换按自身分子单位计量的每参考流数量 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_assignment` | mailbox_month | 核实实体信箱已实际分配、租用方一致、协议范围、有偿租期和已交付有效时间。区分商务预订、实体可用性及实际收件。采用约定服务条件和中断证据。分析台账仅保留假名化追溯标识和汇总量。 | cp_assignment、cp_site_work 和匹配的租用方证据 |
| `quality_resource_coverage` | 所有清单行 | 将实际计量表、运行期间、空间、作业、设施、材料和废物匹配至同一租用服务边界。披露变动收件和空置，核对混合业务和供应商，并报告资源覆盖及重大缺口。不得根据历史收费、收件事件、容量计数或宣传资料推算实物数量或范围。 | cp_site_work、cp_electricity、cp_fixtures、cp_materials、供应商覆盖及分配平衡证据 |
| `quality_lifetime` | cabinet_production, retired_steel_cabinet | 区分已核实的设施事实和情景假设，披露未核实的有用寿命或处理方式，并检验有重大影响的敏感性。跨设施移转保留资产及路径证据，核实累计分配份额。 | cp_fixtures、资产和处理证据 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_scope` | 核实独立商业供应、有偿的周期性实体信箱分配及相匹配的租用方证据。查明纳入收件的准确范围及实际发生情况。排除公共邮政信箱、下游运输及转寄，以及单独出售的产品或服务。无法厘清范围的组合业务不适用。 | `unsd-cpc3-mailbox-rental` `postal-connections-fy2005` `fl-second-district-mailbox-2024` `usdoj-paid-private-mailbox-2019` |
| `validate_reference` | 确认 mailbox_month 按指定日历基准计为 1 Item(s)。重算每个合格分段，识别重叠分配，核查有效时间未超出可出租容量或合同服务期。核查收件、到访、开票和续期事件未另计产出。 | `postal-connections-fy2005` `ghgp-product-standard` |
| `validate_allocation_and_coverage` | 要求分母为正且边界匹配、采用实际工作量和空间驱动量、分子单位一致并具有所有重大交换的证据。核对租用空置及共用余额、设施生命周期份额和供应商或计量重叠。披露不可得数量和缺乏证据的流标识。解决重大缺口后才可确认完整。 | `ghgp-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 每已交付日历月当量外购的实体私人信箱的周期性商业租用服务 |
| downstream_use | 用于美国商业信箱运营方、信箱尺寸类别、地区、期间及所含现场收件范围匹配的服务投入 |
| allowed_use | 以有据的有效时间、可比容量及可归属实物清单为基础的实际已交付实体商业信箱租用服务 |
| excluded_use | 通用 CPC 85939 平均值、公共邮政服务、待售闲置容量、仅提供虚拟地址、已单购的转寄或递送，以及基于价格推算的清单 |
| required_metadata | 假名化运营场所与租用分配标识、服务类别、本地日历口径、有偿租期及履约证据、所含收件作业、已安装和可出租容量、占用、计量表及资产、物料、废物和供应商覆盖 |
| required_quality_disclosure | 不足月、中断和待核对分配、占用与实际收件量、固定与变动分配驱动量、空置、寿命及处理证据、供应商重叠、覆盖缺口及敏感性 |
| update_trigger | 实体服务类别、租用或收件范围、地区、日历口径、容量和占用、供电、设施或处理途径，以及场所或供应商边界的重大变更 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-mailbox-rental | official_guidance | 联合国统计司，《CPC 3.0 解释性说明》，2025 年 6 月 30 日，子类 85939，印刷页 458–459，以及子类 68019，印刷页 378。 https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=459 | 明确纳入信箱租用，并区分公共邮政服务。 |
| postal-connections-fy2005 | literature | Global Business Services Inc.，截至 2005 年 6 月 30 日的年度 Form 10-KSB，第一部分第 1 和第 2 项，Postal Connections 门店及产品与服务章节。 https://www.sec.gov/Archives/edgar/data/1082431/000101968707000178/globalbusiness_10ksb-063005.htm | 发行人说明商业运营方实体信箱的周期性租用协议和私人收件，另行描述转寄、托运和零售支持。证明历史运营方提供该服务，未提供与具体租用方匹配的记录或清单数据。 |
| fl-second-district-mailbox-2024 | literature | 佛罗里达州第二区上诉法院，裁判文书 2D2023-1742，2024 年 9 月 18 日，第 5 页，回顾 2010 年公布的先例。 https://flcourts-media.flcourts.gov/content/download/2440795/opinion/Opinion_2023-1742.pdf#page=5 | 商业租用方实际持有实体私人信箱，独立运营方曾现场接收并将物件放入信箱。该历史实例未提供已核实的租期、日常约定收件权利或资源数据。 |
| usdoj-paid-private-mailbox-2019 | literature | 美国司法部历史公开记录，附件 B 第 19–21 段，PDF 第 17 页。 https://www.justice.gov/usao-nj/press-release/file/1175346/dl#page=17 | 记载曾查阅已签署的实体信箱租用合同，并载有运营方确认一例有偿开立的说明。证明历史运营方与租用方的有偿服务关系。未提供完整研究期、费率或实体清单。 |
| ghgp-product-standard | standard | 世界资源研究所和世界可持续发展工商理事会，《产品生命周期核算与报告标准》，第 6–9 章。 https://ghgprotocol.org/product-standard | 功能与边界、实体活动记录、过程细分和分配以及依据披露。无默认资源数值。 |
