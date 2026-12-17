---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.physiotherapeutic-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 理疗服务

## 1. 范围与适用性

本PCR覆盖合格非医生从业者提供的完整理疗和作业治疗服务；原文同时列出ergotherapy与occupational therapy。作业治疗包括真实治疗任务及活动功能，不缩成运动、按摩或某种康复机器。临床服务不依机构品牌或型号定义。记录从业者学科资质及真实功能；转诊不把非医生治疗者服务变成医生问诊。[un-cpc-2025]

固定真实功能目标、身体或活动表现需求、健康功能情境、任务范围、服务对象特点及支持需求、质量交付及评价终点。适用领域可为运动、活动耐受、自我照护或其他日常家庭工作活动、任务适应及辅助产品使用，须属于合格理疗或作业治疗功能。本类是健康功能服务，不要求每例都用运动或设备。WHO康复范围比此CPC类别更广，不把其中其他专业和干预全搬入。[who-rehabilitation]

区分医生评估治疗（93121/93122或相应住院服务）、护理（93192）及独立另列治疗如言语治疗（93199）。独立供应合格理疗作业治疗组件保留自身功能；整合医院住院不是另一个完整理疗产出，须替代已覆盖组件资源。社会康复住宿及社会援助为主的职业康复（933/93411/93412）另属类别，教育为主的职业服务归教育。工作相关功能作业治疗不自动是就业安置或社会援助。纯体育教学（92912）、非治疗健身身心保健或按摩（97230）不是本服务；理疗作业治疗内部真实治疗教育或自我管理任务不因采用教学而排除。混合边界按真实主要功能和从业者角色审查。[un-cpc-2025]

选择service_mode为single_session或bounded_course，为一个明确服务对象定义完成任务功能范围。疗程包含评估、干预阶段、实际监督接触及纳入的独立练习、评价、所有就诊及真实终点。未完疗程不是完整已完疗程，已完成有界阶段可另以明确功能接口建模。保留真实时长、协助、任务质量、基线终点评价及失败；完成是交付，不保证改善。分钟、重复动作、练习、预约和参与出席不自动成为参考产出。

| delivery_route | 真实适用及范围 |
| --- | --- |
| clinic_individual | 实际功能任务、治疗者与用户时长、设备及共享支持 |
| group | 各用户目标任务质量及完成记录；临床组事件、出席和已完成病例分开；共享负荷不对每人复制全份 |
| home_community | 真实家庭学校工作或社区任务及环境适应；治疗者用户往返各路段、共享目的及在家资源 |
| remote_hybrid | 真实电话视频或混合任务适宜性、用户支持、技术质量、掉线重试及备选路径；不默认与线下临床等效 |
| assistive_product | 真实适配训练及产品供给或借用；新供应、已有器具和机构复用资产分账 |

家访、电话视频和团体是有记录路径例子，不是强制要求，也不证明某用户任务适用。数字实践依真实健康功能问题、用户偏好支持及已交付质量，保留路径特定专业记录。仅比较匹配目标需求、功能范围、质量及疗程边界；组合须明确病例构成，不给出无条件平均理疗服务。[nhs-physiotherapy; worldphysio-digital]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.physiotherapeutic-services |
| classification_refs | CPC 3.0 93193; exact |
| covered_products | 第1节合格非医生从业者理疗及作业治疗完整功能，含真实场所及交付路径 |
| excluded_products | 医生独立医疗、护理、其他另列治疗、社会职业援助或纯健身教育本身、单独设备销售及重复整合住院负荷 |
| representative_product | 一个固定功能需求任务质量、时长及单次或有界疗程的完成用户病例 |
| production_route | 评估及共同明确目标 → 真实理疗作业治疗任务及所需支持 → 记录交付评价终点；按实际采用个人团体家访远程或辅助具路径 |
| market_state | 已交付明确健康功能服务，非任一动作分钟或出席计数 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 对明确功能及能力需求交付合格非医生理疗或作业治疗任务 |
| How much | 一个完成用户病例，固定功能任务范围及单次或有界疗程 |
| How well | 声明真实专业范围、质量交付、用户协助及功能评价；不假定不同需求或路径成功程度等价 |
| How long or cycle | 实际起止、接触及纳入练习时长、全部阶段就诊与评价终点；独立练习未观察部分明确缺口 |
| reference_flow_link | `therapy_case` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的明确理疗服务病例 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 专业角色及资质; 功能目标健康或能力需求; 用户及支持层; 具体任务范围; 实际质量交付及评价; service_mode及真实时长全部阶段就诊; 个人团体及用户事件关联; 诊所家庭社区远程混合路线及适宜性; 用户端支持设备与技术质量; 出行及共享目的; 辅助具所有权; 地点时期; 供应R及阶段; 寿命分配及缺口 |

