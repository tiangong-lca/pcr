---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-services-related-to-investment-banking
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 新发行普通股基础发售的包销服务

## 1. 范围与适用性

本 PCR 涵盖一次已完成的包销委托，限于同一注册公开发行中由发行人新发行的基础发售普通股。发行公司是承销服务的接受方。承销商依据协议以购入方身份承诺购买该部分股份，并执行初次发售和交割工作。承销团可以由代表及其他成员共同交付服务，成员分别承担购买义务。CPC 3.0 子类 71519 涵盖证券承销及包括尽力代销在内的其他投资银行服务。本 PCR 限于已完成交割的发行人基础发售部分。[来源：`unsd-cpc-underwriting-2025`]

Reddit 的最终招股说明书列明摩根士丹利、高盛与摩根大通证券为各承销商的代表，并区分发行人新发基础股份 15,276,527 股、售股股东出售的 6,723,473 股和单独的发行人增购选择权。招股说明书载有款券交割安排。Reddit 披露于 2024 年 3 月 25 日完成发行，承销商全额行使增购选择权，额外购入发行人的 3,300,000 股新股。经审计的年度报告确认新股发行、募集款到账，以及发行人承担的承销折扣和佣金总额。证券于 3 月 21 日开始交易。经修订的表格 8-K 更正募集款总额，交割日期和股份划分并未变更。这些披露证明符合范围的实际包销委托及发行人基础发售的边界。公开承销报酬表披露约定条款，年度报告披露的实际费用合计包含已行使的选择权。公开披露缺少基础发售实际费用的独立对账、各承销商基础部分交割记录和实物清单。研究须核验实际交付及资源使用。[来源：`reddit-final-prospectus-2024`、`reddit-ipo-closing-2024`、`reddit-annual-report-2024`]

售股股东的存量股份和发行人增购选择权对应的额外股份不进入本参考流，即使两者同日交割。另排除尽力代销、独立咨询、二级市场经纪执行、交易所及监管机构的行政活动、做市与稳定交易、持续托管，以及 CPC 71512 的自营风险投资。纳入承销商与外部供应商为该基础发行开展的可归属协调，止于核验完成首次交付。发行人的资金用途和经营在服务清单范围之外。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-services-related-to-investment-banking |
| classification_refs | CPC 3.0 71519，范围窄于整个子类 |
| covered_products | 一次注册公开发行中，为发行人基础发售新发行普通股实际完成的包销服务 |
| excluded_products | 售股股东股份、发行人增购选择权对应股份、尽力代销、二级经纪、交易所和监管机构自身业务、做市、托管及自营投资 |
| representative_product | 承销团完成的一项发行人基础普通股包销委托，具备核对后的股份交付和付款记录 |
| production_route | 委托准备和尽职调查 → 协调首次发售和初始分销 → 核对发行人基础股份接收、付款结算和初始交付 |
| market_state | 已完成所声明发行人基础部分的包销，具备股份和款项的实际交割证据 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 交付一次所声明的注册公开发行中发行人基础发售新发行普通股的包销服务 |
| How much | 按发行人、公开发行及所声明普通股类别，计一项已完成的发行人基础部分包销委托 |
| How well | 有已执行的包销购买义务、以已结算付款换取发行人新发基础股份的接收证据，以及约定的初始分销交付记录 |
| How long or cycle | 从首次可追溯归属的委托准备，至确认发行人基础部分的股份交付、付款结算和初始交付 |
| reference_flow_link | `accepted_underwriting` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的发行人基础普通股发售包销服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 发行人和唯一公开发行代号; 新发行普通股类别及基础发售部分; 包销购买义务; 承销团角色和成员覆盖; 分别记录的售股股东和增购选择权部分; 活动期间及地点; 交割和初始交付证据; 外购支持及分配覆盖 |

