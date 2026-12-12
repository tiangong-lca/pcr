---
pcr_id: pcr.other-transportable-goods-except-metal-products-machinery-and-equipment.products-of-wood-cork-straw-and-plaiting-materials.articles-of-natural-cork-agglomerated-cork-and-articles-thereof
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
content_maturity: authored_methodology
translation_status: aligned
---

# 冲切及干式修整的天然单件软木塞坯

## 1. 范围与适用性

本 PCR 仅适用于以外购、已煮制稳定调湿的栓皮栎（Quercus suber）整块板坯，经开条、空心刀管冲切、干式尺寸修整及分级，形成未洗涤、未填孔、未涂饰的圆柱天然单件软木塞坯，交付下游精加工厂。该状态是制造完成、精加工前的中间制品，不保证装瓶密封或食品接触合规。JRC 把制造、洗涤/填孔/涂覆与最终处理分开；西班牙调查区分冲切与车削。依据 `jrc-cork-chain-2017`、`spanish-natural-stopper-2022`。

胶结塞需要颗粒生产、实测配方、胶黏剂及固化数据；带天然圆片的技术塞还需要圆片制造与粘接。板材需要密度、尺寸、用途、胶结/自胶结及板材热处理边界，不能套用本法。排除车削塞、多片粘接塞、填孔塞、胶结/微胶结塞、带帽塞、成品涂饰瓶塞与胶结板材。不规定任何通用胶黏剂、涂层、洗涤配方或包装气氛。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.other-transportable-goods-except-metal-products-machinery-and-equipment.products-of-wood-cork-straw-and-plaiting-materials.articles-of-natural-cork-agglomerated-cork-and-articles-thereof |
| classification_refs | CPC 3.0:31922; narrower; 仅分类语义背景，映射由主控裁定 |
| covered_products | 未洗涤未涂饰、冲切及干式修整的天然单件软木塞坯 |
| excluded_products | 车削塞、胶结塞、粘接圆片塞、填孔涂饰成品、软木板材 |
| representative_product | 圆柱栓皮栎单件塞坯，尺寸与等级按实际订单声明 |
| production_route | 外购煮制调湿板坯→开条→空心刀管冲切→干式修整→分级→交付；用户侧低压电，干式抽尘 |
| market_state | 精加工前中间制品，未洗涤、未填孔、未印刷、未涂覆；厂门交付 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 供下游精加工的天然单件软木塞坯 |
| How much | 1 kg 验收塞坯净质量，不含交付包装 |
| How well | 按订单尺寸、等级、含水量及验收记录交付；不宣称装瓶性能等效 |
| How long or cycle | 一个生产及厂门交付周期；不赋予封口使用寿命 |
| reference_flow_link | `stopper_out` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 天然软木制品，凝结软木及其制品 `9dee16fe-f882-489f-9b63-3c0ee5148e02` |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 树种栓皮栎；单件未胶结；输入已煮制调湿；冲切；未洗涤填孔印刷涂覆；尺寸及等级；验收含水量及湿基/干基；净质量；包装；交付精加工厂；供应电压；场址及期间 |

