---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-miscellaneous-household-utensils-cutlery-cro-b6d5ca6f
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 餐具专门店全新瓷质餐盘单盘柜台零售

## 1. 范围与适用性

本候选方法覆盖原状销售的全新瓷质餐盘单件实体餐具专门柜台零售，适用受支持的plate_route及class_scope规则。完整单盘为一项参考服务，不是餐具套装；直径/型号和实际盘体/表面处理/包装按g变化。板岩外观不等于石材组成或Premium Porcelain认证。实际保护纸仍按现有材料方法采集；短时目检保留原件身份，不纳入食品使用/洗涤/修理或出厂套装拆售。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-miscellaneous-household-utensils-cutlery-cro-b6d5ca6f |
| classification_refs | CPC3.0:62245；narrower瓷质家用餐具专业店子集 |
| covered_products | 原状销售的全新瓷质餐盘单件实体餐具专门柜台零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 套装、非瓷盘体路线；出厂套装拆售；二手/接触食品转售；洗涤/烧制/修理/食品演示；线上/虚拟订单/顾客配送 |
| representative_product | 地区目录SKU VB1042402620白色哑光板岩外观瓷盘；实际地区配置及当地批次须独立现场核实；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 专业店接收→干态货架及目检→保护纸→有人结账→最终有效验收；有条件退回、展示、QA和残余处理 |
| market_state | 全新干态完整单盘；展示原盘及开封、退回和损坏状态分列 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 一项指定餐盘专业店柜台完成零售服务 |
| 数量要求 | 1件最终有效验收原盘的服务 |
| 性能要求 | 实际款号批次盘体表面处理及完整干态单盘验收；来源包装去向可追溯 |
| 使用寿命或周期 | 一次经修正原池服务周期，含迟到验收撤销及责任闭合 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 全新瓷质餐盘单盘餐具专门店柜台零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际专业门店及有人柜台路线; 实际厂家款号及原始批次区域版本; 实际盘体表面处理及附着组件BOM; 合法全新单盘销售及干态完整验收状态; 原包装及独立来源向量原生分母; 前瞻同质核算池截止及版本; 最终验收及独立实物保管事件; S/F/T/O原始来源责任及继续接收方; 实际支持对象及寿命范围; 全期no_plant_route证明：全部实际直接共享房东租赁临时备用服务区域及营业闭店闲置维护期间均无空间供热制冷、外购热冷、固定燃烧或制冷剂设备; 全部供应方范围原生D已实施层及阶段重叠图; 完整性不确定性及未决身份披露; configuration_ID; 瓷质盘体、颜色、釉面/表面处理、盘径形状、附着部件及原包装; configuration_source_ID; configuration_BOM_revision |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | retail_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Q_h是最终有效不同原盘的独立计数；service_quantity；不得以标称盘kg换算。 |
| mass_gate | carton; wrap; receipt; interleaf; broken_porcelain; dry_residual; porcelain_treatment; residual_treatment;  | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 实际同状态校准毛重减独立外部皮重；各门口独立测量；physical_ledgers；packing_quantity；treatment_activity。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际新原盘在专业店接收；独立先前W/I及全部外包装来源 |
| starting_condition_role | 增量零售服务入场门口 |
| product_classification_scope | CPC3.0:62245陶瓷家用品3722窄子集 |
| recursive_input_rule | 不得将成功商品递归计入RETAIL；failed_plate保留原F W/I，展示保留T来源，均一次 |
| upstream_dataset_requirement | 实际完整独立来源向量原生单位分母BOM及互斥阶段；未知阻止数据集完整 |
| disclosure | 须披露服务边界、来源责任、实际路线设备包装、不完整身份及独立科学审核 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_parameters | all inventory rows | 本类别接纳分别有证据的配置：瓷质盘体、颜色、釉面/表面处理、盘径形状、附着部件及原包装。品牌、目录型号、品种名、具体尺寸及包装件数为溯源参数，不是排他准入门槛。保留已声明产品类别、零售渠道、养护/操作、设施及围护路线约束。采集前固定configuration_ID=g及实际完整BOM、原来源/分母与验收规格；配置变化须分别具备身份、来源和数量记录。一项参考服务仍为一个最终有效完整原件交接，内部部件、药片、纸张或枕套不增加服务Q。每个具体产品/废物流行绑定一个实际g、实物状态、流身份及属性/单位；不得把多配置混合物绑定到一个案例UUID，也不得沿用案例质量、组成、来源向量、性能或排放系数。新增实际材料、载体或资源路线须先具备自身原子行及固定方法才可完整，未知不作零。按原件及g分别核对库存、失败、退回与S/F/T/O。同质g按实际归属原始分子及独立对账Q_g计算；披露构成的同类混合汇总只在来源归属后合并相容交换身份/属性/单位的原始量，再除以全部最终有效服务数一次，保留各g及构成，不据此认定产品性能等同。Q_g=0不能生成单位结果，其实际归属失败/闲置负担须保留于原责任池及适用混合总量，不能丢弃。分类关系保持narrower；本候选范围修订不代表mapping已接受、独立科学批准或流身份已解决。 |  |
| plate_route | 所有清单行 | 准入实体餐具专门店人工服务的单件全新瓷盘选购、目检、干态搬运、保护纸包装、付款及柜台交付。品牌、货号、标称直径和地区不是门槛。核验实际分店/渠道、供应批次/版本、瓷盘体和完整表面/BOM/包装、实测尺寸/质量及合法单盘销售。地区目录/精品店案例仅证明销售对象/渠道，不证明制造商运营/授权、分店库存、完整LCI或精确BOM。运输箱内逐盘溯源商品不等于出厂餐具套装。排除套装、拆套、其他材料/表面路线、二手/食品接触转售、洗涤/烧制/修理/食品演示、线上/虚拟订单和配送。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | un-cpc-62245; rsa-plate-catalogue; bicester-boutique |
| class_scope | 所有清单行 | 可复用类别：原状销售的全新瓷质餐盘单件实体餐具专门柜台零售。完整单盘为一项参考服务，不是餐具套装；直径/型号和实际盘体/表面处理/包装按g变化。板岩外观不等于石材组成或Premium Porcelain认证。实际保护纸仍按现有材料方法采集；短时目检保留原件身份，不纳入食品使用/洗涤/修理或出厂套装拆售。 采集前按厂家场址地区、实际瓷盘体配方及烧制路线、实际声明颜色和表面处理、型号批次版本、完整附着组件和包装BOM、独立实测餐盘尺寸质量及实际单盘验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62245; rsa-plate-catalogue; bicester-boutique |
| service_gate | retail_service; failed_plate | 以逐一识别餐盘的实际入店接收为起点，并独立记录该门口之前的出厂生产W与上游及入场运输I。以修正后的最终有效顾客验收及已解决的责任、保管和废物去向为终点，含迟到撤销。在采集前声明同一配置滚动核算池h及截止日和版本，将全部失败、闲置及零销售子期保留其中。Q_h按具有一次当前有效柜台完成验收的不同original_ID计数，不得再从有效状态计数中重复扣撤销。验收仍有效的纯财务退款或折扣不改变Q。实际验收撤销即使无移动也从Q移除该原盘。顾客保管本身不是验收。Q=0保持不可归一化，不得删除分子或并入不同配置。 | ghg-product-2011 |
| original_plate_background | failed_plate; display_plate | 原盘来源责任保持互斥S/F/T/O，须有实际source_ID和逐原盘已恢复制造及入场向量；独立供应方参考与这些已归属向量分开。S为最终有效验收商品：W_S/I_S仅属于另行命名的GOODS系统，不进入增量RETAIL。F为不可逆失败且无外部证据证明继续承担背景责任的原盘：failed_plate实际投入N_F/Q；其原始来源分子逐失败原盘相加W_owned_i_x+I_owned_i_x各一次；证实N_F=0时省略该分支，不计算W_F/N_F。T为有记录的供应商、内部或其他系统继续承担责任，O为未决或开放责任。退供应商不自动免除背景。必须保留T的具体接收方并审核责任完成；O阻止完整性。破损或开封退货不自动为F或废物。长期一般展示将同一原盘W/I转入display_plate的T并按寿命分配，不得F再加一次新购。该路线排除展示品后续转售，发生时须修订为守恒方法。迟到状态或来源变更替换原h的分子、Q及全部去向，不得再计入另一池。 原盘i实际件数1，恢复W_owned_i_x=(1 Item(s)/D_W_i)*B_W_i_x，独立有证据正D_W_i须为匹配完整盘Item(s)；或保留有证明已展开同一原盘的单盘原始W。每个实际入场事件以相同实际事件原生单位恢复I_event_i_x=(u_I_event_i/D_I_event_i)*B_I_event_i_x，或保留有证明已展开已归属event_raw_I_i_x；然后I_owned_i_x为其互斥事件之和。实际载货、空驶及驻车事件先按logistics_activity处理，再施加S/F/T/O责任；真实本地手工移交按job_method、asset_method或electricity_quantity取得实际实测人工、资产及电力阶段，并与接收后零售按精确来源时间阶段去重，不能默认零或虚构道路车次。W/I别名仅表示这些已恢复逐原盘交换向量，不得再除供应方D或将单盘已归属事件乘N_F。N_F仅为选作F的原盘件数；须逐来源相加实际原始向量后再除Q。 已用于恢复I_owned_i_x的运输来源范围按logistics_activity标ORIGINAL_I。F在RETAIL中仅由failed_plate承载，不再同时展开独立运输卡。S的I仅属独立GOODS，T/O保留声明的原始责任。实际接收后零售或逆向运输是不同历史用途，未在其他来源中包含时仍可进入RETAIL_STANDALONE。 |  |
| physical_ledgers | retail_service; intact_unaccepted; broken_porcelain; dry_residual | 采用仅商品的件数库存方程C_close=C_open+receive+customer_return+internal_in-gross_customer_handover-supplier_dispatch-internal_out-condemn-confirmed_missing。按唯一(original_ID,event_ID)计数；gross_customer_handover包含已验收与从未验收的全部实际交付，各计一次。状态编辑不构成实物退出。重复实际移动是新事件，不是新生产或新服务。报废是商品转HELD_WASTE，不是废物发运。独立称量完整废物kg：H_close=H_open+condemned_kg+other_generation+returned_waste_kg-dispatched_kg-sample_exit_kg+measured_state_change_kg-confirmed_missing_kg。实测减预测的有符号残差仅作质量核对：正值为实测库存多出，负值为缺少，不得代入残差强行平衡。每个废物托运批使用实际经校准毛重减外部皮重，保存载体、状态、接收方、发运和退回ID；不得再次以库存修正实际发运质量。当前保管快照不是产品产出。intact_unaccepted仅记录无当前有效验收的实际完整干态原盘柜台或供应商外部移交，作为不表征环境负荷的保管附属输出；背景责任独立。破碎、锐利或食品污染载体不能使用完整原盘卡。分离瓷质废物与接收方实际接受的干态残余废物互不重叠。实际食品污染或其他不相容退回状态须补充对应扩展后才能完整。 |  |
| packing_scope | carton; wrap; bag; receipt; dry_residual; interleaf; roll_core | 允许的入场外包装仅为实际完整瓦楞运输箱（含箱体、封口、胶粘剂、标签及印刷完整BOM）及无涂层纸隔片；实际供应商BOM须确认全部原始外包装，并将任何出厂已包含来源与盘体W分开。存在其他原始材料则不满足路线适用性，不能填零。顾客保护使用实际无涂层牛皮纸，及可选完整纸提袋，须有袋体、提手、胶粘剂和印刷的完整BOM；收据使用包括涂层的实际热敏纸，排除实测卷芯及独立外包装。完整袋件数不等于纯纸kg。已用、可复用、未用原件、已印在制纸、顾客移交、损失、容器残留和干残余去向各自独立。供应商单组件原始B/D与完整原包装向量为互斥模式；已包含的纸箱不得再次添加。原厂外包装和零售包装的制造及独立入场运输按packing_quantity的原始来源首次开用或领用责任一次归属，与盘体S/F独立。 纸箱kg为完整纸箱，不是纯纸板kg。隔片与零售牛皮纸为不同同质来源及卡。每个实际一次性收据纸板卷芯独立记录完整卷芯件数及原生D；独立卷外纸或纸盒来源按对应具名组件卡纳入。允许的独立外包装仅为纸及纸箱；实际相反材料须扩展后才能适用。本纸kg及卷芯件数组件卡须有实际独立证据的供应方组件向量；未分解且以件数为原生单位的整卷向量不能用于这些卡。原始向量须守恒，不得按纸质量或件数拆整卷负荷，也不得重复已含卷芯或纸盒。原生单位匹配的完整纸箱、袋或卷芯包保持完整。 |  |
| support_scope | 所有清单行 | 通过具名卡片与固定方法纳入全部实际必要的房间及建筑、货架、柜台、固定灯具、收银计算机、热敏打印机、网络网关、支付终端、摄像机、录像机、检查托盘、日常秤、废物收集桶、长期展示盘、日常清洁、管理、网络支付安防及QA、运输和处理。每张资产卡表示一件实际独立识别、具有完整型号及BOM的物理对象，并含完整制造、安装、维护与终端处理向量，不是无关维修材料集合。建筑结构排除另列装修及设备、无加热通风扇、本地运行交流电和清洁。货架排除展示盘；柜台排除收银计算机、打印机和支付终端；摄像机排除录像机及网关。完整来源仅在原始BOM及阶段证据支持下包含其实际附件。不预设供应商或既有完整合同。必须恢复供应方全部实际阶段；来源或BOM不明则不完整。只有前瞻性独立用途计划及实际共享来源归属支持时，专门增量LCA研究仪器才可排除；日常收货和零售检查设备仍须纳入。 每个来源特定卡实例为一种实际同质对象型号及BOM；不得先相加异质资产件数再展开V。实际型号可待采集，但须分别保留每件原始对象。 实际卫生使用及预留卫生容量分别按sanitary_access、sanitary_capacity和sanitary_quantity纳入，由cp_sanitary采集。不得默认cleaning已含，也不得因网页未写而视为不存在。实际有界完整卫生来源仅在全部实际组分阶段及原生范围有证据时保持完整；不预设Bicester合同。 |  |
| no_plant_route | 所有清单行 | 本窄路线要求全部实际直接、共享、房东、租赁、临时和备用服务区域在营业、闭店、闲置和维护全期均无空间供热制冷、外购热冷、固定燃烧或制冷剂设备。通过cp_assets核实完整实际平面图、设备及房东台账、合同电表范围和全期检查。产品目录和店铺页面均不证明此条件；实际存在此类设备则本路线不适用，须具体编写原子公用设施、设备和组分方法后才能完整。证据未知保持不完整，不能视为不存在或零。被动通风及无加热通风扇、灯具、零售IT安防及其实际运行交流电仍纳入；不得因设备排除而删除日常设备。 |  |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 原盘及柜台验收 | required | 实际存在纳入；完整不存在证据仅省略缺席卡；未知不完整 | 原盘及柜台验收 | 每参考流；保留原始台账 |
| packing | 实际保护包装及收据 | required | 实际存在纳入；完整不存在证据仅省略缺席卡；未知不完整 | 实际保护包装及收据 | 每参考流；保留原始台账 |
| support | 具名设施资产及支持服务 | required | 实际存在纳入；完整不存在证据仅省略缺席卡；未知不完整 | 具名设施资产及支持服务 | 每参考流；保留原始台账 |
| logistics | 实际分模式运输 | conditional | 实际存在纳入；完整不存在证据仅省略缺席卡；未知不完整 | 实际分模式运输 | 每参考流；保留原始台账 |
| residual | 实际残余发运及处理 | conditional | 实际存在纳入；完整不存在证据仅省略缺席卡；未知不完整 | 实际残余发运及处理 | 每参考流；保留原始台账 |

