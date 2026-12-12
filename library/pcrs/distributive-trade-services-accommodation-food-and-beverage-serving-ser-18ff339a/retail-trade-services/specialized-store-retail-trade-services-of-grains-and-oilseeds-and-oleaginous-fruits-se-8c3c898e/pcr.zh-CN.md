---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-grains-and-oilseeds-and-oleaginous-fruits-se-8c3c898e
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 专门门店原装整袋全燕麦马饲料柜台零售服务


## 1. 范围与适用性

本范围为专门实体门店柜台零售实际同质原装全燕麦马饲料袋的有界增量服务。scope_gate至digital_method固定全部接纳、验收、状态及强制补全条件。商业来源不是已核当地交易或批次。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-grains-and-oilseeds-and-oleaginous-fruits-se-8c3c898e |
| classification_refs | CPC3.0 62211；谷物/动物饲料专门零售的子集，不是整叶 |
| covered_products | 符合scope_gate的原厂密封整袋单一原料Avena sativa整粒燕麦马饲料专门柜台服务；品牌和袋容量为配置参数 |
| excluded_products | 其他谷物/油籽/种子/饲料；种子用途；食品；轧碎/压片燕麦；开袋/分装销售；批发；网购/提货交易 |
| representative_product | KBC Quality Sourced Whole Oats - 50 lbs、SKU61-608T仅为商业证据案例，不是准入条件或数量默认值；各厂家/批次均须具备自身scope_gate证据 |
| production_route | 接收；完整袋常温干燥货架存放；现场柜台购买；最终验收；退回/损失 |
| market_state | 实际原装封袋；实测水分及生物状态，不假定惰性 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 一袋合格原装袋的柜台零售服务 |
| 数量要求 | 一个最终验收有效不同原袋的服务 |
| 性能要求 | 按service_gate核实实际批次、整粒状态、标签、装量、水分和供货验收规格 |
| 使用寿命或周期 | 从接收到最终顾客验收，后续退回修正原池 |
| reference_flow_link | service_out |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一袋最终验收有效全燕麦马饲料原装袋的柜台零售服务 |
| Reference flow property | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| 必需限定信息 | 专门门店及柜台交易; SKU和物种; 实际配方与批次; 整粒状态; 包装BOM和封口; 湿装量及水分; 验收规格; 池/截止; W/I责任; 部分核心及补全状态 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_basis | service_out; failed_original; supplier_return; retained_failure | 物品数量 | Item(s) | service_out每参考流1 Item(s)；failed_original为整原袋数量，supplier_return为实际唯一签署移动事件数量，retained_failure为截止独立完整原袋状态数量；各按calc_goods/physical_ledger，不能互换或当新增制造。 |
| energy_basis | electricity | 净热值 | MJ | 电表kWh按3.6 MJ/kWh转换，先来源归属再E/Q。 |
| carrier_mass | feed_waste | 质量 | kg | 实际湿态完整载体净重，不标为干燕麦质量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际接收原装合格供货袋 |
| starting_condition_role | 零售服务gate；供应商发运制造与强制F入境分离 |
| product_classification_scope | CPC62211内较窄全燕麦马饲料专门柜台路线 |
| recursive_input_rule | 不以递归服务替代商品；实际W/I输入独立识别 |
| upstream_dataset_requirement | 发运完整原件W_j与独立入境I_j按当前独热状态归属；电力与实际模块按固定方法。增量零售仅失败原件W_F/I_F，成功W_S/I_S仅另声明GOODS。 |
| disclosure | 部分增量核心；待核身份/现场数量/provider/生物来源阻断完整声明 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail |只接纳有店员/店主协助顾客现场选购、柜台付款的马饲料专门实体零售门店，对象限定为同质实际单一原料Avena sativa整粒燕麦马饲料原装整袋。依UN组622核验狭窄相关商品范围及店员/店主协助，采用有日期的门店业态/部门记录、交易和验收、供货标签、Avena sativa物种、马饲料用途、实际批次及已核验无添加剂/防腐剂、未压片未轧碎的整粒状态、袋封口/内衬/标签/物料清单及接收状态。供货网页仅证明商业候选；网购、预约提货、批发、混合非专门门店、种子/发芽用途、人类食品及加工混合饲料均不属本路线。证据未核实即阻断适用性，不编当前当地库存或纯燕麦组成。 本常温路线还要求有证据证明全期间全部直接及共享服务区域（包括房东服务、闭店时段、临时和备用配置）均无供热、供冷、固定燃烧或制冷剂设备。核验现场设备清单、房东服务合同/记录及各期间检查记录；未知不按0。任何发生须先评审实际原子卡及固定数量/归属方法才能适用，现有power_method仅覆盖电力，不宣称其他公用工程完整。 本可复用类别排除压片、轧碎、制粒、混合及人类食品/种子用途燕麦，不规定品牌、SKU或标称袋装量。其他厂家若谷粒/状态/路线符合准入类别，采用相同固定方法并提供自身g、实测量和来源向量。采集前按厂家/场址/地区、物种/品种、谷粒/壳及清选/调质状态、原料/添加剂声明、批次、包装材质/内衬/封口/标签、实测净湿装量/水分、储存与验收规格定义配置g。任何添加剂或混合饲料配方均不属本单一原料类别。逐g采集实际供应放行/标签、批次身份、包装BOM及接收/验收观察证据；商业案例不能证明其他批次的上述信息。按g、来源版本和期间分别保留原件计数Q、S/F/T/O、实际来源W/I、生物通量、运输及共享服务，不将不同装量的原袋直接平均，也不用50磅替代实际质量。各层内采用现有固定采集/分配/归一化方法；跨层汇总须以实际总量除以同一最终有效服务计数一次并披露构成。类别证据未知则阻断适用性，数量未知仍为缺失。 | un-cpc62211; un-cpc622; kbc-whole-oats |
| service_gate | service_out | 起点为零售商实际验收入库；终点为顾客对同一原装完整袋的书面验收，批次/日期清晰，申报配方、实际净装量以及记录的水分/质量状态已核验。采用供货批次验收规格与实际经过验证的抽样/检测方法，不编数值限值。饲喂、动物营养结果与未来货架寿命保证不属于服务。Q为截止日最终有效验收的不同original_bag_ID数。即使无实物退回，撤销验收也移除该ID；验收仍有效的单纯财务调整不移除。转售、重复结账、内部转移不再产生第二次最终服务。保留事件原日期，后续修正替换原归属方/池/版本。 |  |
| pool_gate | retail | 预先固定期间、地域、相同配方/包装配置，所有失败、闲置、闭店日批次均纳入同池。保留零销售批次；Q=0时整池不可归一化。不得仅选成功日抹去损失。异质袋不能用质量或价格折算服务数量。 |  |
| goods_responsibility | failed_original | 每完整原件j保留供应商发运W_j（实际谷物/清选/无添加剂调质及完整原袋制造/包装），并独立保留实际入境至接收I_j。捆绑provider必须核实阶段分离。其当前责任为独热状态：S_j+F_j+T_j+O_j=1，各值0或1；S=最终有效原袋，F=最终失败/破损/牺牲检测或有事件证明丢失的完整原件，T=完整转移且有具名延续责任，O=待定。状态修正替换每个原归属/池/版本，不累加旧状态。N_F=sum F_j为整袋；failed_original=N_F/Q仅展开一次mean_W_F=sum(F_j*W_j)/N_F，独立I_F=sum(F_j*I_j)经freight_completion纳入一次。N_F=0须有不存在证据且不计算均值。成功W_S/I_S绝不进入增量零售，包括补全后的增量足迹。仅另行明确声明GOODS商品系统时，在其自身边界加入sum(S_j*W_j)/Q及sum(S_j*I_j)/Q一次并去重。原袋自然水分/呼吸收缩而最终仍有效时仍为S，GOODS持完整发运W_j/I_j；零售持实际装卸和外部通量。湿/干实物损失不得拆分完整组合向量。开袋/分流商品须先评审实际分离谷物/包装来源向量及带类型Product卡，不用任意共同份额。供应商退回T延续不能创造新实物交换或制造输入。 |  |
| physical_ledger | supplier_return; retained_failure; feed_waste | 分别保留带类型商品账u=count_bags、wet_feed_kg、packaging_kg。逐u：predicted_close_u=open_u+received_u+actual_customer_returns_u+actual_supplier_returns_u+internal_in_u-internal_out_u-gross_customer_handover_u-signed_supplier_handover_u-condemned_u-sacrificed_u-confirmed_missing_u+delta_u。整店汇总用共同transfer_ID抵消internal_in/out。delta_count=0；delta_pack=实测包装状态质量变化（未知不能为0）；delta_feed=按moisture_method实测同批水分/干态质量变化，排除单列移出/取样。condemned与sacrificed为互斥完整原件商品转待处置事件，牺牲后不再从商品扣一次取样。待处置废物predicted_close_kg=open_kg+实际报废/牺牲载体kg+returned_consignment_kg-actual_dispatch_kg-confirmed_missing_waste_kg+measured_delta_held_kg；内部废物转移抵消；measured_delta_held_kg为实际待处置载体湿状态变化，排除外运/退回/样品移出，缺实测状态证据仍未知。破坏样品实际保管/移出留在待处置或实际样品移出去向，新增该实际实测终端项一次。residual_u=observed_close_u-predicted_close_u：正为多余，负为短缺；有事件证据的确认丢失与未解释有符号残差分开。调查且不截零。无移动验收编辑不改任何库存。supplier_return按唯一(original_bag_ID,真实签署handover_event_ID)对逐真实原袋移动仅计一次，同件重复真实移动可再计但不创造W_j。retained_failure为截止时最终外部完整失败保管的不同原件ID，是库存状态输出，不是再一次移动。 |  |
| waste_boundary | feed_waste | M_W=sum实际最终完全处理、具有匹配完整载体完整处理provider的唯一carrier_ID/state_ID净kg，每个最终载体仅计一次。feed_waste数量M_W/Q使用此最终同状态处理交接边界。直接联单净称排除外部运输容器，不再扣库存、组成或原来源份额。实际完整载体含原饲料及袋，不再输出一次组成废物。全部外运尝试/退回（含同载体重复移动）仅为保管QA量。拒收/收到/部分处理不是完整处理；freight_completion保留实际失败/退回运输及部分处理来源向量，改变状态须先有实际原子卡方能完整。仅状态的接收修正替换记录，不产生移动。待处置/确认丢失废物不是虚构处理输出。 |  |
| biological_completion | co2_air; oxygen_air; water_air; condensate | 水执行moisture_method，CO2、O2和H2O实际量执行biology_method，覆盖全部实际库存暴露。整谷具活性，原封不证明无菌、恒水分或零呼吸。记录批次/物种/配方、时间、温湿度、虫/霉/热/气味及供货验收/到期标准。相对供货标准实际变化须观察，不编数值限值。未经评审路线扩展，不接纳现场干燥/熏蒸/制冷/清洗/开袋销售。自然收缩不拆W_j，goods_responsibility控制原来源独热状态。测量/可辨识性未知阻断完整性。仅科学数据采集仪器制造作为数据获取开销排除，实际门店生产设备/公用工程仍纳入。 |  |
| module_completion | retail |部分核心须补实际入境/退回/失败/部分处理运输及来源，建筑/货架/推车/结账/实际生产设备制造安装、运行、维护报废，数字/耗材及生物载体。完整增量零售加入这些模块及失败原件W/I一次，绝不加入成功S制造/入境。额外实际交换采用带类型原子卡、单过程协议视图、source_ID/阶段/事件及下列固定方法；缺模块即不完整。发生/不存在需实际检查/记录，不以空白或未知0替代。全部实际模块闭合前不能声明完整零售。 供热/供冷/固定燃烧/制冷剂设备另受scope_gate全期间及全部共享区域不存在的适用性证据门约束，不以电力模块代替。 |  |
| module_math | all inventory rows | 按确切交换/属性/单位保留原来源X或已归一化z及原D0。仅归一化模式恢复X=z*D0，原始模式X不变。来源先归实测联单再归实际原件/资产归属一次，执行freight_completion或相关固定方法。去除精确source_ID/阶段/事件/版本重叠。仅相同交换/属性/单位的兼容原始分子相加，最终除Q一次。已显示除Q的卡须先恢复来源原始分子再汇总。原接收/背景状态修订替换全部关联原池/版本贡献，不添加第二份。来源阶段、分母或覆盖未知阻断完整性。 |  |
| asset_method | retail | 对实际完整型号/BOM资产k，测每历史受益方暴露e_h：建筑/货架=服务面积×时间，推车/结账/电动设备=设备保留时间。暂定f_h,V=e_actual_h/L_expected,V，制造/安装归属=W_asset*f_h,V。每次寿命修订用W_asset*e_actual_h/L_new,V替换每个历史A_h,V，将delta_h=A_new-A_old记回原归属/池/版本，不重启制造。退役时E=sum_all历史e_actual_h，最终f_h=e_actual_h/E，替换每个旧f_h,V并核对份额和1，含闭店/失败/闲置受益方。实际维修事件来源、资产运输/报废来源各有独立向量；全资产事件按同一最终全历史f_h分配；实测独占维修事件受益方按实际事件保留时间/全部事件时间分配并记录范围，覆盖变化时最终历史修正。不用退役当期剩余捷径。运行执行power_method，不再乘制造份额。终端整设备净称已排除拆出件；直接净称与BOM重建互斥。完整载体净kg*最终f_h一次，不再乘制造份额；完整合同provider须确切型号/单位/D0/阶段排除并移除匹配重复。 |  |
| digital_method | retail | 网络/来源区间：R_b=X_sourceh*(endpoint_reserved_sec_b/all_endpoint_reserved_sec)，X_sourceh为实际区间来源小时乘已核每来源小时向量，全部端点含闲置/失败保留。购物篮/管理事件e：R_b=X_event_e*processing_sec_b/sum_all_processing_sec_e。拍摄c：冻结g_cb=实际互斥受益方视野面积×时长/sum_all_footprint_area*time，按时间戳拍摄含空置保留；R_capture_b=sum_c实际每拍摄向量_c*g_cb，核实来源单位和原D0。不从存储总量推拍摄生产。存储区间t：仅存储X_storage_t按实际bytes_c*retention_h_ct/sum_all(bytes*retention_h)归拍摄c，再按冻结g_cb归原b一次。每source_ID的直接每拍摄存储测量与汇总byte*time模式互斥。后续保留不改拍摄生产或原映射。保留拍摄/来源/存储ID及版本、全部受益方及正实测分母；来源不可分解或映射未知阻断完整性。 |  |
| moisture_method | failed_original; co2_air; oxygen_air; water_air; condensate | 采用烘箱转移库仑卡尔费休水分测定，不采用干燥失重。对每实际批次/状态/接收/退回/截止分层，随机选择有记录的不同牺牲原袋，校准称完整毛kg，回收称完整实际袋体/封口/内衬/标签皮kg及其水分状态；以实测皮重分布不确定度推得匹配未开袋净装量。密闭均化代表湿饲料，称独立密闭等分样；烘箱转移蒸气入库仑池。w=(titrated_water_kg-matched_empty_vial_water_kg)/aliquot_wet_kg，仅扣空白一次。按有记录的逐步烘箱温度扫描至释水平台、证明无分解/挥发干扰、认证水回收与基质加标/重复不确定度固定温度；保留实际扫描台阶、选温、终点时间、终点漂移准则与验证，不设默认参数。水物种专属性及代表性通过后方可用，否则未知。D=wet_feed_kg*(1-w)，不是调理质量。每牺牲袋整原件归F；样品及余料载体各保留实际去向/数量一次。接收/截止破坏样为不同配对分层，不重用已消耗等分样；以实际配对/回收/不确定度将批次/时段实测毛重变化和水测定映射到delta_feed，不推断室外气体。 |  |
| power_method | electricity | E=3.6*(K_direct+sum K_active*d_active_b/all_d_active+sum K_idle*d_reserved_b/all_d_reserved+sum K_fixed*a_time_b/all_a_time)。K为实际互斥kWh来源池。先直接计量回路；活跃可变设备池按实测活跃事件设备秒；闲置设备池按实测设备保留秒，含失败/空置保留；固定设施池按实测服务面积×时间。实际来源分类/回路图在分配前固定池，不重分类选方便driver。必须有已知正的全部受益方分母及完整来源对账，含闲置/闭店/零销售期。全部driver为0时保留完整来源为待解，直到有据确定实际保留受益方，不删除。仅实际包含分表才能从总表扣，不扣互斥独立表。 |  |
| freight_completion | retail | 逐实际载货段l：activity_tkm_l=sum(consignment_gross_kg_l/1000*distance_km_l)，排车辆皮重；套核实匹配每tkm载货段provider向量。逐实际空驶段：vehicle_km_l*provider_empty_per_vehiclekm。逐发动机运转原地闲置区间：idle_h_l*provider_idle_per_vehicleh。alpha_empty_or_idle_c=reserved_vehicle_capacity_duration_c/all_reserved_vehicle_capacity_duration；R_c=R_source*alpha_c一次，再R_j=R_c*consignment_to_original_share_j一次。三范围互斥；实际完整provider已含某观察到空驶/闲置阶段时保留合同并移除确切重复来源，不删除实物证据。仅实际质量运能约束成立时，载货来源向量R_l按m_c*d_l/sum_all(m*d_l)分到联单c；容积运能约束则须采用实际占载容积×距离及匹配provider运能基准，由车辆载单固定，不留建模者选择。约束/正的全部受益方分母/provider范围未知即不完整。空驶/闲置按全部因果运输受益方实测保留车辆运能×时长归属，含失败/未用保留，来源->联单份额和1。随后联单->原件j按实际同质袋gross_j/sum_all_gross；混合维度载荷使用同一已证占用运能基准。载体、联单、原件ID分别保留。原I_j按goods_responsibility独热：I_F零售一次，I_S仅GOODS，I_T延续接收方，I_O待定。零售发起退回/失败行程按原服务归属一次，不论S/F/T；资产运输按asset_method寿命受益方；部分处理原始来源向量按实际联单/provider数量归原载体归属一次。所有失败/重复真实行程保留测量，即使没有最终处理。 |  |
| consumable_method | retail |每实际纸/清洁剂/容器来源s分别保留发运实际完整物件/配方W_s、入境I_s、自身kg或完整容器数量的实测接收G_s及持续source_portion_ID。纸首次使用事件j含互斥实际行矩形（含失败/空白行）及仅位于矩形外的独占/共享空白裁切区；归属纸来源kg_j=actual_used_net_paperkg_j*area_bj/all_area_j，全部面积核对实际纸。实际芯/外包另列，涂层仍属纸。清洁剂首次领用sourcekg_bj=实测原配方领用kg_j*actual_cleaned_area_bj/all_cleaned_area_j；使用前损失为独立实测来源kg，按实际保留储存面积×时间池归属。冲洗水/污垢不是原配方kg。来源状态unused_sealed/opened_residue/solution/film/tool/held_waste及累计最终输出均为互斥当前原来源份额；每转态替换，sum_current+sum_final=original_received，未知不重归一化。首次用及使用前损失制造/入境按G_b/G_s归属一次；后续冲洗/膜/工具转移保留原归属，不再计W/I。每完整一次性原容器有独立实际数量和完整袋体/封口/内衬/标签BOM；W_container/I_container随实际首次开封受益事件按清洁面积份额（纸容器按实际纸首次用事件份额），不按配方kg比例。可重复用容器执行asset_method。实际完整服务合同仅在核实同完整物件/范围/单位/D0并去阶段/事件重叠后替代组件。每实际载体外运/处理执行waste_boundary；载体内原来源kg、完整湿载体kg及provider联单kg不同。完整前新增按这些固定协议的实际带类型原子行，不用未定义耗材选择器。 对每container_ID，first_open_event_ID与before_first_open_loss_event_ID互斥。完整一次性原容器在首次开封前丢失/破损时，将其完整W_container/I_container按实际预留储存受益方份额reserved_storage_area_time_b/all_reserved_storage_area_time归属一次，正的全部受益方分母和事件证据须核实；已首次使用后的损坏保留原归属，只记录实际载体/处理，不再创造制造或入境。每容器当前container_owner_state及版本替换历史，制造/入境仅归属一次，未决容器保留待定而非0。 |  |
| biology_method | co2_air; oxygen_air; water_air; condensate |固定全暴露模式，不做抽样箱体外推：逐实际原袋记录进/出/时间/批次/状态，在两个互不重叠的控制体nested（袋库存、其空气及其捕集储）与room_only（仅其余室内空气、捕集和液体储）测全部实际库存小时，所选外边界为两者并集对实际室外的边界，覆盖接收/存放/交付/退回/截止及实际留存失败/待处置废物至最终移出的保管期。空档或围护温湿压/处理改变而不代表实际库存即阻断完整性。实测校准绝对干气质量流kg/h和CO2/O2物种质量分数，并按实际温压湿度及验证校准测H2O湿度对应水kg/h；湿转干仅用实测水一次，species_i_kg_h=drygas_kg_h*dry_species_massfraction_i；waterkg_h=measured_wetgas_kg_h-measured_drygas_kg_h，不是干气物种分数。覆盖全部进/出/漏路径及初末空气、捕集物种、完整凝结水/液体储量。匹配空袋库存对照保留相同气路及实测空白流量/状态，不假定0。i=CO2/O2/H2O：J_nested_loaded_i=sum_out kg_h-sum_in kg_h；J_nested_empty_i由独立匹配空对照同样计算。内部产生G_i=integral(J_nested_loaded_i-J_nested_empty_i)dt+nested_delta_air_i+nested_delta_capture_i+nested_nonair_to_room_i-room_only_nonair_to_nested_i+nested_nonair_to_exterior_i-exterior_nonair_to_nested_i；nested各储量/非空气跨界项均载样减匹配空白一次，绝不再扣。证实耗氧时为-G_O2。逐实测实际库存区间仅积分duration_h一次；袋集合按实际original_ID和实测完整库存小时映射，不按数量/质量放大或再乘停留时间。内部G不是外部排放。另独立测实际室内/室外外边界绝对物种/示踪通量y及空气/捕集/液体储项；冻结全部实际独立来源剖面A与协方差C，用x=(A^T C^-1 A)^-1 A^T C^-1 y，验证满秩/条件数/回收。来源向量含实际非商品来源、背景和完整路线；仅形成y时扣匹配外部仪器空白一次，实际环境背景在实测A来源列表示，绝不从x再扣嵌套空对照或环境背景。实际谷物来源外部有符号空气量Exterior_i=sum区间x_grain*实测species_to_tracer_i*duration_h，以向室外为正。外部非空气净移出outer_nonair_net_export_i=nested_nonair_to_exterior_i+room_only_nonair_to_exterior_i-exterior_nonair_to_nested_i-exterior_nonair_to_room_only_i。独立并集QA以分别实测且经匹配反事实/来源分解的nested和room_only储量及非空气流，定义grain_attributed_union_delta_stock_i和grain_attributed_outer_nonair_net_export_i。G_i中的nested项已含一次匹配空白修正，不得再扣。room_only储量和外部非空气流须用独立来源观察与同一已验证来源归属排除已识别环境背景/非谷物贡献，不能直接使用室内总储量或编造零。以相同起止库存队列核对G_i=Exterior_i+grain_attributed_union_delta_stock_i+grain_attributed_outer_nonair_net_export_i，统一为kg物种；更早/更晚队列存量须显式结转。储量/输出来源归属不可识别则闭合仍不完整，不得拟合储量项强行满足等式。nested与room_only储量互斥，按internal_transfer_ID记录两侧相同内部转移并相消；仅穿越所选并集外边界才是外部export，内部捕集转移不是外部移出。此式仅独立QA，不从实测Exterior_i再扣任何nested或room_only储量/捕集，不能再次扣内层capture。实际凝结水及捕集完整载体不再计大气H2O。Exterior_CO2>0时C_ENV=Exterior_CO2，Exterior_H2O>0时H_ENV=Exterior_H2O；证实Exterior_O2<0时O_ENV=-Exterior_O2为正环境资源输入，不能当未解负排放。CO2/H2O实际反向吸收或氧实际外排需另经评审方向匹配基本流卡；不可识别/未测通量保持未知，不截零或自动信用。所有常数/测定关系/储修正实测，不设默认生理率。 捕集内部转移仅改两个互斥控制体所属储量，不同时记外部export或泄漏。凝结水载体全湿kg与其中水物种kg分开；condensate_water_fraction采用该液体基质独立库仑KF加标/空白验证，水物种输出=实测载体kg*实测water_fraction一次，绝不再套配方份额；sampling/stock和最终处理净kg分开。 |  |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 原袋专门柜台零售 | required | 仅scope_gate核实后 | 部分增量服务 | service_out |

