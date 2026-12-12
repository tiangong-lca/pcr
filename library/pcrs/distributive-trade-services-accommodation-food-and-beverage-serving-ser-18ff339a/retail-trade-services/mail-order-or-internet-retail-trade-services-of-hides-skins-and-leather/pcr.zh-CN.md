---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-hides-skins-and-leather
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 新干燥未鞣制筒剥冬毛麝鼠整皮家庭互联网到门零售

## 1. 范围与适用性

本候选方法覆盖从未使用全新干燥未鞣制筒剥毛朝外深色冬毛麝鼠整皮，非经营家庭手工鞣制用途互联网购物车及美国境内追踪包裹到门零售，适用受支持的boundary_route及class_scope规则。卖方批次等级产地尺寸、实际物种制备保存剂BOM及实测质量面积状态定义g，不设MoscowHideFur/3705-0232/Idaho/大号/#1比对门槛。等级按实际签署供应验收，不用通用商家尺度；目录不证明拉丁种防腐剂缺席数量LCI合法资格。电子非面对面银行卡收单及追踪境内包裹是可复用功能服务类，不排他Visa/USPSPriority，也不自动认供方等价。逐实际供方固定原签完整原生参考范围模式阶段、全部授权扣款退款和发运拒收退回尝试、实际数量来源沿革，按现有分配去重方法；仅匹配有界合同准入，不推仅公路。原整皮服务及RETAIL/GOODS/W/I责任保持不变。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-hides-skins-and-leather |
| classification_refs | CPC 3.0 62315; narrower |
| covered_products | 从未使用全新干燥未鞣制筒剥毛朝外深色冬毛麝鼠整皮，非经营家庭手工鞣制用途互联网购物车及美国境内追踪包裹到门零售；实际同质g及私人住宅到门互联网邮购路线，不设字面品牌/型号门槛 |
| excluded_products | 鞣制硝制二手湿冷冻盐腌替代或碎片；企业批发转售采购/仅陈列/自提柜台；供方原生范围不匹配或等级物种状态未明 |
| representative_product | Moscow Hide and Fur 批次 3705-0232：Idaho，较大尺寸、深色冬毛、未鞣制、干燥、筒剥、毛朝外、商家 #1 等级；仅定性；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 互联网购物车；实际非面对面银行卡收单；干原皮储存包装；实际美国境内追踪包裹到门及拒收退回结案 |
| market_state | 新且从未使用、完整未鞣制干燥原毛皮；实际保存剂及批次状态必采 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 新干燥未鞣制筒剥麝鼠整皮的互联网零售与到门配送 |
| How much | 1 个最终有效到门整皮验收服务 |
| How well | 符合实际合同、状态及 boundary_events；所有必需限定信息齐全 |
| How long or cycle | 实际原始保管、远程订单、配送及退货或去向责任历史；有版本、起算事件时间及窗口记录的实际适用退货条款和之后接受事件；案例商家原签收起10日窗口仅为案例 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 新干燥未鞣制筒剥麝鼠整皮的互联网零售与到门配送 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | original_pelt_ID; species_evidence; lot_state_BOM; customer_purpose; Internet_cart; card_payment_message_evidence; tracked_domestic_parcel_contract; door_receipt_gate; original_owner_pool_version; return_claim_closure; source_stage_registry |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | retail_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 每参考流固定 1 Item(s)；Q 仅为 cp_events 独立最终有效事件计数；一包裹可含多张整皮，不与订单或 kg 等价。 |
| single_normalization | 所有清单行 |  |  | 采用 normalize_once、source_restore 及各协议的实际原始分子；不得对已归一量再除 Q。 |
| electricity_unit | electricity | 净热值，低位热值 | MJ | cp_energy 的 kWh 乘 3.6 仅为能量单位转换；按同仪器区间带符号修正一次，非排放因子。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | boundary_origins 的原供应方放行后首次实际零售接收；商品原始来源及零售包装分开 |
| starting_condition_role | 增量零售服务，不是商品生产替代 |
| product_classification_scope | CPC 3.0 62315 的更窄原麝鼠毛皮家庭互联网到门路线 |
| recursive_input_rule | 相同零售服务输入不得无限递归；按唯一原 source_ID、stage_ID 及独立原生 B/D 保留，重叠不重复 |
| upstream_dataset_requirement | 原生完整 W/I、包装、设施、资产、数字、配送及终末来源须满足 source_restore 和确切互斥阶段 |
| disclosure | 披露实际场址、原始责任、供应方、接收方、来源单位、所有分母、原始失败及未知；不宣称科学或发布批准 |

