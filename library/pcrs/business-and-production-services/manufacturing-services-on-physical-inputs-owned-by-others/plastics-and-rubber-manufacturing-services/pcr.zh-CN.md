---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.plastics-and-rubber-manufacturing-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 聚丙烯初级形态粒料委托配混服务

## 1. 范围与适用性

本 PCR 适用于在一个明确的工厂按服务收费，将客户拥有的已备妥原生聚丙烯（PP）初级树脂及合同规定的相容添加剂进行熔融配混，制成客户指定的单一牌号散装初级形态粒料。边界始于有记录的客户物料接收，包含生产线准备、配料、熔融配混、造粒、状态调节、可归属的返工及批次检验，止于发运前首次获准合格放行并测得粒料净质量。记录客户对原料和产出粒料持续拥有所有权，以及收料和放行时的保管责任。定量参考对象是受托配混服务，待交还的粒料另作为实物产出。［unsd-cpc3-2025；green-plast-pp-compounding；ccc-toll-compounding］

CPC 3.0 第 88 部门以客户保有所有权和加工服务费界定制造外包，88423 引用该总注。ISIC 第 4 版 2013 类包括初级形态树脂的定制混合，其旧版 CPC 对照列有 88423。2220 类区分塑料制品成形和初级形态树脂加工。造粒使配混物达到可供应的散装物料形态。塑料制品或中间零件成形超出本路线。CPC 89200 涵盖特定第三方塑料零件成形，CPC 88520 涵盖第 88 部门的塑料制品制造服务。自营销售树脂或配混料属于货物分类。排除聚合物合成、将废塑料制成回收原料、其他聚合物或橡胶的配混、另行委托的配方或实验室工作，以及发运和后续制品模塑或挤出。［unsd-cpc3-2025；unsd-isic4-resin；unsd-isic4-articles］

Green Plast 记录了聚丙烯受托配混造粒、重力计量配料、批次追溯和放行前检验。CCC Plastics 独立说明了由客户提供物料和规格的委托配混方式，覆盖聚丙烯。利安德巴赛尔杰克逊工厂证实聚丙烯树脂配混业务，并将粒料进入环境列为需要控制的现场问题。合同证据和实测数量来自建模场址。企业公开资料用于确认工艺和放行背景，不能作清单默认值、通用验收限值或具体订单所有权、收率和环境排放的证据。［green-plast-pp-compounding；ccc-toll-compounding；lyb-jackson-pp］

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.plastics-and-rubber-manufacturing-services |
| classification_refs | CPC 3.0 88423 塑料和橡胶制造服务的较窄范围。见清单和 unsd-cpc3-2025。 |
| covered_products | 将客户拥有的已备妥原生聚丙烯及指定相容添加剂熔融配混为客户拥有的单一牌号初级形态散装粒料的委托服务。 |
| excluded_products | 自营销售配混料或树脂、聚合物合成、废物回收及再生原料制备、独立干混或配方服务、橡胶或其他树脂配混、下游注塑、制品或零件挤出，以及放行后的运输。 |
| representative_product | 在有明确记录的生产线上开展的受托聚丙烯配混，具有可识别的牌号规格、批次合格证或等效检验记录，以及经授权的净质量放行。 |
| production_route | 进料及检查、组分领用和配料、熔融混合及造粒冷却、批次状态调节和检验、首次合格放行。包含可归属到批次的换线和有记录的内部返工。 |
| market_state | 合格散装粒料在工厂首次获准放行时，有偿加工服务完成。对外发运前，粒料仍归客户所有。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 将客户拥有的已备妥聚丙烯树脂及指定相容添加剂委托配混成合格的初级形态聚丙烯配混粒料。 |
| How much | 单一声明牌号的首次获准放行粒料，每 1 千克验收净质量对应的服务量。 |
| How well | 满足核准的牌号及配方版本、约定检验项目和限值。记录规定性能的检验方法、试验条件和实测结果，可按适用情况包括熔体流动速率、密度、颜色或粒料完整性。 |
| How long or cycle | 从已识别进料批次接收到匹配生产批次首次合格放行。台账关联此前作业或此后的残余物保管记录。此服务不设使用阶段性能周期。 |
| reference_flow_link | pp_compounding_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 合格初级形态聚丙烯配混粒料的委托配混服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 委托工单和计费依据；树脂及添加剂的身份、批号和客户所有权；场址、产线及覆盖日期；核准配方和牌号版本；放行粒料状态；验收方法、试验条件、限值和结果；唯一放行标识、毛重、皮重和放行净质量；匹配批次组、期初期末库存及返工关联；残余物保管责任和去向 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| released_net_mass | pp_compounding_service; accepted_pellets_return | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 对匹配批次组中该牌号首次获准放行的称重份额去重后合计。从毛重扣除同一载具或容器的实测皮重，或采用经核实的净重直测值。记录粒料状态调节和有规定时的放行含水条件。Q 排除游离水、设备和包装皮重、未获准放行的待判或不合格数量，以及重复放行量。 |
| physical_stock_mass | 树脂、添加剂、中间库存、交接和残余物 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 按物料身份和批次记录实际净质量。声明称量状态及固体平衡中有证据的含水率修正。水和载具质量单独记账，不计入粒料固体质量。 |
| power_energy | grid_electricity | 能量 `f6811440-ee37-11de-8a39-0800200c9a66` | kWh, MJ | 使用分时电能计量，或对实测功率按经过时间积分。保留仪表原始单位，需要时仅转换一次，1 千瓦时等于 3.6 兆焦。在绑定原生交换前，核实所选流声明的属性槽位，并记录其单位和数量基准如何保留可归属的实测电能。保留原生属性的标识，待兼容性核实后再绑定该交换。 |
| matched_basis | 所有清单行 | 声明的行属性 | 行单位 | 将数量归属到同一场址、牌号和匹配放行批次组，再除以该批次组大于零的 Q 一次。验收粒料净质量与收料量、挤出机吞吐量、包装总重和开票质量分别记录。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 工厂有记录接收的已备妥原生聚丙烯树脂及逐一识别的相容添加剂，客户拥有所有权，且物料适用于指定牌号。 |
| starting_condition_role | foreground_boundary |
| product_classification_scope | CPC 3.0 88423 的较窄范围，涵盖按服务收费使用客户拥有的实物原料制造初级形态聚丙烯配混粒料。 |
| recursive_input_rule | 将核准的内部返工记为同一前景边界内互相关联的库存和作业。跨期的可追溯批次只结转一次既有环境负荷。外部备妥的投入物作为已识别的上游物料。 |
| upstream_dataset_requirement | 客户的粒料产品系统对每种物料只连接一次适用的上游数据，配混服务的能源及工厂消耗辅料也各连接一次。保留物料实物交接数量。组合产品清单须明确关联关系，避免重复计入进料负荷。 |
| disclosure | 声明收料和放行边界、验收牌号和粒料状态、所有权与收费方式、产线与公用工程覆盖、库存及批次组匹配、返工和清线排料、冷却水系统、残余物质量及实际去向，以及定量证据缺口。 |

