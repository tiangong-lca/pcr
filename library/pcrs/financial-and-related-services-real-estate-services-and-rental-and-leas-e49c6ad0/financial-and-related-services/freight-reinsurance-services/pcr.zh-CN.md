---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.freight-reinsurance-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 海运货物专属成数再保险保障期间

## 1. 范围与适用性

本规则适用于再保险人从不同主体的直接货运保险人实际承接、且已对账的一个货物专属比例保障期间。生效的成数再保险合同须涵盖分出人已直接承保的普通海运在途货物申报。须有约定的报告期间、至少一项在该期间内实际纳入保障的合格申报，以及彼此匹配的有效保障与期间结算记录。已确认的结算可以记录报告损失为零。须记录纳入理赔跟进工作的截止日期。单凭合同清单、拟议安排或无实际风险纳入的期间，均不能证明该服务产出。

纽约保险监管机构对三井住友海上保险美国公司截至 2007 年 12 月 31 日的检查，在分出计划中列明海运货物强制成数再保险合同，并另行记载不利损失发展转分保合同。检查记录证实，监管机构审阅了有效合同及公司附表 F 所列再保险交易，并在计划层面提及风险转移支持证据。对三星火灾海上保险美国分支机构截至 2010 年 12 月 31 日的检查，将货物成数再保险与货物超赔保障及货物和船体混合保障分列。对同一分支机构截至 2005 年 12 月 31 日的早期检查审阅了原始货物再保险合同，并记录支持后续限额修订的补充协议无法取得。两个检查年度支持区分货物范围，并说明保留合同版本的必要性。单凭这些记录无法核实具体合同条目是否延续，也无法匹配申报层面的期间结算。

另一项独立证据是 46 F.2d 925 所载第五巡回上诉法院意见。该意见记载环球保险公司在诉状中主张，其从直接保险人标准海上保险公司按比例承接了货运保障，货物已实际运输并由基础预约保单承保。判决中所述付款来自该程序案件所引用的诉状。载于 46 F. Supp. 156 的后续联邦地区法院意见说明了对前案程序的理解。这些记录区分直接货运保险与比例再保险，个别付款仍缺少匹配交易凭证的核实。该历史争议与两家公司的监管检查是不同实例。

CPC 3.0 子类 71433 涵盖货物运输保险保单的再保险。本规则覆盖较窄的海运货物专属成数再保险。排除直接货运保险（71333）、船体、航空及其他运输再保险（71432）、固定财产（71434）、纯责任保障（71435）、非比例保障、无法分离的混合保障、转分保及货物运输或实体操作。已经承保的申报仅用于证明实际纳入保障的范围。直接承保、运输活动、修复和货物处置均不进入再保险人清单。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.freight-reinsurance-services |
| classification_refs | CPC 3.0 71433 货物运输再保险服务，范围较窄 |
| covered_products | 从直接海运货物保险人实际承接、涵盖已承保合格申报且已对账的一段有效货物专属成数再保险保障期间 |
| excluded_products | 直接保险、船体或其他运输风险、固定财产、责任、超赔、无法分离的混合保障、转分保及底层货物作业 |
| representative_product | 一个由直接保险人分出给再保险人、已有风险实际纳入保障且已完成对账的货物专属保障期间 |
| production_route | 确立合同并核实实际纳入保障的货物申报 → 管理保障及可归属理赔跟进 → 对约定期间进行对账和结算 |
| market_state | 实际承接的保障已履行约定期间并完成对账 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 提供已实际承接的海运货物专属成数再保险保障，并对所声明期间完成结算 |
| How much | 一个声明合同、分出人、分入再保险人和有记录暴露范围所对应的 1 个已对账保障期间 |
| How well | 核对生效条款、已确认的底层承保申报、实际纳入保障的风险和分出人确认的期间结算。记录核实的理赔状态及实物清单截止日期。 |
| How long or cycle | 声明期间起止、期间结算及理赔跟进截止日期。纳入可归属准备、已履行保障及结算工作，并识别单独建模的后续未了责任处理。 |
| reference_flow_link | reconciled_cargo_protection_interval |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已对账的海运货物专属成数再保险保障期间 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 分出人和不同主体的分入再保险人; 合同和修订版本; 原始货物保险保单类别; 纳入保障的申报范围; 生效期间和风险纳入保障的依据; 实际纳入风险证据; 服务方工作场址及期间; 理赔状态及截止日期; 匹配结算与分出人确认; 实物清单及供应商覆盖 |