全部限定信息进入元数据。计数属性单位组只支持量纲，不是服务流；参考产品UUID兼容直读前保持未解决。分钟、团体出席、流量、供器具或单次服务不通用换成临床等效完整疗程。[ghg-product-2011]

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| case_count | reference product | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | cp_case核对同功能需求任务质量模式的完成病例N >0，原始产出N归一1，不再除字面值1。 |
| native_separation | therapy_case | 原生范围量 | declared native unit | 治疗者分钟、用户实际接触分钟、团体事件时长、临床完成病例、访问和任务量分开，不把出席或动作当完成病例。 |
| native_units | all inventory rows | 实际量纲 | declared row unit | 计数体积及制剂转换须匹配单件质量、正密度浓度及基准；AC与DC充放电测量分开，kWh至MJ仅乘3.6一次。运输车辆公里非乘客公里；数字时钟、字节及留存月约定须匹配真实R，不以治疗时间推CPU或流量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已明确从业者和用户功能需求任务的理疗或作业治疗病例开始；患者和已有环境不是每次新制造投入 |
| starting_condition_role | foreground_start |
| product_classification_scope | 93193完整理疗作业治疗功能，按实际专业及任务定义，不吸收WHO全部康复或整次住院 |
| recursive_input_rule | 分包同功能组件按真实范围及供应参考只计一次并替代覆盖资源；不递归增加另一个完整疗程或住院 |
| upstream_dataset_requirement | 真实器材材料及辅助具、场所设备寿命、公用工程清洁、实际出行数字及废物处理供给 |
| disclosure | 用户目标需求任务、所有阶段时长及支持、团体个体关联、路线边界、器具所有权、共享分配和实际供应阶段及缺口 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| boundary_function | 纳入本功能真实评估、任务或活动训练、手法或设备及环境适应、辅助具适配训练、评价和所需准备记录支持；按专业范围选择，不把医生、护理或社会援助整体算作理疗。 | un-cpc-2025; who-rehabilitation |
| boundary_stages | 单次或有界疗程涵盖已声明全部阶段、实际接触及纳入家庭独立练习资源，失败、取消已耗用、待机及备用路径有明确责任或残余，不能丢弃而保持虚假完成率。 | ghg-product-2011 |
| boundary_modes | 实际个人团体、家庭社区及电话视频路径保留场所用户质量和适宜性。数字路径可有线下后续或掉线重做，不自动免除全部旅行场所或设备；同功能比较须用真实路径及匹配范围。 | nhs-physiotherapy; worldphysio-digital |
| boundary_resources | 纳入真实材料、相关设备及场所寿命、准备清洁消毒及重复使用。提供给用户的新器具与已有或借用训练器具互斥记账，不每次虚购新器具，也不默认已有设备零负荷；消毒按真实相容说明收集。 | ghg-product-2011; cdc-reprocessing |
| boundary_routes | 完整外购运输或数字供应模块与同范围自营或展开资源互斥；记录所有实际去返、共享目的和数字端网络处理存储阶段。废物按具体材料污染及真实接收处理，转移不等于现场基本流。 | ghg-product-2011; who-healthcare-waste-2024 |

## 6. 过程清单结构

这些精简原子例子为条件候选，不是通用临床套装或机器定义类别。具体材料设备运输数字服务须有真实功能组成配置及直读身份证据。每种其他实际工具清洁剂耗材辅助具燃料制冷剂实际污染物数字阶段及废物均须另列。有证据物理缺失才不适用，适用未测资源保持缺失非零。完整外购路段服务替代已覆盖原生资源，自营或展开替代须有自身具体卡和记录。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| therapy | 明确理疗或作业治疗病例 | required | 按真实任务和逐行条件，不默认全部路线同时存在 | foreground_production | per reference flow |
| assets | 真实共享及终端资产 | conditional | 按真实任务和逐行条件，不默认全部路线同时存在 | foreground_production | per reference flow |
| routes | 真实出行及数字交付 | conditional | 按真实任务和逐行条件，不默认全部路线同时存在 | foreground_production | per reference flow |
| waste | 真实具体废物交接 | conditional | 按真实任务和逐行条件，不默认全部路线同时存在 | foreground_production | per reference flow |

### 过程：明确理疗或作业治疗病例（`therapy`）

#### 输入

##### 产品流

###### 电力，交流电（`electricity`）

仅实际诊所、家访或数字终端交流供电；按场所计量设备照明清洁充电及归属待机。电池直流能量不默认等于插座交流量，供应模块已含电量不重复。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：能量 / kWh
- 数量规则：由匹配病例原始记录产生本卡原生组总量，只分配尚未归属共享池；按实际供应q/R缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utility`

###### 治疗场所清洁用自来水（`water`）

仅实际归属卫生清洁用水；保留场所活动和废水去向，不设每次预约通用量。

- 选定流：治疗场所清洁用自来水
- 流属性/单位：体积 / 立方米
- 数量规则：由匹配病例原始记录产生本卡原生组总量，只分配尚未归属共享池；按实际供应q/R缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 乙醇表面消毒液（`ethanol`）

仅实际设备表面兼容制剂及浓度；分开溶液、乙醇成分和擦拭物耗用，不规定默认浓度或临床协议。

- 选定流：乙醇表面消毒液
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生组总量，只分配尚未归属共享池；按实际供应q/R缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 印刷纸质治疗任务单（`task_paper`）

仅实际任务适应或自我管理资料，记录纸质量、印刷覆盖及复用或发放份数。印刷动作练习不自动构成完成治疗病例。

- 选定流：印刷纸质治疗任务单
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生组总量，只分配尚未归属共享池；按实际供应q/R缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 聚己内酯热塑性矫形片材（`splint_sheet`）

仅实际作业治疗或理疗任务使用该材料制作适配辅助具时纳入；记录牌号、发出安装切余质量及加工能量，不作为通用治疗材料。

- 选定流：聚己内酯热塑性矫形片材
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生组总量，只分配尚未归属共享池；按实际供应q/R缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 铝制助行架（`walking_frame`）

仅在明确适配训练病例实际供应转移产品时纳入，记录真实设计及供应阶段。借用训练库存或用户已有器具不成为另一个新架；其相关有证据使用份额单独建模。

- 选定流：铝制助行架
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由匹配病例原始记录产生本卡原生组总量，只分配尚未归属共享池；按实际供应q/R缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 不锈钢辅助进食勺（`adaptive_spoon`）

仅适用为明确日常活动目标实际提供的辅助具；记录配置适配、供给量及所有权。复用示范工具采用真实资产使用分配，不重复采购。

- 选定流：不锈钢辅助进食勺
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由匹配病例原始记录产生本卡原生组总量，只分配尚未归属共享池；按实际供应q/R缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 聚丙烯清洁擦拭片（`wipe`）

仅实际一次性擦拭片；耗用材料与消毒液和真实废物分别称量。复用布须有自身寿命及洗涤范围。

- 选定流：聚丙烯清洁擦拭片
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生组总量，只分配尚未归属共享池；按实际供应q/R缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

#### 输出

##### 产品流

###### 已完成的明确理疗服务病例（`therapy_case`）

一个针对明确服务对象功能需求任务质量、单次或有界疗程范围的合格从业者理疗或作业治疗完成病例；单纯团体出席不构成本产出。

- 选定流：已完成的明确理疗服务病例
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_case`

