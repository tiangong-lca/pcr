---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-furniture-and-other-household-appliances
status: candidate
content_maturity: authored_methodology
language: zh-CN
sync_with: pcr.en-US.md
---

# 家具及其他家用器具的租赁服务

## 1. 范围与适用性

本候选方法覆盖 UN CPC3 73230 全部家用家具及器具功能的非融资、无操作人员租赁，跨供应者、品牌及型号。租期不影响分类，但对计量必不可少。统一参考包为一个可用小时，功能及配置分别分层，不声称全部物品提供等价利益。包括床垫及支撑、电及非电冰箱或灶具或洗衣机或风扇或烤面包机或搅拌器及其他实际家用器具、厨餐具、陶瓷器皿、餐具刀叉及装饰品。条件卡片仅说明确切配置；实际替代配置仍在范围内，须补具体卡片及证据。

排除融资租赁、以销售或所有权转移为输出、带操作人员活动、单独销售维修、73123 办公家具设备、73210 或 73220 家庭娱乐设备媒体、73250 家用织物及 73270 自助工具机械。不得仅因在活动中使用而排除 73230 家用椅或陶瓷器皿。整体多功能活动租用包需另外审核分类及拆分输出。GHG 来源仅支持产品温室气体原则；JRC2017 为家具采购指导，JRC2019 为历史家电研究示例，不是租赁标准、现行法律或完全 EF 符合性。本 PCR 自行制定下述明确核算采集规则，不采纳这些来源的经验数值默认。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-furniture-and-other-household-appliances |
| classification_refs | CPC 3.0 73230 (范围提议，不是已接受映射) |
| covered_products | 家用家具含床垫及支撑；电及非电家用器具；厨餐具；陶瓷器皿；餐具刀叉；装饰品 |
| excluded_products | 融资租赁；商品销售；操作人员服务；单售维修；相邻办公、娱乐、织物及自助机械类 |
| representative_product | 声明功能及配置分层中，一个承诺家用物品合格可用一小时 |
| production_route | 自有资产或互斥外部租赁；准备；配送；已履行功能可用性；回收；维护；退役 |
| market_state | 无操作人员且非融资输出的临时占有或使用；声明新品及复用资产 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 声明功能性能的一个承诺家用家具、器具、餐具或装饰物品的合格可用性 |
| How much | 1 Item(s)，明确定义为一承诺物品小时租赁计数包，输出行 rental_output |
| How well | 按声明分层检测容量、尺寸、安全卫生及功能；待命及替换职责满足同一承诺 |
| How long or cycle | 一个实际经过小时；Q 由合格裁剪秒数计算，不假定以合同计费日换算 |
| reference_flow_link | rental_output |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一个合格家用物品租赁小时 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 功能分层; 确切物品配置及化学物; 承诺数量及容量; 尺寸及性能; 卫生安全证据; 职责区间及时区; 观察期及经过时间规则; 自有或转租阶段所有者; 实际使用特征; 原始及历史过账状态; 全寿命及剩余容量基准; 观察或完成或前瞻模式; 未来义务及情景; 供应商参考向量边界; 废物处理责任; 身份及证据缺口 |

全部必需限定须在数据集元数据、过程说明或参考流备注声明。计数支撑仅为计数包约定，不是官方时间服务身份；参考产品 UUID 保持未解决。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | Rule |
| --- | --- | --- | --- | --- |
| mu_service | 参考输出 | 声明的服务包计数 | Item(s) | 按 cr_service 用秒/(3600 s/包)，再用 1 包=1 Item(s)；不得从计数身份推定小时属性。kg、座位容量、洗涤周期及冷藏体积不得未经独立功能模型转为参考计数。 |
| mu_energy | 电力 | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 原始 kWh 乘 3.6 MJ/kWh，仅一次后归属及匹配供应商参考。cp_preparation、cp_use 及 cp_support 范围互斥。 |
| mu_native | 资产运输材料废物 | 相容物理属性 | Item(s); kg; t km; vehicle km | 使用原始量及单位、有证据的体积密度含水转换、匹配供应商 R 及仅一次归一化。资产数量质量不同于本征服务小时；废物湿进料不等于所含溶质质量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已识别自有或采购租赁物品及原始制造、取得和过账历史；不得从无负担旧物起算 |
| starting_condition_role | 本供应者服务链的可审计入口，不是切除早期制造 |
| product_classification_scope | CPC 3.0 73230; un-cpc3-2025 |
| recursive_input_rule | 同类别外部投入按实际相容本征租赁服务及供应商已含阶段边界计一次；不得自递归 |
| upstream_dataset_requirement | 正且单位相容原始供应商参考、确切配置化学物时空及已含制造运行处理阶段；缺少背景保留缺口 |
| disclosure | 分层、功能承诺、Q、期间或寿命模式、自有或转租责任、完整库存容量历史、未来情景、供应商边界及每缺失身份路线基本流 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| sb_scope | 全部功能分层 | 覆盖完整跨品牌家用租赁类别：家具含床垫及支撑、电及非电家用器具、厨房及餐桌器皿、陶瓷器皿、餐具刀叉及装饰品。木椅不等于床垫，冰箱不等于洗衣机，餐刀不等于装饰品。保持配置特定的功能、容量、卫生及性能分层；不得合并不相容 Q 或因数量小时相等推定可比。 | un-cpc3-2025 |
| sb_life | 全部生命周期阶段 | 全生命周期包括可归属的原始资产及替换件制造、包装、供应者及用户功能运行、准备及卫生、储存及闲置、配送回收、维护翻新、支持场所及实际退役处理。由承租人采购也须计入所供功能造成的用户场所实际能源、水和燃料；无关独立家庭活动凭证据排除。资本及支持纳入是本 PCR 边界，不声称 GHG 强制纳入全部不可归属间接活动。 | ghg-product-2011; jrc-furniture-2017; jrc-appliances-2019 |
| sb_states | 观察及全寿命结果 | 声明观察期间、已完成全寿命或前瞻全生命周期模式。仅观察期间不等于全生命周期：将守恒的资产制造及未来维护、替换、退役义务归属同一负责受益者总体，未来证据用情景及不确定性表达。已完成寿命结清全部余额。未来负担缺失阻断完整性声明；不得将全部退役负担仅压入最终报告期。 | ghg-product-2011 |
| sb_routes | 条件性原子候选 | 清单给出具体条件候选，不是通用物料表或已核实处置路线。实际材料、燃料、电池化学、制冷剂、维修件、涂层、杀生剂、直接排放或处理若无卡片，须新增具体原子卡片及过程自有协议，或保留明确阻断缺口；不得默默排除非电器具、床垫、餐具或替代技术。JRC 家具标准采购范围较窄；家电历史样本缺少多类 UN 产品。其经验寿命、1% 维修、收运比例、运输值、通用填埋及收益均不是默认值。 | jrc-furniture-2017; jrc-appliances-2019 |
| sb_cut | 供应商及递归投入 | 每职责时段选择一个可审计供给边界：自有制造及义务，或相容采购租赁，并声明供应商 R、单位及已含阶段。同类别租赁投入是采购本征服务，不能在自身内部递归重建。完整装配向量与拆分部件模型二选一。继承的已展开向量保留单位、分配及归一化基准，不作为新采购流。 | ghg-product-2011 |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| assets | 资产及全寿命义务归属 | required | 实际类别职责；条件行须发生或未发生证据 | 前景阶段；供应商边界分开 | Q Item(s) |
| logistics | 配送与回收运输 | required | 实际类别职责；条件行须发生或未发生证据 | 前景阶段；供应商边界分开 | Q Item(s) |
| preparation | 清洗维修及制冷剂操作 | required | 实际类别职责；条件行须发生或未发生证据 | 前景阶段；供应商边界分开 | Q Item(s) |
| use | 所供功能的使用 | required | 实际类别职责；条件行须发生或未发生证据 | 前景阶段；供应商边界分开 | Q Item(s) |
| retirement | 废物保管与实际处理 | required | 实际类别职责；条件行须发生或未发生证据 | 前景阶段；供应商边界分开 | Q Item(s) |
| support | 租赁支持及场所 | required | 实际类别职责；条件行须发生或未发生证据 | 前景阶段；供应商边界分开 | Q Item(s) |

### 过程：资产及全寿命义务归属（`assets`）

#### 输入

##### 产品流

###### 实木餐椅（`asset_chair`）

必须执行的数量推导：对有证据的确切配置，按 cr_capital 使用原始本征量 N0、剩余比例 f 及完整剩余容量 C。B=N0*f*d/C，单位为原始物品数量；以相匹配的仅制造供应商向量乘 B/R，然后仅除 Q 一次。供应商已含的物料表、装配、初始制冷剂及包装不得另加。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


座具的条件性代表配置；不得作为其他功能或材料的通用代理。

来源用途：UN 支持含床垫及支撑的家用租赁类别。JRC 家具 PDF20、23—26 仅支持家具床垫范围及一般材料、制造、翻新生命周期语境。GHG 支持一般单位、生命周期及分配原则。本卡确切木材、泡沫、钢材、配置、数量及寿命为作者条件候选，须前景或供应商证据，引用不证明这些细节。

- 选定流：实木餐椅
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`un-cpc3-2025`; `jrc-furniture-2017`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_chair)
  - 上限：max(H_asset_chair)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_chair
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 聚氨酯泡沫床垫（`asset_mattress`）

必须执行的数量推导：对有证据的确切配置，按 cr_capital 使用原始本征量 N0、剩余比例 f 及完整剩余容量 C。B=N0*f*d/C，单位为原始物品数量；以相匹配的仅制造供应商向量乘 B/R，然后仅除 Q 一次。供应商已含的物料表、装配、初始制冷剂及包装不得另加。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


有泡沫和面料配置证据的床垫的条件性代表配置；不得作为其他功能或材料的通用代理。

来源用途：UN 支持含床垫及支撑的家用租赁类别。JRC 家具 PDF20、23—26 仅支持家具床垫范围及一般材料、制造、翻新生命周期语境。GHG 支持一般单位、生命周期及分配原则。本卡确切木材、泡沫、钢材、配置、数量及寿命为作者条件候选，须前景或供应商证据，引用不证明这些细节。

- 选定流：聚氨酯泡沫床垫
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`un-cpc3-2025`; `jrc-furniture-2017`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_mattress)
  - 上限：max(H_asset_mattress)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_mattress
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 钢制床垫支架（`asset_support_frame`）

必须执行的数量推导：对有证据的确切配置，按 cr_capital 使用原始本征量 N0、剩余比例 f 及完整剩余容量 C。B=N0*f*d/C，单位为原始物品数量；以相匹配的仅制造供应商向量乘 B/R，然后仅除 Q 一次。供应商已含的物料表、装配、初始制冷剂及包装不得另加。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


床垫支撑件的条件性代表配置；不得作为其他功能或材料的通用代理。

来源用途：UN 支持含床垫及支撑的家用租赁类别。JRC 家具 PDF20、23—26 仅支持家具床垫范围及一般材料、制造、翻新生命周期语境。GHG 支持一般单位、生命周期及分配原则。本卡确切木材、泡沫、钢材、配置、数量及寿命为作者条件候选，须前景或供应商证据，引用不证明这些细节。

- 选定流：钢制床垫支架
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`un-cpc3-2025`; `jrc-furniture-2017`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_support_frame)
  - 上限：max(H_asset_support_frame)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_support_frame
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 使用 R134a 的家用冰箱（`asset_fridge`）

必须执行的数量推导：对有证据的确切配置，按 cr_capital 使用原始本征量 N0、剩余比例 f 及完整剩余容量 C。B=N0*f*d/C，单位为原始物品数量；以相匹配的仅制造供应商向量乘 B/R，然后仅除 Q 一次。供应商已含的物料表、装配、初始制冷剂及包装不得另加。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


R134a 制冷器具的条件性代表配置；不得作为其他功能或材料的通用代理。

