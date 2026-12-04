---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-sugar-confectionery-and-bakery-products
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含货物负担的密封常温饼干市场摊位零售：实测装填净质量当量

## 1. 范围与适用性

适用scope_gate及全部规则。本文件为产品类候选方法，不声称已采集现场数据或已批准发布。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-sugar-confectionery-and-bakery-products |
| classification_refs | CPC 3.0 62425; narrower |
| covered_products | 制造者密封包装、已完成生产的即食干甜饼干/曲奇及咸味薄脆饼干；实际完整产品获准常温储存时，包含一体化夹心/涂层。临时市场摊位向最终消费者面对面销售完整原包装。实际谷物/面粉、油脂、甜味料、夹心/涂层、过敏原、配方、烘焙/干燥工艺、包装组成/气氛及包装规格分别定义配置g，不以品牌或固定SKU准入。 |
| excluded_products | 排除冷藏/冷冻或保温烘焙品、面包/蛋糕、面团、作为早餐谷物销售的谷物、散装/重装饼干、独立饼干加奶酪餐食套装、无饼干基体的糖果、批发、固定商店及网络/邮购/自动售货路线。零售不进行烘焙、复热、开食品包装/重装或供食用试吃。干即食饼干结构和密封常温保管决定库存/包装完整性方法；属于跨规格/品牌可复用类，不是整个62425平均。 |
| representative_product | 跨品牌/规格密封常温干饼干类，实测装填净质量当量。 |
| production_route | 原料种植/加工及实际配方→混合/成型/烘焙/干燥/冷却与实测净装填/封口→供应发运→常温运输/贮存→市场摊位交付→索赔和责任去向闭合。 |
| market_state | 完整制造者原包装、按实际放行可常温储存的即食饼干。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 密封常温饼干市场摊位供应：实测装填净质量当量 |
| How much | 最终保留合格原包装对应的实测装填饼干净质量当量1kg。 |
| How well | 符合实际g/放行/完整性/追溯及权益，当前湿重另账。 |
| How long or cycle | 原订单组从投入到索赔及责任去向闭合的完整周期。 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 密封常温饼干市场摊位供应：实测装填净质量当量 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | g/配方/夹心/涂层/过敏原；准确供应者/批次/包装结构/气氛/规格；逐包装实测净装填记录m0及其称量关口；常温放行/效期/完整性条件；原订单/权益/索赔时钟；主体/场址/期间；装填质量当量Q与另列当前实际质量；来源关口/B/D/哈希、分配、不确定性及身份缺口。 |

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | 质量 | kg | 参考数量1kg实测装填净质量当量；Q依c_fill/c_cohort，当前物理质量单独采集，不与Q混同。 |
| m_normalization | all inventory rows |  |  | 各卡本征量保留原单位，按c_normalize仅除Q一次。1000g=1kg，1000kg=1t，3600s=1h；密度/气体换算须实际组成/温压/干湿基准及经验证关系，不设默认值。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 货物从实际原料及制造至供应发运，零售采集从该发运开始。 |
| starting_condition_role | 含货物来源接口及零售保管边界。 |
| product_classification_scope | CPC3.0 62425; narrower |
| recursive_input_rule | 同包退回/内部转移保留m0与原绝对向量，不递归新增最终零售服务。 |
| upstream_dataset_requirement | 逐source_gate完整配置/关口/B/D/哈希及来源分配。 |
| disclosure | g/配方/夹心/涂层/过敏原；准确供应者/批次/包装结构/气氛/规格；逐包装实测净装填记录m0及其称量关口；常温放行/效期/完整性条件；原订单/权益/索赔时钟；主体/场址/期间；装填质量当量Q与另列当前实际质量；来源关口/B/D/哈希、分配、不确定性及身份缺口。 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | 制造者密封包装、已完成生产的即食干甜饼干/曲奇及咸味薄脆饼干；实际完整产品获准常温储存时，包含一体化夹心/涂层。临时市场摊位向最终消费者面对面销售完整原包装。实际谷物/面粉、油脂、甜味料、夹心/涂层、过敏原、配方、烘焙/干燥工艺、包装组成/气氛及包装规格分别定义配置g，不以品牌或固定SKU准入。 排除冷藏/冷冻或保温烘焙品、面包/蛋糕、面团、作为早餐谷物销售的谷物、散装/重装饼干、独立饼干加奶酪餐食套装、无饼干基体的糖果、批发、固定商店及网络/邮购/自动售货路线。零售不进行烘焙、复热、开食品包装/重装或供食用试吃。干即食饼干结构和密封常温保管决定库存/包装完整性方法；属于跨规格/品牌可复用类，不是整个62425平均。 | un-leaf; un-route; fda-class |
| reference_gate | retail_service | 参考为最终保留合格原包装所对应制造者装填时实际饼干净质量1kg的零售供应。不是交付时当前湿重1kg、营养等价、标签标称重或包装重。货物输入及Q用相同m0坐标。各保管关口实际物理质量另账对清，不以改变后湿重替代历史m0或原负担。g/配方/夹心/涂层/过敏原；准确供应者/批次/包装结构/气氛/规格；逐包装实测净装填记录m0及其称量关口；常温放行/效期/完整性条件；原订单/权益/索赔时钟；主体/场址/期间；装填质量当量Q与另列当前实际质量；来源关口/B/D/哈希、分配、不确定性及身份缺口。 |  |
| gates | retail | 货物来源覆盖至供应发运的实际原料农业/加工、配方损失、烘焙/干燥/冷却、清洁、能源/水/空气交换、原包装/气氛制造及全部已分配运输/资本/废物。零售含发运至交付货运、保管、摊位、操作、外加袋、支付、清洁、受损库存、失败销售、退回及全部责任废物。最终保留交付后的消费者出行/使用及通常处置排除。原初级包装、供应者发运前货运及废物运输不得再作为零售投入购买。 |  |
| source_gate | all source instances | 逐项实际自营或采购操作明确提供者、合同/对象/状态、关口、场址/期间、准确本征产出D>0及匹配完整资源向量B和数据集/版本/哈希。含人员活动、设备/基础设施制造/寿命/维护/报废、能源、水、材料、释放和废物运输/处理。价格或泛服务目录不是B/D。维护组件—阶段—地点—时段归属：相同已含组件只去重一次，不删同时存在的独立资产。未知来源组件为未解决，绝非零。 |  |
| ambient_gate | retail; goods | 按实际供应放行、贮存/操作说明、包装完整性、日期/批次/过敏原身份及实际温湿度历史验收。本PCR不设普适水分、温度、保质期或微生物限值。干燥且密封不证明安全或零交换。破损/开封、按实际放行规则过期、不可追溯或超条件包装隔离，不得无据重新判合格。实际制冷、食品加工或独立食品套装须先修订范围和完整清单才能适用。 | fda-dry |
| service_ownership | stall; warehouse; work; cleaning; freight | 摊位含预留销售面积/公共构筑物/安保/场地服务；仓储含预留常温存放体积及其建筑/搬运设备。work含商户实际收货/上货/称量/索赔活动时间、衡器和手工具，排除货运设备、共享摊位/仓储设施、支付方和清洁资源。直接电力仅含上述完整服务之外单独计量的商户负荷。清洁按实清面积m2表示实际规定表面清洁操作，来源内含化学配方、水、能源、工具、人员和废液处理。人员饮食/工资/通勤排除。 |  |
| payment_gate | payment; refund | 刷卡支付服务为从授权至实际结算或失败终态的一次真实请求，按提供者/配置/结果分单元；退款为一次单独启动并到实际结果的退款请求。失败及重试各计一次，包含终端寿命/维护、通信及提供者计算/网络/能源资源。商户终端操作时间归work，支付来源排除该时间。现金操作归work。费用、货币金额及无经核完整资源B/D的裸交易计数不证明活动完整。 |  |
| package_exchange | retail; atmospheric exchange cards | 记录包装结构/封口、内部气体、实际条件及保管时长。饼干向顶空的内部水分/氧化不是外部基本交换。对每种相关物种及向内/向外方向，按c_exchange取得匹配实际包装、气体组成、条件历史及完整暴露时长的实测累计交换或独立验证逐向界限。毛重未变及无事件不证明各方向未发生。物种、来源、数量或条件覆盖未解决须明示，不作零闭合。空气物种原子卡仅在实际证据确认其相关时适用；任何其他实际物种须在完成前补其准确卡/协议。这些规则不要求虚构实验发生：供应验证可支持界限，但新委托试验须另设有界准确服务及改变后试样/废物归属。 |  |
| waste_gate | waste | w_pack为实际丢弃且仍有残余饼干内容物的初包装，记录密封/开封/撕破状态、剩余内容物、实际水分/污染及接收合同。不得称破包为密封包，也不得给破包用仅接收完整包的来源。一个实称复合载体含其实际残余饼干、初包装及仍在其中气体，同一交接不得再输出其所含组分。入链前已倒空时，w_empty_pack为经核材料/结构/污染的实际整个空初包装，另收碎屑为w_crumb，不再计先前整个载体。准确状态/材料不匹配须在完成前取得匹配准确流/来源。处理方拆包及子载体仍在其c_waste链内。由清洁服务收集并处理的撒落碎屑归该完整清洁来源，不再另作w_crumb处理/输出重复；损失饼干原负担仍留goods。所有散残渣、剩余包装和清洁废液/残渣须有一项记录归属/去向。外箱和零售新增袋实际分离时逐项核算。c_waste固定首次入口计数、重复转移库存、部分处理及完整链/单阶段归属。拒收、捐赠、销毁或试样货物无合格销售产出。 |  |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 含货物负担的密封常温饼干市场摊位零售：实测装填净质量当量 | required | 实际满足scope_gate | foreground | retail_service |

