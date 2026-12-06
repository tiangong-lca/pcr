---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-electrical-equipment-manufacturing-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 外置交流转直流电源适配器委托装配

## 1. 范围与适用性

本规则适用于在工坊内受托有偿装配带外壳的全新完整外置交流转直流开关电源适配器，成品具有一路稳压直流输出。委托方提供已标识的印制电路板、约定装配环节所需电子元件及配套外壳等主要实体投入，并持续拥有主要投入和成品。加工方完成组装和收尾，使适配器可作为独立于用电设备的指定电源接受验收。核对实际加工协议、委托方的来料和所有权记录，以及装配和交还记录。同一订单须能追溯到加工费及对应的发票、结算单或同等凭据。由委托方指定、加工方自行购买并持有所有权的部件不能证明这一来料加工模式。[unsd-cpc3-notes-2025; honor-prospectus-2020]

CPC 第 88 部规定，按主要加工投入、制成品的所有权及实际加工费识别委托制造交易。按该部与 ISIC 第 4 版的对应，本范围内的完整固态稳压电源属于其他电气设备制造服务。ISIC 2790 明确包括稳压电源，且 2710 明确将固态变流器归入 2790。实体适配器属于 CPC 货物子类中静止式变流器的部分。深圳欧陆通 2020 年招股意向书披露了委托方发料、加工费核算和外协成品适配器入库，并将外协板件工序单列。文件同时记载了所有方验收入库前的检验。披露的生产规模超出本规则的具体装配范围，无法作为场址清单系数。招股意向书将外协成品装配分为电路板组装及外壳组装，并披露委托方发出印制电路板、元器件及结构件，由委托方收回成品并办理库存商品入库。每笔纳入订单仍须核实电路板实际来料状态、合同及验收。[unsd-cpc3-notes-2025; unsd-isic4-other-electrical; unsd-isic4-distribution; unsd-cpc3-static-converters; honor-prospectus-2020]

