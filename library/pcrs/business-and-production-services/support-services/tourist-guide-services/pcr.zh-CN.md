---
pcr_id: pcr.business-and-production-services.support-services.tourist-guide-services
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
content_maturity: authored_methodology
---

# 公众遗产步行现场导览服务

## 1. 范围与适用性

本方法适用于由明确的供应方沿既定步行路线，面向公众提供遗产或建筑的现场引导与解说。供应方可以由雇员、志愿者或受托导览员执行，并对声明的导览服务承担责任。列入节庆活动日程的公众步行导览，包括免费场次，只要可独立证明交付，亦可适用。

CPC 3.0 子类 85962 涵盖在文化、历史、考古和自然景点提供引导和解说。本方法覆盖其中范围较窄的公众遗产或建筑步行现场导览。登山、狩猎和垂钓向导服务不属于 85962。组合并营销旅行套餐属于 85961，目的地旅游推广属于 85971，一般目的地信息属于 85972。印刷或音频自助路线、客运、遗产场所运营、餐饮和独立交付的其他活动均有各自的产出。同一主体同时提供上述服务时，只有可以区分导览场次的交付和资源边界，才单独评价该场次。来源 `unsd-cpc3-85962`。

英国国民信托于 2025 年 9 月的项目回顾记录了一场已经交付的历史步行导览，由该机构策展人 Tim 与当地历史研究者 Pauline 带领，从巴斯集会厅走到 Burdall’s Yard，沿途停驻解说从乔治时代至今的巴斯人物故事。供应方的照片显示一个团组在听取解说。Bathscape 的活动页面确认服务供应方、面向公众的免费票及 9 月 6 日的计划。活动说明预计步行导览约于 15:00 结束，而整体活动计划从 14:00 至 16:00，还包括茶点和分享故事的机会。以上为计划时间。来源未提供经证实的实际时刻、人数、资源台账或独立质量结论，上述字段须使用实际交付记录。国民信托另有单独的音频步道。Open City 报告的 308 场导览包含步行、骑行及船上导览，并单独报告印刷及音频产品；该数字仅用于说明项目层面的交付。来源 `nt-bath-history-walk`、`bathscape-history-walk` 和 `open-city-impact-2024`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.tourist-guide-services |
| classification_refs | CPC 3.0 85962，旅游导游服务（较窄范围） |
| covered_products | 由供应方沿既定公众步行路线提供的遗产或建筑现场解说与引导 |
| excluded_products | 旅行套餐运营、旅游推广、游客信息、印刷或音频自助路线、客运、遗产场所运营、餐饮、独立交付的其他活动及登山、狩猎或垂钓向导服务 |
| representative_product | 从指定起点走至声明的路线终点、实际提供遗产现场解说并完成的一场公众步行导览 |
| production_route | 筹备路线及导览交付 → 集合一个公众步行团组并进行现场导览解说 → 记录场次结果并验收交付 |
| market_state | 已交付且可识别的公众导览服务，可免费或收费 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 向公众步行团组现场提供所声明遗产或建筑内容的引导与解说 |
| How much | 按所声明的步行路线完成并通过验收的一个独立团组场次 |
| How well | 供应方记录至少一名完成导览路线的公众参与者、覆盖所声明最低内容的现场解说、团组人数符合有据可查的适用上限，并在声明的终点或按服务标准认可且有记录的等效终点完成。记录语言与无障碍承诺及任何偏离。 |
| How long or cycle | 从在实际出发点向已集合的团组开始导览，到在实际终点结束路线解说和引导。声明实际起止时间、经过时长及路线偏离情况。 |
| reference_flow_link | `guided_walk_session` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的公众遗产步行现场导览场次 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 供应方与导览员或共同导览员职责; 公众对象和核实出席人数的依据; 日期和时区; 计划和实际起止地点与时间; 交付路线及距离; 计划和实际解说内容; 语言和无障碍安排; 签到人数; 实际出发和完成人数; 人数变化时的最高同时在场公众人数; 可供名额和有据可查的适用团组人数上限; 偏离及交付验收证据; 从筹备到交付及收尾的覆盖范围; 资源及供应商边界和排除的活动 |

