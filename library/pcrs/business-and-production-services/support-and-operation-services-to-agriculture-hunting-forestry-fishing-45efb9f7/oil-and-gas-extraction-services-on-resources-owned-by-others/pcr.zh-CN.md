---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.oil-and-gas-extraction-services-on-resources-owned-by-others
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 既有陆上常规原油井的合同运营服务

## 1. 范围与适用性

本 PCR 适用于对一口既有陆上常规原油井或一组明确指定的此类井提供的完整、有偿日常运营服务。工作权益持有人享有产出权益，在运营商保管期间以及合同约定的场址第一交接点前，保留对其应得原油的所有权。业主或其指定接收方在该交接点接收原油。之后发生的任何产权转移均以业主名义进行。应提供已签署的整套生产单元运营委托、覆盖同一申报正常运营期的履约记录、付款或认可运营费用的凭证以及实际服务验收记录。分别核实产权链条和实物签收。仅凭登记运营商身份或联合作业费用表，无法证明有偿服务和业主产权。若运营商持有部分工作权益，仅对可证实、可分离地向其他业主提供的服务适用本方法，并保持产出和负荷的实物归属一致。自营份额无法分离时，应暂缓建模并复核适用性。

联合国统计司 CPC 3.0 明确涵盖按收费或合同运营他人油气开采单元的服务。本方法将范围限于既有陆上常规原油井及有记录的首道原油交接。South Texas 与 Sonterra 的合同和 Arête 的运营合同说明了实际受托运营与另行核算的运营报酬。部分合同另含其他工程或财务职能。这些条款证明服务模式。具体研究应通过场址实际合同与台账核实运营范围、报酬、产权和履约完成情况。参见 `unsd-cpc-3-notes`、`sec-south-texas-sonterra-2007`、`sec-arete-2011`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.oil-and-gas-extraction-services-on-resources-owned-by-others |
| classification_refs | 见清单中的 CPC 3.0 较窄映射关系，以及规范映射文件中的任何已接受决定。 |
| covered_products | 受工作权益持有人委托，有偿提供既有陆上常规原油井的完整正常期运营，直至首次完成计量验收的原油交接。 |
| excluded_products | 自营原油或天然气销售；权利金、矿权或地表租金及其他业主补偿；勘探、钻井、完井、修井、封井，单独委托的抽汲或监测，以及独立租赁；海上、非常规和单独委托的提高采收率作业；独立的集输、天然气销售或运输服务，以及下游炼制。 |
| representative_product | 已完成运营服务的申报井组，其业主应得常规原油已在首道交接点验收。 |
| production_route | 既有井运营、边界内分离及库存核算、首道原油交接计量。 |
| market_state | 按业主运营委托提供的有偿服务，以合同验收的原油量计量。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 提供完整的有偿井运营服务，直至业主应得常规原油首次完成计量并验收交接。 |
| How much | 该交接点每 1 千克验收净原油对应的服务。 |
| How well | 有记录的合同范围履约及业主验收，另有接收方对申报原油状态、批次质量和计量基准的验收。 |
| How long or cycle | 一个申报正常运营期，生产、库存和首次签收批组匹配并闭合。披露日期与涵盖的井作业。 |
| reference_flow_link | service_output |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 既有陆上常规原油井的合同运营服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 委托范围和运营职责; 运营商及享有产出权益的工作权益持有人; 经认可的服务收费和服务完成凭证; 场址; 覆盖的井与日期; 原油等级和实际验收标准; 交接点和首道接收方; 生产与签收批组及库存核对; 计量单基准及适用时的皮重和非原油扣除项; 体积换算时的基准状态与对应原油密度; 伴生气及采出水去向; 适用的共用负荷处理方法 |

千克以已验收服务所对应的业主净原油量来衡量服务量。将原油实物交接另记为独立交换。编制前景数据包时，应在数据集元数据、过程说明、参考流备注或等效字段中提供全部必需限定信息。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_mass | 参考产品 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 使用生产与签收相匹配批组的验收净原油质量。总量须为正，并将验收单据关联到已完成的服务。 |
| custody_mass | crude_handover | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 确认基准后采用已报告的净原油质量。毛重称量须核对对应毛重、皮重和实测非原油质量。体积换算须采用同一基准状态下的标准净原油体积及原油密度。同一扣除仅执行一次。 |
| associated_gas_basis | gas_handover | 标准体积 | m3 | 保留原始单位、温度、压力、干湿基准和采样组分。仅以已记录的共同基准换算。该数量独立于参考质量。 |
| auxiliary_energy_basis | electricity | 能量 | kWh | 记录供电接口实测电能。必要时按 1 kWh 等于 3.6 MJ 换算，电能单位换算须与燃料热值区分。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 申报期间开始时，具备已投产的陆上常规原油井、适用的权益及生效的有偿整套运营委托。注明相关资产、计量仪表和期初库存。 |
| starting_condition_role | 受托运营的期间与保管条件。分别识别边界内资源取用、业主库存和背景供应关联。 |
| product_classification_scope | 参考对象为对他人资源的收费运营。业主原油及任何有证据表明可用的伴生气或采出水均具有独立的实物交接记录。 |
| recursive_input_rule | 兼容的外购供应仅关联一次。边界内相态转移、循环回用气、退回库存及混储调拨应可追溯，且避免重复记录为外部供应或首道交接。 |
| upstream_dataset_requirement | 按需关联实际供应的电力、燃料、水、其他材料，以及单独建模的边界内管理活动。将边界外的既有井开发、基础设施和关闭记录为业主模型的生命周期范围元数据。 |
| disclosure | 披露权益和服务范围、覆盖井与日期、正常运营及异常、首道交接点、排除的下游活动、条件性去向、数据缺口和上游关联。 |

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_mandate | 运营服务 | 纳入已签委托下的正常持续井运营、直至首道原油交接的实际边界内处理及其环境交换。若同一合同兼有钻井、修井、产品销售、独立运输或关闭，应分离各自工单、活动及负荷。无法证实可分离时，暂缓研究。 | unsd-cpc-3-notes; sec-south-texas-sonterra-2007; sec-arete-2011 |
| boundary_gate | 实物交接和清单 | 原油交接点为业主或获授权接收方首次完成计量并验收实物之处。单独记录伴生气和采出水的实际去向及首个有记录的接收方，包括仍留于场内的转移。独立的上游或下游数据集止于对应接口。业主的产品签收可佐证实物边界，服务收费仍须单独证明。 | ecfr-oil-measurement; ifc-onshore-oil-gas; epa-produced-water |
| boundary_exchange | 运营场址 | 将场址流程图和台账与流卡逐项核对。新增每一项实际适用的外购材料、空气或水体排放、废物或产品，归入正常运营期或记录排除理由。记录固体或液体残余物的实际管理去向，以及经计量的直接排放受纳环境。仅在实际管理路径与边界移交均可区分时，才将油泥和废水分别列作废物流。单独收集后接入采出水管理系统的罐底水，只在该水系统的最终边界计一次。另有证据支持的直接外排与受管理液体分开核算。 | ifc-onshore-oil-gas; epa-oil-gas-sources; epa-produced-water |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| well_operations | 正常井运营和场内分离 | required | 申报期间内合同有效且有符合范围的运营记录 | 记录井运营、场内分离、伴生气和采出水管理与相关场址环境交换 | 每 1 kg 参考流 |
| custody_closeout | 原油交接和服务验收 | required | 交接签收相匹配且服务履约已验收 | 经计量的原油交接及独立的定量参考服务输出 | 每 1 kg 参考流 |

