---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.performing-arts-event-promotion-and-organization-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 单场公共现场音乐会受托推广及订演行政服务

## 1. 范围与适用性

本规则适用于外部客户或场馆委托推广方，对一场指定公共现场音乐会开展订演行政和宣传的服务。服务包括取得并记录有授权的演出人员及日期、场馆确认，管理约定发布及宣传活动，提供所需宣传或开售资料及证据，并完成已约定推广方行政交付。仅纳入分派给该推广方的票务或结算行政。即使同一供应商将这些工作捆绑出售，仍与演出的现场实体呈现区分。

本服务属于 CPC 3.0 96210 的较窄音乐会推广与组织服务。排除场馆运营、保安及前厅人员、艺人表演和巡演、观众出行及到场、舞台搭建和现场制作、录制、与特定音乐会无关的通用市场广告和仅代表艺人一方。转发技术要求属行政活动；供应约定舞台、灯光、音响或人员属于现场制作，排除在本服务之外。

美国地区法院记录了 Trocadero 与 House of Blues 的实际订演及营销安排，由 Trocadero 供给场馆运营。Mammoth NW 公开发布 Cody Jinks 计划音乐会及共同主办方、日期和开售入口，Booking Artist Agency 则记录为 Polor Studio 的 Black Coffee 音乐会执行的实际宣传和媒体投放。案例分别支持受托职责、公开开售和宣传活动，未证明单场的全部约定订演与推广均已独立验收，也不提供可转用的清单数量。PRS Foundation 的推广指南描述订演、宣传、票务联络及结算，具体职责和媒体随委托而变（unsd-cpc3-concert-promotion；trocadero-booking；spokane-mammoth；baa-concert-campaign；prs-promoter-guide）。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.performing-arts-event-promotion-and-organization-services |
| classification_refs | CPC 3.0 96210，较窄映射 |
| covered_products | 受托的公共音乐会推广及艺人与日期订演行政，直至推广方交付物验收 |
| excluded_products | 场馆运营、观众及艺人出行、表演、现场制作、独立广告及艺人经纪代表 |
| representative_product | 对一场单独识别的公共现场音乐会交付的一件经验收推广服务 |
| production_route | 确认日期、场馆及艺人，协调授权及开售，执行约定宣传并核实推广方交付 |
| market_state | 针对所识别音乐会的委托完成且验收 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 对一场公共现场音乐会由外部委托的订演行政及推广服务，以经核实的订演、已执行宣传与完工记录为证 |
| How much | 每所委托音乐会的一件经验收服务，涵盖所有必需渠道及行政作业 |
| How well | 艺人和场馆及日期承诺获授权，已发物料及开售详情符合核准范围，客户收到并验收完整交付包和明定的收尾 |
| How long or cycle | 从首次委托专用作业或获授权的前期预留起，至最终约定交付包首次成功交付及客户验收均完成，含纠正及约定的后续结算工作 |
| reference_flow_link | `accepted_concert_promotion` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 经验收的受托公共现场音乐会推广及订演行政服务 |
| 参考流属性 | 件数（01846770-4cfe-4a25-8ad9-919d8d378345） |
| 参考单位组 | 件数单位组（5beb6eed-33a9-47b8-9ede-1dfe8f679159） |
| 参考单位 | 件 |
| 必需限定信息 | 客户及委托与唯一音乐会标识; 场馆及日期和艺人订演范围; 公开参与及批准活动范围和实际渠道; 票务及结算职责; 授权批准及发布证明; 完成交付物、经核实的交付及验收; 实际场址和服务窗口及排除的主体活动 |

