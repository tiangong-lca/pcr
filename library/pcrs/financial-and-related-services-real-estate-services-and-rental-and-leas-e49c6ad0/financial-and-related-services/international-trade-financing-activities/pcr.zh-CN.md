---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.international-trade-financing-activities
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 跨境货物贸易跟单信用证银行保兑服务

## 1. 范围与适用性

本方法适用于一家保兑行针对一笔可识别的跨境货物交易，为出口商受益人有效加具本行的跟单信用证保兑承诺。该承诺以相符交单为条件。CPC 3.0 子类 71153 涵盖支持国际货物收发的金融服务。本规则仅涵盖其中与货物贸易明确关联、可以独立归属的保兑服务。子类 71151 的商业贷款服务也列有信用证提供服务，采用本规则前须核实跨境货物交易关联及保兑行自身承诺。开证及单纯通知分别处理。［来源：`unsd-cpc3-trade-financing-2025`、`icc-documentary-confirmation-2025`］

国际金融公司（IFC）于 2006 年 2 月 16 日公告其计划已达成一笔交易，支持美国运通银行为达卡银行开立的、用于进口棉花至孟加拉国的信用证加具保兑。美国运通银行是保兑行。达卡银行是开证行。IFC 另外提供支持该项保兑的担保。保兑服务的对象是信用证项下受益人。公告说明了货物及进口国，但未披露受益人身份、条款、生效日期、交单、结算、实际货物运输是否完成、结案或实体资源用量。国际商会简报以 UCP 600 说明当代独立保兑承诺。研究应采用实际业务文件及同案记录核实适用规则和事件。该简报不能证明 UCP 600 适用于 2006 年交易。［来源：`ifc-bangladesh-cotton-2006`、`icc-documentary-confirmation-2025`］

