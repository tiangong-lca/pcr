---
pcr_id: pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.publishing-on-a-fee-or-contract-basis
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 按合同出版可重排版 EPUB 电子书

## 1. 范围与适用性

本 PCR 适用于服务商收取服务费，受作者或权利人委托出版一种语言的可重排版 EPUB 3.3 电子书版本。服务从接收客户批准的书稿和封面开始，包括制作电子书版本、验证文件、准备发布元数据、提交发布、修正妨碍发布的问题、核实指定渠道的首次公开可用状态，以及记录客户验收。目标公众可在规定地域购买或免费获取该版本。服务商对完整的出版委托负责。

客户保留书稿、封面及所供素材的所有权或原有使用权。服务商仅获得就该委托版本处理这些材料并代表客户出版所需的项目许可。依据客户权限向发布渠道授予的分发许可应单独记录。服务商为自己的出版目录取得作品权利，或自行出版并销售作品，属于另一种商业安排。联合国统计司 CPC 891 组说明指出，外包时移交的是无形投入，服务商不取得或保留这些投入的使用权。89110 子类包括收费出版，并以印刷品、软件等为例。完整的受托 EPUB 出版满足相同的出版和权利条件，属于该子类的较窄范围。依据 `unsd-cpc30-notes` 和 `unsd-cpc30-online-books`。

排除写作与原创内容或封面创作、不承担出版责任的独立编辑、格式转换或校样交付，以及印前制版和印刷打样、印刷、装订和有载体记录媒体的复制。还排除单独的权利交易、自营出版、电子书零售或转售、发布后的宣传、托管和履约分发，以及读者下载和阅读。受托发布过程所需的文字修正和数字预览属于范围内活动。印前、印刷和复制各有独立的 CPC 分类范围；向读者提供在线图书与委托出版服务属于不同活动。依据 `unsd-cpc30-notes` 和 `unsd-cpc30-online-books`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.publishing-on-a-fee-or-contract-basis |
| classification_refs | CPC 3.0 89110，较窄范围，验收决定见规范映射 |
| covered_products | 代表委托作者或权利人有偿首次公开发布一种语言的可重排版 EPUB 3.3 电子书版本 |
| excluded_products | 独立创作、编辑、转换或校样；印刷相关工作、复制、自营出版、转售、后续托管、分发与阅读 |
| representative_product | 一项客户已验收的 EPUB 电子书首发出版服务，已证实该版本首次公开可用 |
| production_route | 审查已批准材料及授权，制作 EPUB 并检查质量，向渠道提交及修正，确认首次公开可用，由客户验收 |
| market_state | 已向客户交付完成的出版服务，包含经验证的 EPUB 文件包和首次公开可用证据 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 代表权利人完成声明 EPUB 版本的首次公开发布，并提交经验证的文件包和发布证据供客户验收 |
| How much | 1 件，同一个 EPUB 版本的一项已验收首发服务 |
| How well | 交付版本与已批准书稿和封面一致，通过记录在案的 EPUB 3.3 符合性与预览检查，与渠道条目匹配，并在规定地域的指定渠道公开可用 |
| How long or cycle | 从验收输入材料到首次公开可用得到核实且客户签收的一个作业周期，包含修正和重试 |
| reference_flow_link | `accepted_epub_release` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的 EPUB 电子书首发出版服务 |
| 参考流属性 | 件数 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 客户和服务商角色; 费用和保留权利; 项目许可和渠道授权; 作品、版本及语言标识; 已验收的书稿和封面修订版; EPUB 版本和可重排版式; 最终文件包哈希与验证器版本; 发布渠道和地域; 渠道发布标识与公开可用时间戳; 客户验收; 作业群组时间窗口; 资源地域和供应商范围 |