将资源和排放归属到实际发生的运营环节。各环节分账应与场址总量核对，交接环节的适用公用工程消耗或排放各记录一次。下列清单为核心项。按现场流程图和记录逐项识别实际增加的交换，分别标记已证实的未发生项和缺乏证据的项。本方法不设可跨场址套用的用量、硫或含水限值、排放因子和定量区间。

### 过程：正常井运营和场内分离（`well_operations`）

#### 输入

##### 产品流

###### 外购电网电力（`electricity`）

在实际供应接口记录可归属的外购电量，注明电网、电压和原始结算周期。共用电表按分表记录或经证实的因果驱动量拆分。

- 选定流： 外购电网电力
- 流属性/单位： 能量 / kWh
- 数量规则： 按相匹配批组的已核对数量计，归一至每 1 kg 参考流。
- 数值来源模式： `foreground_record`
- 适用范围： `site_specific`
- 归一化基准： 每 1 kg 参考流
- 基准类型： `reference_flow`
- 证据类型： `source_rule`
- 来源： `ifc-onshore-oil-gas`

###### 柴油（`diesel`）

有证据时纳入范围内场内设备使用的柴油。按设备核对库存、采购及使用。上游供应量包含可归属的燃料使用量以及有记录的可归属未燃烧损失量，各计一次。保留原采购单位，体积换算时保留密度。有记录证实柴油掺混燃料的等级、供应和在范围内设备中的实际使用时，可纳入本方法。上游供应关联对应的实际掺混燃料，按核实的燃料碳来源拆分排放。

- 选定流： 柴油
- 流属性/单位： 质量 / kg
- 数量规则： 按相匹配批组的已核对数量计，归一至每 1 kg 参考流。
- 数值来源模式： `foreground_record`
- 适用范围： `site_specific`
- 归一化基准： 每 1 kg 参考流
- 基准类型： `reference_flow`
- 证据类型： `source_rule`
- 来源： `ifc-onshore-oil-gas`

###### 场内燃料用外购天然气（`purchased_fuel_gas`）

将有证据的批组外购燃料气使用量及该供应中有记录的可归属损失各计一次。区分外购燃料和场内调配的伴生气，包括送入设备或火炬的气体。保留化验结果、标准状态和干湿基准供换算。

- 选定流： 场内燃料用外购天然气
- 流属性/单位： 标准体积 / m3
- 数量规则： 按相匹配批组的已核对数量计，归一至每 1 kg 参考流。
- 数值来源模式： `foreground_record`
- 适用范围： `site_specific`
- 归一化基准： 每 1 kg 参考流
- 基准类型： `reference_flow`
- 证据类型： `source_rule`
- 来源： `ifc-onshore-oil-gas`

###### 外购饮用水（`potable_water`）

纳入实测用于井场运营的外购饮用水，注明水源和供应接口，其他类型用水另设独立行。

- 选定流： 外购饮用水
- 流属性/单位： 体积 / m3
- 数量规则： 按相匹配批组的已核对数量计，归一至每 1 kg 参考流。
- 数值来源模式： `foreground_record`
- 适用范围： `site_specific`
- 归一化基准： 每 1 kg 参考流
- 基准类型： `reference_flow`
- 证据类型： `source_rule`
- 来源： `ifc-onshore-oil-gas`

##### 基本流

###### 储层内常规原油（`crude_resource`）

依批组边界核算有证据的常规原油资源取用。采用已归属的油相数据，以及纳入库存变动和已观测损失的已核对油量台账。保留推导过程和不确定性。仅凭服务参考量无法确定原油资源取用量。

- 选定流： 储层内常规原油
- 流属性/单位： 质量 / kg
- 数量规则： 按相匹配批组的已核对数量计，归一至每 1 kg 参考流。
- 数值来源模式： `foreground_record`
- 适用范围： `site_specific`
- 归一化基准： 每 1 kg 参考流
- 基准类型： `reference_flow`
- 证据类型： `source_rule`
- 来源： `ifc-onshore-oil-gas`

###### 储层内伴生天然气（`gas_resource`）

伴生气取用有证据时，核对不同去向的实测量或可追溯建模量及气量台账。记录同一基准下的油气相划分，防止溶解态气体和分离后气体重复计入。

- 选定流： 储层内伴生天然气
- 流属性/单位： 质量 / kg
- 数量规则： 按相匹配批组的已核对数量计，归一至每 1 kg 参考流。
- 数值来源模式： `foreground_record`
- 适用范围： `site_specific`
- 归一化基准： 每 1 kg 参考流
- 基准类型： `reference_flow`
- 证据类型： `source_rule`
- 来源： `ifc-onshore-oil-gas`; `epa-oil-gas-sources`

#### 输出

##### 产品流

###### 分离后的伴生天然气（`gas_handover`）

仅记录已由首个有据接收方验收为可用气的量，同时注明状态和实际用途。该签收独立于下游天然气销售或运输服务。

- 选定流： 分离后的伴生天然气
- 流属性/单位： 标准体积 / m3
- 数量规则： 按相匹配批组的已核对数量计，归一至每 1 kg 参考流。
- 数值来源模式： `foreground_record`
- 适用范围： `site_specific`
- 归一化基准： 每 1 kg 参考流
- 基准类型： `reference_flow`
- 证据类型： `source_rule`
- 来源： `ifc-onshore-oil-gas`; `epa-oil-gas-sources`

