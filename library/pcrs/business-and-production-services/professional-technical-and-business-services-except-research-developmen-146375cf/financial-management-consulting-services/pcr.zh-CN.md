---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.financial-management-consulting-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 财务管理咨询服务

## 1. 范围与适用性
本类别覆盖UN CPC3.0子类83112的跨供应方完整范围。单位为声明且已验收的财务咨询任务，包括按合同实际提供的建议、指导与运营协助。合并前区分流动性/资本结构、资本投资方案、资产管理建议、会计/预算控制、并购/国际融资任务。代表性任务是按约定进行流动性与预算诊断并交付建议及协助，不能将其作为类别边界。验收以书面工作要求为准，不以承诺投资回报为准。UN说明仅支持类别范围；2011年GHG来源仅支持一般服务单位/分配原则。下列详细采集、历史及时间规则是作者候选协议，不是已批准标准或行业平均。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.financial-management-consulting-services |
| classification_refs | CPC:3.0:83112 |
| covered_products | 跨供应方覆盖营运资本/流动性/资本结构、投资方案分析、资产管理建议、会计制度及预算控制设计、并购估值/支付/控制/国际融资的建议、指导与运营协助。排除经纪71521、投资组合71530及养老金71640管理。实际外包交易执行、记账、IT开发或研究是独立合格功能，不自动归为财务咨询。 |
| excluded_products | 经纪71521；投资组合71530；养老金71640管理；超出约定建议的独立记账/税务/IT执行 |
| representative_product | 一项明确范围及协助内容且已验收的流动性与预算咨询任务 |
| production_route | 范围界定→安全资料采集→财务诊断与备选方案→建议/指导/运营协助→验收及有限支持 |
| market_state | 供应方交付专业服务，可远程、现场或混合，单次及常年顾问合同分别声明 |


## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 提供约定财务管理建议、指导和/或运营协助 |
| 数量要求 | 1项已验收任务，采集覆盖相容批次的Q>0项已验收任务 |
| 性能要求 | 合同约定决策问题、覆盖实体、数据质量、交付物、复核标准与客户验收 |
| 使用寿命或周期 | 声明起止及有限协助、修正、安全保留/支持期限；常年顾问任务为一项明确期间，不假定年度等价 |
| reference_flow_link | accepted_service |


| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 财务管理咨询服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 功能层；建议/指导/协助职责；覆盖实体；决策问题；资料/模型范围；交付物；验收标准；起止；支持/保留期限；地域；交付方式；供应方边界；Q；失败工作处理 |

服务UUID未解决。计数属性/单位支持对象不能证明某天工流代表本服务。缺限定信息无法形成完整前景服务定义。不同期限、实体或决策复杂性不自动等价。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `accepted_basis` | accepted_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Q记录相容已验收任务数量，归一化产出1。无明确验收服务定义时，小时/金额不能换算任务。 |
| `energy_conversion` | 电力行 | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | kWh ×3.6=MJ，能量单位组 `93a60a57-a3c8-11da-a746-0800200c9a66`；不得从身份推断供应技术。 |
| `native_units` | 其他全部投入 | 逐行原生属性 | 逐行原生单位 | 展开前记录实测原生单位及同量纲供应方参考R；kg、m3、客公里、vCPU-hour、账户日及数量保持不同；无支持的属性/单位组保持未验证。 |


## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 收到客户任务及有记录资料，披露已有设备/存货及保留职责 |
| starting_condition_role | 前景服务入口，不是上游负荷截断 |
| product_classification_scope | CPC:3.0:83112 |
| recursive_input_rule | 相容已验收分包记录原生S及供应方参考，不递归至金额或被排除金融执行 |
| upstream_dataset_requirement | 匹配原生流、单位、R、技术、地域、年代、覆盖及分配；供应方展开向量单独追踪 |
| disclosure | 声明直接/供应方/预测覆盖、重叠、客户责任、后续义务与身份未解决项 |


| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `financial_scope` | 全部任务 | 跨供应方覆盖营运资本/流动性/资本结构、投资方案分析、资产管理建议、会计制度及预算控制设计、并购估值/支付/控制/国际融资的建议、指导与运营协助。排除经纪71521、投资组合71530及养老金71640管理。实际外包交易执行、记账、IT开发或研究是独立合格功能，不自动归为财务咨询。 | `un-cpc3-2025` |
| `activity_boundary` | 供应方职责 | 纳入实际资料采集与安全传送、建模/估值情景、尽调访问、专家分包、客户工作坊、实施协助、交付、修正/支持及归属本服务的设施、设备和末端处理。筛查实际活动并增加原子流，包括实际研究、培训、住宿、餐食、卫生、备用电源、耗材、废水及电子废物。示例卡不是类别截断或完整清单，不得因暂无卡片而遗漏重要职责。 | `ghg-product-2011` |
| `responsibility` | 客户与后续职责 | 客户投资金额、货币持仓、收入及预测节约是描述符，不是实物交换、Q或自动抵扣。不能因提供建议就纳入客户整个企业。明确约定的测量或实施责任。归档/安全与后续支持采用有限合同期限、保留要求及预测原生活动，披露未覆盖未来范围及实际/情景版本，不假定为零。 | `ghg-product-2011` |


## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| analysis | 财务诊断、建模与建议 | 必需 | 每个约定财务任务 | 采集资料、分析方案、设计制度与控制 | 已验收任务Q |
| delivery | 运营协助与验收 | 必需 | 实际签约的建议、指导或协助 | 客户会议、现场核验与约定交付 | 已验收任务Q |
| assets | 可重复使用设备供给 | 有条件 | 实际使用自有或租赁设备，核对上游范围 | 原生设备、维修与退役历史 | 资产特定原生容量，再除以Q |
| support | 共享设施与保留的服务义务 | 有条件 | 实际工作场所、安全归档或交付后支持责任 | 因果归属的设施及有限的合同后续义务 | 匹配期间活动，再除以Q |
| waste | 机密纸张废物处理 | 有条件 | 实际废纸，其他废物流须独立卡片 | 产生方、承运方与处理方分阶段核对 | 历史产生批次Q |


### 过程：财务诊断、建模与建议（`analysis`）

#### 输入

##### 产品流

###### 交流电（`analysis_electricity`）

电表或实测功率时长，并与场址总表核对.

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：3.6 × 归属分析的实测kWh / Q，保留电表边界
- 数值来源模式：foreground_record
- 适用范围：site_specific
- 归一化基准：每声明的参考流
- 基准类型：reference_flow
- 证据类型：collected_record
- 采集协议：`cp_analysis_electricity`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_analysis_electricity)
  - 上限：max(H_analysis_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 analysis_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 虚拟CPU计算服务（`cloud_compute`）

导出工作负载/任务及预留日志，对账发票；匹配供应方参考单位，不将CPU时等同kWh.

- 选定流：虚拟CPU计算服务
- 流属性/单位：计算时间 / vCPU-hour
- 数量规则：估值、流动性建模或数据室分析的供应方日志vCPU-hour / Q，已预留闲置容量仍须归属
- 数值来源模式：foreground_record
- 适用范围：site_specific
- 归一化基准：每声明的参考流
- 基准类型：reference_flow
- 证据类型：collected_record
- 采集协议：`cp_cloud_compute`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cloud_compute)
  - 上限：max(H_cloud_compute)
  - 单位：vCPU-hour
  - 基准：每参考流，按 qa_matched_records 独立核对 cloud_compute
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 财务数据库访问服务（`financial_database`）

许可证/访问记录及批次分配，核验供应方服务定义、含存储网络及用户范围.

