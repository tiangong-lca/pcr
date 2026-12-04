---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.non-specialized-store-retail-trade-services-of-leather-goods-and-travel-accessories
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
content_maturity: authored_methodology
---

# 纺织衬里牛皮手袋的柜台零售服务

## 1. 范围与适用性

本候选规则规定非专营店中全新工厂制手袋的部分增量、无现金、进店柜台零售服务：包身为经鞣制牛皮裁片裁切缝制，具有纺织衬里、提手、原含可拆可调肩带以及拉链或按扣/翻盖闭合。手袋功能为手动携带个人物品的容器，不具有动力、加热、制冷或电子功能。完整原厂销售套包包含原配肩带、闭合件、内部附件、标签及原始展示/运输包装。牛皮粒面/剖层、鞣制及整理/涂层、颜色、尺寸、口袋/闭合结构、衬里纤维混合、线、胶黏剂、五金合金/镀层、肩带和包装均为实测配置/来源分层，不能作为互换材料默认值。每个数据集池须有同一制造商/型号/批次完整 BOM 及事先签认的包装配置 g；最终验收 h=g。其他制造商使用同一保管、源责任、分配和最终 Q 方法，但须提供自身真实源身份及计量，不能套用案例制造商向量。排除皮革饰边纺织包、其他动物皮、粘合/再生皮革包身、无衬里包、行李箱、鞍具、散装附件、二手/翻新商品和混合产品套装。源制造须覆盖实际鞣制/整理、裁片裁切、缝制/组装及包装至声明接收门，包括真实上游化学品/材料/能源/废物负荷；零售自身不制造手袋。Longchamp L1500987001 与 Lancaster Saffiano Signature527-10 仅为独立定性构造案例：前者说明牛皮和聚酰胺/聚酯内衬，后者说明剖层牛皮及织物内衬。两者均不提供完整 BOM/LCI、研究实测质量或门店准入证明。尺寸不能确定质量，金属颜色不能确定合金，未说明的织物内衬不能确定纤维组成。实际门店商品组合及交易记录须证明非专营渠道；品牌网页不证明该渠道。

服务从店铺接收门有证据的实物保管开始，止于最终有效的顾客验收，并修正后续验收历史。排除店铺配送、礼品包装、打印票据、修理、养护膏、防水处理、重新包装、分离零件销售及永久展示品。展示使用照片；不得默默从存货提取实物资产。适用设施必须有所有固定燃料燃烧和制冷剂（包括房东系统）均不存在的证据，采用电阻加热/自然通风。不存在情况不明阻断完整性。排除 CPC2831、291 的商品、292 的其他商品及皮革批发；本规则是62156 下的较窄候选范围，不覆盖整个叶类。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.non-specialized-store-retail-trade-services-of-leather-goods-and-travel-accessories |
| classification_refs | CPC3.0:62156; narrower; Non-specialized store retail trade services, of leather goods and travel accessories |
| covered_products | 全新工厂制、经鞣制牛皮包身裁切缝制、纺织衬里、带提手及原含可拆可调肩带、拉链或按扣/翻盖闭合手袋的柜台零售服务；无动力/加热/制冷/电子功能；完整原包 |
| excluded_products | 皮革饰边纺织包；其他动物皮；粘合/再生皮革或无衬里包身；行李箱；鞍具；散装附件；二手/翻新商品；混合套装；动力/加热/制冷/电子功能。排除店铺配送、礼品包装、打印票据、修理、养护/防水、重包装、分离销售及永久展示；燃料/制冷剂或非水清洁路线；批发及 CPC2831/291/292 的其他商品。不存在证据不明阻断准入。 |
| representative_product | Longchamp L1500987001 及 Lancaster Saffiano Signature527-10；仅定性案例；须真实供应商配置 g |
| production_route | 上游实际鞣制/整理、裁片裁切、缝制/组装及原包装进入源向量；前景常温柜台接收、无现金销售、有记录退回；部分增量服务 |
| market_state | 完整新品功能套包；受损完整退回单列 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 纺织衬里牛皮手袋的柜台零售服务 |
| 数量要求 | 1 Item(s)；Q 为最终有效不同原始 ID 数 |
| 性能要求 | 类别准入；真实制造商/型号/批次/BOM/配置 g；h=g；完整原包；顾客验收及事件可追溯 |
| 使用寿命或周期 | 一个固定12个月池加迟退替换历史；a_reference |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 纺织衬里牛皮手袋的柜台零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 类别材料/构造/功能; 制造商/型号/批次及完整 BOM; 原生源 A_gkr/D_gk 及实需 n_ugk; 已含/未含 X; 原配置 g 与验收 h=g; 包装配置; 池与修正版本; 验收及保管事件; SFOT 原源责任; 部分边界; 全店及房东不存在门槛; 支持模块分母与去重 |

