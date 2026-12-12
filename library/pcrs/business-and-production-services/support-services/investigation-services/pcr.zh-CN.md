---
pcr_id: pcr.business-and-production-services.support-services.investigation-services
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 外部受托的工作场所不当行为事实调查报告

## 1. 范围与适用性

本 PCR 适用于英国雇主向外部供应方单独委托、以书面事实调查报告为交付物的一项内部工作场所不当行为调查。雇主提交需要调查的事项并授权明确的委托范围。供应方独立于雇主的后续纪律决定，完成约定工作并交付报告。雇主确认验收同一委托的最终版本后，计为一件已完成服务。[来源：`unsd-cpc3-investigation` `uk-et-external-investigation-2026` `ibex-gale-investigations-2025`]

CPC 3.0 子类 85210 纳入客户提交事项的调查及内部调查，本 PCR 的工作场所服务范围较窄。排除警务或公共机关执法、超出本委托范围的私家侦探或安保工作、法律咨询或代理、常规人力资源管理及培训、纪律或申诉听证及决定、一般审计与理赔。机构作为雇主时可购买该服务。综合合同仅在调查、验收报告和可归属资源均可从其他工作中分离时适用。[来源：`unsd-cpc3-investigation` `ibex-gale-investigations-2025` `ons-external-investigators-2025`]

英国就业审裁庭记录显示，一家雇主按事实调查委托条款聘用 Ibex Gale，收到调查报告，要求编制衍生版本，并在其后续程序中采用该项工作。雇主的纪律评议小组另行作出结论，审裁庭事后审查雇主的应对及程序。本 PCR 将该记录用于说明实际交付的外部服务及各方职责。对特定最终版本的正式验收及实物资源数量须另有与研究匹配的证据。同一供应方的公开服务说明将调查报告和其听证、案件管理及培训服务分别描述。另有 ONS 披露为一项合并申诉购买外部人事调查服务，该披露印证存在收费采购，属于与审裁庭记录不同的委托。[来源：`uk-et-external-investigation-2026` `ibex-gale-investigations-2025` `ons-external-investigators-2025`]

