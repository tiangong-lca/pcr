---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.central-banking-services
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
content_maturity: authored_methodology
---

# 中央银行向存款机构提供的适流通纸币再投放服务

## 1. 范围与适用性

本规则适用于美国联邦储备银行向符合资格的存款机构供应曾流通且适合继续流通的联邦储备券。一个批次涵盖直接向一家联邦储备银行提出的一笔已完成订单中，有记录证明的全部适流通旧钞部分。联邦储备银行负责再投放服务，存款机构接收服务产出。联邦储备委员会是发行主管机构，美国财政部雕刻与印刷局制造新钞。存款机构自行再投放、代理银行分销和零售现金服务分别处理。来源 `fed-board-currency-roles`、`fedcash-currency-service`。

CPC 3.0 子类 71110 包含中央银行的货币职能和其他中央银行服务。本规则覆盖其中较窄的适流通纸币批发再投放职能。新钞供应、纸币设计和制造、硬币、数字货币、货币政策、储备管理、支付清算和其他中央银行服务均超出范围。混合订单仅纳入有单独证据支持的适流通旧钞部分及其可归属作业。FedCash 的适流通旧钞优先政策说明订单履约原则。实际构成以研究记录为准。来源 `unsd-cpc3-71110`、`fed-board-currency-roles`、`fedcash-currency-service`。

联邦储备委员会报告，2025 年联邦储备银行向流通中投放纸币 298 亿张，从流通中收回 286 亿张。2024 年相应数量为 306 亿张和 298 亿张。公开总量证实整个联邦储备系统实际发生了投放和回收，涵盖不同适流通状态，未提供单笔订单构成、验收、资源消耗或清单因子。欧洲中央银行的欧元现金研究识别了纸币印制、下游分销和纸币处理等环节，其中纸币处理消耗能源。该研究的货币、时期、系统和功能单位均与本规则不同。用其识别应筛查的活动，实际用量以被研究运营方的记录为准。来源 `fed-board-operations-2025`、`fed-board-operations-2024`、`ecb-banknote-pef-2023`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.central-banking-services |
| classification_refs | CPC 3.0 71110，中央银行服务（较窄范围） |
| covered_products | 联邦储备银行向符合资格的存款机构批发供应曾流通且适合继续流通的联邦储备券 |
| excluded_products | 新钞供应、纸币印制和设计、硬币和数字货币、独立承运或保管、代理银行和零售现金服务、支付清算及其他中央银行职能 |
| representative_product | 一笔已完成的直接订单中，经接收方验收并核对结清的适流通纸币再投放批次 |
| production_route | 回笼纸币进入联邦储备银行流通职能范围 → 有适流通评定记录支持的存量 → 存款机构订单中的适流通旧钞部分已交付、验收并核对 |
| market_state | 符合资格的机构已验收有记录的适流通旧钞部分，纸币数量和订单结清记录吻合 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在联邦储备银行控制下，供应存款机构一笔已完成的直接纸币订单中有证据支持的适流通旧钞部分 |
| How much | 一个经验收且账实核对一致的适流通纸币再投放批次 |
| How well | 核验正数张数的纸币曾经流通且已判定适合继续流通。按面额核对交付和验收张数、来源存量记录和对应的订单结清记录，并纳入更正。 |
| How long or cycle | 一笔订单从有记录的申请到交付和验收核对完毕，按供给该批次的存量批组关联一次可归属的前期适流通评定作业 |
| reference_flow_link | `completed_fit_batch` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 经验收且账实核对一致的适流通纸币再投放批次服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 联邦储备银行供应方角色和合格存款机构接收方角色; 受控订单标识和报告期间; 已完成的订单范围和经核对的验收; 币种和面额构成; 适流通旧钞数量及单独识别的新钞或其他排除票据; 适流通存量关联和核对; 有依据的调整和最终版本; 共用作业量与物理清单覆盖范围 |

