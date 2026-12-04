---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-paper-article-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 客户自有未涂布纸裁切及打线孔或冲孔加工服务

## 1. 范围与适用性

本方法适用于在单一场址单独付费的受托加工作业。客户在收货时拥有同一已声明牌号的未涂布印刷书写用卷纸，并在加工和交接全过程保留其所有权。加工方机械裁张后，按订单设计打线孔或冲出规定孔型。订单规定可直接使用的未印刷纸制品的裁切尺寸、孔型或线孔布局及验收公差。首次符合规定并记录验收后，将合格纸张交给同一所有者或其授权收货人。[来源：`unsd-cpc3-88329`、`unsd-cpc3-division88`、`usitc-uncoated-paper-tolling`]

CPC 3.0 子类 88329 引用第 88 部类关于权属及加工费的规定。本规则的特种纸制品加工路线属于该子类的较窄范围。ISIC 第 4 修订版第 1709 类包括可直接使用的印刷书写用纸，排除批量原纸制造和印刷。CPC 32199 涵盖有关按尺寸或形状裁切的实体商品，普通未涂布印刷书写用原纸则可能仍属第 3212 类。仅凭尺寸不能认定成品属于特种纸制品。须核验实际打线孔或冲孔方式、可直接使用的指定功能，以及所有权与加工费安排。[来源：`unsd-cpc3-88329`、`unsd-cpc3-division88`、`unsd-cpc3-32199`、`unsd-cpc3-3212`、`unsd-isic4-1709`]

美国国际贸易委员会第 4522 号出版物记录了特殊规格、打线孔或冲孔纸张的独立受托加工，以及来自四家实际受托加工企业的财务调查证据。客户保留其供料卷纸的权属并收回成品，加工费与商品销售收入分开。Matthias Paper 说明了受托裁张及切纸能力，Midwest Converting 说明了特种纸裁张与抽尘能力。这些经营方材料佐证一般设备与业务能力。合格订单须有自身的权属、付费、孔型或线孔及验收记录。[来源：`usitc-uncoated-paper-tolling`、`matthias-paper-toll-cutting`、`midwest-converting-sheeting`]

本规则排除自产自销、仅制作普通无孔原纸平张或仅分切、混合牌号、纸板制品及纸箱生产、纸浆和原纸或纸板生产，以及印刷、涂布、覆膜、装订、独立包装或物流。CPC 88321 对应上游纸浆、纸和纸板生产服务，88322 对应瓦楞纸和纸板生产服务，891 包括付费或合同印刷服务。[来源：`unsd-cpc3-88329`、`unsd-cpc3-3212`、`unsd-cpc3-891`、`unsd-isic4-1709`]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-paper-article-manufacturing-services |
| classification_refs | CPC 3.0 88329（较窄） |
| covered_products | 为制作可直接使用的特种纸制品，单独付费裁切一名客户自有的单一已声明牌号未涂布印刷书写用纸，并按要求打线孔或冲孔 |
| excluded_products | 自产自销商品、普通无孔原纸、混合牌号订单、纸浆或原纸生产、瓦楞品或纸箱生产、印刷、涂布、覆膜、装订和独立物流 |
| representative_product | 将一个牌号的未涂布印刷书写用纸加工成具有指定线孔或冲孔图样的未印刷特种纸张并验收的受托加工服务 |
| production_route | 接收客户卷纸并核验工作授权 → 机械裁张及指定打线孔或冲孔 → 质检及有凭证的验收交接 |
| market_state | 单独付费的加工已完成。合格特种纸张已可供指定用途使用，并交还其持续拥有所有权的客户。 |

## 3. 参考流

### 功能单位

| 字段 | 值 |
| --- | --- |
| What | 将客户自有的单一牌号未涂布印刷书写用纸机械裁切并按订单实际打线孔或冲孔，制成可直接使用的未印刷纸制品的付费服务 |
| How much | 在已声明的调湿或交接含水基准下，为首次验收并交回的净质量 1 kg 合格纸张提供的加工服务 |
| How well | 依据批准的订单规范核验牌号和定量、裁切长宽、实际孔型或线孔及位置，以及适用的撕离或孔形完整度、对齐、边缘或缺陷要求。按有记录的方案抽样检验，保留各批原始结果和处置。 |
| How long or cycle | 从接收并确认客户卷纸起，至首次有凭证的合格交接为止，包含相关设定、失败尝试及返工。残余物跟踪至有凭证的移交或期末存放。 |
| reference_flow_link | `accepted_conversion` |

