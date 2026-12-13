---
pcr_id: pcr.community-social-and-personal-services.other-services.hairdressing-and-barbers-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 免洗统一长度电推剪理发服务

## 1. 范围与适用性

固定营业场所的理发师为一名就座顾客提供独立购买的干式剪发。前额、头顶、两侧及后部的头发使用同一约定标称长度的限位梳和同一刀头档位修剪。耳周和后颈允许使用同一电推剪清理边缘散发，保持约定区域的统一长度，且不增加剃刮。开剪前约定长度和头发修剪区域，记录推剪与限位梳组合、刀头档位，并在影响可比性时记录起始发长和覆盖情况。同一剪发可包含多次走刀。剪发、顾客确认及工位卫生复位均归属该服务。

联合国解释说明将剪发、洗发、造型、剃刮、须髯修剪及染发列入同一子类。BRUHN 的 Buzzer 实例展示了单独标价、理发师操作、单一限位梳的全头修剪，并另售须髯套餐。该页面证实剪发类型。研究须用实际工单和工位记录核实无捆绑洗发、湿式准备、吹干和须髯服务。各地卫生制度和废物处理方式按现场条件记录。Wahl 专业手册说明兼容机型可接电使用、充电并维护刀头润滑。俄亥俄州条款为电推剪、附件及围布接触和洗涤周转提供实例。研究按现场适用的卫生要求和实际机具说明作业。[unsd-cpc-ver3-explanatory-notes, bruhn-buzzer, wahl-professional-clipper-manual, ohio-equipment-sanitation, ohio-neck-protection]

本规则覆盖一档约定限位长度的全头基本修剪。排除单独用剪刀塑形的完整发型服务、渐层、裸刀头或剃刀剃刮、胡须修剪、洗剪套餐、染发、化学处理、单独造型、美容与美甲、假发生产、推剪零售、居家自剪和上门服务。场所兼营上述活动时须分开其负荷。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.other-services.hairdressing-and-barbers-services |
| classification_refs | CPC 3.0 97210 理发及理发师服务，较窄候选范围 |
| covered_products | 固定场所独立购买、为一名就座顾客以约定单一限位长度提供的免洗电推剪头发修剪 |
| excluded_products | 洗发或造型套餐、渐层、仅用剪刀或用剪刀塑形、剃刮、须髯、染色、美容、零售、自助及上门服务 |
| representative_product | 已验收的全头统一长度电推剪理发服务 |
| production_route | 工单及限位梳约定、干式带限位梳修剪、最终检查和交付、工位清洁、可复用器具与围布周转、残余物及其实际处理 |
| market_state | 理发工位已向顾客交付的完成服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在固定理发工位对一名就座顾客的约定全头区域完成一次免洗统一长度电推剪修剪 |
| How much | 一次已验收且已交付的理发服务 |
| How well | 所有约定区域采用记录的同一限位梳标称长度和刀头档位。按约定效果检查可见漏剪和不匀斑块，修整后记录顾客验收。局部磨损、发卷和手法可影响实际留发长度。另有长度检验约定时按已记录规则检查。 |
| How long or cycle | 自可归属的准备及接单至顾客验收和交付，并为该订单归集所需器具、围布和工位周转，即使顾客离开后才记录 |
| reference_flow_link | accepted_clipper_haircut |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的全头统一长度电推剪理发服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | 件 |
| 必需限定信息 | 固定场所与研究日期, 付费及免洗条件, 剪发区域及起始发长分组, 推剪型号, 限位梳标称长度 mm 与刀头档位, 接电或充电方式, 约定效果与最终验收, 顾客交付, 相关卫生复位记录, 围布卫生路径, 残余物收集及处理路径, 前景数据覆盖 |

