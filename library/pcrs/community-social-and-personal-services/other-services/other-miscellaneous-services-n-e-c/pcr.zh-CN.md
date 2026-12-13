---
pcr_id: pcr.community-social-and-personal-services.other-services.other-miscellaneous-services-n-e-c
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 有人值守公共冲水卫生间如厕服务

## 1. 范围与适用性

适用于运营方对公众开放有人值守的固定冲水卫生间，具有已核接管供水及排污连接。公众一人实际使用马桶或小便池并离场完成，计一次。纳入归属该次使用的值守、卫生及无障碍支持，以及备勤、补充耗材、清洁及卫生相关释放。固定设备可含永久接入公用管网的模块化单元。CPC 97990 明列公共洗手间服务。排除罐体外运式临时设施、仅无人值守供给、沐浴与淋浴、另供仅洗手或换衣服务，以及公园或街道服务。（unsd-public-washroom、sf-embarcadero-launch、sf-pit-stop-operating-directory）

旧金山 2022 年启用公告记录 Embarcadero Plaza 的值守、市政接管水电及污水和日常与自动清洁。主任在 2022 年 12 月 2 日举行的会议上报告该装置当时已在运营。委员会于 2022 年 12 月 16 日通过该次会议纪要。本文采用的带日期运营目录快照标记该点暂停服务。Bryant Park 另公布配有自动装置、有人值守的公共卫生间。以上核实实际运营路线，未载有合格实测人次、公用耗量或场址专属污水处理数据。（sf-embarcadero-launch、sf-embarcadero-adopted-minutes、sf-pit-stop-operating-directory、bryant-park-public-restroom）

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.other-services.other-miscellaneous-services-n-e-c |
| classification_refs | CPC 3.0 `97990` 未另分类的其他杂项服务（范围较窄）。 |
| covered_products | 公众在有接管供水及排污的固定有人值守冲水卫生间实际使用马桶或小便池并完成。 |
| excluded_products | 罐装移动厕所、仅无人值守卫生间、仅洗手或换衣到访、公共沐浴、独立保洁、污水工程、街道服务及独立零售或广告功能。 |
| representative_product | 一名实际公众如厕者完成一次使用，含归属的设施卫生及运营支持。 |
| production_route | 开放并备勤公共卫生间；接待及支持使用者；维护卫生与便器；匿名对账实际完成使用；重置并关联公用投入与废物去向。 |
| market_state | 实际到访期间公厕开放且有人值守，如厕完成，无论是否收费。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一人在一次到访有人值守固定公共冲水卫生间期间完成合格马桶或小便池使用。 |
| How much | 计一次实际完成使用。多次装置触发、付款、协助或本次短时进出均不增件。已独立核实实际使用的儿童符合条件，无论是否协助进入。 |
| How well | 核实开放且有人值守状态、声明公用设施运行且便器可用、实际使用完成与匿名去重计数。记录提供的卫生及无障碍支持、阻止完成的停运或故障。不预设单次水量，也不从公告时段推定可参照性。 |
| How long or cycle | 从公众实际到达，到完成使用后离开。纳入同一闭合观测或运营组内的归属开门、维护、重置及备勤，停运及其他用途分别记录。 |
| reference_flow_link | `completed_staffed_public_toilet_visit` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的有人值守公共冲水卫生间如厕服务 |
| 参考流属性 | 件数（01846770-4cfe-4a25-8ad9-919d8d378345） |
| 参考单位组 | 件数单位组（5beb6eed-33a9-47b8-9ede-1dfe8f679159） |
| 参考单位 | 件 |
| 必需限定信息 | 场址、运营方与便器或分区标识; 值守实际开放期及中断; 合格实际使用与匿名对账方法; 水源和实际排水连接及下游路线; 能耗、保洁及共用设施覆盖; 无个人资料的汇总凭证及不确定性。 |