汇总全体承销团成员、账户和付款后，同一声明范围的委托只计一次。股数用于核对交易记录并区分发行部分。佣金、股份数量、发行价值及募集款均不能作为实物交换量或分配份额的依据。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `engagement_count` | reference product | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 使用 cp_acceptance。只有包销购买、发行人基础股份发行及交付和已结算付款在同一声明范围内相符时，才计为已交付的委托。 |
| `electricity_amount` | preparation_electricity, coordination_electricity, close_electricity | 能量 | kWh | 记录对应场址和期间的实测能量，供应商单位换算须有记录的系数，保留原参考分母。 |
| `operational_service_units` | underwriting_counsel, roadshow_hosting, issuance_settlement | 时间或物品数量 | h 或 Item(s) | 法律服务使用已交付工时，网络直播托管使用范围内的供应商资源小时，首次发行结算使用已核验的服务事件。各用量分别与供应商清单口径匹配。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 首次有记录的承销工作可归属于身份明确的发行人及发行项目，并可划入发行人的基础发售普通股部分 |
| starting_condition_role | foreground_start |
| product_classification_scope | 一次注册公开普通股发行中发行人基础部分的包销，直至首次发行的交割和初始交付完成对账 |
| recursive_input_rule | 将有记录的外包工作及参与成员过程归属于同一委托。同一交付活动即使出现在多个成员或供应商记录中，也只计一次。 |
| upstream_dataset_requirement | 电力和设备须匹配实际供给地域和技术，购买服务须匹配交付基准、场址及范围。披露重要的不匹配投入。 |
| disclosure | 发行和发行部分的边界、实际场址及期间、参与成员和有记录成员、供应商重叠、分配记录、初始交付证据及覆盖缺口 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `boundary_primary` | 纳入可归属的实际尽调、准备和承销团协调，承销商为首次发售和初始分销开展的工作，以及对发行人基础股份的接收、付款及相关约定交付。纳入同一委托的返工，记录参与情况，并区分交割、首日交易、登记及签约日期。 | unsd-cpc-underwriting-2025, reddit-final-prospectus-2024, reddit-ipo-closing-2024, reddit-annual-report-2024 |
| `boundary_tranches` | 用协议及交割记录区分发行人基础股份、售股股东股份和发行人选择权对应股份。任何同期增购单独记录。只将经核验的共享资源归入基础发售范围，并披露无法归属的部分。 | reddit-final-prospectus-2024, reddit-ipo-closing-2024, reddit-annual-report-2024 |
| `boundary_supply` | 纳入承销商为基础发售委托实际交付或购买的文件处理、法律、路演支持及结算协调。明确供应商、委托工作及与发行人和其他承销商活动的重叠。发行人独立委托的工作、交易所及监管机构自身活动均在边界之外。 |  |
| `boundary_cutoff` | 截点为基础部分股份发行、购买、付款和初始交付对账完成。排除独立经纪执行、稳定交易和做市、后续转移及长期托管。发行人自身业务和募集资金用途属于其他产品系统。 | unsd-cpc-underwriting-2025, reddit-ipo-closing-2024 |

## 6. 过程清单结构

筛查办公场所实际能耗、设备制造和使用、电子文件托管、网络流量、线下场地服务、各出行方式的实际活动、供热和制冷、耗材、废物及场址释放。除已列卡片外，重要活动均按实际记录作为独立原子流纳入。对缺乏证据的重要用途标注为未知，并与有证据证明不存在和范围排除分别处理。公开案例未披露具体场址、供应商用量或实物活动量。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| prepare | 准备发行人基础部分包销委托 | required | 可归属所声明发行及其基础部分的实际工作 | foreground_production | 每参考流 |
| coordinate | 协调首次发售和初始分销 | required | 覆盖范围内承销主体和供应商的实际协调 | foreground_production | 每参考流 |
| close | 接收发行人基础股份并核对交割和初始交付 | required | 文件证明的初始交付和付款符合 cp_acceptance | foreground_production | 每参考流 |

### 过程：准备发行人基础部分包销委托（`prepare`）

#### 输入

##### 产品流

###### 准备用交流电（`preparation_electricity`）

纳入可归属尽调和文件处理的实测电量。记录成员场址和适用供电信息。区分分配所得的共用办公用电与已自含用电的外购活动。

