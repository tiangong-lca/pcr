---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-fishing
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 野生海洋有鳍鱼首次上岸时的整鱼分拣与分级承包服务

## 1. 范围与适用性

本 PCR 适用于在一个岸上首次上岸分拣工位对一个可识别批次的野生捕捞海洋有鳍整鱼进行单独收费的实物分拣与分级。鱼货所有权始终由渔业委托方保留。卸货后，服务方在分拣工位接收保管，并将同一批可识别的鱼货交还货主或其指定代理人。服务完成须同时具备签署的商业等级及净重记录，以及在拍卖、外运或加工之前实际交还验收部分的证据。声明鱼种或约定鱼种组别、交付时的未加工整鱼状态和商业分级规格。同一合格作业包含多个鱼种或等级时，应能追溯各子批次并声明等级构成。

CPC 3.0 的捕捞支持服务子类涵盖与渔业有关的支持服务。印度尼西亚 KBLI 03133 明列与海洋捕捞后作业直接相关的收费或合同分拣与分级服务，为该活动的含义提供旁证。英格兰试验将码头与市场的付费装卸服务同捕捞支出及后续运输分别记录，费用适用于各参与港口。此证据用于区分作业阶段与付费角色。商业批次是否适用，应依据该批次自己的收费协议、所有权保留及验收交付证据。

