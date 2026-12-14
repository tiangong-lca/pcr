---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.home-programme-distribution-services-discretionary-programming-package
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 家庭节目分发服务：可选附加节目套餐

## 1. 范围与适用性

覆盖家庭订户在基本套餐之外、另付且增加于基本月费的节目分发服务整个UN84633类别：运营商确定组合、订户自行组合及单频道点选均适用。保留UN8463父类模拟或数字、有线、卫星、MDS或其他适用无线地面网络语境，不缩为OTT、数字DVB或一种商业模式。基本最低套餐84632及其初装复接本身、单节目电影事件按次付费84634、节目原作日编排作为最终产品及独立流内容托管功能分开。融合路线以实际供给功能判定，技术标签不自动改变类别（`un-home-discretionary-package-2025`）。

一个参考产出是指定同质有限期附加频道接入的实际完整供给。基本订阅依赖、附加频道选择版本、真实端点地区并发、日历质量权益及全部必需恢复支持都须有真实证据；账单付款预付未来授权、元数据、接收机配置或完整供应资源清单本身都不证已履约有限功能。零观看不等于无接入，也不证明已成功接入；不把订阅可用当成人已观看。不同频道组合月权年权质量不自动等同一件，也不把所有月强改固定天数。

包括附加直接资源及实际依赖的既有基本网络、前端、家庭接收机和内容持有固定资源的守恒份额。无新增硬件不是零负担理由；每附加频道也不能重复整套基本网络。真实故障重试预取缓存闲置预留和无请求内容持有进分子，失败或部分供给不能称成功期间。方程为有记录前景作者方法，不声称来源规定全部公式或通用能耗质量寿命因子；科学及正式翻译审查待独立完成。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.home-programme-distribution-services-discretionary-programming-package |
| classification_refs | CPC3.0 84633 |
| covered_products | 基本包之外单独额外收费的运营商组合、订户组合及单频道可选家庭节目接入服务 |
| excluded_products | 最低基本套餐84632；单节目按次84634；原作日编排最终产品；独立流内容托管；无关家庭用途 |
| representative_product | 指定完整有限同质家庭附加节目接入期间 |
| production_route | 来源原始制作持有→额外选择授权配置→实际共享网络家庭接入→必需恢复支持终局 |
| market_state | 真实完整已供有限期额外节目功能，非仅售未来权利或推已观看 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为真实家庭端点供给基本包之外指定可选附加频道套餐 |
| How much | 1 Item(s) |
| How well | profile_discretionary_period；准确选择频道版本、基本依赖、画面声音可及性、权益、地区端点并发、可用故障验收及实际必需支持闭合 |
| How long or cycle | 真实有限合同起止、本地时区UTC偏移时刻含夏令时及真实月年日历；未到期未知未来权利非完整供给，不固定30天月 |
| reference_flow_link | reference_discretionary_period |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 实际家庭可选附加节目接入期间 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 额外独立费用类别及运营商定义基本套餐依赖；运营商选择、订户选择或单频道可选套餐及准确已选频道集合修订；家庭端点端口并发地区；真实有限起止时区UTC偏移及日历含夏令时真实月年；画面音频可及性质量权益；真实可用性故障恢复必需支持终局；profile_discretionary_period及完整群体或年度吞吐口径；基本附加按次宽带其他未解完整资源共享；历史来源资产接通窗及有限受益者；供应原生单位阶段生命周期EOL；可选真实观看；不确定性 |

缺少必需限定信息使参考流不完整；计数支持不建立未验证的最终服务产品身份。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_reference | reference_discretionary_period；供给阶段及事件计数 | 物品数量 | Item(s) | 一个精确合格期间，不是订户、频道、承诺、观看或可互换月年。固定产出 1；资源归属后仅除匹配 N_K 一次。 |
| energy_measurement | 交流电卡片、热及燃料能量 | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 交流电身份为使用点未特指电压供应方，不是地区电力组合，也不声明低压。能量组 `93a60a57-a3c8-11da-a746-0800200c9a66` 以 MJ 为基准，kWh 乘 3.6 转换。不得将频道、GB 或价格直接转能量。 |
| mass_time_bridge | 资产、电缆、水、制冷剂及运输 | 实测质量及明确原生单位时间桥接；UUID 支持未解决 | kg、s、t-km，附明确转换 | 保留实测 M、kg/m、密度、真实区间、实际时长及全部用途分母。未验证属性及单位组链接保持缺口，不虚构质量或时间至能量因子。 |


## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 真实采购或自有内容及网络家庭服务资产，披露历史及外供阶段 |
| starting_condition_role | foreground_start |
| product_classification_scope | 额外独立费用的运营商订户组合或单频道家庭接入，全部适用模拟数字有线卫星MDS地面路径 |
| recursive_input_rule | 固定上游可选附加套餐或服务身份及已含阶段；在声明供给边界停止递归，已含阶段仅替代一次 |
| upstream_dataset_requirement | 内容、传输、电力、设备及处理须有兼容真实资源服务清单，附地区、日历、质量、阶段、终结及未解决缺口 |
| disclosure | 上游或原生阶段未证实时仅前景；完整履约与资源完整性为独立门槛 |


| rule_id | 规则 | source_ids |
| --- | --- | --- |
| boundary_lifecycle | 纳入真实内容制作或采购及持有、编排和接收、实际使用的编码、条件接收与订户管理、节目交付、家庭接收设备及其待机、前端和传输分发控制、电力冷却支持、初装复接、更新、失败重试、维修、上游制造和初始运输及模型寿命终结。纳入实际运营办公室、客户支持及其他重要提供方活动。真实完整供应商清单仅替代有证阶段一次；否则采集下列原生资源，并为每项实际新增燃料、化学品、材料、设备、废物、排放或支持服务增加单独原子卡。卡片清单不是截断许可。模拟路径采用真实调谐、质量及权益记录，不虚构数字处理；卫星路径披露航天器、发射、容量及地面生命周期；地面及 MDS 路径纳入真实发射机与固定基线。未覆盖的重要阶段保持未解决，不设零（`itu-ict-lifecycle-2024`）。 | un-home-discretionary-package-2025; itu-ict-lifecycle-2024 |
| boundary_dvb_configuration | 兼容 DVB 的数字路径应保留实际业务及频道标识、传送系统与配置修订；SI、BAT、SDT、PMT、CAT 和条件接收观察可支持配置证据。ETSI EN 300 468 V1.19.1 的范围、定义、PSI/SI 概述及 §5.2.2 开头仅支持这一有条件的技术背景。业务群本身不定义UN额外独立收费接入，也不证真实有限期供给。这些数据均不证明真实订户履约、人员观看、能耗或符合完整 ETSI 规范（`etsi-dvb-si-2025`）。 | etsi-dvb-si-2025 |
| boundary_fulfilment | 完整供给期间要求每位成员真实必需权益、质量、恢复及支持闭合。截点日期、记录缺失、账单退款或供应商清单不能把未知或部分履约期间声明为完成。合理建模的设备寿命和终结惯例是独立清单假设，不是未来支持已经履行的证据。可选下游观看按分子分母一致边界纳入实际显示器运行及其生命周期份额；自主后续观看不是证明接入的要求。不得将全户无关观看全部归给可选附加套餐。 | un-home-discretionary-package-2025; itu-ict-lifecycle-2024 |


| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| boundary_profile_discretionary | profile_discretionary_period | 一个Item(s)为基本服务之外另付费用的指定额外频道套餐，在真实同质有限合同日历、全部约定家庭端点并发地区质量权益条件下实际供给且必需恢复支持真实闭合。运营商组合、订户组合、单频道均覆盖。K保留准确频道集合版本与基本依赖、真实日历时长及起止UTC；月年不同范围质量不自动等同。部分失败未来未知或仅付费授权不完成；零观看不消除接入资源。 | un-home-discretionary-package-2025; itu-ict-lifecycle-2024 |
| boundary_shared_base | 基本与附加共享接入 | 每共享父资源池p在同一完整原生日历保留R_p=R_basic,p+sum_k R_discretionary_k,p+R_PPV,p+R_broadband_other,p+R_unresolved,p；以完整因果驱动在基本包、每个不同附加包及其他功能间分一次，含固定预留闲置、家庭接收机待机和零观看无请求期。直接新增工作与共享基线分开；重叠套餐的同频道服务组成在真实受益者间只归属一次，不每频道整网络、不自动按同频道数或价格均分。无新硬件不证既有设备能源内容归属为零。相关份额驱动未知保持未解并阻完整覆盖，不仅对选定附加包暗自重归一。这与calc_pool描述同一守恒分池，仅施一次而非两个顺次分配因子；最终N_K归一仅一次。 | itu-ict-lifecycle-2024 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| content | 节目制作及信号获取 | required | 全部实际频道内容；仅自有或未覆盖阶段采用原生制作资源 | foreground_production | 1 Item(s) |
| connection | 实际附加开通及归属基础接通 | conditional | 归属于供给期间的真实历史事件；不虚构每月重做 | foreground_production | 1 Item(s) |
| delivery | 网络及接入交付 | required | 实际模拟或数字有线、卫星、MDS 或地面供给路径 | foreground_production | 1 Item(s) |
| operations | 自营运行资源 | conditional | 全部自有或供应商未覆盖的支持、前端、网络及家庭设备阶段 | foreground_production | 1 Item(s) |
| capital | 设备、安装存量及物理寿命终结 | conditional | 真实自有或未覆盖资本、维修及寿命终结阶段 | foreground_production | 1 Item(s) |
| viewing | 下游观看扩展 | optional | 仅明确声明的真实观看；不得替代可选附加接入供给边界 | foreground_production | 1 Item(s) |
| supply | 合格家庭接入供给 | required | 全部具有真实履约闭合的参考期间 | foreground_production | 1 Item(s) |


### 过程：节目制作及信号获取 （`content`）

#### 输入

##### 产品流

###### 可选附加套餐频道信号供应 （`channel_feed`）

计算关联：calc_native_supply; calc_content; calc_pool.

采购已识别的频道信号，并保留有证据的原始制作、编排、存储及交付边界。记录实际有限的授权供给及其上游负担份额；许可费用本身不是制作的物理清单。仅替代供应商已覆盖的阶段。

原生数量为真实配置已供或预留的服务h，含闲置故障，不是节目媒体小时；按本卡实际计算关联执行。

- 选定流：可选附加套餐频道信号供应
- 流属性/单位：时间 / h
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`itu-ict-lifecycle-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_channel_feed)
  - 上限：max(H_channel_feed)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 channel_feed
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 电力，交流电 （`production_electricity`）

计算关联：calc_energy; calc_content; calc_pool.

自有或供应商未覆盖的原创制作使用其实际历史制作窗口，含前期、编辑、返工及闲置。先计量原始用电，再分配内容复用；不得将当前家庭供给期间当作历史设备窗口。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 / MJ
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`ebu-production-overview-2014`; `itu-ict-lifecycle-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_electricity)
  - 上限：max(H_production_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 production_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 电视制作摄像机 （`production_camera`）

计算关联：calc_mass_bridge; calc_asset; calc_content; calc_pool.

自有历史制作摄像机的制造、初始运输和模型寿命终结按实际配置质量及历史设备服务份额归属。实际维修另计。摄像机份额与内容复用份额作用于不同对象，各一次。

- 选定流：电视制作摄像机
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`itu-ict-lifecycle-2024`

###### 柴油 （`production_diesel`）

计算关联：calc_content; calc_pool.

仅记录未被覆盖的实际制作发电机或车辆燃油；燃烧物种另拆，不叠加完整交通服务中已含的燃油。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`ebu-production-overview-2014`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_diesel)
  - 上限：max(H_production_diesel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 production_diesel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 乘用车车辆行驶服务 （`production_travel`）

计算关联：calc_native_supply; calc_content; calc_pool.

实际未被覆盖的制作人员或项目交通，声明真实路径、载客率及服务边界；不预设距离。

- 选定流：乘用车车辆行驶服务
- 流属性/单位：车辆行驶距离 / vehicle-km
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`ebu-production-overview-2014`

###### 旅馆住宿服务 （`production_hotel`）

计算关联：calc_native_supply; calc_content; calc_pool.

仅实际未被覆盖的制作住宿，记录供应商边界与真实人夜。

- 选定流：旅馆住宿服务
- 流属性/单位：住宿人夜数 / guest-night
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`ebu-production-overview-2014`

###### 配餐服务 （`production_meal`）

计算关联：calc_native_supply; calc_content; calc_pool.

实际未被覆盖的制作餐饮，记录餐食规格及供应商物理清单；价格不是排放因子。食品携水跨越所评物理边界时，cp_water 单列其真实原生质量桥接及水质量分数，作为载体带水转移；这不是蒸汽，也不新增重复餐食交换。

- 选定流：配餐服务
- 流属性/单位：餐食数量 / meal
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`ebu-production-overview-2014`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_meal)
  - 上限：max(H_production_meal)
  - 单位：meal
  - 基准：每参考流，按 qa_matched_records 独立核对 production_meal
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：实际附加开通及归属基础接通 （`connection`）

#### 输入

##### 产品流

###### 家庭附加套餐开通服务 （`connection_service`）

计算关联：calc_connection; calc_shared_access; calc_mass_bridge; calc_pool.

仅真实外供家庭端口附加套餐开通配置事件；历史基础接通为独立投入卡和共享资源，不在此完整开通事件重复纳入。保留其历史事件资源、失败、上门、必需测试及受益期间结转账；不得在每个后续月重复计入整个事件。

- 选定流：家庭附加套餐开通服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_connection`
- 来源：`un-home-discretionary-package-2025`; `itu-ict-lifecycle-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_connection_service)
  - 上限：max(H_connection_service)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 connection_service
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


###### 家庭基本节目网络接通服务 (`base_connection_share`)

计算关联：calc_connection; calc_shared_access; calc_mass_bridge; calc_pool.

仅支持此附加接入期间的真实历史基础初装复接事件有据有限受益份额；先完整原生事件清单再用calc_connection与calc_shared_access，不假新增安装、不重复整个基本包，真实附加开通另计。这是资源投入，最终基础接通功能仍属84632。

- 选定流：家庭基本节目网络接通服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_connection`
- 来源：`itu-ict-lifecycle-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_base_connection_share)
  - 上限：max(H_base_connection_share)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 base_connection_share
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 同轴电缆 （`coax_install`）

计算关联：calc_connection; calc_shared_access; calc_mass_bridge; calc_pool.

自营接通的实际安装或损耗电缆，按配置特定的 kg/m 与长度测量，拆除电缆另列。同一已安装电缆不得在资本存量中重复。

- 选定流：同轴电缆
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_connection`
- 来源：`itu-ict-lifecycle-2024`

###### 光纤电缆 （`fibre_install`）

计算关联：calc_connection; calc_shared_access; calc_mass_bridge; calc_pool.

仅实际光纤接通路径；用真实电缆质量，声明护套、长度与余料。不假设光纤和同轴两路径同时存在。

- 选定流：光纤电缆
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_connection`
- 来源：`itu-ict-lifecycle-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_fibre_install)
  - 上限：max(H_fibre_install)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 fibre_install
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 轻型商用车行驶服务 （`technician_travel`）

计算关联：calc_connection; calc_shared_access; calc_mass_bridge; calc_pool.

自营安装、复接及失败上门交通，归属真实事件，不重复作为当期维护。

- 选定流：轻型商用车行驶服务
- 流属性/单位：车辆行驶距离 / vehicle-km
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_connection`
- 来源：`itu-ict-lifecycle-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：网络及接入交付 （`delivery`）

#### 输入

##### 产品流

###### 可选附加套餐节目传输服务 （`network_service`）

计算关联：calc_native_supply; calc_shared_access; calc_pool.

采购边界匹配的完整网络阶段，可覆盖有线、卫星、MDS 或其他地面分发。记录频道集合、地区、容量日历、运行及闲置负荷、资本、维修和寿命终结覆盖；供应商清单不证明订户履约。

原生数量为真实配置已供或预留的服务h，含闲置故障，不是节目媒体小时；按本卡实际计算关联执行。

- 选定流：可选附加套餐节目传输服务
- 流属性/单位：时间 / h
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supply`
- 来源：`itu-ict-lifecycle-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_network_service)
  - 上限：max(H_network_service)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 network_service
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 卫星转发器传输服务 （`satellite_capacity`）

计算关联：calc_native_supply; calc_shared_access; calc_pool.

仅实际采购且未被 network_service 覆盖的卫星容量。保留全部使用、预留、闲置容量及阶段归属，包括已披露的航天器、发射及地面支持生命周期。

- 选定流：卫星转发器传输服务
- 流属性/单位：带宽时间 / MHz-hour
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supply`
- 来源：`itu-ict-lifecycle-2024`

