---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.licensing-services-for-the-right-to-use-trademarks-and-franchises
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 商标使用及特许经营权许可服务

## 1. 范围与适用性

本类别覆盖跨供应方品牌的商标使用及其他非生产资产有关特许经营许可。区分单独商标授权；产品分销、制造加工及商业模式加盟；单店、多店、总特许分许可及区域安排。这些是功能层次，不表示环境等同。示例卡片不缩小完整UN叶类。品牌是实例，不是类别边界。

分开权利授予、其实际合同运营支持与加盟商零售住宿制造产出。后者不自动计入许可清单；实际专用试点、培训材料及要求的质量活动须有因果责任及共享输出决策。无形权利不构成零负荷起点。排除随产品提供的有限终端许可、单独供应商品、法律起草认证（82130）及权利管理服务（85999；电影艺术权利管理96140/96290）。整个加盟网络所有权不是单位。

WIPO2019加盟及2015许可文本仅提供历史商业功能背景。不据此确立现行地区法律、LCA因子、通用期限、培训强度、商业成功或物理分配公式。本文件台账设计为须经前景证据和审查的作者候选方法；GHG标准支持一般单位分配原则，不是商标特定或全影响认证。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.licensing-services-for-the-right-to-use-trademarks-and-franchises |
| classification_refs | CPC 3.0 73340 |
| covered_products | 商标使用及特许经营权；覆盖上述全部功能层次及合同匹配支持 |
| excluded_products | 终端许可；独立商品产出；法律及权利管理服务；无依据的全网足迹 |
| representative_product | 指定商标模式、地域场址组合和期限的一次合格授权交付 |
| production_route | 原版模式形成 → 授权交付 → 合同支持 → 归属闭合 |
| market_state | 按指定质量及持续义务交付的有文件商业权利 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 使用指定商标或经营指定特许模式的许可 |
| How much | 一次合格授权交付；声明批次内Q次可比实际交付 |
| How well | 已验收对象版本、许可活动、场址地域、容量质量及完整捆绑义务 |
| How long or cycle | 实际合同起止及续约终止条件；未来义务登记覆盖截止后全部真实义务 |
| reference_flow_link | grant_out |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 合格商标使用或特许经营授权 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 权利对象版本；商标模式；许可活动；加盟模型权利层级；地域场址容量；独占性；起止；验收质量；捆绑排除义务；受益批次Q；原版更新批次；供应范围；库存资产历史；未来义务区间状态；闭合情景截止 |

实际数据集元数据须声明限定信息。数量支持不解决空白服务流身份。Q计已交付权利，包括后来被撤销的历史已交付权利；失败尝试仍为成本受益方但不增加Q。有未来支持的授权是带明确模型待定生命周期尾部的已交付授权，不表示生命周期服务已全部完成。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | Rule |
| --- | --- | --- | --- | --- |
| measure_reference | grant_out | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 参考数量为一次合格交付；各卡最终量以1件为基准，使用同一可比批次Q>0。不得替代为小时、使用费货币、门店销售或顾客访问。 |
| measure_energy | 电力流卡 | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 所属协议在归属归一化前把原始kWh×3.6换为MJ；已核能量组参考MJ，kWh因子3.6。 |
| measure_native | 库存／供应方／资产 | 原生声明属性；未解决支持保持空白 | kg；Item(s)；completed-manual；passenger-km；compute-hour，分别计量 | 保留原生单位、实测干湿密度质量分数、供应R及无量纲调用。不得假设单台质量、通用寿命或由计数推服务身份。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 指定原版模式批次，结转历史已记及未记负荷；分别定位当期支持及历史义务 |
| starting_condition_role | 可追溯边界，绝非无形资产零负荷假设 |
| product_classification_scope | 完整UN73340叶类及父733排除项 |
| recursive_input_rule | 只固定一次兼容上游权利手册数据集及其原版履约范围；防止循环自包含并披露缺失尾部 |
| upstream_dataset_requirement | 原生参考R、技术地域时期、功能质量、阶段覆盖及环境向量单位；无支持全影响尾部保留缺口 |
| disclosure | 批次义务路由、全部受益方、历史剩余、未来义务、库存去向Q、直接及供应覆盖、未解身份 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_scope | all | 纳入原版形成及模式验证、授权与全部合同履约、自有支持资产、物资及归属闭合。分开构成商品、加盟商生产、投资与权利管理或法律服务。UN范围不把全部被许可人活动归予许可方。 | unsd-cpc3-73340; wipo-franchise-2019 |
| boundary_route | 每项来源交易 | 在受益方分配前，把每个唯一交易或转移ID归至原版更新批次、实际当期履约义务、以前批次结算或有证据的范围外。真正多用途交易按总和为1的守恒权重拆分；原版转移与直接记账不能同时计入。 | ghg-product-2011 |
| boundary_future | 权利许可队列 | 盘点全部真实合同未来义务：持续培训、质量访问、手册模式更新、纠正支持、续约特定行为、撤回终止及适用实体清理。记录到期区间、责任方、相关旧Q、原生量、不确定性及情景版本。未知义务保持待定；通用寿命摊销及日历截止均不得消除它们。 | wipo-franchise-2019; wipo-licensing-2015 |
| boundary_fate | 废物与耐久资产终结 | 分开产生、储存、发运、接收及实际阶段完成。待定或模型下游路线为明确缺口情景。实际量替换匹配情景或只记一次版本差量，禁止整量叠加重记。当期运营处理不会自动获得设备寿命份额；先前储存废物保留原始责任及Q。 | ghg-product-2011 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| original | 商标及模式原版和修订创作 | required | 识别每个原版、试点及更新批次，包括失败开发；购入原版数据只能替代相匹配的直接范围。 | 原版负荷池 | 原生原版批次；分配贡献换算为每参考流 |
| grant | 合格权利交付 | required | 指定合同下实际商标使用或特许经营授权。 | 参考输出及直接履约 | 一次合格授权交付 |
| support | 合同培训、质量及持续支持 | conditional | 全部实际合同支持、更新、访问、补救和终止义务；区分实际与未来义务。 | 履约负荷池 | 归属权利批次的原生义务记录 |
| asset | 自有可复用设备及组件历史 | conditional | 设备自有或为已纳入活动预留；排除供应方已含设备。 | 设备阶段台账 | 原生件数及独立观察阶段容量 |
| paper | 已核实印刷纸再制浆 | conditional | 实际未涂布办公纸由有证据的再制浆运营方接收；仅储存或发运不算完成。 | 产生批次结算 | 实际完成处理纸张kg；保留原始Q |
| battery | 已核实NMC电池机械预处理及硫酸浸出 | conditional | 仅限实际镍锰钴酸锂电芯组成及运营方特定硫酸浸出路线；其他组成或路线须另列卡片。 | 产生批次结算 | 各阶段实际处理电芯kg；保留原始Q |

