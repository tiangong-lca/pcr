---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.general-medical-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 一般医学服务

## 1. 范围与适用性

本PCR覆盖医学医生为身体及精神疾病提供的一般医学预防、诊断及治疗，包括咨询和身体检查。类别不限于某一病种、解剖区域、提供方、机构或品牌。覆盖全科执业场所、医院门诊、家庭、企业、学校、电话、互联网及其他实际交付场景。一般精神健康评估、预防及治疗仍在本类，专科精神科咨询属于不同服务。远程交付本身不使服务成为专科（`un-cpc-2025`）。

排除医院住院服务9311、专科咨询及治疗等专科输出93122、牙科93123及独立非医生护理或分娩输出。按实际专业功能及所供输出分类；一般医学接触可以使用外部专科、实验室或影像贡献，而不把每次接触改称专科。独立提供的实验室分析93195及诊断影像93196保持独立输出；一般医学提供方声明责任内纳入的投入须界定范围且只计一次。功能边界不确定时应审查，不得按房间、渠道或支付标签选择。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.general-medical-services |
| classification_refs | CPC3.0五级：9 社区、社会及个人服务 → 93 人类健康与社会照护服务 → 931 人类健康服务 → 9312 医疗及牙科服务 → 93121 一般医学服务。语义范围对应；映射接受属于独立治理。 |
| covered_products | 完整一般医学功能，跨预防检查、评估诊断、治疗及一般随访、身心病情及全部所述场景渠道。 |
| excluded_products | 医院住院；独立专科、牙科、非医生输出；作为独立最终产品的实验室及影像输出。转介本身不证明所转介照护已经发生。 |
| representative_product | 一次有记录的已交付一般医学服务事件，带有明确临床功能、病例背景及渠道；任何特定诊所或病情均不代表全类别。 |
| production_route | 请求及临床分诊 → 一般医学评估、预防、诊断或治疗 → 纳入时实际采样检测或药品供给 → 有记录建议、结果处理及转介和事件闭合；按实际使用纳入实体、数字和出行支持。 |
| market_state | 已交付医疗服务，不是治愈、无病年、预约、应用消息或单独处方。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 提供明确的一般医学预防、诊断或治疗功能，包括本事件规定的记录、结果及交接责任。 |
| How much | 1项已交付服务事件Item(s)。Q为同一可比功能、渠道及病例组合层内唯一已交付事件数量，有限且为正。 |
| How well | 声明医生角色、预期临床功能、就诊需求及复杂度、实际供给照护及结局、渠道场景和实体数字辅助范围。相同数量或分钟不证明临床等价。 |
| How long or cycle | 一个可追溯事件，从已承担临床工作至有记录闭合，包含明确关联的行政、结果、转介及异步工作。记录保留、废物及资产后续阶段有明确归属范围。 |
| reference_flow_link | service_output |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一般医学服务事件 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 临床功能及事件归组规则; 医生专业角色; 病情需求; 复杂度及风险; 诊所门诊家庭企业学校场景; 现场家访电话视频异步渠道; 交付失败取消状态及实际结局; 事件时间戳; 药品检测转介纳入责任; 供应商原生参考; 医患终端及出行责任; 实体数字资本和保留期; 地理年份及队列 |

应声明全部限定信息。服务事件不是每次通话或每条消息：预先明确哪些关联任务及结果构成一次已交付功能，核对重复、重试、转交和另行委托随访。取消、未到及失败尝试不作为成功交付输出事件；其已发生负荷保留在责任队列或备用账，不得删除。已交付事件内临床失败仍在Q中。若无明确组成模型，不得把功能、复杂度或渠道层混为可比均值。数量属性支持仅证明维度，不核实服务流身份。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| event_count | service_output | 物品数量 | Item(s) | 采用cp_event；同一声明层内唯一已交付事件，Q > 0且有限。分钟、消息、患者、处方及检测不自动等于服务事件。 |
| native_units | 所有清单行 | 原生交换维度 | 原生单位 | 采集完整事件及支持期间归属数量，保留原生维度并只除以Q一次。供应商参考R及分配驱动总量须为有限正值；其他维度以实际证据桥接。 |
| stocks_and_life | 所有清单行 | 耗用与寿命份额 | 原生单位 | 采用外供批次耗用而非全部采购；保留未用期末库存及内部回收。资本采用有据、同驱动、正的寿命分母和累计无重叠份额；无默认复用次数、设备寿命或出行及信息通信因子。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 明确请求及患者基线、提供方责任、事件任务关联和期初材料资产库存；既往疾病为背景，不是制造投入。 |
| starting_condition_role | 进入所供一般医学功能；不假定治愈或替代其他渠道。 |
| product_classification_scope | 完整CPC93121一般医学，跨所述场景渠道及身心健康。 |
| recursive_input_rule | 同类别外购专业贡献有一个无重叠任务及供应商原生参考；不得同时加入完整供应商事件和重复自营活动，或把一个已交付功能计为两个最终输出。 |
| upstream_dataset_requirement | 实际药品耗材、公用工程、通信及运输的摇篮至交付；责任范围内临床信息技术车辆建筑制造维护及寿命终结；记录保留及实际废物处理，并控制重叠。 |
| disclosure | 功能渠道病例组合、辅助交付、供应商及药品边界、终端出行、资本寿命、闲置失败资源、未来库存、保留期及不确定性；缺失不是零。 |

现场接触仍可使用数字病历及实验室物流；远程接触仍可需要医方工作空间、双方终端、网络托管、连接设备、药品配送、采样或后续转介。家庭企业学校出诊采用实际提供方出行及便携资源。任何渠道都不证明实体或数字投入为零（`un-cpc-2025`；`who-telemedicine-2022`）。

核心照护纳入声明委托功能内实际提供方供给或给药的药品、采样检测及必要结果转介协调。单独处方或转介不生成假定药物耗用或已完成专科照护。患者自行配药及该责任之外的后续专科住院属于单独界定的扩展情景；不得悄然纳入，若所选服务包已包含，也不得把实际负荷设零。完整外购实验室托管运输服务与其自有组件清单是同一供给贡献的替代表达。

