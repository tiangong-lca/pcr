---
pcr_id: pcr.business-and-production-services.support-services.duplicating-services
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 现有纸质文件的商业复印服务

## 1. 范围与适用性

本规则适用于一项商业复印作业。复印服务商从客户处接收既有纸质文件，在指定场址复印成纸质副本，经客户留有记录地验收后完成约定交付。复印包括由复印设备采集原件图像、设置作业、复制规定的面、按要求排列纸张及检查完成的副本。仅用于在复印设备上实现纸对纸复制的内部数字图像属于本作业。

CPC 3.0 子类 85932（Duplicating services，复制服务）包括晒图、复印和印刷以外的其他复制服务。本规则涵盖其中范围较窄的实体复印服务。排除晒图、使用客户提供的数字文件进行印刷或制作新的印刷版本、独立交付的扫描或光学字符识别、内容创作或编辑、转录、档案编目和编号、独立装订和加装索引标签、邮寄、快递及客户运输。若与其他服务合售，仅在记录能够区分复印交付物及其资源时适用本规则。［来源：`unsd-cpc3-duplicating`］

一份美国审计总署总审计长决定记录了某政府外地办公室向商业复印店提供多种规格的现有文件进行复印。复印店先交回首份副本，供该办公室自行编号和编目，随后完成了更多副本。该决定涉及采购和付款争议；此处用该案例证明实体文件交接和实际复印。美国联邦地区法院的另外两份记录分别确认了已付费的商业复印及分项列明的活页夹和索引标签，以及提供给指定接收方的纸质副本和可另行识别的装配要求。这两份记录支持区分不同服务，未确认各作业采用的源文件介质。上述记录未提供技术验收日志、可核实的物料数量或可用于前景数据集的因子。［来源：`gao-blm-photocopying`、`usdc-commercial-copy-receipt`、`usdc-paper-copy-delivery`］

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.duplicating-services |
| classification_refs | CPC 3.0 85932，Duplicating services（复制服务）。本规则涵盖其范围较窄的纸质原件至纸质副本服务。 |
| covered_products | 对客户提供的既有纸质原件进行复印、交付经核验并验收的纸质副本，且能够独立识别的商业服务 |
| excluded_products | 晒图、数字文件印刷、独立交付的数字化或光学字符识别、内容创作或编辑、档案编目或编号、独立装订或加装索引标签、邮寄、快递及客户运输 |
| representative_product | 对客户提供的一套既有文件复印并交付整序、清晰且已验收的纸质副本的一项作业。规格和投入能够核对时可涵盖混合尺寸的文件。 |
| production_route | 接收纸质原件和复印要求 → 设置及复印 → 检查或返工 → 在服务商交付端交接已验收副本，并核对原件保管情况 |
| market_state | 具有约定规格、在明确交付端有据可查地验收、且已完成的外部复印服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 交付由客户提供的一套既有纸质文件的约定纸质副本 |
| How much | 一项已完成并验收的作业，同时具备该作业约定的完整套数、实体纸张张数和复制面数 |
| How well | 核对套数、纸张顺序、尺寸、用纸、单面或双面设置及色彩模式与订单相符。检查清晰度、完整性及适用的缩放比例或裁切要求。将可追溯的客户验收记录关联至经过检查的交付。 |
| How long or cycle | 自接收原件和作业要求起至交付和验收记录形成止。将处理拒收的后续返工关联至原作业。 |
| reference_flow_link | `accepted_copy_job` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的商业复印作业 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 假名化作业标识, 复印场址和期间, 纸质原件路线, 套数, 按尺寸和用纸划分的纸张张数及复制面数, 纸张定量, 单面或双面与色彩模式, 任何缩放或裁切要求, 返工及废物去向, 经检查的交付和客户验收 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `job_count` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 按 cp_job 对唯一已完成的作业登记一件合格产出。同一作业的返工批次和分次提货不增加产出。 |
| `copy_counts` | accepted_copy_job, copy_paper, copy_paper_waste | 实体纸张张数和复制面数 | 张、复制面 | 一张为一片实体纸张。一复制面为有复印图像的单面。若存在空白背面、空白分隔页、试印纸、拒收纸和验收合格的复印纸，分别计数。双面复印纸的两面均有复制图像时计为两个复制面。采用机器计数前，核对其计数定义，包括大尺寸或彩色计量方式。 |
| `copy_stock_mass` | copy_paper, copy_paper_waste | 质量 | kg | 按用纸记录实际纸张尺寸和定量。采用实测质量，或将核对后的纸张张数乘以有记录的纸张面积（m²）及纸张定量（g/m²），再除以 1000 得到 kg。张数与原始面积无法代表实际物料时，对裁切、撕裂、混合或其他非标准纸屑称重。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 在服务商接收端接收既有实体纸质原件及注明纸质交付要求的复印订单 |
| starting_condition_role | foreground_start |
| product_classification_scope | 服务商对客户提供的纸质原件进行实体复制，并交付经客户验收的纸质副本 |
| recursive_input_rule | 将原件视为客户拥有的既有物料。追踪保管和归还，原纸生产和内容制作的负荷不归入本复印服务。识别当前作业实际新投入的资源，包括设置和返工。 |
| upstream_dataset_requirement | 将纳入的纸张、电力、耗材、设备使用及废物处理匹配至供应商、技术、区域和活动期间。核对打包服务和另行记录的交换，每项负荷只纳入一次。 |
| disclosure | 报告服务商交付端、源文件介质、复印技术、订单规格、交付和验收、物料和能源覆盖、损耗及处理、共用资源驱动量和排除项。 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `boundary_copying` | 纳入在服务商复印场址接收和检查既有纸质原件、设置、作业内图像采集、复印、按约定顺序排列副本、检查、返工和交付。排除可独立识别的文件制备、新版本印刷、装订或加装索引标签、邮寄及后续运输。排除原件的既往生产，以及原件和已验收副本的后续使用或处置。 | `unsd-cpc3-duplicating` `gao-blm-photocopying` `usdc-paper-copy-delivery` |
| `boundary_resources` | 纳入应归属于该作业的纸张、电力及耗材的实际上游供应，以及具有实质影响的设备与设施份额和该作业产生的废物的处理。若复印用纸由服务商以外的一方提供，实际物料仅记一次，并标明哪个清单承担其上游生产。区分归还的原件、复印消耗的纸张和复印产生的废物。 | `ghgp-product-standard` |
| `boundary_handover` | 将经检查的实体交付及任何后续验收确认匹配到同一订单。分批交付和不合格批次均与该订单关联。保留取消或全部拒收的作业记录，合格产出为零。构建代表性样本组时，纳入可归属于同类可比已结项作业的未成功工作，并披露入组条件。 | `gao-blm-photocopying` `usdc-paper-copy-delivery` `ghgp-product-standard` |

