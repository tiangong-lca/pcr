---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.sewerage-and-sewage-treatment-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 城镇污水活性污泥处理服务

## 1. 范围与适用性

本 PCR 适用于以生活污水为主的城镇污水集中处理厂运行。适用工艺为活性污泥法与二次沉淀，出水经许可排口直接排入地表水，污泥在厂内机械脱水后作为废物交接。适用流程实际采用的初沉、活性污泥系统内脱氮除磷、化学除磷、消毒及配套脱氯应纳入。独立的管网收集和泵送、专门处理工业废水、化粪池和化学厕所清掏维护、专门的再生水生产、厂内污泥消化或热处理、废物交接后的处理均不在范围内。独立运行的处理线须能区分其水量、排放和环境负荷方可适用。 `unsd-cpc3-2025`、`epa-npdes-inspection-2017`

CPC 3.0 子类 94110 同时包括通过污水管网移除污水与污水处理，其范围宽于本方法。子类 94120 涵盖化粪池清掏和清洁，包括化学厕所维护。94110 注释还将水的收集或净化、污水管线的建造和维修、自营的供水管网输配及供水管网输配中介服务列在该子类范围之外。 `unsd-cpc3-2025`

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.sewerage-and-sewage-treatment-services |
| classification_refs | CPC 3.0:94110（narrower） |
| covered_products | 采用活性污泥法、由许可排口排入地表水并交接脱水污泥的城镇污水处理服务 |
| excluded_products | 污水管网服务；化粪池清掏；专门处理工业废水；水生产、再生和输配；独立的残余物处理 |
| representative_product | 按完成规定工艺的进水等效污水体积计量的城镇污水活性污泥处理服务 |
| production_route | 进水计量和预处理；活性污泥处理和二沉；排放控制；污泥机械脱水及交接 |
| market_state | 已完成的厂内处理服务，具备明确的排污许可、水量基准及实测运行绩效 |

## 3. 参考流

### 功能单位

| 字段 | 值 |
| --- | --- |
| What | 经声明的活性污泥处理流程完成城镇污水处理，受控排放至地表水并交接污泥 |
| How much | 1 m3 |
| How well | 厂站、报告期和汇水区进水构成；工艺与排口许可限值及统计周期；进出水 BOD5、COD、TSS 实测浓度和负荷；适用的氮、磷和消毒目标及结果；雨天运行、旁路和合规状态；污泥交接 |
| How long or cycle | 一次完整处理，以涵盖季节和雨天运行的同一报告期反映 |
| reference_flow_link | `treatment_service` |

### 参考流定义

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 城镇污水活性污泥处理服务 |
| 参考流属性 | 体积 `93a60a56-a3c8-22da-a746-0800200c9a66` |
| 参考单位组 | 体积 `93a60a57-a3c8-12da-a746-0800200c9a66` |
| 参考单位 | m3 |
| 必需限定信息 | 厂站、报告期及汇水区进水构成，包括工业来水；处理工艺及完成界面；受纳水体、厂站许可限值、统计周期和实测合规情况；进出水 BOD5、COD、TSS 浓度和负荷；适用的氮、磷、消毒目标及结果；雨天运行、旁路及不符合要求的水量；污泥湿质量、干固体及交接去向 |

只有进水来源构成和负荷、出水要求和实测水质、雨天工况代表性以及污泥边界一致的服务方可比较。按实际许可规定的监测位置、样品类型、单位、统计量和周期报告合规性。每立方米处理量表示运行活动量，不能据此推定满足当地许可要求。 `epa-npdes-inspection-2017`、`ea-wwtw-monitoring`

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_volume | treatment_service | 体积 | m3 | D 为报告期内完成全部规定处理阶段的外来污水进水等效净体积，且须为正值。扣除旁路或仅部分处理的水量，并根据待完成处理的污水储量实测变化校正。每股水量只计一次。采用进水等效体积，并单独核对最终排放水量。 |
| analyte_mass | 水体排放 | 质量 | kg | 将浓度与其代表的水量、排口及时间段对应。浓度以 mg/L 计、水量以 m3 计时，乘积乘以 0.001 得到 kg。保留实测分析指标和化学计量基准。 |
| sludge_basis | 污泥交接 | 质量 | kg | 采用实测出厂净湿质量和同期有代表性的总固体质量分数。湿质量和干质量分别记录，并记录含水率、库存变化和脱水液回流。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 城镇污水到达厂内回流接入点上游的首个进水计量点，并识别各股外来进水 |
| starting_condition_role | 待处理废物流 |
| product_classification_scope | 经许可排入地表水且交接脱水污泥的城镇污水集中活性污泥处理服务 |
| recursive_input_rule | 接收的污水作为废物输入并记录水量及污染负荷。污水产生和上游收集活动各自承担环境负荷。回流活性污泥和脱水液在厂内平衡中核对。 |
| upstream_dataset_requirement | 将外购电力、燃料、水及各项药剂与有代表性的供应数据集关联。单独披露本运行数据范围的基础设施和资本性维护覆盖情况。 |
| disclosure | 声明进水计量位置、厂站和排口、报告期、处理完成判定口径、运行工艺、当地许可、残余物交接和排除活动 |

