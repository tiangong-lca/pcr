---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.life-reinsurance-services
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 人寿再保险服务

## 1. 范围与适用性

本 PCR 适用于 Hannover Life Reassurance Company of America 为 Massachusetts Mutual Life Insurance Company 提供的自动比例型一年期可续保（YRT）补偿再保险服务。限定为一个经核对的日历报告月中，美国纽约州以外自动起保且不含变额附加条款的 Strategic Edge 团体万能寿险（GUL）基础死亡风险分保清单。每笔分保须承担条约适用的正值净风险保额（NAR）份额。一个分保群组采用同一条约及产品、同一团体或地点、同一适用分保份额与自留规则、同一币种及所声明的可比净分出风险保额区间。分出公司继续承担对保单持有人的直接保险责任。[来源：`hannover-massmutual-yrt`、`hannover-ny-cutoff-2010`、`hannover-amendment-2016`]

2005 年 4 月 1 日生效的签署条约在第 I 条规定自动起保，第 III 条和附表 C 规定净风险保额，第 IV 条和附表 E 规定月度报告，第 XII 条和第 XXIII 条规定再保险人向分出公司结算赔款。2008 年 4 月和 7 月的修订表明，有效分保和新签保单适用的份额表须有生效日期证据。2016 年 12 月 31 日生效的签署修订明确了纽约州以外条约下已经分保的业务组。MassMutual 的 2016 年法定报表附表 S 在匹配的 2005 年 4 月 1 日 Hannover 团体 YRT 寿险条目中报告正值年末分出有效保额。以 2016 年 12 月作为历史报告月的证据基点。法定报表和部分隐去内容的附表无法辨识无变额附加条款的个别分保，也无法确定其月内暴露、份额、索赔、付款或资源数量。制作该月数据集须依据双方授权记录核实具体分保群组及其资源。若另选同一条约下有明确证据的月份，应采用该月适用条款和本方法。[来源：`hannover-massmutual-yrt`、`hannover-amendment-2016`、`massmutual-statutory-2016`]

CPC 3.0 子类 71410 包括人寿保险的再保险，也列入年金再保险。同页对子类 71420 的说明也列入年金再保险。所建议的范围仅覆盖符合条件的寿险死亡风险，排除年金、养老金、意外或健康再保险、独立生存给付及其他附加条款、账户管理和投资风险、临时分保或非比例再保险、单独转分保、直接保险、原保险理赔管理及独立经纪服务。[来源：`unsd-cpc3-reinsurance`、`hannover-massmutual-yrt`]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.life-reinsurance-services |
| classification_refs | CPC 3.0 71410（较窄范围） |
| covered_products | Massachusetts Mutual Life Insurance Company 分出、Hannover Life Reassurance Company of America 在同一自动比例 YRT 条约下分入的美国纽约州以外 Strategic Edge 团体万能寿险基础死亡风险，无变额附加条款 |
| excluded_products | 直接保险和原保险理赔管理、变额及其他附加条款、账户投资、养老金和年金、意外及健康保障、临时分保及非比例再保险、单独转分保及中介 |
| representative_product | 已记录条约分保群组在一个日历报告月内的一个有效死亡风险分保月当量 |
| production_route | 再保险人的条约与起保控制、有效分保核对及其自身身故索赔审查和补偿结算工作 |
| market_state | 对已接受、已依法起保且经核对的分保提供的现有双边补偿再保险 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为指定分出公司分入并维持一笔合格团体万能寿险分保中适用的 Hannover 基础死亡风险份额 |
| How much | 所声明群组中一笔已接受且有效的死亡风险分保的一个完整报告月当量 |
| How well | 由签署条款和双方匹配的记录确定合格产品、自动起保、有效保障和正值分出净风险保额 |
| How long or cycle | 按条约台账规定的时间口径计一个日历报告月，对经核实的部分保障期按比例计量 |
| reference_flow_link | `mortality_cession_month` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 有效比例型寿险死亡风险分保月当量 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 分出公司和再保险人法人; 条约和修订版本; 一个团体或地点及分保群组键; 纽约州以外无变额附加条款的团体万能寿险基础保障; 合格签发及核保构成; 所声明区间和币种下的正值分出净风险保额; 自留与再保险份额表; 准确的报告月、时间口径和时间精度; 活动和证据截止点; 经核对的正值暴露; 新分保、有效或存量续管状态及索赔工作量; 所记录的运营及供应商地域 |

