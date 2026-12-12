---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-radio-and-television-equipment-and-recorded-7d99bdb8
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 音响专门店完整被动有线开放式头戴耳机套装柜台零售

## 1. 范围与适用性

本方法针对一套完整原装被动耳机及其音响专门店增量零售服务。固定路线排除试听及组件单售；支持规则定义完整硬件/包装状态和全部必要支持。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-radio-and-television-equipment-and-recorded-7d99bdb8 |
| classification_refs | CPC 3.0 62242; narrower |
| covered_products | 全新完整被动有线开放式动圈包耳式头戴耳机套装，含可拆模拟线缆及转接件的实体专门店柜台服务；实际品牌/型号/地区/配置g，不设字面商业准入 |
| excluded_products | 无线/电池/有源/麦克风或其他换能/封闭路线；二手/清仓/展示机；单售零件/媒体/广播/网络商品；批发/网购/配送；现场试听/放大/煲机/维修/换件/单售附件 |
| representative_product | 黑色 HD 600，制造商货号 508824，英国供货且与说明书 Publ.03/22 595586/A01 配置一致：一个含两耳罩、耳垫及头梁的耳机本体，一根 3 m 可拆卸 3.5 mm 插头原配线缆，一个 3.5→6.35 mm 转接件，一份说明书及实际完整原装零售包装；仅有限证据案例，不是强制型号/地区/规格或实际批次/BOM/数量默认值 |
| production_route | 原装供货接收、标签/封口/包装目视检验、干燥常温盒装货架储存、音响专门店有人柜台选购/付款及顾客自提；完整套装交易性退回/隔离/实际处置及独立例行 QA |
| market_state | 全新原装完整被动有线开放式动圈包耳式头戴套装；两耳罩不等于两个耳机，亦不是有源接收机或电池系统 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 音响专门店柜台零售原装被动有线开放式头戴耳机套装 |
| 数量要求 | 一次最终有效原装完整套装零售服务 |
| 性能要求 | 正确货号/批次、与说明书匹配的线缆及转接件、完整原装包装及实际披露的合格验收；不宣称性能/安全认证 |
| 使用寿命或周期 | 预先固定的同质池至截止；迟变替换原始历史/版本 |
| reference_flow_link | service_out |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一套原装被动有线开放式头戴耳机的音响专门店柜台零售服务 |
| Reference flow property | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| 必需限定信息 | 实际货号/区域/批次/修订; 原始本体/线缆/转接件/说明书标识及套装计数; 完整原装包装/BOM及来源质量记录; 实际接头方向证据及冲突解决; 实体音响专门店柜台渠道及库存; 无试听/无通电路线证据; 接收/验收/废弃门; 预先固定的池/截止/版本; 实际保管移动及有效验收; 原始 S/F/T/O 及供应方 W/I; 完整支持的原生分母; 未绑定身份及科学审查状态 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | service_out; failed_pack | 物品数量 | Item(s) | 一个原装完整套装服务为一Item(s)；本体两耳罩、线缆、转接件、实测kg、音频额定值及运输活动为不同数量。 |
| normalization | 所有清单行 |  |  | 所有最终卡数量均每参考流且basis_kind为reference_flow，仅最终除Q一次；原始台账保持未归一化。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 门店接收门的实际同质配置g原装完整被动有线开放式动圈包耳耳机套装 |
| starting_condition_role | 保管起点；实际F来源制造及入场仍明确纳入 |
| product_classification_scope | CPC 3.0 62242; narrower; 473 |
| recursive_input_rule | 不以零售服务递归代替商品制造；failed_pack为实际外部产品输入 |
| upstream_dataset_requirement | 发运端完整原供应方W_i、独立入场I_i及守恒附件/包装来源模式；S仅在单列GOODS |
| disclosure | 固定完整方法；实际场址/型号/BOM/数量/供应方及流身份须完成；候选科学审查待定 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope | 所有清单行 | 准入实体专门店有人柜台购买、顾客现场领取的全新完整被动有线开放式动圈包耳式头戴耳机套装，含可拆模拟线缆及转接件。 每完整套装为含两耳罩/耳垫/头梁的一本体、实际原配可拆模拟线缆、转接件、说明书及完整包装；线缆长度、阻抗、外观和型号为实际g参数。两耳罩不是两个耳机。不设3m线、黑色、货号508824或说明书595586/A01门槛，核实实际型号匹配供货配置/说明。仅现场选购下单及柜台自提，不现场试听或通电。适用前核验实际门店品类/渠道、批次/版本/状态、来源特定供应原件及完整套装；案例报价/规格不证明分店库存、完整LCI或验收。排除：无线/电池/有源/麦克风或其他换能/封闭路线；二手/清仓/展示机；单售零件/媒体/广播/网络商品；批发/网购/配送；现场试听/放大/煲机/维修/换件/单售附件。 | un-cpc-62242; sennheiser-hd600-manual; sennheiser-hd600-uk; richer-hd600 |
| class_scope | 所有清单行 | 可复用类别：全新完整被动有线开放式动圈包耳式头戴耳机套装，含可拆模拟线缆及转接件。 每完整套装为含两耳罩/耳垫/头梁的一本体、实际原配可拆模拟线缆、转接件、说明书及完整包装；线缆长度、阻抗、外观和型号为实际g参数。两耳罩不是两个耳机。不设3m线、黑色、货号508824或说明书595586/A01门槛，核实实际型号匹配供货配置/说明。仅现场选购下单及柜台自提，不现场试听或通电。 采集前按厂家/场址/地区、实际换能/开放结构/头梁/耳罩及材料构造、制造路线、批次、原套装/BOM/封口、实际组件及整包质量、放行储存条件和验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62242; sennheiser-hd600-manual; sennheiser-hd600-uk; richer-hd600 |
| configuration | failed_pack; service_out; hardware_kit_waste | 按实际供应方同一原件BOM、实际型号/地区/修订说明书及签认接头照片固定完整套装：含两耳罩/耳垫/头梁的本体、实际原配可拆模拟线缆、转接件、说明书及完整盒/衬件/袋/标签/胶黏剂。实测原线长度、接头尺寸和转接方向为g参数；不得用另一型号或选配件替代，也不设特定线长/接头尺寸/说明书编号门槛。实际说明书/网页/供应证据有冲突时须以该同一原件供应修订及接头照片解决，否则保持适用性未完成。HD600案例说明书Publ.03/22 595586/A01列3m、3.5mm及3.5→6.35mm，其网页及零售商文字有反向叙述；仅为该案例的冲突，不强加给其他实际配置。案例选配CH660P/CH650S、HDV820或通用“电池如适用”文字不证明包含这些对象。案例260g不含线缆且为约值，不是完整套装实测质量；音频功率、阻抗、声压及工作温度均不是零售用电、储存限值、寿命或分配分母。不得按材料质量份额拆分环境向量。 | sennheiser-hd600-manual; sennheiser-hd600-uk |
| route | 所有清单行 | 仅接纳盒装干燥常温人工货架/柜台处理、电子收据且无零售方新增包装/打印或专用搬运车辆。该池没有试听/试戴/煲机/通电功能测试，也没有服务该池的顾客或共享演示来源；没有商品干布清洁、消毒、维修、更换耳垫/线缆或将销售库存转为展示机。对每个原件和全期直接/共享/房东/租赁/临时/备用服务区域及营业/闭店/空闲/维护时段证明这些情况。展示原件保留同一制造来源，须先增加具名资产/运行扩展才能声称路线完整，不得同时计F和一次新购。按同样覆盖证明无服务该路线的供暖/制冷/购热、固定燃烧或制冷剂设备。照明、零售IT/安防/支付/管理及例行记录仪仍纳入。未知缺席不等于零。合同地面保洁为cleaning_in。家庭干布养护不是现场零售数据。 | sennheiser-hd600-manual |
| responsibility | failed_pack; service_out | RETAIL包含接收至柜台的增量活动、F原件在供应方发运端的制造、独立F入场运输及全部实际逆向/支持/处理活动。每个original_ID保持一个当前S有效成功、F实际终止零售失败/例行牺牲、T有证据的继续转移责任方或O待定责任。Q对当前最终有效原件仅计一次；纯财务变化保留有效验收，实际撤销即使没有移动也移出S。单纯隔离及开封退回不撤销仍有效S。供应方退货须有实际继续T责任及W/I责任，不是抵扣。迟退替换原池/版本的分子、分母及去向。完整原件W_i及独立入场I_i遵循同一原件单一责任，不按当前后代kg分割。成功S制造/运输在RETAIL之外，可另命名GOODS加一次。F有实际产品输入failed_pack=N_F/Q，仅N_F>0才展开W_F/N_F；证实F为零时省略该比值，未知不能。 | ghg-product |
| return_state | service_out; failed_pack; intact_pack_waste; hardware_kit_waste; wrapper_waste | 分别记录实物保管、有效验收、原件来源责任及废弃决定。完整开封套装可继续隔离为商品、以T退给供应方，或有证据再合格交付而不产生另一原件服务或制造。外部留存的失败件须有接收方/状态/背景责任，不得虚构门店废物。实际整套废弃只有本体、原配线缆及转接件保留共同且有接收方匹配签认时才可为一个完整电子废物载体。原装包装/说明书载体须有实际整体BOM及匹配接收证明，不假定纯纸或共同处置。完整包发运与拆下硬件/包装发运份额互斥。缺失/移除耳罩、线缆、转接件，新增包装、单独电池或维修路线须先有具体双语卡及协议才完整。仍有效S的消费者使用后回收为另一目的，须声明扩展。 | ghg-product; sennheiser-hd600-manual |
| qa_boundary | qa_support; failed_pack; receiving_balance_support; receiving_tape_support | 门店例行接收为不通电的原装包装/封口/标签检验；秤及卷尺为具名本地例行资产，不推定在实验室BOM内。开封退回仅实物核对完整本体、耳垫、线缆、转接件、说明书及观察损伤，不宣称现场电气/声学性能。独立实际订购的例行整套实验室检验保留每个原始启动任务及实际资源、失败/中止/无结果尝试、真实样品移动和去向。牺牲原件只计一次F。实际实验室电力/夹具/设备、运输、处理及校准按物理方法进入其实际完整来源向量，不用假定成功因子。增量LCA方法研究专用仪器仅可在预先文件化的独立目的/活动边界排除，例行零售/QA仪器不得事后改名。 | ghg-product |
| modules | 所有清单行 | 纳入完整建筑/固定装修及其实际固定电表/寄存器/时钟BOM和生命周期、货架、柜台、照明、收银/检验终端、摄像头、管理电脑、一个实物记录仪、本地秤和卷尺、网络CPE、NVR/介质、网络/支付/管理/图像处理/存储运行、地面保洁、实际例行QA、F入场/逆向/支持运输和真实终端载体/处理。具名支持卡按capital_method/support_activity/clean_method/transport_activity/treatment_activity/complete_method固定实际来源/BOM/原生D/寿命/运行边界。实际供应方/型号/数量采集前保持未验证，不假定其已存在。远程供应方自身资本/能源仍含在内，只有同一实际本地原始来源/阶段另有覆盖才排除。完整实物或包可在签认完整范围、守恒及精确排除下保留整体；真实缺失组成须先具名扩展才完整。 | ghg-product |
| waste_gate | intact_pack_waste; hardware_kit_waste; wrapper_waste; carton_waste | 实际观察状态的净发运D、独立称量的处理前接收R及其后证实完全处理的唯一原始处理前接收U分别保持。失败/拒收/退回/部分处理资源按treatment_activity保留，完成U的kg或实际部分阶段kg*s在每层分配保持一致。接收签认须匹配完整硬件及实际包装组成，目录材料名不定义处理。不得将所含金属/塑料另计为排放或自动加回收抵扣。仅为收集带入的外部载具不是原商品包装；须在实际处理合同内固定真实具名收集来源/BOM及来源阶段责任才完整。 | ghg-product |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 原装完整被动有线开放式耳机套装柜台服务 | required | scope; route | 服务及失败原件制造 | Q |
| cleaning | 外包地板清洁作业 | required | 实际完整源包 | 支持清洁 | Q |
| waste | 实际残余载体发运 | conditional | 实际废弃/发运；缺席须证据；未知不完整 | 实物载体及所关联实际处理 | Q |
| support | 命名必需支持 | required | 实际完整阶段/源覆盖 | 固定源解析方法 | Q |

### 过程：零售 (`retail`)

#### 输入

##### 产品流

###### 门店计量边界供应的交流电 (`electricity_in`)

计量所纳入干燥货架、检验/柜台、照明、本地信息/安防/记录仪实际电力，不使用铭牌或护理周期默认值。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: 3.6*E_h/Q MJ
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_power`
- 来源:

###### 原装完整被动有线开放式耳机套装在供应方发运端的失败零售责任 (`failed_pack`)

仅计当前 F 原件的实际完整供应方制造 W_F；耳机本体、原配线缆、转接件、说明书和零售包装为一个守恒来源，不再分别计两耳罩或所含附件制造。

- 选定流：原装完整被动有线开放式耳机套装在供应方发运端的失败零售责任
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_F/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_goods`
- 来源: sennheiser-hd600-manual

#### 输出

##### 产品流

###### 一套原装被动有线开放式头戴耳机的音响专门店柜台零售服务 (`service_out`)

对最终有效合格交付的原始套装去重计数；同一原件退回再售至多贡献一次服务，两耳罩属于一个耳机本体。

