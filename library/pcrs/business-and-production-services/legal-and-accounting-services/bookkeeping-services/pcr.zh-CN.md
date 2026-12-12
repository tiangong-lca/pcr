---
pcr_id: pcr.business-and-production-services.legal-and-accounting-services.bookkeeping-services
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 外包电子账簿月末入账与银行对账服务

## 1. 范围与适用性

本 PCR 适用于客户向供应商采购、可独立交付的经常性电子记账服务，限于一个法律实体、一个约定的电子账簿和一个月度会计期间。客户提供交易明细和凭证、账簿访问权限、银行对账单，以及处理异常所需的决定。供应商检查凭证，将范围内的交易分类并入账，将约定银行账户的账簿记录与银行对账单核对，记录实际更正或经批准的时间性差异，并提交更新后的交易明细账和对账证据供客户验收。起点为已有电子账簿及可追溯的期初余额。［来源：`unsd-cpc3-bookkeeping`、`intuit-monthly-bookkeeping`、`intuit-bank-reconcile`］

供应商对账和客户验收是服务完成检查。独立财务审计或其他鉴证、单独编制或审阅财务报表、纳税申报相关记账及申报、工资计算或工资台账、执行付款或划转、收款催收、综合管理服务、初始建账和单独委托的历史账目清理均在范围之外。约定业务范围内已执行的付款或划转可以入账。只有当大型合同中的记账交付物可独立约定和验收，并能与其他服务的资源使用拆分时，才可采用其中的记录。［来源：`unsd-cpc3-bookkeeping`、`intuit-monthly-bookkeeping`、`fidelis-service-agreement`］

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.legal-and-accounting-services.bookkeeping-services |
| classification_refs | CPC 3.0 82222，较窄 |
| covered_products | 针对一个实体、一个账簿和一个月度会计期间的独立外包电子入账与银行对账服务 |
| excluded_products | 独立审计或鉴证、财务报表编制或审阅、纳税申报相关记账及申报、薪资服务、执行付款、收款催收、综合管理服务、初始建账和单独的历史账目清理 |
| representative_product | 经客户验收的月末电子交易明细账及约定银行账户的对账证据 |
| production_route | 接收凭证及期初记录 → 分类入账 → 对账并处理异常 → 交付和验收 |
| market_state | 已完成的外包服务，已交付验收版电子账簿及关联的对账证据 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 交付一次已完成银行对账的电子记账月结 |
| How much | 一个法律实体、一个账簿、一个月度会计期间的一次经客户验收并交付的月结 |
| How well | 范围内记录都有去向，约定银行账户已依据原始对账单核对并签收，剩余的时间性差异或其他允许的异常均依据约定标准留存证据和处置结果，交付版本可识别 |
| How long or cycle | 一个声明的月度会计期间及其实际服务活动，截止于实际验收和首次完成约定电子交付两者中的较晚时点 |
| reference_flow_link | `accepted_month_end_close` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 经客户验收的月度电子账簿入账与银行对账服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | 件 |
| 必需限定信息 | 法律实体与账簿的去标识化编号、账簿平台及作业方式、会计期间起止日期及账簿币种、范围内交易类型及按声明规则去重的原始交易数量、约定银行账户数量及对账单覆盖情况、期初账簿及余额状态、约定的验收和异常处理标准、实际调整和异常状态、返工及完成日期、验收的交付版本及签收记录、供应商与客户的活动分工、工作及托管地点、供应商覆盖范围 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `close_count` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | 件 | 按 cp_close 对每个经客户验收并交付的实体—账簿—期间组合计一次。草稿、导出件、账户、单笔入账、返工及被拒收的月结均不增加产出。更正版本替代同一组合的旧版本。 |
| `transaction_count` | 可比性及工作量证据 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | 件 | 对数据馈送和手工录入的原始交易按声明规则去重，每笔范围内交易计一次。分别记录交易数量、分录行数、银行账户数量、异常数量和人工工时。 |
| `electricity_units` | work_electricity | 能量 | kWh | 以 kWh 记录归属的实测用电量。所选上游数据集采用 MJ 时，将 kWh 乘以 3.6 换算，保持同一服务分母。 |
| `hosting_basis` | hosted_ledger_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | 件 | 以一个租户在一个声明自然月内的服务为供应商清单单位，核对该租户的实际用量和供应商覆盖范围。单个付费席位、工作区登录次数、数据量或费用均不能单独测度隐含及运营清单。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已有电子账簿及可追溯的期初余额，约定的银行对账单范围，客户提供的当期凭证或银行数据馈送 |
| starting_condition_role | foreground_start |
| product_classification_scope | 一个账簿月结的独立经常性电子入账及对账，至验收和首次约定交付 |
| recursive_input_rule | 以前期间的账簿版本和期初余额作为起始记录。以前期间的记账服务不纳入当期服务，较广研究需要上期负荷时应追溯至其独立清单，当期归属本次月结的更正只计一次。 |
| upstream_dataset_requirement | 经核验的供电区域及类型、设备制造清单和适用的托管、网络、支持及其他资源清单，均应与实际用量和声明的上游边界匹配 |
| disclosure | 实际服务活动时间窗、入账和对账工作量、验收及交付情况、共享资源分配、供应商和客户职责、托管覆盖情况、取舍和缺失数据 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `boundary_operations` | 纳入接收、核验和导入凭证、分类入账、按银行对账单核对、异常查询、经授权的更正、复核、交付及约定的客户验收工作。即使在之后的自然月作业，也将有关活动归属目标会计期间，截止于实际验收与首次约定交付完成两者中的较晚时点。先前原始凭证的形成及后续账簿使用或留存处于边界之外。 | `intuit-monthly-bookkeeping` `intuit-bank-reconcile` `fidelis-service-agreement` |
| `boundary_products` | 独立入账与对账和合同内其他服务分开。银行对账单、交易金额、资金结算、工资支付、服务费及工资仅用作凭证或货币记录。 | `unsd-cpc3-bookkeeping` `intuit-monthly-bookkeeping` |
| `boundary_resources` | 纳入可归属的办公室及居家办公用电、设备、托管运营、有关网络使用及直接支持活动，包括供应商作业和完成该月结所必需的客户作业。对其他实际发生的公用工程、出行、耗材、废物及直接排放，按适用情况逐项记录原子交换并说明重要性与排除依据。供应商已覆盖的用电、设备或网络清单各计一次。 | `itu-ict-lca-2024` `ghgp-product-standard` |