以经核匿名汇总记录，或在公共出入口的代表性值守观测及自愿、不可识别的完成确认，计合格使用。不得观测私密区域、记录可识别特征或跟踪个人。区分工作人员作业、试冲或清洁冲水、仅陪同、被拒或未用离场、仅洗手或换衣与所提供的如厕使用。追踪本地未明事件计数及不确定性。多人同开门以分别有据的实际使用计，记录短暂重进或多便器仍属一次到访的确定办法。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_completed_uses | 合格完成的如厕访问 | 件数 | 件 | 每次经匿名核验完成的如厕或小便器使用计一次。门禁、设备运行周期、付款或销售总数及计划班次分别观测。 |
| m_supply_drain | 供水及实际污水流 | 体积 | m³ | 按水源同步计进水，按实物路线计污水体积。注明捕集或回用、存量与损耗、试冲及实际排水。不能直接以同期间进水替污水体积，或以自动循环替代人次。 |
| m_power | 供电及充电配置 | 能量 | kWh | 采用实有外购电力或有据实测的其他载体。表计期内观测自动或人工清洁、在用、关闭备勤及重叠共用作业。仅额定值不能作运行能耗测量。 |
| m_material_assets | 耗材、处理及设备 | 按交换分列质量、时间或件数 | kg、h 或件 | 使用实测确切耗材与废物净质量或核实干湿件质基准，采用实际配方及浓度。不同资产按核实全用户寿命分派。只有可匹配时间量清单的服务才采用观测匹配时间。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际运行的有人值守公共冲水设施，声明场址、便器、值守人员、实际开放及核实的公用及污水连接。 |
| starting_condition_role | 已声明的既有设施支持服务。纳入可归属的装备及运营份额，另追溯承包或共用设施支持。 |
| product_classification_scope | CPC 97990 下较窄的公共卫生间服务，固定且在实际使用时有人值守。 |
| recursive_input_rule | 按实际实物及服务边界一次关联供水、用电、装备及匹配保洁、接收和下游处理。 |
| upstream_dataset_requirement | 匹配实有水源及回用、装备、公用设施地域、实际清洁和耗材、下游污水及固废技术与交付边界。 |
| disclosure | 披露实有值守期及停运、如厕计量方法及不确定性、表计及支路、污水接管及路线、捕集与循环和共用功能分配。 |

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| b_public_service | 值守运营及设施供给 | 纳入实际马桶及小便池使用、伴随洗手和无障碍操作、归属耗材与设备工况、开门备勤、测试清洁及日常维护。场所设施及便器寿命仅纳入归属份额。仅洗手或换衣、兼顾多设施值守巡检及共用照明、清洁或外部通达需分作业或按因果分配。 | sf-embarcadero-launch; sf-pit-stop-operating-directory; healthmatic-separate-counters; bryant-park-public-restroom |
| b_roles | 采购支持服务与独立产出 | 可归属值守或保洁支持及下游污水收集处理为分开的支持服务且各关联一次。无关广场维护、另供针具或狗粪收集、广告、街道冲洗及沐浴在边界外。承包融资安排本身不分配实物负荷，须有据共用。 | sf-embarcadero-launch; sf-pit-stop-operating-directory; sf-programme-flush-use-tracking; sfpuc-collection |
| b_water_route | 卫生间实有用水、清洁和污水界面 | 纳入场所表计或有实物平衡的进出水及便器冲水实用能源耗材。无关屋面径流及其他物业排出分开。区分设施向管网交付的污水和外部收集处理。市政接管确定与公用设施边界相连，下游系统、暴雨条件及处理覆盖仍需公用方或其他支持匹配凭证。 | sf-embarcadero-launch; sfpuc-collection; epa-water-leak-checklist |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| operate_washroom | 备勤和运营值守卫生间 | required | 实际声明期内固定、可计量且有人值守，具可用供排水与使用通达。 | foreground_production | 每合格完成访问归属的运营及设施资源。 |
| clean_reconcile_outputs | 清洁、分流废物并对账实际使用 | required | 匹配运营期间及实际卫生作业、材料移交和匿名出口计数。 | foreground_production | `completed_staffed_public_toilet_visit` |

代表投入产出以实际装备及供应方为条件。一体设备数据集或经核外购清洁服务可关联并仅补未覆盖项，也可按相同作业完整互斥重建。流向管网的厕纸与分收的擦手纸、擦片及袋分开。材料以一个匹配混合废物流出时不另加成分。实际且相关的不同卫生品、处理残余、设备或不同水能载体单列。

### 过程：备勤和运营值守卫生间（`operate_washroom`）

#### 输入

##### 产品流

###### 公共卫生间购入市政饮用级供水（`wash_municipal_water`）

按同步进水支路实测便器、洗手及归属养护。其他场址支线及捕集非饮用水的耗用分开。记录匹配期间泄漏并查实际去向；市政进水总量不能直接作污水量或便器使用率。

- 选定流：公共卫生间购入市政饮用级供水
- 流属性/单位：体积 / m³
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_wash_municipal_water`
- 来源：sf-embarcadero-launch; sfpuc-collection; epa-water-leak-checklist

###### 便器用购入市政回用非饮用水（`wash_municipal_nonpotable`）

仅实际使用有据的独立市政回用管线时计。场址收集的雨水及内部回用在水平衡另记，含捕集来源、存量或溢流及实耗，同时计适用泵送或处理。不把场内收集计作外购水，未离开边界的循环不同于另收进水。

- 选定流：便器用购入市政回用非饮用水
- 流属性/单位：体积 / m³
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_wash_municipal_nonpotable`
- 来源：sf-embarcadero-launch; sfpuc-collection

###### 公共卫生间运营购入电网电力（`wash_station_grid`）

