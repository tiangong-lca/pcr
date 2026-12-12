---
pcr_id: pcr.business-and-production-services.support-services.executive-retained-search-services
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 单个岗位的已完成保留费制高管寻访服务

## 1. 范围与适用性

本 PCR 适用于外部寻访机构独家受托，为一个明确的高管或高级管理岗位空缺提供寻访服务。即使客户未录用人员，该机构仍可就寻访工作收取专业服务费。机构与客户确定岗位画像，主动识别和联系潜在人选，依据岗位画像评估候选人，并提交保密候选人短名单与评估记录。纳入委托期内依据合同完成并有记录的面试协调、录用条件协商支持或结项工作。候选人选定及任命由客户决定。［来源：`unsd-cpc3-retained-search`、`cornell-search-firm-guide`、`fresno-fire-chief-search-2022`］

只有能够证明已交付约定寻访成果并获得客户验收的岗位任务，才计为一项已完成服务。客户验收合同约定的交付物并记录未录用结果时，亦可构成一次已完成的寻访。取消、暂停、客户独立补岗或最终账单均不足以单独证明产出。排除仅在录用成功时付费的职业介绍、临时任命及临时用工、客户自行开展的招聘、未独立约定和验收产出的多岗位打包委托、入职流程、雇员工作及任职后跟进。验收后按保证条款开展的替代寻访作为原服务的独立返工记录，本 PCR 不增加产出数量。［来源：`unsd-cpc3-retained-search`、`cornell-search-firm-guide`、`tamus-gallagher-retained-agreement-2022`］

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.executive-retained-search-services |
| classification_refs | CPC 3.0 85111，较窄 |
| covered_products | 一次由外部机构独家提供、客户已验收的单个高管或高级管理岗位保留费制寻访 |
| excluded_products | 仅成功后付费的长期录用介绍、客户自行招聘、临时用工、未独立验收产出的多岗位打包委托、中止任务、入职和独立的任职后服务 |
| representative_product | 一次已验收的高级岗位保留费制寻访，已交付保密短名单、候选人评估和合同约定的结项成果 |
| production_route | 确认岗位及保留费制委托 → 调研并接触候选人 → 筛选与评估 → 提交保密短名单 → 完成并记录约定的结项 |
| market_state | 已完成的保留费制寻访服务，单个岗位的约定交付物已获验收 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 交付一次包含保密候选人评估且已验收结项的外部保留费制高管寻访 |
| How much | 一个明确高级岗位空缺的一项已验收委托 |
| How well | 客户确认约定的筛选工作、保密短名单及评估的交付记录和约定结项工作均已完成，并记录最终处置结果 |
| How long or cycle | 自获授权启动具体岗位任务至交付和完成合同结项后获得客户验收的实际期间，包括验收前的重复工作 |
| reference_flow_link | `completed_search` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 单个岗位的已完成保留费制高管寻访服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 假名化委托和岗位空缺标识; 岗位级别; 约定地域及招聘渠道; 独家委托和费用不以录用为条件的证据; 实际启动、交付和验收日期及凭据; 筛选标准和实际工作量及计数规则; 合同约定的结项及录用或未录用的处置结果; 取消、重启或保证服务状态; 机构及客户必要协作活动的分工; 远程、现场和出行覆盖; 供应商与共用资源覆盖 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `search_count` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 采用 cp_search，每个已交付并验收的委托与岗位空缺组合计一次。潜在人选、面试、短名单版本、收费节点和任命作为工作量、商务或结果记录。重复轮次消耗计入该参考流。 |
| `travel_units` | air_travel, car_travel | 旅客周转距离 | pkm | 按每个行程段距离乘以该段纳入旅客数计算人公里。采用车辆公里清单时，使用经核实的乘员数进行匹配。核对分段行程，避免重复计算人公里与车辆公里。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已签署的单岗位委托，明确岗位要求、独家安排以及约定寻访工作费用不完全取决于客户是否录用的条款 |
| starting_condition_role | foreground_start |
| product_classification_scope | 独立的保留费制高管寻访服务，涵盖一个明确的岗位空缺，直至约定交付物交付、结项并由客户验收 |
| recursive_input_rule | 以往寻访报告或可复用的潜在人选记录作为起始信息。纳入本委托的共享系统用量和实际工作，独立购入的支持服务仅追溯一次。除非客户记录显示原委托或继任委托延续同一工作，否则将独立中止任务及其已记录负荷分开保存。 |
| upstream_dataset_requirement | 按实际用电、设备生产、寻访平台及运输资源匹配供应地域和技术。核对实际购入支持服务的覆盖范围，避免重复计入供应商已覆盖的运行活动。 |
| disclosure | 委托及岗位空缺标识、实际活动和验收时间、筛选与淘汰工作量、取消或重复工作、范围分工、数字基础设施与出行覆盖、共用资源分配和缺漏记录 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `boundary_search_work` | 纳入从岗位说明和画像确认起的委托工作，包括调研、约定的广告、接触、筛选、核验、短名单提交、合同约定的面试或谈判支持以及结项。纳入实际发生的各轮工作，包括对拒绝参与或被淘汰潜在人选投入的时间和资源。保留同一岗位对应的交付与验收记录。 | `unsd-cpc3-retained-search` `fresno-fire-chief-search-2022` `tamus-gallagher-retained-agreement-2022` |
| `boundary_responsibility` | 纳入机构中可归属的运营活动，以及交付委托寻访所必需的客户或候选人资源，例如联合岗位说明会或获批的面试出行。单独保留由客户独立开展的寻源、最终录用决定、劳动合同、入职和后续雇员活动记录。分别核查服务交付与购买方独立发生的额外资源，保持可比性并防止重叠。 | `cornell-search-firm-guide` `fresno-fire-chief-search-2022` `tamus-gallagher-retained-agreement-2022` |
| `boundary_completion` | 相同岗位和延续委托下约定的暂停或重复轮次仍归属该委托。已终止且无约定交付成果获得验收的委托，其参考产出为零，另行保存相应资源记录。重新启动时，依据用于证明工作延续的记录和资源谱系确定归属已完成委托的早期工作，并核对每条纳入记录仅计一次。无此延续关系的新委托另立记录。后续保证服务单独记录并关联原委托，明确自身截止时间且不新增产出。 | `tamus-gallagher-retained-agreement-2022` `fresno-fire-chief-search-2022` `tamu-single-role-search-2017` `ghgp-product-standard` |