### 过程：原袋零售 (`retail`)

#### 输入

##### 产品流

###### 门店电表处交流电 (`electricity`)

本零售池实际输入电能，保留失败与闲置保留期。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: E/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: cp_power

###### 归属失败商品的全燕麦马饲料原装完整袋 (`failed_original`)

完整失败原袋制造背景耦合，不是第二次实物接收。N_F整原袋/Q乘mean_W_F一次，I_F经freight_completion独立一次；不含成功S。

- 选定流: 归属失败商品的全燕麦马饲料原装完整袋
- 流属性 / 单位: 物品数量 / Item(s)
- 数量规则: N_F/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: cp_goods

##### 基本流

###### 从外部环境空气吸收的氧 (`oxygen_air`)

实测外部环境氧资源输入，不是购入氧/空气产品，也不是从室内消耗推断环境吸收。

- 选定流：氧气 `e2fb04b0-6555-11dd-ad8b-0800200c9a66`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: O_ENV/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: cp_biology

#### 输出

##### 产品流

###### 一袋最终验收有效全燕麦马饲料原装袋的柜台零售服务 (`service_out`)

一项已定义服务，不是商品生产、袋质量或营养结果。

- 选定流: 一袋最终验收有效全燕麦马饲料原装袋的柜台零售服务
- 流属性 / 单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: cp_goods

