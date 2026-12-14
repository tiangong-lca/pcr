---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-railroad-vehicles-without-operator
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 不带操作人员的商业铁路车辆租赁

## 1. 范围与适用性

本类别跨品牌覆盖不带操作人员的商业铁路车辆出租及非融资性租赁，包括机车、客货运车辆、地铁车辆、轻轨车辆及有轨电车，并涵盖有动力和无动力配置。合同实际捆绑的保养、维修、保险、损害免责和保修纳入边界。融资租赁、车辆与操作人员共同提供的运输、单独销售的维修不属于参考产出，但仍可能作为归属于本生命周期的投入。租赁期限不决定分类。来源：`un-cpc3-2025`。

按功能相容的车辆及配置、租赁职责分别建层。声明单车或固定编组、车辆数量、客货用途、牵引技术、轨距、能力、运行地域及状态。机车、货车、动车和拖车的产出件不可互换。不可分割编组应按有证据的车辆名册拆分；以编组小时报告时须明确车辆数及构成。不规定通用质量、载客率、寿命、里程、能耗强度、回收率或零排放因子。氢动力、电池、双制式及其他实际配置仍在范围内；在宣称完整性前，须补充其具体原子流卡及供应方证据。

声明一种时间范围：观察期生命周期份额、已完成的全寿命，或前瞻全生命周期。期间清单保留分配的制造及承担责任的未来保养、翻新和报废义务；不表示未来工作已经发生。前瞻工作须记录配置、地域、剩余寿命与能力、频次及路线证据和不确定性。全寿命完成声明须核对原始资产及每个期间。未来证据缺失时不得声称完整生命周期；应保留有界情景或缺口，不得记零。后续实际处理替代原情景或记入版本化核对差额，不再增加完整的第二份负担。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-railroad-vehicles-without-operator |
| classification_refs | CPC 3.0:73113 |
| covered_products | 商业机车、其他铁路车辆、地铁、轻轨和有轨电车租赁；有动力及无动力、客运及货运、所有供应者。 |
| excluded_products | 参考产出排除融资租赁、带操作人员铁路运输及单独销售的维修。 |
| representative_product | 一辆已声明相容铁路车辆的可用小时；不以品牌列车代表全类别。 |
| production_route | 取得或制造车辆→交付可用性→保养及实际使用→归还或翻新→有证据的报废。 |
| market_state | 具有状态记录及责任划分、合同上可使用的商业铁路车辆。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 不带操作人员的指定相容铁路车辆维持合同可用状态。 |
| How much | 1服务件，定义为一辆车维持一个经过小时；Q为所采集此类服务件的数量。 |
| How well | 合同职责、轨距、牵引及能力相容；交付验收和暂停记录证明持续可使用。 |
| How long or cycle | 每件3600经过秒；使用UTC左闭右开[start,end)区间，裁剪至声明观察窗。日历及闰日按实际经过秒计，不假定365日或月份换算。 |
| reference_flow_link | reference_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 铁路车辆租赁可用性服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 车辆配置及名册; 客运或货运职责; 有动力或无动力牵引; 轨距及能力; 合同质量及验收; 捆绑责任; 实际使用及基础设施归属; 地域及观察窗; 生命周期范围及能力证据; 供应边界及再生方法 |

已核实的数量支持不确立服务身份或通用时间换算。一个Item(s)仅表示此处明确界定的服务产出。前景包须声明全部限定信息。客公里、吨公里及租金均不是Q。当期未使用也可能交付正的可用性。Q未知或非正时禁止归一化；当期零产出池仍保留台账，不产生零负担数据集。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| availability_count | 参考产出 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Q为取并集的接受车辆秒数之和除每服务件3600秒。编组数须与车辆数核对；不从客运周转量换算。 |
| electricity_conversion | 电力卡 | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | MJ=3.6*kWh；单位组能量`93a60a57-a3c8-11da-a746-0800200c9a66`。明确输入输出及供应损耗边界，不推定电网因子。 |
| typed_native | 全部清单 | 匹配原生量 | 卡片单位 | 原始记录先换原生单位、归属一次、再B/Q一次。资本和服务数量绝不通过反演环境向量取得。体积质量转换需要实测密度及配置；不推定机器质量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 车辆原始配置、资产所有权及既往记账状态；不假定二手车或库房无负担。 |
| starting_condition_role | 租赁可用性生命周期归属的起始状态，包含资产及未来义务。 |
| product_classification_scope | CPC 3.0:73113 |
| recursive_input_rule | 同类别转租作为一个具有已核实边界及参考量的购买可用性服务；仅展开一次，并排除重叠自有资产与使用量。 |
| upstream_dataset_requirement | 供应方向量须注明原始配置、参考R、地域、生命阶段及截断。仅制造资产、使用和处理互斥；供应方完整生命周期向量替代其涵盖部件。 |
| disclosure | 报告时间范围、出租方及使用方与检修方责任矩阵、基础设施分配、供应方涵盖内容、缺口与情景。 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| boundary_lifecycle | 声明一种时间范围：观察期生命周期份额、已完成的全寿命，或前瞻全生命周期。期间清单保留分配的制造及承担责任的未来保养、翻新和报废义务；不表示未来工作已经发生。前瞻工作须记录配置、地域、剩余寿命与能力、频次及路线证据和不确定性。全寿命完成声明须核对原始资产及每个期间。未来证据缺失时不得声称完整生命周期；应保留有界情景或缺口，不得记零。后续实际处理替代原情景或记入版本化核对差额，不再增加完整的第二份负担。 | `ghg-product-2011` |
| boundary_use | 纳入制造翻新资本、库房及归属管理、交付调位、承租人实际牵引与辅助用能、保养和报废。操作方数据缺失是缺口，不构成豁免。货车牵引、动力客车空调及库房闲置负担仍须归属。轨道、车站和电气化分配采用实际使用及有证据基础设施数据；缺失证据明确为缺口。独立旅客及货物生产、无关出行和金融本金在本服务外；须记录必要的增量参与活动。 | `ghg-product-2011`; `unife-rolling-stock-eol-2025` |
| boundary_atomic | 这些卡为明确的条件候选，不是穷尽全类别的通用配方。核对全部实际物料、采购、废物和排放；对遗漏的实际化学品或配置增加精确具体卡，包括氢或电池辅助系统、涂层、制动磨损粒径及未列报废车辆。不允许无证据的条件缺席、打包流或隐含零值。 | `ghg-product-2011` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| asset | 车辆及必要资本 | required | 归属的实际量或承担责任的生命周期份额；路线卡有条件适用。 | 原生清单所有者 | Q |
| rental | 租赁交付及管理 | required | 归属的实际量或承担责任的生命周期份额；路线卡有条件适用。 | 原生清单所有者 | Q |
| use | 归属车辆的实际使用 | required | 归属的实际量或承担责任的生命周期份额；路线卡有条件适用。 | 原生清单所有者 | Q |
| maint | 保养、维修及翻新 | required | 归属的实际量或承担责任的生命周期份额；路线卡有条件适用。 | 原生清单所有者 | Q |
| eol | 报废及废物处理 | required | 归属的实际量或承担责任的生命周期份额；路线卡有条件适用。 | 原生清单所有者 | Q |

### 过程：车辆及必要资本 (`asset`)

#### 输入

##### 产品流

