---
pcr_id: pcr.community-social-and-personal-services.other-services.cemeteries-and-cremation-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 公墓运营方已使用墓位年度养护服务

## 1. 范围与适用性

适用于公墓运营方对一个已识别且已有安葬使用的墓位，按实测养护面积提供有记录的常规年度养护。代表路线包括墓位植被表面及边缘的常规养护，到期割草、修边，以及正常配套作业和通达该墓位服务的归属部分。既有安葬、墓体和标记为起始条件。CPC 97310 包括公墓养护及墓位护理。本较窄路线限定运营方对有植被墓位的常规养护，独立出售的园艺为另一产出。（unsd-grave-care、waverley-annual-contract、waverley-baseline-and-separate-works）

Waverley 记录过道与墓位表面的基础养护，另提供包含墓上割草、修边及有条件作业的年约，以及分开的单次作业。Darlington 确认正在运营的年度方案和日常场地团队，并有当地方案及分开的纪念物施工。以上说明真实供给路线及不同服务层级，未展示某一墓位年度的完成凭据，也不设默认频次。分辨实有基础与额外作业，逐次核对共用作业和投入。（waverley-annual-contract、waverley-baseline-and-separate-works、darlington-annual-operation）

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.other-services.cemeteries-and-cremation-services |
| classification_refs | CPC 3.0 `97310` 公墓与火化服务（范围较窄）。 |
| covered_products | 公墓运营方对一处已使用墓位完成的年度常规养护，含墓位归属的共用服务份额。 |
| excluded_products | 安葬及火化、重开或新墓开挖和葬后沉陷或处置、墓位使用权、私人园艺、安装或修复及一次性护理或栽植。 |
| representative_product | 一个已使用、具有实测面积并覆盖植被的墓位年度养护包，包括常规墓位护理和必要共用通达养护。 |
| production_route | 登记已使用墓位；编排常规作业；记录配套、割草、修边及范围内获准有条件作业；对账共用资产及植被处理；结清年度周期。 |
| market_state | 运营方在完整年度期限结束后，以实际作业凭据证明已完成并结清声明范围。续养计划是另一个未结期间。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 公墓运营方对一个已使用、具实测面积的有植被墓位的已完成年度养护，含归属常规支持。 |
| How much | 一处已使用墓位在唯一完整年度周期内计一件服务。按墓位标识计数，不按碑座或安葬的人数。墓位面积、割草次数、工时及发票另作观测。 |
| How well | 记录服务层级、养护范围、应做任务与季节时窗、阈值及履行情况、获准范围变更和检查或日志完工。所定年度以外的附带修剪或未履行的到期任务不能证明合格完成。比较前将仅基础与基础叠加年约的组分别列示。 |
| How long or cycle | 一个持续实有十二个月且有开始、结束及约定工作闭合凭据的服务周期，纳入实测归属准备、期间养护及最终对账。记录获准结转，未结墓位年度不计。 |
| reference_flow_link | `completed_occupied_grave_year` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 公墓运营方完成的单个已使用墓位年度养护服务 |
| 参考流属性 | 件数（01846770-4cfe-4a25-8ad9-919d8d378345） |
| 参考单位组 | 件数单位组（5beb6eed-33a9-47b8-9ede-1dfe8f679159） |
| 参考单位 | 件 |
| 必需限定信息 | 公墓及唯一已使用墓位; 实测墓位养护面积与植被及独立共用区域; 声明的基础或叠加额外年约层级; 声明十二个月周期及季节天气或通达; 实际常规作业和闭合未履行或结转状态; 装备与资源组合及接收处理; 过道、共用场地及其他服务的归属。 |