在数据集元数据或参考流备注中声明限定信息。返修后验收的服务仍只计一次。限位设定或起始发长影响作业或交付质量时，应将不同条件分开比较。参考数量不以价格、分钟、碎发质量或顾客进店人数计。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_accepted_cuts | accepted_clipper_haircut | 物品数量 | 件 | 关联工单能够证明免洗范围和最终验收、交付，且可将必要周转关联到该工单或有日期的同批记录时计一件。补剪、仅预约或失败订单不增加产出。 |
| measure_wall_energy | cut_grid_power, hygiene_grid_power, laundry_grid_power, shared_grid_power | 能量 | kWh | 以供电侧累计电量为准。使用其他能量单位时仅作一次明确换算。铭牌功率和电池容量不代替实测交流输入电量。 |
| distinguish_material_bases | paper_neck_strip, hair_clippings, mixed_cutting_waste, spent_neck_strip, cape_laundry_service | 质量 | kg | 按已声明的含水和状态条件计量实际交付或收集的净质量。委外洗涤工作量用干净干燥围布当量，并另记录润湿或沾污。按条计的纸质颈围须用同批实物称重换算。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 一位顾客已下单并以可剪的干发到达，接受约定的统一长度剪发。发生的服务方工单准备、专用工位布置和可归属物料计入。 |
| starting_condition_role | 头发是顾客已具备的物理条件。经修剪且收集为废物的部分据实测量。 |
| product_classification_scope | 独立购买的固定场所免洗带限位梳全头剪发 |
| recursive_input_rule | 将电、水、实际物资及包装、可复用设备、洗涤和处置连接到适用的供应商或前景过程。同一外购或处理量在共享活动中只沿一条路径计入。 |
| upstream_dataset_requirement | 地区电网与公用事业、到场能源、耗材和包装规格与配方、实际资产型号或有据替代及废物接收路线应匹配现场和研究期。 |
| disclosure | 记录场所和订单组、限位和区域条件、卫生实践、资产寿命、废物边界及所有上游数据缺口、截断和排除。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_route | clipper_cut | 使用可单独识别和收费的全头干式理发。确认服务方在该工单未洗湿顾客头发，并剔除任何捆绑护理。 | unsd-cpc-ver3-explanatory-notes, bruhn-buzzer |
| boundary_delivery | clipper_cut, station_turnover | 从工单准备或专用工位布置开始，记录顾客最终验收及交付。归集准备、补剪和必要工位复位，至验收、交付及相应卫生结单的最迟时点。顾客可先于复位离开。批量围布洗涤、资产退役和废物处理可在其他场所或较晚发生，仍作为关联支持过程计入。 | bruhn-buzzer, ohio-equipment-sanitation, ohio-neck-protection |
| boundary_hygiene | station_turnover, cape_laundry | 按当地和设备专用制度清除碎发、清洁及消毒相应部件、隔离围布并恢复器具可用状态。俄亥俄州条款提供当地实例，所引 Wahl 机具说明禁止浸泡。须将允许的操作和研究场所实际机具对应。免洗剪发仍计卫生资源。 | ohio-equipment-sanitation, ohio-neck-protection, wahl-professional-clipper-manual |
| boundary_upstream_and_exclusions | 研究边界 | 计前景理发、上游物资及能源与其运输、归属的设备及废物运输处理。顾客头发生长、家庭护理、往返固定场所及员工通勤在边界外。若截断一般建筑基础设施，须单列且说明重要性。计量现场照明、通风等可归属运行。 | pef-multifunctionality |
| boundary_incident | clipper_cut, station_turnover | 异常或受污染废物按现场制度记录并隔离。合格范围内工单的失败尝试仍计所耗资源，事故废物另按记录的独立路径结案。超出普通清洁碎发边界且数量显著的路径交案例审查。 | ohio-equipment-sanitation |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `clipper_cut` | 干式推剪及顾客验收 | required | 记录工单范围、推剪实际工况、限位设置、补剪、验收及交付。 | 参考服务交付 | 每参考流 |
| `station_turnover` | 器具卫生、工位复位及残余物流向 | required | 将复位和废物记录关联到服务或已核对的同批服务组。 | 卫生及残余物管理 | 每参考流 |
| `cape_laundry` | 可复用围布洗涤 | conditional | 计入现场可洗织物护理实测份额或经核的委外洗涤服务当量。 | 复用织物卫生保障 | 每参考流 |
| `assets_support` | 复用资产及共享运行 | required | 计实际所需工具、家具、更换部件和设施运行份额。 | 作业资产及公用工程 | 每参考流 |

下列卡片列出代表交换。仅按实际发生的条件采用各行，并按来源和流向确认实际单一交换。

### 过程：干式推剪及顾客验收（`clipper_cut`）

#### 输入

##### 产品流

###### 推剪运行与充电用到场电网电力（`cut_grid_power`）

使用电网供电时计。计量接电运行、充电和相关待机的交流输入电量。电池放电是内部传递。润滑时运行推剪的用电计入此表或单独划入周转一次。

- 选定流：推剪运行与充电用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_cut_power 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_cut_power`
- 来源：`wahl-professional-clipper-manual`

###### 单次使用纸质颈围（`paper_neck_strip`）

仅在用作围布隔离件时计。称量实际使用的干净颈围，或按同批物件实测净质量以条数换算。实际运输包装另列一次。

- 选定流：单次使用纸质颈围
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_strip_in 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_strip_in`
- 来源：`ohio-neck-protection`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

###### 已验收的全头统一长度电推剪理发服务（`accepted_clipper_haircut`）

每一适用工单的最终顾客验收和交付只计一次，并关联所需器具、围布和工位记录。产出为实际交付的理发服务。

- 选定流：已验收的全头统一长度电推剪理发服务
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_orders`
- 来源：`bruhn-buzzer`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

### 过程：器具卫生、工位复位及残余物流向（`station_turnover`）

#### 输入

##### 产品流

###### 工位卫生周转用到场电网电力（`hygiene_grid_power`）

实际使用电动清洁等复位作业且未计入剪发、洗衣及场所用电时，单计可归属电量。含实际清洁设备运行和可归属待机。

- 选定流：工位卫生周转用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_hygiene_power 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_hygiene_power`
- 来源：`ohio-equipment-sanitation`

###### 商品电推剪刀头润滑油（`blade_oil`）

按机具认可的实际润滑油配方建模。对计量区间领用量扣除未用退回量，并核对擦拭带出或留在机具的油量。不假定滴重或用量。

