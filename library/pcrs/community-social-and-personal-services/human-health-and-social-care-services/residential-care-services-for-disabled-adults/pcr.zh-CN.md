---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.residential-care-services-for-disabled-adults
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 残疾成人住宿照护服务

## 1. 范围与适用性

本PCR覆盖住宿机构为身体或智力残疾成人提供全天候照护的完整类别，含视力、听力或言语障碍。分类服务为住宿及实际个人日常生活协助/监护，跨机构、所有制、品牌及成人障碍分层。类别不局限于移动器具、智力残疾诊断或单项照护任务。智力、身体、感官、沟通及复合需求须按实际对象/功能和任务质量分层，不用通用成人照护平均。[unsd-cpc3-2025]

原注释未给数值成人年龄界线或年龄上限。声明实际辖区/研究定义、来源、个体年龄、资格及从年轻人照护或向老年照护过渡的日期。按实际责任过渡拆分93222及93221功能，不能凭达到假定全球年龄或身体成人尺寸确定分类。成人与老年人群重叠时审核实际主要照护功能及适用约定，未解决个案明确保留。年轻成人或高龄成人亚组均不代表完整成人类别。[unsd-cpc3-2025]

按UN原文排除医师指导下住宿与医疗组合（9311）、无在场医师监督的住宿与医疗组合（93210）及教育（92）。区分93303中实际目的为成瘾治疗、精神康复、精神健康中途住宿或该注释所列特定机构功能的设施；智力或心理社会障碍标签本身不使全部住所自动在93223和93303间转换。其他社会住宿93304、年轻/老年服务及无住宿/日间支持按实际功能适用时独立。独立医疗、护理、治疗、教育、就业/日间活动及社区支持产出不因成人为居民就变成本类住宿产出。拆分负责阶段，真实混合功能机构待审。[unsd-cpc3-2025]

成人支持需求及环境或信息障碍不同。记录个体实际沟通/可及需求、协助与监护、参与选择及所需/交付任务质量；成人身份不意味着可自理或恒定高依赖。保护隐私的居民偏好及实际供应方/家属责任证据用于解释，不构成新临床或法律规定。来源说明残疾需求多样性，下列服务核算规则为作者LCA方法。减少支持或社区外出不自动是等质量照护或环境改善。[who-disability-2026; who-assistive-technology]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.residential-care-services-for-disabled-adults |
| classification_refs | CPC3.0: 9 社区、社会和个人服务 > 93 人类健康和社会照护服务 > 932 老年人和残疾人住宿照护服务 > 9322 老年人和残疾人住宿照护服务 > 93223 残疾成人住宿照护服务 |
| covered_products | 跨供应方/品牌、实际身体/智力/感官/复合需求成人全天候住宿照护 |
| excluded_products | 医疗住宿9311/93210；教育92；特定功能93303/93304；年轻/老年93222/93221；无住宿/日间支持；仅商品供应 |
| representative_product | 一个F残疾成人居民日，含24实际合格入住居民小时，指定照护功能/需求/质量及外出支持范围 |
| production_route | 成人资格及功能/需求评估 > 个体住宿支持及实际在场 > 离院/社区或独立服务区间 > 返回/转移/退出及资源核对 |
| market_state | 已提供且实际责任明确的住宿服务；不是实现独立生活、治愈、避免住院或新售器具 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | F成人住宿及实际个人协助/监护，按实际日常生活支持任务及责任定义 |
| How much | 1 Item(s)=24实际合格入住居民小时（一个居民日）；汇总实际部分小时，不计日历夜数 |
| How well | 成人定义/过渡来源；实际身体/智力/感官/复合需求；协助或监护强度；交付个人照护、沟通、可及、保障及参与范围；所需与实际质量 |
| How long or cycle | W=[t0,t1)，声明机构实际居民在场，接收/未结住宿/临时离院/返回/医院/转移/退出；24h为量纲服务程度，不是假定住宿长度 |
| reference_flow_link | reference_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 残疾成人住宿照护居民日服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 成人年龄/资格/来源及过渡; 照护功能及具体相邻排除; 个体需求; 任务; 强度及所需/实际质量; 实际在场; 工作/日间/社区或其他离院及供应方外出照护范围; W/H_occ/D; 容量/预留/空置; 供应/原生R/阶段; 个人/借用/共用器具及织物历史; 实际食品/卫生/运输/归趋; 不确定性 |

