---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-fruits-and-vegetables
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 原厂金属罐装热保藏果汁菠萝圆片柜台零售

## 1. 范围与适用性

本候选方法覆盖到店顾客经店员协助、在柜台购买原厂密封金属罐装、热保藏、常温放行的Ananas comosus去皮去芯菠萝圆片/圆环，液体介质为菠萝汁，可含柠檬酸。类别可跨品牌和罐规格复用。每个数据集为一个同质配置g：生产商/场址/地区及批次、品种和圆片形态、实际配方/果汁浓度和加酸状态、热保藏路线、金属罐身/端盖/封缝/涂层和直接标签、标称/实测装量、原包装及放行储存条件/期限。不同g和来源/供应方/阶段版本按sb_class与sb_native分层，分别保留数量及向量；不得从案例继承果汁、酸、罐、质量、配方或储存数值。排除生鲜、冷冻、冷藏、糖浆、混合水果、其他水果/形态、非金属容器、沥干/分装/零售加工及其他渠道。允许独立牺牲质检，顾客销售单位保持未开封。本方法为部分增量RETAIL核心，按calc_complete强制完成实际支持/运输/处理；成功商品生产仅在单独命名GOODS系统加入。CPC62221还包括012/013/213/214，本方法为较窄214子集。Del Monte20盎司和15.25盎司原厂展示仅作案例；其果汁/浓糖浆冲突均不证明实际批次配方、完整BOM、LCI或现场准入。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-fruits-and-vegetables |
| classification_refs | CPC3.0 62221; narrower |
| covered_products | 一个同质g的原厂金属罐装热保藏菠萝汁菠萝圆片/圆环实体果品专门店柜台服务，可含柠檬酸；品牌和规格为参数 |
| excluded_products | 生鲜/冷冻/冷藏/混合/糖浆/其他水果/其他形态/非金属容器/沥干/零售切分/分装及其他渠道 |
| representative_product | Del Monte20盎司和15.25盎司果汁菠萝片罐仅为证据案例；任何满足sb_class的生产商均须自备g/BOM/放行/来源记录 |
| production_route | 供应商热处理密封->收货->常温存放展示->店员协助柜台验收；拒收/返工/退回/牺牲质检分开 |
| market_state | 未开原罐销售；独立牺牲质检不产生服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 一个最终有效验收原厂金属罐装热保藏菠萝汁菠萝圆片的柜台零售服务 |
| 数量要求 | 一个最终有效验收原罐的零售服务 |
| 性能要求 | sb_spec的实物/放行/完整性验收，非仅付款 |
| 使用寿命或周期 | 事前固定池期，从收货至最终验收并以晚事件替换原版本 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一个最终有效验收原厂金属罐装热保藏菠萝汁菠萝圆片的柜台零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 生产商地区和SKU/GTIN; 物种和圆片形态; 配方版本和液体介质; 标称及实测原始装量; 完整罐及装箱物料清单; 热处理及保质期放行; 专门门店和柜台渠道; 收货及最终验收门; 池期截止点和版本; 无相关设备的全区域全时段证据; 来源供应方及责任边界; 部分核心和RETAIL/GOODS完成 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| measure_reference | retail_service; failed_original; customer_custody; supplier_custody | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 服务Q、原背景件和实物事件独立计数；不按标称装量或沥干质量换算服务 |
| measure_mass | cleaning_water; cleaning_effluent; whole_can_waste; opened_qa_waste; carton_waste | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 实际同状态整载体净质量，供/排水密度按calc_clean；不替代原制造参考量 |
| measure_energy | retail_ac; hygiene_ac; qa_ac | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | calc_power固定3.6MJ/kWh；运行计量不同于额定功率 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已热处理密封原罐的零售收货保管门 |
| starting_condition_role | foreground_service |
| product_classification_scope | 62221中214保藏水果较窄子集 |
| recursive_input_rule | 不递归生成零售服务；失败原件W_F实际Product投入，只有两个保管附属输出未表征 |
| upstream_dataset_requirement | 完整W、独立I及calc_complete实际支持向量；成功S仅GOODS |
| disclosure | 部分核心、强制完成范围、缺口、不确定度及排除项 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| sb_class | all inventory rows | 只准入常温放行的原厂金属罐装热保藏去皮去芯Ananas comosus菠萝圆片/圆环，介质为菠萝汁，可含柠檬酸，顾客销售保持未开封，并满足sb_route实体专门店柜台渠道。品牌、生产商、品种、原罐规格和加酸状态仅可作为分别同质g分层参数，具备实际配方、果汁浓度、热路线、金属/涂层/闭合/标签/BOM、装量、包装、放行和供应商证据。不得跨g视为等价交换或按标称罐数平均，各g分别发布参考流。其他生产商须自备已核实数据，采用同一责任、实物双账、来源还原、全受益者及最终Q方法。排除其他水果/形态、糖浆/混合/额外成分、生鲜/冷冻/冷藏、非金属/无菌袋/玻璃、沥干/分装/零售加工及其他渠道。零售返工仅为检查/隔离/行政重入，开罐/重封/分装绝不转为准入销售。案例网页和旧Codex仅支持可能类别结构，不证明当前合规、完整BOM、LCI或实际门店准入。 | codex-pineapple-1981; un-cpc-62221 |
| sb_native | all inventory rows | 分别保留原g、来源k、组分X、实际原生活动n_gk、来源交换分子A_gkr、原参考分母D_gk及单位/产出门/期间/状态、全受益者归属h。同一来源-阶段-范围有三种互斥表示：RAW采用A_gkr*n_gk/D_gk；NORMALIZED采用x_gkr*n_gk且有x=A/D证据，仅为来源对账还原A=x*D一次；EXACT_ATTRIBUTED_RAW采用已证明归属准确g/h/池/版本的原交换分子，只跳过有记录的已应用层。不得对原始分子再乘D、以参考D代实测活动，或将已除Q的最终向量再次分配。原生质量/件数/面积/能量保持原值，只按同g实测参考质量或实际组成换算，n不是销售Q。先合计互斥来源/组分分子，再按专用h层归属一次，最终除Q一次。完整罐/资产/合同包及所含X与独立组分互斥；部分来源须有签署的互斥X/阶段覆盖图，缺项完成前新增具名原子卡。正活动的相容D未知/零或范围未知阻止完成，不记零。 | ghgp-product-2011 |
| sb_executed | all inventory rows | 独立维护原来源S/F/T/O责任账和实际零售事件负荷账。退回、拒收、行政返工、库存重入、采样、损失及再售保留original_ID/g，每原件最终有效验收最多计一个服务。原W/I按当前责任归属；已执行收货、拒收、退回、闲置、清洁、维护、运输、处理均保留原事件池实测分子，不因后售/移交/退款消失。实物保管、责任和发票取消分别记录，未知保留。使用前资产破损/损失及已执行修理/安装/运输即使零暴露或零产出也须保留，不得因零服务或残值抵扣而删除。非准入路线活动隔离为披露的独立层，保留真实资源及责任，绝不静默准入。 | ghgp-product-2011 |
| sb_lifetime | building_asset; shelf_asset; pos_asset; camera_asset; luminaire_asset; router_asset; cloth_asset | 逐实际资产j，预期寿命分母L_expected_j覆盖有证据的全所有者/全用途寿命，单位与暴露相同，不得代以当前g/池Q或当前预留量。寿终E_actual_j包括每个历史受益者、其他产品类和所有者、闭店/闲置预留及实测使用，历史f更新替换全部原所有者版本。运行按当前全受益者实测驱动独立分配，不套制造寿命f。修理、维护、运输及寿终先附着准确资产范围，再按同一寿命分一次，已证明归属除外。使用前损失导致寿命实测为零时不得采用0/0：按事前有记录的采购用途/预留容量全受益者责任账保留完整实发制造/安装/修理/运输/损失处理，归属/预留未知阻止完成。不得默认寿命或无损失。 | ghgp-product-2011 |
| sb_route | all inventory rows | 要求有日期的门店品类/陈列记录证明果蔬专营、实际准入配置g现场在架、店员协助的消费者柜台交易及实际保管移交。网购/批发/配送页面均不证明这些事实。排除混合品类非专门店、批发、网上销售、到店自提、配送和餐饮。调查所有服务区域的收货/后仓/展示/柜台/退回/暂存废物/员工/卫生/支持区，包括直接/共享/房东/租用/临时/备用设施。全池期含营业/闭店/闲置/维护区间，须有相互一致的资产/合同、房东记录、电路调查及有日期检查，证明无商品/设施加热冷却（含外购及非制冷剂系统）、固定燃烧或制冷剂设备。未知或实际服务设备使方法不适用，直至具备经审查的有类型设备运行/泄漏/介质方法。必要照明、POS、网络、安防、行政、清洁和质检仍纳入。 | un-cpc-62221; jrc-retail-2013 |
| sb_spec | failed_original; retail_service; customer_custody; supplier_custody | 仅就Del Monte证据案例，网页标题/配料为果汁/酸，营销为浓糖浆；保留冲突，以实际批次证据解决而不继承任一说法。图示20盎司（567克）和列出15.25盎司均为案例，不是类别规格限制或实测装量，营养份量运算绝不证明整罐内容物。完成前须核实实际批次/GTIN/地区/配方、热处理/储存/保质期放行、含内含水的原始果肉/果汁/酸用量、实测原始净内容物；沥干果肉为不同数量，不得由净装量推断。取得完整罐身/端盖/封缝/涂层/标签/油墨/胶黏剂和二三级包装BOM、实际质量及向量。非BPA不识别涂层化学组成，外观不识别金属。W_i严格限于供应商发运界的原内容物、罐身/端盖/封缝/涂层及直接附着标签/油墨/胶黏剂的制造，排除另列的瓦楞纸箱及任何另列二三级包装。W_c/I_c仅属于该完整纸箱，I_i仅属于初次入场的罐来源份额；共享货运活动按calc_transport的实际来源份额分开，绝不全额同时归罐和箱。若供应商原W或I已捆绑纸箱/包装，须有签署的原阶段/组分清单证据，分离或重建互斥罐与箱向量，保留原来源总量及准确阶段/来源ID；不得任意按质量拆环境向量。分离未知阻止完成。不追加组分重复W_i。完整互斥组分替代须先有独立卡。销售验收要求罐完整、批次/日期清晰、在已放行期限内并有检查；封缝/凹损/腐蚀/泄漏/胀罐/拒收件隔离。不虚构安全数值限值。 | delmonte-pineapple-juice; codex-pineapple-1981 |
| sb_owner | failed_original; retail_service; customer_custody; supplier_custody | 从零售收货保管起，至消费者最终有效实物验收止；后期撤销修正原池。W_i仅覆盖sb_spec的供应商发运界完整罐/内容物/直接标签对象，排除独立纸箱/包装；I_i仅为发运至收货的初次入场中该对象的互斥来源份额，与I_c分开。捆绑运输须证明阶段分离并计一次，无法分离则不完整。每截止点唯一S_i/F_i/T_i/O_i合计1：最终有效销售；零售负责的失败/丢失/牺牲/外部保留但验收无效；有继续W/I责任文件的移交；及开放/未决库存。T需接收者/系统/来源移交协议，供应商退回不自动取消背景。RETAIL以failed_original加入W_F并以完成方法加入独立I_F。S的W/I仅属于单独GOODS，T/O携带原来源。再售不重复W/I。验收有效的财务退款不改变Q或移动；无退回撤销仍删除服务并修改原分子/归属，即使商品在外。 当前S/F/T/O只重分原W_i及初次I_i；真实零售返工/退回/质检/废物/其他事件负荷始终属于原事件池，不受后期S或T抹除。后期修订仅在实测事件记录被纠正时替换该记录，并重算其原池最终Q，绝不删除真实事件。 | ghgp-product-2011 |
| sb_integrity | all inventory rows | 热处理使生鲜呼吸方程不适用；密封不证明零透过/泄漏、湿质量恒定或零外界通量。记录实际完整性事件及完整件/暂存载体独立端点质量。将失败罐隔离于具名封存载体。内部果汁、蒸气或捕集冷凝液不是对外基本交换，须计量实际完整载体/捕集存量/样品去向。不由湿损推断气体/干质量。实际外界转移、疑似发酵或未解释变化须在完成前新增经审查的化学组分/状态/路径专用原子扩展，独立验证测量/背景/方向；未知保持不完整，不记零。本加工路线不强加通用气体模型。 | codex-pineapple-1981 |
| sb_complete | all inventory rows | 展示核心为部分边界：资产卡覆盖制造/安装，AC覆盖本地运行。calc_complete强制互斥加入I_F、全部实际纸箱/来源/资产/质检/废物运输、后台服务向量、资产修理/寿终及实际完全/部分处理。仅customer_custody和supplier_custody是未表征实物附属输出，废物输出须处理。任何真实额外清洁剂、纸、袋、膜/托盘、卫生资源、吸收物、气体或变化载体，完成前须新增具名双语原子卡/协议/方法并同步，不得通用其他投入或零省略。排除并披露顾客出行/使用/烹饪/家庭罐处置，不给替代抵扣。必要员工/支持占用留在完成中。完整RETAIL不要求S制造。 | ghgp-product-2011; jrc-retail-2013 |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| receiving | 收货及来源责任 | required | 全部验收/拒收/失踪原件收货及原包装 | 前景服务 | Q |
| retail | 常温存放及协助柜台交接 | required | 全池含失败/闲置/晚退回事件 | 前景服务 | Q |
| infrastructure | 完整资产制造及寿命归属 | required | 实际服务结构/展示/结账/照明/网络/安防/擦布资产 | 前景服务 | Q |
| hygiene | 仅水外货架清洁 | required | 实际清洁及有记录的无事件区间和卫生完成 | 前景服务 | Q |
| quality | 日常检查及牺牲核验 | required | 日常记录及独立样品检测批次，含失败 | 前景服务 | Q |
| residual | 封存载体暂存及发运 | required | 每次报废/采样/发运/退回及保留库存区间 | 前景服务 | Q |
| transport | 互斥运输及最终向量完成 | required | 每个实际原来源路段及遗漏阶段模块，无则证明不存在 | 前景服务 | Q |

