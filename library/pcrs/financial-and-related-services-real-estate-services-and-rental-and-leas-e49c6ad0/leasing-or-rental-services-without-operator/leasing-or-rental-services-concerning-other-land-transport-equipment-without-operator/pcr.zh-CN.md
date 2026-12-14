---
status: candidate
content_maturity: authored_methodology
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-other-land-transport-equipment-without-operator
language: zh-CN
sync_with: pcr.en-US.md
---

# 其他陆路运输设备不配操作人员的租赁服务


## 1. 范围与适用性

本跨供应商类别覆盖摩托车、旅居挂车与自行式旅居车、客车及其他公共交通型客运车辆、其他陆路运输设备、人力或畜力客运车的不配驾驶员或操作人员的非融资性租赁。按实际提供的设备及功能分类，不以品牌、单一客车型号或承租人行业界定。机动、无动力或被牵引、具有居住功能的分层均属于本类别，但不得当作功能相同的单位混合。[un-cpc-2025]

排除配操作人员的客运、融资租赁、自行车和滑雪板（CPC73240），以及属于相邻类别的小汽车或轻型厢式车、货运车辆、铁路车辆、船舶和航空器。设备租赁的产出是可用性，并非配操作人员的运输或住宿夜服务。单独出售的维修不是租赁产出，但维持本租赁所需的维护应纳入其生命周期清单。出租方不雇驾驶员不代表实际使用没有负荷。[un-cpc-2025]

欧盟委员会车辆资料仅对其选定道路车辆（含公交客车和长途客车）的生命周期阶段筛查及效用、尺寸分层提供支持，不验证摩托车、旅居居住功能、人力或畜力牵引的因子。这些功能仍在类别内，但须有配置专属的原始清单，分别记录牵引服务及居住辅助运行。缺少动物繁育、饲料与粪污、旅居烹饪供暖与卫生设施或其他设备证据属于明确的完整性缺口，不是零值，也不自动排除该功能。本规则不规定类别质量、寿命、利用率、排放或回收默认值。[ec-vehicle-2020]


## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-other-land-transport-equipment-without-operator |
| classification_refs | CPC 3.0 73114; exact 语义范围提案；映射接受另行进行 |
| covered_products | 第1节所列全部设备及功能分层，跨供应商适用 |
| excluded_products | 配操作人员运输；融资租赁；自行车或滑雪板；相邻设备类别 |
| representative_product | 一种明确配置设备的不配操作人员合格可用性供给 |
| production_route | 购置或租入设备；整备；交付可用性；采集实际使用；维护；归还或调位；翻新；退役 |
| market_state | 可重复使用的可运行设备租赁，披露捆绑责任及辅助功能 |


## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 提供规定且合格的陆路运输设备配置，不配操作人员 |
| How much | 一个可用性服务单位等于24实际车辆小时；允许准确的分数单位 |
| How well | 设备在合同上可用；声明座位或乘员、无障碍、适用的续航或载荷、动力及居住设施；未经证实不得跨分层等同 |
| How long or cycle | 每参考单位24实际小时；实际裁剪区间台账确定Q |
| reference_flow_link | rental_output |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 其他陆路运输设备不配操作人员租赁可用性，24实际车辆小时 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 设备及功能分层; 配置与容量; 动力或牵引方式; 居住设施; 供应方地域与技术; 观察期及时间区; 可用性及停用证据; 实际距离与使用特征; 资本寿命与容量阶段; 生命周期时间范围及未来责任; 捆绑维护及下游归属 |

已验证的数量属性不验证服务流身份，也不意味着任意一辆车等于24小时。24小时服务定义及采集的Q建立该换算；参考服务UUID仍未解决。限定信息须保存在数据集元数据中。座位小时、客公里、预订、付款、日历日或住宿夜均不能替代Q。


## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | Rule |
| --- | --- | --- | --- | --- |
| availability_basis | 参考服务 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Q=与实际实物设备关联的合格承诺责任位小时之和/24。一个责任位承诺一辆可独立使用且配置明确的车；多车承诺须拆为可识别责任位。同一责任位的原车、替代车和备用车重叠区间取并集：为同一承诺同时交接或备车不产生第二项产出。任一时刻，同一实物设备最多使一个此类责任位合格；同时承担不相容承诺或重复预订时，在实际交付及可用性证据解决冲突前，阻止计算受影响Q。只有独立供给的实物设备及合格可用性证据支持时，真正独立的责任位才分别计数。裁剪至[观察期开始,观察期结束)，实际秒数/3600。保留时区及夏令时变化；闰日按实际秒数计。已支付且可用但未使用的保留可用性计入；暂停、失败、取消而未履行的区间不计。Q必须有限且为正；Q=0时仍保留全部原车、替代、备用及失败负荷，并阻止归一化。 |
| native_units | 资本及采购量 | 配置专属属性 | Item(s); kg; MJ; h | 原生数量、实测质量和服务参考量分别保留。不假定设备质量或寿命；密度、含水率和能量换算要求实测原始基准。仅对电能使用kWh*3.6=MJ。车辆公里与客公里要求各自实际行程与乘员分母；不得通过它们换算Q。 |


## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 具有完整原始制造或承继生命周期证据及既往分配状态的可重复使用设备 |
| starting_condition_role | foreground_collection_start |
| product_classification_scope | CPC 3.0 73114 |
| recursive_input_rule | 同类别转租是采购的合格可用性服务，保留其原始Q及供应商覆盖；在已验证供应商清单处终止递归，不重复加入其已覆盖设备或使用负荷 |
| upstream_dataset_requirement | 准确设备、材料、能源及服务配置，原始正参考量R、技术地域时间及阶段覆盖；原生归属后仅展开一次 |
| disclosure | 报告原始资产、二手取得历史、出租方承租方及供应商边界、使用维护与报废责任、证据缺口、排除项及所选时间范围 |

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_full | 全部设备及辅助功能 | 纳入设备及替换件的原料开采和制造、车场与充电配套基础设施、整备清洗、预订管理、交付调位与归还、承租人实际使用（含能源及非燃料排放）、因果相关的牵引或畜力、旅居生活辅助运行、维护翻新及最终处理。第三方运行和承租人支付的能源仍须凭证据一次归属于租赁功能。日常个人饮食及无关旅游采购不自动作为租赁投入；必要的增量活动须有因果采集及具体卡片。不得照搬欧盟研究特有的道路或基础设施排除。 | `ec-vehicle-2020`; `ghg-product-2011` |
| boundary_horizon | 全部生命周期时间范围 | 声明观察期清单、已完成全寿命清单或前瞻全生命周期清单。仅观察期不足以建立全生命周期完整性。在匹配各自Q之前，将全寿命维护、替换与退役责任分配至全部责任受益者，不把退役负荷全部记入发生年度。未来责任要求配置专属的有据情景及不确定性；缺失责任保持为缺口。实际处理替代既有情景或通过一次版本化差额调节。 | `ec-vehicle-2020`; `ghg-product-2011` |
| boundary_atomic | 全部实际配置 | 下列卡片是具体的有条件候选，不是普遍完整物料表。按配置举证发生或不存在。任何实际其他燃料、制冷剂、清洗化学品、轮胎刹车道路磨损环境介质、旅居灰水、摩托车旅居挂车或客运车报废路线、动物饲料粪污繁育，或供应商向量外残渣，都须有单独原子卡片、协议及未解决身份或缺口，才能声称清单完整。无动力客运车可以举证没有燃料，不能把全部负荷记零。 | `ec-vehicle-2020`; `ghg-product-2011` |
## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| assets | 车队及配套资本 | required | 举证各条件交换的实际范围或不存在 | foreground | 原生B；仅在最终归一化时使用Q |
| operation | 设备实际使用及调位 | required | 举证各条件交换的实际范围或不存在 | foreground | 原生B；仅在最终归一化时使用Q |
| maintenance | 整备、维护及居住辅助运行 | required | 举证各条件交换的实际范围或不存在 | foreground | 原生B；仅在最终归一化时使用Q |
| endoflife | 废物交接及实际处理 | required | 举证各条件交换的实际范围或不存在 | foreground | 原生B；仅在最终归一化时使用Q |
| rental | 合格租赁可用性 | required | 举证各条件交换的实际范围或不存在 | foreground | Q |

### 过程：车队及配套资本（`assets`）

#### 输入

##### 产品流

###### 摩托车（`motorcycle`）

仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：摩托车
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：按capital_phase，原生B=N0*f_phase*d_target/C_phase；不得反算环境向量。使用原始完整配置参考量，排除向量内已含替换件。S*(B/R)/Q仅一次；不得再次按行程或乘员分配。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`

###### 客车（`bus`）

仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：客车
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：按capital_phase，原生B=N0*f_phase*d_target/C_phase；不得反算环境向量。使用原始完整配置参考量，排除向量内已含替换件。S*(B/R)/Q仅一次；不得再次按行程或乘员分配。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`

###### 自行式旅居车（`motorhome`）

仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：自行式旅居车
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：按capital_phase，原生B=N0*f_phase*d_target/C_phase；不得反算环境向量。使用原始完整配置参考量，排除向量内已含替换件。S*(B/R)/Q仅一次；不得再次按行程或乘员分配。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`

###### 旅居挂车（`caravan`）

仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：旅居挂车
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：按capital_phase，原生B=N0*f_phase*d_target/C_phase；不得反算环境向量。使用原始完整配置参考量，排除向量内已含替换件。S*(B/R)/Q仅一次；不得再次按行程或乘员分配。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`

###### 人力客运车（`handcart`）

仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：人力客运车
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：按capital_phase，原生B=N0*f_phase*d_target/C_phase；不得反算环境向量。使用原始完整配置参考量，排除向量内已含替换件。S*(B/R)/Q仅一次；不得再次按行程或乘员分配。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`

###### 马拉客运车（`horsecarriage`）

仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：马拉客运车
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：按capital_phase，原生B=N0*f_phase*d_target/C_phase；不得反算环境向量。使用原始完整配置参考量，排除向量内已含替换件。S*(B/R)/Q仅一次；不得再次按行程或乘员分配。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`

###### 租赁车场建筑（`depot`）

仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：租赁车场建筑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：按capital_phase，原生B=N0*f_phase*d_target/C_phase；不得反算环境向量。使用原始完整配置参考量，排除向量内已含替换件。S*(B/R)/Q仅一次；不得再次按行程或乘员分配。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`

###### 电动汽车充电站（`charger`）

仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：电动汽车充电站
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：按capital_phase，原生B=N0*f_phase*d_target/C_phase；不得反算环境向量。使用原始完整配置参考量，排除向量内已含替换件。S*(B/R)/Q仅一次；不得再次按行程或乘员分配。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：设备实际使用及调位（`operation`）

#### 输入

##### 产品流

###### 车用柴油（`diesel`）

必须执行的数量推导：按purchase_balance采集原生数量、库存及既往记账转换和因果互斥归属，得到B。已归属量跳过分配。采用正且单位相容的供应商原始R；S*(B/R)/Q仅一次；不得将已展开I作为原生B反馈。

原始采集及归一化条件：每参考流


仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：车用柴油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_operation`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel)
  - 上限：max(H_diesel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 车用汽油（`gasoline`）

必须执行的数量推导：按purchase_balance采集原生数量、库存及既往记账转换和因果互斥归属，得到B。已归属量跳过分配。采用正且单位相容的供应商原始R；S*(B/R)/Q仅一次；不得将已展开I作为原生B反馈。

原始采集及归一化条件：每参考流


仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：车用汽油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_operation`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_gasoline)
  - 上限：max(H_gasoline)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 gasoline
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 丙烷（`propane`）

必须执行的数量推导：按purchase_balance采集原生数量、库存及既往记账转换和因果互斥归属，得到B。已归属量跳过分配。采用正且单位相容的供应商原始R；S*(B/R)/Q仅一次；不得将已展开I作为原生B反馈。

原始采集及归一化条件：每参考流


仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：丙烷
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_operation`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`

###### 压缩天然气（`methane_fuel`）

必须执行的数量推导：按purchase_balance采集原生数量、库存及既往记账转换和因果互斥归属，得到B。已归属量跳过分配。采用正且单位相容的供应商原始R；S*(B/R)/Q仅一次；不得将已展开I作为原生B反馈。

原始采集及归一化条件：每参考流


仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：压缩天然气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_operation`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_methane_fuel)
  - 上限：max(H_methane_fuel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 methane_fuel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 氢气（`hydrogen`）

必须执行的数量推导：按purchase_balance采集原生数量、库存及既往记账转换和因果互斥归属，得到B。已归属量跳过分配。采用正且单位相容的供应商原始R；S*(B/R)/Q仅一次；不得将已展开I作为原生B反馈。

原始采集及归一化条件：每参考流


仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：氢气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_operation`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`

###### 交流电（`electricity_use`）

必须执行的数量推导：按purchase_balance采集原生数量、库存及既往记账转换和因果互斥归属，得到B。已归属量跳过分配。采用正且单位相容的供应商原始R；S*(B/R)/Q仅一次；不得将已展开I作为原生B反馈。

原始采集及归一化条件：每参考流


仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; 能量 `93a60a57-a3c8-11da-a746-0800200c9a66`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_operation`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_electricity_use)
  - 上限：max(H_electricity_use)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 electricity_use
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 马力牵引服务（`horse_traction`）

必须执行的数量推导：按purchase_balance采集原生数量、库存及既往记账转换和因果互斥归属，得到B。已归属量跳过分配。采用正且单位相容的供应商原始R；S*(B/R)/Q仅一次；不得将已展开I作为原生B反馈。

原始采集及归一化条件：每参考流


仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：马力牵引服务
- 流属性/单位：配置专属服务量 / h
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_operation`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`

###### 旅居挂车道路牵引服务（`tow_service`）

必须执行的数量推导：按purchase_balance采集原生数量、库存及既往记账转换和因果互斥归属，得到B。已归属量跳过分配。采用正且单位相容的供应商原始R；S*(B/R)/Q仅一次；不得将已展开I作为原生B反馈。

原始采集及归一化条件：每参考流


仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：旅居挂车道路牵引服务
- 流属性/单位：配置专属服务量 / vehicle-km
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_operation`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

###### 化石二氧化碳，排入空气（`co2_fossil`）

必须执行的数量推导：直接归属的实测基本量B，或按emissions_balance从实际使用作物种专属验证计算；B/Q仅一次，不作供应商展开。空气释放排除未排放的回收交接质量及供应商已含排放。

原始采集及归一化条件：每参考流


仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：化石二氧化碳，排入空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_operation`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_co2_fossil)
  - 上限：max(H_co2_fossil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 co2_fossil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 甲烷，排入空气（`ch4_air`）

必须执行的数量推导：直接归属的实测基本量B，或按emissions_balance从实际使用作物种专属验证计算；B/Q仅一次，不作供应商展开。空气释放排除未排放的回收交接质量及供应商已含排放。

原始采集及归一化条件：每参考流


仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：甲烷，排入空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_operation`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ch4_air)
  - 上限：max(H_ch4_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 ch4_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 一氧化二氮，排入空气（`n2o_air`）

必须执行的数量推导：直接归属的实测基本量B，或按emissions_balance从实际使用作物种专属验证计算；B/Q仅一次，不作供应商展开。空气释放排除未排放的回收交接质量及供应商已含排放。

原始采集及归一化条件：每参考流


仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：一氧化二氮，排入空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_operation`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`

###### 氮氧化物，排入空气（`nox_air`）

必须执行的数量推导：直接归属的实测基本量B，或按emissions_balance从实际使用作物种专属验证计算；B/Q仅一次，不作供应商展开。空气释放排除未排放的回收交接质量及供应商已含排放。 本行以 kg NO2 当量计，仅采用一种报告路径。

原始采集及归一化条件：每参考流


仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：氮氧化物，排入空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_operation`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`

###### 粒径小于2.5微米的颗粒物，排入空气（`pm25_air`）

必须执行的数量推导：直接归属的实测基本量B，或按emissions_balance从实际使用作物种专属验证计算；B/Q仅一次，不作供应商展开。空气释放排除未排放的回收交接质量及供应商已含排放。

原始采集及归一化条件：每参考流


仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：粒径小于2.5微米的颗粒物，排入空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_operation`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_pm25_air)
  - 上限：max(H_pm25_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 pm25_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：整备、维护及居住辅助运行（`maintenance`）

#### 输入

##### 产品流

###### 饮用水（`water`）

必须执行的数量推导：按purchase_balance采集原生数量、库存及既往记账转换和因果互斥归属，得到B。已归属量跳过分配。采用正且单位相容的供应商原始R；S*(B/R)/Q仅一次；不得将已展开I作为原生B反馈。

原始采集及归一化条件：每参考流


仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：饮用水
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_maintenance`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water)
  - 上限：max(H_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 交流电（`electricity_depot`）

必须执行的数量推导：按purchase_balance采集原生数量、库存及既往记账转换和因果互斥归属，得到B。已归属量跳过分配。采用正且单位相容的供应商原始R；S*(B/R)/Q仅一次；不得将已展开I作为原生B反馈。

原始采集及归一化条件：每参考流


仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; 能量 `93a60a57-a3c8-11da-a746-0800200c9a66`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_maintenance`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_electricity_depot)
  - 上限：max(H_electricity_depot)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 electricity_depot
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 烷基苯磺酸钠洗涤剂溶液（`detergent`）

必须执行的数量推导：按purchase_balance采集原生数量、库存及既往记账转换和因果互斥归属，得到B。已归属量跳过分配。采用正且单位相容的供应商原始R；S*(B/R)/Q仅一次；不得将已展开I作为原生B反馈。

原始采集及归一化条件：每参考流


仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：烷基苯磺酸钠洗涤剂溶液
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_maintenance`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`

###### 润滑油（`lube`）

必须执行的数量推导：按purchase_balance采集原生数量、库存及既往记账转换和因果互斥归属，得到B。已归属量跳过分配。采用正且单位相容的供应商原始R；S*(B/R)/Q仅一次；不得将已展开I作为原生B反馈。

原始采集及归一化条件：每参考流


仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：润滑油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_maintenance`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`

###### 充气橡胶轮胎（`tyre`）

必须执行的数量推导：按purchase_balance采集原生数量、库存及既往记账转换和因果互斥归属，得到B。已归属量跳过分配。采用正且单位相容的供应商原始R；S*(B/R)/Q仅一次；不得将已展开I作为原生B反馈。

原始采集及归一化条件：每参考流


仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：充气橡胶轮胎
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_maintenance`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`

###### NMC622/石墨锂离子动力电池包（`li_battery`）

必须执行的数量推导：按purchase_balance采集原生数量、库存及既往记账转换和因果互斥归属，得到B。已归属量跳过分配。采用正且单位相容的供应商原始R；S*(B/R)/Q仅一次；不得将已展开I作为原生B反馈。

原始采集及归一化条件：每参考流


仅适用于有据NMC622正极（LiNi0.6Mn0.2Co0.2O2）、石墨负极及准确完整动力电池包配置的条件候选。原生kg及供应商R均须指该完整电池包，包括电芯或模组、壳体、电池管理电子部件及安装的包内冷却硬件；记录供应商排除项，并用分别匹配的原子卡补齐。若无有据部件量及分别闭合的边界，不得以kg电芯或kg活性材料数据集替代kg整包。不假定化学体系、市场比例或回收因子。其他化学体系及配置仍在类别内，须另设准确卡片或披露缺口。排除原始整车或采购维修向量已含的替换。

- 选定流：NMC622/石墨锂离子动力电池包
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_maintenance`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`

###### 铅酸起动蓄电池（`lead_battery`）

必须执行的数量推导：按purchase_balance采集原生数量、库存及既往记账转换和因果互斥归属，得到B。已归属量跳过分配。采用正且单位相容的供应商原始R；S*(B/R)/Q仅一次；不得将已展开I作为原生B反馈。

原始采集及归一化条件：每参考流


仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：铅酸起动蓄电池
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_maintenance`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`

###### 1,1,1,2-四氟乙烷制冷剂（`r134a_supply`）

必须执行的数量推导：按purchase_balance采集原生数量、库存及既往记账转换和因果互斥归属，得到B。已归属量跳过分配。采用正且单位相容的供应商原始R；S*(B/R)/Q仅一次；不得将已展开I作为原生B反馈。

原始采集及归一化条件：每参考流


仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：1,1,1,2-四氟乙烷制冷剂
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_maintenance`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`

###### 客车机械维修服务（`repair`）

必须执行的数量推导：按purchase_balance采集原生数量、库存及既往记账转换和因果互斥归属，得到B。已归属量跳过分配。采用正且单位相容的供应商原始R；S*(B/R)/Q仅一次；不得将已展开I作为原生B反馈。

原始采集及归一化条件：每参考流


仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：客车机械维修服务
- 流属性/单位：配置专属服务量 / h
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_maintenance`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

###### 1,1,1,2-四氟乙烷，排入空气（`r134a_air`）

必须执行的数量推导：按refrigerant_balance直接归属实测R134a空气释放量B；B/Q仅一次，不作供应商展开。空气释放排除未排放的回收交接质量及供应商已含排放。

原始采集及归一化条件：每参考流


仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：1,1,1,2-四氟乙烷，排入空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_maintenance`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`

### 过程：废物交接及实际处理（`endoflife`）

#### 输入

##### 产品流

###### 废充气橡胶轮胎机械回收服务（`treat_tyre`）

仅在证实该实际接收路线且废物匹配时适用；这是有条件的候选，不是其他路线或待处理交接的默认值。

- 选定流：废充气橡胶轮胎机械回收服务
- 流属性/单位：质量 / kg
- 数量规则：原生B=实际处理的匹配废物质量，按时间范围规则归属责任服务受益者；不是交接D或假定回收。要求供应商原始正R（kg已处理废物）；S*(B/R)/Q仅一次；排除其他供应商向量已含处理。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_endoflife`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_tyre)
  - 上限：max(H_treat_tyre)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_tyre
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废润滑油再精炼服务（`treat_oil`）

仅在证实该实际接收路线且废物匹配时适用；这是有条件的候选，不是其他路线或待处理交接的默认值。

- 选定流：废润滑油再精炼服务
- 流属性/单位：质量 / kg
- 数量规则：原生B=实际处理的匹配废物质量，按时间范围规则归属责任服务受益者；不是交接D或假定回收。要求供应商原始正R（kg已处理废物）；S*(B/R)/Q仅一次；排除其他供应商向量已含处理。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_endoflife`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_oil)
  - 上限：max(H_treat_oil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_oil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废NMC622/石墨动力电池包拆解及湿法冶金回收服务（`treat_li`）

仅在实际接收方接受有据NMC622/石墨完整电池包配置，且供应商R为相同电池包实际接收状态的kg时适用。所声明服务边界涵盖安全失活、整包拆解及预处理、湿法冶金和实际残渣的下游处理，并按实际情况覆盖被分离的壳体电子部件冷却硬件或电解液组分。供应商排除项要求另设有据原子处理卡或明确缺口。其他化学体系或kg电芯、kg黑粉进料的供应商向量不得替代kg整包处理：须明确称量和拆分预处理产出，使用匹配的新增卡及参考量，并先闭合全部残渣。不得假定待交接量已处理，也不自动给予回收收益。

- 选定流：废NMC622/石墨动力电池包拆解及湿法冶金回收服务
- 流属性/单位：质量 / kg
- 数量规则：原生B=实际处理的匹配废物质量，按时间范围规则归属责任服务受益者；不是交接D或假定回收。要求供应商原始正R（kg已处理废物）；S*(B/R)/Q仅一次；排除其他供应商向量已含处理。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_endoflife`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_li)
  - 上限：max(H_treat_li)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_li
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废铅酸蓄电池铅冶炼回收服务（`treat_lead`）

仅在证实该实际接收路线且废物匹配时适用；这是有条件的候选，不是其他路线或待处理交接的默认值。

- 选定流：废铅酸蓄电池铅冶炼回收服务
- 流属性/单位：质量 / kg
- 数量规则：原生B=实际处理的匹配废物质量，按时间范围规则归属责任服务受益者；不是交接D或假定回收。要求供应商原始正R（kg已处理废物）；S*(B/R)/Q仅一次；排除其他供应商向量已含处理。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_endoflife`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_lead)
  - 上限：max(H_treat_lead)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_lead
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 旅居车厕所污水好氧处理服务（`treat_sewage`）

