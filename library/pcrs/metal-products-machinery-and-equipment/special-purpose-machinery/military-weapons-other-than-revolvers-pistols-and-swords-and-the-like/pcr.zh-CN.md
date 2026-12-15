---
pcr_id: pcr.metal-products-machinery-and-equipment.special-purpose-machinery.military-weapons-other-than-revolvers-pistols-and-swords-and-the-like
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 新制军用武器成品的批次验收环境核算

## 1. 范围与适用性

本规则核算生产者自有、全新、完整且非含能的军用成品从待验到出厂放行的环境清单。产品须依据同一采购验收记录以实物交付，且已有独立归类文件明确将同一批次列入 CPC 3.0 44720。采购方身份、合同名称和环境记录均不能代替归类文件。文件缺失或相互矛盾时不得采用本规则。

生产者持有货权直至最终验收。跟踪同一场址、同一品级的单一批次，从待验成品入账到放行。即使只有部分产品获准放行，也要计入该批次全部最终报废量和重复审核的负担。为客户自有货物提供收费验收或包装服务不在范围内。本规则不评价产品性能或使用寿命。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.metal-products-machinery-and-equipment.special-purpose-machinery.military-weapons-other-than-revolvers-pistols-and-swords-and-the-like |
| classification_refs | CPC 3.0 44720，narrower，仅限已有归类文件并满足下述放行条件的完整成品 |
| covered_products | 具有单一品级声明、放行前归生产者所有、批次已结清的全新非含能军用武器成品 |
| excluded_products | CPC 44730、归类混杂或存疑的批次、不完整产品、旧货、单独交付的附件、服务合同和转售库存 |
| representative_product | 具有单一产品声明和签字放行单的一批完整新成品的验收净量 |
| production_route | 既有成品库存、单据验收与质量核对、生产者厂门交付核算 |
| market_state | 已验收待移交的实物成品，声明质量不含外包装 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在生产者厂门按所声明的合同交付已验收的完整成品 |
| How much | 放行批次净重中的 1 kg，作为完整成品的核算份额 |
| How well | 所声明品级的合同验收记录、库存放行单与独立净重记录一致 |
| How long or cycle | 一次结清的验收周期，含重复审核，止于对外运输之前 |
| reference_flow_link | released_goods |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 生产者放行的已验收新制军用武器成品 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 外部归类决定及版本、生产者货权、匿名批次与品级、场址与日期、上游截止点、最终去向、验收净重、扣皮范围、电表边界与分配、包装记录和废物去向 |

缺任一限定信息均不得验收数据集。原始凭证须受控保存，对外仅提供脱敏的凭证引用和汇总环境数据。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| net_release | 参考产品 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | A 为经校准衡器称量、去重后的最终验收净重之和。毛重仅扣一次匹配的外包装皮重。另用放行净重记录复核。要求 A > 0。 |
| matched_period | lot_power | 能量 | kWh | 各时段有效累计电表读数之差乘记录的倍率，先处理电表复位及重叠时段再求和。 |
| pool_mass | pallet_share | 质量 | kg | 实物周转与按使用次数分得的托盘生产质量分账记录。A 不含托盘与纸箱。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 合同放行前，生产者自有的全部成品在同一场址各入批次账一次。前景内产品不发生物理转化。 |
| starting_condition_role | foreground_start |
| product_classification_scope | 须有事先对同一已结清的采购验收批次作出的独立 CPC 3.0 44720 归类凭证。仅限实物放行前归生产者所有的单一品级、全新完整且非含能的成品。排除 44730、混合或存疑批次、单独供应的附件、服务及转售。凭证缺失或冲突时不得采用。 |
| recursive_input_rule | 输入止于前一成品入库节点，不得将放行产出回接为期初库存数据集。重复审核属于批内事件。 |
| upstream_dataset_requirement | 扩展研究时，为全部入账质量链接时期、状态与截止点匹配的前序生产清单。逐项检查供电、包装供应、运输和废物处理的遗漏与重叠。 |
| disclosure | 单独披露本段清单。前序生产、资本品、外部物流、场外处理及后续生命周期阶段在边界外。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| lot_boundary | lot_account | 货权、验收和去向凭证必须完整对应。跨期未结批次须跟踪至待定库存清零。计入整个期间可归属的全部场址负担。 | |
| gate_boundary | release | 适用于场内仅用电、可使用瓦楞纸箱和内部周转木托盘的情形。扩展范围前须逐项记录其他交换。存在未核算排放、其他材料或加工时不适用。 | |
| pool_boundary | pallet_share | 仅纳入使用历史完整、各次专用于单一批次的场内周转。通过材料份额计入一次购入负担。清洁或返运负担须另记，账内不能覆盖时不适用。 | eu-pef |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| lot_account | 成品入账与批次去向 | required | 所有批次 | 核算净库存与损失 | 1 kg 参考流 |
| release | 场址资源与最终放行 | required | 所有批次 | 归集场址资源并声明唯一参考产出 | 1 kg 参考流 |