###### 节目接收控制软件支持服务 （`software_service`）

计算关联：calc_native_supply; calc_shared_access; calc_pool.

实际外供的条件接收、业务信息、配置或必需客户支持阶段，含必需且已实现的恢复。已覆盖则排除；未来支持承诺不是完成供给。

原生数量为真实配置已供或预留的服务h，含闲置故障，不是节目媒体小时；按本卡实际计算关联执行。

- 选定流：节目接收控制软件支持服务
- 流属性/单位：时间 / h
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supply`
- 来源：`itu-ict-lifecycle-2024`


###### 配置附加节目数据传输服务 (`additional_data_transport`)

计算关联：calc_native_supply; calc_shared_access; calc_pool.

仅完整网络模块外真实数字接入分发回传路径。GB为声明接口层方向实际10^9字节，保留重试预取缓存填充失败传输；同一段两端观测不计两段。不虚构模拟频道字节或字节能耗因子，采用calc_native_supply。

- 选定流：配置附加节目数据传输服务
- 流属性/单位：信息量 / GB
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supply`
- 来源：`itu-ict-lifecycle-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_additional_data_transport)
  - 上限：max(H_additional_data_transport)
  - 单位：GB
  - 基准：每参考流，按 qa_matched_records 独立核对 additional_data_transport
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


###### 配置附加节目对象存储服务 (`additional_storage`)

计算关联：calc_native_supply; calc_shared_access; calc_pool.

仅完整供应外实际来源持有备份缓存存储；GB*h按真实字节存量与经过h积分，含请求前间无观看失败未用内容及真实留存。副本及已含能源资产声明一次，采用calc_native_supply与calc_pool，不假无限内容寿命。

- 选定流：配置附加节目对象存储服务
- 流属性/单位：容量时间 / GB*h
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supply`
- 来源：`itu-ict-lifecycle-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_additional_storage)
  - 上限：max(H_additional_storage)
  - 单位：GB*h
  - 基准：每参考流，按 qa_matched_records 独立核对 additional_storage
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：自营运行资源 （`operations`）

#### 输入

##### 产品流

###### 电力，交流电 （`operations_electricity`）

计算关联：calc_energy; calc_shared_access; calc_pool.

自营前端、加扰、播出、发射、网络、运营支持、冷却及家庭设备的交流用电，含待机、预留、更新、失败和恢复。拆分互不重叠的计量与阶段；兼容的未特指电压使用点身份不提供地区电力清单。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 / MJ
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_energy`
- 来源：`itu-ict-lifecycle-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_operations_electricity)
  - 上限：max(H_operations_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 operations_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 外购区域供热 （`purchased_heat`）

计算关联：calc_energy; calc_shared_access; calc_pool.

仅实际计量的外购热量；不再计供应方燃料或锅炉排放。

- 选定流：外购区域供热
- 流属性/单位：能量 / MJ
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_energy`
- 来源：`itu-ict-lifecycle-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_purchased_heat)
  - 上限：max(H_purchased_heat)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 purchased_heat
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 天然气 （`natural_gas`）

计算关联：calc_energy; calc_shared_access; calc_pool.

实际自营供热或备用天然气；必要时记录实测组分、热值基准及气体体积至质量转换。

- 选定流：天然气
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_energy`
- 来源：`itu-ict-lifecycle-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_natural_gas)
  - 上限：max(H_natural_gas)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 natural_gas
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 柴油 （`backup_diesel`）

计算关联：calc_energy; calc_shared_access; calc_pool.

实际自营备用发电柴油，含测试与停电运行。自产电力属于内部流，不再作为外购交流电计入。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_energy`
- 来源：`itu-ict-lifecycle-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_backup_diesel)
  - 上限：max(H_backup_diesel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 backup_diesel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 自来水 （`tap_water`）

计算关联：calc_balances; calc_pool.

按阶段及窗口计量供应水，保留来源与上游边界。保留真实原生供给全流质量 kg 交换。从体积起算时，仅以有证真实流体密度换算原生 kg 一次。水平衡的水组分 kg 按该质量乘有证 f_water，或直接体积*rho_stream*f_water 一次获取；不得重复换算或以水分量替代原生交换。

- 选定流：自来水
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_water`
- 来源：`itu-ict-lifecycle-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_tap_water)
  - 上限：max(H_tap_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 tap_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 1,1,1,2-四氟乙烷（R134a） （`refrigerant_makeup`）

计算关联：calc_balances; calc_pool.

仅实际加入冷却系统的散装 R134a，不假设制冷剂种类。设备清单已含的工厂预充是存量边界流动，不是再次采购补充。其他实际化学品各设卡片。

- 选定流：1,1,1,2-四氟乙烷（R134a）
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_refrigerant`
- 来源：`itu-ict-lifecycle-2024`

##### 废物流

##### 基本流

###### 水，地下水 （`groundwater`）

计算关联：calc_balances; calc_pool.

仅实际直接取水，注明流域与环境室；与产品供水区分。声明原生质量计量纯水组分还是完整溶液；cp_water 按真实水流及有证分数换算水组分 kg，不预设纯度。

- 选定流：水，地下水
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_water`
- 来源：`itu-ict-lifecycle-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_groundwater)
  - 上限：max(H_groundwater)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 groundwater
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 产品流

##### 废物流

###### 待处理废水 （`wastewater`）

计算关联：calc_balances; calc_pool.

按来源和接收路径记录实际送往技术系统处理服务的废水。保留完整原生溶液质量 kg 废物交换；仅为水平衡单独用有证 f_water 获取水组分 kg。不得将全部供水或材料、食品结合水改称废水，也不得重复计该交换。

- 选定流：待处理废水
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_water`
- 来源：`itu-ict-lifecycle-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_wastewater)
  - 上限：max(H_wastewater)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 wastewater
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 水蒸气，排入空气 （`water_evaporation`）

计算关联：calc_balances; calc_pool.

仅记录自营运行或制作真实且有证排入实际空气环境室的水蒸气，以水组分 kg 表达，不用湿空气总质量。材料、食品、产品、废物携带水、存量变化及内部转移为独立平衡项，不是蒸汽。未知平衡残差不得归作蒸发、零或默认淡水。

- 选定流：水蒸气，排入空气
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_water`
- 来源：`itu-ict-lifecycle-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_evaporation)
  - 上限：max(H_water_evaporation)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_evaporation
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 液态水，排入河流 （`water_discharge`）

计算关联：calc_balances; calc_pool.

仅记录有证的真实直接排河液态水，水组分 kg 与原生溶液质量区分，并另列真实溶质。其他接收环境室另设正确名称卡片；环境室或水分数未知保持未解决，不默认淡水或预设纯度。

- 选定流：液态水，排入河流
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_water`
- 来源：`itu-ict-lifecycle-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_discharge)
  - 上限：max(H_water_discharge)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_discharge
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 1,1,1,2-四氟乙烷，排入空气 （`r134a_release`）

计算关联：calc_balances; calc_pool.

按记录及闭合存量平衡获得的实际 R134a 排放，含未经许可或事故排放。许可及合规是独立元数据，不能筛除物理清单。

- 选定流：1,1,1,2-四氟乙烷，排入空气
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_refrigerant`
- 来源：`itu-ict-lifecycle-2024`

###### 化石二氧化碳，排入空气 （`fossil_co2`）

计算关联：calc_balances; calc_pool.

仅自营实际燃烧或其他有证据的直接化石 CO2；使用真实燃料及碳证据。不重复上游电力排放。

- 选定流：化石二氧化碳，排入空气
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_releases`
- 来源：`itu-ict-lifecycle-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_fossil_co2)
  - 上限：max(H_fossil_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 fossil_co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 氮氧化物，排入空气 （`nox`）

计算关联：calc_balances; calc_pool.

按声明的计量及物种惯例记录实际直接燃烧 NOx；不虚构默认因子，也不将未测排放设零。

- 选定流：氮氧化物，排入空气
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_releases`
- 来源：`itu-ict-lifecycle-2024`

