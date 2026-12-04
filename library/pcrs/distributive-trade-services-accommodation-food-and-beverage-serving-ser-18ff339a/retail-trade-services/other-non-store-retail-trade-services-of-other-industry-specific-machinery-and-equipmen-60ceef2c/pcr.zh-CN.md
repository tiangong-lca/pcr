---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-other-industry-specific-machinery-and-equipmen-60ceef2c
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 完整工业用同步送料平缝工作站的展会零售

## 1. 范围与适用性

本 PCR 覆盖可跨品牌复用的类别：用于厚层纺织品或皮革加工的全新完整平板式工业用同步送料平缝工作站，包括单针或双针、标准臂或长臂配置。交付配置包括金属机头、电动伺服驱动及控制装置、工作台、承重机架、已安装的线迹/机针/梭芯/供油组件，以及明确随附的附件。须记录实际铁/钢、轻金属、聚合物、木材/复合材料、电气和润滑剂组分及出厂包装，不得用假设的普通钢制机器替代。品牌、针距、产能、功率或某一试样的尺寸不决定准入。完整工作站采用共同的序列号/配置保管台账以及交付前装配和试缝验收门槛；单独机头、散件、家用缝纫机、书籍装订缝纫机、包缝/链式线迹机器、刺绣系统、二手/翻新机器及制造服务不在本类别内。单/双针及机臂差异须保留为报告分层；一个计数单位不代表缝纫产能、未来寿命或产量相等。

准入的原始销售是临时展会/摊位中由人员面对面完成、向最终买方供其自用的零售交易，包括专业手工艺使用者；须记录买方实际角色和非转售用途。经销商/转售商采购不准入。最初具有约束力的要约/订单及接受须在展会现场面对面发生；仅参观展会后电话/网络下单、远程付订金/预订后在展会取货、固定商店销售和批发均排除。面对面原始订单之后由承运人配送可准入，并须计量。历史供应商要约及实际工作室用户购买案例证明该渠道存在，不证明任何未来卖方已发生该渠道；相同来源还描述了被排除的远程要约。案例来源包括双针机器，因此类别是工业平缝工作站，而非某一型号。制造商案例中的数值、价格、保修、仅机头质量和额定功率均不得作为 PCR 活动默认值。

数据集将销售服务的责任从原始机器制造归属至最终合格留存交付，并闭合卖方负责的索赔、实物退回及废物处理。客户后续生产使用、独立出行及使用后最终处置位于该服务边界外，完整机器生命周期研究须另行加入。这些排除是边界披露，不是实测零值或避免产品信用。


“行走压脚”仅为宽泛描述；本PCR准入须实际下送料牙、机针送料和交替压脚同步的综合送料机构及面底线交锁平缝机构。以上普通范围的全部强制条件同时由scope_gate、scope_complete_materials、scope_original_sale支持规则逐项约束。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-other-industry-specific-machinery-and-equipmen-60ceef2c |
| classification_refs | CPC3.0:62488；已接受narrower映射；映射接受不等于方法、翻译或发布批准 |
| covered_products | 全新完整平板式工业同步综合送料平缝工作站；单/双针，标准/长臂；面对面原始展会零售至最终自用买方 |
| excluded_products | 家用/书籍装订/包缝/链式/刺绣机器；单独机头/散件；二手/翻新；远程原始订单、商店、转售/批发；后续生产使用 |
| representative_product | 含伺服电机、控制器、台板和机架的工业同步综合送料平缝工作站；型号和配置仅作分层 |
| production_route | 完整机器制造及出厂装配/试缝 → 保管/货运/仓储 → 临时展位面对面最终用户原始销售/演示 → 实物配送/留存验收 → 索赔/退回/废物最终处理闭合 |
| market_state | 全新、完整、装配可试缝；实际金属/聚合物/台板/电气/油及随附组件；非品牌限定 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 面对面展会零售及实物交付一个已验收完整工业平缝工作站 |
| How much | 1 Item(s) |
| How well | 一个最终自用原始履约 e 与一个留存合格完整配置 p 唯一匹配；有装配/试缝及合同验收证据 |
| How long or cycle | 一个原始销售及声明退货/索赔闭合周期；不代表机器使用寿命 |
| reference_flow_link | sale_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一个合格工业同步综合送料平缝工作站的展会零售交付 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | e/p及最终自用角色；原始面对面订单地点/时间/渠道；制造商/配置/单双针/机臂/机构；完整 BOM/实际材料及随附组件；供应门槛/包装/试缝；队列期间/地域；G/R与O/P/C/T/W/L/K/J；退货/索赔窗；源版本/资源归属及不完整性；实际下送料牙/机针送料/交替压脚同步机构及面底线交锁；完整组分/材料/状态和随附附件/包装；共同装配/试缝门槛；无产能/寿命等同；远程订金/预订排除 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | 参考产品 | 物品数量 | Item(s) | 参考为一个 sale_service 履约，所有清单均为每参考流。Q 是最终合格履约数，不是 kg、工时、演示、总 G 或退款数量；仅对正 Q 归一化一次。 |
| native_units | 所有清单行 | 本征活动属性 | 各行原始单位 | 保留 kg、kWh、tkm、m2*h、人时 h 和分类事件 Item(s)。kg/1000 转吨仅一次；实测路长，不用默认距离/铭牌功率；物理密度/含水/组成换算仅有实际记录时采用。已归属资源向量不是本征活动。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 每个实际完整配置的原始材料/组件制造及出厂装配/试缝/包装；继承保管资源保留 |
| starting_condition_role | 归属前景销售服务的上游完整制造门槛 |
| product_classification_scope | 货物44621，62488中446组的严格子集；原始面对面临时展位最终用户零售 |
| recursive_input_rule | 上游相同销售服务仅以已验证源版本和明确非重叠门槛的继承 H 计入；不得递归展开同一 p/e 或重新创建原始制造 |
| upstream_dataset_requirement | 实际完整配置/供应门槛与组件覆盖；缺失保持不完整；不得使用头重、价格或品牌平均替代 |
| disclosure | 源/场址/期间/实际材料/全部受益者/生命周期及不完整性；后续客户生产使用与使用后处理在边界外 |

