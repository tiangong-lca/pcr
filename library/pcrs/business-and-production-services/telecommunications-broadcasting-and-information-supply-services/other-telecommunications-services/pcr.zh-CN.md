---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.other-telecommunications-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 其他电信业务

## 1. 范围与适用性

覆盖完整剩余电信类别：采购及转售有线/无线/卫星容量，含从事容量转售的经纪及预付电话卡/业务；专业卫星跟踪、通信遥测及雷达站运营；与地面系统运行连接的卫星终端站；以及SMS银行提醒或广告等通知应用。本类别不只包含办公室服务。路线、实物资产及上游供应存在实质差异，必须明确选择。来源：`unsd-cpc3-2025` 第438–439页。

排除CPC85820电信中介：代表运营商而未提供容量转售业务的运营商/MVNO代理及套餐销售代理。经纪名称、佣金或数字店铺不能决定类别；保留采购转售与代理合同并识别电信业务供应责任。排除广告/内容创作、金融银行运营，以及仅因触发提醒或被跟踪而涉及的整颗客户航天器/整架飞机；实际由业务供应的感测/通信资源单独评估。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.other-telecommunications-services |
| classification_refs | CPC 3.0 84190; `unsd-cpc3-2025` |
| covered_products | 容量转售；预付电信；专业跟踪/遥测；雷达站运营；连接地面系统的卫星终端运营；通知应用 |
| excluded_products | CPC85820代理/中介；独立创意/银行业务；默认不含观测对象生产 |
| representative_product | 一个明确选定功能画像及其定义实体年；不同画像间无通用代表产品 |
| production_route | 选定合同/画像 → 采购网络及/或实际专业站点/应用 → 经核实业务交付及支撑 |
| market_state | 具有声明待用能力、实际活动、质量、地域及观测年度的已交付业务 |

### 必需功能画像

| profile_id | 业务实体 | 功能及必需活动/质量 |
| --- | --- | --- |
| capacity_resale | 一个指定转售合同/接入账户 | 声明有线/无线/卫星容量、端点、预付有效期、交付流量及可用预留小时；卡面金额不是业务数量 |
| tracking_telemetry | 一个指定任务/客户遥测合同 | 指定目标/信道、计划及实际过站/小时、交付有效遥测/位置报告及精度/时延 |
| radar_operations | 一个指定雷达站运营业务 | 声明覆盖/扫描/探测功能、可用性、占空比及有效观测/航迹报告；不能与电信订阅互换 |
| satellite_terminal | 一个指定地球站终端运营业务 | 声明地面互联、卫星链路、发送/接收容量、预留小时及实际吞吐量/质量 |
| notification_application | 一个指定通知客户/业务合同 | 声明触发/目的、接收者/信道、唯一通知、尝试/分段及证据定义交付状态/时延；银行提醒与批量广告属于不同质量画像 |

每个数据集只能选择一个画像及实体定义。拆分异质合同/站点/功能，或保留分别标注的联合输出及未解决分配；不得将站年、账户年及通知客户年相加为同一分母，也不得比较其每serviceyear结果。

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一个受profile_capacity_resale、profile_tracking_telemetry、profile_radar_operations、profile_satellite_terminal或profile_notification_application规范规则约束的画像特定业务实体，并执行profile_homogeneity |
| How much | 一个画像特定实体年，分别披露实际业务活动及可用/预留容量；该完整已定义年度SDU按1 Item(s)计数。 |
| How well | 画像特定覆盖、精度、探测/时延、吞吐量、交付状态及可用性；仅功能等价画像可比较 |
| How long or cycle | 声明时区的一个明确日历年；逐实体同质区间并集经年度裁剪后保留实际小时/部分日，含预留闲置及合同有效中断 |
| reference_flow_link | `other_telecom_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 其他电信业务，指定功能画像 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 一个画像标识及实体定义；年度/地域/时区及同质质量层；合同/转售/代理角色；功能及质量；有效日；可用/预留及活跃小时；实际流量/观测/通知状态；运营商/资产边界；资本寿命；分配；排除项 |

serviceyear是本PCR所选实体核算单位，不是通用小时、卡、消息或固定365天单位。年度ICT业务使用为框架，实际数量/质量为必需项。补充每分钟、每GB、每观测或每通知平均值必须保持同一画像/群体/年度，并有正的观测分母；不允许这些功能之间的通用换算。

本参考计量以一个完整已定义年度业务交付单位（SDU）为1 Item(s)。serviceyear仅为同一实体、功能画像、质量层及实际日历年度SDU的简称，不是平台通用时长单位，也不建立不同画像等效。原有D=合格实体区间/实际年度时长的全部公式和时间窗口保持不变，分数D为同一年度SDU的等效数量。计算和校验中的1 serviceyear均指同一个年度SDU，即1 Item(s)，不作固定时长转换。官方Count属性/单位组只核验计数尺度，不验证最终产品UUID或serviceyear时长身份。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `service_basis` | other_telecom_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | D为同一选定画像及同质质量层内，各独立实体的有效合同/预留时间戳区间并集经声明日历年度裁剪后的时长之和，除以该实际年度时长。采用一致小时或部分日，明确报告时区及UTC端点。合同有效期内预留闲置及中断均计入；D不是实际达到的正常运行时长。并发会话或重复预留不得增加实体时间。区分实际活动；未兑预付余额不是物理产出，未用采购容量并非无负荷。 |
| `traffic_state_units` | 采购承载及活动记录 | 时长；数据量；数量 | h; min; GB; count | 区分预留小时、活跃小时、接通/计费分钟、唯一逻辑通知、实际SMS分段/尝试及有效观测。1 GB =10^9字节；1字节 =8比特，GiB =2^30字节。声明接口/协议层、上/下行、包头/重试及重复；不得假定将计费额度、峰值射频功率或卡价换成实际交付量或千瓦时。 |
| `electricity_identity` | 电力卡片 | 净热值, 低位热值 | kWh | 所选已核实流仅为低于1千伏交流供电；其他供电等级须有自己的核实身份。原生参考为MJ；1千瓦时 =3.6兆焦。链接时转换一次，不重复电表层级、待机、整流/充电或制冷损耗。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 观测年度选定业务合同/画像、在役存量及实际上游网络承诺 |
| starting_condition_role | 链接兼容上游生命周期清单的前景采集 |
| product_classification_scope | CPC 3.0 84190 |
| recursive_input_rule | 采购同类别业务按供应商、原生单位、网段及阶段覆盖计入一次。不得递归重建本PCR或重复自有/供应商存量。 |
| upstream_dataset_requirement | 含基础设施/设备/能耗/退役的网络生命周期；供应时含卫星制造/发射/运行/退役；单位匹配的实体卡、公用工程、运输及处理 |
| disclosure | 所选画像/实体及质量，运营商/地面/空间/目标边界，全部资本/支撑/公用工程阶段，预留/闲置份额及排除项 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_lifecycle` | 全部画像 | 纳入可归属原料/制造、土建/站点安装、网络/站点/应用运行、软件/业务支撑、维护/校准/出行及退役/处理。转售商须纳入采购网络业务生命周期，不仅其办公室。既有/租赁资本及未用预留容量不默认零；缺失阶段保持明确并阻止完整生命周期声明。 | `itu-l1410-2024` |
| `boundary_profiles` | 实际专业业务 | 跟踪/遥测纳入实际调度、接收/解码、有效测量及分发；仅实际供应时纳入发送。雷达纳入实际发送/接收、扫描、处理、校准及交付，含占空比及待机。卫星终端运营纳入实际空间/地面接口。观测对象不自动成为消耗资产；追溯实际业务供应的感测/通信资源。NASA/FAA案例支撑功能，不提供通用设备尺寸或因子。 | `unsd-cpc3-2025`; `nasa-dsn-functions`; `faa-asr11` |
| `boundary_notifications` | 通知画像 | 纳入触发接入、实际模板/队列/发送/重试/状态处理、运营商承载及声明业务功能内可归属接收终端能耗/硬件。区分供应商接收、交付、处理/显示及未知状态；没有证据不得声称人已阅读。SMS承载分段为投入，不是逻辑提醒产出。分离银行/广告目的及质量画像；不由提醒推定创意广告活动或银行交易生产。 | `unsd-cpc3-2025`; `ietf-rfc5438` |
| `boundary_complete` | 路线特定交换 | 每个卡片为一个物理/业务交换。对每个实际遗漏接收终端、传感器、电缆、射频/制冷设备、化学品、燃料、水、废物或排放添加原子卡片。不同化学品/电池/冷却路线不得并成泛化集合流。直接环境液态排放须有独立基本流水量/污染物及受纳介质。缺数据不是零或已证明不存在。 | `itu-l1410-2024` |
| `profile_capacity_resale` | capacity_resale | 对于画像capacity_resale，业务实体为：一个指定转售合同/接入账户。声明有线/无线/卫星容量、端点、带宽/等级、预付有效期及实际交付流量、可用/预留小时及质量。卡面金额不是物理业务产出。 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `profile_tracking_telemetry` | tracking_telemetry | 对于画像tracking_telemetry，业务实体为：一个指定任务/客户遥测合同。声明目标/信道范围、计划及实际过站/小时、交付有效遥测/位置报告及精度/时延；仅实际供应时包含指令发送。 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `profile_radar_operations` | radar_operations | 对于画像radar_operations，业务实体为：一个指定雷达站运营业务。声明覆盖/扫描/探测功能、质量/可用性、占空比及有效观测/航迹报告。该实体不可与电信账户或订阅互换。 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `profile_satellite_terminal` | satellite_terminal | 对于画像satellite_terminal，业务实体为：一个指定地球站终端运营业务。声明地面互联、卫星链路、发送/接收容量、预留小时、实际吞吐量及质量，含实际自有/供应商空间边界。 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `profile_notification_application` | notification_application | 对于画像notification_application，业务实体为：一个指定通知客户/业务合同。声明触发/目的、接收者/信道、唯一逻辑通知、实际尝试/技术分段、有证据交付状态及时延。银行提醒与批量广告须分别处于同质质量/目的层；SMS分段为承载投入，不是逻辑提醒产出。 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `profile_homogeneity` | 全部功能画像 | 每个数据集恰好选择一个画像、实体定义及同质质量层。拆分异质功能/合同/站点，或保留分别命名联合输出及未解决分配。不得将站年、转售账户年及通知客户年合成一个D或比较其每serviceyear结果。D采用同实体同质有效时间戳区间并集；并发会话/预留不是附加实体。 | `unsd-cpc3-2025`; `itu-l1410-2024` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `service_management` | 业务签约、开通及参考交付 | required | 每个选定业务画像 | 链接上游生命周期的前景/业务供应 | 每参考流 |
| `network_procurement` | 采购网络容量及承载供应 | conditional | 实际使用采购容量、传输或消息承载 | 链接上游生命周期的前景/业务供应 | 每参考流 |
| `tracking_telemetry` | 卫星跟踪及通信遥测 | conditional | 提供跟踪/遥测应用画像 | 链接上游生命周期的前景/业务供应 | 每参考流 |
| `radar_operations` | 雷达站运营 | conditional | 提供雷达站运营画像 | 链接上游生命周期的前景/业务供应 | 每参考流 |
| `satellite_terminal` | 连接地面系统的卫星终端站 | conditional | 实际运营发送/接收卫星终端站 | 链接上游生命周期的前景/业务供应 | 每参考流 |
| `notification_platform` | 通知应用及状态处理 | conditional | 提供银行提醒或广告等通知业务 | 链接上游生命周期的前景/业务供应 | 每参考流 |
| `utilities_retirement` | 站点基础设施、公用工程、维护及退役 | required | 实际适用的基础设施及公用工程；单项流有条件适用 | 链接上游生命周期的前景/业务供应 | 每参考流 |