参考服务产品UUID按候选契约留空未解决。独立核验数量属性/单位组仅支持计数明确24入住居民小时单位，不提供产品身份、通用成人年龄、相等照护质量或与医疗/教育/日间服务等价。服务包价格、支付标签、一条消息、人员分钟、床位预留或独立性变化不替代本产出。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| resident_day | reference_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | D=H_occ/24>0，来自实际流逝合格在场区间。对居民/住宿/单元身份去重，匹配成人资格过渡、时区/夏令时及W端点。床位、午夜入住、出院和名义日历日不是本分母。 |
| responsibility_extent | reference_service | 定义成人住宿服务程度 | Item(s) | 实际住所在场、直接支持/人员任务小时、24h就绪、质量、外出支持及保留/空置容量分别记录。居民参与/工作/日间活动不默认为缺失照护；其离院小时不入H_occ，住宿供应方实际支持仍在声明分子并披露。仅比较任务质量/外出照护约定匹配数据。 |
| energy_unit | service_power | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 实际实测交流kWh乘3.6=MJ一次，记录实际使用点、电压/供应方/组合/地域及充电边界。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 有据成人资格/需求及实际全天候机构住宿功能，负责F/W明确 |
| starting_condition_role | 定义服务入口，不允许省略个人/家属自有投入、既有资产或上游供应 |
| product_classification_scope | CPC3.0 93223 |
| recursive_input_rule | 逐供应材料/服务匹配实际原生单位、功能/质量/容量及阶段，纳入归属上游负担，在核验供应模块终止重复同阶段展开 |
| upstream_dataset_requirement | 实际公用工程/食品/卫生/洗涤/器具/建筑/运输/处理数据集，原生R正值且库存/保管/寿命及重叠证据完整 |
| disclosure | 成人/功能/需求/质量分层；实际在场/工作/日间/社区离院；保留容量；自有/借用/共用器具及支付与责任；供应阶段；全用户分配及不确定性 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| sb_actual_adult_care | residence | 纳入实际评估/接收、住宿、个人协助/监护、可及日常任务和沟通、餐食/备餐、卫生、洗涤、器具供应/维护/充电、设施及支持/记录、实际照护外出/转移及材料归趋。独立教育/就业/医疗/日间服务产出分开；住宿供应方执行支持按实际阶段/责任归属。狭义收费支持包不自动是完整住宿LCA边界，另付住房/食品/家属自供器具仍审核实际归属。 | `unsd-cpc3-2025`; `ghg-product-2011` |
| sb_away_capacity | all inventory rows | 本在场约定下实际工作/日间/社区外出、请假及住院区间不入H_occ。另追踪住宿供应方实际外出监护、备餐、运输、器具保管及保留床/就绪责任并保留归属资源，不宣称减少外出改善服务。记录期初末住宿、转交及成人/老年过渡，使供应方不重复同区间或器具服务。空置/留床/失败接收容量负担归明确负责队列或独立容量账，不造居民小时；对全设施受益者及入住情景核对分配。 | `ghg-product-2011` |
| sb_individual_inputs | all inventory rows | 条件卡为最小实际路径集合，不是成人饮食、临床制度、垫/手套使用率或穷尽器具目录。其他实际食物/菜单/食材、织物、化学品/配方/药品、无障碍/辅助设备、燃料/制冷剂、包装、废物及基本物质各建具体原子行/协议。个人/家属所有、借用或居民自用不证明零负担；区分实际服务F与工作/日间/社区或其他用户份额，保留跨保管变化器具历史。不设默认成人体重、支持强度、寿命或人员比例。 | `ghg-product-2011`; `who-assistive-technology` |
| sb_evidence_gaps | all inventory rows | 仅有据物理缺席可not_applicable。适用需求/质量、身份、库存/寿命历史、物理换算或废物归趋未知为缺口，绝非零。实际现场冷却/燃料/数字服务存在时先建具体物质/资源及原生桥接，增补为实际路径而非假设配方。不提供临床结果/避免医疗或假定替代信用。 | `ghg-product-2011` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| residence | 全天候住宿照护 | required | 选定F实际路径 | foreground | 1 Item(s) |
| care | 实际个体照护及餐食 | conditional | 选定F实际路径 | foreground | 1 Item(s) |
| support | 住宿支持及基础设施 | conditional | 选定F实际路径 | foreground | 1 Item(s) |
| transport | 实际居民运输 | conditional | 选定F实际路径 | foreground | 1 Item(s) |
| waste | 实际材料归趋 | conditional | 选定F实际路径 | foreground | 1 Item(s) |

### 过程：全天候住宿照护 (`residence`)

#### 输出

##### 产品流

###### 残疾成人住宿照护居民日服务 (`reference_service`)

一个F分层服务单位=24实际合格入住居民小时；原始产出D=H_occ/24，归一D/D=1 Item(s)。

- 选定流: 残疾成人住宿照护居民日服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_reference_service`
- 来源: `unsd-cpc3-2025`

### 过程：实际个体照护及餐食 (`care`)

#### 输入

##### 产品流

###### 外部供应已制备午餐 (`meal`)

仅实际外供、规定菜单及份量午餐条件路径，不是通用饮食或现场内部餐食背景。

- 选定流: 外部供应已制备午餐
- 流属性/单位: 餐食数量 / meal
- 数量规则: 已归属原始原生量仅除D一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_meal`
- 来源: `ghg-product-2011`

###### 未烹调精米 (`rice`)

仅实际现场厨房食材条件示例；不规定食物、份量或营养方案。

- 选定流: 未烹调精米
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除D一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_rice`
- 来源: `ghg-product-2011`

###### 新棉床单 (`sheet`)

向F提供的生命周期新床单当量，不是实物采购或每入住日一张新床单。

- 选定流: 新棉床单
- 流属性/单位: 产品数量 / Item(s)
- 数量规则: 已归属原始原生量仅除D一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_sheet`
- 来源: `ghg-product-2011`

###### 液体洗手皂 (`soap`)

仅实际个人照护/卫生配方，不设标准使用率。

- 选定流: 液体洗手皂
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除D一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_soap`
- 来源: `ghg-product-2011`

###### 丁腈个人照护手套 (`glove`)

仅实际防护使用；其他手套聚合物为独立产品。

- 选定流: 丁腈个人照护手套
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除D一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_glove`
- 来源: `who-waste-2024`

###### 一次性纤维素基失禁护理垫 (`pad`)

仅实际个体照护需求使用的成品垫；不是纯纤维素或通用失禁照护方案。

- 选定流: 一次性纤维素基失禁护理垫
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除D一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_pad`
- 来源: `ghg-product-2011`

###### 电动轮椅使用服务 (`wheelchair`)

实际移动、沟通或转移辅助器具条件路径；不以型号或障别定义全类。

- 选定流: 电动轮椅使用服务
- 流属性/单位: 设备时间 / device*h
- 数量规则: 已归属原始原生量仅除D一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_wheelchair`
- 来源: `who-assistive-technology`

###### 沟通平板设备使用服务 (`communication`)

实际移动、沟通或转移辅助器具条件路径；不以型号或障别定义全类。

- 选定流: 沟通平板设备使用服务
- 流属性/单位: 设备时间 / device*h
- 数量规则: 已归属原始原生量仅除D一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_communication`
- 来源: `who-assistive-technology`

###### 个人转移吊机使用服务 (`hoist`)

实际移动、沟通或转移辅助器具条件路径；不以型号或障别定义全类。

- 选定流: 个人转移吊机使用服务
- 流属性/单位: 设备时间 / device*h
- 数量规则: 已归属原始原生量仅除D一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_hoist`
- 来源: `who-assistive-technology`

### 过程：住宿支持及基础设施 (`support`)

#### 输入

##### 产品流

###### 电力，交流电 (`service_power`)

仅实际设施、辅助设备充电、厨房及支持负荷；供应已含负荷仅扣一次。

- 选定流: 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位: 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: 已归属原始原生量仅除D一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_service_power`
- 来源: `ghg-product-2011`

###### 外购区域供热 (`heat`)

仅实际外购热；现场燃料与完整供应供热阶段互斥。

- 选定流: 外购区域供热
- 流属性/单位: 能量 / MJ
- 数量规则: 已归属原始原生量仅除D一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_heat`
- 来源: `ghg-product-2011`

###### 饮用自来水 (`water`)

实际饮用、烹饪、个人卫生及归属清洁；独立识别洗涤供应覆盖。