卡片是路线特定候选交换，不是完整配方。未知存在不等于缺席：应用路线前，实际各燃料、水等级、材料、试剂、制冷剂、外壳、分离金属、废水及物种排放均须逐项增加。无UUID显示为具体候选；身份缺口不允许集合流。卡片来源只支持功能边界背景，没有来源提供化学配方或量。所属前景协议确立发生、数量及路线组成。同一范围采用直接阶段或匹配供应服务之一。

### 过程：商标及模式原版和修订创作（`original`）

#### 输入

##### 产品流

###### 交流电（`original_power`）

用于实际设计、试点、失败试验及手册准备。加盟商生产试点仅按与许可模式开发的因果归属纳入；零售产出仍为另行识别的受益方。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：实测原版、试点及更新kWh × 3.6；按批次路由后分配并除以Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_original`
- 来源：`wipo-franchise-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_original_power)
  - 上限：max(H_original_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 original_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 未涂布办公纸（`original_paper`）

仅限实体操作手册草稿或试点记录；不设默认印刷强度。 各批次原始制造向量、先前已记部分及剩余向量须独立于实体库存保留。不预设跨批次均质；继承的逐物种上游清单只向接收原版或义务附加一次，不再展开库存转移卡。

- 选定流：未涂布办公纸
- 流属性/单位：质量 / kg
- 数量规则：本卡原生kg计的实测实体发放加不可逆损失，归属后除以Q。这是前景库存转移量，不是新制造订单。按第8节库存批次规则只直接释放兼容批次结转未记制造向量；不得将实体提领通过完整制造供应数据展开。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_original`
- 来源：`wipo-franchise-2019`

###### 硬质聚氯乙烯标牌板材（`pilot_pvc`）

仅限物料单核实硬质PVC的示范标牌；不是通用加盟投入。实际涂层、油墨或其他试点材料须逐项增加原子卡片。 各批次原始制造向量、先前已记部分及剩余向量须独立于实体库存保留。不预设跨批次均质；继承的逐物种上游清单只向接收原版或义务附加一次，不再展开库存转移卡。

- 选定流：硬质聚氯乙烯标牌板材
- 流属性/单位：质量 / kg
- 数量规则：本卡原生kg计的实测实体发放加不可逆损失，归属后除以Q。这是前景库存转移量，不是新制造订单。按第8节库存批次规则只直接释放兼容批次结转未记制造向量；不得将实体提领通过完整制造供应数据展开。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_original`
- 来源：`ghg-product-2011`

###### 特许经营操作手册开发服务（`acquired_format`）

仅限指定外包手册开发。实体验收副本或包数与制造当量归属分开采集。每个手册修订有自己的原生及向量历史，容量为有证据的该版本已验收受益单位，绝非计算机小时。只有兼容清单证据允许原生和向量采用共同阶段份额；不得由标量影响比反推原生历史。

- 选定流：特许经营操作手册开发服务
- 流属性/单位：待核实属性 / completed-manual
- 数量规则：从手册自有N0/N_posted/N_remaining历史取得原生归属制造当量ΔN_manual；卡片最终量为ΔN_manual/Q completed-manual。供应调用另为无量纲ΔN_manual/R_manual。兼容固定供应仅展开一次，或改用匹配结转剩余批次向量，绝不二者并用。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_original`
- 来源：`wipo-franchise-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_acquired_format)
  - 上限：max(H_acquired_format)
  - 单位：completed-manual
  - 基准：每参考流，按 qa_matched_records 独立核对 acquired_format
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：合格权利交付（`grant`）

#### 输入

##### 产品流

###### 交流电（`grant_power`）

实际核查、授权及文件交付运营；权利价值不是能源量。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：实测权利签发交付kWh × 3.6；直接或共享义务路由后除以Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_grant`
- 来源：`wipo-licensing-2015`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_grant_power)
  - 上限：max(H_grant_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 grant_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 未涂布办公纸（`grant_paper`）

仅限实体交付。交付已有副本只转移一次其剩余隐含向量；再阅读不得重记造纸。 各批次原始制造向量、先前已记部分及剩余向量须独立于实体库存保留。不预设跨批次均质；继承的逐物种上游清单只向接收原版或义务附加一次，不再展开库存转移卡。

- 选定流：未涂布办公纸
- 流属性/单位：质量 / kg
- 数量规则：本卡原生kg计的实测实体发放加不可逆损失，归属后除以Q。这是前景库存转移量，不是新制造订单。按第8节库存批次规则只直接释放兼容批次结转未记制造向量；不得将实体提领通过完整制造供应数据展开。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_grant`
- 来源：`wipo-franchise-2019`

###### 黑色静电成像碳粉（`grant_toner`）

仅限实际激光打印；须核实碳粉身份及实测组成，跨越边界的墨盒外壳另列。 各批次原始制造向量、先前已记部分及剩余向量须独立于实体库存保留。不预设跨批次均质；继承的逐物种上游清单只向接收原版或义务附加一次，不再展开库存转移卡。

- 选定流：黑色静电成像碳粉
- 流属性/单位：质量 / kg
- 数量规则：本卡原生kg计的实测实体发放加不可逆损失，归属后除以Q。这是前景库存转移量，不是新制造订单。按第8节库存批次规则只直接释放兼容批次结转未记制造向量；不得将实体提领通过完整制造供应数据展开。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_grant`
- 来源：`ghg-product-2011`

#### 输出

##### 产品流

###### 合格商标使用或特许经营授权（`grant_out`）

参考输出；确切权利、经营模式、场址地域、期限、质量及捆绑义务须符合限定信息。

- 选定流：合格商标使用或特许经营授权
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_grant`
- 来源：`unsd-cpc3-73340`

##### 废物流

###### 废弃未涂布印刷办公纸（`grant_waste_paper`）

