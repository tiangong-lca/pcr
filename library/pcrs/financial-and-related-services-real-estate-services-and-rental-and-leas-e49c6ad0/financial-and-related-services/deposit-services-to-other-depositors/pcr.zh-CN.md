---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.deposit-services-to-other-depositors
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 面向个人存款人的数字随取储蓄存款账户服务

## 1. 范围与适用性

本 PCR 适用于英国吸收存款银行持续运营的既有、已存入资金的英镑随取储蓄存款账户，持有人为单一个人且用于非经营用途。代表性路线为高盛国际银行（Goldman Sachs International Bank，GSIB）提供的 Marcus Online Savings Account。客户通过网页或应用访问账户，并与已核验的同名英国个人往来账户进行电子转账。有无客户主动发起的转账均可纳入，只要当月实际交付了服务。本路线排除现金、纸质支票、纸质通信、银行卡或 ATM 业务、网点运营及与其他储蓄产品之间的划转。银行条款允许部分非电子例外，路线资格须以当期账户、渠道和服务记录为准。其他提供者须有等效的条款、交付证据和系统边界方可采用本 PCR。[来源：`gsib-marcus-terms-2026`、`gsib-marcus-account-records`、`boe-pra-deposit-takers`]

联合国统计司 CPC 3.0 解释说明第 381 页的 7112 类包括活期、通知及定期存款、银行账户管理、部分支票服务、账户间转账及向客户提供文件。第 382 页的 71122 子类涵盖向公司和机构存款人以外的存款人提供的上述服务。相邻的 71121 涵盖大型企业和机构客户（包括政府），并明确将个人存款服务归入 71122。按账户持有人、用途和存款合同判别分类；应用品牌和渠道不作为判别依据。本 PCR 提议的关联范围窄于 71122。第 382 页列出的排除项包括为客户办理货币和硬币处理（85400）、按托收办理可流通票据或托收已转让的应收款（85912）。贷款、管理型投资基金、证券托管、电子货币钱包及独立支付或清算产品均在本 PCR 范围外。钱包提供者在银行开立的客户资金保障账户本身无法证明钱包客户各自在该银行持有个人存款。[来源：`unsd-cpc3-notes-7112`、`unsd-cpc3-table-7112`、`fca-e-money-safeguarding`]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.deposit-services-to-other-depositors |
| classification_refs | CPC 3.0 71122，提议较窄关联 |
| covered_products | 英国吸收存款银行为单一个人非经营用途提供的英镑随取储蓄存款账户持续数字化管理服务 |
| excluded_products | 企业或机构账户、联名账户、往来账户、通知或定期存款、税收优惠账户、现金／支票／银行卡／网点路线、放贷、管理型基金、电子货币钱包、独立转账和清算服务 |
| representative_product | 单一个人持有的 GSIB Marcus Online Savings Account 经已核验同名往来账户转账路线运营并验收的一个月 |
| production_route | 既有已入资账户 → 持续运行账务及访问系统 → 实际账户服务和适用时的关联账户转账 → 完成月度对账并核验客户可见结果及其交付证据 |
| market_state | 银行存款账户实际运行，按适用账户条款核实已结束的服务月 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 持续维护存款账户，提供对余额和交易历史的数字访问，并支持提交允许的关联账户转账指令 |
| How much | 一个合格的既有账户的一个完整、已结束的自然月 |
| How well | 满足合同规定的访问与账户服务要求，账务和客户可见历史已核对，指令的结果或状态有记录，并有证据表明持有人可访问该服务产出 |
| How long or cycle | Europe/London 时区当月首日当地零时起至次月首日当地零时止，不含后者 |
| reference_flow_link | `accepted_account_month` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已交付的个人数字随取储蓄存款账户服务月 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 计数单位 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 吸收存款的法人; 适用协议及司法辖区; 单一个人非经营用途及英镑产品类型; 期初资格及关联账户状态; 完整月份及时区; 数字及转账渠道范围; 活动及故障情况; 年度对账单当期应出具情况; 客户产出核验; 资源统计期及服务提供方边界 |