### 过程：成品入账与批次去向（`lot_account`）

#### 输入

##### 产品流

###### 待验入账量（`incoming_goods`）

将首次入账与前序成品库存账核对，剔除重复扫描。

- 选定流：待批次验收的新制军用武器成品
- 流属性/单位：Mass / kg
- 数量规则：按批次总量计算 I / A
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_stock`

#### 输出

##### 废物流

###### 最终报废量（`rejected_goods`）

仅计有凭证、无销售收益或回收抵扣的最终废物移交量。暂扣量仍属内部库存。

- 选定流：验收未通过并作为废物移交的军用成品
- 流属性/单位：Mass / kg
- 数量规则：按批次总量计算 R / A
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_stock`

### 过程：场址资源与最终放行（`release`）

#### 输入

##### 产品流

###### 验收期间购电（`lot_power`）

汇总两个核算阶段可归属的场址用电，包括重复审核用电，仅在本行计一次。

- 选定流：外购低压电网电力
- 流属性/单位：Energy / kWh
- 数量规则：按批次总量计算 E / A
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_power`
- 来源：`ilcd-allocation`

###### 纸箱领用（`carton_input`）

使用时以随货皮重和实测破损废弃量核对纸箱实际消耗。

- 选定流：瓦楞纸运输箱
- 流属性/单位：Mass / kg
- 数量规则：按批次总量计算 C / A
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_carton`

###### 内部托盘消耗（`pallet_share`）

使用时按每只托盘的实际使用次数分配其生产质量，另存实物库存账。

- 选定流：可周转实木托盘
- 流属性/单位：Mass / kg
- 数量规则：按批次总量计算 P / A
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_pool`
- 来源：`eu-pef`

#### 输出

##### 产品流

###### 参考产出（`released_goods`）

仅以放行净重作为参考产出。随货纸箱质量单独披露。

- 选定流：生产者放行的已验收新制军用武器成品
- 流属性/单位：Mass / kg
- 数量规则：1 千克
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_release`

##### 废物流

###### 废弃纸箱（`carton_waste`）

现场产生的包装废物按称量移交记录计量，不套用默认报废率或假设处理方式。

