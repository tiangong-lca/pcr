---
pcr_id: pcr.business-and-production-services.support-services.intermediation-service-for-residential-care-activities
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 机构付费的辅助生活入住转介服务

## 1. 范围与适用性

本 PCR 适用于由家庭发起、机构付费且由独立中介提供的一次独立转介，该转介使拟入住者获准并实际入住美国独立运营的辅助生活机构。家庭与中介建立联系，中介有凭证地介绍双方。家庭与住宿照护机构各自办理申请和接收。机构提供住宿和照护，并按另有凭证的转介合同向中介支付报酬。在声明截止点，核对该次介绍与同一入住申请、实际入住以及已结清的正值净转介费后，方可计入产出。

A Place for Mom 于 2014 年 8 月 4 日发布的一则机构专属经核验家庭评价，记录了家属与转介服务的实际互动，并报告其后已实际入住评价对应的辅助生活机构。新泽西州现行机构登记载明机构类别及另行持证的运营方，可证明现行服务类别及运营主体。历史许可或所有情况需另行确认。中介现行方法说明另行描述了被转介人入住后由参与机构付费的路径，并解释评价核验针对评价者及其陈述。美国联邦贸易委员会 2017 年市场分析描述了实际运营的第三方机构付费模式，包括入住后的付款条件。2025 年另一场州立法听证记录了运营方对按需转介、机构付款以及转介用户与公开评价者之间区别的陈述。2014 年案例的参与情况、当时机构资格、实际转介归属、商业条款、费用结清及调整仍须由相互匹配的独立证据确认。各来源仅用于其适用时段和情境。

CPC 3.0 子类 85730 涵盖有偿促成客户与住宿照护供应方联系且中介自身不提供照护的活动。本 PCR 限于由机构付费、已完成的辅助生活入住转介。排除仅提供线索、广告、最终未入住的咨询、无偿公共转介、普通住宅租售、医疗预约和其他卫生服务中介，以及仅涉及非住宿照护或居家照护的转介。住宿、持续照护、机构运营、家庭活动及入住搬运不纳入转介清单。

## 2. 产品类别标识

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-service-for-residential-care-activities |
| classification_refs | CPC 3.0 85730 住宿照护活动中介服务，适用范围较窄 |
| covered_products | 由独立中介提供、由机构付费，并促成获准和实际入住独立辅助生活机构的一次转介 |
| excluded_products | 住宿和照护供给、普通房屋交易经纪、医疗预约中介、居家照护、单独线索销售、广告、无偿转介以及未完成入住的中间环节 |
| representative_product | 有匹配的家庭参与和介绍记录、独立入住凭证及经核对的机构付款的一次合格独立入住转介 |
| production_route | 记录应请求提供的转介和实际介绍，核实独立办理的申请、接收及入住，再核对机构支付的转介费和更正 |
| market_state | 已履行转介，入住经独立确认，并在声明截止点商业结清且净报酬为正 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为提出请求的家庭联系独立辅助生活机构，并在实际入住后结案一次有凭证的机构付费转介 |
| How much | 一次独立、已完成且合格的入住转介 |
| How well | 核对同一次业务中实际转介、独立机构接受入住及经核实的实际入住，以及机构支付并结清的正值净转介费 |
| How long or cycle | 从可归属的联系和介绍，经入住确认和费用核对，至声明的适用调整截止点 |
| reference_flow_link | `closed_admission_referral` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已结案的机构付费辅助生活入住转介 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 去标识化的转介编号和市场; 家庭请求与独立中介角色; 服务当时住宿照护机构的资格和独立性; 实际介绍及匹配的入住接收; 独立入住确认; 适用机构付费合同范围及已核实的正值净结算; 结案和调整截止点; 中介及外部供应方资源边界和重大缺口 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_referral` | closed_admission_referral | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 一个合格且核对完成的入住转介计为一。同一业务的介绍、申请、接收确认、入住和收费记录均不另计产出。照护天数、发票和重复线索记录不用于计量产出。 |
| `measure_electricity` | coordination_electricity, closeout_electricity | 能量 | kWh | 使用计量 kWh，或使用实测 kW 与实际匹配的运行时数，计量协调和结案所用资源。合并测量前应匹配设备、作业、时段及范围。 |
| `measure_hosting` | referral_compute | 服务时间 | h | 使用已核实供应方及可比容量类别内实际可归属的计算实例小时。照护或入住时长不用于计量平台资源。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 有记录的家庭转介请求，指向符合条件、独立运营的辅助生活机构 |
| starting_condition_role | foreground_start |
| product_classification_scope | 可归属的中介实际联系、介绍和行政跟进、个案及记录管理、入住确认、机构付费核对和更正 |
| recursive_input_rule | 每个实际采购的中介组成按凭证范围关联一次。将托管和已涵盖的其他供应方资源与前景资源核对。 |
| upstream_dataset_requirement | 匹配电力供应地区、供应方容量类别、作业时段、范围及物理量。记录重大重合及各独立供应功能。 |
| disclosure | 声明去标识化角色、服务时段及截止点、匹配和结算证据、供应方资源范围、分配及重大缺口。发布资料不含个人标识、地址、照护信息、交易金额或机构运营细节。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_roles` | coordinate_referral | 计入独立中介按家庭请求实际提供的介绍与转介协调。选择和接收决定、住宿、照护及机构资源归于各责任方。医疗预约、照护评估及普通住宅交易单列。 | `unsd-cpc3-85730` `nj-facility-register` `apfm-terms` |
| `boundary_coordination` | coordinate_referral | 计入实际介绍时可归属的接洽行政、沟通、数字个案记录及有凭证的第三方服务。单独刊登、广告或线索销售不符合条件。家庭和住宿照护机构运营单列。 | `apfm-2025-hearing` `apfm-terms` `ftc-2017-referral-market` `ghgp-product-standard` |
| `boundary_closeout` | reconcile_admission | 计入中介记录独立接收与实际入住状态、核对付款、保留必要商业记录及处理实际转介异常的工作。费用金额及退款仅用作凭证，不量化交换。住宿照护机构的运营和独立供应的金融清算单列。 | `apfm-methodology` `ftc-2017-referral-market` `ghgp-product-standard` |
| `boundary_attribution` | reconcile_admission | 要求记录关联同一次业务的家庭参与、实际介绍、机构接收及入住、合同归属和净结算。第一人称评价可支持实际接洽和入住，单独的经核验标记不能证明有偿转介的归属或付款。 | `apfm-baker-review` `apfm-methodology` `apfm-2025-hearing` |

