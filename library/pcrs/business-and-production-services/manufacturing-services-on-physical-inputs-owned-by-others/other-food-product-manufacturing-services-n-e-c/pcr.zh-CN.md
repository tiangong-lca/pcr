---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-food-product-manufacturing-services-n-e-c
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 散装油醋调味汁委托混配服务

## 1. 范围与适用性

适用于固定场所单独收取加工费的批次混配服务。以委托方可追溯且已制成的主要配料加工出新的、可倾倒的橄榄油与红葡萄酒醋调味汁。委托方交付实物批次，并在首次散装放行验收前一直拥有主要投入和完整产出的经济所有权。加工期间由服务方保管。须核实加工费、发料和收料记录、批次关联以及委托方在厂门的验收。产品以已制成的散装调味汁放行，范围内不涉及产品加热、保藏或制冷。`viscofill-toll-blending` 所列商业服务明确了客户所有权与散装提货选择，但未提供可供某项研究核验的实际批次。

范围外活动包括榨取或精炼油脂、制醋、加工完整餐食、加工新鲜蔬菜、制作乳制调味汁、加工干混粉、医疗或生物应用、自营销售以及已制成调味汁的单独灌装或改包装。厂外运输、零售包装、保藏服务、分销和餐饮也在范围之外。若这些活动与混配捆绑，须依据可核查的分项资料将其费用和清单剥离。配方或标签权属、账面抵扣以及使用替代库存均不足以证明适用。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-food-product-manufacturing-services-n-e-c |
| classification_refs | CPC 3.0 未另分类的其他食品制造服务中的较窄服务范围 |
| covered_products | 以他人拥有的实物投入委托混配散装橄榄油与红葡萄酒醋液态调味汁 |
| excluded_products | 制造油和醋、完整餐食、乳制调味汁、成品销售、保藏和单独灌装 |
| representative_product | 以验收后的散装油醋调味汁净质量计量的委托混配服务 |
| production_route | 在同一厂址接收并短时暂存可追溯投入、批次混配、散装成品转移和放行，以及可归属的清洗 |
| market_state | 首次放行验收时装在可返还周转容器中的成品液态调味汁，归委托方所有 |

调味品货物类别与调味汁制造活动界定成品属性。CPC 第 88 部的服务分类依据该笔交易的所有权和加工费确定。见 `unsd-cpc3-notes`、`unsd-cpc3-sauces` 和 `unsd-isic4-other-food`。 安妮公司与切尔滕豪斯备案合同记录此类调味汁的委外制造，可作为成品放行边界的旁证（`annies-chelten-manufacture-2011`）。该合同适用于零售包装，未证明持续的成品所有权。

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 提供委托混配，直至委托方的散装调味汁成品在服务厂门放行验收 |
| How much | 与净重一千克验收合格散装调味汁对应的服务 |
| How well | 散装交接点的验收记录满足委托方声明的成品规格与约定实物状态 |
| How long or cycle | 同一厂址的一组匹配批次，覆盖首次散装放行验收前可归属的启停、失败批次、返工和清洗 |
| reference_flow_link | `dressing_blending_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 散装油醋调味汁委托混配服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 主要投入批次与整批成品的所有权; 可独立识别的加工费; 厂址和报告期; 调味汁规格和放行状态; 批次对应关系及厂门验收; 实测验收净质量和容器皮重; 返工和拒收量; 公用工程及残余物处理边界 |

将归还委托方的调味汁作为单独的实物交接记录，与服务批次和质量关联。服务量和归还实物对应同一验收质量。两者相互关联，不形成第二功能单位，也不产生产品抵扣。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `reference_mass` | 参考产品 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | 千克 | 采用一千克验收合格散装调味汁净质量。以校准设备记录每次放行毛重，在相同称量条件下扣除同一空容器、封闭件及随称附件的实测皮重。按验收容器和批次去重。排除暂扣、拒收和废弃的调味汁。 |
| `material_mass_basis` | 配料及残余物交接 | 质量 | 千克 | 采用交接实测质量。液体仅实测体积时，保留原始读数并使用同一材料、批次和温度下实测或可追溯的密度。保留原始读数和换算单位。废水体积与其中调味汁实测质量分开记录。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 混配厂址接收可识别的委托方自有橄榄油和已制成的红葡萄酒醋 |
| starting_condition_role | 委托方交由服务方保管的已制成主要配料 |
| product_classification_scope | 使用他人拥有的实物投入制造液态调味品成品，单独收取加工费 |
| recursive_input_rule | 将主要投入和归还的调味汁实物与委托方记录关联。匹配的返工留在加工边界内，不得将本服务作为自身的物料输入。 |
| upstream_dataset_requirement | 关联可归属的公用工程与耗材上游负荷。调味汁生命周期中独立关联委托方的上游配料和入厂运输，并说明关联责任方。按实际去向关联可归属的损失和废水处理。 |
| disclosure | 记录服务方和委托方角色、费用与批次的关联、边界计量点、暂存和放行截止点、排除阶段及每项残余物去向的责任方。 |

### 边界规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_ownership` | 原料、成品和加工费 | 核验从接收到厂内首次散装放行验收的所有权与保管凭证。匹配已签署的商业条款、交付和领料记录、批次标识、厂门验收及单独计价的加工费。分别追踪其他配料及其实际所有人。 | `unsd-cpc3-notes`, `viscofill-toll-blending`, `palmetto-toll-sauce` |
| `boundary_operations` | 厂内加工 | 纳入批次接收、必要的厂内暂存、实际混配、转入可返还散装周转容器及验收。纳入可归属的共用公用工程、启停及清洗，以首个散装验收交接点为终点。排除零售灌装、消费环节和厂外运输。 | `viscofill-toll-blending`, `epa-specialty-food-effluent` |
| `boundary_residuals` | 调味汁损失和清洗水 | 按凭证追踪拒收品、样品、滞留物及冲洗或清洗废水。区分转交处理方的物质与实测最终排放。若交接前已经合流，对账后仅记录一次合并后的交接量。 | `epa-specialty-food-effluent`, `jrc-fdm-bref-2019` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `blend_release` | 批次混配和散装放行验收 | `required` | 所有范围内批次及关联收货或放行活动 | 接收、实物加工、放行与保管交接 | 每千克参考流 |
| `line_cleaning` | 可归属的生产线与容器清洗 | `required` | 为声明的批次群组提供清洗服务 | 清洗公用工程及废水核算 | 每千克参考流 |

