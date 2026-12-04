---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.fluid-power-equipment-manufacturing-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 客户自有气动直线气缸的委托总装

## 1. 范围与适用性

本规则适用于单独计费的车间总装服务，交付用于民用工业的全新常规气动直线气缸整件。委托方供应决定气缸成品身份的专用零件，包括缸体和活塞杆，并在整个工单期间始终保有这些零件和气缸成品的所有权。须以同一工单关联实物接收、独立服务费、首次通过约定的功能验收，以及成品向所有者或其指定接收人的实际交还确认。从计费记录核对币种、独立收费明细及服务范围。单凭交货凭证不能确认验收或所有权条件。[unsd-cpc3-2025; unsd-isic4-2812]

American Cylinder 将使用客户供料装配列为独立服务选项，并在气缸制造业务中列出增值分总成服务。其公开资料未明确客户供应的具体零件、外包交付物是否为完整气缸及单笔订单条款。Parker 记录了由认证经销伙伴完成常规气缸整件的组装和测试。Nason 独立证实其整件气缸在工厂完成组装和测试。Camozzi 记录了一项实际完成的业务，为民用生产线制造并发运一台全新气缸。这些技术对照资料支持装配、检验和发运环节，无法据此确认合格服务所需的费用或所有权条款。HÖHN 说明委托总成可使用客户供应件，并具有气动装配能力，未指明确切的单独气缸订单。上述证据共同支持制定候选方法，具体工单的服务分类须由该工单自身的记录证明。[american-cylinder-faq; american-cylinder-special; parker-express-2014; nason-pneumatic; camozzi-cylinder-case; hoehn-component-assembly]

CPC 3.0 第 88 部分涵盖对他方所有的实物投入进行的外包制造，成品归服务提供方以外的主体所有，服务价值以服务费计。流体动力设备制造服务子类引用该通则。ISIC 第 4 版 2812 类明确包含气缸制造。本规则限于上述完整气缸的总装，范围窄于相应 CPC 子类。气缸实体出库和交还应单独记录。[unsd-cpc3-2025; unsd-isic4-2812]

排除承包方自有成品销售、套件转售或单纯包装、仅制造零件、独立检验、维修与在位改装、液压缸、整机或起重设备集成、非流体动力用途的工艺阀制造、后续气源安装、交还边界外运输以及终端使用。排除军工、武器和用途不明的情况。本协议用于追溯已发生的作业，不给出工程、安装或测试操作方法。[unsd-cpc3-2025; unsd-isic4-2812]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.fluid-power-equipment-manufacturing-services |
| classification_refs | CPC 3.0 流体动力设备制造服务，较窄范围。采纳决定见清单与权威映射。 |
| covered_products | 使用所有者专用主要零件，单独计费组装用于民用工业的全新常规完整气动直线气缸，直至验收并实际交还。 |
| excluded_products | 商品销售、散装套件、单独零件制造、维修、改装、独立检验、液压产品、工艺阀、整机或起重设备集成、气源安装与终端使用。 |
| representative_product | 为有记录的民用包装线总装一台全新委托方自有的气动直线气缸，在整机集成前交还，计作一次服务。 |
| production_route | 承包方接收和保管、符合范围的车间装配及支持、记录功能验收及在车间授权交还实物。 |
| market_state | 按同一工单实际交还合格气缸时，单独计费的服务完成。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 使用所有者供应的新制专用零件完成总装，并将其自有的完整气动直线气缸交还。 |
| How much | 每台首次通过验收且实际交还的完整气缸仅计一次服务。 |
| How well | 同一工单和相应单件或可追溯子批须关联按事先约定功能要求记录的合格结果、经授权签署的验收和实际交还确认。 |
| How long or cycle | 自该气缸首次可归属的收料，至首次通过约定验收并实际交还的一次工单全历程，包含首次验收和交还前所有可归属的尝试。 |
| reference_flow_link | cylinder_assembly_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一台已验收并交还的气动直线气缸委托总装服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 物品数量单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 场址及交还报告时段, 工单及独立费用凭证, 委托方对投入与完整气缸的持续所有权, 可识别的气缸系列和版本, 民用用途, 零件谱系, 约定验收记录和授权交还凭证, 批组覆盖情况, 公用工程归属及残余物去向 |