## 2. 产品类别身份

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.investigation-services |
| classification_refs | CPC 3.0 85210，较窄 |
| covered_products | 英国雇主书面授权、单独向外部购买的内部工作场所不当行为事实调查，交付书面报告并经雇主验收后完成 |
| excluded_products | 公共执法、无关侦探或安保工作、法律咨询及代理、常规人事工作及培训、纪律或申诉听证及决定、一般审计和理赔 |
| representative_product | 一项雇主授权委托中，以最终书面报告交付并获验收的外部工作场所事实调查 |
| production_route | 接受授权委托 → 执行受托工作 → 编制并交付报告 → 核对最终版本及客户验收 |
| market_state | 外部事实调查已交付，委托雇主已就同一委托验收 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 向英国委托雇主提交书面报告，交付已完成的独立工作场所不当行为事实调查 |
| How much | 一个经核实的委托及其最终报告版本所对应、由雇主验收的一项已完成调查 |
| How well | 核实供应方独立提供服务的角色、约定范围、实际工作、带版本的交付记录和雇主的同一委托验收。验收针对受托服务的完成。 |
| How long or cycle | 从获授权开始外部委托至最终版本交付及雇主验收，涵盖范围内的返工与必要的结项 |
| reference_flow_link | `accepted_report` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一项已完成且最终报告已获验收的外部工作场所不当行为事实调查 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 假名化委托及各方标识, 独立供应方角色, 委托范围与授权变更, 作业期间与工作方式, 工作量汇总及地区, 最终版本及交付, 客户验收与结项状态, 资源及供应商覆盖范围 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_completed_investigation` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 根据 cp_completion，对同一经核实的委托在交付最终报告并获客户验收时计为 1 Item(s)。约定范围内的多个事项、会议、页数、复本、草稿或说明会议均不另计产出。 |
| `measure_passenger_distance` | car_travel, rail_travel | 旅客周转距离 | pkm | 按交通方式加总纳入旅客实际完成的距离。转换为车辆里程清单时匹配车辆行驶距离和有据乘员数。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已授权的外部调查委托和载明内部工作场所事实调查范围的委托条款 |
| starting_condition_role | foreground_start |
| product_classification_scope | 英国雇主就内部工作场所不当行为委托外部单独提供的商业调查服务，以同一委托中获验收的最终报告计量 |
| recursive_input_rule | 将既有内部工作成果作为起始信息。纳入外部团队本期可归属的处理工作，以及客户当期必要的投入。将外包工作与同一委托匹配，选用匹配的外包服务清单或实测的分项清单，资源仅计一次。 |
| upstream_dataset_requirement | 将有重大影响的出行、外购能源、设备及其他产品、托管或供应商服务及适用处理匹配至实测目的、单位、地区、技术和期间。 |
| disclosure | 声明授权范围与版本追溯、实际工作阶段与方式、结项证据、范围变动及未完成工作、供应方及雇主的投入、重大采购及供应商边界、遗漏及分配。 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `include_commissioned_work` | 纳入可归属的委托接收、协调、现场或远程履行、分析及报告编制、约定修订及交付结项。纳入与委托工作关联的实际出行及其他实物资源，以及受托范围内必要的雇主及供应商专门投入。排除过往事件、常规人事管理、后续程序及无关的客户活动。 | `uk-et-external-investigation-2026` `ibex-gale-investigations-2025` `ghgp-product-standard` |
| `verify_report_boundary` | 核实一项外部委托、实际事实调查工作以及雇主对交付最终版本的验收。编辑处理后的复本、拆分报告、重新开展的工作和已同意的修订均关联同一委托，纳入的工作仅归属一次。后续事项仅在独立委托、独立交付并获验收为一件不同的合格调查服务时另计。 | `uk-et-external-investigation-2026` `ibex-gale-investigations-2025` |
| `account_for_noncompletion` | 分别标识尚未结项、撤回、拒收或中止的工作，直至委托符合完成规则方可计为合格产出。保留获验收报告范围内的返工。在代表性服务组中纳入已终结且可比的未成功委托及其可归属资源用量，按同一核算期各计一次。 | `ghgp-product-standard` |

## 6. 过程清单结构

按阶段记录获准接收委托、实际现场或远程工作、分析及报告编制、交付及纳入的结项。各项有重大影响的实际实物或外购服务交换仅计一次。对适用的其他设备、现场公用工程、必要供应商作业、耗材、交付运输、设备处理及其他废物，分别记录原子交换流。对增列交换采用实测资源或服务单位及匹配的上游覆盖范围。付款、工资、押金和报销作为商务证据。清单只保留汇总工作量和假名化追溯标识。实际前景交换及其受纳环境均有证据时，记录基本流排放。

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| external_fact_finding | 完成并交付一项受托事实调查 | required | 英国外部工作场所事实调查，具备一项已完成并验收的报告 | foreground_production | 每参考流 |

### 过程：完成并交付一项受托事实调查（`external_fact_finding`）

#### 输入

##### 产品流

###### 可归属作业的外购电力（`work_electricity`）

纳入实测或可归属的供应方及必要客户活动的终端用电与场所电力。分配前扣除单独覆盖的负荷和共用电表重叠。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：由 cp_electricity 取得每参考流应归属的用电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity`
- 来源：`ghgp-product-standard`

###### 笔记本电脑生产份额（`laptop_production`）

若有重大影响，纳入实际设备应归属的生产份额，其运行纳入电力或供应商覆盖范围。重复覆盖的设备或服务投入仅计一次。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由 cp_assets 取得每参考流应归属的设备生产份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ghgp-product-standard`

###### 托管视频会议服务（`hosted_video_meeting`）

远程工作实际使用了该托管视频会议服务、影响重大且供应商清单可匹配已核实的服务小时基准时，纳入该服务。对其他外购支持活动记录其各自实测单位。

- 选定流：托管视频会议服务
- 流属性/单位：时间 / h
- 数量规则：供应商清单单位和系统边界匹配时，由 cp_supplier 取得每参考流应归属的有据供应商服务小时。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supplier`
- 来源：`ghgp-product-standard`

###### 办公打印用纸（`printer_paper`）

对实际用于范围内报告工作的纸张采用实测质量。电子交付单列为工作方式并记录实际可归属资源。