### 过程：设备、安装存量及物理寿命终结 （`capital`）

#### 输入

##### 产品流

###### 广播电视前端服务器 （`headend_server`）

计算关联：calc_asset; calc_mass_bridge; calc_shared_access; calc_pool.

纳入实际前端、条件接收及存储配置。采用真实单件质量或实测配置特定 kg/m 桥接、实际存量变更切片，以及各持有或服务区间与其评估窗口的交集。供应商已覆盖阶段扣除一次。

- 选定流：广播电视前端服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict-lifecycle-2024`

###### 节目编码器 （`programme_encoder`）

计算关联：calc_asset; calc_mass_bridge; calc_shared_access; calc_pool.

纳入实际数字编码配置，不强加于模拟路径。采用真实单件质量或实测配置特定 kg/m 桥接、实际存量变更切片，以及各持有或服务区间与其评估窗口的交集。供应商已覆盖阶段扣除一次。

- 选定流：节目编码器
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict-lifecycle-2024`

###### 地面广播电视发射机 （`terrestrial_transmitter`）

计算关联：calc_asset; calc_mass_bridge; calc_shared_access; calc_pool.

纳入实际 MDS 或地面发射机配置。采用真实单件质量或实测配置特定 kg/m 桥接、实际存量变更切片，以及各持有或服务区间与其评估窗口的交集。供应商已覆盖阶段扣除一次。

- 选定流：地面广播电视发射机
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict-lifecycle-2024`

###### 同轴电缆 （`network_coax`）

计算关联：calc_asset; calc_mass_bridge; calc_shared_access; calc_pool.

纳入实际既有分发电缆存量，扣除已计的接通电缆。采用真实单件质量或实测配置特定 kg/m 桥接、实际存量变更切片，以及各持有或服务区间与其评估窗口的交集。供应商已覆盖阶段扣除一次。

- 选定流：同轴电缆
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict-lifecycle-2024`

###### 光纤电缆 （`network_fibre`）

计算关联：calc_asset; calc_mass_bridge; calc_shared_access; calc_pool.

纳入实际既有光纤网络存量，扣除已计的接通光纤。采用真实单件质量或实测配置特定 kg/m 桥接、实际存量变更切片，以及各持有或服务区间与其评估窗口的交集。供应商已覆盖阶段扣除一次。

- 选定流：光纤电缆
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict-lifecycle-2024`

###### 卫星碟形天线 （`satellite_antenna`）

计算关联：calc_asset; calc_mass_bridge; calc_shared_access; calc_pool.

纳入实际地面站或家庭天线存量。采用真实单件质量或实测配置特定 kg/m 桥接、实际存量变更切片，以及各持有或服务区间与其评估窗口的交集。供应商已覆盖阶段扣除一次。

- 选定流：卫星碟形天线
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict-lifecycle-2024`

###### 通信卫星有效载荷 （`satellite_payload`）

计算关联：calc_asset; calc_mass_bridge; calc_shared_access; calc_pool.

纳入实际自有卫星路径，披露航天器及发射生命周期缺口。采用真实单件质量或实测配置特定 kg/m 桥接、实际存量变更切片，以及各持有或服务区间与其评估窗口的交集。供应商已覆盖阶段扣除一次。

- 选定流：通信卫星有效载荷
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict-lifecycle-2024`

###### 机顶接收机 （`receiver`）

计算关联：calc_asset; calc_mass_bridge; calc_shared_access; calc_pool.

纳入实际模拟或数字家庭接收机存量。采用真实单件质量或实测配置特定 kg/m 桥接、实际存量变更切片，以及各持有或服务区间与其评估窗口的交集。供应商已覆盖阶段扣除一次。

- 选定流：机顶接收机
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict-lifecycle-2024`

###### 网络路由器 （`network_router`）

计算关联：calc_asset; calc_mass_bridge; calc_shared_access; calc_pool.

纳入仅实际融合网络或家庭设备路径。采用真实单件质量或实测配置特定 kg/m 桥接、实际存量变更切片，以及各持有或服务区间与其评估窗口的交集。供应商已覆盖阶段扣除一次。

- 选定流：网络路由器
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict-lifecycle-2024`

###### 空调机组 （`cooling_unit`）

计算关联：calc_asset; calc_mass_bridge; calc_shared_access; calc_pool.

纳入实际冷却及支持设备存量。采用真实单件质量或实测配置特定 kg/m 桥接、实际存量变更切片，以及各持有或服务区间与其评估窗口的交集。供应商已覆盖阶段扣除一次。

- 选定流：空调机组
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict-lifecycle-2024`

###### 印制电路板组件 （`repair_board`）

计算关联：calc_asset; calc_mass_bridge; calc_shared_access; calc_pool.

有关窗口内实际维修更换板件的制造及运输，与初始资本运输及寿命模型分开。

- 选定流：印制电路板组件
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict-lifecycle-2024`

###### 公路货物运输服务 （`capital_freight`）

计算关联：calc_asset; calc_mass_bridge; calc_shared_access; calc_pool.

仅未被覆盖的实际设备初始运输及实际维修运输，保留独立事件账。使用实测装运质量与路径，不设通用距离。

- 选定流：公路货物运输服务
- 流属性/单位：质量距离 / t-km
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict-lifecycle-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 送再生的回收 R134a （`recovered_r134a`）

计算关联：calc_balances; calc_pool.

仅单独抽出并作为产品送再生的散装制冷剂。带充设备离开边界携带其自身充注量；不得同时将同一充注量记为散装输出。废制冷剂另设废物卡片。

- 选定流：送再生的回收 R134a
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_refrigerant`
- 来源：`itu-ict-lifecycle-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_recovered_r134a)
  - 上限：max(H_recovered_r134a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 recovered_r134a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

###### 废机顶接收机 （`waste_receiver`）

计算关联：calc_asset; calc_mass_bridge; calc_shared_access; calc_pool.

按真实质量与接收方记录观测到的接收机处置；与同一资产、同一阶段的寿命模型终结分开。

- 选定流：废机顶接收机
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict-lifecycle-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_receiver)
  - 上限：max(H_waste_receiver)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_receiver
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废同轴电缆 （`waste_coax`）

计算关联：calc_asset; calc_mass_bridge; calc_shared_access; calc_pool.

仅实际拆除或损耗的同轴电缆；保留回收及处理路径，不自动给替代收益。

- 选定流：废同轴电缆
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict-lifecycle-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_coax)
  - 上限：max(H_waste_coax)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_coax
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废光纤电缆 （`waste_fibre`）

计算关联：calc_asset; calc_mass_bridge; calc_shared_access; calc_pool.

实际拆除或损耗的光纤电缆，记录组成及去向，与同轴电缆和设备分开。

- 选定流：废光纤电缆
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict-lifecycle-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_fibre)
  - 上限：max(H_waste_fibre)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_fibre
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废瓦楞纸板 （`waste_cardboard`）

计算关联：calc_asset; calc_mass_bridge; calc_shared_access; calc_pool.

声明事件或窗口内实际废弃的包装；包装生产保留在明确的供应商或单独上游清单中。

- 选定流：废瓦楞纸板
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-ict-lifecycle-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_cardboard)
  - 上限：max(H_waste_cardboard)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_cardboard
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

### 过程：下游观看扩展 （`viewing`）

#### 输入

##### 产品流

###### 电视显示器 （`display`）

计算关联：calc_asset; calc_energy; calc_pool.

可选且披露的下游观看扩展，按实测全部用途分担资产。此设备不是接入已供给的必需证明；不虚构观众或观看时间。

- 选定流：电视显示器
- 流属性/单位：质量 / kg
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_viewing`
- 来源：`itu-ict-lifecycle-2024`

###### 电力，交流电 （`viewing_electricity`）

计算关联：calc_asset; calc_energy; calc_pool.