每个符合条件的订单标识只计一个批次。同一订单的不同面额明细、分次交付和更正记录归入同一批次。纸币张数是辅助物理量，与参考服务批次数分开记录。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_batch | 参考产品 | 物品数量 | Item(s) | 对每笔唯一、已完成并经验收核对且适流通旧钞数量经验证为正数的订单计一个合格批次。所有清单行使用同一参考基准。 |
| m_note_count | returned_notes, fit_stock_output, fit_stock_input, delivered_fit_notes | 物品数量 | Item(s) | 按面额和存量状态核对实际整张张数，并与服务批次数分开记录。不同币种分别处理。 |
| m_electricity | operating_electricity | 能量 | kWh | 保留相关电表或供应商记录及其报告区间。记录为 MJ 时，除以 3.6 换算为 kWh，再归一化至参考流。 |
| m_mass | paper_band, retired_banknote_paper | 质量 | kg | 记录可归属的实测净质量，或使用对相应材料和期间单独测得的单件净质量换算有记录的件数。按处理交接时的质量登记废物，并核对实际处理范围。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 曾流通的联邦储备券进入联邦储备银行的流通职能范围，具有经验证的接收和适流通评定记录，或以关联了评定批组且已核对的期初适流通存量表示。符合资格的存款机构有一笔有记录的直接订单。 |
| starting_condition_role | 核算供应所选产出的适流通存量、可归属的评定和退出流通作业，以及有交付和验收记录的订单履约。 |
| product_classification_scope | CPC 3.0 子类 71110 内中央银行向存款机构再投放适流通纸币的服务 |
| recursive_input_rule | 跨越声明的期初边界时，保留实物纸币和前期存量关联。前期可归属的评定作业只关联一次。若外包作业已核算同一流通作业，只采用其有记录的服务清单或拆分后的交换之一。 |
| upstream_dataset_requirement | 将可归属电力、耗材、处理和其他重大支持活动与实际范围、供应地区、技术和时期匹配。研究更广的纸币生命周期时，分别在相应阶段纳入印制和下游负荷。 |
| disclosure | 声明期间、运营方和客户角色、约定交付边界、评定和订单资源范围、纸币状态、排除项及全部未分配量。公开证据保留到环境核算所需的汇总层级，受控订单关联使用受保护的审计记录。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_gate | fitness_accounting, circulation_close | 纳入联邦储备银行控制的适流通评定核算和为已完成、验收并核对结清的订单供应适流通旧钞部分所需的作业。供应方前景过程止于约定履约交付边界。使用接收方验收证明交付。独立承运和接收机构的后续活动归入其他过程。 | fed-board-currency-roles; fedcash-currency-service; unsd-cpc3-71110 |
| b_stock | fitness_accounting | 追溯接收的回笼纸币和经评定的适流通存量，包括期初存量。按面额和状态核对供给各接收产出的出库量及期末存量。纳入关联前期中可归属的评定负荷，并按共用作业规则核算实际退出流通废物。 | fed-board-currency-roles; fedcash-currency-service; ilcd-allocation |
| b_resources | resource_accounting | 纳入可归属到所述服务的实物交换，包括共用处理作业和订单作业、材料、废物处理和运营支持。其他重大能源载体、水、废物流、排放和设备生命周期负荷，在研究边界相关且有运营方或供应商记录支持时逐项记录。 | ecb-banknote-pef-2023; ilcd-allocation |
| b_adjacent | 分类及更广范围的研究 | 区分新钞制造和供应、硬币、数字货币、商业现金业务和支付清算。存在物理共用作业时，先在相关分配总体中保留各项活动，再确定适流通旧钞所占份额。纸币面值及相应账户过账用于财务核对。 | unsd-cpc3-71110; fed-board-currency-roles; fedcash-currency-service; ilcd-allocation |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| fitness_accounting | 核算回笼纸币与经评定的适流通存量 | required | 使用与供给的适流通存量关联的批组，包括可追溯的前期作业 | 流通纸币实物投入、适流通存量产出和退出流通的纸币材料 | 每参考流 |
| circulation_close | 核对已完成的适流通纸币批次 | required | 已完成的订单具有相符的交付、接收和结清记录，且适流通旧钞数量为正数 | 唯一的服务参考产出及相关实物交接 | 每参考流 |
| resource_accounting | 清点可归属的运营资源 | required | 使用所纳入服务实际发生的专属和共用资源记录 | 电力和有证据支持的材料交换只计一次 | 每参考流 |