经核验的单位组正式导出单位是 `Item(s)`。一个计数单位表征所指定风险分层及期间的服务暴露。分保清单条目、期初或期末余额、已赔付案件、保费分期、保单文件或一美元净风险保额均不能替代该计量。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `cession_exposure` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 采用 cp_exposure 和 exposure_total，汇总每笔唯一分保在报告月内经核实的有效时段比例。一笔分保整月符合且有效计为一件。份额及净风险保额作为风险限定信息。 |
| `physical_units` | 前景投入和废物流 | 记录的物理属性或计费服务数量 | 有据可查的单位 | 保留实际交换单位及换算依据，包括电网用电 kWh、燃料能量基准、水量、质量记录及实际托管用量。发票金额、环境披露和数量分别处理。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 一份符合条件的原保险凭证按签署条约及适用修订具备自动分保资格，进入再保险人的合同与分保控制。 |
| starting_condition_role | foreground_start |
| product_classification_scope | 再保险人依据指定条约为合格分保群组提供的比例型 YRT 死亡风险服务 |
| recursive_input_rule | 将分出风险、原保险保单及任何转分保合同作为合同背景。按实际功能和供应商边界对外购支持服务追溯一次。 |
| upstream_dataset_requirement | 为再保险人服务提供的实际办公公用设施、IT 设备与托管、纸张及废物处理，以及有证据的其他重要上游支持。 |
| disclosure | 声明合同边界、运营场址和期间、风险与活动关联、筛查的重要交换、分配驱动量、上游覆盖、更正版本及数据缺口。 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `boundary_attach` | 纳入可归属于该群组的 Hannover 条约配置、核保指南及限额控制、自动起保证据和分保异常处理。区分分出公司的核保及签发、主办再保险人的自身工作、共保安排中的其他再保险人及独立经纪。 | hannover-massmutual-yrt |
| `boundary_administer` | 纳入 Hannover 实际接收与核对分出公司的月报、核查分保、保费及适用风险限额、变更及更正处理，以及约定的收回分保或存量续管。使用修订的生效日期、适用的分保群组及新业务与有效业务口径。区分分出公司自行管理报送的工作。 | hannover-massmutual-yrt; hannover-ny-cutoff-2010; hannover-amendment-2016 |
| `boundary_claims` | 有实际工作时，纳入再保险人自己的证据审核、会商、争议或抗辩、授权及与分出公司的结算管理。纳入本月处理的未成功、待决、重开及期前案件。排除分出公司为保单持有人进行的理赔及基础医疗工作。区分死亡风险暴露结束、行政结案和汇款。 | hannover-massmutual-yrt |
| `boundary_transfers` | 将保费、准备金、费用补贴、再保险赔款、法院裁决金额、收回分保余额及其他财务金额保留为台账描述量，并纳入相关处理工作。排除投资和融资影响、保单持有人的基础活动及损失事件的物理后果。 | hannover-massmutual-yrt; massmutual-statutory-2016 |
| `boundary_resources` | 筛查实际工作场址和远程办公、计算及自有设备、网络和存储、纸张与邮寄、差旅、清洁、制冷与供热、用水和废物。依据核验的场址、用量或供应商记录逐项新增重要交换，覆盖其上游供应及应归属的处理或设备生命周期。避免重复计入服务已包含的电力或硬件，披露缺少支持或被排除的重要路径。 | hannover-operations-2016; ghgp-product |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| attach | 实施条约及起保控制 | required | 纳入实际服务该群组的 Hannover 资格、限额、修订及异常处理工作 | foreground_production | 每参考流 |
| administer | 核对并维护已接受的分保 | required | 使用分保生效历史和已匹配的月报 | foreground_production | 每参考流 |
| claims | 审核及处理再保险补偿案件 | conditional | 报告期内实际进行了可归属案件的工作 | foreground_production | 每参考流 |
| support | 提供应归属的运营资源 | required | 支持条约、分保及索赔职能的实际资源 | foreground_production | 每参考流 |

