---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.blood-sperm-and-organ-bank-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 血液、精子和器官银行服务

## 1. 范围与适用性

本PCR覆盖跨机构、品牌和提供方的血液、精液、胚胎、组织及移植器官银行服务，包括可用样本储存和编目、捐赠样本与潜在受体匹配及实际交付范围内的银行操作。不能以一种血液成分、某个冷冻品牌或一种保存路线代替全类别。按实际功能、样本原生单位及质量、处理阶段、保存方式、时间、受体用途和结果分层；液相、气相、机械制冷及无需冷冻的实际路线分别评估，不规定共同温度或强度（`un-cpc-2025`）。

医院住院诊疗、医生服务、独立医学检验及实际移植、输血或生殖治疗具有不同功能；银行可购买其实际采集检验等互斥贡献，但不把其医疗结果当银行输出。转出到其他银行不等于受体临床治疗已经交付。WHO血液冷链及精液手册仅支持相应分支的设备、保管、身份核对和运输情境，不使其临床、温度、损失或技术建议成为胚胎组织器官银行的通用处方。本PCR不授权捐赠、检验、运输或治疗。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.blood-sperm-and-organ-bank-services |
| classification_refs | CPC3.0五级：9 社区、社会及个人服务 → 93 人类健康及社会照护服务 → 931 人类健康服务 → 9319 其他人类健康服务 → 93197 血液、精子和器官银行服务。语义全范围，映射接受另行治理。 |
| covered_products | 血液、精液、胚胎、组织和移植器官银行的实际储存、编目、供受体匹配和交付功能；任何提供方或品牌。 |
| excluded_products | 移植输血生殖治疗结果、独立临床诊疗及一般仓储、医药制造输出；外包互斥投入不改银行输出功能。 |
| representative_product | 一项具有明确功能规模、原生样本定义及质量、期间和结果的实际银行服务任务。 |
| production_route | 实际供体或样本接收 → 责任内采集处理检验 → 隔离、保管与编目 → 实际匹配及合格发放或持续保管/废弃 → 责任内运输交接、追溯及废物处理。 |
| market_state | 已交付银行功能；不等于一份捐赠材料、一天冷库容量或一次成功移植。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 完成一项声明的银行功能：合格样本发放、指定期间的保管管理，或规定搜索范围的编目/匹配任务。不同功能独立数据集或明确分层。 |
| How much | 1 Item(s)。Q为同一功能规模及样本原生定义的实际合格任务有限正计数；不等同供体、管、血袋、器官、受体或治疗次数。 |
| How well | 声明血液成分/精液/胚胎/组织/器官类型及原生样本单位、处理检验匹配质量、实际合格标准和职责。无匹配可为实际完成的搜索结果，但不是合格样本发放；不同结果分层。 |
| How long or cycle | 声明实际开始截止和交接。保管管理采用无重叠明确期间；持续保管不要求发放。合格发放须桥接该对象历史处理和储存。一次任务的嵌套支持阶段不重复计最终任务。 |
| reference_flow_link | bank_output |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 样本银行服务任务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 任务标识及功能、规模、结果和验收; 匿名供体/样本/分池拆分谱系及供受体匹配标识; 样本类型、原生数量单位/质量; 容器、处理检验范围; 真实开始截止交接; 保存相态和温控责任; 库存及样本单位时间; 废弃/过期/拒收/无匹配/备用; 所有提供方阶段和运输责任、原生供应商R; 地点期间; 数量状态和寿命分配历史。 |

构建前景数据包时，必需限定信息须在元数据、过程说明或参考流备注中声明。功能不同的任务即使同用Item(s)也不可直接比较或平均。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_task | bank_output | 物品数量 | Item(s) | 仅同功能同规模已验收任务构成正Q；不得从样本数、存储天数或移植结果推算任务等价。 |
| m_stock | liquid_nitrogen; r134a_input; blood_bag; cryovial; organ_bag; glycerol; hypochlorite | 质量 | kg | 采用实际耗用而非采购，保留外供未用期初末及退回外转；数转质量、制剂浓度、液气相密度状态必须有据。 |
| m_energy | electricity | 净热值, 低位热值 | MJ | 实测匹配交流kWh乘3.6；不同供电、发电和备用阶段不可用默认效率互换。 |
| m_time | bank_output; refrigerator; dewar; building; digital_storage | 数量及时间、原生面积时间或数据量时间 | Item(s); h; m2 year; GB h | 样本单位时间和设施容量时间是实际强度或分配驱动，不代替最终银行功能；同量纲且同功能的正R才允许供应商缩放。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已识别供体或银行对象、实际权责、原生样本状态、期初库存及历史处理保管和分配账。 |
| starting_condition_role | 声明银行功能的入口，不是人体、生物供体或胚胎的制造。 |
| product_classification_scope | 完整五类银行及其储存编目匹配；按真实功能和样本分层。 |
| recursive_input_rule | 既有样本或完整外购银行阶段仅采用明确历史边界和原生R；相同采集处理检验储存运输不得与完整模块重复。 |
| upstream_dataset_requirement | 实际机构采集处理检验配型、耗材制剂、冷链能源氮气、全寿命设施设备信息系统、运输清洁和废物处理；跨提供方责任逐阶段核对。 |
| disclosure | 样本与任务谱系、既往负荷和交接、库存损失、备用、运输链、供体及受体照护边界、供应商范围和未验证信息。 |