- 选定流：商品电推剪刀头润滑油
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_oil 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_oil`
- 来源：`wahl-professional-clipper-manual`

###### 即用型水基推剪表面消毒剂（`clipper_disinfectant`）

仅在实际使用且符合当地和设备要求时采用该形态。计量所施用配方净质量，扣除容器。实际用到其他配方时另立卡片并记录成分与残余去向。不套用俄亥俄州实例的药剂用途或剂量。

- 选定流：即用型水基推剪表面消毒剂
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_disinfectant 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_disinfectant`
- 来源：`ohio-equipment-sanitation`

###### 工作人员手卫生用液体皂（`liquid_hand_soap`）

计归属所需洗手周期实际领用的液体皂。其他允许使用的手卫生配方按产品独列，并追踪物理去向。

- 选定流：工作人员手卫生用液体皂
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_hand_soap 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_hand_soap`

###### 卫生清洁用自来水（`hygiene_water`）

实际使用时计公共供水中的工位与洗手用水，以及允许清洁可拆器具的水量。另记录单独热水能耗。该计量份额排除围布洗涤水。

- 选定流：卫生清洁用自来水
- 流属性/单位：体积 / m3
- 数量规则：依据 cp_clean_water 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_clean_water`
- 来源：`ohio-equipment-sanitation`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

该过程组若有实测交换，须逐一按实际流记录。

##### 废物流

###### 单独收集的清洁头部碎发（`hair_clippings`）

仅用于作为独立流持有、交接称量的碎发。记录收集状态净质量、容器皮重、含水基准、异常隔离及实际接收方。普通废物收集不计替代产品收益。

- 选定流：单独收集的清洁头部碎发
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_hair 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_hair`
- 来源：`ohio-equipment-sanitation`

###### 单独丢弃的废纸质颈围（`spent_neck_strip`）

单独交接时按收集含水状态称量废颈围净质量。记录处置路径及与领用干质量的差异。混合箱交接的纸条已包含在相应混合质量中。

- 选定流：单独丢弃的废纸质颈围
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_strip_out 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_strip_out`
- 来源：`ohio-neck-protection`

###### 送处理的理发工位混合干式废屑（`mixed_cutting_waste`）

用于实际混合箱废物，包括投该箱的碎发、纸条或擦拭材料。混合废物净质量称一次。记录材料组成与去向，各组成不另作已转移的输出。

- 选定流：送处理的理发工位混合干式废屑
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_mixed 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_mixed`
- 来源：`ohio-equipment-sanitation`

###### 排入管网的工位卫生废水（`hygiene_effluent`）

计实际进入管网的冲洗和洗手废水。实测水量与留存、蒸发及单独转运液体核对。无流向证据时不将消毒剂、润滑油或化学残余归入污水。

- 选定流：排入管网的工位卫生废水
- 流属性/单位：体积 / m3
- 数量规则：依据 cp_clean_drain 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_clean_drain`

###### 单独收集的废推剪消毒溶液（`spent_chemical`）

发生委外独立收集时，称量该化学废物，关联当地承运方、废物分类和接收方。实际走其他路径的液体按其路径单列。

- 选定流：单独收集的废推剪消毒溶液
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_spent_chemical 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_spent_chemical`
- 来源：`ohio-equipment-sanitation`

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

### 过程：可复用围布洗涤（`cape_laundry`）

#### 输入

##### 产品流

###### 外购可复用理发围布洗涤服务（`cape_laundry_service`）

按清洁干燥织物基准计每参考流的实际委外洗涤围布工作量，并关联供应方运输、洗涤和干燥数据。供应清单已含的同批洗涤负荷不再计入自洗。

- 选定流：外购可复用理发围布洗涤服务
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_laundry_vendor 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_laundry_vendor`
- 来源：`ohio-neck-protection`

###### 场内围布洗涤与干燥用到场电网电力（`laundry_grid_power`）

场内洗涤按完整周期计量，含实际使用的电热水和电干燥。非电热源按实供载体单列。晾干须记录实际干燥方式及如有的送风电量。

- 选定流：场内围布洗涤与干燥用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_laundry_energy 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_laundry_energy`
- 来源：`ohio-neck-protection`

###### 场内围布洗涤用自来水（`laundry_water`）

场内洗涤时计该周期实际取水。在纺织品工艺可比时，以实测干质量在该洗涤负载中分配整周期。

- 选定流：场内围布洗涤用自来水
- 流属性/单位：体积 / m3
- 数量规则：依据 cp_laundry_water 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_laundry_water`
- 来源：`ohio-neck-protection`

###### 围布洗涤用外购配方洗涤剂（`laundry_detergent`）

记录场内洗涤的实购配方及投料质量。体积投料以有出处的产品密度换算。其他配方按不同产品另立交换。

- 选定流：围布洗涤用外购配方洗涤剂
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_laundry_dose 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_laundry_dose`
- 来源：`ohio-neck-protection`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

该过程组若有实测交换，须逐一按实际流记录。

##### 废物流

###### 排入管网的场内围布洗涤废水（`laundry_effluent`）

记录实际进入管网的洗涤及漂洗水，并核对织物带水、干燥损失和其他出口。显著的化学品和固体按观测去向归集。

- 选定流：排入管网的场内围布洗涤废水
- 流属性/单位：体积 / m3
- 数量规则：依据 cp_laundry_drain 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_laundry_drain`

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