### 过程：实施条约及起保控制（`attach`）

采用 cp_attach 追踪再保险人的指南及分保资格控制，包括未成功的异常事项。在支持过程归属共享资源。资格决定及分出风险为服务记录，和物理清单分别记录。

### 过程：核对并维护已接受的分保（`administer`）

#### 输出

##### 产品流

###### 已提供的比例型死亡风险保障（`mortality_cession_month`）

将分出公司月报中的合格分保与 Hannover 的状态和风险记录匹配。无论当月是否发生保费或索赔资金流转，均以经核实的有效时间计量。

- 选定流：有效比例型寿险死亡风险分保月当量
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_exposure`
- 来源：`hannover-massmutual-yrt`; `hannover-amendment-2016`

### 过程：审核及处理再保险补偿案件（`claims`）

采用 cp_claims 记录期内案件工作，包括本期处理的期前损失事件。在支持过程归属资源，另行增加有交付记录且重要的外购服务。将汇款记录在财务台账。

### 过程：提供应归属的运营资源（`support`）

#### 输入

##### 产品流

###### 工作场址外购电力（`office_electricity`）

纳入归属场址与再保险人自有计算设施实际购入的电网电力。标明电表边界、场址、地域及供电基准。供应商服务包含的用电随服务记录。

- 选定流：供应至再保险人场址的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的应归属计量电网电量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_electricity`
- 来源：`hannover-operations-2016`

###### 场址供热外购天然气（`office_gas`）

在实际运营场址消耗外购天然气时纳入。按供应商的能量基准记燃料量。当再保险人控制燃烧时，分别记录应归属的燃烧交换。

- 选定流：供应至再保险人场址的天然气
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的应归属计量燃料能量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_gas`
- 来源：`hannover-operations-2016`; `ghgp-product`

###### 工作场址供应自来水（`office_water`）

有记录时纳入应归属的外购自来水。分别依据证据记录废水，保留处理边界。

- 选定流：供应至再保险人场址的自来水
- 流属性/单位：体积 / m3
- 数量规则：每参考流的应归属供应商记录或计量用水量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_water`
- 来源：`hannover-operations-2016`

###### 办公复印纸（`copy_paper`）

纳入范围内工作实际领用的纸张。使用质量记录，或根据尺寸和实测或规格克重进行可追溯的张数换算。

- 选定流：办公复印纸
- 流属性/单位：质量 / kg
- 数量规则：每参考流的应归属纸张使用记录量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_paper`
- 来源：`hannover-operations-2016`

###### 外购虚拟机计算（`hosted_compute`）

在供应商单独计量且该服务重要时，纳入实际交付的虚拟机计算。采用合同中的 vCPU 小时定义和资源覆盖范围。计算数据集省略的外购存储或网络应单独记录。

- 选定流：供应商托管的虚拟机计算服务
- 流属性/单位：分配的计算容量时长 / vCPU-hour
- 数量规则：每参考流的应归属供应商计算用量记录。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_hosting`
- 来源：`ghgp-product`

#### 输出

##### 废物流

###### 移交外部废物处理商的办公废纸（`waste_paper`）

根据记录报告实际移交的办公废纸并识别处理方式。内部收集和向承包商移交记录去重。

