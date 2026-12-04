---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.repair-services-of-watches-clocks-and-jewellery
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 停走指针式石英腕表更换电池恢复走时的车间维修服务

## 1. 范围与适用性

本方法适用于已有的客户自有指针式石英腕表因一次锌–氧化银纽扣电池耗尽而停走后的有偿车间维修。车间确认故障，装入兼容的新一次锌–氧化银纽扣电池，记录恢复走时，并记录客户验收后交还原表的情况。车间临时保管腕表期间，所有权仍归客户。

CPC 3.0 子类 87220 包括钟表维修和改动服务。对已识别且停走的腕表进行纠正性电池更换是该子类下较窄的一种维修路线。天梭将轻度有偿电池更换与范围更广的部分保养分列。冠蓝狮的服务申请识别具体腕表，列出换电池服务和单独计价的防水测试。西铁城说明维修估价的批准及付款环节。这些实例支持商业服务的区分。适用性、测试结果和环境负荷以实际工单和车间记录为准。制造商可按机芯型号列明不同的兼容电池及腕表仍在走时时的低电量信号。仅有该信号不足以认定接收时已停走。[来源：`unsd-cpc3-87220`、`tissot-us-watch-service`、`grand-seiko-us-service-request`、`citizen-us-paid-repair`、`grand-seiko-caliber-battery`]

本路线排除单独销售电池或诊断、正常走时腕表的预防性换电、座钟与首饰维修、机械表与智能手表维修、可充电或光动能机芯、使用其他一次电池化学体系的腕表、电池泄漏或腐蚀处置、机芯及其他零件维修、全面保养、单独的防水性能恢复或认证、腕表销售、客户往返、腕表寄递和交还后佩戴。只有作为本项换电附带内容且已获授权、与原表兼容的表后盖密封工作，才可依第 5 节条件纳入。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.repair-services-of-watches-clocks-and-jewellery |
| classification_refs | CPC 3.0 87220（较窄） |
| covered_products | 对已停走的客户自有指针式石英腕表，在工作台有偿更换经确认耗尽的一次锌–氧化银纽扣电池并恢复走时 |
| excluded_products | 商品销售、预防性换电、其他电池化学体系和故障、单独防水处理和认证、其他车间服务路线以及交还后的腕表使用 |
| representative_product | 一次经客户验收的停走指针式石英腕表换电维修及有记录的原表交还，腕表已恢复走时 |
| production_route | 车间登记并识别腕表 → 确认电池耗尽及新电池兼容性 → 更换电池和规定的工作台检查 → 原表验收交还及残余物追踪 |
| market_state | 有偿纠正性维修已完成并获验收，原表已交还表主 |

## 3. 参考流

### 功能单位

| 字段 | 值 |
| --- | --- |
| What | 通过更换兼容的一次锌–氧化银纽扣电池，使一只已有且停走的客户自有指针式石英腕表恢复走时 |
| How much | 对一只腕表完成一次合格的有偿维修 |
| How well | 按有记录的适用判据确认拆下电池已耗尽。记录装入电池的兼容性、规定的交付检查时段内恢复的指针运动，以及与明确的时间基准比较的指示结果，并达到适用机型或双方约定的车间判据。所有适用于授权服务范围的交付检查通过后，记录原表经客户验收并交还。 |
| How long or cycle | 自车间接收到有效验收交还的一次维修，追踪可归属残余物至首次有记录的转移或有证据支持的期末库存 |
| reference_flow_link | `completed_watch_repair` |

### 参考流定义

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的指针式石英腕表一次纽扣电池纠正性更换服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 车间和队列日期, 独立的维修事件和受保护的腕表标识, 型号或机芯型号, 客户所有权, 接收时停走和电池耗尽证据, 拆下及装入电池的化学体系和标识, 授权的服务及付款证据, 走时检查办法和实测结果, 适用的密封范围和结果, 原表验收与交还, 队列结果, 用电基准及残余物去向 |