- 选定流: 饮用自来水
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除D一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_water`
- 来源: `ghg-product-2011`

###### 棉床单洗涤服务 (`laundry`)

逐次实际洗涤干床单质量；多次洗涤为真实服务循环，不重复床单制造。

- 选定流: 棉床单洗涤服务
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除D一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_laundry`
- 来源: `ghg-product-2011`

###### 次氯酸钠消毒溶液 (`disinfectant`)

仅实际存在的清洁产品及浓度，不规定消毒制度。

- 选定流: 次氯酸钠消毒溶液
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除D一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_disinfectant`
- 来源: `who-waste-2024`

###### 住宿照护建筑使用服务 (`building`)

仅归属居住房间和共享无障碍设施，含归属备用/空置；不默认全部混合机构。

- 选定流: 住宿照护建筑使用服务
- 流属性/单位: 面积时间 / m2*year
- 数量规则: 已归属原始原生量仅除D一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_building`
- 来源: `ghg-product-2011`

### 过程：实际居民运输 (`transport`)

#### 输入

##### 产品流

###### 无障碍居民道路运输服务 (`transport`)

仅实际照护相关居民行程，含归属空驶/返程或失败路段；人员出行及其他方式在范围内另增补。

- 选定流: 无障碍居民道路运输服务
- 流属性/单位: 车辆距离 / vehicle*km
- 数量规则: 已归属原始原生量仅除D一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_transport`
- 来源: `ghg-product-2011`

### 过程：实际材料归趋 (`waste`)

#### 输出

##### 废物流

###### 废外供已制备午餐 (`meal_waste`)

仅规定实际午餐菜单/份量残余，与未烹调库存变质及现场米饭路径分开。

- 选定流: 废外供已制备午餐
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除D一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_meal_waste`
- 来源: `ghg-product-2011`

###### 废熟米饭 (`rice_waste`)

仅现场路径实际分开熟米饭残余；其他食品及生米变质分开。

- 选定流: 废熟米饭
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除D一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_rice_waste`
- 来源: `ghg-product-2011`

###### 使用后纤维素基失禁护理垫 (`pad_waste`)

实际使用后成品垫，含实测滞留物；危险/感染分类须实际证据，适用时独立路线。

- 选定流: 使用后纤维素基失禁护理垫
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除D一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_pad_waste`
- 来源: `who-waste-2024`

###### 非感染性废丁腈个人照护手套 (`glove_waste`)

仅实际非感染性分类流；感染或化学污染须独立具体流。

- 选定流: 非感染性废丁腈个人照护手套
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除D一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_glove_waste`
- 来源: `who-waste-2024`

###### 住宿个人照护生活废水 (`wastewater`)

实际可归属生活/清洁废水；护理垫、摄入/滞留水及收集化学残余排除出入网平衡。

- 选定流: 住宿个人照护生活废水
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除D一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_wastewater`
- 来源: `who-waste-2024`

###### 报废棉床单 (`sheet_waste`)

特定复用品的F生命周期处置份额，不自动归属W内全部实物报废。

