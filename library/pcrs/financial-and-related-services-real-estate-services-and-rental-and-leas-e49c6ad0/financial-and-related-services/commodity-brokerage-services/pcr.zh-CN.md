---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.commodity-brokerage-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 机构客户交易所上市原油期货订单代理执行服务

## 1. 范围与适用性

适用于外部经纪商代表法律上独立的机构客户，对交易所上市原油期货合约的一笔原始授权订单实际提供的有酬执行服务。核实经纪商实际作为客户的执行代理、原始订单有实际执行、客户收到执行确认并核对接受结果。经纪商须实际收到可归属于该次执行的正额报酬，扣除适用冲回及代收代付费用。同一主体兼营相关账户承载或清算时，应以相互匹配的记录核对执行职能、报酬与资源边界。复合服务无法拆分时暂不纳入定量服务组。

United States 12 Month Oil Fund 2025 财年年报记载了实际原油期货交易及相关应计经纪佣金，并列出外部期货佣金商，说明执行和清算的合并费用，另列托管和交易所授权。有些主体被描述为仅承担清算，因此该报告不足以将某笔执行归属于这些主体。应计汇总佣金证明历史业务及其费用。具体原始订单、执行者、匹配的确认及已收到的净执行报酬仍待核实。另一独立资料为美国上诉法院 871 F.2d 1402 号判决意见，记载 Farmland 委托 Frazier-Parrott、该经纪商实际代表机构执行石油期货订单、商定佣金及 Heinold 单独承担清算。裁判意见明确争议涉及原油期货。符合本规则的单笔订单、最终接受及净执行付款仍待核实。另案 Marex 2024 财年集团报告单独披露了实际代理与执行佣金及清算业务。三项资料来自不同背景，分别支持不同的业务边界。各项研究须有自身可核对的证据。

CPC 3.0 子类 71522 涵盖商品、商品期货及期权以外的金融衍生品经纪。本规则范围更窄，仅纳入上述机构客户的交易所上市原油期货代理执行。排除期权经纪（71521）、单独提供的清算及结算（71523）、交易所运营（71551）、托管（7154）、自营或由交易主体承担市场风险的交易、普通实物批发中介、原油实物交割或使用，以及组合管理、投资建议和独立转介服务。执行确认可证明经纪服务实际提供，合约后续清算或交割状态另行区分。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.commodity-brokerage-services |
| classification_refs | CPC 3.0 71522，限于已核验有酬的机构客户交易所上市非期权原油期货订单代理执行 |
| covered_products | 针对一笔原始授权机构订单，由独立外部经纪商代表客户执行，客户接受执行确认且经纪商收到调整后的相应报酬 |
| excluded_products | 期权经纪、实物采购与交付、自营或以交易主体身份匹配双方的交易、交易所运营、清算、托管、组合管理、建议和独立转介 |
| representative_product | 外部经纪商就一笔原始原油期货订单提供有酬执行，双方业务记录均识别已完成的服务 |
| production_route | 接收授权委托和原始订单 → 代表客户提供执行 → 交付执行确认 → 核对客户接受的范围及已收执行报酬 |
| market_state | 实际执行获证实，客户收到并核对确认，经纪商收到执行报酬，适用调整已核对 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 由外部经纪商代理执行一笔经机构客户授权的交易所上市非期权原油期货原始订单 |
| How much | 一次已确认、对账并付款的原始订单执行服务 |
| How well | 匹配客户授权、独立执行代理角色、符合的合约类别、执行记录、接收方确认、已接受结果及收到的可归属报酬 |
| How long or cycle | 从可归属的订单接受与执行支持至交付确认及执行报酬对账，包括声明截止日内的调整 |
| reference_flow_link | confirmed_crude_futures_order |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一次已确认且收款的机构客户交易所上市原油期货订单代理执行服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 机构客户及执行法人的角色; 脱敏的原始订单及获授权经纪服务范围; 上市非期权原油期货类别; 实际执行及客户匹配接收与接受记录; 全部执行或获接受的最终部分执行状态及更正状态; 已收净执行报酬及代收代付费用拆分; 分列清算、交易所设施及托管边界; 服务组期间、截止日、资源范围及分配 |