上述限定信息均须在数据包元数据中声明；缺失即不完整。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_count | retail_service; failed_original; returned_intact; returned_damaged; handover_intact; handover_damaged; supplier_intact; supplier_damaged | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 计完整原套包/服务件数；不得由件数推断 kg；cp_goods；c_service；c_goods。 |
| m_energy | counter_ac | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 保留原始 kWh，仅以3.6MJ/kWh 换算分子；cp_power；c_power。 |
| m_waste | discarded_pack | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 经校准完整货单净质量，件数和商品/组件质量分列；cp_goods。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 店铺接收门有记录的原始完整套包 |
| starting_condition_role | 零售服务前景门，原始背景责任分离 |
| product_classification_scope | CPC62156 较窄；仅 b_class 的完整原包纺织衬里牛皮手袋类别；不声称全叶覆盖 |
| recursive_input_rule | 不递归同服务；failed_original 使用商品向量，不再次使用零售服务 |
| upstream_dataset_requirement | B_u_r 由原生 A_gkr/D_gk 和 n_ugk 恢复，所含 X 仅一次；真实完整制造/包装/入店；互斥源模块及全部受益者分配 |
| disclosure | 部分增量边界；未绑定身份及缺少支持明确阻断完整结果 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_gate | all inventory rows | 记录原始套包 ID、接收批次、完整配置、供应商向量 ID/版本和声明门。向量 B_u 包含原商品制造、每项原包装及实际供应商至店铺各运输段，均仅一次。成功商品的顾客使用及末端处置在增量服务之外。不得假设未售商品负荷为零。 | longchamp-l1500987001; ghg-product-2011 |
| b_custody | returned_intact; returned_damaged; handover_intact; handover_damaged; supplier_intact; supplier_damaged; discarded_pack | 仅这七个具名实物保管/废物行是实物卫星记账，不再附加另一商品生产向量。必须保留真实接收方/状态及件数或实测完整载体质量。该例外不涵盖 failed_original、counter_ac、retail_service 或任何支持/处理输入。原始套包接收量是原始接收核对记录，不是另一可表征输入。重复保管不产生另一个原始 B_u。 | ghg-product-2011 |
| b_partial | all inventory rows | 本投影仅覆盖柜台电表运行、失败原商品责任及保管/发运。必须补齐的模块为场址电气服务及网络/支付、完整建筑/固定装置/柜台设备资本、仅用水的超细纤维布清洁以及完整废物载体运输/处理。规则 a_support、a_assets、a_clean、a_transport 固定其数量和组装方法；在补充明确原子卡并双语同步之前，这些模块仍不在本部分投影内。不得仅凭本投影宣称完整零售服务结果。 | jrc-retail-2013 |
| b_change | all inventory rows | 完整性成立前，每项实际新增交换或分离的包身/内衬/肩带/五金/包装后代均须有明确状态/材料卡及实际记录；保留同一原始 ID 和 B_u 归属。受损完整套包不代表不明确的散件或店铺混合废物。去向/丢失、源/BOM、不存在证据或供应商覆盖范围不明均须保持未解决，不能作零处理。 | longchamp-l1500987001; jrc-retail-2013 |
| b_class | all inventory rows | 准入物理类别为全新工厂制、经鞣制牛皮包身裁切缝制、纺织衬里、带提手及原含可拆可调肩带、拉链或按扣/翻盖闭合的手袋，手动携带个人物品，无动力、加热、制冷或电子功能。每数据集仅同一实际制造商/型号/批次/BOM/整理/衬里/五金/包装配置 g；最终验收 h=g。其他满足此类别的厂家/型号/颜色/尺寸采用同一固定方法，但须提供自身来源和计量证据，不得复制案例 BOM。排除皮革饰边纺织、其他物种/粘合再生皮革/无衬里包身、行李箱/鞍具/散件/二手品/混合套装。常温原包进店无现金柜台服务从有证据店铺保管起，至最终有效顾客验收止，保留后续替换修正。排除配送、打印票据、礼品包、修理、养护/防水、重包装、分离销售及永久展示品；不得隐蔽将库存转为展示资产。店铺/房东燃料燃烧及制冷剂必须有不存在证据；仅电阻加热/自然通风。实际商品组合证明非专营渠道。范围窄于62156；原商品制造/使用不是参考服务。 | un-cpc3-62156; un-cpc3-292; longchamp-l1500987001; lancaster-52710 |
| b_native | all inventory rows | 每个原始源配置 g、源模块 k、交换 r 均保留原生分子 A_gkr、原生参考产出分母 D_gk、其单位/门/期间及每个原商品 u 实需的原生输出 n_ugk。先恢复 B_u_r=sum_k(A_gkr*n_ugk/D_gk)，仅增加有证据互斥的入店阶段。源若给出归一化 x_gkr，须用原 D_gk 先恢复 A_gkr=x_gkr*D_gk。不得默默将原生 kg、件、能量或面积替为 Q；件转质量须实测同配置净质量，原包装单列。完整原套包所含已记录组件 X 恰好纳入一次；仅签认源边界排除时才另加 X。完整设备/资产包与所含组件不得并行重复。不同厂家/BOM/鞣制/衬里/五金/包装/供应方版本保持分列，不可替为单一通用皮革向量。正原生活动但兼容 D_gk 为零或未知时阻断归一化，不能置零。 | ghg-product-2011 |
| b_executed | all inventory rows | 所有实际发生的接收、柜台、拒收、退回、退供应商、闲置、重入及支持活动均保留实测源分子，不因最终验收、退款、回收或 SFOT 归属而取消。完好原商品重新入库保留 original_id 和 g，不再制造或生成另一服务 Q。修理、养护、重包装或分离组件销售仍被排除，不因加卡即准入。已发生的拒收/超范围活动须在独立披露的不符合分层保留，分配给真实受益者；责任未知阻断完成。退库存、补偿或回收材料不得抵消已发生能源、运输、清洁、维护或处理，不假设避免生产/处置信用。 | ghg-product-2011 |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 柜台零售 | required | 此指定配置的全部池活动 | reference_process | 1 Item(s) retail_service |

