---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.transfers-and-duplication-of-masters-services
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---
# VHS 录像带转制数字保存母版服务

## 1. 范围与适用性

本规则适用于受托将已录制的模拟 VHS 盒式录像带中约定的录制区段转制为一个经接收方验收的数字保存母版包。服务方播放实体录像带，按约定的源时序将可恢复的视频与音频数字化，写入未压缩或数学无损视频与无损音频，核验并交付母版包。至少须保留约定范围内可恢复的节目区段、原生时间结构及已录制音轨。转制前约定载体缺陷的允许处理方式，验收时披露无法恢复的信号和采集偏差。记录信号稳定与保真采集所需的时基校正器及信号设置。排除创意剪辑、节目重组、升分辨率、面向新放映方式的重定时、调色、数字图像修复及新原创视听作品的制作（unsd-cpc3-vhs-transfer；bavc-vhs-transfer；cci-vhs-bulletin）。

本规则拟采用 CPC 3.0 96132 保存格式转制分支的较窄范围。排除其他源载体、转制到模拟录像带或视频光盘、仅有有损采集或输出的转制、成批复制、独立存储、访问副本制作或分发、观众使用以及权利交易。对这些活动共享的实体资源分别识别并分摊。爱沙尼亚国家档案馆记录了实际受托 VHS 转制、供应商质检、文件交付与接收方复核及随后单独开展的接收方剪辑。该档案项目未公开编码，无法据此确认其满足本规则的保存母版包要求。BAVC 记录了 NTSC VHS 的入选服务路线，加拿大文物保护研究所（CCI）描述了转制设备和流程。来源支持作业过程，本规则要求现场采集定量数据（rahvusarhiiv-vhs-project；bavc-vhs-transfer；cci-vhs-bulletin）。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.transfers-and-duplication-of-masters-services |
| classification_refs | CPC 3.0 96132，较窄映射 |
| covered_products | 受托将模拟 VHS 转制为未压缩或无损的文件式保存母版 |
| excluded_products | 其他载体、有损采集、创意后期、视听原创作品、独立存储、成批复制和分发 |
| representative_product | 将提交的一盒模拟 VHS 中约定录制区段转制为一个经验收的保存母版包 |
| production_route | 录像带检查和准备、VHS 实时回放与数字化、母版文件写入、核验及首次交付 |
| market_state | 约定的服务完成并由委托方或经授权的档案机构验收 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 将一盒已录制 VHS 的完整约定区段受托转制为一个经验收的未压缩或无损数字保存母版包，附清单和转制日志 |
| How much | 一盒源带约定区段的一件经验收转制服务 |
| How well | 识别实际源电视制式和回放模式。记录约定的源时间顺序、捕获栅格和时间结构、视频与音频格式和精度、音轨范围、已批准例外、完整性检查和交付校验和匹配。 |
| How long or cycle | 从实体源带项目发运或首次项目准备中较早者起，直至首次成功交付与合同验收均完成。分别记录节目分钟数及实际服务历时。 |
| reference_flow_link | `accepted_transfer` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 经验收的 VHS 保存母版转制服务 |
| 参考流属性 | 件数（01846770-4cfe-4a25-8ad9-919d8d378345） |
| 参考单位组 | 件数单位组（5beb6eed-33a9-47b8-9ede-1dfe8f679159） |
| 参考单位 | 件 |
| 必需限定信息 | 经核实的源带标识或可追溯编码与录制区段; 源电视制式与回放模式; 已批准的录制分钟数与实际交付分钟数; 视频编码与封装及栅格、时间结构和样本精度; 音频编码与采样率、位深及声道覆盖; 信号缺陷与经批准的例外; 核验与首次成功交付及验收记录; 场址与服务时间窗口及交付方式 |

