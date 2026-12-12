---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-tobacco-products
status: candidate
content_maturity: authored_methodology
language: zh-CN
sync_with: pcr.en-US.md
---

# 含货物负担的原厂密封机制卷烟整包自动售货零售

## 1. 范围与适用性

机制可燃烟草卷烟以完整原厂密封消费包装，经自动售货交付最终消费者。本可复用类别跨品牌、卷烟长度、有滤嘴/无滤嘴结构、配方、每包支数和包装材料。配置g固定实际配方/结构、每包支数、含封口/薄膜的完整包装BOM、批次、供应者、规定保管条件及售货通道适配性。分别发布g；一包是一次服务发生，不表示跨配置相同烟草质量、吸烟功能或健康/环境等价。密封消费包装确定计数交付及原始上游向量；自动售货确定待机电耗、设备可用性、补货及年龄核验边界。不以任意支数、尺寸、材料或品牌限定准入。

排除散烟草、雪茄、加热烟草烟支、电子烟液、尼古丁袋、草本卷烟、零售制造/改装、网络/邮购配送和店铺柜台销售。消费者出行、吸烟、烟雾暴露和保留烟包的消费端处置不在边界内，须突出披露该下游排除。零售方负责的损坏/召回库存及退货仍在内。准入须证明实际地点/时期的自动售货路线及年龄核验方式合法且运行；本PCR不授予销售许可。FDA资料仅说明特定司法辖区的仅成人场所限制，不是全球年龄或每包支数默认值。2026年3月后taspo不可用，历史系统证据不能验证后续交易。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-tobacco-products |
| classification_refs | CPC 3.0 62428; narrower |
| covered_products | 机制可燃烟草卷烟以完整原厂密封消费包装，经自动售货交付最终消费者。本可复用类别跨品牌、卷烟长度、有滤嘴/无滤嘴结构、配方、每包支数和包装材料。配置g固定实际配方/结构、每包支数、含封口/薄膜的完整包装BOM、批次、供应者、规定保管条件及售货通道适配性。分别发布g；一包是一次服务发生，不表示跨配置相同烟草质量、吸烟功能或健康/环境等价。密封消费包装确定计数交付及原始上游向量；自动售货确定待机电耗、设备可用性、补货及年龄核验边界。不以任意支数、尺寸、材料或品牌限定准入。 |
| excluded_products | 排除散烟草、雪茄、加热烟草烟支、电子烟液、尼古丁袋、草本卷烟、零售制造/改装、网络/邮购配送和店铺柜台销售。消费者出行、吸烟、烟雾暴露和保留烟包的消费端处置不在边界内，须突出披露该下游排除。零售方负责的损坏/召回库存及退货仍在内。准入须证明实际地点/时期的自动售货路线及年龄核验方式合法且运行；本PCR不授予销售许可。FDA资料仅说明特定司法辖区的仅成人场所限制，不是全球年龄或每包支数默认值。2026年3月后taspo不可用，历史系统证据不能验证后续交易。 |
| representative_product | 实际g的原密封消费包装，不固定品牌/支数 |
| production_route | 收货/储存/补货/自动售货/索赔及终态闭合 |
| market_state | 未开启完整可燃卷烟消费包装 |


## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 含货物负担的原厂密封机制卷烟整包自动售货零售 |
| How much | 1 Item(s) |
| How well | 按c_q实物保留一份合格原权益，不宣称健康收益或等吸烟功能 |
| How long or cycle | 声明完整组至索赔及终态关闭 |
| reference_flow_link | retail |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 最终保留密封卷烟包自动售货交付服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | g；实际每包支数、配方/结构/BOM；批次/供应者；原密封状态；储存历程；设备/通道及年龄/支付方法；地点/时期/当期路线许可；组/索赔窗口；Q；原向量；全部来源关口/本征D；运输及资本驱动；废物终态；下游吸烟/处置排除；身份/数据/界限不确定性 |


## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_reference | retail | 件数 | Item(s) | 一份保留完整包交付权益，按c_q。计数不转换烟草kg，不建立跨g等价。 |
| m_native | all inventory rows |  |  | 保留本征量，每参考流仅归一化一次。1000 kg=1 t；3600 s=1 h；8760 h=1报告a。烟草kg、烟支kg及完整包毛kg为不同实测字段，湿干换算仅用实际水质量分数。 |


## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 货物从摇篮至供应发运加责任售货 |
| starting_condition_role | 含货物零售服务 |
| product_classification_scope | CPC3.0 62428; narrower |
| recursive_input_rule | 不递归投入最终零售；移交携带原来源向量 |
| upstream_dataset_requirement | 准确配置及遵守a_upstream的来源B/D |
| disclosure | 全部参考限定、缺口及下游排除 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_scope | vend | 机制可燃烟草卷烟以完整原厂密封消费包装，经自动售货交付最终消费者。本可复用类别跨品牌、卷烟长度、有滤嘴/无滤嘴结构、配方、每包支数和包装材料。配置g固定实际配方/结构、每包支数、含封口/薄膜的完整包装BOM、批次、供应者、规定保管条件及售货通道适配性。分别发布g；一包是一次服务发生，不表示跨配置相同烟草质量、吸烟功能或健康/环境等价。密封消费包装确定计数交付及原始上游向量；自动售货确定待机电耗、设备可用性、补货及年龄核验边界。不以任意支数、尺寸、材料或品牌限定准入。 排除散烟草、雪茄、加热烟草烟支、电子烟液、尼古丁袋、草本卷烟、零售制造/改装、网络/邮购配送和店铺柜台销售。消费者出行、吸烟、烟雾暴露和保留烟包的消费端处置不在边界内，须突出披露该下游排除。零售方负责的损坏/召回库存及退货仍在内。准入须证明实际地点/时期的自动售货路线及年龄核验方式合法且运行；本PCR不授予销售许可。FDA资料仅说明特定司法辖区的仅成人场所限制，不是全球年龄或每包支数默认值。2026年3月后taspo不可用，历史系统证据不能验证后续交易。 | un624; fda-retail; taspo-end; jofemar-vending |
| b_gate | vend | 从原完整烟包上游原料供给及供应者发运进入商户保管开始；区分供应来源已含运输与发运后商户运输。跟踪收货、储存、补货、待机、售货、失败尝试、索赔及最终对账。声明索赔窗口结束且本组全部索赔/库存移交/废物链闭合后结束。收发验收要求批次身份、实际包装完整、适用的真伪/召回/有效期状态、通道适配性及供应者保管要求记录。拒收、开封、损坏、未验证或违法交付不合格。通常使用产品文件及检查，不强加常规化学或吸烟实验。必要核验缺失时保持不完整，直至补充明确方法、全部试验资源及毁损样品。 |  |
| b_goods | goods | 采用从摇篮至供应发运的完整包装来源，含准确烟草种植/调制/混配、实际添加物、卷烟纸、可选滤嘴/接装纸、成型、包装、初级/次级包装、工艺公用工程、直接排放、运输、废物和应归属资本。PMI仅说明制造商实例，不是通用配方或必须有滤嘴。本征来源D_g为配置g合格完整包数。所含烟草、纸、滤嘴和原包装不得再次作为采购投入。烟草水分、尼古丁分数和包装质量须有实际文件，不由品牌或数量推断。上游共享过程遵守a_upstream。 | pmi-cigarette |
| b_source | all source instances | 每个来源实例固定物理对象/服务方法、配置/状态、责任者、关口、地点、时间、本征活动A、匹配的全部受益者产出D和资源向量B。关口内计实际材料、能源、水、设备寿命、空间、人员支持、服务运输、直接交换及残余处理。记录纳入/排除的组件—阶段—时间—地点归属。自营须与采购服务同样完整重建。已含硬件/部件、本地电力或运输不得再次采购；同时使用的独立设备或空间不因时间重叠而自动重复。价格、手续费、销售额不是物理活动；供应者组成/覆盖未知仍不完整。 |  |
| b_air | goods; stock; waste | 未开封包装按件计数，不假定气密。对实际包装结构、储存历程及损坏库存暴露，以供应者验证的包装/条件特定每包累计kg物种界限筛查完整双向交换；该值已对时间积分。对不重叠暴露格求n*c_species_direction之和，连贯传播共同来源不确定性，不再乘时间/面积。分别记录进入/离开的水及识别出的有机物种、介质和适用的化石/生物来源。未见损坏、毛质量稳定或相反转移净零不能证明未发生。已验证可忽略界限须披露判据、总界限和敏感性，不是实测零。覆盖/物种/界限失败则数据集不完整；非可忽略交换须先补准确逐向原子卡及完整计量/资源方法。本筛查不假定常规实验发生。 |  |
| b_waste | waste rows; treatment rows | 完整拒收密封烟包与分离子件状态不同。仅完整时称原载体；入链前拆解须关闭父件并记录互斥实际烟支、散烟草和空包子件，不在完整载体下再次计所含材料。碎屑组成/污染未知时须准确状态卡。逐保管地点/状态按c_waste实物方程，以毛发出H和实际退回R对账。唯一首次入链E是独立链收费身份集合，不能在库存方程中替代H。每张废物卡仅为载体/首次入链账，不另附上游处理资源向量；配对treat_*投入独占完整下游链B，废物输出不得再挂一份废物供应者处理向量。完整链B一次纳入全部拒收/重运、部分/失败作业、运输及子残余最终处理；或在同treat_*来源内以互斥组件归属重建链各阶段，不再叠加完整链因子。退回废物保留链ID、原负担及未结处理义务，不产生第二E或另一完整链收费。库存废物和未解终态阻止完成。 |  |


## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| vend | 含货物负担的原厂密封机制卷烟整包自动售货零售 | required | 实际b_scope；条件活动须发生/未发生证据 | foreground | retail |

### 过程：含货物负担的原厂密封机制卷烟整包自动售货零售 (`vend`)

#### 输入

##### 产品流

###### 原厂密封完整卷烟包 (`goods`)

配置g一件原完整消费包装，含实际组成及原包装；c_goods原ID负担账确定A_goods。本闭合组内客户发出/退回是内部移动，不是第二次外购货物。损坏退货保留原向量，但记录实际损坏状态。

- 选定流：原厂密封完整卷烟包
- 流属性/单位：件数 / Item(s)
- 数量规则：A_goods/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_stock`
- 来源：pmi-cigarette

###### 售货供电表处低压电力 (`electricity`)

A_electricity为实测应归属市电，含运行、待机、本地年龄阅读器、照明和设置状态；遵守a_driver。本地设备电力已计，则从远程服务来源排除；记录电压、地区、时期和表计归属。

- 选定流：售货供电表处低压电力
- 流属性/单位：能量 / kWh
- 数量规则：A_electricity/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_resources`
- 来源：

###### 卷烟售货机资本可用性 (`asset`)

固定容量期e的A_asset,e=S_g,e/C_e为目标等效整机已分派可用h；C_e计实际可用消费烟包槽位，不计每包烟支数。a_driver规定完整寿命B、全部受益者已分派槽位小时、保留未分派闲置U及匹配分期B_e/D_e_h，各期分别来源实例。含完整已声明设备及本地年龄/支付模块、安装和报废，不含运行电力、已另计维护、空间和远程服务，已含模块不得另购。

- 选定流：卷烟售货机资本可用性
- 流属性/单位：时间 / h
- 数量规则：A_asset/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_resources`
- 来源：jofemar-vending

###### 室内售货及储存空间占用 (`space`)

A_space为应归属地面m2乘实际占用小时/8760；8760仅定义报告年换算，不是假设运营时长。来源明确含建筑制造/维护/报废及应归属室内公用工程，排除已计设备电力；不同地点/配置分别来源实例。

- 选定流：室内售货及储存空间占用
- 流属性/单位：面积时间 / m2*a
- 数量规则：A_space/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_resources`
- 来源：

###### 成包卷烟托运公路运输 (`freight`)

A_freight为a_transport闭合行程实际载运毛吨公里，含商户补货及实物退回托运；来源向量保留全部空段。不用净烟草或最终保留产出代理。

- 选定流：成包卷烟托运公路运输
- 流属性/单位：质量距离 / t*km
- 数量规则：A_freight/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_transport`
- 来源：

###### 售货库存操作劳动服务 (`labour`)

A_labour为明确收货/补货/检查/现金操作/索赔任务人时，含a_driver应归属支持；来源含雇主提供的任务资源及有记录的工作相关出行，排除已另计设备/室内/运输组件。工资不是活动量，不推测人体代谢清单。

- 选定流：售货库存操作劳动服务
- 流属性/单位：时间 / h
- 数量规则：A_labour/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_resources`
- 来源：

###### 卷烟售货机技术维护 (`maintenance`)

A_maintenance为准确设备/任务/结果有记录技师小时，含实际发生的清洁、卡货疏通及修理。来源B,D覆盖全部匹配任务小时，含工具/寿命、人员、准确换件、实际清洁物质/水、出行、电力及残余最终处理。不假定常用化学品或备件发生，来源须识别每项实际原子物质和废物；排除asset/space已供资产，已含换件和处理不再作前景投入。

- 选定流：卷烟售货机技术维护
- 流属性/单位：时间 / h
- 数量规则：A_maintenance/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_resources`
- 来源：

###### 远程售货年龄核验请求服务 (`age_remote`)

一个Item(s)是固定端点/协议/版本/结果的一次有记录远程请求，含已解析响应或已记录超时；A_age_remote计实际请求，含拒绝/重试。来源含匹配服务器/网络能源、硬件寿命、空间及支持，不含已计本地阅读器硬件/电力。仅本地核验无远程请求须由配置及日志证明，核验有效性仍必需。

- 选定流：远程售货年龄核验请求服务
- 流属性/单位：件数 / Item(s)
- 数量规则：A_age_remote/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_events`
- 来源：taspo-end; fda-retail

###### 远程售货支付授权服务 (`payment_remote`)

一个Item(s)为固定供应者/方法/事件类型/结果格的一次支付API日志事件；实际授权、冲正、结算采用分别来源实例。计实际重试/失败及支持资源，不用销售金额或包数。本地终端属asset/electricity。纯现金运营需网络未发生证据，硬币操作仍计劳动/维护及实际行程资源。

- 选定流：远程售货支付授权服务
- 流属性/单位：件数 / Item(s)
- 数量规则：A_payment_remote/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_events`
- 来源：

###### 拒收完整密封卷烟包完整处理链 (`treat_sealed`)

A_treat_sealed等于该准确废物状态及指定链首次入链E。来源从交接起，含实际收集/运输、拒收/重运、分拣及全部子残余最终处理并逐关口对账。完整链与分阶段重建互斥，不给替代产品抵扣。 本来源独占下游链资源，废物载体输出不得再加另一处理供应者负担。

- 选定流：拒收完整密封卷烟包完整处理链
- 流属性/单位：质量 / kg
- 数量规则：A_treat_sealed/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste`
- 来源：

###### 废弃未燃烧机制卷烟烟支完整处理链 (`treat_sticks`)