必要医师出行及所供样本物流归属服务。声明必要患者及陪同出行和必要患者终端的责任；在所选服务可达边界内报告其实际归属数量，若在提供方核心边界之外则单独披露扩展。不得用假定避免出行替代实际旅程，也不得假定已有手机、共享房间或家庭连接没有服务归属的制造使用及备用负荷。无关居住通勤和家庭背景活动仅在边界及份额理由明确时排除。

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_category | 完整类别 | 保留一般身心医学功能及所有渠道；按功能区分实际住院专科输出。 | un-cpc-2025 |
| b_primary | 照护交付 | 全面性连续性及协调为服务背景质量；整体初级卫生保健比本医生交付产品类别更广。 | who-primary-care-2026; un-cpc-2025 |
| b_digital | 数字及混合贡献 | 映射实际临床工作流、范围、渠道、硬件、记录、采样及转介关联；远程是整合服务交付，不是零资源替代。 | who-telemedicine-2022 |
| b_lifecycle | 全部过程 | 采用完整无重叠供应及资本边界、实际库存耗用及下游处理；缺失代理数据保持披露。 | ghg-product-2011; who-waste-2024 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| p_clinical | 一般医学功能及实际辅助 | required | 每次所供事件；各临床产品检测仅在实际供给时 | 已交付事件的无重叠贡献 | 1 Item(s) |
| p_digital | 临床通信、记录及终端 | conditional | 任一渠道实际通信记录托管或终端使用 | 已交付事件的无重叠贡献 | 1 Item(s) |
| p_support | 诊疗场所及支持 | conditional | 实际设施公用工程卫生冷链及资本责任 | 已交付事件的无重叠贡献 | 1 Item(s) |
| p_mobility | 服务出行及物流 | conditional | 实际自营外购出诊可达及样本物流；条件自营燃烧 | 已交付事件的无重叠贡献 | 1 Item(s) |
| p_waste | 分类下游废物处理 | conditional | 实际服务责任内废物及废水 | 已交付事件的无重叠贡献 | 1 Item(s) |

卡片识别具体候选交换，不是强制治疗或完整物料表。逐卡确认实际发生或有据不发生。声称完整前，须为其他每项实际药品疫苗、检测试剂、诊断设备、燃料、制冷剂、包装、运输电信服务、废物及基本污染物增加单独原子卡及协议。分组占位或来源标题不证明天工身份。不规定行业强度或临床剂量范围。

### 过程：一般医学功能及实际辅助（`p_clinical`）

#### 输入

##### 产品流

###### 对乙酰氨基酚片（`paracetamol`）

仅实际供应或给药时；记录规格、制剂及产品质量；处方本身不证明实际发药。

- 选定流：对乙酰氨基酚片
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；仅实际供应或给药时；记录规格、制剂及产品质量；处方本身不证明实际发药。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`

###### 阿莫西林胶囊（`amoxicillin`）

仅实际供应或给药时；记录制剂、规格、批次并单记弃置库存。

- 选定流：阿莫西林胶囊
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；仅实际供应或给药时；记录制剂、规格、批次并单记弃置库存。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`

###### 灭活流感疫苗混悬液（`influenza_vaccine`）

仅服务实际提供该预防接种时；记录制剂、净装体积、密度、冷链范围及损耗；无默认疫苗或接种程序。

- 选定流：灭活流感疫苗混悬液
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；仅服务实际提供该预防接种时；记录制剂、净装体积、密度、冷链范围及损耗；无默认疫苗或接种程序。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`

###### 0.9%氯化钠冲洗液（`saline`）

实际一般医学治疗使用时；分开记录制剂质量、存在时的稀释及容器。

- 选定流：0.9%氯化钠冲洗液
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；实际一般医学治疗使用时；分开记录制剂质量、存在时的稀释及容器。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`

###### 医用氧气（`oxygen`）

实际交接前急救或支持使用时；记录物质质量或带温压密度证据的体积；不推定常规使用。

- 选定流：医用氧气
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；实际交接前急救或支持使用时；记录物质质量或带温压密度证据的体积；不推定常规使用。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`

###### 70%体积分数乙醇手消毒液（`ethanol`）

仅实际使用该确切制剂时；记录实际制剂浓度、密度及耗用；其他消毒剂另列。

- 选定流：70%体积分数乙醇手消毒液
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；仅实际使用该确切制剂时；记录实际制剂浓度、密度及耗用；其他消毒剂另列。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`

###### 一次性丁腈检查手套（`glove`）

实际使用时；按单只计数，用称量或供应商单只净质量换算，不得将一双当一只。

- 选定流：一次性丁腈检查手套
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；实际使用时；按单只计数，用称量或供应商单只净质量换算，不得将一双当一只。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`

###### 无菌棉纱布块（`gauze`）

实际使用时；供给干纱布质量与包装及最终污染湿废物分开。

- 选定流：无菌棉纱布块
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；实际使用时；供给干纱布质量与包装及最终污染湿废物分开。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`

###### 不带针头的一次性聚丙烯注射器（`syringe`）

实际使用时；本体质量与钢针分开。

- 选定流：不带针头的一次性聚丙烯注射器
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；实际使用时；本体质量与钢针分开。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`

###### 不锈钢皮下注射针（`needle`）

实际使用时；单列每只供给针头质量。

- 选定流：不锈钢皮下注射针
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；实际使用时；单列每只供给针头质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`

###### 含EDTA添加剂的PET采血管（`blood_tube`）

本事件实际提供采样时；记录该完整采血管产品质量及供应商范围，不得将全部实验室耗材合为一流。

- 选定流：含EDTA添加剂的PET采血管
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；本事件实际提供采样时；记录该完整采血管产品质量及供应商范围，不得将全部实验室耗材合为一流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`

###### 一次性尿液试剂试纸条（`urine_strip`）

实际开展现场检测时；记录一种具体试纸制剂及数量转质量桥接。

- 选定流：一次性尿液试剂试纸条
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；实际开展现场检测时；记录一种具体试纸制剂及数量转质量桥接。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`

###### 一次性聚乙烯样本运输袋（`sample_bag`）

收集样本实际运输时；核对实验室或运输供应商已含包装。

- 选定流：一次性聚乙烯样本运输袋
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；收集样本实际运输时；核对实验室或运输供应商已含包装。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`

###### 全血细胞计数实验室分析服务（`cbc_service`）

该具体外部检测属于所供事件范围时；保留供应商单次检测参考及采样运输试剂资本边界；独立实验室输出仍保持区别。

- 选定流：全血细胞计数实验室分析服务
- 流属性/单位：分析次数 / Item(s)
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；该具体外部检测属于所供事件范围时；保留供应商单次检测参考及采样运输试剂资本边界；独立实验室输出仍保持区别。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`

###### 未涂布医疗记录纸（`paper`）

实际打印时；实测张数及定量或净质量；数字渠道既不推定用纸，也不自动视为零纸。

- 选定流：未涂布医疗记录纸
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；实际打印时；实测张数及定量或净质量；数字渠道既不推定用纸，也不自动视为零纸。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`

###### 分包一般医学咨询服务（`subcontract`）

在事件责任范围内采购提供方间一般医学贡献时；明确任务及供应商原生参考，不重复计入另一完整输出。

- 选定流：分包一般医学咨询服务
- 流属性/单位：服务项数 / Item(s)
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；在事件责任范围内采购提供方间一般医学贡献时；明确任务及供应商原生参考，不重复计入另一完整输出。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clinical`
- 来源：`ghg-product-2011`; `who-telemedicine-2022`

