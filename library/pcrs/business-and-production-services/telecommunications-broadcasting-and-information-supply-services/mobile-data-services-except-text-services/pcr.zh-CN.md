---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.mobile-data-services-except-text-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 移动数据业务，文本业务除外

## 1. 范围与适用性

本类别通过提供移动数据网络接入，使移动电话、智能手机、平板、便携式电脑、USB上网卡/外置调制解调器及类似移动设备收发数据。覆盖预付费、后付费、按量、额度及不限量接入；呼入/呼出方向计费不改变物理参考。包含适用代际的地面移动无线，包括实际2G/GPRS及后续代际数据、受管理的非语音/非SMS数据承载与开放互联网接入，以及实际移动位置卫星路线。技术、地点/漫游及终端分层的业务或负荷存在差异时须分开。类别依据 `unsd-cpc3-2025`，不限定单一运营商或设备品牌。

排除单独提供的移动语音及SMS文本产品、固定位置按量付费卫星数据、专用点到点链路，以及以内容制作/托管为产出的业务。移动IP接入承载应用消息、图像、流媒体或OTT分组，不等于制作该内容或单独销售语音/文本业务。将SMS/控制信道及单独提供的MMS消息业务与零售分组数据接入区分；若MMS承载确实使用本数据业务，仅计一次可归属分组，不得默默加入独立MMS业务产出或依据文件格式推定其类别。记录实际合同/承载，业务分类不明时保留待审。通过固定接入供应商传输的无线局域网分流是独立供应网段，不作为移动无线流量。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.mobile-data-services-except-text-services |
| classification_refs | CPC 3.0 84133; `unsd-cpc3-2025` |
| covered_products | 移动分组数据接入，含专用USB/外置上网卡订阅及适用的移动卫星数据接入 |
| excluded_products | 独立移动语音；SMS文本；独立MMS消息产出；固定位置按量付费卫星数据；专线；内容生产/托管 |
| representative_product | 具有实测双向有效载荷及声明性能的一个移动数据订阅可用年 |
| production_route | 移动端点 → 地面无线或移动卫星接入 → 回传/网关 → 分组核心网 → 声明外部数据接口 |
| market_state | 声明观测年度交付的零售移动数据接入，含待用能力及实际流量 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 接入移动网络以获得所声明移动数据业务，排除独立语音/文本产品 |
| How much | 一个已开通订阅可用年及其以十进制GB计的实际交付上/下行有效载荷；共享/热点SIM仍计一个订阅，不同SIM须分离设备份额；该完整已定义年度SDU按1 Item(s)计数。 |
| How well | 声明移动性/覆盖、技术频段、吞吐量分布、时延/丢包、拥塞、可用率及业务限制；宣传峰值速率不是实测吞吐量 |
| How long or cycle | 一个明确日历年；不足年开通按实际有效日数 / 该年实际天数折算 |
| reference_flow_link | `mobile_data_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 移动数据网络接入业务，文本业务除外 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 年度/地域；订阅及设备类型；地面/卫星路线；技术/漫游；有效订阅日；实际上/下行有效载荷GB；计数协议层及接口；包头/重传处理；质量/可用率；闲置占用及分配；自有/供应商生命周期及终端边界 |

serviceyear为本PCR声明的年度业务核算单位，不以固定365天时长单位替代日历年。以真实流量情景下的年度业务使用为主要基准（`itu-l1410-2024` 第7.2.2.4节）。任何每GB结果均是同一业务/期间及实测流量的另行标注平均值，不能表示边际流量、零流量接入或其他负载/覆盖情景。

本参考计量以一个完整已定义年度业务交付单位（SDU）为1 Item(s)。serviceyear仅为同一实体、功能画像、质量层及实际日历年度SDU的简称，不是平台通用时长单位，也不建立不同画像等效。原有D=合格实体区间/实际年度时长的全部公式和时间窗口保持不变，分数D为同一年度SDU的等效数量。计算和校验中的1 serviceyear均指同一个年度SDU，即1 Item(s)，不作固定时长转换。官方Count属性/单位组只核验计数尺度，不验证最终产品UUID或serviceyear时长身份。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `service_duration` | mobile_data_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | D = 有效开通订阅日数 / 声明日历年实际天数。纳入已开通零流量日，单独报告中断、暂停业务及闲置预留。资费有效期或购买额度本身不能证明业务交付。 |
| `traffic_accounting` | 全部数据计数器 | 数据量 | GB | 1 GB = 10^9字节；1字节 = 8比特。GiB按2^30字节换算并明确标注。在一个声明用户接入接口/协议层分别记录上行和下行，仅相加一次。区分IP有效载荷与应用有效载荷计数、所含包头及压缩。成功有效载荷排除交付失败/低层重复重传，但将这些传输保留为网络工作负载。不以计费GB、速率×年度或销售额度推定有效载荷。成功有效载荷去重及重传处理是本PCR前景核算约定，须按cp_service验证计数器；并非ITU行政统计手册规定。 |
| `energy_units` | 电力行 | 净热值, 低位热值 | kWh | 所选电力身份适用于低于1千伏交流供电，其他供电等级须另选流。其原生参考单位为MJ；1千瓦时 = 3.6兆焦。链接原生单位数据集时只转换一次，避免重复电网损耗、充电损耗或设施附加能耗。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 观测年已核实的在役网络/终端存量及实际供应商网段 |
| starting_condition_role | 前景活动采集并链接上游生命周期负荷 |
| product_classification_scope | CPC 3.0 84133 |
| recursive_input_rule | 采购移动数据承载投入按明确网段、单位及生命周期边界计入一次。不得递归重建同一PCR、重复计算漫游/无线网段或假定供应商投入无负荷。 |
| upstream_dataset_requirement | 兼容的电力、设备/材料制造、安装运输、转接/漫游/卫星业务、发射及退役/废物处理，均须有实际范围及单位证据 |
| disclosure | 指定用户及外部接口、流量协议层、设备、无线/核心/空间/供应商网段、生命周期阶段、软件/支撑、资本寿命及排除项 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_lifecycle` | 全部选定路线 | 纳入可归属设备/材料获取及生产、土建/站点工程、网络/终端运行、运营商/业务支撑、安装/维护运输及寿命终结。实质相关时评估软件开发/采购及数据中心支撑。记录数据缺失，不将既有设备或租赁基础设施假定为零负荷；部分覆盖不得标为完整生命周期。 | `itu-l1410-2024` |
| `boundary_service` | 零售数据交付 | 纳入待用能力、归属数据的无线控制/信令、分组核心、回传、外部转接及供应漫游网段，至指定接口。使用专用上网卡时纳入实际主机及上网卡，但在移动数据、语音、短信、无线局域网及离线工作间分配设备/网络份额。内容/应用生产、远端云计算及独立语音/文本业务为其他产品系统，不自动纳入接入。 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `boundary_satellite` | 移动卫星路线 | 要求真实移动端点/业务。固定位置按量卫星数据不属于本类别。采购卫星容量须提供兼容的制造/发射/运行/退役范围，否则保留明确缺失阶段。自有空间段须有航天器、实际发射分配及退役计划，含有证据推进/处置投入。不得重复计入供应商及自有空间负荷，也不得虚构轨道电网电力。 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `boundary_atomic` | 实际遗漏交换 | 每个实际遗漏项须有具体原子卡片：每种电缆/结构/终端/SIM、施工或支撑设备、独立燃料、制冷剂、水、废物、废水或基本排放。适用时分别添加各项退役平板/便携式电脑/调制解调器/天线/空间系统处置流，不得合并为一个流。已有路线卡片按实际技术有条件适用。缺失或未测相关交换保留为缺口，不计为零或not_applicable。 | `itu-l1410-2024` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `terrestrial_access` | 地面移动无线接入 | conditional | 提供地面移动路线 | 前景活动及关联上游供应 | 每参考流 |
| `satellite_access` | 移动卫星接入路线 | conditional | 实际提供移动位置卫星数据业务；排除固定位置按量付费卫星数据 | 前景活动及关联上游供应 | 每参考流 |
| `packet_core` | 分组核心网及数据交付 | required | 全部选定路线 | 前景活动及关联上游供应 | 每参考流 |
| `user_terminal` | 移动用户设备 | required | 所选业务实际使用的终端类型 | 前景活动及关联上游供应 | 每参考流 |
| `provider_support` | 供应商支撑及参考业务 | required | 可归属的数据业务开通、计费、工程及支撑 | 前景活动及关联上游供应 | 每参考流 |
| `maintenance_retirement` | 维护、备用公用工程及退役 | required | 实际相关运行及退役 | 前景活动及关联上游供应 | 每参考流 |
| `utility_cooling` | 站点及数据中心冷却公用工程 | conditional | 实际网络/网关/数据中心冷却使用水和/或R134a；各化学体系/路线分别适用 | 具有明确完整系统库存平衡的前景公用工程 | 每参考流 |

