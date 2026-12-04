---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.computer-and-peripheral-equipment-manufacturing-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 使用客户自有部件首次实体组装全新台式主机的收费服务

## 1. 范围与适用性

本 PCR 适用于在工场内单独收费的首次实体组装服务，交付一台全新、完整、无集成显示器的通用非服务器台式计算机主机。客户提供已制造完成、相互兼容且以散件状态交接的全新主要硬件，在整个过程中保有投入和成品主机的所有权，并取得首次留档验收和实物交接。服务商在作业期间受托保管硬件。只有能够凭记录单独归属其作业和资源的实体生产检查才纳入清单。 [unsd-cpc3-notes, unsd-isic4-2620, microcenter-new-parts, sirius-customer-parts, diamond-build-terms]

联合国统计司 CPC 第 88 类说明，制造服务的实物投入及产出均由服务提供方以外的单位持有，服务价值按服务费计。计算机和外围设备制造服务子类引用该说明。ISIC Rev. 4 第 2620 类纳入台式计算机实体组装，并区分电子元件、模块和通信设备的制造。符合相应货物边界的完整独立台式主机，其货物分类背景为 CPC 45250。本 PCR 只覆盖制造服务子类中较窄的路径，排除自营销售主机或零件、成套交付的完整系统、带集成显示器的计算机、便携式计算机、服务器、独立制造外围设备或模块、对现有设备的拆解和重装、修理及升级。交接后的运输、客户使用及主机报废处置也在边界之外。 [unsd-cpc3-notes, unsd-isic4-2620, unsd-cpc3-separate-tower]

Micro Center 说明工费与零件费分开，接受客户从其他渠道购买且相互兼容的全新零件，并区别提供重装服务。其整机组装业务与 Sirius Power PC 单独向客户自带零件收取的组装业务均可能捆绑实体作业和软件服务。Diamond Computers 的预约条款也说明接受客户自备零件组装，交接时登记零件，并可应客户要求安装软件。这些资料支持商业路径的存在。研究必须凭场址记录确认硬件状态、所有权、结清费用、授权验收、实物交接及分隔证据。元件选型或咨询、联网、访问或安全、数据处理、设置、配置、固件及任何软件使用或协助均在范围之外。混合测试或混合服务无法凭记录分隔时，将受影响的边界标记为未解决，不得提交完整路径数据集。 [microcenter-new-parts, microcenter-complete-build, sirius-customer-parts, diamond-build-terms]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.computer-and-peripheral-equipment-manufacturing-services |
| classification_refs | CPC 3.0 计算机和外围设备制造服务，较窄的服务边界见清单文件。 |
| covered_products | 以客户自有的全新兼容主要硬件，首次实体组装完整、独立、通用的非服务器台式主机，单独收费。 |
| excluded_products | 成品销售、成套系统、集成显示器的计算机及便携式计算机、服务器、独立元件和外围设备、现有设备作业，以及排除的软件或其他数字作业。 |
| representative_product | 工场首次验收并实物交接一台客户自有的新台式主机所交付的实体组装服务。 |
| production_route | 接收托管、留档的首次实体组装和可单独归属的硬件检查、交接前异常关闭、首次签署验收及实物交接。 |
| market_state | 已首次验收并实物交接的主机，客户始终保有所有权，实体组装费用单列且结清。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 用客户自有全新主要硬件，对一台新独立台式主机提供完整首次实体组装服务。 |
| How much | 一台唯一识别的完整主机首次验收并实物交接所对应的一项服务。 |
| How well | 客户或授权接收人员的签署或认证验收记录与工场责任方的记录共同确认实物身份、完整性、约定实体检查结果和暂停事项关闭。 |
| How long or cycle | 从留档的接收入库至首次签署验收并实物交接。费用结清可核实后回顾性计数。纳入可归属的交接前复检和纠正作业。 |
| reference_flow_link | desktop_assembly_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一台验收合格的新台式主机首次实体组装收费服务 |
| 参考流属性 | 件数 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 工单和主机标识; 申报的主机组装类别与实物部件边界; 接收时全新且独立兼容的主要零件; 连续客户所有权; 单列并结清的组装费; 注明日期的签署验收和实物交接; 场址和批次窗口; 可归属的实体检查与分隔证据; 返工及拒收边界; 测量覆盖和残余物实际去向。 |

