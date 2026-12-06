---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.domestic-appliance-manufacturing-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 家用卧式吸尘器有偿工厂装配服务

## 1. 范围与适用性

本 PCR 适用于单独收费、首次在工厂装配全新完整的家用有线卧式吸尘器，限干式吸尘且无联网功能。工厂收货前，客户已经拥有经识别的主组件套件，包括机身和电机风机总成，并持续拥有这些主要投入、在制品和成品。可纳入有独立记录的服务方辅助紧固件、耗材或交付包装，前提是它们不替代任何主组件。首次验收交回时，工厂将客户所有的成品转交给客户或其授权接收方。参考输出是为该台设备完成的装配服务。

CPC 3.0 第 88 部适用于服务提供方对其他单位拥有的实物投入开展制造的情形，产出也归其他单位所有，服务价值按加工费计量。子类 88757 将此说明用于家用电器制造服务。ISIC 第 4 版 2750 类涵盖家用电动吸尘器制造，排除商业、工业及机构用吸尘器。Biazet 的存档资料列明实际装配过的飞利浦吸尘器系列，其现行家电页面也将吸尘器列为已实施产品。行业协会的独立现场走访证实该厂生产吸尘器整机。Biazet 的装配服务明确提供客户自有部件供料方式，并说明整机、出厂检验、测试、追溯和向客户交付。其合作页面说明商定服务范围、成本及生产阶段。飞利浦 Performer 产品规格提供了完整干式卧式吸尘器配置的实例。上述来源支持所界定的产品及商业服务路径。每一队列的权属链、独立装配费、验收交回应以同期订单及场址记录确认。参见 `unsd-cpc3-notes-2025`、`unsd-isic4-2750`、`biazet-production-archive`、`biazet-household-appliances`、`applia-biazet-visit-2022`、`biazet-assembly-service`、`biazet-cooperation` 和 `philips-performer-specification`。

