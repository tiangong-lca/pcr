---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.on-line-gambling-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 单期开奖电子彩票的在线登记及确认

## 1. 范围与适用性

彩票经营方通过直接数字渠道，为已排定的开奖接收非订阅、可逐注核证的参与记录。方法纳入受理和审查请求、在权威彩票记录中为指定一期开奖登记有效电子单注、向授权账户首次提供该注匹配确认，以及承担这些工作实际使用的运营设施和供方。多注订单必须能够逐注、逐期与权威已提交记录及首次可用确认一一核对。捆绑订单无此勾稽时不纳入计量。

联合国解释性说明将在线博彩列入 96921，并在相邻其他博彩子类列彩票组织和销售。此范围限在线登记及确认。新罕布什尔州彩票机构官方资料说明真实在线开奖型彩票交易渠道及面向玩家的成功确认。条款区分权威系统购票凭证、仅供参考的交易历史和其他界面。其 2025 财年报告亦在 iLottery 中分别列开奖型产品及电子即开型。公开购买说明和收入均不能得出官方有效单注计数或设施公用量。[unsd-cpc-online-lottery, nh-online-draw-channel, nh-ilottery-terms, nh-fy25-operations]

排除零售终端或纸票销售、第三方代购交付、组织或执行开奖、电子即开型结果、体育博彩、订阅续期、独立充值或提现、奖项兑现及另定范围的长期归档。购买者个人出行和设备、一般广告及与该渠道无关的账户活动不进经营方侧清单。由第三方支持登记及首次确认时，按实际作业责任和已签服务或无重叠计量纳入。公开技术资料不能证明经营方实装设备或实际归属。[itu-ict-service-model, pef-physical-allocation]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.on-line-gambling-services |
| classification_refs | CPC 3.0 96921 在线博彩服务，较窄候选范围 |
| covered_products | 经营方为指定一期提供单注直接在线账户登记及首次确认 |
| excluded_products | 独立充值或提现、零售和代购、开奖运营及领奖、电子即开型或其他博彩、订阅及营销 |
| representative_product | 一项由权威彩票经营方就指定一期登记的有效电子单注，且已可由授权账户取得匹配确认 |
| production_route | 受理和审查请求、实际账户或支付作业、核权威登记、提供可用确认、对账裁定和实物资源 |
| market_state | 权威单注单期记录经核维持受理状态，且授权账户已有匹配确认可用 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为已排定的一次开奖登记一注合格电子彩票，向授权账户首次提供对应确认 |
| How much | 一注已交付且受理的有效单期电子彩票参与记录 |
| How well | 需要唯一且获准的单注单期权威记录，对账后保持受理状态，并已核首次匹配确认可用。仅有付款、显示订单号或账户历史均不满足。 |
| How long or cycle | 从可归在线准备开始，至合格批次的权威登记、首次核实确认可用和首次运营对账均完成后结案。计为确立最终有效裁定所需的更正。独立开奖、领奖及结案后归档另分。 |
| reference_flow_link | confirmed_single_draw_entry |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 权威登记并确认可用的单期在线电子彩票单注 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | 件 |
| 必需限定信息 | 责任经营方及渠道, 游戏和开奖场次, 单注及订单映射, 权威接受状态, 授权账户首次可用凭证, 重试置换及作废, 账户结算和资格控制, 托管地区和计电边界, 时段及分配驱动覆盖, 记录和身份局限 |