银行对象进入条件及其生物材料原生数量必须通过保管账记录，输入、输出、拆分混池和废弃均可追溯；该保管数量账不等于已经建立生物材料上游生产清单。不得虚构供体成长、人体代谢或生殖结果的制造负荷，也不得因无偿捐赠将实际机构招募筛查、采集处理检验和运输一律记零。按声明功能及责任纳入实际机构活动；必要供体交通、采集或器官获取操作用实际独立贡献并明确起止，不默认属于完整移植手术。接收银行保留前一提供方已含阶段和负荷，缺失历史须披露而不再制造一次。受体移植、输血或生殖治疗默认在银行交接后的独立边界；若研究扩展路径，采用实际互斥模块且不虚构成功结果（`un-cpc-2025`; `ghg-product-2011`）。

储存隔离、匹配失败、备选保留、过期拒收、损坏和销毁之前耗用的资源须按责任保留。冷链空闲、报警监测、备用电力、未占容量和运输返回不因无合格发放而删除。完整外包托运或检验模块与其内部燃料设备制冷试剂互斥；自营路线须逐一展开实际燃料、电力、资产、消耗品和排放，不能只记运输距离。实际现场制氮与同一kg外供液氮互斥，须保留其实际生产能源及资源。

下列是最小条件性原子示例，不是共同临床清单。每项实际未列的采集器械、保存液、制剂、检验项目及试剂、标签、封口件、容器、医疗气体、蒸汽、燃料、资产、监测通信计算、运输、废物和每种基本排放，均须逐项增补后才可声称完整。实际不存在与适用但未采集严格分开；未知不记零。

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| p_bank | 实际银行接收、处理、检验、编目及匹配 | required | 仅实际承担阶段及实际出现的具体行 | 对声明银行任务的互斥贡献 | 1 Item(s) |
| p_cold | 实际保存及冷链 | conditional | 仅实际承担阶段及实际出现的具体行 | 对声明银行任务的互斥贡献 | 1 Item(s) |
| p_support | 运输、信息、设施及卫生支持 | conditional | 仅实际承担阶段及实际出现的具体行 | 对声明银行任务的互斥贡献 | 1 Item(s) |
| p_waste | 分流废弃物处理 | conditional | 仅实际承担阶段及实际出现的具体行 | 对声明银行任务的互斥贡献 | 1 Item(s) |

### 过程：实际银行接收、处理、检验、编目及匹配（`p_bank`）

#### 输入

##### 产品流

###### 聚氯乙烯采血袋（`blood_bag`）

仅实际采血或处理使用；测量袋组件规格及净质量。其他采集器械及其包装分别增补交换。

- 选定流: 聚氯乙烯采血袋
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；仅实际采血或处理使用；测量袋组件规格及净质量。其他采集器械及其包装分别增补交换。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_materials`
- 来源: `ghg-product-2011`; `who-blood-2002`

###### 聚丙烯冻存管（`cryovial`）

仅实际采用的聚丙烯管，声明容量及封口；冻存细管、封口件和二级容器是不同实际产品。

- 选定流: 聚丙烯冻存管
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；仅实际采用的聚丙烯管，声明容量及封口；冻存细管、封口件和二级容器是不同实际产品。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_materials`
- 来源: `ghg-product-2011`; `who-semen-2021`

###### 无菌聚乙烯器官运输袋（`organ_bag`）

仅组织或器官银行交接实际使用的无菌聚乙烯容器。保存液及其他套层包装分别记录，不规定通用配方。

- 选定流: 无菌聚乙烯器官运输袋
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；仅组织或器官银行交接实际使用的无菌聚乙烯容器。保存液及其他套层包装分别记录，不规定通用配方。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_materials`
- 来源: `ghg-product-2011`; `un-cpc-2025`

###### 甘油（`glycerol`）

仅作为本产品实际供应的甘油。商业混合冷冻保护剂是不同制剂，须单设行及原生清单，不将其全质量改名为甘油。

- 选定流: 甘油
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；仅作为本产品实际供应的甘油。商业混合冷冻保护剂是不同制剂，须单设行及原生清单，不将其全质量改名为甘油。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_materials`
- 来源: `ghg-product-2011`; `who-semen-2021`

###### HIV-1 RNA核酸检测服务（`nat_test`）

仅实际外包本分析物及方法的检测，保留样本或检测数、复测、验收和原生R。同一检测的完整模块与重复自营试剂设备互斥；本行不规定检测处方。

- 选定流: HIV-1 RNA核酸检测服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: 实际归属原生队列数量 / Q；仅实际外包本分析物及方法的检测，保留样本或检测数、复测、验收和原生R。同一检测的完整模块与重复自营试剂设备互斥；本行不规定检测处方。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_bank`
- 来源: `ghg-product-2011`; `who-blood-2002`; `who-semen-2021`

###### HLA I类分型服务（`hla_test`）

仅实际配型采用的I类分型，声明位点、分辨率及方法；供受体及重复检测按实际检测计数，不计银行输出。其他检验及匹配投入分别记录。

- 选定流: HLA I类分型服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: 实际归属原生队列数量 / Q；仅实际配型采用的I类分型，声明位点、分辨率及方法；供受体及重复检测按实际检测计数，不计银行输出。其他检验及匹配投入分别记录。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_bank`
- 来源: `ghg-product-2011`; `un-cpc-2025`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 样本银行服务任务（`bank_output`）

一项实际交付、功能及规模明确的银行任务，声明样本类型、质量、期间、保管匹配发放范围和结果。不等于通用样本、供体、受体或移植结果。