每个计数单位代表一次已完成的制造服务。以千克单独记录交还的实物，并留存独立的数量和保管凭证。在核实兼容的原生服务流之前，记录产品流身份待定。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_first_handback | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 同一工单下有首次合格验收及此后首次实物交还凭证时，每台可识别气缸仅计一次。按单件或可追溯且互不重叠的子批核对部分交还。不计入不合格、在制、待交还或重复记录。 |
| shared_denominator | 所有清单行 | 所记录交换量的属性 | 每参考流的各行指定单位 | 匹配场址、气缸系列和版本、作业路线及交还批组。每项归属量仅除以一次 Q，即已验收且已交还气缸的去重正计数，并保留原始数量和计价单位。 |
| physical_net_mass | 委托方材料、气缸成品及残余物 | 质量 | kg | 采用有凭据的净质量，零件及完整气缸质量扣除包装和皮重。保留独立的保管件数，并按统一基准核对各零件和材料的质量。单凭件数不能确定净质量。 |
| power_and_air_basis | 车间用电和计量压缩空气 | 各自报告基准下的能量及体积 | MJ 和 m3 | 保留原始电量读数，按 1 kWh = 3.6 MJ 转换。保留仪表注明的空气体积参考条件，仅在证实体积使用同一基准时合并。空气体积与耗电量分别记录。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 在独立服务工单下，委托方自有的新制气缸专用零部件进入有记录的车间保管。 |
| starting_condition_role | foreground_boundary |
| product_classification_scope | 常规全新完整气动直线气缸的车间总装，直至同一工单下首次功能验收合格并实际交还。 |
| recursive_input_rule | 在既有实物谱系中记录客户零件转移、替换及场内流转。备料、在制或重复尝试不形成新的服务或第二次接收。单独委托的生产步骤保留其已核实的独立关联。 |
| upstream_dataset_requirement | 通过所有者模型一次计入零件前序生产与另行划界的运输。在已记录的接口关联实际外购公用工程生产或废物处理。核对委托方和承包方模型间的转移材料及专用或自供公用工程负荷。 |
| disclosure | 声明实物转移点、所有权及费用证明、完成和交还记录、实际车间活动、公用工程供给边界及共用资源分配、库存和返工、各残余物流向、数据缺口及排除项。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_order | 符合范围的工单 | 要求实际合同和费用明细、委托方对实物投入和完整产出的所有权、保管接收和交还确认。向受托人交付须有授权且仍有委托方所有权的凭证。 | unsd-cpc3-2025; american-cylinder-faq |
| b_shop | cylinder_assembly | 纳入接收与备料、可归属的总装和支持活动、已执行的首次检验和功能检查、交还前重试以及合格交还所需的准备。以合格验收后的车间实物交接为终点。此后的运输单独划界。 | parker-express-2014; nason-pneumatic; hoehn-component-assembly |
| b_cohort | 交还及不成功的尝试 | 选定同一场址、系列和版本、路线及交还时段。将已验收件及可归属的已处置不合格件和损失追溯至该批组，包括有据可查的前期负荷。在制件和已验收待交还件结转。单列无法归属的负荷。 | ec-pef-2021 |
| b_fates | 材料和释放 | 区分合格件交还、未改变零件退回、不合格件交还、留存库存、废弃件、回收或处理转移与实际直接排放。对于有证据的直接环境排放，按已识别的物质和受纳环境分别增列清单行。 | ec-pef-2021; usdoe-compressed-air-2016 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| cylinder_assembly | 气缸委托总装及交还 | required | 纳入符合范围的工单及归属于该工单的全部接收、装配、功能验收和交还历程。 | foreground | cylinder_assembly_service |

### 过程：气缸委托总装及交还（`cylinder_assembly`）

#### 输入