### 过程：原盘及柜台验收 (`retail`)

#### 输入

##### 产品流

###### 原接收门口的全新瓷质餐盘 (`failed_plate`)

实际不可逆失败原盘的来源等价投入；W仅含完整盘体、表面处理及实际原附着组件，外包装与入场I独立互斥。不得向全部入场盘收取背景。

- 选定流：原接收门口的全新瓷质餐盘
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_F/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_retail`
- 来源：

#### 输出

##### 产品流

###### 全新瓷质餐盘单盘餐具专门店柜台零售服务 (`retail_service`)

一件原盘最终有效验收对应的有人柜台完成服务；服务不是餐盘制造产品。

- 选定流：全新瓷质餐盘单盘餐具专门店柜台零售服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_retail`
- 来源：un-cpc-62245; rsa-plate-catalogue; bicester-boutique

###### 无有效验收而移交的完整干态原瓷质餐盘 (`intact_unaccepted`)

实际同状态柜台或供应商外部保管移动，为不表征负荷的附属流，须有具名接收方及继续背景状态；不是第二次制造产出或废物。

- 选定流：无有效验收而移交的完整干态原瓷质餐盘
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：实际唯一完整盘移交件数/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_retail`
- 来源：

### 过程：实际保护包装及收据 (`packing`)

#### 输入

##### 产品流

###### 瓦楞纸板运输箱 (`carton`)

一种实际材料或一种完整袋配置。保留供应商型号、BOM、实测原始单位及互斥制造和入场来源；不得假定标称质量或通用包装。

- 选定流：瓦楞纸板运输箱
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：实际已归属原始数量/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_packing`
- 来源：

###### 无涂层牛皮保护纸 (`wrap`)

一种实际材料或一种完整袋配置。保留供应商型号、BOM、实测原始单位及互斥制造和入场来源；不得假定标称质量或通用包装。

- 选定流：无涂层牛皮保护纸
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：实际已归属原始数量/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_packing`
- 来源：

###### 完整纸提袋 (`bag`)

一种实际材料或一种完整袋配置。保留供应商型号、BOM、实测原始单位及互斥制造和入场来源；不得假定标称质量或通用包装。

- 选定流：完整纸提袋
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：实际已归属原始数量/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_packing`
- 来源：

###### 含涂层热敏收据纸 (`receipt`)

一种实际材料或一种完整袋配置。保留供应商型号、BOM、实测原始单位及互斥制造和入场来源；不得假定标称质量或通用包装。

- 选定流：含涂层热敏收据纸
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：实际已归属原始数量/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_packing`
- 来源：

###### 无涂层餐盘纸隔片 (`interleaf`)

一种实际独立识别的原始包装组件，须有完整供应方型号BOM及原生单位匹配来源。须有实际组件向量；同原生单位匹配的完整纸箱、袋或卷芯包可保持完整。未分解且件数原生整收据卷向量不能用于这些组件卡。

- 选定流：无涂层餐盘纸隔片
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：实际已归属原始组件数量/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_packing`
- 来源：

###### 完整热敏收据卷纸板卷芯 (`roll_core`)

一种实际独立识别的原始包装组件，须有完整供应方型号BOM及原生单位匹配来源。须有实际组件向量；同原生单位匹配的完整纸箱、袋或卷芯包可保持完整。未分解且件数原生整收据卷向量不能用于这些组件卡。

- 选定流：完整热敏收据卷纸板卷芯
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：实际已归属原始组件数量/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_packing`
- 来源：

### 过程：具名设施资产及支持服务 (`support`)

#### 输入

##### 产品流

###### 电力，交流电 (`retail_ac`)

实际本地零售固定照明、普通IT安防、柜台作业及不调温无加热通风扇的使用点交流电。no_plant_route排除服务性供热制冷及热泵设备，不纳入假设设备。电压、供应方及组合须实际数据集绑定。完整供应、维护及清洁已含阶段仅按精确电路和事件范围排除。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：sum E_h_MJ/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_power`
- 来源：

###### 完整店铺房间结构组装体寿命供给 (`building`)

一件独立识别的物理对象，须有完整实际型号、BOM及互斥来源阶段。实际附件、替换件、自身运输和终端载体经asset_method纳入；本地运行交流电和清洁分列。仅实际存在触发该卡；证实不存在可省略，未知则不完整。

- 选定流：完整店铺房间结构组装体寿命供给
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整餐具陈列货架寿命供给 (`rack`)

一件独立识别的物理对象，须有完整实际型号、BOM及互斥来源阶段。实际附件、替换件、自身运输和终端载体经asset_method纳入；本地运行交流电和清洁分列。仅实际存在触发该卡；证实不存在可省略，未知则不完整。

- 选定流：完整餐具陈列货架寿命供给
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整销售柜台寿命供给 (`counter`)

一件独立识别的物理对象，须有完整实际型号、BOM及互斥来源阶段。实际附件、替换件、自身运输和终端载体经asset_method纳入；本地运行交流电和清洁分列。仅实际存在触发该卡；证实不存在可省略，未知则不完整。

- 选定流：完整销售柜台寿命供给
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整固定灯具寿命供给 (`luminaire`)

一件独立识别的物理对象，须有完整实际型号、BOM及互斥来源阶段。实际附件、替换件、自身运输和终端载体经asset_method纳入；本地运行交流电和清洁分列。仅实际存在触发该卡；证实不存在可省略，未知则不完整。

- 选定流：完整固定灯具寿命供给
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整收银计算机寿命供给 (`pos`)

一件独立识别的物理对象，须有完整实际型号、BOM及互斥来源阶段。实际附件、替换件、自身运输和终端载体经asset_method纳入；本地运行交流电和清洁分列。仅实际存在触发该卡；证实不存在可省略，未知则不完整。

- 选定流：完整收银计算机寿命供给
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整热敏收据打印机寿命供给 (`printer`)

一件独立识别的物理对象，须有完整实际型号、BOM及互斥来源阶段。实际附件、替换件、自身运输和终端载体经asset_method纳入；本地运行交流电和清洁分列。仅实际存在触发该卡；证实不存在可省略，未知则不完整。

- 选定流：完整热敏收据打印机寿命供给
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整网络网关寿命供给 (`gateway`)

一件独立识别的物理对象，须有完整实际型号、BOM及互斥来源阶段。实际附件、替换件、自身运输和终端载体经asset_method纳入；本地运行交流电和清洁分列。仅实际存在触发该卡；证实不存在可省略，未知则不完整。

- 选定流：完整网络网关寿命供给
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整支付终端寿命供给 (`terminal`)

一件独立识别的物理对象，须有完整实际型号、BOM及互斥来源阶段。实际附件、替换件、自身运输和终端载体经asset_method纳入；本地运行交流电和清洁分列。仅实际存在触发该卡；证实不存在可省略，未知则不完整。

- 选定流：完整支付终端寿命供给
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整安防摄像机寿命供给 (`camera`)

一件独立识别的物理对象，须有完整实际型号、BOM及互斥来源阶段。实际附件、替换件、自身运输和终端载体经asset_method纳入；本地运行交流电和清洁分列。仅实际存在触发该卡；证实不存在可省略，未知则不完整。

- 选定流：完整安防摄像机寿命供给
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整安防录像机寿命供给 (`recorder`)

一件独立识别的物理对象，须有完整实际型号、BOM及互斥来源阶段。实际附件、替换件、自身运输和终端载体经asset_method纳入；本地运行交流电和清洁分列。仅实际存在触发该卡；证实不存在可省略，未知则不完整。