印刷或失效产生的输出；保留产生日期、储存、发运、接收及完成量与原始Q。

- 选定流：废弃未涂布印刷办公纸
- 流属性/单位：质量 / kg
- 数量规则：按批次及废物批号实测产生质量；A/Q；不得假定产生即处理。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_grant`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_grant_waste_paper)
  - 上限：max(H_grant_waste_paper)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 grant_waste_paper
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：合同培训、质量及持续支持（`support`）

#### 输入

##### 产品流

###### 交流电（`support_power`）

仅限已纳入支持义务；采集实际课堂或在线支持电表及相关支持系统。未来义务估计为情景量，不是历史用电。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：实际培训、质量或更新kWh × 3.6，义务路由及资源分配后除以Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_support`
- 来源：`wipo-franchise-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_support_power)
  - 上限：max(H_support_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 support_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 城际电力铁路旅客运输（`rail_visit`）

仅限采用该交通方式的质量或培训访问；不得加计匹配供应服务已含牵引用电。其他方式须分卡。

- 选定流：城际电力铁路旅客运输
- 流属性/单位：待核实属性 / passenger-km
- 数量规则：实际已纳入访问旅客公里H；供应调用H/R_rail，分配后除以Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_support`
- 来源：`wipo-franchise-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_rail_visit)
  - 上限：max(H_rail_visit)
  - 单位：passenger-km
  - 基准：每参考流，按 qa_matched_records 独立核对 rail_visit
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 远程培训视频托管服务（`cloud_support`）

仅限指定供应方、资源、区域、可用性及边界。不得将观看者当许可输出或遗漏预留空闲资源。

- 选定流：远程培训视频托管服务
- 流属性/单位：待核实属性 / compute-hour
- 数量规则：实测兼容预留计算小时H；无量纲H/R_cloud后按义务归属并除以Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_support`
- 来源：`wipo-franchise-2019`

### 过程：自有可复用设备及组件历史（`asset`）

#### 输入

##### 产品流

###### 笔记本计算机（`computer_asset`）

仅限序列化设备。实体在场件数独立于N0、先前已记原生制造当量N_posted、期初N_remaining、各受益方实际ΔN及期末退役原生当量采集，并保留对应逐交换向量历史。不得借用CO2e比例定义原生历史。不虚构单台kg或寿命。

- 选定流：笔记本计算机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：从N_remaining及实测阶段使用取得以Item(s)计的原生归属计算机制造当量ΔN_computer；卡片量为ΔN_computer/Q。此后才对固定供应范围构成无量纲ΔN_computer/R_computer。N0/R不是Item(s)交换。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`
- 来源：`ghg-product-2011`

###### 镍锰钴酸锂笔记本电池（`battery_asset`）

仅限已核实NMC替换电池。采集自有实体序列、原生制造当量历史及各兼容向量历史。不得借计算机容量或由任意标量向量份额推原生量。供应制造与原装电池范围不得重叠。

- 选定流：镍锰钴酸锂笔记本电池
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：按独立电池N0、原生记账剩余及实测放电kWh服务容量历史取得以Item(s)计ΔN_battery制造当量；最终ΔN_battery/Q。另列无量纲供应调用ΔN_battery/R_battery。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_battery_asset)
  - 上限：max(H_battery_asset)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 battery_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 废弃镍锰钴酸锂电芯（`nmc_waste`）

采用NMC路线前分离电池外壳及其他组成。已退役但储存的电芯属待处理，不是已回收。

- 选定流：废弃镍锰钴酸锂电芯
- 流属性/单位：质量 / kg
- 数量规则：实际称量电芯kg，匹配实际闭合事件阶段及历史产生责任；除以原始Q。L0为义务原生kg，不是寿命容量；各阶段完成历史分开。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_nmc_waste)
  - 上限：max(H_nmc_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 nmc_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：已核实印刷纸再制浆（`paper`）

#### 输入

##### 产品流

###### 交流电（`paper_power`）

仅限直接路线；完整服务供应数据集须替代其已含电力及水。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：实际完成再制浆阶段电表kWh × 3.6；归属量/历史Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_paper`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_paper_power)
  - 上限：max(H_paper_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 paper_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 纸张再制浆用淡水（`paper_water`）

按有证据等级地理记录实际总新水供应。内部循环不产生重复边界输入。分别记录未用退水、接触后废水、留存及蒸发水；净耗水是单列水衡算指标，不是购入供应量。

- 选定流：纸张再制浆用淡水
- 流属性/单位：质量 / kg
- 数量规则：记录条件下外部总供应新补水体积×实测密度；归属kg/历史Q。不得以实体退水或排水抵减供应负担。只有有文件且匹配供应边界的冲销方可修正该输入。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_paper`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_paper_water)
  - 上限：max(H_paper_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 paper_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

###### 废弃未涂布印刷办公纸（`paper_in`）

仅限已核实再制浆进料；不得将此关联转移与产生输出相加为两次购买。

- 选定流：废弃未涂布印刷办公纸
- 流属性/单位：质量 / kg
- 数量规则：实际接收质量须匹配grant_waste_paper；指定唯一转移ID及历史Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_paper`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_paper_in)
  - 上限：max(H_paper_in)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 paper_in
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 产品流

###### 回收纤维素纸浆（`pulp_out`）

不设默认得率或避免原生纸信用；记录实际受益方及分配或废物状态。

- 选定流：回收纤维素纸浆
- 流属性/单位：质量 / kg
- 数量规则：实测验收干纸浆质量及实测含水率换算；应用共产品决策后/历史Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_paper`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_pulp_out)
  - 上限：max(H_pulp_out)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 pulp_out
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 纸张再制浆供应的未用退还淡水（`paper_return`）

仅限有接收方等级证据、实际跨边界退回且未用未变质的水；与废水及内部循环分开。

- 选定流：纸张再制浆供应的未用退还淡水
- 流属性/单位：质量 / kg
- 数量规则：实测未用实体退还kg/历史Q；单独输出，不自动给予供应制造信用。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_paper`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_paper_return)
  - 上限：max(H_paper_return)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 paper_return
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

###### 未涂布办公纸再制浆脱墨污泥（`paper_sludge`）

仅限运营方证实的脱墨阶段；水衡算及污染物须实际分析。不推断默认最终处置。