### 过程：含货物负担的密封常温饼干市场摊位零售：实测装填净质量当量 (`retail`)

#### 输入

##### 产品流

###### 密封常温饼干零售包：净装填质量当量 (`goods`)

实际g/批次完整原包装；数量为可追溯纯饼干m0，来源含其原包装/气氛及生产。按c_stock追踪拒收/损失货物及继承库存向量。 x_goods为c_stock按来源g规定的唯一原ID O/P/I减互斥C/E的m0集合和，保留损失及一一对应原向量。

- 选定流: 密封常温饼干零售包：净装填质量当量
- 流属性/单位: 质量 / kg
- 数量规则: x_goods/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_goods`

###### 常温道路货运服务 (`freight`)

实际闭合行程及含包装载荷；按c_freight含所有路段资源和全部受益者，不含消费者出行。

- 选定流: 常温道路货运服务
- 流属性/单位: 质量距离 / tkm
- 数量规则: x_freight/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_freight`

###### 常温仓储占用服务 (`warehouse`)

交易前后实际预留常温体积时间，含完整建筑/设备资源；未发生不虚构仓储。

- 选定流: 常温仓储占用服务
- 流属性/单位: 体积时间 / m3*h
- 数量规则: x_warehouse/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 临时市场摊位占用服务 (`stall`)

实际预留销售面积时间，含失败销售/未售库存暴露及完整规定公共场地资源。

- 选定流: 临时市场摊位占用服务
- 流属性/单位: 面积时间 / m2*h
- 数量规则: x_stall/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 商户密封饼干操作服务 (`work`)

实际收货、上货、称量、现金/支付操作及索赔活跃时间；含工具/衡器资本，按service_ownership排另有归属服务。

- 选定流: 商户密封饼干操作服务
- 流属性/单位: 时间 / h
- 数量规则: x_work/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 低压电力 (`electricity`)

未含于摊位/仓储/work/支付/清洁/货运来源的商户实际独立计量负荷；区分充电与用电关口。

- 选定流: 低压电力
- 流属性/单位: 能量 / kWh
- 数量规则: x_electricity/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 摊位表面清洁服务 (`cleaning`)

逐次实际配方/程序特定的实清表面积，来源含人员/水/化学品/用具/能源及全部改变后残渣。

- 选定流: 摊位表面清洁服务
- 流属性/单位: 面积 / m2
- 数量规则: x_cleaning/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 牛皮纸携带袋 (`kraft_bag`)

仅实际零售外加牛皮纸袋；须准确涂层/油墨/胶组成及上游来源。排除原工厂包装。

- 选定流: 牛皮纸携带袋
- 流属性/单位: 质量 / kg
- 数量规则: x_kraft_bag/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_materials`

###### 低密度聚乙烯携带袋 (`ldpe_bag`)

仅实际零售新增LDPE袋，记录配方；不是任意塑料袋，也非已含初包装膜。

- 选定流: 低密度聚乙烯携带袋
- 流属性/单位: 质量 / kg
- 数量规则: x_ldpe_bag/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_materials`

###### 刷卡支付请求处理服务 (`payment`)

一次有ID授权至结算/失败请求；保留真实唯一重试及服务方/配置/结果ID。独立观测目标x_payment仅匹配c_capital按实际组件归属的X_payment；x_payment为正时F_payment=X_payment/x_payment。不得用全服务方请求计数均值替代X_payment。

- 选定流: 刷卡支付请求处理服务
- 流属性/单位: 事件数 / Item(s)
- 数量规则: x_payment/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_payment`

###### 刷卡退款请求处理服务 (`refund`)

一次有ID退款请求直至实际结果，独立于原支付服务。保留互斥组件责任及独立观测目标x_refund；x_refund为正时c_capital固定F_refund=X_refund/x_refund，不再乘服务方计数份额。

- 选定流: 刷卡退款请求处理服务
- 流属性/单位: 事件数 / Item(s)
- 数量规则: x_refund/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_payment`

##### 废物流

##### 基本流

###### 水蒸气 (`water_vapour_in`)

按条件发生的实际空气到包装气态水蒸气越零售边界交换，按c_exchange独立定量或定界。排除内部反应及处理方释放。

