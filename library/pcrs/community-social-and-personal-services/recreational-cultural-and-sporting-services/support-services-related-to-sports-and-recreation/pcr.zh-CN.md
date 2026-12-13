---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.support-services-related-to-sports-and-recreation
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 道路跑赛事受托无源 RFID 计时服务

## 1. 范围与适用性

适用于独立计时方受托为道路跑赛事运行采用一次性号码布标签的无源超高频射频识别（UHF RFID）计时。主办方界定赛事、赛道或起跑批次、计时点覆盖、计时口径及成绩包。服务方布设、运行计时线，交付已对账且声明未结异常的成绩。CPC 96620 明列计时员服务。该类的其他支持服务及单独体育器材租赁在本边界外。

Huber Timing 公布的受托无源标签计时服务包含号码布编码、读写器及地垫或侧置天线。该运营方发布的 2025 年 MLK Dream Run 成绩按 5、10、15 公里分列，并有芯片计时与发令计时字段。公开成绩佐证真实赛事交付内容的形式，未载有主办方签字验收、赛事资源用量或实际设备清单。上述证据须由研究对象的订单、移交及验收记录提供。（huber-timing-service、huber-event-results、unsd-road-timing）

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.support-services-related-to-sports-and-recreation |
| classification_refs | CPC 3.0 `96620` 体育和娱乐相关支持服务（范围较窄）。 |
| covered_products | 独立受托使用一次性无源 UHF 号码布计时，并交付获验收的道路跑赛事核对成绩。赛事可公开或非公开。 |
| excluded_products | 单独器材出租、单独赛道认证、独立裁判、参赛、赛事推广与组织、非公路或非跑步赛事，以及以可复用或有源标签为主的计时路线。 |
| representative_product | 一个主办方委托的道路跑无源标签计时包，含指定计时线及核对后的分组成绩。 |
| production_route | 编码一次性标签并匹配名册；布设和验证读写器、地垫及天线站点；采集读数；处理异常；移交及结清成绩。 |
| market_state | 合同电子赛事成绩首次实际移交并获主办方或其授权收件方验收。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一次界定的道路跑赛事受托计时服务，以已验收且完成对账的成绩包代表。 |
| How much | 一件已完成服务包。同一获验收范围的多个距离、起跑批次、分段点、参赛者、计时字段和修订版不增加件数。 |
| How well | 满足订单约定的计时覆盖、起跑或时间口径、分组、异常处理、产出格式及验收条件。记录实际交付覆盖及经许可的部分或未决状态。采用约定精度和验证证据。 |
| How long or cycle | 从该委托的专属准备到首次实际交付和有据验收两者均发生，必要撤装及实返即使晚于关口关闭也关联其原委托。纳入归属的架设、作业、纠正、备勤及收尾。 |
| reference_flow_link | `accepted_race_results` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收并对账的道路跑赛事电子计时服务 |
| 参考流属性 | 件数（01846770-4cfe-4a25-8ad9-919d8d378345） |
| 参考单位组 | 件数单位组（5beb6eed-33a9-47b8-9ede-1dfe8f679159） |
| 参考单位 | 件 |
| 必需限定信息 | 赛事与订单标识及主办方; 地点日期及声明的距离或起跑批次; 计时点布局和实际覆盖; 应答标签路线及读写器或冗余配置; 发令、芯片或分段口径及核实的成绩格式; 名册异常对账及合同硬性验收条件; 版本和首次实际移交与验收日期; 计量活动期间及供应商边界。 |

