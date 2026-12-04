---
schema_version: 1
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.wine-manufacturing-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 从鲜白葡萄到罐内首次放行的委托酿造服务

## 1. 范围与适用性

本规则适用于收费将新鲜白葡萄酒酿造用葡萄加工为静止散装白葡萄酒的商业服务。委托方在整项作业期间持有投料葡萄及所产葡萄酒的所有权。酒庄在破碎压榨区接收葡萄并负责保管，在葡萄汁发酵前压榨葡萄，并完成罐内散装葡萄酒首次授权验收放行所需的合同酒窖作业。放行以签署批次状态变更并确认可交由委托方支配为准。储罐可留在酒庄，后续储存或运输属于单独活动。

CPC 第 88 类要求加工投入及产出由服务提供方以外的主体拥有，服务提供方收取加工费。索诺马县葡萄种植者组织的行业征费程序明确描述了委托方保留所有权的酿造情形。Mazza 的收费表分别列出白葡萄破碎压榨、酿造、储存及装瓶等独立收费。美国酒类与烟草税务贸易局（TTB）指南明确受监管生产方的职责，其许可培训材料也说明另一种委托酿造安排，在缴税或葡萄酒移出酒庄前由酒庄持有酒的所有权。仅凭委托加工名称、许可证、发票或保管凭证，无法证明所有权。须核验实际批次的已签合同、所有权条款、适用记录和放行条件。若罐内首次放行时酒庄持有酒的所有权，则该批次不适用。各来源分别证明此路径的不同要素，所述交易各自独立。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.wine-manufacturing-services |
| classification_refs | CPC 3.0 88182，葡萄酒制造服务，较窄范围。联合国统计司解释注释第 473、475 页。 |
| covered_products | 将委托方拥有的新鲜白葡萄酒酿造用葡萄收费加工为委托方拥有的静止散装白葡萄酒，止于罐内首次验收放行 |
| excluded_products | 自营生产的葡萄酒货品（对应静止葡萄酒归 CPC 24212）、自操设备或单纯设备租赁（相关不带操作员的设备归 CPC 7312）、仅破碎压榨、以供应的葡萄汁或葡萄醪为起点、红葡萄酒、桃红葡萄酒、起泡酒、加香或加强型酒、麦芽及麦芽酒制造服务（88183）、蒸馏酒制造服务（88181）及另行委托的单独装瓶服务（85400） |
| representative_product | 对指定罐中已验收且可由委托方支配的静止散装白葡萄酒提供的已完成酿造服务 |
| production_route | 破碎压榨区验收、压榨、葡萄汁发酵、合同约定的放行前酒窖作业及罐内首次验收 |
| market_state | 在实测放行条件下处于已标识储罐内的静止散装白葡萄酒，处于另行委托的陈酿、储存、装瓶或发运之前 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 完成合同约定的白葡萄加工服务，直至罐内首次验收放行 |
| How much | 交付净验收体积为 1 m3 的静止散装白葡萄酒的服务 |
| How well | 在罐内放行时，葡萄酒达到已声明静止散装白葡萄酒的经签署批次验收条件 |
| How long or cycle | 同一组匹配批次从葡萄验收入场追溯至首次验收放行，并核对期初与期末库存 |
| reference_flow_link | completed_white_wine_service |

| 字段 | 值 |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | 静止散装白葡萄酒首次验收放行委托酿造服务 |
| Reference flow property | 体积 `93a60a56-a3c8-22da-a746-0800200c9a66` |
| Reference unit group | 体积单位组 `93a60a57-a3c8-12da-a746-0800200c9a66` |
| Reference unit | m3 |
| Required qualifiers | 酒庄与地理位置, 委托方对葡萄和葡萄酒的所有权, 费用与作业范围, 品种或已声明的批次配比及年份, 批次与罐号的流转记录, 首次放行时间和验收证据, 静止散装状态, 实际放行温度与体积基准, 实测酒精度与合同质量条件, 排除的放行后作业, 废物和共产品去向 |

