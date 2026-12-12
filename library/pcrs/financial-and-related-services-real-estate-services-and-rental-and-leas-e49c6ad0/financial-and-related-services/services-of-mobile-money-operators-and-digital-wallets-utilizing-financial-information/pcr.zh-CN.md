---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.services-of-mobile-money-operators-and-digital-wallets-utilizing-financial-information
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 英国境内电子货币钱包余额个人转账

## 1. 范围与适用性

本规则适用于同一家获授权的电子货币运营商向两名已有英国个人钱包的用户提供的英镑个人间转账服务。指令提交时，付款本金全部由付款方可用的英镑电子货币余额支付。运营商使用钱包信息和财务信息核验指令并更新自身账本。交付须有已生效且相互匹配的扣账和入账，并证明收款方可以使用入账余额。

PayPal UK Ltd 是实际服务实例。其英国账户条款区分电子货币账户和银行账户。其服务说明明确描述从付款方账户向收款方账户划转电子货币，并另外说明从外部资金来源手动或自动充值。其英国应用使用说明描述个人汇款功能。消费者费用说明区分英国境内亲友转账与购买及捐赠。状态文档解释成功收款，账户协议区分可用及受限资金。这些来源记录了实际提供的服务路径和交付条件。将本规则用于具体运营商、渠道和期间时，应取得受保护的实际路径、入账及资源记录。公开资料未提供单笔交易或对应的基础设施用量。依据为 `paypal-uk-terms`、`paypal-uk-service`、`paypal-uk-app`、`paypal-uk-fees`、`paypal-uk-status`、`fca-paypal-uk`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.services-of-mobile-money-operators-and-digital-wallets-utilizing-financial-information |
| classification_refs | CPC 3.0 71594，较窄映射 |
| covered_products | 同一家受监管电子货币运营商账本上使用既有余额、在既有钱包之间完成的英国境内英镑个人转账 |
| excluded_products | 银行存款、银行账户之间的转账、钱包充值和提交指令时的外部资金支付、现金存取、钱包开户、商户收单、捐赠及商品或服务付款、独立支付处理或清算、跨运营商转账、跨境或换汇付款，以及不使用财务信息的钱包功能 |
| representative_product | 一笔在现有英国个人钱包之间完成扣账与入账且收款方英镑余额可用的转账 |
| production_route | 运营商接收个人钱包指令 → 核验英镑可用余额和交易资格 → 记账并核对关联扣账和入账 → 使入账余额可用并记录完成 |
| market_state | 转账已交付至收款钱包，运营商的对账及完成记录可举证 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 提供一笔从可用电子货币余额支付至英国境内同一家运营商另一既有个人钱包的英镑个人转账 |
| How much | 一笔独立完成并有双方账本记录证明的转账 |
| How well | 将生效的英镑本金扣账和入账匹配至同一指令，核验两个既有英国个人钱包及内部英镑余额支付，并确认入账余额可用且有完成凭证 |
| How long or cycle | 自运营商接收指令，至首次证实收款可用、扣账匹配且已完成。相关运营工作量在一个已披露的代表性期间内采集。 |
| reference_flow_link | `wallet_transfer_output` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的英国境内英镑电子货币钱包个人转账 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 运营商和渠道; 双方均为英国个人钱包; 双方币种均为英镑; 全额既有余额支付和同一运营商路径; 记账匹配和收款可用判据; 报告时区和期间; 重复、待处理、冲正和跨期处理; 托管及场址范围; 资源分配、接入边界及重大排除项 |

