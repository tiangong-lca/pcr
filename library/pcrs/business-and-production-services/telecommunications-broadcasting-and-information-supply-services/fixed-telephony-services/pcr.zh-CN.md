---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.fixed-telephony-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 固定电话业务

## 1. 范围与适用性

本类别覆盖固定客户位置及公共或半公共付费电话通过公共交换电话网和IP网络提供的接入及使用：国内外呼入/呼出、固定位置语音、数据及视频交换、短信/彩信和呼叫管理功能。不以运营商品牌、资费或铜缆、光纤、同轴电缆、固定无线接入技术为限。这些功能属于固定电话业务；独立互联网接入、移动业务、专线、批发运营商业务及单独的终端租赁不属于本销售类别，但其物理投入仍可能需要在上游建模。根据实际交付业务分类，而不依据无线或IP传输介质。来源：`unsd-cpc3-2025`。

对于实质不同的接入路线、端点类型和业务组成分别制作数据集。仅呼叫功能订阅或公用电话不默认等同于居民完整接入线路。不规定通用流量、功率、寿命、可用率或排放因子。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.fixed-telephony-services |
| classification_refs | CPC 3.0 84120; `unsd-cpc3-2025` |
| covered_products | 固定电话接入/使用及固定呼叫管理功能，含固定短信/彩信、视频/数据交换及公用电话 |
| excluded_products | 独立互联网接入；移动通信；专线；批发运营商销售；单独终端租赁 |
| representative_product | 具有明确使用情景的一个固定端点年度电话接入及使用业务 |
| production_route | 固定端点/终接设备 → 接入网 → 交换或分组核心网 → 呼叫/应用平台 → 目的端接口 |
| market_state | 在所声明观测年度交付的业务；明确实际电路/IP技术及质量 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一个固定端点所声明的固定电话接入/使用或单独销售的固定呼叫功能 |
| How much | 一个端点业务年；声明按方向/目的地分组的实际通话分钟、短信/彩信条数及实际提供的数据/视频流量；该完整已定义年度SDU按1 Item(s)计数。 |
| How well | 声明地理覆盖、并发通道、编码/质量、可用率、紧急呼叫能力及所提供功能；仅比较功能等价画像 |
| How long or cycle | 一个明确日历年；不足年的连接按有效开通日数除以该年度实际天数折算 |
| reference_flow_link | `fixed_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 固定电话业务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 观测年度与地域；端点/客户类型；销售业务组成；接入/核心网技术；连接日数；通道数；实际流量及目的地；质量/可用率；设备及基础设施边界；分配键；供应商边界 |

业务年是一个端点年度业务的声明核算单位，包含待用能力和实际使用。若无单独使用量转换及接入待机披露，不得以通话分钟替换年度参考。年度业务使用依据 `itu-l1410-2024` 第7.2.2.4节。

本参考计量以一个完整已定义年度业务交付单位（SDU）为1 Item(s)。serviceyear仅为同一实体、功能画像、质量层及实际日历年度SDU的简称，不是平台通用时长单位，也不建立不同画像等效。原有D=合格实体区间/实际年度时长的全部公式和时间窗口保持不变，分数D为同一年度SDU的等效数量。计算和校验中的1 serviceyear均指同一个年度SDU，即1 Item(s)，不作固定时长转换。官方Count属性/单位组只核验计数尺度，不验证最终产品UUID或serviceyear时长身份。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `reference_duration` | `fixed_service` | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | D = 有效端点连接日数之和 / 观测年度实际天数；排除注销/未开通时段，保留零通话的有效端点；采用 cp_service。 |
| `energy_conversion` | 电力行 | 能量 | kWh | 使用交付计量点电量。所选电力流仅适用于低于1千伏的交流终端供电，原生数量为兆焦：1千瓦时 = 3.6兆焦。其他供电电压须另选经核实的流；链接时将千瓦时清单换为原生兆焦，且只转换一次。设施附加能耗不得重复计算，线路供电不得在终端重复计入。 |
| `traffic_units` | 流量及供应商记录 | 时长；数据量 | min; GB | 区分计费分钟及接通分钟；明确字节/比特、十进制/二进制单位、实测传输段及编码开销。不得使用无证据的通用因子直接把流量换算成能耗。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 观测年交付所声明端点业务使用的已核实设备/基础设施存量及供应商业务 |
| starting_condition_role | 前景活动采集边界，另行链接上游制造及能源供应 |
| product_classification_scope | CPC 3.0 84120 |
| recursive_input_rule | 采购固定电话投入以供应商特定业务投入计入一次，采用兼容的时长/流量和不重叠网段；不得递归重建同一PCR或将投入视为无负荷 |
| upstream_dataset_requirement | 要求地域/技术兼容的电力、设备/电缆制造、运输、运营商/本地环路业务及实际废物处理数据集；记录范围缺口 |
| disclosure | 披露端点及远端边界、全部自有/租赁网段、客户设备/终端份额、资本寿命、支撑活动、排除项及重叠核对 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_lifecycle` | 全部业务组成 | 纳入已部署ICT设备及外线设施可归属的原料/生产负荷、运行与支撑、安装/维修运输和寿命终结。链接上游数据集，不将既有资本默认为无负荷。土建/建筑及制冷/供电基础设施须明确纳入决策，排除时作敏感性分析；实质生命周期阶段缺失时不得宣称完整生命周期。 | `itu-l1410-2024` |
| `boundary_network` | 网络及端点 | 纳入固定接入待机及线路供电、核心传输/交换、呼叫控制、语音信箱及实际提供的短信/彩信/视频平台、可归属销售/计费/支撑及客户设备/终端。通过供应商数据集纳入目的端/终接，或声明限定网段；不得无说明遗漏互联。分配时区分独立互联网/移动产品。 | `itu-l1410-2024` |
| `boundary_extend` | 实际路线扩展 | 下列卡片为最低拆分结构，并非完整物料清单。对实际遗漏的每一种交换机/光线路终端/电缆/杆/管道/混凝土、支撑服务器、化学品、燃料、电池体系、制冷剂、水、废水、废物和基本排放添加独立具体卡片。使用真实名称和属性；条件不适用须有证据，缺数据不等于零。供应商业务与展开交换不得重叠。 | `itu-l1410-2024` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `fixed_network` | 固定接入与交换网络 | required | 业务交付；单项卡片仅适用实际技术 | 前景采集并链接上游负荷 | 每参考流 |
| `customer_equipment` | 客户终端与线路终接 | required | 业务交付；单项卡片仅适用实际技术 | 前景采集并链接上游负荷 | 每参考流 |
| `service_delivery` | 呼叫处理与业务支撑 | required | 业务交付；单项卡片仅适用实际技术 | 前景采集并链接上游负荷 | 每参考流 |
| `maintenance_end_of_life` | 安装、维护与寿命终结 | required | 业务交付；单项卡片仅适用实际技术 | 前景采集并链接上游负荷 | 每参考流 |