## 6. 过程清单结构

采用一个前景过程，按接收、设置、复印、质量检查、返工和交付阶段记录。纸质副本是参考服务所包含的实体交付物。通过交付记录和纸张平衡记录副本数量，纸张不作为单独销售的共产品。通过保管记录追踪原件。若不同用纸等级、墨粉颜色或实际废物路径对应不同交换，则分列。未在下列卡片中列出但有实质影响的实际项目，按交换逐一列明，例如采用喷墨机制的复印设备实际消耗的墨盒、更换用感光鼓、清洁剂或有证据的直接空气排放。区分经证实未发生的交换与未计量的交换。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| document_copying | 复印和交付既有纸质文件 | required | 一项已结项的纸对纸复印订单，具有经检查的实体交付物及客户验收 | foreground_production | 每参考流 |

### 过程：复印和交付既有纸质文件（`document_copying`）

#### 输入

##### 产品流

###### 空白复印用纸投入（`copy_paper`）

记录作业实际投入的空白复印纸，包括用于测试和不合格副本的部分。每项交换采用一种用纸身份，在纸张平衡中保留尺寸和定量。

- 选定流：空白裁切复印纸
- 流属性/单位：质量 / kg
- 数量规则：由 cp_paper 得出每参考流消耗的空白纸张质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_paper`
- 来源：`ghgp-product-standard`

###### 复印机和场址用电（`copy_electricity`）

采用相匹配的记录采集运行、设置、该作业应承担的待机用电和有实质影响的场址共用电力负荷。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：由 cp_electricity 获得每参考流实测及归属的电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity`
- 来源：`ghgp-product-standard`