### 参考流定义

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的纸张受托加工服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 加工场址及订单和批次标识; 客户持续权属与单独付费证据; 投入牌号和定量; 裁切尺寸; 实际线孔或冲孔几何参数与公差; 调湿或交接含水基准与皮重; 首次合格并向所有者完成合格交接; 合格闭合队列; 用电计量与粉尘覆盖范围; 残余物保管与去向 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_accepted_mass` | 参考产品 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 用经校准的秤称量首次合格并验收的纸张。扣除托盘、包材和其他实际皮重，验收质量排除整卷、卷芯、余纸、不合格品和废弃物。实测验收张数仅用于核对。 |
| `match_paper_mass_basis` | 纸张保管和损失 | 质量 | kg | 记录称量和调湿条件，克数除以 1,000 转为千克。比较不同纸张质量须采用共同声明的含水基准，或作有可追溯测量依据的调整。以 g/m2 记录实际定量，以 mm 记录裁切几何参数作为限定信息。不得以标称定量或未打孔的纸张面积代替实测净质量。 |
| `measure_electricity_and_dust` | converting_electricity, airborne_paper_particulate | 能量和质量 | kWh, kg | 保留 kWh 原始读数。仅对要求 MJ 的兼容数据集以 kWh × 3.6 换算。以 mg/m3 浓度计算室外排放量时，乘以同一采样基准的气体体积 m3，再除以 1,000,000 得到 kg。保留粒径分组、排口及时段。捕集固体和互相包含的粒径指标须与选用的排放量分开。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 场址收货记录载明客户所有的单一已声明牌号未涂布成品卷纸、经核验的保管关系、实际卷材质量与卷芯皮重、单独付费条款及订单裁切、打线孔或冲孔图样。 |
| starting_condition_role | foreground_start |
| product_classification_scope | 对客户自有已制成的卷纸进行单独付费的机械裁切并打线孔或冲孔，制成可直接使用的未印刷特种纸制品并按规定验收交接。 |
| recursive_input_rule | 客户纸张按实体保管数量记录，与加工服务参考流分别对账。在合并纸制品研究中，按已声明边界对成品中使用或不可逆耗用的卷纸实际生产负荷只连接一次。不得用递归的加工服务代替卷纸供应或将上游造纸重复加到服务单元。 |
| upstream_dataset_requirement | 关联用电、纳入的加工方供应耗材、包材及处理数据须匹配实际时段、地域、技术和边界。合并研究须记录原纸牌号、供应方和生产边界，明确尚无数据的部分。 |
| disclosure | 披露场址、观测及闭合时段、牌号及图样、所用含水基准、计量覆盖、捕集及排风路径、客户物料收退量、包装、残余物去向和缺失或单独建模的上游关联。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_qualifying_run` | toll_sheet_conversion | 纳入收货与暂存、设定与试机废料、裁张、修边、实际打线孔或冲孔、适用的范围内返工、检验、纳入的交接包装与场内交回暂存。纳入可归属的搬运与抽尘，保留同一场址有记录的设备及图样分层。 | usitc-uncoated-paper-tolling, doe-pulp-paper-profile, midwest-converting-sheeting |
| `boundary_goods_and_handoff` | toll_sheet_conversion | 服务在向客户或其授权收货人完成有证据的合格交接时闭合。纸张和卷芯保管数量与收费服务分账。上游造纸、超出场址交接的进出运输、后续印刷、使用及制品寿命终结分别采用独立边界。保留残余物实体保管记录，披露按有凭证的实际去向连接的后续废物处理及运输。 | unsd-cpc3-division88, usitc-uncoated-paper-tolling, doe-pulp-paper-profile, ghg-product-standard |
| `boundary_dust_paths` | toll_sheet_conversion | 识别各裁切机、线孔机、冲孔机及抽尘装置的排放路径。区分捕集固体、室内循环、有组织室外排放及可能的室外无组织排放。记录粒径分组和基准，确认可归属的室外路径后才可声称零排放。印后资料仅用于物理整饰类比，不纳入印刷工序，也不提供纸张加工排放因子。 | epa-postpress-particulate, midwest-converting-sheeting |
| `boundary_rework_gate` | toll_sheet_conversion | 保留合格范围订单直至最终闭合的全部尝试。仍在制的订单及其投入负荷一同结转。终止失败的订单在匹配闭合队列中纳入实测资源及废物负荷，验收质量为零。范围外作业分开。 | ghg-product-standard |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| toll_sheet_conversion | 客户纸张接收、机械加工、验收和交接 | required | 单一场址、已记录的牌号及裁切和图样分层，具有符合范围的客户订单 | foreground_production | 每 1 kg 参考流 |

