---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-office-machinery-and-equipment-includin-0b010692
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含货物负担的手动双孔办公纸张打孔机网络零售

## 1. 范围与适用性

共同适用scope_gate、retail_gate、configuration_work及source_contract。本规范为实质产品子类和指定网络路线；案例事实不能证明另一配置或商家活动。以下全部义务适用于实际来源实例，不只适用于最终产品名称。

## 2. 产品类别识别

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-office-machinery-and-equipment-includin-0b010692 |
| classification_refs | CPC 3.0 62383; narrower; 451组中的货物45160 |
| covered_products | 全新原厂装配、手动杠杆操作、用于办公纸张的双孔台式打孔机，具有钢制切削机构、金属或聚合物手柄/机身，以及实际导纸尺、底座和纸屑收集器。由最终办公使用者网络下单、快递交付，保留实际支付和责任范围内的退回历史。不限品牌。 |
| excluded_products | 电动/电池打孔机、工业穿孔设备、手工单孔工具、单售切刀、家具、二手/翻新货物、为转售的批发、实体店下单/提货、租赁及合格实物交付后的普通纸张打孔使用均排除。不声称覆盖整个62383。 |
| representative_product | Rapesco827 PF827AB1及Egan Reid HT00038仅为结构/渠道案例。厂家所述钢制切刀、压制手柄、橡胶底座和纸屑盒不等于纯钢物料清单。容量、尺寸仅为案例规格，不作批次实测默认值。 |
| production_route | 完整原装整机及原装包装制造 -> 供应商发运 -> 入库运输 -> 零售商或供应商履约保管 -> 网络交易 -> 快递合格交付 -> 原始购买权益观察及责任范围内的退回/修正。 |
| market_state | 首次验收时为全新未使用、完整装配原装整机，包含该配置功能机构及所有随附部件；退回、遗失、开封及废弃状态分别保留身份。 |

## 3. 参考流

| Field | Value |
| --- | --- |
| What | 含货物负担的完整手动双孔办公纸张打孔机网络零售履约 |
| How much | 一项最终有效的原始购买权益，1 Item(s) |
| How well | 与声明配置匹配、完整合格交付；保留的合格替换品仅履行同一权益一次 |
| How long or cycle | 一次首次零售履约周期，按c_clock达到政策时钟及已知索赔关闭，后续事件通过版本修正 |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 含货物负担的完整手动双孔办公纸张打孔机网络零售履约 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际类别/配置/物料清单/修订及纸张容量基准; 原装及最终权益ID; 实际制造/包装/来源关口; 含货物边界; 客户办公功能/渠道; 供应商/零售商/承运商/接收方/期间; 实测质量及体积状态; 原生B/D/A/X及受益归属; 适用政策时钟及已知索赔; 身份及数据缺口 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | Rule |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | 物品数量 | Item(s) | 仅c_reference定义最终计数Q。内部原生A、库存数和向量独立，绝不强制为1。 |
| m_native | 所有其他行 |  |  | 各卡按c_source用原生单位；1000kg=1t，3600s=1h，1000000000byte=1GB。包裹/整机实测质量不以目录约重替代；记录实际含水、皮重、温度和配置。换算未知即不完整。 |

## 5. 系统边界

### 边界概化