- 选定流：未涂布办公纸再制浆脱墨污泥
- 流属性/单位：质量 / kg
- 数量规则：实际湿质量及实测干物比例；保留后续处理缺口及历史Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_paper`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_paper_sludge)
  - 上限：max(H_paper_sludge)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 paper_sludge
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 未涂布办公纸再制浆废水（`paper_wastewater`）

仅限实际排出或发运的接触后废水；水组分衡算与总湿质量分开记录。排水不得抵减总供水输入。

- 选定流：未涂布办公纸再制浆废水
- 流属性/单位：质量 / kg
- 数量规则：按阶段实测废水质量组成/历史Q；保留下游完成及责任记录。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_paper`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_paper_wastewater)
  - 上限：max(H_paper_wastewater)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 paper_wastewater
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：已核实NMC电池机械预处理及硫酸浸出（`battery`）

#### 输入

##### 产品流

###### 交流电（`battery_power`）

仅限运营方特定实际路线；将放电、拆解、破碎、浸出及进一步回收识别为不同完成阶段。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：实测预处理及硫酸浸出阶段kWh × 3.6；兼容完成批次份额/历史Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_battery`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_battery_power)
  - 上限：max(H_battery_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 battery_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 硫酸水溶液（`sulfuric_acid`）

仅限运营方证明采用该水溶液的硫酸浸出。记录浓度、供应参考基准及载水配制运输包含范围。载水属于交付实体溶液，不能假定为另购去离子水。未知供应覆盖保持缺口。

- 选定流：硫酸水溶液
- 流属性/单位：质量 / kg
- 数量规则：原生交付酸溶液质量A_solution kg，实测质量分数w；卡片量A_solution/Q。优先匹配同浓度溶液kg计R_solution。纯酸当量A_solution×w仅为第8节供应边界规则下的另列供应换算，不是本卡实体kg。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_battery`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_sulfuric_acid)
  - 上限：max(H_sulfuric_acid)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 sulfuric_acid
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 去离子水（`battery_water`）

仅限洗涤浸出实际独立供应去离子水。若纯酸供应表示需要额外载水或配制用水，须证明等级及不重叠并使用另列匹配卡；否则明确记录缺口，不得把未知载水改称去离子水。

- 选定流：去离子水
- 流属性/单位：质量 / kg
- 数量规则：仅计在酸供应方已含范围之外、单独实测且核实等级的去离子水购买；归属kg/历史Q。酸载水留于实体溶液衡算，不加入本产品卡。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_battery`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_battery_water)
  - 上限：max(H_battery_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 battery_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

###### 废弃镍锰钴酸锂电芯（`nmc_in`）

须有危险品接收及获授权运营方路线证据；接收不证明回收。

- 选定流：废弃镍锰钴酸锂电芯
- 流属性/单位：质量 / kg
- 数量规则：按转移ID、组成及历史Q匹配接收进料；只有实际阶段完成计入实际数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_battery`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_nmc_in)
  - 上限：max(H_nmc_in)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 nmc_in
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 产品流

###### 镍锰钴硫酸盐浸出液（`nmc_liquor`）

仅限实际验收中间溶液；不主张最终金属回收。若被拒收，则作为另行分类且存在处理缺口的废物，不得当作可售共产品。