服务计数与独立的主机托管计量对应同一实物。将该服务链接到实体主机模型时，应使用申报的接收和交接状态。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| accepted_count | desktop_assembly_service | 件数 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 核实签署验收、实物交接和费用结清后，每一唯一工单与主机组合只计一次首次合格交付。暂停、检查失败、组装未完成、只有发票或重复作业均不得计数。 |
| net_mass | 实物部件、主机、包装和残余物 | 质量 | kg | 采取经校准设备测量并去皮后的净质量。直接称量不可行时，可使用经核实的该部件净质量。记录质量依据、实物状态和测量不确定性。不得使用主机默认质量。 |
| electrical_energy | site_electricity_in | 能量 | kWh, MJ | 使用可归属时段的电能记录。需要换算时，仅按 1 kWh = 3.6 MJ 换算一次，并保留原始读数和覆盖边界。 |
| matched_basis | 可归属的清单行 | 申报的行属性 | 申报的行单位 | 以同一场址、路径和交付批次的正数合格服务件数除匹配的交换总量。保留质量、电能和件数的原始计量。费用、作业时间及主机质量均不适用于服务分母。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 工场依据工单接收全新、齐全、兼容的分立主要部件，状态与客户所有权已知，托管交接有记录。 |
| starting_condition_role | foreground_boundary |
| product_classification_scope | 对客户自有实物投入收费的较窄首次实体组装服务，终点为首次签署验收和主机的实物交接。 |
| recursive_input_rule | 将复检、测试或更换用件、托管变更和跨期作业连接到原始工单和最终去向。每个事件和交换只计入适用批次或单列路径一次。 |
| upstream_dataset_requirement | 客户部件及交接列入实物托管账。链接主机模型时，将其实际的上游部件制造及损失计入一次，并附加实体组装服务。服务模型计入服务商实际消耗投入品的供应负荷及归属本服务的残余物处理，各计一次。 |
| disclosure | 报告确切的费用与所有权证据、场址与批次、实体检查范围、相关作业分隔、托管变更的所有权和数量、电表覆盖、残余物去向、不确定性和未结事项。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_intake_title | desktop_assembly | 依据获批工单，逐项明确主要部件和成品主机的来源及所有权、单列组装收费和明细托管记录。纳入可归属的收货、拆除包装、实体组装和交接处理。主要硬件的采购与制造不计入服务商服务负荷账。 | unsd-cpc3-notes, microcenter-new-parts, diamond-build-terms |
| b_physical_check | desktop_assembly | 用留档的检查目的、实际结果、主机标识、工位及时间归属实体生产检查和复检。如果实体检查或其资源与排除的数字作业或支持活动重叠，须提供可分别核实的时段和资源。无法分隔时，应记录尚未解决的重叠边界，不得认定覆盖完整。商业报价、通用测试名称、假定占比或价差均无法证明独立的实体边界。 | microcenter-complete-build, sirius-customer-parts, diamond-build-terms, ghg-product-standard |
| b_signed_release | desktop_assembly_service | 将首次签署或认证的无条件验收及实物交接记录匹配至同一完整主机和工单。关闭所有暂停事项，核实独立费用结清后方可纳入批次。待取货通知、仅有付款发票、未实物交接的授权或未经验收的实物交接均不能证明交付。 | unsd-cpc3-notes, microcenter-complete-build, sirius-customer-parts |
| b_residual_fates | desktop_assembly | 将拒收及未使用的客户物品、撤下的零件、复用包装和服务产生的残余物跟踪至其实际托管方和去向。某拒收部件作为废物处理，须有授权及接收记录。归属的交接前处理及废物处理各计一次，主机后续使用、修理及寿命终止均在边界之外。 | diamond-build-terms, sirius-customer-parts, ghg-product-standard |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| desktop_assembly | 客户自有台式主机的首次实体组装 | required | 在申报场址和工单批次中可追溯客户自有新零件、实体组装与检查、首次签署验收和实物交接。 | foreground | desktop_assembly_service |

### 过程：客户自有台式主机的首次实体组装（`desktop_assembly`）

客户硬件按托管数量记录，并与实际物料清单勾稽。已并入某总成称量的零件不得再次单独计入。不同实物流逐项独立记录。服务商消耗的各项投入、各电力来源、各废物及直接观测的排放分别作为独立交换。下列条件性条目仅在实际发生时适用。临时检查用硬件记录为托管或共用设备。其任何经核实的耗用材料或残余物按负责的实体作业及实际去向仅计一次。其他观测到的材料、公用工程或排放遵守同一证据规则，并说明遗漏流为何未发生或未测量。公开资料未提供可移用的本路径用量范围、产出率、用电量、排放因子或分配份额。