以验收葡萄酒体积计量服务。独立记录的实体葡萄酒是同一委托方物料转化后的产出。委托方物料平衡使用此记录，下游葡萄酒清单仅接入一次服务负荷。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| release_volume | 参考流 | 体积 | m3 | 首次放行时，用经校准的流量计或经校准的液位计与罐容表测定净验收液量。记录实际液温、时间、仪器、读数基准，以及如何排除酒泥、罐顶空间、暂扣或拒收液体及无关库存。 |
| volume_basis | 验收葡萄酒 | 体积 | m3 | 保留原始单位和实际测量条件，按 1 L = 0.001 m3 换算升。不同温度下的实测结果仅在依据实际葡萄酒和实测温度校正至同一声明基准并记录方法后汇总，否则分层报告。 |
| normalization | 所有交换 | 各交换适用的流属性 | 各交换适用的单位 | 各项可归属交换均除以同一批次组严格大于零的净验收放行体积（m3），保留分子单位。以净质量 kg 记录来料葡萄。保留残余物的湿基或干基和实测换算证据。对账所需的液体质量体积换算须采用对应批次和温度下的实测密度。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 在有凭证的破碎压榨区交接中，新鲜白葡萄酒酿造用葡萄由加工方接收保管。合同和批次台账证明委托方持有葡萄和所产葡萄酒的所有权。 |
| starting_condition_role | 委托方拥有并委托转化的实物投入 |
| product_classification_scope | CPC 3.0 88182 下收费制造白葡萄酒的子集，止于罐内首次验收放行。 |
| recursive_input_rule | 把同一作业内的葡萄汁和酒液流转记为内部转移。外购葡萄醪、外购葡萄酒以及已加工批次均无法证明符合鲜葡萄起点。同一可追溯作业的期初在制品仅承接一次此前已记录的服务负荷。 |
| upstream_dataset_requirement | 在保管台账中记录供应葡萄，并在扩展葡萄酒研究中披露葡萄园与进厂运输数据集或缺口。按实际供应方或去向连接公用工程、材料供应与废物处理。扩展模型纳入场内或第三方废水处理时，仅连接一次，并包括可归属的处理作业与最终排放。 |
| disclosure | 声明实测接收和放行、酒庄与年份、验收酒液规格、所有权证据、单位及温度基准、适用的酒窖作业、连接与排除阶段、废水路径和证据缺口。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_title_and_fee | 符合条件的作业 | 核验收费加工、服务商操作，以及委托方在至首次验收放行期间持续拥有葡萄与葡萄酒。单独记录生产或合规责任。区分酒庄自有酒与由客户自行操作的设备租赁。 | `unsd-cpc-3-0-explanatory-notes-2025`, `us-ttb-wine-application`, `us-ttb-wine-permits-2025`, `sonoma-winegrowers-custom-crush`, `mazza-custom-crush-fees-2025` |
| boundary_operations | 服务前景 | 纳入验收入场、酒精发酵前的破碎压榨、转罐、沉降换罐及有证据表明为首次放行所需的其他整理，同步纳入可直接归属的制冷、泵送、清洗、废物处置和返工。止于罐内签认首次验收放行。另行委托的陈酿、放行后的储存、装瓶及发运均处于边界外。 | `mazza-custom-crush-fees-2025`, `mazza-bottling-fees-2025`, `us-epa-wine-ap42-background`, `lbnl-best-winery-2005` |
| boundary_water | 工艺排水 | 在移交给单独建模的处理过程或本前景系统经证实的最终排口计量工艺废水。区分排入管网、外运处理、场内受控处理、回流及直接排放。尽可能分开生活污水、无关清洗水和清洁雨水；说明无法分开的份额。连接适用的场内外处理过程。排入管网或移交处理属于技术系统废物流。仅在实际环境排口计入有证据支持的各项具体成分基本流，并且处理负荷只计一次。 | `ca-water-board-winery-order`, `wa-ecology-winery-permit`, `awri-yarra-yering-wastewater-2025` |
| boundary_exclusions | 扩展葡萄酒清单 | 研究范围要求时，以对应过程建模入场前的葡萄生产和运输，以及放行后的物流、陈酿、包装、消费和生命末期。追溯所供应葡萄和服务各自的负荷，各计一次。 | `unsd-cpc-3-0-explanatory-notes-2025`, `mazza-custom-crush-fees-2025` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| toll_white_winemaking | 白葡萄委托酿造至罐内首次放行 | required | 已证明委托方所有权，收费加工覆盖破碎压榨区接收到罐内签认首次放行 | 单一整合的服务过程，在台账分标接收压榨、葡萄汁发酵、放行前酒窖作业和清洗环节 | completed_white_wine_service |

### 过程：白葡萄委托酿造至罐内首次放行（`toll_white_winemaking`）

即使只编制一个汇总单元过程，也应保留实际工序、批次、罐号和交换标识。内部流转的葡萄汁、葡萄酒和回收物保留在批次流转记录中，直到跨越前景边界。将实际燃料、外购热力、水源、添加剂、清洗剂、制冷剂、助滤剂、固体残余物和排放按实际交换逐项列出。收费项目或候选记录无法单独证明相应流已发生。按情况记录有证据的未发生项、单独标识的估计项或已披露的数据缺口。当前范围未建立可移用的产率、耗用、损失、排放或回收率区间。

#### 输入

##### 产品流

###### 新鲜白葡萄酒酿造用葡萄（`white_grapes_in`）

按称重凭证记录破碎压榨区验收的净果重，并保留来源批次、年份和容器皮重。将保管与所有权记录关联到这批葡萄。

- 选定流：新鲜白葡萄酒酿造用葡萄
- 流属性/单位：质量 / kg
- 数量规则：同一批次组中可归属的实测数量或有记录的派生数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`us-epa-wine-ap42-background`

###### 电网电力（`grid_electricity_in`）

纳入可归属的接收、压榨、泵送、制冷和清洗用电。使用分表读数，或将有凭证的实物分摊份额与场址总表核对。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：同一批次组中可归属的实测数量或有记录的派生数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`lbnl-best-winery-2005`

###### 市政饮用级清洗水（`municipal_wash_water_in`）

适用时纳入设备及作业区清洗用的市政供水。只计实测的新鲜补水量，其他水源另建实际流。

- 选定流：市政饮用级清洗水
- 流属性/单位：体积 / m3
- 数量规则：同一批次组中可归属的实测数量或有记录的派生数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`awri-yarra-yering-wastewater-2025`, `ca-water-board-winery-order`

###### 管道天然气（`natural_gas_in`）

可归属的边界内燃气供应量由实际燃用量与有记录的可归属未燃供应损失组成，在供应界面只计一次。核对范围外用量、未用库存或移交以及仪表至设备用量。保留实际燃料来源、体积条件和热值基准。前景单独建模场址排气和损失时，链接仅含供应阶段的背景数据。增加其他流前，核对外购热或覆盖更广的数据集已包含的环节。 仅归属实际服务于范围内酒窖作业的燃气热水设备。

- 选定流：管道天然气
- 流属性/单位：能量 / MJ
- 数量规则：可归属的有据供应能量（MJ）除以匹配的首次净验收放行体积（m3）。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`lbnl-best-winery-2005`, `epa-ap42-natural-gas-2026`

###### 活性干酿酒酵母（`dry_wine_yeast_in`）

若酒庄投入活性干酵母，使用实际领用质量，并保留产品规格和批次领用凭证。

- 选定流：活性干酿酒酵母
- 流属性/单位：质量 / kg
- 数量规则：同一批次组中可归属的实测数量或有记录的派生数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`us-epa-wine-ap42-background`

###### 氢氧化钠水溶液清洗剂（`sodium_hydroxide_solution_in`）

仅对应实际采购的氢氧化钠水溶液。按领用记录计入可归属到本作业的供货溶液质量，并保留浓度与退料记录。其他清洗剂单独记录。