- 选定流：镍锰钴硫酸盐浸出液
- 流属性/单位：质量 / kg
- 数量规则：实际溶液质量及实测溶解金属、硫酸根及水含量；/历史Q；区分产品验收与废物。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_battery`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_nmc_liquor)
  - 上限：max(H_nmc_liquor)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 nmc_liquor
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

###### NMC电池硫酸浸出滤饼（`nmc_residue`）

指定运营批次废物，不是通用残渣选择项；组成及接收路线决定下一处理。

- 选定流：NMC电池硫酸浸出滤饼
- 流属性/单位：质量 / kg
- 数量规则：称量实际湿滤饼、实测含水率及成分；/历史Q，保留下游责任。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_battery`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_nmc_residue)
  - 上限：max(H_nmc_residue)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 nmc_residue
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocation_hierarchy | 共享池 | 先细分因果不同活动或有依据地重定义范围；剩余共享池按有证据的资源容量使用向所有受益方分配，包括直营场所、其他产品、失败或撤销授权及预留空闲使用。使用费和品牌估值不是物理驱动。物理关系不成立时须论证其他关系及敏感性；无默认均分。 | ghg-product-2011 |
| allocation_original | 每个原版／组件批次 | 每个原版手册更新清单批次保留卡片原生单位N0、先前已记制造当量N_posted、N_remaining=N0−N_posted，以及独立V0、V_posted、V_remaining向量。原生历史必须来自兼容原始清单记账证据，不能由标量影响比例推导。以独立论证剩余受益容量C和实际使用c_j，在范围历史兼容已证明时才用ΔN_j=N_remaining×c_j/C及ΔV_j=V_remaining×c_j/C。最终卡片为原生ΔN_j/Q；此后无量纲供应调用才是ΔN_j/R_s。实体所有权副本属另一台账。保留全部实际受益、失败空闲努力、未来预留及修订；明确退役原生当量和向量剩余。手册培训介质采用自有版本受益容量证据，绝不用机器小时。 | ghg-product-2011 |
| allocation_asset | 按序列号识别的设备／组件及终结事件 | 每台序列化计算机组件用上述原生及向量历史方法，具有自有实测容量、供应范围及已记剩余历史；实体在场件数不是制造当量剩余。本方法不对闭合采用寿命容量摊销。每项真实义务事件以电芯原生kg记录L0、匹配R_close、先前实际完成原生向量历史、事件剩余范围、实际情景状态及历史产生受益方Q。终端完成须立即将全部实际原生向量剩余归至有证据历史受益或披露剩余责任，未来资产容量剩余为零。部分阶段保留具体识别的真正未来事件。情景以替换或唯一版本差量修正；原始Q保持。 | ghg-product-2011 |
| allocation_stock | 耗材与可复用库存 | 每个独立批次把实体期初接收发放退还损失期末与原始制造清单向量V0、先前已记H及结转未记向量分开。本PCR采用结转上游清单向量直接释放路径：original_paper、pilot_pvc、grant_paper及grant_toner的实体库存转移量不得再附完整制造供应展开。新制造仅在原始取得接收边界表示一次。按有证据批内组成及提领损失子批次标记负荷处理；无证据不得跨批均摊。消耗及不可逆未用损失只释放结转未记负荷，期末库存保留剩余向量。实体kg/Q是可观察转移，不是上游订单。 | ghg-product-2011 |
| allocation_coproduct | 纸浆／浸出液及试点产出 | 分配前记录原生输出、质量、验收和全部受益方。有价值试点输出、回收纸浆或验收中间浸出液须有共同过程决策；废物保持废物。披露回收方法及敏感性；不自动给予避免生产信用，不把中间浸出液当已回收金属。 | ghg-product-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_original | original | original_power; original_paper; pilot_pvc; acquired_format | vintage_and_trial_ledger | transaction_id；vintage_id；目标；失败试验；原始kWh；纸kg；PVC kg；N0_manual；R_manual；供应范围；试点输出；路由权重；独立容量；H；剩余向量；清单批号；completed-manual计原生N0/N_posted/N_opening_remaining/phase_delta/N_closing/N_retired；逐交换V0/V_posted/V_remaining；兼容历史证据；手册版本受益容量；库存批次实体历史；库存原始制造清单向量；库存先前已记；结转未记；批内组成；禁止重展开标记 | 追溯设计试点电表、称量库存、签收手册及供应参考。先识别直接或原版路由；本协议把原始kWh×3.6换为MJ。核对实际试点输出及凭证，包括失败努力。 分开实体手册副本与已记剩余原生制造当量；独立记录每实际阶段原生量与向量。手册容量为有文件的版本特定验收受益单位，不是设备小时。原版纸及PVC按批次历史直接释放结转向量，实体发放损失不再制造展开。 | kWh→MJ；纸及PVC kg；completed-manual；供应调用无量纲；组件自有受益容量单位 | 每事件批次；批次截止核对 | 完整原版历史及完整合同义务区间，含实际情景日期 | 选定层次内全部责任场址供应方及受益方 | 每参考流 | 签署合同凭证、电表称量分析校准、原生供应参考、阶段证明、历史剩余及未解释缺口 |
| cp_grant | grant | grant_power; grant_paper; grant_toner; grant_out; grant_waste_paper | rights_acceptance_and_stock | grant_id；权利对象；合同版本；地域；场址；期限；质量；验收；状态；Q；实际kWh；纸kg；碳粉kg；期初；接收；损失；期末；废物批号；到期义务；纸碳粉独立批号；批次原始N/R及制造清单向量；先前已记向量；期初未记向量；发放损失子批标记；期末未记向量；兼容及禁止重展开证据 | 核对已执行授权、交付验收与撤销失败尝试；Q只计兼容实际合格交付。分别称量纸及碳粉库存；计量签发，本协议kWh×3.6换MJ；保留未来义务登记和废物原始Q。 实体kg与批次结转上游向量分为独立台账；实体转移卡不得附完整制造。只有新接收取得才可匹配增加一次未记制造。不得合并历史组成不同批次。 | 授权Item(s)；各纸碳粉废物kg；kWh→MJ；日期区间 | 每事件批次；批次截止核对 | 完整原版历史及完整合同义务区间，含实际情景日期 | 选定层次内全部责任场址供应方及受益方 | 每参考流 | 签署合同凭证、电表称量分析校准、原生供应参考、阶段证明、历史剩余及未解释缺口 |
| cp_support | support | support_power; rail_visit; cloud_support | duty_event_and_supplier | duty_id；原授权及Q；到期区间；履行时间；阶段；未来原生量；情景版本；原始kWh；旅客公里；计算小时；R_rail；R_cloud；份额；空闲资源 | 读取实际合同及全部修订、支持记录、出席、车票、托管资源电表及发票。区分创作新原版更新与当期支持。本协议直接kWh×3.6换MJ；原生旅客公里和计算小时与A/R供应调用分开。未来义务须有完整到期区间及待定情景状态。 | kWh→MJ；passenger-km；compute-hour；R为相同原生单位；调用无量纲 | 每事件批次；批次截止核对 | 完整原版历史及完整合同义务区间，含实际情景日期 | 选定层次内全部责任场址供应方及受益方 | 每参考流 | 签署合同凭证、电表称量分析校准、原生供应参考、阶段证明、历史剩余及未解释缺口 |
| cp_asset | asset | computer_asset; battery_asset; nmc_waste | serialized_asset_and_closure | 序列；实体在场件数；组件清单批号；Item(s)计原生N0/先前已记N/期初剩余N/阶段ΔN/期末N/退役N；供应R件；逐交换V0/先前已记V/剩余V/阶段ΔV；原始清单兼容；自有处理器小时或电池放电kWh；已用预留失败空闲受益方；前瞻修订；剩余责任；闭合事件ID阶段；电芯kg计L0；电芯kg计R_close；先前实际完成原生及向量；剩余事件原生量；实际情景；终端部分；各受益方历史实测电池放电kWh；原始Q | 核查序列购置及原始清单记账；实体件数与原生制造当量历史分开计量。分别记录兼容原生及向量N0/H/剩余/阶段/退役，绝不由标量CO2e推原生H。计算机处理器小时与各替换电池实测放电kWh容量历史独立。闭合为电芯kg计实际情景事件账，不是寿命摊销：计量自有范围完成历史，并用实际电池特定放电kWh追溯产生受益方（包括失败空闲试验放电和另有证据剩余责任），绝不借计算机容量。终端完成立即将全部原生向量剩余结算至保留历史Q；部分处理保留具名未来事件缺口。 | 实体及制造当量Item(s)，分开；独立处理器小时或电池放电kWh；闭合电芯kg及无量纲kg/R_close调用 | 每事件批次；批次截止核对 | 完整原版历史及完整合同义务区间，含实际情景日期 | 选定层次内全部责任场址供应方及受益方 | 每参考流 | 签署合同凭证、电表称量分析校准、原生供应参考、阶段证明、历史剩余及未解释缺口 |
| cp_paper | paper | paper_in; paper_power; paper_water; pulp_out; paper_sludge; paper_return; paper_wastewater | repulping_stage_and_mass_balance | transfer_id；产生批次Q；储存；发运；接收；完成；纸kg；电表kWh；补水；密度；干纸浆；含水率；湿污泥；污染物；下游缺口；供应范围；外部总供应kg；未用退还kg；接触后废水总量及水组分kg；留存水kg；蒸发水kg；内部循环kg；独立净耗水；供水R；匹配供应退还冲销边界证据 | 核实纸等级、运营方验收及实际再制浆脱墨完成记录。称量各干湿流并计量水衡算；本协议原始kWh×3.6换MJ。记录含水率密度基准；全部出口及未知项须有分析解释。匹配原始Q及转移ID；保留污泥废水后续缺口；需要时补实际物种卡片。 总新水供应计量不得扣退水排水。实体水组分衡算与湿流总质量分别核对；内部循环抵消。只有匹配文件供应边界冲销方可修正供水。保留余下废水处理缺口。 | 进料水纸浆污泥kg，声明干湿基准；kWh→MJ；日期 | 每事件批次；批次截止核对 | 完整原版历史及完整合同义务区间，含实际情景日期 | 选定层次内全部责任场址供应方及受益方 | 每参考流 | 签署合同凭证、电表称量分析校准、原生供应参考、阶段证明、历史剩余及未解释缺口 |
| cp_battery | battery | nmc_in; battery_power; sulfuric_acid; battery_water; nmc_residue; nmc_liquor | NMC_operator_stage_and_assay | transfer_id；组成分析；原始Q；授权路线；阶段日期及完成；电芯kg；酸溶液kg；酸分数；新补水kg；原始kWh；滤饼干湿kg；浸出液kg；Ni/Mn/Co及硫酸根分析；外壳金属电解液出口；待定去向；溶液原生kg；实测酸分数；供应R溶液或纯酸当量及单位；参考浓度；载水实体kg及等级；供应载水配制运输范围；独立DI购买kg等级；非重叠证据；纯酸当量换算；未解载水供应缺口；闭合事件原生记账历史及终端状态 | 取得运营方特定组成监管链及阶段完成；称量实体电芯、交付酸溶液、独立购买DI水、浸出液和残渣。酸卡量保持溶液kg；A_solution×w纯酸和A_solution×(1−w)载水仅记为组分表示衡算。优先同浓度溶液kg参考R；纯酸当量R须证明交付溶液载水配制运输覆盖或有证据另列供应，否则为缺口。绝不只凭代数把载水加入DI购买。直接kWh×3.6换MJ。闭合全部实际质量水元素出口，增加原子试剂物种卡。分开先前实际原生事件记账、终端完成与真实待定阶段；仅浸出不算终端回收。 | 每个具体流kg；实测质量分数；kWh→MJ；实际阶段日期 | 每事件批次；批次截止核对 | 完整原版历史及完整合同义务区间，含实际情景日期 | 选定层次内全部责任场址供应方及受益方 | 每参考流 | 签署合同凭证、电表称量分析校准、原生供应参考、阶段证明、历史剩余及未解释缺口 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_route | 来源事件 | 按守恒t_iv和t_id把原生交易x_i路由至原版v或义务d，再作受益方分配；路由权重含明确范围外项总和=1。转移ID不得重复。 | 原生量、单位、交易ID及范围证据 | 互斥原生池 | ghg-product-2011 |
| calc_phase | 原版／手册／资产制造清单；不采用终结事件全寿命摊销 | 每个兼容制造清单行阶段开始N_rem=N0−N_posted、V_rem=V0−V_posted。按有证据共同范围历史及阶段权重f_j=c_j/C_rem，实际ΔN_j=N_rem×f_j为卡片原生单位，ΔV_j=V_rem×f_j。分别闭合N0=N_posted_new+N_rem_new及V0=V_posted_new+V_rem_new。卡片量=ΔN_j/Q；无量纲调用=ΔN_j/R_s。可选结转向量表示替代而不得叠加同范围供应展开。修订保持两种历史不变；终端退役把全部原生当量及向量剩余记入披露责任受益方。原生历史来自测量记录，不得由任意CO2e份额推导。 | 卡片原生单位N0、N_posted、N_opening_remaining；逐交换V0/V_posted/V_remaining；c_j；C_remaining；固定R_s；Q；原始批次兼容证据 | 守恒原生当量及向量台账 | ghg-product-2011 |
| calc_normalize | 全部流卡 | 区分实体原生A_i与制造当量ΔN_i。先路由分配；最终卡片量为每1件的原生归属A_i/Q或ΔN_i/Q。供应展开的非库存制造用无量纲q_s=ΔN_i/R_s且只展开一次。库存转移卡改为记录实体发放损失A_i/Q，直接仅释放标记批次未记向量/Q，不再完整制造展开。直接电力A_MJ=3.6×kWh；溶液及水采用calc_supply。已按Q的向量不得再除一次。grant_out=1 Item(s)。 | 原生量、换算证据、路由份额、可比Q及R_s | 一次归一化清单及分离展开向量 | ghg-product-2011 |
| calc_stock | 纸／墨粉／PVC | 实体批次衡算：期初+接收=消耗+不可逆损失+期末+外部退还，内部移动抵消。独立地V0=历史已记+新释放+期末结转+外部转移剩余。对实体识别的均质子批次，消耗损失单位释放其标记未记上游清单向量，保留余量。任何批内比例方程须有匹配原始已记剩余证据。不得重放先前制造H。实体提领不调用供应A/R；供应R仅用于追溯原始取得或另有证据的新接收。 | 独立批号；实体期初接收发放损失期末；原始制造清单向量；历史已记H；标记期初期末未记向量；批内组成；取得R；禁止重展开标记 | 制造负荷单次释放 | ghg-product-2011 |
| calc_fate | 每个废物批次与义务 | 逐阶段事件保留原生范围L0、先前实际完成范围及向量、剩余范围、供应R_close和历史产生受益方Q。不得把资产剩余寿命容量用于闭合。产生+期初储存=完成+期末储存+已发未完成+其他核实去向；接收不是完成。终端完成要求实际原生向量无未分配剩余，将残余归于有证据历史责任。部分阶段独立列出真实待定未来阶段。实际替换匹配情景或只记一次事件版本差量。各排放物种须有自有实测经验证模型及原子卡；不复制CO2公式。 | 事件阶段ID；L0原生范围；先前实际完成原生向量历史；R_close；终端部分状态；历史实测电池放电kWh责任；原始Q；待定未来阶段列表；情景版本 | 实际情景待定核对 | ghg-product-2011 |
| calc_supply | 纸、水和酸溶液供应 | 总供水A_gross为清单输入；退还、排出、留存、蒸发及循环量分别实测衡算。净耗水不是A_gross。供应退还修正须有匹配实际供应参考边界的文件冲销，不能只有实体退水。酸卡采用实测质量分数w的交付溶液kg A_sol，优先同浓度溶液参考R_sol：q=A_sol/R_sol。若R_acid改用纯酸当量kg，只有证明预期交付溶液覆盖（载水等级配制运输或明确另列非重叠供应）才可用q=A_sol×w/R_acid。载水A_sol×(1−w)仍为实体组分，绝不自动成为DI购水。只有有证据独立DI购买进入battery_water；载水覆盖缺失为缺口。 | 总供应退还排出计量；浓度；供应原生R及载水包含范围 | 原生实体衡算及不重复供应调用 | ghg-product-2011 |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| dq_scope | all | 匹配完整功能层次；实际协议及原版支持责任。WIPO历史描述不是现行法律或环境证据。 | 合同、原版版本及限定来源角色 |
| dq_units | all | 计量原生量及兼容供应R；保留精确换算及向量单位。缺失流支持UUID须明确；仅GHG向量不能填补全影响缺口。 | 测量、供应参考及UUID直读对象 |
| dq_history | 原版／资产／终结／库存 | 完整独立组件历史、全部受益及失败空闲努力；不可改历史记账、前瞻修订及剩余退役。 | V0/H/剩余及容量核对 |
| dq_fate | 义务／废物 | 完整义务区间及实际待定情景状态；阶段完成及历史Q；未核对组成质量物种保持待审。 | 到期登记、监管链、分析及完成记录 |

