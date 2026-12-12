---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-business-credit-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 待交割企业合并的非银行首笔过桥放款

## 1. 范围与适用性

本规则涵盖一家不吸收存款的放款机构，为一项可单独识别且待交割的企业合并，向一家企业借款人直接授信并发放的一笔短期现金过桥贷款。服务从交易专属的授信发起开始，至借款人确认收款并完成首次核对，限于首笔放款。应证实信贷提供者以原始放款方身份在货币中介体系之外直接授信。只负责划转资金的银行不决定贷款服务的类别。本范围属于 CPC 3.0 子类 71159 的较窄部分，该子类包括非货币中介提供的信贷及企业合并、收购的短期融资。［来源 `unsd-cpc3-nonbank-credit`、`faze-bridge-agreement-2022`、`rily-fy2022-form10k`］

在历史案例中，2022 年 3 月 10 日签署的《过桥贷款协议》和公开提交的首笔定期本票将 FaZe Clan Inc. 列为借款方，将 B. Riley Principal Commercial Capital, LLC 列为放款方或初始持票方。公开本票附件的签名栏为空。同日披露的 Form 8-K 指明首笔放款以该本票为凭证。合并登记文件将发起方关联机构直接提供的贷款与已公布合并待交割期间的流动性需求关联，区分该贷款、发起方持股及 B. Riley Securities 的顾问和配售服务，并说明首笔贷款款项截至 3 月 10 日已形成未偿本金。放款方集团的 2022 财年 Form 10-K 介绍直接信贷业务，披露 3 月 9 日向 FaZe 放款、4 月 25 日另行放款，并区分信贷、证券及收费业务。借款方 2022 财年 Form 10-K 使用 B. Riley Commercial Capital, LLC 的名称，并确认 3 月实际收到首笔放款、4 月另获第二笔放款、7 月 19 日合并交割时全部偿还。保留各法律文件和披露中的机构名称与日期。前景数据须依据原始记录核实法定主体、资金划出与到账的价值日，以及该交易的核对状态。［来源 `faze-bridge-agreement-2022`、`faze-first-bridge-note-2022`、`brpm-initial-bridge-form8k`、`brpm-faze-merger-april-2022`、`brpm-faze-merger-june-2022`、`rily-fy2022-form10k`、`faze-fy2022-form10k`］

