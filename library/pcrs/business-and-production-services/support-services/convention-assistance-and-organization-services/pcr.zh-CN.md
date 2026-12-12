---
pcr_id: pcr.business-and-production-services.support-services.convention-assistance-and-organization-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 专业协会实体会议的单届组织服务

## 1. 范围与适用性

本 PCR 适用于专业协会负责为已登记代表举办一届日期明确、有实际会场的专业会议。主要服务为组织和交付供获准入场代表参加的专业学习与交流议程。协会设计、执行议程，管理登记，协调场馆和签约供应商，并依据实际议程和供应商记录完成结案。会展旅游机构或场馆可协助执行。代表依据协会公开或约定的条款参加线下议程。

2017 年 1 月在奥斯汀举行的 PCMA Convening Leaders 是实际案例。PCMA 于 2016 年 10 月 14 日开放 1 月 8 至 11 日该届活动的付费登记，并说明计划中的主要议程。其 2017 年 2 月会后报告确认交付了三天的核心议程，报告现场代表 4,175 名。奥斯汀旅游局在 1 月 9 日的通告中说明当地接待方，并将会议日期列为 1 月 9 至 11 日。应分别查证并记录策划、附属活动、核心交付及结案的实际日期。参会机构百慕大旅游局在季度业务报告中独立记录了三天的学习与交流议程。这些资料证明服务已实际运营且提供了商业报名。报名优惠附有入住官方预留客房等条件。受邀买家项目报道确认 40 名符合条件的活动组织者通过该项目参加。现场到场人数和公开招募的赞助等级均不能证明个人付款或总收入。公开资料无法核实该届匹配的财务与供应商结案记录、场馆资源消耗或设备用量。

CPC 3.0 子类 85941 涵盖会议和大会组织，也包括单独提供的协助及相关安排。本 PCR 所覆盖的路线更窄。独立场馆或报名协助合同不构成参考产出。以销售展位或商品展示为主要服务的交易会和贸易展览组织服务（85942）排除在外。专业议程中的附带展示如与参会权不可分割，可予纳入。根据实际职责和共享资源记录拆分独立的展商、赞助方、慈善活动、场外活动和数字服务产出。代表自主安排的出行和住宿超出本部分服务边界。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.convention-assistance-and-organization-services |
| classification_refs | CPC 3.0 85941 会议协助和组织服务，范围更窄 |
| covered_products | 协会主导组织并交付一届设有登记管理的实体专业会议，具有专业学习与交流议程及结案记录 |
| excluded_products | 作为独立产出的单项协助和场馆租赁、自行安排的住宿及出行、以交易会或贸易展览为主要产出的活动、独立交付的线上议程及独立附属服务 |
| representative_product | 一届已完成的多日专业协会实体会议，交付全体会议和排定的学习场次，向已登记代表提供入场，并核对场馆与制作履约事项 |
| production_route | 明确本届任务并选定场馆 → 设计议程及管理登记 → 布置场地及交付线下议程 → 撤场并核对交付和供应商履约 |
| market_state | 线下议程已完成，受控入场及实际交付有凭据，重要变更已记录，协会已签认结案并对纳入的供应商服务进行核对 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 专业协会为已登记代表组织并交付一届会议的核心线下议程 |
| How much | 1 届已举办并结案的实体会议 |
| How well | 有证据证明主要专业议程已实际交付，已登记代表获得入场，议程变更已处理或披露，且协会与纳入的供应商已完成该届结案核对 |
| How long or cycle | 从该届可归属的首次委托或策划开始，经过布场、核心线下议程和撤场，直至所声明观察截止点的协会结案 |
| reference_flow_link | completed_edition |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已交付并结案的一届专业协会实体会议组织服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | 件 |
| 必需限定信息 | 协会主体及议程责任; 稳定届次键、名称、场馆及日期; 本届范围和报名条款; 已交付核心议程和已登记代表入场凭据; 实际现场规模、场地面积及使用时数; 主要供应商和接待方职责; 已披露的取消、附属活动及线上安排; 启动、撤场、签认及观察截止点; 实际资源覆盖、共享负荷分配依据和未解决缺口 |