- 选定流：办公废纸
- 流属性/单位：质量 / kg
- 数量规则：每参考流交付的应归属废纸质量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste_paper`
- 来源：`hannover-operations-2016`; `ghgp-product`

###### 移交外部废物处理商的报废笔记本电脑（`retired_laptop`）

使用后的笔记本电脑成为废物时，关联资产和处理记录，按设备实际使用寿命内的服务使用份额归属已有记录的质量。单独记录再利用，并区分生产负荷、财务折旧和实际废物去向。

- 选定流：废弃笔记本电脑
- 流属性/单位：质量 / kg
- 数量规则：每参考流的应归属报废笔记本电脑记录质量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_laptop`
- 来源：`ghgp-product`

## 7. 分配与联产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `allocate_direct` | 按运营法人、职能、场址、计量仪表或供应商合同拆分。直接归属有可追溯依据的工作和交换。只归属再保险人一侧的工作，核对与分出公司、主办再保险人、其他分保参与方和分包商的职责接口。 | hannover-massmutual-yrt; ghgp-product |
| `allocate_shared` | 将每个物理资源池或外购服务池与对应计量期间核对。用因果活动比例分配共享支持，以该池中合格工作除以全部可比工作，例如观察的任务时长、场址占用或实测计算用量。资本品及其处理按已记录使用寿命内的可核实设备服务份额归属。记录驱动量覆盖范围、残余或争议份额及重要敏感性。合同分保份额、保费、赔款或营收为财务或风险描述量，不得作为默认资源驱动量。 | ghgp-product |
| `allocate_cases` | 保留所声明群组相关案件在实际报告期发生的工作，包括变更、条件性索赔工作和存量续管。仅归属责任过程，或使用有证据的拆分。每个相关资源池计一次。将本分层及月份内 D 无正值且只有存量续管的工作单列，作为另行界定模型的工作量，或披露其排除情况，避免折算或转至无关群组。 | hannover-massmutual-yrt; ghgp-product |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_exposure | administer | mortality_cession_month | 已签署条约、匹配分保记录及月度明细和状态汇总 | 假名化凭证与分保键；签发人、计划、附加条款标志及团体或地点；资格；年龄和签发分层；条约版本；日期与时间精度；自留及分出净风险保额、币种、份额和适用限额；生效变动与更正；期初及期末状态 | 将双方分保及已接受风险历史与明细、状态汇总及签署条款匹配。对照期末金额和状态核查期初加新增、复效和增加，减终止、减少和收回分保后的结果。记录差异及其解决情况。 | item | 逐笔交易和月结 | 所声明的准确月份，含期初状态和已记录的核对截止点 | 指定分出公司和再保险人所涉一个纽约州以外群组 | 每参考流 | 有日期的签署条款及经核对的版本化台账 |
| cp_attach | attach | 条约资格和变更工作量 | 核保控制和决策日志 | 群组键；接受依据；限额；版本；事件及工作日期；异常状态和工作分钟；机构 | 将 Hannover 的条约设置、修订和异常处理关联至群组及保留或拒绝记录。按照活动日期记录投入。仅依据 cp_exposure 将合格且已起保的风险计入分保暴露。 | 任务记录分钟 | 带日期的任务及月度核对 | 报告月 | 再保险人的责任职能 | 每参考流 | 工作日志及已签署控制依据的关联 |
| cp_admin | administer | 分保处理工作量 | 分保清单收讫、核对和台账运营日志 | 月份；群组键；关联的状态、账单与更正事件；时间戳；职能、处理用量和工作分钟 | 将 Hannover 工作关联至群组，区分生效日和入账日，核对收到的文件、异常事项和月结工作。 | 任务记录分钟 | 带日期的事件及月度核对 | 报告月 | 再保险人处理职能 | 每参考流 | 交易、工作和会商记录 |
| cp_claims | claims | 再保险补偿案件工作 | 再保险赔款和争议台账 | 假名化案件和分保键；事故日期和时间证据；通知和决定日期；工作日期；分钟；新增、拒绝、结案、重开和待决状态；核实后记录付款 | 将合格个案与双方记录匹配，区分暴露截止证据和后续活动。纳入期前事件的实际工作。核对期初待决加新增及重开是否等于结案加期末待决。 | 任务记录分钟 | 带日期的个案工作及月度核对 | 报告月并列明所涉更早暴露 | 再保险人案件处理与合同外购支持 | 每参考流 | 已核对的授权案件及工作日志 |
| cp_electricity | support | office_electricity | 场址电表及公用事业或房东账单 | 场址、仪表和区间；购入 kWh；涵盖负荷与发电；活动驱动量 | 将区间与实际运营匹配，按计量边界区分自有计算设施和供应商服务已包含的电量，再归属有记录的用量。 | kWh | 计量或账单区间 | 观察月 | 实际工作和计算场址 | 每参考流 | 计量、供应商及分配记录 |
| cp_gas | support | office_gas | 天然气表及供应商账单 | 场址及区间；燃料量；供应商能量基准及换算；供热驱动量；燃烧边界 | 使用供应商实际能量或可追溯换算。将用量与月份及其应归属占用面积或计量服务匹配。 | kWh | 计量或账单区间 | 观察月 | 实际接收天然气的场址 | 每参考流 | 供应商记录、换算和分配依据 |
| cp_water | support | office_water | 水表或房东账单 | 供水场址；区间、体积和单位；使用对象；分配驱动量 | 审核供水量，根据实际使用或可追溯的共享驱动量分摊场址消耗。 | m3 | 计量或账单区间 | 观察月 | 实际获得自来水的场址 | 每参考流 | 供应商或计量记录及分配台账 |
| cp_paper | support | copy_paper | 库存领用记录 | 场址和领用日期；质量或张数、尺寸和克重；服务分配 | 将领用和使用或已记录的消耗相匹配。追溯任何物理量换算，区分领用和库存采购。 | kg | 领用或库存核对 | 观察月 | 有用量记录的场址 | 每参考流 | 库存及换算记录 |
| cp_hosting | support | hosted_compute | 托管服务合同及计费用量日志 | 供应商、区域、用量期间、vCPU 小时、功能和计量基准、涵盖的设施或辅助服务 | 将已计量用量归属至条约任务。获取供应商边界，避免重复计算已涵盖的硬件或电力。 | vCPU-hour | 用量或开票区间 | 观察月 | 实际供应商所在区域 | 每参考流 | 合同、经核对的工作量记录及分配 |
| cp_waste_paper | support | waste_paper | 收集记录及处理商移交凭据 | 场址、日期、纸张质量、下游去向和分配驱动量 | 将办公废纸移交记录与处理方式核对，并归属至产生此废物的工作。 | kg | 有记录的移交 | 观察月及所记录的滞后 | 有记录的收集场址 | 每参考流 | 分类废物质量和处理商记录 |
| cp_laptop | support | retired_laptop | 资产历史及废物移交 | 散列资产键；使用寿命和份额；质量；实际再利用或处理日期及路径 | 核对退役和废物记录。使用在实际使用寿命内可追溯的工作份额，匹配群组期间负荷，避免重复计入供应商已包含的设备。 | kg | 资产与移交核对 | 已记录的使用寿命及月度分配 | 有记录的计算资产 | 每参考流 | 关联的资产及处理记录 |