- 选定流：财务数据库访问服务
- 流属性/单位：访问时间 / account-day
- 数量规则：归属任务的签约数据库账户日 / Q，将数据获取与计算分开
- 数值来源模式：foreground_record
- 适用范围：site_specific
- 归一化基准：每声明的参考流
- 基准类型：reference_flow
- 证据类型：collected_record
- 采集协议：`cp_financial_database`
- 来源：`ghg-product-2011`

###### 财务管理咨询服务（`subcontract_advice`）

读取分包合同、交付物与验收；递归展开前记录供应方边界及数量S.

- 选定流：财务管理咨询服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则： 实际已验收相容分包S / 原产出Q；仅按S/R_s乘以独立相容供应方向量，再除Q一次。R_s是供应方参考，不是Q加S。不相容服务另列。
- 数值来源模式：foreground_record
- 适用范围：site_specific
- 归一化基准：每声明的参考流
- 基准类型：reference_flow
- 证据类型：collected_record
- 采集协议：`cp_subcontract_advice`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_subcontract_advice)
  - 上限：max(H_subcontract_advice)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 subcontract_advice
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 未涂布化学浆印刷纸（wood-free）（`printing_paper`）

称量领用存货或按实测定量与面积换算页数；核对期初、接收、可用期末与损失.

- 选定流：未涂布化学浆印刷纸（wood-free）
- 流属性/单位：质量 / kg
- 数量规则： 实体领用及不可逆未使用损失与当期制造当量释放分别披露。本卡负荷数量=具名批次释放的未记原生当量 / 原Q；结转向量释放 / 原Q直接使用，不再次供应方展开。已记批次提取的新增制造负荷为零。保留纸种、纤维构成、再生含量及供应方批次证据；wood-free表示以化学浆纤维为主，不表示不含木浆。
- 数值来源模式：foreground_record
- 适用范围：site_specific
- 归一化基准：每声明的参考流
- 基准类型：reference_flow
- 证据类型：collected_record
- 采集协议：`cp_printing_paper`
- 来源：`ghg-product-2011`; `cepi-woodfree-glossary`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：运营协助与验收（`delivery`）

#### 输入

##### 产品流

###### 铁路客运服务（`rail_travel`）

客票、线路距离与人员名单；其他实际交通方式、住宿及相关出行独立增卡.

- 选定流：铁路客运服务
- 流属性/单位：乘客运输距离 / passenger-km
- 数量规则：财务现场访问及客户协助的实际公务客公里 / Q，仅在有证据无此活动时为零
- 数值来源模式：foreground_record
- 适用范围：site_specific
- 归一化基准：每声明的参考流
- 基准类型：reference_flow
- 证据类型：collected_record
- 采集协议：`cp_rail_travel`
- 来源：`ghg-product-2011`

###### 交流电（`delivery_electricity`）

记录会议室/设备功率、时长与用户；避免重复主办方/会场服务已含电力.

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：3.6 × 实测或核对的客户会议kWh / Q；仅实际提供时纳入培训或制度演示
- 数值来源模式：foreground_record
- 适用范围：site_specific
- 归一化基准：每声明的参考流
- 基准类型：reference_flow
- 证据类型：collected_record
- 采集协议：`cp_delivery_electricity`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_delivery_electricity)
  - 上限：max(H_delivery_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 delivery_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 财务管理咨询服务（`accepted_service`）

按约定问题、交付物、支持期限与质量取得客户验收；任务及变更ID去重.

- 选定流：财务管理咨询服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：foreground_record
- 适用范围：site_specific
- 归一化基准：每声明的参考流
- 基准类型：reference_flow
- 证据类型：collected_record
- 采集协议：`cp_accepted_service`
- 来源：`un-cpc3-2025`

##### 废物流

##### 基本流

### 过程：可重复使用设备供给（`assets`）

#### 输入

##### 产品流

###### 便携式计算机（`laptop_provision`）

资产序号/购置或租约及原始供应方清单；剩余负荷与前瞻容量历史；不假定寿命.

- 选定流：便携式计算机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则： 当期制造当量投入=期初N_rem*h/H_rem / 原批次Q；结转向量=期初V_rem*h/H_rem / 原Q，不再次展开。实体保管数量另记。使用当前剩余容量版本，不将原N0乘以修订后的剩余份额。
- 数值来源模式：foreground_record
- 适用范围：site_specific
- 归一化基准：每声明的参考流
- 基准类型：reference_flow
- 证据类型：collected_record
- 采集协议：`cp_laptop_provision`
- 来源：`ghg-product-2011`

###### 笔记本电脑锂离子电池（`battery_repair`）

维修工单、电池化学体系、称量质量与资产ID；拆下电池废物及实际处理路线独立列卡.

- 选定流：笔记本电脑锂离子电池
- 流属性/单位：质量 / kg
- 数量规则： 仅本电池事件：当期制造当量质量=期初N_rem,b*h_b/H_rem,b / 原批次Q；释放期初V_rem,b*h_b/H_rem,b / Q，不再次展开。原更换质量、实际装入/拆下质量及已记负荷分开；采用电池自身有依据的容量及历史。
- 数值来源模式：foreground_record
- 适用范围：site_specific
- 归一化基准：每声明的参考流
- 基准类型：reference_flow
- 证据类型：collected_record
- 采集协议：`cp_battery_repair`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_battery_repair)
  - 上限：max(H_battery_repair)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 battery_repair
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：共享设施与保留的服务义务（`support`）

#### 输入

##### 产品流

###### 交流电（`support_electricity`）

场址总表减各过程独立计量；共享期间采用物理驱动，有限未来支持情景独立版本.

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：3.6 × 经核对的设施/归档/支持kWh / 责任服务批次Q，与分析及交付分开
- 数值来源模式：foreground_record
- 适用范围：site_specific
- 归一化基准：每声明的参考流
- 基准类型：reference_flow
- 证据类型：collected_record
- 采集协议：`cp_support_electricity`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_support_electricity)
  - 上限：max(H_support_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 support_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 以热水供应的区域供热（`district_heat`）

读取热表与供应方交付边界，实际其他燃料或蒸汽各自独立列卡.

- 选定流：以热水供应的区域供热
- 流属性/单位：能量 / MJ
- 数量规则：按因果归属的实测交付热能 / 原批次Q，供应方热量已含燃料时不另加建筑燃料
- 数值来源模式：foreground_record
- 适用范围：site_specific
- 归一化基准：每声明的参考流
- 基准类型：reference_flow
- 证据类型：collected_record
- 采集协议：`cp_district_heat`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_district_heat)
  - 上限：max(H_district_heat)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 district_heat
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 饮用自来水（`potable_water`）

读取水表、占用及共享用户范围，实际排放的废水独立追踪.

- 选定流：饮用自来水
- 流属性/单位：体积 / m3
- 数量规则：场址实测用水按有记录占用或专用使用归属 / Q，升数除1000换算
- 数值来源模式：foreground_record
- 适用范围：site_specific
- 归一化基准：每声明的参考流
- 基准类型：reference_flow
- 证据类型：collected_record
- 采集协议：`cp_potable_water`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_potable_water)
  - 上限：max(H_potable_water)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 potable_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

###### 二氟甲烷，排入空气（`r32_leak`）

暖通承包方充注/回收及钢瓶存量、设备化学物质；其他制冷剂须逐物种独立卡，不套CO2燃料公式.