同一赛事另行委托的成绩包只有具有独立订单产出、互不重叠的可核对成绩范围及独立的首次实际移交和验收时才另计一件。试运行、临时榜单、公众成绩页、发票、原始计时文件或后续修订单独均不足。经接受的偏差须保留订单及签核变更，证明所约定交付范围已履行。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_timing_items | 获验收的计时服务包 | 件数 | 件 | 每个合格已结清产出计一件。标签读数、人数、完赛人数及经过秒数分开观测。 |
| m_tokens | 号码布、标签、资产与废物 | 按交换分列件数或质量 | 件或 kg | 实记发放及报废存货，分开平衡未用退回件。需要换算时实测已识别品项或批次的每件质量。以资产整件数和使用寿命计算归属件当量。 |
| m_electricity | 准备、计时及交付的电力供应 | 能量 | kWh | 匹配物理仪表、充电器输入，或实测负载与工况时长。能量平衡区分可充电电池内部放电与实测充电。仅换算需要时用 1 kWh = 3.6 MJ。 |
| m_movement | 货运、经过时间与托管作业量 | 运输功、时间或实测归属服务量 | t·km、s 或供应商有据单位 | 吨公里仅用于匹配的质量距离数据集；记录车程及公里数含实返，且分开归属非货运出行。读写器时间、赛事经历时间及供应商用量指标各自独立。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已明确赛事的计时订单及赛道、计时点、名册输入，并声明无源 UHF 路线和验收成绩包。 |
| starting_condition_role | 外部赛事安排和参赛提供背景。专用于计时的安排、运输、数据及资源按任务开始并纳入。 |
| product_classification_scope | 受外部委托的计时员作业，属于 CPC 96620 的较窄活动。 |
| recursive_input_rule | 按测定覆盖关联实际供电、标签及号码布产品、计时资产寿命负荷、可归属运输、托管计算和下游处理，各计一次。 |
| upstream_dataset_requirement | 匹配实际标签结构、号码布类型、相关电极或电池及装置身份、能源技术及地点、车辆载荷、托管边界与回收去向。 |
| disclosure | 披露订单和赛事期间、计时点及冗余构成、能源和资产边界、存货平衡、盲点和不确定性，以及保护隐私的异常汇总与验收范围。 |

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| b_timing_package | 计时组织及合同成绩范围 | 纳入布设策划、接收及匹配名册、标签准备、设备运输、架设与时钟和计时线试验、读码、约定冗余、成绩对账、移交及收尾。须同时证明合格成绩包已实际首次移交及获主办方验收，才计一次服务。在此之前结转可归属作业。 | unsd-road-timing; huber-timing-service; huber-timing-faq |
| b_neighboring_services | 毗邻赛事计时作业 | 区分赛道认证、普通报名、赛事推广与运营、场馆访问、纯体育器材租赁、独立规则裁判、参赛者交通或跑步，以及赛事通用摄像。仅在实际用于所委托计时或为其备勤时，纳入终点备份影像等计时支持任务。后续独立归档、媒体与持续公共托管分列。 | unsd-road-timing; huber-timing-service |
| b_coverage | 公用设施、租用资产和采购服务 | 即使以租赁取得计时装备，亦纳入其可归属实物寿命份额及实耗能源。使用采购方或云服务清单时，先核实实际覆盖的边界，仅补未覆盖交换。也可用完整互不重叠的组件记录替换套餐。运输、存储和末端处理按实有路径各计一次。 | chronotrack-timing-hardware; huber-timing-service |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare_timing | 准备标签及匹配关系 | required | 该委托赛事的名册、编码标签及计时准备。 | foreground_production | 每获验收成绩包可归属的准备交换。 |
| operate_timing_lines | 布设及运行计时站 | required | 合同计时读数及支持，含撤装和事件恢复。 | foreground_production | 每获验收成绩包可归属的现场交换。 |
| reconcile_deliver_results | 核对及移交成绩 | required | 核实范围及计时口径、处理异常，证实移交与验收。 | foreground_production | `accepted_race_results` |

一张卡对应一个实际交换产品或废物。示例号码布、嵌体投入对应可拆分的物料表及组装。如仅购入一体号码布，则用一个匹配的一体式标签号码布投入替代两卡，除非能完整拆分。不能凭发放推定处置。其他实有渠道或组件材料按类型、来源、单位、去向及数据集覆盖记录互不重叠的交换。

### 过程：准备标签及匹配关系（`prepare_timing`）

#### 输入

##### 产品流

###### 无嵌体纸质赛事号码布（`timing_bib_paper`）

号码布单独供应时计已核的纸质基材印制成品。归集试印、废品和实发件。记录未用可再用退库，已按完整一体件计的号码布不再叠加。实际为合成片材时采用其有据的独立品项。

- 选定流：无嵌体纸质赛事号码布
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_timing_bib_paper`
- 来源：huber-timing-service

###### 一次性无源 UHF RFID 嵌体（`timing_uhf_inlay`）

依据匹配订单及领用计实际耗用嵌体，含编码不良或替换件。该路线的无源嵌体由读写器场供能，不配置单独标签电池。供应商物料不能拆开带标签成品时，执行上节一体成品规则。

- 选定流：一次性无源 UHF RFID 嵌体
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_timing_uhf_inlay`
- 来源：huber-timing-service; huber-timing-faq

###### 计时准备工作区购入电网电力（`timing_prep_grid`）