来源用途：UN 支持租赁类别。JRC 家电 PDF19—25 支持其样本中冰箱、房间空调及洗衣机的一般制造、使用、维护及退役语境，不证明本卡 R134a 或 R32 化学物、确切配置物料表或任何默认数量及寿命。GHG 支持一般核算原则；具体配置及阶段方法为作者候选，须一手证据。

- 选定流：使用 R134a 的家用冰箱
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`un-cpc3-2025`; `jrc-appliances-2019`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_fridge)
  - 上限：max(H_asset_fridge)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_fridge
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 使用 R32 的房间空调器（`asset_aircon`）

必须执行的数量推导：对有证据的确切配置，按 cr_capital 使用原始本征量 N0、剩余比例 f 及完整剩余容量 C。B=N0*f*d/C，单位为原始物品数量；以相匹配的仅制造供应商向量乘 B/R，然后仅除 Q 一次。供应商已含的物料表、装配、初始制冷剂及包装不得另加。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


R32 房间制冷器具的条件性代表配置；不得作为其他功能或材料的通用代理。

来源用途：UN 支持租赁类别。JRC 家电 PDF19—25 支持其样本中冰箱、房间空调及洗衣机的一般制造、使用、维护及退役语境，不证明本卡 R134a 或 R32 化学物、确切配置物料表或任何默认数量及寿命。GHG 支持一般核算原则；具体配置及阶段方法为作者候选，须一手证据。

- 选定流：使用 R32 的房间空调器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`un-cpc3-2025`; `jrc-appliances-2019`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_aircon)
  - 上限：max(H_asset_aircon)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_aircon
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 家用电动洗衣机（`asset_washer`）

必须执行的数量推导：对有证据的确切配置，按 cr_capital 使用原始本征量 N0、剩余比例 f 及完整剩余容量 C。B=N0*f*d/C，单位为原始物品数量；以相匹配的仅制造供应商向量乘 B/R，然后仅除 Q 一次。供应商已含的物料表、装配、初始制冷剂及包装不得另加。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


洗涤器具的条件性代表配置；不得作为其他功能或材料的通用代理。

来源用途：UN 支持租赁类别。JRC 家电 PDF19—25 支持其样本中冰箱、房间空调及洗衣机的一般制造、使用、维护及退役语境，不证明本卡 R134a 或 R32 化学物、确切配置物料表或任何默认数量及寿命。GHG 支持一般核算原则；具体配置及阶段方法为作者候选，须一手证据。

- 选定流：家用电动洗衣机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`un-cpc3-2025`; `jrc-appliances-2019`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_washer)
  - 上限：max(H_asset_washer)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_washer
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 家用电风扇（`asset_fan`）

必须执行的数量推导：对有证据的确切配置，按 cr_capital 使用原始本征量 N0、剩余比例 f 及完整剩余容量 C。B=N0*f*d/C，单位为原始物品数量；以相匹配的仅制造供应商向量乘 B/R，然后仅除 Q 一次。供应商已含的物料表、装配、初始制冷剂及包装不得另加。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


送风器具的条件性代表配置；不得作为其他功能或材料的通用代理。

来源用途：UN 仅支持家用产品租赁分类范围。GHG 仅支持功能参考单位、生命周期及分配原则。确切选定配置、化学组成、可用性计数包及数量路径为作者制定，须声明的采集及供应商证据；不声称 JRC 已核实该产品或化学物。

- 选定流：家用电风扇
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`un-cpc3-2025`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_fan)
  - 上限：max(H_asset_fan)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_fan
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 电烤面包机（`asset_toaster`）

必须执行的数量推导：对有证据的确切配置，按 cr_capital 使用原始本征量 N0、剩余比例 f 及完整剩余容量 C。B=N0*f*d/C，单位为原始物品数量；以相匹配的仅制造供应商向量乘 B/R，然后仅除 Q 一次。供应商已含的物料表、装配、初始制冷剂及包装不得另加。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


烤面包器具的条件性代表配置；不得作为其他功能或材料的通用代理。

来源用途：UN 仅支持家用产品租赁分类范围。GHG 仅支持功能参考单位、生命周期及分配原则。确切选定配置、化学组成、可用性计数包及数量路径为作者制定，须声明的采集及供应商证据；不声称 JRC 已核实该产品或化学物。

- 选定流：电烤面包机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`un-cpc3-2025`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_toaster)
  - 上限：max(H_asset_toaster)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_toaster
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 电动食品搅拌器（`asset_mixer`）

必须执行的数量推导：对有证据的确切配置，按 cr_capital 使用原始本征量 N0、剩余比例 f 及完整剩余容量 C。B=N0*f*d/C，单位为原始物品数量；以相匹配的仅制造供应商向量乘 B/R，然后仅除 Q 一次。供应商已含的物料表、装配、初始制冷剂及包装不得另加。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


搅拌器具的条件性代表配置；不得作为其他功能或材料的通用代理。

来源用途：UN 仅支持家用产品租赁分类范围。GHG 仅支持功能参考单位、生命周期及分配原则。确切选定配置、化学组成、可用性计数包及数量路径为作者制定，须声明的采集及供应商证据；不声称 JRC 已核实该产品或化学物。

- 选定流：电动食品搅拌器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`un-cpc3-2025`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_mixer)
  - 上限：max(H_asset_mixer)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_mixer
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 丙烷家用灶具（`asset_gas_cooker`）

必须执行的数量推导：对有证据的确切配置，按 cr_capital 使用原始本征量 N0、剩余比例 f 及完整剩余容量 C。B=N0*f*d/C，单位为原始物品数量；以相匹配的仅制造供应商向量乘 B/R，然后仅除 Q 一次。供应商已含的物料表、装配、初始制冷剂及包装不得另加。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


非电烹饪器具的条件性代表配置；不得作为其他功能或材料的通用代理。

来源用途：UN 仅支持家用产品租赁分类范围。GHG 仅支持功能参考单位、生命周期及分配原则。确切选定配置、化学组成、可用性计数包及数量路径为作者制定，须声明的采集及供应商证据；不声称 JRC 已核实该产品或化学物。

- 选定流：丙烷家用灶具
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`un-cpc3-2025`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_gas_cooker)
  - 上限：max(H_asset_gas_cooker)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_gas_cooker
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 不锈钢平底深锅（`asset_saucepan`）

必须执行的数量推导：对有证据的确切配置，按 cr_capital 使用原始本征量 N0、剩余比例 f 及完整剩余容量 C。B=N0*f*d/C，单位为原始物品数量；以相匹配的仅制造供应商向量乘 B/R，然后仅除 Q 一次。供应商已含的物料表、装配、初始制冷剂及包装不得另加。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


非电厨房器具的条件性代表配置；不得作为其他功能或材料的通用代理。

来源用途：UN 仅支持家用产品租赁分类范围。GHG 仅支持功能参考单位、生命周期及分配原则。确切选定配置、化学组成、可用性计数包及数量路径为作者制定，须声明的采集及供应商证据；不声称 JRC 已核实该产品或化学物。

- 选定流：不锈钢平底深锅
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`un-cpc3-2025`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_saucepan)
  - 上限：max(H_asset_saucepan)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_saucepan
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 瓷质餐盘（`asset_plate`）

必须执行的数量推导：对有证据的确切配置，按 cr_capital 使用原始本征量 N0、剩余比例 f 及完整剩余容量 C。B=N0*f*d/C，单位为原始物品数量；以相匹配的仅制造供应商向量乘 B/R，然后仅除 Q 一次。供应商已含的物料表、装配、初始制冷剂及包装不得另加。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


陶瓷及餐桌器皿的条件性代表配置；不得作为其他功能或材料的通用代理。

来源用途：UN 仅支持家用产品租赁分类范围。GHG 仅支持功能参考单位、生命周期及分配原则。确切选定配置、化学组成、可用性计数包及数量路径为作者制定，须声明的采集及供应商证据；不声称 JRC 已核实该产品或化学物。

- 选定流：瓷质餐盘
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`un-cpc3-2025`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_plate)
  - 上限：max(H_asset_plate)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_plate
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 不锈钢餐刀（`asset_knife`）

必须执行的数量推导：对有证据的确切配置，按 cr_capital 使用原始本征量 N0、剩余比例 f 及完整剩余容量 C。B=N0*f*d/C，单位为原始物品数量；以相匹配的仅制造供应商向量乘 B/R，然后仅除 Q 一次。供应商已含的物料表、装配、初始制冷剂及包装不得另加。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


餐具刀叉的条件性代表配置；不得作为其他功能或材料的通用代理。

来源用途：UN 仅支持家用产品租赁分类范围。GHG 仅支持功能参考单位、生命周期及分配原则。确切选定配置、化学组成、可用性计数包及数量路径为作者制定，须声明的采集及供应商证据；不声称 JRC 已核实该产品或化学物。

- 选定流：不锈钢餐刀
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`un-cpc3-2025`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_knife)
  - 上限：max(H_asset_knife)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_knife
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 钠钙玻璃装饰品（`asset_ornament`）

必须执行的数量推导：对有证据的确切配置，按 cr_capital 使用原始本征量 N0、剩余比例 f 及完整剩余容量 C。B=N0*f*d/C，单位为原始物品数量；以相匹配的仅制造供应商向量乘 B/R，然后仅除 Q 一次。供应商已含的物料表、装配、初始制冷剂及包装不得另加。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


装饰品的条件性代表配置；不得作为其他功能或材料的通用代理。

来源用途：UN 仅支持家用产品租赁分类范围。GHG 仅支持功能参考单位、生命周期及分配原则。确切选定配置、化学组成、可用性计数包及数量路径为作者制定，须声明的采集及供应商证据；不声称 JRC 已核实该产品或化学物。

- 选定流：钠钙玻璃装饰品
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`un-cpc3-2025`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_ornament)
  - 上限：max(H_asset_ornament)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_ornament
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### R134a 冰箱租赁服务（`subrental_fridge`）

必须执行的数量推导：按 cp_subrent 和 cr_supplier 使用所识别冰箱职责时段的实际采购本征 item h；同一时段不得计入自有制造及义务，供应商已含的运行、运输和处理不得在自有行重复。其他采购配置须增设具体卡片。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


由外部供应者提供冰箱履行承诺时。

来源用途：GHG 仅支持一般功能参考单位、生命周期及分配原则。本卡具体配置、材料化学物、配方、排放、供应商边界及采集库存方法为作者条件要求，不是来源已核实经验数据或技术。实际发生、相容性及数量须声明的前景及供应商证据。

- 选定流：R134a 冰箱租赁服务
- 流属性/单位：租赁服务量 / item h；相容的服务流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_subrent`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_subrental_fridge)
  - 上限：max(H_subrental_fridge)
  - 单位：item h
  - 基准：每参考流，按 qa_matched_records 独立核对 subrental_fridge
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 可复用聚丙烯运输箱（`reusable_crate`）

必须执行的数量推导：使用原始运输箱制造质量 N0（kg），不得用每次周转损失质量代替；按 cr_capital 使用相容的实际周转次数或箱时、历史过账、容量及闲置受益者。丢失或退役结清剩余质量等价负担，仅另计尚未覆盖的实际废物处理。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


可复用聚丙烯箱跨越边界且制造未被供应商覆盖时。

来源用途：GHG 仅支持一般功能参考单位、生命周期及分配原则。本卡具体配置、材料化学物、配方、排放、供应商边界及采集库存方法为作者条件要求，不是来源已核实经验数据或技术。实际发生、相容性及数量须声明的前景及供应商证据。

- 选定流：可复用聚丙烯运输箱
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_reusable_crate)
  - 上限：max(H_reusable_crate)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 reusable_crate
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：配送与回收运输（`logistics`）

#### 输入

##### 产品流

###### 有载公路货运服务（`loaded_road`）

必须执行的数量推导：B=各有载路段实际归属货物吨数乘公里数之和；使用所运产品加包装的实际总质量、完整货物受益者及 cr_supplier。记录运输模式、装载及供应商空返覆盖；不得采用通用距离。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


另一供应商边界外的实际外购有载公路配送或回收。

来源用途：GHG 仅支持一般功能参考单位、生命周期及分配原则。本卡具体配置、材料化学物、配方、排放、供应商边界及采集库存方法为作者条件要求，不是来源已核实经验数据或技术。实际发生、相容性及数量须声明的前景及供应商证据。

- 选定流：有载公路货运服务
- 流属性/单位：货物运输 / t km；相容流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_logistics`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_loaded_road)
  - 上限：max(H_loaded_road)
  - 单位：t km
  - 基准：每参考流，按 qa_matched_records 独立核对 loaded_road
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 空载柴油货车行驶服务（`empty_van`）