### 过程：柜台零售（`retail`）

#### 输入

##### 产品流

###### 店铺接收门的完整纺织衬里牛皮手袋原零售套包（`failed_original`）

接收门同一真实配置/来源层的完整原手袋及原包；仅链接按 b_native/c_native 恢复的 F 归属 B_u_r 一次，保留实测 n_ugk 及签认已含 X。实物接收仍为原始核对；不得用通用案例制造商流绑定另一配置。

- 选定流：店铺接收门的完整纺织衬里牛皮手袋原零售套包
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_F / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_goods`
- 来源：`longchamp-l1500987001`; `ghg-product-2011`

###### 交流电（`counter_ac`）

柜台回路须计量完整原始期间；共享时 E_counter 是依 a_all_beneficiaries/c_power 将互斥活动/固定池分配给全部受益者后归于目标的 kWh。仍须供应商背景及实际电压/地域。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：3.6 * E_counter / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_power`
- 来源：`jrc-retail-2013`

###### 顾客退回的完整且功能完好的纺织衬里牛皮手袋原零售套包（`returned_intact`）

按 b_custody 实测实物卫星；接收方/状态必填；不重复原始向量。

- 选定流：顾客退回的完整且功能完好的纺织衬里牛皮手袋原零售套包
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：R_i / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_goods`
- 来源：`longchamp-l1500987001`; `ghg-product-2011`

###### 顾客退回的完整但受损的纺织衬里牛皮手袋原零售套包（`returned_damaged`）

按 b_custody 实测实物卫星；接收方/状态必填；不重复原始向量。

- 选定流：顾客退回的完整但受损的纺织衬里牛皮手袋原零售套包
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：R_d / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_goods`
- 来源：`longchamp-l1500987001`; `ghg-product-2011`

#### 输出

##### 产品流

###### 纺织衬里牛皮手袋的柜台零售服务（`retail_service`）

同一 h=g 配置完整原包准入手袋的一次最终有效验收服务；Q 计不同原始 ID，不计毛交付、提手或所含组件。参考与选定流名称必须一致。

- 选定流：纺织衬里牛皮手袋的柜台零售服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_goods`
- 来源：`longchamp-l1500987001`; `ghg-product-2011`

###### 交给顾客的完整且功能完好的纺织衬里牛皮手袋原零售套包（`handover_intact`）

按 b_custody 实测实物卫星；接收方/状态必填；不重复原始向量。

- 选定流：交给顾客的完整且功能完好的纺织衬里牛皮手袋原零售套包
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：H_i / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_goods`
- 来源：`longchamp-l1500987001`; `ghg-product-2011`

###### 由外部顾客持有的完整但受损的纺织衬里牛皮手袋原零售套包（`handover_damaged`）

按 b_custody 实测实物卫星；接收方/状态必填；不重复原始向量。

- 选定流：由外部顾客持有的完整但受损的纺织衬里牛皮手袋原零售套包
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：H_d / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_goods`
- 来源：`longchamp-l1500987001`; `ghg-product-2011`

###### 退回供应商的完整且功能完好的纺织衬里牛皮手袋原零售套包（`supplier_intact`）

按 b_custody 实测实物卫星；接收方/状态必填；不重复原始向量。

- 选定流：退回供应商的完整且功能完好的纺织衬里牛皮手袋原零售套包
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：T_i / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_goods`
- 来源：`longchamp-l1500987001`; `ghg-product-2011`