### 过程：核算回笼纸币与经评定的适流通存量（`fitness_accounting`）

#### 输入

##### 产品流

###### 回笼的联邦储备券（`returned_notes`）

记录实际从流通中接收并纳入评定批组的纸币。保留其起始状态及分配份额所依据的实物张数。

- 选定流：回笼的联邦储备券
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：来自匹配批组的可归属回笼纸币张数当量。单独保留实测的整张张数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_fit_stock`
- 来源：`fed-board-currency-roles`；`fedcash-currency-service`

#### 输出

##### 产品流

###### 经评定的适流通存量（`fit_stock_output`）

记录为参考批次提供纸币的实际适流通存量。将该实物中间产出关联到对应的存量投入，并保留同一批组的评定历史。

- 选定流：流通存量中适合继续流通的联邦储备券
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：与订单结清关联的可归属适流通存量纸币张数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_fit_stock`
- 来源：`fed-board-currency-roles`；`fedcash-currency-service`

##### 废物流

###### 评定批组中退出流通的废纸币材料（`retired_banknote_paper`）

所选批组参与共用评定且有不适流通的纸币材料退出时，记录实际进入处理的可归属废物。废物及其处理与财务核销分开记录。

- 选定流：退出流通的联邦储备券废纸
- 流属性/单位：质量 / kg
- 数量规则：发生该废物流时，记录关联批组实际送交处理的可归属实测净质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_retired_paper`
- 来源：`fed-board-currency-roles`；`ecb-banknote-pef-2023`；`ilcd-allocation`

### 过程：核对已完成的适流通纸币批次（`circulation_close`）

#### 输入

##### 产品流

###### 为已完成订单支取的适流通存量（`fit_stock_input`）

将有记录且分配给所选产出的适流通存量与对应评定批组或已核对的期初存量关联。核对过程内部关联两侧的材料身份和张数。

- 选定流：流通存量中适合继续流通的联邦储备券
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：验收范围内有记录的适流通存量纸币张数，单独核对相关调整。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_fit_stock`
- 来源：`fed-board-currency-roles`；`fedcash-currency-service`

#### 输出

##### 产品流

###### 已完成的适流通纸币再投放批次服务（`completed_fit_batch`）

在同一唯一订单下，将联邦储备银行交付和适流通存量记录，与合格机构的收讫或验收交付记录相核对。确认并核对更正后，方可计入一个已完成批次。

- 选定流：经验收且账实核对一致的适流通纸币再投放批次服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_order_close`
- 来源：`unsd-cpc3-71110`；`fedcash-currency-service`；`fed-board-currency-roles`
- 数量范围：合格服务的参考数量
  - 范围角色：质量校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：Item(s)
  - 基准：每参考流
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`fedcash-currency-service`

###### 已交付的适流通联邦储备券（`delivered_fit_notes`）

记录与已交付服务对应的纸币实物交换。用于在更广范围的模型中关联该批次的后续流通，避免纸币实物和服务负荷重叠。

- 选定流：已交付的适流通联邦储备券
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：按面额记录实际验收的适流通旧钞张数，并与所选交付及存量支取记录核对。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_order_close`
- 来源：`fed-board-currency-roles`；`fedcash-currency-service`

### 过程：清点可归属的运营资源（`resource_accounting`）

#### 输入

##### 产品流

###### 适流通评定和订单作业用电（`operating_electricity`）

按运营方实测或核实的供应商总量核算专属和分配的电量。将用电归于所选批次前，先厘清同一区间的不同供应范围，并纳入重大的必要运营支持。

- 选定流：购入电网电力
- 流属性/单位：能量 / kWh
- 数量规则：声明边界内实测或按因果关系分配的电量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_electricity`
- 来源：`ecb-banknote-pef-2023`；`ilcd-allocation`

###### 范围内的适流通纸币批次所消耗的纸带（`paper_band`）

被研究的联邦储备银行作业实际使用纸带时，记录实际领用材料，并核对消耗和余量。材料及其适用范围以库存或采购记录为准。

- 选定流：纸带
- 流属性/单位：质量 / kg
- 数量规则：有此纸带交换的证据时，记录可归属的净消耗质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_paper_band`
- 来源：`ilcd-allocation`

