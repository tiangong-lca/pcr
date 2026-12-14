---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.licensing-services-for-the-right-to-use-computer-software
status: candidate
language: zh-CN
sync_with: pcr.en-US.md
---

# 计算机软件商业利用权许可服务

## 1. 范围与适用性

本候选方法覆盖商业复制和分发软件的许可，或利用组件创建其他软件并将组件并入其中的许可。跨品牌覆盖系统软件、应用软件、计算机程序、程序说明及支持材料。数据库软件属于本类；数据库事实或内容权利属于单独的数据库内容类别。单个组件授权只是示例，不限定类别范围。[unsd-cpc3-73311]

排除非定制套装软件及其附带有限终端用户许可；仅执行使用的普通订阅、一般 SaaS 或托管、硬件租赁、下游独立运营软件，不因合同出现许可一词而成为本参考服务。法律准备、起草及认证（82130）、版权或工业产权收益管理（85999）、电影权利管理（96140）及艺术权利管理（96290）分别归类。实际购入法律或托管支持可保留为上游投入，但不成为参考服务。[unsd-cpc3-73311]

以下公式是作者提出的候选核算规则，不是联合国规定公式。SCI 1.1.0 仅支持有界的软件运营温室气体、基础设施以及硬件资源和时间计量；不能确定商业许可边界、原版知识产权受益方分配、全影响完整性、实际硬件寿命或通用每用户或 vCPU 驱动因子。科学应用前须取得研究特定一手证据并审查。本方法不提供行业默认量或范围。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.licensing-services-for-the-right-to-use-computer-software |
| classification_refs | CPC 3.0 73311；仅分类背景；不声明已接受映射 |
| covered_products | 系统或应用软件的复制分发及组件并入权，包括说明及支持材料 |
| excluded_products | 有限终端使用；套装软件；数据库内容权利；一般 SaaS；单独归类权利管理或法律准备 |
| representative_product | 指定版本及期限的一个合格商业软件组件并入授权 |
| production_route | 原版更新创作或取得 → 权利授予 → 实际已含履约；存在时含共享实体设施及实体去向 |
| market_state | 商业利用许可；数字权利而非质量、能量或普通执行账户 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 提供合格软件商业复制分发或并入许可 |
| How much | 一个完成的合格授权，权利范围及已含义务明确 |
| How well | 法律有效、版本材料已获授权、履约验收及服务质量明确 |
| How long or cycle | 合同授权期限及全部已含义务区间；永久权利与有限服务义务分别披露 |
| reference_flow_link | grant_out |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 软件商业利用权授权 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 版本；程序说明支持材料；许可双方；复制分发并入权；独占性；地域；期限；复制产品领域限制；许可组件功能；已含履约更新支持可用性义务；实际情景区间；创作受益台账；供应边界；Q 及批次 |

构建前景包须声明全部必需限定信息。数量支持仅证明单位，授权流 UUID 仍未解决。权利及义务不功能等价的授权不得混池。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| grant_count | grant_out | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Q > 0 可比授权；原生服务小时、复制件数及金额不得替代授权数；应用 normalize_once。 |
| energy_conversion | creation_electricity; grant_electricity; infrastructure_electricity | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 1 kWh = 3.6 MJ；保留仪表供应区间；不存在权利到能量的换算。 |
| native_basis | 所有清单行 | 供应特定已核实属性；未解决字段保持空白 | 按原子行声明 | 记录 a_s、R_s 及匹配原生单位；所有最终行每参考流；先分配再展开，只归一化一次。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已识别原版更新及实际授权资格，携带创作负荷并明确已含服务义务 |
| starting_condition_role | 权利与创作核算边界，不是零负荷起点 |
| product_classification_scope | UN73311 商业软件复制分发并入权 |
| recursive_input_rule | 兼容已核实上游组件权利数据集只用一次；披露原版持续义务边界及缺口；不得循环自包含 |
| upstream_dataset_requirement | 原生参考 R_s、供应阶段覆盖、地域时期技术、匹配功能质量及缺失全影响范围 |
| disclosure | 创作更新批次；全部受益方；硬件库存历史；义务截止；实际情景待定去向；来源及 UUID 限制 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_rights | 参考授权 | 必须是商业复制、分发或并入授权；声明版本、说明及材料、许可双方、权利、独占性、地域、期限、复制或并入限制及捆绑义务。 | unsd-cpc3-73311 |
| b_creation | original | 包括归属原版构思、编码、文档、测试、构建、各更新批次以及实际第三方组件与创作设施。既有或购入知识产权既不是零负荷，也不是每次授权重新制造；记录携带向量和受益历史。 | unsd-cpc3-73311; gsf-sci-1-1 |
| b_operations | grant; infrastructure | 包括实际授权签发、交付、权益校验及合同内支持、更新、可用性活动，并保留失败及空闲预留资源。独立被许可方运行或生产属于披露的下游情景，除非确属授权履约供给；不得自动将全部下游运营归给权利。 | gsf-sci-1-1 |
| b_expand | 所有清单行 | 记录原生供应交换 q/R_s 或其展开环境向量，并明确包含阶段和供应参考单位；先分配原生交换再展开。不得同时求和两种表示、内部转移输出或作为金融金额的特许权使用费。供应缺失阶段是缺口而不是零。 | unsd-cpc3-73311; gsf-sci-1-1 |
| b_fate | fate | 按件或批次、运营方、路线及区间区分废物产生、储存、发运、接收和处理完成。待处理仍为待定或情景。历史储存废物保留原责任和原 Q；实际完成替换其情景或仅记一次版本差额，禁止同时保留先前记账又再记完整实际负荷。 | gsf-sci-1-1 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| original | 软件原版创作与更新批次 | required | 识别自行创作、购入或分包原版及各实质更新。 | 创作受益方核算 | 一个指定版本；将分配贡献换算至参考授权 |
| grant | 商业利用权授予与履约 | required | 实际复制、分发或组件并入权；包括合同捆绑的持续义务。 | 参考输出 | 一个合格授权 |
| infrastructure | 共享实体软件基础设施 | conditional | 自有或预留设施支持原版创作、授权或已纳入履约；供应方已包含的范围不得重复直接记入。 | 资产与运营池 | 实测容量及受益方记录换算至参考授权 |
| fate | 实体库存损失与实际处理 | conditional | 存在实体介质或自有设备；保留产生、储存和实际完成历史。 | 实体去向台账 | 原生件数或车辆公里；归属量换算至参考授权 |