- 选定流: 样本银行服务任务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_bank`
- 来源: `ghg-product-2011`; `un-cpc-2025`

##### 废物流

##### 基本流

### 过程：实际保存及冷链（`p_cold`）

#### 输入

##### 产品流

###### 电力，交流电（低压，<1千伏终端供电）（`electricity`）

实际匹配的终端交流电，覆盖储存、处理、监测和归属支持，包括备用及未用容量责任。不代替直流、不同电压或自发电；实际发电燃料和排放另行展开。

- 选定流: 电力，交流电（低压，<1千伏终端供电） `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- 流属性/单位: 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: 实际归属原生队列数量 / Q；实际匹配的终端交流电，覆盖储存、处理、监测和归属支持，包括备用及未用容量责任。不代替直流、不同电压或自发电；实际发电燃料和排放另行展开。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_cold`
- 来源: `ghg-product-2011`; `who-blood-2002`

###### 液氮（`liquid_nitrogen`）

外供液氮在大储罐、工作容器和运输罐的实际耗用，包括归属蒸发和备用损失；期末未用库存属未来使用。内部灌装不算新采购。

- 选定流: 液氮
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；外供液氮在大储罐、工作容器和运输罐的实际耗用，包括归属蒸发和备用损失；期末未用库存属未来使用。内部灌装不算新采购。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_cold`
- 来源: `ghg-product-2011`; `who-semen-2021`

###### 血库冷藏箱（`refrigerator`）

实际冷藏箱的制造当量分数，采用实际配置和寿命驱动。冷冻箱、血小板振荡器、处理仪器等实际资产须各自另设行，不冒用本身份。

- 选定流: 血库冷藏箱
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: 实际归属原生队列数量 / Q；实际冷藏箱的制造当量分数，采用实际配置和寿命驱动。冷冻箱、血小板振荡器、处理仪器等实际资产须各自另设行，不冒用本身份。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`; `who-blood-2002`

###### 低温氮储存杜瓦容器（`dewar`）

实际储存杜瓦容器，声明液相或气相功能、容量及寿命历史；运输干式罐和监测设备分别处理，除非确已含于无重叠供应商范围。

- 选定流: 低温氮储存杜瓦容器
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: 实际归属原生队列数量 / Q；实际储存杜瓦容器，声明液相或气相功能、容量及寿命历史；运输干式罐和监测设备分别处理，除非确已含于无重叠供应商范围。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`; `who-semen-2021`

###### R134a制冷剂（`r134a_input`）

仅实际采用此制冷剂时适用；外供批次耗用及初装充注重叠与完整实体释放账分开。其他每种实际制冷剂另设产品和释放行。

- 选定流: R134a制冷剂
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；仅实际采用此制冷剂时适用；外供批次耗用及初装充注重叠与完整实体释放账分开。其他每种实际制冷剂另设产品和释放行。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_cold`
- 来源: `ghg-product-2011`; `epa-fugitive-2020`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

###### 氮气排入空气（`nitrogen_air`）

声明保管边界内经核实的实际氮气排放或蒸发，核对全部液气相库存及外部转移。该物质为N2，不是N2O，也不推定二氧化碳当量排放。

- 选定流: 氮气排入空气
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；声明保管边界内经核实的实际氮气排放或蒸发，核对全部液气相库存及外部转移。该物质为N2，不是N2O，也不推定二氧化碳当量排放。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_cold`
- 来源: `ghg-product-2011`; `who-semen-2021`

###### R134a排入空气（`r134a_air`）

仅完整储存加安装质量平衡且佐证为实际大气释放的量；补充充注不能单独测定泄漏。

- 选定流: R134a排入空气
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；仅完整储存加安装质量平衡且佐证为实际大气释放的量；补充充注不能单独测定泄漏。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_cold`
- 来源: `ghg-product-2011`; `epa-fugitive-2020`

### 过程：运输、信息、设施及卫生支持（`p_support`）

#### 输入

##### 产品流

###### 温控生物样本托运服务（`cold_transport`）

实际完整外包托运，声明银行样本、起终点、方式、载荷、距离、时长、温控责任及交接。匹配原生R，剔除模块内重复自营燃料、运输罐或制冷。

- 选定流: 温控生物样本托运服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: 实际归属原生队列数量 / Q；实际完整外包托运，声明银行样本、起终点、方式、载荷、距离、时长、温控责任及交接。匹配原生R，剔除模块内重复自营燃料、运输罐或制冷。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_bank_support`
- 来源: `ghg-product-2011`; `who-blood-2002`; `who-semen-2021`

###### 编目管理计算机工作站（`workstation`）

实际编目、追溯和供受体匹配工作站的制造当量；托管存储不自动包含该独立资产及其实际本地用电。

- 选定流: 编目管理计算机工作站
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: 实际归属原生队列数量 / Q；实际编目、追溯和供受体匹配工作站的制造当量；托管存储不自动包含该独立资产及其实际本地用电。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets_support`
- 来源: `ghg-product-2011`; `un-cpc-2025`

###### 托管样本记录数据存储服务（`digital_storage`）

仅实际托管样本编目和追溯记录的保留服务；记录供应商字节惯例、存储期间、所含副本及阶段边界。实际计算、网络传输、语音和本地设备分别记录。清单采用十进制GB，按 calc_digital 单列供应商原生量。

- 选定流: 托管样本记录数据存储服务
- 流属性/单位: 数据量时间 / GB h
- 数量规则: 实际归属原生队列数量 / Q；仅实际托管样本编目和追溯记录的保留服务；记录供应商字节惯例、存储期间、所含副本及阶段边界。实际计算、网络传输、语音和本地设备分别记录。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_support`
- 来源: `ghg-product-2011`; `un-cpc-2025`