###### 墨粉盒供应的黑色墨粉（`black_toner`）

复印设备使用黑色干式墨粉时采用此行。使计量单位与墨粉盒清单相符，按实际份额分配部分消耗。说明清单是否包括外壳与制造。

- 选定流：黑色干式墨粉盒
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由 cp_toner 得出每参考流归属的墨粉盒份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_toner`
- 来源：`ghgp-product-standard`

###### 墨粉盒供应的青色墨粉（`cyan_toner`）

复印设备使用青色干式墨粉时记录青色墨粉盒。

- 选定流：青色干式墨粉盒
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由 cp_toner 得出每参考流归属的墨粉盒份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_toner`
- 来源：`ghgp-product-standard`

###### 墨粉盒供应的品红色墨粉（`magenta_toner`）

复印设备使用品红色干式墨粉时记录品红色墨粉盒。

- 选定流：品红色干式墨粉盒
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由 cp_toner 得出每参考流归属的墨粉盒份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_toner`
- 来源：`ghgp-product-standard`

###### 墨粉盒供应的黄色墨粉（`yellow_toner`）

复印设备使用黄色干式墨粉时记录黄色墨粉盒。

- 选定流：黄色干式墨粉盒
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由 cp_toner 得出每参考流归属的墨粉盒份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_toner`
- 来源：`ghgp-product-standard`

###### 复印机生产份额（`copier_share`）

以有证据的使用寿命或已核对的期间份额为依据，纳入具有实质影响的设备制造负荷。另行记录实际维修和更换交换，并与租赁或供应商清单核对覆盖重叠。

- 选定流：文件复印机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由 cp_copier 得出每参考流归属的设备生产份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_copier`
- 来源：`ghgp-product-standard`

#### 输出

##### 产品流

###### 已验收的纸质文件复印作业（`accepted_copy_job`）

依据验收所用的复印规格、经检查的交付及关联验收证据登记一件已完成作业。保留计数和技术设置，不披露原件或复印内容。

- 选定流：已验收的商业复印作业
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_job`
- 来源：`unsd-cpc3-duplicating` `gao-blm-photocopying` `usdc-paper-copy-delivery`

##### 废物流

###### 复印纸损耗（`copy_paper_waste`）

记录测试、进纸故障、副本拒收或裁切后实际弃置的纸张。核对实物去向，包括保密销毁后续处理。处理方式不同时按废物类别分列。