##### 产品流

###### 委托方供给的气缸缸体（`owner_body`）

将收到的专用缸体单列为交换流，记录可识别批次及实测净质量，再将原始收货与领用或去向关联。

- 选定流：委托方供给的气缸缸体
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组交换量除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：american-cylinder-faq; american-cylinder-special

###### 委托方供给的气缸活塞杆（`owner_rod`）

将收到的专用活塞杆净质量单列，按工单保留可追溯的批次标识。

- 选定流：委托方供给的气缸活塞杆
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组交换量除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：american-cylinder-faq; american-cylinder-special

###### 委托方供给的气缸活塞（`owner_piston`）

单独活塞进入车间保管时采用。若作为不可分的已识别预装件交付，按该实物交换计一次，不重复计量活塞质量。

- 选定流：委托方供给的气缸活塞
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组交换量除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：american-cylinder-faq; american-cylinder-special

###### 委托方供给的气缸缸盖（`owner_head`）

用于实际物料清单中明确并单独领用的缸盖，与其他端部件或预装件分别记录净质量。

- 选定流：委托方供给的气缸缸盖
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组交换量除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：american-cylinder-faq; american-cylinder-special

###### 委托方供给的气缸后端盖（`owner_rear_cap`）

用于物料清单中单独列示和供应的后端盖，按实测净质量记录，避免计入缸体。

- 选定流：委托方供给的气缸后端盖
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组交换量除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：american-cylinder-faq; american-cylinder-special

###### 委托方单独供应的模制聚氨酯气缸活塞密封件（`owner_polyurethane_piston_seal`）

仅纳入材质和料号版本有凭证且单独领用的实际聚氨酯活塞密封件。活塞组件或密封套件已有部件随母件记录。

- 选定流：委托方单独供应的模制聚氨酯气缸活塞密封件
- 流属性/单位：质量 / kg
- 数量规则：将实际可归属净质量 kg 除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：parker-p1d-seal-options

###### 委托方单独供应的丁腈橡胶气缸缸体接合面 O 形圈（`owner_nbr_body_joint_o_ring`）

仅计合格气缸版本单独收料且有凭证、实际装在缸体接合面上的丁腈橡胶（NBR）O 形圈。与活塞杆密封件、活塞密封件和缸体随附密封件分开。

- 选定流：委托方单独供应的丁腈橡胶气缸缸体接合面 O 形圈
- 流属性/单位：质量 / kg
- 数量规则：将实际可归属净质量 kg 除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：parker-p1d-seal-options

###### Klübersynth AR 34-402 气动装配用合成润滑脂（`ar_34_402_assembly_grease`）

仅当装配记录独立证明实际领用和耗用了该具体配方时纳入。制造商描述的用途不证明具体订单批准或实际使用。预润滑缸体按有凭证的原供货边界核算。

- 选定流：Klübersynth AR 34-402 气动装配用合成润滑脂
- 流属性/单位：质量 / kg
- 数量规则：将实际可归属净质量 kg 除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：klueber-synthetic-pneumatic-grease

###### 委托方供给的气缸活塞杆密封件（`owner_rod_seal`）

按确认的零件身份和净质量记录实际活塞杆密封件，按材料和型式识别。其他单独进入保管的具体密封件应另列。

- 选定流：委托方供给的气缸活塞杆密封件
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组交换量除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：american-cylinder-faq; american-cylinder-special

###### 电力，交流电（低压，<1千伏终端供电）（`shop_power`）

实际采购符合已核实的低压终端供电边界时采用，纳入符合条件的场内空压份额。其他供电另列经核实的实际交换，避免总表和分表重复计量。

- 选定流：电力，交流电（低压，<1千伏终端供电） `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- 流属性/单位：净热值 / MJ
- 数量规则：可归属的批组交换量除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_electricity`
- 来源：usdoe-compressed-air-2016; ec-pef-2021

###### 外供压缩空气（`external_air`）

仅在压缩空气作为外部公用工程跨越前景边界时采用。按已证实的仪表基准计量，并连接供应方的供气清单。场内自制空气不计入本交换。