###### 自来水（`water`）

实际清洁、处理和场所供水，实测或物理归属；供水与废水处理边界分开。

- 选定流: 自来水
- 流属性/单位: 体积 / m3
- 数量规则: 实际归属原生队列数量 / Q；实际清洁、处理和场所供水，实测或物理归属；供水与废水处理边界分开。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_support`
- 来源: `ghg-product-2011`; `who-waste-2024`

###### 次氯酸钠消毒液（`hypochlorite`）

按记录浓度密度的实际供应制剂耗用，不以有效成分质量代替全制剂；不规定浓度或剂量。

- 选定流: 次氯酸钠消毒液
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；按记录浓度密度的实际供应制剂耗用，不以有效成分质量代替全制剂；不规定浓度或剂量。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_materials_support`
- 来源: `ghg-product-2011`; `who-waste-2024`

###### 银行设施建筑面积时间服务（`building`）

实际互斥银行、储存、检验及支持区域面积时间，匹配有据全寿命供应商参考，包括归属备用。

- 选定流: 银行设施建筑面积时间服务
- 流属性/单位: 面积时间 / m2 year
- 数量规则: 实际归属原生队列数量 / Q；实际互斥银行、储存、检验及支持区域面积时间，匹配有据全寿命供应商参考，包括归属备用。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_support`
- 来源: `ghg-product-2011`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：分流废弃物处理（`p_waste`）

#### 输入

##### 产品流

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 废弃浓缩红细胞（`discarded_red_cells`）

本实际废弃血液成分的实测生物内容物净量，含过期及拒收批次。仅分别测量时袋另列；含内容物整袋模块与内容物和袋分拆路径互斥。其他生物材料各自另设具体废物行。

- 选定流: 废弃浓缩红细胞
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；本实际废弃血液成分的实测生物内容物净量，含过期及拒收批次。仅分别测量时袋另列；含内容物整袋模块与内容物和袋分拆路径互斥。其他生物材料各自另设具体废物行。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`; `who-waste-2024`; `who-blood-2002`

###### 血液污染聚氯乙烯采血袋废物（`contaminated_bag`）

按实际处理路径分类的污染聚氯乙烯袋材料，扣除已单独测量的血液内容物；若采用含内容物整袋模块则不得重复。

- 选定流: 血液污染聚氯乙烯采血袋废物
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；按实际处理路径分类的污染聚氯乙烯袋材料，扣除已单独测量的血液内容物；若采用含内容物整袋模块则不得重复。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`; `who-waste-2024`

###### 银行清洁废水送处理（`wastewater`）

实际实测体积、水质及指定处理供应商；适用时现场处理资源和每项直接基本污染物分别展开。

- 选定流: 银行清洁废水送处理
- 流属性/单位: 体积 / m3
- 数量规则: 实际归属原生队列数量 / Q；实际实测体积、水质及指定处理供应商；适用时现场处理资源和每项直接基本污染物分别展开。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`; `who-waste-2024`

##### 基本流

## 7. 分配与联产品处理

先直接归属对象特定耗材和独占阶段，再细分表计、设备或任务。仅未分配原生池B应用 A_j = B × w_j/W，W = sum(w_j)有限正、各w有限非负；已归属量不再分配。对降温和日常基荷分别验证热负荷、占用/预留容量时间、处理循环、匹配搜索工作量或其他物理关系；样本数相同不保证冷却、处理或匹配相同。核对全部对象、其他功能、隔离、备用、无匹配、废弃和闲置责任，所有份额与完整池守恒。无有效驱动时保持待分配审查，不能虚构Q或删池（`ghg-product-2011`）。