### 过程：收货及来源责任 (`receiving`)

#### 输入

##### 产品流

###### 原厂完整金属罐装热保藏菠萝汁菠萝圆片 (`failed_original`)

仅当前F责任的原来源等效件计入制造，包括失败、失踪和牺牲件，不是全部收货。采用逐件完整发运向量W_i，独立完成入场运输。 计算方法：calc_goods。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：原厂完整金属罐装热保藏菠萝汁菠萝圆片
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_F/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_goods`
- 来源：delmonte-pineapple-juice; ghgp-product-2011

###### 一个准入罐配置的完整原瓦楞运输纸箱 (`carton_input`)

一个实际同质纸箱型号，含全部纸板、印刷、胶和封口；按完整原容器数，不按内含罐kg。 计算方法：calc_carton。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：一个准入罐配置的完整原瓦楞运输纸箱
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：归属原纸箱数/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_carton`
- 来源：jrc-retail-2013

### 过程：常温存放及协助柜台交接 (`retail`)

#### 输入

##### 产品流

###### 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`retail_ac`)

使用点的本地照明、POS、路由器、安防和实际服务支持用电，活动/闲置/固定来源互斥。流UUID不证明供应方/电压/电力组合。 计算方法：calc_power。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：E_h_MJ/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_retail_power`
- 来源：ghgp-product-2011

###### 外包门店网络接入连接 (`network_access`)

实际原连接来源小时，供应方排除端点电力/资本及支付/行政/采集/存储服务。 计算方法：calc_digital。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：外包门店网络接入连接
- 流属性/单位：时长 / h
- 数量规则：sum_z(sourceh_z*endpoint_reserved_seconds_z_h/all_endpoint_reserved_seconds_z)/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`
- 来源：ghgp-product-2011

###### 完整柜台支付授权后台事件 (`payment_event`)

一次实际协议定义授权尝试，含失败处理；实测混合购物篮处理份额。 计算方法：calc_digital。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：完整柜台支付授权后台事件
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_z(n_z*target_processing_seconds_z_h/all_processing_seconds_z)/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`
- 来源：ghgp-product-2011

###### 完整门店库存记录处理后台事件 (`admin_event`)

一次实际固定记录处理操作，组分/来源范围明确，不是通用管理项目。 计算方法：calc_digital。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：完整门店库存记录处理后台事件
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_z(n_z*target_processing_seconds_z_h/all_processing_seconds_z)/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`
- 来源：ghgp-product-2011

###### 一个门店安防原始采集帧的后台生产 (`capture_event`)

本卡单位是一个原始帧。采集原n_capture_c和原D_capture_frames，二者均以原始帧数表示，并记录B_capture范围和冻结视场图。其他供应方单位不满足本帧方法。本地摄像头运行/资本仍独立。 计算方法：calc_digital。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：一个门店安防原始采集帧的后台生产
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_c(n_capture_c*a_c_h)/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`
- 来源：ghgp-product-2011

###### 门店原安防数据后台保存 (`storage_service`)

实际互斥原数据包字节时间，1GiB=2^30字节且1h=3600s。保存排除采集生产及本地设备。 计算方法：calc_digital。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：门店原安防数据后台保存
- 流属性/单位：数据量乘时长 / GiB*h
- 数量规则：归属存储GiB*h/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`
- 来源：ghgp-product-2011

#### 输出

##### 产品流

###### 一个最终有效验收原厂金属罐装热保藏菠萝汁菠萝圆片的柜台零售服务 (`retail_service`)

一个最终有效同质罐服务，不是商品制造。实物保管与修正服务为独立台账。 计算方法：calc_goods。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：一个最终有效验收原厂金属罐装热保藏菠萝汁菠萝圆片的柜台零售服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_sale`
- 来源：ghgp-product-2011

###### 实际交给消费者的完整原菠萝片罐头 (`customer_custody`)

完整罐总实物交接H，含起初未接受的移动，按原件/事件计一次。未表征保管附属输出，不额外加W/I。变化/已开状态须扩展。 计算方法：calc_goods。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：实际交给消费者的完整原菠萝片罐头
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：H/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_sale`
- 来源：ghgp-product-2011

###### 实际退给供应商的完整原菠萝片罐头 (`supplier_custody`)

实际供应商退回总交接N_supplier_out；T责任须另有继续来源协议，不必等于实物数。未表征保管附属输出。 计算方法：calc_goods。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：实际退给供应商的完整原菠萝片罐头
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_supplier_out/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_sale`
- 来源：ghgp-product-2011

### 过程：完整资产制造及寿命归属 (`infrastructure`)

#### 输入

##### 产品流

###### 完整门店建筑结构包 (`building_asset`)

一个实际建筑基础/围护/楼面及安装向量，排除可移货架、全部通电设备和运行。 计算方法：calc_asset。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：完整门店建筑结构包
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_j(e_recorded_j_h/L_expected_j)/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：ghgp-product-2011

###### 完整常温展示货架单元 (`shelf_asset`)

一个同质完整货架型号及组装，含涂层/紧固件，不是主要金属kg。 计算方法：calc_asset。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：完整常温展示货架单元
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_j(e_recorded_j_h/L_expected_j)/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：ghgp-product-2011

###### 完整柜台POS终端 (`pos_asset`)

一个实际完整终端型号/BOM，不另计内含电子子部件。 计算方法：calc_asset。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：完整柜台POS终端
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_j(e_recorded_j_h/L_expected_j)/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：ghgp-product-2011

###### 完整门店安防摄像头 (`camera_asset`)

一个实际完整摄像头型号/BOM，后台服务及运行独立。 计算方法：calc_asset。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：完整门店安防摄像头
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_j(e_recorded_j_h/L_expected_j)/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：ghgp-product-2011

###### 完整门店照明灯具 (`luminaire_asset`)

一个实际完整灯具型号含驱动器/灯架，本地运行AC另计。 计算方法：calc_asset。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：完整门店照明灯具
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_j(e_recorded_j_h/L_expected_j)/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：ghgp-product-2011

###### 完整门店网络路由器 (`router_asset`)

一个实际完整路由器型号/BOM，接入服务及本地AC另计。 计算方法：calc_asset。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：完整门店网络路由器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_j(e_recorded_j_h/L_expected_j)/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：ghgp-product-2011

###### 完整可复用棉质货架擦布 (`cloth_asset`)

一个实际完整擦布型号含缝线，按实测清洁面积寿命；保留湿液为库存核对，不是棉制造。 计算方法：calc_asset。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：完整可复用棉质货架擦布
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_j(e_recorded_j_h/L_expected_j)/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：ghgp-product-2011

### 过程：仅水外货架清洁 (`hygiene`)

#### 输入

##### 产品流

###### 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`hygiene_ac`)

仅实际表计本地清洁设备任务电量；直接不存在须设备及全期日志，不以空白代替。 计算方法：calc_power。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：E_h_MJ/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_hygiene_power`
- 来源：ghgp-product-2011

###### 门店入口饮用级清洁水 (`cleaning_water`)

