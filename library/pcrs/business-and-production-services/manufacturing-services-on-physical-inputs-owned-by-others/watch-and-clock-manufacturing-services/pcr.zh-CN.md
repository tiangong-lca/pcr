---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.watch-and-clock-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 客户自有机械腕表首次装配服务

## 1. 范围与适用性

本方法适用于同一车间内有偿首次装配一只普通手动上链或自动上链的指针式机械腕表。装配前，客户拥有相互兼容且从未使用的机械机芯、表壳及全部主要配套零件。车间为客户完成整表的首次装配，执行约定的功能放行检查，并取得交回验收记录。装配至放行期间所有权始终由客户保有。

联合国统计司 CPC 3.0 子类 88746 为钟表制造服务，指向第 88 大类关于使用他方所有投入品进行外包制造的总说明。该说明以支付的服务费确定服务价值。本路线的客户保有制成品所有权。首次装配机械腕表是 88746 内的较窄路线。CPC 48410、48440 和 48490 分别描述作为实物商品的手表、钟表机芯和其他零件。CPC 87220 包括现有钟表的修理与改装，恢复停走指针式石英腕表走时的车间电池更换服务属于其中另一条路线。[来源：`unsd-cpc3-88746`、`unsd-cpc3-division88`、`unsd-cpc3-watch-goods`、`unsd-cpc3-87220`]

Lucius Atelier 公开提供使用客户自备表壳及机芯的收费工位装配，说明了表壳配合、对位和工位检查。其常见问题单列装配费用，也提供随服务购买零件的方式。WEEZMODS 对完整装配服务单独收取费用，并将兼容零件列为单独购买项。这些实例支持对商业和工序边界的区分。单个订单是否适用须由实际工单、所有权和验收记录确定。不可分割的零件与装配捆绑销售不适用。即使零件由车间单独列项售出，仍须有独立有效的凭证证明客户在任何装配前取得合格零件的所有权，并持续拥有在制品和成表。分别标价不足以证明所有权。

本路线排除零件制造、单独售卖或采购、仅装某个零件、纯设计、工厂自营制造，以及对已装配腕表的改装、更换表壳或维修，无论该腕表全新、已使用、运行或停走。排除钟、珠宝首饰、石英及电子腕表、专业潜水或天文台认证，以及超出有记录装配范围的工作。[来源：`lucius-watch-assembly`、`lucius-assembly-faq`、`weezmods-full-assembly`]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.watch-and-clock-manufacturing-services |
| classification_refs | CPC 3.0 88746（较窄） |
| covered_products | 以所有者提供的兼容新机芯、表壳和主要配套零件，在车间有偿首次装配一只普通机械腕表 |
| excluded_products | 自营商品制造及销售、单独零件及零件安装、对原有表的改装及维修、钟、电子及石英腕表、独立认证 |
| representative_product | 完整且可运行的机械腕表向所有者放行时被验收的一项首次装配服务 |
| production_route | 接收时核验零件及所有权 → 配合及装壳 → 有记录的放行检查 → 所有者验收交回并跟踪残余物 |
| market_state | 单独收费的首次装配已经完成和验收，完工财产已交回客户 |

## 3. 参考流

### 功能单位

| 字段 | 值 |
| --- | --- |
| What | 使用客户自有的兼容新主要零件在车间首次装配一只普通机械腕表 |
| How much | 每只新装腕表对应一项合格且已付费的完工装配服务 |
| How well | 核对零件与配置的匹配、表壳闭合、指针运行无干涉、上链和调时，以及指定表带或表链安装牢固，并按有记录且适用的制造商程序或事先约定且有技术依据的放行准则检查连续走时或实测走时速率。记录仪器或比对基准、上链状态、观察时长及适用方位、结果、放行决定和交回验收。 |
| How long or cycle | 从车间核验接收至首次有记录验收放行的一个装配周期。可归属残余物跟踪至首次有记录的移交或有凭据的期末存放。 |
| reference_flow_link | `accepted_first_assembly` |