- 选定流：一套原装被动有线开放式头戴耳机的音响专门店柜台零售服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_goods`
- 来源: un-cpc-62242

### 过程：合同地面清洁 (`cleaning`)

#### 输入

##### 产品流

###### 原预留面积零售地板清洁合同任务服务 (`cleaning_in`)

原正预留面积合同任务，包含实际失败/取消/未用预留资源。R_clean_h_m2/Q 是原单位服务活动；clean_method 分开逐属性/单位展开 JOB 未分配源及实际精确 FINAL_OWNER 阶段贡献，精确责任方资源不再乘面积/原单位 D/寿命份额，最终逐属性/单位合计仅除 Q 一次。作业/完成面积仅独立质量核查。

- 选定流: 原预留面积零售地板清洁合同任务服务
- 流属性/单位: 面积 / m2
- 数量规则: R_clean_h_m2/Q m2
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_clean`
- 来源: ghg-product

### 过程：残余载体 (`waste`)

#### 输出

##### 废物流

###### 实际废弃的未拆封 耳机原装完整零售包 (`intact_pack_waste`)

实际废弃的完整套装及全部原装包装和说明书为一个唯一实物载体，与分开发运的后代载体互斥；须有接收方接受该实际电子产品与包装混合载体的证明。

- 选定流：实际废弃的未拆封 耳机原装完整零售包
- 流属性/单位: 质量 / kg
- 数量规则: D_intact_target/Q kg
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_waste`
- 来源: sennheiser-hd600-manual

###### 实际废弃的完整 耳机耳机本体、原配线缆及转接件硬件套装 (`hardware_kit_waste`)

实际废弃的拆包完整硬件套装含两耳罩、耳垫、头梁、原配线缆及转接件；开封或顾客退回本身不是废弃。包装及说明书另计，实际缺失或分开的组件须先具名扩展才能声称完整。

- 选定流：实际废弃的完整 耳机耳机本体、原配线缆及转接件硬件套装
- 流属性/单位: 质量 / kg
- 数量规则: D_kit_target/Q kg
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_waste`
- 来源: sennheiser-hd600-manual

###### 实际废弃的 耳机完整移除原装零售包装及说明书载体 (`wrapper_waste`)

实际共同发运的原装盒、衬件、袋、说明书、标签及胶黏剂，须有实测完整 BOM 及接收方对该精确整体载体的签认；不得假定纯纸，也不得合并不兼容或未获接收的载体。不重复计仍含在 intact_pack_waste 的部分。

- 选定流：实际废弃的 耳机完整移除原装零售包装及说明书载体
- 流属性/单位: 质量 / kg
- 数量规则: D_wrapper_target/Q kg
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_waste`
- 来源: sennheiser-hd600-manual

###### 排除内装原包的废弃原瓦楞运输纸箱 (`carton_waste`)

发运门实际同状态完整载体，毛质量减独立实测皮重，并保留唯一原件/部分 ID。waste_method 和 treatment_activity 区分实物 D、接收 R、完成 U 及所有部分处理资源。

- 选定流: 排除内装原包的废弃原瓦楞运输纸箱
- 流属性/单位: 质量 / kg
- 数量规则: D_carton_target/Q kg
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_waste`
- 来源: sennheiser-hd600-manual

### 过程：必需外部支持完成 (`support`)

#### 输入

##### 产品流

###### 完整零售建筑壳体及固定装置生命周期服务 (`building_support`)

一个声明asset_ID/型号/物料清单的实际完整零售建筑壳体及固定装置生命周期服务，以m2计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。

- 选定流：完整零售建筑壳体及固定装置生命周期服务
- 流属性/单位：面积 / m2
- 数量规则：D_a*f_a_h/Q m2
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整干货零售货架生命周期服务 (`shelf_support`)

一个声明asset_ID/型号/物料清单的实际完整干货零售货架生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。

- 选定流：完整干货零售货架生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整有人值守销售柜台生命周期服务 (`counter_support`)

一个声明asset_ID/型号/物料清单的实际完整有人值守销售柜台生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。

- 选定流：完整有人值守销售柜台生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整零售电照明灯具生命周期服务 (`lighting_support`)

一个声明asset_ID/型号/物料清单的实际完整零售电照明灯具生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。

- 选定流：完整零售电照明灯具生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整零售收银终端生命周期服务 (`checkout_support`)

一个声明asset_ID/型号/物料清单的实际完整零售收银终端生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。 排除归network_support的独立本地路由器/调制解调器/CPE生命周期及归storage_support的独立录像机/NVR/存储介质生命周期；核实实际物料清单/源ID，不假定包含。

- 选定流：完整零售收银终端生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整零售安防相机生命周期服务 (`camera_support`)

一个声明asset_ID/型号/物料清单的实际完整零售安防相机生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。 排除归network_support的独立本地路由器/调制解调器/CPE生命周期及归storage_support的独立录像机/NVR/存储介质生命周期；核实实际物料清单/源ID，不假定包含。

- 选定流：完整零售安防相机生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整零售管理计算机生命周期服务 (`admin_device_support`)

一个声明asset_ID/型号/物料清单的实际完整零售管理计算机生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。

- 选定流：完整零售管理计算机生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 零售互联网端点连接服务 (`network_support`)

按固定活动单位计的实际零售互联网端点连接服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：零售互联网端点连接服务
- 流属性/单位：时间 / h
- 数量规则：network_h_h/Q h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product

###### 零售支付授权处理服务 (`payment_support`)

按固定活动单位计的实际零售支付授权处理服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：零售支付授权处理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：payment_n_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product

###### 零售后台管理处理服务 (`admin_support`)

按固定活动单位计的实际零售后台管理处理服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：零售后台管理处理服务
- 流属性/单位：时间 / h
- 数量规则：admin_h_h/Q h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product

###### 零售安防图像帧处理服务 (`capture_support`)

按固定活动单位计的实际零售安防图像帧处理服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。 一个Item(s)是一帧由frame_ID识别的实际不同已处理图像，绝不是拍摄任务、片段或秒；原始capture_n与capture_provider_D均以同一Item(s)单位统计帧数。

- 选定流：零售安防图像帧处理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：capture_n_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product

###### 零售安防图像存储服务 (`storage_support`)

按固定活动单位计的实际零售安防图像存储服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：零售安防图像存储服务
- 流属性/单位：数据存储时间 / GB*h
- 数量规则：storage_GBh_h/Q GB*h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product

###### 独立例行零售 耳机完整套装实验室检验服务 (`qa_support`)

一个原始启动的完整套装检验任务 qa_job_ID，含每次实际执行的失败、中止、重复及无结果尝试和实际载体去向；记录实际订购的本体、线缆、转接件导通或声学阶段，不用成功检验因子，也不虚构现有实验室。

- 选定流：独立例行零售 耳机完整套装实验室检验服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：qa_n_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product

###### 实际载货公路货物运输服务 (`loaded_transport`)

按固定活动单位计的实际实际载货公路货物运输服务；transport_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：实际载货公路货物运输服务
- 流属性/单位：运输活动 / t*km
- 数量规则：loaded_tkm_h/Q t*km
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：ghg-product

###### 公路货运车辆空驶调位服务 (`empty_transport`)

按固定活动单位计的实际公路货运车辆空驶调位服务；transport_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：公路货运车辆空驶调位服务
- 流属性/单位：车辆行驶距离 / vehicle*km
- 数量规则：empty_vkm_h/Q vehicle*km
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：ghg-product

###### 公路货运车辆有动力静止闲置服务 (`idle_transport`)

按固定活动单位计的实际公路货运车辆有动力静止闲置服务；transport_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：公路货运车辆有动力静止闲置服务
- 流属性/单位：车辆时间 / vehicle*h
- 数量规则：idle_vh_h/Q vehicle*h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：ghg-product

###### 完整温湿度记录仪生命周期服务 (`logger_support`)

一台实际集成记录仪，含完整机身、传感器、电源/电池及介质。两个通道共用同一实体设备区间；logger_method 先对该区间仅划分一次，再进行寿命分配。门店运行电力不在其生命周期向量重复。

- 选定流: 完整温湿度记录仪生命周期服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: D_a*f_a_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: ghg-product

###### 完整门店收货台秤生命周期服务 (`receiving_balance_support`)

一件实际完整门店实物对象，具有独立型号/物料清单/原单位安装数量及原源阶段；onsite_measurement_method 固定实体设备时间暴露，capital_method 固定全历史生命周期分配。实际供应商/型号/数量采集前保持未验证。

- 选定流: 完整门店收货台秤生命周期服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: D_a*f_a_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: ghg-product

###### 完整门店校准卷尺生命周期服务 (`receiving_tape_support`)

一件实际完整门店实物对象，具有独立型号/物料清单/原单位安装数量及原源阶段；onsite_measurement_method 固定实体设备时间暴露，capital_method 固定全历史生命周期分配。实际供应商/型号/数量采集前保持未验证。