### 过程：客户纸张接收、机械加工、验收和交接（`toll_sheet_conversion`）

其他观测到的可归属投入或产出，按实际物料、公用工程、耗材、废物流或排放逐项单独建模，并保留场址证据。身份核验后再记录供应方及单位。纸板卷芯、可周转包材及辅助用料与纸张数量分开。

#### 输入

##### 产品流

###### 客户自有未涂布印刷书写用卷纸（`owner_paper_roll`）

符合范围的纸张按牌号进入受托保管。纸张与纸芯、包材及其他皮重分别计量。

- 选定流：客户自有未涂布印刷书写用卷纸
- 流属性/单位：质量 / kg
- 数量规则：按声明的调湿基准记录各卷、各批收货纸张净质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`usitc-uncoated-paper-tolling`

###### 客户自有纸板卷芯（`owner_paperboard_core`）

如随卷纸附带纸板卷芯，单独记录并进行保管对账。卷芯质量不计入纸张处理量。

- 选定流：客户自有纸板卷芯
- 流属性/单位：质量 / kg
- 数量规则：实际收货纸板卷芯的去皮质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-standard`

###### 用于纸张加工的电网电力（`converting_electricity`）

场址用电按不重叠的范围汇总。台账分别记录裁切、打线孔或冲孔、待机或设定、抽尘及其他可归属的辅助负荷。

- 选定流：用于纸张加工的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：核对产线及辅助设备计量覆盖后的可归属电量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`doe-pulp-paper-profile`, `ghg-product-standard`

###### 牛皮纸包材（`paper_wrap`）

如牛皮纸用于范围内交接包装，则计量实际耗用量，纳入重新打包耗用。其他实际材料按单一交换分别记录。

- 选定流：牛皮纸包材
- 流属性/单位：质量 / kg
- 数量规则：牛皮纸净领用量扣除未用退库量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`usitc-uncoated-paper-tolling`, `ghg-product-standard`

#### 输出

##### 产品流

###### 已验收的纸张受托加工服务（`accepted_conversion`）

定量参考按首次确认合格并交还所有者或其授权收货人的纸张净质量量化合格加工工作。实体纸张交接另行记录。

- 选定流：已验收的纸张受托加工服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-division88`, `usitc-uncoated-paper-tolling`

###### 已验收并交还所有者的打线孔或冲孔未涂布纸张（`accepted_owner_sheets`）

单列实体纸张质量，以核对保管数量并支持可选的下游关联。加工方不会因该实体移动取得所有权，该移动也不增加一个服务产出。

- 选定流：已验收并交还所有者的打线孔或冲孔未涂布纸张
- 流属性/单位：质量 / kg
- 数量规则：首次合格交接的已验收纸张净质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-32199`, `usitc-uncoated-paper-tolling`

###### 原状可用并交还所有者的未涂布印刷书写用纸（`unused_owner_paper`）

按批记录未用纸张退回及保管处置决定。退回量不进入服务分母。

- 选定流：原状可用并交还所有者的未涂布印刷书写用纸
- 流属性/单位：质量 / kg
- 数量规则：退回的原状可用纸张净质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`usitc-uncoated-paper-tolling`, `ghg-product-standard`

###### 回交所有者的可用纸板卷芯（`returned_paperboard_core`）

以交接凭证确认可用卷芯的回交量，并闭合卷芯的独立保管账。

- 选定流：回交所有者的可用纸板卷芯
- 流属性/单位：质量 / kg
- 数量规则：退回的可用纸板卷芯净质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-standard`