### 过程：业务签约、开通及参考交付 (`service_management`)

#### 输入

##### 产品流

###### 电信业务管理电力 (`management_electricity`)

仅实际低压供电适用；采集无重叠站点/设备电量，含可归属待机、转换及制冷损耗；calc_energy。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_management_electricity)
  - 上限：max(H_management_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 management_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 电信开通服务器 (`management_server`)

实际专用/共享开通、计费及账户系统硬件。 按在役日历时长/寿命年化有证据在役物理存量，不按活跃小时摊销；calc_assets。

- 选定流：电信开通服务器
- 流属性/单位：数量 / item
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 纸质印刷预付电信卡 (`paper_prepaid_card`)

仅交付转售容量所用实体纸质预付卡；实测卡净质量及发行/激活/未用库存；纯数字凭证不计实体材料投入；calc_cards。

- 选定流：纸质印刷预付电信卡
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cards`
- 来源：`unsd-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_paper_prepaid_card)
  - 上限：max(H_paper_prepaid_card)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 paper_prepaid_card
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 聚氯乙烯印刷预付电信卡 (`pvc_prepaid_card`)

仅实际聚氯乙烯卡；材料特定净质量，与纸及包装分开；卡面金额不是物理质量或参考产出；calc_cards。

- 选定流：聚氯乙烯印刷预付电信卡
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cards`
- 来源：`unsd-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_pvc_prepaid_card)
  - 上限：max(H_pvc_prepaid_card)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 pvc_prepaid_card
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 其他电信业务，指定功能画像 (`other_telecom_service`)

一个声明的画像特定业务实体年，附规定容量、活动、可用性及质量元数据；不得将不同画像混为一种可比业务。