### 过程：复用资产及共享运行（`assets_support`）

#### 输入

##### 产品流

###### 按交付配置的专业电推剪（`clipper_asset`）

用可归属带负载时长与同口径寿命工况之比计整机份额。随原机交付的附件、刀头及集成电池随整机计算。注明排除件，更换件另计。

- 选定流：按交付配置的专业电推剪
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_clipper_life 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_clipper_life`
- 来源：`wahl-professional-clipper-manual`; `pef-multifunctionality`

###### 更换用电推剪限位梳（`replacement_guard`）

在原机套装外采购时，按每型号实际使用至淘汰或磨损更换的次数分配。一单使用一把并不等于耗用一件。

- 选定流：更换用电推剪限位梳
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_guard_life 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_guard_life`
- 来源：`pef-multifunctionality`

###### 更换用电推剪刀组（`replacement_blade`）

对独立采购更换的刀组，以同一带负载口径的实际刀头运行时间分配有据寿命。已随原机计算的刀头从该更换行排除。

- 选定流：更换用电推剪刀组
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_blade_life 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_blade_life`
- 来源：`wahl-professional-clipper-manual`; `pef-multifunctionality`

###### 可复用织物剪发围布（`cape_asset`）

以归属围布使用次数占同口径有据寿命使用次数的比例分配制造。单独披露实际洗涤及其份额。资产模型未含退役时另计。

- 选定流：可复用织物剪发围布
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_cape_life 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_cape_life`
- 来源：`ohio-neck-protection`; `pef-multifunctionality`

###### 干式理发椅（`chair_asset`）

跨服务共用时，按占椅时长相对于寿命内同口径占椅时长分配。实际用电的座椅另记录运行电量。

- 选定流：干式理发椅
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_chair_life 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_chair_life`
- 来源：`pef-multifunctionality`

###### 理发场所共享运行用到场电网电力（`shared_grid_power`）

先以剪发、洗涤和复位分表核对，再计归属的场所公用电力余额。优先按回路或区域细分，余量按有记录的实际物理驱动分配。

- 选定流：理发场所共享运行用到场电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_site_energy 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_site_energy`
- 来源：`pef-multifunctionality`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

该过程组若有实测交换，须逐一按实际流记录。

##### 废物流

###### 整体退役的专业电推剪（`retired_clipper`）

仅在所用资本清单未计此次退役交换时使用。记录整机状态、内置电池情况、净质量及实际接收方。连接实际返还或电气废物路线处理。独立更换电池仅据合格维修记录核算。