- 选定流：完整安防录像机寿命供给
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整零售检查托盘寿命供给 (`tray`)

一件独立识别的物理对象，须有完整实际型号、BOM及互斥来源阶段。实际附件、替换件、自身运输和终端载体经asset_method纳入；本地运行交流电和清洁分列。仅实际存在触发该卡；证实不存在可省略，未知则不完整。

- 选定流：完整零售检查托盘寿命供给
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整日常零售秤寿命供给 (`balance`)

一件独立识别的物理对象，须有完整实际型号、BOM及互斥来源阶段。实际附件、替换件、自身运输和终端载体经asset_method纳入；本地运行交流电和清洁分列。仅实际存在触发该卡；证实不存在可省略，未知则不完整。

- 选定流：完整日常零售秤寿命供给
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整废物收集桶寿命供给 (`waste_bin`)

一件独立识别的物理对象，须有完整实际型号、BOM及互斥来源阶段。实际附件、替换件、自身运输和终端载体经asset_method纳入；本地运行交流电和清洁分列。仅实际存在触发该卡；证实不存在可省略，未知则不完整。

- 选定流：完整废物收集桶寿命供给
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 原瓷质餐盘长期展示盘寿命供给 (`display_plate`)

一件独立识别的物理对象，须有完整实际型号、BOM及互斥来源阶段。实际附件、替换件、自身运输和终端载体经asset_method纳入；本地运行交流电和清洁分列。仅实际存在触发该卡；证实不存在可省略，未知则不完整。

- 选定流：原瓷质餐盘长期展示盘寿命供给
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 预留零售表面清洁任务 (`cleaning`)

一种实际有界服务，须有独立完整原始原生活动、供应方向量及全部阶段和责任证明。人工及处理阶段不允许隐去独立运输、处理或资产份额。不预设实际供应方或全服务合同。

- 选定流：预留零售表面清洁任务
- 流属性/单位：面积 / m2
- 数量规则：sum实际已归属q_j_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_jobs`
- 来源：

###### 预留零售管理人工服务 (`admin`)

一种实际有界服务，须有独立完整原始原生活动、供应方向量及全部阶段和责任证明。人工及处理阶段不允许隐去独立运输、处理或资产份额。不预设实际供应方或全服务合同。

- 选定流：预留零售管理人工服务
- 流属性/单位：时间 / h
- 数量规则：sum实际已归属q_j_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_jobs`
- 来源：

###### 原始申请或预留餐盘检测任务 (`qa`)

一种实际有界服务，须有独立完整原始原生活动、供应方向量及全部阶段和责任证明。人工及处理阶段不允许隐去独立运输、处理或资产份额。不预设实际供应方或全服务合同。

- 选定流：原始申请或预留餐盘检测任务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum实际已归属q_j_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_jobs`
- 来源：

###### 零售网络数据传输服务 (`network`)

一种实际有界服务，须有独立完整原始原生活动、供应方向量及全部阶段和责任证明。人工及处理阶段不允许隐去独立运输、处理或资产份额。不预设实际供应方或全服务合同。

- 选定流：零售网络数据传输服务
- 流属性/单位：数据量 / GB
- 数量规则：sum实际已归属q_j_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_jobs`
- 来源：

###### 原始支付授权申请处理 (`payment`)

一种实际有界服务，须有独立完整原始原生活动、供应方向量及全部阶段和责任证明。人工及处理阶段不允许隐去独立运输、处理或资产份额。不预设实际供应方或全服务合同。

- 选定流：原始支付授权申请处理
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum实际已归属q_j_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_jobs`
- 来源：

###### 预留零售安防录像存储容量服务 (`remote_storage`)

实际预留十进制GB*h存储容量，含空置预留容量；已占用字节库存为独立质量核对。本地录像机运行仍为本地交流电；远端供应方资本及能源保留在本完整来源。

- 选定流：预留零售安防录像存储容量服务
- 流属性/单位：数据量*时间 / GB*h
- 数量规则：sum实际已归属q_j_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_jobs`
- 来源：

###### 完整无加热通风扇寿命供给 (`ventilation_fan`)

一台实际无加热通风扇，含完整电机、外壳、控制及附件BOM和互斥寿命来源。供热制冷功能不属no_plant_route；实际存在须有证明，未知不完整。

- 选定流：完整无加热通风扇寿命供给
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 预留零售网络接入线路服务 (`network_access`)

实际预留接入线路小时，含闲置及未用可用性。仅有精确互斥来源阶段证据时另列传输处理；全含接入来源的流量阶段只计一次。

- 选定流：预留零售网络接入线路服务
- 流属性/单位：时间 / h
- 数量规则：sum实际已归属q_j_h/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_jobs`
- 来源：

###### 完整卫生设施使用次服务 (`sanitary_access`)

一次实际唯一识别的员工、顾客或共享设施使用，按冻结的同使用者本次到访或班次用途时间图归属。须有实际使用所需完整供水、皂纸、污水及支持阶段来源范围证明；不预设供应方、合同或成功使用因子。

- 选定流：完整卫生设施使用次服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：实际已归属原生卫生活动/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_sanitary`
- 来源：

###### 预留卫生设施容量服务 (`sanitary_capacity`)

实际预留设施小时，含闲置及未用可用性，与实物使用次计数分开。即使没有成功或实际使用，仍保留真实待机资源。

- 选定流：预留卫生设施容量服务
- 流属性/单位：时间 / h
- 数量规则：实际已归属原生卫生活动/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_sanitary`
- 来源：

### 过程：实际分模式运输 (`logistics`)

#### 输入

##### 产品流

###### 载货运输 (`loaded_freight`)

实际匹配的观测模式及供应方原生分母；完成、失败和退回移动均保留。省略独立阶段前须核实供应方确实已含该模式。

- 选定流：载货运输
- 流属性/单位：质量*距离 / tkm
- 数量规则：standalone_loaded_tkm/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_logistics`
- 来源：

###### 致因预留空车移动 (`empty_freight`)

实际匹配的观测模式及供应方原生分母；完成、失败和退回移动均保留。省略独立阶段前须核实供应方确实已含该模式。

- 选定流：致因预留空车移动
- 流属性/单位：车辆距离 / vehiclekm
- 数量规则：standalone_empty_vehiclekm/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_logistics`
- 来源：

###### 致因预留动力驻车运行 (`idle_freight`)

实际匹配的观测模式及供应方原生分母；完成、失败和退回移动均保留。省略独立阶段前须核实供应方确实已含该模式。

- 选定流：致因预留动力驻车运行
- 流属性/单位：车辆时间 / vehicleh
- 数量规则：standalone_idle_vehicleh/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_logistics`
- 来源：

### 过程：实际残余发运及处理 (`residual`)

#### 输入

##### 产品流

###### 分离瓷质餐盘废物完整处理 (`porcelain_treatment`)

仅针对该载体实际完整处理的唯一原始处理前kg的实际来源；接收、部分处理及退回状态须保留各实际阶段资源。

- 选定流：分离瓷质餐盘废物完整处理
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：sum U_target_kg/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_residual`
- 来源：

###### 已接受干态零售残余废物完整处理 (`residual_treatment`)

仅针对该载体实际完整处理的唯一原始处理前kg的实际来源；接收、部分处理及退回状态须保留各实际阶段资源。

- 选定流：已接受干态零售残余废物完整处理
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：sum U_target_kg/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_residual`
- 来源：

###### 实际废物搬运设备资源服务 (`partial_handling`)

拒收、未完成及搬运阶段实际同阶段设备小时，每个剩余层按匹配实测质量停留积分分配；不得用成功完整处理kg因子。

- 选定流：实际废物搬运设备资源服务
- 流属性/单位：时间 / h
- 数量规则：sum已归属H_stage/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_residual`
- 来源：

#### 输出

##### 废物流

###### 分离的破碎瓷质餐盘废物 (`broken_porcelain`)

实际完整发运载体，kg排除外部称量容器皮重。声明组分、含湿状态和锐利状态接收条件；不得重复所含组件或把状态变化当发运。

- 选定流：分离的破碎瓷质餐盘废物
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：sum实际D_kg/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_residual`
- 来源：

###### 接收方已接受的干态零售残余废物载体 (`dry_residual`)

实际完整发运载体，kg排除外部称量容器皮重。声明组分、含湿状态和锐利状态接收条件；不得重复所含组件或把状态变化当发运。