| rule_id | 适用对象 | 规则 | 来源 |
| --- | --- | --- | --- |
| boundary_route | 所有清单行 | 准入全新从未使用干燥未鞣制筒剥毛朝外深色冬毛麝鼠整皮，逐g独立证明实际物种批次等级制备防腐材料包装和签署验收，不强制代表批3705-0232/Idaho/大号/#1相符。互联网零售向非经营家庭手工鞣制顾客，实际购物车非面对面银行卡支付及美国境内追踪包裹到住宅门口。Visa/USPSPriority仅案例；实际支付包裹供方须原签原生单位参考完整阶段范围、真实记录模式端点到门、责任及原来源分配去重，满足固定协议，同广告替代不证明合同等价。服务名称不推仅公路，保留全部真实模式尝试及拒收取消退款退回资源。不声称已有场址供方合同。排除企业批发转售采购、鞣制硝制旧湿冷冻盐腌碎片及仅陈列自提柜台，同合格原件后续家庭再售须全原责任历史；实际退货条款事前采集，不继承商家默认。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | `un-cpc623`; `un-cpc62315`; `mhf-muskrat`; `mhf-terms` |
| class_scope | 所有清单行 | 可复用类别：从未使用全新干燥未鞣制筒剥毛朝外深色冬毛麝鼠整皮，非经营家庭手工鞣制用途互联网购物车及美国境内追踪包裹到门零售。卖方批次等级产地尺寸、实际物种制备保存剂BOM及实测质量面积状态定义g，不设MoscowHideFur/3705-0232/Idaho/大号/#1比对门槛。等级按实际签署供应验收，不用通用商家尺度；目录不证明拉丁种防腐剂缺席数量LCI合法资格。电子非面对面银行卡收单及追踪境内包裹是可复用功能服务类，不排他Visa/USPSPriority，也不自动认供方等价。逐实际供方固定原签完整原生参考范围模式阶段、全部授权扣款退款和发运拒收退回尝试、实际数量来源沿革，按现有分配去重方法；仅匹配有界合同准入，不推仅公路。原整皮服务及RETAIL/GOODS/W/I责任保持不变。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc623; un-cpc62315; mhf-muskrat; mhf-terms |
| boundary_events | retail_service; cp_events | 从合格原始整皮进入零售商保管及相关目录、订单接受、库存预留和取消系统开始；纳入分配给本批的更早零售采购或设置活动。结束范围包括实际包装、发出、所有配送尝试、顾客门口签收或拒收、取回或实物退回、库存或去向闭合及所归属额外包装去向。Q 由独立记录统计最终有效整皮验收事件，每项关联 original_pelt_ID 和 accepted_event_ID，并经过事前记录政策版本、起算事件及期限的实际适用退货窗口。证据案例商家要求 ORIGINAL RECEIPT 即原始签收起 10 日内保持原状并附原发票；这只是案例事实，不能成为其他卖家的默认条款。保留实际之后依法或依合同接受的事件及未决索赔；不得把日历到期臆定为最终状态。仅在实际适用时采集原皮标本防拆身份标签移除或浸泡、回软限制，不泛化冷冻品或鹿角特殊条款。未交付、拒收、丢失、未完成或取消订单及未决验收均不计 Q。仅调价或部分退款且有效归属和到门交付仍成立时 Q 不变；即使无实物移动，完整解约也移除该验收事件。实物退回移除对应验收并保留实物退回总量移动。无移动的文书纠正替换错误状态，不产生实物活动。换货或之后合格再售仅在通过自身到门及有效性门槛后产生新验收事件；保留此前所有失败资源，不重复计算仍有效的服务。迟到证据跨原始责任方及版本替换旧 Q、分子、来源和去向历史。Q=0 时保留全部实际资源为不可归一池，不得清除或转入新批次。 | `mhf-terms` |
| boundary_origins | failed_pelt; supplier_carton; cp_origins | 在干燥及制备之后、实际运入 I 之前的原始供应方放行 关口，维持唯一 original_pelt_ID 和不可变 origin_source_ID。互斥原始责任状态为 S=最终有效家庭销售，F=不能继续销售的不可恢复损失或报废，T=保留原责任方及来源的继续退回、库存或转移，O=其他责任方或类别。本增量零售服务排除成功 S 商品生产 W 及原始运入 I，并另行披露；仅对唯一 F 恢复一次原始 W 和 I。T/O 保留待定或移交的 W/I 历史，不作为零或新增制造投入；之后去向改变时替换全部受影响原记录。原始 W 包含实际原始获取、保存、干燥及制备和供应方放行前原生上游边界，不含零售包装。按独立原生 B/D 及完整来源分子恢复 W=V_W*B_W/D_W，并按下述固定方法仅恢复原 I 根一次；在排除单独 I 前证明 W 已包含 I 的具体阶段。原始来源单位、关口 和状态须匹配独立实测 B。N_F 为实际唯一原始 F 整皮数，不得由 Q 或库存残差推算。所有零售造成的损失即使从未下单，也保留在原始预留批次或池。原供应方运入箱在首次接收时是单独承担责任的增量零售包装，适用于 S/F/T/O；不能随 S 商品 W/I 一同无声排除。原始运入 I 固定使用完整已执行原承运根指令来源，保留接收前所有实际方式及地域。每个真正完整根来源仅恢复一次 V_Iroot=V_I_source*B_Iroot/D_I_source；B_Iroot 为实际执行原生根计数，D_I_source 为相同配置、阶段及时段成员下独立有证据实际完整来源根计数。若确切单根来源 D_I_source=1，须有实际根清单及完整原生单根清单证据，不得由 Q 臆造一。在原始供应方装载 关口 独立称量每张整皮 m_load_pelt、每容纳组件 m_load_component 及同一完整根全部其他货物组件；M_load_all 为独立对账的全部毛重组件质量和 kg。整皮原始 I=V_Iroot*m_load_pelt/M_load_all；原箱或包装原始运入=V_Iroot*m_load_component/M_load_all，进入自身已有供应来源，不另计商品 I。根全部组件份额和为一，含失败或其他货物及包装；来源环境向量只恢复一次，不对每子运输段或整皮重复恢复。原始接收 kg、之后水分变化、商家 ea、Q 或猜测皮重均不能替代装载 关口 质量。实际校准、原生根 D、来源成员及全原责任方组件 ID 均强制；缺少装载证据时 I 及相关完成数据集均不完整。这是原始完整运入的固定质量来源责任分配，不是接收后包裹的容积约束方法。 |  |
| boundary_facility | facility; cp_facility; cp_assets | 须有一个真正有界的带设施服务干货仓储或包装工作间来源，并有实际合同、实测组件及阶段登记。原生场所服务包含建筑外壳和固定装修、永久照明、暖通空调及待机或制冷剂维护、供水和卫生设施及实际员工使用、清洁及其材料和人员出行、实际采购及行政工作保障出行、消防和安保或行政基础设施、所有公用计量或校准或标准或计时资源，以及实际场所废物和终末阶段。排除分别列出的六类货架、工作台、衡器、工作站、打印机及剪刀实例及其另测运行、数字托管或网络或支付、商品及包装供应、包裹及本地弃置载体服务。卫生设施使用者须对应 person_ID 和 staff shift_ID；访客采用自己的责任映射。不假定服务内含公用工程、燃料、制冷剂、清洁排放不存在：来源须包含实际原子交换、计量、供给组合、提供方资产及部分、空闲或非营业资源。场所原生 D 是独立测量的来源全范围净地面 m2 乘实际完整来源时段 h，并有不可变地面区域和时间责任映射，含失败、空闲、预留、共用、临时及非营业部分。完整 V_facility/D 须有确切时段成员、全部受益方及互斥阶段；仅有租金或账单不证明环境清单。来源内含资本服从 capital_history。若缺乏真正完整来源或组件、能源、校准及不确定性，则场所不完整；不得以费用、不透明全支持因子替代，也不得无声假设暖通空调不存在。实际取得提供方是完成条件，不宣称已有匹配合同。员工人员时间为实测责任驱动，不是劳务交换或工资因子；员工通勤和食物作为家庭消费排除。采用实际直接热敏打印机及兼容完整配方标签；按技术及物料证据验证未消耗色带或油墨，不由打印机一词推定。 |  |
| boundary_digital | hosting_requests; hosting_capacity; network; network_capacity; customer_terminal; payment_attempt; payment_capacity; cp_digital | 不得删除互联网订购系统。托管请求来源包含服务器计算、存储、平台软件、数据中心能源或冷却或资本或维护，以及声明服务器端口内的应用侧内部网络；网络来源包含互斥的实际零售及顾客终端至托管或支付端口传输，具有实测进出字节、路由及设备和能源。支付分类消息来源包含实际非面对面银行卡网关、收单及发卡处理、通信及声明端口内的设备和能源，排除已证实另计的网络阶段。记录上架、行政、质量检查、取消、退款、错误、未下单流量及完整容量时钟。对相同配置、时段、阶段及单位，原生完整来源恢复 V_source*B_source/D_source。D_request/D_payment 为独立完整来源实际执行原始消息数，不是目标订单或 Q；实际重试以唯一 attempt_ID 分别计执行，重复日志则不计。容量来源使用独立实测非处理已配置端点 h，即 D_capacity 和 B_capacity；按守恒实际阶段分区从容量分子排除请求或消息执行时钟及其内含公用资源。无消耗的未来预订两者均不产生。每个目标计数、GB 或 h 先实采及分配一次，之后才除 Q。网络容量 H_network 使用实际非传输已配置端点小时及独立来源全部 D_network 小时，并与托管和支付一样采用守恒执行或空闲阶段划分；纳入实际适用路由器、无线设备及链路的待机。H_customer 是从浏览器会话开始至实际结束或超时独立计量的唯一设备会话小时，对应匿名 session_ID、实际 device_ID 及来源，覆盖完整活跃、等待及错误区间，不由请求数推断时长。按 capital_history 采集顾客实际设备能源及完整逐实例资本与计量来源；原生 D_customer 为在同一互斥实物设备时间线上完成全责任方并发会话划分后独立实测的来源全部设备会话小时，不是 Q 或目标会话小时。按实际关联会话责任方归属；同设备共时会话以全部责任方独立实测 CPU 核秒分配，等待或预留以不可变端点预留秒分配。会话、设备、能源或来源缺失时不完整，不以顾客使用为由排除。背景记录不证明产品连续合规。 |  |
| boundary_delivery | parcel; parcel_wait; cp_delivery | 须有实际境内追踪包裹根指令及完整原生来源，覆盖零售发出、所有运输方式或枢纽或载货段、失败尝试、空车调位及怠速、到门签收或拒收，以及实际匹配且零售负责的退回保管或最终去向。退件邮费由谁支付不移除应归属退回履约。最终验收后顾客新增出行、使用及鞣制排除，但额外零售包装去向仍纳入。环境记录仅采用 constructed_per_root：按实际完整根合同，对每个唯一完整原生承运资源阶段恢复 V_stage=V_stage_source*B_stage/D_stage；D_stage 为独立实测全部原生来源分母，B_stage 为相同单位、时段及配置下实际整阶段数量。载货吨公里、空车 km 和怠速 h 保持不同。allocation_transport 将每个整阶段已恢复来源分给全部实际根指令，并汇总实际根向量 V_root。一项根计数仅报告一项已执行指令活动；构造后不得再次应用提供方全部根计数 D、B_root/D_source、平均根因子或重复子运输段副本。子阶段来源记录保留独立溯源及完整全受益方成员。完整根来源是这些唯一实际阶段经核查汇总，不是另一种原生 Count 模型。多责任方包裹或车辆来源采用 allocation_transport 固定容积约束算法，不采用计费体积重、价格、假定配送天数或承运品牌。首次执行前实际准备、取消及等待使用专用原始作业时钟和互斥 H_parcel 小时来源；即使无根指令或 Q 完成，仍保留全部来源阶段及实际空驶、能源或人员。之后执行时按同一当前原始阶段登记替换原部分来源内含阶段，不同时收费。若完整原生来源不能拆清这些阶段，则不可用，不作零。 | `mhf-terms` |
| boundary_pack_fates | supplier_carton; dispatch_carton; paper_fill; paper_tape; paper_label; waste_paper; cp_pack; cp_waste | 原始供应来源固定为制造、包装及首次零售接收前运入，含实际卷芯或包材；从供应来源排除所有之后的本地收集、运输和处理阶段，因其由 cp_waste 负责。首次接收时赋予 carton_ID、实际完整物料清单及计数，并独立计量原始组件质量 m0；后续湿空箱质量不替代原供应数量。纸、胶带和标签使用原 关口 状态 kg 及唯一标记原始份额。首次使用或使用前损失 G 采用相同原 关口 状态 kg，通过独立冻结的完整件或卷原始 kg 及整件首次使用或退役事件获得；部分材料提取须有该基准下可追溯实际原始份额质量，不能使用当前湿 kg。每个新供应完整箱只计一次；回收或复用转移原始负荷，不新增制造。额外零售包装随原责任方经历成功顾客交付、退回、留存及最终处理；须取得实际顾客或接收方弃置证据，不假定市政处理或抵扣。包装随商品发出是保管转移，尚不是废物发运 D。一般残差不是排放或去向。实际不同的必要包装组成或未列供应及去向不得隐藏在纸中；宣称数据集完整前须修订候选边界或清单。 |  |
| boundary_waste | waste_pelt; waste_paper; pelt_treatment; paper_treatment; pelt_partial; paper_partial; cp_waste | 实物载体与原商品 W/I 及原包装来源责任分开。整份报废整皮载体和整份废纸载体各保留实际组成、污染、状态及接收路线；不重复输出内含物种。每个容纳包材组件记录 original_material_ID/source_ID/portion_ID 和独立实际组件 kg 及状态。须匹配已列 supplier_carton/dispatch_carton/paper_fill/paper_tape/paper_label 来源及确切原份额；来源供应制造或运入已计，不在包废物时再恢复。置于 waste_pelt 中的同一实物包材份额须从 waste_paper 留存、D/J/R/U 及处理数量排除。包材单独移入 waste_paper 时须有实际实测保管或份额转换，不同时处于两个载体。若真实必要容纳组件非纸或没有现成适用原子来源，数据集完成前须增加自身具体来源卡和双语方法；不得隐藏在纸载体中或视为免费。按确切原 stage_ID 登记排除供应方、场所或包裹的重叠废物阶段一次。独立计量发运总量 D、实际实物退回总量 J、接收方接收 R，以及完全处理的唯一原始处理前份额 U。仅 R 不确立 U。共用载体须独立称量相同状态的各责任方份额，共用容纳组件计一次；退回或子集份额须有自身匹配标识、状态及计量。完整处理原生来源覆盖确切取件、运输、接收、准备、最终处理及后续终末阶段；V_U=V_source*(U_owner/D_U) 使用独立来源全部已完全处理原始 kg，即 D_U，包括当期 D=0 的历史 U。U=0 不代表部分资源为零：在每个实际收集、接收前、非处理或部分处理阶段，保留专用原始 job_ID、起止、h 及直接细分提供方来源；H_pelt/H_paper 环境向量为 V_H*B_H/D_H，其中 D_H 为独立完整专用来源小时。载体或作业时钟、人员、车辆、能源、计量及误差或缺口覆盖须完整；不采用质量时间插值后备法。之后完成时替换匹配原阶段向量和历史，保留原责任方及 Q。废物来源负责其运输；包裹、包装供应或场所来源须排除相同阶段。无自动回收抵扣或替代收益。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| remote_retail | 原麝鼠皮远程零售及履约 | required | boundary_route；全部实际系统、失败及终末责任 | foreground | 每参考流 |