仅计入未开户、销户、转产品或因账户级暂停而停止服务的整月。银行须核验全期服务和账户状态、期末账务对账、持有人对余额和交易历史的访问、适用指令的客户可见结果或状态，以及当期应出具账单的交付。保留实测可用性、中断和恢复记录，并按有记录的服务要求作出验收判断。客户主动交易为零的月份仍须有完整历史和可用性证据。如果银行已核实向该账户交付，客户实际下载或登录并非验收条件。建模月度截止点独立于合同规定的年度对账单及产品结息入账周期。[来源：`gsib-marcus-terms-2026`、`gsib-marcus-account-records`、`gsib-marcus-product`]

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `same_service_month` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 每个通过验收的账户完整自然月计一个产出。账户和月份的组合仅计一次。非完整月份、销户月份及未通过月份单列。 |
| `same_resource_period` | 运营清单 | 每项交换对应的实物属性 | 该行声明的单位 | 资源读数、服务日志和分母应归属同一期间和资源池。设施或供应商期间较长时，以可观察的覆盖数据分配并披露。期间无法核对时须复核。 |
| `monetary_records_only` | 账户账务与银行财务报告 | 货币控制字段 | 涉及金额时为 GBP | 以已入账的转账、利息及调整核对期初和期末账务头寸。本金、余额、利息、现金金额、费用、银行收入和金融中介服务统计量是实物清单之外的控制或报告字段。其金额不可用作实物交换量或分配权重。 |
| `service_driver_units` | 共享系统与清算记录 | 适用的实测驱动量 | 声明的活动单位 | 记录各项驱动量的单位和定义。转账金额、指令件数、CPU 小时或存储容量本身均不提供实物能耗或排放量。应将实测驱动量与实测或供应商核实的交换总量核对。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 期初已存在且已入资的合格账户及已核验的关联个人往来账户，具备余额、前期状态及已安装服务系统的记录 |
| starting_condition_role | foreground_start |
| product_classification_scope | CPC 3.0 71122 子集内吸收存款机构提供的合格持续数字化账户服务月 |
| recursive_input_rule | 相关外购服务的当期上游清单只计一次。期初账务状态仅供金融对账，前期账户服务月不作为输入。 |
| upstream_dataset_requirement | 获取实际用电、服务资产和重要的外购托管、通信及转账清算清单，匹配供应商范围、期间、地点及单位。披露缺失及重叠链接。 |
| disclosure | 声明银行和合同服务方业务、司法辖区和实测场址、服务期间、账户群、渠道和活动限制、资产范围、实测可用性、供应商边界及排除项 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_operation` | 完整服务月 | 纳入银行账务系统可用性、身份验证、存储、备份、安全及日常账户支持。纳入实际交易校验、银行侧过账、每日余额与计息处理、冲销、对账、故障恢复及当期客户可见交易历史或应出具账单。保留计划内外的服务中断。开户、初次准入及最终销户属于独立服务。 | gsib-marcus-terms-2026, gsib-marcus-account-records |
| `boundary_channels` | 合格路线和服务期间 | 检查条款、账户渠道标志、例外记录、银行活动和供应商记录，识别现金、纸质支票、银行卡或 ATM、网点、纸质交付及与其他储蓄产品之间的划转。将这些路线及其资源单列。若渠道或重要资源无法分离，暂缓提供该路线结果。依据供应商合同和接口记录判明是否实际使用外部清算。纳入服务本存款路线的重要清算的经核实的上游份额。关联账户一般运营、无关支付业务及独立供给的清算产出属于其他产品。 | unsd-cpc3-notes-7112, gsib-marcus-terms-2026 |
| `boundary_real_resources` | 银行及服务方 | 纳入支持期间运营的可追溯办公场所及服务器场址能源、托管和网络服务、服务资产份额及重要实物交换，包括待机和冗余。筛查燃料、冷却、制冷剂逸散、设备更换、用水、废物及可归属于数字服务的重要后台打印或工作出行。按选定路线逐一记录实际可归属的流。确认未发生需有肯定证据，并披露上游缺口。 |  |
| `boundary_funds` | 金融业务边界 | 将余额和转账作为账务状态或金融活动处理。排除储户获取或使用资金、贷款、投资及其他下游融资活动、客户通用设备和接入网络，以及关联银行的独立服务。保留银行服务端数字化运行和交付所需的通信。 | unsd-cpc3-notes-7112, fca-e-money-safeguarding |

## 6. 过程清单结构

一份前景清单包含下列适用运营过程。各流卡为独立交换的候选项。按实际核验供电和服务提供方配置，记录每项新增交换的流身份及条件。对已证实的基本流排放，按物种与受纳环境分别记录。公用设施供应的上游排放留在供应清单中，银行自发自产或直接排放时纳入前景。重要交换缺少证据时清单视为不完整。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| platform | 运行并维持存款平台可用 | required | 服务合格账户群的持续账务、访问、数据留存、备份和安全 | foreground_production | 每参考流 |
| posting | 处理与核对存款账户活动 | required | 日常账务和利息处理必有；按记录纳入电子转账、拒绝及退回 | foreground_production | 每参考流 |
| delivery | 提供持有人访问及核验月度交付 | required | 客户可见余额、交易历史、故障支持、当期应出具账单及已交付月核验 | foreground_production | 每参考流 |

### 过程：运行并维持存款平台可用（`platform`）

#### 输入

##### 产品流

###### 银行运营场址电网电力（`platform_electricity`）

对银行运营数字基础设施及其可归属的支持负荷使用分时计量。记录实际供电地区及电压，保留分配至该资源池的待机和冗余容量。

- 选定流：电网供给的交流电力
- 流属性/单位：能量 / kWh
- 数量规则：经分配的平台实测用电量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_platform_power`
- 来源：