### 合成守恒示例

下列数值均为合成的量纲与守恒检验，不是默认数据或因子。可比批次Q=4次合格授权，权利、期限及支持组合相同。

先来源路由再受益分配：来源交易S1实测50 kWh。有证据的0.6原版批次/0.4当期义务拆分得30+20=50 kWh（108+72=180 MJ）；各互斥分支只记一次。原版分支按目标授权0.5、直营场所0.3、失败空闲开发0.2受益，故目标15 kWh、直营9、失败空闲6合计30。当期义务仅属该批次：目标合计15+20=35 kWh=126 MJ，或31.5 MJ/授权；其他受益方54 MJ，总计126+54=180 MJ。供应数据R_s=5 kWh，目标批次需35/5=7次无量纲调用，或1.75次/授权。展开向量先乘7再只除4一次。采用供应电力数据须替代匹配直接分支，绝不二者相加。

复用计算机，原生与向量历史独立记录：N0=2 Item(s)，非单位供应R=每参考0.5 Item(s)，原始四次调用及向量120 kg CO2e（每参考30）。先前原生N_posted=0.4 Item(s)，对应V_posted=24；期初N_rem=1.6、V_rem=96。这两种历史来自匹配原始交换记录，不是CO2e比例。在场实体仍为2台。剩余C=80实测处理器小时，阶段实际目标20、其他10、失败空闲10、未来预留40。原生释放0.4+0.2+0.2=0.8件；向量24+12+12=48。新原生H1.2/剩余0.8，向量H72/剩余48。Q4下目标卡0.4/4=0.1件/授权；供应调用0.4/0.5=批次0.8次或0.2次/授权，向量24/4=6。未来40未记账。前瞻修订剩余C为60 h，下一实际目标15和其他15释放原生0.2+0.2=0.4及向量12+12=24，得原生H1.6/剩余0.4、向量H96/剩余24。提前退役将剩余原生0.4及向量24归至有证据剩余责任，闭合2=1.6+0.4及120=96+24；退役后无未来容量。原始供应调用闭合4=已记3.2+退役0.8。替换电池有独立原生历史及实测放电kWh容量，不得复制这些处理器小时。