同供体拆分出的多个成分或多个保存管具有父子谱系，不能默认一份捐赠等于一份合格发放，或按异类样本总数均摊。保管任务、发放任务和独立匹配任务的边界与历史贡献逐阶段互斥：完整发放数据集若已含历史保管，不再另叠同段完整保管模块；分阶段供应商模块仅累计互斥阶段。失败和过期资源按实际服务责任保留，不给未交付移植或匹配成功创造输出或避免负荷。经济分配仅在物理关系无法建立时作为披露敏感性。

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_bank | p_bank | nat_test; hla_test; bank_output | 任务/谱系/验收及交接账 | 功能规模与结果；任务/匿名供体/样本/父子拆分混池/受体搜索标识；同类样本原生单位质量和数量期初接收产出期末发放转出废弃转化；逐段开始截止、数量变化、容器容量占用预留及目标温控；历史阶段负荷；验收检验方法位点分辨率、实际检测复测；运输起终点方式载荷距离时长温控空返责任；供应商实际R单位及含阶段；Q和数量状态 | 逐对象核对原始采集检验、库存事件及交接，保留跨机构历史；同类单位及父子谱系核对，不按异类计数伪守恒；实际供应商功能与R匹配。仅采集 p_bank 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); native specimen unit; h; km | 每任务事件或运输段 | 完整历史及声明任务期间 | 所有对象及提供方、成功失败和保管功能 | 每参考流 | 真实任务验收、所有库存去向及正Q；不同功能不混算 |
| cp_bank_support | p_support | cold_transport | 任务/谱系/验收及交接账 | 功能规模与结果；任务/匿名供体/样本/父子拆分混池/受体搜索标识；同类样本原生单位质量和数量期初接收产出期末发放转出废弃转化；逐段开始截止、数量变化、容器容量占用预留及目标温控；历史阶段负荷；验收检验方法位点分辨率、实际检测复测；运输起终点方式载荷距离时长温控空返责任；供应商实际R单位及含阶段；Q和数量状态 | 逐对象核对原始采集检验、库存事件及交接，保留跨机构历史；同类单位及父子谱系核对，不按异类计数伪守恒；实际供应商功能与R匹配。仅采集 p_support 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); native specimen unit; h; km | 每任务事件或运输段 | 完整历史及声明任务期间 | 所有对象及提供方、成功失败和保管功能 | 每参考流 | 真实任务验收、所有库存去向及正Q；不同功能不混算 |
| cp_materials | p_bank | blood_bag; cryovial; organ_bag; glycerol | 批次库存/领用及称重记录 | 具体产品/制剂浓度及原生单位；外供未用期初收货期末互斥未用退回外转；件数净单件质量、毛皮重、液体体积同产品相态温度密度、浓度基准；实际耗用损失和包装；数量状态及受益对象 | 按批次盘点和实际使用记录计算耗用；校准称量或有据净量密度；制剂、有效成分和包装分开。仅采集 p_bank 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | kg; L; Item(s) | 每领用及匹配库存期 | 声明任务和匹配期间 | 实际处理及清洁阶段 | 每参考流 | 库存闭合、密度浓度有据、未用不提前计耗 |
| cp_materials_support | p_support | hypochlorite | 批次库存/领用及称重记录 | 具体产品/制剂浓度及原生单位；外供未用期初收货期末互斥未用退回外转；件数净单件质量、毛皮重、液体体积同产品相态温度密度、浓度基准；实际耗用损失和包装；数量状态及受益对象 | 按批次盘点和实际使用记录计算耗用；校准称量或有据净量密度；制剂、有效成分和包装分开。仅采集 p_support 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | kg; L; Item(s) | 每领用及匹配库存期 | 声明任务和匹配期间 | 实际处理及清洁阶段 | 每参考流 | 库存闭合、密度浓度有据、未用不提前计耗 |
| cp_cold | p_cold | 电力、液氮、制冷剂及空气释放 | 表计/全部相态库存/维护记录 | 匹配交流kWh测量点期间；各容器液氮及氮气期初末质量、外部收货与外转回收、内部移罐相变、未用外供批次归属；液体L与该状态kg/L，气体实际m3、绝对压力温度组成及同条件kg/m3；实际排空及佐证；制冷剂S_open C_open P_new T_in S_close C_close O_return O_export O_other D_inside；外供未用B_ext_open B_ext_close U_return U_transfer_out；实际充注和设备出入维护初装重叠；全部受益对象时段及数量状态 | 核对大储罐工作容器运输罐及所有气液库存，不将移罐当采购；称量、校准液位密度或有据状态换算；实际制冷剂储存和安装账，负或未知残差待审 | kg; MJ; native volume/state | 每次收发及完整平衡期间 | 完整保存和备用期 | 全部容器冷机和受益对象 | 每参考流 | 全状态守恒、耗用与释放分开、未来库存保留 |
| cp_assets | p_cold | refrigerator; dewar | 实体及全寿命分配账 | 资产标识配置容量、实际原生R单位功能及含阶段；实体采购期初在用报废与制造当量分开；同单位同定义队列及全寿命驱动、全部用户期间累计剩余份额、备用空闲更换提前报废；预测寿命情景及实际结账 | 按实际资产证据和全历史计算制造当量，核对原生R；完整生命周期与分阶段供应商路径互斥。仅采集 p_cold 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); native driver unit | 每资产事件及分配期 | 完整寿命或披露预测情景 | 所有用户期间 | 每参考流 | 寿命R有限正，累计不超1全寿命和为1 |
| cp_assets_support | p_support | workstation | 实体及全寿命分配账 | 资产标识配置容量、实际原生R单位功能及含阶段；实体采购期初在用报废与制造当量分开；同单位同定义队列及全寿命驱动、全部用户期间累计剩余份额、备用空闲更换提前报废；预测寿命情景及实际结账 | 按实际资产证据和全历史计算制造当量，核对原生R；完整生命周期与分阶段供应商路径互斥。仅采集 p_support 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); native driver unit | 每资产事件及分配期 | 完整寿命或披露预测情景 | 所有用户期间 | 每参考流 | 寿命R有限正，累计不超1全寿命和为1 |
| cp_support | p_support | 场所水电建筑和信息支持 | 表计区域及供应商记录 | 水表期初末读数和单位因子或直接实测m3；分区m2与开始截止秒、供应商年秒数、全寿命面积时间；记录数据字节量各段开始截止、bytes_per_native_unit、副本口径及供应商原生GB h R；实际功能容量阶段、公共池及全部受益驱动；本地电力和资产重叠。原始字节日志、清单十进制GB、单列的供应商原生单位、字节换算及时间基准。 | 细分表计区域，追踪实际保留数据量时间和供应商原生R；基础设施只按有据全寿命分摊，不重复实测公用量 | m3; m2 year; GB h | 表计区间及保留期间 | 完整支持和追溯保留期间 | 全部银行及其他受益对象 | 每参考流 | 原生单位时间惯例、正R及全用户闭合 |
| cp_waste | p_waste | 每种废物和废水 | 分流称重及联单 | 样本批次及过期拒收废弃原因、废物种类净毛皮重kg、已分离内容物与容器、废水m3水质、去向处理方法、现场与外部范围、供应商实际R、实际直接排放及数量状态 | 校准秤称量并核对样本去向和联单；整袋与分拆内容物不重复，废水不按进水量默认相等 | kg; m3 | 每批废弃或排放 | 任务完整生命周期和后续处理 | 全部实际废弃责任 | 每参考流 | 所有失败过期批次保留；处理及排放不重复 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_state | 所有清单行 | 逐数量标记原始未分配队列B、已归属队列A或已每参考流I。仅B按有据w/W求A；A仅除以同范围有限正Q一次；I不再分配或除Q。仅实际验收功能构成Q，零任务期保留责任待审。 | cp_bank; cp_bank_support; 所有协议 | 每参考流原生数量 | ghg-product-2011 |
| calc_stock | blood_bag; cryovial; organ_bag; glycerol; hypochlorite | 逐具体外供产品，consumed_native = unused_open + external_receipts - unused_close - disjoint_unused_returns - disjoint_unused_transfers。所有项同原生单位且有限非负，内部领发不是新采购，残差缺失负或不明待审。件数转kg = count × evidenced_net_unit_kg；液体kg = volume_L × same_product_density_kg_per_L，密度有限正且注明温度相态；净量=毛重-皮重。有效成分仅在有据质量分数时为制剂kg×fraction，不代替整个制剂，不推定体积百分数为质量分数。损耗包装废物分别核对，所得队列数量再按数量状态规则。 | cp_materials; cp_materials_support; stock; count; net unit mass; volume; phase; density; concentration basis | 每参考流产品kg | ghg-product-2011 |
| calc_bank_stock | bank_output | 逐同类样本原生单位，opening + received + produced = closing + released + transferred_out + discarded + consumed_or_converted。计数有限非负且不得跨血袋细管胚胎组织器官强设1:1；拆分/混池以父子谱系及实际量、体积或质量转换核对，不同时把父子都计最终任务。交接、发放、在库及废弃对齐任务功能；合格发放Q仅计实际合格交付，保管Q仅计约定无重叠期间的实际履约，编目匹配Q仅计实际完成规定规模的任务并区分结果。无匹配和废弃不是虚构合格发放。 | cp_bank; cp_bank_support; native specimen stock; lineage; acceptance; task function | 分开的任务和样本原生数量 | un-cpc-2025; ghg-product-2011 |
| calc_storage_time | bank_output; electricity; liquid_nitrogen; refrigerator; dewar | 样本单位小时H = sum(n_k × (end_k_seconds-start_k_seconds)/3600)，按实际数量变化切无重叠区间。同类n有限非负，期间非负；容器大小和条件不同不作同一H。设施分配驱动K = sum(actual_occupied_or_reserved_capacity_k × elapsed_hours_k)，需相同定义单位且物理关系经验证；全部用户含隔离过期未匹配备用及未占容量责任构成完整池，W有限正。H或K不是银行最终Q；合格发放历史要追踪既往保管资源且不重复已含阶段。 | cp_bank; cp_bank_support; cp_cold; quantity/time; capacity; physical driver; history | 样本单位h及容量h；同池归属份额 | ghg-product-2011 |
| calc_nitrogen | liquid_nitrogen; nitrogen_air | 投入上游耗用：LN2_used_kg = B_ext_open_kg + external_LN2_receipts_kg - B_ext_close_kg - disjoint_unused_returns_kg - disjoint_unused_transfers_out_kg，包含大储罐工作容器运输罐全部外供来源未用库存，内部灌装相变及内部回收不算采购。未来库存保留；实际备用蒸发损失按同系统期间责任归属。独立氮释放账：N2_air_kg = total_N2_open_kg + all_external_N2_in_kg - total_N2_close_kg - disjoint_external_N2_out_kg - verified_nonair_sinks_kg，总库存包括边界内所有液气相及容器内氮；内部相变移罐相抵，带氮运输罐出入按真实边界计一次。仅核实为大气释放的闭合残差才入空气行，不能认为全部采购立即排空。液体kg = L × 有据同状态液体kg/L；气体kg = actual_m3 × 同绝对压力温度组成气体kg/m3。密度有限正，不能把液相密度用于气体或标况体积当实际体积；无法转换或负不明残差审查，不截零。先实际耗用及释放各自归属，再按数量状态归一化；不重复外供氮与现场制氮资源。 | cp_cold; all-phase stock and external movements; phase; T; absolute P; composition; density; vent proof | 分开的耗用液氮kg和实际氮气释放kg每参考流 | who-semen-2021; ghg-product-2011 |
| calc_energy | electricity | 实测匹配终端交流MJ = kWh ×3.6；分表或物理归属并包含实际备用、处理冷机及支持责任，剔除供应商完整模块已含电力；不同测量点不默认等价。仅原生队列量除Q一次。 | cp_cold; matching AC kWh; all-user allocation | MJ每参考流 | ghg-product-2011 |
| calc_building | building | A_service_m2year = sum(area_m2 × elapsed_seconds / seconds_per_supplier_year)，覆盖互不重叠的明确银行支持区域及期间，含归属备用。面积及时长为有限非负值；seconds_per_supplier_year为有限正的供应商声明时间约定。同一面积时间维度的供应商参考R_m2year须为有限正值，并覆盖按有据全寿命服务分母分摊的明确建筑建造、维护及寿命终结。缩放 = A_service_m2year / R_m2year；服务数量只除以Q一次。不得逐年收取完整建筑建造负荷。按一栋建筑、一年或其他维度引用的供应商数据，须先有单独证实的面积及寿命桥接。记录并剔除已在其他处计量的供应商内含公用工程。 | cp_support; 区域面积; 时间戳; seconds_per_supplier_year; R_m2year; 全寿命面积时间分母 | 每参考流m2 year；无量纲供应商缩放 | ghg-product-2011 |
| calc_r134a | r134a_input; r134a_air | 对储存S及安装系统充注C采用同一闭合边界及期间，全部以kg记录。E_R134a = S_open + C_open + P_new + T_in - S_close - C_close - O_return - O_export - O_other - D_inside。P_new为外购游离制冷剂；T_in为其他外部流入，含随设备入场的充注量。外部流出O_return、O_export及O_other为互斥发运类别；回收外运只计一次。D_inside仅为边界内已核实销毁或转化；外运后在外部销毁的气体只列一次外部流出，不得再次扣减D_inside。储存向设备补充及设备回收至场内储存均为内部转移，既不是P_new也不是外部流出。新安装充注留在C_close；场内保留回收气留在S_close。安装、更换及退役采用相同条款记录。全部质量为有限非负值；缺项、负残差或任何无法解释的残差须审查，不得截为零或仅从补充量推断泄漏。仅将已核对且有佐证的大气释放一次分配给明确受益对象后除以Q。对独立r134a_input上游数量，采用外供来源批次耗用桥接：B_ext_used_kg = B_ext_open_kg + P_new_kg - B_ext_close_kg - U_return_kg - U_transfer_out_kg。B_ext_open和B_ext_close为可供未来领用的未使用外供批次库存，与内部回收制冷剂分别识别。U_return及U_transfer_out为互不重叠的未用退回及外转，不得已在B_ext_close中重复扣除。内部回收与再充注不形成新采购，绝不计入P_new。按批次标识及库存流动与实体S+C账核对，但不得用此耗用桥接替代释放平衡。仅将所得本期外供耗用（含归属损失）分配给同系统、同期间的受益对象，再只除以Q一次；仍在库的采购量归属未来耗用，不归本期银行任务队列。缺失、负或无法解释的批次残差须审查。设备或建筑供应商清单已含初装充注制造负荷时，本投入剔除该重叠上游负荷，同时保留完整实体批次及S+C数量账；若初装制造单独建模，按有据资本寿命只分配一次。 | cp_cold; S_open; C_open; P_new; T_in; S_close; C_close; 互斥外部流出; D_inside; 资产及维护账  B_ext_open_kg; P_new_kg; B_ext_close_kg; U_return_kg; U_transfer_out_kg | 分别为每参考流外供耗用kg与核实大气释放kg | ghg-product-2011; epa-fugitive-2020 |
| calc_assets | refrigerator; dewar; workstation | 逐实际资产f = u_cohort/u_lifetime，驱动同定义同单位，寿命有限正、队列有限非负；制造当量项 = f × 1项实体资产，不假定供应商R=1。实际配置容量及原生R需匹配，实体采购期初在用和当期报废另记。制造维护寿命终结采用完整模块或互斥阶段一次，所有用户期间累计份额不超1，完整实际寿命含备用空闲及提前报废闭合到1。预测寿命保留剩余份额与情景不确定性，实际结账校正，不每期重分完整制造。 | cp_assets; cp_assets_support; same-unit cohort/lifetime driver; history; native R | 每参考流制造当量项 | ghg-product-2011 |
| calc_supplier | nat_test; hla_test; cold_transport; 所有实际供应商组件 | 实际供应商R_native须有限正，并与数量原生单位、银行功能、样本类型质量、检测方法位点分辨率、托运载荷路线温控和所含生命周期阶段匹配。相同Item(s)不使检测托运样本任务相等。原始或已归属队列路径：向量 × A_native/R_native，再仅/Q一次；已每参考流路径：向量 × I_native/R_native，不再除Q，两路径互斥。完整外购银行检验冷链运输或资产服务模块与重复自营阶段互斥；原生服务参考与展开全寿命向量路径亦互斥。实际托运原生kg km或h须由真实载荷距离时间推出，不能按通用一任务系数换算。 | cp_bank; cp_bank_support; cp_assets; cp_assets_support; cp_support; actual R and native scope | 语义原生匹配的无量纲供应商乘数 | ghg-product-2011 |
| calc_digital | digital_storage | 清单 GB h = sum((bytes_k / 1000000000) × elapsed_seconds_k / 3600)。在存储字节数、配置或责任每次变化时分段。字节数和经过时长均有限非负。逻辑或物理存储、压缩、元数据及副本与供应商边界匹配，已含副本只计一次。完成后的保留期须有界并留存实际删除证据。不得按服务件数推算字节量。清单采用十进制GB（1 GB = 1000000000 字节）。按各供应商有证据的每原生单位正字节数（1 GiB = 1073741824 字节）和匹配时间基准，由原始字节重建相同分段。仅用原生需求除以匹配的有限正原生参考量R。不得把GiB标为GB，也不得叠加两套表达。仅归属一次，只有群体量才除以Q一次。 | cp_support; actual byte intervals; convention; replica boundary; native R | GB h每参考流及供应商乘数 | ghg-product-2011 |
| calc_waste | discarded_red_cells; contaminated_bag; wastewater | 每种实际废物net_kg = gross_kg - tare_kg，校准称量且同边界；整袋含内容物与已分拆内容物袋材料互斥。废弃批次保管处理历史资源保留，实际废物处理模块R按净kg或实际原生量匹配。废水m3由流量积分或容积次数实测，包含水质；不能等同全部进水。外部完整处理与重复自营处理资源或排放互斥，缺数待审。 将匹配废物流的kg或m3保留为已归属队列量A，每参考流量为A/Q。处理采用供应清单时，先按匹配R对A缩放，再把队列清单除以Q一次。已经按每参考流计量的投入不再除。 | cp_waste; net/gross/tare; actual volume; route; native R | kg或m3每参考流 | who-waste-2024; ghg-product-2011 |