实际仅水外货架清洁入口供水，区别于果汁内水、擦布内水及卫生完成。 计算方法：calc_clean。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：自来水 `e5fef5ef-cb14-4e50-b037-cbf93e30b87c`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：归属供水kg/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_clean`
- 来源：jrc-retail-2013

#### 输出

##### 废物流

###### 仅水货架清洁的整股液体污水 (`cleaning_effluent`)

仅在零售商外部保管移交门实际输出的整股液体载体，含夹带污物。内部生成/收集/暂存/转移为状态核对，不是本交换；接收方入口/完整处理资格独立。 计算方法：calc_clean; calc_waste。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：仅水货架清洁的整股液体污水
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：sum实际外部D_h/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_clean`
- 来源：jrc-retail-2013

### 过程：日常检查及牺牲核验 (`quality`)

#### 输入

##### 产品流

###### 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`qa_ac`)

已核实完整质检供应方边界外的本地检查秤/仪器运行。 计算方法：calc_power。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：E_h_MJ/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_qa_power`
- 来源：ghgp-product-2011

###### 完整外包原罐装量及包装核验一次服务 (`qa_service`)

一个固定同质检查协议检测批次，签署完整试剂/仪器/样品/废物范围，不代替实测小时；实际样品去向可见。 计算方法：calc_qa。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：完整外包原罐装量及包装核验一次服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：count distinct run_ID/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_qa`
- 来源：codex-pineapple-1981

### 过程：封存载体暂存及发运 (`residual`)

#### 输出

##### 废物流

###### 含食品及原标签的完整未开封拒收菠萝罐封存废物 (`whole_can_waste`)

实际当前整载体含未开罐/内容物/标签，排除已开质检罐和分离纸箱。 计算方法：calc_waste。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：含食品及原标签的完整未开封拒收菠萝罐封存废物
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：归属实际发运kg/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：jrc-retail-2013

###### 含原罐及标签的封存已开菠萝质检残余物 (`opened_qa_waste`)

实际零售保留已开质检食品/罐/标签载体，排除供应方内含处置及额外实验室化学品。实际新增组分须匹配扩展。 计算方法：calc_waste。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：含原罐及标签的封存已开菠萝质检残余物
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：归属实际发运kg/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：jrc-retail-2013

###### 分离的已用完整瓦楞运输纸箱废物 (`carton_waste`)

实际当前纸板/印刷/胶/封口载体，区别于原纸箱制造计数及食品罐载体。 计算方法：calc_waste。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：分离的已用完整瓦楞运输纸箱废物
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：归属实际发运kg/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：jrc-retail-2013

### 过程：互斥运输及最终向量完成 (`transport`)

#### 输入

##### 产品流

###### 非制冷承重约束公路货运载货路段 (`loaded_freight`)

固定本模式实际同质车型/供应方/路线和原分母。全部燃料/运行在核实模块内，设备制造/维护仅在声明且去重后纳入。 计算方法：calc_transport。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：非制冷承重约束公路货运载货路段
- 流属性/单位：质量乘距离 / tkm
- 数量规则：归属载货活动量/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：ghgp-product-2011

###### 非制冷公路货运车辆空驶路段 (`empty_freight`)

固定本模式实际同质车型/供应方/路线和原分母。全部燃料/运行在核实模块内，设备制造/维护仅在声明且去重后纳入。 计算方法：calc_transport。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：非制冷公路货运车辆空驶路段
- 流属性/单位：车辆距离 / vehiclekm
- 数量规则：归属空驶活动量/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：ghgp-product-2011

###### 非制冷货运车辆通电静止闲置 (`idle_freight`)

固定本模式实际同质车型/供应方/路线和原分母。全部燃料/运行在核实模块内，设备制造/维护仅在声明且去重后纳入。 计算方法：calc_transport。 本卡每次仅实例化一个实际g/对象/状态/来源/阶段/供应方版本；不同规格分别建来源实例，按sb_native保留原生A/D/n/X，最终h/Q一次。名称为类别角色模板，不是多对象合并交换。