必需限定信息须在前景数据包元数据、过程说明或参考流备注中逐项声明。广义 UUID 只标识该明确子集的实物；与制品成品制造描述兼容不代表可直接装瓶，也不证明任何供方背景过程覆盖此中间交付边界。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_mass | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Q 为同期间同路线全部验收塞坯净湿质量，排除包装；采用经校准的秤、皮重与批次含水量记录，全部行每 1 kg 参考流归一化。 |
| moisture_balance | plank_in; stopper_out; offcut_out; dust_out; vapour_out | Mass | kg | 分别实测湿质量 m 与湿基水分 w；干固体质量 m×(1−w)，水质量 m×w；干软木质量为干固体质量乘实测软木比例，排除磨料/结合剂污染；若水分按干基 u 报告，w=u/(1+u)。密度或件数不得替代净质量，包装不进入软木平衡。 |
| electricity_units | electricity_in | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 计量终端供电电量；1 kWh=3.6 MJ。该属性名称沿用数据库能量链，不代表燃料热值或可交付热量。核对低于 1 kV 电压及供方损耗边界。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已煮制、稳定调湿、分选且未胶结的栓皮栎板坯在制造厂入库，声明含水量、厚度、质量等级、供方及运输 |
| starting_condition_role | 前景起点；不是零负担树皮 |
| product_classification_scope | 31922 天然制品中的冲切单件塞坯；输入板坯和输出边角料是邻接类别，非参考成品 |
| recursive_input_rule | 若购入同类别塞坯再修整，分别记录供方既有生产与本厂新增加工，不递归扩展同一厂记录；该供方路线须仍满足本法限定 |
| upstream_dataset_requirement | 链接树皮来源及管理、剥取、林内集运、原料稳定、煮制及热源、水循环/排放、调湿/分选、板坯运输；缺失者明确为上游覆盖缺口，不宣称摇篮到厂门完整 |
| disclosure | 前景自板坯入厂至验收塞坯厂门；未包括洗涤消毒、填孔、胶结、涂饰、装瓶、使用与终处置；包装实测，期间库存与联产品清楚 |

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| sb_start | all inventory rows | 必须保留树皮及煮制上游负荷；已煮制板坯背景过程须匹配处理状态、含水量、热源、水及废水边界。若供方只提供生树皮过程，须补齐煮制调湿过程；不可重复计算同一煮制。 | jrc-cork-chain-2017; spanish-natural-stopper-2022 |
| sb_route | conversion | 仅纳入板坯接收、开条、冲切、干式修整、分选、抽尘和交付装包。前景无煮锅、蒸汽、燃烧、颗粒造粒胶结及洗涤涂饰；真实厂若包含这些步骤，须扩展且核实单独原子流，不能隐藏为本路线。 | jrc-cork-chain-2017; spanish-natural-stopper-2022 |
| sb_stages | conversion | 将加工与交付合理聚合为一个前景单元，逐阶段独立记录质量、用电与损失。实际内部移交两端须同量且不再列为外部输出；只允许一个验收参考输出。 |  |
| sb_chemicals | conversion | 禁止以通用胶黏剂或通用涂层替代未知配方。实际洗剂、填孔剂、硅酮、石蜡、印墨或保鲜气体超出本路线，须提供真实物料、浓度/湿干基及剂量后另行评价；外购砂带的结合剂及纸箱粘合剂保留在对应成品耗材背景中，不虚构本厂投料。 | jrc-cork-chain-2017; spanish-natural-stopper-2022 |
| sb_carbon | all inventory rows | 分别保留实物干软木、水和生物碳账。无现场燃烧不等于生物 CO2 在 LCI 中可被删除；供方煮制热源的生物与化石排放、实际发生的前景氧化排放须保留并按正确介质物种解析，不因温室气体统计口径置零。不把库存碳自动当负排放或永久储存。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| conversion | 板坯接收、开条冲切、干式修整分级与交付 | required | 该单一限定路线 | foreground production | 1 kg 验收塞坯净质量 |

阶段记录顺序为接收→开条→冲切→修整→分级→装包。包装输入随塞坯交付，不额外造第二个产品输出。13 个原子行；前景无水洗废水及燃烧排放。包装条件行须记录实际有/无及数量。维护耗材、输入包装残余、异常污染或真实新增排放不得漏计：实物筛查发现后先补具体原子行及身份再完成数据集，不采用虚构通用行。

### 过程：天然单件塞坯制造与交付（`conversion`）

#### 输入

##### 产品流

###### 已制备天然软木板坯（`plank_in`）

外购栓皮栎板坯：已煮制、稳定调湿、分选且未胶结，到达本边界。记录湿质量及对应含水量；核对上游热、水、废水、树皮剥取及运输覆盖。