以关联经营方、游戏、开奖及唯一权威受理单注的假名键去重。首份可用确认须由经营方或负责交付的委托方给出有据记录，匹配该注及其授权账户，不要求客户点击或阅读。单凭提交、充值、钱包扣款、支付授权、用户截图、交易历史及合并订单数量不足。重复通知或重发仍关联同一注。取消、失败、未决或作废且在对账最终裁定为不合格的单注不增加产出。退款与权威作废是两个事实，原记录确由新记录代替时核有效裁定及承接关系一次。对已交付有效记录的后续独立服务，与纠正本项交付事实分别处理。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_active_confirmations | confirmed_single_draw_entry | 物品数量 | item | 对账后，以唯一的权威受理单注单期且确认已匹配可用各计一次。 |
| measure_distinct_compute | channel_host_compute, commit_host_compute | 虚拟计算时间 | vCPU h | 核实际托管方计得计算分摊及同口径期间。实际关联的空闲和预留需有责任及计量资料，不能将处理器时长当定额电耗。 |
| measure_gross_electricity | channel_operator_grid, commit_local_grid, local_cooling_grid | 能量 | kWh | 为不重叠职责计或有据推实电量。制冷和变电仅在电表总量及关联上游均未包含时单计。 |
| measure_storage_and_traffic | account_authority_storage, audit_replica_storage, confirmation_network_data | 按行列容量时间或传输量 | 按行列 GB h 或 GB | 对界定时期实际占用存储计量，再按各链路界面实际累计传输量且不重叠。区分逻辑容量、物理量、配置量并核实际副本。 |
| measure_provider_and_asset_count | eligibility_check_service, external_payment_service, confirm_provider_message, channel_workstation_asset, commit_server_asset | 物品数量 | item | 按各行实际定义计实供次数或识别设备。资格、付款、消息送达与有效记录分别计量，设备依据同口径寿命。 |
| track_retired_equipment | retired_server_waste, retired_workstation_waste | 质量 | kg | 未含整体寿命处置的废物核真实退役质量及接收方，区分复用并核寿命份额或处理范围。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际运营彩票、有可追责线上经营者及有据授权渠道、权威记录保管者、负责结算及确认的各角色 |
| starting_condition_role | 既有账户及技术设施支撑交付。只计实际特定活动及有物理依据的份额。 |
| product_classification_scope | 一注指定单期电子彩票经直接在线权威入账并首次向账户提供确认 |
| recursive_input_rule | 按有据责任将托管或自营算力、存储和网络、实际支付、账户与资格职责、能耗及设备和实际处理各链接一次。 |
| upstream_dataset_requirement | 实际处理工作量、部署地域、供方接口、用电边界、存储和流量覆盖、设备配置和有据寿命以及退役路径。 |
| disclosure | 说明权威保管责任且不披露账号保密信息或个人数据，首供和生效作废或申诉处理、批次、上游与设施覆盖及未核实工作。 |

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| boundary_ingress | prepare_channel, record_entry | 归可归渠道就绪、资格核验与审查穿越实际经营边界，含本路线有据拒绝和重试。按实物供方和表界分开预先独立注册、电子即开及其他游戏和账户业务。 | nh-online-draw-channel, nh-ilottery-terms, nh-fy25-operations, itu-ict-service-model |
| boundary_payment_and_record | record_entry, external_payment_service | 区分既有余额支取、付款授权、独立外部供方实做及权威有效单注登记。付款与撤回不决定登记状态，仅已证实际职责才加外部支付环节。 | nh-ilottery-terms, pef-physical-allocation |
| boundary_confirmation | provide_confirmation, confirmed_single_draw_entry | 要求唯一权威单注、对应开奖和可核授权账户首次可用确认。保留入账未可用、失败及重复确认的实耗，不增加多项产出。纳运营对账，截图和混合账户历史无权威记录效力。 | nh-ilottery-terms, nh-online-draw-channel |
| boundary_hosting_and_closure | reconcile_support, commit_host_compute, account_authority_storage, audit_replica_storage | 共用在线渠道、数据中心公用及设备须划分独立研发、零售、后来开奖领奖及结案后长期归档。托管、网络存储、设施能电、设备工况按同一有据界面不复计。需要时记录结案前监管或审计责任实耗，不假定留存时段。 | itu-ict-service-model, nh-ilottery-terms, pef-physical-allocation |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `prepare_channel` | 运营线上渠道并核受理请求 | required | 追踪渠道准备及实际请求与核验。排除他用站点及账户使用。 | 渠道及资格作业 | 每参考流 |
| `record_entry` | 在权威记录登记合格单注 | required | 核生效记录键、保管主体与实支付责任，核重试和作废，不以支付代登记。 | 权威记录及账户操作 | 每参考流 |
| `provide_confirmation` | 向授权账户提供匹配确认 | required | 按单注键核授权账户首次有效可用，另记失败和重复。 | 参考服务及对应确认 | 每参考流 |
| `reconcile_support` | 核对技术范围、实际资源和退役 | required | 按真实裁定核结案、待机、存储、资产及接收方。 | 对账和设施核算 | 每参考流 |

下列卡片列出代表交换。仅按实际发生的条件采用各行，并按来源和流向确认实际单一交换。

### 过程：运营线上渠道并核受理请求（`prepare_channel`）

#### 输入

##### 产品流