###### 经验收作有益利用的采出水（`water_for_use`）

仅在相容的接收方验收申报水质且有明确的实际获准用途时使用此行。保留计量质量、验收及有益利用凭证。拒收量按单独的实际残余去向记录。

- 选定流： 经验收作有益利用的采出水
- 流属性/单位： 质量 / kg
- 数量规则： 按相匹配批组的已核对数量计，归一至每 1 kg 参考流。
- 数值来源模式： `foreground_record`
- 适用范围： `site_specific`
- 归一化基准： 每 1 kg 参考流
- 基准类型： `reference_flow`
- 证据类型： `source_rule`
- 来源： `epa-produced-water`

##### 废物流

###### 移交废物管理的采出水（`water_for_management`）

记录移交至具名管理接收方的采出水实测量、实际去向及交接凭证。接入该管理系统的可归属罐底排水，在最终实测管理流中只计一次。单独核对内部流转与保留库存。实际直接外排按有证据的物种和受纳环境逐项入账。

- 选定流： 移交废物管理的采出水
- 流属性/单位： 质量 / kg
- 数量规则： 按相匹配批组的已核对数量计，归一至每 1 kg 参考流。
- 数值来源模式： `foreground_record`
- 适用范围： `site_specific`
- 归一化基准： 每 1 kg 参考流
- 基准类型： `reference_flow`
- 证据类型： `source_rule`
- 来源： `epa-produced-water`; `ifc-onshore-oil-gas`

###### 移交废物管理的原油罐底油泥（`crude_tank_bottom_sludge`）

用于正常运营期间从边界内原油储罐清出的罐底油泥，且有接收方废物管理凭证。保留实物状态和已测的油、水、固体计量基准。回收油按实际去向保留在原油库存台账。

- 选定流： 原油罐底油泥
- 流属性/单位： 质量 / kg
- 数量规则： 采用单独管理油泥的净移交质量，并与实际接收记录核对。
- 数值来源模式： `foreground_record`
- 适用范围： `site_specific`
- 归一化基准： 每 1 kg 参考流
- 基准类型： `reference_flow`
- 证据类型： `collected_record`
- 采集协议： `cp_tank_residuals`
- 来源： `ifc-onshore-oil-gas`

###### 移交废物管理的单独收集含油废水（`segregated_oily_wastewater`）

用于罐底排水、范围内设备清洗或含油排水产生且单独收集、以独立废水流移交的液体废物。接入采出水管理路径的液体保留于该系统，直至实际跨越边界。

- 选定流： 单独收集的含油废水
- 流属性/单位： 质量 / kg
- 数量规则： 采用该单独接收路径的净移交质量。如有体积记录，按匹配的实测密度核对。
- 数值来源模式： `foreground_record`
- 适用范围： `site_specific`
- 归一化基准： 每 1 kg 参考流
- 基准类型： `reference_flow`
- 证据类型： `collected_record`
- 采集协议： `cp_tank_residuals`
- 来源： `ifc-onshore-oil-gas`; `epa-produced-water`

##### 基本流

###### 排入室外大气的化石源二氧化碳（`fossil_co2_air`）

纳入已核实在范围内排入大气的化石源二氧化碳。区分由氧化生成的 CO₂ 与原本存在于气体中且实际排放的 CO₂。按有记录的碳来源区分掺混柴油的化石部分。范围内油井采出的伴生气属于化石来源，其有证据的释放量与掺混柴油的生物源部分分开核算。

- 选定流： 排入室外大气的化石源二氧化碳
- 流属性/单位： 质量 / kg
- 数量规则： 按相匹配批组的已核对数量计，归一至每 1 kg 参考流。
- 数值来源模式： `foreground_record`
- 适用范围： `site_specific`
- 归一化基准： 每 1 kg 参考流
- 基准类型： `reference_flow`
- 证据类型： `source_rule`
- 来源： `epa-oil-gas-sources`; `ifc-onshore-oil-gas`; `ipcc-stationary-combustion-2006`; `ecfr-oil-gas-release-methods`

###### 排入室外大气的生物源二氧化碳（`biogenic_co2_air`）

仅纳入范围内设备在场内实际燃烧掺混柴油而产生且有证据的生物源 CO₂。按实际供应批次及设备运行时段核实掺混燃料的碳来源。

- 选定流： 排入室外大气的生物源二氧化碳
- 流属性/单位： 质量 / kg
- 数量规则： 采用按碳来源区分的生物源 CO₂ 实测量，或匹配燃料组分及相容的含碳量方法或因子。与化石源 CO₂ 采用同一批组基准。
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每 1 kg 参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_emissions`
- 来源： `ipcc-stationary-combustion-2006`

###### 排入室外大气的化石源甲烷（`fossil_ch4_air`）

纳入有证据排入大气的化石源甲烷。将发动机或火炬的未燃甲烷、直接放空、设备泄漏和实际储罐排放记录为互不重叠的来源。送入放空口或火炬的气体总量不能确定其中的甲烷质量。

- 选定流： 排入室外大气的化石源甲烷
- 流属性/单位： 质量 / kg
- 数量规则： 按相匹配批组的已核对数量计，归一至每 1 kg 参考流。
- 数值来源模式： `foreground_record`
- 适用范围： `site_specific`
- 归一化基准： 每 1 kg 参考流
- 基准类型： `reference_flow`
- 证据类型： `source_rule`
- 来源： `epa-oil-gas-sources`; `ecfr-oil-gas-release-methods`

###### 排入室外大气的氮氧化物（以二氧化氮计）（`nox_air`）

在相容的以 NO₂ 计的质量基准下，采用特定来源的氮氧化物数据。适用时将氧化亚氮作为独立交换报告。

- 选定流： 排入室外大气的氮氧化物（以二氧化氮计）
- 流属性/单位： 质量 / kg
- 数量规则： 按相匹配批组的已核对数量计，归一至每 1 kg 参考流。
- 数值来源模式： `foreground_record`
- 适用范围： `site_specific`
- 归一化基准： 每 1 kg 参考流
- 基准类型： `reference_flow`
- 证据类型： `source_rule`
- 来源： `ifc-onshore-oil-gas`; `epa-ap42-stationary-engines`

###### 排入室外大气的氧化亚氮（`n2o_air`）

在适用的燃烧或火炬方法或代表性实测覆盖实际来源与运行工况时，核算氧化亚氮。

- 选定流： 排入室外大气的氧化亚氮
- 流属性/单位： 质量 / kg
- 数量规则： 使用特定来源 N₂O 实测质量或匹配的活动量及 N₂O 因子。保留 N₂O 质量基准。
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每 1 kg 参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_emissions`
- 来源： `ipcc-stationary-combustion-2006`; `ipcc-offroad-combustion-2006`; `ecfr-oil-gas-release-methods`