### 过程：远程零售与到门履约（`remote_retail`）

#### 输入

##### 产品流

###### 由最终零售失败承担原始来源责任的新干燥未鞣制筒剥麝鼠整皮 (`failed_pelt`)

仅处于互斥最终失败状态 F 的原始整皮恢复原产品 W 和原始运入 I；退回总量及可继续销售库存不产生另一张皮。

- 选定流: 由最终零售失败承担原始来源责任的新干燥未鞣制筒剥麝鼠整皮
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_F / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_origins`
- 来源:

###### 原始瓦楞纸板运入箱 (`supplier_carton`)

实际供应方的一只完整原始运入箱，含原包装组件、制造及首次零售接收前运入；之后空箱 kg 属另一项计量。

- 选定流: 原始瓦楞纸板运入箱
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_supplier_carton / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_pack`
- 来源:

###### 瓦楞纸板零售寄送箱 (`dispatch_carton`)

一只新投入的完整零售寄送箱，具有实际物料清单和原始来源；复用保留原始来源历史。

- 选定流: 瓦楞纸板零售寄送箱
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_dispatch_carton / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_pack`
- 来源:

###### 牛皮纸包裹缓冲物 (`paper_fill`)

实际投入包装的牛皮纸，含失败包装和使用前损失；原包装物制造、运入及实物去向仍保留责任。

- 选定流: 牛皮纸包裹缓冲物
- 流属性/单位: 质量 / kg
- 数量规则: M_fill / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_pack`
- 来源:

###### 压敏牛皮纸封箱胶带 (`paper_tape`)

实际纸基压敏胶带完整配方，不视为纯纸；原卷芯与包材来源及后续载体各计一次。

- 选定流: 压敏牛皮纸封箱胶带
- 流属性/单位: 质量 / kg
- 数量规则: M_tape / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_pack`
- 来源:

###### 自粘直接热敏纸寄送标签 (`paper_label`)

实际直接热敏标签完整配方及底纸供应；实测投入包括错印、底纸和损失，按原物料清单明确对应实物去向。

- 选定流: 自粘直接热敏纸寄送标签
- 流属性/单位: 质量 / kg
- 数量规则: M_label / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_pack`
- 来源:

###### 带设施服务的干货仓储与包装工作间占用 (`facility`)

