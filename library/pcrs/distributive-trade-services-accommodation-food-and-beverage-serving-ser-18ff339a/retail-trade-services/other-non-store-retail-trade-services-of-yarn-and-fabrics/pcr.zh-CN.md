---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-yarn-and-fabrics
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含商品上游的集市摊位定长裁售无涂层梭织面料

## 1. 范围与适用性

本方法面向可复用零售类别，并非实测商户实例。应执行 scope_gate 以及全部已投影边界、分配、采集和校验规则。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-yarn-and-fabrics |
| classification_refs | CPC 3.0 62431；narrower |
| covered_products | 在集市摊位面向最终消费者，将新制、成品、无涂层服装或手工用梭织卷装面料进行手工测量并按顾客所需长度裁售。天然、再生及合成纤维、混纺、颜色、印花、幅宽和品牌均可纳入，但按纤维组成、组织、整理、面密度、可用幅宽、供应商批次和测量条件分别定义配置 g。资格不由固定品牌、幅宽、颜色、质量或段长决定。 |
| excluded_products | 排除针织、弹性伸缩、涂层或层压、绒类及技术防护面料、纱线、二手纺织品、制成品以及现场缝制、染色、洗涤或印花；其变形、层结构或制造服务需要另行方法。商店、互联网或邮购、售货机及上门交易不属于本摊位路线；室内摊位不能仅因有屋顶而被排除。上游染色或整理按配置 g 纳入，不视为前景加工。消费者出行、缝制、使用和正常消费后处置不在本零售服务内。 |
| representative_product | 跨品牌及申明配置 g 的卷装裁售无涂层梭织面料 |
| production_route | 纤维→纱线→织造→整理→供方发运→道路储存→摊位检验测量裁剪→验收留存交付及索赔关闭 |
| market_state | 成品干燥无涂层面料，按申明松弛状态测量 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 含商品上游的集市摊位定长裁售无涂层梭织面料 |
| How much | 配置 g 最终留存可用面料面积 1 m2 |
| How well | 身份组成整理正确，可用尺寸及缺陷经验收，未知验收不计 |
| How long or cycle | 原始布段关闭队列，至负责索赔和废物处理完成 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 含商品上游的集市摊位定长裁售无涂层梭织面料 |
| 参考流属性 | 面积 `93a60a56-a3c8-19da-a746-0800200c9a66` |
| 参考单位组 | 面积 `93a60a57-a3c8-18da-a746-0800200c9a66` |
| 参考单位 | m2 |
| 必需限定信息 | 配置 g 与准确纤维组成、组织、整理；供应商批次及原始布段编号；全幅与可用尺寸及缺陷；测量温湿度和松弛判据；场址、时期及责任人；验收与原始交付权益的索赔关闭；质量、含水率及来源 B/D 边界；库存、退货、损失和转移归属；分配驱动量；实际身份和不确定性 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_ref | retail_service | 面积 | m2 | 1 m2 参考流；c_area 的 Q 是同一申明配置和条件下可用面积，独立原生活动及全幅库存不是 Q。 |
| m_units | all inventory rows |  |  | X_i/Q 仅归一化一次。cm 除100转m，mm除1000转m，g除1000转kg，kg*km除1000转tkm，分钟除60转h。g/m2 面密度仅在同条件下按实际匹配面积*density/1000转kg，不能用标签克重或回潮率替代实测。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 成品面料及至供方发运点的完整上游来源 |
| starting_condition_role | 含商品上游的服务交接 |
| product_classification_scope | CPC3.0 62431 较窄集市面料类别 |
| recursive_input_rule | 同队列退回携带原始向量，不重新递归零售 |
| upstream_dataset_requirement | 实际 g、来源 B/D 哈希及准确边界固定上游分配 |
| disclosure | 配置 g 与准确纤维组成、组织、整理；供应商批次及原始布段编号；全幅与可用尺寸及缺陷；测量温湿度和松弛判据；场址、时期及责任人；验收与原始交付权益的索赔关闭；质量、含水率及来源 B/D 边界；库存、退货、损失和转移归属；分配驱动量；实际身份和不确定性 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | 在集市摊位面向最终消费者，将新制、成品、无涂层服装或手工用梭织卷装面料进行手工测量并按顾客所需长度裁售。天然、再生及合成纤维、混纺、颜色、印花、幅宽和品牌均可纳入，但按纤维组成、组织、整理、面密度、可用幅宽、供应商批次和测量条件分别定义配置 g。资格不由固定品牌、幅宽、颜色、质量或段长决定。 排除针织、弹性伸缩、涂层或层压、绒类及技术防护面料、纱线、二手纺织品、制成品以及现场缝制、染色、洗涤或印花；其变形、层结构或制造服务需要另行方法。商店、互联网或邮购、售货机及上门交易不属于本摊位路线；室内摊位不能仅因有屋顶而被排除。上游染色或整理按配置 g 纳入，不视为前景加工。消费者出行、缝制、使用和正常消费后处置不在本零售服务内。 UNSD 确定路线和分类叶；莱斯特实例只证明允许面料摊位经营，不是已观测库存、交易量或行业因子。 | unsd-624; unsd-62431; leicester-market |
| reference_gate | retail_service | 参考量为在申明松弛状态下，最终留存配置 g 可用面料 1 m2 的零售权益履行。发放前记录每项原始客户权益 e、约定可用面积 E_e、配置和验收条件。每个实体留存片区至多归属一项权益，仅其履行该权益的部分计入。替换片区有独立编号，只替代 e 中失败、退回或尚未履行部分；仍合格留存的旧片区保留原归属。超出权益的额外免费补偿记录实物及商品服务负担，但不增加 Q，也不作为转出库存向量扣除。独立新订单须在发放前有独立约定权益，补偿不能事后改称新订单。仅退款而无实物退回且原始验收未失败，不取消合格履行。不合格、损坏、未决片区和破坏性样品不进入 Q。不同纤维、组织、整理、幅宽或性能不声明功能等价。 |  |
| gates | goods; retail | 商品来源包括纤维生产、纺纱、织造、实际整理及染色、所有生产投入与排放、原始卷芯及供方包装、资本和运输，至供方发运点。前景由供方发运开始，包括货运、摊外储存、搭建展示裁剪、付款、索赔、损失及负责的最终废物处理链。供方与零售边界必须无重叠衔接。期初库存携带原始上游及已累计零售负担向量。队列内退货仅为内部台账移动，不是再次采购面料投入。 |  |
| dimensions | goods; retail_service; carry; transfer | 采集前申明配置 g 的松弛测量温湿度和有记录的重复测量稳定判据，不虚构通用公差。在水平支撑面无拉伸负荷下测量每段两边及中线长度，记录均值 L 和离散度。每段最多 100 m，更长卷料使用不重叠坐标段。在两端和每个幅宽、布边、缺陷边界记录全幅外边及布边内边。在同一当前 (x,y) 坐标中建立全幅包络 F 和仅扣布边的基础包络 B：B 只去布边，尚未去孔洞或其他缺陷。计算 A_base=sum deltaL*(w_base_left+w_base_right)/2。绘制每个不可用缺陷多边形 D_k，逐个裁剪到 B 后取几何并集 U=union(B intersection D_k)，再计算 A_usable=A_base-area(U)。重叠缺陷、B 外缺陷和布边因此只扣一次；A_base 不能使用已经净扣缺陷的幅宽。分别保留当前全幅面积 area(F)、基础面积和可用面积。用记录的成对定位点及一一对应分片线性三角映射，将当前每个片区关联至原始松弛 (x0,y0) 多边形；新增裁剪反向映射至原坐标，原始面积标记固定，几何缺失或不可逆时判未完成，不能按当前面积重新缩放负担。ISO22198 公开范围支持松弛尺寸并排除涂层和缺陷评价；这里的几何、状态判据及缺陷验收规则是本 PCR 采集方法，不是完整 ISO 合规。 | bsi-22198 |
| source_gate | source-linked cards | 每个有边界来源需要实际供方或自有操作合同、配置、原生活动产出 D>0、同期间资源向量 B、来源哈希及起止点。保留能源、水、材料、人员时间、仪器时间、空间、资本制造寿命维护和报废、实际排放及废物处理。B/D 不是价格因子。供方证据应覆盖所有匹配批次，包括失败与准备活动。未测覆盖属于不完整而非零。若实际委托实验室检验，其特定方法配置的批次池须包含人员、仪器、空间、能源、水、试剂、快递及残物归属；不要求虚构日常检验或未定义检验件。 |  |
| ownership | all inventory rows | 货运负责车辆、驾驶员、燃料及维护；储存负责摊外空间、能源和清洁；摊位空间负责占地、棚体、照明及清洁；操作负责人员与裁剪台、尺、剪刀资产，但排除已含在摊位空间的部分；支付负责远程处理，仅在操作未包含时拥有商户终端。实测本地电力仅在每个来源 B 都排除该电力时另列。商户纸袋仅在商品及服务未含时另列。原始卷芯、包膜和纸箱保持嵌入商品来源直到实际移除，其废物处理由零售负责，除非证明已含。独立空间与人员可同时使用而不构成重复；同一实际组件不能进入两个 B 向量。 |  |
| occurrence | retail | 关闭前按场址和条件盘点实际公用工程、包装组件、清洁物质及释放。经签字盘点、表计及来源覆盖证明不存在的卡可不适用；未知绝不等于零。新增材料或排放应先有独立准确原子卡及对齐投影，才能完整产数。不能因手工裁剪本身不用工艺水或燃料而遗漏不明液体排放或燃烧。环境水分交换按 c_moisture 与商品及上游负担坐标分开，净质量稳定不能证明两个方向均为零。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 含商品上游的集市摊位定长裁售无涂层梭织面料 | required | 满足 scope_gate | foreground | retail_service |