| rule_id | 适用对象 | 规则 |
| --- | --- | --- |
| scope_gate | 全部前景过程 | 仅准入全新完整平板式工业同步综合送料平缝工作站。此处同步综合送料指实际同步的下送料牙运动、机针刺入工件时的机针送料，以及交替运动的送料压脚/压料脚；平缝指面线与梭芯底线交锁。仅宽泛的“行走压脚”宣传名称不能证明机针送料或本类别。须依据实际配置的机构、手册/检查证据核实货物44621，排除家用及书籍装订机器，确认属于 CPC3.0 62488 纳入的446组。单/双针及标准/长臂保持独立声明分层，绝不是品牌/型号准入。NC6 仅支持完整装配供货配置，不自动证明同步综合送料准入；JUKI 工业机构证据仍是类别案例，不是通用配置证书。 |
| scope_complete_materials | 全部前景过程 | 在准入及每次实物交接识别完整原始序列号/配置：金属机头、电动伺服驱动/控制、工作台、承重机架、安装的机针/梭芯/线迹/供油组件、实际注油、随附附件及出厂包装。记录实际铁/钢、轻金属、聚合物、木材/复合材料及电气组分/BOM质量、状态与源覆盖；不得假设普通钢制机器或悄然省略未知组件。要求共同的装配、可试缝配置特定试缝及合同验收门槛，保留失败/重复作业。单独机头、散件、家用/书籍装订/包缝/链式/刺绣系统、二手/翻新机器及纯制造服务均排除。针距、功率、试样尺寸、产能、宣传用途及品牌均不决定准入。披露单/双针、机臂及材料差异；一个计数单位不建立缝纫产量、产能或未来寿命等同。 |
| scope_original_sale | 全部前景过程 | 要求原始具有约束力的要约/订单及其接受在有人临时展会/摊位面对面发生，并有买方最终自用/非转售角色及实际订单地点/时间/渠道证据。经销/转售/批发及固定商店交易排除。仅展会出现或现场取货不足：远程原始网络/电话订单、订金和预订即使到展会实物取货仍排除。原始面对面订单之后的实物承运配送纳入。历史供应商要约及报道的工作室用户购买仅证明渠道/类别存在，不证明已检查私人发票、通用零售角色或未来发生。客户后续生产使用、独立出行及使用后处置仍明确在此销售服务边界外，不得作为零值/避免产品信用。制造商仅机头质量、额定功率、价格、保修及案例计量均不得成为活动默认值。 |
| start_end | 全部前景过程 | 起点为每个实际完整交付配置的原始制造，须有供应商出厂 BOM、公用工程、生产废品和原始包装。纳入上游材料/组件、交付前装配与试缝、全部保管/运输/仓储、展会建设与运营、销售/演示、支付、后续配送、卖方负责的配送失败/退回/返工及废物最终处理。每项履约仅在声明的合同退货/索赔期及责任闭合后结束，不得以退款或中间保管收据作为结束。客户未来使用和使用后处理仍为单独披露的排除项。 |
| configuration_ownership | 全部前景过程 | 仅当完整工作站工厂源有确切完整配置/门槛及实际机头/电机/控制/台板/机架/油/附件/包装覆盖时方可采用；已含组件不得再次添加。供应商 F_p 为每个原始完整工作站的资源向量：兼容实际按件源采用 F_p=f_item_c；当且仅当源按相同完整配置净质量 kg 且包含相同包装资源时，采用 F_p=M_net_p*f_kg_c。用经校准秤称量实际完整配置并排除运输包装，或采用可追溯的等效完整配置称重；仅机头/标称质量无效。即使源分母排除包装质量，包装资源仍保留在分子。F_p 内不得再除零售 Q 或机器质量。源本征阶段投入/中间品/产出/库存/返工/失败资源须独立于零售销售保留。工厂资源按实际因果作业直接细分；仅有证据的不可分材料吞吐池可按全部因果共产品/配置的同门槛合格完整产出质量分配。其他机制须实际计量细分，不得采用该质量替代。 |
| factory_campaign | 全部前景过程 | 在最早纳入的制造投入或生产承诺/结果之前，供应商须签署 campaign_id、起止和固定闭合触发、准入配置/门槛、全部受益产出、有因果联系的重试/返工规则及零合格产出责任。不得在良率或零售结果出现后选择这些范围/分母承诺。各阶段分别以各自本征单位/属性/状态及抽样基准计量原始材料/组件投入、中间品接收/发出、合格产出、废品、损失、期初/期末库存、内部返工及状态变化。兼容阶段良率 Y_r=Q_stage,r/I_reference,r 仅在声明相同数量基准时披露；不得由最终零售 Q 推断全部阶段。每个零/失败阶段资源绝对量保留于其预登记因果活动。仅当该活动全部同门槛合格产出分母为正时形成源因子；分母无正值则保留绝对资源及未解决因子，不得丢弃批次或转嫁至后续无关生产。 全部合格生产先含成品期末库存，再处理发运子集。来源阶段按互斥原状态／关口／版本 ID 核资源向量 V_dispatch=V_open+V_current-V_close-V_WIP-V_other_transfer，独立实测发运 D_dispatch 及同产出源基准。发运源仅匹配实际发运向量除正 D_dispatch，不以活动全部资源除较小发运量。保留逐原件 F_p 和既有全部合格活动责任；共享 kg 驱动须实际来源负载／材料通量因果支持。零产出接收关联在最早承诺／结果前固定。 |
| service_contracts | 全部前景过程 | 每个有边界的服务清单行均为一项确切功能服务，须有供应者、合同/版本、实物起止门槛、本征单位及组件归属矩阵。其资源数据集须覆盖全部归属作业、实际失败/空闲/准备活动，以及面向全部受益者的物理分母、源资源、资本和最终处理。金额、账单费、网站出现及匿名服务平均值均不属于这种数据集。完整合同不可得时须标记不完整并取得缺失组件数据；不得悄然以未指定的流选择指令替代整项服务或假设零。 |
| transport_contract | 全部前景过程 | 本征道路活动为每个载货目的路段的实际包装吨数*实测 km，包括配送失败及实际退回。每个行程由出发至返回闭合，包括空驶/调位连接段。运行、车辆资本、车辆维护、道路资本及道路维护采用互不相交资源编号池，记录实际承运/包装/装卸归属。对每个共享连接段 s，先移除可直接跟踪资源；其余向量按同一闭合行程全部载货目的路段 l 的实测驾驶秒数 tau_l/sum_all tau_l 分配，保持相同单位。再在每个 l 内按容积约束时的预留平台面积份额或吨数约束时的包装质量份额分配，约束依据实际装载证据在结果前固定。因此绝不把平台面积 km 加至 tkm。连接段 km/时间/资源份额采用相同两阶段因果成员集合；没有载货目的路段时保留绝对行程责任，不得虚构 tkm。本征载货路段 tkm 与资源向量分开。 承运工程师在结果前及各装载变更时固定实际配置可用包装质量容量 M_cap_kg 及有效可预留平台 A_cap_m2，保留完整全部货物实测质量、不重叠有效占用／预留平台面积、包装／堆叠／高度约束及不确定性。仅实际不可堆叠或独立证明高度／包装同质使平台成为实体装载限制时准入平台面积；未被平台表示的容积／高度限制须先审查固定实际工程方法才完整。完整载荷 r_mass=sum packed_kg/M_cap_kg、r_deck=sum reserved_m2/A_cap_m2，在直接移除前以可分辨较大比值固定约束，含未满载。约束不能区分时保留完整一致全部受益者质量／平台车次情景及联合结果界限，除非全部份额一致；不选购买者／路段有利端点或任意混合，缺观测仍不完整。保留既有连接段实测驾驶秒再段内份额两阶段方法；逐实际组件按配对直接覆盖后剩余目的路段驾驶作业、段内剩余质量／平台作业独立执行。直接燃油作业不移除独立仍用资本需求。完整资本／原生归属账独立保留；同资本直接扣除须配对剩余车辆公里／寿命作业分母，不在移除资源后复用完整需求；已完整资本目标向量不二次普通分配。 |
| transport_resources | 全部前景过程 | 载货路段 l 在容积层取 theta_b_l=reserved_deck_m2_b,l/sum_all reserved_deck_m2_l，在吨数层取 theta_b_l=packed_kg_b,l/sum_all packed_kg_l；连接段 s 取 theta_b_s=sum_l(tau_l/sum_all tau_l)*theta_b_l。运行池仅一次采用实际分段燃料/电力/燃烧及直接/余量资源。车辆制造/报废 B_vcap 按 D_v_b=sum_all actual segment_km*theta_b_segment 除同一车辆全部用户寿命期里程表 km L_v 分配，不得再次乘运行活动份额。道路分段制造 B_rcap_r 按目标匹配分段车辆 km D_r_b 除该确切道路类别/分段及使用寿命的全部用户寿命期车辆 km L_r 分配。车辆按距离计划维护 B_vm_m 采用实际服务组件覆盖期间/配置的 D_vm_b/D_vm_all；道路按时间/天气固定维护 B_rm_r 采用同一分段/覆盖期间全部交通的 D_rm_b/D_rm_all。各池排除全部资本/运行编号。载荷/循环/交通磨损维护仅在另有审查的实际组件/载荷/道路特定工程驱动量及实测输入时准入；否则标记不完整扩展，不得用通用轴载指数、价格或未说明的建模者选择。年度/报废寿命修正须覆盖全部先前受益者，并保留提供商零使用责任。 |
| facilities_contract | 全部前景过程 | 仓储服务覆盖实际仓库保管，包括供暖/制冷/照明、装卸资产、建筑制造/维护/报废、水/清洁及归属废物。展位空间服务覆盖临时展位和共用展馆的建设、撤展、公用工程和最终废物，包括主办方公共设施。采用占用或预留的地面 m2*h，按场址/期间/配置分别记录；将展馆/公共资源按预留地面面积时间分配给全部展位和其他实物受益者，包括准备/空闲。一般展会营销和零销售活动保留在有因果联系的活动内，不得删除。仓储与展位面积属于不同实际资产，除非证明同一组件/时间重复计费。 |
| demonstration_contract | 全部前景过程 | 有人销售/试缝作业按实际操作人员人时计量，归属出行/准备/重试/工具/线/基材/油/清洁/残余资源；不得外推目录套装或假设例行实验室。源排除货物内已有出厂试缝、独立电力及设施行。临时演示的销售库存机器保留原始货物台账，不得第二次分摊资产制造。不可撤销同所有人专用演示机为终点 K，是同实物保管门槛记录的会计重分类，绝不是对外 T 或销售 Q。在 K 将 B_K=F_p+H_p+V_p_until_K 及全部源本征谱系仅一次结转至具名资产基础，从销售中排除相应货物及当前/继承服务份额。不得第二次投入新资产制造。K 后资本按固定全部用户物理寿命方法及全部受益者修正分配；K 后运行/维护资源单列。已知赠与/其他非参考消耗为终点 J，须有实际接收者/用途和完整资源延续，绝不能设为 Q/W/L 或无负担转移。 |
| payment_contract | 全部前景过程 | 每个已记录授权/结算/撤销/退款/失败编号，是声明类型的一次本征操作，包括失败操作，不是货币或成功销售次数。记录确切终端、网络/收单/处理/发卡及远程物理组件链。完整向量包含归属运行功率/冷却、终端/核心/RAM/存储/网络/机箱硬件、设施/维护/报废以及全部用户/提供商空闲。仅有实际源证据时将完整硬件源 BOM 分为不重叠组件；机箱保持独立池，仅当完整 BOM 明确排除存储硬件时另加。现金处理及支持仅归 staffed_operation；现金不得虚构电子事件。先汇总完整终端+远程资源，再仅一次按源版本进行库存/K/J 结转。 |
| payment_physical | 全部前景过程 | 按实际组件/配置/源版本期间划分互不重叠区间 Delta，记录安装容量 K_c。运行能量须测 P_total(t) 和经验证同条件无工作基线 P_base(t)；E_base=integral(P_base dt)，E_dyn=integral((P_total-P_base)dt)；基线不兼容/无法解释的负余量为不完整，不得截为零。动态能量按实际同组件操作跟踪分配：CPU 活动核心秒、RAM 总线字节、按实测操作类别分层的存储读/写字节、网络端口发送/接收字节，以及同质功率层的终端活动操作秒。直接事件能量须从上述余量池移除。基底及硬件容量驱动量分别为活动/预留安装核心秒、承诺/预留 RAM GB*s、占用/预留存储 GB*s、预留/占用链路容量秒、终端/机箱槽位秒的排他并集；预留内活动仅计一次。全部非事件/其他类型用户亦须取得。未预留空闲 K_c*Delta-sum_all user_capacity_time 为提供商归属份额；其实际间接资源按全部同期受益者相同容量时间份额分配，或分母为零时保留绝对提供商责任。资本采用L_cap_c=integral(K_c(t)*dt)，即迄今实际加有依据剩余历时的可用寿命期安装容量时间，单位core*s、RAM/存储GB*s、链路容量*s或终端/机箱槽位*s。对组件资本资源向量C_c，d_life_target_c=d_life_user_target_c+d_life_idle_target_c是按既有全部用户方法归属目标的用户加已分配提供商空闲容量时间；仅一次取X_cap_target_c=C_c*d_life_target_c/L_cap_c。L_cap_c已含安装容量，不得再乘K_c；不得用 CPU 秒分配存储容量或相加不同单位。设施基底/建筑/维护按全部机架/其他租户实际占用/预留地面面积时间分配，并有其独立空闲份额；冷却动态资源按全部被冷却负载的实测移热份额分配，冷却基底按预留冷却容量时间分配。设施/冷却归属排除场址电表/其他服务重复。缺失容量/遥测/源寿命即不完整，不得按手续费或额定功率估计。 动态驱动比例仅在实测同质功率/运行状态层内使用，包括CPU频率/电源状态、RAM访问类别、存储读写类别及网络链路模式；其等比例关系须由同步功率/负载轨迹验证。不同质时，逐事件物理向量采用其排他实际组件占用区间的同步增量功率积分；并发且无法分离时须有实际可归属焦耳遥测，否则保持不完整，不得用猜测活动率补齐。 每项直接资源扣除须匹配独立观测已覆盖组件作业／容量，仅减少同剩余组件需求，其他共享基础／资本保留自身完整需求。R=0 不用份额，正剩余资源而剩余需求零／未知时绝对且不完整。硬件容量同质指实际同状态核心／端口／槽位／层级或实测拆分，不相加异质容量单位。 |
| payment_event_sets | 全部前景过程 | 在算率前固定组件/类型/配置/源版本层 h。先从 B_component 按物理方法分配并移除完整非事件及其他类型用户份额 X_non 和 X_other，得到 B_h。S_all 包含全部实际匹配的独特事件，包括成功/失败/退款。F 仅含组件完整向量 X_f 已完全归属的事件；该事件与其完整向量须同时移除。部分直接归属事件留在 S=S_all minus F；仅移除其已测直接 D_e，保留余量权利。R_h=B_h-sum_F X_f-sum_e_in_S D_e；n_all=count(S)，n_target 计数仍在 S 内的目标匹配事件。X_target=sum_Ftarget X_f+sum_Starget D_e+R_h*n_target/n_all。仅 h 内余量组件操作/容量服务相同且有证据时可用同质 R_h/n_all。缺乏该证据时须采用 payment_physical 的每个实际事件物理向量，不得另猜事件率；缺跟踪仍不完整。本征 A_target 计数固定类型/配置/源版本的实际目标事件；仅正值时取 F_complete_target=X_target/A_target。完整终端/远程源因子再仅一次乘本征 A 并仅一次以 Q 归一化；零事件资源保留原始因果责任。 多原件事件逐物理组件 c 固定：保留实际全部原权益及独立观测组件作业，w_b_e_c=work_b_e_c/sum_all_originals work_e_c，全部受益者份额和一。等份仅在独立证明同事件组件需求相等及同质时准入，无可归属证据仍不完整。先算整事件向量，再按权重准确归属一次。上文目标公式完整／直接项分别按 sum_F(w_target_e_c*X_f_e)、sum_S(w_target_e_c*D_e)，n_target=sum_e_in_S w_target_e_c；不逐原件重复计完整购物篮事件。资源权重不改变原生事件观测：一个分类日志事件向 n 个原权益各计 1/n 原生事件，A_target 为目标原件原生份额之和，区别组件作业权重。完整及部分直接集合、全部其他用户和既有实际物理／有条件同质事件率门保持。 |
| waste_contract | 全部前景过程 | 实物完整报废工作站（实际残存油/电子件，可损伤/无功能）与分出瓦楞纸板分开。已验证确切完整载体/接收方处理链可保持整体，不得机械拆分。实际分离油/部件/泄漏/线/试样/清洁/包装子项具有一个物理具体归属者和父子谱系，不得重叠。在每个地点、载体/状态及期间，以该状态实测本征 kg 调和实际实物 O_phys+G_phys+R_phys+I_phys+Delta_in =D_phys+F_phys+T_phys+C_phys+Delta_out，匹配内部保管发运/接收在跨地点汇总时抵消。转化须称量父项输出/子项输入，所有加入/移除材料及环境交换单列，不得无法解释地消失质量。标记的已产生未进入库存 U 和已进入库存 H 在每次保管记录中保持可区分；状态变化保留谱系，当前实际湿 kg 不得替代原始进入 kg。发运及中间收据均不得证明最终处理。 各实物事件仅归一类：I普通接收排除R退回；D运输发运排除T其他非运输实物转移；F为最终已证实终端消耗/外流，排除D/T及中间Delta_out；Delta只表示其他中间状态变化。同一父项已跟踪分解产生子项时用Delta，不再记一次G。最终载体消耗的实物产物/废物/环境去向必须在最终处理源中逐项实测归属，不得再次扣同一父项。 |
| waste_entry_continuation | 全部前景过程 | 每个产生原始物 g 有进入登记：在某一门槛实际首次进入编号 k 及不可变实测 E0_k>0 kg 出现前为 not_entered；之后每次重发/退回/阶段移动均携带 k，不得产生 E_new。按产生原始编号和实物状态平衡跟踪 U，包括已产生未进入的期末库存及先前 U 期初义务。已进入待结 H 以原始进入当量单独于当前实物 kg 跟踪：H_open+sum_new E0 =H_close+E0_final_closed；任何已审计责任继承者仅作为相同原始义务的管理者记录，在最终闭合前不得从H移除；保管/合同交接绝不得宣称最终处理。闭合须有全部归属阶段/最终处理。父子拆分保留原始 k，并按实际原始组件/谱系证据保留 alpha_child，份额和为1；转化后不得按湿质量比例推断。对每个原始 k 和原始受益者权重 E0_b_k，F_k_before=B_ordinary_k_before/E0_k；F_k_after=(B_ordinary_k_before+DeltaB)/E0_k。全部普通后续/失败/部分阶段资源即使 E_new=0 亦以DeltaB将B_ordinary_k_before更新为后版本源：DeltaV_b_k=E0_b_k*(F_k_after-F_k_before)，更正全部原始受益者及其原始Q_original/队列，不得重记进入或转嫁后续销售。待结资源使原始处理链保持不完整；不得凭保管宣称当前最终处理。X_exception 仅允许真正被排除且在全部 B_ordinary 分子之外的独特编号，不得隐藏普通后续工作。 |
| unknown_occurrence | 全部前景过程 | 材料/能源/服务的正发生须有签名记录及身份/状态/场址/时间证据。未发生须有全期间经调和的零库存/计量/事件登记及责任操作员确认；缺失发票或未观察到事件不是零。意外发生的物理具体交换须先加入归属组件数据集，附来源/单位/协议及双语身份，再声明完整性。缺失提供商资源或未解决 UUID 须保持明确缺口；候选方法本身不提供已观测的前景数量。 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 完整工业用同步送料平缝工作站的展会零售 | required | 实际符合类别与原始销售门槛；有条件行须记录发生/未发生 | foreground | sale_service |