###### 排入室外大气的一氧化碳（`co_air`）

适用证据支持时，纳入范围内发动机、加热设备或单独评估火炬的一氧化碳排放。记录运行及控制条件。

- 选定流： 排入室外大气的一氧化碳
- 流属性/单位： 质量 / kg
- 数量规则： 使用 CO 实测质量，或特定来源 CO 因子及匹配活动量。
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每 1 kg 参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_emissions`
- 来源： `ifc-onshore-oil-gas`; `epa-ap42-stationary-engines`

###### 排入室外大气的二氧化硫（`so2_air`）

用于尾气实测证实的直接 SO₂，或采用适用硫排放方法并以实际燃料或火炬进气组分为依据的直接 SO₂。

- 选定流： 排入室外大气的二氧化硫
- 流属性/单位： 质量 / kg
- 数量规则： 采用实测 SO₂、相容因子，或以实际燃烧燃料或火炬进气中的硫质量乘有证据的以 SO₂ 形式排放的比例，再乘 SO₂ 与硫的摩尔质量比。
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每 1 kg 参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_emissions`
- 来源： `ifc-onshore-oil-gas`; `epa-ap42-stationary-engines`

###### 排入室外大气的燃烧细颗粒物（`combustion_pm25_air`）

记录直接排放的燃烧 PM₂.₅，粉尘或夹带液滴另行识别。方法仅覆盖可过滤部分时，披露 PM₂.₅ 总量覆盖不完整。