必须执行的数量推导：仅计有载供应商覆盖以外的实际空载 vehicle km。依据有证据的因果线路，仅一次分配给所有相关配送及回收；使用 cr_supplier。vehicle km 不得与 t km 相加，供应商已含行驶不得另加柴油。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


实际空载柴油货车路段未被有载货运向量覆盖；不同车辆须另建具体行。

来源用途：GHG 仅支持一般功能参考单位、生命周期及分配原则。本卡具体配置、材料化学物、配方、排放、供应商边界及采集库存方法为作者条件要求，不是来源已核实经验数据或技术。实际发生、相容性及数量须声明的前景及供应商证据。

- 选定流：空载柴油货车行驶服务
- 流属性/单位：车辆行驶距离 / vehicle km；相容流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_logistics`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_empty_van)
  - 上限：max(H_empty_van)
  - 单位：vehicle km
  - 基准：每参考流，按 qa_matched_records 独立核对 empty_van
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：清洗维修及制冷剂操作（`preparation`）

#### 输入

##### 产品流

###### 交流电（`prep_power`）

必须执行的数量推导：清洗、检测及维修的计量 kWh 乘 3.6 MJ/kWh；按 cr_shared 作互斥归属，再用 cr_supplier。流身份不推定电网技术或因子。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


实际发生电力准备作业。

来源用途：GHG 仅支持一般功能参考单位、生命周期及分配原则。本卡具体配置、材料化学物、配方、排放、供应商边界及采集库存方法为作者条件要求，不是来源已核实经验数据或技术。实际发生、相容性及数量须声明的前景及供应商证据。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; 能量 `93a60a57-a3c8-11da-a746-0800200c9a66`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_preparation`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_prep_power)
  - 上限：max(H_prep_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 prep_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 自来水（`wash_water`）

必须执行的数量推导：准备作业供给的计量或称量新鲜水；体积转换需要相应实测密度；cr_shared 后用 cr_supplier。内部回用水为配对转移，不是新供给。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


实际用水清洗。

来源用途：GHG 仅支持一般功能参考单位、生命周期及分配原则。本卡具体配置、材料化学物、配方、排放、供应商边界及采集库存方法为作者条件要求，不是来源已核实经验数据或技术。实际发生、相容性及数量须声明的前景及供应商证据。

- 选定流：自来水
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_preparation`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_wash_water)
  - 上限：max(H_wash_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 wash_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 碳酸钠（`sodium_carbonate`）

必须执行的数量推导：按 cr_lots 计入配方特定的实际碳酸钠供应；纯溶质质量与溶液、废水质量区分；使用 cr_supplier。其他洗涤剂组分须有具体独立卡片及化学证据。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


有记录的碳酸钠清洁配方；不设通用洗涤配方。

来源用途：GHG 仅支持一般功能参考单位、生命周期及分配原则。本卡具体配置、材料化学物、配方、排放、供应商边界及采集库存方法为作者条件要求，不是来源已核实经验数据或技术。实际发生、相容性及数量须声明的前景及供应商证据。

- 选定流：碳酸钠
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_preparation`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_sodium_carbonate)
  - 上限：max(H_sodium_carbonate)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 sodium_carbonate
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 聚氨酯床垫泡沫（`foam_repair`）

必须执行的数量推导：按 cr_lots 记录床垫维修实际不可逆使用或损失的新泡沫，再用 cr_supplier，排除原始制造中已含泡沫。采集化学组成、密度及阻燃处理配置。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


有记录的聚氨酯泡沫维修。

来源用途：GHG 仅支持一般功能参考单位、生命周期及分配原则。本卡具体配置、材料化学物、配方、排放、供应商边界及采集库存方法为作者条件要求，不是来源已核实经验数据或技术。实际发生、相容性及数量须声明的前景及供应商证据。

- 选定流：聚氨酯床垫泡沫
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_preparation`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_foam_repair)
  - 上限：max(H_foam_repair)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 foam_repair
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 不锈钢螺钉（`steel_repair`）

必须执行的数量推导：按 cr_lots 记录实际新螺钉质量，再用 cr_supplier；记录牌号、替换件与原始部件区分及剩余库存。其他部件须独立卡片。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


实际更换不锈钢紧固件。

来源用途：GHG 仅支持一般功能参考单位、生命周期及分配原则。本卡具体配置、材料化学物、配方、排放、供应商边界及采集库存方法为作者条件要求，不是来源已核实经验数据或技术。实际发生、相容性及数量须声明的前景及供应商证据。

- 选定流：不锈钢螺钉
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_preparation`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_steel_repair)
  - 上限：max(H_steel_repair)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 steel_repair
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 瓦楞纸箱（`carton`）

必须执行的数量推导：按 cr_lots、cr_shared 和 cr_supplier 计入不可逆使用或废弃的新增纸箱净质量，排除供应商已含包装。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


供应商边界外实际一次性瓦楞纸箱。

来源用途：GHG 仅支持一般功能参考单位、生命周期及分配原则。本卡具体配置、材料化学物、配方、排放、供应商边界及采集库存方法为作者条件要求，不是来源已核实经验数据或技术。实际发生、相容性及数量须声明的前景及供应商证据。

- 选定流：瓦楞纸箱
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_preparation`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_carton)
  - 上限：max(H_carton)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 carton
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 原生制冷剂 R134a（`r134a_supply`）

必须执行的数量推导：对该确切化学物按 cr_refrigerant 和 cr_lots：新增上游量为此前未过账的实际充注质量加未过账的不可逆操作或处置损失。已过账的设备初装及回收回用不得作为新原生供应。部分批次保留子批次已过账和未过账状态。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


仅用于匹配的实际制冷剂；混合物、烃类及其他化学物须独立具体链条。

来源用途：GHG 仅支持一般功能参考单位、生命周期及分配原则。本卡具体配置、材料化学物、配方、排放、供应商边界及采集库存方法为作者条件要求，不是来源已核实经验数据或技术。实际发生、相容性及数量须声明的前景及供应商证据。

- 选定流：原生制冷剂 R134a
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_refrigerant`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_supply)
  - 上限：max(H_r134a_supply)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_supply
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 原生制冷剂 R32（`r32_supply`）

必须执行的数量推导：对该确切化学物按 cr_refrigerant 和 cr_lots：新增上游量为此前未过账的实际充注质量加未过账的不可逆操作或处置损失。已过账的设备初装及回收回用不得作为新原生供应。部分批次保留子批次已过账和未过账状态。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


仅用于匹配的实际制冷剂；混合物、烃类及其他化学物须独立具体链条。

来源用途：GHG 仅支持一般功能参考单位、生命周期及分配原则。本卡具体配置、材料化学物、配方、排放、供应商边界及采集库存方法为作者条件要求，不是来源已核实经验数据或技术。实际发生、相容性及数量须声明的前景及供应商证据。

- 选定流：原生制冷剂 R32
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_refrigerant`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r32_supply)
  - 上限：max(H_r32_supply)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r32_supply
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 基本流

###### R134a，排入空气（`r134a_air`）

必须执行的数量推导：作为 cr_refrigerant 下未用、暂存、安装及回收账本独立证实空气释放事件的唯一过账所有者；使用阶段记录仅作交叉引用。事件仅归属一次，仅除 Q，不作供应展开。无法解释的余额为未解决缺口，不得推定为空气排放。

原始采集及归一化条件：直接归属基本量 B（kg）；B/Q 仅归一化一次；不作供应商展开，事件归属后不作第二份额。


相应化学物实际释放；未发生须有证据。

来源用途：GHG 仅支持一般功能参考单位、生命周期及分配原则。本卡具体配置、材料化学物、配方、排放、供应商边界及采集库存方法为作者条件要求，不是来源已核实经验数据或技术。实际发生、相容性及数量须声明的前景及供应商证据。

- 选定流：R134a，排入空气
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_refrigerant`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_air)
  - 上限：max(H_r134a_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### R32，排入空气（`r32_air`）

必须执行的数量推导：作为 cr_refrigerant 下未用、暂存、安装及回收账本独立证实空气释放事件的唯一过账所有者；使用阶段记录仅作交叉引用。事件仅归属一次，仅除 Q，不作供应展开。无法解释的余额为未解决缺口，不得推定为空气排放。

原始采集及归一化条件：直接归属基本量 B（kg）；B/Q 仅归一化一次；不作供应商展开，事件归属后不作第二份额。


相应化学物实际释放；未发生须有证据。

来源用途：GHG 仅支持一般功能参考单位、生命周期及分配原则。本卡具体配置、材料化学物、配方、排放、供应商边界及采集库存方法为作者条件要求，不是来源已核实经验数据或技术。实际发生、相容性及数量须声明的前景及供应商证据。

- 选定流：R32，排入空气
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_refrigerant`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r32_air)
  - 上限：max(H_r32_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r32_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：所供功能的使用（`use`）

#### 输入

##### 产品流

###### 交流电（`use_power`）

必须执行的数量推导：职责期间功能使用、待机及必要闲置的实际归属电量：计量 kWh 乘 3.6 MJ/kWh，cr_shared 后用 cr_supplier。排除供应商已含电力；由承租人购买不能从全生命周期结果中移除产品用电。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


耗电家电或家具配置。

来源用途：JRC 家电 PDF19、24—25 仅支持其样本实际涵盖器具的功能能源及用水，不沿用数量特征，也不推定覆盖每种其他家用产品。GHG 支持生命周期归属原则。本卡对其他有证据配置的适用依据是作者采集要求，不是声称 JRC 覆盖；实际数量及供应商边界须前景证据。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; 能量 `93a60a57-a3c8-11da-a746-0800200c9a66`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_use`
- 来源：`jrc-appliances-2019`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_use_power)
  - 上限：max(H_use_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 use_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 自来水（`use_water`）

必须执行的数量推导：所供洗涤或烹饪功能的实际用水，不是全户需求；cr_shared 后用 cr_supplier；体积转换需原始单位及相应密度。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


耗水家用器具的功能使用。

来源用途：JRC 家电 PDF19、24—25 仅支持其样本实际涵盖器具的功能能源及用水，不沿用数量特征，也不推定覆盖每种其他家用产品。GHG 支持生命周期归属原则。本卡对其他有证据配置的适用依据是作者采集要求，不是声称 JRC 覆盖；实际数量及供应商边界须前景证据。

- 选定流：自来水
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_use`
- 来源：`jrc-appliances-2019`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_use_water)
  - 上限：max(H_use_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 use_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 丙烷（`propane`）

必须执行的数量推导：按 cr_lots 和 cr_supplier 计入实际丙烷供给。燃烧质量、未用退回、未燃操作损失及剩余库存分别记录；上游净供应不等于燃烧量。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


丙烷灶具配置；其他燃料须独立供应及排放卡片。

来源用途：GHG 仅支持一般功能参考单位、生命周期及分配原则。本卡具体配置、材料化学物、配方、排放、供应商边界及采集库存方法为作者条件要求，不是来源已核实经验数据或技术。实际发生、相容性及数量须声明的前景及供应商证据。

- 选定流：丙烷
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_use`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_propane)
  - 上限：max(H_propane)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 propane
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 产品流

###### 一个合格家用物品租赁小时（`rental_output`）

必须执行的数量推导：1 Item(s)

原始采集及归一化条件：参考输出 Q Item(s)，一件定义为一已履行承诺物品小时计数包；不进入环境向量求和及供应商展开。