###### 实际退回供应商的完整全燕麦马饲料原装袋 (`supplier_return`)

按实际唯一签署handover_event_ID计真实完整袋移动，同原件重复真实移动可再计但不创造W_j/I_j；无移动编辑不计。

- 选定流: 实际退回供应商的完整全燕麦马饲料原装袋
- 流属性 / 单位: 物品数量 / Item(s)
- 数量规则: N_T/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: cp_goods

###### 验收失败后外部留存的完整全燕麦马饲料原装袋 (`retained_failure`)

截止时实际不同原件的外部完整失败库存状态，不是新增移动；验收失败不自动为门店废物。记录接收方、状态和W_j/I_j归属。

- 选定流: 验收失败后外部留存的完整全燕麦马饲料原装袋
- 流属性 / 单位: 物品数量 / Item(s)
- 数量规则: N_R/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: cp_goods

##### 废物流

###### 含原包装的湿态废弃完整全燕麦饲料袋 (`feed_waste`)

唯一同状态实际最终完全处理完整载体净kg，并有匹配完整处理provider。全部外运/退回仅库存QA，实际失败运输/部分处理另按固定模块归属。

- 选定流: 含原包装的湿态废弃完整全燕麦饲料袋
- 流属性 / 单位: 质量 / kg
- 数量规则: M_W/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: cp_waste