“件”显示原生计数单位 `Item(s)`，换算系数为 1。该单位表示一项版本首发服务。应在数据集或关联证据中声明所有必需限定信息。同一声明版本的不同地域条目、文件副本、文件大小、提交次数、下载量或阅读次数与参考数量分开记录。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| release_count | accepted_epub_release | 件数 `01846770-4cfe-4a25-8ad9-919d8d378345` | 件 | 1 件表示唯一一项已完成的版本首发服务。应核对最终文件包、渠道发布与客户签收或可追溯的验收记录。 |
| convert_electricity | publishing_electricity | 净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 保存原始计量值 kWh、计量边界及期间。按 1 kWh = 3.6 MJ 换算。W 表示功率，须结合相应的实测时间才能计算能量。 |
| operational_activity | all inventory rows | 各行声明的流属性 | 各行声明的单位 | 记录实际作业时间、设备状态、云端负载、存储时长与传输字节，用于描述作业群组并支持有证据的归属。单凭页数、字节量或用时无法确定服务产出或能耗。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 接收经客户批准并标识版本的数字书稿和封面，用于已获授权的有偿出版 |
| starting_condition_role | 来源可追溯且许可范围有限的无形前景投入 |
| product_classification_scope | 截至首次公开可用且工作获客户验收的受托出版服务 |
| recursive_input_rule | 将已有书稿或封面的清单绑定到明确的源版本。对于复用的版式或素材，分别记录所用输入的归属份额与新增工作。 |
| upstream_dataset_requirement | 在边界和份额有证据支持时，关联地域匹配的供电、供应商、设备及源素材清单，并披露缺口。 |
| disclosure | 声明自营和外包活动，临时存储及发布传输边界，发布证据，客户权利，资源归属，已纳入的资产层及后续活动排除项。 |

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_rights | edition_release | 核验委托关系、客户保留的输入权利和项目限定的出版许可。记录谁授权渠道分发以及谁执行各项操作。客户的文件及权利与服务商交付的服务分别记载。 | unsd-cpc30-notes |
| boundary_foreground | edition_release | 纳入输入接收、文件包与发布元数据准备、导航和呈现检查、发布作业内的客户校阅、符合性检查、发布传输、首次可用状态确认及记录交付。纳入截至交付关口的项目存储、失败构建、修正和重新提交的归属负荷。 | w3c-epub33-2026; apple-books-web-release; apple-books-status |
| boundary_gate | release_channel | 保存带时间戳的平台报告或同等证据，证明标识版本在规定地域公开可用，并保存客户对该次发布的验收。Apple 的示例区分已审核并排期与已经上架。提交回执、审核通过、预购和最终校样属于中间状态。 | apple-books-web-release; apple-books-status |
| boundary_resources | edition_release | 计入自有设备及交付关口前实际购入的计算、验证、存储和传输环节。对确实发生的实体消耗品、燃料、冷却用水、设备废物或直接排放，分别建立原子交换。记录供应商已覆盖的资源层及仍未覆盖的层。 | gsf-sci110 |
| boundary_exclusions | downstream_and_adjacent | 独立原创、印刷打样、印刷及记录媒体复制分别建模。交付关口之后的平台留存、销售、更多副本分发、宣传和阅读另列模块。等待时间作为历时记录，仅对有记录的支持活动或预留容量归属负荷。 | unsd-cpc30-notes; unsd-cpc30-online-books; apple-books-status; gsf-sci110 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| edition_release | 受托 EPUB 制作与首次公开发布 | required | 一项覆盖材料接收、版本构建、质量核验、发布和验收的有偿出版委托 | 前景单元过程，各阶段与供应商接口在作业台账中跟踪 | 1 件 |

### 过程：受托 EPUB 制作与首次公开发布（`edition_release`）

#### 输入

##### 产品流

###### 委托书稿投入（`manuscript_input`）

记录在项目许可范围内接收的已批准书稿版本。如有更正版本替代原输入，保存版本沿革，并对任何独立关联的原创负荷按适当份额记录一次。

- 选定流：经客户批准的电子书数字书稿
- 流属性/单位：件数 / 件
- 数量规则：将已批准书稿投入计一次，作业台账标明已经替代的修订版。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc30-notes`

###### 已批准的数字封面投入（`cover_input`）

记录客户提供且带版本标识的获批封面。作业台账记录重试；实际单独取得的其他实体或数字投入逐项记录。

- 选定流：经客户批准的电子书封面图稿
- 流属性/单位：件数 / 件
- 数量规则：本次发布使用的每项已批准封面图稿计一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc30-notes`；`apple-books-web-release`

