---
pcr_id: pcr.business-and-production-services.support-services.credit-reporting-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 境内注册公司的时点信用报告服务

## 1. 范围与适用性

本规则适用于独立报告提供方向获授权的采购接收方供应的一份时点企业信用报告。报告对应接收方境内市场的一家依法注册成立的公司。提供方根据有偿报告订单或涵盖该报告的有偿订阅供应可识别的版本。以接收方的收件记录和提供方的签发记录共同证明交付。仅记录本项核算所需的可归属环境资源及最少的去标识化元数据。

多塞特和威尔特郡消防救援局在 FOI 26-02 中说明实际使用 Creditsafe Business Solutions Limited 的 Premier V4 UK 企业报告及独立的 Bespoke Monitoring 监测功能。答复记录另一项独立的身份核验产品 KYC Protect 的使用情况为未使用。该机构公开的 2024、2025 和 2026 年 8 月支出记录均列有同一供应方的订阅条目，佐证双方的有偿商业关系。报告功能的费用划分、确切报告数量及各个验收版本仍需独立证据。沃金厄姆区议会在另一项采购中记载了其于 2024 年审阅一项 Creditsafe 企业信用核查，证实实际使用，具体报告文件与条款仍需另行核实。Creditsafe 的供应商说明区分查看时点报告、已保存版本、使用记录及其他订阅功能。南部大学采购联盟说明按上年实际用量确定的收费安排，并区分报告下载、重复访问和监测。

CPC 3.0 子类 85911 涵盖信用报告服务，包括企业信用报告。本规则限于实际交付的境内注册公司单份时点报告。持续监测、后台提醒、身份核验或了解客户产品、原始数据销售、通用软件访问、金融建议、信贷及 85912 所列收账服务各有独立产出。接收方后续工作及结果处于报告供应方清单之外。

## 2. 产品类别标识

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.credit-reporting-services |
| classification_refs | CPC 3.0 85911 信用报告服务，适用范围较窄 |
| covered_products | 独立供应且由获授权的采购接收方收到的一份境内注册公司时点信用报告 |
| excluded_products | 个人信用报告、监测、身份核验、原始数据产品、单独提供的软件访问、收账、信贷及金融建议 |
| representative_product | 报告提供方签发并由接收方收到的一份独立企业报告，具有有偿订单或适用的订阅凭据 |
| production_route | 确认合格报告订单和付费涵盖范围、编制及签发版本、供应并核对实际收件 |
| market_state | 已签发并收到的报告，版本、收费依据和行政验收均可追溯 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 向一位获授权的采购接收方供应一家境内注册公司的一份可识别时点信用报告 |
| How much | 一份独立且已收到的时点报告，依据有偿报告订单或有证据覆盖的有偿订阅 |
| How well | 将符合条件的公司范围、报告日期和版本、签发行政审批、付费途径及实际收到凭据核对至同一服务记录 |
| How long or cycle | 从获授权报告的首项可归属工作至声明记录截止点内的收件及核对。单独声明报告基准时点。 |
| reference_flow_link | `received_company_report` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已收到的境内企业时点信用报告服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 去标识化的案例标识及境内管辖区; 注册公司范围及获授权采购接收方角色; 独立报告提供方角色; 有偿报告订单或适用的订阅证据; 报告基准时点及唯一版本; 行政审批和收件证据; 截至声明截止点的更正及重复状态; 提供方和外购资源范围及重大缺口 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_report` | received_company_report | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 每个获授权案例及验收快照计一份报告。重复访问、复制件、格式变更、重新发送、勘误和行政日期变动不增加计数。 |
| `measure_energy` | preparation_electricity, delivery_electricity | 能量 | kWh | 将实测电量或实测负荷乘匹配记录时长所得电量，与实际报告作业、供应范围及资源期间匹配。 |
| `measure_compute` | hosted_compute | 服务时长 | h | 在匹配的服务和容量分类下记录实际外购实例小时数。使用相同基准的兼容上游清单，将计算小时与报告产出计数单列。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 获授权的境内注册公司时点报告请求，具有负责的报告提供方、采购接收方和适用的有偿范围 |
| starting_condition_role | foreground_start |
| product_classification_scope | 可归属的报告编制和签发、供应、收件核对，以及声明范围内的更正 |
| recursive_input_rule | 每个有明确边界的外购组成部分只关联一次。后台功能和外购投入各有自身范围，不以完整交付的企业报告替代。 |
| upstream_dataset_requirement | 将实际报告工作量与供应期间、区域、物理单位和资源边界匹配。识别已由外购投入承担的用电、设备和数据作业。 |
| disclosure | 披露去标识化的收件和计数依据、供应边界、报告期间及截止点、可归属资源覆盖、分配及重大缺口。公开清单仅包含环境证据及汇总元数据。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_report` | prepare_report | 纳入所声明公司时点报告专属的编制和行政签发工作。单列持续监测、身份类产品以及作为独立产出销售的数据或软件。仅在实际工作归属于报告供应时纳入相应数据投入处理。 | `unsd-cpc3-85911` `dwfrs-foi-26-02` `creditsafe-gcloud-reporting` |
| `boundary_paid_scope` | prepare_report 和 supply_report | 核实报告服务属于适用的有偿订单或有偿订阅。核算组合服务中实属报告的份额，即使合并计费也须单列无关功能。 | `dwfrs-foi-26-02` `dwfrs-subscription-ledgers` `supc-usage-2025` |
| `boundary_delivery` | supply_report | 纳入供应方签发、交付、收件核对及范围内的更正工作。将收件和版本审批作为行政证据记载。单列接收方后续使用和独立供应的其他工作。 | `wokingham-foi-20510` `creditsafe-gcloud-reporting` `ghgp-product-standard` |
| `boundary_information` | 全过程 | 使用去标识化的案例及版本索引。公开清单包含覆盖信息及环境汇总值，省略报告内容和决策数据。 | `ghgp-product-standard` |