闭合时纳入实际覆盖墓位的直接常规作业，以及有据过道维护的归属部分。一次基础作业也履行了年约要求时，保留一笔实物作业，并采用凭证所支持覆盖。额外年约仅计实际交付且属选定范围的作业。额外付款或第二张票据不重复服务或割草。一处仅基础养护墓位，须有完整年度运营方实有交付记录才能合格。部分年度观测外推不作为实测产出。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_plot_count | 已闭合的已使用墓位年度服务 | 件数 | 件 | 完整且范围明确的唯一十二个月服务实际完成后计一次。报告未结墓位年度的已完成作业，取消的订单另列。 |
| m_surface | 墓位、作业及共用养护表面 | 面积、时间及作业次数 | m²、h 与作业次数 | 调查实际养护的墓位及作业多边形，采用一致面积口径。区分重复作业、实测工量及同时服务区域；未另行声明口径不将墓位年度换算为平方米年。 |
| m_fuel_elec | 燃料及购入电力 | 按载体分列质量或能量 | kg 或 kWh；换算时用 MJ | 采用实际油重或体积及匹配密度，适用时匹配热量口径。实测工况功率及充电，不叠加电池内部放电。分列各燃料及电力实际供应地点，直接燃烧排放仅关联一次。 |
| m_waste_water | 材料、植物残余、废物处理及水 | 按交换分列质量或体积 | kg 或 m³ | 分记确切材料及实际活性成分量。采用实际湿植被残余质量；需干质量时实测含水率换算。区分外购与其他水源及同水回用。同一称重绿废收货量不能列入两个去向。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际运营公墓内已有使用的墓位及其植被表面，声明运营方职责、常规义务、实测边界及年度计划。 |
| starting_condition_role | 墓体及纪念物是既有资产，先前安葬位于年度养护服务外。仅纳入常规养护作业及其归属支持。 |
| product_classification_scope | CPC 97310 下运营方提供的常规墓位护理；相关时，承包方出售的园艺作业为独立产品。 |
| recursive_input_rule | 对每个实际覆盖组件关联一次实有燃料、电力、耗材、可复用资产、外购作业及归属的共用通达与废物去向。 |
| upstream_dataset_requirement | 匹配实际割草或修边运行方式和设备寿命、燃料技术、工具耗材、按批次有据的授权处理及观测残余处理和运输。 |
| disclosure | 披露基础、年度加购及单次方案的角色与覆盖、实测范围及共用养护边界、实际植被或废物去向和任何未明处理或环境暴露。 |

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| b_recurrent | 已使用墓位常规养护及可归属过道 | 如实交付且声明在范围内时，纳入到期重复割草修边、日常清理、局部修剪和有条件除草，以及路线出勤、实际资源、运输及收集材料处理。过道及场地养护按墓位和其他用途的实测份额纳入，专属作业直接归属。邻墓伸出植被的修剪，仅当实际接受墓位约定此作业时归其明确干预。 | unsd-grave-care; waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |
| b_nonroutine | 一次性作业及独立公墓产出 | 排除新安葬或续葬、火化、墓石工程、墓位权利、建立新植被或草坪的单独年度选项、一次性割草或冲洗、沉降后回填、成活期浇水、翻修及亲属或私聘园艺自行养护。不把已有安葬分解、通用办公室或全场地公用耗用当专属。共用设备实际养护仅计范围内归属份额。 | unsd-grave-care; waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |
| b_vendor | 运营方责任及供应角色 | 承包方若确为运营方执行范围内作业，将可追踪所含资源的已购作业视为支持，年度墓位交付仍由运营方负责。独立提供园艺或纪念物作业归其生产方及服务边界，不符合本参考流。核实采购或委托截止及实作范围。 | unsd-grave-care; waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| care_plot_and_access | 执行已使用墓位及通达的常规养护 | required | 声明年度内的实测墓位作业及归属过道或场地份额，由公墓运营方或其受托服务方实际执行。 | foreground_production | 每合格完成墓位年度归属的活动及资源。 |
| close_plot_year | 处理材料及核实年度服务完成 | required | 记录实际管理的植物残余及其他废物，并结清实际交付与结转。 | foreground_production | `completed_occupied_grave_year` |

各经核交换按实有技术、角色及物理路线建模。汽油和柴油卡是不同技术或互斥作业，不从一个未分体积重复计。采用电动设备时计实充电及单独归属资产。不从广告作业推定用水、除草制剂、机型或绿废处理。若承包、设备或处理数据集已核算交换，采用互不重叠的数据。