##### 基本流

###### 库存全燕麦饲料转移至外部空气的二氧化碳 (`co2_air`)

实测实际外边界可归属CO2质量，仅内部箱体产生并非外部转移；绑定前核实实际来源/区室。

- 选定流: 库存全燕麦饲料转移至外部空气的二氧化碳
- 流属性 / 单位: 质量 / kg
- 数量规则: C_ENV/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: cp_biology

##### 基本流

###### 库存全燕麦饲料转移至外部空气的水蒸气 (`water_air`)

仅实测空气中外部水质量，实际捕集凝结水/储量排除一次，不从湿失重推断。

- 选定流：水蒸气 `fe0acd60-3ddc-11dd-ac04-0050c2490048`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: H_ENV/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: cp_biology

##### 废物流

###### 全燕麦库存空气捕集的完整液态凝结水载体 (`condensate`)

含捕集物的实际完整湿液体载体，按匹配载体/provider的唯一最终完全处理净kg。产生/待处置储量另作QA，不虚构外运；不再输出内含水基本流。

- 选定流: 全燕麦库存空气捕集的完整液态凝结水载体
- 流属性 / 单位: 质量 / kg
- 数量规则: L_ENV/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: cp_biology

## 7. 分配与副产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| alloc_fixed | all inventory rows | 先直接细分，再按power_method、freight_completion、asset_method、digital_method、consumable_method固定driver，保留完整原来源及原归属。所有实测正分母含全部受益方/空置/失败。未知不为0、不重归一化掩盖。原件责任仅当前独热S/F/T/O；物理移交流不创造W/I，实际增量零售不含成功商品W_S/I_S。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | service_out; failed_original; supplier_return; retained_failure | 原袋状态及带类型实物账 | original_bag_ID; supplier_label; species; formulation; lot; gross_kg; bag_tare_kg; wet_feed_kg; packaging_kg; water_fraction; assay_ID; sample_ID; sacrifice_ID; open_u; received_u; actual_customer_returns_u; actual_supplier_returns_u; internal_in_u; internal_out_u; transfer_ID; gross_customer_handover_u; signed_supplier_handover_u; handover_event_ID; condemned_u; sacrificed_u; confirmed_missing_u; delta_u; observed_close_u; final_custody; recipient; acceptance_ID; status; cutoff; S_j; F_j; T_j; O_j; W_j; I_j; owner_pool_version | 逐接收/移动/转态/截止扫描原件及独立事件ID；按goods_responsibility、physical_ledger、calc_goods测count/湿饲料kg/包装kg，确认丢失须事件证据。水/皮重另按cp_moisture。验收编辑不创造移动，当前独热状态替换历史。 | Item(s); kg | 每事件/区间及截止 | 完整原历史及全池 | 实际全部来源及受益方 | 每参考流 | 原合同/记录、校准、状态替换与完整对账 |
| cp_power | retail | electricity | 互斥电源分池账 | K_direct; K_active; K_idle; K_fixed; d_active_b; all_d_active; d_reserved_b; all_d_reserved; a_time_b; all_a_time; meter_ID; circuit_boundary; source_ID; timestamp; Q; owner_pool_version | 校准表及回路图固定direct/active/idle/fixed分池；采实测事件设备秒、保留设备秒、服务面积×时间和全部受益方，执行power_method，未知不0。 | kWh; s; m2*h | 每事件/区间及截止 | 完整原历史及全池 | 实际全部来源及受益方 | 每参考流 | 原合同/记录、校准、状态替换与完整对账 |
| cp_waste | retail | feed_waste | 唯一最终完整处理及实物保管账 | carrier_ID; state_ID; consignment_ID; attempt_ID; original_bag_ID; actual_dispatch_kg; returned_consignment_kg; unique_final_treated_net_kg; provider_scope; full_treatment_completion; open_kg; condemnation_carrier_kg; sacrifice_carrier_kg; sample_removal_kg; observed_close_kg; confirmed_missing_waste_kg; measured_delta_held_kg; recipient; timestamp; owner_pool_version | 逐实际外运/退回称匹配皮重净kg，记录carrier/state/consignment/attemptID及完整处理证据。按waste_boundary/calc_waste，仅唯一最终完全处理净kg为M_W；所有移动用于physical_ledger且确认丢失另列。 | kg | 每事件/区间及截止 | 完整原历史及全池 | 实际全部来源及受益方 | 每参考流 | 原合同/记录、校准、状态替换与完整对账 |
| cp_completion | retail | electricity; failed_original; service_out; supplier_return; retained_failure; feed_waste | 原来源及固定模块账 |source_ID; source_version; stage; event_ID; owner_pool_version; unit; property; X; z; D0; Q; consignment_ID; carrier_ID; original_bag_ID; asset_ID; distance_km_l; loaded_gross_kg; vehicle_km_l; idle_h_l; provider_loaded_per_tkm; provider_empty_per_vehiclekm; provider_idle_per_vehicleh; capacity_binding; occupied_capacity; all_occupied_capacity; reserved_vehicle_capacity_duration; all_reserved_vehicle_capacity_duration; source_to_consignment_share; consignment_to_original_share; e_actual_h; L_expected; E_all_actual; A_old; A_new; delta_h; source_hours; endpoint_reserved_sec_b; all_endpoint_reserved_sec; processing_sec_b; all_processing_sec; capture_ID; footprint_area_time_b; all_footprint_area_time; g_cb; actual_per_capture_vector; bytes_c; retention_h_ct; all_bytes_time; G_s; source_portion_ID; original_formulation_withdrawal_kg; actual_cleaned_area_b; all_cleaned_area; actual_used_net_paperkg; line_area_b; all_line_blank_cut_area; first_open_event_ID; original_container_count; pre_use_loss_kg; unused_sealed; opened_residue; solution; film; tool; held_waste; cumulative_final_exports; presence_record; container_ID; first_open_event_ID; before_first_open_loss_event_ID; container_owner_state; reserved_storage_area_time_b; all_reserved_storage_area_time; whole_period_climate_absence_evidence; all_direct_shared_service_areas; landlord_service_record; closed_temporary_standby_record; heating_cooling_combustion_refrigerant_inspection | 逐来源/区间/事件实采带类型向量、合同、原分母、全部受益方和driver；执行module_math、freight_completion、asset_method、digital_method、consumable_method及calc_completion，不留后续自由选。 | kg; MJ; tkm; vehiclekm; vehicleh; h; s; m2*h; byte*h | 每事件/区间及截止 | 完整原历史及全池 | 实际全部来源及受益方 | 每参考流 | 原合同/记录、校准、状态替换与完整对账 |
| cp_moisture | retail | failed_original; co2_air; oxygen_air; water_air; condensate | 水专属烘箱库仑卡尔费休及配对分层 | source_ID; source_version; stage; event_ID; owner_pool_version; unit; property; X; z; D0; Q; lot; state; receiving_return_cutoff_stratum; selection_frame; random_selection_record; independent_sacrificial_original_ID; sample_ID; paired_stratum_ID; gross_kg; recovered_complete_tare_kg; tare_moisture_state; tare_distribution_uncertainty; wet_feed_kg; sealed_aliquot_wet_kg; titrated_water_kg; matched_empty_vial_water_kg; oven_scan_steps; chosen_oven_temperature; time_to_endpoint; endpoint_drift_criterion; certified_water_recovery; matrix_spike; replicate_uncertainty; interference_validation; sample_recovery; water_fraction; D; delta_feed; actual_sample_destination | 逐批次/接收/退回/截止执行moisture_method；独立随机牺牲袋/等分样、实际温度扫描、空白一次、回收/干扰/终点验证；不套干燥失重或标称量。 | kg; water mass fraction | 每实际批次/状态/分层 | 全池及配对实际时段 | 实际批次及独立实验样 | 每参考流 | 皮重/称量校准、KF水专属验证、实采随机框及全部样品去向 |
| cp_biology | retail | co2_air; oxygen_air; water_air; condensate | 全暴露CO2/O2/H2O及实际外部控制体账 | source_ID; source_version; stage; event_ID; owner_pool_version; unit; property; X; z; D0; Q; original_bag_ID; actual_stock_set_ID; custody_interval_ID; entry_time; exit_time; duration_h; nested_control_volume_ID; room_only_control_volume_ID; selected_outer_union_boundary_ID; instrument_ID; state_ID; matched_empty_ID; inlet_path_ID; outlet_path_ID; leak_path_ID; measured_wetgas_kg_h; measured_drygas_kg_h; dry_species_massfraction_i; temperature; pressure; humidity; J_nested_loaded_i; J_nested_empty_i; nested_delta_air_i; nested_delta_capture_i; nested_nonair_to_room_i; room_only_nonair_to_nested_i; nested_nonair_to_exterior_i; exterior_nonair_to_nested_i; room_only_delta_air_i; room_only_delta_capture_i; room_only_nonair_to_exterior_i; exterior_nonair_to_room_only_i; outer_nonair_net_export_i; internal_transfer_ID; G_i; outer_absolute_species_flux; outer_tracer_flux; outer_instrument_blank; stock_counterfactual_ID; stock_source_attribution; grain_attributed_union_delta_stock_i; grain_attributed_outer_nonair_net_export_i; common_stock_cohort_ID; A; C; y; x; species_to_tracer_i; Exterior_i; Exterior_O2; Exterior_CO2; Exterior_H2O; condensate_wet_kg; condensate_water_fraction; collector_stock_kg; unique_final_treated_net_kg; carrier_ID; provider_scope; uncertainty; identifiability_validation |按biology_method与calc_biology测全实际库存时间、全部气路/空气/捕集/液体储、独立匹配空对照及外部源矩阵；absolute模式唯一，内部G不当外部通量，空档/不可识别不0。 nested与room_only按独立ID/储量字段及内部transfer_ID记录，只有并集外界为export；实测Exterior_O2<0按O_ENV=-Exterior_O2正输入，独立闭合不再次扣capture。 | kg species; kg/h; h; gas mass fraction | 连续全实际暴露及每载体事件 | 接收至截止全池/退回暴露 | 嵌套库存/室内与实际室外边界 | 每参考流 | 流量/组成校准、回收、满秩条件数、独立空白、全部储及最终处理证据 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_service | service_out | Q=最终验收有效的不同original_bag_ID数量；service_out=Q/Q=每参考流1个。替换撤销状态，不再重复减撤销次数。 | original_bag_ID; acceptance_ID; status; cutoff; owner_pool_version; cp_goods | Q及一项服务 |  |
| calc_power | electricity | 执行power_method：E=3.6*(K_direct+sum K_active*d_active_b/all_d_active+sum K_idle*d_reserved_b/all_d_reserved+sum K_fixed*a_time_b/all_a_time)，再E/Q一次；互斥实测池及正的完整全部受益方driver。 | K_direct; K_active; K_idle; K_fixed; d_active_b; all_d_active; d_reserved_b; all_d_reserved; a_time_b; all_a_time; meter_ID; circuit_boundary; source_ID; timestamp; Q; owner_pool_version; cp_power | E原始MJ；E/Q |  |
| calc_goods | failed_original; supplier_return; retained_failure | N_F=sum_j F_j，为当前独热状态整原袋。N_T=count唯一(original_bag_ID,签署真实handover_event_ID)，每真实原袋移动一次，不是多袋购物篮事件，含重复实际移动，不新增制造。N_R=count截止最终外部完整失败保管的不同original_bag_ID，是库存状态不是额外移动。每分子除Q一次；W_j/I_j按goods_responsibility。 | original_bag_ID; supplier_label; species; formulation; lot; gross_kg; bag_tare_kg; wet_feed_kg; packaging_kg; water_fraction; assay_ID; sample_ID; sacrifice_ID; open_u; received_u; actual_customer_returns_u; actual_supplier_returns_u; internal_in_u; internal_out_u; transfer_ID; gross_customer_handover_u; signed_supplier_handover_u; handover_event_ID; condemned_u; sacrificed_u; confirmed_missing_u; delta_u; observed_close_u; final_custody; recipient; acceptance_ID; status; cutoff; S_j; F_j; T_j; O_j; W_j; I_j; owner_pool_version; cp_goods | N_F整原袋；N_T实际交付事件；N_R截止原袋数 |  |
| calc_waste | feed_waste | M_W=sum具有匹配完整处理provider的唯一carrier_ID/state_ID的unique_final_treated_net_kg，不扣库存/组成/来源份额。actual_dispatch_kg/returned_consignment_kg仅库存QA；拒收/部分/失败退运来源按waste_boundary及freight_completion保留。残差与确认丢失按physical_ledger。 | carrier_ID; state_ID; consignment_ID; attempt_ID; original_bag_ID; actual_dispatch_kg; returned_consignment_kg; unique_final_treated_net_kg; provider_scope; full_treatment_completion; open_kg; condemnation_carrier_kg; sacrifice_carrier_kg; sample_removal_kg; observed_close_kg; confirmed_missing_waste_kg; measured_delta_held_kg; recipient; timestamp; owner_pool_version; cp_waste | M_W唯一实际完整处理原kg；M_W/Q |  |
| calc_state | all inventory rows | 按moisture_method，D=wet_feed_kg*(1-water_fraction)。delta_feed采用独立破坏样/回收的实测配对同批状态变化，不是物种外部通量。每原件当前S_j/F_j/T_j/O_j为独热0/1、和1并替换历史，绝非累计份额。有效S自然收缩不拆W_j/I_j。 | source_ID; source_version; stage; event_ID; owner_pool_version; unit; property; X; z; D0; Q; lot; state; receiving_return_cutoff_stratum; selection_frame; random_selection_record; independent_sacrificial_original_ID; sample_ID; paired_stratum_ID; gross_kg; recovered_complete_tare_kg; tare_moisture_state; tare_distribution_uncertainty; wet_feed_kg; sealed_aliquot_wet_kg; titrated_water_kg; matched_empty_vial_water_kg; oven_scan_steps; chosen_oven_temperature; time_to_endpoint; endpoint_drift_criterion; certified_water_recovery; matrix_spike; replicate_uncertainty; interference_validation; sample_recovery; water_fraction; D; delta_feed; actual_sample_destination; S_j; F_j; T_j; O_j; W_j; I_j; cp_moisture; cp_goods | D干物kg；实测delta_feed kg；原件独热责任 |  |
| calc_biology | co2_air; oxygen_air; water_air; condensate | 按biology_method固定全暴露模式：G_i=integral(J_nested_loaded_i-J_nested_empty_i)dt+nested_delta_air_i+nested_delta_capture_i+nested_nonair_to_room_i-room_only_nonair_to_nested_i+nested_nonair_to_exterior_i-exterior_nonair_to_nested_i，nested各项匹配空白一次。外部x=(A^T C^-1 A)^-1 A^T C^-1 y，y仅扣outer_instrument_blank一次，背景在A列，不再扣嵌套空白。Exterior_i=sum区间x_grain*species_to_tracer_i*duration_h，向室外为正。独立QA按biology_method并集闭合，两个互斥控制体储与内部相消转移不得再从实测Exterior_i扣。C_ENV=Exterior_CO2（证实>0）；H_ENV=Exterior_H2O（证实>0）；O_ENV=-Exterior_O2（证实<0）为正环境输入，已证氧吸收不是未解负排放。CO2/H2O反向或氧外排须方向匹配新卡；不可识别/未测不截零/信用。L_ENV为完整载体唯一最终完全处理净kg，不是其水物种量；每卡原分子/Q一次。 | source_ID; source_version; stage; event_ID; owner_pool_version; unit; property; X; z; D0; Q; original_bag_ID; actual_stock_set_ID; custody_interval_ID; entry_time; exit_time; duration_h; nested_control_volume_ID; room_only_control_volume_ID; selected_outer_union_boundary_ID; instrument_ID; state_ID; matched_empty_ID; inlet_path_ID; outlet_path_ID; leak_path_ID; measured_wetgas_kg_h; measured_drygas_kg_h; dry_species_massfraction_i; temperature; pressure; humidity; J_nested_loaded_i; J_nested_empty_i; nested_delta_air_i; nested_delta_capture_i; nested_nonair_to_room_i; room_only_nonair_to_nested_i; nested_nonair_to_exterior_i; exterior_nonair_to_nested_i; room_only_delta_air_i; room_only_delta_capture_i; room_only_nonair_to_exterior_i; exterior_nonair_to_room_only_i; outer_nonair_net_export_i; internal_transfer_ID; G_i; outer_absolute_species_flux; outer_tracer_flux; outer_instrument_blank; stock_counterfactual_ID; stock_source_attribution; grain_attributed_union_delta_stock_i; grain_attributed_outer_nonair_net_export_i; common_stock_cohort_ID; A; C; y; x; species_to_tracer_i; Exterior_i; Exterior_O2; Exterior_CO2; Exterior_H2O; condensate_wet_kg; condensate_water_fraction; collector_stock_kg; unique_final_treated_net_kg; carrier_ID; provider_scope; uncertainty; identifiability_validation; cp_biology | C_ENV kg CO2；O_ENV kg O2；H_ENV空气H2O kg；L_ENV完整凝结水kg |  |
| calc_completion | all inventory rows | 仅归一化外部模式恢复X=z*D0，否则保留原始X。按freight_completion/power_method/asset_method/digital_method/consumable_method固定driver及原归属；精确来源/阶段/事件/版本去重后同类原分子求和，最终Q一次。I_F一次，I_S/W_S排除于增量零售。 |source_ID; source_version; stage; event_ID; owner_pool_version; unit; property; X; z; D0; Q; consignment_ID; carrier_ID; original_bag_ID; asset_ID; distance_km_l; loaded_gross_kg; vehicle_km_l; idle_h_l; provider_loaded_per_tkm; provider_empty_per_vehiclekm; provider_idle_per_vehicleh; capacity_binding; occupied_capacity; all_occupied_capacity; reserved_vehicle_capacity_duration; all_reserved_vehicle_capacity_duration; source_to_consignment_share; consignment_to_original_share; e_actual_h; L_expected; E_all_actual; A_old; A_new; delta_h; source_hours; endpoint_reserved_sec_b; all_endpoint_reserved_sec; processing_sec_b; all_processing_sec; capture_ID; footprint_area_time_b; all_footprint_area_time; g_cb; actual_per_capture_vector; bytes_c; retention_h_ct; all_bytes_time; G_s; source_portion_ID; original_formulation_withdrawal_kg; actual_cleaned_area_b; all_cleaned_area; actual_used_net_paperkg; line_area_b; all_line_blank_cut_area; first_open_event_ID; original_container_count; pre_use_loss_kg; unused_sealed; opened_residue; solution; film; tool; held_waste; cumulative_final_exports; presence_record; cp_completion; container_ID; first_open_event_ID; before_first_open_loss_event_ID; container_owner_state; reserved_storage_area_time_b; all_reserved_storage_area_time; whole_period_climate_absence_evidence; all_direct_shared_service_areas; landlord_service_record; closed_temporary_standby_record; heating_cooling_combustion_refrigerant_inspection | 兼容原始补全向量；一次Q增量零售且排成功商品 |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| quality_complete | all inventory rows | 每个实际来源/事件须有完整原字段、不确定度及责任归属。未知不是零。身份、现场数量、发生/不存在、归属/provider/生物证据缺失均阻断完整报告。科学批准独立于Schema、指纹及翻译对齐。 | 原记录、校准、全部来源对账及独立评审 |
| quality_bilingual | all inventory rows | 双语逐项匹配过程/方向/类型/对象/状态/属性/单位/公式/Q/条件/否定/例外及全部关联ID。候选身份未绑定；绑定须实际官方原响应及完整性hash、所观察公开状态、官方中英名、类型、属性/单位链和区室。 | 原身份响应及逐行完成条件；双语语义审阅 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_gate | all inventory rows | 强制全部边界/状态/数量/原件/模块方法；当前每原件S/F/T/O为0/1且和1；Q>0；实际来源逐阶段/事件去重后每原分子/Q一次。typed库存确认丢失与有符号残差分开。feed_waste/condensate仅唯一同态实际最终完全处理净kg。内部G不当外部通量；water、气体、载体无重复。增量零售含I_F一次，排W_S/I_S。未知数量/身份/外部通量/正分母/完整provider或扩展缺失即不完整。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 候选部分增量零售服务方法 |
| downstream_use | 完整增量零售补全实际模块和失败商品W_F/I_F一次，绝不加入成功W_S/I_S。仅另声明GOODS商品系统时在其边界加实际S一次，保留独立名称/边界/原来源去重。 |
| allowed_use | 仅已核合格专门柜台路线 |
| excluded_use | 整个CPC叶、线上/批发、营养或未补全完整足迹 |
| required_metadata | 全部限定项、原来源/归属/池/版本、路线及provider范围 |
| required_quality_disclosure | 未绑定身份、实际证据缺口、不确定度、部分范围及独立评审状态 |
| update_trigger | 实际配方/包装/状态/路线变化、迟到退回、寿命修订或来源/provider证据变化 |

## 11. 数据源

| source_id | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc622 | official_guidance | UN CPC3.0 group622, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/622 | 狭窄相关商品范围及店员/店主协助；须有实际门店证据 |
| un-cpc62211 | official_guidance | UN CPC3.0 subclass62211, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62211 | 分类背景：011/014/015/016/017/018/0191/0192/0194/233；仅较窄路线 |
| kbc-whole-oats | web_evidence | KBC Horse Supplies, Whole Oats - 50 lbs, SKU61-608T, https://kbchorsesupplies.com/whole-oats-50-lbs/ | 实际商业全燕麦候选及马用品渠道；不证明物种、配方、袋BOM、当前批次或柜台交易 |