### 参考流定义

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的机械腕表首次装配服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 车间和观察日期, 唯一装配编号及受保护的所有者关联, 型号或机芯型号及配置, 主要零件标识及未使用状态, 加工前及至放行的所有权, 单独装配收费及付款证据, 检查方法及条件, 结果和验收, 同一所有者放行记录, 队列结果, 实际增量耗材, 电力覆盖及残余物去向 |

用受保护的装配编号关联零件清单、工单、检查表和签收凭证。成表缺少可用序列号时，可用车间耐久标签连接各记录。Time Module 的技术指南说明了指针装配、实测走时速率为何受机芯及规定测量条件影响。Horologic 的新表装配指南给出了装壳、腕部固定件安装及最终功能检查的实例。采用适用于本机芯和约定的放行程序。工位检查仅能说明记录的检查条件。[来源：`tmi-nh3-guide`、`horologic-new-watch-build`]

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_accepted_build` | reference product | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 每个唯一的合格装配，须有检查通过、单独装配付款和向同一所有者或其授权收件人放行并验收的记录，方可计一项服务。关联工单和重复尝试合计只计一次。 |
| `measure_parts_and_residuals` | 客户自有零件、工位耗材和废物 | 零件用数量，耗材及残余物用质量 | item, kg | 按已识别零件和批次核对整数件数。耗材和残余物以去皮净质量计量，g 除以 1,000 换算为 kg。仅使用与零件、批次和材料匹配的实测单位净质量从件数换算质量。剪裁件的件数和材料质量分别对账。 |
| `measure_bench_power` | bench_electricity | 能量 | kWh | 直接读取可归属的 kWh，或按设备和模式对实测平均有功功率 W 乘运行分钟数后除以 60,000。兼容的供应数据要求 MJ 时，以 kWh 乘 3.6 换算。保留计量时段与仪表证据，重叠负荷只计一次。 |
| `record_release_checks` | accepted_first_assembly | 经过时间和已记录的检查结果 | s | 储存实际秒数，或从起止时间重算。记录方法、适用的速率或走时判据及其结果原单位、相关上链状态和方位、仪器或比对基准以及技术人员判定。不设置类别通用的数值放行阈值。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 车间接收并识别一套相互匹配、从未使用的客户自有新零件，包括机械机芯、表壳和主要配套零件。开工前取得所有权、状态、未曾装成整表和单独付费工作范围的证据。 |
| starting_condition_role | foreground_start |
| product_classification_scope | 对客户自有主要零件首次装配成新制普通机械腕表，至向该客户有记录地首次放行可运行腕表 |
| recursive_input_rule | 以保管和耗用记录管理所有者的零件。记录装入件及因失败产生的增量耗用。车间服务画像中，客户在合并模型中按对账数量一次性关联自有零件生产负荷。按边界关联实际车间耗材、包装和用电。实施及检查须在选定车间有据可查。 |
| upstream_dataset_requirement | 关联的供应数据须与场址电力、可归属车间耗材和包装及纳入范围的供货或残余物路线相符。在合并腕表模型中，用兼容的零件供应数据，在规定状态与范围下将每个装入件及每个不可逆耗用的合格更换或试装件各计一次。 |
| disclosure | 披露场所和日期、产品配置和所有权资格证据、有据可查的检查与验收范围、电力实测覆盖、队列结案和客户零件保管、残余物保管情况、背景边界及任何单列的资本品处理。 |

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| `first_build_gate` | watch_first_assembly | 从有记录的零件接收开始。纳入检验、配合和对位核验、盘针安装、机芯入壳、表冠安装和表壳闭合、腕部固定件安装、授权的收尾和功能检查、放行前在范围内的重试，以及验收交回。单独装配付款、所有权和完工可运行的首次放行须有证据指向同一装配编号。 | unsd-cpc3-88746, unsd-cpc3-division88, lucius-watch-assembly, weezmods-full-assembly, horologic-new-watch-build |
| `release_scope` | watch_first_assembly | 检查前记录适用机芯或经批准的放行程序。附带的干式密封检查只有在约定范围要求、兼容、有记录且有实测数据时才纳入。记录设备、参数、结果和耗电，并与仅走时检查的订单分层。排除独立检测和认证。其他纳入的经授权功能检查也须关联到同一装配及程序。 | lucius-watch-assembly, tmi-nh3-guide, witschi-dry-seal-test |
| `customer_custody_boundary` | watch_first_assembly | 将客户零件移交和成表交回的保管记录与服务产出区分开。车间服务画像覆盖车间门到门作业以及已披露的车间投入和残余物过程。保留自有零件耗用数据，由客户模型一次性关联零件生产。排除客户出行、接收前和交回后的客户零件及腕表运输、使用、将来维修及终结处置。披露资本品处理以及是否纳入车间单独包装和供货运输。 | unsd-cpc3-division88, unsd-cpc3-watch-goods, ghg-product-standard |
| `residual_custody_boundary` | watch_first_assembly | 分别记录未用且可用件退回、其他非废物拒收件退回、实际废物移交和有凭据的受控期末存放等保管去向。零件即使已交回所有者，若不可逆地失去使用价值仍计为永久损失。退回件的状态未明确时保留为覆盖缺口，直至状态得到核实。纳入场内分类直至首次移交或期末存放。核实材料和处置的客户授权。首次接收凭证仅能证明移交；处理声明须有已核验的处理证据。 | unsd-cpc3-division88, ghg-product-standard |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| watch_first_assembly | 首次工位装配、功能检查及验收交回 | required | 单车间队列与授权工单、客户自有未使用零件、检查记录和订单结案结果相匹配 | foreground_production | 每参考流 |

### 过程：首次工位装配、功能检查及验收交回（`watch_first_assembly`）

在保管台账中保留总收发记录。逐项量化单独供应零件的实际领用配置。若表镜、后盖、密封件、生耳或固定环单独领用，分别记录。包装为一套且只关联一项供应数据的零件，在台账中保留分件数量，供货套件只关联一次。对实际使用的具体清洁材料、包装或非电网能源等，以独立且已识别的交换记录实际单位与计量。在直接证据能够确定排放物质、介质及实际数量时，才记录向空气、水或土壤的排放。明确记录未覆盖的交换。

#### 输入

##### 产品流

###### 新制客户自有机械腕表机芯（`customer_movement`）

记录制造商、机芯型号、上链方式和零件号或批次。接收时核对兼容性及未使用状态，并以同一装配编号跟踪任何换用的零件。

- 选定流：新制客户自有机械腕表机芯
- 流属性/单位：物品数量 / item
- 数量规则：按已结案的合格订单统计净装入或不可逆耗用的机芯件数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`lucius-watch-assembly`, `tmi-nh3-guide`

###### 新制客户自有腕表表壳组件（`customer_case`）

识别表壳并记录已随壳预装的表镜或表圈等零件。对单独领用的零件分开建模，避免与表壳供应数据边界重叠。

- 选定流：新制客户自有腕表表壳组件
- 流属性/单位：物品数量 / item
- 数量规则：按已结案的合格订单统计净装入或不可逆耗用的表壳组件件数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`lucius-watch-assembly`, `weezmods-full-assembly`

###### 新制客户自有腕表表盘（`customer_dial`）

核对表盘与实际机芯和表壳的配合，按零件号或批次跟踪原表盘及换用的表盘。

- 选定流：新制客户自有腕表表盘
- 流属性/单位：物品数量 / item
- 数量规则：按已结案的合格订单统计净装入或不可逆耗用的表盘件数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`weezmods-full-assembly`, `tmi-nh3-guide`

###### 新制客户自有机械腕表时针（`customer_hour_hand`）

在装配和去向台账中区分时针、分针及其他指针。

- 选定流：新制客户自有机械腕表时针
- 流属性/单位：物品数量 / item
- 数量规则：按已结案的合格订单统计净装入或不可逆耗用的时针件数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`weezmods-full-assembly`, `tmi-nh3-guide`

###### 新制客户自有机械腕表分针（`customer_minute_hand`）

将分针与其他指针分别记录，并核对在装配中受损的分针。

- 选定流：新制客户自有机械腕表分针
- 流属性/单位：物品数量 / item
- 数量规则：按已结案的合格订单统计净装入或不可逆耗用的分针件数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`weezmods-full-assembly`, `tmi-nh3-guide`

###### 新制客户自有机械腕表秒针（`customer_seconds_hand`）

仅用于验收配置需要秒针的情况。核查秒针是单独领用还是已计入关联的供货套件。

- 选定流：新制客户自有机械腕表秒针
- 流属性/单位：物品数量 / item
- 数量规则：按已结案的合格订单统计净装入或不可逆耗用的秒针件数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`weezmods-full-assembly`, `tmi-nh3-guide`

###### 新制客户自有腕表柄轴（`customer_winding_stem`）

适用于单独领用的新柄轴。若记录的装配需要修剪，保留装入柄轴的一件计数，单独记录切下部分的质量，无需再计一件新柄轴。

- 选定流：新制客户自有腕表柄轴
- 流属性/单位：物品数量 / item
- 数量规则：按已结案的合格订单统计净装入或不可逆耗用的柄轴件数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`lucius-watch-assembly`, `tmi-nh3-guide`, `handson-stem-fitting`

###### 新制客户自有腕表表冠（`customer_crown`）

适用于单独领用的表冠。识别实际零件并核验其与表壳、柄轴的兼容性。

- 选定流：新制客户自有腕表表冠
- 流属性/单位：物品数量 / item
- 数量规则：按已结案的合格订单统计净装入或不可逆耗用的表冠件数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`lucius-watch-assembly`, `weezmods-full-assembly`

###### 新制客户自有腕表表带（`customer_strap`）

适用于合格装配指定且已提供的表带。记录实际材质和零件身份，单独领用的生耳或紧固件独立计量。

- 选定流：新制客户自有腕表表带
- 流属性/单位：物品数量 / item
- 数量规则：按已结案的合格订单统计净装入或不可逆耗用的件数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`weezmods-full-assembly`, `horologic-new-watch-build`

###### 新制客户自有腕表表链（`customer_bracelet`）

适用于合格装配指定且已提供的表链。记录实际材质。可用的多余链节继续纳入保管记录，记录配合过程中废弃的任何材料。

- 选定流：新制客户自有腕表表链
- 流属性/单位：物品数量 / item
- 数量规则：按已结案的合格订单统计净装入或不可逆耗用的件数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`weezmods-full-assembly`, `horologic-new-watch-build`

###### 腕表表壳密封垫用硅基润滑脂（`bench_seal_grease`）

仅在经授权的首次装配工位实际向工单指定的腕表表壳密封垫施用经核实的硅基润滑脂时采用。根据实际供应方或批次记录核实产品等级、批号、硅基成分及完整配方，并与密封规格匹配。按供应原样记录润滑脂，密封垫本体与机芯润滑剂分别核算。来料密封垫或密封组件已带入的润滑脂归入其供货边界。实际施用的其他配方润滑脂以其各自配方身份另行记录。

- 选定流：腕表表壳密封垫用硅基润滑脂
- 流属性/单位：质量 / kg
- 数量规则：将归属已结案批组的实测新耗用硅基密封脂净质量（kg）除以该批组首次验收装配正计数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_seal_grease`
- 来源：`lucius-case-seal-material`, `moebius-silicone-grease-8513`