排除加工方销售成品适配器，单独组装电路板，单独出售外壳或电源线，仅打印或测试，维修或翻新，仅进行配置，以及下游整机装配。排除元件级半导体变流器、变压器、开关设备及配电控制装置、服务器内置电源、直流转直流电源、独立电池充电器、不间断电源、现场安装和使用。仅将用电设备作为应用背景记录。[unsd-cpc3-notes-2025; unsd-isic4-other-electrical; unsd-isic4-distribution; honor-prospectus-2020]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-electrical-equipment-manufacturing-services |
| classification_refs | CPC 3.0 其他电气设备制造服务下的较窄路线。服务所属活动为 ISIC 第 4 版 2790。适配器实体是单独货物子类中的静止式变流器。见清单及数据源。 |
| covered_products | 以客有印制电路板、指定电子元件及配套外壳为主要投入，在工坊内首次有偿装配全新完整的单路输出外置交流转直流适配器。 |
| excluded_products | 适配器销售、未完成的板件或元件作业、旧品维修、上游部件制造、其他电源设备制造、单列物流、现场安装与使用。 |
| representative_product | 一件可追溯的带外壳适配器，接收交流电并向独立用电设备输出稳压直流电，经委托装配后作为完整新品交还所有方。 |
| production_route | 接收并核对客供件，完成电路板和外壳的组装及加工方检验，再核对实物交还和所有方首次验收。 |
| market_state | 同一订单的全新制品首次交还并验收，至此完成有偿制造服务。制品属于客有实体转移。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 工坊内按委托方指定配置有偿装配外置交流转直流电源适配器。 |
| How much | 一件可唯一识别且首次装成的完整适配器对应的一次已验收装配服务。 |
| How well | 交还制品符合约定的完整配置，所有方按约定检验及功能放行证据记录首次验收。 |
| How long or cycle | 从工坊收料到首次记录实物交还和所有方验收的一个订单周期，纳入验收前可归属的加工方纠正作业。 |
| reference_flow_link | accepted_adapter_assembly |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的外置交流转直流电源适配器委托装配服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 订单和型号修订号; 序列号或批号及单件放行识别码; 单列加工费及装配和交还过程中的所有权; 印制电路板、所需电子元件及外壳标识和收料状态; 实际供料分工; 工坊及报告期; 适配器配置和检验准则修订号; 首次实物交还和验收合格的凭证; 已结案核算组件数; 拒收和退回去向及在制品; 能源和物料计量覆盖情况。 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| accepted_service_count | accepted_adapter_assembly | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 每件符合范围的制品在首次实物交还且所有方明确验收合格后仅计一次。使用订单及序列号或可稽核的批次单件验收标识去重。N 大于零方可归一化。失败、待定和取消件均不计入 N。 |
| workshop_electricity | workshop_electricity | 能量 | kWh | 记录纳入范围的装配、检验和可归属共用活动的实际用电。仅在需要以 MJ 表示时按 1 kWh = 3.6 MJ 换算。铭牌额定值和功能测试读数与场址实际用电分开记录。 |
| physical_mass | 所有保管交接和剩余物 | 质量 | kg | 按部件或成品配置称量去皮净质量。同批实测单件质量可乘以该批经核对的数量。制品和包装单独计量，服务件数独立于质量。 |
| matched_normalization | 前景交换 | 各交换行规定的属性 | 各行单位 | 每项交换只除以一次对应的 N，保持结案核算组、工坊、产品配置和板件来料状态一致。保留注明日期的验收记录和实物转移台账用于核对。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 同一订单下，加工方收取分别识别的客有印制电路板、其余所需电子元件和配套外壳。将板件收料状态记录为裸板、部分贴装件或待最终装配的已贴装板，并记录部件修订号和保管交接。 |
| starting_condition_role | foreground_boundary |
| product_classification_scope | 对客有主要实体投入首次装配完整的外置稳压交流转直流电源适配器，并按加工费结算。板件单独作业和自营制造具有不同的申报产出。 |
| recursive_input_rule | 同一可追溯核算组内跟踪内部移转、中间态适配器、退回纠正的拒收件和纠正后返件。已计作业仅结转一次。不同的前序制造环节仅按其实际接口进入模型。 |
| upstream_dataset_requirement | 保留客供电路板、单独发料的电子元件及外壳的数量、身份和来源，作为实物接口。所有方的完整制品模型仅连接一次各原始上游链。服务清单仅连接一次可归属的加工方供应品、工坊电力和剩余物处理。避免将成品适配器作为其首次制造的投入。 |
| disclosure | 说明主要部件的供料方及所有方、板件来料状态、各作业站点、检验与实物交还的先后、纳入的负荷及重要数据缺口对清单的影响。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| boundary_custody | adapter_contract_assembly | 从接收客供件开始，纳入实际收料检查、暂存、工坊内搬运、实际电路板装配或集成及外壳装配、可归属的抽排和局部辅助、工坊检验、纠正措施及交还所需包装。外壳制造及前序已完成的板件作业处于前景边界之外。同一合格委托订单中实际发生的板件装配计入一次。仅加工板件的独立订单不纳入。 | unsd-cpc3-notes-2025; honor-prospectus-2020; eu-ilcd-general-lca |
| boundary_first_acceptance | accepted_adapter_assembly; completed_adapter_return | 须有同一订单的完整新品实物交还和首次验收合格记录。以两者中较晚日期确认服务完成。若所有方在自身收货站点检验，使用结果判定服务件数。独立运输和独立收货实验室活动归入所有方模型。服务清单仅纳入加工方实际放行检验和合同明确约定且可归属的检验，记录地点并避免重复。 | unsd-cpc3-notes-2025; honor-prospectus-2020; eu-ilcd-general-lca |
| boundary_disposition | 客供材料、返工和剩余物 | 区分可用退回物、拒收后按原保管关系交还的制品、获准移交的废物及结案时留存的库存。各项实际基本流按具体物质和受纳环境介质单列，外送废物关联实际处理。记录有据的未发生情形或明确标记数据缺失。 | unsd-cpc3-notes-2025; eu-ilcd-general-lca |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| adapter_contract_assembly | 适配器委托装配、检验与首次验收交还 | required | 主要投入客有的有偿完整装配订单，且外置适配器属于同一可比结案核算组。 | foreground | accepted_adapter_assembly |

### 过程：适配器委托装配、检验与首次验收交还（`adapter_contract_assembly`）