第二笔及后续放款、替代票据、还清贷款和后续贷后管理均在首笔放款服务范围之外。排除常规银行定期经营贷款（71151）、未放款的承诺及担保、仅安排融资或银团融资、独立债务证券发行和交易、发起方或 PIPE 股权认购、合并顾问和交割执行，以及借款方经营或款项用途。仅有签署的本票或公布的交易不足以证明已取得可用资金。合并的后续结果与首笔放款交付状态分别记录。［来源 `unsd-cpc3-nonbank-credit`、`faze-first-bridge-note-2022`、`brpm-faze-merger-june-2022`、`faze-fy2022-form10k`］

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-business-credit-services |
| classification_refs | CPC 3.0 71159，较窄范围 |
| covered_products | 一家不吸收存款的原始放款方为一项指定待交割企业合并，向一家企业借款人完成首笔现金过桥放款并核对 |
| excluded_products | 银行商业贷款、未提款额度和担保款项、银团或仅安排融资的服务、后续放款和还款、独立票据及二级交易、发起方和 PIPE 股权、合并顾问服务、抵押资产和收款方经营 |
| representative_product | 就一项待交割交易，在单一非银行放款方的过桥合同下实际收取并核对的首笔放款 |
| production_route | 建立交易专属授信档案 → 记录授信审查和审批 → 签署首笔放款文件 → 授权并划款 → 核实借款方收款和首次核对 |
| market_state | 借款方实际取得可用的首笔放款，且首次划款和收款记录已核对 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为一项指定且待交割的企业合并交付一笔非银行现金过桥首笔放款 |
| How much | 每一合格的借款方、原始放款方、授信合同与待交割合并组合键对应一次已收款并核对的首笔放款 |
| How well | 分别记录法定主体角色、不吸收存款的放款渠道、用途、实际划款和借款方收款，并核对同一笔首笔放款的双方记录。记录影响交付的更正。 |
| How long or cycle | 自有记录的交易专属过桥授信发起至首次确认并核对借款方收款。声明日期、时区及不早于首次核对的截止时点。过桥贷款期限及合并后续结果仅作背景记录。 |
| reference_flow_link | `initial_bridge_advance` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已收款并核对的非银行首笔过桥放款 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 化名化合同与首笔放款组合键; 已识别的待交割合并及过桥目的; 借款方和原始放款方角色及法定主体身份; 非货币中介渠道证据; 直接支持方和划款代理; 合同及首笔放款审批标识; 放款及借款方收款日期; 首次核对状态及截止时点; 运营地点及供应商覆盖 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_initial_advance` | initial_bridge_advance | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 通过 cp_advance 对借款方已确认收款且已完成双方首次核对的首笔放款计一次。同一经济放款的多条账簿分录、支付指令、修订文件或更正划款只形成一项产出。未提款、未核对、全额冲销或后续放款均不计数。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 一项已识别且待交割的企业合并，以及有记录的专属过桥贷款申请或委托 |
| starting_condition_role | foreground_start |
| product_classification_scope | 由不吸收存款的原始放款方为一项指定待交割企业合并办理初始授信、实际首笔现金放款和首次核对 |
| recursive_input_rule | 归属可分离的放款方工作，链接重要且独立的受托服务一次。放款方、借款方及划款代理对同一笔款项的记录共同表征一项产出。融资服务本身不得作为递归输入。 |
| upstream_dataset_requirement | 按单位、技术、时间、地点和覆盖范围匹配实际用电、设备生产、托管工作空间及任何重要供应商过程或实体交换流。合并清单前核对嵌套覆盖范围。 |
| disclosure | 声明角色、关联关系及法定身份依据，授信和划款边界、授信发起日期、划款及收款价值日、截止时点、返工、供应商覆盖及排除项。声明清单止于首笔放款交付。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_credit_file` | bridge_origination | 仅计入归属于首笔放款的活动及共同授信工作的可归属份额。涵盖交易专属授信审核、授信合同、首笔放款授权和文件工作，以及借款方和外部服务方为放款实施的增量活动。排除一般合并尽职调查、谈判、发行人行政活动及所质押或融资的资产本身。 | `faze-bridge-agreement-2022` `faze-first-bridge-note-2022` `brpm-faze-merger-june-2022` `ghgp-product-standard` |
| `boundary_advance` | bridge_origination | 纳入使借款方实际取得可用资金的划款活动，以及原始放款记录与借款方收款的核对。计入首次核对之前的可归属更正和返工。未解决的放款及已冲销的划款不计产出。排除后续放款、再融资、转换、贷后管理、偿还、抵押物相关运营、资金使用及合并主体的交割和运营。 | `faze-bridge-agreement-2022` `faze-fy2022-form10k` `rily-fy2022-form10k` |
| `boundary_resources` | bridge_origination | 筛查放款方及可归属参与方的实际场所、终端设备、外包处理和存储、能源、纸张、出行、废物流及直接排放。重要且有证据的流按供应商系统边界逐项列为单独交换流。借出现金、利息、收费、担保所涉金额和股权认购均为财务记录，不形成实物交换流量。 | `ghgp-product-standard` `itu-ict-lca-2024` `brpm-faze-merger-june-2022` `rily-fy2022-form10k` |

## 6. 过程清单结构

从授信发起到首笔放款核对，按活动及参与者记录可归属工作。只匹配与首笔放款相关的支持活动，包括共同授信准备的可归属份额。按实际发生情况筛查独立提供的划款处理、评估或专业服务、各类供电、场所能源、设备制造及报废、相关运输及其他耗材、废物流和基本流。若重要供应商活动缺失，则清单仍不完整，直至取得活动证据或有充分理由排除。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| bridge_origination | 发起并核对首笔过桥放款 | required | 一笔非银行直接首笔放款到达借款方，首次划款和收款记录按同一合同及待交割合并核对 | foreground_production | 每声明的参考流 |

