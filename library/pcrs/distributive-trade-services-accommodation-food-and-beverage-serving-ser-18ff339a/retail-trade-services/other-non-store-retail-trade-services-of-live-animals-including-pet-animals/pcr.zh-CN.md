---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-live-animals-including-pet-animals
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含货物负担的活体观赏金鱼市场摊位零售

## 1. 范围与适用性

在临时市场摊位面对面向最终家庭饲养者销售人工繁育活体淡水观赏金鱼 Carassius auratus，采用公路运输及受控淡水暂养。按实际品系、生命阶段、大小/生物量组、健康状态、繁育来源、水化学、鱼缸配置和市场期间分别建立同质组g。品牌、繁育者及个体尺寸用于追溯，不是通用准入默认值。 野捕鱼或食用鱼、其他分类群或身份不明的杂交鱼、摊位内繁殖/产卵、固定店铺或互联网/邮购销售、转售批发以及最终交付后的客户宠物饲养均不在声明类别内。航空货运、向开放水体排放/放生及零售商施药不属于本声明路线；若实际发生须明确增修边界/卡/协议，不能静默删除其责任。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-live-animals-including-pet-animals |
| classification_refs | CPC 3.0 62414; narrower |
| covered_products | 在临时市场摊位面对面向最终家庭饲养者销售人工繁育活体淡水观赏金鱼 Carassius auratus，采用公路运输及受控淡水暂养。按实际品系、生命阶段、大小/生物量组、健康状态、繁育来源、水化学、鱼缸配置和市场期间分别建立同质组g。品牌、繁育者及个体尺寸用于追溯，不是通用准入默认值。 |
| excluded_products | 野捕鱼或食用鱼、其他分类群或身份不明的杂交鱼、摊位内繁殖/产卵、固定店铺或互联网/邮购销售、转售批发以及最终交付后的客户宠物饲养均不在声明类别内。航空货运、向开放水体排放/放生及零售商施药不属于本声明路线；若实际发生须明确增修边界/卡/协议，不能静默删除其责任。 |
| representative_product | 人工繁育活体观赏金鱼（Carassius auratus） |
| production_route | 繁育及准备至供应商发运→公路转运及适应→受控鱼缸暂养与摊位面对面交易→匹配的鱼/水/袋交付→原订单退回及索赔结清。 |
| market_state | 活体、人工繁育、非食用观赏鱼，实际品系/生命阶段/体型/健康状态分别记录。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 含货物负担的一尾活体观赏金鱼市场摊位零售履约 |
| How much | 一尾最终合格留存活鱼权益，1 Item(s)；不是一袋或一次交易。 |
| How well | 符合实际约定物种/健康及交付水/包装条件，按reference_gate验收。 |
| How long or cycle | 从供应发运至闭合队列原订单责任结清；晚到事件修订原记录。 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 含货物负担的一尾活体观赏金鱼市场摊位零售履约 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际物种/品系/生命阶段/体型与健康；g和来源队列；市场渠道/当地许可；水化学/暂养配置；实际B/D/Q和原生单位；关口/资源所有者/退回索赔时钟；实测数量/不确定性/未验证身份。 |

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_count | retail_service | 物品数量 | Item(s) | 最终Q只按c_reference计数；所有内部鱼、水、气、饲料及服务原生量独立采集，不固定为1。 |
| m_conversion | all inventory rows |  |  | 保留数量、湿质量、水质量、干物质及气体基准。1t=1000kg，1h=3600s；体积转质量须实际温度和密度，气体转质量须实际组成/温压及仪表校准方法。未知换算使结果不完整。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 完整繁育来源至供应发运，随后实际运输/暂养/摊位销售及原订单责任；不以零负担活鱼开端。 |
| starting_condition_role | 含货物上游界面和现场零售采集边界 |
| product_classification_scope | CPC3.0 62414; narrower |
| recursive_input_rule | 内部转移和退回不递归投入最终零售服务；原鱼及其向量只计一次。 |
| upstream_dataset_requirement | 每个货物/材料/服务来源须指定实际对象、组成/状态、所有者、关口、原始资源向量B和原生分母D、地理/时间、模型及哈希。繁育来源覆盖实际g的亲本分配、繁育/养成、饲料、水、能源、处理、死亡、基础设施及至供应发运的准备。不用泛称鱼质量来源，也不把养殖场关口设零负担。上游损失应已体现在供应合格产出D中，不再次乘死亡系数。鱼采用a_breeding/c_fish固定的原ID发运专属B_dispatch/D_dispatch及阶段库存闭合；其他原生因子W_k=B_k/D保留准确来源范围。匹配实际原生量只乘一次并只除Q一次。采用任何完整服务前核查其全部来源资源。 |
| disclosure | 声明实际g、完整关口、所有者/来源哈希、方法、采集缺口及未验证身份；候选方法不是完整现场数据或许可证明。 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | 在临时市场摊位面对面向最终家庭饲养者销售人工繁育活体淡水观赏金鱼 Carassius auratus，采用公路运输及受控淡水暂养。按实际品系、生命阶段、大小/生物量组、健康状态、繁育来源、水化学、鱼缸配置和市场期间分别建立同质组g。品牌、繁育者及个体尺寸用于追溯，不是通用准入默认值。 野捕鱼或食用鱼、其他分类群或身份不明的杂交鱼、摊位内繁殖/产卵、固定店铺或互联网/邮购销售、转售批发以及最终交付后的客户宠物饲养均不在声明类别内。航空货运、向开放水体排放/放生及零售商施药不属于本声明路线；若实际发生须明确增修边界/卡/协议，不能静默删除其责任。 准入g前核对实际市场场所、交易渠道、最终用途、供应分类鉴定记录以及实际适用的当地许可/健康文件。分类包含不等于许可证，也不证明任何地区允许宠物市场。 | un-cpc; un-route; usgs |
| reference_gate | retail | 参考对象为一尾最终留存、身份正确、存活且合格的鱼，不是一袋、一次交易或一千克。供应放行及商户/客户验收记录实际健康、数量、水及运输配置；采用实际约定规格，不搬用案例健康评分、温度、密度或禁食时长。合格替换只履行原权益一次。记录独立鱼ID或守恒批次/数量子组；同一鱼退回再售不成为新的繁育输入。 | uf-transport; uf-shipping |
| cohort_gate | retail | 在首次供应发运时定义完整g队列，追踪每尾原鱼的交付、退回/替换、死亡、拒收、转移及期末状态。完成单位数据集要求所有队列库存和原订单索赔结清且Q>0；未解决的期末活鱼库存或缺失去向属不完整，不是零或假定售出。未结清时保留已测初步总量。可恢复的供应退回随该鱼转移来源负担，零售商导致的运输/照料资源仍保留。本零售队列负责的不可恢复损失及失败前序的负担只归成功Q一次，不再把相同繁育向量赋给死鱼处置。 |  |
| source_gate | retail | 每个货物/材料/服务来源须指定实际对象、组成/状态、所有者、关口、原始资源向量B和原生分母D、地理/时间、模型及哈希。繁育来源覆盖实际g的亲本分配、繁育/养成、饲料、水、能源、处理、死亡、基础设施及至供应发运的准备。不用泛称鱼质量来源，也不把养殖场关口设零负担。上游损失应已体现在供应合格产出D中，不再次乘死亡系数。鱼采用a_breeding/c_fish固定的原ID发运专属B_dispatch/D_dispatch及阶段库存闭合；其他原生因子W_k=B_k/D保留准确来源范围。匹配实际原生量只乘一次并只除Q一次。采用任何完整服务前核查其全部来源资源。 |  |
| laboratory_gate | retail | 每项必需水分/组成/气体通量或其他实验分析，均有实际服务方、方法、仪器、样品组及唯一标识的有界测量运行，起止为制样至测量及清理。一Item(s)是此已定义运行，不是未定义小时或无关分析的混合篮子。不同方法、样品负载、时长和资源分别保留来源实例。完整来源包括实验人员、仪器和资本/维护、校准/空白/失败运行资源、电力/水/气体/试剂/耗材、送样以及准确实验残余的搬运和处理。自有实验采用相同有据来源及归属。原商品试样只继承货物向量一次，不在实验来源再购买；唯一试样ID关联取样/移出/退回及本征实物账，破坏性试样不得进入合格Q。实际切碎、干燥或化学改变的残余在实验来源中按准确身份、数量及接收阶段核算，不塞入完整商品废物卡。残余实际返回商户时，须先增准确状态交换，并把对应处理责任从实验来源移出才能完成。商户作业/电力、运输及废物来源排除相同实验组件；goods已含的上游供应者试验不得再计。方法/来源/资源/去向未知仍属不完整。 破坏性或试剂制样仅限唯一标识的已移出试样，不允许据此处理保留待售产品。已归专门生物交换卡的实际试样生理交换须从实验来源排除，试验暴露仅计入责任组一次。试剂、仪器燃烧及化学改变试样的排放仍归实验过程来源，与完整商品生理通量区分。 |  |
| holding_gate | retail | 鱼在有标识的淡水鱼缸内暂养，计量实际换水及曝气。测实际投喂量和回收残饵；禁食须有饲养事件证据，不默认排除饲料。按cp_care在接收、每次转移、交付前及保管中观察温度、pH、溶解氧、总氨氮、亚硝酸盐、碱度、硬度和应激表现。负责的合格饲养者在操作前记录与物种/大小/状态匹配的饲养限值及频次，连续记录温度/溶解氧，并在每次事件测水化学；本PCR不宣称福利合规或规定剂量。实际紧急处置、隔离、施药、新增加热/制冷或不同化学处理须补齐准确卡/协议后才能完成，同时保留已发生全部负担。 | uf-transport; uf-shipping |
| water_gate | retail | 购入已制备淡水是具有实际水化学组成的一个实体产品，匹配来源包含交付前处理及溶解组分。零售补水、换水及交付水分别测量；运输水计入货运毛重。购入瓶装氧是产品，经曝气从环境空气转入的氧是基本资源，购水中已有溶解氧不再另记空气输入。鱼从缸水摄氧属内部代谢，其本身不是空气资源交换。按c_gas保留溶解气体库存和实际转移。不假定直接取地表水或向开放水体排放。 | uf-transport |
| waste_gate | retail | 将实际用后暂养/运输水及全部悬浮/溶解粪便、饲料和含氮物质作为一个经组成表征的废水载体交明确接收者。其总氨氮/亚硝酸盐/硝酸盐/COD/固体是组成及处理参数，不是额外基本排放或附加载体质量。实际完整死鱼取出后单独称量，排出的水归废水不再计入死鱼。每个实际处理阶段记录验收kg和拒收/再发运。废物输出作为交接证据不另附第二处理负担；匹配的处理输入承担资源及排放来源。没有记录不得假定排入淡水或下水道。向空气的实际气体转移与随废水输出的溶解库存分开。 | uf-transport |
| service_gate | retail | 鱼缸资本服务按可用鱼缸m3*h计，包括已安装鱼缸/气泵/管路/抄网/称量及监测套件的资本和修理来源；排除已单列的运行电、水、饲料、氧、卫生和废物处理。卫生是一个实际完整鱼缸清洁/消毒操作，按清洁湿润表面积m2计，其可查来源含实际药剂配方、剂量、水、能源、用后液及处理；其发生在暂养水关口外，不再通过水/废水卡计费。摊位空间按占用m2*h计，含构筑物/照明/公共场地资源，排除已单独计量项。零售工作按实际活跃人时计明确销售/照料管理资源来源，排除已计的鱼缸/摊位/运输/卫生资源。自营和外包操作采用同样的资源清单及所有者图，不用费用代理。完整套件与其已含部件不得同时加入。 |  |
| pack_gate | retail | 消费者交付使用实际LDPE鱼袋和天然橡胶封口圈；分别记录准确配方和新增kg，不用袋数乘默认袋重。原入场运输容器及其复用寿命/清洗/返运只归实际供应/货运来源一次，不每次复用重计制造。记录每个实际包装成员和归属。其他实际塑料/复合物/封口/标签或报废原包装须在数据集完成前增加准确材料及处理卡，不能因所列材料不符就删除真实范围。客户正常交付后包装处置在外；零售商导致的拒收/退回包装仍纳入。 | uf-shipping |
| payment_gate | retail | 现金及电子交易均可准入。电子支付须分别识别每个实际服务方、终端/平台、配置、事件类型（授权、扣款、结算、取消、撤销、退款或争议）及结果，含失败尝试；事件ID及服务方阶段身份唯一。使用完整的事件特定来源，记录实际终端/服务器/网络/存储/留存、服务方人工、资本和维护资源。商户人时仅含商户自有工作，排除本事件来源已含的服务方工作或设备资源。工作/摊位来源出现的终端和通信资源须在采用前从一方归属剔除。费用、付款金额及交易数乘不相关通用因子不是环境活动。仅现金或某类事件未发生须完整现金/处理方交易对账，不能假定为零。 |  |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 含货物负担的活体观赏金鱼市场摊位零售 | required | 实际满足scope_gate的闭合队列 | foreground | retail_service |