###### 托管虚拟计算服务（`hosted_compute`）

仅在记录确认外购虚拟计算时纳入。留存合同计算配置及供应期间。服务清单已含的电力不得重复计入。外购存储和数据传输超出该服务边界时分别建模。

- 选定流：托管虚拟中央处理器服务
- 流属性/单位：时间 / h
- 数量规则：供应商记录的所声明配置的虚拟处理器小时经分配的数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_hosted_compute`
- 来源：

#### 输出

##### 废物流

###### 退役服务器移交处理（`retired_server`）

仅在发生可归属的实际退役及废物转出时记录。使用对应废服务器的结算或交接记录和质量凭据，并注明处理是否已计入上游资产数据集。

- 选定流：废计算服务器
- 流属性/单位：质量 / kg
- 数量规则：所移交废服务器的可归属实测质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_server_waste`
- 来源：

### 过程：处理与核对存款账户活动（`posting`）

#### 输入

##### 产品流

###### 外购关联账户转账清算（`transfer_clearing`）

仅在本路线实际使用外购清算时记录。核实各供应商的服务单位，按其范围内记录的已验收单位计量。重要的其他独立支付接口另用数据。

- 选定流：银行电子转账清算服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：供应商记录的合格关联账户指令清算件量经分配的数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_clearing`
- 来源：`gsib-marcus-terms-2026`

### 过程：提供持有人访问及核验月度交付（`delivery`）

#### 输入

##### 产品流

###### 账户服务办公场所用电（`delivery_electricity`）

对服务办公场所及平台用电池外的银行自营数字交付用电使用互不重叠的电表或经核对的分配。纳入可归属于其他方面符合要求的服务月的例外支持工作。

- 选定流：电网供给的交流电力
- 流属性/单位：能量 / kWh
- 数量规则：经分配的持有人交付和支持服务实测用电量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_delivery_power`
- 来源：

#### 输出

##### 产品流

###### 已交付并核验的账户服务月（`accepted_account_month`）

完成已结束月份的对账，核验持有人可见余额和交易历史、适用指令结果、可用性记录以及当期应出具的年度对账单后，方可确认交付。