- 选定流：二氟甲烷，排入空气
- 流属性/单位：质量 / kg
- 数量规则：实际R32逸散质量按充注、回收与库存校正平衡得到，归属期间用户 / Q；仅适用实际R32设备
- 数值来源模式：foreground_record
- 适用范围：site_specific
- 归一化基准：每声明的参考流
- 基准类型：reference_flow
- 证据类型：collected_record
- 采集协议：`cp_r32_leak`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r32_leak)
  - 上限：max(H_r32_leak)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r32_leak
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：机密纸张废物处理（`waste`）

#### 输入

##### 产品流

###### 机密废纸粉碎服务（`paper_treatment`）

取得处理方批次接收与完成凭证，核对粉碎/再生范围；未覆盖的实际运输及下游路线单列.

- 选定流：机密废纸粉碎服务
- 流属性/单位：处理质量 / kg
- 数量规则：有记录的实际完成粉碎kg / 原产生批次Q，仅发运或接收kg不能证明完成
- 数值来源模式：foreground_record
- 适用范围：site_specific
- 归一化基准：每声明的参考流
- 基准类型：reference_flow
- 证据类型：collected_record
- 采集协议：`cp_paper_treatment`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_paper_treatment)
  - 上限：max(H_paper_treatment)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 paper_treatment
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 机密印刷废纸（`waste_paper`）

称量产生方废物，对应保密箱、承运方及处理方批次；未完成部分仍为存量并有明确情景.

- 选定流：机密印刷废纸
- 流属性/单位：质量 / kg
- 数量规则：实际产生废物kg / 产生批次Q，经贮存、发运、接收及处理保留事件ID，不重新产生
- 数值来源模式：foreground_record
- 适用范围：site_specific
- 归一化基准：每声明的参考流
- 基准类型：reference_flow
- 证据类型：collected_record
- 采集协议：`cp_waste_paper`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_paper)
  - 上限：max(H_waste_paper)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_paper
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `subdivide` | 当期共享资源 | 先细分直接使用。剩余原生量N_j按同期间全部受益方的合理物理活动驱动d_ij分配，a_ij=d_ij/sum_i d_ij。包括失败/放弃工作、闲置/预留容量及非研究用户。份额合计1并说明闲置归属。咨询工时可作为适当资源经验证的驱动，但不是产出；收入或金融资产值不是默认物理驱动。无物理关系时论证其他关系及敏感性。 | `ghg-product-2011` |
| `native_expansion` | 每个来源事件 | 计算前逐事件分类：相容产品/服务投入、结转清单负荷、直接基本流排放、废物保管转移或验收产出。仅相容产品/服务投入可使用同原生单位下独立记录的供应方参考R_s及供应方向量V_s。批次总量N按份额a分配后，原生结果=a*N/Q，展开结果=(a*N/R_s)*V_s/Q。若n或v已按原Q归一化，则保留n或v，已归一化投入n的展开为n/R_s*V_s，不再除Q。记录basis_status=cohort_total或normalized_per_reference及original_Q。结转向量直接释放，不再次展开。直接R32释放采用分配后的排放kg/Q，保留物种身份且无供应方R；废物保管采用实测kg/Q，无供应方R，不暗含处理因子；验收产出Q/Q=1 Item(s)，无供应方R。实际验收分包数量S及其独立合格供应方参考R_s分开记录，仅展开一次S/R_s*V_s后按验收产出Q归一化。不将Q+S等同于供应方参考，不将金额或不相容服务加至Q。保留供应方覆盖及内部转移重叠证据。 | `ghg-product-2011` |
| `asset_conservation` | 仅实际可复用资产 | 逐个实际笔记本购置或独立电池维修事件，将实体保管账与原生制造当量账、展开向量账分开。记录事件/资产ID、原N0、相容供应方R_s、供应方V_s、V0=N0/R_s*V_s、原容量定义/版本及依据、历史已记N_hist/V_hist、期初N_rem/V_rem/H_rem、本批次h、其他用户/失败/闲置h_o及期末。当前原生释放为N_rem*h/H_rem，而非N0*h/H_rem；结转向量释放为V_rem*h/H_rem，不再供应方展开。所有释放加期末等于期初；累计N0=N_hist+释放+期末，V0=V_hist+释放+期末。前瞻容量修订仅改变剩余H_rem，须有版本/原因/生效期间；原容量及已用历史保留在旧版本，N_rem/V_rem不变。电池质量及V0具有自身购入日期、已记历史、独立合理的未来受益方及剩余容量，不借用笔记本寿命，也不按每任务重复整份更换质量。设备及装入/拆下电池实体数量在实际转移/退役前仍在保管账，与当量释放分开。退役按有依据的历史责任批次及原Q仅一次结清剩余当量/向量；实际废物/运输/处理是独立新事件。供应方租赁已含制造/维修/末端时不得重复计入。 | `ghg-product-2011` |
| `stock_treatment` | 纸张存货与废物批次 | 耗材批次分别设实体账、制造当量账及结转向量账。逐批次/事件保留原采购N0/R_s/V0、已记原生当量/向量及受益方原Q、当期实体期初、未记当量/向量期初、接收状态、领用/损失批次归属、当期负荷释放及期末。提取已记账存货不产生新制造负荷；未记账存货仅一次释放其自身剩余原生当量及结转向量，包括不可逆未使用损失。不再次展开已结转向量，也不向可用期末存货重复记负荷。产生、接收及完成保持不同；即使当期Q变化或为零仍固定原产生Q。有限合同支持/归档/安全及待处理废物义务使用下述事件登记，包含原批次、责任方、期间、角色特定原生量/单位、状态及版本结算。当期粉碎是运营事件，不声称独立寿命义务摊销。实际完成唯一匹配情景并替换，或仅一次记相对于既记向量的差额；待履行/不完整职责及路线不确定性保持明确。 逐个原始废物批次保留产生群组、有限正值原始 Q，统一采用区间 [t0,t1) 及声明的兼容材料/水分/投入基准。G_store、T_transit、O_pending 分别为互斥的产生方存放、在途及运营方待完成状态。核对 G_open+generation+return_received_G+other_in_G=G_close+dispatch_G+other_out_G；T_open+dispatch_G+other_in_T=T_close+receipt_O+return_received_G+other_out_T；O_open+receipt_O+other_in_O=O_close+completed_input+other_out_O。每笔直接转移、拒收、退回及处理前损失均须有日期、事件编号和明确方向：运营方经在途退回时先记 O 的 other_out/T 的 other_in，再记 T 的 return_received_G/G 的 return_received_G。运营方直接退至产生方时改以 O 的 other_out/G 的 other_in 配对；产生方直接交付运营方时以 G 的 other_out/O 的 other_in 配对。专用 dispatch、receipt 或 return_received_G 事件不能再计入 other_in/other_out。各 other_out 分列配对内部转移、真实边界外流及有独立证据的处理前损失，保留具体去向和持续责任。内部配对转移仅抵销一次后才合并：total_open+generation+external_in=total_close+completed_input+external_out+pre_completion_loss，分别为总期初、产生、外部转入、总期末、完成投入、外部转出及处理前损失。毛额重复发运/接收不是新增产生或完成。库存及实际流量须有限非负；有符号未知残差单列为阻断缺口，不能推为空气、完成投入或补平数量。completed_input 是确实完成所指明操作的原始投入，不是接收量、预处理损失或回收产品产量。部分加工改变实物组成时，O_pending 采用有据原始投入状态当量，含未完成加工份额，与实测实物存量分开；未解决换算阻断闭合。另核对实际处理过程：实物期初+实际投料+辅助水+各其他物料投入=实物期末+产品+残渣+物种专属释放/损失，采用匹配的质量/组分/水分基准；能量保留自身单位。本区间投料可以不同于完成投入。处理产品、残渣和释放不额外作为处理前损失或从待完成状态二次扣除，供应方已覆盖释放不重复记。只有从同批有据零期初起点覆盖整个累计区间，才可省略期初；仅含正向流的简式还要求无反向或其他流。保管、情景替换及转出后续义务均保留原始 Q；连续下游阶段不得重复增加同一所指操作的完成量。 | `ghg-product-2011` |


## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_analysis_electricity | analysis | analysis_electricity | 原始事件记录 | 电表；kWh；任务ID；期间；分配驱动；供应方范围; source-event_ID；采集责任人；original_Q；期间；basis_status=cohort_total或normalized_per_reference；角色及直接/供应方/结转覆盖；独立相容供应方R_s/单位及V_s；归一化标记；既往展开ID | 电表或实测功率时长，并与场址总表核对; 3.6 × 归属分析的实测kWh / Q，保留电表边界 | MJ | 逐事件，逐月核对 | 完整来源期间与原服务批次，历史/未来分开保留 | 具名供应方/客户/上游场址及全部共享用户 | 每声明的参考流 | 保留原始记录、单位/换算、负责人、来源事件ID、供应方覆盖、对账与不确定性 |
| cp_cloud_compute | analysis | cloud_compute | 原始事件记录 | 任务；vCPU-hour；地域；硬件；期间；预留；供应方数据集范围; source-event_ID；采集责任人；original_Q；期间；basis_status=cohort_total或normalized_per_reference；角色及直接/供应方/结转覆盖；独立相容供应方R_s/单位及V_s；归一化标记；既往展开ID; contract_ID；duty_ID；event_ID；scenario_ID/版本；actual_ID/版本；replaces_ID；settlement_ID/版本及posted_once键；原cohort_ID/Q；responsible_party；起止及有限截止；原生量/单位及测量；仅投入事件有相容供应方R_s/单位/V_s；basis_status；实际/情景/待完成（actual/scenario/pending）状态；既记向量及原生量；替换总量或差额；结算历史与剩余待履行覆盖 | 导出工作负载/任务及预留日志，对账发票；匹配供应方参考单位，不将CPU时等同kWh; 估值、流动性建模或数据室分析的供应方日志vCPU-hour / Q，已预留闲置容量仍须归属；按唯一事件/情景/替换ID相对于既记原生/向量结算，保留原Q及待履行覆盖；不在未冲回情景之上叠加整份实际。 | vCPU-hour | 逐事件，逐月核对 | 完整来源期间与原服务批次，历史/未来分开保留 | 具名供应方/客户/上游场址及全部共享用户 | 每声明的参考流 | 保留原始记录、单位/换算、负责人、来源事件ID、供应方覆盖、对账与不确定性 |
| cp_financial_database | analysis | financial_database | 原始事件记录 | 合同；账户日；访问日志；许可证范围；受益方；供应方参考; source-event_ID；采集责任人；original_Q；期间；basis_status=cohort_total或normalized_per_reference；角色及直接/供应方/结转覆盖；独立相容供应方R_s/单位及V_s；归一化标记；既往展开ID | 许可证/访问记录及批次分配，核验供应方服务定义、含存储网络及用户范围; 归属任务的签约数据库账户日 / Q，将数据获取与计算分开 | account-day | 逐事件，逐月核对 | 完整来源期间与原服务批次，历史/未来分开保留 | 具名供应方/客户/上游场址及全部共享用户 | 每声明的参考流 | 保留原始记录、单位/换算、负责人、来源事件ID、供应方覆盖、对账与不确定性 |
| cp_subcontract_advice | analysis | subcontract_advice | 原始事件记录 | 分包ID；范围；验收S；日期；供应方边界；重叠ID; source-event_ID；采集责任人；original_Q；期间；basis_status=cohort_total或normalized_per_reference；角色及直接/供应方/结转覆盖；独立相容供应方R_s/单位及V_s；归一化标记；既往展开ID | 实际已验收相容分包S / 原产出Q；仅按S/R_s乘以独立相容供应方向量，再除Q一次。R_s是供应方参考，不是Q加S。不相容服务另列。 | Item(s) | 逐事件，逐月核对 | 完整来源期间与原服务批次，历史/未来分开保留 | 具名供应方/客户/上游场址及全部共享用户 | 每声明的参考流 | 保留原始记录、单位/换算、负责人、来源事件ID、供应方覆盖、对账与不确定性 |
| cp_printing_paper | analysis | printing_paper | 原始事件记录 | lot_ID；采购event_ID；原N0/R_s/V0；原受益方Q；历史已记原生当量/向量及posting_ID；实体期初/接收/领用/未用损失/期末；未记当量/向量期初；接收posting_status；领用/损失批次归属；当期原生当量/向量释放；未记期末；供应方纸种/纤维构成/再生含量；实测纸张面积/定量或质量; source-event_ID；采集责任人；original_Q；期间；basis_status=cohort_total或normalized_per_reference；角色及直接/供应方/结转覆盖；声明库存边界及区间；采购接收；未耗用转入/转出；实际消耗；不可逆未用损失；纳入范围内全部期末存货；配对接收方/事件编号；原份额/状态/Q；转移原生当量及向量坐标量与单位；对方接收证据；未解决残差 | 实体领用及不可逆未使用损失与当期制造当量释放分别披露。本卡负荷数量=具名批次释放的未记原生当量 / 原Q；结转向量释放 / 原Q直接使用，不再次供应方展开。已记批次提取的新增制造负荷为零。保留纸种、纤维构成、再生含量及供应方批次证据；wood-free表示以化学浆纤维为主，不表示不含木浆。 对适用耗材批次采用完整库存转移方程；未耗用外转不进入当前消耗/损失，并保留原负荷状态及对方接收记录。 | kg | 逐事件，逐月核对 | 完整来源期间与原服务批次，历史/未来分开保留 | 具名供应方/客户/上游场址及全部共享用户 | 每声明的参考流 | 保留原始记录、单位/换算、负责人、来源事件ID、供应方覆盖、对账与不确定性 |
| cp_rail_travel | delivery | rail_travel | 原始事件记录 | 行程；人数；距离；方式；用途；等级；期间；供应方范围; source-event_ID；采集责任人；original_Q；期间；basis_status=cohort_total或normalized_per_reference；角色及直接/供应方/结转覆盖；独立相容供应方R_s/单位及V_s；归一化标记；既往展开ID | 客票、线路距离与人员名单；其他实际交通方式、住宿及相关出行独立增卡; 财务现场访问及客户协助的实际公务客公里 / Q，仅在有证据无此活动时为零 | passenger-km | 逐事件，逐月核对 | 完整来源期间与原服务批次，历史/未来分开保留 | 具名供应方/客户/上游场址及全部共享用户 | 每声明的参考流 | 保留原始记录、单位/换算、负责人、来源事件ID、供应方覆盖、对账与不确定性 |
| cp_delivery_electricity | delivery | delivery_electricity | 原始事件记录 | 会议；设备；功率；小时；人数；场所范围；分配；Q; source-event_ID；采集责任人；original_Q；期间；basis_status=cohort_total或normalized_per_reference；角色及直接/供应方/结转覆盖；独立相容供应方R_s/单位及V_s；归一化标记；既往展开ID | 记录会议室/设备功率、时长与用户；避免重复主办方/会场服务已含电力; 3.6 × 实测或核对的客户会议kWh / Q；仅实际提供时纳入培训或制度演示 | MJ | 逐事件，逐月核对 | 完整来源期间与原服务批次，历史/未来分开保留 | 具名供应方/客户/上游场址及全部共享用户 | 每声明的参考流 | 保留原始记录、单位/换算、负责人、来源事件ID、供应方覆盖、对账与不确定性 |
| cp_accepted_service | delivery | accepted_service | 原始事件记录 | 任务；功能层；范围；覆盖实体；交付物；验收；起止；支持结束；Q; source-event_ID；采集责任人；original_Q；期间；basis_status=cohort_total或normalized_per_reference；角色及直接/供应方/结转覆盖；原生直接排放/保管/产出量；无供应方参考及供应方展开 | 按约定问题、交付物、支持期限与质量取得客户验收；任务及变更ID去重; 相容已验收任务Q / Q = 1 Item(s)；未完成及失败工作增加负荷但不增加验收产出 | Item(s) | 逐事件，逐月核对 | 完整来源期间与原服务批次，历史/未来分开保留 | 具名供应方/客户/上游场址及全部共享用户 | 每声明的参考流 | 保留原始记录、单位/换算、负责人、来源事件ID、供应方覆盖、对账与不确定性 |
| cp_laptop_provision | assets | laptop_provision | 原始事件记录 | 购置/维修event_ID；asset_ID；原N0/单位；供应方R_s/单位及V_s；原V0；容量依据及capacity_version/生效期间；历史已记N_hist/V_hist；期初N_rem/V_rem/H_rem；本批次h及original_Q；其他用户/失败/闲置h_o；期末N_rem/V_rem/H_rem；实体期初/装入/拆下/转移/退役/期末；退役event_ID及历史责任批次；供应方覆盖; source-event_ID；采集责任人；original_Q；期间；basis_status=cohort_total或normalized_per_reference；角色及直接/供应方/结转覆盖 | 当期制造当量投入=期初N_rem*h/H_rem / 原批次Q；结转向量=期初V_rem*h/H_rem / 原Q，不再次展开。实体保管数量另记。使用当前剩余容量版本，不将原N0乘以修订后的剩余份额。 | Item(s) | 逐事件，逐月核对 | 完整来源期间与原服务批次，历史/未来分开保留 | 具名供应方/客户/上游场址及全部共享用户 | 每声明的参考流 | 保留原始记录、单位/换算、负责人、来源事件ID、供应方覆盖、对账与不确定性 |
| cp_battery_repair | assets | battery_repair | 原始事件记录 | 购置/维修event_ID；asset_ID；原N0/单位；供应方R_s/单位及V_s；原V0；容量依据及capacity_version/生效期间；历史已记N_hist/V_hist；期初N_rem/V_rem/H_rem；本批次h及original_Q；其他用户/失败/闲置h_o；期末N_rem/V_rem/H_rem；实体期初/装入/拆下/转移/退役/期末；退役event_ID及历史责任批次；供应方覆盖; source-event_ID；采集责任人；original_Q；期间；basis_status=cohort_total或normalized_per_reference；角色及直接/供应方/结转覆盖 | 仅本电池事件：当期制造当量质量=期初N_rem,b*h_b/H_rem,b / 原批次Q；释放期初V_rem,b*h_b/H_rem,b / Q，不再次展开。原更换质量、实际装入/拆下质量及已记负荷分开；采用电池自身有依据的容量及历史。 | kg | 逐事件，逐月核对 | 完整来源期间与原服务批次，历史/未来分开保留 | 具名供应方/客户/上游场址及全部共享用户 | 每声明的参考流 | 保留原始记录、单位/换算、负责人、来源事件ID、供应方覆盖、对账与不确定性 |
| cp_support_electricity | support | support_electricity | 原始事件记录 | 场址电表；过程扣减；占用；归档存储；支持义务；期间；原批次Q; source-event_ID；采集责任人；original_Q；期间；basis_status=cohort_total或normalized_per_reference；角色及直接/供应方/结转覆盖；独立相容供应方R_s/单位及V_s；归一化标记；既往展开ID; contract_ID；duty_ID；event_ID；scenario_ID/版本；actual_ID/版本；replaces_ID；settlement_ID/版本及posted_once键；原cohort_ID/Q；responsible_party；起止及有限截止；原生量/单位及测量；仅投入事件有相容供应方R_s/单位/V_s；basis_status；实际/情景/待完成（actual/scenario/pending）状态；既记向量及原生量；替换总量或差额；结算历史与剩余待履行覆盖 | 场址总表减各过程独立计量；共享期间采用物理驱动，有限未来支持情景独立版本; 3.6 × 经核对的设施/归档/支持kWh / 责任服务批次Q，与分析及交付分开；按唯一事件/情景/替换ID相对于既记原生/向量结算，保留原Q及待履行覆盖；不在未冲回情景之上叠加整份实际。 | MJ | 逐事件，逐月核对 | 完整来源期间与原服务批次，历史/未来分开保留 | 具名供应方/客户/上游场址及全部共享用户 | 每声明的参考流 | 保留原始记录、单位/换算、负责人、来源事件ID、供应方覆盖、对账与不确定性 |
| cp_district_heat | support | district_heat | 原始事件记录 | 热表；MJ；期间；场址；驱动；供应方发热范围; source-event_ID；采集责任人；original_Q；期间；basis_status=cohort_total或normalized_per_reference；角色及直接/供应方/结转覆盖；独立相容供应方R_s/单位及V_s；归一化标记；既往展开ID | 读取热表与供应方交付边界，实际其他燃料或蒸汽各自独立列卡; 按因果归属的实测交付热能 / 原批次Q，供应方热量已含燃料时不另加建筑燃料 | MJ | 逐事件，逐月核对 | 完整来源期间与原服务批次，历史/未来分开保留 | 具名供应方/客户/上游场址及全部共享用户 | 每声明的参考流 | 保留原始记录、单位/换算、负责人、来源事件ID、供应方覆盖、对账与不确定性 |
| cp_potable_water | support | potable_water | 原始事件记录 | 水表；m3；人员；期间；排放去向；供应方边界; source-event_ID；采集责任人；original_Q；期间；basis_status=cohort_total或normalized_per_reference；角色及直接/供应方/结转覆盖；独立相容供应方R_s/单位及V_s；归一化标记；既往展开ID | 读取水表、占用及共享用户范围，实际排放的废水独立追踪; 场址实测用水按有记录占用或专用使用归属 / Q，升数除1000换算 | m3 | 逐事件，逐月核对 | 完整来源期间与原服务批次，历史/未来分开保留 | 具名供应方/客户/上游场址及全部共享用户 | 每声明的参考流 | 保留原始记录、单位/换算、负责人、来源事件ID、供应方覆盖、对账与不确定性 |
| cp_r32_leak | support | r32_leak | 原始事件记录 | 资产；R32；期初充注；补加；回收；期末充注；泄漏；期间；分配; source-event_ID；采集责任人；original_Q；期间；basis_status=cohort_total或normalized_per_reference；角色及直接/供应方/结转覆盖；原生直接排放/保管/产出量；无供应方参考及供应方展开 | 暖通承包方充注/回收及钢瓶存量、设备化学物质；其他制冷剂须逐物种独立卡，不套CO2燃料公式; 实际R32逸散质量按充注、回收与库存校正平衡得到，归属期间用户 / Q；仅适用实际R32设备 | kg | 逐事件，逐月核对 | 完整来源期间与原服务批次，历史/未来分开保留 | 具名供应方/客户/上游场址及全部共享用户 | 每声明的参考流 | 保留原始记录、单位/换算、负责人、来源事件ID、供应方覆盖、对账与不确定性 |
| cp_paper_treatment | waste | paper_treatment | 原始事件记录 | 批次；历史Q；发运；接收；完成；处理方库存；过程产出/损失平衡；供应方范围; source-event_ID；采集责任人；original_Q；期间；basis_status=cohort_total或normalized_per_reference；角色及直接/供应方/结转覆盖；独立相容供应方R_s/单位及V_s；归一化标记；既往展开ID; contract_ID；duty_ID；event_ID；scenario_ID/版本；actual_ID/版本；replaces_ID；settlement_ID/版本及posted_once键；原cohort_ID/Q；responsible_party；起止及有限截止；原生量/单位及测量；仅投入事件有相容供应方R_s/单位/V_s；basis_status；实际/情景/待完成（actual/scenario/pending）状态；既记向量及原生量；替换总量或差额；结算历史与剩余待履行覆盖；原批次/Q；统一区间及材料/水分/投入基准；G/T/O期初期末；产生；dispatch_G；receipt_O；return_received_G；各有方向other_in/out及事件/对方编号；内部/外部分类；处理前损失及有据去向；实际完成；过程投料/库存/辅助投入输出；原始投入换算；未解决残差 | 取得处理方批次接收与完成凭证，核对粉碎/再生范围；未覆盖的实际运输及下游路线单列; 有记录的实际完成粉碎kg / 原产生批次Q，仅发运或接收kg不能证明完成；按唯一事件/情景/替换ID相对于既记原生/向量结算，保留原Q及待履行覆盖；不在未冲回情景之上叠加整份实际。 对适用废物批次采用完整G/T/O保管方程；配对退回腿仅计一次，外流/处理前损失与实际完成分开，待完成状态当量与实测处理过程物理平衡分开。 | kg | 逐事件，逐月核对 | 完整来源期间与原服务批次，历史/未来分开保留 | 具名供应方/客户/上游场址及全部共享用户 | 每声明的参考流 | 保留原始记录、单位/换算、负责人、来源事件ID、供应方覆盖、对账与不确定性 |
| cp_waste_paper | waste | waste_paper | 原始事件记录 | 事件；批次Q；产生；产生方期初/期末；发运；运输期初/期末；接收；处理方期初/期末；完成; source-event_ID；采集责任人；original_Q；期间；basis_status=cohort_total或normalized_per_reference；角色及直接/供应方/结转覆盖；原生直接排放/保管/产出量；无供应方参考及供应方展开; contract_ID；duty_ID；event_ID；scenario_ID/版本；actual_ID/版本；replaces_ID；settlement_ID/版本及posted_once键；原cohort_ID/Q；responsible_party；起止及有限截止；原生量/单位及测量；本保管行无供应方字段；basis_status；实际/情景/待完成（actual/scenario/pending）状态；既记向量及原生量；替换总量或差额；结算历史与剩余待履行覆盖；原批次/Q；统一区间及材料/水分/投入基准；G/T/O期初期末；产生；dispatch_G；receipt_O；return_received_G；各有方向other_in/out及事件/对方编号；内部/外部分类；处理前损失及有据去向；实际完成；过程投料/库存/辅助投入输出；原始投入换算；未解决残差 | 称量产生方废物，对应保密箱、承运方及处理方批次；未完成部分仍为存量并有明确情景; 实际产生废物kg / 产生批次Q，经贮存、发运、接收及处理保留事件ID，不重新产生；按唯一事件/情景/替换ID相对于既记原生/向量结算，保留原Q及待履行覆盖；不在未冲回情景之上叠加整份实际。 对适用废物批次采用完整G/T/O保管方程；配对退回腿仅计一次，外流/处理前损失与实际完成分开，待完成状态当量与实测处理过程物理平衡分开。 | kg | 逐事件，逐月核对 | 完整来源期间与原服务批次，历史/未来分开保留 | 具名供应方/客户/上游场址及全部共享用户 | 每声明的参考流 | 保留原始记录、单位/换算、负责人、来源事件ID、供应方覆盖、对账与不确定性 |


### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_once` | 相容服务批次 | 计算前逐事件分类：相容产品/服务投入、结转清单负荷、直接基本流排放、废物保管转移或验收产出。仅相容产品/服务投入可使用同原生单位下独立记录的供应方参考R_s及供应方向量V_s。批次总量N按份额a分配后，原生结果=a*N/Q，展开结果=(a*N/R_s)*V_s/Q。若n或v已按原Q归一化，则保留n或v，已归一化投入n的展开为n/R_s*V_s，不再除Q。记录basis_status=cohort_total或normalized_per_reference及original_Q。结转向量直接释放，不再次展开。直接R32释放采用分配后的排放kg/Q，保留物种身份且无供应方R；废物保管采用实测kg/Q，无供应方R，不暗含处理因子；验收产出Q/Q=1 Item(s)，无供应方R。实际验收分包数量S及其独立合格供应方参考R_s分开记录，仅展开一次S/R_s*V_s后按验收产出Q归一化。不将Q+S等同于供应方参考，不将金额或不相容服务加至Q。保留供应方覆盖及内部转移重叠证据。 | role; basis_status; 总量N或已归一化的n; a; 仅投入适用的供应方R_s/V_s; original_Q; 既往expansion_ID | 每验收任务清单 | `ghg-product-2011` |
| `subcontract_expansion` | 相容验收分包 | 记录实际S、独立相容供应方R_s、V_s及覆盖职责；批次向量=S/R_s*V_s，归一化向量=(S/R_s*V_s)/Q且仅一次。验收产出Q不变，不设Q+S等式。 | S; R_s; V_s; original_Q; basis_status | 原生S/Q及唯一展开向量 | `ghg-product-2011` |
| `waste_stages` | 每个历史废物批次 | 耗材批次分别设实体账、制造当量账及结转向量账。逐批次/事件保留原采购N0/R_s/V0、已记原生当量/向量及受益方原Q、当期实体期初、未记当量/向量期初、接收状态、领用/损失批次归属、当期负荷释放及期末。提取已记账存货不产生新制造负荷；未记账存货仅一次释放其自身剩余原生当量及结转向量，包括不可逆未使用损失。不再次展开已结转向量，也不向可用期末存货重复记负荷。产生、接收及完成保持不同；即使当期Q变化或为零仍固定原产生Q。有限合同支持/归档/安全及待处理废物义务使用下述事件登记，包含原批次、责任方、期间、角色特定原生量/单位、状态及版本结算。当期粉碎是运营事件，不声称独立寿命义务摊销。实际完成唯一匹配情景并替换，或仅一次记相对于既记向量的差额；待履行/不完整职责及路线不确定性保持明确。 逐个原始废物批次保留产生群组、有限正值原始 Q，统一采用区间 [t0,t1) 及声明的兼容材料/水分/投入基准。G_store、T_transit、O_pending 分别为互斥的产生方存放、在途及运营方待完成状态。核对 G_open+generation+return_received_G+other_in_G=G_close+dispatch_G+other_out_G；T_open+dispatch_G+other_in_T=T_close+receipt_O+return_received_G+other_out_T；O_open+receipt_O+other_in_O=O_close+completed_input+other_out_O。每笔直接转移、拒收、退回及处理前损失均须有日期、事件编号和明确方向：运营方经在途退回时先记 O 的 other_out/T 的 other_in，再记 T 的 return_received_G/G 的 return_received_G。运营方直接退至产生方时改以 O 的 other_out/G 的 other_in 配对；产生方直接交付运营方时以 G 的 other_out/O 的 other_in 配对。专用 dispatch、receipt 或 return_received_G 事件不能再计入 other_in/other_out。各 other_out 分列配对内部转移、真实边界外流及有独立证据的处理前损失，保留具体去向和持续责任。内部配对转移仅抵销一次后才合并：total_open+generation+external_in=total_close+completed_input+external_out+pre_completion_loss，分别为总期初、产生、外部转入、总期末、完成投入、外部转出及处理前损失。毛额重复发运/接收不是新增产生或完成。库存及实际流量须有限非负；有符号未知残差单列为阻断缺口，不能推为空气、完成投入或补平数量。completed_input 是确实完成所指明操作的原始投入，不是接收量、预处理损失或回收产品产量。部分加工改变实物组成时，O_pending 采用有据原始投入状态当量，含未完成加工份额，与实测实物存量分开；未解决换算阻断闭合。另核对实际处理过程：实物期初+实际投料+辅助水+各其他物料投入=实物期末+产品+残渣+物种专属释放/损失，采用匹配的质量/组分/水分基准；能量保留自身单位。本区间投料可以不同于完成投入。处理产品、残渣和释放不额外作为处理前损失或从待完成状态二次扣除，供应方已覆盖释放不重复记。只有从同批有据零期初起点覆盖整个累计区间，才可省略期初；仅含正向流的简式还要求无反向或其他流。保管、情景替换及转出后续义务均保留原始 Q；连续下游阶段不得重复增加同一所指操作的完成量。 声明库存控制体、纳入的仓库/使用者/在途范围、批次与统一区间，采用一种兼容实物单位。仍在该边界内持有的可用材料属于期末存货，不是消耗。采用互斥毛额分类：opening+purchase_receipts+unused_transfer_in=actual_consumption+irreversible_unused_loss+unused_transfer_out+closing，分别为期初、采购接收、未耗用转入、实际消耗、不可逆未用损失、未耗用转出及期末。unused_transfer_in 包括从边界外退回的未耗用物；unused_transfer_out 包括未耗用退供与向外调拨。二者均不是消耗、不可逆损失、废物产生或新制造调用。同一事件不得再计入 purchase_receipts 或净额领用。使用区领退记录须结合可追溯使用及全部期末存货推导实际消耗；内部移动只抵销一次，不能仅用毛额领用减退回就把未耗用外调当成消耗。保留有日期的配对接收方/事件编号及各份额原制造状态、历史、单位、负责群组/Q。未耗用份额转移时，其未记原生当量与结转向量坐标一同转移，不向当前服务释放。对每个未记原生或向量坐标独立核对：期初+接收+转入=消耗或损失对应入账+转出+期末；既往入账保持不可改写。原剩余余额包含可追溯转出余额及本地留存余额。这不授权新增供应方展开、自动抵扣/退款或悄然丢失责任。转移状态未知或有符号闭合差额须显式列为阻断缺口，不得推定为消耗或损失。 | event_ID; scenario_ID/version; actual_ID/version; settlement_ID; prior_posted向量; original_Q; generation; dispatch; receipt; completion；原批次/Q；统一区间及材料/水分/投入基准；G/T/O期初期末；产生；dispatch_G；receipt_O；return_received_G；各有方向other_in/out及事件/对方编号；内部/外部分类；处理前损失及有据去向；实际完成；过程投料/库存/辅助投入输出；原始投入换算；未解决残差；声明库存边界及区间；采购接收；未耗用转入/转出；实际消耗；不可逆未用损失；纳入范围内全部期末存货；配对接收方/事件编号；原份额/状态/Q；转移原生当量及向量坐标量与单位；对方接收证据；未解决残差 | 闭合存量与唯一实际/情景结算 | `ghg-product-2011` |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |


### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| `functional_compatibility` | accepted_service | 比较功能层、范围、期间、质量及交付责任；不相容时分层发布 | 合同与验收 |
| `temporal_ownership` | 全部事件 | 固定原产生Q、期间及负责人；非研究及失败工作保留在分配分母，不将迟处理废物改归当期产出 | 版本化事件与核对账 |
| `evidence_limits` | 全部来源 | 一般来源仅支持其明示原则，不能证明实证默认清单、现行法律合规、通用设备寿命或普遍处理路线。披露未匹配上游参考、未知项及情景。 | 来源角色、原始测量与缺口登记 |


### 示例守恒检查

合成角色检查，不是实证投入：验收Q=2项，独立验收分包S=3项。相容供应方参考R_s=2项，向量某分量V_s=10单位：分包批次向量=3/2*10=15，每产出7.5，原生每产出1.5项。S不改变Q或R_s。basis_status=normalized_per_reference的已归一化投入n=1.5得到1.5/2*10=7.5，不再除Q。共享电量100kWh分分析40、交付10、支持30、非研究/失败/闲置20；研究80kWh=288MJ，每产出144MJ。如相容供应方R_s=10MJ、V_s=5单位，则批次144单位、归一化72；假设供应方向量不构成真实因子。本批次直接实测R32排放0.06kg为每产出0.03kg，无供应方R。废物产生4kg为每产出2kg，仅作保管量，无供应方R；验收产出2/2=1 Item(s)，无供应方R。