记录约定的起止标记或完整录制范围规范、源带到母版包的对应清单，以及委托方授权的任何范围变更。母版拆分为多个文件、增加校验和附属文件或重采部分片段均不增加服务数。同一订单多盒符合条件的录像带分别在验收时计数。被拒收或无法读取且无经验收区段的订单不产生参考产出。不得默默缩减委托区段以适应可恢复长度。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_service | 经验收的转制服务 | 件数 | 件 | 按符合条件的源带及约定区段验收计一次。节目分钟数、文件数、交付副本数和录像机占用时长独立描述。 |
| m_electricity | 计量外购电力 | 能量 | kWh | 采用实测时段电量或按状态匹配的实测 kW 与小时数。仅为适配能量单位数据集而换算，1 kWh = 3.6 MJ（nist-si-energy）。 |
| m_hardware | 逐台跟踪的实体设备 | 件数 | 件 | 按具体型号及可更换部件的全使用寿命中实际使用量分配分数件。仅当底层数据集要求 kg 时，使用实测或对应型号有记录的质量。 |
| m_mass | 材料、包装和报废流 | 质量 | kg | 分材料称量，或按实际件数及经核实单件质量求得。不得以时长、文件大小或价格推算质量。 |
| m_transport | 指定载体运输服务 | 质量距离 | t·km | 按运输方式及路段使用分配后的托运货物毛吨数和载货公里。 |
| m_hosting | 采购临时存储服务 | 信息时间 | GB·h | 按服务层级及副本基准，累计占用或预留字节与历时的乘积。声明 1 GB = 10^9 字节。 |
| m_network | 采购网络传输服务 | 信息量 | GB | 使用所选路径、方向及端点边界的实际传输字节。声明 1 GB = 10^9 字节。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 存量委托方 VHS 录像带及其约定录制区段、委托文件与采集和验收规范 |
| starting_condition_role | 委托时的起始条件。追溯为本次转制更早发生的专用准备和实体运输，既有录制内容及委托方源带制造的全寿命负荷随存量载体带入且不分配给服务。 |
| product_classification_scope | CPC 3.0 96132 保存格式转制中，限于模拟 VHS 至未压缩或无损数据文件母版的保真服务 |
| recursive_input_rule | 按证据链接电力、实体材料、设备制造和退役份额、运输及采购服务。避免在现场和供应商之间重复链接上游过程。 |
| upstream_dataset_requirement | 对电力匹配地点和时段，对资产匹配型号和寿命边界，对运输匹配方式和路线，对托管工作匹配等级、地理、覆盖及时间。记录未匹配投入和缺失的供应商条款。 |
| disclosure | 记录起点、成功交付、验收、实际场址、实测模式、数据缺口、源带保管、包装与交付物、委托方复核及已剔除或分摊的捆绑工作。 |

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_start | 源带保管和准备 | 纳入项目专用的载体识别、检查、安全日常准备、录像机配置和校准、失败作业、候转存放及到转制点的录像带运输份额，付款主体不改变边界。记录委托方清单已列的源带运输。进场与返还的是委托方拥有的同一借用载体，以保管交接记录追踪。 | bavc-vhs-transfer; cci-vhs-bulletin; rahvusarhiiv-vhs-project |
| b_capture | 信号转制 | 纳入 VHS 读取、为保真转制需要的时基稳定、模数转换、音频采集、文件编码和写入、值守信号监控、格式和校验和核验及订单相关重采或重新编码。对覆盖活动记录用电、材料、空间支持、设备和废物。 | bavc-vhs-transfer; cci-vhs-bulletin; ec-pef-allocation-2021 |
| b_stop | 母版核验及交付 | 纳入暂存与项目备用副本、成功交付给委托方、交付重试、接收端完整性与验收复核及支持，直至首次成功交付与实际验收中的较晚时点。合同要求返还源带或交实体母版载体作为完工条件时，纳入其至首个约定目的地的包装和运输，并以收讫作为交付完成条件。后续档案库留存、迁移、访问索引和用户回放属下游。 | bavc-vhs-transfer; cci-vhs-bulletin; rahvusarhiiv-vhs-project |
| b_site | 多供应商或多场址 | 记录转制、载体保管、质检、网络、接收和设备的场址边界。提供转制实际所需的访客或技术人员差旅和空间公用设施应纳入。实体交付或供应商工作产生不同投入时，按已证实的流逐一建模。披露不可获得或经筛选的负荷及显著性依据。 | rahvusarhiiv-vhs-project; ec-pef-allocation-2021; doe-metering-2010 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| prepare_source | 接收并准备 VHS 源带 | required | 每盒符合条件的源带，包括应归属本批次的失败检查或准备 | 保管、准备、设备就绪和物流 | 每参考流归属的准备 |
| capture_signal | 回放、数字化并写入源信号 | required | 所有 VHS 读取、值守实时采集、重试及最终母版编码 | 信号链与文件制作 | 每参考流归属的采集 |
| verify_master | 核验并暂存母版包 | required | 每个成功的母版及范围内订单对废弃版本所做的核验 | 复核、纠正、暂存和清点 | 每参考流归属的核验 |
| deliver_master | 完成交付和验收 | required | 首次成功交付与实际验收，含作为合同完工条件的载体返还 | 交付及参考服务产出 | accepted_transfer |