###### 出版场址的电网供电（`publishing_electricity`）

将实际运行的工作站、显示器、预览设备以及自营存储或网络设备归入实测范围，包括重试和适用的预留资源负荷。记录场址、电网地域、电压及计量边界。其他供电应使用单独核实的交换。

- 选定流：出版场址的电网电力
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：取同一作业群组的计量或因果归属电能，从 kWh 换算后除以该群组已验收的版本首发数量。
- 数值来源模式：根据前景数据计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`gsf-sci110`；`nist-si-conversion`

###### 外购云端文件包构建（`cloud_epub_build`）

仅在实际购买云端 EPUB 构建时计入。将计费工作与归属的运行记录、重试及供应商的计算、存储、网络、冷却和设备范围核对。每次运行只计一次。

- 选定流：云端 EPUB 文件包构建服务
- 流属性/单位：件数 / 件
- 数量规则：供应商证据支持的可归属构建次数，包括实际尝试。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`w3c-epub33-2026`；`gsf-sci110`

###### 外购 EPUB 符合性验证（`external_epub_qa`）

仅在符合性验证独立于文件包构建和渠道审核单独购买时计入。关联受检文件包的哈希和供应商的实际范围，计入可归属至作业的已购失败及成功验证。

- 选定流：外包 EPUB 符合性验证服务
- 流属性/单位：件数 / 件
- 数量规则：可归属的单独外购验证次数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`w3c-epub33-2026`；`gsf-sci110`

#### 输出

##### 产品流

###### 已验收的 EPUB 电子书首发出版服务（`accepted_epub_release`）

符合要求的最终文件包与首次公开可用证据匹配且客户验收完工后，计一项受托服务。作业记录保存适用范围、发布标识及相关证据。