记录印制编码、名册数据处理及准备工位当地用电量。充电设备用电若归入外场供电台账则在该台账记录。印制外包产品已覆盖该用电时，在本电表分配中剔除该用电。

- 选定流：计时准备工作区购入电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_timing_prep_grid`
- 来源：huber-timing-service

### 过程：布设及运行计时站（`operate_timing_lines`）

#### 输入

##### 产品流

###### 道路跑计时线购入电网电力（`timing_site_grid`）

在实际电网地点记录归属的交流供电或实测充电，包含主备读写器、同步、网络、启用的摄像、测试及关机。记录电池期初期末荷电状态，并把充电追溯至任务。不把电池放电叠加到同一供电。

- 选定流：道路跑计时线购入电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_timing_site_grid`
- 来源：huber-timing-service; chronotrack-timing-hardware

###### 可复用无源 UHF 赛事计时控制器（`timing_reader`）

分配实有读写器或控制器序列的归属寿命份额，包括实际留作备份的容量。记录机箱内硬件和内含的电池或天线模块，避免重复分摊。同一口径的清单与实测质量匹配时才换算为 kg。

- 选定流：可复用无源 UHF 赛事计时控制器
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_timing_reader`
- 来源：huber-timing-service; chronotrack-timing-hardware

###### 可复用 UHF 计时天线（`timing_antenna`）

按匹配资产类型单列独立侧置或地面天线，不重复计算读写器内含或一体天线地垫。型号对应不同清单时分列。

- 选定流：可复用 UHF 计时天线
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_timing_antenna`
- 来源：huber-timing-service; chronotrack-timing-hardware

###### 不含天线的可复用道路跑计时垫（`timing_mat`）

记录实际部署或备勤的防护垫或坡板。天线与垫一体且清单无法拆分时，以匹配一体模块替代相关两项投入。线缆或支架遗漏具实质性时按独立组件记录。

- 选定流：不含天线的可复用道路跑计时垫
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_timing_mat`
- 来源：huber-timing-service; chronotrack-timing-hardware

###### 可复用计时装置锂离子充电电池组（`timing_rechargeable_battery`）

独立归属电池组仅在实为锂离子时用此项。按容量吞吐量或其他有据磨耗驱动量记录寿命使用，包括备件备勤及末端状态。实际另有其他化学体系时分列。

- 选定流：可复用计时装置锂离子充电电池组
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_timing_rechargeable_battery`
- 来源：chronotrack-timing-hardware

###### 计时设备轻型货车公路货运（`timing_deploy_transport`）

采购匹配货运时，按实有去程、点间及载货返程和逐段运输质量核算，并核对承运数据集的空载调位。自有车辆或采用不同计量口径时，以实际燃料或采购电、相关车辆负荷及核实直接排放，或适用车公里服务替换吨公里核算。技术人员实际出行独立归属且只计一次。

- 选定流：计时设备轻型货车公路货运
- 流属性/单位：运输功 / t·km
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_timing_deploy_transport`
- 来源：huber-timing-service; chronotrack-timing-hardware

#### 输出

##### 废物流

###### 含无源 RFID 嵌体的废弃赛事号码布（`timing_waste_bib`）

按实有路线及来源记录有据的号码布与标签组合废物。基材与实际拆出的嵌体进入不同路线时，按实测质量分列以替代组合流。区分未用退库与发放后的下游处置情景，不擅归参赛者废弃物或假定回收率。

- 选定流：含无源 RFID 嵌体的废弃赛事号码布
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_timing_waste_bib`
- 来源：huber-timing-service; huber-timing-faq

###### 废弃无源 UHF RFID 嵌体（`timing_waste_tags`）

独立报废嵌体及实际拆收的独立嵌体按有据去向处理。仍在废弃一体号码布质量内的嵌体不再记。实际有分别发生且相关的废电池、电子设备或包装时按观测类别另记录。

- 选定流：废弃无源 UHF RFID 嵌体
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_timing_waste_tags`
- 来源：huber-timing-service; chronotrack-timing-hardware

### 过程：核对及移交成绩（`reconcile_deliver_results`）

#### 输入

##### 产品流

###### 计时成绩对账工作区购入电网电力（`timing_results_grid`）

采集处理、时间戳对账、异常复核、导出和原始交付或安全核查的本地实测分属量，直至实际移交与验收两者较晚者。区分赛事现场读写器及云服务内含用电。

- 选定流：计时成绩对账工作区购入电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_timing_results_grid`
- 来源：huber-timing-service; huber-timing-faq; huber-event-results

###### 托管电子计时成绩服务（`timing_hosting`）