| Field | Value |
| --- | --- |
| declared_starting_condition | 完整原装货物从原材料获取至实际供应商发运关口的制造，包括所有原装部件及包装；前景保管从实际发运开始，收货不表示货物零负担。 |
| starting_condition_role | 含货物负担的上游接口及实物零售采集边界 |
| product_classification_scope | 62383中451组内45160手动办公穿孔机械的较窄网络零售服务子类；须证实实际办公功能和渠道。 |
| recursive_input_rule | 内部转移和退回不得递归投入最终零售服务。每件实际原装来源保留制造资源向量及成对移动记录；重入不产生新制造。 |
| upstream_dataset_requirement | 依source_contract匹配实际对象/配置/状态、来源关口、来源哈希、原生分母D及完整资源边界；完整原装整机与其已包含部件不得并列相加。 |
| disclosure | 声明含货物边界、发运/收货/交付关口、全部原始来源历史、实际政策及时钟、资源责任者、来源边界及未完成身份。本方法规定未来适用条件，不证明商家符合条件或已发生交易。 |

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | 准入须为实际用于办公归档的双孔台式杠杆纸张打孔机构。按打孔容量及对应纸张定量、孔径/孔距、机构、材料/物料清单、厂家修订、原装包装、供应地及路线分层。品牌为追溯字段。不同容量/配置不得视为等价；每个来源实例独立保留，包括与最终货物不同的失败前序货物。 | rapesco; un-cpc |
| retail_gate | retail | 纳入每件责任范围内原装货物的实际制造、入库/末端/逆向/重送运输、保管、拣选、包装、网络浏览/订单/支付授权/扣款/结算/失败/取消/冲正/退款/争议、人工支持及责任范围内的退回准备。供应商直发采用同一责任图。合格实物交付即结束零售库存保管，权益观察可继续。普通下游使用、客户正常包装处置及厂家独立承担的使用后保修排除；之后实际由零售商处理的原订单支持修正原池。财务退款本身既不证明实物去向，也不自动否定已保留的合格履约。 | egan-contract; egan-delivery |
| configuration_work | retail | 准入的原厂装配手动产品无需装配、编程或调试。收货及发运前核对原装部件数量、身份、可见状态和未使用机构。零售商实际调整、演示或纸张打孔测试仍由前景负责：人工及工作场所计入merchant_work，受测原装状态/历史计入cp_goods，干纸质量计入test_paper，完整纸屑/纸张废物计入waste_paper。未记录测试不得宣称未触动/全新。修理、润滑、涂层或新增部件替换须先明确修订清单才适用；发生情况未知即不完整。 | rapesco |
| source_contract | retail |每个具体交换实例须有实际对象、责任者/提供者、配置、阶段起止、原生来源总量B及分母D、准确来源模型与哈希、直接响应与回执。完整原装来源拥有钢制切削件、机身、弹簧、橡胶/聚合物底座、纸屑盒、导尺、表面处理、随附附件、加工损失及至发运关口的原装包装。匹配上游谱须覆盖实际存在的金属成形/淬硬/表面处理、聚合物/橡胶成形及装配；无证据的具体路线为缺口，不作默认。任何谱缺口阻止数据集完成。完整原装/资产谱与有日期的真实更换范围分开。下述每项服务均为具有完整独立可查资源谱的单一原生计量活动，不用费用替代。外包才需实际第三方合同；自营须有真实责任者及同等资源证据。不准未知综合服务，亦不准用Item(s)替代h/kg/tkm。 全部卡片及提供者共用一张实物资源/资产组件/区间责任图：计算、存储、网络谱互斥排除彼此已表征组件；人工排除承运/仓库来源已含人员；独立投入范围在使用完整谱前从谱中剔除。来源已含电力/资本/印刷/运输/处理不得再次追加。 | rapesco |
| packing_gate | retail | 准入的新增包装为瓦楞纸板箱、干式压敏纸胶带，以及带硅化纸离型底纸的成品印刷纸质自粘运输标签组件；原厂包装仅在货物来源计入。每种实际纸/胶带/胶黏剂结构须匹配其来源实例。其他新增包装或湿水胶带须先明确修订清单。标签来源拥有履约包装工位签收成品标签前的基材、胶黏剂、底纸、油墨及实际印刷能源/资本/废品。客户新印退回标签采用同一关口和来源规则；复用包装不再制造。该关口后，前景负责未使用废标签、剥离底纸及实际拆下标签；仍附着的标签/胶带随实物载体。标签组件来源质量包含底纸；运输包裹质量扣除已剥离底纸。 | egan-contract |
| identity_and_function | retail | 下列身份、功能及排除条件共同约束所有清单行、来源及采集协议：canonical_pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-office-machinery-and-equipment-includin-0b010692; classification_refs: CPC 3.0 62383; narrower; 451组中的货物45160; covered_products: 全新原厂装配、手动杠杆操作、用于办公纸张的双孔台式打孔机，具有钢制切削机构、金属或聚合物手柄/机身，以及实际导纸尺、底座和纸屑收集器。由最终办公使用者网络下单、快递交付，保留实际支付和责任范围内的退回历史。不限品牌。; excluded_products: 电动/电池打孔机、工业穿孔设备、手工单孔工具、单售切刀、家具、二手/翻新货物、为转售的批发、实体店下单/提货、租赁及合格实物交付后的普通纸张打孔使用均排除。不声称覆盖整个62383。; representative_product: Rapesco827 PF827AB1及Egan Reid HT00038仅为结构/渠道案例。厂家所述钢制切刀、压制手柄、橡胶底座和纸屑盒不等于纯钢物料清单。容量、尺寸仅为案例规格，不作批次实测默认值。; production_route: 完整原装整机及原装包装制造 -> 供应商发运 -> 入库运输 -> 零售商或供应商履约保管 -> 网络交易 -> 快递合格交付 -> 原始购买权益观察及责任范围内的退回/修正。; market_state: 首次验收时为全新未使用、完整装配原装整机，包含该配置功能机构及所有随附部件；退回、遗失、开封及废弃状态分别保留身份。; what: 含货物负担的完整手动双孔办公纸张打孔机网络零售履约; how_much: 一项最终有效的原始购买权益，1 Item(s); how_well: 与声明配置匹配、完整合格交付；保留的合格替换品仅履行同一权益一次; how_long_or_cycle: 一次首次零售履约周期，按c_clock达到政策时钟及已知索赔关闭，后续事件通过版本修正; reference_flow_link: retail_service | un-cpc; rapesco; egan-product; egan-contract; egan-delivery |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 含货物负担的手动双孔办公纸张打孔机网络零售 | required | 所有实际符合子类的网络履约 | foreground | retail_service |