- 选定流：已验收的 EPUB 电子书首发出版服务
- 流属性/单位：件数 `01846770-4cfe-4a25-8ad9-919d8d378345` / 件
- 数量规则：1 件
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc30-notes`；`w3c-epub33-2026`；`apple-books-status`

##### 废物流

删除的草稿和缓存留在数字活动记录中。若作业产生实际可归属的实体废物，应按具体废物建立单独废物流行，并记录实测数量、交接及处理边界。

##### 基本流

如实际发生直接排放，应注明物质及接收介质。电网的上游排放归入电力系统。数字版本本身无法证明具体场址存在何种直接排放。

## 7. 分配与共产品处理

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| allocate_jobs | edition_release | 将有记录的专属活动直接归属至各作业。共享设备和服务先按阶段及供应商拆分，再依据实测设备状态能耗、实测负荷相近时的设备占用分钟数，或确实驱动用量的预留算力或存储容量时间进行归属。核对计量或供应商总量、归属份额及剩余量。 | gsf-sci110 |
| allocate_revisions | accepted_epub_release | 将交付关口前的每次构建、预览、验证失败和提交重试归至原作业；完成作业的较早报告期间负荷也应纳入。未结作业结转。对永久撤销或拒绝的作业，单列负荷；若因果相关且具有实质影响，报告将其归于闭合运营群组时的结果变化。分母仅计已验收版本。 | apple-books-web-release; apple-books-status; gsf-sci110 |
| allocate_joint | shared_production | 若与纸质版或单独委托的版本共用作业，先归属专属工作，再依据有证据的负荷基准分配共享实测总量，记录受益对象并披露无法拆分作业的不确定性。首发样章、对应元数据和交付回执均属本服务的组成部分。保留权利、电子副本和后续销售不产生共产品或分配抵扣。 | unsd-cpc30-notes; gsf-sci110 |
| allocate_provider | outsourced_operations | 对同一业务使用购入服务的清单，或使用边界互不重叠的实测组成部分。核对自营和供应商覆盖的存储、冷却、网络传输、设备及其隐含影响。若关联设备隐含负荷，应使用实际配置和有证据支持的资产寿命。 | gsf-sci110 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

这些台账定义作业及场址证据。数据集生产时，在关联交换级采集协议之前，核实各 Tiangong 交换身份及其流属性的相容性。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_job_gate | edition_release | 权限、版本和验收台账 | 合同及作业记录 | 客户角色；费用与许可行为；渠道授权；作业标识；版本与语言；书稿及封面修订版；EPUB SHA-256；验证器版本及报告；预览结果；渠道发布标识与对应上传；首次可用时间戳及地域；客户签收 | 将批准材料、最终文件包及验证报告与版本条目及客户验收对应。按键保存验收版本及一个声明发布渠道的记录。 | 件 | 每个作业及每次尝试 | 从接收到首次公开可用与签收之中较晚者 | 服务商与获授权渠道 | 每声明的参考流 | 版本沿革、唯一的公开可用证据和有记录的合同验收 |
| cp_site_energy | edition_release | 自有设备及场址能源台账 | 表计读数及匹配的设备使用记录 | 表计和设备标识；活动和空闲区间；kWh；作业阶段；地理信息；电压；计量覆盖和校准；其他负荷；覆盖重叠 | 独立分表计量，或将同期实测设备状态功率按可归属时长积分。拆分共享边界并与原始数据核对。 | kWh | 按计量时段与作业阶段 | 纳入的全部使用时段和返工，包括较早周期 | 实际出版和测试场址 | 每声明的参考流 | 时间戳对齐、计量不确定性及总量核对 |
| cp_provider_scope | edition_release | 供应商及传输台账 | 供应商活动及实测覆盖 | 操作及供应商；服务标识；作业尝试；地域；计算时间或预留容量；存储时长；上传及重传字节；供应商能耗和覆盖；排除项 | 按作业和时段匹配供应商证据。记录发布传输和临时留存、供应商计算基准、已记录的覆盖缺口及重叠。 | 供应商声明单位 | 每次外包活动及发布尝试 | 从首次接收到定义的交付关口 | 供应商场址或申报地域、渠道接收端及观测到的传输区段 | 每声明的参考流 | 活动与作业关联，标明能耗为实测或建模，并与账单或同等报告核对 |
| cp_work_disposition | edition_release | 作业、返工及物质去向台账 | 作业事件及实体计量记录 | 尝试标识；作业阶段；人员及设备占用时长；结果；撤销或未结状态；数字留存或清理；实际实体交换计量；处理及接收方 | 标记各阶段并分类记录已验收、失败、未结或撤销作业。追溯实际分类实体废物的处理，区分数字中间文件删除。 | 记录单位 | 每一阶段、结转及弃置 | 声明的闭合统计群组及结转时间窗口内的作业周期 | 服务商及相应分包商或废物交接处 | 每声明的参考流 | 经核对的作业登记及适用的废物凭证 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_releases | accepted_epub_release | 对声明群组，统计同时关联首次公开可用和验收的唯一已完成作业—版本标识。多次构建、元数据更正、回执或同一版本重复上架均不增加数量。验收数量为零的群组不产生归一化结果。 | cp_job_gate; cp_work_disposition | 已验收首发数量 | apple-books-status |
| calculate_intensity | all inventory rows | 将每项守恒的可归属交换总量除以同一批作业及路线的已验收首发数量，该数量必须为正。保留原始总量、验收件数、覆盖时间以及单列的未结或取消作业负荷。 | cp_job_gate; cp_site_energy; cp_provider_scope; cp_work_disposition | 每声明参考流的交换量 | gsf-sci110 |
| calculate_meter_energy | publishing_electricity | 将计量的 kWh 用 3.6 MJ/kWh 换算为 MJ。对匹配的实测设备状态，求实测平均功率 kW 与对应小时数乘积之和。时间区间不得重叠，披露份额、覆盖及剩余量。 | cp_site_energy | 以 MJ 表示的匹配群组归属电量 | gsf-sci110; nist-si-conversion |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_gate | accepted_epub_release | 将批准的 EPUB 同时绑定公开首发与签收或可追溯的验收。检查书名、版本、语言、资源清单、阅读顺序、导航及阅读预览。单独记录适用的无障碍要求及结果。 | cp_job_gate |
| quality_temporal | edition_release | 交换分子与产出件数采用相同的已验收作业群组。将活动采集追溯至应归属的较早周期，保存截止及结转规则，报告样本量和作业配置差异。 | cp_job_gate; cp_work_disposition |
| quality_coverage | edition_release | 区分直接计量、有佐证的供应商活动、模型、有证据的未发生项及未解决数据。对实际实体废物流保留清单和证据。本类别未规定适用于各场址的电量、工作负荷、时长、设备寿命或废物数量范围。 | cp_site_energy; cp_provider_scope; cp_work_disposition |

## 9. 校验规则

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_applicability | edition_release | 核验合同范围、客户保留书稿及素材权利、服务商的项目限定许可和渠道单列授权。仅约定编辑、校样、格式转换或向另行出版者交付文件的合同不能完成本服务。 | unsd-cpc30-notes; unsd-cpc30-online-books |
| validate_release | accepted_epub_release | 检查有标识的最终 EPUB 的符合性证据与预览，将已批准版本与在线发布条目及可用时间戳对应，核验客户签收与同一版本、渠道匹配。仅有预购、排期、上传或审核通过的记录不得作为已完成产出。 | w3c-epub33-2026; apple-books-web-release; apple-books-status |
| validate_measurement | all inventory rows | 检查原生计数相容性、每参考流一项已验收服务、能量换算、作业标识唯一性、分子与分母一致性。调查负数、区间重叠、负载缺失及以字节、文件数量或销售量替代已验收产出的情形。 | gsf-sci110; nist-si-conversion |
| validate_boundaries | edition_release | 核对供应商和自营阶段、共享负荷分配、失败及未结作业、设备层及实体废物。明确标记未解决的身份或实质性证据缺口。结构检查确认声明的一致性和供审查的证据覆盖。 | unsd-cpc30-notes; w3c-epub33-2026; gsf-sci110 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一项受托 EPUB 首发出版服务的前景清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 核实服务范围、功能质量等同，并确认设备与供应商边界相容后用于另一产品系统 |
| excluded_use | 每次阅读、销售、每字节或每文件的影响；印刷或媒体复制的替代数据；由该前景模块单独声称完整图书生命周期 |
| required_metadata | 参考流限定信息、版本及发布证据、客户和服务商角色、研究日期及地域、阶段及供应商边界、实际交换量及来源、共享分配和重试 |
| required_quality_disclosure | 证据质量、未覆盖层、未解决交换、排除项、取消作业处理，以及设备、渠道接收和临时存储的覆盖 |
| update_trigger | 图书规格或范围、出版或权利安排、EPUB 版本或验收检查、场址、供应商或电网、资源计量方法或重大返工模式发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc30-notes | official_guidance | 联合国统计司，《中央产品分类》第 3.0 版解释性说明，2025 年 6 月 30 日，PDF 第 485–486 页。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 891 组的无形投入与权利保留条件，及收费出版与印刷、印前、复制业务的区分 |
| unsd-cpc30-online-books | official_guidance | 联合国统计司，《中央产品分类》第 3.0 版，84311 在线图书。https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/84311 | 区分在线图书供应与委托出版活动 |
| w3c-epub33-2026 | standard | W3C 推荐标准 EPUB 3.3，2026 年 1 月 13 日，第 2、4、5、7 节。https://www.w3.org/TR/2026/REC-epub-33-20260113/ | 声明版本的文件封装、呈现、元数据、导航及符合性检查依据 |
| apple-books-web-release | handbook | Apple Books 作者支持，《从网页发布图书》。https://authors.apple.com/support/4574-publish-book-from-web | 渠道第一方工作流程，示例涵盖文件包验证、发布提交、元数据、封面和可用性设置 |
| apple-books-status | handbook | Apple Books 合作伙伴支持，《检查图书状态》。https://itunespartner.apple.com/books/support/23-check-book-status | 第一方可观察状态示例，区分审核、计划可用和已公开发布 |
| gsf-sci110 | standard | Green Software Foundation，《软件碳强度规范》1.1.0 版，能耗、软件边界及量化方法。https://sci.greensoftware.foundation/ | 本服务清单的计算资源计量、范围划定和因果归属依据 |
| nist-si-conversion | official_guidance | NIST SP 811，附录 B.8，千瓦时。https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8 | kWh 向 MJ 的能量单位换算 |