手册原版：N0=2 completed-manual包，R_manual=每参考0.5包，原始四次调用及向量40；先前原生0.5/向量10已记，期初原生1.5/向量30。其独立剩余容量为6个有文件的兼容版本受益单位，不是机器小时。实际目标2/其他1/未来预留3释放原生0.5+0.25=0.75及向量10+5=15；原生H1.25/剩余0.75，向量H25/剩余15。目标Q4卡0.5/4=0.125包/授权；调用0.5/0.5=批次1次或0.25次/授权，向量10/4=2.5。前瞻剩余容量由3修订为5保持H；实际目标1/其他1释放原生0.15+0.15和向量3+3，得H_native1.55/剩余0.45及H_vector31/剩余9。将原生0.45/向量9退役至有证据剩余受益责任：2=1.55+0.45包；40=31+9；四次调用=已记3.1+退役0.9。

闭合事件账，不作寿命摊销：合成义务L0=10 kg电芯及非单位R_close=每参考2.5 kg，对应四次调用。本事件前历史实际完成为0 kg及0向量；先前整事件情景30 kg CO2e明确是情景，不是实际H。电池特定历史实测放电为目标2/其他4/失败空闲试验4 kWh，总10 kWh；这些有证据责任权重0.2/0.4/0.4不是计算机容量或假定通用规则。合成终端事件经核实完整下游路线完成全部10 kg（区别于不完整NMC浸出阶段），实际向量36。分配原生2+4+4=10 kg及向量7.2+14.4+14.4=36；原生供应调用0.8+1.6+1.6=4。目标旧Q4获得0.5 kg/授权、0.2调用/授权及1.8 kg CO2e/授权。先前情景分配6/12/12以实际7.2/14.4/14.4替换，或只记一次唯一差量1.2+2.4+2.4=6。终端原生实际已记10/剩余0，向量已记36/剩余0；不存在14.4未来容量剩余。此例不假定真正未来闭合事件。若仅机械浸出阶段完成，单列该阶段及原生范围，具名下游事件保持待定；不得称为本例终端事件。下文另列未来支持义务仍待定，不能承接闭合剩余。

