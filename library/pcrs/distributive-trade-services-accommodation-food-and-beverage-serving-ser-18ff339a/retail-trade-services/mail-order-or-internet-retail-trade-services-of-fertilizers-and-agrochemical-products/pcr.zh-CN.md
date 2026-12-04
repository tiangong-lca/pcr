---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-fertilizers-and-agrochemical-products
status: candidate
content_maturity: authored_methodology
translation_status: aligned
language: zh-CN
sync_with: pcr.en-US.md
---

# 原厂密封固体硫酸铵肥料的网络零售

## 1. 范围与适用性

纳入商品的网络或邮购零售，商品为新原厂密封包装的固体结晶或颗粒硫酸铵肥料，CAS7783-20-2，实际防结块配方必须完整识别。品牌、供应商、标称包装量、杂质含水水平及原包装构造属于可追溯分层，不是唯一准入门或可互换的功能等价物。本类别共有方法，不覆盖全部肥料或农药贸易。

排除尿素、硝酸铵、NPK或农药配方、多活性肥料的有意混配、液体溶液散装分装、零售商造粒混配稀释、批发门店柜台提货、田间施用、养分效果以及正常顾客使用或下游包装处置。已开封破损部分消耗且有责任的退回仍留在原历史及实际退回废物路线，不得成为新的密封参考产出。b_pack以外新商品包装工序构造须先撰写扩展，才能完整计算。

## 2. 产品类别识别

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-fertilizers-and-agrochemical-products |
| classification_refs | CPC3.0:62372; narrower |
| covered_products | 纳入商品的网络或邮购零售，商品为新原厂密封包装的固体结晶或颗粒硫酸铵肥料，CAS7783-20-2，实际防结块配方必须完整识别。品牌、供应商、标称包装量、杂质含水水平及原包装构造属于可追溯分层，不是唯一准入门或可互换的功能等价物。本类别共有方法，不覆盖全部肥料或农药贸易。 |
| excluded_products | 排除尿素、硝酸铵、NPK或农药配方、多活性肥料的有意混配、液体溶液散装分装、零售商造粒混配稀释、批发门店柜台提货、田间施用、养分效果以及正常顾客使用或下游包装处置。已开封破损部分消耗且有责任的退回仍留在原历史及实际退回废物路线，不得成为新的密封参考产出。b_pack以外新商品包装工序构造须先撰写扩展，才能完整计算。 |
| representative_product | Greenway固体硫酸铵21-0-0的多种真实量构型仅作案例，品牌不作准入门。 |
| production_route | 真实网络邮购、来源至零售商收货、完整常温保管、包裹准备、真实承运配送、合格实物放行及关联退回索赔闭合。 |
| market_state | 真实固体结晶颗粒硫酸铵配方在完整原密封构型中，保留实际水分添加剂包装来源差别。 |

## 3. 参考流

| Field | Value |
| --- | --- |
| What | 原厂密封固体硫酸铵肥料的网络零售 |
| How much | 一个最终保留完整密封包装权益服务，声明真实包装成员构型。 |
| How well | 正确真实约定新密封配方数量构型，依b_gates合格实物交付及最终权益解决。 |
| How long or cycle | 收货至合格实物放行，权益观察另依b_clock及后续修订闭合。 |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 纳入商品的密封固体硫酸铵肥料网络零售履约 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 最终权益h和原来源g/成员/批次号; 实际硫酸铵配方及防结块剂身份; 干湿基检验及实际包装质量; 标称净量及完整原构型; 原制造共产品路线及原包装物料清单; 实际供应方来源门及D; 网络渠道及接受的合同版本; 发运密封数量到货合格实物放行证据; 实际承运方式危险品接受及逐段历史; 适用政策触发时长日历时区及截止索赔闭合; 全受益者及原生A/资源X/来源U与D; 退回退款替换及成员去向; 纳入商品范围及未解条件 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | Rule |
| --- | --- | --- | --- | --- |
| m_native | 所有清单行 |  |  | 每行保留原生量并依cr_final恰一次最终参考流归一化，来源D、原生A与来源X独立。 |
| m_chem | goods; waste_fert; waste_original; dust |  |  | 实际配套干湿检验体积气体换算依cr_chem及cr_emissions，标称量SDS密度肥料分析不是观测量或排放。 |

## 5. 系统边界

### 边界概化

| Field | Value |
| --- | --- |
| declared_starting_condition | 零售商收货的真实原密封固体肥料构型，精确原制造及供应至收货来源范围计一次。 |
| starting_condition_role | 纳入商品的上游产品接口 |
| product_classification_scope | CPC3.0:62372 narrower |
| recursive_input_rule | 不递归零售服务，商品来源含真实原内容包装及互斥上游范围，显式物流新增包装仅计互斥缺失范围。 |
| upstream_dataset_requirement | 依b_manufacture和cr_source保留精确原生U/D及完整互斥商品提供方打印运输接收方子清单。 |
| disclosure | 纳入商品候选方法，真实批次来源配方路线提供方数值及未绑身份仍为条件，不是已完成现场结果、法规批准或发布。 |

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| b_class | 所有清单行 | 纳入商品的网络或邮购零售，商品为新原厂密封包装的固体结晶或颗粒硫酸铵肥料，CAS7783-20-2，实际防结块配方必须完整识别。品牌、供应商、标称包装量、杂质含水水平及原包装构造属于可追溯分层，不是唯一准入门或可互换的功能等价物。本类别共有方法，不覆盖全部肥料或农药贸易。 | gw-product; gw-sds; un-cpc62372 |
| b_exclude | 所有清单行 | 排除尿素、硝酸铵、NPK或农药配方、多活性肥料的有意混配、液体溶液散装分装、零售商造粒混配稀释、批发门店柜台提货、田间施用、养分效果以及正常顾客使用或下游包装处置。已开封破损部分消耗且有责任的退回仍留在原历史及实际退回废物路线，不得成为新的密封参考产出。b_pack以外新商品包装工序构造须先撰写扩展，才能完整计算。 |  |
| b_gates | retail_service; goods | 把预期最终权益h及构型与每实际前序或替换原件g、来源s及批次分开。实物前景从实际供应方向零售商收货开始；归属的制造及入库供应计一次，早于该实物门但有因果关联的数字人工准备也全部纳入。收货、发运和到货时检查原密封身份配方、声明的有效期、受潮破损、实际数量及完整构型。向收件人合格实物放行即结束零售实物保管；经接受的无人投递须有实际合同证据及检查索赔处置。最终履约要求新完整密封构型已合格交付且权益最终保留或解决；之后普通开封不自动构成失败。后续政策时钟观察权益，不是消费者库存。未成功投递、返工、撤销、退回、重复替换、调查及责任准备均计一次。 | gw-terms; gw-shipping; gw-returns |
| b_clock | retail_service | 观察批次前冻结全部实际适用且接受的政策版本及权益、逐条触发事件、时长单位、工作日日历节假日、时区时刻和商品地域例外。每适用截止由自身触发计算；取最晚适用截止并同时闭合全部已知关联索赔退回替换和来源责任。缺时长触发或索赔处置即未结，不假定30或90天。Greenway案例自到货90天内通知且允许已开封退回，不是全类默认或法律结论。事件按真实时刻保留，后续相关事件修订原批次版本及依赖结果，不成为新成功产出。 | gw-returns; gw-terms |
| b_manufacture | goods | 要求每实际原件来源模型包括原氨酸或真实副产来源、实际进料杂质添加剂水、结晶分离干燥或真实替代工艺、回用母液、损失筛分、真实防结块或造粒、原容器封口内衬印刷、工厂公用工程排放废物处理、运行维护资本和实际共产品。AP42证明路线差异，不证明本批来源或因子。在此精确已审来源内对每不同材料燃料制冷剂及排放介质分别实例化，不以纯硫酸铵代保密添加剂。已含组件公用工程处理及入库运输不得重复计。缺原配方或来源范围阻止完整数值采用，但可使用前瞻候选方法采集。 | epa-as; gw-sds |
| b_route | road; rail; air; sea | 每供应入库、出库、逆向、重投及处理运输段保留真实起终点、承运提供方合同、车辆船机列车构型、方式、运单、商品废物状态、包装总量及载荷质量、距离装载与空驶调位。商品SDS案例称所列运输制度下不受管制，商家配送提示部分商品须陆运，二者均不证明法律分类、本运单接受或方式。独立核实实际配方状态路线的现行运输文件和承运接受；案例不能推出普遍安全非危险仅陆运结论、默认方式装载因子或合规限值。原来源入库运输与显式物流段门互斥。 | gw-sds; gw-shipping |
| b_pack | carton; tape; label; slip | 准入的新增包裹准备为瓦楞纸板箱、完整聚丙烯背材压敏胶带、带硅涂层纸离型底纸的成品直接热敏纸自粘标签组件及可选成品直接热敏纸单。每个均为独立实测来源物件，准入前证明实际构造；否则须撰写具体扩展，不能把不同构造硬归此身份。原密封商品包装归goods内部，仅在完整来源物料清单下变化。湿活化胶带、零售商散装分装及其他技术的主动零售打印不属此构型。每准入印刷材料含真实纸涂层胶底纸及至成品验收门全部打印资源。该门后新增自营打印须为另一个实际生产实例，含基材能源打印机资本拒品范围，不是免费打印。顾客退回准备在真实有责任关联时纳入。 |  |
| b_examples | 所有清单行 | Greenway的21-0-0及24%S为多种标称量的真实销售案例，广告50磅构型可能为两袋。2026SDS报告保密防结块剂和固态，均不是全类含量物料清单包装数、实测水分密度、运输接受、性能制造来源或合规默认。按最终约定构型计真实成员，一个标称销售单位可含多个原袋，不得暗换成一袋或一个原来源。 | gw-product; gw-sds |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 网络订单保管准备履约 | required | 每实际适用来源组件纳入，完整记录证明未发生，未知未结。 | foreground | retail_service |
| logistics | 实际供应配送逆向及处理运输 | conditional | 每实际适用来源组件纳入，完整记录证明未发生，未知未结。 | support | 真实原生来源D; cr_source |
| treatment | 实际接收方处理阶段 | conditional | 每实际适用来源组件纳入，完整记录证明未发生，未知未结。 | support | 真实原生来源D; cr_source |