### 过程：接收并准备 VHS 源带（`prepare_source`）

#### 输入

##### 产品流

###### 源带公路货运（`incoming_road_freight`）

对送源带至实验室或按合同返还源带的外包公路路段，无论付款主体，按实际路线纳入一次托运毛重份额。其他运输方式或自营车队燃料单建卡片。

- 选定流：货运车辆运输 VHS 录像带
- 流属性/单位：质量距离 / t·km
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_incoming_road_freight`
- 来源：rahvusarhiiv-vhs-project

###### 准备电力（`preparation_electricity`）

计量设备检查、安全清洁、就绪测试及分配后的准备空间支持。此处登记的录像机测试从采集时段中剔除。

- 选定流：VHS 准备外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_preparation_electricity`
- 来源：bavc-vhs-transfer; doe-metering-2010; nist-si-energy

###### 聚酯磁头清洁拭子（`cleaning_swab`）

仅在录像机获准的磁头清洁流程实际使用此类拭子时纳入。对实际替代材料或获准清洗液分别辨识。本交换不授权对磁带直接使用。

- 选定流：无绒聚酯磁头清洁拭子
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_cleaning_swab`
- 来源：bavc-vhs-transfer; cci-vhs-bulletin

###### 瓦楞纸运输箱（`shipping_carton`）

记录运输客户源带及合同交付介质所用纸箱。可复用纸箱的供给和退役按全部实际或有记录的使用次数分摊，其他包装组件分别识别。

- 选定流：VHS 运输用瓦楞纸箱
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_shipping_carton`
- 来源：rahvusarhiiv-vhs-project; ec-pef-allocation-2021

#### 输出

##### 废物流

###### 废聚酯磁头清洁拭子（`spent_cleaning_swab`）

产生用过的拭子时记录并归入实际处理。其他清洁废物按具体材料和去向报告。

- 选定流：用过的无绒聚酯清洁拭子
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_spent_cleaning_swab`
- 来源：cci-vhs-bulletin; ec-pef-allocation-2021

### 过程：回放、数字化并写入源信号（`capture_signal`）

#### 输入

##### 产品流

###### 采集电力（`capture_electricity`）

纳入采集期间录像机、实际用到的时基校正器、转换器、监视设备、采集计算机、编码、写入及归属公用设施。预览、为订单预留的待机、弃用作业与重采在本过程时段内均计入。

- 选定流：信号采集外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_capture_electricity`
- 来源：bavc-vhs-transfer; cci-vhs-bulletin; doe-metering-2010; nist-si-energy

###### VHS 录像机（`vhs_deck`）

按型号与序列记录投入回放的设备。按准备、回放及可归属质检使用量分摊设备制造、可归属维修及退役的寿命份额。本流不包含源 VHS 带制造。

- 选定流：VHS 盒式录像带播放机
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_vhs_deck`
- 来源：bavc-vhs-transfer; cci-vhs-bulletin; ec-pef-allocation-2021

###### 独立时基校正器（`time_base_corrector`）

仅在转制信号链使用单独建清单的设备时计入。母设备数据集已覆盖的集成稳定设备随母设备核算。

- 选定流：独立视频时基校正器
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_time_base_corrector`
- 来源：bavc-vhs-transfer; cci-vhs-bulletin; ec-pef-allocation-2021

###### 模拟视频采集卡（`adc_card`）

仅当采集卡独立建清单且主机资产数据集未覆盖时归属份额。实际使用其他实体转换设备时独立记录其投入。

- 选定流：模拟到数字的视频采集卡
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_adc_card`
- 来源：cci-vhs-bulletin; ec-pef-allocation-2021

###### 采集工作站（`capture_workstation`）

使用工作站实际寿命并划分并行用途。同一工作站亦核验文件时，相应时长在此资产台账只列一次。实质性独立质检工作站与显示器分别建流。

- 选定流：视频采集编码工作站
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_capture_workstation`
- 来源：cci-vhs-bulletin; ec-pef-allocation-2021

### 过程：核验并暂存母版包（`verify_master`）

#### 输入

##### 产品流

###### 核验与暂存电力（`verification_electricity`）

计量本地质检处理、二次读取、纠正核验、生成校验和及暂存写入、保留和读取的电力。与已计量的采集电路分开时段，剔除已建模的供应商打包用能。

