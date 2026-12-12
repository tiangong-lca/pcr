---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-articles-of-clothing-articles-of-fur-and-cloth-039bb51b
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 新成品针织T恤的市集摊位零售服务

## 1. 范围与适用性

本可复用类别涵盖有人值守市集摊位向最终用户面对面供应的新成品针织T恤。素色及印花、不同纤维及混纺、尺码和设计均可纳入，但必须记录实际配置；不设置品牌、纤维比例、颜色或尺码门槛。T恤是完整可穿着的上身服装，不是面料、纱线、制衣服务或配饰组合。成品状态将零售与针织、裁剪、缝制和印花分开；摊位渠道将本服务与商店和互联网零售分开。格林尼治市集原件证明真实摊位销售印花棉T恤，不代表通用规格或实测清单。下列公式均为未来前景采集要求。

排除二手或翻新服装、毛皮、背心、其他服装和配饰；批发、固定商店、互联网或邮购、自动售货及上门销售；零售商洗涤、印花、修补或改衣。实际发生这些作业时，应先扩展并审查方法，不能省略其负荷。最终保留交付之后的消费者出行、穿着、洗涤和家庭最终处置在本服务边界外。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-articles-of-clothing-articles-of-fur-and-cloth-039bb51b |
| classification_refs | CPC 3.0 62433; narrower |
| covered_products | 新成品针织T恤的市集摊位零售服务 |
| excluded_products | 排除二手或翻新服装、毛皮、背心、其他服装和配饰；批发、固定商店、互联网或邮购、自动售货及上门销售；零售商洗涤、印花、修补或改衣。实际发生这些作业时，应先扩展并审查方法，不能省略其负荷。最终保留交付之后的消费者出行、穿着、洗涤和家庭最终处置在本服务边界外。 |
| representative_product | 一件实际g配置的成品针织T恤；无品牌准入条件 |
| production_route | 供应商成品发运→可追责的实际仓储及公路货运→有人值守摊位→合格交付及索赔结案 |
| market_state | 新、完整、可穿着成品服装；记录实际组成、印花及尺码 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 新成品针织T恤的市集摊位零售服务 |
| How much | 一项新合格T恤的已履行结案原销售权利e；实物保留件数H_ret另计 |
| How well | 实际g，新合格完整服装在最后交付时验收 |
| How long or cycle | 按b_cohort核对的一个保管及索赔队列；无通用穿着时长 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一项已履行原针织T恤销售权利的市集摊位零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际服装配置g：纤维组成、针织结构、尺码、服装净质量、辅料、实际印花及成品验收；供应商、批次及上游门；摊位及位置、保管与索赔期间；实际包装和支付路径；实物单位ID、最终保留交付权利、来源归属及不确定性。不同配置分别报告；一次服务计数不代表不同尺码或材质具有相同穿着寿命或性能。 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | 物品数量 | Item(s) | 一个已定义服务交付权利；按c_reference计Q，不是金额或千克。 |
| m_native | all inventory rows |  |  | 所有行每参考流；归属队列原生分子仅除以Q一次；c_units保留单位。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 具有完整上游制造的成品供应商发运；可追责零售至索赔及废物结案 |
| starting_condition_role | 含商品的上游接口 |
| product_classification_scope | CPC 3.0 62433; narrower |
| recursive_input_rule | 不递归购入等价零售服务；原退回或库存继承原向量 |
| upstream_dataset_requirement | b_goods; b_source; b_capital; a_pool |
| disclosure | 实际服装配置g：纤维组成、针织结构、尺码、服装净质量、辅料、实际印花及成品验收；供应商、批次及上游门；摊位及位置、保管与索赔期间；实际包装和支付路径；实物单位ID、最终保留交付权利、来源归属及不确定性。不同配置分别报告；一次服务计数不代表不同尺码或材质具有相同穿着寿命或性能。 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_scope | retail | 本可复用类别涵盖有人值守市集摊位向最终用户面对面供应的新成品针织T恤。素色及印花、不同纤维及混纺、尺码和设计均可纳入，但必须记录实际配置；不设置品牌、纤维比例、颜色或尺码门槛。T恤是完整可穿着的上身服装，不是面料、纱线、制衣服务或配饰组合。成品状态将零售与针织、裁剪、缝制和印花分开；摊位渠道将本服务与商店和互联网零售分开。格林尼治市集原件证明真实摊位销售印花棉T恤，不代表通用规格或实测清单。下列公式均为未来前景采集要求。 排除二手或翻新服装、毛皮、背心、其他服装和配饰；批发、固定商店、互联网或邮购、自动售货及上门销售；零售商洗涤、印花、修补或改衣。实际发生这些作业时，应先扩展并审查方法，不能省略其负荷。最终保留交付之后的消费者出行、穿着、洗涤和家庭最终处置在本服务边界外。 | unsd-624; unsd-62433; greenwich-tees; greenwich-stalls |
| b_cohort | retail | 在可追责供应商发运点建立实物库存队列，跟踪仓储、总交付、实物退回、转移、索赔和废物。原始权利e指一项独立约定且已付款或以其他方式有效的原销售义务，要求交付一件新合格T恤；交付前记录e，并将每件原品、替换品或补偿品ID关联至e。Q计实际适用退货及索赔权利解决后，最终履行并结案且至少保留一件合格服装的不同e。同一e下的替换或免费补偿不新增Q，即使原品和替换品均保留。真正独立的原销售须有独立证据的e。H_ret计这些e下最终保留的全部不同合格实物服装，故H_ret可大于Q。不合格保留件设独立状态输出，不增加H_ret或Q。仅退款不改变实物保管或有效权利：有效且已履行e持续存在的善意退款不取消Q。取消或未履行e、仅退回、丢失和销毁商品不进入Q。反复交付不新增e或重复实物ID。要求Q>0，不设默认退货天数。 |  |
| b_goods | garment_in | 纳入实际纤维生产、纺纱、针织、湿整理、裁剪缝制、辅料及实际印花，直至成品供应商发运的服装制造，包括全部资本设备及维护、公用工程、排放和废物。明确来源门和包装归属：服装来源排除另列可拆卸纸箱、薄膜或袋，但包括缝入标签、辅料和印花；不得重复计棉、染料或电力。不允许零负荷购入商品。共享上游来源仅在已有获接受的阶段特定决策合同下准入，该合同必须识别每个共产品阶段、共同输出门、实物输出基准、分配公式、全部受益者及明确审查引用。来源契约执行下文有限层级；记录缺失为实例准入缺口，不留事后任意选择，也不要求新增 PCR 方法。 按 GHG Product 第9章，先细分并直归实际阶段操作。物理份额须有独立审查的来源特定因果资源／产出方程或受控证据、完整全部产出数量／状态／功能、适用工况及固定公式，并对每项产出及购买者一致；仅干质量相同不证明因果（含棉纤维／籽实）。剩余不可分异功能池若固有无法建立或使用代表性物理分配依据，则对整个共同剩余池执行经济分配：X_j=Direct_j+R*q_j*p_j/sum_all(q*p)。用共同关口独立实测有用产量及匹配生产年度十二个月数量加权净出关口单位价值，统一币种／基准日期，必要时有据扣后续成本。直接操作单列，不能把共同受益者从分母移除。废物／处置费／假想避免产出不获分母价值或抵扣。可取得物理记录或 q／价格缺失不能触发经济回退。来源工程师／保管人与独立审查者在准入前记录物理可用／不适用、实际一手记录及唯一固定来源版本／有效期决策，不是供方菜单。核清全部产出／组件向量，保留来源不确定性／敏感性。每个上游分支均用互斥原成品／在制／其他转出集合及匹配关口／状态／版本核 V_dispatch_stage=V_open_stage+V_current_stage-V_close_stage-V_WIP_stage-V_transfer_stage。仅同实际产出的本征 D_dispatch_stage>0 除该发运向量；最终服装来源 D 是同批实际发运成品独立计数，不是全部生产量或最终 Q。保留预先承诺活动的失败／返工／准备及全部原库存／来源修正；不能将整生产向量除较小发运件数，不能由变化零售湿重估库存。 各经济关口全部实际有用产量 q_j 非负，已核实同关口价值非负；真实零价有用产出仍明确保留在产出／价值登记中，采用其实际零份额，不遗漏身份或库存。负价处置按实际废物／处理责任分类，绝非有用产出信用或负分母；未决负值仍为分类／估值缺证。R=0 时保留直接向量而不计算经济分数。R>0 且完整匹配关口总价值非正或未知时，保留共同池绝对责任并判分配不完整；不编造价格／等份、不删产出、不换方法。 | ghg-product-allocation |
| b_source | all inputs | 每个供应商或自营作业实例必须识别对象、状态及组成、起止门、地域及期间、原生输出A、完整资源向量B、分母和确切包含组件及阶段。B包括适用的能源、水、材料、资本制造维护和报废、直接排放及废物处理。纳入设置、空闲、失败销售、退货和索赔作业。来源文件结合资产、仪表及合同检查证明发生或未发生；记录缺失属于未知而非零。出现未列能源载体、清洁化学品、包装、释放或作业时，必须先增列具体原子卡及协议。货币手续费不是实物输入。 |  |
| b_capital | space rack hanger terminal | 本地组件为摊位空间、遮棚及桌台、服装架、衣架和终端。摊位空间行负责遮棚、桌台及土地；已核验的摊位整体合同也可负责明确识别的服装架、衣架或终端组件。仅抑制对应组件、位置和时间已被包含的独立行贡献，保留每项未覆盖贡献。不得为强制分资产而拆分已核验整体合同。仓储按b_storage独立有界，不隐含于摊位空间。每组件k具有寿命B_k及全用户寿命D_k：空间用占用m2*h，各服装架、衣架、终端用占用h，对全部受益者求和。B_k包括制造、维护、处置及完整空闲、设置、待机资源；未占用负荷分给全部占用用户，不删除。记录实测寿命或附敏感性的有依据寿命估计。每项资源采用a_pool的直接、剩余或已归属路径；零使用但可归属资源采用绝对X/Q。不同资产同期使用不是重复归属。 |  |
| b_storage | storage | 有仓储时，从每次商户控制库存入库至提取，包括夜间、未售或退回库存和索赔保管；须有确切场地及时间戳。原生A_storage为占用地面m2*h，记录货架高度及配置以供比较。有界B包括仓库建筑、货架、土地资本、维护、照明、环境控制及安防运行资源及归属仓储的清洁及废物；来源须识别所有已含组件和实际条件。寿命资本用全用户完整寿命占用m2*h；运行期间池在去除直接计量或指定切片后按全用户占用m2*h分配。按a_pool保留完整空闲、设置及空置空间负荷，零活动可归属资源用绝对X/Q。仅按匹配位置和时间从其他行移除确切被仓储包含的电力、货架或操作组件；摊位资产仍独立。不将未知来源视为零。 |  |
| b_waste | waste rows | 按c_waste分别记录产生W、外部流入I_w（不含接收者退回）、总外运G_w、接收者退回R_w、首次入链E_w、转化输入输出、库存及已完成阶段。同一完整链按谱系首次入链只计一次；该链内拒收、再次外运或已分离后代不新增整链进入。确切B声明包括的成功、部分和失败阶段。只有文件证明某失败组件或阶段资源未含于B时才另加绝对X/Q，否则已经由B负责。实物废物卡携带质量；处理输入原生量为E_w/Q千克，仅由资源规则应用匹配B/A。已核验完整T恤载体可按实际纤维、印花、辅料组成保持完整。实物拆分时取消母体贡献并建立实测子载体，不重复计同一载体或内含物。须追踪全部最终去向和阶段归属；库存或去向未解决则不完整。仅保管转移不能证明处理完成：完整链报告仍须最终处理或去向回执和所有实际阶段资源。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 新成品针织T恤的市集摊位零售服务 | required | 合格有人值守摊位队列 | foreground | retail_service |