### 过程：含商品上游的集市摊位定长裁售无涂层梭织面料（`retail`）

#### 输入

##### 产品流

###### 原卷装成品无涂层梭织面料（`goods`）

P_now 是供方发运点实际采购当前全幅松弛面料面积，排除卷芯包装质量；来源含其上游资源一次。各原始当前片区及向量执行 dimensions、c_stock、c_vector、fabric_vector；不能以原始标记面积代替当前卡量。

- 选定流：原卷装成品无涂层梭织面料
- 流属性/单位：面积 / m2
- 数量规则：P_now/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_fabric`
- 来源：

###### 结转无涂层梭织面料库存（`opening`）

O_now 是配置 g 期初完整或可售余料当前全幅面积，附原始片区多边形及完整累计向量凭证。独立于 O_tok；使用片区特定继承 V_j/A_now_j，不新增生产因子。损坏库存按实际去向，不属于本合格库存身份。

- 选定流：结转无涂层梭织面料库存
- 流属性/单位：面积 / m2
- 数量规则：O_now/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_fabric`
- 来源：

###### 道路货运服务（`freight`）

实际闭合行程运输，A_freight 为载荷 tkm，含往返失败路段。完整 X_freight/A_freight 执行 c_road，车辆道路驱动量按 road_capital；直接归属零载货失败向量保持明确，不重复燃料资产。

- 选定流：道路货运服务
- 流属性/单位：运输功 / tkm
- 数量规则：A_freight/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_freight`
- 来源：

###### 干燥面料储存空间占用服务（`storage`）

A_storage 为实际指定摊外占用面积小时；储存资源按 capital 和 pool 使用自身寿命期间驱动量，保管不与摊位重叠。

- 选定流：干燥面料储存空间占用服务
- 流属性/单位：面积时间 / m2*h
- 数量规则：A_storage/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_activity`
- 来源：

###### 集市摊位空间占用服务（`stall`）

A_stall 为实际指定摊位占用面积小时，含准备关闭；棚体地面组件资本维护使用各自全用户占用面积小时及空闲规则。

- 选定流：集市摊位空间占用服务
- 流属性/单位：面积时间 / m2*h
- 数量规则：A_stall/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_activity`
- 来源：

###### 手工面料测量裁剪操作服务（`handling`）

H_handling 为负责检验测量裁剪准备索赔人员小时。人员和独立台剪尺资产使用各自资本运营驱动量；来源排除其他归属空间电力，保留失败空闲工作。

- 选定流：手工面料测量裁剪操作服务
- 流属性/单位：时间 / h
- 数量规则：H_handling/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_activity`
- 来源：

###### 电子零售支付处理服务（`payment`）

H_payment 为关联原始流程实际终端商户会话预留小时。完整来源因子 F_payment=(X_terminal+X_remote)/H_payment 按 c_services/c_payment_components 一次包含全部归属终端及远程类型后续失败事件。有非零远程资源而 H_payment 为零，在明确经审查原生事件卡存在前保持不兼容不完整；不用费用因子或虚构小时。

- 选定流：电子零售支付处理服务
- 流属性/单位：时间 / h
- 数量规则：H_payment/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_activity`
- 来源：

###### 外购低压电力（`electricity`）

K_electricity 是全部有边界来源 B 已排除的实际表计归属本地 kWh；保留供电组合、电表边界和直接剩余归属。

- 选定流：外购低压电力
- 流属性/单位：能量 / kWh
- 数量规则：K_electricity/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_activity`
- 来源：

###### 无涂层牛皮纸手提袋（`bag`）

M_bag 是实际消耗商户新增无涂层牛皮纸袋净 kg，含失败使用；原供方包装不是第二次袋投入。制造与负责废弃处理分别归属。

- 选定流：无涂层牛皮纸手提袋
- 流属性/单位：质量 / kg
- 数量规则：M_bag/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_packing`
- 来源：

###### 分离无涂层梭织面料废物收运至最终处理服务（`fabric_chain`）

E_fabric 是指定承运接收完整链合同下实际无涂层梭织面料唯一首次入链当前 kg。本服务按 c_waste 一次拥有 X_chain_s，仅在证明因子未含时补失败资源，E_s=0 直接资源明确保留。重发退回内部子流不能重复乘完整链。

- 选定流：分离无涂层梭织面料废物收运至最终处理服务
- 流属性/单位：首次入链质量 / kg
- 数量规则：E_fabric/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 分离纸板废物收运至最终处理服务（`board_chain`）

E_board 是指定承运接收完整链合同下实际纸板唯一首次入链当前 kg。本服务按 c_waste 一次拥有 X_chain_s，仅在证明因子未含时补失败资源，E_s=0 直接资源明确保留。重发退回内部子流不能重复乘完整链。

- 选定流：分离纸板废物收运至最终处理服务
- 流属性/单位：首次入链质量 / kg
- 数量规则：E_board/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 分离牛皮纸废物收运至最终处理服务（`paper_chain`）

E_paper 是指定承运接收完整链合同下实际无涂层牛皮纸唯一首次入链当前 kg。本服务按 c_waste 一次拥有 X_chain_s，仅在证明因子未含时补失败资源，E_s=0 直接资源明确保留。重发退回内部子流不能重复乘完整链。

- 选定流：分离牛皮纸废物收运至最终处理服务
- 流属性/单位：首次入链质量 / kg
- 数量规则：E_paper/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 分离聚乙烯薄膜废物收运至最终处理服务（`plastic_chain`）

E_plastic 是指定承运接收完整链合同下实际聚乙烯薄膜唯一首次入链当前 kg。本服务按 c_waste 一次拥有 X_chain_s，仅在证明因子未含时补失败资源，E_s=0 直接资源明确保留。重发退回内部子流不能重复乘完整链。

- 选定流：分离聚乙烯薄膜废物收运至最终处理服务
- 流属性/单位：首次入链质量 / kg
- 数量规则：E_plastic/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

##### 废物流

##### 基本流

###### 从环境空气移入的水蒸气（`vapor_in`）

W_uptake 为 c_moisture 下商品及入链前废物区间经验证负责方向大气水分吸收。介质为空气，匹配每种实际基材历史；U_s 仅贡献一次，不是供给工艺水或原始负担坐标增加。

- 选定流：从环境空气移入的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：W_uptake/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_condition`
- 来源：

#### 输出

##### 产品流

###### 含商品上游的集市摊位定长裁售无涂层梭织面料（`retail_service`）

按 c_area/reference_gate 唯一履行原始权益 e、索赔关闭后最终留存的验收当前可用面积。布边、拒收片区及额外免费补偿不增加 Q，但其负责商品服务负担保留。

- 选定流：含商品上游的集市摊位定长裁售无涂层梭织面料
- 流属性/单位：面积 / m2
- 数量规则：1 m2
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_fabric`
- 来源：

###### 期末无涂层梭织面料库存（`carry`）

C_now 是独立实测期末可售库存余料当前全幅面积，不是 C_tok。每个片区保留原始几何向量及当前因子 V_j/A_now_j；期末与其他转出互斥，两者均非 Q。

- 选定流：期末无涂层梭织面料库存
- 流属性/单位：面积 / m2
- 数量规则：C_now/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_fabric`
- 来源：

###### 转出无涂层梭织面料库存（`transfer`）

T_now 是独立实测其他向外可售库存当前全幅面积（退供方或跨场址），不是 T_tok，排除期末及补偿。每个原始片区按准确当前 V_j/A_now_j 携带继承及已发生向量；损坏废物不是完整库存。