### 过程：批次混配和散装放行验收（`blend_release`）

#### 输入

##### 产品流

###### 食用橄榄油（`olive_oil`）

委托方交付的已制成实物投入。匹配混配领用批次，核算未消耗库存，上游另计橄榄油制造。

- 选定流：食用橄榄油
- 流属性/单位：质量/千克
- 数量规则：每参考流对应的批次净投入质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 千克参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`viscofill-toll-blending`, `epa-specialty-food-effluent`

###### 红葡萄酒醋（`red_wine_vinegar`）

采用委托方可追溯的已制成红葡萄酒醋批次。保留收料和领料平衡，逐项记录委托方或加工方加入的其他配料的实际身份。

- 选定流：红葡萄酒醋
- 流属性/单位：质量/千克
- 数量规则：每参考流对应的批次净投入质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 千克参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`viscofill-toll-blending`, `epa-specialty-food-effluent`

###### 低压电力（`blend_electricity`）

记录混配线及散装交接实耗电力，包括归属的启动和停机耗电。此行限经核实交付厂址的低压交流电力，其他已核实的电压等级应单列供电交换。

- 选定流：电力，交流电（低压，<1千伏终端供电） `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- 流属性/单位：能量/千瓦时
- 数量规则：每参考流对应的实测归属电量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 千克参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`collect_blend_load`
- 来源：`jrc-fdm-bref-2019`

#### 输出

##### 产品流

###### 散装油醋调味汁委托混配服务（`dressing_blending_service`）

以成品批次的验收净质量计量合格的加工服务，仅以本服务作为定量参考。

- 选定流：散装油醋调味汁委托混配服务
- 流属性/单位：质量/千克
- 数量规则：1 千克
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 千克参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-notes`, `viscofill-toll-blending`
- 数量范围：服务归一化恒等量
  - 范围角色：质量校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：千克
  - 基准：每 1 千克参考流
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`unsd-cpc3-notes`, `viscofill-toll-blending`

###### 散装橄榄油红葡萄酒醋调味汁（`bulk_dressing_return`）

将实际归还委托方的散装成品与收费服务分列。把净量及批次标识与放行验收记录对账。

- 选定流：散装橄榄油红葡萄酒醋调味汁
- 流属性/单位：质量/千克
- 数量规则：每参考流归还一千克验收调味汁净量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 千克参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-notes`, `viscofill-toll-blending`
- 数量范围：实物净归还量恒等值
  - 范围角色：质量校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：千克
  - 基准：每 1 千克参考流
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`unsd-cpc3-notes`, `viscofill-toll-blending`

##### 废物流

###### 废弃油醋调味汁（`discarded_dressing`）

记录单独收集并送往处理或处置的拒收调味汁。厂内追踪最终验收的返工，实际退还委托方的剩余物和取样量应各自记录为独立质量去向。

- 选定流：废弃油醋调味汁
- 流属性/单位：质量/千克
- 数量规则：每参考流对应的废弃调味汁净质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 千克参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-specialty-food-effluent`, `jrc-fdm-bref-2019`