A_treat_sticks等于该准确废物状态及指定链首次入链E。来源从交接起，含实际收集/运输、拒收/重运、分拣及全部子残余最终处理并逐关口对账。完整链与分阶段重建互斥，不给替代产品抵扣。 本来源独占下游链资源，废物载体输出不得再加另一处理供应者负担。

- 选定流：废弃未燃烧机制卷烟烟支完整处理链
- 流属性/单位：质量 / kg
- 数量规则：A_treat_sticks/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste`
- 来源：

###### 废弃散落卷烟烟草完整处理链 (`treat_tobacco`)

A_treat_tobacco等于该准确废物状态及指定链首次入链E。来源从交接起，含实际收集/运输、拒收/重运、分拣及全部子残余最终处理并逐关口对账。完整链与分阶段重建互斥，不给替代产品抵扣。 本来源独占下游链资源，废物载体输出不得再加另一处理供应者负担。

- 选定流：废弃散落卷烟烟草完整处理链
- 流属性/单位：质量 / kg
- 数量规则：A_treat_tobacco/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste`
- 来源：

###### 废弃空复合卷烟消费包装完整处理链 (`treat_pack`)

A_treat_pack等于该准确废物状态及指定链首次入链E。来源从交接起，含实际收集/运输、拒收/重运、分拣及全部子残余最终处理并逐关口对账。完整链与分阶段重建互斥，不给替代产品抵扣。 本来源独占下游链资源，废物载体输出不得再加另一处理供应者负担。

- 选定流：废弃空复合卷烟消费包装完整处理链
- 流属性/单位：质量 / kg
- 数量规则：A_treat_pack/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste`
- 来源：

###### 废弃瓦楞纸板运输箱完整处理链 (`treat_cardboard`)

A_treat_cardboard等于该准确废物状态及指定链首次入链E。来源从交接起，含实际收集/运输、拒收/重运、分拣及全部子残余最终处理并逐关口对账。完整链与分阶段重建互斥，不给替代产品抵扣。 本来源独占下游链资源，废物载体输出不得再加另一处理供应者负担。

- 选定流：废弃瓦楞纸板运输箱完整处理链
- 流属性/单位：质量 / kg
- 数量规则：A_treat_cardboard/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste`
- 来源：

###### 废弃聚丙烯卷烟外包膜完整处理链 (`treat_film`)

A_treat_film等于该准确废物状态及指定链首次入链E。来源从交接起，含实际收集/运输、拒收/重运、分拣及全部子残余最终处理并逐关口对账。完整链与分阶段重建互斥，不给替代产品抵扣。 本来源独占下游链资源，废物载体输出不得再加另一处理供应者负担。

- 选定流：废弃聚丙烯卷烟外包膜完整处理链
- 流属性/单位：质量 / kg
- 数量规则：A_treat_film/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste`
- 来源：

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 最终保留密封卷烟包自动售货交付服务 (`retail`)

每参考流1 Item(s)；Q为c_q下配置g最终保留且合格的原交付权益。付款、掉货失败、退款或重交付不自动构成另一合格服务。

- 选定流：最终保留密封卷烟包自动售货交付服务
- 流属性/单位：件数 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_stock`
- 来源：

##### 废物流

###### 拒收完整密封卷烟包 (`waste_sealed`)

实际完整拒收载体，含卷烟及全部剩余包装组成。 A_waste_sealed为实际首次入链质量E；生成G及重复实物发运H作为b_waste独立对账量。 本输出仅作唯一首次入链载体账，不另带处理向量；配对treat_*独占一次链资源；c_waste独立保留每次毛发运和退回。

- 选定流：拒收完整密封卷烟包
- 流属性/单位：质量 / kg
- 数量规则：A_waste_sealed/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste`
- 来源：

###### 废弃未燃烧机制卷烟烟支 (`waste_sticks`)

分离的完整烟支，含实际纸和可选滤嘴；本载体不含散落烟草或空包。 A_waste_sticks为实际首次入链质量E；生成G及重复实物发运H作为b_waste独立对账量。 本输出仅作唯一首次入链载体账，不另带处理向量；配对treat_*独占一次链资源；c_waste独立保留每次毛发运和退回。

- 选定流：废弃未燃烧机制卷烟烟支
- 流属性/单位：质量 / kg
- 数量规则：A_waste_sticks/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste`
- 来源：

###### 废弃散落卷烟烟草 (`waste_tobacco`)

实际散落切丝烟草，记录水分及污染状态，不含已计烟支或密封包内烟草。 A_waste_tobacco为实际首次入链质量E；生成G及重复实物发运H作为b_waste独立对账量。 本输出仅作唯一首次入链载体账，不另带处理向量；配对treat_*独占一次链资源；c_waste独立保留每次毛发运和退回。

- 选定流：废弃散落卷烟烟草
- 流属性/单位：质量 / kg
- 数量规则：A_waste_tobacco/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste`
- 来源：

###### 废弃空复合卷烟消费包装 (`waste_pack`)

某已声明BOM的实际空组装包装，计实测残留；已分离薄膜/纸板子件不同时含在本卡。 A_waste_pack为实际首次入链质量E；生成G及重复实物发运H作为b_waste独立对账量。 本输出仅作唯一首次入链载体账，不另带处理向量；配对treat_*独占一次链资源；c_waste独立保留每次毛发运和退回。

- 选定流：废弃空复合卷烟消费包装
- 流属性/单位：质量 / kg
- 数量规则：A_waste_pack/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste`
- 来源：

###### 废弃瓦楞纸板运输箱 (`waste_cardboard`)

记录纸板/涂层组成的实际分离次级瓦楞箱；初级烟包纸板只归其实际载体。 A_waste_cardboard为实际首次入链质量E；生成G及重复实物发运H作为b_waste独立对账量。 本输出仅作唯一首次入链载体账，不另带处理向量；配对treat_*独占一次链资源；c_waste独立保留每次毛发运和退回。

- 选定流：废弃瓦楞纸板运输箱
- 流属性/单位：质量 / kg
- 数量规则：A_waste_cardboard/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste`
- 来源：

###### 废弃聚丙烯卷烟外包膜 (`waste_film`)

由包装BOM确认的实际分离聚丙烯膜；其他聚合物/层合膜须另建准确卡，不强行替代。 A_waste_film为实际首次入链质量E；生成G及重复实物发运H作为b_waste独立对账量。 本输出仅作唯一首次入链载体账，不另带处理向量；配对treat_*独占一次链资源；c_waste独立保留每次毛发运和退回。

- 选定流：废弃聚丙烯卷烟外包膜
- 流属性/单位：质量 / kg
- 数量规则：A_waste_film/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste`
- 来源：