### 计算规则

| rule_id | applies_to | formula_or_rule | inputs | output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `exposure_total` | mortality_cession_month | 对每一笔唯一的合格分保，在所声明群组内提取分出净风险保额为经核实正值且基础死亡保障有效的非重叠生效区间，区间包含起点、不包含终点。将区间裁剪到报告月，在同一有记录的时间口径下用区间经过时长除以整月经过时长。D 是匹配清单内这些比例之和。仅在有证据的保障、份额、净风险保额区间或群组变更时拆分区间。采用适用修订及有效分保指令。对于所指定的团体万能寿险，附表 C 以身故保险金减保单账户价值计算净风险保额，除非双方记录允许采用其他方法。使用条约的实际份额、自留、限额及状态核实分出金额。暴露在有证据的被保险人死亡与分保有效终止、到期、失效或被收回中的较早者停止，有证据时方可计入剩余保障。续保和复效仅贡献经核实的区间。有日期的修订可追溯改变暴露量。未解决的比例保留未分配，若未解决的时间或资格影响 D，暂停形成完整估计。 | cp_exposure; cp_claims | D 个有效死亡风险分保月当量 | hannover-massmutual-yrt; hannover-ny-cutoff-2010; hannover-amendment-2016 |
| `period_normalization` | 前景清单 | 对于每项观察到的交换，将直接归属的物理量或服务量与各共享池数量和其经核实合格份额乘积求和，再以该归属总量除以同一群组及报告月经核对的正值 D。分子保留来源物理或服务单位。按实际工作日期和所声明群组单独追踪在较早保障期发生的案件及存量续管。报告未解决、暴露为零及未匹配的工作量，不虚构分母。 | cp_exposure; cp_attach; cp_admin; cp_claims; cp_electricity; cp_gas; cp_water; cp_paper; cp_hosting; cp_waste_paper; cp_laptop | 每参考流的各项交换量 | hannover-massmutual-yrt; ghgp-product |