- 选定流: 完整门店校准卷尺生命周期服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: D_a*f_a_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: ghg-product

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| pool_method | 所有清单行 | 预先声明一个同货号/批次/配置/路线/场址池及截止日。Q=count(当前最终有效合格完整包交接的不同 original_ID)；退回/再售后每原件仍最多贡献一次。撤销已离开集合，不再扣一次。保留失败/拒收/闭店/闲置/零销售批次。Q=0 明确不可归一化。后期退回/验收/源更正替换原分子/分母/去向/池/版本，不转计新批次。不按价格分配或给共产品抵扣。 | ghg-product |
| shared_method | electricity_in; cleaning_in | 逐原源执行 direct_branch：没有共享量时 q_h=q_direct_h，不计算 a_h 或不存在的分母。仅实际 q_shared>0 时用 q_h=q_direct_h+q_shared*a_h。电力先拆互斥实测照明/设施固定源（d_h=served_m2_h*served_h_h）及信息技术/柜台运行/闲置源（d_h=reserved_device_seconds_h），覆盖全部实际受益方，含失败/未用/闲置预留；再以完整已知有限正同单位 all_driver=sum_all(d_h) 计算 a_h=d_h/all_driver。完整互斥子池与总表核对；仅扣总表实际包含的子表。清洁仅使用 clean_method 的原冻结合同预留面积及实际纯直接/正共享/已分配分支；作业/完成面积只是独立质量核查。不得围绕未知受益方重新归一化已知份额。 | ghg-product |
| capital_method | 所有清单行 | 对资产a的一个实际型号/物料清单，D_a为建筑壳体完整安装参考面积m2，或其他资产卡完整设备实际数量Item(s)，不是暴露量。供应商每D_provider_a的B_a_x给出V_a_x=(D_a/D_provider_a)*B_a_x，参考单位须相同；若供应商已给完整实际实例原始V_a_x，则保留V_a_x。D_provider_a与D_a独立记录。f_a_h=e_a_h/L_a，建筑壳体/货架/柜台实测预留m2*h，照明/收银/相机/管理设备实测预留设备*h，覆盖每个受益方及包括闲置的每期。正共享暴露分母须完整已知有限且同单位。清单卡活动为D_a*f_a_h/Q，供应商单位向量为V_a_x/D_a，展开仅为f_a_h*V_a_x/Q一次，绝不再乘D_a。每项生命周期服务包含实际完整对象制造/安装、真实维护/更换、资产运输及终端收集/处理；须有全部原组分型号/阶段、原单位/分母及签署完整包证据。排除门店电力、网络/支付/管理/采集/存储运行、地面清洁包及商品/废物载体。证据未完整时不得宣称生命周期供应商存在或把缺阶段设零：具名卡保持未验证，并按complete_method组装其互斥实际源向量。报废时f_final_a_h=e_actual_a_h/all_history_e，all_history_e为每个历史受益方实测暴露量合计。每次寿命/向量修订替换所有旧记录：delta_a_h=f_new_a_h*V_new_a-f_old_a_h*V_old_a。未解释余量保持不完整，绝不归报废期。 每种资产分别固定exposure_area_basis_ID：building_support采用内墙面内实际服务的室内水平地板，扣结构柱/孔洞/楼梯井多边形，但包含货架/柜台下地板；shelf_support采用逐一识别实际物理层的可用水平搁板表面积之和，扣立柱/孔洞部分，绝不用地板占地或垂直正面；counter_support采用实际水平服务工作面，扣垂直前饰面、地板及孔洞，每个符合条件的独立工作面单独识别。使用经校准测距仪以米测量每个实际表面多边形，记录surface_ID/level_ID、顶点、排除孔洞、日期及不确定性；surface_area_m2为外多边形面积减实测排除多边形面积。逐实际表面求和，不乘未经核实的名义层数。实测e_a_h=sum(reserved_area_m2_h*reserved_interval_h)，来自有证据带时间戳的表面单元预留台账，覆盖每个原受益方，包括未用/闲置预留；单元/时间分区不得重叠，未解释共享/未分配覆盖保持不完整，不能任意选正面/地板/层数分配。预期L_a以同一资产专属几何基准对有证据完整预期寿命全部受益方预留历史积分；最终all_history_e以同一基准对每个实际历史受益方/区间积分。保留几何修订并按capital_method替换全部受影响寿命记录。暴露面积与供应商参考D_a不同，不能再乘一次D_a。 实际完整记录仪按 logger_method 使用一次实体设备暴露量。各资产包含实际完整对象终端载体，不另设重复前景设备废物。建筑拆除按实际明确的拆除载体，不假定接收门有完整建筑。日常零售/质量检验的测量/采集仪器必须明确进入实际完整资产/服务物料清单；预先专用的增量 LCA 仪器按 qa_boundary 独立排除。 建筑完整固定设施包明确排除另记货架/柜台/灯具/收银终端/相机/管理计算机/记录仪/CPE/NVR的各实际对象和原源阶段；完整包若已含相同实际对象，先取得原源分阶段分离，不可保留双份或用名义质量分割其环境向量。 receiving_balance_support 和 receiving_tape_support 是 cp_goods 及本店库存/发运测量所用实际门店实物对象，暴露量由 onsite_measurement_method 固定，每个实际型号/物料清单/原单位安装数量分开记录。生命周期向量含完整对象制造、安装、真实校准/维护/更换、资产运输及终端载体/处理，排除已计量门店电力。实验室仪器仅按有证据的实验室源/阶段进入 qa_support，不能假定其包含门店秤/尺。建筑/柜台/收银/清洁/实验室包明确排除这些相同本地对象/阶段。若完整原柜台源已包含同一设备，组合前须实际按阶段分离或明确唯一设备源纳入；重叠未知保持不完整。 | ghg-product |
| support_method | 所有清单行 | 实际共享支付/管理事件按实测各行处理秒/全部行处理秒分配，失败保留在源内。网络唯一连接区间按全部受益方预留端点连接秒分配实际源小时。独立安防采集使用实际供应商单位活动n及每原始向量B/D，并冻结包含空预留区的互斥视场m2×时间图。后续存储按全部保留数据包实测字节×时间分配并保留原采集图，绝不因后续存储重新分配采集制造。使用字节和秒，明确十进制GB=10^9字节或GiB=2^30字节。日常质检资源按实测直接源量或同事件实测处理时间分配；科学方法开发研究须预先独立。供应商阶段不兼容或缺少实际n/D/图时为不完整，不由建模者另选驱动量。 | ghg-product |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_pack; service_out | 原装耳机套装保管及来源台账 | original_ID; event_ID; article_ID; region; lot; specification_revision; headphone_body_ID; cable_ID; adapter_ID; instruction_ID; original_packaging_ID; carton_ID; supplier_original_count; source_BOM; supplier_direct_original_hardware_kg; supplier_direct_original_packaging_kg; supplier_body_kg; supplier_cable_kg; supplier_adapter_kg; supplier_manual_kg; original_receipt_gross_kg; source_vector_mode; supplier_B_x; supplier_D; assigned_secondary_vector_x; secondary_source_vector_x; secondary_source_count; secondary_assigned_count; original_W_i; original_I_i; responsibility; final_valid; Q; N_F; W_F; I_F; N_F_status; zero_failure_evidence_ID; opening; receipts; customer_returns; internal_in; gross_customer_handovers; supplier_returns; internal_out; condemned; confirmed_missing; observed_close; recipient; physical_state; acceptance_event_ID; acceptance_revocation_ID; financial_only; return_purpose; pool_ID; version; actual_count; actual_cable_length_m; cable_connector_mm; adapter_input_mm; adapter_output_mm; connector_verification_record_ID; supplier_revision_match_ID; observed_label; actual_component_BOM; tare_instrument_ID; supplier_record_ID; scope_evidence_ID; route_absence_ID; qa_sample_ID; qa_job_ID; lab_sample_dispatch_kg; lab_sample_return_kg; sample_frame_ID; random_selection_record_ID; sample_selection_n; sample_frame_count; random_seed_record; selected_original_ID; condemnation_event_ID; transfer_ID; state_transfer_ID; receiving_balance_asset_ID; receiving_tape_asset_ID; instrument_calibration_record_ID; package_seal_state; no_audition_event_evidence_ID; manual_revision_ID; dry_clean_inspection_ID; visible_damage; dust_moisture_observation; storage_zone_ID; supplier_same_original_proof_ID; source_packaging_component_ID; source_packaging_component_kg; logger_ID; climate_record_ID; climate_timestamp; temperature_C; relative_humidity_percent; climate_clock_ID; climate_clock_calibration_ID; climate_sensor_calibration_ID; configured_cadence_s; cadence_effective_start; cadence_effective_end; observed_gap_start; observed_gap_end; gap_coverage_status; label_condition_source_ID; acceptance_condition_source_ID; actual_temperature_limit; actual_RH_limit; limit_unit; limit_time_basis; response_qualification_ID; climate_original_owner_map_ID; logger_zone_ID; clock_offset_s; temperature_uncertainty_C; RH_uncertainty_percent; coverage_interval_start; coverage_interval_end; calibration_check_time | 供应方原始装包前按同一original_ID及supplier_record_ID追踪本体、两耳罩/耳垫/头梁、原配可拆线、转接件、说明书及每个原包装组件。要求同一原件直接称量组件kg及完整BOM，不用目录260g、推定纯铜/纯塑料或样本均值。实际门店接收时读取实际g型号/货号/地区/批次及匹配说明书修订，检查封口/盒/标签、用校准秤测总kg，对账供应方同原件装包前记录及接头照片。接纳配置须与该实际原件供应BOM及说明书一致，记录实际模拟接头尺寸/转接方向；实际来源冲突未解决即适用性未完成。案例线长及尺寸不作默认。对开封退回或实际实验室样品计数/检验同一本体/线/转接件/说明书，以具名校准卷尺测实际线长，实际同原件接头标识/照片记录在供应方证据内；门店不通电试听/测试，不从目录推尺寸。记录每次供应方实物接收、全部顾客交付、真实退回、成对内部转移，另记当前验收/撤销/纯财务状态、实际废弃及原件S/F/T/O。receipts为供应方商品入场，customer_returns为实物顾客商品退回；实验室退回为样品/暂存，除非另有实际状态转移重入商品。状态编辑不是移动。独立清点期初/期末库存。按原包装及纸箱来源/组件ID和实际kg追踪全部移动；完整包与拆下后代不能同时发运同一份额。独立例行实验室整套牺牲按预先固定的完整同质批次sample_frame_ID作简单随机无放回选原件，保留sample_frame_count、random_seed_record、sample_selection_n及全部selected_original_ID，包括失败/无结果任务。每个牺牲原件仅成为一次F，在真实实验室交接前保留样品暂存；实验室发运/样品退出只计一次，不再同时作废物发运。此选样不是未测质量估计器。在接收和每次保管/退回/检验/截止事件记录实际干燥/洁净/损伤。按climate_coverage_method导出全期校准温湿度、原始时间戳/频次/缺口/服务区/责任映射，根据实际来源条件及合格记录仪响应预先固定布点和频次。没有储存数值限值即如实记录，工作-10至55C不是储存默认值。本地秤及卷尺的来源/BOM/校准链接仍为例行资产，不推定为实验室资源。供应方完整包与仅原件加二次包装模式互斥并守恒原来源向量。 | Item(s)分别为原套装/本体/线/转接件/说明书计数；kg为原件/组件/总量/实验室载体；m线长；mm接头；C；%RH；s/h；比值；原生来源/向量单位分别保存；UTC时间；ID字符串无物理单位 | 每次接收/保管/验收/QA/废弃事件及截止修订；每个合格温湿度间隔/缺口/校准 | 全池及全部原始迟改历史 | 实际供应方装包前记录、门店及实际接收方 | 每参考流 | 经校准独立称重/计数；原始BOM/接头/修订证明；完整实物及验收台账 |
| cp_power | retail | electricity_in | 实测源台账 | source_ID; meter_ID; parent_ID; mode; opening_kWh; closing_kWh; mean_W; delta_seconds; q_direct_h; q_shared; a_h; E_h; served_m2_h; served_h_h; reserved_device_seconds_h; all_driver; Q; pool_ID; version; register_reset_ID; replacement_meter_ID; interval_start; interval_end; included_submeter_ID; clock_calibration_ID; d_h | 在实际电表边界测量所有营业/闭店/闲置区间，校准时钟/电表且仅用一种积分模式；按shared_method映射不重叠运行/闲置/固定源及全部受益方。保留签署电路及全期路线缺席证据。 电表模式保留实际初末读数、复位、更换及区间边界；记录仪模式保留校准的平均有功 W 和秒。两模式互斥。 | kWh; W; s; m2; h; 比例; MJ | 逐事件/清洁次数/区间及截止修订 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原始ID；签署阶段/缺席证据；完整性核对 |
| cp_clean | cleaning | cleaning_in | 实测源台账 | source_ID; pass_ID; clean_job_ID; original_contract_ID; reservation_freeze_ID; reserved_surface_map_ID; reserved_polygon_vertices_m; R_clean_job_m2; R_clean_direct_h_m2; R_clean_shared_m2; R_clean_target_m2; R_clean_all_m2; R_clean_h_m2; D_clean_job_m2; provider_ID; scope; overlap_stage; Q; owner_ID; pool_ID; version; worked_surface_m2; completed_surface_m2; cleaning_attempt_ID; executed_stage; job_status; assigned_scope; assigned_layer_proof_ID; clean_mode; clean_vector_exchange_units; q_clean_job_h; clean_source_stage_ID; clean_source_extent; clean_source_raw_x; clean_source_exchange_unit; clean_original_owner_ID; clean_original_pool_ID; clean_original_version; clean_source_proof_ID; clean_included_layers; clean_original_source_ID; clean_original_stage_ID; clean_original_native_activity; clean_original_native_D; clean_original_vector_x; clean_original_vector_units; B_clean_unassigned_job_x; B_clean_exact_h_x; B_clean_job_all_x; B_clean_job_h_x; clean_independent_all_source_x; clean_source_portion_ID | 在实际预约时点测定原合同 clean_job_ID/pass_ID 水平表面多边形 m2，冻结正 R_clean_job_m2、D_clean_job_m2=R_clean_job_m2、原合同及全部受益方完整互斥预留面积图，独立签核。按 cleaning_attempt_ID 及唯一 clean_source_stage_ID 保留实际预约/路途/准备/运行/失败/取消/未用预留资源，不套成功任务预期向量。逐属性/单位交换 x 记录 clean_source_extent=JOB 或 FINAL_OWNER：JOB 是尚未分至服务受益方 h 的实际原任务原始源贡献；FINAL_OWNER 是已分至一个精确原责任方/池/版本的实际原始贡献，须有 clean_original_owner_ID、clean_original_pool_ID、clean_original_version、clean_source_proof_ID 和 clean_included_layers。独立保留实际原源/阶段身份、原单位活动/D/向量及各交换属性/单位。运输/处理/资本先按各自控制性物理方法形成该精确任务或最终责任方原始贡献，保留每个已应用层证明。以完整原任务源记录的 clean_independent_all_source_x 独立核对 B_clean_job_all_x=B_clean_unassigned_job_x+sum_all_h(B_clean_exact_h_x)，覆盖全部失败/取消/未用预留资源。每个唯一 clean_source_stage_ID/clean_source_portion_ID 贡献记录仅有一个范围、至多一个精确责任方。同一原源/阶段的不同实际已分配部分保留不同部分 ID，合计须与该原源核对，不得重复同一物理部分。作业/完成面积只是独立结果质量核查，不是驱动量。纯直接预留不求共享比值，已分至目标的预留保留实际已分配量。排除商品残余物处理及本店电力、收货秤/尺、记录仪的相同生命周期阶段。 | 预留/作业/完成面积 m2（独立量）；几何 m；时长 h/s；份额比例；clean_source_raw_x 及各 B_clean_*_x：实际交换 x 属性/单位；原活动/原单位 D 与面积及每项向量交换单位分开；原责任方/源/阶段/证明 ID 是标识符 | 每个原预约及每次尝试/执行阶段/中止/取消和修订 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原预留/源/阶段证明；精确责任方/池/版本及已包含层证据；独立完整原任务向量守恒；阶段去重 |
| cp_waste | waste | intact_pack_waste; hardware_kit_waste; wrapper_waste; carton_waste | 实测源台账 | treatment_source_mode; n_j; B_j; D_j; alpha_j_c; beta_c_g; gamma_g_h; q_j_c; q_j_g; q_j_h; attribution_level; assigned_activity; source_extent; carrier_ID; event_ID; owner_ID; source_ID; carton_ID; consignment_ID; attempt_ID; return_ID; carrier_state; gross_kg; tare_kg; D_intact_target; D_kit_target; D_wrapper_target; D_carton_target; D_g_target; D_g_consignment; m_g_target; all_m_g; m_g_source; R_g; U_g; D_provider; opening_held; condemned_kg; actual_returned_kg; dispatched_kg; sampled_exit_kg; independently_measured_state_change_kg; confirmed_missing_kg; observed_close_held; recipient; acceptance; treatment_stage; Q; pool_ID; version; stage_ID; portion_ID; interval_ID; completion_proof_ID; portion_owner_map_ID; U_p; u_j_c; U_j_all; u_c_g; U_c_all; u_g_h; U_g_all; stage_mean_portion_kg; stage_portion_residence_s; stage_portion_state; k_j_c; K_j_all; k_c_g; K_c_all; k_g_h; K_g_all; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; zero_child_evidence_ID; intake_event_ID; completion_event_ID; n_j_unit; D_j_unit; B_j_exchange_units; original_ID; component_ID; source_component_kg; component_opening_kg; component_received_kg; component_returned_kg; component_internal_in_kg; component_customer_handover_kg; component_supplier_return_kg; component_internal_out_kg; component_dispatch_kg; component_lab_exit_kg; component_confirmed_missing_kg; component_state_change_kg; component_observed_close_kg; discard_decision_ID; intact_descendant_exclusion_ID; packaging_BOM; actual_carton_BOM; state_pair_ID; component_portion_ID; endpoint_start_time; endpoint_end_time; endpoint_start_gross_kg; endpoint_start_tare_kg; endpoint_end_gross_kg; endpoint_end_tare_kg; endpoint_start_balance_ID; endpoint_end_balance_ID; endpoint_calibration_record_ID; no_event_evidence_ID; endpoint_state; endpoint_temperature_C; endpoint_relative_humidity_percent; stage_mass_sample_ID; stage_mass_timestamp_s; stage_mass_gross_kg; stage_mass_tare_kg; stage_balance_ID; stage_balance_calibration_ID; stage_clock_ID; stage_clock_calibration_ID; stage_interval_start_s; stage_interval_end_s; stage_configured_cadence_s; stage_response_qualification_ID; stage_gap_start_s; stage_gap_end_s; stage_gap_status; stage_mass_integral_kg_s; weighing_holder_mode; collection_container_ID; collection_container_model; collection_container_BOM; collection_container_source_ID; collection_container_native_D; collection_container_stage_ID; collection_container_owner; collection_container_included_layer_proof_ID; no_container_evidence_ID | 逐运单校准称发运毛/皮重，独立记录处理前接收净入量及最终完整处理证据；分别保留全部真实发运/退回和同状态唯一U。独立称期初/期末、同一保留部分无事件状态变化、真实样品退出及接收方去向。不得由平衡倒推质量调整。 保留唯一原处理前部分入量质量及完成证明，使完整模式在源/运单/载体/责任各层使用U来源kg；在相同层级对每个部分/搬运阶段区间独立测时间加权实际部分质量及驻留秒。D/R/U、原部分责任图、实际原始n/B/D、完整同模式子分母及分配跳层证明独立保留；不得用全部接收R作完整beta或用仅质量作部分beta。 按实际物理状态/物料清单/唯一部分区分完整包、分离完整硬件套装、完整移除原装包装/说明书载体和纸箱；分离外包装不再包含于 intact_pack_waste。源组分使用独立实际收货/库存/去向 kg，不用标称质量，也不由拆封自动推断废弃；实际废弃和发运门分开。 每个 state_pair_ID 保留相同 component_portion_ID/源/组分图、独立起止 UTC 时刻、毛质量及独立实测皮重 kg、端点天平 ID 和校准/核查证书、实际状态/温度/湿度。以全区间完整移动/处理/取样台账核实 no_event_evidence_ID：状态变化配对不得包含新增、移除、取样或未解决保管变化。两端均用经校准、分辨率适宜的秤重新称量同一保留部分，保留原始带符号测值/不确定性，不能由库存闭合推断任一端点。采集全池及原更正历史的每次配对和全部实测期初/期末库存；端点或无事件证明无效/缺失即不完整。 每个部分/搬运部分区间按stage_mass_measurement保留原始校准毛/皮重样本、时间戳、完整合格频次及明确缺口，独立于接收量/闭合。 裸载体直接称量记weighing_holder_mode=NONE、实证no_container_evidence_ID及实际无外部载具，此时tare_kg=0为实物缺席证明而非缺数。若有供应方实际可重复使用收集/称重容器，记录唯一ID/型号/完整本体与盖BOM/原生参考/来源阶段及责任证明。其完整制造/维护/运输/终结向量仅在实际有界废物供应方处理/搬运向量内，按capital_method寿命及complete_method来源守恒处理；服务名本身不证明包含。扣皮重后不再重复计制造。任何实际本地载具不在该实证完整边界内，须先具名增加自身生命周期卡/协议才完整；未知载具责任为不完整。 | D/R/U及部分/库存质量：kg；实际阶段驻留：s；完整处理驱动量：唯一U来源kg；部分/搬运驱动量：kg*s；份额：比例；ID：标识符，无物理单位；n_j_unit=D_j_unit：源n_j与供应商分母D_j的实际原始资源/服务参考单位，按每个真实源保留；B_j_exchange_units：每项原B_j交换的实际属性/单位，与n_j/D_j及驱动量kg或kg*s分开保留；端点毛/皮重 kg；端点 UTC 时刻；区间 s/h；端点 C 及 %RH；阶段采样时间/驻留/频次/缺口s；毛/皮重kg；积分kg*s；ID无物理单位；收集容器原生D为实际完整实物计数Item(s)，逐交换单位另存；缺席/状态ID是标识符 | 逐真实移动、独立库存观察和每次无事件同部分起止配对，及原记录更正 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原始ID；签署阶段/缺席证据；完整性核对 |
| cp_capital | support | building_support; shelf_support; counter_support; lighting_support; checkout_support; camera_support; admin_device_support; logger_support; receiving_balance_support; receiving_tape_support | 实测源台账 | mode; asset_ID; model; BOM; stage_ID; D_a; D_a_unit; B_a_x; B_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_new_a_h; f_old_a_h; V_new_a; V_old_a; reserved_m2_h; reserved_device_h; all_beneficiary_exposure; provider_ID; owner_ID; pool_ID; version; Q; D_provider_a; f_a_h; exposure_area_basis_ID; surface_ID; level_ID; surface_count; polygon_vertices_m; excluded_void_polygons_m; geometry_measurement_date; geometry_instrument_ID; surface_area_m2; beneficiary_reservation_ID; reserved_area_m2_h; reserved_interval_h; expected_lifetime_reservation_history; all_actual_lifetime_reservation_history; logger_ID; physical_device_interval_ID; logger_interval_h; served_union_polygon_ID; served_union_m2; beneficiary_union_m2; logger_direct_device_h; logger_shared_device_h; logger_device_h_h; logger_all_union_m2; all_logger_device_h; channel_ID; channel_overlap_audit_ID; measurement_asset_ID; measurement_asset_type; measurement_asset_model; measurement_asset_BOM; measurement_interval_ID; measurement_interval_start; measurement_interval_end; measurement_direct_device_h; measurement_shared_device_h; measurement_reserved_seconds_h; all_measurement_reserved_seconds; measurement_device_h_h; all_measurement_device_h; measurement_owner_map_ID; instrument_calibration_record_ID; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_ID | 记录实际完整安装实例、原面积/数量、供应商原始参考D_provider_a及完整源向量单位；测每个受益方暴露量并保留全部历史版本。读取签署完整生命周期范围/物料清单、原维护/更换/运输/终结记录及包排除项，不用目录材料代理。 使用校准几何测量，以米测实际建筑地板、各层水平搁板及柜台工作面；保留不重叠单元/时间预留及同基准预期/实际寿命历史。 多通道记录仪采集一次实体设备区间及同时服务的并集几何，不对温度和湿度通道各记整设备小时；唯一划分按 logger_method。 在实际本店收货/质量检验/库存测量位置，逐实体资产/型号/序列号/物料清单识别台秤和完整卷尺并计数。逐受益方测唯一设备预留区间起止，含准备、失败尝试、校准及闲置/未用预留。冻结完整互斥的原设备时间责任图；onsite_measurement_method 仅把秒换为实体设备小时一次。保留实际校准证书/核查记录、完整原生命周期源/阶段原单位分母及全历史暴露修订，不能假定归独立实验室。 | m2; Item(s); m2*h; 设备*h; 比例; m ；h 实际记录仪区间；m2 服务并集及各受益方分区；本地测量区间 UTC 时刻及 h；预留秒 s；实体设备小时 设备*h | 逐原事件及修订 | 全池及全部寿命历史 | 实际全部受益方源边界 | 每参考流 | 校准；原始ID；完整分母及签署阶段范围 |
| cp_services | support | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | 实测源台账 | source_ID; event_ID; provider_ID; provider_stage; provider_D; provider_D_unit; provider_B_x; provider_B_unit; actual_n; source_hours; direct_n_h; shared_n; line_seconds_h; all_line_seconds; endpoint_seconds_h; all_endpoint_seconds; capture_n; FOV_m2_seconds_h; all_FOV_m2_seconds; byte_seconds_h; all_byte_seconds; direct_byte_seconds_h; shared_byte_seconds; bytes_per_GB; network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h; scope; presence; owner_ID; pool_ID; version; Q; mode; local_hardware_ID; local_hardware_model; local_hardware_BOM; hardware_stage; hardware_owning_row; hardware_contract_ID; hardware_original_denominator; hardware_source_owner; capture_n_unit; capture_provider_D; capture_provider_D_unit; frame_ID; qa_job_ID; qa_attempt_ID; qa_original_ID; qa_job_status; qa_job_owner_h; qa_job_stage; qa_stage_actual_n; qa_stage_provider_D; qa_stage_provider_B_x; qa_stage_direct_h; qa_stage_shared_n; qa_stage_reserved_seconds_h; all_qa_stage_reserved_seconds; qa_job_V_x; qa_job_D; qa_job_count_unit; z_m_x; D_m; external_source_native_unit; external_exchange_property_unit; complete_source_ID; complete_stage_ID; d_h; all_driver; attributed_n; qa_origin_event_ID; qa_origin_time; qa_request_event_ID; qa_request_time; qa_reservation_event_ID; qa_reservation_time; qa_origin_evidence_ID; core_raw_x; external_raw_m_x | 测真实唯一网络区间、购物篮/管理事件行秒、图像帧、冻结视场图、字节×时间及独立日常检验事件。保留直接/共享模式、所有受益方、原始n/B/D及源阶段排除项。每个唯一整套qa_job_ID从有证据的原始QA申请或实际资源预留中较早发生者开始计数，早于样品提交或检验完成。保留qa_origin_event_ID/qa_origin_time及原始申请/预留事件ID与时刻，并有qa_origin_evidence_ID；缺席事件类型须实际缺席证据，不虚构时间戳。样品提交前取消及无结果任务仍保留在同一原始任务台账，纳入全部实际已执行/预留资源。不以成功结果或后续正式接单作为任务起点。保留qa_attempt_ID、每个实际执行阶段、取消/失败/无结果状态、原单一任务责任方、实际阶段活动/单位及完整任务参考向量。测量整包样品交接及实验室所有实际样品/载体去向。实际实验室资源、样品处置、实验室资本、运输及样品处理仍在实测任务向量内；牺牲原包W/I仍属failed_pack及F运输，不在实验室向量重复。记录同单位实际帧数capture_n/capture_provider_D，核对独立CPE/路由器及NVR/介质合同/物料清单归属，并保留远端供应商资本/能源覆盖。不宣称现场安全或符合标准。 实际合同检验针对该完整耳机套装：本体/线缆/转接件原件身份、左右导通、接触及实际委托的声学/电气阶段记录在 qa_job_stage；每个已执行阶段保留自身原始实测资源与方法范围，不套通用成功检验因子。专门研究排除按 qa_boundary。 对完成聚合逐外部模块收集原归一化交换 z_m_x、其同一原始分母 D_m、原源/阶段 ID、活动原单位及各交换属性/单位；D_m 是该模块原量基准，不是本 PCR 的 Q。complete_method 从这些原字段计算 external_raw_m_x；core_raw_x 为本清单已有原分子和 F 制造展开，绝不再分配或再加。 保留core_raw_x为已有核心卡原分子的派生合计，external_raw_m_x=z_m_x*D_m为带原来源/卡链接的派生字段，绝不作为另一独立测量或新增来源。 | h; s; Item(s); 字节; GB*h; m2*s; 比例 ；z_m_x：实际x交换量/D_m；D_m：实际模块原始参考单位；external_exchange_property_unit：逐向量交换属性/单位；QA启动/申请/预留时刻UTC；事件/证明ID为标识符 | 逐原事件及修订 | 全池及全部寿命历史 | 实际全部受益方源边界 | 每参考流 | 校准；原始ID；完整分母及签署阶段范围 |
| cp_transport | support | loaded_transport; empty_transport; idle_transport | 实测源台账 | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; owner_ID; pool_ID; version; n_s; B_s; D_s; source_mode; capacity_basis; capacity_binding_evidence_ID; reservation_freeze_ID; payload_s_c; payload_c_e; payload_e_h; loaded_km_s_c; loaded_km_c_e; loaded_km_e_h; causal_reserved_capacity_s_c; causal_reserved_capacity_c_e; causal_reserved_capacity_e_h; empty_km_s_c; empty_km_c_e; empty_km_e_h; reserved_capacity_s_c; reserved_capacity_c_e; reserved_capacity_e_h; idle_h_s_c; idle_h_c_e; idle_h_e_h; d_s_c; all_d_s; d_c_e; all_d_c; d_e_h; all_d_e; alpha_s_c; beta_c_e; gamma_e_h; o_c_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_total; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; Q; zero_child_evidence_ID; n_s_unit; D_s_unit; B_s_exchange_units | 三个层级均实测源/运单/事件/责任方载荷×载货距离、发车前冻结因果容量×空驶距离、因果容量×有动力闲置时长。分别记录模式、实际限制kg/m3证据、完整互斥子分区、原预留及原始供应商n/B/D。保留实际已分配量、精确分配范围及每个跳层证明，未知/失败/未用记录不得重归一化。 | 载荷/预留容量：kg或有体积限制证据的m3；距离：km；闲置时长：h；载货/空驶驱动量：kg*km或m3*km；有动力闲置驱动量：kg*h或m3*h；份额：比例；n_s_unit=D_s_unit：实际供应商原始活动/参考单位（对应具名服务的t*km、vehicle*km或vehicle*h）；B_s_exchange_units：每项原向量交换的属性/单位，逐项保留，不以驱动量单位替代 | 逐原事件及修订 | 全池及全部寿命历史 | 实际全部受益方源边界 | 每参考流 | 校准；原始ID；完整分母及签署阶段范围 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| direct_branch | 所有清单行 | 纯直接源记录用attributed_n=direct_n_h，不计算不存在的共享分母。shared_n>0时，attributed_n=direct_n_h+shared_n*d_h/all_driver；all_driver为所有实际受益方同单位d_h之和，必须完整、已知、有限、为正，含闲置/失败/未用预留。驱动量覆盖未知为不完整，不围绕已知部分重归一化。direct_n_h/shared_n是电力q_direct_h/q_shared及清洁R_clean_direct_h_m2/R_clean_shared_m2的分单位别名，不是重复测量。运输和处理各直接图保留其实际已分配量。本分支不取消capital_method中必需的正寿命L_a或all_history_e。实际共享公用工程、清洁、网络/管理/支付/安防/质检及运输图均执行本分支。 所有含共享比值的公式均执行该明确分支，包含 logger_method 和 onsite_measurement_method：已证明共享项为零时，在计算前省略该项，不能用零乘未定义比值。共享量未知不等于零。精确已分配记录从实际已分配量起算，仅跳过有证据已经应用的层，并保留源/范围/单位/责任方/池/版本证明。shared_n/direct_n_h/d_h/all_driver 是各控制方法原字段的分单位别名，不是额外测量；使用该方法专属驱动量，不替换成通用驱动。 | mode; direct_n_h; shared_n; d_h; all_driver | attributed_n | ghg-product |
| climate_coverage_method | service_out | 逐实际记录仪/服务区/原责任区间，将每个 climate_timestamp 与预先生效的 configured_cadence_s、起止覆盖及原 response_qualification_ID 核对。保留完整按时序的 temperature_C/relative_humidity_percent 读数和实际时钟/传感器校准证据，不能只有收货读数。每个缺失时刻/区间均以 observed_gap_start/observed_gap_end/gap_coverage_status 明确记录缺口，不插值填补，也不能跨未解决缺口宣称全期覆盖。核对实际 label_condition_source_ID 及 acceptance_condition_source_ID、温湿度限值单位及 limit_time_basis 后才检查观测条件；原文无数值限值就记录该事实，不能转为护理温度或猜测湿度默认值。实际条件、源要求、区域响应、校准或节奏覆盖未知均保持不完整，不能据此判定合格验收。本规则检查记录，不推断商品损坏或新增排放。 | logger_ID; climate_record_ID; climate_timestamp; temperature_C; relative_humidity_percent; climate_clock_ID; climate_clock_calibration_ID; climate_sensor_calibration_ID; configured_cadence_s; cadence_effective_start; cadence_effective_end; observed_gap_start; observed_gap_end; gap_coverage_status; label_condition_source_ID; acceptance_condition_source_ID; actual_temperature_limit; actual_RH_limit; limit_unit; limit_time_basis; response_qualification_ID; climate_original_owner_map_ID; logger_zone_ID; clock_offset_s; temperature_uncertainty_C; RH_uncertainty_percent; coverage_interval_start; coverage_interval_end; calibration_check_time | 温湿度记录覆盖及实际验收条件证据状态 |  |
| service_method | service_out | Q=count(当前final_valid合格完整套装交付的不同original_ID)；service_out=Q/Q=1 Item(s)。两耳罩为一本体。实际撤销已移出final_valid，不再扣第二次。 | original_ID; final_valid; pool_ID; version; Q | 1 Item(s); service_out |  |
| goods_method | failed_pack | N_F=count(当前责任F的不同original_ID)；failed_pack=N_F/Q。N_F>0时W_F=sum(这些原件的original_W_i)，由failed_pack展开W_F/N_F一次。完整台账证实N_F=0则省略该卡及比值，未知失败状态不完整。每个原始W_i为实际供应方发运制造及完整原包装向量：bundled模式original_W_i=supplier_B_x/supplier_D且实证完整套装及二次纸箱范围；original-only模式original_W_i=supplier_B_x/supplier_D+secondary_source_vector_x/secondary_source_count。supplier_D为supplier_B_x独立表示的完整原套装数，覆盖全部来源责任方，绝非目标N_F。secondary_source_count计同一完整纸箱来源服务的全部实际同质原套装，包括失败/未用件；secondary_assigned_count记录目标份额而非分母。每个原件二次包装份额加一次，不给每套加整份已分配纸箱，也不向已含纸箱的bundled W再加纸箱。原生来源分母与每个交换单位分开；材料份额或名义260g不能代替完整向量。独立I_F使用original_I_i及transport_activity。仅商品预测结存predicted_close=opening+receipts+customer_returns+internal_in-gross_customer_handovers-supplier_returns-internal_out-condemned-confirmed_missing。每次实物移动按唯一(original_ID,event_ID)计；gross_customer_handovers含已验收及未验收的全部实际交付。内部transfer_ID成对在汇总抵销。隔离仍为商品，报废一次移为暂存废物，后续发运不再扣商品。residual=observed_close-predicted_close，正为未解释多余、负为短缺，不是闭合修正。样品退出在组件/样品台账分别只计一次，不将纯状态编辑作移动。逐原件supplier_direct_original_hardware_kg=supplier_body_kg+supplier_cable_kg+supplier_adapter_kg，均为独立实测匹配装包前kg。supplier_direct_original_packaging_kg将实际完整source_packaging_component_kg加一次，其中supplier_manual_kg为具名说明书组件，求和后不再另加说明书质量。与独立original_receipt_gross_kg对账并明确实际保管/包装变化，未解决差异保持不完整。要求供应方同原件组件来源kg及实际本体/线/转接件/说明书/包装身份。完整当前组件/BOM状态不改写原制造W。 | original_ID; event_ID; article_ID; region; lot; specification_revision; headphone_body_ID; cable_ID; adapter_ID; instruction_ID; original_packaging_ID; carton_ID; supplier_original_count; source_BOM; supplier_direct_original_hardware_kg; supplier_direct_original_packaging_kg; supplier_body_kg; supplier_cable_kg; supplier_adapter_kg; supplier_manual_kg; original_receipt_gross_kg; source_vector_mode; supplier_B_x; supplier_D; assigned_secondary_vector_x; secondary_source_vector_x; secondary_source_count; secondary_assigned_count; original_W_i; original_I_i; responsibility; final_valid; Q; N_F; W_F; I_F; N_F_status; zero_failure_evidence_ID; opening; receipts; customer_returns; internal_in; gross_customer_handovers; supplier_returns; internal_out; condemned; confirmed_missing; observed_close; recipient; physical_state; acceptance_event_ID; acceptance_revocation_ID; financial_only; return_purpose; pool_ID; version; actual_count; actual_cable_length_m; cable_connector_mm; adapter_input_mm; adapter_output_mm; connector_verification_record_ID; supplier_revision_match_ID; observed_label; actual_component_BOM; tare_instrument_ID; supplier_record_ID; scope_evidence_ID; route_absence_ID; qa_sample_ID; qa_job_ID; lab_sample_dispatch_kg; lab_sample_return_kg; sample_frame_ID; random_selection_record_ID; sample_selection_n; sample_frame_count; random_seed_record; selected_original_ID; condemnation_event_ID; transfer_ID; state_transfer_ID; receiving_balance_asset_ID; receiving_tape_asset_ID; instrument_calibration_record_ID; package_seal_state; no_audition_event_evidence_ID; manual_revision_ID; dry_clean_inspection_ID; visible_damage; dust_moisture_observation; storage_zone_ID; supplier_same_original_proof_ID; source_packaging_component_ID; source_packaging_component_kg | N_F/Q；独立商品计数残差 | ghg-product |
| power_method | electricity_in | E_h=sum_source(q_direct_h+q_shared*a_h)；原始q以kWh计，electricity_in=3.6*E_h/Q MJ。功率记录模式q=sum(mean_W*delta_seconds)/3600000 kWh；区间kWh电表模式使用校准的终读数减初读数，二者互斥。不得对已积分区间再次积分。 本规则所有共享比值表达式均受 direct_branch 条件控制：已证明不存在/为零的共享部分在计算前省略，仅实际正共享部分才计算完整有限正同单位分母。实际已分配源量保留有证据的精确范围量，不用全源量替代或重复目标归属。 | q_direct_h; q_shared; a_h; served_m2_h; served_h_h; reserved_device_seconds_h; all_driver; mean_W; delta_seconds; opening_kWh; closing_kWh; mode; E_h; Q | 3.6*E_h/Q MJ |  |
| clean_method | cleaning_in | 每个实际原合同 clean_job_ID/pass_ID 以预约时实测冻结预留表面固定 D_clean_job_m2=R_clean_job_m2>0。每原任务/原单位 D 及原池/版本独立保留。R_clean_direct_h_m2 是实际精确分至 h 的预留；已证明没有共享量时 q_clean_job_h=R_clean_direct_h_m2，不计算不存在比值。仅 R_clean_shared_m2>0 时用 q_clean_job_h=R_clean_direct_h_m2+R_clean_shared_m2*R_clean_target_m2/R_clean_all_m2，其中 R_clean_all_m2=sum_all_h(R_clean_target_m2)=R_clean_shared_m2 为全部受益方（含失败/取消/未用预留）同任务完整互斥已知有限正预留面积图。直接/共享集合互斥，R_clean_job_m2=sum_all_h(R_clean_direct_h_m2)+R_clean_shared_m2。已精确分至目标/原池/版本的预留从其实际已分配量起算，不能用整任务量省略因子替代。R_clean_h_m2=sum_job(q_clean_job_h)；卡 cleaning_in=R_clean_h_m2/Q m2 记录原单位预留服务活动。其逐属性/单位源展开只能执行下列源阶段函数，不能用 q_clean_job_h 乘含精确责任方资源的整任务供应商向量。逐实际源阶段及相容交换 x 仅选一个 clean_source_extent。JOB 表示实际原始源贡献已归该完整原任务，但尚未分至受益方 h。FINAL_OWNER 表示 clean_source_raw_x 已实际分至精确 clean_original_owner_ID/clean_original_pool_ID/clean_original_version，并以实际原源/阶段、交换单位、已分配范围、clean_source_proof_ID 及 clean_included_layers 证明每个已应用层。按适用的 transport_activity/treatment_activity/capital_method 先形成 JOB 或 FINAL_OWNER 原始贡献；实际原单位活动/供应商 D、处理部分/模式或寿命份额已在其中仅应用一次。FINAL_OWNER 仅跳过已证明已应用的层；源/范围/单位/责任方/池/版本或层证据缺失即不完整，不能改为 JOB 或回填全源量。B_clean_unassigned_job_x=sum(仅 JOB 阶段的 clean_source_raw_x)。B_clean_exact_h_x=sum(仅精确匹配本 h/池/版本的 FINAL_OWNER 阶段 clean_source_raw_x)；其他责任方的精确资源不进入 h。B_clean_job_all_x=B_clean_unassigned_job_x+sum_all_h(B_clean_exact_h_x)=clean_independent_all_source_x，以完整原任务源记录独立核对，覆盖实际准备/路途/执行/失败/中止/取消/未用预留阶段，包含作业/完成面积为零情形。JOB 与精确责任方集合互斥，原源/阶段/物理范围记录不得重复或有未解释缺口，每个相容 x 分单位保留原始守恒。目标 h 的 B_clean_job_h_x=(q_clean_job_h/D_clean_job_m2)*B_clean_unassigned_job_x+B_clean_exact_h_x。仅未分配 JOB 资源承接预留面积份额。FINAL_OWNER 实际资源仅加一次，不再乘面积、供应商/原单位 D、寿命份额或责任因子，也不能回填其整任务/全源量。RETAIL 按 complete_method 仅接收一次 sum_job(B_clean_job_h_x)/Q 作为清洁逐属性/单位原始贡献，不再作目标归属。不能为原单位卡构造统一全任务 B/D 因子；即使 q_clean_job_h 为零也不能删除有证据的实际精确责任方阶段。作业/完成面积仅独立结果质量核查，不作分母、成功因子或删除资源理由。实际完整源边界保留配方/水/工具/洗涤/清洁自生废物废水/人员设备运输/资本/终结阶段，排除已列门店电力/本地仪器/记录仪相同阶段和商品残余处理，不重复所含水/化学品/废水。合同价格不是生命周期清单。 | source_ID; pass_ID; clean_job_ID; original_contract_ID; reservation_freeze_ID; reserved_surface_map_ID; reserved_polygon_vertices_m; R_clean_job_m2; R_clean_direct_h_m2; R_clean_shared_m2; R_clean_target_m2; R_clean_all_m2; R_clean_h_m2; D_clean_job_m2; provider_ID; scope; overlap_stage; Q; owner_ID; pool_ID; version; worked_surface_m2; completed_surface_m2; cleaning_attempt_ID; executed_stage; job_status; assigned_scope; assigned_layer_proof_ID; clean_mode; clean_vector_exchange_units; q_clean_job_h; clean_source_stage_ID; clean_source_extent; clean_source_raw_x; clean_source_exchange_unit; clean_original_owner_ID; clean_original_pool_ID; clean_original_version; clean_source_proof_ID; clean_included_layers; clean_original_source_ID; clean_original_stage_ID; clean_original_native_activity; clean_original_native_D; clean_original_vector_x; clean_original_vector_units; B_clean_unassigned_job_x; B_clean_exact_h_x; B_clean_job_all_x; B_clean_job_h_x; clean_independent_all_source_x; clean_source_portion_ID | R_clean_h_m2/Q m2; B_clean_unassigned_job_x; B_clean_exact_h_x; B_clean_job_all_x; B_clean_job_h_x; sum_job(B_clean_job_h_x)/Q | ghg-product |
| waste_method | intact_pack_waste; hardware_kit_waste; wrapper_waste; carton_waste | 每个互斥载体状态g，D_g_target为实际实测目标独占发运净kg，或D_g_consignment*m_g_target/all_m_g，其中all_m_g=sum_all(m_g_source)>0来自独立测得完整同状态源质量；若供应商已分至目标/池/版本则保留实际已分配D_g_target，不能用整运单量。不得重复乘源比例。g=intact/kit/wrapper/carton 分别对应 D_intact_target/D_kit_target/D_wrapper_target/D_carton_target。output=sum(D_g_target)/Q kg；独立保留实测接收门R_g及其当前同状态源图，绝不由D推断R。待运废物predicted_close=opening_held+condemned_kg+actual_returned_kg-dispatched_kg-sampled_exit_kg+independently_measured_state_change_kg-confirmed_missing_kg；residual=observed_close_held-predicted_close，正为超额/负为短缺。不得由余差倒推状态变化或由湿重减少推断排放。U_g为按运单/尝试/退回/源追踪、最终完全处理的唯一同状态接收净kg，不能假定等于D。完整处理一次使用供应商U_g/D_provider向量；实际拒收/部分处理使用其实际活动/向量，不宣称完整处理。无移动状态修改替换原记录。 | D_g_target; D_intact_target; D_kit_target; D_wrapper_target; D_carton_target; D_g_consignment; m_g_target; all_m_g; m_g_source; gross_kg; tare_kg; R_g; U_g; D_provider; consignment_ID; attempt_ID; return_ID; source_ID; opening_held; condemned_kg; actual_returned_kg; dispatched_kg; sampled_exit_kg; independently_measured_state_change_kg; confirmed_missing_kg; observed_close_held; Q | 发运kg/Q；独立接收门及待运库存核对 |  |
| transport_method | 所有清单行 | transport_activity是源/运单/事件/责任方方程、分模式驱动量、完整子分母及已证明分配范围跳层的唯一控制规则；其实际分层Inputs在此适用，不另设第二套分配规则，也不另选o_c_h。实际原单位供应商n_s/B_s/D_s及其单位与分配驱动量独立保留。F入场仅选择原F部分；供应商/顾客/废物退回保留所有真实尝试。核实精确载货/空驶/有动力闲置供应商覆盖；未覆盖阶段采用已有具名且互斥的loaded_transport/empty_transport/idle_transport活动。资产运输先入V_a再乘一次寿命比例，已覆盖阶段不在其他模块重复。 | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; owner_ID; pool_ID; version; n_s; B_s; D_s; source_mode; capacity_basis; capacity_binding_evidence_ID; reservation_freeze_ID; payload_s_c; payload_c_e; payload_e_h; loaded_km_s_c; loaded_km_c_e; loaded_km_e_h; causal_reserved_capacity_s_c; causal_reserved_capacity_c_e; causal_reserved_capacity_e_h; empty_km_s_c; empty_km_c_e; empty_km_e_h; reserved_capacity_s_c; reserved_capacity_c_e; reserved_capacity_e_h; idle_h_s_c; idle_h_c_e; idle_h_e_h; d_s_c; all_d_s; d_c_e; all_d_c; d_e_h; all_d_e; alpha_s_c; beta_c_e; gamma_e_h; o_c_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_total; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; Q; zero_child_evidence_ID; n_s_unit; D_s_unit; B_s_exchange_units | 分单位原始运输分子 | ghg-product |
| complete_method | 所有清单行 | 对每个相同交换身份/属性/单位x，把外部归一化z_m_x恢复为原始分子z_m_x*D_m；实际原始分子保持原始量。每个实际源按shared_method/capital_method/support_method/transport_method仅分配一次。RETAIL_x=(core_raw_x+sum(disjoint attributed external_raw_m_x))/Q。core_raw含已展开F制造及已在核心的电力，不能遗漏或再加一次。按原始源/事件/资产/时间/生命周期阶段去重，不能仅比较供应商ID。不得把kg与MJ相加或把归一化量加至原始量。每张具名支持卡须配实际身份及原始分母；所有存在的型号/供应商记录必须完整。GOODS_x=RETAIL_x+sum_i_in_S(original_W_i+original_I_i)/Q仅为可选另名系统；完整RETAIL不要求加入S。  core_raw_x 为已有电力、F 原制造及其他核心卡实际未归一化分子；external_raw_m_x=z_m_x*D_m，按原源阶段取得原量后才执行剩余一次归属。可选 GOODS 的 original_W_i/original_I_i 与 cp_goods 同名原字段。| core_raw_x; z_m_x; D_m; external_raw_m_x; source_ID; stage_ID; owner_ID; pool_ID; version; Q; original_W_i; original_I_i | RETAIL_x；可选GOODS_x | ghg-product |
| capital_activity | building_support; shelf_support; counter_support; lighting_support; checkout_support; camera_support; admin_device_support; logger_support; receiving_balance_support; receiving_tape_support | D_a为原始实际安装面积/数量；V_a_x=(D_a/D_provider_a)*B_a_x与实际已完整原始V_a_x两模式互斥。f_a_h=e_a_h/L_a；最终报废时f_a_h=e_actual_a_h/all_history_e。activity_a_h=D_a*f_a_h/Q，单位为原始D_a_unit；供应商单位向量=V_a_x/D_a；展开仅f_a_h*V_a_x/Q一次。完整阶段包及所有历史替换差量执行capital_method，不再乘D_a或走报废余量捷径。 logger_support 的 e_a_h=logger_method 得出的 logger_device_h_h，两通道共用一次实体设备区间；L_a/最终 all_history_e 在全部期间/受益方使用相同实体设备小时方法。 receiving_balance_support/receiving_tape_support 的 e_a_h=onsite_measurement_method 得到的 measurement_device_h_h，预期 L_a 和最终 all_history_e 使用同实体设备小时基准，全部历史受益方记录仅替换一次。 | asset_ID; model; BOM; mode; D_a; D_a_unit; D_provider_a; B_a_x; B_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new_a_h; f_old_a_h; V_new_a; V_old_a; pool_ID; version; Q; exposure_area_basis_ID; surface_ID; level_ID; surface_count; polygon_vertices_m; excluded_void_polygons_m; geometry_measurement_date; geometry_instrument_ID; surface_area_m2; beneficiary_reservation_ID; reserved_area_m2_h; reserved_interval_h; expected_lifetime_reservation_history; all_actual_lifetime_reservation_history; logger_device_h_h; measurement_device_h_h | activity_a_h; f_a_h*V_a_x/Q | ghg-product |
| support_activity | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | 逐实际源保留原单位provider_B_x/provider_D及actual_n；仅展开attributed_n/provider_D*provider_B_x一次。network_h_h=direct_n_h+shared_n*endpoint_seconds_h/all_endpoint_seconds（网络源实际小时）；payment_n_h=direct_n_h+shared_n*line_seconds_h/all_line_seconds（唯一原授权尝试）；admin_h_h对实际处理小时用相同行时间事件图。capture_n_h=direct_n_h+capture_n*FOV_m2_seconds_h/all_FOV_m2_seconds，使用包含空预留区的互斥冻结完整视场图。storage_GBh_h=(direct_byte_seconds_h+shared_byte_seconds*byte_seconds_h/all_byte_seconds)/(bytes_per_GB*3600)；GB的bytes_per_GB=10^9，不是GiB。每个存储数据包保留原采集图；存储不重分配采集。qa_n_h=sum(不同原始启动 qa_job_ID 的 qa_job_owner_h)。qa_job_ID从实际原始QA申请或实际资源预留中较早发生者启动，以qa_origin_event_ID/qa_origin_time及原始申请/预留记录证明，绝不始于样品到达、完成检验或有效结果。样品提交前取消仍保留该原始任务及实际已执行/预留资源向量，后续提交/状态更改不产生另一任务。一项原整包合同任务具有冻结且有证据的原用途单一责任方/池；qa_job_owner_h对该责任方为1，对其他已证明责任方为0，绝不由后期验收或S/F/T/O变化推断。取消/中止/无有效结果任务仍按这些原始启动任务统计；同一任务状态修改或重复qa_attempt_ID不增加任务数。每项任务qa_job_D=1 Item(s)，实际qa_job_V_x为所有尝试中唯一识别的已执行阶段资源向量之和，包括准备、预留/闲置、失败、取消处置、实际实验室运输及样品/载体去向。共享阶段资源用attributed_stage_n=qa_stage_direct_h+qa_stage_shared_n*qa_stage_reserved_seconds_h/all_qa_stage_reserved_seconds，执行direct_branch，使用全部任务受益方同单位实测预留处理秒完整分母，含未用/失败预留；然后仅展开attributed_stage_n/qa_stage_provider_D*qa_stage_provider_B_x一次。每个原任务绑定其自身实测阶段构成供应商向量qa_job_V_x/qa_job_D；相容原始量合计前保留独立任务/状态供应商记录。无有效结果或完成检验数为零不能删除实际阶段资源，也不得套用完整成功检验因子。独立订立的检验合同具有新qa_job_ID，但同一未开封原件实际再提交时仍保留实际qa_original_ID；仅实际新包使用新original_ID。所有重复尝试、真实发运/退回event_ID及样品处理保留原制造责任，不产生第二个F原件；sampled_exit_kg及actual_returned_kg对每次真实不同移动仅记录一次，状态修改不产生移动。仅共享源存在时按direct_branch计算完整正分母。网络排除另行记录的支付/管理/安防后台阶段。资本/本地电力排除仅针对已在building_support、shelf_support、counter_support、lighting_support、checkout_support、camera_support、admin_device_support或electricity_in中的精确原本店源/资产/阶段，须记录排除源ID及阶段。每个远端网络/银行/后台/采集/存储/实验室供应商自身必需的建筑、设备、能源、维护、运输及寿命终结仍由实际完整服务背景承担。不同供应商ID本身不能证明互斥。本地路由器/调制解调器/CPE生命周期仅归实际network_support端点连接合同，含真实完整对象/型号/物料清单、制造/安装、维护/更换、资产运输及终端处理；本地录像机/NVR/存储介质生命周期按相同完整对象要求仅归实际storage_support的GB*h合同。记录local_hardware_ID、hardware_owning_row、hardware_contract_ID及精确原hardware_stage；camera_support和checkout_support明确排除这些独立硬件对象，网络/存储排除已计量门店电力。完整服务向量须证明按capital_method分配硬件寿命、原始分母及全历史更正；源区间至SKU仅归属一次，已分至最终责任方的源量保留其实际已分配量。合同/物料清单/阶段覆盖缺失保持未验证，绝不设零或假定相机/收银包含它。采集单位为一帧实际已处理图像Item(s)：capture_n_unit=capture_provider_D_unit=Item(s)，capture_provider_D统计实际帧，不是任务或秒；使用实际采集provider_B_x/capture_provider_D向量，按实际不同frame_ID计数。直接frame_ID集合与原始共享源capture_n的frame_ID集合互斥，合并后与原源帧台账核对；capture_n为实测共享集合，不是直接细分后再计一次全源帧数。纯直接帧源不计算共享视场分母。qa_original_ID与cp_goods的original_ID为同一身份，不是新包身份。存储仍为上述十进制GB*h实际保留；不得从帧数或存储收费推断供应商向量。这些服务排除商品制造，F原件制造独立在failed_pack中。 质量检验运输和处理阶段分别使用 transport_activity 和 treatment_activity，逐层保留匹配原单位活动/驱动量；资产阶段用 capital_method。qa_stage_reserved_seconds 仅用于具有因果关系的同阶段处理/设备/人员资源，不能对已物理归属的源再乘目标份额。任务向量由实际源/阶段记录组装，不能仅从合同价格或检验数推断。 本规则所有共享比值表达式均受 direct_branch 条件控制：已证明不存在/为零的共享部分在计算前省略，仅实际正共享部分才计算完整有限正同单位分母。实际已分配源量保留有证据的精确范围量，不用全源量替代或重复目标归属。 | source_ID; event_ID; provider_ID; provider_stage; provider_D; provider_D_unit; provider_B_x; provider_B_unit; actual_n; source_hours; direct_n_h; shared_n; line_seconds_h; all_line_seconds; endpoint_seconds_h; all_endpoint_seconds; capture_n; FOV_m2_seconds_h; all_FOV_m2_seconds; byte_seconds_h; all_byte_seconds; direct_byte_seconds_h; shared_byte_seconds; bytes_per_GB; network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h; scope; presence; owner_ID; pool_ID; version; Q; mode; local_hardware_ID; local_hardware_model; local_hardware_BOM; hardware_stage; hardware_owning_row; hardware_contract_ID; hardware_original_denominator; hardware_source_owner; capture_n_unit; capture_provider_D; capture_provider_D_unit; frame_ID; qa_job_ID; qa_attempt_ID; qa_original_ID; qa_job_status; qa_job_owner_h; qa_job_stage; qa_stage_actual_n; qa_stage_provider_D; qa_stage_provider_B_x; qa_stage_direct_h; qa_stage_shared_n; qa_stage_reserved_seconds_h; all_qa_stage_reserved_seconds; qa_job_V_x; qa_job_D; qa_job_count_unit; z_m_x; D_m; external_source_native_unit; external_exchange_property_unit; complete_source_ID; complete_stage_ID; qa_origin_event_ID; qa_origin_time; qa_request_event_ID; qa_request_time; qa_reservation_event_ID; qa_reservation_time; qa_origin_evidence_ID | network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h | ghg-product |
| transport_activity | loaded_transport; empty_transport; idle_transport | 按持久源/路段/模式/池/版本记录映射源s -> 运单c -> 原事件e -> 原责任方h。固定capacity_basis=kg；仅有实际体积限制capacity_binding_evidence_ID时用m3，同一父分母不得混合kg与m3。三个层级保持同一source_mode。载货模式：d_s_c=payload_s_c*loaded_km_s_c；d_c_e=payload_c_e*loaded_km_c_e；d_e_h=payload_e_h*loaded_km_e_h，均采用每个子项实际载荷及实际路段距离。空驶模式：d_s_c=causal_reserved_capacity_s_c*empty_km_s_c；d_c_e=causal_reserved_capacity_c_e*empty_km_c_e；d_e_h=causal_reserved_capacity_e_h*empty_km_e_h；每个容量均为该次发车前在reservation_freeze_ID下冻结且与空驶有因果关系的预留量，包括失败/未用预留。有动力静止闲置模式：d_s_c=reserved_capacity_s_c*idle_h_s_c；d_c_e=reserved_capacity_c_e*idle_h_c_e；d_e_h=reserved_capacity_e_h*idle_h_e_h，采用实测闲置时长及该区间实际因果预留容量，包括失败/未用预留。空驶层不能复用载货载荷份额，任何闲置层均不能用距离0或只用时间。每个精确父项的all_d_s=sum_all_c(d_s_c)、all_d_c=sum_all_e(d_c_e)、all_d_e=sum_all_h(d_e_h)；alpha_s_c=d_s_c/all_d_s、beta_c_e=d_c_e/all_d_c、gamma_e_h=d_e_h/all_d_e，且o_c_h=sum_e(beta_c_e*gamma_e_h)。每个精确物理范围内核对all_d_c=d_s_c及all_d_e=d_c_e，缺口或重叠保持不完整，不得强行闭合。子记录构成父项实际同模式范围的完整互斥分区；共享分母须已知、有限、为正、同单位，不围绕未知子项重归一化。若完整zero_child_evidence_ID证明子项驱动量及已分配量均为零，该子项不发生交换，不计算其零分母后代比值；任何实际正活动或未知子项均保留，且除有证明的直接分配外保持不完整。有证明的纯直接层按direct_branch保留实际已分配活动，不计算零/不存在的共享比值。SOURCE模式从实际全源n_s开始：q_s_h=sum_c_e(n_s*alpha_s_c*beta_c_e*gamma_e_h)。CONSIGNMENT模式从精确源/路段/模式/运单实际已分配q_s_c开始，仅跳过有证明已纳入的alpha：q_s_h=sum_c_e(q_s_c*beta_c_e*gamma_e_h)。FINAL_OWNER模式仅保留精确源/路段/模式/事件/责任方/池/版本的实际已分配q_s_h。assigned_scope、included_layers及assigned_layer_proof_ID须证明每个跳层及实际已分配量；较宽源或运单量绝不能仅省略因子就变成目标量。每个未证明下游层仍须一次使用同模式比值。支持/逆向事件责任在活动发生时冻结；后续商品S/F/T/O仅选择原商品入场I_F，不改写已发生支持/逆向活动责任。原始实际活动n_s/q与供应商B_s/D_s独立；仅展开q_s_h*B_s/D_s一次。t*km供应商的loaded_tkm_h=q_s_h（仅原始活动为kg*km时用实际kg*km/1000）；vehicle*km供应商的empty_vkm_h=q_s_h；vehicle*h供应商的idle_vh_h=q_s_h。完整供应商须有绑定源的载货/空驶/闲置活动及原分母证据，已覆盖阶段不得重复外加。 用n_s_unit=D_s_unit记录实际供应商参考活动单位，并以B_s_exchange_units记录每项原向量交换单位；分配驱动量kg*km/m3*km/kg*h/m3*h不能替代这些原单位。 | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; owner_ID; pool_ID; version; n_s; B_s; D_s; source_mode; capacity_basis; capacity_binding_evidence_ID; reservation_freeze_ID; payload_s_c; payload_c_e; payload_e_h; loaded_km_s_c; loaded_km_c_e; loaded_km_e_h; causal_reserved_capacity_s_c; causal_reserved_capacity_c_e; causal_reserved_capacity_e_h; empty_km_s_c; empty_km_c_e; empty_km_e_h; reserved_capacity_s_c; reserved_capacity_c_e; reserved_capacity_e_h; idle_h_s_c; idle_h_c_e; idle_h_e_h; d_s_c; all_d_s; d_c_e; all_d_c; d_e_h; all_d_e; alpha_s_c; beta_c_e; gamma_e_h; o_c_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_total; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; Q; zero_child_evidence_ID; n_s_unit; D_s_unit; B_s_exchange_units | loaded_tkm_h; empty_vkm_h; idle_vh_h; 按模式逐层的alpha_s_c/beta_c_e/gamma_e_h | ghg-product |
| treatment_activity | intact_pack_waste; hardware_kit_waste; wrapper_waste; carton_waste | 发运D_g_target、独立称量处理前接收R_g及唯一已证完整处理的原始入量U_g独立保留。以portion_ID及completion_proof_ID识别每个原同状态处理前入量部分p：仅该精确部分随后已证完全处理时，U_p才为其独立实测入量净kg；绝不是处理后灰、发运D、全部接收R或重复退回/尝试/状态记录。未证明完成就不能分配完整处理，实际失败/未知活动仍保留，完成状态未知为不完整。完整源j每一层都用U来源kg：u_j_c=sum_p_in_j_c(U_p)；u_c_g=sum_p_in_c_g(U_p)；u_g_h=sum_p_in_g_h(U_p)。p_in_j_c、p_in_c_g及p_in_g_h集合仅将同一源j/阶段及精确父运单/载体/责任范围内这些已完成原入量部分划成互斥分区。U_j_all=sum_all_c(u_j_c)、U_c_all=sum_all_g(u_c_g)、U_g_all=sum_all_h(u_g_h)；alpha_j_c=u_j_c/U_j_all、beta_c_g=u_c_g/U_c_all、gamma_g_h=u_g_h/U_g_all。拒收、未完成或仅接收的部分绝不进入这些完整U分母，原载体层及责任层也不例外。原事件责任来源为报废/丢弃时冻结的完整portion_owner_map_ID，不是后期销售或任意新责任方；未知部分来源不能靠已知部分重归一化填补。拒收/搬运/部分阶段资源源j固定实际stage_ID及实际物理部分区间：k_j_c=sum_p_interval_in_j_c(stage_mean_portion_kg*stage_portion_residence_s)；k_c_g合计该运单/载体相同实际阶段kg*s记录；k_g_h合计该载体/原事件责任方相同实际阶段kg*s记录。stage_mean_portion_kg是实测stage_portion_residence_s内独立观测的实际部分时间加权平均质量，不是旧收货kg或由平衡倒推的质量。保留实际阶段/状态/时间观测及变化，区间质量/来源不能解析则保持不完整。K_j_all=sum_all_c(k_j_c)、K_c_all=sum_all_g(k_c_g)、K_g_all=sum_all_h(k_g_h)；alpha_j_c=k_j_c/K_j_all、beta_c_g=k_c_g/K_c_all、gamma_g_h=k_g_h/K_g_all。同一精确父范围内，完整模式核对U_c_all=u_j_c及U_g_all=u_c_g，部分模式核对K_c_all=k_j_c及K_g_all=k_c_g；缺口/重叠保持不完整，不能强制修正。任何部分/搬运层都不能改用仅接收kg或仅责任参考kg份额。完整与部分源池须由实测物理互斥阶段/资源记录组成，与原源总量核对，同一资源不得在两模式重复；未拆开的全部接收供应商向量不能改标签冒充仅完整U源。每个共享分母覆盖该父项所有实际子项，须已知、有限、为正且模式一致（完整为kg，部分为kg*s）；保留拒收/失败/未用因果记录，不能隐藏未解释源资源。有zero_child_evidence_ID证明的零子项，其完整/部分已分配量为零，对该缺席分配不计算后代比值；拒收/搬运/部分真实资源仍保留在各自实际源记录，未知绝不当零。纯直接层按direct_branch用实际已证明分配量，不求0/0，也不另留建模者可选驱动量。实际n_j及原单位供应商B_j/D_j与这些驱动量独立。SOURCE：q_j_h=sum_c_g(n_j*alpha_j_c*beta_c_g*gamma_g_h)。CONSIGNMENT从实际已分配q_j_c开始，仅跳已证明alpha，保留beta/gamma。CARRIER从实际已分配q_j_g开始，仅跳已证明alpha/beta，保留gamma。FINAL_OWNER仅保留精确源/阶段/模式/部分/事件/责任方/池/版本的实际已分配q_j_h。assigned_scope、included_layers及assigned_layer_proof_ID须证明每个已纳入层及实际已分配量；未证明下游层仅应用一次，全源量不能替代已分配量。实际归属原分子q_j_h*B_j/D_j仅展开一次。废物输出供应商把这些互斥完整/部分向量恢复为原始合计，仅相同身份/属性/单位相加，再除原发运D_g_target一次；输出D_g_target/Q展开为处理分子/Q。迟到处理更正用原历史发运分母及原责任方/池/版本，当期发运0不是新分母。不得对D或R统一套完整处理因子、由二者推断U，或在此废物输出旁再加重复产品处理输入。 用n_j_unit=D_j_unit记录该实际源资源/服务的参考单位，以B_j_exchange_units记录每项原向量交换的属性/单位；完整kg与部分kg*s仅为分配驱动量，不能替代原源或向量单位。 stage_mean_portion_kg仅由stage_mass_measurement按原始实际部分时间序列计算，绝不由接收kg或库存闭合得出。 | treatment_source_mode; source_ID; treatment_stage; stage_ID; consignment_ID; carrier_ID; portion_ID; interval_ID; event_ID; owner_ID; pool_ID; version; completion_proof_ID; portion_owner_map_ID; U_p; u_j_c; U_j_all; u_c_g; U_c_all; u_g_h; U_g_all; stage_mean_portion_kg; stage_portion_residence_s; stage_portion_state; k_j_c; K_j_all; k_c_g; K_c_all; k_g_h; K_g_all; n_j; B_j; D_j; alpha_j_c; beta_c_g; gamma_g_h; q_j_c; q_j_g; q_j_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_extent; D_g_target; R_g; U_g; Q; zero_child_evidence_ID; intake_event_ID; completion_event_ID; n_j_unit; D_j_unit; B_j_exchange_units; stage_mass_sample_ID; stage_mass_timestamp_s; stage_mass_gross_kg; stage_mass_tare_kg; stage_balance_ID; stage_balance_calibration_ID; stage_clock_ID; stage_clock_calibration_ID; stage_interval_start_s; stage_interval_end_s; stage_configured_cadence_s; stage_response_qualification_ID; stage_gap_start_s; stage_gap_end_s; stage_gap_status; stage_mass_integral_kg_s | q_j_h; q_j_h*B_j/D_j; 完整U来源kg或部分阶段kg*s逐层归属处理向量 | ghg-product |
| logger_method | logger_support | 对每台记录仪 physical_device_interval_ID，不论通道数，仅采集一次整集成设备区间 logger_interval_h。独占直接区间产生 logger_direct_device_h。已证明 logger_shared_device_h=0 时，区间归属设备小时等于 logger_direct_device_h，不计算 beneficiary_union_m2/logger_all_union_m2。仅实际 logger_shared_device_h>0 时，测绘固定互斥完整的同时水平服务并集；logger_all_union_m2=sum_all(beneficiary_union_m2，含空/失败预留)=served_union_m2 必须已知有限正，此时区间归属小时=logger_direct_device_h+logger_shared_device_h*beneficiary_union_m2/logger_all_union_m2。已精确分至责任方/池/版本的区间保留实际已分配设备小时及证明，仅跳过已包含归属。对区间归属值求和得 logger_device_h_h；直接/共享实体区间互斥，且 sum_all_h(logger_device_h_h)=all_logger_device_h。温度/湿度通道不得各获整设备小时，重叠服务区在并集中仅计一次。e_a_h=logger_device_h_h；预期 L_a/最终 all_history_e 以同实体设备小时划分覆盖全部寿命受益方，含闲置。capital_method 替换每个历史 fV 版本。共享量、几何、受益方或通道覆盖未知即不完整，不能当零或后选驱动。 | logger_ID; physical_device_interval_ID; logger_interval_h; served_union_polygon_ID; served_union_m2; beneficiary_union_m2; logger_direct_device_h; logger_shared_device_h; logger_device_h_h; logger_all_union_m2; all_logger_device_h; channel_ID; channel_overlap_audit_ID; e_a_h; L_a; all_history_e; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers | logger_device_h_h; e_a_h | ghg-product |
| onsite_measurement_method | receiving_balance_support; receiving_tape_support | 对每个实际 measurement_asset_ID（一台实体收货台秤或一把完整校准卷尺），保留原完整设备/物料清单原单位 D_a 数量及实际 measurement_interval_ID 起止。按原 UTC 秒测实体区间小时=(measurement_interval_end-measurement_interval_start)/3600。同一实体设备时间在全部实际受益方图中仅划分一次，含准备、失败、核查/校准及闲置/未用预留，不能逐称量/尺读数各记整区间。已证明纯直接区间用归属设备小时=measurement_direct_device_h，不求不存在比值。仅 measurement_shared_device_h>0 时用归属设备小时=measurement_direct_device_h+measurement_shared_device_h*measurement_reserved_seconds_h/all_measurement_reserved_seconds，all_measurement_reserved_seconds=sum_all(该区间完整互斥实测原受益方预留秒)>0，且已知有限。已精确分配设备小时保留实际已分配量及原源/责任方/池/版本证明。逐归属区间求和得 measurement_device_h_h，sum_all_h(measurement_device_h_h)=all_measurement_device_h；未解释余差/未知受益方不重分配。e_a_h=measurement_device_h_h；预期 L_a 和最终 all_history_e 以同实体设备小时方法覆盖全部寿命受益方和区间。capital_method 仅应用一次，真实校准/维护源向量先归原资产，保留全部历史替换差量；不能将余量归报废期，或把同一本地对象再计柜台/清洁/实验室。 | measurement_asset_ID; measurement_asset_type; measurement_asset_model; measurement_asset_BOM; measurement_interval_ID; measurement_interval_start; measurement_interval_end; measurement_direct_device_h; measurement_shared_device_h; measurement_reserved_seconds_h; all_measurement_reserved_seconds; measurement_device_h_h; all_measurement_device_h; measurement_owner_map_ID; instrument_calibration_record_ID; D_a; D_a_unit; e_a_h; L_a; all_history_e; source_ID; owner_ID; pool_ID; version; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers | measurement_device_h_h; e_a_h | ghg-product |
| component_stock | intact_pack_waste; hardware_kit_waste; wrapper_waste; carton_waste | 逐实际源 component_ID（含两耳罩/耳垫/头梁的耳机本体、原配线缆、转接件、带所附标签/胶的原装包装及说明书、二次纸箱）保留源起始当前状态及每次真实毛移动，独立称量同状态净 kg。component_predicted_close=component_opening_kg+component_received_kg+component_returned_kg+component_internal_in_kg-component_customer_handover_kg-component_supplier_return_kg-component_internal_out_kg-component_dispatch_kg-component_lab_exit_kg-component_confirmed_missing_kg+component_state_change_kg；component_residual=component_observed_close_kg-component_predicted_close，正为未解释超出、负为未解释短缺。报废/拆封是内部状态转移，不再产生组分出口。intact_pack_waste 内硬件/包装移动共用其唯一实物部分 ID，不另产生额外发运。组分 state_change 使用同一保留已识别部分在无事件区间的独立端点配对称量，不由闭合倒算或音频额定值/材料名称标签推断；当前水分状态变化不改写原供应商基线 W。已知缺失不虚构处理，未解释残差保持不完整。各库存/保管/商品账均区别于最终服务 Q 和 S/F/T/O 源责任。 仅对合格无事件同部分配对，component_state_change_kg=sum_pair((endpoint_end_gross_kg-endpoint_end_tare_kg)-(endpoint_start_gross_kg-endpoint_start_tare_kg))。保留源/组分/部分身份、起止时刻、状态、独立实测皮重及 no_event_evidence_ID；配对不得重叠或重复使用同一部分时间区间。已知真实新增/移除/取样仍属独立移动项，不进入该差值。相匹配合格待处库存部分仅汇总一次为 independently_measured_state_change_kg；这是独立观察，不是闭合调整。 | original_ID; component_ID; source_component_kg; component_opening_kg; component_received_kg; component_returned_kg; component_internal_in_kg; component_customer_handover_kg; component_supplier_return_kg; component_internal_out_kg; component_dispatch_kg; component_lab_exit_kg; component_confirmed_missing_kg; component_state_change_kg; component_observed_close_kg; discard_decision_ID; intact_descendant_exclusion_ID; state_pair_ID; component_portion_ID; endpoint_start_time; endpoint_end_time; endpoint_start_gross_kg; endpoint_start_tare_kg; endpoint_end_gross_kg; endpoint_end_tare_kg; endpoint_start_balance_ID; endpoint_end_balance_ID; endpoint_calibration_record_ID; no_event_evidence_ID; endpoint_state; endpoint_temperature_C; endpoint_relative_humidity_percent | component_predicted_close; component_residual |  |
| stage_mass_measurement | intact_pack_waste; hardware_kit_waste; wrapper_waste; carton_waste | 每个stage_ID中的实际具名portion_ID，保留stage_mass_timestamp_s的独立校准毛/皮重kg、stage_balance_ID/校准及stage_clock_ID/校准。stage_interval_start_s和stage_interval_end_s为实际观察进入/离开时刻，stage_portion_residence_s=stage_interval_end_s-stage_interval_start_s。预先固定stage_configured_cadence_s及响应合格证明，以解析实际质量变化和每次进入/移除/转变，明确stage_gap_start_s/stage_gap_end_s/stage_gap_status。包含实测事件边界样本；实物拆分产生新部分ID时保留来源/部分责任。其中i及next为按原stage_mass_timestamp_s递增的连续具名stage_mass_sample_ID记录；对完整互斥观察区间计算stage_mass_integral_kg_s=sum_i(((stage_mass_gross_kg_i-stage_mass_tare_kg_i)+(stage_mass_gross_kg_next-stage_mass_tare_kg_next))/2*(stage_mass_timestamp_s_next-stage_mass_timestamp_s_i))；仅实际正驻留时stage_mean_portion_kg=stage_mass_integral_kg_s/stage_portion_residence_s。梯形积分仅在独立合格的响应/频次、转变解析及披露积分不确定性下允许；未观察非线性变化、未解决缺口或缺校准均不完整，不跨缺口插值，也不用接收质量默认。已积分称重传感器记录仅在保留相同原始样本序列和同一积分/覆盖证明时作为互斥模式。部分阶段kg*s驱动量在每个匹配责任层用该积分一次，不再乘时长。供应方必要称重/时钟设备归实证完整处理来源的BOM/生命周期向量；实际门店本地仪器另行覆盖并精确排除来源阶段重复。 | portion_ID; stage_ID; stage_portion_residence_s; stage_mean_portion_kg; stage_mass_sample_ID; stage_mass_timestamp_s; stage_mass_gross_kg; stage_mass_tare_kg; stage_balance_ID; stage_balance_calibration_ID; stage_clock_ID; stage_clock_calibration_ID; stage_interval_start_s; stage_interval_end_s; stage_configured_cadence_s; stage_response_qualification_ID; stage_gap_start_s; stage_gap_end_s; stage_gap_status; stage_mass_integral_kg_s | stage_mass_integral_kg_s; stage_mean_portion_kg |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| identity_gate | 所有清单行 | 绑定前每行须有精确实际身份/类型/状态/属性/单位及官方原件直读UUID证据，不推断UUID。未绑定候选行须完成相应数量及供应商边界。 | 逐行原件及回执；实际供应商向量 |
| coverage_gate | 所有清单行 | 已知缺席须有全期直接/共享/房东证据；未知为不完整。实物总移动、最终有效验收及S/F/T/O责任独立。所有协议flow_role行必须属于其过程，复用台账ID且不重复归一化。 | 签署完整台账；协议审计；修订历史 |
| support_gate | 所有清单行 | 资本、运行、信息技术/安防/支付/管理、清洁、日常质检、运输及实际废物源行满足complete_method前不得宣称完整RETAIL；独立审核前科学审核保持待定。 | 具名原子支持记录；向量阶段去重；审核记录 |
| pack_gate | failed_pack; service_out | 核实实际g型号/地区/批次/修订匹配说明书及完整本体/线缆/转接件/说明书/包装来源；以实际同原件供应证据解决任何实际接头方向冲突。所有案例标称质量及音频/温度额定值均不建立实测整套质量、门店运行、供应方LCI或合规；不得要求508824、黑色、英国或案例说明书。 | 实际供应方原始BOM/直接组件重量、接头照片及独立门店/批次/路线证据 |
| state_gate | intact_pack_waste; hardware_kit_waste; wrapper_waste; carton_waste | 分别审计 component_stock、waste_method 和 treatment_activity：实际废弃、同状态 D/R、唯一处理前入场且已完成 U 及部分 kg*s 阶段源；完整包/后代不重复，拆封退回不自动当废物。未完成/拒收阶段保留资源和原责任方。 | 实际签署接收方/部分/完成证据；独立源/库存称量及阶段/时间记录 |
| native_source_gate | 所有清单行 | 每个实际存在来源的supplier_D、D_provider_a、provider_D、capture_provider_D、qa_stage_provider_D、qa_job_D、D_s、D_j、D_provider、D_clean_job_m2及D_m，均为按其各自实际单位独立实证的完整原生来源/参考数量，在B/D或归一化模块还原前须已知、有限且严格为正。覆盖该来源全部原直接责任方及每个互斥共享/未分配份额；目标活动/计数/预留绝不重建或替代原生分母。记录来源身份/版本/范围、完整全责任方原始数量图及独立原生D证明。每项B_x为整个原生D对应的原始交换总量且单位为该交换单位，B_x/D才是每原生参考单位的交换量。实际原始向量与归一化向量模式互斥，仅以原同单位来源活动换算。D_a是实际安装数量/参考面积，不是暴露分母；寿命L_a/all_history_e按固定暴露单位独立为正。最终服务Q须正，整池零产出保持不可归一化。证实零共享或纯直接分支仅省略不存在共享比值，不豁免这些原生D/寿命/Q要求。精确已分配活动保留实际原范围/来源/责任方/池/版本/单位/跳层证明及独立整来源向量守恒，宽来源绝不变成精确目标量。 | 原生D原件证明；完整全责任方数量图；有单位来源向量及已分配层守恒 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_identity | 所有清单行 | 执行scope/configuration/route/pack_gate及每个必需限定。UN4721/473/474/476纳入不扩大本被动473完整套装零售范围，不从宽叶类或说明书条件文字推定录制媒体或电池。 | un-cpc-62242; sennheiser-hd600-manual |
| validate_ledgers | 所有清单行 | 对账原套装计数、本体/线/转接件/说明书身份、组件kg、暂存废物kg、样品转移、独立当前验收及原件S/F/T/O；仅抵销匹配内部转移ID，保留零产出队列。状态变化不是实物移动；已知缺失与有符号未解释残差分开。 |  |
| validate_complete | 所有清单行 | 要求精确兼容原始源合计后除Q一次；所有阶段责任、供应商分母、资产历史替换、不重复分配及双语行/规则/协议/输入一致。缺失模块/身份/未知观测均明确保持不完整，不得默认通过。 | ghg-product |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | unit_process |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 适配实际g的完整原装被动有线开放式动圈包耳耳机套装专门店柜台RETAIL，完成全部固定来源/身份条件后使用；可另列GOODS |
| excluded_use | 整叶音视频/媒体零售；不兼容换能/封闭/有源/无线构造或不匹配的原配套装；通电试听/展示/维修/二手商品；仅制造；家庭使用；把未完成模块当完整 |
| required_metadata | 原货号/区域/批次/修订/BOM/接头；实际门店/渠道/无演示门；池/Q/版本；供应方原生D及守恒W/I；S/F/T/O；支持来源/阶段/寿命记录 |
| required_quality_disclosure | 未绑定行、未验证实际供应方/型号/数量、未解决来源或接头冲突、有符号残差及科学审查待定 |
| update_trigger | 实际套装/BOM/区域/修订/路线/供应方/寿命变化或迟到验收/退回/处理修正 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62242 | official_guidance | UNSD CPC3.0 62242, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62242 | 官方说明4721/473/474/476；仅使用实际473耳机子集 |
| sennheiser-hd600-manual | handbook | Sonova Consumer Hearing GmbH, HD600 instruction manual Publ.03/22 595586/A01, PDF1 English Package contents/Specifications, https://cdn.sennheiser-hearing.com/product-documents/product-downloads/hd-600/instruction_manual/Instruction_manual_HD_600.pdf | 实际同梱本体、3m3.5mm线、3.5→6.35mm转接件/说明书；选配附件、不含线缆约重及额定值限制；非完整BOM/LCI或实际批次 |
| sennheiser-hd600-uk | handbook | Sonova Consumer Hearing UK, HD600 article508824, Specifications/What is included, https://uk.sennheiser-hearing.com/products/hd-600 | 制造商货号身份/规格及实际转接方向冲突；须由实际供应方修订解决，非LCI/现场值 |
| richer-hd600 | handbook | Richer Sounds, Sennheiser HD600 Black, SKU SENN-HD-600 UPC4044155249545, https://www.richersounds.com/sennheiser-hd-600-black/ | 只证明具体黑色实体零售条目；不证明实际场址/库存/交易/无试听或完整BOM |
| ghg-product | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard2011, PDF65 printed63 Tables9.1/9.2, https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅一般过程细分/物理关系分配原则；固定公式/驱动量/门为本PCR采集设计，不宣称完整符合该标准 |