### 过程：可归属的生产线与容器清洗（`line_cleaning`）

#### 输入

##### 产品流

###### 经处理的市政供水（`cleaning_supply_water`）

记录归属清洗周期使用的市政供水。与加入调味汁的水分开，其他实际水源另行识别记录。

- 选定流：经处理的市政供水
- 流属性/单位：体积/立方米
- 数量规则：每参考流对应的实测清洗用水量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 千克参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`jrc-fdm-bref-2019`

###### 低压电力（`cleaning_electricity`）

核算服务于范围内清洗周期的低压电量。与混配电量的电表份额对账；单独供应的清洗热量以及每种实际清洗剂均各列交换。

- 选定流：电力，交流电（低压，<1千伏终端供电） `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- 流属性/单位：能量/千瓦时
- 数量规则：每参考流对应的实测归属清洗电量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 千克参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`collect_clean_energy`
- 来源：`jrc-fdm-bref-2019`

##### 废物流

###### 油醋调味汁初次冲洗废水（`dressing_first_rinse`）

仅在初次冲洗废水单独收集并单独跨越处理边界时使用。保留实测体积及有独立证据支持的调味汁含量，以供物料衡算。

- 选定流：油醋调味汁初次冲洗废水
- 流属性/单位：体积/立方米
- 数量规则：每参考流对应的实测分流废水量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 千克参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-specialty-food-effluent`, `jrc-fdm-bref-2019`

###### 调味汁生产线清洗废水（`cleaning_wastewater`）

按实测交接体积及已确认的处理去向建模。初次冲洗水若已合流，仅纳入这项废水交接，并保留两个来源记录。直接排入环境时另列已核实的基本流。