### 数据质量要求

| requirement_id | applies_to | requirement | evidence |
| --- | --- | --- | --- |
| dq_ledger | 群组及 D | 保留证据截止点、更正来源、原版本、生效日和入账日。后续证据改变实际暴露时，重新核算受影响的群组和月份。只有日期的证据可结合有依据的日界约定使用，无法确定日内比例时保留未经核实的部分。 | 已获授权的假名化关联台账、签署修订和带日期的核对 |
| dq_work | 活动及运营资源池 | 按所有个案结果核对工作队列的覆盖范围。记录有效、存量续管及排除的工作，披露暴露、案件和资源记录间的不匹配或滞后。任何外推前，采用更多独立核对的月份检验季节性、索赔和存量续管的波动。仅在有完整证据时记录确实未发生。 | 带日期的工作日志、核对记录及实际多期观察 |
| dq_resources | 物理及服务清单 | 保留设施及供应商单位、日期、范围和分配证据。对缺失交换保留未解决状态，避免赋零。公开的可持续报告只举证德国总部记录，不得将其因子、总量或地理份额用于美国服务生产。 | 实测设施用量、供应商与废物文件及分配台账 |
| dq_privacy | 前景证据 | 保护可识别记录、医疗记录和付款资料。按需导出汇总描述、日期或时间口径及可追溯的覆盖程度和质量概要。 | 有授权的汇总与访问控制 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_scope` | 匹配法人、条约、自动比例分保路径、纽约州以外地点及无变额附加条款团体万能寿险基础死亡风险。要求生效的正值份额、适用条款及已核对的合格暴露。参考产品排除附加条款、直接保险、年金、健康险及单独转分保。 | unsd-cpc3-reinsurance; hannover-massmutual-yrt; hannover-ny-cutoff-2010; hannover-amendment-2016 |
| `validate_denominator` | 检查来自唯一不重叠有效区间的正值 D，核对期初、生效变动和期末状态，以及时间口径和更正。当前余额、交易、法定年末保额、付款或滞后的行政结案不能当作等价暴露。分别核查停止纽约州新业务起保与先前已承保责任，所选群组均排除纽约州新旧业务。 | hannover-massmutual-yrt; hannover-ny-cutoff-2010; hannover-amendment-2016; massmutual-statutory-2016 |
| `validate_workload` | 将带日期的实际工作、索赔及积压案件按群组与活动边界核对，识别无正值暴露的存量续管。区分经核对的实测零和数量缺失。原保险理赔工作及资金转移不得作为再保险人清单录入。 | hannover-massmutual-yrt |
| `validate_resources` | 核查来源数量、地域和精度、资源池总量及供应商范围。拒用集团总量、通用成本替代量、重复项及无依据默认量。声明完整前，报告缺失的重要数据及未经核实的交换。 | hannover-operations-2016; ghgp-product |
| `validate_use` | 仅对具有已核实的风险、地域、时间基准、运营与供应商范围及报告期工作量功能等效性的结果进行比较。具名关联导出须验证实际参考流及清单交换链接。 | unsd-cpc3-reinsurance; ghgp-product |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 每有效比例型死亡风险分保月当量的观察期归因型运营清单 |
| downstream_use | 所指定群组及期间内再保险人死亡风险再保险服务的运营清单 |
| allowed_use | 功能限定信息、工作量构成、期间及供应商覆盖相匹配时，对所记录的服务进行建模 |
| excluded_use | 所有人寿再保险业务平均量、续期保费或资本计量、预期赔款或损失影响、全期外推、融资排放及替代分出公司的运营 |
| required_metadata | 法人、条约及修订、产品与群组键、范围和地理排除、份额与净风险保额区间及币种、暴露截止点与 D、核对截止点及版本、实际工作及存量续管、场址与供应商边界 |
| required_quality_disclosure | 来源覆盖、缺失或估计数量审查、未解决的时间和交换身份、更正、观察到的季节变化、理赔滞后及分配敏感性 |
| update_trigger | 适用保障、群组或份额变化，追溯状态更正，新报告期，过程或供应商边界变化，或交换身份得到核验 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-reinsurance | official_guidance | [联合国统计司 CPC 3.0 解释性说明，2025 年 6 月 30 日，第 387 页，子类 71410 与 71420](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=387) | 人寿再保险边界及来源对年金的重叠分类 |
| hannover-massmutual-yrt | standard | [2005 年 4 月 1 日生效的经签署自动 YRT 条约，SEC 附件 26(g)i，第 I、III 至 IV、IX 至 XII、XXIII 条、附表 A 至 C 和 E，以及附有附表 I 的 2008 年 4 月和 7 月修订](https://www.sec.gov/Archives/edgar/data/836249/000119312509090324/dex99gi.htm) | 合同角色与起保、团体寿险条件、净风险保额、月报、带日期的份额调整、存量续管及补偿处理 |
| hannover-ny-cutoff-2010 | standard | [2010 年 4 月 1 日生效的经签署 Hannover YRT 修订，SEC 附件 26(g)i2，开头条款](https://www.sec.gov/Archives/edgar/data/836249/000119312511110950/dex9926gi2.htm) | 纽约州新签业务截止及已有效纽约州风险的继续保障 |
| hannover-amendment-2016 | standard | [2016 年 12 月 31 日生效的经签署 Hannover YRT 修订，SEC 附件 26(g)i(a)，开头条款和签署页](https://www.sec.gov/Archives/edgar/data/836249/000110465920052065/tm1924931-1_ex99gia.htm) | 纽约州以外团体万能寿险条约身份及已分保业务组的特定自留变动。业务组及数值条款已隐去。 |
| massmutual-statutory-2016 | dataset | [Massachusetts Mutual Life Insurance Company 2016 年度法定报表，附表 S 第 3 部分第 1 节，第 43.1 页，Hannover HAM2 至 HAM9 于 2005 年 4 月 1 日生效的 YRT/G 条目](https://www.massmutual.com/global/media/shared/doc/financial-documents/statutory-quarterly-and-annual-statements/massachusetts-mutual-life-insurance-company/2016q4_mm_quarterly.pdf#page=142) | 对手方、生效日和团体 YRT 寿险路径均匹配的已报告正值有效分出保额。仅为年度背景，无分保月分母。 |
| hannover-operations-2016 | handbook | [Hannover Re 2016 年度报告，第 72 页，德国汉诺威总部资源消耗](https://assets.hannover-re.com/asset/533267266226/document_8hm15ql8ch6810itbulp56d43q/2016_GBKonzern_e.pdf?content-disposition=inline#page=76) | 用电、供热、用水、纸张和废物的资源记录类型举例。德国总部数据不提供美国群组用量。 |
| ghgp-product | standard | [GHG Protocol 产品生命周期核算与报告标准，第 7 至 9 章](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 边界、数据采集、归属及分配原则 |