### 过程：地面移动无线接入 (`terrestrial_access`)

#### 输入

##### 产品流

###### 地面移动站点电力 (`radio_electricity`)

计量全部无线模式、回传及站点制冷/供电损耗，附加能耗不重复；calc_energy。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_radio_electricity)
  - 上限：max(H_radio_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 radio_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 移动无线基站 (`radio_base_station`)

在役基带/射频配置及寿命，含实际技术频段；calc_assets。

- 选定流：移动无线基站
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 移动基站天线 (`radio_antenna`)

实际在役天线数量；排除所选基站制造数据集已含天线；calc_assets。

- 选定流：移动基站天线
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 通信塔用结构钢 (`tower_steel`)

核实塔用钢质量及使用寿命；仅铁塔路线适用，不用于楼顶安装；calc_assets。

- 选定流：通信塔用结构钢
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 通信基础用混凝土 (`foundation_concrete`)

实际基础混凝土质量；仅土建路线适用，另行记录施工过程；calc_assets。

- 选定流：通信基础用混凝土
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 光纤回传电缆 (`backhaul_fibre`)

实际在役光纤回传长度；仅光纤回传适用；calc_assets。

- 选定流：光纤回传电缆
- 流属性/单位：长度 / m
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 微波回传收发机 (`microwave_radio`)

在役微波收发机及所声明配置；仅微波回传适用；calc_assets。

- 选定流：微波回传收发机
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 固定式铅酸备用蓄电池 (`backup_battery`)

在役电池净质量及有证据寿命；仅铅酸化学体系，其他体系须另列卡片；calc_assets。

- 选定流：固定式铅酸备用蓄电池
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 受访网络移动分组数据接入服务 (`visited_data_access`)

实际漫游或采购无线接入流量，附计数层及供应商范围；仅采购网段，替换重叠自有站点投入；calc_supplier。

- 选定流：受访网络移动分组数据接入服务
- 流属性/单位：数据量 / GB
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 受访网络移动分组数据接入预留业务 (`visited_access_reservation`)

购买可用/预留业务时有条件适用，含零有效载荷期间。指定供应商网段、端点、预留带宽/容量、可用性及原生小时基准。可表示完整业务时长投入或明确互斥的基线组成，不得与完整GB业务或相同展开自有资源重叠。采用 calc_supplier_reservation。

- 选定流：受访网络移动分组数据接入预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier_reservation`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：移动卫星接入路线 (`satellite_access`)

#### 输入

##### 产品流

###### 移动卫星分组数据承载服务 (`satellite_capacity`)

仅采购移动卫星网段；供应商数据须覆盖航天器制造、发射、运行及退役或披露缺口；不得与重叠自有空间段投入并计；calc_supplier。

- 选定流：移动卫星分组数据承载服务
- 流属性/单位：数据量 / GB
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 卫星网关电力 (`gateway_electricity`)

仅边界内运营地面网关电量；不得向轨道虚构电网电力；calc_energy。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_gateway_electricity)
  - 上限：max(H_gateway_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 gateway_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 移动卫星地面网关终端 (`satellite_gateway`)

自有网关数量及实际运行寿命；若供应商承载范围已包含则排除；calc_assets。

- 选定流：移动卫星地面网关终端
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 移动通信航天器 (`spacecraft`)

仅自有空间段；航天器特定生产清单含太阳能供电及载荷、有证据有效寿命及份额；calc_assets。

- 选定流：移动通信航天器
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_spacecraft)
  - 上限：max(H_spacecraft)
  - 单位：item
  - 基准：每参考流，按 qa_matched_records 独立核对 spacecraft
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 轨道载荷交付服务 (`orbital_delivery`)

仅自有航天器发射；追溯实际载荷质量、轨道及共乘发射物理分配，并按服务寿命摊分；不重复计入采购承载已含发射；calc_launch。

- 选定流：轨道载荷交付服务
- 流属性/单位：交付载荷质量 / kg
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_launch`
- 来源：`itu-l1410-2024`

###### 航天器处置机动服务 (`space_retirement`)

仅自有航天器实际发生此处置活动或按有证据退役计划建模时适用；追溯推进及处置边界，不默认零或轨道碎片收益；calc_launch。

- 选定流：航天器处置机动服务
- 流属性/单位：数量 / event
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_launch`
- 来源：`itu-l1410-2024`

###### 移动卫星分组数据承载预留业务 (`satellite_capacity_reservation`)

购买可用/预留业务时有条件适用，含零有效载荷期间。指定供应商网段、端点、预留带宽/容量、可用性及原生小时基准。可表示完整业务时长投入或明确互斥的基线组成，不得与完整GB业务或相同展开自有资源重叠。采用 calc_supplier_reservation。

- 选定流：移动卫星分组数据承载预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier_reservation`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：分组核心网及数据交付 (`packet_core`)

#### 输入

##### 产品流

###### 移动分组核心网电力 (`core_electricity`)

对核心、传输及可归属网络数据中心附加能耗计量一次；calc_energy。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_core_electricity)
  - 上限：max(H_core_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 core_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### IP分组路由器 (`core_router`)

实际路由设备及端口配置；calc_assets。

- 选定流：IP分组路由器
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 移动分组网关服务器 (`packet_gateway_server`)

实际分组网关、移动性/会话及认证配置；如另有物理服务器则单列；calc_assets。

- 选定流：移动分组网关服务器
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### IP转接数据传输服务 (`upstream_transit`)

通过指定接口实际采购的上游转接，排除重复接入/漫游网段；仅供应网络传输，不含内容制作；calc_supplier。

- 选定流：IP转接数据传输服务
- 流属性/单位：数据量 / GB
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### IP转接带宽预留业务 (`transit_capacity_reservation`)

购买可用/预留业务时有条件适用，含零有效载荷期间。指定供应商网段、端点、预留带宽/容量、可用性及原生小时基准。可表示完整业务时长投入或明确互斥的基线组成，不得与完整GB业务或相同展开自有资源重叠。采用 calc_supplier_reservation。

- 选定流：IP转接带宽预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier_reservation`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：移动用户设备 (`user_terminal`)

#### 输入

##### 产品流

###### 移动终端充电电力 (`terminal_electricity`)

测量充电器输入，涵盖活跃、空闲、睡眠及充电损耗；仅分配移动数据份额并分离无线局域网/语音/短信/离线使用；calc_energy。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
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

###### 智能手机终端 (`smartphone`)

仅智能手机路线；生命周期份额关联实测业务使用，不对每个订阅计入整部手机；calc_assets。

- 选定流：智能手机终端
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 平板电脑 (`tablet`)

仅平板路线；实测移动数据使用份额并分离其他网络；calc_assets。

- 选定流：平板电脑
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 便携式电脑 (`laptop`)

仅便携式电脑路线；同时纳入主机设备及外置上网卡份额，但避免重复制造清单已含调制解调器；calc_assets。

- 选定流：便携式电脑
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### USB移动数据调制解调器 (`usb_modem`)

仅专用USB上网卡/外置调制解调器路线；声明配套主机及电源；calc_assets。

- 选定流：USB移动数据调制解调器
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_usb_modem)
  - 上限：max(H_usb_modem)
  - 单位：item
  - 基准：每参考流，按 qa_matched_records 独立核对 usb_modem
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 移动卫星数据终端 (`satellite_terminal`)

仅卫星移动端点；明确天线/电源配置及实际移动业务；calc_assets。

- 选定流：移动卫星数据终端
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_satellite_terminal)
  - 上限：max(H_satellite_terminal)
  - 单位：item
  - 基准：每参考流，按 qa_matched_records 独立核对 satellite_terminal
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：供应商支撑及参考业务 (`provider_support`)

#### 输入

##### 产品流

###### 数据业务支撑电力 (`support_electricity`)

计量可归属计费、客户支撑及工程用电；实质相关时包含软件开发/支撑分配，不含内容制作；calc_energy。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_support_electricity)
  - 上限：max(H_support_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 support_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 电信支撑应用服务器 (`support_server`)

实际支撑服务器数量及生产范围；排除已在核心网计入的服务器；calc_assets。

- 选定流：电信支撑应用服务器
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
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

###### 移动数据网络接入业务，文本业务除外 (`mobile_data_service`)

一个订阅可用年，附所声明实际交付双向有效载荷、技术/覆盖及质量画像；不是购买的GB额度。

- 选定流：移动数据网络接入业务，文本业务除外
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

### 过程：维护、备用公用工程及退役 (`maintenance_retirement`)

#### 输入

##### 产品流

###### 轻型商用车辆运输服务 (`maintenance_transport`)

实际安装/维修/回收车辆里程及路线分配；没有载荷测量不换算吨公里；calc_maintenance。

- 选定流：轻型商用车辆运输服务
- 流属性/单位：车辆里程 / vehicle-km
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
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
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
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

###### 废弃移动无线基站 (`waste_radio`)

实测退役基站质量，采用实际或年化匹配群组基准并声明处理目的地；calc_maintenance。

- 选定流：废弃移动无线基站
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_maintenance`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_radio)
  - 上限：max(H_waste_radio)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_radio
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃智能手机终端 (`waste_smartphone`)