###### 可归属的车间电网电力（`bench_electricity`）

纳入场址边界内实际发生的电动装配、工位照明及经授权检查用电，涵盖重复操作。区分直接测量的负荷与尚未分配的共享计量负荷。

- 选定流：可归属的车间电网电力
- 流属性/单位：能量 / kWh
- 数量规则：对闭合队列，将实测或由实测功率推得的直接用电与有依据的共享用电各计一次并求和。
- 数值来源模式：根据前景数据计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-standard`

#### 输出

##### 产品流

###### 已验收的机械腕表首次装配服务（`accepted_first_assembly`）

产出为一项可独立收费且已验收的完工服务。用同一装配编号在保管台账中记录客户完工财产的交回。

- 选定流：已验收的机械腕表首次装配服务
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-88746`, `lucius-watch-assembly`, `weezmods-full-assembly`

##### 废物流

###### 废弃钢制柄轴切余料（`waste_steel_stem_offcut`）

仅适用于有证据表明为钢材且已作为废物处置的柄轴切余料。保留客户授权并标明实际接收方或受控期末存放位置。其他材料和去向分开建模。

- 选定流：废弃钢制柄轴切余料
- 流属性/单位：质量 / kg
- 数量规则：以扣除皮重后的净质量计量已移交或期末作为废物受控存放的可归属钢柄轴余料。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`handson-stem-fitting`, `ghg-product-standard`