排除由工厂自有并出售的整机、单独制造的电机、线束、注塑件或附件、仅装配整机子模块，以及独立的设计、检验、包装和物流。排除使用过或已放行吸尘器的维修、再制造和翻新，也排除嵌入式、商用、工业用、电池供电、机器人、联网和可吸液型清洁设备以及其他家电。产品分销、家庭使用及已交回产品的终端处置单列于工厂清单之外。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.domestic-appliance-manufacturing-services |
| classification_refs | 对 CPC 3.0 家用电器制造服务的较窄关系。查阅规范映射以确认验收决策。 |
| covered_products | 使用客户自有主组件，以单独收费方式，在工厂首次装配全新完整、市电供电、仅干式且无联网功能的家用卧式吸尘器。 |
| excluded_products | 服务方自有货物销售、零部件或独立工序、现有家电的维修或再利用、其他吸尘器类型、其他家电和场外阶段。 |
| representative_product | 完成一台符合约定家用配置且已验收的全新干式卧式吸尘器装配的服务。 |
| production_route | 核验部件收货、厂内装配、检验和接受状态记录、可归属的验收前返工以及验收后的工厂交回。 |
| market_state | 在工厂完成客户所有整机的首次验收交回时，完成单独收费的制造服务。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 对客户自有主组件实施首次工厂装配，以交付一台符合条件的完整家用卧式吸尘器。 |
| How much | 一台验收合格设备对应一次已完成的服务。 |
| How well | 包括订单所列部件和标准附件的全新完整约定配置具有可追溯的符合性处置记录和一次有凭据的验收交回。 |
| How long or cycle | 从核验收货到首次工厂验收交回的一次完整周期。队列结清前核对所有可归属的加工尝试。 |
| reference_flow_link | vacuum_assembly_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的家用卧式吸尘器工厂装配服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 服务订单及可识别的单独装配费凭据; 对主组件和最终吸尘器的在先且连续的客户权属; 所有者、场址、期间及队列; 主组件批次和成品序列号或等效唯一标识; 申报型号、修订版及所含标准附件; 经批准的放行要求及关联的符合性处置; 工厂验收交回记录、授权接收方及事件时间; 工厂投入、存货和剩余物去向的覆盖范围 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_first_accepted | vacuum_assembly_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 每一台符合范围的设备只在首次合格交回后计一次。检验通过、复测、发运及后续退回分别记录。 |
| custody_net_mass | 部件和整机实物移交 | 质量 | kg | 使用经校准的称量设备，或使用已核实且与订单关联的批次净质量。保留皮重、配置和可追溯标识。验收整机净质量包括约定的标准附件，排除运输和交回包装。按件记载的库存记录应使用准确件数和已核实的批次净质量换算。 |
| attributable_grid_energy | factory_electricity | 能量 | kWh | 使用可归属于从收货到放行边界各作业的实际有功电能读数。保留原始计量单位。需要 MJ 时，按 3.6 MJ 每 kWh 换算。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 根据服务订单及其权属条款，在场址接收有明确标识的全新客户自有主组件并留存记录。 |
| starting_condition_role | 实物移交至工厂暂时保管，用于单独收费的制造服务。 |
| product_classification_scope | 工厂首次装配可独立使用的市电供电、无联网功能、仅干式的家用卧式吸尘器。按场址、兼容配置和已界定队列划分。 |
| recursive_input_rule | 部件和整机标识贯穿库存及处置台账。内部在制品及重复领用维持在厂界之内。零部件此前的制造纳入零部件数据集，不重复启动装配服务。 |
| upstream_dataset_requirement | 电力、服务方投入及处理使用已声明的供应商或背景数据引用。下游研究采用一致约定保留客户自有主组件的上游清单，每项只链接一次，即便该组件不归服务商所有且采购成本不由其承担。 |
| disclosure | 声明所有者、合同范围、费用凭据、场址、期间、配置、交回边界、验收数量、期末未结存货、归属基准、剩余物去向和未覆盖数据。商业敏感凭据可采用可追溯的引用。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| owner_input_and_service_fee | 适用资格 | 将订单、实物接收和主组件与可独立追溯的投入批次、在制品和整机权属凭据逐一匹配。将独立收费项目或等效结算证据与本服务匹配。客户的运输标签、零部件采购服务和品牌标签本身不足以证明法律权属及收费基准。 | `unsd-cpc3-notes-2025`, `biazet-assembly-service`, `biazet-cooperation` |
| foreground_gate | 工厂制造及放行 | 纳入可归属的收货、内运、装配、工厂检查、验收前返工、场址辅助活动以及交回所需包装。首次实物移交给所有者或授权接收方，且具有同一订单对应的验收放行时，结束前景边界。书面约定可指定厂界授权接收方。单独的检验通过或承运人提货不足以确认验收。场外运输和分销另行建模。 | `biazet-assembly-service`, `biazet-household-appliances`, `eu-ilcd-general-lca` |
| residual_boundary | 实物保管与实际处理 | 将可再使用的客户退回件及其他实际移交与废物分开记录。按状态、实际接收方和处理途径识别废物。仅记录实测或有依据的基本流释放并注明受纳环境。向处理方移交的废物属于废物流。 | `eu-ilcd-general-lca` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| vacuum_factory_assembly | 受托装配卧式吸尘器 | required | 工厂、兼容配置和合格订单均可明确识别，且队列已结清。 | 装配与首次验收，包括可归属的收货、搬运、工厂检验、返工和交回。 | vacuum_assembly_service |

建立一个前景过程，分别保存场址实物保管、部件领用、电力、检验和交回记录。下列流卡列出有记录时适用的示例或核心交换。对其他可单独识别的实际库存物料、公用工程、包装材料、剩余物和基本流逐项建立原子交换。物料清单说明应核查什么，并支持身份和配置识别。实际领用、退回和盘存记录决定清单数量。已核实为单一库存总成的物料记录为一项实物交换，其内含部件不重复计入。对于未列出的其他独立物料，以及工厂检查投入或基本流，在有证据时保留实际途径和去向。将确证未发生、缺少实测数据和流身份未核验分别记录。公开来源未提供具代表性的前景量、产率区间、拒收率、电力或分配因子。

### 过程：受托装配卧式吸尘器（`vacuum_factory_assembly`）

#### 输入

##### 产品流

###### 客户自有吸尘器机身总成（`owner_body`）

仅当整套壳体作为一个经识别的库存品项实物收货时记录。