实测便器、门及控制、照明、风机、便座或清洗设备、热水或电力卫生装置归属部分，仅限实装。观测在用、清洁、备勤及关闭。不同供热载体或外购热按各自核实流单列。区分其他设施以及实际电力载体来源。

- 选定流：公共卫生间运营购入电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_wash_station_grid`
- 来源：sf-embarcadero-launch; sf-pit-stop-operating-directory; bryant-park-public-restroom

###### 可复用固定陶瓷冲水马桶（`wash_flush_fixture`）

实际安装时按已识别的固定马桶类型记录。不同小便池、龙头或便器技术用独立匹配资产。已核马桶本体或一体便器的实物寿命仅纳入合格归属份额，更换和末端覆计一次。

- 选定流：可复用固定陶瓷冲水马桶
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_wash_flush_fixture`
- 来源：sf-embarcadero-launch; bryant-park-public-restroom

###### 可复用公共卫生间自动通达与清洁控制器（`wash_automatic_controller`）

仅实际存在匹配独立控制器提供所建模准入或自动清洁时用。独立控制件或室内设备仅在安装模块清单未覆盖时添加。使用实际全用户服役寿命，不以特许合同期限代替。可归属场所结构及其他实有资产范围达实质时另列。

- 选定流：可复用公共卫生间自动通达与清洁控制器
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_wash_automatic_controller`
- 来源：sf-embarcadero-launch; healthmatic-separate-counters

###### 公共卫生间用厕纸（`wash_toilet_tissue`）

以供给平衡、卷重或匹配大宗存货实测取用净厕纸。卷芯或外包独立，惟已计采购范围且单独计实际废物时联接。实入管网厕纸随废水覆盖追踪，只有现场实收部分进入实有固体废物流。

- 选定流：公共卫生间用厕纸
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_wash_toilet_tissue`
- 来源：sf-pit-stop-operating-directory; sf-embarcadero-launch

###### 公共卫生间用液体洗手皂液（`wash_hand_soap`）

用已识别皂液并实测耗用质量。按实际有据在合格使用及其他组间分派。取用质量、活性组分及单独实测设施清洁剂分开。未追溯不主张所有商品或质量都进入同一排水支路。

- 选定流：公共卫生间用液体洗手皂液
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_wash_hand_soap`
- 来源：sf-pit-stop-operating-directory; sf-embarcadero-launch

###### 干态一次性擦手纸巾（`wash_paper_towels`）

实记干品净质量，不含分配器硬件。观察擦手纸或烘手机实用群体，保持在合格分派范围内。不预设每访纸量，不假设收集擦手纸的含水与交付干重相同。

- 选定流：干态一次性擦手纸巾
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_wash_paper_towels`
- 来源：sf-pit-stop-operating-directory; sf-embarcadero-launch; bryant-park-public-restroom

### 过程：清洁、分流废物并对账实际使用（`clean_reconcile_outputs`）

#### 输入

##### 产品流

###### 卫生间用水基表面清洁剂（`wash_cleaner`）

按购买质量计一项实际供给配方，并明确区分商品原液、稀释及湿残余。核实实有清洁动作、燃料或电力及承包覆盖；不同消毒剂或配方用自己的产品行。不能假设使用后清洁动作等于到访数。

- 选定流：卫生间用水基表面清洁剂
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_wash_cleaner`
- 来源：sf-embarcadero-launch; sf-pit-stop-operating-directory; epa-water-leak-checklist

###### 卫生间废物桶用聚乙烯内袋（`wash_bin_liner`）

实际处置袋材为聚乙烯，且补充归于服务或承包未覆盖部分时用。关联实测质量和移交，不包全场袋。其他聚合物或袋产品按匹配实量分列。

- 选定流：卫生间废物桶用聚乙烯内袋
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_wash_bin_liner`
- 来源：sf-embarcadero-launch; sf-pit-stop-operating-directory; bryant-park-public-restroom

###### 受托现场卫生间保洁服务（`wash_contract_cleaning`）

仅当承包和关联清单的工时定义与所服务设施相符时采用实查任务小时。匹配现场和外部保洁及耗材、电力、用水、出行和废物处置。仅补相关未覆盖服务或材料，也可由互斥实物组件重建完整作业。承包方其他场地作业及单独供应污水服务不属本任务。

- 选定流：受托现场卫生间保洁服务
- 流属性/单位：时间 / h
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_wash_contract_cleaning`
- 来源：sf-embarcadero-launch; sf-pit-stop-operating-directory; healthmatic-separate-counters

#### 输出

##### 产品流

###### 已完成的有人值守公共冲水卫生间如厕服务（`completed_staffed_public_toilet_visit`）

公众一人完成一次合格如厕或小便池使用，以匿名对账观察或可靠校准汇总记录计一件。门禁付款、进入事件、冲水表及维护记录各作独立支持，保留未确认或不可推人次披露。

- 选定流：已完成的有人值守公共冲水卫生间如厕服务
- 流属性/单位：件数 / 件
- 数量规则：1 件
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_completed_staffed_public_toilet_visit`
- 来源：unsd-public-washroom; sf-pit-stop-operating-directory; sf-programme-flush-use-tracking; healthmatic-separate-counters; bryant-park-public-restroom

