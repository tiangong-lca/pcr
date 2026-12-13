---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.colour-correction-and-digital-restoration-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 预套底实拍序列的受托数字调色服务

## 1. 范围与适用性

本规则适用于受托对一条已标识、已套底并以数字方式提交的实拍画面序列开展调色的服务。服务以电子手段调整既有图像，以满足约定的视觉效果和交付色彩规格。纳入检查提交序列、识别源色彩信息、平衡各镜头曝光和色彩、施加约定调色、渲染和核查一个全分辨率调色版本并完成交付和验收。帧顺序、镜头边界、栅格和播放帧节奏均保持固定。可用局部遮罩或跟踪选区控制色彩调整作用于哪些像素。改变画面内容、剪辑、合成、数字修复、提高分辨率、重新构图、声音后期、单独转码或母版复制、原创作品所有权及后续分发不属于本服务。

本服务使用 CPC 3.0 96133 的电子色彩调整分支，范围窄于同时涵盖其他调色及数字修复的分类子目。Peachy Keen Colour 案例记录了独立受托对单条提交的已套底序列调色，源序列无特效或合成图层，同时记录了调色要求、流媒体客户审看、反馈，以及导出并上传供下载的高分辨率文件。案例用于证明作业流程。案例文件、时长、设备和未披露色彩规格不可作为默认清单或通用验收测试依据。适用显示目标、调色要求及质量核查依据实际任务要求和有记录的配置（unsd-cpc3-colour；peachykeen-jbl；blackmagic-colour；ebu-reference-monitor）。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.colour-correction-and-digital-restoration-services |
| classification_refs | CPC 3.0 96133，较窄映射 |
| covered_products | 受托对一条已套底数字实拍序列电子调色并形成一个经验收的全分辨率调色版本 |
| excluded_products | 镜头组接或节奏改变、特效与合成、数字修复、视听原创制作、独立转制或复制及分发 |
| representative_product | 对已标识的已套底序列调色所获的一件经验收服务，保留帧顺序、镜头边界、栅格和播放帧节奏 |
| production_route | 导入与核查、色彩管理及参考监看、镜头调整、反复审看、最终渲染及产出质检、核实交付及验收 |
| market_state | 文件式受托调色服务已完成并验收 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在同一合同范围下对客户提交的一条已套底实拍序列进行电子调色，凭一个完整交付且经验收的调色版本 |
| How much | 指定序列和交付色彩目标的一件经验收调色服务 |
| How well | 保留帧顺序、镜头边界、栅格及播放帧节奏。调色和产出解码符合约定观感及目标色彩配置，记录变换、编码信号及文件完整性核查，并有客户签认。 |
| How long or cycle | 从项目专用接收准备、设置或项目媒体传输开始，直至合格调色版首次成功交付与授权验收均完成，纳入其间的返工。记录服务日历历时及画面时长。 |
| reference_flow_link | `accepted_grade` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 经验收的单条已套底实拍序列数字调色服务 |
| 参考流属性 | 件数（01846770-4cfe-4a25-8ad9-919d8d378345） |
| 参考单位组 | 件数单位组（5beb6eed-33a9-47b8-9ede-1dfe8f679159） |
| 参考单位 | 件 |
| 必需限定信息 | 委托范围及确切源序列标识; 帧数及时长及镜头数; 源及产出栅格与帧节奏; 源及工作及交付色彩配置; 验收观感及参考显示状态; 产出编码及封装及位深与信号范围; 审看轮次及失败或返工; 验收版本与完整性及收讫和签认; 场址与交付方式及项目窗口 |