##### 废物流

声明核心路径无直接废物投入。

##### 基本流

如实际从自然界取用资源，应单列。

#### 输出

##### 产品流

###### 一般医学服务事件（`service_output`）

所述功能渠道病例组合层内的一次已交付事件，披露临床结局。

- 选定流：一般医学服务事件
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：通用（`generic`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_event`
- 来源：`un-cpc-2025`；`ghg-product-2011`

##### 废物流

##### 基本流

### 过程：临床通信、记录及终端（`p_digital`）

#### 输入

##### 产品流

###### 电力，交流电（低压，<1千伏终端供电）（`endpoint_electricity`）

仅实际已核实低压终端用电时；按声明责任计量医方及必要患者终端使用，剔除供应商内含及诊所表计重叠。

- 选定流：电力，交流电（低压，<1千伏终端供电） `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ；能量 `93a60a57-a3c8-11da-a746-0800200c9a66`
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；仅实际已核实低压终端用电时；按声明责任计量医方及必要患者终端使用，剔除供应商内含及诊所表计重叠。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：`ghg-product-2011`; `who-telemedicine-2022`

###### IP数据传输服务（`network_data`）

事件实际产生流量时；记录实际字节、供应商GB约定、网络边界及参考；不假定通用每GB能耗。清单采用十进制GB，按 calc_digital 单列供应商原生量。

- 选定流：IP数据传输服务
- 流属性/单位：数据量 / GB
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；事件实际产生流量时；记录实际字节、供应商GB约定、网络边界及参考；不假定通用每GB能耗。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：`ghg-product-2011`; `who-telemedicine-2022`

###### 语音电信服务（`voice_call`）

实际提供电话或音频服务时；记录实际接通秒数及供应商范围；若其他连接服务已含相同音频流量须剔重。

- 选定流：语音电信服务
- 流属性/单位：通话时长 / min
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；实际提供电话或音频服务时；记录实际接通秒数及供应商范围；若其他连接服务已含相同音频流量须剔重。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：`ghg-product-2011`; `who-telemedicine-2022`

###### 虚拟服务器计算服务（`cloud_compute`）

实际使用平台计算时；记录归属vCPU秒及匹配供应商原生参考；完整托管所含能源资本仅计一次。

- 选定流：虚拟服务器计算服务
- 流属性/单位：计算服务 / vCPU h
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；实际使用平台计算时；记录归属vCPU秒及匹配供应商原生参考；完整托管所含能源资本仅计一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：`ghg-product-2011`; `who-telemedicine-2022`

###### 数字医疗记录存储服务（`cloud_storage`）

记录保留归属服务时；记录字节与时长、冗余及供应商月约定；纳入声明的后续保留期。清单采用十进制GB，按 calc_digital 单列供应商原生量。

- 选定流：数字医疗记录存储服务
- 流属性/单位：存储服务 / GB month
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；记录保留归属服务时；记录字节与时长、冗余及供应商月约定；纳入声明的后续保留期。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：`ghg-product-2011`; `who-telemedicine-2022`

###### 台式计算机（`desktop`）

实际使用自有医方终端时；按有据全寿命使用分配制造维护及寿命终结；剔除完整托管或终端服务已含部分。

- 选定流：台式计算机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；实际使用自有医方终端时；按有据全寿命使用分配制造维护及寿命终结；剔除完整托管或终端服务已含部分。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：`ghg-product-2011`; `who-telemedicine-2022`

###### 智能手机（`smartphone`）

实际医方或必要患者终端使用该设备时；记录所有权、全寿命利用及服务归属份额，不得每次通话计一部新手机。

- 选定流：智能手机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；实际医方或必要患者终端使用该设备时；记录所有权、全寿命利用及服务归属份额，不得每次通话计一部新手机。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：`ghg-product-2011`; `who-telemedicine-2022`

##### 废物流

声明核心路径无直接废物投入。

##### 基本流

如实际从自然界取用资源，应单列。

#### 输出

##### 产品流

无独立最终服务输出；贡献只归属service_output一次。

##### 废物流

##### 基本流

### 过程：诊疗场所及支持（`p_support`）

#### 输入

##### 产品流

###### 电力，交流电（低压，<1千伏终端供电）（`clinic_electricity`）

仅实际已核实低压诊所及支持用电；含归属备用及冷链用电；剔除终端和供应商内含重叠。

- 选定流：电力，交流电（低压，<1千伏终端供电） `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ；能量 `93a60a57-a3c8-11da-a746-0800200c9a66`
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；仅实际已核实低压诊所及支持用电；含归属备用及冷链用电；剔除终端和供应商内含重叠。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`

###### 市政饮用水（`water`）

实际供给临床卫生或清洁用水时；核对表计分配及供应商已含用水。

- 选定流：市政饮用水
- 流属性/单位：体积 / m3
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；实际供给临床卫生或清洁用水时；核对表计分配及供应商已含用水。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`

###### 外购区域供热（`heat`）

实际外购供热时；采用原生交付热量及匹配供应商边界；不得再计同一热量的自有锅炉燃料。

- 选定流：外购区域供热
- 流属性/单位：能量 / MJ
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；实际外购供热时；采用原生交付热量及匹配供应商边界；不得再计同一热量的自有锅炉燃料。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`

###### 诊所供暖用天然气（`natural_gas`）

自营供暖实际燃用该气体时；记录表计及匹配低位热值含湿基准；燃烧排放另列。

- 选定流：诊所供暖用天然气
- 流属性/单位：能量 / MJ
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；自营供暖实际燃用该气体时；记录表计及匹配低位热值含湿基准；燃烧排放另列。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`

###### 可重复使用棉质检查床单（`couch_sheet`）

实际使用时；按核实全寿命使用分配新床单当量质量；自营洗涤另计。

- 选定流：可重复使用棉质检查床单
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；实际使用时；按核实全寿命使用分配新床单当量质量；自营洗涤另计。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`

###### 十二烷基苯磺酸钠洗涤剂（`detergent`）

仅自营清洁洗涤实际使用该剂时；记录制剂及耗用。

- 选定流：十二烷基苯磺酸钠洗涤剂
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；仅自营清洁洗涤实际使用该剂时；记录制剂及耗用。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`

###### 可重复使用临床检查床（`couch`）

实际使用时；按有据完整寿命利用及备用分配资产分数并保留累计账。

- 选定流：可重复使用临床检查床
- 流属性/单位：物品数量 / Item(s)
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；实际使用时；按有据完整寿命利用及备用分配资产分数并保留累计账。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`