核对实际订演或有授权确认条款、发布证据及所需交付记录。暂定预留、草稿、单条社交媒体帖子、多艺人阵容、售票或曝光均不构成服务件。系列仅在逐场存在可辨识订演、宣传及经验收交付物记录时按单场计件。音乐会后来取消的，仅在完整约定订演与已执行推广此前完成或可核实在原范围内验收，且必要收尾已交付时计推广服务验收件。仅取消报告或已接受部分工作不合格。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_item | 完整推广委托 | 件数 | 件 | 每场完成并经验收的推广服务计一件，独立于售票、媒体和艺人数。 |
| m_office | 所测终端用能及设施支持 | 能量 | kWh | 采用互斥实测电量或实测状态 kW 和 h。按需换算，1 kWh = 3.6 MJ（nist-si-energy）。 |
| m_travel | 推广方必要公务出行 | 客运周转量 | 人·km | 采用实际行程、距离、方式及订单份额。公务公路与铁路分开。建模自有车辆时使用实际燃油及互斥范围。 |
| m_print | 印品供应及物料去向 | 质量 | kg | 各实际印品基材及剩余存量或废料分别计量，或采用实际件数与经核实的部件质量。 |
| m_media | 采购宣传及票务行政 | 已交付活动及匹配供应商基准 | 分别以实际曝光次数、屏幕小时或交易量计量 | 记录实际交付活动。以匹配的供应商活动与边界证据衔接每种单位及其物理投入。经验收产出另外计数。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 可追溯外部委托、明确公共现场音乐会，及客户、推广方、艺人、场馆与供应商的职责分配 |
| starting_condition_role | 继承艺人、场馆及权利方活动。纳入真实项目行政及委托预留日期、变更和宣传规划。 |
| product_classification_scope | CPC 3.0 96210 音乐会推广组织，限于受托公共音乐会订演行政与推广 |
| recursive_input_rule | 各仅一次链接实测办公用电和相关办公资产供给及寿命末、印品及媒体供应商、出行、物料处理和采购行政服务。 |
| upstream_dataset_requirement | 匹配实际场馆或客户及推广责任、地点及时间、付费媒体格式及交付活动、设备寿命、印品基材或出行方式。 |
| disclosure | 报告获授权职责、发布渠道与范围、失败或变更订单、最终收讫和验收、主体边界及纳入的快递或票务记录与未决证据。 |

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_book | 授权日期、场馆与艺人作业 | 纳入指派推广方的实际询问、预留、批准、确认及日历和票务联络。仅纳入开展覆盖活动所需推广方公务差旅。艺人费用、票务收入及汇款是财务记录，不能作实体清单。 | trocadero-booking; prs-promoter-guide |
| b_campaign | 媒体及公众信息 | 纳入制作及处理该音乐会专用创意物料与约定投放、印刷及实际配送，以及范围内实际数字宣传作业。独立供给的广告、制作和分发按边界拆分。不纳入观众行程、音乐会表演或场馆入场服务。 | trocadero-booking; spokane-mammoth; baa-concert-campaign; prs-promoter-guide |
| b_close | 交付及合同收尾 | 将确认订演和完成宣传关联推广方交付包的实际首次核实收讫与授权验收，纳入修改及合同约定的结算或取消通知直至两个事件均完成。仅草稿批准或发布广告不足以判定。排除服务后的持续品牌宣传及被动公开留存。 | prs-promoter-guide; ec-pef-allocation-2021 |
| b_reconcile | 共用主体或捆绑供给 | 将推广办公、制稿印刷、购买和媒体投放及票务行政，与现场制作、艺人作业及场馆管理分开。采用有证据的捆绑供应清单，仅补证实未覆盖交换，或以不重叠组成重建全部覆盖活动。披露缺少支持的实质负荷。 | trocadero-booking; ec-pef-allocation-2021; doe-metering-2010 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| book_and_advance | 确认订演并推进推广行政 | required | 指派的项目行政规划、确认及相关活动 | foreground_production | 每参考流 |
| promote_and_close | 执行音乐会宣传并结案 | required | 实际约定媒体、必要修改及经验收推广方交付包 | foreground_production | accepted_concert_promotion |


### 过程：确认订演并推进推广行政（`book_and_advance`）

#### 输入

##### 产品流

###### 办公室及指派工作站用电（`office_electricity`）

纳入推广方自有或分配场所的订演、许可、物料修改、票务联络及最终报告的实际用电。不同地点分别计能耗，仅留实际可归属设备及设施份额。