所有卡片最终量均为每参考流；按过程所属协议采集原生中间量，归属池、换算原生供应参考并只归一化一次。条件性缺席行须有证据的 not_applicable 记录；未知不等于缺席。实际新增燃料、水、制冷剂、化学品、材料、电池及物种排放，须在应用路线前逐项增加卡片。不假设通用处置化学组成。

### 过程：软件原版创作与更新批次（`original`）

#### 输入

##### 产品流

###### 交流电（`creation_electricity`）

必须执行的数量推导：实测创作或更新千瓦时 × 3.6；应用 creation_share 与 normalize_once。

原始采集及归一化条件：每参考流


仅计自行编码、编译、文档、测试及失败构建用电；排除已含于购入开发或托管数据集的电力。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_original`
- 来源：`gsf-sci-1-1`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_creation_electricity)
  - 上限：max(H_creation_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 creation_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 软件版本开发服务（`development_service`）

必须执行的数量推导：原生完成版本包 D；q = D/R_dev 乘以归属受益方份额；应用 normalize_once。

原始采集及归一化条件：每参考流


仅适用于指定版本及验收边界的外包开发。R_dev 为供应数据集以完成版本包计的参考数量，不是授权数。供应方须披露已含开发设施及缺失生命周期范围。

- 选定流：软件版本开发服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_original`
- 来源：`gsf-sci-1-1`

###### 软件组件并入权授权（`component_right`）

必须执行的数量推导：实际合格上游授权 U/R_component，声明所有受益产品份额；应用 normalize_once。

原始采集及归一化条件：每参考流


仅适用于同类上游商业组件权利。固定兼容上游数据集及其创作与履约边界；在该已核实输入处停止递归而不得遗漏其隐含负荷。