## 6. 过程清单结构

清单卡片未列的重大交换，按实际供应服务、可归属数据交付、托管或存储组成部分、数据传输、资本设备、场所公用资源或废物处理分别记录。使用兼容的物理基准，核对已承担相关负荷的上游数据。订阅费和按使用量收费可以佐证有偿途径，不能证实实物交换量或单份报告的数量。

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare_report | 编制符合条件的企业报告 | required | 存在获授权的有偿报告及可归属的工作和供应投入 | 编制合格的日期明确的报告文档并确认签发范围 | 每 received_company_report |
| supply_report | 供应并核对收件 | required | 从签发审批至有记录的供应、收件和符合条件的更正 | 核实并计量独立获授权的时点报告 | received_company_report |

### 过程：编制符合条件的企业报告（`prepare_report`）

#### 输入

##### 产品流

###### 报告编制用电（`preparation_electricity`）

记录提供方设备或场所中可归属于报告编制的用电。与独立供应的托管和交付相关用电相核对。

- 选定流：报告编制场址接收的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：按 cp_prepare_power 使用可归属的表计用电或实测运行负荷乘匹配记录时长所得电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_prepare_power`
- 来源：`ghgp-product-standard`

###### 外购报告编制计算服务（`hosted_compute`）

纳入重大外购虚拟计算，并使用与实际供应容量分类一致的服务清单。核实关联清单是否已纳入用电、设备及其他供应方资源。

- 选定流：用于报告编制的外购虚拟计算服务
- 流属性/单位：服务时长 / h
- 数量规则：按 cp_compute 使用相匹配的供应方服务分类和范围中可归属的实际计算实例小时数。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_compute`
- 来源：`ghgp-product-standard`

### 过程：供应并核对收件（`supply_report`）

#### 输入

##### 产品流

###### 签发及交付用电（`delivery_electricity`）

纳入可单独归属于签发、履约记录及收件核对的提供方用电。与编制用电分列前核对共用设备和电表。

- 选定流：报告履约场址接收的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：按 cp_supply_power 使用可归属的表计用电或实测负荷乘匹配记录时长所得电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supply_power`
- 来源：`ghgp-product-standard`

#### 输出

##### 产品流

###### 已收到的企业时点信用报告（`received_company_report`）

仅记录有凭据证实按有偿途径实际收到的一份获授权时点报告。保留已验收版本和相匹配收件记录的去标识化索引。

- 选定流：已收到的境内企业时点信用报告服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_receipt`
- 来源：`unsd-cpc3-85911` `wokingham-foi-20510` `creditsafe-gcloud-reporting`

## 7. 分配与联产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_subdivide` | 报告和组合服务 | 首先归属专用工作。将报告编制和交付与监测、软件及其他产出细分，再核对相关供应方清单。多项功能共用一份合同时仍按物理依据归属。 | `dwfrs-foi-26-02` `creditsafe-gcloud-reporting` `ghgp-product-standard` |
| `allocate_common` | 共用数据及计算资源 | 使用可记录的因果份额在实测资源全部兼容实际用途间分配不可拆分的资源，例如使用匹配的可比服务实例工作时长。核实正分母，核对已归属及剩余用量，并披露重大不确定性。费用及计费检索次数不用于计量资源。 | `supc-usage-2025` `ghgp-product-standard` |
| `allocate_versions` | 更正及复用 | 将可归属的实际更正或重复交付工作归入原始范围。同一已编制报告为不同有授权的接收订单服务时，依据实际用途只分配一次共用编制工作，分别归属专用签发工作。同一接收方再次查看未变更的时点报告不增加产出。 | `creditsafe-gcloud-reporting` `supc-usage-2025` `ghgp-product-standard` |