另一笔有记录的跨境交易中，新加坡高等法院记载，韩国外换银行开立、渣打银行保兑的两份跟单信用证用于购买从日本运往韩国的柴油。卖方为指定受益人。判决记载实际加具保兑、其后的交单及议付，以及开证行发出拒绝通知后保兑行再次提交单据。每份信用证及其有效保兑均作为一项可分别核验的业务，再次提交单据仍归属原信用证项下保兑。判决未提供实体清单用量。［来源：`sghc-korea-exchange-2005`］

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.international-trade-financing-activities |
| classification_refs | CPC 3.0 71153 中范围更窄的银行保兑服务，对应可识别的跨境货物贸易跟单信用证 |
| covered_products | 保兑行在已开立且与跨境货物交易关联的跟单信用证上，为出口商受益人加具一项有凭证的有效承诺 |
| excluded_products | 独立开证或通知、独立担保、贸易信用保险或货运保险、缺少国际货物交易关联证据的信用证、一般贷款、应收账款保理、投资建议、货物生产、货物运输以及独立单据保管 |
| representative_product | 美国运通银行为达卡银行开立的孟加拉国棉花进口跟单信用证加具保兑，IFC 另外提供支持该项保兑的担保 |
| production_route | 接收已开立信用证及保兑请求或授权 → 审查条款并审批 → 加具银行自身承诺并通知受益人 → 维护并结案，归属相应后续工作 |
| market_state | 保兑行就特定信用证提供有效且已通知受益人的保兑，有交付记录可核实 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 就一笔可识别的跨境货物交易的跟单信用证，为出口商受益人加具并传达保兑行对相符交单承付或议付的承诺 |
| How much | 一家保兑行对一份原始跟单信用证完成一项已生效并传达的保兑 |
| How well | 核实开证行的请求或授权、保兑行的有效承诺和向受益人送达的通知、约定的保兑范围、交单条件以及与跨境货物交易的可追溯关联 |
| How long or cycle | 在承诺生效且有传达凭证时计量该服务。纳入为实现该事件而发生的可归属审查，以及实际存续期经办、相关后续工作和记录处置，直至有凭证的结案或已披露的研究截止点。记录日期并标识尚未完成的重要工作。 |
| reference_flow_link | `effective_confirmation` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 跨境货物贸易跟单信用证有效银行保兑 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 计数单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 原始信用证假名键; 保兑行假名键; 开证行假名键; 受益人假名键; 货物类别和起讫地或其他等效的跨境凭证; 有日期的开证和开证行授权凭证; 银行审批及有效保兑交付凭证; 适用的跟单规则; 保兑范围; 到期及交单条件; 修改事项及实际结案或截至观测时点的状态; 相关场址及交付途径 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `one_confirmation` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 使用 `cp_confirmation` 核实原始信用证、保兑行与受益人关联。银行自身有效承诺已经传达时计一项交付。同一承诺的重复通知、重试和修改归入原业务。报价、请求或待审批事项不计入。 |
| `comparable_cases` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 仅在有证据证明服务角色、持续时间、经办与结案覆盖、交付途径和可归属供应方均相当时合并业务。比较前保留各项重要工作量差异的频次和分布。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 保兑行收到一份与可识别跨境货物交易关联的已开立跟单信用证，以及有凭证的开证行保兑请求或授权。 |
| starting_condition_role | 用已开立信用证及授权确定适用性和保兑行可归属活动的起点。 |
| product_classification_scope | 针对跨境货物贸易跟单信用证的银行保兑，属于 CPC 3.0 子类 71153 中范围较窄的一部分。 |
| recursive_input_rule | 开证行的信用证、跨境交易凭证及独立风险担保用于确定范围。对外购运营服务在实际供应商交付边界只链接一次，使用已核验的供应商清单或根据有证据的组成交换建模。另一家保兑行自身承诺不计入本途径。 |
| upstream_dataset_requirement | 将每项重要投入匹配到实际资源、供应方、场址、期间及覆盖范围，包括可归属的电力、信息技术资产和托管、办公和单据作业、任何供应商运输及生命周期末端处理。 |
| disclosure | 记录银行角色、接件及有效传达日期、实际承诺和直至结案或截止时点的活动、实体资源和供应商交付边界、排除项及重要缺口。公开假名关联和范围元数据。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `scope_trade_confirmation` | 信用证所涉货物及服务角色 | 根据记录核实保兑行就特定跟单信用证加具了自身有效承诺，且该信用证涉及跨境货物接收或发运。从收到材料进行审查开始，纳入审批、记录及传达保兑的工作。排除仅开证或通知、一般商业信贷、保理及无关融资。排除开证行服务、独立提供的担保或保险、货物生产、运输和独立保管。 | `unsd-cpc3-trade-financing-2025`、`ifc-bangladesh-cotton-2006`、`icc-documentary-confirmation-2025` |
| `scope_close` | 存续期工作及结案 | 纳入能关联至原始保兑的保兑行实际修改、交单、不符点、承付或议付经办或取消工作。依据银行记录核对到期、取消或解除，确认是否尚有义务。纳入可归属的结案工作及重要记录的保存和处置。经证实到期未使用的业务可纳入。重要后续工作尚未观察到时明确标注范围不完整。仅有保兑数量无法证明支付、使用、到期或结案。 | `icc-documentary-confirmation-2025`、`ghg-product-standard-2011`、`sghc-korea-exchange-2005` |
| `scope_resources` | 服务投入、产出及供应商覆盖 | 核算提供服务所用实体资源和排放。筛查银行场址、实际工作终端及共享设施、通信、托管和内部计算、打印和档案、可归属的单据递送、废物处理及直接排放。纳入重要资产的制造和生命周期末端份额。链接上游过程前核对供应方和自身运营边界。面额、费用、担保、结算额及风险敞口金额均不计入清单或实体资源分配。 | `ghg-product-standard-2011`、`ifc-bangladesh-cotton-2006` |

## 6. 过程清单结构

按实际发生情况使用各卡片。使用 `cp_additional` 筛查所有服务阶段。按实际方向及类型逐项登记新增的重要交换，记录各自的身份、单位、数量凭证及交付或排放边界。未发生时保留相应凭证，重要交换缺少证据时记为缺口。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `add_confirmation` | 保兑行审查与交付 | required | 保兑行审查与可识别跨境货物关联的已开立信用证，加具确定承诺并通知受益人 | 前景交付 | 每参考流 |
| `service_close` | 保兑经办与结案 | required | 跟踪同一承诺的有效状态，记录结案或截止状态。交单、修改、到期或其他任务仅按实际记录纳入。 | 前景支持 | 每参考流 |

### 过程：保兑行审查与交付（`add_confirmation`）

#### 输入

##### 产品流

###### 审查和交付保兑所用办公电力（`confirmation_power`）

核算保兑行实际审查、制作记录及传达保兑所用的电力。区分有关办公负荷和供应商清单已经覆盖的托管设施。