按实测净地面面积和实际经过的占用或预留时间计量的有界完整场所服务，包括非营业时段保障。所含建筑阶段由 boundary_facility 固定，不是未定义的支持集合。

- 选定流: 带设施服务的干货仓储与包装工作间占用
- 流属性/单位: 面积时间 / m2*h
- 数量规则: A_facility / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_facility`
- 来源:

###### 完整储货架 (`rack`)

每个实际实例 a 使用实际各层净支承面积乘小时；完整制造、安装、维护、计量支持和终末来源各计一次，排除另计的运行活动。

- 选定流: 完整储货架
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_rack / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_assets`
- 来源:

###### 完整包装工作台 (`bench`)

每个实际实例 a 使用实际工作台净支承面积乘小时；完整制造、安装、维护、计量支持和终末来源各计一次，排除另计的运行活动。

- 选定流: 完整包装工作台
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_bench / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_assets`
- 来源:

###### 完整称量衡器 (`scale`)

每个实际实例 a 使用实际衡器实物预留小时；完整制造、安装、维护、计量支持和终末来源各计一次，排除另计的运行活动。

- 选定流: 完整称量衡器
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_scale / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_assets`
- 来源:

###### 完整互联网订单工作站 (`computer`)

每个实际实例 a 使用实际工作站实物预留小时；完整制造、安装、维护、计量支持和终末来源各计一次，排除另计的运行活动。

- 选定流: 完整互联网订单工作站
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_computer / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_assets`
- 来源:

###### 完整直接热敏寄送标签打印机 (`printer`)

每个实际实例 a 使用实际打印机实物预留小时；完整制造、安装、维护、计量支持和终末来源各计一次，排除另计的运行活动。

- 选定流: 完整直接热敏寄送标签打印机
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_printer / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_assets`
- 来源:

###### 完整包裹开箱剪刀 (`scissors`)

每个实际实例 a 使用实际剪刀实物预留小时；完整制造、安装、维护、计量支持和终末来源各计一次，排除另计的运行活动。

- 选定流: 完整包裹开箱剪刀
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_scissors / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_assets`
- 来源:

###### 电力，交流电 (`electricity`)

分别列出的工作站、打印机与衡器在使用点消耗的交流电，含待机和失败作业；排除已证实包含在场所或来源内的电量。该身份不指定电压、供电地域或发电组合。

- 选定流: 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位: 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: E_MJ / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_energy`
- 来源:

###### 在线店铺 HTTP 请求处理 (`hosting_requests`)

一个到达托管应用且实际执行的原始 HTTP 请求，含拒绝、错误及未形成订单的浏览；按确切请求配置恢复服务商内含的服务器资源。

- 选定流: 在线店铺 HTTP 请求处理
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_http / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_digital`
- 来源:

###### 实际消耗的非处理在线店铺托管容量 (`hosting_capacity`)

非请求执行状态下实际消耗的已分配端点容量小时，含空闲与中断；与已执行请求阶段及仅预订的未来容量区分。

- 选定流: 实际消耗的非处理在线店铺托管容量
- 流属性/单位: 时间 / h
- 数量规则: H_host / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_digital`
- 来源:

###### 远程零售互联网数据传输 (`network`)

在声明的零售及顾客终端至托管或支付端点网络边界内实际传输的字节，含重试及未下单浏览；排除已证实包含在其他完整来源内的网络阶段。

- 选定流: 远程零售互联网数据传输
- 流属性/单位: 数据量 / GB
- 数量规则: G_network / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_digital`
- 来源:

###### 实际消耗的非传输互联网接入容量 (`network_capacity`)

传输以外实际已配置接入端点小时，含路由或链路待机及中断；与实测传输阶段互斥，具有实际完整原生服务及独立小时分母。

- 选定流: 实际消耗的非传输互联网接入容量
- 流属性/单位: 时间 / h
- 数量规则: H_network / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_digital`
- 来源:

###### 顾客互联网订单会话终端运行 (`customer_terminal`)

实际顾客端用于浏览、下单、支付、取消或退货索赔的设备会话小时，含失败会话；完整来源包含该设备寿命份额、计量、运行用电，以及仅在网络来源排除时的本地路由器。之后家庭手工或鞣制不属该会话。

- 选定流: 顾客互联网订单会话终端运行
- 流属性/单位: 时间 / h
- 数量规则: H_customer / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_digital`
- 来源:

###### 非面对面银行卡支付消息执行 (`payment_attempt`)

一个实际执行的原始授权、捕获、冲正或退款消息，具有各自固定类型配置和来源；失败或拒绝消息仍消耗资源。不得用销售金额或费用作数量。

- 选定流: 非面对面银行卡支付消息执行
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_payment / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_digital`
- 来源:

###### 实际消耗的非处理银行卡支付网关容量 (`payment_capacity`)

消息执行之外实际消耗的商户端点已配置小时，分别恢复原生支持阶段；仅有账户或账单不足以证明数量。

- 选定流: 实际消耗的非处理银行卡支付网关容量
- 流属性/单位: 时间 / h
- 数量规则: H_payment / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_digital`
- 来源:

###### 完整境内追踪包裹指令执行 (`parcel`)

一个从零售发出至到门交付、失败配送或拒收及匹配退回闭合的原始已执行寄送根指令；子运输段不得成倍复制完整根来源。实际来源须覆盖所有运输方式及退回段。

- 选定流: 完整境内追踪包裹指令执行
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_parcel / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_delivery`
- 来源:

###### 实际消耗的包裹执行前容量 (`parcel_wait`)

首次根指令执行前实际消耗的专用准备、取消或等待小时，与完整已执行根服务互斥；仅预订而未消耗的未来容量不计。

- 选定流: 实际消耗的包裹执行前容量
- 流属性/单位: 时间 / h
- 数量规则: H_parcel / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_delivery`
- 来源:

###### 废弃未鞣制麝鼠皮载体的已完成处理 (`pelt_treatment`)

实际匹配且完全处理的唯一原始处理前载体 kg，即 U_pelt；其确切收集、运输、处理和终末阶段登记各计一次。接收 R 不等于完成 U。

- 选定流: 废弃未鞣制麝鼠皮载体的已完成处理
- 流属性/单位: 质量 / kg
- 数量规则: U_pelt / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_waste`
- 来源:

###### 废纸包裹包装载体的已完成处理 (`paper_treatment`)

实际匹配且完全处理的原始处理前载体 kg，即 U_paper，含实际附着的胶黏剂和底纸；实际路线与污染状态决定一个完整适用来源。

- 选定流: 废纸包裹包装载体的已完成处理
- 流属性/单位: 质量 / kg
- 数量规则: U_paper / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_waste`
- 来源:

###### 麝鼠皮载体专用未完成处理作业 (`pelt_partial`)

在尚未归入已完成 U 来源的收集、接收前、等待、中断或部分处理阶段实际消耗的专用原始作业小时；U_pelt 为零时仍保留。

- 选定流: 麝鼠皮载体专用未完成处理作业
- 流属性/单位: 时间 / h
- 数量规则: H_pelt / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_waste`
- 来源:

###### 废纸包裹载体专用未完成处理作业 (`paper_partial`)

废纸载体完全处理前实际消耗的专用原始作业小时；之后完成时替换同一原始阶段，不再重复相加。