- 选定流：音乐会推广行政外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_office_electricity`
- 来源：prs-promoter-guide; ec-pef-allocation-2021; doe-metering-2010; nist-si-energy

###### 推广行政笔记本电脑（`office_laptop`）

纳入实际已识别笔记本的供给与退役独立份额，寿命分母涵盖所有用户及非音乐会作业。其他作业或办公托管清单已覆盖时不单列。

- 选定流：用于音乐会推广行政的笔记本电脑
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_office_laptop`
- 来源：ec-pef-allocation-2021

###### 采购汽油乘用车公务出行（`petrol_car_business_trip`）

仅计为推广职责发生且有记录的该燃料及车辆方式的采购出行。同一行程服务多场音乐会时按证据分配共用路段并纳入其他受益方。不包括艺人、观众或日常通勤。

- 选定流：采购推广方公务汽油乘用车客运服务
- 流属性/单位：客运周转量 / 人·km
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_petrol_car_business_trip`
- 来源：prs-promoter-guide; ec-pef-allocation-2021

###### 采购铁路公务出行（`rail_business_trip`）

实际发生时，纳入为合同协调、授权宣传或客户交付采购的铁路出行。按方式和实际主体拆分行程，同一里程不进入重复清单。

- 选定流：采购推广方公务铁路客运服务
- 流属性/单位：客运周转量 / 人·km
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_rail_business_trip`
- 来源：prs-promoter-guide; ec-pef-allocation-2021

### 过程：执行音乐会宣传并结案（`promote_and_close`）

#### 输入

##### 产品流

###### 合同纸质音乐会海报（`printed_poster`）

使用实际已印海报质量，纳入订单所耗缺陷和替换海报。购买印品清单包含印刷与基材时不重复添加；传单等不同媒体按实际实物基准另录。追踪海报去向及可识别回收或未使用副本。

- 选定流：受托音乐会宣传用已印纸质海报
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_printed_poster`
- 来源：trocadero-booking; prs-promoter-guide; ec-pef-allocation-2021

###### 采购社交媒体展示广告（`paid_social_ad`）

仅按实际付费曝光次数计该类型投放，附平台、地区、素材格式及投放覆盖。供应商清单含投放、传输或观看端时匹配实际边界并避免重复。其他渠道和不同宣传服务分别处理，未知生命周期数据作缺口。

- 选定流：采购音乐会付费社交媒体展示广告服务
- 流属性/单位：件数 / 曝光次
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_paid_social_ad`
- 来源：trocadero-booking; prs-promoter-guide; ec-pef-allocation-2021

###### 采购户外数字屏投放（`digital_screen_placement`）

仅对实际交付的合同屏幕服务建流。记录各屏幕、运行场址及归属音乐会的实际播放时长。采购服务可能已覆盖共享屏幕硬件与运行用电。按实际屏幕及播放事件一次计量屏幕时长。

- 选定流：采购音乐会户外数字屏广告投放服务
- 流属性/单位：屏幕实际投放时长 / 屏幕小时
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_digital_screen_placement`
- 来源：baa-concert-campaign; ec-pef-allocation-2021

###### 采购预约交易行政（`ticket_admin`）

仅用于推广委托内的行政交易。实际预约、纠正和退款为活动记录。说明对处理负责的供应商，排除独立采购的验票或场馆人员。不从票面金额推断作业量。

- 选定流：采购音乐会线上票务预约交易行政服务
- 流属性/单位：件数 / 笔
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_ticket_admin`
- 来源：trocadero-booking; prs-promoter-guide; ec-pef-allocation-2021

#### 输出

##### 产品流

###### 经验收的音乐会推广行政（`accepted_concert_promotion`）

每场有外部委托且保留确认、实际执行获授权宣传，并核实约定完整推广包收讫及客户验收的音乐会计一次。票务或宣传指标不增加服务件。