合成资产事件A：实体保管1台笔记本；N0=1 Item、供应方R_s=2 Items、V_s=240单位，故原V0=120。容量版本1 H0=1000设备小时；历史400小时已记N_hist=0.4、V_hist=48，期初剩600小时/0.6 Items/72单位。当期批次C1 Q1=2用100小时，记0.6*100/600=0.1 Items及72*100/600=12单位；其他/失败/闲置用50小时，记0.05/6，期末450/0.45/54。前瞻版本2仅将有依据剩余容量改为300小时，原容量及550已用小时保留于版本1历史；原生剩余0.45/向量54不变。C2 Q2=3用50小时，释放0.45*50/300=0.075 Items及9单位，期末250/0.375/45。退役事件A-ret仅一次释放0.375/45；有记录历史责任C1占60%、C2占40%，得C1退役0.225/27、C2退役0.15/18。原生总量1=0.4+0.1+0.05+0.075+0.225+0.15，向量120=48+12+6+9+27+18。C1原生总量0.325/Q1=0.1625，向量39/Q1=19.5；C2原生0.225/Q2=0.075，向量27/Q2=9。历史0.4/48与其他0.05/6仍独立已记。实体保管在实际退役转交前一直为1，之后为0；当量释放不代表实体分片移出。实际电子废物处理须独立证据，不等于此制造剩余。

合成独立电池事件B：实测原更换质量N0,b=2kg，供应方R_s,b=4kg及V_s,b=40单位，得V0,b=20。独立有依据电池容量版本1为1000电池设备小时，不继承笔记本A。历史200小时已记0.4kg/4单位，剩800小时/1.6kg/16单位。C1 Q1=2用100小时，释放0.2kg/2单位；其他/闲置100小时释放0.2/2，期末600/1.2/12。前瞻版本2剩余容量300小时，1.2/12不变。C3原Q3=4用100小时，释放0.4/4，期末200/0.8/8。B-ret退役仅一次结清0.8/8，按有记录历史责任80%归C1、20%归C3：0.64/6.4及0.16/1.6。原生2=0.4+0.2+0.2+0.4+0.64+0.16，向量20=4+2+2+4+6.4+1.6。C1当期加退役每原任务为0.84kg/2=0.42kg及8.4/2=4.2单位；C3为0.56kg/4=0.14kg及5.6/4=1.4单位。装入实体质量2kg在实际拆下前保持保管，拆下电池废物及处理另行实测记录，不在每次释放时重新购入。

