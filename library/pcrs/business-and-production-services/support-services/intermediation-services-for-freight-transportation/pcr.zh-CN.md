---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-freight-transportation
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 单辆汽车国内公路货运经纪服务

## 1. 范围与适用性

本规则适用于独立取得经纪报酬、为一辆可正常行驶的乘用车安排美国本土相连各州境内点到点公路货运的经纪服务。乘用车作为货物承运。托运人提出委托，独立签约的公路承运人接受该订单。经纪方负责受理、匹配承运人、发出运输委托及确认订运。承运人依据自身经营资质和运输条款提供运输服务。

Montway LLC 的公开客户条款提供了这一角色的实例。条款区分了承运人接受订单时经纪方取得的报酬，以及托运人可另行支付给承运人的运费。适用服务路径中，承运人的运输条款和运输单据明确其在该票运输中的义务。Montway 的企业客户条款也明确经纪和运输职责与报酬的区分，经纪方可将两项款项列在同一张发票上。即便合并开票，仍应保留能够分辨实际款项的证据。公开条款和监管资料可核实该服务模式并指明采集对象。数量与具体订单状态需由服务提供方记录证明。

CPC 3.0 85630 涵盖多种渠道和运输方式的有偿货运中介服务。本规则排除经纪方承运、在承运人指挥下调度其依法接受的货运业务、仅发布货源信息、旅客运输、代驾送车、多辆汽车同票托运、多式联运、跨境安排、独立物流咨询以及另行提供的报关或货代。包装、货物保管、装载、仓储和实际运输归于各自的服务提供方。与运输义务无法拆分的经纪服务不适用本规则。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-freight-transportation |
| classification_refs | CPC 3.0 85630 货运中介服务，较窄范围 |
| covered_products | 由独立公路承运人承接、以一辆可正常行驶的乘用车为货物的国内公路运输有偿撮合 |
| excluded_products | 实际运输和代驾送车、承运人内部调度、仅发布货源、多辆汽车或多式联运经纪、货物保管、包装、仓储、报关以及独立货代或咨询服务 |
| representative_product | 一项已确认且经纪报酬可单独识别的单辆可正常行驶乘用车公路托运安排 |
| production_route | 受理完整托运订单 → 审核并向独立承运人发出运输委托 → 取得承运人接受记录 → 向托运人确认安排 |
| market_state | 已记录承运接受及托运确认，经纪报酬可单独识别，运输义务由承运人另行承担 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 将一辆可正常行驶的乘用车作为货物的托运委托匹配给具备相应资质的独立公路承运人，并发出订运确认 |
| How much | 1 项已获承运人接受的经纪安排 |
| How well | 承运人已接受单笔运输委托，确认安排已送达托运人，起讫地和提货时段符合订单，经纪报酬可单独识别 |
| How long or cycle | 从完整订单受理至告知托运人承运人已接受的一个订单周期。按照下文状态规则归集更正与取消的行政工作。 |
| reference_flow_link | confirmed_brokerage |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已确认的单辆汽车公路货运经纪服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 经纪方和资源使用场所、报告期及合格订单组、脱敏订单键、托运人与独立承运人角色及安排时的经营资质、美国本土相连各州境内起讫地和提货时段、全程公路运输及单辆可正常行驶的乘用车作为货物、订运渠道、承运接受及托运确认凭据、经纪费或佣金的付款方及对账依据、变更和取消、共用资源分配和缺失数据 |