- 选定流：外供压缩空气
- 流属性/单位：体积 / m3
- 数量规则：可归属的批组交换量除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：usdoe-compressed-air-2016; ec-pef-2021

###### 新瓦楞纸板箱（`corrugated_box`）

若在交还时或此前实际使用，记录质量。可复用的委托方包装在保管和清单中保持可识别，其他一次性材料分别列项。

- 选定流：新瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组交换量除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：ec-pef-2021

#### 输出

##### 产品流

###### 一台已验收并交还的气动直线气缸委托总装服务（`cylinder_assembly_service`）

同一独立计费工单下，首次通过约定验收并实际交还后仅计一次。

- 选定流：一台已验收并交还的气动直线气缸委托总装服务
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-2025; parker-express-2014; nason-pneumatic

###### 已验收并交还所有者的完整气动直线气缸（`accepted_cylinder`）

记录实际交还气缸实物的净质量，按同一验收与交还记录匹配单件或互不重叠的子批，服务件数另行记录。

- 选定流：已验收并交还所有者的完整气动直线气缸
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组交换量除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-2025; parker-express-2014

###### 退回所有者的未用气缸缸体（`unchanged_body_return`）

有证据表明缸体以收货状态未使用退回时采用。核对收发并记录净质量。该保管转移不计入已验收服务件数。

- 选定流：退回所有者的未用气缸缸体
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组交换量除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-2025; ec-pef-2021

###### 退回所有者的不合格完整气动气缸（`nonconforming_cylinder_return`）

将为所有者处置而实际交还的不合格气缸总成单独记作保管转移，不计入 Q。实际废物转移须另有处理证据。

- 选定流：退回所有者的不合格完整气动气缸
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组交换量除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-2025; ec-pef-2021

##### 废物流

###### 废弃的完整气动气缸（`discarded_cylinder`）

仅在整件作为废物转移时采用。与不合格件实物交还分开，并记录实际接收去向，如有凭证的回收。

- 选定流：废弃的完整气动气缸
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组交换量除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：ec-pef-2021

###### 废铝气缸缸体（`aluminum_body_scrap`）

单独废弃已识别且材质经核实的铝制缸体时采用。记录实际净质量及经授权的去向。整件废气缸已含的缸体质量不得重复计入。

- 选定流：废铝气缸缸体
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组交换量除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：ec-pef-2021

###### 废瓦楞纸板（`corrugated_board_waste`）

单列已分类的废瓦楞纸板，记录其净质量和实际交接去向。继续周转使用的箱件保留在保管记录。

- 选定流：废瓦楞纸板
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组交换量除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：ec-pef-2021

###### 单独废弃的 Klübersynth AR 34-402 润滑脂（`discarded_ar_34_402_grease`）

仅计经独立称量、身份明确且由核实的废物接收方实际接收的废润滑脂。与未用退回、留存在产品内及已计入混合废物或报废缸体的同一润滑脂分开。

- 选定流：单独废弃的 Klübersynth AR 34-402 润滑脂
- 流属性/单位：质量 / kg
- 数量规则：将实际可归属净质量 kg 除以 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：klueber-synthetic-pneumatic-grease

###### 送处理的含油压缩空气冷凝液（`oily_condensate`）

仅在记录确认纳入范围的空压供给产生含油冷凝液且实际单独送处理时采用。归集有证据的车间份额，记录接收者和去向。观察到的直接排放按物质和受纳环境另列。

- 选定流：送处理的含油压缩空气冷凝液
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组交换量除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：usdoe-compressed-air-2016; ec-pef-2021