合成混合纸批次，原批次Q=2：实体期初5kg包括P批2kg，其制造当量2kg/向量4已在前期记给同一原批次，以及U批3kg携未记当量3kg/向量6。新V批接收3kg携未记3kg/向量6。实体共8kg，原制造向量共16=前期已记4+未记期初6+新增6。领用4kg由P2+U2组成；不可逆未使用损失1kg为U1；可用期末为V3。实体8=领用4+损失1+期末3。当期仅U释放制造当量3kg/向量6=使用2kg/4单位+未用损失1kg/2单位；P实体提取无新增制造，V3kg/向量6仍未记。负荷16=历史4+当期6+期末6，当量8=历史2+当期3+期末3。当期每原任务1.5kg当量/3单位，实体领用加损失每任务2.5kg另披露。同批累计制造历史4+当期6为每原任务5单位，不再次展开结转向量。未用损失仅记一次，每任务1单位；后续废物处理为独立事件。

合成有限义务登记，原批次C1/Q=2，供应方R_s=5MJ、V_s=2单位：F1归档电力第1–3月（责任供应方、合同K1）情景F1-s1=10MJ/4单位，实际F1-a1=12MJ/4.8，替换结算F1-z1指向F1-s1且仅一次记差额+0.8。F2合同修正支持电力第4月（供应方、K1）情景F2-s1=20MJ/8，实际F2-a1=15MJ/6，F2-z1仅一次记差额-2。F3有限安全保留电力第5–6月情景F3-s1=5MJ/2仍待履行，明确不确定性且无实际完成凭证。情景原生35MJ/向量14，结算后实际27MJ加待履行5MJ=32MJ，向量4.8+6+2=12.8。既记14加差额0.8-2=12.8，每原任务6.4，绝不除以当期Qnew=3。F1/F2情景版本标记被替代，保留已记记录及唯一posted_once结算键，不在保留原情景之上叠加整份实际量。F3保持情景，不是完成证据。这些是有截止的有限独立事件，不是寿命份额。供应方归档服务已含电力时不另加。其他实际归档/安全/支持职责使用同登记并有自身原子行/协议。

合成历史废纸Qold=2：期间1产生方期初2+产生4-发运5=期末1kg，运输0+发运5-接收4=1kg，处理方0+接收4-完成3=1kg。完成3产出回收纸2.7kg+残余0.3kg=3，不再从处理方未处理1中扣减。完成3+产生/运输/处理方未处理3=历史期初2+产生4=6。期间2当期Qnew=3：产生方1+0-1=0，运输1+1-2=0，处理方1+2-3=0。第二次完成3产出2.7+0.3，合计6=回收5.4+残余0.6，残余仍须独立实际下游路线。处理方相容供应方参考R_s=2kg完成粉碎：首3kg的原W1-s1及后3kg的W2-s1各采用每2kg情景V_s=2单位，记3+3=6。完成W1-a1每2kg V_s=2.4，得3.6；W1-z1替换既记3，仅一次差额+0.6，W2仍待处理3。期间2 W2-a1每2kg V_s=2.2，得3.3；W2-z1替换既记3，仅一次差额+0.3。最终6.9/旧Q2=3.45，不除以新Q3。原生完成量6kg，保管量不经R_s展开；相同事件/结算ID的重复接收/完成消息不能再次记账。情景/实际向量仅为合成，不是处理因子。

### 转移与退回算术示例

以下仅为合成记账情形，不是实测默认值。某废物期间运营方期初2 kg，无新增产生/接收/完成，运营方退回2 kg且仍在途：O账为2=0+other_out2；T账为other_in2=期末2。若产生方已收回，则T账为other_in2=return_received_G2，G账为return_received_G2=期末2。若直接退回，则改以O的other_out2和G的other_in2配对，在途为零。

另一个零期初废物批次产生10 kg，先发运/接收10，再经在途退回2至产生方，随后再次发运/接收2，最终同一操作完成10。毛额发运及接收均为12，但G账为10+退回2=发运12；T账为发运12+退回腿转入2=接收12+退回腿转出2；O账为接收12=完成10+退回腿转出2。总式10=完成10，不能记12。独立批次若产生10、有据处理前损失1、完成9、各期末0，则10=9+1。历史期初2在本期完成，则2=2，保留原始Q且无新产生。

### 未耗用库存转移算术示例

以下仅为合成情形，不是经验默认值。某纸批制造已最终入账，期初10 kg，无接收、消耗或不可逆损失，未耗用退供2 kg，期末8 kg。实物式为10=转出2+期末8，不能记消耗2。已结算制造继续保留历史，不新增制造或自动抵扣。独立批次中，同样转移可能携带原生当量2 kg，或具有各自坐标单位的已展开向量(4,-0.4)：相应表示随份额仅转移一次并记录对方接收证据，本期消耗/损失入账仍为0。原剩余余额是可追溯转出份额与本地期末之和，不能仅取本地期末。

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `scope_qualified` | 参考与适用性 | 要求签署范围、功能/质量/期间及已验收Q>0；合并或比较前检验功能相容。记录全部限定信息并隔离被排除的金融执行管理。计数属性仅证明计数，不证明服务身份。 | `un-cpc3-2025` |
| `inventory_complete` | 每个过程与流 | 每个实际交换须有一个原子名称、正确方向/类型、单位、归属协议、期间、来源事件及展开时实测供应方参考。缺UUID或属性支持保持未解决，不用同名或零替代。审计公共设施边界互斥、供应方覆盖、其他重要过程、剩余支持义务及物种特定释放证据。不得自动记避免排放抵扣或通用因子。 | `ghg-product-2011` |
| `balances` | 原生、存货与历史账 | 要求有限量值、单位换算、份额合计1、原生/R/向量/Q分开、存货闭合、固定原Q、资产剩余及匹配的产生/运输/处理方平衡。供应方匹配未解决、容量无依据或未来处理不完整为manual_review，不是合规。示例算术仅演示守恒，不是实证投入。 | `ghg-product-2011` |


## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 供应方前景财务咨询清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 边界与服务质量匹配的已声明相容任务层 |
| excluded_use | 通用金额至影响换算；金融投资组合足迹；投资回报或全客户避免影响；不相容任务比较 |
| required_metadata | 供应方、功能层、地域、日期、Q、失败工作、支持期限、职责、上游R及覆盖、资产/存货来源、分配与未解决身份 |
| required_quality_disclosure | 实测与预测、未来覆盖、供应方不匹配、容量不确定性、UUID/支持缺口，不暗示科学审批 |
| update_trigger | 服务范围、验收、供应方、职责、资产容量或路线改变；实际完成或情景替换 |


## 11. 数据源

| 来源ID | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | 联合国统计司（UNSD），CPC第3.0版解释性说明，2025年6月30日，PDF第413–414页。 https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整父类及83112纳入/排除范围，不支持LCA方法或数值清单 |
| ghg-product-2011 | standard | WRI/WBCSD, 《产品生命周期核算与报告标准》,2011, PDF30,33,64–65 （印刷页28、31、62–63）。 https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 一般功能/规模/期间/质量及分配层级；详细候选协议由本作者制定；GHG范围不证明完整多影响合规、现行法律、因子、寿命或行业默认 |
| cepi-woodfree-glossary | handbook | CEPI可持续性平台, 术语表， 术语条目“未涂布化学浆型纸”与“化学浆型纸或纸板”, 保留的2026-11-24 快照已与官方在线条目独立核对页面（2026-12-04核对）。 https://sustainability.cepi.org/glossary/ | 仅支持纸种术语：以化学浆为主，可含少量其他浆，不表示无木材来源。实际成分、再生含量及采购纸种须有供应方/批次证据；不推断清单因子或典型配方。 |