- 选定流：非制冷货运车辆通电静止闲置
- 流属性/单位：车辆时长 / vehicleh
- 数量规则：归属闲置活动量/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：ghgp-product-2011

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| alloc_source | all inventory rows | 每卡仅合计匹配本卡准确对象/型号/状态/供应方/阶段的记录，不合计其他行。优先直接细分：每个同单位同质来源k及全部受益者h，q_k_h=q_direct_k_h+q_shared_k*d_k_h/all_d_k。先拆活动/闲置/固定同单位组分并与母表核对，再分配，绝不混加驱动量维度。活动POS/路由器按实测设备活动秒，闲置/固定按预留设备秒。区域照明/一般设施按服务m2*s。包含闭店/闲置/失败/空置预留。q_k_h已分配，后续不重分。仅从实际包含子表的母表扣子表。全受益者驱动量未知/零为不完整，不等分。 | ghgp-product-2011 |
| alloc_asset | building_asset; shelf_asset; pos_asset; camera_asset; luminaire_asset; router_asset; cloth_asset | calc_asset使用每个完整实际同质型号/BOM，不用主材。建筑结构包排除货架/设备/灯具/路由器/擦布和运行，其他资产卡互相排除。建筑和货架分别用独立实测服务m2*h，通电设备用预留设备h，可复用擦布用清洁m2。保留每个历史责任者原实测e_recorded及原向量/阶段。维护/运输/寿终单独计，除非有精确核实的完整生命周期包并删除重叠向量。累计预期比例<=1，暴露/寿命未知或剩余为不完整。 | ghgp-product-2011; jrc-retail-2013 |
| alloc_waste | whole_can_waste; opened_qa_waste; carton_waste; cleaning_effluent | 实测净发运是整载体数量，库存为独立核对。保留每次发运/退回尝试；U为calc_waste中经实际完整处理证据核实的唯一独立实测同状态处理前湿净入口，绝不是处理后残重。须有实际组成/状态和完整处理边界的签署接纳，不只许可证/收据。拒收/部分处理不是完全处理，变化/分离载体须新原子扩展和映射。整载体内食品/金属/液体不是重复组分废物或基本排放。先直接细分再用同状态实测来源份额；清洁水采用实际每次清洁m2的全受益者比例；生成污水独立记录清洁来源责任比例，沿暂存携至真实外部输出，不对已归属外部载体再次乘清洁面积比例。不重复组成/去向比例或库存修正。 | jrc-retail-2013 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | receiving | failed_original | 原始事件/区间/来源台账 | original_ID; event_ID; pool_ID; version; cutoff; acceptance; S_i; F_i; T_i; O_i; W_i; I_i; N_open; N_receipt; N_internal_in; R; H; N_supplier_out; N_internal_out; N_condemn; N_missing; N_close; recipient; state; W_i_scope; I_i_scope; W_c_scope; I_c_scope; provider_packing_split_evidence; source_stage_dedup_ID; origin_event_ID; origin_event_pool; g; source_k; source_representation; native_activity_n_gk; native_unit; native_gate; A_gkr; D_gk; x_gkr; component_X; component_scope; source_stage_extent; applied_layers; exact_owner_pool_version; original_quantity_record; native_conversion_evidence | 收货员扫描原件/事件ID，记录标签/原厂放行/BOM，校准秤称整罐收货量并截止独立盘点。主商品/来源台账供cp_sale读取，同一原记录不重复测量。事前计划初/末牺牲装量/包装核验使用不同样品及calc_qa，不假定复用已消耗样品。 从实际供应商原件采集W_i_scope/I_i_scope、纸箱W_c_scope/I_c_scope、provider_packing_split_evidence和source_stage_dedup_ID；与cp_carton核对互斥来源/阶段总量。 原量不预除Q；按calc_goods汇总，归属后最终只除一次Q。 从签署原记录采集g/来源表示/原生分子分母及单位门、所需原生活动、组分覆盖、准确原数量及已用层证据；按sb_native对账互斥整包/组分总量后才归属h和除Q。自营活动不需虚构供应商合同，真实合同整包须实际完整阶段证据。 | 计数; kg; 无量纲责任; 日期 | 每事件/每区间，初末独立核对 | 全池含闭店/闲置/失败及后期修正 | 全部验收/拒收/失踪原件收货及原包装 | 每参考流 | 具名责任人签原记录、校准、原供应方范围、独立核对；缺失不当零，不可校准/未知覆盖则不完整 |
| cp_sale | retail | retail_service; customer_custody; supplier_custody | 原始事件/区间/来源台账 | original_ID; event_ID; pool_ID; version; cutoff; acceptance; S_i; F_i; T_i; O_i; W_i; I_i; N_open; N_receipt; N_internal_in; R; H; N_supplier_out; N_internal_out; N_condemn; N_missing; N_close; recipient; state; W_i_scope; I_i_scope; W_c_scope; I_c_scope; provider_packing_split_evidence; source_stage_dedup_ID; origin_event_ID; origin_event_pool; g; source_k; source_representation; native_activity_n_gk; native_unit; native_gate; A_gkr; D_gk; x_gkr; component_X; component_scope; source_stage_extent; applied_layers; exact_owner_pool_version; original_quantity_record; native_conversion_evidence | 柜台人员逐次记录实物交接/退回/拒收/返工/内部进出及原件/事件/接收者/状态和验收历史。独立截止审核员冻结Q和S/F/T/O，与cp_goods读取同一主台账，不重复收货。纯财务调整区别于验收撤销。 原量不预除Q；按calc_goods汇总，归属后最终只除一次Q。 从签署原记录采集g/来源表示/原生分子分母及单位门、所需原生活动、组分覆盖、准确原数量及已用层证据；按sb_native对账互斥整包/组分总量后才归属h和除Q。自营活动不需虚构供应商合同，真实合同整包须实际完整阶段证据。 | 计数; 日期; 无量纲责任; 复用kg核对 | 每事件/每区间，初末独立核对 | 全池含闭店/闲置/失败及后期修正 | 全池含失败/闲置/晚退回事件 | 每参考流 | 具名责任人签原记录、校准、原供应方范围、独立核对；缺失不当零，不可校准/未知覆盖则不完整 |
| cp_retail_power | retail | retail_ac | 原始事件/区间/来源台账 | circuit_ID; source_ID; mode; meter_open_kWh; meter_close_kWh; rollover; calibration_correction; mean_W; delta_seconds; q_direct_k_h; q_shared_k; d_k_h; all_d_k; parent_contains; task_ID; Q; g; source_k; source_representation; native_activity_n_gk; native_unit; native_gate; A_gkr; D_gk; x_gkr; component_X; component_scope; source_stage_extent; applied_layers; exact_owner_pool_version; original_quantity_record; native_conversion_evidence | 能源技术员绘制回路/来源边界，读取校准初末表或互斥区间功率仪，记录每区间及互斥活动/闲置/固定/全受益者驱动量；保留校准、时钟同步及母子表拓扑。 原量不预除Q；按calc_power汇总，归属后最终只除一次Q。 从签署原记录采集g/来源表示/原生分子分母及单位门、所需原生活动、组分覆盖、准确原数量及已用层证据；按sb_native对账互斥整包/组分总量后才归属h和除Q。自营活动不需虚构供应商合同，真实合同整包须实际完整阶段证据。 | kWh; W; s; MJ; m2*s; 无量纲比例 | 每事件/每区间，初末独立核对 | 全池含闭店/闲置/失败及后期修正 | 全池含失败/闲置/晚退回事件 | 每参考流 | 具名责任人签原记录、校准、原供应方范围、独立核对；缺失不当零，不可校准/未知覆盖则不完整 |
| cp_hygiene_power | hygiene | hygiene_ac | 原始事件/区间/来源台账 | circuit_ID; source_ID; mode; meter_open_kWh; meter_close_kWh; rollover; calibration_correction; mean_W; delta_seconds; q_direct_k_h; q_shared_k; d_k_h; all_d_k; parent_contains; task_ID; Q; g; source_k; source_representation; native_activity_n_gk; native_unit; native_gate; A_gkr; D_gk; x_gkr; component_X; component_scope; source_stage_extent; applied_layers; exact_owner_pool_version; original_quantity_record; native_conversion_evidence | 能源技术员绘制回路/来源边界，读取校准初末表或互斥区间功率仪，记录每区间及互斥活动/闲置/固定/全受益者驱动量；保留校准、时钟同步及母子表拓扑。 原量不预除Q；按calc_power汇总，归属后最终只除一次Q。 从签署原记录采集g/来源表示/原生分子分母及单位门、所需原生活动、组分覆盖、准确原数量及已用层证据；按sb_native对账互斥整包/组分总量后才归属h和除Q。自营活动不需虚构供应商合同，真实合同整包须实际完整阶段证据。 | kWh; W; s; MJ; m2*s; 无量纲比例 | 每事件/每区间，初末独立核对 | 全池含闭店/闲置/失败及后期修正 | 实际清洁及有记录的无事件区间和卫生完成 | 每参考流 | 具名责任人签原记录、校准、原供应方范围、独立核对；缺失不当零，不可校准/未知覆盖则不完整 |
| cp_qa_power | quality | qa_ac | 原始事件/区间/来源台账 | circuit_ID; source_ID; mode; meter_open_kWh; meter_close_kWh; rollover; calibration_correction; mean_W; delta_seconds; q_direct_k_h; q_shared_k; d_k_h; all_d_k; parent_contains; task_ID; Q; g; source_k; source_representation; native_activity_n_gk; native_unit; native_gate; A_gkr; D_gk; x_gkr; component_X; component_scope; source_stage_extent; applied_layers; exact_owner_pool_version; original_quantity_record; native_conversion_evidence | 能源技术员绘制回路/来源边界，读取校准初末表或互斥区间功率仪，记录每区间及互斥活动/闲置/固定/全受益者驱动量；保留校准、时钟同步及母子表拓扑。 原量不预除Q；按calc_power汇总，归属后最终只除一次Q。 从签署原记录采集g/来源表示/原生分子分母及单位门、所需原生活动、组分覆盖、准确原数量及已用层证据；按sb_native对账互斥整包/组分总量后才归属h和除Q。自营活动不需虚构供应商合同，真实合同整包须实际完整阶段证据。 | kWh; W; s; MJ; m2*s; 无量纲比例 | 每事件/每区间，初末独立核对 | 全池含闭店/闲置/失败及后期修正 | 日常记录及独立样品检测批次，含失败 | 每参考流 | 具名责任人签原记录、校准、原供应方范围、独立核对；缺失不当零，不可校准/未知覆盖则不完整 |
| cp_digital | retail | network_access; payment_event; admin_event; capture_event; storage_service | 原始事件/区间/来源台账 | source_ID; event_ID; interval_ID; capture_ID; packet_ID; B_z; D_z; provider_unit; sourceh_z; endpoint_reserved_seconds_z_h; all_endpoint_reserved_seconds_z; n_z; target_processing_seconds_z_h; all_processing_seconds_z; n_capture_c; FOV_m2_seconds_c_h; all_FOV_m2_seconds_c; a_capture_p_h; storage_mode; byte_seconds_p; source_GiBh_z; target_byte_seconds_z; all_byte_seconds_z; attribution_level; original_owner; original_pool; version; Q; B_capture; D_capture_frames; capture_unit; g; source_k; source_representation; native_activity_n_gk; native_unit; native_gate; A_gkr; D_gk; x_gkr; component_X; component_scope; source_stage_extent; applied_layers; exact_owner_pool_version; original_quantity_record; native_conversion_evidence | IT/控制人保留每供应方签署的组分阶段范围及原B/D/单位。导出原连接区间/端点预留秒、唯一授权/行政处理时间戳、原帧数及带时戳互斥视场面积映射，冻结全部受益者含空置预留。存储责任人导出数据包实际字节/起止时间及采集链接。独立核对原供应方记录和来源/时间去重表，缺来源/采样间隔/映射为不完整。 原采集导出明确以原始帧数记录n_capture_c和D_capture_frames，capture_unit=frame，并记录B_capture原范围；其他单位不合格，不可更名。 原量不预除Q；按calc_digital汇总，归属后最终只除一次Q。 从签署原记录采集g/来源表示/原生分子分母及单位门、所需原生活动、组分覆盖、准确原数量及已用层证据；按sb_native对账互斥整包/组分总量后才归属h和除Q。自营活动不需虚构供应商合同，真实合同整包须实际完整阶段证据。 | h; 事件计数; n_capture_c及D_capture_frames均为原始帧数; s; m2*s; 字节*s; GiB*h; 其他服务的供应方实际原单位 | 每事件/每区间，初末独立核对 | 全池含闭店/闲置/失败及后期修正 | 全池含失败/闲置/晚退回事件 | 每参考流 | 具名责任人签原记录、校准、原供应方范围、独立核对；缺失不当零，不可校准/未知覆盖则不完整 |
| cp_assets | infrastructure | building_asset; shelf_asset; pos_asset; camera_asset; luminaire_asset; router_asset; cloth_asset | 原始事件/区间/来源台账 | asset_ID; model; BOM; source_ID; V_j; e_recorded_j_h; L_expected_j; e_actual_j_h; E_actual_j; f_old_j_h; f_new_j_h; V_old_j; V_new_j; all_history_owner; original_pool; version; repair_vector; freight_vector; terminal_net_kg; removed_parts; attribution_level; preuse_loss_ID; procurement_reserved_exposure_jh; all_procurement_reserved_exposure_j; reservation_record_ID; Q; g; source_k; source_representation; native_activity_n_gk; native_unit; native_gate; A_gkr; D_gk; x_gkr; component_X; component_scope; source_stage_extent; applied_layers; exact_owner_pool_version; original_quantity_record; native_conversion_evidence | 资产责任人逐序列号/型号/BOM记录完整阶段向量及按区域/设备/擦布清洁次实测的原池暴露，含闲置预留和全部受益者。面积用勘测几何和时钟，设备预留用时间戳，擦布按每次清洁面积。保留寿命估计证据/版本及全部历史修理/运输/寿终记录。寿终实称完整终端对象净量并独立核对拆下部件；更新所有历史责任者，不把剩余计给寿终。 原量不预除Q；按calc_asset汇总，归属后最终只除一次Q。 从签署原记录采集g/来源表示/原生分子分母及单位门、所需原生活动、组分覆盖、准确原数量及已用层证据；按sb_native对账互斥整包/组分总量后才归属h和除Q。自营活动不需虚构供应商合同，真实合同整包须实际完整阶段证据。 | 计数; m2*h; h; 清洁m2; 终端kg; 原向量单位 | 每事件/每区间，初末独立核对 | 全池含闭店/闲置/失败及后期修正 | 实际服务结构/展示/结账/照明/网络/安防/擦布资产 | 每参考流 | 具名责任人签原记录、校准、原供应方范围、独立核对；缺失不当零，不可校准/未知覆盖则不完整 |
| cp_clean | hygiene | cleaning_water; cleaning_effluent | 原始事件/区间/来源台账 | pass_ID; source_ID; origin_event_ID; origin_event_pool; external_gate_ID; dispatch_time; return_gate_ID; V_in_m3; rho_in_kg_m3; V_out_m3; rho_out_kg_m3; q_direct_water_p_h; q_shared_water_p; generated_collected_kg; V_collect_m3; rho_collect_kg_m3; q_direct_effluent_p_h; q_shared_effluent_p; q_water_p_h; q_effluent_p_h; pass_owner_fraction_p_h; A_cleaned_p_h; all_A_cleaned_p; liquid_open_kg; liquid_close_kg; actual_additions_kg; actual_removals_kg; sample_exit_kg; observed_evaporation_kg; internal_transfer_ID; cloth_retained_kg; Q; carrier_ID; consignment_ID; attempt_ID; return_ID; state; state_time; gross_a; tare_a; D_a; R_a; intake_ID; receiver_gate_ID; intake_time; intake_kg_c; complete_treatment_evidence_ID; U_c; D_h; R_h; U_h; stage_ID; stage_unit; Y_k; y_k_c; all_y_k; b_k_c; B_k; D_provider; m_c_s; whole_c_state_kg; a_c_s; version; e_s_h; attribution_level; attribution_evidence; held_open; condemned_actual_kg; returned_actual_kg; retained_portion_ID; endpoint_initial_kg; endpoint_final_kg; delta_state_kg; dispatched_actual_kg; sample_fate; confirmed_missing_kg; held_close; stage_resource_source_ID; constituent_ID; Y_provider_k_c_actual; Y_provider_k_c_s_actual; Y_provider_k_c_s_h_actual; Y_provider_k_h_actual; Y_provider_k_extent_actual; provider_actual_record_ID; provider_activity_scope; provider_activity_unit; applied_layers; remaining_stage_share; remaining_layer_records; remaining_layer_denominators; g; source_k; source_representation; native_activity_n_gk; native_unit; native_gate; A_gkr; D_gk; x_gkr; component_X; component_scope; source_stage_extent; applied_layers; exact_owner_pool_version; original_quantity_record; native_conversion_evidence | 清洁员记录实际清洁次/区域/受益者面积、擦布及原事件责任。校准供水表测V_in，内部独立V_collect/rho_collect表测生成/收集，这些及暂存/内部转移记录仅作状态核对。固定V_out表位于真实外部保管移交门并有发运时刻，不是内部排水口。密度用同时段整液已知体积等分样重量法，测温度/秤/容器校准，不用标称污水密度。沿暂存及实际输出/退回保留清洁来源责任图，在calc_waste只读取同一原D_a一次。独立取得接收方处理前intake_kg_c/intake_ID/状态/时间及实际完整处理证据，绝不从发运推入口。独立初末/擦布存量/加入/取出/样品/蒸发用于核对，不扣直接表计输出。未知混合/状态来源部分或无实际外移均不创建排放/处理结果。 原量不预除Q；按calc_clean; calc_waste汇总，归属后最终只除一次Q。 从签署原记录采集g/来源表示/原生分子分母及单位门、所需原生活动、组分覆盖、准确原数量及已用层证据；按sb_native对账互斥整包/组分总量后才归属h和除Q。自营活动不需虚构供应商合同，真实合同整包须实际完整阶段证据。 | m3; kg/m3; 分开的内部/外部/接收方湿kg; 摄氏度; m2; 清洁次数; 无量纲来源/责任/阶段比例; 阶段供应方实际单位 | 每事件/每区间，初末独立核对 | 全池含闭店/闲置/失败及后期修正 | 实际清洁及有记录的无事件区间和卫生完成 | 每参考流 | 具名责任人签原记录、校准、原供应方范围、独立核对；缺失不当零，不可校准/未知覆盖则不完整 |
| cp_carton | receiving | carton_input | 原始事件/区间/来源台账 | carton_ID; source_ID; model; BOM; original_dispatch_kg; W_c; I_c; first_open_event; preopen_loss_event; r_c_h; all_r_c; original_owner; original_pool; version; current_wet_kg; Q; W_i_scope; I_i_scope; W_c_scope; I_c_scope; provider_packing_split_evidence; source_stage_dedup_ID; g; source_k; source_representation; native_activity_n_gk; native_unit; native_gate; A_gkr; D_gk; x_gkr; component_X; component_scope; source_stage_extent; applied_layers; exact_owner_pool_version; original_quantity_record; native_conversion_evidence | 收货员按供应商原记录核对完整纸箱型号/BOM及发运参考质量。扫描唯一纸箱ID及互斥首次开箱/开箱前完整丢失，事件前冻结实际预留罐数映射。保留原W/I、当前全部未用/已用/转交/失踪状态和历史归属；调查残差，不强制闭合。 采集与cp_goods相同的原范围/拆分/去重字段；I_c是共享运输中的纸箱份额，不是第二次整批货运。 原量不预除Q；按calc_carton汇总，归属后最终只除一次Q。 从签署原记录采集g/来源表示/原生分子分母及单位门、所需原生活动、组分覆盖、准确原数量及已用层证据；按sb_native对账互斥整包/组分总量后才归属h和除Q。自营活动不需虚构供应商合同，真实合同整包须实际完整阶段证据。 | 计数; 原始kg; 当前湿kg; 无量纲比例 | 每事件/每区间，初末独立核对 | 全池含闭店/闲置/失败及后期修正 | 全部验收/拒收/失踪原件收货及原包装 | 每参考流 | 具名责任人签原记录、校准、原供应方范围、独立核对；缺失不当零，不可校准/未知覆盖则不完整 |
| cp_qa | quality | qa_service | 原始事件/区间/来源台账 | run_ID; protocol_revision; instrument_ID; calibration; original_ID; sample_ID; aliquot_ID; sample_kg; whole_can_kg; vessel_with_contents_kg; vessel_tare_kg; recovered_contents_kg; original_packaging_residue_kg; retained_kg; spilled_kg; sampling_recovery; result; provider_scope; provider_D; provider_vector; provider_contained_waste; research_plan; source_allocation; Q; g; source_k; source_representation; native_activity_n_gk; native_unit; native_gate; A_gkr; D_gk; x_gkr; component_X; component_scope; source_stage_extent; applied_layers; exact_owner_pool_version; original_quantity_record; native_conversion_evidence | 质检负责人事前固定协议、独立日常/研究目的、仪器、采样计划、验收说明及实验室范围。记录每个实际检测批次及不同初末/分样的回收和缩放；独立分析员审查校准、保管链、牺牲F及实际已开载体去向。缺试验不得虚构合规/零结果。 原量不预除Q；按calc_qa汇总，归属后最终只除一次Q。 从签署原记录采集g/来源表示/原生分子分母及单位门、所需原生活动、组分覆盖、准确原数量及已用层证据；按sb_native对账互斥整包/组分总量后才归属h和除Q。自营活动不需虚构供应商合同，真实合同整包须实际完整阶段证据。 | 检测批次计数; kg; 无量纲回收; 供应方原单位 | 每事件/每区间，初末独立核对 | 全池含闭店/闲置/失败及后期修正 | 日常记录及独立样品检测批次，含失败 | 每参考流 | 具名责任人签原记录、校准、原供应方范围、独立核对；缺失不当零，不可校准/未知覆盖则不完整 |
| cp_waste | residual | whole_can_waste; opened_qa_waste; carton_waste | 原始事件/区间/来源台账 | carrier_ID; consignment_ID; attempt_ID; return_ID; external_gate_ID; return_gate_ID; dispatch_time; state; state_time; source_ID; gross_a; tare_a; D_a; R_a; intake_ID; receiver_gate_ID; intake_time; intake_kg_c; complete_treatment_evidence_ID; U_c; D_h; R_h; U_h; stage_ID; stage_unit; Y_k; y_k_c; all_y_k; b_k_c; B_k; D_provider; m_c_s; whole_c_state_kg; a_c_s; origin_event_ID; origin_event_pool; version; e_s_h; pass_owner_fraction_p_h; attribution_level; attribution_evidence; held_open; condemned_actual_kg; returned_actual_kg; actual_additions_kg; retained_portion_ID; endpoint_initial_kg; endpoint_final_kg; delta_state_kg; dispatched_actual_kg; sample_exit_kg; sample_fate; confirmed_missing_kg; held_close; stage_resource_source_ID; constituent_ID; Q; Y_provider_k_c_actual; Y_provider_k_c_s_actual; Y_provider_k_c_s_h_actual; Y_provider_k_h_actual; Y_provider_k_extent_actual; provider_actual_record_ID; provider_activity_scope; provider_activity_unit; applied_layers; remaining_stage_share; remaining_layer_records; remaining_layer_denominators; carton_ID; model; BOM; original_dispatch_kg; W_c; I_c; first_open_event; preopen_loss_event; r_c_h; all_r_c; original_owner; original_pool; current_wet_kg; W_i_scope; I_i_scope; W_c_scope; I_c_scope; provider_packing_split_evidence; source_stage_dedup_ID; g; source_k; source_representation; native_activity_n_gk; native_unit; native_gate; A_gkr; D_gk; x_gkr; component_X; component_scope; source_stage_extent; applied_layers; exact_owner_pool_version; original_quantity_record; native_conversion_evidence | 废物责任人分别校准并记录每个真实外部发运/退回门和独立接收方处理前湿净入口，绑定唯一入口/状态/时间及实际完整处理证据。保留同状态实测来源部分/整载体分母及各原事件池责任图。每个完整、失败、拒收、退回、部分阶段均采集实际Y_k/y_k_c/单位/D_provider/B_k及各独立分配层的阶段专用归属证据，不由收据推量。独立称结存及无事件同一保留部分两端。纸箱来源范围/去重台账仅作核对，不再制造；真实历史零售事件搬运/运输留在原池。变化状态/缺阶段量/来源比例未知保持不完整。 跳过某层须对应原实际Y_provider_k_c_actual/Y_provider_k_c_s_actual/Y_provider_k_c_s_h_actual/Y_provider_k_h_actual或范围准确文件化的Y_provider_k_extent_actual，及该阶段范围/单位和原数量记录。仅在该实际范围内核算剩余层分母；删除份额时不得保留未分配全Y_k。D_provider/B_k描述参考向量，不是实际活动。 原量不预除Q；按calc_waste; calc_carton汇总，归属后最终只除一次Q。 从签署原记录采集g/来源表示/原生分子分母及单位门、所需原生活动、组分覆盖、准确原数量及已用层证据；按sb_native对账互斥整包/组分总量后才归属h和除Q。自营活动不需虚构供应商合同，真实合同整包须实际完整阶段证据。 | 分开的外发/退回/处理前入口湿kg; 计数核对; 日期; 无量纲来源/运单/事件责任比例; 实际同单位阶段活动和供应方分母; 各已归属范围的原实际阶段单位（与D_provider同单位） | 每事件/每区间，初末独立核对 | 全池含闭店/闲置/失败及后期修正 | 每次报废/采样/发运/退回及保留库存区间 | 每参考流 | 具名责任人签原记录、校准、原供应方范围、独立核对；缺失不当零，不可校准/未知覆盖则不完整 |
| cp_transport | transport | loaded_freight; empty_freight; idle_freight | 原始事件/区间/来源台账 | source_ID; trip_ID; segment_ID; consignment_ID; original_source_ID; original_owner; original_pool; version; mode; transport_purpose; origin_event_ID; origin_event_pool; event_pool_share_s_h; g_carton_source_h; F_i; ownerfactor_s_h; source_stage_scope; attribution_level; attribution_evidence; B_z; D_z; provider_unit; weighed_payloadkg_t_c; idle_seconds_t; payload_tonnes_t_c; all_payload_tonnes_t; distance_km; empty_km_t; predeparture_reserved_kg_t_c; reserved_kg_t_c; idle_h_t; all_reserved_capacity_distance; all_reserved_capacity_time; o_c_h; source_payloadkg_c_s; all_sourcepayloadkg_c; reserved_sourcekg_c_s; all_reserved_sourcekg_c; source_idle_h_c_s; all_source_reservedkg_h_c; source_fraction_c_s; capacity_evidence; provider_coverage; Q; A_provider_z_c_actual; A_provider_z_c_h_actual; provider_actual_record_ID; provider_activity_scope; provider_activity_unit; applied_layers; r_remaining_z_c_h; remaining_layer_records; remaining_layer_denominators; pool_ID; cutoff; CORE_RAW_x; EXTERNAL_RAW_z_x; z_x; activity_ID; stage_ID; owner_ID; constituent_ID; source_scope; duplicate_register; g; source_k; source_representation; native_activity_n_gk; native_unit; native_gate; A_gkr; D_gk; x_gkr; component_X; component_scope; source_stage_extent; applied_layers; exact_owner_pool_version; original_quantity_record; native_conversion_evidence | 物流责任人取得实际来源模块B/D/单位/范围和归属层级、行程/路段/GPS/里程、校准载荷地磅、发车前预留及通电静止闲置时钟。包含全部受益者/失败/空驶路段，匹配来源->运单->原责任者及资产历史。控制人恢复原相容外部原始向量，核对完整来源和去重表后只除一次最终Q。收据/状态编辑不产生实物行程。 采集transport_purpose和origin_event_ID/origin_event_pool/event_pool_share_s_h，与商品当前F_i、纸箱原来源和资产寿命责任分开；核实source_stage_scope及阶段专用已分配层证据。 各数量模式采集原实际A_provider_z_c_actual或A_provider_z_c_h_actual、provider_actual_record_ID、活动范围/单位及已用层证据。较小范围模式中的整段A_t仅为来源模式核对，不得作为该模式实际分子。保留该实际已归属范围内剩余层的实测记录/分母。D_z及归一化B_z不是活动记录。 原量不预除Q；按calc_transport; calc_complete汇总，归属后最终只除一次Q。 从签署原记录采集g/来源表示/原生分子分母及单位门、所需原生活动、组分覆盖、准确原数量及已用层证据；按sb_native对账互斥整包/组分总量后才归属h和除Q。自营活动不需虚构供应商合同，真实合同整包须实际完整阶段证据。 | t; km; tkm; vehiclekm; vehicleh; 预留kg; kg*km; kg*h; 供应方原单位; 各采集数量范围的供应方实际活动单位（与D_z同单位） | 每事件/每区间，初末独立核对 | 全池含闭店/闲置/失败及后期修正 | 每个实际原来源路段及遗漏阶段模块，无则证明不存在 | 每参考流 | 具名责任人签原记录、校准、原供应方范围、独立核对；缺失不当零，不可校准/未知覆盖则不完整 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_goods | failed_original; retail_service; customer_custody; supplier_custody | Q=截止点有最终有效验收的不同original_ID数量，每件最多一次；Q>0时参考输出1 Item(s)=Q/Q。H计unique(original_ID,event_ID)消费者总实物交接，含从未接受；R计实际顾客退回。状态编辑不产生移动。商品专用预计结存=N_open+N_receipt+N_internal_in+R-H-N_supplier_out-N_internal_out-N_condemn-N_missing；N_close为独立盘点。residual_N=N_close-预计结存，正为观察超额，负为短缺。汇总抵消相同内部转移ID。报废仅使商品转入暂存废物一次，不是发运。整件牺牲质检原罐成为F并计一次N_condemn，后期分样退出暂存废物，不再退出商品。N_F=sum_i F_i；W_F=sum_i F_i*W_i。failed_original的N_F/Q逐件展开W_i一次，不再加入W_F。T/O保留来源。晚退回/撤销替换原Q和当前W/I归属/分子版本；真实零售事件原始分子留在原池，以该池最终Q修正归一化值，不新增制造。单独GOODS可在完成RETAIL上加sum_i S_i*(W_i+I_i)/Q。 W_i_scope/I_i_scope明确排除纸箱/其他另列包装；保留provider_packing_split_evidence及source_stage_dedup_ID，与W_c_scope/I_c_scope核对。S/F/T/O修订绝不删除原事件池零售资源或运输，独立修正其原Q。 | original_ID; event_ID; pool_ID; version; cutoff; acceptance; S_i; F_i; T_i; O_i; W_i; I_i; N_open; N_receipt; N_internal_in; R; H; N_supplier_out; N_internal_out; N_condemn; N_missing; N_close; recipient; state; W_i_scope; I_i_scope; W_c_scope; I_c_scope; provider_packing_split_evidence; source_stage_dedup_ID; origin_event_ID; origin_event_pool | Q; N_F; W_F; residual_N; 实物计数 | ghgp-product-2011 |
| calc_power | retail_ac; hygiene_ac; qa_ac | E_k_kWh=meter_close_kWh-meter_open_kWh+rollover+calibration_correction，或sum(mean_W*delta_seconds)/3600000，同回路互斥。不得对已乘时长的乘积再积分。采用alloc_source合计已归属E_h_kWh，E_h_MJ=3.6*E_h_kWh；最终每行=其E_h_MJ/Q。零售/清洁/质检回路/任务ID互斥，仅在证明parent_contains时扣一次嵌套子表。 | circuit_ID; source_ID; mode; meter_open_kWh; meter_close_kWh; rollover; calibration_correction; mean_W; delta_seconds; q_direct_k_h; q_shared_k; d_k_h; all_d_k; parent_contains; task_ID; Q | 归属MJ/Q | ghgp-product-2011 |
| calc_clean | cleaning_water; cleaning_effluent | 每次实际仅水清洁p的入口供水kg=V_in_m3*rho_in_kg_m3。供水归属q_water_p_h=q_direct_water_p_h+q_shared_water_p*A_cleaned_p_h/all_A_cleaned_p，投入量=sum_p q_water_p_h/Q。在内部生成/收集点独立表计V_collect_m3及同时段整液rho_collect_kg_m3，generated_collected_kg=V_collect_m3*rho_collect_kg_m3。记录其来源责任q_effluent_p_h=q_direct_effluent_p_h+q_shared_effluent_p*A_cleaned_p_h/all_A_cleaned_p，记录pass_owner_fraction_p_h=q_effluent_p_h/generated_collected_kg，来源份额完整且分母已知正值。这些仅为原始内部液态/责任记录，不是外部输出或处理。液体唯一输出门是实际移出零售商保管、交给外部污水系统/接收者的交接：在该门及实际发运时刻D_a=V_out_m3*rho_out_kg_m3，密度为同时段整液密度。V_out只指该外部门表，不是内部排水/收集/暂存/转移表。液体实际退回在真实回收门另测。cleaning_effluent卡量为calc_waste将每清洁来源责任映射携至实际发运一次后的sum外部D_h/Q；这是同一原D_a，不是第二数量或再次清洁面积分配。已收集/暂存液体若未真实外移则无发运输出。接收方处理前入口U_c在其独立物理门实测，不由D_a或仅收据推断。入口供水已排除内部回用。独立实测生成/收集、初末液体/擦布存量、加入/取出/样品/蒸发及内部转移用于状态核对，绝不从直接表计D_a扣除或创建完整处理。混合/变化来源映射未知为不完整。无仅水重建方式；本核心不含热水/添加清洁剂/一次性擦巾，实际额外资源完成前须具名扩展。 | pass_ID; source_ID; origin_event_ID; origin_event_pool; external_gate_ID; dispatch_time; return_gate_ID; V_in_m3; rho_in_kg_m3; V_out_m3; rho_out_kg_m3; q_direct_water_p_h; q_shared_water_p; generated_collected_kg; V_collect_m3; rho_collect_kg_m3; q_direct_effluent_p_h; q_shared_effluent_p; q_water_p_h; q_effluent_p_h; pass_owner_fraction_p_h; A_cleaned_p_h; all_A_cleaned_p; liquid_open_kg; liquid_close_kg; actual_additions_kg; actual_removals_kg; sample_exit_kg; observed_evaporation_kg; internal_transfer_ID; cloth_retained_kg; Q | 投入供水kg/Q；真实外部液体发运kg/Q；独立内部状态kg | jrc-retail-2013 |
| calc_asset | building_asset; shelf_asset; pos_asset; camera_asset; luminaire_asset; router_asset; cloth_asset | 同质资产j的完整制造/安装V_j以每1件为分母，展示计数分子=sum_j e_recorded_j_h/L_expected_j。e_recorded为原池实测暴露，预期L与其同单位：建筑/货架m2*h，通电设备h，擦布清洁m2。最终E_actual_j=sum_all_history_h e_actual_j_h，f_final_j_h=e_actual_j_h/E_actual_j。每次寿命/向量修订替换每个历史责任者分子为f_new_j_h*V_new_j，差额delta=f_new_j_h*V_new_j-f_old_j_h*V_old_j。不重启制造或将剩余给寿终期。互斥修理/运输/终端载体向量先归资产再只乘一次同一全部历史f，不再乘制造比例。供应方已准确归原责任者/池/版本时仅跳过该层。整件终端直接净称量已排除拆下部件，绝不再扣。暴露/寿命/阶段/向量未知或剩余阻止完成。若有文件证明完整使用前损失且E_actual_j=0，采集事前签署采购预留procurement_reserved_exposure_jh，单位与该资产暴露相同（建筑/货架m2*h、设备h、擦布计划清洁m2）。损失前冻结并在全部采购受益者（含失败/未用预留）求和：all_procurement_reserved_exposure_j=sum_all_h procurement_reserved_exposure_jh>0。使用前损失固定f_jh=procurement_reserved_exposure_jh/all_procurement_reserved_exposure_j，将完整实际制造/安装及互斥已执行修理/运输/损失处理各归属一次。专用采购也须在同账中证明唯一受益者份额1。不得以零实际暴露或销售Q作为此分母；有证预留总量未知/零则阻止完成，不追溯等分或套默认值。核心资产分子只除Q一次。 | asset_ID; model; BOM; source_ID; V_j; e_recorded_j_h; L_expected_j; e_actual_j_h; E_actual_j; f_old_j_h; f_new_j_h; V_old_j; V_new_j; all_history_owner; original_pool; version; repair_vector; freight_vector; terminal_net_kg; removed_parts; attribution_level; preuse_loss_ID; procurement_reserved_exposure_jh; all_procurement_reserved_exposure_j; reservation_record_ID; Q | 完整资产等效计数/Q和历史替换向量 | ghgp-product-2011 |
| calc_digital | network_access; payment_event; admin_event; capture_event; storage_service | 各原供应方向量B_z保留实际单位/D_z。网络原sourceh_z按endpoint_reserved_seconds_z_h/all_endpoint_reserved_seconds_z分配，含空置/失败预留。唯一支付/行政事件n_z按实际事件内各行的target_processing_seconds_z_h/all_processing_seconds_z分配，比例合计1且保留失败。仅对capture_event，n_capture_c是实际实测原始帧数，D_capture_frames是原供应方以原始帧数表示的分母，capture_unit须为frame。其他供应方单位须另行审查匹配范围/卡，不得改标签当帧。B_capture是恰好D_capture_frames原始帧的供应方向量；a_c_h=FOV_m2_seconds_c_h/all_FOV_m2_seconds_c，来自冻结互斥且有日期的视场面积，含空置预留。采集分子=n_capture_c*a_c_h，不是字节。存储直接方式=sum_p byte_seconds_p/(2^30*3600)*a_capture_p_h，单位GiB*h。互斥汇总方式按target_byte_seconds_z/all_byte_seconds_z分配source_GiBh_z，target_byte_seconds_z=sum_p(byte_seconds_p*a_capture_p_h)，all_byte_seconds_z=sum_all_p byte_seconds_p，限定同一互斥供应方范围；数据包保留原冻结a_capture_p_h。存储不重新分配采集生产。每活动只除Q一次；采集向量分子=(sum_c n_capture_c*a_c_h/D_capture_frames)*B_capture。其他服务向量分子=(活动量/D_z)*B_z，保留其原实际单位。采集/存储/网络/支付/行政来源阶段ID互斥，排除本地AC及设备资本。来源标签不是最终责任归属，仅跳过已证明已应用的准确原责任者/池/版本层。范围/D/单位/映射/采样间隔未知为不完整。 | source_ID; event_ID; interval_ID; capture_ID; packet_ID; B_z; D_z; provider_unit; sourceh_z; endpoint_reserved_seconds_z_h; all_endpoint_reserved_seconds_z; n_z; target_processing_seconds_z_h; all_processing_seconds_z; n_capture_c; FOV_m2_seconds_c_h; all_FOV_m2_seconds_c; a_capture_p_h; storage_mode; byte_seconds_p; source_GiBh_z; target_byte_seconds_z; all_byte_seconds_z; attribution_level; original_owner; original_pool; version; Q; B_capture; D_capture_frames; capture_unit | 网络h/Q、事件/采集计数/Q、存储GiB*h/Q | ghgp-product-2011 |
| calc_carton | carton_input; carton_waste | 冻结实际完整原瓦楞箱型号/BOM、发运质量、制造W_c及独立入场I_c。唯一carton_ID首次开箱或互斥的开箱前完整纸箱损坏/丢失，按事前实际预留罐数r_c_h/all_r_c归属制造/入场一次，含失败/未用预留。已用纸箱后损坏不新增来源。最终carton_input=sum归属原箱数/Q，未开保留/移交库存携带未分配来源。当前湿kg为核对，不是制造量。实际分离纸箱废物按calc_waste采用当前整载体kg，从整罐/质检载体排除。其他原包装须具名新增卡/来源历史。 W_c_scope/I_c_scope只覆盖完整纸箱，与罐W_i/I_i及其他包装互斥。捆绑供应来源须按sb_spec以provider_packing_split_evidence分离/重建并核对原阶段总量后，两卡才可完成。纸箱首次使用来源分配不得删除后期真实零售事件运输或处置资源。 | carton_ID; source_ID; model; BOM; original_dispatch_kg; W_c; I_c; first_open_event; preopen_loss_event; r_c_h; all_r_c; original_owner; original_pool; version; current_wet_kg; Q; W_i_scope; I_i_scope; W_c_scope; I_c_scope; provider_packing_split_evidence; source_stage_dedup_ID | 原纸箱计数/Q及独立废物kg/Q | jrc-retail-2013 |
| calc_waste | whole_can_waste; opened_qa_waste; carton_waste; cleaning_effluent | 每次固体载体实物尝试a在零售商真实外部发运门测D_a=gross_a-tare_a，在退回门独立测实际R_a。清洁液D_a是calc_clean同一外部门V_out_m3*rho_out_kg_m3，不是内部收集量或再次净称修正。两种直接发运计量均不扣生成/库存。接收方在任何处理前独立测同载体/同状态的湿净入口intake_kg_c，绑定唯一intake_ID、carrier_ID、consignment_ID、状态/时间和实际complete_treatment_evidence_ID。只有证据证明整个声明入口被匹配完整供应方实际完全处理时，U_c才取这一次处理前入口质量。U_c不是处理后残重、全部发运、重复尝试、仅收据或部分处理量。保留实际入口差异/退回，不强制D=U。全部实物D_a/R_a、原总量核对和归属D_h/R_h/U_h分开。每个实际阶段k的归属明确三层：Y_k为实测原供应方阶段活动量及其实际单位，y_k_c为独立实测同单位运单/尝试活动，all_y_k=sum_all_c y_k_c并核对Y_k，b_k_c=y_k_c/all_y_k。完整处理湿kg阶段固定y_k_c=U_c，Y_k=sum_all_c U_c，限定准确供应方范围；D_provider为处理前湿kg，B_k为该入口状态已核实完整处理向量。各实际发运/退回/入口状态映射内测原来源部分m_c_s和独立whole_c_state_kg，a_c_s=m_c_s/whole_c_state_kg且sum_all_s m_c_s=whole_c_state_kg。这是真实当前载体来源部分，不是原制造W比例。e_s_h为origin_event_ID/origin_event_pool/version下冻结原零售事件责任分区，每个非液体来源s对其已证原零售事件池为1，对其他已知池为0；共享运单在此责任门前已按m_c_s实物细分。原责任者未知为不完整，不虚构比例；后期S/F/T/O不删除真实阶段负荷。液体清洁来源的e_s_h采用calc_clean已记录pass_owner_fraction_p_h，只沿实际保留/发运/入口记录携带一次，不再次按清洁面积分配。仅SOURCE模式以实际未分配全来源Y_k计算归属阶段分子N_k_c_s_h=(Y_k/D_provider)*B_k*b_k_c*a_c_s*e_s_h。直接/已证归属模式跳任何层时，必须同步改用该采集范围的供应方原实际活动量：运单实际Y_provider_k_c_actual给出N=(Y_provider_k_c_actual/D_provider)*B_k*a_c_s*e_s_h；来源部分实际Y_provider_k_c_s_actual给出N=(Y_provider_k_c_s_actual/D_provider)*B_k*e_s_h；已全证原c/s/h实际Y_provider_k_c_s_h_actual给出N=(Y_provider_k_c_s_h_actual/D_provider)*B_k。若仅最终责任者归属已证，则保留实际Y_provider_k_h_actual，仅跳e；剩余b/a按既有实测活动/质量定义，但限定于该实际责任者记录范围，不用全来源分母。其他有证已用层组合采用原Y_provider_k_extent_actual，N=(Y_provider_k_extent_actual/D_provider)*B_k*remaining_stage_share，仅乘同一实际范围内实测未分配层。因此删除比例因子时，绝不仍以未分配全Y_k为基数。每个具体阶段采集provider_actual_record_ID、provider_activity_scope/单位、applied_layers及实际剩余层记录/分母。缺原实际活动或范围证明为不完整。D_provider仅为B_k的原参考分母，B_k为归一化向量；两者不提供实际Y或已归属分子。其他阶段的归属或来源/接收者标签不跳任何层。未知部分不重归一化。失败、拒收、退回、部分处理尝试保留每个实际阶段k，以与D_provider相同的实际活动单位测Y_k/y_k_c并匹配阶段专用B_k；实际搬运/处理资源采用同一N_k_c_s_h公式，运输单独用calc_transport，即使无U合格。不得将完整处理kg向量用于仅收货/部分处理；缺阶段量/单位/范围为不完整。与核心AC及供应方内含阶段按原活动/来源/时间/资产/组分ID比较去重。变化/分离状态完成前须独立实测状态映射和匹配原子载体。暂存预计结存=held_open+condemned_actual_kg+returned_actual_kg+actual_additions_kg+delta_state_kg-dispatched_actual_kg-sample_exit_kg-confirmed_missing_kg。独立称held_close，对无事件同一retained_portion_ID独立称endpoint_initial_kg/endpoint_final_kg得到delta_state_kg，不从闭合反算。residual_kg=held_close-预计结存，正为观察超额、负为短缺。整罐牺牲质检只报废一次，后期不同分样按实去向从暂存退出一次。已知失踪区别于有符号残差。每个废物卡量为sum实际外部归属D_h/Q；完整/部分阶段向量与该实物流分开进入calc_complete，最终只除一次Q。供应方内含废物不再次列前景处置。 | carrier_ID; consignment_ID; attempt_ID; return_ID; external_gate_ID; return_gate_ID; dispatch_time; state; state_time; source_ID; gross_a; tare_a; D_a; R_a; intake_ID; receiver_gate_ID; intake_time; intake_kg_c; complete_treatment_evidence_ID; U_c; D_h; R_h; U_h; stage_ID; stage_unit; Y_k; y_k_c; all_y_k; b_k_c; B_k; D_provider; m_c_s; whole_c_state_kg; a_c_s; origin_event_ID; origin_event_pool; version; e_s_h; pass_owner_fraction_p_h; attribution_level; attribution_evidence; held_open; condemned_actual_kg; returned_actual_kg; actual_additions_kg; retained_portion_ID; endpoint_initial_kg; endpoint_final_kg; delta_state_kg; dispatched_actual_kg; sample_exit_kg; sample_fate; confirmed_missing_kg; held_close; stage_resource_source_ID; constituent_ID; Q; Y_provider_k_c_actual; Y_provider_k_c_s_actual; Y_provider_k_c_s_h_actual; Y_provider_k_h_actual; Y_provider_k_extent_actual; provider_actual_record_ID; provider_activity_scope; provider_activity_unit; applied_layers; remaining_stage_share; remaining_layer_records; remaining_layer_denominators | 外部发运kg/Q；独立处理前U；来源模式或实际已归属阶段向量分子及有符号库存残差 | jrc-retail-2013 |
| calc_qa | qa_service; qa_ac; opened_qa_waste; failed_original | 日常质检含收货/库存/退回检查及独立牺牲装量/包装核验。固定日常协议检查标签/封缝/泄漏并称完整罐，再开启不同的牺牲原件，将原内容物定量转入校准去皮容器、不加冲洗液：recovered_contents_kg=vessel_with_contents_kg-vessel_tare_kg。独立称含保留残余的原包装，并收集独立保留/洒出/样品部分；其和与whole_can_kg比对，披露回收/不确定度并调查未收回残余。这是湿内容物，不是干或沥干质量。终点用另一个独立样品重复，不复用已消耗初样。一个检测批次只覆盖一个同质配置g，共享多SKU 检测批次须实测协议直接细分后才能输入完整检测批次。一次检测批次为固定protocol_revision，含run_ID/仪器/校准、不同原sample_ID/aliquot_ID、量和结果；计实际协议次数，不把被检罐数替代实验室时间。每1相同协议检测批次的完整外包向量含实际试剂、仪器制造/运行、样品处理和供应方内含废物。阶段证据须排除已另计的本地qa_ac和零售商处置样品载体。缺组分范围须原子扩展/互斥实测模块。整件牺牲原罐只形成F一次，保留的已开内容物/罐/标签载体用opened_qa_waste，不用完整件身份。保留日常资源和运输。独立方法研究须事前声明目的，结果前按实际共享来源分配，不得见负荷后改标。 | run_ID; protocol_revision; instrument_ID; calibration; original_ID; sample_ID; aliquot_ID; sample_kg; whole_can_kg; vessel_with_contents_kg; vessel_tare_kg; recovered_contents_kg; original_packaging_residue_kg; retained_kg; spilled_kg; sampling_recovery; result; provider_scope; provider_D; provider_vector; provider_contained_waste; research_plan; source_allocation; Q | 质检检测批次计数/Q及样品来源/去向 | codex-pineapple-1981 |
| calc_transport | all inventory rows | 每个原来源z/路段t/运单c保留B_z、D_z、实际单位/阶段和attribution_level。将weighed_payloadkg_t_c/1000转为payload_tonnes_t_c，idle_seconds_t/3600转为idle_h_t。载货A_t=sum(payload_tonnes_t_c*distance_km)，空驶A_t=实际vehiclekm，通电静止闲置A_t=实际vehicleh；要求匹配供应方并保留实际燃料，不把空驶/闲置记零tkm。须证明承重为容量约束；体积约束/未知容量须经审查替代。载货b_t_c=payload_tonnes_t_c/all_payload_tonnes_t。空驶b_t_c=(predeparture_reserved_kg_t_c*empty_km_t)/all_reserved_capacity_distance。闲置b_t_c=(reserved_kg_t_c*idle_h_t)/all_reserved_capacity_time；各分母在全部实际运单（含失败/未用预留）合计相同分子。c内载货source_fraction_c_s=source_payloadkg_c_s/all_sourcepayloadkg_c，空驶用reserved_sourcekg_c_s/all_reserved_sourcekg_c，闲置用reserved_sourcekg_c_s*source_idle_h_c_s/all_source_reservedkg_h_c。来源部分含互斥罐/箱/资产/载体身份，不是两次整批分配；采集source_stage_scope及原来源质量/预留，全部来源份额合计1。未知/零分母为不完整。固定transport_purpose及ownerfactor_s_h：initial_goods_inbound仅对原初次入场I_i用当前F_i；carton_original_inbound用首次开箱/开箱前丢失来源责任冻结的g_carton_source_h；asset_related以系数1先挂资产分子，再只乘一次同一全部历史寿命f；真实retail_event（返工、供应商/顾客退回、质检、失败/部分/废物尝试及其他真实零售运输）用冻结origin_event_ID/origin_event_pool和event_pool_share_s_h，对每个来源s已证原零售池为1，对其他已知池为0。共享事件先按已定义且实测的模式专用来源部分/预留细分并链接各原事件池；不得再加自由选择的责任驱动量或从当前S/F/T/O推责任。事件来源责任未知为不完整。后期S/T/O/F变化不得使这些实际零售事件归零或改归。o_c_h=sum_s(source_fraction_c_s*ownerfactor_s_h)。按原provider_actual_record_ID/活动范围/单位及层级证据固定互斥供应方数量模式。SOURCE模式使用实际整路段A_t，assigned=A_t*b_mode_t_c*o_c_h。CONSIGNMENT模式须取得本运单c的原始实际活动A_provider_z_c_actual，其provider_activity_unit与D_z匹配；assigned=A_provider_z_c_actual*o_c_h，保留该c原记录范围内剩余来源/原责任者份额。跳b时绝不能仍用整段A_t。EXACT FINAL-OWNER模式保留原实际A_provider_z_c_h_actual，assigned=A_provider_z_c_h_actual*r_remaining_z_c_h；r_remaining_z_c_h仅为尚未应用层的乘积，采用既有来源/责任定义及限定于该准确实际记录范围的实测分母，只有全部适用层已证应用才为1。绝不退回整段A_t或把全来源分母套给较小记录。阶段专用attribution_evidence须识别各已用层、原来源/运单/责任者/池/版本及实际量；仅标签或缺实际量为不完整。D_z仅为原向量参考分母，B_z为其归一化供应方向量，两者都不是观察活动，也不能替代A_provider_z_c_actual/A_provider_z_c_h_actual。资产来源运输在资产分子后仅乘一次寿命f。已证完整供应方阶段/空驶/闲置范围排重，未知范围不完整。逐阶段向量分子=(归属活动量/D_z)*B_z，保留每条失败/退回路段。 | source_ID; trip_ID; segment_ID; consignment_ID; original_source_ID; original_owner; original_pool; version; mode; transport_purpose; origin_event_ID; origin_event_pool; event_pool_share_s_h; g_carton_source_h; F_i; ownerfactor_s_h; source_stage_scope; attribution_level; attribution_evidence; B_z; D_z; provider_unit; weighed_payloadkg_t_c; idle_seconds_t; payload_tonnes_t_c; all_payload_tonnes_t; distance_km; empty_km_t; predeparture_reserved_kg_t_c; reserved_kg_t_c; idle_h_t; all_reserved_capacity_distance; all_reserved_capacity_time; o_c_h; source_payloadkg_c_s; all_sourcepayloadkg_c; reserved_sourcekg_c_s; all_reserved_sourcekg_c; source_idle_h_c_s; all_source_reservedkg_h_c; source_fraction_c_s; capacity_evidence; provider_coverage; Q; A_provider_z_c_actual; A_provider_z_c_h_actual; provider_actual_record_ID; provider_activity_scope; provider_activity_unit; applied_layers; r_remaining_z_c_h; remaining_layer_records; remaining_layer_denominators | 已归属原始实际来源/运单/最终责任者活动量及互斥向量分子；资产运输在寿命分配前 | ghgp-product-2011 |
| calc_complete | all inventory rows | 固定原池/截止点/版本及Q>0，各相容交换/属性/单位x采用RETAIL_COMPLETE_x=(CORE_RAW_x+sum_z EXTERNAL_RAW_z_x)/Q。CORE_RAW含W_F和AC各一次。归一化z_x仅乘有证据的原D_z恢复，或直接保留已原始分子，互斥择一。加入I_F、纸箱入场、实际其他来源/质检/载体运输含失败退回、历史资产修理/运输/寿终、后台服务及原范围固定的唯一完全/实际部分处理。不相加不同kg/MJ/计数、原始与归一化值、重复W_F或供应方内含阶段。按准确来源/活动/时间/资产/阶段/组分ID去重，不只供应方名。附属输出只计数，废物仍须处理。身份/数量/供应方/范围/额外交换缺失阻止RETAIL完成，不要求S制造。保留整个零Q原始池为不可归一化，仅可按事前声明并入同SKU/配置较长池，保留全部闲置/失败时段。 | pool_ID; cutoff; version; Q; CORE_RAW_x; EXTERNAL_RAW_z_x; z_x; D_z; source_ID; activity_ID; stage_ID; owner_ID; constituent_ID; source_scope; duplicate_register | 完成RETAIL向量/Q；可选单独GOODS | ghgp-product-2011 |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| quality_scope | all inventory rows | 完整现场/渠道/产品/无设备证据门；候选并不证明场地合格 | sb_route/sb_spec实物及合同证据 |
| quality_units | all inventory rows | 校准/时钟/状态/量纲及全受益者分母；所有原量不预除Q | 各cp原记录与独立审核 |
| quality_identity | all inventory rows | 每行身份/背景单独核实；未知不零，不据搜索绑定 | 官方原响应/回执及供应方范围 |
| quality_history | all inventory rows | 保存全部历史替换、真实样品/失败载体去向及有符号未解释残差 | calc_goods/calc_asset/calc_waste主台账版本 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| val_scope | all inventory rows | 声明适用前核实sb_route、sb_spec、sb_integrity证据。未知不是零或合规。按实际对象/状态/方向/类型/属性/单位和供应方范围核实29个原子行；真实状态变化或额外来源须经审查双语扩展，不用通用选择器。 | un-cpc-62221; delmonte-pineapple-juice |
| val_measure | all inventory rows | 核对唯一原件/事件/来源ID、独立商品计数和暂存当前湿kg方程、观察减预计的残差符号一致、完整S/F/T/O及Q>0。不得重复扣实物报废、把湿变化混作原来源背景或归一化零产出池。审查全部采样不确定度/校准和覆盖，残差/完整性/驱动量/供应方未决保持不完整。 | ghgp-product-2011 |
| val_identity | all inventory rows | 流UUID只有在官方原响应及完整性回执确认准确对象/状态/类型、双语名、属性/单位及适用环境区室后才绑定。通用AC UUID仅证明使用点、供应方/电压未特指的电力产品流，不证明供电影响。计数/质量/能量支持身份不绑定未核实的服务/商品/废物流。每个非AC流须其官方直读及供应方背景核实后才绑定，之前逐项未绑定。不虚构UUID或只搜索即绑定。 | ghgp-product-2011 |
| val_complete | all inventory rows | 用两语真实解析器核实每项支持方法/原始字段/公式/Inputs/Output/协议/卡片链接，限定信息为12个分号分隔有序项，基准同为reference_flow且只除一次最终Q。核对来源总量、全部历史替换、供应方阶段/来源层级去重及calc_complete原核心加实际遗漏向量。schema/指纹/有限计量通过不是科学批准或现场数据完整。报告已做/跳过检查、不确定度和未完成现场/供应方/身份门；候选作者完成及中文对齐不建立方法审查/发布/映射接受。 | ghgp-product-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 增量柜台零售部分核心，完成后另列RETAIL_COMPLETE |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅sb_route/sb_spec适用的同质规格；按calc_complete完成并保留来源 |
| excluded_use | 整个62221覆盖、生鲜/冷链/糖浆/混合或其他渠道、仅付款服务、科学/发布批准 |
| required_metadata | 生产商地区和SKU/GTIN; 物种和圆片形态; 配方版本和液体介质; 标称及实测原始装量; 完整罐及装箱物料清单; 热处理及保质期放行; 专门门店和柜台渠道; 收货及最终验收门; 池期截止点和版本; 无相关设备的全区域全时段证据; 来源供应方及责任边界; 部分核心和RETAIL/GOODS完成 |
| required_quality_disclosure | 候选/未绑定身份、现场/供应方缺口、部分核心和完成向量、已做/跳过检查、不确定度/残差 |
| update_trigger | SKU/配方/包装/渠道/设备/来源/寿命/接受状态变化或后期事件 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62221 | official_guidance | UNSD CPC Version3.0,62221, hierarchy and explanatory note. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62221 | 012/013/213/214范围；本214子集不是整叶 |
| delmonte-pineapple-juice | official_guidance | Del Monte, Pineapple Slices in100%Juice, manufacturer webpage and linked original20oz can image. https://www.delmonte.com/products/fruits/pineapple/pineapple-slices-100-juice | 真实商品形态及冲突披露；不提供现场批次/BOM/LCI或合规证明 |
| codex-pineapple-1981 | standard | CODEX STAN42-1981, Canned Pineapple, retained9-page original, sections1,2.1,6,7,8. https://www.fao.org/input/download/standards/234/CXS_042e.pdf | 菠萝/圆片/热处理/液体介质定义及净/沥干区分；不用旧限值宣称当前合规 |
| ghgp-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard(2011), chapters6,7,9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 服务分析单位、边界透明和优先细分原则；PCR特定方程由前景协议定义，非完整标准符合性 |
| jrc-retail-2013 | official_guidance | European Commission JRC, Best Environmental Management Practice in the Retail Trade Sector(2013), executive summary,2.1.6.7,2.4.6.1–2. https://susproc.jrc.ec.europa.eu/activities/emas/documents/RetailTradeSector.pdf | 照明/能源、供水、物流、食品/包装废物的定性清单筛查，不采用数值基准 |