- 选定流：办公打印纸
- 流属性/单位：质量 / kg
- 数量规则：由 cp_materials 取得每参考流应归属的纸张质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ghgp-product-standard`

###### 小客车客运（`car_travel`）

有重大影响时，纳入直接归属于受托调查的已完成小客车行程，并保留相关车型及乘员证据。

- 选定流：小客车客运服务
- 流属性/单位：旅客周转距离 / pkm
- 数量规则：由 cp_travel 取得每参考流应归属的小客车客运人公里。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_travel`
- 来源：`ghgp-product-standard`

###### 铁路客运（`rail_travel`）

有重大影响时，纳入直接归属于受托调查的已完成铁路行程及相关服务和牵引方式证据。

- 选定流：铁路客运服务
- 流属性/单位：旅客周转距离 / pkm
- 数量规则：由 cp_travel 取得每参考流应归属的铁路客运人公里。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_travel`
- 来源：`ghgp-product-standard`

#### 输出

##### 产品流

###### 已完成且获验收的调查（`accepted_report`）

将雇主验收与最终报告版本和唯一授权委托关联。通过追溯标识记录交付、修订及客户结项。

- 选定流：一项已完成且最终报告已获验收的外部工作场所不当行为事实调查
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_completion`
- 来源：`unsd-cpc3-investigation` `uk-et-external-investigation-2026` `ibex-gale-investigations-2025`

##### 废物流

###### 单独收集的办公废纸（`waste_office_paper`）

可归属的单独收集办公废纸被移交至有据的处理环节时采用。其他废物和设备处理有重大影响时另行计入。