## 6. 过程清单结构

采用一个前景寻访过程，分别记录岗位说明、调研和接触、筛选和核验、短名单和面试支持以及结项。候选人文件和短名单副本是该过程的内部工作证据。实际发生且有证据的重大外购广告、核验、视频会议或其他辅助服务、铁路或住宿服务、公用工程、耗材和废物应纳入清单，每种实际流分别建交换记录并注明供应商覆盖。仅在有实际前景交换证据且明确受纳环境时记录直接基本流排放。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retained_search | 执行并完成受托高管寻访 | required | 一个符合条件且交付物已验收的单岗位委托 | foreground_production | 每参考流 |

### 过程：执行并完成受托高管寻访（`retained_search`）

#### 输入

##### 产品流

###### 办公和终端用电（`work_electricity`）

归属机构及执行必要寻访工作的有关场所的电网用电。按实际供电拆分，核对上下级电表覆盖。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：由 cp_resources 获取的每参考流计量与分摊电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_resources`
- 来源：`ghgp-product-standard`

###### 笔记本电脑生产份额（`laptop_share`）

若单独建模，则计入各台用于寻访的笔记本电脑的有据生产份额。运行用电仍归入计量电力或已覆盖的供应商清单。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由 cp_assets 获取的每参考流应归属笔记本电脑生产份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ghgp-product-standard`

###### 托管招聘平台服务（`hosted_recruitment`）

实际使用托管招聘平台且可核对其覆盖范围时纳入。租户服务期间的用量可按有据供应商清单单位的份额表示。费用、登录数或发票项目均不足以单独确定该份额。

- 选定流：托管招聘平台服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由 cp_hosting 获取的每参考流供应商清单单位分配份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_hosting`
- 来源：`ghgp-product-standard` `tamus-presidential-search-order-2023`

###### 寻访相关航空客运服务（`air_travel`）

纳入有据的约定寻访工作及面试航程。航线和舱等会影响上游清单时，分别保留相关假设。排除通勤与搬迁。

- 选定流：航空客运服务
- 流属性/单位：旅客周转距离 / pkm
- 数量规则：由 cp_travel 获取的每参考流应归属航空旅客人公里。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_travel`
- 来源：`tamus-gallagher-retained-agreement-2022` `fresno-fire-chief-search-2022` `ghgp-product-standard`

###### 寻访相关乘用车客运服务（`car_travel`）

纳入有据的约定寻访工作及面试乘用车行程。按车辆及实际乘员数匹配所选清单，排除通勤和搬迁。