###### 电子彩票受理渠道托管虚拟算力（`channel_host_compute`）

记录能归供方计量或有据分配的处理器时长，计真实就绪。扣独立业务并避免重复负担，说明算力边界及处理性能种类。

- 选定流：电子彩票受理渠道托管虚拟算力
- 流属性/单位：虚拟计算时间 / vCPU h
- 数量规则：依据 cp_channel_compute 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_channel_compute`
- 来源：`itu-ict-service-model`

###### 外购在线彩票受理资格核验服务（`eligibility_check_service`）

一件为按实供方定义确已完成的一次入界核验。以不识别个人的汇总量证职责，失败检查也可能有实耗。不披露核验实现，不推定外部供方。

- 选定流：外购在线彩票受理资格核验服务
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_eligibility 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_eligibility`
- 来源：`nh-ilottery-terms`; `itu-ict-service-model`

###### 经营方开奖型彩票渠道支持设备用到场电网电力（`channel_operator_grid`）

在不重叠界面计自营专用或共享终端和房间回路实电。只计如必要记录和确认审查等本路职责，分供方支持、全址公用及一般账户工作。

- 选定流：经营方开奖型彩票渠道支持设备用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_operator_grid 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_operator_grid`
- 来源：`itu-ict-service-model`

###### 彩票单注受理支持用自营工作站（`channel_workstation_asset`）

按已证单独建模的设备真实寿命和共用工况。区分工作站和独立显示外设、托管设备，核实际更新及处理覆盖。

- 选定流：彩票单注受理支持用自营工作站
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_workstation 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_workstation`
- 来源：`itu-ict-service-model`; `pef-physical-allocation`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

该过程组若有实测交换，须逐一按实际流记录。

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

### 过程：在权威记录登记合格单注（`record_entry`）

#### 输入

##### 产品流

###### 权威单注登记用托管虚拟算力（`commit_host_compute`）

按实际托管界面计供方记录处理、对账及相关可用支持。避免与渠道托管算力及自营设备重复。运营方案例不能推定位置或硬件配置。

- 选定流：权威单注登记用托管虚拟算力
- 流属性/单位：虚拟计算时间 / vCPU h
- 数量规则：依据 cp_record_compute 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_record_compute`
- 来源：`nh-ilottery-terms`; `itu-ict-service-model`

###### 自营单注记录服务器用到场电网电力（`commit_local_grid`）

仅于实有自营记录用电直计或有据分时用。划出他用，分IT电与单列冷却，不重复已含供方负荷。

- 选定流：自营单注记录服务器用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_record_power 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_record_power`
- 来源：`itu-ict-service-model`; `pef-physical-allocation`

###### 权威入账服务用自营机架式服务器（`commit_server_asset`）

逐实装和清单识别自营设备及有据寿命工况。供方链接已含同组件或托管设备时不计。现有年限或价格不能替代实际寿命工况。

- 选定流：权威入账服务用自营机架式服务器
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_server 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_server`
- 来源：`itu-ict-service-model`; `pef-physical-allocation`

###### 可归单注的外部支付处理服务（`external_payment_service`）

仅可追本批并有证外部供方实做相容操作时适用。单有预存值内扣不计该外部服务。实际共充值入界时，用有据物理服务归属并排他转。

- 选定流：可归单注的外部支付处理服务
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_external_payment 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_external_payment`
- 来源：`nh-ilottery-terms`; `pef-physical-allocation`

###### 托管权威单注主记录存储（`account_authority_storage`）

按运营对账前经证必要留存实际占用乘时间，核物理或逻辑基准及供方覆盖。区分记录类型、重复版本和他项承诺，不套留存常数。

- 选定流：托管权威单注主记录存储
- 流属性/单位：数据存储容量时间 / GB h
- 数量规则：依据 cp_primary_store 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_primary_store`
- 来源：`nh-ilottery-terms`; `itu-ict-service-model`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

该过程组若有实测交换，须逐一按实际流记录。

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

### 过程：向授权账户提供匹配确认（`provide_confirmation`）

#### 输入

##### 产品流

###### 彩票在线确认可用所耗网络数据传输（`confirmation_network_data`）

记录不重叠范围实际传输量，计同批相容确认重试。按已知路径和流量分，去已含在托管及消息供方的量。

- 选定流：彩票在线确认可用所耗网络数据传输
- 流属性/单位：数据传输量 / GB
- 数量规则：依据 cp_network 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_network`
- 来源：`itu-ict-service-model`

