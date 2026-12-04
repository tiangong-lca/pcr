---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-articles-for-lighting
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含货物的金属关节臂 E27 夹持式工作灯具（交付不含灯泡）互联网零售

## 1. 范围与适用性

本 PCR 定义跨品牌产品子类：具有刚性金属关节臂、金属反射灯头、随附夹具、单个可更换灯泡的 E27 灯座、电源线插头及机械开关、交付不含灯泡的全新室内桌面或搁板工作灯具。电源接口和完整构造均为实际配置参数。含货物结果纳入每个原始灯具及原包装的完整制造，以及互联网零售及其失败活动。本方法计量履约，不计量照明量或全寿命照明性能。b_class 和 b_route 决定适用性；案例仅证明特征，不提供全类数量或批准。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-articles-for-lighting |
| classification_refs | CPC3.0:62343；针对一个实体灯具子类及互联网道路包裹渠道，建议 narrower 关系 |
| covered_products | 完整全新金属关节臂 E27 夹持式工作灯具，不含灯泡；含货物的互联网零售，涵盖合格实体交付和履约权益观察 |
| excluded_products | 集成 LED 或驱动器、电池或 USB、智能控制或调光或放大镜、仅独立底座式、固定墙顶式或工业户外灯具；含灯泡套装；二手或翻新产品；安装或维修；实体店或自提渠道；超出 b_route/b_packaging 的运输或包装 |
| representative_product | IKEA TERTIAL404.508.02：钢制臂和灯罩、ABS 辅件。Brilliant Hobby10802/06：标明 E27、夹具、关节调节、不含灯泡和一般金属；确切合金、BOM 和制造仍未核实。品牌、颜色和标称质量均不是适用门槛。 |
| production_route | 实际原料开采或合格回收料制备 → 金属成形加工及表面处理、聚合物成型、电气组件制造和组装检测 → 完整出厂包装 → 互联网商户验收入库、仓储、拣配包装 → 道路包裹送达门口 → 责任范围内退换处置；零售阶段不进行通电灯具测试 |
| market_state | 发运前检验为全新完整配置；合格实体交付立即结束零售保管；后续观察确认履约权益，不形成消费者库存 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一台完整合格夹持式工作灯具（不含灯泡）成功交付并保留的互联网零售履约 |
| How much | 一个原始履约权益 E；一台合格且保留的替换灯可满足 E 一次 |
| How well | 最终配置 h/E 满足实际约定规格；依据 c_close 解决全部已知主张与原始来源负担责任 |
| How long or cycle | 执行实际政策时钟算法 c_clock；不设置通用退货期限、产品寿命或以质保期代替寿命的默认值 |
| reference_flow_link | retained_fulfilment |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一台完整金属关节臂 E27 夹持式工作灯具（不含灯泡）成功交付并保留的互联网零售履约 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 最终 h/E 规格及真实变更; 每个原始 g/i/s 对象和成员历史; 臂灯头夹具的合金及聚合物; 电源线插头电压频率开关和电气配置; 实际材料来源与回收投料覆盖; 完整灯具和原包装制造; 商户渠道和地理范围; 队列与实际保管边界; 政策时钟触发点时区期限和关闭; 原始服务来源 D 与原生 A/X 分母; 包裹质量体积及动力类型; 来源和处理阶段责任方; 身份不确定性与未解决负担责任 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| native_basis | 所有清单行 |  |  | 原生计数、质量、时间和资源向量必须分开。c_native 推导原生活动 A；c_pool 独立推导分项资源 X；c_final 仅除以 Q 一次。额定值、目录包装质量、价格或工资均不是实测消耗。 |
| count_support | retained_fulfilment | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 参考产出为1 Item(s)。原始、失败和保留对象的原生计数以及各服务活动均保持独立。历史单位支持不绑定任何具体流。 |
| physical_mass | carton_in;label_in;paper_in;lamp_waste;carton_waste;film_waste;paper_waste;liner_waste;label_reject | 质量 | kg | 按实际成员、状态、批次和时间采用校准衡器计量皮重、毛重和净重。记录水分及调湿条件，制造来源 kg 与实际随运或处理 kg 分开匹配。任何声明的换算必须使用实测水分或干物质；未知水分不得作零。不以广告包装质量替代来源 kg。g/1000=kg；mm/1000=m；外体积使用实测几何。 |
| profile_units | 所有清单行 |  |  | 每个来源向量分项具有自己的确切身份和原生单位：电力 kWh；热 MJ；燃料、材料、化学品、废物或分物种排放 kg；水 m3；完整设备使用已核实来源单位。记录换算、原始状态和接收介质。不同分项不得相加；标量计数不是向量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 商户首次实体验收完整全新出厂包装；期初库存保留原始 g/i/s 和制造向量 |
| starting_condition_role | 前景准入边界；必须纳入上游制造及不重叠运输，不是零负担截断 |
| product_classification_scope | 合格照明设备的互联网零售；属于 CPC3.0:62343 及465组的更窄子集 |
| recursive_input_rule | 退货或重新进入携带原始来源历史，不产生新制造或递归购买零售服务 |
| upstream_dataset_requirement | 经核实的实际完整灯具和每个原包装来源；原生或回收材料及加工阶段缺项必须依 b_source 补齐后才能数值使用 |
| disclosure | 货物范围、队列、最终 h/E、全部原始 g/i/s、来源 D、实体边界及独立政策观察、A/X/Q 分母和未解决条件 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_class | 整个研究 | 仅准入完整全新室内桌面或搁板工作灯具，具有刚性金属关节臂、金属反射灯头、随附完整夹具及支撑套件、单个可更换灯泡的 E27 灯座、电源线插头和机械开关，交付不含灯泡。必须以实际供应商规格及到货检验确认每个成员和实际合金、电气配置；不完整套件或含灯泡套装不适用本方法。功能为实际约定完整配置成功交付并保留的含货物互联网零售履约，不建立流明、照明服务或产品寿命的功能等价。钢与铝路线、聚合物或金属夹具、涂层、尺寸、颜色、额定功率、国家、制造商和商户均为实际参数分层；不得把不同来源或配置交换视为相同。仅标明金属时，实际合金仍未解决，不能当作钢的证明。品牌或 SKU 不得成为唯一边界。 | ikea-uk-tertial-2026;brilliant-hobby-2026 |
| b_route | 整个研究 | 准入具有可追溯结算、发运、收货及退货政策的实际互联网商户到家庭门口道路包裹零售；必须有实际司法辖区及资格证据。仓储为常温未调温；道路动力类型限定为总质量不超过3.5t 的柴油货车、电池电动货车及超过3.5t 的柴油卡车，逐类分别核实。责任范围内消费者退货移动须为有记录的步行交接或真实承运人取件。其他运输方式、通电灯具测试、维修、消费者机动行程或额外作业，须先扩展具名方法、卡和协议才能使用。IKEA/DPD 条款仅约束该案例；不以承运人、国家或365天默认期限限定全类。 | ikea-uk-delivery-2026;ikea-uk-terms-2026;ikea-uk-parcel-returns-2026 |
| b_source | lamp_pack;sealed_transfer;opened_transfer;lamp_waste | 每个原始 g/i/s 必须有可加和的完整从摇篮至商户首次边界来源向量：实际金属开采精炼或回收投料收集分选再处理；成形加工、表面预处理涂覆及损失；聚合物树脂与成型；导体、绝缘、插头、灯座、开关及全部辅件；组装检测能源及废次品；每个原包装成员的加工印刷及废次品处理；分阶段运输。使用带阶段和 BOM 矩阵的已核实确切完整数据集；仅以供应商原始记录及匹配原生系数补齐缺失阶段。两条途径均未覆盖的正量或未知分项必须阻断完成，不得留给未指定系数以后解决。回收投料在有记录的废弃点截断：不携带前产品制造、不计替代原生料收益；收集再生制备及运输必须计入一次。回收份额、原生来源和未知来源均须保留积极链证；未知既非零也不默认原生。工厂收率及废料回投为实际内部循环，不是外部回收投料收益。 |  |
| b_end | physical;route | 实际正确全新完整发运配置在约定边界被接收时，发生合格实体交付。此时灯具及随运包装立即退出商户或承运人保管，与 c_clock 观察期限 L 独立。普通下游开封、安装、购买灯泡、照明用电及已交付包装处置排除，不要求零售关闭证据。必须纳入实际责任退货、退货准备印刷包装、替换、失败及处理。财务退款本身既不决定实体去向，也不决定合格且保留的权益失败。 | ikea-uk-terms-2026;ikea-uk-returns-2026 |
| b_ownership | 所有清单行 | E 定义为原始权益，h 为最终约定配置，g 为每个原始货物配置，i 为实体单件或成员，s 为原始供应商批次及来源阶段身份；D 标识原始原生制造服务或处理来源。最终义务 h/E 及真实变更必须与每个原始 g/i/s 批次、成员、配置、来源 D 和事件分开。最终标签改变不得改变前件材料、UUID 或来源。身份、状态、边界、单位或资源画像不同，必须实例化不同实际交换；保留失败原件历史。商户与承运人保管互斥，内部移动采用配对移动 ID。合格交付后消费者位于外部；只有实际观察到的成员才在声明的外部退货边界重新进入。已交付包装未返回不产生虚构废物。保留原始发生的完整灯具及原包装向量，不得按剩余质量任意拆分；真实拆下成员获得子 ID 并相应扣减父载体，不产生新制造。正量分配无依据或边界内成员去向未知均阻断完成。 |  |
| b_services | 所有清单行 | 服务卡仅适用于一个真实同质原生对象、配置和期间，且须有可重建的完整来源 D。外包工作要求真实合同；自营或家庭工作要求实际责任人和计量，不得虚构合同。必须按 a_profile/a_drivers/a_assets 纳入全部运行及待机资源、清洁维护、建筑和完整设备。覆盖未知阻断数值完成。不得以费用、工资或 Count 套包掩盖实体数量。 |  |
| b_packaging | physical | 原包装可含任何有证据的实际成员，但其完整来源必须计入 lamp_pack。本有限方法新增包装仅为淀粉胶合牛皮挂面瓦楞纸箱、再生牛皮纸填充物及带硅涂纸离型底纸的成品直接热敏纸不干胶标签。必须逐批确认；其他新增材料须扩展具名原子卡。附着涂层和胶黏剂留在实际载体内；真实分离成员采用互斥子项。再用携带原始历史，不进行第二次制造。这些干式构造不产生默认油墨或活化水；真实湿式活化或清洁由 a_drivers 下有计量及发生证据的责任方承担。 |  |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| physical | 货物库存与实物履约 | required | 全部准入队列；条件实物行遵循 dq_occurrence | 来源、库存、包装与接收方阶段归属 | 原生总量及库存状态 |
| online | 平台、支付及人工支持 | required | 全部准入要约及其实际供应商与常备组件 | 数字及人工支持 | 原生组件容量时间总量 |
| route | 包裹移动及最终权益结清 | required | 全部实际运输及完整终态历史 | 公路交付、退回及最终输出 | 原生车辆小时；原始成功权益数 Q |