- 选定流：其他电信业务，指定功能画像
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_service`
- 来源：`unsd-cpc3-2025`; `itu-l1410-2024`

##### 废物流

##### 基本流

### 过程：采购网络容量及承载供应 (`network_procurement`)

#### 输入

##### 产品流

###### 有线电信容量预留业务 (`wired_capacity`)

指定有线网段/端点、带宽/容量及可用性；保留预留零使用期间；用于完整业务时长投入或互斥基线；calc_supplier_duration。

- 选定流：有线电信容量预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

###### 无线电信容量预留业务 (`wireless_capacity`)

指定无线接入/传输资源、地域及容量，含预留闲置占用；不根据金额或未用预付余额推定物理容量；calc_supplier_duration。

- 选定流：无线电信容量预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

###### 卫星电信容量预留业务 (`satellite_capacity`)

指定卫星链路/带宽/覆盖及地面/空间边界；供应商生命周期须覆盖或披露航天器制造、发射、运行及退役；calc_supplier_duration。

- 选定流：卫星电信容量预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

###### 运营商语音传输业务 (`voice_bearer`)

仅所选转售画像实际采购的语音传输/终接，核对方向/目的地及计费与接通分钟；calc_supplier_variable。

- 选定流：运营商语音传输业务
- 流属性/单位：时长 / min
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

###### IP数据传输业务 (`data_bearer`)

仅指定接口/协议层的实际采购数据传输；区分有效载荷、包头及重传工作负载，避免重复网段；calc_supplier_variable。

- 选定流：IP数据传输业务
- 流属性/单位：数据量 / GB
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

###### 运营商SMS分段传输业务 (`sms_bearer`)

仅通知SMS路线：按供应商范围记录实际传输分段，含长消息拆分、计费重试及状态流量；不默认每个逻辑提醒等于一个分段；calc_supplier_variable。

- 选定流：运营商SMS分段传输业务
- 流属性/单位：数量 / segment
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`unsd-cpc3-2025`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：卫星跟踪及通信遥测 (`tracking_telemetry`)

#### 输入

##### 产品流

###### 跟踪遥测站电力 (`tracking_electricity`)

仅实际低压供电适用；采集无重叠站点/设备电量，含可归属待机、转换及制冷损耗；calc_energy。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_tracking_electricity)
  - 上限：max(H_tracking_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 tracking_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 跟踪站无线电天线 (`tracking_antenna`)

跟踪路线；实际天线配置及共享站使用，不采用NASA固定天线尺寸。 按在役日历时长/寿命年化有证据在役物理存量，不按活跃小时摊销；calc_assets。

- 选定流：跟踪站无线电天线
- 流属性/单位：数量 / item
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`nasa-dsn-functions`

###### 遥测无线电接收机 (`telemetry_receiver`)

接收/解码路线；排除另计完整终端已含硬件。 按在役日历时长/寿命年化有证据在役物理存量，不按活跃小时摊销；calc_assets。

- 选定流：遥测无线电接收机
- 流属性/单位：数量 / item
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`nasa-dsn-functions`

###### 跟踪站射频发射机 (`tracking_transmitter`)

仅实际上行或双向跟踪；单向只接收业务不虚构发射机投入。 按在役日历时长/寿命年化有证据在役物理存量，不按活跃小时摊销；calc_assets。

- 选定流：跟踪站射频发射机
- 流属性/单位：数量 / item
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`nasa-dsn-functions`

###### 通信遥测采集单元 (`telemetry_acquisition`)

实际属于业务交付的远端遥测采集硬件；披露客户自备感测边界。 按在役日历时长/寿命年化有证据在役物理存量，不按活跃小时摊销；calc_assets。

- 选定流：通信遥测采集单元
- 流属性/单位：数量 / item
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 跟踪遥测处理服务器 (`tracking_processor`)

实际任务调度、遥测处理及分发硬件。 按在役日历时长/寿命年化有证据在役物理存量，不按活跃小时摊销；calc_assets。

- 选定流：跟踪遥测处理服务器
- 流属性/单位：数量 / item
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`nasa-dsn-functions`

###### 射频校准信号发生器 (`calibration_generator`)

仅该站实际使用的校准设备，附日志及共享分配。 按在役日历时长/寿命年化有证据在役物理存量，不按活跃小时摊销；calc_assets。

- 选定流：射频校准信号发生器
- 流属性/单位：数量 / item
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：雷达站运营 (`radar_operations`)

#### 输入

##### 产品流

###### 雷达站电力 (`radar_electricity`)

仅实际低压供电适用；采集无重叠站点/设备电量，含可归属待机、转换及制冷损耗；calc_energy。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_radar_electricity)
  - 上限：max(H_radar_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 radar_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 雷达射频发射机 (`radar_transmitter`)

实际主动雷达发射机；区分运行占空比与在役日历寿命。 按在役日历时长/寿命年化有证据在役物理存量，不按活跃小时摊销；calc_assets。

- 选定流：雷达射频发射机
- 流属性/单位：数量 / item
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`faa-asr11`

###### 雷达接收机 (`radar_receiver`)

实际回波或协作回复接收链，与发射机分别识别。 按在役日历时长/寿命年化有证据在役物理存量，不按活跃小时摊销；calc_assets。

- 选定流：雷达接收机
- 流属性/单位：数量 / item
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`faa-asr11`

###### 雷达天线 (`radar_antenna`)

实际一次/二次或其他站点天线；不把机场雷达结构强加所有雷达业务。 按在役日历时长/寿命年化有证据在役物理存量，不按活跃小时摊销；calc_assets。

- 选定流：雷达天线
- 流属性/单位：数量 / item
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`faa-asr11`

###### 雷达信号处理计算机 (`radar_processor`)

实际检测/航迹处理及业务输出交付硬件。 按在役日历时长/寿命年化有证据在役物理存量，不按活跃小时摊销；calc_assets。

- 选定流：雷达信号处理计算机
- 流属性/单位：数量 / item
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`faa-asr11`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：连接地面系统的卫星终端站 (`satellite_terminal`)

#### 输入

##### 产品流

###### 卫星终端站电力 (`terminal_electricity`)

仅实际低压供电适用；采集无重叠站点/设备电量，含可归属待机、转换及制冷损耗；calc_energy。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_terminal_electricity)
  - 上限：max(H_terminal_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 terminal_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 卫星地球站天线 (`terminal_antenna`)

实际地球站口径/支架及收发边界；若与跟踪资产物理相同，份额只计一次。 按在役日历时长/寿命年化有证据在役物理存量，不按活跃小时摊销；calc_assets。

- 选定流：卫星地球站天线
- 流属性/单位：数量 / item
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 卫星上行射频功率放大器 (`terminal_amplifier`)

仅实际发送路线；排除完整终端内含硬件重复。 按在役日历时长/寿命年化有证据在役物理存量，不按活跃小时摊销；calc_assets。

- 选定流：卫星上行射频功率放大器
- 流属性/单位：数量 / item
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_terminal_amplifier)
  - 上限：max(H_terminal_amplifier)
  - 单位：item
  - 基准：每参考流，按 qa_matched_records 独立核对 terminal_amplifier
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 卫星通信调制解调器 (`satellite_modem`)

连接指定地面系统的实际调制/解调配置。 按在役日历时长/寿命年化有证据在役物理存量，不按活跃小时摊销；calc_assets。

- 选定流：卫星通信调制解调器
- 流属性/单位：数量 / item
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 地面接口IP路由器 (`terrestrial_router`)

实际地面网络互联端口/配置及外部运营商边界。 按在役日历时长/寿命年化有证据在役物理存量，不按活跃小时摊销；calc_assets。

- 选定流：地面接口IP路由器
- 流属性/单位：数量 / item
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：通知应用及状态处理 (`notification_platform`)

#### 输入

##### 产品流

###### 通知平台电力 (`notification_electricity`)

仅实际低压供电适用；采集无重叠站点/设备电量，含可归属待机、转换及制冷损耗；calc_energy。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_notification_electricity)
  - 上限：max(H_notification_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 notification_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 通知应用服务器 (`notification_server`)

实际触发处理、模板渲染、队列、发送/重试及状态日志硬件；共享软件角色不使一台物理服务器倍增。 按在役日历时长/寿命年化有证据在役物理存量，不按活跃小时摊销；calc_assets。

- 选定流：通知应用服务器
- 流属性/单位：数量 / item
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 通知接收终端电力 (`notification_receiving_electricity`)

仅实际低压供电适用；采集无重叠站点/设备电量，含可归属待机、转换及制冷损耗；calc_energy。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_notification_receiving_electricity)
  - 上限：max(H_notification_receiving_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 notification_receiving_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 智能手机通知接收终端 (`notification_smartphone`)

仅声明通知功能包含实际智能手机接收方时适用；采用有证据通知份额及状态，不对每条提醒计整机或假定已阅读。 按在役日历时长/寿命年化有证据在役物理存量，不按活跃小时摊销；calc_assets。

- 选定流：智能手机通知接收终端
- 流属性/单位：数量 / item
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 台式计算机通知接收终端 (`notification_computer`)

仅声明功能内实际台式接收端适用；区分活跃显示/处理证据与服务器接收，不重复供应商已含设备范围。 按在役日历时长/寿命年化有证据在役物理存量，不按活跃小时摊销；calc_assets。

- 选定流：台式计算机通知接收终端
- 流属性/单位：数量 / item
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 功能型手机SMS接收终端 (`notification_feature_phone`)

声明业务功能内实际非智能手机SMS接收端；采用有证据消息/待机份额，不假定智能手机制造或整机质量。 按在役日历时长/寿命年化有证据在役物理存量，不按活跃小时摊销；calc_assets。

- 选定流：功能型手机SMS接收终端
- 流属性/单位：数量 / item
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 托管通知分发平台业务 (`hosted_notification_platform`)

仅实际按平台账户小时计量的供应商合同适用，指定吞吐量/账户容量、可用性及范围。保留闲置/零提醒预留及供应商生命周期。完整平台替换其内含计算、自有服务器/能耗及内含运营商范围；calc_outsource。

- 选定流：托管通知分发平台业务
- 流属性/单位：平台预留时长 / platform-h
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_outsource`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_hosted_notification_platform)
  - 上限：max(H_hosted_notification_platform)
  - 单位：platform-h
  - 基准：每参考流，按 qa_matched_records 独立核对 hosted_notification_platform
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 预留虚拟机计算业务 (`outsourced_reserved_compute`)

仅实际预留实例小时适用，定义虚拟处理器/内存/地域/服务等级及供应商原生清单。保留闲置基线；排除重复托管平台或自有服务器负荷；calc_outsource。