- 选定流：转出无涂层梭织面料库存
- 流属性/单位：面积 / m2
- 数量规则：T_now/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_fabric`
- 来源：

##### 废物流

###### 无涂层梭织面料裁剪及拒收废物（`fabric_waste`）

仅质量外部载体：E_fabric 为实际无涂层梭织面料唯一首次入链当前 kg，区别于产生 J_s 和总 H_s/R_s。按 c_waste 核对方向水分及转化，先注销父流再计子流。原商品损失留在服务，处理仅归匹配链投入。

- 选定流：无涂层梭织面料裁剪及拒收废物
- 流属性/单位：质量 / kg
- 数量规则：E_fabric/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 废纸板（`board_waste`）

仅质量外部载体：E_board 为实际纸板唯一首次入链当前 kg，区别于产生 J_s 和总 H_s/R_s。按 c_waste 核对方向水分及转化，先注销父流再计子流。原商品损失留在服务，处理仅归匹配链投入。

- 选定流：废纸板
- 流属性/单位：质量 / kg
- 数量规则：E_board/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 废无涂层牛皮纸（`paper_waste`）

仅质量外部载体：E_paper 为实际无涂层牛皮纸唯一首次入链当前 kg，区别于产生 J_s 和总 H_s/R_s。按 c_waste 核对方向水分及转化，先注销父流再计子流。原商品损失留在服务，处理仅归匹配链投入。

- 选定流：废无涂层牛皮纸
- 流属性/单位：质量 / kg
- 数量规则：E_paper/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 废聚乙烯薄膜（`plastic_waste`）

仅质量外部载体：E_plastic 为实际聚乙烯薄膜唯一首次入链当前 kg，区别于产生 J_s 和总 H_s/R_s。按 c_waste 核对方向水分及转化，先注销父流再计子流。原商品损失留在服务，处理仅归匹配链投入。

- 选定流：废聚乙烯薄膜
- 流属性/单位：质量 / kg
- 数量规则：E_plastic/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

##### 基本流

###### 向环境空气释放的水蒸气（`vapor_out`）

W_release 为 c_moisture 下商品及入链前废物区间经验证负责方向向空气释放水分。V_s 仅贡献一次；排除实际下游处理链实验室负责及供方已含交换，与吸收和液体排出分开。

- 选定流：向环境空气释放的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：W_release/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_condition`
- 来源：

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| pool | all resource pools | 每个资源组件只走一个路径：直接 X_target；剩余 X_target=D_target+(B-sum_all D_j)*d_target/sum_all d_j；或验证已归属 X_target。B 及全部直接分配覆盖同一指定池、期间和全用户；剩余非负，分母为正。共享操作人员按人员分钟，储存摊位运营按占用面积小时，仪器运营池按实际使用秒。远程运营组件执行 c_payment_components，各资本组件执行 capital 或 road_capital，不能泛用事件数。全部未归属空闲准备资源留在 B，在固定期间按相同剩余驱动量覆盖全用户。若分母为零，仅能直接归属有凭证的唯一负责预留队列；共享零驱动池在完整负责池测量前保持不完整，不能遗漏或任意转移至后期。 逐组件将 c_causal_source 的覆盖／剩余需求范围同样用于这些固定服务／资产驱动：直接归属资源仅移除对应实测同组件需求。完整覆盖责任移出剩余池，部分覆盖只保留未匹配需求；已直计作业仍用独立共享基础／资本时保留其独立驱动。pool 及 c_payment_components 公式中的 d 均指这些剩余驱动，不是全部原始事件。保留原总量／直接凭证、全部受益者对账及准确组件／版本；负担量或费用比例不能代替已覆盖原生需求。 |  |
| fabric_vector | goods; opening; carry; transfer; retail_service | 每块原始接收面料在尺寸改变前划分互斥原始坐标片区。片区进入向量为 original_piece_vector*patch_original_area/original_piece_full_area，绝不按当前湿质量、价格或改变后面积分配。每次实测坐标变换均保留此向量。每个实体当前进出片区 j 若当前面积 A_now_j>0，匹配因子为 V_j/A_now_j，因此 (A_now_j/Q)*(V_j/A_now_j)=V_j/Q；使用该片区特定因子及准确边界，不用新的平均供方因子。零面积但有非零负担的残余保留直接负责损失向量，不能除零。期末与其他转出原始片区集合互斥，携带原始及实际归属的已发生向量。可售余料仅能计入合格原始权益。免费补偿负担留在负责服务，既不是 Q，也不是 C/T。不计避免生产或回收抵扣。   |  |
| upstream | goods | 先按实际路线/直接实测投入细分纤维、纺纱、织造及整理。本候选 PCR 仅对化学／功能可比等级或可售余料、且有共同关口独立资源通量可比性证据的同阶段池，准入干质量 m_dry=m_wet*(1-w) 驱动，不是仅干质量相同即可。棉纤维／籽实或其他异功能纤维／物质共产品不自动可比：执行下文可用物理机理或固有不适用经济分支。相同池全部有用产出均参与；废物不获分母份额，负责生产／处理留在生产。GHG 物理因果原则支持此准入政策，不证明通用纺织／作物质量实证关系。独立热电来源先分离出完整自有池，热电联产仅按upstream_chp/c_upstream_chp固定效率法，不混入织物干质量。化学及功能不可比共同物质产出的剩余池，含经证据确认无法完整独立细分能源来源的不可分物质加有用能源混合阶段，仅在q_joint_mechanism确认不能建立或使用可用物理分配依据时，才用upstream_economic固定全产出经济法。额外物理机理有可用依据时按a_causal_source/c_causal_source执行；q_joint_mechanism将固有归属不可用转固定整池经济法，物理证据暂缺仍不完整，不得由供方自由选法。各阶段保留原向量/库存/损失责任，禁止按零售Q分全部上游或虚构收率。 每项已准入上游分支均须在发运因子前核原阶段产出向量，不仅经济／因果来源分配：V_dispatch_stage=V_open_stage+V_current_stage-V_close_stage-V_WIP_stage-V_transfer_stage，按匹配实际关口／状态／版本保留互斥原成品／在制／其他转出集合。全部因果归属失败／返工／准备资源留在预先承诺活动及实际有用产出／库存；全部有用产出为零的活动保留绝对责任，不转给事后挑选成功活动。D_dispatch_stage 为同一实际发运产出的独立实测本征量，绝非全部生产量或零售 Q；仅为正时绑定 V_dispatch_stage/D_dispatch_stage。在面料发运接口，此量为 dimensions 下同原布实际全幅松弛面积，不是后来可用 Q 或改变的标记面积。缺原库存向量不能由当前湿质量／面积估计，全部供接版本及后续修正保持关联。 | ghg-product-2011; ghg-chp-2006 |
| upstream_chp | goods | 对仅以电力及热/蒸汽为有用产出的独立完整热电联产场站，先细分独立产品专属发电/供热和交付作业。对不可分共同向量固定采用来源特定分别生产效率法，统一燃料能量约定和来源期间。关口供电P=3.6*net_kWh MJ；供热H_i=m_i*(h_supply_i-h_return_i)/1000 MJ，m为kg，焓为kJ/kg，用匹配实测蒸汽/水质量、温度/压力及实际回水/给水参照焓（无默认参照条件）。H=sum_all有用H_i，P包含场站关口自用及全部外部接收者；排空热和发电损失不是分母产品，但其资源/排放保留分子。分别产热效率eta_H及发电效率eta_P须有可追溯场站工程/测试证据，同燃料基准，均>0且<=1，并给技术/负荷/热品级适用性及不确定性。不得由同一CHP平衡设eta_H=H/fuel、eta_P=P/fuel使分配失去意义；禁用示例80%/35%默认。c_upstream_chp将此唯一方法用于完整剩余清单向量，属于本PCR政策；所引来源规定GHG份额，不是完整LCI规则。全部供出/接收因子须携同一来源方法/版本及关口；不得重复计外送或避免电网/热力抵扣。 | ghg-chp-2006 |
| upstream_economic | goods | 混合物质/有用能源阶段须有完整独立能源细分不可行证据；可分离的电/热CHP必须用upstream_chp/c_upstream_chp，不能经济回退。物质数量与MJ分别乘匹配关口货币/本征单位价值，只相加货币。细分及适用固定物理方法之后，若q_joint_mechanism确认physical_allocation_unusable，即物理关系本身不能建立或不能用作分配依据，本分支必须用于指定整个剩余共同池。这包含有据非线性交互或实体固定联产比导致无法确定可用产出专属物理贡献的情形，即便总生产机理已知。若存在可用且验证过的物理依据，非线性本身不够构成回退。此回退方法已固定，不要求供方自选方法或新增机理专属PCR研发。通常可补的表计/产出/库存记录、可获取系数或验证缺失，属missing_field_evidence，不属本准入条件；不能因方便或结果更低切换。签字来源判定记录实际机理/约束、检验过的适用物理依据及其不能表达贡献的原因，与尚待采集记录分别列明。按来源层级检查显著纯品牌溢价、供给约束和关联交易价格影响；采用有据且不含这些影响的同关口相同物理品级价值，保留实际第三方对照及后续成本扣减证据。禁止任意校正价格；缺可靠关口估值仍属证据不完整，不能赋零。本PCR固定将整个剩余池按经济价值分配，包含目标产品及全部其他有用产出；不能保留目标的物理份额再追加共产品经济份额。各产出用实际净数量q_j和进一步加工前的同阶段关口单位价值p_j，统一货币/基准日期，按匹配生产年度12个月数量加权关口价格；v_j=q_j*p_j，R=B_gross-sum_all D_j，X_j=D_j+R*v_j/sum_all v。D_j为互斥且单独计量的产品专属作业；此类作业不能把产品从剩余共同生产受益者中移除。已是剩余R不得再次扣除，已归属X直接使用。全部有用生产产出含已分配成品库存均参加；库存保留准确向量，后续放行不再分配。闭合前将未解决在制品及继承期初库存按实际向量单独保留；损失/废物不获产品价值或抵扣，其负责生产/处理资源仅一次留在B。每项实际有用产出具有非负实测共同关口数量及可靠有据非负单位价值。已确认有用且可靠零价的产出仍保留在完整产出／库存登记中，经济权重为零；仅 R>0 时完整总价值须正。未知或未分类零值须分类／估值证据，不能遗漏。负价处置保留实际废物／处理责任，不作有用产出信用或负分母；未决负值保持不完整而非截零。处置费不是产品价值。R=0无需除法；正R但总价值缺失或非正时保留绝对责任并判不完整；负R或负数量须修正。X_target是全部已分配生产产出的向量，不是发运向量。保留单位/批次谱系：继承期初库存向量与本期生产向量，须对到实际放行/发运、期末结存和其他外转互斥向量。均质新产出分拆按占实际该产出数量的实测份额携带向量，或保留直接追踪原件/批次向量；库存放行携原已分配向量，不再分配。生产损失/废物及其处理已一次留在负责有用产出的X；后续库存损失把原向量留在负责履行/损失队列，不得作为库存外转抵扣或再次添加生产损失项。发运因子仅为V_actual_dispatch/actual_target_dispatch；不得把全期间X_target除以较小发运量。仅将准确实际放行向量携入零售队列一次。要求全产出/组件sum X=B对账、供接转移编号及价格期间敏感性（各年度实测最低/最高关口单价）；敏感性不替代固定基准分支。无替代抵扣。 | ghg-product-2011 |
| a_causal_source | goods | 明确固定的产品/阶段方法及独立细分后，当一手机理方程或受控证据建立可用物理分配依据时，按c_causal_source执行：逐实际受益者j，由实测生产投入/产出及适用工况确定非负同组件原生需求d_total_kj。可识别加性式d_total_kj=a_kj*q_j是一种准入形式，a_kj单位为组件原生资源单位/产出本征单位；它不是通用模型，也不是唯一可用物理关系。若一手方程无需建模者另选交互/基础份额即可唯一确定各受益者需求，非线性原生需求函数也准入；只有总量非线性生产定律，不能证明各自需求。独立计量U_k须与sum_all d_total_kj在验证过的计量/模型不确定性内一致，包含全部用户、库存及失败，无隐藏交互/基础组件。系数/函数须有明确一手方程、单位、适用工况及独立验证；仅回归拟合不够。加性系数若不能由一手守恒唯一确定，须受控独立变化识别；实体固定联产比不能靠虚构独立观察变成可识别。共享待机/准备/资本组件适用时用既有匹配服务/容量规则。q_j是因果生产需求，可识别失败归其负责受益者，不能把废物另立产品或把q_j当发运分母。适用时，可比物质干质量方法（upstream）、独立CHP方法（upstream_chp/c_upstream_chp）及既有资产/容量规则（capital/road_capital）优先。按q_joint_mechanism区分固有物理归属不可用与计量暂缺；已知生产机理本身不禁止固定经济回退。 | ghg-product-2011 |
| capital | storage; stall; handling; payment | 每个独立识别资产 a 使用自身制造报废向量 K_a 及完整有依据的寿命全用户驱动量 L_a；目标资本=K_a*d_a/L_a，L_a>0。按组件固定驱动量：棚体及地面占用 m2*h；裁剪台占用 m2*h；剪刀裁剪加准备秒；尺测量加准备秒；支付终端商户会话预留秒；计算服务器预留核秒；数据中心机架冷却设施分配到实体服务器的机架单元小时；路由交换设备经该指定设备承载的字节。这些是不同组件的固定定义，不是备选菜单。L_a 汇总全部用户配置以及失败准备使用；闲置寿命资本留在 K_a，不按利用率删除。指定期间维护待机能耗直接细分后，按同一组件驱动量覆盖期间全用户；空闲执行 pool 及零驱动条件。必须提供实际寿命起止、替换维护包含关系、实测或有依据的寿命总量和不确定性。机架份额按实际服务器预留核秒传递至服务器事件用户，同一冷却能源不能再加一次。整体资产与内含部件不能双计。   |  |
| road_capital | freight | 车辆制造报废按全部用户、含有载空载的实际寿命里程表 km 分配：K_vehicle*target_tour_km/L_vehicle_km。车辆期间维护待机及库场空闲先进入全行程期间池，按 pool 以含空驶的全用户行程 km 分配，不遗漏停车准备资源。每个实际道路段 s 的建设报废按该路段全部交通寿命车辆总重吨公里分配；目标驱动量为每个有载空载路段实际车辆总重吨数乘路段 km，含车辆自重及所载货物。道路维护按实际期间同一全交通车辆总重吨公里分配。要求路长寿命交通质量记录或有依据来源估计及不确定性，不能用载货 tkm 或假设轴载因子替代。这些车辆道路组件份额仅一次进入行程 B，再由 c_road 对载货受益者分配。   |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_fabric | retail | 面料身份、尺寸及库存 | 原始前景记录 | 供应商批次 g；原布及 (x0,y0) 片区多边形；当前 (x,y) 定位点和可逆三角映射；原始 O_tok/P_tok/R_tok/G_tok/C_tok/T_tok/W_tok；当前 O_now/P_now/C_now/T_now 及总移动；仅去布边 B 与全幅 F；D_k 及裁剪并集 U；湿干质量含水率；权益 e/E_e 与唯一履行归属；补偿；原始向量凭证 | 库管逐边界记录校准测量，排除卷芯包装皮重。发放前记录实际原始权益和约定可用面积，跟踪替换归属并分别记录实物货币退回。受训测量员按 dimensions 记录全幅和仅去布边幅宽、原始缺陷多边形、并集裁剪及原始当前坐标关联，记录申明状态、重复离散和校准。按 c_area 计算 Q，按 c_stock/c_vector 分别核对原始标记与当前实体面积。采集批次匹配湿干质量及不确定性，不假设回潮率。 | m; m2; kg | 每次接收裁剪发放退回关闭 | 整个原始队列、全部索赔及负责废物关闭 | 配置 g 实际指定场址及供方边界 | 每参考流 | 指定负责人员、签字记录校准来源哈希、独立核对及不确定性、发生或不存在正面证据、明确缺失数据 |
| cp_sources | retail | 有边界商品与服务来源 | 原始前景记录 | 供方合同哈希 g 边界；B/D 与组件编号；实际全用户同期间直接剩余驱动量；各资产 K_a/L_a 及寿命起止；棚地台 m2*h、剪尺终端秒、服务器核秒、机架单元小时、设备字节；车辆寿命里程表 km；道路寿命期间车辆总重吨公里；内含排除空闲归属；准确来源向量; target_native_A; target_source_X; component_ID; Full_kj; D_kj; d_covered_kj; d_remaining_kj; all_remaining_beneficiary_drivers; component_source_version; V_open_stage; V_current_stage; V_close_stage; V_WIP_stage; V_transfer_stage; V_dispatch_stage; D_dispatch_stage; stage_original_stock_dispatch_IDs; stage_state_and_failed_campaign; stage_source_version | 模型负责人核对供方自有操作原始清单与准确原生产出边界，建立唯一归属矩阵并执行 source_gate/upstream/pool/capital/road_capital。核实实际组件特定期间及寿命分母、全部受益者、替换维护覆盖和空闲资源，不得泛用服务小时或费用替代。记录来源不确定性及零活动失败无法用乘法表示时的直接资源向量。 | native source units | 每次供方配置期间改变 | 整个原始队列、全部索赔及负责废物关闭 | 配置 g 实际指定场址及供方边界 | 每参考流 | 指定负责人员、签字记录校准来源哈希、独立核对及不确定性、发生或不存在正面证据、明确缺失数据 |
| cp_upstream_joint | retail | goods | 共同物质/热电来源原始记录 | stage_pool_ID; mechanism_output_function_matrix; rejected_physical_basis_and_supplier_unavailability_evidence; allocation_branch_status; intrinsic_constraint_or_interaction_evidence; temporary_missing_field_owner; gate_value_brand_supply_related_party_check; source_mode; gross_B; disjoint_product_specific_D; residual_R; all_useful_outputs; q_j_native_unit; p_j_currency_per_native_unit; gate_price_month_quantity; currency_base_date; price_year; finished_stock_vector; opening_WIP_vector; losses_waste_owner; donor_receiver_transfer_ID; all_output_component_balance; annual_price_min_max_sensitivity; failed_independent_energy_subdivision_proof; mixed_stage_material_and_useful_energy_output_register; useful_energy_MJ_and_same_gate_currency_per_MJ; CHP_plant_gate_and_all_recipient_IDs; source_specific_separate_heat_power_efficiency_test; fuel_basis; actual_net_kWh; steam_water_kg; supply_return_temperature_pressure_enthalpy; heat_grade; actual_own_use_export; plant_energy_balance; included_asset_fuel_emission_IDs; V_open_stage; V_current_stage; V_close_stage; V_WIP_stage; V_transfer_stage; V_dispatch_stage; D_dispatch_stage; stage_original_stock_dispatch_IDs; stage_state_and_failed_campaign; stage_source_version | 生产/热电场站责任者逐来源关口期间提供独立完整组件清单、原始仪器/工程测试及全部自用/外送记录；热电方保留分别生产效率原始测试/适用工况和燃料基准，不能用同场站热/电除总燃料冒充分别效率。计量净电、热流量及供回水状态，按有据热力学表求焓并核对能量/损失。不可比物质分支保留产出机理及失败物理基础、混合阶段独立能源细分不可行证明，以及全部产出同关口年度实测量价/币种/基准日期/库存向量，含每项有用能源接收者的MJ及匹配货币/MJ。供出和接收责任者对齐方法版本/关口/每项向量，记录校准、模型不确定性、价格与效率敏感性及sum X=B。 | kg; kWh; MJ; kJ/kg; degree C; pressure unit; dimensionless efficiency; currency/native output | 各关口期间及输出/配置变化 | 完整生产期间、匹配价格年度及资产寿命 | 准确原料/纺织共同阶段及独立热电场站至实际接收者 | per reference flow | 全部原始测试、计量/校准、同法双边转移及全向量对账 |
| cp_causal_source | retail | goods | 物理来源实测与分配路径证据记录 | row_id; source_process_ID; source_version_hash; component_ID; gate_period; all_output_ID_function_state_destination; q_j_unit; U_k_unit; a_kj_unit; primary_mechanism_equation_locator; identifiability_derivation; controlled_independent_variation_rank; independent_validation_data; predeclared_uncertainty_envelope; zero_intercept_interaction_test; source_mode; Full_kj; D_kj; d_covered_kj; d_remaining_kj; all_beneficiary_balance; stock_dispatch_vector_IDs; missing_equation_or_evidence_ID; allocation_branch_status; intrinsic_constraint_or_interaction_evidence; temporary_missing_field_owner; gate_value_brand_supply_related_party_check; accountable_process_engineer; data_author_closure_decision | 指定供方过程工程师提供实际过程/组件图、一手物理方程及带单位需求推导、适用工况内全部原始投入/产出/表计数据和校准。通过机理守恒及独立验证确定实际产出专属需求；采用加性系数式时，须唯一机理识别或受控可识别变化，不能仅靠观察相关。将固有共同产出/交互约束与计量暂缺分别记录，按q_joint_mechanism定路径。来源责任人记录全部受益者、匹配直接/覆盖需求、独立U_k、验收前固定的不确定性、资源/库存向量及sum X=B。数据作者按准确证据哈希检查a_causal_source/c_causal_source，逐row/source/component记录通过或具体q_joint_mechanism失败项。逐实际运行/配置采集并核对完整来源期间、全部有用产出、库存及失败。经济路径由负责财务/来源保管人提供全部产出同关口12个月量价、成对库存/转移向量和实际相同物理品级第三方价值对照，识别品牌、供给约束、关联交易及有据后续成本调整。数据作者按固定经济规则核对可靠匹配估值及全池对账。不用合成系数、默认需求、任意回归归一化或供方自选分配因子。 | 组件原生资源单位；产出本征单位；资源单位/产出单位；已声明不确定性单位 | 每次实际运行/配置变化及来源期间闭合 | 全部原始来源期间、受控试验及独立验证 | 准确原生产阶段组件及全部实际接收者 | per reference flow | 一手机理、识别推导、原始干预/独立验证、校准及全组件对账 |
| cp_freight | retail | 闭合行程运输 | 原始前景记录 | 闭合行程车辆驾驶员实际道路段；有载空载 km 与载荷 kg；车辆自重总重；全部货件编号；直接 B 组件；实际寿命全用户车辆 km 和道路总重吨公里；期间维护库场空闲；全部载货受益者; target_native_A; target_source_X; component_ID; Full_kj; D_kj; d_covered_kj; d_remaining_kj; all_remaining_beneficiary_drivers; component_source_version; A_remaining_target; A_remaining_all | 物流负责人核对签字载荷、车辆自重总重、实际路段里程 GPS、燃料驾驶员维护及资本凭证。按 c_road/road_capital 前记录全部有载空载失败路段和期间空闲。货运质量含所载包装，面料净质量不含。固定同期间全受益者分母，验证寿命车辆道路驱动量，不使用默认道路寿命或轴载因子。 | kg; km; tkm | 每个行程路段货件 | 整个原始队列、全部索赔及负责废物关闭 | 配置 g 实际指定场址及供方边界 | 每参考流 | 指定负责人员、签字记录校准来源哈希、独立核对及不确定性、发生或不存在正面证据、明确缺失数据 |
| cp_activity | retail | 空间人员电力支付 | 原始前景记录 | 场址 g 日期及固定来源期间；占用面积小时；人员分钟；实际剪刀准备秒、尺准备秒、台 m2*h；电表起止 kWh；终端商户会话预留秒；原始流程及类型后续失败事件编号；服务器预留核秒；各设备字节；机架单元小时；远程人员秒；全用户期间分母；空闲准备归属; target_native_A; target_source_X; component_ID; Full_kj; D_kj; d_covered_kj; d_remaining_kj; all_remaining_beneficiary_drivers; component_source_version | 运营负责人记录每段准备空闲工作索赔以及互斥储存摊位保管。校准分表及组件归属排除内含电力。支付负责人将类型事件与实际终端会话 H_payment 及远程组件计数核对，取得全用户同期间分子驱动记录及资本寿命记录，再按 c_payment_components/c_services 计算完整 X_terminal+X_remote 和 F_payment。逐事件跟踪或有记录的匹配采样估计量及不确定性须还原实际组件计数，仅费用事件数不足。按 pool 保留零驱动不完整。 | m2*h; h; kWh | 每班及每支付事件，边界读表 | 整个原始队列、全部索赔及负责废物关闭 | 配置 g 实际指定场址及供方边界 | 每参考流 | 指定负责人员、签字记录校准来源哈希、独立核对及不确定性、发生或不存在正面证据、明确缺失数据 |
| cp_packing | retail | 商户牛皮纸袋 | 原始前景记录 | 纸袋组成批次期初接收期末使用退回废弃；净皮重 kg；来源内含组件编号 | 摊主用校准秤称实际无涂层牛皮纸袋，汇总含失败销售使用质量，不默认每单一个袋；原始供方包装不是新增袋投入。 完整汇总规则：按 c_normalize 得到每参考流归属净 kg/Q | kg | 每批每班及全部异常事件 | 整个原始队列、全部索赔及负责废物关闭 | 配置 g 实际指定场址及供方边界 | 每参考流 | 指定负责人员、签字记录校准来源哈希、独立核对及不确定性、发生或不存在正面证据、明确缺失数据 |
| cp_waste | retail | 按流分类的产生及处理 | 原始前景记录 | 流 s/g/组成状态；父子转化编号及来源接收边界；S_open_s/J_s/R_s/U_s/T_in_s/H_s/S_close_s/V_s/L_s/T_out_s/Z_s；唯一首次入链 E_s；实际阶段验收完成；湿质量含水率；f_chain_s 内含组件登记；X_failed_excluded_s 证明 | 废物负责人在产生发运接收方退回转化关闭时用校准秤逐实际流称重，按 cp_condition 记录直接方向水分并分开记录全部液体其他释放。实体分离时关闭父贡献并创建子转移编号，不第二次产生，核对转化质量式。接收方核实唯一首次入链、全部重复阶段去向及准确内含失败资源。添加 X_failed_excluded_s 前对比排除失败组件编号与完整链来源；重叠未知即不完整。 | kg | 每次产生发运退回阶段及关闭 | 整个原始队列、全部索赔及负责废物关闭 | 配置 g 实际指定场址及供方边界 | 每参考流 | 指定负责人员、签字记录校准来源哈希、独立核对及不确定性、发生或不存在正面证据、明确缺失数据 |
| cp_condition | retail | 环境条件及方向水分 | 原始前景记录 | 材料 g 废物流及准确基材状态；区间责任人边界；原始干质量；当前湿质量；温湿度时间；方向系数来源单位匹配几何历史；U_s/V_s；水液体其他转移核对；检验样品交接；来源内含排除交换编号 | 质量负责人记录商品及入链前废物保管的校准实际条件暴露区间。按准确基材历史验证双向来源系数，不能将面料系数套用于纸塑或改变废物。按 c_moisture 对互斥区间积分并保留界限相关性。将废物水分与 U_s/V_s 核对，再将双向与总 W_uptake/W_release 核对。排除实验室负责样品区间及下游链负责交换；净湿漂移不能证明方向为零。 | kg; h; degree C; %RH | 各保管边界连续或经验证间隔记录 | 整个原始队列、全部索赔及负责废物关闭 | 配置 g 实际指定场址及供方边界 | 每参考流 | 指定负责人员、签字记录校准来源哈希、独立核对及不确定性、发生或不存在正面证据、明确缺失数据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_area | retail_service | 对每项原始权益 e，在原始索赔关闭后计算唯一归属该权益、验收且最终留存的当前可用片区并集。Q_e=min(E_e,A_assigned_e)；Q=sum Q_e，要求 Q>0。超过 E_e 的部分映射为补偿，保留负担但其面积不进入 Q。替换及仍合格旧片区总计不能超过同一 E_e；同片区不能双计。总发放、实体退回及货币退款分开记账。 | E_e; accepted_patch_IDs; assigned_entitlement_IDs; A_base; U; original_claim_status; cp_fabric | Q |  |
| c_stock | goods; opening; carry; transfer; fabric_waste | 原始坐标标记使用 O_tok+P_tok+R_tok=G_tok+C_tok+T_tok+W_tok。G_tok/R_tok 为客户总移动且可重复；C_tok 为期末库存，T_tok 为所有其他外部库存转移，W_tok 为不可逆损失或拒收原始片区；C_tok 与 T_tok 互斥。独立测量各自申明边界下当前全幅面积总和 O_now、P_now、C_now、T_now，以及当前总发放退回面积。标记与当前面积是不同量，不能在本平衡或负担分配中替代。每个当前多边形携带原始标记多边形及继承向量。湿干质量、含水率和当前可用面积另设独立台账；尺寸变化来自实测坐标映射，不产生物料。最终留存实物片区分为合格履行和补偿，仅前者产生 Q。 | O_tok; P_tok; R_tok; G_tok; C_tok; T_tok; W_tok; O_now; P_now; C_now; T_now; original_current_polygon_pairs; cp_fabric | reconciled_original_token_and_current_area_ledgers |  |
| c_vector | goods; opening; carry; transfer | V_service=V_opening+V_purchased+V_incurred-sum V_outgoing，转出为互斥原始片区集合 C_tok union T_tok。V_incurred 正是其他清单投入的唯一归属资源向量，不是额外交换。V_outgoing 保留原始向量及按同一组件驱动量确定的已发生份额；补偿、损失和失败销售负担留在 V_service。V_service/Q 只除一次。当前进出面积 P_now/O_now/C_now/T_now 是实体卡量，按 fabric_vector 使用准确片区 V_j/A_now_j 因子。不能把原始标记面积当当前商品产出，也不能在求净向量后再次加入全部投入平均负担。 | V_opening; V_purchased; V_incurred; V_outgoing; C_tok; T_tok; A_now_j; V_j; Q; cp_fabric; cp_sources | V_service/Q |  |
| c_upstream_chp | goods | 先按upstream_chp验证场站/输出/效率证据。逐共同组件R=B_gross-sum_all D，固定s_H=(H/eta_H)/(H/eta_H+P/eta_P)，s_P=1-s_H；X_heat_i=D_heat_i+R*s_H*H_i/H，X_power=D_power+R*s_P。H=0时产热剩余份额为0且不除H；P=0时发电份额为0；两者皆0但R>0时保留有据绝对责任并判不完整，不能造能量。R=0无需分配；负R/能量或效率缺失须修正/补证，不能换法。热电共同池须包含全部原料/燃料、电厂资产维护、运行/排放及损失一次，先分配热/电，再按同产品实测MJ分到全部自用/外送接收者；自用能量只进实际纺织阶段，剩余外送保留其向量，禁止同一场站全向量再分一次。已分配向量直接采用。逐组件sum X=B；接收量/因子与供出量/向量匹配，向实际纺织输出后按本征关口单位绑定一次。 | P; H_i; eta_H; eta_P; gross_B; direct_D; all_recipients; cp_upstream_joint | X_heat_i; X_power; source_energy_vectors | ghg-chp-2006 |
| c_upstream_economic | goods | 仅upstream_economic条件通过的不可比物质或不可分物质/有用能源混合共同阶段，执行其v_j、R、X_j固定经济分配和全产出/库存向量对账，再按该阶段实际本征输出量绑定目标向量；不得把本法用于适用的可比干物质方法或可用物理分配依据，不得对同一独立CHP池追加本法。 | stage_pool_ID; mechanism_output_function_matrix; rejected_physical_basis_and_supplier_unavailability_evidence; allocation_branch_status; intrinsic_constraint_or_interaction_evidence; temporary_missing_field_owner; gate_value_brand_supply_related_party_check; source_mode; gross_B; disjoint_product_specific_D; residual_R; all_useful_outputs; q_j_native_unit; p_j_currency_per_native_unit; gate_price_month_quantity; currency_base_date; price_year; finished_stock_vector; opening_WIP_vector; losses_waste_owner; donor_receiver_transfer_ID; all_output_component_balance; annual_price_min_max_sensitivity; cp_upstream_joint; V_open_stage; V_current_stage; V_close_stage; V_WIP_stage; V_transfer_stage; V_dispatch_stage; D_dispatch_stage; stage_original_stock_dispatch_IDs; stage_state_and_failed_campaign; stage_source_version | allocated_stage_product_vectors | ghg-product-2011 |
| c_causal_source | goods | 逐已准入k及来源模式，完整直接向量Full_kj与部分直接D_kj分别记录。总量模式R_k=B_k-sum_all Full_kj-sum_all D_kj；已是剩余模式原样用记录R_k，同时保留原同组件总量/直接归属凭证，按原B_k=R_k+sum_all原Full_kj+sum_all原D_kj重建，保留原全部受益者覆盖及匹配已覆盖原生需求。缺原完整覆盖证据时，不能仅凭R_k声称全向量闭合；保留R_k及其责任，但依赖来源仍不完整，且不得再次扣除这些直接项；已归属模式原样用X_kj并跳过全部再分配。B_k、Full_kj、D_kj、U_k和各d_kj须覆盖同一实体资源组件、表计/过程边界、期间及全部用户。D_kj负担量、货币值或其占B_k比例，不能证明已覆盖原生需求。仅从d_total_kj移除直接计量或有机理证据的同组件覆盖需求：d_remaining_kj=d_total_kj-d_covered_kj。完整覆盖责任不留剩余需求；其他组件的直接作业不移除本组件需求。对剩余受益者J，X_kj=D_kj+R_k*d_remaining_kj/sum_J d_remaining_kj；完整覆盖者仅获Full_kj。要求系数、数量、需求、剩余非负，完整覆盖全部受益者，逐组件sum_all X_kj=B_k。R_k=0无需除法；正R_k但剩余需求零/未知时保留绝对归属并判不完整。不能跨组件相加不兼容驱动单位，不能用一组件系数分其他全部清单流。库存与发运按既有来源/库存规则携带实际归属向量；仅实际发运向量除匹配本征发运量。参数不确定性须传播至归属，不得改成自由份额。不能建立可用物理需求时按q_joint_mechanism处理：固有分配不可用者执行固定经济分支，计量暂缺者仍不完整；不得用任意非线性拆分制造物理份额。 | row_id; source_process_ID; source_version_hash; component_ID; gate_period; all_output_ID_function_state_destination; q_j_unit; U_k_unit; a_kj_unit; primary_mechanism_equation_locator; identifiability_derivation; controlled_independent_variation_rank; independent_validation_data; predeclared_uncertainty_envelope; zero_intercept_interaction_test; source_mode; Full_kj; D_kj; d_covered_kj; d_remaining_kj; all_beneficiary_balance; stock_dispatch_vector_IDs; missing_equation_or_evidence_ID; allocation_branch_status; intrinsic_constraint_or_interaction_evidence; temporary_missing_field_owner; gate_value_brand_supply_related_party_check; accountable_process_engineer; data_author_closure_decision; cp_causal_source; V_open_stage; V_current_stage; V_close_stage; V_WIP_stage; V_transfer_stage; V_dispatch_stage; D_dispatch_stage; stage_original_stock_dispatch_IDs; stage_state_and_failed_campaign; stage_source_version | component_target_vectors; actual_dispatch_vector | ghg-product-2011 |
| c_normalize | all inventory rows | 每张卡分子为独立采集的原生量 N_i，仅除 Q 一次；资源归属用 pool，不改变实体单位。商品当前库存卡 N_i 为 c_stock 的 P_now/O_now/C_now/T_now，各片区按 fabric_vector 携带自身向量因子。A_freight 为 c_road 的原生 tkm；A_storage/A_stall 为原生 m2*h；H_handling/H_payment 为 c_services 的原生 h。K_electricity 为其他来源 B 已排除的表计归属 kWh；M_bag 为实际消耗无涂层牛皮纸袋净 kg，含失败销售使用。E_fabric/E_board/E_paper/E_plastic 为 c_waste 各实际流唯一首次入链 kg；同一 E 符号分别一次用作仅质量废物输出和单独拥有资源的链服务活动，绝非两个处理向量。W_uptake/W_release 为 c_moisture 的负责方向 kg。每原生量完整匹配来源向量含 F_payment，仅乘实体活动一次。参考产出为合格权益履行 1 m2，营业额订单数 kg 和延米不能替代 Q。 | P_now; O_now; C_now; T_now; A_freight; A_storage; A_stall; H_handling; H_payment; K_electricity; M_bag; E_fabric; E_board; E_paper; E_plastic; W_uptake; W_release; source_vectors; Q; cp_fabric; cp_activity; cp_packing; cp_sources | N_i/Q |  |
| c_road | freight | A_freight=sum payload_kg*loaded_km/1000，单位 tkm，按实际往返货件。定义闭合行程起止、全部受益者载荷和有载路段。B 包含实际有载空载、驾驶员燃料怠速及 road_capital 下车辆道路资本维护，每个组件唯一归属。R=B-sum_all Direct_j；X_freight=Direct_target+R*A_remaining,target/sum_all A_remaining,j，仅用直接覆盖范围扣除后的同组件剩余货物作业。完整本征 A_freight 仍独立实测并用于目标因子，不能以 A_remaining 替代。当 A_freight>0 时完整匹配因子为 X_freight/A_freight，卡量 A_freight/Q 仅一次得到 X_freight/Q。已归属 X_freight 不再分配。负责的零载货失败行程保留直接 X_freight/Q，不能以零活动相乘隐藏。所有闭合行程受益者按实际日志固定，含空驶路段；直接扣除后不得再分配整个 B。 | payload_kg; loaded_km; B; Direct_j; A_j; vehicle_km; road_gross_tonne_km; lifetime_all_user_drivers; Q; cp_freight; cp_sources; target_native_A; target_source_X; component_ID; Full_kj; D_kj; d_covered_kj; d_remaining_kj; all_remaining_beneficiary_drivers; component_source_version; A_remaining_target; A_remaining_all | A_freight/Q and X_freight/Q |  |
| c_services | storage; stall; handling; payment | A_storage=sum 实际摊外 occupied_m2*hours；A_stall=sum 实际摊位 occupied_m2*hours，保管边界互斥。H_handling=sum 归属人员小时；另按 capital 采集各资产驱动量，不能以人员时间替代。H_payment 为实测目标终端商户会话预留小时，关联原始付款流程及其后续授权扣款退款失败事件。X_payment=X_terminal+X_remote，按 c_payment_components 纳入全部组件和后续失败事件，且不与操作空间电力重叠。H_payment>0 时定义完整因子 F_payment=X_payment/H_payment；单支付卡 H_payment/Q 因此准确承载 F_payment*H_payment/Q=X_payment/Q，远程资源只计一次。有非零远程资源但 H_payment=0 的流程不兼容本小时来源，在明确另行审查原生事件卡补齐前保持不完整；不得虚构终端小时或删除远程资源。费用及交易金额不是活动。 储存、摊位及操作均按既定本征面积小时或人员小时独立采 target_native_A，按 pool/capital 完整组装 target_source_X，仅 target_source_X/target_native_A 用于同一目标活动。提供方整体 B/D 均值不得代替已物理归属目标向量。目标资源为正而本征活动为零时保留绝对因果归属，该标量服务因子不完整，不得虚构小时。 | occupied_m2; custody_hours; person_hours; terminal_reserved_hours; typed_event_IDs; X_terminal; X_remote; Q; cp_activity; cp_sources; target_native_A; target_source_X; component_ID; Full_kj; D_kj; d_covered_kj; d_remaining_kj; all_remaining_beneficiary_drivers; component_source_version | A_storage/Q; A_stall/Q; H_handling/Q; H_payment/Q; F_payment |  |
| c_waste | fabric_waste; board_waste; paper_waste; plastic_waste; fabric_chain; board_chain; paper_chain; plastic_chain | 每个组成状态特定流 s 的零售废物保管期间，以实测当前 kg 核对 S_open_s+J_s+R_s+U_s+T_in_s=H_s+S_close_s+V_s+L_s+T_out_s+Z_s。J_s 为从废物保管边界外新产生进入的材料，R_s 为接收方总退回，H_s 为含重复的总发运，U_s/V_s 为实测方向大气水分吸收释放，L_s 为独立实测液体排出，Z_s 为其他独立识别外部释放，T_in_s/T_out_s 为内部转化转移。每次转化自身构成实测台账节点：父至节点及节点至子的每条边两端分别记录相同质量；转化水分、液体及其他交换仅归该节点，并排除于父子保管区间。因此即使父子湿质量不同，内部边转移仍在全局抵消。每项均记录实际发生或有依据不存在；非零 L_s/Z_s 在完成前须有独立准确原子交换及支持的处理来源覆盖。每次实体分离在子流 T_in_s 入账前注销父流贡献；转化点父湿质量加实测水及其他投入，等于子湿质量总和加实测液体水汽及其他释放。子流转移不再计 J_s；内部 T 项仅在匹配父子编号间抵消，保留原始负担谱系。有效完整复合载体不强制拆分。E_s 为指定零售至处理链边界唯一首次入链当前质量总和，区别于 J_s、H_s、R_s、阶段验收及最终处理。重复发运退回及已归属完整链内部生成子流，不产生第二个 E_s。废物输出仅承载 E_s/Q 质量。匹配链服务拥有完整向量 X_chain_s=E_s*f_chain_s+X_failed_excluded_s；仅对明确识别且证实 f_chain_s 未包含的失败部分阶段组件添加 X_failed_excluded_s，已含者绝不重复。E_s>0 时完整来源因子为 X_chain_s/E_s；负责的 E_s=0 尝试链保留明确直接归属 X_failed_excluded_s/Q，不能用零质量相乘。来源拥有的下游转化和水分仅归处理链，不再次作为零售释放。 | S_open_s; J_s; R_s; U_s; T_in_s; H_s; S_close_s; V_s; L_s; T_out_s; Z_s; E_s; f_chain_s; X_failed_excluded_s; parent_child_IDs; component_ownership; Q; cp_waste; cp_condition; cp_sources | E_s/Q; reconciled_current_mass_ledgers; X_chain_s/Q |  |
| c_moisture | vapor_out; vapor_in | 对每段零售负责的商品或入链前废物保管材料区间，使用与实际基材、组成、整理、状态、几何、温湿度及暴露历史匹配的已验证方向水分传递系数。未经准确验证不能将面料系数用于纸塑或改变后的废物基材。准确匹配历史的累积 kg/kg 原始干基材已积分，只乘追踪的原始干质量一次。速率 kg/(kg 干基材*h) 则先对互斥匹配暴露小时积分，再乘原始干质量。W_uptake=sum 负责方向吸收 kg，W_release=sum 负责方向释放 kg；卡量 W_uptake/Q 和 W_release/Q 只计一次，废物区间贡献明确关联 c_waste 的 U_s/V_s。传播界限及相关性；条件不匹配或缺方向证据即不完整。湿质量净漂移仅在全部转移后核对差额，不能证明任一方向为零。若在这些卡中列示专属面料废物空气交换，储存摊位供方 B 必须排除同一交换。检验样品交接实验室后的实际交换仅归完整实验室来源，零售系数外推排除这些样品区间。链拥有的下游区间排除于本零售汇总。 | directional_coefficients; original_dry_substrate_mass; exposure_hours; substrate_condition_history; interval_owner; U_s; V_s; Q; cp_condition; cp_waste | W_uptake/Q; W_release/Q |  |
| c_payment_components | payment | 每个指定来源期间及有类型事件 e 保留全用户事件编号、直接资源向量、实测服务器预留核秒、各设备承载字节及运营人员秒。先细分直接归属资源。服务器运营能源维护及资本按实际事件预留核秒覆盖全部事件用户；路由交换能源维护及资本按各设备实际字节覆盖全部事件用户；机架冷却组件先按服务器机架单元小时，再按服务器预留核秒分配；远程运营人员按实测人员秒。每个剩余组件 B_a-sum D_a,j 按固定驱动比例 d_a,target/sum_all d_a,j 分配；全部未归属空闲失败准备资源按 pool 留在 B_a。资本额首先依 capital 使用各自完整寿命 K_a/L_a，不能用事件数或费用替代。X_remote 是这些唯一归属目标事件组件向量之和。X_terminal 按 capital 以预留会话秒覆盖终端资本维护待机，并包含其他卡已排除的实际终端运营资源。形成 F_payment 前将 X_terminal+X_remote 与完整支付归属矩阵核对；事件数仅用于核对，不是可选资源分配驱动量。 | event_IDs; component_direct_vectors; reserved_core_seconds; device_bytes; rack_unit_hours; staff_seconds; terminal_session_seconds; K_a; L_a; B_a; all_user_d_a; cp_activity; cp_sources; target_native_A; target_source_X; component_ID; Full_kj; D_kj; d_covered_kj; d_remaining_kj; all_remaining_beneficiary_drivers; component_source_version | X_terminal; X_remote |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | all inventory rows | 不声明任何具体流 UUID；已验证历史官方面积属性和 m2 单位组支持，不声称最新远端状态。每个实际配置供方流绑定前须获得官方直读记录和哈希绑定凭证，核实对象状态、产品废物基本流方向、参考属性单位及空气介质。搜索命中不充分，身份缺失保持明确并阻止绑定，不强行近似匹配。 | 官方原始响应凭证，或逐实例明确未核实清单 |
| q_measure | cp_fabric; cp_condition | 保留校准、仪器量程分辨率、重复及原始尺寸几何、条件历史和验收责任人。将相关长度幅宽缺陷水分不确定性传播至 Q 及结果，超实测不确定性的差异保持未决，不虚构公差。 核实缺陷并集裁剪、原始当前一一坐标映射、权益补偿划分和不同原生卡分子，禁止重复扣缺陷或按当前面积重分配负担。 | 校准证书、尺寸图、条件记录及不确定性计算 |
| q_coverage | all sources | 覆盖整个队列包括准备空闲退货失败交付与废物关闭，来源匹配场址配置期间。记录来源年代及敏感性，不把市场实例外推为数据。实际公用工程、供方资源或方向传递证据缺失即产数不完整。 | 归属矩阵、来源 B/D 哈希台账及发生不存在证据 |
| q_joint_mechanism | goods | 逐row_id goods/来源版本/组件/关口期间记录全部产出身份/功能/数量/本征单位/去向、绝对B/直接/库存/损失向量及适用固定物理规则。供方过程工程师提供实际机理约束及一手方程/验证证据；来源保管责任人提供原始表计/产出/库存/价格和供接记录；数据作者按本PCR层级签署唯一证据绑定判定。当指定固定方法或a_causal_source可确定实际贡献时，记physical_basis_usable；该依据输入缺失属missing_field_evidence，须明确字段/责任人/采集要求，不得自行经济切换。当有据共同交互、固定联产约束或功能不兼容使代表性产出专属物理依据不可用，而不只是未测量时，记physical_allocation_unusable。随后按upstream_economic的固定关口价值、直接组件、库存/发运及分母规则，对整个剩余池全部有用产出执行；已知总物理机理不阻断此路径。本情形无需新增PCR方法修订。若证据不能区分不可用与数据暂缺，记allocation_basis_unresolved及准确缺失工程师/保管证据；保留绝对向量和依赖结果不完整，直至已有分支判定获证据。完成要求记录路径/证据哈希、全受益者/向量对账、经济法可靠价格、已剩余来源原总量重建及发运/库存谱系。仅供方文字说明而无原始记录、或任意非线性交互系数，均不能通过。 | cp_causal_source; ghg-product-2011 |