###### 外购电子彩票单注确认送达服务（`confirm_provider_message`）

合同有据时以一件计真实供方送达操作，实重试计投入。不得推断实际邮件短信或应用供应，操作不替权威登记或另增产出。去数据算力等供方重叠。

- 选定流：外购电子彩票单注确认送达服务
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_notification 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_notification`
- 来源：`nh-online-draw-channel`; `itu-ict-service-model`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

###### 权威登记并确认可用的单期在线电子彩票单注（`confirmed_single_draw_entry`）

一注对应明确一期且经权威受理、首次匹配确认向授权账户可用。重复通知去重，按对账拒失败和作废版本，不以金额或胜率作产出。

- 选定流：权威登记并确认可用的单期在线电子彩票单注
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_entry`
- 来源：`unsd-cpc-online-lottery`; `nh-online-draw-channel`; `nh-ilottery-terms`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

### 过程：核对技术范围、实际资源和退役（`reconcile_support`）

#### 输入

##### 产品流

###### 单注确认责任内的托管审计副本存储（`audit_replica_storage`）

仅独立供给实际副本或审计核验存储时按运营结案边界计，去主存储已含副本及另定长期留存。按真实部署量基准分。

- 选定流：单注确认责任内的托管审计副本存储
- 流属性/单位：数据存储容量时间 / GB h
- 数量规则：依据 cp_replica 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_replica`
- 来源：`nh-ilottery-terms`; `itu-ict-service-model`

###### 本地记录设备单列冷却用到场电网电力（`local_cooling_grid`）

仅核实记录表及供方清单未含的不重叠制冷实测或物理有据估，列全部受益设备区域和需求不同时的分配。

- 选定流：本地记录设备单列冷却用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_cooling 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_cooling`
- 来源：`itu-ict-service-model`; `pef-physical-allocation`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

该过程组若有实测交换，须逐一按实际流记录。

##### 废物流

###### 已交电子废物处理方的退役机架服务器（`retired_server_waste`）

仅实际识别设备且查实处理，生命周期模型未含时列交付净质量。翻新或调配分账，末一交易时段不承担全处置。

- 选定流：已交电子废物处理方的退役机架服务器
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_server_waste 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_server_waste`
- 来源：`itu-ict-service-model`; `pef-physical-allocation`

###### 交电子废物处置的退役自营工作站（`retired_workstation_waste`）

只计拆分处理界面实交，质量部件收运、转售和废物分证并按工作用途份额计，不假定回收抵扣。

- 选定流：交电子废物处置的退役自营工作站
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_workstation_waste 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_workstation_waste`
- 来源：`itu-ict-service-model`; `pef-physical-allocation`

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

## 7. 分配与多功能性

| rule_id | applies_to | 规则 | 证据 | source_ids |
| --- | --- | --- | --- | --- |
| separate_functions | prepare_channel, record_entry, provide_confirmation, reconcile_support | 先按实际经营方、受托方、工作、技术、设备、地点和计量窗拆功能，再分配真实共同余额。分开奖型线上、电子即开、零售、广告、独立入金、开奖执行、领奖及后来归档，打包或分项各一次。 | 供方范围和实物用量、无重叠测量、状态分类及对账 | nh-fy25-operations, nh-ilottery-terms, itu-ict-service-model, pef-physical-allocation |
| allocate_shared_resources | channel_host_compute, commit_host_compute, channel_operator_grid, commit_local_grid, local_cooling_grid | 先归专用实测负荷。共用算力按相关处理工况或实测计算时段分配，要求处理性能及期间可比。冷却以实际回路或受供热工况，办公及就绪共用以相容设备实用时。需要有据物理关系和全部使用方正分母。通用交易数只在有据测试确认同类工作量时才可归。 | 同口径负荷轮廓及完整测量窗、经测工况比例、共用及排除范围与供方聚合凭证 | itu-ict-service-model, pef-physical-allocation |
| allocate_external_transactions | eligibility_check_service, external_payment_service, confirm_provider_message, confirmation_network_data | 计与路线及批次确实有关的供方实际操作，含有证失败用量。供方独立操作各一次，核计量等效；真正共用才按实证工况分配。扣款或退款金额不是物理驱动。仅归实际外部操作及有据共享入金辅助，去网络传输及托管重叠。 | 供方界面、作业和状态凭证、匹配路线的负荷 | nh-ilottery-terms, itu-ict-service-model, pef-physical-allocation |
| account_for_retries_and_failures | prepare_channel, record_entry, provide_confirmation, confirmed_single_draw_entry | 已结同批的实际提交、复核、撤销、可归待机及重复确认按同一实物基准计。进行中或暂未解决单注及无关任务另列。同一注重发不加产出，证实换注只关联一次最终有效记录。 | 裁定对账、非识别性勾稽、签发作废记录及相应资源范围 | nh-ilottery-terms, nh-online-draw-channel, pef-physical-allocation |
| allocate_hosted_storage_and_assets | account_authority_storage, audit_replica_storage, channel_workstation_asset, commit_server_asset, retired_server_waste, retired_workstation_waste | 按物理归属分别计容量和时间、实际供方设施或设备寿命同口径工况。自营件以适用负荷及全用途正寿命分母。拆分前核制造、服务、更新和退役的责任已含与否。 | 真实设备寿命记录、存储覆盖、技术寿命证据及残余去向 | itu-ict-service-model, pef-physical-allocation |