#### 输入

##### 产品流

###### 新台式主机机箱 (`tower_chassis_in`)

记录所有者、部件标识及接收净质量，并注明机箱的出厂预装件边界。

- 选定流：新台式主机机箱
- 流属性/单位：质量 / kg
- 数量规则：实测可归属批次量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：microcenter-new-parts, sirius-customer-parts, diamond-build-terms

###### 新台式主板总成 (`motherboard_in`)

按接收状态登记主板并披露一体部件。独立接收的部件逐项登记。

- 选定流：新台式主板总成
- 流属性/单位：质量 / kg
- 数量规则：实测可归属批次量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：microcenter-new-parts, sirius-customer-parts, diamond-build-terms

###### 新台式处理器 (`processor_in`)

处理器与主板分别接收时，记录处理器标识和净质量。

- 选定流：新台式处理器
- 流属性/单位：质量 / kg
- 数量规则：实测可归属批次量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：microcenter-new-parts, sirius-customer-parts, diamond-build-terms

###### 新台式内存模块 (`memory_module_in`)

核对内存模块标识、实物件数及对应净质量。不同材料身份的模块分列。

- 选定流：新台式内存模块
- 流属性/单位：质量 / kg
- 数量规则：实测可归属批次量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：microcenter-new-parts, sirius-customer-parts, diamond-build-terms

###### 新内置固态硬盘 (`ssd_in`)

单列接收的固态硬盘。其他存储技术使用其实际交换条目。

- 选定流：新内置固态硬盘
- 流属性/单位：质量 / kg
- 数量规则：实测可归属批次量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：microcenter-new-parts, sirius-customer-parts, diamond-build-terms

###### 新台式电源总成 (`power_supply_in`)

核对独立电源，明确已计入称量质量的固定部件。

- 选定流：新台式电源总成
- 流属性/单位：质量 / kg
- 数量规则：实测可归属批次量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：microcenter-new-parts, sirius-customer-parts, diamond-build-terms

###### 新处理器风冷散热器 (`processor_air_cooler_in`)

存在独立接收的风冷散热器时单列。其他冷却总成按其实际身份另列。

- 选定流：新处理器风冷散热器
- 流属性/单位：质量 / kg
- 数量规则：实测可归属批次量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：microcenter-new-parts, sirius-customer-parts, diamond-build-terms

###### 新台式独立显卡 (`graphics_card_in`)

仅记录实际提供的独立显卡。集成功能保留在其所属部件身份内。

- 选定流：新台式独立显卡
- 流属性/单位：质量 / kg
- 数量规则：实测可归属批次量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：microcenter-new-parts, sirius-customer-parts, diamond-build-terms

###### 新主机机箱风扇 (`chassis_fan_in`)

只记录未并入机箱或散热总成称量的独立接收风扇。

- 选定流：新主机机箱风扇
- 流属性/单位：质量 / kg
- 数量规则：实测可归属批次量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：microcenter-new-parts, sirius-customer-parts, diamond-build-terms

###### 客户自有来料瓦楞纸板箱 (`owner_corrugated_box_in`)

接收时登记纸箱质量和托管，按标识连接实际复用、退回或丢弃去向。

- 选定流：客户自有来料瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：实测可归属批次量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：microcenter-new-parts, sirius-customer-parts, diamond-build-terms

###### 外购电网电力 (`site_electricity_in`)

基于工单计量或有证据的共用负荷将场址电力归属实体边界。链接数据集前确认实际供电区域和电压。

- 选定流：外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：实测可归属批次量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ghg-product-standard

###### 新钢制组装螺钉 (`new_steel_screw_in`)

记录实际消耗的服务商库存钢制螺钉。来料总成已包含的紧固件不重复计入。

- 选定流：新钢制组装螺钉
- 流属性/单位：质量 / kg
- 数量规则：实测可归属批次量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ghg-product-standard

###### 新瓦楞纸板箱 (`new_corrugated_box_in`)

只记录范围内交接实际使用的服务商新包装。复用客户包装沿用来料托管标识。

- 选定流：新瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：实测可归属批次量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ghg-product-standard

#### 输出

##### 产品流

###### 一台验收合格的新台式主机首次实体组装收费服务 (`desktop_assembly_service`)

依据关联工单和主机身份，将费用已结清且首次签署验收并交接的服务去重后计数。