### 过程：执行已使用墓位及通达的常规养护（`care_plot_and_access`）

#### 输入

##### 产品流

###### 实际汽油场地设备用车用汽油（`grave_mower_gasoline`）

按各发动机及作业期实测汽油交付质量，或采用匹配品级、密度和温度条件的计量体积。纳入归属空转或试机。若另供二冲程机油且不在汽油库存内，则单列投入。基础及额外年约共用的一次实际设备作业不重复。

- 选定流：实际汽油场地设备用车用汽油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_grave_mower_gasoline`
- 来源：waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation

###### 实际柴油场地设备用柴油（`grave_diesel_duty`）

仅在核实柴油发动机实际加油并归属常规养护、支持运输或场内残余作业时计。区分移动作业供油、外购运输及无关公墓专属工序。匹配实际掺混、密度和排放边界。

- 选定流：实际柴油场地设备用柴油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_grave_diesel_duty`
- 来源：waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation

###### 公墓场地养护设备购入电网电力（`grave_grounds_electricity`）

无线工具使用实测充电器输入，或实际有电网设备时计电耗。记录电网地点、备勤、充电及相关作业支持回路，对共用负荷去重。充电与内部放电分开，后补电量仅归所支持作业一次。

- 选定流：公墓场地养护设备购入电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_grave_grounds_electricity`
- 来源：waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation

###### 常规养护用购入市政饮用水（`grave_water`）

仅纳入实测用于声明常规作业的饮用水，包括有记录的相关工具清洁或允许的日常浇水。排除独立栽植成活期浇水、无关全园灌溉及场地冲洗。实际供给回用水或非饮用水时用有据水源交换替代。内部循环不作为新增取水。

- 选定流：常规养护用购入市政饮用水
- 流属性/单位：体积 / m³
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_grave_water`
- 来源：waverley-annual-contract; waverley-baseline-and-separate-works

###### 可复用商用手推割草机（`grave_mower_asset`）

仅当已识别机具匹配时用该常规植被表面的代表机型。追踪机具类别、全部支持作业的运行和备勤小时、维修及退役。不同实际骑乘式、手持动力或其他配置装备须单列。

- 选定流：可复用商用手推割草机
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_grave_mower_asset`
- 来源：waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation

###### 可复用场地边缘修整机（`grave_trimmer_asset`）

实际使用已配备修边机时保留机型及组件可分性。记录全部任务实用或专属备勤及所服务面积。实际替换件仅在关联设备清单未覆盖时按独立实耗计入。

- 选定流：可复用场地边缘修整机
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_grave_trimmer_asset`
- 来源：waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation

###### 场地设备用可复用锂离子电池组（`grave_tool_battery`）

仅在核实实际化学体系及所装数量时纳入独立的可充电工具电池。按全寿命全用户实测吞吐或有据相符设备小时计。设备或购入作业内含电池不重复。运营方确实管理退役时分流用后电池。

- 选定流：场地设备用可复用锂离子电池组
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_grave_tool_battery`
- 来源：waverley-annual-contract; darlington-annual-operation

###### 尼龙单丝修边线（`grave_trimmer_line`）

仅在使用设备确实消耗已核尼龙单丝时计。记录净初始和剩余线轴、替换及留存碎片。分出的碎屑按观测去向归属，报告未明磨损份额。已含在作业供应记录中的投入不重计。

- 选定流：尼龙单丝修边线
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_grave_trimmer_line`
- 来源：waverley-annual-contract; waverley-baseline-and-separate-works

###### 局部除草作业实际核实的一种商品除草制剂（`grave_herbicide_product`）

仅在范围内作业确实用获准商品时，每行对应一种具体供货制剂。按有据操作记录核实商品、质量、活性组分及浓度，需要时按实际不同配方分列。商品原配方、稀释水及活性质量分别核，施用记录不直接证明环境入量或区室。日常修剪和机械除草仍分列。