当供应方凭证及数据集均明确以 GB 计传输数据时采用核实的托管传输服务，披露协议及服务时段。计算、存储和传输各自不同，有实质时按供应商核实的计算小时或 GB 日另列。仅计到两项交付关口均满足的分属成绩支持。套餐内含已关联实物服务时，仅补未覆盖组成，不重复其投入。

- 选定流：托管计时成绩数据传输
- 流属性/单位：数据量 / GB
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_timing_hosting`
- 来源：huber-timing-service; huber-event-results

#### 输出

##### 产品流

###### 已验收并对账的道路跑赛事电子计时服务（`accepted_race_results`）

记录合同赛事成绩包一件，须同时证明首次实际移交及主办方验收。保留不识别个体的赛事汇总标签、版本和验收凭证、约定异常及实际交付成绩版本，不向环境数据集复制个人名册资料。

- 选定流：已验收并对账的道路跑赛事电子计时服务
- 流属性/单位：件数 / 件
- 数量规则：1 件
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_accepted_race_results`
- 来源：unsd-road-timing; huber-timing-service; huber-timing-faq; huber-event-results

## 7. 分配与共产品处理

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| a_direct | 单一赛事或多客户准备、场址用电和数据处理 | 优先按订单、存货、分计回路及设备日志直接归属。按可归属设备状态时段、通道任务或实测负载划分共用主备设备，互斥份额覆盖所有受益者的架设和备勤。名册处理共用池按实测处理工作量或经过核实的有据因果代理分配。未证明实物关系时，不按完赛人数或收费分配。 | huber-timing-service; huber-timing-faq; chronotrack-timing-hardware |
| a_life | 留用设备与备用容量的全部使用者 | 每项资产以已核全负荷乘以本订单实测使用量或专属备勤容量时间占同基准完整寿命的份额。分母含非赛事用途及多个赛季，明确保留未来余量，跨使用者和期间累计份额在退役时对账为一，并量化不确定性。制造、替换和末端处理按实际覆盖分派。采用匹配的供应数据或完整组件重建，覆盖互不重叠。 | huber-timing-service; chronotrack-timing-hardware |
| a_failure | 延期、失败订单、重试和版本变更 | 按因果把无效读数、重试、备用线工作及替换归到同一获验收订单。若产出组声称代表正常受托履行，将永久终止服务负荷按有据因果关系一次归入确实可比的已履行订单组。否则保留清楚可见的未分配失败，并披露已验收结果的遗漏。延期及待定订单为在制直至退出，仍有实耗。另售后续更正或独立保留在原已验收关口外，但其实质替换仍未合格的成绩包时归原订单。 | huber-timing-service; huber-timing-faq; huber-event-results |
| a_travel_supplier | 出行及采购计时支持组件 | 专属部署将人员及装备移动各关联一次。共用路线记录实有逐段行程、已占车位或核实载荷与距离，计其返空归属份额。主办方运输兼服务其他赛事功能时按实测用途划分。采用适用套餐并补未覆盖作业，或按互斥实物组件完整重建。费用或收据本身不能建立实物覆盖。 | huber-timing-service; chronotrack-timing-hardware |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_timing_bib_paper | prepare_timing | timing_bib_paper | 可追溯订单或供应商记录 | 订单、存货批次、期初期末件数、原单、发放及废品、退回、纸张品级、需要时抽样实测质量 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_timing_uhf_inlay | prepare_timing | timing_uhf_inlay | 可追溯订单或供应商记录 | 嵌体供应商品项及批次、收货与存货、配发标签、无法使用件或废品、替换状态、退库 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_timing_prep_grid | prepare_timing | timing_prep_grid | 时段电表或匹配设备状态 | 仪表或实测设备功率、工况时段与日期、电网地点、其他用途、充电台账、供应品覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kWh | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_timing_site_grid | operate_timing_lines | timing_site_grid | 时段电表或匹配设备状态 | 计时点及资产标识、架设/作业/待机时段、表计与充电读数、期初期末电量、供应方与电网标识 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kWh | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_timing_reader | operate_timing_lines | timing_reader | 可追溯订单或供应商记录 | 序列号、机型、已知装配范围、数量、布设或备勤小时、维修退役、全部已发生及预测使用 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_timing_antenna | operate_timing_lines | timing_antenna | 可追溯订单或供应商记录 | 天线类型、资产标识、计时点、备勤时间、内含范围和全用户寿命 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_timing_mat | operate_timing_lines | timing_mat | 可追溯订单或供应商记录 | 模块型号、资产及发运退回数量、内含或独立天线和线缆边界、全用途寿命与部署 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_timing_rechargeable_battery | operate_timing_lines | timing_rechargeable_battery | 可追溯订单或供应商记录 | 电池组化学体系、序列号、额定容量与实耗、期初期末电量、更换、末端以及设备清单覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_timing_deploy_transport | operate_timing_lines | timing_deploy_transport | 可追溯订单或供应商记录 | 分段货单、路线/距离、实际货重和其他载荷、载货或空车返程、分离的人员或燃料记录、覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | t·km | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_timing_waste_bib | operate_timing_lines | timing_waste_bib | 可追溯订单或供应商记录 | 收集称量、完好或分流状态、来源及成分、存货去向、接收方及实际处理边界 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_timing_waste_tags | operate_timing_lines | timing_waste_tags | 可追溯订单或供应商记录 | 分选净质量或实测件质换算、类型、移交单、实际接收方及处理覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_timing_results_grid | reconcile_deliver_results | timing_results_grid | 时段电表或匹配设备状态 | 工作区场址及起止时刻、仪表或实测负载、活动及计算工作区份额、云服务覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kWh | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_timing_hosting | reconcile_deliver_results | timing_hosting | 可追溯订单或供应商记录 | 供应方、存储/传输/日志窗口、字节及 GB 换算、数据地点、合同及内含公用投入和保留边界 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | GB | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_accepted_race_results | reconcile_deliver_results | accepted_race_results | 可追溯订单或供应商记录 | 订单、赛事、成绩版本及符合性、剔除汇总、首次实际接收时刻及主办方验收时刻、偏差和授权 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_close | 获验收的计时成绩包 | 对已对账订单，以合格成绩包首次移交及有据验收较晚者计首次闭合。保留版本及验收登记。该订单导致的拆装及车辆实返即使其台账晚于该关口关闭，也纳入实物归属；台账仅关联一次，披露最终截止及剩余估算。期初未结活动加本期新发生，减期末仍未结量，结转到最终获验收组或失败组各一次。 | 订单与版本、cp_accepted_race_results、未结活动台账、合格关口凭证及匹配收尾和布设记录 | 每个合格产出一件参考流及已结清活动台账 | unsd-road-timing; huber-timing-service; huber-event-results |
| c_time | 原始读数及交付成绩覆盖 | 匹配唯一已指派标签或参赛者组及必需计时点。统一到已核时钟、时区及起跑批次。芯片经过时间是经验证终点戳减该参赛者经验证过起点戳。发令经过时间是经验证终点戳减所属批次发令戳。按有据的同次通过折叠重复、主备读取，保留真实圈次及分段。对重新指派、起终点缺失及状态标志核对授权处理凭证。缺计时点保留标记，不补造时间。 | 名册匹配历史、带时间戳计时点与批次数据、时钟及边缘日志、批准的备份证据及赛事状态 | 按分组与状态分列不同计时基准及非识别异常计数 | huber-timing-service; huber-timing-faq; huber-event-results |
| c_inventory | 号码布与嵌体及其材料去向 | 将期初存货加收货与期末存货、实发件、独立不良与实际报废存货平衡。件质换算采用匹配实测净质量，废物采用实称分类净重或有据去向类别份额。替换号码布避免重复出库，核对退回未用和使用后受损品分开。 | cp_timing_bib_paper、cp_timing_uhf_inlay、cp_timing_waste_bib、cp_timing_waste_tags、存货及处置台账 | 按有据处置去向闭合件数及质量 | huber-timing-service; huber-timing-faq; chronotrack-timing-hardware |
| c_energy | 准备、场址和成绩处理能源 | 可分离服务的仪表采用匹配时段差值。未分表支路用各观测工况实测功率乘有记录的小时数，汇总各状态能量且不与上级表重叠。跨期对账充电及储能变化。若配置现场发电机替代电网，分别记实测燃料投入及实际适用直接排放，发电量作为内部活动计量。 | cp_timing_prep_grid、cp_timing_site_grid、cp_timing_results_grid、充电和功率记录、实有燃料供应与排放证据 | 按载体和覆盖范围计实物能量 | huber-timing-service; chronotrack-timing-hardware |
| c_normalize | 全部可归属清单交换 | 直接归属、分摊及消除重叠后，每项交换的闭合组总量仅除一次同组符合条件的获验收成绩包件数。单个获验收订单采用本身归属总量，并披露适用的一致失败池。未核实为正的合格件数时不产生每成绩包数值。 | 已闭合交换总量、已验收成绩包件数、分配与边界记录 | 每参考流的归属交换 | unsd-road-timing; huber-timing-service; huber-event-results |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_trace_order | 订单交付与隐私 | 追溯约定计时技术要求、获批变更、首次实际移交、对声明覆盖及异常状态的主办方独立验收。环境数据包仅提供不识别个体的计数。 | 订单、收件、签批或验收日志、内部异常汇总 |
| q_clock | 计时证据及独立备用 | 逐必需点或起跑批次核对主备时间戳、时间原点及参考时钟同步，量化重要盲点。不暗示供应商对所研究赛事有保证值。 | 匹配日志摘录或汇总核验、配置和校验凭证 |
| q_actual | 计量、部署及下游路线 | 保留地点对应实测或可辩护实测替代，且覆盖同期和同技术。披露未定路线、推定份额与敏感性。公开设备质量、运行时长或赛事人数总值均不作默认资源系数。 | 合同、称量、磨耗时长与充电日志及核对、处理凭据或披露情景 |