接收至交还始终采用同一受保护的腕表标识。没有可用序列号的腕表采用唯一车间标签，并保留受控的接收及交还识别证据。应在数据集或可追溯的受控记录中声明上述限定信息。计数对应已完成的服务，腕表按临时保管关系接收和交还。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_watch_repair` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 只有在交付检查通过、原表经客户验收交还且匹配有偿维修记录后，才计入一项合格事件。关联工单和返工只计作同一事件。 |
| `record_cell_and_residuals` | replacement_silver_oxide_cell, waste_silver_oxide_cell, replacement_nbr_gasket, waste_nbr_gasket, pet_blister, paperboard_backer, waste_pet_blister, waste_paperboard_backer | 领用及安装电池采用物品数量，物质用量采用质量 | item, kg | 在零件和去向台账中核对电池颗数。废物和包装采用经校准设备称重、扣除皮重后的净质量。克数除以 1,000 换算为 kg。仅在具备与材料、物品和批次匹配的实测单件净质量时，才用件数推算质量。散装电池与包装材料分别核算。 |
| `measure_bench_electricity` | workshop_grid_electricity | 能量 | kWh | 记录分时段实测用电量，或者将实测平均有功功率的瓦数乘以实际观察到的运行分钟数，再除以 60,000，得到 kWh。保留各运行方式的功率负荷和计量时段。仅在兼容的供应数据集要求 MJ 时采用 3.6 的换算系数。 |
| `record_timekeeping` | completed_watch_repair | 持续时间与比对结果 | s | 保留实际起止时间或经过秒数、时间基准、观察到的指示或仪器结果、适用判据、通过或失败结果及技师签认。记录旧电池的诊断实测量或获认可的指标及其判据。瞬时观察到指针起动不足以验收。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 车间接收并识别一只停走的客户自有指针式石英腕表。先确认该一次锌–氧化银纽扣电池已耗尽，再将该单分入本换电路线。 |
| starting_condition_role | foreground_start |
| product_classification_scope | 对停走的指针式石英腕表有偿更换已耗尽的一次锌–氧化银纽扣电池并恢复走时，直至有记录的原表验收交还 |
| recursive_input_rule | 入场腕表为客户所有的暂管物；实际更换零部件和可唯一归属的资源仅计一次。本车间画像排除实施或测试边界未经核实的全部或部分委外维修，以及无法拆分的服务组合。 |
| upstream_dataset_requirement | 清单覆盖相关生命周期阶段时，链接实际电池、辅助零件、可归属的进场物资和包装、电网用电及残余物后续运输和处理的有据供应方。区分供应商数据集已计入的包装和单独建模的包装供应。 |
| disclosure | 声明车间交接边界和地理范围、工单和有偿服务范围、电池与腕表身份、检查方法和结果、可选密封分层、计量与分配覆盖情况，以及资本品的单独处理情况。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `watch_service_gate` | `watch_battery_repair` | 从记录接收开始，纳入检查、兼容电池更换、规定的工作台检查、可归属的重复尝试及返工，以及腕表交还。验收要求关联原表、有偿工单、付款或结清发票、已通过的走时检查及向表主或获授权接收人交还的记录。拒绝维修和其他超出范围的订单分别记录。 | unsd-cpc3-87220, tissot-us-watch-service, grand-seiko-us-service-request, citizen-us-paid-repair |
| `sealing_scope` | `watch_battery_repair` | 纳入本维修所需的表后盖闭合。仅在授权工作直接需要、配件兼容性和材质明确时计入新密封圈。本画像设置了一条有材料证据的丁腈橡胶表后盖密封圈清单行。只有当干式表壳密封检查为约定附带项目、适于该表壳、取得实测记录且为本次交付所必需时，才纳入。保留检查规程标识、仪器、结果和电力证据，与仅检查走时的基础订单区分。排除湿式测试、范围更广的密封恢复、单独质保以及未拆清的组合服务。工作台检查只证明记录所述检查条件下的结果。 | tissot-us-watch-service, grand-seiko-us-service-request |
| `watch_and_transport` | `watch_battery_repair` | 排除原表和旧电池先前的制造与使用、客户往返、腕表寄入寄回、交还后的使用、未来维修和报废。实际更换件须纳入，客户提供的亦然。记录有关投入品运输、包装和废物转移，披露各环节覆盖情况，已纳入的关联负荷只建模一次。明确资本品处理方式并单独披露。 | unsd-cpc3-87220, ghg-product-inventory |
| `residual_custody` | waste_silver_oxide_cell, waste_nbr_gasket, waste_pet_blister, waste_paperboard_backer | 纳入可归属的现场分流保管和首次转移，或有证据支持的期末库存。按实际化学体系、状态和保管关系分类每颗拆下电池或耗用的试装电池。遵循当地适用的管理要求，取得实际接收方及后续路线信息。退还客户、退还供应商、待转移库存与有凭证的废物接收是不同结果。收集方凭证证明保管转移，最终处理声明须有处理证据。未核实的去向记录为覆盖缺口。 | epa-used-batteries, epa-universal-waste |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| watch_battery_repair | 车间更换电池、检查和原表交还 | required | 实际工作台队列包括符合条件并确认电池耗尽的停走腕表、经核实的实际电池兼容性及维修工单、完成的检查与验收交还记录，以及关联尝试的终结结果 | foreground_production | 每参考流 |

### 过程：车间更换电池、检查和原表交还（`watch_battery_repair`）

有据且可归属的其他场址投入或释放分别以原子交换记录，声明流标识、单位、供应方或去向及计量基准。实际观察到且可单独归属的废物处理耗材及工作台其他电源应予纳入。明确记录实际覆盖缺口。

#### 输入

##### 产品流

###### 兼容的新一次锌–氧化银纽扣电池（`replacement_silver_oxide_cell`）

识别实际配件和批次，证明其与所记录的腕表型号或机芯型号兼容。链接电池生产供应方，并声明供应商数据集是否包含包装。

- 选定流：指针式石英腕表用一次锌–氧化银纽扣电池
- 流属性/单位：物品数量 / item
- 数量规则：匹配队列中实际耗用的新电池净数量，包括装入电池和失败报废的试装电池，排除未用退库的电池。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`maxell-silver-oxide-watch-cell`、`tissot-us-watch-service`

###### 可归属的车间电网用电（`workshop_grid_electricity`）

将实测的用电诊断、走时检查及约定的干式表壳密封检查计入测试分项，含重复检查。区分有证据的无用电测试和读数缺失，并单独核算车间的其他实际用电。

- 选定流：车间低压电网电力
- 流属性/单位：能量 / kWh
- 数量规则：直接测试和非测试用电量及计量剩余部分有据分配的用电量，各汇总一次，包括匹配的合格尝试的负荷。
- 数值来源模式：由前景数据计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-inventory`