### 过程：发起并核对首笔过桥放款（`bridge_origination`）

#### 输入

##### 产品流

###### 运营用电（`bridge_office_electricity`）

用于涵盖员工工作和自行运营系统可归属且所链接供应商清单未覆盖的用电。地区或技术不同时分别记录独立计量或独立供应的电力。

- 选定流：电网供电
- 流属性/单位：能量 / kWh
- 数量规则：按 cp_electricity 取得可归属的计量或计算电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity`
- 来源：`ghgp-product-standard` `itu-ict-lca-2024`

###### 笔记本电脑制造份额（`bridge_laptop`）

用于涵盖工作中实际使用的笔记本电脑。使用仅涵盖制造的清单，并单独计入电力供应，已有其他供应商清单明确覆盖时除外。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：按 cp_laptop 取得可归属的制造份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_laptop`
- 来源：`ghgp-product-standard` `itu-ict-lca-2024`

###### 托管授信文件工作空间（`bridge_hosting`）

在外部供应商托管授信文件工作空间且有按工作空间月计的服务清单时使用。适用时匹配并独立记录其他实测组成部分及供应商单位。其他交易资料空间仅在有记录的用量中可分离出本合同份额时纳入。

- 选定流：托管授信文件工作空间服务
- 流属性/单位：工作空间服务时间 / workspace-month
- 数量规则：按 cp_hosting 取得可归属的工作空间服务时间。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_hosting`
- 来源：`ghgp-product-standard` `itu-ict-lca-2024`

###### 办公复印纸（`bridge_copy_paper`）

用于纳入活动实际消耗已识别等级的复印纸。不同等级供应需要独立清单时分别记录，并核对采购记录及直接用量的重叠。

- 选定流：办公复印纸
- 流属性/单位：质量 / kg
- 数量规则：按 cp_paper 取得可归属的纸张质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_paper`
- 来源：`ghgp-product-standard`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 已收款并核对的首笔过桥放款（`initial_bridge_advance`）

核实授信合同及首笔放款、放款方实际出资划款、借款方收到可用资金及首次核对完成。使用研究交易的同期匹配记录。

- 选定流：已收款并核对的非银行首笔过桥放款
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_advance`
- 来源：`faze-bridge-agreement-2022` `faze-first-bridge-note-2022` `faze-fy2022-form10k` `rily-fy2022-form10k`

##### 废物流

###### 废弃办公复印纸（`bridge_waste_paper`）

仅用于涵盖活动实际废弃并收集的办公复印纸。匹配实际销毁、分类或处理路径。首笔贷款初始档案中保留的文件不进入实测废物流。

- 选定流：废办公复印纸
- 流属性/单位：质量 / kg
- 数量规则：按 cp_waste_paper 取得可归属的收集废纸质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste_paper`
- 来源：`ghgp-product-standard`