### 过程：网络订单保管准备履约 （`retail`）

#### 输入

##### 产品流

###### 原厂密封固体硫酸铵肥料原包装 （`goods`）

一个实际原构型来源，含精确内容物和原始包装，在最终权益归一化前记账；每不同配方包装来源须独立实例。

- 选定流：原厂密封固体硫酸铵肥料原包装
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_goods / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_goods`
- 来源：gw-product; gw-sds; epa-as

###### 常温标识托盘位保管小时 （`custody`）

一个真实有界货位构型小时，含占用与预留闲置范围；自营或真实合同服务均须完整独立来源资源模型。

- 选定流：常温标识托盘位保管小时
- 流属性/单位：时间 / h
- 数量规则：A_custody / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_custody`

###### 网络订单人工处理人时 （`handling`）

真实收货订单支持检查拣配包装索赔及退回准备人工，责任人时段来源明确，不用工资代理或服务器计数掩盖。

- 选定流：网络订单人工处理人时
- 流属性/单位：时间 / h
- 数量规则：A_handling / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_handling`

###### HTTPS网店响应处理事件 （`web`）

同提供方构型来源一个真实响应事件，含失败重试页面订单状态工作，与人工和支付事件分开。

- 选定流：HTTPS网店响应处理事件
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_web / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_web`
- 来源：gw-terms

###### 银行卡支付授权尝试 （`auth`）

一个真实唯一标识的同操作提供方动作，成功失败重试保留实际操作身份及完整独立实测资源。

- 选定流：银行卡支付授权尝试
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_auth / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_auth`
- 来源：gw-terms; gw-returns

###### 银行卡支付请款尝试 （`capture`）

一个真实唯一标识的同操作提供方动作，成功失败重试保留实际操作身份及完整独立实测资源。

- 选定流：银行卡支付请款尝试
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_capture / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_capture`
- 来源：gw-terms; gw-returns

###### 银行卡支付结算动作 （`settle`）

一个真实唯一标识的同操作提供方动作，成功失败重试保留实际操作身份及完整独立实测资源。

- 选定流：银行卡支付结算动作
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_settle / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_settle`
- 来源：gw-terms; gw-returns

###### 银行卡支付撤销动作 （`cancel`）

一个真实唯一标识的同操作提供方动作，成功失败重试保留实际操作身份及完整独立实测资源。

- 选定流：银行卡支付撤销动作
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_cancel / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cancel`
- 来源：gw-terms; gw-returns

###### 银行卡支付冲正动作 （`reverse`）

一个真实唯一标识的同操作提供方动作，成功失败重试保留实际操作身份及完整独立实测资源。

- 选定流：银行卡支付冲正动作
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_reverse / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_reverse`
- 来源：gw-terms; gw-returns

###### 银行卡支付退款动作 （`refund`）

一个真实唯一标识的同操作提供方动作，成功失败重试保留实际操作身份及完整独立实测资源。

- 选定流：银行卡支付退款动作
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_refund / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_refund`
- 来源：gw-terms; gw-returns

###### 银行卡支付争议案件动作 （`dispute`）

一个真实唯一标识的同操作提供方动作，成功失败重试保留实际操作身份及完整独立实测资源。

- 选定流：银行卡支付争议案件动作
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_dispute / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_dispute`
- 来源：gw-terms; gw-returns

###### 瓦楞纸板运输箱 （`carton`）

b_pack内一个完整真实供货构造，供货制造范围不同于随运及废物状态。须证明身份材料涂层打印来源，商家标称包装不是构造证据。

- 选定流：瓦楞纸板运输箱
- 流属性/单位：质量 / kg
- 数量规则：A_carton / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_carton`

###### 聚丙烯背材压敏胶包装胶带 （`tape`）

b_pack内一个完整真实供货构造，供货制造范围不同于随运及废物状态。须证明身份材料涂层打印来源，商家标称包装不是构造证据。

- 选定流：聚丙烯背材压敏胶包装胶带
- 流属性/单位：质量 / kg
- 数量规则：A_tape / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_tape`

###### 带离型底纸的印字直接热敏纸自粘标签组件 （`label`）

b_pack内一个完整真实供货构造，供货制造范围不同于随运及废物状态。须证明身份材料涂层打印来源，商家标称包装不是构造证据。

- 选定流：带离型底纸的印字直接热敏纸自粘标签组件
- 流属性/单位：质量 / kg
- 数量规则：A_label / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_label`

###### 印字直接热敏纸装箱纸单 （`slip`）

b_pack内一个完整真实供货构造，供货制造范围不同于随运及废物状态。须证明身份材料涂层打印来源，商家标称包装不是构造证据。

- 选定流：印字直接热敏纸装箱纸单
- 流属性/单位：质量 / kg
- 数量规则：A_slip / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_slip`

#### 输出

##### 产品流

###### 纳入商品的密封固体硫酸铵肥料网络零售履约 （`retail_service`）

一个最终有效保留权益h，对应其真实约定完整密封包装构型，不是发件数或独立替换数。

- 选定流：纳入商品的密封固体硫酸铵肥料网络零售履约
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retail_service`
- 来源：gw-returns; gw-terms

##### 废物流

###### 拒收固体硫酸铵肥料残余 （`waste_fert`）

真实分开收集固体配方，含防结块剂及实际水分，不是纯盐，也不重复附着残留。

- 选定流：拒收固体硫酸铵肥料残余
- 流属性/单位：质量 / kg
- 数量规则：A_waste_fert / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste_fert`
- 来源：gw-returns; gw-sds

###### 附残余固体配方的完整肥料原容器 （`waste_original`）

一个真实复合原载体及附着内容物，具有真实物料清单，逐材料状态独立未绑来源实例，不再加已含残余。

- 选定流：附残余固体配方的完整肥料原容器
- 流属性/单位：质量 / kg
- 数量规则：A_waste_original / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste_original`
- 来源：gw-returns; gw-sds

###### 废弃瓦楞纸板箱 （`waste_carton`）

真实纸箱载体及实际附着胶带标签，实测全部成员，剥离子体须先扣除再另列。

- 选定流：废弃瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：A_waste_carton / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste_carton`
- 来源：gw-returns; gw-sds

###### 分离聚丙烯背胶带废物 （`waste_tape`）

真实分离的完整胶带，仍附箱时不得重复。

- 选定流：分离聚丙烯背胶带废物
- 流属性/单位：质量 / kg
- 数量规则：A_waste_tape / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste_tape`
- 来源：gw-returns; gw-sds

###### 分离硅涂层纸离型底纸 （`waste_liner`）

真实剥下且不随包裹运输纸底纸，单独证明组成状态。

- 选定流：分离硅涂层纸离型底纸
- 流属性/单位：质量 / kg
- 数量规则：A_waste_liner / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste_liner`
- 来源：gw-returns; gw-sds

###### 剥下已用印字直接热敏纸胶标签 （`waste_label`）

真实剥下的面纸胶物件不含底纸，不属附箱成员。

- 选定流：剥下已用印字直接热敏纸胶标签
- 流属性/单位：质量 / kg
- 数量规则：A_waste_label / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste_label`
- 来源：gw-returns; gw-sds