###### 丁腈橡胶表后盖密封圈（`replacement_nbr_gasket`）

只有授权维修确需新密封圈，且零件记录确认其材质为规定的丁腈橡胶并与原表适配时才纳入。复用密封圈在保管台账登记。

- 选定流：丁腈橡胶腕表后盖密封圈
- 流属性/单位：质量 / kg
- 数量规则：计量耗用的兼容新丁腈橡胶密封圈净质量，包括可归属的失败尝试。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`tissot-us-watch-service`、`ghg-product-inventory`

###### 电池供应使用的聚对苯二甲酸乙二醇酯泡罩壳（`pet_blister`）

仅当实际包装记录确认是可辨认的聚对苯二甲酸乙二醇酯泡罩壳且需对其供应单独建模时适用。泡罩形式本身不能证明其材质。

- 选定流：腕表纽扣电池用聚对苯二甲酸乙二醇酯泡罩壳
- 流属性/单位：质量 / kg
- 数量规则：计量链接的电池供应数据集范围之外、可归属的泡罩壳净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`maxell-silver-oxide-watch-cell`、`ghg-product-inventory`

###### 电池供应使用的纸板背衬（`paperboard_backer`）

仅当实际背衬确认为可分离纸板材质且其供应单独建模时适用。拆分供应商投入，并对实际观察到的其他包装分别识别和量化。

- 选定流：腕表纽扣电池用纸板背衬
- 流属性/单位：质量 / kg
- 数量规则：计量链接的电池供应数据集范围之外、可归属的纸板净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-inventory`

#### 输出

##### 产品流

###### 已完成并验收的腕表维修服务（`completed_watch_repair`）

经识别的客户原表已按记录恢复本服务范围内的走时功能，且经客户验收交还，由此形成服务输出。

- 选定流：已完成的指针式石英腕表一次纽扣电池纠正性更换服务
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-87220`、`grand-seiko-us-service-request`、`citizen-us-paid-repair`

##### 废物流

###### 废弃的一次锌–氧化银纽扣电池（`waste_silver_oxide_cell`）