## 9. 校验规则

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| v_count | 参考流及范围 | 核查唯一产出、合同范围与两个关口凭据。芯片和发令时长、重复读码、取消或未完成订单、公众发布和后续修正与产出计数分离。不能用供应商案例推断验收。分计时各留获验收范围的独立归属凭据。 | unsd-road-timing; huber-timing-faq; huber-event-results |
| v_balance | 活动、实物供应与分配 | 核查期初期末库存及电量、原服务组闭合和分配驱动量总覆盖。核查资产寿命用量、实际电能和充电匹配、出行、处置匹配及供应方重叠。比较前标明未核实项。 | huber-timing-service; chronotrack-timing-hardware |
| v_compare | 可比性与所披露限制 | 仅比较赛事及负荷条件、计时点、冗余、交付内容、质量和边界实质相容的成绩包。赛事差异实质时应分层，不作无据平均。报告缺失匹配流身份及活动记录，保持实际技术和能耗的研究特异性。 | unsd-road-timing; huber-timing-service; huber-timing-faq; huber-event-results; chronotrack-timing-hardware |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 道路跑电子计时受托服务形成获验收成绩的候选单元过程。 |
| downstream_use | 将一份合格成绩包作为已购支持服务关联至匹配的主办方赛事模型。 |
| required_metadata | 订单覆盖、场址及回路、计时规格及实际设备布设、获验收版本和两个闭合记录、存货和赛事期清单及分配与不确定性。 |
| required_quality_disclosure | 实际或模型化技术及电力、处理与供应边界、偏差和正数计数、无绑定数据身份及比较限制。 |
| allowed_use | 界定的受托一次性无源 UHF 道路跑计时及主办方获验收的核对成绩。 |
| excluded_use | 单独公众成绩榜、器材租赁、通用赛事组织、裁判、参与和独立持续托管。 |
| update_trigger | 主计时标签路线不同、计时及范围和产出关口变化、装备、能源、出行或托管服务的实质变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-road-timing | official_guidance | [联合国统计司，CPC 3.0 解释性说明，PDF 第529页，子类96620](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 明列计时员并区别体育器材租赁。本文只覆盖道路跑无源 UHF 成绩子集。 |
| huber-timing-service | literature | [Huber Timing，Services We Provide 及 Our Timing System](https://www.hubertiming.com/race/services) | 计时方提供的无源标签准备、计时线设备、备用和即时上传。未推定实际客户验收、赛事量或寿命。 |
| huber-timing-faq | extension_guidance | [Huber Timing，参赛者问答，成绩缺失、号码布佩戴、芯片和发令计时及无源 UHF 原理](https://www.hubertiming.com/runners/faq) | 计时方区分名册或号码布错误、漏读及计时口径。不采用常见精度或时长系数。 |
| huber-event-results | literature | [Huber Timing，2025 MLK Dream Run 成绩汇总，赛事及距离和芯片、发令计时表头](https://www.hubertiming.com/results/summary/2025MLK) | 仅佐证实有赛事和成绩构成。客户验收、清单和备勤或退场需要原始订单及场址日志。 |
| chronotrack-timing-hardware | literature | [ChronoTrack，Hardware，PRO2、FlashPoint、计时垫与计时标签](https://chronotrack.com/hardware/) | 制造商示例展示电源及电池、时钟同步、侧置天线、计时垫及不同标签。未采用数字规格或推定实例赛事的设备品牌型号。 |