##### 基本流

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `separate_parties_and_draws` | bridge_origination | 按合同、放款、参与方和阶段归属直接用量。只有记录可识别工作及其受益对象时，才在首笔放款与其他工作间细分共同授信活动。即使主体具有关联关系，也应分别识别授信、发起方、顾问、合并、划款代理及后续贷后管理职责。唯一计数产出为已验收的首笔放款。 | `brpm-faze-merger-june-2022` `rily-fy2022-form10k` `ghgp-product-standard` |
| `allocate_shared_resources` | bridge_origination | 采用有记录且能反映相同场所或系统和期间内实测资源用量的驱动量。仅在人员占用或设备活动能表征实际资源用量时采用人员工时或工作站使用时间。共享托管按供应商实测负载归属。与相应总量核对，并预先排除转包方或嵌套电表造成的重叠。实物资源不得采用本金、收费、利息、交易金额或未偿还天数分配。 | `ghgp-product-standard` `itu-ict-lca-2024` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_advance | bridge_origination | initial_bridge_advance | 受限的已签署授信和首笔放款记录、划款、收款及账簿核对凭据 | 唯一合同和首笔放款组合键、特定合并、原始放款方及借款方角色、法定主体状态凭据、已签署文件、批准与生效日期、划款与资金可用日期、币种与金额、划款状态、账簿、更正及截止时点 | 核实放款方身份及放款能力，将已签署文件和实际首笔放款授权与放款方划款、借款方收到可用资金及首次核对相联系。发生扣减或清算差异时核对总额、净额及发生时间。分别记录状态日期，并采用共同截止时点。 | Item(s) | 每笔首放及相关更正 | 从本合同专属工作开始到首次核对和截止时点 | 放款方、借款方及范围内的划款服务 | 每声明的参考流 | 受限的划收款匹配记录、角色及用途记录、有据的核对状态以及后续放款独立处理 |
| cp_electricity | bridge_origination | bridge_office_electricity | 场所或终端电表、活动记录及供应商清单 | 地点、期间、供电方式、直接或共享实测电量、适用时的实测功率及运行时间、场所和活动边界、匹配的驱动量及合计、供应商覆盖重叠 | 将 kWh 追溯到实际场所及终端。只有实测功率和运行时长时，按各对应功率状态乘有记录的用时并求和。区分嵌套电表，共享用电仅在有证据的情况下按相关时间记录归属。 | kWh | 各计量和活动期间 | 涵盖的初始授信及核对 | 放款方及增量支持活动场所 | 每声明的参考流 | 电表实测或功率状态记录、有记录的时间及核对后的覆盖范围 |
| cp_laptop | bridge_origination | bridge_laptop | 设备登记、阶段日志及制造清单 | 实际型号、工作地点、可归属及总工作时长、有记录的寿命期用量依据、构成范围和供应商重叠 | 将实际设备与仅涵盖制造的清单匹配，按等效寿命期使用份额归属。其他设备分别跟踪。 | Item(s) | 每项设备及使用期间 | 首次核对前所涵盖的实际设备使用 | 参与方工作场所 | 每声明的参考流 | 有记录的设备、实际用量、寿命期依据及匹配的制造清单 |
| cp_hosting | bridge_origination | bridge_hosting | 供应商服务清单及工作空间活动记录 | 工作空间、地区、供应商期间和单位、实测的覆盖及总负载、处理、存储、能耗及网络的覆盖范围 | 将所供工作空间清单及活动与实际交付的系统及期间相匹配，然后只分配有记录的涵盖活动。交叉核对托管、专业服务和网络清单的重叠。 | workspace-month | 每个供应商统计期间 | 首次核对前可归属供应商用量 | 供应商地点和托管环境 | 每声明的参考流 | 可测的涵盖负载、已核对总量和供应商范围 |
| cp_paper | bridge_origination | bridge_copy_paper | 纸张出入库或领用、活动记录及供应商规格 | 定量、张数和单张面积或实测质量、等级、阶段、领用期间、与其他用途核对记录 | 称量归属于该工作的用纸，单位 kg。也可用有证据的张数乘面积和定量后换算成 kg。以核对后的实际用量归属共享领用量。 | kg | 每次领用或计量 | 首次核对前涵盖活动的用纸消耗 | 使用纸张的活动地点 | 每声明的参考流 | 称重记录或经核实的张数与规格，以及归属凭据 |
| cp_waste_paper | bridge_origination | bridge_waste_paper | 废物称重或处置联单及活动记录 | 废物等级、实测质量、来源、收集期间、去向、共享批次及归属 | 单独称量可归属的废弃纸张，或核对共享废纸批次的实测份额。追溯实际处理的覆盖范围。 | kg | 每个处置批次 | 涵盖活动产生的废物 | 收集点及处理路径 | 每声明的参考流 | 实测废物质量、来源及处理凭据 |

### 计算规则