### 过程：固定接入与交换网络 (`fixed_network`)

#### 输入

##### 产品流

###### 低压交流电 (`network_electricity`)

含接入待机、交换、整流损耗及站点制冷的实测分配电量；采用 calc_energy。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节适用于本行的计算规则，得到每参考流的年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_network_electricity)
  - 上限：max(H_network_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 network_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 铜通信电缆 (`copper_cable`)

分配至本业务的在役铜电缆年化长度；采用 calc_assets；仅铜缆接入适用。

- 选定流：铜通信电缆
- 流属性/单位：长度 / m
- 数量规则：按关联采集协议及第8节适用于本行的计算规则，得到每参考流的年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 光纤通信电缆 (`fibre_cable`)

分配至本业务的在役光缆年化长度；采用 calc_assets；仅光接入路线适用。

- 选定流：光纤通信电缆
- 流属性/单位：长度 / m
- 数量规则：按关联采集协议及第8节适用于本行的计算规则，得到每参考流的年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 固定接入通信交换机 (`access_switch`)

含所声明线卡配置的交换机年化数量；采用 calc_assets；仅限实际部署设备。

- 选定流：固定接入通信交换机
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用于本行的计算规则，得到每参考流的年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### IP网络路由器 (`ip_router`)

按固定电话业务流量分配的路由器年化数量；采用 calc_assets；仅分组路线适用。

- 选定流：IP网络路由器
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用于本行的计算规则，得到每参考流的年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 批发固定本地环路接入服务 (`local_loop`)

按供应商边界核对实测租用电路时长；采用 calc_supplier；仅租赁接入适用，替换重叠的自有接入行。

- 选定流：批发固定本地环路接入服务
- 流属性/单位：时长 / circuit-year
- 数量规则：按关联采集协议及第8节适用于本行的计算规则，得到每参考流的年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

###### 同轴通信电缆 (`coax_cable`)

同轴电缆年化长度；采用 calc_assets；仅有线电视网络接入适用。

- 选定流：同轴通信电缆
- 流属性/单位：长度 / m
- 数量规则：按关联采集协议及第8节适用于本行的计算规则，得到每参考流的年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 电缆调制解调器终接系统 (`cable_headend`)

含在役通道配置的电缆调制解调器终接系统年化数量；采用 calc_assets；仅有线电视网络电话适用。

- 选定流：电缆调制解调器终接系统
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用于本行的计算规则，得到每参考流的年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 光线路终端 (`optical_line_terminal`)

含所声明端口的光线路终端年化数量；采用 calc_assets；仅无源光接入适用。

- 选定流：光线路终端
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用于本行的计算规则，得到每参考流的年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 固定无线接入无线基站 (`fixed_radio_node`)

实际无线接入节点年化数量；采用 calc_assets；仅固定无线端点业务适用，并分离移动业务份额。

- 选定流：固定无线接入无线基站
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用于本行的计算规则，得到每参考流的年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 固定式铅酸备用蓄电池 (`backup_battery`)

在役铅酸备用电池年化数量；采用 calc_assets；仅该化学体系适用，记录单件质量以核对废物。

- 选定流：固定式铅酸备用蓄电池
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用于本行的计算规则，得到每参考流的年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_backup_battery)
  - 上限：max(H_backup_battery)
  - 单位：item
  - 基准：每参考流，按 qa_matched_records 独立核对 backup_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：客户终端与线路终接 (`customer_equipment`)