- 选定流：交流电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流可归属的实测或账单核对准备电量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_prepare_power`

###### 承销商的发行法律服务（`underwriting_counsel`）

采购外部法律服务时，按实际为承销方审核本次发行的可归属工时计一次。同一委托内已包含交割审核时，在本行计入。区分发行人或售股股东独立购买的法律工作，并核对共用法律记录。

- 选定流：承销法律审核服务
- 流属性/单位：时间 / h
- 数量规则：每参考流可归属的已交付法律工时。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_counsel`

### 过程：协调首次发售和初始分销（`coordinate`）

#### 输入

##### 产品流

###### 发售协调用交流电（`coordination_electricity`）

纳入覆盖范围内承销商为实际发售和分销协调使用的电量。将共用电表与准备和交割阶段核对。第三方托管电力计入其供应商边界。

- 选定流：交流电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流可归属的实测或账单核对协调电量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_coord_power`

###### 发售网络路演托管（`roadshow_hosting`）

购买托管路演服务且服务于本委托时，记录归属于发行人基础发售工作所占用的供应商资源小时。核对发行人和承销团的共用记录，查明会议、内容传送和网络负荷是否已包含在托管清单中。仅有参会时长不足以确定托管负荷。

- 选定流：网络路演直播托管服务
- 流属性/单位：时间 / h
- 数量规则：每参考流可归属的供应商直播托管资源小时。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_webcast`

### 过程：接收发行人基础股份并核对交割和初始交付（`close`）

#### 输入

##### 产品流

###### 交割用交流电（`close_electricity`）

记录承销商实际为接收、结算协调和核验使用的电量。确认从单列负荷中扣除与设施、设备或供应商总量之间的重复部分。