- 选定流：接收方已接受的干态零售残余废物载体
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：sum实际D_kg/Q_h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_residual`
- 来源：

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| once_only | 所有清单行 | 优先将实测直接来源细分。每个原始来源、事件及阶段范围只有一个责任归属，采用互斥RAW原始总量或NORMALIZED供应方向量模式。以独立有限正原生D_m、原始来源、核算池、版本、属性、单位及完整阶段证据，恢复归一化z_m_x为实际原始B_m_x=z_m_x*D_m；实际目标活动q_m与D_m独立。已经分配到SOURCE、CONSIGNMENT、CARRIER或FINAL_OWNER的范围以其实际已分配数量起算，不得使用全来源数量仅删一个系数；只跳过有记录已实施层。将原始完整向量与所有直接及共享分区对账。仅相同交换、属性和单位的原始分子可相加，最后除Q一次。保留失败及未用预留、闭店和闲置时段以及零成功服务的实际资源。纯直接或证实不存在共享来源时省略该未定义比值；未知不是不存在。不同供应方不证明阶段互斥。 | ghg-product-2011 |
| asset_method | building; rack; counter; luminaire; pos; printer; gateway; terminal; camera; recorder; tray; balance; waste_bin; display_plate; ventilation_fan | 每件独立识别物理对象a的实际n_a=1 Item(s)，并须有原始对象、型号、BOM、状态、属性、单位、来源及版本证明。asset_source_mode互斥。COMPLETE_OBJECT使用真实同对象同范围完整寿命包：V_a_x=(n_a/D_complete_a)*B_complete_a_x，D_complete_a为有独立证据的正Item(s)分母；或保留已针对该精确一件对象展开的V_complete_owned_a_x。其实际已含制造、安装、维护、运输及终端阶段保持完整，不再从外部加这些事件，已展开对象向量不能再除分母。ASSEMBLED_OBJECT采用V_a_x=(n_a/D_manufacture_a)*B_manufacture_a_x+sum_e(X_event_a_e_x)，制造有自己的正Item(s)分母；每个实际单对象安装、运输、维护或终端事件分别恢复X_event_a_e_x=(u_event_a_e/D_event_a_e)*B_event_a_e_x，u_event与D_event必须使用相同实际原生单位及相同事件、状态和阶段范围；或保留有证明已展开的event_raw_x。先以logistics_activity、treatment_activity及适用任务或物理方法取得实际一件对象事件活动，再相加。不得将单对象事件加进多对象制造B后再除制造D。须有事件来源范围、已实施层及原始阶段互斥图；范围未知或必要事件缺失即不完整。制造和事件部分互斥，共同组成完整一件对象V后才施加一次寿命分配；门店当前运行交流电及清洁仍在V之外。旧新V均使用相同完整一件对象范围、实际件数1及每个组成项独立恢复的分母；修正替换每个历史完整分子，不只替换制造。e_a_h以物理对象小时计，预计寿命L_a使用相同对象小时，f_a_h=e_a_h/L_a；全部历史份额之和<=1。建筑将一个建筑小时按实际互斥室内水平楼面多边形划分，排除墙体、竖井和室外，共用通道按冻结的受益方预留陈列楼面m2分配；货架按实际可用水平层板多边形，排除立柱及空隙；灯具、摄像机及无加热通风扇按冻结实际服务楼面或视场并集，重叠面积不重复；其他对象将每个物理时间轴按所有同时任务原始预留秒数仅分一次。闲置和闭店时段使用同一冻结适格容量图；纯直接暴露为完整时间轴。秒除3600一次。退役时f_final_a_h=e_actual_a_h/sum_all_h(e_actual_a_h)，替换每个历史分子；寿命、BOM或来源修正采用delta=new_f_a_h*new_V_a_x-old_f_a_h*old_V_a_x，保留旧新原生D及实际对象数量1。不得重启制造或将未解释余量全部归给退役h。实际拆除载体是实测拆除材料，不是接收端的完整建筑。display_plate沿用原W/I向量，不是重新采购。 |  |
| job_method | cleaning; admin; qa; network; payment; remote_storage; network_access | 每个原始任务j始于实际首次申请或资源预留，以较早者为准；重复及尝试为子阶段，除非实际形成独立新申请。独立原生D_j覆盖全部直接责任方及共享原始活动，不只是目标直接加共享。清洁活动为预订时按实测地面、柜台及层板表面冻结的原始正预留m2，并有互斥受益方预留；实际完成清洁m2为独立质量核对，零作业面积不抹除出行、准备及中止资源。管理活动为时钟及预留记录中的实际原始预留人工小时；QA按不同原始申请或预留任务计数，与结果、取消及样品移交独立。网络活动为原始十进制GB传输量；支付为不同原始授权request_ID，拒绝或撤销重试按实际子阶段关联；存储为独立已分配字节容量时间记录计算的原始预留十进制GB*h，不是传输字节。优先直接细分来源。每个来源阶段划分为B_j_all_x=B_j_unassigned_x+sum_all_h(B_j_exact_h_x)。未分配阶段按冻结q_j_h/D_j分配；B_j_h_x=(q_j_h/D_j)*B_j_unassigned_x+B_j_exact_h_x。精确最终责任阶段保留其实际原生数量及向量，不再展开全任务。实际运输、处理及资本先遵守各自物理方法；冻结任务份额只用于未分配任务来源，不能重复已经完成的最终责任分配。远端供应方保留自身资本与能源；只有证实与本地完全相同的阶段才排除。不预设完整供应包或成功阶段因子；必须核实所有执行、失败、取消及预留范围并守恒。 逐原始服务j，q_j_h=q_direct_j_h+q_shared_j*r_j_h/sum_all_h(r_j_h)；纯直接或证实无共享活动时省略比值。完整原生D_j仍独立实测，涵盖每个直接责任方及共享活动。清洁r为冻结预留表面m2；管理和QA的r为申请前全部责任方预留同阶段人工或处理秒数，含中止及未用预留；支付共享申请r为各原始用途责任方实际原始序列化支付行字节数，不是付款额；网络传输r为实际用途标记的传输字节，共享开销按完整正标记字节图分配；网络接入q为实际预留线路小时，共享r为冻结原始预留带宽bit/s乘时间；存储q及r为实际预留已分配字节*h，已占用字节库存独立。正共享来源无完整正因果驱动量则不完整。不同驱动量族不得相加。全含接入、存储、QA和清洁来源仅排除精确重叠外部因子，不能排除远端供应方资本。服务原生件数、h、m2、GB或GB*h不能用来重新展开精确最终责任资源。个人工资、代谢及家庭消费不属服务来源；实际商务出行和物理办公及零售支持仍纳入。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_class_configuration | retail | all inventory rows | 供应方身份、原配置及收货证据 | configuration_ID; configuration_source_ID; configuration_BOM_revision; actual_label; original_ID; configuration_parameters; actual_component_count; measured_mass_state; source_native_D; source_stage_ID; original_owner; pool_ID; Q_version | 准入前逐配置记录实际标签、完整供应方BOM及来源范围，核实原件收货、部件数量和包装状态。采集scope_parameters及参考限定信息要求的每项参数，核实而非复制目录案例。 | 实际声明尺寸/件数；适用时独立实测同状态kg；保留各来源原单位 | 每次原件收货及配置/来源/BOM修订 | 完整原批群，含失败/退回/持有原件及更正 | 实际准入专门店路线及其来源供应方 | 按configuration_ID及原来源分层，每原件只对账一次，保留失败/零产出层。不以标称替代实际质量，不跨不相容来源身份平均。 | 匹配批次/标签/BOM、独立测量、来源边界、原件ID及明确未解决缺口 |
| cp_retail | retail | retail_service; failed_plate; intact_unaccepted | 原盘、事件、验收及责任台账 | original_ID; event_ID; h; final_valid_acceptance; N_F; W; I; source_ID; responsibility; physical_state; recipient_ID; branch_ID; supplier_ID; region; revision; body_finish_BOM; legal_single_sale; packing_BOM; C_open; C_close; receive; customer_return; internal_in; gross_customer_handover; supplier_dispatch; internal_out; condemn; confirmed_missing; cutoff; source_version; evidence_ID; event_time; transfer_ID; quarantine_status; acceptance_revocation_evidence; source_stage_ID; pool; version; owner; property; unit; D_W_i; B_W_i_x; W_owned_i_x; u_I_event_i; D_I_event_i; B_I_event_i_x; event_raw_I_i_x; I_owned_i_x; W_I_source_mode; original_source_extent_proof; inbound_event_native_unit; inbound_event_ID; inbound_applied_layers; routing_record_ID; routed_extent_ID; routing_destination; destination_source_ID; routing_action; included_stage_proof; routing_version | 在实际接收及每次柜台、退回、移交或报废事件扫描原始款号和批次ID，实际清点识别的原盘；检查干态完整、食品接触及破碎状态和原附着组件。取得供应方完整来源向量、原生分母及构造和包装原始记录；案例目录标称27cm仅为示例；须独立记录实际配置尺寸。截止时独立清点库存，并凭签认原始记录核实每项最终验收和继续接收方责任；保留迟到实际日期及替换版本。实际日常收货秤与托盘在cp_assets中。 汇总义务：按service_quantity与physical_ledgers；原始事件保持未归一化；最终分子除Q_h一次 门店汇总时同一internal transfer_ID出入抵消；实物隔离本身不撤销仍有效验收。 | 原盘及事件Item(s)；W/I与W_owned_i_x/I_owned_i_x为逐原盘交换x单位；制造D_W_i为匹配完整盘Item(s)；入场事件u_I与D_I为相同实际原生运输人工资产电力单位；ID无量纲 | 每次实物事件与状态修订；独立期初期末盘点 | 全部同配置核算池，含失败、零销售时段及迟到退回 | 实际专业门店接收区、货架、柜台和顾客及供应商外部保管 | 每参考流 | 签认接收、验收及撤销、门店路线证明、供应方原件和BOM、实物清点、来源原生D及保管对账 |
| cp_packing | packing | carton; wrap; bag; receipt; interleaf; roll_core | 原始纸、纸箱及纸袋来源和库存领用在制记录 | p; m0_p; n0_p; B_p_x; D_p; q_direct_p_h; q_shared_p; reserved_p_h; source_ID; portion_ID; withdrawal_event_ID; stock_state; source_destination; roll_gross_initial; roll_gross_final; roll_tare; core_kg; wrap_kg; calibration_ID; print_meter_ID; print_AC_MJ; WIP_owner; version; component_type; body_closure_adhesive_label_print_BOM; core_count; component_vectors; source_reference_mode; original_portion_reference_kg_count; original_area_portion; original_total_area; segment_gross; segment_tare; segment_area; uniformity_qualification; uncertainty; retained_portion_ID; gross_start; tare_start; gross_end; tare_end; start_time; end_time; event_free_proof; original_portion_lineage; baseline_version; source_stage_ID; pool; owner; property; unit; packing_source_unit_mode; u_original_p; provider_reference_unit; source_extent_unit; source_state; full_source_BOM; V_original_p_x; N_p_h_x; source_mode; exact_owner_raw_x; exact_owner_stage_extent; unassigned_stage_extent; applied_layers; source_vector_conservation_proof; routing_record_ID; routed_extent_ID; routing_destination; destination_source_ID; routing_action; included_stage_proof; routing_version | 接收时核实每个实际原始纸板、纸或袋型号、完整BOM、物理范围及供应方原生D。用校准秤称每个实际来源、领用及剩余卷，扣独立实测卷芯、外包装和皮重；清点完整袋及纸板卷芯。不采用抽样扩张。逐事件测互斥实际来源部分和原始责任、库存及去向，包括使用前损失和在制打印电表。领用前冻结正共享预留；独立清点或称期末库存。 汇总义务：按packing_quantity；原始来源与归属分别守恒；最后除Q_h一次 执行packing_quantity的source_reference_mode优先序；记录原门口参考部分记录，或实际原始总量部分分段几何和均匀性资格，并独立记录当前库存及无事件初末称重时间校准；不得把当前湿质量作原始来源份额。 核实packing_source_unit_mode、独立实测原始来源u及正供应方D，并有实际同单位、状态和完整BOM证明。先恢复完整原始V，再仅施加一次剩余G/u归属；或保留实际有证明的精确责任原始阶段x。供应方整卷以件数为原生单位时，须有独立证据的纸与卷芯组件向量，不得从质量或件数推导分解。 | 原始纸及纸板kg；完整袋及卷芯Item(s)；预留存储m2*h；打印来源MJ；各B_p_x交换单位及原生D_p；原始部分及分段面积m2；当前kg与原始参考kg分列；无事件时间s；MATERIAL_KG的G/u/D均同状态完整BOM kg；COMPLETE_ITEM的G/u/D均匹配完整袋或卷芯Item(s)；B/V/N保留各交换x单位，供应方D独立 | 每次接收、首次开用、领用、损失、打印或在制移交及截止 | 全部受益方及跨期原始来源完整历史 | 实际门店包装和打印区及供应方原始来源边界 | 每参考流 | 实际BOM及原生D、原始来源ID台账、校准称量、事前预留图、在制与打印来源版本和签认去向 |
| cp_power | support | retail_ac | 寄存器及经校准区间功率记录 | meter_ID; circuit_tree; start; end; documented_reset_or_replacement_correction; multiplier; logger_ID; mean_W; delta_seconds; mode; pool_component; E_direct_h; E_shared_k; d_k_h; served_union_geometry; reserved_capacity; calibration_ID; source_stage_ID; version; source_ID; pool; owner; property; unit | 在区间边界读取实际初末、复位及更换电表寄存器的累计电量读数（kWh），或记录完整互斥时间戳区间的经校准平均W；保留缺测及电路包含拓扑。记录实际有功、闲置和固定来源池、冻结服务面积并集及同设备预留时间图；核对独立父量及供应方或来源阶段排除。 汇总义务：按electricity_quantity；核对父量；最终原始MJ除Q_h一次 | 寄存器kWh；W；s；原始分子MJ；m2*h、同设备预留s或容量*h分别保存 | 每个完整电表或记录仪区间及每次复位、更换或范围变更 | 全部营业、闭店、有功、闲置和维护区间 | 实际直接及共享门店电路树和精确本地支持设备 | 每参考流 | 校准、时钟及缺测记录、实际电路树、寄存器、来源分区和全部受益方驱动量证明 |
| cp_assets | support | building; rack; counter; luminaire; pos; printer; gateway; terminal; camera; recorder; tray; balance; waste_bin; display_plate; ventilation_fan | 单件物理对象寿命及完整历史暴露台账 | a; object_set_ID; model; BOM; V_a_x; source_stage_ID; native_unit; geometry; reserved_floor_m2; shelf_polygons; served_union_geometry; reservation_seconds; physical_timeline_seconds; e_a_h; L_a; f_a_h; e_actual_a_h; old_V_a_x; new_V_a_x; old_f_a_h; new_f_a_h; old_version; new_version; all_history_owner_map; manufacture_installation; maintenance_events; freight_source; terminal_carrier; treatment_source; original_plate_W_I; presence_proof; absence_proof; purpose_plan; calibration_ID; z_m_x; serving_area_map; full_period_plant_inventory; landlord_register; plant_contract_scope; inspection_time; open_closed_idle_maintenance_coverage; source_ID; pool; version; owner; property; unit; asset_source_mode; n_a; D_complete_a; B_complete_a_x; V_complete_owned_a_x; complete_package_extent; D_manufacture_a; B_manufacture_a_x; event_ID; u_event_a_e; D_event_a_e; B_event_a_e_x; event_raw_x; event_source_mode; event_native_unit; event_extent; event_state; event_applied_layers; complete_disjoint_stage_map; old_component_native_map; new_component_native_map; routing_record_ID; routed_extent_ID; routing_destination; destination_source_ID; routing_action; included_stage_proof; routing_version | 逐件识别全部实际对象，件数1，检查完整型号及BOM与精确互斥制造、安装、维修、运输和终端来源；恢复供应方原生向量。以经校准卷尺或测距记录测实际室内楼面、层板和视场并集多边形；以同步时钟记录物理对象启止及原始预留，每台物理设备仅一时间轴。包括日常托盘、秤和收集桶及全部实际来源组件。独立采集同小时单位预计寿命，根据型号、寿命或BOM变更及实际终端证据修订完整历史；保留旧新向量和分母。区分实际缺席的完整证明（仅省略缺席范围）与未知或缺证（不完整），并区分前瞻独立研究用途与日常零售。 汇总义务：按asset_method；先组装对象V再施加寿命份额；替换全部历史；最终除Q_h一次 执行no_plant_route：在每个营业、闭店、闲置及维护区间检查全部平面图，以及直接、共享、房东、租赁、临时和备用服务区域设备和合同电表范围；保留有日期的实际不存在或相反存在证据，不得从目录推断不存在。 区分COMPLETE_OBJECT与ASSEMBLED_OBJECT。取得实际同一件对象完整包范围，或分别以采购件数1及每个实际单对象阶段各自实际原生活动、各自分母和各自向量恢复，或保留有证明已展开原始交换。寿命分配前核对完整同对象来源阶段集；保留旧新全部组成项范围及分母。单对象事件不能再除制造分母。 | 物理对象n_a为Item(s)；完整包及制造D为Item(s)；各事件u_event与D_event为相同实际原生事件单位；各B/V/X为交换x单位；e与L为物理对象h；原时间轴s；几何m或m2；ID无量纲 | 每次采购、首次使用、区间或预留变更、维护、寿命或BOM修订及退役 | 全部历史时段及受益方和对象完整寿命，含零服务区间 | 实际门店及每个纳入的房东、共享、租赁和来源对象 | 每参考流 | 实际原始对象、BOM、原生D、几何、时钟校准、完整历史、互斥来源阶段图及终端实际接收载体 |
| cp_jobs | support | cleaning; admin; qa; network; payment; remote_storage; network_access | 原始服务申请预留及来源阶段记录 | j; request_ID; first_request_time; first_reservation_time; child_attempt_ID; job_type; q_j_h; D_j; all_owner_activity_map; reserved_surface_m2; completed_surface_m2; surface_geometry; reserved_staff_seconds; transmitted_bytes; byte_stock; stock_interval_seconds; authorization_request_ID; B_j_all_x; B_j_unassigned_x; B_j_exact_h_x; B_m_x; D_m; mode; native_unit; actual_stage_scope; source_stage_ID; owner; applied_layers; local_overlap_ID; failed_cancelled_resources; specimen_original_ID; specimen_fate; source_version; calibration_ID; z_m_x; q_direct_j_h; q_shared_j; r_j_h; all_owner_reserved_processing_seconds; serialized_payment_line_bytes; purpose_tagged_bytes; reserved_bandwidth_bit_s; reserved_circuit_seconds; allocated_storage_bytes; allocation_interval_seconds; source_ID; pool; version; property; unit; routing_record_ID; routed_extent_ID; routing_destination; destination_source_ID; routing_action; included_stage_proof; routing_version | 在首次申请或预留时冻结实际任务身份及全部原始责任方容量图。清洁：在预订时测实际原始预留地面、柜台及层板m2，并独立检查完成作业；管理：原始预留人工秒除3600；QA：计原始申请或预留ID，记录每个样品、尝试、取消及实际阶段与去向；网络：读取实际完整传输字节计数器；支付：计不同原始授权申请并关联重试及撤销；存储：逐事件独立记录字节库存和完整互斥时间区间，十进制GB=bytes/1000000000。无关字段族须有实际类型特定不适用证据，不得默认零。取得原始完整原生向量、来源阶段和责任分区，恢复归一化来源及精确最终责任资源范围。 汇总义务：按job_method；先物理定型运输、处理及资产；精确责任资源保留归属；最终除Q_h一次 对存储独立记录已分配容量字节与已占用字节库存及每个预留区间；对接入记录实际线路秒及冻结全部责任方带宽预留。执行job_method固定类型特定q/r方程；保留原始序列化支付行字节及全部责任方QA和管理预留。 | 清洁预留m2；管理h；QA及支付原始任务Item(s)；网络GB；存储GB*h；原始s、bytes、m2；各向量交换单位及原生D分列；预留接入线路h及bit/s*h驱动；预留存储GB*h与已占用字节质量核对分列 | 每个原始申请或预留、来源阶段事件、计数器区间及修订 | 全部原始责任任务，含失败、取消、未用、重复及无结果阶段 | 实际门店及具名真实清洁、管理、QA、网络、支付和存储来源 | 每参考流 | 原始申请时钟、签认范围、实测原生活动及独立D、全部责任图、子阶段及样品去向和完整向量守恒 |
| cp_logistics | logistics | loaded_freight; empty_freight; idle_freight | 实际车次、区段、载荷及冻结容量预留记录 | source_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_purpose_owner; mode; payload_kg_h; distance_km; idle_seconds; reserved_m3_h; technical_payload_kg; vehicle_tare_kg; net_cargo_geometry; cargo_dimensions; volume_binding_proof; q_scope; applied_layers; B_m_x; D_m; source_stage_ID; version; z_m_x; loaded_gross_kg; load_tare_kg; payload_weigh_time; distance_start; distance_end; segment_start; segment_end; idle_start; idle_end; dimension_m; measurement_ID; calibration_ID; all_layer_driver_map; reservation_time; all_beneficiary_reservations; pool; owner; property; unit; transport_start_mode; A_source_loaded; A_source_empty; A_source_idle; A_start_k_mode; assignment_receipt; exact_original_scope; direct_target_activity; direct_target_extent_proof; remaining_edges; edge_parent_scope; edge_child_scope; child_mode_driver; parent_complete_mode_driver; disjoint_path_ID; A_path_h; provider_reference_unit; already_expanded_raw_x; payload_kg; routing_record_ID; routed_extent_ID; routing_destination; destination_source_ID; destination_component_ID; routing_action; included_stage_proof; routing_version; route_native_activity; route_native_unit; routed_raw_x; routing_source_conservation | 实际发运及退回时凭校准毛重及车辆皮重称载荷，以校准尺寸测装箱货物和实际净货舱几何；取得车辆技术及运行载重上限和体积约束适格证据。发车前冻结原始全部受益方空驶及驻车预留，含失败和未用预订。记录实际路线距离及区段时钟和驻车时间戳；检查供应方来源、原生分母与实际已分配范围和已实施层证据，保留全部下层匹配模式驱动图。 汇总义务：按logistics_activity；每层保留实际已分配范围及模式；仅独立零售原始活动除Q_h 记录一个互斥起点模式及实际全来源、实际已归属或独立目标专属起点活动，并有原始归属范围及层证明。保留每个剩余边完整同模式子母图及互斥路径。直接目标或最终责任已归属数量不再乘同责任份额。变量标为目标不能当作已归属证据。 展开前逐实际原始用途、门口及已含阶段范围执行logistics_activity固定承载决定。核对互斥承载范围与全部来源总量，记录完整包已含QA与独立恢复去向组成项。保留全部原生活动B/D及来源记录。仅RETAIL_STANDALONE进入独立卡求和；ORIGINAL_I、ASSET_SOURCE、JOB_SOURCE、PACKING_SOURCE、SANITARY_SOURCE及TREATMENT_SOURCE来源视图读取同一原始承载台账，不另测量、乘系数或归一化。 | 载荷kg；几何m或m3；距离km；原时间s；载货A_start_k_mode/q_scope/A_path_h为tkm；空驶对应活动为vehiclekm；驻车对应活动为vehicleh；边驱动量为载货tkm、空驶m3*km或驻车m3*h；各B为交换x单位；供应方D为匹配模式原生参考单位；ID无量纲；route_native_activity为匹配tkm/vehiclekm/vehicleh；routed_raw_x为交换x单位；承载ID去向及动作无量纲 | 每个实际来源、车次、区段及原始预订；每次失败、退回及驻车事件 | 全部出入、空驶及驻车尝试和原始责任历史 | 实际供应来源至门店、顾客、供应商、资产、任务及废物用途门口 | 每参考流 | 车辆、载荷及几何资格、校准称量尺寸时钟、原始预留、路线日志、原生D及来源阶段证明 |
| cp_residual | residual | broken_porcelain; dry_residual; porcelain_treatment; residual_treatment; partial_handling | 暂存载体、独立发运接收完成及实际部分阶段记录 | D_kg; R_kg; U_kg; U_target_kg; D_provider_kg; B_full_x; carrier_ID; consignment_ID; attempt_ID; portion_ID; state; owner; source_stage_ID; applied_layers; H_stage; net_kg; gross_kg; external_tare_kg; delta_seconds; entry_time; exit_time; sample_time; event_boundary; cadence; gap_start; gap_end; uncertainty; calibration_ID; lineage; receiver_acceptance; composition; version; H_open; H_close; condemned_kg; other_generation; returned_waste_kg; sample_exit_kg; measured_state_change_kg; confirmed_missing_kg; retained_portion_ID; gross_start; tare_start; gross_end; tare_end; start_time; end_time; event_free_proof; z_m_x; resource_device_ID; resource_model; resource_native_D; resource_vector; device_stage_start; device_stage_end; device_clock_calibration; direct_resource_subdivision; stage_owner_map; source_ID; pool; property; unit; routing_record_ID; routed_extent_ID; routing_destination; destination_source_ID; routing_action; included_stage_proof; routing_version | 用校准秤直接称每个完整发运、退回载体及独立接收量，排除外部容器；识别实际组分、状态及接收签认。仅完整处理完成时唯一记录原始处理前部分，不在接收时记录完成。部分阶段按前瞻性响应资格频次记录真实入出及事件边界的校准净质量和时间样本，须完整互斥覆盖并明确缺测。实际同一留存部分无事件重量变化须独立测初末毛重、皮重、净重和时间，并有无事件证明，不得从闭合反算。独立称期初期末暂存及实际样品退出。全部实际日常秤和收集桶仍在cp_assets。 汇总义务：按physical_ledgers与treatment_activity；完整U与部分H互斥；发运D独立；最终除Q_h一次 记录实际同设备阶段初末及校准时钟以得到资源H_stage，并记录独立来源向量原生分母及直接细分；每个来源特定实例为同质设备阶段，不得先加总无关设备或服务小时再展开向量。 | 发运、接收、完整处理原始部分及库存分别kg；质量停留驱动kg*s；实际资源h；各B交换单位及原生D | 每次发运、退回、接收及完成；每个部分阶段采样或事件边界及独立库存截止 | 全部完成、拒收、失败、部分、留存及缺失载体历史 | 实际门店暂存废物门口及独立接收处理阶段 | 每参考流 | 校准毛重皮重时间、实际载体接收完成签认、部分沿革、合格频次及缺测、独立库存与供应方原生D |
| cp_sanitary | support | sanitary_access; sanitary_capacity | 唯一卫生使用、同人用途时间及独立设施容量来源记录 | facility_ID; access_ID; accesser_ID; entry_time; exit_time; visit_or_shift_ID; purpose_map_ID; purpose_map_start; purpose_map_end; all_purpose_map; T_v_h; T_v_all; w_v_h; n_active_scope; D_active; B_active_x; V_active_scope_x; active_stage_extent; V_active_all_x; V_active_unassigned_x; V_active_exact_h_x; capacity_start; capacity_end; H_scope; D_capacity_h; B_capacity_x; V_capacity_scope_x; R_h; all_purpose_reserved_capacity_time; remaining_capacity_share_h; active_source_mode; capacity_source_mode; already_expanded_raw_x; original_source_extent; native_unit; source_ID; source_stage_ID; pool; version; owner; property; unit; applied_layers; complete_stage_vector; water_scope; soap_paper_scope; effluent_solid_receiver; facility_cleaning_maintenance; fixture_equipment_BOM; capital_source; logistics_source; treatment_source; overlap_source_event_asset_stage_map; presence_proof; complete_absence_proof; unknown_scope; clock_calibration; coverage_gaps; uncertainty; U_c; n_active_c; q_active_c_h; V_active_unassigned_c_x; actual_reservation_standby_setup_intervals; actual_available_outcome; failed_preaccess_stage_vector; capacity_stage_scope; single_physical_timeline_ID; V_active_exact_c_h_x; V_capacity_all_c_x; V_capacity_unassigned_c_x; V_capacity_exact_c_h_x; remaining_capacity_share_c_h; H_scope_c; source_stage_c_ID; routing_record_ID; routed_extent_ID; routing_destination; destination_source_ID; routing_action; included_stage_proof; routing_version | 在实际设施入出时识别唯一使用者、使用次及事件和同一次到访或班次；观测全期实际员工、顾客及共享商场卫生供给，或取得完整实际不存在证明。使用前冻结完整互斥全部用途图，保留实际时间戳、原始预留、更新及全部责任方；不得将完整班次复制给各产品。原始全部责任使用范围件数与原生D独立计数。独立记录实际设施预留、待机及准备时间轴起止（成功可用性另作结果核对）及事前冻结全部用途人员位置时间预留，含未用和闲置。采集完整实际使用及容量原始向量、原生范围和每项实际供水、皂纸、污水接收、清洁、洁具、资本、运输及处理范围，并有精确来源事件资产阶段重叠记录。执行sanitary_quantity直接、原始、归一化及精确责任分支；组分或来源范围未知即不完整。不预设既有供应方或完整合同。 | 使用次及实际使用原生范围和D为Item(s)；用途T为s；容量H及D为设施h；预留R为person-place*h；各B/V/N为交换x单位；ID无物理单位 | 每次实际使用及用途图更新；每个独立容量预留区间及来源阶段修订 | 实际员工、顾客及共享设施全期，含闭店、闲置、失败、未用预留及零使用 | 实际门店、雇主及商场卫生设施与全部原始服务来源和接收方 | 每参考流 | 唯一使用记录、冻结互斥同人到访或班次用途图、全部责任原始原生件数和容量、完整实际来源向量BOM接收方、时钟覆盖及精确重叠守恒证明 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_quantity | retail_service; failed_plate; intact_unaccepted | Q_h=原池h内final_valid_acceptance=true的不同original_ID数量；retail_service产出=1 Item(s)。failed_plate=N_F/Q_h；逐实际原盘按original_plate_background使用已恢复W_owned_i_x及I_owned_i_x。intact_unaccepted=实际完整盘唯一移交(original_ID,event_ID)数量/Q_h，仅为保管附属流。最终归一化前所有原生数量保持原始总量。 | original_ID; event_ID; h; final_valid_acceptance; N_F; W; I; source_ID; responsibility; physical_state; recipient_ID; branch_ID; supplier_ID; region; revision; body_finish_BOM; legal_single_sale; packing_BOM; C_open; C_close; receive; customer_return; internal_in; gross_customer_handover; supplier_dispatch; internal_out; condemn; confirmed_missing; cutoff; source_version; evidence_ID; event_time; transfer_ID; quarantine_status; acceptance_revocation_evidence; source_stage_ID; pool; version; owner; property; unit; D_W_i; B_W_i_x; W_owned_i_x; u_I_event_i; D_I_event_i; B_I_event_i_x; event_raw_I_i_x; I_owned_i_x; W_I_source_mode; original_source_extent_proof; inbound_event_native_unit; inbound_event_ID; inbound_applied_layers; routing_record_ID; routed_extent_ID; routing_destination; destination_source_ID; routing_action; included_stage_proof; routing_version | Q_h; N_failed_plate; N_intact_unaccepted |  |
| packing_quantity | carton; wrap; bag; receipt; dry_residual; interleaf; roll_core | 每个制造或材料供给来源阶段先恢复同一原始来源总量V_original_p_x=(u_original_p/D_p)*B_p_x；u_original_p为独立实测实际原始来源范围，不是D_p。MATERIAL_KG模式要求完整纸箱、纸、隔片或热敏纸的G_p_h与u_original_p使用和正供应方D_p kg相同的实际原始参考kg状态及完整BOM。COMPLETE_ITEM模式要求这三个量均为匹配完整袋或卷芯Item(s)，且完整对象BOM相同。D_p始终是独立供应方参考范围，不能为约分方便设D_p=m0_p或n0_p。然后N_p_h_x=(G_p_h/u_original_p)*V_original_p_x仅一次。有证明已展开同一原始来源V_original_p_x时，从该原始向量起算，仅施加剩余原始部分归属份额；精确FINAL_OWNER阶段保留实际已分配原始x，不再乘G/u或G/D。精确责任阶段范围及共享剩余来源范围必须先互斥划分并守恒完整原始向量，不得重叠。这些材料或组件卡不允许使用件数原生、未分解的完整收据卷向量：须取得实际供应方组件向量，纸参考kg、卷芯参考件数，否则不完整。不得kg除件数或按纸质量或件数拆分未分解整卷环境向量。完整纸箱、袋或卷芯若其整体实际原生单位及完整BOM边界匹配，可保持完整。每个原始包装来源p记录实际原始m0_p kg或n0_p完整袋或卷芯件数、独立供应方B_p_x及原生D_p和独立入场运输。原始领用G_p_h=q_direct_p_h+q_shared_p*reserved_p_h/sum_all_h(reserved_p_h)；正共享领用使用实际事前预留的纸或纸板kg、或完整袋或卷芯件数，单位相同；首次使用前的库存损失按冻结实际来源预留存储m2*h分配。纯直接省略共享比值。首次开用或领用与首次使用前损失按每个原始部分互斥仅计一次；未用库存保留未分配来源。原始来源参考量在未用、已用、顾客移交、在制、退回、确认缺失与来源废物去向间守恒；复用不重复制造。收据以独立初末及校准毛重、皮重和卷芯及外包装直接计量卷净纸kg；印刷在制品跨期保留实际打印交流电来源及原始归属，领用时替换旧池。不得用目录克重、密度或产品标称质量将面积或件数转kg。最终卡量=分配后的原始来源kg或完整袋或卷芯件数之和/Q_h；实际废物载体kg独立称重，不再用纸来源组成重复乘载体。 G_p_h始终用原始来源参考量，不是当前湿质量。固定优先序为：使用可追溯同原始部分在原门口实测参考kg或件数；仅纸来源具有实际实测原总面积、全部实测部分几何和独立验证原始来源参考kg每面积均匀性时，才可用r_p_portion=m0_p*original_area_portion/original_total_area。以实际原始来源代表性分段毛重皮重面积及不确定性验证，不得用目录克重；原始映射未知则不完整。当前状态kg另作库存核对。实际状态变化以独立同一留存部分无事件初末毛重皮重净重时间和校准确定，不得从库存闭合推算。来源参考图随原始部分拆并及全部旧新来源版本沿用；基准更正替换原始向量、原生D及全部历史G，不是新报废。完整袋及卷芯件数不得套纸面积份额。 独立实测实际包装入场运输先以其自身原生模式活动B/D按logistics_activity恢复原始x，再以PACKING_SOURCE纳入同一原包装来源V。完整原始来源组装后才施加剩余G/u归属；已含完整阶段或精确责任原始x不再添加或分配。 | p; m0_p; n0_p; B_p_x; D_p; q_direct_p_h; q_shared_p; reserved_p_h; source_ID; portion_ID; withdrawal_event_ID; stock_state; source_destination; roll_gross_initial; roll_gross_final; roll_tare; core_kg; wrap_kg; calibration_ID; print_meter_ID; print_AC_MJ; WIP_owner; version; component_type; body_closure_adhesive_label_print_BOM; core_count; component_vectors; source_reference_mode; original_portion_reference_kg_count; original_area_portion; original_total_area; segment_gross; segment_tare; segment_area; uniformity_qualification; uncertainty; retained_portion_ID; gross_start; tare_start; gross_end; tare_end; start_time; end_time; event_free_proof; original_portion_lineage; baseline_version; source_stage_ID; pool; owner; property; unit; packing_source_unit_mode; u_original_p; provider_reference_unit; source_extent_unit; source_state; full_source_BOM; V_original_p_x; N_p_h_x; source_mode; exact_owner_raw_x; exact_owner_stage_extent; unassigned_stage_extent; applied_layers; source_vector_conservation_proof; routing_record_ID; routed_extent_ID; routing_destination; destination_source_ID; routing_action; included_stage_proof; routing_version | G_p_h; N_packing; packing_source_balance |  |
| electricity_quantity | retail_ac | 每个实际寄存器时段E_kWh=(end-start+有记录的复位或更换修正)*multiplier，或采用互斥经校准功率记录模式sum(mean_W*delta_seconds)/3600000。使用独立实际电路树；仅父表确实包含子表时扣除，不得从互斥电表扣。分离实际有功、闲置及固定来源MJ池，并对账父量=互斥池之和。优先直接归属；正共享照明及房间固定来源按冻结实际服务楼面并集m2*h分配，设备有功按同一设备实际预留处理秒数，设备闲置按冻结全部受益方同一设备预留容量时间分配；不得相加不同维度驱动量。E_h=E_direct_h+sum_k(E_shared_k*d_k_h/sum_all_h(d_k_h))；纯直接省略比值。kWh*3.6转MJ一次，最终=sum E_h_MJ/Q_h。排除已在完整原始来源中包含的精确清洁、QA及资产维护阶段；所列本地IT、安防及照明的运行交流电仍在本卡。 | meter_ID; circuit_tree; start; end; documented_reset_or_replacement_correction; multiplier; logger_ID; mean_W; delta_seconds; mode; pool_component; E_direct_h; E_shared_k; d_k_h; served_union_geometry; reserved_capacity; calibration_ID; source_stage_ID; version; source_ID; pool; owner; property; unit | E_h_MJ; electricity_meter_balance |  |
| logistics_activity | loaded_freight; empty_freight; idle_freight | 逐实际来源、车次、区段及模式，固定互斥transport_start_mode。SOURCE_TOTAL从实际未分配全来源活动A_start_k_mode起算：载货A_source_loaded=sum_all对应实际payload_kg/1000*distance_km（tkm）；空驶A_source_empty=实际空驶distance_km（vehiclekm）；动力驻车A_source_idle=实际idle_seconds/3600（vehicleh）。ASSIGNED_SCOPE从同模式活动单位的实际原始实测或供应方已归属q_scope及其精确原始范围起算，不能从A_source仅删一个分配系数。保留原始归属回执、来源事件责任范围和明确applied_layers；变量有h后缀不是已归属证明。DIRECT_TARGET从有独立证据、原始用途责任范围完整的实际目标专属活动起算：载货为实际目标载荷距离，目标专属空驶或驻车为实际独占目标致因空驶距离或动力驻车时长。取得该活动时已施加的目标份额须列入applied_layers，不得再施加。逐互斥起点范围及到h的完整路径，A_path_h=A_start_k_mode*product_over_remaining_edges(s_mode_edge)；每条子边份额分别为：子项匹配实际载货质量距离/完整母项匹配质量距离，空驶事前冻结预留m3距离/完整母项预留m3距离，或动力驻车冻结预留m3时间/完整母项预留m3时间。在每个剩余SOURCE→CONSIGNMENT→EVENT→ORIGINAL_PURPOSE_OWNER边均保留匹配模式。剩余边仅排除有证明已实施层；完整直接目标或最终责任起点没有剩余边，A_path_h=A_start_k_mode，不再乘相同份额。仅互斥原始范围及路径的A_path_h可相加，得到最终loaded_tkm、empty_vehiclekm和idle_vehicleh。旧目标l_k_h/v_k_h/t_k_h仅为最终展示别名，不能再作新的全来源起点。供应方原生B_m_x/D_m独立；实际已归属模式活动匹配其各自相同单位供应方参考，或保留有证明已展开原始x。空驶及驻车预留包含失败及未用的原始致因预订；记录实际技术允许载重、车辆皮重、实测净货舱几何及空隙、实测装箱货物尺寸与实际体积约束证据。该体积预留模式不具因果性或不适格则不完整，不得默认沿用载货份额。每个被计算共享边均须有完整已知有限正同单位母项驱动量；实际纯直接或证实无共享范围时省略未定义比值。归属未知、缺边、正来源母项驱动量零或未知、或范围重叠均不完整。空驶及驻车不能按当前kg再分，迟后S/F/T/O不得改写历史事件用途。商品入场I按original_plate_background归属，成功I排除；此后全部零售移动、失败尝试及退回保留实际活动。资产运输先进入资产V，再施加寿命份额；任务来源先进入未分配任务B，再施加任务份额，精确最终责任阶段保留原归属。最终独立运输卡仅为RETAIL_STANDALONE去向活动各自求和后除Q_h；供应方向量含自身完整车辆、燃料、维护和道路范围，除非证实精确重叠。省略独立空驶或驻车卡前须核实实际供应方已包含这些阶段。 清单展开前固定唯一来源阶段承载路径。每个原始运输来源、事件、区段及责任范围保留一个routing_record_ID和一个routing_destination，由实际原始用途、接收门口及已核实已含阶段范围决定；去向未决或重叠即不完整，不留建模者自选。一个事件服务不同去向时，按既有同模式来源、托运、事件及责任图划分实际互斥范围，保留完整来源原生活动和向量守恒。ORIGINAL_I仅形成原盘I_owned_i_x：F原盘仅进入failed_plate一次；同一入场范围不得再次展开loaded_freight、empty_freight或idle_freight。S原盘I仅属独立GOODS；T继续具名原始来源责任，O保持未决。选取原F的ID不是再乘F或责任份额；迟后S/F/T/O变化也不改写已执行的接收后零售或逆向事件用途。ASSET_SOURCE仅进入实际完整对象V或其独立恢复事件组成项，再施加剩余寿命份额；JOB_SOURCE进入原任务未分配B或实际精确责任原始阶段；PACKING_SOURCE将独立恢复的实际入场x纳入原包装V后才施加剩余原始G/u归属，或保留精确责任x；SANITARY_SOURCE进入实际使用或容量原始来源或精确责任原始阶段，仅施加剩余用途份额。TREATMENT_SOURCE仅用于精确实际运输阶段已证实包含在匹配完整或部分处理来源的情况。这些来源中，已在核实完整包内的运输阶段标routing_action INCLUDED_NO_REEXPANSION；保留实际原生活动B/D及已含阶段证明作QA，不从包外另加。真实独立组成项标RESTORE_INTO_DESTINATION，以其自身实际原生活动B/D或有证明已展开原始x恢复一次；不得塞入材料或件数供应方分母。精确责任阶段保留实际已归属x及已实施层，不再乘责任或来源份额。RETAIL_STANDALONE仅为接收后实际零售用途运输，含真实逆向、退回、失败路段及未包含在其他来源中的零售废物运输，且无核实相同已含来源。这些阶段保留历史实际用途，不因原盘迟后为F/S/T/O而删除。仅RETAIL_STANDALONE范围形成三张独立卡的standalone_loaded_tkm、standalone_empty_vehiclekm和standalone_idle_vehicleh；其他去向保留于上述指定来源分子。每个实际范围仅一条承载负荷路径。所有去向的原生测量、路线图、B/D、原始x及原始来源总量全部保留作QA；承载路径不删除、置零或抵扣运输。 | source_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_purpose_owner; mode; payload_kg_h; distance_km; idle_seconds; reserved_m3_h; technical_payload_kg; vehicle_tare_kg; net_cargo_geometry; cargo_dimensions; volume_binding_proof; q_scope; applied_layers; B_m_x; D_m; source_stage_ID; version; z_m_x; loaded_gross_kg; load_tare_kg; payload_weigh_time; distance_start; distance_end; segment_start; segment_end; idle_start; idle_end; dimension_m; measurement_ID; calibration_ID; all_layer_driver_map; reservation_time; all_beneficiary_reservations; pool; owner; property; unit; transport_start_mode; A_source_loaded; A_source_empty; A_source_idle; A_start_k_mode; assignment_receipt; exact_original_scope; direct_target_activity; direct_target_extent_proof; remaining_edges; edge_parent_scope; edge_child_scope; child_mode_driver; parent_complete_mode_driver; disjoint_path_ID; A_path_h; provider_reference_unit; already_expanded_raw_x; payload_kg; routing_record_ID; routed_extent_ID; routing_destination; destination_source_ID; destination_component_ID; routing_action; included_stage_proof; routing_version; route_native_activity; route_native_unit; routed_raw_x; routing_source_conservation | loaded_tkm; empty_vehiclekm; idle_vehicleh; B_owned_x; standalone_loaded_tkm; standalone_empty_vehiclekm; standalone_idle_vehicleh |  |
| treatment_activity | porcelain_treatment; residual_treatment; partial_handling; broken_porcelain; dry_residual | 保留独立实测发运D_kg、接收R_kg，以及实际完整处理的唯一原始处理前部分U_kg，并有载体、托运、尝试、部分、状态及责任沿革；仅接收、拒收或部分处理不是U。完整匹配处理原始分子=sum(U_target_kg/D_provider_kg*B_full_x)，供应方独立正D仅涵盖唯一完整处理的入料，不得含全部R或D。每个剩余共享来源、托运、部分和责任层均按唯一完整处理的原始入料kg分配；精确已分配来源从实际已分配数量起算。部分或失败搬运独立使用实际阶段设备资源小时H_stage及实测部分积分J_portion=sum mean(net_kg)*delta_seconds，须有完整互斥区间样本、真实入出与事件边界、前瞻性响应及频次资格、毛重外部皮重和时钟校准、缺测、误差及拆分沿革。每个剩余层均按J_target/sum_all(J_portion)分配H_stage；优先保留直接实测细分。得到H时秒转小时一次。部分资源不得用完整成功因子。完整和部分阶段ID互斥；实际退回废物回到暂存，不再制造或报废。供应方已含终端载体不另作前景输出。混合干残余须有逐实际组分与状态的接收签认及匹配完整处理边界，仅许可证或照片不足。最终完整处理卡=U_target_kg/Q_h kg，partial_handling=sum已归属H_stage/Q_h h；发运卡独立用实际D_kg/Q_h。 | D_kg; R_kg; U_kg; U_target_kg; D_provider_kg; B_full_x; carrier_ID; consignment_ID; attempt_ID; portion_ID; state; owner; source_stage_ID; applied_layers; H_stage; net_kg; gross_kg; external_tare_kg; delta_seconds; entry_time; exit_time; sample_time; event_boundary; cadence; gap_start; gap_end; uncertainty; calibration_ID; lineage; receiver_acceptance; composition; version; H_open; H_close; condemned_kg; other_generation; returned_waste_kg; sample_exit_kg; measured_state_change_kg; confirmed_missing_kg; retained_portion_ID; gross_start; tare_start; gross_end; tare_end; start_time; end_time; event_free_proof; z_m_x; resource_device_ID; resource_model; resource_native_D; resource_vector; device_stage_start; device_stage_end; device_clock_calibration; direct_resource_subdivision; stage_owner_map; source_ID; pool; property; unit; routing_record_ID; routed_extent_ID; routing_destination; destination_source_ID; routing_action; included_stage_proof; routing_version | U_target_kg; H_attributed_stage; treatment_gate_balance |  |
| final_aggregation | 所有清单行 | 使用asset_method及job_method取得原始已归属来源向量及全部核心卡原始分子。对相同交换x、属性和单位，N_total_x=N_core_x+sum_disjoint_modules(N_module_x)，包括failed_plate W/I、运行交流电及全部实际具名资产、任务、运输、处理范围，各一次。供应方归一化模块先恢复原始B=z*D，保留来源、核算池、版本及已实施层。成功S商品W/I不纳入RETAIL。最终q_x=N_total_x/Q_h；retail_service=1 Item(s)。仅核对已含处理库存的保管附属流及废物发运不再带制造或处理因子。不得相加原始与归一化量、不相容单位、母项与已含子项、或处理载体与其所含组分排放。 将N_sanitary_h_x=N_active_owned_h_x+N_capacity_owned_h_x作为互斥原始N_module_x仅纳入一次；实际原生来源恢复及精确责任范围按sanitary_quantity，不再套第二次完整服务因子。 汇总前必须执行logistics_activity承载去向：每个原生运输范围仅经一个原始来源或RETAIL_STANDALONE卡进入。不得在相同I_owned、资产、任务、包装、卫生或处理已含阶段之外再加独立运输展开。原始测量及排除的GOODS、T/O来源台账保留作QA，不另作RETAIL分子。 | Q_h; N_core_x; N_module_x; B_m_x; D_m; z_m_x; source_ID; source_stage_ID; pool; version; applied_layers; property; unit; responsibility; V_a_x; e_a_h; L_a; f_a_h; q_j_h; D_j; B_j_unassigned_x; B_j_exact_h_x; N_sanitary_h_x | N_total_x; q_x; source_stage_balance |  |
| sanitary_quantity | sanitary_access; sanitary_capacity | 纳入实际由零售商、雇主或商场提供或签约、供本零售路线使用或保持可用的卫生设施，含员工、顾客及共享设施。这不声称Bicester存在任何指定合同或设备。实际存在须纳入两个来源组成部分；只有完整证明没有任何实际相关人员、用途、区域或时段由卫生来源服务时，才省略缺席组成部分。未知即不完整，不是不存在；前瞻声明的商务用途边界外私人家庭消费排除，但不得将实际商务供给改标为私人。每个实际使用v以(facility_ID,access_ID,accesser_ID)唯一识别，记录实际入出及visit_or_shift_ID；重复实物到访产生新使用ID，状态编辑不产生。使用前冻结同一使用者、同一次到访或班次的完整互斥全部用途时间戳及预留图，涵盖全部门店、SKU、雇主或顾客用途和非目标用途。实际更新须保留原责任及版本；不得向每个SKU复制整个人时、班次或到访。T_v_h为该图对h的适格原始用途秒，T_v_all为同窗口全部用途完整秒数和；w_v_h=T_v_h/T_v_all。实际纯直接h使用须有专属证明，w=1且不计算比值；正共享使用须有已知有限正T_v_all，保留失败或未用原始用途预留。每次实物使用计1，q_access_h=sum_v(w_v_h)，不是完成销售或洗涤结果。每个实际原始范围以实际使用件数n_active_scope及独立正供应方D_active恢复实际使用来源，二者必须同为卫生使用次Item(s)：V_active_scope_x=(n_active_scope/D_active)*B_active_x，或保留已展开原始来源。独立实测n_active_scope计该原始来源全部使用及责任方；D_active不得设为目标件数。优先直接实测使用或责任阶段细分；共享实际使用范围以完整原始使用图得到来源一致目标使用份额，w_v_h仅实施一次。精确最终责任阶段保留实际原始x；核对V_active_all_x=V_active_unassigned_x+sum_all_h(V_active_exact_h_x)。仅未分配来源接受剩余完整原始使用及用途份额。实际零使用不创造实际使用因子，也不抹除其他来源：实际使用阶段为零或缺席须有完整证据；全部实际预留或闲置资源仍在容量组成部分。容量组成的实际原始物理设施预留、待机或准备区间H_scope=(capacity_end-capacity_start)/3600与到访独立；以独立匹配正设施小时D_capacity_h恢复V_capacity_scope_x=(H_scope/D_capacity_h)*B_capacity_x，或保留实际已展开来源。纯直接目标容量须有实际范围专属证明；共享容量以事前冻结完整全部用途预留人员位置容量时间R_h/sum_all_h(R_h)仅分一次，含闲置、失败及未用预留。R全程同单位person-place*h，不得加入使用件数或字节。存在正共享容量来源但完整驱动量未知或零时不完整。q_capacity_h=sum(H_scope*remaining_capacity_share_h)。实际使用与可用性来源阶段范围互斥，二者之和须对账实际原始设施期间总量；按次因子不得暗含又在本处计入的容量资源。每个实际完整卫生来源须有原生范围单位BOM、供水及用水、皂、厕纸或擦手纸、干手、下水污水及固体载体去向、实际设施清洁维护、设备资本、运输和完整或部分处理阶段证据。只有这些实际边界和完整原始向量已核实才可保留一个有界服务；组分范围、数量或接收方未知即不完整，不能默认全含。内嵌结构管道仅在building有精确实际对象阶段证据时由其承载；卫生洁具、分配器、干手器及其自身远端来源留在卫生范围，除非完全相同阶段已经表示。以来源、事件、时间、资产及寿命阶段ID与cleaning、building、retail_ac、logistics及处理逐项核对；精确重复仅排除一次，供应方远端供水下水资本和能源保留。不把家庭排放加入零售商基本排放。供应方已含水、皂、纸、污水及废物载体不另作前景组分输入输出。运输、完整或部分处理及资产阶段先执行其固定物理方法，再施加剩余未分配卫生用途份额；精确责任阶段不得再乘目标份额。对相同交换x，N_sanitary_h_x=N_active_owned_h_x+N_capacity_owned_h_x；二者在最终除Q_h前仅进入原始N_module_x一次。卡原生活动为q_access_h/Q_h Item(s)及q_capacity_h/Q_h h；不能以完整服务因子重新展开精确责任原始x。 每个未分配实际使用来源阶段c须保留实际完整原始使用集合U_c；n_active_c为U_c内不同使用次数，q_active_c_h=sum over v in U_c(w_v_h)。仅该阶段用N_active_unassigned_c_h_x=(q_active_c_h/n_active_c)*V_active_unassigned_c_x，存在共享阶段时n_active_c须有限正；精确或纯直接范围保留实际来源数量，不再乘份额。相加各阶段已归属向量，不得把全设施全部使用分母代替较窄实际来源集合。容量使用一个物理设施时间轴，保留实际预留、待机、准备和中止部分；成功可用性另作结果核对。即使实物使用为零，失败准备和入场前取消资源仍按其实际原生阶段向量恢复至容量原始范围，不得误计为已执行使用次或抹除。并发重叠预留划分同一个实际设施小时，不能再加另一个物理小时。施加剩余份额前保留每个容量阶段原始来源时间和全部用途预留容量图。 实际本地服务卫生设备仍受no_plant_route约束：实际相反的供热、燃烧或制冷剂来源使本窄路线在具体扩展前不适用，不得填零或藏入服务包装。真实上游供应方供水、下水、能源及资本保留在其已核实来源向量中，不得因前景无设备条件而排除。 逐互斥实际来源阶段c明确原始目标向量：N_active_owned_h_x=sum_c(N_active_unassigned_c_h_x+V_active_exact_c_h_x)。容量同样守恒V_capacity_all_c_x=V_capacity_unassigned_c_x+sum_all_h(V_capacity_exact_c_h_x)；N_capacity_unassigned_c_h_x=remaining_capacity_share_c_h*V_capacity_unassigned_c_x，N_capacity_owned_h_x=sum_c(N_capacity_unassigned_c_h_x+V_capacity_exact_c_h_x)。每个V_capacity_all_c_x已用其自身B/D或有证明原始x恢复实际原始H_scope_c，不得再乘H_scope或来源供应份额。remaining_capacity_share_c_h仅为尚未实施的直接1或冻结同阶段全部用途R份额，并须有精确范围层证明。每个精确向量均为实际原始已归属x及其自身原始事件来源阶段，不是尚未展开的全来源向量。带c记录为实际来源阶段特定实例，不是新的重复实物服务。 | facility_ID; access_ID; accesser_ID; entry_time; exit_time; visit_or_shift_ID; purpose_map_ID; purpose_map_start; purpose_map_end; all_purpose_map; T_v_h; T_v_all; w_v_h; n_active_scope; D_active; B_active_x; V_active_scope_x; active_stage_extent; V_active_all_x; V_active_unassigned_x; V_active_exact_h_x; capacity_start; capacity_end; H_scope; D_capacity_h; B_capacity_x; V_capacity_scope_x; R_h; all_purpose_reserved_capacity_time; remaining_capacity_share_h; active_source_mode; capacity_source_mode; already_expanded_raw_x; original_source_extent; native_unit; source_ID; source_stage_ID; pool; version; owner; property; unit; applied_layers; complete_stage_vector; water_scope; soap_paper_scope; effluent_solid_receiver; facility_cleaning_maintenance; fixture_equipment_BOM; capital_source; logistics_source; treatment_source; overlap_source_event_asset_stage_map; presence_proof; complete_absence_proof; unknown_scope; clock_calibration; coverage_gaps; uncertainty; U_c; n_active_c; q_active_c_h; V_active_unassigned_c_x; actual_reservation_standby_setup_intervals; actual_available_outcome; failed_preaccess_stage_vector; capacity_stage_scope; single_physical_timeline_ID; V_active_exact_c_h_x; V_capacity_all_c_x; V_capacity_unassigned_c_x; V_capacity_exact_c_h_x; remaining_capacity_share_c_h; H_scope_c; source_stage_c_ID; routing_record_ID; routed_extent_ID; routing_destination; destination_source_ID; routing_action; included_stage_proof; routing_version | q_access_h; q_capacity_h; N_sanitary_h_x | ghg-product-2011 |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| actual_sources | 所有清单行 | 实际来源型号BOM状态属性单位原生D数量及各层独立采集；无目录默认值或标准符合性声称。 | 原始供应方门店服务商来源记录、校准测量、签认来源阶段归属和独立不确定性 |
| source_conservation | 所有清单行 | 每个原始来源及部分与全部历史受益方须对账完整有类型实物和责任台账；有符号未解释残差保持不完整。 | 独立原始及来源库存、发运接收完成、来源向量原生D和旧新修订台账 |
| bilingual_fields | 所有清单行 | 比较每个实际中英文解析卡限定项规则协议来源业务字段及Raw/Input成员；结构存在不等于语义批准。 | 完整逐字段审计及实际阅读、重复正常同步和目标有限计量报告 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_identity | 所有清单行 | 每个选定流须匹配实际对象或服务、方向类型、状态介质、属性单位及供应方原生边界。候选未绑定行在绑定前须有实际官方原始直读、公开状态、哈希、回执、属性单位链及精确中英文名；相似搜索名称不足。交流电身份仅为使用点，供应方、电压及组合未特指，不证明上游绩效。现场供应方向量、数量及科学审核独立。 |  |
| validate_complete | 所有清单行 | 实际存在须纳入具名卡及完整关联采集和方法；完整证明不存在仅省略缺席过程或卡及其未定义共享比值。存在或不存在证据、来源BOM、数量、原生D、寿命、分母、状态、责任、接收方、驱动覆盖缺失或残差未决均为不完整，不得填零。Q、被计算原生D和寿命及全历史分母须有限正值。核对直接共享分区、完整原始向量及全部来源事件阶段重叠；具名模块未知时不得声称完整服务。 |  |
| validate_projection | 所有清单行 | 逐卡、规则、公式分母、必需限定项、协议字段及来源类型参考用途核对完整中英文语义。实际解析过程ID、行角色、Raw与Inputs须匹配；普通强制义务须保留在支持规则内。正常生成structured并验证重复同步字节相同、目标有限计量完整及零跳过。机械检查不构成科学批准或发布。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 增量专业店单盘柜台零售服务 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅实际同配置已核实路线且完整原始来源及具名支持方法 |
| excluded_use | 餐盘制造足迹、整个62245覆盖、套装其他材料线上配送、无来源完整企业声称、科学或发布批准 |
| required_metadata | 全部十二项必需限定；实际h/Q原生D来源核算池版本责任阶段及路线证据 |
| required_quality_disclosure | 未核实行身份及支持单位、来源数量不确定性、剩余O和残差、失败零输出池、无供热制冷适用性及来源限制 |
| update_trigger | 实际SKU批次盘体表面包装渠道设备来源BOM寿命验收或去向修订；替换原始及历史记录 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62245 | official_guidance | UNSD CPC Version3.0 explanatory note 62245; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62245 | 仅分类范围：塑料3694、玻璃3719、陶瓷3722及家用金属4291；本瓷盘子集为narrower。 |
| rsa-plate-catalogue | handbook | Villeroy & Boch RSA regional merchant product catalogue, Manufacture Rock Blanc Flat plate27cm, SKU VB1042402620; https://villeroyandboch.co.za/products/manufacture-rock-blanc-flat-plate-27cm | 仅具名白色哑光板岩外观瓷盘及标称27cm。品牌、Shopify、版权及商店地址不证明制造商运营或授权。相互矛盾的库存及提货提示不证明库存。不证明英国批次、完整构造BOM、质量、原包装或LCI。 |
| bicester-boutique | handbook | The Bicester Collection village operator, Villeroy & Boch boutique; https://www.thebicestercollection.com/bicester-village/en/brands/villeroy-and-boch | 证明实际餐具、餐刀叉、玻璃器皿及家居附件专业店渠道存在。另有虚拟购物配送渠道，本路线排除。不证明1042402620门店库存、包装、交易、机电设备或实测零售清单。 |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), chapters6–7 and9, printed pp27–36 and63–65; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅一般服务参考流、明确边界和细分及物理分配原则。具体来源责任、资产及任务方程和全部无默认数值的采集设计为PCR作者方法，不是来源规定公式或默认值，也不声称完全符合该标准。 |
