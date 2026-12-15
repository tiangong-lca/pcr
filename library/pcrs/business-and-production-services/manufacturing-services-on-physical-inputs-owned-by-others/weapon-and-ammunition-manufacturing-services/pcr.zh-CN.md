---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.weapon-and-ammunition-manufacturing-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 客户保有所有权的武器及弹药制造服务（封闭报告期清单）

## 1. 范围与适用性

本规则用于回顾核算一个场址在一个已结清报告期内提供收费服务所产生的环境交换。核算结果覆盖该期间全部合格服务，不能据此推算单件实物的环境足迹。

CPC 3.0 子类 88720 引用第 88 大类的说明。服务方对他人所有的实物投入提供加工服务，不拥有产出，按服务费计价。本规则进一步限定为受托完成全新产品的全部制造服务。每项委托的主要实物投入和产出始终归同一客户所有，服务费单独结清，且已首次验收并交还。上述期间及权属限制由本规则设定。[unsd-cpc3]

实际编制清单时，获授权的审阅者须在资料持有方逐项核对每项委托是否同时满足上述条件。可通过不含身份信息的鉴证声明说明核验范围、例外及对账结果。底稿由资料持有方保管。本规则不对任何实际交易作事实认定。[ilcd-2010]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.weapon-and-ammunition-manufacturing-services |
| classification_refs | CPC 3.0 88720，narrower [unsd-cpc3] |
| covered_products | 预先确定的场址和期间内全部符合条件的收费服务。 |
| excluded_products | 自营生产、货物销售、局部委托、后续服务及不可拆分的混合合同。 |
| representative_product | 客户持续保有所有权、已首次验收并完成期间结账的一组服务。 |
| production_route | 客户保有所有权的完整外包服务，通过保管、会计与验收记录核实。 |
| market_state | 首次交还已验收，且服务费已于结账时结清。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在客户保有所有权的条件下提供约定的制造服务。 |
| How much | 一个场址在一个申报期内的全部合格服务组成一组，至少包含一项服务。 |
| How well | 逐项核实范围、权属、单独付款及首次验收。核对整组服务与服务总账的一致性。 |
| How long or cycle | 一个固定报告期。纳入的每项委托均在期内开始并完成结算。 |
| reference_flow_link | accepted_portfolio |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一个已结清报告期内客户保有所有权的已验收制造服务组合 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 受保密管理的场址和期间边界、服务总体定义、权属及付款证据、首次验收、未完工情况、交换覆盖范围、归属依据、鉴证范围及披露限制 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| portfolio_count | accepted_portfolio | 物品数量 | item | 对账后整组仅计一次。发票、实物数量、多项委托和重复检查均不增加参考数量。 |
| metered_power | grid_power | 能量 | kWh | 采用交付计量点的输入电量，输出电量单列。峰值功率和费用均不能代替电量。 |
| water_volume | tap_water, sanitary_out | 体积 | m3 | 分开记录供水量与移交水量。使用匹配流的体积属性，保留计量口径。 |
| air_mass | fossil_air | 质量 | kg | 记录释放的化石源二氧化碳质量。碳质量和表征后的气候影响量均不可替代。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 全部合格委托在接收时已有客户权属和服务方保管记录。期初、期末均无该范围内的跨期未完工业务。 |
| starting_condition_role | 由此开始核算服务。委托方的实物另记保管账。 |
| product_classification_scope | 限预定单一场址和期间内全部符合 CPC 3.0 88720 的委托。排除自营生产、货物销售、局部委托、后续服务和无法拆分的混合合同。须为全新产品的完整制造服务，主要投入及产出直至首次验收交还始终归同一客户所有，服务费单独结清。服务产出必填，四张环境流卡按实际匹配的交换选用。未发生须有依据，区分实测为零与缺测，其他交换逐项补列。 |
| recursive_input_rule | 内部移交仅合并一次。无法分离重叠服务时停止核算。禁止将本组服务作为自身投入。 |
| upstream_dataset_requirement | 在更大范围的模型中各关联一次匹配的外部供应与处理数据。受托实物的上游负担由客户模型另计。 |
| disclosure | 保留可审阅的受限清单。仅披露获准的汇总结果，并说明覆盖范围、详细程度及局限。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| service_gate | service_account | 纳入从接收保管到首次验收交还期间可归属的场址负担，包括共用支持服务、损失及验收前的重复工作。排除接收前及交还后的外部运输、后续活动及无关职能。须为全新产品的完整制造服务，服务费单独结清。主要实物投入和产出直至首次验收交还始终归同一客户所有。 | unsd-cpc3, ilcd-2010 |
| custody_gate | service_account | 在服务交换之外核对受托保管移交。受托实物不计作采购，交还不另计销售。保留损失及废物管理产生的环境负担。 | unsd-cpc3, ilcd-2010 |
| complete_register | service_account | 依据完整的场址受限台账核对所有外购、库存变化、资源取用、废物移交与直接排放。按 cp_register 将流卡以外每项适用交换逐行补入数据集，注明方向、类型、流身份、属性、单位及证据。保密或未知的数量不得填零。服务产出必填。四张环境流卡仅在实际发生且身份相符时分别采用。须区分有据未发生、实测为零和数据缺失。身份不同的交换按 cp_register 另列。 | ilcd-2010 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| service_account | 已结清报告期的服务核算 | required | 全部合格服务组合 | 汇总前景服务 | 1 item |