- 选定流: 水蒸气
- 流属性/单位: 质量 / kg
- 数量规则: X_water_vapour_in/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_exchange`

###### 氧气 (`oxygen_in`)

按条件发生的实际空气到包装气态氧气越零售边界交换，按c_exchange独立定量或定界。排除内部反应及处理方释放。

- 选定流: 氧气
- 流属性/单位: 质量 / kg
- 数量规则: X_oxygen_in/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_exchange`

###### 氮气 (`nitrogen_in`)

按条件发生的实际空气到包装气态氮气越零售边界交换，按c_exchange独立定量或定界。排除内部反应及处理方释放。

- 选定流: 氮气
- 流属性/单位: 质量 / kg
- 数量规则: X_nitrogen_in/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_exchange`

###### 二氧化碳 (`carbon_dioxide_in`)

按条件发生的实际空气到包装气态二氧化碳越零售边界交换，按c_exchange独立定量或定界。明确实际碳来源，排除内部反应及处理方释放。

- 选定流: 二氧化碳
- 流属性/单位: 质量 / kg
- 数量规则: X_carbon_dioxide_in/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_exchange`

###### 氩气 (`argon_in`)

按条件发生的实际空气到包装气态氩气越零售边界交换，按c_exchange独立定量或定界。排除内部反应及处理方释放。

- 选定流: 氩气
- 流属性/单位: 质量 / kg
- 数量规则: X_argon_in/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_exchange`

#### 输出

##### 产品流

###### 密封常温饼干市场摊位供应：实测装填净质量当量 (`retail_service`)

以原饼干净装填质量当量Q计的最终保留合格原包装零售服务，不是当前食品实物质量。

- 选定流: 密封常温饼干市场摊位供应：实测装填净质量当量
- 流属性/单位: 质量 / kg
- 数量规则: 1 kg
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_goods`

##### 废物流

###### 带残余内容物的废饼干初包装 (`w_pack`)

首次废物链入口实际残余复合载体；记录密封/开封/撕破状态、残余饼干/包装/气体组成及匹配接收合同。拒收/退回重复交接留在c_waste内，不另产生完整链数量。

- 选定流: 带残余内容物的废饼干初包装
- 流属性/单位: 质量 / kg
- 数量规则: x_w_pack/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 撒落饼干碎屑 (`w_crumb`)

仅破包后实际单独收集未包装碎屑，保留货物负担及实际处理。 只有商户独立负责的载体进入此卡；已在清洁或另一废物链内收集/处理的残余不在此再计。

- 选定流: 撒落饼干碎屑
- 流属性/单位: 质量 / kg
- 数量规则: x_w_crumb/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废瓦楞纸板外箱 (`w_box`)

仅分离外运输箱，实测组成/水分及实际去向，排除仍在w_pack中的材料。

- 选定流: 废瓦楞纸板外箱
- 流属性/单位: 质量 / kg
- 数量规则: x_w_box/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废牛皮纸携带袋 (`w_kraft`)

仅零售负责丢弃的外加牛皮纸袋，不含保留销售后的消费者通常处置。

- 选定流: 废牛皮纸携带袋
- 流属性/单位: 质量 / kg
- 数量规则: x_w_kraft/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废低密度聚乙烯携带袋 (`w_ldpe`)

仅零售负责丢弃的新增LDPE袋，含实际组成及处理。

- 选定流: 废低密度聚乙烯携带袋
- 流属性/单位: 质量 / kg
- 数量规则: x_w_ldpe/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废空饼干初包装 (`w_empty_pack`)

商户在首次入链前实际倒空分离的整个初包装，附准确材料结构、污染/状态及匹配接收合同。排除仍在w_pack内或处理/清洁方来源内的包装，不要求机械拆组件。

- 选定流: 废空饼干初包装
- 流属性/单位: 质量 / kg
- 数量规则: x_w_empty_pack/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

##### 基本流

###### 水蒸气 (`water_vapour_out`)

按条件发生的实际包装到空气气态水蒸气越零售边界交换，按c_exchange独立定量或定界。排除内部反应及处理方释放。

- 选定流: 水蒸气
- 流属性/单位: 质量 / kg
- 数量规则: X_water_vapour_out/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_exchange`

###### 氧气 (`oxygen_out`)

按条件发生的实际包装到空气气态氧气越零售边界交换，按c_exchange独立定量或定界。排除内部反应及处理方释放。

- 选定流: 氧气
- 流属性/单位: 质量 / kg
- 数量规则: X_oxygen_out/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_exchange`

###### 氮气 (`nitrogen_out`)

按条件发生的实际包装到空气气态氮气越零售边界交换，按c_exchange独立定量或定界。排除内部反应及处理方释放。

- 选定流: 氮气
- 流属性/单位: 质量 / kg
- 数量规则: X_nitrogen_out/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_exchange`

###### 二氧化碳 (`carbon_dioxide_out`)

按条件发生的实际包装到空气气态二氧化碳越零售边界交换，按c_exchange独立定量或定界。明确实际碳来源，排除内部反应及处理方释放。

- 选定流: 二氧化碳
- 流属性/单位: 质量 / kg
- 数量规则: X_carbon_dioxide_out/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_exchange`

###### 氩气 (`argon_out`)

按条件发生的实际包装到空气气态氩气越零售边界交换，按c_exchange独立定量或定界。排除内部反应及处理方释放。