原生计数单位 Item(s) 的换算因子为 1。每笔满足上述条件的原始客户订单计一次。同一订单分批成交、修订或多个确认记录均不增加输出。最终部分执行须经客户认可为已接受的最终服务、未执行部分已关闭且保留执行报酬已核对，方可计一次。全额执行与已接受的最终部分执行在服务范围或资源需求存在实质差异时，应分列披露和核算。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| verify_order_count | confirmed_crude_futures_order | 物品数量 | Item(s) | 通过 cp_execution_close 核对符合条件且去重的原始订单数量 N。排除拒绝、完全未执行、已冲回或未结订单及重复确认。 |
| retain_physical_units | 清单行 | 交换专用流属性 | 交换专用单位 | 将各资源可归属的实际物理量或服务活动量除以 N，保留交换分子单位。金融资产金额、单内合约数、标的商品量及报酬不作为物理资源量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 外部经纪商接受机构客户授权的合格原油期货订单以代理执行 |
| starting_condition_role | 可追踪经纪作业的起点。可证明归属于该服务组的共用准备或容量需按份额计入。 |
| product_classification_scope | CPC 3.0 71522，限于外部经纪商为一笔已对账并收款的上市原油期货订单提供的代理执行 |
| recursive_input_rule | 纳入适用上游范围，包括经纪办公能耗、外购计算与记录存储，以及单独外购的执行确认支持 |
| upstream_dataset_requirement | 核实资源量与单位、角色、技术、场所、时段及供应商复合服务边界 |
| disclosure | 声明委托及机构角色、获接受订单定义和更正后状态、费用对账边界、排除职能、观察窗口与资源缺口 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| capture_exec_work | 经纪商服务范围 | 纳入经纪商实际接单、代表客户执行、形成并核实送达执行确认及对账的工作，包括可归属的更正。供应商仅纳入经纪商为此实际外购的作业。 | cpc-3-notes, farmland-court-1989, ghg-product-standard |
| split_neighboring_services | 执行与市场基础设施 | 分列客户投资决策、实际交易所运营、清算、托管、资金与抵押品处理、实物交割及物流，即使同一主体提供也分开。其他职能产生的确认记录在适用时可作为执行凭证。 | cpc-3-notes, usl-annual-2025, farmland-court-1989, marex-annual-2024 |
| identify_net_execution | 执行报酬及服务商 | 将执行报酬及其实际收款追溯至对应服务。由其他主体代收时，核实记录所示的实际收款方及扣除适用冲回、可识别代收代付款项后的金额。服务费结清与金融合约清算分开。 | usl-annual-2025, marex-annual-2024 |
| screen_material_inputs | 经纪作业及供应商 | 审查重要用电等设施资源、设备使用与寿命分配、数字投入、外购支持及废物。披露实际量值或供应商范围的缺口，核对供应商服务足迹与单独计入的资源是否重叠。 | ghg-product-standard |

## 6. 过程清单结构

使用已声明的服务组及经纪商和供应商实际记录。拟列明的投入用于交换确实发生时指导核算。区分已核实未发生与情况未知。逐项评价其他重要投入，包括共用公用资源、设备与耗材。公开清单保留汇总量及脱敏证据索引。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| accept_agency_order | 接受订单并核对获授权代理范围 | required | 有据的机构客户执行委托已实际接收 | 记录可归属的经纪场所资源和范围核对 | 每笔已完成订单的资源 |
| provide_order_execution | 提供纳入范围内的代理执行 | required | 有代表获授权客户实际执行的凭证 | 归集执行经纪商的服务资源 | 每笔已完成订单的资源 |
| confirm_execution_close | 确认并核对经纪执行 | required | 匹配客户确认、最终接受范围及已收可归属报酬 | 计量一次完成的原始订单服务 | 1 笔已完成订单 |

### 过程：接受订单并核对获授权代理范围（`accept_agency_order`）

#### 输入

##### 产品流

###### 经纪办公场所用电（`brokerage_workspace_electricity`）

使用纳入范围的经纪作业从开始到关闭的实际办公用电及其在共用办公负荷中的适用份额。排除同址无关部门负荷及已另计的供应商用电。