### 过程：已结清报告期的服务核算（`service_account`）

以下四张环境交换流卡仅在实际存在该项交换且流身份匹配时适用。确认该交换不存在，或按 cp_register 另列匹配的交换。服务产出为必填项。[ilcd-2010]

#### 输入

##### 产品流

###### 外购电量（`grid_power`）

将独立计量的电网输入电量与供应方结算记录核对。关联前确认供电地区、交付电压等级及原生能量属性支持。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：本期归属量 A_i
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_grid_power`
- 来源：ilcd-2010

###### 外购自来水（`tap_water`）

仅在匹配香港水处理厂生产组合时使用该流身份。其他供水按 cp_register 另列。保留体积基准，与质量基准关联前核对适用密度。另计尚未覆盖的输配环节。供水量不可视作直接取水量。

- 选定流：自来水 `3a8411b6-e476-4f98-9d77-0d492661a07f`
- 流属性/单位：体积 / m3
- 数量规则：本期归属量 A_i
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_tap_water`
- 来源：ilcd-2010

#### 输出

##### 产品流

###### 首次验收的服务组合（`accepted_portfolio`）

此处的“1 件”指一整组服务。核对全部委托后仅结账一次。实物交还另记保管账。

- 选定流：一个已结清报告期内客户保有所有权的已验收制造服务组合
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_accepted_portfolio`
- 来源：unsd-cpc3, ilcd-2010

##### 废物流

###### 移交处理的生活污水（`sanitary_out`）

采用已核实的管网移交量。排除处理后出水和直接排放。须与当地污水处理接收条件匹配。

- 选定流：未经处理的生活污水
- 流属性/单位：体积 / m3
- 数量规则：本期归属量 A_i
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_sanitary_out`
- 来源：ilcd-2010

##### 基本流

###### 直接排入空气的化石源二氧化碳（`fossil_air`）

仅在缺少更细的室外空气分类时记录本期直接排入未细分空气的量。排除购电间接排放、生物源及长期排放。