所有Q、W、供应商R、寿命、密度及时间换算分母须有限正；实际量有限非负，差额须核对，负或未知不截零。以上库存、样本时间、氮及供应商寿命公式为声明前景操作控制，不是临床处方或行业温度强度因子。EPA原文设备capacity为额定正确全充注，不直接等于本PCR实际安装C；必须有实测或带不确定性桥接。原文采购气体简化法、默认泄漏、GWP和WHO品牌或临床数值均不作默认清单。

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_function | bank_output | 完整银行类别但按真实功能规模样本质量期间及结果分层；无任务样本移植等价假定。 | un-cpc-2025; cp_bank; cp_bank_support |
| dq_custody | 所有样本 | 原生库存、父子谱系、历史保管交接及匹配去向闭合；供体机构和受体治疗边界明确，敏感数据限制访问。 | cp_bank; cp_bank_support; who-blood-2002; who-semen-2021 |
| dq_loss | 实际失败过期和备用 | 实际冷链库存耗用和释放账独立，所有失败损失备用责任保留，无共同温度蒸发率或寿命推定。 | cp_cold; cp_bank; cp_bank_support; epa-fugitive-2020 |
| dq_native | 所有投入及供应商 | 实际量原生R功能阶段匹配，全寿命历史守恒和唯一归一化；所有未列实际流增补，未知非零。 | cp_materials; cp_materials_support; cp_assets; cp_assets_support; cp_support; cp_waste; ghg-product-2011 |