#### 输入

##### 产品流

###### 低压交流电 (`endpoint_electricity`)

含待机并分配至本业务的实测终端及终接设备电量；采用 calc_energy；线路供电的无源电话不另加市电。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节适用于本行的计算规则，得到每参考流的年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_endpoint_electricity)
  - 上限：max(H_endpoint_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 endpoint_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 固定电话终端 (`telephone`)

按业务使用份额分配的电话终端年化数量；采用 calc_assets；范围内包含公用付费电话终端。

- 选定流：固定电话终端
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用于本行的计算规则，得到每参考流的年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 带电话端口的光网络终端 (`ont`)

在役终端年化数量；采用 calc_assets；仅光接入路线适用，声明语音与宽带业务份额。

- 选定流：带电话端口的光网络终端
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用于本行的计算规则，得到每参考流的年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 带电话端口的电缆调制解调器 (`cable_modem`)

电缆调制解调器年化数量；采用 calc_assets；仅有线电视网络电话适用，分配语音及宽带份额。

- 选定流：带电话端口的电缆调制解调器
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用于本行的计算规则，得到每参考流的年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 固定无线接入客户终端 (`fixed_wireless_terminal`)

固定位置无线客户终端年化数量；采用 calc_assets；仅固定无线适用，声明实际天线及终端配置。

- 选定流：固定无线接入客户终端
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用于本行的计算规则，得到每参考流的年度归属数量。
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

### 过程：呼叫处理与业务支撑 (`service_delivery`)

#### 输入

##### 产品流

###### 低压交流电 (`platform_electricity`)

实测业务平台及可归属支撑用电，制冷附加用电仅计一次；采用 calc_energy。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节适用于本行的计算规则，得到每参考流的年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_platform_electricity)
  - 上限：max(H_platform_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 platform_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 电信应用服务器 (`voice_server`)

用于呼叫控制、语音信箱、短信/彩信或视频信令的服务器年化数量；采用 calc_assets；仅实际功能适用。

- 选定流：电信应用服务器
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用于本行的计算规则，得到每参考流的年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 运营商呼叫终接服务 (`termination`)

按目的地类别实测计费终接分钟；采用 calc_supplier；仅网间呼叫适用，不以账单金额代替分钟。

- 选定流：运营商呼叫终接服务
- 流属性/单位：时长 / min
- 数量规则：按关联采集协议及第8节适用于本行的计算规则，得到每参考流的年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 固定电话业务 (`fixed_service`)

所声明固定端点及业务组成的1业务年，附实际年使用量和质量声明。

- 选定流：固定电话业务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_service`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

### 过程：安装、维护与寿命终结 (`maintenance_end_of_life`)

#### 输入

##### 产品流

###### 轻型商用车辆运输服务 (`maintenance_transport`)

可归属安装、维修及回收的车辆里程；采用 calc_maintenance；记录乘载与路线，不能在没有载荷基准时换算吨公里。

- 选定流：轻型商用车辆运输服务
- 流属性/单位：车辆里程 / vehicle-km
- 数量规则：按关联采集协议及第8节适用于本行的计算规则，得到每参考流的年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_maintenance`
- 来源：`itu-l1410-2024`

###### 柴油 (`backup_diesel`)

仅适用于柴油备用发电站点。按 calc_maintenance 核对库存变动和已记负担，供应行计入实际发电机进料与燃前损失。燃烧核算只采用实测或经核对的实际进料。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用于本行的计算规则，得到每参考流的年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_maintenance`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_backup_diesel)
  - 上限：max(H_backup_diesel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 backup_diesel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 废弃固定电话终端 (`discarded_phone`)

对同一业务群体分配的报废电话称重；采用 calc_maintenance；链接实际废物处理。

- 选定流：废弃固定电话终端
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用于本行的计算规则，得到每参考流的年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_maintenance`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_discarded_phone)
  - 上限：max(H_discarded_phone)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 discarded_phone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废铅酸蓄电池 (`discarded_battery`)