排除捕捞作业单位运营、水产养殖运营或支持、卸货及独立货物装卸、受托仓储、拍卖或经纪、购入转售、外运、切片等鱼类加工、监管检查、研究观测及独立实验室检测。付费服务所要求的分级记录属于商业验收证据，单独的检验或检测属于其他活动。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-fishing |
| classification_refs | CPC 3.0 捕捞支持服务。本 PCR 仅覆盖收费的首次上岸分拣与分级路线。 |
| covered_products | 可识别且由货主保留所有权的野生海洋有鳍整鱼批次的实物分拣与商业分级服务，直至验收交还 |
| excluded_products | 捕捞作业单位运营、养殖、独立卸货及货物装卸、仓储、贸易和拍卖、运输、加工、官方检查、研究及独立实验室检测 |
| representative_product | 为一个未加工整鱼批次完成的分拣与分级服务，具有经签署的验收等级及净质量记录 |
| production_route | 首次上岸分拣工位接收、实物分拣与分级、记录放行及向货主交还 |
| market_state | 在鱼货销售或加工前单独承包的服务，验收鱼货仍属货主。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为已识别且由货主保留所有权的野生海洋有鳍整鱼完成的首次上岸分拣与分级服务 |
| How much | 对声明批次组中验收净质量为 1 kg 的整鱼提供的服务 |
| How well | 验收部分符合并记录约定商业等级，有签署净重且已实际交还货主或其指定代理人 |
| How long or cycle | 从声明批次在首次上岸分拣工位接收到验收后交还，其归属收尾作业纳入清单 |
| reference_flow_link | `accepted_grading_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的海洋有鳍整鱼首次上岸分拣与分级服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 服务订单与收费证据; 保留所有权的货主及授权接收者; 场址和观察期; 上岸及批次标识; 鱼种或声明鱼种组别及未加工整鱼状态; 分级规格版本和验收等级构成; 签署放行及交还时间; 验收净质量和扣皮基准; 批次结案状态及拒收部分的已记录去向 |

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_net_mass | 参考产品 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 将每个唯一验收子批次的实测净重与签署的等级及交还记录核对。保存秤具核验、毛重、皮重，以及为确定纯鱼净质量所需的独立称量冰或游离水记录，各项扣除仅计一次。收货质量、拒收或暂留质量以及估算值均与签署的验收质量分开。 |
| purchased_power | `purchased_grid_electricity` | 能量 | kWh | 采用可归属到承包作业的实测耗电量。所选数据集需要 MJ 时采用 1 kWh = 3.6 MJ，只报告一份电能交换量。 |
| separate_water_volume | `piped_potable_water`、`grading_washdown_wastewater` | 体积 | m3 | 供水与废水转移分别记录实测或可追溯推导的体积。原始记录为升时，除以 1,000 换算。没有经过核实的场址水平衡时，禁止用供水读数代替排入下水道的体积。 |
| separate_wet_masses | `purchased_water_ice`、`rejected_whole_fish_waste`、`screened_fish_solids` | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 分行记录供应状态下的冰净质量，以及各废物流转移时的湿质量。记录各废物流的皮重和接收凭证，并在比较数据时保持已声明的质量状态。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 一个可识别且由货主保留所有权的野生海洋有鳍鱼批次，已完成卸货并按单独收费服务订单以未加工整鱼状态进入声明的分拣工位 |
| starting_condition_role | 商业保管及实测来料状态用于判断适用性和核对数量。接收及交还的鱼货均作为货主物料记录于保管台账。 |
| product_classification_scope | 首次上岸后收费开展实物分拣与分级，至签署验收并将整鱼交还货主 |
| recursive_input_rule | 同一作业部分环节已有经核实的分包清单且期间、活动、负荷与交接点一致时，可以替代相应的原始清单。该作业仅计一次。 |
| upstream_dataset_requirement | 按实际地区、供应形态和期间连接作业所需供应品，按已证实接收去向连接外部处理。鱼货产品研究在各自交接点连接捕捞及后续阶段，服务仅计一次。 |
| disclosure | 声明各方及交接点责任、既有设施资本品是否另计、批次与计量覆盖、共用负荷及分配依据、保留所有权物料去向、上游链接及未解决交换流身份。 |

### 边界规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| prove_fee_custody | `landing_grading` | 将订单或付款义务、接收批次、持续由渔业委托方保留的所有权与分级活动匹配。核实授权接收者，将签署分级记录与实际交还相核对。鱼货销售、拍卖费或未拆分的港口发票无法证明该单独服务。 | `unsd-cpc3-2025`; `id-oss-kbli03133`; `id-kkp-marine-postharvest`; `cefas-discard-trial-2014` |
| fix_station_gate | `landing_grading` | 纳入可归属的准备、保管接收、实物分拣与分级、称量、商业等级记录核对、交还记录及相关工位清理和残余物管理。服务从卸货后开始，产出止于验收交还。放行后发生的可归属清理和废物管理仍纳入。 | `id-kkp-marine-postharvest`; `cefas-discard-trial-2014` |
| separate_concurrent_work | `landing_grading` | 捕捞与船上作业、拍卖、港口装卸、仓储、运输和加工均在服务清单外。与本服务共用设施、人员、合同或仪表时，拆分相应活动的实际数量及负荷。无法拆分时，披露范围覆盖不完整。 | `unsd-cpc3-2025`; `id-kkp-marine-postharvest`; `cefas-discard-trial-2014` |
| establish_actual_fate | `landing_grading` | 依据实际凭证区分交还货主、暂留、废物转移、排入下水道及直接排放，并记录去向和接收方。中间收集箱或排水口仅用于标识收集点。新增各直接排放基本流前，以物质、受纳环境介质和有依据的数量表征实际排放。 | `cefas-discard-trial-2014` |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| landing_grading | 首次上岸工位分拣、商业分级及交还 | required | 对一个可追溯且由货主保留所有权的批次提供单独收费服务，具有签署的等级记录以及经核实的验收交还记录 | 运营服务及可归属收尾。分别在原始记录中跟踪子批次、返工、计量和去向。 | `accepted_grading_service` |

接收整批鱼货、验收子批次及交还货主的拒收鱼货分别以保管记录跟踪。此类记录用于核对货主物料，服务清单内不另行形成承载环境负荷的来料或产品产出。如果现场证据显示存在其他实际的实质性供应品、废物或直接排放，应为各项识别单独实物交换流。报告未核实数量的数据缺口，仅在证实某项确未发生时记零。

### 过程：首次上岸工位分拣、商业分级及交还（`landing_grading`）

#### 输入

##### 产品流

###### 外购电网电力 (`purchased_grid_electricity`)

电网供电场址采用分拣工位的实测电量，只纳入归属于本服务及其收尾的份额。

- 选定流：外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：将匹配批次组的可归属实测电量除以该组验收鱼货净质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）

###### 管网供给的饮用淡水 (`piped_potable_water`)

工位使用供水单位提供的饮用淡水开展范围内清理时予以记录。其他实际水源应识别为单独交换。

- 选定流：管网供给的饮用淡水
- 流属性/单位：体积 / m3
- 数量规则：将计量或实测的作业可归属供水体积除以验收鱼货净质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）

###### 外购水冰 (`purchased_water_ice`)

服务中实际使用时，记录向本作业发放的外购水冰。接收时已有的冰属于来料保管状态。另计库存及下游仓储不属于本行。

- 选定流：外购水冰
- 流属性/单位：质量 / kg
- 数量规则：将批次组实际领用并消耗的冰净质量除以验收鱼货净质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）

###### 分级工位清洁用次氯酸钠溶液（`station_sodium_hypochlorite_solution`）

仅用于按实际记录品级和浓度发放至纳入作业设备及作业面清洁或消毒的溶液。核实供应方身份及所供溶液基准。排除未使用库存、无关区域和已覆盖的供应负荷。其他经证实配制品按实际身份和证据记录。

- 选定流：分级工位清洁用次氯酸钠溶液
- 流属性/单位：质量 / kg
- 数量规则：归属供应溶液 kg 除以正的验收鱼货净 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_station_sanitation`
- 来源：`codex-fish-cleaning-cxc52`；`fao-fish-sodium-hypochlorite`