采用原生参考单位 Item(s)，换算因子为 1。匹配的合同、分出人、分入再保险人和期间范围仅计一次。同一范围内的多项申报、更正、理赔案卷、会计分录或分期付款不增加计数。相同风险范围的期间不得重叠，比较模型结果前须明确保障差异。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_interval` | reconciled_cargo_protection_interval | 物品数量 | Item(s) | 依据 cp_interval_close 对每个符合条件的范围计一次。核实货物风险实际纳入保障及约定期间结算。报告损失为零时有状态记录即可符合损失状态条件。 |
| `measure_electricity` | setup_electricity, administration_electricity, close_electricity | 能量 | kWh | 按场址及期间采用实测或以实物量归属的用电。关联数据集要求时按 1 kWh 等于 3.6 MJ 换算。核对服务方及供应商边界。 |
| `measure_storage` | treaty_object_storage | 占用数据量与时间的乘积 | GB·h | 按相符的供应商覆盖范围，将实际占用的十进制 GB 数乘以范围内工作的经过小时数并求和。核实已包含的副本。仅凭容量或数据传输量无法量化存储。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 不同主体的直接保险人已承保合格海运货物，且各方订立了覆盖目标期间的货物专属成数再保险合同。 |
| starting_condition_role | 将底层直接货物保险及运输视为背景证据。纳入再保险人可归属的合同准备及接收申报处理。 |
| product_classification_scope | 向直接货运保险人提供的货物专属原始比例再保险保障，覆盖风险实际纳入保障、保障已履行且完成对账的一段期间 |
| recursive_input_rule | 使用同一合同范围及期间标识。范围内各项外购业务仅记录一次，并核对供应的实物交换。转分保作为独立产品，相关时予以披露。 |
| upstream_dataset_requirement | 核实服务角色、期间、地理和物理范围及单位。关联新增清单前，识别已经包含的设备、电力、存储、网络及设施。 |
| disclosure | 以引用说明有证据的生效条款、合格货物专属范围、期间及风险纳入覆盖、工作与结算日期、实际理赔状态、任何未了责任处理及资源覆盖缺口。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_attach` | treaty_attachment | 纳入分入方确立匹配合同版本、接收申报、核实底层保单范围及记录实际风险纳入保障的工作。区分其他合同组成、底层直接保单生产及后续向外转移的保障。 | `unsd-cpc3-71433`, `nydoi-mitsui-2007`, `nydfs-samsung-2005` |
| `sb_administer` | protection_administration | 纳入可归属的期间监测、更正及分入方处理合格分出人通知的实际工作。独立供应活动仅计入有证据证明为建模期间实施的份额。排除直接保险人理赔工作及货物作业。 | `nydfs-samsung-2010`, `fifth-circuit-universal-1931`, `ec-pef-2021` |
| `sb_close` | interval_close | 纳入风险实际纳入保障的申报对账、与分出人交换和有记录的结算，以及截至声明日期可单独归属的理赔跟进。区分报告损失为零和状态未知。另行记录之后或未完成的未了责任处理，并核对任何之后的清单修订。 | `nydoi-mitsui-2007`, `nydfs-samsung-2010`, `ec-pef-2021` |
| `sb_financial` | 所有过程 | 分出范围、保费、佣金、理赔、准备金、追偿和担保仅用于证明角色或事件，均不作为实物交换数量或分配单位。对再保险人实际使用的资源及所购服务建模。 | `nydoi-mitsui-2007`, `fifth-circuit-universal-1931`, `ec-pef-2021` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| treaty_attachment | 合同准备及货物申报纳入保障 | required | 自可归属准备开始，直至约定期间下的申报实际纳入保障 | 核实合同版本、合格原始保障及实际纳入 | 匹配的合同和已接受申报记录 |
| protection_administration | 保障期间管理及理赔跟进 | required | 覆盖已履行保障期间，理赔工作仅按实际发生纳入 | 管理货物专属合同范围，归集更正及实际跟进 | 期间与案件活动记录 |
| interval_close | 对账及分出人确认结算 | required | 直至有日期的期间结算，并注明理赔工作截止 | 对保障范围对账、记录理赔状态及结算期间 | reconciled_cargo_protection_interval |