一件对应一届已结案的线下议程。原生参考单位 Item(s) 的换算因子为 1。现场参会人数、入场天数、场地占用小时、直播场次和货币额用于描述服务及交付，均不能替代参考计数。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_edition | completed_edition | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | 件 | 用 cp_edition 核对原始届次键，对每届已交付并结案的实体会议只计一件。归一化清单各行统一使用 N。取消的届次、线上产出、重复刷证和跨日场次均不得增加 N。 |
| preserve_basis | 所有清单行 | 记录中的交换属性 | 记录中的交换单位 | 电力、会议场地服务、设备租赁、餐饮、废物及其他资源用量保留实测或记录单位。记录换算方法并明确时间和面积口径。分别保存实物用量和资金记录。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 协会委托或开始可识别的一届实体会议策划。 |
| starting_condition_role | 可归属前景服务的起点。采购和议程筹备可早于开放报名。 |
| product_classification_scope | CPC 3.0 85941 较广的协助和组织活动中，交付一届已完成的专业协会实体会议。 |
| recursive_input_rule | 可归属于该届的重要外包职能只纳入一次。确认实际任务和供应商，并明确其生命周期投入由直接测量还是由供应商模型覆盖。 |
| upstream_dataset_requirement | 按实际地区、时期、技术、服务功能和用量单位匹配无重叠的上游投入。加入直接交换前先确认供应商清单覆盖。 |
| disclosure | 记录议程交付及结案、各会场与供应商任务、不可抗力引起的调整、分配的实物支持、独立交付产出、排除的旅行住宿以及重要缺口。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| core_program | 协会和参会服务 | 须证明该届的专业议程已交付且现场准入已实际提供。纳入策划、采购、登记、演讲者协调、布场、议程交付、撤场及结案。议程场地和获批准的附属投入仅在服务于所定义的核心交付时纳入。独立签约的慈善筹款、接待和贸易展览产出单列。 | unsd-cpc-85941, pcma-registration-2016, pcma-held-2017, visit-austin-host-2017, bermuda-participation-2017 |
| host_and_suppliers | 组织方、接待方、场馆和供应商 | 将签约或无偿支持的供应方及其实体任务、时间、地点与本届匹配。明确场馆、制作团队和协会边界。按实际情况纳入可分离的重要物料、电力、供热、供冷、制冷剂损失、用水、清洁、制作设备、货运和废物等，每项实际交换使用独立卡片。采用具凭证的供应商清单，或采用直接交换与无重叠的剩余服务。 | austin-partner-program-2017, visit-austin-host-2017, nzce-measurement-2023, ghg-product-standard |
| hybrid_split | 线下与线上产出 | 有独立议程的直播或重播即使由同一组织举办，也属于独立产出。排除仅为该产出发生的制作、托管、内容分发及远端观看资源。场馆内空间、摄影机或员工同时服务两者时，追溯其实际用途，只分配线下份额。若制作记录表明直播直接服务于纳入的线下议程，例如服务已登记现场代表的分会场转播或无障碍支持，则只将这一份额纳入核心边界。 | pcma-live-2017, ghg-product-standard |
| financial_boundary | 入场及相关安排 | 分别记录实收款、优惠、退款、赞助资金和实物支持的角色。结案时核对合同及实际资金或实物结算。纳入资源即使免费提供，也须记录相关实物活动。不得用收费、经济影响估计或招募赞助的报价替代实物清单。纳入协会可归属的预订或场馆联络工作。排除代表自行安排的交通住宿，识别独立供给的套餐或附属活动。 | unsd-cpc-85941, pcma-registration-2016, pcma-hosted-buyers-2017, austin-partner-program-2017, ghg-product-standard |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| organize_edition | 单届实体会议组织与交付 | required | 组织方交付有明确日期的专业议程，并证明准入及结案 | 当届策划、供应商及参会者协调、布场、议程交付、撤场和核对 | 1 件 |

图中仅计一个有结案的组织过程与一个合格产出。将策划、准入、场馆供应、交付及撤场按采集协议分时段和地点记录。若重要的安保、口译、展陈、一次性纸质胸牌、分包货运或直接排放在此过程发生且尚未被供应商模型涵盖，应按实际产品、废物或排放逐项补列，匹配数量及证据。清单表中的条件行不证明该项活动已经发生。

### 过程：单届实体会议组织与交付（`organize_edition`）

#### 输入

##### 产品流

###### 协会办公用电（`office_electricity`）