## 9. 校验规则

要求唯一bank_output和同功能规模质量期间的有限正Q；核对最终任务与嵌套检验匹配保管阶段不重复。样本谱系原生库存和时间、实际合格交付、持续保管或无匹配结果与功能相符；异类样本及不同任务不得直接平均。零Q期间责任须保留，所有拒收过期失败和运输空返、冷链备用保留。

核对每行原子交换、采购耗用库存桥接、液氮全部液气相及独立外供批次、R134a储存安装与独立批次、真实相态压力密度、供应商R及所含阶段、建筑资产全寿命闭合、数据保留尾部和单次归一化。审查生物对象历史机构负荷，禁止虚构人体上游或把无偿捐赠等同机构投入为零。未核实身份和适用未采集明确缺项，不假称临床、合规、科学或方法审批。来源：`un-cpc-2025`; `ghg-product-2011`; `who-blood-2002`; `who-semen-2021`; `epa-fugitive-2020`; `who-waste-2024`。

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 同功能、样本原生定义质量及期间的银行服务LCA。 |
| allowed_use | 实际功能分层、原生量和供应商R有据且完整历史职责守恒的研究。 |
| excluded_use | 临床或运输授权；由不同样本任务平均或默认库存温度强度排名；将供体或移植成功当银行单位。 |
| required_metadata | 全部参考限定信息、阶段历史和Q、样本库存单位时间、全部损失备用与外包边界、生命周期分配和真实数量状态。 |
| required_quality_disclosure | 缺失历史与身份、原生R代理和适用未采集、未来库存寿命和保留尾部、分配及冷链状态不确定性。 |
| update_trigger | 功能样本规模质量、采集处理匹配保存运输责任、设备能源氮气供应、损失库存信息保留或证据变化。 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, PDF 506–509; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整银行类别、储存编目匹配及临床检验邻类；无强度因子。 |
| who-blood-2002 | official_guidance | WHO, The blood cold chain: guide to the selection and procurement of equipment and accessories (2002), ISBN 9241545798, PDF 12–13, 16–18, 56 (printed 1–2, 5–7, 45); https://www.who.int/publications/i/item/9241545798 | 仅血液分支采集检验、储存运输、设备维护及损失情境；历史品牌、温度、损失及维护数字不采纳。 |
| who-semen-2021 | official_guidance | WHO, laboratory manual for the examination and processing of human semen, 6th edition (2021), ISBN 9789240030787, PDF 185, 188–190, 194, 235 (printed 171, 174–176, 180, 221); https://www.who.int/publications/i/item/9789240030787 | 仅精液分支容器氮气相态、身份库存核对、检验及运输废弃情境；不泛化其他银行，不采用临床温度剂量。 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), printed 28–29, 36, 42, 62–63; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 一般功能生命周期及分配；本任务库存时间原生R和全寿命公式为前景控制，不是银行实测因子。 |
| epa-fugitive-2020 | official_guidance | US EPA, Fugitive Emissions Guidance(December 2020), PDF 11–12, 15; https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | 储存、收发及额定capacity平衡情境；实际安装和外供批次控制自定；不采用采购气体捷径、默认泄漏或GWP。 |
| who-waste-2024 | official_guidance | WHO,Health-care waste, 24 October 2024, Types of waste and Environmental and climate impact; https://www.who.int/news-room/fact-sheets/detail/health-care-waste | 实际生物病理感染化学锐器分流与处理；无全球比例或床日量。 |