### 过程：新成品针织T恤的市集摊位零售服务 (`retail`)

#### 输入

##### 产品流

###### 新成品针织T恤 (`garment_in`)

每个计数单位为一件完整可穿着服装；采用实际纤维、印花、辅料配置g及供应商发运门。原客户退回属于内部移动，不额外计购入服装。

- 选定流：新成品针织T恤
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_stock`

###### 低压电力 (`electricity`)

零售照明及终端用电，仅在未被有界供应商来源包含时列入；包含待机和设置。

- 选定流：低压电力
- 流属性/单位：能量 / kWh
- 数量规则：K_e / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_meter`

###### 库存仓储服务（`storage`）

按b_storage独立记录实际库存占用的仓储服务；与摊位空间区别，已包含组件按位置和时间唯一归属。

- 选定流：成品针织T恤库存仓储服务
- 流属性/单位：面积时间 / m2*h
- 数量规则：A_i / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_storage`

###### 瓦楞纸板箱 (`carton`)

按实际发生条件纳入；记录确切等级、胶粘剂、涂层及组成。纳入制造至发运上游；不得与服装来源包装重复。未列材料须增设原子卡。

实际消耗材料归属千克/Q；采用cp_pack及c_pack。

- 选定流：瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：P_i / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_pack`

###### 低密度聚乙烯包装薄膜 (`film`)