- 选定流：氢氧化钠水溶液清洗剂
- 流属性/单位：质量 / kg
- 数量规则：同一批次组中可归属的实测数量或有记录的派生数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`wineaustralia-ryecroft-caustic`

###### 食品级二氧化硫（`sulfur_dioxide_in`）

仅记录实际直接领用的二氧化硫，以供货与投加记录确认物态及质量。亚硫酸盐或复配制剂需要单独的流与组成信息。

- 选定流：食品级二氧化硫
- 流属性/单位：质量 / kg
- 数量规则：同一批次组中可归属的实测数量或有记录的派生数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`us-epa-wine-ap42-background`

#### 输出

##### 产品流

###### 静止散装白葡萄酒首次验收放行委托酿造服务（`completed_white_wine_service`）

这是委托服务产出，以批次在罐内首次授权放行时的净验收酒液体积计量。

- 选定流：静止散装白葡萄酒首次验收放行委托酿造服务
- 流属性/单位：体积 / m3
- 数量规则：1 m3。
- 数值来源模式：固定参考数量（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc-3-0-explanatory-notes-2025`, `sonoma-winegrowers-custom-crush`, `mazza-custom-crush-fees-2025`

###### 验收合格的静止散装白葡萄酒（`accepted_white_wine_custody_out`）

记录罐内首次放行时可交由委托方支配的自有酒液，并使用支持服务计量的同一净体积、实际温度和验收凭证。将实体物料交接作为可单独追溯的保管信息保存，服务负荷只接入一次。

- 选定流：验收合格的静止散装白葡萄酒
- 流属性/单位：体积 / m3
- 数量规则：同一批次组中可归属的实测数量或有记录的派生数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc-3-0-explanatory-notes-2025`, `sonoma-winegrowers-custom-crush`

###### 退回的未达规格静止散装白葡萄酒（`offspec_white_wine_custody_out`）

仅在不合格酒液确系作为委托方物料退回且非废物去向有证据时记录。即使该退回仍收费，也排除在验收放行量之外。

- 选定流：退回的未达规格静止散装白葡萄酒
- 流属性/单位：体积 / m3
- 数量规则：同一批次组中可归属的实测数量或有记录的派生数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`sonoma-winegrowers-custom-crush`, `mazza-custom-crush-fees-2025`

###### 验收利用的湿白葡萄皮渣共产品（`pomace_coproduct_out`）

仅在已识别接收方验收了单独计量的湿压榨残余物、指定了产品用途并有状态凭证时使用。验收部分与弃置量分开。

- 选定流：验收利用的湿白葡萄皮渣共产品
- 流属性/单位：质量 / kg
- 数量规则：同一批次组中可归属的实测数量或有记录的派生数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ca-water-board-winery-order`, `oiv-viti-641-2020`

###### 验收利用的湿白葡萄酒发酵酒泥共产品（`lees_coproduct_out`）

仅用于单独计量且有产品状态及接收方验收证据的湿换罐酒泥。记录夹带酒液与含水基准，并与发酵前澄清固体分开。

- 选定流：验收利用的湿白葡萄酒发酵酒泥共产品
- 流属性/单位：质量 / kg
- 数量规则：同一批次组中可归属的实测数量或有记录的派生数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ca-water-board-winery-order`, `oiv-viti-641-2020`

##### 废物流

###### 弃置湿白葡萄皮渣（`pomace_waste_out`）

记录作为压榨皮渣单独弃置的果皮、籽和夹带果肉的湿基净质量。连接实际弃置或废物处理目的地。

- 选定流：弃置湿白葡萄皮渣
- 流属性/单位：质量 / kg
- 数量规则：同一批次组中可归属的实测数量或有记录的派生数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`us-epa-wine-ap42-background`, `ca-water-board-winery-order`

###### 弃置湿白葡萄酒发酵酒泥（`lees_waste_out`）

记录换罐移出并送废物处理的单独收集湿发酵沉积物。沉积物夹带酒液计入同一实测残余物。若实际进入工艺排水，随该路径记录，避免重复列为单独收集的废物质量。

- 选定流：弃置湿白葡萄酒发酵酒泥
- 流属性/单位：质量 / kg
- 数量规则：同一批次组中可归属的实测数量或有记录的派生数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ca-water-board-winery-order`, `wa-ecology-winery-permit`, `awri-yarra-yering-wastewater-2025`

###### 弃置的未达规格散装白葡萄酒（`wine_reject_waste_out`）

记录单独送废物处理的实测不合格酒液。排入工艺废水的酒液作为异常事件在废水台账中计入，避免再列一次处置流。

- 选定流：弃置的未达规格散装白葡萄酒
- 流属性/单位：体积 / m3
- 数量规则：同一批次组中可归属的实测数量或有记录的派生数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ca-water-board-winery-order`, `wa-ecology-winery-permit`

###### 移交处理的未处理酒庄工艺废水（`winery_wastewater_out`）

废物移交量采用可归属的排水或罐体计量并配套实际接收记录。混入排水的酒泥在此账内记录，避免再列固体废物移交。最终处理出水的排放按实际环境边界单独表示。

- 选定流：移交处理的未处理酒庄工艺废水
- 流属性/单位：体积 / m3
- 数量规则：同一批次组中可归属的实测数量或有记录的派生数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ca-water-board-winery-order`, `wa-ecology-winery-permit`, `awri-yarra-yering-wastewater-2025`

##### 基本流

###### 向空气排放的生物源二氧化碳（`fermentation_biogenic_co2_air`）

用具代表性的实测排气资料，或有依据的批次平衡法，计算实际排入空气的发酵 CO₂。区分生物源、残留及捕集份额，以及有独立证据的燃烧排放。

- 选定流：向空气排放的生物源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：同一批次组中可归属的实测数量或有记录的派生数量。
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`us-epa-wine-ap42-background`, `grape-must-fermentation-gas-2023`

###### 向空气排放的乙醇（`fermentation_ethanol_air`）

以专项排气数据或与该路径匹配并有记录的估算计入实际放行前乙醇排放，反映已实施的控制措施。保留活动数据及捕集证据。挥发性有机物总量与液体酒精度均不能证明乙醇排放质量。

- 选定流：向空气排放的乙醇
- 流属性/单位：质量 / kg
- 数量规则：同一批次组中可归属的实测数量或有记录的派生数量。
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`us-epa-wine-ap42-background`

###### 排入空气的化石源二氧化碳（`gas_combustion_fossil_co2_air`）

报告范围内设备实际燃用燃气中独立证据支持的化石碳产生的二氧化碳。将实测或燃料碳基准及氧化情况与实际源对应。具备实物证据的生物源部分单列。

- 选定流：排入空气的化石源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：可归属的出口物种质量（kg）除以匹配的首次净验收放行体积（m3）。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-ap42-natural-gas-2026`, `ipcc-gas-stationary-carbon`