### 过程：货物库存与实物履约 (`physical`)

#### 输入

##### 产品流

###### 完整全新出厂包装金属关节臂 E27 夹持式工作灯具（不含灯泡） (`lamp_pack`)

cp_members 计量原始完整全新对象；cp_source/b_source 要求每个原始 g/i/s 的完整灯具及原包装制造向量。c_stock 将标量计数和实体成员与向量分开；a_goods 及 c_final 各归属一次。每个真实金属电气来源配置为单独实例，不得以最终 h 重贴标签。
- 选定流：完整全新出厂包装金属关节臂 E27 夹持式工作灯具（不含灯泡）
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：已归属目标且已结清原生总量除以成功原始权益总数一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_members`

###### 未印刷牛皮挂面淀粉胶瓦楞纸运输箱 (`carton_in`)

由 cp_pack 计量。c_pack、c_final：按记录实测状态计实际新增纸箱接收态质量，排除 lamp_pack 已含的出厂包装；来源清单须匹配该相同状态。

- 选定流：未印刷牛皮挂面淀粉胶瓦楞纸运输箱
- 流属性/单位：质量 / kg
- 数量规则：已归属目标且已结清原生总量除以成功原始权益总数一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_pack`

###### 未印刷再生牛皮纸填充物 (`paper_in`)

由 cp_pack 计量。c_pack、c_final：仅在实际存在时计入新增实测纸质量。

- 选定流：未印刷再生牛皮纸填充物
- 流属性/单位：质量 / kg
- 数量规则：已归属目标且已结清原生总量除以成功原始权益总数一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_pack`

###### 已打印直接热敏纸压敏运输标签组件（含硅涂层纸底纸） (`label_in`)

由 cp_print 计量。c_print、c_final：合格完整标签组件质量；关联来源清单仅一次纳入基材、胶粘剂、底纸、打印耗电、设备及废品。

- 选定流：已打印直接热敏纸压敏运输标签组件（含硅涂层纸底纸）
- 流属性/单位：质量 / kg
- 数量规则：已归属目标且已结清原生总量除以成功原始权益总数一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_print`

###### 常温未调温仓库占用外形体积小时服务 (`storage_space`)

由 cp_warehouse 计量。c_native、c_pool、c_final：实测占用外形体积乘停留小时；须有完整运行与建筑清单。

- 选定流：常温未调温仓库占用外形体积小时服务
- 流属性/单位：体积时间 / m3*h
- 数量规则：已归属目标且已结清原生总量除以成功原始权益总数一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_warehouse`

###### 无冷藏包裹拣选、包装及退回检查工位小时服务 (`warehouse_work`)

由 cp_handling 计量。c_native、c_pool、c_final：实际实测占用及归属工位小时，含搬运资产；标签制造排除，由 label_in 负责。

- 选定流：无冷藏包裹拣选、包装及退回检查工位小时服务
- 流属性/单位：时间 / h
- 数量规则：已归属目标且已结清原生总量除以成功原始权益总数一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_handling`