按实际发生条件纳入；记录确切等级、胶粘剂、涂层及组成。纳入制造至发运上游；不得与服装来源包装重复。未列材料须增设原子卡。

实际消耗材料归属千克/Q；采用cp_pack及c_pack。

- 选定流：低密度聚乙烯包装薄膜
- 流属性/单位：质量 / kg
- 数量规则：P_i / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_pack`

###### 牛皮纸手提袋 (`bag`)

按实际发生条件纳入；记录确切等级、胶粘剂、涂层及组成。纳入制造至发运上游；不得与服装来源包装重复。未列材料须增设原子卡。

实际消耗材料归属千克/Q；采用cp_pack及c_pack。

- 选定流：牛皮纸手提袋
- 流属性/单位：质量 / kg
- 数量规则：P_i / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_pack`

###### 有人值守市集摊位空间供应 (`space`)

摊位空间供应仅含已识别遮棚、桌台及土地，除非已核验整体合同明确含具名服装架、衣架或终端组件。仅抑制已覆盖切片的对应独立贡献；保留已核验整体合同和全部未覆盖组件。b_capital确定寿命及全用户基准。

- 选定流：有人值守市集摊位空间供应
- 流属性/单位：面积时间 / m2*h
- 数量规则：A_i / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_asset`

###### 服装展示架供应 (`rack`)

一项实际结构及占用的服装展示架组件。仅同一架、位置和时间已经含于摊位空间或仓储来源时抑制其独立贡献，否则保留。

- 选定流：服装展示架供应
- 流属性/单位：时间 / h
- 数量规则：A_i / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_asset`

###### 服装衣架供应 (`hanger`)

一项实际材质及占用衣架小时的衣架组件。仅抑制已包含于摊位或仓储合同的确切衣架、位置和时间贡献，不抑制无关展示资产。

- 选定流：服装衣架供应
- 流属性/单位：时间 / h
- 数量规则：A_i / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_asset`

###### 支付终端供应 (`terminal`)

一项实际配置及占用时间的本地支付终端组件。仅摊位来源已包含本确切组件时抑制其独立贡献。远程支付排除本地终端；独立计量本地电力不是终端资本。

- 选定流：支付终端供应
- 流属性/单位：时间 / h
- 数量规则：A_i / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_asset`

###### 零售人员作业 (`staff`)

收货、设置、销售、包装、盘点、索赔和废物交接。人员时间作为活动记录，披露作业工具、能源及通勤合同范围；排除工作之外的家庭营养及私人生活，不得虚构。人员作业来源排除已另列资产或电力。

- 选定流：零售人员作业
- 流属性/单位：时间 / h
- 数量规则：H_staff / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_work`

###### 零售库存公路货运 (`road_transport`)

包括供应商发运至摊位或仓库及商户退回运输；废物链运输归处理。实际货物毛质量包括包装；不含消费者出行。

- 选定流：零售库存公路货运
- 流属性/单位：质量长度 / t*km
- 数量规则：A_road / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_transport`

###### 银行卡支付授权与结算服务 (`payment`)

有银行卡支付时纳入。每项是指定类型的一次已标识请求：授权、结算、退款或失败重试，分别建实例。供应商门包括网络及数据中心运行、资本、能源和废物；排除本地终端及本地电力。金额不是事件数；现金支付不证明行政作业为零。

- 选定流：银行卡支付授权与结算服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：C_event / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_payment`

###### 废弃完整针织T恤的完整链处理 (`treatment_tee`)

每个实际载体及其状态及接收链ID采用一份处理合同。原生千克为首次入链载体质量，不是净排出量或每次重新交付量。B含收集、运输、实际阶段、过程能源、材料及资本和最终残余物及排放；不含原服装制造。

- 选定流：废弃完整针织T恤的完整链处理
- 流属性/单位：质量 / kg
- 数量规则：E_w / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`