### 保管责任与归属

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_toll_intake | pp_compounding | 核实服务工单、收费以及已识别进料和产出粒料均由客户拥有。纳入收料检查、放行前厂内保管、进料搬运、生产准备和可归属的换线。在客户产品系统中按需将聚合物合成及其他上游生产作为独立活动链接。 | unsd-cpc3-2025; unsd-isic4-resin; ccc-toll-compounding |
| b_pellet_release | pp_compounding_service; accepted_pellets_return | 纳入配料、熔融混合、初级形态造粒、冷却、状态调节、检验和边界内返工。正常作业边界止于发运前或塑料制品及零件成形前，有记录的合格粒料净质量放行。放行后运输和下游成形单独建模。 | unsd-cpc3-2025; unsd-isic4-resin; unsd-isic4-articles; green-plast-pp-compounding |
| b_actual_losses | pp_compounding | 追踪物料损耗至回收、有记录的废物交接或实际进入环境的受纳介质。收集的洒落粒料、清线排料和捕集细粉分别记录，与环境释放区分。保留每项实际残余物的来源、处理责任及下游交接证据。 | lyb-jackson-pp; ec-environmental-footprint-2021 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| pp_compounding | 聚丙烯委托熔融配混及粒料放行 | required | 单一场址、工艺路线及牌号，具备相匹配的收料、转化、控制、库存、放行和残余物台账。 | foreground | pp_compounding_service |

### 过程：聚丙烯委托熔融配混及粒料放行（`pp_compounding`）

采用一个单元过程，各作业可追溯，各项实测物料、公用工程、废物和环境释放分别记录。条件适用的卡片列举本路线的原子流类型。其他实际添加剂制剂、能源、包装件或排放须逐项建立交换，标明身份、数量和去向。只有证据支持时才能确认未发生相应交换。前景平衡保留物料输入、客户财产交还和实测残余物流。第 8 节规定这些观测的独立场址台账。