- 选定流：整体退役的专业电推剪
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_clipper_waste 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_clipper_waste`
- 来源：`wahl-professional-clipper-manual`

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

## 7. 分配与联产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocate_orders | 适用工单及已结案同批服务 | 可行时将实测量直归工单。达到约定完成检查才计一次服务。补剪回归原工单。对已发生准备或剪发的适用失败或取消单，将耗用归同场所、同路线、可比的订单组。零负荷取消仍留活动台账。有据试验、无有效顾客工单的培训及其他服务路线另分。 | pef-multifunctionality |
| allocate_shared | 共享公用工程、设备及环境调节 | 先分回路和分区，再用实测物理关系分配共有余量。例如可比局部照明用占椅分钟，同一且均匀送风区可用送风面积小时。计归属的开业、复位和待机。各分配份额加披露的未分配余额与电表或采购总量核对。预约价格和通用人次份额不能替代物理关系。 | pef-multifunctionality |
| allocate_charge | 接电及无线推剪 | 使用交流侧实测取电，含损耗及待机。可分会话时直接归集。多工单共用一次充电时，以实测设备工况或对该机型已验证的带负载时间与电池消耗关系分配。跨期充电用充电会话号和期初、期末电池状态接续，或选择充电平衡的订单组。不可归集电量单列。 | wahl-professional-clipper-manual, pef-multifunctionality |
| allocate_assets | 推剪套件、替换件、座椅和围布 | 每类资产按服务负荷除以可比寿命负荷。推剪和更换刀头采用带负载时间，限位梳和围布用实际使用次数，理发椅用占用时间，分子与完整寿命记录口径一致。可用退役、维修历史或可核额定工况并匹配实际使用；不完整历史须披露情景不确定性。全寿命累加当量与投用件数核对，包括有记录的更换件及单独电池。 | wahl-professional-clipper-manual, ohio-neck-protection, pef-multifunctionality |
| allocate_cape | 实测洗涤负载与围布使用 | 记录实际卫生周期及其关联工单组。相同处理条件的混合织物负载，按净干织物质量将每次洗涤和干燥负荷分配给各围布，再关联其距上次周转的实际用次。工艺或负载特性不同时，应按程序细分或测量经验证的物理关系。委外洗涤每批只走一个供应路径，记录所含运输及处理。 | ohio-neck-protection, pef-multifunctionality |
| allocate_waste | 废屑、清洁与资产退役 | 按净实物流量追溯接收方，区分独立称量流和实际混合交接。普通弃发不计回收抵扣，不预设接收端技术。另签合同回收并形成产品或市场联产品时审查不同边界和守恒分配。即使缺乏处理数据，仍须记录实际去向。 | ohio-equipment-sanitation, wahl-professional-clipper-manual, pef-multifunctionality |

## 8. 前景数据采集、计算与质量规则

采用核对过的场所订单组，覆盖工单及其关联使用、清洁和补货。保留期初和期末未结案、库存及未归属实测量。用抽样测量推计总量时，披露抽样工况、时间覆盖、不确定性、仪器限度及共享池推计是否与电表和账单验证。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_cut_power` | `clipper_cut` | 推剪运行与充电用到场电网电力 | 计量和设备日志 | 插座和设备及会话编号、起止电量、接电方式、运转时间、前后荷电状态 | 用经校分表并将区间关联工具和工单。覆盖实际充电、待机和通电维护，核对共享充电期间。 | kWh | 逐会话 | 覆盖各推剪工况与充电跨期 | 推剪插座或充电回路 | 每参考流 | 电表曲线、工单和复位关联及充电闭合记录 |
| `cp_strip_in` | `clipper_cut` | 单次使用纸质颈围 | 物料领用与去皮称量 | 货号、状态、领退数量、单件质量、纸质组成、包装 | 称干净实际物料，核对领用减未拆退回，或按同批实测单重将件数换算。 | kg | 逐单或逐批领用 | 相应已结订单组和库存期 | 干式理发工位 | 每参考流 | 领用核对、批号、秤校准 |
| `cp_orders` | `clipper_cut` | 已验收的全头统一长度电推剪理发服务 | 工单与验收 | 订单号、免洗路线、起始发长组、目标长度和设定、区域、尝试、通过或失败、交付、复位链接、时点 | 用匿名接单、完成及验收、顾客交付及复位记录关联至唯一工单。分出取消、失败与未结案。 | item | 逐单及结案 | 全工单结案周期及跨期关联 | 适用工位及可比路线组 | 每参考流 | 有日期验收、交付及复位记录或订单组号 |
| `cp_hygiene_power` | `station_turnover` | 工位卫生周转用到场电网电力 | 分表和复位日志 | 清洁设备、运行待机区间、电表覆盖、关联剪发及洗涤表 | 取独立交流计量或按同步设备测量细分回路，核对无重复。 | kWh | 逐次复位或计量窗 | 完整工位复位及公用工程核对期 | 复位设备或回路 | 每参考流 | 分表曲线、复位台账及无重叠核对 |
| `cp_oil` | `station_turnover` | 商品电推剪刀头润滑油 | 库存和称重投料 | 油品货号和形态、前后质量、投料事件、未用退回、擦除余量 | 称配发或领用量并核对观测维护区间净用量。显著时另记擦去及留存。 | kg | 逐记录润滑区间 | 覆盖批量维护及跨期 | 被维护推剪 | 每参考流 | 配方、实测净消耗及维护记录 |
| `cp_disinfectant` | `station_turnover` | 即用型水基推剪表面消毒剂 | 配方与净施用记录 | 品牌标签、活性成分和浓度、适用工具、实投质量、保留和转移份额 | 称实际配方净用量；必要时以产品密度换算计量体积。查允许做法及残余实际去向。 | kg | 逐卫生批次或采样窗 | 覆盖完整清洁消毒周期 | 所辖工具或接触表面 | 每参考流 | 标签、机具相容性及仪表或秤校验 |
| `cp_hand_soap` | `station_turnover` | 工作人员手卫生用液体皂 | 耗材领用及瓶称重 | 产品及批号、瓶质量、关联卫生周期、补货和退回 | 称对应瓶前后净含量，或核对相应洗手活动的净消耗。 | kg | 逐班或卫生批 | 代表性工作负荷与实际使用核对 | 服务于适用工位的卫生点 | 每参考流 | 瓶装库存和现场归属记录 |
| `cp_clean_water` | `station_turnover` | 卫生清洁用自来水 | 用水计量 | 供水源和水表、读数区间、清洁和洗手活动、分计洗涤用水 | 直接计量，或按现场出水设定用已测流量与可查用水时长求量。核对实用量与热水投入。 | m3 | 逐活动或有记录的批次 | 计量期与复位记录相接 | 员工卫生及工位设备用水点 | 每参考流 | 水表校验、供水及排水记录 |
| `cp_hair` | `station_turnover` | 单独收集的清洁头部碎发 | 净废物质量及交接记录 | 碎发流编号、含水、皮重、净重、接收人及异常 | 单独收集清洁碎发，用经校去皮秤称量。净量关联收集订单组及可核交接。 | kg | 逐独立收集桶或交接 | 收集批次和期初期末库存 | 独立流内来自理发椅、地面及刀头的碎发 | 每参考流 | 照片或分拣记录；已转运时附处置凭单 |
| `cp_strip_out` | `station_turnover` | 单独丢弃的废纸质颈围 | 净废物称量及交接凭据 | 颈围来源批、废态、皮重、周次及接收方 | 按去皮批称独立丢弃颈围。核对含水等增量及随混合废物交接的颈围。 | kg | 逐独立追踪的废物批 | 匹配废物与领用周期 | 仅独立废纸质颈围流 | 每参考流 | 容器号、实际交接凭据和净称重记录 |
| `cp_mixed` | `station_turnover` | 送处理的理发工位混合干式废屑 | 废物质量、组成和交接 | 容器、混合状态及组成、皮重、接收方和目的地 | 按一条混合流实测净质量。组分分拣估计与垃圾箱样本核对并留核对记录。 | kg | 逐次收集或处理方载荷 | 收集及库存期 | 适用工位混合容器份额 | 每参考流 | 称重单、流向联单及无重复组分核对 |
| `cp_clean_drain` | `station_turnover` | 排入管网的工位卫生废水 | 废水计量和去向 | 进水、排水及其他出路、留存体积、管网关联及单独废物 | 可用时测排水，否则以流量实测并核对有据损耗、库存及独立交接。核实实际管网路线。 | m3 | 逐清洗复位周期或用水窗 | 覆盖相关清洁变体 | 仅卫生管网排口 | 每参考流 | 平衡、去向核实和对应水量时间窗 |
| `cp_spent_chemical` | `station_turnover` | 单独收集的废推剪消毒溶液 | 危废分类及交接称重 | 废配方、隔离、去皮质量、贮存、承运与接收方 | 称文档所列处理服务实接收的独立废消毒剂，核对库存及其他去向。 | kg | 逐批交接 | 覆盖计量订单组间贮存与取件 | 仅单独液体流 | 每参考流 | 质量、废物分类及凭单 |
| `cp_laundry_vendor` | `cape_laundry` | 外购可复用理发围布洗涤服务 | 供应工量及采购记录 | 批号、围布件数及净干质量、已含工序、运输、覆盖 | 将供应商交付、回收和店方使用关联。以实测干围布组合核实质量基准，并与账单口径核对。 | kg | 逐委外批 | 对应取回及围布使用期 | 委外洗涤服务及经核运输边界 | 每参考流 | 返还台账、账单、供应清单和已含工序 |
| `cp_laundry_energy` | `cape_laundry` | 场内围布洗涤与干燥用到场电网电力 | 周期计量及负载登记 | 洗涤干燥周期、载荷干质量、分计热源干燥能耗、分配 | 附分表计设备完整周期，含实际加热、干燥和归属待机；作物理分配，避免场所余量再计。 | kWh | 逐场内周期 | 覆盖代表性程序及干燥设定 | 场内洗涤和干燥设备 | 每参考流 | 周期台账、表计、匹配织物质量及能量边界 |
| `cp_laundry_water` | `cape_laundry` | 场内围布洗涤用自来水 | 洗涤周期水表和台账 | 批及程序、周期水量、负载干重、循环和分表 | 实测场内洗涤和漂洗周期净取水并用经核负载关系分配。 | m3 | 逐场内周期 | 实际抽样程序及全周期 | 场内洗涤供水入口 | 每参考流 | 水表、洗涤周期及关联围布批 |
| `cp_laundry_dose` | `cape_laundry` | 围布洗涤用外购配方洗涤剂 | 洗涤剂消耗记录 | 产品和浓度、投料质量或体积、密度及织物负载 | 测量实际批次净投料，核对库存并审查该产品体积换算。 | kg | 逐场内批或经核投料器区间 | 覆盖各记录洗涤工况 | 实际场内洗涤程序 | 每参考流 | 供应标签、密度方法和剂量核对 |
| `cp_laundry_drain` | `cape_laundry` | 排入管网的场内围布洗涤废水 | 洗衣废水及排放台账 | 取水、排水及排口、干负载、留存与蒸发 | 测入管网排水或用与实际洗涤和干燥周期匹配的有据水平衡。 | m3 | 逐场内周期或计量样本 | 覆盖主要程序和处置路径 | 场内洗涤排水口 | 每参考流 | 配对水量和实际排水流向凭据 |
| `cp_clipper_life` | `assets_support` | 按交付配置的专业电推剪 | 资产及工况历史 | 序列号、套件清单、采购、带负载分钟、维修、退役、寿命分钟 | 将设备时长与工单匹配，用可比维护和退役样本确定寿命负荷。 | item | 逐使用、维护及退役 | 实际用时历史及寿命估计期 | 服务于适用工单的专业推剪套件 | 每参考流 | 资产库存、维修及工况，有无重复部件核对 |
| `cp_guard_life` | `assets_support` | 更换用电推剪限位梳 | 附件领用及使用历史 | 限位梳型号、采购阶段、用次、磨损更换及退役 | 对原机配置外独立采购的限位梳用已追踪使用和寿命用次。 | item | 逐使用周期及更换 | 按型号和使用寿命核对次数 | 有关工位的更换限位梳 | 每参考流 | 采购及资产维护台账 |
| `cp_blade_life` | `assets_support` | 更换用电推剪刀组 | 更换刀组及运行历史 | 刀组型号、原厂套件状态、装配日期、带负载时长、更换及处置 | 每一独立采购刀头投入后记实测带负载时长。与同口径实测寿命或透明情景匹配。 | item | 逐安装、使用窗及退役 | 装配刀头寿命及归属工单期 | 实际更换刀组 | 每参考流 | 采购、安装及退役刀组记录 |
| `cp_cape_life` | `assets_support` | 可复用织物剪发围布 | 围布库存与使用 | 围布材质及使用事件、周期、损失、退役、寿命用次 | 追踪围布池投用和退役。以同一条件匹配台账使用量和实测退役。 | item | 逐使用及更新周期 | 完整围布批次或披露寿命估计 | 仅可复用围布 | 每参考流 | 标记围布台账及退役记录 |
| `cp_chair_life` | `assets_support` | 干式理发椅 | 座椅台账与占用 | 理发椅识别、各服务型占用、维修、寿命和处置 | 记录实际服务占椅分钟，对同类家具用同口径寿命占用定义。 | item | 逐服务及资产评估 | 代表运行及使用寿命记录 | 适用场所的实际理发椅 | 每参考流 | 实用验证的排程、维修及处置 |
| `cp_site_energy` | `assets_support` | 理发场所共享运行用到场电网电力 | 公用工程与共享物理驱动台账 | 账单和回路、房间负荷、占用面积时间、分表重叠及其他活动 | 整场总取得量与分表负荷核对，再实测共享余额的特定物理口径。 | kWh | 逐账单期附工况观测 | 覆盖可比班次及场所季节负荷变化 | 共享设施及回路区域 | 每参考流 | 账单、已校分表及已核生产份额 |
| `cp_clipper_waste` | `assets_support` | 整体退役的专业电推剪 | 退役及接收凭证 | 资产号和净重、内置电池状态、实际接收方 | 将称量的整机退役净重与资产和接收方核对。在上游已计的重复量剔除。 | kg | 逐退役事件 | 覆盖实绩，或只在有据时关联退役情景 | 供应数据未含的机具退役边界 | 每参考流 | 回收凭证、资产审核和处理合同 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| accepted_order_count | accepted_clipper_haircut | N 为同组已结案、适用且经核验收和交付的唯一理发工单数。有效工单仅归一组。N 为零则不能给出归一化数据集。 | 关联工单、验收状态、交付和可追溯周转 | N 件验收服务 | bruhn-buzzer |
| exchange_per_service | 所有清单行 | 非参考交换以已结案订单组的直接归属总量加合理分配额之和除以 N。计有据的同类失败尝试。分开排除、未分配和跨期量，分配前核对实测总量。 | 具有单位和起止记录的归属交换量、N | 每参考流的交换数量 | pef-multifunctionality |
| shared_resource_fraction | cut_grid_power, hygiene_grid_power, laundry_grid_power, shared_grid_power | 先直接细分，再将每个共享源实测总量乘以同一计量期内适用物理驱动量占全部受用方驱动量的份额。所得量仅归一化一次。驱动总量须为正。 | 实测余额与匹配物理驱动记录 | 适用订单组的能量和活动总量 | pef-multifunctionality |
| equipment_life_fraction | clipper_asset, replacement_guard, replacement_blade, cape_asset, chair_asset | 逐设备以适用工况实绩除以同口径寿命总工况。加总各资产当量份额并按结案组归一化。退役负担的分配与所用资产寿命处理一致，并记录上游是否已经包含。 | 工况实绩及可比寿命工况、资产清单、N | 每参考流资产当量 | wahl-professional-clipper-manual, pef-multifunctionality |
| divide_laundry_batch | cape_laundry_service, laundry_grid_power, laundry_water, laundry_detergent, laundry_effluent | 可比时用适用的织物干质量除以本批可比织物总干质量，分摊该批各项投入产出。各围布续按实际支持的使用次数归属。同批只走一个交付路径。 | 批总量、干质量、洗涤来源和关联围布用次 | 用于服务归一化的适用批量 | ohio-neck-protection, pef-multifunctionality |
| route_mass_and_water | hair_clippings, spent_neck_strip, mixed_cutting_waste, hygiene_effluent, laundry_effluent, spent_chemical | 核对期初存量加记录产生量等于期末存量、对外交接、有据留存及物理损失之和。明确含水和包装皮重。作为混合废物处理的材料只计入该实测交接。采用实际体积基准，若只有废物质量则记录换算密度。 | 净称量、水表时间窗、实际流向、带水及固体记录 | 各流向核实量及处理交换 | ohio-equipment-sanitation, ohio-neck-protection |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| quality_scope | 服务订单组 | 按干式路线、显著时的起始发长组、约定限位及刀头档位、覆盖区域和约定效果构成可比组。实例排程和价格不作为工程数据。 | 服务排期、工单及有文档验收 |
| quality_power | 机具与场所 | 记录电网区域、到场 kWh、电表精度、所覆盖工作循环、充电跨期和共表。适用时测试未计量及共享负荷敏感度，未有据前保留未归属余额。 | 供电账单、表计校准、充电和回路重叠检验 |
| quality_waste | 各类残余物 | 按去向分别保留净交换身份和实际观测状态。仅有混合容器重量时，开展短期去皮分拣称量。披露未收集碎发、含水差异、实际化学排放及处理缺口，不能设为零。 | 称量、分拣观察、运输及污水记录 |
| quality_life | 耐用资本和例行卫生 | 保留供应边界、运行维修历史。查原机套件、更换、修理和废物分摊。洗涤实绩与资产制造独立记录。 | 资产历史、物料标签、周期记录、寿命和退役证据 |
| quality_coverage | 全部清单 | 适用驱动量与交换逐项标记为实测、已连接、有据零、不属本路线或缺失。空白视为缺失。若真实耗材、热量、大气排放、废液、采购、包装或运输显著而代表卡未列，须逐物理流补立单一交换，连接前披露缺口。 | 计量采购资料、物理核对及敏感性检验 |