- 选定流：一台验收合格的新台式主机首次实体组装收费服务
- 流属性/单位：件数 / item
- 数量规则：1 件
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-notes, microcenter-new-parts

###### 验收合格的独立台式主机 (`accepted_tower_out`)

记录该主机的实物交接净质量，扣除外包装并保持客户所有权链接。

- 选定流：验收合格的独立台式主机
- 流属性/单位：质量 / kg
- 数量规则：实测可归属批次量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：microcenter-new-parts, sirius-customer-parts, diamond-build-terms

###### 退回所有者的拒收台式主板总成 (`rejected_motherboard_return`)

退回时沿用原标识登记拒收主板，并记录接收方。其他退回部件按类型逐项登记。

- 选定流：退回所有者的拒收台式主板总成
- 流属性/单位：质量 / kg
- 数量规则：实测可归属批次量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：microcenter-new-parts, sirius-customer-parts, diamond-build-terms

###### 交还客户托管的复用瓦楞纸板箱 (`reused_corrugated_box_out`)

单独登记实际退回或复用的原纸箱，与丢弃纸箱和主机质量区分。

- 选定流：交还客户托管的复用瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：实测可归属批次量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ghg-product-standard

##### 废物流

###### 废弃瓦楞纸板箱 (`corrugated_box_waste`)

按实证登记丢弃净质量、接收方和处理方式。聚合物填充件单列。

- 选定流：废弃瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：实测可归属批次量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：ghg-product-standard

###### 送交废物处理的拒收台式主板总成 (`rejected_motherboard_waste`)

仅登记已获授权的废物转移。退回换件、暂存或去向未明均应作为不同的托管事件。