##### 废物流

###### 公共卫生间于污水管网边界交付的卫生废水（`wash_sanitary_wastewater`）

在有据的管网交付点实测或对账实际排水量。纳入实际如厕排水、适用洗涤和保洁排水及其有证组分。独立排出或分收物另记。比较节水工况时，分别按 `c_compare_sewer_load` 取得每一工况配对的排水量与成分并计算卫生污水负荷。将各负荷作为同一管网移交的属性，用于匹配或参数化接收端的收集及处理数据集。设施移交属于送入污水管网的废物流。收集、处理或经证溢流产生的排放归实际发生过程及接收环境分区。

- 选定流：公共卫生间于污水管网边界交付的卫生废水
- 流属性/单位：体积 / m³
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_wash_sanitary_wastewater`
- 来源：sf-embarcadero-launch; sfpuc-collection; epa-water-leak-checklist; epa-wastewater-sampling; epa-echo-wastewater-load; epa-nutrient-treatment-basis

###### 收集的用后纸质擦手巾（`wash_used_paper_towels`）

扣容器后实测接收的擦手纸净重，记录含水及实有去向。与其他独立卫生间固体混合时采用匹配混合废物且同纸质量不另输出。实际冲入管网或属界外的材料分开。

- 选定流：收集的用后纸质擦手巾
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_wash_used_paper_towels`
- 来源：sf-pit-stop-operating-directory; sf-embarcadero-launch; sfpuc-collection

###### 收集的用后聚乙烯卫生间废物袋（`wash_used_bin_liner`）

实际回收且分离时计有据净袋料及实际去向。处理数据集在实测混合废物中已含袋料时不再列一项产出或处理。有实质互斥实测覆盖时才单加其他材料。

- 选定流：收集的用后聚乙烯卫生间废物袋
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_wash_used_bin_liner`
- 来源：sf-embarcadero-launch; sf-pit-stop-operating-directory

###### 单独收集的卫生间清洁用后残余水溶液（`wash_spent_cleaner`）

仅对实际有受控移交和处置覆盖的单独收集清洁液记录。依许可及证据将进污水的清洁剂纳入该平衡。明列废物具体成分或身份缺口。不同危险及普通处理路线需要不同实测输出或注明未知。

- 选定流：单独收集的卫生间清洁用后残余水溶液
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_wash_spent_cleaner`
- 来源：epa-water-leak-checklist; sf-embarcadero-launch; sfpuc-collection