退役铅酸备用电池称重；采用 calc_maintenance；仅实际使用该电池化学体系时适用。

- 选定流：废铅酸蓄电池
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用于本行的计算规则，得到每参考流的年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_maintenance`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_discarded_battery)
  - 上限：max(H_discarded_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 discarded_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 化石二氧化碳，排入空气 (`diesel_co2`)

由发电机实际进料及有据的化石碳含量和氧化率计算，或采用实测净化石 CO2 排放量；采用 calc_combustion。

- 选定流：化石二氧化碳，排入空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用于本行的计算规则，得到每参考流的年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_maintenance`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel_co2)
  - 上限：max(H_diesel_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocation_separate` | 共享网络 | 首先拆分专用电表、资产及活动。共享资源采用有凭据的物理使用关系，各业务份额之和为一。电路接入采用可归属接入/活跃时间；分组传输采用实测流量；客户设备按适用情况采用活跃使用时间、流量或分配带宽。分配与负载无关的固定接入基线，不将零通话有效线路视为无负荷。 | `itu-l1410-2024` |
| `allocation_components` | 业务组成及平台 | 在具有因果适用性时，对呼叫功能/数据中心支撑采用平台订阅数/用户数或实测交易次数。隔离仅功能产品及捆绑语音/数据/视频/短信/彩信份额，不对每个组成重复计入整个接入网。披露活跃时长定义、流量开销及排除业务；不默认采用通用GB强度或收入比例。实质重要时检验其他分配键。 | `itu-l1410-2024` |
| `allocation_capital` | 资产及退役 | 按有凭据的物理寿命及观测期间业务份额分配生产负荷；披露不确定性及翻新。寿命终结采用相同声明寿命基准或明确核对的群组基准。对同一资产不得同时计入年化退役与实际退役。不自动给予避免生产或回收收益。 | `itu-l1410-2024` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_service` | service_delivery | 参考业务 | 开通及使用记录 | 端点标识；有效日期；业务组成；分钟；目的地；消息；字节；质量；中断 | 核对开通、计费及交换日志，在源头匿名化 | Item(s); min; count; GB | 日记录、月核对 | 完整观测年度及所披露代表性抽样 | 所声明业务群体全部自有/租赁网络站点及端点 | 每参考流 | 原始日志、校准、核对、供应商范围及缺口台账 |
| `cp_energy` | fixed_network; customer_equipment; service_delivery | 电力 | 电表及设备测量 | 电表标识；电量；时段；电压；设备模式；站点附加能耗；业务份额 | 读取校准总表/分表；代表性终端功率记录覆盖活跃及待机模式；核对电表层级 | kWh | 分时读数、月总量 | 完整观测年度及所披露代表性抽样 | 所声明业务群体全部自有/租赁网络站点及端点 | 每参考流 | 原始日志、校准、核对、供应商范围及缺口台账 |
| `cp_assets` | fixed_network; customer_equipment; service_delivery | 设备及外线设施 | 资产台账及供应商记录 | 资产标识/型号；安装数量/长度；供应商边界；使用寿命；使用日期；翻新；业务份额 | 核对工程清单和在役资产台账；核实实测尺寸、具体配置、实际退役及制造商资料 | item; m; year | 年度存量及事件更新 | 完整观测年度及所披露代表性抽样 | 所声明业务群体全部自有/租赁网络站点及端点 | 每参考流 | 原始日志、校准、核对、供应商范围及缺口台账 |
| `cp_supplier` | fixed_network; service_delivery | 租赁接入及终接 | 供应商活动及边界记录 | 供应商；网段；电路日；分钟；目的地；所含生命周期阶段；业务份额 | 核对合同、流量结算及供应商原始清单；每个网段映射一次 | circuit-year; min | 每月 | 完整观测年度及所披露代表性抽样 | 所声明业务群体全部自有/租赁网络站点及端点 | 每参考流 | 原始日志、校准、核对、供应商范围及缺口台账 |
| `cp_maintenance` | maintenance_end_of_life | 支撑运输、柴油及废物 | 工单、库存平衡及废物联单 | 工单号；路线车辆里程；柴油期初/购入/期末库存；废物质量/化学体系；处理；燃料含碳量；氧化率；份额 分批燃料碳源与碳含量、各来源氧化及捕集量、净排放测量边界、净排放中化石份额及依据。 各燃料批次期初期末、外部收发、燃烧设备进料表、燃前泄漏和报废的实测质量及去向、已记供应负担。 | 核对工单、里程表、发电机计量及签字废物转移记录；核实燃料证明或实测排放 按来源核对各股净排放与同边界总量。  逐批核对进料和燃前损失，分别归属责任服务后再归一化。 | vehicle-km; kg | 逐事件、年度核对 | 完整观测年度及所披露代表性抽样 | 所声明业务群体全部自有/租赁网络站点及端点 | 每参考流 | 原始日志、校准、核对、供应商范围及缺口台账 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_service` | fixed_service | D = 端点有效开通日数之和 / 声明年度天数；业务输出归一化为1业务年。保留按D归一化的声明流量画像。 | cp_service | 参考输出及流量画像 | `itu-l1410-2024` |
| `calc_energy` | network_electricity; endpoint_electricity; platform_electricity | 每参考流电量 = Σ(分时实测电量 × 可归属业务份额) / D。抽样设备按观测模式小时积分实测功率，并按有证据的端点群体外推，记录抽样不确定性。 | cp_energy; cp_service | 每参考流千瓦时 | `itu-l1410-2024` |
| `calc_assets` | copper_cable; fibre_cable; access_switch; ip_router; telephone; ont; voice_server; coax_cable; cable_headend; optical_line_terminal; fixed_radio_node; backup_battery; cable_modem; fixed_wireless_terminal | 每参考流资产投入 = Σ(在役物理数量 × 观测服务时长 / 有证据的物理寿命 × 可归属份额) / D。采用相同时长单位；不将资产费用换算为物理数量。寿命及供应商制造/寿命终结边界为必需记录，不采用PCR默认值。 | cp_assets; cp_service | 每参考流个或米 | `itu-l1410-2024` |
| `calc_supplier` | local_loop; termination | 每参考流供应商投入 = 可归属电路年或特定目的地终接分钟 / D；确保供应商和本地清单的网段与阶段互不重叠。 | cp_supplier; cp_service | 每参考流供应商单位 | `itu-l1410-2024` |
| `calc_maintenance` | maintenance_transport; backup_diesel; discarded_phone; discarded_battery | 对每个独立交换，每参考流数量 = Σ(实际年度交换 × 可归属份额) / D。柴油消耗 = 期初库存 + 收入 - 期末库存 - 有凭据转出减燃前泄漏和报废量；按所选群组/寿命方法核对资本退役。 各项按同一批次和质量基准互斥记录。燃烧因子仅适用于实际进入燃烧设备的燃料，按仪表核对。供应量含进料及燃前损失，已记供应负担不再计入。按实际去向另记泄漏或废物。实测排放与因子法择一。  对 backup_diesel，将归属后的进料与归属后的燃前损失相加，再除以 D 一次。燃烧基数排除燃前损失。 | cp_maintenance; cp_service | 每参考流物理量 | `itu-l1410-2024` |
| `calc_combustion` | diesel_co2 | 每参考流化石二氧化碳 = 可归属柴油进料千克 × 有凭据化石碳质量分数 × 有凭据氧化率 × 44/12 / D，或实测可归属净化石二氧化碳 / D。44/12比例是本PCR依据二氧化碳(44)与碳(12)名义摩尔质量作出的碳质量平衡推导，不是ITU排放因子。保留碳来源、生物碳份额及缺失污染物缺口；不提供默认燃料数值因子。 化石 CO2 行仅接收化石源净排放。按来源核算实际氧化为 CO2 的化石碳，折算后仅扣一次同源捕集量。实测量或因子已限定化石净排放时直接采用。对混合净烟气，以净 CO2 总质量乘有证据的净排放化石份额（0 至 1），生物源另列。不得直接套用燃料混配比、再次扣除捕集或重复分配。 | cp_maintenance; cp_service | 每参考流千克化石二氧化碳 |  |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | 证据 |
| --- | --- | --- | --- |
| `quality_coverage` | 全部记录 | 覆盖一个完整声明观测年度及全部实质路线/供应商；披露估算和抽样份额、代表性及排除项。区分不存在、缺失及实测零。 | `itu-l1410-2024` |
| `quality_reconcile` | 网络、能源及流量 | 核对电表层级、订阅、呼叫及消息计数、流量方向、资产存量及运营商边界；区分终端用电与线路供电。 | `itu-l1410-2024` |
| `quality_identity` | 全部交换 | 使用UUID前核实实际技术、流身份、单位及上游范围。未解决身份及供应商数据缺失必须作为明确限制，不能宣称清单完全验证。 | 流/属性/单位直读及前景记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_function` | fixed_service | 要求全部参考限定信息及一个参考输出。D及所声明观测年度的实际天数必须有限且严格为正。拒绝固定电话、独立互联网、移动业务或专线的范围混合；仅功能及公用电话画像须分别声明。 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `validate_accounts` | 清单及分配 | 要求一致的每参考流分母、有限非负的物理量、可追溯转换单位，以及每个共享资源在[0,1]范围且总和为一的有限份额。所有除数，包括D、物理寿命、观测年度天数及各项分配权重总和，必须有限且严格为正。数量缺失或非有限、分配证据缺失、寿命或除数为零/非正时，必须校验失败或明确保留待审；不得代入默认值或报告通过。核对网段及资本/废物核算；缺数据不得编码为实测零。 | `itu-l1410-2024` |
| `validate_completion` | 数据包 | 要求原始活动证据、供应商边界及已披露生命周期/身份缺口。机械PCR检查不代表科学审批、数值合理性、完整TIDAS模式验证或不同业务画像之间可比较。 | `itu-l1410-2024` |
| verify_fossil_origin | diesel_co2 | 缺少化石来源证据时将化石 CO2 数量标为未解决，不得把未分源总量全部记为化石排放。 | `itu-l1410-2024` |
| verify_fuel_draw | backup_diesel | 不得将库存差额直接当作燃烧量。核对燃料供应、设备进料和燃前损失，差额未解释时保留缺口。 | `itu-l1410-2024` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 归因型固定电话业务生产清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 业务组成、路线、质量及使用量匹配的固定端点业务供应；明确的网段组合 |
| excluded_use | 无条件移动/互联网代理、通用每GB或每分钟因子、避免出行主张、缺乏等价业务功能的比较 |
| required_metadata | 全部参考限定信息；来源年度/地域；前景/供应商范围；寿命及分配证据；单位转换 |
| required_quality_disclosure | 数据覆盖、资本及目的端边界、客户设备抽样份额、不确定性、排除项及未解决流身份 |
| update_trigger | 接入迁移、平台/编码变化、重大流量或电源模式变化、供应商边界变化或新观测年度 |

## 11. 数据源

| 来源标识 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| `unsd-cpc3-2025` | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF p.437. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 类别纳入/排除；不作为环境因子来源 |
| `itu-l1410-2024` | standard | ITU-T L.1410 (11/2024), §§7.1.2, 7.2.2.4, 7.2.3.4–7.2.3.5, 7.3.2.3, 7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT生命周期/业务边界及年度功能基准；条件性物理分配；本PCR通过前景协议操作化，不提供数值默认值 |