原生参考单位为 Item(s)，本文记作 `item`，表示场次。团组人数、人分钟、票数和路线距离表征服务特征。通过验收的每一场次计一个单位，团组人数在通过验收的范围内变化时，场次数仍为一。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | 参考产品 | 物品数量 | item | 每个经 cp_session 记录的独立合格团组场次计一次。按同一合格场次分母将清单归一至每一参考流。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 供应方已确定一项具有明确路线、解说要求、导览责任及交付标准的公众步行服务 |
| starting_condition_role | 追溯可归属的路线筹备和待命，直至导览交付，继而包括场次完成、核实及相关收尾 |
| product_classification_scope | CPC 3.0 子类 85962 内的部分服务，即公众遗产或建筑步行现场导览 |
| recursive_input_rule | 将同一场次的现场导览分包时，在可归属的采购导览服务和其底层资源清单中选择一个建模层级。将分包关联到原场次，供应方产出计一次。 |
| upstream_dataset_requirement | 匹配实际材料、能源、交通、服务及设备类型、所供单位、地理、期间和生命周期阶段。记录设备生产、运行、维修和退役并核对重叠的供应商覆盖范围。 |
| disclosure | 声明筹备、交付和收尾的边界，供应方和供应商的角色，参与者出行处理方式、分配、缺失的生命周期层以及独立活动。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_guiding | 筹备、交付与收尾 | 纳入可归属的路线与内容准备、必要踏勘、排班或出席管理、导览员及共同导览员进行的交付，以及结果记录和收尾。属于所评估服务的取消或中止场次，须纳入其筹备及待命资源。 | unsd-cpc3-85962; nt-bath-history-walk; bathscape-history-walk; ghgp-product |
| b_assets | 重要运营资源及设备 | 纳入适用的场所与充电电力、设备制造和报废份额、保养与维修、重要讲义或物料，以及实际使用的可归属预约或票务服务。逐层核查其他实际重要交换，包括供暖燃料、制冷剂泄漏、电池、印刷材料和单独处理的废物。为每项适用交换附上具体流、单位及证据。 | ghgp-product |
| b_travel | 供应方与参与者出行 | 对于筹备或交付所必需的供应方或受托导览员行程，包括以此为目的的志愿者行程，纳入有证据支持的可归属部分。兼具其他工作或个人目的的行程应使用有据可查的专用路段或应归属份额，并披露驱动因素。记录出行方式、距离和覆盖范围。参与者独立出行、住宿及其余旅程位于该导览服务之外。单独提供的客运亦位于步行产出之外。 | unsd-cpc3-85962; ghgp-product |
| b_adjacent | 遗产资产和其他服务 | 排除所解说景点的一般建设、保护和运营，以及独立入场服务、茶点、其他节庆项目及独立数字路线。导览供应方实际使用场所为导览服务时，纳入可归属份额。其他独立交付的活动若亦被评价，定义其自身产出并核对共享资源。 | unsd-cpc3-85962; nt-bath-history-walk; bathscape-history-walk; open-city-impact-2024; ghgp-product |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| prepare_walk | 筹备路线和组织交付 | required | 追踪可归属至声明步行服务的工作，包括未能开始的场次 | 路线、内容、导览准备和场次安排 | per reference flow |
| deliver_walk | 交付及结束步行导览 | required | 仅在达到声明的交付门槛时计为已完成场次 | 现场导览、出席及完成证据 | per reference flow |
| support_walk | 核算运营资源 | required | 核查实际前景及采购各层可归属的重要交换 | 量化的运营及上游清单 | per reference flow |

通过场次或资源池标识连接筹备、交付与支持。每项物理交换或采购交换只记录一次，并保留与底层活动的联系。

### 过程：筹备路线和组织交付（`prepare_walk`）

记录路线、计划内容、排班和导览员安排。将踏勘、预约、设备准备、取消或返工关联到场次或有关服务期间的资源池。记录导览及运营工时作为活动数据和可能的分配驱动因素，将相关实物或采购投入计入资源清单。

### 过程：交付及结束步行导览（`deliver_walk`）

#### 输出

##### 产品流

###### 已完成的公众遗产步行现场导览场次（`guided_walk_session`）

供应方记录步行中的引导与解说、实际出发及完成、出席人数及符合服务标准后，交付的团组计一次。多个导览员共同带领同一团组时计一次。独立带领的团组只有各自记录证明符合完成标准时方可分别计数。保留取消、未到场及其他未合格结果及其可归属资源。