库存批次A原始10 kg、非单位供应R=每参考2 kg，原始取得需五次调用，制造向量25 kg CO2e（每参考5）。实体期初仍10 kg，但原始批次记账独立证明历史制造H5及结转未记20。新批次B接收2 kg、同R增加一次取得调用及向量5，不与A的历史混合。全部消耗损失追至A：消耗6 kg释放结转向量12；不可逆未用损失1 kg释放2；A剩余3 kg携带6。未动B2 kg携带5。实体12=6+1+3+2 kg；未记25=12+2+6+5；全部制造30=历史5+新释放14+期末11。目标旧Q4有实体转移7/4=1.75 kg/授权，但直接继承制造向量14/4=3.5 kg CO2e/授权。提领时不得再调用7/2=3.5个完整制造参考（那会重放17.5而非有效14）。原始取得5次及新接收1次调用仅保留来源，不是当期消耗展开。期末两个批号及其不同结转向量持续保留。实际使用后产生7 kg废纸，其中3实际再制浆、2仍储存、2已发未完成（其中1已由运营方接收）；7=3+2+2，不是8。完成的3 kg测试批次加1 kg补水，产2 kg干纸浆、1.5 kg湿污泥及0.5 kg实测废水：3+1=2+1.5+0.5=4 kg；含水率组成仍须明确实测。真实记录须填实paper_wastewater卡并核实后续路线。实际完成3 kg处理向量9 kg CO2e以+3差量一次替换匹配情景6；待定4 kg仍有情景8，故合计实际9+情景8=17，而不是旧14+新9=23。原始产生Q=4保留每授权9/4=2.25实际和8/4=2情景；当期Q=10不能承接此结算。

总供水及酸溶液供应检验，全部为合成且Q4。纸张水组分衡算：外部总淡水6 kg，未用实体退还1、接触后排水2、留存水1及蒸发2：6=1+2+1+2。内部循环4 kg属内部并抵消。净耗水3=6−1−2 kg是指标，不是供应输入。供应R_water=2.5 kg时，总供应调用6/2.5=2.4参考；每授权输入1.5 kg、调用0.6。仅有退水不能降为5/2.5=2调用；本例无匹配供应边界冲销证据。

接触电芯前酸交付配制子系统：2.4 kg溶液、实测w=0.25，含0.6 kg H2SO4及1.8 kg载水。另有证据DI购买3.6 kg得到6 kg混合试剂，酸0.6+总水5.4=6；这是配制组分衡算，不是完整电池回收质量衡算。匹配同浓度25%溶液R_solution=1.5 kg，得1.6次无量纲调用；R_DI=2 kg得1.8次DI调用。Q4下实体酸溶液卡0.6 kg、DI卡0.9 kg，调用0.4及0.45；载水已在溶液内，不增加DI购买。替代方案为已核实交付溶液供应参考R_acid=0.3 kg纯酸当量（含声明载水配制运输），此时改用0.6/0.3=2调用，不能用2.4/0.3=8。仅采用一个供应表示，绝不二者并用。若纯酸数据不含载水覆盖且无等级证据，1.8 kg保持载水供应缺口；不得凭代数变成1.8 kg DI。

此合成示例明确未来义务区间[2027-01-01,2027-12-31]：两次合同质量访问各30旅客公里加一次更新10 kWh，旧Q4对应60旅客公里及36 MJ，即15旅客公里和9 MJ/授权，履行前全部为情景待定。若一次访问实际32旅客公里，就以32实际替换其30情景或只记一次+2；另30保持待定，总计32实际+30待定=62，采用旧Q4，不能用62/次年Q10。更新仍为待定10 kWh。通用寿命不能取消任一义务。NMC处理量须有实际运营方分析及全部质量出口；不提供合成通用试剂配方。

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_identity | 权利许可产出 | 须有完整权利质量地域期限义务及Q证据；参考流UUID空白保持未解决。数量支持只证明单位，不证明服务身份或适用性。不得合并不兼容层次。 | unsd-cpc3-73340 |
| validate_conservation | 全部台账 | 核查最终权利分配前来源互斥路由、原生单位、A/R与展开、份额及阶段容量、V0=H+剩余、库存制造只记一次、完整义务区间及全部受益方。拒绝负值或非有限原生物理量、重复ID和未披露剩余；带符号版本绑定修正差量属于台账项，不是负物理交换。 | ghg-product-2011 |
| validate_treatment | 有条件适用的路线 | 核实实际组成、等级、运营方、阶段完成及下游缺口。分别核查产生储存发运接收完成、旧Q归属及情景替换或唯一差量。供应全影响缺口及新增未测物种保持不确定，绝不设零。 | ghg-product-2011 |
| validate_future | 持续性权利 | 披露每项真实未来义务及历史结算、完整日期条件、估计、待定量及情景版本。未来受益预留不是实际记账。实质义务、剩余或去向未解决时不得主张完整生命周期。 | wipo-franchise-2019; wipo-licensing-2015 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 明确原版及支持边界的兼容商标加盟权利投入 |
| allowed_use | 经独立审查适用性的合同匹配合格权利批次 |
| excluded_use | 通用使用费到足迹因子；零负荷权利；全部加盟经营足迹；未经审查品牌比较 |
| required_metadata | 全部限定；Q；批次义务转移ID；来源路由；原生R；历史容量剩余；全部受益；未来区间；实际情景待定及旧Q结算 |
| required_quality_disclosure | 未解UUID支持；候选台账假设；历史来源角色；供应全影响及组成缺口；未来义务情景及不完整下游去向 |
| update_trigger | 合同模式权利受益改变；新原版资产阶段；前瞻容量修订；真实义务闭合完成；供应路线组成变化；UUID解决 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| unsd-cpc3-73340 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, parent733 and leaf73340, PDF pp.402–403. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 仅完整分类边界及排除；无LCA单位、因子或分配公式。 |
| wipo-franchise-2019 | official_guidance | WIPO, In Good Company: Managing Intellectual Property Issues in Franchising, 2019, publication1035, printed pp.10–13,43–47. https://www.wipo.int/edocs/pubdocs/en/wipo-pub-1035-en-in-good-company-managing-intellectual-property-issues-in-franchising.pdf | 历史加盟模型权利层级、手册培训改进质量背景；实际合同决定义务。不采用现行法、默认寿命培训、财务或环境主张。 |
| wipo-licensing-2015 | official_guidance | WIPO, Successful Technology Licensing, second edition2015, printed pp.15–17,21,29–30. https://www.wipo.int/edocs/pubdocs/en/licensing/903/wipo_pub_903.pdf | 仅历史权利对象、验收、地域、未来版本及合同支持交付背景；不是法律意见或IP特定LCA分配。 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, printed pp.28–29,62–63. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅功能参考及分配原则。候选历史库存义务方程使用前景证据实现守恒；不推断已发表IP公式、化学组成、排放因子或全影响认证。 |