## 7. 分配与共产品处理

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| a_direct | 独立场址负荷与卫生间专属作业 | 先直接归属专属设备回路、计量管线、耗材、工量和独立保洁。表计服务多场所或用途时，采用实际互斥支路实测或核实实物作业分配。分开一次如厕的伴随洗手与独立使用；不能支持独立计量或因果份额时披露待分缺口。 | sf-embarcadero-launch; sf-pit-stop-operating-directory; healthmatic-separate-counters; bryant-park-public-restroom |
| a_common | 共用卫生、值守、公用设施、用房及处理 | 共用保洁及值守按审核的实际清洁面积和时间、服务工况或直接工量分配。共用泵、排风、照明或处理按实有占用或供应体积、实测负荷或有据因果等效量分配，分母含合格与其他全部受益用途。场馆或大堂、沐浴、员工、外部及承包作业实际受益时分别归属。收费收入或广告经营权不证明实物共用。 | sf-embarcadero-launch; sf-pit-stop-operating-directory; healthmatic-separate-counters; bryant-park-public-restroom; sfpuc-collection |
| a_life_and_provider | 实际设备和采购支持的全用途寿命及覆盖 | 每项经核装置或归属室内资产采用相容完整寿命的实测活动或容量时间份额。含以前及预计剩余受益用途，累计份额在退役对账为一并报告未来不确定性。部件及处置按实范围关联。采用匹配供应服务，仅补未覆盖实物组件，或用互斥实测项完整替代。不重复内含上游或处理负荷。 | sf-embarcadero-launch; sf-pit-stop-operating-directory; healthmatic-separate-counters; bryant-park-public-restroom; sfpuc-collection |
| a_interruption | 短时中断、长期停运及产出缺失 | 当清洁关闭、拒进入、试验作业及短时中断支持同一合格服务组时纳入该组。纯停运区间及真实停用资产明确记录。只有实物可追溯支持后续运营组且此前未计时，才结转可测纠正或准备。无有据归属，不把永久失败或无关停运资源转入开放访问，应分开披露。合格使用为零或未知的期间无单次数值。 | sf-embarcadero-adopted-minutes; sf-pit-stop-operating-directory; sf-programme-flush-use-tracking; healthmatic-separate-counters; epa-water-leak-checklist |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_wash_municipal_water | operate_washroom | wash_municipal_water | 可追溯订单或供应商记录 | 公用表及期间、饮用水品级及供方、运行供水、测试或清洁用量、支路受益及已知损耗去向 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | m³ | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_wash_municipal_nonpotable | operate_washroom | wash_municipal_nonpotable | 可追溯订单或供应商记录 | 核实来源与质量、实测净收水、实际终端用途、匹配供水边界及储罐观测 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | m³ | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_wash_station_grid | operate_washroom | wash_station_grid | 时段电表或匹配设备状态 | 回路及表级关系、装置分工况任务及时长、当地供应、分表及区间读数及实有共用 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kWh | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_wash_flush_fixture | operate_washroom | wash_flush_fixture | 可追溯订单或供应商记录 | 已装装置、来源及核实范围与机型、便器数、在用及备勤及服务用途、维护、全用户寿命、退役 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_wash_automatic_controller | operate_washroom | wash_automatic_controller | 可追溯订单或供应商记录 | 一体模块物料表及内含件、部件标识与使用、维护、资产寿命与替换、共用 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_wash_toilet_tissue | operate_washroom | wash_toilet_tissue | 可追溯订单或供应商记录 | 单据、纸材及库存期、换卷净质量、实际污染后去向及相关内含供给 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_wash_hand_soap | operate_washroom | wash_hand_soap | 可追溯订单或供应商记录 | 品项与供方、取用或库存退回量、实质时注明浓度、服务用户及排水去向 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_wash_paper_towels | operate_washroom | wash_paper_towels | 可追溯订单或供应商记录 | 品项与库存变化、投用状态、实测净供应及声明分配和收集去向 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_wash_cleaner | clean_reconcile_outputs | wash_cleaner | 可追溯订单或供应商记录 | 实际配方与批次、浓度、用料及稀释、清洁事件和覆盖、残余去向 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_wash_bin_liner | clean_reconcile_outputs | wash_bin_liner | 可追溯订单或供应商记录 | 内袋与实有聚合物、净领料和库存称量、归属桶使用及内含供应组件 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_wash_contract_cleaning | clean_reconcile_outputs | wash_contract_cleaning | 可追溯订单或供应商记录 | 实际作业单覆盖、服务期及审计工时、内含量、场址共用去向及同边界 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | h | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_completed_staffed_public_toilet_visit | clean_reconcile_outputs | completed_staffed_public_toilet_visit | 可追溯订单或供应商记录 | 场址、值守期、时段或活动组、出场支持合格事件汇总与排除和不确定性、辅助表原始计数及方法标识 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_wash_sanitary_wastewater | clean_reconcile_outputs | wash_sanitary_wastewater | 配对排口流量、采样及接收记录 | 采样点和移交关系、便器及工况、实排和到访时窗、实测流量和分段体积、采样时标及混合权重、BOD5/COD 及相关氮指标基准、实验方法、保存和检出限、排除及背景支路、雨天去向、公用方和处理范围 | 优先在其他排水混入前选择有代表且可计量的卫生间排口。按同一实际排放时窗配对流量或体积及流量比例混合样，或经验证可按体积加权的分时样；纳入清洁及可归收尾排水。记录并对账未采批次、混合支路和去向变化。各指标采用适用采集、保存及分析方法。 | m³ | 每一已定义基线或节水排水批，涵盖有代表的高峰、低峰及分阶段排水 | 配对排水时窗及关联运营与到访批；采样点和交付点分开时核适用的实际输送延时 | 卫生间管网交付点或混合点可证明拆分的贡献及已核下游接收方 | 每参考流 | 表计校核、采样时标与方法、样品交接、检出和定量限、实测或有界覆盖、背景归属及相容处理数据 |
| cp_wash_used_paper_towels | clean_reconcile_outputs | wash_used_paper_towels | 可追溯订单或供应商记录 | 分流废物重量、皮重及含水、实际接收方、清运与处理覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_wash_used_bin_liner | clean_reconcile_outputs | wash_used_bin_liner | 可追溯订单或供应商记录 | 实有材料与处置、净实测或代表实测质量、混废覆盖、接收方 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_wash_spent_cleaner | clean_reconcile_outputs | wash_spent_cleaner | 可追溯订单或供应商记录 | 源商品及用法、稀释后实测质量、容纳、接收方和路线凭证 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_comp_count | 运营组及实际完成使用 | 按运营资料形成互斥的值守开放时段。有实际匿名完成计数时用该数，否则在匹配时间、工况及组层中，通过公共侧成对汇总观察加可选自愿完成确认校准辅助计数器。仅在有匹配覆盖和工况依据时估计互斥的未抽样合格时段，并传播不确定性、拒答及未知状态。分别检查多人共门、无障碍准入、重进、付款、多动作、保洁或测试及未完访问。门和冲水总值表面相符不能证明完成使用人数。 | cp_completed_staffed_public_toilet_visit、值守及停运表、匿名汇总观察和校准辅助计数 | 范围相符且带变异性的经核现成或可靠估计正数完成计数 | unsd-public-washroom; sf-embarcadero-adopted-minutes; sf-pit-stop-operating-directory; sf-programme-flush-use-tracking; healthmatic-separate-counters; bryant-park-public-restroom; epa-water-leak-checklist |
| c_water_and_sewer | 设施用水及独立管网污水移交 | 优先用实际对齐期的供水与排污界面计量。必要时在同一边界和期间建平衡：计表供水、实际用到的外部收集水及其他实物核实的贡献，并调净存量变化、未进污水管网泄漏、蒸发、其他转移及有据溢流。边界内循环仅作内部量；水源用净出罐计量时不重复扣同一存量。按核实连接及实际路线归卫生污水，单独排出的雨水与分收液及未核成分明确列示。估算组件用水时匹配实有时间和便器型号，并纳入重复、持续冲洗和清洁。 | cp_wash_municipal_water、cp_wash_municipal_nonpotable、cp_wash_sanitary_wastewater、实有雨水或回用及损耗台账和排污路线 | 按水源与实有接收去向分列对账体积 m³ | sf-embarcadero-launch; sf-pit-stop-operating-directory; sfpuc-collection; epa-water-leak-checklist |
| c_compare_sewer_load | wash_sanitary_wastewater | 对基线及各节水工况，把同一排口及排水时段 i 的实测体积 V_i（m³）与指标 j 的代表性浓度 C_ij（mg/L）配对。各指标按 M_j = 0.001 × sum_i(V_i × C_ij) 得相应实测批质量 kg。可用有代表的流量加权混合样及其匹配总体积。分时段按质量求和，不能取未加权浓度平均值。记录 BOD5 和／或 COD，各用明确的氧基准（kg O₂），各工况的全量／过滤和分析基准一致。总氮（TN）和／或以氮计的氨氮（kg N）在影响接收过程或比较时纳入。总氮与氨氮为不同且包含重叠成分的指标，不能相加。各指标以各工况配对、核实为正的合格使用次数相除，分别比较 kg/次与 m³/次。排口有混入时，只扣除在同一水力及时间基准上可另测或有据限定的背景体积及相应质量，并计适用的输送或暂存延时。混入无法归属、采样代表性不足或量差不能限定时，负荷须标为待解或经验证后给出界限。不能用水量降幅按比例推算负荷。 | cp_wash_sanitary_wastewater、cp_completed_staffed_public_toilet_visit、配对时窗及工况的流量或体积与实验记录、实际背景分配和不确定性 | 各工况及每次合格使用的可归属 m³ 与各指标 kg。保留界限或待解负荷，区分缺测、低于定量限与确认零量。 | epa-wastewater-sampling; epa-echo-wastewater-load; epa-nutrient-treatment-basis |
| c_match_receiving_treatment | wash_sanitary_wastewater | 匹配实际汇水区与排水路线、处理厂或其他核实接收方、实际技术、适用工况、研究期间及参考基准。核对实测来水成分和负荷是否相符于数据集代表的进水基准。证据允许时，以相容实际厂数据参数化或分别建模水力、有机物及营养盐负荷。固定进水组成的每 m³ 代理只可在声明工况和目的下有据说明代表性时使用，或作为仅检验水量的敏感性情景并明示成分缺口。固定成分代理不能证明负荷变化或由成分变化引起的处理影响。将场址排水移交与收集、下游处理各关联一次。增列过程前核其是否已含管输、溢流、出水排放、污泥和处置、能源及药剂。所报进水负荷仅表征同一污水移交，不能再次列为基本流排放，也不能叠加匹配数据集已含的处理影响。 | 已核公用方汇水区和管线及厂清单、运行和处理覆盖、匹配水力及指标负荷、不确定性 | 一套经实证的体积与水质基准、不重叠的下游过程链，或披露未明处理和仅限水量敏感性边界 | sfpuc-collection; epa-nutrient-treatment-basis |
| c_supplies_energy | 实物保洁、耗材、废物及能耗 | 采用带日期表差，或实测装备工况及经过时间计实际电量。平衡供给库存与收货、退回、期末库存、实际耗用和受控残留。用匹配状态重量处理干湿变化。按覆盖对自动清洁及承包资源去重，区分管网所收实用厕纸及液体处理和入桶废物。匹配实际废物或排污接收方，收集和处理只关联一次。 | cp_wash_station_grid、cp_wash_toilet_tissue、cp_wash_cleaner、cp_wash_used_paper_towels、保洁及废物凭证与表计记录 | 按确切边界路线归属实有电量和材料量 | sf-embarcadero-launch; sf-pit-stop-operating-directory; healthmatic-separate-counters; sfpuc-collection; epa-water-leak-checklist |
| c_normalize | 闭合运营期及全部归属交换 | 作业和存量平衡、供应及废物路线对账后，各适用归属量仅除一次同场址及运营组核正的合格访问量。相关备勤或维修用可追溯的期初期末结转，直接及延迟量不重复。纯停运负荷无法归恢复供给时另报。不得为计划或未观测开放构造产出。 | 唯一归属实物量、核实匹配正数完成计数、恢复开放及剩余台账 | 仅在匹配正分母时生成每参考流交换 | unsd-public-washroom; sf-embarcadero-adopted-minutes; sf-pit-stop-operating-directory; sf-programme-flush-use-tracking; healthmatic-separate-counters; sfpuc-collection |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_data | 按隐私保护设计的匿名服务证据 | 记录实际值守状态及观测窗、完成核证、有代表运营时段验证及明确未对账或未知量。仅保留汇总数据保护使用者及工作人员。不用证件、付款细节或私密区域图像。声明协助儿童及多人准入计数条件。 | 运营班次及停运日志、留存匿名汇总观察及响应或计数核验 |
| q_meters | 实际支路、排污及废物供应方 | 记录已装便器或技术、实际供电及进水源、泄漏、重复冲水及停运的不确定性，以及实际接收管网及固废路线。核实保洁或处理套餐边界。不凭市政接管本身推定接收处理厂。 | 表计及场址图、供应方或公用及交接记录、下游路线及实际代表实物凭证 |
| q_sewer_load | wash_sanitary_wastewater | 按排水及运营批保留实验与流量配对测量、分析及氧／氮基准、混合权重、实验室质量与覆盖、外来及背景输入、降雨及清洁工况、接收处理范围与不确定性，包括低于定量限值。分时单样只有批次或工况代表性有据时可用。区分实测未发生、部分代表和未知。 | 同步表计、实验及样品交接、配对背景与公用方记录，明确记录待解缺口 |
| q_coverage | 角色及期间匹配和实产出 | 披露独立支持用途、不开门日期、无计数日期、相容运营条件及缺口、实测与估计量和定期分配。项目总值或设备供应方说明不能单独作为访问记录，尤其对异质场址。 | 核实项目范围和实际场址或日期观测及分配和不确定性 |