### 过程：真实共享及终端资产（`assets`）

#### 输入

##### 产品流

###### 治疗床（`plinth`）

仅实际使用配置；保留全寿命制造维修报废分配、使用闲置责任及独立真实清洁，不设默认寿命。

- 选定流：治疗床
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由匹配病例原始记录产生本卡原生组总量，只分配尚未归属共享池；按实际供应q/R缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`

###### 康复运动测功车（`ergometer`）

仅实际功能任务采用该设备时纳入；保留配置、实测运行时间负荷及寿命驱动，不以此定义全部理疗作业治疗类别。

- 选定流：康复运动测功车
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由匹配病例原始记录产生本卡原生组总量，只分配尚未归属共享池；按实际供应q/R缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`

###### 可复用聚氨酯治疗垫（`mat`）

仅实际治疗垫材料设计；区分寿命制造等价量、在用存量及真实物理报废，保留兼容清洁路线。

- 选定流：可复用聚氨酯治疗垫
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生组总量，只分配尚未归属共享池；按实际供应q/R缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`

###### 治疗服务场所（`premises`）

仅实际归属场所使用，按有证据占用面积时间及全寿命闭账；家访远程不自动取得整个诊所负荷，也不把家庭空间视作免费。

- 选定流：治疗服务场所
- 流属性/单位：面积 / 平方米
- 数量规则：由匹配病例原始记录产生本卡原生组总量，只分配尚未归属共享池；按实际供应q/R缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`

###### 平板电脑（`tablet`）

仅纳入范围内真实治疗者或服务对象终端；分别保留所有者配置、真实使用及寿命分配。已有设备不是零负荷，也不是每次通话新购。

- 选定流：平板电脑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由匹配病例原始记录产生本卡原生组总量，只分配尚未归属共享池；按实际供应q/R缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`

### 过程：真实出行及数字交付（`routes`）

#### 输入

##### 产品流

###### 乘用车运输服务（`car_transport`）

仅实际完整外购运输路段，例如家访出行，须匹配供应原生参考、载客及阶段。同段自营燃料车辆排放为互斥替代方案，须自身具体记录交换，不能加在本服务上。

- 选定流：乘用车运输服务
- 流属性/单位：车辆距离 / vehicle-km
- 数量规则：由匹配病例原始记录产生本卡原生组总量，只分配尚未归属共享池；按实际供应q/R缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_travel`

###### IP数据传输服务（`network`）

仅纳入范围内真实流量，声明字节约定、双向重传记账及网络阶段。参与者分钟或标称码率不是实测GB，托管已含网络不重复。

- 选定流：IP数据传输服务
- 流属性/单位：数据量 / GB
- 数量规则：由匹配病例原始记录产生本卡原生组总量，只分配尚未归属共享池；按实际供应q/R缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`

###### 视频会议媒体处理服务（`video_processing`）

仅实际托管会议处理，注明并发容量质量及供应壁钟参考。CPU核时间为另一原生量，不由治疗时长推断；缺少匹配支持时保持缺口。

- 选定流：视频会议媒体处理服务
- 流属性/单位：托管会议时间 / h
- 数量规则：由匹配病例原始记录产生本卡原生组总量，只分配尚未归属共享池；按实际供应q/R缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`

###### 云数据存储服务（`storage`）

仅实际纳入服务责任的留存记录，保留存储字节时间轨迹、供应字节月份定义及留存终点；不设通用三十日月，也不自动永久或零存储。