- 选定流: 报废棉床单
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除D一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_sheet_waste`
- 来源: `ghg-product-2011`

###### 废瓦楞纸板 (`cardboard`)

仅实际单独收集配送包装；其他材料分开。

- 选定流: 废瓦楞纸板
- 流属性/单位: 质量 / kg
- 数量规则: 已归属原始原生量仅除D一次，每参考流；已per_F量不再除
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_cardboard`
- 来源: `ghg-product-2011`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| alloc_physical | all inventory rows | 先直接计量/拆分，只有未归属剩余池接受一次因果物理份额。全设施含全部实际居民、其他年龄/功能单元、人员及适用无住宿用户，采用实际面积/负载/餐质量/洗涤质量/任务/路线容量及周期。直接高强度照护任务与共用就绪分开；等居民份额须驱动需求相当证据，不靠假定。披露空置/预留责任及敏感性。 | `ghg-product-2011` |
| alloc_life_overlap | all inventory rows | 建筑、耐用辅助器具和复用织物保留全用户/全时期完整寿命账。保管转交不是新制造或处置，采购、寿命当量及实物报废分开。完整供应阶段与现场/资产拆分互斥，保留床/外出照护转交与接收设施不重复资源。经济回退须说明物理驱动失败并作敏感性分析。独立性改善、避免医院/教育、减少照护或假定器具替代，无独立审核匹配模型时不给信用。 | `ghg-product-2011` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service_power | support | service_power | 原生记录及明确物理桥接 | 交流起止kWh；重置；进出电；设备/厨房/分表；直接F与全用户池；负载/面积/时间d/H；待机/空置责任；quantity_state；F/W/D；直接F与全用户d/H；实际供应R及原生U/功能/材料/质量/容量/阶段；既往归属/归一证据；重叠 | calc_power；实际交流使用点；直流/电池须实测充电/损失桥接 | MJ | 逐实际事件/批次/循环/计量区间，核对W | W=[t0,t1) | 实际选定F及全部相关受益者/系统池 | 每参考流 | 身份/单位/库存/寿命/归趋轨迹；实际F质量；全用户阶段；未解决残差 |
| cp_heat | support | heat | 原生记录及明确物理桥接 | 热表起止MJ或GJ；网络/服务范围；分区/负载/面积时间；全用户/空置池；quantity_state；F/W/D；直接F与全用户d/H；实际供应R及原生U/功能/材料/质量/容量/阶段；既往归属/归一证据；重叠 | calc_heat；实测热能，不从电量推定 | MJ | 逐实际事件/批次/循环/计量区间，核对W | W=[t0,t1) | 实际选定F及全部相关受益者/系统池 | 每参考流 | 身份/单位/库存/寿命/归趋轨迹；实际F质量；全用户阶段；未解决残差 |
| cp_water | support | water | 原生记录及明确物理桥接 | 水表体积；密度/条件；直接F任务与全用户池；摄入/蒸发/滞留/排水/储量；quantity_state；F/W/D；直接F与全用户d/H；实际供应R及原生U/功能/材料/质量/容量/阶段；既往归属/归一证据；重叠 | calc_water及calc_liquid；不假定全部水转废水 | kg | 逐实际事件/批次/循环/计量区间，核对W | W=[t0,t1) | 实际选定F及全部相关受益者/系统池 | 每参考流 | 身份/单位/库存/寿命/归趋轨迹；实际F质量；全用户阶段；未解决残差 |
| cp_meal | care | meal | 原生记录及明确物理桥接 | 菜单/份量/成分/过敏原/质地规格；送达/供餐/未用退回/变质餐数；居民/人员/其他对象；供应R餐及厨房/冷链/包装/废物阶段；quantity_state；F/W/D；直接F与全用户d/H；实际供应R及原生U/功能/材料/质量/容量/阶段；既往归属/归一证据；重叠 | calc_meal；其他实际菜单/餐食各建匹配原子产品；供应已含食材/能源不重复 | meal | 逐实际事件/批次/循环/计量区间，核对W | W=[t0,t1) | 实际选定F及全部相关受益者/系统池 | 每参考流 | 身份/单位/库存/寿命/归趋轨迹；实际F质量；全用户阶段；未解决残差 |
| cp_rice | care | rice | 原生记录及明确物理桥接 | 米批次；期初末未用；接收/退回/转移；使用/丢弃生干质量；厨房全用户份量/批次分配；烹饪水及滞留质量；quantity_state；F/W/D；直接F与全用户d/H；实际供应R及原生U/功能/材料/质量/容量/阶段；既往归属/归一证据；重叠 | calc_stock；其他实际食材/油/食品各分开；内部成餐不另加外部背景 | kg | 逐实际事件/批次/循环/计量区间，核对W | W=[t0,t1) | 实际选定F及全部相关受益者/系统池 | 每参考流 | 身份/单位/库存/寿命/归趋轨迹；实际F质量；全用户阶段；未解决残差 |
| cp_sheet | care | sheet | 原生记录及明确物理桥接 | 床单ID/规格/质量；期初未用/在用；新/旧接收；领用/归还/转交/报废；实际全用户寿命洗涤/使用驱动H_life；F驱动u_F；历史分配；修补/终去向；quantity_state；F/W/D；直接F与全用户d/H；实际供应R及原生U/功能/材料/质量/容量/阶段；既往归属/归一证据；重叠 | calc_textile；实物库存与新床单当量及处置份额分账 | Item(s) | 逐实际事件/批次/循环/计量区间，核对W | W=[t0,t1) | 实际选定F及全部相关受益者/系统池 | 每参考流 | 身份/单位/库存/寿命/归趋轨迹；实际F质量；全用户阶段；未解决残差 |
| cp_laundry | support | laundry | 原生记录及明确物理桥接 | 床单ID；干质量/循环；混合负载/全用户份额；不合格/重洗；供应R干kg；洗/烘/运输/化学品/水/能源阶段；quantity_state；F/W/D；直接F与全用户d/H；实际供应R及原生U/功能/材料/质量/容量/阶段；既往归属/归一证据；重叠 | calc_laundry；各覆盖阶段外购洗涤与现场展开互斥 | kg | 逐实际事件/批次/循环/计量区间，核对W | W=[t0,t1) | 实际选定F及全部相关受益者/系统池 | 每参考流 | 身份/单位/库存/寿命/归趋轨迹；实际F质量；全用户阶段；未解决残差 |
| cp_soap | care | soap | 原生记录及明确物理桥接 | 配方/批号；未用库存；接收/退回/转移；分配/丢弃体积；密度；浓度；包装范围；quantity_state；F/W/D；直接F与全用户d/H；实际供应R及原生U/功能/材料/质量/容量/阶段；既往归属/归一证据；重叠 | calc_stock；成品配方与有效物及容器分开 | kg | 逐实际事件/批次/循环/计量区间，核对W | W=[t0,t1) | 实际选定F及全部相关受益者/系统池 | 每参考流 | 身份/单位/库存/寿命/归趋轨迹；实际F质量；全用户阶段；未解决残差 |
| cp_disinfectant | support | disinfectant | 原生记录及明确物理桥接 | 库存配方/浓度/批号；实际体积/rho；稀释水；未用退回/损失；施用/残余/排水路径；quantity_state；F/W/D；直接F与全用户d/H；实际供应R及原生U/功能/材料/质量/容量/阶段；既往归属/归一证据；重叠 | calc_stock；供应溶液质量与拆分浓缩液/水互斥 | kg | 逐实际事件/批次/循环/计量区间，核对W | W=[t0,t1) | 实际选定F及全部相关受益者/系统池 | 每参考流 | 身份/单位/库存/寿命/归趋轨迹；实际F质量；全用户阶段；未解决残差 |
| cp_glove | care | glove | 原生记录及明确物理桥接 | 库存/使用/退回数；实际干丁腈单件质量；任务；污染及处置分类；quantity_state；F/W/D；直接F与全用户d/H；实际供应R及原生U/功能/材料/质量/容量/阶段；既往归属/归一证据；重叠 | calc_stock；不假定每居民日手套量 | kg | 逐实际事件/批次/循环/计量区间，核对W | W=[t0,t1) | 实际选定F及全部相关受益者/系统池 | 每参考流 | 身份/单位/库存/寿命/归趋轨迹；实际F质量；全用户阶段；未解决残差 |
| cp_pad | care | pad | 原生记录及明确物理桥接 | 成品垫规格/组成/干单件质量；库存/使用/退回；居民/任务；滞留液/排泄物另测；quantity_state；F/W/D；直接F与全用户d/H；实际供应R及原生U/功能/材料/质量/容量/阶段；既往归属/归一证据；重叠 | calc_stock；匹配成品供应范围，不同实际产品分别增补 | kg | 逐实际事件/批次/循环/计量区间，核对W | W=[t0,t1) | 实际选定F及全部相关受益者/系统池 | 每参考流 | 身份/单位/库存/寿命/归趋轨迹；实际F质量；全用户阶段；未解决残差 |
| cp_wheelchair | care | wheelchair | 原生记录及明确物理桥接 | 资产ID/种类/容量；所有人/保管人；新/旧/借用/期初在用；借/还/转交时间；F归属可用小时与共享全用户小时；居民/家属所有；离址工作/日间/社区使用及保管；实测电动椅交流充电/电池范围；备用/故障；同驱动H_life；寿命历史/维护/终去向；quantity_state；F/W/D；直接F与全用户d/H；实际供应R及原生U/功能/材料/质量/容量/阶段；既往归属/归一证据；重叠 | calc_aid；实际归属服务驱动及匹配寿命；旧器具接收既不免费也不再计一次新制造 | device*h | 逐实际事件/批次/循环/计量区间，核对W | W=[t0,t1) | 实际选定F及全部相关受益者/系统池 | 每参考流 | 身份/单位/库存/寿命/归趋轨迹；实际F质量；全用户阶段；未解决残差 |
| cp_communication | care | communication | 原生记录及明确物理桥接 | 资产ID/种类/容量；所有人/保管人；新/旧/借用/期初在用；借/还/转交时间；F归属可用小时与共享全用户小时；居民/家属所有；离址工作/日间/社区使用及保管；沟通平板自身实际供电架构；自身实测交流输入或实测直流/电池输出及实际充电/损失到交流输入桥接；仅存在时的自身充电/电池范围；供应已含阶段；有据缺席与未知区分；备用/故障；同驱动H_life；寿命历史/维护/终去向；quantity_state；F/W/D；直接F与全用户d/H；实际供应R及原生U/功能/材料/质量/容量/阶段；既往归属/归一证据；重叠 | calc_aid；实际归属服务驱动及匹配寿命；旧器具接收既不免费也不再计一次新制造 | device*h | 逐实际事件/批次/循环/计量区间，核对W | W=[t0,t1) | 实际选定F及全部相关受益者/系统池 | 每参考流 | 身份/单位/库存/寿命/归趋轨迹；实际F质量；全用户阶段；未解决残差 |
| cp_hoist | care | hoist | 原生记录及明确物理桥接 | 资产ID/种类/容量；所有人/保管人；新/旧/借用/期初在用；借/还/转交时间；F归属可用小时与共享全用户小时；居民/家属所有；离址工作/日间/社区使用及保管；吊机自身实际驱动架构及手动/液压/电动部件；仅存在时的自身供电/充电/电池范围；电动路径实测交流输入或实测直流/电池输出及实际充电/损失到交流输入桥接；供应已含阶段；手动/液压架构不意味着有电池，有据缺席与未知区分；备用/故障；同驱动H_life；寿命历史/维护/终去向；quantity_state；F/W/D；直接F与全用户d/H；实际供应R及原生U/功能/材料/质量/容量/阶段；既往归属/归一证据；重叠 | calc_aid；实际归属服务驱动及匹配寿命；旧器具接收既不免费也不再计一次新制造 | device*h | 逐实际事件/批次/循环/计量区间，核对W | W=[t0,t1) | 实际选定F及全部相关受益者/系统池 | 每参考流 | 身份/单位/库存/寿命/归趋轨迹；实际F质量；全用户阶段；未解决残差 |
| cp_building | support | building | 原生记录及明确物理桥接 | 实际面积；W重合年；全设施用户/功能分区；实际负载/面积时间份额；全周期寿命L；建设/装修/维护/退役向量及分配历史；quantity_state；F/W/D；直接F与全用户d/H；实际供应R及原生U/功能/材料/质量/容量/阶段；既往归属/归一证据；重叠 | calc_building；原生面积时间服务或寿命向量，互斥 | m2*year | 逐实际事件/批次/循环/计量区间，核对W | W=[t0,t1) | 实际选定F及全部相关受益者/系统池 | 每参考流 | 身份/单位/库存/寿命/归趋轨迹；实际F质量；全用户阶段；未解决残差 |
| cp_transport | transport | transport | 原生记录及明确物理桥接 | 路线/路段/停靠；车辆/方式；km；实际乘客/负荷/空间/无障碍需求；全对象责任；失败/返程；外购与自营阶段；quantity_state；F/W/D；直接F与全用户d/H；实际供应R及原生U/功能/材料/质量/容量/阶段；既往归属/归一证据；重叠 | calc_transport；不在完整外购模块上重复自营燃料/车辆阶段 | vehicle*km | 逐实际事件/批次/循环/计量区间，核对W | W=[t0,t1) | 实际选定F及全部相关受益者/系统池 | 每参考流 | 身份/单位/库存/寿命/归趋轨迹；实际F质量；全用户阶段；未解决残差 |
| cp_meal_waste | waste | meal_waste | 原生记录及明确物理桥接 | 菜单特定净湿废物；容器皮重；可食/不可食/组成/含水；已供/未供；去向及供应已含收运；quantity_state；F/W/D；直接F与全用户d/H；实际供应R及原生U/功能/材料/质量/容量/阶段；既往归属/归一证据；重叠 | calc_waste；不假定餐到废物率或避免食品信用 | kg | 逐实际事件/批次/循环/计量区间，核对W | W=[t0,t1) | 实际选定F及全部相关受益者/系统池 | 每参考流 | 身份/单位/库存/寿命/归趋轨迹；实际F质量；全用户阶段；未解决残差 |
| cp_rice_waste | waste | rice_waste | 原生记录及明确物理桥接 | 熟米饭湿净质量；含水/加水；生米批次；去向；滞留液与排水分开；quantity_state；F/W/D；直接F与全用户d/H；实际供应R及原生U/功能/材料/质量/容量/阶段；既往归属/归一证据；重叠 | calc_waste及厨房质量核对；不重复午餐废物 | kg | 逐实际事件/批次/循环/计量区间，核对W | W=[t0,t1) | 实际选定F及全部相关受益者/系统池 | 每参考流 | 身份/单位/库存/寿命/归趋轨迹；实际F质量；全用户阶段；未解决残差 |
| cp_pad_waste | waste | pad_waste | 原生记录及明确物理桥接 | 干垫质量；滞留尿/排泄物/液体；毛重/皮重；污染；收运/处理；与废水划分；quantity_state；F/W/D；直接F与全用户d/H；实际供应R及原生U/功能/材料/质量/容量/阶段；既往归属/归一证据；重叠 | calc_pad_fate；滞留液不重复入排水 | kg | 逐实际事件/批次/循环/计量区间，核对W | W=[t0,t1) | 实际选定F及全部相关受益者/系统池 | 每参考流 | 身份/单位/库存/寿命/归趋轨迹；实际F质量；全用户阶段；未解决残差 |
| cp_glove_waste | waste | glove_waste | 原生记录及明确物理桥接 | 干丁腈/滞留物；实际污染分类；净重/皮重；处理；quantity_state；F/W/D；直接F与全用户d/H；实际供应R及原生U/功能/材料/质量/容量/阶段；既往归属/归一证据；重叠 | calc_waste；实际材料及去向，不用通用医疗废物选择器 | kg | 逐实际事件/批次/循环/计量区间，核对W | W=[t0,t1) | 实际选定F及全部相关受益者/系统池 | 每参考流 | 身份/单位/库存/寿命/归趋轨迹；实际F质量；全用户阶段；未解决残差 |
| cp_wastewater | waste | wastewater | 原生记录及明确物理桥接 | 实测排水或匹配进出平衡；居民在场；液体/组成；储量变化；滞留/排泄/蒸发/非排水口；实际处理；quantity_state；F/W/D；直接F与全用户d/H；实际供应R及原生U/功能/材料/质量/容量/阶段；既往归属/归一证据；重叠 | calc_liquid；各污染物/基本排放须独立实际物质/归趋/介质桥接 | kg | 逐实际事件/批次/循环/计量区间，核对W | W=[t0,t1) | 实际选定F及全部相关受益者/系统池 | 每参考流 | 身份/单位/库存/寿命/归趋轨迹；实际F质量；全用户阶段；未解决残差 |
| cp_sheet_waste | waste | sheet_waste | 原生记录及明确物理桥接 | 床单ID/干报废质量/终路线；F寿命驱动；历史受益者；实物报废账与队列寿命份额；供应寿命阶段覆盖；quantity_state；F/W/D；直接F与全用户d/H；实际供应R及原生U/功能/材料/质量/容量/阶段；既往归属/归一证据；重叠 | calc_textile；完整床单寿命模块已含匹配处置时不再加 | kg | 逐实际事件/批次/循环/计量区间，核对W | W=[t0,t1) | 实际选定F及全部相关受益者/系统池 | 每参考流 | 身份/单位/库存/寿命/归趋轨迹；实际F质量；全用户阶段；未解决残差 |
| cp_cardboard | waste | cardboard | 原生记录及明确物理桥接 | 纸板干基净质量；含水；供应包装/收运范围；皮重；回收/处置单；quantity_state；F/W/D；直接F与全用户d/H；实际供应R及原生U/功能/材料/质量/容量/阶段；既往归属/归一证据；重叠 | calc_waste；无自动回收替代信用 | kg | 逐实际事件/批次/循环/计量区间，核对W | W=[t0,t1) | 实际选定F及全部相关受益者/系统池 | 每参考流 | 身份/单位/库存/寿命/归趋轨迹；实际F质量；全用户阶段；未解决残差 |
| cp_reference_service | residence | reference_service | 原生记录及明确物理桥接 | 去标识居民/住宿及单元ID；年龄/成人定义及过渡；需求/任务/强度/质量；实际进出/在场/离院/转移区间；W；容量/预留/空置；H_occ/D | cp_census；重叠去重；实际部分小时，不计出院、床位数、人员小时或独立性改善 | Item(s) | 逐实际事件/批次/循环/计量区间，核对W | W=[t0,t1) | 实际选定F及全部相关受益者/系统池 | 原始产出D Item(s)；归一D/D=1 Item(s) | 身份/单位/库存/寿命/归趋轨迹；实际F质量；全用户阶段；未解决残差 |
| cp_census | residence | occupied_resident_hours | 带时间戳住宿照护及容量账 | 居民/住宿/单元键；实际年龄/资格来源及成人进入/老年过渡；需求/任务强度/所需已交付质量；接收/进入/退出；实际在场/外出/返回/医院/转移端点；W前后未结住宿；时区/夏令时；许可/可用/预留/空置容量；人员任务小时；离院照护任务/资源；接收供应方重叠 | 实际在场与F/W求交，剔除外出区间并对重叠住宿/单元身份去重；审核进出和未结住宿；容量/离院另核对并追踪全部责任 | resident*h | 逐实际区间/过渡及W核对 | W and opening/closing histories | 一个F需求/质量/年龄分层；池含设施全部受益者 | H_occ=sum实际合格在场小时；D=H_occ/24>0；产出D/D=1 Item(s) | 实际资格/功能；在场/离院去重；接收/转移/退出；交付质量/可及；容量及缺失区间；隐私 |