- 选定流：局部除草作业实际核实的一种商品除草制剂
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_grave_herbicide_product`
- 来源：waverley-annual-contract; waverley-baseline-and-separate-works

###### 向公墓运营方供应的受托常规割草作业（`grave_operator_contractor`）

仅在核实专门供应方清单并匹配其定义的实际人员或设备作业小时口径时用。只计相关墓位及实物支持的共用段。记录燃料、装备、运输、废物及材料范围。保留匹配作业时仅补未覆盖项，或以完整互斥组件清单替代全任务。发票费或私人园艺不能顶替核实的范围内作业。

- 选定流：向公墓运营方供应的受托常规割草作业
- 流属性/单位：时间 / h
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_grave_operator_contractor`
- 来源：unsd-grave-care; waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation

###### 墓位养护材料轻型货车公路货运（`grave_offsite_transport`）

仅用于实际外购材料或收集植被货运且匹配吨公里。采用实有逐段行程及货重，归属返程计一次，核实数据集的空载行程覆盖。自有车辆以实际燃料或电力、实有用车支持及正确边界的直接排放替代匹配货运清单。人员移动若实质且实物分开则单独计。

- 选定流：墓位养护材料轻型货车公路货运
- 流属性/单位：运输功 / t·km
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_grave_offsite_transport`
- 来源：waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation

#### 输出

##### 基本流

###### 现场发动机燃烧的化石二氧化碳（`grave_fossil_co2`）

用实际燃料、相符技术和直接排放边界及有据化石份额计化石 CO₂。按声明质量或能量基准关联核实仪表或适用有据因子，匹配燃油含碳及时期。供应数据集已含不得重列。相关的其他经核污染物按名称分列。不从已安葬物推定排放。

- 选定流：化石二氧化碳，向空气排放
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_grave_fossil_co2`
- 来源：waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation

### 过程：处理材料及核实年度服务完成（`close_plot_year`）

#### 输入

##### 产品流

#### 输出

##### 产品流

###### 公墓运营方完成的单个已使用墓位年度养护服务（`completed_occupied_grave_year`）

一处已使用墓位的完整年度约定范围已履行并具有合格常规作业实物凭据时计一件。重复记录关联原作业，未结及异常工作分开。到期未做须实有完成，或有据认定不属范围后方可闭合。不公开安葬者或权利人身份。

- 选定流：公墓运营方完成的单个已使用墓位年度养护服务
- 流属性/单位：件数 / 件
- 数量规则：1 件
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_completed_occupied_grave_year`
- 来源：unsd-grave-care; waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation

##### 废物流

###### 墓位养护分收的草屑与叶残余（`grave_green_waste`）

采用声明作业分收移交的非木质植被实称质量。场内留草、现场处理和其他植被去向以不同质量台账跟踪。采用相容湿重量或采样换算干量；据实核一次处理覆盖，不推定堆肥或替肥。

- 选定流：墓位养护分收的草屑与叶残余
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_grave_green_waste`
- 来源：waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation

###### 常规修枝分收的木质枝条（`grave_trimming_wood`）

仅计获准常规修剪实有分流枝条。合在同一绿废时按实际组分及相符流核算，不重复质量。大规模翻修、独立园艺或树木更换排除。

- 选定流：常规修枝分收的木质枝条
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_grave_trimming_wood`
- 来源：waverley-annual-contract; waverley-baseline-and-separate-works

###### 收集的废弃合成修边线残片（`grave_discarded_line`）

仅实测收回或有凭证归属服务的废线残片。识别实际材料及下游流。未收磨屑按单独有据去向处理或披露未闭合差，不假设进入市政废物。实有且实质包装、废润滑油、除草剂残液及容器、电池按实际分流记录。

- 选定流：收集的废弃合成修边线残片
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_grave_discarded_line`
- 来源：waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation

## 7. 分配与共产品处理

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| a_direct | 已使用墓位及交叉的基础与增补作业 | 优先按唯一实物作业记录和实际服务墓位直接归属。分别记录基础及年约的墓位表面覆盖或逐次路线、实际面积、计划和相同装备作业。一项养护同时覆盖两者时，实有投入只计一次。单列实际额外交付作业并报告所纳入层级，不因第二张订单行新增油耗。 | waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |
| a_common | 共用运营区、过道、工时及需求 | 同一实物作业服务多墓位或其他功能时，按可证明的设备工时、归属养护面积乘互不重叠实做次序、实测运输任务或路线工量，在所有实际受服务者间分配，不重复工时。核实各共用区的通达及受益组，包括确实受服务的一般来访和独立安葬或园区作业。割草工量或植被不同时在组内采用相容分层。直接归属及共用总量互斥；客户费用不作因果度量。 | waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |
| a_life | 工具、机具、更换件与供应覆盖 | 每项经核资产的全覆盖负荷，以该组墓位年度实际作业或备勤占相容全服役寿命份额分配，分母含全部用途。维修及另有据组件或处理仅在未内含时分计。保留剩余寿命及预测不确定性，实际退役时累计全部份额对账为一。采用匹配供应套餐及未覆盖投入，或完整互斥重建。内部储能使用与充电分开。 | waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |
| a_incomplete | 延期、中断或永久失败年度作业 | 同一范围内墓位年度的重复纠正直接归原组。季外收尾若确属原周期，计入原周期且不另计年度。未完作业作为在制，不在报表截止遗失。永久终止负荷仅在有据常规因果关系且一次归属时可进入确实可比的已履行组，否则独立披露。不把另订的一次性工作并入年度组。 | waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_grave_mower_gasoline | care_plot_and_access | grave_mower_gasoline | 可追溯订单或供应商记录 | 燃料存货、发票、表计或校核补油、发动机及燃油等级、密度及任务运行或空转时长 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_grave_diesel_duty | care_plot_and_access | grave_diesel_duty | 可追溯订单或供应商记录 | 油料台账和采购、发动机或互斥工况及时间、密度或掺混、实有作业或空转和供应方覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_grave_grounds_electricity | care_plot_and_access | grave_grounds_electricity | 时段电表或匹配设备状态 | 仪表与期间、实际工具及充电器码、前后状态、功率工况及参考地点、全用户份额 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kWh | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_grave_water | care_plot_and_access | grave_water | 可追溯订单或供应商记录 | 水源与表计或组、覆盖作业及植被或墓位面积、单列回用或雨水供给、实测余量或出水 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | m³ | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_grave_mower_asset | care_plot_and_access | grave_mower_asset | 可追溯订单或供应商记录 | 装备类别及唯一记录、清单边界、作业与面积或路线、维修或替换、全用户寿命及退回 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_grave_trimmer_asset | care_plot_and_access | grave_trimmer_asset | 可追溯订单或供应商记录 | 实际机型及部件类别、实用和备勤、实际边缘及支持对象、维护及完整寿命 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_grave_tool_battery | care_plot_and_access | grave_tool_battery | 可追溯订单或供应商记录 | 电池技术或件数、分配充电或设备时间、额定及观测寿命、装配及处理覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 订单窗口与全用户寿命 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_grave_trimmer_line | care_plot_and_access | grave_trimmer_line | 可追溯订单或供应商记录 | 实际修边机及供线型、核实线材及实测存量或余量、磨损及去向 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_grave_herbicide_product | care_plot_and_access | grave_herbicide_product | 可追溯订单或供应商记录 | 获准商品与批次、活性成分标识及有据份额、实际配制施用退回量、实测面积天气及去向凭据 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_grave_operator_contractor | care_plot_and_access | grave_operator_contractor | 可追溯订单或供应商记录 | 委托范围与日志、完成日期及归属实测小时或口径、纳入排除条款及废物能源覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | h | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_grave_offsite_transport | care_plot_and_access | grave_offsite_transport | 可追溯订单或供应商记录 | 运输路线与实测逐段距离、实测载荷、承运及返程范围、装卸处理与车辆归属 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | t·km | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_grave_fossil_co2 | care_plot_and_access | grave_fossil_co2 | 可追溯订单或供应商记录 | 各发动机实耗燃油、运行或空转试机、核实因子及基准、化石或其他来源、边界及覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_completed_occupied_grave_year | close_plot_year | completed_occupied_grave_year | 可追溯订单或供应商记录 | 不透明墓位号、面积及实测作业、范围或层级、服务起止及闭合、未结事项和获准变更 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | 件 | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_grave_green_waste | close_plot_year | grave_green_waste | 可追溯订单或供应商记录 | 收集标识及毛净重或归属量、含水与路线、收货方及运输覆盖 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_grave_trimming_wood | close_plot_year | grave_trimming_wood | 可追溯订单或供应商记录 | 源作业和日期、湿干基准、实测质量及处理去向 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |
| cp_grave_discarded_line | close_plot_year | grave_discarded_line | 可追溯订单或供应商记录 | 已称收集余量、期间及工具、核实废物类型、实际交接及任何未闭合质量 | 将原始场址、活动或供应商测量与唯一订单及边界对账。 | kg | 每持续时段、活动或资产事件 | 有效服务边界，含所覆盖的收尾 | 实际服务场址、操作方或供应设施 | 每参考流 | 定时可追溯证据且不重叠 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_plot_year | 实际合格墓位年度及季节闭合 | 核对唯一已使用墓位多边形、实际十二个月、养护层级及各项到期或合理条件任务，以日志、面积凭据及获准调整证明完工。报表截止将期初未结活动连本期新作业扣期末仍未结活动，结转至最终完成或失败组一次。归属延迟至正确组且不另计件。预约及预付作业另列。 | cp_completed_occupied_grave_year、年度作业台账及实际层级或面积和工量及闭合凭据 | 按声明服务种类核实为正的合格墓位年度件数 | unsd-grave-care; waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |
| c_log_quantities | 装备、植被表面及实耗 | 为实际各任务或地块及时段创建唯一事件标识，负荷共用则作分配。按实用燃料与电力供应汇总隔离表差或实测功率乘工况时长。核平燃料购买、退回、库存变动及实测工量，并另外核算可充电电池能量，按匹配的已发布基准归属直接燃烧排放一次。用实测作业范围与次数核证实耗，不替代实耗。 | cp_grave_mower_gasoline、cp_grave_diesel_duty、cp_grave_grounds_electricity 及作业和表计日志 | 按实际载体和相容边界归属的实耗 | waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |
| c_material_fate | 有条件制剂、用水及植被去向 | 对实用制剂采用有据供给量和实际活性含量求成分质量；归稀释水为水供应，不把活性组分重计为第二项外购品。按实测或适用核实去向证据确定留存、分区室释放或收集残余，并披露未明份额。场地径流、土壤、水和空气不自动分配全剂量。将称量或实测收集植被与处理、场内留存对账，区分湿、干及混合流。无适用明确算法不计替代投入抵免。 | cp_grave_herbicide_product、cp_grave_water、cp_grave_green_waste、cp_grave_trimming_wood、现场去向及净测量 | 材料专属平衡及相符接收处理或区室 | waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |
| c_normalize | 互斥已闭合归属交换及完成产出 | 直接及共用或分组分配与去重后，各闭合量仅除一次同养护层级和范围内为正的合格已完成墓位年度件数。一项实测墓位年度采用已确定归属量。面积及实际作业模式作限定，并报模型化及缺失分配，不再隐含除以面积、次数或机具时间。 | 闭合量及共用和资产寿命记录、实际合格年度计数及实测墓位面积 | 每参考流归属交换量 | unsd-grave-care; waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_order | 实有运营方年度范围、履行及去重 | 保持基础、额外年约、单次及第三方独立记录，由实际任务或墓位及日期关联。按完工状态记录已做与应做、声明天气与通达异常及作业边界。公开频次或报价不能替代作业日志。 | 实测面积或地图及审计墓位登记、作业单、供应方范围、实际完工及闭合凭证 |
| q_plant | 不同装备、实际资源模式及季节 | 核实实装或实用机具、燃油或充电及场址供应方式。记录作业和备勤时间、负荷及天气；区分测量、模型系数和缺数据。不用另一公墓商业方案推定该处日常模式。 | 作业或季节分列实测量、库存、表计记录及对账、有据共用资产及预测 |
| q_waste | 条件作业和真实去向 | 核实有范围凭据的实际植被、授权制剂及废物交接和实测份额。场内保留、外部接收及未明的草屑分报。核实配方及实际处理，不编造使用、排放或统一处置。 | 场地观察、称量、审计接收或实际授权受理、配方和去向证据 |