| rule_id | Applies to | 规则 | source_ids |
| --- | --- | --- | --- |
| wastewater_start | 厂站和污水输入 | 前景边界从厂区进水口开始。排除上游管网泵送、厂外预处理及产生污水的活动所带来的生命周期负荷。保留进水污染物负荷，记录厂界内发生的排放。 | `unsd-cpc3-2025`, `epa-npdes-inspection-2017` |
| treatment_exit | 水线和泥线 | 纳入声明排口和单独旁路点的达标或超标排放，以及污泥、栅渣和沉砂的厂内处理及交接。交接后的厂外贮存、运输、处置、利用和下游排放在本服务边界之外。 | `epa-npdes-inspection-2017`, `ipcc-wastewater-2019` |
| event_boundary | 厂站和报告期 | 将厂内旁路和超标排放作为单独表征的厂站排放，并在厂站报告期总量中保留其运行负荷。旁路水量不计入分母。完成必要流程但超标的水量计入实测活动总量并单独披露。只有单独计量、可对应资源、流量和排放的分层数据，才能用于编制单独的达标服务数据。 | `epa-npdes-inspection-2017`, `ea-wwtw-monitoring` |
| internal_returns | 回流和暂存 | 在工序平衡中核对回流活性污泥、混合液内回流和脱水液回流。合计厂界交换量时抵消成对的厂内转移。纳入回流所消耗的能源和材料。 | `epa-npdes-inspection-2017` |
| infrastructure_scope | 厂站基础设施 | 本运行数据范围排除厂站初始建造与退役。纳入报告期内的运行耗材及更换件。披露此排除项，比较运行数据时采用一致的基础设施处理方式。 | `ec-environmental-footprint-2021` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| headworks | 进水计量和预处理 | required | 适用厂站 | 接收外来污水、格栅截留和沉砂 | 每 1 m3 参考流 |
| primary | 初次沉淀 | conditional | 运行初沉池 | 分离初沉污泥并送入泥线 | 每 1 m3 参考流 |
| biology | 活性污泥和二次沉淀 | required | 适用厂站 | 曝气、生物处理及固液分离 | 每 1 m3 参考流 |
| discharge | 最终出水和排放控制 | required | 适用厂站 | 消毒和脱氯（如采用）、出水及旁路排放核算 | 每 1 m3 参考流 |
| sludge | 污泥脱水和交接 | required | 适用厂站 | 脱水并向有记录的接收方移交污泥 | 每 1 m3 参考流 |
| support | 厂站公用工程和辅助系统 | conditional | 厂级或公用回路计量 | 核对各项外购投入后仅计一次 | 每 1 m3 参考流 |

清单卡片列出适用工艺的候选交换。对实际使用的厂站药剂和燃料、产生的废物以及各基本流物质逐一建行，并注明相应过程和排放区室。厂站原始记录可先用于确定数量。确认选定流、流属性、单位、方向及适用的排放区室后，方可绑定数据集交换。

### 过程：进水计量和预处理（`headworks`）

#### 输入

##### 废物流

###### 厂区进水口城镇污水（`sewage_inlet`）

该废物流由厂内回流接入点上游的进水口跨越厂界。

- 选定流：厂区进水口城镇污水
- 流属性/单位：体积 / m3
- 数量规则：采用外来进水全部计量体积，记录来源构成及负荷，含后续旁路部分。将报告期总量除以 D。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-npdes-inspection-2017`

#### 输出

##### 废物流

###### 城镇污水栅渣（`screenings`）

记录从厂站运出的格栅截留固体废物。

- 选定流：城镇污水栅渣
- 流属性/单位：质量 / kg
- 数量规则：采用运输或处置记录的净湿质量，记录储存量变化和接收方，并将报告期总量除以 D。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-npdes-inspection-2017`

###### 城镇污水沉砂（`grit`）

将沉砂与栅渣、脱水污泥分开记录。

- 选定流：城镇污水沉砂
- 流属性/单位：质量 / kg
- 数量规则：采用地磅记录的交接净湿质量，记录储存量变化和接收方，并将报告期总量除以 D。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-npdes-inspection-2017`

### 过程：初次沉淀（`primary`）

运行初沉时，将初沉污泥和沉淀后的污水作为厂内台账流，与接收工序配对。纳入新增公用工程用量。计算全厂外部清单时抵消这些厂内流。

### 过程：活性污泥和二次沉淀（`biology`）

#### 输入

##### 产品流

###### 氯化铁溶液（`ferric_chloride`）

该外购除磷药剂进入纳入边界的水线。

- 选定流：氯化铁溶液
- 流属性/单位：质量 / kg
- 数量规则：仅在投加该溶液除磷时纳入。计量溶液消耗量并与储罐库存核对，记录有效成分质量分数后除以 D。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-npdes-inspection-2017`

#### 输出

##### 基本流

###### 排入空气的一氧化二氮（`air_nitrous_oxide`）

该流为厂站运行向空气排放的基本流。