### 过程：完整工业用同步送料平缝工作站的展会零售（`retail`）

#### 输入

##### 产品流

###### 原始配置工作站消耗（`workstation_input`）

经实物机针/下送料牙/交替压脚同步机构核实的完整配置，含实际BOM/材料/附件及共同装配/试缝验收门槛；零售损伤前N 在扣除 C/T/K/J 后计数归属合格留存、已识别报废和丢失责任的原始物，不是重复 G/R。确切源因子仅含 F_p；继承 H_p 和当前零售资源采用确切组件/源版本服务台账，不得进入该货物因子。随附附件/包装在已验证完整套件内。

- 选定流：完整全新工业同步综合送料平缝工作站
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_stock`
- 来源：`nc-industrial-workstation`; `juki-industrial-lockstitch`; `ghg-product-standard`

###### 独立计量电力（`electricity`）

实际单列电网电力本征 kWh 源分层，装配/演示/空闲仅在完整服务覆盖之外计入。A_net_el 保留期初及当前份额，并仅扣一次 C/T/K/J 结转；保留原始电表 kWh 供检查。

- 选定流：供给零售设备的电力
- 流属性/单位：能量 / kWh
- 数量规则：A_net_el/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_energy`
- 来源：`ghg-product-standard`

###### 完整承运路段货运服务（`road_freight`）