实测或有证据群组退役质量及业务份额，仅智能手机路线；其他终端废物须另列原子卡片；calc_maintenance。

- 选定流：废弃智能手机终端
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_maintenance`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_smartphone)
  - 上限：max(H_waste_smartphone)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_smartphone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废铅酸蓄电池 (`waste_battery`)

称量退役铅酸电池并记录实际处理；匹配所选资本寿命方法且不重复计算退役；calc_maintenance。

- 选定流：废铅酸蓄电池
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_maintenance`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_battery)
  - 上限：max(H_waste_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃平板电脑 (`waste_tablet`)

该终端路线及实际/有证据匹配群组退役时有条件适用。称量退役设备净质量，或将有凭据退役数量乘以实测型号/配置特定净单重，不设固定默认质量。匹配终端数据业务份额及实际处理。采用 calc_terminal_retirement。

- 选定流：废弃平板电脑
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_maintenance`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_tablet)
  - 上限：max(H_waste_tablet)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_tablet
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃便携式电脑 (`waste_laptop`)

该终端路线及实际/有证据匹配群组退役时有条件适用。称量退役设备净质量，或将有凭据退役数量乘以实测型号/配置特定净单重，不设固定默认质量。匹配终端数据业务份额及实际处理。采用 calc_terminal_retirement。

- 选定流：废弃便携式电脑
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_maintenance`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_laptop)
  - 上限：max(H_waste_laptop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_laptop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃USB移动数据调制解调器 (`waste_usb_modem`)

该终端路线及实际/有证据匹配群组退役时有条件适用。称量退役设备净质量，或将有凭据退役数量乘以实测型号/配置特定净单重，不设固定默认质量。匹配终端数据业务份额及实际处理。采用 calc_terminal_retirement。

- 选定流：废弃USB移动数据调制解调器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_maintenance`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_usb_modem)
  - 上限：max(H_waste_usb_modem)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_usb_modem
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃移动卫星数据终端 (`waste_satellite_terminal`)

该终端路线及实际/有证据匹配群组退役时有条件适用。称量退役设备净质量，或将有凭据退役数量乘以实测型号/配置特定净单重，不设固定默认质量。匹配终端数据业务份额及实际处理。采用 calc_terminal_retirement。

- 选定流：废弃移动卫星数据终端
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_maintenance`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_satellite_terminal)
  - 上限：max(H_waste_satellite_terminal)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_satellite_terminal
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 化石二氧化碳，排入空气 (`fossil_co2`)