#### 输出

##### 产品流

###### 已验收的海洋有鳍整鱼首次上岸分拣与分级服务 (`accepted_grading_service`)

本产品产出表示已交付的分拣与分级服务。等级及净重凭证与实际交还记录共同界定验收范围。

- 选定流：已验收的海洋有鳍整鱼首次上岸分拣与分级服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）

##### 废物流

###### 废弃的海洋有鳍整鱼 (`rejected_whole_fish_waste`)

仅在拒收整鱼部分于服务边界内被记为废物，且转移已经核实的情况下使用。交还货主及暂留待决的鱼货均单列于保管台账。

- 选定流：废弃的海洋有鳍整鱼
- 流属性/单位：质量 / kg
- 数量规则：将匹配批次组实测转移废物净质量除以该组验收鱼货净质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）

###### 工位清洗废水中筛出的鱼类固体残渣 (`screened_fish_solids`)

仅适用于单独截留并送至核实的废物接收方的鱼类固体残渣。将从排水中截出的湿固体净质量与废水中仍含的悬浮物区分。

- 选定流：工位清洗废水中筛出的鱼类固体残渣
- 流属性/单位：质量 / kg
- 数量规则：将核实转移的筛出固体湿质量除以验收鱼货净质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）

###### 送入下水道的分拣工位清洗废水 (`grading_washdown_wastewater`)

仅在场址记录证明现场收集后排入已识别下水道时使用。外运收集或已核实直接排放须单独识别交换流和接收去向。

- 选定流：送入下水道的分拣工位清洗废水
- 流属性/单位：体积 / m3
- 数量规则：将可归属的实测入管体积或经核实场址水平衡推导的体积除以验收鱼货净质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）

##### 基本流

###### 经核实工位排口的总悬浮固体（`station_direct_tss`）

仅用于有记录的环境排口及具有代表性的直接排口总悬浮固体检测，并保留其过滤和干基。分开筛出固体及移交废物或下水道。核实实际淡水或海洋受纳介质。