对有记录且重要的可归属网络服务、托管算力、带服务场所、专业管理、按实际方式区分的出行、印刷、材料及处理分别建立原子交换。核实活动责任及各供应商的实物覆盖。区分分入方理赔管理及分出人的直接理赔服务。用记录支持活动未发生的结论。未计量的活动及未匹配供应商作为覆盖缺口保留。

### 过程：合同准备及货物申报纳入保障（`treaty_attachment`）

#### 输入

##### 产品流

###### 准备及申报纳入用电（`setup_electricity`）

纳入分入方为相应合同准备及申报工作使用的已确认低压电力。

- 选定流：低压电力
- 流属性/单位：能量 / kWh
- 数量规则：按实际供应场址及时段汇总实测或以实物量归属的用电量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_setup_power`
- 来源：`ec-pef-2021`

###### 托管货物申报处理（`hosted_declaration_processing`）

供应商单位和供应范围相匹配时，纳入为分入方另行供应的托管货物申报处理服务。

- 选定流：托管货物申报处理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按供应商相符单位对有证据的可归属处理事件计数。记录实际更正工作量，其不增加保障产出。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_hosted_declaration`
- 来源：`ec-pef-2021`

### 过程：保障期间管理及理赔跟进（`protection_administration`）

#### 输入

##### 产品流

###### 保障管理用电（`administration_electricity`）

纳入再保险人场址为合同实际工作及可单独归属的理赔跟进使用的已确认低压供电。

- 选定流：低压电力
- 流属性/单位：能量 / kWh
- 数量规则：汇总已核实的计量用电或以实物量归属的用电，并剔除设备、场所及供应商覆盖重复。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_admin_power`
- 来源：`ec-pef-2021`

###### 可归属的管理工作站（`administration_workstation`）

适用合同工作实际使用台式工作站，且关联设施或数字服务未覆盖其制造负荷时，纳入可归属的制造份额。

- 选定流：台式工作站
- 流属性/单位：物品数量 / Item(s)
- 数量规则：将设备台数乘以范围内活动小时数，再除以有证据且为正数的寿命期活动小时总数。单独记录运行用电。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_admin_workstation`
- 来源：`ec-pef-2021`

###### 合同对象存储（`treaty_object_storage`）

纳入建模申报及期间记录实际使用、且处于关联服务覆盖之外单独供应的托管对象存储。

- 选定流：托管对象存储服务
- 流属性/单位：占用数据量与时间的乘积 / GB·h
- 数量规则：按实际区域及期间汇总范围内相容的占用量与时间乘积，副本只计一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_treaty_storage`
- 来源：`ec-pef-2021`

### 过程：对账及分出人确认结算（`interval_close`）

#### 输入

##### 产品流

###### 对账及结算用电（`close_electricity`）

纳入范围内对账及向分出人交接所使用的已确认低压供电。

- 选定流：低压电力
- 流属性/单位：能量 / kWh
- 数量规则：汇总有证据的结算工作用电，剔除与先前阶段或关联服务重叠的数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_close_power`
- 来源：`ec-pef-2021`

###### 结算用纸（`close_paper`）

纳入服务方对账或交付实际使用且不属于另行供应印刷覆盖的未涂布办公用纸。

- 选定流：未涂布办公用纸
- 流属性/单位：质量 / kg
- 数量规则：汇总实测净质量，或根据有记录的张数、面积及实际克重换算。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_close_paper`
- 来源：`ec-pef-2021`

#### 输出

##### 产品流

###### 已对账的货物专属保障期间（`reconciled_cargo_protection_interval`）

实际完成的期间具备匹配的合格风险纳入、保障及分出人确认结算证据时，计一次。

- 选定流：已对账的海运货物专属成数再保险保障期间
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_interval_close`
- 来源：`nydoi-mitsui-2007`, `nydfs-samsung-2010`