仅在证实该实际接收路线且废物匹配时适用；这是有条件的候选，不是其他路线或待处理交接的默认值。

- 选定流：旅居车厕所污水好氧处理服务
- 流属性/单位：质量 / kg
- 数量规则：原生B=实际处理的匹配废物质量，按时间范围规则归属责任服务受益者；不是交接D或假定回收。要求供应商原始正R（kg已处理废物）；S*(B/R)/Q仅一次；排除其他供应商向量已含处理。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_endoflife`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_sewage)
  - 上限：max(H_treat_sewage)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_sewage
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 回收1,1,1,2-四氟乙烷热销毁服务（`treat_r134a`）

仅在证实该实际接收路线且废物匹配时适用；这是有条件的候选，不是其他路线或待处理交接的默认值。

- 选定流：回收1,1,1,2-四氟乙烷热销毁服务
- 流属性/单位：质量 / kg
- 数量规则：原生B=实际处理的匹配废物质量，按时间范围规则归属责任服务受益者；不是交接D或假定回收。要求供应商原始正R（kg已处理废物）；S*(B/R)/Q仅一次；排除其他供应商向量已含处理。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_endoflife`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_r134a)
  - 上限：max(H_treat_r134a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_r134a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 去污染客车车身金属破碎分选服务（`treat_bus`）

仅在证实该实际接收路线且废物匹配时适用；这是有条件的候选，不是其他路线或待处理交接的默认值。

- 选定流：去污染客车车身金属破碎分选服务
- 流属性/单位：质量 / kg
- 数量规则：原生B=实际处理的匹配废物质量，按时间范围规则归属责任服务受益者；不是交接D或假定回收。要求供应商原始正R（kg已处理废物）；S*(B/R)/Q仅一次；排除其他供应商向量已含处理。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_endoflife`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_bus)
  - 上限：max(H_treat_bus)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_bus
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 废充气橡胶轮胎（`waste_tyre`）

仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：废充气橡胶轮胎
- 流属性/单位：质量 / kg
- 数量规则：该具体废物的互斥实测交接质量D；另行核对产生量及暂存库存。D/Q仅是交接台账，不作供应商展开，也不推定已处理。即使处理待定也保留交接凭证。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_endoflife`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_tyre)
  - 上限：max(H_waste_tyre)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_tyre
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废润滑油（`waste_oil`）

仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：废润滑油
- 流属性/单位：质量 / kg
- 数量规则：该具体废物的互斥实测交接质量D；另行核对产生量及暂存库存。D/Q仅是交接台账，不作供应商展开，也不推定已处理。即使处理待定也保留交接凭证。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_endoflife`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_oil)
  - 上限：max(H_waste_oil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_oil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废NMC622/石墨锂离子动力电池包（`waste_li`）

仅适用于同一有据NMC622/石墨电池包化学体系及配置，实测实际交接整包质量并声明放电、去污染和拆解状态。说明交接质量内保留的电芯或模组、壳体、电子部件、冷却硬件及电解液。已拆除部件或电解液另作实际废物流卡片，不能再次计入整包质量。不得把其他化学体系或电芯、黑粉组分映射至本完整电池包废物身份；未匹配边界保留缺口。

- 选定流：废NMC622/石墨锂离子动力电池包
- 流属性/单位：质量 / kg
- 数量规则：该具体废物的互斥实测交接质量D；另行核对产生量及暂存库存。D/Q仅是交接台账，不作供应商展开，也不推定已处理。即使处理待定也保留交接凭证。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_endoflife`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_li)
  - 上限：max(H_waste_li)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_li
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废铅酸起动蓄电池（`waste_lead`）

仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：废铅酸起动蓄电池
- 流属性/单位：质量 / kg
- 数量规则：该具体废物的互斥实测交接质量D；另行核对产生量及暂存库存。D/Q仅是交接台账，不作供应商展开，也不推定已处理。即使处理待定也保留交接凭证。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_endoflife`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_lead)
  - 上限：max(H_waste_lead)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_lead
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 旅居车厕所污水（`waste_sewage`）

仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：旅居车厕所污水
- 流属性/单位：质量 / kg
- 数量规则：该具体废物的互斥实测交接质量D；另行核对产生量及暂存库存。D/Q仅是交接台账，不作供应商展开，也不推定已处理。即使处理待定也保留交接凭证。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_endoflife`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_sewage)
  - 上限：max(H_waste_sewage)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_sewage
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送外部处理的回收1,1,1,2-四氟乙烷（`waste_r134a`）

仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：送外部处理的回收1,1,1,2-四氟乙烷
- 流属性/单位：质量 / kg
- 数量规则：该具体废物的互斥实测交接质量D；另行核对产生量及暂存库存。D/Q仅是交接台账，不作供应商展开，也不推定已处理。即使处理待定也保留交接凭证。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_endoflife`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_r134a)
  - 上限：max(H_waste_r134a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_r134a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 去污染后的报废客车车身（`waste_bus`）

仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：去污染后的报废客车车身
- 流属性/单位：质量 / kg
- 数量规则：该具体废物的互斥实测交接质量D；另行核对产生量及暂存库存。D/Q仅是交接台账，不作供应商展开，也不推定已处理。即使处理待定也保留交接凭证。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_endoflife`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_bus)
  - 上限：max(H_waste_bus)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_bus
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

### 过程：合格租赁可用性（`rental`）

#### 输入

##### 产品流

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 其他陆路运输设备不配操作人员租赁可用性，24实际车辆小时（`rental_output`）

仅在该具体配置或交换实际发生时适用；保留发生或不存在的证据。

- 选定流：其他陆路运输设备不配操作人员租赁可用性，24实际车辆小时
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_rental`
- 来源：`ec-vehicle-2020`; `ghg-product-2011`

##### 废物流

##### 基本流


## 7. 分配与共产品处理

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| allocation_native | 共享原生量 | 先拆分直接量，再分配共享量。共享池B_pool要求所有受益者的驱动完整、有限且非负，包括闲置、失败整备及其他服务；目标驱动不大于总驱动。池=0时跳过除法并保留不存在凭证；正池要求完整正分母。目标/总驱动仅应用一次；直接或已归属B跳过此步骤。租金、资产价格及押金不是通用物理驱动。 | `ghg-product-2011` |
| capital_phase | 资本存量阶段 | 对于原始资产数量N0>0及供应商参考量R>0，将阶段期初剩余负荷比例f（[0,1]）与剩余有据容量C>0共同冻结。原生B_target=N0*f*d_target/C。当前阶段所有目标、其他及闲置驱动均有限、非负且互斥，总和<=C；冻结原始N0与配置。退役剩余比例=f-sum_当前阶段(B/N0)，不能从f再减全历史记账。前阶段单独核对，确保既往+当前+剩余=N0。寿命修订须一致重述全部版本，或在守恒剩余阶段同时重设f与C。退役时将守恒剩余量一次记入闲置或退役责任池，在匹配各自Q前用完整有据驱动分配给全部生命周期责任受益者；驱动缺失时保留缺口，不能丢弃剩余量或再次采购原资产。不得用环境向量除以占地或设备数量来虚构N0。 | `ghg-product-2011` |
| allocation_functions | 联合租赁功能 | 保持机动与无动力、运输与居住功能的限定。对于组合旅居租赁，报告定义明确的联合可用性组合；若需分别报告，先拆分计量的烹饪、供暖与推进，再论证共享物理驱动并保留全部负荷。采购牵引、维修或转租向量与其覆盖的自有活动组成互斥。不自动给出避免生产、回收或转售收益；另行披露独立有据的替代方法。 | `ghg-product-2011` |
## 8. 前景数据采集、计算与质量规则

采集结果交付约定：数量规则声明在参考流基准上的最终原生交换数量。流卡的必须执行数量推导及协议采集方法仍为规范要求，包含全部计算规则引用、换算、归属、库存平衡、原生量与展开向量区分及匹配Q。汇总规则标识交付结果基准，不声称原始观测已归一。供应展开得到独立环境清单向量，不得把它作为同一原生交换的实体分子重复记账。计量基准检查只核对已声明的最终基准，不证明所保留推导的算术、经验输入、适用性或科学批准。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_assets | assets | capital | 原始资产及容量阶段台账 | 资产及配置编号；N0；原始尺寸及参考量R；阶段编号；既往记账；f；C；起止时间；全部受益者及闲置驱动记录 | 取得供应商制造或建造数据集及原始数量；检查二手资产历史；共同冻结阶段剩余及容量；计量或记录互斥责任的设备占用或相关容量 交付前必须执行的推导及核对：N0*f*d/C仅一次；当前阶段剩余与历史核对分开 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | Item(s)；配置容量小时 | 取得、阶段修订及退役时 | 全部历史、当前阶段及剩余责任 | 车队、车场与充电基础设施 | 每参考流 | 原始供应商参考量；容量凭证；分阶段守恒台账 |
| cp_operation | operation | actual_use | 行程、能源、牵引及物种记录 | 资产行程及合同编号；路线；公里；能源表读数；燃料批次期初入库期末退回损失；既往记账状态；牵引范围；尾气物种及碳去向 NO、NO2 的分项质量或 NOx 汇总量、原始报告基准、单位、覆盖区间及换算证据。 | 将交接归还及远程监测与承租人发票或仪表核对；拆分推进、居住和调位；检查采购牵引服务已含清单；采集实际尾气或适用的经验证物种方法 交付前必须执行的推导及核对：purchase_balance及emissions_balance；车辆距离不同于乘员距离；直接B跳过共享分配 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 NOx 按 NO2 当量质量报告。仅对相同边界的 NO 和 NO2，千克 NO2 当量 = 千克 NO × 46/30 + 千克 NO2；若原始 NOx 以氮质量给出，则乘 46/14。比值来自名义摩尔质量。已按 NO2 当量报告的量直接采用，排除 N2O。 | kg；MJ；km；h；kgC | 每行程及批次；观察期核对 | 实际期间及明确标记的前瞻使用 | 出租方、承租方及分包方实际活动 | 每参考流 | 仪表、日志、供应商范围、燃料组成及碳或物种平衡；无动力路线的不存在证明 |
| cp_maintenance | maintenance | consumables | 工单及三边界制冷剂台账 | 工单号；准确部件或化学品；消耗子批量；批次既往记账；库存移动；设备期初期末充注量；回收；外部直接充注；空气释放；场站池及全部驱动 ；电池正负极化学体系；整包电芯或活性材料基准；整包质量；壳体模组电池管理及冷却覆盖；供应商原始R与排除项 | 计量消耗部件、化学品、水与电；核对供应商维修范围；分别检查未用钢瓶库存、设备充注和回收气体；采集未来维护责任 ；选择li_battery前匹配NMC622/石墨完整电池包供应商基准及范围；其他化学体系或缺失整包部件另设卡片 交付前必须执行的推导及核对：未记账消耗或不可逆损失记一次；成对内部转移抵消；直接B或完整互斥共享驱动 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg；MJ；h | 每工单或充注；期间库存核对 | 实际维护及标记的未来替换情景 | 设备与车场；旅居辅助设备 | 每参考流 | 采购库存与工单；化学组成及配置；泄漏回收证明；供应商排除项 ；制造方化学体系及配置证据与整包质量和部件边界核对 |
| cp_endoflife | endoflife | waste_treatment | 交接、储存、接收处理及生命周期责任台账 | 废物及批号；产生G；期初期末储存；实测交接D；接收事件；实际处理T；工艺配置；残渣；责任受益者；既往情景版本 ；电池正负极化学体系；整包电芯或黑粉基准；放电去污染与拆解状态；所含壳体电子冷却及电解液；实际供应商进料R | 独立称量交接，不以库存平衡替代；保留转移凭证，不要求已完成处理；索取实际接收处理记录及下游残渣覆盖；识别时间范围分配及情景替代 ；匹配waste_li与treat_li的NMC622/石墨化学体系及实际完整电池包边界；采用电芯或黑粉供应商前称量拆分部件并分别闭合预处理及残渣路线 交付前必须执行的推导及核对：期初储存+G+转入=D+期末储存+其他转出；T另列；情景替代而非叠加实际量；先分配全寿命责任再/Q 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg | 每次交接及随后处理事件 | 分别记录产生储存交接处理日期 | 全部废物持有方及实际接收方 | 每参考流 | 称重转移及接收凭证；待处理缺口；处理供应商范围和残渣及无重复处理 ；接收化学体系与配置许可、匹配整包或电芯进料单位证据及完整壳体电子电解液和残渣覆盖 |
| cp_rental | rental | reference | 合同可用性区间台账 | 实物设备号；合同号；承诺责任位号；拆为责任位的承诺车辆数量；原车替代车及备用车关联；实际交接归还及可用起止UTC与当地时差；停用；取消；重复预订冲突；观察边界；Q | 核验每个承诺责任位独立可用的一辆车；将各区间关联至实际设备及替代关系；按责任位对替代或备用车合格区间取并集并按左闭右开观察期裁剪；核对所有责任位之间的实物设备排他性；计算Q前凭实际交付和可用性证据解决预订冲突 | s；h；Item(s) | 每合同及停用；期末 | 准确观察期；不假定365日年 | 全部供给设备，包括未使用的可用性 | Q=责任位合格区间并集秒数之和/(3600*24)；任一时刻每责任位最多计一次，每实物设备最多使一个责任位合格；真正独立供给的设备及责任位分别计数；未解决的不相容预订阻止受影响Q；保留全部替代备用失败与闲置负荷；要求Q有限正值 | 签署合同责任位及数量和交接归还关联；替代及备用时间序列；可用状态及停用证据；跨责任位实物容量与排他性核对；已解决冲突 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_typed | 全部清单 | I_Q=sum_p S_p*(B_p/R_p)/Q +sum_t S_t*(B_t/R_t)/Q +E_direct/Q +I_inherited/Q。采购产品p与自有实际处理供应商t互斥；E_direct为直接采集基本流向量，不经供应商展开；I_inherited为已展开但未归一化、基准明确的向量，不再作供应商展开。若承继向量已按Q归一化，则直接保留，不再/Q。参考产出排除；废物交接D/Q是独立台账。B不是环境向量I。 | 原生B; 供应商原始S及R>0; 正Q; 直接E; 承继基准 | 分类型归一化清单I_Q及独立废物台账 | ghg-product-2011; ec-vehicle-2020 |
| purchase_balance | 燃料与耗材 | 逐批拆分期初、收货、期末、未用退回、实际消耗及未用不可逆损失或丢弃。新记上游B覆盖此前未记账的消耗子批量及此前未记账的不可逆损失，不是整笔入库或已记账期初批。未用未记账剩余量随转移保留。扣除未用退回的净供给不能再对同一退回给收益。燃烧质量排除未燃烧废物或损失；供应商已含组成不再记账。 | 批次质量; 既往记账标志; 换算及全部受益者驱动 | 未展开的归属原生B；独立燃烧及废物质量 | ghg-product-2011; ec-vehicle-2020 |
| emissions_balance | 实际运行 | 采用实际物种专属尾气或磨损记录，或适用且验证的方法，不得通用零值。碳法CO2=(C_氧化为CO2-C_以碳计捕集)*44/12，仅适用于kgC相容去向台账；CH4、CO、其他含碳物及残余分别核对，并排除于C_氧化为CO2。完全氧化要求证据，若同时另有含碳尾气须核对，不能直接并存。实测净尾气不再减捕集。化石与生物源分别报告。 | 已燃烧燃料; 物种及碳去向; 实际尾气或方法适用性 | 直接基本量B；不作供应商展开 | ghg-product-2011; ec-vehicle-2020 |
| refrigerant_balance | R134a | 未用钢瓶库存、设备内充注及回收气体分别作质量平衡，投运、退役与内部转移成对记录。外部直接充注直接进入设备，不虚构钢瓶入库。部分批量消耗保留既往记账；已记账回收转移不是新原生供给。设备期初+新充注+回收再充注+带气设备转入=期末+回收+带气设备转出+实测空气损失+其他有据非空气去向。未解释差额保持缺口，不推定为空气。纳入未记账库存不可逆丢弃的上游；回收废物与空气互斥。 | 三台账; 化学组成; 转移; 批次记账; 实测空气损失 | 分别得到新记供给B、直接空气B及非空气废物D | ghg-product-2011; ec-vehicle-2020 |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

以下为合成的量纲及守恒检查，不是经验默认值：(1)同一设备的合格区间[0h,30h)与[20h,50h)，裁剪至48h，取并集48h，Q=2单位，不能用60/24；另有失败6h工单增加负荷但不增加Q。(2)原始2辆客车既往分配0.8辆当量，剩余f=0.6。修订后的两车剩余阶段每车200h，故C=400车辆小时。目标3天*2车*24h=144车辆小时，B=2*0.6*144/400=0.432辆；其他136车辆小时得到0.408；当前闲置20车辆小时得到0.06。当前阶段记账0.9，退役剩余1.2-0.9=0.3辆当量；0.8+0.9+0.3=2。本阶段f与C固定；以原始2车为参考的S乘B/2，不再按归属车辆小时乘一次。(3)原生归属18MJ，供应商R=6MJ、向量S=12kg CO2，Q=3，得到每单位12kg CO2：12*(18/6)/3。另有直接0.9kg CH4，归一化为0.3kg/单位，不作供应商展开。交接8kg、实际处理5kg，剩余3kg待定，不是13kg已处理。 替代及重复预订检查：一个承诺责任位S覆盖[0h,30h)，原车A覆盖[0h,18h)，替代车B覆盖[12h,30h)。重叠6h交接或备车期间仅有一个责任位；分配A在[0h,12h)服务S、B在[12h,30h)服务S，故Q_S=30/24=1.25，不能取36/24。若声称A还在[0h,12h)同时供给责任位T，则属不相容承诺，在冲突解决前阻止受影响Q。若独立供给的合格设备C实际为T服务12h，则Q_T=12/24=0.5，总Q=1.75；保留全部实际A、B、C及备用负荷，不把替代重叠变为额外产出。

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| dq_identity | 所有选定行及参考流 | UUID未解决不允许替代；选取前检查实际官方对象、双语名、类型状态及完整属性单位链 | 原始直读对象及完整性凭证；清单中的未解决项 |
| dq_complete | 全部功能分层及时间范围 | 每项实际交换均有原子卡及所属协议；条件不存在须有证据；未来处理未知或动物旅居活动未覆盖均作为缺口和敏感性，不能记0 | 配置记录；供应商范围；时间范围台账；待定登记 |
| dq_consistency | 全部原生B及向量 | 原生量、驱动、原始参考、供应商展开及归一化分别记录；检查原始整资产参考及阶段守恒；双语字段范围一致 | 分类型计算台账、量纲示例、独立来源适用性及不确定性 |


## 9. 校验规则

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| validate_q | 参考产出及Q | 要求Q为关联实际设备的合格责任位可用性得到的有限正量。替代或备用重叠期间，每个承诺责任位仅计一次，任一时刻每实物设备最多对应一个可独立使用的承诺责任位；计算Q前解决不相容的重复预订。真正独立供给的责任位分别计数。保留替代备用及零产出负荷，不隐含乘员运输服务。 |  |
| validate_ownership | 全部协议及供应商 | 检查每个cp_*均存在且归属相应过程；供应商覆盖与自有组成互斥；交接凭证不要求处理凭证；实际处理另需证据。 |  |
| validate_typed | 全部数量路径 | 检查资本N0、f、C、d、R取值及当前阶段守恒、供应商正参考量、仅一次归属及/Q、基本量和承继例外、批次既往记账及制冷剂三边界。 |  |
| validate_evidence | 全部数据包 | 检查实际功能分层、实际使用及全生命周期时间范围完整性；参考服务或行UUID未解决，以及动物旅居或替代路线缺口，均禁止声称数据集完整验证。有限代数工具不支持的关系保留人工审查。候选编写不代表科学批准、发布或翻译审阅验证。 |  |
| verify_nox_basis | nox_air | 拒绝将 NOx 总量与同一排放的分项相加。物种组成或质量口径不明且无法换算时保留缺口。 |  |
## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 按配置及时间范围限定的设备租赁可用性 |
| allowed_use | 实际使用及生命周期覆盖与不确定性明确限定的归属型租赁清单 |
| excluded_use | 未经限定的跨分层排名；运输或乘员产出；声称发布批准；在重大缺口未解决时声称完整结果 |
| required_metadata | 参考限定；准确Q及区间基准；范围及时间范围；原始资产及供应商参考；身份状态；阶段批次与情景版本；直接与展开归属 |
| required_quality_disclosure | 实测估计前瞻比例；不确定性；缺失路线及功能分层；未解决UUID；人工审查关系；排除项 |
| update_trigger | 配置动力或居住功能变化、寿命修订、来源或身份修复、实际处理替代情景或使用显著变化 |


## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD. CPC Version3.0 Explanatory Notes,30June2025. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | PDF397–398；父类7311及73114纳入排除和相邻类别上下文。仅分类，不提供数量。 |
| ghg-product-2011 | standard | WRI/WBCSD. Product Life Cycle Accounting and Reporting Standard,2011. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | PDF29–31、33、38、44、64–65：功能与参考单位、服务、生命周期特征披露及物理分配原则。仅温室气体方法支持，不是全影响LCA认证或类别默认值。详细核算方程为作者制定的采集规则。 |
| ec-vehicle-2020 | official_guidance | European Commission/Ricardo. Determining the environmental impacts of conventional and alternatively fuelled vehicles through LCA,Final report Issue3,13July2020. https://climate.ec.europa.eu/document/download/799b37ba-7d91-484a-97e2-f0cb36dd57f0_en?filename=2020_study_main_report_en.pdf | PDF69–72、302–305：选定道路车辆范围、效用、制造使用维护及报废和来源特定基础设施排除。支持有界筛查，不提供租赁Q、摩托车旅居或动物因子，也不提供默认质量寿命或收益。 |