#### 输入

##### 产品流

###### 原生聚丙烯树脂粒料（`pp_resin_in`）

将供应商牌号、树脂批次、客户所有权及外部净投入与库存和投料领用核对。按批次核对余下可用树脂。

- 选定流：原生聚丙烯树脂粒料
- 流属性/单位：质量 / 千克
- 数量规则：匹配放行批次组的可归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：green-plast-pp-compounding; ccc-toll-compounding

###### 碳酸钙矿物填料（`calcium_carbonate_in`）

对声明聚丙烯牌号所需、经核实由客户供应的碳酸钙，采用供货状态下的净质量。识别其未处理或表面处理状态，并确认是否以粉体独立投料。含载体浓缩料以单一物料供应时，只按实际物料身份及质量计一次，内含填料保留在配方台账。

- 选定流：碳酸钙矿物填料
- 流属性/单位：质量 / 千克
- 数量规则：匹配放行批次组的可归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：green-plast-pp-compounding; omya-pp-mineral-filler

###### 聚丙烯载体着色母粒（`colour_masterbatch_in`）

仅在使用已识别的聚丙烯载体着色母粒时记录。按实际品项和批次与基体树脂及其他制剂分开记账。固体台账计入供料状态下的全部质量。

- 选定流：聚丙烯载体着色母粒
- 流属性/单位：质量 / 千克
- 数量规则：匹配放行批次组的可归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：green-plast-pp-compounding; ccc-toll-compounding

###### 电网电力（`grid_electricity`）

测量产线及可归属的辅助用电，包括启动、生产、冷却、检验、返工、换线及适用的抽排。按场址供电计量核对共用负荷。

- 选定流：电网电力
- 流属性/单位：能量 / 千瓦时
- 数量规则：匹配放行批次组的可归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：green-plast-pp-compounding; ec-environmental-footprint-2021

###### 粒料冷却用市政自来水（`mains_cooling_water`）

冷却回路采用市政自来水时，测量外部取水或补水量。循环水量在内部记录，适用时另计量排污水。

- 选定流：粒料冷却用市政自来水
- 流属性/单位：体积 / 立方米
- 数量规则：匹配放行批次组的可归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：green-plast-pp-compounding; ec-environmental-footprint-2021

#### 输出

##### 产品流

###### 合格初级形态聚丙烯配混粒料的委托配混服务（`pp_compounding_service`）

参考输出对应按粒料获准放行净质量计量的已完成有偿服务。质量用于衡量工作量，服务记录不纳入实物固体平衡。

- 选定流：合格初级形态聚丙烯配混粒料的委托配混服务
- 流属性/单位：质量 / 千克
- 数量规则：1 千克
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-2025; green-plast-pp-compounding; ccc-toll-compounding

###### 合格初级形态聚丙烯配混粒料（`accepted_pellets_return`）

记录首次合格放行时可交还客户的客户自有粒料实物净质量。批次检验和保管记录与相应服务关联。

- 选定流：合格初级形态聚丙烯配混粒料
- 流属性/单位：质量 / 千克
- 数量规则：匹配放行批次组的验收粒料实物净质量 Q / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-2025; green-plast-pp-compounding

###### 未用原生聚丙烯树脂粒料（`unused_resin_return`）

记录经核实交还并离开过程边界的未用树脂。厂内保留的树脂计入期末库存，单独交还的各项添加剂按身份分别记录。

- 选定流：未用原生聚丙烯树脂粒料
- 流属性/单位：质量 / 千克
- 数量规则：匹配放行批次组的可归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-2025; ccc-toll-compounding

###### 作为客户物料交还的不合格聚丙烯配混粒料（`offspec_pellets_return`）

当合同和交接证据表明隔离的不合格批次在验收牌号之外作为客户物料实物交还时记录。保留处置证据，并从 Q 排除。

- 选定流：作为客户物料交还的不合格聚丙烯配混粒料
- 流属性/单位：质量 / 千克
- 数量规则：匹配放行批次组的可归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-2025; green-plast-pp-compounding

##### 废物流

###### 废弃不合格聚丙烯配混粒料（`offspec_pellet_waste`）

记录以废物离开边界的不合格粒料质量，包括送往外部回收的废物。依据批次处置及接收记录，排除内部回用的洁净返工料。

- 选定流：废弃不合格聚丙烯配混粒料
- 流属性/单位：质量 / 千克
- 数量规则：匹配放行批次组的可归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：green-plast-pp-compounding; lyb-jackson-pp