- 选定流：调味汁生产线清洗废水
- 流属性/单位：体积/立方米
- 数量规则：每参考流对应的实测清洗废水量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 千克参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-specialty-food-effluent`, `jrc-fdm-bref-2019`

其他每种配料以及已核实的其他公用工程、耗材或直接排放均各列一项交换。容器数量和生命周期责任与净食品质量分开。若范围内的容器供用消耗了可周转容器的使用寿命，应依据已核实的实际周转情况分摊，并只关联一次相应负荷。所引资料支持商业范围、活动和损失种类，未提供与本路线可比的实测数据。用现场记录确定数量、收率和排放。

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocation_direct_first` | 共用混配和清洗负荷 | 优先按生产线或周期细分公用工程和清洗记录。剩余共用电量按实测用电负荷及相当负荷条件下的运行时间分配，清洗水按实测周期水量或其他经验证的物理驱动量分配。将各份额与场址总量对账，记录未能确定的重大负荷。 | `jrc-fdm-bref-2019` |
| `allocation_owner_transfer` | 单一服务及所对应的调味汁 | 将匹配批次群组内可归属的全部加工负荷纳入单一服务参考量，包括启动、失败、返工和处理。调味汁成品为实物归还，其放行质量与服务计量相同。实物或容器归还不另作产品分配或抵扣。费用用于识别服务，不以费用金额分摊厂内负荷。 | `unsd-cpc3-notes`, `viscofill-toll-blending` |
| `allocation_residual_fates` | 残余物或独立销售的产出 | 对每项可归属残余物计入实际处置或处理。委托方指定退回的物料应单列，并明确责任方。加工方若有意生产另行销售的产出且无法细分其负荷，使用本规则前需复核适用范围和分配。 | `unsd-cpc3-notes`, `epa-specialty-food-effluent`, `jrc-fdm-bref-2019` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `collect_title_lots` | `blend_release` | 所有权与委托方式 | 已签合同、发票与交接台账 | 委托方、服务方、权属条款、费用分项、排除费用、来料批次、实际耗用批次关联、容器编号、交接点和验收事件 | 匹配商业与实物流转证据。核实至验收交接点的投入与产出权属、实际投料以及单独发生的交货或包装费。 | 文件和批次标识 | 每段合同有效期、每张服务发票和每一批次 | 同一收料与放行批次群组，含跨期结转库存 | 声明的混配厂址及对应的委托方验收 | 保留每参考流对应的证据链，产权未证实或实际投入被替换的情形不纳入覆盖。 | 已签合同、发票分项、收料和领用批次记录、生产批次记录及签认或鉴别有效的验收 |
| `collect_bulk_mass` | `blend_release` | 配料、放行品和残余物质量 | 称量、库存及放行台账 | 投入和产出批次、领用质量、验收毛重、实测皮重、计量仪表及秤编号、验收状态、取样、返工、退回、拒收、残余物质量和期初期末库存 | 核对称量记录及对应皮重。将收料与领用关联至放行验收净量和各去向。分别记录物料身份、所有人以及观测或估算状态。 | 物料净重千克 | 每个来料批次、生产批次、容器及物料去向 | 与公用工程和清洗同一报告群组，记录期初期末库存 | 声明厂址内所涉生产线、暂存区及放行交接点 | 汇总兼容的批次重量并按每千克参考流归一。每个放行容器或验收批次只计一次净量。 | 校准称量记录与匹配的验收、库存和去向台账 |
| `collect_blend_load` | `blend_release` | 混配与放行公用工程 | 计量读数和活动日志 | 场址及产线编号、仪表边界、读数及单位、作业时间、实测运行负荷、报告时段、共用负荷驱动量 | 将场址读数匹配到范围内作业，包括失败作业。剔除重复计入的清洗份额，并记录实际供电电压或适用公用工程类型。 | 电能千瓦时，同时保留原计量单位 | 每次作业或一致的班次及仪表时段 | 同一生产批次群组，包括可归属的空转及换批 | 混配场址内所涉生产线及可归属共用公用工程份额 | 每 1 千克参考流 | 仪表校准、产线与仪表对应、负荷及分配记录 |
| `collect_clean_energy` | `line_cleaning` | 清洗电力 | 匹配的仪表和周期记录 | 周期编号、覆盖批次、仪表与读数时段、供电电压、实际运行负荷和分配驱动量 | 按周期归属日志留存的耗电量，并与混配用电及场址总电量对账。 | 千瓦时 | 每个周期或经对账的计量时段 | 同一生产批次群组，包括分配的换批清洗周期 | 声明厂址内范围覆盖的清洗活动 | 每 1 千克参考流 | 校准仪表和周期分配关联 |
| `collect_cleaning_fates` | `line_cleaning` | 清洗投入、废物和排放 | 清洗、交接及处理记录 | 周期编号、关联批次、用水及其他投入读数、电能、实际清洗耗材身份、初次冲洗分流、废水体积、处理地点、交接或实测最终排放 | 按清洗周期匹配计量与处理证据。追踪分流与合流，并仅在证据支持时量化清洗流中的调味汁夹带量。 | 水及废水为立方米，电能为千瓦时，夹带产品及清洗材料为千克，保留原始单位 | 每个周期、每次厂外交接及每次实测环境排放 | 与生产相同的报告群组，延后处理须有交叉引用 | 范围内生产线、厂内容器清洗及有凭证的接收处理系统 | 各项独立实测或分配的交换按每千克参考流报告，并核对合流废水。 | 仪表和周期记录、去向记录，以及申报基本流时所需的排放监测记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `accepted_net_mass` | `dressing_blending_service`, `bulk_dressing_return` | 按同一批次群组内不同的验收容器，对放行毛重扣除匹配的实测皮重后求和。只计首次验收净质量，将同一净值与服务和实物交接对账。 | 验收容器和批次标识; 校准毛重读数; 匹配皮重; 签认验收 | 批次群组合格调味汁净质量，单位为千克 | `unsd-cpc3-notes`, `viscofill-toll-blending` |
| `cohort_intensity` | 所有清单行 | 将每种实物交换在批次群组内可归属的总量除以该群组实测验收调味汁净质量，分子保留原实物计量单位，按每千克参考流报告。验收净量为零或未经核实则无法计算强度。 | 交换总量; 验收调味汁质量; 厂址和批次范围 | 每千克验收净调味汁对应的交换强度 | `unsd-cpc3-notes`, `jrc-fdm-bref-2019` |
| `lot_mass_closure` | 配料、放行物料与损失 | 根据接收、退回及发料记录，核对期初与期末配料库存。以期初在制品和实际发料量对应期末在制品、验收产出、退料、取样、实测拒收量和已识别损失，包括冲洗水中实测夹带的产品量。厂内返工仅体现为净库存变化或最终去向。报告未解释差额，不将其直接记作排放。用验收调味汁质量除以用于完成同一生产群组的实际可用净质量，得出实物放行收率。分母包含所有并入产品的配料，并按期初和期末在制品调整。拒收和废弃质量分别报告。 | 收料及发料净质量; 期初期末库存; 验收质量; 拒收; 取样; 退料和可归属损失 | 配料及加工质量平衡结果，含未解释差额 | `viscofill-toll-blending`, `epa-specialty-food-effluent` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_owned_batch` | 范围与放行 | 追溯主要实物投入在验收批次中的使用。即使加工方提供辅助配料，也须核实完整产品的所有权和单独计价的加工费。排除替换实物或仅有账面抵扣的批次。 | 签署条款、实物交接及领料记录、批次报告、发票及匹配的首次验收 |
| `quality_cohort` | 参考流和清单 | 分子和分母采用同一声明厂址、品级、验收交接点及批次群组。说明测量不确定度、时间窗口对账和缺失或排除量。 | 校准秤和仪表、批次时间窗口和存货核对 |
| `quality_residual_destination` | 处理与排放 | 核实接收或处理去向及申报排放的测量点。区分观测缺失、记录为零以及经证实的不适用。 | 可追溯至覆盖活动的废物交接、处理接收凭证和监测记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | 服务归属 | 必须有可识别的委托方实物批次、已完成的制造、实际加工费和持续的成品产权证据。排除自营生产、替代抵扣和无法分离的第二项服务质量或费用。 | `unsd-cpc3-notes`, `viscofill-toll-blending`, `palmetto-toll-sauce` |
| `validate_reference` | 放行分母 | 必须有唯一服务产出、按批关联的首次散装签认验收、正的实测净质量及匹配的皮重。归还产品或返工不得重复计量。按记录的测量不确定度排查实物质量差额。 | `unsd-cpc3-notes`, `viscofill-toll-blending`, `epa-specialty-food-effluent` |
| `validate_inventory` | 场址交换与处理 | 核实覆盖范围内的仪表份额、独立配料、可归属的产线清洗、有记录的去向及单位兼容性。保留未解决的流标识及重大数据缺口。宣称完整前须补足现场证据。 | `jrc-fdm-bref-2019`, `epa-specialty-food-effluent` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 具有匹配实物交接记录的场址特定散装油醋调味汁加工服务 |
| downstream_use | 按匹配的验收批次及净质量，仅一次关联到委托方的调味汁生命周期清单 |
| allowed_use | 在成品状态和验收基准一致时，比较有记录且边界一致的服务批次群组 |
| excluded_use | 零售调味汁足迹、标准配方、食品质量或安全评估、其他调味汁的活动数据或行业默认值 |
| required_metadata | 委托与加工方角色、厂址、匹配报告期、放行状态、投入品级及来源、验收及拒收质量、公用工程计量基准、实际处理路线及流标识缺口 |
| required_quality_disclosure | 披露覆盖情况、皮重及仪器不确定度、未解决的质量差额和公用工程差额、数据缺口及批次与实物匹配控制 |
| update_trigger | 所有权或计费基准、散装放行条件、加工范围、配料身份、公用工程供应或处理路线变化时重新评估 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-notes` | `official_guidance` | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | CPC 3.0 解释性注释第 473–475 页，说明加工费、所有权及相关食品制造服务边界 |
| `unsd-cpc3-sauces` | `official_guidance` | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/23995 | 产出的混合调味品所对应的货物分类 |
| `unsd-isic4-other-food` | `official_guidance` | https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/1079 | 调味汁与调味品制造活动边界 |
| `viscofill-toll-blending` | `literature` | https://viscofill.eu/en/services/mixing-and-blending/ | 加工商公布的液态调味汁委托混配业务，说明客户出具实物投入、持续保有产权、单独收费以及可选的散装成品返还 |
| `palmetto-toll-sauce` | `literature` | https://palmettocanning.com/services/ | 加工商公布的委托加工及灌装业务，由客户提供实物配料和包装材料 |
| `annies-chelten-manufacture-2011` | `literature` | https://www.sec.gov/Archives/edgar/data/1431897/000119312512104829/d261388dex1017.htm | 公开备案的橄榄油与红葡萄酒醋调味汁委外生产协议及工厂放行证明，其商业与包装条款未证明本规则要求的所有权和散装交接点 |
| `epa-specialty-food-effluent` | `literature` | https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=9101F008.TXT | 美国环保署厂址调查附录 A 的工厂 I 和 J，区分调味汁混配与装瓶，以及加工废水与清洗废水。本规则未采用其中的路线因子。 |
| `jrc-fdm-bref-2019` | `handbook` | https://bureau-industrial-transformation.jrc.ec.europa.eu/sites/default/files/2020-01/JRC118627_FDM_Bref_2019_published.pdf | 欧洲食品、饮料和乳品工业最佳可行技术参考文件第 2.2 节，为水、电能、废水清单及处理提供背景 |