全部所供功能分层；不相容功能及配置分别计算 Q。

来源用途：UN 仅支持家用产品租赁分类范围。GHG 仅支持功能参考单位、生命周期及分配原则。确切选定配置、化学组成、可用性计数包及数量路径为作者制定，须声明的采集及供应商证据；不声称 JRC 已核实该产品或化学物。

- 选定流：一个合格家用物品租赁小时
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_service`
- 来源：`un-cpc3-2025`; `ghg-product-2011`
- 数量范围：参考产出归一化校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：Item(s)
  - 基准：每参考流的合格参考产出
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流


###### 化石二氧化碳，排入空气（`co2_air`）

必须执行的数量推导：直接归属的实测化石 CO2，或按 cr_carbon 将实际氧化成 CO2 的碳 kg 乘 44/12；仅除 Q，不作供应商展开。不得默认完全氧化，净排气实测值不得再次扣除捕集。

原始采集及归一化条件：直接归属基本量 B（kg）；B/Q 仅归一化一次；不作供应商展开，事件归属后不作第二份额。


供应商向量外实际自控丙烷燃烧。

来源用途：GHG 仅支持一般功能参考单位、生命周期及分配原则。本卡具体配置、材料化学物、配方、排放、供应商边界及采集库存方法为作者条件要求，不是来源已核实经验数据或技术。实际发生、相容性及数量须声明的前景及供应商证据。

- 选定流：化石二氧化碳，排入空气
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_use`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_co2_air)
  - 上限：max(H_co2_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 co2_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：废物保管与实际处理（`retirement`）

#### 输入

##### 产品流

###### 未处理实木家具废物木片破碎服务（`treat_wood`）

必须执行的数量推导：前瞻结果中，单独标记情景按 cr_treatment_responsibility 保持同一产生责任分支；仅独立有证据的耐用资产全寿命义务使用 L0 及 cr_obligations 后展开。情景不证明实际处理，须被实际证据替换。仅为实际路线候选：仅有涂层及污染证据的未处理木材；粉尘、残渣及其未覆盖去向。B 为与外运 ID 及自有责任独立关联、相匹配进料的实际处理质量；按 cr_treatment_responsibility 选择产生工单、暂存历史或耐用资产义务归属，再用 cr_supplier。已归属实际处理不再施加全寿命份额。供应商参考 R 须匹配进料边界及干湿质量。所有输出及残渣须由供应商覆盖或新增原子卡片与缺口闭合；不自动计替代产品收益。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


仅在该确切路线有证据时使用；其他实际路线须另建具体处理卡片。待处理保留缺口或单独标记情景，实际证据到达后替换。

来源用途：GHG 仅支持一般生命周期、分配及核算原则。该确切进料技术路线为作者条件候选：引用不证明化学物、设施接收、实际处理、销毁脱除性能或残渣去向。须运营方一手进料及参考证据，不以家具或家电报告证明路线。

- 选定流：未处理实木家具废物木片破碎服务
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_wood)
  - 上限：max(H_treat_wood)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_wood
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 聚氨酯床垫泡沫废物受控焚烧服务（`treat_foam`）

必须执行的数量推导：前瞻结果中，单独标记情景按 cr_treatment_responsibility 保持同一产生责任分支；仅独立有证据的耐用资产全寿命义务使用 L0 及 cr_obligations 后展开。情景不证明实际处理，须被实际证据替换。仅为实际路线候选：实际泡沫配方、阻燃添加剂、含水及焚烧设施相容性；炉渣及烟气残渣责任。B 为与外运 ID 及自有责任独立关联、相匹配进料的实际处理质量；按 cr_treatment_responsibility 选择产生工单、暂存历史或耐用资产义务归属，再用 cr_supplier。已归属实际处理不再施加全寿命份额。供应商参考 R 须匹配进料边界及干湿质量。所有输出及残渣须由供应商覆盖或新增原子卡片与缺口闭合；不自动计替代产品收益。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


仅在该确切路线有证据时使用；其他实际路线须另建具体处理卡片。待处理保留缺口或单独标记情景，实际证据到达后替换。

来源用途：GHG 仅支持一般生命周期、分配及核算原则。该确切进料技术路线为作者条件候选：引用不证明化学物、设施接收、实际处理、销毁脱除性能或残渣去向。须运营方一手进料及参考证据，不以家具或家电报告证明路线。

- 选定流：聚氨酯床垫泡沫废物受控焚烧服务
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_foam)
  - 上限：max(H_treat_foam)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_foam
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 不锈钢重熔服务（`treat_steel`）

必须执行的数量推导：前瞻结果中，单独标记情景按 cr_treatment_responsibility 保持同一产生责任分支；仅独立有证据的耐用资产全寿命义务使用 L0 及 cr_obligations 后展开。情景不证明实际处理，须被实际证据替换。仅为实际路线候选：实际牌号及污染；炉渣与粉尘处理归属。B 为与外运 ID 及自有责任独立关联、相匹配进料的实际处理质量；按 cr_treatment_responsibility 选择产生工单、暂存历史或耐用资产义务归属，再用 cr_supplier。已归属实际处理不再施加全寿命份额。供应商参考 R 须匹配进料边界及干湿质量。所有输出及残渣须由供应商覆盖或新增原子卡片与缺口闭合；不自动计替代产品收益。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


仅在该确切路线有证据时使用；其他实际路线须另建具体处理卡片。待处理保留缺口或单独标记情景，实际证据到达后替换。

来源用途：GHG 仅支持一般生命周期、分配及核算原则。该确切进料技术路线为作者条件候选：引用不证明化学物、设施接收、实际处理、销毁脱除性能或残渣去向。须运营方一手进料及参考证据，不以家具或家电报告证明路线。

- 选定流：不锈钢重熔服务
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_steel)
  - 上限：max(H_treat_steel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_steel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 已脱除制冷剂家用电器机械拆解服务（`treat_eee`）

必须执行的数量推导：前瞻结果中，单独标记情景按 cr_treatment_responsibility 保持同一产生责任分支；仅独立有证据的耐用资产全寿命义务使用 L0 及 cr_obligations 后展开。情景不证明实际处理，须被实际证据替换。仅为实际路线候选：制冷剂及油脱除证明、实际电子及电池范围；分选金属、塑料、粉尘及危险残渣。B 为与外运 ID 及自有责任独立关联、相匹配进料的实际处理质量；按 cr_treatment_responsibility 选择产生工单、暂存历史或耐用资产义务归属，再用 cr_supplier。已归属实际处理不再施加全寿命份额。供应商参考 R 须匹配进料边界及干湿质量。所有输出及残渣须由供应商覆盖或新增原子卡片与缺口闭合；不自动计替代产品收益。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


仅在该确切路线有证据时使用；其他实际路线须另建具体处理卡片。待处理保留缺口或单独标记情景，实际证据到达后替换。

来源用途：GHG 仅支持一般生命周期、分配及核算原则。该确切进料技术路线为作者条件候选：引用不证明化学物、设施接收、实际处理、销毁脱除性能或残渣去向。须运营方一手进料及参考证据，不以家具或家电报告证明路线。

- 选定流：已脱除制冷剂家用电器机械拆解服务
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_eee)
  - 上限：max(H_treat_eee)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_eee
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 瓷质器皿惰性废物填埋服务（`treat_porcelain`）

必须执行的数量推导：前瞻结果中，单独标记情景按 cr_treatment_responsibility 保持同一产生责任分支；仅独立有证据的耐用资产全寿命义务使用 L0 及 cr_obligations 后展开。情景不证明实际处理，须被实际证据替换。仅为实际路线候选：实际瓷质进料及当地设施接收；不得作为未知废物的推定去向。B 为与外运 ID 及自有责任独立关联、相匹配进料的实际处理质量；按 cr_treatment_responsibility 选择产生工单、暂存历史或耐用资产义务归属，再用 cr_supplier。已归属实际处理不再施加全寿命份额。供应商参考 R 须匹配进料边界及干湿质量。所有输出及残渣须由供应商覆盖或新增原子卡片与缺口闭合；不自动计替代产品收益。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


仅在该确切路线有证据时使用；其他实际路线须另建具体处理卡片。待处理保留缺口或单独标记情景，实际证据到达后替换。

来源用途：GHG 仅支持一般生命周期、分配及核算原则。该确切进料技术路线为作者条件候选：引用不证明化学物、设施接收、实际处理、销毁脱除性能或残渣去向。须运营方一手进料及参考证据，不以家具或家电报告证明路线。

- 选定流：瓷质器皿惰性废物填埋服务
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_porcelain)
  - 上限：max(H_treat_porcelain)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_porcelain
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 钠钙玻璃碎玻璃制备服务（`treat_glass`）

必须执行的数量推导：前瞻结果中，单独标记情景按 cr_treatment_responsibility 保持同一产生责任分支；仅独立有证据的耐用资产全寿命义务使用 L0 及 cr_obligations 后展开。情景不证明实际处理，须被实际证据替换。仅为实际路线候选：实际玻璃组成及污染；拒收物比例及未覆盖处置。B 为与外运 ID 及自有责任独立关联、相匹配进料的实际处理质量；按 cr_treatment_responsibility 选择产生工单、暂存历史或耐用资产义务归属，再用 cr_supplier。已归属实际处理不再施加全寿命份额。供应商参考 R 须匹配进料边界及干湿质量。所有输出及残渣须由供应商覆盖或新增原子卡片与缺口闭合；不自动计替代产品收益。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


仅在该确切路线有证据时使用；其他实际路线须另建具体处理卡片。待处理保留缺口或单独标记情景，实际证据到达后替换。

来源用途：GHG 仅支持一般生命周期、分配及核算原则。该确切进料技术路线为作者条件候选：引用不证明化学物、设施接收、实际处理、销毁脱除性能或残渣去向。须运营方一手进料及参考证据，不以家具或家电报告证明路线。

- 选定流：钠钙玻璃碎玻璃制备服务
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_glass)
  - 上限：max(H_treat_glass)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_glass
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 瓦楞纸板废物再制浆服务（`treat_cardboard`）

必须执行的数量推导：前瞻结果中，单独标记情景按 cr_treatment_responsibility 保持同一产生责任分支；仅独立有证据的耐用资产全寿命义务使用 L0 及 cr_obligations 后展开。情景不证明实际处理，须被实际证据替换。仅为实际路线候选：实际干湿进料及污染；污泥和拒收物责任。B 为与外运 ID 及自有责任独立关联、相匹配进料的实际处理质量；按 cr_treatment_responsibility 选择产生工单、暂存历史或耐用资产义务归属，再用 cr_supplier。已归属实际处理不再施加全寿命份额。供应商参考 R 须匹配进料边界及干湿质量。所有输出及残渣须由供应商覆盖或新增原子卡片与缺口闭合；不自动计替代产品收益。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


仅在该确切路线有证据时使用；其他实际路线须另建具体处理卡片。待处理保留缺口或单独标记情景，实际证据到达后替换。

来源用途：GHG 仅支持一般生命周期、分配及核算原则。该确切进料技术路线为作者条件候选：引用不证明化学物、设施接收、实际处理、销毁脱除性能或残渣去向。须运营方一手进料及参考证据，不以家具或家电报告证明路线。

- 选定流：瓦楞纸板废物再制浆服务
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_cardboard)
  - 上限：max(H_treat_cardboard)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_cardboard
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 聚丙烯运输箱废物机械再生服务（`treat_pp`）

必须执行的数量推导：前瞻结果中，单独标记情景按 cr_treatment_responsibility 保持同一产生责任分支；仅独立有证据的耐用资产全寿命义务使用 L0 及 cr_obligations 后展开。情景不证明实际处理，须被实际证据替换。仅为实际路线候选：实际 PP 牌号及添加剂；清洗水、污泥及拒收物责任。B 为与外运 ID 及自有责任独立关联、相匹配进料的实际处理质量；按 cr_treatment_responsibility 选择产生工单、暂存历史或耐用资产义务归属，再用 cr_supplier。已归属实际处理不再施加全寿命份额。供应商参考 R 须匹配进料边界及干湿质量。所有输出及残渣须由供应商覆盖或新增原子卡片与缺口闭合；不自动计替代产品收益。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