- 选定流：软件组件并入权授权
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_original`
- 来源：`unsd-cpc3-73311`

### 过程：商业利用权授予与履约（`grant`）

#### 输入

##### 产品流

###### 交流电（`grant_electricity`）

必须执行的数量推导：实测授权签署、权益管理及已含持续支持千瓦时 × 3.6；分配实际池后应用 normalize_once。

原始采集及归一化条件：每参考流


计量归属运营，包括失败尝试及预留空闲容量；不得加上托管供应方已包含用电。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_grant`
- 来源：`gsf-sci-1-1`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_grant_electricity)
  - 上限：max(H_grant_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 grant_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 软件许可履约托管服务（`hosting_service`）

必须执行的数量推导：实际合同兼容托管小时 H/R_host；应用 infrastructure_share 后 normalize_once。

原始采集及归一化条件：每参考流


仅适用于远程签发、下载、密钥校验、源代码交付或已含更新支持。匹配区域、预留资源、传输及可用性；R_host 为供应方原生服务小时。不得将任意用户数等同权利。

- 选定流：软件许可履约托管服务
- 流属性/单位：待核实属性 / service-hour
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_grant`
- 来源：`gsf-sci-1-1`

###### USB 闪存盘（`usb_media`）

必须执行的数量推导：按介质件或同质批次记录实体发放、损失与退回，但制造仅归属其剩余未记原生份额或向量。stock_carry 将原始取得继承及历史记账连接各事件；已记件再次发放不增加制造，不可逆未使用损失则一次记入其剩余负荷。应用 normalize_once。

原始采集及归一化条件：每参考流


仅适用于实体软件交付。记录实际容量、型号、购入库存和保留复用库存；权利不是闪存盘。

- 选定流：USB 闪存盘
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_grant`
- 来源：`unsd-cpc3-73311`

###### 未涂布纸（`paper_certificate`）

必须执行的数量推导：实测签发或不可逆损坏纸张质量；应用 normalize_once。

原始采集及归一化条件：每参考流


仅适用于纸质证书；其他包装牌号使用前须逐项增加原子行和证据。

- 选定流：未涂布纸
- 流属性/单位：待核实属性 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_grant`
- 来源：`unsd-cpc3-73311`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_paper_certificate)
  - 上限：max(H_paper_certificate)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 paper_certificate
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 产品流

###### 软件商业利用权授权（`grant_out`）

必须执行的数量推导：1 件合格授权；Q 仅计权利与义务相同且可比的已完成授权。

原始采集及归一化条件：每参考流


参考输出包括系统或应用程序、程序说明及支持材料，明确权利、期限、地域和并入或分发范围。

- 选定流：软件商业利用权授权
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_grant`
- 来源：`unsd-cpc3-73311`

### 过程：共享实体软件基础设施（`infrastructure`）

#### 输入

##### 产品流

###### 笔记本计算机（`notebook_asset`）

必须执行的数量推导：固定 A0 = N0/R_notebook；当期当量 a_jp = A_rem × c_jp/C_rem，不得以 A0 乘修订后份额。asset_history 得到归属件量 R_notebook × a_jp；创作批次部分经 creation_share，持续义务部分进入自身批次，再 normalize_once。a_jp 以兼容供应向量展开或保留件交换，二者不并计。

原始采集及归一化条件：每参考流


仅适用于实际自有开发或履约笔记本电脑。供应生产参考 R_notebook 以件计；采集制造历史、序列号、型号和真实服务容量，不假设质量或寿命。

- 选定流：笔记本计算机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_infrastructure`
- 来源：`gsf-sci-1-1`

###### 机架服务器（`server_asset`）

必须执行的数量推导：固定 A0 = N0/R_server；当期当量 a_jp = A_rem × c_jp/C_rem，不得以 A0 乘修订后份额。asset_history 得到归属件量 R_server × a_jp；创作批次部分经 creation_share，持续义务部分进入自身批次，再 normalize_once。a_jp 以兼容供应向量展开或保留件交换，二者不并计。

原始采集及归一化条件：每参考流


仅适用于自有构建、测试、签名、监控、备份、冗余和许可履约服务器；不得重复记入 hosting_service 已含供应方硬件。

- 选定流：机架服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_infrastructure`
- 来源：`gsf-sci-1-1`

###### 交流电（`infrastructure_electricity`）

必须执行的数量推导：实测不重叠支持性冷却、网络、存储池千瓦时 × 3.6；infrastructure_share 先分配创作批次、持续义务及其他路径。仅创作部分进入 creation_share；义务部分用自身授权批次。仅在最终授权处 normalize_once，中间创作批次转移不归一化。

原始采集及归一化条件：每参考流


仅计 creation_electricity、grant_electricity 和供应包含范围之外的支持电力。仅对兼容且仅含 IT 用电的测量应用 PUE，不得作用于已含设施能耗。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_infrastructure`
- 来源：`gsf-sci-1-1`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_infrastructure_electricity)
  - 上限：max(H_infrastructure_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 infrastructure_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：实体库存损失与实际处理（`fate`）

#### 输入

##### 产品流

###### 公路厢式货车配送运输服务（`delivery_vkm`）

必须执行的数量推导：实际载货及空返归属车辆公里 V/R_vkm；应用 native_supplier 与 normalize_once。

原始采集及归一化条件：每参考流


仅适用于实体配送或收集；空驶以原生车辆公里或已核实供应方包含范围保留。不得以空货吨公里为零删除车辆活动。

- 选定流：公路厢式货车配送运输服务
- 流属性/单位：待核实属性 / vehicle-km
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fate`
- 来源：`unsd-cpc3-73311`

###### 废笔记本计算机机械拆解服务（`notebook_treatment`）

必须执行的数量推导：仅对有运营方路线证据的实际完成处理量 T 件；供应调用为 T/R_treat 当量，不是 T/R_treat 件。应用 fate_ledger 后 normalize_once；已含未来事件在匹配实际结清前保留情景或待定。

原始采集及归一化条件：每参考流


仅适用于电池分离后有文件证明的指定废笔记本机械拆解。电池化学组成及下游回收或热处理路线须另建化学组成明确的交换并取得运营方证据；本行不默认这些路线。

- 选定流：废笔记本计算机机械拆解服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fate`
- 来源：`gsf-sci-1-1`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_notebook_treatment)
  - 上限：max(H_notebook_treatment)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 notebook_treatment
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 废 USB 闪存盘（`usb_waste`）

必须执行的数量推导：实际产生件数 G；产生不等于处理完成；应用 stock_carry、fate_ledger 与 normalize_once。

原始采集及归一化条件：每参考流


仅适用于不可逆损坏交付介质；记录保留库存、转运、接收和原产生批次。

- 选定流：废 USB 闪存盘
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fate`
- 来源：`unsd-cpc3-73311`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_usb_waste)
  - 上限：max(H_usb_waste)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 usb_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废笔记本计算机（`notebook_waste`）