仅在声明扩展时纳入真实下游显示及观看用电；家庭接收机待机已属接入供给，观看为零不能删去。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 / MJ
- 数量规则：按关联协议采集本行真实原生资源；遵循本卡正文所列计算规则，历史共享与口径归属各一次，最终仅除匹配N_K一次；同资产同阶段模型与实测终结互斥，无默认数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_viewing`
- 来源：`itu-ict-lifecycle-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_viewing_electricity)
  - 上限：max(H_viewing_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 viewing_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：合格家庭接入供给 （`supply`）

#### 输入

##### 产品流

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 实际家庭可选附加节目接入期间 （`reference_discretionary_period`）

计算关联：calc_period; calc_closed_cohort; calc_calendar.

固定参考产出恰为 1 个规定的同质、有限家庭可选附加接入期间，其真实频道、质量、权益、端点日历及必需恢复和支持均已履行。不是已售订阅，也不是观看事件。

- 选定流：实际家庭可选附加节目接入期间
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`fixed_value`
- 适用范围：`product_specific`
- 归一化基准：每个声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_fulfilment`
- 来源：`un-home-discretionary-package-2025`; `itu-ict-lifecycle-2024`

##### 废物流

##### 基本流

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| allocation_pools | 先通过分开计量与供应商阶段避免分配；仍需分配时采用已证明的因果物理关系，无法建立时披露并论证替代关系。证据允许时，将每个互不重叠日历资源池拆为变动工作与固定持有、待机及预留。全池分到所选可选附加套餐群体、基本套餐、其他可选附加套餐、按次付费、宽带及其他功能，以及未解决余项。每池份额非负且含余项之和为一，核对物理总量。可选附加套餐分子保留其因果固定闲置基线，即使流量或观看为零。仅除以活跃流量不得使余项消失。广播复用器可采用容量时间，固定家庭连接可采用占用端口时间，变动阶段可采用实测工作或数据量；各自须论证，并纳入全部用途完整分母。频道数、价格、账户数或 GB 本身不能使不同功能可比（`itu-ict-lifecycle-2024`，§§7.3.3.1、7.3.3.8–9）。 | itu-ict-lifecycle-2024 |
| allocation_historical_content | 历史制作先在实际制作窗口建立完整原始资源清单，含制作设备制造、运输和寿命终结份额、运行、人员交通及其他真实重要阶段；制作发生在当前交付日历外不等于零。先将设备分给该制作一次，再将得到的内容清单分给有证版本、频道及有限受益者一次。区分原内容份额、网络资源份额和最终归一。期初内容存量、续期、期间之间内容持有及未分配历史负担保留桥接账；不得用无限未来复用或虚构受众消除。 | ebu-production-overview-2014; itu-ict-lifecycle-2024 |
| allocation_connection_beneficiaries | 每个真实初装或复接事件均保留完整历史自营或外供资源，含失败尝试、上门、测试与处置。通过具有完整受益者、结转和余项账的权重，映射到有证且有限的受益家庭期间。所选期间的事件份额只计一次；不得每月重复全套安装，也不得用无关当期完成量除历史安装。未来受益份额未解决时保留明确结转清单，不视作已履约服务。基本初装复接最终服务仍属84632；本PCR仅纳入有据归属的基础事件及真实附加开通资源，不设仅接通参考产品。 | un-home-discretionary-package-2025; itu-ict-lifecycle-2024 |
| allocation_asset_windows | 对每个资产，在其持有或服务区间与相应制作、接通或运行窗口的交集中，积分实际存量变更切片。按同单位的有证真实寿命或合理模型寿命分担；配置质量 M 由物料清单或称重获取，电缆 kg/m 按实际构造测量。不提供固定设备质量或寿命。资本初始运输与各事件窗口内真实维修更换分开。选择并披露一种兼容终结惯例：同一资产、同一阶段的寿命模型终结与实测处置不相加；年度实测废物可作为不相加的单独披露。保留供应商回收惯例及真实处理路径，不虚构收益。 | itu-ict-lifecycle-2024 |
| allocation_physical_balances | 制冷剂平衡含期初期末散装与设备充注、采购补充、工厂预充设备进入、带充设备退出、单独散装回收或废物、排放，以及抵消的内部转移。设备制造已覆盖的预充不是另一次补充采购。带充设备退出与另抽出的散装不能表示同一份充注。纳入有证的许可、未经许可及事故物理排放；数量、物种或接收环境室未知则保留缺口。水平衡每项均为水组分 kg，不混减完整溶液质量与水质量：S_water,open＋供水水组分＋直接取水水组分＋载体带水输入＝S_water,close＋废水水组分＋实际水蒸气＋直接排水水组分＋输出水水组分＋载体带水输出，并保留来源及接收环境室。对每个独立原生流或存量切片，水 kg＝原生流 kg*f_water，或体积*rho_stream*f_water 一次，采用真实有证流体密度及水质量分数；f_water 为 [0,1] 内有限值，实际使用的密度为有限正值。原生 kg 已含体积密度转换时，不得再转换。自来水保留真实全流供给交换，废水处理保留完整原生溶液 kg 废物输出；水组分转换仅为独立平衡账，不是第二次交换，也不替代原生质量。全部真实食品、材料、产品及废物携带水及其存量转移，均按原生行和事件单独识别；这些载体项不是蒸汽，也不新增重复产品交换。期初期末存量纳入全部水相及材料结合水，内部回用转移按匹配 ID 抵消，不将存量再重复计为转移。转移项互斥，避免同一水量重复计入。仅真实有证排入空气的水蒸气属于蒸发。未知或未闭合残差、缺失分数或去向保持未解决，不得归入蒸发、零或默认淡水；不默认全部水变废水。 | itu-ict-lifecycle-2024 |


## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_fulfilment | supply | 真实家庭供给期间 | 合同及运行与闭合记录 | 频道集合及修订；质量；权益；地区；端口；并发；起止时区及日历；故障；恢复；必需支持；完整、失败、部分及未知 | 计算关联：calc_period; calc_closed_cohort; calc_calendar. 采用calc_period、calc_closed_cohort及calc_calendar；联接真实网络、家庭设备、权益、质量记录及约定日历；独立账单核对不替代运行证据。归属程序：仅计同签名履约 N_K；保留失败及部分资源并桥接在制和结转 | Item(s)；s | 每家庭期间及事件 | 每个真实成员及必需支持终局窗口 | 阶段内全部真实外供或自有场址、网络及家庭端口；保留历史制作地点 | 每个声明的参考流 | 校准记录、来源及覆盖与终局核查、完整全部用途核对；无支持项保持未解决 |
| cp_content | content | 采购及自有频道资源 | 信号清单、历史制作及存量记录 | 信号及版本；原创 H 窗口；原始资源；设备；复用受益者；持有；期初期末存量；供应商阶段覆盖；历史原生能源计量、模式与燃料存量；真实资产存量变化片、持有区间、实测M、寿命L及全部用途分母；供应商配置服务h、vehicle-km、guest-night、meal及原生参考单位记录 | 计算关联：calc_native_supply; calc_energy; calc_mass_bridge; calc_asset; calc_content; calc_pool. 在真实历史H中，按实际适用的cp_energy与cp_assets细则取得能源及存量、质量、寿命、全部用途和供应原生记录；先完成原生能源、设备质量与服务归属，再对得到的历史内容清单施calc_content复用份额，随后分池及最终N_K各一次。设备与内容份额作用于不同对象，不新增分配或归一遍次。 读取供应商物理清单，或在真实历史窗口计量完整原生制作；实际交通、水、废物及新增项均原子化。归属程序：先用 calc_content 再分池归属；最终仅除 N_K 一次 | 各原子行原生单位 | 每版本、历史制作及持有区间 | 完整实际制作及内容持有受益日历 | 阶段内全部真实外供或自有场址、网络及家庭端口；保留历史制作地点 | 每个声明的参考流 | 校准记录、来源及覆盖与终局核查、完整全部用途核对；无支持项保持未解决 |
| cp_connection | connection | 真实附加开通及基础事件份额 | 历史工单及材料事件记录 | 事件、家庭及端口；原始时间；初装或复接；尝试；交通；电缆及设备质量；实测质量；受益及结转账 | 计算关联：calc_connection; calc_shared_access; calc_mass_bridge; calc_pool. 追踪真实事件至完成或失败及必需后续；完整外供阶段或原生资源择一计一次。归属程序：保留全事件资源；calc_connection 先分有限受益份额，再除 N_K | Item(s)；kg；m；vehicle-km | 每事件及真实后续 | 自身真实历史事件窗口，不是每个后续月 | 阶段内全部真实外供或自有场址、网络及家庭端口；保留历史制作地点 | 每个声明的参考流 | 校准记录、来源及覆盖与终局核查、完整全部用途核对；无支持项保持未解决 |
| cp_supply | delivery | 外供物理阶段 | 供应商物理清单及阶段交付记录 | 供应方及阶段；真实路径；日历；完整或部分清单；资本、运行、维修及终结；已含公用工程；权益支持闭合 | 计算关联：calc_native_supply; calc_shared_access; calc_pool. 获取兼容物理清单、完整资源分母及真实阶段供给证据；不可得覆盖保持缺口。归属程序：仅替代有证阶段一次；不由清单推断家庭产出履约 采用calc_native_supply、calc_shared_access与calc_pool； | 阶段特定真实原生单位 | 每外供阶段及覆盖变化 | 真实已供日历及必需支持闭合 | 阶段内全部真实外供或自有场址、网络及家庭端口；保留历史制作地点 | 每个声明的参考流 | 校准记录、来源及覆盖与终局核查、完整全部用途核对；无支持项保持未解决 |
| cp_energy | operations | 自营电热及燃料 | 计量、子计量、存量及模式记录 | 阶段及计量；起止；模式；待机预留；kWh、MJ 或燃料质量；附加范围；全部用途总量 | 计算关联：calc_energy; calc_shared_access; calc_pool. 校准的完整范围读数或实测功率时间积分；分开自产电与供应方已含资源。归属程序：核对总量；calc_energy 后用 calc_pool，完整 N_K 只用一次 | MJ；kg；W；s | 每计量模式窗口及存量变化 | 完整真实日历，含闲置、失败及相关历史窗口 | 阶段内全部真实外供或自有场址、网络及家庭端口；保留历史制作地点 | 每个声明的参考流 | 校准记录、来源及覆盖与终局核查、完整全部用途核对；无支持项保持未解决 |
| cp_assets | capital | 资本、真实维修及废物 | 资产账、称重、运输及处置记录 | 序号配置；存量切片；持有服务区间；M；实测 kg/m；L 证据；用途分母；初始运输；维修；终结惯例 | 计算关联：calc_asset; calc_mass_bridge; calc_pool. 将每真实资产匹配自身历史或当前窗口、真实质量桥接及生命周期阶段；保留独立实测废物披露。归属程序：采用 calc_asset 与 calc_mass_bridge；同资产同阶段模型及实测终结不相加 | kg；m；s；t-km | 每存量、维修及处置事件及清单区间 | 真实持有服务区间与有关 W 的交集 | 阶段内全部真实外供或自有场址、网络及家庭端口；保留历史制作地点 | 每个声明的参考流 | 校准记录、来源及覆盖与终局核查、完整全部用途核对；无支持项保持未解决 |
| cp_water | operations | 各水源、存量及去向 | 计量、储罐、组分及转移排水记录 | 原生行事件及单位；来源接收环境室；真实窗口；期初期末存量组成；原生全流质量或体积；真实 rho_stream 及单位温度组分证据；f_water 及计量基准证据；导出水组分 kg；食品材料产品废物带水输入输出及存量；供水；取水；真实蒸汽；废水完整溶液 kg；直接及输出水；匹配内部转移回用 ID；余项及不确定性 | 计算关联：calc_balances; calc_pool. 在自营运行及未覆盖制作窗口测量各真实水流及存量切片。仅用水 kg＝原生 kg*f_water 或体积*rho_stream*f_water 一次，采用有证 [0,1] 内有限 f_water 及实际使用的有限正密度。保留原生自来水及完整废水溶液 kg 交换；独立水组分账不是另一次交换。逐项记录真实载体带水及存量转移，内部转移抵消，与真实空气水蒸气区分。未知输入或未闭合残差阻止完整平衡；不得归残差于蒸发、零或默认淡水。保留真实流域及去向。归属程序：水组分 kg 的 calc_balances 与原生交换分开；归属一次；组分、去向或余项未解决阻止完整平衡 | 原生全流 kg 或 m3；独立水组分 kg | 每窗口及真实水流 | 全部真实含水阶段及存量区间 | 阶段内全部真实外供或自有场址、网络及家庭端口；保留历史制作地点 | 每个声明的参考流 | 校准记录、来源及覆盖与终局核查、完整全部用途核对；无支持项保持未解决 |
| cp_refrigerant | operations; capital | 各实际制冷剂物种 | 设备及散装存量、充注、回收及排放记录 | 物种；期初期末散装及充注；工厂预充进出；补充；转移；带充退出；抽出散装；排放；环境室 设备编号、回收批号、交接时间、接收方及分流质量。 | 计算关联：calc_balances; calc_pool. 在设备及场址边界核对实测或有证物种质量；保留未经许可及事故排放。归属程序：采用 calc_balances，内部转移抵消，不重复输出或采购 用同一交接编号衔接 operations 和 capital。仅在 capital 的 recovered_r134a 行记录外送再生的已抽出产品量一次，排除设备内带出量、废物流和现场回充量。 | kg | 每维修、充注、转移、退出及排放 | 完整真实存量窗口及历史预充边界 | 阶段内全部真实外供或自有场址、网络及家庭端口；保留历史制作地点 | 每个声明的参考流 | 校准记录、来源及覆盖与终局核查、完整全部用途核对；无支持项保持未解决 |
| cp_releases | operations | 各实际基本流排放 | 实测或适用因子计算 | 物质及物种；来源；数量；环境室；时间；方法及因子证据；许可状态另列 | 计算关联：calc_balances; calc_pool. 实测或按真实燃料过程及适用证据推算；每真实物质及介质单独设卡，不依许可筛除。归属程序：核对源活动；纳入一次，数量或环境室未知保留缺口 | 每物质 kg | 每真实排放及窗口 | 相同真实资源日历，含故障及事故 | 阶段内全部真实外供或自有场址、网络及家庭端口；保留历史制作地点 | 每个声明的参考流 | 校准记录、来源及覆盖与终局核查、完整全部用途核对；无支持项保持未解决 |
| cp_viewing | viewing | 可选真实显示器观看 | 实测使用模式及资产分担记录 | 真实观看显示时间；模式功率；全部用途；质量寿命；边界 | 计算关联：calc_asset; calc_energy; calc_pool. 仅声明的真实下游扩展；测量全部用途分母，接入家庭设备基线保留在核心供给。归属程序：采用 calc_asset、calc_energy 及 calc_pool；不由接入推观看，不归入无关用途 | MJ；kg；s | 每真实模式及资产切片 | 声明的真实观看场景日历 | 阶段内全部真实外供或自有场址、网络及家庭端口；保留历史制作地点 | 每个声明的参考流 | 校准记录、来源及覆盖与终局核查、完整全部用途核对；无支持项保持未解决 |


### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_period | reference_discretionary_period；履约群体 | 真实期间elapsed_s=t_endUTC-t_startUTC，按声明时间标准及IANA时区UTC偏移解析重复缺失本地时刻与夏令时；仅有限正实际期间，不固定24h日或30天月。定义签名 K＝（频道集合修订、图像音频及可及性质量、权益、地区、家庭端口、并发、真实起止时区及日历）。N_K 仅计满足 K 及全部必需支持的真实完整期间。不同真实月长或年度不等同为 1 Item(s)；不将月份改写为固定天数。细分须证明同一真实功能并采用实测履约时长，不把部分供给称完整期间。 | 真实家庭日历、可用性、故障、权益及恢复支持闭合 | 同质完整期间数 N_K；分列部分、失败及未知账 | un-home-discretionary-package-2025; itu-ict-lifecycle-2024 |
| calc_pool | 全部日历资源 | 每池 R_b＝R_discretionary,b＋R_other,b＋R_residual,b。全部固定及变动子池按非负且和为一的份额划分。零流量、闲置、预留区间与失败工作须进入实际单位分子或明确不完整性；归属与最终除分母各一次。 数值门槛：有关原始数量、质量、存量及持续时间须为有限非负值；实际使用的每个 N_K（或 N_K,Y）、L、全部用途分配分母、密度及单位换算因子须为有限严格正值。各份额须为 [0,1] 内有限值，并形成完整守恒划分。持有窗口空交集的持续时间可以为零。未知、非有限或负输入、无支持单位及未闭合平衡须列未解决或人工审查，并阻止相应单位强度及完整性；不得编造替代值。N_K＝0 时保留资源总量，但不产生单位强度。 | 互不重叠计量、日历区间、总量及各功能容量或端口时间或工作 | 守恒归属资源总量，含余项 | itu-ict-lifecycle-2024 |
| calc_closed_cohort | 完整家庭群体 | 仅当声明的整个有限群体具有真实终局履约或失败状态且必需支持闭合，并收集全部相关日历匹配资源后，才用 q_r,K＝R_r,K/N_K。失败及部分工作保留在 R_r,K，不计作 N_K 的成功期间。桥接期初在制、跨期重试、历史制作或接通及期末结转；成员未知阻止完整群体标签。N_K＝0 时无完整期间单位结果，不能称零负担。 数值门槛：有关原始数量、质量、存量及持续时间须为有限非负值；实际使用的每个 N_K（或 N_K,Y）、L、全部用途分配分母、密度及单位换算因子须为有限严格正值。各份额须为 [0,1] 内有限值，并形成完整守恒划分。持有窗口空交集的持续时间可以为零。未知、非有限或负输入、无支持单位及未闭合平衡须列未解决或人工审查，并阻止相应单位强度及完整性；不得编造替代值。N_K＝0 时保留资源总量，但不产生单位强度。 | 闭合群体账、全部资源窗口、N_K | 完整群体每期间清单或明确不完整状态 | itu-ict-lifecycle-2024 |
| calc_calendar | 日历运行均值 | A_r,Y＝R_r,Y/N_K,Y 仅为同窗口、同签名真实完整期间的运行吞吐均值。纳入全部窗口内失败及闲置工作，披露期初期末结转。若历史或未来资源位于 Y 外，则不属于完整生命周期或群体结果；不得用一年分子除多年完成量。 | 真实 Y、匹配 N_K,Y 与 R_r,Y、结转账 | 有标签日历均值及独立年度服务使用场景 | itu-ict-lifecycle-2024 |
| calc_content | channel_feed；原生历史制作 | 对原创或版本 v，先在历史窗口 H 按真实完整制作资源建立 H_v；设备份额在 H_v 内。再令 R_v,K＝H_v*a_v,K，采用有证有限复用份额，含其他受益者、结转及余项且和为一。加入真实内容持有池；不得以虚构未来受众分 H_v。 | 历史制作清单、版本、真实复用持有及受益账 | 分给 K 的内容资源份额，尚未最终除 N_K | ebu-production-overview-2014; itu-ict-lifecycle-2024 |
| calc_connection | 接通资源 | 每个实际完成或失败事件 e 在真实事件窗口保留全量 C_e。按有限受益、结转及余项权重且和为一归属 C_e*a_e,K。未解决未来份额与真实事件结局保留。基础接通非本PCR产出；真实共享基础事件及附加开通资源经calc_shared_access与受益账进入所选有限期间一次。 | 历史事件、上门、材料、测试账及有限真实受益期间 | 一次归属的历史接通及真实开通投入资源 | un-home-discretionary-package-2025; itu-ict-lifecycle-2024 |
| calc_asset | 全部自有资本，含 production_camera | 资产 a 的存量切片 j 使用 m_service,a,W＝sum_j(n_a,j*M_a,j*duration(W intersect held_a,j)/L_a,j)*s_a,W。W 为该资产用途的真实历史制作、事件或当前运行窗口，L 用同时间单位，s 使用全部用途完整分母。初始制造、运输及模型终结覆盖与实际维修分开；同资产同阶段不把实测终结叠加模型终结。 数值门槛：有关原始数量、质量、存量及持续时间须为有限非负值；实际使用的每个 N_K（或 N_K,Y）、L、全部用途分配分母、密度及单位换算因子须为有限严格正值。各份额须为 [0,1] 内有限值，并形成完整守恒划分。持有窗口空交集的持续时间可以为零。未知、非有限或负输入、无支持单位及未闭合平衡须列未解决或人工审查，并阻止相应单位强度及完整性；不得编造替代值。N_K＝0 时保留资源总量，但不产生单位强度。 | 真实存量区间、实测配置 M、寿命证据及全部用途份额 | 最终归一前的归属资产服务 kg | itu-ict-lifecycle-2024 |
| calc_energy | 电力、热量及燃料 | E_MJ＝3.6*E_kWh。功率采样按每个真实模式及实测区间积分，含待机；W*s/1000000 得 MJ。全设施用电替代已含子计量一次；已全设施计量不得再乘 PUE。燃料能量需真实组分、密度及热值。 | 计量读数或模式时间、包含边界、燃料证据 | 守恒 MJ 及独立真实燃料质量 | itu-ict-lifecycle-2024 |
| calc_mass_bridge | 设备、电缆及货运 | M_a 为实测配置净质量；电缆 kg＝实测安装或余料 m*适用实测 kg/m。货运 t-km＝(装运 kg/1000)*真实 km。保留制造、安装及废物质量桥接，不假设单设备质量。 数值门槛：有关原始数量、质量、存量及持续时间须为有限非负值；实际使用的每个 N_K（或 N_K,Y）、L、全部用途分配分母、密度及单位换算因子须为有限严格正值。各份额须为 [0,1] 内有限值，并形成完整守恒划分。持有窗口空交集的持续时间可以为零。未知、非有限或负输入、无支持单位及未闭合平衡须列未解决或人工审查，并阻止相应单位强度及完整性；不得编造替代值。N_K＝0 时保留资源总量，但不产生单位强度。 | 称重或物料清单、长度、构造及真实路径 | 可追溯 kg 与 t-km | itu-ict-lifecycle-2024 |
| calc_balances | 水、制冷剂及排放 | 水平衡全用水组分 kg 闭合 §7：对各真实水流及存量仅用原生 kg*f_water 或体积*rho_stream*f_water 一次，不混减完整溶液 kg 与水 kg。原生自来水全流及完整废水溶液 kg 交换保持不变。有证 f_water 须在 [0,1] 内，实际使用密度须为有限正值；全部食品、材料、产品及废物带水和存量转移单独追踪，不列为蒸汽。仅真实有证排入空气的水蒸气属于蒸发；未知或未闭合残差不得归入蒸发、零或默认淡水。制冷剂按实际物种另行闭合，内部转移抵消，预充存量、补充及回收分开。直接燃烧仅用适用有证物种因子或实测；未知保持缺口，不受许可状态影响。 | 原生水流及存量数量单位；实测质量或体积；真实流体密度及 f_water 证据；食品材料产品废物带水转移；真实蒸汽；来源接收环境室；制冷剂及排放记录 | 独立守恒水组分 kg 及制冷剂物种平衡；保留原生交换；明确余项 | itu-ict-lifecycle-2024 |


| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_shared_access | 基本及附加共享资源 | 每共享父资源池p在同一完整原生日历保留R_p=R_basic,p+sum_k R_discretionary_k,p+R_PPV,p+R_broadband_other,p+R_unresolved,p；以完整因果驱动在基本包、每个不同附加包及其他功能间分一次，含固定预留闲置、家庭接收机待机和零观看无请求期。直接新增工作与共享基线分开；重叠套餐的同频道服务组成在真实受益者间只归属一次，不每频道整网络、不自动按同频道数或价格均分。无新硬件不证既有设备能源内容归属为零。相关份额驱动未知保持未解并阻完整覆盖，不仅对选定附加包暗自重归一。这与calc_pool描述同一守恒分池，仅施一次而非两个顺次分配因子；最终N_K归一仅一次。 | 全部基本附加按次宽带其他功能、原生日历固定变动池、完整实物驱动及K | 归所选附加K的资源，最终除N_K前 | itu-ict-lifecycle-2024 |
| calc_native_supply | channel_feed; network_service; software_service; satellite_capacity; additional_data_transport; additional_storage及其他原生服务 | 真实配置供给预留服务h=实际相应经过秒/3600，含实际闲置故障，非观看媒体时长。GB=指定层方向实际字节/10^9，GiB=2^30字节；同传输两端不双计。GB*h=按真实经过h积分stored_bytes/10^9，副本留存已含边界明确；MHz-hour=真实配置MHz*实际供给预留h，非每用户整转发器。实际guest-night与meal按真实人夜餐次；车辆km及原生载客范围不额外人均化。各具体服务与自身提供方LCI的原生单位配置质量范围匹配，不用通用GB或h能耗因子；完整供应阶段替代已含自有一次。先calc_shared_access及calc_pool归属再按选定匹配口径除N_K一次；未匹配原生单位或生命周期为缺口。 | 实际字节存量时间频宽任务配置原生参考单位与提供方阶段 | 匹配且未重复的原生服务量 | itu-ict-lifecycle-2024 |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | 证据 |
| --- | --- | --- | --- |
| dq_fulfilment | reference_discretionary_period | 逐成员核对真实已供日历、质量、权益及全部必需恢复支持；元数据、预付或完整清单不能替代。 | 按家庭、端口及期间联接的真实可用性、故障、权益及支持终局记录 |
| dq_equivalence | 参考流及聚合 | 仅聚合同签名及真实时长日历；不合并不同月年、频道集合、质量、家庭端口或并发接入。 | 版本化套餐清单及真实日历签名 K |
| dq_resource_closure | 全部原生或外供资源 | 核对持有、待机、闲置预留及失败工作至真实单位分子、其他功能或明确余项；重要余项阻止完整性。 | 守恒且互不重叠的资源池账及完整分母 |
| dq_history | 内容、接通及资产 | 历史窗口、有限受益结转及真实资产服务区间须匹配；不每月重算安装，也不将历史制作置零。 | 历史原始资源清单及存量、事件、受益桥接 |
| dq_supplier | channel_feed、network_service、satellite_capacity、software_service | 仅接受真实兼容阶段供给及明确生命周期覆盖；准确去掉重复阶段一次，并保留未覆盖原生资源。 | 阶段矩阵、原供应商清单及真实供给支持证据 |
| dq_physical | 水、制冷剂、燃料、排放及废物 | 水平衡按水组分 kg 闭合，有证原生质量或体积、密度及 f_water 桥接仅用一次，保留原生全流供水及废水交换。食品材料产品废物携带水及全部存量转移单独追踪；仅实际有证蒸汽属于蒸发。未知或未闭合残差不得归为蒸发、零或默认淡水。制冷剂物种存量另行闭合，含未经许可或事故排放。数量、组成或环境室未知保持缺口。 | 原生交换账与独立水组分存量转移平衡、有证流体密度及水分数和实际蒸汽；分物种环境室记录，许可元数据另列 |
| dq_identity | 全部带 UUID 行 | 采用已验证原生名称、属性及单位；服务产品与其他原子身份在精确原记录适用前保持未解决。 | 计数、能量及交流电身份记录、项目特定适用性及缺失身份披露 |
| dq_scope | 发布数据集声明 | 区分完整群体生命周期、日历均值、归属接通开通投入及可选观看扩展。执行有限非负数量、实际使用分母及换算有限正值、有限 [0,1] 守恒份额门槛；无效或未知输入及未闭合平衡阻止相应单位强度与完整性。结构通过不建立科学审批或完整标准符合性。 | 明确画像、边界及完整性声明、数值有效性及单位平衡证据、审查状态与不确定性 |


## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validation_discretionary | 全部声明的可选附加期间及前景交换 | 拒绝不完整参考签名、将采购未来权益冒充真实供给、故障权益支持闭合不匹配、异质期间聚合、将失败或部分期间计为全成功，或由 N_K＝0 或零观看推零负担。完整群体声明要求每成员真实终局及匹配完整资源日历；未知状态及仅截点闭合不通过。核对每清单卡原子身份与真实适用性、共同基准、完整全部用途分母、历史资源受益桥接、资产交集、真实质量转换、供应商去重、存量排放平衡及可选观看边界。水平衡须按水组分 kg 闭合，原生质量或体积密度及水分数的有证桥接仅用一次，保留完整原生自来水及废水交换，并单列全部载体带水存量转移。食品、材料、产品及废物结合水与未知残差均不是蒸发；仅真实有证排入实际空气环境室的水蒸气属于蒸发。组成、数量或环境室未知或平衡未闭合须列未解决或人工审查，阻止相应完整声明，不得用虚构蒸汽、零或淡水替代。元数据或 DVB 证据不得用于断言履约或符合性。重要资源、身份、单位支持或数量缺失仍为明确审查缺口，并阻止相关完整性声明。 数值门槛：有关原始数量、质量、存量及持续时间须为有限非负值；实际使用的每个 N_K（或 N_K,Y）、L、全部用途分配分母、密度及单位换算因子须为有限严格正值。各份额须为 [0,1] 内有限值，并形成完整守恒划分。持有窗口空交集的持续时间可以为零。未知、非有限或负输入、无支持单位及未闭合平衡须列未解决或人工审查，并阻止相应单位强度及完整性；不得编造替代值。N_K＝0 时保留资源总量，但不产生单位强度。 | un-home-discretionary-package-2025; itu-ict-lifecycle-2024; etsi-dvb-si-2025 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 合格真实家庭可选附加接入期间的候选方法学；不是身份完整或科学批准数据集 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅完整闭合后可声明完整群体生命周期；有标签日历运行均值另列，接通开通仅属归属投入阶段；真实可选观看扩展另列 |
| excluded_use | 将异质频道组合月年质量自动等同；未来付款权利当实际供给；推已观看；基本或单节目按次结果；无新设备推零共享负担；每频道重复整基本网络；完整标准符合或科学批准 |
| required_metadata | 额外独立费用类别及运营商定义基本套餐依赖；运营商选择、订户选择或单频道可选套餐及准确已选频道集合修订；家庭端点端口并发地区；真实有限起止时区UTC偏移及日历含夏令时真实月年；画面音频可及性质量权益；真实可用性故障恢复必需支持终局；profile_discretionary_period及完整群体或年度吞吐口径；基本附加按次宽带其他未解完整资源共享；历史来源资产接通窗及有限受益者；供应原生单位阶段生命周期EOL；可选真实观看；不确定性 |
| required_quality_disclosure | 真实支持质量权益闭合；失败部分未知状态；资源余项缺口；外供原生覆盖；未验证服务原子及单位身份；不确定性及待科学和正式翻译审查 |
| update_trigger | 频道、质量、权益、日历、路径、支持或供应商边界变化；新增证据或验证身份；重大存量寿命资源分配变化 |


## 11. 数据源

| 来源 id | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-home-discretionary-package-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes (30 June 2025), pp. 444–445, 8463 and 84631–84634. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整类别、额外单独费用运营商订户组合及单频道、基本按次相邻边界及UN8463父类路线；不提供生命周期因子或履约证明 |
| itu-ict-lifecycle-2024 | standard | ITU-T L.1410 (11/2024), §§7.2.2.4, 7.2.3.5.1, 7.3.2.3, 7.3.3.1, 7.3.3.6, 7.3.3.8–9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 真实年度服务场景、具体功能单位、服务提供方网络生命周期、设备年度化及分配背景。作者公式实现前景协议，不声称符合完整建议书或提供数值因子 |
| etsi-dvb-si-2025 | standard | ETSI EN 300 468 V1.19.1 (2025-02), scope p.10, terms pp.14/16, PSI/SI overview pp.20–21, §5.2.2 opening p.30. https://www.etsi.org/deliver/etsi_en/300400_300499/300468/01.19.01_60/en_300468v011901p.pdf | 仅有条件兼容数字业务、条件接收及传送元数据和接收机配置；不是 UN 可选附加套餐、模拟路径要求、真实订户供给观看、能耗因子或完整符合性 |
| ebu-production-overview-2014 | official_guidance | EBU Tech 3367, Sustainable Production Overview (November 2014), scope p.5, §2.2 opening p.7 and §3.1 p.8. https://tech.ebu.ch/docs/tech/tech3367.pdf | 仅历史上游节目制作资源及计量检查背景；明确不覆盖播出分发，也无通用资源因子 |