- 选定流：交流电
- 流属性/单位：能量 / kWh
- 数量规则：根据 `cp_power` 记录每参考流实测或按因果关系归属的用电量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_power`
- 来源：`ghg-product-standard-2011`

#### 输出

##### 产品流

###### 已向受益人交付的有效保兑（`effective_confirmation`）

以同一业务的记录核实交付，包括信用证与货物交易的关联、开证行授权，以及保兑行实际生效及传达的保兑。属于本范围的承诺仅计一次。

- 选定流：跨境货物贸易跟单信用证有效银行保兑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_confirmation`
- 来源：`ifc-bangladesh-cotton-2006`，`icc-documentary-confirmation-2025`

### 过程：保兑经办与结案（`service_close`）

#### 输入

##### 产品流

###### 经办与结案所用办公电力（`service_power`）

核算保兑行存续期经办、后续活动或结案实际发生的可归属用电。保留任务与场址关联，在所有有关任务间只分摊一次共享的办公用电读数。

- 选定流：交流电
- 流属性/单位：能量 / kWh
- 数量规则：根据 `cp_power` 记录每参考流实测或按因果关系归属的用电量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_power`
- 来源：`ghg-product-standard-2011`

###### 经办记录所用未涂布复印纸（`service_paper`）

在银行为此活动实际消耗未涂布办公复印纸时纳入。缺少称量记录时采用对应实际用纸的换算依据。

- 选定流：未涂布办公复印纸
- 流属性/单位：质量 / kg
- 数量规则：用 `cp_paper` 记录每参考流实测或有库存使用凭证支持的纸张质量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_paper`
- 来源：`ghg-product-standard-2011`

#### 输出

##### 废物流

###### 废弃的未涂布复印纸（`paper_discard`）

纳入经办或档案保存后实际转交处理的可归属未涂布办公复印纸。明确实际接收处理过程。将留存文件的纸张与其他来源或品类的废纸区分，并核对数量。