仅在该确切路线有证据时使用；其他实际路线须另建具体处理卡片。待处理保留缺口或单独标记情景，实际证据到达后替换。

来源用途：GHG 仅支持一般生命周期、分配及核算原则。该确切进料技术路线为作者条件候选：引用不证明化学物、设施接收、实际处理、销毁脱除性能或残渣去向。须运营方一手进料及参考证据，不以家具或家电报告证明路线。

- 选定流：聚丙烯运输箱废物机械再生服务
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_pp)
  - 上限：max(H_treat_pp)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_pp
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### R134a 废物高温销毁服务（`treat_r134a`）

必须执行的数量推导：前瞻结果中，单独标记情景按 cr_treatment_responsibility 保持同一产生责任分支；仅独立有证据的耐用资产全寿命义务使用 L0 及 cr_obligations 后展开。情景不证明实际处理，须被实际证据替换。仅为实际路线候选：实际制冷剂纯度及销毁技术；酸气、洗涤废液及残渣闭合。B 为与外运 ID 及自有责任独立关联、相匹配进料的实际处理质量；按 cr_treatment_responsibility 选择产生工单、暂存历史或耐用资产义务归属，再用 cr_supplier。已归属实际处理不再施加全寿命份额。供应商参考 R 须匹配进料边界及干湿质量。所有输出及残渣须由供应商覆盖或新增原子卡片与缺口闭合；不自动计替代产品收益。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


仅在该确切路线有证据时使用；其他实际路线须另建具体处理卡片。待处理保留缺口或单独标记情景，实际证据到达后替换。

来源用途：GHG 仅支持一般生命周期、分配及核算原则。该确切进料技术路线为作者条件候选：引用不证明化学物、设施接收、实际处理、销毁脱除性能或残渣去向。须运营方一手进料及参考证据，不以家具或家电报告证明路线。

- 选定流：R134a 废物高温销毁服务
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_r134a)
  - 上限：max(H_treat_r134a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_r134a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### R32 废物高温销毁服务（`treat_r32`）

必须执行的数量推导：前瞻结果中，单独标记情景按 cr_treatment_responsibility 保持同一产生责任分支；仅独立有证据的耐用资产全寿命义务使用 L0 及 cr_obligations 后展开。情景不证明实际处理，须被实际证据替换。仅为实际路线候选：实际制冷剂纯度及销毁技术；酸气、洗涤废液及残渣闭合。B 为与外运 ID 及自有责任独立关联、相匹配进料的实际处理质量；按 cr_treatment_responsibility 选择产生工单、暂存历史或耐用资产义务归属，再用 cr_supplier。已归属实际处理不再施加全寿命份额。供应商参考 R 须匹配进料边界及干湿质量。所有输出及残渣须由供应商覆盖或新增原子卡片与缺口闭合；不自动计替代产品收益。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


仅在该确切路线有证据时使用；其他实际路线须另建具体处理卡片。待处理保留缺口或单独标记情景，实际证据到达后替换。

来源用途：GHG 仅支持一般生命周期、分配及核算原则。该确切进料技术路线为作者条件候选：引用不证明化学物、设施接收、实际处理、销毁脱除性能或残渣去向。须运营方一手进料及参考证据，不以家具或家电报告证明路线。

- 选定流：R32 废物高温销毁服务
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_r32)
  - 上限：max(H_treat_r32)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_r32
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 碳酸钠清洗废水中和及生物处理服务（`treat_ww`）

必须执行的数量推导：前瞻结果中，单独标记情景按 cr_treatment_responsibility 保持同一产生责任分支；仅独立有证据的耐用资产全寿命义务使用 L0 及 cr_obligations 后展开。情景不证明实际处理，须被实际证据替换。仅为实际路线候选：实际湿进料、pH、钠及碳酸根、COD 与设施接收；污泥、处理出水及空气排放归属。B 为与外运 ID 及自有责任独立关联、相匹配进料的实际处理质量；按 cr_treatment_responsibility 选择产生工单、暂存历史或耐用资产义务归属，再用 cr_supplier。已归属实际处理不再施加全寿命份额。供应商参考 R 须匹配进料边界及干湿质量。所有输出及残渣须由供应商覆盖或新增原子卡片与缺口闭合；不自动计替代产品收益。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


仅在该确切路线有证据时使用；其他实际路线须另建具体处理卡片。待处理保留缺口或单独标记情景，实际证据到达后替换。

来源用途：GHG 仅支持一般生命周期、分配及核算原则。该确切进料技术路线为作者条件候选：引用不证明化学物、设施接收、实际处理、销毁脱除性能或残渣去向。须运营方一手进料及参考证据，不以家具或家电报告证明路线。

- 选定流：碳酸钠清洗废水中和及生物处理服务
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_ww)
  - 上限：max(H_treat_ww)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_ww
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 未处理实木家具废物（`waste_wood`）

必须执行的数量推导：以实际计量外运作为账本数量；按 cr_waste 区分产生量、暂存期初期末、接收及实际处理质量。不得用库存余额再次调整外运，不得将废物输出作为采购产品展开。

原始采集及归一化条件：仅账本实际外运 kg；不作供应商展开，不贡献环境向量；cp_waste 保留归属保管量，不作第二库存修正。


有实际证据的条件性具体废物流；不设默认产生量或去向。

来源用途：GHG 仅支持一般生命周期及核算原则。具体废物身份、化学物、产生、保管及外运模型为作者条件候选，须实际工单材料、采样及保管证据；引用不证明该废物已发生或其处置路线。

- 选定流：未处理实木家具废物
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_wood)
  - 上限：max(H_waste_wood)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_wood
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 聚氨酯床垫泡沫废物（`waste_foam`）

必须执行的数量推导：以实际计量外运作为账本数量；按 cr_waste 区分产生量、暂存期初期末、接收及实际处理质量。不得用库存余额再次调整外运，不得将废物输出作为采购产品展开。

原始采集及归一化条件：仅账本实际外运 kg；不作供应商展开，不贡献环境向量；cp_waste 保留归属保管量，不作第二库存修正。


有实际证据的条件性具体废物流；不设默认产生量或去向。

来源用途：GHG 仅支持一般生命周期及核算原则。具体废物身份、化学物、产生、保管及外运模型为作者条件候选，须实际工单材料、采样及保管证据；引用不证明该废物已发生或其处置路线。

- 选定流：聚氨酯床垫泡沫废物
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_foam)
  - 上限：max(H_waste_foam)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_foam
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 分离的不锈钢废物（`waste_steel`）

必须执行的数量推导：以实际计量外运作为账本数量；按 cr_waste 区分产生量、暂存期初期末、接收及实际处理质量。不得用库存余额再次调整外运，不得将废物输出作为采购产品展开。

原始采集及归一化条件：仅账本实际外运 kg；不作供应商展开，不贡献环境向量；cp_waste 保留归属保管量，不作第二库存修正。


有实际证据的条件性具体废物流；不设默认产生量或去向。

来源用途：GHG 仅支持一般生命周期及核算原则。具体废物身份、化学物、产生、保管及外运模型为作者条件候选，须实际工单材料、采样及保管证据；引用不证明该废物已发生或其处置路线。

- 选定流：分离的不锈钢废物
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_steel)
  - 上限：max(H_waste_steel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_steel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 已脱除制冷剂的家用电器废物（`waste_eee`）

必须执行的数量推导：以实际计量外运作为账本数量；按 cr_waste 区分产生量、暂存期初期末、接收及实际处理质量。不得用库存余额再次调整外运，不得将废物输出作为采购产品展开。

原始采集及归一化条件：仅账本实际外运 kg；不作供应商展开，不贡献环境向量；cp_waste 保留归属保管量，不作第二库存修正。


有实际证据的条件性具体废物流；不设默认产生量或去向。

来源用途：GHG 仅支持一般生命周期及核算原则。具体废物身份、化学物、产生、保管及外运模型为作者条件候选，须实际工单材料、采样及保管证据；引用不证明该废物已发生或其处置路线。

- 选定流：已脱除制冷剂的家用电器废物
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_eee)
  - 上限：max(H_waste_eee)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_eee
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 瓷质器皿废物（`waste_porcelain`）

必须执行的数量推导：以实际计量外运作为账本数量；按 cr_waste 区分产生量、暂存期初期末、接收及实际处理质量。不得用库存余额再次调整外运，不得将废物输出作为采购产品展开。

原始采集及归一化条件：仅账本实际外运 kg；不作供应商展开，不贡献环境向量；cp_waste 保留归属保管量，不作第二库存修正。


有实际证据的条件性具体废物流；不设默认产生量或去向。

来源用途：GHG 仅支持一般生命周期及核算原则。具体废物身份、化学物、产生、保管及外运模型为作者条件候选，须实际工单材料、采样及保管证据；引用不证明该废物已发生或其处置路线。

- 选定流：瓷质器皿废物
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_porcelain)
  - 上限：max(H_waste_porcelain)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_porcelain
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 分离的钠钙玻璃废物（`waste_glass`）

必须执行的数量推导：以实际计量外运作为账本数量；按 cr_waste 区分产生量、暂存期初期末、接收及实际处理质量。不得用库存余额再次调整外运，不得将废物输出作为采购产品展开。

原始采集及归一化条件：仅账本实际外运 kg；不作供应商展开，不贡献环境向量；cp_waste 保留归属保管量，不作第二库存修正。


有实际证据的条件性具体废物流；不设默认产生量或去向。

来源用途：GHG 仅支持一般生命周期及核算原则。具体废物身份、化学物、产生、保管及外运模型为作者条件候选，须实际工单材料、采样及保管证据；引用不证明该废物已发生或其处置路线。

- 选定流：分离的钠钙玻璃废物
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_glass)
  - 上限：max(H_waste_glass)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_glass
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 瓦楞纸板废物（`waste_cardboard`）

必须执行的数量推导：以实际计量外运作为账本数量；按 cr_waste 区分产生量、暂存期初期末、接收及实际处理质量。不得用库存余额再次调整外运，不得将废物输出作为采购产品展开。

原始采集及归一化条件：仅账本实际外运 kg；不作供应商展开，不贡献环境向量；cp_waste 保留归属保管量，不作第二库存修正。


有实际证据的条件性具体废物流；不设默认产生量或去向。

来源用途：GHG 仅支持一般生命周期及核算原则。具体废物身份、化学物、产生、保管及外运模型为作者条件候选，须实际工单材料、采样及保管证据；引用不证明该废物已发生或其处置路线。

- 选定流：瓦楞纸板废物
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_cardboard)
  - 上限：max(H_waste_cardboard)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_cardboard
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 聚丙烯运输箱废物（`waste_pp`）

必须执行的数量推导：以实际计量外运作为账本数量；按 cr_waste 区分产生量、暂存期初期末、接收及实际处理质量。不得用库存余额再次调整外运，不得将废物输出作为采购产品展开。

原始采集及归一化条件：仅账本实际外运 kg；不作供应商展开，不贡献环境向量；cp_waste 保留归属保管量，不作第二库存修正。


有实际证据的条件性具体废物流；不设默认产生量或去向。

来源用途：GHG 仅支持一般生命周期及核算原则。具体废物身份、化学物、产生、保管及外运模型为作者条件候选，须实际工单材料、采样及保管证据；引用不证明该废物已发生或其处置路线。

- 选定流：聚丙烯运输箱废物
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_pp)
  - 上限：max(H_waste_pp)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_pp
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 回收的 R134a 废物（`waste_r134a`）

必须执行的数量推导：以实际计量外运作为账本数量；按 cr_waste 区分产生量、暂存期初期末、接收及实际处理质量。不得用库存余额再次调整外运，不得将废物输出作为采购产品展开。