## 8. 前景数据采集、计算和质量规则

各材料按声明期间、路线、供方职责和批次对齐。保留聚合量及经核非识别状态裁定证据，不披露账号凭证、付款细节、玩家身份或私有设施数据。权威入账和确认由不同实体交付时，用授权凭证核对应。分别记录有证零及未知活动。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_channel_compute` | `prepare_channel` | 电子彩票受理渠道托管虚拟算力 | 受理渠道托管活动账 | 供方计期、职责、实测 vCPU h、活动和共用就绪、重叠 | 按地域和边界核实应用总量及入界流量，标他用及共同负荷，仅实供时归有据工况及预留。 | vCPU h | 逐供方计期 | 就绪和活动至运营对账 | 入界托管资源及供方已含组件 | 每参考流 | 合同覆盖、算力负荷可比及计量对账 |
| `cp_eligibility` | `prepare_channel` | 外购在线彩票受理资格核验服务 | 汇总资格核验服务账 | 非识别性事件键、供给单位、实操作负荷、结果分类和供方范围 | 计入界请求真实独立核验支持，失败仅实际用资源计，重复报告去重并排他申请。 | item | 逐经核工况事件或供方批 | 入界请求和重试核验 | 核供方责任及聚合台账 | 每参考流 | 实做工况、用途和没有操作重复 |
| `cp_operator_grid` | `prepare_channel` | 经营方开奖型彩票渠道支持设备用到场电网电力 | 经营设备电表及活动台账 | 电表回路、装置、时段电量、工作点、直用共用及活动待机覆盖 | 按实计经营支持与设施份额一次，对账外包及办公用电另接与否。 | kWh | 每有据时段或设备班 | 渠道就绪至实保障终止 | 独立自营工作站及关联电路 | 每参考流 | 校准记录及同口径时量工况划分 |
| `cp_workstation` | `prepare_channel` | 彩票单注受理支持用自营工作站 | 设备账及使用记录 | 设备台账、供应包、寿命证据、全用及适用量和复用或处理 | 观察实际使用，按同口径合格工况除全用途寿命，核装置范围。终末已含不另接。 | item | 逐相关职责及更换时复核 | 入界量及有据寿命工况 | 实际专用或共用工作站 | 每参考流 | 设备凭证、全业务正同口径寿命驱动 |
| `cp_record_compute` | `record_entry` | 权威单注登记用托管虚拟算力 | 权威服务聚合工况记录 | 供方计据、可归 vCPU h、服务类运行时段、全相关功能及共同待机 | 按托管权属计入账与对账，分托管及自营 IT 电量，同测算力不重归。 | vCPU h | 每供方窗及已结批次 | 权威登记处理和同期对账 | 已声明托管记录过程与地域 | 每参考流 | 以聚合记录核来源及工作负荷隔离 |
| `cp_record_power` | `record_entry` | 自营单注记录服务器用到场电网电力 | 本地记录服务器电表及作业范围 | 表号、电量、实际覆盖、角色时间重叠、变电和制冷标记 | 实独立支路或有据过程分配，扣托管及已计量，确定冷却基准。 | kWh | 逐计量窗 | 入账、可用保障与结案工况 | 自营场址设备界面 | 每参考流 | 直计时段凭证、校表及供方对账 |
| `cp_server` | `record_entry` | 权威入账服务用自营机架式服务器 | 服务器资产和寿命台账 | 实际设备或供方、装机与使用、用量工况及寿命终末 | 用真实件及全服务同口径全寿命单位，含共同就绪。核包供内容及终末一次。 | item | 部署及各可归时段 | 全用途寿命及声明批次实用 | 自营机架设备界面 | 每参考流 | 有据寿命及部件维修与整机去重 |
| `cp_external_payment` | `record_entry` | 可归单注的外部支付处理服务 | 外部支付供方聚合记录 | 实结外部供应、独立等效操作单位、特定范围、关联申请类及重叠 | 核外部实做与内扣及多回执分开，关联成立才取共享入金可归工况凭据。 | item | 每归属批或有据事件 | 相关外部支付实活动至对账 | 已约外部支付辅助界面 | 每参考流 | 供应、实量和与账户不重计 |
| `cp_primary_store` | `record_entry` | 托管权威单注主记录存储 | 托管主记录存储用量 | 实占时段、逻辑物理口径、存储单位、包内备份及留存职责 | 对主存储实际占用积分，各批同 GB 口径。核已含副本，区别他用或结案后档案。 | GB h | 每存储计量窗 | 唯一记录至运营结案 | 实际主存储供应及边界环境 | 每参考流 | 时窗和角色及物理逻辑覆盖去重 |
| `cp_network` | `provide_confirmation` | 彩票在线确认可用所耗网络数据传输 | 网络供方传输活动 | 实供及重发流量、实链界面和区域、业务类及包含关系 | 按无重叠链路同口径汇总实测流量，核并行采计、服务包及其他网络使用。 | GB | 逐计量提供及对账窗 | 匹配确认供给和保障窗 | 声明供方段至授权首次可用 | 每参考流 | 实测字节、明确责任和每界面不重计 |
| `cp_notification` | `provide_confirmation` | 外购电子彩票单注确认送达服务 | 外部响应送达账 | 供方实作业、已受或重试操作数量及含数字网络服务 | 确有分供才取实做，产出资格用独立经营依据，消息不增加产出。 | item | 逐供方对账窗 | 响应产生至入界对账 | 已证独立确认送达供应 | 每参考流 | 真实供方范围和同期可用证据 |
| `cp_entry` | `provide_confirmation` | 权威登记并确认可用的单期在线电子彩票单注 | 权威受理及首次可用结算汇总 | 假名化经营方游戏期单注键、生效状态、首供信号时间、置换联系及对账裁定分类 | 授权去身份数据核有效权威登记和首供及结案状态。按实裁确定重试、不合格作废及尾部未明。 | item | 各已结记录批 | 请求至随后运营对账 | 可信记录责任与授权账户可用证据 | 每参考流 | PCR不收私密日志、勾稽凭证和实际结案 |
| `cp_replica` | `reconcile_support` | 单注确认责任内的托管审计副本存储 | 审计副本占用记录 | 抽象副本核验标识、占用时段、复制基准及主供覆盖 | 实证独立计量的本阶段有效副本才归。扣他用和已结后档案，除另有研究独立边界。 | GB h | 逐归属或计量期 | 真实声明营运核验期 | 确独立关联的供方份额 | 每参考流 | 逻辑物理凭据与供方去重 |
| `cp_cooling` | `reconcile_support` | 本地记录设备单列冷却用到场电网电力 | 本地设施冷却支路计量 | 电量、时间、制冷及共同受益负荷和重叠界面 | 先划分实测独立冷却，再按经核物理量对全部设备分。无统一附加因子。 | kWh | 每入模冷却时量窗 | 实际场址用量对齐服务器负荷 | 不重叠冷却机电界面 | 每参考流 | 独立电表及全受益方 |
| `cp_server_waste` | `reconcile_support` | 已交电子废物处理方的退役机架服务器 | 服务器退役移交记录 | 退役设备、净质量、复用线、处理方及范围 | 核实际处理而非复用调拨，按设备全周期份额并核供方物理覆盖。 | kg | 逐实物退役移交 | 至实际接收作为生命周期依据 | 服务器设备及实际处理方 | 每参考流 | 收运处理、设备及寿命份额匹配 |
| `cp_workstation_waste` | `reconcile_support` | 交电子废物处置的退役自营工作站 | 工作站退役物料记录 | 移出质量、分开的部件、下游处理或复用及其量 | 追实际退役接收方，核上游边界及按同工况寿命归已证终末负荷。 | kg | 逐废电器交接或库存处置 | 关联批次寿命工况及实际终末 | 自营工作站管理及真实处理方 | 每参考流 | 购置处理去重及去向凭据 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| compute_closed_entry_count | confirmed_single_draw_entry | N 为营运已结对账中符合的唯一单注单期数，取整数。要求权威最终接受及独立核实匹配首次可用确认。实际发生替换时核被替换键及存续键，避免同一交付报两注。N 须为正。 | 授权聚合唯一性和已配确认账、裁定、作废及替换凭证 | N 注已交付接受单注，或无归一结果 | nh-ilottery-terms, nh-online-draw-channel |
| normalize_closed_operations | 所有清单行 | 各真实无重叠交换的已结同期数量除以 N。计专用或有据共用准备，以及相关失败和重试。区分最终对账、实际无效活动及未结活动。已结却无合格产出的期间列实耗，不算单注。重要状态未决使分母无据且不能拆分其活动时，暂停计算该批次。 | 不重叠入界交换量、适用与排除活动、N | 每次已交付单注的各实物量 | pef-physical-allocation |
| reconcile_scope_and_duty | channel_host_compute, commit_host_compute, channel_operator_grid, commit_local_grid, local_cooling_grid, eligibility_check_service, external_payment_service, confirm_provider_message | 各相关实测组扣直归及独立排除量。共同余量乘合格物理工况除以同口径全用户实际正值工况。核直接、已归、排除与未知主张。逐项核实际供方覆盖。外部支付、核验及送达须实际拆为有证供应，差异显著的工况细分或测试实际份额。 | 实测总量、不重叠工况、覆盖工况及供方记录、全用户驱动 | 不重复范围的真实可归算力、能量及服务实量 | nh-ilottery-terms, itu-ict-service-model, pef-physical-allocation |
| reconcile_data_and_retention | account_authority_storage, audit_replica_storage, confirmation_network_data | 各不重叠存储观察窗的实际占用 GB 乘实测时间求和，采用一致十进容量定义。各实际不重叠入界链路的字节分别计，并按供方口径一次换算报告容量。按实职责、传输及留存范围。不能以传输或存储单独推电耗，也不能以冗余系统记录推出多项交付。 | 容量、副本与实时间及基准、供方流量和实测边界 | 可归存储 GB h 或实传数据 GB | itu-ict-service-model |
| compute_asset_and_waste_share | channel_workstation_asset, commit_server_asset, retired_server_waste, retired_workstation_waste | 独立建模设备用已据合格工况除以同口径全用途正值寿命工况，然后相乘设备清单或已核适用退役量，再用 N 归一。另列处理前证实实际去向及供方边界。实际其他显著电、用水、备份能耗及处理有据时分列。 | 真实设备清单、运行日志、有据寿命及责任、退役净量及处理凭据 | 每注设备份额与真实不重叠废物去向 | itu-ict-service-model, pef-physical-allocation |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| authority_and_delivery | 服务范围与单注事实 | 记录经营责任、授权交付角色、最终裁定及首次可用证据。多注多期采购须有对应单注的明确归属。核不确及冲正结算批。 | 授权假名单注勾稽、首次可用及状态与范围凭据的汇总 |
| closure_and_accumulation | 提交和请求 | 保留节点、已供凭据、重放和重复关联、撤销作废更正未结及不重叠观察窗。重复或矛盾账史不能推权威受理。 | 已结裁定及异常台账、时刻对应与对账 |
| energy_data_and_scope | 自营与供方场址 | 核虚拟和物理设备用量、实电、设备寿命基准、共用驱动全域、供方地域、副本和网络不重叠界面及不确定性。仅有据时分列环境活动。 | 计量、供方资料、资产权属、时间对齐及物理对账 |
| unresolved_records | 局限及保密要求 | 分缺项、有据零和出界。验证仅共享必要的非识别性凭证。公共财务量、宣传示例或通用 IT 比率不能替代实测。 | 经核聚合数量、缺项、材料及评估凭据 |

## 9. 验证规则

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| verify_channel_scope | prepare_channel, record_entry, confirmed_single_draw_entry | 核负责经营者职责、直接线上单注单期身份和适用范围及匹配条件。排除电子即开、零售和代购、独立账户钱包、开奖执行及奖项产出。 | unsd-cpc-online-lottery, nh-online-draw-channel, nh-ilottery-terms, nh-fy25-operations |
| verify_closed_count | provide_confirmation, reconcile_support, confirmed_single_draw_entry | 分别核权威受理及相配授权账户首供。按末次适用对账核已证作废或替换，重复送达去重。资金、订单号、仅供参考的账户历史或截图不足。后续证据修正所建模批次真实裁定时需重开或披露结果改版。 | nh-ilottery-terms, nh-online-draw-channel |
| verify_host_and_payment_splits | commit_host_compute, commit_local_grid, external_payment_service, account_authority_storage, audit_replica_storage, confirmation_network_data | 保存经营和供方重叠对照，划清数据、制冷、存储及付款处理职责。增加资格检查或独立外部支付前须实证实际职责。退款或相关动作处理与付款交割和已交付单注分开。 | nh-ilottery-terms, itu-ict-service-model, pef-physical-allocation |
| verify_allocations_and_retirement | channel_workstation_asset, commit_server_asset, local_cooling_grid, retired_server_waste, retired_workstation_waste | 核代表性计电、正的全寿命或全用户分母和供方及退役接收责任。已核复用与废物分开，不能用设备最大功率推用电或默认回收。 | itu-ict-service-model, pef-physical-allocation |
| verify_comparable_result | 结果 | 比较须单注单期口径、权威及首次可用证据、批次截止、数字作业与结算、资格核验、网络资产自营托管界面相容。披露重试、计量期及失败作业差异。 | nh-ilottery-terms, nh-fy25-operations, itu-ict-service-model, pef-physical-allocation |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 线上直接彩票单注受理、权威入账及首次确认可用的前景经营服务 |
| downstream_use | 对数字服务研究中的有据单注渠道归属建模，或比较同等权威及交付路线 |
| allowed_use | 已授权可审计而等效的单注单期服务及确认状态，关联真实环境活动及对账资源界面 |
| excluded_use | 零售、概率或价值估计、单金融交易清单、实际开奖派奖或一般互联网使用 |
| required_metadata | 负责记录主体及账户范围、批次及结案状态、重试作废条件、实际场址供方与实物键、分摊和寿命边界 |
| required_quality_disclosure | 保密资料覆盖、产品或交换未核身份、观测窗、工况依据及物理基准不确定性 |
| update_trigger | 计数单元或生效与确认规则、托管作业、支付角色、实测或设备存储基准变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-online-lottery | official_guidance | 联合国统计司《CPC 3.0解释性说明》，2025年6月30日，PDF第529页（96921和96929）。 https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 区分在线与其他博彩服务。单注线上范围及不纳开奖为方法限界。 |
| nh-online-draw-channel | literature | 新罕布什尔州彩票机构官方开奖型网上销售帮助，购买服务及成功确认提示。 https://faq.nhlottery.com/support/solutions/articles/156000372557-how-do-i-purchase-draw-games-online- | 真实网上渠道及面向客户的确认示例。不提供权威独立入账或实测数量。 |
| nh-ilottery-terms | official_guidance | 新罕布什尔州彩票机构 iLottery 条款第 VI 部分在线购买之交易历史、第 VII 部分购票和争议。 https://www.nhlottery.com/terms-and-conditions/ilottery | 分权威系统有效数据、用户界面账史和结算声明，包含付款授权及争议裁定。无普适法规、技术部署或实量。 |
| nh-fy25-operations | literature | 新罕布什尔州彩票委员会 FY2025《Annual Comprehensive Financial Report》，管理讨论 iLottery，PDF物理第40页（印刷38页）。 https://gc.nh.gov/lba/AuditReports/FinancialReports/pdf/Lottery%20Annual%20Comprehensive%20Financial%20Report%202025.pdf | 真实列示线上开奖型与电子即开业务。不由财务报告获取设备、实发受理量或运营率。 |
| itu-ict-service-model | standard | ITU-T L.1410（2024年11月），§§7.1.5、7.2.3.5.1及7.3.3.9，PDF 第31、45及59页。 https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 实工况寿命、通信系统及适用数据中心和网络物理分配。无每交易能耗因子。 |
| pef-physical-allocation | method_factor | 欧盟委员会建议(EU)2021/2279修正合并文，附件一§4.5，PDF第87–88页。 https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | 先拆分，余下真实共用项按有据物理联系。 |