## 9. 校验规则

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| v_scope | 产品、场址及实际完成期限 | 核查运营方已闭合的单处已使用实测墓位年度常规服务。查相容义务和层级、葬后或一次性工程和第三方供应边界、授权例外排除，以及匹配周期实有完工。 | unsd-grave-care; waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |
| v_balance | 边界重叠、实物耗用及全用途分摊 | 核查共用作业实例、实有受益者分母、设备使用及物料去向。核实全用途份额、充电与燃料闭合及互异材料流，不重计完整承包服务及其同一资源。未覆盖施肥、制剂、废物或其他实物交换若达实质则明列。 | waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |
| v_compare | 比较及非等效面积 | 仅比较声明实测养护面积与覆盖、实际频度或天气、共用过道职责、运输处理边界及运营作业实质相容的完整年度范围。层级根本不同或年度未完成时分层而不比较年度量。披露 UUID 与现场缺口。 | unsd-grave-care; waverley-annual-contract; waverley-baseline-and-separate-works; darlington-annual-operation |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 公墓运营方已完成一处已使用墓位年度养护的候选单元过程。 |
| downstream_use | 将已使用实测墓位的已完成常规年度养护关联至相符研究，不引入新安葬活动。 |
| required_metadata | 运营方与场址或面积、唯一已使用墓位、年度日期与作业完成及闭合、基础及额外层级、份额、资源去向凭证。 |
| required_quality_disclosure | 披露实测与分配资源、未完或改期作业、实际材料及去向、不确定性及核实的绑定边界。 |
| allowed_use | 声明面积及作业的一处既已占用养护墓位，由运营方实施的相容常规年度活动。 |
| excluded_use | 埋葬及安葬、火化、墓位权利、单独园艺及安装、葬后一次性翻修和无关服务。 |
| update_trigger | 实际养护覆盖范围、计划层级、设备、处理或运营方及供应方边界变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-grave-care | official_guidance | [联合国统计司，CPC 3.0 解释性说明，PDF 第533页，子类97310](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 纳入公墓及墓位养护，区分向公墓提供的园艺服务。该较窄路线仅覆盖运营方年养护。 |
| waverley-annual-contract | official_guidance | [Waverley Council，墓位护理养护申请 2026，PDF 第1–2页，年约、一次性服务及条款](https://www.waverley.nsw.gov.au/sites/default/files/2026-11/grave-care-maintenance-application-2026.pdf) | 确有提供的常规作业和条件除草，明确区分单次冲洗、栽植、回填及预付。所列频次、用量及费用限本场址且非默认。 |
| waverley-baseline-and-separate-works | official_guidance | [Waverley Council，公墓及纪念物维护，费用与服务及施工维护或修复申请](https://www.waverley.nsw.gov.au/cemeteries/cemetery-and-memorial-maintenance) | 基础养护包括过道及墓位表面。独立专项护理及核准石工作业分开。具体重叠须用实际逐项作业数据区分。 |
| darlington-annual-operation | official_guidance | [Darlington Borough Council，公墓，公墓维护、墓碑及纪念物与独立服务名录](https://www.darlington.gov.uk/births-deaths-and-marriages/cemeteries-and-crematorium/cemeteries/) | 运营方报告日常场地团队及在运墓位年约，可有不同选项。独立养护名录不证明范围内年度作业已交付。不采用其定额。 |