- 选定流：包装废弃物，纸板 `72270223-04b1-4986-a546-94e5a0821317`
- 流属性/单位：Mass / kg
- 数量规则：按批次总量计算 W / A
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_carton`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| sole_output | 所有清单行 | 两本账对应同一个前景系统。验收余额内部结转至放行，不再计购销。该批次全部负担均归入唯一验收产出，含未通过的审核及损失。出现可销售的次级产出或退入其他批次时须另审。 | |
| energy_split | lot_power | 优先按电表和时段细分。共用余量按时间分配前，须证明所有使用方的负荷可比且耗电与时长有因果关系，并说明无法进一步细分的原因。重要余量缺乏可靠分配依据时停止核算。 | ilcd-allocation |
| packaging_share | pallet_share | 包括首次使用在内，每次使用只计一次。不得每次周转都计入整只新托盘。废物按实际移交总量记录，不给替代产品抵扣。 | eu-pef |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | 流角色 | 记录类型 | 原始字段 | 采集方法 | 单位 | 频率 | 时间覆盖 | 场址范围 | 汇总规则 | 质量证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | lot_account | 入账与报废 | 库存账和移交单 | 批次键、货权、品级、入账质量、最终去向、日期、接收方 | 将校准称量的净重与去重入账记录和最终废物接收单匹配 | kg | 每次移动 | 首次入账至结清 | 生产者及接收边界 | 每 1 kg 参考流 | 签字对账单及接收单 |
| cp_release | release | 验收质量 | 验收台账 | 归类凭证、批次键、放行键、日期、净重、毛重、皮重 | 以校准净重记录和独立扣皮核对结果复核签署的验收单 | kg | 每次最终放行 | 全批次 | 同一厂门 | 每 1 kg 参考流 | 衡器校准证书及货权转移记录 |
| cp_power | release | 购电 | 电表日志 | 电表编号、电压、时间戳、读数、倍率、专用负荷、各方共用负荷时长 | 分时核对互不重叠的分表、总表和电费账单 | kWh | 每个时段 | 完整验收周期及同期使用方 | 同场址两本账 | 每 1 kg 参考流 | 电表关系图、账单和负荷研究 |
| cp_carton | release | 包装与损耗 | 领用账与称重单 | 期初、入库、期末（含内部退库结存）、退至本账户以外的未用量、随货皮重、废重及去向 | 按相同含水基准核对专用库存和称量的流出量 | kg | 每次移动 | 全批次 | 包装区 | 每 1 kg 参考流 | 盘点单、皮重单和废物接收单 |
| cp_pool | release | 周转托盘 | 资产台账 | 资产键、初始质量、日期、本批使用次数、终生使用次数、退役记录 | 从首次使用追踪每次专用周转至退役，核对数量及去向 | kg、次 | 每次使用 | 每只关联托盘的完整寿命 | 内部托盘池 | 每 1 kg 参考流 | 称重、领用、归还及退役记录 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| lot_balance | incoming_goods, rejected_goods, released_goods | 期初与结清时待定质量均为零。在有记录的称量不确定度内核对 I = A + R。I 为去重入账量，R 为最终报废量。分别报告 I / A、R / A 及 A / A = 1。 | cp_stock, cp_release | 每参考流的千克数 | |
| site_energy | lot_power | 各时段总表用电量扣除全部互不重叠的专用读数得到 S。本批专用电量加 S × h / H，其中 h 和 H 分别为本批及全体的可比负荷时长。S = 0 时共用项为零。S > 0 时要求 H > 0 且 0 ≤ h ≤ H。跨时段求和得 E，报告 E / A。 | cp_power, cp_release | 每参考流的千瓦时数 | ilcd-allocation |
| carton_balance | carton_input, carton_waste | C = 期初 + 入库 − 退至本账户以外的未用量 − 期末。内部退库后仍在库的量仅计入期末。核对 C = 随货纸箱皮重 + W。报告 C / A 和 W / A。随货皮重另记，不重复计入。 | cp_carton, cp_release | 每参考流的千克数 | |
| pallet_use | pallet_share | P 为各托盘 m × n / N 之和。逐只使用实测初始质量 m、本批完成使用次数 n 和含首次在内的经核实终生使用次数 N。要求 0 < n ≤ N。报告 P / A。 | cp_pool, cp_release | 每参考流的千克数 | eu-pef |

### 数据质量要求

| requirement_id | 适用对象 | 要求 | 证据 |
| --- | --- | --- | --- |
| closure | 所有清单行 | 保留原始总量与不确定度，按有记录的仪器精度追查差异，禁止修改 A 强行平账。 | 各账负责人签署的核对表 |
| coverage | release | 可选流缺席须逐项举证。缺失数据视为未知。在用托盘缺少最终寿命次数时不得出具最终托盘结果。 | 未发生证明或完整台账 |
| representativeness | lot_account | 披露品级、地域、时期、重复审核及报废占比。不得混合同品类的不同品级，或按采购订单量推算合格率。 | 脱敏的批次与合同对应表 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| eligibility | lot_account | 缺少归类、归类矛盾、仅有代理归类、代客服务，或货权、品级、放行记录不匹配时拒绝采用。 | |
| physical_closure | released_goods | 重复放行、A 非正、库存未结、缺少最终接收单或质量差异无法解释时拒绝验收。全部包装排除在 A 外。 | |
| meter_closure | lot_power | 余量须非负，覆盖全部时段。各方电量加总须还原总表读数。时间分配比例不得改变产品实物收率。 | ilcd-allocation |
| packaging_closure | release | 核对纸箱平衡，并验证托盘期初数量加新增等于退役加期末数量。每只退役托盘跨全部批次的分配质量之和须等于初始质量。 | eu-pef |
| completeness | 所有清单行 | 拒绝漏记适用交换、无证据填零、重复归一化或上游负担重计。流身份和供应方链接核清前不得出具最终数据集。 | |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 归因型批次放行门到门清单 |
| downstream_use | secondary_dataset |
| allowed_use | 将实测放行阶段与匹配的前序生产清单衔接一次 |
| excluded_use | 全生命周期主张、功能比较、全类别均值、判定归类或替代生产数据 |
| required_metadata | 必需限定信息、衔接边界、时期、批次净重、各项去向和覆盖情况 |
| required_quality_disclosure | 数据缺口、分配敏感性、称量不确定度、未决链接和资产使用史 |
| update_trigger | 范围决定、货权、场址、品级、去向、计量或包装系统变更 |

## 11. 数据源

| 来源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| ilcd-allocation | handbook | https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf | 欧盟委员会联合研究中心《ILCD 手册》详细指南，2010 年第一版，印刷页 256、263。支持过程细分及物理分配依据的论证。负荷时长可比性须由现场证明。 |
| eu-pef | official_guidance | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | 欧盟委员会建议 (EU) 2021/2279 更正文本附件 I 第 79 页第 4.4.9.1 至 4.4.9.2 节。仅用于首次使用计次及每次使用分得的生产质量。本段核算不能证明符合产品环境足迹方法。 |
