---
pcr_id: pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.printing-services
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 图书内页单张纸黑墨胶印服务

## 1. 范围与适用性

本规则适用于按收费或合同提供的湿式单张纸胶印服务，使用常规黑墨在客户所有的未涂布全化学浆书刊纸上进行双面印刷。印刷方接收已成像的铝基印版，交付验收合格的未装订图书内页印张。作业不使用热固干燥炉或紫外固化。纳入装版、润版、调机试印、全部印刷走纸和可归属的重印、验收前正常油墨固着、质检和相关清洗。合同服务以对应工单的验收记录及纸张、印版的实物流转记录为依据。

CPC 的“印刷服务”涵盖图书印刷，本路线属于其中一部分。按收费或合同提供的出版服务有独立子类。另行承包的排版、制版和装订、折页、裁切等印后服务属于“印刷相关服务”。CPC 另将胶片或数字媒体图像的彩色印制归入摄影服务相应子类。本方法排除上述活动，以及卷筒纸印刷、数字印刷、多色印刷、其他承印材料和厂内交接后的运输。[un-cpc3-2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.printing-services |
| classification_refs | CPC 印刷服务，在 manifest.yaml 中为较窄范围引用 |
| covered_products | 单张未装订、黑墨印制的图书内页验收合格所对应的委托印刷服务 |
| excluded_products | 出版、印前、印后、摄影图像印制、其他印刷路线及成品图书 |
| representative_product | 在未涂布图书内页纸张正反两面完成并通过验收的常规单张纸黑墨胶印 |
| production_route | 接收已制成的印版和客户纸张、常规湿式胶印、验收放行及未装订纸堆交接 |
| market_state | 在印刷厂交接的、客户所有且验收合格的未装订印张 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 功能 | 按规定对客户提供的图书内页纸张进行双面黑墨胶印 |
| 数量 | 一张两个规定印面均通过验收的实物印张，按声明的长宽、纸张定量及工单批量限定 |
| 质量要求 | 证明拼版符合客户批准要求、图文完整、正反面套准，并可按规定核实密度及背面蹭脏限值 |
| 持续时间或周期 | 单一可识别工单，自客户纸张和已制印版放行至合格纸堆交接及可归属清洗，含重印 |
| reference_flow_link | `accepted_sheet` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一张验收合格图书内页的单张纸胶印服务 |
| 参考流属性 | 件数 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 场址和印刷机；工单及拼版；客户纸张级别和批次；纸张长度和宽度；声明的定量；各印面黑墨覆盖率及测定方法；走纸次数及双面机或翻面重上机配置；工单验收合格数量及总耗用张数；验收和交接记录；纸张与印版保管责任；润版及清洗产品；报告期及公用工程和排放归属 |

每张验收合格的实物印张只计一次，与走纸次数、每面计数和拼版页数无关。比较时采用匹配的规格。机器计数增量、图书页数、报价和计费印次含义各异，不能代替验收合格张数。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `accepted_count` | 参考产品 | 件数 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 用质检放行和交接发出记录核对验收合格实物张数，同一张纸的两个印面均须通过。记录印刷机计数口径并独立于走纸总次数核对合格张数。 |
| `stock_basis` | stock; paper_spoil | 件数与质量 | item; kg | 换算质量前先关闭实物纸张张数台账。未印纸张估算质量使用以米计的工单批次长宽及记录的定量 g/m²，并单列调湿和含水状况。混合或已着墨废纸优先采用去皮后的实测重量。 |
| `coverage_basis` | 参考产品 | 面积比例 | % | 用最终拼版或获批准的栅格图像分别确定正反面标称黑墨覆盖率，以每一面的声明整张纸面积为分母。记录计算方法。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 印刷方纸张和印版接口处已确认的工单、已放行的客户纸张及已成像的可用客户印版 |
| starting_condition_role | foreground_start |
| product_classification_scope | 声明的单张纸黑墨胶印路线下，按收费或合同提供的图书内页印刷 |
| recursive_input_rule | 印刷外包时，核对客户提供的投入后，采用相同合格印张规格的供应方清单，以其替代外包印刷清单，避免重复 |
| upstream_dataset_requirement | 衔接可归属的公用工程及耗材供应和离场废物的实际搬运或处理。对完整的印刷纸品系统，在有记录的客户接口衔接客户纸张净耗用的供应及可归属的已制印版负荷 |
| disclosure | 起止边界、纸张产权与印版保管责任；纸张总领用和净耗用；纳入的清洗、验收交接、上游责任和废物处理；共享用量及数据缺口 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `printing_gate` | 纳入机上准备、含全部损耗和重印的双面生产、可归属的搬运与质检、清洗、通风以及书面或电子放行的未装订印张交接。排除厂外印前、另行承包的印后加工和出厂运输。已制印版属于起始条件。 | un-cpc3-2025; epa-offset-1996; hse-litho-conventional-ink; hse-litho-manual-cleaning |
| `customer_materials` | 无论由谁付费，均实物记录纸张和印版。完整的关联产品模型只计一次客户纸张供应，包括废张所耗的纸张净量，以及一次可归属的已制印版供应。保管物品收发不得产生负值抵扣，记录实际返还或处理责任。 | un-cpc3-2025; ec-pef-2021 |
| `specific_crossings` | 对声明模型范围内有影响的其他实际可归属物料、公用工程、废物、设备或维护份额逐项列交换。对每项空气或水体释放，采用适用的流身份单独列项。即使材料归客户所有，仍应纳入前景废物处理接口。记录实际不存在的证据，或对缺乏证据的数量和身份标记未解决。 | epa-offset-1996; ec-pef-2021 |
| `setoff_powder_scope` | 纳入本范围印张堆叠实际使用的防粘脏喷粉，以及可归属的调机、重印和清洁。确认供应等级及批次。区分验收合格印张或废张上的留存、场内捕集及沉降、废弃物交接以及实际进入环境空气的排放。有证据表明未用喷粉时，这些喷粉交换不适用。缺少领用或去向证据时，覆盖不完整。 | epa-offset-powder-1973; kb-sheetfed-consumables; archem-starch-1500s; ksl-calcium-carbonate-powder; epa-method-201a-2020 |

## 6. 过程清单结构

清单卡记录待核实流身份的交换及规则。后续数据集的实际数量由第 8 节工单级台账确定。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| print_job | 委托胶印作业与交接 | required | 范围内的每项已验收印刷工单 | foreground_production | 每参考流 |

### 过程：委托胶印作业与交接（`print_job`）

#### 输入

##### 产品流

###### 未印刷书刊纸（`stock`）

客户所有、发给该工单的纸张。记录批次、尺寸、定量、实际领用、未用退库和期末存量。在纸张供应接口只衔接一次净耗用量，其中包括全部废张。

- 选定流：未涂布全化学浆书刊纸张
- 流属性/单位：件数 / item
- 数量规则：每参考流净耗用张数。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：epa-offset-1996

###### 领入印版（`plate_in`）

按工单、版面和版号核对已制成的印版。该数量表示实物交接。构建完整上游产品模型时，在客户接口只衔接一次可归属的制版负荷。

- 选定流：已成像的铝基胶印版
- 流属性/单位：件数 / item
- 数量规则：每参考流领入印版数。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：un-cpc3-2025

###### 印刷车间电力（`electricity`）

纳入装版、调机试印、双面印刷、纸张搬运、质检、清洗及可归属的待机和通风用电。优先用分表计量，核对共享电量，避免重复计入电驱动压缩空气的用电。

- 选定流：低压交流电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流可归属的计量电量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：ec-pef-2021

###### 常规黑色胶印油墨（`black_ink`）

采用实际配制油墨及供应商规格。扣除可用退料和库存变化后计量净耗用。适用时核对留在纸上的量、废弃量和释放量。

- 选定流：常规单张纸胶印黑墨
- 流属性/单位：质量 / kg
- 数量规则：每参考流实测净耗墨质量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：epa-offset-1996; hse-litho-conventional-ink

###### 润版补充水（`water`）

记录润版补充的自来水。机上清洗用水在活动台账中另记，只有同一供水在本过程边界上的净耗用才合并。内部循环量留作核对。

- 选定流：自来水
- 流属性/单位：质量 / kg
- 数量规则：每参考流净用水质量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：hse-litho-conventional-ink

###### 润版液浓缩剂（`fountain_concentrate`）

按产品标识和净质量核算实际购入的单一浓缩剂。水和单独添加的异丙醇各列独立行。保存用于释放评估的供应商成分证据。

- 选定流：无醇胶印润版液浓缩剂
- 流属性/单位：质量 / kg
- 数量规则：每参考流净耗用浓缩剂质量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：hse-litho-conventional-ink

###### 润版用异丙醇（`ipa`）

仅在有单独投加记录时纳入。核算进料实际浓度，并记录润版和清洗台账是否均含有该物质。

- 选定流：异丙醇
- 流属性/单位：质量 / kg
- 数量规则：每参考流实际投加质量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：hse-litho-conventional-ink

###### 橡皮布清洗剂（`press_wash`）

用于有记录且符合此身份的清洗剂。保留供应商配方、体积转质量所用密度、期初期末库存和回收记录。其他清洗产品另建交换。

- 选定流：加氢处理轻质石油馏分橡皮布清洗剂
- 流属性/单位：质量 / kg
- 数量规则：每参考流净供给清洗剂质量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：epa-offset-1996; hse-litho-manual-cleaning

###### 手工擦拭布（`wipe`）

当清洁棉擦拭布投入该工单时纳入。对可复用擦拭布，按已记录的清洗安排只计一次实际更换份额和可归属的洗涤服务。

- 选定流：棉质印刷机擦拭布
- 流属性/单位：质量 / kg
- 数量规则：每参考流可归属的干擦拭布质量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：epa-offset-1996; hse-litho-manual-cleaning

###### 未包覆原生植物淀粉防粘脏喷粉（`setoff_starch_powder`）

仅用于工单实际使用且有记录的未包覆原生植物淀粉等级。记录产品、批次、来源、等级及实测领用量和库存变化。

- 选定流：未包覆原生植物淀粉防粘脏喷粉
- 流属性/单位：质量 / kg
- 数量规则：按每参考流计可归属的交付状态喷粉净质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_setoff_powder`
- 来源：kb-sheetfed-consumables; archem-starch-1500s

###### 未包覆矿物碳酸钙防粘脏喷粉（`setoff_calcium_carbonate_powder`）

仅在工单及供应商记录证实实际使用的未包覆矿物碳酸钙等级获准用于所声明的印刷机、纸张及常规油墨时适用。包覆等级及其他材质单列。

- 选定流：未包覆矿物碳酸钙防粘脏喷粉
- 流属性/单位：质量 / kg
- 数量规则：按每参考流计可归属的交付状态喷粉净质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_setoff_powder`
- 来源：ksl-calcium-carbonate-powder

#### 输出

##### 产品流

###### 已验收印刷服务（`accepted_sheet`）

同一张实物纸的两个印面均在未装订纸堆交接时通过工单验收。纸张载体列入同一交接的实物流转台账，以保持纸张平衡。

- 选定流：一张验收合格图书内页的单张纸胶印服务
- 流属性/单位：件数 / item
- 数量规则：1 件
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：un-cpc3-2025

###### 退回的印版（`plate_out`）

在规定的返还路线中，核实客户收到每块印版，包括交接协议允许接收的损坏版。印版退回交接不计入印刷产出的分母。

- 选定流：使用过的已成像铝基胶印版
- 流属性/单位：件数 / item
- 数量规则：每参考流核对退回的印版数。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：un-cpc3-2025

##### 废物流

###### 书刊废张（`paper_spoil`）

按实物张数各计一次空白调机损失、试印废张、反面印刷不合格张、重新印刷产生的废张和废弃抽样张。称量该废物流，记录实际处理或回收交接去向。重要时在释放台账中跟踪废张上残留的油墨。

- 选定流：废弃未涂布书刊印刷纸
- 流属性/单位：质量 / kg
- 数量规则：每参考流实测废纸质量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：epa-offset-1996

###### 废橡皮布清洗液（`spent_wash`）

按实际交接或有记录的留存量计量单独收集的废清洗液。只记录一次捕集的溶剂，并保存用于从空气释放量扣除各成分质量的检测或其他证据。

- 选定流：废加氢处理石油馏分橡皮布清洗液
- 流属性/单位：质量 / kg
- 数量规则：每参考流实测的单独收集废清洗液质量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：epa-offset-1996; hse-litho-manual-cleaning

###### 废黑墨（`spent_ink`）

残墨单独收集为废物时采用。已进入废清洗液、用过的擦拭布或废纸的油墨通过这些废物流及其成分证据体现。

- 选定流：废常规胶印黑墨
- 流属性/单位：质量 / kg
- 数量规则：每参考流实测的单独收集废墨质量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：epa-offset-1996

###### 废印刷机擦拭布（`spent_wipe`）

当受污染棉擦拭布作为废物交出时采用。若送洗后返回，在本废物卡之外记录实际洗涤服务及留存溶剂在服务商处的去向。

- 选定流：废弃的溶剂污染棉质印刷机擦拭布
- 流属性/单位：质量 / kg
- 数量规则：每参考流实际废弃擦拭布质量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：epa-offset-1996; hse-litho-manual-cleaning

###### 废润版液（`spent_fountain`）

废润版液单独收集或送处理时采用。记录处置路径及实测浓度或有依据的成分证据。可分别识别的印刷机清洗废水须单独建交换。

- 选定流：收集的废胶印润版液
- 流属性/单位：质量 / kg
- 数量规则：每参考流实际废液质量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：epa-offset-1996; hse-litho-conventional-ink

###### 废弃原生植物淀粉防粘脏喷粉（`spent_setoff_starch_powder`）

仅在废弃喷粉已单独分离，且交接时已确认为废原生淀粉喷粉时适用。将捕集量登记在库存台账，按有凭证的交接计入废物流。混合车间粉尘或受污染过滤材料采用与实际相符的其他废物流身份。

- 选定流：废弃原生植物淀粉防粘脏喷粉
- 流属性/单位：质量 / kg
- 数量规则：按每参考流计移交给有凭证接收方的可归属废物净质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_setoff_powder`
- 来源：kb-sheetfed-consumables; archem-starch-1500s

###### 废弃矿物碳酸钙防粘脏喷粉（`spent_setoff_calcium_carbonate_powder`）

仅在废弃喷粉已单独分离，且交接时已确认为废矿物碳酸钙喷粉时适用。将捕集量登记在库存台账，按有凭证的交接计入废物流。混合车间粉尘或受污染过滤材料采用与实际相符的其他废物流身份。

- 选定流：废弃矿物碳酸钙防粘脏喷粉
- 流属性/单位：质量 / kg
- 数量规则：按每参考流计移交给有凭证接收方的可归属废物净质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_setoff_powder`
- 来源：ksl-calcium-carbonate-powder

##### 基本流

###### 释放到空气的异丙醇（`ipa_air`）

现场证据显示该物质可离开印刷车间进入空气时纳入。对匹配工单采用适当实测或有证据支持的成分平衡。描述空气受纳环境和释放源，适用时分别记录无组织释放与经控制排放的证据。

- 选定流：异丙醇（排入空气）
- 流属性/单位：质量 / kg
- 数量规则：每参考流计算或实测的异丙醇质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 来源：epa-offset-1996; hse-litho-conventional-ink

###### 排入空气的植物淀粉颗粒物（`setoff_starch_air`）

仅在有证据表明可归属于喷粉的淀粉颗粒经已识别的排放口或无组织路径进入环境空气时适用。确认物质身份和实测颗粒分级。排除仅在室内沉降的部分和已收集的粉尘。

- 选定流：排入空气的植物淀粉颗粒物
- 流属性/单位：质量 / kg
- 数量规则：按每参考流计在有记录的粒径基准下实测或以其他证据支持的可归属淀粉颗粒排放质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_setoff_powder`
- 来源：epa-offset-powder-1973; kb-sheetfed-consumables; archem-starch-1500s; epa-method-201a-2020

###### 排入空气的碳酸钙颗粒物（`setoff_calcium_carbonate_air`）

仅在有证据表明可归属于喷粉的碳酸钙颗粒经已识别的排放口或无组织路径进入环境空气时适用。区分喷粉与纸尘等其他矿物颗粒来源。排除仅在室内沉降的部分和已收集的粉尘。

- 选定流：排入空气的碳酸钙颗粒物
- 流属性/单位：质量 / kg
- 数量规则：按每参考流计在有记录的粒径基准下实测或以其他证据支持的可归属碳酸钙颗粒排放质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_setoff_powder`
- 来源：epa-offset-powder-1973; ksl-calcium-carbonate-powder; epa-method-201a-2020

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `assign_job` | 归一化前先按工单细分。可识别的调机试印、不合格和重印工序及工单结束后的清洗归属导致该活动的工单。无法直接分离的共享电量，采用按运行状态记录的印刷机时长和对应实测负荷，或采用能反映实际耗用来源、经测量并记录的分摊依据。多工单共用的调机须单列共享活动记录。用原始记录核对全部工单的归属量及明确未分配的场址用量。 | ec-pef-2021 |
| `custody_disposition` | 验收合格的印刷服务是唯一参考输出。客户所有的印张载体列入交接台账。退还的未用纸属于实物交接，并从纸张净耗用剔除。退回印版属于实物交接。废张与污染残余物作为废物进入实际处理路线，记录交接及处理，不因可回收或可出售就给予回收或避免生产抵扣。 | epa-offset-1996; ec-pef-2021 |
| `no_unqualified_pooling` | 仅在纸张规格、幅面、印刷面、拼版和覆盖规格、验收准则及工艺路线可比，并披露批量区间和归属方法时合并工单。用可归属总量除以验收合格张数之和，并将失败和重印活动归至对应原工单。不可将无验收合格张的无关失败工单隐含并入其他工单分母。 | ec-pef-2021 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_job | print_job | 验收及纸张闭合 | 放行、计数、库存和交接台账 | 工单及重印编号；印面要求；工单批次的长、宽和定量；每面覆盖率；期初、领用、退回及期末张数；验收合格张；各阶段的唯一废张；抽样张；类别调整 | 匹配工单和纸张批号，沿印刷日志追溯两个印面，核对不重复的实物张数，并记录签发放行和实际交接去向 | item 和 kg | 各工单及重印直至结案 | 从首次领用至最终验收、清洗及期末库存 | 同一场址、印刷机和工单 | 记录工单总量，按验收合格张数归一到每参考流 | 质检放行、留存的印刷记录、废张去皮称量及张数差异说明 |
| cp_plates | print_job | 已制印版领入与退回 | 保管交接台账 | 版号、工单、指定印面、领入情况、状态、退回和客户确认 | 将每块实物印版与工单及最终签收匹配。若主张分配上游负荷，披露有记录的复用份额 | item | 每次领入、退回 | 直至最终处置 | 同一工单和接收方 | 记录工单总量，按验收合格张数归一到每参考流 | 保管交接台账和返还确认 |
| cp_power | print_job | 可归属电量 | 分表和活动记录 | 电表位置；供电或电网身份；开始和结束读数；调机试印、印刷、待机、清洗和通风时段；各实测状态负荷；共享用电方 | 采集直接计量增量，用实测关系分配共享电路电量并核对总量 | kWh | 每段运行时段或匹配分表的连续记录 | 同一工单窗口，含可归属的待机和清洗 | 同一电表边界并核对共享用电方 | 记录可归属的工单总量，按验收合格张数归一到每参考流 | 电表校验、原始读数、运行台账及分配差额 |
| cp_materials | print_job | 耗材和废物转移 | 供应、库存、废物及处理凭证 | 商品身份、批次、成分、必要时的密度、期初库存、领用、退库和期末库存；废物质量、残留化合物含量、接收单位和处理方式 | 计量或称量实际投入和残余物，核对库存转移并确认废物保管和去向 | kg | 每次发出、退回或废物交接 | 同一报告窗口，追溯跨期离场的废物 | 同一场址、作业和处理路径 | 记录已核对的工单总量，按验收合格张数归一到每参考流 | 供应商技术资料或安全数据单、校准秤、交接凭证和废物联单 |
| cp_setoff_powder | print_job | 防粘脏喷粉供应、去向及环境排放 | 批次领用及库存、收纸、捕集、残余物及通风记录 | 工单及走纸次数、喷粉产品、批次、材质、表面处理及等级、当期标签或安全数据单、期初期末未用库存、称量的领用及未用退回、期初期末沉降和捕集存量、合格印张或废张上的留存量、实测废弃或回收及接收记录、排放口或无组织路径、检测方法、粒径基准、背景或其他来源、实测浓度、排气体积及覆盖情况 | 称量实际领用量，核对料斗和供应库存。按工单及批次关联纸面留存、沉降、捕集及后续交接。核实经控制后排放口或实际进入环境空气的无组织路径、喷粉归属及实测分级。室内测量留作诊断，另行保存环境排放证据。 | 申报质量基准下的供应喷粉、废物或排放成分 kg，相容排放口记录可用 mg/m³ 及 m³ | 每次供应及退回、每次投料或印刷时段、每次清洁或交接及有代表性的排放时段 | 两个印面及可归属的调机、重印和清洗，后续废物交接只追溯归属一次 | 印刷机及收纸垛、相关储存及捕集设备、实际接收方和环境排放路径 | 每参考流 | 校准称量、带标识的物料及工单台账、适用供应商规格、交接和控制凭证、采样和粒径分级基准及不确定性 |
| cp_air | print_job | 可归属空气释放 | 实测或按成分平衡 | 化学身份；成分和质量分数；期初期末持有存量；供应质量；验收品、废物和回收物中有记录的残留量；销毁证据；受纳环境；监测覆盖范围 | 对同一工单或经核对的工单组使用监测或按成分闭合平衡。采用控制时记录其实际性能，无组织释放重要时进行量化 | 各成分质量 kg | 每一匹配工单或有记录的工单组 | 整个工单和清洗窗口，含匹配的排放滞后 | 印刷车间及实际排放位置 | 汇总各成分有证据支持的直接释放，按验收合格张数归一到每参考流 | 检测或配方、释放证据、处理及捕集记录与不确定性 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `close_stock` | stock; paper_spoil; accepted_sheet | 每个纸张批次按实物张数计算 N_used = N_open + N_issued − N_returned − N_close。核对 N_used = N_accepted + N_spoiled。期末库存仅含未用纸张，销毁的抽样张归入废张，每张废弃纸不因重复走纸而重复计数。当 N_used > 0 时，废张率为 N_spoiled / N_used。调查任何无法解释的差值，不得归入验收产出。 | 工单放行及批次台账、核对的张数和废张记录 | 净耗用张数、闭合差额和废张率 | epa-offset-1996 |
| `paper_mass` | stock; paper_spoil | 按张数估算声明调湿条件下的未印纸质量时，采用张数 × 纸张宽度（m）× 纸张长度（m）× 工单批次定量（g/m²）÷ 1,000。记录定量对应的纸张调湿条件，说明结果只含承印纸。着墨废张采用实测去皮称重，必要时另记承印纸质量。 | 张数、批次尺寸及定量、去皮称重 | 承印纸质量估计和分别实测的废张质量 |  |
| `normalize_job` | all inventory rows | 对每项非参考交换，用可归属总量除以同一工单或有记录的可比工单组的 N_accepted，其中 N_accepted > 0。工单合并时先合计数量后相除。保留计量的分子单位。参考输出是一张验收合格印张对应的印刷服务。 | 工单实际交换总量及合格实物张数 | 每参考流数量 |  |
| `release_balance` | ipa_air; other site-identified constituents | 如有覆盖工单的直接释放实测，采用实测。采用平衡法时对匹配时段逐项核对成分：期初持有存量加输入成分质量，扣除期末持有存量、已证实留存或捕集的输出质量及已证实的销毁量。核实其他路径后，余额才可作为可归属的空气排放量。各去向只扣除一次。未闭合或负值结果作为证据不完整调查。 | 匹配的物料和排放台账、实测或供方成分数据、经核实的去向与控制记录 | 各成分归属于声明空气环境的释放质量及不确定性 | epa-offset-1996 |
| `close_setoff_powder` | 喷粉投入及单列去向 | 各可归属批次以工单边界内期初未用库存加领用入库量，减去未用退回及期末未用库存，得到喷粉净投入。回用于场内的回收喷粉属于内部转移。按有记录的共同质量基准，将净投入及期初留存的沉降或捕集存量，与期末沉降或捕集存量、经核实留在合格印张及废张上的喷粉、实测废物或回收交接、以及有独立证据的排放或其他去向核对。每部分只归属一次。附着于已废弃印张的喷粉随对应废张交换记录。单列未解决的差额，不将其折算为空气排放。按 N_accepted 归一化可归属量。 | cp_setoff_powder, cp_materials, cp_job | 供应净质量、分别有证据的去向及未解决差额 | epa-offset-powder-1973; kb-sheetfed-consumables; archem-starch-1500s; ksl-calcium-carbonate-powder |
| `quantify_setoff_powder_air` | 实际进入环境空气的喷粉颗粒物 | 使用已排放成分的实测质量，或分时段采用有代表性的成分浓度和匹配的排气体积。mg/m³ 和 m³ 的参比条件一致时，乘积除以 1,000,000 得 kg。采用其他实测或估算方法时，要求有实际排放路径、代表性覆盖，以及与其他车间粉尘区分的喷粉归属证据。合计互不重叠的已核实排放并除以 N_accepted。空气动力学粒径分级须有适用的排放证据。产品颗粒大小、室内空气粉尘、过滤器已捕集颗粒物和库存未闭合差额均不足以证明环境排放。避免合计总量与重叠的粒径分级。 | cp_setoff_powder, cp_air, cp_job | 按来源、受纳空气和报告粒径基准给出每参考流的各喷粉颗粒物释放量，以 kg 计 | epa-offset-powder-1973; epa-method-201a-2020 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_scope` | 参考流 | 要求印刷路线、各印面合格判定、实物张数基准和可追溯的保管及验收相匹配。无验收合格张的批次无法形成完整的单独单位清单，保留其活动以便有记录地归属到重印。 | 工单、验收合格纸堆记录、印刷机计数和不合格登记 |
| `dq_reconcile` | 物料及电量 | 闭合纸张台账并记录废物实际去向。核对计量边界和共享分配依据的总量。记录测量不确定性，张数和质量的实测记录分别保存。 | 库存台账、已检定的电表及秤和废物转移记录 |
| `dq_releases` | 空气释放及废物 | 使用实际清洗剂、润版产品和油墨的成分。逐项核查其他释放物，区分实测值、有证据支持的估计、经记录的不存在和未解决数值。可保留汇总的挥发性有机物总量作为核对证据。作为基本交换的物质要有各自确认的数量和环境介质。 | 供应商配方或安全数据单、监测、回收、处理及平衡记录 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_acceptance` | 要求参考链接对应一张验收合格的实物印张，具备所有必需的纸张、覆盖率、工艺和交接限定信息，且匹配的验收合格张数为正。拒绝使用印面数、页数、机器计数增量或订单替代验收。 | un-cpc3-2025 |
| `validate_closure` | 检查各类别计数非负、工单和批次边界匹配、库存等式闭合及处理可追溯；每张废张在各次走纸中只计一次。防止验收产出、期末库存、空白退料和废张交叉重复。排除已在同一上游接口核算的纸张及印版生产。 | epa-offset-1996; ec-pef-2021 |
| `validate_power` | 要求直接或共享电量有来源，且共享电量分摊在同一场址和时间窗口内核对。保留可归属的调机、待机、重印和清洗。 | ec-pef-2021 |
| `validate_releases` | 要求成分身份、释放环境、匹配时段和实测或平衡质量有证据。同一已证实回收或外部处理的物质不得列为直接空气排放。缺少计量或成分证据时，相关释放检查不完整。 | epa-offset-1996; hse-litho-conventional-ink; hse-litho-manual-cleaning |
| `validate_setoff_powder` | 实际使用喷粉时，检查配方、等级、批次、匹配的净投入及各实际去向。按实际交接核对各单列废物，追溯合格印张、废张或期末库存的留存份额。空气交换须有排放口或无组织出界路径，以及成分、数量、适用粒径分级和采样覆盖的证据。证据缺失时不得申报完整排放覆盖。产品颗粒规格及职业暴露读数均不提供环境排放因子或粒径分级。 | epa-offset-powder-1973; kb-sheetfed-consumables; archem-starch-1500s; ksl-calcium-carbonate-powder; epa-method-201a-2020 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 印刷方未装订印张交接处的前景印刷服务单元过程 |
| downstream_use | 将客户纸张和可归属的已制印版供应各衔接一次，按适用情况另建后续印后加工、分销和产品生命周期阶段 |
| allowed_use | 匹配可比规格和声明批量区间的验收合格印张，并衔接实际场址与合同接口 |
| excluded_use | 完整图书、装订成品、通用印次、CPC 服务通用均值或与供方无关的通用排放因子 |
| required_metadata | 印刷机和场址、纸张等级和定量、幅面与拼版、每面覆盖率、验收、批次和重印关系、电量范围、清洗和润版产品身份、客户保管交接和所衔接的接口 |
| required_quality_disclosure | 库存和印刷机计数核对、废物处理和空气释放源覆盖、数据期间、共享分配依据和差额、替代与未解决数据 |
| update_trigger | 印刷机配置、面数、油墨或清洗剂、纸张规格、客户所有权接口、空气排放控制或验收和采集基础变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | 联合国统计司，《中央产品分类第 3.0 版解释性说明》，2025 年 6 月 30 日，出版、印刷和复制服务组。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 分类，以及印刷与出版、印前、印后和摄影图像印制的区分 |
| epa-offset-1996 | official_guidance | 美国环境保护署，《平版印刷设施多介质合规及污染预防评估指南》，1996 年 6 月，第 1.6–1.7 节及附录 A 第 A-7、A-26–A-30 页。https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P10000MD.TXT | 单张纸胶印、印刷废物与清洗去向、成分质量平衡方法，不采用示例数值 |
| hse-litho-conventional-ink | official_guidance | 英国健康与安全执行局，P4《使用常规油墨印刷》。https://www.hse.gov.uk/pubns/guidance/p4.pdf | 常规胶印、润版方式和化学品证据 |
| hse-litho-manual-cleaning | official_guidance | 英国健康与安全执行局，P5《使用常规油墨的印刷机手工清洗》。https://www.hse.gov.uk/pubns/guidance/p5.pdf | 有条件纳入的清洗投入、移除残余物和暴露来源 |
| ec-pef-2021 | official_guidance | 欧洲委员会建议（EU）2021/2279，附件一第 4.5 节《多功能过程的处理》。https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng | 过程细分，以及对可单独计量工单和共享负荷采用有因果关系的物理分配依据 |
| epa-offset-powder-1973 | official_guidance | [美国环保署 APTD-1463，1973 年 5 月，第 1.12 节，印刷页第 18 页](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=9100522M.TXT) | 常规油墨固着期间单张纸胶印使用防粘脏喷粉，及车间内可能产生粉尘。未提供环境排放因子。 |
| kb-sheetfed-consumables | handbook | [Koenig & Bauer《耗材》，PDF 第 5 页，印刷页第 8–9 页](https://www.koenig-bauer.com/assets/site/koenig-bauer/service/services-by-category/parts-consumables/product-info-consumables-sf-en.pdf#page=5) | 原生植物淀粉防粘脏喷粉适用于不采用分散涂层的单张纸胶印。产品粒级未提供排放粒径分级。 |
| archem-starch-1500s | handbook | [Archem PRS 1500S 未包覆级喷粉技术数据单，第 1 页](https://archemprs.com/wp-content/uploads/2021/01/Archem-PRS-1500S.pdf#page=1) | 未包覆植物淀粉身份、批次水分及单独的产品颗粒报告基准。未提供每张印张的用量或排放量。 |
| ksl-calcium-carbonate-powder | handbook | [KSL Staubtechnik《K4 与 K4plus 产品单》，第 1 页](https://www.ksl-staubtechnik.de/wp-content/uploads/2022/04/Produktbla%CC%88tter_K4K4PLUS_EN.pdf) | 区分常规矿物碳酸钙防粘脏喷粉和另行表面处理等级。须有实际未包覆等级及其与本印刷工单相容的证据。 |
| epa-method-201a-2020 | official_guidance | [美国环保署 Method 201A，2020 年 10 月 7 日，第 1、3 和 12 节](https://www.epa.gov/sites/production/files/2019-08/documents/method_201a_0.pdf#page=1) | 固定排放口可过滤颗粒物采样及空气动力学粒径分级。该方法本身不能判定喷粉成分。 |