###### 可重复使用手动血压计（`bp_monitor`）

实际检查使用时；按有据全寿命使用分配制造维护及寿命终结。

- 选定流：可重复使用手动血压计
- 流属性/单位：物品数量 / Item(s)
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；实际检查使用时；按有据全寿命使用分配制造维护及寿命终结。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`

###### 医用疫苗冷藏箱（`fridge`）

实际预防接种供应链使用时；分配完整资产寿命及实际冷链使用；核对电力及制冷剂重叠。

- 选定流：医用疫苗冷藏箱
- 流属性/单位：物品数量 / Item(s)
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；实际预防接种供应链使用时；分配完整资产寿命及实际冷链使用；核对电力及制冷剂重叠。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`

###### 一般医学诊疗空间使用服务（`building`）

使用诊所、共享门诊室、学校企业诊疗室或提供方居家办公空间时；以全寿命供应商边界分配实际服务面积时间；无通用房间或建筑。

- 选定流：一般医学诊疗空间使用服务
- 流属性/单位：面积时间 / m2 year
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；使用诊所、共享门诊室、学校企业诊疗室或提供方居家办公空间时；以全寿命供应商边界分配实际服务面积时间；无通用房间或建筑。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`

###### R134a制冷剂（`r134a_input`）

仅实际诊所或医疗制冷系统使用R134a时；采用外供来源批次耗用而非全部当期采购；内部回收不是新供应。

- 选定流：R134a制冷剂
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；仅实际诊所或医疗制冷系统使用R134a时；采用外供来源批次耗用而非全部当期采购；内部回收不是新供应。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_gas`
- 来源：`ghg-product-2011`

###### 瓦楞纸板包装（`cardboard`）

实际采购拆封时；记录材料净量并剔除上游包装重叠。

- 选定流：瓦楞纸板包装
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；实际采购拆封时；记录材料净量并剔除上游包装重叠。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`

##### 废物流

声明核心路径无直接废物投入。

##### 基本流

如实际从自然界取用资源，应单列。

#### 输出

##### 产品流

无独立最终服务输出；贡献只归属service_output一次。

##### 废物流

##### 基本流

###### 向空气排放的化石源二氧化碳（`clinic_combustion_co2`）

仅实际自营诊所供暖化石燃烧；采用匹配实测碳及低位热值或有据适用因子，不用默认每次就诊因子。

- 选定流：向空气排放的化石源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；仅实际自营诊所供暖化石燃烧；采用匹配实测碳及低位热值或有据适用因子，不用默认每次就诊因子。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`

###### 向空气排放的R134a（`r134a_air`）

仅完整储存加安装充注平衡所佐证的大气释放；负或无法解释残差须审查，不得置零或默认补充量等于排放。

- 选定流：向空气排放的R134a
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；仅完整储存加安装充注平衡所佐证的大气释放；负或无法解释残差须审查，不得置零或默认补充量等于排放。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_gas`
- 来源：`ghg-product-2011`

### 过程：服务出行及物流（`p_mobility`）

#### 输入

##### 产品流

###### 提供方家访汽车汽油（`petrol`）

提供方控制的实际出行燃用该燃料时；计量库存耗用而非全部收货；不得同时计完整外购客运清单。

- 选定流：提供方家访汽车汽油
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；提供方控制的实际出行燃用该燃料时；计量库存耗用而非全部收货；不得同时计完整外购客运清单。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：`ghg-product-2011`

###### 提供方车辆柴油（`diesel`）

实际提供方或必要样本路线燃用柴油时；按实际路线及无重叠受益对象分配燃料耗用。

- 选定流：提供方车辆柴油
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；实际提供方或必要样本路线燃用柴油时；按实际路线及无重叠受益对象分配燃料耗用。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：`ghg-product-2011`

###### 汽车客运服务（`patient_transport`）

以完整运输服务采购医师或必要参与者出行时；记录实际路段、载客及供应商责任；不得与自营燃料资本重复。

- 选定流：汽车客运服务
- 流属性/单位：客运周转 / passenger km
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；以完整运输服务采购医师或必要参与者出行时；记录实际路段、载客及供应商责任；不得与自营燃料资本重复。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：`ghg-product-2011`

###### 诊断样本道路货运服务（`specimen_transport`）

必要采集样本在本事件责任内运输时；记录实际载荷、路段及包装基准；剔除实验室已含物流。

- 选定流：诊断样本道路货运服务
- 流属性/单位：货运周转 / t km
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；必要采集样本在本事件责任内运输时；记录实际载荷、路段及包装基准；剔除实验室已含物流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：`ghg-product-2011`

###### 提供方出诊乘用车（`vehicle`）

自有车辆实际支持居家企业或学校出诊时；按有据全寿命驱动分配完整制造维护及寿命终结；完整外购出行为替代边界。

- 选定流：提供方出诊乘用车
- 流属性/单位：物品数量 / Item(s)
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；自有车辆实际支持居家企业或学校出诊时；按有据全寿命驱动分配完整制造维护及寿命终结；完整外购出行为替代边界。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：`ghg-product-2011`

##### 废物流

声明核心路径无直接废物投入。

##### 基本流

如实际从自然界取用资源，应单列。

#### 输出

##### 产品流

无独立最终服务输出；贡献只归属service_output一次。

##### 废物流

##### 基本流

###### 向空气排放的化石源二氧化碳（`travel_combustion_co2`）

仅实际提供方车辆化石燃烧；采用匹配实测碳及低位热值或有据适用因子，不用默认每次就诊因子。

- 选定流：向空气排放的化石源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；仅实际提供方车辆化石燃烧；采用匹配实测碳及低位热值或有据适用因子，不用默认每次就诊因子。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：`ghg-product-2011`

### 过程：分类下游废物处理（`p_waste`）

#### 输入

##### 产品流

##### 废物流

声明核心路径无直接废物投入。

##### 基本流

如实际从自然界取用资源，应单列。

#### 输出

##### 产品流

无独立最终服务输出；贡献只归属service_output一次。

##### 废物流

###### 血液污染棉纱布废物（`infectious_gauze`）

实际产生时；该感染性材料分类单独称量并保留实际处理路线。

- 选定流：血液污染棉纱布废物
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；实际产生时；该感染性材料分类单独称量并保留实际处理路线。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`; `who-waste-2024`

###### 使用后不锈钢皮下注射针废物（`sharps`）

实际产生时；分类针头质量排除另记的容器皮重。