- 选定流：二氧化碳（化石源） `08a91e70-3ddc-11dd-923d-0050c2490048`
- 流属性/单位：质量 / kg
- 数量规则：本期归属量 A_i
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_fossil_air`
- 来源：ilcd-2010

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| divide_first | service_account | 先拆分账户，优先采用专属记录。对剩余的每项共用交换说明无法继续拆分的原因。仅当实测分配依据对所有使用方的该项交换具有物理因果关系时采用。拒绝无依据的分摊，包括仅按费用分摊。 | ilcd-2010 |
| single_function | service_account | 保留可归属于已完成服务的失败尝试所产生的环境负担。无关损失另计。排除联产关系不明或存在单独销售共产品的情况。交还客户、对外输出或假定回收均不得产生抵扣。 | unsd-cpc3, ilcd-2010 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_accepted_portfolio | service_account | 服务产出 | 受限台账 | 资格、权属、结费、首次验收、交还、例外、期初期末未完工情况 | 授权审阅者在资料持有方逐项核对全部纳入及排除记录与总账 | item | 每次结算及期末 | 完整已结清期间 | 单一场址 | 每参考流 | 经签署的覆盖范围及例外声明 |
| cp_grid_power | service_account | grid_power | 输入电表 | 起止读数、倍率、复位、账单、分配份额 | 用修正后的差值核对计费输入电量，场内供电另计 | kWh | 每个计费周期 | 全期 | 交付边界 | 每参考流 | 电表与账单核对记录 |
| cp_tap_water | service_account | tap_water | 水表 | 期初、期末、修正量、分配份额 | 以供应方总量核对修正后的体积差值 | m3 | 每个计费周期 | 全期 | 供水边界 | 每参考流 | 经核实的计量历史 |
| cp_sanitary_out | service_account | sanitary_out | 移交台账 | 移交体积、接收服务、分配份额 | 以处理方接收记录核对计量排出量 | m3 | 每个移交周期 | 全期 | 管网交接点 | 每参考流 | 移交核对记录 |
| cp_fossil_air | service_account | fossil_air | 经核实的排放台账 | 化石源排放质量、时间口径、空气分类、分配份额、不确定性 | 核对来源归属，汇总互不重叠的直接排放记录 | kg | 每个填报周期 | 全期 | 场址直接排放 | 每参考流 | 经核实的质量声明 |
| cp_register | service_account | 全部交换 | 已核对的环境台账 | 交换键、单位、期初、接收、期末、移交、排放、专属量、共用量、各方分配依据、不确定性 | 逐项追溯互不重复的记录。分别核对保管账与场址平衡。核查每张流卡及补充行的分配份额 | 各交换原生单位 | 每次变动及期末 | 完整报告期 | 全场及可归属部分 | 每参考流 | 经签署的平衡、单位及残差核查记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| qualify | accepted_portfolio | 整组服务非空且已对账，期初期末均无未完工业务，无欠费、重复验收或待定资格。范围内存在未结委托时整期暂停核算，不得剔除该委托后结账。任一条件不满足即暂缓出具结果。 | cp_accepted_portfolio | 1 item | unsd-cpc3, ilcd-2010 |
| attribute | 全部环境交换 | 使用 cp_register 和各行适用的协议。对每项环境交换 i（含补充行）计算 A_i = D_i + sum_j(P_ij × d_ij / T_ij)。D 为专属总量。对各互不重叠的共用量 P，d 为本组服务的分配依据值，T 为所有使用方该项依据值的正数总和。无共用量时仅取 D。A_i 已对应一整组服务。 | cp_register, cp_grid_power, cp_tap_water, cp_sanitary_out, cp_fossil_air | 每参考流的 A_i，保留原单位 | ilcd-2010 |
| balance | 场址账与保管账 | 对同一口径的各守恒量，按下式核算残差。残差 = 期初库存 + 进入量 − 期末库存 − 交还量 − 其他流出量 − 损失量。每项流出仅计一次。独立核对水源、储量、移交及消耗，不以费用推算。 | cp_register | 各平衡项的带符号残差 | ilcd-2010 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| coverage | 全部台账 | 筛选前固定边界。逐项核对纳入范围及排除活动。对重复期间去重，使用前解决缺口。 | 受限总体对账记录 |
| metrology | 全部数量 | 核对校准、单位、代表性及计量不确定性。平衡前依据仪表不确定性设定容差。调查超差原因并报告剩余偏差。 | 校准及不确定性评估 |
| confidentiality | 全部清单 | 公开数据集不含原始记录、可识别身份的信息及技术资料。允许在保密条件下独立审阅。未获披露授权时汇总结果也不得外传。 | 授权及独立审阅声明 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| admissibility | accepted_portfolio | 逐项核实全新产品的完整制造服务、同一客户对主要实物投入及产出的连续所有权、首次验收交还和服务费单独结清。局部服务与货物销售即使结清也应排除。须覆盖完整期间且只输出一组服务。仅有通用条款或费用不足以证明资格。 | unsd-cpc3 |
| conservation | service_account | 各项交换按方向记录，数量非负且互不重叠，单位兼容，各方分配份额介于零和一之间且合计为一，并在有据的容差内与全场总量一致。使用前解决缺流、未解释的重复核算及平衡失败。 | ilcd-2010 |
| evidence | service_account | 要求独立审阅者能查阅底稿并对每项纳入的交换出具结论。禁止披露的结果保持受限。即使总量看似合理，证据无法核验时也须停止使用。关联数据库前核对原生流身份、属性和单位。 | ilcd-2010 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 单个已对账服务组合的受限门到门数据集 secondary_dataset。 |
| downstream_use | 仅当一名客户涵盖全部服务时关联到该客户的服务账一次，或一次性关联到范围匹配的合并账户。 |
| allowed_use | 通过校验后，在相同范围和期间内开展获授权的回顾核算。 |
| excluded_use | 产品足迹、逐单估算、服务组合比较、行业平均、背景代理以及外推到其他期间或场址。 |
| required_metadata | 第 3 节必需限定信息、交换单位、边界、兼容关联、审阅及访问条件。 |
| required_quality_disclosure | 覆盖范围、排除活动、分配依据、残差、不确定性、限制及剩余局限。 |
| update_trigger | 资格、期间、边界、数据、归属、披露权限或鉴证情况变更后重新评估。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3 | official_guidance | [联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，PDF 第 473、480 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)，获取于 2026-11-29 | 服务分类与权属。较窄的适用条件由本规则规定。 |
| ilcd-2010 | handbook | [欧盟委员会联合研究中心，ILCD 手册，生命周期评价通用指南详本，2010 年 3 月，第 7.4.2.4、7.4.2.6、7.4.2.9–11、7.9.2–3 节](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf)，获取于 2026-11-20 | 清单完整性、基准换算、保密审阅、拆分及物理归属。服务组合单位、条件流卡和公式由本规则设定。 |