- 选定流：天然软木，略成正方形状、块状、板状、片状和条状、经碾碎，成粒状的或研磨的软木，废软木 `e03a0a0b-6dd8-4190-8204-3210fa9b51f4`
- 流属性/单位：单位组 `93a60a57-a4c8-11da-a746-0800200c9a66`; 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：同期间本行实际交换数量 / 验收塞坯净质量 Q。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_material`
- 来源：`jrc-cork-chain-2017`; `spanish-natural-stopper-2022`

###### 低压用电（`electricity_in`）

计量开条、冲切、修整、分选、抽尘及装包使用的低于 1 kV 用户侧消费组合电力。源地域为 CN，边界为电网平均供电至用户；背景使用前须核对实际场址／供方地区、年份、组合、电压及交付／损耗边界。实测 kWh 转为原生 MJ；数据库净热值名称仅沿用电能链，并非供热或燃料。

- 选定流：交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：单位组 `93a60a57-a3c8-11da-a746-0800200c9a66`; 净热值，作为电能属性 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：同期间本行实际交换数量 / 验收塞坯净质量 Q；电量单位为 MJ。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_energy`
- 来源：`jrc-cork-chain-2017`; `spanish-natural-stopper-2022`

###### 软木干式尺寸修整用涂附磨料砂带（`abrasive_in`）

实际用于软木干式尺寸修整的整件制造涂附磨料砂带，不是散装氧化铝、工业金刚石或假定的砂纸片。记录供应商型号、磨粒物种、基材与结合剂、尺寸、新品质量、库存及更换数量；全部组分保留在外购成品耗材背景中，不再重复列前景组分投入。广义砂带产品／质量／kg 无固定磨粒基材配方或金属专用路线；源为中国工厂生产组合，须核实实际供方地理、年份及交付边界兼容。未知实际配方与数量仍须采集，不推定默认值。

- 选定流： 砂带 `8240432e-9d1c-43e0-aa76-70e9905b2895`
- 流属性/单位：单位组 `93a60a57-a4c8-11da-a746-0800200c9a66`; 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：同期间本行实际交换数量 / 验收塞坯净质量 Q。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_abrasive`
- 来源：`jrc-cork-chain-2017`; `spanish-natural-stopper-2022`

###### 聚乙烯薄膜袋（`film_in`）

条件纳入：仅实际盛装塞坯的无衬背、非自黏、非层合 PE 薄膜。记录聚合物牌号／CAS9002-88-4、组成和质量、制袋及封口方式；若实际有衬背、胶黏剂或层合结构，须解析不同的完整包装身份。不假定二氧化硫气氛、石蜡或硅酮。原始名称／CAS／说明共同支持 PE 薄膜，虽与 CPC29220 箱包分类冲突；源分类澄清及实际供方牌号／地域／年份／边界兼容仍待核实，不称已解决。

- 选定流：聚乙烯薄膜 `e64eb06c-6dc9-45f1-b003-3dc6c44b27e2`
- 流属性/单位：单位组 `93a60a57-a4c8-11da-a746-0800200c9a66`; 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：同期间本行实际交换数量 / 验收塞坯净质量 Q。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_pack`
- 来源：`jrc-cork-chain-2017`; `spanish-natural-stopper-2022`

###### 瓦楞纸板运输箱（`carton_in`）

条件纳入：称量实际完整瓦楞运输箱，记录楞型、纤维组成、印刷、封箱、供方及经库存调整的实耗。源记录为工厂技术组合成品箱，原生纤维16.6%／再生纤维83.4%；这些是有条件的源兼容限制，须实际供方纤维比例基准与制造交付边界匹配，绝非默认纸箱配方、再生含量信用或前景胶黏剂剂量。实际组成／状态不同或尚未核实时，数据集使用前须解析兼容完整箱体数据；不可替换为纸板原料、光学装配用材或未经支持的折叠纸盒。