##### 废物流

###### 弃置合同办公用纸（`discarded_treaty_paper`）

再保险人在建模工作期间实际弃置该类废纸并独立跟踪时，纳入此废物流。

- 选定流：废弃未涂布办公用纸
- 流属性/单位：质量 / kg
- 数量规则：汇总称量或有溯源的归属质量，并识别实际接收处理边界。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_close_paper_waste`
- 来源：`ec-pef-2021`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_cargo_only` | 实际纳入风险及已履行保障 | 将有记录的专项准备、申报处理、合同管理、相关变更和结算工作归属至实际期间。分配共用资源前，按活动细分不同险种、合同、直接承保、其他期间的理赔工作及转分保。 | `nydoi-mitsui-2007`, `nydfs-samsung-2010`, `ec-pef-2021` |
| `alloc_physical` | 共用数字或办公资源 | 采用实测电量、设备时长、实际工作空间占用或数据占用量与时间乘积的有证据因果份额，对相容实物总量分配。对所选期间及其他用途核对份额总和。成数分保份额、分出价值、保费及赔款不能计量资源使用。 | `ec-pef-2021` |
| `alloc_claim_followup` | 理赔跟进及未了责任处理 | 将再保险人实际工作归入风险已纳入的申报及保障期间。明确证据截止、识别另报的后续工作，避免之后的期间重复计入。报告损失为零或未发生理赔活动须有实际状态记录。 | `fifth-circuit-universal-1931`, `ec-pef-2021` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_setup_power | treaty_attachment | setup_electricity | 电表及活动台账 | 场址、供电接口、计量边界、时段、千瓦时及适用活动 | 将实际读数或实测设备用量与合同及申报工作匹配，并核对计量范围重叠。 | kWh | 每个适用时段 | 实际准备及申报工作 | 分入方实际准备场址 | 每参考流 | 电表或设备记录及有日期的任务覆盖 |
| cp_hosted_declaration | treaty_attachment | hosted_declaration_processing | 供应商处理台账 | 合同标识、事件标识、供应商单位、日期、区域及所含功能 | 匹配案件关联的事件数量与供应商用量，区分重复或捆绑处理。 | Item(s) | 每个适用事件 | 实际范围内申报处理 | 实际供应区域或场址 | 每参考流 | 经确认的用量元数据及供应边界 |
| cp_admin_power | protection_administration | administration_electricity | 电表及管理记录 | 场址、时段、计量边界、供电接口、千瓦时、工作份额及已含供应范围 | 将可归属的合同管理及理赔活动与实测电表或相符设备记录核对，并核对合计。 | kWh | 每个实测时段 | 实际保障期间管理及可归属跟进 | 分入方实际工作场址 | 每参考流 | 电表覆盖及经核对的活动数量 |
| cp_admin_workstation | protection_administration | administration_workstation | 资产及使用登记 | 设备标识、配置、符合条件的工作小时、寿命期活动小时及所含组成 | 核实实际资产并用相容记录小时确定份额。 | Item(s) | 每台已使用设备 | 分配至保障范围的实际工作 | 实际设备场址 | 每参考流 | 资产、工作量及寿命证据 |
| cp_treaty_storage | protection_administration | treaty_object_storage | 供应商占用量记录 | 范围标识、区域、层级、占用 GB、时段、副本及既有服务覆盖 | 将实测占用量与时间乘积与实际供应范围匹配，并剔除供应商已纳入副本的重复计量。 | GB·h | 每个占用量计量时段 | 实际范围内存储直至结算及声明的截止 | 实际托管区域 | 每参考流 | 供应商日志及有记录的副本边界 |
| cp_close_power | interval_close | close_electricity | 电表及结算活动台账 | 场址、供电接口、时段、千瓦时及符合条件的结算活动 | 将实测或以实物量归属的读数与对账及交接匹配，并剔除重叠。 | kWh | 每个纳入的计量时段 | 实际结算及证据交接 | 实际结算场址 | 每参考流 | 电表及有日期的活动记录 |
| cp_close_paper | interval_close | close_paper | 材料使用记录 | 实际品级、质量或数量、单张面积、克重及印刷覆盖 | 对用纸称量，或根据已核实的库存及印刷记录换算使用质量，并核对关联外部印刷服务。 | kg | 每批材料使用或核对期间 | 实际准备及交付 | 实际印刷或使用场址 | 每参考流 | 实测用量或品级及数量记录 |
| cp_close_paper_waste | interval_close | discarded_treaty_paper | 处置记录 | 纸张品级、质量、日期、符合条件份额、接收人及处理 | 将移交和实测数量与接收处理匹配，并与供应的收集服务核对。 | kg | 每次有证据的废弃物移交 | 实际范围内处置直至结算 | 实际产生及接收场址 | 每参考流 | 路径和质量实测证据 |
| cp_interval_close | interval_close | reconciled_cargo_protection_interval | 合同版本、申报及结算记录 | 范围标识、分出人、分入再保险人、合同修订、日期、原始承保申报证据、实际纳入保障、理赔状态与截止及分出人确认 | 将合同版本、已履行保障和实际纳入保障的申报与相匹配的结算核对。仅保留符合访问权限的证据引用，不复述底层敏感记录或财务条款。 | Item(s) | 每个符合条件的已结算期间一次 | 生效期间及可归属工作直至核实结算及已声明理赔截止 | 服务方实际场址及向分出人交接 | 每参考流 | 匹配的生效合同、接受及风险纳入记录、理赔状态及确认的结算 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- |
| `calc_interval_count` | reconciled_cargo_protection_interval | 在匹配风险纳入、保障已履行且结算已获确认后，对每个独立且不重叠的范围计一次。有记录的无报告损失期间可纳入。空白或未经验证的风险台账不符合计数条件。 | cp_interval_close 及匹配的对账证据 | 以 Item(s) 表示的已完成保障期间数 | `nydoi-mitsui-2007`, `nydfs-samsung-2010` |
| `calc_physical_share` | 共用重要交换 | 将符合条件的共用数量乘以有记录的可归属物理驱动量，再除以相容且为正的总驱动量。核对份额及各分配数量与实测源总量。 | 匹配的资源总量和符合条件的使用台账 | 以原交换单位表示的归属数量 | `ec-pef-2021` |
| `calc_reference_inventory` | 所有清单行 | 对相容可归属数量去重后求和，并除以经核实且为正的已对账保障期间数。一个符合条件的期间分母为 1 Item(s)。保留交换分子单位，缺少分母证据时不报告每期结果。 | 经核对的实物量及经核实的完成期间数 | 每参考流的交换数量 | `ec-pef-2021` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_roles | 再保险和已保险货物边界 | 核实直接保险人、不同主体的分入再保险人及货物专属成数合同版本。区分其他险种和转分保。 | 角色登记及经验证的合同引用 |
| dq_attachment | 已纳入保障期间 | 核实直接保单、实际已接受申报、有记录的相关持续保障及不重叠的已完成报告期间。 | 相匹配的合同、申报台账及时间记录 |
| dq_close | 结算与理赔覆盖 | 记录结算日期、确认、实际理赔状态和建模截止。区分报告损失为零、实际跟进、未完成工作和证据未知。 | 有日期且匹配的结算及案件状态关联 |
| dq_resources | 实物清单与披露 | 使用实际场址、相容单位及经核对的供应范围。报告未解决覆盖，生命周期证据包不纳入可识别的货物、运输或个别理赔细节。 | 电表、设备、供应商及获准证据记录 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `val_scope` | 适用产品 | 要求不同主体的直接保险人已经承保海运货物，并提供货物专属比例再保险。核实独立合同范围，将船体、责任、混合保障、非比例保障、原始直接保险及转分保纳入各自边界。 | `unsd-cpc3-71433`, `nydoi-mitsui-2007`, `nydfs-samsung-2010` |
| `val_close` | 参考单位证据 | 要求声明期间的合同版本、实际风险纳入、已履行保障及分出人确认结算相互匹配。区分有记录的无报告损失状态与理赔记录缺失。单凭登记条目或付款记录不能证明结算。 | `nydoi-mitsui-2007`, `nydfs-samsung-2010`, `nydfs-samsung-2005` |
| `val_claims` | 理赔跟进 | 所含跟进须有记录的责任、工作和截止日期。历史诉状仅作为角色及主张的理赔事件的背景证据。清单须有实际服务证据。 | `fifth-circuit-universal-1931`, `district-etna-1942` |
| `val_inventory` | 单位及覆盖 | 要求数量有限且非负、单位相容、已对账数量为正且资源不重复。重要服务身份、数量或供应商覆盖未解决时不得声称清单完整。财务字段只用于追溯。 | `ec-pef-2021` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一个已对账的海运货物专属成数再保险保障期间的生命周期清单 |
| downstream_use | 在原始承保范围、时长及实际清单相符时，对分入方服务建模 |
| allowed_use | 核对时长、声明的风险覆盖、理赔跟进边界及资源后，比较范围相近的已对账期间 |
| excluded_use | 保险定价、法律或财务建议、运输或货物足迹、船体或直接货运保险、转分保及理赔结果估计 |
| required_metadata | 参考流限定信息、合同与结算来源、无可识别货物信息的承保范围、日期、工作与场址、供应商边界及实测数量 |
| required_quality_disclosure | 理赔状态及截止日期、未了责任处理、覆盖及不确定性、分配与供应范围重叠、未解决的交换 |
| update_trigger | 保障范围、合同版本、期间、风险纳入、结算、理赔截止、供应商覆盖或重要清单证据发生变更 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-71433 | official_guidance | [联合国统计司 CPC 3.0 释义，2025 年 6 月 30 日，第 388 页及子类 71333](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=388) | 识别货运再保险及相邻运输、财产及责任类别，并区分直接货运保险。 |
| nydoi-mitsui-2007 | official_guidance | [纽约保险监管机构关于三井住友海上保险美国公司截至 2007 年 12 月 31 日的检查，第 2.C 节，印刷第 10—12 页，PDF 第 12—14 页](https://www.dfs.ny.gov/system/files/documents/2022/01/20362f07.pdf#page=13) | 记录已分出的海运货物强制成数再保险、独立的转分保及对生效合同、附表 F 和计划层面风险转移支持的审查。 |
| nydfs-samsung-2010 | official_guidance | [纽约金融服务局对三星火灾海上保险美国分支机构截至 2010 年 12 月 31 日的检查，第 2.C 节，印刷第 7—8 页，PDF 第 9—10 页](https://www.dfs.ny.gov/system/files/documents/2022/01/38300f10.pdf#page=9) | 区分货物成数与货物超赔及货物船体混合保障，并记录对生效分出合同及申报交易的审查。 |
| nydfs-samsung-2005 | official_guidance | [纽约保险监管机构对三星火灾海上保险美国分支机构截至 2005 年 12 月 31 日的检查，第 2.C 节，印刷第 7—8 页，PDF 第 9—10 页](https://www.dfs.ny.gov/system/files/documents/2022/01/38300f05.pdf#page=10) | 记录分出计划中的原始货物合同及检查中发现后续修订无法取得。 |
| fifth-circuit-universal-1931 | literature | [第五巡回上诉法院意见，46 F.2d 925，第 925—927 页和第 6—11 段](https://openjurist.org/46/f2d/925/universal-ins-v-old-time-molasses-co) | 记载诉状所述直接保险人与再保险人角色、比例货物保障及主张的付款。上诉裁判处理程序问题。 |
| district-etna-1942 | literature | [联邦地区法院意见，46 F. Supp. 156，第 158 页](https://hallapproved.com/pa/cases/federal/district/1942/8872516/) | 印证对前案的历史程序理解，未提供独立付款凭证。 |
| ec-pef-2021 | method_factor | [欧盟委员会建议 (EU) 2021/2279，附件一第 3 和第 4 节](https://eur-lex.europa.eu/eli/reco/2021/2279/oj) | 支持参考单位、边界、资源清单和实物分配。未提供合同专属实物数量。 |