- 选定流： 排入室外大气的空气动力学直径不超过 2.5 µm 的颗粒物
- 流属性/单位： 质量 / kg
- 数量规则： 采用粒径和组分口径经核实的 PM₂.₅ 实测量或因子估算量。求和前核对可能重叠的组分或颗粒物总量。
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每 1 kg 参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_emissions`
- 来源： `ifc-onshore-oil-gas`; `epa-ap42-stationary-engines`

###### 原油储罐释放至室外大气的苯（`tank_benzene_air`）

仅在场址采样、释放实测或相容的物种解析模型支持边界内原油储罐释放苯时采用。核对蒸气回收和燃烧路径。

- 选定流： 排入室外大气的苯
- 流属性/单位： 质量 / kg
- 数量规则： 使用苯排放质量实测值，或将匹配的蒸气损失量乘以有依据的排放蒸气中苯的质量分数。明确闪蒸、静置和作业损失的覆盖情况。
- 数值来源模式： `calculated_value`
- 适用范围： `site_specific`
- 归一化基准： 每 1 kg 参考流
- 基准类型： `reference_flow`
- 证据类型： `calculated_from_collection`
- 采集协议： `cp_emissions`
- 来源： `ifc-onshore-oil-gas`; `epa-ap42-organic-tanks-2026`

### 过程：原油交接和服务验收（`custody_closeout`）

#### 输出

##### 产品流

###### 首次交接的业主应得常规原油（`crude_handover`）

记录在已注明交接点前由工作权益持有人所有且已验收的净原油。实物计量单和产权链须与服务台账关联。独立的原油交换记录实物保管权交接，并防止重复归入业主产品清单的负荷。

- 选定流： 首次交接的业主应得常规原油
- 流属性/单位： 质量 / kg
- 数量规则： 按相匹配批组的已核对数量计，归一至每 1 kg 参考流。
- 数值来源模式： `foreground_record`
- 适用范围： `site_specific`
- 归一化基准： 每 1 kg 参考流
- 基准类型： `reference_flow`
- 证据类型： `source_rule`
- 来源： `ecfr-oil-measurement`; `sec-arete-2011`

###### 既有陆上常规原油井的合同运营服务（`service_output`）

以已验收且合格的净原油质量表示已完成的受托运营。验收凭证包括业主认可的服务记录、已核对的服务费或运营费，以及首道交接点的实物签收。

- 选定流： 既有陆上常规原油井的合同运营服务
- 流属性/单位： 质量 / kg
- 数量规则： 1 千克
- 数值来源模式： `foreground_record`
- 适用范围： `site_specific`
- 归一化基准： 每 1 kg 参考流
- 基准类型： `reference_flow`
- 证据类型： `source_rule`
- 来源： `unsd-cpc-3-notes`; `ecfr-oil-measurement`; `sec-south-texas-sonterra-2007`

## 7. 分配与共产品处理

在同一未分配前景台账中核对运营服务与业主实物账。服务费、权利金、租金或原油销售额既不构成实物分摊依据，也不代表额外的原油量。可用产品离场时，在服务模型与上游或业主模型之间核对负荷归属，使同一开采或交接活动仅计入一次。

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| allocation_direct | 共用计量与可用共产品 | 首先依据可追溯活动拆分可直接归属的原油运营、气体利用或交付、采出水管理或有效交付，以及批组外的服务或井。可用共产品具有完整证据时，剩余共用负荷按各项负荷特定、有依据的因果驱动量分配，例如对两个产出路径独立计量的辅助能耗。核对各归属量之和等于实测共用总量。 | ec-pef-multifunctionality |
| allocation_fallback | 无法拆分的可用共产品 | 采用其他有依据、适合本研究的关系前，说明无法拆分及缺少相关物理关系的理由。提供未分配台账、所用分配因子和合理替代情景下的变化。缺乏依据的共用归属应保留待复核。质量、气体体积、服务账单、产权比例及原油收益本身均不足以成立因果驱动。 | ec-pef-multifunctionality |
| allocation_fates | 伴生气和采出水 | 只有具备经接收方验收及有记录的实际有益利用时，外部交付的伴生气或采出水才计为共产品。边界内回用为内部转移。处置及未利用的气体按实记其管理负荷或分物种排放。放空、火炬、处置及拟议回用均不得获得避免产品的抵扣。 | ifc-onshore-oil-gas; epa-oil-gas-sources; epa-produced-water; ec-pef-multifunctionality |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_contract | custody_closeout | 服务与交接凭证 | service_record | 已签署的合同与修订、产权和权益明细、井清单、起止日期、范围和排除项、业主验收、账单或认可费用凭证编号、接收委托 | 将生效委托和产权资料与标注日期的运营报告、实际业主验收或等效可审计记录连接。运营收费与实物签收分别核对。 | 记录及 kg | 合同变动时及期末 | 整个申报期 | 合同指定井及首道交接点 | 每批组一份已完成服务记录及其匹配的首道签收 | 已签委托、权益记录、已验收运营结算、收费账单和接收授权 |
| cp_custody | custody_closeout | 验收净原油 | measurement_record | 来源批组、单据及替代单据编号、交接点及接收方、日期、质量和验收、认可部分、净质量或源读数、皮重、扣除量、标准体积、基准状态、密度、水与沉积物、获准的非原油添加物、不确定性 | 采用经审计的首道计量单和有关校准秤或流量计记录，以及同一单据采样或可证实具有代表性的样品结果。保留毛量和净量状态。适用时将验收情况与业主结算交叉核对。 | kg；保留原始单位 | 每次交接及单据更正 | 申报截止点前所有有关首道签收 | 固定计量交接点与应享权益的批组 | 加总唯一最终验收净千克数 | 校准或检定记录、接收方计量单、计量与质量记录、拒收和修订历史 |
| cp_oil_stock | custody_closeout | 原油库存与流转 | balance_record | 井和储罐批次标记、截止时间、按合格批组的期初与期末数量、输入相态记录、罐间调拨、退回、拒收、损失、发运编号及计量基准 | 读取两个实际截止时点的库存和流量记录。按业主及批次来源将转运链与签收台账关联。混储时以有来源证明的记录确认归属，并按统一净原油质量基准核对期间流转。 | kg；保留原始单位 | 期初和期末，以及每次流转或异常 | 与运营台账及可追溯签收窗口采用同一截止规则 | 批组对应井、边界内储罐及首道交接点 | 分批组计算期末库存减期初库存，核对流转后再归一 | 两次库存读数、计量或检尺核对、来源及退回或损失凭证 |
| cp_inputs | well_operations | 可归属的公用工程和材料使用 | measurement_record | 计量仪表或库存编号、场址与资产、来源与交付状态、原读数和单位、期初期末库存、账单、活动占用或因果驱动量、过程和日期 | 将分表及材料或燃料台账与覆盖活动核对。业主供应与运营商外购均仅计一次。拆分混用表读数并保留对应设备凭证。 | 原单位；按交换采用 kWh、m3 或 kg | 每计量时段或每次交付，并进行期间核对 | 同一生产与签收批组 | 符合范围的设施、井及供应接口 | 按每一原子交换分别核算匹配数量，归一至每 1 kg 参考流 | 校准记录、账单、库存、活动和归属核对 |
| cp_fuel_sources | well_operations | 外购燃料、内部使用气体与实际源活动量 | 燃料、设备及库存台账 | 批组及资产标识、场址、日期、供应来源、燃料等级和掺混比例、批次碳来源及各组分份额、密度、气体状态及组分、适用的硫含量及热值基准、库存、接收、调拨、未用退回、计量点及设备供给燃料量、燃烧状态及实际燃烧时段、计量后回流、旁路、排液、吹扫、未点燃时的供给量及其他未燃烧量及去向、时长、负荷或功及控制 | 将实际燃料记录与设备及时段匹配。核对库存和流转，将计量的燃料供给按所选因子边界与实际源活动量匹配。单独追踪计量后未燃烧路径及损失去向。识别场内调配气并核实提供方数据集覆盖。 | kg、规定状态下 m3、MJ、h 或实测功 | 每次交付、计量时段或损失事件，期末核对 | 匹配生产、库存和签收的批组 | 纳入的燃料供给接口及排放源设备 | 每 1 kg 参考流 | 计量、规格或代表性化验、库存核对、设备负荷及提供方边界 |
| cp_gas | well_operations | 伴生气去向 | balance_record | 相态来源、日期、气体流量计、状态与组分、适用时的期初期末库存、首道接收方、有益利用证据、场内消耗或回流、火炬及放空量、可归属的逸散估算、不确定性 | 将各项独立观测或有记录的气体去向换算至共同相态基准后核对。可用气交付须有首道接收确认。排放关联独立的物种依据，并将转移台账与来源记录核对。 | 申报基准状态下的 m3；仅凭兼容的实测换算资料采用 kg | 每计量时段、事件或签收 | 同一可归属批组及申报日期 | 纳入的分离设施、已观测场内气体路径及首道接收方 | 分配前闭合气体去向账，确认的外部产出仅计一次 | 计量记录、代表性样品、接收确认、来源及去向不确定性 |
| cp_water | well_operations | 采出水去向 | balance_record | 流标识、数量及基准、必要时的匹配密度、来源、期初及期末库存、内部转移、管理去向、签收及申报时的实际有益利用、适用时的排放数据 | 核对场址台账、匹配的计量值及签署的转移或接收记录。核对库存和内部管理。申报直接排放时，另行核实监测物种和受纳环境。 | kg；如有换算，保留 m3 及密度 | 每一计量或签收时段及期末库存 | 同一可归属批组，含期末库存 | 纳入的采出水系统及首道接收方 | 分配前按去向闭合，只将真正跨界的数量记录为输出 | 场址计量或称重记录、接收资料、废物状态和实际用途或排放凭证 |
| cp_tank_residuals | well_operations | 油泥与单独管理的含油废水 | 储罐、排水、库存及托运台账 | 源井或储罐及批次、日期、废物身份与状态、库存及转移、毛重皮重及净重或实测体积和匹配密度、内部路径、回收油、首道接收方、实际接收处理或处置 | 将实测量与交接凭证匹配。核对各独立废物路径、接入采出水管理的液体、回收油及待处置废物库存。 | kg，使用体积换算时保留原体积和密度 | 每次清出、转移、签收及截止库存盘点 | 按来源及库存期间匹配已闭合签收批组 | 边界内储罐、独立排水及有记录的废物接收方 | 每 1 kg 参考流 | 称重或相容换算依据、储罐与排水台账、转移及接收凭证 |
| cp_emissions | well_operations | 分物种直接排放 | 源测试、调查、运行及计算台账 | 井及批组、排放源、排口、事件或时段、物种及受纳环境、实测质量或活动量及单位、设备类型和负荷、燃料等级及组分、控制及覆盖、火炬进气组分与流量及点燃状态、放空及泄漏观测、储罐类型、周转量、压力和温度、蒸气或液相化验、回收路径、方法和版本、误差与检出覆盖 | 使用代表性实测或按来源与工况匹配活动量和因子或模型。核对捕集、回收、放空、泄漏及燃烧路径，避免重叠。未检出与未覆盖来源分别记录。 | 按物种计 kg，保留匹配因子的活动单位 | 每个测量时段、调查或有证据事件 | 同一匹配批组并标明覆盖及缺口 | 纳入的资产及实际受纳环境 | 每 1 kg 参考流 | 已核验测试、化验、原始活动量、模型及因子出处、控制及不确定性 |
| cp_allocation | well_operations | 共用负荷归属 | allocation_record | 直接与共用源记录、产出权属及去向、计量仪表编号和时段、因果计量、因子和敏感性情景 | 将拆分与剩余分配因子核对至原始数据，并披露替代情景。按源编号核对业主与运营商的清单。 | 原始单位及无量纲份额 | 期末及每次分配基准变更时 | 同一闭合批组 | 受影响的全部边界内设施及用途 | 直接及共用归属合计与未分配台账相符 | 分表或其他因果数据、拆分前总量、因子及替代结果 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| net_custody_ticket | crude_handover | 采用已核验的单据净质量。称量时，以匹配的装载毛重减去皮重和同一基准下独立实测的非原油质量得出净原油质量。体积法以标准净原油体积乘同一参考温度、压力下的实测油密度求净原油质量。若起始记录为标准毛体积，先按记录的基准仅扣除一次经证实的水与沉积物及适用的非原油部分，再乘以密度。若混入的稀释剂超出所申报的原油基准，保留相应实测扣除证据。乳状液毛质量、仅有 API 度、名义桶至千克换算或通用含水率均不足以确定净原油质量。 | cp_custody | 按单据计算的验收净原油 kg | ecfr-oil-measurement |
| cohort_and_stock | crude_handover, service_output | 归一前以同一基准核对期初净原油库存加新增符合范围的净油及有据回流，等于期末净库存加对外交接的净油及已观测移出或损失。撤销签收以关联的修订单冲销。合并重复单据或替代单据，仅采用已验收部分。拒收、返工和退回量保留在库存和去向台账，首次有效验收交接仅计一次。将可独立归属的库存及其负荷转入相匹配的签收批组。排除无关期初批次，未取得合格签收的期末批次递延。混储归属或库存不平衡尚未解决时暂缓归一。 | cp_contract; cp_custody; cp_oil_stock | 已闭合库存与签收批组 | ecfr-oil-measurement; sec-arete-2011 |
| cohort_normalization | 所有清单行 | 将匹配的唯一首道签收验收净原油千克数相加作为分母。分母须为有限正值。完成有依据的分配后，将同一匹配批组每一项有证据且可归属交换总量除以该分母。正常延误、未通过验收及复验的合格范围内负荷纳入匹配台账，或追溯至递延库存。另行核对原油实物交接总量与原始分母一致。 | cp_custody; cp_oil_stock; cp_inputs; cp_fuel_sources; cp_gas; cp_water; cp_tank_residuals; cp_emissions; cp_allocation | 每 1 kg 参考流的交换量 | ecfr-oil-measurement; ec-pef-multifunctionality |
| gas_and_water_reconcile | gas_resource, gas_handover, water_for_use, water_for_management | 分配前独立核对各相。将计量入流和库存变化与有证据的可用交付、内部消耗或回流、废物管理、放空量或火炬气量以及其他适用实测损失核对。各气体记录换算至统一的实测或已记录相态基准，必要时采用特定样品对应密度将水量换为可比质量。不得以行政处置代码替代实测去向。 | cp_gas; cp_water | 独立气体与水去向平衡 | ifc-onshore-oil-gas; epa-oil-gas-sources; epa-produced-water |
| fuel_supply_and_activity | diesel、purchased_fuel_gas 和内部使用的伴生气 | 按范围内每个设备源及时段采用实测或核对后的实际进入燃烧的燃料量。只有在计量点、下游平衡和运行记录能证实供给量与因子口径上的燃烧活动量相符时，才直接使用供给计量量。适用时从供给量中扣除下游旁路、未燃烧的排液或吹扫、计量后的内部回流，以及未点燃时供给且未燃烧的燃料。将这些数量分别记入互不重叠的库存、转移、处置或排放路径。采用燃料平衡时，以期初存量加接收和转入量，再扣除期末存量、未用退回及单列的非燃烧去向或外部转出。各项扣除只计一次，无法归属的差额保留为未解决。按方法处理实际燃烧尾气中的未燃物种，适用的按燃料投入计的因子已计入同一影响时不再扣减。单独核对火炬进气和放空。上游供应计入可归属外部供应燃料的使用量及有记录的可归属非燃烧损失，剔除未用退回、结转和其他批组。记录独立的损失去向，按排放方法所需的确切燃料投入或功基准采用实际燃烧活动量。直接建模燃烧时，关联仅含上游供应的数据集。提供方已覆盖特定源及时段的燃料供应和使用时，披露范围并仅计一次。场内调配伴生气记入气体平衡，不再作为外购供应。 | cp_fuel_sources; cp_gas | 按可归属资产和燃料分列的供应量和实际燃烧活动量及损失去向 | ifc-onshore-oil-gas; ipcc-stationary-combustion-2006; ipcc-offroad-combustion-2006 |
| tank_residual_fates | crude_tank_bottom_sludge、segregated_oily_wastewater、water_for_management | 各单独移交废物的质量采用净读数、毛重减皮重，或实测体积乘同一流及条件下的密度。按来源核对期初库存与产生量，以及移交量与期末库存。最终外运液体只归类一次：与采出水一并移交的罐底水计入受管理采出水流，单独接收的含油液体单列。回收油及清出物中油的份额按匹配净原油基准保留在原油平衡中。接收方按一个混合废物流接收时，按有证据的混合流计一次，实测子流仅保留在台账。 | cp_tank_residuals; cp_water; cp_oil_stock | 按实际路径区分的废物移交质量、保留库存及未核实差额 | ifc-onshore-oil-gas; epa-produced-water |
| flare_and_gas_releases | 火炬、直接放空、泄漏及回收来源 | 放空和泄漏采用实际排放实测量，或用有依据的释放气体质量乘各有证据的物种质量分数。火炬保留规定状态下的实测或可追溯估算进气量、实际进气组分、点燃与未点燃时段以及适用的破坏或燃烧效率和方法。采用匹配火炬方程或测试计算各物种实际排放量。直接旁路排放及未点燃时的排放与点燃时的火炬尾气分开。按方法边界核对进气所含 CO₂、由碳转化成的 CO₂、未燃甲烷及 N₂O。回收气作为内部转移跟踪至实际去向。各物种只在实际排口计一次。 | cp_gas; cp_emissions | 按物种及受纳环境区分、互不重叠的火炬尾气、放空及泄漏质量 | epa-oil-gas-sources; ecfr-oil-gas-release-methods |
| tank_air_releases | tank_benzene_air 及其他有证据的储罐排放物种 | 使用实际储罐类型、液体性质、条件、活动量与蒸气控制覆盖。将静置及作业损失与降压时可能发生的闪蒸分开。需要时采用单独且相容的闪蒸估算或实测。采用物种排放实测质量，或以排放蒸气总质量乘场址和工况匹配的采样或适用模型得出的物种质量分数。仅凭液相化验不能确定蒸气分数。捕集蒸气沿实际路径记录，合计排放前核对实测和模型分别覆盖的范围。记录未解析总量及其覆盖，披露物种依据缺口。 | cp_oil_stock; cp_emissions; cp_gas | 按可信物种及实际排口记录的储罐排放 | ifc-onshore-oil-gas; epa-ap42-organic-tanks-2026; ecfr-oil-gas-release-methods |
| combustion_co2_by_origin | fossil_co2_air、biogenic_co2_air | 对经核实的柴油掺混燃料，采用有记录的组分份额、含碳量及碳来源，保留部分生物源组分中的化石碳。按要求的基准，将各组分的实际燃烧活动量乘相容且按碳来源区分的 CO₂ 因子，或按有记录的碳平衡和氧化基准分别计算。模型以 kg C 表示燃料碳时，将氧化为 CO₂ 的碳质量乘以 44/12。采用有碳来源区分的实测，或依据实际燃料碳证据拆分尾气 CO₂ 实测量。碳来源份额仅拆分一次，无依据部分保留为未解决。伴生气中原有的 CO₂ 和伴生气燃烧生成的 CO₂ 均为化石来源。 | cp_fuel_sources; cp_emissions; cp_gas | 分别计算的可归属化石与生物源燃烧 CO₂ 质量 | ipcc-stationary-combustion-2006; ipcc-offroad-combustion-2006; ecfr-oil-gas-release-methods |
| direct_emission_totals | fossil_co2_air, biogenic_co2_air, fossil_ch4_air, nox_air, n2o_air, co_air, so2_air, combustion_pm25_air, tank_benzene_air | 对每个独立燃烧来源，采用有代表性的排放实测质量，或用实际活动量乘特定来源及物种的因子。匹配固定式或非道路类别、燃料、功率或工况、控制、运行模式及时段。按要求采用燃料质量、相容气体体积、与因子净热值或毛热值基准一致的热量，或功。只有所用方法要求且因子尚未包含控制影响时，才做控制修正。火炬、放空、泄漏与储罐分别采用适用于实际排口的方法。核对重叠后按物种、适用时的碳来源及受纳环境合计相容的 kg 数，以匹配批组归一一次。适用性未知或实测不完整时保留证据缺口。 | cp_fuel_sources; cp_gas; cp_emissions | 按物种和受纳环境计的不重叠期间质量及覆盖依据 | ifc-onshore-oil-gas; ipcc-stationary-combustion-2006; ipcc-offroad-combustion-2006; epa-ap42-stationary-engines; ecfr-oil-gas-release-methods; epa-ap42-organic-tanks-2026 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_service_chain | service_output | 核验已签运营委托、业主保留的产出权益、履约验收及独立于油气结算的服务费或收费。接收方须为业主或具备其书面授权。 | 合同、业主权益明细、运营期验收、账单及已验收首道计量单 |
| dq_comparable_mass | crude_handover | 使用经校准的计量，记录相容的基准状态和质量扣除。保留原值与换算量、取样记录、适用时的车辆或容器皮重以及计算不确定性。采用场址实际合同规格和适用计量规则。 | 校准、样品、读数、皮重、规则版本及接收签收 |
| dq_temporal_match | 所有清单行 | 使井、期间、库存、交接点及接收方标识可关联。分别记录计量归属及覆盖、证实未发生项、实测量、计算估算和覆盖缺失。采用与申报研究结论相符的代表性运营日期，并涵盖已观测中断。 | 有日期的记录、异常、覆盖情况和排除项登记册 |
| dq_environment | 场址交换 | 核对现场路径、库存、计量读数、直接排放和签收。提出实证区间时披露成对证据。不得套用通用的放空量、火炬气量、逸散量或采出水率。发生因果负荷分配时，保留原始总量及敏感性分析。 | 场址图、来源与去向登记、容差、原始来源和分配工作表 |

## 9. 校验规则

使用已编制的数据集前，执行以下检查。在研究记录中保留底层签署证据、实测证据或注明版本的证据，并说明仍未完成的检查。

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_service | service_output | 仅在具备完整的正常期受托运营、首道交接前的业主产权、实际服务验收及对应首道实物签收证据时确认适用性。无法区分运营报酬、权利金或销售收入，或无法分离自营份额时，应提交复核。 | unsd-cpc-3-notes; sec-south-texas-sonterra-2007; sec-arete-2011 |
| validate_net_receipt | crude_handover 和 service_output | 核对参考对象是按验收净原油衡量的 1 千克服务。以实际基准复算原始单据扣除项，排除重复及未解决或拒收部分，并核验有限正值的批组总量与同期库存和负荷核对。混储时须有区分来源的记录。未解决差异超过有证据支持的计量或方法不确定性时，暂缓建模。 | ecfr-oil-measurement |
| validate_fates | 场址伴生气、采出水及排放 | 核对气体、采出水和储罐废物台账，包括合并接收路径与保留库存。审核来源特定的燃料供应与燃烧活动区分、单位、物种、粒径及组分基准、受纳环境、控制及提供方范围。核实计量点位置、实际燃烧时段、可追踪的非燃烧路径及任何有证据柴油掺混燃料的碳来源仅拆分一次。将调配至火炬、放空和回收的气体与互不重叠的实际排放核对。认定路径未发生须有证据，并披露尚未核实的生产、库存、排放或接收覆盖。 | ifc-onshore-oil-gas; epa-oil-gas-sources; epa-produced-water; ecfr-oil-gas-release-methods; epa-ap42-organic-tanks-2026 |
| validate_burdens | 已归属交换及关联的业主清单 | 检查直接与共用归属合计能复原前景总量，并确认业主和运营商视图中的共用实物活动没有重复。校验敏感的共用分配并报告仍存的不确定性。 | ec-pef-multifunctionality |
| validate_native_identity | 参考产品和清单交换 | 确认数据集完整性前，应核实实际交换身份、流类型、状态、适用的受纳环境及属性与单位支持。缺失的 UUID 保持待解决。质量属性和单位组不能确定服务产品流的身份。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | 工作权益持有人的相容原油生命周期模型输入，或采用等效边界的场址服务分析。 |
| allowed_use | 对实际受托运营及实测首道场址交接建模，并披露共用负荷核算方式。 |
| excluded_use | 原油或天然气商品销售数据集、井开发或关闭服务、独立运输、炼制、其他油田路线，或交接点不匹配及混合业主和服务范围的比较。 |
| required_metadata | 职责与产权链、井批组和期间、计量及验收截止规则、质量状态、气和水路径、关联的供应数据集及共用负荷依据。 |
| required_quality_disclosure | 数据覆盖、校准与不确定性、重复或未通过的签收、保留库存、估算及未解决的身份或缺失数据、分配敏感性和排除的资产生命周期阶段。 |
| update_trigger | 运营委托、产权、井批组或生产路线、交接点、验收质量或计量基准、环境流路径或共产品归属发生改变。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-notes | official_guidance | [联合国统计司，CPC 3.0 版解释性说明，2025 年 6 月 30 日版，第 465 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 区分收费或合同运营他人开采单元及独立提供的开采支持服务。 |
| sec-south-texas-sonterra-2007 | literature | [South Texas Oil Company 与 Sonterra 合同运营协议，美国证交会附件 10.38，序言及第 2、6、12 条](https://www.sec.gov/Archives/edgar/data/1288946/000122752808000064/ex_10-38.txt) | 运营商为业主实施日常生产运营。按月开票的费用及报销与产出销售款分开。 |
| sec-arete-2011 | literature | [Arête Industries 2012 年向美国证交会提交的回复，附件 1，2011 年修订和重述的合同运营协议，序言及第 1、4 条](https://www.sec.gov/Archives/edgar/data/820901/000119312512407230/filename1.htm) | 独立合同佐证对业主既有资产持续开展实物运营、业主取得产出收益、联合作业结算及独立于报销的服务费。 |
| ecfr-oil-measurement | standard | [美国土地管理局，43 CFR 3174，第 3174.1、3174.5–6、3174.12 条](https://www.ecfr.gov/current/title-43/subtitle-B/chapter-II/subchapter-C/part-3170/subpart-3174) | 交接计量一手示例，支持定义、基准状态、水与沉积物调整及计量单据。采用建模场址适用的计量方法及合同。 |
| ifc-onshore-oil-gas | official_guidance | [世界银行集团及国际金融公司，《陆上石油和天然气开发环境、健康与安全指南》，2007 年，第 1.1 节，第 2–5、7–8 页及第 27 页](https://www.ifc.org/content/dam/ifc/doc/2000/2007-onshore-oil-gas-development-ehs-guidelines-en.pdf) | 陆上生产、燃烧与排放、伴生气及采出水路径，以及罐底油泥和含油废水的分开管理。 |
| epa-oil-gas-sources | official_guidance | [美国环保署，温室气体报告计划《石油与天然气系统：排放源》，报告类别](https://www.epa.gov/ghgreporting/ghgrp-petroleum-and-natural-gas-systems-emission-sources) | 支持相关直接排放的来源识别及重叠核查。具体是否发生及其数量以场址证据确定。 |
| epa-produced-water | official_guidance | [美国环保署，《油气开采排放指南》，涵盖废物流和采出水研究](https://www.epa.gov/eg/oil-and-gas-extraction-effluent-guidelines) | 定义采出水并区分受管理废物、有据有益利用和实际排放。须核实当地适用性及实物签收。 |
| ec-pef-multifunctionality | official_guidance | [欧盟委员会建议 (EU) 2021/2279，附件 I 第 4.5 节](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | 支持过程拆分、采用基础物理关系，以及对剩余共用负荷说明替代分配方法的依据。 |
| ipcc-stationary-combustion-2006 | method_factor | [2006 年 IPCC 指南，第 2 卷第 2 章](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_2_Ch2_Stationary_Combustion.pdf), 第 2.3.1.1–2.3.1.2 节及公式 2.1–2.2、第 2.3.3.4 节 | 固定源 CO₂、CH₄ 和 N₂O 的燃料与来源匹配活动量及因子基准，以及混合燃料的化石及生物源碳分列。 |
| ipcc-offroad-combustion-2006 | method_factor | [2006 年 IPCC 指南，第 2 卷第 3 章](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf), 第 3.3.1.1–3.3.1.2 节 | 在适用时按实际设备及燃料选择独立的非道路燃烧方法。 |
| epa-ap42-stationary-engines | method_factor | [美国环保署，AP-42 第 3 章，固定式内燃源](https://www.epa.gov/air-emissions-factors-and-quantification/ap-42-fifth-edition-volume-i-chapter-3-stationary-0), 第 3.2.3 节及表 3.2-1 至 3.2-3，第 3.3.3 节及表 3.3-1 | 适用固定发动机类别的 CO、NOₓ、SO₂ 及颗粒物核算。使用前核实设备功率等级、控制、燃料及粒径和组分口径。 |
| ecfr-oil-gas-release-methods | method_factor | [美国环保署，石油与天然气系统，40 CFR 98.233](https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-98/subpart-W/section-98.233), (j)、(m)、(n) 及 (z) 款 | 储罐及伴生气路径、火炬性能与 CO₂、CH₄ 和 N₂O，以及燃料燃烧的特定来源方法示例。仅采用相容的方法依据。 |
| epa-ap42-organic-tanks-2026 | method_factor | [美国环保署，AP-42 第 7.1 章，有机液体储罐，2026 年 6 月](https://www.epa.gov/system/files/documents/2026-08/c7s1_2026.pdf), 第 7.1.3.1、7.1.3.5 及 7.1.4 节 | 区分静置、作业及闪蒸损失，并规定单独物种的相容蒸气相核算方法。 |