- 选定流：送交废物处理的拒收台式主板总成
- 流属性/单位：质量 / kg
- 数量规则：实测可归属批次量除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：microcenter-new-parts, sirius-customer-parts, diamond-build-terms

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | desktop_assembly | 工单专用的实体作业用电、消耗品和残余物处理直接归属。按计量支路、工单时段及确定的负荷状态拆分共用作业。记录共用的实体支持负荷，按经观察的因果依据分配其经计量的剩余量，并在全部相关工单和活动间核对份额。实体与数字作业不可分隔的时段仍为未解决。 | ghg-product-standard |
| a_custody | desktop_assembly | 将收费服务作为唯一参考产品。客户财产的退回属于实物托管转移。不得以货物价值为这些退回项分摊服务负荷，也不得给予避免生产抵扣。按责任和实际去向报告废物处理。处理如有回收产物，在所链接的研究中单独披露其处理核算。 | unsd-cpc3-notes, ghg-product-standard |
| a_failed_work | desktop_assembly | 将重复作业、检查及纠正归至各原始工单。同一可比生产批次中最终失败的合格路径尝试，其实体负荷纳入路径分子，结果与验收计数分开报告。范围外作业和未结工单保持单独可审计记录。 | ghg-product-standard |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_gate | desktop_assembly | 批次资格和已交付服务 | 工单、所有权和交接台账 | 工单标识、主机标识、场址、实体组装类型、接收日期、主要部件标识及全新状态、所有权证明、约定实体范围、收费行与结清、签署验收、交接事件及关闭状态 | 用工单和所有者记录核对付款及带有时间戳的首次验收和实物交接，并关联授权签署方及接收方。 | item | 每张工单及每次关闭 | 申报报告窗口，含前期未结工单及后续确认记录 | 指定工场和同质实体路径 | 每台合格主机按首次合格实物交接日期计一次，验收晚于实物交接时按验收日期计。结清用于核实资格，单独的结清日期不作为新的交付日期。核对所有开始、未结、转入单列路径、失败及关闭工单的实际去向。 | 签署记录、发票和结清核对、交接凭证、固定标识和异常日志 |
| cp_physical | desktop_assembly | 实体作业事件及分隔 | 工位及检查台账 | 工单及主机标识、实体作业标签、工位、事件时段、结果、失败、返工链接、重叠的范围外作业、可归属投入和资源读数 | 将各事件关联实际工单及检查记录。对照作业时间戳和独立资源读数审核重叠。记录未解决时段，不估算扣除。 | h, item | 每次尝试及纠正 | 所有合格生产时段，包括跨期作业证据 | 申报工位及佐证记录 | 每个关闭批次内可追溯实体事件只计一次。标明未分隔的重叠及其影响的交换。 | 签署的异常关闭记录、时间戳核对、覆盖及重叠审核 |
| cp_custody | desktop_assembly | 客户实物投入、主机交接、拒收及去向 | 明细托管、称量和去向台账 | 单品标识及所有权、逐项期初期末存量、接收及重新领用、净质量及去皮、部件边界、撤下、验收主机标识、退回授权和接收方、废物及处理凭证 | 按部件及主机标识匹配接收、领用、装入或退回及最终去向。使用经校准的秤或经核实的部件净质量。留存授权及去向证据。 | kg, item | 每次接收、存量变更及流出 | 从期初持有量到最终去向和合格批次截止 | 工场及首个有证据的接收方 | 采用分列的材料平衡，将客户来料及期初持有量与装入部件、退回、留存量和已归属废物相核对。 | 托管签署记录、秤检查、物料清单、净重交叉核对及接收确认 |
| cp_shop_input | desktop_assembly | 服务商辅料及归属残余物 | 库存领用和残余物台账 | 单品标识、所有权、采购量、领用量、未用量及消耗量、场址、工单或批次、包装标识、残余物类型及质量、接收方及路线 | 将领用、经核实净量和包装记录与工单或实体批次核对。将实际收集的残余物与转移及处理记录核对。 | kg | 每次领用、消耗或转移，在各批次内核对 | 批次时段及实际处理证据日期 | 工场仓库及有记录接收方 | 按各实物标识分别汇总可归属消耗投入品、回收后留存的库存及残余物。 | 称量、供应商及库存记录、退回单、废物联单 |
| cp_electricity | desktop_assembly | 实体作业和检查用电 | 电表及作业记录 | 供电区域及电压、电表标识及校准、时段和读数、负荷状态、工单及工位标识、范围、已分表计量的支路、重叠活动 | 在合格作业及检查时段读取工单级电表或已识别支路电表，并匹配同步作业日志。对独立测量的共用实体负荷保留因果依据并核对覆盖范围。 | kWh, h | 每个可归属计量时段及公用能源核对周期 | 匹配的作业时段，含可归属的重复及跨期工单 | 指定组装场址及明确的电表覆盖面 | 对直接实体用电和有证据的共用实体用电份额求和，已计量部分只计一次。 | 原始读数、电表核验、时段日志、供电总量核对和不确定性记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_release | desktop_assembly_service | N 为首次无条件验收、实物交接且结清已核验的合格工单与主机组合去重后的数量。同一场址、路径及报告窗口内关闭的合格路径最终失败尝试仅计入匹配分子。未结作业保留在工单账内，前期耗用资源结转至该去向关闭的批次。若无合格交付，批次账仍保留实测绝对量。 | cp_gate, cp_physical | 以 item 计的 N 及核对后的合格批次 | unsd-cpc3-notes |
| normalize_exchange | 所有清单行 | N 为正且批次已核对时，以 N 除各适用交换的实测可归属批次总量。匹配报告时段与关闭工单相关的全部作业。重大边界未解决或计数为零时不得发布归一化数值。 | cp_gate, cp_custody, cp_shop_input, cp_electricity, N | 每参考流的交换数量 | ghg-product-standard |
| reconcile_mass | desktop_assembly | 各实物托管账及标识按期初持有量加收货量，核对转移、留存数量、实际损失或废物及期末存量。主机净重与装入的客户部件及留在主机上的服务商材料核对。调查超过所述合成测量不确定性的差异。 | cp_custody, cp_shop_input | 客户与服务商的独立平衡、实物主机平衡及未解差异 | ghg-product-standard |
| attribute_energy | site_electricity_in | 汇总合格直接时段 kWh 和独立测量的共用实体负荷中有证据的份额。已设分表的耗电只计一次。除以 N，仅在数据集需要 MJ 时按每 kWh 3.6 MJ 换算。 | cp_electricity, cp_physical, N | 每项服务的可归属电耗及核对记录 | ghg-product-standard |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_cohort | 交接及范围 | 逐台核对连续所有权、单独付费范围、首次签署验收与实物交接、排除使用过或已部分组装的来料，以及实体路径类别。 | cp_gate、cp_physical，工场责任方与接收方审核，工单去向核对 |
| dq_segregation | 混合作业及电表时段 | 记录有据可查的实体范围及覆盖，保留实测分隔证据，在无法归属时标出未解决的重叠。 | 工单时间戳、检查范围和结果、经校准电表记录及供电量核对 |
| dq_balances | 硬件、投入品及残余物 | 保留质量、单位、所有权、去向及托管链，说明不确定性形式、依据及对平衡和结果的影响。调查重大未结差异，不得填入无依据的零值或默认产出率。 | cp_custody、cp_shop_input、称量检查、台账关闭、授权退回及接收或处理记录 |
| dq_representative | 研究用途 | 申报场址、时段、实测组装组合及共用资源覆盖。报告已知数据缺口及不确定性来源，涵盖电表、质量和共用资源归属。对影响结论的事项报告敏感性。 | 测量和分配记录、覆盖范围及经核查的不确定性披露 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | desktop_assembly | 标记并非全新、完整、独立的主机，或缺失连续客户所有权，或将主要硬件作为服务的一部分出售的情况。标记缺少单列结清的合格作业收费、首次签署验收或实物交接的申报产出。 | unsd-cpc3-notes, unsd-isic4-2620, microcenter-new-parts |
| v_attribution | desktop_assembly | 以原始记录关联实体作业、检查、复检和所用资源。未解决的重叠、代理扣除软件作业或不同批次分母使覆盖无法认定为完整。 | sirius-customer-parts, diamond-build-terms, ghg-product-standard |
| v_count | desktop_assembly_service | 要求按申报件数基准得出去重后的正数验收服务数，排除失败、有条件、未结和重复计数。核对已完成及失败工单分子，未结作业仅结转一次。 | ghg-product-standard |
| v_balances | desktop_assembly | 标记嵌套部件质量重复、上游重复计入、超出核实电表边界的用量，以及无依据的废物或复用去向。对照申报不确定性核对平衡。未知值保留为未解决。 | unsd-cpc3-notes, ghg-product-standard |
| v_links | desktop_assembly | 核实各申报交换具有对应实物或收费服务的身份、兼容参考属性和单位、来源证据及正确的托管或负荷处理。通用硬件流不得代替收费服务。 | ghg-product-standard |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 每台完整台式主机首次验收并实物交接的工场前景服务单元过程，附客户实物托管账。 |
| downstream_use | 链接至符合边界、独立申报的实体主机模型一次，后者计入实际零件生产及损失。 |
| allowed_use | 相符场址或具代表性的场址类别、实体组装范围、连续客户所有权、费用、验收界点及独立有据的实体活动。 |
| excluded_use | 货物生产组合或销售代理、不完整的混合服务、交接后配置或支持、客户使用或全寿命环境足迹。 |
| required_metadata | 指定场址和研究时段、组装及部件边界、合同和收费凭证、所有权及交接记录、材料和用电基准、排除项及去向覆盖率。 |
| required_quality_disclosure | 批次匹配、保留和排除记录、分隔和测量不确定性、证据覆盖、残余物去向以及未结平衡或身份。 |
| update_trigger | 组装范围、工序分隔、交接门槛、所有权、计量边界、所用资源或废物路线的重大变动。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 《产品总分类 3.0 版解释性说明》纸面第 473、481 页，支持所有权、费用及制造服务边界。 |
| unsd-isic4-2620 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2620 | ISIC Rev. 4 第 2620 类，支持台式计算机组装及其制造边界。 |
| unsd-cpc3-separate-tower | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/45250 | CPC 3.0 其他自动数据处理机器，为符合条件的独立主机提供货物分类背景。 |
| microcenter-new-parts | extension_guidance | https://microcenter.zendesk.com/hc/en-us/articles/32943893334679-Custom-Build-Service-FAQ | 服务商有关独立人工收费、接受从其他渠道购买的全新兼容部件，以及重装区别的条款。 |
| microcenter-complete-build | extension_guidance | https://www.microcenter.com/site/service/instore-service-complete-build.aspx?rd=1 | 整机组装业务、接受外部购入零件，以及服务套餐可能包含范围外作业。 |
| sirius-customer-parts | extension_guidance | https://siriuspowerpc.com/product/custom-build-fee/ | 独立服务商对客户自备零件组装单列费用，并描述硬件核验及捆绑作业。 |
| diamond-build-terms | extension_guidance | https://www.diamondcomputers.co.uk/book?service=5 | 服务商的托管接收条款、客户自备组装部件、异常处理以及按需安装软件。 |
| ghg-product-standard | standard | https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 《温室气体核算体系产品生命周期核算与报告标准》。支持前景数据、过程拆分及因果归属、分配和不确定性原则。 |