一项表示一笔经纪安排，与原生计数参考单位 Item(s) 的换算因子为 1。承运交付、货物质量、距离、价格及吨公里表征其他属性或产出。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_confirmed | confirmed_brokerage | 项目数量 | item | 按 cp_orders 将唯一经纪订单与承运人接受的运输委托、发出的订运确认和结算状态核对。按同一订单组内合格且已确认的经纪安排归一化。货物质量、车辆装载数量、公路里程和吨公里均不得用作分母。 |
| physical_resources | 所有清单行 | 各交换相应属性 | 记录使用的单位 | 保持各资源的记录期及单位。必要时以有据可查的单位换算将实测用电量换算为 kWh。通话计费时长、托管工作负载和款项分别保持各自的单位。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 经纪方收到满足条件的完整单票订单，具备提货和交付信息以及可单独识别的运输安排委托。 |
| starting_condition_role | 前景受理起点。即使询单未进入正式受理，也将报价和受理工作记录在合格服务的工作量池。 |
| product_classification_scope | 在 CPC 85630 一般经纪概念范围内，向独立承运人安排该公路货运订单并单独获得报酬。 |
| recursive_input_rule | 外购同类经纪服务仅在能够核实其承担的确切独立任务和边界时单列投入。角色重叠或无法追溯的经纪链应提交范围审查。 |
| upstream_dataset_requirement | 为所归属的公用工程、外购通信及托管服务匹配范围、地理、期间和单位均已核实的数据。核对与服务商清单重叠的部分。 |
| disclosure | 说明经纪委托、独立承运义务、资源使用地点和供应方、撮合终点、款项拆分以及由其他提供方承担的服务。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| brokerage_role | 合同范围 | 核实经纪方控制经纪工作，托运人决定托运委托，具备资质的独立承运人接受运输义务。核实实体、经营资质、托运人对经纪条款的接受、该订单的承运义务以及经纪报酬与付款方。排除完全在承运人指挥下以其正式代理人身份调度的业务，以及经纪方承担承运或全程运输责任的安排。 | unsd-cpc-introduction, unsd-cpc-85630, usdot-broker-records, usdot-dispatch-guidance, fmcsa-montway-authority, montway-customer-terms |
| service_endpoint | 订单和订运 | 纳入受理、报价、寻找和审核承运人、承运接受及向托运人发出订运确认。纳入同一运输安排实际发生的更正、取消和对账行政工作。承运调度控制、驾驶、车辆燃料、货物保管与交付在经纪清单边界之外。运输单据可用于证明承运人角色或关联记录。 | montway-customer-terms, montway-business-terms |
| separate_services | 相邻服务 | 将货物包装与搬运、汽车装载、保管、实际运输、贮存、报关、货代和独立运单或物流咨询产出排除在外。将订运确认作为已安排运输的凭据。独立运单服务和多式联运组织可归入 CPC 67910，其注释明确排除货运中介。 | unsd-cpc-85630, unsd-cpc-67910, montway-customer-terms |
| fee_separation | 财务记录 | 将可单独识别的经纪报酬、付款方及承运收费关联到同一订单。使用按项列明或可独立对账的合同、发票和结算记录，并纳入退款及贷项。代收代付的运费、滞留费和其他承运费用不可确立经纪产品流或环境清单数量。 | usdot-broker-records, montway-customer-terms, montway-business-terms |
| resource_boundary | 服务提供方活动 | 按实际发生情况计入属于经纪服务的计量运行电力、商务语音通话和托管订运工作负载。按研究边界判断其他实际交换的重要性，分别记录其身份和采集方法。将匹配数据集已覆盖的服务供应和基础设施归于上游，核对任何独立采集部分，避免重复。 | ec-pef-2021 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| place_order | 安排独立公路承运 | required | 向独立承运人发出合格运输委托并通知托运人其已被接受 | 经纪受理、承运人匹配和确认，含归属的询报价和异常处理工作 | 1 item |

### 过程：安排独立公路承运（`place_order`）

#### 输入

##### 产品流

###### 经纪办公用电（`office_electricity`）

纳入已声明计量边界内归属于经纪办公室及设备的低压电力。采用实际供电及分时记录。依据有物理证据的数据分摊共用电力。

- 选定流：低压电力
- 流属性/单位：能量 / kWh
- 数量规则：经核对的经纪用电量除以合格已接受安排数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_power`
- 来源：`ec-pef-2021`

###### 外购语音通话（`voice_calling`）

经纪工作使用外购语音通话完成受理、承运人沟通、确认或异常处理时纳入。将经纪业务线路通话及计费使用记录与订单组对应。

- 选定流：商务语音通话服务
- 流属性/单位：时间 / min
- 数量规则：经核对的经纪通话分钟数除以合格已接受安排数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_voice`
- 来源：`montway-customer-terms`、`ec-pef-2021`

###### 托管订运算力（`booking_compute`）