## 6. 过程清单结构

在同一个前景月结过程中按任务和版本记录接收、入账、对账、更正和验收。步骤间的记录传递、相关对账单、账簿副本及异常记录均为内部信息或证据。逐一筛查场所、设备及供应商边界。实际的前景直接基本流排放须明确交换物质及受纳环境，并有实测或其他证据。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| monthly_close | 交易入账及月度电子账簿银行对账 | required | 记录本次月结实际发生的接收、入账、对账、异常处理、交付和验收 | foreground_production | 每声明的参考流 |

### 过程：交易入账及月度电子账簿银行对账（`monthly_close`）

#### 输入

##### 产品流

###### 工作场所用电（`work_electricity`）

纳入可归属的终端用电、照明、电力驱动的室内温控和办公支持电耗。分别保留设备实测量和场所用电分量，核对总表与分表的重叠。不同场所或供电来源对应不同的供电交换时分别记录。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：按 cp_electricity 得到每声明的参考流的归属电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity`
- 来源：`itu-ict-lca-2024`

###### 笔记本电脑制造份额（`laptop_share`）

仅在实际使用笔记本电脑时纳入。关联已识别型号的生产清单，只计可归属的制造份额。其他实际设备类型各用单独交换行，运行用电在 work_electricity 计入。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 件
- 数量规则：按 cp_asset 得到每声明的参考流对一台笔记本电脑制造清单的归属份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_asset`
- 来源：`itu-ict-lca-2024`

###### 电子账簿应用托管（`hosted_ledger_service`）

仅在实际采用外部电子账簿应用托管时纳入。计入已识别租户服务中可归属的份额，核验供应商在服务活动时间窗内对处理、存储、备份及数据中心支持负荷的覆盖。自托管路线应逐项记录实际的现场设备和运行资源。

- 选定流：电子账簿应用托管服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 件
- 数量规则：按 cp_host 得到每声明的参考流对声明的租户月清单的归属份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_host`
- 来源：`itu-ict-lca-2024`

###### 外部互联网接入（`access_service`）

仅纳入实际使用且未被账簿托管或前景设备清单覆盖的接入网络。按供应商记录的活动基准，将设备到供应商的接入链路关联至供应商清单。示例采用以接入时间为基准的单位。若供应商采用其他已核验的单位，使用匹配的单位并证明二者的对应关系。

- 选定流：互联网接入服务
- 流属性/单位：接入时间 / h
- 数量规则：按 cp_access 得到每声明的参考流的归属接入小时数。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_access`
- 来源：`itu-ict-lca-2024`