###### 带底纸未用拒品直接热敏胶标签组件 （`waste_assembly`）

完整未用拒品组件，不同时记底纸及标签子件废物。

- 选定流：带底纸未用拒品直接热敏胶标签组件
- 流属性/单位：质量 / kg
- 数量规则：A_waste_assembly / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste_assembly`
- 来源：gw-returns; gw-sds

###### 废弃印字直接热敏纸单 （`waste_slip`）

真实独立印字纸单废物，含真实涂层油墨组成。

- 选定流：废弃印字直接热敏纸单
- 流属性/单位：质量 / kg
- 数量规则：A_waste_slip / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste_slip`
- 来源：gw-returns; gw-sds

##### 基本流

###### 硫酸铵颗粒物向城市空气排放 （`dust`）

仅计零售撒漏回收门真实证实的空气中硫酸铵颗粒物，须实测组成粒径分室，真实其他排放须另撰具体行。

- 选定流：硫酸铵颗粒物向城市空气排放
- 流属性/单位：质量 / kg
- 数量规则：A_dust / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_dust`
- 来源：gw-sds; epa-as

### 过程：实际供应配送逆向及处理运输 （`logistics`）

#### 输入

##### 产品流

###### 道路机动车包裹运输 （`road`）

真实方式的归属实载货物质量乘实物段距离，逐方向来源构型独立实例，含责任失败及逆向段。本准入包裹路线的顾客退回由承运方在约定地址取件；顾客自行驾驶、公共交通投递或乘机携带须另撰乘客及目的分配扩展，既有历史保留未结，不置零。

- 选定流：道路机动车包裹运输
- 流属性/单位：质量*距离 / t*km
- 数量规则：A_road / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_road`
- 来源：gw-shipping; gw-sds

###### 铁路货物运输 （`rail`）

真实方式的归属实载货物质量乘实物段距离，逐方向来源构型独立实例，含责任失败及逆向段。本准入包裹路线的顾客退回由承运方在约定地址取件；顾客自行驾驶、公共交通投递或乘机携带须另撰乘客及目的分配扩展，既有历史保留未结，不置零。

- 选定流：铁路货物运输
- 流属性/单位：质量*距离 / t*km
- 数量规则：A_rail / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_rail`
- 来源：gw-shipping; gw-sds

###### 航空货物运输 （`air`）

真实方式的归属实载货物质量乘实物段距离，逐方向来源构型独立实例，含责任失败及逆向段。本准入包裹路线的顾客退回由承运方在约定地址取件；顾客自行驾驶、公共交通投递或乘机携带须另撰乘客及目的分配扩展，既有历史保留未结，不置零。

- 选定流：航空货物运输
- 流属性/单位：质量*距离 / t*km
- 数量规则：A_air / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_air`
- 来源：gw-shipping; gw-sds

###### 海船货物运输 （`sea`）

真实方式的归属实载货物质量乘实物段距离，逐方向来源构型独立实例，含责任失败及逆向段。本准入包裹路线的顾客退回由承运方在约定地址取件；顾客自行驾驶、公共交通投递或乘机携带须另撰乘客及目的分配扩展，既有历史保留未结，不置零。

- 选定流：海船货物运输
- 流属性/单位：质量*距离 / t*km
- 数量规则：A_sea / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_sea`
- 来源：gw-shipping; gw-sds

#### 输出

### 过程：实际接收方处理阶段 （`treatment`）

#### 输入

##### 产品流

###### 拒收固体硫酸铵肥料残余的真实处理阶段服务 （`treat_fert`）

此精确载体状态在一个接收方技术阶段真实已处理的一kg，已接受但仍持有不等于已处理。

- 选定流：拒收固体硫酸铵肥料残余的真实处理阶段服务
- 流属性/单位：质量 / kg
- 数量规则：A_treat_fert / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_treat_fert`
- 来源：gw-sds

###### 附残余固体配方的完整肥料原容器的真实处理阶段服务 （`treat_original`）

此精确载体状态在一个接收方技术阶段真实已处理的一kg，已接受但仍持有不等于已处理。

- 选定流：附残余固体配方的完整肥料原容器的真实处理阶段服务
- 流属性/单位：质量 / kg
- 数量规则：A_treat_original / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_treat_original`
- 来源：gw-sds

###### 废弃瓦楞纸板箱的真实处理阶段服务 （`treat_carton`）

此精确载体状态在一个接收方技术阶段真实已处理的一kg，已接受但仍持有不等于已处理。

- 选定流：废弃瓦楞纸板箱的真实处理阶段服务
- 流属性/单位：质量 / kg
- 数量规则：A_treat_carton / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_treat_carton`
- 来源：gw-sds

###### 分离聚丙烯背胶带废物的真实处理阶段服务 （`treat_tape`）

此精确载体状态在一个接收方技术阶段真实已处理的一kg，已接受但仍持有不等于已处理。

- 选定流：分离聚丙烯背胶带废物的真实处理阶段服务
- 流属性/单位：质量 / kg
- 数量规则：A_treat_tape / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_treat_tape`
- 来源：gw-sds

###### 分离硅涂层纸离型底纸的真实处理阶段服务 （`treat_liner`）

此精确载体状态在一个接收方技术阶段真实已处理的一kg，已接受但仍持有不等于已处理。

- 选定流：分离硅涂层纸离型底纸的真实处理阶段服务
- 流属性/单位：质量 / kg
- 数量规则：A_treat_liner / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_treat_liner`
- 来源：gw-sds

###### 剥下已用印字直接热敏纸胶标签的真实处理阶段服务 （`treat_label`）

此精确载体状态在一个接收方技术阶段真实已处理的一kg，已接受但仍持有不等于已处理。

- 选定流：剥下已用印字直接热敏纸胶标签的真实处理阶段服务
- 流属性/单位：质量 / kg
- 数量规则：A_treat_label / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_treat_label`
- 来源：gw-sds

###### 带底纸未用拒品直接热敏胶标签组件的真实处理阶段服务 （`treat_assembly`）

此精确载体状态在一个接收方技术阶段真实已处理的一kg，已接受但仍持有不等于已处理。

- 选定流：带底纸未用拒品直接热敏胶标签组件的真实处理阶段服务
- 流属性/单位：质量 / kg
- 数量规则：A_treat_assembly / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_treat_assembly`
- 来源：gw-sds

###### 废弃印字直接热敏纸单的真实处理阶段服务 （`treat_slip`）

此精确载体状态在一个接收方技术阶段真实已处理的一kg，已接受但仍持有不等于已处理。