#### 输出

##### 产品流

###### 转出的完整未拆封出厂包装金属关节臂 E27 夹持式工作灯具（不含灯泡） (`sealed_transfer`)

cp_members 按 a_goods/c_stock 记录真实完整未拆封对外转出及其完整原始来源向量。它不是 retained_fulfilment，不重复制造。
- 选定流：转出的完整未拆封出厂包装金属关节臂 E27 夹持式工作灯具（不含灯泡）
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：已归属目标且已结清原生总量除以成功原始权益总数一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_members`

###### 为再利用转出的完整已拆封金属关节臂 E27 夹持式工作灯具（不含灯泡） (`opened_transfer`)

cp_members 记录实际配置的完整已拆封对外使用转出；实际包装在场状态与完整原始发生来源向量分开。a_goods 禁止按存留质量任意分配。
- 选定流：为再利用转出的完整已拆封金属关节臂 E27 夹持式工作灯具（不含灯泡）
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：已归属目标且已结清原生总量除以成功原始权益总数一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_members`

##### 废物流

###### 废弃的完整金属关节臂 E27 电气夹持式工作灯具（不含灯泡或游离包装） (`lamp_waste`)

cp_waste 计量该实际完整复合电气灯具载体，不含游离包装，保留原始 g/i/s 及记录状态。c_waste 给出外部接收方净 kg 及实际阶段资源一次。正量分离或缺失成员须在数值完成前取得确切子身份并扩展方法，不得给部件套完整灯具因子。
- 选定流：废弃的完整金属关节臂 E27 电气夹持式工作灯具（不含灯泡或游离包装）
- 流属性/单位：质量 / kg
- 数量规则：已归属目标且已结清原生总量除以成功原始权益总数一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 废瓦楞纸箱（含实际附着的带标记标签及胶粘剂） (`carton_waste`)

由 cp_waste 计量。c_waste、c_final：实测复合载体含其附着成员，排除单独剥离标签或底纸。

- 选定流：废瓦楞纸箱（含实际附着的带标记标签及胶粘剂）
- 流属性/单位：质量 / kg
- 数量规则：已归属目标且已结清原生总量除以成功原始权益总数一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 废透明低密度聚乙烯出厂包装膜 (`film_waste`)

由 cp_waste 计量。c_waste、c_final：仅计实际确认组成且分离的 LDPE 膜；须证明不存在情形。

- 选定流：废透明低密度聚乙烯出厂包装膜
- 流属性/单位：质量 / kg
- 数量规则：已归属目标且已结清原生总量除以成功原始权益总数一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 废未印刷再生牛皮纸填充物 (`paper_waste`)

由 cp_waste 计量。c_waste、c_final：按记录实测状态计实际分离纸载体接收态质量，不含硅涂层底纸；接收方清单采用相同状态基准。

- 选定流：废未印刷再生牛皮纸填充物
- 流属性/单位：质量 / kg
- 数量规则：已归属目标且已结清原生总量除以成功原始权益总数一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 剥离的硅涂层纸标签离型底纸 (`liner_waste`)

由 cp_waste 计量。c_waste、c_final：实际剥离底纸质量；剥离后不得纳入运输包裹质量。

- 选定流：剥离的硅涂层纸标签离型底纸
- 流属性/单位：质量 / kg
- 数量规则：已归属目标且已结清原生总量除以成功原始权益总数一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 废弃的完整直接热敏纸压敏标签组件（含底纸） (`label_reject`)

由 cp_waste 计量。c_waste、c_final：仅计完整废标签组件，不得再计为剥离底纸或纸箱附着标签。

- 选定流：废弃的完整直接热敏纸压敏标签组件（含底纸）
- 流属性/单位：质量 / kg
- 数量规则：已归属目标且已结清原生总量除以成功原始权益总数一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

### 过程：平台、支付及人工支持 (`online`)

#### 输入

##### 产品流

###### 分配物理 CPU 核心小时商务与支付计算容量服务 (`cpu_service`)

由 cp_digital 计量。c_native、c_pool、c_final：按组件与工作负载计真实分配物理 CPU 核心小时：真实预留单元及零事件常备容量取并集，再将真正未预留占用单元计入一次。自营容量采用有证据的内部分配，不虚构合同。

- 选定流：分配物理 CPU 核心小时商务与支付计算容量服务
- 流属性/单位：计算时间 / core*h
- 数量规则：已归属目标且已结清原生总量除以成功原始权益总数一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`

###### 保留字节小时商务与支付存储服务 (`byte_storage`)

由 cp_digital 计量。c_native、c_pool、c_final：按组件与保留义务对存储字节乘时间积分；不得作为计算或网络时间。

- 选定流：保留字节小时商务与支付存储服务
- 流属性/单位：数据时间 / byte*h
- 数量规则：已归属目标且已结清原生总量除以成功原始权益总数一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`

###### 分配带宽小时商务与支付网络容量服务 (`bandwidth_service`)

由 cp_digital 计量。c_native、c_pool、c_final：真实分配带宽乘小时：真实预留带宽时间单元取并集，并将实测真正未预留占用带宽时间单元计入一次。实际字节另保留用于活动资源分配；仅有字节不证明预留。

- 选定流：分配带宽小时商务与支付网络容量服务
- 流属性/单位：带宽时间 / Mbit/s*h
- 数量规则：已归属目标且已结清原生总量除以成功原始权益总数一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`

###### 商户人工订单与支付支持工位小时服务 (`support_work`)

由 cp_support 计量。c_native、c_pool、c_final：实测活动及归属常备支持小时；含工作场所运行及寿命资产，排除数字卡已含的供应商服务器活动。

- 选定流：商户人工订单与支付支持工位小时服务
- 流属性/单位：时间 / h
- 数量规则：已归属目标且已结清原生总量除以成功原始权益总数一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_support`

#### 输出

### 过程：包裹移动及最终权益结清 (`route`)

#### 输入

##### 产品流

###### 柴油公路包裹厢式货车（车辆总质量不超过3.5t）容量小时服务 (`diesel_van`)

由 cp_route 计量。c_transport、c_pool、c_final：实际发出、失败、退回及空驶行程的车辆容量小时，须有经核查且阶段特定的完整车辆与场站清单。

- 选定流：柴油公路包裹厢式货车（车辆总质量不超过3.5t）容量小时服务
- 流属性/单位：车辆时间 / h
- 数量规则：已归属目标且已结清原生总量除以成功原始权益总数一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_route`

###### 纯电动公路包裹厢式货车（车辆总质量不超过3.5t）容量小时服务 (`electric_van`)

由 cp_route 计量。c_transport、c_pool、c_final：实际发出、失败、退回及空驶行程的车辆容量小时，须有经核查且阶段特定的完整车辆与场站清单。

- 选定流：纯电动公路包裹厢式货车（车辆总质量不超过3.5t）容量小时服务
- 流属性/单位：车辆时间 / h
- 数量规则：已归属目标且已结清原生总量除以成功原始权益总数一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_route`