###### 可再用并交还所有者的不合格未涂布纸张（`usable_nonconforming_paper`）

所有者明确接受不合格纸张另作非废物用途时，单列实体退回量并保存用途凭证。该退回量不增加已验收服务质量。

- 选定流：可再用并交还所有者的不合格未涂布纸张
- 流属性/单位：质量 / kg
- 数量规则：有权属方处置记录的可再用不合格纸张退回净质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`usitc-uncoated-paper-tolling`, `ghg-product-standard`

##### 废物流

###### 未涂布纸边条废料（`paper_trim`）

单独称量边条和试机裁切余料，排除另记的冲孔碎片及不合格品。

- 选定流：未涂布纸边条废料
- 流属性/单位：质量 / kg
- 数量规则：不可逆报废的边条及试机裁切余料净质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`doe-pulp-paper-profile`, `epa-postpress-particulate`

###### 未涂布纸冲孔碎片废料（`paper_punch_chads`）

冲孔去除离散纸片时，单独称量冲孔碎片。若线孔仅切开且无脱落纸片，记录无该废物流，仍须评估纸尘。

- 选定流：未涂布纸冲孔碎片废料
- 流属性/单位：质量 / kg
- 数量规则：产生并单独称量的冲孔碎片净质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`usitc-uncoated-paper-tolling`, `epa-postpress-particulate`

###### 不合格未涂布纸张废料（`paper_rejects`）

最终报废的加工失败纸张及破坏性检验样品在此记录。可继续返工的在制品另行跟踪，各批已收集废纸仅计一次。

- 选定流：不合格未涂布纸张废料
- 流属性/单位：质量 / kg
- 数量规则：最终报废的不合格纸张或试样纸净质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-standard`

###### 废弃纸板卷芯（`spent_paperboard_core`）

将实际报废纸板卷芯按有凭证的接收路线归属，仅计入卷芯平衡。

- 选定流：废弃纸板卷芯
- 流属性/单位：质量 / kg
- 数量规则：废弃纸板卷芯净质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-standard`

###### 捕集纸尘废料（`captured_paper_dust`）

称量加工边界内捕集的纸尘，扣除袋、滤材及无关物料的质量。捕集纸尘与边条和室外排放分别记录。