- 选定流：经纪办公场所外购市电
- 流属性/单位：能量 / kWh
- 数量规则：实测且可归属的经纪办公用电（kWh）除以 N
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：现场特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_workspace_energy`
- 来源：`ghg-product-standard`

### 过程：提供纳入范围内的代理执行（`provide_order_execution`）

#### 输入

##### 产品流

###### 代理执行外购计算服务（`purchased_execution_compute`）

以供应商可比计量口径取得可归属虚拟处理器活动量，匹配供应商实测服务的清单因子。无法核实虚拟处理器小时数时，记录另行计量的相容服务口径或缺口。

- 选定流：归属于经纪商代理执行的外购托管计算服务
- 流属性/单位：虚拟处理器时间 / vCPU-h
- 数量规则：供应商实测可归属的虚拟处理器小时数除以 N
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：现场特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_execution_compute`
- 来源：`ghg-product-standard`

### 过程：确认并核对经纪执行（`confirm_execution_close`）

#### 输入

##### 产品流

###### 外购执行确认记录存储（`purchased_confirmation_storage`）

按已声明可归属的保留期核算实际占用容量，移除托管计算或外购支持已包含的重叠存储。

- 选定流：执行确认与对账记录托管存储服务
- 流属性/单位：存储容量乘以时间 / GB-month
- 数量规则：可归属的外购记录存储占用量（GB-month）除以 N
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：现场特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_confirmation_storage`
- 来源：`ghg-product-standard`

###### 外购执行确认核对支持（`purchased_confirmation_support`）

使用经供应商核实且为代理执行确认所做的匹配及核对作业。同一主体提供的清算、基金行政管理或托管分开。

- 选定流：经纪商外购的执行确认核对支持服务
- 流属性/单位：作业人员时间 / h
- 数量规则：实际外购且经核实的可归属确认支持小时数除以 N
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：现场特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_confirmation_support`
- 来源：`usl-annual-2025`, `ghg-product-standard`

#### 输出

##### 产品流

###### 已确认且收款的原油期货订单代理执行（`confirmed_crude_futures_order`）

核实实际代理执行、机构客户收到并接受结果及经纪商收到执行报酬后，对一笔已对账原始订单计一次。