- 选定流：预留虚拟机计算业务
- 流属性/单位：实例预留时长 / instance-h
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_outsource`
- 来源：`itu-l1410-2024`

###### 无服务器通知函数执行业务 (`outsourced_function_execution`)

仅实际供应商原生执行请求适用，指定内存/运行时/时长等级及有证据所含基础设施。不以零请求替代预留业务待用；需要时纳入互斥实际预留基线，不增加第二份完整业务。不任意进行小时转请求换算；calc_outsource。

- 选定流：无服务器通知函数执行业务
- 流属性/单位：执行次数 / request
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_outsource`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：站点基础设施、公用工程、维护及退役 (`utilities_retirement`)

#### 输入

##### 产品流

###### 电信站结构钢 (`station_steel`)

实际站点钢材存量；保留隐含制造，不重复完整站点数据集。 按在役日历时长/寿命年化有证据在役物理存量，不按活跃小时摊销；calc_assets。

- 选定流：电信站结构钢
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 电信站基础混凝土 (`station_concrete`)

实际基础存量及土建施工；不得因只采集运行而假定遗漏材料资本。 按在役日历时长/寿命年化有证据在役物理存量，不按活跃小时摊销；calc_assets。

- 选定流：电信站基础混凝土
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 固定式铅酸备用蓄电池 (`lead_battery`)

仅实际铅酸化学体系及实测在役净质量；其他电池体系另列卡片。 按在役日历时长/寿命年化有证据在役物理存量，不按活跃小时摊销；calc_assets。

- 选定流：固定式铅酸备用蓄电池
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 轻型商用车辆运输服务 (`maintenance_transport`)

实际安装、校准、维修及回收车辆里程，附路线分配；无载荷证据不换算吨公里；calc_maintenance。

- 选定流：轻型商用车辆运输服务
- 流属性/单位：车辆里程 / vehicle-km
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_maintenance`
- 来源：`itu-l1410-2024`

###### 柴油 (`diesel_backup`)

仅适用于柴油备用发电站点。按 calc_maintenance 核对库存变动和已记负担，供应行计入实际发电机进料与燃前损失。燃烧核算只采用实测或经核对的实际进料。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_maintenance`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel_backup)
  - 上限：max(H_diesel_backup)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_backup
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却系统补充水 (`cooling_water`)

仅实际用水冷却；计量完整系统输入及储量。清单数量为接收态溶液质量。守恒采用水组分千克 = 溶液千克 × 有证据水质量分数；实测立方米先按有证据水温/组成特定密度换算一次；calc_cooling。

- 选定流：冷却系统补充水
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_water)
  - 上限：max(H_cooling_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 1,1,1,2-四氟乙烷（R134a）制冷剂 (`r134a_input`)

仅实际R134a系统；外部采购气体投入排除预充设备已含制造。全部充注转移纳入库存平衡；内部回收/再用不是第二次采购；calc_cooling。

- 选定流：1,1,1,2-四氟乙烷（R134a）制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`epa-refrigerant-2020`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 回收R134a可用制冷剂产品 (`r134a_product_return`)

仅有质量/规格及接收方证据、作为可用R134a产品接收的实际外部转移适用，与废物回收区分。每批仅分类一次，将其质量计入外部化学品带出，不自动给予避免生产收益；calc_cooling。

- 选定流：回收R134a可用制冷剂产品
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`epa-refrigerant-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_product_return)
  - 上限：max(H_r134a_product_return)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_product_return
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

###### 送外部废水处理的冷却排污水 (`cooling_blowdown`)

仅实际送至指定外部废水处理供应商的废物转移。直接环境排放须另列基本流水量/污染物卡并注明实际受纳介质/水体；calc_cooling。

- 选定流：送外部废水处理的冷却排污水
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_blowdown)
  - 上限：max(H_cooling_blowdown)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_blowdown
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送外部回收的废R134a制冷剂 (`r134a_recovered`)

仅实际R134a外部回收/处理转移，不包括内部回收库存；称量外送量并记录接收方范围；calc_cooling。

- 选定流：送外部回收的废R134a制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`epa-refrigerant-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_recovered)
  - 上限：max(H_r134a_recovered)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_recovered
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃电信开通服务器 (`waste_management_server`)

该具体物项的实际或有证据匹配群组退役。实测废物净质量，或有凭据数量 × 实测型号/配置特定净单重；不设固定默认重量。匹配日历寿命、业务份额及实际处理；calc_retirement。

- 选定流：废弃电信开通服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_management_server)
  - 上限：max(H_waste_management_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_management_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃跟踪站无线电天线 (`waste_tracking_antenna`)

该具体物项的实际或有证据匹配群组退役。实测废物净质量，或有凭据数量 × 实测型号/配置特定净单重；不设固定默认重量。匹配日历寿命、业务份额及实际处理；calc_retirement。

- 选定流：废弃跟踪站无线电天线
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_tracking_antenna)
  - 上限：max(H_waste_tracking_antenna)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_tracking_antenna
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃遥测无线电接收机 (`waste_telemetry_receiver`)

该具体物项的实际或有证据匹配群组退役。实测废物净质量，或有凭据数量 × 实测型号/配置特定净单重；不设固定默认重量。匹配日历寿命、业务份额及实际处理；calc_retirement。

- 选定流：废弃遥测无线电接收机
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_telemetry_receiver)
  - 上限：max(H_waste_telemetry_receiver)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_telemetry_receiver
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃跟踪站射频发射机 (`waste_tracking_transmitter`)

该具体物项的实际或有证据匹配群组退役。实测废物净质量，或有凭据数量 × 实测型号/配置特定净单重；不设固定默认重量。匹配日历寿命、业务份额及实际处理；calc_retirement。

- 选定流：废弃跟踪站射频发射机
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_tracking_transmitter)
  - 上限：max(H_waste_tracking_transmitter)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_tracking_transmitter
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃通信遥测采集单元 (`waste_telemetry_acquisition`)

该具体物项的实际或有证据匹配群组退役。实测废物净质量，或有凭据数量 × 实测型号/配置特定净单重；不设固定默认重量。匹配日历寿命、业务份额及实际处理；calc_retirement。

- 选定流：废弃通信遥测采集单元
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_telemetry_acquisition)
  - 上限：max(H_waste_telemetry_acquisition)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_telemetry_acquisition
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃跟踪遥测处理服务器 (`waste_tracking_processor`)

该具体物项的实际或有证据匹配群组退役。实测废物净质量，或有凭据数量 × 实测型号/配置特定净单重；不设固定默认重量。匹配日历寿命、业务份额及实际处理；calc_retirement。

- 选定流：废弃跟踪遥测处理服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_tracking_processor)
  - 上限：max(H_waste_tracking_processor)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_tracking_processor
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃射频校准信号发生器 (`waste_calibration_generator`)

该具体物项的实际或有证据匹配群组退役。实测废物净质量，或有凭据数量 × 实测型号/配置特定净单重；不设固定默认重量。匹配日历寿命、业务份额及实际处理；calc_retirement。

- 选定流：废弃射频校准信号发生器
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_calibration_generator)
  - 上限：max(H_waste_calibration_generator)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_calibration_generator
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃雷达射频发射机 (`waste_radar_transmitter`)

该具体物项的实际或有证据匹配群组退役。实测废物净质量，或有凭据数量 × 实测型号/配置特定净单重；不设固定默认重量。匹配日历寿命、业务份额及实际处理；calc_retirement。

- 选定流：废弃雷达射频发射机
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_radar_transmitter)
  - 上限：max(H_waste_radar_transmitter)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_radar_transmitter
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃雷达接收机 (`waste_radar_receiver`)

该具体物项的实际或有证据匹配群组退役。实测废物净质量，或有凭据数量 × 实测型号/配置特定净单重；不设固定默认重量。匹配日历寿命、业务份额及实际处理；calc_retirement。

- 选定流：废弃雷达接收机
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_radar_receiver)
  - 上限：max(H_waste_radar_receiver)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_radar_receiver
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃雷达天线 (`waste_radar_antenna`)