###### 电力机车 (`electric_loco`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：电力机车
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：原生B=N0*f*d/C，单位为原始资产Item(s)，要求有限N0>0、0<=f<=1、C>0且0<=d<=C。原始配置供应向量V的R>0 Item(s)；仅以I=B*V/(Q*R)展开一次。V/R以原始资产大小定义，不以租赁份额定义。不再分配行程或可用性份额。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_asset`
- 来源：`ghg-product-2011`

###### 柴油机车 (`diesel_loco`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：柴油机车
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：原生B=N0*f*d/C，单位为原始资产Item(s)，要求有限N0>0、0<=f<=1、C>0且0<=d<=C。原始配置供应向量V的R>0 Item(s)；仅以I=B*V/(Q*R)展开一次。V/R以原始资产大小定义，不以租赁份额定义。不再分配行程或可用性份额。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_asset`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel_loco)
  - 上限：max(H_diesel_loco)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_loco
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 柴油客运动车 (`diesel_railcar`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：柴油客运动车
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：原生B=N0*f*d/C，单位为原始资产Item(s)，要求有限N0>0、0<=f<=1、C>0且0<=d<=C。原始配置供应向量V的R>0 Item(s)；仅以I=B*V/(Q*R)展开一次。V/R以原始资产大小定义，不以租赁份额定义。不再分配行程或可用性份额。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_asset`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel_railcar)
  - 上限：max(H_diesel_railcar)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_railcar
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 电力客运动车 (`electric_railcar`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：电力客运动车
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：原生B=N0*f*d/C，单位为原始资产Item(s)，要求有限N0>0、0<=f<=1、C>0且0<=d<=C。原始配置供应向量V的R>0 Item(s)；仅以I=B*V/(Q*R)展开一次。V/R以原始资产大小定义，不以租赁份额定义。不再分配行程或可用性份额。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_asset`
- 来源：`ghg-product-2011`

###### 无动力铁路客车 (`passenger_coach`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：无动力铁路客车
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：原生B=N0*f*d/C，单位为原始资产Item(s)，要求有限N0>0、0<=f<=1、C>0且0<=d<=C。原始配置供应向量V的R>0 Item(s)；仅以I=B*V/(Q*R)展开一次。V/R以原始资产大小定义，不以租赁份额定义。不再分配行程或可用性份额。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_asset`
- 来源：`ghg-product-2011`

###### 无动力铁路货车 (`freight_wagon`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：无动力铁路货车
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：原生B=N0*f*d/C，单位为原始资产Item(s)，要求有限N0>0、0<=f<=1、C>0且0<=d<=C。原始配置供应向量V的R>0 Item(s)；仅以I=B*V/(Q*R)展开一次。V/R以原始资产大小定义，不以租赁份额定义。不再分配行程或可用性份额。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_asset`
- 来源：`ghg-product-2011`

###### 地铁动车 (`subway_car`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：地铁动车
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：原生B=N0*f*d/C，单位为原始资产Item(s)，要求有限N0>0、0<=f<=1、C>0且0<=d<=C。原始配置供应向量V的R>0 Item(s)；仅以I=B*V/(Q*R)展开一次。V/R以原始资产大小定义，不以租赁份额定义。不再分配行程或可用性份额。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_asset`
- 来源：`ghg-product-2011`

###### 轻轨动车 (`light_rail_car`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：轻轨动车
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：原生B=N0*f*d/C，单位为原始资产Item(s)，要求有限N0>0、0<=f<=1、C>0且0<=d<=C。原始配置供应向量V的R>0 Item(s)；仅以I=B*V/(Q*R)展开一次。V/R以原始资产大小定义，不以租赁份额定义。不再分配行程或可用性份额。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_asset`
- 来源：`ghg-product-2011`

###### 有轨电车动车 (`streetcar`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：有轨电车动车
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：原生B=N0*f*d/C，单位为原始资产Item(s)，要求有限N0>0、0<=f<=1、C>0且0<=d<=C。原始配置供应向量V的R>0 Item(s)；仅以I=B*V/(Q*R)展开一次。V/R以原始资产大小定义，不以租赁份额定义。不再分配行程或可用性份额。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_asset`
- 来源：`ghg-product-2011`

###### 铁路检修库房 (`depot`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：铁路检修库房
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：原生B=N0*f*d/C，单位为原始资产Item(s)，要求有限N0>0、0<=f<=1、C>0且0<=d<=C。原始配置供应向量V的R>0 Item(s)；仅以I=B*V/(Q*R)展开一次。V/R以原始资产大小定义，不以租赁份额定义。不再分配行程或可用性份额。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_asset`
- 来源：`ghg-product-2011`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：租赁交付及管理 (`rental`)

#### 输入

##### 产品流

###### 交流电 (`office_electricity`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：原始记录换算为原生MJ；B为直接归属量或池量乘目标驱动除完整全部受益者驱动，仅归属一次。已归属量跳过再次分配。以相容有限供应参考R>0仅展开I=B*V/(Q*R)一次；I不再次归一化。供应记账包括消耗子批次及未记账不可逆损失；不得重复供应方已涵盖部件。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_rental`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_office_electricity)
  - 上限：max(H_office_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 office_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 云虚拟机计算服务 (`cloud_compute`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：云虚拟机计算服务
- 流属性/单位：时间 / h
- 数量规则：原始记录换算为原生h；B为直接归属量或池量乘目标驱动除完整全部受益者驱动，仅归属一次。已归属量跳过再次分配。以相容有限供应参考R>0仅展开I=B*V/(Q*R)一次；I不再次归一化。供应记账包括消耗子批次及未记账不可逆损失；不得重复供应方已涵盖部件。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_rental`
- 来源：`ghg-product-2011`

###### 铁路车辆保险保单服务 (`insurance_servicing`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：铁路车辆保险保单服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：原始记录换算为原生Item(s)；B为直接归属量或池量乘目标驱动除完整全部受益者驱动，仅归属一次。已归属量跳过再次分配。以相容有限供应参考R>0仅展开I=B*V/(Q*R)一次；I不再次归一化。供应记账包括消耗子批次及未记账不可逆损失；不得重复供应方已涵盖部件。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_rental`
- 来源：`ghg-product-2011`

###### 由机车执行的铁路车辆调位服务 (`positioning`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：由机车执行的铁路车辆调位服务
- 流属性/单位：车辆距离 / vehicle-km
- 数量规则：原始记录换算为原生vehicle-km；B为直接归属量或池量乘目标驱动除完整全部受益者驱动，仅归属一次。已归属量跳过再次分配。以相容有限供应参考R>0仅展开I=B*V/(Q*R)一次；I不再次归一化。供应记账包括消耗子批次及未记账不可逆损失；不得重复供应方已涵盖部件。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_rental`
- 来源：`ghg-product-2011`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 铁路车辆租赁可用性服务 (`reference_service`)

一辆有证据的相容车辆维持合同可用状态一个经过小时。按calc_q计数Q；归一化产出=1 Item(s)。参考产出不作清单展开。

- 选定流：铁路车辆租赁可用性服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_rental`
- 来源：`ghg-product-2011`

##### 废物流

##### 基本流

### 过程：归属车辆的实际使用 (`use`)

#### 输入

##### 产品流

###### 交流电 (`traction_electricity`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：原始记录换算为原生MJ；B为直接归属量或池量乘目标驱动除完整全部受益者驱动，仅归属一次。已归属量跳过再次分配。以相容有限供应参考R>0仅展开I=B*V/(Q*R)一次；I不再次归一化。供应记账包括消耗子批次及未记账不可逆损失；不得重复供应方已涵盖部件。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_use`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_traction_electricity)
  - 上限：max(H_traction_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 traction_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 柴油 (`diesel_fuel`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：原始记录换算为原生kg；B为直接归属量或池量乘目标驱动除完整全部受益者驱动，仅归属一次。已归属量跳过再次分配。以相容有限供应参考R>0仅展开I=B*V/(Q*R)一次；I不再次归一化。供应记账包括消耗子批次及未记账不可逆损失；不得重复供应方已涵盖部件。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_use`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel_fuel)
  - 上限：max(H_diesel_fuel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_fuel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 压缩气态氢 (`hydrogen_fuel`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：压缩气态氢
- 流属性/单位：质量 / kg
- 数量规则：原始记录换算为原生kg；B为直接归属量或池量乘目标驱动除完整全部受益者驱动，仅归属一次。已归属量跳过再次分配。以相容有限供应参考R>0仅展开I=B*V/(Q*R)一次；I不再次归一化。供应记账包括消耗子批次及未记账不可逆损失；不得重复供应方已涵盖部件。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_use`
- 来源：`ghg-product-2011`

###### 铁路货车牵引服务 (`haulage`)

无动力货车以本服务获得牵引时适用；不得重复其包含的牵引能源、机车资本及排放。客车和其他牵引须增加准确匹配的流卡。

- 选定流：铁路货车牵引服务
- 流属性/单位：货车距离 / wagon-km
- 数量规则：原始记录换算为原生wagon-km；B为直接归属量或池量乘目标驱动除完整全部受益者驱动，仅归属一次。已归属量跳过再次分配。以相容有限供应参考R>0仅展开I=B*V/(Q*R)一次；I不再次归一化。供应记账包括消耗子批次及未记账不可逆损失；不得重复供应方已涵盖部件。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_use`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_haulage)
  - 上限：max(H_haulage)
  - 单位：wagon-km
  - 基准：每参考流，按 qa_matched_records 独立核对 haulage
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

###### 化石二氧化碳，排入空气 (`co2`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：化石二氧化碳，排入空气
- 流属性/单位：质量 / kg
- 数量规则：B为直接测量或有证据计算的归属排放质量，绝非上游燃料采购质量。仅报告E=B/Q一次；不展开供应向量。排除供应方已包含尾气。CO2采用实际氧化为CO2的碳质量乘44/12或实测净尾气，不再次扣减捕集。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_use`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_co2)
  - 上限：max(H_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 化石甲烷，排入空气 (`ch4`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：化石甲烷，排入空气
- 流属性/单位：质量 / kg
- 数量规则：B为直接测量或有证据计算的归属排放质量，绝非上游燃料采购质量。仅报告E=B/Q一次；不展开供应向量。排除供应方已包含尾气。CO2采用实际氧化为CO2的碳质量乘44/12或实测净尾气，不再次扣减捕集。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_use`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ch4)
  - 上限：max(H_ch4)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 ch4
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 一氧化二氮，排入空气 (`n2o`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：一氧化二氮，排入空气
- 流属性/单位：质量 / kg
- 数量规则：B为直接测量或有证据计算的归属排放质量，绝非上游燃料采购质量。仅报告E=B/Q一次；不展开供应向量。排除供应方已包含尾气。CO2采用实际氧化为CO2的碳质量乘44/12或实测净尾气，不再次扣减捕集。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_use`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_n2o)
  - 上限：max(H_n2o)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 n2o
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 氮氧化物，排入空气 (`nox`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。 本行以 kg NO2 当量计，仅采用一种报告路径。

- 选定流：氮氧化物，排入空气
- 流属性/单位：质量 / kg
- 数量规则：B为直接测量或有证据计算的归属排放质量，绝非上游燃料采购质量。仅报告E=B/Q一次；不展开供应向量。排除供应方已包含尾气。CO2采用实际氧化为CO2的碳质量乘44/12或实测净尾气，不再次扣减捕集。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_use`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_nox)
  - 上限：max(H_nox)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 nox
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 化石一氧化碳，排入空气 (`co`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：化石一氧化碳，排入空气
- 流属性/单位：质量 / kg
- 数量规则：B为直接测量或有证据计算的归属排放质量，绝非上游燃料采购质量。仅报告E=B/Q一次；不展开供应向量。排除供应方已包含尾气。CO2采用实际氧化为CO2的碳质量乘44/12或实测净尾气，不再次扣减捕集。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_use`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_co)
  - 上限：max(H_co)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 co
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 小于2.5微米的颗粒物，排入空气 (`pm25`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：小于2.5微米的颗粒物，排入空气
- 流属性/单位：质量 / kg
- 数量规则：B为直接测量或有证据计算的归属排放质量，绝非上游燃料采购质量。仅报告E=B/Q一次；不展开供应向量。排除供应方已包含尾气。CO2采用实际氧化为CO2的碳质量乘44/12或实测净尾气，不再次扣减捕集。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_use`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_pm25)
  - 上限：max(H_pm25)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 pm25
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：保养、维修及翻新 (`maint`)

#### 输入

##### 产品流

###### 铁路钢制轮对 (`wheelset`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：铁路钢制轮对
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：原始记录换算为原生Item(s)；B为直接归属量或池量乘目标驱动除完整全部受益者驱动，仅归属一次。已归属量跳过再次分配。以相容有限供应参考R>0仅展开I=B*V/(Q*R)一次；I不再次归一化。供应记账包括消耗子批次及未记账不可逆损失；不得重复供应方已涵盖部件。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_maint`
- 来源：`ghg-product-2011`

###### 铁路摩擦制动片 (`brakepad`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：铁路摩擦制动片
- 流属性/单位：质量 / kg
- 数量规则：原始记录换算为原生kg；B为直接归属量或池量乘目标驱动除完整全部受益者驱动，仅归属一次。已归属量跳过再次分配。以相容有限供应参考R>0仅展开I=B*V/(Q*R)一次；I不再次归一化。供应记账包括消耗子批次及未记账不可逆损失；不得重复供应方已涵盖部件。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_maint`
- 来源：`ghg-product-2011`

###### 润滑油 (`lube`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：润滑油
- 流属性/单位：质量 / kg
- 数量规则：原始记录换算为原生kg；B为直接归属量或池量乘目标驱动除完整全部受益者驱动，仅归属一次。已归属量跳过再次分配。以相容有限供应参考R>0仅展开I=B*V/(Q*R)一次；I不再次归一化。供应记账包括消耗子批次及未记账不可逆损失；不得重复供应方已涵盖部件。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_maint`
- 来源：`ghg-product-2011`

###### 自来水 (`water`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：自来水
- 流属性/单位：质量 / kg
- 数量规则：原始记录换算为原生kg；B为直接归属量或池量乘目标驱动除完整全部受益者驱动，仅归属一次。已归属量跳过再次分配。以相容有限供应参考R>0仅展开I=B*V/(Q*R)一次；I不再次归一化。供应记账包括消耗子批次及未记账不可逆损失；不得重复供应方已涵盖部件。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_maint`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water)
  - 上限：max(H_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 氢氧化钠 (`detergent`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：氢氧化钠
- 流属性/单位：质量 / kg
- 数量规则：原始记录换算为原生kg；B为直接归属量或池量乘目标驱动除完整全部受益者驱动，仅归属一次。已归属量跳过再次分配。以相容有限供应参考R>0仅展开I=B*V/(Q*R)一次；I不再次归一化。供应记账包括消耗子批次及未记账不可逆损失；不得重复供应方已涵盖部件。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_maint`
- 来源：`ghg-product-2011`

###### 1,1,1,2-四氟乙烷 (`r134a_supply`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。 仅对R134a按calc_refrigerant及cp_maint处理：P_U、P_R及绕过库存的P_I为互斥外部收货路线。仅对消耗未记账子批次数量及未记账不可逆损失丢弃归属首次供应；部分未使用库存保留标签及负担。成对内部回收回充及资产已涵盖带气设备转移不增加气体制造；外部再生气体仍须实际供应加工数据。

- 选定流：1,1,1,2-四氟乙烷
- 流属性/单位：质量 / kg
- 数量规则：原始记录换算为原生kg；B为直接归属量或池量乘目标驱动除完整全部受益者驱动，仅归属一次。已归属量跳过再次分配。以相容有限供应参考R>0仅展开I=B*V/(Q*R)一次；I不再次归一化。供应记账包括消耗子批次及未记账不可逆损失；不得重复供应方已涵盖部件。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_maint`
- 来源：`ghg-product-2011`

###### 铅酸蓄电池 (`lead_battery`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：铅酸蓄电池
- 流属性/单位：质量 / kg
- 数量规则：原始记录换算为原生kg；B为直接归属量或池量乘目标驱动除完整全部受益者驱动，仅归属一次。已归属量跳过再次分配。以相容有限供应参考R>0仅展开I=B*V/(Q*R)一次；I不再次归一化。供应记账包括消耗子批次及未记账不可逆损失；不得重复供应方已涵盖部件。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_maint`
- 来源：`ghg-product-2011`

###### 磷酸铁锂牵引电池 (`lithium_battery`)

仅有证据的磷酸铁锂正极及石墨负极牵引电池组配置使用本卡。供应方制造、更换及报废边界须与实际完整电池组和化学体系匹配。其他锂电化学体系仍属本类别，但使用前须增加体系专属产品、废物及处理卡并记录身份缺口。

- 选定流：磷酸铁锂牵引电池
- 流属性/单位：质量 / kg
- 数量规则：原始记录换算为原生kg；B为直接归属量或池量乘目标驱动除完整全部受益者驱动，仅归属一次。已归属量跳过再次分配。以相容有限供应参考R>0仅展开I=B*V/(Q*R)一次；I不再次归一化。供应记账包括消耗子批次及未记账不可逆损失；不得重复供应方已涵盖部件。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_maint`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_lithium_battery)
  - 上限：max(H_lithium_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 lithium_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 铁路轮对镟修服务 (`reprofiling`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：铁路轮对镟修服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：原始记录换算为原生Item(s)；B为直接归属量或池量乘目标驱动除完整全部受益者驱动，仅归属一次。已归属量跳过再次分配。以相容有限供应参考R>0仅展开I=B*V/(Q*R)一次；I不再次归一化。供应记账包括消耗子批次及未记账不可逆损失；不得重复供应方已涵盖部件。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_maint`
- 来源：`ghg-product-2011`

###### 交流电 (`maint_electricity`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：原始记录换算为原生MJ；B为直接归属量或池量乘目标驱动除完整全部受益者驱动，仅归属一次。已归属量跳过再次分配。以相容有限供应参考R>0仅展开I=B*V/(Q*R)一次；I不再次归一化。供应记账包括消耗子批次及未记账不可逆损失；不得重复供应方已涵盖部件。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_maint`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_maint_electricity)
  - 上限：max(H_maint_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 maint_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 废钢制轮对 (`steel_scrap`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：废钢制轮对
- 流属性/单位：质量 / kg
- 数量规则：实测原生移交质量仅为台账，可报告B/Q；本卡不展开供应向量、也不是排放。库存核对不再次调整称重移交。处理所有者单独使用实际处理质量；待处理为情景或缺口。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_maint`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_steel_scrap)
  - 上限：max(H_steel_scrap)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 steel_scrap
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废润滑油 (`used_oil`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：废润滑油
- 流属性/单位：质量 / kg
- 数量规则：实测原生移交质量仅为台账，可报告B/Q；本卡不展开供应向量、也不是排放。库存核对不再次调整称重移交。处理所有者单独使用实际处理质量；待处理为情景或缺口。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_maint`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_used_oil)
  - 上限：max(H_used_oil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 used_oil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废铅酸蓄电池 (`waste_battery`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：废铅酸蓄电池
- 流属性/单位：质量 / kg
- 数量规则：实测原生移交质量仅为台账，可报告B/Q；本卡不展开供应向量、也不是排放。库存核对不再次调整称重移交。处理所有者单独使用实际处理质量；待处理为情景或缺口。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_maint`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_battery)
  - 上限：max(H_waste_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废磷酸铁锂牵引电池 (`waste_lithium`)

仅计与lithium_battery配置及此前供应涵盖匹配的实测废弃磷酸铁锂正极及石墨负极牵引电池组。移交不确立再生或处理路线；其他体系须独立流卡。

- 选定流：废磷酸铁锂牵引电池
- 流属性/单位：质量 / kg
- 数量规则：实测原生移交质量仅为台账，可报告B/Q；本卡不展开供应向量、也不是排放。库存核对不再次调整称重移交。处理所有者单独使用实际处理质量；待处理为情景或缺口。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_maint`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_lithium)
  - 上限：max(H_waste_lithium)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_lithium
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废1,1,1,2-四氟乙烷 (`spent_r134a`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。 D_U、D_I及D_R为分别称重的废R134a非空气移交，不是空气或内部回收库存。保留子批次来源、既往记账及移交号。移交须交接及称重证据；实际处理和待处理情景分别追踪。

- 选定流：废1,1,1,2-四氟乙烷
- 流属性/单位：质量 / kg
- 数量规则：实测原生移交质量仅为台账，可报告B/Q；本卡不展开供应向量、也不是排放。库存核对不再次调整称重移交。处理所有者单独使用实际处理质量；待处理为情景或缺口。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_maint`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_spent_r134a)
  - 上限：max(H_spent_r134a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 spent_r134a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 碱性车辆清洗废水 (`washwater`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：碱性车辆清洗废水
- 流属性/单位：质量 / kg
- 数量规则：实测原生移交质量仅为台账，可报告B/Q；本卡不展开供应向量、也不是排放。库存核对不再次调整称重移交。处理所有者单独使用实际处理质量；待处理为情景或缺口。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_maint`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_washwater)
  - 上限：max(H_washwater)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 washwater
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 1,1,1,2-四氟乙烷，排入空气 (`r134a_air`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。 记录三个质量边界分别有证据的A_U+A_I+A_R，不作供应展开。每个实测空气项在本边界计算epsilon前扣除；未解释残差保持未解决，不能改称排放。

- 选定流：1,1,1,2-四氟乙烷，排入空气
- 流属性/单位：质量 / kg
- 数量规则：B为直接测量或有证据计算的归属排放质量，绝非上游燃料采购质量。仅报告E=B/Q一次；不展开供应向量。排除供应方已包含尾气。CO2采用实际氧化为CO2的碳质量乘44/12或实测净尾气，不再次扣减捕集。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_maint`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_air)
  - 上限：max(H_r134a_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：报废及废物处理 (`eol`)

#### 输入

##### 产品流

###### 废钢制铁路轮对电弧炉重熔服务 (`steel_recycling`)

有条件实际路线：已识别钢制铁路轮对废料在有记录去除油、涂层及不相容附件后，分选并进入电弧炉重熔。供应方钢种合金、废料组成及原始处理kg参考须匹配；其他炉型或仅机械预处理需独立具体卡或缺口。这是候选路线定义，不是发生或普遍性证据。

- 选定流：废钢制铁路轮对电弧炉重熔服务
- 流属性/单位：质量 / kg
- 数量规则：原生B是本具体废物及路线的实际处理质量，与移交和其他路线互斥。适用时先将全寿命义务归属责任受益者；以有限匹配R>0仅展开I=B*V/(Q*R)一次。一个所有者负责供应边界中的下游残余；未涵盖残余需独立具体卡或缺口。替换情景以防重复记账。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_eol`
- 来源：`ghg-product-2011`; `unife-rolling-stock-eol-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_steel_recycling)
  - 上限：max(H_steel_recycling)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 steel_recycling
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废润滑油再精炼服务 (`oil_rerefining`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：废润滑油再精炼服务
- 流属性/单位：质量 / kg
- 数量规则：原生B是本具体废物及路线的实际处理质量，与移交和其他路线互斥。适用时先将全寿命义务归属责任受益者；以有限匹配R>0仅展开I=B*V/(Q*R)一次。一个所有者负责供应边界中的下游残余；未涵盖残余需独立具体卡或缺口。替换情景以防重复记账。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_eol`
- 来源：`ghg-product-2011`; `unife-rolling-stock-eol-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_oil_rerefining)
  - 上限：max(H_oil_rerefining)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 oil_rerefining
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废润滑油危险废物焚烧服务 (`oil_incineration`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：废润滑油危险废物焚烧服务
- 流属性/单位：质量 / kg
- 数量规则：原生B是本具体废物及路线的实际处理质量，与移交和其他路线互斥。适用时先将全寿命义务归属责任受益者；以有限匹配R>0仅展开I=B*V/(Q*R)一次。一个所有者负责供应边界中的下游残余；未涵盖残余需独立具体卡或缺口。替换情景以防重复记账。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_eol`
- 来源：`ghg-product-2011`; `unife-rolling-stock-eol-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_oil_incineration)
  - 上限：max(H_oil_incineration)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 oil_incineration
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废铅酸蓄电池机械破碎、脱硫及回转炉再生铅熔炼服务 (`lead_recycling`)

有条件实际路线：有记录的铁路辅助铅酸电池经机械破碎，电解液及铅膏分离脱硫，含铅部分进入回转炉再生熔炼。须匹配富液、AGM或胶体构造、电解液及铅质量，以及供应方整电池或含铅部分参考量；不得暗自等同kg。其他炉型或铅膏处理路线须独立具体卡或缺口。

- 选定流：废铅酸蓄电池机械破碎、脱硫及回转炉再生铅熔炼服务
- 流属性/单位：质量 / kg
- 数量规则：原生B是本具体废物及路线的实际处理质量，与移交和其他路线互斥。适用时先将全寿命义务归属责任受益者；以有限匹配R>0仅展开I=B*V/(Q*R)一次。一个所有者负责供应边界中的下游残余；未涵盖残余需独立具体卡或缺口。替换情景以防重复记账。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_eol`
- 来源：`ghg-product-2011`; `unife-rolling-stock-eol-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_lead_recycling)
  - 上限：max(H_lead_recycling)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 lead_recycling
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废磷酸铁锂牵引电池水相酸浸及锂盐沉淀再生服务 (`lithium_recycling`)

有条件实际路线：匹配的磷酸铁锂及石墨牵引电池组经安全放电、拆解和机械预处理后，进行水相酸浸及锂盐沉淀。核实实际化学体系、预处理、试剂路线、电池组至处理部分的质量换算及供应参考R；其他正极体系或火法供应数据不相容，须独立具体卡或缺口。

- 选定流：废磷酸铁锂牵引电池水相酸浸及锂盐沉淀再生服务
- 流属性/单位：质量 / kg
- 数量规则：原生B是本具体废物及路线的实际处理质量，与移交和其他路线互斥。适用时先将全寿命义务归属责任受益者；以有限匹配R>0仅展开I=B*V/(Q*R)一次。一个所有者负责供应边界中的下游残余；未涵盖残余需独立具体卡或缺口。替换情景以防重复记账。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_eol`
- 来源：`ghg-product-2011`; `unife-rolling-stock-eol-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_lithium_recycling)
  - 上限：max(H_lithium_recycling)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 lithium_recycling
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废1,1,1,2-四氟乙烷再生服务 (`r134a_reclaim`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。 仅计与废R134a纯度污染及实测处理质量匹配的实际再生；关联移交号但不等同移交和处理。已记账气体不再次制造；再生加工仅展开一次。待处理质量保持独立情景或缺口，处理残余须供应方闭合或具体缺口。

- 选定流：废1,1,1,2-四氟乙烷再生服务
- 流属性/单位：质量 / kg
- 数量规则：原生B是本具体废物及路线的实际处理质量，与移交和其他路线互斥。适用时先将全寿命义务归属责任受益者；以有限匹配R>0仅展开I=B*V/(Q*R)一次。一个所有者负责供应边界中的下游残余；未涵盖残余需独立具体卡或缺口。替换情景以防重复记账。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_eol`
- 来源：`ghg-product-2011`; `unife-rolling-stock-eol-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_reclaim)
  - 上限：max(H_r134a_reclaim)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_reclaim
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废1,1,1,2-四氟乙烷热销毁服务 (`r134a_destroy`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。 仅计匹配废R134a的实际热销毁；实测处理质量不同于D_U、D_I、D_R移交。不将未解释制冷剂残差当作移交废物。实际销毁替代其待处理情景；供应方销毁尾气及残余仅有一个所有者，不重复作为直接制冷剂空气排放。

- 选定流：废1,1,1,2-四氟乙烷热销毁服务
- 流属性/单位：质量 / kg
- 数量规则：原生B是本具体废物及路线的实际处理质量，与移交和其他路线互斥。适用时先将全寿命义务归属责任受益者；以有限匹配R>0仅展开I=B*V/(Q*R)一次。一个所有者负责供应边界中的下游残余；未涵盖残余需独立具体卡或缺口。替换情景以防重复记账。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_eol`
- 来源：`ghg-product-2011`; `unife-rolling-stock-eol-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_destroy)
  - 上限：max(H_r134a_destroy)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_destroy
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 氢氧化钠铁路车辆清洗废水物化中和及沉淀处理服务 (`wash_treatment`)

有条件实际路线：实测氢氧化钠铁路车辆清洗废水经物化pH中和、金属或氢氧化物沉淀及固液分离。实测pH、碱度、溶解金属、油及COD、湿处理kg基准须匹配供应方接收条件及涵盖范围；仅生化处理或其他清洗化学体系需独立具体卡或缺口。一个处理所有者须涵盖出水、沉淀污泥和残余，否则明确保留未涵盖的具体流或缺口。

- 选定流：氢氧化钠铁路车辆清洗废水物化中和及沉淀处理服务
- 流属性/单位：质量 / kg
- 数量规则：原生B是本具体废物及路线的实际处理质量，与移交和其他路线互斥。适用时先将全寿命义务归属责任受益者；以有限匹配R>0仅展开I=B*V/(Q*R)一次。一个所有者负责供应边界中的下游残余；未涵盖残余需独立具体卡或缺口。替换情景以防重复记账。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_eol`
- 来源：`ghg-product-2011`; `unife-rolling-stock-eol-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_wash_treatment)
  - 上限：max(H_wash_treatment)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 wash_treatment
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 报废钢制铁路货车拆解服务 (`wagon_dismantling`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：报废钢制铁路货车拆解服务
- 流属性/单位：质量 / kg
- 数量规则：原生B是本具体废物及路线的实际处理质量，与移交和其他路线互斥。适用时先将全寿命义务归属责任受益者；以有限匹配R>0仅展开I=B*V/(Q*R)一次。一个所有者负责供应边界中的下游残余；未涵盖残余需独立具体卡或缺口。替换情景以防重复记账。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_eol`
- 来源：`ghg-product-2011`; `unife-rolling-stock-eol-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_wagon_dismantling)
  - 上限：max(H_wagon_dismantling)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 wagon_dismantling
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 铁路车辆破碎残余物填埋服务 (`residue_landfill`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：铁路车辆破碎残余物填埋服务
- 流属性/单位：质量 / kg
- 数量规则：原生B是本具体废物及路线的实际处理质量，与移交和其他路线互斥。适用时先将全寿命义务归属责任受益者；以有限匹配R>0仅展开I=B*V/(Q*R)一次。一个所有者负责供应边界中的下游残余；未涵盖残余需独立具体卡或缺口。替换情景以防重复记账。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_eol`
- 来源：`ghg-product-2011`; `unife-rolling-stock-eol-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_residue_landfill)
  - 上限：max(H_residue_landfill)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 residue_landfill
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 报废钢制铁路货车 (`retired_wagon`)

仅在该具体配置实际出现时纳入；否则提供不存在证据。

- 选定流：报废钢制铁路货车
- 流属性/单位：质量 / kg
- 数量规则：实测原生移交质量仅为台账，可报告B/Q；本卡不展开供应向量、也不是排放。库存核对不再次调整称重移交。处理所有者单独使用实际处理质量；待处理为情景或缺口。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_eol`
- 来源：`ghg-product-2011`; `unife-rolling-stock-eol-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_wagon)
  - 上限：max(H_retired_wagon)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_wagon
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| allocate_disjoint | 优先细分再分配。直接和已归属量跳过份额。正公共池须具有覆盖全部受益者（含失败工作、非租赁活动和闲置能力）的有限非负驱动、正驱动和、且目标不超过总和。零池跳过除法；未知正池保持未解决。货币、租金及资产价格不是默认物理驱动。编组牵引采用有证据的阻力、能源或能力关系，不能重复车辆距离和乘客距离。 | `ghg-product-2011` |
| capital_conserve | 同时冻结阶段期初残余f及剩余能力C。跨互斥受益者的本阶段分配为N0*f*d/C；未分配本阶段残余=N0*f减本阶段记账之和。寿命修订以该残余及修订后原始剩余能力开始新阶段，或一致重述全部历史。不从已是残余的阶段再次扣减前阶段历史。退役在结清前扣除全部本阶段记账；全历史核对独立汇总原始原生N0。 | `ghg-product-2011` |
| recovery_no_credit | 区分可复用产品、可再生移交、回收潜力及实际处理。不默认避免生产信用或UNIFE回收系数。声明一种再生成分或闭环方法及明确归属和实际次生输出质量功能。供应方已涵盖处理及部件不得在前景重复。 | `ghg-product-2011`; `unife-rolling-stock-eol-2025` |

## 8. 前景数据采集、计算与质量规则

采集结果交付约定：数量规则声明在参考流基准上的最终原生交换数量。流卡的必须执行数量推导及协议采集方法仍为规范要求，包含全部计算规则引用、换算、归属、库存平衡、原生量与展开向量区分及匹配Q。汇总规则标识交付结果基准，不声称原始观测已归一。供应展开得到独立环境清单向量，不得把它作为同一原生交换的实体分子重复记账。计量基准检查只核对已声明的最终基准，不证明所保留推导的算术、经验输入、适用性或科学批准。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_asset | asset | 资本 | 资产原始配置及分阶段能力台账 | asset_id; configuration; original_quantity_N0; original_size; original_burden_basis; phase_id; residual_fraction_f; phase_capacity_C; all_beneficiary_capacity_time_d; idle; prior_and_current_postings; retirement; supplier_R; supplier_scope | 核查原始物料清单、投运、库房图纸、能力寿命证据、既往记账及供应方数据；同时冻结残余份额与剩余能力分母。 交付前必须执行的推导及核对：N0*f*d/C为原生量B；原始资产使用相应全寿命能力；所有受益者、失败工作和闲置的驱动合计不超过C；退役时扣除本阶段所有记账后结清本阶段残余。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | Item(s); h; dimensionless | 逐事件并于期间核对 | 观察窗及明确全寿命情景 | 全部归属车辆、库房及供应方 | 每参考流 | 原始签署或计量记录、边界矩阵、不确定性及独立库存路线核对。 |
| cp_rental | rental | 交付 | 车辆名册、租赁交接及服务采购记录 | vehicle_id; stratum; contract_id; duty_slot_id; substitution_id; actual_start_end_UTC; suspension; overlap; quality_acceptance; observation_window; meter_quantity; procurement_amount; supplier_R; shared_pool; all_driver; prior_inclusion | 在每个相容合同职责席位内对已接受区间取并集、裁剪到观察窗、剔除失败及暂停可用区间；每个区间关联实际车辆。替代或备用车重叠不能使同席位产生第二份产出，同一车辆也不能同时履行不相容的重叠席位。关联采购发票、云计费及仪表记录。 交付前必须执行的推导及核对：Q为接受的经过秒数之和除3600，再除每服务件的一小时；可用但未使用车辆计入。采购换算为原生单位、归属一次，再按B/(Q*R)展开。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | s; h; MJ; vehicle-km; Item(s) | 逐事件并于期间核对 | 观察窗及明确全寿命情景 | 全部归属车辆、库房及供应方 | 每参考流 | 原始签署或计量记录、边界矩阵、不确定性及独立库存路线核对。 |
| cp_use | use | 运行 | 车辆仪表、编组、燃料批次及尾气记录 | vehicle_id; consist_id; trip_id; duty; meter_import_export; fuel_open_receipt_close_return; lot_prior_posted; burned_mass; spill_mass; carbon_oxidized_to_CO2; carbon_in_CH4_CO_residue_capture; measured_exhaust; all_beneficiary_driver; supplier_scope 分批燃料碳源与碳含量、各来源氧化及捕集量、净排放测量边界、净排放中化石份额及依据。 NO、NO2 的分项质量或 NOx 汇总量、原始报告基准、单位、覆盖区间及换算证据。 | 读取牵引辅助仪表及燃料库存；区分库存损失与燃烧量、电制动外送与再生能量；核对编组归属及尾气实验室证据。 交付前必须执行的推导及核对：B为直接归属量或计量池乘目标驱动除完整驱动和。无动力车辆保留外部牵引归属。净供应在库存及成对调拨核对后等于燃烧量加不可逆未使用损失；期初批次既往记账状态控制上游供应。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 按来源核对各股净排放与同边界总量。 NOx 按 NO2 当量质量报告。仅对相同边界的 NO 和 NO2，千克 NO2 当量 = 千克 NO × 46/30 + 千克 NO2；若原始 NOx 以氮质量给出，则乘 46/14。比值来自名义摩尔质量。已按 NO2 当量报告的量直接采用，排除 N2O。 | kWh; MJ; kg; vehicle-km | 逐事件并于期间核对 | 观察窗及明确全寿命情景 | 全部归属车辆、库房及供应方 | 每参考流 | 原始签署或计量记录、边界矩阵、不确定性及独立库存路线核对。 |
| cp_maint | maint | 保养 | 部件更换、未使用库存及制冷剂质量记录 | vehicle_id; job_id; component_chemistry; lot_id; child_consumed; unposted_loss; prior_posting; unused_stock_open_receipt_close_return; installed_charge_open_close; charged_equipment_in_out; recovered_open_close; internal_transfers; direct_charge; measured_air_loss; dispatch_mass; treatment_owner; projected_life_obligation; U0; U1; I0; I1; R0; R1; P_U; P_R; P_I; T_UI; T_IR; T_RI; T_UR; E_in; E_out; Ret_U; Ret_R; D_U; D_I; D_R; A_U; A_I; A_R; epsilon_U; epsilon_I; epsilon_R; partial_child_prior_posting; cathode_anode_chemistry; pack_to_fraction_mass; furnace_route; wastewater_pH_alkalinity_metals_oil_COD | 核对物料清单、工单、称重交付及库存；分离未使用制冷剂、充注设备及回收气体；每次内部调拨在双方台账对应记录。 按calc_refrigerant逐一称量三个边界、外部绕库存充注及内部成对转移；独立测量空气量后再计算残差。核实实际供应处理技术及化学体系，不从流名称推定路线。 交付前必须执行的推导及核对：供应B包括实际消耗子批次数量及此前未记账的不可逆损失或丢弃；未使用且未记账子批次保留负担。已记账的成对回收调拨不是新原生采购。以实测移交为主，库存平衡仅核对，不再调整实测移交。 对U、I、R分别计算epsilon并按同号事件配对；库存充注T_UI及回收回充T_RI均进入I，实测空气先扣除，epsilon保持未解决。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; Item(s); MJ | 逐事件并于期间核对 | 观察窗及明确全寿命情景 | 全部归属车辆、库房及供应方 | 每参考流 | 原始签署或计量记录、边界矩阵、不确定性及独立库存路线核对。 子批次既往记账、转移双方质量、独立空气证据及实际炉型、化学体系、废水接收参数。 |
| cp_eol | eol | 处理 | 废物交接、实际路线及供应方边界记录 | vehicle_id; waste_id; chemistry; dispatch_id; measured_dispatch; storage; actual_treated_mass; treatment_date; route; operator; residue_destination; scenario_version; supplier_R; supplier_scope; treatment_owner; lifetime_driver; steel_grade_alloy; battery_construction; cathode_anode_chemistry; original_pack_mass; treated_fraction_mass; furnace_type; wastewater_pH_alkalinity_metals_oil_COD; sludge_effluent_scope | 分别读取称重单、交接单及实际处理证明；移交记录不要求处理已完成的证明。取得具体配置的拆解证据，涵盖电池、油、制冷剂、电子件及残余物。 逐卡核对电弧炉钢种、铅酸电池机械破碎脱硫及回转炉路线、磷酸铁锂石墨电池水相酸浸及锂盐沉淀、氢氧化钠洗车废水物化中和沉淀接收条件。 交付前必须执行的推导及核对：产生、库存、移交及实际处理分别记账。路线所有者仅对实际处理量B展开一次；待处理保留标记情景或缺口。全寿命义务先分给全部责任受益者，再匹配各Q。 原始整电池组或轮对与实际处理部分的kg须有实测换算；不以相同kg单位推定对象相同。只有一个路线所有者涵盖下游出水、污泥及炉渣，否则保留具体流或缺口。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; Item(s) | 逐事件并于期间核对 | 观察窗及明确全寿命情景 | 全部归属车辆、库房及供应方 | 每参考流 | 原始签署或计量记录、边界矩阵、不确定性及独立库存路线核对。 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_q | reference_service | Q=sum_i duration(相容职责席位接受且未暂停区间并集与观察窗交集)/3600。Q须正且有限；各项为秒，Q为单车一小时服务件数。 | 车辆名册; 接受区间端点; 观察窗 | Q | ghg-product-2011 |
| calc_capital | 资产卡 | B=N0*f*d/C；仅原生资产单位。供应展开I=B*V/(Q*R)。f和C同时冻结；N0、R、C正且有限，d在[0,C]、f在[0,1]，能力台账完整非负。 | N0; f; d; C; Q; R; V | B; I | ghg-product-2011 |
| calc_supply | 采购产品 | B=换算的直接量或换算池量*d/sum(all_d)；直接或已归属B不再分配。I=B*V/(Q*R)，供应参考单位须与B一致；展开I绝不变为原生B。全寿命义务B先归属全部责任受益者，再匹配各自Q。 | 原始记录; 原生换算; all_d; R; V; Q | B; I | ghg-product-2011 |
| calc_carbon | 直接化石CO2 | E_CO2=实测净CO2或实际氧化为CO2的碳*C系数44/12；燃料碳另与CH4、CO、其他含碳物、残余及捕集核对。完全氧化须有证据；实测净尾气不再扣减。上游供应质量和燃烧质量不同。 化石 CO2 行仅接收化石源净排放。按来源核算实际氧化为 CO2 的化石碳，折算后仅扣一次同源捕集量。实测量或因子已限定化石净排放时直接采用。对混合净烟气，以净 CO2 总质量乘有证据的净排放化石份额（0 至 1），生物源另列。不得直接套用燃料混配比、再次扣除捕集或重复分配。 | 实测尾气; 被氧化碳; 完整碳台账 | E_CO2 kg | ghg-product-2011 |
| calc_refrigerant | R134a卡 | 未使用U、已安装I及已回收R是互斥的kg实测边界。每个成对转移具有唯一事件号、相同质量、相反符号及相同子批次既往记账状态。T_UI为未使用库存向设备充注，T_IR为从设备抽回至回收库存，T_RI为回收气体再充注，T_UR为未使用库存送回收。外部P_U进入未使用库存，P_R进入回收库存，P_I为绕过两种库存的外部直接充注；三个采购项互斥。E_in及E_out为进出设备中所含制冷剂，不再作为气体采购。Ret_U及Ret_R为外部库存退回，D_U、D_I、D_R为实测非空气废物移交，A_U、A_I、A_R为空气排放的独立证据量，epsilon为未解释残差。全部期初期末量为实测库存或充注量：epsilon_U=U0+P_U-U1-T_UI-T_UR-Ret_U-D_U-A_U；epsilon_I=I0+P_I+T_UI+T_RI+E_in-I1-T_IR-E_out-D_I-A_I；epsilon_R=R0+P_R+T_IR+T_UR-R1-T_RI-Ret_R-D_R-A_R。各epsilon计算前先扣除实测空气排放；绝不把epsilon改称空气排放。其他跨边界转移须增加明确成对项。保留已消耗子批次、未记账损失丢弃及部分期末库存状态：转移本身不是新制造，首次消耗或不可逆损失丢弃仅对此前未记账的子批次数量记账；已记账回收气体复用不再次记原生供应。外部再生气体供应仍须具有实际供应处理边界。移交不是实际处理；路线所有者的实际处理另计，待处理量为情景或缺口。 | U0; U1; I0; I1; R0; R1; P_U; P_R; P_I; T_UI; T_IR; T_RI; T_UR; E_in; E_out; Ret_U; Ret_R; D_U; D_I; D_R; A_U; A_I; A_R; child_prior_posting | 分别的原生台账; 直接排放 | ghg-product-2011 |
| calc_final | 全部生命周期向量 | I_total=sum_互斥采购 B_j*V_j/(Q*R_j)+sum_自有实际处理 T_k*W_k/(Q*S_k)+E_direct/Q+H_expanded_perQ。采购与处理集合互斥并排除继承H；E不作供应展开；H已按本Q展开并归一化，不再除Q。排除参考产出及移交台账。缺失覆盖须明确；实际处理替代待处理情景或记版本差额。 | 互斥B; T; 匹配R; S>0; V; W; 直接E; 继承H; Q | I_total 每服务件 | ghg-product-2011 |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

以下为受来源原则及采集记录约束的自拟核算式，不是来源规定的经验铁路公式。合成量纲检查（非默认值）：2辆车取并集并裁剪后各36接受小时，Q=72服务件；144 kWh换为518.4 MJ，即每件7.2 MJ，然后仅作一次匹配供应展开。原始N0=2辆，阶段1的f=1、C=8000车辆小时、目标d=1200，得到B=0.3辆；其他受益者及闲置占2800小时（B=0.7），残余为1辆。修订同时冻结f=0.5及原始剩余能力C=2辆*1500 h=3000车辆小时；目标2*300=600小时给B=0.2辆，其他2400小时给0.8辆。若在目标600及其他900小时后退役，本阶段记账0.2+0.3后剩0.5辆；全历史0.3+0.7+0.2+0.3+0.5=2。Q=72、R=2原始车辆时资本向量系数为0.2/(72*2)=1/720。不反演V、不再次分配。燃料示例：期初10 kg已记账、收货35、期末8、退回2、燃烧33、不可逆损失2；总消耗和损失35；保留既往记账标签，期初10不重复制造。若批次证明先消耗已记账期初10、消耗新批次25，且期末8未记账、退回2，则本期新上游供应记账25 kg。废物示例：产生14、期初3、期末5、移交12；实际处理9、待处理3；之后处理3替代其情景，不再增加完整移交12的处理。

制冷剂合成守恒示例，全部为kg且非默认值：U0=7由已记账3和未记账4组成；P_U=13未记账；U1=9保持部分未记账期末库存；T_UI=6由已记账3及未记账3组成；T_UR=0、Ret_U=2为未使用未记账退回、D_U=2为未记账废弃液体、A_U=1为实测空气量，故epsilon_U=7+13-9-6-0-2-2-1=0。库存来源新上游记账=消耗未记账3+丢弃未记账2+排放未记账1=6；不重复记已记账3及期末9，已扣除退回后不再额外给信用。I0=18、P_I=2为未记账外部直接充注、T_UI=6、T_RI=4、E_in=5为资产数据已涵盖设备内充注、I1=26、T_IR=5、E_out=1、D_I=1及独立实测A_I=2，故epsilon_I=18+2+6+4+5-26-5-1-1-2=0。R0=5已记账、P_R=0、T_IR=5已记账、T_UR=0、R1=3、T_RI=4、Ret_R=0、D_R=2及实测A_R=1，故epsilon_R=5+0+5+0-3-4-0-2-1=0。本期原始气体供应总记账6+2=8；内部抽回及回充和E_in均不增加气体制造。直接空气合计1+2+1=4，非空气废物移交2+1+2=5。相容销毁服务实际处理其中3，另2待处理；记录移交不要求处理完成证明。总期初7+18+5，加外部13+2及带气设备进口5=50；总期末9+26+3，加未使用退回2、带气设备出口1、非空气移交5及空气4=50。回收气体加工由实际处理所有者另记一次。

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| dq_identity | 全部具体卡 | 参考产品及未核实卡保持未解决；已核实电力及数量支持仅确立具名身份，不证明供应性能或铁路技术。 | 正式原始流、属性、单位链及供应边界。 |
| dq_complete | 全部分层及时间范围 | 所有实际部件、路线及未来义务须有发生或不存在证据、具体流及不确定性；未知未来处理不为零。 | 物料清单、责任矩阵、事件和生命周期能力台账。 |
| dq_eol | 全部处理 | 设计可回收性不是实际回收；独立核查路线、残余所有者及情景替换。 | 称重、交接及路线证明；供应边界。 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| validate_reference | 要求完整限定信息、有限Q>0、同职责及替代车可用性不重复且车辆不重复预订、功能质量已接受及原始编组换算正确。 | `ghg-product-2011` |
| validate_typed | 核查原始、原生、归属、B、Q、R及向量各阶段单位、有限且有界的全受益者份额、阶段残余守恒及供应涵盖不重复。分别核查直接排放、继承向量及废物台账。 | `ghg-product-2011` |
| validate_evidence | 未解决身份、实际使用或基础设施或未来路线证据缺失、无法支持的计量关系须保持问题或人工复核，并阻止完整使用声明。结构检查不构成科学批准、翻译审定或全影响LCA合规。 | `ghg-product-2011` |
| verify_fossil_origin | 缺少化石来源证据时将化石 CO2 数量标为未解决，不得把未分源总量全部记为化石排放。 | `ghg-product-2011` |
| verify_nox_basis | 拒绝将 NOx 总量与同一排放的分项相加。物种组成或质量口径不明且无法换算时保留缺口。 | `ghg-product-2011` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 铁路车辆租赁可用性的前景生命周期清单。 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅用于已声明相容车辆层和有记录的生命周期边界及时间范围。 |
| excluded_use | 未经额外功能建模的客货运输效率比较、融资、通用列车模型、存在证据缺口时的全寿命声明。 |
| required_metadata | 全部必需限定信息、Q区间证据、所有权及阶段台账、供应参考R及阶段涵盖、地域和时间。 |
| required_quality_disclosure | 身份缺口、来源限制、实际及情景份额、遗漏与不确定性、已执行及跳过检查和完整性。 |
| update_trigger | 配置、职责或合同改变，新增实测使用或未来证据，寿命修订或退役，供应边界或处理路线改变。 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD CPC Ver.3.0 Explanatory Notes, 30 June2025, PDF396–398. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 73部类及731、7311父类和73113完整纳入排除。父类融资交叉引用71140与子类71152不同；不推定替换身份。 |
| ghg-product-2011 | standard | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), PDF29–32,37–40,64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅功能参考、生命周期透明度、物理分配及44/12转换背景。为产品温室气体来源；资本纳入和分阶段核算为自拟类别规则，不是来源要求。不采用默认时间范围或全影响权威。 |
| unife-rolling-stock-eol-2025 | handbook | UNIFE guidelines for ISO21106:2019 railway applications: recyclability and recoverability calculation method for rolling stock, version2025-04-07, PDF1,2,5,8–13. https://www.unife.org/wp-content/uploads/2026/01/2025-04-UNIFE-Guidelines-for-Train-Recycling.pdf | 交付状态车辆报废路线、物料清单及预处理、拆解、破碎、残余核查。不是ISO全文、实际回收证据或全生命周期权威。不引入其保养排除；不采用寿命、回收系数或信用。 |