- 选定流：一次已确认且收款的机构客户交易所上市原油期货订单代理执行服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：现场特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_execution_close`
- 来源：`cpc-3-notes`, `usl-annual-2025`, `farmland-court-1989`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| trace_broker_resources | 直接及共用经纪资源 | 先将计量或日志活动追溯至执行服务，细分不同部门和外购服务。共用办公负荷按已观测设备运行或导致资源消耗的经纪人员作业分配，计算按可归属的供应商计量活动分配，存储按可归属的容量和占用时间分配。直接归属量、分配量和剩余量须与同一电表或供应商总量核对。 | ghg-product-standard |
| reconcile_parent_and_exceptions | 分批成交、部分完成及更正 | 仅对最终结果已确认并支付的原始订单计数。区分全部完成与获接受的最终部分执行。重试、未成交、取消作业及争议在实际作业和归属有证据时计入相应服务池，均不增加输出。按冲回或更正更新原单计数及服务组。 | ghg-product-standard |
| align_period_and_outsourcing | 跨期和外包服务 | 声明资源与关闭期间，将本范围内前后期间的工作仅一次归入原服务组。受托供应商为经纪交付提供支持时，按可归属份额计一次实测服务。执行记录被移交另一机构清算时，另行界定清算职能，避免重复记录经纪输出。 | farmland-court-1989, ghg-product-standard |
| require_causal_drivers | 费用记录与活动记录 | 用商业记录核实付款。所付费用、交易金额、标的商品量和资产持有量不构成物理分配依据。重要共用投入使用有证据支持的实测驱动，未解决的重要份额暂不用于定量。N 须大于零。 | usl-annual-2025, marex-annual-2024, ghg-product-standard |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_execution_close | confirm_execution_close | 一次已对账并收款的经纪执行 | 委托、执行与接收确认、经纪费收款及调整记录 | 脱敏的原始及后续单号、独立主体角色、合约类别、订单授权、实际执行及送达、接受的最终状态、报酬收取、排除与更正 | 将原始订单与实际执行法人的确认及客户独立接受或对账凭证匹配。按匹配记录核实已收执行报酬已扣除适用冲回和代收代付项目，原始订单仅关闭一次。 | Item(s) | 每笔原始订单及重要更正 | 委托、实际服务及声明的关闭截止日 | 实际代理商、机构客户及相关主体的边界 | per reference flow | 独立匹配的接收及商业凭证，最终状态、报酬范围及去重均可核验 |
| cp_workspace_energy | accept_agency_order | 经纪办公用电 | 电表及办公作业记录 | 地域、供电类型、边界、区间、kWh、相关设备运行及合格工作池 | 使用直接计量或与 cp_service_activity 匹配的可物理分配实测量，将实际办公能耗对应经纪活动。与场所总量核对。 | kWh | 每个观测计量区间 | 可归属的订单接收到关闭及更正 | 实际代理机构办公场所和实物电力供应 | per reference flow | 明确的计量边界、观测驱动及可复核对账 |
| cp_execution_compute | provide_order_execution | 实际外购托管计算 | 供应商使用量明细及服务定义 | 脱敏支持的功能组、实际用量、活动口径、区间、地域及资源覆盖 | 使用供应商计量的合格经纪作业虚拟处理器小时数。核对技术和活动口径相符，以及服务包中托管用电和存储是否重复。 | vCPU-h | 各适用供应商区间 | 可归属执行及关联更正 | 实际采购的计算服务及报告地域 | per reference flow | 供应商实测资源及相容服务定义 |
| cp_confirmation_storage | confirm_execution_close | 外购确认及对账记录存储 | 供应商实测存储报告 | 地域、覆盖期、占用 GB、GB 口径、时长及其他供应商服务包内的存储 | 将供应商证实的存储占用量和时间匹配可归属记录。核对与外购计算及确认支持是否重叠。 | GB-month | 各适用的使用及留存区间 | 可归属记录的实际使用及声明保留期 | 实际数字存储供应商及服务地域 | per reference flow | 供应商核对的占用及覆盖报告 |
| cp_confirmation_support | confirm_execution_close | 外购经纪确认支持 | 供应商服务范围及活动记录 | 脱敏服务证据、责任、交付任务范围、区间、相关作业人员小时数及已包含的数字资源 | 将供应商实际作业时间用于有独立证据的执行确认与对账。核实同一作业未作为单独清算或客户行政服务有酬提供。 | h | 各实际外购支持区间 | 确认及相关关闭与更正 | 实际采购服务和相关作业 | per reference flow | 同订单支持凭证及独立核实的范围和小时数 |
| cp_service_activity | accept_agency_order | 资源归属的因果活动 | 实际作业记录、设备运行及供应商报告 | 脱敏服务组、范围及阶段、时间覆盖、活动驱动、清单资源池及分配凭证 | 从相邻职能拆分实际代理接单、执行和确认。记录导致共用消耗的实际活动，包括可归属的例外，并与各资源池核对。 | h | 每项活动记录或有证据的代表性观察 | 实际作业至截止日，包括跨期对账 | 机构办公场所及实际外购服务范围 | per reference flow | 实际任务或运行记录、记录的驱动及核对后总量 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_order_count | confirmed_crude_futures_order | 遵循最终部分执行及调整规则，每笔合格已对账原始订单计一次，N 须为正数。 | cp_execution_close | 合格数量 N，单位 Item(s) | cpc-3-notes, farmland-court-1989, usl-annual-2025 |
| calc_workspace_power | brokerage_workspace_electricity | 汇总直接计量或按因果归属的经纪办公用电并除以 N。 | cp_workspace_energy, cp_service_activity, N | kWh 每笔已完成订单 | ghg-product-standard |
| calc_execution_compute | purchased_execution_compute | 汇总供应商实测且口径相容的可归属虚拟处理器小时并除以 N。 | cp_execution_compute, cp_service_activity, N | vCPU-h 每笔已完成订单 | ghg-product-standard |
| calc_record_storage | purchased_confirmation_storage | 按统一 GB-month 口径汇总可归属的外购记录存储活动量并除以 N。 | cp_confirmation_storage, cp_service_activity, N | GB-month 每笔已完成订单 | ghg-product-standard |
| calc_confirmation_support | purchased_confirmation_support | 汇总经核实且无重复的外购执行确认支持作业小时数并除以 N。 | cp_confirmation_support, cp_execution_close, N | h 每笔已完成订单 | ghg-product-standard |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_separate_role | 执行代理与机构客户 | 以同期记录核对实际执行主体和机构客户。需有独立证据识别符合条件的代理执行范围，费用合并发票或供应商集团名称只作辅助凭证。 | 脱敏委托、原始订单、实际执行者的确认及不同主体角色 |
| quality_close_and_fee | 实际执行、客户接收及报酬 | 核实客户收到并接受、最终状态、收到的可归属净报酬及更正。非公开凭证在受控记录中保存。公开的年度汇总不足以替代这些凭证。 | 匹配的时间范围、客户和经纪商对账单、确认、费款对账及更正记录 |
| quality_physical_scope | 环境资源数据 | 核对实际资源消耗的单位、场所、时期、供应商角色和覆盖。核对共用及复合供应商范围，披露重要缺口、估计及有证据支持的分配敏感性。 | 场所计量、供应商活动量和功能范围、核验记录及资源池对账 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_execution_scope | 实际代理作业 | 核实合格的上市原油期货、原始委托、独立经纪商与机构客户角色，确认交易所运营、清算、托管和客户投资决策已分开。 | cpc-3-notes, usl-annual-2025, farmland-court-1989, marex-annual-2024 |
| validate_paid_confirmation | 已计数的原始订单 | 要求实际执行、匹配客户接收及最终接受结果、已收净执行报酬和唯一原始关联。应用最终部分执行及冲回规则。无法拆分的订单服务或费用暂不纳入定量服务组。 | usl-annual-2025, farmland-court-1989, marex-annual-2024 |
| validate_resources | 资源计量和归属 | 要求 N 大于零，资源量及分配有来源支持。核查分子单位、场所和供应商边界及重叠作业。重要标识、量值或范围未解决时，暂不用于定量。 | ghg-product-standard |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | background_dataset |
| allowed_use | 经科学审查并核实研究记录后，用于可比的机构客户交易所上市原油期货订单代理执行，以每笔已完成订单计，匹配服务与地域范围、接受的订单状态及资源覆盖。 |
| excluded_use | 商品或燃料生命周期、交易所运营、清算或托管足迹、期权经纪、其他金融服务、资产或付款估算及交易建议 |
| required_metadata | 脱敏的委托及主体、合格合约类别、原始订单及接受的最终状态、实际执行和经纪商报酬收款范围、资源期和地点、分配及供应商范围 |
| required_quality_disclosure | 确认及报酬匹配完整性、部分执行和冲回处理、量值和不确定性、排除项、供应商活动重叠及候选审查状态 |
| update_trigger | 代理委托、合约范围、执行或确认职能、费用边界或对账、资源供应商、分配、地域或重要更正发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| cpc-3-notes | official_guidance | [联合国统计司《CPC 3.0 版分类说明》，2025 年 6 月 30 日，第 389–391 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=389) | 商品及非期权衍生品经纪，与期权、清算、托管及交易所运营的边界 |
| usl-annual-2025 | literature | [United States 12 Month Oil Fund，2025 财年 10‑K，第 1 项期货佣金商、第 7 项组合费用及附注 4，第 85–86 页](https://www.sec.gov/Archives/edgar/data/1405528/000110465926021509/usl-20251231x10k.htm) | 实际机构原油期货、应计复合佣金、中介职能差异以及独立托管和交易所授权。单笔执行归属、费用组成或订单关闭仍待核。 |
| farmland-court-1989 | literature | [美国第八巡回上诉法院，第 87-2653 号，871 F.2d 1402（1989 年），第 1–4 段](https://law.resource.org/pub/us/case/reporter/F2/871/871.F2d.1402.87-2653.html) | 在曾有争议的历史业务中，机构客户和外部经纪角色、实际石油期货执行、商定佣金及独立清算服务。未核实单笔符合条件的关闭记录或已收净执行报酬。 |
| marex-annual-2024 | literature | [Marex 集团向美国证券交易委员会提交的 2024 年年报，业务回顾及附注 5，第 178–179 页](https://www.sec.gov/Archives/edgar/data/1997464/000199746425000022/marexgroupplc2024groupan.htm) | 按业务分列的实际代理及执行佣金和清算。集团报告未单独识别研究订单及手续费。 |
| ghg-product-standard | standard | [世界资源研究所及世界可持续发展工商理事会《产品生命周期核算与报告标准》，2011 年，第 7–9 章](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 清单边界、可归属活动数据及分配 |