- 选定流：客户自有吸尘器机身总成
- 流属性/单位：质量 / kg
- 数量规则：整套壳体以单独库存品项从客户接收时，记录其标识。将可归属队列的实收净质量除以 N，包括明确关联至工单的更换件。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`biazet-assembly-service`

###### 客户自有吸尘器电机风机总成（`owner_motor_fan`）

这一主总成移入场址保管，所有权继续归客户。

- 选定流：客户自有吸尘器电机风机总成
- 流属性/单位：质量 / kg
- 数量规则：按批次和订单跟踪作为已核实库存品的主要电机风机总成。将可归属队列的入厂净重除以 N。部件分开入库时分别记录经核实的交换。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`biazet-assembly-service`

###### 客户自有吸尘器市电线组（`owner_mains_cord`）

市电线组作为单独品项接收时列入本行。

- 选定流：客户自有吸尘器市电线组
- 流属性/单位：质量 / kg
- 数量规则：实际单独接收市电线组时记录。若线组已计入接收的更大总成，则不重复记录。可归属实收净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`philips-performer-specification`

###### 客户自有吸尘器吸尘软管（`owner_hose`）

指纳入已声明交回配置的软管。

- 选定流：客户自有吸尘器吸尘软管
- 流属性/单位：质量 / kg
- 数量规则：验收配置包含且单独接收吸尘软管时使用此流。将相关实收净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`philips-performer-specification`

###### 客户自有吸尘器延长管（`owner_wand`）

指约定配置中单独供应的硬管或延长管。

- 选定流：客户自有吸尘器延长管
- 流属性/单位：质量 / kg
- 数量规则：验收配置含单独接收的延长管时使用。将相关实收净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`philips-performer-specification`

###### 客户自有吸尘器地面吸头（`owner_floor_nozzle`）

指随整机交付的指定地面吸头。

- 选定流：客户自有吸尘器地面吸头
- 流属性/单位：质量 / kg
- 数量规则：记录约定配置中单独接收且兼容的地面吸头。将可归属实收净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`philips-performer-specification`

###### 客户单独供给的飞利浦 Performer FC9170/67 可水洗 HEPA 13 排气滤芯总成（`owner_washable_exhaust_filter`）

首次工厂装配实际独立接收、符合物料清单并装配或耗用该款可水洗 HEPA 13 排气滤芯总成时纳入。由装配记录证明实际等级和适配性。客户机体已包含的滤芯只计入机体物料清单。独立销售的备件不属本服务。

- 选定流：客户单独供给的飞利浦 Performer FC9170/67 可水洗 HEPA 13 排气滤芯总成
- 流属性/单位：质量 / kg
- 数量规则：结案批组实际领用并消耗且经核实的滤芯总成净质量 kg 除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`philips-performer-specification`

###### 客户自有吸尘器集尘袋（`owner_dust_bag`）

此流适用于符合范围的有袋机型的初装集尘袋。

- 选定流：客户自有吸尘器集尘袋
- 流属性/单位：质量 / kg
- 数量规则：若约定的有袋型号含单独接收的新装集尘袋，则记录可归属队列的实收净质量除以 N。另行销售的备用袋排除在本服务之外。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`philips-performer-specification`

###### 服务方供给的钢制装配螺钉（`provider_steel_screw`）

从服务方库存领用的辅助紧固件单列为投入。

- 选定流：服务方供给的钢制装配螺钉
- 流属性/单位：质量 / kg
- 数量规则：仅在库存记录证明服务方单独供给的钢螺钉由同一队列耗用时使用。核对已领用和未用退回的净质量，将队列耗用质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`eu-ilcd-general-lca`

###### 交回用新瓦楞纸板箱（`release_carton_in`）

记录为约定放行而单独领用的瓦楞纸板箱。

- 选定流：交回用新瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：只纳入本次工厂交回实际耗用的必要纸箱。扣除未用退库后，将核对的领用质量除以 N。其他包装品项如有，分别建模。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`biazet-assembly-service`

###### 装配工厂购入的电网电力（`factory_electricity`）

指穿过工厂边界输入的有功电能。