- 选定流：废复印纸
- 流属性/单位：质量 / kg
- 数量规则：由 cp_paper 得出每参考流弃置的复印纸质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_paper`
- 来源：`ghgp-product-standard`

###### 废墨粉盒（`spent_cartridge`）

记录作为废物处理的废墨粉盒以及实际处理路径。若墨粉盒退回再使用，则将其列为独立实物交换，并在归入任何处理负荷之前核查供应商清单。

- 选定流：废弃墨粉盒
- 流属性/单位：质量 / kg
- 数量规则：由 cp_cartridge_waste 得出每参考流实测且归属的废弃墨粉盒质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cartridge_waste`
- 来源：`ghgp-product-standard`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `allocate_direct` | 将可直接观察的用量和损耗归入作业，包括设置、测试、进纸故障和返工。将验收合格的纸张作为服务产出的组成部分核对。归还原件、失败批次的多余产出、费用或抵扣均不构成额外的参考产出或共产品。 | `gao-blm-photocopying` `ghgp-product-standard` |
| `allocate_shared` | 分配剩余资源池前，先按计量表、复印机、耗材和时段拆分。每项资源采用经证实的物理驱动量。例如以按模式实测的复印运行耗电量分配活动用电，以占用复印机时长分配由时间驱动的资源池，以经核实的用量或覆盖率分配同色墨粉盒。将导致该池消耗的全部活动纳入其正分母，包括其他作业及失败批次。若其他合理驱动量可能实质改变结果，披露敏感性。 | `ghgp-product-standard` |
| `allocate_separate_services` | 服务合售时将装订、加装索引标签、邮寄和运输分列为独立服务。在复印设备租赁、耗材合同、公用工程和废物管理间核对，每项复印投入或废物路径仅记录一次。单凭计费数量和金额无法形成物理分配因子。废物回收不增加已验收作业。计入任何回收抵扣前记录所采用的回收分配方法。 | `usdc-commercial-copy-receipt` `usdc-paper-copy-delivery` `ghgp-product-standard` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_job | document_copying | accepted_copy_job | 复印订单、作业单、保管日志及验收记录 | 假名化作业标识、场址、日期、原件介质、套数及张数、各尺寸及用纸、单面或双面、复制面数、色彩、有要求时的缩放或裁切、质量结果、返工关联、交付、客户验收及原件保管结项 | 将同一作业的服务商作业单和经检查的副本与订单、交付和客户确认核对。按批次记录完成副本及拒收副本。 | Item(s) | 每项作业及状态变化 | 自接收至验收和关联整改 | 服务商场址和客户交付接口 | 每参考流 | 匹配的订单、完成作业单、质量核检、交付及验收 |
| cp_paper | document_copying | copy_paper, copy_paper_waste | 纸张库存、机器计数、称重及废物记录 | 用纸、宽度、长度、定量、进纸和退回的未用纸、合格张数（包括规定的空白分隔页）、拒收纸、留存试印或其他纸张、废物质量和路径、计数定义及称重条件 | 按用纸和设置核对进纸及去向记录。张数换算无法代表实际废料时称重。核对机器计数所对应的实体张数及复制面数。将废物记录与处理方及处理路线相匹配。 | kg | 每次运行、用纸更换及废物收运 | 自设置至验收和废物移交处理 | 服务商场址及承包废物处理接口 | 每参考流 | 用纸记录、张数和质量平衡、废物收据或等效文件 |
| cp_electricity | document_copying | copy_electricity | 电表及设备使用记录 | 电表层级、kWh 和期间、设备配置、运行和待机时长、尺寸和模式、作业及总资源池驱动量 | 按匹配的期间读取设备或分表；从需分配的上级电表总量中扣除下级读数。通过实测模式负荷或匹配的运行及时间记录建立驱动系数。 | kWh | 每次运行或匹配计量期间 | 纳入的运行和待机 | 复印机及适用的场址供电 | 每参考流 | 电表读数、驱动量记录和已核对的资源池覆盖 |
| cp_toner | document_copying | black_toner, cyan_toner, magenta_toner, yellow_toner | 墨粉盒领用、实测用量及复印机计数记录 | 设备、墨粉盒身份和颜色、墨粉盒清单覆盖、期初和期末存量或实测消耗、运行模式、可取得的图像覆盖率指标、已观察的归属用量及总用量 | 分颜色匹配并核对墨粉盒用量平衡。采用实测消耗量或根据实际复印机及颜色覆盖率校准的代理量，同一资源池采用正总量。 | Item(s) | 每次更换及匹配的运行期间 | 至作业完成和关联返工 | 每台纳入的复印机及耗材资源池 | 每参考流 | 墨粉盒记录、测得或经核实的覆盖率和供应商范围 |
| cp_copier | document_copying | copier_share | 资产、维护和使用记录 | 设备类型及配置、生产清单、使用寿命或已核对的期间份额、作业与总驱动量、服务覆盖、实际更换的重大零部件 | 匹配资产范围，记录经核实的寿命使用模型或核对过的期间生产份额及匹配使用量。增列交换前核查供应商清单是否已包括更换零部件或能源。 | Item(s) | 每项资产及匹配的使用期间 | 纳入的生产使用和应归属的维修 | 实际使用的复印设备 | 每参考流 | 资产台账、生产边界及累计份额核对记录 |
| cp_cartridge_waste | document_copying | spent_cartridge | 墨粉盒更换及废物处理方记录 | 墨粉盒身份、废盒质量和路线、更换日期、使用期间、作业和总用量驱动量、处理方收据及退回状态 | 对废弃墨粉盒称重，或采用匹配的实测质量，并追踪最终去向。依据匹配的耗材资源池驱动量分配废盒质量。区分废弃和再使用退回。 | kg | 每次更换及废物移交 | 应归属的墨粉盒寿命及后续移交 | 复印场址和废物处理接口 | 每参考流 | 称重或匹配的计量证据、更换记录及确认的路线 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `paper_balance` | copy_paper, copy_paper_waste | 按用纸类别，将扣除退回未用纸后的净进纸，与验收产出、弃置纸张及其他有记录的余量或留样核对。将合格计数的各类纸张张数 × 单张面积（m²）× 纸张定量（g/m²）÷ 1000 后求和。该换算不适用的废纸用实测质量，并依据有证据的容许偏差核对差额。 | cp_job, cp_paper | 每参考流的进纸和损耗质量（kg），以及分类的纸张和复制面数 | `ghgp-product-standard` |
| `attribute_copy_resources` | copy_electricity, black_toner, cyan_toner, magenta_toner, yellow_toner, copier_share, spent_cartridge | 将作业直接计量与剩余资源池的分配量相加。剩余池分配量为对应期间的资源量乘以归属于作业的驱动量，再除以同一期间匹配的正驱动量总数。各物料或能源供应分别应用，先核对嵌套的量及供应商已覆盖的量。 | cp_electricity, cp_toner, cp_copier, cp_cartridge_waste | 以记录单位计的每参考流归属交换量 | `ghgp-product-standard` |
| `normalize_copy_job` | 所有清单行 | 将已验收作业全部关联批次的适用交换量求和并按每参考流表达。若声明采用代表性样本组，将可比的已结项作业交换量求和，纳入可追踪的未成功作业，再除以正的唯一合格已验收作业数。分子与分母采用同一样本组。 | cp_job、归属交换量 | 每参考流交换量 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_acceptance` | accepted_copy_job | 核实同一作业的既有实体原件、完整产出、约定质量以及验收情况。单凭发票、作业单、机器计数或发运条目证据不足。保留匿名化证据链接和技术元数据，公开记录不包含复印内容或参与者的直接身份标识。 | cp_job 和受控记录清单 |
| `quality_paper_balance` | copy_paper, copy_paper_waste | 分别记录张数和质量。说明差额、退回、混合或损坏纸张。核实废物去向，区分有记录的零废物和缺少证据。 | cp_paper 及匹配的保管、称重和处理记录 |
| `quality_resource_coverage` | 所有清单行 | 披露日期、场址、用纸、运行模式、抽样、计量覆盖、耗材计量方法、共用资源驱动量、废物路线和不确定性。证据不足的量不填报，披露任何未计量的重大投入或产出，包括合售收费所涵盖的交换。 | 采集记录、供应商边界声明及分配核对记录 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_copy_scope` | 核实客户提供既有实体原件，且服务商完成可独立识别的纸质复印作业。将规格与实际产出和经确认或可追溯的验收匹配。数字文件印刷、无法从排除服务中分离的复印、未完成或取消的订单均不计作合格参考产出。 | `unsd-cpc3-duplicating` `gao-blm-photocopying` `usdc-paper-copy-delivery` |
| `validate_reference_job` | 核实唯一作业为 1 件（Item(s)），具有验收记录并链接 accepted_copy_job。确认需求套数和交付套数、验收合格张数和废纸张数、复制面数、尺寸、用纸、顺序、单面或双面及质量证据。排除由返工或分批交付造成的同一订单重复验收计数。 | `usdc-paper-copy-delivery` `ghgp-product-standard` |
| `validate_exchange_reconciliation` | 核对纸张张数及质量平衡、电表和耗材资源池及已记录的废物路径。要求匹配的分母为正，并展示各交换如何准确归一化到作业。核实实质性交换具有合理身份，确保上游模型、服务商记录和处理路径没有重复计入。 | `ghgp-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 对纸质原件完成复印并验收的一项外购商业复印服务 |
| downstream_use | 作为具有同等文件复印场景、以指定服务商交付端为界的服务投入 |
| allowed_use | 套件规模、用纸和尺寸、颜色和单双面、质量规格、复印技术和资源清单边界相当的作业 |
| excluded_use | 其他复制或印刷服务、电子文件复制、新文件制作、装订、邮寄、分发，以及未核对作业组合和设置即直接换算为合格纸张张数或复制面数 |
| required_metadata | 验收和交付证据链接、服务及样本组定义、场址、期间、计数和用纸分类、技术设置、实测资源的覆盖、返工及拒收工作和处理 |
| required_quality_disclosure | 纸张数和质量平衡、供应商及电表覆盖、分配驱动量、证据质量、排除项、不完整的数量及未解决的交换身份 |
| update_trigger | 源文件介质、复印过程、服务交付端或质量、用纸与耗材构成、负荷分配、电表或供应商覆盖、废物路线发生变更 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-duplicating | official_guidance | 联合国统计司，[《CPC 3.0 版解释说明》，2025 年 6 月 30 日，第 458 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=458)，85932 及相邻的 85934–85939 | 确立分类边界，区分复印、印刷、邮寄和文件制备 |
| gao-blm-photocopying | official_guidance | 美国审计总署总审计长，[B-290901，2002 年 12 月 16 日，第 1–2 页背景及第 3–4 页讨论](https://www.gao.gov/assets/b-290901.pdf) | 证明原件交接、首份副本交回、后续复印及客户自行编号。采购和付款决定不提供技术验收标准或前景用量。 |
| usdc-commercial-copy-receipt | official_guidance | 美国佛罗里达州南区联邦地区法院，[0:02-cv-60772，卷宗条目 1481，第 12 页](https://www.govinfo.gov/content/pkg/USCOURTS-flsd-0_02-cv-60772/pdf/USCOURTS-flsd-0_02-cv-60772-3.pdf#page=12) | 已付款的供应商收据分别列出实体复印、活页夹和索引标签。计费页数及价格无法确定实体纸张张数或资源消耗因子。 |
| usdc-paper-copy-delivery | official_guidance | 美国佛罗里达州南区联邦地区法院，[1:12-cv-24356，卷宗条目 1043，第 17–19 页，尤见第 18 页注 2](https://www.govinfo.gov/content/pkg/USCOURTS-flsd-1_12-cv-24356/pdf/USCOURTS-flsd-1_12-cv-24356-29.pdf#page=17) | 实际交付的纸质副本、各接收方的数量及彩色要求支持区分复印与另行装配及活页夹。裁定未核实输入介质，也未提供前景资源强度。 |
| ghgp-product-standard | standard | 世界资源研究所与世界可持续发展工商理事会，[《温室气体核算体系产品生命周期核算与报告标准》，2011 年，第 6–9 章](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 范围、边界、初级数据质量及物理分配通用原则。作业计数、质量平衡和计算规则是复印服务特定规则，不涉及默认因子。 |