实测发电机烟气化石二氧化碳或用有凭据含碳量及氧化率进行燃料碳质量平衡；其他污染物及制冷剂释放为独立交换；calc_carbon。

- 选定流：化石二氧化碳，排入空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_maintenance`
- 来源：
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_fossil_co2)
  - 上限：max(H_fossil_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 fossil_co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：站点及数据中心冷却公用工程 (`utility_cooling`)

#### 输入

##### 产品流

###### 冷却系统补充水 (`cooling_makeup_water`)

仅网络站点/网关/数据中心实际采用水冷却时适用。在声明完整冷却系统边界计量补水；不以电力作为水量代理。采用 calc_cooling。

- 选定流：冷却系统补充水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_makeup_water)
  - 上限：max(H_cooling_makeup_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_makeup_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 1,1,1,2-四氟乙烷（R134a）制冷剂 (`r134a_makeup`)

仅实际含R134a的设备适用。记录单独采购的外部新制冷剂接收/充注并核对库存；预充设备带入须纳入物料平衡，但不得重复设备投入已含的制冷剂制造。其他化学品/混合剂须有独立卡片，不得替代。同一边界内回收后回用的制冷剂不是另一采购投入。采用 calc_cooling。

- 选定流：1,1,1,2-四氟乙烷（R134a）制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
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

##### 废物流

###### 冷却系统排污水 (`cooling_blowdown`)

仅用水冷却：计量跨边界送至已识别外部废水处理供应商的排污/排水。本废物流卡不表示直接环境排放。实际直接排放时须另列基本流水量及各污染物卡，明确实际受纳环境介质/水体，不得将直接排放填入本废物行。采用 calc_cooling。

- 选定流：送外部废水处理的冷却系统排污水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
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

###### 送外部回收或处理的废R134a制冷剂 (`r134a_recovered_out`)

仅R134a路线：称量实际跨越完整系统边界外送至指定接收方的回收制冷剂。设备/钢瓶内保留的内部回收量属于边界内库存，不作为外部回收再次扣除。采用 calc_cooling。

- 选定流：送外部回收或处理的废R134a制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`epa-refrigerant-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_recovered_out)
  - 上限：max(H_r134a_recovered_out)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_recovered_out
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 水蒸气，排入空气 (`cooling_evaporation`)