- 选定流：排入空气的一氧化二氮
- 流属性/单位：质量 / kg
- 数量规则：采用覆盖生物处理线各运行工况及其他有贡献源区的有代表性实测数据。以一氧化二氮的千克数报告并除以 D。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`ahn-activated-sludge-n2o-2010`, `ipcc-wastewater-2019`

###### 排入空气的甲烷（`air_methane`）

计入厂界内释放的甲烷，包括进水携带并在厂内释放的溶解甲烷。

- 选定流：排入空气的甲烷
- 流属性/单位：质量 / kg
- 数量规则：分别评估进水脱气、曝气和厂内固体处理中的释放量，汇总互不重叠的实际源区排放。将报告期甲烷质量除以 D。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`daelman-municipal-methane-2012`, `ipcc-wastewater-2019`

### 过程：最终出水和排放控制（`discharge`）

#### 输入

##### 产品流

###### 次氯酸钠溶液（`sodium_hypochlorite`）

该外购消毒剂进入排放控制工序。

- 选定流：次氯酸钠溶液
- 流属性/单位：质量 / kg
- 数量规则：仅在采用该溶液消毒时纳入。采用库存核对后的实际溶液投加量，记录有效成分浓度后除以 D。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-npdes-inspection-2017`

###### 亚硫酸氢钠溶液（`sodium_bisulfite_solution`）

仅当适用处理线采用该外购产品进行脱氯时纳入。其他脱氯剂按实际采购形态分别建流。

- 选定流：亚硫酸氢钠溶液
- 流属性/单位：质量 / kg
- 数量规则：以库存核对后适用处理线消耗的外购溶液质量计量，记录有效成分质量分数。厂内稀释用水不计入药剂质量。将溶液质量除以 D。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-dechlorination-2000`

#### 输出

##### 产品流

###### 城镇污水活性污泥处理服务（`treatment_service`）

本输出按进水等效基准 D 表示完成的处理服务。最终排口水量单独计量。

- 选定流：城镇污水活性污泥处理服务
- 流属性/单位：体积 / m3
- 数量规则：1 m3
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-npdes-inspection-2017`, `ea-wwtw-monitoring`

##### 基本流

###### 排入地表水的铵（`water_ammonium`）

按受纳水体和路径记录实际铵排放，包括单独监测的旁路。

- 选定流：排入地表水的铵
- 流属性/单位：质量 / kg
- 数量规则：将排放水量与铵实测浓度配对。仅在物种对应有据时从以 N 计的铵换算，汇总各时间段质量后除以 D。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-npdes-inspection-2017`, `ea-wwtw-monitoring`

###### 排入地表水的硝酸根（`water_nitrate`）

记录于排放位置测得的硝酸根，不计入受纳水体中的后续转化。

- 选定流：排入地表水的硝酸根
- 流属性/单位：质量 / kg
- 数量规则：将排放水量与硝酸根实测浓度配对。仅在物种对应有据时从以 N 计的硝酸根换算，汇总各时间段质量后除以 D。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-npdes-inspection-2017`, `ea-wwtw-monitoring`

###### 排入地表水的亚硝酸根（`water_nitrite`）

记录最终排口或单独监测的旁路实际排出的亚硝酸根。识别各排放对应的受纳区室。

- 选定流：排入地表水的亚硝酸根
- 流属性/单位：质量 / kg
- 数量规则：将亚硝酸根的物种特定浓度与对应排放水量配对。实测值以 N 计时，按 NO2 与 N 的摩尔质量比换算为亚硝酸根。汇总各时段的亚硝酸根质量后除以 D。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-anions-300-0`, `epa-npdes-inspection-2017`

###### 排入地表水的正磷酸盐（`water_orthophosphate`）

使用与声明清单物种匹配的正磷酸盐结果，并识别排口或旁路。

- 选定流：排入地表水的正磷酸盐
- 流属性/单位：质量 / kg
- 数量规则：将排放水量与正磷酸盐实测浓度配对。仅在以 P 计的测量值确指正磷酸盐时换算，汇总各时间段质量后除以 D。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-npdes-inspection-2017`, `ea-wwtw-monitoring`

###### 排入地表水的次氯酸（`water_hypochlorous_acid`）

仅当实际排口或旁路样品支持次氯酸（HOCl）为排放物种时适用。

- 选定流：排入地表水的次氯酸
- 流属性/单位：质量 / kg
- 数量规则：采用排放样品的物种特定浓度，或采用基于同一样品且经污水基质验证的物种分析结果。按有据可查的基准换算并与对应水量相乘，以 kg HOCl 计量后除以 D。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-dechlorination-2000`, `epa-residual-chlorine-2015`

###### 排入地表水的次氯酸根（`water_hypochlorite`）

仅当实际排口或旁路样品支持次氯酸根（OCl−）为排放物种时适用。