###### 柴油公路包裹货车（车辆总质量大于3.5t）容量小时服务 (`diesel_truck`)

由 cp_route 计量。c_transport、c_pool、c_final：实际发出、失败、退回及空驶行程的车辆容量小时，须有经核查且阶段特定的完整车辆与场站清单。

- 选定流：柴油公路包裹货车（车辆总质量大于3.5t）容量小时服务
- 流属性/单位：车辆时间 / h
- 数量规则：已归属目标且已结清原生总量除以成功原始权益总数一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_route`

#### 输出

##### 产品流

###### 一台完整金属关节臂 E27 夹持式工作灯具（不含灯泡）成功交付并保留的互联网零售履约 (`retained_fulfilment`)

cp_closure 对最终 h/E 执行 c_clock 及 c_close，并保留全部原始 g/i/s 历史。c_final 给出1 Item(s)；原生 Q 与每个来源或提供方原生分母独立。
- 选定流：一台完整金属关节臂 E27 夹持式工作灯具（不含灯泡）成功交付并保留的互联网零售履约
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_closure`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_profile | storage_space;warehouse_work;cpu_service;byte_storage;bandwidth_service;support_work;diesel_van;electric_van;diesel_truck;label_in;lamp_waste;carton_waste;film_waste;paper_waste;liner_waste;label_reject | 每个原始来源 D、服务商和分项必须保留原生服务对象 A、原子资源向量 X、确切来源单位状态配置期间及完整全受益者证据。对 A 及每个 X 分项分别标明 gross_total、already_residual 或 already_target。c_pool 仅从毛总量中扣除全部同层互斥直接量。分配前导出该来源全部受益者；独立核验者重建完整计量、上游阶段、待机和资本覆盖。对象或单位不同必须分别实例化交换；可加和的组合资源不建立同一实体产品身份。 |  |
| a_drivers | storage_space;warehouse_work;cpu_service;byte_storage;bandwidth_service;support_work;diesel_van;electric_van;diesel_truck;label_in;lamp_waste;carton_waste;film_waste;paper_waste;liner_waste;label_reject | 原生 A 按 c_native 分配，与 X 驱动量独立。X 使用：活动 CPU 用实测繁忙物理核*h、待机 CPU 用已映射预留物理核*h；存储用保留 byte*h；活动网络用实际 byte、待机网络用预留带宽*时间。须核实 vCPU 到物理容量的映射，不默认1:1。仓储运行资源用占用外体积 m3*h；操作及支持用映射后的工作站分配 h，人工用真实唯一人员*h；一人可对应多台设备但不得成倍增加人工时间。打印机活动资源用实际打印繁忙秒、待机用预留打印机 h。接收方加工用同组成同状态单股废流实际接受 kg；不同废流须有实际分表细分。暂存用占用 m3*h。独立计量清洁维护资源按有记录的任务时间直接归属；共享清洁残余按每次实际清洁地面 m2、维修按设备作业 h、暂存消毒按清洁表面 m2。必须纳入真实用水、洗剂、抹布、能源、替换件及其废物。同一未拆分分项不得同时乘运行和待机份额；拆分未知即阻断。车辆运行 X 按 c_transport，以相同实际路段及分项区间的目标与全部分配等效车辆小时驱动，在 c_pool 中先扣互斥分项直接量；目标份额不得乘两次。站场运行建筑及车辆资本使用 a_assets 各自独立的暴露量和容量寿命规则。不使用金额驱动量。 |  |
| a_assets | storage_space;warehouse_work;cpu_service;byte_storage;bandwidth_service;support_work;diesel_van;electric_van;diesel_truck;label_in;lamp_waste;carton_waste;film_waste;paper_waste;liner_waste;label_reject | 建筑运行资源与建筑资本为互斥分项：仓储及接收方暂存区用占用外体积 m3*h；工作站、印刷、接收方加工及承运人站场用分配地面 m2*h；数字机架用分配机架地面 m2*h。设备资本份额 = 目标等效预留容量暴露 / (经核实完整等效容量 * 可用服务寿命小时)；建筑资本用目标固定维度暴露 / (经核实区域容量 * 可用建筑寿命小时)。容量映射及投产退役记录或有证据的预期服务寿命方法为必需；质保期不是寿命。使用半开区间和唯一设备、人员及空间单元：对重叠预留及其占用闲置子集取并集，再仅加入真正未预留占用。保留闲置容量及有记录的完整全受益者份额；不得对一个单元重复相加任务、预留和闲置。完整设备来源须含原装电池、打印头、桌面、IT 和维护范围；有日期的真实替换只承担不重叠的新增制造及处理。不得重复完整设备与部件，不得编造设备质量，不得对 A 或已完成资本分配的 X 再乘资本份额。 |  |
| a_goods | lamp_pack;sealed_transfer;opened_transfer;lamp_waste | 逐个原始完整来源向量跟踪一次，与标量计数及成员平衡独立。合格交付时将保留原件的完整灯具及原包装向量归属其因果 E；c_clock/c_close 单独决定该 E 何时进入 Q，退货保留同一来源历史并守恒重新归属，绝不新增向量。可再售完整库存或转出携带完整原始灯具及原包装向量，直至其最终实际接收者或期末库存；此前失败订单零售工作留在其因果队列。原件为 E 不可逆消耗、丢失或废弃时，其尚未归属的完整向量计入该 E 或队列；替换件保留各自原始向量。不得按质量任意拆分未解决联合向量，不得给负再用抵扣或在退货时新增制造。完整对外转出须携带并披露向量，但不是 Q。正量未分配向量及无依据的联合受益者归属均阻断完成。 |  |
| a_packing | carton_in;label_in;paper_in | 首先归属直接实测的单品专用包装。c_pack 固定共享包裹非循环分配。完整制造来源 kg 包含其自身验收边界的底纸及废次或非随运成员；随运 kg 排除实际移除成员。原包装已含在 lamp_pack；再用不产生新制造。印刷来源范围和合格产出分母采用 c_print，不采用最终 Q。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_source | physical | lamp_pack | 原始完整制造来源记录 | g/i/s、来源 D 和成员 ID；实际合金树脂涂层导体绝缘及电气配置；原生回收来源、链及份额；完整 BOM 和原包装成员；阶段投入产出废次返工总量与原生分母；加工能源水化学品排放；来源版本哈希及阶段责任 | 在供应商及商户验收时，以供应商原始 BOM、批次来源、仪表及生产记录、来源系数核实完整数据集范围和 b_source 各阶段。仅可匹配同身份状态单位；缺项须采用全受益者 c_pool 的确切缺阶段前景计算，不得猜材料份额。对账废料循环、外包阶段及原包装生产印刷处理。来源未知或正量分项缺失即阻断。cp_members 将原始完整向量关联保管；案例页面不提供具体数量。 | Item(s);kg;kWh;MJ;m3;分项原生单位 | 每个原始配置及材料来源批次、每次来源修订 | 开采或回收至首次商户边界，含期初库存 | 每个原始制造商、外包方及原包装供应商 | 每参考流 | 完整 BOM；链证；校准记录；可独立重建来源 D 及原生因子 |
| cp_members | physical | lamp_pack;sealed_transfer;opened_transfer | 来源成员保管及计数台账 | E 及版本化 h；每个原始 g/i/s、配置成员；收货、再进入、配对内部或状态移动；保管责任人；全新完整检验；交付及实际随运成员集合；转出损失废物和期初期末；原始向量分项 ID | 采用货号、BOM、照片及校准皮毛净重检验称量到货及真实退货成员。每日对账唯一商户或承运人保管；合格交付立即结束保管，此后消费者在外部。仅在声明外部边界观察实际责任退货；原包装未返回不新增废物或制造。c_stock 标量及成员平衡须与 cp_source 向量平衡、c_clock 权益观察分开；a_goods 固定完整向量归属。不得以改标签把不同原件变成最终 h。 | Item(s);kg | 每次收货状态保管移动及交付；每日平衡 | 实际保管区间；单独来源及权益观察至 L | 供应商商户承运人边界及真实外部退货边界 | 每参考流 | 发票、成员照片、BOM、重量、配对确认及守恒来源向量 |
| cp_pack | physical | carton_in;paper_in | 实际新增包装来源成员记录 | 供应商构造成员批次；原有新增再用状态；购入及期初期末；供货态皮毛净重状态水分；来源画像 kg 基准；逐品内容物及直接包装 kg；共有 kg 与全部受益者；废次移除及随运 kg；责任退货准备方 | 按实际批次规格检验淀粉胶牛皮挂面纸箱及再生牛皮纸填充物。采用校准衡器逐构造状态批次和包裹称量；用实测非循环基数执行 c_pack。新增成员完整制造按 b_source 含真实原生回收来源链、加工损失及运输。原包装留在 lamp_pack；再用仅为移动。记录消费者或商户退货包装，以及发生时真实用水清洁责任方；不得替换干湿基准。 | kg | 逐批逐包裹构造及每次责任退货准备 | 完整队列含失败和替换作业 | 商户及实际责任消费者包装地点 | 每参考流 | 批次规格、校准、原始重量、水分基准、来源画像及库存成员对账 |
| cp_print | physical | label_in | 验收合格直接热敏标签来源记录 | D、提供方作业配置期间；实际基材胶黏剂底纸 BOM；验收边界和合格组件 kg；原始能源材料水清洁；打印繁忙 s、预留打印机 h 及全部受益者总量；原装完整打印机及打印头、带日期替换；验收前后废次、剥离及随运成员 kg | 供应商规格和实物检验识别一个实际成品标签构造。逐个场内、外包或消费者打印机，按 a_profile/a_drivers/a_assets 采集完整作业、区间仪表、来源及设备记录；对账全受益者和活动待机资源。c_print 固定验收、来源与前景废次责任、完整组件制造与随运质量。不得默认标签数、油墨、打印机寿命或遗漏零产出。 | kg;s;h;分项原生单位 | 每次作业及计量区间；来源设备修订 | 支持队列的全部合格失败重印及待机作业 | 每个实际来源打印机及责任退货准备方 | 每参考流 | BOM、作业验收日志、仪表、完整来源寿命及废次接收凭据 |
| cp_warehouse | physical | storage_space | 常温仓储原生活动及资源记录 | D、场所责任方期间；来源成员体积位置和到离时间；预留占用闲置区间单元；全受益者原生 m3*h；原始资源仪表、清洁任务、区域容量、建筑运行寿命暴露和来源标记 | 用校准量具或扫描仪测量真实外形并积分实际保管区间。c_native 固定占用 m3*h 的 A，与 a_drivers/a_assets/c_pool 下完整运行建筑清洁 X 独立。对账唯一空间单元及完整闲置容量；操作由 warehouse_work 承担。超出常温未调温范围的实际供暖制冷阻断适用。 | m3*h;分项原生单位 | 每次移动状态区间；完整月度仪表对账 | 全部实际停留失败及退货暂存区间，含零销售期间 | 每个实际仓库及来源分项 | 每参考流 | 尺寸校准、保管时钟、容量仪表导出、清洁及建筑寿命证据 |
| cp_handling | physical | warehouse_work | 拣配包装退货工作站来源记录 | D、地点人员工作站班次任务成员 ID；人员任务 h、映射设备分配及预留区间；全受益者、运行仪表、清洁维护、完整设备建筑来源寿命及互斥来源标记 | 对拣配包装及退货检验记时；对账唯一人员及设备半开区间，含实际分配闲置。c_native 确定工作站 h 的 A；资源人工设备驱动量独立采用 a_drivers/a_assets。计量完整工作场所、搬运设备、真实清洁替换及废物；不得以工资代理。排除已由别处承担的来源印刷仓储数字分项。不进行零售通电测试或维修。 | h;分项原生单位 | 每个任务及完整班次；月度资源对账 | 全部队列工作失败及相关闲置预留 | 实际商户或提供方操作场所 | 每参考流 | 任务班次及人员设备映射、计量维护日志、完整来源和寿命审核 |
| cp_waste | physical | lamp_waste;carton_waste;film_waste;paper_waste;liner_waste;label_reject | 真实废物载体及阶段资源记录 | 原始成员父子 ID 及组成状态；皮毛净重水分；产生期初期末配对转移、外边界外运再进入 ID；逐真实阶段接收方接受已处理拒收 kg；暂存时间容量；全受益者确切废流仪表、完整接收方设备建筑清洁及运输阶段责任方 | 校准称量、实物照片和接收方回读建立每个真实载体及 c_waste 有符号平衡。附着标签胶黏剂留在实际父载体；分离子项扣减父项一次。按同来源匹配拒收再发运成员后计算外部净交换。按 a_profile/a_drivers/a_assets 取得分阶段真实处理 X 和完整接收方画像；不得用毛发运乘完整处理因子、假定回收收益或以库存作产生量。正暂存、部分处理或未知去向阻断完成。普通下游已交付包装处置排除。 | kg;h;m3;分项原生单位 | 每次产生拆分移动接收方阶段及最终处理；每日暂存状态平衡 | 真实零售责任产生至核实最终处理 | 每个声明外部边界及真实接收方阶段；消费者仅限责任事件 | 每参考流 | 原始衡器状态证据、父子台账、配对凭据、阶段仪表及确切接收方处理来源审核 |
| cp_digital | online | cpu_service;byte_storage;bandwidth_service | 原生商务支付分项来源 | D、提供方真实合同或自营责任方配置期间；事件工作负载 ID；预留及真正未预留占用物理 core*h、存储 byte*h、预留及真正未预留占用 Mbit/s*h 和实际 byte；实测繁忙 CPU 及带宽区间吞吐量；物理容量映射；全部受益者；原始资源仪表、活动待机拆分、机架及完整设备容量寿命 | 采集实际发生的浏览订单授权扣款结算取消撤销退款失败争议及真实数据保留区间计量。c_native 单独从唯一预留加未预留占用容量单元推导原生 A；实测分配 Mbit/s 对小时积分、实际映射物理核心数对小时积分，并保留原始区间证据。按需容量映射未知阻断完成；不得以请求或字节代理虚构容量。c_pool 对每个原始 X 独立使用 a_drivers/a_assets。不得假定每销售请求数、1vCPU=1核、重复副本翻倍、使用费用或把存储驱动量用于计算网络。逐层核实提供方及关闭后保留容量与来源 D。 | core*h;byte*h;Mbit/s*h;byte;分项原生单位 | 每次事件及计量区间；月度来源对账 | 要约至实际主张关闭及所需数据保留 | 每个商户支付云分项及真实责任方 | 每参考流 | 合同、原始事件用量导出、仪表映射及完整资源设备寿命重建 |
| cp_support | online | support_work | 人工支持人员工作站活动 | D、责任方地点人员工作站任务事项班次；原始 E 及真实事件；唯一人员 h、设备分配预留 h、闲置及全部受益者；场所清洁维护计量和完整设备建筑来源寿命 | 记录全部实际人工订单支付退款争议及失败联系作业时间；按 a_assets 对账完整班次并对重叠预留取并集。人员时间须与映射工作站 A 分开。资源 X 及实际清洁使用 a_drivers；不得用工资或服务器请求代理。排除已由别处承担的数字仓库及来源印刷资源。 | h;分项原生单位 | 每次任务及完整班次；月度对账 | 完整队列要约至主张及真实支持闲置 | 商户或外包支持场所及实际责任方 | 每参考流 | 事项班次及人员设备映射、仪表和完整寿命记录 |
| cp_route | route | diesel_van;electric_van;diesel_truck | 原生道路车辆活动及完整来源 | D、承运人真实合同动力类型总质量车辆；趟次路段及配对移动 ID；原生毛直接残余目标 h；载货空驶调位失败预订闲置区间；GPS km；实际 kg/m3 及载重体积容量；全部受益者；燃料电力排放清洁站场完整车辆寿命 X | 读取 GPS 时钟承运人仪表及真实预订记录；校准包裹质量尺寸排除实际非随运底纸。c_transport 固定唯一趟次空驶待机分配，车辆 h 的 A 与 X 独立推导。按 a_profile/a_drivers/a_assets 重建完整来源 D，含电池及真实替换一次。匹配上游已含运输、发运及实际外部退货边界；记录消费者步行交接或真实取件。全部实际尝试及处理运输具有互斥阶段责任方。 | h;km;kg;m3;分项原生单位 | 每个路段停站及预留；月度完整来源对账 | 全部尚未由来源承担的入站、外运、失败、退货、空驶及处理阶段 | 每个真实承运人站场车辆及退货交接边界 | 每参考流 | GPS、预订趟次台账、重量容量、配对凭据及完整资源寿命证据 |
| cp_closure | route | retained_fulfilment | 版本化原始权益及政策时钟 | 原始 E；最终 h 及真实协议变更；每个 g/i/s 来源前件；要约支付发运全新完整检验合格交付；政策版本哈希司法辖区范围、各触发点期限单位日历时区截止重置；主张退款退货替换失败事件；L 及后续更正 | 逐个原始 E 对账商户支付处理方承运人保管及支持历史。逐个真实适用政策及截止点执行 c_clock，再按 c_close 计算原生 Q。支付或发运不是收货。实体交付立即关闭保管，不形成至 L 的消费者库存。确认一个最终合格保留 h，已知事项及来源责任已关闭。真实变更或后续更正均保留全部旧 g/i/s、失败事件及以前版本。时钟未知或正量历史未解决阻断关闭；公开商业条款仅为案例快照。 | Item(s);dates | 每次事件政策变化截止及实际最终或后续关闭 | 要约至计算 L 及全部后续有效更正 | 全部关联真实商户提供方承运人及权益记录 | 每参考流 | 协议、政策原件哈希、时钟计算、检验交付事项证据及例外批准 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_native | storage_space;warehouse_work;cpu_service;byte_storage;bandwidth_service;support_work;diesel_van;electric_van;diesel_truck;label_in;lamp_waste;carton_waste;film_waste;paper_waste;liner_waste;label_reject | 对每个 D、原生对象、配置和期间，在半开区间积分原始事件或容量。A_target = A_direct_target + (A_gross - sum(A_direct_all)) * native_d_target/sum(native_d_all)；already_residual 的 A 不重复扣除；already_target 的 A 直接通过一次。cpu_service 及 bandwidth_service 的原生 A 和 native_d 分别为实际分配物理 core*h 与 Mbit/s*h：真实预留及其繁忙闲置子集取并集，再仅增加真正未预留实测占用单元；预留内繁忙用量不得再加一次。native_d 为 byte_storage 的存储 byte*h、storage_space 的占用 m3*h、warehouse_work/support_work 的已映射分配工作站 h、label_in 的合格组件 kg 及废物的同载体净 kg。道路 A 采用 c_transport。保留完整全受益者总量及零事件预留；不得以 Q 代替 A 或给 A 乘资源或资本份额。A 为正而原生分母为零即未解决。 | D;raw_native_meter;A_gross;A_direct_all;A_direct_target;native_d_target;native_d_all | A_target |  |
| c_pool | storage_space;warehouse_work;cpu_service;byte_storage;bandwidth_service;support_work;diesel_van;electric_van;diesel_truck;label_in;lamp_waste;carton_waste;film_waste;paper_waste;liner_waste;label_reject | 对每个同单位原子资源分项 X 及来源 D 独立计算：X_res = X_gross - sum(X_direct_all)；X_target = X_direct_target + X_res * d_target/sum(d_all)，采用 a_drivers/a_assets 的确切分项驱动量。already_residual 跳过扣除；already_target 通过一次。直接归属 ID 不得重复。重建完整毛总量及全部份额、闲置待机容量和缺失受益者；残余不得为负。X 为正而驱动量为零时保留未结负担责任；两者均有证据为零才可记零，未知永远不行。原生 A 不是该资源份额。 | D;X_gross;X_direct_all;X_direct_target;d_target;d_all;ownership_flags | X_target |  |
| c_stock | lamp_pack;sealed_transfer;opened_transfer;lamp_waste | 逐个原始实体成员、状态及守恒原生单位：期初 + 新外部收货 + 实际退货再进入 + 内部转入 + 状态转入 - 内部转出 - 状态转出 - 合格交付 - 完整转出 - 新废物产生 - 有记录损失 - 期末 =0。内部及状态变化配对全局抵消。交付立即结束真实零售保管；L 不形成消费者库存。原始对象标量指示量与分项来源向量平衡分开跟踪：sum(原始发生 X) = 已归属保留或失败 X + 转出或库存携带 X + 未解决 X，且仅对相同原生分项计算。向量相加永远不产生 Item(s)。实际退货保留原始身份；已交付包装未返回不产生虚构去向。 | cp_members;member_state_ledger;original_vector_components | physical_balance;vector_balance;original_count_indicators |  |
| c_pack | carton_in;paper_in | 在一个实测状态内，base_j = actual_contents_kg_j + already_direct_packaging_kg_j；target_added = target_direct + common_residual * base_target/sum(base_all)。全部基数排除该共有成员。毛池先扣除全部直接成员；已经为净值的共有池不再扣除。供货态制造 kg 与实际随运 kg、湿态及任何真实活化水责任方分开保留；未知水分或正共有 kg 而基数为零均不得作零。 | cp_pack;common_residual;base_target;base_all;target_direct | target_added_kg |  |
| c_print | label_in | 验收固定为正确印刷成品组件在放行至包装前通过实际作业检验的时点。其完整来源承担基材、胶黏剂、底纸、印刷能源、完整打印机及所有验收前废次品和处理一次。场内、外包及消费者打印机各自保留原始作业和全来源受益者。按 c_pool 分配残余前导出全部直接归属基材和印刷分项。验收后前景废次品和处理仅由 cp_waste 承担。随运标签 kg = 验收完整组件 kg - 实际剥离底纸 kg - 验收后实际废次或非随运成员。制造保留完整底纸。整张未用废次标签、剥离底纸、附着标签和真实拆下已用标签采用互斥成员 ID；其他分离构造须扩展具名卡。正印刷 X 而合格组件 A 为零，须保留为失败来源负担责任；仅在有证据按 c_final 直接归属因果队列后结清，绝不能丢弃。 | cp_print;accepted_assembly_kg;peeled_liner_kg;reject_noncarried_kg;original_print_X | accepted_source_vector;carried_label_kg |  |
| c_transport | diesel_van;electric_van;diesel_truck | 逐个实际车辆阶段及 D：H_res=H_gross-sum(H_direct_all)；H_target=H_direct_target+H_res*w_target/sum(w_all)。直接小时为互斥唯一路段；already_residual 不重复扣除、already_target 通过一次。活动共享路段 w_j=max(cargo_kg_j/payload_kg,cargo_m3_j/usable_m3)；去除已剥离或非随运成员。失败预订运输采用有证据的预留质量和体积。空驶或调位小时按各受益者载货等效容量小时归属唯一支持趟次；独立预订待机用全受益者预留车辆*h。无支持空趟或正量零驱动量不得作零。对账完整毛小时、全部受益者和实体容量。H 是车辆 h 的 A，不得按车辆寿命削减；燃料、电力、排放、站场及设备为 c_pool 下独立 X。 | cp_route;H_gross;H_direct_all;H_direct_target;w_target;w_all;loaded_equivalent_h;reserved_vehicle_h | A_vehicle_h |  |
| c_waste | lamp_waste;carton_waste;film_waste;paper_waste;liner_waste;label_reject | 逐个真实废物载体原始成员：期初 + 新产生 + 外部重新进入 + 内部转入 + 父项分离子项 - 内部转出 - 移除子项 - 对外接受 - 有记录损失 - 期末 =0。父载体按真实分离子项扣减，只创建该子项，不新增原始产生。以原始 ID 匹配重新进入及再发运。卡数量为跨越声明外部接收方边界的净载体质量：外运 kg 减同来源退回 kg；不得用毛发运量或产生量加库存。逐个真实加工阶段独立保留接受、已处理、拒收、暂存数量及完整阶段 X；每项实际阶段资源计一次，含拒收尝试。不得每次发运默认乘完整处理因子。仅在实际去向处理及全部正暂存或部分处理责任结清后完成；不假定回收率或原生料替代收益。不同组成状态或超出这些卡的分离载体，须先扩展确切原子卡才能使用。 | cp_waste;carrier_members;net_external_kg;actual_stage_resources | net_carrier_kg;actual_stage_X;held_liability |  |
| c_clock | retained_fulfilment | 对 E 和实际政策版本，采集每个适用有限退货、取消、缺陷或担保及管辖主张时钟：规则来源、范围、触发事件、期限单位、日历时区及延期或重置条件。逐个按自身日历规则计算截止点；L=max(全部适用截止点及实际已知主张关闭时间)。替换或真实变更只改变规则确实重置的时钟；保留旧版本及失败事件。不得任意设365天或假定法定期限。适用截止点未知或无限时，在有依据且经独立评审的关闭规则形成前，不得最终结清确认；期间报告原始或右删失观察。实际 L 必须确认没有未解决已知事项；合格实体交付仍为更早的独立事件。后续有效事件重新开启 E 及来源证据并发出版本更正，保留旧 h/E 及 g/i/s，不删除历史。 | cp_closure;policy_versions;trigger_events;calendar_cutoffs;claim_closures | L;versioned_closure |  |
| c_close | retained_fulfilment | Q=按 c_clock 已结清实际历史且有一个最终合格保留完整 h 的不同原始 E 数。一台合格且保留的替换灯满足 E 一次；发运、替换、拒收、取消、未解决或退回且未保留均不新增产出。真实变更保留每个原始来源及失败前件。普通交付后开封及单独财务退款不使已解决合格保留权益失效。必须保留全部正归属资源的零 Q 分层。 | cp_closure;E;h;L;original_source_histories | Q |  |
| c_final | 所有清单行 | 对每个原始 D 和分项，保留原生服务单位 A_target 及独立归属的原生资源单位 X_target。A_target>0 时，f_D=X_target/A_target、n_D=A_target/Q，因此 f_D*n_D=X_target/Q，恰好一次；保留原始 D 身份配置，不得合并不同系数。X 为正而 A=0 时，在归属后保留为因果失败来源分项 X/Q，不得编造因子。最终组合 = sum(全部原始归属分子，含零 Q 分层)/sum(Q)，不得只对正 Q 分层求加权均值。计数用标量总量/Q；向量用各原生分项/Q。参考产出 Q/Q=1 Item(s)。Q=0 或正量来源、数量、分配、去向未解决时，阻断最终每参考流数据；披露原始总量。 | D;A_target;X_target;Q;original_scalar_totals;zero_Q_strata | final_amount_per_reference_flow |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | 所有清单行 | 每个实际交换实例须以原始官方直读响应及凭据哈希绑定确切流，匹配请求 UUID、状态、正式中英文名、类型状态属性单位组单位及介质。不同原件或配置不得借用最终 h 的 UUID。完成前保留候选身份及逐实例完成条件；历史 Count 仅支持单位。 | 确切原始响应及凭据；协议配置证据；每个原始实例绑定 |
| dq_occurrence | 所有清单行 | 对每个过程卡及画像分项，按实际场所期间记录发生、不发生或未知。不发生须以检查加库存、计量及适用责任方合同对账证明。未知不作零；额外材料过程须扩展具名确切方法。保留真实零事件待机及正资源零 Q 分层。 | 签署发生矩阵及完整原始来源阶段台账 |
| dq_complete | 所有清单行 | 独立核验者须以实际原生记录及完整全受益者导出重建每个原始灯具原包装来源和每个服务印刷接收方 X。落实固定 A/X 驱动量、单元并集、完整容量寿命及完整设备替换去重。未来未指定供应商因子不构成缺失方法或来源的完成。 | 分项及来源阶段重建；全受益者及完整设备证据 |
| dq_closure | 所有清单行 | 将实际成员状态来源向量及废物净量阶段平衡对账至仪器分辨率，不得用损失配平。合格交付关闭保管；观察 L 不需正常下游包装去向。最终数据前须解决真实边界内缺失成员、正量未分配来源、部分处理及政策时钟不确定性。 | 签署实体向量接收方时钟对账及真实例外解决 |
| dq_measure | 所有采集协议 | 保留原始值单位、仪表 ID、分辨率、校准日期、责任方、半开区间时区及覆盖。仅按声明抽样设计与变异采样构造状态批次；测量真实质量水分容量及服务等效映射，不用目录默认。量化缺失、相关性及寿命来源不确定性。任何必需字段缺失阻断数值完成。 | 校准、原始记录、抽样、不确定性及缺失登记 |
| dq_sources | 整个研究 | 保留确切来源 URL、版本、哈希及原始地理时间技术阶段。产品及商户页面仅支持其声明特征合同案例，不建立完整 BOM、材料来源、现场交易、监管认证或科学批准。复核研究实际政策及冲突；保留来源变化及全部旧观察。 | 主要原件、凭据、阶段矩阵及实际政策结算证据 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_admission | 整个研究 | 必须以实际类别配置来源证据满足 b_class、b_route、b_source 及 b_packaging。每项必需限定信息必须写入数据集元数据、过程说明、参考备注或等效显式字段，含每个原始实例及 h/E；缺项即适用性不完整。品牌案例页面不满足该义务。 |  |
| v_card | 所有清单行 | 每个正量行实例须有一个确切可计量对象、类型方向状态单位介质及关联协议。不同配置材料来源必须有不同实例及 UUID 证据。保留来源原生 A 和 X，并只执行一次 c_final/Q；不得使用集合标签、Count 代理或混淆产品向量与计数。 |  |
| v_provider | storage_space;warehouse_work;cpu_service;byte_storage;bandwidth_service;support_work;diesel_van;electric_van;diesel_truck;label_in;lamp_waste;carton_waste;film_waste;paper_waste;liner_waste;label_reject | 必须满足 a_profile、a_drivers、a_assets 及原始 D 全受益者重建。拒绝错误原生分母、重复扣直接量、重复预留、未映射容量、完整部件设备重复及正量闲置寿命资源无解释。 |  |
| v_physical | physical;route | 落实 c_stock 及 c_waste 的互斥父子成员、接收方净交换及每个实际阶段 X 一次。不得形成至 L 的消费者库存或要求正常下游包装处置。真实部分来源成员处理负担责任仍未完成。 |  |
| v_output | retained_fulfilment | 必须满足真实 c_clock 关闭及 c_close 的 Q>0；一个最终合格保留替换件可满足 E 一次。c_final 纳入失败及零 Q 原始分子。保留真实变更及后续版本更正；允许普通下游开封。 |  |
| v_release | 整个研究 | 独立评审前保持 candidate/authored_methodology。作者双语对齐及有限检查不批准科学、实际流 UUID、外部翻译或发布。最终数值使用要求完整来源身份计量画像时钟去向证据及披露不确定性。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 针对声明合格类别配置队列的含货物从摇篮至零售完成结果；候选方法 |
| downstream_use | secondary_dataset；仅在明确声明适用性且证据完成时可作 background_dataset |
| allowed_use | 纳入完整上游货物及归属失败资源的原始权益零售建模 |
| excluded_use | 照明性能等价、灯泡使用报废足迹、排除产品路线，或未经边界调整的增量服务比较 |
| required_metadata | 全部必需限定信息及实际交换实例；政策时钟 L 与交付分开；原始 D/A/X/Q；完整来源及平衡 |
| required_quality_disclosure | 候选未绑定状态、缺失、来源时钟寿命不确定性、零 Q 负担及全部未解决条件 |
| update_trigger | 实际类别配置来源政策路线资源边界变化或有效后续权益来源更正 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-lighting-2026 | official_guidance | 联合国 CPC3.0 子类62343; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62343; 快照2026-11-24; sha256:51babb24e03ceb32270d35456286ff27c26be5c6fdb8eae95b2f04c24b00d9b1 | 官方层级6/62/623/6234/62343及465组说明；本类别渠道为更窄子集，不是全部照明贸易 |
| ikea-uk-tertial-2026 | standard | 宜家英国 TERTIAL 深灰色工作灯404.508.02; https://www.ikea.com/gb/en/p/tertial-work-lamp-dark-grey-40450802/; 快照2026-11-24; sha256:c0aa6b46f48ab9f6812a7272873e420977ca79bb5052cc7fd16e22025f13b62f | 仅 IKEA 参考案例：声明的钢及 ABS 构造、E27 及不含灯泡；不提供全类 BOM、原料来源、质量、实际功耗、寿命或认证 |
| ikea-uk-delivery-2026 | standard | 宜家英国交付服务; https://www.ikea.com/gb/en/customer-service/services/delivery/; 快照2026-11-24; sha256:e7baa1158b8e90d7ee38a95ca0717d9c452090eb9ed98281777ec6266de04ade | 仅 IKEA 案例：依实际结算的送货资格；每个研究仍须实际商户承运人及路线证据 |
| ikea-uk-terms-2026 | standard | 宜家英国一般条款与条件; https://www.ikea.com/gb/en/customer-service/terms-conditions/general-terms-and-conditions-pubf0169731/; 快照2026-11-24; sha256:764c2809b7e7cba910d76a5b2ddf22d2af10f09a98514e56b9fdc4003078957c | 仅 IKEA 案例：要约支付发运交付失败退货区分；不提供全类合同或法律认证 |
| ikea-uk-returns-2026 | standard | 宜家英国退回政策; https://www.ikea.com/gb/en/customer-service/returns-claims/return-policy/; 快照2026-11-24; sha256:ccbfd353da426814f0f7d1a7256ad7becab597e5135a325a5daf2202066b5bd3 | 仅 IKEA 案例：实际政策区分；365天不是全类 L、寿命或法定主张截止点 |
| ikea-uk-parcel-returns-2026 | standard | 宜家英国包裹退回; https://www.ikea.com/gb/en/customer-service/returns-claims/return-policy/parcel-returns-puba05b9fd0/; 快照2026-11-24; sha256:490acc3cf30de4fdbe48060a5cc988e32151f072a7e3ef2375673b67a6f573e4 | 仅 IKEA 案例：包裹资格；不提供全类重量尺寸限值或假定退货方式 |
| brilliant-hobby-2026 | standard | Brilliant Hobby10802/06; https://brilliant-ag.com/en/hobby-desk-clamp-light-black/10802-06; 出版方网页工具呈现快照2026-11-26; sha256:9949d773ebc32ebcb8d0de86d60b99918cdc06d617afc1ffebd7a5ba2963db96 | 独立制造商案例：夹具关节调节、E27、不含灯泡及一般金属；无合金 BOM 来源寿命数量。保留网页直读响应；HTTP 状态未提供。相互冲突电线字段未采用。 |