### 过程：网络零售 (`retail`)

#### 输入

##### 产品流

###### 原厂包装内完整全新手动双孔办公纸张打孔机 (`goods`)

一个保持配置特定的完整原装货物；c_goods拥有全部原装部件、制造及包装。不同原装货物分别实例化。

- 选定流: 原厂包装内完整全新手动双孔办公纸张打孔机
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_goods/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_goods`
- 来源: `rapesco`

###### 包裹货运服务 (`freight`)

一个实际承运商/方式/配置/路段服务；c_transport固定原生活动，a_drivers固定其完整行驶/停留/空程/资本资源。

- 选定流: 包裹货运服务
- 流属性/单位: 运输活动 / tkm
- 数量规则: A_freight/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_transport`
- 来源: `egan-contract`; `egan-delivery`

###### 订单处理计算服务 (`compute`)

一个实际配置的计算活动；含浏览及实际支付/订单各事件类型。A按实际CPU核秒/3600得core*h，独立于计算资源份额。

- 选定流: 订单处理计算服务
- 流属性/单位: 计算活动 / core*h
- 数量规则: A_compute/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_digital`
- 来源: `egan-contract`; `egan-delivery`

###### 订单记录数据存储服务 (`storage`)

一个实际配置存储活动，按真实半开小时积分保留字节，含失败/退款及要求保留期。

- 选定流: 订单记录数据存储服务
- 流属性/单位: 存储活动 / byte*h
- 数量规则: A_storage/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_digital`
- 来源: `egan-contract`; `egan-delivery`

###### 订单数据网络传输服务 (`network`)

一个实际网络路径/配置，真实传输字节/1000000000；含重传，预留待机资源独立依a_drivers分配。

- 选定流: 订单数据网络传输服务
- 流属性/单位: 数据量 / GB
- 数量规则: A_network/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_digital`
- 来源: `egan-contract`; `egan-delivery`

###### 零售管理与履约工作服务 (`merchant_work`)

一个责任者/配置的工作小时，实测人秒/3600，含支持、拣选、包装及责任范围内客户退回准备。完整工作场所和设备为source_contract资源，不用工资；运输/保管谱排除同一人员重复。

- 选定流: 零售管理与履约工作服务
- 流属性/单位: 时间 / h
- 数量规则: A_merchant_work/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_work`
- 来源: `egan-contract`; `egan-delivery`

###### 包装货物保管服务 (`warehouse`)

一个实际仓区/配置，按占用与预留并集体积时间计，仅含收货至发运/实际退回保管。完整场所/搬运资产按a_drivers，人员仅计merchant_work。

- 选定流: 包装货物保管服务
- 流属性/单位: 体积时间 / m3*h
- 数量规则: A_warehouse/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_warehouse`
- 来源: `egan-contract`; `egan-delivery`

###### 瓦楞纸板运输箱 (`box`)

签收成品箱关口的实际新增纸箱；来源含完整纸板、胶及加工。原装包装不在此重复。

- 选定流: 瓦楞纸板运输箱
- 流属性/单位: 质量 / kg
- 数量规则: A_box/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_packing`
- 来源: `egan-contract`; `egan-delivery`

###### 干式压敏纸质包装胶带 (`tape`)

实际新增供货态完整纸/胶组件，不用活化水。须记录供应商结构和有无底纸；准入胶带无底纸。

- 选定流: 干式压敏纸质包装胶带
- 流属性/单位: 质量 / kg
- 数量规则: A_tape/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_packing`
- 来源: `egan-contract`; `egan-delivery`

###### 含硅化纸底纸的成品印刷纸质自粘运输标签组件 (`label`)

实际新增完成印刷验收的组件，含底纸。完整印刷来源拥有验收前损失；前景验收后部件去向依c_stock。

- 选定流: 含硅化纸底纸的成品印刷纸质自粘运输标签组件
- 流属性/单位: 质量 / kg
- 数量规则: A_label/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_packing`
- 来源: `egan-contract`; `egan-delivery`

###### 未涂布干态办公测试纸 (`test_paper`)