- 选定流：经验收的受托公共现场音乐会推广及订演行政服务
- 流属性/单位：件数 / 件
- 数量规则：1 件
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_accepted_concert_promotion`
- 来源：unsd-cpc3-concert-promotion; trocadero-booking; spokane-mammoth; baa-concert-campaign; prs-promoter-guide

##### 废物流

###### 报废纸质宣传海报（`waste_paper_posters`）

记录推广方实际保管并分流丢弃的纸品，包括未发、不可用或已回收副本。记录实际单列处理，避免与供方合同已含处理重复。不得将已散发副本或删除数字文件列为实测废物。

- 选定流：音乐会推广废印刷纸海报
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste_paper_posters`
- 来源：prs-promoter-guide; ec-pef-allocation-2021

## 7. 分配与共产品处理

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_direct | 可拆分且直测作业 | 按一场音乐会及供方角色关联项目专用组织时长、交通、印刷及广告采购和交付活动。分配前先拆出演出制作及场馆团队。费用、售票收入及佣金比例描述商业安排，不代理物理份额。 | trocadero-booking; baa-concert-campaign; ec-pef-allocation-2021 |
| a_common | 共用办公、印刷批、活动及差旅 | 尽量使用实测终端负荷。按记录作业时长或分区占用小时分配办公相关剩余，采用匹配全部受益方分母。实测各印品和共用印刷设置分开，再按实测印刷作业或同基材质量分摊设置。活动有多场物料时按实际交付广告时长、投放或可追踪活动的份额分配。可分计共用行程采用归属人公里，不可分行程采用声明的因果份额。各资产采用实际全用户寿命驱动量并记录未用或剩余寿命及不确定性，退役时累计份额核对为一。 | prs-promoter-guide; baa-concert-campaign; doe-metering-2010; ec-pef-allocation-2021 |
| a_failed | 未结、取消或重开的推广订单 | 保留归属的预留、变更、作废媒体、取消通知及重编，包括未付款作业。按唯一订单及活动标识核对期初期末未结工作，各只结转一次至最终验收或失败组。同范围可比失败订单结转活动负荷及零服务数。重开再入账前冲回原计数及归属活动。 | prs-promoter-guide; ec-pef-allocation-2021 |
| a_vendor | 媒体与订演包重叠 | 按活动、票务任务及实际订单辨识供方边界。采用经核实供方清单，仅补已证明未涵盖的物理交换，或用不重叠组成重建全范围。将电子投放、印品供给、票务行政和无关场馆作业分离。无支持的实质量保留为缺口。 | trocadero-booking; baa-concert-campaign; prs-promoter-guide; ec-pef-allocation-2021 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_office_electricity | book_and_advance | office_electricity | 时段电表或匹配设备状态 | 场址及设备或电路、实测 kWh 或匹配 kW 和 h、办公分配池及工作标识 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kWh | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_office_laptop | book_and_advance | office_laptop | 可追溯订单或供应商记录 | 序列号与型号、订单时长、总受益寿命及更换和处理覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_petrol_car_business_trip | book_and_advance | petrol_car_business_trip | 可追溯订单或供应商记录 | 目的、方式与燃料标识、路线及人公里、其他订单与车辆乘员 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 人·km | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_rail_business_trip | book_and_advance | rail_business_trip | 可追溯订单或供应商记录 | 带路线的票据或行程、实际距离及订单归属、承运覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 人·km | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_printed_poster | promote_and_close | printed_poster | 可追溯订单或供应商记录 | 印刷批、张数及实测或文档单张质量、基材、已用及剩余与废物、供应商条款 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_paid_social_ad | promote_and_close | paid_social_ad | 可追溯订单或供应商记录 | 活动标识、格式和受众地区、实测曝光及投放日期、供应商运营及硬件覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 曝光次 | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_digital_screen_placement | promote_and_close | digital_screen_placement | 可追溯订单或供应商记录 | 媒体供应商、屏幕及场址标识、实际时段及秒数、重复播放及内含硬件和用电 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 屏幕小时 | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_ticket_admin | promote_and_close | ticket_admin | 可追溯订单或供应商记录 | 指派票务配置和实际预约或调整量、供应商与流程边界 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 笔 | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_waste_paper_posters | promote_and_close | waste_paper_posters | 可追溯订单或供应商记录 | 份数及实测或匹配净质量、剩余存量与处理凭单 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_accepted_concert_promotion | promote_and_close | accepted_concert_promotion | 可追溯订单或供应商记录 | 委托及场馆日期标识、生效订演或批准、宣传及交付和验收证据 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_closed | 验收件数和可比已结组 | N 为对完整约定订演、宣传且成功交付与授权验收均完成的唯一委托音乐会包计数。核对期初归属加新增活动减期末未结，最终失败及重开冲回各计一次。仅将同组归属总量除以正值 N。独立最终失败且无合格音乐会服务另披露。 | 订单及音乐会标识、义务和未结、实际媒体证据、授权收讫及验收 | 验收件数和每件归属交换 | unsd-cpc3-concert-promotion; trocadero-booking; baa-concert-campaign; prs-promoter-guide; ec-pef-allocation-2021 |
| c_office | 实际本地办公用电及资产 | 累计不重叠实测 kWh 或实测状态 kW 乘小时。扣重叠量前匹配父子表范围和时段，仅按物理驱动与全部受益方分配相关剩余。用一件实际资产乘其归属用量除同口径全用户使用寿命。仅未覆盖时纳入另行核实处理份额。各量除以 N。 | 仪表层级、设备 kWh 或状态、订演工时及资产或退役记录 | 每件服务的 kWh 和分数设备件数 | doe-metering-2010; nist-si-energy; ec-pef-allocation-2021 |
| c_media_stock | 活动印品与实测媒体 | 以期初印品存量加实际收货核对已摆放或发出件数、期末可用存量及所测废物或其他有记录去向。以具代表性的实测单件质量将份数换算为质量，再对账或应用按质量计算的处理清单。取得实际投放记录。采购数字屏按屏幕及场址累计归属实际播放秒数，除以 3600 得屏幕小时。付费社交曝光及票务交易分别计量，分别采用核实的供方边界。各归属交换除以 N。 | 存量、份数、单件质量和废物处理、实际时段日志或宣传记录、票务系统 | 每件验收服务的 kg 及指定投放或交易活动量 | prs-promoter-guide; baa-concert-campaign; ec-pef-allocation-2021 |
| c_trip | 仅推广方行程 | 逐行程记录纳入人员实际出行方式和距离，按路段计算客运周转量。按有证据受益方分配共享路段，不重复整段行程。运输清单已覆盖能耗或设备时不另加。除以 N。 | 有日期目的、出行人及距离、方式、关联音乐会及供应商 | 每件验收服务分方式人·km | prs-promoter-guide; ec-pef-allocation-2021 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_close | 订演、发布及推广交付 | 须有确认的艺人日期及场馆范围、已批准公开详情、实际发布证据以及推广包实际收讫经核实并获客户验收。取消场次核查无部分订演或宣传被计件。仅有推广而无订演义务的案例或相反，仅作路线证据。 | 有日期合同、职责和批准文件、发布副本、收讫及签认 |
| dq_ad | 活动及票务活动 | 核实平台实际活动，区分已交付与计划投放、曝光与独立覆盖、票务交易与实际观众。记录实物印品组成、独立于现场制作的推广职责、实际使用、未用副本及处理。 | 供方报告与协议、库存数量及买方对账 |
| dq_resource | 用能、地理与可比性 | 报告实际办公及供应区域、公用设施边界、作业及旅程时钟与实质缺口。仅比较同类合同长度、渠道与交付完整性。具重要性时做办公占用、渠道组合及供应覆盖敏感性并保留来源限制。 | 带覆盖和假设的计量、资产、差旅及采购记录 |