- 选定流：已完成的公众遗产步行现场导览场次
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：1 item
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_session`
- 来源：`unsd-cpc3-85962`、`nt-bath-history-walk`、`bathscape-history-walk`

### 过程：核算运营资源（`support_walk`）

#### 输入

##### 产品流

###### 导览运营电网电力（`operations_electricity`）

使用电网电力时适用，包括可归属的运营场所用电及充电。在相应计量边界内识别实际电力供应，并核对设备功率与用时估算。重要的供热、燃料及其他供应形式分别记录。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：可归属电网用电量除以合格场次数。见 cp_power。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_power`
- 来源：`ghgp-product`

###### 便携式扬声器设备份额（`loudspeaker_share`）

导览服务实际使用便携式扬声器时适用。识别设备实际配置及有数据支持的生命周期层。行政用笔记本电脑、独立麦克风或可换电池等其他重要设备，若位于扬声器清单的覆盖范围之外，作为独立交换追踪。

- 选定流：便携式扬声器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：可归属的便携式扬声器生命周期数量除以合格场次数。见 cp_loudspeaker。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_loudspeaker`
- 来源：`ghgp-product`

###### 导览交付所需的导览员铁路出行（`guide_rail_travel`）

导览员或供应商实际乘坐客运铁路且有匹配的供应服务数据集时，对可归属行程适用。使用该数据集的距离口径。按相应单位如车公里或燃料消耗分别记录其他实际交通方式，并核对供应商清单中嵌套的覆盖范围。

- 选定流：铁路客运服务
- 流属性/单位：运输工作量 / passenger-km
- 数量规则：可归属铁路客运活动量除以合格场次数。见 cp_rail。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_rail`
- 来源：`ghgp-product`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_direct | 专用活动和共同交付 | 优先按可识别场次、活动或计量装置归属专用资产、数量及行程。取消、中止或失败的场次的工作保留于相匹配的服务和期间。共同带领的团组只计一次，共同导览员工时不增加产出。 | ghgp-product; nt-bath-history-walk |
| a_shared | 共用场所、导览运营、节庆及供应商 | 拆分导览交付与其他活动，并先追溯专用投入。以具有可测量因果关联的指标分配余下的共享投入，例如设备有效运行小时、共用场所面积乘以占用时长，或依据共享行政工作的日志。随团组人数变化的数量采用实际参与者暴露量或清点发放记录，固定筹备负荷按有据可查的服务责任归属。将分配份额与资源池对账。在结果受分配影响较大时检验合理的替代指标，并披露未解释的份额。票款、酬金、补助和销售收入为财务记录，清单须采用实测或有证据支持的数量。 | bathscape-history-walk; ghgp-product |
| a_assets | 设备、采购导览和出行 | 按有据可查的设备寿命及使用份额归属设备制造和退役。按适用程度纳入经常性维保及运行能耗，并移除重叠部分。按采购服务边界核对供应方和分包方的出行等资源。 | ghgp-product |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_session | deliver_walk | guided_walk_session | 排班、导览完成记录和汇总出席记录 | 场次及团组标识；供应方及导览员角色；计划和实际路线、距离、起止地点、日期、时区和时刻；按要求交付的解说；无障碍、语言和路线偏离；可供名额、团组上限、签到人数、实际出发及完成人数，若人数有变化则记录最高同时在场人数；质量标准、结果和验收证据 | 关联排班与导览结束记录，验证实际解说和路线完成，并核对公众出席及失败情况。使用匿名汇总人数，保留足以验收的可追溯证据。 | item | 每个计划团组及返工事件 | 声明的观察期与结案截止时间 | 声明的步行服务及路线变体 | per reference flow | 有日期的导览员或供应方记录及合格结案、出席证据和有日期的服务标准 |
| cp_work | prepare_walk | guide_and_operations_activity | 工时日志、行程及运营记录 | 场次或资源池标识；岗位；筹备、踏勘、导览、待命或收尾；有偿或志愿；经过小时；资源池分母；取消或返工关联 | 记录可归属工作，并在角色、服务类别和期间之间核对工时。将工时作为分配资源的活动数据。 | h | 每项活动或相匹配的工作区间 | 同一观察期，覆盖筹备与收尾 | 供应方及供应商为步行服务开展的工作 | per reference flow | 确认的排班或工作记录及与资源的因果关系 |
| cp_power | support_walk | operations_electricity | 表计、账单或设备功率日志 | 场所及供电；表计边界及区间；kWh 或功率与实测运行时间；共享分配基数；供应商覆盖范围 | 将观察到的设备功率瓦数乘以实测运行小时数，除以 1,000 得出 kWh。将推算值和实测或账单用电量核对。区分专用与共用覆盖，并确认实际发生或有证据支持的未发生。 | kWh | 每个抄表区间及重要设备变化时 | 同一观察期 | 服务准备、运营场所及充电地点 | per reference flow | 计量或供应商记录、设备日志及分配核对 |
| cp_loudspeaker | support_walk | loudspeaker_share | 资产、维保、使用和退役记录 | 资产标识和配置；供应数量；服役时间；以可比单位计的有据寿命；按服务分类的使用份额；维修、更换和退役覆盖 | 按使用台账与有据使用寿命归属。核查所连设备数据是否含维护或退役，并对缺失的重要层单独建模。 | item | 投用、变更或退役时并按期间核对 | 同一观察期及相连的资产寿命 | 实际使用的供应方及供应商设备 | per reference flow | 资产清单、有据寿命和使用情况、供应及维修和退役证据 |
| cp_rail | support_walk | guide_rail_travel | 出行日志、供应商说明或交通证据 | 行程及路段标识；关联筹备或场次；方式；有据距离口径；乘客人数；出行目的、可归属份额及其他已包含服务层 | 将行程证据和服务关联，按有据口径划分混合目的行程，并核对供应方及供应商的重复记录。 | passenger-km | 每个合格的人员行程路段 | 同一观察期以及相连的筹备和收尾 | 导览员及供应商的可归属铁路路段 | per reference flow | 有日期的出行证据、路线距离、记录的分配依据及供应覆盖范围 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_sessions | guided_walk_session | D 为观察期内去重后合格且完成的团组场次标识数。仅当书面标准允许且实际完成满足要求时，将路线调整的场次计入。保留未合格记录及负荷。D 为零或产出记录无法核对时，暂不提供归一化结果。 | cp_session | D | nt-bath-history-walk; bathscape-history-walk |
| normalize_exchange | operations_electricity; loudspeaker_share; guide_rail_travel | 对每项交换，将声明服务及观察期内可归属资源量除以 D。纳入未合格场次的可归属资源。确保筹备、交付和收尾覆盖匹配同一评估服务，并核对重要跨期活动。 | cp_session; cp_work; cp_power; cp_loudspeaker; cp_rail | 每参考流的交换数量 | ghgp-product |
| allocate_loudspeaker | loudspeaker_share | 对每台便携式扬声器，将研究期间实测的服役时间除以采用相同时间单位的有据寿命，再乘以实测或记录支持的本服务使用份额。汇总所有设备的可归属数量份额。 | cp_loudspeaker | 可归属便携式扬声器数量 | ghgp-product |
| measure_rail | guide_rail_travel | 对每个适用路段，将核实乘客人数乘以有据的铁路路段距离及可归属服务的份额，再汇总。按所选上游供应清单的范围核对所得客公里。 | cp_rail | 可归属客公里 | ghgp-product |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_delivery | 场次分母 | 将每个计划团组与唯一对应的结果核对，将通过验收的产出与实际开始、路线完成和符合声明标准的现场解说证据关联。保留取消、未到场、中止和未核实的场次计数。 | 排班与收尾记录核对及同期服务交付证据 |
| dq_attendance | 团组规模及实际交付特征 | 报告实际出席分布、团组上限和可供名额、时长、交付路线、语言、无障碍和解说要求。对具有实质差异的团组规模或交付特征进行细分，并分别报告分母及清单，或检验合并的影响。 | 供应方记录、声明的验收标准及可比性分析 |
| dq_resources | 资源分子 | 为每项重要投入追溯数量、场所、技术、期间、权属、分配及上游覆盖。分别披露缺失及估算层。赋零前须有证据，若仍存在重要缺口，则不得声明完整性或进行比较声明。 | 活动及供应商记录、覆盖重叠核对、缺口评估及敏感性分析 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_completed | 参考产出 | 核实可识别的供应方、至少有一名公众参与者完成导览路线、路线的实际起止、符合书面要求的现场引导与解说以及合格结案。预约、计划、无人到场出发、单一地点的解说、中止服务或未经核实的完成均不能证明合格产出。 | unsd-cpc3-85962; nt-bath-history-walk; bathscape-history-walk |
| v_unique_profile | 产出计数和可比性 | 根据原始记录核实独立团组和日期。对重新预约、重复报告及服务同一个团组的共同导览员进行去重。核对实际人数和可供名额，评估沿途出席变化，核实团组是否遵守有据可查的人数上限。比较相当的服务特征，或记录重要差异及其影响。 | nt-bath-history-walk; bathscape-history-walk; ghgp-product |
| v_resources | 边界及清单覆盖 | 核对失败服务、筹备待命、分包覆盖、重要设备层及可归属出行。核查相匹配的数量、单位证据、期间、范围、驱动因素及重复的供应商覆盖。标出未经证实的交换标识、尚未确定的数量，以及误用项目汇总出席人数或计划活动时长作为场次前景数据的情况。 | bathscape-history-walk; open-city-impact-2024; ghgp-product |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 可识别供应方依声明交付特征提供合格公众步行现场导览的服务生产清单 |
| downstream_use | 将遗产或建筑步行现场解说建模为更广泛研究中可归属的服务组件 |
| allowed_use | 路线、解说覆盖、语言和无障碍条件、时长和团组规模特征均匹配的已完成场次 |
| excluded_use | 旅行套餐或景点整体足迹、目的地推广或游客信息、自助路线、独立客运、游客完整行程及基于售票数推算的人均声明 |
| required_metadata | 参考限定信息、交付与结案标准、路线和团组特征、供应方及供应商范围、资源观察窗口、分配规则和出行边界 |
| required_quality_disclosure | 合格场次及失败结果、出席分布、重要偏离及缺口、互不重叠的供应商层、归属方法和敏感性 |
| update_trigger | 路线、解说或无障碍条件、团组规模规则、服务时长、出行或资源模式、供应方责任或交付门槛出现重要变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85962 | official_guidance | 联合国统计司，CPC 3.0 解释说明，2025 年 6 月 30 日，第 460–461 页，子类 85961、85962、85971 和 85972。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=460 | 导览中的引导和解说、较窄适用范围及相邻服务 |
| nt-bath-history-walk | literature | 英国国民信托，Reconnecting the Rooms，项目时间线，2025 年 9 月 Bathscape 历史步行条目及照片，以及 2025 年 8 月 Voices of Bath 音频步道条目。https://www.nationaltrust.org.uk/visit/bath-bristol/bath-assembly-rooms/reconnecting-the-rooms | 证实员工和当地历史研究者交付了带历史解说的公众团组导览，说明路线和独立音频产品 |
| bathscape-history-walk | literature | Bathscape Landscape Partnership，Walking through history: Bath Assembly Rooms to Burdall's Yard，2025 年 9 月 6 日活动页面的活动说明及起止时间和时长字段，原网页暂不可访问时核对了已索引副本。https://www.bathscape.co.uk/event/walking-through-history-bath-assembly-rooms-to-burdalls-yard/ | 确认国民信托服务及面向公众的免费票，区分计划步行路线和结束时刻与包含茶点的较长活动时间 |
| open-city-impact-2024 | literature | Open City，2024 年 3 月社会影响报告，第 7 页，Public Urban Tours。https://static1.squarespace.com/static/5ec1071a180f7335c3346217/t/65f9c28b29fd9237043db614/1710867088740/Open%2BCity%2BSocial%2BImpact%2BStudy_24.pdf#page=7 | 供应方已交付的导览项目以及单独报告的印刷和音频产品。多种方式的汇总未提供单独的步行或场次级数据。 |
| ghgp-product | standard | 世界资源研究所和世界可持续发展工商理事会，GHG Protocol 产品生命周期核算与报告标准，2011 年，第 6–9 章范围、边界、数据采集与分配。https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 归属、数据采集和分配的一般方法学证据，未提供旅游业专用流或系数。 |