- 选定流： 瓦楞纸箱 `4f197bec-7b3b-11dd-ad8b-0800200c9a66`
- 流属性/单位：单位组 `93a60a57-a4c8-11da-a746-0800200c9a66`; 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：同期间本行实际交换数量 / 验收塞坯净质量 Q。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_pack`
- 来源：`jrc-cork-chain-2017`; `spanish-natural-stopper-2022`

#### 输出

##### 产品流

###### 验收天然单件软木塞坯（`stopper_out`）

唯一参考输出：干式尺寸修整及分级后验收的圆柱单件天然软木塞坯，尚未洗涤、填孔、印刷或涂覆；净软木质量排除交付包装。广义制造制品身份仅限定于此子集，不代表可直接装瓶的封口塞。

- 选定流：天然软木制品，凝结软木及其制品 `9dee16fe-f882-489f-9b63-3c0ee5148e02`
- 流属性/单位：单位组 `93a60a57-a4c8-11da-a746-0800200c9a66`; 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：1 千克
- 数值来源模式：固定值 (`fixed_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_material`
- 来源：`jrc-cork-chain-2017`; `spanish-natural-stopper-2022`

###### 交外部造粒的未胶结软木切割边角料（`offcut_out`）

将去除边部、冲切后带孔余条及剔除天然软木块归入独立称量的未胶结粗边角料流，交给明确的外部造粒接收方。产品地位须有适用的副产物／产品合规记录、客户等级／污染规格与接纳以及真实经济功能证据；仅有付款不足以证明产品流。若仍为废物，数据集使用前须改流类型并解析兼容废物身份。前景不研磨造粒、密度分级、加胶或胶结。虽同用广义 UUID，输出交付边界、湿质量、含水量、等级和库存仍须与外购煮制稳定板坯分别记录；不可令两种交换相等或建立供方自引用回环。

- 选定流：天然软木，略成正方形状、块状、板状、片状和条状、经碾碎，成粒状的或研磨的软木，废软木 `e03a0a0b-6dd8-4190-8204-3210fa9b51f4`
- 流属性/单位：单位组 `93a60a57-a4c8-11da-a746-0800200c9a66`; 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：同期间本行实际交换数量 / 验收塞坯净质量 Q。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_material`
- 来源：`jrc-cork-chain-2017`; `spanish-natural-stopper-2022`

##### 废物流

###### 捕集的软木修整粉尘（`dust_out`）

称量实际独立捕集的软木打磨／干式修整粉尘，记录磨料污染、各组分绝干质量／碳、含水量、所有权及明确的外部燃料利用或造粒接收方。源废物身份明确覆盖软木塞打磨／精加工粉尘及这些接收路线；须核实实际接纳／污染和接收处理／供方范围，不冒充清洁软木或任意处置流。当前废物地位须有记录；仅有付款不能改为产品，证实为经济联产品时须先解析兼容流类型／身份。软木名称／说明／路线一致支持实物定位，虽与 CPC39283 木废料分类冲突，供方／源分类澄清仍未解决。无零负担或替代燃料抵扣。

- 选定流：软木粉尘 `95c2482d-304b-4e57-8509-03b7a602d5f1`
- 流属性/单位：单位组 `93a60a57-a4c8-11da-a746-0800200c9a66`; 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：同期间本行实际交换数量 / 验收塞坯净质量 Q。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_material`
- 来源：`jrc-cork-chain-2017`; `spanish-natural-stopper-2022`

###### 废软木修整砂带（`abrasive_out`）

实际使用后拆卸的整件软木修整砂带，含剩余磨粒、基材、结合剂及附着软木／水分。称量外送质量，对账新品砂带实耗、进入捕集尘／室外颗粒物的各组分磨耗、附着软木与库存，记录污染及接收处理／供方兼容。广义表面精整废研磨料／质量／kg 无金属专用或仅限散粉限制；不替换为金属抛光废物、新品砂带或清洁软木粉尘。附着软木及其水分在独立软木／组分账中仅核算一次；不默认废物比例或处理信用。

- 选定流： 废研磨料 `f0a52dd6-0027-4033-9068-f293526f958f`
- 流属性/单位：单位组 `93a60a57-a4c8-11da-a746-0800200c9a66`; 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：同期间本行实际交换数量 / 验收塞坯净质量 Q。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_abrasive`
- 来源：

##### 基本流

###### 释放的不大于 2.5 微米颗粒物（`pm25_out`）

室外空气，子介质未特指：控制后排放的 PM2.5，含实测无组织排放。工作场所捕集粉尘不属于环境排放。记录采样切割粒径及软木/磨料比例；不移用木材行业因子。

- 选定流：颗粒物 (PM2.5) `08a91e70-3ddc-11dd-9293-0050c2490048`
- 流属性/单位：单位组 `93a60a57-a4c8-11da-a746-0800200c9a66`; 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：同期间本行实际交换数量 / 验收塞坯净质量 Q。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_air`
- 来源：

###### 释放的大于 2.5 至 10 微米颗粒物（`pmcoarse_out`）

室外空气，子介质未特指：互斥的 PM2.5–PM10 区间。仅在采样基准相同且差值非负时，用对应的 PM10 减 PM2.5 测量值；不可再将累计 PM10 加入本行。

- 选定流：颗粒物 (PM2.5 - PM10) `08a91e70-3ddc-11dd-9501-0050c2490048`
- 流属性/单位：单位组 `93a60a57-a4c8-11da-a746-0800200c9a66`; 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：同期间本行实际交换数量 / 验收塞坯净质量 Q。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_air`
- 来源：