一项确切道路承运服务，本征载货路段 tkm 及闭合行程资源/空驶、包装/装卸、车辆/道路资本及维护均在已验证覆盖内。各提供商/源版本分开；资源向量不是 tkm。

- 选定流：包装工业同步综合送料平缝工作站的道路货运配送
- 流属性/单位：运输功 / tkm
- 数量规则：A_net_tr/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：`ghg-product-standard`

###### 仓库保管服务（`storage_space`）

某一明确仓库保管合同的本征预留 m2*h；源覆盖完整建筑/公用工程/装卸/处理。展位空间资产不得仅因时间同时就视为重复。

- 选定流：工业同步综合送料平缝工作站的仓库地面空间保管
- 流属性/单位：面积时间 / m2*h
- 数量规则：A_net_st/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：`ghg-product-standard`

###### 展位与共用展馆服务（`event_space`）

本征预留 m2*h，包含实际展位/展馆建设、布撤展、公用工程及废物闭合；全部主办方受益者和空闲期间均在源分母内。

- 选定流：有配套服务的临时展位地面空间占用
- 流属性/单位：面积时间 / m2*h
- 数量规则：A_net_booth/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：`unsd-cpc30-624`; `nc-show-original-offer`; `ghg-product-standard`

###### 有人销售与演示服务（`staffed_operation`）

某一指定销售/演示合同的本征操作人员人时，包括实际准备、重试、出行及归属的线/基材/油/工具/清洁/废物资源。货物中已有的出厂试缝排除。独立电力及设施行明确从该服务源排除。

- 选定流：有人展会销售及试缝演示作业
- 流属性/单位：时间 / h
- 数量规则：A_net_staff/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：`nc-industrial-workstation`; `nc-show-original-offer`; `ghg-product-standard`

###### 有条件的完整电子支付事件（`payment_event`）

一个固定声明事件类型的一次已记录操作；不同类型/提供商按源分层。终端及全部远程资源仅汇总一次，包括直接/失败/退款事件；数量是本征事件计数，绝不是金额或已归属向量。仅在电子操作实际发生时适用。

- 选定流：分类电子支付处理操作
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_net_pay/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_payment`
- 来源：`ghg-product-standard`

###### 有条件的完整机器废物处理链服务（`machine_treatment`）

按某一指定完整机器载体/接收人处理链的首次进入 kg 计量，保留实际残存组件/油/电子件。正常后续/失败/部分阶段更新原始E0源因子/版本及全部原始受益者，E_new=0亦执行；真正不相交异常在该本征kg数量外，绝不转嫁后续销售。

- 选定流：报废工业同步综合送料平缝工作站的完整处理
- 流属性/单位：质量 / kg
- 数量规则：E_machine/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-standard`

###### 有条件的完整瓦楞纸板废物处理链服务（`cardboard_treatment`）

仅在该实际材料单独产生时，按进入确切瓦楞纸板处理链的首次 kg 计量。不得假设袋/木箱或回收信用；重复保管不得倍增完整链进入量。

- 选定流：分出瓦楞纸板包装的完整处理
- 流属性/单位：质量 / kg
- 数量规则：E_cardboard/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-standard`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 合格留存零售履约（`sale_service`）

一个最终已闭合原始履约 e，对应一个完整留存验收配置 p。输出为销售服务，不是制造产出、内部转移、演示次数、总发运或退款计数。

- 选定流：一个合格工业同步综合送料平缝工作站的展会零售交付
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_stock`
- 来源：`unsd-cpc30-62488`; `unsd-cpc30-44621`; `unsd-cpc30-624`

##### 废物流

###### 有条件的完整机器废物载体（`discarded_workstation`）

某一实物完整报废配置实际产生的 kg，可已损伤/无功能，须记录残存组件/油/电子件。分离子项归一个明确服务责任人，且不得与该载体重叠。此交接输出不得自动再附第二个处理因子。

- 选定流：完整报废工业同步综合送料平缝工作站
- 流属性/单位：质量 / kg
- 数量规则：W_machine/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-standard`

###### 有条件的瓦楞纸板废物载体（`cardboard_waste`）

实测分出瓦楞纸板产生净实际 kg，包含记录状态/水分；不得采用默认纸箱或用制造当量代替湿废物。出厂包装制造与实际处置责任分开。

- 选定流：分出的废瓦楞纸板包装
- 流属性/单位：质量 / kg
- 数量规则：W_cardboard/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-standard`