## 9. 校验规则

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| v_qualify | 参考流、隐私及适用范围 | 核实有人值守的固定接管卫生间实际完成如厕或小便池使用且有据范围。核查是否付款及多人开门事件不用于决定资格。未用、中止进入及仅工作人员作业与完成使用分开。辅助计数印证及运营广告不能独立确证一次使用。核查不确定性、停运和无个人识别资料。 | unsd-public-washroom; sf-embarcadero-adopted-minutes; sf-pit-stop-operating-directory; sf-programme-flush-use-tracking; healthmatic-separate-counters; bryant-park-public-restroom; epa-water-leak-checklist |
| v_physical | 实物公用消耗、承包与产出平衡 | 核查同实测组及互斥库存、水源、管网或其他处置及能源。核实共用卫生支持覆盖且实际保洁套餐及处理各计一次。核对设备全用户累计份额，不由价格或公告班次作假设。 | sf-embarcadero-launch; sf-pit-stop-operating-directory; healthmatic-separate-counters; sfpuc-collection; epa-water-leak-checklist |
| v_compare | 适用研究与相容场址条件 | 要求经证实值守服务范围、便器、排污及供水拓扑、同期用途、实际中断和访问计量实质相容。分别比较每次合格使用的体积和匹配污染负荷。水量变动本身不能推出负荷或下游影响等比变动。无匹配成分或相容接收端处理时披露缺口，单独报告有证体积差。零计数、未核分母或根本不同服务不能比较。使用结果前披露未核数据及匹配 UUID 缺口。 | unsd-public-washroom; sf-embarcadero-launch; sf-embarcadero-adopted-minutes; sf-pit-stop-operating-directory; sf-programme-flush-use-tracking; healthmatic-separate-counters; bryant-park-public-restroom; sfpuc-collection; epa-wastewater-sampling; epa-echo-wastewater-load; epa-nutrient-treatment-basis |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一次实际完成使用有人值守固定公共冲水卫生间马桶或小便池的候选单元过程。 |
| downstream_use | 用于具有已核访问计数及匹配公用与排污路线的相容公共设施运营建模。 |
| required_metadata | 设施和运营方角色、值守及停运期、匿名校准实际合格访问、已装便器及实际废物、能源、供水边界及供应覆盖。 |
| required_quality_disclosure | 直接测量及估算不确定性、表计和处理限制、独立其他用途、停运及适用的未核身份。节水工况报告配对体积及组分负荷、指标和样品覆盖、背景归属、每次使用分母和接收端模型或缺口。 |
| allowed_use | 相容实际有人值守且接管的固定公共冲水卫生间实际使用。 |
| excluded_use | 移动卫生设施、人体污物处理厂产出、其他公共设施、购物及独立保洁或公共沐浴。 |
| update_trigger | 值守、开放或场址或计量方式、供应或便器、下游排污及其他处理或设施边界变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-public-washroom | official_guidance | [联合国统计司，CPC 3.0 解释性说明，PDF 第533–534页，子类97990](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 明列公共洗手间服务。本较窄方法覆盖有人值守固定接管的冲水卫生间运营。 |
| sf-embarcadero-launch | official_guidance | [旧金山公共工程部，Embarcadero Plaza 洗手间启用，2022年11月23日](https://sfpublicworks.org/index.php/calendar/san-francisco-public-works-launches-new-jcdecaux-public-toilet-embarcadero-plaza) | 市政公用接管、值守、自洁、雨水与独立广告。历史计划班次及旧装置冲水总量不确定实际运营时段或访问。 |
| sf-embarcadero-adopted-minutes | official_guidance | [旧金山公共工程委员会，2022 年 12 月 2 日会议纪要（2022 年 12 月 16 日通过），PDF 第 1–2 页封面及主任报告](https://sfpublicworks.org/sites/default/files/2022-12-2%20PW%20Commission%20Minutes%20adopted%20%202022-12-16%20%281%29.pdf) | 确认该装置历史实际运行。未提供实际完成使用计数或现行开放状态。 |
| sf-pit-stop-operating-directory | official_guidance | [旧金山公共工程部，Pit Stop 公厕项目，Embarcadero 目录及项目概览，2026年12月10日快照](https://sfpublicworks.org/pitstop) | 目录标历史实例暂停服务。独立项目说明记录值守、手部卫生用品以及附加犬只及针具服务。 |
| sf-programme-flush-use-tracking | official_guidance | [旧金山公共工程委员会，2023年9月1日 Pit Stop 拨款材料，PDF 第8页 2022 年使用记录](https://sfpublicworks.org/sites/default/files/Item%205_PWC%20Pit%20Stop%20WFD%20MHH%202023-9-1%20v829.pdf) | 项目冲水或使用以及独立针具指标说明汇总信号，没有匹配实际场址或个人计数。 |
| healthmatic-separate-counters | literature | [Healthmatic，HM Control System 及主要功能](https://www.healthmatic.ie/public-toilets/operations/hm-control/) | 门禁和厕间、人员工单、投币及表计记录分开。未证明实际完成使用或安装在示例场址。 |
| bryant-park-public-restroom | literature | [Bryant Park，时间及指引，公共卫生间](https://bryantpark.org/the-park/hours-and-directions) | 独立值守设施与自动便器证据。不确定实际公用设施去向、合格计数或 Embarcadero 技术移用。 |
| sfpuc-collection | official_guidance | [旧金山公共事业委员会，污水收集系统，雨水口和雨水排水管及蓄送箱](https://www.sfpuc.gov/about-us/our-systems/sewer-system/wastewater-collection-system) | 区分卫生污水收集、共用雨水输送及下游路线。未核实该历史卫生间的处理归属。 |
| epa-water-leak-checklist | official_guidance | [美国环保署 WaterSense，设施泄漏及用水浪费，PDF 第2页卫生间段](https://www.epa.gov/sites/default/files/2019-02/documents/ws-falw-commercial-checklist.pdf) | 重复或持续冲洗及泄漏的具体技术依据。无该场址近期实测或默认单次用量。 |
| epa-wastewater-sampling | official_guidance | [美国环保署《公有污水处理系统工业用户检查和采样手册》，EPA-831-B-17-001，第 3.7.1、3.7.2.2、3.7.5 节，PDF 第 90、92–93、99 页](https://www.epa.gov/sites/default/files/2017-01/documents/iuinspect.pdf) | 代表性点位、按实排时段采用流量比例混合样及指标特定保存。仅采用采样原则，不移植工业许可条件或示例时长。 |
| epa-echo-wastewater-load | official_guidance | [美国环保署 ECHO《负荷计算层级》，监测期说明及按浓度计算示例](https://echo.epa.gov/trends/loading-tool/resources/loading-calculations) | 以同一监测期浓度及对应排水流量计算质量。仅用量纲原理，不移植报告实例或任何负荷值。 |
| epa-nutrient-treatment-basis | official_guidance | [美国环保署《营养盐控制设计手册》，EPA/600/R-10/100，2010 年 8 月，表 12-1，PDF 第 317 页](https://www.epa.gov/sites/default/files/2019-08/documents/nutrient_control_design_manual.pdf) | 处理厂界面的流量、BOD5/COD 及指定氮指标，用于匹配进水及工艺。无卫生间成分、实际配厂或默认去除量。 |