- 选定流：单独收集的办公废纸
- 流属性/单位：质量 / kg
- 数量规则：由 cp_materials 取得每参考流应归属的办公废纸质量。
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
| `subdivide_by_mandate` | 将已记录的行程、工作、采购和耗材直接归属于委托及活动。合包服务先区分范围内调查和其他业务，再归一化报告。按有据的因果驱动量分配剩余共用资源，例如实测设备使用量、工作空间占用时间或供应商工作量。分子、资源池总量、期间和该池全部使用方应相匹配。 | `ibex-gale-investigations-2025` `ghgp-product-standard` |
| `separate_versions_and_outputs` | 将同一委托中的多个事项、各次会议、修订和衍生版本作为受托调查的内部作业。保留明确的验收及委托承接关系。上述版本及后续用工决定均不另计共产品。 | `uk-et-external-investigation-2026` `ons-external-investigators-2025` |
| `reconcile_participants_and_suppliers` | 核对供应方、雇主和外包方的工作，同一共用资源或行程仅计一次。多目的出行按有据活动和行程边界划分。商务收费及报销单独保留，实物分配采用相匹配的活动日志、计量表和供应商单位。 | `ghgp-product-standard` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_completion | external_fact_finding | accepted_report | 委托、交付及验收记录 | 假名化委托、雇主和供应方标识，已核实的范围及变更，各阶段工作量和方式，报告版本、交付与验收日期及结项状态 | 匹配已授权条款、实际工作、外部交付和雇主对最终版本的验收确认。按委托核对后继或衍生版本。 | Item(s) | 各委托及版本变动 | 自协议至验收结项，另标未结及中止事项 | 纳入的工作地区，采用与研究相称的地理粒度 | 每参考流 | 委托记录、活动汇总、带版本的交付及可追溯的雇主确认 |
| cp_electricity | external_fact_finding | work_electricity | 电量记录及作业用电 | 供电地区及电压、实测 kWh、期间、电表层级、设备或区域、时长及资源池驱动量、已覆盖负荷 | 归属专用电表读数。共用负荷采用有关实测终端或设施驱动量。核对上下级电表及供应方、雇主或外包覆盖重叠。 | kWh | 各计量及工作区间 | 实际纳入活动和相匹配的电表期间 | 纳入的供应方、雇主和远程作业地区 | 每参考流 | 电表读数、终端计量、驱动量记录及核对凭据 |
| cp_assets | external_fact_finding | laptop_production | 设备台账和作业使用记录 | 设备类型、等效生产清单边界、可归属用量及生命周期或同期使用总量、使用寿命依据及已有分配 | 匹配实际设备清单，按有据使用情况分配生产份额。核对供应商提供的设备和重大后续处理。 | Item(s) | 各设备及期间 | 匹配寿命或期间的可归属使用 | 纳入的作业地区及设备来源 | 每参考流 | 资产台账、有据寿命或期间及资源池平衡 |
| cp_supplier | external_fact_finding | hosted_video_meeting | 供应商边界及实测服务记录 | 外购服务边界、供应单位及地区、对应服务时长与总量、硬件电力及网络覆盖、单独外购活动及分配 | 按委托将实际用量与供应单位及覆盖匹配。该行须采用定义匹配的服务小时。其他实测支持活动分别列示供应商投入。 | h | 各供应商期间 | 委托内实际约定工作 | 纳入的供货地区及终端 | 每参考流 | 供应商覆盖、实测活动、合同范围和重叠核对凭据 |
| cp_materials | external_fact_finding | printer_paper, waste_office_paper | 材料使用和废物移交 | 纸张品种、质量、领用和废物数量、范围、批次或作业标识和处理途径 | 将领用或库存变动与实际作业匹配，称量材料或采用有据单位质量，将分开收集的纸张废物和处理凭证匹配。 | kg | 各领用及废物移交 | 范围内实际使用和适用处理 | 纳入的作业和处理地区 | 每参考流 | 采购及领用记录、有据重量及处理凭证 |
| cp_travel | external_fact_finding | car_travel, rail_travel | 分类交通行程记录 | 假名化行程段及人员角色、完成状态、工作阶段、区域、方式、距离、相关车辆乘员数和供应商或报销标识 | 以有据实际行程段核实交通方式及目的。核对票据、供应商及报销记录去重，分开通勤和无关行程。 | pkm | 各已完成行程段 | 可归属的作业行程 | 地理区域及相匹配的运输清单 | 每参考流 | 可追溯的行程、方式、距离和适用时的乘员证据 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_accepted_mandates` | accepted_report | 每项唯一的合格委托，以作业完成、带版本的实际交付及有记录的雇主验收为依据计一次。核对版本承接及获准的范围变更。未完成或待验收的委托不进入合格计数。 | cp_completion | 已验收调查数量，单位 Item(s) | `uk-et-external-investigation-2026` `ghgp-product-standard` |
| `attribute_resource_pools` | work_electricity, laptop_production, hosted_video_meeting, printer_paper, waste_office_paper | 将直接量与各剩余资源池中按该范围的同池驱动量份额所得的分配量相加。核对同一期间的电表、供应商及设备边界。按有据使用寿命分配适用的设备生产量。分别匹配材料领用及各废物途径。 | cp_electricity、cp_assets、cp_supplier、cp_materials | 按各自分子单位计量的可归属交换量 | `ghgp-product-standard` |
| `attribute_travel` | car_travel, rail_travel | 划分其他出行目的并核对付款与行程记录去重后，按纳入人员及方式加总已核实行程段距离。仅在转换为匹配的车辆里程清单时除以有据乘员数。 | cp_travel | 各交通方式的可归属人公里 | `ghgp-product-standard` |
| `normalize_resources` | 所有清单行 | 将研究范围内的各可归属交换量除以其中为正的唯一已验收调查数。单一完成委托采用实际个案总量。代表性服务组汇总各项已终结的可比工作，包括单独记录的合格但未成功的工作，各计一次后再除以该组产出。 | cp_completion、可归属交换量 | 每参考流交换量 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_acceptance` | accepted_report | 匹配有据委托、已执行工作、交付的最终版本及雇主验收。区分报告收件、版本验收及后续使用或决定。保留版本和往来记录的追溯标识，省略报告和调查事项的内容。 | cp_completion 和受控的客户确认记录索引 |
| `quality_inventory` | 所有清单行 | 按角色、阶段、期间、工作方式和地区记录覆盖。核对主要出行、信息技术、物资及处理资料与各共用资源池。区别有据的未发生和缺少实测或供应商证据。披露假设、敏感性和剩余数据缺口。 | cp_electricity、cp_assets、cp_supplier、cp_materials、cp_travel 及资源池平衡 |
| `quality_privacy` | 所有清单行 | 清单采用假名化范围标识、工作量汇总及与研究相称的地理粒度。原始事实由授权保管人留存，分析记录省略个人详情、报告内容和具体场所信息。 | 假名化台账、阶段汇总和受控证据索引 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_scope` | 核实英国雇主的内部工作场所事实调查授权委托、独立外部供应方及可归属活动。确认单独的报告服务范围，分开后续听证、决定、法律服务、执法及常规人事活动。 | `unsd-cpc3-investigation` `uk-et-external-investigation-2026` `ibex-gale-investigations-2025` |
| `validate_output` | 核实 accepted_report 按每项委托计 1 Item(s)，客户验收对应实际最终版本。草稿、复本、合并事项、会议及衍生版本不得另计产出。未验收或中止的委托不产生获验收产出。 | `uk-et-external-investigation-2026` `ons-external-investigators-2025` `ghgp-product-standard` |
| `validate_resource_reconciliation` | 核查各分子单位相匹配、各分母为正、相关服务范围可分、资源和工作证据归属同一委托，以及各方、发票和电表之间无重复。要求每项纳入交换均可追溯，披露各不可得的重大投入或处理路径。 | `ghgp-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一项英国雇主外购并以客户验收报告完成的外部工作场所不当行为事实调查 |
| downstream_use | 用于可比雇主委托、工作量和方式组合、地区、期间及供应商覆盖范围的服务投入 |
| allowed_use | 具备同一已完成委托及验收匹配证据的合格独立商业报告服务，或由已终结可比工作组成的代表性组 |
| excluded_use | CPC 85210 通用平均值、公共执法、常规人事或法律服务、纪律处理结果和从价格推算的清单 |
| required_metadata | 假名化的范围、供应商及角色标识，各阶段及工作方式的汇总量，日期或汇总期间，验收报告版本、结项范围、资源单位、供应商覆盖及分配 |
| required_quality_disclosure | 个案或样本组范围、版本承接、任务范围和完成依据、实物数据缺口、建模工作、分配驱动量、重叠核对与敏感性 |
| update_trigger | 调查委托、报告验收规则、工作方式或工作量、地理范围、供应商或重大资源及处理覆盖变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-investigation | official_guidance | 联合国统计司，《CPC 3.0 解释性说明》，2025 年 6 月 30 日，子类 85210，印刷页 447。 https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=447 | 分类纳入客户提交事项的调查和内部调查。 |
| uk-et-external-investigation-2026 | literature | 英国就业审裁庭，合并案件 2306528/2023 及 2303830/2024，书面理由第 64、80–81、194–196、210、212 及 227 段，第 13、18、37–38、41 及 44 页。 https://assets.publishing.service.gov.uk/media/6a5797f5822fbe6b8245c9fb/Mr_Mason_v_FD_Copeland___Sons_Ltd_2306528-2023___2303830-2024_Written_Reasons.pdf#page=18 | 雇主按事实调查范围委托外部供应方 Ibex Gale，收到调查报告，要求制作衍生报告，并在后续程序中采用该调查工作。雇主纪律评议小组独立得出结论。审裁庭事后审查雇主的应对。指定最终版本的正式验收及个案实物数据需要匹配的研究证据。 |
| ibex-gale-investigations-2025 | literature | Ibex Gale，《调查及员工关系》手册，2025 年，第 2–3 页，服务及工作场所调查章节。 https://www.ibexgale.com/wp-content/uploads/Ibex-Gale-2025-Investigations-Employee-Relations-Brochure.pdf#page=3 | 供应方说明约定范围和交付报告的服务路线，将案件管理、听证及培训另列。该一般性服务说明无个案资源数量。 |
| ons-external-investigators-2025 | official_guidance | 英国国家统计局，FOI-2025-3028，2025 年 9 月 2 日，2024–25 财年答复。 https://www.ons.gov.uk/aboutus/transparencyandgovernance/freedomofinformationfoi/useofexternalorindependentinvestigatorsforinternalworkplacematters | 另一项有偿购买外部人事调查的记录，覆盖同一申诉下的多个事项。未披露获验收报告的范围、精确工时和实物清单。 |
| ghgp-product-standard | standard | 世界资源研究所及世界可持续发展工商理事会，《产品生命周期核算与报告标准》，第 6–9 章。 https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 功能、清单边界、实物采集、数据质量和分配。未提供个案实物数量。 |