使用归属于策划、报名和结案的实测电力。通过计量期内实际工时或有证据的设备使用记录分配共享办公负荷。

- 选定流：协会当届工作所用电网电力
- 流属性/单位：能量 / kWh
- 数量规则：归属的办公用电量（kWh）除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_office`
- 来源：ghg-product-standard

###### 外部托管报名计算（`registration_hosting`）

若供应商可识别服务工作负载并与关联线上报名或无关业务区分，则纳入现场报名的外部计算。

- 选定流：外部报名应用托管计算服务
- 流属性/单位：计算实例时间 / 实例小时
- 数量规则：按已记录的实例类型和地区，将归属的托管计算实例小时数除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_registration`
- 来源：pcma-registration-2016, nzce-measurement-2023

###### 合同会议空间（`meeting_room_service`）

若适用的供应商清单以场地占用小时计量，使用实际分配给核心议程的场地时段。若场馆服务采用拆分模式，此行仅可表示经核实的剩余场地服务。对重要差异的会场或服务规格分别记录。

- 选定流：实体会议会场提供服务
- 流属性/单位：会场占用时间 / 会场小时
- 数量规则：与对应场地及供应商清单匹配的归属会场占用小时数除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_rooms`
- 来源：visit-austin-host-2017, nzce-measurement-2023

###### 拆分建模的场馆用电（`venue_electricity`）

实际专表或经分配的计量与所纳入的会场区域和时段一致，且同一电力超出场馆和制作供应商清单覆盖时，使用此行。

- 选定流：会议场地所用电网电力
- 流属性/单位：能量 / kWh
- 数量规则：归属的场馆用电量（kWh）除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_venue_power`
- 来源：nzce-measurement-2023, ghg-product-standard

###### 租用会议投影机（`projector_rental`）

若线下场次使用签约演示投影机，则记录其使用。另列租赁前，将设备和时段与制作团队及场馆的清单核对。专为直播使用的设备及其被分配份额单列。

- 选定流：数字演示投影机租赁服务
- 流属性/单位：设备时间 / 投影机小时
- 数量规则：与对应机型或类别匹配的归属投影机小时数除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_projectors`
- 来源：pcma-registration-2016, pcma-live-2017, nzce-measurement-2023

###### 合同午餐供应（`catered_lunch`）

归属组织方或其指定供应商责任、属于纳入议程且有实际餐食和边界记录时，方纳入交付的午餐。区分菜单对应的服务模型，明确场馆和餐饮分别涵盖的负荷。

- 选定流：专业会议制备午餐供应服务
- 流属性/单位：餐食数量 / 份
- 数量规则：按匹配的菜单及服务模型，实际归属的制备午餐份数除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_lunch`
- 来源：nzce-measurement-2023, ghg-product-standard

#### 输出

##### 产品流

###### 已交付的服务（`completed_edition`）

所定义议程实际交付、入场有证据且该届纳入范围结案时，参考产品跨出组织方边界。