## 8. 前景数据采集、计算与质量规则

用去标识化索引匹配获授权接收方、公司、报告范围、基准时点及版本。截至声明截止点，将更正链核对至一份已验收版本。仅有证据表明新时点报告获独立授权供应且实际收到时，才单独计数。仅有续订、报告期结转或格式变化时不增加报告。同一接收方跨报告期重复查看同一版本不增加产出。代表性案例组须在起始时界定符合条件的请求并逐个核对至截止点。保留已确认未交付请求的可归属工作，将其产出计零并披露。未核实收件的案例维持待定，未结项或未核实案例组不得用于代表性归一化。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_prepare_power | prepare_report | preparation_electricity | 提供方计量及工作量记录 | 资源索引、表计电量或实测负荷及匹配时长、可归属编制范围、共用及外购覆盖 | 将提供方用电与可归属工作量匹配，并核对共用与上游负荷覆盖 | kWh | 每个资源报告期 | 实际编制资源期间 | 提供方供电区域 | 每声明的参考流 | 表计或实测负荷记录、匹配的工作量以及物理分配凭据 |
| cp_compute | prepare_report | hosted_compute | 外购工作量及供应边界记录 | 供应范围、兼容容量分类、可归属运行时间、期间、已涵盖资源 | 将供应方记录与声明工作量核对，只关联采用相同服务单位和容量基准的清单 | h | 每个适用供应期 | 实际外购计算期间 | 供应区域及资源边界 | 每声明的参考流 | 供应方活动证据及兼容供应清单 |
| cp_supply_power | supply_report | delivery_electricity | 计量及履约工作记录 | 可归属签发和收件工作、资源计量期间、表计用电或实测负荷及匹配时长、重叠 | 归属实际电量，将电表及供应覆盖与编制活动核对 | kWh | 每个适用计量期 | 实际签发、交付及结项工作 | 提供方供电区域 | 每声明的参考流 | 表计或实测负荷和范围独立的证据 |
| cp_receipt | supply_report | received_company_report | 授权、合同、签发及收件登记 | 去标识化案例及报告索引、公司范围及市场、提供方和接收方角色、基准时点和版本、有偿覆盖索引、签发审批、交付和收件状态、更正关联 | 将适用的有偿覆盖与同一版本的实际签发和收到证据匹配。计数前核对替代、重复及未交付情形。 | Item(s) | 每项报告结项或有证据的更正 | 获授权请求至记录截止点 | 符合条件的境内市场及提供方边界 | 每声明的参考流 | 匹配的订单或适用订阅及可归属签发与收件证据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_received_reports` | received_company_report | 每个有偿途径证实的不同已验收报告范围及快照仅计 1 Item(s)。同一更正链只计一次，剔除重复查看及确认未交付的报告。 | cp_receipt 及匹配的范围、已审批版本和实际收件证据 | 符合条件的不同实收报告计数 | `creditsafe-gcloud-reporting` `supc-usage-2025` |
| `calculate_power` | preparation_electricity, delivery_electricity | 汇总可单独归属的表计 kWh，或以实测 kW 乘对应记录小时数。将实证因果份额用于不重叠的共用用电。 | cp_prepare_power、cp_supply_power 及物理分配证据 | 各交换及供电来源可归属的 kWh | `ghgp-product-standard` |
| `normalize_inventory` | 所有清单行 | 逐项用经核实的物理交换及供应范围总量除以同一案例或已结项案例组的不同实收报告正计数，只归一化一次。不同供应范围及不兼容的服务单位应分别处理。 | 核对后的实物数量及 cp_receipt 中的合格计数 | 每声明参考流的可归属交换量 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_eligibility` | received_company_report | 核实注册公司及境内范围、独立供应的报告、适用报酬及可追溯收件。仅依有偿订阅或使用总量不足以确认一份具体报告已交付。 | 匹配的授权、费用或覆盖凭据及 cp_receipt |
| `quality_version` | received_company_report | 记录已验收报告的基准时点及版本，核对更正链及跨期重复使用。清单不纳入报告内容。 | 关联至已验收版本的行政签发和收件记录 |
| `quality_resources` | 所有清单行 | 核实物理范围、实际供应方边界、区域与期间、数量及所用共用分母。区分证实未发生和未解决的资源。 | 电表、提供方工作量及供应方活动证据和分配核对 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | prepare_report | 核实一方负责的报告提供方、符合条件的境内注册公司、获授权采购接收方以及涵盖的报告供应。单列持续监测、身份服务、数据或软件供应及收账。 | `unsd-cpc3-85911` `dwfrs-foi-26-02` `creditsafe-gcloud-reporting` |
| `validate_output` | received_company_report | 要求声明的 1 Item(s)，有行政签发证据，且有证据证实按有偿覆盖实际收到。核对重复、更正及确认未交付的请求。验收计数须与清单资源范围相匹配。 | `wokingham-foi-20510` `dwfrs-subscription-ledgers` `supc-usage-2025` |
| `validate_inventory` | 所有清单行 | 核实相容单位、资源记录、供应方范围和分配覆盖。披露未解决的重大数量和流标识，存在这些缺口时不得声称清单完整。 | `ghgp-product-standard` |
| `validate_disclosure` | 公开清单 | 核实发布数据由环境计量汇总、去标识化的收件与计数元数据及有记录的方法局限组成。 | `ghgp-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一份已收到的境内企业时点信用报告的环境清单 |
| downstream_use | background_dataset |
| allowed_use | 对公司范围、收件定义、有偿覆盖及资源边界相匹配的可比报告服务进行环境核算 |
| excluded_use | 个人信用报告、信用评估及决策支持、监测或身份服务、原始数据供应、软件访问及收账 |
| required_metadata | 去标识化参考流限定信息、报告收件及版本处理、适用有偿范围、清单汇总、提供方边界及分配证据 |
| required_quality_disclosure | 单案或已结项案例组基准、重大流标识和数量缺口、分配、供应重叠及代表性 |
| update_trigger | 适用范围、报告或版本定义、付费覆盖、提供方边界或可归属资源基准变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85911 | 官方指南（`official_guidance`） | 联合国统计司，《CPC 3.0 解释说明》，2025 年 6 月 30 日版，第 457 至 458 页，85911 和 85912 子类。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=457 | 企业信用报告范围及独立的收账活动 |
| dwfrs-foi-26-02 | 文献（`literature`） | 多塞特和威尔特郡消防救援局，FOI 26-02，2026 年 1 月 28 日，第 1 至 2 页的第 1 和 2 问。https://www.dwfire.org.uk/wp-content/uploads/2026/02/FOI-26-02-Use-of-Business-Intelligence-Credit-Reference-and-Company-Data-Products.pdf | 同一购买方账户下的实际供应方、企业报告使用及区分的服务 |
| dwfrs-subscription-ledgers | 数据集（`dataset`） | 多塞特和威尔特郡消防救援局，2024、2025 和 2026 年 8 月支出工作簿，Payments over £500 (Gross) 工作表第 108 行（2024 年 8 月 1 日）、第 96 行（2025 年 8 月 7 日）及第 134 行（2026 年 8 月 6 日）。https://www.dwfire.org.uk/wp-content/uploads/2024/10/Invoices_over_500_August_2024.xlsx https://www.dwfire.org.uk/wp-content/uploads/2026/07/Invoices_over_500_August_2025.xlsx https://www.dwfire.org.uk/wp-content/uploads/2026/10/Invoices_over_500_August_2026.xlsx | 同一供应方的周期性订阅支付记录，无法确定单份报告的数量或费用 |
| wokingham-foi-20510 | 文献（`literature`） | 沃金厄姆区议会，FOI 20510，2025 年 10 月 17 日办结，第 3 问答复。https://www.wokingham.gov.uk/council-and-meetings/information-and-data-protection/council-and-meetings/information-and-data-protection/see-answers-previous-information-requests?id=10813&keywords=&month=0000-09-01&year=2025 | 另一购买方于 2024 年在采购中实际使用一项企业信用核查 |
| creditsafe-gcloud-reporting | 文献（`literature`） | Creditsafe Business Solutions Limited，英国数字市场服务 547521322603115，合同期末数据提取和合同期末流程两节。https://www.applytosupply.digitalmarketplace.service.gov.uk/g-cloud/services/547521322603115 | 时点报告、已保存版本、使用记录及分开的组合功能 |
| supc-usage-2025 | 文献（`literature`） | 南部大学采购联盟，2025 年 2 月 7 日会员通报，可用报告和分配、下载与点击两节。https://www.supc.ac.uk/introducing-quarterly-creditsafe-reports-for-supc-members/ | 按历史实际使用量计费的安排及报告、重复访问与监测的划分 |
| ghgp-product-standard | 标准（`standard`） | 世界资源研究所与世界可持续发展工商理事会，《产品生命周期核算与报告标准》，2011 年，第 7 至 9 章。https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 物理归属、供应方边界、数据收集及质量披露 |