其他实际观察到的零件、耗材、公用工程、废物或直接排放物质，应分别增列原子交换，并注明实物身份、计量基准和去向。其他未改变零件的退回应按缸体退回同等精度记录。场内生成的空气体积作为内部活动记录。区分有证据的污染释放与一般台架用气排出。公开证据不足以给出符合条件批组的零件质量、车间耗能、空气用量、损失、合格率或废物量的可靠范围。采用实测记录，披露其不确定性以及实测为零或有依据认定不存在的项目。[ec-pef-2021; usdoe-compressed-air-2016]

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_direct_then_shared | 用电及其他经计量的共用资源 | 直接归集专用量，分开总表和分表中已经覆盖的重叠量。共用剩余量仅使用反映同一计量区间所有使用者实际消耗的物理驱动量分配，并涵盖无关工单。列出分配池、驱动量、覆盖程度和无法归属的余量。 | ec-pef-2021; usdoe-compressed-air-2016 |
| a_air_supply | 总装与已记录的功能检查 | 场内制气按互不重叠的专用及分配得到的压缩和空气处理用电一次入账。共用负荷可在同一体积基准下使用确能反映实际消耗的计量用气量分配。可归属的输配损失纳入一次，并单列未归属损失。外供空气按外购空气交换关联供应方清单。将已核实的场内输配损失纳入采购边界的空气体积核对。供应方清单边界之外实测的独立场内耗电才另行记录。 | usdoe-compressed-air-2016; ec-pef-2021 |
| a_rework | 失败尝试及在制品 | 重复作业和复测沿用原气缸识别码。可归属的已处置批组损失计入分子而不计入 Q。单列无依据的分配，将在制件和已验收待交还件连同负荷结转至处置发生时。 | ec-pef-2021 |
| a_custody | 合格实物、退还件及回收 | 服务为唯一参考流。记录委托方材料、不合格退还件和废物，不增加服务产出或预设回收抵扣。关联模型中仅处理一次实际废物处置及有证据的独立回收产品功能，并记录其处理方法。 | unsd-cpc3-2025; ec-pef-2021 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_gate | cylinder_assembly | 合格工单和实物交还 | 工单、所有权、检验及交还记录 | 场址、工单、所有权、服务收费明细及币种、零件版本、民用用途、零件收货、单件或子批、验收依据及结果、签署、授权接收人、保管交接日期 | 联结原始所有权、费用、验收及保管交接记录。以单件标识和原始事件键核对分批交还和重复记录。重试保留在同一单件记录下。 | item | 每次收货、尝试、验收及交还 | 各归属工单截至交还窗口或核实的最终处置的完整历程 | 所声明的车间及实物交接点 | 具备首次合格验收且匹配实际交还，每台仅计一次，得到 Q | 具体所有权条款、计费凭证、已记录的功能结果及授权接收人交还凭证 |
| cp_parts | cylinder_assembly | 委托方零件保管 | 物料清单、库存及称量记录 | 零件及版本、已核实材料、数量、批号、实际净质量、皮重、秤、流转、授权替代和所有权；单独密封件的位置、来源及构型版本、套件包含关系，润滑脂等级、期初期末库存、实际单独领用量、未用退回以及计量的留存或接收残余物 | 采用校准称量记录或在匹配基准下称重。逐件关联接收零件及替换件的实际领用、库存变化或去向。零件净质量排除可复用包装。 | kg | 每次收货、领用、退回和库存核对 | 批组完整活动历程及相应期初、期末库存 | 所声明的车间接收、存储和装配点 | 每参考流 | 批次及所有权链、校准读数和核对后的流转标识 |
| cp_handback_mass | cylinder_assembly | 完整气缸实物交还 | 交还重量和异常台账 | 单件、工单、合格或不合格状态、净质量、皮重、秤、保管转移凭证、接收方 | 为每份已签署的合格交还或其他授权退还匹配气缸净重。区分合格、不合格及待交还件。核对实物变动与独立的服务计数。 | kg | 每次实物交还或经核实的去向变化 | 批组完整历程，包括前期作业与交还窗口 | 所声明的车间实物交接点 | 每参考流 | 校准净重、保管交接凭证和异常记录 |
| cp_electricity | cylinder_assembly | 专用和共用的实际电耗 | 电表读数和分配台账 | 供电接口、电表层级、相互独立的读数时段、工单、台架和空压系统负荷、驱动量、受益作业及覆盖率 | 核对计量时段和总分表。将专用及共用电耗关联至车间生产与压缩空气供给，保留驱动量及未匹配电耗，再由 kWh 换算 MJ。 | kWh，换算为 MJ | 每个有记录的运行时段 | 与 Q 相同的历程，区分在制和损失 | 车间供电回路、车间作业和测试设备、场内气源站 | 每参考流 | 经核实电表、供给边界、时段匹配、覆盖及驱动量凭证 |
| cp_air | cylinder_assembly | 场内或外部供应的压缩空气 | 供给记录和空气计量台账 | 供应方或内部来源、计量接口、读数日期、体积及原始仪表基准、共用需求、实测供给损失、同期工单及关联电耗 | 按可归属的车间需求和时段核对计量。保留原体积基准，核实换算后才合并。区分外购气体交换与内部输配，并记录覆盖缺口。 | m3 | 每个计量时段或每份供应凭证 | 与 Q 匹配的活动历程及凭证覆盖范围 | 车间用气点和所属供给设施或外部交接接口 | 每参考流 | 计量校准或气体交接凭证、基准，以及损失与防重计的核对 |
| cp_residuals | cylinder_assembly | 耗材、包装、废物及观察到的排放 | 库存、废物及环境记录 | 明确的物质或材料、净数量、库存变化、匹配工单、残余物所有者、废物流、接收者或受纳环境及实际去向 | 耗材采用称量领用和核实退回记录。按实际测得数量、接收方、实际处理或排放途径，核对分类损失、实有空压站冷凝液和其他已观察释放。明确处理去向无凭据的情况。 | kg 或经核实的物质特定单位 | 每次领用、库存核对、废物交接或有记录的排放 | 批组完整历程，并匹配期初期末库存及单列未知项 | 所声明车间及外部处理接口 | 每参考流 | 校准称量或一次观测、经核实的处理收据或监测记录及去向依据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_eligible | cylinder_assembly_service | Q 是同一批组内首次经授权验收合格、其后匹配实际交还的气缸去重总件数。归一化前须确认 Q 大于零。 | cp_gate | Q 以及定量参考交换 1 item | unsd-cpc3-2025; parker-express-2014; ec-pef-2021 |
| normalize_exchanges | 所有清单行 | 先核对所有权、库存、计量和残余物，再将批组内每项可归属交换量除以一次 Q。保留原始值、单位及记录精度。 | Q, cp_parts, cp_handback_mass, cp_electricity, cp_air, cp_residuals | 各行按声明单位计的每参考流数量 | ec-pef-2021 |
| reconcile_custody | 委托方零件及实际产出质量 | 在共同基准和有依据的测量允许误差内，期初库存加接收量及有记录的新增量，应等于合格和不合格实物交还、未改变零件退回、期末库存、已证实废物及直接释放量之和。将润滑剂等其他新增物单列，报告未解释差额。 | cp_parts, cp_handback_mass, cp_residuals | 已核对的实物保管和材料账，以及未解释差额（如有） | ec-pef-2021 |
| reconcile_cylinder_grease_and_seals | owner_polyurethane_piston_seal; owner_nbr_body_joint_o_ring; ar_34_402_assembly_grease; discarded_ar_34_402_grease | 按物料清单位号及版本将单独领用密封件与库存、装配、退回及已核实去向核对。以实际领用 kg 扣减未用退回 kg 并扣除工位库存增加量，核对可归属耗用量；工位库存减少时加回相应减量。对经核实等级和已知供给环节只链接一次。将已用润滑脂核对到留存在产品、已记录的独立废物或其他实际去向。未解释差额保留为缺口。不得以装配用量或使用阶段漏损推定空气排放。完成对账后按现有规则归一化。 | cp_parts; cp_residuals; count_eligible | 归一化前各独立流的已核实可归属 kg | parker-p1d-seal-options; klueber-synthetic-pneumatic-grease |
| reconcile_utilities | 用电及压缩空气 | 将可归属电量 kWh 乘 3.6 得到 MJ。直接归集专用量，按各使用方在该时段的驱动量占同一非零驱动量总计的比例分配共用余量。核对两个归集池的供给总量并单列损失和未解析余量，仅按实际供气方式计入清单。 | cp_electricity, cp_air | 可归属电耗、符合条件的外供空气量及单列的场内活动体积 | usdoe-compressed-air-2016; ec-pef-2021 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_title_gate | 符合条件的工单和产出 | 要求同一收货、功能验收及实际交还具有经核实的所有权、独立费用和范围证据。报告无相应凭证的个案，并从合格服务计数中排除。 | 合同、费用明细或发票、保管记录、签署的检验结果和交还确认 |
| dq_material | 零件及其去向 | 按统一基准核对实测保管转移及残余量，控制在声明的测量不确定度内。核实各选定流的材料，并单列未知或无凭据的去向。 | 零件批次记录、校准称量、残余库存、承运或处置凭证及记录的差额 |
| dq_energy | 用电及空气 | 保持互不重叠的供给读数和一致的计量基准，记录分配覆盖率和待解析数量或损失。 | 经核实的仪表、供给说明、总分表读数、共用资源池和受益方驱动量 |
| dq_time | 归一化前景清单 | 纳入可归属的前期活动及已处置批组损失。对在制件和已验收但未交还件不计入当期分母。区分未能归属的量和有依据的零值或不存在情况。 | 批组台账、一次记录覆盖、期初和期末在制记录、不合格状态及覆盖异常 |