## 9. 验证规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| verify_output | accepted_clipper_haircut | 未有至少一次唯一、适用、验收且已交付，并能归属卫生复位的理发时，拒绝归一结果。排除洗剪套餐、多限位长度、须髯作业和重复产出。 | unsd-cpc-ver3-explanatory-notes, bruhn-buzzer |
| verify_cohort | clipper_cut, station_turnover, cape_laundry | 核对期初期末、失败、补剪、完成服务、清洁及供应商批次。待验收或待交付不产生参考产出。为每单及其负荷指定最终唯一订单组。 | pef-multifunctionality |
| verify_utility | cut_grid_power, hygiene_grid_power, laundry_grid_power, shared_grid_power | 核表计边界、周期、路线及分配份额。交流侧用电只计一次，确认电池放电、场所余额和委外洗涤未重复计电。 | wahl-professional-clipper-manual, pef-multifunctionality |
| verify_residuals | station_turnover, cape_laundry, assets_support | 核实际独立及混合交接平衡与有效的管网或处理出口。核实实用产品、允许清洁方式、废物类和处置路线。直接排放去向或量未明须标记。 | ohio-equipment-sanitation, ohio-neck-protection, wahl-professional-clipper-manual |
| verify_lifetime | assets_support | 要求服务份额非负、寿命分母适用且为正、套件边界可追溯、具有机型寿命资料或披露情景依据。核对合理退役并防重复计资本或终末处理。 | wahl-professional-clipper-manual, pef-multifunctionality |
| verify_precision | 交换台账及情景 | 保留不确定性、缺项及未分配余量。比较以等效服务范围和覆盖为前提。实测揭示重要漏列变体或损失时交研究审查。 | pef-multifunctionality |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一件前景免洗统一长度电推剪理发服务及关联支持过程 |
| downstream_use | 建模有记录的固定场所理发作业，并在匹配质量和系统边界时比较等效服务 |
| allowed_use | 同类免洗付费全头剪发，具备可追溯验收、交付、卫生结单及场所和上游过程记录 |
| excluded_use | 理发行业均值、洗护造型套餐、独立须髯剃刮、推剪制造、零售或合规认证用途 |
| required_metadata | 参考流限定、活动和现场周期、物理驱动及分配、废物流向、身份和计量未解项 |
| required_quality_disclosure | 电表和秤计量覆盖、失败与未结案工单、设备范围和寿命、洗涤及处理匹配、截断及不确定性 |
| update_trigger | 验收服务条件、器具及充电、卫生与围布管理、实际接收路线、单位或共享分配口径变更 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-ver3-explanatory-notes | official_guidance | 联合国统计司《CPC 3.0 解释说明》，2025 年 6 月 30 日，PDF 第 532 页，子类 97210 和 97220。 https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 剪发、洗发、造型、剃刮、须髯修剪、染发及相邻美容服务分类范围。 |
| bruhn-buzzer | literature | BRUHN Barbershop 的 Buzzer，服务内容、工位流程及须髯同次预约常见问答。 https://www.bruhn.nl/en/services/buzzer | 一项全头付费电推剪案例及独立须髯服务。各研究另核实际免洗状态和实物量。 |
| wahl-professional-clipper-manual | handbook | Wahl Professional《Cord/Cordless Lithium-Ion Clipper》，PDF 第 1 页，推剪用法、电池充电、刀头维护润滑及推剪处置与回收。 https://www.wahlpro.com/amfile/file/download/file/3381/product/4975/ | 实例专业机型的两种供电、刀头润滑及整机或内置电池退役分界。不提供默认用电、寿命或用量。 |
| ohio-equipment-sanitation | standard | 美国俄亥俄州行政法规则 4713-15-15，2022 年 5 月 30 日生效，PDF 第 1 页 (A)、(D)、(E) 段。 https://codes.ohio.gov/assets/laws/administrative-code/authenticated/4713/0/15/4713-15-15_20220530.pdf | 当地器具说明、适用电动机具附件及清洁工具去屑清洁后消毒的实例。 |
| ohio-neck-protection | standard | 美国俄亥俄州行政法规则 4713-15-05，2026 年 1 月 1 日生效，PDF 第 1 页正文。 https://codes.ohio.gov/assets/laws/administrative-code/authenticated/4713/0/15/4713-15-05_20260101.pdf | 围布遮护、与皮肤接触及洗涤、独立颈围隔离的当地实例。无洗涤用量或他地通用做法。 |
| pef-multifunctionality | method_factor | 欧盟委员会建议 (EU) 2021/2279 校正合并版，附件 I §4.5，PDF 第 87–88 页。 https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | 细分及按物理关系分配的层级。现场剪发、器具及洗涤的分配依据仍需证实。 |