- 选定流: 废纸包裹载体专用未完成处理作业
- 流属性/单位: 时间 / h
- 数量规则: H_paper / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_waste`
- 来源:

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 新干燥未鞣制筒剥麝鼠整皮的互联网零售与到门配送 (`retail_service`)

boundary_events 定义的一个最终有效到门交付整皮零售服务，不是一个包裹、订单、付款、千克或皮面积。

- 选定流: 新干燥未鞣制筒剥麝鼠整皮的互联网零售与到门配送
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: fixed_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: method_formula
- 采集协议: `cp_events`
- 来源: `un-cpc623`; `mhf-terms`

##### 废物流

###### 置于弃置载体中的废弃干燥未鞣制麝鼠整皮 (`waste_pelt`)

实际发运总量 kg，即 D_pelt，实际容纳包材计一次，每组件按 boundary_waste 关联唯一已有 original_material_ID/source_ID/portion_ID；不是基本流排放，也不是已完成处理服务。

- 选定流: 置于弃置载体中的废弃干燥未鞣制麝鼠整皮
- 流属性/单位: 质量 / kg
- 数量规则: D_pelt / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_waste`
- 来源:

###### 废纸包裹包装载体 (`waste_paper`)

按实测状态及物料清单记录的完整废箱、纸、胶带、标签及底纸载体实际发运总量 kg，即 D_paper；不再把内含物质作为独立废物输出重复计量。