### 计算规则

以下为PCR作者前景操作方法，待科学审核。UN定义统计类别；GHG提供通用服务LCA单位/边界/分配背景；WHO提供个体辅助功能或实际废物背景。它们不规定这些入住/寿命/资源公式、年龄门槛、照护方案、饮食或行业范围。数量有限，流逝时长/材料量非负，匹配密度/单位质量/寿命/驱动/供应/D分母为正。未知是缺口，不是零或not_applicable。

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_census | reference_service | 对一个F及W=[t0,t1)，H_occ=去重实际居民在场区间与W及合格成人住宿照护责任交集的时长（小时）duration_h 之和。扣除住院/外出/请假区间；实际部分日保留分数。D=H_occ/24 h>0。夜间点名、许可床位、预留空置小时、人员时间和出院数不替代本实测分母。原始产出D再D/D=1 Item(s)。另报实际外出陪护小时、保留床小时、空置/容量及未成功接收/准备，不转为入住小时。 | cp_census; cp_reference_service | D Item(s) | `ghg-product-2011` |
| calc_share | all inventory rows | 原生quantity_state标为pool_unallocated、cohort_attributed或per_F。互斥池X_attr=X_direct_F+(d/H)*X_shared_all；H>0、0<=d<=H。全用户驱动覆盖全部受益者及匹配周期，含适用其他年龄/服务/人员；完整分配和为1。已归属原生量共享剩余为0，不再乘份额。采用实测任务/负载/面积时间/质量/路线责任，不假定需求相同。归属空置/预留/备用负担保留于负责队列或独立披露容量账户，不消失且不膨胀D。 | 各原生协议; cp_census | X_attr | `ghg-product-2011` |
| calc_power | service_power | 由电表期末和期初读数计算 E_MJ = (end_kWh - start_kWh) × 3.6，核对表重置/进出电及交流边界。直接及互斥全用户实测负载池只归属一次，含备用/空置。设备直流电须实际交流输入/充电效率/损失记录。供应已含厨房/洗涤/供热/充电电量只扣一次。 | cp_service_power | E_attr MJ | `ghg-product-2011` |
| calc_heat | heat | 实测外购热MJ；实际原生GJ时GJ*1000=MJ。按分区/负载/面积时间对全体受益者归属一次，保留空置但供暖责任。不仅凭电量或环境温度换算。 | cp_heat | heat_attr MJ | `ghg-product-2011` |
| calc_water | water | m_kg=V_m3*rho_kg_per_m3，密度/条件实际有据且为正，或实测质量；核对储量、饮用/烹饪及排水/非排水出口。直接任务量或剩余全用户池归属一次，含实际人员/其他服务用量。 | cp_water | water_attr kg | `ghg-product-2011` |
| calc_stock | rice, soap, disinfectant, glove, pad | 逐准确产品/配方/批次，Q_cons=期初未用量 opening_unused + 外部接收量 external_receipts - 期末未用量 closing_unused - 未用退回量 unused_returns - 外部转移量 external_transfers；核对使用+可归属丢弃+有据损失。未用采购为库存非消耗。数量乘实测干成品/单位材料质量并匹配流；溶液m_kg=V_mL/1000*rho_kg_per_L，rho>0。浓度w_active=m_active/m_solution不替代成品溶液质量；浓缩液+水稀释与外购成品配方互斥。产品、包装、有效组分、废物及供应阶段分开。其他实际食物/化学品/材料各自原子行/协议，不设通用饮食或照护剂量。 | 各库存协议 | 原生消耗量 | `ghg-product-2011` |
| calc_meal | meal, meal_waste, rice, rice_waste | 外供特定菜单餐供给q = 期初未用餐数 opening_unused_meals + 接收餐数 - 期末未用餐数 closing_unused - 退回或转出餐数；核对实际供餐及归属变质/未供餐、实际份量/质量和全部对象。现场烹饪则采用各生食材库存、实测烹饪水/能量及批次质量/得率：生食材+加水=供出食物+食物废物+蒸发/其他有据出口+储量变化。按实测份量/质量/需求分配实际批次，不从通用餐数推米质量或假定饮食统一。现场内部成餐不作外购餐背景。其他实际菜单/食材及具体废物分别增补。 | cp_meal; cp_rice; 具体厨房/废物记录 | 菜单餐数及实际食品kg | `ghg-product-2011` |
| calc_textile | sheet, sheet_waste | 床单实物库存独立记录期初未用/在用、新/旧接收、借用/转交、归还及报废，内部领用不再算采购。逐床单j，alpha_jF=u_jF/H_jlife，采用相同有据全用户寿命服务驱动（如实际洗涤循环），H_jlife>0；进入新床单当量卡Q_newEq=sum alpha_jF。纳入期初在用/借用/旧床单并保留历史份额及实际剩余寿命情景，不计全部新采购或仅当前报废。拆分路线F处置kg=sum alpha_jF*m_jretire，采用实际干报废质量/去向或有据情景；当前实物报废M_ret,W是另一账，不再加给F。完整寿命模块与制造/洗涤/修补/处置拆分互斥。跨全部用户和时期累计寿命份额<=1，完整寿命闭合为1。寿命变化/提前退役须重估剩余份额并保留历史，不重置或截去超额。 仍待使用的物品保留在库存账。经核实首次使用前即遗失或报废且无正寿命服务驱动时，将一件实物的制造负担及实际发生、单列范围的处置负担追溯到有据责任池。核对退货、替换及供应商已覆盖阶段。不得虚构使用次数或对同一物品再计寿命份额。 | cp_sheet; cp_sheet_waste | 新床单当量；寿命处置kg | `ghg-product-2011` |
| calc_laundry | laundry | q_dry=sum逐实际洗涤/重洗循环归属F的干床单kg。湿运输质量须实测含水/干质量桥接。共享负载按实际干负荷责任及全用户分配；已归属F的kg不再乘份额。匹配供应R干kg及洗/烘/化学品/能量/运输覆盖，外包完整阶段与现场展开水/洗涤剂/能源/燃料不可并记。床单制造独立，除非明确包内。 | cp_laundry | q_attr dry kg | `ghg-product-2011` |
| calc_aid | wheelchair, communication, hoist | 逐实际辅助器具记录新/旧/借用期初库存、所有/保管及借用/转交责任区间。选择有据归属可用小时（含归属闲置/故障）或实际使用小时；F分子与完整寿命H_life严格采用同一驱动，不以使用小时除日历寿命。Q_device=sum归属F设备小时是原生服务交换；直接F保管/可用小时已归属，不再乘s或calc_share。共享池小时按全用户责任分配一次。实际供应R device*h原生服务与展开B_attr=B_life*(Q_device/H_life)互斥，不再二次除寿命。居民/家属所有及外部工作/日间/社区使用须明确F责任，不因存放住所就把整台个人设备归给住宿。电动移动器具含实际交流充电；电池制造纳设备寿命或另建准确电池寿命供应，不并记。借用/旧物转交保留历史寿命份额，既非零负担也不再新制造；转交/归还不是处置或避免新购信用。供应向量已含制造、维护、充电、修理、处置从重复前景阶段剔除。全用户/全时期累计完整寿命份额<=1，完整寿命闭合1；寿命变化/提前退役或历史未知时保留历史分配、重算剩余份额。 | cp_wheelchair; cp_communication; cp_hoist | Q_device device*h或B_attr | `ghg-product-2011` |
| calc_building | building | Q_area=A_directF*y_W+sum A_shared*y_W*s_F为已归属F原生m2*year；y_W为有据年约定下实际W重合，s_F采用全设施受益者/面积时间/负载责任并含空置，不二次分配。原生供应服务R m2*year与展开B_attr=B_life*Q_area/(A_all*L_year)互斥，A_all,L_year>0；Q_area是服务量，B_attr是替代清单向量，不另建交换或再除寿命。全用户/全时期累计完整寿命份额<=1，完整寿命闭合1。寿命变化/提前退役/超额须保留不可抹去历史账、重估剩余份额，不重置寿命。 | cp_building | Q_area m2*year或B_attr | `ghg-product-2011` |
| calc_transport | transport | q_vehiclekm=sum实际路段距离*F责任份额，基于实际全乘客负荷/空间/无障碍容量及停靠/空驶/返程因果。已归属F路段距离不二次分配。客公里或吨公里须实际负荷桥接及匹配供应功能/R，不直接替换。完整外购车辆服务与同路段自营燃料/车辆制造/维护/排放互斥；自营路径另采各准确燃料、能源、车辆寿命及实际排放。 | cp_transport | q_attr vehicle*km | `ghg-product-2011` |
| calc_waste | meal_waste, rice_waste, glove_waste, cardboard | 逐准确流测净质量=毛重-皮重，匹配含水/组成/污染及实际收运/处理。共用实测废物按实际来源/批次责任分配一次，不套居民率。容器、滞留液和干材料划分明确；供应已含处置不重复；无自动回收/避免生产信用。床单报废采用calc_textile，不按当前废物归属。 | 各具体废物协议 | 具体废物kg | `ghg-product-2011` |
| calc_pad_fate | pad, pad_waste, wastewater | 使用后垫湿质量=实际干成品垫+滞留尿/排泄物/水/其他物，各项实测/核对。跟踪同一液体/人体输出基准及时间：垫中滞留与入网/其他去向互斥。不以垫湿废物作干垫制造，也不把全部进水作排水。病原/化学分类不同则另建实际产品废物路线。 | cp_pad; cp_pad_waste; cp_wastewater | 护理垫/水归趋kg | `ghg-product-2011` |
| calc_liquid | water, wastewater, disinfectant, pad_waste | 优先实际实测排水。替代匹配平衡：排水=归属进水+其他实际液体输入/人体输出-储量增加-摄入/外带/蒸发/滞留/收集非排水出口，各项互斥实测且边界一致。不仅从饮水推排泄，也不重复扣减。披露未解释残差，不把负平衡截为0。入网处理废物交换与基本物质排放不同，后者须准确组成/归趋/接收介质。 | cp_water; cp_wastewater; cp_pad_waste | drain kg | `ghg-product-2011` |
| calc_supplier | all inventory rows | 记录实际供应原生参考R、单位U、准确功能/材料/质量/容量及寿命阶段；要求R有限正值且q同量纲/语义匹配。原始队列路线：先归属q_attr，再缩放供应向量B_cohort=(q_attr/R)*B_R，最后队列交换/向量仅除D一次。已per_F路线：q_F/R*B_R，有既往归属/归一证据且不再除D。不同时用两路线、不并记完整模块与同阶段拆分、不假定R=1。原生与展开资产路线择匹配管线。 | 各实际供应协议; cp_census | 匹配供应清单 | `ghg-product-2011` |
| calc_normalize | all inventory rows | 对cohort_attributed原生量及展开清单，最终量=归属队列量/D一次，D=同F/W的H_occ/24>0。已per_F跳过除法并保留溯源；产出D/D=1 Item(s)。空置容量不加D。D=0时报告容量负担，不给入住服务强度；零或缺失分母不产生0足迹。 | cp_census; 各原生协议 | 每居民日数量 | `ghg-product-2011` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_residence | reference_service | 保留成人定义/来源、实际年龄/过渡、完整障碍/需求范围及同质照护任务/强度/质量/可及分层。机构全天候能力不同于在场数量。披露外出照护、部分日、空置/保留容量及混合医疗/教育边界。不编寿命、标准饮食/人员/照护强度或年龄门槛。 | `unsd-cpc3-2025`; `who-assistive-technology` |
| dq_records | all inventory rows | 观察代表性实际工作量/季节及需求组合；披露样本量、实际库存/寿命/借用和物理驱动证据、未来寿命情景、未完成/失败/备用责任、供应阶段不确定性和身份/归趋缺口。采用保护隐私居民键。分类及LCA不批准临床照护方案或据此取消所需支持。 | `ghg-product-2011` |