将输入版本清单、调色记录、质检及验收版本一同留存。交付色彩配置包括指定原色、白点、传递函数及适用的矩阵，并包括电平处理和目标亮度。存在直通音频时申明其保持不变的角色。预览、审看轮次、内部代理文件、冗余交付副本、重渲染、获准静帧及存储副本不增加服务产出件数。独立受托产出应拆分，共用工作应分配。画面分钟、镜头及帧分辨率用于比较及刻画作业量。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_output | 经验收调色服务 | 件数 | 件 | 每个委托序列及交付色彩目标凭经核实的首次成功交付和实际验收形成一件服务。分别保留验收服务与画面分钟数基准。 |
| m_energy | 分运行状态用电 | 能量 | kWh | 使用实测电量或相同状态下实测 kW 乘时长。仅为能量型数据集换算，1 kWh = 3.6 MJ（nist-si-energy）。 |
| m_devices | 设备隐含负荷 | 件数 | 件 | 按特定实物全部受益寿命分配分数件。仅当链接数据集要求 kg 时使用实测或经核实的型号质量。 |
| m_data | 采购存储与传输 | 独立交换的信息时间及信息量 | 分别建流，GB·h 及 GB | 采用 1 GB = 10^9 字节。区分实际配置或在线副本随时间占用的容量，与指定链路的实际传输数据。二者本身均不提供功率。 |
| m_waste | 报废设备或耗用物资 | 质量 | kg | 使用实测质量，或有记录的件数和经核实的型号净质量，并标识处理。报废设备份额遵循一致的设备及处理截止口径。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 客户提供的锁定实拍画面文件及源标识、调色目标要求和交付规格 |
| starting_condition_role | 继承既有画面和剪辑。实际项目准备和首次项目媒体传输中较早者为起点。计入入站传输，原拍摄或剪辑制作负荷不归属于本服务。 |
| product_classification_scope | CPC 3.0 96133 的电子色彩调整，限于所述数字实拍序列调色 |
| recursive_input_rule | 链接设备供给及处理份额、计量用电供给、必要耗材与运输及有明确范围的数据服务。逐项对账托管、网络、空间与客户终端覆盖。 |
| upstream_dataset_requirement | 匹配时间戳、地理、设备配置、截断和寿命条件以及所采购服务的作业、能耗、硬件及工作量覆盖。标明未解析流身份。 |
| disclosure | 记录参考限定、校准及渲染条件、主体与场址边界、计量与供应商覆盖、未结工作、失败负荷及排除服务。 |

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_setup | 受托接收 | 纳入逐版本文件接收、存储及完整性核查、调色需求沟通，以及从输入经工作空间至输出的变换和预览目标配置。分开记录供应商联网及本地端点用电。 | peachykeen-jbl; blackmagic-colour |
| b_grade | 调色和监看 | 纳入实际工作站及调色显示器使用、核实的参考设定及实际条件检查，以及必要校准、显示测量设备和本地区域控制。记录预览及缓存写入、包括一级与二级色彩调整的调色操作、预约审看及必要支持能耗。追踪预留待机及由订单引起的场所照明或制冷。 | blackmagic-colour; ebu-reference-monitor; doe-metering-2010 |
| b_close | 审看、渲染和交付 | 纳入工作版导出、委托所需流媒体审看、验收所需接收端核查、最终编码写入及产出质检、传输和重传及临时存储，直至最终版获授权验收及首次实际成功交付均完成。反馈早于最终版收讫时继续覆盖至成功交付。完工后的分发、观众播放及持续档案留存属于下游。 | peachykeen-jbl; blackmagic-colour; ec-pef-allocation-2021 |
| b_physical | 实物支持、设施和外包作业 | 存在时纳入可识别的设备制造、维护和报废份额、可归属设施公用设施和计量损耗及必要差旅、消耗和废物的实际路线。各种实质性的材料、供热或燃料、直接损失和处理逐项建流。将创意剪辑、特效处理和无关空间活动与调色分开，并核对各供应商覆盖以避免重复列入前景设备和能耗。 | ec-pef-allocation-2021; doe-metering-2010; peachykeen-jbl |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| receive_sequence | 接收并准备锁定序列 | required | 项目设置及接收输入画面和调色要求 | foreground_production | 每参考流 |
| grade_sequence | 调色及审看既有画面 | required | 交互调色、作业内核查、所需审看与纠正 | foreground_production | 每参考流 |
| finish_grade | 渲染、核查并交付约定调色版 | required | 工作版及完成版渲染和核查、所需审看和交付支持、最终版成功交付及实际验收 | foreground_production | 每参考流 |


### 过程：接收并准备锁定序列（`receive_sequence`）

#### 输入

##### 产品流

###### 导入用电（`ingest_electricity`）