### 过程：含货物负担的活体观赏金鱼市场摊位零售 (`retail`)

#### 输入

##### 产品流

###### 人工繁育活体观赏金鱼（Carassius auratus） (`fish`)

一个实际g特定活体原鱼。按c_fish只计繁育输入一次；水和运输分列。

- 选定流: 人工繁育活体观赏金鱼（Carassius auratus）
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_fish/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_fish`

###### 金鱼暂养用已制备淡水 (`water`)

供应发运关口后消耗的新增已制备淡水，含实际溶解组分及匹配制备来源。随进鱼已有携水另列实体期初/接收台账，其已含供应来源不得在此重复计入。

- 选定流: 金鱼暂养用已制备淡水
- 流属性/单位: 质量 / kg
- 数量规则: A_water/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_care`

###### 干燥全价膨化金鱼颗粒饲料 (`feed`)

准确实际组成及水分；饲料交付来源只计供应商所有的可周转容器范围一次；不虚构禁食。

- 选定流: 干燥全价膨化金鱼颗粒饲料
- 流属性/单位: 质量 / kg
- 数量规则: A_feed/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_care`

###### 压缩氧气 (`oxygen`)

实际从气瓶送入鱼袋或鱼缸的氧；气瓶制造/周转/充装只计入气源一次，按校准用量计气体质量，不用购瓶数。

- 选定流: 压缩氧气
- 流属性/单位: 质量 / kg
- 数量规则: A_oxygen/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_gas`

###### 暂养设备电表关口低压电力 (`electricity`)

计量实际水泵、曝气及准入设备用电；鱼缸资本来源内不重复电力。

- 选定流: 暂养设备电表关口低压电力
- 流属性/单位: 能量 / kWh
- 数量规则: A_electricity/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 低密度聚乙烯鱼类运输袋 (`bag`)

准确配方的新袋首次消耗量，含因果相关未用报废袋；真实复用不产生新输入。

- 选定流: 低密度聚乙烯鱼类运输袋
- 流属性/单位: 质量 / kg
- 数量规则: A_bag/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_materials`

###### 天然橡胶鱼袋封口圈 (`band`)

准确天然橡胶配方；不相容的合成封口件是另一身份，不属本卡。

- 选定流: 天然橡胶鱼袋封口圈
- 流属性/单位: 质量 / kg
- 数量规则: A_band/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_materials`

###### 容器内活体金鱼公路货运 (`freight`)

一个实际承运者/车辆/闭合行程/g活动实例，按a_drivers及c_transport保留唯一路段ID及其独立归属资源向量；不逐路段重复整行程空驶或固定负担。