###### 聚丙烯配混换线清线废料（`purge_waste`）

称量并识别送去废物处理的清线排料。清线涉及前后两次生产时，追溯触发该操作的工单与料批来源。

- 选定流：聚丙烯配混换线清线废料
- 流属性/单位：质量 / 千克
- 数量规则：匹配放行批次组的可归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：green-plast-pp-compounding; lyb-jackson-pp

###### 捕集的聚丙烯配混细粉废物（`captured_fines_waste`）

适用于实际送废物管理的捕集聚丙烯混配细料，采用收集净质量和记录的去向。重复使用的细料保留在库存台账。经独立定量且实际排入室外空气的颗粒物作为单独排放。其他捕集物料按实际流身份及去向记录。

- 选定流：捕集的聚丙烯配混细粉废物
- 流属性/单位：质量 / 千克
- 数量规则：匹配放行批次组的可归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：lyb-jackson-pp

###### 已收集的洒落聚丙烯配混粒料废物（`collected_spill_waste`）

记录截留后作为废物弃置的粒料。获准在内部回用的回收粒料记为库存事件。区分排水系统内截流的物料和确认越过围控的损失。

- 选定流：已收集的洒落聚丙烯配混粒料废物
- 流属性/单位：质量 / 千克
- 数量规则：匹配放行批次组的可归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：lyb-jackson-pp

###### 送处理的粒料冷却系统排污废水（`cooling_blowdown_wastewater`）

冷却排污水送废水处理时使用。计量净排出体积并保存接管和水质记录。捕集固体及有证据的处理后释放量分别确认归属。

- 选定流：送处理的粒料冷却系统排污废水
- 流属性/单位：体积 / 立方米
- 数量规则：匹配放行批次组的可归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：green-plast-pp-compounding; ec-environmental-footprint-2021

##### 基本流

###### 释放至淡水的聚丙烯配混粒料（`pellets_to_freshwater`）

仅在证据确认粒料实际进入淡水时记录。声明事故、粒径类别、数量依据、不确定性和受纳介质。其他介质的已确认释放另行记录，去向不明的损失须明示。

- 选定流：释放至淡水的聚丙烯配混粒料
- 流属性/单位：质量 / 千克
- 数量规则：匹配放行批次组的可归属实测量 A_i / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：lyb-jackson-pp; ec-environmental-footprint-2021

###### 聚丙烯混配排入空气的碳酸钙颗粒物（`calcium_carbonate_particulate_to_air`）

适用于经独立测量或化学表征、可归属于领用碳酸钙填料，并在适用治理后实际排入室外空气的颗粒物。核实实际干粉投料或其他已观察的释放源。载体结合填料、原产品粒径、总粉尘值或除尘器收集质量均不能单独确立该排放物种及分级。

- 选定流：聚丙烯混配排入空气的碳酸钙颗粒物
- 流属性/单位：质量 / kg
- 数量规则：匹配放行批组的可归属实测质量 A_i / Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_pp_air_release`
- 来源：omya-pp-mineral-filler, us-epa-filterable-pm-method-5

###### 排入空气的颗粒物中的聚丙烯聚合物（`pp_polymer_particulate_to_air`）

适用于实际排口或单独定量的无组织释放中，存在经独立鉴定并定量的固态聚丙烯颗粒物。采用实际排放基准下实测聚丙烯聚合物分级的质量。保留复合颗粒和颗粒物总量检测的可追溯性。捕集细料、投料配方或进入水中的粒料不能给出该空气排放量。

- 选定流：排入空气的颗粒物中的聚丙烯聚合物
- 流属性/单位：质量 / kg
- 数量规则：匹配放行批组的可归属实测质量 A_i / Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_pp_air_release`
- 来源：us-epa-filterable-pm-method-5, airborne-polymer-analytical-pyrolysis

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct_and_shared | 产线及共用设备 | 将生产、启动、换线和返工的直接计量资源归入引发该消耗的工单。共用冷却、抽排、供气或检验按同步实测的分支需求、负荷和运行状态细分用量。区分非生产用量，明确分摊或披露待机负荷后，与同一供应总表核对。无法直接细分时，论证物理驱动量并说明敏感性。 | green-plast-pp-compounding; ec-environmental-footprint-2021 |
| a_rework_and_failed_runs | 在制品及牌号生产批次组 | 以唯一库存移动记录和质量将核准的内部返工关联来源及接收批次。既有可归属负荷仅结转一次，后续作业负荷也只计一次。损失和失败生产批归属其成因工单或批次组，并纳入该组分子。零放行批次组暂缓归一化，或单独报告其负荷和原因，避免分派至无关牌号。 | green-plast-pp-compounding; ec-environmental-footprint-2021 |
| a_customer_and_residue | 客户物料、加工服务及残余物 | 将加工负荷归于服务，同时按实测量将合格粒料和其他客户财产作为实物交接记录。在组合产品系统中，客户物料的关联负荷只计一次。按实际所有人、作用和去向分类各离场残余物流。有独立证据的共产品活动尽可能细分，剩余共用活动采用有因果依据的分配并记录。不得默认计入回收、替代或处置抵扣。 | unsd-cpc3-2025; ccc-toll-compounding; ec-environmental-footprint-2021; lyb-jackson-pp |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