- 选定流：乘用车客运服务
- 流属性/单位：旅客周转距离 / pkm
- 数量规则：由 cp_travel 获取的每参考流应归属乘用车旅客人公里。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_travel`
- 来源：`tamus-gallagher-retained-agreement-2022` `fresno-fire-chief-search-2022` `ghgp-product-standard`

#### 输出

##### 产品流

###### 已交付并验收的寻访（`completed_search`）

客户收到并验收约定的短名单、评估与结项成果时，已完成服务离开供应方边界。保密记录应受访问控制，清单仅提供可追溯的假名化链接。

- 选定流：单个岗位的已完成保留费制高管寻访服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_search`
- 来源：`unsd-cpc3-retained-search` `cornell-search-firm-guide` `fresno-fire-chief-search-2022`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `allocate_to_assignment` | 以委托及岗位空缺标识归集直接记录的资源。将入选和未入选候选人的寻源、评估及结项活动计入同一寻访。候选人数和时间用作工作量证据。短名单、人员、任命、付款及复用文件均不作为独立共产品。 | `unsd-cpc3-retained-search` `fresno-fire-chief-search-2022` `ghgp-product-standard` |
| `allocate_shared_work` | 对有据可拆分的共用工作、场所和供应商资源池优先拆分。采用与该资源池和期间一致的因果驱动量分配剩余负荷，例如可归属的设备使用量、工位占用时间、计量的平台资源需求，或对于确实由工时驱动的办公资源池使用记录的顾问工时。分母纳入全部使用方，包括未结束寻访、中止寻访及非寻访活动。记录排除项、未分配余额及重大备选驱动量的敏感性。客户费用均分和候选人数不得替代资源用量。 | `ghgp-product-standard` |
| `reconcile_reimbursement` | 按凭据或行程段、角色及服务期间核对运输或支持服务采购并去重。对客户直接支付、机构支付、报销及已包含在服务费中的记录，只计一次底层实物交换。供应商清单已包含的交换，应先核对覆盖范围再添加单独资源。服务费、节点付款、费用报销和雇员薪酬属于会计记录。 | `tamus-gallagher-retained-agreement-2022` `tamus-presidential-search-order-2023` `fresno-fire-chief-search-2022` `ghgp-product-standard` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_search | retained_search | completed_search | 已签委托、阶段台账及交付验收证据 | 假名化委托和岗位空缺标识、费用和独家条款、岗位说明和必要节点、带日期的活动及范围变更、交付版本、签收和验收、结果、暂停、重复轮次、取消或保证服务链接 | 按唯一标识将各阶段与处置记录和约定交付物及客户验收核对，核实活动执行者，保留受访问控制的底层记录。 | Item(s) | 每项委托及范围或验收事件 | 自启动至结项验收 | 机构与客户必要协作界面 | 每参考流 | 已签条款、经批准岗位说明和实际交付对应的带日期验收记录 |
| cp_resources | retained_search | work_electricity | 电表和使用时间记录 | 场所、供电和期间、电表层级和 kWh、无法直接计量电量时的实测运行功率与设备运行时间、分角色和阶段的工时及占用时间、资源池总量和覆盖范围 | 提取可归属的读数并核对场所记录。适用时，将记录的运行时间与实测负荷积分，随后按一致分母分配剩余资源池。 | kWh | 每个期间和场所 | 实际受托活动期间 | 机构与执行必要协作的客户场所 | 每参考流 | 表计或测量和界定范围凭据、时段记录及分割核对 |
| cp_assets | retained_search | laptop_share | 资产台账和使用记录 | 设备型号、生产清单范围、寿命使用量或独立测量的清单期间份额、委托用量和同基准总用量 | 匹配实际设备与生产清单，采用有证据的累计寿命使用量或已核对的期间份额，跟踪既往分配。 | Item(s) | 每台设备及各期间 | 实际委托活动并核对设备寿命使用 | 机构与执行必要协作的客户场所 | 每参考流 | 资产台账、使用日志、寿命或期间证据及分配台账 |
| cp_hosting | retained_search | hosted_recruitment | 供应商边界和租户资源记录 | 租户或工作负荷标识、地域及期间、计量的处理或存储需求、相匹配的资源池总量和单位、供应商对运营、网络及硬件的覆盖范围 | 对同一技术和期间匹配需求及供应商覆盖范围。驱动量不同时分别保留各组成部分的份额，核对与单独记录资源的重叠。 | Item(s) | 各供应商期间 | 实际归属委托的托管期间 | 声明的服务商和数据处理地域 | 每参考流 | 供应商清单的单位定义和范围、工作负荷日志及核对后的活动量 |
| cp_travel | retained_search | air_travel, car_travel | 会议行程、凭据与报销台账 | 委托及出行人角色、约定活动、唯一行程段标识、实际完成情况、交通方式及档次、实测或有据的起终点距离、乘员、付款方、退款和供应商覆盖 | 将实际完成的行程段与约定活动匹配，核对同一行程段所有支付和报销记录。按有据的实物归属分摊多目的行程。 | pkm | 每个实际完成的行程段 | 至完成时实际发生的寻访工作期间 | 纳入的全部行程地域 | 每参考流 | 带日期行程凭据与距离基准、乘员和覆盖信息及去重核对 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `attribute_electricity` | work_electricity | 汇总直接计量电量、单独实测终端负荷乘以使用小时数所得的电量（若负荷以瓦计量，则乘积除以 1000），以及剔除下级重复计量后的应分配电表余额。各期间的余额乘以委托驱动量除以同一资源池总驱动量。 | cp_resources | 每参考流应归属电量（kWh） | `ghgp-product-standard` |
| `attribute_assets_and_hosting` | laptop_share, hosted_recruitment | 用委托设备用量除以有据的设备寿命用量计算生产份额，或将已核对的期间生产份额乘以期间内配对用量份额。托管清单各资源和期间按照应归属用量占匹配总用量之比分摊。分母须匹配且为正，并核对分配份额。 | cp_assets, cp_hosting | 每参考流应归属的物品份额 | `ghgp-product-standard` |
| `attribute_travel` | air_travel, car_travel | 将实际纳入人公里按方式去重并按有据的目的分配后加总。适用时，依据有据乘员数关联匹配的车辆清单，保留原始人公里基准。 | cp_travel | 每参考流应归属出行量（pkm） | `tamus-gallagher-retained-agreement-2022` `ghgp-product-standard` |
| `normalize_assignment` | 所有清单行 | 汇总已完成委托的交换，包括未通过筛选的候选人所对应的活动与验收前关联的重复轮次。对同类委托组按实际归属资源总量除以范围可比、符合条件且已完成的唯一委托数量，分母须为正。中止委托和后续保证工作继续保留可追溯的独立记录。 | cp_search、已归属的交换量 | 每参考流的交换量 | `ghgp-product-standard` `tamus-gallagher-retained-agreement-2022` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_acceptance` | completed_search | 核实委托、各项约定交付记录的版本及独立的客户验收。寻访机构委任或人员录用公告可用作节点证据，不能替代交付物验收凭据。 | cp_search、客户方验收、已签委托及匹配的寻访标识 |
| `quality_coverage` | 所有清单行 | 保留期间、地域、技术、供应商范围及工作量证据。比较相当的岗位级别、寻访范围、工作方式和出行条件。记录数据缺口及重大排除项，分别处理缺失和有据证实未发生的活动。 | cp_resources、cp_assets、cp_hosting、cp_travel |
| `quality_privacy` | 所有清单行 | 前景数据包仅保留假名化追溯标识和工作量汇总。受限候选人记录由获授权的保管人保存。 | 假名化记录导出及受限证据台账 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_retained_mandate` | 要求已签证据确认单个岗位空缺、独家安排和不以录用为条件的寻访专业费。拒绝仅成功后付费的职业介绍、人员供应、客户独立招聘和无法拆分的多岗位委托。 | `unsd-cpc3-retained-search` `cornell-search-firm-guide` |
| `validate_assignment_output` | 核对 completed_search 恰为 1 Item(s)，且委托、岗位空缺标识在合同、交付和验收记录中一致，实际结项符合约定处置方式。只有已签采购文书、任命公告、最终发票、暂停或终止而无验收证据时，不予计量产出。核对重启工作、重复轮次及保证工作记录，拒绝重复参考产出。 | `cornell-search-firm-guide` `fresno-fire-chief-search-2022` `tamus-gallagher-retained-agreement-2022` `tamus-presidential-search-record-2023` `tamus-presidential-appointment-2023` `tamu-single-role-appointment-2018` |
| `validate_assignment_inventory` | 核对可归属资源记录唯一，分配分母匹配且为正，实际各阶段均覆盖且包含淘汰人选工作，有据区分客户独立录用，并排除报销、供应商或上下级电表带来的重叠。对实质性不完整的记录标记为清单缺口并披露其可比性影响。 | `tamus-gallagher-retained-agreement-2022` `fresno-fire-chief-search-2022` `tamu-single-role-search-2017` `ghgp-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 外部保留费制高管寻访服务清单，单个岗位的一次已完成委托 |
| downstream_use | 在披露资源覆盖的可比高管招聘场景中用作外购服务背景输入 |
| allowed_use | 符合参考流定义且范围、交付和分配要求相当的独家保留费制寻访，费用独立于录用并已有验收 |
| excluded_use | 通用招聘平均值、基于费用的足迹、成功付费介绍、内部招聘、劳务派遣及使用候选人数或录用人数作为分母 |
| required_metadata | 全部参考流限定信息、工作量和范围覆盖、委托及产出验收凭据、实际场所和供应商覆盖、出行纳入情况、分配及排除项 |
| required_quality_disclosure | 测量与供应商清单局限、证据缺口及重大排除、范围与驱动量敏感性、在办、中止及保证工作的处理 |
| update_trigger | 委托范围、筛选和验收、供应商、共享资源模式、筛选渠道、工作方式、出行或平台覆盖发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-retained-search | official_guidance | 联合国统计司，CPC 3.0 版解释性注释，2025 年 6 月 30 日，子类 85111 和 85112，PDF 第 445 页。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=445 | 专业保留费制寻访阶段、费用独立于录用、客户决策、与成功付费职业介绍的区别，以及较窄范围映射的依据。 |
| cornell-search-firm-guide | official_guidance | 康奈尔大学人力资源部，《Executive Search Firms》，协议要求与保留费制和成功付费区别的常见问题。https://hr.cornell.edu/people-leaders/hiring-transitions/advertising-recruiting/executive-search-firms | 客户采购和岗位专属协议的凭据要求，以及通过费用结构和独家性区分服务。 |
| fresno-fire-chief-search-2022 | literature | 弗雷斯诺市与 Ralph Andersen & Associates 签署的顾问协议，2022 年 12 月 6 日，附件 A 第 1–4 页。https://documents.fresno.gov/WebLink/DocView.aspx?dbid=0&id=13787215&repo=LF-Repository | 已签单岗位委托条款，涵盖岗位画像、主动接触、筛选、寻访报告、收费节点、候选人费用、重复接触和结项。 |
| tamus-gallagher-retained-agreement-2022 | literature | 得州农工大学系统和 Gallagher 签署的保留费制高管寻访协议 AB0745920，2022 年 7 月 8 日起生效，条款和保证见第 1 页，签署见第 2 页。https://assets.system.tamus.edu/files/budgets-acct/pdf/SB20_Contracts/AB0745920.pdf | 已签多岗位案例支持岗位说明、筛选、提交最终候选人、账单与服务结项的区别、经批准的直接费用和替代寻访。该协议不能证明单岗位产出。 |
| tamus-presidential-search-order-2023 | literature | 得州农工大学系统向 WittKieffer 发出的采购订单 AB0776853，2023 年 1 月 10 日，第 1–3 项。https://assets.system.tamus.edu/files/budgets-acct/pdf/SB20_Contracts/AB0776853.pdf | 单个校长职位寻访采购及技术、调研和报销费用单独列项。无法验证实际实物量、独家条款或服务验收。 |
| tamus-presidential-search-record-2023 | literature | 得州农工大学圣安东尼奥分校校长寻访官方记录及机构名录，2023 年。https://www.tamusa.edu/about-us/office-of-the-president/president-search/index.html | 客户确认寻访机构为 WittKieffer，并关联岗位画像和同一职位的最终候选人遴选。 |
| tamus-presidential-appointment-2023 | literature | 得州农工大学系统校董会 2023 年 6 月 14 日会议纪要，第 136-2023 号决定，印刷第 2 页。https://hub.tamus.edu/regents/wp-content/uploads/sites/28/2024/06/2023-06-14-Special-Telephonic-F.pdf#page=4 | 受托寻访单个岗位的公开任命结果。正式服务验收与已签条款须另行取证。 |
| tamu-single-role-search-2017 | literature | 得州农工大学与 Witt/Kieffer 关于副校级管理岗位兼首席信息安全官的委托函，2017 年 5 月 24 日，第 1–3 页，7 月 7 日签认。https://spar.tamu.edu/Transparency/GetFile?dir=ContractDocs&id=8005#page=1 | 已签单岗位委托，支持在录用前开具专业服务费账单、取消时仍须支付已开账费用、同岗位重启、各方费用责任和保证工作。 |
| tamu-single-role-appointment-2018 | literature | 得州农工大学信息技术部门发布的副校级管理岗位兼首席信息安全官任命公告，2018 年 1 月 12 日。https://today.tamu.edu/news/2018/01/12/division-of-it-names-michael-sardaryzadeh-associate-vp-for-cybersecurity/ | 同一单个岗位全国寻访的公开结果。独家委托和合同交付物正式验收须另有证据。 |
| ghgp-product-standard | standard | WRI/WBCSD，《产品生命周期核算与报告标准》，第 6–9 章。https://ghgprotocol.org/product-standard | 界定边界、采集、资源归属和优先划分再实物分配的原则。无行业系数。 |
