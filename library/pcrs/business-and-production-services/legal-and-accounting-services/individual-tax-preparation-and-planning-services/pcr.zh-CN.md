---
pcr_id: pcr.business-and-production-services.legal-and-accounting-services.individual-tax-preparation-and-planning-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 个人纳税申报准备与筹划服务

## 1. 范围与适用性

对一份指定税收管辖区和纳税年度的工资薪金所得个人所得税原始申报表，建模受委托的编制、复核及经授权的电子申报服务。服务从授权受理开始，到服务方核对主管机关的接收确认、交付申报结果并完成可归属的结案工作为止。美国联邦 Form 1040 路径的第一手资料提供实际服务边界。其他管辖区只有在取得同等委托范围、申报授权和主管机关接收确认的证据时才适用本规则。

CPC 3.0 子类 82320 涵盖个人和非法人企业的纳税申报准备与筹划。本参考服务只覆盖雇主申报工资的个人申报，且无自雇或非法人企业业务。独立税务筹划和咨询、公司和非法人企业申报、簿记、雇主工资申报、仅编制、仅代报、自助申报、纯纸质申报、延期、更正申报、稽查、申诉及代理应分别处理。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.legal-and-accounting-services.individual-tax-preparation-and-planning-services |
| classification_refs | CPC 3.0 82320，覆盖范围较窄 |
| covered_products | 受委托编制、复核并经授权电子提交一份工资薪金所得个人所得税原始申报表，且取得主管机关接收确认 |
| excluded_products | 公司或非法人企业税务工作、独立筹划或咨询、簿记、雇主工资申报、仅编制、仅代报、自助申报、纯纸质申报、延期、更正申报、稽查、申诉、代理及税款缴纳 |
| representative_product | 已完成的工资薪金所得个人所得税申报编制及电子申报服务 |
| production_route | 授权受理个案材料、编制和复核、取得申报授权、电子提交、核对回执及处理返工、交付结果并结案 |
| market_state | 在指定税收管辖区和纳税年度完成的一项受委托服务，以原始电子申报获接收确认为证 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 编制并复核一份经授权的工资薪金所得个人所得税原始申报表，完成电子申报并交付获接收确认的结果 |
| How much | 一个管辖区、一个纳税年度、一份申报表对应的一项已完成服务 |
| How well | 个案记录关联委托范围、工资凭证类别、编制和复核记录、申报授权、主管机关接收确认及交付记录 |
| How long or cycle | 从授权受理到交付结果并结案，包括可归属的错误处理、拒收处理和重新提交 |
| reference_flow_link | completed_return_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的工资薪金所得个人所得税申报编制及电子申报服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 税收管辖区和纳税年度；原始工资薪金所得申报及申报类型；委托范围和复杂程度类别；服务方场址及服务渠道；编制与复核证据；申报授权与接收确认证据；交付和结案日期；提交及返工次数；供应商边界和数据期间 |