## 9. 校验规则

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_gate | 参考服务验收 | 核查唯一委托音乐会、经核实订演承诺、批准的实际公开发布及交付并验收的完整推广包。核实新增修改或结算授权属同一范围。票、观众、曝光、供方或宣传物料数不得作为服务产出。 | unsd-cpc3-concert-promotion; trocadero-booking; spokane-mammoth; baa-concert-campaign; prs-promoter-guide |
| v_actor | 表演及场馆边界 | 确保收讫证据辨识采购方及实际供应商。区分艺人合同行政和艺人履约与观众出行，区分宣传办公和共享现场制作。核实用能范围，无供应商或内部活动重复，含办公及付费媒体。 | trocadero-booking; baa-concert-campaign; doe-metering-2010; ec-pef-allocation-2021 |
| v_ledger | 数量、份额及失败 | 核对印品存量、处理及宣传单位、全用途份额、未结活动和实际验收产出。不将案例观众或金额作能耗数据，独立验证未匹配 UUID 或保留缺口。被拒或仅公告场次不计完整推广服务。 | spokane-mammoth; baa-concert-campaign; prs-promoter-guide; ec-pef-allocation-2021 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 受托公共音乐会推广及订演行政候选单元过程 |
| downstream_use | 适用音乐会或制作研究的推广服务投入 |
| allowed_use | 广告及订演范围独立可辨识的可比受托推广 |
| excluded_use | 场馆运营、到场、表演者活动或不对应指定音乐会的通用广告 |
| required_metadata | 范围、实际宣传及订演记录、最终交付和验收、地点及供应范围 |
| required_quality_disclosure | 材料与供应覆盖、分配的共享资源及失败和未匹配身份 |
| update_trigger | 宣传工作、艺人或日期行政或结算、采购或交付范围变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-concert-promotion | official_guidance | [联合国统计司 CPC 3.0 解释性说明第 525 页，96210](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 纳入音乐会推广与组织。无通用推广方足迹。 |
| trocadero-booking | official_guidance | [美国地区法院 Joon Associates v. House of Blues，第 8 号文件（2006），PDF 第 2 页，事实背景](https://www.govinfo.gov/content/pkg/USCOURTS-paed-2_06-cv-01632/pdf/USCOURTS-paed-2_06-cv-01632-0.pdf) | 法院叙述实际订演和营销协议及单独场馆运营。不采用争议费用或推断音乐会验收。 |
| spokane-mammoth | literature | [Mammoth Northwest《Cody Jinks & The Tonedeaf Hippies at Gesa Pavilion》，2027 年 6 月 18 日计划场次公告](https://mammothnw.com/event/cody-jinks-the-tonedeaf-hippies-the-working-man-tour-2/gesa-pavilion/spokane-washington/) | 共同主办方发布指定音乐会及开售入口。不推定实际举行、供方数据或推广交付验收。 |
| baa-concert-campaign | literature | [Booking Artist Agency《Black Coffee: concert PR and promotion》，Polor Studio 活动，Our role 与 Black Coffee across the city](https://www.bookingartistagency.com/en/work/black-coffee-pr-promotion/) | 实际特定客户音乐会宣传、媒体购买、数字户外投放及交付协调。不证实该机构艺人订演或提供环境用量。 |
| prs-promoter-guide | handbook | [PRS Foundation《The Early Career Promoter Guide》（2025），PDF 第 4 及 16 页，印刷跨页 6–7 及 30–31](https://prsfoundation.com/wp-content/uploads/2025/11/ECPF-ToolKit-19-Nov-HowTo_A4_MagFormat.pdf) | 订演及推进、宣传选择、开售及结算。仅采用合同覆盖活动。来源不提供环境用量。 |
| ec-pef-allocation-2021 | official_guidance | [欧盟委员会建议 (EU) 2021/2279，更正版附件 I §§3.2.1、4.4.4 及 4.5，PDF 第 32、59 及 87 页](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230) | 适配功能参考、资本相关性和物理分配层级。 |
| doe-metering-2010 | official_guidance | [美国能源部 FEMP《运行维护最佳实践指南 3.0》第 8 章 §§8.4.5、8.5.1 及 8.8](https://www1.eere.energy.gov/femp/pdfs/OM_8.pdf) | 现场计量层级及归属，无设备因子。 |
| nist-si-energy | standard | [NIST SP 811 附录 B.9 能量，千瓦时转兆焦](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9) | 仅单位换算。 |