该具体物项的实际或有证据匹配群组退役。实测废物净质量，或有凭据数量 × 实测型号/配置特定净单重；不设固定默认重量。匹配日历寿命、业务份额及实际处理；calc_retirement。

- 选定流：废弃雷达天线
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_radar_antenna)
  - 上限：max(H_waste_radar_antenna)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_radar_antenna
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃雷达信号处理计算机 (`waste_radar_processor`)

该具体物项的实际或有证据匹配群组退役。实测废物净质量，或有凭据数量 × 实测型号/配置特定净单重；不设固定默认重量。匹配日历寿命、业务份额及实际处理；calc_retirement。

- 选定流：废弃雷达信号处理计算机
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_radar_processor)
  - 上限：max(H_waste_radar_processor)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_radar_processor
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃卫星地球站天线 (`waste_terminal_antenna`)

该具体物项的实际或有证据匹配群组退役。实测废物净质量，或有凭据数量 × 实测型号/配置特定净单重；不设固定默认重量。匹配日历寿命、业务份额及实际处理；calc_retirement。

- 选定流：废弃卫星地球站天线
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_terminal_antenna)
  - 上限：max(H_waste_terminal_antenna)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_terminal_antenna
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃卫星上行射频功率放大器 (`waste_terminal_amplifier`)

该具体物项的实际或有证据匹配群组退役。实测废物净质量，或有凭据数量 × 实测型号/配置特定净单重；不设固定默认重量。匹配日历寿命、业务份额及实际处理；calc_retirement。

- 选定流：废弃卫星上行射频功率放大器
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_terminal_amplifier)
  - 上限：max(H_waste_terminal_amplifier)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_terminal_amplifier
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃卫星通信调制解调器 (`waste_satellite_modem`)

该具体物项的实际或有证据匹配群组退役。实测废物净质量，或有凭据数量 × 实测型号/配置特定净单重；不设固定默认重量。匹配日历寿命、业务份额及实际处理；calc_retirement。

- 选定流：废弃卫星通信调制解调器
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_satellite_modem)
  - 上限：max(H_waste_satellite_modem)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_satellite_modem
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃地面接口IP路由器 (`waste_terrestrial_router`)

该具体物项的实际或有证据匹配群组退役。实测废物净质量，或有凭据数量 × 实测型号/配置特定净单重；不设固定默认重量。匹配日历寿命、业务份额及实际处理；calc_retirement。

- 选定流：废弃地面接口IP路由器
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_terrestrial_router)
  - 上限：max(H_waste_terrestrial_router)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_terrestrial_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃通知应用服务器 (`waste_notification_server`)

该具体物项的实际或有证据匹配群组退役。实测废物净质量，或有凭据数量 × 实测型号/配置特定净单重；不设固定默认重量。匹配日历寿命、业务份额及实际处理；calc_retirement。

- 选定流：废弃通知应用服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_notification_server)
  - 上限：max(H_waste_notification_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_notification_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃智能手机通知接收终端 (`waste_notification_smartphone`)

该具体物项的实际或有证据匹配群组退役。实测废物净质量，或有凭据数量 × 实测型号/配置特定净单重；不设固定默认重量。匹配日历寿命、业务份额及实际处理；calc_retirement。

- 选定流：废弃智能手机通知接收终端
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_notification_smartphone)
  - 上限：max(H_waste_notification_smartphone)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_notification_smartphone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃台式计算机通知接收终端 (`waste_notification_computer`)

该具体物项的实际或有证据匹配群组退役。实测废物净质量，或有凭据数量 × 实测型号/配置特定净单重；不设固定默认重量。匹配日历寿命、业务份额及实际处理；calc_retirement。

- 选定流：废弃台式计算机通知接收终端
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_notification_computer)
  - 上限：max(H_waste_notification_computer)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_notification_computer
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃功能型手机SMS接收终端 (`waste_notification_feature_phone`)

该具体物项的实际或有证据匹配群组退役。实测废物净质量，或有凭据数量 × 实测型号/配置特定净单重；不设固定默认重量。匹配日历寿命、业务份额及实际处理；calc_retirement。

- 选定流：废弃功能型手机SMS接收终端
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_notification_feature_phone)
  - 上限：max(H_waste_notification_feature_phone)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_notification_feature_phone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 站点结构废钢 (`waste_station_steel`)

该具体物项的实际或有证据匹配群组退役。实测废物净质量，或有凭据数量 × 实测型号/配置特定净单重；不设固定默认重量。匹配日历寿命、业务份额及实际处理；calc_retirement。

- 选定流：站点结构废钢
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_station_steel)
  - 上限：max(H_waste_station_steel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_station_steel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 站点基础混凝土废料 (`waste_station_concrete`)

该具体物项的实际或有证据匹配群组退役。实测废物净质量，或有凭据数量 × 实测型号/配置特定净单重；不设固定默认重量。匹配日历寿命、业务份额及实际处理；calc_retirement。

- 选定流：站点基础混凝土废料
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_station_concrete)
  - 上限：max(H_waste_station_concrete)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_station_concrete
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废铅酸蓄电池 (`waste_lead_battery`)

该具体物项的实际或有证据匹配群组退役。实测废物净质量，或有凭据数量 × 实测型号/配置特定净单重；不设固定默认重量。匹配日历寿命、业务份额及实际处理；calc_retirement。

- 选定流：废铅酸蓄电池
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_lead_battery)
  - 上限：max(H_waste_lead_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_lead_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃纸质预付电信卡 (`waste_paper_card`)

仅实际实体卡路线；追溯退役/未用卡净质量及有证据处理情景，与数字凭证活动分开。不虚构客户处置数据；calc_retirement。

- 选定流：废弃纸质预付电信卡
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_paper_card)
  - 上限：max(H_waste_paper_card)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_paper_card
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃聚氯乙烯预付电信卡 (`waste_pvc_card`)

仅实际实体卡路线；追溯退役/未用卡净质量及有证据处理情景，与数字凭证活动分开。不虚构客户处置数据；calc_retirement。

- 选定流：废弃聚氯乙烯预付电信卡
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_pvc_card)
  - 上限：max(H_waste_pvc_card)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_pvc_card
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 水蒸气，排入空气 (`water_vapour`)

仅实际蒸发冷却；核对补水、排污、飘水/其他流出及水储量变化；未知项不自动视为蒸发；calc_cooling。

- 选定流：水蒸气，排入空气
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_vapour)
  - 上限：max(H_water_vapour)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_vapour
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 1,1,1,2-四氟乙烷（R134a），排入空气 (`r134a_leak`)

仅实际R134a路线：采用完整设备加钢瓶库存及全部外部流量，不仅依据采购；不虚构泄漏因子；calc_cooling。

- 选定流：1,1,1,2-四氟乙烷（R134a），排入空气
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`epa-refrigerant-2020`

###### 化石二氧化碳，排入空气 (`fossil_co2`)

实际发电机化石二氧化碳实测或据有证据燃料碳/氧化率计算。其他实际污染物须独立卡片，不自动把电网发电排放计作现场排放；calc_carbon。