- 选定流：废弃印字直接热敏纸单的真实处理阶段服务
- 流属性/单位：质量 / kg
- 数量规则：A_treat_slip / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_treat_slip`
- 来源：gw-sds

#### 输出

## 7. 分配与共产品处理

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| a_layers | 所有清单行 | 在每个来源提供方组件层保留原总量U和原生单位分母D、来源门构型时段、毛总量/已证残余/已归目标状态以及全部受益者。实测互斥直接组件d_b只归一次。从毛量减全部受益者直接部分得R=U-sum(d_b)；已证残余不得再减。R按固定实物驱动w_b/sum(w_all)分，含其他商品、失败零产出工作及闲置责任。已归目标组件不再扣减或分配。残余负数、未知受益者驱动或正R配零驱动分母均未解，不置零、不用费用或最终Q替代。各分配加明留未结责任须对U。 |  |
| a_goods | goods | 纳入商品系统对每归属的新原件g制造计一次，含原厂包装及失败前序，独立于最终h构型。仅在真实独立成员来源系数及共用范围归属证明可加时才用成员可加来源向量，计数指示量与原生kg/kWh/h向量分开。未开封完整退回保留原尚未结清来源责任至最终归属或终去向；责任转移用配对号转移已有责任，不是新制造。已开封部分原件不能成为新商品，其完整原来源负担留在责任历史，记真实剩余成员及最终接收者。不得按剩余肥料比例拆共用原转换资本负担或把失败g改名为替换g。正共用责任未解即不完整。按声明关联批次汇总原分子，含零产出历史。 |  |
| a_capital | custody; handling; web; auth; capture; settle; cancel; reverse; refund; dispute; road; rail; air; sea; treatment | 依cr_drivers独立处理原生活动A和资源组件X。运行投入用实耗或预留占用暴露，不用寿命比例。整资产资本用真实资产组件质量或整资产来源，以及无量纲暴露/(实际映射容量*可用全寿命时长)，必须有明确括号、真实投用退役寿命证据及全部受益者闲置。不用保修作寿命、不编设备质量。完整设备含原组件，另有日期的真实替换范围才额外计一次，不重复已含打印头机架电池建筑。维护用实测干预量和自身受益者因果运行暴露，同一运行组件不再乘资本比例。 |  |
| a_pack | carton; tape; label; slip | 专用包装直接归属。混装共用包装先测各受益者内容物加直接分配随运包装m_b，仅按m_b/sum(m_all)分共用包装，自身不入自身驱动。供货态制造kg与真实运输废物kg分开：已剥底纸不入载荷。完整标签组件制造含底纸，未用组件、剥离底纸、已取下用过标签及仍附箱标签具有互斥成员路径。子体单独记废物前须从母体扣除，附着胶随实物载体。成品打印来源含验收前全部同来源受益者的基材打印能源资本拒品处理，毛量分配前导出其直接组件。真实正打印资源配零验收产出须留未结责任。复用包装不再新制造，原制造按实际容纳容量*时长除以实际可用容纳容量*全寿命时长分，并保留寿命闲置账。 |  |
| a_coproduct | goods; treatment | 先以真实分表分单元避免分配。在真实硫酸铵回收或其他共用来源门，先归独立可测因果新增或回收量，再仅把不可分残余按该门全部真实共产品干产品质量分，须有配套干湿基检验；披露本PCR质量分配选择及敏感性，不宣称化学因果或AP42授权。副产品不任意零负担，不给替代负担或系统扩展信用，不用费用分配。外部再生材料在真实废物再生转移门后按已证截断：原制造负担留前责任方，新增收集运输准备处理各按真实归属计一次。内部循环不是新外部产品或负废物。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | goods | foreground_record | g/成员/来源/批次/构型; 配方防结块剂; 湿净重毛重皮重kg; 水分w; 检验a及基准; 来源U/D; 原件数; 期初收货再进入转移期末; h/历史 | 每收货发运实物交付及真实退回检查来源批次密封完整成员；用校准秤测毛皮重或可追溯同批原净量记录；取得同批供应方或独立实验室记录，用密封代表批次合样、经基质验证的容量法卡尔费休水分测定并有空白加标回收、以及经校准的铵根硫酸根离子色谱并有标准回收和杂质平衡。记提取稀释温度、原响应校准、干湿基、取样位置时刻及不确定性；不得仅凭单离子推断盐身份。基质干扰或添加剂平衡未解即阻断换算，不可自由改方法。牺牲样品在真实来源门仍纳入。依cr_stock、cr_chem、a_goods核计数及独立组件向量，公开标称量含量不是批次数据。 依cr_goods/cr_source/cr_drivers/a_layers推导A_goods，依cr_final仅一次用A_goods/Q归一化，参考产出1 Item(s)。 | Item(s) | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_custody | retail | custody | foreground_record | 货位场址构型; 半开保管预留区间; 商品废物成员; 容量m3; h; 全受益者; 公用材料排放资本维护X; 来源U/D | 逐事件用收发退扫描及场地映射单元，预留占用重叠先求并集再加；每区间独立计全部服务来源资源。货位原生h和每X依cr_drivers分，完整设备簿及仪表证明存储控制、燃烧温控制冷设备有无。 依cr_source/cr_drivers/a_layers推导A_custody，依cr_final仅一次用A_custody/Q归一化，参考产出1 Item(s)。 | h | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_handling | retail | handling | foreground_record | 人员任务事件责任h; h/g关联; 原始起终; 工位面积时长; 设备资产映射; 材料公用X; 全受益者; U/D | 逐人员事件记真实任务起终，付费预留与任务重叠求并集一次，核班次及闲置责任。匹配工位设备映射暴露，不把人时当机时，独立采完整组件X。 依cr_source/cr_drivers/a_layers推导A_handling，依cr_final仅一次用A_handling/Q归一化，参考产出1 Item(s)。 | h | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_web | retail | web | foreground_record | 请求事件来源构型状态时刻; 响应数; CPU核*s; 存储byte*h; 网络字节及预留带宽*时长; 全受益者; 运行待机寿命X; U/D | 保留去重的真实提供方请求日志并核商家订单状态，不假设每销售一响应。依cr_digital与cr_drivers在真实来源门独立取得完整计算存储网络资源模型，Shopify案例不作资源因子。 依cr_digital/cr_source/cr_drivers/a_layers推导A_web，依cr_final仅一次用A_web/Q归一化，参考产出1 Item(s)。 | Item(s) | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_auth | retail | auth | foreground_record | 操作号类型提供方合同构型状态时刻; 母子尝试; 原h; 操作计数A; 计算存储网络人工原生字段; 独立X及来源U/D; 全受益者 | 逐操作读取真实处理商日志对账单回调及商家核对；区分授权请款结算撤销冲正退款争议，不推断每销售一个。用完整账及功能集证明未发生。独立完整操作来源依cr_digital，全部人工案件处理归handling一次，若已明确纳入该来源则导出互斥部分。 依cr_digital/cr_source/cr_drivers/a_layers推导A_auth，依cr_final仅一次用A_auth/Q归一化，参考产出1 Item(s)。 | Item(s) | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_capture | retail | capture | foreground_record | 操作号类型提供方合同构型状态时刻; 母子尝试; 原h; 操作计数A; 计算存储网络人工原生字段; 独立X及来源U/D; 全受益者 | 逐操作读取真实处理商日志对账单回调及商家核对；区分授权请款结算撤销冲正退款争议，不推断每销售一个。用完整账及功能集证明未发生。独立完整操作来源依cr_digital，全部人工案件处理归handling一次，若已明确纳入该来源则导出互斥部分。 依cr_digital/cr_source/cr_drivers/a_layers推导A_capture，依cr_final仅一次用A_capture/Q归一化，参考产出1 Item(s)。 | Item(s) | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_settle | retail | settle | foreground_record | 操作号类型提供方合同构型状态时刻; 母子尝试; 原h; 操作计数A; 计算存储网络人工原生字段; 独立X及来源U/D; 全受益者 | 逐操作读取真实处理商日志对账单回调及商家核对；区分授权请款结算撤销冲正退款争议，不推断每销售一个。用完整账及功能集证明未发生。独立完整操作来源依cr_digital，全部人工案件处理归handling一次，若已明确纳入该来源则导出互斥部分。 依cr_digital/cr_source/cr_drivers/a_layers推导A_settle，依cr_final仅一次用A_settle/Q归一化，参考产出1 Item(s)。 | Item(s) | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_cancel | retail | cancel | foreground_record | 操作号类型提供方合同构型状态时刻; 母子尝试; 原h; 操作计数A; 计算存储网络人工原生字段; 独立X及来源U/D; 全受益者 | 逐操作读取真实处理商日志对账单回调及商家核对；区分授权请款结算撤销冲正退款争议，不推断每销售一个。用完整账及功能集证明未发生。独立完整操作来源依cr_digital，全部人工案件处理归handling一次，若已明确纳入该来源则导出互斥部分。 依cr_digital/cr_source/cr_drivers/a_layers推导A_cancel，依cr_final仅一次用A_cancel/Q归一化，参考产出1 Item(s)。 | Item(s) | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_reverse | retail | reverse | foreground_record | 操作号类型提供方合同构型状态时刻; 母子尝试; 原h; 操作计数A; 计算存储网络人工原生字段; 独立X及来源U/D; 全受益者 | 逐操作读取真实处理商日志对账单回调及商家核对；区分授权请款结算撤销冲正退款争议，不推断每销售一个。用完整账及功能集证明未发生。独立完整操作来源依cr_digital，全部人工案件处理归handling一次，若已明确纳入该来源则导出互斥部分。 依cr_digital/cr_source/cr_drivers/a_layers推导A_reverse，依cr_final仅一次用A_reverse/Q归一化，参考产出1 Item(s)。 | Item(s) | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_refund | retail | refund | foreground_record | 操作号类型提供方合同构型状态时刻; 母子尝试; 原h; 操作计数A; 计算存储网络人工原生字段; 独立X及来源U/D; 全受益者 | 逐操作读取真实处理商日志对账单回调及商家核对；区分授权请款结算撤销冲正退款争议，不推断每销售一个。用完整账及功能集证明未发生。独立完整操作来源依cr_digital，全部人工案件处理归handling一次，若已明确纳入该来源则导出互斥部分。 依cr_digital/cr_source/cr_drivers/a_layers推导A_refund，依cr_final仅一次用A_refund/Q归一化，参考产出1 Item(s)。 | Item(s) | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_dispute | retail | dispute | foreground_record | 操作号类型提供方合同构型状态时刻; 母子尝试; 原h; 操作计数A; 计算存储网络人工原生字段; 独立X及来源U/D; 全受益者 | 逐操作读取真实处理商日志对账单回调及商家核对；区分授权请款结算撤销冲正退款争议，不推断每销售一个。用完整账及功能集证明未发生。独立完整操作来源依cr_digital，全部人工案件处理归handling一次，若已明确纳入该来源则导出互斥部分。 依cr_digital/cr_source/cr_drivers/a_layers推导A_dispute，依cr_final仅一次用A_dispute/Q归一化，参考产出1 Item(s)。 | Item(s) | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_road | logistics | road | foreground_record | 逐段配对移动运单; 提供方合同构型方式; 起终点; 实测携带t及km; m3; 真实容量; 实际装载; 空载调位; 商品废物危险品接受; 原生A; 独立燃料能源资本维护X; 全载荷 | 每移动采真实运单跟踪及承运逐段行程装载证据。剥底纸后称包裹，记真实距离方式及所有载荷；即使原生实载A=0仍保留空行资源。依cr_transport和cr_drivers把原生t*km与X独立分，不用费用或广告运时代理。 依cr_transport/cr_source/cr_drivers/a_layers推导A_road，依cr_final仅一次用A_road/Q归一化，参考产出1 Item(s)。 | t*km | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_rail | logistics | rail | foreground_record | 逐段配对移动运单; 提供方合同构型方式; 起终点; 实测携带t及km; m3; 真实容量; 实际装载; 空载调位; 商品废物危险品接受; 原生A; 独立燃料能源资本维护X; 全载荷 | 每移动采真实运单跟踪及承运逐段行程装载证据。剥底纸后称包裹，记真实距离方式及所有载荷；即使原生实载A=0仍保留空行资源。依cr_transport和cr_drivers把原生t*km与X独立分，不用费用或广告运时代理。 依cr_transport/cr_source/cr_drivers/a_layers推导A_rail，依cr_final仅一次用A_rail/Q归一化，参考产出1 Item(s)。 | t*km | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_air | logistics | air | foreground_record | 逐段配对移动运单; 提供方合同构型方式; 起终点; 实测携带t及km; m3; 真实容量; 实际装载; 空载调位; 商品废物危险品接受; 原生A; 独立燃料能源资本维护X; 全载荷 | 每移动采真实运单跟踪及承运逐段行程装载证据。剥底纸后称包裹，记真实距离方式及所有载荷；即使原生实载A=0仍保留空行资源。依cr_transport和cr_drivers把原生t*km与X独立分，不用费用或广告运时代理。 依cr_transport/cr_source/cr_drivers/a_layers推导A_air，依cr_final仅一次用A_air/Q归一化，参考产出1 Item(s)。 | t*km | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_sea | logistics | sea | foreground_record | 逐段配对移动运单; 提供方合同构型方式; 起终点; 实测携带t及km; m3; 真实容量; 实际装载; 空载调位; 商品废物危险品接受; 原生A; 独立燃料能源资本维护X; 全载荷 | 每移动采真实运单跟踪及承运逐段行程装载证据。剥底纸后称包裹，记真实距离方式及所有载荷；即使原生实载A=0仍保留空行资源。依cr_transport和cr_drivers把原生t*km与X独立分，不用费用或广告运时代理。 依cr_transport/cr_source/cr_drivers/a_layers推导A_sea，依cr_final仅一次用A_sea/Q归一化，参考产出1 Item(s)。 | t*km | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_carton | retail | carton | foreground_record | 来源组件成员及实际组成; 供应方成品验收门; 供货kg; 随运kg; 底纸附着子体kg; 收用拒品再进入转移库存; 专用共用受益者; 打印资源模型U/D | 成品验收及每准备重印退回事件用校准秤测同态材料及每剥离成员，依a_pack与cr_packing核库存及验收前后打印拒品完整归属。未知构造或自营打印来源即未解，不置零或编造成品材料。 依cr_packing/cr_source/cr_drivers/a_layers推导A_carton，依cr_final仅一次用A_carton/Q归一化，参考产出1 Item(s)。 | kg | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_tape | retail | tape | foreground_record | 来源组件成员及实际组成; 供应方成品验收门; 供货kg; 随运kg; 底纸附着子体kg; 收用拒品再进入转移库存; 专用共用受益者; 打印资源模型U/D | 成品验收及每准备重印退回事件用校准秤测同态材料及每剥离成员，依a_pack与cr_packing核库存及验收前后打印拒品完整归属。未知构造或自营打印来源即未解，不置零或编造成品材料。 依cr_packing/cr_source/cr_drivers/a_layers推导A_tape，依cr_final仅一次用A_tape/Q归一化，参考产出1 Item(s)。 | kg | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_label | retail | label | foreground_record | 来源组件成员及实际组成; 供应方成品验收门; 供货kg; 随运kg; 底纸附着子体kg; 收用拒品再进入转移库存; 专用共用受益者; 打印资源模型U/D | 成品验收及每准备重印退回事件用校准秤测同态材料及每剥离成员，依a_pack与cr_packing核库存及验收前后打印拒品完整归属。未知构造或自营打印来源即未解，不置零或编造成品材料。 依cr_packing/cr_source/cr_drivers/a_layers推导A_label，依cr_final仅一次用A_label/Q归一化，参考产出1 Item(s)。 | kg | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_slip | retail | slip | foreground_record | 来源组件成员及实际组成; 供应方成品验收门; 供货kg; 随运kg; 底纸附着子体kg; 收用拒品再进入转移库存; 专用共用受益者; 打印资源模型U/D | 成品验收及每准备重印退回事件用校准秤测同态材料及每剥离成员，依a_pack与cr_packing核库存及验收前后打印拒品完整归属。未知构造或自营打印来源即未解，不置零或编造成品材料。 依cr_packing/cr_source/cr_drivers/a_layers推导A_slip，依cr_final仅一次用A_slip/Q归一化，参考产出1 Item(s)。 | kg | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_waste_fert | retail | waste_fert | foreground_record | 原点g来源成员载体; 实际组成湿kg水; 新产生G; 外部再进入E; 期初O; 期末C; 交出H; 接收方退回R; 配对转移; 真实去向 | 产生持有交出及真实退回时称互斥实物载体成员，保留实际保管及匹配接收证据。依cr_waste与cr_chem处理，不从退款推断处置，不在再进入时记负废物。 依cr_waste/cr_source/cr_drivers/a_layers推导A_waste_fert，依cr_final仅一次用A_waste_fert/Q归一化，参考产出1 Item(s)。 | kg | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_treat_fert | treatment | treat_fert | foreground_record | 接收方阶段技术许可范围; 原载体成员号; 净接受kg; 持有库存; 实际处理P kg; 拒品退回; 运行时长容量; 全独立资源资本维护排放X; 全受益者; U/D | 取得真实阶段收退库存运行处理记录，按载体组成技术独立核实完整资源来源，依cr_waste和固定cr_drivers对账。每阶段运输唯一归属，不用泛处理费因子、不把未处理接受量作处理、不对同阶段退回废物再处理一次。 依cr_treatment/cr_source/cr_drivers/a_layers推导A_treat_fert，依cr_final仅一次用A_treat_fert/Q归一化，参考产出1 Item(s)。 | kg | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_waste_original | retail | waste_original | foreground_record | 原点g来源成员载体; 实际组成湿kg水; 新产生G; 外部再进入E; 期初O; 期末C; 交出H; 接收方退回R; 配对转移; 真实去向 | 产生持有交出及真实退回时称互斥实物载体成员，保留实际保管及匹配接收证据。依cr_waste与cr_chem处理，不从退款推断处置，不在再进入时记负废物。 依cr_waste/cr_source/cr_drivers/a_layers推导A_waste_original，依cr_final仅一次用A_waste_original/Q归一化，参考产出1 Item(s)。 | kg | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_treat_original | treatment | treat_original | foreground_record | 接收方阶段技术许可范围; 原载体成员号; 净接受kg; 持有库存; 实际处理P kg; 拒品退回; 运行时长容量; 全独立资源资本维护排放X; 全受益者; U/D | 取得真实阶段收退库存运行处理记录，按载体组成技术独立核实完整资源来源，依cr_waste和固定cr_drivers对账。每阶段运输唯一归属，不用泛处理费因子、不把未处理接受量作处理、不对同阶段退回废物再处理一次。 依cr_treatment/cr_source/cr_drivers/a_layers推导A_treat_original，依cr_final仅一次用A_treat_original/Q归一化，参考产出1 Item(s)。 | kg | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_waste_carton | retail | waste_carton | foreground_record | 原点g来源成员载体; 实际组成湿kg水; 新产生G; 外部再进入E; 期初O; 期末C; 交出H; 接收方退回R; 配对转移; 真实去向 | 产生持有交出及真实退回时称互斥实物载体成员，保留实际保管及匹配接收证据。依cr_waste与cr_chem处理，不从退款推断处置，不在再进入时记负废物。 依cr_waste/cr_source/cr_drivers/a_layers推导A_waste_carton，依cr_final仅一次用A_waste_carton/Q归一化，参考产出1 Item(s)。 | kg | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_treat_carton | treatment | treat_carton | foreground_record | 接收方阶段技术许可范围; 原载体成员号; 净接受kg; 持有库存; 实际处理P kg; 拒品退回; 运行时长容量; 全独立资源资本维护排放X; 全受益者; U/D | 取得真实阶段收退库存运行处理记录，按载体组成技术独立核实完整资源来源，依cr_waste和固定cr_drivers对账。每阶段运输唯一归属，不用泛处理费因子、不把未处理接受量作处理、不对同阶段退回废物再处理一次。 依cr_treatment/cr_source/cr_drivers/a_layers推导A_treat_carton，依cr_final仅一次用A_treat_carton/Q归一化，参考产出1 Item(s)。 | kg | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_waste_tape | retail | waste_tape | foreground_record | 原点g来源成员载体; 实际组成湿kg水; 新产生G; 外部再进入E; 期初O; 期末C; 交出H; 接收方退回R; 配对转移; 真实去向 | 产生持有交出及真实退回时称互斥实物载体成员，保留实际保管及匹配接收证据。依cr_waste与cr_chem处理，不从退款推断处置，不在再进入时记负废物。 依cr_waste/cr_source/cr_drivers/a_layers推导A_waste_tape，依cr_final仅一次用A_waste_tape/Q归一化，参考产出1 Item(s)。 | kg | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_treat_tape | treatment | treat_tape | foreground_record | 接收方阶段技术许可范围; 原载体成员号; 净接受kg; 持有库存; 实际处理P kg; 拒品退回; 运行时长容量; 全独立资源资本维护排放X; 全受益者; U/D | 取得真实阶段收退库存运行处理记录，按载体组成技术独立核实完整资源来源，依cr_waste和固定cr_drivers对账。每阶段运输唯一归属，不用泛处理费因子、不把未处理接受量作处理、不对同阶段退回废物再处理一次。 依cr_treatment/cr_source/cr_drivers/a_layers推导A_treat_tape，依cr_final仅一次用A_treat_tape/Q归一化，参考产出1 Item(s)。 | kg | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_waste_liner | retail | waste_liner | foreground_record | 原点g来源成员载体; 实际组成湿kg水; 新产生G; 外部再进入E; 期初O; 期末C; 交出H; 接收方退回R; 配对转移; 真实去向 | 产生持有交出及真实退回时称互斥实物载体成员，保留实际保管及匹配接收证据。依cr_waste与cr_chem处理，不从退款推断处置，不在再进入时记负废物。 依cr_waste/cr_source/cr_drivers/a_layers推导A_waste_liner，依cr_final仅一次用A_waste_liner/Q归一化，参考产出1 Item(s)。 | kg | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_treat_liner | treatment | treat_liner | foreground_record | 接收方阶段技术许可范围; 原载体成员号; 净接受kg; 持有库存; 实际处理P kg; 拒品退回; 运行时长容量; 全独立资源资本维护排放X; 全受益者; U/D | 取得真实阶段收退库存运行处理记录，按载体组成技术独立核实完整资源来源，依cr_waste和固定cr_drivers对账。每阶段运输唯一归属，不用泛处理费因子、不把未处理接受量作处理、不对同阶段退回废物再处理一次。 依cr_treatment/cr_source/cr_drivers/a_layers推导A_treat_liner，依cr_final仅一次用A_treat_liner/Q归一化，参考产出1 Item(s)。 | kg | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_waste_label | retail | waste_label | foreground_record | 原点g来源成员载体; 实际组成湿kg水; 新产生G; 外部再进入E; 期初O; 期末C; 交出H; 接收方退回R; 配对转移; 真实去向 | 产生持有交出及真实退回时称互斥实物载体成员，保留实际保管及匹配接收证据。依cr_waste与cr_chem处理，不从退款推断处置，不在再进入时记负废物。 依cr_waste/cr_source/cr_drivers/a_layers推导A_waste_label，依cr_final仅一次用A_waste_label/Q归一化，参考产出1 Item(s)。 | kg | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_treat_label | treatment | treat_label | foreground_record | 接收方阶段技术许可范围; 原载体成员号; 净接受kg; 持有库存; 实际处理P kg; 拒品退回; 运行时长容量; 全独立资源资本维护排放X; 全受益者; U/D | 取得真实阶段收退库存运行处理记录，按载体组成技术独立核实完整资源来源，依cr_waste和固定cr_drivers对账。每阶段运输唯一归属，不用泛处理费因子、不把未处理接受量作处理、不对同阶段退回废物再处理一次。 依cr_treatment/cr_source/cr_drivers/a_layers推导A_treat_label，依cr_final仅一次用A_treat_label/Q归一化，参考产出1 Item(s)。 | kg | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_waste_assembly | retail | waste_assembly | foreground_record | 原点g来源成员载体; 实际组成湿kg水; 新产生G; 外部再进入E; 期初O; 期末C; 交出H; 接收方退回R; 配对转移; 真实去向 | 产生持有交出及真实退回时称互斥实物载体成员，保留实际保管及匹配接收证据。依cr_waste与cr_chem处理，不从退款推断处置，不在再进入时记负废物。 依cr_waste/cr_source/cr_drivers/a_layers推导A_waste_assembly，依cr_final仅一次用A_waste_assembly/Q归一化，参考产出1 Item(s)。 | kg | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_treat_assembly | treatment | treat_assembly | foreground_record | 接收方阶段技术许可范围; 原载体成员号; 净接受kg; 持有库存; 实际处理P kg; 拒品退回; 运行时长容量; 全独立资源资本维护排放X; 全受益者; U/D | 取得真实阶段收退库存运行处理记录，按载体组成技术独立核实完整资源来源，依cr_waste和固定cr_drivers对账。每阶段运输唯一归属，不用泛处理费因子、不把未处理接受量作处理、不对同阶段退回废物再处理一次。 依cr_treatment/cr_source/cr_drivers/a_layers推导A_treat_assembly，依cr_final仅一次用A_treat_assembly/Q归一化，参考产出1 Item(s)。 | kg | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_waste_slip | retail | waste_slip | foreground_record | 原点g来源成员载体; 实际组成湿kg水; 新产生G; 外部再进入E; 期初O; 期末C; 交出H; 接收方退回R; 配对转移; 真实去向 | 产生持有交出及真实退回时称互斥实物载体成员，保留实际保管及匹配接收证据。依cr_waste与cr_chem处理，不从退款推断处置，不在再进入时记负废物。 依cr_waste/cr_source/cr_drivers/a_layers推导A_waste_slip，依cr_final仅一次用A_waste_slip/Q归一化，参考产出1 Item(s)。 | kg | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_treat_slip | treatment | treat_slip | foreground_record | 接收方阶段技术许可范围; 原载体成员号; 净接受kg; 持有库存; 实际处理P kg; 拒品退回; 运行时长容量; 全独立资源资本维护排放X; 全受益者; U/D | 取得真实阶段收退库存运行处理记录，按载体组成技术独立核实完整资源来源，依cr_waste和固定cr_drivers对账。每阶段运输唯一归属，不用泛处理费因子、不把未处理接受量作处理、不对同阶段退回废物再处理一次。 依cr_treatment/cr_source/cr_drivers/a_layers推导A_treat_slip，依cr_final仅一次用A_treat_slip/Q归一化，参考产出1 Item(s)。 | kg | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_dust | retail | dust | foreground_record | 撒漏取样来源批次时刻; 封闭条件分室; 采样气体体积温压; 颗粒浓度组成粒径; 捕集质量; 背景; 干湿基 | 以校准空气采样或经验证撒漏捕集物料平衡配组成及不确定性量化真实释放，区分收集固体残余与环境空气排放。完整密闭路线须完整事故及捕集记录支持未发生。SDS危害描述或AP42干燥因子不证明零售排放。 依cr_emissions/cr_source/cr_drivers/a_layers推导A_dust，依cr_final仅一次用A_dust/Q归一化，参考产出1 Item(s)。 | kg | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |
| cp_retail_service | retail | retail_service | foreground_record | h/最终构型; 原g成员号; 实物放行符合性; 接受政策版本时钟时区; 索赔退款替换闭合; Q; 后续版本历史 | 在b_clock闭合时关联订单实物交付符合性及全部关联历史，仅在满足b_gates履约时计h一次。保留全部其他耗资源历史含Q=0，退款本身既不证明实物去向也不自动取消资格。 依cr_final/cr_source/cr_drivers/a_layers推导A_retail_service，依cr_final仅一次用A_retail_service/Q归一化，参考产出1 Item(s)。 | Item(s) | 每真实事件区间批次来源及每适用阶段，保留表计区间。 | 完整预先固定批次，依b_clock修订后续原历史。 | 实际责任场址提供方家庭退回任务及每来源层全部受益者。 | 每参考流 | 原来源版本哈希、校准表计秤及不确定性、完整原日志库存受益者证据，证明发生或未发生，未知不作零。 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| cr_final | 所有清单行 | 逐来源分层及原生交换，A为归属原生活动，X_k为独立推导来源组件，Q为最终履约h数。保留原来源f_s[k]=U_s[k]/D_s、n=A/Q、目标交换q=A/Q；X_k为最终目标已归属资源组件，不是另一个未分配来源总量。其精确匹配系数为X_k/A；仅A>0且原生范围相同时组件结果为(X_k/A)*(A/Q)，恰计一次。原上游U_s/D_s仅在X_k内部用于其真实原生组件量，不再给X_k乘整提供方因子或并加平行完整来源结果。A不乘资本寿命或资源比例。Q=0不除法，每个正原分子进入规范批次sum(原归属分子)/sum(Q)，含零Q分层。正资源且A=0不能因显示比率删掉，直接保留X_k/Q及其因果待机空行历史。Q总数为0无单位结果。组合诊断须披露构成，不暗示不同容量含量权益功能等价。参考产出恰为每参考流1 Item(s)，其他行为A/Q。 | A; X_k; U_s; D_s; Q; cp_retail_service | 每最终参考流原生交换及独立来源向量结果 |  |
| cr_source | 所有清单行 | cr_final前依a_layers和固定驱动从原记录推导每精确来源原生A，取得匹配实际来源模型原U及独立观测原生分母D，须同构型状态门时段单位。完整来源含明确运行待机资本维护拒品处理范围、原子子交换清单及完整全受益者证据。自营须真实责任方来源模型，合同服务须真实同合同服务及原生表计范围。有界服务卡不能省来源子清单或后选方法。不同来源D不以泛事件费用小时代替。记录另一行已含范围，导出一次并剔除重复组件。D<=0而来源有正负担即未解，不是零因子。 | 全部采集协议; 来源U; 来源D; a_layers; cr_drivers | 精确原生A及完整同来源独立资源模型 |  |
| cr_drivers | 所有清单行 | 采集前固定逐组件驱动。保管原生货位h用真实半开占用预留单元区间，共用货位容量资源用映射m3*h。人工原生h用唯一人员任务预留并集，工位运行资源用实际服务m2*h，设备用其映射运行h。数字运行用实测物理核*s、实际存储byte*h及传输字节；待机分别用预留映射物理核*h、预留存储byte*h和预留带宽*时长。须真实虚实映射，不假定1vCPU=1核。运输原生实载t*km独立，运行X用实际段车辆能源公里时长，再按全受益者占用容量份额先定义r_b=max(m_b/M容量,v_b/V容量)，再以w_b=r_b/sum(r_all)分，真实容量装载及空行因果受益者，不编载荷。处理原生A为实际处理kg，运行X用实测运行吞吐再按同技术真实处理干质量份额分；待机容量用预留kg/h*时长。资产资本用真实映射容量*时长及a_capital。重叠预留与占用子集求并集，仅加未预留占用，保留闲置责任。不把任务预留闲置重复加，不把存储byte*h用于计算网络或全部资产。 | 真实区间; 组件原生表计; 映射; 容量; 受益者; a_layers; a_capital | 量纲闭合的独立原生活动A及组件X |  |
| cr_stock | goods; retail_service | 逐互斥保管门核原件计数O+新收货+外部再进入+内部转入=实物放行+供应方再生废物转出+内部转出+C。内部配对移动在批次抵消；仅真实外部门发生外部再进入，不是新制造。仓库承运和暂收人保管互斥，合格放行即结束库存，无须后续普通消耗处置记录。另对每原生来源组件向量核V期初+V新+V转入=V归h+V终转移+V剩余+V未结责任。完整原件计数账仅接纳真实完整原件；退回部分或开封成员进入独立实物成员质量账，不作一个新完整原件。原件计数指示量不与kg/kWh向量相加；部分退回成员批次来源保留原性质。实物成员比例本身不分共用原负担。真实替换可履h一次，重复发运不是新权益。 | cp_goods; cp_retail_service; 原件成员账; 来源向量 | 独立带符号计数成员及原生向量平衡 |  |
| cr_chem | goods; waste_fert; waste_original; dust | 实测到货态肥料净量m_wet=整件毛重减同态皮重。配套代表样水分质量分数w下m_dry=m_wet*(1-w)。干基组分检验a_dry得m_component=m_dry*a_dry；到货基a_wet得m_component=m_wet*a_wet，二者绝不同时乘。记录采样方法温度时刻及全组成合计不确定性。吸湿增减及吸入水与商品损失转移分开。堆积密度随颗粒堆积，不是真密度，不用SDS例值把体积转质量。接收方溶液清洗分别记真实温度溶液质量和实测溶质质量分数，m_solute=m_solution*c；供应溶液因子和溶质因子属替代原生匹配路径，不重复。肥料N/S分析描述养分，不是第二实物产出或实测排放。未知水分添加剂浓度非零；化合物换算须真实化学计量及检验，不对整混合物模型再乘组分比例。 | cp_goods; cp_waste_fert; cp_waste_original; cp_dust; 匹配实验室检验; 皮重; 水分 | 同态干湿组分原生量及来源匹配 | gw-sds |
| cr_goods | goods | A_goods为从每原来源g提用的真实完整原构型数，保留原内容物和包装系数，不是Q或资源向量kg。匹配真实整原件D，或依cr_chem与原材料系数把真实每湿干kg成分来源转换，原包装用真实完整来源，共用转换范围依a_coproduct和a_goods。不假定半袋因子，不在完整来源外再计原盐及原包装。最终Q前跟踪失败持有转移和未结来源责任。 | cp_goods; cr_chem; cr_stock; 原来源系数 | 原计数原生A及独立匹配资源向量 |  |
| cr_digital | web; auth; capture; settle; cancel; reverse; refund; dispute | 逐真实动作来源构型状态去重计原生事件，含全部失败重试撤销；事件按h直接归，仅已独立证明共用操作残余依a_layers按完整真实操作数分。不对A作资本调整。依cr_drivers独立推导计算存储网络运行待机X，同提供方不同操作合同不得复用泛因子。零事件预留待机资源及人工场地支持保留自身量纲；提供方已含人工须从handling导出防重复。正X而事件A为零保留直接归属待机责任，不认不存在或编事件。 | cp_web; cp_auth; cp_capture; cp_settle; cp_cancel; cp_reverse; cp_refund; cp_dispute; 真实完整提供方模型 | 操作原生A独立于完整数字组件X |  |
| cr_transport | road; rail; air; sea | 逐真实实载段A=sum(归属实测货物kg/1000*实际km)，仅计该段实际携带成员。原生A保留方式构型且不乘寿命比例。独立运行待机空行资本维护X用cr_drivers、匹配来源U/D及所有载荷。共用包裹包装先依a_pack再算货重，剥下底纸留原点，真实随运湿物纳入。完整车辆来源在声明范围内含自身燃料上游排放维护资本，显式段模型只补缺失一次。无实载t*km的空行或失败行程仍在cr_final留资源分子，不编t*km或删掉。配对出返移动与原供应来源运输不可重叠。 | cp_road; cp_rail; cp_air; cp_sea; 真实段质量距离; cr_drivers | 原生实载t*km活动A与独立来源X |  |
| cr_packing | carton; tape; label; slip | A_material为归属真实供货态提用消耗kg，含拒品及失败准备，来自期初+收货+真实再进入+转入-期末-转出，未用来源责任另留。用a_pack直归共用分配及完整原U/D打印门。复用改变制造归属，不改变实物随运质量；实测水分状态决定来源换算。不同时计整组件与组成制造。自营成品打印子模型用真实基材涂层打印资源及验收前拒品处理，有日期成品验收后前景废物才另计。 | cp_carton; cp_tape; cp_label; cp_slip; 带符号材料库存; a_pack | 供货态原生A与随运废物状态分开 |  |
| cr_waste | 所有清单行 | 每精确原点成员载体状态流，零售保管平衡为O+新产生G+外部再进入E+转入=C+毛交出H-接收方退回R+转出，配套时段及干湿基。E排除已由R表示的接收方退回，每次接收方退回仅记R，不再记E或G；其他真实外部门再进入才记E。内部转移抵消，持有库存不是G或交出。每个废物输出行A_waste为依a_layers归属后跨其声明外保管门的净向外交出质量H-R，不是新产生G或持有库存C；带符号退回修正须回到原历史，不产生新的负处置信用。正持有废物保留原商品及保管资源责任，真实去向未明前不能终结。净接受H-R不是已处理P。接收方阶段O_r+净入料+转入=C_r+真实处理P+后续未处理或拒品转出，处理产物残余另核；同阶段R不能再处理，真正后续新阶段须独立门。保留每原实物来源保管号。完整污染载体含附着残余，取下子体须先扣除再另列。新增清洗漂洗在接收方模型建立实际化学具体液体水交换，不能零资源或作为另一个固体残余量。不从财务事件推断去向或给泛回收信用。 | 全部废物处理协议; O; G; E; C; H; R; P; 配对转移 | 带符号真实载体成员平衡及阶段已处理质量 |  |
| cr_treatment | 所有清单行 | 处理A为精确接收载体配方状态真实处理kg P，不是毛发出、接受或产生kg。组件X依cr_drivers按真实运行吞吐、技术干质量份额、待机资本驱动独立推导，含真实接收方资源水排放再生产品残余及全受益者。已知危险湿化学状态变化须自身精确接收方来源及原子子交换，不代用普通干净包装。未知真实处理未结，不作避免处置、泛焚烧或再进入再处理。依cr_final归一化一次。 | 真实处理协议; P; 完整接收方U/D; cr_drivers; cr_waste | 真实处理原生A及独立接收方组件X |  |
| cr_emissions | dust | 用实测浓度乘同态采样气体体积减匹配背景，实际采样回收及颗粒化学物种比例只用一次；或对该事故已验证的独立损失减捕集平衡。温压水分修正仅用于声明实测基准，不再修正一次。肥料损失kg不全是空气中硫酸铵，须证粒径真实化学比例及分室。捕集固体归废物一次，环境排放按实际介质一次，不同时计全损失与组分排放。SDS危害限值、养分或历史干燥控制因子不作观测零售排放。 | cp_dust; 气体采样基准; 化学分析; 撒漏捕集平衡 | 实际介质特定颗粒kg | epa-as; gw-sds |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | 所有清单行 | 每具体行实例均未绑定，直到精确官方直接响应及凭证哈希身份证据同时确认正式中英文名、状态类型、状态构型、属性单位及分室。最终h变化仍保留逐实例来源g，计数属性单位组支持不绑定具体流。manifest全部未解名称方向单位协议同步。 | 逐来源实例真实官方数据集响应及凭证、哈希审计和同物件比较 |
| dq_complete | 所有清单行 | 按真实门及频次采全部规定原始字段方法，校准秤仪表并保留实验室不确定性、全受益者闭合、原生A与X、完整原制造包装及提供方模型、库存废物实物去向证据。未知量来源门配方工序发生或接收方非零。用完整资产构型日志事故覆盖证明未发生；正缺失组件保留未结并阻断完整数值数据集。方法归属在此固定，未来真实数值及各方可后采。 | 完整原始协议、校准实验室记录、提供方资源账、配对移动接收记录及不确定性覆盖表 |
| dq_sources | 所有清单行 | 使用精确来源版次URL门状态构型及真实完整U/D，一手商品SDS政策案例仅证所述事实，不证明行业含量承运接受化学完整实测量来源LCI或法律安全认证。AP42历史工艺因子不识别实际路线或实测释放。诚实披露质量分配截断选择及敏感性、全部未绑来源缺口及候选成熟度。 | 一手原件版次哈希、同范围比较、来源组件边界及披露限制 |
| dq_projection | 所有清单行 | 正常生成structured及官方指引必须保留全部受支持边界分配清单协议计算质量来源义务及继承上下文。解析两种真实Markdown源，核完整rule/inputs/output、requirement/evidence及来源type/reference/used_for整格非空且等于实源格。比较双语物件、同时条件、必须仅当否定、单位公式门排除及全部卡协议号，仅ID数量哈希不证明翻译或业务完整。 | 两种实源解析、正常投影及官方核心指引完整字段比较 |

## 9. 校验规则

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| v_qualifiers | 所有清单行 | 第3节每必需限定必须明确列入数据集元数据过程参考流商品说明字段。b_class、b_exclude、b_gates、b_clock、b_manufacture、b_route、b_pack、b_examples、cr_final及受支持画像将全部实质身份功能要求带入机器指引。遗漏限定或来源实例即不完整。 |  |
| v_balance | 所有清单行 | 要求完整有限计量及全部带符号原计数成员来源向量废物阶段平衡、完整来源受益者闲置寿命闭合和一次最终Q归一化。拒绝未知作零、来源组件或附着内容重复、A乘寿命比例、漏失败零Q空行待机负担及改原身份。每真实工序来源范围须纳入或证未发生；未处理状态构型须扩展，不得完整结论。 |  |
| v_status | 所有清单行 | 核完整双语源投影指引义务、真实一手适用及逐实例未绑完成。候选已撰方法及对齐翻译仅记录作者工作，不是独立科学翻译评审、合规或发布。pcr:check通过仅是有限一致性证据，不是方法批准。 |  |

## 10. 发布数据集画像

| Field | Value |
| --- | --- |
| dataset_role | 纳入商品的前景零售方法 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅全部来源身份数值及最终权益条件满足的完整同类构型路线数据集。 |
| excluded_use | 排除尿素、硝酸铵、NPK或农药配方、多活性肥料的有意混配、液体溶液散装分装、零售商造粒混配稀释、批发门店柜台提货、田间施用、养分效果以及正常顾客使用或下游包装处置。已开封破损部分消耗且有责任的退回仍留在原历史及实际退回废物路线，不得成为新的密封参考产出。b_pack以外新商品包装工序构造须先撰写扩展，才能完整计算。 |
| required_metadata | 最终权益h和原来源g/成员/批次号; 实际硫酸铵配方及防结块剂身份; 干湿基检验及实际包装质量; 标称净量及完整原构型; 原制造共产品路线及原包装物料清单; 实际供应方来源门及D; 网络渠道及接受的合同版本; 发运密封数量到货合格实物放行证据; 实际承运方式危险品接受及逐段历史; 适用政策触发时长日历时区及截止索赔闭合; 全受益者及原生A/资源X/来源U与D; 退回退款替换及成员去向; 纳入商品范围及未解条件 |
| required_quality_disclosure | 候选范围、实际来源模型完整性及U/D、全部未绑交换实例、原g最终h关系、零产出历史、政策截止后续版本、检验水分不确定性、实际承运接收方、固定分配截断及敏感性，不声称合规或功能等价。 |
| update_trigger | 配方来源状态包装路线提供方政策变化、新责任事件、身份来源库存检查失败或证据修订须更新原历史，超范围则扩展。 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc62372 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62372 | 层级6/62/623/6237/62372及346组商品支持更窄肥料网络零售，不是完整叶覆盖。 |
| gw-product | standard | https://www.greenwaybiotech.com/products/ammonium-sulfate-21-0-0-fertilizer | 真实多规格固体肥料销售、案例养分、可能两袋及防结块披露限制，不作全类数值默认。 |
| gw-sds | handbook | https://cdn.shopify.com/s/files/1/0850/0900/files/Ammonium_Sulfate_21-0-0_SDS_Greenway_Biotech.pdf?v=1770091516 | 2026年2月2日v2固体CAS配方吸湿操作运输案例，不推出纯盐、批次含量或普遍合规。 |
| gw-shipping | standard | https://www.greenwaybiotech.com/policies/shipping-policy | 实际商家履约跟踪破损遗失及方式限制案例，仍须真实逐段接受证据。 |
| gw-returns | standard | https://www.greenwaybiotech.com/policies/refund-policy | 实际商家90天通知、开封部分无需退回退款、返运及替换撤销，仅为案例。 |
| gw-terms | standard | https://www.greenwaybiotech.com/policies/terms-of-service | 2026年9月22日商家网店Shopify订单接受政策合同，不是交易或数字资源证明。 |
| epa-as | official_guidance | https://www.epa.gov/sites/default/files/2020-09/documents/8.4_ammonium_sulfate.pdf | AP42第8.4节1993年7月及1995年1月重排第1至3页，仅真实路线结晶干燥回流排放区别，不采用历史因子或水分防结块比例。 |