- 选定流：经核实工位排口的总悬浮固体
- 流属性/单位：质量 / kg
- 数量规则：归属直接排放的总悬浮固体 kg 除以正的验收鱼货净 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_station_direct_outlet`
- 来源：`fao-fishing-harbour-washwater`；`epa-station-water-method-bases`

###### 经核实工位排口的五日生化需氧量（`station_direct_bod5`）

仅采用匹配实际直接排口的代表性五日生化需氧量，按氧当量及有记录的规程和抑制基准。分开处理移交、其他检测时长及重叠化学需氧量。不由清洗鱼货质量推定需氧量。

- 选定流：经核实工位排口的五日生化需氧量
- 流属性/单位：质量 / kg
- 数量规则：归属直接排口按 O2 计的 BOD5 kg 除以正的验收鱼货净 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_station_direct_outlet`
- 来源：`fao-fishing-harbour-washwater`；`epa-station-water-method-bases`

###### 经核实工位排口的总余氯（以氯计）（`station_direct_total_residual_chlorine`）

仅采用采样时间及基质相容、以 Cl2 报告的直接排口总余氯化验及匹配原生指标。分开游离余氯、总剩余氧化剂及单列化学物质。不由次氯酸钠采购或发放量推定余氯浓度。

- 选定流：经核实工位排口的总余氯（以氯计）
- 流属性/单位：质量 / kg
- 数量规则：归属直接排口按 Cl2 计的总余氯 kg 除以正的验收鱼货净 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_station_direct_outlet`
- 来源：`epa-residual-chlorine-method`；`fao-fishing-harbour-washwater`

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| assign_attributable_loads | `landing_grading` | 单独计量的工位资源及废物按实际发生的作业归属，与付款方无关。无法进一步拆分的实测共用总量，采用有记录的因果驱动项分配。共用电力依据监测到的电路负荷和通电时长，共用水量依据实测事件用水量。各分配量及其余量与原共用总量核对。分配缺乏依据时，清单仍不完整。 | |
| reconcile_matched_cohort | `landing_grading` | 先锁定声明的作业编号集和日期范围，再计算强度。包含没有验收产出的符合范围批次及其可归属资源、拒收物和返工。每个唯一放行子批次的正值验收净质量仅计一次。暂留批次后续改变验收产出时，重新核定批次组并同时更新分子和分母。归属或验收条件差异显著时，按期间或分级路线拆分。 | |
| retain_title_separation | `accepted_grading_service` | 将本边界内的运营清单归属给分拣分级服务。由货主保留所有权的验收鱼货和可用拒收品全程作为保管交接，其等级、质量和销售价值不触发共产品分配。对实际服务废物报告核实的处理负荷，交还或推定再利用不计减免。衔接的鱼货研究按自身分配规则在各鱼货产品路线中仅核算一次该共用服务。 | `id-oss-kbli03133`; `cefas-discard-trial-2014` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_and_custody | landing_grading | 范围、所有权和交还 | 签署订单、收费凭证及保管台账 | 服务范围与订单编号；服务费或付款义务；货主及接收者；工位；上岸、批次及子批次编号；鱼种或组别；接收时未加工整鱼状态；各次保管交接时间和去向 | 核对订单、应付费用或已付发票、上岸记录以及签署的接收或交还记录。跟踪到放行的持续所有权与连续批次身份。 | record | 每次订单、接收和交还 | 从接收至交还和作业收尾 | 指定岸上工位 | 将合格作业连接到唯一保管事件及暂留或交还的同期证据 | 注明货主与授权接收者的签署记录，以及另行证明服务付费义务的凭证 |
| cp_grade_mass | landing_grading | 分母和批次结案 | 称重凭证及签署的等级和净重放行登记 | 作业、批次和子批次编号；原始状态；分级规格及结果；秤具编号和核验日期；毛重、皮重及单独称量的非鱼物料；验收净重；拒收及暂留情况；签名及实际交还时间 | 采用已核验秤具的实际称重记录，与签署验收及交还记录核对。按原子批次编号跟踪每个异常及重新分级。 | kg | 每次接收、处置及验收放行 | 完整匹配批次组，含没有验收产出的作业 | 指定工位和对应称重位置 | 每个验收子批次的净质量在批次组中只汇总一次。按相同实际状态的鱼货净质量口径核对接收和各去向的重量。 | 与等级、异常、授权交还记录匹配的秤具核验记录和称重凭证 |
| cp_station_electricity | landing_grading | 可归属外购电力 | 分表台账及同期活动记录 | 仪表编号、电路或设备、供电地区和电压；时间和读数；kWh；同步用途；共用时各用途的实测需量及通电时长 | 优先读取专用仪表。共用仪表总量按实测需量和通电时长或独立分表记录核对。排除能单独举证的非本服务作业。 | kWh | 每次符合范围的运行或完整共用仪表区间 | 同一批次组，包括返工及可归属收尾 | 服务电路和已识别共用供电 | 汇总批次组中互不重叠的作业总量及归属份额，再除以该组验收净质量 | 仪表标识、区间核对、分配记录及未分配余量 |
| cp_station_water | landing_grading | 可归属供水 | 水表及场址供水记录 | 供水类型；仪表编号及读数或实测取用量；单位；时间及作业；共用用途和分事件实测取水量 | 采用专用仪表读数或可追溯的事件测量。共用量与对应实测总量核对，淡水供应独立于废水识别。 | m3 | 每次相关用水或匹配的计量区间 | 匹配批次组和相关清理 | 指定工位供水及有明确范围的共用供水 | 汇总可归属供水量并除以同一批次组的验收净质量 | 仪表读数、测量方法、可追溯分配及供水佐证 |
| cp_ice_issue | landing_grading | 实际投入的作业用冰 | 冰供应及出库登记 | 批次及时间；冰供应商或库存编号；实测领用和退回量；皮重和未结库存 | 独立于鱼货称重单核对领用、退回及库存。存在场内制冰时，其实测投入另行连接。 | kg | 每笔领用和退回 | 批次组及对应库存结账 | 仅限向服务工位发放的库存 | 汇总已核实的范围内外购冰消耗量并除以匹配组验收净质量 | 支持用冰净额并区分货主物料的库存和称重记录 |
| cp_solid_disposition | landing_grading | 拒收鱼货和分离固体 | 去向、库存及接收记录 | 作业、批次及事件；废物流及状态；实际净质量；交还货主或废物状态；接收方、处理和日期；库存变化 | 将已称量的转移及货主收回同相应接收证据匹配。分别核对先前产生量及暂存库存。 | kg | 每次处置及库存结账 | 匹配批次组，包括其残余物的后续已举证转移 | 服务工位保管交接点及实际接收去向 | 各已核实废物流按本身计量口径汇总，再除以匹配组验收净质量 | 皮重和称重记录、签署的接收凭证或转移单及留存数量 |
| cp_sewer_disposition | landing_grading | 可归属清洗废水 | 排放记录或水平衡记录 | 作业或可归属时段；接收去向；仪表或已核实的平衡计算输入；实际下水道接入关系；其他已知损失或转移；体积 | 追踪接收去向并采用废水实测体积或成文的水平衡推导。披露缺乏依据的体积或处理情况。 | m3 | 每次可归属清洗或经核实的共用区间 | 匹配批次组及收尾 | 指定工位及经核实的接收点 | 按去向汇总可归属体积并除以匹配组验收净质量 | 排水线路记录和接收证据，以及计量数据或可复算的水平衡资料 |
| cp_station_sanitation | landing_grading | 归属清洁产品和器具使用 | 供应、存量、服务及共用作业台账 | 产品身份、品级和浓度、质量或体积与密度、期初期末存量、实发或退回、事件、服务区及设备、供应方范围和工位及批次用途 | 记录供应方配方，称量净发放量或用相容体积和密度。优先归属专用清洗，对共用区间采用经核验的因果动因。仅在边界内且另有覆盖时记录经核实的器具或周转箱份额。 | 产品 kg、设备使用及存量记录 | 按发放、作业及共用时段 | 匹配作业及收尾，含返工 | 仅实际分拣分级工位 | 每 1 kg 参考流 | 核实实际产品、实测归属、保留或退回存量及承包方已覆盖负荷。 |
| cp_station_direct_outlet | landing_grading | 有实际受纳环境及实测基准的工位直接排放 | 排水、经核实的终点、排放计量及实验室记录 | 排口标识、作业及时段、路径、上游固体或控制、实际淡水或海洋受纳介质、体积和间歇排放、分析物与方法、范围、报告限及采样时间 | 将实际排口证明及代表性分析检测配对有记录的排放时段，区分转往外部废水和所留存固体。 | 按相容分析报告基准的 m3、mg/L 及 kg | 各有记录排放时段及对应代表性样品 | 同一验收或返工批次及归属工位工况 | 仅经核实的直接环境终点 | 每 1 kg 参考流 | 核实相容单位、介质和终点，区分缺失、未检出及经核实不适用情形。 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| net_accepted_mass | accepted_grading_service | 对兼具签署等级验收和已核实交还的唯一子批次汇总纯鱼净质量。纯鱼净质量为毛重扣除皮重，以及毛重中尚未随皮重扣除且已单独测得的冰或游离水。核对实测接收鱼货净质量与验收、退还拒收品、核实废物及暂留鱼货净质量，再计入经签署的实测差异。鱼类固体只有在有记录的可比鱼货质量口径下才纳入该平衡，湿废物及废水仍各用自身清单口径。 | cp_order_and_custody; cp_grade_mass; cp_solid_disposition | 已结案批次组的正值验收净质量，单位 kg。未解决结案差异时不给出强度。 | |
| allocate_common_pool | 共用工位公用设施 | 将无重复的实测共用总量乘以符合条件作业占同一期间所有用途驱动量的份额。专用计量已经计入共用总量的，先扣除再对其余量分配。保留未分配量可见，重要的归属缺口作为证据缺口。 | cp_station_electricity; cp_station_water; cp_sewer_disposition | 各作业和公用设施的可归属共用份额及核对后的余量 | |
| calc_station_cleaning | station_sodium_hypochlorite_solution 及经核实的清洁供应 | 对账期初库存及收货与期末、未使用退回、实际发放产品、独立证实损失及无关用途。采用供应时产品质量，或实测体积乘相容品级密度。先归属实测专用作业，再按同期共用活动的有据份额分配。与外购水和冰分开核查，清洗用水只计一次。分别记录损失实际去向，不凭投加量推定化学排放。 | cp_station_sanitation、供应方和存量记录、实际用量和作业范围 | 归一化前归属供应产品原始 kg | codex-fish-cleaning-cxc52, fao-fish-sodium-hypochlorite |
| calc_station_direct_outlet | 实际工位直接排水 | 配对同一排口及时段相容实测或有据对账体积 V（m3）与代表性排放浓度 C（mg/L）。按分析物及确切分析基准汇总 V × C × 0.001 作为原始 kg。直接排放、下水道、留存、筛出和单独转移物流互斥。保留质量控制、采样代表性、报告限、方法覆盖及相容未检出处理。未观测或无证据排放保留未解决。仅在实际设备和工况证实纳入范围无燃烧时，将燃烧记为不适用。 | cp_station_direct_outlet、匹配排水路线、计量、分析结果和设备证据 | 归一化前相容实测基准的直接排放组分原始负荷 | fao-fishing-harbour-washwater, epa-residual-chlorine-method |
| cohort_intensity | 有证据的全部边界内清单行 | 将各可归属的原始数量除以通过 net_accepted_mass 得到的匹配正值验收鱼货净 kg。捕集和直接排放量对应同一批次，包括可归属失败作业及返工。每个独立确立的事件及组分仅计一次，分母为零或未知时暂不报告归一结果。 | net_accepted_mass; allocate_common_pool; cp_station_electricity; cp_station_water; cp_ice_issue; cp_solid_disposition; cp_sewer_disposition; calc_station_cleaning; calc_station_direct_outlet | 每 1 kg 参考流的各相容交换量，附覆盖范围披露 | |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_route | landing_grading | 以相互独立的商业及保管记录确定收费服务、实际货主及收货和交还时的未加工整鱼状态。将本服务与贸易及其他重叠作业分开。 | 服务订单及收费证据、来料批次和签署的等级与交还记录 |
| dq_mass_close | accepted_grading_service | 根据秤具已记录的分辨率和实测状态变化论证质量核对。保留已拆分或重新分级部分的追溯链。重大未解释质量差异或按估算验收均标记为不完整。 | 秤具核验、毛重和皮重、扣除项以及签署的异常结案 |
| dq_utility_scope | purchased_grid_electricity, piped_potable_water, grading_washdown_wastewater | 匹配期间、作业覆盖与共用负荷驱动项。进水与实测或可追溯推导的入管废水体积单列。未观测的使用量按缺失处理。 | 仪表记录、分配和覆盖核对、场址水平衡与入管证据 |
| dq_fate | rejected_whole_fish_waste, screened_fish_solids, grading_washdown_wastewater | 区分暂留、交还货主、核实的废物转移及排放。选择处理数据或单独建模实际直接排放前，记录接收方和路线。 | 保管核对、注明日期的废物接收凭证、排水证据及实际直接排放表征 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_route | landing_grading | 核查收费分拣和分级的范围、持续的货主所有权、已识别的未加工野生海洋整鱼以及授权验收并实际交还的记录。超出边界的作业不适用。收费、分级或交还未经核实则适用资格仍不完整。 | `unsd-cpc3-2025`; `id-oss-kbli03133`; `id-kkp-marine-postharvest` |
| validate_denominator | accepted_grading_service | 核实 1 kg 参考数量、签署的验收净重及正值批次组总量。将每个计入的子批次匹配至唯一放行事件，核对分子的批次组与同一作业集一致。标记把接收重量、估算重量或重复重量算作验收产出的情况。 | |
| validate_utilities | landing_grading | 追溯实际场址区间和任务的外购电力及供水实测值。校验单位、分配闭合及有独立证据的排除项。缺少读数、分配未核实或非服务负荷不可分离时，重要清单仍不完整。 | |
| validate_streams | landing_grading | 检查货主保管交接与废物已分开，并在相应边界识别实际转移、库存及任何直接排放，防止重复计入。声明链接数据集前，核实各原生流及单位相容性。明确记录未核实的去向及交换流身份。 | `cefas-discard-trial-2014` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 单独收费的首次上岸分拣与分级服务前景运营清单，按验收鱼货净质量 kg 表示 |
| downstream_use | 在鱼货批次研究中引用本服务一次，或在匹配条件下比较等效首次上岸服务路线 |
| allowed_use | 场址已声明，且等级、原始状态、保管责任、公用设施及处理覆盖相匹配的首次上岸工位作业 |
| excluded_use | 完整鱼货生产足迹、其他港口估算、船上作业、养殖、商业销售、加工或监管与食品安全认证 |
| required_metadata | 场址、期间、各方及收费证据、上岸和批次组标识、原始状态、鱼种及等级构成、签署交接点、秤具及分母细节、仪表及供应字段、范围拆分、去向和所连接数据集的证据 |
| required_quality_disclosure | 计量和接收方覆盖、不确定性及未解决异常、归属与暂留负荷、既有资本品及环境交换覆盖、未发生或未解决的流及数量范围限制 |
| update_trigger | 货主或收费结构、验收等级或交还点、实体来料状态、仪表归属、场址供应、实际接收去向或流身份凭证发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [联合国统计司 CPC 3.0 解释说明，2025 年 6 月 30 日，第 464–465、473 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=465) | 捕捞支持范围及其与捕捞作业运营、养殖支持及鱼类加工的区分 |
| id-oss-kbli03133 | official_guidance | [印度尼西亚统一线上申报系统，KBLI 2020 第 03133 类，海洋捕捞后服务](https://oss.go.id/en/kbli/detail/875802ed-c576-4bd8-a4ea-be5f05b3e975) | 印度尼西亚活动分类明确包括海洋捕捞后的收费或合同分拣与分级 |
| id-kkp-marine-postharvest | official_guidance | [印度尼西亚海洋和渔业部，海洋捕捞后经营服务标准，KBLI 03133，第 608 页](https://ppid.kkp.go.id/media/uploads/document_information_public/Persyaratan_perizinan._1xCPibA.pdf) | 将分拣和称量与其他上市前准备、检测、存储及分销活动区分 |
| cefas-discard-trial-2014 | literature | [英国环境、渔业和水产养殖科学中心，英格兰禁弃渔获试验最终报告，2014 年，第 2.3、3.4 节及表 7](https://assets.publishing.service.gov.uk/media/5a7de62aed915d74e6222c97/Discard_Ban_Trial_Report_v11.pdf#page=32) | 政府资助的现场试验中分别收费的岸上装卸以及独立的保管和运输阶段 |
| codex-fish-cleaning-cxc52 | official_guidance | [食品法典 CXC 52-2003，第 3.2.2 及 3.4.1 节](https://www.fao.org/fao-who-codexalimentarius/sh-proxy/en/?lnk=1&url=https%3A%2F%2Fworkspace.fao.org%2Fsites%2Fcodex%2FStandards%2FCXC+52-2003%2FCXC_052e.pdf#page=58) | 支持作业可归属清洁、冲洗及消毒物料证据。不决定实际工位用剂或数量。 |
| fao-fish-sodium-hypochlorite | official_guidance | [粮农组织《海产品安全和质量评估与管理》，第 7 章，清洁剂和消毒剂](https://www.fao.org/4/y4743e/y4743e0h.htm) | 记载次氯酸钠的特定供应形态，从采购及服务记录核实实际产品；不将实例作为投加量或排放指标。 |
| fao-fishing-harbour-washwater | official_guidance | [粮农组织孟加拉湾计划《清洁渔港》，第 4 章、表 4-1 及鱼类操作区](https://www.fao.org/4/x5624e/x5624e07.htm) | 识别渔港分开管理的清洗水及鱼类操作地面清洗物流。不确定本工位实际排口或污染物质量。 |
| epa-residual-chlorine-method | method_factor | [美国环保署《水生毒性鉴别评价方法》第二阶段，总余氯讨论](https://www.epa.gov/sites/default/files/2015-09/documents/owm0343.pdf#page=55) | 为废水另行实测的总余氯提供方法依据，区别于溶液使用量。方法与基质相容性和实际原生匹配需要项目证据。 |
| epa-station-water-method-bases | method_factor | [美国环保署 40 CFR 136.3，表 IB，BOD5、CBOD5 和总悬浮固体分析区别](https://www.ecfr.gov/current/title-40/chapter-I/subchapter-D/part-136/section-136.3) | 方法定义区分五日及抑制性需氧量检测与实测悬浮固体。核实实际记录的方法及水基质。 |


上述来源提供分类和活动背景。本服务缺少可直接采用的每千克电力、用水、废物、废水、得率和收费区间。依据符合条件的场址记录得到实际数量。试验的支出及物料量仅适用于该试验的作业、交接点和去向。