仅蒸发冷却：经排污、飘水/其他液态损失及储量变化核对后的实测或平衡蒸发量。缺失损失项不得默认为蒸发。采用 calc_cooling。

- 选定流：水蒸气，排入空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_evaporation)
  - 上限：max(H_cooling_evaporation)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_evaporation
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 1,1,1,2-四氟乙烷（R134a），排入空气 (`r134a_leak`)

仅R134a路线：按完整设备加储存库存边界及全部外部转移推导实际损失，不仅依据年度采购或名义充注量。负数/未核对残差保留待审。采用 calc_cooling。

- 选定流：1,1,1,2-四氟乙烷（R134a），排入空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用于本行的规则，得到每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`epa-refrigerant-2020`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocation_direct` | 全部共享资源 | 首先使用专用计量/活动。对每个共享资源，在全部产品、用户及预留/闲置容量间定义互斥的物理分配份额并核对总量。业务份额仅应用一次，然后除以D；嵌套的节点/供应商/终端份额必须证明无重叠且不重复。不默认采用资费/收入、购买额度或通用GB因子作为物理分配键。 | `itu-l1410-2024` |
| `allocation_radio` | 无线/核心及待机 | 数据支持时分离实测负载无关/站点待用能耗与负载相关能耗。按有证据时长/预留/可用容量分配基线，按实测流量/负载关系分配可变能耗。涵盖睡眠/关闭模式、小区负载、拥塞、覆盖及时空差异；分组传输流量可将包头/重传作为工作负载，但不得据此增加已交付有效载荷。零数据已开通订阅仍承担有证据的基线/闲置份额。 | `itu-l1410-2024` |
| `allocation_terminal` | 设备、支撑及资本 | 终端按实测业务活跃使用时长分配；仅时长具有误导性时，须有理由的替代法及敏感性分析，并区分其他网络/离线工作。客户设备可采用使用时长、流量或预留带宽。业务平台/支撑可采用订阅/用户或可归属交易次数。按每项资产有证据日历有效寿命及含关机/闲置期间的在役日历时长年化；不对每个订阅分配完整设备，不对每GB重复计入新生产。 | `itu-l1410-2024` |
| `allocation_retirement` | 发射及退役 | 生产、发射及寿命终结采用单一声明寿命/群组法；自有时记录共乘发射载荷/任务分配。供应商生命周期覆盖替换对应展开投入。同一存量不同时计入实际及年化退役，不自动赋予回收、离轨或避免内容生产收益。披露缺失阶段并对实质替代分配键作检验。 | `itu-l1410-2024` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_service` | provider_support | 年度可用性及有效载荷 | 开通、流量及质量计数 | 订阅标识；有效日；中断；地面/卫星/漫游；上/下行字节；接口/协议层；包头；重复/重试/丢弃字节；质量 | 核对去标识订阅/开通日志与经验证网络/用户计数及抽样质量测试；区分交付有效载荷、计费量及内部工作负载 | Item(s); byte; GB; ms | 分时/日计数、月核对 | 完整观测年度；披露抽样缺口及代表期间 | 全部声明路线、自有/供应商站点及匹配订阅/设备群体 | 每参考流 | 原始记录、计数器定义、校准、供应商边界及核对/缺口台账 |
| `cp_energy` | terrestrial_access; satellite_access; packet_core; user_terminal; provider_support | 按模式/资源计电力 | 电表计量及设备记录 | 电表标识；站点/设备；电量；模式小时；负载/流量；睡眠计划；充电/附加边界；份额 | 采用校准分时总/分电表、无重叠电表层级及代表性设备功率记录；保留抽样权重及不确定性 | kWh; h | 分时读数及时节/使用抽样 | 完整观测年度；披露抽样缺口及代表期间 | 全部声明路线、自有/供应商站点及匹配订阅/设备群体 | 每参考流 | 原始记录、计数器定义、校准、供应商边界及核对/缺口台账 |
| `cp_assets` | terrestrial_access; satellite_access; packet_core; user_terminal; provider_support | 设备及土建/材料存量 | 资产台账及供应商清单 | 资产标识/型号；数量/净质量/长度；投用/退役；有效寿命；配置；制造范围；含关机闲置的在役日历日期/时长；份额 | 核对在役工程存量、设备使用调查及供应商特定生命周期资料；核实物理数量及寿命证据，不作费用转质量假设 | item; kg; m; year | 年度存量及安装/退役事件 | 完整观测年度；披露抽样缺口及代表期间 | 全部声明路线、自有/供应商站点及匹配订阅/设备群体 | 每参考流 | 原始记录、计数器定义、校准、供应商边界及核对/缺口台账 |
| `cp_suppliers` | terrestrial_access; satellite_access; packet_core | 漫游/转接/卫星供应 | 结算及供应商活动记录 | 供应商；确切网段；字节协议层/接口；分方向流量；业务份额；生命周期阶段；所含设备/能耗 | 核对互联/漫游结算及供应商原始清单；使用有证据开销衔接不同计数协议层，保留排除项并对每网段仅映射一次 | byte; GB | 月度及年度结算 | 完整观测年度；披露抽样缺口及代表期间 | 全部声明路线、自有/供应商站点及匹配订阅/设备群体 | 每参考流 | 原始记录、计数器定义、校准、供应商边界及核对/缺口台账 |
| `cp_launch` | satellite_access | 自有发射及处置 | 任务及退役计划证据 | 航天器/任务标识；交付载荷质量；轨道；共乘质量/任务基准；发射/处置范围；日历有效寿命；在役日历时长；份额 | 采用实际发射及任务清单和有证据退役/推进计划；保留供应商阶段覆盖、不确定性及物理分配依据 | kg; event; year | 逐任务及计划更新 | 完整观测年度；披露抽样缺口及代表期间 | 全部声明路线、自有/供应商站点及匹配订阅/设备群体 | 每参考流 | 原始记录、计数器定义、校准、供应商边界及核对/缺口台账 |
| `cp_maintenance` | maintenance_retirement | 运输、燃料、退役及排放 | 工单、库存平衡及废物记录 | 工单/路线；车辆里程；柴油库存/收入/转出；废物种类/型号/配置/数量；排除包装的实测净单重或批量净质量；处理；化石碳；氧化率；烟气质量；份额 分批燃料碳源与碳含量、各来源氧化及捕集量、净排放测量边界、净排放中化石份额及依据。 各燃料批次期初期末、外部收发、燃烧设备进料表、燃前泄漏和报废的实测质量及去向、已记供应负担。 | 核对里程表/工单、发电机计量及燃料库存、校准称重或可追溯型号匹配净称重记录和签字废物联单；匹配寿命/群组基准 按来源核对各股净排放与同边界总量。  逐批核对进料和燃前损失，分别归属责任服务后再归一化。 | vehicle-km; kg | 逐事件并年度核对 | 完整观测年度；披露抽样缺口及代表期间 | 全部声明路线、自有/供应商站点及匹配订阅/设备群体 | 每参考流 | 原始记录、计数器定义、校准、供应商边界及核对/缺口台账 |
| `cp_supplier_reservation` | terrestrial_access; satellite_access; packet_core | 采购预留/可用接入 | 合同、预留及供应商清单 | 供应商；网段/端点；预留实例；UTC起止；带宽/容量及单位；小时；业务份额；完整/基线/变量范围；所含存量/能耗 | 核对实际预留日历及供应商原生时长单位，含零使用时段。记录组成拆分；仅账单不能证明环境范围。 | h | 逐预留、月度/年度核对 | 完整观测年度 | 全部采购预留网段 | 每参考流 | 预留日志、容量限定、上游范围及无重叠核对 |
| `cp_cooling` | utility_cooling | 水及R134a物料平衡 | 校准计量、充注/维护及库存记录 | 系统/站点标识；按化学品记录设备和钢瓶期初/末库存；水入口/排污/飘水/其他转移；蒸发；原表计单位/体积；实测水温；有证据的千克/立方米密度；换算后水质量千克；外部制冷剂收入/预充设备带入；外送回收/设备带出；内部回收；退货；业务份额 | 定义完整设备及内含储存边界；称量/记录全部外部物料转移和库存变化。平衡前将所有水入口、储量变化、蒸发、飘水及液态出口统一为千克。表计立方米读数须依据有证据水温/组成及有限严格正的千克/立方米密度换算一次；保留原读数及密度证据，不假定固定密度。核对边界内回收/再充注，不视为外部流出。保留未解决平衡、测量不确定性及实际废水/回收去向。 | kg | 逐维护/转移及月度/年度库存平衡 | 完整观测年度及匹配期初/末库存 | 全部适用冷却系统及相关钢瓶储存 | 每参考流 | 仪表校准、称重单、化学品身份、维护日志及物料平衡核对 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_service` | mobile_data_service | D = Σ有效开通订阅日 / 实际年度天数。年度业务输出归一化为1 serviceyear；同时报告按D归一化的实际有效上/下行GB、闲置日及质量。 | cp_service | 参考输出及流量/可用性画像 | `itu-l1410-2024` |
| `calc_payload` | 业务流量元数据 | 交付GB = (成功上行有效载荷字节 + 成功下行有效载荷字节) / 10^9，接口/协议层相同且每个载荷只计一次。内部包头/重试/信令字节总量分别保留。不将核心与接入副本或归属/受访视图中的相同载荷相加。漫游及窄带/受管理/卫星类别须明确核对；ITU互联网流量指标是更窄统计子集，不能替代本PCR类别。 | cp_service; cp_suppliers | 十进制GB及计数衔接 | `itu-admin-handbook-2020` |
| `calc_energy` | radio_electricity; gateway_electricity; core_electricity; terminal_electricity; support_electricity | 每参考流能耗 = Σ(资源分时电量 × 可归属业务份额) / D。模式抽样时，先按观测模式小时及有证据群体积分实测输入功率，再应用一次业务份额。按各自有凭据键计入基线及工作负载相关部分，归一化后不再二次分配。 | cp_energy; cp_service | 每参考流千瓦时 | `itu-l1410-2024` |
| `calc_assets` | radio_base_station; radio_antenna; tower_steel; foundation_concrete; backhaul_fibre; microwave_radio; backup_battery; satellite_gateway; spacecraft; core_router; packet_gateway_server; smartphone; tablet; laptop; usb_modem; satellite_terminal; support_server | 每参考流资产投入 = Σ(在役物理数量 × 在役日历时长 / 有证据日历有效寿命 × 可归属业务份额) / D。日历时长涵盖资产在役至有凭据退役之前的关机、睡眠及闲置期间，不是开机小时。分子及寿命采用相同日历单位。活跃使用时长仅为独立分配键。区分设备/材料净存量、包装及供应商完整总成，不重复完整总成及其组成。 | cp_assets; cp_service | 每参考流物理资产数量 | `itu-l1410-2024` |
| `calc_supplier` | visited_data_access; satellite_capacity; upstream_transit | 每参考流供应商投入 = 实际供应商交付GB × 可归属份额 / D。此GB卡片仅适用于实际以GB计量的供应商数据集；带宽时长/容量时长合同须另列具体原子业务卡片、原生单位及有证据分配，不得虚构GB转换。供应商单位为网络流量而非零售有效载荷时，采用有证据协议层/开销衔接；不得假设相等或在重叠网段重复使用同一流量。 | cp_suppliers; cp_service | 每参考流GB供应商业务 | `itu-l1410-2024` |
| `calc_launch` | orbital_delivery; space_retirement | 每参考流年化发射/处置投入 = 实际或有证据计划的物理业务数量 × 在役日历时长 / 航天器日历有效寿命 × 可归属业务份额 / D。在役日历时长包含待机/闲置，与航天器有效寿命采用相同日历单位；活跃使用是独立份额，不是摊销计时基准。发射数据集须保留实际载荷/任务分配及轨道；退役计划属于建模情景，必须在所制作数据集中标明。 | cp_launch; cp_service | 每参考流千克轨道交付或处置事件 | `itu-l1410-2024` |
| `calc_maintenance` | maintenance_transport; backup_diesel; waste_radio; waste_smartphone; waste_battery | 每个独立物理交换的每参考流数量 = Σ(实际匹配年度数量 × 可归属份额) / D。燃料消耗 = 期初库存 + 收入 - 期末库存 - 有凭据转出减燃前泄漏和报废量。废物总量须采用所选寿命/群组法，不重复退役收益/负荷。 各项按同一批次和质量基准互斥记录。燃烧因子仅适用于实际进入燃烧设备的燃料，按仪表核对。供应量含进料及燃前损失，已记供应负担不再计入。按实际去向另记泄漏或废物。实测排放与因子法择一。  对 backup_diesel，将归属后的进料与归属后的燃前损失相加，再除以 D 一次。燃烧基数排除燃前损失。 | cp_maintenance; cp_service | 每参考流物理交换 | `itu-l1410-2024` |
| `calc_carbon` | fossil_co2 | 每参考流化石二氧化碳 = 柴油进料千克 × 有凭据化石碳质量分数 × 有凭据氧化率 × 44/12 × 可归属份额 / D，或实测可归属净化石二氧化碳 / D。44/12是本PCR按二氧化碳/碳名义摩尔质量进行的化学计量碳质量平衡推导，不是ITU燃料排放因子。含碳量或氧化率缺失属于缺口，不采用默认值。 化石 CO2 行仅接收化石源净排放。按来源核算实际氧化为 CO2 的化石碳，折算后仅扣一次同源捕集量。实测量或因子已限定化石净排放时直接采用。对混合净烟气，以净 CO2 总质量乘有证据的净排放化石份额（0 至 1），生物源另列。不得直接套用燃料混配比、再次扣除捕集或重复分配。 | cp_maintenance; cp_service | 每参考流千克化石二氧化碳 |  |
| `calc_per_gb` | 可选派生平均值 | 仅当交付有效载荷GB有限且严格为正时：每GB平均交换 = 年度可归属总交换 / 年度交付有效载荷GB，群体、期间、接口/协议层及质量画像相同。这是含分配基线的平均值，不是通用或边际千瓦时/GB因子。零流量业务保留年度清单，不产生每GB结果。 | cp_service; cp_energy; cp_assets; cp_suppliers | 单独标注的每GB平均值 | `itu-l1410-2024` |
| `calc_supplier_reservation` | visited_access_reservation; satellite_capacity_reservation; transit_capacity_reservation | 每参考流预留投入 = Σ(实际预留实例小时 × 可归属份额) / D，保留所指定带宽/容量、端点及可用性。采用一个完整时长业务数据集，或明确互斥的基线小时及变量GB组成；同一负荷不得并计完整GB清单和时长清单。零有效载荷预留期间保留小时投入及有证据基线。原生容量时长单位须有独立卡片及物理转换证据。 | cp_supplier_reservation; cp_service | 每参考流指定预留业务小时 | `itu-l1410-2024` |
| `calc_cooling` | cooling_makeup_water; cooling_blowdown; cooling_evaporation; r134a_makeup; r134a_recovered_out; r134a_leak | 各外部冷却交换的每参考流数量 = 实测/核对年度交换 × 一次可归属份额 / D。全部水守恒项均为千克质量。原读数为立方米时，水质量千克 = 实测体积立方米 × 所记录水温/组成下有证据的密度千克/立方米；密度必须有限且严格为正，只换算一次。水蒸发 = 外部补充/入口 - 送废水处理的外部排污 - 实测飘水/其他液态流出(含另行表示的直接环境排放) - 水净库存增加。直接排放须有独立基本流水量及各污染物卡，明确实际受纳介质/水体，不属于排污废物流卡。R134a损失 = 期初设备加储存总库存 + 全部外部收入(含预充设备带入) - 期末总库存 - 全部有凭据外部回收/退货/其他带出(含出口设备内制冷剂)。内部回收/再充注在边界内相抵，不再次扣除。不把采购等同泄漏，不将负数/未闭合残差截为零。分离物料身份并记录实际下游废水/制冷剂处理。这些是本PCR明确前景守恒平衡；EPA仅支持制冷剂记录/库存原则，不提供此处自拟冷却水方程。不使用默认泄漏/蒸发因子。 | cp_cooling; cp_service | 每参考流各独立冷却交换千克 | `epa-refrigerant-2020`; `itu-l1410-2024` |
| `calc_terminal_retirement` | waste_tablet; waste_laptop; waste_usb_modem; waste_satellite_terminal | 对每种终端型号/配置：退役质量 = 校准实测批量净质量，或有凭据退役数量 × 实测/可追溯型号匹配净单重。排除包装，避免重复计入已含于称重总成的独立调制解调器/电池。应用匹配退役群组和一次数据业务份额，然后除以D。不虚构固定设备质量，不采用不匹配制造商质量，不在缺证据时进行件转千克。 | cp_maintenance; cp_service | 每参考流退役终端千克 | `itu-l1410-2024` |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | 证据 |
| --- | --- | --- | --- |
| `quality_coverage` | 全部记录 | 覆盖完整声明年度、季节负载/质量、实际路线及全部实质供应商网段。区分原始测量、代表抽样及建模估算，附不确定性及排除群体/阶段。区分数据缺失与已证明不存在。 | `itu-l1410-2024` |
| `quality_counter` | 流量及业务分母 | 保留计数定义及匹配订阅、接口、时段。不能仅凭IP字节计数宣称已测加密应用有效载荷。有效载荷层不一致、重试处理不明或供应商重叠，须在有证据前保持未解决。 | `itu-admin-handbook-2020` |
| `quality_identity` | 全部引用 | 仅在直读身份/类型/属性/单位及本地响应完整性验证后使用UUID。类别兼容参考业务及全部未验证交换须有明确未解决记录。科学审核及实际研究资格独立开展。 | 官方直读证据及原始活动记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_function` | mobile_data_service | 要求全部参考限定信息、一个1 serviceyear输出及正且有限的D。实际年度天数、各项有效寿命、观测时长转换及分配权重总和除数必须有限且严格为正；缺失、零/非正或非有限除数须失败或明确待审。不得默默代入默认值或报告通过。保留零流量可用年，不除以零。 | `itu-l1410-2024` |
| `validate_accounting` | 流量及共享清单 | 要求原始物理数量有限非负、份额有限且在[0,1]内，并在声明分配范围下对每个资源总和为一。含碳/氧化比例须有证据且在[0,1]内。拒绝重复上/下行计数、重传虚增有效载荷、计费额度替代、重复业务份额/归一、重复终端/漫游/供应商存量，以及不兼容协议层或十进制/二进制单位。缺失或非有限值不能通过。 有证据零使用承诺须保留供应商预留小时；完整业务与基线/变量供应商投入必须互斥或明确无重叠。要求水及化学品库存平衡、外部转移及匹配终端净质量；缺失/负数/未闭合残差或未经验证件转千克须失败或保留待审。 | `itu-l1410-2024`; `itu-admin-handbook-2020` |
| `validate_scope` | 完成数据包 | 核实移动位置及类别、数据与独立销售语音/SMS/MMS/内容的界线、全部必需生命周期/供应商边界及实际路线卡片。所选业务必须由至少一条有证据的地面或实际移动卫星接入路线交付。每GB平均值要求交付有效载荷有限正且年度基准相同。未解决参考身份、缺失实质阶段或未审分类/分配保持明确。机械检查不代表科学审批、完整TIDAS模式有效性或比较等价性。 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| verify_fossil_origin | fossil_co2 | 本 PCR 自定校验规则。缺少化石来源证据时将化石 CO2 数量标为未解决，不得把未分源总量全部记为化石排放。 |  |
| verify_fuel_draw | backup_diesel | 本 PCR 自定校验规则。不得将库存差额直接当作燃烧量。核对燃料供应、设备进料和燃前损失，差额未解释时保留缺口。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 归因型移动数据网络接入供应清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 路线、观测年、质量及有效载荷画像匹配的移动数据接入；限定的数据传输网段组合 |
| excluded_use | 通用/边际每GB能耗；语音/SMS/MMS业务替代；固定卫星类别替代；内容制作影响；不同质量/负载/覆盖比较 |
| required_metadata | 全部参考限定信息、分母D、十进制GB及有效载荷层、供应商/设备存量边界、分配/寿命证据及来源年度/地域 |
| required_quality_disclosure | 实测/抽样/建模份额、闲置/基线处理、无线模式/负载覆盖、供应商/空间生命周期缺口、不确定性及未解决身份 |
| update_trigger | 新观测年、无线/核心迁移、重大流量/覆盖/睡眠模式或设备组合变化、漫游/空间供应商边界变化 |