- 选定流：使用后不锈钢皮下注射针废物
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；实际产生时；分类针头质量排除另记的容器皮重。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`; `who-waste-2024`

###### 使用后血液污染PET采血管废物（`tube_waste`）

实际在本地弃置时；区分材料容器及保留样本；剔除实验室供应商已含处理。

- 选定流：使用后血液污染PET采血管废物
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；实际在本地弃置时；区分材料容器及保留样本；剔除实验室供应商已含处理。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`; `who-waste-2024`

###### 未使用阿莫西林药物废物（`amoxicillin_waste`）

仅实际弃置制剂；区分有效成分及容器，不再次叠加其制造。

- 选定流：未使用阿莫西林药物废物
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；仅实际弃置制剂；区分有效成分及容器，不再次叠加其制造。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`; `who-waste-2024`

###### 废弃瓦楞纸板（`cardboard_waste`）

采用实际单独回收处置路线；不自动给予避免产品抵扣。

- 选定流：废弃瓦楞纸板
- 流属性/单位：质量 / kg
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；采用实际单独回收处置路线；不自动给予避免产品抵扣。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`; `who-waste-2024`

###### 送处理的诊疗废水（`wastewater`）

实际跨边界送处理废水有水质及体积记录；处理后直接排放须逐污染物另列基本流。