###### 废弃瓦楞纸板箱的完整链处理 (`treatment_cardboard`)

每个实际载体及其状态及接收链ID采用一份处理合同。原生千克为首次入链载体质量，不是净排出量或每次重新交付量。B含收集、运输、实际阶段、过程能源、材料及资本和最终残余物及排放；不含原服装制造。

- 选定流：废弃瓦楞纸板箱的完整链处理
- 流属性/单位：质量 / kg
- 数量规则：E_w / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`

###### 废弃低密度聚乙烯薄膜的完整链处理 (`treatment_ldpe`)

每个实际载体及其状态及接收链ID采用一份处理合同。原生千克为首次入链载体质量，不是净排出量或每次重新交付量。B含收集、运输、实际阶段、过程能源、材料及资本和最终残余物及排放；不含原服装制造。

- 选定流：废弃低密度聚乙烯薄膜的完整链处理
- 流属性/单位：质量 / kg
- 数量规则：E_w / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`

###### 废弃牛皮纸袋的完整链处理 (`treatment_paperbag`)

每个实际载体及其状态及接收链ID采用一份处理合同。原生千克为首次入链载体质量，不是净排出量或每次重新交付量。B含收集、运输、实际阶段、过程能源、材料及资本和最终残余物及排放；不含原服装制造。

- 选定流：废弃牛皮纸袋的完整链处理
- 流属性/单位：质量 / kg
- 数量规则：E_w / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 一项已履行原针织T恤销售权利的市集摊位零售服务 (`retail_service`)

按b_cohort履行并结案的一项原销售权利e；关联e的替换或免费补偿不新增服务输出。

- 选定流：一项已履行原针织T恤销售权利的市集摊位零售服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_stock`

###### 最终保留新成品针织T恤 (`garment_delivered`)

已结案原权利下全部最终保留合格实物服装，包括原品与保留替换或免费补偿品均留下的情况。数量H_ret/Q可超过一；不独立分配共产品或重复计制造。不合格保留件须独立状态输出。

- 选定流：最终保留新成品针织T恤
- 流属性/单位：物品数量 / Item(s)
- 数量规则：H_ret / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_stock`

##### 废物流

###### 废弃完整针织T恤 (`waste_tee`)

按实际载体发生条件纳入，称量收到状态质量并记录组成及状态及接收者路径；不设产品材料抵扣，不重复计包含材料。

(G_w-R_w)/Q；产生量及待处理库存按c_waste另行核对。

- 选定流：废弃完整针织T恤
- 流属性/单位：质量 / kg
- 数量规则：(G_w - R_w) / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`

###### 废弃瓦楞纸板箱 (`waste_cardboard`)

按实际载体发生条件纳入，称量收到状态质量并记录组成及状态及接收者路径；不设产品材料抵扣，不重复计包含材料。

(G_w-R_w)/Q；产生量及待处理库存按c_waste另行核对。

- 选定流：废弃瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：(G_w - R_w) / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`

###### 废弃低密度聚乙烯薄膜 (`waste_ldpe`)

按实际载体发生条件纳入，称量收到状态质量并记录组成及状态及接收者路径；不设产品材料抵扣，不重复计包含材料。

(G_w-R_w)/Q；产生量及待处理库存按c_waste另行核对。

- 选定流：废弃低密度聚乙烯薄膜
- 流属性/单位：质量 / kg
- 数量规则：(G_w - R_w) / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`

###### 废弃牛皮纸袋 (`waste_paperbag`)

按实际载体发生条件纳入，称量收到状态质量并记录组成及状态及接收者路径；不设产品材料抵扣，不重复计包含材料。

(G_w-R_w)/Q；产生量及待处理库存按c_waste另行核对。

- 选定流：废弃牛皮纸袋
- 流属性/单位：质量 / kg
- 数量规则：(G_w - R_w) / Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`