## 6. 过程清单结构

对有实际观测用量和匹配物理量证据的其他重大中介交换逐项识别，包括可单独归属的通信、个案数据长期存储、资产服务、办公设施能耗和废物处理。记录实际供应范围并核对其他交换已涵盖的资源。人员工作与个案活动仅在与资源关联时用作因果物理工作量证据。住宿和照护不产生扣减项。家庭入住搬运以及住宿照护机构的场地、资产或运营均不归于中介。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| coordinate_referral | 协调家庭请求的辅助生活入住转介 | required | 从首次可归属的联系至有凭证的介绍和合格行政跟进 | 为请求转介的家庭与独立住宿照护机构建立联系 | 每 closed_admission_referral |
| reconcile_admission | 核对已入住转介和费用结清 | required | 直至独立入住凭证、佣金收取及在声明截止点处理完调整 | 核实最终状态并计量独立合格产出 | closed_admission_referral |

### 过程：协调家庭请求的辅助生活入住转介（`coordinate_referral`）

#### 输入

##### 产品流

###### 转介协调用电（`coordination_electricity`）

核算中介自营资源用于合格沟通、行政协调和个案记录处理的用电。核对共用负荷及采购覆盖范围。

- 选定流：输送至转介协调作业场所的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：使用 cp_coordination_power 中的可归属计量 kWh，或实测 kW 乘以匹配运行时数。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_coordination_power`
- 来源：`ghgp-product-standard`

###### 采购的转介个案计算服务（`referral_compute`）

有匹配的供应方记录时，核算可归属转介工作的实际采购计算服务。将已包含的用电、供应的设备和共用存储与其他已覆盖资源核对。

- 选定流：转介个案作业采购的虚拟计算服务
- 流属性/单位：服务时间 / h
- 数量规则：使用 cp_referral_compute 中容量类别、时段及供应方范围匹配的可归属实例小时。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_referral_compute`
- 来源：`ghgp-product-standard`

### 过程：核对已入住转介和费用结清（`reconcile_admission`）

#### 输入

##### 产品流

###### 转介结案用电（`closeout_electricity`）

计入中介办理行政入住确认、费用核对、电子凭证处理和更正工作可单独归属的用电。核对协调阶段已覆盖的共用及采购负荷。