###### 排入空气的生物源燃烧二氧化碳（`gas_combustion_biogenic_co2_air`）

仅在实物供应证据确认范围内实际燃气含生物源碳时使用。区分该燃烧二氧化碳、化石源燃烧及工艺排放。仅有合同声明无法证明实际燃料份额。

- 选定流：排入空气的生物源燃烧二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：可归属的出口物种质量（kg）除以匹配的首次净验收放行体积（m3）。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-ap42-natural-gas-2026`, `ipcc-gas-stationary-carbon`

###### 排入空气的燃烧甲烷（`gas_combustion_ch4_air`）

采用运行设备治理后的排气甲烷实测量，或适用于同一燃气与燃烧工况的独立燃用活动系数。燃气侧泄漏和放空另按实际证据核算。

- 选定流：排入空气的燃烧甲烷
- 流属性/单位：质量 / kg
- 数量规则：可归属的出口物种质量（kg）除以匹配的首次净验收放行体积（m3）。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-ap42-natural-gas-2026`

###### 排入空气的燃烧一氧化二氮（`gas_combustion_n2o_air`）

采用实际排气一氧化二氮实测量，或与已装燃烧器及其有记录的控制方式和工况相符的排放系数。核对燃气与排放单位并保留不确定性。

- 选定流：排入空气的燃烧一氧化二氮
- 流属性/单位：质量 / kg
- 数量规则：可归属的出口物种质量（kg）除以匹配的首次净验收放行体积（m3）。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-ap42-natural-gas-2026`

###### 排入空气的燃烧一氧化碳（`gas_combustion_co_air`）

采用治理后的实测一氧化碳，或匹配实际设备及燃烧状态的有据系数。清楚记录实测或系数覆盖范围以外的设备状态。

- 选定流：排入空气的燃烧一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：可归属的出口物种质量（kg）除以匹配的首次净验收放行体积（m3）。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-ap42-natural-gas-2026`

###### 排入空气的燃烧氮氧化物（以 NO₂ 计）（`gas_combustion_nox_air`）

采用实测出口 NOx 或与设备规模、燃烧方式和适用燃烧控制匹配且以 NO₂ 质量表示的系数。若所用模型采用相容的 NOx 汇总流，同一有证据的数量只记录一次。

- 选定流：排入空气的燃烧氮氧化物（以 NO₂ 计）
- 流属性/单位：质量 / kg
- 数量规则：可归属的出口物种质量（kg）除以匹配的首次净验收放行体积（m3）。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-ap42-natural-gas-2026`

###### 排入空气的未燃燃气甲烷（`gas_unburned_ch4_air`）

仅当源点证据确认声明边界内燃气侧泄漏或放空及其质量时，记录实际释放的甲烷。采用实测甲烷量，或采用实测释放燃气量及其经核实的甲烷含量和相容工况。回收、移交或随后燃用燃气不计入此释放量。

- 选定流：排入空气的未燃燃气甲烷
- 流属性/单位：质量 / kg
- 数量规则：可归属的出口物种质量（kg）除以匹配的首次净验收放行体积（m3）。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-ap42-natural-gas-2026`

###### 发酵前添加工序排入空气的二氧化硫（`sulfiting_so2_air`）

在范围内工单中，于发酵前向葡萄、葡萄汁或葡萄醪添加已识别的二氧化硫产品时，仅在场址证据表明实际向室外空气排放 SO₂ 的情况下采用。根据实测排口或有效的源点专属证据量化捕集或处理后实际逸出的 SO₂。区分留存、捕集及移交去向，并识别与其他工序共用的物理排口。