符合范围的联合原始申报按一份申报表计。纳税人数、工资凭证、附表、签署表单、传输副本、重试次数和员工工时均不计作服务产出。应在数据集元数据或等效字段中声明限定信息，并使用去标识化的证据引用。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| completed_service_count | 参考产品 | 件数 | item | 每项已完成的原始申报服务记为 1 item，通过 cp_case 核对同一管辖区和纳税年度的接收回执及结果交付。 |
| matched_denominator | 所有清单行 | 各交换量的分子 | item | 各项清单交换量均按声明的参考流归一化。保留原始分子单位，并匹配各个案组的资源记录与已完成个案。 |
| electricity_basis | office_grid_power | 能量 | kWh | 按对应计量边界和时段，以 kWh 记录交付电量。需要时换算为 kWh，保留换算过程和原始单位。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 服务方接受委托，已具备客户提供的现有工资及身份材料用于原始个人所得税申报，并已明确实际服务方及传输安排 |
| starting_condition_role | 前景采集始于授权受理，纳入可归属的服务投入上游清单及废物处理 |
| product_classification_scope | CPC 3.0 82320 中受委托编制工资薪金所得申报表并经授权电子申报的服务 |
| recursive_input_rule | 用服务方记录展开分包编制或申报，或关联一个范围相符的供应商清单。服务方和供应商重叠的工作仅计一次。 |
| upstream_dataset_requirement | 电力匹配实际供应方式、地点和期间，设备匹配配置和使用寿命，托管与传输匹配实际计量的供应商范围，废物匹配实际处理方式 |
| disclosure | 披露管辖区、纳税年度、编制及申报渠道、授权和接收确认证据类型、更正返工、共用负荷分配、供应商与处理范围及已知缺口 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| original_return_scope | 委托服务 | 纳入服务方的受理及材料处理、编制、复核、授权处理、传输、回执核对、结果交付和可归属的结案工作，含可归属的受托个案存储。将既有工资及身份材料视为起始信息。排除独立簿记、雇主薪资处理、委托之外的纳税人活动，以及可观测回执之外的主管机关处理。 | unsd-cpc30-82320-2025; irs-form1040-2025; irs-pub1345-2026; ghgp-product-standard-2011 |
| acceptance_and_rework | 原始申报个案全过程 | 完成前，将传输失败、拒收、更正、适用时重新复核或授权以及再次提交关联至同一个案。用主管机关最终接收确认核对版本和历次尝试。仅获编制方或网关的收件回执、尚待处理或遭拒收的状态均不符合要求。单独跟踪待结案、放弃和转为纸质申报的委托。 | irs-pub1345-2026; irs-form8879; intuit-efiling-status; ustc-fowler-2020 |
| resource_boundary | 服务方场址、设备和供应商 | 纳入可归属的工作终端电力、场所保障、设备制造和报废、实际使用的托管及申报服务、个案耗材及处理。逐项筛查实际发生的重要交换，包括单列的公用设施投入、设备类型和个案专用出行。只纳入可归属于服务的清单层，并核对重叠的供应商层。 | ghgp-product-standard-2011 |
| excluded_transactions | 申报与结案 | 排除应纳税额、预扣税、退税、付款及缴款执行，也排除申报后的稽查、代理及更正申报。服务方仅在编制和提交原始申报所需时纳入数据处理工作。主管机关接收确认用作服务完成凭证。 | irs-form1040-2025; irs-pub1345-2026; ghgp-product-standard-2011 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| return_service | 受理、编制、复核、授权、传输、核对和交付 | required | 所有符合范围的服务，按阶段、场址和尝试采集工时与用量 | 含返工与结案的完整受托前景服务 | 每声明的参考流 |

建模为一项完整的前景过程。采集时区分各阶段，使外包传输或托管时仍可识别编制与复核。若下列流卡未覆盖实际发生的重要资源投入或处理线路，应分别补充原子交换。数据缺口与有证据表明不存在的交换应分别报告。

### 过程：受理、编制、复核、授权、传输、核对和交付（`return_service`）

#### 输入

##### 产品流

###### 服务方电力（`office_grid_power`）

个案使用场址交付的电网电力时，纳入直接运行用电和单独归属的共用负荷份额。对独立供电的场址或供电接口分别记录前景清单。

- 选定流：电网交流电力
- 流属性/单位：能量 / kWh
- 数量规则：使用计量读数和实际负荷、活动记录归属匹配时段内的电量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：依据采集计算（`calculated_from_collection`）
- 采集协议：`cp_electricity`
- 来源：`ghgp-product-standard-2011`

###### 服务方笔记本电脑（`work_laptop`）

实际使用时，纳入可归属的笔记本电脑隐含清单和报废份额。其他设备型号应单独记录。单独计量的运行电力记入电力流卡。

- 选定流：笔记本电脑
- 流属性/单位：件数 / item
- 数量规则：按统一的活动基准归属个案实际占用的可用寿命份额。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：依据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ghgp-product-standard-2011`

###### 单独供应的虚拟处理器托管（`hosted_compute`）

在服务实际消耗可单独追溯的托管虚拟处理器资源时使用此行。记录实例类别和区域，实际存在且重要的存储和网络交换应单独处理。核对已包含在外购申报服务清单中的托管。

- 选定流：托管虚拟 CPU 处理服务
- 流属性/单位：虚拟 CPU 时间 / vCPU-h
- 数量规则：对实际实例的可归属计量虚拟 CPU 时间求和，纳入所有相关尝试及共用负荷归属。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：依据采集计算（`calculated_from_collection`）
- 采集协议：`cp_hosting`
- 来源：`ghgp-product-standard-2011`

###### 外购申报传输（`outbound_filing_transaction`）

网关传输由外部供应商承担时，以一个产品投入表示该项受托活动。采用与实际申报表及实际尝试相符的供应商范围与活动记录。

- 选定流：电子税务申报网关传输服务
- 流属性/单位：件数 / item
- 数量规则：归一化前统计个案的实际供应商传输笔数，纳入可归属的重复尝试。若供应商服务记录使用其他活动基准，应取得范围匹配的供应商清单并披露该基准。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_gateway`
- 来源：`irs-pub1345-2026`、`intuit-efiling-status`、`ghgp-product-standard-2011`