- 选定流：送处理的诊疗废水
- 流属性/单位：体积 / m3
- 数量规则：完整声明事件及支持期间的实际无重叠原生数量 / Q；实际跨边界送处理废水有水质及体积记录；处理后直接排放须逐污染物另列基本流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`; `who-waste-2024`

##### 基本流

## 7. 分配与共产品处理

直接归属事件专用供给产品、检测、数字事务及实际出诊路段。尽可能拆分诊疗室、终端及支持表计。完整共享池B为带单一明确单位的一项原生交换数量；A_j = B × w_j / W，其中w_j有限非负，W = sum(w_j)有限且 > 0。全部受益份额（含其他服务、失败取消工作、备用及损失）与完整池核对。逐驱动验证物理关系：电力用计量负荷时间，通信用实际流量或经验证平台工作量，场所用房间面积时间，耗材用实测使用，出行用实际无重叠路段载荷。就诊次数或提供方收入不自动构成物理驱动（`ghg-product-2011`）。

资本及复用品采用同单位有据寿命驱动及累计份额，不得每次接触计一台新设备或车辆。共享医患终端及混合服务组件只归属一次。备用、返工及实际失败尝试保留责任受益对象。仅在无法建立合理物理关系时将经济分配作为披露敏感性。没有另行证实等价反事实，不给予避免出行或避免临床服务抵扣。

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_pool | 全部共享池 | 优先直接归属拆分，再用已证明物理驱动及正完整分母，全部受益对象守恒。 | ghg-product-2011 |
| a_channels | 混合贡献 | 临床功能及其数字实体辅助构成一个声明输出；不得重复供应商范围或推定跨渠道临床等价。 | un-cpc-2025; who-telemedicine-2022; ghg-product-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_event | p_clinical | 交付功能及分层 | 临床事件账 | 去标识事件任务标识；医生角色；预期功能；需求复杂度；场景渠道；开始闭合；供给照护结局；重试取消；任务结果转介关联；队列 | 按预先事件归组核对预约病历通话消息发药检测交接日志；交付功能只计一次 | Item(s) | 逐事件 | 完整关联事件及归属后续期 | 全部声明场址渠道及可比层 | 每参考流 | 去重归组；功能渠道组成；结局及失败工作账 |
| cp_clinical | p_clinical | 各临床投入 | 材料临床记录 | 事件；产品批次制剂规格；期初末未用批次库存；收货转移退回；给药发药弃置数量；计数；净质量或毛皮重；实际体积；密度温度；浓度质量体积基准；供应商原生R及范围；检测药品实际履行证据  氧气体积单位、T_K、绝对压力P_abs、相态、含湿量、组成及同条件密度证据； | 核对发药库存及实际事件记录；由实测净质量或有据数量体积桥接推导制剂kg；独立供应商保留实际原生检测参考 | 原生单位 | 每次供给检测及库存期 | 完整事件及匹配耗用期 | 实际临床材料检测责任 | 每参考流 | 批次闭合；不得由处方推定采购或发药；检测范围无重叠 |
| cp_digital | p_digital | 连接计算存储及终端 | 会话表计供应商资产记录 | 事件会话标识；医患终端；接通秒数；实际字节；GB约定；vCPU秒；存储字节时间；保留冗余；供应商月秒数及R原生范围；实测交流供给W秒或Wh及计量点；直流电池读数单独标记；采用时匹配充电、充电损失及电量库存变化；设备标识寿命驱动备用库存报废及累计份额。原始字节日志、清单十进制GB、单列的供应商原生单位、字节换算及时间基准。 | 关联实际临床工作流与网络托管日志及终端测量；核对原生供应商边界及无重叠自有资产电力；保护患者标识 | 原生单位 | 逐会话表计间隔及保留期 | 完整事件及实际归属保留备用 | 声明医患终端网络托管 | 每参考流 | 无通用网络强度；音频数据托管去重；有限原生R及寿命 |
| cp_support | p_support | 公用工程复用品及场所 | 表计供应商及寿命账 | 区域m2；起止秒及供应商年约定；kWh热燃料原生单位；库存耗用；床单标识干kg队列及寿命循环；检查床血压计冷藏箱标识及同单位使用备用寿命；制造维护寿命终结范围；累计剩余份额；供应商R及全寿命服务分母；燃料碳低位热值或适用因子捕集证据；燃料牌号及期间、计量点、库存变化、燃烧器或发动机入口量、燃烧前损耗物种和去向、原始读数及换算依据 | 分表核对责任；推导各有量纲行及原生供应商缩放；保留全寿命守恒及未用库存 | 原生单位 | 表计库存期及每次资产事件 | 实际事件支持期间及生命周期后续 | 全部实际场所支持受益对象 | 每参考流 | 正寿命与R；共享池闭合；期间全寿命核对；无供应商公用工程重叠 |
| cp_transport | p_mobility | 出诊可达样本运输及燃烧 | 行程燃料供应商车辆记录 | 事件路线段标识；实际km；目的载客；载荷kg；共享受益对象；燃料期初收货期末未用退回转出；体积密度；车辆标识寿命同单位驱动备用；外购服务原生R范围；化石碳低位热值氧化或适用因子及捕集证据；燃料牌号及期间、计量点、库存变化、燃烧器或发动机入口量、燃烧前损耗物种和去向、原始读数及换算依据 | 核对实际路段里程表耗用及受益分配；同一路段完整外购运输排除自营燃料车辆负荷；保留实体及供应商维度 | kg；km；passenger km；t km；Item(s) | 每路线及库存资产期 | 实际所供事件物流及归属车辆寿命 | 提供方控制及声明可达物流责任 | 每参考流 | 不假定避免出行；共享路段闭合；原生R；燃料资本不双计 |
| cp_gas | p_support | 具体制冷剂 | 批次及储存安装系统平衡 | 物质系统期间；含回收气的S_open和S_close储存kg；C_open和C_close安装充注kg；P_new游离气采购；T_in其他流入及设备充注；互斥O_return/O_export/O_other；核实D_inside销毁；内部补充回收；外供批次标识B_ext_open和B_ext_close未用库存U_return及U_transfer_out；本期领用损失；受益对象；初装供应商重叠 | 闭合储存加安装充注及独立未用外供来源批次耗用；内部回收非新采购；负或无法解释残差审查而不置零 | kg | 每次补充回收安装及期间 | 同系统期间及实际服务受益对象 | 仅实际R134a系统 | 每参考流 | 完整互斥边界项；无补充量泄漏默认；保留未用库存 |
| cp_waste | p_waste | 各分类物流 | 称量及处理记录 | 事件区域；材料危害；毛皮净kg或m3；样本保留；转移日期去向；实际处理原生R；供应商重叠；废水水质 | 分类称量核对实际转移处理接收及供应商已含处置；直接排放逐污染物分开 | kg；m3 | 每次收集排放 | 同事件含实际废物后续 | 全部实际废物路线 | 每参考流 | 危害路线证明；无笼统废物比例；处理不重复 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_normalize | 所有清单行 | A = 同一原生维度的完整事件直接数量 + 无重叠分配支持；I = A / Q；Q有限且为正。仅除一次；固定service_output保持1 Item(s)。失败备用资源保留在归属池。 | A; Q; cp_event | 每参考流原生数量 | ghg-product-2011 |
| calc_pool | 全部共享贡献 | A_j = B × w_j / W；W = sum(w_j)有限且 > 0；B为单一明确单位的一项完整原生交换，全部w_j有限非负，sum(A_j) = B。纳入所有受益对象并验证物理关系。 | B; w_j; W; cp_support; cp_digital; cp_transport | 无重叠原生数量 | ghg-product-2011 |
| calc_formulation | paracetamol; amoxicillin; influenza_vaccine; saline; ethanol; glove; gauze; syringe; needle; blood_tube; urine_strip; sample_bag; paper | 液体制剂：m_form_kg = V_L × rho_kg_per_L，或先用V_L = n × v_container_L。计数干产品：m_form_kg = n × m_unit_kg；也可直接称毛重减皮重。采用实际制剂及批次的密度、装量或单件质量，保留明确单位换算及供应商证据；n和V_L为有限非负值，密度及单件质量为有限正值。有效成分换算为m_active_kg = c × m_form_kg，其中有据质量分数0 <= c <= 1；反向m_form_kg = m_active_kg / c要求c > 0且为同一制剂。体积浓度须有其有量纲桥接，不得假定为质量分数。排除容器包装质量。在同一提供方库存边界，m_consumed = stock_open + receipts_including_transfers_in - stock_close - returns_and_transfers_out；外部收发类别互不重叠。其已含给药及弃置制剂，应核对这些组件而不再次叠加废弃量。由给药加弃置记录重建仅可作为替代完整路线，不作为额外投入。全部库存及转移项采用同一制剂kg。所得归属kg只除以Q一次。 | cp_clinical; n; V_L; rho_kg_per_L; v_container_L; m_unit_kg; c | 每参考流制剂或产品kg | ghg-product-2011 |
| calc_energy | clinic_electricity; endpoint_electricity | 对已核实电力身份，E_MJ = E_kWh × 3.6。E_kWh为有限非负计量原生数量；保留表计期间及供给范围。按一个完整物理驱动共享池分配MJ后只除以Q一次。此为单位换算，不是供电排放因子。 | cp_support; cp_digital; E_kWh | 每参考流MJ | ghg-product-2011 |
| calc_gas_volume | oxygen | m_species_kg = V_m3 × rho_kg_per_m3(T_K, P_abs, composition)，气体密度须对应相同实际或声明参考温度、绝对压力、相态、含湿量及组成。若采用混合气密度，须再乘有据物质质量分数。记录体积单位换算、密度来源及表计参考条件；T_K、P_abs和密度为有限正值，体积及分数为有限非负值，各分数与完整混合物核对。不得将标准体积密度用于未校正实际体积，也不得将液体制剂密度用于气体体积。归属kg仅除以Q一次。 | cp_clinical; 体积; 温度; 绝对压力; 组成; 密度 | 每参考流物质kg | ghg-product-2011 |
| calc_linen | couch_sheet | 对每条有标识床单，f_linen = n_cohort_uses / n_lifetime_uses；归属新床单当量质量a_linen_kg = dry_sheet_mass_kg × f_linen。两端计数采用同一使用或循环定义，保留有据寿命及累计资产账。n_lifetime_uses和dry_sheet_mass_kg为有限正值，队列使用次数为有限非负值。逐床单求和，按相同kg维度缩放供应商清单后，只除以Q一次。制造及供应商已含维修和寿命终结按此份额分配；自营洗涤另计。提前报废、更换及未使用或浪费库存须核对寿命及库存分配，不得编造复用次数或采用零分母。 | cp_support; 床单标识; dry_sheet_mass_kg; n_cohort_uses; n_lifetime_uses | 每参考流新床单当量kg | ghg-product-2011 |
| calc_assets | couch; bp_monitor; fridge; desktop; smartphone; vehicle | 对每项实体资产a，f_a = u_a_cohort / u_a_lifetime；a_asset_items = f_a × 1 Item(s)。两项u采用同一有据物理驱动及单位，例如检查床、监测、冷链或数字资产经验证的占用使用加归属备用小时，或车辆单一有据全寿命时间或距离驱动。u_a_lifetime为有限正值，u_a_cohort为有限非负值。逐资产按 a_asset_items / R_items 缩放各自匹配的供应商清单向量。仅当供应清单、参考量及覆盖阶段相同时才合并项数量。汇总缩放后的清单向量，再将队列总量除以Q一次。该供应商清单已含制造、维护及寿命终结不得另行叠加。保留资产标识、投用报废日期、实际使用、受益份额、寿命依据及剩余分配账。 | cp_support; cp_digital; cp_transport; 资产标识; u_a_cohort; u_a_lifetime; 供应商R | 每参考流资产Item(s)分数 | ghg-product-2011 |
| calc_building | building | A_service_m2year = sum(area_m2 × elapsed_seconds / seconds_per_supplier_year)，覆盖互不重叠的明确诊疗支持区域及期间，含归属备用。面积及时长为有限非负值；seconds_per_supplier_year为有限正的供应商声明时间约定。同一面积时间维度的供应商参考R_m2year须为有限正值，并覆盖按有据全寿命服务分母分摊的明确建筑建造、维护及寿命终结。缩放 = A_service_m2year / R_m2year；服务数量只除以Q一次。不得逐年收取完整建筑建造负荷。按一栋建筑、一年或其他维度引用的供应商数据，须先有单独证实的面积及寿命桥接。记录并剔除已在其他处计量的供应商内含公用工程。 | cp_support; 区域面积; 时间戳; seconds_per_supplier_year; R_m2year; 全寿命面积时间分母 | 每参考流m2 year；无量纲供应商缩放 | ghg-product-2011 |
| calc_supplier | 所有清单行 | 对各供应商数据集，乘数 = attributable_native_quantity / R_native，分子与参考R_native须为相同声明维度及范围。R_native须为有限正值，原生数量为有限非负值。按此无量纲乘数缩放供应商清单向量，且仅按Q归一化一次。共享池B为一个带明确单位的完整计量原生交换数量，不得把kg、MJ、项及面积时间相加；权重仅拆分该项B。同一负荷的完整生命周期数据集与单列制造、维护、寿命终结组件互斥。 | cp_clinical; cp_support; cp_digital; cp_transport; cp_waste; 原生数量; R_native | 无量纲乘数；每参考流原生交换 | ghg-product-2011 |
| calc_combustion | clinic_combustion_co2; travel_combustion_co2 | 对诊所供热和各自营运输路线逐燃料、逐期在分配前对账。统一质量基准后，consumed_kg = burned_kg + noncombustion_loss_kg。全部净耗用量承担燃料供应负担。燃烧器或发动机入口实测量不再扣减损耗，也可从净耗用量中扣除有据且互斥的燃烧前损耗求 burned_kg。先在库存账内核清转移及可复用退回量。泄漏、溢洒和放空按实际物种与去向分别记录回收、处理或释放，各计一次。各项须有限非负。证据不足或不闭合时标记复核，不能默认零损耗或把不明差额当作燃烧量。 碳路线和因子路线均采用 m_fuel_kg = burned_kg，E_fuel_MJ 仅取对应的实际燃烧能量。逐燃料选一种有据路线。碳路线：按能量计量燃料时，m_fuel_kg = E_fuel_MJ / NCV_MJ_per_kg，采用匹配低位热值及含湿基准；按质量计量时直接采用实测燃烧质量。m_CO2_kg = m_fuel_kg × c_fossil_C_kg_per_kg × oxidation_fraction × (molar_mass_CO2 / molar_mass_C)。也可采用已验证适用的EF_kgCO2_per_MJ × E_fuel_MJ，或EF_kgCO2_per_kg × m_fuel_kg，保持原生基准匹配。替代路线不得相加。燃料量及因子为有限非负值，NCV及摩尔质量为有限正值，化石碳与氧化分数位于零至一。保留组成或因子来源、技术、地理年份、捕集边界及不确定性；不提供默认碳分数或因子。碳路线所得生成CO2减去核实捕集外运或滞留CO2，才得到大气释放；若因子已含捕集净释放，不得再次扣减。捕集去向及负或无法解释平衡须核对。生物源CO2另列，并避免上游供应商燃烧重复。实际自营燃烧kg池分配后只除以Q一次。 | cp_support; cp_transport; 净耗用量; 燃烧前损耗及去向; 实际燃烧质量或对应能量; NCV; 化石碳; 氧化; 摩尔质量或适用因子 | 每参考流化石源CO2 kg | ghg-product-2011 |
| calc_r134a | r134a_input; r134a_air | 对储存S及安装系统充注C采用同一闭合边界及期间，全部以kg记录。E_R134a = S_open + C_open + P_new + T_in - S_close - C_close - O_return - O_export - O_other - D_inside。P_new为外购游离制冷剂；T_in为其他外部流入，含随设备入场的充注量。外部流出O_return、O_export及O_other为互斥发运类别；回收外运只计一次。D_inside仅为边界内已核实销毁或转化；外运后在外部销毁的气体只列一次外部流出，不得再次扣减D_inside。储存向设备补充及设备回收至场内储存均为内部转移，既不是P_new也不是外部流出。新安装充注留在C_close；场内保留回收气留在S_close。安装、更换及退役采用相同条款记录。全部质量为有限非负值；缺项、负残差或任何无法解释的残差须审查，不得截为零或仅从补充量推断泄漏。仅将已核对且有佐证的大气释放一次分配给明确受益对象后除以Q。对独立r134a_input上游数量，采用外供来源批次耗用桥接：B_ext_used_kg = B_ext_open_kg + P_new_kg - B_ext_close_kg - U_return_kg - U_transfer_out_kg。B_ext_open和B_ext_close为可供未来领用的未使用外供批次库存，与内部回收制冷剂分别识别。U_return及U_transfer_out为互不重叠的未用退回及外转，不得已在B_ext_close中重复扣除。内部回收与再充注不形成新采购，绝不计入P_new。按批次标识及库存流动与实体S+C账核对，但不得用此耗用桥接替代释放平衡。仅将所得本期外供耗用（含归属损失）分配给同系统、同期间的受益对象，再只除以Q一次；仍在库的采购量归属未来耗用，不归本期已交付事件队列。缺失、负或无法解释的批次残差须审查。设备或建筑供应商清单已含初装充注制造负荷时，本投入剔除该重叠上游负荷，同时保留完整实体批次及S+C数量账；若初装制造单独建模，按有据资本寿命只分配一次。 | cp_gas; S_open; C_open; P_new; T_in; S_close; C_close; 互斥外部流出; D_inside; 资产及维护账  B_ext_open_kg; P_new_kg; B_ext_close_kg; U_return_kg; U_transfer_out_kg | 分别为每参考流外供耗用kg与核实大气释放kg | ghg-product-2011 |
| calc_digital | endpoint_electricity; network_data; voice_call; cloud_compute; cloud_storage | 终端E_MJ = measured_AC_supply_W × active_or_assigned_ready_seconds / 1000000，或measured_AC_supply_Wh / 1000 × 3.6；两路线不叠加。公式适用于已核实交流供给计量点。设备或电池直流能量并非相同交换：须有实际归属交流充电计量，或单独有据充电损失及电量库存变化桥接；桥接未知为缺项，不是零或假定无损充电。通话分钟 = connected_seconds / 60。数据GB = actual_bytes / 1000000000。计算vCPU h = sum(vCPU × seconds) / 3600。存储GB month = sum_interval[(stored_bytes_interval / 1000000000) × interval_seconds / seconds_in_applicable_supplier_month]。按存储量变化和供应商计费月边界分段；只有供应商采用固定月长时才使用同一分母，声明保留及冗余只计一次。全部数量有限非负，GB及月约定和供应商R有限正且明确。缩放前匹配原生供应商边界，仅分配实际归属使用，再只除以Q一次；不假定终端W或每GB的kWh。清单采用十进制GB（1 GB = 1000000000 字节）。按各供应商有证据的每原生单位正字节数（1 GiB = 1073741824 字节）和匹配时间基准，由原始字节重建相同分段。仅用原生需求除以匹配的有限正原生参考量R。不得把GiB标为GB，也不得叠加两套表达。 | cp_digital; 实测功率及时间; 字节; vCPU及时间; 存储及时间; 原生R | 每参考流原生数字服务或MJ | ghg-product-2011; who-telemedicine-2022 |
| calc_transport | petrol; diesel; patient_transport; specimen_transport; vehicle | 燃料耗用量 consumed_kg = 外供批次期初量 opening_external_batch_kg + 收货量 receipts_kg - 期末未用量 closing_unused_batch_kg - 互斥的未用退回或外转量 unused_returns_or_transfers_kg；体积换算采用同产品有限正密度。逐段记录实际里程 actual_leg_km 和归属载荷 payload_kg。客运 passenger km = sum(actual_leg_km × 实际归属乘客数)；货运 t km = sum(actual_leg_km × payload_kg / 1000)。共享路段按有据物理驱动只分配一次给所有受益对象，不假定各站相等。自有车辆按资产规则用同单位队列及寿命驱动求份额；完整外购服务采用实际原生数量 / 有限正供应商R，并排除同路段自营燃料资本。仅有据不发生才记零，不得假定避免出行。按Q只归一化一次。 燃料净耗用量用于核算供应负担，实际燃烧量按 calc_combustion 另行核对。 | cp_transport; 路线段km; 乘客; 载荷; 燃料库存; 密度; 寿命; 供应商R | 每参考流kg、passenger km、t km或资产分数 | ghg-product-2011 |

以上为声明前景协议，不是临床处方或行业默认因子。密度、供应商R、时间约定、寿命及驱动总量和Q须有限且为正；实际量及份额有限非负。换算、供应商缩放、共享分配及Q归一化各只进行一次。资本、床单及场所累计无重叠受益对象和期间份额不得超过1；实际全寿命结账时含备用损失及提前报废的全部份额合计为1。预测寿命保持披露情景并保留剩余份额；更换提前报废须核对前期及剩余分配，不得重复完整制造。寿命无据、库存缺失或负残差无法解释时须审查，不得强制单位份额、默认零或编造寿命。

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | 整体类别 | 核实实际医生交付一般功能；保留身心需求及全部渠道；区分更广初级卫生保健和专科住院输出。 | un-cpc-2025; who-primary-care-2026; cp_event |
| dq_event | 参考及队列 | 唯一事件归组、交付功能、实际结局及渠道复杂度分层；保留取消失败支持负荷；不将消息分钟等同。 | cp_event |
| dq_actual | 所有清单行 | 有发生或有据不发生、有量纲原始字段及耗用；补充实际未列原子交换。缺失不证明零。 | cp_clinical; cp_digital; cp_support; cp_transport; cp_gas; cp_waste |
| dq_supplier | 供应商及资产 | 原生R及完整边界寿命证据；无重叠资本使用保留及临床运输托管范围；审查负或无法解释库存残差。 | ghg-product-2011; cp_support; cp_gas |
| dq_context | 公开数据集 | 披露地理年份、临床渠道组成、代理差异、不确定性及缺失身份；仅用去标识关联，不含患者标识；不推定临床安全批准。 | cp_event; who-telemedicine-2022 |

## 9. 校验规则

Q或每项适用的供应商R、密度、寿命及驱动总量缺失、非有限或非正时拒绝归一化。核对唯一service_output、完整事件归组、必需限定及双语分母一致。各卡须为一个原子交换；明确保留未解决身份。核对批次耗用、全部受益对象、全寿命资本历史、实际数字原生维度、出行路段及完整储存安装制冷剂平衡。未用采购归未来耗用，内部回收不是新供应。临床产品检测及转介照护需实际履行及范围证据，不由处方转介推定。

预防检查、评估诊断、一般治疗及随访功能、身心需求、复杂度及现场家访电话视频异步渠道保持可见。病例组成加权描述仅可在保留权重及组件清单时描述声明人群，不证明临床功能相等，也不替代分层报告。机械检查通过不是临床、科学或方法学批准。来源：`un-cpc-2025`；`ghg-product-2011`；`who-primary-care-2026`；`who-telemedicine-2022`；`who-waste-2024`。

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 匹配临床功能渠道病例组合及责任边界内的一般医学服务LCA。 |
| allowed_use | 采用兼容供应商及事件定义的原生数量与明确组件分层清单。 |
| excluded_use | 临床处方；按未调整均值排名渠道提供方；假定避免出行、结局相等或无实体数字负荷。 |
| required_metadata | 全部限定、Q、归组分层；实际药品检测转介范围；原生供应商R；终端出行资本库存保留；地理年份。 |
| required_quality_disclosure | 未核实身份、缺失代理数量、数据不确定性、失败闲置负荷、临床渠道组成及不完整供应商范围。 |
| update_trigger | 功能渠道组成、临床交付、数字出行供应商边界、资本寿命、库存保留、废物路线或已核实来源变化。 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, PDF pp. 506–508, especially 507; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整分类功能场景及相邻边界；不是临床数量或LCA因子。 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), chapters 6–9, printed pp. 28–29, 36, 42, 62–63; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 通用功能生命周期数据及物理分配原则。具体清单候选及库存维度寿命公式为声明前景协议，不是实证医院或全科默认值。 |
| who-primary-care-2026 | official_guidance | WHO, Primary care: Integrated primary care for UHC, core functions and relation to PHC, official web original snapshot 9 December 2026; https://www.who.int/teams/integrated-health-services/clinical-services-and-systems/primary-care | 仅全面连续协调服务背景；初级照护及初级卫生保健比CPC 93121广，不确立候选药品检测身份或剂量。 |
| who-telemedicine-2022 | official_guidance | WHO, Consolidated telemedicine implementation guide (2022), ISBN 9789240059184, printed pp. 2–4, 7, 11–12, 19 (PDF 10–12, 15, 19–20, 27); https://www.who.int/publications/i/item/9789240059184 | 实际渠道整合范围工作流设备采样转介关联；不是信息通信强度、远程现场等价或避免出行证据。 |
| who-waste-2024 | official_guidance | WHO, Health-care waste, 24 October 2024, Types of waste and Environmental and climate impact; https://www.who.int/news-room/fact-sheets/detail/health-care-waste | 危害分类及实际处理背景；全球比例及床日均值不作为一般医学默认值。 |