#### 输出

##### 产品流

###### 验收的月结服务（`accepted_month_end_close`）

交付并验收的交易明细账版本及关联的银行对账、调整和异常处置记录共同证明服务完成。多个账户报告、副本或版本均不增加产出。

- 选定流：经客户验收的月度电子账簿入账与银行对账服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 件
- 数量规则：1 件
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_close`
- 来源：`intuit-monthly-bookkeeping` `intuit-bank-reconcile` `fidelis-service-agreement`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `allocation_shared_work` | 优先直接计量或按任务、服务和工作场所拆分。分配共享用电时，先扣除同一计量边界内经核验的直接分项电量。剩余实测资源只在同一场所和区间的该资源使用者之间分配，按有证据支持的驱动因素确定，例如工作站实测负荷与作业时间，或共享照明的席位占用小时。人工工时仅在占用或使用记录证实其与资源用量有关时方可作为驱动因素。列明待机与未分配部分并核对表计总量。 | `ghgp-product-standard` `itu-ict-lca-2024` |
| `allocation_asset` | 使用覆盖全部服务和报告期间的持久资产台账。依据设备使用记录和有证据的使用寿命累计活动量归属笔记本制造，或以同一区间的全部设备活动分摊已归属该观察区间且有证据的制造份额。保留此前、当期和剩余份额。采用预计寿命时，披露假设、检验敏感性并与寿命更新或退役记录核对。不得在每个月重置寿命分母，也不得对每项资产分配超过一份完整制造清单。 | `ghgp-product-standard` `itu-ict-lca-2024` |
| `allocation_host_network` | 优先利用供应商按租户计量的清单。否则对各重要资源分量采用同一期间的实际物理活动与资源池总量，例如计算资源的计算活动量和存储资源的容量时间。接入网络清单按核实的时间或流量基准分配。披露共享支持负荷及不确定性，核对供应商清单边界，同一底层清单只计一次，特别是与上游服务或客户侧设备重叠的部分。 | `itu-ict-lca-2024` `ghgp-product-standard` |
| `allocation_close` | 与验收月结相关的查询、未通过的尝试及返工归属同一组合。最终拒收的组合计零件验收产出，并单独披露资源用量。若将多个可比月结的真实共享工作集中核算，共享资源池保留可归属于未成功作业的投入，并说明分配及避免重复计入该份额。税务、薪资、审计、付款和财务报表等独立产出分开核算。不可拆分的服务组合在适用范围外。 | `ghgp-product-standard` `unsd-cpc3-bookkeeping` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_close | monthly_close | accepted_month_end_close | 关联的范围、入账及验收记录 | 实体和账簿标识、期间和币种、约定范围、原始交易及入账标识、期初余额、账户对账单及对账后余额、时间性差异及异常标识和处置、调整及授权、版本记录、返工、签收及交付时间 | 将交付版本与约定范围、账簿及对账单核对。保留受限的原始证据，只披露可追溯的去标识化编号或汇总信息。每个经客户验收并交付的唯一组合计一次。 | 件 | 每次月结及实际重新提交 | 自接收记录至实际验收和首次约定交付完成两者中的较晚时点 | 客户和供应商各自承担的活动 | 每声明的参考流 | 验收和交付的版本、每个约定账户的对账证据、异常处置及返工记录 |
| cp_electricity | monthly_close | work_electricity | 表计与作业台账 | 场所、区间、供电类型及电压、表计层级及 kWh、实测终端负荷、占用、任务编号和使用小时、待机与未分配用电、供应商覆盖范围 | 读取区间表计，或将设备在特定状态下的实测功率按实际运行时间积分。直接和共享资源用量均与同一区间的底层表计和原始数据核对。 | kWh | 每个有关的表计或任务区间 | 所有实际服务活动区间，含自然月结束后的月结作业 | 供应商场所及完成该月结所必需的客户作业场所 | 每声明的参考流 | 表计证据、任务及占用记录、覆盖及平衡核对 |
| cp_asset | monthly_close | laptop_share | 设备活动和资产台账 | 资产编号及型号、制造清单、任务及总使用小时、寿命证据、观察区间份额、此前和剩余份额 | 将任务活动和所选设备清单匹配至同一资产，采用有证据的寿命活动分母，或采用已有证据的区间制造份额与同区间总用量。维护累计份额台账。 | 件 | 每台设备及使用区间 | 覆盖全部实际月结作业并在设备全寿命内核对 | 供应商及完成该月结所必需的客户作业场所 | 每声明的参考流 | 资产台账、可比制造数据集、累计份额核对 |
| cp_host | monthly_close | hosted_ledger_service | 供应商覆盖、租户活动及资源记录 | 租户编号、日期、处理活动、存储容量时间与备份、地域、资源池总活动、数据中心支持负荷、供应商清单单位及覆盖范围 | 将实际租户用量和各分量分配与所报资源池及时间窗匹配，再将供应商的租户月服务清单归属目标月结。跨多个资源月份的用量归入同一个会计期间组合。 | 件 | 每个相关供应商服务区间 | 归属本次服务的实际托管活动，至验收和首次约定交付完成两者中的较晚记录时点 | 声明的托管供应商和地域 | 每声明的参考流 | 供应商清单及范围、用量和分配记录、数据缺口披露 |
| cp_access | monthly_close | access_service | 接入活动和供应商覆盖记录 | 接入路线和技术、日期、使用小时或实测流量、地域及供应商清单基准、托管及场内覆盖边界 | 将实际用量与供应商清单基准匹配。示例时间行记录可归属的实际接入时间并核对重叠时段。明确记录缺失的供应商信息。 | h | 每个相关接入区间 | 实际接入活动，至验收和首次约定交付完成两者中的较晚记录时点 | 其他清单边界之外的供应商或客户接入网段 | 每声明的参考流 | 接入活动记录、供应商边界、单位核对 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `electricity_attribution` | work_electricity | 对纳入的各区间直接计量活动电量和分配的共享电量求和。共享电量等于剩余表计 kWh 乘以本次月结的驱动量再除以同一资源、场所和区间的驱动总量。对实测设备负荷积分时，kWh 等于功率瓦数乘以运行小时再除以 1000，并与覆盖该设备的表计核对。 | cp_electricity、工时记录、表计层级 | 每声明的参考流的归属电量 kWh | `itu-ict-lca-2024` `ghgp-product-standard` |
| `asset_attribution` | laptop_share | 记录的任务使用时间除以有证据的寿命总使用时间。若采用有证据的区间份额，将区间份额乘以同设备同区间的月结使用时间除以总使用时间。按匹配的设备制造清单合计各份额，每台设备不超过一份完整寿命份额。 | cp_asset、寿命或区间记录 | 每声明的参考流的笔记本电脑制造归属份额，单位为件 | `itu-ict-lca-2024` `ghgp-product-standard` |
| `supplier_attribution` | hosted_ledger_service, access_service | 按资源分量和使用区间匹配供应商活动，核对租户和供应商覆盖范围，将归属租户服务份额或接入活动归入本次月结。各分量份额不同时，保留供应商的分量明细，不能采用一个无依据的统一份额。 | cp_host、cp_access、供应商范围与活动记录 | 每声明的参考流的归属供应商交换量 | `itu-ict-lca-2024` |
| `close_normalization` | 所有清单行 | 将实际交换归属指定的验收月结。报告一组可比月结时，先按等效的声明范围分组，将各归属交换总量除以验收并交付的唯一组合数，该数应大于零。 | cp_close、归属清单量、范围与工作量记录 | 每声明的参考流的交换量 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_completion` | accepted_month_end_close | 保留从原始凭证和授权调整到实际验收交付成果的关联。按照约定标准，以有证据的时间性差异或获批调整说明对账差异。记录实际异常、处置结果和返工，或从记录证实其未发生。 | cp_close、签署或以其他方式记录的验收、银行对账单与账簿的核对链 |
| `quality_comparability` | accepted_month_end_close | 仅比较账户和期间覆盖、入账与对账范围、工作量与复杂度、起始数据状况、验收标准及基础设施覆盖相当的月结。报告实际数量、异常处理工作量及局限。 | cp_close、范围与作业记录、供应商覆盖证据 |
| `quality_resources` | 所有清单行 | 核对时间、地域及技术匹配性。将遗漏、未解释或为零的分母、供应商覆盖不全及缺乏计量记录作为数据缺口，可行时进行敏感性分析。区分经核实未发生与活动情况未知。 | cp_electricity、cp_asset、cp_host、cp_access 与完整性核对记录 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_service_scope` | 要求可识别的独立交付物，覆盖一个实体、一个账簿和一个月度会计期间。不得将仅有费用记录、执行付款、薪资、财务报表编制、税务服务或不可拆分的其他综合作业作为声明产出。 | `unsd-cpc3-bookkeeping` `intuit-monthly-bookkeeping` |
| `validate_acceptance` | 要求 1 件产出关联至 accepted_month_end_close，且验收版本与交付版本一致。校验凭证到入账的核对链、各约定银行对账单和账户对账记录、实际异常的授权及处置、调整的来源及返工完整性。约定验收范围外的差异无解释时不得计入该月结。排除重复组合和重复计数的版本。 | `intuit-bank-reconcile` `fidelis-service-agreement` |
| `validate_resource_match` | 按场所、资产或供应商及实际资源区间匹配用量、分配驱动量和分母后，再汇总至会计期间。检查分配份额、总分表边界和供应商覆盖重叠，标记单位缺失或不兼容、寿命或托管份额无依据以及数据缺口。存在重要数据缺口时不得声称清单覆盖完整生命周期。 | `ghgp-product-standard` `itu-ict-lca-2024` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 外包电子记账服务清单 |
| downstream_use | 声明的采购或服务生产情景中的背景服务投入 |
| allowed_use | 模拟范围、工作量、验收标准和基础设施覆盖均等效的独立外包月度入账及银行对账服务 |
| excluded_use | 涵盖所有记账或综合管理服务、审计及鉴证、薪资、编制财务报表、基于支出的足迹核算、客户账簿审计或纳税合规声明 |
| required_metadata | 全部参考流限定信息、供应商和客户覆盖、实际时间窗、可追溯的产出版本和计量单位、范围及分配记录 |
| required_quality_disclosure | 缺失的供应商信息、实测数据或上游数据、排除事项、异常和返工覆盖情况、分配敏感性及剩余可比性局限 |
| update_trigger | 账簿、会计服务范围、客户职责、地点、平台、托管方式、主要工作量或验收标准变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-bookkeeping | official_guidance | 联合国统计司《中央产品分类》第 3.0 版解释性说明，2025 年 6 月 30 日，第 412 页，小类 82210、82221、82222 和 82223。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=412 | 经营交易分类与记录的分类依据，以及与审计、财务报表编制、纳税申报相关记账和薪资服务的区分。未提供环境清单数值。 |
| intuit-monthly-bookkeeping | handbook | Intuit QuickBooks《了解 Intuit Experts 记账服务》，全流程记账及客户职责两节。https://quickbooks.intuit.com/learn-support/en-us/help-article/new-subscriptions/learn-quickbooks-live-bookkeeping-service/L5lZiwlRS_US_en_US | 经常性电子记账的实际供应商工作流程、客户供给记录以及与历史清理、付款、税务、薪资的界限。为一家供应商实例。 |
| intuit-bank-reconcile | handbook | Intuit QuickBooks《了解 QuickBooks Online 对账流程》，流程及后续步骤。https://quickbooks.intuit.com/learn-support/en-us/help-article/reconciliation-reports/learn-reconcile-workflow-quickbooks/L8ZibUuVE_US_en_US | 对账单匹配、期初及期末余额、时间性差异、调整和既往对账更正。为特定软件实例，无强制平台或自动匹配要求。 |
| fidelis-service-agreement | literature | Fidelis Insurance Holdings 与 Shelf Holdco II《集团间服务协议》，2022 年 12 月 20 日，附件 10.9，技术会计服务附表第 47—49 页。https://www.sec.gov/Archives/edgar/data/1636639/000119312523164477/d377320dex109.htm | 验证供应商与客户实际承担的对账、异常说明和签收职责。为综合会计合同，可说明流程，不能据此认定服务范围等同。 |
| ghgp-product-standard | standard | WRI/WBCSD《产品生命周期核算与报告标准》第 6—9 章。https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 边界与数据采集、优先过程拆分、依据物理关系分配并记录分配方法。为温室气体核算方法，不提供行业系数。 |
| itu-ict-lca-2024 | standard | ITU-T L.1410（2024 年 11 月），第 7.2.3.5、7.3.3.9 条及附录 E。https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 信息通信技术服务边界、设备和网络活动、数据中心以及供应商分配。不提供记账工作量、能耗、寿命或托管的默认参数。 |