表主原有的耗尽电池和新耗用的失败试装电池应分设台账。实际化学体系、状态和兼容的接收路线得到确认后，本条用于对应废物流。实际状态或处理方式要求用其他流或供应方时，应拆分交换。

- 选定流：废一次锌–氧化银纽扣电池
- 流属性/单位：质量 / kg
- 数量规则：按实测废物流和路线确定匹配队列废电池的净质量，核对数量、转移和库存。有记录的非废物退还纳入保管台账。
- 数值来源模式：由前景数据计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-used-batteries`、`epa-universal-waste`

###### 废弃的丁腈橡胶表后盖密封圈（`waste_nbr_gasket`）

记录材质已经核实、去向有据的拆下或耗用废密封圈。其他材质的密封圈和材质未确定的拆下部件另行披露。

- 选定流：废丁腈橡胶腕表后盖密封圈
- 流属性/单位：质量 / kg
- 数量规则：计量废弃丁腈橡胶密封圈的净质量，并关联适用的维修记录和接收路线。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-inventory`

###### 废弃的电池聚对苯二甲酸乙二醇酯泡罩壳（`waste_pet_blister`）

追踪车间产生且材质已经核实的聚对苯二甲酸乙二醇酯包装废物，包括包装投入负荷已包含在供应商数据集中的情况。记录实际去向。

- 选定流：废腕表纽扣电池聚对苯二甲酸乙二醇酯泡罩壳
- 流属性/单位：质量 / kg
- 数量规则：剔除复用或退还部分后，按实际路线计量废泡罩壳净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-inventory`

###### 废弃的电池纸板背衬（`waste_paperboard_backer`）

追踪车间产生且材质已经核实的纸板包装废物，包括纸板供应负荷已包含在链接电池数据集中的部分。复用或退还在保管台账记录。

- 选定流：废腕表纽扣电池纸板背衬
- 流属性/单位：质量 / kg
- 数量规则：按实际接收路线计量废纸板背衬的净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-inventory`

## 7. 分配和共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `episode_subdivision` | `watch_battery_repair` | 先将实测零部件、用电、检查和残余物记录归属实际事件。不合格订单及其他可单独追溯的工作分别核算。同一事件中失败的换电尝试、交付检查及相关返工均跟踪至最终结束。同一腕表再次送修时，只有另有维修授权，且有证据显示在前次有效交还后发生一次独立的新耗尽故障，才另计合格事件。对已结案的接收队列，将更换条件合格且已实施但以未验收告终的事件负荷计入分子，此类事件服务计数为零，且单独披露其负荷。 | ghg-product-inventory, unsd-cpc3-87220 |
| `shared_bench_pool` | `workshop_grid_electricity` | 在同一计量时段的共享总量中，扣除已直接归属任何使用者的计量负荷，再分配余量。剩余负荷采用有实测证据的物理因果驱动量，例如已证实的共用工作台用电采用记录的通电占用分钟。分母包括所有实际驱动量使用者及有据的闲置或非维修份额。未能归属的剩余用电披露为缺口。服务收费只用于确认有偿工作范围。 | ghg-product-inventory |
| `custody_and_recovery` | completed_watch_repair, waste_silver_oxide_cell, waste_nbr_gasket, waste_pet_blister, waste_paperboard_backer | 车间负荷归属维修服务。客户的交还原表、有据的退还客户或供应商物品和车间废物均不构成共产品。按实物记录可能的资源回收路线，并在声明的生命周期模型中关联已核实的实际处理。回收材料替代、避免生产和延长寿命应另设情景并取得各自的证据。 | ghg-product-inventory, epa-used-batteries, epa-universal-waste |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