- 选定流：输送至转介结案作业场所的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：使用 cp_closeout_power 中的可归属计量 kWh，或实测功率与匹配运行时数。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_closeout_power`
- 来源：`apfm-methodology` `ghgp-product-standard`

#### 输出

##### 产品流

###### 已结案的机构付费入住转介（`closed_admission_referral`）

对独立确认已获接收和实际入住的业务，须有中介实际履行、合同归属及正值净报酬结清凭证，方可计作一次独立转介。

- 选定流：已结案的机构付费辅助生活入住转介
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_closed_referral`
- 来源：`unsd-cpc3-85730` `apfm-terms` `apfm-methodology` `ftc-2017-referral-market`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct` | 中介专用资源 | 按实际供应方和服务细分。专用资源直接归属，采购范围仅核对计入一次。机构活动、广告、线索销售和非住宿中介单列。 | `apfm-terms` `ftc-2017-referral-market` `ghgp-product-standard` |
| `allocate_shared` | 共用办公、计算和个案资源 | 对不可细分的物理总量使用有记录的因果分配因子，例如实测共用计算量，或可比负荷下观测到的相关作业时间。分母覆盖资源全部相关用途且为正，并核对已归属量与剩余用量。租金、照护费用和转介费不得用于分配。 | `ghgp-product-standard` |
| `allocate_exceptions` | 重复介绍、调整及未成功业务 | 对关联同一入住的重复介绍及商业记录去重，更正或撤销归至原个案。在界定的已结案案例组保留适用范围内可比失败个案的实际资源用量，并计零产出。独立不合格服务的资源用量单列。 | `apfm-methodology` `ftc-2017-referral-market` `ghgp-product-standard` |

## 8. 前景数据采集、计算与质量规则

使用去标识化记录关联请求、实际介绍、独立机构接收与确认入住，以及合同和已结清费用。观察适用调整期并声明截止点。修订账单或部分撤销后，若同一入住及归属该中介的服务仍有证据，且最终已结清的净费用为正，可保留一个产出。经确认未入住、取消、无偿路径或完全撤销的计零。待定的归属或结算争议及未知状态单列为未解决。再次刊登或更正记录时保留版本沿革，同一基础业务仅计一次。进行代表性归一化时须结清声明的可比业务组，重大状态或物理资源仍未确定时暂缓结果。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_coordination_power | coordinate_referral | coordination_electricity | 电表和协调作业记录 | 资源范围、计量 kWh 或实测 kW 及匹配时数、功能工作量、供应方及共用负荷覆盖 | 将实测用量与实际转介行政活动核对并记录归属 | kWh | 每个适用资源时段 | 可归属的联系和介绍工作 | 中介自营用电供应地区 | 每参考流 | 电表或实测负荷、观测作业和分配记录 |
| cp_referral_compute | coordinate_referral | referral_compute | 供应方使用及覆盖记录 | 供应方范围、服务类别、可归属实例小时、已涵盖资产和电力 | 将观测工作量及上游清单与实际供应匹配并核对重合 | h | 每个供应方时段 | 合格转介的实际采购作业 | 供应方资源地区和边界 | 每参考流 | 实际资源用量及匹配的关联供应方清单 |
| cp_closeout_power | reconcile_admission | closeout_electricity | 电表及行政结案作业凭证 | 去标识化个案或案例组、计量 kWh 或实测 kW 及匹配时数、已核实结案工作量及重合 | 将经确认的中介处理及调整工作与计量匹配，剔除已计入的共用或采购范围 | kWh | 每个适用结案时段 | 至截止点实际行政结案 | 中介结案用电供应地区 | 每参考流 | 电表或实测负荷及范围明确的活动记录 |
| cp_closed_referral | reconcile_admission | closed_admission_referral | 匹配的转介、接收、入住及结算证据 | 去标识化个案编号、家庭请求及介绍、合格独立机构角色、相互关联的接收和确认入住、适用合同版本、付款方角色、正值费用结清状态、调整和截止点 | 用独立各方的凭证及有日期的结算记录核对同一次独立业务，核查归属并对修订去重 | Item(s) | 每次结案或有凭证的更正 | 从实际联系至声明的最终状态 | 美国境内符合条件的市场及独立供应方范围 | 每参考流 | 匹配介绍凭证、独立接收和入住确认及核对的费用记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_closed` | closed_admission_referral | 在截止点有凭证证明实际转介及合同归属、获准入住、独立入住确认及机构付费的正值净报酬已结清的，每次独立合格业务计 1 Item(s)。确认未入住或完全撤销的计零，未解决个案单列。 | cp_closed_referral 及关联的介绍、接收、入住和结算记录 | 独立合格且已结案的转介数 | `apfm-methodology` `apfm-2025-hearing` `ftc-2017-referral-market` |
| `calculate_power` | coordination_electricity, closeout_electricity | 加总可归属计量 kWh，或加总实测 kW 与匹配时数之积。汇总前按有记录的物理依据归属并剔除重合。 | cp_coordination_power、cp_closeout_power 及匹配的分配凭证 | 按阶段和供应划分的可归属 kWh | `ghgp-product-standard` |
| `normalize_inventory` | 全部清单行 | 对同一个案或案例组，将各核对后的物理交换总量除以对应的正值、去重合格结案转介数，仅归一化一次。分别核对不同资源与供应方范围。 | 已核实交换量及 cp_closed_referral 记录的计数 | 每个声明参考流的环境清单 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_roles` | coordinate_referral | 核实真实家庭请求、已证实的介绍、独立中介和机构角色及服务时期有证据的类别。 | 去标识化转介链及服务期内的角色和供应方凭证 |
| `quality_closeout` | closed_admission_referral | 核实独立接收及入住、归属合同、已实际结清的正值净费用及声明截止点的结案。不得单独依赖经核验的评价。记录更正而不公开个人标识或商业金额。 | cp_closed_referral 及匹配的交易对方确认和商业记录 |
| `quality_resources` | 全部清单行 | 核实物理单位、实测资源及供应时段、分配和重合。已证实未使用与未经证实的用量或范围分开。 | 场所或供应方资源和作业记录及分配文件 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | coordinate_referral | 要求家庭请求转介、独立辅助生活机构及中介实际接洽，所建模的中介服务本身不提供照护。排除广告、单独线索供给和医疗预约。 | `unsd-cpc3-85730` `apfm-terms` `apfm-baker-review` |
| `validate_closeout` | closed_admission_referral | 仅在独立入住转介已完成，并有独立确认入住、费用归属及正值净结算凭证时计 1 Item(s)。标记未解决归属、重复记录及结案证据缺口。 | `apfm-methodology` `apfm-2025-hearing` `ftc-2017-referral-market` |
| `validate_inventory` | 全部清单行 | 要求供应方实测资源、匹配单位与范围、正值合格计数及有依据的物理归属。标记重复资源覆盖以及用金额或入住天数作代理量的情形。 | `ghgp-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一次已结案的机构付费辅助生活入住转介环境清单 |
| downstream_use | background_dataset |
| allowed_use | 对服务、机构独立性、入住及结算范围均有记录的可比有偿辅助生活转介进行环境核算 |
| excluded_use | 照护和住宿、住房经纪、照护效果或适用性、法律或入住建议、入住搬运及金融服务 |
| required_metadata | 去标识化参考限定信息、司法辖区及服务范围、相互匹配的结案凭证、调整处理及供应方边界 |
| required_quality_disclosure | 角色或资源缺口、物理分配、商业资格截止点、失败个案处理、供应方范围重合 |
| update_trigger | 接收或归属准则、费用触发条件、撮合服务范围、责任供应方或资源归属变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85730 | `official_guidance` | 联合国统计司《CPC 3.0 解释说明》，2025 年 6 月 30 日，第 455 页，子类 85730 和 85720。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=455 | 有偿住宿照护中介与直接供给及卫生服务预约的边界 |
| apfm-baker-review | `literature` | A Place for Mom，Baker Place 记录 61537，2014 年 8 月 4 日题为 A Place For Mom 的辅助生活家庭评价，标记为 Verified Review。https://www.aplaceformom.com/community/baker-place-61537 | 第一人称记录实际家庭接洽及在同一机构入住 |
| nj-facility-register | `dataset` | 新泽西州卫生部门，机构记录 NJ25A000，Facility Type 和 Licensed Owner，访问于 2026 年 12 月 3 日。https://healthapps.nj.gov/facilities/fsFacilityDetails.aspx?item=NJ25A000 | 仅支持现行辅助生活机构类型及独立运营方 |
| apfm-methodology | `literature` | A Place for Mom《数据方法》，机构费用数据及评价核验部分，访问于 2026 年 12 月 3 日。https://www.aplaceformom.com/about/methodology | 运营方的入住后机构付费转介路径及经核验标记的证据范围 |
| apfm-terms | `literature` | A Place for Mom《使用条款》，2026 年 7 月 31 日生效，Our Services 和 Responsibility for services and care，访问于 2026 年 12 月 3 日。https://www.aplaceformom.com/terms-of-use | 独立的平台连接服务、独立机构的接收责任和机构付费路径 |
| ftc-2017-referral-market | `literature` | 美国联邦贸易委员会 Red Ventures Holdco, LP and Bankrate, Inc. 拟议同意协议分析，Federal Register，2017 年 11 月 14 日，第 52729–52730 页，第 IV 节 The Relevant Market。https://www.govinfo.gov/content/pkg/FR-2017-11-14/html/2017-24588.htm | 实际运营的第三方有偿转介市场及入住后的机构付款 |
| apfm-2025-hearing | `literature` | 内华达州众议院卫生与公众服务委员会，2025 年 4 月 30 日会议纪要第 4 至 5 页，运营方证词及答复。https://archive.leg.state.nv.us/Session/83rd2025/Minutes/Assembly/HHS/Final/972.pdf#page=4 | 另一情境下的按需转介、机构付款、公开评价者与转介用户之区别 |
| ghgp-product-standard | `standard` | WRI 和 WBCSD《产品生命周期核算和报告标准》，2011 年，第 7 至 9 章。https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 物理边界、数据采集、分配和报告 |