仅实际责任范围内的机构测试用纸；测干基质量及实际定量，整份纸屑和余纸合计waste_paper。不默认每机测试张数。

- 选定流: 未涂布干态办公测试纸
- 流属性/单位: 质量 / kg
- 数量规则: A_test_paper/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_packing`
- 来源: `egan-contract`; `egan-delivery`

###### 废弃完整手动双孔办公纸张打孔机处理服务 (`treat_punch`)

此准确载体的一项实际接收方/阶段处理；按c_stock用该阶段真实验收量，完整来源谱排除另行负责的运输。

- 选定流: 废弃完整手动双孔办公纸张打孔机处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_punch/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`
- 来源: `egan-contract`; `egan-delivery`

###### 带实际附着运输标签及胶带的废瓦楞纸板箱处理服务 (`treat_board`)

此准确载体的一项实际接收方/阶段处理；按c_stock用该阶段真实验收量，完整来源谱排除另行负责的运输。

- 选定流: 带实际附着运输标签及胶带的废瓦楞纸板箱处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_board/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`
- 来源: `egan-contract`; `egan-delivery`

###### 分离的硅化纸标签离型底纸处理服务 (`treat_liner`)

此准确载体的一项实际接收方/阶段处理；按c_stock用该阶段真实验收量，完整来源谱排除另行负责的运输。

- 选定流: 分离的硅化纸标签离型底纸处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_liner/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`
- 来源: `egan-contract`; `egan-delivery`

###### 废弃未附着印刷纸质自粘运输标签处理服务 (`treat_label`)

此准确载体的一项实际接收方/阶段处理；按c_stock用该阶段真实验收量，完整来源谱排除另行负责的运输。

- 选定流: 废弃未附着印刷纸质自粘运输标签处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_label/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`
- 来源: `egan-contract`; `egan-delivery`

###### 分离的干式压敏纸质包装胶带处理服务 (`treat_tape`)

此准确载体的一项实际接收方/阶段处理；按c_stock用该阶段真实验收量，完整来源谱排除另行负责的运输。

- 选定流: 分离的干式压敏纸质包装胶带处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_tape/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`
- 来源: `egan-contract`; `egan-delivery`

###### 含打孔纸屑的废未涂布办公测试纸处理服务 (`treat_paper`)

此准确载体的一项实际接收方/阶段处理；按c_stock用该阶段真实验收量，完整来源谱排除另行负责的运输。

- 选定流: 含打孔纸屑的废未涂布办公测试纸处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_paper/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`
- 来源: `egan-contract`; `egan-delivery`

#### 输出

##### 产品流

###### 含货物负担的完整手动双孔办公纸张打孔机网络零售履约 (`retail_service`)

按c_reference计一项最终有效履约；全部原始失败仍保留在分子。

- 选定流: 含货物负担的完整手动双孔办公纸张打孔机网络零售履约
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_goods`
- 来源: `egan-contract`; `egan-delivery`

##### 废物流

###### 废弃完整手动双孔办公纸张打孔机 (`waste_punch`)

按c_stock计实物净新生成载体G，不按重复发运毛量。仅作保管核查交换，无第二次处理背景；实际处理在treat_punch。真实附着/分离状态分别实例化。

- 选定流: 废弃完整手动双孔办公纸张打孔机
- 流属性/单位: 质量 / kg
- 数量规则: G_waste_punch/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`
- 来源: `egan-contract`; `egan-delivery`

###### 带实际附着运输标签及胶带的废瓦楞纸板箱 (`waste_board`)

按c_stock计实物净新生成载体G，不按重复发运毛量。仅作保管核查交换，无第二次处理背景；实际处理在treat_board。真实附着/分离状态分别实例化。

- 选定流: 带实际附着运输标签及胶带的废瓦楞纸板箱
- 流属性/单位: 质量 / kg
- 数量规则: G_waste_board/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`
- 来源: `egan-contract`; `egan-delivery`

###### 分离的硅化纸标签离型底纸 (`waste_liner`)

按c_stock计实物净新生成载体G，不按重复发运毛量。仅作保管核查交换，无第二次处理背景；实际处理在treat_liner。真实附着/分离状态分别实例化。

- 选定流: 分离的硅化纸标签离型底纸
- 流属性/单位: 质量 / kg
- 数量规则: G_waste_liner/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`
- 来源: `egan-contract`; `egan-delivery`

###### 废弃未附着印刷纸质自粘运输标签 (`waste_label`)

按c_stock计实物净新生成载体G，不按重复发运毛量。仅作保管核查交换，无第二次处理背景；实际处理在treat_label。真实附着/分离状态分别实例化。

- 选定流: 废弃未附着印刷纸质自粘运输标签
- 流属性/单位: 质量 / kg
- 数量规则: G_waste_label/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`
- 来源: `egan-contract`; `egan-delivery`