###### 释放的大于 10 微米颗粒物（`pmover10_out`）

室外空气，子介质未特指：大于 PM10 的颗粒物。总量减 PM10 要求方法对更大颗粒的覆盖一致；TSP 不自动等于全部排放颗粒物。方法缺失此区间时保留明确的计量缺口。

- 选定流：颗粒物（> PM10） `fe0acd60-3ddc-11dd-a70a-0050c2490048`
- 流属性/单位：单位组 `93a60a57-a4c8-11da-a746-0800200c9a66`; 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：同期间本行实际交换数量 / 验收塞坯净质量 Q。
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_air`
- 来源：

###### 向室外空气蒸发的软木水分（`vapour_out`）

水物种 CAS 7732-18-5，空气未特指；并非水体排放或外购蒸汽。对净失水批次，按对应水分及库存记录计算蒸发量。吸湿要求另行表征空气水分输入，不可记为负排放或虚构干燥量。

- 选定流：水蒸气 `fe0acd60-3ddc-11dd-ac04-0050c2490048`
- 流属性/单位：单位组 `93a60a57-a4c8-11da-a746-0800200c9a66`; 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：同期间水分平衡求得的净蒸发水质量 / 验收塞坯净质量 Q。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：计算自采集记录 (`calculated_from_collection`)
- 采集协议：`cp_material`
- 来源：

## 7. 分配与共产品处理

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| alloc_separate | conversion | 先以阶段独立计量或合理单元拆分避免分配。实物过程图、库存、水/碳平衡与分配后环境负荷账分别保留；输入板坯成本及负荷与不同成品等级和出售边角料的关系须追溯。 | spanish-natural-stopper-2022 |
| alloc_basis | conversion | 无法避免时，先论证负荷与输出的物理因果关系，适用则用实测物理关系；否则采用同时期厂门实际质量×单位价格所得经济份额，记录全部有经济功能的输出、货币、价格窗口与敏感性。文献案例的数量及分配比例不得默认采用。 | spanish-natural-stopper-2022 |
| alloc_physical | all inventory rows | 环境负荷才乘所选份额；绝不把联产品实物输出乘分配比例。参考产品负荷除以 Q；边角料与粉尘实物仍记录真实总量/Q，不能隐藏于收率或负投入。内部回用仅记一次真实外部净输入/输出。 |  |
| alloc_residues | offcut_out; dust_out | 有支付收入且有经济功能的副产物须参与所选分配；无经济功能的废物不凭可回收性获得份额，处理负荷归属须透明。当前 dust_out 按废物记账，若记录证明为经济联产品，须调整流类型并解析兼容身份后复验。另行记录适用的副产物／产品或废物地位及客户接纳规格；仅有付款不证明产品地位或处理兼容。不得同时使用经济分配和未声明替代燃料抵扣。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_material | conversion | 板坯、塞坯、边角料、粉尘、水与碳 | weighing_and_lot_records | 批次；树种；厚度；等级；湿质量；湿基水分及方法；干软木碳分数；混合干固体的软木比例；软木与非软木携带水分；期初期末库存；阶段移交；附着粉尘；运输距离方式；接收方；所有权；收入和价格；验收 Q | 使用校准秤逐批称量及皮重；采用注明方法且不损失其他挥发物的代表性水分测定；委托有方法记录的干碳分析。匹配每阶段同一批次，核对秤票、验收及库存；不得假定通用水分或碳分数。 汇总要求：同期间各行实物总量 / 验收塞坯净质量 Q；每 1 kg 参考流 | kg; fraction | 每批次及月度库存核对 | 连续完整 12 个月或有理由的完整生产季，包含停机与异常 | 声明场址的单一冲切路线 | 每 1 kg 参考流 | 秤校准；含水与碳测试；批次及两端移交；供方上游覆盖；接收方单据 |
| cp_energy | conversion | 低压用电 | meter_records | 电表起止读数；kWh；电压；供方；计量边界；工序及其他产品分表；抽尘、空转和装包；期间 | 校验用户侧分表与账单，记录低于 1 kV 消费电力；共享设备以实测分表或因果关系分配并保留对账。 汇总要求：同期间归属电量 × 3.6 / Q；每 1 kg 参考流 | kWh; MJ | 每班及账单周期 | 与 cp_material 相同期间 | 本路线电表、抽尘及装包 | 每 1 kg 参考流 | 电表校验、账单、供方及损耗边界 |
| cp_abrasive | conversion | 新品与废砂带 | maintenance_records | 供应商型号；磨粒/基材/结合剂；尺寸；单件质量；库存；更换次数；磨耗；附着软木；废砂带接收方 | 逐项保留供方技术单及称量，用库存差及更换日志核对实际消耗；称量废砂带及附着软木，查明磨粒去向。 汇总要求：同期间本行质量 / Q；每 1 kg 参考流 | kg; count | 每次更换及库存周期 | 与 cp_material 相同期间 | 干式修整设备 | 每 1 kg 参考流 | 真实型号及配方记录；称量；接收方处理单 |
| cp_pack | conversion | 薄膜与运输箱 | packing_records | 包装有/无；PE牌号及成分；单件薄膜质量；箱体成分及质量；封口方式；使用数量；期间；交付对象 | 按实际采购和领用单核对，抽样去皮称量单件，数量与装包/发货记录及库存对应；不采纳成品瓶塞案例的包装数值或气氛。 汇总要求：同期间组件实耗质量 / Q；每 1 kg 参考流 | kg; count | 每包装批次及领用周期 | 与 cp_material 相同期间 | 本边界厂门装包 | 每 1 kg 参考流 | 供方材质及组成；称量；发货及库存记录 |
| cp_air | conversion | 三个互斥粒径段的室外颗粒物排放 | sampling_and_operating_records | 排口/无组织源；粒径段；方法及检出限；浓度；干湿/温压基准；气量；控制状态；运行小时；软木与磨料组成；采样期 | 控制后分粒径采样及气量计量，覆盖运行状态和无组织源；按同一干湿温压基准积分浓度×气量。未检出给上限与不确定性，未采样区间保持缺口；不把捕集量当排放。 汇总要求：同期间各互斥粒径段释放总质量 / Q；每 1 kg 参考流 | kg; mg/m3; m3; h | 代表性工况及控制变化后，连续工时计量 | 对应 cp_material 期间，说明外推覆盖 | 室外真实释放，空气子介质未特指 | 每 1 kg 参考流 | 采样报告、流量校验、检出限、控制及工时记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_exchange | all inventory rows | 将同期间每行实物总量除以 Q；参考行固定为 1 kg。分配后的环境负荷也除以 Q，但不得用负荷份额改写实物数量。 | row total; Q; linked collection protocol | exchange per 1 kg reference flow |  |
| electricity_conversion | electricity_in | E_MJ=3.6×E_kWh；相同用户侧计量边界。 | E_kWh; cp_energy | E_MJ |  |
| water_reconciliation | vapour_out | 始终采用软木携带的水分，另行核算非软木或磨料携带水分。软木净蒸发水=输入板坯水+期初软木库存水−输出塞坯/边角料/捕集粉尘/附着废砂带软木中的水−期末软木库存水−实际测得的释放软木颗粒携带水。颗粒携水与水蒸气及非软木／磨料携水分账；干颗粒计量不虚构水分比例。先核对无其他水流和非水挥发损失。负值不得强行归零，查明吸湿或其他流并补表征。 | wet mass; wet-basis moisture; stock water; cp_material | evaporated kg water |  |
| pm_intervals | pm25_out; pmcoarse_out; pmover10_out | 在同一采样体系下，细颗粒为 PM2.5，粗颗粒为 PM10−PM2.5，超大颗粒为可比总粒子−PM10；只有完整覆盖及非负才可用差值。mg×10^-6=kg；浓度×同基准气量得到质量。累计 PM10/总量仅是核对项，不另加到 LCI。 | size-resolved concentrations; air volume; operating hours; cp_air | three disjoint emitted masses |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_route | conversion | 证明入厂已煮制调湿、栓皮栎单件未胶结、冲切且无洗涤涂饰，核对下游精加工交付状态；供方、订单及场址边界须一致。 | supplier/order/acceptance records |
| dq_balance | all inventory rows | 原始干软木、水及生物碳平衡纳入期间库存、实际等级输出、边角料、捕集粉尘、磨耗组成、附着粉尘和逸散；差异与仪器不确定性比较并解释，不规定虚构收率或容差。 | cp_material; cp_abrasive; cp_air |
| dq_background | all inventory rows | 流身份成功不等于背景过程完整：每项上游链接须核对状态、单位、供应边界、地理期间和损耗，披露 UUID 未决及源分类瑕疵。 | provider scope evidence |
| dq_screen | conversion | 逐项筛查实际维护油、清洁剂、输入包装残余、额外耗材及异常排放；发现者补原子交换与采集，缺口未解决不得称数据集完整。 | site screening and maintenance records |

## 9. 校验规则

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| val_reference | stopper_out | 核对唯一参考输出、1 kg 净质量、Q、所需限定信息及广义 UUID 的本法子集；不得为包装另造相同参考 UUID 的输出。 |  |
| val_denominator | all inventory rows | 中英文参考量、13 行清单基准、采集聚合和计算均为每 1 kg 验收塞坯净质量；单位转换及时间窗口一致。 |  |
| val_route | conversion | 不将胶结塞、车削、圆片粘接、板材或成品洗涤涂饰并入本路线；已购板坯上游煮制热、水及废水覆盖缺失须明确。 | jrc-cork-chain-2017; spanish-natural-stopper-2022 |
| val_air | pm25_out; pmcoarse_out; pmover10_out; vapour_out | 核对基本流物种、介质为空气且子介质未特指、Mass/kg、互斥粒径及采样覆盖。工作场所粉尘、捕集废物及水体水蒸气流不得冒充大气释放；实际生物 CO2 不能因统计口径删除。 |  |
| val_completeness | all inventory rows | 未解析耗材身份、缺失背景链、未采样排放或未解释平衡时，报告具体未决和跳过范围，不宣称完整 LCI 或摇篮到厂门。方法可供独立审查；实际场址数据仍须采集。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 冲切天然单件塞坯制造的场址数据集 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 匹配同一未洗涤未涂饰交付状态的下游精加工背景输入；完整上游证据支持时可组建明确边界产品系统 |
| excluded_use | 直接代表装瓶成品、整个 CPC31922、胶结板或胶结塞；未知配方的胶黏涂饰；未证实的负碳或合规声明 |
| required_metadata | 树种、单件性、输入煮制调湿状态、尺寸等级、净湿质量水分基准、期间场址、工序、包装及电压、供方及接收方、上游和下游边界、分配规则 |
| required_quality_disclosure | 直接实测比例；库存质量水碳平衡；颗粒物采样和检出限；UUID未决及源元数据瑕疵；背景匹配、未覆盖范围与分配敏感性 |
| update_trigger | 供方煮制热源/边界、电压、冲切设备/抽尘、塞坯等级水分、砂带配方、包装、副产物地位或交付状态变化 |

## 11. 数据源

| 来源标识 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| jrc-cork-chain-2017 | official_guidance | 欧盟 JRC：Non-harmonised food contact materials in the EU，JRC104198 / EUR 28357 EN（文档推荐引用年2016；官方库发布日2017年1月17日），纸页172–173；https://publications.jrc.ec.europa.eu/repository/handle/JRC104198 | 制造与洗涤/填孔/涂覆阶段分界，板坯制备与造粒的区分；较早行业守则的官方摘要，不是当代认证或定量因子 |
| spanish-natural-stopper-2022 | literature | Environmental Impact Analysis of Natural Cork Stopper Manufacturing（2022），2.1–2.5.3、3.1；DOI 10.3390/agriculture12050636；https://www.mdpi.com/2077-0472/12/5/636 | 西班牙场址冲切与车削工艺、修整分选与后续处理、边角料及经济分配案例。仅定性过程与分配论证；不移用其尺寸、数值、物料配方或包装气氛 |