订单托管系统能够提供经核实的工作负载数据时，纳入外购虚拟处理器时间。核实用量是计量的执行时间还是配置容量，并匹配相同口径的上游服务。

- 选定流：托管虚拟处理器服务
- 流属性/单位：虚拟处理器时间 / vCPU-hour
- 数量规则：经核对的订运虚拟处理器小时数除以合格已接受安排数量
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_compute`
- 来源：`ec-pef-2021`

#### 输出

##### 产品流

###### 已确认的经纪安排（`confirmed_brokerage`）

根据订单、承运接受、订运确认和报酬凭据统计合格安排。承运下的交付属于独立服务产出。

- 选定流：已确认的单辆汽车公路货运经纪服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：1 item
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_orders`
- 来源：`montway-customer-terms`、`usdot-broker-records`

审查外购数据存储、本地办公资产、单独收集的废设备及其他实际交换的重要性。采用业务记录和范围匹配的供应或处理数据集分别增列交换。分别记录有证据的未发生情况及数据缺失。避免将承运车队的燃烧排放或电力供应排放当作经纪服务的直接排放。

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocate_direct | 电力、语音通话及算力 | 优先按有任务关联的记录、专用电表或专属工作负载归集。对共享资源，以实测设备运行状态功率和关联的运行时段分配设备活动用电。仅在共享办公用电负荷经证明可比时按记录工时划分。按通话分钟数分配计费语音服务，按匹配的租户或实测工作负载时间分配共享托管处理器服务，并分别与各自总量核对。记录和核对归属待机负荷以及各服务组。 | ec-pef-2021 |
| allocate_failure | 未订运报价与订单变更 | 将重复发出运输委托以及同一订单变更所耗资源归到该订单。将放弃、被拒或承运接受前已取消的询单按渠道和场址与可比范围内工作形成资源池，并采用有证据的资源分配依据。上述未完成工作进入分子，产出计数为零。披露其状态及数量。 | ec-pef-2021, montway-customer-terms |
| allocate_completion | 已接受订单、替换与取消 | 经纪订单具备订运确认及已取得的经纪报酬凭据时，每笔原始订单至多计一项已确认安排。后续取消且未实际运输时，只有合同确认经纪工作已完成并有记录证明保留了单独经纪报酬的安排才可计数。单独披露此类订单，纯罚金、撤销及未确认订单不计入。对同一订单的承运人替换、更正、贷项和重新订运不得多计。只有不同撮合对应独立托运订单，且各自具备承运接受确认和独立报酬凭证时，方可计新的一项。 | montway-customer-terms, usdot-broker-records |
| allocation_limit | 其他服务及未解决数据 | 仅将经纪方工作分配至该产出。对于缺乏合理工时或资源驱动依据的重要共享资源池，报告数据缺口。经纪费和运费用以证明交易，不能代替材料、能量或活动量。合格已接受安排为零的订单组不发布归一化结果。 | ec-pef-2021 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_orders | place_order | 已接受产出及服务资格 | 经纪协议、订单及订运台账、承运合同、财务记录 | 订单键、角色及关联所有权、经营资质、起讫地、汽车数量和状态、提货时段、报价及委托及接受和通知时间、决定状态、变更与替换关联、佣金与付款方、承运收费和调整 | 将经纪订单、承运承诺、订运通知和收费记录匹配。对状态变更去重并保留事件历史。 | item | 各订单及变更 | 明确起讫规则的完整匹配订单组 | 所有提供经纪活动的渠道 | 每参考流 | 核对后的记录键、经营资质凭证及已脱敏的接受、通知和独立报酬记录 |
| cp_work | place_order | 共享办公分配及未达成询单 | 任务及工时记录 | 业务或服务组、任务、渠道、场址、起止时刻或时长、待机状态、人员或设备键、订单状态 | 按任务和时间关联工时表或活动记录，剔除重叠并将已分配工时与待机时间同经纪团队总工时核对。 | min | 每项任务或有记录的代表性观测期 | 与资源记录期及订单组匹配 | 所有贡献工时的办公室或远程团队 | 每参考流 | 活动日志覆盖及工时核对，并记录已放弃工作的贡献 |
| cp_power | place_order | 低压电力投入 | 供电账单、计量日志及实测设备作业工况 | 地点、电表时段及边界、读数、kWh、供电地区、设备及各工况功率、运行时段、共享及待机用能 | 优先采用专用电表。对于共享用电，有依据时匹配设备测量、工况和 cp_work。将分配及未分配电量同计量总量核对。 | kWh | 每个电表间隔及报告期 | 与 cp_orders 及工作记录匹配 | 参与该研究订单组的办公室及其他受控场所 | 每参考流 | 核对后的账单、计量边界和实测负荷或工况观测 |
| cp_voice | place_order | 外购语音通话投入 | 通信运营方记录及经纪通话日志 | 供应方与服务、期间、渠道、时长、脱敏线路及任务或订单键、分配资源池 | 在可行时直接关联实际通话记录。按适用计费口径以计量用量核对分配和未分配分钟总量。 | min | 每次通话，按账单期间核对 | 与 cp_orders 及工作记录匹配 | 经纪方用于合格工作的线路 | 每参考流 | 供应方用量单和按任务关联且去标识化的通话日志 |
| cp_compute | place_order | 外购托管订运算力投入 | 云服务清单及工作负载记录 | 服务与区域、租户、任务键、用量单位、处理器容量与时长或实测处理器用量、待机、报告间隔 | 按租户和活动记录将购买用量关联至订运工作负载。用有据可查的资源驱动依据分配共用部分，并按相同口径同供应方记录核对。 | vCPU-hour | 每一计费或计量间隔 | 与 cp_orders 及工作记录匹配 | 相关托管区域、账号及工作负载 | 每参考流 | 可追溯的供应方用量导出、服务及工作范围及其覆盖披露 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_orders | confirmed_brokerage | 核对状态后统计不同的合格已接受订单键。仅按 allocate_completion 纳入已披露且在接受后取消的已完成经纪安排。 | cp_orders | 合格已接受安排数量 N | montway-customer-terms, usdot-broker-records |
| calc_power | office_electricity | 汇总订单组内直接归属及核对后分配的 kWh，含合格未完成工作的用量，并除以 N。 | cp_power, cp_work, cp_orders, N | 每项已接受安排的用电量，单位 kWh | ec-pef-2021 |
| calc_voice | voice_calling | 汇总合格范围内直接关联及分配的通话分钟数，含合格未完成工作用量，并除以 N。 | cp_voice, cp_orders, N | 每项已接受安排的分钟数，单位 min | ec-pef-2021 |
| calc_compute | booking_compute | 按统一的供应方计量口径汇总订单组内直接归属和分配的虚拟处理器小时，含合格未完成工作用量，并除以 N。 | cp_compute, cp_orders, N | 每项已接受安排的托管算力，单位 vCPU-hour | ec-pef-2021 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_order_join | 服务边界 | 关联订单、已匹配承运人、接受和通知以及经纪报酬与承运收费。记录拆分、贷项、替换和取消状态。发布清单不得包含个人信息。 | 关联并脱敏的合同、事件和台账记录 |
| dq_resource_match | 前景活动 | 采用与计数订单匹配的期间、场址及工作负载。记录跨订单组时间边界的工作处理、分配覆盖、代理数据不确定性及共用待机和未完成工作处理的敏感性。 | 账单、计量或用量日志、工作记录和对账 |
| dq_missing | 前景数据缺口 | 区分记录为零、有证据的未使用及数据缺失。缺少供应方记录不能认定为零。报告数量仍未解决或背景数据匹配不当的重要限制。 | 覆盖声明、匹配或缺失的供应方数据 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| check_eligibility | 订单与参考流 | 要求一辆可正常行驶的乘用车作为货物，由独立各方明确其角色后在美国本土相连各州境内安排全程公路运输，并有已接受的运输委托、向托运人的通知记录及经核对的报酬。使用承运承诺核实另行提供的运输服务。 | montway-customer-terms, usdot-broker-records |
| check_count | 计数与取消 | 核对每个合格原始订单计一项，承运接受前取消的订单产出不计数。审查重复、替换、撤销和接受后取消，包括延迟入账的调整。 | montway-customer-terms, usdot-broker-records |
| check_exchange | 清单一致性 | 核查统一的合格订单分母、期间及分配范围。要求每项适用清单行有有效采集方法与记录明确的资源驱动依据，并匹配合适的上游数据或披露缺口。承运运输独立处理。 | ec-pef-2021 |
| check_fee_split | 经纪服务范围 | 当合并报价无法拆分或合同角色不明确时，将适用性判为未确定。确认代收代付运费未将运输服务纳入经纪产出。 | usdot-broker-records, montway-customer-terms, montway-business-terms |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 具备服务提供方粒度的数据采集并经所需审查后，可作 secondary_dataset 或 background_dataset |
| downstream_use | 使用独立承运人时，对单票国内公路运输的独立撮合服务建模 |
| allowed_use | 技术和地理可比、独立取得报酬且采用相同单位和取消处理规则的撮合安排 |
| excluded_use | 承运燃料、线路表现、运输强度或吨公里、运输报价、无法拆分的捆绑物流服务或整个 CPC 85630 的平均值 |
| required_metadata | 资源使用国家和场址、期间、经纪路径和订运渠道、承运安排角色、接受与收费会计口径、订单组规则、清单覆盖和背景来源 |
| required_quality_disclosure | 计数、未完成尝试及承运接受后取消订单的比例、期间匹配、电力和供应方服务数据覆盖、分配敏感性及重要未解决交换 |
| update_trigger | 经纪或承运角色、确认规则、取消与收费结构、场址或订运系统、供应方范围或观测到的共同工作量分配变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-introduction | official_guidance | [联合国统计司《CPC 3.0 导言》，第 33 段](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Introduction.pdf) | 非金融中介属于第 85 部下的独立产品 |
| unsd-cpc-85630 | official_guidance | [联合国统计司《CPC 3.0 解释性注释》，2025 年 6 月 30 日，第 452–453 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=452) | 有偿撮合且中介方不承运，分类范围较本公路案例更广 |
| unsd-cpc-67910 | official_guidance | [联合国统计司《CPC 3.0 解释性注释》，2025 年 6 月 30 日，第 377 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=377) | 其他货运服务及对 85630 货运中介的明确排除 |
| usdot-broker-records | standard | [美国联邦法规 49 CFR 第 371 部，第 371.2–371.3 节](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-371/subpart-A) | 经纪人、承运人正式代理和经纪服务的定义，以及区分经纪报酬、非经纪服务与代收代付运费的交易记录 |
| usdot-dispatch-guidance | official_guidance | [美国联邦汽车运输安全管理局《经纪人和正式代理的定义》最终指导，88 FR 39368，第四部分 A、B、D](https://www.federalregister.gov/d/2023-13080) | 根据服务实际开展情况区分有偿撮合、承运人代理调度和货源信息发布 |
| fmcsa-montway-authority | official_guidance | [美国联邦汽车运输安全管理局 Montway LLC 企业概况，USDOT 2239816，MC-611862](https://safer.fmcsa.dot.gov/query.asp?query_param=MC_MX&query_string=611862&query_type=queryCarrierSnapshot&searchtype=ANY) | 核实案例企业的财产货运经纪资质 |
| montway-customer-terms | standard | [Montway Auto Transport 客户条款，第 1、3、6–9 节](https://www.montway.com/terms-and-conditions) | 经纪协议、完成终点、独立承运义务、经纪报酬和独立运费余额，以及取消和报价变更。该条款不提供活动量或其他清单数据。 |
| montway-business-terms | standard | [Montway LLC 企业客户货运经纪服务条款，第 1–4、6、15 节](https://www.montway.com/terms-conditions-b2b) | 核实独立的承运派车协议和角色，以及经纪佣金和承运运费的区分，包括合并开票情形 |
| ec-pef-2021 | official_guidance | [欧盟委员会建议 (EU) 2021/2279，附件一，第 4.2、4.5 节](https://eur-lex.europa.eu/eli/reco/2021/2279/oj/eng) | 活动数据采集、细分和物理分配原则。经纪服务特定的资源驱动依据须通过服务提供方证实。 |