计量接收并解码提交版本以及核查帧数、剪辑边界与源色彩解读的本地端点。纳入复制及可归属的暂存设置。剔除后续阶段已计的处理。

- 选定流：锁定序列接收外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_ingest_electricity`
- 来源：peachykeen-jbl; blackmagic-colour; doe-metering-2010; nist-si-energy

###### 采购媒体传输（`grade_network`）

按方向、供应商链路和地区记录入站素材、必需的审看流、上传预览、交付调色版及失败传输。供应商、技术或清单覆盖不同时拆开传输交换。采购数据集已包含时不另计本地端点用电。

- 选定流：采购受托调色项目媒体网络传输服务
- 流属性/单位：信息量 / GB
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_grade_network`
- 来源：peachykeen-jbl; ec-pef-allocation-2021

### 过程：调色及审看既有画面（`grade_sequence`）

#### 输入

##### 产品流

###### 交互调色用电（`interactive_electricity`）

纳入调色和校准使用的工作站、活跃参考输出及显示设备、信号分析、操控设备及本地预览或缓存用电，使用实际活跃与预留待机状态。按所选设置和代表画面实测参考显示器，不按像素数或峰值亮度推算瓦数。

- 选定流：交互调色外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_interactive_electricity`
- 来源：blackmagic-colour; ebu-reference-monitor; doe-metering-2010; nist-si-energy

###### 调色间支持用电（`suite_electricity`）

纳入可归属的设施用电份额，例如预约分区的背景照明或电力驱动的制冷。核对重叠的父表与设备电表。单独计量的非电力公用设施及具实质性的可归属制冷剂直接泄漏按实际分别建流。

- 选定流：调色间支持外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_suite_electricity`
- 来源：ebu-reference-monitor; doe-metering-2010; ec-pef-allocation-2021; nist-si-energy

###### 调色工作站（`grading_workstation`）

按实物支持的工作分摊实际资产制造及更换部件使用，包括同一机器承担的最终渲染。独立跟踪的 GPU 仅在工作站清单外时另计，并核算全用途寿命使用。

- 选定流：数字调色工作站计算机
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_grading_workstation`
- 来源：blackmagic-colour; ec-pef-allocation-2021

###### 调色参考监视器（`reference_monitor`）

在包含非调色用途的全部会话间分配实际参考监视器。将使用记录与色彩目标、实测显示状态及同设备质检关联。独立供给且实质性的操作显示器或客户审看屏幕另行辨识。

- 选定流：用于关键调色判断的专业视频参考监视器
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_reference_monitor`
- 来源：ebu-reference-monitor; ec-pef-allocation-2021

###### 显示校准色度计（`display_colorimeter`）

实际使用色度计时，按订单特定校准或共同校准所服务的会话分配设备寿命份额。有记录的有效共享校验可服务多个订单，各单无需分摊整台校准设备或整次校准。不同实体仪器分开记录。

- 选定流：用于调色参考校准的显示测量色度计
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_display_colorimeter`
- 来源：ebu-reference-monitor; ec-pef-allocation-2021

#### 输出

##### 废物流

###### 报废调色参考监视器（`retired_reference_monitor`）

仅当监视器处理需单独建模时使用此废物流。按与资本品相同的相关寿命份额分配实测或匹配型号的处置净质量。记录实际处理，另外筛查单独退役的独立设备。

- 选定流：送电子废物处理的废专业视频参考监视器
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_retired_reference_monitor`
- 来源：ec-pef-allocation-2021

### 过程：渲染、核查并交付约定调色版（`finish_grade`）

#### 输入

##### 产品流

###### 渲染、回读与最终核查用电（`render_electricity`）

计量实际预览导出及最终编码、临时文件写入与回读、重新计算、失败导出和技术质检。拆除已在调色工作站计量或经核实已含于采购处理的渲染与质检状态。共享并行渲染队列采用逐订单计数。

- 选定流：调色版渲染和质检外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_render_electricity`
- 来源：blackmagic-colour; peachykeen-jbl; doe-metering-2010; nist-si-energy

###### 验收端点用电（`receiving_electricity`）

计量合同预览审看和调色版成功交付与验收所需发送及接收端点活动。纳入两个事件都完成前所需重交付和核查。必要的客户审看属于验收活动时纳入。排除后续公开或客户播放，并核对供应商覆盖。

- 选定流：必需本地审看及验收端点外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_receiving_electricity`
- 来源：peachykeen-jbl; doe-metering-2010; nist-si-energy