- 选定流：已交付并结案的一届专业协会实体会议组织服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / 件
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_edition`
- 来源：unsd-cpc-85941, pcma-held-2017, visit-austin-host-2017
- 数量范围：已交付并结案的单届参考产出定义
  - 范围角色：允许范围（`allowed_range`）
  - 下限：1
  - 上限：1
  - 单位：件
  - 基准：每参考流
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：ghg-product-standard

##### 废物流

###### 会议剩余垃圾（`residual_waste`）

记录单独计量且运往已确认处置路径的混合剩余垃圾。重要且分类收集的洁净可回收物及餐厨废物分别列交换。供应商已包含的相同处理活动不在拆分清单中重复计入。

- 选定流：会议混合不可回收剩余垃圾
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` / 千克
- 数量规则：按处理路径归属的剩余垃圾净千克数除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：nzce-measurement-2023, ghg-product-standard

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| direct_first | 核心议程及其他产出 | 按供应商任务、分会场、计量区域、设备及运行时段细分。各项专属负荷直接归入其所服务的产出，线上议程、独立贸易展览、赞助方活动及附属活动单列结果。某届纳入会议内的取消或返工活动，仅在确实服务于该届时计入。另行完全取消的一届会议不产生参考单位。仅凭记录分配这些用途之间共享的准备活动。 | pcma-held-2017, pcma-live-2017, ghg-product-standard |
| shared_drivers | 共同上游及现场服务负荷 | 对已界定的交换和可比资源池采用 Q_core = Q_direct + Q_shared × d_core / d_all。d_all 涵盖所有受益用途，若物理驱动量将闲置能力视为单独用途，则一并纳入。优先采用实测 kWh，也可用可比场馆区域的占用面积 × 时间，或特定设备与组织任务的设备时数和记录工时。单列未解释量及闲置负荷并核对合计。缺少具凭据的驱动量时，记录未解决的重要份额，并在发布定量结果前检验有依据的替代方案。活动收入、参加人数和场地时数节省不能替代经核实的因果驱动量。 | nzce-measurement-2023, ghg-product-standard |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_office | organize_edition | 协会办公用电 | 办公室电表与工作记录 | 电表标识、供电区域、账单期间、实测 kWh、排除场馆、合格工时及可比总工时 | 核对计量时段与工时记录。先直接归集负荷，再用具依据的驱动量分配剩余办公负荷。 | kWh | 按帐单期或计量时段 | 从本届首次工作至观察截止点 | 协会办公地点 | 每参考流 | 将电费账单或校准电表记录与工时和分配总量核对 |
| cp_registration | organize_edition | 外部托管报名计算 | 供应商用量导出 | 项目及届次标签、工作量单位、实例、地区、计量时数、准入渠道和已涵盖服务 | 将负载标签与现场准入渠道匹配。先对供应商数据细分，再分配共享用量。记录另行建模的存储或传输。 | 实例小时 | 按负载或供应商报告期间 | 从报名开始至结案对账 | 供应商执行地区 | 每参考流 | 保存可追溯的供应商导出，记录匹配的计算技术及云服务边界 |
| cp_rooms | organize_edition | 合同会议空间 | 场馆合同及场地使用结案记录 | 场馆及会场标识、可用面积、占用起止、布撤场时段、涵盖的公用工程及服务、竞争用项 | 将场地排期与入场、布场及退场记录核对。按会场和互斥时段仅纳入实际占用。 | 会场小时 | 逐会场逐占用时段 | 从布场至交回场地 | 各纳入场馆及会场 | 每参考流 | 确认后的场地排期、签认交场或使用确认、场馆清单和重叠登记 |
| cp_venue_power | organize_edition | 拆分建模的场馆用电 | 场馆计量及占用记录 | 供电和电表标识、电网地区、日期、分时 kWh、区域、会场面积和所有重要使用方的排期 | 优先使用专表。对共同剩余负荷用经核实的物理驱动量分配前扣除专表负荷。已覆盖的同一电力不得在此计入。 | kWh | 逐计量时段及区域 | 从布场至交回场地 | 纳入场馆的电表及区域 | 每参考流 | 场馆能耗导出、场地排期、校准明细和与供应商覆盖登记的核对 |
| cp_projectors | organize_edition | 租用会议投影机 | 租赁领用及场次使用记录 | 设备类别和资产标识、供应商、安装会场、使用时段、闲置及共享使用、涵盖的用电和设备生命周期 | 将领用资产与实际议程及运行记录匹配。直接归集专用时段并分配经记录的共用时数。说明租期闲置的处理方式。 | 投影机小时 | 按资产及活动班次 | 从设备交付和安装至归还 | 现场核心会场及相关设备库 | 每参考流 | 使用日志、合同设备清单及归还记录，并与场馆及制作供应商的覆盖核对 |
| cp_lunch | organize_edition | 合同午餐供应 | 餐饮履约与废物记录 | 服务时间和地点、菜单、实制备份数、未供应份数、合同责任和上游覆盖 | 将制备量与服务完成记录核对。保留剩餐及其处理信息，避免重复计入餐食生产。 | 份 | 逐次午餐服务 | 从午餐制作和交付至记录的清理时点 | 餐饮供应点和纳入的核心议程场馆 | 每参考流 | 供应商履约凭证、菜单和生产记录及覆盖重叠或拆分证据 |
| cp_waste | organize_edition | 会议剩余垃圾 | 废物联单和容器或车辆称重记录 | 废物流及区域、容器皮重、毛重和净重、收运时间、实际处理和供应商覆盖 | 将收运净质量与场馆和日期核对。以有代表性的各收集区域称重拆分共享收运。目的地变动分别列路径。 | 千克 | 逐次收运 | 从布场至最终废物移交 | 纳入议程的区域及废物接收路径 | 每参考流 | 称重单、签认移交、处理路径和分配核对记录 |
| cp_edition | organize_edition | 已交付的服务 | 当届交付及组织方签认记录 | 届次键、职责、原始和最终日程、现场范围、登记及准入、变更、供应商对账记录及截止点 | 用稳定的届次键匹配协会任务、已交付议程、受控入场凭据和供应商结案。核查议程变动、合同、更正和剩余问题。 | 件 | 每届一次，后续更正应披露 | 从委托或可识别策划至结案 | 协会及所涵盖的议程场馆 | 每参考流 | 带日期签认、已交付议程、脱敏的准入汇总及已核对的供应商交付记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| core_count | completed_edition | N = 在 cp_edition 中同时满足核心交付、入场及结案签认的去重届次键数量。单个合格届次的 N = 1。 | cp_edition | 合格参考产出的正计数 | unsd-cpc-85941, pcma-held-2017 |
| allocate_inventory | 所有非参考流清单行 | 对每项匹配的交换，按该交换原记录单位汇总直接数量和按因果关系分配的共享数量 Q_core。对照原资源池核对专用及分配份额并剔除重叠。 | 适用资源采集协议; 地点及期间; 直接及共享数量; 纳入驱动量及总驱动量; 供应商覆盖 | 分地点和期间的归属交换数量 | nzce-measurement-2023, ghg-product-standard |
| normalize_edition | 所有非参考流清单行 | 每参考流的交换量 = 合格批组内同项交换的归属 Q_core 合计除以 N。各项交换保留与其匹配的实体或服务单位。不得用代表人数、代表人日或场地时数作分母。 | allocate_inventory; cp_edition; N | 每届已交付并结案的实体会议的交换数量 | ghg-product-standard |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_delivery | 届次资格 | 为协会职责、受控入场、实际交付议程、例外情形和结案留存一套相互匹配的脱敏证据链。 | 带日期的合同或协会授权、交付记录、入场核对及届次签认 |
| dq_supplier | 供应活动 | 将所有重要的供应商及实物支持任务与实际议程时段和覆盖核对。区分经确认未发生与缺失计量。使用单位一致的前景数量及独立匹配的供应商数据。 | 供应商活动和覆盖矩阵、带日期的凭证、实际计量与活动记录及背景数据匹配记录 |
| dq_sharing | 共享负荷与排除项 | 说明纳入及独立服务、分配驱动、闲置份额和不确定性，解释策划、附属活动与实际交付日期的差异。披露排除的代表出行、住宿及部分清单边界。 | 已核对的物理驱动量总计、覆盖与重叠矩阵、敏感性结果及边界披露 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_edition | 参考流及资格 | 核实单一稳定届次键、责任协会、场馆及有日期的实际专业议程、登记准入和协会及供应商签认结案。将记录的变动及重要排除项与声明边界比较。仅有公告或合同不足以证明已交付。 | unsd-cpc-85941, pcma-registration-2016, pcma-held-2017, bermuda-participation-2017 |
| validate_scope_split | 共同交付活动 | 核查协会、接待方、场馆、制作方及其他供应商的合同及活动边界。拆分独立线上交付、贸易展览产出及代表交通住宿。标记无依据拆分的共享资源及直接输入与打包输入的重复。 | unsd-cpc-85941, pcma-live-2017, ghg-product-standard |
| validate_quantity | 清单与报告 | 要求 N 大于零、重要交换有数量凭证、单位及背景边界相容、与实际期间和供给核对，并明确记录重大未知项。定量结论仅使用已合格核实的用量。确认任何实际清单用量均未由收费报价或活动宣传推断。 | austin-partner-program-2017, nzce-measurement-2023, ghg-product-standard |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 前景凭证、匹配上游投入及审查支持时，可为 secondary_dataset 或 background_dataset |
| downstream_use | 可用于会议采购或更大活动系统研究中的限定部分服务清单。若研究纳入出行、住宿、独立附属活动或在线议程，应另行建模。 |
| allowed_use | 产出相同且已声明在边界、时间、面积、规模及供应商覆盖上可比的专业协会实体会议届次 |
| excluded_use | 包含出行的全活动足迹或经济影响、单独贸易展览组织、线上参与及通用 CPC 3.0 85941 因子 |
| required_metadata | 协会、届次键、地区日期、议程及准入范围、观察截止点、场馆面积和时间、供应商边界、实际计数 N 与分配驱动量 |
| required_quality_disclosure | 实际与排除的服务、数据可用及可追溯性、共享负荷和不确定性、背景数据的技术与地区时期，以及未解决的重要用量及流身份 |
| update_trigger | 主要服务功能、核心或附属活动、数字交付、供应商或场馆资产组合、准入安排，或重要物理驱动量及单位发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-85941 | official_guidance | [联合国统计司 CPC 3.0 解释性注释，2025 年 6 月 30 日，PDF 第 459 页，第 85941 与 85942 项](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=459) | 界定会议组织、协助、相关安排及支付方式，区分贸易展览。 |
| pcma-registration-2016 | literature | [PCMA 报名通告，2016 年 10 月 14 日，开头段落、学习实验室及报名优惠](https://www.pcma.org/press_release/convening-leaders-to-deliver-a-packed-and-inspiring-program-for-2017/) | 证明本届活动日期、商业报名及计划议程。附条件优惠无法证明实际价格或参与者住宿是否属于本边界。 |
| pcma-held-2017 | literature | [PCMA 会后通告，2017 年 2 月 24 日，开头四段及 Leaving a Legacy 小节](https://www.pcma.org/press_release/pcmas-2017-convening-leaders-raises-bar-record-attendance/) | 确认奥斯汀实际议程、报告的现场代表、接待方协作及独立基金会活动。到场人数无法证明销售量或实物清单。 |
| visit-austin-host-2017 | literature | [奥斯汀旅游局，2017 年 1 月 9 日，开头关于接待方和会议中心的陈述](https://www.austintexas.org/articles/post/pcma-convening-leaders/) | 定位核心会议并佐证当地接待及场馆角色。预测数据和独立客户活动不能代替本届用量。 |
| austin-partner-program-2017 | official_guidance | [奥斯汀市议会议程 20170928-015，2017 年合作伙伴项目，PDF 第 3 页，PCMA 举办地赞助](https://services.austintexas.gov/edims/document.cfm?id=285430#page=3) | 说明举办地合作邀约与 PCMA 基金会附属活动的区别。报价及预测出席人数不能作为已结算收入或实物投入。 |
| bermuda-participation-2017 | literature | [百慕大旅游局 2017 年第一季度报告，PDF 第 23 页，Sales Engagement Event 中 Professional Convention Management Association 项](https://www.gotobermuda.com/sites/default/files/2025-10/q1_2017_corporate_report_public.pdf#page=23) | 服务接收方佐证奥斯汀届次、学习与交流议程以及开幕招待活动。报告的估计出席人数不用于建模。 |
| pcma-live-2017 | literature | [PCMA Convene，2017 年 3 月 1 日，开头段落及 Mash-Up Studio 访谈](https://www.pcma.org/the-digital-experience-institute-streamed-pcma-convening-leaders-2017/) | 记录实际单独制作的 LIVE 议程、供应商角色和现场演播室重叠。报道未量化共享负荷，亦不能把线上参与计入参考产出。 |
| pcma-hosted-buyers-2017 | literature | [PCMA Convene，The Convening Leaders Hosted-Buyer Program Is Getting Bigger，首段](https://www.pcma.org/the-convening-leaders-hosted-buyer-program-is-getting-bigger/) | 报告 2017 年奥斯汀活动接待了 40 名符合条件的活动组织者。下文列出的 2018 年不同条款不能证明 2017 年权益或个人付款。 |
| nzce-measurement-2023 | handbook | [Net Zero Carbon Events 计量方法，2023 年 12 月，第 5 节及表 29，PDF 第 63 至 64 页](https://www.netzerocarbonevents.org/wp-content/uploads/NZCE_Measurement-Methodology_AW_13-Dec-23.pdf#page=63) | 支持采集场馆、物流、餐食、物料、能源和废物活动数据。仅纳入符合本服务边界的类别。 |
| ghg-product-standard | standard | [WRI 与 WBCSD《产品生命周期核算与报告标准》，2011 年，第 6 至 9 章](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard-EReader_041613_0.pdf) | 支持分析单位、过程边界、初级数据，以及先划分过程并依据物理关系分配资源。 |