##### 基本流

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_pool | shared resources | 优先采用可直接追踪的绝对资源X_direct。每个组件或资源池使用R=B-sum(X_direct,全部受益者)；X_target=X_direct,target+R*d_target/sum(d_all)。直接与剩余分配在资源切片层面互斥，份额合计为一。已经归属的X_target直接使用，不再分配。X_target/Q仅归一化一次。人员用计时任务分钟，空间用占用面积时间，架／衣架／本地终端资产分别用占用小时；商户共享电力先分表，剩余设备使用按全部用户独立实测负荷乘时间分配。面积时间仅用于同电路／期间有证据均匀的共享照明，不能泛用于终端或设备负荷；每个分母涵盖全部产品类别和使用者。这些零售服务／组件池不按收入分配、不给抵扣、不省略空闲或失败销售负荷；固有非物理可分的上游共同生产池由 b_goods 单独规定。 逐组件以独立实测同组件覆盖原生需求配对移除直接资源：d_remaining=d_total-d_covered。已完全覆盖范围同时移出剩余资源及需求，部分直接范围仅保留未匹配作业／容量；已直计作业仍用独立共享基础／资本时保留其独立剩余驱动。a_pool/a_payment/b_storage 剩余公式中的 d 均为这些剩余驱动，不是全部原始事件。资源量或其费用份额不能证明覆盖物理需求。保留完整总量／直接凭证、全部用户、失败／闲置及来源版本；剩余为正而剩余分母零／未知时，保留绝对量并判不完整。 |  |
| a_transport | road_transport | 商户负责供应商发运至全部可追责仓库、摊位及退回门的货运；处理合同独占其废物运输。承运人B覆盖同一封闭巡回全部载货、空载及空闲路段、车辆制造维护处置、运行燃料或电力及排放。每个实际车辆组件的完整寿命资本及维护向量按实际巡回车公里除以全用户寿命车公里分配；包括空载公里，完整日历空闲及待机负荷保留在寿命分子。有依据寿命估计须做敏感性。对巡回运行及归属资本池先去除直接资源切片：R=B-sum(X_direct,全部)；A_target=sum(目标货物毛千克*载货公里/1000)；X_target=X_direct,target+R*A_remaining_target/sum(A_remaining_all)，A_remaining 仅为尚未直接覆盖的实测同组件货物作业。本征 A_target 仍为 Factor=X_target/A_target 中独立实测完整目标 tkm。A_all涵盖设备及其他使用者全部货物。匹配确切已含运输或组件切片，不额外列已覆盖车辆或燃料。已归属X原样用X/Q。A_target>0时可用Factor=X_target/A_target及Factor*(A_target/Q)；零活动但可归属行程用绝对X/Q，不虚构吨公里或删负荷。 道路路段资源由承运人B内确切道路基础设施来源负责，不隐含于车辆制造。对每个实际经过路段s识别道路主管机构或供应商、实物范围、建造及土地、维护及更新和报废资源向量B_s、寿命及全用户交通台账。寿命资本和维护采用同一完整寿命内该路段全部车辆类别及使用者的实际车公里总和，包括载货及空载通过；全部封闭或空闲资源保留在B_s。运行期间资源采用该期间同一路段全用户车公里。不假设道路因子、荷载等效因子，不省略客运或非目标使用者。每个路段池先扣除全部可直接追踪用户切片：R_s=B_s-sum(Direct_s,全部)；X_s,tour=Direct_s,tour+R_s*v_remaining,s,tour/sum(v_remaining,s,all)，采用配对直接覆盖范围扣除后的同组件剩余车公里；完整实际车公里仍为实物交通记录。已归属X_s,tour保持不变；零交通但有证据可归属资源用绝对X/Q，不虚构分母。在巡回货物分配前将X_s,tour加入巡回资源B且仅一次；已核验承运人来源如已含同一路段和资源期间，则不重复添加。取得实测寿命和交通或附不确定性与敏感性的有依据书面估计；路段归属、寿命、维护覆盖或全用户驱动量不可获得时，货运来源准入保持不完整。 |  |
| a_payment | payment | 分开远程供应商组件及事件类型：处理器和机箱（排除独立列出的内存及磁盘）用CPU核小时；内存硬件用GB*h；持久存储用占用GB*h；网络硬件用传输字节；设施资本用设备占用m2*h。每个资本分子包括完整寿命制造、维护、更换及报废和空闲及设置；分母为该寿命全用户同一原生驱动量。组件运行池保留完整期间空闲及设置能源及其他资源；先去可直接追踪切片，再按a_pool采用同组件全用户剩余驱动份额。不得将不同CPU、内存、存储或网络单位相加作为一个分母。将每个实际目标分类请求 ID 映射到其物理归属组件向量，仅将这些向量汇总为 X_type_target。同一目标请求集合独立计 C_event_target；计数为正时唯一因子为 F_type_target=X_type_target/C_event_target。全提供方 B_type/A_type 仅作对账诊断，不能作为目标 X 的分母或再次乘目标／事件份额。已归属事件向量保留X/Q；零事件可归属失败或设置向量用X/Q。已核验整体供应商来源如具备完整不重叠组件核算可保留整体；不得已计零件再加整机。本地终端及电力在远程来源外。 |  |
| a_goods | garment_in | 追踪原服装ID、原制造及已累计保管向量。V_available=V_opening+V_external+V_incurred；V_service=V_available-V_T，其中T为期末库存转移T_close和其他供应商或商户转移T_other的互斥并集。每个转出ID携带其原商品向量及直至转移门累计归属的仓储、操作及运输向量；后续接收者原样继承。不得重复扣T，V_incurred已在输入行表示时不得再次相加。原客户退回属内部移动，不是新上游商品。N=O+I-T_count为原服装净消耗件数；以原ID向量确定上游负荷，不以统一平均替代不同g。保留、废弃、丢失和不合格商品均保持核算。捐赠、退回或回收不给避免生产抵扣。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | garment_in; retail_service; garment_delivered | foreground_record | 物品ID；g；O；I；G；R；T；Q；损失；废物；验收；交付权利；日期；原权利e及关联原品、替换或补偿ID；H_ret；T_close、T_other及C_hold；原始及累计保管向量。执行修订后的c_reference、c_stock及a_goods。; stage_gate; all_output_function_state_quantity; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; all_output_gate_values; matched_price_year_currency; allocation_reviewer_decision; allocation_valid_from_to; source_version; V_open_stage; V_current_stage; V_close_stage; V_WIP_stage; V_transfer_stage; V_dispatch_stage; D_dispatch_stage; original_stock_dispatch_IDs; economic_output_quantity_nonnegative; useful_zero_price_register; negative_value_classification; economic_total_gate_value; zero_residual_no_division | 商户逐次记录收货、扫描或计数、交付、实物退回和最终去向；按完整服装计数，校准秤测实际净质量，保存纤维、印花、物料清单及供应商门记录；单独记录货币退款。 c_reference及c_stock；每参考流 原权利e及关联原品、替换或补偿ID；H_ret；T_close、T_other及C_hold；原始及累计保管向量。执行修订后的c_reference、c_stock及a_goods。 | Item(s); kg | 每事件及期初、期末盘点；完整库存和索赔队列 | 完整标识队列及适用时的寿命 | 商户及实际合同供应商 | 每参考流 | 负责所有者；原记录及哈希；校准；按q_collection核对与不确定性 |
| cp_meter | retail | electricity | foreground_record | 仪表ID；组件；时间戳；期初末千瓦时；全用户匹配设备负荷时间及均匀照明面积小时；直接切片; target_native_A; target_source_X; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; component_source_version; measured_device_load_time; uniform_lighting_evidence | 商户每个营业或待机期间读取经校准分表；核对账单，设备额定值不作为消耗替代；计量消耗缺失保持不完整，并核对供应商包含台账。 a_pool；归属千瓦时/Q，每参考流 | kWh | 每场及结案；完整设置和空闲覆盖 | 完整标识队列及适用时的寿命 | 商户及实际合同供应商 | 每参考流 | 负责所有者；原记录及哈希；校准；按q_collection核对与不确定性 |
| cp_pack | retail | carton; film; bag | foreground_record | 材料等级；原包装ID；皮重；期初；收货；期末；转出；废物 | 商户逐批以校准秤称量可分离的各材质包装；计复用次数但不重复购入原件；核对供应商包装包含和库存。 c_pack；归属千克/Q，每参考流 | kg | 每批、每次使用及处置；完整队列 | 完整标识队列及适用时的寿命 | 商户及实际合同供应商 | 每参考流 | 负责所有者；原记录及哈希；校准；按q_collection核对与不确定性 |
| cp_storage | retail | storage | foreground_record | 场地和组件ID；入库及出库时间；占用m2；全部用户面积小时；全寿命B_k和D_k；期间B；直接切片；空闲；实际环境条件; target_native_A; target_source_X; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; component_source_version | 仓储所有者在每次入出库及占用变化测地面面积并记录时间；保留场地图、校准尺寸和计时、库存ID、运营仪表及资产记录；按b_storage及a_pool核对原生A_i与组件归属，实际寿命或有依据估计须敏感性 | m2*h | 每次入出库、占用或条件变化 | 完整队列及完整适用寿命 | 具名实际仓库及所有者 | 每参考流 | 所有者签名；原件及哈希；校准；全用户分母；源门；不确定性 |
| cp_asset | retail | space; rack; hanger; terminal | foreground_record | 资产或组件ID；结构；占用面积时间；全用户寿命驱动量；寿命；空闲；维护；B_k；D_k; target_native_A; target_source_X; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; component_source_version | 所有者保存资产登记及分时占用日志、实测尺寸和计时、退役或维修证据与来源组件归属；采用实际完整寿命或带敏感性的有依据寿命估计。 b_capital及a_pool；归属A_target/Q，每参考流 | m2*h; h | 每场、维修及寿命修订；完整资产寿命 | 完整标识队列及适用时的寿命 | 商户及实际合同供应商 | 每参考流 | 负责所有者；原记录及哈希；校准；按q_collection核对与不确定性 |
| cp_work | retail | staff | foreground_record | 人员ID；任务；起止；受益者；设置及空闲；作业来源资源; target_native_A; target_source_X; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; component_source_version | 商户以实际任务日志记录人时，包括未售库存及索赔；负责人核对排班小时及工具、能源、合同通勤归属。 a_pool；归属人时/Q，每参考流 | h | 每任务及班次；完整队列 | 完整标识队列及适用时的寿命 | 商户及实际合同供应商 | 每参考流 | 负责所有者；原记录及哈希；校准；按q_collection核对与不确定性 |
| cp_transport | retail | road_transport | foreground_record | 巡回及路段ID；全部货物毛千克；公里；载货/空载状态；燃料及资源向量；直接分配；受益者；车辆及组件寿命公里、全用户巡回公里、空闲及设置资源及匹配自营或合同边界；执行a_transport，不采用未测距离估计。 道路路段ID及范围；主管机构或供应商及来源哈希；建造、土地、维护、更新和报废范围；路段寿命；全部用户车辆类别、寿命及运行期间载货和空载车公里；直接切片；来源已含道路期间；不确定性及敏感性。; target_native_A; target_source_X; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; component_source_version; A_remaining_target; A_remaining_all; v_remaining_tour; v_remaining_all | 承运人提供经校准重量、里程或GPS路径记录及资源合同；所有者核对每次出发及返回，包括空载与失败行程；不接受距离代理；匹配路径距离缺失保持不完整。 a_transport；A_target/Q或追踪X_target/Q，每参考流 车辆及组件寿命公里、全用户巡回公里、空闲及设置资源及匹配自营或合同边界；执行a_transport，不采用未测距离估计。 承运人和道路来源所有者将每个GPS或里程路段匹配到实际道路段及来源覆盖；取得路段生命周期和全用户交通记录，采用a_transport路段公式，并在货物分配前核对已含道路贡献。道路证据缺失保持不完整。 | t*km | 每个封闭巡回；全部可追责运输 | 完整标识队列及适用时的寿命 | 商户及实际合同供应商 | 每参考流 | 负责所有者；原记录及哈希；校准；按q_collection核对与不确定性 |
| cp_payment | retail | payment | foreground_record | 请求ID；类型；时间戳；结果；供应商；原生事件分母；B；终端边界；组件ID、CPU核小时、内存及存储GB*h、网络字节、设施m2*h、全用户期间及寿命分母、直接切片及来源已含组件；目标 F_type_target=X_type_target/C_event_target 前执行 a_payment。; target_native_A; target_source_X; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; component_source_version; target_request_IDs; C_event_target; X_type_target; F_type_target | 商户导出包含失败或冲正请求的事件日志；供应商提供确切类型服务资源和分母；核对支付台账，不将费用换算事件。 c_service；分类事件/Q，每参考流 组件ID、CPU核小时、内存及存储GB*h、网络字节、设施m2*h、全用户期间及寿命分母、直接切片及来源已含组件；目标 F_type_target=X_type_target/C_event_target 前执行 a_payment。 | Item(s) | 每请求；包括索赔的完整队列 | 完整标识队列及适用时的寿命 | 商户及实际合同供应商 | 每参考流 | 负责所有者；原记录及哈希；校准；按q_collection核对与不确定性 |
| cp_waste | retail | waste_tee; treatment_tee; waste_cardboard; treatment_cardboard; waste_ldpe; treatment_ldpe; waste_paperbag; treatment_paperbag | foreground_record | 载体ID；母子关系；状态及组成；W；G_w；R_w；E_w；库存；阶段ID；接收者；合同B/A；I_w；成对的T_in与T_out；母体取消及子质量；逐一标明物种、介质及方向的实测E_in与E_out；确切链谱系和B已含阶段ID；X_excluded证据；最终去向和期末库存所有者。执行c_waste及b_waste。; carrier_state_compatibility; net_direction; exact_inward_outward_IDs | 商户在产生及各次交接用校准秤称量实际载体；接收者确认退回、验收及已完成阶段；保存联单和处理资源边界至最终结案。 c_waste及b_waste；载体和服务量/Q，每参考流 I_w；成对的T_in与T_out；母体取消及子质量；逐一标明物种、介质及方向的实测E_in与E_out；确切链谱系和B已含阶段ID；X_excluded证据；最终去向和期末库存所有者。执行c_waste及b_waste。 | kg | 每次产生、发运、退回及阶段；直至结案 | 完整标识队列及适用时的寿命 | 商户及实际合同供应商 | 每参考流 | 负责所有者；原记录及哈希；校准；按q_collection核对与不确定性 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_reference | retail_service, garment_delivered | Q=按b_cohort履行并结案的不同原权利e数；H_ret=这些e下最终保留合格实物服装不同ID数。参考服务=1 Item(s)；实物伴随量=H_ret/Q。替换或免费补偿ID共用e，不新增Q。 | original entitlement e; linked garment IDs; closure; cp_stock | Q; H_ret; physical companion |  |
| c_stock | garment_in | 逐g：O+I+R=G+T_count+W_count+L+C_hold。T=T_close与T_other的互斥并集；T_count计其不同实物ID。C_hold为仍持有的未解决保管，明确不属于T_close或T_other。结案时C_hold必须为零，或连同相应向量仅一次转入T_close；索赔未解决仍不完整。N=O+I-T_count。G及R为可重复实物移动，Q为权利数，H_ret为合格保留实物数，因此G-R不自动等于Q。原向量及累计保管向量按a_goods处理；不合格保留物须独立状态输出。 | O; I; R; G; T_count; W_count; L; C_hold; original IDs; cp_stock; stage_gate; all_output_function_state_quantity; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; all_output_gate_values; matched_price_year_currency; allocation_reviewer_decision; allocation_valid_from_to; source_version; V_open_stage; V_current_stage; V_close_stage; V_WIP_stage; V_transfer_stage; V_dispatch_stage; D_dispatch_stage; original_stock_dispatch_IDs | N; disjoint physical stock ledger; inherited vectors |  |
| c_pack | carton, film, bag | 消耗材料P=期初+外部新增收货-期末-互斥向外未用转移。按实际材质和组成称量；归属P/Q。交消费者的包装计入P，不是零售废物。原包装退回属内部移动，复用不新增制造。 | opening; receipts; closing; transfers; cp_pack | P; normalized packaging |  |
| c_service | space, storage, rack, hanger, terminal, staff, payment | 每有界实例先按 a_pool/a_payment 及组件资本组装 target_source_X，再独立测同一 target_native_A。target_native_A 为正时，仅 F_target=target_source_X/target_native_A 用于同一本征 a=target_native_A，使 F_target*a/Q=target_source_X/Q。提供方整体 B/A 不能代替该物理归属目标来源。若来源已提供归属X，则改用X/Q。零活动已发生资源保留为追踪X/Q，不重复除算。组件寿命D_k仅替代其资本部分的A。 | B; A; a; X; Q; D_k; cp_asset; cp_storage; cp_work; cp_payment; target_native_A; target_source_X; component_ID; direct_covered_scope; d_covered; d_remaining; all_remaining_beneficiary_drivers; component_source_version; target_request_IDs; C_event_target; X_type_target; F_type_target | normalized service resources |  |
| c_waste | all waste and treatment rows | 逐实物载体及其状态：S_close=S_open+W+I_w+R_w+T_in+E_in-G_w-T_out-E_out。I_w为外部转入且不含R_w；T_in为实测子载体生成或内部转化流入；T_out为母体取消或内部转化流出。配对内部转移在完整台账内相消；W排除已计T_in的子载体生成。E_in与E_out为实际实测外部质量交换，独立识别物种、介质和方向，不作未解释平衡残差。发生流入废物、基本流或子载体时增列确切卡。当前外运卡=(G_w-R_w)/Q；处理原生量=E_w/Q，E_w对原谱系首次入链仅计一次，排除同链再次发运或后代再次进入。处理资源=(B_chain/A_chain)*(E_w/Q)+X_excluded/Q；A_chain为匹配首次入链千克，X_excluded仅含证明不在B_chain内的已发生阶段。记录母子和阶段ID、守恒、验收和最终去向。以有证据去向或明确继承向量且具名下一所有者的库存转移使S_close结清至零；库存、去向或阶段来源未解决则不完整。 所述 G_w-R_w 相减仅限相同已验证载体／配置／状态／单位及声明边界。接收退回状态或组成不同不得净抵。相容净量为负时是准确输入卡的流入废物量，绝非负输出：向外记 max(G_w-R_w,0)/Q，向内记 max(R_w-G_w,0)/Q，保留原总事件记录。不相容状态须按实际向外／向内分别实例化。这些方向规则不改变 E_w、原谱系、一次链资源或另记外部物种交换。 | S_open; W; I_w; R_w; T_in; E_in; G_w; T_out; E_out; E_w; B_chain; A_chain; X_excluded; Q; cp_waste; carrier_state_compatibility; net_direction; exact_inward_outward_IDs | physical waste ledger; native E_w/Q; treatment resources |  |
| c_native | all inventory rows | N为原服装净消耗；K_e为归属原生计量电量；P_i为c_pack中确切包装材质P的归属消耗质量；A_i为归属组件占用活动（空间或仓储m2*h，架或衣架或终端h）；H_staff为归属人时；A_road=a_transport中的A_target，为目标毛货物吨公里；C_event为匹配分类远程请求数。各原生卡为其具名分子/Q；处理为E_w/Q千克，实物保留服装为H_ret/Q件。来源强度仅在资源计算中应用，不将资源向量填作千克或小时或吨公里卡数量。所有符号使用c_reference的同一个Q。 | N; K_e; P_i; A_i; H_staff; A_road; C_event; E_w; H_ret; Q | native card quantities per reference flow |  |
| c_units | all inventory rows | 计数仅指已定义完整服装、服务交付权利或分类支付请求。1000千克=1吨；60分钟=1小时；1千瓦时=3.6兆焦。保留原生分子单位；实际运输毛质量与距离仅乘一次。不从标称尺码推断服装质量，不得无匹配称重将Item(s)换成千克。 | native quantity; recorded unit; actual mass; time; distance | converted native quantity |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | all exchanges | 每个确切实例须验证实物身份、流类型、方向、流属性、单位及适用性；无UUID保持未验证。绑定前取得官方直读响应、原始字节及哈希和回执、当前状态、中英文名称、流属性、单位组及适用的介质与环境区室。相似检索结果不构成绑定。 | 直读记录及回执哈希、实例适用性审查 |
| q_collection | all protocols | 商户为可追责采集所有者；承运人、资产、支付及废物供应商负责来源记录。保存校准、原时间戳、原件及哈希、频率、期间及场地覆盖、全受益者分母和核对；量化测量、抽样和寿命不确定性。未解决的数量、来源边界、分配或去向缺失阻止完整报告。 | 签名采集台账、校准、核对及敏感性 |
| q_absence | conditional rows | 以完整期间资产、合同、库存和事件检查证明服务或材料使用未发生。缺少发票或事件报告不能单独证明环境交换不存在。对相关释放采用已有的配置与条件特定、经验证的方向性界限，覆盖实际操作和仓储时长；或采用已有的特定测量覆盖，识别物种或载体、介质、仪器或方法、检测或不确定性界限及期间。界限不自动等于零，须披露上下界覆盖及敏感性。缺少覆盖保持未知或不完整，不虚构例行实验或实验室工作。发生释放须在完成前设具体原子卡及适用采集方法。服装失重或未观察到损坏均不能证明物种或方向性不存在。 | 观察覆盖、事件记录；必要时增列确切来源方法 |
| q_compare | dataset | 分别报告每g和实际数量组合，不作未经测试的穿着寿命等价。所有发生实例具有完整来源向量且队列核对前，不支持环境结果。候选规则不是运营商实测数据或科学批准。 | 配置台账、完整性声明 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_complete | dataset | 要求Q>0；全部必需限定信息、完整原ID库存及实物退回核对、确切来源门、原生单位及来源准入决定。不将缺失或未知视为零；不得有未解释残差或负剩余分配。 |  |
| v_dedupe | dataset | 跨商品、包装、资产、公用工程、运输、人员、支付和废物审查组件、阶段、位置、期间归属。每实物切片只有一个所有者。检查服装及其内含成分、资产及已含零件、完整处理及子阶段、母体及已分离废物子载体；每实际负荷切片恰计一次。 |  |
| v_ready | dataset | 身份、来源、采集缺口必须明确，并在声称完整实施前解决。双语卡、规则及支持投影须一致。路径、状态、配置、来源归属、退货政策或分配变更须重新审查适用性。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | goods-inclusive retail foreground service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 披露确切来源及实物范围的配置特定摊位服务清单 |
| excluded_use | 穿着寿命比较、其他渠道、零负荷服务、重复添加已含制造 |
| required_metadata | 实际服装配置g：纤维组成、针织结构、尺码、服装净质量、辅料、实际印花及成品验收；供应商、批次及上游门；摊位及位置、保管与索赔期间；实际包装和支付路径；实物单位ID、最终保留交付权利、来源归属及不确定性。不同配置分别报告；一次服务计数不代表不同尺码或材质具有相同穿着寿命或性能。 |
| required_quality_disclosure | 未绑定身份、未测实例、来源准入、完整性及不确定性 |
| update_trigger | g、路径、供应商边界、退货权利、分配或寿命假设变更 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-624 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | 允许市集摊位路径；无数值清单 |
| unsd-62433 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62433 | 服装零售叶；较窄范围，不涵盖全部叶商品 |
| greenwich-tees | web_evidence | https://greenwichmarket.london/guide/detail/department-of-works/ | 仅一手成品印花T恤实例；不泛化棉规格 |
| greenwich-stalls | web_evidence | https://greenwichmarket.london/guide/?zones=market-stalls | 确切商户条目标记market-stalls；周围商店条目不是路径证据 |
| ghg-product-allocation | standard | GHG Protocol 2011 Product Life Cycle Accounting and Reporting Standard，第9章；https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 细分／直归、因果物理依据优先、固有非物理共同关口经济分配及全部产出一致。具体驱动、十二个月窗口及全向量应用是候选 PCR 政策，不是实证验证或法律要求。 |