在数据集元数据或等效前景文档中包含这些限定信息。初始余额可来自更早的充值或收款，相关活动在本次转账服务边界之外。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `reference_transfer_count` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 每条符合范围的原始指令只计一次，须同时证明扣账生效、入账可用且转账完成。使用 cp_transfer 和声明时区中的完成时间。扣账和入账不分别计为独立服务。 |
| `energy_unit` | 电力用量 | 净热值 | MJ | 保留原始 kWh、场址和供电情境。以 MJ 表示电力交换时，将分配后的电量乘以 3.6 MJ/kWh。保留供电数据集实际的地理位置和电压等级。 |
| `hosted_unit` | 预留虚拟 CPU 托管 | 时间 | h | 按每种声明的 vCPU 配置采集预置时数。链接按小时计量的清单时须保持供应商配置及覆盖的生命周期过程一致。不同配置的小时数不能互换。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 运营商收到涉及两个既有英国钱包的个人付款指令，付款方英镑可用余额足以支付全部本金且无同期外部扣款 |
| starting_condition_role | 界定已有余额的初始状态，并区分充值、开户和后续余额处置 |
| product_classification_scope | 钱包运营商利用财务信息提供的内部个人电子货币划转，以匹配的生效记账和可用入账为终点 |
| recursive_input_rule | 将既有余额和记账记录作为证据。实际采购的支持服务与运营资源只计一次，不追溯形成初始余额的历次钱包付款或资金。 |
| upstream_dataset_requirement | 匹配实际托管配置和地区、计量供电及电压、可归属设备及其寿命，以及实际用水、废物或排放的流身份和边界 |
| disclosure | 声明完成和截止判据、渠道和运营商边界、有观测的场址与供应商、接入排除项、资源覆盖、分配驱动量和重大未解决缺口 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_wallet_service` | 交易功能 | 纳入运营商接入、实际身份核验、余额及资格检查、交易风险检查、队列处理、记账、对账，以及交付可用入账所需的状态或通知处理。纳入运营期间内可归属的异常处理、运行支持、审计留存、备份、故障切换及预留资源。此前开户核验或普通账户服务在范围之外。共享的日常控制仅计入支持本服务的部分。 | `paypal-uk-service`; `paypal-uk-terms`; `paypal-uk-status`; `itu-l1410-2024` |
| `boundary_rails` | 适用性和排除项 | 排除涉及外部资金、该指令须使用外部支付网络、现金代理、跨运营商结算、货币兑换、捐赠、商户结账或收单的转账。同一应用提供多种路径时，仍按实际资金和结算路径分类。独立清算及不使用财务信息的钱包与本服务有别。声明客户终端和公共接入网络位于运营商交付边界之外。范围更广的研究可另行链接其实际活动，并消除与供应商控管网络的重复。 | `unsd-cpc3-pinned`; `paypal-uk-service`; `paypal-uk-app`; `paypal-uk-fees`; `itu-l1410-2024` |
| `boundary_money` | 运营记录和清单 | 英镑金额、余额、费用和记账事件用于服务分类与核对。完成的转账是服务产出。转账本金、费用、受保障资金及会计分录不作为实物交换流进入清单。仅保留清单核验所需的汇总或假名化记录。 | `paypal-uk-service`; `paypal-uk-terms`; `itu-l1410-2024` |
| `boundary_resources` | 设备和供应商 | 覆盖运营商控制和采购的计算、存储、网络及支持设备的运行和可归属生命周期需求。纳入有证据的、可归属该路径服务的重大软件开发和维护。计入重大的冷却、待机、备用发电、运维及实际报废或废物负荷，无论由运营商还是供应商提供。按地区、资源层及覆盖范围分开计量电力、托管服务和隐含清单，避免重复计量。 | `paypal-2025-10k`; `itu-l1410-2024` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `wallet_intake` | 指令接入和交易控制 | required | 范围内钱包指令尝试及关联控制 | 服务前景 | 每参考流 |
| `wallet_ledger` | 记账、对账与完成处理 | required | 范围内队列及账本活动、状态交付和异常处理 | 服务前景及参考产出 | 每参考流 |
| `wallet_infrastructure` | 基础设施和运行支持 | required | 可归属运营商及第三方支持资源，有证据时拆分 | 支持前景 | 每参考流 |

### 过程：指令接入和交易控制（`wallet_intake`）

记录至判定路径归属的所有可归属接入和控制活动。无法分阶段计量时仅计一次共享资源池。

#### 输入

##### 产品流

###### 交易控制用电（`intake_electricity`）

使用独立观测的运营商接入及交易控制用电。

- 选定流：交流电
- 流属性/单位：净热值 / MJ
- 数量规则：采用 cp_power 分配所记录的接入用电。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_power`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：记账、对账与完成处理（`wallet_ledger`）

保留队列、两侧生效记账、对账、收款可用及完成证据。将异常分类并保留其资源需求。

#### 输入

##### 产品流

###### 账务处理用电（`ledger_electricity`）