- 选定流：母版核验外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_verification_electricity`
- 来源：bavc-vhs-transfer; cci-vhs-bulletin; doe-metering-2010; nist-si-energy

###### 暂存机械硬盘（`staging_drive`）

对单独跟踪的本地硬盘纳入按容量使用分配的全寿命制造和退役份额，可证实的额外磨损另采吞吐驱动量。按实际介质建模，采用固态硬盘或 LTO 磁带时分别建流。已包含在主机或供应商模型的驱动器在对应模型对账。

- 选定流：用于暂存 VHS 保存母版的内置机械硬盘
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_staging_drive`
- 来源：cci-vhs-bulletin; ec-pef-allocation-2021

###### 供应商临时文件托管（`temporary_hosting`）

将购买的暂存计至成功交付和验收均完成。按供应商容量及数据集口径纳入副本，识别计费容量是否已包含。链接前对账能耗、存储资产及传输覆盖范围。

- 选定流：采购 VHS 保存母版临时存储服务
- 流属性/单位：信息时间 / GB·h
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_temporary_hosting`
- 来源：bavc-vhs-transfer; cci-vhs-bulletin; ec-pef-allocation-2021

### 过程：完成交付和验收（`deliver_master`）

#### 输入

##### 产品流

###### 交付验收电力（`handoff_electricity`）

计量可归属发送、首次成功复制、接收端完整性复核及两项完工条件前的重交付能耗。本地能耗只计一次，且在采购网络或托管不含该端点时分别核算。

- 选定流：母版交付及验收外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_handoff_electricity`
- 来源：bavc-vhs-transfer; rahvusarhiiv-vhs-project; doe-metering-2010; nist-si-energy

###### 母版传输服务（`master_transmission`）

纳入首次交付实际字节及服务范围内的失败尝试和必要纠正。匹配底层数据集的路径及覆盖。文件体量不直接确定电力。

- 选定流：采购 VHS 保存母版网络传输服务
- 流属性/单位：信息量 / GB
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_master_transmission`
- 来源：bavc-vhs-transfer; rahvusarhiiv-vhs-project; ec-pef-allocation-2021

###### 实体母版交付固态硬盘（`delivery_ssd`）

母版包随件提供新固态硬盘时纳入交付可归属的实际件数。可复用运输盘按有证据的全寿命使用分配。未提供则无此流量。其他实际介质独立建卡。

- 选定流：交付 VHS 母版随件提供的外置固态硬盘
- 流属性/单位：件数 / 件
- 数量规则：每参考流的可归属实测或计算交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_delivery_ssd`
- 来源：cci-vhs-bulletin; ec-pef-allocation-2021

#### 输出

##### 产品流

###### 经验收的 VHS 保存母版转制（`accepted_transfer`）

凭首次成功交付与验收均完成的证据，每件合格服务计一。清单、录制载体与组成母版文件用于描述服务。