##### 基本流

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_ownership | all inventory rows | 逐组件仅用一条路径：完整目标直接实测X、按c_target_resources分完整Full及部分D重建全组件B、有据已剩余R，或完整已归属目标X。以原B=R+sum原Full+sum原D重建，只有R不能证明完整组件覆盖。组件剩余采用a_driver/a_transport/c_events/c_waste固定物理驱动，纳入全部剩余受益者并准确移除同组件已直接覆盖需求；直接资源凭证不等于物理需求凭证，不能以D/B反推移除需求。独立售货增量与另一个待机/设置/闲置组件按a_driver不同规定归属；直接售货电量不移除独立待机池中该受益者槽时。直接支持任务小时同样是独立支持池驱动，不是该池已直接覆盖资源。a_driver完整寿命及分期方程保持，不另乘份额或利用率。保留闲置、失败/设置及零原生活动绝对责任；不明负量或正资源分母缺失保持不完整。实际X/Q仅归一一次；来源A*f/Q仅当同一目标范围f=X/A时作为同一互斥路径。全服务方B/D仍只作诊断。c_events逐组件证明与实际目标等值时，保留实际目标因子X/A可仅作为代数表示写成相同B/D，不独立准入服务方均值；标签相同不足。上游c_upstream_value专门规定的经济分支仅适用于其准入组件池，不改变这些固定零售物理驱动。 |  |
| a_driver | electricity; asset; space; labour; maintenance | 设备容量统一用可用消费烟包槽位，不用烟支数或未限定通道数；一个槽位是在有证据通道布局及烟包几何下的一个实体储包位置。容量变化按e分期，各期固定可用槽数C_e；保留全部受益者实际已分派槽位小时S_j,e，含已分派空置/设置/失败时间，以及未分派U_e=C_e*H_e-sum_all S_j,e。H_e含全寿命日历小时，包含未分派闲置/停机；核对S+U=C*H，不虚删容量，不用零槽位分母。设备资本采用完整寿命B_asset，含制造/安装/报废及未分派停机负担，D_slots=sum_all_j,e S_j,e>0。固定分配X_asset,j=B_asset*sum_e S_j,e/D_slots，不再用利用率缩减B_asset；因此未分派闲置由全部寿命受益者按已分派槽位小时份额承担。分期来源B_e=B_asset*sum_all_j S_j,e/D_slots，本征D_e_h=sum_all_j S_j,e/C_e；目标A_asset,e=S_g,e/C_e，A_asset,e*(B_e/D_e_h)=B_asset*S_g,e/D_slots。不同期来源分别保留，不将不同C混成虚构烟包计数。零分派期负担保留在完整寿命B_asset，不单建零分母因子。电力逐设备/回路计量，观察到的售货增量直接归属，再按同期全部受益者已分派槽位小时分完整期剩余待机/设置/闲置电力；完整期完全无分派槽位时，按同设备寿命D_slots份额分完整剩余量，保留时期及零使用状态。有正B却无有证据寿命受益者/分母则不完整。空间用全部储存/设备/管理受益者实占m2*h，共用通行/支持面积按专用实占面积时间分。建筑资本为完整寿命制造/维护/报废B除全部使用者寿命实占m2*h，空置全部留在B，不用利用率乘子排除。室内公用工程/支持池按实际时期全部使用者实占面积时间分，保留全部闲置/空置资源；全空置期按同全部使用者寿命实占面积时间份额分。劳动用实际任务人时，剩余支持按全部受益者直接任务小时分。维护按准确任务/设备/结果技师小时，剩余服务池按全部匹配受维护设备小时分，保留失败任务。维护工具资本按完整工具寿命B除全部使用者实测寿命活动工具小时，含失败/设置使用；储存闲置保留在完整B。工具/车间空间遵守实占面积时间，实际任务出行遵守a_transport，支持遵守直接任务小时。上述来源驱动为规定方法，不是后续供应者选择。正资源下分母未知/零则阻止完成。排除设备/空间来源已拥有组件；同时独立资产/空间仍保持分别归属。 |  |
| a_transport | freight | 各来源为一个闭合公路行程，声明车库起终点、车辆、全部载货/空载段及全部受益者，含实际其他货物、退货及现金回收。本征A_g=sum载运托运毛吨*实际km，用原包及运输载体毛质量，不用净烟草或最终Q。同组件行程池按c_target_resources：完整F同时移除全向量及匹配全部需求；部分D保留受益者，仅移除实测已覆盖载荷距离。R=B-sum_F Full-sum_J D；剩余J中X_j=D_j+R*d_j/sum_J d，d_j为该组件剩余实际毛载荷距离。独立观测全部本征A_j另存，不以D/B反推需求，不因其他组件直接资源移除本组件需求。仅A_g>0时f_g=X_g/A_g；A_g*f_g/Q与已归属X_g/Q互斥。B含空载、怠速、车辆/基础设施份额及失败，不猜额外空返百分比。全空行程或A_g=0却有正资源时用实测目标直接X_g/Q，否则未解决。供应者或废物链已含运输逐路段ID从本来源排除。 车辆资本/安装/报废及非行程专属寿命维护采用完整车辆寿命资源B_v，D_v为同寿命全部实际车辆km，含全部使用者载货/空载、失败、调位及维护出行。行程份额B_v*km_tour/D_v；闲置资本完整保留在B_v，不用利用率排除。行程直接维护/燃料只计一次，已直接计入则从B_v排除。逐道路区段，基础设施制造/维护/报废B_road除同区段全部使用者寿命车辆km，按目标实际车辆km分，含空载移动。这是规定归属基准，不宣称路面损伤相同；区段及不同寿命分别保留。正B下寿命里程未知/零，须有明确直接归属责任者X，否则不完整；不设任意寿命km或经济折旧代理。 |  |
| a_upstream | goods upstream | 以实测材料/能源/任务记录拆分实际种植/调制/制造/材料和能源操作，分离后操作直接归产物。不可分烟草加工产出仅在全部实际产物有相同基本烟草材料功能及充分相似物性、且工艺证据证明干质量代表公共组件负担时采用干质量分配：干kg=湿kg*(1-实际水分数)，分母含同关口全部有用产出，不仅采购等级。不能仅因不同功能均为材料便沿用该基准。卷烟纸、滤材、聚合物、包装或实际其他共享上游组件存在代表性可唯一确立且可用的组件本征物理需求时，按c_target_resources执行；不能建立或使用物理关系时，PCR固定以c_upstream_value对全部实际有用受益者整剩余组件池经济分配。不满足有证同功能干质量门的烟草产出同样采用该固定后备。仅知可能机理不构成可用唯一分配关系；已确立可用方法正常可获取仪表/参数/验证暂缺仍是现场缺口，不能换法。不要求后续建模者选方法或另造具名审查阶段合同。废物不作有用产出分母，内循环不作新产出；负责处理及损失只留一次。继承已分配投入不变，与本期操作互斥。独立热电联产沿用固定实际净有用交付MJ法，含全部有用电/热产出，电kWh*3.6、热为质量乘交付减返回焓差；转换损失留装置分子，无替代抵扣或示例效率。实际产出/去向/物理适用性/价值/能量证据缺失阻断该来源。 | ghg-product-2011; ghg-chp-2006 |


## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | vend | goods; retail; stock | 实际本征记录 | original_id; custody_cycle; g; supplier; source_hash; BOM; pack_count; cigarette_count; lot; actual_condition; age_gate; receipt_dispatch_time; entitlement; claim_close; G; R; Out; In; opening; ending; refund_only; loss; replacement; storage_history; directional_bounds; upstream_stage_method_id; stage_gate_output_list; fixed_allocation_basis_formula; all_beneficiaries; accepted_source_version_hash; physical_usability_evidence; all_output_native_quantities; actual_output_destinations; same_gate_prices; twelve_month_price_records; currency_price_basis; value_distortion_check; source_opening_vectors; production_vectors; dispatch_vectors; closing_vectors; other_transfers; actual_dispatch_D; loss_owner; sensitivity | 商户库存责任者在收货、补货及索赔关闭时核对设备日志、实体槽位计数及原权益账；实物G/R与款项分开。检查包装、验证当前当地许可/年龄方法，保留拒绝和掉货失败。保持批次来源向量及含期末移交的唯一Out集合。毛托运另用校准秤称量，计数不隐含质量；供应条件要求时记录校准温湿度历程、包装证据及b_air累计界限。不假设保质期或零损失。 上游来源准入前，商户/来源责任者取得a_upstream实际物理可用性及固定基准证据，或c_upstream_value强制完整十二个月同关口估值、产物/废物/去向清单、全部受益者及原库存/发运向量，含来源版本/哈希、校准和敏感性。可获取物理数据或必需估值/库存证据缺失保持不完整，不作自由选法。 | Item(s); kg; h  货币；货币/产出本征单位；产出本征单位；| 每次收货、补货、掉货、退回及索赔；每日对账 | 完整组及匹配来源期间 | 全部责任场址/供应者 | 每参考流 | 原始签署记录；校准；责任者；来源哈希；全部受益者对账；传播不确定性 |
| cp_resources | vend | electricity; asset; space; labour; maintenance | 实际本征记录 | component_owner; meter_id; readings; multiplier; state_timestamps; installed_capacity; capacity_time_all; actual_floor_m2; occupied_h; task_person_h; machine_service_h; lifetime_available_h; BOM; repair_parts; cleaning_substances; resource_B; direct_T_all; beneficiary_driver_all; D; source_gate; uncertainty; physical_slot_definition; fixed_capacity_epochs; C_e; calendar_H_e; all_assigned_S_j_e; unassigned_U_e; lifetime_D_slots; lifetime_building_B_and_all_user_occupied_m2h; vacant_periods; tool_lifetime_B_and_all_user_active_h; all_period_support_task_h; component_ID; source_mode; source_version; all_I; complete_F; remaining_J; Full; partial_D; matched_covered_component_demand; remaining_d; original_B_reconstruction; target_X; actual_native_A; zero_activity_owner;| 场址/维护责任者留存校准分表、时间/面积读数、设备容量归属、全部受益者直接/剩余账及有证据寿命假设和敏感性。实测人员/任务时长、准确换件与清洁投入，不虚构常规发生。来源账暴露本征B,D及已含设备/空间/运输/排水；无活动须签署检查、配置及日志未发生证据。发票只佐证，不能代物理量。匹配资源时期、校准有效性及责任者。 核查实体烟包槽位布局和容量变更期，全部已分派/空置/设置/失败小时及未分派闲置/停机U与C*H对账。保持完整寿命B及全部使用者已分派槽位分母，证明资本未按利用率缩减。保留全部使用者建筑占用/空置面积时间、工具使用/闲置及期支持账以重现a_driver寿命/期份额；寿命未来使用未知时只能披露有支持的预测及不确定性，不能伪作实测分母。  逐实际共享组件由责任供应者提供全受益者Full/D及匹配已覆盖需求凭证、剩余固定物理驱动、原B重建及a_ownership/c_target_resources实际目标X，核来源覆盖和原生/零活动绝对责任互斥。独立待机/支持组件保留自身规定驱动，不扣其他组件需求。| kWh; h; m2*a; kg | 连续能源/状态记录；每项任务及资产变更；逐组及来源期对账 | 完整组及匹配来源期间 | 全部责任场址/供应者 | 每参考流 | 原始签署记录；校准；责任者；来源哈希；全部受益者对账；传播不确定性 |
| cp_transport | vend | freight | 实际本征记录 | tour_id; vehicle; depot_start_end; all_legs; timestamps; odometer_or_GPS_km; gross_kg_all_consignments; empty_state; fuel_or_traction_resource; infrastructure; direct_T_all; beneficiary_tkm_all; B; source_included_leg_ids; vehicle_lifetime_B_v; complete_lifetime_vehicle_km_D_v; vehicle_idle_and_maintenance_ownership; road_segment_lifetime_B_and_all_user_vehicle_km; target_segment_vehicle_km; component_ID; source_mode; source_version; all_I; complete_F; remaining_J; Full; partial_D; matched_covered_component_demand; remaining_d; original_B_reconstruction; target_X; actual_native_A; zero_activity_owner;| 承运责任者保留校准毛载重及GPS/里程表距离，从出库至回库全客户装卸及空段。B重建实际燃料/电力、车辆寿命、司机支持及道路负担；按a_transport分别保留专属资源及剩余驱动。核对实物客户退回及库存移动，绝不由净烟草或Q推毛载重；逐路段ID确认已排除上游/废物运输。 由运营/资产及道路供应者记录验证全车辆寿命里程和道路区段全部使用者寿命车辆km，含空载/调位/维护移动。保留资本闲置，将直接维护与B_v分开。寿命假设需来源证据及敏感性；分母缺失阻止份额计算，不默认通用寿命。  逐实际共享组件由责任供应者提供全受益者Full/D及匹配已覆盖需求凭证、剩余固定物理驱动、原B重建及a_ownership/c_target_resources实际目标X，核来源覆盖和原生/零活动绝对责任互斥。独立待机/支持组件保留自身规定驱动，不扣其他组件需求。| kg; t*km; km | 每个闭合行程及每段/托运 | 完整组及匹配来源期间 | 全部责任场址/供应者 | 每参考流 | 原始签署记录；校准；责任者；来源哈希；全部受益者对账；传播不确定性 |
| cp_events | vend | age_remote; payment_remote | 实际本征记录 | provider; endpoint; protocol_version; request_id; event_type; outcome; local_remote_flag; request_response_time; retries; bytes; CPU_s; B_compute; B_network; direct_T_all; beneficiaries; D_cell; component_exclusions; current_authorization_evidence; host_lifetime_B_and_all_user_CPU_s; network_lifetime_B_and_all_user_interface_octets; interface_layer_boundary; all_user_period_CPU_octets; building_lifetime_B_and_all_user_occupied_m2h; vacant_idle_periods; direct_support_task_h_all; component_ID; source_mode; source_version; all_I; complete_F; remaining_J; Full; partial_D; matched_covered_component_demand; remaining_d; original_B_reconstruction; target_X; actual_native_A; zero_activity_owner; representative_cell_component_comparison; shared_uncertainty;| 信息/服务责任者去除日志副本重复ID，保留真实重试ID，分别方法/类型/结果并匹配供应资源及全事件D。记录分别拥有计算/网络池的实际服务器CPU时间及字节。核对当期许可及年龄配置，不保留不必要个人身份。区分仅本地核验和现金操作。收费账单或成功销售不能单独证明服务活动/资源覆盖。保留失败请求及实际后台工作，供应覆盖缺失阻止完成。 要求供应方主机/网络全部使用者寿命CPU/接口字节分母及完整B、建筑占用/空置面积时间及实际支持任务小时；核对准确设备边界及无日志/转移副本重复。保留闲置期及规定寿命份额归属、失败/设置负载和全部使用者。在事件格因子前对账嵌套份额，禁止再次分配已归属X。  逐实际共享组件由责任供应者提供全受益者Full/D及匹配已覆盖需求凭证、剩余固定物理驱动、原B重建及a_ownership/c_target_resources实际目标X，核来源覆盖和原生/零活动绝对责任互斥。独立待机/支持组件保留自身规定驱动，不扣其他组件需求。 声称代表性事件格因子还须c_events完整组件均质比较，不能仅标签匹配。| Item(s); byte; s | 每事件含拒绝、失败及超时；来源期对账 | 完整组及匹配来源期间 | 全部责任场址/供应者 | 每参考流 | 原始签署记录；校准；责任者；来源哈希；全部受益者对账；传播不确定性 |
| cp_waste | vend | waste rows; treatment rows | 实际本征记录 | parent_id; child_id; exact_state; composition; wet_kg; tare; moisture; generation_G; chain_id; first_entry_E; dispatch_return_H; stage_acceptance_S; stage_result; stock; final_F; receiver; contract; actual_resources; failed_partial_work; owner; species_transfers; calibration; uncertainty; custody_location; W0; I_new_excluding_returns; every_actual_return_R; every_gross_outward_H; Wend; paired_state_transformation_V_in_V_out; evidenced_J_in_J_out; immutable_chain_first_entry_E_set; sole_treat_source_ownership; component_ID; source_mode; source_version; all_I; complete_F; remaining_J; Full; partial_D; matched_covered_component_demand; remaining_d; original_B_reconstruction; target_X; actual_native_A; zero_activity_owner;| 废物责任者逐交接以校准秤称实际载体并分别记录皮重、状态/组成及父子链接，材料不得同时属两个载体。将链合同与实际完整覆盖匹配，保留移交单、接收拒绝/退回、库存、逐阶段处理及最终终态回执。首次E独立于各H和S。处理方提供实际阶段资源，含失败/零验收操作。以湿质量及有证据转化、逐向损失对账，实际分离后分别称散烟草和空包装。状态/终态未知或残差不明阻止完成。 保持两张独立对账账：逐地点/状态实物保管W0+G+I_new+R+V_in+J_in=H+Wend+V_out+J_out，以及按链/载体ID唯一首次入链E。保留每次退回/重发，不创造另一E。核实废物输出仅作账，处理来源独占完整资源向量或互斥阶段重建一次；阶段验收零时仍保留实际失败阶段资源。  逐实际共享组件由责任供应者提供全受益者Full/D及匹配已覆盖需求凭证、剩余固定物理驱动、原B重建及a_ownership/c_target_resources实际目标X，核来源覆盖和原生/零活动绝对责任互斥。独立待机/支持组件保留自身规定驱动，不扣其他组件需求。| kg; h; t*km | 每次生成、拆解、入链、发运/退回、阶段及终态回执 | 完整组及匹配来源期间 | 全部责任场址/供应者 | 每参考流 | 原始签署记录；校准；责任者；来源哈希；全部受益者对账；传播不确定性 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_target_resources | all shared source components | 对本规则列出的服务行，在归一化前保留每个确切组件k、来源版本、实际期间/关口、全部受益运行/事件ID集合I_k及目标成员。原始原生活动量与资源向量分开。组件毛池B_k中，F_k仅含完整k向量Full_ik及其全部匹配k需求已一起归属并移出的受益者；J_k=I_k minus F_k保留所有部分直接受益者。D_ik仅为J_k内互不重叠的部分直接向量。R_k=B_k-sum_F Full_ik-sum_J D_ik；i属于J_k时X_ik=D_ik+R_k*d_ik/sum_J d_jk，i属于F_k时X_ik=Full_ik。d_ik为该同一剩余组件的实测剩余物理工作/容量需求，准确移除D_ik已覆盖的匹配需求。某一资源直接覆盖不使受益者退出其他组件或其未计量工作。采用对应服务规则固定的物理驱动，按组件及单位分开；缺因果证据或直接需求匹配移除证据则不完整，不能选事件均值替代。R_k=0时使用直接向量，不除零剩余驱动。正R_k但剩余需求零/未知时保留有名责任人的绝对资源及分配不完整状态，不得静默置零或转嫁不相关后续工作。已有证据的已扣直接剩余R_k与其互斥直接向量直接使用，不再扣直接部分。已剩余来源须以R_k加全部原完整Full_ik及部分D_ik向量重建原B_k，并提供完整组件覆盖及匹配需求凭证；仅R_k不能证明全向量闭合。已有证据的完整目标归属X_target跳过重构，不再加直接量或乘份额。要求组件非负对账且sum_all X_ik等于同一完整归属组件向量。按目标实际受益组件仅一次汇总毛目标X_gross；整机/BOM、能源、维护、运输、人员及处理覆盖须互斥。在构造目标因子前，按本记录适用原件ID资源结转仅一次取得净X_target。无适用结转时X_target=X_gross。已归属来源须声明同一结转是否已执行及对应携带组件ID，只处理尚未执行的结转，不能扣两次。独立观测A为该同一目标范围在现有活动结转规则下的实际卡片原生活动，服务方原始总量另存。全部供应方B_cell/D_cell、B/D或B_e/n_e仅为对账诊断，不是准入目标来源，即使标签相同也不例外。本版本不允许用全池或剩余事件计数均值替代实测目标组件归属。独立观测的目标原生活动A为正时，f_target=X_target/A，再仅一次(A/Q)*f_target=X_target/Q；也可用同一绝对X_target/Q，两条互斥。A=0但有责任资源时，将其确切ID从全部活动来源分子中排除，实际绝对向量留在原因果队列，仅除该原始正Q一次。未知责任人或Q=0保持绝对量及不完整。保留不同原生单位、关口和原来源/结果版本；适用库存/资源结转在完整向量组装后、最终参考归一化前只执行一次，不能逐部分扣后再扣整向量。 | component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | X_target; f_target; owned_absolute_resources |  |
| c_q | retail | 逐原权益仅在索赔关闭时实物保留配置g合格密封包、验收与合法年龄关口有证据、无未决不合格索赔时计1。替换仅满足同原权益一次，失败/重复掉货不增Q。退款本身不改变实物保留/合格，不移除Q；仅有实证实物退回且无保留替换、产品不合格或原交付权益不存在/被取消时移除。财务事件独立记录，Q须大于零。 | original_entitlement_id; pack_original_id; g; accepted_physical_delivery; retained_at_claim_close; lawful_age_gate; nonconformance_status; replacement_links; physical_return_events; monetary_refund_events | Q; qualified_original_entitlement_set |  |
| c_upstream_value | goods | 对a_upstream每个经济组件k声明分离关口/期间、总B_k或有证据已剩余R_k及互斥完整/部分直接向量。原总量闭合重建为原B_k=R_k+sum原完整Full_ik+sum原部分D_ik；只有R不能证明完整覆盖。F仅保留同组件已完整归属且有证据证明该受益者任何部分均不留R者，F中X_i=Full_ik。其他全部实际有用剩余受益者组成J，包括部分直接产物；J中直接D_j只加一次，不据此移除整个产物。同一关口每个j属于J时固定采用v_j=q_j*p_j、s_j=v_j/sum_J v、X_j=D_j+R_k*s_j。sum_F Full+sum_J X须重建原B。金额份额不声称计量D已覆盖物理需求，不能据此扣物理驱动。q_j为各产出本征单位独立实测合格生产量，包括期末库存及为实际功能内部保留的有用产出；p_j为此前十二个完整月份匹配的无扭曲同关口本征单位平均价格，采用共同货币与价格基准。p_j采用共同货币/参考价格基准换算后的窗口内有据可比同关口总价值除对应实际销售本征数量；内部保留或未售产出采用有据代表性同功能关口交易。保留完整窗口逐月数量/价值、汇率及证据，核生产条件代表性；品牌、关联交易或供应限制价格扭曲须用有据同功能市场价值纠正，不能任选偏好报价。不能建立代表性可比十二个月关口价值时，对应池保持不完整；不能虚构价格或静默以零售出厂价替代中间产物价值。不允许处置废物价格、处置费、负负担、遗漏零/负价值有用产出或零价值分母；完成前须查明实际去向并为每个有用产出建立可辩护正价值，否则阻断该池。相同基本功能产物先分组估值，均质组内按实测同状态产出质量分向量，不按消费品牌溢价。全部组进入同一分母，仅加互斥分离后直接操作。量化有据实际关口价格变动及确有支持的物理替代法敏感性；不能仅为敏感性虚构物理系数。敏感性不替代固定基线。十二个月估值是本PCR固定约定，不是来源规定期间。供应者/来源责任人签署组件范围、物理关系可用性判断、产出去向、价值及全部成员闭合。按原批次核对继承期初向量加本期生产/直接操作向量与互斥发运、期末库存、其他转移向量。均质批次分拆携原生产份额，不能按水分改变后质量重新分配。生产损失及处理只一次留在有用产出；后续库存损失保留原队列责任。准入goods因子仅为实际发运V_dispatch除匹配实测发运完整包数D；不得将全期间X除发运量后又结转未发库存。 | stage_ID; component_ID; source_version; physical_relationship_status; usable_model_evidence; missing_obtainable_data; all_output_ids; functional_groups; production_quantities; actual_destinations; same_gate_prices; twelve_month_price_records; currency_conversion; brand_constraint_adjustment; source_opening_vectors; production_vectors; dispatch_vectors; closing_vectors; other_transfer_vectors; loss_owner; actual_dispatch_D; price_variability_sensitivity; supported_physical_sensitivity | X_output; goods_dispatch_factor | ghg-product-2011 |
| c_goods | goods | 逐g，A_goods=count期初原件+count新采购+count实际外部In-count Out。Out为全部转出原件的一个互斥集合，含期末库存；期末只是同事件标签，不再扣一次。Out后实际再入只建一条链接In。原来源f_g=V_dispatch,g/D_g按a_upstream/c_upstream_value仅含实际发运向量除匹配合格完整包发运数；继承期初、本期生产、发运、期末及其他转移向量对账，负责损失保留一次。将该原f_g向量不变附在有符号账上求X_goods。本组客户毛发出/退回G/R属内部账，不是In/Out采购；本组消费的拒收/损失/销毁货物保持计费。原负担跟实物移交，不按当前湿质量重新分，货物负担仅X_goods/Q。 | original_id; original_source_vector; opening_originals; acquisitions; linked_in_events; unique_Out_events_including_closing_stock; Q; source_opening_vector; production_vector; actual_dispatch_vector; closing_vector; other_transfer_vectors; actual_dispatch_D; loss_owner;| A_goods; X_goods; goods_burden_per_reference |  |
| c_stock | goods; retail; waste rows | 商户实物计数：期初+采购+外部In+客户R=期末商户库存+客户G+外部Out+损失或父件拆解。客户G是实物毛发出，不是最终Q；实际R全部保留，含损坏退回。计数关口期末商户库存与外部Out互斥；期末移交改变保管并从期末库存移除原件。按原ID跟踪最终合格保留、不合格保留、损失及废物；计数差不能变空气排放。父件拆解只关闭一次，子件按实测实际材料分割，不同时还属于完整父件。 | opening_stock; acquisitions; external_In; customer_G; customer_R; external_Out; ending_merchant_stock; original_loss_and_waste_events; child_partition | stock_count_residual; original_fate_partition; internal_G_R_ledger |  |
| c_resources | electricity; asset; space; labour; maintenance | 逐准确来源格遵守a_driver及a_ownership。表计kWh差乘校准倍率。逐固定槽位容量期，S_g,e为目标已分派槽位小时，C_e为可用消费包槽数，U_e=C_e*H_e-sum_all S_j,e，D_slots=sum_all_j,e S_j,e。A_asset,e=S_g,e/C_e；B_e=B_asset*sum_all_j S_j,e/D_slots；D_e_h=sum_all_j S_j,e/C_e。仅D_e_h>0时用分期因子；零分派期闲置仍在B_asset中跨正寿命D_slots分配。A_asset是分别来源的分期A_asset,e之和，不用混合容量因子。A_space=sum目标m2*h/8760；A_labour和A_maintenance为规定归属的实际人时。各匹配本征来源B/D之前按a_driver准确计算建筑/工具寿命份额及能源/支持期份额。资源X只选一次直接/剩余/已归属路径，匹配来源A*B/D/Q与直接目标X/Q互斥。保留分子/D单位、寿命/期全部受益者集合、闲置对账和不确定性。 | meters; state_logs; epoch_e; usable_pack_slots_C_e; calendar_lifetime_H_e; assigned_slot_hours_S_j_e_all; unassigned_U_e; full_B_asset; all_lifetime_D_slots; occupied_area_time_all_lifetime_and_period; full_building_B; actual_task_hours_all; tool_active_hours_all_lifetime; full_tool_B; full_period_B; direct_T_all; Q | A_electricity; A_asset_e; B_asset_e; D_asset_e_h; A_asset; assigned_unassigned_capacity_reconciliation; A_space; A_labour; A_maintenance; building_tool_lifetime_shares; idle_period_shares; X_resources; normalized_resource_burdens |  |
| c_transport | freight | A_freight=sum毛kg/1000*载货km。按a_transport/c_target_resources以匹配剩余载荷距离重建同组件闭合行程目标X，不能部分直接覆盖后仍用全部本征A分剩余。X_g/Q一次，或f_g=X_g/A_g再A_g*f_g/Q互斥；执行a_transport零活动及归属条件。 按a_transport将B中资本重建为B_v*km_tour/D_v加各B_road*目标区段车辆km/D_road；D_v及D_road包含全部寿命使用者及空载移动。行程剩余分配前核对直接维护与寿命B不重叠。 | closed_tour_id; all_legs; gross_kg_by_consignment; actual_km; full_B; direct_T_all; all_A_j; Q; full_vehicle_lifetime_B_v; all_user_lifetime_vehicle_km_D_v; tour_vehicle_km; road_segment_lifetime_B_road; all_user_segment_lifetime_vehicle_km_D_road; target_segment_vehicle_km; direct_lifetime_maintenance_ownership; component_ID; all_I; complete_F; remaining_J; Full; partial_D; matched_covered_load_distance; remaining_d; target_X; source_mode; original_B_reconstruction;| A_freight; residual_R; target_X_freight; transport_burden_per_reference; vehicle_lifetime_share; road_segment_lifetime_shares |  |
| c_events | age_remote; payment_remote | 各方法/类型/结果格按实际请求唯一ID计数，重试有实际独立ID则计，日志副本不重复计。来源D计同完整B集合内全部匹配事件。先直接归属，再对分别计量计算/网络池按实际服务器CPU秒和传输字节分剩余，各池含全部受益者且驱动一致。实际目标因子仍为X/A。仅保留实际目标X并由逐组件任务/表计证据证明匹配事件格完整已归属逐请求向量均质（含嵌套资本、能源、空间/支持及失败）且在传播计量不确定性内证明目标X=A*B/D，才可用相同A*B/D/Q表示。同标签/服务方/协议/结果不构成证据；保留目标对全格组件比较及共同校准不确定性。该表示不独立准入全服务方均值，也不放宽c_target_resources目标证据。否则只绑定c_target_resources目标f=X/A或使用同一实际X/Q，两者互斥。本征A仍为实际请求数，不是CPU或字节。失败/超时仍保留已发生工作；后台资源缺失不是零。 服务器资本采用完整主机寿命B除该主机全部使用者实测寿命应归属CPU秒，含失败/设置任务；共用系统/闲置资本保留在完整B，按同全部使用者直接CPU秒份额分。网络资本采用完整设备寿命B除所拥有设备边界全部使用者接口发送+接收字节，保留层级/边界，各自有组件内一次实体接口转移只计一次，不因端点副本重复计；全部闲置/未分派硬件负担保留在B。服务器/网络期能源先直接归属已计量工作，再分别按全部使用者CPU秒或接口字节分剩余闲置/支持；全闲置期按同寿命份额并保留时期身份。空间以全部使用者实际设备占用m2*h，共用通道按专用实占面积时间分，完整建筑寿命资本除全部使用者寿命实占m2*h，空置仍留在完整B。期室内资源按全部使用者实际同期面积时间，仅全空置期用固定寿命份额。支持以实际直接人员任务小时，剩余支持按匹配期全部受益者直接任务小时分；完整期无直接任务小时时保持未解支持，不能静默改用事件数。正资源下寿命CPU、字节或面积时间分母零/未知则不完整。这些嵌套资本/期分配先于事件格B/D，X已归属目标后不重复执行。 | unique_request_id; endpoint; version; event_type; outcome; retries; all_matching_requests; full_B; direct_T_all; Q; host_lifetime_B; all_user_lifetime_CPU_s; network_lifetime_B; all_user_lifetime_interface_octets; measured_layer_boundary; all_user_period_CPU_and_octets; building_lifetime_B; all_user_lifetime_and_period_occupied_m2h; direct_support_task_h_all; idle_vacancy_ownership; component_ID; all_I; complete_F; remaining_J; Full; partial_D; matched_covered_demand; remaining_d; actual_target_X; representative_cell_component_comparison; shared_uncertainty; original_B_reconstruction;| A_age_remote; A_payment_remote; X_remote; remote_burden_per_reference; server_network_building_lifetime_shares; idle_energy_and_support_period_shares |  |
| c_waste | waste rows; treatment rows | 逐地点及准确载体状态以实际kg对账：W0+G+I_new+R+V_in+J_in=H+Wend+V_out+J_out。W0/Wend为期初/期末保管库存，G为从货物新生成废物，I_new为独立证据的新入向移交且排除R，R为每次实际接收方退回，H为每次毛发运，含重发及场址间移交。V_in/V_out为成对材料状态转化或父子件重分，不再生成同一原废物；J_in/J_out为另有证据的逐向边界材料交换，不是平衡填充值。场址间移交仅在聚合同一闭合边界时抵消，并保留链接ID、实际状态和数量。E另计某声明处理链唯一原件/子件首次进入事件之和；实际退回及重交只改变R/H及保管库存，不产生另一E。逐状态A_waste=A_treat=E，只除Q一次；废物输出仅作载体账、不附额外处理因子，treat_*拥有X_chain。完整链因子B_chain/E_chain采用全部匹配首次入链载体及全部实际链资源，含重复运输和失败作业。分阶段重建逐阶段组件按c_target_resources：完整直接覆盖移除匹配全部处理需求，部分直接覆盖仅移除实测已覆盖需求，剩余按该阶段全部剩余实际处理入料质量分；每条实物运输段只含一次，S=0的部分/失败作业仍用应归属X_stage/Q，而不用零验收质量因子。互斥X_stage求和仅用于替代完整链B/E。分别核对链ID、首次入链集合、G/R/H/库存、阶段验收S及终态F；质量/终态未知不得变空气排放或处置，不给回收替代抵扣。 | custody_location; state; parent_child_chain_ids; W0; generation_G; independent_new_inbound_I_new; actual_returns_R; gross_outward_H; Wend; paired_transformation_V_in_V_out; evidenced_directional_J_in_J_out; unique_first_entry_E_set; all_matching_chain_first_entries_E_chain; stage_acceptance_S; final_fate_F; stage_resources_all; carrier_contract; Q | physical_custody_residual_by_location_state; unique_chain_charge_E; A_waste_by_state; A_treat_by_state; exclusive_X_chain_or_sum_X_stage; waste_burden_per_reference |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | all inventory rows; reference | 仅参考计数属性及单位组已按保留官方支持核实，无已验证产品/服务流UUID。流绑定前取得实际官方直读响应及回执、字节哈希、状态、准确双语名称、流类型、状态/介质、参考属性及单位组，并核实实际对象适用性。完成前逐实例留空UUID且状态unverified。检索命中、旧指针、近似产品或其他作者结论不足。计数、真实小时、质量kg、面积时间及运输单位各自保留，不以Item(s)替代。 已验证官方参考支持名称准确为Number of items / 物品数量（流属性）及Units of items / 数量（单位组），参考单位Item(s)。卡/计量中“件数”等通用词仅说明计数，不宣称为官方产品流名；全部具体产品/服务/废物流仍未绑定。 | 原始回执、校准记录、匹配来源及双语读回 |
| q_completeness | all source instances | 候选方法不是实测清单或获准销售。各正发生需原始证据及实际完整来源关口，各未发生需配置/检查/日志证据。供应因子、寿命、本征D、逐向界限、当期许可、终态或计量缺失保持未知并阻止数据集完整声明，不置零。保留来源出版/版本/时间、适用性及相反证据。 | 原始回执、校准记录、匹配来源及双语读回 |
| q_uncertainty | all measurements and calculations | 保留仪器校准、责任者、时间戳、不确定性及覆盖；原始共同校准/来源不确定性一并通过账、分配和Q传播。重复观察不消除共同偏差，实测、文件、估计及界限分开。报告寿命、剩余驱动、库存对账及可忽略交换来源特定敏感性；不明残差保持未解，不造平衡排放。 | 原始回执、校准记录、匹配来源及双语读回 |


## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_complete | all inventory rows | 要求Q>0；原权益及Out事件唯一；完整库存及废物父子对账；A/B/D本征单位匹配；直接/剩余/已归属路径互斥；实测全部受益者驱动；年龄/路线证据完整；条件来源均发生有记录或未发生有证据；报告完整清单前，双语身份支持有效且来源/关口/物种/终态覆盖无未解决项。 |  |


## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 完成来源/采集关口后匹配g及实际售货路线 |
| excluded_use | 整个分类叶项平均、烟包等价、健康声明、消费者吸烟影响或许可 |
| required_metadata | 全部参考限定及归属/本征单位账 |
| required_quality_disclosure | 身份/来源/数据缺口、不确定性及边界外下游阶段 |
| update_trigger | 配置、来源、法律/年龄系统、通道、迟到索赔、寿命或废物终态变化 |


## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un624 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | 非店铺组包含自动售货；烟草子类62428坐标按CPC3.0原结构核实。 |
| pmi-cigarette | handbook | https://www.pmi.com/faq-section/smoking-and-cigarettes/how-cigarettes-are-made | 制造商烟草/其他材料及原包边界实例，不作配方或数值因子默认。 |
| jofemar-vending | handbook | https://www.jofemarusa.com/category_s/144.htm | 实际多格式售货、补货、年龄限制和遥测实例，不作为品牌准入或能耗因子。 |
| fda-retail | official_guidance | https://www.fda.gov/tobacco-products/retail-sales-tobacco-products/selling-tobacco-products-retail-stores | 美国特定售货/年龄/包装规则，须当期当地证据，不作全球数值默认。 |
| taspo-end | official_guidance | https://www.taspo.jp/TspEndNotice.html | 运营者停用公告，防止2026年3月后将taspo作现役系统。 |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), chapter9, printed63,69–70; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 可建立并使用物理关系优先，不可用时采用经济价值等其他关系，并核实际价格代表性；知道物理机理不等于有可用分配关系。完整LCI应用及固定分支由PCR制定。 |
| ghg-chp-2006 | official_guidance | GHG Protocol Allocation of GHG Emissions from a Combined Heat and Power (CHP) Plant (2006), Appendix II printed13–14; https://ghgprotocol.org/sites/default/files/2023-03/CHP_guidance_v1.0.pdf | 工艺热实际有用交付能量含量分配的替代方法依据；须计返回焓和全部有用产出，不引入默认效率。本PCR固定该已有独立能源池方法，完整对应LCI向量应用为自编政策。 |