##### 基本流

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 |
| --- | --- | --- |
| entitlement_stock | 全部前景过程 | Q 计数已闭合原始履约 e，每项唯一关联一个最终合格留存完整 p；e 内替换不新增 e，退款本身不移除实物仍留存的原始履约。货币事件分开。不可变原始编号 O/P 是不相交投入；互斥终点为合格 Q、已识别报废 W、经调查丢失/未定位 L、期末销售库存 C、其他实际对外保管 T、不可撤销同所有人资本重分类 K，以及已知非参考消耗/赠与 J。T 明确排除 K/J；输出/重分类编号源于 O/P。O+P=Q+W+L+C+T+K+J。内部 G/R 为实际发运/退回台账，不是新增 P。K 保留实物保管但改变会计角色；J 记录实际目的地/用途。两者均将 F/H/当前资源结转至资产/其他受益者台账，绝不能零值，也不得计入 Q/W/L。返工/待处理退回/失败/未闭合履约不是 Q。 |
| resource_stock | 全部前景过程 | 保留不可变原始物/配置/源版本台账。货物仅计入 Q/W/L 原始物制造 F_p：N=O+P-C-T-K-J。继承 H_p 仅按确切本征组件/源版本期初 A_O_j 和 F_j 分入服务行，不得进入货物；缺本征溯源须明确保留未解决延续缺口。当前零售 V 单独记录。每个确切同质源层 j 保留原始 A_now_j、A_O_j 及互斥结转 A_C_j、A_T_j、A_K_j、A_J_j。A_net_j=A_O_j+A_now_j-A_C_j-A_T_j-A_K_j-A_J_j，保留相应原始源版本向量，不得再次扣除。C/T 向量仅结转一次；K 资产基础仅一次携带 F/H/当前份额，采用固定资本方法而非新制造投入；J 将完整资源结转至实际非参考受益者。独立电力及完整终端+远程支付亦遵守同一仅一次结转。已归属 V/Q 不得再乘 B/D 或除本征驱动量。 |
| direct_residual | 全部前景过程 | 先细分物理上可分的直接资源。在每个服务组件的期间/行程/源分层内，B 为完整池向量，direct_b 为全部受益者可识别资源，R_pool=B-sum_all direct_b，X_target=direct_target+R_pool*d_target/sum_all d_b。采用固定服务驱动量：设施为预留地面面积时间，有人作业为操作人员工时，货运为行程/路段驱动量，支付为实测组件事件跟踪。准备/空闲/失败池保留在其有因果联系的活动中。仅当全部 direct_b 明确为零时才可采用完全共享公式 B*d/sum d。已归属 X_target 仅一次除以 Q；本征 A_target 采用 X_target/A_target 因子后乘 A_target/Q，不得再对 X_target 乘第二个 B/D。Q=0 时在预定因果活动保留绝对资源，无每参考流结果。A=0、Q>0 且完整目标 X 已知时，互斥采用准确组件 X/Q，不造原生活动或因子；目标归属未知仍不完整，不递延至任意后来销售。 逐准确组件用独立实测 d_remaining=d_total-d_covered，直接／完整覆盖向量仅与匹配覆盖作业／容量同步移除。同组件完全覆盖范围不留剩余需求；部分覆盖及其他仍用基础／资本组件保留自身需求。已剩余来源绕过扣除，完整目标向量绕过分配。R_pool=0 仅直接向量不除法；正剩余且剩余需求零／未知时保留原绝对责任及分配不完整，资源／费用份额不证明覆盖作业。 |
| lifetime_capital | 全部前景过程 | 每项物理资产保留制造/安装/更换/维护/报废资源编号、首次使用、实际安装容量、全部用户寿命历史及有版本有依据的剩余寿命；每年及报废时更新。演示机/工具资本按活动/预留资产小时排他并集，预留内活动仅计一次；设施资本按全部占用者预留地面面积时间及提供商空闲。K演示资产基础仅一次采用结转的原始F/H/当前向量，不得第二次制造。车辆/道路资本采用确切全部用户车辆/道路分段寿命期车辆km及独立维护覆盖期间；支付硬件采用安装组件容量寿命core*s、RAM/存储GB*s、链路容量*s或终端/机箱槽位*s，不得用动态CPU/I/O驱动单位，设施/冷却有独立实际归属/容量。未预留空闲保留提供商责任，并按相同兼容驱动量明确分至全部物理寿命受益者，无受益者则保留绝对量。退休/预测修正须以源版本收据更正全部先前受益者，不是最后销售。完整BOM资源与组件源互斥；零使用不得虚构利用率。 |
| packing_waste | 全部前景过程 | 出厂原始包装制造在货物 F_p 内；零售商/承运人新增包装归实际运输/仓储/有人合同，不得假设牛皮纸袋。对每个新增包装组件记录不可变的首次消耗编号、材料特定原始干燥/调湿净质量、经校准的毛重减实际称重容器皮重、复用历史，以及未使用 O/P/C/T 与已使用/废弃/丢失的不相交集合。曾用载体不得重新成为新物。实际包装责任人在首次使用前按有据实体角色固定来源／版本及资产登记，不由建模者在结果后选择。消耗性包装完整制造只在首次使用或未用报废时一次计入，未用 C/T 只携未耗用制造，已证用过消耗品不将已消耗制造或既往保管作新负荷继承。首次使用前已记录的真实可复用包装资产，保留唯一制造／安装／报废资产基础，按 lifetime_capital 实际占用／预留容器小时排他并集除全部用户有据寿命容器小时，含所有者闲置及年度／退役历史更正；此为互斥资产服务路径，不每次使用新计全制造或另一份继承制造。角色／历史／寿命未知即不完整，不是二选自由。仅真正未计待处理保管／资源余额可凭准确发送方毛向量移除及接收方归属双方凭据转移。当前废物湿质量与原始制造当量分别计量。处理链首次进入量 E 仅一次承担包括失败阶段的完整链资源；重送不是同一完整链的再次进入。全部普通后续资源，包括零新增进入期间，修订原始不可变E0源因子及全部原始受益者/队列Q_original收据。异常资源X_exception须为真正被排除且在全部普通源分子之外的编号，仅一次归其原始因果队列，不得归当前后续销售；最终处理及未解决库存/退回须保持明确。 制造因子质量须匹配原实测材料状态／调湿及同来源关口；不同质量状态基准须独立实测同批次 r=m_source/m_original 及兼容范围，仅一次换算 I_original=I_source*r，不用默认水分、后续湿废物换算或假定包装寿命。 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | 履约、原始货物及配置 | 序列号交易及保管台账 | e；p；配置/BOM；送料/线迹证据；买方角色/非转售声明；原始订单渠道/地点/时间；O；P；C；T；G；R；W；L；验收；索赔；F_p；H_p；源版本；campaign_id；预登记时间；制造承诺/首次投入；stage_id；本征投入/中间品/合格产出/废品/损失/状态/良率/O/C/返工；实际源数量/基准/门槛/包装；f_item_c；f_kg_c；M_net_p；K/J终点；资产/接收者及F/H/当前延续; component_ID; d_total; d_covered; d_remaining; covered_work_capacity_scope; source_mode; source_version_valid_from_to; V_open; V_current; V_close; V_WIP; V_other_transfer; V_dispatch; D_dispatch; original_stage_stock_IDs; pre_commitment_zero_receiver_links | 保管责任人在每道门槛扫描序列号，匹配签署的面对面原始合同、买方自用记录、供应商完整套件 BOM/测试/包装源及门槛特定制造资源。按该配置手册检查可试缝装配状态和被接受的线迹结果，保留通过/失败及全部重复记录，不得仅依据目录声明。退款须与实物退回及最终履约分别记录。仅为支持物流/工厂分配称量实际完整配置，采用经校准的秤并排除运输包装；不得把仅机头规格当工作站质量。 汇总细则：按原始编号计算已闭合 Q 及 O+P=Q+W+L+C+T+K+J；按配置/源版本对 F/H 分层；每参考流。G/R 不得形成 P。 供应商生产责任人在每个投入/中间品/验收/库存/返工门槛及各批次/班次闭合时记录各制造阶段，再进行零售汇总。在最早纳入承诺/投入/结果之前固定活动及重试/全部产出规则；保留签署预登记、带时间戳本征表/电表/秤及源因子分母/包装边界。实际完整按件源直接采用；兼容完整按kg源仅一次乘实测完整净质量。K同所有人会计重分类保留实物保管扫描，将完整原始向量归入具名资产；J记录实际接收者/用途及完整延续向量。零售保管人独立于货币退款闭合互斥Q/W/L/C/T/K/J。 | Item(s)；kg；阶段本征kg、Item(s)、kWh、h及实际兼容属性单位；源资源向量/Item(s)或向量/kg；实际完整M_net_p kg | 每事件及期末 | 全部原始制造/保管及声明的退货/索赔期 | 全部供应商、卖方库存、展会及交付门槛 | 每参考流 | 签署合同、买方用途证明、扫描、BOM/试缝记录、秤校准、期初/期末调和、索赔及丢失调查；责任人签名 供应商签署活动承诺、阶段本征平衡/良率及全部合格源分母；完整配置称重及包装兼容；资产/赠与接收者/延续收据。 |
| cp_energy | retail | 独立电力 | 电表台账 | 电表/组件编号；时间戳；起止 kWh；校准；来源；受益者；直接/余量；A_O；A_now；A_C；A_T；A_K；A_J | 设施技术员在每个占用/准备/空闲期间前后读取经校准分表，演示电机、灯和 IT 仅在已验证服务电力覆盖之外计入。须识别重叠电表及提供商组件编号。共享电表按同时实测组件分表负荷积分分配，不得采用铭牌功率。缺表或余量无法解释即不完整。 汇总细则：保留本征原始 kWh，按确切源版本执行直接/余量份额及原始库存结转；每参考流为 A_net_el/Q。 | kWh | 每期间及电表事件 | 全部卖方责任期间，包括闭合 | 全部实际电表及场外提供商覆盖 | 每参考流 | 校准证书、读数/照片、账单、覆盖矩阵、组件积分及全部受益者调和 |
| cp_services | retail | 货运、仓储、展位空间及有人作业 | 有边界的提供商组件记录 | 合同/版本；组件/门槛/归属；本征 A；B/直接/R；全部 d；行程/路段包装吨数/km/平台面积/运力约束；面积/时间；人时；演示序列号/试样/油；寿命驱动量；源因子；O/C/T 份额；异常编号；闭合行程及全部目的路段成员；实际tau_l驾驶秒；连接段km/时间；直接/共享连接编号；每段运力约束；theta_b_l；全部车辆寿命里程L_v及目标D_v；确切道路分段L_r/D_r；互斥op/vcap/vmaint/rcap/rmaint编号；维护机制/覆盖期间及全部用户距离；K/J本征结转份额; component_ID; d_total; d_covered; d_remaining; covered_work_capacity_scope; source_mode; source_version_valid_from_to; M_cap_kg; A_cap_m2; all_cargo_mass_effective_reserved_deck; packing_height_stackability_gate; full_load_limiting_constraint; coherent_joint_tour_scenarios; matched_connector_covered_driving_seconds; remaining_leg_deck_mass; capital_remaining_target_all_distance; packaging_pre_use_role_asset_register; first_use_full_charge_receipts; all_user_container_lifetime_hours; packaging_pending_sender_removal_receiver_assignment; original_factor_mass_state; measured_same_batch_mass_ratio | 物流责任人签署闭合行程/GPS/地磅及每个失败/退回路段；设施责任人测绘预留面积并记录保管/准备/空闲时间；主管记录全部人员作业及出行、演示试样/线/油/工具使用及残余物。提供商须取得面向全部受益者的完整资源与寿命记录，包括燃料/电力、车辆/道路/建筑/工具资本、维护和处理。包装按声明状态称量毛重减实际容器皮重，保留材料/组成、首次使用/复用及未用/已用/废弃库存编号。接受整项服务前须取得分包商组件及独立电表排除证据。 汇总细则：货运/仓储/展位/人员 A 与源向量分开；执行固定全部受益者余量驱动量、寿命份额及仅一次输出库存结转；每参考流。不得合并不同服务或将 X 除以 A 两次。 运输责任人取得全部车辆/行程及道路分段用户记录，分离五个互斥资源池并验证组件维护机制。共享连接间接资源按实测驾驶秒分至实际载货目的路段，再按该段有文件的平台面积或质量运力份额分配；不得混合单位作分母。独立于本征包装tkm记录全部用户寿命/维护覆盖及目标匹配分段距离，保留失败/空驶/退回距离。缺实际已审查驱动量的载荷/循环/磨损机制保持不完整扩展，绝不选择通用轴载函数。资本预测/报废修正归全部原始受益者，包括K/J资产/非参考使用。 | tkm；m2*h；h；组件本征单位；s；km；m2；包装kg；按道路分段寿命期车辆km；维护覆盖车辆km；互斥本征组件资源 | 每路段、保管/面积/班次/服务发生；资本每年更新及报废时 | 完整因果活动及源版本资产寿命 | 全部承运人、设施、展会主办方、人员支持及分包商 | 每参考流 | 合同及组件矩阵、行程/面积/班次记录、电表、校准、试样/包装历史、全部受益者数据、资本预测及修正收据；签署归属/未发生/不完整说明 签署完整行程/目的路段成员；GPS时间、里程表及装载约束；全部用户道路分段距离/寿命/维护记录；资源编号排除及已审查工程驱动量或不完整扩展收据。 |
| cp_payment | retail | 电子支付事件 | 分类终端及远程组件跟踪 | 事件编号/类型/状态/时间；终端；远程链；直接资源；余量同类型事件；CPU 秒；内存/存储 GB*h；传输 GB；完整硬件 BOM；寿命/利用；源版本；O/C/T；组件/类型/配置/源版本h；不重叠区间Delta；安装K_c；实测总/基底功率；CPU核心秒；RAM总线字节及GB*s容量；存储读/写字节及占用/预留GB*s；端口字节及链路容量秒；终端/机箱槽位秒；活动/预留并集；提供商空闲份额；全部非事件/其他类型用户；地面m2*s；实测移热/冷却容量时间；S_all/F/S/部分直接D_e；X_non/X_other/X_f/R_h/n_all/n_target；K/J结转；K_c(t)、dt、L_cap_c、C_c、d_life_user_target_c、d_life_idle_target_c; component_ID; d_total; d_covered; d_remaining; covered_work_capacity_scope; source_mode; source_version_valid_from_to; all_event_original_entitlement_IDs; actual_component_work_per_original; w_target_e_c; native_one_over_n_event_share; matched_direct_covered_component_demand; homogeneous_hardware_capacity | 支付责任人将完整终端日志与授权/收单/网络/发卡或实际处理商记录调和，包括失败/退款事件。取得面向全部用户的组件功率/冷却及远程物理跟踪，以及资产制造/维护/空间和寿命预测。直接事件向量须在余量率池之外匹配；验证实际完整硬件/存储归属。纯现金证据须有全期间电子操作未发生的调和证明。费用不是物理计量。 汇总细则：按类型/配置/源版本对本征事件 A 分层；汇总直接加余量终端/远程资源，C/T/K/J 仅结转一次且仅除以 Q 一次。 提供商能源/资产责任人计量实际区间功率/基线及逐事件/组件物理跟踪；调和安装容量、用户排他活动/预留并集与提供商空闲、全部事件和非事件类型、BOM/完整源/设施/冷却归属。动态及基底/硬件/设施资源按payment_physical固定驱动量，分开不同单位；资本含安装容量寿命，并年度/报废修正全部受益者。算率前定义匹配集合，移除非事件/其他类型物理份额，将完全归属事件和完整向量一起移除；部分直接事件仍在S，仅移除直接向量。同质性须有实际余量操作/容量证据，否则按相同固定组件方法重建逐事件物理向量。缺跟踪/容量/源即不完整。现金处理仅归有人服务。 记录L_cap_c=integral(K_c(t)*dt)及其实际加有依据剩余历时的容量时间，单位core*s/GB*s/链路容量*s/槽位*s；L_cap_c已含K_c，不得再次乘容量。资本X_cap_target_c=C_c*(d_life_user_target_c+d_life_idle_target_c)/L_cap_c仅计一次。 | Item(s)；CPU 秒；GB*h；GB；组件本征单位；J；W；s；安装核心数；GB；字节；core*s；GB*s；链路容量*s；槽位*s；m2*s；实测热J；冷却容量*s；Item(s) | 每事件；寿命每年修订及报废时 | 全部原始销售/退回/索赔事件及支持寿命 | 终端、全部实际远程提供商/用户及支持资产 | 每参考流 | 事件/提供商调和、物理遥测、覆盖/资产矩阵、全部用户驱动量、寿命修正收据及未解决提供商标记 经验证同条件无工作功率基线；全部用户区间遥测/容量调和、源/BOM归属、确切事件/资源成员与移除及同质证据、寿命修正收据、明确缺组件状态。 |
| cp_waste | retail | 具体废物载体及完整处理链 | 质量、保管、阶段及最终处理台账 | 废物编号；原始序列号/包装编号；状态/材料/组成；毛重/皮重/净湿质量；秤；产生；E 链进入；发运/退回；阶段接收；待处理库存；最终接收人/方法；链资源；失败阶段编号；异常向量/编号；地点/载体/状态实物O/G/R/I/D/F/T/C/Delta_in/Delta_out；产生原始物g；U未进入状态/期末/期初；独特k及不可变E0_k；当前实物湿kg；alpha_child及原始组件谱系；H_open/H_close/E0_final_closed；原始受益者E0_b_k及Q_original/队列；普通资源编号/版本B_ordinary_k_before/DeltaB/F_k_before/F_k_after/DeltaV_b_k；E_new为零年度修正 | 废物责任人在产生、进入处理链及全部接收/退回门槛用经校准秤称量每项具体载体；调和实际组件、水分/状态和分离子项。取得承运人许可/合同、最终处理证书和完整阶段资源记录，包括失败/部分阶段。异常 X 编号须从全部按进入量计费源中排除。仅保管收据不得闭合最终处理。去向未知或丢失须保留调查及不完整状态。 汇总细则：产生 W、首次进入 E、重复移动、阶段完成及期末库存分开。不可变E0链资源及普通源版本修正仅一次归原始受益者/原始Q_original，真正不相交异常仅一次归原始因果队列；每参考流。废物输出本身不得再次自动携带处理因子。 每个保管/转化/最终门槛由废物责任人记录实际状态数量并调和全部地点/期间流，包括退回及已产生未进入库存。匹配内部发运/接收；父子状态变化记录实际加入/移除及原始进入谱系，不得按当前湿质量分配。保持不可变首次进入登记和原始进入当量待结义务，包括已进入期初k。每个普通后续阶段/失败资源记入原始k/版本，E_new=0亦更正全部原始受益者；不得重记进入或转嫁后续销售。待结链保持不完整，直至全部归属阶段/最终接收证据。逐一对全部普通源分子审计异常编号排除。 前/后版本因子分别记录F_k_before=B_ordinary_k_before/E0_k与F_k_after=(B_ordinary_k_before+DeltaB)/E0_k，DeltaV_b_k=E0_b_k*(F_k_after-F_k_before)。Q_original为已定稿原始进入归属队列分母，仅研究该确切原始队列时等于Q；历史修正除Q_original，当前本征活动仍除其研究队列Q。 | kg；组件本征单位；当前状态kg；不可变原始进入kg当量；资源本征单位/每原始进入kg向量；原始队列Item(s) | 每次实物产生/进入/阶段/退回/最终接收 | 直至最终处理及责任闭合 | 卖方、承运人、中间设施及最终接收人 | 每参考流 | 称重/校准、组件归属、签署舱单、库存/退回调和、阶段资源及最终证书、明确待结责任 完整状态/地点质量平衡及实际加入/移除；产生与进入登记；有实物证据的父子当量份额；零新增进入期间原始源/受益者版本修正收据；最终证书及待结责任登记。 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| qualified_output | sale_service | Q=count(E_closed_retained)，E_closed_retained 是每项均匹配一个最终合格留存 p 且原始履约已闭合的原始履约 e 集合；替换保留原始 e，退款与实物退回分开。 | cp_stock; e; p; acceptance; closure | Q | ghg-product-standard |
| goods_balance | workstation_input | N=O+P-C-T-K-J=Q+W+L，按不可变原始编号；F_goods=sum_p_in_S_QWL(F_p)/N，保持确切配置/源分层。K仅一次将F/H/当前向量归同所有人资产基础；J归已知非参考受益者。两者均非T/Q/W/L或第二次制造。F_p采用factory_source_conversion；继承H/当前零售V仅进入组件台账。 | cp_stock; O; P; C; T; K; J; Q; W; L; F_p; H_p; V_p_until_K | N; F_goods; B_K; J_continuation | ghg-product-standard |
| native_carry | electricity,road_freight,storage_space,event_space,staffed_operation,payment_event | 对el,tr,st,booth,staff,pay内确切组件/源版本j：A_net_j=A_O_j+A_now_j-A_C_j-A_T_j-A_K_j-A_J_j。V_net_j=sum_j(A_net_j*F_j)。保留原始值/源因子，先汇总完整终端+远程再仅一次结转；K/J份额延续至实际资产/其他受益者，不得消失。 | cp_stock; cp_energy; cp_services; cp_payment; A_O_j; A_now_j; A_C_j; A_T_j; A_K_j; A_J_j; F_j | A_net_el; A_net_tr; A_net_st; A_net_booth; A_net_staff; A_net_pay; V_net_j | ghg-product-standard |
| service_residual | road_freight,storage_space,event_space,staffed_operation,payment_event | 一般物理细分服务池：R_pool=B-sum_all direct_b；X_target=direct_target+R_pool*d_target/sum_all d_b，覆盖全部实际Q/W/L/C/T/K/J及其他提供商受益者。运输采用transport_resources/tour_activity；支付采用payment_component/payment_matching固定公式，不得替换为普通事件率。仅正值时本征Factor=X_target/A_target；已归属X/Q不得再除驱动量。 | cp_services; cp_payment; B; direct_b; d_b; A_target; d_remaining; covered_work_capacity_scope; source_mode | R_pool; X_target; Factor | ghg-product-standard |
| tour_activity | road_freight | A_trip=sum_occupied_legs(packed_kg/1000*measured_km)。对每个共享空驶连接s先移除直接资源，再取w_l=tau_l/sum_all_purposelegs tau_l；theta_b_s=sum_l(w_l*theta_b_l)，theta_b_l在实际约束层内固定为平台面积份额或包装质量份额。X_connector_b=direct_connector_b+R_connector*theta_b_s。保留失败/退回路段及资源池；不得相加不同驱动量，也不得对运行X再乘寿命份额。本征结转得到A_net_tr。 theta 和 tau 采用 transport_contract 实际完整载荷约束及同组件剩余覆盖作业协议；联合约束情景须对每受益者保留一套完整可行车次归属，不拼独立有利路段值。 | cp_services; packed_kg; measured_km; tau_l; constraint_stratum; reserved_deck_m2; all_packed_kg; direct_connector_b; R_connector; M_cap_kg; A_cap_m2; full_load_limiting_constraint; coherent_joint_tour_scenarios; matched_connector_covered_driving_seconds; remaining_leg_deck_mass | A_trip; theta_b_l; theta_b_s; X_connector_b; A_net_tr | ghg-product-standard |
| physical_service_activity | storage_space,event_space,staffed_operation,payment_event | A_area=sum_nonoverlap(reserved_m2*hours)；A_staff=sum_actual(person_hours)；A_pay_type=sum_target_originals(各实际分类 logged_event_ID 的 1/n)，n 为全部关联原权益数；原始唯一事件登记单独保留。仓储/展位/人员/支付类型分开，纳入准备/空闲/重试，按源分层执行 native_carry 得到净量，并保留完整因子。 | cp_services; cp_payment; reserved_m2; hours; person_hours; event_ID; event_type | A_area; A_staff; A_pay_type; A_net_st; A_net_booth; A_net_staff; A_net_pay | ghg-product-standard |
| capital_share | all inventory rows | 非运输/非支付物理资产采用X_asset_b=B_asset*d_life_b/sum_all_lifetime d_life，含迄今实际加有依据剩余驱动量、提供商空闲，以及年度/报废对全部原始受益者的修正。K演示机B_asset仅一次从结转B_K=F_p+H_p+V_p_until_K起算，不是新制造投入。运输资本/维护采用transport_capital，远程硬件/设施采用payment_component，均与运行池互斥。零驱动量保留绝对责任。 | cp_stock; cp_services; cp_payment; B_asset; F_p; H_p; V_p_until_K; d_life_b; lifetime_forecast; correction_receipt | B_K; X_asset_b | ghg-product-standard |
| waste_chain | discarded_workstation,cardboard_waste,machine_treatment,cardboard_treatment | 各载体k：W_machine/W_cardboard=sum_generated_actual_state_kg；E_machine/E_cardboard仅=sum_new_immutable_first_entry_E0。按原始进入当量H_open+sum_new E0=H_close+E0_final_closed，独立于实物状态kg平衡。F_k_before=B_ordinary_k_before/E0_k；F_k_after=(B_ordinary_k_before+DeltaB)/E0_k；DeltaV_b_k=E0_b_k*(F_k_after-F_k_before)以Q_original更正全部原始受益者，包括E_new=0。F_k_current代表适用的已验证原始源版本；应用后版本后F_k_current=F_k_after。V_treat=sum_original_k(E0_b_k*F_k_current)+X_exception，X编号从全部普通B分子排除。不得重记进入或转嫁后续销售。 | cp_waste; generated_actual_state_kg; unique_k; E0_k; H_open; H_close; E0_final_closed; B_ordinary_k_before; DeltaB; E0_b_k; Q_original; X_exception; excluded_IDs | W_machine; W_cardboard; E_machine; E_cardboard; H_close; F_k_before; F_k_after; F_k_current; DeltaV_b_k; V_treat | ghg-product-standard |
| normalize_once | all inventory rows | 对正的最终研究队列Q：本征清单投入x_native=A_net/Q；x_goods=N/Q；x_waste=W_mass/Q；x_treatment=E_chain/Q kg。Q_original是已定稿的原始进入归属零售队列分母；仅Q指代该确切原始队列时Q_original等于Q，不得仅凭数值计数相等认定。历史处理向量V_treat/Q_original及修正DeltaV_b_k/Q_original仅一次采用该正的原始分母，真正不相交原始因果X_exception/Q_original仅计一次；不是kg数量，绝不得转嫁后续销售。当前/研究队列本征活动保留Q，与这些历史修正独立。当前已归属资源向量仅一次采用V/Q，不得V/A/Q。参考输出恰为1 Item(s)；保留绝对原始值及源版本贡献。 | Q; Q_original; N; A_net; W_mass; E_chain; V_treat; DeltaV_b_k; X_exception | x_native; x_goods; x_waste; x_treatment; V_treat/Q_original; DeltaV_b_k/Q_original | ghg-product-standard |
| factory_source_conversion | workstation_input | 确切完整配置/门槛c：实际按件源取F_p=f_item_c；否则仅当实际源分母为相同完整配置净质量且分子有相同包装/组件覆盖时取F_p=M_net_p*f_kg_c。M_net_p为经校准完整配置净kg、排除运输包装，不得采用机头/标称质量。工厂阶段数量及预登记活动/全部合格分母先于该换算；F_p内不得用零售Q或第二次质量归一化。 | cp_stock; source_basis; source_gate; component_packing_coverage; f_item_c; f_kg_c; M_net_p; campaign_id; all_qualified_denominator; V_open; V_current; V_close; V_WIP; V_other_transfer; V_dispatch; D_dispatch; original_stage_stock_IDs | F_p | ghg-product-standard |
| payment_component | payment_event | 每个互斥区间/组件c：E_base=integral(P_base dt)；E_dyn=integral((P_total-P_base)dt)。动态余量份额按各自同质组件层的CPU核心秒/RAM总线字节/存储读写字节/网络端口字节/终端活动秒分配。容量d_user为安装组件单位*时间的活动/预留排他并集；d_idle=K_c*Delta-sum_all d_user。基底分配采用安装K_c*Delta。资本分母L_cap_c=integral(K_c(t)*dt)为迄今实际加有依据剩余历时的可用寿命期安装容量时间，单位core*s、RAM/存储GB*s、链路容量*s或终端/机箱槽位*s；不得再乘K_c。对资本向量C_c，d_life_target_c=d_life_user_target_c+d_life_idle_target_c是按相同全部用户/空闲方法归属目标的用户加已分配提供商空闲容量时间，仅一次取X_cap_target_c=C_c*d_life_target_c/L_cap_c。提供商空闲间接资源仍按d_user/sum_all d_user分至全部同单位受益者，不得相加不同单位。设施/冷却保留各自地面面积时间/热量/冷却容量驱动量及归属。缺遥测/基线/容量/寿命即不完整。 | cp_payment; P_base; P_total; interval_Delta; K_c; dt; L_cap_c; C_c; d_life_user_target_c; d_life_idle_target_c; all_user_physical_traces; active_reserved_union; facility_area_time; removed_heat; cooling_capacity_time; ownership_IDs | E_base; E_dyn; d_user; d_idle; L_cap_c; d_life_target_c; X_cap_target_c; X_component_event | ghg-product-standard |
| payment_matching | payment_event | 固定物理分配后B_h=B_component-X_non-X_other；S_all=全部匹配实际事件编号；F=组件完整资源已完全归属事件；S=S_all minus F并保留部分直接事件。R_h=B_h-sum_F X_f-sum_e_in_S D_e；仅有同质余量服务证据且n_all=count(S)>0时取X_target=sum_Ftarget X_f+sum_Starget D_e+R_h*n_target/n_all。否则按payment_component取X_target=sum_target actual X_component_event。本征实际目标计数为正时F_complete_target=X_target/A_target；先汇总终端+远程再仅一次本征结转/Q。 多原件事件按 payment_event_sets 加权完整／直接项及 n_target=sum_e_in_S w_target_e_c，A_target 原生 1/n 份额独立于资源权重。R_h=0 绕过其事件率分数，R_h>0 且 n_all 零／未知或剩余需求缺失时原责任绝对且不完整。 | cp_payment; component_type_config_vintage; B_component; X_non; X_other; S_all; F; X_f; D_e; n_target; n_all; residual_homogeneity; X_component_event; A_target; all_event_original_entitlement_IDs; actual_component_work_per_original; w_target_e_c; native_one_over_n_event_share; d_remaining | S; R_h; X_target; F_complete_target | ghg-product-standard |
| transport_capital | road_freight | D_v_b=sum_actual_segments(km*theta_b_segment)；X_vcap_b=B_vcap*D_v_b/L_v。X_rcap_b=sum_roadsegments(B_rcap_r*D_r_b/L_r)。X_vm_b=sum_distance_scheduled_components(B_vm_m*D_vm_b/D_vm_all)；X_rm_b=sum_time_weather_fixed_roadcomponents(B_rm_r*D_rm_b/D_rm_all)。全部分子/分母距离匹配确切车辆/道路分段/配置/覆盖或寿命，包含全部用户及已分配连接段；不得第二次乘运行份额。其他磨损机制资源在实际已审查组件特定扩展前保持不完整。V_transport=X_operating+X_vcap+X_rcap+X_vm+X_rm；仅本征载货路段tkm为正时F_transport=V_transport/A_trip。 上述整资源资本／维护公式为互斥完整来源归属。若先移除同组件独立直接覆盖切片，须按 direct_residual 用有据剩余目标／全部用户距离作剩余公式并仅加一次直接向量；完整原 L_v/L_r 保留审计总量。不扣直接资本又将覆盖距离留剩余需求，也不对完成 X 再普通分配。 | cp_services; actual_segment_km; theta_b_segment; B_vcap; L_v; B_rcap_r; D_r_b; L_r; B_vm_m; D_vm_b; D_vm_all; B_rm_r; D_rm_b; D_rm_all; X_operating; A_trip; disjoint_pool_IDs; capital_remaining_target_all_distance; covered_work_capacity_scope | D_v_b; X_vcap_b; X_rcap_b; X_vm_b; X_rm_b; V_transport; F_transport | ghg-product-standard |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| identity | 所有清单行 | UUID 须有实际官方直读记录，并匹配身份/类型/属性/单位/状态/环境介质及适用对象。包括 sale_service 在内的每个具体行在完成该核查前均未绑定；名称/搜索命中不是绑定。历史物品数量/数量支持仅证明计数单位，并非实时批准。保留逐行补齐收据，且不得替换为未经验证的 UUID。 | 官方直读负载哈希/状态及确切字段比较；未解决登记 |
| coverage | 所有清单行 | 每个实际门槛/组件/受益者及强制义务均须有受支持的采集/计算证据、原始单位/条件及完整合同源。缺失须标记不完整，附责任人/行动/日期；额定值、价格、历史案例、普通供应商平均值或未观察到事件均不得填补。按各贡献分别报告秤/电表、配置 BOM、提供商覆盖、剩余寿命及源分配的不确定性，采用保守界限/敏感性分析；不得虚构数值不确定性因子。 | 签署完整性/重叠矩阵、源版本、校准及有界情景记录 |
| bilingual | 全部规范及清单字段 | 英中须保持类别、门槛、确切本征表达式/单位及编号，以及全部条件/否定/例外、库存/履约/失败/余量/寿命/处理规则和每项来源用途。翻译人读属性名及说明，保留控制词及符号。作者对齐不代表独立科学、翻译或发布批准。 | 全单元格/卡片投影与配对审计；来源原始件及作者语义回读 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 |
| --- | --- | --- |
| admission | 全部前景过程 | 缺少实际同步下送料牙/机针/交替压脚平缝机构、完整BOM/材料/附件、装配/试缝门槛、单/双针/臂分层、无产能/寿命等同声明、货物44621纳入及原始面对面约束接受/最终自用非转售证据时拒绝准入；远程订金/预订后到场取货仍排除。历史来源不替代私有实际交易证据。 |
| balance | 全部前景过程 | 要求Q>0及唯一留存e/p、O/P不相交和Q/W/L/C/T/K/J互斥终点，O+P=Q+W+L+C+T+K+J；K须有同所有人资本实物/会计分离和完整一次资源延续，J须有实际非参考用途/接收者及完整向量，不得设为Q/W/L或无负担。货币退款本身不建立实物退回或删除仍留存履约。 |
| no_overlap | 全部前景过程 | 要求完整工厂/零售/服务/资产/废物组件归属及源版本台账；直接资源在余量池之外，终端/远程完整后才扣库存，不得重复上游/已含包装/燃料/资本/部件/处理，并修正先前寿命受益者。 |
| completion | 全部前景过程 | 要求工厂预承诺活动/阶段本征数据及完整按件/按kg换算、运输五互斥池/同单位连接份额/全部用户寿命维护分母、支付组件动态/基底/容量/空闲/精确事件集合、废物实物状态/U/H/原始E0及零新增进入时原始受益者修正、最终处理。缺遥测/同质性/实际已审查磨损机制/源覆盖/身份均保持不完整，报告检查/跳过/发现/完整性，不得靠普通段落或未来选择补齐。 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 归属型展会零售销售服务；含实际完整配置上游制造和全部卖方责任资源 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 在相同配置/渠道/门槛/期间/地域披露下归属一个最终留存履约；完整机器生命周期研究须另加后续阶段 |
| excluded_use | 跨产能/寿命功能等同；整叶覆盖；批发/远程/商店准入；品牌因子；减排/符合性/科学批准声明 |
| required_metadata | 配置/BOM/实际材料及附件；e/p/买方用途/原始渠道；期间/地域；供应源门槛与源版本；库存/资源/组件/全部受益者/寿命/废物闭合 |
| required_quality_disclosure | 全部实测/计算/缺失；UUID未核实；分配/覆盖/生命周期预测及修正；不确定性；边界外阶段 |
| update_trigger | 配置/供应者/渠道/合同/组件/寿命预测/废物方法/源版本变化，或新退回/索赔/损失及补齐身份 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc30-62488 | official_guidance | UNSD CPC3.0 subclass62488 https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62488 | 明确纳入的货物组，包括 446；仅较窄映射语境，不使全部机器准入。 |
| unsd-cpc30-44621 | official_guidance | UNSD CPC3.0 subclass44621 https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/44621 | 除家用和书籍装订外的缝纫机；须依据实际货物分类，不得仅看宣传用途。 |
| unsd-cpc30-624 | official_guidance | UNSD CPC3.0 group624 https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | 摊位/面对面无店铺渠道语境；不证明任何原始交易。 |
| nc-industrial-workstation | handbook | NC Carpet Binding, NC6 product configuration https://www.n-ccarpet.com/index.php?route=product/product&product_id=373 | 完整伺服电机工作站、安装/随附组件及交付前试缝案例；全部数值为案例规格，不是默认值。 |
| juki-industrial-lockstitch | handbook | JUKI DNU-1541 series manufacturer brochure https://juki.com/pub/media/wysiwyg/products/DNU-1541_catalog.pdf | 独立工业同步综合送料平缝类别/配置证据；仅机头数值不得作为完整工作站活动或质量。 |
| nc-show-original-offer | handbook | Mal Maher, supplier-authored original discussion, Juki 1508NH Sewing Machine https://forum.thehogring.com/discussion/27/juki-1508nh-sewing-machine/p1 | 供应商第一人称要约明确针对 SEMA 现场购买机器；完整上下文也提供远程下单。要约为历史渠道证据，不是通用交易或 LCI 默认值。 |
| hogring-show-user-case | literature | The Hog Ring, Outside Van Wins an NC Sewing Machine!, 9 January2019 https://thehogring.com/2019/01/09/outside-van-wins-an-nc-sewing-machine/ | 同期具名工作室用户 NC11 购买/使用及展会资格案例；属于报道引语，不是私人发票核实或通用买方角色证明。 |
| ghg-product-standard | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard, 2011, chapters7-10 https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 完整性、原始数据及细分/物理分配原则。确切队列/合同/驱动方法为 PCR 自定前景方法，不是引用来源因子。 |