- 选定流：废未涂布办公复印纸
- 流属性/单位：质量 / kg
- 数量规则：用 `cp_paper` 记录每参考流实测可归属废纸质量和处理凭证。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_paper`
- 来源：`ghg-product-standard-2011`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocate_direct_shared` | 银行与供应方资源 | 按实际供应方、场址、任务及时间细分过程，直接归属实测的业务资源。对剩余共有的同质资源池使用与实体资源需求相关的实测驱动量，例如同等用电负荷终端的实际运行时间。不同工作负荷采用对应资源的驱动量。分母包括资源池服务的全部对象，核对资源池总量、各分配份额及余额。无可靠依据时记录缺失的重要份额。 | `ghg-product-standard-2011` |
| `allocate_original_case` | 修改、交单及组合服务 | 将有凭证的相应后续活动归入最初生效的保兑，包括实际处理不符点及到期的工作。按原业务对重复通知和工作单去重。对同笔交易的多项服务按各自有凭证的任务与供应商边界划分。货物发运、收费、面额、支付、担保比例或与受益人的既有关系均不能作为保兑行资源份额的依据。 | `icc-documentary-confirmation-2025`、`ifc-bangladesh-cotton-2006`、`ghg-product-standard-2011` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_confirmation` | add_confirmation | effective_confirmation | confirmation_event_record | 原始信用证、开证行、保兑行与受益人假名键；货物及其跨境关联；接件、请求或授权、审批、生效、传达时间；适用规则、保兑范围及到期 | 对照已开立信用证和跨境交易记录、开证行请求或授权、保兑行有效通知，以及经验证的发出凭证或等效传达记录。查明通知注明的是有效保兑，并明确信用证下的接收方。 | Item(s) | 每项原始保兑及对应记录变更 | 收到已开立信用证至有效传达 | 保兑行及其实际传达途径 | 每参考流 | 经脱敏的业务文件和同案通知，具有可核实的状态、时间和传达凭证 |
| `cp_case_close` | service_close | 业务后续活动及结案 | service_case_record | 原始保兑关联键；修改范围和状态；交单或不符点；适用的承付或议付经办；到期、解除或取消；经办任务、时间及场址；档案去向及观测截止点 | 将状态和任务与原信用证核对。用银行状态及有关通信或经验证的台账确认已经实施的工作、到期未使用或其他结案状态。记录无法获得的早期或后期活动及未了义务。 | 各任务的原生单位及带日期的状态记录 | 逐事件和经办期间 | 有效传达至结案或研究截止点，包括重要档案处理 | 保兑行及纳入的承包方 | 对重复事件记录去重，按实际工作关联至原始承诺 | 状态记录及相符的履行、到期或解除与后续活动凭证 |
| `cp_power` | add_confirmation | confirmation_power 和 service_power | electricity_record | 银行场址、电表或监测设备、期间、kWh、关联阶段和任务、适用时的完整资源池驱动量 | 使用直接读数或用电计量及归属活动记录。按匹配期间核对两个阶段，避免与供应方已纳入的电力重复。 | kWh | 每个相关计量期间或实测运行时段 | 可关联的审查、交付及实际后续工作至截止点 | 有证据支持的保兑行设施 | 每参考流 | 电表或公共服务账单、活动日志及资源池核对记录 |
| `cp_paper` | service_close | service_paper 和 paper_discard | paper_use_and_waste_record | 纸张规格、库存及使用、实测质量或张数和供应商单张质量、废纸质量和处理路线、期间及接收方 | 分别核实实测或有凭证的用纸及废弃量。需要换算时采用实际张数乘同一纸张规格的单张质量。核对归档量并将实际废弃量与废物交接凭证关联。 | kg | 每个消耗期间及废物交接 | 实际使用至已观察到的处置或截止点 | 实际经办及档案场址 | 每参考流 | 库存或称量凭证、相符的纸张规格、废物交接凭证及留存量 |
| `cp_additional` | service_close | 两个阶段新增原子交换 | operational_and_supplier_record | 阶段与任务、实际场址或供应方、活动期、交换身份、原生数量和单位、供应方边界、实体驱动量及总量、处理路径或排放受纳环境 | 筛查两个阶段。使用计量、资产和用量凭证、供应方范围及交付凭证、实际运输记录、废物凭证或直接排放证据。将额外的重要交换逐项记录，并核验供应方已纳入的内容。 | 交换原生单位 | 各相关的计量期间或归属事件 | 审查至实际结案、处置或截止 | 各重要的银行或受托方场址 | 每参考流 | 原始量测、占用或使用记录、供应商覆盖范围及遗漏项核对 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `assign_shared_quantity` | 重要共享资源 | 实测资源池总量乘以该业务实测驱动量占完整资源池实测驱动量的比例。总量须为正，分配量加有凭证的余额应与总量一致。完成直接归属后，在相同场址、供应方和期间的同质资源池内计算。 | 实测资源池总量、业务驱动量及完整资源池驱动量、cp_power、cp_additional | 以原生单位表示的可归属交换量 | `ghg-product-standard-2011` |
| `normalize_confirmation` | 所有清单行 | 将合格业务的每项可归属交换分别求和，除以已核验的数量 1。若汇总经证实可比的业务群组，在跨阶段和供应方核对后，使用大于零的不同合格业务数量。计数为零或未经核验时不生成归一化结果。 | cp_confirmation、cp_case_close、cp_power、cp_paper、cp_additional | 每参考流的各项交换 | `ghg-product-standard-2011` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_documented_delivery` | effective_confirmation | 核实真实有效的银行自身承诺及向受益人传达、独立的开证行与任何担保方以及真实货物贸易关联。使用假名键关联各项业务凭证。访问受限时保留不暴露身份的最低必要证据或独立核验凭证。 | cp_confirmation、脱敏记录和经授权的证据持有方证明 |
| `quality_closure` | service_close | 核实实际发生的后续保兑任务，关联至原业务，披露结案或观测截止日期及覆盖范围。未观察到的重要工作标记为不完整。 | cp_case_close、相符的任务历史和状态凭证 |
| `quality_physical_coverage` | 重要交换 | 核对数量、时间、范围、原生交换身份、单位、不确定性及对银行任务的相关性。筛查两个阶段的重要资源与有凭证的未发生情形。如需使用保密证据，记录保护隐私的核验引用及可用性限制。所引案例不能给出实体资源的公开数量范围。 | cp_power、cp_paper、cp_additional、供应商清单覆盖范围及资源核对 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_effective_confirmation` | effective_confirmation | 核实同一业务合格贸易货物、开证行授权以及保兑行有效交付。要求参考流行及每项原始承诺一次计数。银行仅通知信用证时不得借通知认定保兑，也不得根据申请、审批或独立担保推定已交付。 | `unsd-cpc3-trade-financing-2025`、`ifc-bangladesh-cotton-2006`、`icc-documentary-confirmation-2025`、`sghc-korea-exchange-2005` |
| `validate_close_and_privacy` | 关联的后续活动和披露 | 用范围相符的证据将任何交单、修改等后续事件与原承诺核对。区分有证据的未发生与数据缺失，报告观测覆盖和重要未了工作。公开清单使用假名关联，省略非公开贸易、交易对手、客户及融资条款。 | `icc-documentary-confirmation-2025`、`ghg-product-standard-2011` |
| `validate_no_overlap` | 实体清单及上游链接 | 核实实体数量、原生单位、来源、期间及可归属的供应方交付边界。核对份额，避免重复归属、用货币换算实体数量，或与开证、担保、支付服务、保险、保管以及所交易货物供应链重复。将重要数据缺失的结果标为不完整，仅可在已证实可比的服务边界下复用。 | `ifc-bangladesh-cotton-2006`、`ghg-product-standard-2011` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 对可识别跨境货物跟单信用证的一项有效银行保兑服务前景清单 |
| downstream_use | 作为供应方和边界已核实的相符外购保兑业务运营 `secondary_dataset` 或 `background_dataset` |
| allowed_use | 在承诺范围、交付途径、活动地点、经办和结案覆盖程度可比，并核对重复供应方活动时用于运营清单。 |
| excluded_use | 货物生产或运输清单、投资组合或融资排放、信用风险与付款估算，以及贷款、投资、担保、保险或信用证条款建议 |
| required_metadata | 参考限定信息、脱敏交付凭证、活动期间、运营场址与途径、供应方范围，以及结案或观测状态 |
| required_quality_disclosure | 未解决的流身份、缺失或存在不确定性的重要工作覆盖、证据及选用的分配方法、供应方边界、合理遗漏、截止点及不完整记录 |
| update_trigger | 保兑角色、适用性、交付或经办途径、可归属场址或供应方、实物数据质量或未了工作覆盖出现重大变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-trade-financing-2025` | official_guidance | [联合国统计司《CPC 3.0 解释性说明》，2025 年 6 月 30 日](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=383)，PDF 第 383 页，子类 71151 和 71153 | 支持跨境货物收发的金融服务及相邻的商业信贷范围。银行保兑是其中一个更窄的途径。 |
| `ifc-bangladesh-cotton-2006` | dataset | [国际金融公司公告孟加拉国首笔全球贸易融资交易，2006 年 2 月 16 日，世界银行报告 213560](https://documents1.worldbank.org/curated/en/099717508102620732/pdf/IDU-bc69ef44-4f43-403c-bcb0-9bc87a6a6660.pdf#page=1)，PDF 第 1 页，开头段落至银行引述 | 公告记录已达成的计划交易，支持美国运通银行对达卡银行开立的孟加拉国棉花进口信用证加具保兑，国际金融公司另行提供担保。此案说明真实服务角色和货物联系；公开记录未说明受益人身份、信用证适用规则、具体业务活动日期、使用、支付、运输是否完成、结案或资源用量。 |
| `icc-documentary-confirmation-2025` | official_guidance | [国际商会银行委员会第 13 号技术咨询简报，2025 年 8 月 18 日](https://library.iccwbo.org/content/tfb/BRIEFINGS/20250818_TABriefing_No_13_Confirmation.pdf#page=2)，PDF 第 2–4 页，引言、约束力、不符单据、恢复有效与适用性 | 当代 UCP 600 下保兑行就相符交单承担独立承诺、告知、修改、不符点及承诺终止的说明。须按实际记录确定适用规则及信用证具体条款。 |
| `sghc-korea-exchange-2005` | dataset | [韩国外换银行诉渣打银行](https://www.elitigation.sg/gd/gd/2005_SGHC_220/pdf#page=1)，[2005] SGHC 220，第 2–9 段，PDF 第 1–4 页 | 独立的法院记录，说明货物运输范围、开证行、卖方受益人、实际加具保兑及原信用证项下的后续单据工作。所引段落未给出环境资源数量或保兑通知时间。 |
| `ghg-product-standard-2011` | standard | [世界资源研究所与世界可持续发展工商理事会《产品生命周期核算与报告标准》，2011 年](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf#page=36)，第 7–9 章，尤其第 7.2 节、第 7.3.1 节中的服务交付及第 9.2 节 | 可归属过程边界、服务生命周期、初级数据、直接划分与实体分配原则。业务归属和数量须有单独凭证。 |