发现其他不可逆废弃零件、耗材、包装或剪裁残料时，按材质和去向分别建模。可用材料和客户财产的退回仍记录在保管台账中。测量并记录留在车间边界内的残余物，不据此主张后续处理。

## 7. 分配与共产品处理

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_closed_cohort` | watch_first_assembly | 对每个分子和分母使用同一场址及约定检查分层。跟踪所有合格尝试直至结案，所有未结在制品连同其负荷转入下一匹配队列。 | ghg-product-standard |
| `assign_direct_assembly` | watch_first_assembly | 将实测零件和材料耗用、用电及废物直接归到其装配订单，包括重复尝试和已结案的合格失败订单。分开记录被拒绝、未经授权或范围外的工作及负荷。失败或未验收项目的验收产出为零。合格分层内已结案失败项目的可归属负荷保留在分子中。 | ghg-product-standard |
| `allocate_measured_shared_power` | bench_electricity | 优先细分。仅在实测证明负荷强度相近时，按所有受服务工单和模式记录的通电分钟数分配非负的共享余量。否则分表测量，或以各模式实测功率和时间作为物理分配依据。保留直接用电小计、共享分配分母、排除的负荷和总表对账。覆盖不足或无法建立因果分配时记录缺口，并暂缓代表性复用。 | ghg-product-standard |
| `avoid_watch_cooutput_credit` | watch_first_assembly | 提供一个服务参考流。以保管凭证交回成表和应退零件。按有记录的接收路线归属实际废料负荷，明确任何经核验的回收建模。此画像中的废料替代和收益抵扣均为零，废料及客户财产均不计入参考产出。对单独销售的产出另行建模。 | unsd-cpc3-division88, ghg-product-standard |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_build_gate | watch_first_assembly | 资格及服务产出 | 授权工单、权属凭证和放行台账 | 装配编号、受保护的所有者编号、订单及服务收费、收款凭证或结清发票、零件标识及状态、接收时间、结案结果、首次放行和验收时间 | 将签署的接收和权属证据关联到装配、检查及独立结清的装配费。核对收件人授权及每项合格订单的结案。 | item | 每张订单接收及结案时 | 队列中每项已结案合格装配的完整历史，未结案余额结转 | 选定车间和有记录的检查分层 | 仅计唯一、已通过检查、已验收且已付费的首次装配。单独跟踪终止失败和结转的未结工单。 | 已签接收、权属记录、技师放行、验收签收及支付匹配 |
| cp_parts_custody | watch_first_assembly | 零件保管及净耗用 | 零件清单、领用及去向台账 | 装配编号、零件和批次、所有者、未使用状态、期初保管量、收货、领用、装入件、重试拆下件、可用件退回、非废物拒收件移交、永久损失、期末保管量 | 记录每次保管和装入变化。结案时按唯一零件或批次核对实物件数。记载供货组件或套件的任何已关联供应边界。 | item | 每次接收、领用、重试、移交和结存时 | 同一合格装配历史及对账的期末期间 | 指定车间接收点、工位和仓储 | 按零件标识计算装入量加永久消耗量。单独披露非废物拒收件退回以及去向未经核验的情况。 | 接收及库存匹配、装配配置证据、盘点、退回和移交凭证 |
| cp_check_record | watch_first_assembly | 授权检查和重试 | 工位检查和仪器记录 | 装配编号、配置及机芯型号、程序和放行准则、上链状态、方位及时长、设备或比对基准、读数及单位、通过或失败、日期及签字、历次尝试关联 | 记录配合、固定牢靠程度和操作情况，按批准程序检查走时或实测速率。采用已核验的仪器性能或可追溯的比对基准。每次授权的附带干式密封检查单独记录。 | s、原读数单位 | 每次检查和重试 | 自接收至合格队列各订单的最终结案 | 选定车间及已批准设备 | 所有尝试关联到同一装配编号，保留最终决定前的失败结果。 | 程序版本及审批、仪器核验、原始观察及技师签字 |
| cp_bench_power | watch_first_assembly | 可归属的用电 | 设备电表、共享电表及活动记录 | 装配编号或受服务的队列、设备及模式、计量时段、直接读数 kWh 或实测 W 与运行分钟数、共享总量、无关负荷、运行驱动量 | 读取可归属电表，或按模式记录实测有功功率和实际运行时长。分配前核对直接和共享计量范围，消除重叠。 | kWh, W, min | 每项用电操作或匹配计量时段 | 已结案合格订单的全部用电活动，含重复尝试 | 工位和已单独界定的共享车间电路 | 直接加对账后实际分得的共享电力，各计一次。保留场址余量和其他工单份额。 | 仪表标识及校准或核验资料、时钟同步资料和电量对账 |
| cp_seal_grease | watch_first_assembly | 新施用的硅基表壳密封脂 | 实际供应方等级、工位领退料与皮重台账 | 产品、硅基成分和配方、批号、供应方和所有者、装配编号和密封垫部位、密封规格、施用和重试事件、领用与未用退回的称量或去皮容器读数、留存库存和可识别残余物 | 将等级和批次匹配至实际合格密封垫施用。按装配或记录的分组核对新领用量与未用退回量或容器收支。已预润滑的来料组件按接收状态记录，不计新增场址领用。 | 按供应原样计的 kg | 每次领料、重复施用、库存结账及有证据的计量时段 | 同一合格结案批组的全部作业历史，涵盖工位领料时段 | 选定工位及其明确的密封脂领料和退料点 | 每参考流 | 供应方规格或安全数据表、皮重和秤具记录、已批准的密封规格及工单或批次关联记录 |
| cp_material_fate | watch_first_assembly | 耗材、包装和残余物质量 | 领用记录、称量单及保管或废物收据 | 装配编号或归属批次、产品或材料等级、批号、领用和退回量、秤的皮重、实测净质量、残余物状态、所有者授权、接收者、移交和结存量 | 去皮称量，或使用有记录的同材质同批次单位净质量。将残余物识别信息与收据或有凭据的期末存放记录关联。跟踪场内实际包装范围并分开记录各种材料。 | kg | 每次领用、可归属损耗、移交或结存时 | 队列作业阶段及关联的首次移交或有凭据的存放 | 选定工位、仓库和分类交接点 | 按材料和接收方汇总实际新耗用及观察到的废物。区分保管移交和经核验的处理。 | 可追溯的采购和领用、秤具核验、材料识别、所有者授权及废物或保管证据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_first_assembly_count` | accepted_first_assembly | 对通过适用检查、装配费已单独结清且有首次交回验收凭证的唯一合格装配计数，得 N。重复尝试和失败不增加服务数。分母为零时不可归一化。 | cp_build_gate, cp_check_record | N，已验收装配服务数 | unsd-cpc3-division88, lucius-watch-assembly |
| `calc_part_closure` | watch_first_assembly | 按零件及批次，期初保管量加收货量等于最终安装量、可用件退回、单列的可再用非废物拒收件移交、不可逆损失和期末保管量之和。不可逆失去使用价值的退回件只计一次损失，并单独记录所有者签收这一保管去向。同一装配内再领用属内部流转。保留剪裁件计数，剪余料单独称量。 | cp_parts_custody, cp_material_fate | 对账后的件数及单独称量的材料损耗 | lucius-watch-assembly, weezmods-full-assembly, ghg-product-standard |
| `calc_bench_energy` | bench_electricity | 将直接实测 kWh 与共享 kWh 的合格份额相加。共享份额以同一总表时段扣除已单独计量和排除负荷后的核验结果为依据。按第 4 节换算直接功率和分钟数的记录。除以 N 之前先对账整个计量时段。 | cp_bench_power, cp_build_gate | 每项验收装配的可归属用电 kWh | ghg-product-standard |
| `calc_seal_grease` | bench_seal_grease | 对新领用量去皮称量并扣除未用退回及留存可用量。无法单独计量领用质量时，使用对应同组装配的可追溯容器库存变动量。纳入可归属重试和合格终止失败中新消耗的实测密封脂。未结案装配的数量随该装配结转。有证据的废弃残余物与净投入分列，避免重复增加该质量。将可归属批组质量除以同一首次验收装配正计数一次。 | cp_seal_grease, cp_build_gate, cp_material_fate | 每项验收装配的硅基密封脂质量 | lucius-case-seal-material, moebius-silicone-grease-8513 |
| `calc_closed_cohort` | watch_first_assembly | 用同一闭合队列中各纳入交换总量除以 N。纳入合格的终止失败和重复尝试的资源及不可逆损失。未结订单及其全部负荷随订单结转。保留装入和不可逆损失的客户零件数量，供腕表合并模型分别使用。 | cp_build_gate, cp_parts_custody, cp_material_fate, cp_seal_grease, cp_bench_power | 每项验收装配的实测清单及单列的客户零件对账 | ghg-product-standard |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_route_identity` | cp_build_gate | 开工前客户取得所有权，零件处于未使用状态。验收腕表及单独收费的首次装配须匹配同一授权订单及受保护装配编号。 | 接收、权属及收费证据，零件清单、检查及交回记录 |
| `dq_measured_acceptance` | cp_check_record | 使用适用于配置且有记录、经校准或核验或可追溯比对的程序。保留失败结果和所有重试。区分实测走时或速率、附带检查和认证声明。 | 原始检查数据、批准程序、核验状态和判定记录 |
| `dq_physical_closure` | cp_parts_custody, cp_material_fate | 按零件对账数量、按材料对账质量，避免内部接收或剪余料重复计算。分别标记适用但缺少数据、有证据的零值、未用退回、已结案可再用拒收件、永久损失和去向待定。 | 对账余额、秤具记录、期末盘点和接收证据 |
| `dq_power_and_cohort` | cp_bench_power, cp_build_gate | 归一化前核对全部活动数据的日期、场址与装配范围。根据实测消除重叠，保留其他工单电量份额。不得以零值或公开服务周期替代缺测。 | 总表和分表覆盖、经核验的时间基准、已闭合队列审计 |

## 9. 校验规则

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_applicable_evidence` | watch_first_assembly | 对所选研究队列执行这些检查。每项不适用的条件检查均需记录原因。适用的必需检查缺少证据时，结论为未确定，并暂停代表性复用。 | ghg-product-standard |
| `validate_first_build_scope` | watch_first_assembly | 声称适用的队列若包含对已装配腕表的工作、不可分割的商品销售、未完成整表的零件作业或所有权不匹配，判为不合格。要求提供装配前客户拥有新主要零件以及完工服务单独付款的证据。 | unsd-cpc3-88746, unsd-cpc3-division88, unsd-cpc3-87220, lucius-watch-assembly |
| `validate_release_link` | accepted_first_assembly | 每个合格的已验收产出只计一个唯一参考件，并匹配有记录的功能检查通过及向同一所有者的授权交回。拒绝重复输出及无凭证的推定通过。纳入干式密封检查时，核对经授权的分层及证据。 | lucius-watch-assembly, tmi-nh3-guide, witschi-dry-seal-test |
| `validate_closed_inventory` | watch_first_assembly | 要求正数分母、匹配且闭合的分子和分母、已对账的零件数量和质量、有限非负清单以及可追溯电力。重复计量负荷、遗漏重试、观察时段不匹配或保管数量不平衡时判为失败。区分实测零值、缺失记录以及未知下游处理。 | ghg-product-standard |
| `validate_profile_claims` | watch_first_assembly | 导出任何原生数据集前，核对流及供应数据的身份和单位兼容性。合并腕表模型需要已知的客户零件关联和已声明的背景边界。不得仅凭本服务数据推断整表足迹、防水等级、精度认证、保修、使用寿命或全部 88746 服务。 | unsd-cpc3-88746, unsd-cpc3-watch-goods, tmi-nh3-guide, ghg-product-standard |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 可证明此车间画像适用时，用作可比机械腕表首次装配的 secondary_dataset |
| downstream_use | 边界匹配时，在有记录的合并模型中分别关联装配服务及实际客户零件生产。保留匹配的场址和检查分层。 |
| allowed_use | 权属有效、功能放行有据、经同一所有者验收交回的一次普通机械腕表有偿首次装配。披露检查是否包括任何经授权的附带干式密封检查。 |
| excluded_use | 单独用作整表足迹、维修和改装、钟的装配、零件销售、认证、保修、使用寿命及缺乏证据的地区或技术外推 |
| required_metadata | 场址、观察覆盖、配置及机芯类型、首次装配收费范围、参考单位、纳入的关联投入及残余物过程、检查、验收、队列分母及配套零件保管和去向记录 |
| required_quality_disclosure | 电表与零件台账覆盖、客户投入关联、分配方法、失败及结转、实际接收方、不确定去向和缺少的原生身份。不指定公开可代表本路线的能源、耗材、失败或废料数量范围。 |
| update_trigger | 配置系列、零件权属或销售形式、工位技术或场址、放行准则、分配或计量依据、残余路线或代表性前景证据发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-88746 | official_guidance | [联合国统计司 CPC 3.0 解释性说明，第 481 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=481) | 子类名称及其指向第 88 大类的说明 |
| unsd-cpc3-division88 | official_guidance | [联合国统计司 CPC 3.0 解释性说明，第 473 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=473) | 实物投入和产出权属、外包制造和服务费 |
| unsd-cpc3-watch-goods | official_guidance | [联合国统计司 CPC 3.0 解释性说明，第 270 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=270) | 整表、机芯及其他零件的商品子类 |
| unsd-cpc3-87220 | official_guidance | [联合国统计司 CPC 3.0 解释性说明，第 470 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=470) | 独立的维修与改装子类 |
| lucius-watch-assembly | literature | [Lucius Atelier 表壳装配服务](https://luciusatelier.com/products/assemble-watch-case) | 客户自有零件的单独收费装配，以及公开说明的配合和检查范围 |
| lucius-assembly-faq | literature | [Lucius Atelier 安装与装配常见问题](https://luciusatelier.com/pages/faq) | 单独装配计价及零售与装配同期提供的选项 |
| weezmods-full-assembly | literature | [WEEZMODS 完整装配服务](https://weezmods.com/en-gb/products/full-assembly-service) | 独立经营方的收费装配、零件单独购买及配置兼容性 |
| tmi-nh3-guide | handbook | [Time Module NH3 系列技术指南和零件目录，技术指南第 8–9 节](https://www.timemodule.com/uploads/attachments/download/Technical%20Guide/NH34_TG.pdf) | 机芯特定的指针装配及测量条件实例，不提供通用数值限值 |
| horologic-new-watch-build | handbook | <https://horologic.shop/pages/build-guide> | 从尚未配装且兼容的零件开始首次装配，至安装腕部固定件并完成最终功能检查 |
| handson-stem-fitting | handbook | <https://www.handson.watch/guides/nh35-casing> | 单独供应的柄轴配合指定机芯及表壳的实例，包括必要时修剪 |
| moebius-silicone-grease-8513 | handbook | Moebius，硅基润滑脂 8513，产品说明及用途；<https://www.moebius-lubricants.ch/sites/default/files/security_sheet/tinf_8513_en.pdf> | 制造商技术数据辨识了一种硅基密封润滑脂及其用途实例。该实例不提供所研究腕表的用量或相容性依据。 |
| lucius-case-seal-material | handbook | Lucius Atelier，腕表密封垫润滑；<https://luciusatelier.com/blogs/news/how-to-waterproof-seiko-mod> | 向表壳密封垫施用硅基润滑脂的实例。实际等级、密封相容性及用量来自合格首次装配工单。 |
| witschi-dry-seal-test | handbook | [Witschi ProofMaster CP 检测设备](https://www.witschi.com/en/products/proofmaster-cp/) | 通过加压或抽真空观察表壳变形的干式密封设备实例 |
| ghg-product-standard | standard | [WRI 和 WBCSD 温室气体核算体系产品生命周期核算与报告标准，第 7–9 章](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 可归属系统边界、原始记录、过程细分和物理分配 |