使用独立观测的队列、账本、对账和状态处理用电，含可归属的重试及异常处理。

- 选定流：交流电
- 流属性/单位：净热值 / MJ
- 数量规则：采用 cp_power 分配所记录的账务用电，并扣除已由托管服务涵盖的电力。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_power`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 已完成的内部钱包转账（`wallet_transfer_output`）

具备匹配记账及收款可用凭证的已交付正向服务。

- 选定流：已完成的英国境内英镑电子货币钱包个人转账
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_transfer`
- 来源：`paypal-uk-service`; `paypal-uk-status`

##### 废物流

##### 基本流

### 过程：基础设施和运行支持（`wallet_infrastructure`）

覆盖支持容量、待机、留存、连续性及可归属的运行支持，包括重大工作场所。按实际观测资源应用条件卡片，依第 8 节补齐其他重大交换。

#### 输入

##### 产品流

###### 设施和共享支持用电（`support_electricity`）

适用于可归属的设施及共享负荷，扣除独立阶段计量及采购服务覆盖。仅在表计边界涵盖未拆分的阶段负荷时将其纳入。

- 选定流：交流电
- 流属性/单位：净热值 / MJ
- 数量规则：采用 cp_power 分配核对后的剩余电量，匹配实际供电地区和电压。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_power`
- 来源：`itu-l1410-2024`

###### 采购的预留虚拟 CPU 托管（`hosted_vcpu`）

仅适用于实际交付且有匹配地区和配置的按预置小时计量上游清单的预留 vCPU 服务。

- 选定流：预留虚拟 CPU 托管服务
- 流属性/单位：时间 / h
- 数量规则：采用 cp_hosting 分配托管小时，核实供应商覆盖后再增加其他交换。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_hosting`
- 来源：`paypal-2025-10k`; `itu-l1410-2024`

###### 服务器制造归属量（`server_manufacture`）

采用未由采购服务涵盖且与设备配置匹配的按质量计量的制造清单。适用时根据资产记录说明不同的按台清单单位。

- 选定流：机架式服务器
- 流属性/单位：质量 / kg
- 数量规则：采用 cp_assets，按期间占使用寿命的份额和有证据的已安装容量份额分摊服务器净质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 冷却用市政供水（`cooling_mains_water`）

适用于跨入边界供冷却使用且未纳入托管清单的市政供水。

- 选定流：自来水
- 流属性/单位：质量 / kg
- 数量规则：采用 cp_cooling_water 分配实测水量，必要时按有证据的密度换算计量体积。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_cooling_water`
- 来源：`itu-l1410-2024`

###### 可归属备用发电用柴油（`backup_diesel`）

适用于托管范围外有实际运行或测试记录的柴油发电机。其产电为内部发电。

- 选定流：柴油
- 流属性/单位：净热值 / MJ
- 数量规则：采用 cp_backup_fuel 分配核对后的燃料量，并按有证据的净热值换算。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_backup_fuel`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 不间断电源废铅酸蓄电池（`spent_ups_battery`）

仅用于电池化学组成及废物转移已核实且未被其他已纳入清单涵盖的情况。