- 选定流：装配工厂购入的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：将队列实际归属的有功电能除以 N。将装配、检查、返工及相关辅助用电保留在匹配的工厂窗口内。核对专用和共享计量，避免重叠。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`eu-ilcd-general-lca`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 已验收的家用卧式吸尘器工厂装配服务（`vacuum_assembly_service`）

此定量参考表示为一台符合条件的全新整机完成的独立收费服务。

- 选定流：已验收的家用卧式吸尘器工厂装配服务
- 流属性/单位：物品数量 / item
- 数量规则：1 item
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-notes-2025`

###### 已验收的客户自有干式卧式吸尘器（`owner_appliance_out`）

整机以有记录的状态由厂界移交，所有权未变。

- 选定流：已验收的客户自有干式卧式吸尘器
- 流属性/单位：质量 / kg
- 数量规则：将已验收且符合条件的整机移交净质量除以 N。纳入约定配置所含标准附件，交回包装另列。实物保管流不另计工厂服务费或负荷。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`philips-performer-specification`

###### 随整机交回移交的瓦楞纸板箱（`release_carton_out`）

使用此类包装时，纸箱随已验收整机过厂界。

- 选定流：随整机交回移交的瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：将实际交回纸箱的净质量除以 N。与包装领用、破损物和留存库存核对。这是一项包装实物移交。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`biazet-assembly-service`

###### 退回客户的未用自有吸尘器电机风机总成（`owner_motor_return`）

指有证据、处于可再用状态的客户自有物对外退回。

- 选定流：退回客户的未用自有吸尘器电机风机总成
- 流属性/单位：质量 / kg
- 数量规则：原总成未经使用、经核实可再用且实际离厂退回所有者时使用。将退回净质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`biazet-assembly-service`

##### 废物流

###### 废弃的飞利浦 Performer FC9170/67 可水洗 HEPA 13 排气滤芯总成（`rejected_washable_exhaust_filter`）

仅纳入从实际合格范围内装配作业单独拆出、身份相符且独立接收处理的滤芯。完整报废吸尘器内的滤芯只随整机废物计量。

- 选定流：废弃的飞利浦 Performer FC9170/67 可水洗 HEPA 13 排气滤芯总成
- 流属性/单位：质量 / kg
- 数量规则：经核实单独移交的滤芯废物净质量 kg 除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`philips-performer-specification`

###### 送交废物处理的未验收卧式吸尘器整机（`rejected_appliance_waste`）

验收前不合格整机实际移交为废物后列入本流。

- 选定流：送交废物处理的未验收卧式吸尘器整机
- 流属性/单位：质量 / kg
- 数量规则：仅在已识别的不合格整机实际作为废物移出保管时使用。将出厂净质量除以 N。排除返工、扣留或实物退回的整机及拆出后已另列清单的部件。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`eu-ilcd-general-lca`

###### 废弃瓦楞纸板箱（`corrugated_carton_waste`）

实际废弃的瓦楞纸板箱在本行独立记录。

- 选定流：废弃瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：单独识别的报废纸箱存货实际运出场址处理时使用。将实际出厂净质量除以 N。仅纳入可归属队列的存货，并记录实际接收方及处理。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 item 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`eu-ilcd-general-lca`

##### 基本流

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| separate_custody_and_service | 服务和实物流 | 将现场制造负荷归于已验收的制造服务。客户自有部件、在制品和交回整机列入实物台账。综合产品模型分别链接一次整机的部件清单和制造服务。整机的实物交回无单独出售的共同功能。 | `unsd-cpc3-notes-2025`, `eu-ilcd-general-lca` |
| partition_measured_energy | 共享场址资源 | 优先采用单独的工单读数、专用回路数据或单独计量的时段。当计量范围涉及多项订单或服务时，采用有依据的物理因果记录分摊实测总量，例如覆盖所有受益工单并按实测负荷加权的设备占用记录。记录窗口边界、驱动量的观测值、范围内外份额、空闲或待机处理、总量闭合及敏感性。物理归属缺少依据时，记录缺口。不得按商品价值或设备额定功率分摊。 | `eu-ilcd-general-lca` |
| attribute_pre_acceptance_attempts | 返工、报废工单与延迟放行 | 纳入可归属于队列的实际加工尝试、重复检查及不可恢复的不合格件。符合范围的返工整机只在验收时计一次。对截止时仍扣留的单元，结转已追溯资源耗用，或明确核对其期初期末负荷，不将这些单元计入完成数。按可追溯因果队列仅归属一次失败尝试。队列验收数为零时无单位服务结果。 | `biazet-assembly-service`, `eu-ilcd-general-lca` |
| trace_waste_fate | 处理和回收 | 归入与队列有关且有记录的废物搬运和处理。可再用存货的退回单列，任何资源回收主张均须有接收和处理凭据。若确有单独出售的回收产出并构成共同功能，应先披露边界和方法并重审分配，再判断可否计入抵扣。 | `eu-ilcd-general-lca` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_gate | vacuum_factory_assembly | 适用资格和首次验收服务 | 服务订单、权属记录、放行和实物交回 | 场址；队列；订单；主组件批次标识；收货、在制和放行各时点的权属；收费凭据；配置；单元标识；检验处置；授权验收及交回事件；日期；接收方 | 以可追溯标识将独立订单及收费记录与批次保管、生产历史、签署的验收或等效授权和实物交回证明连接 | item | 每笔订单、候选整机及事件 | 从核验收货至首次合格交回或有记录的最终处置 | 已声明工厂和适用型号修订版 | 仅统计首次合格验收交回为 N。将返工、扣留、不合格和重复记录保留在队列核对中 | 可追溯脱敏的权属、收费、质量放行、接收方及签收记录和有版本的验收要求 |
| cp_custody_stock | vacuum_factory_assembly | 客户套件、服务商物料、整机交回和物料退回 | 库存台账、收货、校准称重和批次质量记录 | 订单；库存品项；批次；所有者；单元或批次标识；期初库存；收货；领用；退回；最终去向；期末库存；净质量；皮重或单件质量基准；附件范围；滤芯料号及供应商规格、物料清单版本、单独领用或预装、实际装配数量、净质量或计数与匹配单件质量、留存和未用退回或单独接收废物 | 按实物库存和校准后的净质量或经核实的批次质量核对交易历史，将耗用及更换件关联到单元、订单和最终处置 | kg | 每次存货变动或有证据的可称量批次，并核查期初和期末库存 | 同一队列及可归属的期初期末库存 | 已声明场址的收货、线边库存、返工、隔离和放行点 | 按物料身份和权属汇总。扣除内部退料，每次厂界跨越只记录一次。分配给已完成整机前先完成期末未结存货核对 | 校准衡器或质量记录、截止盘存核对、标识溯源及差异解释 |
| cp_factory_energy | vacuum_factory_assembly | 可归属的工厂有功电量 | 电表数据和设备占用记录 | 电表和回路；期间；起止读数；单位；活动；型号和订单；实测负荷；运行时间或占用；待机；计量缺口；共享电量分配份额 | 将专用电表或分表读数与订单时间戳及设备日志连接。混合窗口保留实测总量及实测物理分配驱动量 | kWh | 按工单或计量区间并进行班次核对 | 与收货、装配、检验、返工和放行匹配的时间窗口 | 已披露边界内的工厂设备、检验台及相关公共服务 | 汇总专用读数和有依据的共享分配量。核对所有共享负荷，归属于结清队列的电量除以 N | 电表登记和校准或合理性核查、时段、权重、覆盖范围、空闲处理和分配汇总 |
| cp_material_fates | vacuum_factory_assembly | 验收前不合格品、包装及剩余物 | 库存和质量处置以及处理和回收记录 | 单元或批次标识；材料及状态；所有方；净质量；退回、再用、扣留或移出状态；接收方；收运日期和处理凭据 | 将不合格和退回记录关联至称重的出厂物料及处理凭据。未解决的期末未结存货或未知处理继续保留在记录中 | kg | 每次退回、不合格品处置、废物移交或队列结清 | 同一队列，披露处理时滞和未结存货 | 厂界及可确认的下游接收方 | 将实际退回客户和厂内再用与有凭据的废物运输分开。每项实物数量只归属一次，可归属流量以 N 归一化 | 核实的库存记录、交回或处置记录、联单或接收方确认及其处理关联 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| derive_service_count | vacuum_assembly_service | N 等于有首次工厂验收交回凭据且符合范围的不同设备标识数。保留包含可归属失败尝试的完整队列。N 为零时不生成单位服务量。 | `cp_order_gate` | 已完成装配服务和匹配的分母 | `unsd-cpc3-notes-2025`, `biazet-assembly-service` |
| reconcile_physical_flows | 实物保管清单 | 按各库存品项核对，期初存货加收货等于期末存货加净领用、对外退回和有记录的损失。未耗用的内部退料从总领用扣除。就整个厂界物料平衡，期初物料存货及在制品加实物收货，与期末物料存货及在制品加实际出厂质量核对。适用时包括整机、包装、客户退回物、送处理物及其他有凭据的出厂实物。内部回用和重复发料不进入厂界平衡。对每项合格实物交换，将核对后的队列量除以 N。 | `cp_custody_stock`, `cp_material_fates`, N | 每项服务经核对的实测交换量 | `eu-ilcd-general-lca` |
| reconcile_exhaust_filter | owner_washable_exhaust_filter; rejected_washable_exhaust_filter | 对有证据且单独领用的可水洗排气滤芯，按料号和版本核对库存变化、新领用、装配量、可用退回及有记录的报废。直接称量净质量，或用核实件数乘以同批实测单件净质量。按实际接收凭证归属，不从整体混合的整机废物中扣减估计滤芯量。两个符合条件的滤芯交换均按同一首次验收件数归一化一次。 | cp_custody_stock; cp_material_fates; derive_service_count | 每台首次验收整机对应的 kg | `philips-performer-specification` |
| attribute_and_normalize_energy | factory_electricity | 将可归属的专用用电与每个共享实测电量乘以经论证的队列驱动份额后相加。驱动份额等于合格实测驱动量除以窗口内所有受益工单或活动的实测驱动总量。将队列电量除以 N，确有需要时换算为 MJ。 | `cp_factory_energy`, N | 每项服务可归属的工厂电量 | `eu-ilcd-general-lca` |
| assign_observed_dispositions | 保管物退回与废物输出 | 按最终去向汇总实际发生且独立识别的每项出厂移交或废物流的净质量。相应出厂质量除以 N。扣留和厂内回收的物料继续保留在存货核对中，直至实际跨越厂界。 | `cp_custody_stock`, `cp_material_fates`, N | 按去向记录的每项服务出厂质量 | `eu-ilcd-general-lca` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| order_and_title_quality | 适用资格及参考数量 | 核查主要物料和整机权属连续性、独立收费和授权首次验收交回。从已验收序列号逆向抽查，同时从收货批次正向抽查。 | 匹配的订单条款、客户权属凭据、装配收费、收货、质量处置和交回记录 |
| closed_cohort_quality | 库存、输出及加工尝试 | 在披露的计量容差内核对验收标识、全队列装配及检查尝试、实物盘存、返工、不合格和剩余在制品。查明无法解释的短缺或盈余。 | 序列号事件导出、附皮重的库存台账、报废和退回记录、统计截止点及核对记录 |
| actual_energy_quality | 共享及专用活动 | 说明实测电能时段的边界和覆盖，交代物理驱动量的依据、范围外负荷、共享分配敏感性及估算或缺失数据的影响。 | 电表读数及可信度检查、产线和检验日志、驱动量计算和共享总量核对 |
| verified_fate_quality | 废物、回收和未发生主张 | 使用可追溯接收方和实际处理凭据。区分处理未核实、确证未发生、数据不可得及背景建模假设。 | 称重单、废物签收和处理确认或凭据不可得记录，以及场址调查 |

## 9. 验证规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_eligible_service | 适用资格及参考流 | 主要部件或放行整机的权属转移给服务商、装配费无法单独识别、范围仅包括附件或替换模块的装配，或产品不符合所声明的干式家用配置时，判定不适用。收费、权属或放行证据缺失或不足时，标为待确认，暂不形成符合要求的数据集结果。 | `unsd-cpc3-notes-2025`, `unsd-isic4-2750`, `biazet-assembly-service` |
| validate_gate_and_count | 定量参考及实物保管 | 逐台核对每项首次工厂验收交回的唯一标识、符合性、书面验收授权及实物移交。要求 N 为正且与清单队列一致，将另行申报的实物整机与所计设备进行核对。对仅按收货、包装箱、加工尝试、复测或发运计算的数量判为不合格。 | `biazet-household-appliances`, `biazet-assembly-service` |
| validate_stock_and_power | 清单覆盖 | 核查期初期末存货、客户实物收货、独立识别的服务方投入、实测用量、处理、时间匹配和净质量基准。对共享负荷校核逐项分摊、总量覆盖及可复现性。标出库存不平、实物与服务负荷重复计算、无依据的零值、铭牌功率推算用电和无依据分配。 | `eu-ilcd-general-lca` |
| validate_residuals_and_limits | 输出范围与质量 | 核查实际实物移交、废物处置及处理依据。排除推测性的回收抵扣或将已退回物料重复记作废物。将缺失数据和限定信息标为覆盖缺口。用作可互操作数据集之前，审核未解决的原生流匹配。 | `eu-ilcd-general-lca` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 全新家用干式卧式吸尘器单独收费工厂装配的归因型门到门单元过程。 |
| downstream_use | 用作吸尘器供应链建模的直接投入。按需求独立链接客户组件的实际清单，工厂转换只计一次。 |
| allowed_use | 相同申报服务路径、权属基准、场址、合格完整配置和首次工厂验收放行边界。 |
| excluded_use | 整机销售、吸尘器全生命周期或使用阶段清单、其他清洁设备路线、现场维修、工艺指南、法规或产品符合性声明，以及未经核实的工厂数据比较。 |
| required_metadata | 所有者、服务方场址和区域、配置和附件、合同及费用权属和验收交回证据引用、代表性期间、队列界定、验收数量、实物质量基准及清单覆盖。 |
| required_quality_disclosure | 一手数据和覆盖范围、计量、共享归属及敏感性、库存核对、返工及不合格品处理、供应者和废物去向、未解决流身份、遗漏流及不确定性。 |
| update_trigger | 型号或部件权属模式变更、场址或产线变更、计量或分配边界变化、验收边界变化、能源组合或已记录处理方式显著变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [联合国统计司《CPC 3.0 解释说明》，2025 年 6 月 30 日，第 473 和 482 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 第 88 部的权属及收费规则和子类 88757。 |
| unsd-isic4-2750 | official_guidance | [联合国统计司 ISIC 第 4 版 2750 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2750) | 家用电动吸尘器制造及相邻类别排除项。 |
| biazet-production-archive | literature | [Biazet S.A. 手册生产部分，第 4 页，2014 年 2 月 10 日存档](https://web.archive.org/web/20140210232137id_/http://www.biazet.pl:80/pol/pdf_pol.pdf) | 飞利浦 Specialist、Universe 和 Mobilo 系列的实际生产。 |
| biazet-household-appliances | literature | [Biazet 家电制造实施案例](https://www.biazet.pl/en/agd/) | 吸尘器项目、完整设备、出厂质量及交付背景。 |
| applia-biazet-visit-2022 | literature | [APPLiA 到访 Biazet S.A. 的记录，2022 年 3 月 28 日](https://applia.pl/z-wizyta-w-biazet-s-a-firmie-czlonkowskiej/) | 独立的吸尘器整机制造现场观察。 |
| biazet-assembly-service | literature | [Biazet 产品装配服务，包括装配、质量控制、追溯和常见问题](https://www.biazet.pl/en/usluga-montazu/) | 独立的客户自有部件选项、整机装配、出入厂质量、测试和客户交付。 |
| biazet-cooperation | literature | [Biazet 合作方式，项目分析和商业报价](https://www.biazet.pl/en/wspolpraca/) | 特定项目的报价、范围、成本和交付阶段。 |
| philips-performer-specification | literature | [飞利浦 Performer FC9170/67 产品规格，第 1 和 3 页](https://www.documents.philips.com/assets/20230414/b6b3c3437bcc4c28901fafe4005fa460.pdf) | 有线家用干式卧式完整配置的示例。 |
| eu-ilcd-general-lca | handbook | [欧盟委员会联合研究中心《ILCD 手册：生命周期评价通用指南》，2010 年，第 7.4、7.6 和 7.9.3 节](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf) | 边界、清单、归属层级和物理分配指导。 |