## 9. 校验规则

| rule_id | 适用对象 | 严重程度 | 规则 | 证据 | source_ids |
| --- | --- | --- | --- | --- | --- |
| v_eligible | 服务适用性 | error | 若缺少全新完整气缸总装、独立费用、有记录的民用用途、委托方持续所有权，或约定验收与实物交还的逐件对应关联，则该服务不符合范围。 | 工单、零件接收、授权及所有权条款、计费记录、测试结果及交还确认 | unsd-cpc3-2025; unsd-isic4-2812; parker-express-2014 |
| v_count | 参考数量和批组 | error | Q 须为正数，并与首次验收合格且已交还的去重单件或可追溯、不重叠子批核对一致。不得重复计数、把未交还或失败件计入 Q，或对在制件重复记账。 | 交还台账、计数与归一化记录、期间及去向核对 | unsd-cpc3-2025; ec-pef-2021 |
| v_custody | 实物流及损失记录 | error | 使用一致的净质量基准、明确唯一的材料责任归属。确认并解决超出所记录测量允许误差的差异。废物去向与保管交还分开记录，适用而未测量的材料损失或释放标记为证据缺口。 | 称量和保管台账、残余物记录、校准与对账 | ec-pef-2021 |
| v_utility | 用电及压缩空气 | error | 单位基准不符、电耗读数重叠、外购气体模型内的电耗重计、场内制气另列外购交换，均判为错误。明确记录尚未匹配的公用工程负荷。 | 电表层级、电量换算、体积基准匹配和公用工程分配记录 | usdoe-compressed-air-2016; ec-pef-2021 |
| v_no_defaults | 数量或标识 | error | 原生流身份、前景数量及所用换算须有可核实的来源。记录未确认的身份或缺失场址证据，并暂缓据此发布或作出资格认定。 | 身份核实记录、匹配计量及不确定性披露 | ec-pef-2021 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 独立委托总装服务的前景单元过程，直至验收及实际交还，另记委托方材料的保管与转移。 |
| downstream_use | 关联声明的所有者上游材料清单、独立运输以及下游使用或安装。仅一次关联实际公用工程和外部处置。 |
| allowed_use | 追溯承包方服务清单，以及在所有权、场址路线、验收状态、时期、零件边界和公用工程分配一致时开展的前景审查。 |
| excluded_use | 气缸单独的全生命周期足迹、性能或工程规格、产品安全认证、现场集成、寿命推断或边界不匹配的比较声明。 |
| required_metadata | 场址、报告时段、气缸系列和版本、有记录的民用用途、工单及所有权、收费基准、适用性和实际交还凭证、匹配批组、功能结果索引、公用工程边界及实物转移的所有权。 |
| required_quality_disclosure | 实际记录覆盖范围、核对及不确定性、不合格和在制状态、测试及公用工程归属、各废物去向、未解决的流身份、数据缺口及范围外的关联要求。 |
| update_trigger | 会影响适用性或清单的零件系列或版本、费用或所有权条款、交付节点、车间、装配活动、供气边界、物理分配方法或残余物去向的变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，第 473、482 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=482) | 第 88 部分实物投入和产出所有权及独立费用原则，区分流体动力设备与其他泵、压缩机、龙头和阀门子类。 |
| unsd-isic4-2812 | official_guidance | [联合国统计司，ISIC 第 4 版 2812 类流体动力设备制造](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2812) | 明确涵盖气缸并排除非流体动力用途泵和阀的产品范围。 |
| american-cylinder-faq | literature | [American Cylinder，常见问题第 5 项](https://www.americancylinder.com/faq.html) | 客户供件装配服务选项的一次证据，并区分承包方代为采购的选项。 |
| american-cylinder-special | literature | [American Cylinder，定制气缸](https://www.americancylinder.com/special-design-cylinders.html) | 气缸制造背景和增值分总成服务，尚无委托方自有完整气缸具体订单证明。 |
| parker-express-2014 | literature | [Parker，快速气缸服务公告 PDE2570LLUK-Service，2014 年 6 月](https://www.jjairsystems.co.uk/wp-content/uploads/2015/06/express-parker-cylinder-service.pdf) | 认证经销合作方对常规完整气缸的装配和测试，不据此推断所有权或收费。 |
| parker-p1d-seal-options | literature | [Parker P1D Series, PDE2570TCUK](https://www.parker.com/content/dam/Parker-com/Literature/Pneumatics-Division-Europe/PDE-Documents/Cylinders/Pneumatic-Cylinder---P1D-ISO-Series---Catalogue-PDE2570TCUK.pdf), 第 16、53 页 | P1D 区分聚氨酯活塞密封件与丁腈橡胶 O 形圈。接合面位置、材质和单独领用须有相符的物料清单凭证。 |
| klueber-synthetic-pneumatic-grease | literature | [Klüber Lubrication, AR 34-402](https://www.klueber.com/de/en/products-service/products/kluebersynth-ar-34-402/9909/) | 确认一种以钙皂稠化的气动用合成润滑脂，不证明现场使用的批次、用量和去向。 |
| nason-pneumatic | literature | [Nason，ISO 气动气缸](https://www.nasonptc.com/products/cylinders/pneumatic/iso-15552/) | 独立制造商证实完整气缸的工厂装配和测试。 |
| camozzi-cylinder-case | literature | [Camozzi Automation UK，全新定制气缸案例](https://www.camozzi.co.uk/case-studies/custom-pneumatic-cylinder-prevents-ps4-3-million-downtime-at-pharmaceutical-manufacturer) | 民用生产线全新气缸的实际组装和发运，具体所有权及费用仍以工单为准。 |
| hoehn-component-assembly | literature | [HÖHN，零部件总装](https://www.hoehn-praezision.de/en/areas-of-expertise/processes/component-assembly/) | 可使用供给件的完整总装及气动总成装配和测试能力，未列明独立气缸工单。 |
| usdoe-compressed-air-2016 | handbook | [美国能源部，《提高压缩空气系统性能》第 3 版，资料表 10](https://bptraining.ornl.gov/wp-content/uploads/2022/09/Compressed-air-sourcebook-by-DOE_3rd-Edition.pdf) | 计量边界、匹配电耗和空气流量凭证、仪表参考基准及供给损失识别。 |
| ec-pef-2021 | method_factor | [欧盟委员会建议 (EU) 2021/2279，附件 I 第 4.4–4.6 节](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | 前景一次计量数据、物理分配及废物去向的区分。 |