- 选定流：废铅酸蓄电池
- 流属性/单位：质量 / kg
- 数量规则：采用 cp_ups_waste 分配送至已核实处置路径的实测废物。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_ups_waste`
- 来源：`itu-l1410-2024`

##### 基本流

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocate_attempts` | 服务工作量 | 将计量工作量归至相应服务和阶段。纳入可归属本钱包服务的拒绝、待处理、取消、重复、重试和冲正工作，即使单次尝试没有产生参考产出。能识别为范围内但无成功转账关联的工作纳入服务资源池。无法确定所属功能的孤立工作量列为残余，在宣称完整性之前评估敏感性。其他服务工作量进入适用共享池分母，不纳入本路径分子。 | `paypal-uk-status`; `itu-l1410-2024` |
| `allocate_active` | 共享的活跃队列、计算、存储和网络资源池 | 优先直接计量或拆分。剩余活跃资源池使用适合该池且实测的物理驱动量。验证资源时长或网络流量与观测负载下能耗的关系，并将混合服务和未成功作业计入共享池分母。按事件数分配前须证实资源消耗相当。转账金额和收入不能代表工作量。 | `itu-l1410-2024` |
| `allocate_capacity` | 固定负载、预留资源及设备 | 按有证据的预置或预留容量时间及实际设备使用和寿命分摊固定负载与隐含清单。覆盖冗余场址、备份和容量变化。以可归属的 ICT 用电或设施表计支持冷却分摊。保留残余及未用容量并说明承担方。已计入采购托管清单的负荷不再重复计入。 | `paypal-2025-10k`; `itu-l1410-2024` |
| `allocate_outputs` | 服务及副产出 | 扣账、入账、审计记录和状态消息均属同一笔转账。先识别独立提供的功能，再分配共同资源。观测到的废物按实际处置路径归属。不给假设避免的银行活动计减排。 | `paypal-uk-service`; `itu-l1410-2024` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_transfer` | wallet_ledger | wallet_transfer_output | acceptance_record | 受保护的指令及尝试键值；钱包司法辖区、运营商和个人状态；渠道；既有英镑余额支付标记；外部路径标记；记账标识及状态；英镑本金记账金额匹配；入账可用及完成时间戳；关联的补偿和重复组 | 在访问控制下关联运营商路径、账本及完成记录。按生效的事件历史验证两侧记账和入账可用性。仅转用非敏感证据。核对期初和期末未决尝试及迟到的更正。 | Item(s) | 每条尝试指令及每次状态变更 | 代表性运营期间及可追溯边界事件 | 运营商交易与控制范围 | 每参考流 | 账本匹配审计、路径资格、结果计数及去重核对 |
| `cp_power` | wallet_intake; wallet_ledger; wallet_infrastructure | intake_electricity; ledger_electricity; support_electricity | meter_record | 区域和电压；计量层级；区间电量 kWh；分表和设施覆盖范围；阶段与服务驱动量；空载、备份及冷却覆盖 | 将总表和分表用电与时间对齐遥测及互斥服务资源池核对。将现场发电量与设施表计核对，确保不将发电机输出计入外购电力。核实供应商已纳入部分。应使用实际用电记录，不能用设备标称功率乘以转账数。 | kWh | 各计量区间 | 运营期，披露停运和故障切换 | 运营商场址及独立计量的供应商 | 每参考流 | 计量质控、阶段归属、资源池核对及供电匹配 |
| `cp_hosting` | wallet_infrastructure | hosted_vcpu | supplier_record | 供应商配置、区域及每个 vCPU 的预置时数；实测驱动份额；已交付的生命周期覆盖及边界；正常运行和冗余；未覆盖存储、路由和支持 | 将供应商交付和使用记录与服务核对。核实清单覆盖范围并选用兼容的上游单位。其他配置和未覆盖的重大组分采用不同的实际流条目。 | h | 每个适用的预置区间 | 运营期 | 实际供应商地区和服务 | 每参考流 | 服务协议、使用及可用性记录、供应商清单边界 |
| `cp_assets` | wallet_infrastructure | server_manufacture | device_record | 设备配置和净质量；启用和报废日期；使用寿命依据；整体及服务容量时间；上游清单覆盖 | 读取配置特定的记录和供应商规格，包括预留资产。依有证据的使用寿命经过比例和受支持的容量份额归属制造及有证据的寿命终结负荷。核对直接废物与链接的生命周期边界。 | kg | 每次配置变更及每个报告期 | 运营期和有证据的设备寿命期 | 运营商场址或已拆分的供应商覆盖 | 每参考流 | 资产台账、寿命和配置证据、兼容的上游模型 |
| `cp_cooling_water` | wallet_infrastructure | cooling_mains_water | utility_record | 实际水源及用量；体积转换时的密度；供水场址和冷却负荷；重大蒸发、排放及库存变化 | 核对水表、账单、冷却覆盖及分摊运行负荷。分别识别重大的排水、直接取水或蒸发，并匹配实际处置及环境介质。 | kg | 适用的计量区间 | 运营期 | 纳入的冷却设施 | 每参考流 | 公用设施记录、水量衡算及处置证据 |
| `cp_backup_fuel` | wallet_infrastructure | backup_diesel | fuel_record | 发电机及燃料规格；期初和期末库存；交付量和耗用量；运行及测试日志；净热值证据 | 核对燃料计量或存量衡算，区分设施和交付电力的覆盖范围，使用适用测量或已核实因子记录每项重大的直接排放。 | MJ | 每次运行及每个报告期 | 运营期，包括备用测试和故障切换 | 实际发电机和关联场址 | 每参考流 | 燃料核对、热值和排放证据 |
| `cp_ups_waste` | wallet_infrastructure | spent_ups_battery | waste_transfer_record | 电池化学组成；废物净质量；移交日期和目的地；服务容量历史；上游覆盖重叠 | 核实装用的电池及实际废物转移。按使用期内的服务容量记录分配观测废物，并记录低频替换引起的期间失真。 | kg | 每次适用的拆卸及移交 | 运营期和有证据的设备使用历史 | 纳入的 UPS 场址和实际废物路线 | 每参考流 | 资产记录、称重、处置联单及容量证据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `wallet_count` | wallet_transfer_output | N 为首次有完成证据且发生在运营期内的不同合格原始指令数。以生效扣账、匹配的收款入账可用及完成凭证三者时间中的最晚者作为合格事件时间。排除测试流量、拒绝、重复、待处理或未领取、未完成入账及交付前已作废的交易。已交付交易后来发生的关联追回或冲正不增加正向产出，也不抵减原交付数。若证据显示最初并未发生交付，则更正计数。 | cp_transfer | N，单位 Item(s) | `paypal-uk-service`; `paypal-uk-status` |
| `wallet_pool_share` | 共享资源 | 直接归属量加上所有互斥共享池的归属量。逐池用服务驱动量除以池总驱动量，再乘以该池总量。分子及分母使用相同驱动量、场址和区间，总驱动量须为正数，并核对各服务份额总量与残余之和能还原实测池。 | cp_power; cp_hosting; cp_assets; cp_cooling_water; cp_backup_fuel; cp_ups_waste | 分交换流、地区及资源层的归属量 | `itu-l1410-2024` |
| `wallet_period_intensity` | 实物及支持交换 | 每项交换在观测运营期内的归属量除以同一期间的 N。包含可归属未完成工作并核对期间两端的未决批次。队列、冲正、停运或更换周期变化造成资源与产出匹配失真时，延长期间并证实吞吐及资源覆盖有代表性，再使用强度值。完成量为零或重大不匹配仍未解决时，强度不可用。 | cp_transfer; wallet_count; wallet_pool_share | 每参考流的用量 | `itu-l1410-2024` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_route` | 服务纳入凭证 | 将尝试、路径及结果计数与运营商总量核对，保护客户、余额及交易细节。核验现有个人钱包、币种、实际资金路径、匹配记账、可用性及截止。报告未归类工作、期初期末未决工作以及更正和冲正处理，仅披露不含客户标识的数据。 | 受保护的 cp_transfer 记录及可审计汇总计数 |
| `dq_coverage` | 生命周期清单 | 核验纳入范围的各场址、供给、托管和设备边界。分别识别覆盖不足的重大实际计算、存储、网络、设备、直接用燃料及水、各种制冷剂逸散和燃烧排放、污水、废设备或其他废物。每个实际重大身份单独设原子交换，关联采集协议，明确匹配供给或接收介质、计量、分配和分母。将缺乏证据且适用的重大资源列为未解决。仅有不发生的凭证才可计为零。 | 计量层级、供应商清单覆盖、配置记录、维护日志、排放记录及处置联单 |
| `dq_amounts` | 资源用量与可比性 | 使用对应场址和期间的实际用量，并在适当时提供有独立支持的不确定性或范围。报告计量覆盖比例、未完成工作份额、残余、分配敏感性、不同供给地区、终端覆盖和缺口处理。比较仅限匹配的服务、路径和观测边界。全平台支付或能源总量无法提供本路径用量。 | 期间观测、有据范围或不确定性，以及敏感性结果 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_wallet_output` | 参考产出和分母 | 依据两侧关联生效记账、既有英镑余额、收款入账可用及完成记录，核验一笔范围内已交付转账，单位 Item(s)。排除外部资金支付或结算、其他币种、缺乏收款方资格凭证、仅有扣账记录、重复尝试，以及按金额或消息计数。核验 N 为正值，且与资源核算属于同一声明期间。 | `paypal-uk-terms`; `paypal-uk-service`; `paypal-uk-status` |
| `validate_wallet_work` | 归属 | 核实实测直接及共享资源可核对、不丢失可归属失败及冲正工作、披露残余，且表计与供应商边界无重叠。复核活跃和待机分配、预留资产和跨期失真。 | `paypal-2025-10k`; `itu-l1410-2024` |
| `validate_wallet_inventory` | 重大事项完整性 | 检查上游数据与实际供应商地区、配置及单位匹配，以及实物或服务清单流的单位和证据。任一重大路径事实、身份、活动用量、未分配份额或供应商重叠未获核实时，案例视为不完整。货币价值不进入实物清单。 | `paypal-uk-service`; `itu-l1410-2024` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 作为需要相同运营商交付边界转账服务的研究背景组成 |
| allowed_use | 与实际运行技术、可用性、资源覆盖和时间范围匹配的英国境内英镑个人钱包余额转账 |
| excluded_use | 按货币价值缩放、全分类平均值、外部支付网络或换汇、商户付款，或缺少独立终端和网络输入而外推至完整支付过程 |
| required_metadata | 运营商市场和渠道、时点及完成凭证、资格与资金判据、托管地区及架构覆盖、第 3 节限定信息 |
| required_quality_disclosure | 资源及未成功工作覆盖情况、实测和模型用量、重大缺口与排除项、分配及截止、代表性和不确定性 |
| update_trigger | 钱包路径或控制及可用性定义、托管或供电、重大资源分配或吞吐量、接入边界发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-pinned` | official_guidance | 联合国统计司，2025 年 6 月 30 日 CPC 3.0 解释性说明，PDF 第 392 页，71593 和 71594 小类。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=392 | 区分相邻分类；较宽小类涵盖移动货币及使用财务信息的钱包。 |
| `paypal-uk-terms` | handbook | PayPal 英国用户协议，2026 年 10 月 12 日更新，持有和使用 PayPal 余额（PayPal 余额及储备账户）、付款及付款资金来源各节。https://www.paypal.com/uk/legalhub/paypal/useragreement-full | 英国电子货币账户及汇款服务、付款指令、拒绝和资金路径。 |
| `paypal-uk-service` | handbook | PayPal 英国《付款及服务关键信息》，账户充值、发送付款、收款、货币及如何验证身份各节。https://www.paypal.com/uk/legalhub/paypal/servicedescription-full | 运营商、账户持有人与电子货币划转路径；区分汇款与外部资金，说明收件交付与交易控制。 |
| `paypal-uk-app` | handbook | PayPal 英国发送和接收款项页面，收发款项常见问题。https://www.paypal.com/uk/digital-wallet/send-receive-money | 英国零售应用、付款类型和方式选择、收款钱包用途。 |
| `paypal-uk-fees` | handbook | PayPal 英国消费者费用，收发款项（含发送境内个人转账）。https://www.paypal.com/uk/digital-wallet/paypal-consumer-fees | 区分英国个人交易路径与商业付款及捐赠。 |
| `paypal-uk-status` | handbook | PayPal 英国帮助中心，付款及收款请求状态，help668。https://www.paypal.com/uk/cshelp/article/what-does-the-status-of-my-payment-or-money-request-mean-on-my-paypal-account-help668 | 面向客户的成功、待处理、拒绝、退回和未领取等状态说明。建模仍须运营商账本和入账可用凭证。 |
| `fca-paypal-uk` | official_guidance | 英国金融行为监管局金融服务登记册，PayPal UK Ltd，监管编号 994790，支付服务及电子货币状态。https://register.fca.org.uk/s/firm?id=0014G000039G482QAC | 识别受监管的电子货币运营商。 |
| `paypal-2025-10k` | literature | PayPal Holdings 2025 年 Form 10-K，Item 1 业务的技术部分及 Item 7 关键指标。https://www.sec.gov/Archives/edgar/data/1633917/000163391726000024/pypl-20251231.htm | 平台层面佐证数据库、自有和第三方托管及韧性；公司整体指标涵盖混合服务，未提供本路径用量或配置。 |
| `itu-l1410-2024` | standard | ITU-T L.1410（2024 年 11 月），第 7.2.3.5、7.3.3.9 和 10.4 节。https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT 服务生命周期边界、清单、共享和报告，结合运营商实际前景记录使用。 |