原始采集及归一化条件：仅账本实际外运 kg；不作供应商展开，不贡献环境向量；cp_waste 保留归属保管量，不作第二库存修正。


有实际证据的条件性具体废物流；不设默认产生量或去向。

来源用途：GHG 仅支持一般生命周期及核算原则。具体废物身份、化学物、产生、保管及外运模型为作者条件候选，须实际工单材料、采样及保管证据；引用不证明该废物已发生或其处置路线。

- 选定流：回收的 R134a 废物
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_r134a)
  - 上限：max(H_waste_r134a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_r134a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 回收的 R32 废物（`waste_r32`）

必须执行的数量推导：以实际计量外运作为账本数量；按 cr_waste 区分产生量、暂存期初期末、接收及实际处理质量。不得用库存余额再次调整外运，不得将废物输出作为采购产品展开。

原始采集及归一化条件：仅账本实际外运 kg；不作供应商展开，不贡献环境向量；cp_waste 保留归属保管量，不作第二库存修正。


有实际证据的条件性具体废物流；不设默认产生量或去向。

来源用途：GHG 仅支持一般生命周期及核算原则。具体废物身份、化学物、产生、保管及外运模型为作者条件候选，须实际工单材料、采样及保管证据；引用不证明该废物已发生或其处置路线。

- 选定流：回收的 R32 废物
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_r32)
  - 上限：max(H_waste_r32)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_r32
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 碳酸钠清洗废水（`waste_ww`）

必须执行的数量推导：以实际计量外运作为账本数量；按 cr_waste 区分产生量、暂存期初期末、接收及实际处理质量。不得用库存余额再次调整外运，不得将废物输出作为采购产品展开。

原始采集及归一化条件：仅账本实际外运 kg；不作供应商展开，不贡献环境向量；cp_waste 保留归属保管量，不作第二库存修正。


有实际证据的条件性具体废物流；不设默认产生量或去向。

来源用途：GHG 仅支持一般生命周期及核算原则。具体废物身份、化学物、产生、保管及外运模型为作者条件候选，须实际工单材料、采样及保管证据；引用不证明该废物已发生或其处置路线。

- 选定流：碳酸钠清洗废水
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_ww)
  - 上限：max(H_waste_ww)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_ww
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：租赁支持及场所（`support`）

#### 输入

##### 产品流

###### 交流电（`support_power`）

必须执行的数量推导：实际租赁仓库及管理用电 kWh 乘 3.6 MJ/kWh；按 cp_support 完整驱动归属后用 cr_supplier。区分其他业务及闲置服务容量；排除准备及使用中已计电量。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


实际支持用电。

来源用途：GHG 仅支持一般功能参考单位、生命周期及分配原则。本卡具体配置、材料化学物、配方、排放、供应商边界及采集库存方法为作者条件要求，不是来源已核实经验数据或技术。实际发生、相容性及数量须声明的前景及供应商证据。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; 能量 `93a60a57-a3c8-11da-a746-0800200c9a66`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_support_power)
  - 上限：max(H_support_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 support_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 租赁仓库建筑建造（`depot_building`）

必须执行的数量推导：对规定完整建筑供应商参考使用有证据的原始建造材料质量 N0，按 cr_capital 使用相容的建筑面积时间容量；不得用归属面积代替完整原始建筑向量的规模。建造质量、向量或参考未知时保留缺口。

原始采集及归一化条件：除 Q 前归属本征 B；B 及正供应商 R 换为相容单位，仅一次展开 I=(B/R)*V，再仅一次贡献 I/Q；已归属 B 不施加新增份额。


自有场所建造未被采购占用服务覆盖；其他设施配置须具体卡片。

来源用途：GHG 仅支持一般功能参考单位、生命周期及分配原则。本卡具体配置、材料化学物、配方、排放、供应商边界及采集库存方法为作者条件要求，不是来源已核实经验数据或技术。实际发生、相容性及数量须声明的前景及供应商证据。

- 选定流：租赁仓库建筑建造
- 流属性/单位：质量 / kg；流属性和单位组 UUID 未解决
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_depot_building)
  - 上限：max(H_depot_building)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 depot_building
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| al_direct | 全部池 | 先拆分直接量。正共享池 B_pool 使用有物理依据的驱动，完整有限非负总体包括其他客户、失败或取消工作及闲置容量；分母 D>0，目标 d<=D，D 及全部驱动受有证据的实体池容量约束。B=B_pool*d/D 仅一次。零池可凭未发生证据绕过除法；未知正池不可归一化。租金或价格不自动成为物理分配依据。 | ghg-product-2011 |
| al_capital | 资产及义务 | 按 cr_capital 使用原始本征 N0，守恒剩余比例及剩余容量作为同阶段一起冻结。全部受益者及闲置份额之和等于阶段余额。寿命变更采用版本化完整重述或保留余量，并核对全部历史及本阶段过账；不得无核对追溯稀释，不得负余额或退役时未分配损失。未来处理义务使用其自有正的相容原始本征量、匹配受益者容量及情景替换。 | ghg-product-2011 |
| al_reuse | 复用及回收输出 | 复用、维修或回收材料不自动取得替代新品收益。配对内部转移保留批次负担，不形成新供给或排放。任何单独情景收益前须声明再生方法及下游产品边界；基线不扣除未核实替代。 | ghg-product-2011 |

## 8. 前景数据采集、计算与质量规则