- 选定流：化石二氧化碳，排入空气
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_maintenance`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_fossil_co2)
  - 上限：max(H_fossil_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 fossil_co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 液态水，排入空气 (`cooling_liquid_drift`)

仅实际向已记录空气介质排放的冷却飘水液滴适用。流量为水组分质量，不是溶液总质量或水蒸气；确定有证据水分数，并将各实质溶解/气溶胶污染物分别表示。不虚构飘水因子；calc_cooling。

- 选定流：液态水，排入空气
- 流属性/单位：质量 / kg
- 数量规则：按关联协议及第8节适用本行规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_liquid_drift)
  - 上限：max(H_cooling_liquid_drift)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_liquid_drift
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocation_profile` | 异质功能 | 先选择一个功能画像。优先使用专用电表/工单/合同/资产。站点/平台共同提供不同画像时，按有证据因果预留/活跃资源时长、流量或具体处理工作量分配，并分别命名各输出。不得将其总量按混合实体数量、卡面金额或缺乏论证/敏感性的通用收入分摊；无法解决联合输出时保持待审。 | `itu-l1410-2024` |
| `allocation_idle` | 网络及站点基线 | 将待机/覆盖、预留、备用待用及失败尝试分配至要求这些活动的业务，包含零流量或未兑期间。仅在范围实测/可追溯时拆分基线及可变使用。采用完整供应商业务，或明确互斥的时长基线与变量承载组成；不得并计两份完整清单。可归属份额应用一次，然后除以D一次。 | `itu-l1410-2024` |
| `allocation_assets` | 资产、目标及实体卡 | 按有证据在役日历时长/寿命年化实际在役资本，包含关机、睡眠及闲置，不按活跃小时摊销。活跃/预留使用可作为独立业务份额。避免完整总成/组成、共享天线/服务器及供应商/自有重复。实体卡采购、未用库存及客户退役情景保持一致；预付卡面金额或观测目标均不产生共产品收益。 | `itu-l1410-2024` |
| `allocation_retirement` | 寿命终结及排放 | 采用与生产一致的有凭据日历寿命或匹配群组退役基准及一次业务份额。同一退役不得同时按实际及年化重复计入。冷却边界内回收不是外部收益；不自动赋予回收、避免发射、轨道碎片或避免银行/广告业务负荷。 | `itu-l1410-2024` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_service` | service_management; tracking_telemetry; radar_operations; satellite_terminal; notification_platform | 画像、有效时长及业务交付 | 合同及运行日志 | 画像/实体标识；同质质量层；转售/代理角色；区间标识及实际起止时间戳；报告时区及本地年度/UTC边界；重叠/会话去重；预留/活跃/中断时长；任务/过站/扫描/覆盖；遥测/航迹输出；通知标识/触发/信道/唯一接收者/状态/尝试/分段/时延；质量 | 核对合同责任、开通及实际站点/应用日志；构造逐实体同质有效区间并集，按声明时区年度裁剪并保留部分时长、预留闲置及合同有效中断，不替换为正常运行时长或重复并发会话；保留确认及未知状态和匹配记录群体，采用隐私安全标识 | Item(s); h; min; GB; count | 逐运行/事件、月核对 | 完整声明观测年度及已披露代表性抽样 | 全部所选画像实体及实际自有/供应商站点 | 每参考流 | 原始日志、校准、合同、供应商范围、存量核对及缺口记录 |
| `cp_supplier` | network_procurement | 预留及变量上游业务 | 供应商原始清单及结算 | 供应商/网段/端点；容量/带宽/等级；预留UTC日期/小时；实际原生分钟/GB/分段；协议层/重试；所含基线/变量阶段；制造/空间发射/运行/退役范围；份额 | 核对实际批发合同/预留及运营商记录；识别完整与互斥组成数据集，每个物理网段仅计一次。金额及套餐额度不能证明物理投入或完整生命周期 | h; min; GB; segment | 预留/事件记录、月结算 | 完整声明观测年度及已披露代表性抽样 | 全部所选画像实体及实际自有/供应商站点 | 每参考流 | 原始日志、校准、合同、供应商范围、存量核对及缺口记录 |
| `cp_energy` | service_management; tracking_telemetry; radar_operations; satellite_terminal; notification_platform | 资源/模式用电 | 校准电表及功率日志 | 电表/站点/设备；电量；运行模式；占空比；待机/闲置；时段；制冷/整流边界；份额 | 采用无重叠分时电表及代表性实际模式功率抽样；仅峰值射频发射额定值不能确定市电消耗 | kWh; h | 分时/季节/模式测量 | 完整声明观测年度及已披露代表性抽样 | 全部所选画像实体及实际自有/供应商站点 | 每参考流 | 原始日志、校准、合同、供应商范围、存量核对及缺口记录 |
| `cp_assets` | service_management; tracking_telemetry; radar_operations; satellite_terminal; notification_platform; utilities_retirement | 在役物理存量及日历寿命 | 资产台账及供应商生命周期记录 | 资产/型号/配置；实物数量/净质量；安装/退役日期；含关机/闲置的在役日历时长；日历有效寿命；总成边界；共享角色；份额 | 核对工程存量、实测尺寸/质量及制造商/供应商范围；保留有效寿命、更换/翻新及物理相同共享组成证据 | item; kg; year | 年度盘存及逐存量事件 | 完整声明观测年度及已披露代表性抽样 | 全部所选画像实体及实际自有/供应商站点 | 每参考流 | 原始日志、校准、合同、供应商范围、存量核对及缺口记录 |
| `cp_cards` | service_management | 实体预付卡材料 | 采购、发行、激活及库存记录 | 纸/PVC身份；卡数量；实测净单重/批量质量；期初/收入/发行/未用/废弃库存；有效业务关联 | 称量实际卡片并排除包装，或使用可追溯匹配净称重记录；区分纸/PVC与数字凭证；保留未用/废弃材料及实际去向 | kg; count | 逐批/发行、月库存平衡 | 完整声明观测年度及已披露代表性抽样 | 全部所选画像实体及实际自有/供应商站点 | 每参考流 | 原始日志、校准、合同、供应商范围、存量核对及缺口记录 |
| `cp_maintenance` | utilities_retirement | 运输、柴油及燃烧 | 工单、库存及排放记录 | 工单/路线；车辆里程；柴油期初/收入/期末/转出；化石碳/氧化率；实测烟气二氧化碳；份额 分批燃料碳源与碳含量、各来源氧化及捕集量、净排放测量边界、净排放中化石份额及依据。 各燃料批次期初期末、外部收发、燃烧设备进料表、燃前泄漏和报废的实测质量及去向、已记供应负担。 | 核对里程、安装/维修/校准工单及发电机燃料平衡；燃料碳/氧化率须有实际证据，不采用PCR数值默认值 按来源核对各股净排放与同边界总量。  逐批核对进料和燃前损失，分别归属责任服务后再归一化。 | vehicle-km; kg | 逐事件及年度平衡 | 完整声明观测年度及已披露代表性抽样 | 全部所选画像实体及实际自有/供应商站点 | 每参考流 | 原始日志、校准、合同、供应商范围、存量核对及缺口记录 |
| `cp_retirement` | utilities_retirement | 各具体退役物项/卡 | 群组台账、称重及废物联单 | 物项/型号/配置；退役数量；校准净单重/批量质量；日期；寿命/群组方法；内含组成；处理去向；业务份额 | 实测废物净质量或退役数量乘以可追溯实测匹配净单重，排除包装并避免内含电池/调制解调器另计重复。记录实际或明确建模处理，不虚构客户处置 | kg; count | 逐退役及匹配年度群组 | 完整声明观测年度及已披露代表性抽样 | 全部所选画像实体及实际自有/供应商站点 | 每参考流 | 原始日志、校准、合同、供应商范围、存量核对及缺口记录 |
| `cp_outsource` | notification_platform | 托管平台及计算投入 | 供应商合同及原始活动/生命周期记录 | 供应商/资源/地域；原生平台小时/实例小时/请求；账户容量或虚拟处理器/内存/运行时等级；实际预留UTC区间；实际请求；闲置基线；所含计算/存储/网络/运营商/能耗/硬件/冷却/制造/退役；份额 | 核实供应商原生单位及生命周期/重叠范围。完整托管平台、其内含计算/运营商组成及对应自有服务器能耗/资本互斥；混合模型须有互斥资源/时段/阶段台账。保留实际预留闲置基线及实测执行；账单总额不能证明生命周期覆盖或请求与小时的换算 | platform-h; instance-h; request | 逐预留/执行、月核对 | 完整声明观测年度及已披露代表性抽样 | 全部所选画像实体及实际自有/供应商站点 | 每参考流 | 原始日志、校准、合同、供应商范围、存量核对及缺口记录 |
| `cp_cooling` | utilities_retirement | 水及R134a平衡 | 计量、化学库存及维护记录 | 站点/系统；全部水入口/排污/飘水/其他出口/储量；原始立方米；实测水温/组成；有证据密度千克/立方米；换算千克；各入口/出口/飘水/储存溶液的水质量分数及组成证据；空气/液体受纳介质及污染物物种；化学品设备加钢瓶期初/末库存；外部收入/预充带入/带出/回收/退货；外送批次标识及可用产品规格/纯度/接收方验收或废物联单；内部回收；份额 | 声明完整设备加储存边界。产品/废物流保留溶液总质量，但各水守恒项均按每股物流及储存的有证据有限[0,1]水质量分数表示为水组分千克。原始立方米按实际水温/组成下有证据有限正密度换为溶液千克一次，再乘水分数一次；不得假定盐水或添加剂溶液是纯水。测量全部外部化学品转移及库存变化；内部回收/再充注相抵，不扣两次；保留未闭合平衡 | kg | 逐维护/转移、月度/年度平衡 | 完整声明观测年度及已披露代表性抽样 | 全部所选画像实体及实际自有/供应商站点 | 每参考流 | 原始日志、校准、合同、供应商范围、存量核对及缺口记录 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_service` | other_telecom_service | 对同一选定画像及同质质量层q内每个独立实体e，将有效合同/预留区间取并集，与报告年度Y求交后取实际经过时长。D = 各e的duration(union(intervals[e,q]) intersect Y)之和 / duration(Y)。Y以声明报告时区的本地日历年度边界定义，端点转UTC并全程采用相同小时/秒，涵盖闰年或时钟变化。保留部分日/小时；不得将短事件向上取整或重复并发会话/重叠预留。有效预留闲置及合同有效中断仍在D内，而非实际达到的正常运行时长；活动/质量另报。不同质量层须拆分并保留互斥区间。归一化为1 serviceyear；不混加异质实体。 | cp_service | 一个画像特定参考输出 | `itu-l1410-2024` |
| `calc_supplier_duration` | wired_capacity; wireless_capacity; satellite_capacity | 每参考流投入 = Σ(实际预留实例小时 × 一次可归属业务份额) / D，保留端点/带宽/覆盖/可用性。保留零使用承诺。完整时长供应商数据集替换重叠部分；仅明确互斥的基线小时及变量承载投入可相加。原生带宽时长或其他单位须有独立原子流及有证据转换。 | cp_supplier; cp_service | 指定供应商业务小时 | `itu-l1410-2024` |
| `calc_supplier_variable` | voice_bearer; data_bearer; sms_bearer | 每参考流投入 = 实测实际原生分钟/GB/分段 × 可归属份额 / D。声明供应商数据集为完整业务还是仅互斥变量负荷；不重复基线/时长。通知SMS使用实际拆分/重试/状态分段记录，不使用逻辑已交付提醒计数。数据须核对协议层及重复网段边界。 | cp_supplier; cp_service | 每参考流各原生承载单位 | `itu-l1410-2024` |
| `calc_energy` | management_electricity; tracking_electricity; radar_electricity; terminal_electricity; notification_electricity; notification_receiving_electricity | 每参考流能耗 = Σ(无重叠分时/设备电量 × 一次可归属业务份额) / D。抽样按观测模式及有证据群体积分实测输入功率；待机/闲置/失败操作及站点损耗计入一次。峰值射频额定值或消息数×假定能耗不能替代测量。 | cp_energy; cp_service | 每参考流千瓦时 | `itu-l1410-2024` |
| `calc_assets` | management_server; tracking_antenna; telemetry_receiver; tracking_transmitter; telemetry_acquisition; tracking_processor; calibration_generator; radar_transmitter; radar_receiver; radar_antenna; radar_processor; terminal_antenna; terminal_amplifier; satellite_modem; terrestrial_router; notification_server; notification_smartphone; notification_computer; notification_feature_phone; station_steel; station_concrete; lead_battery | 每参考流资产投入 = Σ(在役净物理数量 × 在役日历时长 / 有证据日历有效寿命 × 一次可归属份额) / D。分子仅取观测年度内的在役日历时长：将安装至退役区间与该年度求交，不采用历史总资产年龄。纳入该裁剪区间内关机/睡眠/闲置；分子/寿命单位相同。活跃或预留使用为独立分配键，不是摊销计时基准。不作费用转质量或虚构设备寿命。 | cp_assets; cp_service | 每参考流物理资产数量 | `itu-l1410-2024` |
| `calc_cards` | paper_prepaid_card; pvc_prepaid_card | 各材料质量 = 实测批量净质量或卡数量 × 实测匹配净单重；核对投入/发行/未用/废弃库存。将实际年度材料及上游/寿命终结一次归属所选转售业务群组并除以D；不得按价格进行物理转换。 | cp_cards; cp_service | 每参考流各卡材料千克 | `unsd-cpc3-2025` |
| `calc_maintenance` | maintenance_transport; diesel_backup | 各物理交换每参考流数量 = 实际匹配年度数量 × 可归属份额 / D。柴油消耗 = 期初库存 + 收入 - 期末库存 - 有凭据转出减燃前泄漏和报废量；业务活动为零时仍保留校准/出行及备用待用。 各项按同一批次和质量基准互斥记录。燃烧因子仅适用于实际进入燃烧设备的燃料，按仪表核对。供应量含进料及燃前损失，已记供应负担不再计入。按实际去向另记泄漏或废物。实测排放与因子法择一。  对 diesel_backup，将归属后的进料与归属后的燃前损失相加，再除以 D 一次。燃烧基数排除燃前损失。 | cp_maintenance; cp_service | 每参考流各物理量 | `itu-l1410-2024` |
| `calc_retirement` | waste_management_server; waste_tracking_antenna; waste_telemetry_receiver; waste_tracking_transmitter; waste_telemetry_acquisition; waste_tracking_processor; waste_calibration_generator; waste_radar_transmitter; waste_radar_receiver; waste_radar_antenna; waste_radar_processor; waste_terminal_antenna; waste_terminal_amplifier; waste_satellite_modem; waste_terrestrial_router; waste_notification_server; waste_notification_smartphone; waste_notification_computer; waste_notification_feature_phone; waste_station_steel; waste_station_concrete; waste_lead_battery; waste_paper_card; waste_pvc_card | 对每个具体物项：退役净千克 = 实测批量净千克，或有凭据退役数量 × 可追溯实测型号/配置匹配净单重千克。应用所选匹配日历寿命/群组基准及一次业务份额，再除以D。包装及内含组成不重复计数；不设默认单重或自动回收收益。 | cp_retirement; cp_assets; cp_service | 每参考流各具体废物千克 | `itu-l1410-2024` |
| `calc_cooling` | cooling_water; cooling_blowdown; water_vapour; cooling_liquid_drift; r134a_input; r134a_recovered; r134a_product_return; r134a_leak | 区分溶液千克与水组分千克。对各液态物流/储存，溶液千克 = 实测立方米 × 实际水温/组成下有证据密度千克/立方米，仅一次(或直接称得溶液千克)；水千克 = 溶液千克 × 有证据有限[0,1]水质量分数，仅一次。纯水身份/分数须有支撑，不得假定。蒸发水千克 = 各入口水千克之和 - 送废水处理排污水组分千克 - 液态飘水组分千克 - 其他流出水千克(含另行确定基本流类型的直接环境排放) - 储存水组分净增加。溶解/气溶胶溶质须有独立材料/污染物卡，不得换作水或蒸气。R134a损失 = 期初实际设备加钢瓶库存 + 全部外部收入/预充设备带入 - 期末总库存 - 全部外部废物回收、可用产品外返及其他带出(含带充注设备)。每个外送批次只能归为可用产品或废物转移，不能同时两者；不自动计替代收益。内部回收/再充注在边界内相抵，不第二次扣除。采购不是泄漏。各独立年度交换×一次份额/D；负数/未闭合残差保持待审，不计零。水平衡为自拟守恒；EPA支撑制冷剂记录/库存原则，不提供默认因子。 | cp_cooling; cp_service | 每参考流各独立水/化学交换千克 | `epa-refrigerant-2020`; `itu-l1410-2024` |
| `calc_carbon` | fossil_co2 | 每参考流化石二氧化碳 = 柴油进料千克×有证据化石碳质量分数×有证据氧化率×44/12×可归属份额/D，或实测可归属净化石二氧化碳/D。44/12为PCR依据二氧化碳/碳名义摩尔质量的碳质量平衡推导，不是ITU提供燃料排放因子。 化石 CO2 行仅接收化石源净排放。按来源核算实际氧化为 CO2 的化石碳，折算后仅扣一次同源捕集量。实测量或因子已限定化石净排放时直接采用。对混合净烟气，以净 CO2 总质量乘有证据的净排放化石份额（0 至 1），生物源另列。不得直接套用燃料混配比、再次扣除捕集或重复分配。 | cp_maintenance; cp_service | 每参考流化石二氧化碳千克 |  |
| `calc_outsource` | hosted_notification_platform; outsourced_reserved_compute; outsourced_function_execution | 对该具体业务卡，每参考流供应商投入 = 实测实际原生平台小时、指定实例小时或执行请求 × 一次可归属份额 / D。保留容量/运行时限定、预留零使用/闲置基线及所含全部生命周期阶段。可选完整托管平台，或明确互斥的平台/计算/运营商组成；不得另计对应内含自有服务器电力、硬件或制冷。其他供应商原生单位须另有原子卡及有证据计算，不作假定换算。供应商生命周期或基线分配缺失保持缺口 | cp_outsource; cp_service | 每参考流各供应商原生数量 | `itu-l1410-2024` |
| `calc_activity` | other_telecom_service | 将唯一有效画像特定活动与尝试、技术分段及预留时长分别保留。通知成功 = 处于明确有证据交付状态的唯一通知数；接收/未知/显示状态不得默默等同。任何补充每活动平均值 = 同一可归属年度交换 / 有限正的实际活动；包含分配闲置/失败工作，不能视为边际或跨画像换算。RFC5438适用于CPIM/IMDN：已处理/存储不是已交付，已显示不证明人已阅读。本PCR仅将其作为概念或条件性技术证据，而非通用SMS确认协议；普通SMS银行提醒须采用实际运营商/应用证据。 | cp_service; cp_supplier | 活动及明确标注平均值 | `ietf-rfc5438`; `itu-l1410-2024` |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | 证据 |
| --- | --- | --- | --- |
| `quality_profile` | 功能身份 | 一个选定画像/实体、实际角色及合同；匹配质量、地点/年度及活动。粗CPC代码或宽泛电信UUID不能证明适用性。 | `unsd-cpc3-2025` |
| `quality_coverage` | 完整业务清单 | 覆盖全部实际自有/采购实质阶段及待机/闲置、校准测量及代表性抽样。区分实测/建模/缺失/不存在，附不确定性及排除项。不得仅凭转售账单或站点运行日志宣称完整生命周期。 | `itu-l1410-2024` |
| `quality_states` | 遥测/雷达/通知交付 | 按声明观测/时延及确认状态定义验证报告。保留重试、重复、校准/测试及失败尝试；不依据射频功率、供应商接收或发票推定业务输出成功。 | `nasa-dsn-functions`; `faa-asr11`; `ietf-rfc5438` |
| `quality_identity` | 全部流引用 | 仅经核实官方直读响应及本地完整性收据后选用UUID。未解决参考/业务/属性/单位身份及未审分类/分配保持明确。机械检查不代表科学审批。 | 官方直读记录及研究证据 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_function` | other_telecom_service | 要求恰好一个画像/实体定义、全部限定信息及一个1 serviceyear参考输出。拒绝混合画像分母、未解释代理/转售角色或缺失专业站点/应用路线。D、实际年度天数、各日历寿命、全部分配权重总和、换算密度及其他每个除数必须有限且严格为正；缺失/非有限/零或负值须失败或明确待审，不代默认值/不报告通过。 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `validate_accounting` | 物理、供应商及公用工程核算 | 原始物理量有限非负；份额、碳/氧化比例及各液流水质量分数有限且在[0,1]内，每个资源经核对业务份额总和为一。保留预留零使用投入、一次份额/归一、无重叠供应商/自有资产、千克水/化学平衡及实测件转千克退役。未闭合/负平衡及缺测量不能通过。不重复内部制冷剂回收，不混淆废物流与基本流直接排放类型。区分可用制冷剂外返产品与废物批次、溶液质量与水组分质量、液态飘水与蒸气、托管供应商与内含自有能耗/资本。D须采用同实体同质区间并集，保留合同有效闲置/中断且不重复并发会话。 | `itu-l1410-2024`; `epa-refrigerant-2020` |
| `validate_claims` | 交付及复用声明 | 通知成功须有证据状态，而非仅提交/接收计数。补充每活动分母须有限正且功能画像一致；零活动年度业务无每活动平均值。上游空间/网络阶段、身份及科学决策缺失保持披露。PCR检查不是TIDAS模式审批，也不能证明不同画像年可比较。 | `ietf-rfc5438`; `itu-l1410-2024` |
| verify_fossil_origin | fossil_co2 | 缺少化石来源证据时将化石 CO2 数量标为未解决，不得把未分源总量全部记为化石排放。 | `ietf-rfc5438`; `itu-l1410-2024` |
| verify_fuel_draw | diesel_backup | 不得将库存差额直接当作燃烧量。核对燃料供应、设备进料和燃前损失，差额未解释时保留缺口。 | `ietf-rfc5438`; `itu-l1410-2024` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一个明确命名的其他电信功能画像归因清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 功能匹配的选定画像业务及声明物理上游网段，质量/年度/地域兼容 |
| excluded_use | 跨画像通用业务因子；代理替代转售；泛化仅办公室网络足迹；接收等同阅读；虚构每GB/消息/射频能耗因子 |
| required_metadata | 画像/实体及全部参考限定；合同/转售/代理角色；实际预留/活动/状态；完整生命周期供应商/存量/冷却/退役边界及单位证据 |
| required_quality_disclosure | 实测/建模份额、日历寿命、待机/闲置分配、供应商及空间阶段缺口、化学平衡、退役净重、不确定性及未解决身份 |
| update_trigger | 画像/合同角色、网络供应商/容量、站点/应用技术、质量/交付定义、资产寿命/退役或观测年度变化 |

## 11. 数据源

| 来源标识 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| `unsd-cpc3-2025` | official_guidance | UNSD CPC3.0 Explanatory Notes, 30 June 2025, PDF pp.438–439 and456 (84190 and85820). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整类别及相互中介排除；不是环境因子 |
| `itu-l1410-2024` | standard | ITU-T L.1410 (11/2024), §§7.2.2.4,7.2.3.4–7.2.3.5,7.3.2.3,7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 年度ICT业务/生命周期及物理分配框架；画像设计及采集公式是明确PCR操作化，不设数值默认值 |
| `nasa-dsn-functions` | official_guidance | NASA, What Does the DSN Do?, accessed2026-12-04. https://www.nasa.gov/directorates/somd/space-communications-navigation-program/dsn-functions/ | 跟踪、遥测获取/解码/分发及条件性指令功能；技术案例，不提供通用站点尺寸或数量 |
| `faa-asr11` | official_guidance | FAA, Airport Surveillance Radar (ASR-11), updated2025-09-22, accessed2026-12-04. https://www.faa.gov/air_traffic/technology/asr-11 | 代表性一次/二次雷达发送/接收/天线/处理功能；不采用强制机场结构、功率或覆盖因子 |
| `ietf-rfc5438` | standard | IETF RFC5438, Instant Message Disposition Notification (IMDN), February2009, §§3–5. https://www.rfc-editor.org/rfc/rfc5438.txt | IM交付/处理/显示/未知及状态证据区别；不是SMS承载交付规范或通用阅读证明 |
| `epa-refrigerant-2020` | official_guidance | U.S. EPA, Direct Fugitive Emissions from Refrigeration, Air Conditioning, Fire Suppression, and Industrial Gases, December2020, §§2.3,3.3. https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | 制冷剂库存/存量/转移原则；不采用默认泄漏或全球变暖潜势因子。水平衡为自拟守恒，不是EPA方程 |