- 选定流：经验收的 VHS 保存母版转制服务
- 流属性/单位：件数 / 件
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_accepted_transfer`
- 来源：unsd-cpc3-vhs-transfer; bavc-vhs-transfer; rahvusarhiiv-vhs-project

## 7. 分配与共产品处理

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_direct | 专用或独立计量作业 | 先细分工单，将设备状态、计量能耗、耗材、包装及货运归到相应源带、失败作业或单独委托产出。设备有多项功能时以时间戳及作业、订单标识对账。 | ec-pef-allocation-2021; doe-metering-2010; bavc-vhs-transfer |
| a_shared_batch | 批次共享设备或空间支持 | 共享实物池对录像机及采集使用实测逐通道用量或服务特定占用分钟，对计算用工作站活动量，对设施支持用可归属分区面积小时或实测负荷。分母包括同一池时间窗口内全部受益作业的同一驱动量，包括其他订单和捆绑活动。父表仅分配重叠覆盖范围的剩余量。 | ec-pef-allocation-2021; doe-metering-2010 |
| a_life | 共享实体资产 | 单项资产的制造、符合条件的维修及退役分配到其有证据的全部使用寿命，覆盖所有订单及非 VHS 用途，并追踪可归属维护。录像机及采集硬件采用设备占用小时，预留暂存空间采用容量时间。明确跟踪队列空闲、共同磨损或未分配容量，按引起其配置的使用对账分配。磨损或更新决定部件寿命时，用证据支持的该部件驱动量和同口径全用途寿命分母。仍在使用的资产应记录已分配份额、剩余配置用量、剩余寿命估计与不确定性。资产退役时核对制造、维修和处理边界，并按实际使用调整寿命驱动量。每项纳入的全寿命负荷在所有时段及使用方的累计份额须等于一。 | cci-vhs-bulletin; ec-pef-allocation-2021 |
| a_failed | 转制失败或订单被拒收 | 先将准备、失败作业、重采、核验与重交付归至相应订单，再统计验收服务。具代表性的同质组将最终失败订单的可归属负荷纳入已关闭组分子。独立失败订单披露实际负荷，无验收产出时不报告归一化服务。按订单标识核对期初与期末未结工作，将每个未结订单的累计活动只结转一次至其最终验收或最终失败的组。未结订单不进已关闭组分子或 N。已计数订单重开时，先冲回原件数及对应归属量，结案时重新登记其全部活动。 | bavc-vhs-transfer; cci-vhs-bulletin; ec-pef-allocation-2021 |
| a_bundle | 捆绑剪辑、访问副本或完工后存储 | 细分产出为独立排除服务的工作。仍不可分的实体工作按各资源池的实测处理器时间、存储容量时间或传输字节等物理关系分配。其他关系仅在具备证据、记录敏感性且通过独立审阅时使用。转制日志、验收复核和母版包必需附属文件属于同一件服务。 | bavc-vhs-transfer; cci-vhs-bulletin; ec-pef-allocation-2021 |
| a_provider | 分包商、托管商、承运商、接入网或客户 | 取得作业图，为每项活动指定一个清单责任方。捆绑供应商数据集对其覆盖的地理、设备、能耗、交付及退役内容只链接一次。确认未覆盖的流才另录为前景交换。重要的未知供应商覆盖记为缺口，可辩护时给出有边界的估计与敏感性。 | rahvusarhiiv-vhs-project; ec-pef-allocation-2021; doe-metering-2010 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议


| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_incoming_road_freight | prepare_source | incoming_road_freight | 托运及路线记录 | 逐盒毛重、运输路段、载货公里及承运分配份额 | 采集带有订单及时段关联的实际原始记录 | t·km | 每订单、批次或资产事件 | 至两项完工事件的订单覆盖时段 | 实际供应商或接收端及路段 | 每参考流 | 按适用性提供可校准或对账的关联标识原始记录 |
| cp_preparation_electricity | prepare_source | preparation_electricity | 准备时段电表 | 电路及电表、时间戳、状态、实测 kWh 或匹配的 kW 和 h、空间分摊 | 用时段子表或分状态实测负荷；核对父子表 | kWh | 每订单、批次或资产事件 | 至两项完工事件的订单覆盖时段 | 实际供应实验室、场址或托管设备 | 每参考流 | 按适用性提供可校准或对账的关联标识原始记录 |
| cp_cleaning_swab | prepare_source | cleaning_swab | 耗材领用记录 | 实际材料和数量、所测或有记录的单件质量、批次领用 | 采集带有订单及时段关联的实际原始记录 | kg | 每订单、批次或资产事件 | 至两项完工事件的订单覆盖时段 | 实际供应实验室、场址或托管设备 | 每参考流 | 按适用性提供可校准或对账的关联标识原始记录 |
| cp_shipping_carton | prepare_source | shipping_carton | 包装记录 | 材料、部件质量、载体所有权、实测或经证实总使用次数 | 采集带有订单及时段关联的实际原始记录 | kg | 每订单、批次或资产事件 | 至两项完工事件的订单覆盖时段 | 实际供应商或接收端及路段 | 每参考流 | 按适用性提供可校准或对账的关联标识原始记录 |
| cp_spent_cleaning_swab | prepare_source | spent_cleaning_swab | 废物收集记录 | 实际废物质量、可能的污染情况、收集目的地及处理路线 | 采集带有订单及时段关联的实际原始记录 | kg | 每订单、批次或资产事件 | 至两项完工事件的订单覆盖时段 | 实际供应实验室、场址或托管设备 | 每参考流 | 按适用性提供可校准或对账的关联标识原始记录 |
| cp_capture_electricity | capture_signal | capture_electricity | 采集设备电表 | 设备及电表标识、状态时长、kWh 或匹配 kW 和 h、实际尝试次数、支持分摊 | 用时段子表或分状态实测负荷；核对父子表 | kWh | 每订单、批次或资产事件 | 至两项完工事件的订单覆盖时段 | 实际供应实验室、场址或托管设备 | 每参考流 | 按适用性提供可校准或对账的关联标识原始记录 |
| cp_vhs_deck | capture_signal | vhs_deck | 序列设备与使用台账 | 设备标识和型号、准备与回放时长、全寿命占用、翻修与退役证据 | 采集带有订单及时段关联的实际原始记录 | 件 | 每订单、批次或资产事件 | 研究期间及全用途寿命 | 实际供应实验室、场址或托管设备 | 每参考流 | 按适用性提供可校准或对账的关联标识原始记录 |
| cp_time_base_corrector | capture_signal | time_base_corrector | 序列设备与使用台账 | 型号与序列、信号链配置、订单及全寿命占用小时 | 采集带有订单及时段关联的实际原始记录 | 件 | 每订单、批次或资产事件 | 研究期间及全用途寿命 | 实际供应实验室、场址或托管设备 | 每参考流 | 按适用性提供可校准或对账的关联标识原始记录 |
| cp_adc_card | capture_signal | adc_card | 采集设备台账 | 转换器型号与集成方式、订单和全寿命占用、部件覆盖证据 | 采集带有订单及时段关联的实际原始记录 | 件 | 每订单、批次或资产事件 | 研究期间及全用途寿命 | 实际供应实验室、场址或托管设备 | 每参考流 | 按适用性提供可校准或对账的关联标识原始记录 |
| cp_capture_workstation | capture_signal | capture_workstation | 工作站使用与资产记录 | 型号与资产标识、所有用途寿命、已分配配置、采集、编码及质检使用 | 采集带有订单及时段关联的实际原始记录 | 件 | 每订单、批次或资产事件 | 研究期间及全用途寿命 | 实际供应实验室、场址或托管设备 | 每参考流 | 按适用性提供可校准或对账的关联标识原始记录 |
| cp_verification_electricity | verify_master | verification_electricity | 核验电表及作业文件 | 新增读取核验写入及本地暂存状态、电表、时间戳、公用设施份额 | 用时段子表或分状态实测负荷；核对父子表 | kWh | 每订单、批次或资产事件 | 至两项完工事件的订单覆盖时段 | 实际供应实验室、场址或托管设备 | 每参考流 | 按适用性提供可校准或对账的关联标识原始记录 |
| cp_staging_drive | verify_master | staging_drive | 暂存资产与容量记录 | 硬盘型号及序列、服务器数据集是否包含、订单字节小时、全寿命使用量 | 采集带有订单及时段关联的实际原始记录 | 件 | 每订单、批次或资产事件 | 研究期间及全用途寿命 | 实际供应实验室、场址或托管设备 | 每参考流 | 按适用性提供可校准或对账的关联标识原始记录 |
| cp_temporary_hosting | verify_master | temporary_hosting | 供应商占用与覆盖记录 | 服务层级、地区、实际占用及副本、小时数、计量和覆盖条款 | 导出占用并按计费容量核对供应商覆盖 | GB·h | 每订单、批次或资产事件 | 至两项完工事件的订单覆盖时段 | 实际供应实验室、场址或托管设备 | 每参考流 | 按适用性提供可校准或对账的关联标识原始记录 |
| cp_handoff_electricity | deliver_master | handoff_electricity | 交付验收电表记录 | 发送及接收场址和设备、时间戳、kWh 或 kW 与 h、已核实端点范围 | 用时段子表或分状态实测负荷；核对父子表 | kWh | 每订单、批次或资产事件 | 至两项完工事件的订单覆盖时段 | 实际供应商或接收端及路段 | 每参考流 | 按适用性提供可校准或对账的关联标识原始记录 |
| cp_master_transmission | deliver_master | master_transmission | 网络计量及供应商边界 | 方向、传输字节及重试、路径地区、纳入端点与存储作业 | 读取路线计量器和供应商传输日志 | GB | 每订单、批次或资产事件 | 至两项完工事件的订单覆盖时段 | 实际供应商或接收端及路段 | 每参考流 | 按适用性提供可校准或对账的关联标识原始记录 |
| cp_delivery_ssd | deliver_master | delivery_ssd | 交付清单及介质领用记录 | 设备型号及件数、交付客户或返还、领用记录或完整复用次数 | 采集带有订单及时段关联的实际原始记录 | 件 | 每订单、批次或资产事件 | 至两项完工事件的订单覆盖时段 | 实际供应实验室、场址或托管设备 | 每参考流 | 按适用性提供可校准或对账的关联标识原始记录 |
| cp_accepted_transfer | deliver_master | accepted_transfer | 验收及交付记录 | 源带与区段标识、母版包清单、质检与固化检查、首次成功交付及验收日期 | 用验收及交付证据核对唯一标识 | 件 | 每订单、批次或资产事件 | 订单与完工日期 | 实际供应商或接收端及路段 | 每参考流 | 按适用性提供可校准或对账的关联标识原始记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_output | 经验收组 | N 对已记录首次成功交付和实际验收的每一合格委托源带及区段只计一次。按唯一订单与区段标识及活动标识连接期初台账和新增活动。按期计算时，已结组分子为期初累计活动加本期活动减期末累计活动，对重开的原验收订单调整只对账一次。最终失败订单纳入相同同质组的分子，仅 N 为正数时除以 N。 | 源带台账、唯一母版包、期初期末未结工作台账、批次与拒收对照、交付与验收记录 | 经验收服务件数及归一化交换 | unsd-cpc3-vhs-transfer; bavc-vhs-transfer |
| c_power | 直接及共享用电 | 累计实测时段 kWh 或不交叠实测状态 kW 乘小时。仅对匹配的线路及时间段从父表扣覆盖子表电量。对相关剩余量按全部受益方同一驱动量分配并核对父子表总量。归属 kWh 除以 N，仅按需换算 MJ。 | 电表层级、含失败和待机的不交叠状态时段、实际电表位置、驱动量台账 | 每件 kWh | doe-metering-2010; nist-si-energy |
| c_asset | 特定设备或复用载体 | 资产 j 用一件乘组内驱动量除以同单位全用途全寿命驱动量，再除以 N。仅在链接质量型数据集时乘独立证实的单件质量。独立跟踪的零部件与已合并的设备寿命不得重复。仅链接数据集未覆盖时另录退役处理。 | 序列台账、其他用途、预计剩余用量及不确定性或观察退役、适用时型号质量、供应商系统边界 | 每件服务分数设备件数或有证据的换算质量 | ec-pef-allocation-2021; cci-vhs-bulletin |
| c_ship | 具体货运路线与包装组件 | 对每条采购路段，将分配后毛吨数乘载货路线公里并除以 N。承运数据已覆盖燃料及车辆资产时不再链接相同负荷。不同包装材料的质量按实测组件质量及发放和回收记录计算，返还复用包装按全寿命份额分配。 | 路段及方式、发运及返还质量、实际包装组件使用、供应商覆盖 | 每件的 t·km 及各组件 kg，分别建流 | rahvusarhiiv-vhs-project; ec-pef-allocation-2021 |
| c_data | 暂存及传输 | 按托管方公布的容量口径，在覆盖窗口内累计各暂存副本实际 GB 与留存小时的乘积。按必要传输及重试累计跨越所述网络边界实际 GB。各总量分别除以 N。链接匹配的供应商清单，或根据所测设施和负荷分配推导电量。不得双计或使用通用 GB 转 kWh 系数。 | 对象及副本、字节和时间台账、路径端点、供应商实测覆盖 | 每件的 GB·h 及 GB，分别建流 | bavc-vhs-transfer; cci-vhs-bulletin; rahvusarhiiv-vhs-project; ec-pef-allocation-2021 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_trace | 可比较服务 | 须有签署范围或可核实等效文件及源带标识、合同变更、恢复例外、确切母版格式与时长。仅在源带状态、信号制式、约定区段及目标保真度匹配时比较，区分验收分钟与采集时长。 | 合同或工单、源带和文件清单、作业质检记录 |
| dq_fidelity | 验收 | 核验包内可解码性、约定栅格和场序、音频声道、区段完整、信号及时序缺陷和文件固化。按约定验收标准核查丢帧或重复帧，区分源带缺陷与转制故障。注明算法并比对收发校验和，记录所接受的源带局限及重交付。 | 回放及格式质检、校验和清单、接收方确认和验收 |
| dq_resource | 前景数据 | 给出实际场址、期间、计量电路、仪表有效性、作业状态时长、实际硬件型号及运行、制造和处置范围是否重叠。跟踪采购服务覆盖、证据质量与原始数据缺口。不预设设备用电、带长、机器质量、寿命、文件大小或通用清单范围。 | 定时记录、采购条款、计量覆盖与含不确定性的资产历程 |
| dq_gaps | 不确定性与代表性 | 在具实质性时检验重放次数、专用和共享设施用电、电力来源、设备寿命及托管和货运覆盖的变化。识别较新设备和翻修设备、有限的源带总体及例外。披露未解析流和未测量负荷及其对预期用途的影响。 | 敏感性记录、设备记录、代表性边界及数据集限制 |

## 9. 校验规则

| rule_id | 条件 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_ref | 声称有归一化数据集 | 每源带及符合条件的约定区段仅计一件可追溯经验收服务。确认申明的可恢复原生时序和保存编码、每一产出和源带的映射且最终 N 为正数。重播、失败作业、逻辑副本和文件数量不得扩大 N。 | unsd-cpc3-vhs-transfer; bavc-vhs-transfer; cci-vhs-bulletin |
| v_cutoff | 完工或多组织参与 | 核对准备起点、首次成功交付、实际验收、合同返还运输及独立的客户剪辑。支持计至两个条件均满足并追踪交付失败。排除所述转制以外的格式改变或档案工作。 | bavc-vhs-transfer; rahvusarhiiv-vhs-project; cci-vhs-bulletin |
| v_balance | 电表、载体或供应商重叠 | 核对各地仪表时段与已分配剩余量、发收两端匹配货运记录和供应商覆盖。拒绝未核实纠正的覆盖重叠及负剩余量。核对时长及其他驱动量的分子与全部受益方分母口径一致。 | doe-metering-2010; ec-pef-allocation-2021; rahvusarhiiv-vhs-project |
| v_life | 硬件、材料或下游处理 | 核对每一实际设备或交换单一身份、观测或有记录的寿命范围、无集成资产重复及正确实物量和可能的处理链接。记录不匹配流，不猜测 UUID。 | ec-pef-allocation-2021; cci-vhs-bulletin |
| v_qual | 声称比较或替代 | 须匹配重要源带与信号差异、采集区段与质量、保存格式类别、验收前包含工作、地理及数据质量。对所声称的任何代理显式审查。 | bavc-vhs-transfer; cci-vhs-bulletin; ec-pef-allocation-2021 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 受托 VHS 保存母版转制候选单元过程或等效聚合 |
| downstream_use | 需符合条件档案数字化服务时作为投入 |
| allowed_use | 载体、信号和质量范围及边界一致且有验收证据 |
| excluded_use | VHS 制造、自营原创作品、仅有损访问版转制、视听剪辑、验收与首次成功交付均完成后的档案存储及分发 |
| required_metadata | 参考限定信息、场址与期间、仪表边界、所选设备型号、载体及供应商覆盖、截止记录 |
| required_quality_disclosure | 失败作业、处理及供应商范围、数据缺口、分配总量及使用份额、敏感性和未匹配流 UUID |
| update_trigger | 采集信号链、目标格式、经验收区段范围、交付及存储覆盖、设备或能耗基准变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-vhs-transfer | official_guidance | [联合国统计司《中央产品分类 3.0 版》解释性说明，第 523 页，96131–96133](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 保存格式转制及相邻剪辑、调色类别；无运作定量数据。 |
| bavc-vhs-transfer | extension_guidance | [BAVC Media《Preservation》，Transfer Services、Video Formats、At Transfer 与 On Delivery](https://www.bavc.org/programs/preservation/) | 服务商的 NTSC VHS 业务、实时值守采集、无损或未压缩文件、独立质检与交付证据。无默认功率、材料投入或正式客户验收条款。 |
| cci-vhs-bulletin | official_guidance | [加拿大文物保护研究所《技术公告 31》，Digitization Set-up Three、图 19–20、Backups, Masters, Edited Masters and Access Files 及附录 A Video Head Clog](https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/technical-bulletins/digitization-vhs-video-tapes.html) | VHS 信号链、压缩选项、首份母版与剪辑或访问版本、设备维护。实例并非通用数量或要求。 |
| rahvusarhiiv-vhs-project | official_guidance | [爱沙尼亚国家档案馆《Riigikogu istungite videosalvestised 1999–2012 VHSidel》，委托、实体运输及交付前后复核段落](https://www.ra.ee/projektid-ja-koostoo/kultuuriparandi-digiteerimine/riigikogu-istungite-videosalvestised-1999-2012-vhsidel/) | 实际第三方 VHS 文件转制及独立客户剪辑前的流程。公开报告未注明编码或核实全部 PCR 入选条件。 |
| ec-pef-allocation-2021 | official_guidance | [欧盟委员会建议 (EU) 2021/2279，附件 I §§3.2.1、4.4.4 和 4.5](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230) | 适配采用系统边界、资本品筛查及多功能分配层级；不提供服务专用因子。 |
| doe-metering-2010 | official_guidance | [美国能源部 FEMP《运行维护最佳实践指南 3.0 版》第 8 章 §§8.4.5、8.5.1 和 8.8](https://www1.eere.energy.gov/femp/pdfs/OM_8.pdf) | 适配仪表位置、读数层级和计量规划；无默认功率或需求数据。 |
| nist-si-energy | standard | [美国国家标准与技术研究院 SP 811 附录 B.9，Energy 中千瓦时转兆焦](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9) | 仅用于 kWh 与 MJ 的换算。 |