## 9. 校验规则

| rule_id | Applies to | Rule |
| --- | --- | --- |
| v_scope | retail | 要求实际集市摊位路线、配置 g 及全部边界。来源实例不是实测前景数据，也不授权被排除路线。 |
| v_reference | retail_service | 要求 Q 为正、原始权益关闭、全幅与可用面积区分、原始片区身份、验收留存面积及退货替换余料不重复。 |
| v_resources | all inventory rows | 要求每个实际组件唯一归属、完整 B/D 及固定全受益者分配、库存向量凭证、全部实际废物阶段且处理只计一次。不得实体父载体与分离子流双计。缺失数据或不支持方法是不完整，不是通过或零。 核实各固定期间寿命资本驱动量、空闲归属、完整 F_payment、废物总量与唯一 E_s 以及水分转化闭合；仅在证实来源未含时添加失败资源。 |
| v_identity | all inventory rows | 未绑定候选名称不得宣传为官方流校验。实际绑定前完成直读身份和双语名称核实，声明完整数据集前解决定量和来源缺口。 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 含商品上游的集市面料供应方法 |
| downstream_use | secondary_dataset；background_dataset，仅在完整产数后 |
| allowed_use | 指定配置 g 及实际准入路线，含全部资源和不确定性 |
| excluded_use | 不声称面料功能等价、全分类叶覆盖、官方 UUID 校验或消费者使用足迹 |
| required_metadata | 配置 g 与准确纤维组成、组织、整理；供应商批次及原始布段编号；全幅与可用尺寸及缺陷；测量温湿度和松弛判据；场址、时期及责任人；验收与原始交付权益的索赔关闭；质量、含水率及来源 B/D 边界；库存、退货、损失和转移归属；分配驱动量；实际身份和不确定性 |
| required_quality_disclosure | 实际数据完整性、来源边界哈希、未解决身份及不确定性 |
| update_trigger | 配置路线测量状态供方来源分配库存归属或服务覆盖变化 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-624 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | 仅 CPC3.0 集市摊位路线，不提供活动因子 |
| unsd-62431 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62431 | CPC3.0 面料分类叶范围，较窄关系 |
| leicester-market | official_guidance | https://www.leicester.gov.uk/business-and-licences/business-start-and-growth-leicester/trading-leicester-market | 市政府允许面料摊位实例，不证明通用纤维配置裁剪方法或 LCI |
| bsi-22198 | standard | BS ISO 22198:2006 public scope; https://knowledge.bsigroup.com/products/textiles-fabrics-determination-of-width-and-length-1 | 松弛尺寸适用范围与涂层排除，未获取标准完整程序 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), chapter 9 requirements, printed p. 63; Figure 9.2, printed p. 66; sections 9.3.3–9.3.4, printed pp. 69–70; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 物理因子因果关系及物理关系本身不能建立或不能用于分配时的固定经济回退（第9章要求printed63，9.3.3–9.3.4指导）、共同过程出口价值与价格时间代表性依据；来源限于温室气体核算；可用需求准入及固有不可用/计量暂缺之区分是本PCR对来源层级的操作化，不是来源提供的通用非线性模型。本PCR把明确份额用于完整共同清单向量，属于候选PCR政策，不声称来源规定全环境分配或认可本PCR。 |
| ghg-chp-2006 | official_guidance | WRI/WBCSD, Allocation of GHG Emissions from a Combined Heat and Power (CHP) Plant, September 2006 v1.0, section III, printed pp. 6–7; https://ghgprotocol.org/sites/default/files/2023-03/CHP_guidance_v1.0.pdf | 固定效率法、分别产热/发电效率与共同单位能量、供出和接收方同法；本PCR要求来源特定效率且禁用示例默认值，把份额用于不可分共同清单全向量属于候选PCR政策，来源本身只针对GHG。 |