- 选定流：捕集纸尘废料
- 流属性/单位：质量 / kg
- 数量规则：实测捕集纸尘净质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-postpress-particulate`

##### 基本流

###### 排入环境空气的总悬浮纸尘颗粒物（`airborne_paper_particulate`）

仅记录有证据支持的室外排放。粉尘台账保留各粒径分组及其计量边界。粒径互相包含的指标不得相加，室内循环风也不得视作室外排放。

- 选定流：排入环境空气的总悬浮纸尘颗粒物
- 流属性/单位：质量 / kg
- 数量规则：场址证据支持的覆盖时段室外总悬浮纸尘颗粒物排放质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程产出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-postpress-particulate`, `ghg-product-standard`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `assign_direct_conversion` | toll_sheet_conversion | 将各牌号卷纸、直接物料、产线用电、设定、返工、检验及相应残余物按实际订单归属。合格范围内最终失败的订单保留在队列分子中，验收质量记为零。在制订单及其全部负荷结转至闭合队列。分别跟踪其他牌号、图样、工段及范围外作业。 | ghg-product-standard |
| `allocate_shared_support` | converting_electricity | 优先分表直接计量。同一时段从总表扣除独立计量和无关负荷。经核验的非负剩余电量按实测因果驱动量分给所有受服务工单。负载随模式变化的设备按各模式实测有功功率与运行时长分配。仅在已证实负载相近时使用单独运行时间作驱动量。保留总表对账。在计量覆盖或因果分配未厘清时，暂缓代表性使用。 | ghg-product-standard |
| `exclude_customer_property_credit` | toll_sheet_conversion | 仅以加工服务为参考。客户纸张与卷芯分别做保管对账。记录有证据的再利用或回收去向，本服务画像不抵扣所避免的原生制造负荷或废料收益。如存在独立销售的共产品，拆分路线，或在复用前针对该案例细分过程并说明处理。 | unsd-cpc3-division88, usitc-uncoated-paper-tolling, ghg-product-standard |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_scope | toll_sheet_conversion | 权属、费用与合格队列 | 工单、收货及结算档案 | 工单及受保护的所有者标识、卷纸与牌号代码、权属与保管条款、加工规范版本、加工费及结算、收货授权、日期及最终状态 | 按订单关联已执行工单、卷纸收货单、交接前后持续权属证明、单独结算的加工费、生产凭证及闭合决定。保留在制及范围外订单清单。 | 订单、日期 | 每次收货、变更、交接和闭合 | 合格末态订单完整历史，在制订单及负荷跟踪结转 | 单一加工场址、有记录的产线和规范分层 | 合格订单逐一建档，分别结清已验收、失败及尚在制的各批状态。 | 匹配的工单、物料收货凭证、权属条款、费用结算及授权收货记录 |
| cp_paper_custody | toll_sheet_conversion | 纸张、卷芯和包材保管 | 称量、领用与库存台账 | 批次及卷号、牌号及定量、毛重及皮重、实际纸张含水基准、期初及期末未加工库存与在制品、收料、领料、可再用退回、卷芯收货与去向、包装领用 | 使用经核验的秤具和可追溯的实际皮重，或单独称量卷芯。记录纸张调湿并匹配计量基准。跟踪场内调拨、库存及留作返工的纸张。成品所带包装与纸张质量分别记录。 | kg, g/m2 | 每次收料、领料、退回及库存结账 | 选定闭合订单的历史及已对账库存时段 | 选定场址的接收、加工、存储和交接区域 | 按订单及批次分别对账纸张净量和卷芯量，纳入期初期末存货与互不重复的处置量。 | 卷纸标签、秤具核验及皮重记录、库存盘点及移交签收 |
| cp_acceptance | toll_sheet_conversion | 纸张验收与服务参考 | 检验、称量及交接台账 | 订单及批次、牌号及定量、图样版本、裁切和线孔或冲孔尺寸及公差、仪器、抽样方案、原始结果、不合格和重复尝试编号、毛重、皮重与调湿净质量、验收张数、首次验收及收货凭证 | 按批准规范检查实际裁切及孔型或线孔。用经校准的秤称量合格验收纸张，将各次称量的分批与首次验收实体移交对应。保留失败批次、被撤回的验收记录及历次复检。 | kg, mm, g/m2, 张数 | 每次检验及验收分批首次交接 | 闭合队列的验收、失败及返工完整历史 | 已识别的检验工位和放行点 | 对各自唯一、首次合格验收交接的净质量求和。同批物料的重复尝试不新增验收量。 | 图样、校准和抽样记录、原始结果、称量单及授权收据 |
| cp_electricity | toll_sheet_conversion | 直接产线及辅助用电 | 电表及运行模式台账 | 装置及边界、表号及时间、直接和共享 kWh、受服务订单、设定和空转、抽尘和搬运负荷、实测有功功率、时长及无关负荷 | 读取各分表时段并与总表对账。无分表的装置以各模式代表性实测功率及时长记录计算。识别重叠负荷及无法补足的缺口。 | kWh, W, min | 各个计量时段及覆盖选定生产的功率模式 | 合格闭合订单的完整有日期观察期，包含可归属设定及重试时段 | 产线、可识别的抽尘、检验、搬运及场内包装辅助设备 | 直接 kWh 及经核验且无重叠的共享 kWh 物理分配份额归入匹配队列。 | 电表边界图、校准或核验、读数、运行时长及总表对账 |
| cp_residuals | toll_sheet_conversion | 边条、冲孔碎片、拒收品、粉尘及卷芯 | 分流残余物与去向台账 | 订单及批次、流股标识、净质量及皮重、秤具、事件日期、期末存放、所有者指示、接收方与移交记录、已知实际去向 | 分流称量残余物。跟踪至首次有证据交接或期末存放。区分任何状态下可再用的退回物、废弃卷芯及不可逆纸损失。明确未知去向与处理。 | kg | 每次物料收集、库存变更与移交 | 声明跟踪期内合格闭合订单及其质量处置 | 选定场址的加工及残余物收集点 | 对各类实体残余物进行对账，避免重复计入场内搬运或已捕集纸料。 | 去皮称量单、收集标识、接收方或存放凭证，以及有效的处理单据 |
| cp_dust_paths | toll_sheet_conversion | 捕集粉尘及室外排放颗粒物 | 设备、排气及粉尘证据台账 | 机器或捕集装置标识、运行模式、排口及室内外路径、报告日期、覆盖时段、方法与粒径分组、净捕集质量、浓度及气体体积或直接实测质量、检出限及不确定性 | 调查排气路线及室外无组织排放路径。单列净捕集量。对排放路径使用有据可查的场址测量或明确覆盖和适用性的场址估算。如有条件，分别保留总悬浮颗粒物、PM10 和 PM2.5 读数及元数据。 | kg, mg/m3, m3 | 每次适用的流股或运行模式测量，以及排放路径或控制改变时 | 代表性且与活动相匹配的时段，明确未覆盖部分 | 实际受服务的产线、抽尘排口及可能归属的无组织排放路径 | 同一粒径指标及室外排放边界下，仅汇总互不重叠的有效时段。分别保留室内观测值和捕集质量。 | 排气图、监测或测量报告、匹配体积与时间、检出限及净捕集质量凭证 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted_mass` | accepted_conversion, accepted_owner_sheets | 以合格分批交接的实测毛重扣除实际包装和其他皮重，得到纸张净质量。将持续拥有权属且已付加工费的唯一首次合格交接量求和，作为闭合队列的验收质量。失败或重复交接不增加质量。分母非正时不得归一化。 | cp_order_scope, cp_paper_custody, cp_acceptance | 闭合队列已验收质量 kg 与另行对账的实体交接量 | usitc-uncoated-paper-tolling, ghg-product-standard |
| `calc_paper_and_core_balance` | toll_sheet_conversion | 在共同声明的纸张含水基准下，期初保管加上收货等于验收纸张、可再用退回、期末保管和不可逆纸损失之和。如有失败后仍可再用的退回物，另行记录。损失含边条、冲孔碎片、报废纸张、捕集纸尘和有依据的室外纸尘，各计一次。量化实测库存变化，说明未解释差值和不确定性。另用卷芯期初、收货、退回、废弃及期末量对账。返工移转视为内部流转，不得将未解释差值当成空气排放。 | cp_paper_custody, cp_acceptance, cp_residuals, cp_dust_paths | 核对后的纸张和卷芯平衡、各有依据的损失类别及未解释差值 | usitc-uncoated-paper-tolling, epa-postpress-particulate, ghg-product-standard |
| `calc_direct_shared_electricity` | converting_electricity | 将不重叠的可归属直接 kWh 与按实测驱动量分配的共享 kWh 相加。在有数据支持时，按模式用实测平均有功功率 W 乘以运行分钟，再除以 60,000 得到设备用电 kWh。共享剩余及全部受服务订单须与匹配时段总表对账。 | cp_electricity, cp_order_scope | 可归属于闭合队列的用电量 kWh | ghg-product-standard |
| `calc_outdoor_paper_dust` | airborne_paper_particulate, captured_paper_dust | 各有依据的室外排放口及互不重叠的时段，采用直接实测质量，或在同一采样基准下以浓度乘以匹配气体体积，按第 4 节进行单位换算。仅对互不重叠的室外路径汇总相同粒径指标。记录覆盖及任何无组织排放估算的依据。捕集量作为废物数量，互相包含的粒径结果作为补充观测。如果无足够依据支持总量指标，披露缺口。 | cp_dust_paths, cp_residuals | 实测捕集纸尘、按指标划分的有依据室外纸尘量，以及覆盖或缺口 | epa-postpress-particulate, ghg-product-standard |
| `calc_cohort_intensity` | toll_sheet_conversion | 将合格闭合队列内各适用交换量求和，除以 calc_accepted_mass 得到的该队列正数验收质量 kg。重试、废物和终止失败归入同一队列的相应分子。客户实体纸张和上游关联边界保留为配套对账信息。 | cp_order_scope, cp_acceptance, cp_paper_custody, cp_electricity, cp_residuals, cp_dust_paths | 每 1 kg 参考流的清单及另行列明的客户物料记录 | ghg-product-standard |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_qualifying_toll_order | cp_order_scope, cp_acceptance | 核验原所有者持续权属至放行、服务付费、可直接用于指定用途的牌号和实际加工的孔型或线孔。保留批准公差、抽样及失败观测。保留可供独立关联核对的受保护标识。 | 权属及工单、费用结算凭证、签署的检验和交接文件 |
| dq_cohort_and_paper_closure | cp_paper_custody, cp_acceptance, cp_residuals | 在队列中匹配牌号、场址、图样及调湿基准。进行闭合校验前，根据不确定性定义并说明平衡公差。报告未解释差值和库存缺口。张数、包材与卷芯皮重均与纸张净质量分开。 | 秤具核验、批次关联、有公差依据的平衡计算、重试与期末保管台账 |
| dq_meter_and_dust_coverage | cp_electricity, cp_dust_paths | 记录仪器核验、建模量、缺失时段和未覆盖排放路径。区分有证据的零值、未知、未检出及不适用。捕集纸尘、排放颗粒物和各粒径分组分别记录。 | 用电与排气边界图、时段对账、称量及空气测试记录、检出限和分配驱动量 |
| dq_actual_fate | cp_residuals | 有凭证时按流股确认实体移交及接收方。明确未知去向及存放物料。仅对核实的路线关联处理数据，并披露该处理的独立边界。 | 分流称量、库存与发运记录、适用的接收方及处理凭证 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_order_scope` | toll_sheet_conversion | 要求独立付费、客户持续权属、单一牌号、实际指定的线孔或冲孔和可直接使用的指定功能的执行凭证。排除普通原纸裁切、收费印刷、混合牌号和加工期间由加工方所有的纸张。适用证据缺失则结论未确定，暂停代表性复用。 | unsd-cpc3-88329, unsd-cpc3-division88, unsd-isic4-1709, usitc-uncoated-paper-tolling |
| `validate_first_handoff` | accepted_conversion | 核对共同声明基准下的正数净质量 kg、实际皮重、按有效图样放行的检验、首次合格及客户财产验收交接凭证。不得因重试重复计入产出，也不得用毛重、购买重量或标称几何参数代替。 | usitc-uncoated-paper-tolling, ghg-product-standard |
| `validate_cohort_mass_and_power` | toll_sheet_conversion | 核验相匹配的日期、场址、牌号、图样、正数分母、完整闭合及结转、符合场址合理公差的库存和残余物平衡，以及可追溯且不重叠的产线及辅助用电。保留失败订单负荷，在合并制品模型中避免客户卷纸负荷重复计入。 | doe-pulp-paper-profile, ghg-product-standard |
| `validate_dust_and_fate` | airborne_paper_particulate, captured_paper_dust, toll_sheet_conversion | 核查每项纳入排放均有依据、确实跨出边界进入环境空气、计量指标一致且质量不重叠。核对分流捕集，以及废弃、再用或保管凭证。适用但未厘清的数量或路线应标记为不完整，避免无依据的环境假设。 | epa-postpress-particulate, midwest-converting-sheeting, ghg-product-standard |
| `validate_downstream_claim` | toll_sheet_conversion | 导出原生数据前核对兼容的流身份及单位，以及各关联数据集的实际边界。分别记录观测零值、适用性及缺失证据。本服务画像用于代表符合要求的加工步骤。完整纸制品足迹需要另行匹配上游造纸、运输及下游情景。 | unsd-cpc3-division88, unsd-cpc3-32199, ghg-product-standard |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset，须有证据支持牌号、图样、设备、场址及数据覆盖可比的同类受托加工 |
| downstream_use | 在合并制品研究中，按正确质量关联核实的加工服务，并仅计一次实际耗用的上游原纸。遵循独立声明的包装、公用工程和处理边界，避免负荷重叠。 |
| allowed_use | 对一个客户自有的单一未涂布纸牌号进行可比的机械裁张并实际按指定要求打线孔或冲孔，直至可直接使用的制品验收交接 |
| excluded_use | 单独作为完整制品足迹、原纸供应、普通原纸裁切、纸箱制造、印刷、纸板、其他转化技术及缺乏证据支持的地域、尺寸、图样或用法 |
| required_metadata | 场址、观测及队列闭合、原纸牌号和定量、裁切和图样要求、权属和费用、证据标识、称量基准、匹配分母、计量覆盖、粉尘路径、包装及残余物后续去向 |
| required_quality_disclosure | 未核实原生身份、实际失败和未完订单、净质量平衡及公差、用电计量方法和缺口、粉尘指标和检测边界、实际及未核实去向、上游原纸关联。本文无可支持的代表性成品率、用电量、粉尘因子或废物范围。 |
| update_trigger | 牌号、线孔或冲孔、产线或控制技术、权属与付费安排、验收要求、场址、基准边界或实测活动与去向的证据变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-88329 | official_guidance | [联合国统计司 CPC 3.0 解释性说明，第 477 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=477) | 其他纸制品加工服务子类和相邻造纸加工服务 |
| unsd-cpc3-division88 | official_guidance | [联合国统计司 CPC 3.0 解释性说明，第 473 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=473) | 第 88 部类的投入与产出权属以及加工服务收费依据 |
| unsd-cpc3-32199 | official_guidance | [联合国统计司 CPC 3.0 解释性说明，第 148 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=148) | 按尺寸或形状裁切的实体纸制品归类佐证 |
| unsd-cpc3-3212 | official_guidance | [联合国统计司 CPC 3.0 第 3212 类](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/3212) | 范围外的普通未涂布印刷书写用原纸 |
| unsd-cpc3-891 | official_guidance | [联合国统计司 CPC 3.0 第 891 组](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/891) | 单独归类的印刷服务 |
| unsd-isic4-1709 | official_guidance | [联合国统计司 ISIC 第 4 修订版第 1709 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/1709) | 可直接使用的印刷书写用纸，以及批量原纸生产和印刷的分类边界 |
| usitc-uncoated-paper-tolling | official_guidance | [美国国际贸易委员会第 4522 号出版物，2015 年 3 月，第 VI-12 至 VI-14 页](https://www.usitc.gov/publications/701_731/pub4522.pdf) | 基于实际受托加工方调查的特殊规格及打线孔或冲孔案例、保留所有权、交回成品和单独收费证据 |
| matthias-paper-toll-cutting | literature | [Matthias Paper 纸张加工能力介绍](https://matthiaspaper.com/) | 经营方对受托卷材裁张和闸刀裁切能力的说明 |
| midwest-converting-sheeting | literature | [Midwest Converting 精密裁张能力介绍](https://www.midwestconverting.com/converting-services/) | 经营方对特种纸裁张和抽尘能力的说明 |
| epa-postpress-particulate | official_guidance | [美国环保署《印刷设施第五章许可技术支持文件》附录 A，第 A-6 页](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P101E9VX.txt) | 物理整饰工序产生纸尘、捕集及室内或室外排风路径的类比证据 |
| doe-pulp-paper-profile | literature | [美国能源部《美国制浆造纸行业能源与环境概况》第 7.1 节，第 68 至 69 页](https://www1.eere.energy.gov/manufacturing/resources/forest/pdfs/pulppaper_profile.pdf) | 成品纸卷生产与后续修边、裁张加工之间的界线 |
| ghg-product-standard | standard | [世界资源研究所与世界可持续发展工商理事会《温室气体核算体系产品生命周期核算与报告标准》第 7 至 9 章](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 可归属系统边界、场址数据质量、过程细分和有依据的物理分配 |