###### 办公复印纸（`copy_paper`）

服务方为处理个案或交付结果实际消耗未涂布复印纸时使用此行。纳入可归属的作废纸张及重印。

- 选定流：未涂布办公复印纸
- 流属性/单位：质量 / kg
- 数量规则：采用实际耗纸质量，或用同类纸张经核实的单张质量换算实际张数。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：依据采集计算（`calculated_from_collection`）
- 采集协议：`cp_paper_input`
- 来源：`ghgp-product-standard-2011`

#### 输出

##### 产品流

###### 已完成的原始申报服务（`completed_return_service`）

在核对接收确认、交付和结案后统计已完成服务。重复生成的草稿及提交均归入原始服务记录。

- 选定流：已完成的工资薪金所得个人所得税申报编制及电子申报服务
- 流属性/单位：件数 / item
- 数量规则：1 item
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_case`
- 来源：`irs-pub1345-2026`、`intuit-efiling-status`

##### 废物流

###### 碎复印纸（`shredded_paper`）

此行用于个案可归属的，按碎纸送交有记录的处理渠道的未涂布办公复印纸。其他实际处置线路应单独记录。

- 选定流：碎未涂布办公复印纸废物
- 流属性/单位：质量 / kg
- 数量规则：归属实测或核算的废复印纸质量，并关联实际处理线路。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：依据采集计算（`calculated_from_collection`）
- 采集协议：`cp_paper_waste`
- 来源：`ghgp-product-standard-2011`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| direct_case_work | 个案工作及打包委托 | 直接归属有记录的个案工作和专用资源。用实际任务及供应商记录拆分并行的其他管辖区申报、独立咨询或簿记。将已完成申报在未成功尝试中耗费的时间和资源计入该申报。未完成、放弃及改走其他申报线路的个案专用负荷单独核算。 | ghgp-product-standard-2011; ustc-fowler-2020 |
| shared_physical_drivers | 剩余共用负荷及设备 | 共用池采用可归属的实测能量或有证据的物理驱动量，例如可变办公负荷采用按负荷加权的活动时长，托管采用计量处理用量。共用池核对时纳入其他受益方及空闲负荷的处理，并披露不确定性。可复用设备的制造和报废以实际使用量除以同一基准下有依据的总可用寿命来归属。 | ghgp-product-standard-2011 |
| one_service_output | 申报表、副本、确认及财务项 | 编制的申报表、副本及申报结果合计为一项服务。独立销售的工作分开处理。税额、退税、工资及假定节税金额均不作为共产品产出或分配依据。 | ghgp-product-standard-2011; irs-form1040-2025 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | return_service | 已完成服务及提交链 | 委托及接收确认日志 | 个案化名标识；管辖区；纳税年度；申报类型；工资凭证类别；复杂程度；编制及复核事件；授权和版本关联；历次尝试时间与状态；接收确认、交付和结案证据引用 | 用主管机关回执和结果交付记录交叉核对经授权的原始申报及服务方或传输方事件。标识符和税务原始文件保存在受保护的源记录中。 | item | 每个个案及每次尝试 | 受理至结案 | 服务方及受托传输方 | 每声明的参考流 | 去标识化的核对记录表明完成一项符合范围的服务 |
| cp_electricity | return_service | 交付电网电力 | 计量与活动记录 | 场址；供电接口；分时 kWh；边界；个案任务及各次尝试时长；实测负荷；共用池归属 | 尽可能直接计量，并结合服务方电表读数或账单核对共用负荷与任务记录。剔除重叠，包括受托服务清单已覆盖的供应商用电。 | kWh | 各时段与活动 | 匹配个案及共用池期间 | 服务方场址 | 每声明的参考流 | 计量覆盖、负荷归属和分配池核对记录 |
| cp_assets | return_service | 笔记本电脑隐含清单使用份额 | 资产使用及寿命记录 | 型号及资产标识；个案使用量；预期或实测寿命使用量；隐含清单及报废数据集范围 | 将实测使用量与同一基准下具有依据的资产寿命记录匹配，并检查关联清单是否已包括运行或报废。 | item | 每次使用及资产更新时 | 匹配个案期间及资产寿命 | 服务方资产池 | 每声明的参考流 | 资产及寿命证据、供应商或背景清单范围 |
| cp_hosting | return_service | 托管虚拟 CPU 时间 | 供应商计量及范围化用量导出 | 区域；实例类别；vCPU-h；时段；个案或共用池份额；服务及基础设施范围 | 用按范围导出的日志或计费记录，将资源使用和重试关联到可归属的虚拟 CPU 计量时间。供应商清单应匹配同一单位和区域。 | vCPU-h | 每个计量工作负载时段 | 匹配个案及供应商期间 | 实际使用的供应商区域 | 每声明的参考流 | 供应商用量及上游范围核对 |
| cp_gateway | return_service | 网关传输笔数 | 供应商及个案事件日志 | 个案化名关联；服务条目；传输笔数；历次尝试时间及结果；供应商清单覆盖 | 用个案和供应商记录核对实际传输事件。核实供应商数据覆盖的层级，避免重复计入托管或服务方任务。 | item | 每次尝试 | 匹配个案和供应商期间 | 受托传输方 | 每声明的参考流 | 供应商范围、事件关联及活动单位 |
| cp_paper_input | return_service | 复印纸消耗 | 库存、打印或称重记录 | 实际个案张数；经核实的单张质量或实测耗纸质量；纸张等级；作废张数 | 核对直接测得的质量，或采用经核实的单张质量换算实际张数，并纳入可归属的重印。 | kg | 每个案或匹配批次 | 受理至结案 | 服务方场址 | 每声明的参考流 | 库存或打印记录及质量依据 |
| cp_paper_waste | return_service | 碎纸处置 | 称重及处理记录 | 线路；质量；个案或批次份额；处理去向 | 根据处理方记录，对已单独记录的碎纸批次称重或核算个案份额。 | kg | 每个处置批次 | 结案及可归属处置 | 服务方场址及处理供应商 | 每声明的参考流 | 废物核对及实际处理证据 |

### 计算规则

| rule_id | applies_to | formula_or_rule | inputs | output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_completed | 所有服务投入和废物 | N 为不同的符合范围且已完成的个案数。单个案 N = 1。披露的匹配个案组使用有限正数 N。在匹配个案和服务方期间后，将各项可归属于这些个案的交换量之和除以 N。纳入可归属于已完成个案的返工，另行核对其他个案的专用工作。 | cp_case 及匹配的资源协议；共用池分配 | 每声明的参考流的实际交换量 | ghgp-product-standard-2011; irs-pub1345-2026 |
| allocate_common | 剩余共用资源池 | 将共用池计量总量乘以个案驱动量占匹配驱动总量的比例。检验各受益方份额和剩余空闲份额的完整核对。若仍有未分配的空闲量，披露并检验其影响。 | 池记录；个案和总驱动量；已核算的空闲量及其他使用方 | 共用池分子单位下可归属的共用交换量 | ghgp-product-standard-2011 |
| allocate_equipment | work_laptop | 用实际归属使用量除以同一基准下有限且为正的可用寿命，将设备清单乘以该比例。采用匹配设备配置的生产和报废记录。 | cp_assets；同一基准下的使用量和可用寿命 | 可归属的设备份额 | ghgp-product-standard-2011 |
| paper_to_mass | copy_paper | 无直接实测质量时，用实测张数乘以同类纸张经核实的单张质量。 | cp_paper_input | 耗纸质量，单位 kg | ghgp-product-standard-2011 |

### 数据质量要求

| requirement_id | applies_to | requirement | evidence |
| --- | --- | --- | --- |
| case_join | 已完成个案 | 将编制、复核、授权、回执和交付追溯到同一份原始申报和同一年度，各次尝试具有唯一标识。清单采用化名标识。 | 去标识化的委托、复核、确认和交付对照记录 |
| closure_scope | 产出与资源 | 将符合范围的个案核对为已完成、未结案、放弃或改走其他申报线路。使用个案组时报告各类数量与资源处理方式。未匹配的活动标记为完整性缺口。 | 个案名册及活动核对 |
| credible_resources | 能源、资产、托管、耗材和废物 | 记录分子单位、分配驱动量、电网及供应商边界和处置线路。重要但未经计量或无依据的交换记作缺口。只有有证据表明不存在时才填零或不适用。 | 计量及库存记录、资产与供应商用量、废物路线和覆盖声明 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| verify_eligible_return | 参考产品 | 核对工资薪金所得原始申报、一个声明的管辖区及一个纳税年度，以及编制和复核委托及获接收版本的有效授权。仅咨询、公司或企业申报、仅代报、更正申报及改交纸质申报均不能计作参考产出。 | unsd-cpc30-82320-2025; irs-form1040-2025; irs-form8879 |
| verify_completion | 服务量及历次尝试 | 核对主管机关已确认接收、结果已交付且个案已结案。符合范围的个案只计一次，并关联各次错误更正、拒收及再次提交。将待处理、仅收到或不匹配的回执证据标记出来。 | irs-pub1345-2026; intuit-efiling-status; ustc-fowler-2020 |
| verify_inventory_closure | 前景清单 | 要求使用有限正数的个案数、匹配的场址和期间、有计量或供应商依据的可归属资源量、一致单位、可追溯且已核对的共用池及设备份额，以及已知处理线路。标记重复计入的供应商和服务方层及未知的重要投入。 | ghgp-product-standard-2011 |
| verify_exclusions_and_privacy | 交换记录和已披露的限定信息 | 排除税额和退税额、税款缴纳，以及后续的代理或更正申报。检查服务元数据和证据引用，确保不含可直接识别个人的税务标识或申报正文。 | irs-form1040-2025; irs-pub1345-2026 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一项已完成的工资薪金所得个人所得税原始申报编制及电子申报服务的前景清单 |
| downstream_use | 可比原始申报服务的采购清单及环境热点分析 |
| allowed_use | 使用单个个案或正确匹配的个案组数据，对管辖区、申报范围、复杂程度和服务渠道可比的服务进行建模 |
| excluded_use | 税务咨询、确定申报资格或应纳税额、得出申报法律结论、外推至所得或财务金额，以及比较不同类型申报或不同申报线路 |
| required_metadata | 参考流限定信息、原始申报结果证据、可归属阶段和返工、数据期间、服务方场址和供应商范围 |
| required_quality_disclosure | 已完成及排除个案数、不可用记录、分配和共用负荷覆盖、遗漏或未知的重要交换以及处置或供应商清单限制 |
| update_trigger | 已声明的服务范围、主管机关接收确认证据、交付渠道、供应商或托管配置、报告地理范围或重要分配基准发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc30-82320-2025 | official_guidance | United Nations Statistics Division, Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025, printed p. 413, https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 子类 82320 涵盖个人及非法人企业，与公司税务子类 82310 相邻。 |
| irs-form1040-2025 | official_guidance | Internal Revenue Service, 2025 Form 1040, pp. 1–2, https://www.irs.gov/pub/irs-prior/f1040--2025.pdf | 提供工资薪金所得个人申报示例，并区分工资凭证和财务字段与服务交换量。 |
| irs-form8879 | official_guidance | Internal Revenue Service, About Form 8879, https://www.irs.gov/forms-pubs/about-form-8879 | 适用的 IRS 电子申报发起方渠道的服务方授权证据。 |
| irs-pub1345-2026 | handbook | Internal Revenue Service, Publication 1345, rev. October 2026, ch. 3, printed pp. 9–22, https://www.irs.gov/pub/irs-pdf/p1345.pdf | 记录 IRS 路径中发起、授权、交付、回执及重新提交的边界。 |
| intuit-efiling-status | handbook | Intuit, Understanding E-file status descriptions, https://accountants.intuit.com/support/en-us/help-article/electronic-filing/e-file-status-descriptions-proconnect/L7kP5XGRA_US_en_US | 网关第一手流程资料，区分服务方或主管机关收到、确认接收、拒收和传输失败。 |
| ustc-fowler-2020 | official_guidance | United States Tax Court, Fowler v. Commissioner, 155 T.C. 106 (2020), No. 12810-18, slip op. pp. 3–6, https://brieflytaxing.com/wp-content/uploads/2021/05/155-T.C.-No.-7-Fowler-v.-Commissioner.pdf | 法院记录了服务方传输后遭拒收、重新提交后获接收确认的个人申报过程。仅支持跟踪各次提交。 |
| ghgp-product-standard-2011 | standard | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), chs. 7–9, https://ghgprotocol.org/product-standard | 生命周期边界、数据质量及过程拆分与物理分配原则。 |