在同一个核算过程中分别记录收料、电路板及外壳装配、加工方检查、纠正及交还。根据每块板件来料状态选用裸板或已贴装板投入行。本场址组装的中间态板件保持在过程内部。不同来料状态应分组统计，并仅对实有的具体交换适用清单卡。各项实际增加的部件、材料、载能品、包装、实测排放或剩余物去向各自单列。招股意向书支持识别制造及验收阶段，披露的核算记录区分了成品装配和仅加工板件的订单。该路线没有可转用的公开数量、检验用电、合格率和剩余物比例范围，实践中应使用场址记录。

#### 输入

##### 产品流

###### 单双面刚性印制电路光板（裸板）（`owner_bare_pcb`）

客供未贴装的单双面刚性裸板与原生流实际构造相符时使用。将批次、材料、板层类别和净质量关联至工单。各项不同的多层板或柔性板须独立记录。

- 选定流：单双面刚性印制电路光板（裸板） `b1ef3167-cee7-5ed1-bd78-984ef71812e3`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：将同组实际归属净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_parts_stock`
- 来源：honor-prospectus-2020

###### 多层陶瓷电容器（`owner_mlcc`）

仅当在订单内进行板件组装，且该类客供电容器单独领用时记录。使用对应批次的部件净质量和件数。随已贴装板一并收取的电容器仅计入板件质量。

- 选定流：多层陶瓷电容器
- 流属性/单位：质量 / kg
- 数量规则：将同组实际归属净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：honor-prospectus-2020

###### 乙醇型液态焊接助焊剂（`ethanol_soldering_flux`）

仅在实际物料单和成分资料证明现场工序单独领用乙醇型液体助焊剂时纳入。外购焊膏或已装配进厂板中已包含的助焊剂不另计投入。

- 选定流：乙醇型液态焊接助焊剂
- 流属性/单位：质量 / kg
- 数量规则：将实测或有凭证的可归属质量 kg 除以正值 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-power-supply-assessment

###### SAC305 焊膏（`solder_paste_sac305`）

仅在工坊有记录表明适用装配耗用了此牌号焊膏时使用。核对领退焊膏、实际附着材料和单列剩余物。其他合金牌号或配方单列为实际流。

- 选定流：SAC305 焊膏
- 流属性/单位：质量 / kg
- 数量规则：将同组实际归属净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：eu-ilcd-general-lca

###### 表面贴装印刷电路板组件（PCBA成品）（`owner_pcba`）

仅在客供的已装元件表面贴装板符合已核实原生流描述时使用，记录批次、修订号、来料就绪状态和净质量。若在同一前景过程中贴装，记录实际收取的板件和各具体元件，将制成板件保留为过程内中间品。

- 选定流：表面贴装印刷电路板组件（PCBA成品） `19e4057c-9e0d-5f65-a453-3b31d6396865`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：将同组实际归属净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_parts_stock`
- 来源：honor-prospectus-2020

###### 空的模制适配器外壳（`owner_enclosure`）

配套外壳作为一件已成型且单独发料的空壳记录，同时注明材料牌号、净质量和部件修订号。单独发料的散件另列。

- 选定流：空的模制适配器外壳
- 流属性/单位：质量 / kg
- 数量规则：将同组实际归属净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：honor-prospectus-2020

###### 直流输出电源线组件（`dc_output_cord`）

按记录的配置纳入独立领用的电源线组件，注明零件号、材料及供料方。若其随输入板件集成，仅在板件质量中计一次。

- 选定流：直流输出电源线组件
- 流属性/单位：质量 / kg
- 数量规则：将同组实际归属净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：honor-prospectus-2020

###### 交还用瓦楞纸箱（`handback_carton`）

适用于工坊为本次交还实际耗用的一次性瓦楞纸箱。确认批次和等级，并与适配器分别称量。周转箱按其有据周转周期跟踪。

- 选定流：交还用瓦楞纸箱
- 流属性/单位：质量 / kg
- 数量规则：将同组实际归属净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：honor-prospectus-2020; eu-ilcd-general-lca

###### 电力，交流电（低压，<1千伏终端供电）（`workshop_electricity`）

有证据表明场址终端电网供电符合本流定义的 220/380 V 低压交流时使用。计量可归属的装配、加工方放行检查和纠正的实际用电。核实上游过程供应方的供电组合和地理范围。其他场址供电边界应另选经核实的流。