| rule_id | applies_to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `verify_received_draw` | initial_bridge_advance | 原始出资、借款方收款和保留放款已核对并核实后，每个唯一首笔放款组合键计一次。匹配生效日、价值日、入账日及核对日，允许日期不同。失败或更正的划款分别记录工作量，核实交付后才核对为一笔合格放款。 | cp_advance | 合格首笔放款正计数，单位 Item(s) | `faze-bridge-agreement-2022` `faze-fy2022-form10k` `rily-fy2022-form10k` |
| `attribute_quantities` | bridge_office_electricity, bridge_laptop, bridge_hosting, bridge_copy_paper, bridge_waste_paper | 对各资源及期间，将直接记录的量与无重叠共享资源总量乘经核对的覆盖驱动份额相加。共享活动分母须为正。设备用有记录的寿命期份额，托管用供应商特定负载。 | cp_electricity、cp_laptop、cp_hosting、cp_paper、cp_waste_paper、覆盖驱动量与总量 | 每项独立交换流的归属用量 | `ghgp-product-standard` `itu-ict-lca-2024` |
| `normalize_advances` | 所有清单行 | 单笔放款使用该已核实放款的归属量。对声明的可比群组，按交换流汇总可归属用量并除以符合条件且去重的首笔放款正计数。为该群组服务且在范围内有记录的失败尝试或相关返工只计一次，并披露处理方式。 | cp_advance、归属用量及可比群组覆盖 | 每声明的参考流的用量 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_parties` | initial_bridge_advance | 根据源记录关联借款方、原始不吸收存款的放款方、合并及授信合同。来源表述不同时，保留各自主体名称写法及日期角色。计数前据原始文件解决冲突。限制访问敏感账户和交易细节。 | cp_advance、法律文件和受限的账簿及收款证据索引 |
| `quality_activity` | 所有清单行 | 将显著活动、系统边界、期间及地区与原始记录和供应商数据匹配。核实分母并去除重复的共享活动。区分已核实未发生、证据缺失和有依据的排除。 | 场所、设备、供应商、阶段和处置记录，以及核对后的活动份额 |
| `quality_comparability` | bridge_origination | 仅比较首笔放款边界、授信审查与划款工作量、交付地点、覆盖的参与方、更正处理及供应商范围相当的服务。群组结果须披露共享活动与数据覆盖的差异或限制。 | 活动和职责记录、范围、日期和声明的排除项 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_route` | bridge_origination | 要求有记录的待交割企业合并、企业借款方和一家以原始授信主体身份提供首笔放款且不吸收存款的放款方。拒绝常规银行放款、应收债权交易和独立股权、顾问、担保或安排业务作为贷款产出。 | `unsd-cpc3-nonbank-credit` `faze-bridge-agreement-2022` `brpm-faze-merger-june-2022` |
| `validate_completion` | initial_bridge_advance | 首笔放款验收产出须恰为 1 Item(s)，并有相互印证的授权、放款方实际划款、借款方收取可用资金及首次核对凭据。仅宣布或承诺融资、未解决或已撤销的划款、重复分录、后续放款或还款均不得作为首笔放款产出。 | `faze-first-bridge-note-2022` `faze-fy2022-form10k` `rily-fy2022-form10k` |
| `validate_inventory` | 所有清单行 | 要求各参与方及供应商系统的实物单位一致且有活动凭据。不得重复纳入表计、已计的外购服务或已覆盖的基础设施。披露省略项、未核实用量与分配限制。不得将存在重大缺项的清单声明为完整。 | `ghgp-product-standard` `itu-ict-lca-2024` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 待交割企业合并的非银行首笔过桥放款部分生命周期清单 |
| downstream_use | background_dataset |
| allowed_use | 在放款主体、发起及结清范围匹配时，建模可比待交割企业合并实际交付的首笔过桥融资服务 |
| excluded_use | 银行或银团贷款、其他放款和贷后管理、合并或发起方服务、证券交易、组合及投融资排放、收款方经营或金融产品建议 |
| required_metadata | 参考流限定信息、放款和主体角色凭据、声明的开始、划款与收款日期及截止时点、活动与供应商覆盖范围、分配和不确定性 |
| required_quality_disclosure | 可归属活动、参与方和供应商边界、更正和群组覆盖范围的限制、实物缺口及影响比较的假设 |
| update_trigger | 原始放款方角色、授信或划款流程、其他方支持活动、分配或重要能源与供应商覆盖的变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-nonbank-credit | official_guidance | 联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，第 383–384 页，子类 71151 和 71159。 https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=384 | 商业用途贷款服务和非货币中介提供的商业信贷，包括企业合并的短期融资。 |
| faze-bridge-agreement-2022 | literature | 2022 年 3 月 10 日签署的《过桥贷款协议》，附件 10.1，序言、第 1.1–1.2、2.1 节及签署页。 https://www.sec.gov/Archives/edgar/data/1839360/000121390022011636/ea156685ex10-1_briley150.htm | 原始直接放款及借款角色，首笔放款和有条件后续放款的独立性，以及原始放款条件。 |
| faze-first-bridge-note-2022 | literature | 公开提交的 2022 年 3 月 10 日首笔《定期本票》，附件 10.2，开篇及签名栏。 https://www.sec.gov/Archives/edgar/data/1839360/000121390022011636/ea156685ex10-2_briley150.htm | 首笔票据列明日期、出票方及持票方并引用已签署协议。公开副本的签名栏为空。 |
| brpm-initial-bridge-form8k | literature | B. Riley Principal 150 Merger Corp.，2022 年 3 月 10 日 Form 8-K，第 8.01 项的过桥贷款协议一节。 https://www.sec.gov/Archives/edgar/data/1839360/000121390022011636/ea156685-8k425_briley150.htm | 披露协议并说明首笔放款以附件 10.2 的本票为凭证。 |
| brpm-faze-merger-april-2022 | literature | B. Riley Principal 150 Merger Corp.，Form S-4/A 第 2 号修订，提交号 0001213900-22-022103，企业合并提案中的合并背景。 https://www.sec.gov/Archives/edgar/data/1839360/000121390022022103/fs42022a2_brileyprinc.htm | 与延期交割相关的流动性用途、截至 3 月 10 日的首笔未偿贷款和 4 月单独提款通知。 |
| brpm-faze-merger-june-2022 | literature | B. Riley Principal 150 Merger Corp.，Form S-4/A 第 6 号修订，提交号 0001213900-22-033697，企业合并提案及 BRPM 董事和高管在企业合并中的利益。 https://www.sec.gov/Archives/edgar/data/1839360/000121390022033697/fs42022a6_briley150.htm | 放款关联机构的名称，发起方及 B. Riley Securities 的独立角色，以及相关过桥贷款及另行投资活动。 |
| faze-fy2022-form10k | literature | FaZe Holdings 2022 财年 Form 10-K，第 7 项债务中 2022 B. Riley 定期贷款一节及附注 1 和 8，含第 F-22 页定期贷款。 https://www.sec.gov/Archives/edgar/data/1839360/000121390023027160/f10k2022_fazeholdingsinc.htm | 借款方实际收到 3 月首笔放款、4 月单独放款及 7 月 19 日交割时的还款。保留原文放款方名称。 |
| rily-fy2022-form10k | literature | B. Riley Financial 2022 财年 Form 10-K，第 1 项资本市场及附注 23 第 154 页 FaZe Clan 段落。 https://www.sec.gov/Archives/edgar/data/1464790/000162828023008179/rily-20221231.htm | 合并集团直接放款背景、3 月 9 日与 4 月 25 日实际放款披露、7 月还款及独立的股票、承销与顾问活动。未提供双方划款记录。 |
| ghgp-product-standard | standard | 世界资源研究所与世界可持续发展工商理事会，《产品生命周期核算及报告标准》，第 6–9 章。 https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 功能单位、边界和数据采集，以及按过程细分与实物关系分配。未提供过桥融资因子或用量。 |
| itu-ict-lca-2024 | standard | ITU-T L.1410（2024 年 11 月），第一部分第 7 节及附录 E。 https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 信息通信技术设备、运营用电、共享基础设施和服务输入的边界及清单。未提供案例特定因子或用量。 |