- 选定流：云数据存储服务
- 流属性/单位：数据量时间 / GB-month
- 数量规则：由匹配病例原始记录产生本卡原生组总量，只分配尚未归属共享池；按实际供应q/R缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`

### 过程：真实具体废物交接（`waste`）

#### 输出

##### 废物流

###### 废纸质治疗任务单（`waste_paper`）

仅真实废纸，声明隐私污染及回收处置接收方；用户保留已发资料不是即时诊所废物。

- 选定流：废纸质治疗任务单
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生组总量，只分配尚未归属共享池；按实际供应q/R缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 废聚丙烯清洁擦拭片（`used_wipe`）

记录真实污染擦拭片质量，必要时分清残液及干聚合物组成，追踪真实接收方，不采用假定医废强度。

- 选定流：废聚丙烯清洁擦拭片
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生组总量，只分配尚未归属共享池；按实际供应q/R缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 聚己内酯矫形片材边角料（`splint_offcut`）

仅指定辅助具制作真实废弃边角料；区分可复用退库、安装产品及真实回收处置。

- 选定流：聚己内酯矫形片材边角料
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生组总量，只分配尚未归属共享池；按实际供应q/R缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 待处理治疗场所清洁废水（`wastewater`）

仅真实归属排水，保留清洁化学品组成及去向；转去处理不等于环境基本流释放，分流液体不重复计入。

- 选定流：待处理治疗场所清洁废水
- 流属性/单位：体积 / 立方米
- 数量规则：由匹配病例原始记录产生本卡原生组总量，只分配尚未归属共享池；按实际供应q/R缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| allocation_group | 直接用品和接触先按用户事件直归；共享房间设备、治疗者支持、团体事件及备用负荷仅对未归属池按有证据真实驱动分配。保留所有参与者及其他功能层，出席不等于完成病例；不得把整组负荷复制给每人。等分仅在有真实等负荷依据时可用，不自动按人数。 | ghg-product-2011 |
| allocation_route | 家访和用户出行保留真实逐段路线、去返及共同目的和未完成访视责任，所有受益用途加残余守恒，不给每病例再加完整巡回。数字共享会议、网络处理及留存同样分阶段去重，不能以临床参与人数无证倍乘宿主处理时长。 | ghg-product-2011 |
| allocation_lifetime | 制造等价量与采购、期初在用和当前物理报废不同；所有用户时期、闲置预留提前报废及未来寿命不确定性入持续台账，保留修订和剩余份额并闭账至一。原生已按次分配生命周期服务和展开资产表示互斥。 | ghg-product-2011 |
| allocation_scope | 临床组件、借用器具、提供给用户的新产品、完整供应模块及展开阶段均按真实覆盖替代，避免同一制造、能源、网络、运输或处理重叠；废物回收无自动抵扣。 | ghg-product-2011; who-healthcare-waste-2024 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | therapy | therapy_case | 用户功能病例及事件台账 | 匿名用户；学科资质；健康功能需求目标及任务范围；单次疗程模式；基线终点质量交付；全部阶段时长及独立练习观察；团体事件参与及个体完成关联；路线适宜性支持；失败取消备用；完整N | 核对实际完成专业交付而非预约动作出席，分别保留团体事件和各用户目标完成、未完疗程及其他功能层。 | Item(s); min; h; native task units | 每病例阶段、团体事件、路段或数字时段 | 完整匹配病例组及声明支持留存期 | 真实提供者用户场所及供应覆盖 | 每参考流 | 原始专业、计量、路线数字日志、完整分母、范围与守恒证据 |
| cp_utility | therapy | electricity | 逐场所设备表计台账 | 原始AC kWh；场所地域电压组合；设备和清洁充电；DC测量或实测充电关系；负荷待机；同组及全用户驱动；供应R功能质量阶段版本 | 按真实插座供应边界计量，家访或用户端与诊所分开；已直归或供应已含电量不重复共享分配。 | kWh | 每病例阶段、团体事件、路段或数字时段 | 完整匹配病例组及声明支持留存期 | 真实提供者用户场所及供应覆盖 | 每参考流 | 原始专业、计量、路线数字日志、完整分母、范围与守恒证据 |
| cp_material | therapy | water; ethanol; task_paper; splint_sheet; walking_frame; adaptive_spoon; wipe | 逐物料及辅助具台账 | 单一产品组成浓度；质量体积计数单件质量密度；外部收货期初期末未用库存、外退外转或发出内退；拟合安装、供给借用所有权；包装及损耗；供应R单位功能质量阶段版本 | 采购非耗用，内退已入期末不再扣；新提供产品与已在用借用分开，清洁制剂与成分擦拭片分开。 | kg; m3; Item(s) | 每病例阶段、团体事件、路段或数字时段 | 完整匹配病例组及声明支持留存期 | 真实提供者用户场所及供应覆盖 | 每参考流 | 原始专业、计量、路线数字日志、完整分母、范围与守恒证据 |
| cp_travel | routes | car_transport | 实际出行路段台账 | 路段起止距离；车辆服务及载客容量；去返空返绕行；每次访问用户目的；共用非治疗用途和失败取消；已直归及共享路段；完整外购或自营阶段选择；真实供应R单位功能质量覆盖 | 核对真实路线全体受益用途，空返及失败保留；整段外购和自营资源互斥，车辆公里与乘客公里不无证互换。 | vehicle-km; actual occupancy/native alternatives separately | 每病例阶段、团体事件、路段或数字时段 | 完整匹配病例组及声明支持留存期 | 真实提供者用户场所及供应覆盖 | 每参考流 | 原始专业、计量、路线数字日志、完整分母、范围与守恒证据 |
| cp_digital | routes | network; video_processing; storage | 数字阶段原生用量台账 | 每用户会议事件时间与并发质量；成功失败重试和线下备用；供应处理时钟壁钟或CPU核；规范流量边界的字节双向重传及GB/GiB约定；存储字节时间轨迹、月定义、留存及删除；终端网络处理存储覆盖；真实R单位容量阶段版本 | 实际原生日志优先，不以治疗分钟推CPU或码率流量；同包多终端观测不相加，已含阶段删除重叠；未知供应参考或留存保持缺口。 | GB; hosted meeting h; GB-month; actual other clocks separate | 每病例阶段、团体事件、路段或数字时段 | 完整匹配病例组及声明支持留存期 | 真实提供者用户场所及供应覆盖 | 每参考流 | 原始专业、计量、路线数字日志、完整分母、范围与守恒证据 |
| cp_waste | waste | waste_paper; used_wipe; splint_offcut; wastewater | 逐具体废物及接收台账 | 实际组成污染；原始质量体积及皮重；退回复用与弃置；纸张用户留存；擦拭片残液和干聚合物；片材安装与边角；接收运输处理；供应处理R单位阶段 | 逐分流称量计量及核对票据，未用库存不作废物，转处理不作现场排放；资产实际报废与寿命份额阶段覆盖另核对。 | kg; m3 | 每病例阶段、团体事件、路段或数字时段 | 完整匹配病例组及声明支持留存期 | 真实提供者用户场所及供应覆盖 | 每参考流 | 原始专业、计量、路线数字日志、完整分母、范围与守恒证据 |
| cp_supplier | therapy | 本过程有供应商数据的交换 therapy | 实际供应参考及范围伴随记录 | 真实有限正R；单位属性；参考流及原生功能范围；质量状态；技术配置；地域时期版本；覆盖寿命阶段；完整或分阶段选择；native_service或expanded_lifetime选择；已归属原生q_native；V_R及显式替代范围 | 作为每个供应清单导入的伴随记录，与具体采集协议相连；核对单位功能质量阶段，记录精确q_native / R缩放及移除重叠范围，未知R或不匹配不得导入。仅采集 therapy 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | actual native supplier unit | 每次实际供应版本或范围绑定 | 实际供应清单覆盖期及生命周期阶段 | 对应供应方及所选服务范围 | 每参考流 | 原始供应参考、阶段覆盖、质量及配置证据、缩放和替代记录 |
| cp_supplier_assets | assets | 本过程有供应商数据的交换 assets | 实际供应参考及范围伴随记录 | 真实有限正R；单位属性；参考流及原生功能范围；质量状态；技术配置；地域时期版本；覆盖寿命阶段；完整或分阶段选择；native_service或expanded_lifetime选择；已归属原生q_native；V_R及显式替代范围 | 作为每个供应清单导入的伴随记录，与具体采集协议相连；核对单位功能质量阶段，记录精确q_native / R缩放及移除重叠范围，未知R或不匹配不得导入。仅采集 assets 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | actual native supplier unit | 每次实际供应版本或范围绑定 | 实际供应清单覆盖期及生命周期阶段 | 对应供应方及所选服务范围 | 每参考流 | 原始供应参考、阶段覆盖、质量及配置证据、缩放和替代记录 |
| cp_supplier_routes | routes | 本过程有供应商数据的交换 routes | 实际供应参考及范围伴随记录 | 真实有限正R；单位属性；参考流及原生功能范围；质量状态；技术配置；地域时期版本；覆盖寿命阶段；完整或分阶段选择；native_service或expanded_lifetime选择；已归属原生q_native；V_R及显式替代范围 | 作为每个供应清单导入的伴随记录，与具体采集协议相连；核对单位功能质量阶段，记录精确q_native / R缩放及移除重叠范围，未知R或不匹配不得导入。仅采集 routes 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | actual native supplier unit | 每次实际供应版本或范围绑定 | 实际供应清单覆盖期及生命周期阶段 | 对应供应方及所选服务范围 | 每参考流 | 原始供应参考、阶段覆盖、质量及配置证据、缩放和替代记录 |
| cp_supplier_waste | waste | 本过程有供应商数据的交换 waste | 实际供应参考及范围伴随记录 | 真实有限正R；单位属性；参考流及原生功能范围；质量状态；技术配置；地域时期版本；覆盖寿命阶段；完整或分阶段选择；native_service或expanded_lifetime选择；已归属原生q_native；V_R及显式替代范围 | 作为每个供应清单导入的伴随记录，与具体采集协议相连；核对单位功能质量阶段，记录精确q_native / R缩放及移除重叠范围，未知R或不匹配不得导入。仅采集 waste 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | actual native supplier unit | 每次实际供应版本或范围绑定 | 实际供应清单覆盖期及生命周期阶段 | 对应供应方及所选服务范围 | 每参考流 | 原始供应参考、阶段覆盖、质量及配置证据、缩放和替代记录 |
| cp_asset_therapy | therapy | 资产使用与共享寿命分配依据 therapy | 持续全寿命资产台账 | 实际资产量Q_asset与供应商R分开；资产配置；制造维修报废阶段；全寿命驱动L；全部N单位及全部其他受益者驱动；闲置预留和提前报废责任；已入账份额；明确剩余份额；原分母、注明日期修订及关联调整；供应商真实R、单位属性、功能质量配置、覆盖阶段与互斥表示 | 按supplier_native核对并缩放真实供应参考，不默认1；按asset_native或真实原生服务表示互斥使用；核对跨用户时期分配、历史修订、剩余责任和寿命闭账，不重复已含阶段或第二次除寿命。仅采集 therapy 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); kg; m2 | 每服务单位、批次、交接或表计时段 | 完整匹配服务组及归属支持期 | 实际机构、设备及所覆盖分包范围 | 每参考流 | 原始记录、实测校准、边界与全量分母、收支守恒及审计证据 |
| cp_asset | assets | plinth; ergometer; mat; premises; tablet | 持续全寿命资产台账 | 实际资产量Q_asset与供应商R分开；资产配置；制造维修报废阶段；全寿命驱动L；全部N单位及全部其他受益者驱动；闲置预留和提前报废责任；已入账份额；明确剩余份额；原分母、注明日期修订及关联调整；供应商真实R、单位属性、功能质量配置、覆盖阶段与互斥表示 | 按supplier_native核对并缩放真实供应参考，不默认1；按asset_native或真实原生服务表示互斥使用；核对跨用户时期分配、历史修订、剩余责任和寿命闭账，不重复已含阶段或第二次除寿命。仅采集 assets 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); kg; m2 | 每服务单位、批次、交接或表计时段 | 完整匹配服务组及归属支持期 | 实际机构、设备及所覆盖分包范围 | 每参考流 | 原始记录、实测校准、边界与全量分母、收支守恒及审计证据 |
| cp_asset_routes | routes | 资产使用与共享寿命分配依据 routes | 持续全寿命资产台账 | 实际资产量Q_asset与供应商R分开；资产配置；制造维修报废阶段；全寿命驱动L；全部N单位及全部其他受益者驱动；闲置预留和提前报废责任；已入账份额；明确剩余份额；原分母、注明日期修订及关联调整；供应商真实R、单位属性、功能质量配置、覆盖阶段与互斥表示 | 按supplier_native核对并缩放真实供应参考，不默认1；按asset_native或真实原生服务表示互斥使用；核对跨用户时期分配、历史修订、剩余责任和寿命闭账，不重复已含阶段或第二次除寿命。仅采集 routes 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); kg; m2 | 每服务单位、批次、交接或表计时段 | 完整匹配服务组及归属支持期 | 实际机构、设备及所覆盖分包范围 | 每参考流 | 原始记录、实测校准、边界与全量分母、收支守恒及审计证据 |
| cp_asset_waste | waste | 资产使用与共享寿命分配依据 waste | 持续全寿命资产台账 | 实际资产量Q_asset与供应商R分开；资产配置；制造维修报废阶段；全寿命驱动L；全部N单位及全部其他受益者驱动；闲置预留和提前报废责任；已入账份额；明确剩余份额；原分母、注明日期修订及关联调整；供应商真实R、单位属性、功能质量配置、覆盖阶段与互斥表示 | 按supplier_native核对并缩放真实供应参考，不默认1；按asset_native或真实原生服务表示互斥使用；核对跨用户时期分配、历史修订、剩余责任和寿命闭账，不重复已含阶段或第二次除寿命。仅采集 waste 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); kg; m2 | 每服务单位、批次、交接或表计时段 | 完整匹配服务组及归属支持期 | 实际机构、设备及所覆盖分包范围 | 每参考流 | 原始记录、实测校准、边界与全量分母、收支守恒及审计证据 |

### 计算规则

以下为作者操作方法，不是临床剂量时长或文献强度默认值。为全部N个匹配个体功能完成病例产生原生原始总量；native_pool只归属未分配共享池，直接或已归属量不带重叠池。supplier_native按真实正R和匹配阶段缩放已归属A；仅service_normalization将原生A和各原始供应向量除N一次。原本每病例数据还原匹配原始组量，或独立N=1，不能同时。保留链接供给或展开覆盖清单，不能重复。

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_normalization | all inventory rows | 对每个非参考行，归一交换量 = A / N，A有限非负，N为同一固定模式、功能及原生范围层的正的实际完成单位数。原始服务产出N Item(s)，归一产出1 Item(s)，不再除字面值1；本规则是唯一除N步骤。 | cp_case; A; N | 每参考流交换量 | ghg-product-2011 |
| native_pool | all inventory rows except therapy_case | 存在共享池分配时，A = 原始直接组群总量 + 共享池P × 本组驱动D / 全用户驱动T。D加总N单位匹配工作量，T覆盖同地点时期所有用户及归属闲置、质控、失败和取消工作；先从P扣除直归量，要求各项有限非负、T >0、0 <= D <= T。无重叠池时P=0且A=直接总量，不计算D/T。分配加残余守恒各池，本处不归一。 | cp_case; each native protocol; P; D; T | 已归属原始组群总量A | ghg-product-2011 |
| supplier_native | all inventory rows | 引入供应商清单向量V_R时，记录其真实有限正参考量R、单位及属性、参考流及功能、原生范围、质量状态、技术配置、地域时期版本及覆盖寿命阶段。与有限非负的原始组原生需求q_native匹配；q_native为native_pool已归属原始原生量A，经有记录的兼容单位换算后，原始组清单 = (q_native / R) × V_R。不得默认R=1，不用收费或异功能替代。这是上游向量缩放，不是除服务数N；仅service_normalization把所得原始组清单除以N。所声明范围采用完整生命周期供应清单，或覆盖互斥且合并范围有记录的分阶段清单，移除重复显式阶段和流。同一范围选择native_service原生服务表示（真实服务流、数量及已分配寿命覆盖），或asset_native的expanded_lifetime物理资产表示，两者互斥：每次使用服务数据不再除寿命，服务参考量不得用于物理资产卡。原生服务替换须有自身精确服务交换并移除覆盖资产或资源。R、单位功能质量或阶段覆盖未知时，供应输入保持未解决。 | cp_supplier; cp_supplier_assets; cp_supplier_routes; cp_supplier_waste; applicable native protocols; q_native; R; V_R | 原始组供应商清单向量 |  |
| stock_formulation | water; ethanol; task_paper; splint_sheet; walking_frame; adaptive_spoon; wipe | 逐具体产品原始组耗用 = 归属期初库存 + 外部实际收货 - 期末可用库存 - 对外可用退货或外转；内部退回已在期末库存体现，不再次扣减。也可采用核对发出减退回同一库存的可用量，两种方法不相加。耗用须核对至给药或分析使用、拆封未用损耗、废物和其他有证据去向。体积乘匹配正密度得质量；成分或溶质质量为制剂质量乘有证据质量分数，或体积乘兼容质量体积浓度，分数在0–1内。完整制剂包装与显式输液袋或包装行不重复。 | cp_material; stock/issue/destination records | 原始组产品耗用及独立成分量 |  |
| asset_native | plinth; ergometer; mat; premises; tablet | 仅在expanded_lifetime表示下，原始组物理资产量q_asset = 实际资产量Q_asset × 全N单位匹配寿命利用驱动之和 / 有证据全寿命驱动L。Q_asset为真实资产量，与供应商参考量R不同。各数量有限非负，L >0，配置及驱动单位匹配，跨受益者份额 <=1。建筑采用占用面积时间，器械用有证据运行或循环驱动，记录闲置或预留责任及未来利用不确定性。q_asset先作为无重叠资产共享池的直接原生量进入native_pool；归属后，supplier_native按所得A / R缩放匹配的物理资产供应向量，不直接乘资产量，除非R=1已有记录。选择完整生命周期或互不重叠阶段覆盖，不与同范围已按寿命分配的原生服务叠加。本规则仅产出尚未归一的物理q_asset，不是已缩放供应向量；归属、供应向量缩放后，仅service_normalization对各自原始量除N一次。 | cp_asset_therapy; cp_asset; cp_asset_routes; cp_asset_waste; cp_supplier; cp_supplier_assets; cp_supplier_routes; cp_supplier_waste; Q_asset; all cohort drivers; L; R; V_R | 原始组物理资产量及匹配缩放清单 |  |
| lifetime_close | plinth; ergometer; mat; premises; tablet | 逐资产及清单范围台账，每次修订核对全部已入账受益者份额之和 + 明确剩余份额 =1。纳入所有用户时期、闲置或预留容量责任、提前报废或未实现使用责任；未被完成服务取得的份额不可删除。保留原分母、假设、注明日期修订、此前已入账份额及关联调整，不默改历史或重置资产。实际寿命闭账时，仅在按一致有记录方法将剩余归属真实责任受益者或残余账户、无重叠且闭合总数为1后，剩余份额才为零；此前保留剩余份额，不宣称寿命分配完整。寿命估计修订须核对既有入账和未来或剩余责任，不隐性重缩历史。 | cp_asset_therapy; cp_asset; cp_asset_routes; cp_asset_waste; original/revised lifetime ledgers; all beneficiaries; residual accounts | 可审计寿命闭账或明确剩余份额 |  |
| group_native | all inventory rows | 每次团体事件先保留真实总负荷及全部用户功能层。直归材料接触归用户，共享池仅按有证据负荷时间、区域占用或实际支持等驱动分份，全部份额加残余守恒；再汇总本层全部已完成用户病例的原始量。不把整次团体重复给每人，不因出席而自动计完成，不将不同目标质量层并入N；未完成、失败待机备用有明确责任。 | cp_case; applicable native protocols; group/all-user drivers | 原始组已归属量或明确残余 | ghg-product-2011 |
| travel_native | car_transport | 按真实逐段距离及所有访问或其他目的台账，原始组运输量 = 本组直归路段车辆公里 + 未分配共享巡回车辆公里 × 有证据本组驱动 / 全受益用途驱动，分母为正，份额及残余守恒。去返空返绕行失败只计一次；已直归路段不再分配。完整外购服务按匹配车辆公里R缩放；若自营，替代为实际逐燃料耗用、车辆寿命和物种排放等具体卡及方法，不叠加同段外购模块。乘用车仅为条件例子，每种其他真实模式需自身精确交换及参考，不以车服务代理公交铁路骑行或步行。乘客公里仅用真实载客及同路段功能证据桥接，不能默认一人一车或用治疗病例数当乘距。 | cp_travel; actual leg/purpose/occupancy records; cp_supplier; cp_supplier_assets; cp_supplier_routes; cp_supplier_waste | 原始组匹配原生运输量 |  |
| digital_native | network; video_processing; storage | 网络量按一个规范边界实际字节日志及声明GB约定生成；双向重传依供应范围记录，同包在多端重复观测不相加。托管处理量按匹配事件真实壁钟、并发容量质量与覆盖阶段，不能由治疗分钟或人数推CPU核小时；供应参考若为核时间或参与者分钟，须另用匹配服务及真实该量，不无证换算。存储量为实际留存字节时间积分，按供应字节及月定义换单位，保留期限删除和未来未观察责任，不默认三十日月或零留存。每段按实际正R缩放，完整托管已含网络、处理、存储或端设备阶段须去重；只对未归属共享量分配，最后仅归一一次。 | cp_digital; actual usage/clock/byte-time records; cp_supplier; cp_supplier_assets; cp_supplier_routes; cp_supplier_waste | 原始组分阶段数字原生量及匹配向量 |  |
| conversion_native | water; ethanol; task_paper; splint_sheet; walking_frame; adaptive_spoon; wipe | 体积乘匹配正密度得原始质量；计数乘相同配置有证据单件质量；制剂成分质量为实际制剂质量乘有证据质量分数或体积乘匹配质量体积浓度，单位一致分数0–1。供给器具按真实转移数量与匹配供应R，不以临床次数当新供给；借用已有器具用其实际寿命或使用范围表示而非重复全件。 | cp_material; measurement/composition/ownership; cp_supplier; cp_supplier_assets; cp_supplier_routes; cp_supplier_waste | 原始组兼容原生物料量 |  |
| waste_native | waste_paper; used_wipe; splint_offcut; wastewater | 用实际扣皮重原始质量体积核对发出、可用退回、用户留存、安装边角及真实废物接收。干材料、残液和污染组成不混同；分流废液不再计混合废水，处理模块已含排放不再现场重复；回收无自动避免生产抵扣。 | cp_waste; cp_material; recipient/treatment evidence | 原始组具体废物量 | who-healthcare-waste-2024 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_function | therapy_case | 实际专业资质、用户功能需求目标任务时长质量和终点完整可查，个体团体事件与病例分母关联；独立练习未观察及未完疗程披露，不以临床计数假成功。 | cp_case; un-cpc-2025 |
| quality_route | all inventory rows | 场所团体家访远程各保留真实记录和适宜性支持，整段路或会议不对每人复制；实际供应单位容量时钟字节留存和阶段匹配，未知保持缺口。 | cp_travel; cp_digital; worldphysio-digital |
| quality_life | all inventory rows | 保留原生量、分配、q/R及唯一归一链，设备复用品清洁、寿命修订剩余及物理报废另账；实际场所地域时期及数据覆盖可查，无默认强度或免费已有设备。 | cp_supplier; cp_supplier_assets; cp_supplier_routes; cp_supplier_waste; cp_asset_therapy; cp_asset; cp_asset_routes; cp_asset_waste; actual records |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| validate_scope | 核实合格非医生从业者理疗ergotherapy作业治疗实际功能，按第1节区分医生医疗、护理、其他另列治疗、社会职业援助及纯健身教育；WHO广义康复不自动建立CPC覆盖。 | un-cpc-2025 |
| validate_reference | 全部限定信息、唯一therapy_case产品输出1 Item(s)、N >0且同目标需求功能任务质量模式；动作分钟出席预约不是等价病例，未完疗程不能计完整完成。 | ghg-product-2011 |
| validate_conservation | 直归与已分配不再受共享份额，团体路段会议不对每人复制，分配加残余守恒；实际正R及单位功能容量质量阶段匹配，完整或拆阶段及原生服务或展开寿命互斥，最后只除N一次并保留寿命修订闭账。 | ghg-product-2011 |
| validate_routes | 完整外购运输和自营同段资源互斥；AC和DC不无证等同，网络规范边界及处理时钟留存单位不可用治疗时长猜测；新供给辅助具不以重复治疗次数虚增，已有借用不作零负荷。 | actual route and supplier records |
| validate_gaps | 逐原子行核对实际条件、身份属性单位、供应阶段和清洁废物去向；未验证身份或适用未测资源保持缺口，不宣称科学批准、完整真实清单或发布。 | who-healthcare-waste-2024 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 固定合格从业者及用户功能需求任务质量范围的前景理疗作业治疗病例清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅真实功能需求任务质量模式及路径范围匹配时作为明确服务或组件，父服务移除已覆盖负荷 |
| excluded_use | 全部康复通用代理、每动作分钟或出席等价、疗程未完成当完成、无证远程节省或临床等效、重复供给阶段 |
| required_metadata | 全部限定项、实际资质目标评价、用户团体关联、阶段时长、出行数字原生计量、供应R阶段及设备所有权寿命 |
| required_quality_disclosure | 实测及未观察、病例层、UUID属性单位状态、路线及数字质量、共享分配、寿命剩余修订、支持覆盖、真实废物及不确定性 |
| update_trigger | 用户功能需求、任务质量模式路径、所有阶段、设备供给、出行数字服务和处理责任实质变化 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), pp. 505–512 and 532;93193, 93119, 93199, 93411/93412, 92912, 97230. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整理疗作业治疗及从业者范围、相邻边界；本参考量分层和公式为作者方法 |
| who-rehabilitation | official_guidance | WHO Rehabilitation (22 April 2024), Overview and settings/workforce. https://www.who.int/news-room/fact-sheets/detail/rehabilitation (retrieved 2026-12-09) | 个体功能目标、任务环境辅助具及场所情境；WHO全部康复不作为93193全覆盖 |
| nhs-physiotherapy | official_guidance | NHS Physiotherapy (reviewed 3 April 2025), How to get physiotherapy; What happens during physiotherapy. https://www.nhs.uk/tests-and-treatments/physiotherapy/ (retrieved 2026-12-09) | 家访团体电话视频及评估情境，不移植英国支付资格、临床参数或普遍路线等效 |
| worldphysio-digital | official_guidance | World Physiotherapy/INPTRA Digital Physical Therapy Practice Task Force Report (cover 15 May 2019; official served file 2021), printed pp. 4–7, 13, 19. https://world.physio/sites/default/files/2021-06/digital-practice-report-2021-FINAL.pdf | 数字任务适宜性用户支持、专业范围及质量记录情境；不作为全球现行法规、OT自动等效或网络能耗因子 |
| ghg-product-2011 | official_guidance | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), printed pp. 28, 31, 36, 62–63. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 服务功能及共享归属原则，仅GHG；具体设备数字运输公式及资本闭账为作者操作方法，不是全影响或强度因子 |
| cdc-reprocessing | official_guidance | CDC Recommendations for Disinfection and Sterilization in Healthcare Facilities (7 December 2023), cleaning and noncritical device/surface context. https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/summary-recommendations.html | 按实际器械相容范围采集清洁消毒，不给出默认制剂浓度或每次耗量 |
| who-healthcare-waste-2024 | official_guidance | WHO Health-care waste (24 October 2024), Types of waste and Environmental and climate impact. https://www.who.int/news-room/fact-sheets/detail/health-care-waste | 逐真实污染及接收处理情境，不采用医院平均废物比例 |