- 选定流: 氩气
- 流属性/单位: 质量 / kg
- 数量规则: X_argon_out/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_exchange`

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_goods | goods | 逐上游阶段先细分/分离可归属过程，再将因果实测资源直归相应产品，之后才分共享残量。同一冷却／包装关口共享烘焙生产，仅对同功能可比产品且有独立证明的匹配资源通量关系（含实际烘焙／干燥负荷及容量使用）时，本 PCR 才准入实测原样水分下实际冷却饼干净产量驱动。覆盖全部可用同关口产品；损失和处置废物不是正分母产品。仅同属烘焙或冷却质量相同不证明热／资源需求相同。各产出水分及干物质量另记，不在该关口混用湿/干质量或下游产率。若产品物理功能不同，按下文固定准入规则采用已证明的来源特定物理模型；物理关系固有不可用时，整个共同剩余池固定走经济分支，质量敏感性另报。暂缺可取得运行数据不准入该分支。农业、制粉、油脂、制糖、乳品及其他原料阶段，均须在来源准入前具独立审查通过的来源分配契约：准确阶段/共同分离关口、完整产出和废物清单、实测产量及水分/干重基准、直接资源归属、唯一规定残余驱动/公式、全受益者分母、来源日期/场址及持久审查者/决策引用。契约须针对真实共产品论证因果驱动，并将任何敏感性单独绑定。供应者仅报告未解释比例，或留建模者日后在质量/经济/能量分配间选用，均不准入。缺契约、可用产出/水分/分母缺失或分母非正使来源不完整，绝不用均分、泛提供者分配或处置费作负产值替代。不把质量分配称为营养等价。 每个实际上游 g／共同门／来源期间先保留阶段本征投入／中间品／产出数量、兼容含水／状态、失败／返工资源及原始 ID 期初、期末成品和在制品库存向量。规定阶段／共产品分配后，将 B_available_g=B_open_g+B_current_g 核清为互斥的实际发运商品、期末成品、WIP 及其他转出向量：B_dispatch_g=B_available_g-B_close_g-B_WIP_g-B_other_transfer_g。各向量采用相同实际责任／组件边界及原始版本；不得由最终零售 Q 或当前饼干湿质量估计缺失库存向量。D_dispatch_g 为同一批原始批次独立实测实际发运饼干净装填当量 kg（同一原 m0 记录之和）。此处仅在 D_dispatch_g>0 时用 f_g=B_dispatch_g/D_dispatch_g，不能将整个生产期间向量除以较小发运量。全部因果归属失败／拒收／布置资源留在已承诺生产活动及其实际合格产出／库存；全部合格产出为零的活动保留绝对量，不转给事后挑选成功批。发运／库存／来源版本修正追溯每个原受益者。 这些是参考 GHG Product 第9章制定的固定候选 PCR 分配政策；所引标准不验证实际来源模型。每个共同分离关口先细分并直归因果操作。物理模型仅在有独立审查的来源特定资源／产出关系、完整同关口数量／状态、全部受益者、公式、有效日期及来源版本时准入，并对每项产出和购买者一致固定；仅有干质量不证明因果。不可分且功能不同的共产品池若固有无法建立或使用该物理依据，则对整个剩余共同池而非挑选产出执行经济分配：alpha_j=q_j*p5_j/sum_all(q*p5)，X_j=direct_j+R*alpha_j。q_j 为共同关口独立实测合格产量；p5_j 为有记录的共同五年平均净出关口单位价值，保留期间／币种／价格基准，仅有后续市场价时扣除后续成本。全部有用共产品须纳入，仅按相同基本功能分组；处置费、废物或假想避免产品不作正分母价值。实际数量、可取得物理记录、价格缺失或分母非正仍为实例缺数，不触发改用经济法。来源准入前记录物理不可用证据及独立审查者／决策，不允许来源事后选择有利方法。同一契约／版本适用于全部产出向量、原库存及后续修正；干质量／经济敏感性单报，绝不改变固定基准。 实际全部有用产量 q_j 非负，已核实同关口价值非负；真实零价有用产出及其库存仍明确保留在登记中，采用实际零份额。负价处置保留废物／处理分类及责任，绝非有用产出信用／负分母；未决负值须分类／估值证据。R=0 时保留直接向量不计算分数；正 R 时既有非正／缺失分母门保留共同池绝对责任及分配不完整。不编造价格／等份，不删零价身份。 | ghg-product-allocation |
| a_resources | source pools | 各组件只走一条路径：目标直接实测资源；按c_allocate仅分配一次的剩余共享池；或已分配目标资源向量原样接收。仓储/摊位以全部受益者占用及明确预留未满空间时间，work和清洁用实际任务时间/面积。逐组件用活动/资源驱动，不把销售收入或Q当所有共享服务驱动。闲置能力含在完整提供者匹配期间池内并分给全部实际服务受益者；总驱动为零阻止完成。 资本和服务组件驱动按c_capital固定；不得用销售面积、清洁面积或人员时间代替独立设备寿命分母。事件专属组件直归真实受益者，只有完整残量用规定全用户驱动。c_freight和c_waste规定具体本征活动契约，直归/残余资源不同时优先于泛整池乘法。 |  |
| a_stock | goods; returns; internal transfers | 跨责任期间闭合批次/组。期初货物和内部转移保留原m0、来源身份及累计绝对资源向量，不作新货物采购或再次归一化。期末库存/转出另一责任组只携带其实际累计向量一次，转入接受同一向量。损失、拒收、失败销售及未再售退回负担仍归原销售组，无正Q或抵扣。退款/替换权益不算额外交付效益。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | goods; retail_service; stock | 原始计量/来源/责任记录 | pack_id; g; recipe; lot; supplier; order; entitlement; m0_raw; scale_unit; prefill_tare; filled_product_weight; net_fill_gate; calibration; uncertainty_covariance; pack_material_gas; release_spec; temperatures; humidity; dates; gross_dispatch; actual_returns; replacement_id; acceptance; claim_close; stock_ids; current_component_masses; original_B_D_hash; inherited_vectors; monetary_remedy; physical_retention; final_entitlement_discharge; cancellation_ground; compensation_pack_ids; O_P_I_first_introduction_sets; disjoint_C_E_stock_sets; source_vector_by_original_id; accumulated_retail_vector_by_id; accepting_owner_receipt; upstream_stage_allocation_contract; reviewer_decision_reference; all_coproduct_outputs; measured_moisture_dry_mass; fixed_driver_denominator; stage_native_inputs_outputs; stage_moisture_state; precommitted_campaign; B_open_g; B_current_g; B_close_g; B_WIP_g; B_other_transfer_g; B_dispatch_g; D_dispatch_g; original_stock_dispatch_IDs; stock_source_version_corrections; physical_causal_relation; physical_inapplicability_evidence; p5_net_exgate_prices; allocation_reviewer_decision; allocation_valid_from_to; allocation_source_version; all_output_function_and_use; economic_output_quantity_nonnegative; useful_zero_price_register; negative_value_classification; economic_total_gate_value; zero_residual_no_division | 供应者签署封口前逐包净装填原读数；商户逐收货/交付/退回/去向扫码，检验条件并另记当前组分数量及方法/不确定性。以供应/索赔证据对原订单、物理ID、本征库存和向量；保留未知，m0或去向缺失停止Q完成。 货币退款与实物保留及最终权益履行分开。审核c_stock引入/期末/转出集合及逐原向量回执。每原料来源准入前取得a_goods所需独立审查准确阶段分配契约，不留以后任择分配。 | kg; g; count; degC; relative humidity; timestamp | 逐包事件及每条件历史区间 | 完整闭合组及所有相关责任期间 | 制造者装填及商户全部保管/交接场址 | per reference flow | 具名负责人签字原记录、校准、来源/合同、对账、覆盖及不确定性。 |
| cp_freight | retail | freight | 原始计量/来源/责任记录 | tour_id; vehicle_id; base; departure_return; all_leg_km; loaded_payload_by_beneficiary; cargo_pack_mass; empty_legs; vehicle_fuel_electricity_emissions; capital_maintenance; carrier_B_D_hash; ownership; component_gross_G; all_direct_d; residual_R; mutually_exclusive_path; already_allocated_X; T_target; all_cargo_T; target_factor_X_over_T; tour_hours; all_lifetime_tour_hours; lifetime_capital_shared_maintenance; direct_maintenance; standby_idle_resources; life_model_uncertainty; target_native_x; target_component_X; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; component_source_version; all_provider_closure; T_remaining_target; T_remaining_all | 承运者记录闭合行程、地磅/载荷记录及里程表/GPS，识别全部受益者和含空驶资源期间。商户对其托运并去发运前/废物来源重叠。 逐组件核c_freight总量/直归/残余/已分配互斥路径、目标因子X/T及c_capital全寿命行程小时分母；本征tkm为零时保留失败空驶绝对向量。 | kg; km; tkm; h | 逐行程/路段 | 完整闭合组及所有相关责任期间 | 每发出、退回及转移托运路线 | per reference flow | 具名负责人签字原记录、校准、来源/合同、对账、覆盖及不确定性。 |
| cp_services | retail | warehouse; stall; work; electricity; cleaning | 原始计量/来源/责任记录 | provider; operation; site; timestamp_intervals; reserved_m3_m2; used_and_unused_space; task_h; cleaned_m2; chemistry; kWh_meter_start_end; all_beneficiary_drivers; full_B_D; equipment_lifetime; component_ownership; evidence_hash; calibration; asset_component; manufacture_install_endoflife_C; direct_vs_shared_maintenance; device_operating_seconds; lifetime_alluser_device_seconds; lifetime_alluser_reserved_m3h_m2h; period_alluser_drivers; idle_resources; life_history_and_remaining_model; source_allocation_path; target_native_x; target_component_X; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; component_source_version; all_provider_closure | 商户/提供者共同逐区间起止记预留、任务计时、清洁工单及电表读数；按source_gate核来源设备/材料/废物完整性。在c_activity前划直归/残余/已分配组件；对工单发票但不用价格作活动。 采c_capital准确组件驱动及全用户寿命/期间分母，区分建筑空间与设备运行并保留闲置资源。对已归清洁残余与独立废物载体，防重复。 | m3*h; m2*h; h; m2; kWh; s | 逐预留/任务/清洁及电表区间，覆盖全组 | 完整闭合组及所有相关责任期间 | 全部实际零售保管/服务场址 | per reference flow | 具名负责人签字原记录、校准、来源/合同、对账、覆盖及不确定性。 |
| cp_materials | retail | kraft_bag; ldpe_bag | 原始计量/来源/责任记录 | material_identity; formulation; batch; opening_added_closing_stock; actual_bag_mass; issue_count; rejects; supplier_B_D; packaging_overlap; scale_calibration | 商户按可追溯校准皮重称准确新增袋批或逐袋，记发放/拒收/现存及供应组成/来源。牛皮纸与LDPE分开，实际其他材料须加准确新卡。 | kg; count | 逐批及发放/拒收事件 | 完整闭合组及所有相关责任期间 | 袋收货、发放及责任废物关口 | per reference flow | 具名负责人签字原记录、校准、来源/合同、对账、覆盖及不确定性。 |
| cp_payment | retail | payment; refund | 原始计量/来源/责任记录 | provider; event_id; request_type; configuration; authorisation; settlement_failure; retry_parent; refund_link; outcome; terminal_lifetime; network_compute_resources; matching_pool_B; all_matching_event_D; exclusions; source_hash; active_terminal_seconds; alluser_lifetime_terminal_seconds; CPU_seconds; alluser_lifetime_CPU_seconds; network_bytes; alluser_lifetime_network_bytes; period_alluser_component_drivers; lifetime_C; direct_vs_shared_maintenance; idle_energy; typed_alluser_cell_counts; remaining_life_model_uncertainty; target_request_IDs; target_x_request; target_component_vectors; X_request; F_request; zero_request_owner; excluded_rate_component_IDs; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver | 商户导出关联订单、实际结果、失败/重试及单列退款ID的分类型请求日志。服务方提供每个准确终端/计算/网络组件的来源/版本、完整全用户寿命/期间驱动总体、直接资源及匹配剩余物理需求，保留校准与不重叠证据。按c_capital在独立组件池内分别使用活跃终端秒、CPU秒及传输字节，保留闲置/失败资源。列明实际目标请求ID，按请求类型/配置/结果独立计数x_request；将其物理归属组件仅一次求和为X_request。x_request为正时记录F_request=X_request/x_request。全服务方B_request_all和D_request_all仅作对账诊断，绝不作为目标X_request的分母。来源范围、驱动或目标归属缺失即不完整，不是零。须由完整全期付款方式/现金/处理方记录证实全部现金交易且无电子尝试，才可证明电子支付活动未发生；电子数据缺失不能证明未发生。退款事件不证明实物包装退回或拒收。 | Item(s); s; CPU*s; byte | 逐请求及完整匹配提供者资源期 | 完整闭合组及所有相关责任期间 | 商户终端及提供者服务边界 | per reference flow | 具名负责人签字原记录、校准、来源/合同、对账、覆盖及不确定性。 |
| cp_waste | retail | w_pack; w_crumb; w_box; w_kraft; w_ldpe; w_empty_pack | 原始计量/来源/责任记录 | carrier_id; linked_pack_or_material; mass; tare; moisture; composition; primary_pack_gas; destination; handover_time; treatment_route; complete_B_D; haul; ownership; calibration; weigh_ticket; new_carrier_first_entry_id_mass; immutable_parent_child_lineage; sealed_open_torn_state; remaining_contents; empty_primary_pack_state; receiver_acceptance_contract; rejected_returned_resend_attempts; custody_stock; partial_treatment_daughters; chain_vs_disjoint_stage_representation; stage_event_native_denominator; all_matching_new_first_entry_masses; positive_resources_zero_acceptance; residue_owner; final_chain_fate; target_native_x; target_component_X; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; component_source_version; all_provider_closure | 商户交接时用校准衡器分流/称量实载体；提供者证明收集/运输/处理及父子载体归属。对拒收/损失库存，区分载体内包装和独立残渣；去向缺失仍不完整。 执行c_waste首次入口身份/质量及完整重复转移保管平衡；取得完整链或互斥阶段资源证据，同组件不两用。以接收合同及准确来源核实际受损/开封/空包状态，保留零接收正资源及部分处理谱系。逐碎屑、剩余包装、清洁残余仅归一个主体/来源。 | kg | 逐实际废物交接 | 完整闭合组及所有相关责任期间 | 全部商户至处理边界关口 | per reference flow | 具名负责人签字原记录、校准、来源/合同、对账、覆盖及不确定性。 |
| cp_exchange | retail | water_vapour_in; water_vapour_out; oxygen_in; oxygen_out; nitrogen_in; nitrogen_out; carbon_dioxide_in; carbon_dioxide_out; argon_in; argon_out | 原始计量/来源/责任记录 | pack_id; construction; seal; internal_atmosphere; species; carbon_origin_for_CO2; direction; exposure_start_end; actual_T_RH_pressure; validation_source_hash; cumulative_kg_or_bounds; source_test_conditions; calibration; coverage; uncertainty; gas_inventory; boundary_owner | 供应者提供原始验证逐向累计转移证据；商户映射逐包实际条件历史，按c_exchange核准确维度/条件适用性。各方向及全部相关物种独立核查，记录正相关或经验证未发生界限。匹配证据缺失阻止完整数值，不假设零。无事件报告不是测量。 | kg; degC; Pa; relative humidity; h | 逐实际不同包装/条件暴露片段及异常事件 | 完整闭合组及所有相关责任期间 | 供应验证接口及废物/消费者交接前全部零售责任暴露 | per reference flow | 具名负责人签字原记录、校准、来源/合同、对账、覆盖及不确定性。 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_fill | goods; retail_service | 从制造者取得逐包装可追踪实际纯饼干净装填m0：记录冷却状态下封口前直接称量，m0=filled_product_weight-prefill_tare，使用同一容器及校准衡器，排除包装、顶空气体和后加外袋。g转kg只除1000一次。保留包/批次链接、原读数、校准/共同偏移及不确定性。标签标称、配方目标、发票质量或泛均值不能替代。若仅有经验证统计净含量估计，须另规定估计量/协方差扩展，不得静默作逐包实测。 | pack_id; lot; m0_raw; scale_unit; prefill_tare; filled_product_weight; calibration; chain_of_custody | m0_by_pack; m0_uncertainty |  |
| c_cohort | retail_service | 采集前定义原订单/权益及合同索赔闭合时限，跟踪退回/替换包至实际物理及合同终态。Q为最终保留、合格且履行最终确认权益的原包装m0_j之和，每物理包一次。货币退款或价格让步本身既非实物退回，也非不合格/撤销履约证据：仍保留的合格原包继续计Q，除非有记录的最终权益结算确实撤销其履约。实物退回、不合格/拒收或明确撤销履约的包从该权益移除；事实依据与支付状态分记。合格替换只履行被替代权益一次，不与前件并计。若两者都实物保留，明确哪包履行权益；额外免费补偿单独披露、不增Q，其货物/资源仍归责任组。毛发出、实物退回、最终验收、货币补救及权益履行分字段记录。要求Q>0；去向未决不假设保留；晚到索赔重开Q和负担。把共同校准及m0全部协方差传给Q。 | pack_id; original_order; entitlement; handovers; returns; replacements; acceptance; claim_close; m0_by_pack; monetary_remedy; physical_retention; final_entitlement_discharge; cancellation_ground; compensation_pack_ids | Q; retained_pack_set; Q_uncertainty; monetary_physical_entitlement_reconciliation |  |
| c_stock | goods; waste; exchanges | 按g及唯一包ID对实物数量：期初+采购+实物退回+内部转入=毛发出+期末+丢弃+取样+内部转出。再用退回ID不算新采购。各物理边界另对当前饼干/初包装/顶空气体组分及物种，含实际空气向内/向外交换、散落和实测液体侵入。当前毛重不是m0，毛重恒定不能闭合各物种。按真实组件归属追踪B_open+B_purchase+B_added+B_import=B_target+B_close+B_export；丢弃/拒收/失败销售资源留在B_target。不按改变后湿重份额转库存负担。未解释差额或组分数据缺失仍为含不确定性的缺口。 按原ID及来源配置g定义互斥首次引入集合O_g（期初原ID）、P_g（尚未引入的新供应采购）及I_g（尚不在O_g/P_g中的责任转入）。这些ID的反复内部移动或客户退回仅是事件记录，不再引入。闭合时定义互斥C_g（实际可转移期末库存）和E_g（实际责任转出库存），均为已引入ID子集；期末ID不能同时作转出。仅有接收主体/下一组回执的真实可复用库存转移有效，处置、损失、捐赠或名义退款不算。x_goods,g=sum_{j in O_g union P_g union I_g} m0_j - sum_{j in C_g union E_g} m0_j。受损/损失/销毁/免费补偿材料留在第一项，不因未进入Q就作库存扣除。逐原ID一一关联实际原来源向量v_goods,j及另行累计零售向量v_retail,j，对相应绝对向量用相同集合扣除，绝不用当前湿重池比例。保存实际C/E向量回执，转入准确接受该向量。各来源/配置独立实例化：x_goods,g与其来源匹配相同g/m0基准；异质历史向量按向量相加，不乘无关共同强度。实物发出/退回平衡用事件，x_goods用这些唯一ID责任集合，二者不相互覆盖。 | opening_pack_ids; purchases; actual_returns; gross_dispatch; closing_pack_ids; discarded_pack_ids; sampled_pack_ids; transfers; current_component_masses; directional_air_exchanges; original_vectors; first_introduction_sets_O_P_I; disjoint_closing_export_sets_C_E; original_source_vector_by_id; accumulated_retail_vector_by_id; accepting_owner_transfer_receipts; stage_native_inputs_outputs; stage_moisture_state; precommitted_campaign; B_open_g; B_current_g; B_close_g; B_WIP_g; B_other_transfer_g; B_dispatch_g; D_dispatch_g; original_stock_dispatch_IDs; stock_source_version_corrections; physical_causal_relation; physical_inapplicability_evidence; p5_net_exgate_prices; allocation_reviewer_decision; allocation_valid_from_to; allocation_source_version; all_output_function_and_use | pack_balance; component_balance; target_absolute_vector; stock_transfer_vectors; x_goods_by_g; original_ID_set_receipt |  |
| c_allocate | resources | 对未分配组件池，R=B_pool-sum direct_all；B_target=direct_target+R*d_target/sum_all d。核逐资源组件不重复且残量一致；要求sum_all d>0及全部受益者。已分配目标B直接用，不再乘第二比例。与来源强度配用的本征活动为x，B_source/D_source已表示该准确提供者配置和池。不同时乘活动分配及相同来源分配。保留资本摊销分子、实际寿命活动分母和维护归属。 组装准确来源B/D之前，先按c_capital执行组件特定寿命及全用户期间驱动。已分配目标向量X表达为目标特定因子F=X/x时，x*F重现X，不允许额外驱动比例。x=0且X>0时保留绝对向量，直到表示有效本征活动实例前阻止此标量因子。 对支付/退款请求，本规则仅准入c_capital固定的目标特定X_request/x_request路径；全服务方B/D仅为诊断，不能替代目标资源向量。 逐组件公式 d_target 及 sum_all d 均为全部直接覆盖范围及相应资源配对移除后的剩余物理作业／容量。已完全直计范围同时移出资源池及匹配驱动总体；部分直计仅保留未匹配需求。已直计作业仍用独立共享基础／资本时保留其独立驱动。先完整组装目标 X，再除独立实测同目标本征 x；物理组件负载不同，提供方均值 B/D 不能代替目标来源。 | pool_B; direct_vectors; target_driver; all_beneficiary_drivers; already_allocated_vectors; component_ownership; prescribed_capital_driver; target_native_activity_x; target_native_x; target_component_X; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; component_source_version; all_provider_closure | target_source_vectors; allocation_receipt; target_specific_factor |  |
| c_freight | freight | 逐闭合行程定义从离基地至返回，含载货、调位及空驶段。每受益者T_b=sum loaded payload_kg_b*leg_km/1000，含包装及真实回程货；D_tour=sum全部受益者T_b。逐资源组件只选一条有证据绑定路径。未分配行程总向量G先直归实测因果向量d_b，R=G-sum全部d_b，再X_target=d_target+R*T_remaining,target/sum_all T_remaining；R>0 须有正且完整的配对剩余作业分母，D_tour 仍核对全部实际货物本征 tkm。完全直归组件X_target=d_target，无残余比例；已分配本目标来源原样接收X_target，不再乘T_target/D_tour。对互不重叠组件X_target向量求和。仅T_target>0时目标货运因子F_target=X_target/T_target，使T_target*F_target=X_target；直归后不得改回总G/D_tour。空驶加实际资源，不虚构tkm。车辆资本/寿命维护先按c_capital用行程小时除全部寿命行程小时归行程，再分该行程货物，保留闲置能力成本。货物/目标tkm为零但因果归属资源为正时保留绝对X_target，标量清单完成前须有明确匹配的行程小时服务实例；不得除零或丢掉空驶失败行程。隔开发运前及已归废物链来源的运输。 逐剩余组件，上文剩余份额固定采用 T_remaining,target/sum_all T_remaining；T_remaining 仅为尚未由直接资源表示的实测货物作业范围，仍使用独立共享车辆／基础容量时保留其驱动。原 T_target 仍为 F_target=X_target/T_target 中独立实测完整目标本征 tkm。直接覆盖资源与货物作业范围须逐组件配对，不能把已全覆盖货物需求留在较小剩余池。 | tour_id; loaded_legs; packed_payload_mass_kg; leg_km; all_beneficiary_tkm; vehicle_resources; empty_legs; actual_load_gate; gross_G_by_component; direct_d_all_beneficiaries; residual_R; allocation_path_by_component; already_allocated_X; tour_hours; all_lifetime_tour_hours; lifetime_capital_maintenance; idle_resources; target_native_x; target_component_X; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; component_source_version; all_provider_closure; T_remaining_target; T_remaining_all | T_freight; X_freight_target; F_freight_target; gross_direct_residual_receipt |  |
| c_capital | freight; warehouse; stall; work; cleaning; payment; refund | 逐资产组件以制造/安装/报废及非直归寿命维护形成完整寿命资本C；实测事件专属维护只直归一次并从C排除。固定资本驱动如下：货车C*行程小时/sum全部寿命行程小时（含所有载货/空驶行程）；仓库建筑C*预留m3h/sum全用户寿命预留m3h；摊位结构C*预留m2h/sum全用户寿命预留m2h；商户衡器/工具及清洁用具C*实际设备运行秒/sum全用户寿命设备运行秒。仓储搬运设备用自身运行秒，与建筑空间分开。支付终端资本用全部寿命支付/退款/失败/重试请求的活跃终端秒，不只本商户/产品；提供者计算资本用全部寿命用户CPU秒，网络设备资本用全部寿命用户传输字节。实际组件及分母分别记，不混成一个设备比例。完整寿命C保留闲置能力；不在C内的期间待机/闲置电力及共享运行/维护留在匹配期间池，直归后用相同组件驱动对全部期间受益者分配。支付CPU/网络运行残量分别用CPU秒/字节，终端残量用活跃秒。保留实际目标请求ID、其直接和组件物理剩余向量，并分开配置/结果。将已归属组件仅一次求和为X_request，匹配同一范围独立日志目标请求数x_request。此处x_request为该准确目标卡/来源实例各自的x_payment或x_refund。x_request>0时，请求来源因子仅为F_request=X_request/x_request，故(x_request/Q)*F_request=X_request/Q只计一次。支付和退款请求可使用相同实体组件ID，包括共享服务器；各请求按实体组件、时段及收费ID标识的已归属资源切片必须互斥且只计一次，原生请求计数仍独立。全服务方B_request_all/D_request_all仅为诊断，绝非目标来源或第二次目标/全部事件比例；标签相同不证明负载相同。x_request=0而X_request>0时，实际绝对组件向量留在原因果队列，并从全部请求费率分子排除；原始Q为正可仅一次计X_request/Q，否则保留绝对量及不完整责任。目标成员/物理覆盖缺失仍不完整，不得以计数均值代替。寿命分母须有完整实测寿命记录，或明确验证的服务寿命/剩余活动模型并含全用户历史、假设及传播不确定性；不虚构寿命、不用零分母、不无记录排闲置。缺必需驱动或模型为不完整，不改用价格或均分。 | asset_component; lifetime_manufacture_installation_end_of_life_vector; direct_maintenance; shared_lifetime_maintenance; target_activity_driver; all_user_lifetime_driver; period_idle_resources; service_life_evidence; remaining_life_model; resource_ownership; target_request_IDs; x_request; X_request; F_request; zero_request_owner | asset_target_vector; shared_operation_target_vector; lifetime_all_user_denominator_receipt; X_request; F_request; request_resources_per_reference |  |
| c_activity | warehouse; stall; work; cleaning; electricity; bags; payment; refund | 按不重叠区间积分实际预留仓储m3*h及销售m2*h，含预留未用容量；求商户活跃任务小时、每次实际清洁面积m2、独立电表差kWh、实测外加袋kg及分类型提供者请求计数。重复清洁再加其实面积。废物数量及来源链归属专按c_waste。仓储／摊位／work／清洁服务单元先按 c_allocate/c_capital 用规定组件驱动组装 target_component_X，并独立计量 target_native_x；仅 F_target=target_component_X/target_native_x 用于同一目标活动，使 x*F_target=X_target 一次。全提供方 B/D 仅作核对诊断，不能代替目标来源。电力及新增材料用同关口／期间完整匹配实际本征 kWh／kg 来源，不再乘其他组件份额；失败／闲置资源仅纳入一次。服务本征活动为零而已归资源为正时，原因果组保留绝对向量并阻止该标量服务因子。支付/退款请求单元改用c_capital的实际目标X_request和独立日志目标x_request：x_request为正时F_request=X_request/x_request，x_request*F_request=X_request后再仅除Q一次。全服务方事件数不得再除已归属目标向量，物理归属后不得再乘事件份额。资本/共享设备组件先归属再构造该目标因子；零请求正资源遵循c_capital互斥绝对量路径。 | reserved_m3; reserved_m2; duration_h; task_h; cleaned_m2; kWh_readings; bag_kg; typed_event_ids; matching_B_D; ownership; c_capital_component_vectors; all_matching_user_request_counts; target_native_x; target_component_X; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; component_source_version; all_provider_closure | x_by_card; matched_source_vectors |  |
| c_waste | w_pack; w_empty_pack; w_crumb; w_box; w_kraft; w_ldpe | 每个新物理废物载体从首次责任废物链入口到最终责任去向只设一条链，以不变载体/父ID识别。x_waste为首次入口实际载体质量，只计一次，不是各交接或接收处理质量之和。同载体拒收、退回、改道及重送仍为该链保管/转移事件，绝不再产生完整链x。记录逐阶段进入/退回/库存及质量/组成变化；部分处理子载体关联父ID并续在原链内，不在零售接口另作初始载体。完整链B含全部实际尝试、拒收载荷、退回运输、暂存、部分处理及最终处理/资源；D为全部匹配新载体首次入口质量之和，不仅接收质量。对匹配载体按c_allocate分直归/残余组件并保留X_target。目标链因子X_target/x_waste仅用一次。接收质量为零而投入/资源活动为正时保留全部实际X_target及首次入口x；最终去向未决意味着链不完整，不作零负担也不除以接收零。逐组件仅一种表示：经核完整链资源，或组装入该链的互不重叠实际单阶段资源。不得在完整链来源上再加阶段来源，或每次重复交接乘完整链因子。若只有阶段来源，记录各自唯一阶段事件/本征分母关口，先组装含失败/退回阶段的实际绝对向量，再算一次链因子。首次链入口之前分离的空初包装、碎屑及残余带包内容物，是组成互斥的独立实载体；完整或部分开封复合载体无需机械拆分。 | new_carrier_id; parent_child_lineage; first_chain_entry_mass; actual_state_composition; acceptance_contract; every_transfer_return_attempt; stage_id; partially_treated_residue; chain_final_fate; gross_direct_residual_resources; all_matching_first_entry_masses; custody_stock; ownership | x_waste_by_carrier; complete_chain_target_vector; chain_factor; transfer_stock_balance; unresolved_fates |  |
| c_exchange | atmospheric exchange cards | 采用实际供应者验证、逐实测条件历史片段每包累计转移物种质量kg，各方向独立，或其经验证上下界。仅求不重叠片段和责任包装暴露：X_s,d=sum_j,k m_s,d,j,k。累计转移已积分，不得再乘时间、面积、厚度或压力。来源若给透过系数/速率，须先另有维度明确模型及验证才可用，不默认换算。产品/顶空气体内部反应在实际越界前仍为内部。披露物种、气态/空气介质、相关碳来源、本征方法和不确定性；界限产生区间结果，不虚构中点/零。超来源验证条件、相反方向通量未知或新增物种阻止完整标量结果。 | pack_id; species; direction; source_cumulative_mass_or_bounds; matched_package_condition_history; exposure_segments; boundary_owner; species_origin | X_species_direction; directional_bounds; exchange_uncertainty |  |
| c_normalize | all inventory rows | 组闭合后所有输入/输出A_i=x_i/Q，仅一次，单位为每1kg实测装填净质量当量的本征单位。参考产出Q/Q=1。货物x_goods,g严格为c_stock的O_g/P_g/I_g唯一ID m0之和减互斥C_g/E_g可转库存m0之和，保留未回收损失，不只Q；来源向量用同一原ID集合。货运用c_freight已归X_target及目标因子，废物用c_waste首次链入口x及一次链X。完整目标负担含所归原向量及全部实际资源；I=B_target/Q。不确定性保留x/B与Q联合协方差，含共同校准及关联包装界限；区间仍作区间结果。不平均分别归一化子期间，也不按最终水分重标库存。 | Q; x_by_card; T_freight; x_goods_by_g; original_ID_set_vectors; X_species_direction; target_absolute_vector; stock_transfer_vectors; covariance; X_freight_target; complete_chain_target_vector; first_chain_entry_masses | A_i; impact_per_reference; propagated_uncertainty |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | reference and every card/source | 具体流UUID未核实且留空。数据集完成前核实际官方直读响应及回执/哈希、状态、准确中英名、流类型/状态/介质/属性/单位及真实实例适用性。历史Mass/kg支持不绑定货物/服务/废物/空气流。一个流身份不能表示不同配置/来源时拆分，不强配近似命中。 | 逐实例原件/签字台账/完整来源/校准及中英全文字段核对。 |
| q_coverage | all protocols | 每字段具明确负责人、校准/来源证据、准确位置/时间、单位、覆盖和缺失/不确定性状态。完整闭合组含失败销售、闲置预留、索赔和损失。逐条件卡保留正发生记录或来自实际操作/材料/条件的肯定未发生证据。未知不等于not_applicable；必需来源、包装物种界限、当前平衡或身份缺失阻止相应完整结果。 支付/退款完成还须有准确目标请求成员、独立x_request、实际组件归属X_request及c_capital互斥F_request=X_request/x_request或零活动绝对量路径；拒绝以全服务方事件数再次缩放目标X。 | 逐实例原件/签字台账/完整来源/校准及中英全文字段核对。 |
| q_comparability | retail_service | 在标题、结果单位及元数据突出装填质量当量基准，并披露实际包装配置及交付状态差异。仅比较等效配方/功能/服务边界和一致来源分配。无普适水分/单块质量/包装件数默认值，不推断营养或法律合规。未明确权重及分结果不得合并不兼容g。 | 逐实例原件/签字台账/完整来源/校准及中英全文字段核对。 |
| q_projection | bilingual record | 保留准确规则/卡/协议身份及完整中英条件、公式和责任。正常sync须投影每个支持字段；有限计量检查不构成科学、身份或翻译批准。 | 逐实例原件/签字台账/完整来源/校准及中英全文字段核对。 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_complete | retail | 声称数据集完成前核范围/关口、m0到包装/Q追溯、物理库存/物种及原向量平衡、资源唯一归属、各条件发生、准确身份及来源B/D、完整不确定性与中英投影。缺输入或不支持关系仍不完整，schema/有限检查不能单独批准方法。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 相同实测装填净质量当量/g/摊位边界的下游建模。 |
| allowed_use | 身份/来源/采集/去向完整后按本方法同边界使用。 |
| excluded_use | 不是当前交付湿重、营养等价、整叶平均或合规认证。 |
| required_metadata | g/配方/夹心/涂层/过敏原；准确供应者/批次/包装结构/气氛/规格；逐包装实测净装填记录m0及其称量关口；常温放行/效期/完整性条件；原订单/权益/索赔时钟；主体/场址/期间；装填质量当量Q与另列当前实际质量；来源关口/B/D/哈希、分配、不确定性及身份缺口。 |
| required_quality_disclosure | 单独披露实测装填当量与当前质量、未知/代理/界限/未发生证据及传播不确定性。 |
| update_trigger | g/配方/包装/条件/供应来源/路线/合同/方法改变或晚到索赔。 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-leaf | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62425 | 分类叶含烘焙货物，不提供定量清单因子。 |
| un-route | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | 市场摊位是624允许路线，不是实际交易证明。 |
| fda-class | official_guidance | https://www.fda.gov/product-categories-and-products | 跨品牌甜饼干/曲奇及薄脆饼干类别，区分独立食品套装。不采用份量默认值。 |
| fda-dry | official_guidance | https://www.fda.gov/regulatory-information/search-fda-guidance-documents/draft-guidance-industry-establishing-sanitation-programs-low-moisture-ready-eat-human-foods-and | 草案指引页：薄脆饼干为低水分即食实例，干食品仍需卫生；不是普适限值或全球强制规则。 |
| ghg-product-allocation | standard | GHG Protocol 2011 Product Life Cycle Accounting and Reporting Standard，第9章；https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 细分／直归、已证明因果物理关系及固有非物理时共同关口经济分配、产出一致。烘焙特定驱动准入及五年窗口为候选 PCR 政策，不是实际模型已验证。 |