###### 独立跟踪的渲染计算机（`dedicated_render_node`）

仅在实际使用并独立建清单的渲染计算机时计入。按工作量或实际预留设备小时分配，所有非调色用户计入相同设备分母。核实供应商是否已包含设备。

- 选定流：专用调色版渲染计算机
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_dedicated_render_node`
- 来源：blackmagic-colour; ec-pef-allocation-2021

###### 独立暂存固态硬盘（`local_staging_ssd`）

使用独立跟踪的本地存储硬件时纳入。对配置存储采用容量时长，设备寿命确受写入量限制时采用实测写入量和同口径全寿命量。已含于工作站、渲染节点或托管数据集的硬盘不重列，不以容量和写入重复分配同一寿命份额。

- 选定流：用于本地调色项目及缓存暂存的固态硬盘
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_local_staging_ssd`
- 来源：blackmagic-colour; ec-pef-allocation-2021

###### 项目媒体临时托管存储（`temporary_grade_hosting`）

仅就实际使用的供应商存储纳入源文件、工作审看版、复制工作副本及最终文件，直至首次成功交付与验收均完成。按供应商单位或边界中有依据的口径仅计一次副本，同一模型中剔除重复的内含网络、设施、设备及用能交换。

- 选定流：采购调色项目文件临时托管服务
- 流属性/单位：信息时间 / GB·h
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_temporary_grade_hosting`
- 来源：peachykeen-jbl; blackmagic-colour; ec-pef-allocation-2021

#### 输出

##### 产品流

###### 经验收的数字调色服务（`accepted_grade`）

在合格全分辨率文件实际交付且经授权验收后，记录一件唯一受托调色服务。保留源到产出版本及核查清单。预览、部分审批、重复交付文件及失败或重试渲染不计产出。

- 选定流：经验收的单条已套底实拍序列数字调色服务
- 流属性/单位：件数 / 件
- 数量规则：1 件
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_accepted_grade`
- 来源：unsd-cpc3-colour; peachykeen-jbl; blackmagic-colour