###### 分离的干式压敏纸质包装胶带 (`waste_tape`)

按c_stock计实物净新生成载体G，不按重复发运毛量。仅作保管核查交换，无第二次处理背景；实际处理在treat_tape。真实附着/分离状态分别实例化。

- 选定流: 分离的干式压敏纸质包装胶带
- 流属性/单位: 质量 / kg
- 数量规则: G_waste_tape/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`
- 来源: `egan-contract`; `egan-delivery`

###### 含打孔纸屑的废未涂布办公测试纸 (`waste_paper`)

按c_stock计实物净新生成载体G，不按重复发运毛量。仅作保管核查交换，无第二次处理背景；实际处理在treat_paper。真实附着/分离状态分别实例化。

- 选定流: 含打孔纸屑的废未涂布办公测试纸
- 流属性/单位: 质量 / kg
- 数量规则: G_waste_paper/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`
- 来源: `egan-contract`; `egan-delivery`

## 7. 分配与共产品处理

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| a_layers | retail | 每个来源阶段/组件只用一条归属路径。保留已直接归属目标的T。若B为来源毛池，先扣除所有受益者互斥实测直接部分，再分配余量：R=B-sum_j direct_j；X_target=T+R*w_target/sum_j w_j。若B已是有证据净余量，则R=B，不再扣除。须保持同层原生单位、完整受益者及非负对账。有正R但驱动缺失/为零即未结责任，不能作零。已归属目标量不得再次分配。不按收入/费用分配，不计共产品信用；真实回收产品保留实测量及处理，不抵扣避免制造。 |  |
| a_drivers | retail |采集前固定组件驱动：人工按活跃人秒；工作站运行电力按实测设备瓦秒，剩余按占用面积×时间；场所运行供热/制冷/水/清洁/废物按服务面积×时间；仓库调温保管按不重叠占用及预留m3*h；数字计算按实测CPU核秒，存储按byte*h，网络运行按字节、待机按预留带宽×时间。支付操作保留实际操作类型及时间。运输行驶按实测包裹吨公里；停留/装卸按占用体积×时间；空返资源按前次载货行程所有受益者质量距离；预留未用运力按预订质量容量×时间。资本按实际容量等效预留寿命暴露量/(实际可用容量×实际寿命)；重叠占用/预留/闲置区间求并集，仅加真实未预留占用。全部受益者和未用容量仅计一次。服务原生A不乘这些资本分数，仅资源X使用。 制造材料组件按实际干态组成质量；加工运行余量按实测机器活跃秒，待机按预留机器容量×时间。热处理批次余量按实际质量/组成/温度/相态实测投料焓，不假定温度或比热。印刷基材/胶/油墨先按直接实测质量；印刷运行余量按全部同来源任务实际机器活跃秒。印刷资本按实际容量等效寿命暴露量。加工废品/共产品为实测互斥原始部件。制造按以下层次仅归属一次：先归属实测直接组件；再按上述机器秒/预留容量/焓驱动，将各运行/待机/热余量池归属至真实批次/任务；最后才将任务内不可避免的共同余量按共同生产的合格共输出干质量拆分。质量拆分不得替代前一步批次/任务驱动，也不得重新分配直接组件。废品负担保留在原任务池；良率为零但有正资源保留未结责任。货物/包装谱须可查这些固定上游驱动及全部受益者。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | goods; retail_service | 原装及权益历史 | original_id；final_entitlement_id；实际配置/物料清单/修订；原装部件/包装；办公功能；收货/发运/交付状态；来源B/D/模型/哈希；移动/保管；验收/拒收/替换；政策/时钟；损失/库存 |各实际关口扫描个体/批次ID并计完整配置；核查并拍摄部件表，不作未记录测试。对账供应商/零售商/客户/接收方签字记录及实际合同版本。 每参考流；依已列规则仅除Q一次  c_reference；c_clock；c_goods；c_stock | Item(s) | 每件原装、每次事件及修正 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |
| cp_transport | retail | freight | 路段及行程记录 | movement_id；配对ID；承运商/方式/车辆；实测毛重/皮重/内容物/直接及共同包装；GPS公里；载货/空驶/停留；全部受益者；容量/寿命；原生B/D/A/X |每次包裹状态变化用校准秤称量；逐路段用承运商签字扫描及GPS/路线日志；核实实际承运合同及完整谱，不用运费。 每参考流；依已列规则仅除Q一次  c_transport；a_layers；a_drivers；c_source | kg; km; tkm | 每个路段及空返行程 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |
| cp_digital | retail | compute; storage; network | 原生数字计量 | event/request_id；订单/受益者；操作类型；提供者/配置；CPU核秒；保留字节/保留区间；传输字节；预留；技术核映射；组件B/D/A/X；来源模型/哈希 |导出浏览、订单、支付授权/扣款/结算/取消/冲正/退款/失败/争议实际提供者计数器和配置日志；对账商家与支付提供者事件ID。仅凭实测提供者等效关系映射vCPU至物理容量，不假定1:1。 每参考流；依已列规则仅除Q一次  a_layers；a_drivers；c_source | core*h; byte*h; GB | 每事件及计量区间 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |
| cp_work | retail | merchant_work | 责任人工工作 | person/task_id；起止；活跃秒；责任者/场址；全部受益任务；设备/空间区间；运行B/D；资本完整寿命/容量；来源谱与哈希；客户准备 |有日期任务工时、观察交叉核查及校准工作场所分表；调查实际设备、面积及共享/房东系统。并行人员与映射资产区间分开。实际客户责任退回印刷/包装人工和资源仅计一次。 每参考流；依已列规则仅除Q一次  a_layers；a_drivers；c_source | h | 每人员任务及仪表区间 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |
| cp_warehouse | retail | warehouse | 实物保管单元 | zone_id；原装/部件；实测米尺寸；m3体积；占用/预留半开小时；全部受益者；温度；实际设施B/D/X；容量/寿命 |用校准尺/仓区图测包装对象占用外尺寸及指定仓单元容量；实际保管扫描及预留记录附时间。无交付后客户保管。供应商直发仍保留实际来源仓库证据。 每参考流；依已列规则仅除Q一次  a_layers；a_drivers；c_source；c_stock | m3*h | 每保管/预留区间 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |
| cp_packing | retail | box; tape; label; test_paper | 新增材料部件台账 | member/lot_id；实际材料/胶黏剂/底纸/纸定量；责任者/印刷关口；供应来源B/D/模型/哈希；验收/新增/复用/废弃质量；含水/皮重；标签剥离/附着/拆除；测试事件；未用期初；新收货；转入；首次耗用；因果未用报废；转出；未用期末；原始成员/来源/责任者；来源状态变化；目标权益 |校准批次秤配合逐部件皮重计数；纸张实测含水/干基，保留供应商实际组成。剥前称组件、剥后称底纸；包装工位签收印刷成品。余量分配前识别现场/外包/客户印刷责任者及同来源所有印刷受益者。 每参考流；依已列规则仅除Q一次  packing_gate；c_source；c_stock；a_layers 按原始部件/来源和责任者记录未用期初、新收货、配对转入/转出、首次耗用、因果未用报废及未用期末；在同一原供货等效kg下核对未用期初+新收货+转入=首次耗用+因果未用报废+转出+未用期末。独立实测状态变化另行核对，不当耗用。各首次耗用/报废关联目标权益，未用向量结转下期/下一个责任者，排除已归属制造负担的复用；这些字段及汇总方法按c_amounts为必需。 | kg | 每新增/复用/废弃批次及测试 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |
| cp_waste | retail | 所有废物及处理行 | 载体生成及处理阶段 | origin/member_id；母子关系；实际组成/状态；接收方/许可/过程；期初/新生成/重入/转移/期末/遗失；阶段验收/拒收kg；部分去向；处理B/D/A/X；运输责任者 |生成及每个保管/接收关口用校准皮/毛重；接收方签字地磅及阶段日志含拒收/部分处理。原厂包装依真实结构追踪：与列明载体不同须实例化独立准确载体，不把复合物虚构为均质材料。实物移动输出仅作保管核查；处理投入仅一次拥有实际处理。 每参考流；依已列规则仅除Q一次  c_stock；a_layers；a_drivers；c_source | kg | 每起源、移动及处理阶段 | 完整声明池期及关联原始修正；资本覆盖完整寿命 | 所有实际责任者/场所/提供者/客户责任阶段 | 每参考流 | 签字原始日志、原始回执、校准及来源哈希；q_complete未发生证据；缺失不作零 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_reference | retail_service | 全部权益结果及适用索赔时钟解决后才计算Q=sum_e v_e；仅最终保留的合格完整履约v_e=1；有证据最终取消或拒收且未保留履约才v_e=0。未定结果的v_e=unknown，不是零：保留权益、全部资源及未结责任，不声明完整Q或最终单位参考流结果。替换发运不增加Q。固定最终配置轴e与每件原装对象o及批准变更分开。保留Q=0但有正资源的层；组合结果=全部应归属原始分子之和/全部Q之和，不准删除零Q层后求平均。 | v_e; entitlement_id | Q |  |
| c_clock | retail_service | 下单时保留各项实际有日期零售政策、客户类型、合法约定例外及责任。每项退回/取消/短缺/损坏通知时钟记录触发时刻、持续量、日历日/工作日单位、节假日及时区；分别计算截止，采用最晚者，且全部已知原始索赔及责任实物移动对账后才关闭。冲突/未知时钟使结果不完整；不用案例七天/十五年保证作默认。普通下游保修不是零售库存时钟；后续责任事件通过版本重开原始责任。 | policy; trigger; duration; calendar; timezone; claims | 关闭的权益观察 |  |
| c_goods | goods | 按不可变原装对象/配置/批次计新原装数N。每个原生资源组件k，原装向量W_ok=B_ok/D_o，来源为匹配的供应商发运完整谱；D_o为独立实测合格原装数。整向量仅一次归属于最终权益原装或因果失败/遗失原装，内部转移/退回继承向量。期初/期末未售及外转原装将完整向量交真实责任者，不假定属于目标销售。不可分联合来源向量责任未解即阻止完成；不得任意分摊部分制造。制造废品/良率已在B、D内，不再追加。 | B_ok; D_o; original_id; ownership | 原装计数台账及组件原生货物向量 |  |
| c_source | 全部服务及材料投入 | 按a_layers从原始活动独立推导服务原生活动A_target。每个k按a_layers/a_drivers从原生B、D推导X_target,k。再f_k=X_target,k/A_target，n=A_target/Q；n*f_k=X_target,k/Q，仅归一化一次。材料来源按原验收供货状态kg或Item(s)采用f_k=B_k/D_native，验收前废品保留在B。目标数量为c_amounts定义的首次耗用或因果报废量，包含应归属未用期初库存的耗用，排除未耗期末及转出库存；来源合格产出D_native不是目标耗用分子。不得混用提供者配置，不得将资源/寿命分数乘到A。X>0但A=0或Q=0保留未结分子；有效分母出现前无完整单位结果。 | B; D; A; X; Q | 原生来源系数及最终量 |  |
| c_transport | freight | 每个实际移动路段A=sum(包裹实测毛kg/1000×GPS/发运日志km)；kg仅含实际运载货物和附着包装。记录温度/含水/皮重；厂家约重不作实测。混包内：b_i=实测内容物_i+直接包装_i；共同包装_i=共同包装总量×b_i/sum b_j，再包裹份额=(b_i+共同包装_i)/实际总毛重。共同质量>0但b为零即不完整。全部投递尝试、逆向及空返资源按a_drivers纳入；来源已含空驶时不得再乘空程系数。 | gross_kg; tare; distance; b_i; source_scope | 实测吨公里及应归属运输资源 |  |
| c_stock | 货物及废物 | 计数标量及原生资源向量分别平衡，不能写向量=Item(s)。每个互斥零售商/承运商/退回保管状态和原装部件：期初+新收货+外部重入+内部入=合格交付+转供应商+内部出+新废物生成+期末+有记录遗失。内部移动配对；合格交付结束客户库存。每个实际废物载体：期初暂存+新生成+外部重入+转入=处理验收+转出+期末暂存+有记录遗失。每个实物起源仅计一次新生成；接收方拒收/重发不产生新废物。拆标签/胶带须减少母载体，仅生成真实子载体；附着内容不得重复单列。处理资源用实际阶段验收量及部分处理，不按每次运输套完整处理系数。 | member_id; movement_id; custody; generation; accepted_stage; vector | 有符号计数/质量平衡及资源归属 |  |
| c_amounts | retail | 逐卡r：A_goods为c_goods将其继承制造向量归属于本目标的完整原厂全新整机数，含期初库存售出整机及因果失败/遗失整机；已入账制造向量向后结转且仅归属一次，出售或重入不再制造；A_box/A_tape/A_label/A_test_paper为本目标真实首次耗用或因本目标而不可恢复报废的原生kg，包含携带原来源向量的未用期初库存首次耗用。新验收但期末仍未用的库存及转给其他责任者的材料保留未耗来源向量，不进入本目标分子。原厂包装和已经归属过制造负担的复用部件不新增制造，但保留实际搬运与运输。来源验收确定匹配来源系数和原生D，不决定目标耗用量；A_freight为c_transport实测tkm；A_compute/A_storage/A_network/A_merchant_work/A_warehouse为依各卡及a_layers独立实测原生活动；A_treat_carrier为c_stock中的实际阶段验收kg。G_waste_carrier为c_stock中实物起源净新生成，排除转移/重入。卡数量为原生分子/Q，仅一次；来源资源系数依c_source。不得令计数标量等于资源向量。 | native_card_numerators; Q | 每参考流的原生卡数量 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | retail | 每个实际流实例（包括最终参考流）须有准确官方直接身份，含中英文名、状态、方向/类型/属性/单位、基本流介质及响应与回执哈希。当前具体流身份未绑定；完成各manifest条件后才可称数据集完整。计数支持仅绑定流属性和单位组。 | 每个独特实例的准确原始响应、回执与来源哈希 |
| q_complete | retail | 每个完整对象/服务谱须逐项列明并对账全部阶段实际电力、热、燃料、水、清洁、卫生、制冷剂/排放、耗材、资本、维护、损失、废物及提供者分包。通过全期责任者签字台账、发票、仪表区间及设施/设备调查判断发生/未发生，含房东/共享/待机系统。不存在须有证据；数量、D、政策、路线、身份或提供者谱缺失均为未知，不作零。候选现场量可待采，方法及驱动不可留任选。 | 覆盖矩阵；仪表校准证书；组件台账；来源模型与哈希 |
| q_time | retail | 采集前声明实际完整池期、全部场所/提供者/时区及半开区间；按事件/资产/人员/容量单元ID对重叠求并集。原始总量与台账及期初/末状态对账。分别保留仪表精度、缺失、来源代表性及其他实际配置的不确定性界限；不用虚构默认或费用替代。 | 期间声明；区间对账；不确定性登记 |