- 选定流：电力，交流电（低压，<1千伏终端供电） `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：将该核算组归属 kWh 乘以 3.6 再除以 N，得到每个参考流的 MJ。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_shop_energy`
- 来源：eu-ilcd-general-lca

#### 输出

##### 产品流

###### 已验收的外置交流转直流电源适配器委托装配服务（`accepted_adapter_assembly`）

此参考产品流为有偿服务。同一合格制品仅在首次完整交还并验收合格时计一次。保留独立的实体适配器交还记录。

- 选定流：已验收的外置交流转直流电源适配器委托装配服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：1 item
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-notes-2025; honor-prospectus-2020

###### 已完工的外置交流转直流电源适配器（`completed_adapter_return`）

在约定的放行配置下，将客有验收制品记为保管转移，按可追溯的无包装去皮净质量计量。服务件数已由参考流记录。

- 选定流：已完工的外置交流转直流电源适配器
- 流属性/单位：质量 / kg
- 数量规则：将同组实际归属净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-notes-2025; honor-prospectus-2020

###### 归还所有方的未用已装元件适配器板（`unused_board_return`）

仅用于原领用的已装元件板保持未用且可用状态、实际交还所有方的情形。内部退库和最终废物交接另作记录。

- 选定流：归还所有方的未用已装元件适配器板
- 流属性/单位：质量 / kg
- 数量规则：将同组实际归属净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-notes-2025; eu-ilcd-general-lca

###### 归还所有方的拒收已装配适配器（`rejected_adapter_return`）

仅在拒收制品实际交还所有方且为该工单处置终点时记录为保管转移。拒收后暂时退回再纠正的，沿用原工单标识跟踪，核算组合计仅计最终实体去向。

- 选定流：归还所有方的拒收已装配适配器
- 流属性/单位：质量 / kg
- 数量规则：将同组实际归属净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-notes-2025; honor-prospectus-2020

###### 随适配器移交的已用瓦楞纸箱（`carton_handover`）

实体质量闭合涵盖包装时，记录随制品移交给所有方的瓦楞纸箱，关联同一投入纸箱身份，并从适配器净质量中排除此包装质量。

- 选定流：随适配器移交的已用瓦楞纸箱
- 流属性/单位：质量 / kg
- 数量规则：将同组实际归属净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：eu-ilcd-general-lca

##### 废物流

###### 单独收集的废乙醇型焊接助焊剂（`spent_ethanol_flux`）

用于有凭证、实际单独移交的废助焊剂。核实废物等级和移交时净质量。与捕集残余物、板上残留、未用退回和混入别股废物的残余物分开。

- 选定流：单独收集的废乙醇型焊接助焊剂
- 流属性/单位：质量 / kg
- 数量规则：将实测或有凭证的可归属质量 kg 除以正值 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-power-supply-assessment

###### 单独收集的废弃 SAC305 焊膏（`discarded_sac305_paste`）

仅在已核实牌号的未用或废焊膏经过计量且以单独废物移交时纳入。板件或整机废物已包含的金属不重复计入。

- 选定流：单独收集的废弃 SAC305 焊膏
- 流属性/单位：质量 / kg
- 数量规则：将实测或有凭证的可归属质量 kg 除以正值 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：alpha-sac305-disposal

###### 报废的已装元件适配器电路板（`board_scrap`）

用于分流后外送废物处理的已装元件板。记录所有方处置授权、净质量、是否拆出或从未装入、交接日期和实际接收方。仍在完整报废适配器内的板件仅随整件废物计量。

- 选定流：报废的已装元件适配器电路板
- 流属性/单位：质量 / kg
- 数量规则：将同组实际归属净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：eu-ilcd-general-lca

###### 送废物处理的完整拒收外置适配器（`rejected_adapter_waste`）

完整拒收适配器经授权报废并移交给有记录的接收方时使用。继续保管的拒收件和按原权属交还的制品分开记录。

- 选定流：送废物处理的完整拒收外置适配器
- 流属性/单位：质量 / kg
- 数量规则：将同组实际归属净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：eu-ilcd-general-lca

##### 基本流

###### 排入室外空气的乙醇（`ethanol_to_air`）