- 选定流：排入地表水的次氯酸根
- 流属性/单位：质量 / kg
- 数量规则：采用排放样品的物种特定浓度，或采用基于同一样品且经污水基质验证的物种分析结果。按有据可查的基准换算并与对应水量相乘，以 kg OCl− 计量后除以 D。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-dechlorination-2000`, `epa-residual-chlorine-2015`

###### 排入地表水的一氯胺（`water_monochloramine`）

仅当实际排口或旁路样品支持一氯胺（NH2Cl）为排放物种时适用。

- 选定流：排入地表水的一氯胺
- 流属性/单位：质量 / kg
- 数量规则：采用排放样品的物种特定浓度，或采用基于同一样品且经污水基质验证的物种分析结果。按有据可查的基准换算并与对应水量相乘，以 kg NH2Cl 计量后除以 D。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-dechlorination-2000`, `epa-chlorination-1999`, `epa-residual-chlorine-2015`

### 过程：污泥脱水和交接（`sludge`）

#### 输入

##### 产品流

###### 阳离子聚丙烯酰胺（`polyacrylamide`）

在机械脱水前投加的外购絮凝剂。

- 选定流：阳离子聚丙烯酰胺
- 流属性/单位：质量 / kg
- 数量规则：仅在使用该聚合物时纳入。核对外购规格和库存，将有效聚合物质量与稀释用水分开记录后除以 D。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-npdes-inspection-2017`

#### 输出

##### 废物流

###### 脱水城镇污水污泥（`dewatered_sludge`）

脱水污泥作为废物在有记录的交接点跨越厂界。

- 选定流：脱水城镇污水污泥
- 流属性/单位：质量 / kg
- 数量规则：以交接净湿质量除以 D。将对应的干固体质量和固体分数作为基准元数据，避免重复建立废物交换。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-npdes-inspection-2017`

### 过程：厂站公用工程和辅助系统（`support`）

#### 输入

##### 产品流

###### 电网电力（`purchased_electricity`）

该外购供应涵盖纳入边界的各工序计量用电。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：采用与账单和所涵盖的分表负荷核对后的报告期外购电量，包括曝气及污泥处理用电，再除以 D。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-npdes-inspection-2017`, `ec-environmental-footprint-2021`

###### 外购饮用水（`purchased_water`）

将外购公用水与外来污水分开纳入厂站水量平衡。

- 选定流：外购饮用水
- 流属性/单位：体积 / m3
- 数量规则：厂站运行使用外购饮用水时纳入，以归属本服务的计量用量除以 D，并记录纳入水量平衡的位置。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-npdes-inspection-2017`

###### 柴油（`diesel`）

记录归属本厂站的外购燃料，并将适用的直接燃烧排放单独建流。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：按设备和燃料牌号核对交货、调拨和库存。燃料供应量为适用运行实际燃烧量加有记录且可归属的未燃损失量，损失仅计一次。扣除未用退料和留存库存。仅以实际燃烧量估算尾气排放，另行记录未燃损失的实际去向。按有记录的燃料密度将体积换算为质量，再将供应量除以 D。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-npdes-inspection-2017`, `ec-environmental-footprint-2021`

#### 输出

##### 基本流

###### 排入空气的化石源二氧化碳（`diesel_co2_fossil`）

核算实际燃烧柴油中化石组分产生的二氧化碳。

- 选定流：排入空气的化石源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：采用分工况烟气实测值，或根据燃料碳含量、氧化程度及有记录的化石分数进行经验证的平衡核算，再除以 D。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-ghg-stationary-combustion`

###### 排入空气的生物源二氧化碳（`diesel_co2_biogenic`）

实际燃烧柴油含有经证实的生物源掺混组分时适用。

- 选定流：排入空气的生物源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：按掺混和燃料证明确定生物源碳，单独核算其排放，区别于化石源二氧化碳后除以 D。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-ghg-stationary-combustion`

###### 柴油燃烧排入空气的甲烷（`diesel_ch4`）

将尾气甲烷与污水处理过程中产生或释放的甲烷分开记录。

- 选定流：柴油燃烧排入空气的甲烷
- 流属性/单位：质量 / kg
- 数量规则：采用该物种的实测数据，或经独立审核且适用的源模型。合计归属本厂的各运行工况，再除以 D。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-ghg-stationary-combustion`

###### 柴油燃烧排入空气的一氧化二氮（`diesel_n2o`）

将尾气一氧化二氮与生物处理排放分开记录。

- 选定流：柴油燃烧排入空气的一氧化二氮
- 流属性/单位：质量 / kg
- 数量规则：采用该物种的实测数据，或经独立审核且适用的源模型，记录尾气后处理后除以 D。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-ghg-stationary-combustion`

###### 排入空气的一氧化碳（`diesel_co`）

该流为归属本厂的发动机尾气一氧化碳排放。

- 选定流：排入空气的一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：使用与尾气流量和运行时长对应的一氧化碳实测值，或经独立审核且适用的源模型，再除以 D。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-ap42-diesel-2025`

###### 排入空气的一氧化氮（`diesel_no`）

仅在有独立的一氧化氮证据支持质量时为该物种建模。

- 选定流：排入空气的一氧化氮
- 流属性/单位：质量 / kg
- 数量规则：采用实测或单独核实的物种质量并除以 D。仅有以 NO2 计的 NOx 总量无法确定一氧化氮质量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-ap42-diesel-2025`

###### 排入空气的二氧化氮（`diesel_no2`）

将实际二氧化氮质量与以二氧化氮当量报告的 NOx 总量区分。

- 选定流：排入空气的二氧化氮
- 流属性/单位：质量 / kg
- 数量规则：采用实测或单独核实的物种质量并除以 D。无法确定物种时，在监测台账中保留总量及其报告基准，并披露清单缺口。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-ap42-diesel-2025`