###### 退回供应商的完整但受损的纺织衬里牛皮手袋原零售套包（`supplier_damaged`）

按 b_custody 实测实物卫星；接收方/状态必填；不重复原始向量。

- 选定流：退回供应商的完整但受损的纺织衬里牛皮手袋原零售套包
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：T_d / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_goods`
- 来源：`longchamp-l1500987001`; `ghg-product-2011`

##### 废物流

###### 作为废物托运的完整报废的纺织衬里牛皮手袋原零售套包（`discarded_pack`）

按 b_custody 实测实物卫星；接收方/状态必填；不重复原始向量。

- 选定流：作为废物托运的完整报废的纺织衬里牛皮手袋原零售套包
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：W_dispatch / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_goods`
- 来源：`longchamp-l1500987001`; `ghg-product-2011`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_reference | all inventory rows | 活动前定义同配置12个月接收/服务池、结账日及退货观察窗口；保留所有失败及零销售时段。Q 为该池恰有一次最终有效合格顾客验收的不同原始 ID 数。后续撤销（含无实物退回）重分类该 ID，并用有日期的替换版本修订原分子、分母和去向。不再从最终有效集合重复扣除撤销数。验收仍有效的退款/折扣不改变 Q。退回原商品再次出售不产生第二个 ID 或服务。Q=0 时池不可归一化；将原始负荷带入事先声明的同配置延续池，不得删除或切换商品。 | ghg-product-2011 |
| a_original | failed_original | 每个接收原商品 u 的 S/F/O/T 互斥归属系数之和为1。S 为最终有效已售背景，F 为零售商负责的失败/丢失/未合格验收的外部持有，O 为仍开放存货/背景，T 为有证据转交供应商或具名内部资产。完整原套包使用一个0/1 所有者，不按零件质量分割环境向量。B_u_S 之和进入另行披露的成功商品模块；N_F 源等价套包投入 failed_original，每个仅链接实际匹配的 B_u_F 一次。该卡保留独立原始源分层及实际 N_F_source 件数；每个不同供应商向量仅连接匹配层，再求兼容表征分子之和。同一型号不使不同供应商向量相同。O 结转原版本；T 保留签认的接收方后续责任，不能消失。实物供应商交接与背景 T 是不同账本。内部资产转交保留后续源责任，但仍在准入零售路线之外；不能生成合格服务 Q，也不能豁免 b_executed。丢失原商品即使没有废物载体也有 F 责任；实物去向不明阻断完成使用。修订每个历史归属版本；原始接收、保管输出和废物后代均不再次取得 B_u。 | ghg-product-2011 |
| a_support | all inventory rows | 完整支持组装从互斥原始源分子开始：场址暖通/照明/安防/插座电力、网络/支付供应商服务、清洁、资产和废物处理。优先直接电表/过程细分。只有柜台回路实际包含在母表时才可扣除；独立互斥电表不得扣除。拆分活动与固定/闲置源池，并以同单位实测量核对。每个源池使用一个同单位因果驱动分配给全店所有受益者：柜台活动秒、场址 area_m2*actual_h（平方米小时）、网络活动交易秒和固定 reserved_port_count*actual_h（端口小时）。每个互斥源池 m 使用 f_m=d_target_m/sum_all_b(d_b_m)，分母必须同单位、已知且为正，所有残余/未用份额归经营者；份额之和为1。活动池无驱动时保持未解决，不虚构份额。包括闭店/闲置/失败以及归经营者的未用容量；禁止相加异维驱动。每个外部模块保留源 ID/版本、原分母 d_m、未舍入的已归一化交换 x_mj 及受益份额 f_m。恢复兼容原始分子 n_mj=x_mj*d_m*f_m；如已归于受益者则 f_m=1，驱动记录仅作核对。每个相同交换/属性/单位的分子组装为 X_core_j+sum disjoint external_n_mj，并以源 ID/事件/组件精确去重；X_core_AC=3.6*E_counter，failed_original 的原始源分层已承载每个 F 归属 B_u 一次，因此不再另加 F 向量。实物保管卫星不是环境向量，绝不进入该和式。任何已归一化核心行先乘回其原始 Q；不得把已归一化行加到原始源上。仅请求商品经零售总结果时纳入独立归属的成功商品模块；仅最后除以共同最终 Q 一次。异单位数量保持分列。不得将任意方法选择留给数据生产者。 | jrc-retail-2013; ghg-product-2011 |
| a_assets | all inventory rows | 每个实际完整建筑/固定装置包、货架/柜、灯/风扇/加热器及柜台/扫码/支付/网络设备均固定有签认完整 BOM 的制造/安装向量，并明确包排除项。必要对象恰好纳入一个有证据包或独立模块。持久账本保存每个历史受益者暴露 e_b 和同单位预期寿命暴露 L：建筑/固定装置为预留平方米小时，单台设备为预留小时。制造/安装、运行、事件维护及末端处置为互斥源范围；含末端处置的包不得再取得另一末端处理向量。当前分配为 e_b/L；新寿命版本替换全部历史分配，不重启制造。全部历史受益者份额之和不得超过1。实际退役时用总实际暴露替换预期 L，重算每个历史受益者 e_b/L_actual，仅记新减旧的分配差额，使寿命制造合计恰为一个源向量；完整末端实物载体 kg 仅乘该最终责任份额一次，不再乘制造份额。直接末端净称重与 BOM 重建互斥；拆下零件不能重复扣除。运行电力独立；除非签认含于完整包，实际更换/维修组件均按事件处理。 | ghg-product-2011 |
| a_clean | all inventory rows | 适用清洁仅为用实测水和可重复使用超细纤维布擦拭实际店铺表面，不使用清洁剂/溶剂/养护膏/抛光剂。场址/房东签认采购及清洁记录必须证明全池不存在这些制剂；如存在即超出准入清洁路线。须依 b_executed 在披露的不符合分层中保留已发生活动及具体制剂/成分/载体记录；加卡不构成准入完整结果。计量进口水 W_in，单位 kg；不从进口表读数扣除内部回用。完整擦布制造采用同 a_assets 的全部历史版本，以受益者清洁面积平方米 e_b/L 分配。将实际配水、完整湿废布、保留湿布和直接称量的完整收集清洁液记录为互斥最终载体。已使用布随后冲洗是替换状态，不是新增末端输出。对每个水源，保留布、发运布、收集液、蒸发及保留存量中的进口源水 kg 互斥且合计为该源 kg；不能将完整布/液 kg 当成源水 kg。另加的干布不是水输出。最终完整收集清洁液仅选一种直接计量模式：W_liquid=gross_liquid_kg-tare_container_kg，或 W_liquid=V_discharge*rho_measured（以该实际完整载体在记录温度下的密度采样测定）；两模式互斥，不使用水平衡重建，不从实测发运量再扣蒸发/存量。保留液/桶残液与发运液/容器残液分开；完整容器、湿布及液体末端载体使用互斥真实货单 ID，不能共享残液。根据各最终载体含水量测定及源关联期初/末存量独立确定源水 kg，而非使用完整载体 kg；其他水贡献不明阻断归属。去向不明或非水清洁阻断完整性。 | jrc-retail-2013 |
| a_transport | all inventory rows | 不含零售商配送。原始供应商至店运输属于 B_u；废物收运及实际供应商退运是有实测路段的独立支持源。每个实际段 s、受益者 b 的原始车辆活动 A_s 以 f_bs=(reserved_payload_kg_bs*actual_reserved_h_bs)/sum_b(reserved_payload_kg_bs*actual_reserved_h_bs) 分配。记录所有受益者、归经营者的未用容量及空驶/闲置实际预留小时；行驶用观测距离，按时间计闲置用观测静止小时，不以距离0 视作无活动。空驶须单列实测车辆公里，除非供应商服务已明确覆盖。供应商已按货单归属的活动保留原分配，本路段账本仅作核对。逐运输服务源核实真实车辆制造/安装/寿命、燃料或电力、行驶/空返/闲置运行、事件维护及末端处置：采用签认完整供应商包，或依 b_native/a_assets/a_all_beneficiaries 使用有证据互斥组件源。已核实完整包保持完整，仅补未含组件。拒绝覆盖缺失及与 B_u 重复。 | jrc-retail-2013 |
| a_all_beneficiaries | all inventory rows | 共享源 g 与验收配置 h 保持区分。每个运营源 A_gr 先按原生分母恢复再归属；每个互斥活动/常设/闲置源池采用一个事先确定的同单位因果暴露 e_gh 及 f_gh=e_gh/sum_all_h(e_gh)。纳入全部商品/服务受益者、失败/拒收/退回/重入活动、闭店期间及经营者负责未用容量；份额合计1。柜台活动秒、设施预留平方米小时、网络活动交易秒、固定端口小时分池，不混合驱动。专用柜台电表仅恢复一次 X_core_AC=3.6*E_counter；共享柜台回路先以实测活动秒和固定预留设备小时分层，才形成本数据集 E_counter。维护事件 A_mr 按全部受益配置的实际预留设备小时 e_mh 分配，包括经营者未用暴露；签认完整资产源未含的事件零件 X 是有自身来源/原生单位的独立原子组件。实物保管和事件账本作核对，不另作环境投入。运营/维护不得用仅目标分母或再乘资产寿命份额。 | ghg-product-2011; jrc-retail-2013 |
| a_waste_ledger | all inventory rows | 按实际载体/货单分别保留各状态商品件数账、保留废物质量账及处理服务账。每个状态/材料载体 K 采用实测 kg：K_close=K_open+K_gen+K_return-K_dispatch-K_to_reuse-K_loss；J_treat 为具名处理商实际验收 kg，保留其原生完整服务边界。内部判废只将商品转为保留废物，不产生实物离库。W_dispatch=gross_kg-tare_kg 为真实发运，不以 K_gen 倒算，不再扣期末库存。处理仅按 J_treat 一次，不采用 K_gen+K_dispatch；尚留 K 及待处理 J 是未完成后续责任，不是零或已处理。合法 K_to_reuse 须实际接收方验收/状态及继续源归属，不自动获得环境信用或新制造。退回处理货单及重新处理保留每个实际活动/事件一次。完整废套包、拆分成分、湿/污染载体及外运输容器不得重叠。完整套包卡仅准入实测实际干态完整原手袋/原包载体；变状态载体须精确原子卡及完成证据。 | ghg-product-2011; jrc-retail-2013 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_original; returned_intact; returned_damaged; retail_service; handover_intact; handover_damaged; supplier_intact; supplier_damaged; discarded_pack | 保管事件账本 | pool_id; original_id; SKU; manufacturer; model; class_material; construction; function; g; h; tanning_finish; lining_fibres; hardware_alloy; supplier_lot; species; complete_BOM; package_configuration; original_vector_id; vector_version; receiving_gate; B_u; event_id; event_date; physical_state; recipient; acceptance_status; revocation_date; original_pool; C_open; I; R_i; R_d; H_i; H_d; T_i; T_d; D; L; C_close; Q; N_F; N_F_source; S; F; O; T; W_dispatch; K_open; K_gen; K_return; K_dispatch; K_to_reuse; K_loss; K_close; J_treat; provider_native_denominator; held_waste_state; consignment_id; recipient_acceptance; gross_kg; tare_kg; uncertainty; correction_version | 在接收/柜台/退回/废物门按不可变原始/事件 ID 扫描每次移动和验收，包括拒收、再次销售及无实物退回撤销。经校准的件数核对及秤净货单称重；审核供应商完整组件/BOM 和到门原商品向量。调查差异，不以平衡倒算替换实测发运。 | Item(s); kg | 每事件及结账修正 | 固定12个月全池及后续全部修正版本 | 店铺及实际外部接收方 | 每参考流 | 签认供应商记录；验收日志；经校准秤；真实载体接收回执；源归属审核 |
| cp_power | retail | counter_ac | 专用电表 | meter_id; circuit_boundary; start_kWh; end_kWh; E_counter_raw; E_counter; E_counter_active_kWh; E_counter_fixed_kWh; e_gh; reserved_device_h; target_is_dedicated; read_dates; downtime; calibration; supply_location; voltage; provider; included_circuits; source_id; version; Q | 对柜台/扫码/支付回路计量，覆盖活动、闭店、失败及闲置时段。保留经校准起止 kWh、互斥实测活动与固定/闲置池、全部受益者活动秒/预留设备小时、专用证据及停电缺口；先应用 c_power 才形成目标 E_counter。不以铭牌能耗代替。排除独立计量设施回路；仅纳入有证据的柜台设备。 | kWh | 连续；每月核对 | 同一全池含闲置 | 声明柜台回路 | 每参考流 | 电表校准；回路图；供电账单 |
| cp_support | retail | failed_original; counter_ac; discarded_pack | 源模块账本 | source_id; version; source_gate; source_period; source_unit; g; h; A_gkr; D_gk; n_ugk; x_gkr; X; A_gr; e_gh; f_gh; A_mr; e_mh; component; d_m; x_mj; n_mj; external_n_mj; X_core_j; X_core_AC; E_counter; B_u; N_F_source; f_m; d_target_m; d_b_m; area_m2; actual_h; reserved_port_count; already_attributed; property; unit; beneficiary; active_pool; idle_pool; driver_unit; driver_value; all_beneficiaries; absence_evidence; asset_id; full_package_BOM; e_b; L; lifetime_version; all_historic_allocations; retirement_mass; direct_or_BOM_mode; W_in; final_water_origin_destinations; wet_cloth_mass; dry_cloth_mass; W_liquid; gross_liquid_kg; tare_container_kg; V_discharge; rho_measured; density_temperature; direct_mode; water_content_assay; source_water_origin_kg; opening_liquid; closing_liquid; retained_bucket_residue; dispatched_container_residue; carrier_consignment_id; segment_id; A_s; reserved_payload_kg_bs; actual_reserved_h_bs; empty_km; stationary_h; provider_boundary; Q | 按 b_native/c_native 采集真实源原分子 A_gkr、分母 D_gk、实测实需 n_ugk、原生单位/门/期间、已含/未含组件 X 及供应商配置 g/h 证据。按 a_support/a_assets/a_clean/a_transport/a_all_beneficiaries 采集真实电表/供应商/清洁/称重/资产/路段和维护暴露证据。证明全店及房东不存在燃料/制冷剂和非水清洁剂。一个源不得进入两个模块；不存在证据不明、历史不全、供应商范围或载体身份不明均阻断完成。 | 源特定 kg; MJ; h; m2; vehicle-km | 每事件；连续电表；每月池核对 | 全池及全部资产历史 | 全部实际受益者及经营者未用容量 | 每参考流 | 供应商原分母；完整账单/电表平衡；源原生分子/分母及已含 X 登记；签认包边界；寿命版本；不重叠登记 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_service | retail_service | Q=count(distinct final-valid original_id)；按修正版本保留最终有效性，不用毛销售再重复减撤销；每参考流输出1。 | original_id; acceptance_status; correction_version; Q; cp_goods | 1 Item(s) | ghg-product-2011 |
| c_goods | failed_original; returned_intact; returned_damaged; handover_intact; handover_damaged; supplier_intact; supplier_damaged; discarded_pack | 每张卡的明确分子仅除 Q 一次；N_F 是具有 F 归属且匹配 B_u 的完整原套包数，不是全部接收数。W_dispatch=gross_kg-tare_kg 为直接实测完整废物货单净 kg；不再加产生量或库存修正。SFOT 与保管核对采用 a_original、v_conserve，不虚构实物交换。 | N_F; N_F_source; B_u; R_i; R_d; H_i; H_d; T_i; T_d; W_dispatch; gross_kg; tare_kg; Q; cp_goods | 归一化卡数量 | ghg-product-2011 |
| c_power | counter_ac | E_counter_raw=end_kWh-start_kWh=E_counter_active_kWh+E_counter_fixed_kWh。有证据证明回路仅服务本目标时 E_counter=E_counter_raw；否则按 a_all_beneficiaries 用全部受益者实测活动秒分配活动 kWh、预留设备小时分配固定/闲置 kWh，两互斥目标份额之和为 E_counter。electricity_MJ=3.6*E_counter/Q。仅换算分子单位，不对 E_counter 再乘 f_gh；后续 Q/历史修正仍保留全部原始源活动。 | E_counter_raw; E_counter; E_counter_active_kWh; E_counter_fixed_kWh; e_gh; reserved_device_h; target_is_dedicated; start_kWh; end_kWh; Q; cp_power | electricity_MJ |  |
| c_completion | all inventory rows | 应用固定 a_support/a_assets/a_clean/a_transport 方法：n_mj=x_mj*d_m*f_m；互斥外部模块的 external_n_mj=n_mj；final_exchange_j=(X_core_j+sum compatible disjoint external_n_mj)/Q。X_core_AC=3.6*E_counter；failed_original 已链接每个实际 F 归属 B_u 一次，不再加另一 F 向量；环境向量聚合排除实物保管卫星。已归属的 f_m=1；求和前恢复原分母并替换历史版本。仅明确声明相同交换/属性/单位的记录可合并。 | X_core_j; X_core_AC; E_counter; B_u; N_F_source; x_mj; d_m; f_m; d_target_m; d_b_m; n_mj; external_n_mj; Q; cp_support | final_exchange_j | ghg-product-2011; jrc-retail-2013 |
| c_native | failed_original | B_u_r=sum_k(A_gkr*n_ugk/D_gk)；先恢复原生源，补齐互斥入店阶段；原生单位转换须同配置实测，组件 X 与完整包互斥；按 a_original 将匹配 F 原商品向量恰好计入一次，再最终除 Q。正源且 D_gk 为零或未知时阻断。 | A_gkr; D_gk; n_ugk; x_gkr; B_u_r; X; Q; cp_support | B_u_r | ghg-product-2011 |
| c_shared | all inventory rows | f_gh=e_gh/sum_all_h(e_gh)；将原生 A_gr 分配给每个实际 h，运营/维护用互斥活动/固定/闲置池和全部受益者。维护按 e_mh/sum_all_h(e_mh)；资产按历史寿命 a_assets；这些份额不重复相乘。仅最终组装后除一次 Q。 | A_gr; e_gh; f_gh; A_mr; e_mh; Q; cp_support | attributed_raw_numerator | ghg-product-2011; jrc-retail-2013 |
| c_waste | discarded_pack | K_close=K_open+K_gen+K_return-K_dispatch-K_to_reuse-K_loss；W_dispatch=gross_kg-tare_kg；处理以实际 J_treat 及原生完整服务源计一次。K 与 J 是互核双账，不将产生/发运/处理重复相加，不再从实测发运扣库存。 | K_open; K_gen; K_return; K_dispatch; K_to_reuse; K_loss; K_close; J_treat; W_dispatch; gross_kg; tare_kg; Q; cp_goods | W_dispatch | ghg-product-2011 |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| q_product | failed_original | 核实准入物理类别及真实准确制造商/型号/批次/完整 BOM/套包配置；不采用营销组成或不同分层。核实牛皮物种/粒面或剖层/鞣制/整理/涂层、衬里纤维混合、线/胶黏剂、五金合金/镀层、肩带、标签及完整原始展示/运输包装 BOM，以及实际鞣制/整理/裁切/缝制/组装/包装源向量及其上游化学品/材料/能源/废物。每个源必须匹配声明接收门。尺寸不是质量，金属颜色不是合金，未知质量不是纯牛皮，未知织物不是默认纤维混合。制造商案例仅支持定性配置筛选，不能证明完整 BOM/LCI、门店准入、研究实测质量或法律合规。记录每项缺失值及每个原商品准确供应商源/版本。 | 签认供应商 BOM 及原向量边界 |
| q_history | all inventory rows | 保存不可变事件和替换计算、实测不确定性、校准、零产出池、迟退、全部受益者及供应商背景延续；不得删除不利时段。 | 有日期账本及平衡异常 |
| q_partial | all inventory rows | 强制未绑定行的数量/身份及支持补齐不能从有限候选计量检查推断。披露每项限制、不存在门槛及未完成模块。 | 流回执；模块分母/去重登记；签认不存在证据 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_identity | all inventory rows | 每个未绑定行在完成使用前必须独立解析为匹配实际类型、完整对象/状态和属性/单位的官方记录，保留原字节和完整性绑定回执。经核实的历史属性/单位支持不证明具体服务、商品、废物或供应商流存在。交流电仅表示使用点能量；使用前采集实际供电地域/电压/供应商及背景。 | ghg-product-2011 |
| v_conserve | all inventory rows | 核对总保管件数：C_close=C_open+I+R_i+R_d-H_i-H_d-T_i-T_d-D-L。H_i 与 H_d 划分全部顾客毛实物离库，包括从未验收的离库；不再重叠扣除拒收离库。D 为实际作为废物发运的原套包件数；报废只是商品转为保留废物的状态变化，不是另一次离库。L 为经调查但接收方/状态不明的实物丢失；不得虚构废物发运。货币调整及无退回的验收撤销均不产生实物离库。独立保留商品和保留废物子库存及实测套包/包质量核对。 | ghg-product-2011 |
| v_complete | all inventory rows | 仅当 Q>0、完整有日期的保管/SFOT 与原向量核对、每张实际卡有数量/绑定/供应商证据、零产出时段保留、必要支持模块及不存在门槛均核实、兼容分子/分母去重时才通过。部分/不确定必须明确保留，不能支撑完整经营、标准符合或比较营销声称。不得从候选检查推断物种/BOM、零排放或方法学批准。 | jrc-retail-2013; ghg-product-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 部分增量前景服务 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 明确强制支持组装的合格部分服务 |
| excluded_use | 整个62156；皮革批发；替代商品生产；无依据完整经营/比较声称 |
| required_metadata | 全部参考限定信息、原始源 ID、供应商门、Q 和原始事件/池版本 |
| required_quality_disclosure | 身份缺口；部分支持；不存在及源/BOM 缺口；校准及不确定性 |
| update_trigger | 迟发验收变化；原商品/包装/BOM/供应商变化；资产寿命/退役；实测记录修订 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc3-62156 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62156 | CPC3.0 说明的2831、291、292 边界；仅分类用途 |
| longchamp-l1500987001 | handbook | https://www.longchamp.com/en/en/products/handbag-xs-L1500987001.html | 制造商 L1500987001 产品详情；仅配置筛选，不是完整 BOM/LCI 或通用手袋身份 |
| jrc-retail-2013 | official_guidance | European Commission JRC, Best Environmental Management Practice in the Retail Trade Sector,2013, EUR25998EN; https://susproc.jrc.ec.europa.eu/activities/emas/documents/RetailTradeSector.pdf | 零售电力、物流、水/清洁及废物筛查，执行摘要概览；不引入基准数值 |
| ghg-product-2011 | standard | GHG Protocol, Product Life Cycle Accounting and Reporting Standard,2011, chapter9 p63; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅一般细分/物理分配和一致边界；本 PCR 自定事先方法公式，不声称符合标准 |
| un-cpc3-292 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/292 | CPC3.0 商品组：行李箱、手袋及类似品；仅分类，类别仍较窄 |
| lancaster-52710 | handbook | https://www.lancaster.com/en/products/sac-a-main-saffiano-signature-527-10 | 独立制造商 Saffiano Signature527-10 牛皮剖层、织物衬里、可拆可调肩带及翻盖按扣案例；不作为 BOM/LCI、质量、化学成分或准入默认 |