采用以下独立场址台账采集数据。正式的交换关联须先确认兼容且已核实的流标识。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_watch_episode | watch_battery_repair | 工单、诊断和原表交还 | 工单和保管台账 | 维修事件及关联工单标识、受保护的腕表标签或序列号、型号或机芯型号、所有权和接收状态、旧电池标识及化学体系、耗尽证据及判据、授权和结算记录、验收、接收人、交还状态和时间 | 交叉核对工单、故障判定、技师放行、可识别的表主或获授权接收人签收及结清发票。属于同一次维修的重复工单或重开返修归入原事件。追踪拒修、不合格、未结案、失败及验收等结果。 | item | 每次接收、尝试、结案和关联重开 | 声明的接收时间段及后续直至结案，标记应重述的已归属后续修正 | 已识别的车间和受控的交付记录 | 统计唯一、已验收的合格事件，核对队列的所有结果 | 受保护的序列号或标签对照表、匹配签收凭证和结清发票、分版本状态记录 |
| cp_watch_check | watch_battery_repair | 交付检查和约定的密封检查 | 工作台检查记录 | 维修事件和尝试标识、器具和方法、起止时间、时间基准和观察到的指示、适用判据及结果、表后盖密封范围、可选干式测试读数及相关仪器证据 | 将走时实测记录及单独记录的适用密封证据关联到同一可识别腕表及尝试。记录交付判据、签认和失败检查。 | s、实际仪器单位 | 每次诊断和交付尝试 | 从接收时首次检查至最终结案及可归属的返工 | 实际工作台和声明的设备 | 保留全部结果，识别支持最终交还且已通过的检查 | 有日期的观察或测试单、判据版本、适用的设备核验记录 |
| cp_watch_parts | watch_battery_repair | 新电池、可选密封圈及包装 | 领用与质量台账 | 事件或时段、装入和试装的批号与零件标识、兼容性参考、化学体系、领用退库数量、密封圈材质、去包装本体和分材质包装质量、皮重、供应方边界 | 将采购和库存与领用、装入、不合格零件及未使用退库核对。使用经校准的直接净质量称量或匹配的实测单件质量，并取得可核实的材质或供应商信息。 | item、kg | 每次领用、退还、包装批次及相关盘存 | 匹配队列，含共用批次的期初及期末库存 | 车间库存及已核实的投入品供应方 | 归一化前分别保留耗用电池数量和可归属的各材质实测质量 | 零件发票、电池标识、机芯适配证据、实测净质量及库存记录 |
| cp_watch_power | watch_battery_repair | 工作台检查及共享场址电力 | 电力使用日志 | 事件和电表、设备与电源、时间戳、实测 kWh 或实测有功功率和运行时长、测试与非测试小计、匹配的全部使用者驱动量、无用电测试的证据 | 直接计量能耗或采用实测有功功率和观察时长的配对记录，核对场址电表及所有相关使用者。记录电源和测试方式。将有证据的无用电检查与缺失读数、低于仪表分辨率或采用其他电源的读数区分。 | W、min、kWh | 每次用电尝试、计量时间段和相关设备运行方式 | 完整的匹配工作时间段和计量时段 | 已识别的车间电网及声明的工作台设备 | 归一化前汇总匹配及分配的电量，避免重复 | 校准或测量分辨率、测试日志、分配记录、电表核对和供应方证据 |
| cp_watch_fate | watch_battery_repair | 旧电池、废密封圈和包装 | 残余物保管及称量台账 | 事件或批次、材料、电池化学体系以及旧电池或试装来源、损伤状态、数量、净质量和皮重、期初期末库存、退回或废弃状态、接收方、日期、转移与处理证据 | 记录越过保管边界的每件物品或批次。将确定为耗尽或试装的电池与装入记录核对，区分退回部件与有凭证的废物交付。追踪批次流转，明确保留未确认去向。 | item、kg | 每次拆除、库存变动、退还和转移 | 从发生可归属的残余物到首次转移或有据的期末库存 | 车间及实际接收单位 | 归一化前按分开的材质、化学体系、状态和去向汇总 | 称量和保管记录、有日期的签收凭证、接收方证据及所声明处理的证据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_watch_cohort` | 所有清单行 | 按声明的接收期和结案跟踪范围，选取已获授权及明确收费且接收条件合格、实际实施了更换尝试的订单。保留唯一的合格有偿维修验收交还数 N。每种交换的对应队列总量均除以大于零的 N。不同报告期内对这些事件可归属的活动全部计入，合格但最终失败的事件实测负荷计入分子。不合格订单排除并另行披露。有合格尝试未结案则暂缓最终数据集画像。因关联重开导致原交还无效，须重述原队列。 | cp_watch_episode, cp_watch_check, cp_watch_parts, cp_watch_power, cp_watch_fate | 每参考流的实物交换量 | ghg-product-inventory |
| `combine_bench_electricity` | workshop_grid_electricity | 汇总直接诊断与检查用电、直接非测试用电及匹配计量时段内分配的剩余用电。某仪器运行方式的 kWh 等于实测 W 乘以观察到的 min 再除以 60,000。队列驱动量比例仅用于尚未归属的实测电量池。 | cp_watch_check, cp_watch_power | 队列可归属的 kWh 和测试分项用电量 | ghg-product-inventory |
| `balance_watch_parts` | replacement_silver_oxide_cell, replacement_nbr_gasket, waste_silver_oxide_cell, waste_nbr_gasket | 核对新件的领用量是否等于装入件、失败试装后已处置或暂存件和未用退库件的合计。表主原有的旧电池和密封圈另行核对退还、废物转移或期末保管记录。分开的废物批次产生量等于有记录的转移量加期末库存减期初库存，并扣除无关流入。将两种来源电池的分账记录与汇总质量核对。 | cp_watch_episode, cp_watch_parts, cp_watch_fate | 净耗用配件数量或质量，及按材料和路线计量的废物质量 | maxell-silver-oxide-watch-cell, epa-used-batteries, epa-universal-waste |
| `balance_watch_packaging` | pet_blister, paperboard_backer, waste_pet_blister, waste_paperboard_backer | 按组成、供应边界和对应的领用批次归集拆下的包装。共用运输包装或组合包装的质量按适于该批次的实测组成或包装份额分配。将包装质量核对为废弃、复用、退还或暂存。已嵌入的包装投入负荷仅计一次，各项车间实际废弃量分别计量。 | cp_watch_parts, cp_watch_fate | 按材质归属的投入 kg 和按实际路线归属的废物 kg | ghg-product-inventory |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_watch_identity | completed_watch_repair | 核实有偿范围、原表保管标识、接收停走和电池耗尽证据、实际兼容更换件、有记录的合格走时、适用的密封检查结果和原表验收交还。发票或价目表本身不足以证明服务已完成。 | cp_watch_episode, cp_watch_check, cp_watch_parts |
| dq_watch_energy | workshop_grid_electricity | 证明匹配的计量时段和电力供应方、实际消耗、重复测试及物理分配依据。分别解释有据的无用电测试、读数缺失、估算和低于仪表分辨率的负荷。 | cp_watch_check, cp_watch_power |
| dq_watch_fate | waste_silver_oxide_cell, waste_nbr_gasket, waste_pet_blister, waste_paperboard_backer | 追踪实际化学体系或材料，以及拆除、失败、暂存、退还和废弃量。保留皮重和接收方凭证。后续去向未确定的应列为关联清单覆盖缺口。 | cp_watch_parts, cp_watch_fate |
| dq_watch_cohort | 所有清单行 | 核对接收队列的全部结果，披露失败、返工、排除和未结案的数量及背景链接缺口。区分实质不同的电池型号、检查规程、干式测试范围、场址能源或处理条件。数量采用明确的场址记录，本方法不设默认比率、数量范围或收益。 | cp_watch_episode, cp_watch_check, cp_watch_parts, cp_watch_power, cp_watch_fate |

## 9. 验证规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_watch_release` | `completed_watch_repair` | 确认一次唯一合格的有偿维修，且两个交接环节对应表主的同一只原表。追踪旧电池已确认耗尽、兼容性与装入电池、对照适用判据的实测走时、适用的干式密封测试结果和原表验收交还。拒绝单独电池零售、其他故障导致的停走、无证据的维修声明，以及重复或作废的交还记录。 | unsd-cpc3-87220, tissot-us-watch-service, grand-seiko-us-service-request, citizen-us-paid-repair, grand-seiko-caliber-battery, maxell-silver-oxide-watch-cell |
| `validate_watch_cohort` | 所有清单行 | 验证 N 大于零且匹配的接收队列已全部结案，合格的失败和返工事件负荷已核对，服务计数及电力、零件和去向记录采用兼容的时间窗口。核实共享负荷分母覆盖实际计量使用者，测试用电只计一次。记录覆盖缺失及不一致的平衡结果。 | ghg-product-inventory |
| `validate_watch_custody` | replacement_silver_oxide_cell, replacement_nbr_gasket, pet_blister, paperboard_backer, waste_silver_oxide_cell, waste_nbr_gasket, waste_pet_blister, waste_paperboard_backer | 核对计量数量、包装和配件的保管平衡、实际废弃量、材质、交接边界和接收方凭证。区分废旧电池与试装失败的新电池，核实其化学体系和路线。声明完整性前验证流标识和供应方链接兼容。 | maxell-silver-oxide-watch-cell, epa-used-batteries, epa-universal-waste, ghg-product-inventory |
| `validate_watch_claims` | `watch_battery_repair` | 报告已做的检查及证据缺口。结果限于观察到且范围明确的服务、适用的检查和实际交还。核查覆盖不完整时不得声明数据集关联完整。防水性能、保证走时周期、换电间隔、延长寿命和避免生产须另行界定范围并取得相应证据。 | tissot-us-watch-service, grand-seiko-us-service-request, ghg-product-inventory |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 作为观察到的一次指针式石英腕表维护情景的维修服务投入，须匹配确认电池耗尽的路线及服务交付边界。 |
| allowed_use | 一次范围明确的有偿纠正性锌–氧化银纽扣电池更换，匹配机型类别、交付判据、密封分层、场址用电和实际去向假设。 |
| excluded_use | 整个 CPC 子类、预防性换电、电池或腕表制造、其他化学体系、防水认证、腕表使用、默认维修频率、避免生产声明和寿命收益。 |
| required_metadata | 参考流限定信息、匹配队列全部结果、方法差异、计量和分配时段、已核实的流和供应方链接、声明的场址及期间、接收路线，以及后续处理或资本品的单独覆盖情况。 |
| required_quality_disclosure | 场址、期间及检查的代表性、证据完整性及可追溯的缺口、数量不确定性、实测与分配份额、已核查和排除范围、实际或未确认的废物去向。 |
| update_trigger | 适用腕表类别、电池化学体系或兼容零件类别、检查或密封范围、所有权和交还门槛、采集或用电汇集方法、投入包装或废物路线发生改变。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-87220 | official_guidance | 联合国统计司，《中心产品分类 3.0 版解释性说明》，2025 年 6 月 30 日，印刷页第 470 页，子类 87220。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 官方子类范围包括腕表维修及改动，支持较窄的纠正性维修路线。 |
| tissot-us-watch-service | handbook | 天梭美国，服务价格中的石英表和保养服务类型。https://www.tissotwatches.com/en-us/service-prices | 石英表有偿轻度换电服务，与范围较广的密封圈和防水性能维护区分。 |
| grand-seiko-us-service-request | handbook | 冠蓝狮美国服务工作室，服务申请页面的添加腕表和更换电池部分。https://grandseikoserviceusa.com/start-request/ | 型号、表后盖及唯一序列号证据，可识别的有偿电池服务和单列水密测试。不作为本 PCR 默认测试。 |
| citizen-us-paid-repair | handbook | 西铁城美国，零件与服务页面的服务与维修部分。https://www.citizenwatch.com/us/en/parts-and-services | 实际维修工作的检查、估价授权及付款。 |
| grand-seiko-caliber-battery | handbook | 冠蓝狮《石英腕表使用说明》电池部分。https://www.grand-seiko.com/instructions/html/GS_9F_en/BONDSYgghcatbi | 按型号识别兼容电池，并区分快耗尽的提示和接收时已经停走。 |
| maxell-silver-oxide-watch-cell | handbook | 麦克赛尔欧洲，SR920SW（371）技术产品资料。https://www.maxell.eu/product/sr920sw-371-10-pcs/ | 一次锌–氧化银电池的化学体系、石英腕表用途及示例泡罩形式。实际兼容件、质量及包装材质须取自车间证据。 |
| epa-used-batteries | official_guidance | 美国环境保护署，废旧家用电池页面的一次性电池部分。https://www.epa.gov/recycle/used-household-batteries | 按电池化学体系确定去向及专门收集的背景，采用车间适用的规则和当地实际去向凭证。 |
| epa-universal-waste | official_guidance | 美国环境保护署，通用废物页面的电池部分。https://www.epa.gov/hw/universal-waste | 适用废电池的一项商业管理框架实例。使用实际管辖规则与接收证据。 |
| ghg-product-inventory | standard | 世界资源研究所和世界可持续发展工商理事会，《产品生命周期核算与报告标准》，第 8 和第 9 章。https://ghgprotocol.org/product-standard | 前景数据质量、过程细分、物理因果分配及与清单声明分开的回收建模。 |