- 选定流: 废纸包裹包装载体
- 流属性/单位: 质量 / kg
- 数量规则: D_paper / Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_waste`
- 来源:

##### 基本流

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 |
| --- | --- | --- |
| allocation_direct | 所有清单行 | 优先直接实物细分。汇总前冻结一个 owner_ID/pool/version 映射：原商品、原包装份额、请求、根寄送单及最终整皮服务责任方是不同但关联的身份。专用实测活动按证据归原责任方，仍保留完整来源及原生分母。共用预留在每个完整区间使用实测地面区域或工作站及储存位用途映射，含失败、空载、空闲和非营业活动；以同一共同单位划分全部责任方，份额和为一。员工 person_ID/shift_ID 的独立起止时钟把一条真实时间线划分为责任作业及预留待机；不得并发重复人员时间。共用工作站或包装台区间按实际任务或预留时钟在实际同时责任方间分配；实测预留储存地面或货架多边形把在库活动归原整皮或包装池。正来源对应非正或缺失全部责任方分母时不完整。不得按收入分配、推定未知份额或剔除未知责任方后重归一。共用协议视图对同一实物事件只读取同一不可变 ledger_ID/record_ID 一次，独立来源和接收记录仍保留各自溯源。 |
| capital_history | rack; bench; scale; computer; printer; scissors; facility; cp_assets | 每个真实资产 a 仅恢复一次完整 V_a=V_source*B_a/D_source；B_a 为同原生单位的实际一件完整资产数量，D_source 为独立完整原生来源产出。每个资产区间 i 的 duration_i=end_i-start_i，h_i=duration_i/3600；货架或工作台的责任暴露 e_a=sum_i(surveyed_area_ai*h_i*owner_share_ai)，实物设备为 sum_i(h_i*owner_share_ai)。货架面积为每个实际 shelf_level_ID 内求并集并减孔洞后跨层相加；工作台为实测净支承面积。场所内含外壳或固定装修用净地面 m2*h。设备 h 包含实际预留、关机、待机及维护，不只通电时间。每个 e 与独立有证据预期总暴露寿命 L_a 采用完全相同实物、层及面积和相同单位。f_a=e_a/L_a，A_row=sum_a f_a*1，vector_row=sum_a(f_a*V_a)。不同实例不得共用一个代表向量。跨所有时段及责任方累计份额不得超过一；L_a 须覆盖实际累计暴露。退役时以独立实测实际总暴露 E_a 作为最终 L，替换全部原份额及旧 Q 后代。每实例完整来源包含实际制造、安装、修理、零件、计量、运输及终末阶段，排除单独运行。不得同时加完整设备与主要材料或内含零件，不虚构质量或寿命。标准砝码、校准服务、计时和能源须有实际来源、能源状态、原生 D 和责任方；可证明属于 V_a 或场所确切阶段，不视为环境免费。内含来源修正改变该阶段分子并传播 V_a 及每个旧分配；D 仅因独立计量纠正而改变。操作资产为独立取得，不暗中取自销售库存。历史、预期 L 或来源缺失时该资产不完整。 |
| allocation_digital | hosting_requests; hosting_capacity; network; network_capacity; customer_terminal; payment_attempt; payment_capacity; cp_digital | 按来源日志把实际执行请求或支付消息关联原 request_ID 及责任方；未成功、浏览或行政请求若无销售，归其实际预留零售批次或池。共用已执行请求或消息的责任份额固定为独立实测该请求各子作业实际服务器 CPU 核秒在全部责任方中的比例，含错误；正来源而 CPU 为零时不完整。请求计数为实际计数乘责任份额之和；原生恢复来源向量只使用同一责任份额一次，不再除全部请求。共用非处理容量按同一空闲区间内全部受益方实际不可变已配置端点预留秒分配；不得混合执行及空闲资源分子。实际双向唯一传输字节含重传，归原 request_ID 或责任方；同一传输在两端观察时仅在一个声明边界计一次。GB=bytes/1000000000。共用无标签必要流量按其传输区间全部责任方实际已配置端点预留秒分配；未知部分保留为不完整。即使请求已准确归属，仍须有原生 D 和全部责任方阶段守恒。 |
| allocation_transport | parcel; parcel_wait; cp_delivery | 固定容积约束方法：封箱前实测每责任方整皮及包装份额实际占用长方包络容积 m3、唯一 parcel_ID 和共用箱容积；共用箱来源按实际内含责任方占用容积比例分配一次，空预留位置归实际预留责任方。每个载货运输段记录包裹外包络容积及实际装卸或时间变化；全部受益方容积求和，含失败包裹和预留空位。整段载货来源按各包裹容积除该段同一全部占用或预留容积分配。实际空车调位 km 和怠速 h 保留不同原生单位及来源向量，按各受益方已分配容积乘原计划运输段时长的比例归不可变原行程用途清单；实际时钟纠正替换原记录，不用价格。该固定可测容积容量假设须有实际车辆布局及载荷证据；若实际运输段受质量或重量限制，则不属本候选路线，不得无声换分配驱动。载货来源内部可用实测载荷吨公里，空车来源用 km，怠速来源用 h；各自按独立同单位原生 B/D 恢复，不混成 Item(s)。它们在每个原始根记录层级，以每唯一已恢复阶段乘实际根份额后求和构造 V_root；之后不按全部根计数归一，也不在已构造完整根外增加子交换。之后根包裹向内部责任方按独立实测包装份额容积比例分配一次，不在每层再次使用同一份额。布局、全部受益方分母、时钟或原用途缺失时不完整。执行前专用小时保留实际预留原责任方及自身直接细分来源。 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_events | remote_retail | retail_service | foreground_records | ledger_ID; record_ID; original_pelt_ID; lot_ID; species_evidence; state_BOM; customer_purpose; order_ID; accepted_event_ID; reserve_time; cancel_time; dispatch_time; original_receipt_time; refusal_time; return_authorization; physical_return_time; financial_event_type; final_valid; claim_status; owner_ID; pool; version | 零售履约负责人在每个原始保管、订单、状态、支付、到门或退回事件发生时采集，保存原签收或发票及实际合同；将承运证据与独立顾客验收及实物接收对账。分别记录执行前后取消、无移动纠正、部分调价、完整解约及实物退回。仅在实际适用窗口和未决或迟到事件审查后按 boundary_events 冻结 final_valid。 Q 为同原责任方、池及版本下唯一 final_valid accepted_event_ID 之和；每参考流。 | Item(s); 时间戳 | 每实际事件、每完整原始时钟及期间边界 | 完整来源期间及全部历史责任，含非营业、失败及后期更正 | 实际零售商、服务商、承运方、顾客及接收方关联原范围 | 每参考流 | 订单及购物车审计导出、实际银行卡支付消息、原始交付签收和发票、退货索赔；不得按收入自行声明 Q。 |
| cp_origins | remote_retail | failed_pelt | foreground_records | ledger_ID; record_ID; original_pelt_ID; origin_source_ID; supplier_release_gate; origin_state; original_kg; origin_scale_ID; S_F_T_O; original_owner; pool; version; fate_record_ID; source_ID; source_version; V_W; B_W; D_W; V_I_source; B_Iroot; D_I_source; inbound_root_ID; I_source_membership; original_loading_gate; loading_instrument_ID; loading_calibration; m_load_pelt; m_load_component; M_load_all; all_cargo_component_ID; component_owner_ID; stages | 保管人在首次接收时冻结每张整皮供应方放行原始状态、可追溯校准称量原始 kg 或计数、实际物种状态批次溯源及来源阶段，含下单前丢失的皮。共用保管或状态事件读取 cp_events 同一 ledger_ID/record_ID，不新复制事件。独立取得供应方原生输出 D 及完整 W/I 原始来源；保留实际国际或接收前运输方式，不套用境内包裹规则。取得独立原供应方装载 关口 完整根各组件质量、全部货物成员及校准称量记录，实施 boundary_origins 固定质量运入规则；使用实际 original_pelt_ID/carton_ID/portion_ID/owner_ID 关联，并区分整皮和箱来源份额。接收或 origin_kg 不替代装载实测。每次变化及期末核对互斥原始状态。 N_F 为唯一 F 整皮数；vector_F 为唯一 F 按 source_restore 恢复的 W+I 之和；每参考流。库存残差不决定 F。 | Item(s); kg; 实际原生 B/D 单位 | 每实际事件、每完整原始时钟及期间边界 | 完整来源期间及全部历史责任，含非营业、失败及后期更正 | 实际零售商、服务商、承运方、顾客及接收方关联原范围 | 每参考流 | 实际原状态称量及溯源、原生供应方 D 成员及阶段重叠检查、状态及保管闭合。 |
| cp_pack | remote_retail | supplier_carton; dispatch_carton; paper_fill; paper_tape; paper_label | foreground_records | ledger_ID; record_ID; original_material_ID; carton_ID; portion_ID; source_ID; source_version; gate_state; original_BOM; original_count; linked_loading_root_record_ID; inbound_component_source_share; original_kg_m0; first_use_or_loss_G; actual_current_kg; owner_ID; pool; version; received; transferred; lost; held; V_source; B_source; D_source; source_stages | 包装负责人每次首次接收时统计完整箱，并用校准衡器冻结每完整卷或件的独立同 关口 原始物料 kg；识别实际标签底纸、胶、卷芯及包材，不假定聚合物或纯纸。整件首次使用或使用前损失时读取该冻结原数量 G；在消耗前标记经验证原始部分。封箱前计量发顾客包装实际占用尺寸。记录失败、复用、转移、原来源责任及独立观察当前留存；当前湿质量仅用于保管 QA。同一事件视图使用原 ledger_ID/record_ID。供应方与接收计量保持独立。 N_supplier_carton 和 N_dispatch_carton 为实际新供应且归属责任方完整计数；supplier_carton 运入组件份额读取 cp_origins 同一不可变装载 关口 根或组件 record_ID，并证明其制造与运入阶段拆分，不再增加另一个完整根。M_fill/M_tape/M_label 为归属责任方唯一原 关口 G 之和，含首次使用或使用前损失；来源向量采用 source_restore。每参考流。 | Item(s); kg; 实际原生 B/D 单位 | 每实际事件、每完整原始时钟及期间边界 | 完整来源期间及全部历史责任，含非营业、失败及后期更正 | 实际零售商、服务商、承运方、顾客及接收方关联原范围 | 每参考流 | 校准原 关口 计数、称量及物料证据；全部原始供应等于互斥已用、损失、留存或转出原份额；关联终末载体而不推断排放。 |
| cp_facility | remote_retail | facility | foreground_records | ledger_ID; record_ID; facility_ID; source_ID; source_version; contract_stages; floor_zone_ID; polygon; zone_type; interval_ID; net_area_m2; common_net_m2_i; r_owner_i; R_all_i; reservation_owner_ID; start_i; end_i; person_ID; shift_ID; access_ID; utility_meter_ID; calibration_ID; V_facility; B_facility; D_facility; owner_ID; pool; version | 场所负责人实测净地面多边形并减孔洞，记录实际完整来源时段及不可变预留或使用地面时间映射、全部租用方用途及非营业小时。取得 boundary_facility 指定实际完整带设施场所阶段和组件清单，含公用工程、暖通空调、卫生使用者关联及计量资源。共用保障时钟和记录与员工、资产或能源视图使用同一原 ledger_ID/record_ID，不因增加视图新增消耗。独立核查服务原生 D 的完整面积和时间成员及运行或空闲资源。 把实测净地面分为互斥专用或预留区域及公共区域，实际 polygon/interval_ID 只计一次。每区间 i 对每受益方采集 r_owner_i=实际同时预留的专用净工作或储存地面 m2，含失败、空闲或空预留池及独立访客；R_all_i 为全部实际 r_owner_i 之和。公共区域 owner_share_i=r_owner_i/R_all_i；实际专用区域归有证据预留责任方。A_facility=sum_i((r_owner_i+common_net_m2_i*r_owner_i/R_all_i)*(end_i-start_i)/3600)。D_facility 独立等于完整来源互斥全净地面 m2*h，全部责任方及区间闭合。完整向量=V_facility*A_facility/D_facility；每参考流。不使用任意原始份额；正公共保障遇 R_all_i<=0 或缺责任预留时不完整，不转给方便用户。 | m2; s; h; m2*h; 原生来源单位 | 每实际事件、每完整原始时钟及期间边界 | 完整来源期间及全部历史责任，含非营业、失败及后期更正 | 实际零售商、服务商、承运方、顾客及接收方关联原范围 | 每参考流 | 实际有范围合同及完整原生服务来源、测量校准及全责任方完整时钟闭合；未证来源阶段保持不完整。 |
| cp_assets | remote_retail | rack; bench; scale; computer; printer; scissors | foreground_records | ledger_ID; record_ID; asset_ID; row_id; BOM; source_ID; source_version; V_source; B_a; D_source; source_stages; shelf_level_ID; net_area_m2; start_i; end_i; owner_share_i; L_a; expectedL_evidence; cumulative_e; retirement_E_a; metrology_source_ID; energy_state; owner_ID; pool; version | 资产或计量负责人在进入时登记每个实际独立完整实例及原始物料或来源，测量货架层和台面，记录完整预留、运行、关机、待机、修理及退役时钟和全部责任份额。保留相同实物特定暴露单位下独立有证据 expectedL 及所有历史暴露；校准、标准砝码和计时来源须有实际能源状态及原生分母。逐实例应用 capital_history；替换改变原来源和历史，不使用一个代表设备。 A_rack/A_bench/A_scale/A_computer/A_printer/A_scissors 各为本行 f_a 之和；向量为本行 f_a*V_a 之和，来源 V_a 恢复一次；每参考流。 | Item(s); m2; s; h; m2*h; 实际原生来源单位 | 每实际事件、每完整原始时钟及期间边界 | 完整来源期间及全部历史责任，含非营业、失败及后期更正 | 实际零售商、服务商、承运方、顾客及接收方关联原范围 | 每参考流 | 资产及物料原生阶段归属、实测面积和时钟闭合、校准及标准来源与不确定性、绑定全部旧责任方的预期或实际寿命历史。 |
| cp_energy | remote_retail | electricity | foreground_records | ledger_ID; record_ID; meter_ID; segment_ID; segment_start_kWh; segment_end_kWh; signed_correction_kWh; reset_observed_end; replacement_observed_start; included_submeter_ID; owner_share; source_stage; provider_mix; owner_ID; pool; version | 能源负责人在同仪器无复位区间起止、复位或更换及期间边界读取校准使用点设备回路表，保留观测端点及真实值减示值的带符号修正。父表仅扣已证内含子表一次；独立互斥表不相减。实际时间戳及任务或预留份额使用资产或员工同一原 ledger_ID/record_ID。证明与场所、计量及提供方来源的重叠排除；采集未知缺口、不确定性及供给组合，不作零。 E_MJ=3.6*责任归属的((segment_end_kWh-segment_start_kWh)+signed_correction_kWh)之和；每参考流。不跨表相减或二次修正复位。 | kWh; MJ; s | 每实际事件、每完整原始时钟及期间边界 | 完整来源期间及全部历史责任，含非营业、失败及后期更正 | 实际零售商、服务商、承运方、顾客及接收方关联原范围 | 每参考流 | 表序号及校准或复位端点、实际完整时段、全部责任方及确切来源排除。 |
| cp_digital | remote_retail | hosting_requests; hosting_capacity; network; network_capacity; customer_terminal; payment_attempt; payment_capacity | foreground_records | ledger_ID; record_ID; request_ID; attempt_ID; message_type; config_ID; executed; CPU_core_seconds_owner; endpoint_ID; port_boundary; transfer_ID; bytes_ingress; bytes_egress; retry_ID; start_i; end_i; reservation_seconds_owner; session_ID; device_ID; device_session_start; device_session_end; device_energy; D_network; D_customer; device_source_ID; nonprocessing_stage; source_ID; source_version; V_source; B_source; D_source; source_membership; owner_ID; pool; version | 系统或支付管理员在各事件及完整来源期间容量时钟导出完整不可变购物车、应用、网络及银行卡支付审计，含失败、未下单、行政及支持尝试，及实际关联顾客设备会话时钟、能源及来源证据。保留实际消息类型配置及执行或非处理阶段划分。计量 CPU 子作业及预留端点责任时钟用于 allocation_digital；对镜像传输观察去重，不删除实际重试。取得独立实测提供方完整原生请求、计数、GB 或 h 分母及同范围完整环境分子，包含端口、设备、能源、校准、运行或空闲及终末阶段。不使用费用、名义账户规格或猜测 API 数。 N_http/N_payment 为实际原始已执行计数经分配；H_host/H_payment/H_network 为实际分配非处理 h；H_customer 为独立实测实际分配设备会话 h；G_network 为实际分配字节/1000000000；各向量=V_source*B_source/D_source，使用一次责任份额。每参考流。 | Item(s); core*s; byte; GB; s; h; 原生 B/D 单位 | 每实际事件、每完整原始时钟及期间边界 | 完整来源期间及全部历史责任，含非营业、失败及后期更正 | 实际零售商、服务商、承运方、顾客及接收方关联原范围 | 每参考流 | 完整日志及钟表和来源成员、来源阶段互斥、全部责任方核或端点闭合、失败或空闲及成功的原生来源证据。 |
| cp_delivery | remote_retail | parcel; parcel_wait | foreground_records | ledger_ID; record_ID; root_ID; parcel_ID; pelt_owner_ID; label_contract; source_ID; source_version; V_stage_source; B_stage; D_stage; stage_ID; stage_unit; stage_source_membership; leg_ID; actual_modes; pickup_drop_times; parcel_outer_m3; portion_m3; reserved_empty_m3; loaded_tkm; empty_km; idle_h; trip_purpose; job_ID; start_i; end_i; B_H; D_H; V_H; owner_ID; pool; version | 履约负责人在每事件记录原始境内追踪包裹邮签及合同、实际到门证据、拒收及退回。封箱前测量责任份额，取得承运方实际全受益方运输段载荷、布局、时钟、整阶段 B_stage 及独立原生 D_stage 及环境 V_stage_source，用于唯一 constructed_per_root 的 allocation_transport 方法，含空车、怠速及实际方式。完整原根只读一次；子运输段保留独立溯源，仅构造或验证根。执行前专用实际准备、等待或取消作业保留独立实测完整时钟及提供方原生小时分子分母。共用保管或到门事件读取 cp_events 原 ledger_ID/record_ID。 N_parcel 为唯一已执行根乘包装责任份额之和；向量为唯一 constructed_per_root V_root 乘同包装份额之和。V_root 为按 allocation_transport 的唯一已恢复 V_stage 乘实际根阶段份额之和；原生阶段 B_stage/D_stage 已用一次，不再应用根计数 D。H_parcel 为专用已消耗小时乘实际原责任份额之和；向量=V_H*B_H/D_H。每参考流。 | Item(s); m3; s; h; t*km; km; 原生 B/D 单位 | 每实际事件、每完整原始时钟及期间边界 | 完整来源期间及全部历史责任，含非营业、失败及后期更正 | 实际零售商、服务商、承运方、顾客及接收方关联原范围 | 每参考流 | 实际寄送合同、邮签、到门及退回证据、全根及全阶段对账、实测几何及原生来源 D，不用运费或品牌因子。 |
| cp_waste | remote_retail | waste_pelt; waste_paper; pelt_treatment; paper_treatment; pelt_partial; paper_partial | foreground_records | ledger_ID; record_ID; carrier_ID; portion_ID; wrapper_component_ID; original_material_ID; component_source_ID; component_original_portion_ID; component_actual_kg; component_state; carrier_transition_ID; original_owner_ID; state_BOM; source_ID; source_version; stage_ID; open_kg; generated_kg; J_kg; state_change_kg; D_kg; missing_kg; observed_close_kg; R_kg; original_pretreatment_kg; fully_completed; U_owner; D_U; V_source; job_ID; start_i; end_i; B_H; D_H; V_H; pool; version | 废物保管人在每次保管事件用校准衡器独立称量同状态期初或期末留存、每个产生或发运或退回载体及确切责任份额，保留实际原标识、物料清单、污染、接收方及零售商或顾客或接收方处当前状态证据。接收方独立记录 R，并逐唯一原始处理前份额提供实际完整阶段 U 证据；保留独立来源记录并关联 carrier_ID，不用发运单替代。在每专用部分作业采集实际完整时钟、人员或车辆或能源或计量来源及缺口和不确定性、直接细分及原阶段责任。独立于目标 D/R/U，采集来源全部完成份额 D_U 及全部实际专用来源小时 D_H。实物退回质量另测，可不同于原始质量。 D_pelt/D_paper 为实际责任发运总量 kg；U_pelt/U_paper 为唯一完全处理原始 kg；H_pelt/H_paper 为实际专用未完成阶段责任 h；完整向量=V_source*U_owner/D_U；部分向量=V_H*B_H/D_H；每参考流。留存闭合采用 waste_closure，不以库存残差作处理或排放。 | kg; s; h; 实际原生 B/D 单位 | 每实际事件、每完整原始时钟及期间边界 | 完整来源期间及全部历史责任，含非营业、失败及后期更正 | 实际零售商、服务商、承运方、顾客及接收方关联原范围 | 每参考流 | 独立校准移动、接收及完成记录，全责任方实际份额及原阶段闭合，包含 U=0 的完整或部分执行实际来源、能源、校准及误差证据。 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_once | 所有清单行 | 每个非参考行先使用其数量规则所命名独立采集或推导的责任原始分子，之后仅除同责任方独立采集 Q 一次。原始分子不是每 Q 数量。参考 retail_service 固定 1 Item(s)，为 method_formula；不得将中间投入或失败数量设为一。即使迟到修订，Q 及全部分子仍须同原池和版本。 | Q; cp_events; cp_origins; cp_pack; cp_facility; cp_assets; cp_energy; cp_digital; cp_delivery; cp_waste | normalized_row_amount |  |
| source_restore | 所有清单行 | V_restored=V_source*B_source/D_source；V_source 为其声明来源时段、配置及阶段集合的一个完整实际环境分子；独立原生 D_source 为实际全部产出数量，绝非目标 B 或 Q。B_source 为相同原生单位、状态和 关口 下独立匹配实际数量。在完整来源恢复后，每个实际不同共用责任层仅应用一次；保留各因子及完整成员并闭合全部责任方。若确切协议使用 A_facility 或 U_owner 等已归属责任方 B，该份额已在 B 内，严禁再次乘同份额；仍保留实际原始数量、独立原生 D、全责任方闭合及确切已分配数量证据。若来源已为每一原生单位，仅有实际单位来源证据才保留原分母=1，不臆造归一器。实物行分子与环境向量分别恢复；逐实例向量求和及根来源去重仍强制。正来源的分母、来源能源、计量或物料缺失时不完整，不作零。 | V_source; B_source; D_source | V_restored |  |
| waste_closure | waste_pelt; waste_paper; cp_waste | predicted_close=open_kg+generated_kg+J_kg+state_change_kg-D_kg-missing_kg；residual=observed_close_kg-predicted_close。state_change_kg 是相同留存匹配份额及状态的独立实测带符号变化，不是平账残差或推测化学或水排放。正残差表示实际留存比预测多，负值表示少。调查并保留未决残差，不产生转移、气或水排放、推定 U、报废或 W/I。原始来源守恒为独立唯一原件或份额账，不是此当前湿库存式。 | open_kg; generated_kg; J_kg; state_change_kg; D_kg; missing_kg; observed_close_kg; cp_waste | predicted_close; residual |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_measurement | 所有清单行 | 每个原始字段保留实际单位、状态、关口、仪器序号、适用可溯源校准及带符号修正、实际采样或事件频率、时空覆盖、原始证据、不确定性、缺口、采集责任人及原 ledger_ID/record_ID。不虚构容差、固定水分或密度、名义 kg 或面积。整皮按唯一完整皮 ID 计数，不按寄送质量计数。背景记录或采样频次不能证明未观察时段连续保存或验收合规；采用实际有出处的产品、合同或法规要求及独立检查，不以平均值、宽限或补缺批准。若路线需要此处未列数量转换或物种释放，在明确验证计量及原子身份前不完整，不以通用基本流输出代替。 | 各适用采集协议的实际原始证据及完整来源阶段登记 |
| quality_identity | 所有清单行 | 未绑定行在形成完成且绑定数据集前须有确切实际产品、服务或废物状态、方向类型、原生属性单位、供应或接收阶段及经验证天工直读身份。计数或质量支持 UUID 仅标识计量约定。交流电身份为 Product、使用点 1 MJ、供应方或电压或组合未指定，无基本流接收介质；实际供电属性另采。不得选相似流替代或虚构 UUID。科学适用性、真实场所或来源资格、现场活动及绑定为不同完成门槛。 | 各适用采集协议的实际原始证据及完整来源阶段登记 |
| quality_complete_source | 所有清单行 | 原始 W/I、供应或零售包装、场所、每资产、设备电力、托管执行或空闲、网络执行或空闲、顾客订购终端、支付执行或空闲、包裹执行或执行前及弃置完整或部分来源之间，保留互斥 stage_ID/component_ID 登记。只有实际原生计量、分子、独立 D、端口、全责任方成员及非执行或部分资源满足上述固定规则时，真正完整服务才可保留内含设备、材料、能源及废物而不机械拆分。范围不符、缺提供方、缺数据或未决载体去向均保持不完整。不得由空记录或未来采购推断零。原来源、验收、去向、校准或寿命证据改变时，重算全部旧责任方、来源、版本及 Q 后代。 | 各适用采集协议的实际原始证据及完整来源阶段登记 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 |
| --- | --- | --- |
| validate_scope | retail_service | 按 boundary_route 检查实际渠道、新货、未鞣制干燥麝鼠整皮状态、顾客用途、物种配置及起止 关口；验收服务行须与参考完全匹配。全部限定信息均必需。CPC 标题、页面 ea、原子或本地化标记或有限解析通过均不证明科学适用性或实际路线资格。 |
| validate_reconcile | 所有清单行 | 独立对账 Q 或事件、互斥 S/F/T/O 原件、原箱或卷来源份额、实际全责任方或原生 D、资产 Σf/ΣfV 历史、同仪器能源区间、执行或空闲数字阶段、每根来源唯一副本，以及实物 D/J/R/U 和部分时钟。不以 Q 推失败商品，不二次按全部请求归一，不以库存残差作释放或处理，不以仅接收证明完成。保留全部失败、空闲或准备、未决索赔及 Q=0 池。 |
| validate_disclosure | 所有清单行 | 缺少强制实际数量、原生分母、来源阶段守恒、身份状态单位、现场证据或去向或计量覆盖时，拒绝完成数据集。分别披露未知及科学、现场、绑定审查；不虚构因子、范围、法规或质量限值、UUID 或默认供应方。英中文卡、限定信息、关口、义务、公式、协议及支持解析规则须一致；全部强制方法须位于从 Markdown 正常生成的受支持 structured 字段。 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅用于同边界、状态、渠道及责任方法的增量服务比较，包含全部失败和额外包装去向 |
| excluded_use | 成品革或湿冻盐腌替代路线、批发、自提、商品全生命周期、连续合规证明或未经审查流程绑定 |
| required_metadata | 全部限定信息、实际场址提供方接收方、源时段及原生 B/D、责任及阶段登记、全部原始 ID 和版本 |
| required_quality_disclosure | Q 及未决或 Q=0 池、缺口及不确定性、实际完整或部分来源、未绑定身份及科学或现场审查状态 |
| update_trigger | 实际产品渠道或合同、验收退货、来源、计量、寿命、载体或去向变化；替换全部旧责任历史 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc623 | official_guidance | United Nations, CPC 3.0 group 623 说明, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/623 | 仅支持新货、远程订购及顾客到门范围，不是场址或交易记录。 |
| un-cpc62315 | official_guidance | United Nations, CPC 3.0 subclass 62315 and class 0295, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62315 ; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/0295 | 限制为生皮或未鞣毛皮，含原毛皮 02955；不扩展至成品革。 |
| mhf-muskrat | handbook | Moscow Hide and Fur, Raw Fur MUSKRAT lot 3705-0232 及原毛皮目录, https://www.hideandfur.com/inventory/37050232.html ; https://www.hideandfur.com/inventory/3705.html | 仅支持代表性新未鞣制干燥筒剥毛朝外深色冬毛麝鼠批次定性规格，不支持 kg、面积、因子或现场库存证明。 |
| mhf-terms | handbook | Moscow Hide and Fur, Placing an Order / Terms and Conditions, https://www.hideandfur.com/Terms.html | 支持互联网购物车、接受的卡品牌、广告 USPS Priority 选项及原始签收退货 关口；不证明实际运输方式或生命周期清单。 |