## 9. 校验规则

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| v_qualifiers | retail | 每个必需限定信息须记录在数据集元数据/过程说明/参考备注或等效字段。核查行/协议/来源ID均可解析、实际实例身份与名称/类型/状态/单位匹配、双语义务保留、一次归一化、来源归属完整及全部平衡。任何身份/数据/时钟/来源未解或正资源零分母使数据集不完整；候选方法不代表合规批准。 |  |

## 10. 发布数据集画像

| Field | Value |
| --- | --- |
| dataset_role | unit_process |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 功能、关口及来源边界匹配的声明子类/配置特定含货物零售比较 |
| excluded_use | 整叶覆盖；产品使用寿命声明；零售商/法律/科学认证；不同配置等价；身份未绑定却称完整结果 |
| required_metadata | 全部必需限定信息；实际原装及最终配置双轴；原始B/D/A/X/Q及来源哈希 |
| required_quality_disclosure | 覆盖/未发生证据、未结责任、身份缺口、时钟、计量不确定性及来源代表性 |
| update_trigger | 实际产品/材料/路线/提供者/政策/来源变化或原始后续事件 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc | official_guidance |UN CPC3.0 62383 and45160; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62383 ; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/45160; 62383 snapshot 2026-11-25T03:29:27.158Z SHA256 bd8ff30802c3b74672b4e9057da95bade03c7150aa3a7050ba72e6a0d6031986; 45160 snapshot 2026-11-26T07:28:28.984945+00:00 SHA256 ab2e128c9a92363450074213f9bc2da0ffc674897e9c89438ced36b8a14e42cb | 官方叶关联货物451及穿孔机械范围；支持分类解释，不支持清单数量 |
| rapesco | standard |Rapesco827 PF827AB1 制造商规格说明; https://rapesco.com/product/827-2-hole-metal-punch-black/; snapshot 2026-11-26T07:25:40.736937+00:00; SHA256 c0b4da1e767ec2574040d44f7cde574e0f69d99759672874920e7d0f31daf61b | 厂家案例结构/功能；不证明纯金属物料清单或批次实测质量 |
| egan-product | standard |Egan Reid HT00038 产品规格说明; https://www.eganreid.co.uk/rapesco-827-2-hole-metal-punch-black-pf827ab1--5; snapshot 2026-11-26T07:27:49.218476+00:00; SHA256 918a2947239f5acc97775fef192c0efcb0387017c338fbb507278599f642e63d | 同一原装办公产品零售案例；商家尺寸/重量条目不是校准记录 |
| egan-contract | standard |Egan Reid Conditions of Sale clauses3-7,9; https://www.eganreid.co.uk/terms-conditions; snapshot 2026-11-26T07:29:01.760210+00:00; SHA256 5af4a921a5073b823178aee5e412c0c59adb7ae418649944fb99377fee8c5e71 | 案例交易/支付/所有权/交付/退回责任；有日期商家条件，不是法律建议或类别默认；七日/工作日措辞须按实际合同对账时钟 |
| egan-delivery | standard |Egan Reid Delivery & Returns; https://www.eganreid.co.uk/delivery-and-returns; snapshot 2026-11-26T07:29:20.273281+00:00; SHA256 d043cc607f47ec0198ef90352196888f9ce92d1dbbccee90cf0771d2af890716 | 案例交付、供应商直发及退回通知；不证明实际订单/承运商/数量 |