如作业记录表明存在清单卡以外的重大支持投入或废物流，逐项识别交换，记录其实际数量及匹配的上游或处理数据集，并说明未覆盖资源池的处置情况。缺少记录不能证明没有交换。

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_direct | 全部纳入的作业 | 优先使用直接计量，并按评定、订单作业、退出流通材料处理和其他可单独观测的活动拆分。将专属的退出流通处理及无关产出单列。适流通批次清单只纳入有证据的共用评定份额及其不可分割的废物处理。 | ilcd-allocation; ecb-banknote-pef-2023 |
| a_shared | 共用的物理作业 | 对每个剩余共用资源池选择能解释该资源的实测物理驱动量。评定和订单作业优先采用可归属的实际作业量，共用用电作业优先采用实测电耗。只有能证明同池内单位纸币作业量具有可比性时，才使用经手张数作驱动量。分母包括全部有因果联系的作业，包括共用池服务的新钞、未完成作业和可归属调整。追踪期初和期末存量，避免同一前期作业被重复分配。明确标示未解决的份额。 | ilcd-allocation; fedcash-currency-service |
| a_stock | 为订单供给的适流通存量 | 实测评定资源及其回笼纸币投入跨报告截点仍与来源存量批组关联。无法将其直接归属到已交付存量时，使用本批次支取量占该批组所形成可比适流通张数的份额。记录其他支取量及剩余存量份额。同一关联所对应的各项外部资源和相关实物投入只计一次。 | ilcd-allocation; fed-board-currency-roles |
| a_transfer | 已交付的纸币、废物及财务字段 | 将适流通纸币作为一项再投放服务所关联的实物，向接收过程只传递一次。核对服务投入与纸币存量关联，避免再次带入同一作业负荷。不得从计数直接推断新钞生产替代、废物回收或退出流通抵扣。纸币面值、结算金额和费用仅用于核对财务服务记录。 | fed-board-currency-roles; ecb-banknote-pef-2023; ilcd-allocation |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_fit_stock | fitness_accounting | 适流通存量及评定核算 | 已核对的流通存量与适流通评定账簿 | 受控批组和订单关联、面额、既往流通状态、验收张数、实测适流通产出量、退出流通量、其他处置、存量余额、交付量和调整 | 连接供应方的存量和评定记录，核对评定批组及存量变动，关联期初存量的每次使用与来源评定批组，避免重复归属同一作业量。 | Item(s) | 每个纳入的批组在结清时 | 评定区间、期初期末存量和关联订单期间 | 按研究汇总的联邦储备银行流通职能范围 | 每参考流 | 日期明确的核对记录、关联的交付记录和已说明的异常 |
| cp_order_close | circulation_close | 已完成的服务和纸币交接 | 订单结清、交付和验收账务记录 | 去标识化订单键、运营方和接收方角色、期间、按面额和适流通状态划分的验收及交付张数、更正和结清状态、已核对的财务记录 | 关联相符的供应方和接收方证据，确定适流通旧钞部分及单独供应的新钞部分。解决差异并对已完成的适流通旧钞部分计数一次。 | Item(s) | 每笔纳入的订单在结清和更正时 | 从申请到经验收且账实核对完成 | 联邦储备银行控制下的订单及接收机构证据 | 每参考流 | 关联的交付记录、收讫或确认的验收记录、适流通证据和最终核对 |
| cp_electricity | resource_accounting | operating_electricity | 电表或经核实的供应商用能账簿 | 报告区间和覆盖、实测用电量、供应地区、所选实测驱动量、全部驱动量和未分配量 | 先采集作业的直接计量。分清范围相符的供应商电力，核对区间覆盖和共用用量。其余负荷按有证据的资源因果关系归属。 | kWh | 每个相匹配的报告区间 | 对关联存量批组和结清订单有贡献的各期间 | 汇总的运营方和相关供应商覆盖范围 | 每参考流 | 核对后的读数、供应证据和分配记录 |
| cp_paper_band | resource_accounting | paper_band | 耗材存量或供应商记录 | 实际材料等级、净质量或件数及实测单位质量、领用、退回、未使用材料和归属 | 按净领用量或等效计量得出实际消耗。确认存量范围，只纳入所研究的适流通批次份额。 | kg | 每个适用的材料记录区间 | 纳入作业的耗材使用期间 | 汇总的运营方和相关供应商覆盖范围 | 每参考流 | 供应商或存量证据、实测依据和核对后的平衡 |
| cp_retired_paper | fitness_accounting | retired_banknote_paper | 废物称量和处理记录 | 实测净质量、关联批组和期间、交接记录、处理范围和可归属份额 | 将废物称量和实际处理证据与评定批组核对。分开记录专属的退出流通处理作业和可独立识别的废物流。 | kg | 每个适用的废物报告区间 | 关联的评定和处理区间 | 汇总的运营方和处理供应商覆盖范围 | 每参考流 | 称量记录、处理证据和负荷归属 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_order_count | completed_fit_batch | 每笔已完成的不同订单，在交付和验收相符、经确认的适流通旧钞张数为正数且差异已解决时，对应一个参考服务。可比产出求平均时，只汇总不同的合格批次。 | cp_order_close; cp_fit_stock | 合格批次数 | fedcash-currency-service; fed-board-currency-roles |
| c_note_balance | returned_notes, fit_stock_output, fit_stock_input, delivered_fit_notes | 按面额核对已接收的回笼纸币与适流通增量、不适流通退出量和其他有独立记录的处置量。核对期初适流通存量加适流通增量和有记录的净调整，等于已交付适流通张数加期末适流通存量。更正入账后，将验收适流通旧钞张数与交付和结清记录匹配。 | cp_fit_stock; cp_order_close | 经核对的实物数量和异常状态 | fed-board-currency-roles; fedcash-currency-service |
| c_cohort_share | returned_notes, fit_stock_output, fit_stock_input, retired_banknote_paper, operating_electricity | 对每个可比评定批组，用该批次核对后的适流通存量支取量除以该批组的适流通总产出量。无法直接归属到所选批次时，将所得份额用于已归属到可比适流通产出的原始评定资源池及其关联回笼投入和不可分割的废物。逐一核对以往和当前支取量占原始总量的份额，并仅将余量随存量结转。将原始实物张数与分配张数当量分开。 | cp_fit_stock; cp_order_close; cp_retired_paper; cp_electricity | 批组归属及结转余量 | ilcd-allocation; fed-board-currency-roles |
| c_resource_share | operating_electricity, paper_band, retired_banknote_paper | 对于 c_cohort_share 已处理的评定资源池以外的共用交换，将共用实测交换量乘以纳入范围的物理驱动量，再除以同一资源池的全部驱动量，并加上专属交换量。明确未覆盖量和结余存量份额。对于定义明确且可比的分组，仅用合格批次数除该组所分配的交换量。 | cp_electricity; cp_paper_band; cp_retired_paper; cp_fit_stock; cp_order_close | 每参考流的物理清单及核对后的资源池总量 | ilcd-allocation |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_batch | 参考服务资格 | 核验供应方权限、接收方资格、面额、既往流通和适流通状态、履约验收及最终核对。未匹配、已取消或存在未解决的差异的记录不得计入批次数，仍须追踪服务于该等记录的资源。 | 关联的受控记录和更正核对 |
| dq_resources | 物理清单和分配 | 核对记录与产出范围、前期可归属作业、资源单位、完整驱动量总体、前期及期末存量、供应商覆盖重叠和余量。重大份额依赖共用驱动量时，报告其影响的覆盖范围及敏感性。 | 电表或核实的供应商记录、质量与废物证据和分配核对 |
| dq_public_evidence | 外部证据 | 全国汇总量用于证明服务实际运行。适流通份额、验收订单、材料数量、计量和处理范围须使用实际研究记录。 | 来源定位及各关键字段的研究专属证据 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_gate | completed_fit_batch | 只有一笔唯一的已完成直接订单具有单独记录且为正数的适流通旧钞部分，并具备合格接收方的验收核对和最终结清证据，才能计入一个服务批次。更正记录只计一次。 | fedcash-currency-service; fed-board-currency-roles |
| v_pieces | 适流通纸币和订单账簿 | 按面额、适流通状态和截点核对整张计数。核对期初及期末余额、验收纸币、从适流通旧钞部分分离的新钞、存量变动和各种处置。未解决的差异应提交复核后再确认产出完整。 | fed-board-currency-roles; fedcash-currency-service |
| v_coverage | 资源数量和重叠 | 要求完整的物理证据，或标明重大覆盖缺口。验证可归属作业、参考分母匹配、处理和上游范围，并确认存量批组、参与方或过程之间无重复计入。全国总量和货币金额不能代替实测资源或证明订单合格。 | fed-board-operations-2025; fed-board-operations-2024; ilcd-allocation |
| v_broader | 模型解读 | 将本数据集用于更广的货币流通模型时，确认印制、独立物流、零售使用和报废仅在各自声明的阶段纳入。关联一项交付的再投放服务及相应的纸币转移，并确保其负荷只计一次。 | ecb-banknote-pef-2023; ilcd-allocation |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 作为批发货币流通系统清单中的中央银行再投放服务组成部分 |
| allowed_use | 一批经证据支持的已验收适流通纸币，或在面额、作业量和期间覆盖均经核对且范围一致的条件下求取已完成可比批次的平均值 |
| excluded_use | 纸币完整生命周期足迹、纸币制造、商业现金服务、硬币、数字货币、货币政策、无关清算，以及按货币价值或系统汇总量套用数据 |
| required_metadata | 合格参与方角色、研究适用层级的地理区域、报告窗口、交付范围、纸币及面额构成、适流通存量与结清依据、分配资源池、纳入交换及匹配的支持数据集 |
| required_quality_disclosure | 合格订单和作业记录覆盖、存量核对、新钞与适流通旧钞分离、实测和共用资源覆盖、重大缺口、敏感性与边界重叠控制 |
| update_trigger | 当主管规则、适流通评定或履约边界、实测作业量、存量核算、能源供应、材料或报告期间发生影响代表性的变化时更新 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-71110 | official_guidance | [联合国统计司《CPC 3.0 解释性说明》，2025 年 6 月 30 日，PDF 第 381 页，子类 71110](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=381) | 中央银行的货币服务与本参考服务的较窄范围 |
| fed-board-currency-roles | official_guidance | [联邦储备委员会《货币和硬币服务》，联邦储备体系职能、纸币与货币及硬币会计部分](https://www.federalreserve.gov/paymentsystems/coin_about.htm) | 发行和运营方角色、适流通纸币的回笼与投放及相关账户影响 |
| fedcash-currency-service | official_guidance | [联邦储备金融服务 FedCash 服务，纸币部分](https://www.frbservices.org/financial-services/cash/#:~:text=The%20Federal%20Reserve%20Banks%20fill%20orders) | 实际批发服务、存款机构接收方和适流通旧钞优先政策 |
| fed-board-operations-2025 | dataset | [联邦储备委员会第 112 份年报，2025 年，货币和硬币部分，印刷第 46 页及 PDF 第 52 页](https://www.federalreserve.gov/publications/files/2025-annual-report.pdf#page=52) | 2025 年实际全国投放和回笼张数，仅用于说明运营背景 |
| fed-board-operations-2024 | dataset | [联邦储备委员会第 111 份年报，2024 年，支付系统和储备银行监督章节下的货币和硬币部分](https://www.federalreserve.gov/publications/2024-ar-payment-system-and-reserve-bank-oversight.htm) | 2024 年实际全国投放和回笼张数，仅用于说明运营背景 |
| ecb-banknote-pef-2023 | literature | [欧洲中央银行《作为支付工具的欧元纸币产品环境足迹研究》，2023 年，第 3.2–3.5 节及第 4.3 节](https://www.ecb.europa.eu/press/pubbydate/2023/html/ecb.pefreport202312~81e945e7aa.en.html) | 仅用于过程清单筛查和阶段区分，未套用欧元区因子和表现数据 |
| ilcd-allocation | official_guidance | [欧盟委员会联合研究中心《ILCD 手册：生命周期评价通用指南》，JRC48157，第 7.9.2 节和第 7.9.3.2 节](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157) | 过程拆分及按物理因果关系分配 |