- 选定流：发酵前添加工序排入空气的二氧化硫
- 流属性/单位：质量 / kg
- 数量规则：可归属的出口物种质量（kg）除以匹配的首次净验收放行体积（m3）。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 m3 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`us-epa-wine-ap42-background`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocation_direct | 批次和场址交换 | 将专用电力、耗材、排放和废物归到来源批次。共同计量的工序在可行时依据校准计量细分。否则使用相应作业实测的物理驱动量，如压榨运行时间和实测负载、冷却负荷或清洗周期用量。将各分摊份额与总表或采购总量核对，说明无关批次、闲置负荷和剩余不确定性。 | `lbnl-best-winery-2005`, `oiv-viti-641-2020` |
| allocation_custody | 委托方葡萄及放行葡萄酒 | 将实体葡萄酒交接和服务交付关联至同一次验收。纳入符合条件的作业所致失败部分、返工及损失的负荷。对同一交付的验收葡萄酒与其服务只归属一次负荷。 | `unsd-cpc-3-0-explanatory-notes-2025`, `sonoma-winegrowers-custom-crush` |
| allocation_residuals | 压榨皮渣和发酵酒泥 | 按实际状态、交接、接收方用途与验收及适用责任判定产品或废物状态。按目的地划分有凭证的份额。废物流计入处理。对于确属共产品的流，先细分专用作业，再披露有依据的共同负荷因果分配。无可靠因果关系时，记录采用的研究规则并开展敏感性分析，明确无法解决的份额。避免仅依据名称、质量或运输行为作出回收、替代或零负荷声明。 | `ca-water-board-winery-order`, `wa-ecology-winery-permit`, `oiv-viti-641-2020` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_contract_lots | toll_white_winemaking | 所有权与批次流转 | 已签委托合同和保管凭证 | 工单与委托方标识、收费范围、每次移交的葡萄和酒所有权、来料批次、工序与罐号、年份、场址与事件时间戳 | 按工单及批次关联权属条款、过磅单、转移记录和已签放行或不放行记录 | 事件 | 每份合同及每次事件 | 各批次组自接收到处置或完成库存核对 | 签约加工方和委托方物料 | 形成连续有凭证的所有权链条和唯一工单、批次与罐号关系 | 已签合同、交接回执、批次流转及异常记录 |
| cp_grape_receipt | toll_white_winemaking | 验收新鲜葡萄 | 过磅单与破碎压榨区接收记录 | 工单、来源批次、品种、年份、车辆或周转箱及衡器标识、毛重、皮重、拒收量、时间 | 将校准衡器所得果实净重与验收来料核对，单列拒收 | kg | 每次交付 | 所有纳入的接收事件 | 破碎压榨区 | 仅按批次加总验收葡萄的净质量，保留拒收或退回物料去向 | 衡器校准记录、称重凭证和验收单 |
| cp_release | toll_white_winemaking | 首次验收净酒液 | 罐体日志及签认验收单 | 批次和罐号、唯一放行标识、时间、实际液温、已校准总液量读数、扣除项、原单位、批准的换算方法、产品规格及验收记录 | 用校准的流量计或经校准的液位计配合罐容表计量。核对不可放行罐底余液、酒泥、暂扣和无关批次，记录所用校正方法 | m3 | 每次首次放行或部分验收放行 | 所有匹配的放行事件 | 指定罐中委托方已验收的酒 | 在声明的匹配温度基准下加总互不重叠的首次验收份额 | 放行签字、检验结果、液位计和罐容表验证或流量计校准、原始液温和库存对账 |
| cp_cellar_stock | toll_white_winemaking | 库存、返工和拒收 | 转罐、库存及异常事件记录 | 期初和期末存量、批次拆分合并、移交来源和去向、体积、温度、必要时密度、原因、验收状态、退回或处置 | 核对带日期的罐体读数及成对转移，记录有凭证的泄漏、取样、返工、残余物和不合格品处置 | m3 或 kg | 每次移动或异常，并在期初期末各记录一次 | 匹配批次自接收到首次放行，包括以前期间结转的投入 | 工艺罐、酒窖、实际退回及废物移交点 | 内部转移成对匹配，无法匹配的期初或期末库存转入对应的已标识批次 | 库存报告、罐体计量记录、异常报告和处置回执 |
| cp_utilities | toll_white_winemaking | 电力、燃料与供应水 | 计量表、设备或清洗记录 | 计量及工单标识、读数、单位、时间、工段、负荷、未分配和无关份额以及适用时的燃气热值基准 | 汇总专用计量或使用有证据的物理驱动量，且与场址总量和各工段相核对 | kWh、MJ、m3 | 每个计量区间或批次，每报告期核对账单 | 覆盖匹配批次中有日期的投料、破碎压榨、冷却与放行前酒窖及清洗作业 | 服务商设备和公用工程接口 | 各供应分别归属，各批次组用量分别除以共同的验收放行体积 | 仪表校准记录、公用工程账单、负荷和分配记录 |
| cp_materials | toll_white_winemaking | 各项可识别投入添加物 | 库存卡、工单领用单及供应商规格 | 物料标识及组成、批号、数量、单位、浓度或含水率、日期、工段、工单、退料 | 使用核验的领料重量和供应商组成资料，核对库存变化与退料 | kg 或各流适用单位 | 每次领用或退料 | 整个匹配批次组 | 材料库和发料点 | 各实际材料分别加总净耗用量，再分别除以共同验收放行体积 | 库存分录、领料记录和技术资料 |
| cp_residuals | toll_white_winemaking | 按实际去向归类的皮渣、酒泥和不合格酒 | 称量、罐体读数和去向证据 | 批次、来源环节、流身份、质量或体积、湿基和必要时的含水率、去向、交接时间、类别、接收方验收 | 称量单独收集残余物的净重，或使用校准罐体计量；核验外运、退回、排水和验收共产品的份额 | kg 或 m3 | 每次移出、移交或去向变化 | 该批次组实际产生的残余物 | 破碎压榨区、酒窖、装运点及实际接收方 | 分别加总互不重复的流及去向，再除以共同验收放行体积 | 称重凭证、接收方回执、排水记录及适用时的验收规格 |
| cp_wastewater | toll_white_winemaking | 废水移交及实际排口 | 流量、工段记录、转运联单及实验室报告 | 排水与工单或分配份额、时段、体积、独立标识的液体残余物、处理、回用或排放、排口、匹配浓度、检出限 | 计量或核对储罐转移与排水台账，按许可证和接收证据核验实际路径，并将排口样品与实测出水量配对 | m3，取样成分为 mg/L | 各计量区间或移交，按实际排口要求匹配采样 | 所有归属的清洗及排放，包括酿造年份用水高峰 | 酒庄工艺排水以及相关处理或最终排口 | 分别汇总各实际接收路径，仅在实际环境排口核算匹配的实测成分负荷 | 校准记录、已签移交单或排水记录、路径记录及检测证据 |
| cp_stationary_gas | toll_white_winemaking | 固定燃气供应、燃用及独立排口或损失 | 仪表、燃烧设备、供货和排气或事件记录 | 供应和燃烧设备编号、燃料来源及组成、标况体积和条件或热值基准、起停、运行状态、引火和重启、治理后排口及单位、实测或与系数相容的工况量、燃气侧损失及实际去向、外购热覆盖 | 将读数和事件与实际纳入的作业及受益期间匹配。按源点与物种确认有证据的排放质量，保留校准、取样和系数适用性证据。 | 声明基准 MJ 或标况 m3、排放质量 kg | 每次燃用、计量区间、检测或事件 | 范围内批次及同时段各共用负荷 | 声明边界内的实际燃气使用及有据空气排放点 | 优先使用直接实测值。核对剩余物理分配及外购已覆盖量。 | 供货规格、计量条件、源点检测或相容系数、事件及排放证据 |
| cp_sulfiting_air | toll_white_winemaking | 发酵前亚硫酸处理的二氧化硫空气排放 | 产品、事件、监测及治理记录 | 葡萄、葡萄汁或葡萄醪批次与工单编号、发酵前添加事件、实际产品和添加量、移送方式、排气或逸散点、控制设施、排口 SO₂ 实测质量或浓度及匹配气体体积、运行条件和检出限，已测得的结合态、溶解态、留存、回收及处理去向 | 将称量领用与添加事件及场址记录匹配。追踪时段及释放至实际源点与室外空气界面。统一气体浓度和体积的条件与测量时段。保留经核实的开放操作排放及所纳入治理环节的证据。 | SO₂ 质量 kg，保留实际浓度、气体体积及原始基准 | 每次纳入范围的添加与对应排口测量时段 | 同一范围内工单、生产及源点运行时段 | 发酵前操作点及实际控制设施和出口 | 各可归属出口时段与互不重叠的实测逸散贡献只加总一次；按经核实的源点证据归属共用排口份额 | 供应商及领用记录、监测或经验证的源点方法、实际捕集和处理证据 |
| cp_fermentation_air | toll_white_winemaking | 向空气排放的生物源二氧化碳及乙醇 | 排气实测或经验证的场址估算 | 实际罐批次和时段、排气质量或流量及成分浓度、单位及气体条件、路径、温度、相关糖与活动数据、捕集或残留证据 | 使用经校准的排气测量配对气体体积，或基于实际批次记录选用有依据的路径专用模型。记录碳来源、计量边界与控制措施 | kg、气体体积或原单位浓度 | 每个具代表性的发酵时段，以及每个捕集或控制事件 | 批次组全发酵期及可归属的放行前空气排放 | 罐排气口或实际排放点，区分有组织及无组织排放 | 按成分和实际排放介质加总，分开保留量和捕集量，再除以匹配放行体积 | 仪器质控或模型与适用性记录、原始批次数据、不确定性及控制日志 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_net_release | completed_white_wine_service 与 accepted_white_wine_custody_out | 按已声明的可比基准，加总匹配批次组中有唯一签认凭证的各首次放行份额的实测净液量。只在总读数仍包括实测不可放行罐底余液或无关、暂扣物料时扣除相应数量。保留实测温度及有凭证的修正，要求总量严格大于零。已验收量仅计一次，后续移转或发运不重复计。 | cp_release, cp_contract_lots, cp_cellar_stock | 共同净验收放行体积，单位 m3 | `sonoma-winegrowers-custom-crush`, `mazza-custom-crush-fees-2025` |
| calc_cohort | 清单和库存核对 | 按批次把接收、期初库存、工艺流转、添加和损失追溯至唯一验收放行、其他外部去向和期末库存。配对内部转移，区分发酵转化和未解释的移交数量。结转在制品此前已记录的负荷，计入相关放行前返工和拒收份额且各计一次。全部失败的批次组视为零验收服务，单独报告实际负荷，无法计算单位服务结果。 | cp_grape_receipt, cp_release, cp_cellar_stock, cp_residuals | 含差异解释的匹配物料、库存与负荷台账 | `us-epa-wine-ap42-background`, `oiv-viti-641-2020` |
| calc_exchange_intensity | 所有清单行 | 将匹配批次组的每项可归属交换总量除以共同净放行体积（m3），保留交换量的分子单位。按各总表的校准读数分别计算共享作业份额，计入或解释差额。避免汇总分母不同的批次比率。 | cp_release, cp_utilities, cp_materials, cp_residuals, cp_wastewater, cp_fermentation_air | 每 1 m3 参考流对应的各项独立归属量 | `lbnl-best-winery-2005`, `oiv-viti-641-2020` |
| calc_stationary_gas | 计量供应、实际固定燃烧及燃气侧损失 | 将可归属供应与实际燃用、有记录未燃损失及其他已记录去向和库存核对，查明或披露剩余差额。燃烧活动量排除未燃损失。对各燃烧源和运行时段，采用有据的治理后物种质量，或用匹配的实际燃气燃用量乘以适用设备、燃料、燃烧状态及控制方式的系数。换算成 kg 前核对标况燃气体积和温压条件，或核对能量与热值基准。优先直接归属，再按覆盖所有受益负荷的实测物理工况分配并核对。按有证据的化石及生物源燃料碳区分燃烧 CO₂。对燃气侧有据空气损失，按单独源点证据采用实测甲烷质量或相容的燃气量和组成。核对外购热或已含燃烧的背景数据覆盖范围，确保同一来源只计一次。未解决的物种数量或去向记录为不完整。按现有归一化规则对匹配总量计算一次。 | cp_stationary_gas、适用的排口、交接和运行证据 | 归一化前按来源及去向区分的可归属供应 MJ 和独立识别物种 kg | `epa-ap42-natural-gas-2026`, `ipcc-gas-stationary-carbon` |
| calc_outlet_load | 每一项有证据的环境排放成分 | 将各时段匹配成分的浓度（mg/L）乘以同期实测直接排口体积（m3），除以 1,000 得出该时段质量（kg）。加总匹配时段，保留缺口与检出限。移交处理不在此计算直接排放负荷。 | cp_wastewater, cp_release | 声明前景边界内逐项成分的排放量 | `ca-water-board-winery-order`, `wa-ecology-winery-permit` |
| calc_sulfiting_air | 实际发酵前添加工序排入室外空气的 SO₂ | 采用治理后的实际 SO₂ 实测质量，或对相同干湿基准与相容温压条件下的实测浓度和气体体积按时段积分。采用 mg/m3 与匹配 m3 时，乘积除以 1,000,000 得每个时段的 kg。源点无实测排口时，仅采用经验证、与实际条件匹配的逸散或源点专属估计，并体现实际逸出质量与有记录捕集。供应量或液体中留存量不能确认空气释放量。核对实际捕集及其他有记录去向，披露缺失的源点覆盖。按匹配批次加总各项互不重复的合格排放，再按现有首次放行强度规则归一化一次。 | cp_sulfiting_air、cp_materials 与 cp_release | 归一化前范围内添加实际释放的 SO₂ kg，及其源点覆盖与去向 | `us-epa-wine-ap42-background` |
| calc_vent_species | 每项有证据的发酵空气排放 | 按时段使用相容的气体体积基准对各成分浓度积分，或以有记录且适用的批次模型定量。报告实际排口各成分的质量；如需从上游计量量扣除残留或捕集量，使用有凭证的质量平衡。区分生物源碳、乙醇和其他成分。 | cp_fermentation_air, cp_release | 归一化前按成分及空气环境介质分列的排放质量（kg） | `us-epa-wine-ap42-background`, `grape-must-fermentation-gas-2023` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_title_release | 批次组适用性 | 将所有权和收费范围与每批葡萄、葡萄酒及已签首次罐内放行对应，包括有凭证的部分首次验收。 | 已签服务合同、保管凭证、验收签字记录和检测资料 |
| dq_matched_cohort | 放行量归一化 | 分子事件及库存结转应与匹配放行批次组一致。以仪器不确定度说明称重及体积对账容差，调查无法解释的差额。 | 带日期的原始液位和计量读数、校准、库存平衡及异常记录 |
| dq_material_fate | 残余物与废水 | 核对独立计量与互斥的实际去向，包括进入排水或内部回用的份额，以及接收方实际状态。 | 称重凭证、回用或排水记录、处理票据、场址许可证、验收回执及检测报告 |
| dq_air_evidence | 直接空气排放 | 记录覆盖范围、排气条件、模型或实测基准、不确定性及观察到的控制与捕集措施。将未定量的排放源标记为证据缺失。 | 源数据、采样或模型范围、校准和关联批次的控制记录 |
| dq_release_limits | 数据复用边界 | 披露酿造年份和场址代表性、排除工序、未解决的实际数量和流身份，区分经证实未发生与缺乏观测。 | 数据集元数据、质量报告、清单台账及证据登记表 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_eligibility | 权属和加工作业 | 要求证实委托方持续持有葡萄及葡萄酒所有权、收费加工、入场时为鲜白葡萄、加工方进行葡萄汁发酵，并在另行委托的下游工序前首次验收放行罐内静止散装白葡萄酒。单独核查生产责任。 | `unsd-cpc-3-0-explanatory-notes-2025`, `sonoma-winegrowers-custom-crush`, `us-ttb-wine-permits-2025` |
| validate_reference | 服务分母 | 要求唯一参考产品、严格为正的首次净验收放行量、实际测量温度及声明的体积基准、校准读数、唯一放行关联、静止散装状态及签认规格。拒绝以假定产率、计费体积、储罐额定体积、重复放行或不相容的温度汇总作分母。 | `mazza-custom-crush-fees-2025`, `oiv-viti-641-2020` |
| validate_reconcile | 匹配批次与工段记录 | 要求接收与放行可追溯、可归属的公用工程用量与添加物、相关的期初期末库存和转移、明确返工与拒收去向、各项独立流与分子单位以及可追溯的共享负荷平衡。同一物料份额不得重复计入废物或共产品。 | `lbnl-best-winery-2005`, `oiv-viti-641-2020`, `ca-water-board-winery-order` |
| validate_stationary_gas | 固定燃气供应、出口及结果 | 核查供应量及燃用量调和，实际设备和控制方式可追溯，排放系数基准与实测活动量相容，有证据的释放及其他去向互不重叠，供应商重复覆盖已处理。潜在重要但不具备源点或数量证据的项目须明确待核实。不得将排气汇总指标用作已知物种质量。 | `epa-ap42-natural-gas-2026`, `ipcc-gas-stationary-carbon` |
| validate_sulfiting_air | 亚硫酸处理释放及独立来源 | 核实同一工单内实际添加二氧化硫以及 SO₂ 实际排放质量、控制设施、时段和实测或有据源点覆盖。核对有据留存、捕集和移交去向，无法核对的量不得视为空气释放。记录排放证据缺口或尚未解决的源点归属。共用排口中仅将已核实的可归属质量在工艺和燃料各源间计入一次。 | `us-epa-wine-ap42-background` |
| validate_emissions | 排水路径与发酵排放 | 要求有凭证的收集、处理与排口路径及可归属的质量或体积基准。单报空气排放成分时，须有相容的排气证据或适用模型。拒绝把技术系统移交作为基本流排放、无依据的零排放或推定回收抵扣。 | `ca-water-board-winery-order`, `wa-ecology-winery-permit`, `us-epa-wine-ap42-background` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 在相容的葡萄酒清单里连接首次散装罐内放行时的声明服务，委托方物料只核对和归属一次。 |
| allowed_use | 在场址、酿造年份和路径匹配时，对收费委托方自有鲜白葡萄加工为静止散装白葡萄酒至罐内首次放行的服务进行比较或建模。 |
| excluded_use | 可上市酒庄货品、从摇篮到装瓶或产品标签声明、起泡或其他工艺路线、酒庄自营酒品、单独装瓶、单纯设备租赁和无依据的废物回用或替代产品假设。 |
| required_metadata | PCR 标识、场址及地理位置、酿造周期、路径、放行及所有权证据、实际净验收体积和温度基准、批次范围及验收、匹配清单的单位、处理连接、共产品去向与分配。 |
| required_quality_disclosure | 酿造年份和技术代表性、计量覆盖与校准、库存与损失、场址分摊份额、估算方法及局限、确认未发生事项、未知数量或身份、处理排口与共产品证据。 |
| update_trigger | 所有权结构或放行节点变化、果实或葡萄酒范围变化、场址、生产周期、主要设备或耗材、计量基准、废物或空气排放路径发生变化，或获得显著改善的证据。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc-3-0-explanatory-notes-2025` | official_guidance | [联合国统计司《CPC 3.0 解释注释》，2025 年 6 月 30 日](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)，第 473、475 页。另见 24212、7312 与 85400。 | 葡萄酒制造服务的官方范围、他方所有权、服务费基准和排除项 |
| `us-ttb-wine-application` | official_guidance | [美国 TTB 葡萄酒行业联邦申请流程，委托酿造作业](https://www.ttb.gov/regulated-commodities/beverage-alcohol/wine/federal-application-process) | 酒庄生产和监管责任，以及区分自行生产的承租酒庄 |
| `us-ttb-wine-permits-2025` | official_guidance | [美国 TTB 葡萄酒入门培训，许可证和委托酿造安排](https://www.ttb.gov/system/files/2025-03/Permits__wine_bootcamp.pdf) | 酒庄保留所有权情形及逐批核验权属的理由 |
| `sonoma-winegrowers-custom-crush` | extension_guidance | [索诺马县葡萄种植者组织，委托酿造设施及行业征费程序](https://sonomawinegrape.org/marketplace/custom-crush-facilities/) | 行业委员会明确记载委托方保留果实及所产葡萄酒产品所有权的实例 |
| `mazza-custom-crush-fees-2025` | dataset | [Mazza 2025 年委托压榨与酿造收费表](https://enjoymazza.com/wp-content/uploads/2025/05/Custom-Crush-and-Winemaking-Fees.pdf) | 收费白葡萄破碎压榨、含发酵和换罐的酿造以及独立散装储存 |
| `mazza-bottling-fees-2025` | dataset | [Mazza 2025 年委托酿造与装瓶收费表](https://enjoymazza.com/wp-content/uploads/2025/05/Custom-Winemaking-and-Bottling-Fees-2025.pdf) | 单独收费的装瓶及其自身的装瓶就绪条件 |
| `us-epa-wine-ap42-background` | literature | [美国环保署 AP-42 第 9.12.2 节：葡萄酒和白兰地排放因子技术文档，1995 年](https://www.epa.gov/sites/default/files/2020-10/documents/b9s12-2.pdf)，工艺与排放章节；第 2.2.1.5 和 2.3 节（PDF 第 16、22 页） | 葡萄汁发酵路径、压榨、冷却、换罐、源测试以及乙醇和 CO₂ 排放的影响因素；实际发酵前亚硫酸处理的潜在 SO₂ 释放及其与发酵的源点区分 |
| `lbnl-best-winery-2005` | handbook | [Galitsky 等，《BEST 酒庄指南》，LBNL/PUB-3184，2005 年](https://escholarship.org/uc/item/7qb4h9g0) | 生产工段及制冷、泵送、热水和清洗等公用工程作业 |
| `ca-water-board-winery-order` | standard | [加利福尼亚州水资源控制委员会 WQ 2021-0002-DWQ 命令](https://water.waterboards.ca.gov/board_decisions/adopted_orders/water_quality/2022/wqo2021-0002-dwq.pdf)，调查结论和附件 G | 工艺水与独立工艺固体的定义、计量及按废物区分的去向 |
| `wa-ecology-winery-permit` | official_guidance | [华盛顿州生态部，酒庄许可证与常见问题](https://ecology.wa.gov/regulations-permits/permits-certifications/winery-permit) | 不同处理及去向路径、设备清洗水及可能进入排水的固体 |
| `awri-yarra-yering-wastewater-2025` | extension_guidance | [澳大利亚葡萄酒研究所与 Yarra Yering 酒庄，用水与废水管理案例](https://sustainablewinegrowing.com.au/wp-content/uploads/2025/06/SWA_CaseStudy_Yarra-Yering_V2.pdf) | 实际酒庄的清洗、固体分离和清洗水去向 |
| `wineaustralia-ryecroft-caustic` | extension_guidance | [澳大利亚葡萄酒协会，Ryecroft 酒庄碱洗液回收案例](https://www.wineaustralia.com/getmedia/9780ab94-40fb-41ba-b5bd-d0f2eb0081e1/Caustic-re-use-%E2%80%93-transportable-container.pdf) | 实际分流的碱洗作业及换罐酒泥去向证据 |
| `grape-must-fermentation-gas-2023` | literature | [《葡萄汁发酵气体的捕集》，2023 年](https://pmc.ncbi.nlm.nih.gov/articles/PMC9914771/) | 发酵气体实测与不同捕集条件，用于区分发酵产生量和实际释放量 |
| `oiv-viti-641-2020` | official_guidance | [国际葡萄与葡萄酒组织 OIV-VITI 641-2020，《可持续葡萄种植与酿造原则实施指南》](https://www.oiv.int/standards/oiv-guide-for-the-implementation-of-principles-of-sustainable-vitiviniculture-) | 酿酒环境监测，以及资源、副产品、废物和废水的区分 |
| epa-ap42-natural-gas-2026 | official_guidance | [美国环保署 AP-42 第 1.4 节《天然气燃烧》，第 1.4.1–1.4.4 节及表 1.4-1、1.4-2（2026 年 10 月勘误）](https://gaftp.epa.gov/ap42/ch01/s04/final/c1s4_10_2026.pdf) | 用于识别 CO₂、CH₄、N₂O、CO 和以 NO₂ 计的 NOx 适用固定设备、控制和燃用体积基准。核实场址适用性和报告基准。 |
| ipcc-gas-stationary-carbon | official_guidance | [IPCC《2019 年细化报告》，第 2 卷第 2 章第 2.3.3.4 节](https://efdb.ipcc-nggip.iges.or.jp/public/2019rf/pdf/2_Volume2/19R_V2_2_Ch02_Stationary_Combustion.pdf#page=4) | 按实际燃料中碳的物理来源区分化石源与生物源燃烧 CO₂。 |