仅按实测排放质量或经过验证的组分平衡，以及实际排口记录，核算纳入工序中助焊剂使用和焊接释放的乙醇。控制后有组织排放与无组织排放按不重叠边界计量，已留存、收集或已销毁的乙醇分开。

- 选定流：排入室外空气的乙醇
- 流属性/单位：质量 / kg
- 数量规则：将实测或有凭证的可归属质量 kg 除以正值 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：sdapcd-soldering-operations

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| allocation_cohort | 装配负荷及损耗 | 将可直接归属的活动追溯到原适用件或批次，涵盖拒收、更换、复检和已发生作业的取消订单。仅对同场址、同型号且路线相容的结案订单组核算。未结案件记录在实际归属时仅结转一次。验收合格件数为零的结案组单独披露，无每件结果。 | eu-ilcd-general-lca |
| allocation_shared | 共用电力及辅助活动 | 优先按设备实测区间分拆。共用变动负荷采用观测设备电量或带有分工况实测负载的记录时长。共用基础负荷按同一时段有据的物理驱动量分摊，并将纳入份额、其他作业及未分配量与原电表核对。影响重大的驱动量假设需进行敏感性分析。 | eu-ilcd-general-lca |
| allocation_transfer | 客供投入、交还制品和废物 | 使客户保管交接及返还物均可追溯到所申报的服务和所有方。该实物接口不新增服务件数或共产品分配。计入获准处置的废物和实际处理，避免自动计入回收抵扣。仅在确有可售共产品时另行记录，并执行使用方研究已披露的多功能处理方法。 | unsd-cpc3-notes-2025; eu-ilcd-general-lca |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_gate | adapter_contract_assembly | 服务及实物交还 | 合同、保管及验收台账 | 加工订单、计费项目、结算单或发票、所有方及权属、型号和修订号、投入编号、发料凭证、作业阶段、单件或批号、出货及实收日期、检验及验收合格版本和日期、拒收或未结状态 | 按订单及单件或可核对批次连接合同、费用、发料、装配、实物交还及所有方验收，检查重复检验和批次冲销。 | item | 每单及每次处置事件 | 经记录的收料至最终处置，含日后验收的在制品 | 加工工坊和可对应的收货方确认 | 仅计同一结案组内唯一的首次验收合格件 | 注明日期的验收、可追溯的单件或批次对账、物料保管记录、实际费用凭证及审批授权 |
| cp_parts_stock | adapter_contract_assembly | 部件投入、存货及实体交还 | 库存、衡重及处置台账 | 期初、领收、回收或再发料、期末数量、状态、净重和皮重、衡器核查、装入部件、所有方、寄存返还及废物凭证 | 按部件表及批次关联板、外壳及实际附加件、衡重并核对原始领料和实体最终去向，归属总量除以 N。 | kg 和部件件数 | 每次领料、退料、关账或处置 | 同一核算组及其可归属的前期结转 | 工坊和可追溯的收货方或废物接收方 | 每参考流 | 衡器验证、供应方或实测批次数据、配套部件表、废物凭证及库存对账 |
| cp_shop_energy | adapter_contract_assembly | 实测制造及放行能源 | 带时间记录的计量及设备台账 | 电表标识、时段起止、读数、设备及产线、订单或批次、运行状态、共同负荷依据、计量重叠、场址供电 | 收集设备归属电表读数并与可追溯活动记录核对共用区间。汇总不重叠直接区间，仅加入一次已对账的共用份额。按原生电力流单位将批组电量换算为 MJ 后除以 N。功能测试输出读数单独作为符合性证据。 | kWh，换算为 MJ | 按计量区间及可归属的试验、纠正或检查 | 所有纳入活动的用电，包括可归属的前期结转 | 指定工坊和另行建账的约定外部检验站点 | 每参考流 | 原始电表读数、工况日志、覆盖和归属核查 |
| cp_residuals | adapter_contract_assembly | 实体剩余物及排放 | 处置和计量台账 | 批次、实体身份、净质量、保管或授权、去向、日期、处理关联、如有实测则记录物种和介质；真实助焊剂及焊膏等级、溶剂质量分数、单独领用或退回、废物净量、确认的留存及去除量、匹配排气量及时段、覆盖的单元和收集边界 | 以直接记录核对分流质量或实测排放量，按接收方凭证核对外送物。 | 按材料或物质记录 kg | 每次转运或实测期 | 该核算组全部适用活动和各项有据的剩余物接口 | 工坊、收货方及指定废物接收方 | 按实际送出材料或基本流身份汇总，排除内部回流重复量 | 检查记录、废物接收凭证、处置授权、计量证据或有依据的质量局限 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_first_count | 参考流分母 | N 为已结案组内同时具备实际实物交还和首次所有方验收合格记录的唯一适用件数量。N 必须大于零。 | 适用工单、单件或经稽核批次标识、实物交还和首次所有方验收 | 以 item 表示的验收合格装配服务件数 | unsd-cpc3-notes-2025; honor-prospectus-2020 |
| calc_exchange | 每件清单及保管交接 | 各项交换 i 的归属总量 A_i 只除以 N 一次。保留源数据单位。仅在需要时以系数 3.6 将 kWh 转为 MJ。缺失值保留未知。 | 不重叠的可归属观测量、匹配的 N 及原单位 | 每项实体交换相对参考流的用量 | eu-ilcd-general-lca |
| calc_component_balance | 耗用、交还件数及质量 | 将每批首次领收量与实际装入、退回所有方或未用返库、获准报废、适用时的有据排放以及结案留存量核对。按计量不确定度解释差额。核算组起始有合格期初结转时须单独识别。内部移动和更换去重。 | 批次领料、分状态观测的完整制品、未用退料、拒收物、废物、暂存库存 | 披露差额的部件及制品平衡 | honor-prospectus-2020; eu-ilcd-general-lca |
| reconcile_flux_residue_and_air | ethanol_soldering_flux; spent_ethanol_flux; discarded_sac305_paste; ethanol_to_air | 将现场批次与有凭证的进厂板装配状态关联。采用可靠的供应组成和实测领用、退回量，将实际进入工序的乙醇净质量与确认留存、独立残余物和收集或销毁量核对。采用代表性室外排放实测质量，或经验证的闭合组分平衡，覆盖控制后管道和有证据的无组织路径。用实测质量浓度计算时须对应气量及时段。未解释的残余量或库存差不能推定为乙醇排放。外购已装配板负荷不进入现场板件作业，其已有焊膏、助焊剂及废物不重复计入。归属原始量交由通用归一化计算。 | cp_parts_stock; cp_residuals; calc_first_count | 有独立去向依据的原始可归属 kg | epa-power-supply-assessment; sdapcd-soldering-operations; alpha-sac305-disposal |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_contract | 适用的服务 | 核实实际有偿制造订单，主要实体投入为客有且权属延续至交还验收。用带日期的同一工单记录确定验收完成及加工方的实际作业范围。 | 合同、发票或结算、权属和库存、批准的作业及两项边界记录 |
| dq_population | 参考流及交换 | 使用同一工坊及相容配置，保留型号修订和板件来料状态。结案组中各件及全部耗用资源均须纳入核对，含可归属的失败订单和纠正。说明无法对应的记录、时段缺口及影响。 | 组内对账、工单修订号、首次验收记录、拒收件和库存日志 |
| dq_meter_material | 能源和材料 | 验证电表及衡重基础，量化数据覆盖率、重叠、估计份额和材料差额。分别标记实测、计算、有证据的未发生和缺失。 | 原始计量时段、校验或交叉核对、供应方或去皮衡重资料、分配及不确定度记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validation_identity | 服务和申报单位 | 若无可识别加工费、主要板件、所需电子元件及外壳客供及交还制品持续客有的证据，则拒绝纳入工单。核实验收物确为完整的外置稳压交流转直流适配器。仅有检验记录不足以证实适用性。 | unsd-cpc3-notes-2025; unsd-isic4-other-electrical; honor-prospectus-2020 |
| validation_gate | accepted_adapter_assembly; completed_adapter_return | 将实物交还及首次所有方验收合格对应到同一标识下完整制品。验证适用件键值唯一且 N 大于零。排除被计为产出的暂扣、失败和重复件。日期不同时分别报告验收及交还日期。 | honor-prospectus-2020; eu-ilcd-general-lca |
| validation_balance | 电量及实体输出 | 将归一化交换量还原到源单位、活动时段及同一分母核对。确认交还与报废为互斥的最终去向，并按披露的计量不确定度验证外壳、电路板和成品台账平衡。记录缺口，证据不足时不声明完整。 | eu-ilcd-general-lca |
| validation_scope | 数据集使用 | 核实合并制品模型中的部件上游链、独立运输、所有方检验及废物处理各计一次。使用前标记未确认的原生身份或数量证据。说明场址和时间代表性及排除的环境介质。 | unsd-cpc3-notes-2025; eu-ilcd-general-lca |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 将一次符合范围的加工装配服务及对应物料保管接口连接至有代表性的所有方制品清单。 |
| allowed_use | 核查来料、验收范围和能源归属后，对已记录的同路线工坊及可比适配器配置进行门到门建模。 |
| excluded_use | 未连接客供投入的完整适配器摇篮到门供应、下游整机制造及使用、产品符合性或性能声明，以及同子类下其他服务。 |
| required_metadata | 场址和时期、型号和板件状态、委托方所有权和费用、申报过程及边界、首次验收件数、部件及输出保管基础、共用公用工程驱动量、处理及缺口。 |
| required_quality_disclosure | 报告核算组和记录，未核实原生 ID、未计量交换、实测及建模份额、库存及去向对账、证据覆盖缺口及重评限度。 |
| update_trigger | 主要投入权属、板件来料状态、放行配置、装配地点、计入的检验、拒收及剩余物去向发生变化，或重要物料及公用工程建模变化，或交还基础不再相容。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [联合国统计司 CPC 3.0 解释说明，2025 年 6 月 30 日版，印刷页第 473、482 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 第 88 部的权属、加工费用、活动分类对齐及服务子类。 |
| unsd-isic4-other-electrical | official_guidance | [联合国统计司 ISIC 第 4 版 2790](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2790) | 完整固态交流转直流稳压电源的活动归属，与元件级变流器区分。 |
| unsd-isic4-distribution | official_guidance | [联合国统计司 ISIC 第 4 版 2710](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2710) | 从配电设备、变压器和控制装置制造中排除固态变流器。 |
| unsd-cpc3-static-converters | official_guidance | [联合国统计司 CPC 3.0 子类 46122](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/46122) | 静止式变流器的货物描述及与加工服务的区分。 |
| honor-prospectus-2020 | literature | [深圳欧陆通电子股份有限公司 2020 年招股意向书，第六节，印刷页 1-1-91 至 93、1-1-97 至 100、1-1-108 至 111](https://static.cninfo.com.cn/finalpage/2020-08-03/1208116497.PDF) | 实际客供印制电路板、电子元件和结构件，加工费，与仅加工板件区分的成品装配，库存核算、检验和验收。 |
| eu-ilcd-general-lca | official_guidance | [欧盟委员会联合研究中心，ILCD 手册，生命周期评价通用指南详细版，2010 年](https://op.europa.eu/en/publication-detail/-/publication/325e9630-8447-4b96-b668-5291d913898e) | 前景边界、取舍、单元过程核算、分配及代表性证据。 |
| epa-power-supply-assessment | official_guidance | [U.S. EPA EPA/600/S-95/025](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=30003VL4.TXT), Manufacturing Process and Table 1 | 电源工厂实地观察到乙醇型助焊剂及废物移交。只在现场工序实际对应时采用。 |
| alpha-sac305-disposal | literature | MacDermid Alpha，ALPHA OM355 SAC305 安全数据表第 13 节及焊膏回收. https://www.macdermidalpha.com/sites/default/files/sds_pdfs/NA/248334_ALPHA%20ASSEMBLY%20SDS%20GHS%20UN_ENGLISH%20%28US%29.PDF#page=9; https://www.macdermidalpha.com/products/circuit-board-assembly/solder-recycling | 支持将有凭证的 SAC305 剩余焊膏单独纳入废物管理，实际具资质接收方及转移另行核实。 |
| sdapcd-soldering-operations | official_guidance | [San Diego County APCD, Soldering Operations](https://www.sdapcd.org/content/dam/sdapcd/documents/permits/emissions-calculation/soldering/APCD-Soldering-Operations.pdf#page=1), pp. 1–2 | 采用组分衡算并核实适用性；分别验证收集效率和去除效率。 |