必须执行的数量推导：实际退役件数 G 及原阶段责任；应用 asset_history、fate_ledger 与 normalize_once。

原始采集及归一化条件：每参考流


仅适用于实际退役，不是年度生产分配；剩余制造负荷与处理责任分别核算。

- 选定流：废笔记本计算机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fate`
- 来源：`gsf-sci-1-1`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_notebook_waste)
  - 上限：max(H_notebook_waste)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 notebook_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_creation | original | 先细分专用工作及更新批次。每个共享原版向量 B0 记录全部受益方：各授权、直接产品或终端渠道、内部使用、失败或放弃产品及未来剩余范围。有证据的因果份额连同剩余合计为一；使用费、收益及任意每用户时间不是自动驱动因子。无限法律权利不推导有限实体寿命容量。 | unsd-cpc3-73311; gsf-sci-1-1 |
| a_history | original | 保留不可变原版 B0、已记历史 P 和剩余 B_rem，满足 B0 = P + B_rem。新受益方使用剩余份额并以依据支持前瞻修订，不得静默重述历史授权。各更新有自身向量及匹配受益方。放弃或到期时将剩余记至有文件的责任批次，或披露未分配剩余，禁止抹去。 | gsf-sci-1-1 |
| a_infrastructure | infrastructure | 按实测或预留资源时间，或经验证且服务质量兼容的因果驱动分配运营池。纳入创作、许可、直销、外部及失败空闲全部受益方。自有硬件固定原始 N0/R_asset 及负荷，与阶段容量和历史分开；剩余负荷按有依据剩余容量分配。仅修订剩余阶段，守恒已记加剩余，退役剩余只记一次。每个原生硬件或支持能耗部分须仅记录一条首级路径：原版更新批次、当前履约义务批次，或其他剩余使用。创作部分仅一次转入 cp_original 的该批次原生组件台账，再由 creation_share 分至该批次受益方；设施端不得再向授权直接记账。义务部分直接用匹配义务批次和 Q。仅在最终受益方确定后 normalize_once。SCI 硬件时间资源份额仅支持有界温室气体，不能授权软件权利寿命摊销。 | gsf-sci-1-1 |
| a_treatment | fate | 当期处理连接实际产生责任，不自动按硬件寿命摊销。本方法仅授权基于事件的处理核算，不授权将处理义务按全寿命容量摊销。授权实际包含的未来处理义务仍在全期限责任范围：以原产生批次及 Q 建模或保留为待定事件，再用一次情景替换或差额结清实际完成。R_treat 仅是匹配处理服务的供应方原生参考量，绝不是剩余义务容量或制造容量。回收抵扣须有兼容且有文件的替代和系统边界，不假设通用回收。 | gsf-sci-1-1 |

## 8. 前景数据采集、计算与质量规则

采集结果交付约定：数量规则声明在参考流基准上的最终原生交换数量。流卡的必须执行数量推导及协议采集方法仍为规范要求，包含全部计算规则引用、换算、归属、库存平衡、原生量与展开向量区分及匹配Q。汇总规则标识交付结果基准，不声称原始观测已归一。供应展开得到独立环境清单向量，不得把它作为同一原生交换的实体分子重复记账。计量基准检查只核对已声明的最终基准，不证明所保留推导的算术、经验输入、适用性或科学批准。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_original | original | creation_electricity; development_service; component_right | 版本与首级转入台账 | 版本与更新批次 ID；区间；含失败构建测试；kWh；D；R_dev；U；R_component；B0；P；B_rem；各原生组件原始已记剩余量；全部受益份额证据；来自 cp_infrastructure 的 transfer_id、route_id、来源行、原生单位及参考、创作批次 ID、转入份额与向量、目标受益批次和 Q、已入账标志 | 读取原版项目构建仪表及验收供应包；逐项核对设施创作转入凭证及原始计量，不重新采集或重复制造；将同一创作批次所有受益方与历史关联 交付前必须执行的推导及核对：先核对创作转入唯一性；同批次直接创作与转入组件合并一次；creation_share 分配原生组件或兼容向量；仅最终授权经 normalize_once 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kWh; Item(s); 原生供应当量; 环境向量坐标 | 每工作包版本及转入事件 | 完整创作历史及研究区间，含创作转入原始区间 | 所有自行分包创作场址及设施转入来源 | 每参考流 | 仪表与版本哈希；供应阶段；转入凭证与双端唯一记账；受益决策及原生向量守恒 |
| cp_grant | grant | grant_electricity; hosting_service; usb_media; paper_certificate; grant_out | 授权履约与逐件介质继承台账 | grant_id；版本权利期限地域复制并入范围；义务；Q；kWh；H；R_host；纸质量kg；介质 item/batch_id、原始取得日期和数量 N_media、取得或继承证据、原供应 R_media 及兼容向量、原生原始份额、历史已记份额向量及接收方版本、剩余未记份额向量；期初、继承转入、新购、发放、不可逆损失、复用退回、其他退出及期末事件数量和日期；关联批次责任及首次制造记账标志 | 检查已签授权、权益下载日志及供应包含范围；回溯原始采购和继承交接单及历史制造记账，逐件或同质批次核对实体计数与未记份额；退回已记复用件不重置制造历史；称量纸张 交付前必须执行的推导及核对：匹配义务池和原生 H/R_host；失败授权不计 Q；stock_carry 独立闭合实体流转与原生向量历史，只有首次归属发放或损失消耗未记份额；normalize_once 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | Item(s); kWh; service-hour; kg; 原生供应当量; 环境向量坐标 | 每授权、介质转移损失退回及履约区间 | 授权全期限及介质原始取得至研究截止历史；实际情景区分 | 许可方履约场址、库存交接方及签约供应方 | 每参考流 | 已签范围；验收；含失败空闲日志；供应矩阵；原始发票及继承凭证；已记份额版本收据；退回损失盘点；全期完整性 |
| cp_infrastructure | infrastructure | notebook_asset; server_asset; infrastructure_electricity | 原生资产阶段及路径转移台账 | 序列型号；N0；R_asset；固定 A0；已记 H_A、剩余 A_rem；兼容供应 b_s；原始 B_asset、已记 H_B、剩余 B_rem；原始阶段及剩余容量 C_rem；c_jp；全部受益方与失败空闲；前瞻修订时间及退役剩余；支持 kWh 与 PUE 范围；route_id、创作 vintage_id 或义务 cohort_id、transfer_id、来源行区间、目标组件与受益方 Q、原生份额及向量、双端已记标志 | 读取采购投运维护退役及原生历史；核对 A0=H_A+A_rem 和兼容向量；计量不重叠池并验证容量；给每份额唯一创作批次、义务或其他路径，核对转入回执且禁止设施端重复直记 交付前必须执行的推导及核对：asset_history 从 A_rem 或兼容 B_rem 分配制造，infrastructure_share 分配运营；首级创作份额仅转入 cp_original 再 creation_share；义务份额进入自身批次；最终受益方处 normalize_once，无中间重复总量 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | Item(s); 原生供应当量; resource-hour; kWh; 环境向量坐标 | 每区间、容量修订及路径转移事件 | 原始投运至截止及有依据剩余阶段；各创作批次区间 | 自有设备及支持场址，匹配供应排除范围及目标创作场址 | 每参考流 | 原始发票、参考量及阶段；原生已记剩余收据；遥测校准；路径和转移 ID 双端核对；原生向量与容量守恒 |
| cp_fate | fate | delivery_vkm; usb_waste; notebook_waste; notebook_treatment | 全期限处理事件与履约义务台账 | 件或批次；产生授权批次及原 Q；期初储存、产生、发运、接收、实际完成 T、期末储存；路线化学组成运营方；载货空返 V；R_vkm；R_treat 的供应原生参考量及单位；合同已含未来处理事件与到期区间；责任方、实际情景待定状态；先前情景向量、原生份额和记账版本；匹配实际事件与结清 ID | 独立读取发运接收完成及运输凭证；核实电池分离和实际路线；将合同内全部未来处理义务映射为有责任批次的事件，未知仍待定而不置零；按结清 ID 核对一次情景替换或差额 交付前必须执行的推导及核对：保留原 Q 责任；fate_ledger 逐事件核对；native_supplier 仅用供应 R_treat 换算；一次替换或差额；最终授权 normalize_once；不作全寿命容量处理摊销 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | Item(s); vehicle-km; 供应原生参考; 具日期区间 | 每义务确认、转移、情景修订及实际完成 | 产生至完成及授权全部处理义务期限，含历史储存及未来待定事件 | 产生储存运输处理场址及责任运营方 | 每参考流 | 计数称量核对；含空驶行程；运营方路线完成及合同未来义务证据；结清 ID 与版本差额；待定登记 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_once | 所有清单行 | x_ref = x_attributed / Q；Q 是同批次可比且完成的合格授权；grant_out = 1 件。供应原生 R_s 换算和池归属先于且仅一次执行此除法。每授权投入保留而不得再次相除。 | x_attributed; Q; cp_grant | 每参考授权原生交换量 | unsd-cpc3-73311 |
| native_supplier | development_service; component_right; hosting_service; notebook_asset; server_asset; delivery_vkm; notebook_treatment | n_s = a_s/R_s；展开向量 = n_s×b_s，其中 a_s 和 R_s 原生单位范围相同，b_s 是每 R_s 供应量的向量。展开前归属 a_s。asset_history 已得当量 a_jp 时不再除 R_asset；卡片件量为 R_asset×a_jp。仅保留件交换或已展开向量之一，供应已含直接量不重复计入。 | a_s; R_s; b_s; a_jp; 供应方覆盖矩阵 | 原生件交换或展开向量，二者不并计 | gsf-sci-1-1 |
| creation_share | creation_electricity; development_service; component_right; notebook_asset; server_asset; infrastructure_electricity | 每原版更新批次 B0=P+B_rem；各原生组件同样满足 X0=P_X+X_rem，并用相同受益份额连接兼容向量。按唯一 transfer_id 接受 cp_infrastructure 创作份额一次，与直接创作组件合并；不得设施端再向同一授权直记。按该批次证据份额分给全部受益方及剩余，合计为1；仅最终许可受益方进入其 Q 的 normalize_once，非许可与剩余保留。修订仅改剩余不改历史；放弃时记入或披露剩余。无界权利不代替实体容量。 | vintage_id; transfer_id; X0; P_X; X_rem; B0; P; B_rem; 受益者份额; 受益者Q; cp_original; cp_infrastructure | 各最终受益方原生组件或兼容向量，尚未按 Q 归一化 | unsd-cpc3-73311; gsf-sci-1-1 |
| infrastructure_share | grant_electricity; hosting_service; infrastructure_electricity | x_j=x_pool×d_j/sum(d_k)，采用有证据兼容资源时间或因果驱动，含全部受益方及失败空闲。每份额以 route_id 分到创作 vintage_id、持续义务 cohort_id 或其他剩余。创作份额仅转入该批次 creation_share，义务份额按自身 Q；两者仅最终受益方 normalize_once。PUE 仅用于 IT 专用能耗，不用于已包含设施的池。 | x_pool; d_j; all d_k; route_id; vintage_id; cohort_id; transfer_id; cp_grant; cp_infrastructure; cp_original | 首级归属运营量及唯一后续路径，非重复中间总量 | gsf-sci-1-1 |
| asset_history | notebook_asset; server_asset; notebook_waste | 固定 A0=N0/R_asset；H_A 是已记供应当量，A_rem=A0-H_A。兼容供应 b_s 给出 B_asset=A0×b_s、H_B=H_A×b_s、B_rem=A_rem×b_s。阶段原生份额 a_jp=A_rem×c_jp/C_rem，件量=R_asset×a_jp；或向量 B_jp=B_rem×c_jp/C_rem，二者不并计。首级创作份额按 transfer_id 进入 creation_share，义务及其他份额走自身路径。更新 H_A、A_rem 和兼容向量，A0=H_A+A_rem、B_asset=H_B+B_rem。仅前瞻修订有依据的剩余容量；退役剩余原生及向量仅记一次，不重买 N0，不对 a_jp 再除供应参考。供应向量范围不兼容时分池审查，不能重述历史。 | N0; R_asset; A0; H_A; A_rem; b_s; B_asset; H_B; B_rem; c_jp; C_rem; route_id; vintage_id; transfer_id; cp_infrastructure; cp_original | 阶段原生当量、对应件量或兼容向量及剩余；实体退役单独处理 | gsf-sci-1-1 |
| stock_carry | usb_media; usb_waste | 实体期初+购入+继承转入+复用退回=发放+不可逆损失+其他退出+期末。按 item/batch_id 回溯原始 N_media/R_media，原始原生份额=历史已记+剩余未记，兼容向量同样守恒。新归属制造仅取发放或不可逆损失事件实际消耗的未记份额；先前已记件再次发放或退回不重置、不重买。继承转入保留已记收据及携带向量，不凭实体件数再记完整制造；不可逆未使用损失消耗剩余份额一次。每事件实体数量与制造归属量独立连接并核对。 | item/batch_id; 原始N_media; R_media; 继承记录; opening; purchases; transfers; issues; losses; returns; 其他退出量; closing; 原始／已记账／结转的原生份额及向量; cp_grant; cp_fate | 实体流转、首次归属制造与携带历史分账 | unsd-cpc3-73311 |
| fate_ledger | usb_waste; notebook_waste; notebook_treatment | 期初储存+产生=实际完成+期末储存+其他有证据出口；发运接收是中间状态。R_treat 仅是匹配处理服务的供应原生参考量，n_treat=T/R_treat；不是剩余义务或制造容量。授权内实际未来处理义务全期保留为原责任及 Q 的情景或待定事件；实际完成以唯一结清标识 settlement_id 替换匹配情景或只记一次实际减历史情景差额。未知不得置零；不授权全寿命容量处理摊销，也不得新加完整实际记账并保留旧情景。 | opening; generated; dispatch; receipt; T; closing; 原始Q; R_treat; 包含的未来事件; 到期区间; 既往情景／原生份额; settlement_id; cp_fate | 全期限处理事件、实际完成、待定及唯一替换差额记录 | gsf-sci-1-1 |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| dq_identity | 所有清单行 | 要求准确权利范围、原生供应功能等价及独立核实的流属性单位身份；未解决 ID 保持空白。 | 已签授权；官方直读对象；供应单位阶段矩阵 |
| dq_history | original; infrastructure | 核对原版更新及资产历史、全部受益方、已记剩余量及前瞻修订日期；未知历史阻止完整性声明。 | 版本台账与原生凭证；不虚构默认寿命 |
| dq_temporal | grant; fate | 覆盖全期限义务；实测区间、未来模型义务和待处理分别标明；历史废物保留原 Q。 | 区间日志；义务计划；产生完成凭证 |
| dq_scope | 所有清单行 | 披露来源仅温室气体限制、全影响缺口、缺失路线物种及无重复证明；缺失值不能置零。 | 来源适用记录；包含矩阵；敏感性及不确定性报告 |

### 合成守恒示例

以下仅为合成算术示例，不是默认值：原版环境向量某一坐标 B0 = 100 单位，历史受益方 P = 30，剩余 B_rem = 70。两个可比新授权 Q = 2，各分 10 单位，直销受益方 20，未来剩余 30：30 + 10 + 10 + 20 + 30 = 100。后续前瞻修订可重分剩余 30，不能重置 B0 或 P。授权批次贡献为 20/2 = 10 单位每授权。独立实际履约池为 12 kWh，授权批次驱动量 2，其他或失败空闲驱动量 4，合计 6：授权批次分得 4 kWh，其他分得 8 kWh；授权投入为 4/2 = 2 kWh = 7.2 MJ，不是 12/2。下游运行不隐含纳入。

合成硬件与两级路径示例，仍为独立坐标：原始笔记本池 N0 = 2 件，非单位供应参考 R_notebook = 2 件，故固定 A0 = 1 供应当量。兼容 b_s = 每供应参考 120 向量单位，B_asset = 120。初始计划池容量 C0 = 12 资源小时；历史使用 4 资源小时，已记 H_A = 1/3 当量及 H_B = 40，剩余 A_rem = 2/3、B_rem = 80。有依据将剩余容量从 8 前瞻修订为 C_rem = 10 资源小时。下一阶段将 2 资源小时分至创作批次 V1，3 分至当前授权义务批次 G1，保留 5。创作得到 (2/3)×2/10 = 2/15 当量 = 4/15 件笔记本 = 16 向量单位；持续义务得到 (2/3)×3/10 = 1/5 当量 = 2/5 件 = 24 单位；剩余 1/3 当量 = 2/3 件 = 40 单位。V1 再将创作部分的 50% 分至两个当前授权，25% 分至直销受益方，25% 保留未来剩余。故 V1 授权得到 1/15 当量 = 2/15 件 = 8 单位；直销与 V1 剩余各保留 1/30 当量 = 1/15 件 = 4 单位。设施端不得将同一 V1 部分再直接记入授权。G1 中匹配授权 Q = 2，创作路径每授权贡献 1/30 当量 = 1/15 件 = 4 向量单位，持续义务贡献 1/10 当量 = 1/5 件 = 12 单位。合并授权量为每授权 2/15 当量 = 4/15 件 = 16 单位，该合并量不得作为额外池与两条路径重复相加。若此时资产退役，责任批次仅一次记入资产剩余 1/3 当量或 40 单位；V1 未来剩余仍是独立原版批次余额。原生守恒为 1/3 历史 + 1/15 V1 授权 + 1/30 直销 + 1/30 V1 剩余 + 1/5 义务 + 1/3 资产退役 = 1 当量；向量守恒为 40+8+4+4+24+40 = 120。件数台账为当量台账乘二，合计原始 2 件。仅使用原生交换或展开向量之一；修订后不得重购 N0 或再次除以 R_notebook。不推导软件权利实体容量。

合成支持能耗路径示例，为独立池：实测 12 kWh 首先分给创作批次 V2 共 4、持续义务 G2 共 4、其他或失败空闲使用共 4，闭合 12 = 4+4+4。V2 再将其 4 kWh 分给当前许可受益方 2、直销受益方 1、V2 未来剩余 1，闭合 4 = 2+1+1。匹配当前 Q = 2，创作路径每授权为 2/2 = 1 kWh，义务路径每授权为 4/2 = 2 kWh；合计每授权 3 kWh = 10.8 MJ 仅是替代小计，不是第三项交换。全池闭合 12 = 2 许可创作 + 4 许可义务 + 1 直销 + 1 批次剩余 + 4 其他或失败空闲。创作转移 ID 禁止将首级 4 kWh 再直接记入当前授权；最终受益路径确定前不得除 Q。

合成介质与去向示例：期初可用介质 3 件（一件制造已记，两件携带未记向量），购入 1，发放 2（已记的一件和新购一件），不可逆未使用损失 1，期末可用 1：3+1=2+1+1。若每未记件携带制造向量 3 单位，仅新购发放 3 加损失 3 为新记；剩余一件携带 3，已记件发放不再增加制造。故期初未记 6 + 购入 3 = 新记 6 + 期末携带 3。cp_grant 下三件期初介质保留真实原始取得或继承凭证及逐件 ID：一件已有 3 单位制造记账且无剩余负荷，两件各携带 3 单位未记。原供应 R_media = 2 件，兼容 b_media = 每参考 6 单位，故每件为 1/2 原生当量；全部四件原始取得合计 A0_media = 4/2 = 2 当量 = 历史已记 1/2 + 新记 1 + 期末携带 1/2。实体期初余额包含继承库存，本例区间继承转入、复用退回及其他退出均为零；以后退回须保留该件既有记账历史。已记件实体发放不消耗剩余制造；新购发放和未使用不可逆损失各只消耗一次 1/2 当量或 3 单位。Q = 2，每授权新增记账为 1/2 供应当量 = 1 归属制造件 = 3 向量单位；独立实体发放数为 2/2 = 每授权 1 件，不能用于重买先前制造。废物产生为一件损失介质，与制造记账独立。另一个独立笔记本废物批次，期初储存 1 + 产生 1 = 实际完成 1 + 期末储存 1；发运接收两件不代表完成两件。完成旧件属于历史 Q_old = 2。非单位供应 R_treat = 2 件，实际 T = 1 件，得到 1/2 原生当量；兼容实际 b_treat = 每供应参考 16 向量单位，故实际负荷 8 单位。若对应先前情景为 6 向量单位，实际为 8，则用 8 替换 6 或仅记一次差额 2；修正为 2/2 = 每历史授权 1 单位，不向本期 Q 计费。若同一件处理是历史授权实际包含的未来义务，原 6 单位情景须持续连接其到期事件与 Q_old，直至有凭据的 8 单位完成结清；完成前未知路线或量保持待定而非零。本例 R_treat = 2 件仅是供应处理服务参考，不使用笔记本制造容量或全寿命义务容量。所有示例为独立池，不得相加捏造影响总量。其他向量坐标须遵守同一台账守恒；路线、因子及实际数据仍须采集。

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | grant_out | 拒绝普通终端用户或 SaaS 替代、异质授权混池、权利限定缺失及遗漏已含未来义务的授权。 | unsd-cpc3-73311 |
| v_balance | 所有清单行 | 要求 Q > 0、供应原生单位及 R_s > 0、恰好一次展开与归一化；核对原版更新向量、库存、硬件阶段容量及含失败空闲使用和退役剩余的受益份额。 | gsf-sci-1-1 |
| v_identity | 所有清单行 | 身份空白或供应生命周期阶段无支持时须审查，禁止声称交换覆盖完全核实。数量属性支持不能证明商业服务身份。 | unsd-cpc3-73311 |
| v_fate | fate | 核对期初库存 + 产生 = 完成 + 期末储存 + 其他有证据出口；仅发运或接收不是完成。核实产生 Q、一次情景替换或差额、化学组成路线及全部待定范围。不得用 CO2 公式推算非 CO2 物种；各实际基本排放须加入物种特定测量或模型和原子行。 | gsf-sci-1-1 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 仅作为功能兼容软件商业权利上游投入 |
| allowed_use | 权利义务相同、固定原版更新及供应历史的合格授权；披露已审适用性 |
| excluded_use | 终端账户、一般 SaaS、数据库内容权利、通用使用费到影响因子、未经审查比较 |
| required_metadata | 权利限定；Q 批次；版本更新哈希；受益方；原生 R_s；供应包含；资产库存历史；义务区间；情景版本 |
| required_quality_disclosure | 空白 UUID 支持字段；供应全影响缺口；SCI 仅温室气体适用；模型未来义务；未分剩余；待处理；不确定性 |
| update_trigger | 权利版本义务改变；新增受益方；供应路线容量修订；实际替换处理情景；身份解决 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| unsd-cpc3-73311 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, pp.402–403. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 仅支持官方733父类与73311叶类范围排除；不规定 LCA 公式、生产负荷或授权分配。 |
| gsf-sci-1-1 | standard | Green Software Foundation, Software Carbon Intensity Specification 1.1.0, https://sci.greensoftware.foundation/ | 软件运营温室气体、预留能源、支持系统、硬件时间资源份额及兼容功能单位；不是许可范围或全影响方法权威；不采用其示例和未读链接标准。 |