保留下列单独的场址台账。通过场址、产线、工单、牌号和配方版本、进料或放行批次、作业和时间区间关联记录。保密配方可使用受控标识和审查人可查阅的记录，仍须确保物料身份及平衡可审计。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_contract_lot | pp_compounding | 服务收费、所有权及投入批次谱系 | 工单及保管责任台账 | 工单和计费依据、供应商、客户和物主、牌号及版本、各项树脂和添加剂身份、输入料批、收到和领用时间、产线及批次组 | 将工单和客户供料及所有权条款与收料、批次领用和库存文件交叉核查 | 记录 | 每一工单及批次库存移动 | 从收料至批次组关闭，含相关跨期转移 | 指定场址、产线和客户工单 | 按唯一工单、版本、批号及移动记录关联，并保留保管责任变化 | 合同或采购工单、收料检查及源批次追踪记录 |
| cp_release | pp_compounding | 验收粒料净质量 Q | 净重称量和质量放行记录 | 批次和称重份额编号、试验方法和条件、规定限值及实测结果、批准、时间、毛重和对应皮重或净重、粒料状态 | 将放行份额的经校准衡器或容器称量记录与首次获准合格放行及试验结果关联 | kg | 每个称重份额及放行事件 | 匹配批次组首次放行，追溯此前待判及复检 | 指定场址、声明产线及牌号 | 汇总各唯一放行份额的验收净质量，再按参考流归一化 | 衡器校准、签署合格证或等效记录、授权放行日志及去重检查 |
| cp_solids | pp_compounding | 外部投入、期初期末库存和内部返工 | 批次物料及返工台账 | 品项和批号、所有人、实际状态净质量、适用时有文件支持的固体修正、位置、移动状态、来源及接收批号、不合格量或退回量 | 将经校准的收料、喂料领用和库存计量同回称、清线排料、获准返工和盘点关联；区分外部交换和内部移动 | kg | 每次移动及生产批次组或报告期间的起止 | 全部匹配批次组，含追溯的期初库存及期末待判库存 | 指定产线、边界内库位及实际库存位置 | 按品项和批次核对，再以一致固体基准汇总；内部移动在转出和转入记录各记一次，在外部合计中相互抵消 | 衡器和喂料机检查、库存盘点及来源到接收的批次关联 |
| cp_power | pp_compounding | 电力和共用辅助设备 | 电表及运行状态台账 | 仪表及供电编号、时间戳、累计读数及单位、负荷、运行状态、共用设备及受益作业、分配驱动量和缺口 | 采用经核对的产线分表，或同步实测负荷曲线和运行状态；测定共用分支需求或论证其物理驱动量 | 千瓦时或兆焦 | 每个计量区间及运行状态 | 准备至放行，含停机、试产、返工状态及可归属跨期负荷 | 场址供电、指定产线、相关共用设备和非生产计量范围 | 汇总同一批次组各分时的直计和分配电量，与供应总表核对 | 仪表校准和重置日志、核对及不确定性检查 |
| cp_water | pp_compounding | 冷却回路和出水 | 水表及废水台账 | 供水及回路编号、外部进水或补水、排污水、接收方、观测时段、适用时的冷却水水质实测量 | 核对进水和出水仪表或有记录的实测体积及交接文件；区分回路存水和闭路循环水量 | 立方米 | 计量区间及每项处置或排放事件 | 将生产、清理以及跨期保有水量与匹配批次组关联 | 边界内产线、共用冷却边界及已知废水出口 | 汇总外部用水，并按去向分别汇总出水净量；共用水量按实测负荷或其他有证据的物理关系归属 | 经核实的仪表记录、废水接收单或排放监测及存量调整 |
| cp_pp_air_release | pp_compounding | 实际排放固体和独立鉴定的气态物种 | 产线、抽排及治理记录、采样及检测报告 | 场址、产线与配方批次、干粉或含载体投料、转运及造粒作业、熔融或脱挥排口、实际对外空气排口或核实的无组织路径、作业及旁路状态、气量及气体条件、分析物和采样分级、相容浓度或实测质量、检出限、捕集或回收物及接收方 | 将各纳入工序与实际抽排及治理匹配。采用同一工单和工况的代表性治理后排口监测或有据的无组织测量。识别实际样品中的各物种或聚合物，记录不相容、未测及未检出情形。捕集或回收固体单独计量追踪。 | kg、mg/m3、m3、h | 各适用源、检测及匹配工况 | 匹配批次作业和首次合格放行批组，包括可归属的开车及返工 | 实际对外空气边界、抽排、治理及相关库存点 | 每 1 kg 参考流 | 实际批次和物料形态、有代表性的工况及治理、有效的物种和分级方法、校准气量、空白核查和检出限 |
| cp_residual | pp_compounding | 不合格粒料、清线排料、细粉及实物粒料损失 | 残余物、洒落及去向台账 | 来源批次和事件、物料身份及状态、实测净质量、截留或逸散状态、接收方或环境介质、事件及采样依据、去向、不确定性和未核对质量 | 将事件追溯至库存或交接，称量隔离的残余物，据事件及监测证据追踪实际逸散 | kg | 每次残余物移动、废物交接或洒落事件 | 批次组所有可归属的加工、放行和残余物交接事件 | 指定产线、收集点、围控及第一个有记录的接收方或环境介质 | 分开回用、保管交还、废物处理及环境损失；截留与逸散质量避免重叠 | 废物或回收接收单、事件记载、校准称量或有依据的现场计量及平衡核对 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_accepted_q | pp_compounding_service; accepted_pellets_return | Q 等于声明牌号首次获准合格放行的唯一份额净千克数之和。采用经核实的净重读数，或以同一放行状态的毛重扣除对应皮重。排除游离水、弃料、待判库存和重复事件。归一化时 Q 必须为正。 | cp_contract_lot; cp_release | 验收放行净质量 Q | green-plast-pp-compounding; unsd-cpc3-2025 |
| calc_solids_close | 固体物料和残余物 | 在同一声明的固体基准下，以外部投入加期初存量，扣除验收粒料、外部交还、移交管理的固体、已观测直接释放及期末存量，计算差额。固体总量排除服务记录和循环水，内部移动相互抵消。记录差额及不确定性，有证据识别去向前保持未解决状态。 | cp_solids; cp_release; cp_residual; cp_water | 批次组物料平衡、完整性和未解决差额 | green-plast-pp-compounding; lyb-jackson-pp; ec-environmental-footprint-2021 |
| calc_energy_share | grid_electricity | 将实测产线电能与各同步区间的共用电能乘以有据可查的工单份额后相加。所有用能方的分摊含明确的待机归属，并与计量总量核对。仅在声明的输出基准上转换千瓦时与兆焦。 | cp_contract_lot; cp_power | 可归属电能 A_i | green-plast-pp-compounding; ec-environmental-footprint-2021 |
| calc_pp_air_releases | 实际排放固体及独立确立的熔融排口物种 | 采用独立实测排放质量，或将匹配作业时段以 mg/m3 表示的代表性实测浓度乘以同一气体基准下的实际排气体积 m3 后求和。乘以 10^-6 折算为 kg。用实际排口测试核实颗粒物组成及采样分级。对每种有独立证据的气态化合物采用各自经验证的方法和排放质量。捕集或回收固体与进入淡水的粒料独立核算。保留重叠总量及成分观测值作为依据，并避免同一排放分级重复相加。各适用归属质量除以正数 Q。 | cp_pp_air_release, cp_solids, cp_residual, calc_accepted_q | 各有据空气排放的 kg 每参考流 | us-epa-filterable-pm-method-5, airborne-polymer-analytical-pyrolysis, us-epa-organic-compounds-method-18, pp-copolymer-extrusion-experiment |
| calc_exchange_basis | 所有清单行 | 同一匹配批次组内，各项可归属分子 A_i 按其自身计量单位以 A_i / Q 归一化。关联的结转负荷只计一次，未放行期末库存负荷归入后续相关批次组。按分别可追溯的验收、交还、废弃和释放量计算，不采用设备吞吐量。合格粒料实物量为 Q / Q，与单位服务另行记录。 | cp_release; cp_contract_lot; cp_solids; cp_power; cp_water; cp_residual | 每 1 kg 参考流的各项交换及独立追踪的库存负荷 | unsd-cpc3-2025; green-plast-pp-compounding; lyb-jackson-pp; ec-environmental-footprint-2021 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_custody | 适用性及批次身份 | 证明有偿服务以及接收、放行时的客户所有权。各进料和产出批次追溯至单一牌号版本和指定场址。记录影响证据获取的限制。 | 工单、所有权条款、收料记录及放行台账 |
| dq_release | 放行净质量 | 保存唯一验收份额标识、实测检验结果和授权状态。份额合并或拆分时，核对父子标识并确认质量只计入 Q 一次。皮重匹配实测载具，并核查衡器分辨率相对于验收质量的适用性。 | 合格证或等效文件、份额追溯、称量记录及交叉核查 |
| dq_water_energy | 公用工程及覆盖 | 将计量和分摊数量与场址供应及记录的实际去向核对。量化计量区间缺失及其导致的不确定性。分别声明进水、一次通过用水或循环水的边界。 | 同步负荷和产线记录、供用计量核对及废水记录 |
| dq_residual_balance | 库存平衡及残余物去向 | 在相同质量基准下识别已归属的物料和存量。根据所记录的衡器、采样和库存不确定性调查实际不平衡量。明示未知数量或去向，并保留待核。 | 物料平衡、校准及不确定性记录、库存台账及事件或去向证据 |
| dq_native_data | 数据集身份及定量移用 | 在声称原生数据包可用且完整前，核实每项实际交换及服务流的原生质量支持。使用场址观测及声明的不确定性。供应商公开工艺实例不提供可移用的定量范围、截断条件或规格。 | 已核实的流标识和质量支持，数据覆盖及来源台账 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope_order | 范围与收费 | 检查声明的客户所有权和服务费、已备妥聚丙烯原料及已识别添加剂，以及单一牌号初级形态散装粒料产出。自营交易、树脂合成、废物再加工或粒料放行边界以外的流量另行研究。 | unsd-cpc3-2025; unsd-isic4-resin; unsd-isic4-articles; ccc-toll-compounding |
| v_reference_reconciliation | pp_compounding_service; accepted_pellets_return | 核实 1 kg 参考流及唯一正值的匹配 Q。将验收质量与签署放行和实测净重核对。标记 Q 中的不合格产出、重复放行及验收证据不完整项。固体总量排除服务交换。 | green-plast-pp-compounding; ec-environmental-footprint-2021 |
| v_loss_and_rework | 库存及残余物 | 将净投入和期初存量与验收及其他离场固体和期末存量核对，核实实际称量基准和固体基准。按相应移动和去向核查返工及捕集粒料。差额保留未解决状态，直至有佐证；仅凭未核对的差额不能确认环境释放。 | lyb-jackson-pp; green-plast-pp-compounding; ec-environmental-footprint-2021 |
| v_pp_air_and_fate | 聚丙烯混配颗粒物及熔融排口释放 | 核实各适用物种或物料的实际配方和源工况、治理后出口或独立定量的无组织出口、采样分级及排放质量。确认干粉或载体结合填料状态。在证据中分别记录回收和捕集固体库存、排放环境介质及重叠空气分级。标记不匹配或未定量的适用排放。总挥发性有机物读数、试验挥发信号或上游树脂合成因子不能确立特定排放。 | omya-pp-mineral-filler, pp-copolymer-extrusion-experiment, us-epa-filterable-pm-method-5 |
| v_utility_and_identity | 能源、水及交换记录 | 核查实测覆盖、同步、分摊及单位转换、匹配分母为正，以及声称可用的原生数据集的流身份完整。标记缺乏依据的补值、不可追溯的库存负荷、批次组不匹配和推断的零值。 | green-plast-pp-compounding; ec-environmental-footprint-2021 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 批次证据、数量和相关流身份独立核实后使用的场址特定加工服务数据集，以每千克验收粒料计。 |
| downstream_use | 将服务关联至客户拥有的相匹配牌号，保留实物清单和损失；客户实物产品模型将实测加工负荷与适用进料数据集组合，各计一次。 |
| allowed_use | 单一相匹配牌号和已声明的场址、工艺配置、计费和保管条款、报告区间、放行状态及实测批次组。 |
| excluded_use | 自营配混料供应、上游树脂合成或废物回收、下游成形或完整制品生命周期、跨场址默认数据，以及超出已有证据的供货、质量或法规认证。 |
| required_metadata | 工单和场址、客户所有权及计费证据、牌号及版本、进料身份和批号、放行质检及计量基准、覆盖日期及批次组、实物流、公用工程、质量平衡核对、记录来源、库存转移、分摊及残余物去向。 |
| required_quality_disclosure | 实测量和估计量覆盖份额、计算和分配依据及其不确定性、公用工程和固体平衡核对、库存及损失差额、未核实的流身份、保密限制及证据如何保持可审计。 |
| update_trigger | 进料所有权或牌号、配方版本、场址、路线、过程或计量边界、放行规格或计量、返工处理、残余物去向或原生流映射变更。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [联合国统计司《CPC 3.0 版解释注》，2025 年 6 月 30 日，第 473、478–479 和 487 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 第 88 部门的所有权和收费依据、88423 的分类，以及与 88520 的塑料制品制造服务和 89200 的第三方塑料零件成形的区别。 |
| unsd-isic4-resin | official_guidance | [联合国统计司《ISIC 第 4 版》2013 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2013) | 初级形态树脂的定制混合，含丙烯聚合物及旧版 CPC 88423 对照背景。 |
| unsd-isic4-articles | official_guidance | [联合国统计司《ISIC 第 4 版》2220 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2220) | 塑料中间品或最终制品成形，明确排除 2013 类初级形态塑料。 |
| green-plast-pp-compounding | literature | [Green Plast《聚乙烯与聚丙烯配混》，工艺概述及第 02–05 阶段](https://www.greenplastsrl.com/en/produzione/compoundazione-di-polietilene-o-polipropilene) | 原生料委托造粒、进料追溯和称量以及批次质检放行的企业一手实例。 |
| ccc-toll-compounding | literature | [CCC Plastics《委托配混与定制混合》](https://www.ccc-group.com/plastics/services/toll-compounding-and-custom-blending/) | 企业一手证据，说明包括聚丙烯在内的委托配混中，客户提供配方、规格及原料。 |
| lyb-jackson-pp | literature | [利安德巴赛尔杰克逊工厂](https://www.lyondellbasell.com/en/locations/north-america/united-states/jackson-site/) | 聚丙烯树脂配混工业实例和防止粒料损失的现场背景。工厂目标不提供损失观测量。 |
| omya-pp-mineral-filler | literature | [Omya，聚烯烃母粒及 Omyafiber 800 粉体说明](https://www.omya.com/Documents/POL%20Microsites/POL_Article_IndustryEurope_Omyafiber.pdf#page=1) | 制造商区分供货状态为粉体的矿物与已进入聚丙烯载体粒料的碳酸钙。用于判断物料形态，无排放数量。 |
| pp-copolymer-extrusion-experiment | literature | [Cáceres、Zborowski 和 Canevarolo（2011），聚丙烯共聚物多次挤出热机械降解及有机物释放，第 2.2 和 3.2.1 节](https://www.scielo.br/j/mr/a/p8TkWytHhNSfMhkSMn7q8nq/?lang=en) | 聚丙烯共聚物挤出仪器试验显示可能存在脱挥路径。试验捕集的挥发物信号不能给出本服务实际场址的排放量。 |
| us-epa-filterable-pm-method-5 | official_guidance | [美国环保署，方法 5，第 1–2 节](https://www.epa.gov/sites/default/files/2021-05/documents/method_5_-_2020_12_07_0.pdf) | 排口可过滤颗粒物检测示例，实测成分仍需相容的另行鉴定。 |
| airborne-polymer-analytical-pyrolysis | literature | [大气气溶胶中微塑料聚合物的分析热解检测方法开发与验证，摘要及方法验证](https://doi.org/10.1016/j.jaap.2025.107423) | 大气气溶胶基质的一手方法验证表明可以专门测定 PP。实际工艺排口及采样分级的基质、回收率及适用性须另行核实。 |
| us-epa-organic-compounds-method-18 | official_guidance | [美国环保署，方法 18，第 1–2 节](https://www.epa.gov/system/files/documents/2025-04/m-18-04012025_0.pdf) | 适用时作为气态化合物分物种定量的示例，要求核实物种层面的适用性及灵敏度。 |
| ec-environmental-footprint-2021 | method_factor | [欧盟委员会建议（EU）2021/2279，附件 I 第 4.5 和 4.6 节](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | 清单细分、有依据分配以及实测数据质量和覆盖的一般原则。 |