## 11. 数据源

| 来源标识 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| `unsd-cpc3-2025` | official_guidance | UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp.437–438. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 移动数据类别、适用移动设备及明确排除项；不是环境因子来源 |
| `itu-l1410-2024` | standard | ITU-T L.1410 (11/2024), §§7.2.2.4, 7.2.3.4–7.2.3.5, 7.3.2.2–7.3.2.3, 7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 年度业务、ICT生命周期及技术/使用分配；PCR协议将方法操作化，不提供运营商特定数值默认值 |
| `itu-admin-handbook-2020` | official_guidance | ITU Handbook for the collection of administrative data on telecommunications/ICT, 2020 edition R1, indicators 5.18–5.19, PDF pp.143–144, printed pp.127–128. https://www.itu.int/dms_pub/itu-d/opb/ind/D-IND-ITC_IND_HBK-2020-R1-PDF-E.pdf | 用户接入点上/下行流量及漫游区分。其移动宽带开放互联网统计范围比CPC84133窄；不是LCA能耗因子、完整有效载荷层定义，亦不能据其排除全部受管理/窄带/卫星数据 |
| `epa-refrigerant-2020` | official_guidance | U.S. EPA, Greenhouse Gas Inventory Guidance: Direct Fugitive Emissions from Refrigeration, Air Conditioning, Fire Suppression, and Industrial Gases, December 2020, §§2.3 and 3.3. https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | 制冷剂库存、采购、设备充注及外部回收核算。PCR采用明确完整边界物理库存平衡；不采用筛查泄漏率或全球变暖潜势表。 |