###### 排入空气的二氧化硫（`diesel_so2`）

该流为归属本厂的发动机运行二氧化硫排放。

- 选定流：排入空气的二氧化硫
- 流属性/单位：质量 / kg
- 数量规则：采用匹配的烟气数据，或使用实测柴油硫含量以及有据可查的释放和滞留量进行独立审核的平衡计算，再除以 D。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-ap42-diesel-2025`

###### 排入空气的粒径小于 2.5 微米的颗粒物（`diesel_pm25`）

按照采样及可凝结物基准记录实测尾气颗粒物分级量。

- 选定流：排入空气的粒径小于 2.5 微米的颗粒物
- 流属性/单位：质量 / kg
- 数量规则：采用匹配的颗粒物质量实测值或经独立审核且相容的源估算，并除以 D。避免与另一粒径分级或颗粒物总量重叠。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 m3 参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`epa-ap42-diesel-2025`

## 7. 分配与共产品处理

| rule_id | Applies to | 规则 | source_ids |
| --- | --- | --- | --- |
| single_service | 适用厂站或可单独核算的处理线 | 所有归属本服务的运行投入和直接排放均计入这一处理服务。排入环境的出水和作为废物交接的脱水污泥不作为共产品分配的依据。 | `epa-npdes-inspection-2017`, `ec-environmental-footprint-2021` |
| shared_burdens | 公用计量点及共享设备 | 优先用直接计量、批次或工单记录划分工序。对确需分摊的公用投入，逐项确定可证明的物理驱动因素，例如以实测流量和扬程确定泵送功耗，或以实测风机负载或需氧量确定曝气能耗。将分项与厂站总量核对，检验重要不确定性。仅对有证据表明由水量驱动的负荷采用简单水量比例。若存在重要的其他产品或服务且其负荷及排放无法按上述规则划分，该厂站不适用。 | `ec-environmental-footprint-2021`, `epa-npdes-inspection-2017` |
| no_substitution | 出水、污泥、栅渣和沉砂 | 报告交接去向及数量。任何回收主张、替代用水、肥料或能源、避免处置均在本服务清单之外。 | `ec-environmental-footprint-2021`, `ipcc-wastewater-2019` |

## 8. 前景数据采集、计算与质量规则

如有数据，采集一个完整运行年度的记录。采用较短窗口时，说明起止日期及季节和雨天负荷覆盖情况，将使用范围限制于有数据证明的工况。本节规定厂站监测台账。确认对应 Tiangong 流身份和单位后，再为具体交换建立关联的采集协议。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_water_ledger | headworks | 水量监测台账 | 经校准的累计流量计、水位和事件记录 | 仪表编号及位置；累计读数和时间；运行路径；外来进水和旁路；最终排放；外部补水；液体库存变化；带时间戳的仪表故障 | 核验仪表位置，并确保排除厂内回流。使用同一时间窗的累计读数差，处理计数器复位。若进水表计包含回流，扣除同一期间的实测回流量。识别各下游仪表上游的旁路位置，防止重复计量。 | m3 | 连续计量和事件记录，逐日核对 | 完整报告期 | 进水口、各处理线连接处、旁路点、贮存和排放 | 按路径汇总同期外部水量，并分别核对完成处理的服务量及排放水量 | 仪表校准及不确定性、时间同步、数据缺失和旁路事件记录、库存核对 |
| cp_water_quality | discharge | 进水、出水及旁路水质记录 | 实验室分析、工艺采样和许可监测 | 点位、时间和覆盖区间；代表水量；分析方法、指标和化学基准；浓度；报告限；许可统计口径；合规结果 | 采用经验证的方法，在分析物和许可允许时使用流量比例混合样。按要求取得具有代表性的瞬时样并单独记录。对于易反应的余氯，取样点为厂内脱氯（如有）后的实际排放位置或实际旁路排放点。记录方法、从采样至分析的时间及物种分析所需条件，如方法要求的 pH 和温度。采用经验证的短时保存条件，每个结果仅与其代表的排放水量配对。旁路采用与事件对应的监测或有依据的厂站特定估算，并报告不确定性。 | mg/L 和 m3，以及许可指定单位 | 按许可频率及代表性事件组织监测 | 与计量水量对齐，披露未采样的时段 | 厂内回流前的进水口、最终排口及实际旁路排放点 | 计算与水量匹配的负荷总量，单独重现许可统计量。报告采样覆盖及不确定性。 | 样品交接、质控与检出限、流量和采样匹配、实测与估算区分 |
| cp_sludge_ledger | sludge | 残余物交接和固体台账 | 称量凭证、接收回执、固体检测和库存记录 | 批次及日期；毛重及皮重；残余物类型；接收方；代表性总固体分数；期初期末湿质量和固体量；脱水液 | 核对出厂和接收凭证。每批或经论证的批次组合对应代表性含固率样品。检查称重控制，单独记录本期库存变化。 | kg 湿质量、kg 干固体、kg 固体/kg 湿质量 | 每次交接，配套代表性的含固率检测和库存检查 | 完整报告期 | 厂区交接点和厂内库存 | 按残余物类别汇总净湿质量和对应干固体质量，区分单位并另记回流液体 | 称量校准、交接核对、样品记录、含水率及库存变化 |
| cp_site_inputs | support | 公用工程与药剂活动台账 | 账单、校准表计、运行时间、投加和库房记录 | 表计及回路；材料或燃料规格；读数及时间；入库及库存；溶液密度和有效成分比例；运行记录及表计不确定性 | 根据工序分表和实际库存变化核对外购总量。记录各药剂投入的处理线，注明溶液或有效成分基准。 | kWh、kg、m3 | 连续计量或逐班记录，在结算或盘存周期核对 | 完整报告期 | 适用处理线及归属的公共辅助工序 | 分别汇总各材料和公用工程的实际用量，扣除单独计量的边界外用量后除以 D | 校准，账单与表计核对，有效成分浓度证明，工序划分记录 |
| cp_air_campaign | biology | 工艺直接排放监测 | 气体浓度和抽排风量记录或表面通量监测 | 源区；时间和运行工况；物种和化学基准；浓度和排气流量或通量和代表面积；背景；运行时长；数据覆盖 | 在代表性条件下覆盖主要处理和操作源区，雨天及异常工况重要时一并覆盖。将浓度与排气流量或通量与面积配对，考虑背景及监测覆盖。直接观测不充分时，仅采用经独立审核且与工艺和厂站相符的估算。 | 各物种的 kg | 连续监测或按工况多次监测 | 报告有代表性的时段和未覆盖工况 | 视适用性包括进水、活性污泥池、沉淀和污泥处理 | 按匹配时长积分；在证据支持的分层内作透明的延伸估算；不重叠汇总 | 仪器校准和空白，面积和工况覆盖，不确定性和模型来源记录 |
| cp_diesel_ledger | support | 固定式发动机运行及尾气监测 | 燃料计量、工况日志、燃料证明和排放源测试 | 发动机及其额定功率和尾气控制；逐次工况和运行时间；耗油量、碳来源和硫含量；尾气量及污染物质量或浓度；报告基准 | 将适用设备的实际燃烧量与交货、调拨、退料、库存变化及有记载的未燃损失核对。仅以实际燃烧量作为尾气排放活动量。纳入常规运行、测试及停电事件。优先采用污染物特定的源测试或相容的连续实测。估算须经独立审核，并核验发动机、燃料、负荷、尾气控制、物种和单位相符。 | 燃料及各污染物的 kg | 每次运行或事件，配套代表性排放源检测 | 完整报告期 | 归属本厂的固定式发电机和泵 | 核对各发动机合计耗油量。按源、物种和工况汇总尾气负荷。将归属本厂的质量除以 D。 | 发动机及燃料记录、实测或估算覆盖、适用性证据和不确定度 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| completed_volume | 处理服务 | D 等于外来污水进水量，扣除以未完成处理状态对外排放或转移的水量及未完成处理库存增量。各项均按进水等效量计。追踪单独计量的分流水量，使在本期返回并完成处理的水量只计一次。D 排除公用补水和厂内回流。 | 进水及各支路计量总量、工艺路径记录、未完成处理库存的进水等效量变化 | 完成处理的外来污水体积 D（m3），须为正值 | `epa-npdes-inspection-2017` |
| hydraulic_closure | 水量台账 | 核对外来污水、外部补水及降水等有记录的其他入水，与最终排口排放、排入环境的旁路水量、其他外部液体转移、湿残余物带出水量、蒸发及厂内总液体库存增量。抵消内部回流，记录平衡差及按仪表和估算不确定性确定的限值。 | 同期计量水量、库存、残余物含水量及任何雨量或蒸发估算 | 水量平衡差（m3）及不确定性 | `epa-npdes-inspection-2017` |
| discharge_load | 各实测分析物 | 各时间段负荷为 0.001 乘以浓度（mg/L）再乘以代表水量（m3），并汇总。汇总浓度以总负荷除以相应体积并换算单位。仅对代表性一致的时段计算进、出水负荷差，旁路及库存影响重要时纳入。去除量仅作为诊断指标，既不是基本流排放，也不是抵扣。仅按有据可查的化学计量及分析等效性转换分析基准。转换前保留原报告单位，直至方法支持换算。采用实际受纳区室，有依据时选用淡水区室。 | 配对的样品和水量、化学基准、报告限、排口和旁路标签 | 各互不重叠水体排放路径的分析物质量（kg），注明实测和估算占比 | `epa-npdes-inspection-2017`, `ea-wwtw-monitoring`, `epa-anions-300-0`, `epa-residual-chlorine-2015` |
| sludge_dry_solids | 每批污泥 | 净湿质量等于毛重减皮重。以净湿质量乘以匹配的干固体质量分数得到干固体质量。含水质量为湿质量减干固体质量。分残余物类别核对期初库存、本期产生量、期末库存与交接量。仅用有记录且适用的密度将残余物含水质量换算为体积。 | 称量记录、总固体测量及库存记录 | 同批次湿质量和干固体质量（kg）、含水基准及核对结果 | `epa-npdes-inspection-2017` |
| service_normalization | 外部交换 | 把各项归属于本服务的报告期交换量按其声明单位除以同报告期和边界的 D。归一化前先合计清单行和事件贡献。库存调整的正负号保留在平衡台账，清单保留实际交换方向。 | 报告期数值、公用负荷划分、水量 D | 每 1 m3 参考流的交换量 | `epa-npdes-inspection-2017`, `ec-environmental-footprint-2021` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| completeness_window | 所有交换 | 核对日期范围、工艺路径和厂站范围。记录缺测、替代方案、不确定性及工况代表性限制。比较前复查超出按仪表和测量不确定性确定的允许偏差的平衡结果。 | 仪表检查及平衡台账、不确定性说明、覆盖情况表 |
| actual_releases | 大气和水体 | 纳入正常运行和厂站事件的实际直接排放。区分真实零值、低于报告限、估算值和未知值。未观测排放为数据缺口。将厂站直接排放与出水排入受纳水体后生成的温室气体分开。排口测得的溶解态组分量与受纳水体中的后续温室气体生成量应分别核算。任何受纳水体内的后续计算独立建账，明确对应的实测负荷和模型范围。国家或其他厂站的默认因子不能确定本厂排放。 | 经验证的检测和校准、与工艺相符的证据和不确定性，或明确的数据缺口 |
| chemical_identity | 出水和旁路 | 保留原分析方法及报告基准，如以 N 计的亚硝酸根和以氯当量计的余氯。按排放路径、时段和受纳区室核算，每份实测质量仅计一次。硝酸根与亚硝酸根合计量、总氮、总磷及总余氯、游离余氯和化合余氯均为相应检测方法定义的汇总量。仅在汇总交换的定义和单位与分析方法及选用的清单方法一致时使用。若按组分建流，则排除涵盖这些组分的汇总量，只有清单方法支持且经核实互不重叠的剩余部分才可计入。其余汇总结果作为监测记录保留。不得根据投药量推算余氯释放量。单独的总余氯、游离余氯和化合余氯测值或假定组成比例均不能确定单一余氯物种的质量。BOD5、COD 和 TSS 作为处理绩效指标，除非所用清单方法可提供相容且互不重叠的交换。 | 原分析方法及单位、厂站物种证据、受纳区室、经核实的换算方法及汇总覆盖检查 |
| gross_burdens | 外购投入和输出 | 如适用，以来源证据分别记录化石和生物源二氧化碳。区分燃料供应和现场燃烧排放。其他重要的实际基本流排放逐项记录。厂外处置、回收情景及其结果单独记录。根据带日期的记录筛查固定式发动机测试和应急运行，披露污染物覆盖缺口。不得采用未经验证的通用燃烧因子。 | 消耗量核对、发动机日志、排放源测试和废物交接记录 |

## 9. 校验规则

| rule_id | Applies to | 规则 | source_ids |
| --- | --- | --- | --- |
| service_identity | 参考流和元数据 | 要求单一 1 m3 服务产品输出、明确的处理工艺及进水口和排口、正值 D、许可条件与实际状态、报告期及全部必需限定信息。 | `unsd-cpc3-2025`, `epa-npdes-inspection-2017`, `ea-wwtw-monitoring` |
| volume_and_load | 水量台账和排放 | 拒绝时间或厂站范围不一致的分子与分母。分别核对旁路、库存变化和最终排口，标记未解决的水量平衡差及以稀释表征去除的情况。要求水量和浓度配对、化学基准相容，且说明截尾数据处理。 | `epa-npdes-inspection-2017`, `ea-wwtw-monitoring` |
| handoff_basis | 栅渣、沉砂和污泥 | 核验交接量、干湿质量区别及可追溯的接收方。如有数据，同一批次污泥干固体和含水质量之和应等于湿质量。拒绝干、湿基重复登记为废物流。 | `epa-npdes-inspection-2017` |
| emission_evidence | 大气、水体和旁路排放 | 标记缺失或不具代表性的监测以及无据估算。确认排放区室和化学基准，防止许可分析指标或多个排放点重复计量。核实各余氯物种均有实际排放样品的专门证据，并核对氯当量换算是否符合报告物种及分析方法。证据尚未解决时标记相应覆盖不完整。 | `epa-npdes-inspection-2017`, `ipcc-wastewater-2019`, `ahn-activated-sludge-n2o-2010`, `daelman-municipal-methane-2012`, `epa-residual-chlorine-2015` |
| transfer_and_allocation | 污水、公用服务和废物输出 | 拒绝继承污水产生负荷、无依据的分摊、本厂清单内的上游管网运行和下游避免负荷抵扣。核验运行公用工程及厂站排放仅归属一次。 | `epa-npdes-inspection-2017`, `ec-environmental-footprint-2021` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一项满足限定条件的城镇污水处理服务的厂站运行清单，关联外购投入的背景数据 |
| downstream_use | 将该服务与同边界交付的有记录污水关联，要求负荷和处理要求相容 |
| allowed_use | 对工艺、负荷、水质、排放和污泥管理边界可比的运行处理服务建模 |
| excluded_use | 污水管网和化粪池服务、从收集到处置的完整系统、再生水产品核算、许可合规认证或条件未指定的通用污水处理 |
| required_metadata | 参考流限定信息、服务和废物交接定义、采集期、水量及固体平衡记录、分配与背景关联 |
| required_quality_disclosure | 合规和旁路事件、监测完整性、检出限和缺测处理、不确定性、基础设施排除或排放覆盖缺口 |
| update_trigger | 进水构成、排口或许可、处理或污泥工艺、重要直接排放证据或代表性运行条件变化 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [联合国统计司《CPC 3.0 解释性注释》，2025 年 6 月 30 日，第 513 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 94110 纳入排除范围和相邻 94120，支持较窄的分类引用 |
| epa-npdes-inspection-2017 | official_guidance | [美国环保署《NPDES 合规检查手册》（2017），第 4–7 章及第 10 章](https://www.epa.gov/compliance/compliance-inspection-manual-national-pollutant-discharge-elimination-system) | 污水及污泥处理边界、校准的流量测量、采样与记录。具体要求采用实际厂站许可。 |
| ea-wwtw-monitoring | official_guidance | [英格兰环境署《污水处理厂处理、监测和合规限值》](https://www.gov.uk/government/publications/waste-water-treatment-works-treatment-monitoring-and-compliance-limits/waste-water-treatment-works-treatment-monitoring-and-compliance-limits) | 同时报送浓度、负荷及实际司法辖区合规情况，避免套用英格兰限值 |
| epa-anions-300-0 | official_guidance | [美国 EPA 方法 300.0，第 2.1 版，第 1 和 8 节及表 1A](https://www.epa.gov/sites/default/files/2015-08/documents/method_300-0_rev_2-1_1993.pdf) | 区分以 N 计的亚硝酸根、硝酸根和合并报告结果，确定污水检测的分析基准及样品处理要求。 |
| epa-chlorination-1999 | official_guidance | [美国 EPA 污水技术资料：加氯消毒，EPA 832-F-99-062，设计准则](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100EKRQ.TXT) | 识别加氯污水中可能出现的氯胺物种。厂站物种鉴定仍须依据实际排放证据。 |
| epa-dechlorination-2000 | official_guidance | [美国 EPA 污水技术资料：脱氯，EPA 832-F-00-022，适用性及亚硫酸盐脱氯化学](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1001L40.TXT) | 识别可能使用的脱氯剂及污水中可能存在的余氯物种。使用厂内控制措施之后的实际排放监测结果。 |
| epa-residual-chlorine-2015 | official_guidance | [美国 EPA 第 4 区，《总余氯现场筛查》，SESDPROC-112-R4，第 3.1 和 3.3 节](https://www.epa.gov/sites/default/files/2015-10/documents/field_screening_of_total_resid_chlorine112_af.r4.pdf) | 区分游离、化合及总余氯汇总结果，并记录采样至分析的时间。仅凭汇总筛查无法鉴定单独物种。 |
| ipcc-wastewater-2019 | official_guidance | [IPCC《2019 年修订版》第 5 卷第 6 章《污水处理及排放》](https://efdb.ipcc-nggip.iges.or.jp/public/2019rf/pdf/5_Volume5/19R_V5_6_Ch06_Wastewater.pdf) | 识别甲烷和一氧化二氮的直接排放路径，区分处理厂与排放后的过程。厂站清单不指定国家清单因子。 |
| ahn-activated-sludge-n2o-2010 | literature | [Ahn 等（2010），美国活性污泥法一氧化二氮监测调查](https://doi.org/10.1021/es903845y) | 活性污泥设施一氧化二氮排放变化的全规模证据，按实际运行评估排放 |
| daelman-municipal-methane-2012 | literature | [Daelman 等（2012），城镇污水处理过程甲烷排放](https://doi.org/10.1016/j.watres.2012.04.024) | 处理过程溶解甲烷释放的全规模证据。该研究包含污泥消化，所得厂站排放强度不适用于本工艺。 |
| ec-environmental-footprint-2021 | official_guidance | [欧盟委员会建议（EU）2021/2279，附件 I 第 4.5 节](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32021H2279R%2801%29) | 工序划分及因果物理关系分配原则；本 PCR 自行定义运行边界和废物交接 |
| epa-ghg-stationary-combustion | official_guidance | [美国环保署《固定源燃烧直接温室气体排放清单指南》](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P101AWWT.TXT) | 直接燃料燃烧温室气体核算，包括碳来源及按燃料或实测数据量化，不规定默认因子 |
| epa-ap42-diesel-2025 | official_guidance | [美国环保署《AP-42》，第 3.3 节和 3.4 节，2025 年 4 月](https://www.epa.gov/air-emissions-factors-and-quantification/ap-42-fifth-edition-volume-i-chapter-3-stationary-0) | 识别固定式柴油发动机尾气物种、颗粒物分级以及发动机类型、尾气控制和燃料的影响。不能从汇总污染物测值推定具体物种。 |