成人特定质量披露：保留实际自主与受助日常任务、可及沟通/信息、隐私和个体参与/外出照护边界。不以成人身份、器具所有、支持减少或机构退出证明质量不变或已实现独立。混合成人个案平均须实际组合权重及不确定性，不用通用成人居民倍数。[who-disability-2026]

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_category | reference_service | 要求实际残疾成人全天候住宿功能及明确年龄/资格/需求/质量/来源。按功能审核教育/医疗/其他年龄或社会机构重叠，不仅按障碍、品牌或同址分类。 | `unsd-cpc3-2025` |
| validate_pipeline | all inventory rows | 核验实际H_occ及D>0；离院/空置非产出；全用户物理分配仅一次；实际正值同量纲/功能供应R；队列归一一次或有证per_F路线；库存消耗与采购区分；复用辅助器具/织物/建筑历史累计份额<=1；无供应方/借用/处置/供应阶段重复。负/未解释平衡和适用数据缺失仍未解决，不截断或标缺席。 | `ghg-product-2011` |
| validate_identity | all inventory rows | 绑定UUID交接前每实际交换须核验准确流身份/类型、正式本地名及单位属性链。候选未解决参考服务保持明确；数量支持不是产品身份。机械通过不确定科学批准、质量等价或UUID证据完整。 | `ghg-product-2011` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一个实际F的归因型残疾成人住宿照护居民日清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 研究和身份审核后匹配实际F需求/年龄/任务/强度/质量/在场边界使用 |
| excluded_use | 通用残疾人足迹；临床方案/年龄门槛；照护质量可互换；假定避免医院/教育或新辅助器具信用 |
| required_metadata | 全部F限定；年龄/资格来源；W/H_occ/D；在场/离院/容量；实际任务/质量；全用户份额；供应R/原生状态/阶段；库存/寿命/借用及归趋 |
| required_quality_disclosure | 实际质量/可及及需求分层；缺失身份/测量/归趋；混合功能审核；空置/外出照护责任；寿命/入住情景及不确定性 |
| update_trigger | 年龄/功能/需求/质量定义、实际照护任务、入住约定/容量、菜单/配方、供应方、器具保管/寿命、建筑使用或废物路线变化 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), PDF 509–510: 93210, 93221–23 and 93301–04; adult 93223 continues on PDF 510;931–933 neighboring functions. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整成人身体/智力/感官住宿类别及实际相邻功能/年龄排除；未提供数值成人门槛 |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), PDF 30, 33, 38, 44, 64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 通用服务单位/边界/分配背景；入住、物理驱动、库存、供应及复用寿命公式为作者操作化；来源本身为GHG专项 |
| who-assistive-technology | official_guidance | WHO Assistive technology, Overview/Who can benefit/What needs to be done. https://www.who.int/news-room/fact-sheets/detail/assistive-technology | 个体认知/沟通/听力/移动/自理/视力需求及实体/数字产品背景；不采用固定器具清单、寿命、照护方案或避免医疗信用 |
| who-waste-2024 | official_guidance | WHO Health-care waste (24 October 2024), Types of waste/Waste management. https://www.who.int/news-room/fact-sheets/detail/health-care-waste | 适用时实际生活/污染/化学废物分类及处理；不推住宿废物均感染或套全球医院废物率 |
| who-disability-2026 | official_guidance | WHO Disability (1 December 2026), Overview/Factors contributing to health inequities/WHO response. https://www.who.int/news-room/fact-sheets/detail/disability-and-health | 成人个体需求多样性、环境/信息/参与障碍及决策背景；不采用健康率、经济收益、法律断言或照护配方 |