## 7. 分配与共产品处理

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_subdivide | 可记录的专用或物理可分任务 | 先用订单、时间线、渲染任务或文件标识将实际活动归至项目和范围内版本。先拆除无关的创意剪辑、特效、修复、其他调色版、可选分发交付物及独立项目工作。无法分开的共用负荷按对应资源池的物理关系分配。保留副本和必需审看版本属于中间状态。 | peachykeen-jbl; ec-pef-allocation-2021 |
| a_pool | 共享调色间、设备或渲染队列 | 尽量使用系统或部件实测负荷。运行状态同质时按记录占用时长分配调色工作站和显示器，否则采用实测状态加权用量。共用校准按受益会话占用量分配。渲染节点按实测任务资源用量或归属预留量分配。共用设施剩余量按实测分区需求或有证据的面积与占用时长分配。分母纳入所有其他受益任务，并划分并行用量。 | doe-metering-2010; ebu-reference-monitor; ec-pef-allocation-2021 |
| a_life | 资产制造、维修及退役 | 对逐项实物资产以一个有证据驱动量覆盖全部用户的受益寿命，并按实证供给边界区分自有、租赁、翻修和更换部件。预留容量仅归给引起该配置的作业；在用期间记录未用容量、剩余用量估计和不确定性。退役时核对跨期及客户全部实际使用，使每项纳入的生命周期负荷累计份额等于一。数据集未覆盖处理时，同口径分配单列的处置质量。 | ec-pef-allocation-2021; blackmagic-colour |
| a_completed_pool | 返工、未交付和重开订单 | 将被拒调色版、故障导出、重渲染及重新提交文件归至原订单。最终失败订单的负荷保留在具代表性的同质已结组分子中。按订单和活动标识在期初及期末未结台账跟踪全部未结工作，并将其累计负荷仅结转一次至最终验收或最终失败的归属组。重开订单先冲回原结案件数及相关负荷，再于最终结案时入账。独立失败订单可披露负荷，无归一化服务产出。 | peachykeen-jbl; blackmagic-colour; ec-pef-allocation-2021 |
| a_coverage | 采购调色间、渲染、托管审看或传输 | 为每项活动指定一个责任方，识别供应商等级、相关期间、场址及覆盖设备和工作。采用经核实的捆绑服务清单，仅补计确认未覆盖的物理交换。也可按互不重叠并合计覆盖全部边界的物理交换，重建整个服务。源端、托管、数据传输及远程审看可能位于不同地点。明确记录重要的未知覆盖，并在可行时以有依据的替代方案检验影响。 | peachykeen-jbl; doe-metering-2010; ec-pef-allocation-2021 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_ingest_electricity | receive_sequence | ingest_electricity | 时段电表或系统运行记录 | 场址、电表及资产标识、时间戳、复制与检查状态、实测 kWh 或 kW 及小时数 | 采用时段子表或分状态实测功率，并关联接收记录。 | kWh | 每订单、状态时段或设备事件 | 直至两项完工事件的实际服务窗口 | 实际场址、供应商或接收方端点 | 每参考流 | 可追溯版本、定时记录及匹配设备或计量覆盖 |
| cp_grade_network | receive_sequence | grade_network | 供应商活动及边界 | 版本标识、分内容和方向流量、重试、技术、地区及实际供应商覆盖 | 导出计量的实际传输或等效日志，核对托管审看供应商范围及本地端点。 | GB | 每订单、状态时段或设备事件 | 直至两项完工事件的实际服务窗口 | 实际场址、供应商或接收方端点 | 每参考流 | 可追溯版本、定时记录及匹配设备或计量覆盖 |
| cp_interactive_electricity | grade_sequence | interactive_electricity | 时段电表或系统运行记录 | 电路与设备标识、配置与参考目标、缓存活动、运行及待机时段、实测 kWh 或 kW 及小时数 | 对工作台与监看链进行分计量，或记录带实际功率和时间戳的状态，再核对共享电路。 | kWh | 每订单、状态时段或设备事件 | 直至两项完工事件的实际服务窗口 | 实际场址、供应商或接收方端点 | 每参考流 | 可追溯版本、定时记录及匹配设备或计量覆盖 |
| cp_suite_electricity | grade_sequence | suite_electricity | 时段电表或系统运行记录 | 电表层级、子表重叠、占用面积与时间或服务专用负载、其他分区受益方、剩余量来源 | 扣除已计量重叠终端用能，仅按有记录的物理驱动量分配相关实测剩余量。 | kWh | 每订单、状态时段或设备事件 | 直至两项完工事件的实际服务窗口 | 实际场址、供应商或接收方端点 | 每参考流 | 可追溯版本、定时记录及匹配设备或计量覆盖 |
| cp_grading_workstation | grade_sequence | grading_workstation | 序列资产及使用和寿命记录 | 型号和序列号、配置部件和清单覆盖、可归属小时、全寿命驱动量与退役证据 | 按序列标识关联领用与机器记录及含并行使用的订单状态，核对所含部件。 | 件 | 每订单、状态时段或设备事件 | 研究期间及设备全寿命 | 实际场址、供应商或接收方端点 | 每参考流 | 可追溯版本、定时记录及匹配设备或计量覆盖 |
| cp_reference_monitor | grade_sequence | reference_monitor | 序列资产及使用和寿命记录 | 监视器型号与序列、选用监看模式与校准证据、可归属小时、所有用户寿命使用 | 关联资产台账、预约及实际监看记录，包括已计量状态的核查。 | 件 | 每订单、状态时段或设备事件 | 研究期间及设备全寿命 | 实际场址、供应商或接收方端点 | 每参考流 | 可追溯版本、定时记录及匹配设备或计量覆盖 |
| cp_display_colorimeter | grade_sequence | display_colorimeter | 序列资产及使用和寿命记录 | 仪器标识、配置、校准与校验时间戳、已知受益订单、全寿命测量使用 | 采用测头记录和经核实的预约及受益方日志，先分配实际公共校准再归一化。 | 件 | 每订单、状态时段或设备事件 | 研究期间及设备全寿命 | 实际场址、供应商或接收方端点 | 每参考流 | 可追溯版本、定时记录及匹配设备或计量覆盖 |
| cp_retired_reference_monitor | grade_sequence | retired_reference_monitor | 序列资产及使用和寿命记录 | 退役设备身份及净质量、寿命归属份额、路线与处理范围 | 匹配序列号或收集凭单及处理方数据集，与上游已覆盖寿命阶段核对。 | kg | 每订单、状态时段或设备事件 | 研究期间及设备全寿命 | 实际场址、供应商或接收方端点 | 每参考流 | 可追溯版本、定时记录及匹配设备或计量覆盖 |
| cp_render_electricity | finish_grade | render_electricity | 时段电表或系统运行记录 | 渲染任务标识、处理器或节点与场址、实测状态或时段功率、缓存和完整产出记录、重叠范围 | 关联导出及回放日志和计量，按所测订单时长或活跃资源使用分配节点负载。 | kWh | 每订单、状态时段或设备事件 | 直至两项完工事件的实际服务窗口 | 实际场址、供应商或接收方端点 | 每参考流 | 可追溯版本、定时记录及匹配设备或计量覆盖 |
| cp_receiving_electricity | finish_grade | receiving_electricity | 时段电表或系统运行记录 | 订单及媒体标识、端点场址、预览与签认活动、电表或实测状态时长、内含用能覆盖 | 将所需审看分钟与文件传输匹配经校准读数或实测设备状态功率。 | kWh | 每订单、状态时段或设备事件 | 直至两项完工事件的实际服务窗口 | 实际场址、供应商或接收方端点 | 每参考流 | 可追溯版本、定时记录及匹配设备或计量覆盖 |
| cp_dedicated_render_node | finish_grade | dedicated_render_node | 序列资产及使用和寿命记录 | 节点标识、硬件配置、订单驱动量、含预留的全用途寿命驱动量、独立供应范围 | 读取队列和资产记录，先核对所有权及资产边界再分配。 | 件 | 每订单、状态时段或设备事件 | 研究期间及设备全寿命 | 实际场址、供应商或接收方端点 | 每参考流 | 可追溯版本、定时记录及匹配设备或计量覆盖 |
| cp_local_staging_ssd | finish_grade | local_staging_ssd | 序列资产及使用和寿命记录 | 序列号、主机覆盖、配置字节及时间或写入量、匹配全用户寿命基准、资产退役 | 读取本地存储活动，并匹配资产型号与所测容量或磨损记录。 | 件 | 每订单、状态时段或设备事件 | 研究期间及设备全寿命 | 实际场址、供应商或接收方端点 | 每参考流 | 可追溯版本、定时记录及匹配设备或计量覆盖 |
| cp_temporary_grade_hosting | finish_grade | temporary_grade_hosting | 供应商活动及边界 | 服务层级、地区、活跃字节或配置容量、副本策略、时间、处理与传输边界 | 读取托管对象占用及订单支持时段，核实供应商覆盖至两个事件均完成。 | GB·h | 每订单、状态时段或设备事件 | 直至两项完工事件的实际服务窗口 | 实际场址、供应商或接收方端点 | 每参考流 | 可追溯版本、定时记录及匹配设备或计量覆盖 |
| cp_accepted_grade | finish_grade | accepted_grade | 与版本关联的经核实验收 | 合同标识、输入与锁定剪辑标识、调色需求、终版文件标识与哈希、质检字段、经核实的首次收讫和验收 | 将唯一调色任务匹配至获准观感及首次确定成功交付且实际验收的技术文件。 | 件 | 每订单、状态时段或设备事件 | 直至两项完工事件的实际服务窗口 | 实际场址、供应商或接收方端点 | 每参考流 | 可追溯版本、定时记录及匹配设备或计量覆盖 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_closed | 交换量和完成服务计数 | 对每项交换，同一研究组的已结量等于期初归属未结量加本期已记录活动减期末未结量，重开订单只对账一次。N 计已成功首次交付且最终验收的唯一合同、序列、目标组合。已结失败订单纳入活动且无件数。仅 N 为正数时将已结交换量除以 N。 | 唯一订单及活动标识、未结及已结台账、终版收讫与签认、失败 | 每验收服务件的可归属量 | peachykeen-jbl; ec-pef-allocation-2021 |
| c_energy | 计量或有依据的运行电量 | 按不重叠的场址、电路和时段累计实测 kWh。无时段电量时用实测状态 kW 乘所涉时长。父表仅扣除重叠时段与负载的子表电量。按有因果关系的同期全用户驱动量分配相关剩余。结清各组并将归属 kWh 除以 N。按需换算。 | 设备和公用设施仪表图、实际时段及适用时 kW、组台账及分配分母 | 每件服务 kWh | doe-metering-2010; nist-si-energy; ec-pef-allocation-2021 |
| c_assets | 实物资产供给及不重叠处理 | 对一项实际资产，用一件乘本组有记录用量再除同口径驱动下的全部用户寿命用量，然后除以 N。维护与更换仅按其实际寿命及独立清单范围归属。仅对质量型数据集按经核实的型号质量换算。需要单列处置时，以最终份额乘实测或有证据的处理净质量，并保留实际收集及处理证据。 | 资产型号与序列、受益份额及全寿命时间、容量或磨损量、处置记录与供应商覆盖 | 每件服务的设备件数及单独处理质量 | ec-pef-allocation-2021; blackmagic-colour |
| c_digital | 数据托管及传输池 | 按适用服务层级，将每个占用或配置的副本 GB 乘两项完工事件前的可追溯小时后累计。按一致口径换算字节，按实际路线累计含重试和必需流媒体的实传 GB。对各独立总量分别除以 N 归一化。采用匹配的供应商清单，或采用实测设施活动和有证据的物理分配。组合前核对设备身份及用电、托管、计算、网络和端点覆盖。 | 文件和副本记录、逐路线字节计数及端点边界、供应商覆盖及场址或区域 | 每件服务分别计 GB·h 及 GB | peachykeen-jbl; blackmagic-colour; ec-pef-allocation-2021 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_sequence | 序列锁定与适用性 | 追溯提交与终版的序列标识及版本。通过前后核对帧、镜头边界、时基及栅格确认剪辑不变。检查完整输出的渲染故障与影像一致性；画面内容仅随所委托色彩调整而变化。存在时披露轨道直通。 | 委托要求、导入及完工清单、解码终版质检与剪辑比较 |
| dq_colour | 参考监看与交付配置 | 使用已校准或近期核实且色域、传递函数和亮度适合约定目标的参考配置。标识校验日期和监视器设定、示波工具读数、变换及产出标签与信号范围、最终解码产出的有记录核查。消费级或远程审看屏幕可用于观感反馈，无法单独替代有记录的技术产出核查。 | 显示状态日志与校准证据、调色记录、示波工具及导出和解码检查 |
| dq_delivery | 审看及首次成功交付 | 记录授权视觉反馈、验收版本、时间及格式、实际终版收讫，以及校验和或经核实等效方式的完整性验证。观感签认基于代理文件时核对其与最终调色版的关联及最终文件技术合规。仅发布链接且无经核实收讫不足以判定。 | 获准意见、清单与哈希、已确认下载或客户收讫及验收 |
| dq_inventory | 代表性清单及敏感性 | 记录设备状态、测试日期、实际电表位置和功率覆盖、场址电网地区、全用户寿命及剩余量估计、托管及网络过程和角色的实际地点、直接废物和处理。在具实质性时，测试监视器使用与机房能耗、渲染与审看工作量、失败订单、寿命分配及供应商遗漏的敏感性。说明不可获得的供应商或等效数据。 | 关联证据的计量和设备台账、匹配数据集、已披露缺口及敏感性 |