- 选定流: 容器内活体金鱼公路货运
- 流属性/单位: 运输活动 / tkm
- 数量规则: A_freight/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_transport`

###### 已安装玻璃金鱼暂养缸套件资本服务 (`tank_capital`)

按service_gate的完整声明套件及修理资源来源，以实际容量时间及寿命分母计，不是未定义设备件数。

- 选定流: 已安装玻璃金鱼暂养缸套件资本服务
- 流属性/单位: 体积时间 / m3*h
- 数量规则: A_tank_capital/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 金鱼暂养缸清洁消毒服务 (`hygiene`)

一个实际完成的清洁操作及化学配方特定完整来源；按service_gate确定所有者及独立关口。

- 选定流: 金鱼暂养缸清洁消毒服务
- 流属性/单位: 已清洁表面积 / m2
- 数量规则: A_hygiene/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 临时市场摊位空间服务 (`stall`)

实际占用/预留面积及半开时间区间，完整构筑物/公共资源来源扣除已单列资源。

- 选定流: 临时市场摊位空间服务
- 流属性/单位: 面积时间 / m2*h
- 数量规则: A_stall/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 市场摊位金鱼销售及照料管理工作服务 (`work`)

实际活跃人时，含失败交易、饲养记录及退回；按service_gate固定有限所有者/资源来源。

- 选定流: 市场摊位金鱼销售及照料管理工作服务
- 流属性/单位: 工作时间 / h
- 数量规则: A_work/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 金鱼暂养废水处理服务 (`treat_water`)

按实际接收者/路线/阶段验收载体kg计，完整处理来源包含该准确废物载体的收集/运输/拒收或逆向转运、处理资源及排放。每次废物移动只归一个处理阶段来源一次；活金鱼货运不承运本废物，不能用于本卡。验收kg为零但已发生收集/运输资源时保留未分量/不完整，不设零负担。

- 选定流: 金鱼暂养废水处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_water/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 完整死亡观赏金鱼尸体处理服务 (`treat_fish`)

按实际接收者/路线/阶段验收载体kg计，完整处理来源包含该准确废物载体的收集/运输/拒收或逆向转运、处理资源及排放。每次废物移动只归一个处理阶段来源一次；活金鱼货运不承运本废物，不能用于本卡。验收kg为零但已发生收集/运输资源时保留未分量/不完整，不设零负担。

- 选定流: 完整死亡观赏金鱼尸体处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_fish/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃低密度聚乙烯鱼袋处理服务 (`treat_bag`)

按实际接收者/路线/阶段验收载体kg计，完整处理来源包含该准确废物载体的收集/运输/拒收或逆向转运、处理资源及排放。每次废物移动只归一个处理阶段来源一次；活金鱼货运不承运本废物，不能用于本卡。验收kg为零但已发生收集/运输资源时保留未分量/不完整，不设零负担。

- 选定流: 废弃低密度聚乙烯鱼袋处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_bag/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃天然橡胶鱼袋封口圈处理服务 (`treat_band`)

按实际接收者/路线/阶段验收载体kg计，完整处理来源包含该准确废物载体的收集/运输/拒收或逆向转运、处理资源及排放。每次废物移动只归一个处理阶段来源一次；活金鱼货运不承运本废物，不能用于本卡。验收kg为零但已发生收集/运输资源时保留未分量/不完整，不设零负担。

- 选定流: 废弃天然橡胶鱼袋封口圈处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_band/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 电子零售支付处理事件服务 (`payment`)

一个可追踪且服务方/配置/类型/结果明确的处理事件，按payment_gate及c_payment计数；不是费用、成功销售或未定义计算时间。条件未发生须完整交易对账。 完整目标资源因子仅在c_target_resources逐组件归属后形成；全供应方均值仅作诊断，不得替代。保留原生活动及零活动绝对资源路径。

- 选定流: 电子零售支付处理事件服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_payment/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_payment`

###### 金鱼保管样品实验室测量运行服务 (`laboratory`)

按laboratory_gate及c_laboratory的一次实际方法/仪器/试样负载/运行结果实例，包含完整实验资源及残余来源，不重复商品试样负担。

- 选定流: 金鱼保管样品实验室测量运行服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_laboratory/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_laboratory`

##### 废物流

##### 基本流

###### 从环境空气转入暂养水的氧 (`air_oxygen`)

环境交换量为c_gas下分辨率限定的有向净界面量，不是隐藏同时双向毛量。仅实际正向空气到水氧转移；排除购氧及随购水输入的溶解氧，不按投喂臆算鱼代谢摄氧。

- 选定流: 从环境空气转入暂养水的氧
- 流属性/单位: 质量 / kg
- 数量规则: A_air_oxygen/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_gas`

###### 从环境空气转入暂养水或留存冷凝水的水蒸气 (`vapour_uptake`)

环境交换量为c_gas下分辨率限定的有向净界面量，不是隐藏同时双向毛量。实际环境水蒸气摄入，含实测保管边界内冷凝；摄入与蒸发及留存液体库存分开记录，不再附第二淡水制造因子。

- 选定流: 从环境空气转入暂养水或留存冷凝水的水蒸气
- 流属性/单位: 质量 / kg
- 数量规则: A_vapour_uptake/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_gas`

#### 输出

##### 产品流

###### 含货物负担的一尾活体观赏金鱼市场摊位零售履约 (`retail_service`)

按reference_gate和c_reference的一份最终合格权益；实体鱼/水/包装包含在含货物服务内，不是另获抵扣的共产品。

- 选定流: 含货物负担的一尾活体观赏金鱼市场摊位零售履约
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_fish`

##### 废物流

###### 金鱼暂养废水 (`waste_water`)

实际物理分离且状态有据的载体；仅交接输出，处理服务只配对一次，不附加所含物质排放。

- 选定流: 金鱼暂养废水
- 流属性/单位: 质量 / kg
- 数量规则: A_waste_water/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 完整死亡观赏金鱼尸体 (`waste_fish`)

实际物理分离且状态有据的载体；仅交接输出，处理服务只配对一次，不附加所含物质排放。

- 选定流: 完整死亡观赏金鱼尸体
- 流属性/单位: 质量 / kg
- 数量规则: A_waste_fish/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃低密度聚乙烯鱼袋 (`waste_bag`)

实际物理分离且状态有据的载体；仅交接输出，处理服务只配对一次，不附加所含物质排放。

- 选定流: 废弃低密度聚乙烯鱼袋
- 流属性/单位: 质量 / kg
- 数量规则: A_waste_bag/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃天然橡胶鱼袋封口圈 (`waste_band`)

实际物理分离且状态有据的载体；仅交接输出，处理服务只配对一次，不附加所含物质排放。

- 选定流: 废弃天然橡胶鱼袋封口圈
- 流属性/单位: 质量 / kg
- 数量规则: A_waste_band/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

##### 基本流

###### 从暂养水或鱼袋释放至环境空气的氧 (`oxygen_air`)

环境交换量为c_gas下分辨率限定的有向净界面量，不是隐藏同时双向毛量。实际反向氧转移，与空气摄入分别测量。

- 选定流: 从暂养水或鱼袋释放至环境空气的氧
- 流属性/单位: 质量 / kg
- 数量规则: A_oxygen_air/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_gas`

###### 释放至环境空气的生物源二氧化碳 (`co2_air`)

环境交换量为c_gas下分辨率限定的有向净界面量，不是隐藏同时双向毛量。仅按饲料及溶解碳来源核实的实际前景CO2转移中生物源部分；不把随废水输出的溶解部分同时记为空气排放。碳来源未知或非生物源碳须独立准确身份及补全，不能自动归生物源。

- 选定流: 释放至环境空气的生物源二氧化碳
- 流属性/单位: 质量 / kg
- 数量规则: A_co2_air/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_gas`

###### 释放至环境空气的氨 (`nh3_air`)

环境交换量为c_gas下分辨率限定的有向净界面量，不是隐藏同时双向毛量。实际排入空气的NH3气体质量，不是总氨氮浓度或全部鱼氮排泄。