- 选定流：交流电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流可归属的实测或账单核对交割电量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_close_power`

###### 新股发行结算服务（`issuance_settlement`）

可归属的处理服务实际支持所声明交割时，记录观察到的新股发行结算事件，并匹配所采用的款券交割路径。服务止于初始交付，计入另行交付的投入前先核对供应商捆绑活动。

- 选定流：新发行证券结算处理服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流可归属的新股发行处理事件数。
- 数值来源模式：`foreground_record`
- 适用范围：`route_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_settlement`

#### 输出

##### 产品流

###### 已完成的发行人基础普通股发售包销服务（`accepted_underwriting`）

核验发行人基础股份交割及约定初始交付后，确认一项产出。要求具备该部分的购买记录、经对账的股份交付和已结算付款。签署协议、首日交易或后续股份变动均不足以证明产出完成。

- 选定流：已完成的发行人基础普通股发售包销服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_acceptance`
- 来源：`reddit-final-prospectus-2024`, `reddit-ipo-closing-2024`, `reddit-annual-report-2024`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `direct_and_shared` | 首先将可直接归属的活动分别计入各自交付范围。拆分共同交付的工作，以可证实的物理量或运营驱动量分配共享负荷，例如资源占用时长或服务器实测用量。驱动量须表征同一期间及完整分母覆盖的所测资源。被排除部分消耗共享资源时，仍应纳入总量核对。 | ghg-product-standard-2011 |
| `member_and_provider_overlap` | 使用统一活动台账核对牵头承销商、其他实际购买股份的承销主体及第三方服务。共用法律审核或路演在分配基础发售份额之前，须核对范围及实际任务或资源使用。只有牵头承销商记录时，除非其余成员活动均有记录，否则仅属于部分覆盖。 | ghg-product-standard-2011 |
| `financial_context` | 证券、现金和协议费用属于交易证据。基础发售及其他部分的股数用于交割核对和识别潜在的共同工作，不得用佣金、资金、股数、发售价格或交易价值分配实物影响。重要工作量份额缺少证据时，不出具完整的基础发售估计。 | reddit-final-prospectus-2024, reddit-annual-report-2024 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_prepare_power` | prepare | preparation_electricity | 仪表或电费记录和工作台账 | 场址、电表、期间、kWh、基础部分及总资源驱动量 | 将直接计量或分配所得电量与所记录的准备活动核对 | kWh | 每个测量期 | 可归属准备期间 | 纳入的承销商工作场址 | 每参考流 | 电表记录或账单、计量边界及使用台账 |
| `cp_counsel` | prepare | underwriting_counsel | 法律工作委托单和工时记录 | 供应商、任务和地点、已交付工时、交易及发售部分覆盖 | 排查共同委托和重复后，汇总可归属的已交付任务工时 | h | 每项已交付任务 | 准备至约定初始交付 | 外购法律服务范围 | 每参考流 | 脱敏工时记录及供应商清单边界 |
| `cp_coord_power` | coordinate | coordination_electricity | 仪表或电费记录和工作台账 | 场址、电表、期间、kWh、活动及分配驱动量、各阶段共用情况 | 用直接活动或共用驱动量和阶段总量核对协调用电 | kWh | 每个测量期 | 发售和初始分销协调期间 | 纳入的协调场址 | 每参考流 | 账单或仪表记录、供电身份和阶段台账 |
| `cp_webcast` | coordinate | roadshow_hosting | 托管活动记录及合同范围 | 供应商地域、覆盖过程、资源小时、共享范围及归属依据 | 核对实际托管资源小时并排除重复的服务覆盖 | h | 每场已交付路演或测量期 | 可归属发售期间 | 实际托管地域和支持任务 | 每参考流 | 供应商活动记录及模型边界 |
| `cp_close_power` | close | close_electricity | 仪表或电费记录和工作台账 | 场址、电表、期间、kWh、交割活动和各项已纳入分配量 | 匹配场址记录与交割，排除同一仪表中已归于其他阶段的电量 | kWh | 每个测量期 | 交割至初始交付确认 | 实际覆盖的交割场址 | 每参考流 | 电表记录或账单及核对后的使用和供电记录 |
| `cp_settlement` | close | issuance_settlement | 供应商处理记录 | 供应商、发行路径、已完成事件代号和时间、款券交付范围、捆绑覆盖 | 将基础新股交付与供应商事件核对，消除供应商及参与方间的重复覆盖 | Item(s) | 每项已结算事件 | 首次发行交割和初始交付 | 初次发行路径及已识别的处理供应商 | 每参考流 | 脱敏事件记录及供应商清单相容性 |
| `cp_acceptance` | close | accepted_underwriting | 承销协议和核对后的交割记录 | 发行及发行人代号、新发行股份类别、基础部分、承销主体及角色、股份交付和已结算付款证据、初始交付确认 | 将已执行义务与实际发行和付款记录匹配并确认初始交付。单独核对发行人及承销商基础部分记录。 | Item(s) | 每项已验收的发行人基础部分委托一次 | 开始准备至初始交付完成 | 发行人及参与成员记录范围 | 每参考流 | 脱敏协议、验收、结算确认、股份交付台账及初始交付凭证 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `accepted_count` | accepted_underwriting | 依照 cp_acceptance，将已完成交割的委托计为一项。同一发行人基础范围的承销团各成员贡献和多次验收记录均不增加参考产出。 | cp_acceptance | 单位为 Item(s) 的已验收服务量 |  |
| `base_attributable_use` | preparation_electricity, underwriting_counsel, coordination_electricity, roadshow_hosting, close_electricity, issuance_settlement | 汇总无重叠的直接量和可归属的共享量。共用资源以实测总量乘以基础部分驱动量，再除以同期对应驱动总量。用结果除以已核验委托数，保留交换量原有分子单位。 | cp_prepare_power, cp_counsel, cp_coord_power, cp_webcast, cp_close_power, cp_settlement, cp_acceptance | 每参考流按记录单位计量的交换量 | ghg-product-standard-2011 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_tranche` | accepted_underwriting | 交叉核对发行、新股类别、基础发行、适格当事方、已完成购买、付款和初始交付。依据实际记录区分发行人增购选择权和售股股东。 | 承销条款和相匹配的交易及注明范围的交付记录 |
| `quality_coverage` | 所有清单行 | 核对成员和供应商的数据边界。分别记录实际活动、代理假设、不存在的资源和未计量的重要投入。保护非公开买方、账户和合同细节。 | 脱敏边界和分配台账、电力及供应商覆盖记录、已识别的完整性限制 |
| `quality_sources` | 所有清单行 | 核验上游的地域、技术及时间代表性与清单单位匹配。重要过程或上游链接缺少依据时，不声称足迹完整。 | 数据集和单位核验、供应商覆盖及有记录的不确定性 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_acceptance` | 核实已按包销承诺购买发行人基础范围的新发行普通股，已以结算付款交付，并与约定初始交付对账。另行核验交割日期，首日交易或注册本身不足以证明交割。 | reddit-final-prospectus-2024, reddit-ipo-closing-2024, reddit-annual-report-2024 |
| `validate_scope` | 核对所声明发行人基础部分及各成员活动。排除基础发售之外的售股股东及增购股份所耗资源，避免各方和阶段重复计算相同项目时间或供应商服务。 | reddit-final-prospectus-2024, reddit-ipo-closing-2024 |
| `validate_units` | 验证唯一参考流为一项包销委托，单位 Item(s)。实物与服务分子单位应匹配各自清单，共用资源按可证实总量核对分配。财务量不能作为交换量代理。 | ghg-product-standard-2011 |
| `validate_coverage` | 明确标注缺失的成员活动、上游记录及不可得的分配证据。招股说明书或年度汇总只提供交易背景。保留脱敏审计证据，并控制对非公开记录的访问。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一项已核验的发行人基础发售包销委托的前景单元过程或链接模型 |
| downstream_use | 从实际承销交付至首次发行交割和初始交付的清单或环境评估 |
| allowed_use | 具有已声明的承销团及供应商覆盖、相当的交割程度及可比活动和供应地域的基础普通股发售包销委托 |
| excluded_use | 证券数量、投资建议、融资排放、售股股东或发行人的增购部分、持续交易及托管、发行人经营足迹 |
| required_metadata | 参考流限定信息、已交割的发行人基础范围和角色、可归属活动和地域覆盖、供应商各阶段边界、分配及交割证据 |
| required_quality_disclosure | 已知成员、供应商及地理覆盖、边界排除、估计、缺失记录，以及对完整性和用途的限制 |
| update_trigger | 包销委托、发行部分、交割或初始交付、成员名单、供应商重叠、消耗驱动量发生变化，或获得此前缺失的重要证据 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-underwriting-2025 | official_guidance | [联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日版](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=389)，第 389 页，子类 71519 | 证券承销及该子类覆盖的其他服务的区分 |
| reddit-final-prospectus-2024 | literature | [Reddit 于 2024 年 3 月 20 日出具的表格 424B4 最终招股说明书](https://www.sec.gov/Archives/edgar/data/1713445/000162828024012380/reddit-final424b4.htm)，封面及第 223–224 页承销商章节 | 发行人基础发售与售股股东范围、代表及各承销主体各自义务、选择权及款券交割 |
| reddit-ipo-closing-2024 | literature | [Reddit 于 2024 年 3 月 25 日提交的表格 8-K 第 8.01 项](https://www.sec.gov/Archives/edgar/data/1713445/000162828024012880/reddit-8xk.htm)及[表格 8-K/A 说明和重述的第 8.01 项](https://www.sec.gov/Archives/edgar/data/1713445/000162828024012983/reddit-8xka.htm) | 实际交割、实际新股和存量股范围及选择权行使、募集款总额报告更正 |
| reddit-annual-report-2024 | literature | [Reddit 2024 财年年度报告，PDF 第 77 页附注 1 的首次公开发行小节](https://www.sec.gov/Archives/edgar/data/1713445/000171344525000096/redditannualreport2024.pdf#page=77)及[美国证券交易委员会档案中的财务报表附注](https://www.sec.gov/Archives/edgar/data/1713445/000171344525000018/R10.htm) | 交易和交割日期、发行人股份实际发行，以及扣除承销折扣和佣金合计后的实际到账 |
| ghg-product-standard-2011 | standard | [世界资源研究所与世界可持续发展工商理事会，《产品生命周期核算与报告标准》，2011 年](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf#page=65)，第 9 章，表 9.1–9.2 | 按共享资源使用量拆分活动并采用物理驱动量开展分配 |