## 9. 校验规则

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_scope | 声称可比单位 | 要求一件在所定义全分辨率色彩目标下对已套底实拍序列的经验收受托调色。核查镜头边界、帧顺序及产出栅格和帧节奏不变，且排除服务不归入该件。 | unsd-cpc3-colour; peachykeen-jbl; blackmagic-colour |
| v_full_gate | 候选订单跨版本或期间 | 仅在授权验收和最终调色版成功交付均完成后计一件。核对期初和期末未结台账，失败作业、预留待机、纠正和终版收讫只核算一次。暂存副本与预览版本不增加 N。 | peachykeen-jbl; blackmagic-colour; ec-pef-allocation-2021 |
| v_balance | 电表及覆盖对账 | 按覆盖时段和地点核对设备、父表和剩余用能。每项共享驱动量须具匹配单位及共同全部受益方分母。拒绝无证据的负剩余量、重复托管或端点用能及不可追溯排除。 | doe-metering-2010; ec-pef-allocation-2021 |
| v_supply | 设备或废物声明 | 核对各纳入资产的具体可归属使用及全部受益方寿命份额守恒。逐项核对重要废物或排放的实际去向、质量单位和内含处理排除。保留未解析流身份。 | ec-pef-allocation-2021 |
| v_compare | 比较或方法迁移 | 仅在剪辑时长、画面及处理配置、质量要求、审看、交付及资本品覆盖、地理与证据匹配时比较。对不同交付目标、编码或负载明确差异并审查其显著性。不得拿培训时长或案例文件大小作为归一化依据。 | peachykeen-jbl; blackmagic-colour; ebu-reference-monitor; ec-pef-allocation-2021 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 受托锁定数字实拍序列调色候选单元过程或相宜聚合清单 |
| downstream_use | 作为需要可比经验收调色服务的后期制作模型投入 |
| allowed_use | 相同服务范围、功能参考量、画面配置、目标及可比数据质量 |
| excluded_use | 未分配的共用剪辑或企业间接负荷、改变剪辑的调色、数字修复、仅传输或分发的媒体 |
| required_metadata | 参考限定、角色、能耗及设备边界、供应商和接收方覆盖、质检与终版收讫、同范围分母 |
| required_quality_disclosure | 未结和失败活动结转、数据代表性、敏感性、未满足的数据和身份依据 |
| update_trigger | 锁定序列或入选服务截止变化、色彩或显示配置、实际场址、数据服务、资产安排或用电变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-colour | official_guidance | [联合国统计司 CPC 3.0 解释性说明，PDF 第 523 页，96131–96134](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 电子色彩调整分支，区别剪辑、转制、数字修复和特效。 |
| peachykeen-jbl | literature | [Peachy Keen Colour《JBL Quantum Guide Play Case Study》，2024 年 5 月 13 日，Process 至 Results](https://peachykeencolour.com.au/jbl-quantum-guide-play-case-study/) | 调色供应商记录客户预约、提交的已套底媒体、独立调色、预览、反馈和终版上传。未记录下载收讫、显示及色彩规格、功率或清单定量数据。 |
| blackmagic-colour | handbook | [Blackmagic Design《The Colorist Guide to DaVinci Resolve 20》，PDF 第 71、95、197、445、449 及 470 页](https://documents.blackmagicdesign.com/UserManuals/DaVinci-Resolve-20-Colorist-Guide.pdf) | 色彩连续性、示波检查、输入与工作及产出目标区分、远程审看与渲染导出。软件实例不规定硬件、用电或验收格式。 |
| ebu-reference-monitor | standard | [欧洲广播联盟 Tech 3320 v4.1，§§1.1、2.1，第 8 及 21 页](https://tech.ebu.ch/docs/tech/tech3320v4_1.pdf) | 用于关键画面判断的专业参考监视器用途。引用技术原则和独立显示状态，不推断符合 EBU、具体项目目标或用电量。 |
| ec-pef-allocation-2021 | official_guidance | [欧盟委员会建议 (EU) 2021/2279，更正版附件 I §§3.2.1、4.4.4 和 4.5，PDF 第 32、59 和 87 页](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230) | 适配功能单位、相关资本品以及细分和物理归属。不提供供应商、强度或调色专用分配系数。 |
| doe-metering-2010 | official_guidance | [美国能源部 FEMP《运行维护最佳实践指南 3.0 版》，第 8 章 §§8.4.5、8.5.1 及 8.8](https://www1.eere.energy.gov/femp/pdfs/OM_8.pdf) | 仪表规划和计量层级。适配范围区分与计量时段，无参考显示器或设备功率及本地与供应商负载假设。 |
| nist-si-energy | standard | [美国国家标准与技术研究院 SP 811 附录 B.9，Energy 中千瓦时至兆焦](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9) | 仅用于 1 kWh 转 3.6 MJ 的物理单位换算。 |