采集结果交付约定：数量规则声明在参考流基准上的最终原生交换数量。流卡的必须执行数量推导及协议采集方法仍为规范要求，包含全部计算规则引用、换算、归属、库存平衡、原生量与展开向量区分及匹配Q。汇总规则标识交付结果基准，不声称原始观测已归一。供应展开得到独立环境清单向量，不得把它作为同一原生交换的实体分子重复记账。计量基准检查只核对已声明的最终基准，不证明所保留推导的算术、经验输入、适用性或科学批准。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | use | 已履行参考职责 | 合同职责及状态台账 | 承诺 ID；物品 ID；功能分层；配置；承诺容量及性能；起止时间戳；时区；故障及暂停区间；替换；数量；卫生及安全测试；实际使用暴露 | 将每个承诺物品时段关联实际有能力的资产及客户验收；裁剪至观察期，合并同一承诺重复重叠区间，移除不可用期，核查同时不相容承诺。替换延续同一承诺，不产生第二输出。 | s；h；Item(s) | 每个区间及事件 | 实际起止及观察期；UTC 经过秒数 | 供应者及承租人场所全部承诺物品及替换品 | cr_service；完整职责总体，各分层独立 Q | 合同；验收；状态测试；事件关联；重叠审计 |
| cp_assets | assets | 制造及原始资产库存 | 资产阶段、包装及义务台账 | 资产 ID；确切配置及物料表边界；原始 N0 及单位；供应商 R；初始数量；取得及历史过账状态；阶段 ID；f；历史与本阶段过账；剩余容量 C；起止；含闲置的全部受益者驱动 d；丢失或退役及后继 | 用实物登记与发票及供应商原始参考核对。阶段剩余负担及相应剩余容量一起冻结，采集实际时间或周转及有限非负驱动；变更寿命前核查全部过账。可复用箱使用原始 kg 及周转记录。 交付前必须执行的推导及核对：cr_capital 及 cr_obligations；份额不重复施加；原始资产与本阶段守恒 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | Item(s)；kg；item h；周转；无量纲 f | 取得、阶段修订及退役；区间过账 | 完整资产历史，观察与前瞻阶段分别记录 | 全部自有及复用物品；完整受益者 | 每参考流 | 供应商制造边界；原始实测数量及质量；寿命证据；完整历史过账及容量计划 |
| cp_subrent | assets | 采购租赁职责 | 外部租赁发票及覆盖登记 | 供应商；合同；配置；承诺 ID；采购 item h；R 及单位；供给区间；供应商已含阶段；排除项；重复自有资产时段 | 将发票量匹配实际供给相容区间及参考；核实制造、使用、维修、配送及处理是否已含。采购小时不得通过自有资产制造转换。 交付前必须执行的推导及核对：直接归属 B 后用 cr_supplier；每承诺时段一个供应所有者 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | item h | 每项供应职责 | 实际职责区间 | 全部分包供应者及其职责时段 | 每参考流 | 发票；接收职责；供应商边界及正的相容 R |
| cp_logistics | logistics | 有载及空载行驶 | 运单、地磅及路线记录 | 行程 ID；路段 ID；物品及外运 ID；货物总 kg；km；车辆及方式；有载或空载；全部货物份额；供应商空返及处理覆盖；接收事件 | 使用实测发货质量及线路距离；识别每路段装载状态及含失败配送的全部受益者。确认供应商参考单位及未含空载路段。 交付前必须执行的推导及核对：cr_freight；仅一次归属后按单位分别 cr_supplier 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg；t；km；t km；vehicle km | 每路段 | 实际配送及回收事件 | 全部路线及货物受益者 | 每参考流 | 重量；路线；发票；空载边界 |
| cp_preparation | preparation | 清洗、维修及一次性投入 | 仪表、化学品批次及维修工单登记 | 工单 ID；资产及承诺 ID；电表期初期末 kWh；水 kg 或体积及密度；确切化学品或部件；批次期初、新购、退回、转移、使用、损失及期末 kg；已过账状态；包装；全部受益者；供应商边界；废水采样及保管 | 读取独立仪表，称量实际批次与替换部件，保留配方及卫生记录。区分内部退回或回收与新供应，配对旧部件及废物 ID。缺少的实际化学品或部件须新增原子卡片。 交付前必须执行的推导及核对：cr_lots；cr_shared；cr_supplier；未来工单用 cr_obligations；水及溶质不重复 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kWh；MJ；kg；有密度证据的 m3 | 每工单、批次及仪表期 | 观察作业及另有证据的未来服务义务 | 全部清洗维修场所及受益者 | 每参考流 | 校准；批次保管及历史过账；供应商边界；卫生测试；废物关联 |
| cp_refrigerant | preparation | 按化学物区分的制冷剂质量及释放 | 气瓶、暂存、安装及回收四边界事件账 | 化学物及纯度；批次 ID；事件 ID；所有者；未用期初、采购、领出、未用退回、外退及期末；暂存期初、总领出、退回、实际充注及期末；安装期初、外部充注、库存充注、回收回用、带液设备调入调出、回收及期末；回收期初、回收、回用、产品外运、废物外运及期末；各边界实测空气与非空气损失；已过账及未过账子质量；实际废物责任 | 按化学物称量每事件，转移 ID 配对；关联设备序列号、发票及回收处理联单。独立证实空气释放及未排入空气的损失；安装使用泄漏交叉引用唯一释放所有者。总领出不等于实际充注。 交付前必须执行的推导及核对：cr_refrigerant；余额未解决；原生供应按 cr_lots；cr_shared 仅一次归属；基本空气流仅 B/Q 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | 每种化学物及边界的 kg | 每次充注、操作、回收、转移及释放 | 完整批次历史及观察事件 | 供应者、用户场所安装设备、气瓶及回收操作方 | 每参考流 | 校准秤；事件配对；充注序列；历史过账；独立释放及非空气外运证据 |
| cp_use | use | 功能使用及直接燃烧 | 使用仪表、职责日志及燃料碳账 | 承诺 ID；分层及配置；职责；kWh；水 kg 或体积及密度；丙烷批次质量及过账；燃烧质量；燃料碳；CH4、CO、其他碳、残留及捕集碳；实测总或净排气；供应商已含边界；全部用户 分批燃料碳源与碳含量、各来源氧化及捕集量、净排放测量边界、净排放中化石份额及依据。 | 计量实际功能特定的能源及水，区分待机及其他家庭用途。核对燃料供应、库存、燃烧及碳形态；缺失非 CO2 排放为需独立原子卡片的证据缺口，不得为零。 交付前必须执行的推导及核对：cr_lots；cr_shared；cr_carbon；采购产品 cr_supplier，直接排放 B/Q 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 按来源核对各股净排放与同边界总量。 | kWh；MJ；kg；kgC；kgCO2 | 每职责及仪表或燃料事件 | 观察使用；未来使用另标情景 | 全部所供功能及负责用户场所 | 每参考流 | 仪表；性能测试；碳及燃烧分析；总、净及捕集区分 |
| cp_waste | retirement | 废物产生、保管及外运 | 废物保管及外运联单 | 废物 ID；化学物或材料及配置；来源工单及资产；责任；期初库存；产生；接收；直接非废物转移；实测外运；期末库存；路线及保管方；含水；采样组成 | 在保管边界称量实际外运；独立核对产生及储存质量；区分废水湿 kg 与组分 kg、安装残余充注与回收废物。证明外运不要求已完成处理。 交付前必须执行的推导及核对：cr_waste；账本输出不展开；实测外运不作库存修正 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg；明确干湿及组分基准 | 每产生、储存及外运事件 | 观察及继承期初废物分别记录 | 全部废物保管方及所有者 | 每参考流 | 秤及联单；库存核对；组成；转移 ID 配对及责任 |
| cp_treatment | retirement | 实际自有处理及未来义务 | 处理接收及完成记录 | 外运 ID；处理事件 ID；产生工单 ID 及产生期间；外运、接收及实际处理日期；历史负责受益者及 Q；当期运营或耐用资产义务分类；所有者；实际路线及技术；接收及实际处理 kg；进料组成、含水及脱除边界；供应商 R、单位及向量；已含残渣、废液及空气；未覆盖去向；先前实际及情景过账与覆盖数量；期初暂存废物及待处理状态；受益者容量 | 独立于外运取得已完成处理证据；将期初暂存废物追溯至产生工单及期间、负责受益者及 Q、历史实际及情景覆盖。归属前区分当期运营工单处理与耐用资产全寿命义务。核查实际技术与化学相容性及全部残渣。未知下游去向为缺口，不得推定填埋；候选行不证明路线。未来义务另取证，实际处理可得时替换先前情景。 交付前必须执行的推导及核对：cr_treatment_responsibility：直接当期工单 B 不变，共享当期工单池仅一次 cr_shared；暂存历史结清产生责任及历史过账；仅耐用资产全寿命义务用 cr_obligations；再仅一次 cr_supplier，不二次施加全寿命份额；实际替换对应先前情景 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | 匹配供应商进料的已处理 kg；无量纲阶段份额 | 每处理及情景修订 | 区分实际期间、已完成寿命及前瞻寿命 | 全部负责受益者及处理运营方 | 每参考流 | 处理证明；供应商进料、参考及残渣边界；责任；版本化情景替换 |
| cp_support | support | 支持电力及场所资本 | 仓库仪表、职责驱动及建造台账 | 期间；电表 kWh；原始建筑质量 N0 及供应商 R 和边界；f；阶段 C；建筑面积及经过 h；完整受益者及闲置；直接归属；继承向量基准 | 独立计量支持；采集实际平面图、建造参考及所有占用及闲置面积时间。直接归属绕过第二份额。实际采购办公、信息技术、热力及运输服务需新具体原子卡片及相容供应商边界。 交付前必须执行的推导及核对：期间电力 cr_shared；建筑 cr_capital；cr_supplier；继承向量 cr_inventory 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kWh；MJ；kg；m2 h | 仪表区间及阶段事件 | 完整阶段或历史及观察支持期间 | 全部场所及所支持业务与闲置受益者 | 每参考流 | 校准；完整驱动核对；原始建造参考及历史 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| cr_service | 参考输出及全部 B 分母 | 每功能及配置分层定义一个性能及容量固定的承诺物品。对每唯一承诺及独立供给数量 n 合并经核实可用的半开区间 [start,end)，裁剪至 [T0,T1)，排除故障及暂停，约束实体资产并发。Q=sum(n*经过秒)/(3600 s/租赁小时计数包)。实际使用是独立驱动，不是可用性分母。使用 UTC 经过秒，保留实际闰日及历时；日月不得假定固定小时。归一化 Q 必须有限且 >0；Q=0 保留全部负担在零输出池，Q 未知阻断。 | 合格区间秒; 承诺数量; 分层; 故障; 替换 | Q Item(s)，一件计数包=一合格承诺物品小时 | ghg-product-2011 |
| cr_shared | 期间投入及直接基本流池 | 本征单位转换后直接归属 B 保持不变；否则 B=B_pool*d/D，D 为全部受益者、闲置及失败驱动之和。B_pool 有限且 >=0，0<=d<=D，正池 D>0；明确证实零池可绕过。B 不得再施加资产或行程份额。 | 本征池; 直接归属状态; 完整驱动 | 带原始单位的归属本征 B | ghg-product-2011 |
| cr_capital | 原始资产、箱及场所 | 要求有限 N0>0 及有限供应商 R>0；N0 为与 R 相容的原始制造本征量。阶段期初 f=1-sum(此前全部原始等价过账)/N0，0<=f<=1。f 与完整剩余容量 C>0 一起冻结；本阶段有限非负且互斥驱动之和等于 C，目标 d<=C。B=N0*f*d/C。本阶段余额=N0*f-sum(本阶段 B)；退役或丢失先扣本阶段过账，再把余额分配给完整负责受益者及闲置。完整历史之和等于 N0；寿命新修订守恒当前余额及匹配剩余容量，或新版本重述全部相关受益者。不得从环境向量反推本征 N0；原始建筑规模及原始箱 kg 保持固定。 | N0; R; 历史过账; 阶段 f; C; 全部 d; 本阶段过账; 退役 | 原始等价本征 B，尚未除 Q | ghg-product-2011 |
| cr_obligations | 维护替换及退役义务 | 仅适用于有证据的耐用资产全寿命义务，不因废物暂存或延后处理而适用。当期运营废物按 cr_treatment_responsibility。全寿命义务有自有且有证据的本征总量 L0、单位、供应商边界、历史过账及情景、完整负责寿命容量。按 cr_capital 式守恒阶段余额把本征 L0 归属匹配受益者后再除 Q，必要时版本化重述历史受益者。期间实际处理结清或替换相应情景，或计版本化差额；不得实际加情景，也不得全部全寿命义务压入本期输出。L0、职责总体或未来路线缺失保留缺口或情景，不得为零。 | L0; 原始及剩余容量; 受益者历史; 实际及情景处理 ID | 与 Q 总体匹配的归属本征义务 B | ghg-product-2011 |
| cr_lots | 新增消耗品、燃料及原生制冷剂 | 每化学物或材料及已过账和未过账批次：期初+新增接收+配对内收=使用+不可逆损失或废弃+外部未用退回+配对内发+期末。拆分及转移保留各子质量及历史上游过账。新增上游供给计此前未过账的使用或充注质量，加未过账不可逆损失或废弃；已过账使用或回收不产生新制造。净供应扣除的外部未用退回不得另作为输出收益。仅质量库存平衡不能证明历史负担。 | 化学物批次质量; 配对 ID; 过账标记; 使用损失退回量 | 新增上游本征 B 及独立核对库存损失 | ghg-product-2011 |
| cr_refrigerant | R134a 及 R32 各边界 | 每确切化学物使用四个独立 kg 平衡。未用：U0+采购+未用退回=U1+总领出+外退+air_U+nonair_U。暂存：S0+总领出=S1+未用退回+实际库存充注+air_S+nonair_S。安装：E0+实际库存充注+直接外充+回收回用+带液设备调入=E1+带液设备调出+转回收+air_E+nonair_E。回收：H0+转回收+回收接收=H1+回收回用+回收产品外运+回收废物外运+air_H+nonair_H。各空气项须独立证实；非空气项包括独立计量且交予废物保管方的未排入空气泄漏及处置。配对事件 ID 使内部转移跨账相等；总领出不同于实际充注。每项仅一次；无法解释余额保留缺口。回收产品外运及回收废物外运保管记录分开：产品外运携带已有负担，实际发生时须有确切产品输出卡，不自动取得收益。全部空气事件仅过账到按化学物区分的准备过程释放卡；废物外运进入对应化学废物卡并有唯一负责处理所有者。全部外充、库存充注及未过账损失按 cr_lots；制造已含初装及历史已过账回收不重复上游供应。 | U0; U1; S0; S1; E0; E1; H0; H1; 充注及转移配对事件; 独立空气及非空气项; 批次历史过账 | 闭合的按化学物账本，上游 B、直接空气 B 及废物 B 分开 | ghg-product-2011 |
| cr_freight | 公路行驶量 | 有载本征 B=sum(归属货物 kg/1000 kg每t * 实际有载 km)。空载本征 B=sum(实际未覆盖 vehicle km * 因果路段份额)。分别保留 t km 与 vehicle km，份额仅一次，线路受益者完整；供应商已含燃料不得另计。 | 货物 kg; 有载 km; 未覆盖空载 vehicle km; 份额及覆盖 | 独立本征货运及空载 B | ghg-product-2011 |
| cr_carbon | 直接丙烷 CO2 | C_air 定义为实际以 CO2 排入空气的碳，C_cap 为独立捕集碳；kgC输入=C_air+kgC在CH4+kgC在CO+kgC其他排气+kgC残留+C_cap，各去向互斥。直接化石 CO2=C_air*44/12。若改用独立实测捕集前总 CO2，仅一次扣除 C_cap*44/12；不得将捕集 kgC 直接从 kgCO2 扣除。实测净排气直接过账，不再次扣捕集。其他实际 CH4、CO 及排放须独立卡片和身份依据。 化石 CO2 行仅接收化石源净排放。按来源核算实际氧化为 CO2 的化石碳，折算后仅扣一次同源捕集量。实测量或因子已限定化石净排放时直接采用。对混合净烟气，以净 CO2 总质量乘有证据的净排放化石份额（0 至 1），生物源另列。不得直接套用燃料混配比、再次扣除捕集或重复分配。 | 燃料碳 kgC; 互斥碳去向; 总净及捕集证据 | kg 单位本征直接化石 CO2 B；未列排放缺口明确 | ghg-product-2011 |
| cr_waste | 废物保管及实际处理 | 废物期初+产生+接收=期末+实测外运+其他有记录保管转出；先量外运，平衡仅核对。处理期初待处理+接收进料=实际已处理+期末待处理+有记录拒收及转移；关联不同事件日期、质量、含水及回收产品分离。产生、外运、接收及处理不得等同。湿废水与所含溶质 kg 是不同表达，不作为可相加已处理质量。库存核对变化不改变实际外运。 | 产生; 库存; 实际外运; 接收及实际处理; 保管 ID | 账本外运 B 及互斥自有实际处理 B | ghg-product-2011 |
| cr_treatment_responsibility | 实际处理及暂存废物 | 展开前分三支。(1) 当期运营废物属于产生工单及期间：直接已归属处理 B 绕过全寿命分配；共享运营池按 cr_shared 以完整因果受益者仅分配一次。(2) 期初暂存废物或待处理进料保留原产生工单及期间、责任及匹配 Q、保管数量、历史实际及情景过账。延后实际处理替换或结清先前情景，或按同一历史责任计版本化差额；历史实际覆盖不再次过账，历史 B 不得除以无关本期 Q。外运日期不改变产生归属。(3) 仅独立有证据的耐用资产全寿命义务按 cr_obligations，使用自有 L0、守恒余量及完整匹配容量，之后展开。各分支实际处理量与外运、待处理及情景互斥；再仅一次 cr_supplier。 | 实际处理 kg; 产生工单及期间; 负责历史 Q; 期初暂存及待处理; 历史实际及情景过账; 运营因果驱动; 独立耐用资产 L0 及容量 | 归属本征处理 B 及匹配本期或历史 Q，含情景结清 | ghg-product-2011 |
| cr_supplier | 采购产品及自有实际处理投入 | 选择除 Q 前展开：I_j=(B_j/R_j)*V_j，B_j 为归属本征交换，R_j 为正有限且单位相容、进料及配置相同的供应商参考，V_j 为每 R_j 环境向量。B 与 R 仅一次换成同单位，仅展开一次，然后 I_j/Q。已归属 B 绕过新增份额。不得把 I 回输入为本征 B，或展开前后各除 Q 一次。 | 归属本征 B; 相容正 R; 已含阶段 V; Q | 已展开向量 I，再贡献 I/Q | ghg-product-2011 |
| cr_inventory | 有类型的最终清单 | 每个结果仅对应一个匹配负责受益者及期间 Q；属于另一 Q 的历史处理在相应历史结果及版本结清，不得混入本期求和。I_perQ=[互斥采购产品展开 I_p 之和+互斥自有处理展开 I_t 之和+归属但未归一化的继承已展开向量 I_h]/Q + 直接采集归属基本流 B_e/Q 之和。已归一化且相容的继承向量 J_h 直接加 J_h，不再次除法或展开。I_p/I_t 保留实际与前瞻义务标记：前瞻供应、维护及处理仅能以明确有证据且先归属后展开的本征义务进入，与同一时段实际覆盖互斥，实际到达时替换或核对。参考输出及废物外运账排除。继承参考、分配或归一化基准未知时阻断使用。实际处理证据替换或结清对应先前待处理情景，或按同一责任基准计版本化差额；预测不得替换实际证据，也不得与其相加；披露未建模路线、化学物及不完整全寿命义务。 | I_p; I_t; 有明确基准的 I_h 或 J_h; B_e; Q; 边界账本 | 每合格租赁小时计数包的有类型环境向量及缺口 | ghg-product-2011 |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |


### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| dq_identity | 全部选定交换 | 核实确切配置、化学物、供应商边界及官方流属性单位链；计数 UUID 仅证明计数。未核实身份留空并在 manifest 点名；不使用泛化替代。 | 官方对象直读及收据；产品规格；相容供应商 R |
| dq_complete | 全部功能及条件发生 | 维护完整功能及材料发生矩阵，含床垫卫生、非电器具、厨餐具及装饰品。未发生须证明；实际缺失化学物、部件或去向成为具名原子卡片或缺口。一分层缺数据不能默默缩窄类别。 | 合同配置矩阵；检查；化学规格；废物路线及缺口登记 |
| dq_temporal | 全部阶段及情景 | 核对期间 Q、实体职责、寿命容量及相同受益者份额。保留原始取得及历史过账；未来义务使用证据或有不确定性的情景，不采用 JRC 历史默认寿命。 | 版本化完整历史及阶段账；情景替换及职责核对 |
| dq_measure | 全部数量 | 要求校准、有限非负原始量、相容单位及完整库存保管平衡。制冷剂无法解释余额不是空气排放；未确认处理路线不是已处理。声明采样、检出限及不确定性。 | 仪表秤校准；样品；事件 ID；守恒算例及供应商参考 |

### 量纲及守恒算例（合成数值，不是经验默认）

同一承诺覆盖 [0 h,5 h)。资产 A 在 [0 h,2.5 h) 可用，替换资产 B 在 [2 h,5 h) 可用：原始时长分别为 2.5 h 和 3 h，重叠 [2 h,2.5 h) 为 0.5 h，故并集=2.5+3-0.5=5 h，Q=5 包。这是一个替换承诺，不是 5.5 或 10 包。确有两把独立椅各自承诺 [0 h,5 h) 时，同座具分层 Q=10。不可用区间 [3 h,4 h) 从第一承诺并集移除 1 h，得到 Q=4；失败准备负担仍留在完整池。

原冰箱 N0=1 件，历史已过账 0.30 件等价。修订阶段 f=0.70，C=(2 个独立未来 6 h 时段)+8 闲置 h=20 item h，两者一起冻结。目标原始职责 d=3 h，B=1*0.70*(3/20)=0.105 件。其他负责职责及闲置份额之和 0.595 件。本阶段已过账 0.105+0.175=0.280 件后退役，余额=0.70-0.280=0.420 件，不是 0.70 或 1-0.280；按有记录的完整负责历史或重述分配。原始总量=0.30+0.280+0.420=1。一原始 12 kg 复用箱，历史过账 3 kg 等价，f=0.75；阶段容量 30 次、目标 6 次，制造=12*0.75*6/30=1.8 kg 等价，不是每次租赁损失 12 kg。

全寿命退役义务 L0=30 kg 处理已过账 10 kg。剩余 20 kg 与容量 40 item h 冻结；目标 6 item h 获得 3 kg 本征义务。实际退役 28 kg 通过版本化受益者重述或同历史分配总 -2 kg 差额替换原 30 kg 情景，不是额外 +28 kg，也不是全部 28 kg 除本期 Q。

新未过账 R134a 批次 5 kg，总领出 2 kg。暂存退回未用 0.3 kg、充注 1.5 kg、独立实测空气排放 0.1 kg、非排放废物外运 0.1 kg：2=0.3+1.5+0.1+0.1。未用库存期末 3.3 kg，保留未过账状态；新增上游计 1.7 kg，而非总领出 2。安装设备期初已过账 4 kg，接收库存充注 1.5、直接外部未过账 0.4、已过账回收回用 0.2，再独立排放 0.05、回收 0.6、非空气转废物 0.15、期末 5.3：4+1.5+0.4+0.2=5.3+0.05+0.6+0.15。回收期初 0.5，接收 0.6，回用 0.2、外运 0.3、排放 0.02、独立计量非空气损失外运 0.03、期末 0.55：1.1=0.2+0.3+0.02+0.03+0.55。总新增供应=1.7+0.4=2.1 kg；直接空气=0.1+0.05+0.02=0.17 kg，仅过账一次。非空气外运=0.1+0.15+0.3+0.03=0.58 kg，须有事件 ID 及负责处理证据；外运不证明处理已完成。剩余新旧气保留实际批次状态。

运营性碳酸钠废水算例：十月工单 A 产生 6 kg，10 月 10 日外运 4 kg，其中 3 kg 于 10 月 12 日实际已处理，1 kg 留在运营方待处理，2 kg 仍在租赁场所暂存。工单 A 的历史 Q_A=4 包，其剩余 3 kg 情景标记同一责任。十一月工单 B 产生 10 kg。11 月 3 日实测外运 9 kg（A 历史暂存 2 kg 加 B 的 7 kg），B 留在场所 3 kg：期初2+产生10=外运9+期末3。11 月 5 日运营方实际处理 8 kg（A：历史暂存2+历史待处理1；B：5），B 留下待处理 2 kg：期初待处理1+接收9=实际8+期末待处理2。A 新实际 3 kg 在 Q_A 上结清原 3 kg 情景，不再次过账此前实际 3 kg，不施加全寿命容量。B 直接实际 B=5 kg 绕过全寿命分配；Q_B=8 包且供应商每 2 kg 向量为 V 时，贡献 (5/2)V/8=0.3125V/包。A 的替换实际向量 (3/2)V/4=0.375V/包归属历史 Q_A，替换相等先前情景，不与其相加。不得将十一月全部已处理 8 kg 除 Q_B。B 的运营方待处理 2 kg 加场所库存 3 kg 保留为明确待处理缺口或情景，不是已完成处理。共享运营池则应按完整因果工单驱动仅分配一次。日期仅说明事件分离，不是经验比例。

期间电表为 25 kWh。完整 15 h 中目标驱动 6，得到本征 B=25*3.6*6/15=36 MJ。供应商 R=3.6 MJ、每 R 向量 V，I=10V，再除 Q=4 包得到 2.5V/包。已归一化继承向量 0.8V/包仅加一次，得 3.3V/包，不再次除法。有载 180 kg 运 40 km 得 7.2 t km；实际未覆盖空载 12 vehicle km 保持为 12 vehicle km（1/3 因果目标份额得 4 vehicle km），不作 19.2 混合单位相加。废物期初 3 kg，产生 14，实测外运 11，期末 6；外运仍为 11。若此外运仅 8 实际已处理，则 3 kg 待处理，不另加 11 kg 处理。

燃烧算例中，输入 6 kgC 分为实际排放 CO2 中 5 kgC、CO 中 0.3 kgC、CH4 中 0.2 kgC、保留残留 0.5 kgC，总和为 6。直接 CO2=5*44/12=18.333 kg。CO 和 CH4 需各自实测原子排放，不能假定完全氧化。已排除捕集的净排气实测值不再扣除。数值仅测试量纲及守恒。

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| va_reference | 参考输出 | 拒绝缺少必需限定、归一化 Q 非正或未知、不相容功能混池、重复承诺职责、容量超约或不可用小时计作交付。零输出负担仍可见。 | ghg-product-2011 |
| va_inventory | 每卡及协议 | 要求具体原子交换、正确过程自有 cp 引用、化学及功能发生证据与精确身份缺口。核查供应商阶段不重复、自有及转租时段不重叠、无重复份额、重复除 Q、废物输出供应商展开或继承向量再展开。 | ghg-product-2011 |
| va_conservation | 库存资本制冷剂及处理 | 拒绝负或非有限阶段余额、不完整受益者容量、冻结余量及容量不匹配；分别核查原始及本阶段过账。要求四个化学账及配对事件、独立空气及非空气去向和唯一释放所有者。实测外运不因核对改变；待处理、实际处理及未来义务核对且不重复。 | ghg-product-2011 |
| va_completeness | 研究声明及输出 | 报告已做、跳过、错误、警告及未解决身份、路线、未来负担。替代分层数据、实际非 CO2 燃烧排放、电池或化学链、下游残渣缺失使相关全寿命范围不完整。人工代数审核不是科学批准、语义验证或发布。 | ghg-product-2011 |
| verify_fossil_origin | co2_air | 缺少化石来源证据时将化石 CO2 数量标为未解决，不得把未分源总量全部记为化石排放。 | ghg-product-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | background_dataset |
| allowed_use | 适用性审核后，用作下游研究中功能、质量、时长计数包及已含生命周期阶段相同的具体家用物品租赁投入 |
| excluded_use | 通用家具家电代理；跨功能排名；单纯产品制造销售；操作或融资服务；身份及未来负担未解决时声称科学批准或范围完整 |
| required_metadata | 全部必需限定；类别配置；Q；观察及模式；供应商参考边界；资产批次历史；实际及情景义务；边界责任 |
| required_quality_disclosure | 身份支撑缺口；跳过化学路线基本排放；不确定性及来源年代；历史过账容量核查；实际处理覆盖；有限代数审核范围 |
| update_trigger | 新配置化学功能；供应商边界或使用改变；实测寿命退役；实际处理替换情景；官方身份解决；新一手方法依据 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | PDF396—397及400—402：73部门、732组、完整73230及邻类范围；仅分类 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011). https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | PDF29—33、38、64—65：功能参考服务单位、生命周期及分配原则；仅温室气体。具体租赁库存阶段方程为自定规则，不是来源规定公式 |
| jrc-furniture-2017 | official_guidance | Donatello S., Gama Caldas M., Wolf O., Revision of EU GPP criteria for Furniture, Technical Report, Final version (August 2017), JRC107824, EUR28729EN, doi:10.2760/14246. https://susproc.jrc.ec.europa.eu/product-bureau/sites/default/files/contentype/product_group_documents/1581683289/TR_Furniture_Final_05_09_2017.pdf | PDF1—2、18—21、23—26、113—116：家具床垫范围、材料制造包装配送使用及末端、翻新与按状态收运。采购标准范围更窄；不采纳现行法律声明、经验量、复用比例、收益或通用使用可忽略假设 |
| jrc-appliances-2019 | official_guidance | Reale F. et al., Consumer Footprint - Basket of Products indicators on Household appliances (2019), JRC116704, EUR29758EN, doi:10.2760/964701. https://eplca.jrc.ec.europa.eu/uploads/Consumer_BoP_appliances.pdf | PDF1—2、5—9、19—26：研究背景限制、材料部件制造、包装配送、功能能源水洗涤剂、维修及分开的末端系统。历史欧盟研究，不是完全 EF 符合或完整 UN 子类。不采用物料表、1%替换、时空运输使用寿命收运再生默认、填埋假设或自动收益；实际路线卡为自定条件候选 |