- 选定流: 释放至环境空气的氨
- 流属性/单位: 质量 / kg
- 数量规则: A_nh3_air/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_gas`

###### 释放至环境空气的水蒸气 (`vapour`)

环境交换量为c_gas下分辨率限定的有向净界面量，不是隐藏同时双向毛量。实际蒸发水损失，修正进气湿度及冷凝；维持水台账。

- 选定流: 释放至环境空气的水蒸气
- 流属性/单位: 质量 / kg
- 数量规则: A_vapour/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_gas`

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_breeding | retail | 在每个繁育来源内，先把有实体追踪的亲本/产卵/孵化操作直接归给实际繁殖事件。多个事件共享的亲本照料剩余资源，按记录的繁殖/暂养窗口内，各事件所占且不重叠的实测亲本活生物量kg乘小时，在全部事件及去向间分配。每个亲本小时只进入驱动一次；共享非生产性维持仍保留在剩余池，使用同一全事件权重。没有正事件分母时来源不完整，不置零。在每事件内，其亲本/产卵资源按全部实际有活力后代向育苗环节的放行数在所有g及去向间分配：share_g=N_viable_released_g/sum_all_g_and_destinations(N_viable_released)。放行数独立清点，不得让某g排除其他去向而取得事件池100%；失败卵和无活力鱼苗保留为事件损失，不作为获抵扣共产品。养成水/饲料/能源在同分类群/生命阶段/水管理条件内按实测活后代生物量时间分配。保留品系/大小/来源队列和全部损失继承。在每个亲本/事件/育苗/养成阶段交接保留原批ID及实际归属资源向量。对每个相容来源组件核对V_open+V_added+V_transfer_in=V_dispatch+V_other_transfer_out+V_close；阶段死亡资源按上述固定驱动留在其存活/损失责任队列。V_open/close包括活体在制品及其继承的实际向量，不仅是成鱼数量。其他发运和可恢复转移各带原向量，不得将全期间生产资源仅除本批发运数。在供应发运关口，B_dispatch仅为该g及发运批实际合格鱼所携累计向量，含已归属损失一次；D_dispatch为这些鱼独立清点的合格尾数。W_k=B_dispatch,k/D_dispatch仅用于匹配原鱼；采用已限定发运来源后，不再扣一次库存或转移向量。内部卵数、放行鱼苗数及亲本占用数独立采集，绝不设为最终零售Q。设施/设备资本按全部受益者的完整有据寿命容量时间分配，不按价格或把不同鱼等分。谱系、阶段、驱动或分母缺失阻止来源完成。 |  |
| a_direct | retail | 每个来源组件在计算前必须声明且有证据支持以下唯一一条路径。总池GROSS：B是含全部受益者互不重叠直接量T_j的原始总池，R=B-sum_j T_j，再X_g=T_g+R*w_g/sum_j w_j。剩余RESIDUAL：R有据表明已扣除全部直接量，直接使用X_g=T_g+R*w_g/sum_j w_j，不再扣一次。已分配ALREADY ALLOCATED：来源给出有据的目标绝对归属向量X_g，原样采用，不再加T或乘份额。若该已分配来源明确以原生单位因子f_g给出，则只乘匹配实际原生活动A_g一次得到X_g=A_g*f_g，不能再除原来源D。每条路径均将所得绝对X_g只除最终Q一次，或等价地以A_g/Q乘f_g一次。记录来源模式、关口、单位、直接部分包含状态、全受益者分母及来源哈希；模式不明或分母缺失/为零属不完整。不同g/所有者/阶段保留独立向量及实际原生单位。 |  |
| a_drivers | retail | 共享暂养饲料/水/曝气在直接归属后，同物种/大小/水管理条件内按实际鱼生物量kg乘占用小时分配，不推断跨物种代谢等价。鱼缸资本按有据总服役寿命及全部受益者的可用容量m3*h分配，因果修理先直接归属。摊位/公共资源按预留m2*h、劳动按活跃人秒、卫生按实际清洁m2分配。公路运输将每个车辆路段唯一归入一个闭合tour_id，记录起止、正/逆/空驶/停留路段和全部货载受益者。先对全部受益者剔除可直接归属资源。剩余完整行程资源向量R_t固定采用唯一权重w_t,g=sum_loaded_segments(gross_kg_g,s*distance_km_s)，分配X_t,g=T_t,g+R_t*w_t,g/sum_all_g(w_t,g)。共用满载、空驶、调位和停留资源都用同一质量距离权重，不另选时间法再次分配，也不逐路段重复。车辆寿命资本/待机资源按实际完整行程车辆小时除全部寿命行程车辆小时进入行程向量，非行程闲置资源仍留在寿命池。全受益者分母缺失或为零时，保留明确未分量并判数据集不完整，不能置零。原生来源B/D独立于最终Q。 |  |
| a_no_credit | retail | 死鱼、丢失鱼、退回水或废物回收均不获负担抵扣。周转资产保留所有者/寿命来源；复用不等于零维护。饲料/生长/呼吸采用实测质量/元素平衡，不按价格把动物营养分配到零售服务。最终交付后客户饲养及其饲料/能源在外，零售商负责的原订单索赔仍属本队列。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_fish | retail | fish; retail_service | 鱼队列及权益台账 | g; species_evidence; variety; life_stage; source_lot; fish_or_subgroup_id; count; sampled_live_mass_kg; source_B; source_D; source_hash; dispatch; receipt; transfer; death; returned; retained; claim_clock; permission; gross_customer_handover_count; gross_customer_return_count; supplier_transfer_out; opening_count; closing_count; breeder_id; breeding_event_id; parent_biomass_kg; reproductive_window_start_end; viable_offspring_release_count; internal_hatchery_losses; original_stage_lot_ids; opening_WIP_vector; added_stage_vector; transfer_in_vector; other_dispatch_vectors; recoverable_transfer_out_vector; closing_WIP_vector; B_dispatch; D_dispatch | 商户将供应放行与清点活鱼接收、每尾/子组转移、客户验收及死亡记录核对。按供应分类和合格检查识别物种，排除身份不明杂交鱼。以去皮盛水容器/抄网方案测代表性活体生物量并减少搬动，记录样本尾数/总水校正、不确定性及保管中变化；不臆造鱼kg。保留实际当地要求及许可证据、适用退回时钟触发/单位/时区及至结清的已知索赔。 对繁育来源，取得亲本ID、实测亲本生物量及不重叠繁殖/暂养事件窗口、事件直接资源、全事件剩余池、实际有活力育苗放行数及后续养成/发运台账。对失败卵/苗及非生产性亲本照料对账，不丢弃资源；按a_breeding独立于零售Q核实内部来源计数。采集原ID的期初期末活体在制品及累计资源向量、阶段新增和全部实际发运/转移向量；来源责任人在给出实际合格鱼B_dispatch/D_dispatch前核对组件守恒。库存谱系缺失不允许改用期间平均生产分子。 | Item(s); kg; h | 每次转移/索赔及每日全库存对账 | 完整队列从首次发运至最终结清 | 全部实际供应/承运/保管/摊位/接收者 | per reference flow | 签字放行/清点/健康/交接记录、校准秤及采样方案、政策及许可记录 |
| cp_care | retail | water; feed | 鱼缸饲养及水/饲料台账 | tank_id; fish_g; biomass_kg; occupied_start_end; water_in_out_stock_kg; feed_offered_recovered_kg; feed_composition; moisture; T; pH; DO; TAN_N_mg_L; nitrite_basis; nitrate_basis; COD; suspended_solids; chlorine; method; detection_limit; supplier_carried_water_kg; gross_handover_water_kg; gross_returned_water_kg; independent_sample_in_out_kg; spill_recovery_destination_kg; condensate_stock_kg; tank_bag_pipe_sample_wastewater_open_close_kg; fish_body_water_change_kg; reaction_water_method; dry_material_H_O_analysis; dissolved_species_H_O; microbial_stock_change; reaction_water_uncertainty; nonwater_H_atom_mol_in_out_open_close; nonwater_O_atom_mol_in_out_open_close; actual_H2O_kg_per_mol; analytical_recovery; elemental_covariance | 饲养者在鱼缸关口称每次加/排水及投喂/回收饲料；体积读数须实测密度和温度。连续记录温度/溶解氧，在接收、每次换水/转移及交付前测水化学，至少每日交叉检查，条件变化时记录提高频次。每日操作前用标准校准探头，记录实验室空白/重复样及单位。对无投喂期间明确记录原因，不以缺失数据替代。以N计的总氨氮不等于NH3质量，保留离子/元素基准。不把来源案例限值用作合规验收。有资质实验室为c_balance对匹配干饲料、鱼体/微生物生物量、留存固体及溶解物种进行与水分分开的H/O组成分析，保留样品身份、分析方法、空白、库存变化和气体记录。反应水采用c_balance固定的非水元素平衡，独立于液体水账测量每条非H2O氢、氧流股及库存，明确化学物种/水分分离、分析回收/空白并传播协方差。有据反应身份可用于佐证，但不能替代缺失元素量；不得以液体水账剩余拟合W_reaction_net。 | kg; h; degC; mg/L; pH | 每次事件及连续温度/溶解氧；至少每日水化学交叉检查 | 完整队列从首次发运至最终结清 | 全部实际供应/承运/保管/摊位/接收者 | per reference flow | 校准秤/探头/实验单、批次配方、完整水/饲料平衡及饲养记录 |
| cp_gas | retail | oxygen; air_oxygen; oxygen_air; co2_air; nh3_air; vapour; vapour_uptake | 实际气水界面通量 | tank_or_bag_id; gas_in_out_flow; O2_CO2_NH3_H2O_concentration; dry_wet_basis; molar_mass_basis; T_K; P_Pa; humidity; cylinder_use_kg; dissolved_stock; water_in_out; timestamp; blank; instrument_uncertainty; hood_headspace_start_end_species_mass; wall_line_species_open_close; external_reaction_species_mass; unmetered_sampling_removed_species_mass; predefined_interval_keys; response_calibration; signed_interval_uncertainty_bounds; independently_identified_directional_records; signed_interval_flux; same_sign_blank; water_vapour_uptake; condensate_location; independent_product_gas_ledger | 以校准质量差或质量流量计测实际瓶气输送，排除退回余气。另在实际缸/袋至空气界面设置经验证捕集罩，按c_gas测环境进出口浓度和流量、同步顶空物种库存及无源空白。验证捕集回收率/泄漏，并确认不改变温度/溶解氧/行为。保留每个正负区间及实际冷凝位置。逐g/温度/水化学/保管条件采样，量化生物量时间覆盖，条件变化时重测。产品水/瓶气/袋气记录是独立质量平衡证据，不能从观测空气排放扣减。所有未观测区间记录为缺口，不能置零；交客户的密封袋气仍为产品内库存。 | kg; s; K; Pa; 实测浓度 | 每次送气；每个g/条件及操作条件变化，覆盖全保管期 | 完整队列从首次发运至最终结清 | 全部实际供应/承运/保管/摊位/接收者 | per reference flow | 原始同步流量/浓度记录、校准/泄漏/背景检查及覆盖对账 |
| cp_materials | retail | bag; band | 准确包装材料台账 | member_id; material_formulation; opening_kg; receipt_kg; first_use_kg; causal_discard_kg; reuse; closing_kg; source_B_D_hash | 按配方称实际首次使用及因果报废材料，新/复用/退回库存分开，并匹配供应完整来源。盘点每个原包装成员及负责来源，材料不同时先增修再声称完整。 | kg | 每次包装/退回事件及全队列库存结清 | 完整队列从首次发运至最终结清 | 全部实际供应/承运/保管/摊位/接收者 | per reference flow | 秤校准、收货、组成声明及包装对账 |
| cp_transport | retail | freight | 容器货载及车辆路段 | shipment_id; fish_group; water_kg; container_kg; gross_kg; distance_km; loaded_empty; vehicle; all_payloads; capacity_time; source_B_D_hash; closed_tour_id; segment_id_unique; tour_start_end; all_beneficiary_gross_kg_km; directly_attributed_resources_all; residual_tour_vector; lifetime_all_tour_vehicle_hours; unallocated_residual | 在发运/载荷变化时称实际容器货载，含鱼、水及所载气/包装；用路线记录或经核实里程/GPS公里。记录全部正/逆/空驶路段及服务边界；计算tkm，不用鱼净重代替货载毛重。完整货运来源匹配车辆燃料/电/制冷/资本及容器寿命资源，不另外重复。 | kg; km; tkm; h | 每一路段及载荷变化 | 完整队列从首次发运至最终结清 | 全部实际供应/承运/保管/摊位/接收者 | per reference flow | 称量及行程记录、完整服务方运行和资产来源 |
| cp_services | retail | electricity; tank_capital; hygiene; stall; work | 分别计量活动及资源归属 | owner; component; meter_kWh; tank_capacity_m3; occupancy_h; surface_cleaned_m2; stall_m2; active_person_seconds; lifetime_capacity; all_beneficiaries; hygiene_chemistry; source_B_D_hash; exclusions | 每事件/日读设备分表电量，测鱼缸可用尺寸/容量、实际占用区间和已清洁湿润表面、摊位预留面积及工作起止。每个准确活动记录完整来源、资本寿命/修理、全部受益者分母及service_gate排除项。卫生来源记录实际配方/水/能源/用后物流去向及匹配处理，不假定泛称消毒剂。所有者签字确认跨卡资源矩阵并以实体活动核对发票，不用费用代活动。 | kWh; m3*h; m2; m2*h; h | 每次事件，逐日电表结算及资产变化时 | 完整队列从首次发运至最终结清 | 全部实际供应/承运/保管/摊位/接收者 | per reference flow | 电表/校准、尺寸/时间记录、实际完整来源清单及所有者矩阵 |
| cp_waste | retail | waste_water; waste_fish; waste_bag; waste_band; treat_water; treat_fish; treat_bag; treat_band | 准确载体及处理交接 | origin_id; state; carrier_kg; attached_water_kg; receiver; treatment_stage; accepted_rejected_kg; reentry; destination; TAN_basis; COD; source_B_D_hash; transport_owner | 在产生/交接时分别称死鱼、废水及包装；用流量比例或事件混合样测废水组成并保留分析基准。每阶段记录接收者验收/拒收和实际路线，部分处理残余回到其有据状态，不重复原生量。物理输出与处理活动分开对账，明确实际已含运输。不能凭收集箱标签推断废物路线。 全部废物载体收集/运输/拒收/退回移动仅归对应准确处理阶段来源一次，位于活金鱼货运卡之外。跨接收阶段追踪唯一移动ID，仅在实际处理来源之间剔除重叠运输，不得假定活鱼货运覆盖它。 | kg; mg/L | 每次产生/交接/处理阶段及期末库存 | 完整队列从首次发运至最终结清 | 全部实际供应/承运/保管/摊位/接收者 | per reference flow | 称量单、分析报告、接收记录及准确来源边界 |
| cp_payment | retail | payment | 电子处理事件及资源台账 | event_id; original_order_id; provider; stage; event_type; result; configuration; timestamp; duplicate_log_link; actual_event_count; CPU_core_seconds; bytes; storage_retention_hours; terminal_reserved_seconds; direct_and_shared_B; D_all_beneficiaries; source_hash; resource_owner; cash_reconciliation; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation; payment_component_CPU_core_seconds; payment_network_transferred_bytes; payment_storage_byte_hours; payment_terminal_reserved_seconds; payment_provider_person_seconds; payment_room_area_seconds; payment_all_user_period_and_lifetime_drivers | 商户取得每个原订单阶段的带日期处理方/终端日志，含失败/退款/争议，按实际服务方阶段事件ID去重并与全部现金和电子销售台账对账。处理方/来源所有者提供实际事件追踪和匹配完整资源B/D、终端寿命及全部会话分母。采用事件系数前核实与商户工作/摊位资源不重叠。即使资金结算对上，未知处理方事件资源仍属缺失，不进行费用转换。 对payment：责任服务方逐事件/运行及来源期间闭合提供组件原始仪表/任务日志、全部I/F/J受益ID、完整及部分直接资源收据、匹配移除物理需求、剩余组件驱动和全用户覆盖。商户/来源责任人核对sum_all X与完整归属组件B、实际目标成员、原生A及原队列/库存结转。保留校准及签名来源版本证据。仅按c_target_resources绑定目标X/A；前文B/D采集只作诊断，不得作为全供应方平均目标因子。A=0采用独立识别绝对责任及互斥来源组件ID；缺实际归属/驱动证据则不完整。 | Item(s); core*s; byte; h; s; core*s; byte; byte*h; person*s; m2*s | 每个事件及每日全台账对账 | 完整队列从首次发运至最终结清 | 全部实际供应/承运/保管/摊位/接收者 | per reference flow | 处理方日志/来源资源清单、终端校准/时间证据、全受益者分母及所有者矩阵; 组件级直接/剩余需求对账；目标因子证明及零活动责任 |
| cp_laboratory | retail | laboratory | 有界实验运行资源及试样台账 | run_id; parent_run_id; provider; method_id; instrument_id; specimen_ids; sample_origin_g; actual_load; preparation_start; measurement_start_end; cleanup_end; failed_blank_repeat; instrument_reserved_h; staff_active_h; lab_area_m2_h; all_beneficiaries; kWh; water_kg; exact_gases_reagents_consumables; source_B_D_hash; capital_lifetime; residue_identity_mass_receiver_stage; component_owner; uncertainty; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | 实验责任者记录每个实际方法运行、试样移交、校准/空白/重测和失败结果。直接计量能源/材料及校准时间，按laboratory_gate/c_laboratory保留完整全受益者仪器/人员/空间池、来源清单及实际残余接收记录。试样历史与goods及实物库存对清，排除重复商户资源。签署来源归属并记录方法校准、不确定性及未解决身份。为c_target_resources取得逐组件I/F/J、完整/部分直接向量与匹配已移除物理需求、全用户剩余仪器/人员/面积驱动、目标X、独立观测原生运行A、来源版本及零活动原队列责任。构造X/A前对清全部X与同一归属池；缺这些测量则不完整，不能采用服务方运行计数均值。 | Item(s); h; m2*h; kg; kWh | 每次运行及试样移动；每次来源/方法变更 | 全部责任组关联试验，含失败及支持运行 | 实际实验室、送样及残余接收者 | per reference flow | 运行日志、表计/校准记录、实际合同、完整资源及去向对账 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_target_resources | payment; laboratory | 对本规则列出的服务行，在归一化前保留每个确切组件k、来源版本、实际期间/关口、全部受益运行/事件ID集合I_k及目标成员。原始原生活动量与资源向量分开。组件毛池B_k中，F_k仅含完整k向量Full_ik及其全部匹配k需求已一起归属并移出的受益者；J_k=I_k minus F_k保留所有部分直接受益者。D_ik仅为J_k内互不重叠的部分直接向量。R_k=B_k-sum_F Full_ik-sum_J D_ik；i属于J_k时X_ik=D_ik+R_k*d_ik/sum_J d_jk，i属于F_k时X_ik=Full_ik。d_ik为该同一剩余组件的实测剩余物理工作/容量需求，准确移除D_ik已覆盖的匹配需求。某一资源直接覆盖不使受益者退出其他组件或其未计量工作。采用对应服务规则固定的物理驱动，按组件及单位分开；缺因果证据或直接需求匹配移除证据则不完整，不能选事件均值替代。R_k=0时使用直接向量，不除零剩余驱动。正R_k但剩余需求零/未知时保留有名责任人的绝对资源及分配不完整状态，不得静默置零或转嫁不相关后续工作。已有证据的已扣直接剩余R_k与其互斥直接向量直接使用，不再扣直接部分。已有证据的完整目标归属X_target跳过重构，不再加直接量或乘份额。要求组件非负对账且sum_all X_ik等于同一完整归属组件向量。按目标实际受益组件仅一次汇总毛目标X_gross；整机/BOM、能源、维护、运输、人员及处理覆盖须互斥。在构造目标因子前，按本记录适用原件ID资源结转仅一次取得净X_target。无适用结转时X_target=X_gross。已归属来源须声明同一结转是否已执行及对应携带组件ID，只处理尚未执行的结转，不能扣两次。独立观测A为该同一目标范围在现有活动结转规则下的实际卡片原生活动，服务方原始总量另存。全部供应方B_cell/D_cell、B/D或B_e/n_e仅为对账诊断，不是准入目标来源，即使标签相同也不例外。本版本不允许用全池或剩余事件计数均值替代实测目标组件归属。独立观测的目标原生活动A为正时，f_target=X_target/A，再仅一次(A/Q)*f_target=X_target/Q；也可用同一绝对X_target/Q，两条互斥。A=0但有责任资源时，将其确切ID从全部活动来源分子中排除，实际绝对向量留在原因果队列，仅除该原始正Q一次。未知责任人或Q=0保持绝对量及不完整。保留不同原生单位、关口和原来源/结果版本；适用库存/资源结转在完整向量组装后、最终参考归一化前只执行一次，不能逐部分扣后再扣整向量。 | component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | X_target; f_target; owned_absolute_resources |  |
| c_reference | retail_service | Q=sum_e v_e；仅最终留存合格活鱼权益v_e=1，有证据的最终取消/拒绝才v_e=0。未知结果无v_e，不能结清Q。多尾交易贡献经核实的最终留存鱼数；替换不另增权益。退款本身不证明鱼退回或死亡。 | cp_fish; entitlement_id; retained_count | Q |  |
| c_fish | fish | A_fish只计闭合g队列中最终归留存鱼及应归属不可恢复损失的新原鱼繁育来源单位一次，含因果失败替换。可恢复供应转移带走原向量，不成为第二繁育损失。每个实际来源k按a_breeding采用W_k=B_dispatch,k/D_dispatch，分子为完整实际发运所携向量，分母为该g匹配供应合格尾数；期初期末活体在制品、其他发运及可恢复转移保留原ID和向量，不进入本分母。n=A_fish/Q，来源负担n*W_k，不重复除D或Q。 | cp_fish; source_B; source_D; original_stage_lot_ids; opening_WIP_vector; added_stage_vector; transfer_in_vector; other_dispatch_vectors; recoverable_transfer_out_vector; closing_WIP_vector; B_dispatch; D_dispatch; Q | A_fish/Q |  |
| c_native | all inventory rows | 每个归属于闭合队列且独立测得的材料/服务/基本流原生总量A_i，数量=A_i/Q。Q为计数，分子保留各卡原生单位。其他实际物种或反向气体通量须增加准确卡，其未发生须测量证据。来源因子按同一原生单位给出；原始来源总量B及其分母D不是已经按Q归一化的量。材料首次消耗加因果报废须先与期初/收货/转移/期末对账再归一化；未用期末库存不算已耗。 | cp_fish; cp_care; cp_gas; cp_materials; cp_transport; cp_services; cp_waste; Q; cp_payment | A_i/Q |  |
| c_transport | freight | 对每个闭合行程t及目标g，A_t,g=sum_loaded_segments(gross_kg_g,s/1000*km_s)，每个货载/路段配对只计一次。实际毛重包括所载鱼、水、气及包装，不假定鱼质量。按a_drivers唯一质量距离剩余分配，计算完整行程归属资源向量X_t,g,k，空驶/调位/停留及寿命资本份额只含一次。匹配原生服务因子f_t,g,k=X_t,g,k/A_t,g，参考交换A_t,g/Q，结果只为X_t,g,k/Q一次。不得逐路段单独应用同整行程因子，也不得二次添加行程资源。A_t,g=0但X为正时保留明确未分资源并判结果不完整，不设零因子。仅在各来源实例完成自身归属及归一化后汇总相容结果。 | cp_transport; gross_kg; km | A_freight |  |
| c_gas | oxygen; air_oxygen; oxygen_air; co2_air; nh3_air; vapour; vapour_uptake | 将经验证的捕集罩定义为包围实际缸/袋至空气界面的环境空气测量控制体；其进出口是空气通路，不是购氧输送管或液体水管。每个物种x在各同步区间内，J_x=integral(C_out,x*F_out-C_in,x*F_in)dt + (S_external,end,x-S_external,start,x) + J_sample,x - J_external_reaction,x - J_blank,x；匹配无源空白采用同样出减入加库存的符号、温压/湿度基准及区间。F归一为实测m3/s，dt为秒；S_external为实际罩外部气相加动态变化的壁/管暂存物种库存kg，不含缸/袋产品库存；J_sample仅为尚未计入已测出口流的累计采样移出物种质量kg，因此J为kg。捕集/回收试验及实际基质匹配暂存测量或回收界须覆盖变化的壁/管吸附与再释放；空罩固定空白本身不能移除实际动态暂存。暂存、采样或回收不完整保留明确不确定性/不完整状态，不置零。J_external_reaction为外部罩/仪器内独立实测或有界的有符号物种生成减消耗，不包括真实鱼/缸/袋交换。外部反应未知则不完整，不假定零。J_blank采用同一完整外部控制体平衡，不扣真实被测缸/袋交换。浓度以声明干/湿、质量/摩尔基准及实际体积流量换算成实测kg/m3，记录校准转换及泄漏校正。J_x为固定区间内实测净边界交换，不是分别识别的同时毛释放和毛摄入。观测结果前，按独立校准的响应时间及已记录操作状态/事件边界固定不重叠原生区间；不得选择窗口抵消已观察方向，也不得对噪声均值切符号制造毛流量。已独立识别的原始有向记录各自保留。严格为正的不确定区间确定向外净交换，严格为负确定向内净交换；跨零界仍保留有符号界及方向未决状态，不取均值零、绝对值或裁零。原件、g、物种、碳/来源角色、介质和原生区间键分别保留。仅加总相容且同方向已判定区间质量：O2正归oxygen_air、负归air_oxygen；H2O正归vapour、负归vapour_uptake。CO2正仅其已核实生物源部分归co2_air；其他碳来源或CO2/NH3反向转移须补准确身份/卡。NH3正归nh3_air；确认NH3-N才可按17/14转换，总氨氮不等于NH3-N。购入瓶氧、随产品水进出的溶解气、鱼/体水及交付袋内气归独立产品/库存台账，不是环境空气输入。不得从实际测得向环境空气的真实排放中扣除它们的贡献。这些独立鱼/水/瓶气/袋库存仅用于与界面通量对账，不得替代通量或为强制闭合而修改通量。同时检查捕集罩库存及实际袋/缸库存变化；密封交付袋中留存的气体并未在该关口排放。通量来源、反向流身份、采样覆盖或可靠空白缺失时，对应交换不完整，不能置零。这些卡报告本候选协议下分辨率限定的有向净交换，不证明金鱼装置已验证，也不识别隐藏同时反向流。下游要求毛释放/摄入时，保留已独立识别的原始有向记录；不可识别毛量部分的该用途仍不完整，不得净转毛。生物源摄入不构成永久负排放抵扣，实际碳库存及后续责任释放仍保留在相应生命周期记录。 | cp_gas; cp_care; concentration; gas_flow; time; stock; wall_line_species_open_close; external_reaction_species_mass; unmetered_sampling_removed_species_mass; predefined_interval_keys; response_calibration; signed_interval_uncertainty_bounds; independently_identified_directional_records | A_oxygen; A_air_oxygen; A_oxygen_air; A_co2_air; A_nh3_air; A_vapour; A_vapour_uptake | epa-product-chambers-1989 |
| c_balance | all inventory rows | 独立维护实体鱼数、水、湿生物量、干饲料及C/N台账。实体鱼数为期初+新增接收+客户毛实体退回+其他转入=客户毛实体交付+供应/其他转出+死亡+经核实实体损失+期末。毛交付包括实体转交后再退回或拒收的鱼；没有实体交付的失败交易不产生鱼输出。内部配对转移抵销。Q另按c_reference表示最终留存权益数；不得在实体账左侧加入毛退回而右侧采用Q或净留存交付。水账为W_open+W_supplier_carried+W_new_prepared+W_gross_customer_return+W_other_transfer_in+A_vapour_uptake+W_reaction_net = W_wastewater_out+W_gross_customer_handover+W_other_transfer_out+W_sample_export+W_external_spill+A_vapour+W_close+DeltaW_fish_body+DeltaW_other_retained_material。W_open/close按实际缸、袋、管路、捕集冷凝水、样品和贮存废水的液体库存分别定义，位置不重复。每个W项为H2O的kg，不是全部湿载体kg：含溶解/悬浮材料的载体使用实测含水比例。DeltaW_fish_body及DeltaW_other_retained_material均为输出加期末所含水减输入加期初所含水，包含实际饲料水分及活/死鱼体水；同一所含水不得再次作为独立液体样品或溢洒。W_sample_export仅为独立外送液体样品水。W_reaction_net为内部H2O净生成减消耗的有符号量，不是分别的毛反应总量。在同一完整期间/控制体，n_H,nw,in/out及n_H,nw,open/close为每条非H2O物种中独立分析的H原子mol数，涵盖干饲料/鱼体/微生物/固体有机物、实际溶解离子/物种及非水气体，并采用匹配实际质量和元素组成。令Delta n_H,nw=n_H,nw,close-n_H,nw,open，固定n_H2O,rxn=(n_H,nw,in-n_H,nw,out-Delta n_H,nw)/2，W_reaction_net=M_H2O*n_H2O,rxn，M_H2O为实际组成基准的kg/mol。另由全部非H2O物种的O原子mol数独立计算n_H2O,rxn,O=n_O,nw,in-n_O,nw,out-Delta n_O,nw，涵盖实测O2/CO2交换及溶解/鱼体/固体库存；要求与H结果在传播后的联合不确定性内一致。两份非水元素账均排除单纯水分转移。不假定生物呼吸商或泛称饲料反应。相关非水H/O流股未测或水/物种划分未解决时，本重构不完整，不能置零；此有限方法是守恒计算，不证明实际分析装置已验证。它不是外部水输入或任意平衡剩余，不包含DeltaW项已计的单纯鱼体/饲料水转移。代谢/反应水未知时水分子平衡仍未解决，不得假定为零或把H2O当作无反应守恒。实际随进鱼携入的水计W_supplier_carried，其已含供应来源负担不得经A_water再计；A_water为此关口后新增归属的已制备水消耗。独立测净进入鱼体/材料的水。环境空气冷凝为A_vapour_uptake及其后留存液体库存或转移，不再作为第二购水输入。回流样品和回收溢洒为配对内部转移；实际外送样品/外溢须保留独立实测质量及准确去向，完成前补任何所需实体流卡。客户退回及交付水为毛实体量，不是净销售量。碳氮平衡测实际鱼/饲料/废水组成并保留元素/离子基准；气体测量与这些库存平衡独立对账，不从真实大气排放扣除产品带入的气体。未知损失或未解释剩余保留为未解决并传播不确定性，不捏造废物流或置零。 | cp_fish; cp_care; cp_gas; cp_waste; nonwater_H_atom_mol_in_out_open_close; nonwater_O_atom_mol_in_out_open_close; actual_H2O_kg_per_mol; analytical_recovery; elemental_covariance | reconciled ledgers |  |
| c_payment | payment | 逐实际服务方/配置/阶段/类型/结果格，A_payment_cell为独立日志记录的唯一目标事件数，包括实际发生的失败、重试、授权、捕获、结算、退款、冲正及争议工作。重复导出不增加事件；不同真实阶段的组件互斥。D_cell统计全部实际匹配服务方事件，B_cell为其完整来源归属资源，仅用于对账。按c_target_resources先归属实际直接测量的事件CPU/网络/存储/留存/人员组件。处理剩余用实际活跃CPU核心秒，网络用实测传输字节，留存/存储用占用字节小时，终端待机资源用全部会话实际预留终端秒，服务方人员用活跃人秒，房间资源用占用/预留面积时间。每个物理组件有自己的全受益者期间及匹配驱动；须证明实际组件/配置的因果适用性及校准，否则该来源不完整。资本与维护按现有寿命/全用户规则作为独立来源组件，保留准备/闲置/失败资源，不得整机加已含部件重复。本规则不允许相加不同量纲或按事件计数分配。按c_target_resources从实际目标组件形成X_target,cell，而非A_payment_cell*(B_cell/D_cell)。A_payment_cell为正时f_target,cell=X_target,cell/A_payment_cell，sum_cell(A_payment_cell/Q)*f_target,cell=sum_cell X_target,cell/Q仅一次；Q指本记录最终合格参考分母，按配置时即Q_g。零活动、直接/剩余/完整归属及原资源只结转一次均按c_target_resources。费用、销售次数或货币退款不计量物理工作。商户人员、独立计量电力及来源已含终端/服务方组件互斥。仅当完整现金及支付处理方记录证明该队列全部为现金交易时，才可认定电子支付未发生；不能以电子数据缺失作为未发生的证据。 | cp_payment; event_id; provider_stage; source_B; source_D; Q; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | A_payment; X_target; f_target; payment_resources_per_reference |  |
| c_laboratory | laboratory | 每个准确运行实例p，A_laboratory,p计已执行且声明方法/负载/结果类型的唯一运行。重复导出日志不增加运行。空白、校准或重测要么为独立追踪运行，要么已含在父运行来源，二者互斥并记录父关联。先逐运行直接计量资源。其余共享仪器/人员/设施资源分别按实际预留仪器小时、活跃人员小时和占用实验室m2*h在全部受益运行间分配；搭设、失败工作及闲置/待机资源保留在对应完整资源池。仪器资本/维护按全部用户完整寿命预留仪器小时分配。逐资源组件按c_target_resources：只有完整匹配资源向量与需求一起移除时，才将完整直接归属受益者移出剩余需求；部分归属运行仍保留，仅移除互斥直接量所覆盖且独立测得的需求。该组件固定采用剩余预留仪器小时、活跃人员小时或占用面积小时，不得在剔除资源后仍用完整运行需求。总量/剩余/已分配模式、全用户闭合、目标X/A及零活动绝对责任均按该规则；服务方事件均值仅作诊断。实际所得运行专属向量X_p形成f_p=X_p/A_laboratory,p，交换A_laboratory,p/Q乘f_p仅得到X_p/Q一次。完成唯一运行的A可以为1，但样品负载/时长/资源独立实测，不是默认资源系数。分母缺失/为零而资源已发生时不完整。 | cp_laboratory; run_id; native_A; source_B_D; allocation_driver; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation; Q | A_laboratory/Q; X_laboratory/Q |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_target_resources | payment; laboratory | 完成须具备c_target_resources的I/F/J成员、直接资源/物理需求配对、全用户组件闭合、实际目标X及独立观测原生A。拒绝将供应方B/D均值作为目标来源；缺值或责任人保持未决，不能置零。来源与现场清单的原生、结转和零活动绝对路径须有互斥组件ID。 | 组件原始仪表/任务日志；来源版本；签名归属及对账；目标/原生/绝对路径登记 |
| q_identity | retail | 每个具体流UUID均未绑定，直到官方直接响应与receipt哈希匹配准确对象、角色/状态、类型、属性、单位及环境介质。计数支持不能识别金鱼或服务。不同实际材料配方、物种/g、服务方和处理路线分别实例化，不用近似名称UUID替代。 | 官方响应/receipt/来源哈希、实际对象及原生单位核对 |
| q_complete | retail | 对每个所有者/来源按完整关口核对电/燃料/热、饲料/水/化学品、资本/维护、运输、气体交换、死亡、废物载体及实际处理。由全期间记录、检查及服务方来源清单判定发生/未发生。身份/水化学/去向/通量/分母未知或许可证据缺失阻止完成数据集。完成前补准确缺卡/协议，不删真实活动。 | 全期间结清、来源所有者矩阵及明确缺口登记 |
| q_uncertainty | retail | 保留仪器分辨率/校准漂移、采样/覆盖误差及低于检出限观测。报告检出限及区间敏感性，不自动将未检出置零。核对时间/地点/g匹配、单位及共享测量协方差；不得赋予来源示例区间合规或默认效力。 | 校准、空白/重复样、覆盖图、不确定性预算及敏感性 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_scope | retail | 核对scope_gate/reference_gate/cohort_gate和全部必需限定信息；不相容物种/状态/渠道不能因同CPC而等价。 |  |
| v_balance | retail | 逐卡核对原生单位、A/Q、完整B/D来源、协议及a_direct/a_drivers；检查鱼数/水/气/质量对账、污染载体和气体实际接收介质，杜绝双重计量。 |  |
| v_completion | retail | 所有q_identity/q_complete/q_uncertainty条件通过才称完整数据；机器schema/fingerprint及atomic/localized标记不代表科学、许可或发布批准。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 经完整验证后作为所声明g和渠道的单位零售服务来源。 |
| allowed_use | 保持含货物边界、原生方法及声明时间/地域匹配的生命周期建模。 |
| excluded_use | 不得直接代表整叶、其他物种/渠道、客户长期饲养或法规合规；未绑定身份不能作为已核实流。 |
| required_metadata | 实际g、市场/供应/接收者、时间范围、Q、来源B/D/哈希及所有者矩阵。 |
| required_quality_disclosure | 采集覆盖、死亡/退回/损失、未知项、方法及测量不确定性、身份未验证状态。 |
| update_trigger | 物种/品系/生命阶段、来源/路线/配置、真实化学品/处理、合同或方法变化以及迟到索赔。 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc | official_guidance | UNSD CPC3.0 subclass62414; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62414 | 仅支持活体非食用鱼分类，不证明当地许可、生物学或数量。 |
| un-route | official_guidance | UNSD CPC3.0 group624; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | 仅支持市场摊位渠道包含关系，不证明实际商户获许可。 |
| uf-transport | extension_guidance | UF/IFAS FA-119, On-Farm Transport of Ornamental Fish, reviewed2024; https://edis.ifas.ufl.edu/publication/FA119/pdf | 场内运输机理、水气相互作用及物种差异用于采集设计；不将表中剂量、好坏范围或法律主张搬到摊位金鱼。 |
| uf-shipping | extension_guidance | UF/IFAS FA-120, Preparation of Ornamental Fish for Shipping; https://edis.ifas.ufl.edu/publication/FA120/pdf | 暂养、应激、包装及实际添加剂/许可差异作为过程证据；试验不是默认值、处方或现行法律建议。 |
| usgs | official_guidance | USGS NAS Carassius auratus species profile; https://nas.er.usgs.gov/queries/factsheet.aspx?speciesid=508 | 仅支持分类身份及鉴别歧义，不声称实际鱼已核实或市场交易获许可。 |
| epa-product-chambers-1989 | official_guidance | EPA/600/8-89/074，1989年8月；https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1011ZEF.TXT | 产品室质量平衡、响应、空白、回收及壁面汇仅用于c_gas候选控制体设计，不证明金鱼装置已验证、饲养限值或同时毛交换。 |