- 选定流：已交付的个人数字随取储蓄存款账户服务月
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_account_month`
- 来源：`gsib-marcus-terms-2026`, `gsib-marcus-account-records`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocation_separate` | 资源池与供应商服务 | 优先分表计量或直接追踪专用活动。区分托管、清算、平台及服务中心边界并与源总量核对。根据有证据的使用寿命内实测容量使用量及匹配的供应商边界，各项服务资产制造和处置只计一次。 |  |
| `allocation_capacity` | 持续容量与共享资源 | 有证据时将待机及可用性资源池与事件驱动工作分开。对可比的持续账户负荷，按目标账户群的实际服务账户日占可比资源池全部实际服务账户日的份额分配。凡共用同一容量的其他账户类型及不足整月的账户均纳入总池。预留容量存在差异时使用包括恢复容量在内的实测容量份额，例如存储占用与时间。事件处理按实测计算用时或人工处理用时分配，清算按供应商核验的等效服务单位分配，工作量包括可归属的重试、拒绝及恢复。核实驱动量与资源消耗的相关性，保留未验收及范围外产出和资源份额。 |  |
| `allocation_output` | 完整服务月及金融分录 | 将所声明账户群中通过验收的账户及其工作量所归属的实物交换总量，连同可归属的间接负担和修复活动，除以通过验收的账户服务月数。披露排除活动的工作量份额及其实物总量。重要公共资源池不可分或验收分母为空时，暂不提供结果。存款余额、存入、提取、利息及收入不构成实物共产品或分配依据。独立识别的清算及其他独立供给服务保留各自产品边界。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_platform_power | platform | platform_electricity | 电表与工作负荷容量日志 | 场址、电表、起止读数、供电属性、停机或待机、范围与工作负荷 | 将电表期间及托管边界与当月匹配，核对待机与共享设施负载 | kWh | 分时读数与月结 | 同一已结束自然月；更宽读数期间须有实测衔接依据 | 银行运营数字基础设施及其分担的支持场址 | 每参考流 | 电表对账、容量分割和重叠核查 |
| cp_hosted_compute | platform | hosted_compute | 供应商用量及配置报告 | 供应商设施范围、服务配置、负荷键、可用和已用算力、单位、所含项目 | 核对供应商总量及合同边界、银行侧工作和另建模的公用设施资源池 | h | 持续记录与月结 | 已结束月份，附场址覆盖和可归属待机份额 | 实际托管场址及合同服务边界 | 每参考流 | 供应商报告、资源单位、边界匹配和清单来源 |
| cp_server_waste | platform | retired_server | 资产退役及废物记录 | 资产类型、转出日期、实测质量、去向、服务池、上游处置范围 | 将实际转出及服务份额追溯至资产登记和处理记录 | kg | 每次转出及月度对账 | 已结束月份 | 服务资产所在设施及已核实的处理交接 | 每参考流 | 匹配的转移及处置凭据和分配依据 |
| cp_clearing | posting | transfer_clearing | 供应商对账及转账事件记录 | 服务标识、事件引用、渠道、状态、时间、供应商单位、冲销及跨期关联 | 关联银行指令与供应商事件。状态去重，保留重试为实际工作并核对跨期交接 | item | 逐事件记录与月结 | 服务使用的已结束月份，跨期例外可追溯 | 吸收存款机构的实际供应商及接口范围 | 每参考流 | 供应商对账、路线证据及合同边界 |
| cp_delivery_power | delivery | delivery_electricity | 服务场址电表和工作日志 | 电表、期间、交付工作量、渠道、地点、平台重叠、中断 | 用电表同工作记录核对合格交付的资源份额。从工作用能中分离另行计量的平台电力 | kWh | 分时数据与月结 | 已结束月份，较宽读数期间须有实测衔接依据 | 服务账户群的银行办公场所及交付系统 | 每参考流 | 电表、工时记录及重叠检查 |
| cp_account_month | delivery | accepted_account_month | 关联资格、账务、交付、故障和账单记录 | 假名化账户月主键、持有人及产品标志、关联账户状态、期初及期末状态、过账日期及状态、访问证据、中断、账单计划及交付 | 固定有日期的范围，并按有记录的当期验收标准核实已结账务及客户产出的可用性。仅在账单应出具时核对已签发年度账单，有记录的异常须解决 | item | 每日或逐事件记录及月结 | 完整 Europe/London 月份并检查起止两侧的截止线 | 合格银行账户群及所有实际服务场址和供应商 | 每参考流 | 签署或受控月结、可追溯的客户界面或产出比对、数据最小化及明确的未验收记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `monthly_output_count` | accepted_account_month | 对通过全期资格及交付核验的账户月键去重。保留完成件数及单列的排除量。 | cp_account_month | 验收账户服务月数量 | gsib-marcus-terms-2026, gsib-marcus-account-records |
| `ledger_control` | posting | 期末已过账余额 = 期初已过账余额 + 已过账转入本金 − 已过账转出本金 + 已过账利息 + 带正负号的调整。冲销链接原始事件，另行跟踪在途项。银行侧工作按操作期间归属，账务过账按过账日期归属。 | 账务快照、过账和对账记录 | 完成核对的客户可见账务及已记录的例外 | gsib-marcus-terms-2026 |
| `pool_assignment` | 运营清单 | 对每个口径一致的实测资源池，汇总专属交换及乘以有证据的合格份额的当期共享交换，再除以同一账户群和期间已验收的账户服务月数量。记录完整服务对象总体及所用驱动量。 | 电表和供应商数量、范围与各驱动量总值、验收账户服务月数量 | 每参考流的各项交换数量 |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `cohort_closure` | 所有过程 | 按截止点、登记表快照及稳定的去标识键连接工作记录和分母。核对在途、退回、异常及例外非数字化路线。 | 账户群筛选理由、结账记录、接口记录及例外登记 |
| `resource_coverage` | 每一资源池 | 追溯每项重要交换及重叠检查，保留原始单位并披露覆盖范围、电表缺口、供应商不确定性、汇集和分割假设。无法解释的活动记录缺失标为未知。 | 场址和供应商清单、实物账本、边界核对及缺口报告 |
| `availability_quality` | 交付产出 | 使用带版本的条款和实际数字访问、故障／恢复、产出及年度账单记录。记录受影响期间及验收或排除的依据。通过受控查验和汇总清单披露保护客户标识及财务明细。 | 条款版本、服务日志和月结证据 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_identity` | 产品范围 | 须有存款合同和提供方、单一个人非经营用途账户、合格产品及同名关联路线。排除管理型基金、钱包余额、企业或机构存款以及渠道活动未厘清的混合月。 | unsd-cpc3-notes-7112, boe-pra-deposit-takers, gsib-marcus-terms-2026, fca-e-money-safeguarding |
| `validate_delivery` | 账户服务月分母 | 须有期初和期末精确时点、全期合格状态及持有人可查询的余额和交易历史。核对适用指令、应出具对账单以及故障关闭或有记录的验收。排除重复组合、非完整月份及未核实交付的服务。零交易月有证据时可计入。 | gsib-marcus-terms-2026, gsib-marcus-account-records |
| `validate_physical` | 清单及分配 | 将物质和能源追溯至实物记录，将外购服务追溯至合同中可识别的产出。核验资源及供应商期间、分配完整性、无重计及上游与前景划分。禁止用金融金额作清单交换量或权重。重要缺口未解决时拒绝清单完整性声明。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 方法和具体清单通过适用评审后作为 secondary_dataset 或 background_dataset |
| downstream_use | 对可比银行路线已交付个人数字随取储蓄存款账户服务开展期间匹配的 LCA 建模 |
| allowed_use | 声明银行及地区、平台与供应商边界、账户构成、活动、时间和质量，并有可比性证据 |
| excluded_use | 开户、销户或账户全寿命；其他账户类型及渠道；按货币或支付次数的声明；钱包、清算产出、管理资产或融资活动影响 |
| required_metadata | 参考流限定信息、条款版本、时间基准及覆盖月份、合格与验收账户群数量、供应商边界及分配驱动量 |
| required_quality_disclosure | 服务故障、可用性、不完整期间、资源覆盖、分配和供应商不确定性、排除项与数据缺口 |
| update_trigger | 账户条款、产品或渠道、共享基础设施、收费或清算合同、地域、账户结构或验收规则变更 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-7112 | official_guidance | [联合国统计司 CPC 3.0 解释说明，2025 年 6 月 30 日，第 381–382 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=381) | 7112 上位类别、个人与商业或机构子类边界及排除项 |
| unsd-cpc3-table-7112 | official_guidance | [联合国统计司 CPC 3.0 结构及解释说明，2026 年 10 月 23 日，CPC3!A3427:D3429](https://unsdsna.azure-api.net/files/pages/cpc/CPC_Ver3_Exp_Notes_2026-10-23_for_Website.xlsx) | 交叉核对上位类别、相邻子类及 71122 说明 |
| gsib-marcus-terms-2026 | standard | [高盛国际银行 Marcus 账户条款，2026 年 5 月，第 1 部分第 1–5、19 节及第 2 部分在线储蓄账户条款第 1–5 节](https://www.marcus.co.uk/content/dam/mosaic/savings/pdf/Marcus_Terms_and_Conditions_MIAAA_2.0.pdf) | 服务法人、存款路线、转账渠道和例外、持续数字化交付及年度对账单 |
| gsib-marcus-account-records | handbook | [Marcus by Goldman Sachs 账户对账单和交易历史帮助](https://www.marcus.co.uk/uk/en/public-site/help/opening-an-account) | 客户可查询的年度对账单和可下载的交易历史 |
| gsib-marcus-product | standard | [Marcus by Goldman Sachs 在线储蓄账户产品摘要](https://www.marcus.co.uk/uk/en/savings/online-savings-account) | 随取储蓄存款服务及入账周期 |
| boe-pra-deposit-takers | official_guidance | [英格兰银行审慎监管局英国注册获准吸收存款银行名单，GSIB 124659](https://www.bankofengland.co.uk/prudential-regulation/authorisations/which-firms-does-the-pra-regulate) | 核实实际吸收存款的法人 |
| fca-e-money-safeguarding | official_guidance | [英国金融行为监管局关于支付和电子货币机构资金保障要求的指引](https://www.fca.org.uk/firms/emi-payment-institutions-safeguarding-requirements) | 区分支付及电子货币客户资金保障业务 |

分类及产品公开资料确定适用范围和客户服务步骤。清单数值和实际服务保证须有银行及供应商记录。
