---
title: CPC 86, 87, 89 and 94 original identity mapping review
docType: report
scope: repo
status: current
authoritative: false
owner: tiangong-lca-pcr
language: zh-CN
---

# CPC 86、87、89、94 原身份映射审阅

本记录汇集 88 项逐项归类决定。对应版本的四个 PCR 文件与作者提交的 SHA-256 一致。方法和翻译状态以 manifest 为准。

[逐项审阅与作者快照校验值](decisions.json)

[历史追溯、213/210 数量口径及最终文件校验](README.md)。内部分类接受不等于上游维护者或科学批准。

## CPC 86111

映射关系为 `narrower`。 第 461–462 页的 86111 包括初级市场作物准备，邻项 86112 属于繁殖用种子处理。来料脱粒玉米的合同烘干和筛理以食用或饲用初级市场为交付目标，覆盖 86111 的一部分。 [UNSD《CPC 3.0 解释说明》](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)

采用 1 kg 通过验收的散装净交付量，保留出场实测湿基含水率。干物质和水分分开闭合，进料及返料由客户持有，共用热负荷按有依据的干燥责任归属。返工和失败运行保留负荷。涉及有用残余物的批次须另审多功能性。筛理残余物、捕集粉尘和空气直接排放分开记录。 [美国环保署 AP-42 9.9.1](https://www.epa.gov/sites/default/files/2020-10/documents/c9s0909-1.pdf)

Canonical original identity and accepted relation retained. Original mapped methodology limits continue. The dated linked decision now binds the corrected exact author bytes; scientific approval and any unresolved native/site evidence remain at their prior state.

## CPC 86112

映射关系为 `narrower`。 CPC 86112 涵盖为提高繁殖种子质量进行的清理和分级。限定范围的合同干式清理和分级以普通小麦繁殖种子有效认证和交回验收为终点，区别于 86111 的初级市场商品粮处理。 [UNSD 解释说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)

以有效认证且经合同验收交回的 1 kg 净种子计量。记录出场湿度，分开闭合实际质量和干固体，拒收和采样分开，外部种子生产与重复运行的归属分别界定。 [OECD 种子方案](https://www.oecd.org/content/dam/oecd/en/topics/policy-sub-issues/seeds/rules-and-regulation-eng.pdf)

保留候选方法和中文 aligned，实际量值、种子认证文件和交换身份按生产场址另行核实。科学审查仍待完成。

## CPC 86113

映射关系为 `narrower`。 CPC 3.0 第 462–463 页注明 86113 为按费用或合同运营作物生产单位。受托方有偿开展冬饲料大麦单位的完整季作业，农户保有土地产权利益、来料、产出和经营风险。独立作业 86119、收后单独准备及自营大麦商品不在此范围。 [UNSD CPC](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=463) [AHDB 受托种植](https://ahdb.org.uk/knowledge-library/contract-farming) [苏格兰 FAS](https://www.fas.scot/article/contract-farming-agreements-explained/)

以实际约定农场门首次验收且实物交接的同一批群净籽粒 1 kg 计量，采用记录同批次原始湿基水分。清单涵盖完整农季、失败面积、工序间实测能耗与共有负荷、各投入及田间释放、籽粒和秸秆物料交接及用途。核对单源活动与间接和直接土壤 N2O、燃油排放分开并且不重算。 [AHDB 冬大麦生育阶段](https://ahdb.org.uk/knowledge-library/key-development-phases-and-growth-stages-in-barley) [IPCC 管理土壤](https://www.ipcc-nggip.iges.or.jp/public/2019rf/pdf/4_Volume4/19R_V4_Ch11_Soils_N2O_CO2.pdf)

实际季节资料、合同、种植和投入的实测量以及场址田间释放因素须核验，没有按公开产率或出入库水分固定填补。原生流、科学与译审待开展。

## CPC 86119

映射关系为 `narrower`。 CPC 3.0 第 463 页将收获及带操作人员的农业机械列为 86119，限定为客户自有田间籽粒玉米的柴油联收、实物交接至约定田边。前端全生产单元、市场准备和独立运输各有边界。爱荷华州立大学的服务调查单列玉米联收。 [UNSD 第 463 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=463) [Iowa State University 调查](https://www.extension.iastate.edu/agdm/crops/pdf/a3-10.pdf)

按每次净验收湿重及同批实测含水率折算至 15.5% 湿基比较量，公式以干物质量守恒。保留真实交接湿重和去重实收田间面积。检查未收、田头损失、重复通过、杂质及供油、直接排放各自的账期。 [原始田间称量比对](https://digitalcommons.unl.edu/agronomyfacpub/841/) [SDSU 含水率与收量方法](https://extension.sdstate.edu/sites/default/files/2019-09/S-0003-50-Corn.pdf)

实际作业、稳定样本、有效产量、属性与环境强度均须匹配场地和设备记录。状态为 candidate/authored_methodology，中文 aligned，科学审查待开展。

## CPC 86121

映射关系为 `narrower`。 CPC 3.0 第 463 页将完整付费运营农场养殖单元纳入 86121。限定受托方完成已断奶奶牛后备母牛配种前的全日常代养，客户持续持有所有权并授权验收同一只牛的交回。区别养殖辅助、兽医、上游断奶、独立运输和买售回购。独立核对两份农场合同指南的收费、责任和验收依据。 [UNSD CPC](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=463) [Penn State](https://extension.psu.edu/dairy-heifer-contracting-fundamentals) [CAFRE](https://www.cafre.ac.uk/2020/05/19/contract-dairy-heifer-rearing/)

按唯一动物和合同阶段验收 1 项代养服务，体重、牛日及发育证据保留作为匹配依据。单独核对保管、实际日常资源、未成功或延期闭合及死亡等不同去向。核对饲料实际湿干基准、共享因果归集、粪污场内处理、外部转移与放牧沉积路径，独立计量或根据适用的 IPCC 方法核对肠道和粪污排放，排除重复、未证实替代和饲养处方。 [IPCC 畜牧与粪污](https://www.ipcc-nggip.iges.or.jp/public/2019rf/pdf/4_Volume4/19R_V4_Ch10_Livestock.pdf) [IPCC 管理土壤](https://www.ipcc-nggip.iges.or.jp/public/2019rf/pdf/4_Volume4/19R_V4_Ch11_Soils_N2O_CO2.pdf)

候选方法，中文对齐，科学审查待开展。场址的实际暴露量、动物验收、粪污处理、接受流和原生交换均需匹配项目证据。来源中的区间和畜牧表现不能直接用作本服务的场址默认值。

## CPC 86122

映射关系为 `narrower`。 CPC 3.0 第 463 页明确列入剪羊毛。业主拥有的成年羊在固定网电工位委托剪整套毛并在出口签收交回，属于 86122 的较窄服务。全畜牧单元运营、兽医服务、单独设备出租、洗毛及羊毛商品生产各有边界。 [UNSD CPC](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=463)

用进栏、工位和出口的去重计数及业主签收证实每只完成一次服务。原毛单独跟踪交付，自有动物和原毛的生产负担保留于相应产品研究。计量同批次网电、共享工位负荷、返工、清理和实际残余去向。 [AHCWOL408](https://training.gov.au/assets/AHC/AHCWOL408_R1.pdf) [AWI 剪毛设施指南](https://www.wool.com/training-extension/shearing-shed-design/)

实际剪毛批次、用电、现场清理、残余量及接受证据需现场取得，羊毛产量不用于换算服务项数。candidate/authored_methodology，中文 aligned，科学审查待开展。

## CPC 86129

映射关系为 `narrower`。 Frozen UNSD CPC 3.0 notes pp.463–464 expressly include pet accommodation in kennels. The paid fixed-site overnight dog-only care, with veterinary and separately contracted training or transportation outside the gate, is a verified narrower subset of original 86129.

Defra kennel boarding Parts A 5.5/6–7/9 and B 7/9 support records for occupied units, arrivals and departures, provision, cleaning and bedding. Define a consistent declared local time window and count each deidentified dog, site and start date once from actual uninterrupted custody, occupied kennel and accepted handback. Use matched meter cohorts, causal allocation with dedicated vacancy, consumed supplies and separate custody, waste and actual destination.

Scientific review pending. English kennel guidance is context for records and operating boundary, with no assumed regulatory threshold, treatment, generic rates or measured operator performance. Native exchange IDs and actual site quantities require primary evidence.

## CPC 86131

映射关系为 `narrower`。 The UNSD CPC 3.0 explanatory notes PDF p.464 places fee or contract operation of the complete unit under 86131 and population-control support under 86132. The Namibian public guidance sections 2.3–2.4 and government value-chain study pp.18–19 distinguish actual separate compensation paid to the resource holder and a commercial contracted operating team delivering to a different first receiver. Victoria corroborates distinct resource authority and regulated food receiver roles. The narrower mapping requires full service delegation, continuing resource-holder authority, separate fee and first receipt, and excludes every culling-support cohort regardless of incidentally accepted material.

One kg unique accepted net material at first authorized food receiver measures a completed contracted service, with physical custody separately disclosed. Actual separate settlement closes the operator role. Reconciles lot/tare and matched allocation, failed effort, intake and rejection or diversion without counting material in the service output twice, and requires positive eligible mass. The method is retrospective environmental accounting of already completed work.

Public evidence establishes the roles as actual practice but does not supply a matching executed foreground contract, service settlement and closed-lot ledger. Require them for applying the PCR. No site-specific rates, scientific approval or publication is inferred.

## CPC 86132

映射关系为 `narrower`。 Frozen CPC 3.0 p.464 explicitly includes wildlife population control in 86132 and separately classifies operation of a hunting unit in 86131. The distinct commissioned and accepted support service in an existing managed forest for one closed block and reporting period is narrower. Excludes independent estate operation, sales of products, guiding, operations for product delivery, and unrelated survey/forestry.

Authority award notice PCS 773077 establishes the actual procured wildlife management support service. Forestry and Land Scotland Procurement Report 2023–24 pp.12, 30 and 34 independently confirms service procurement, the signed commercial arrangement and distinctions between accepted and rejected custody transfers. Both sources corroborate scope while each modeled dataset must demonstrate actual authorized order, fee and independently recorded closure acceptance for one block-period. Normalize matched aggregate activities including unsuccessful or corrected work to the first distinct accepted block-period count, preserve area and observed fates outside the denominator, use causally subdivided resources and complete scope reconciliation. Keep observation and related services from different boundaries separate.

Data use requires market and internally traceable accepted task evidence, anonymized provenance and actual aggregate burdens. Acceptance and third-party receipt are separately observed. Native service and four relevant inventory identities are explicit gaps. No asserted ecological or economic benefit, presumed credit or scientific approval.

## CPC 86141

映射关系为 `narrower`。 UNSD CPC 3.0 Explanatory Notes p.464 expressly classify contract operation of a forestry or logging unit under 86141 and separately purchased component activities under 86142. Accept narrower annual operation of one existing softwood plantation unit for its rights holder. Verified SEC-filed Southern Timber Venture 2004–03 audited Note 7 distinct yearly management fee per managed area and the separate Hancock–Simons Master Agreement §§1, 5.03–5.05, 8 actual operations, procurement, oversight and retained client land and timber title. FAO forest-concession guidance ch.7 verifies contract-year approved programme and contractor completion records. The filings illustrate fee and legal roles without proving a particular stand meets this PCR’s signed closeout.

One horizontal planimetric hectare is measured from the versioned, deduplicated union of qualifying assigned and accepted mapped softwood stands for a complete operating year or documented complete equivalent cycle. Verified causal in-unit/subcontract and support attribution, measured inventories and uncertainty, ongoing management without repeated area counting, excluded partial periods, physical timber owner register and handoff, residual and climate/land evidence limitations. Scope and custody separate the service from marketed timber or land. IPCC Mobile Combustion ch.3 §§3.2–3.3 supports activity with compatible factor; Annex I PEF §§4.4–4.6 corroborated independently in Commission copy https://environment.ec.europa.eu/system/files/2021-12/Annexes%201%20to%202.pdf when the ELI shows a JavaScript challenge.

Candidate, aligned Chinese and scientific approval pending. Actual GIS/annual acceptance/primary operator resource data, land use and climate coverage, and native product and atomic exchange identities remain necessary to bind an applied dataset. Five ranges lack a defensible universal default.

## CPC 86142

映射关系为 `narrower`。 UNSD CPC 3.0 notes p.464 expressly cover forestry inventories as production support, separate from landscaping 85950 and whole forestry unit services 86141. A paid in-person non-destructive fixed-area plot or declared design cluster inventory through documented dataset acceptance is a supported narrower subset.

USDA FIA Nationwide Field Guide v9.5, September 2025, §§0.0–0.1, 1.17, 1.19 and 2.0 provides an observed field design and QA example. FAO field manual §§2/4 and FAO QA/QC source support sampled footprint, field processes and control records. Require actual plot-vs-stand units, one unique contract cycle and matching accepted item, partial/revisited/failed effort, travel, equipment and data resources with separate allocation and documentary closeout.

Candidate and independent scientific review pending. The FIA example establishes an optional declared design and does not supply site acceptance, trip or per-plot intensity. Actual measurements and native mappings require evidence.

## CPC 86151

映射关系为 `narrower`。 UNSD 86151 p.464 expressly includes fee or contracted operation of a fishing unit. An independent paid complete wild-capture vessel operation under others’ resource entitlements, limited to an identified qualifying class and whole chilled yellowfin at an accepted first shore gate, is narrower than 86151 and distinct from 86152 aquaculture.

Independently verified IOTC historical executed charter clauses 5.7, 6.3 and 8.1/8.4 on operator, retains rights holder title and separate catching fee disbursed through sale proceeds. FAO CWP supports actual net landed weight and fates. IOTC 2026 inspection data corroborates the real existence of landed unprocessed whole yellowfin as a form; WCPFC SC2_ME_IP3 distinguishes actual fresh chilled landings. Those independent observations do not show this charter met the selected chilled method gate. Require actual scoped licensed/fishery record, retained title and measured handover, exclusive fate ledger and zero-catch burdens. Inventory tied to actual fuel, cold supply, taxon and emitted species, with no assumed fate or duplicate merchant output.

Direct signed IOTC PDF retained SHA-256 39f80ffbefdb209b31949bf5f67f1ffe3de42f930ae4799b17e590e45c025ccf. Charter is commercial-boundary evidence only and may cover wider stages. Scope is strictly retrospective environmental inventory; no invented quantities, stock or capture outcomes, methods or scientific approval.

## CPC 86152

映射关系为 `narrower`。 UNSD CPC 3.0 pp.464–465 expressly includes operation of an aquaculture unit on a fee or contract basis under 86152 and separates support under 86154. This route restricts to one conventional freshwater RAS grow-out unit and one customer-owned rainbow trout lot through first on-site accepted live handoff. It excludes advice alone, standalone work, grow-out on own account, capture, hatchery, other facility types and downstream activity.

RADAQUA directly offers contracted managed RAS with scope up to full ongoing operation for facility owners; Jentan independently offers assignable whole operations and grow-out. Alberta Agdex describes commercial trout contract growing, ACA 2016–17 corroborates actual completed grower contracts with independent measured and signed load-out, and Nith distinguishes a traceable grow-out service from its narrower auxiliary services. Ifremer Murgat research verifies actual measured rainbow-trout RAS pilot inventory categories with a separately extrapolated scenario. Normalize by one verified accepted net live kg, separate customer asset custody and fee, reconcile count events rather than treating growth as unexplained mass loss, match feed stocks, utility periods and actual endpoint streams, and retain material unobserved periods. Explicit protected contract, continuing fish title, full responsibility, distinct charge and actual acceptance as eligibility.

No public executed contract conclusively joins exact species, RAS, continuous owner stock title, gate and charge in one transaction. Direct market offer for full RAS operation, actual historical production service in this species and measured environmental direct route support the bounded methodology. Each application must demonstrate its actual title, responsibility and fee; evidence does not establish ACA title. Ifremer primary alternate URL https://archimer.ifremer.fr/doc/2009/publication-6510.pdf verified. No transferable site quantity or scientific approval.

## CPC 86153

映射关系为 `narrower`。 CPC 3.0 第 465 页的捕捞支持服务接受直接关联商业渔获的受托实物分拣和分级。限定首次上岸后、拍卖前的一批客户自有整条野生海鱼，收取服务费，签署级别、实称净重并交回。区别整体船舶运营、养殖、独立装卸或监管检查、零售、加工和外运。印尼官方活动分类和许可文件明确此类收费服务，英国实际项目只佐证有偿阶段与分离边界，未作为 CPC 接受依据或可转移数量。 [UNSD CPC](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=465) [印尼官方业务分类](https://oss.go.id/en/kbli/detail/875802ed-c576-4bd8-a4ea-be5f05b3e975) [渔业主管部门业务标准](https://ppid.kkp.go.id/media/uploads/document_information_public/Persyaratan_perizinan._1xCPibA.pdf)

同一已接受子批组以有凭证的首次交回实测净 kg 为分母，扣去实测容器、冰和游离水且避免双扣。产品保管与服务输出分立，实际电水、冷却辅助、未通过和损耗负荷留在匹配工作内，实物拒收、滤取固体及废水用凭证连接，废水不套用供水体积。 [Cefas 商业渔获实地试验](https://assets.publishing.service.gov.uk/media/5a7de62aed915d74e6222c97/Discard_Ban_Trial_Report_v11.pdf#page=32)

候选方法且中文已对齐。科学及实际订单验收、合格真实流身份、数量和接收去向仍需独立项目证据。仅需环境清单记录，未使用捕捞操作和可转移产量假定。

## CPC 86154

映射关系为 `narrower`。 CPC 3.0 第 465 页纳入鱼场与孵化场的支持服务。本记录限定固定未用杀生剂网衣区段的场内机械清洁，现状资产与鱼均在养殖方控制中，承包方独立完成保养工作。区别 86152 整体养殖运营、离场洗网、资产维修更换和化学或生物处理。独立核对 Dunstaffnage 实际独立承包者与逐网记录及苏格兰政府的在场和离场区分。 [UNSD CPC](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=465) [Dunstaffnage 环评 2.3.2、2.5.5](https://scottishseafarms.com/app/uploads/2021/11/Download-3-Dunstaffnage-EIA-Report.pdf) [监管方的活动范围证据](https://www.gov.scot/publications/eir-202400398306/)

核对现场安装及实际有据的区段几何、工单覆盖和首验，在单面投影网片表面扣除同单重复及未作业范围，分开所占网体、纳入投影的网孔和物理残余质量。量测直接或因果可核归集的实际公用资源、附属作业、返工或未达验收。区分实际收集固液、外部处理、已核直接排放和未知去向，观测到的前后表面变化不能反推释放。EUR-Lex 对自动复核返回访问挑战，计量与台账依据已在欧委会同版附件查验。 [欧委会 PEF 附件一](https://environment.ec.europa.eu/system/files/2021-12/Annexes%201%20to%202.pdf) [现地观测报告](https://www.sintef.no/en/publications/publication/1268551/)

候选方法，中文对齐，科学审查待开展。实际作业、场址数量、保管接收和环境交换没有默认量。方法适用仅基于经证实的合格作业及测量边界，无作业技术参数或保健处理规则。

## CPC 86211

映射关系为 `narrower`。 CPC 3.0 第 465 页明确涵盖油气井封堵与弃井。这一候选只覆盖一口已识别、不再生产的常规陆上油气井的永久封堵承包服务，整套开采装置运营和地质勘探另行归类。主管机构确认封堵与场地恢复的区分有实际监管实例。 [UNSD CPC](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=465) [BLM PIM 2018-014](https://www.blm.gov/policy/pim-2018-014)

一口同一井号且该井永久封堵获主管机构有证验收计 1 Item(s)，工作报告或到访次数不单独计量。计量覆盖实际到退场、返工、已计量燃料和入场物料、存量、分摊共享负荷、不同废物流实际去向和同期独立排放证据。复核地表恢复、长期监测及接收去向单独核算与实测甲烷时间窗口。 [BLM 场地恢复](https://www.blm.gov/programs/energy-and-minerals/oil-and-gas/reclamation) [DOE NETL 观测指南](https://netl.doe.gov/sites/default/files/2024-06/DOE-NETL%20Methane%20Measurement%20Guidelines%20for%20Marginal%20Conventional%20Wells%20April%202024.pdf)

各井的许可和结论适用机构、含水和燃料记录、现场排放证据与原生流身份需实测或核对，公开案例不提供可移用参考区间。现为候选，科学及译审待开展。

## CPC 86219

映射关系为 `narrower`。 第 465 页明确涵盖非石油天然气采矿的排水和抽水支持。合同电动抽送露天金属矿集水坑积水至矿方控制的接收池或处理进水口，覆盖 86219 的限定子集。整个矿山运营、油气开采支持和勘探属于不同业务。 [UNSD CPC 3.0 解释说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)

以接收界面确认的净 1 m³ 抽送量计服务。现场核对泵扬程、电耗、回流、暂存差、实际路由和待机负荷。未处理水继续归矿方管理并单独保留物量，后续处理和直接排放不混入该服务边界。 [Koolan 矿监管案例](https://der.wa.gov.au/images/documents/our-work/licences-and-works-approvals/Decisions_/L8148/L8148%20-%20AR%20-%202025.06.04.pdf) · [美国能源部泵系统资料](https://www1.eere.energy.gov/manufacturing/tech_assistance/pdfs/pump.pdf)

场址抽水与接收记录、适用水质和处理路由及实际交换身份尚需验证。方法为候选，中文 aligned，科学审查待完成。

## CPC 86221

映射关系为 `narrower`。 UNSD CPC 3.0 p.465 86221 is extraction unit operation on fee/contract on others’ resources. Only evidenced contractor whole normal-period operation of existing conventional onshore crude wells on owner account up to measured first accepted receipt enters this narrower route.

Independently verified SEC-filed South Texas/Sonterra monthly fee and full operation delegation (recitals, §§2 and 6), Arête Attachment 1 §§1 and 4 duties and separate fee/owner proceeds. Asset agreement terms alone do not establish source-specific entitlement; method demands exact rights and a separately attributable third-party cohort. Reconcile net standard volume × matched density or actually weighed and corrected mass, first unique valid receipt plus stock cutoffs, disclosed returned operations, measured gas/water fates and species at true receiving environment. Subdivide genuine separate cooutputs. Includes routine nonproductive work assigned once without drilling, share sale or post-gate gathering.

Independently confirmed both direct SEC contracts, BLM current net oil receipt measurement example, IFC technical PDF and two EPA environmental topics. Regulatory and contract examples are evidence of route and method boundaries, not proof of actual applicability or dataset. Explicitly requires executed fee and acceptance, measured net quantity and actual fates at the subject site. No scientific review or product release.

## CPC 86229

映射关系为 `narrower`。 UNSD CPC 3.0 Explanatory Notes p.465 classify fee/contract operation of other mining units under 86229 and standalone non-oil-and-gas mining preparation/support under 86219. Accept narrower operation of a permitted sand extraction unit through measured first raw-stockpile acceptance for the resource holder retaining title. Verified SEC-filed Lamesa report §§1.4, 1.9–1.10, 3.2, 13–14 and 23 confirms actual third-party extraction through raw stockpile, fee and reported rights and distinguishes owner wet processing. SEC Crane report §§1.6.1–1.6.2 and 13 independently corroborates raw delivery. Smart Sand 2014 contract §§1–5 additionally confirms paid assigned operation and explicitly different later processed-sand stockpile; do not treat its gate as qualifying raw acceptance.

One net accepted kg at first documented raw stockpile receipt, normally wet with actual representative moisture, or coherently converted to a disclosed alternative reference basis without changing the physical custody ledger. Independent review confirmed dry-basis moisture fraction conversion, representative ASTM C566-25 scope, site matched energy and water, closed received and retained minerals/stock, actual overburden and fines pathways and measured direct releases as separate environmental ledgers. AP-42 11.19.1 supports the cited dust/inventory context and cannot replace actual source identity or provide a default value for the scoped service.

Candidate with aligned Chinese and pending scientific review. Public filings document actual commissioned operation but do not establish continuing title of a particular accepted batch, documented lot acceptance, net mass or required primary site coverage. Generic quantities, losses and emissions are not assigned.

## CPC 87110

映射关系为 `narrower`。 UNSD CPC 3.0 p.466 expressly includes shopping-cart repair within 87110. Only same-site passive wheel/caster repair of a customer-owned manual steel supermarket cart enters this narrower subset.

Carriage Trade documents separate repair of withdrawn carts, safety checking and actual return to service, CasterHQ charges paid field work per caster separately from parts, and Wanzl distinguishes inspection, wheel/caster repair, washing and scrap pickup. Acceptance requires actual paid work and documented first effective rolling and safety outcomes plus authorized return of the same asset. Counts one cart in declared matched cohort, not billed casters; includes assigned work attempts, actual dispatch/returns, parts stock, responsibility and residue fates without duplicate service or equipment manufacture.

Wanzl manufacturer programme independently retrieved and retained SHA-256 6bedf781ddfec5b5eb533e4620d279b73dcc663341c903f3c61f590803d2082f. Commercial offerings prove real distinct services; an individual cart and dispatch only qualify from primary site records. Acceptance here establishes the narrower map and candidate method, not generalized cart safety, avoided replacement or scientific approval.

## CPC 87120

映射关系为 `narrower`。 Original 87120 ID/directory, frozen UNSD pp.466–467 expressly includes photocopiers. Independently found official PDF rendition of New York Courts 249 Service Calls (https://www.nycourts.gov/LegacyPDFS/admin/bids/PublishedSpecs-249-All-PDF-Exhibits.pdf) including 12 and 29 September 2016 actual tray feed-roller replacement and tests. Technical Office Solutions corroborates current separate on-site fee and roller coverage, while separately executed Ricoh NLCOG order distinguishes hardware wear from connected services. Narrower one dedicated photocopier, pure physical same-asset repair of diagnosed feed roller wear.

On-site event gate first successful standalone affected-path test and authorized same-asset handback. Unique closed cycle and original failure lineage with all repeats but no duplicate service, disjoint route shares/fuel or vehicle-km, test kWh and as-consumed sheets and toner, actual packaging/part clearance. Verified count basis separate from attributed resources, no avoided-device credit or nonrepair use.

Court rental service history documents real repair, not a separately billed and signed standalone job; fee and authorization practices are independently corroborated and actual order evidence is required. Official spreadsheet attachment returned HTTP 403 to controller, so verified official PDF service-call rendering. All 12 service/inventory UUIDs explicitly unresolved; no universal foreground quantities; candidate with scientific review pending.

## CPC 87130

映射关系为 `narrower`。 CPC 3.0 第 466 页涵盖桌面电脑维护维修。限定店内对客户自有 Dell OptiPlex Tower 7020 更换已核实失效的整只可更换内置电源模块，客户收回同一设备，形成 87130 的较窄服务。诊断、整机转售、新设备安装、独立电气器件维修及软件服务各有适用边界。 [UNSD CPC](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=466)

同机硬件验收交回计一次服务，实物保管及序列追溯独立。备件与淘汰模块、测试能耗和匹配表计池、纸箱与去向单列。制造商资料确认该机型可更换模块及硬件检查条件，现场验收与实际消耗由车间记录。 [Dell OptiPlex Tower 7020 手册](https://www.dell.com/support/product-details/en-us/product/optiplex-7020t-desktop/resources/manuals)

实际兼容模块、硬件验收、维修量、能耗和残余处置仍需现场证据。candidate/authored_methodology，中文 aligned，科学审查待开展。

## CPC 87141

映射关系为 `narrower`。 第 467 页的 87141 包括汽车预防性和例行维护。指定汽油乘用车的车间机油、旋装式滤清器和放油塞垫圈更换属于其维护子范围。 [UNSD《CPC 3.0 解释说明》](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)

每个通过最终油位、渗漏和适用提示检查的原始工单事件计一件。返工或作废票据保留归属负担，且只计最终验收。游离废油与滤清器残油分别归集并核对库存和去向。核对了本田 2.0 L 车型资料的 4.2 L 示例只作质控。 [Honda 使用手册](https://techinfo.honda.com/rjanisis/pubs/OM/AH/AT202222OM/enu/AT202222OM.PDF) · [美国环保署废油说明](https://www.epa.gov/hw/managing-used-oil-answers-frequent-questions-businesses)

适用尾气因子及 18 个交换身份须通过现场和原始流记录核实。中文状态为 aligned，科学审查仍待完成。

## CPC 87142

映射关系为 `narrower`。 Frozen CPC 3.0 pp.467/428 support original code 87142 for motorcycle maintenance and repair and exclude separately sold statutory inspection under 83444. The scoped narrower transaction is fee-based workshop replacement of one front-disc pad set following documented wear on a customer-owned road motorcycle, through same-asset acceptance.

Verified Honda CB500F/FA 2019 owner's manual p.92 for observable pad wear and independently retained Boon Siew Honda catalog PDF SHA-256 570fa98fe22e0a22fbddb3cb9be83dc92cc1c50d60fc1a57b5d1c67b0070b68e (F-12 and F-12-1 distinguish model configurations and replacement items). DVSA manual §§1.1.13/1.2 evidences inspection and functional verification distinctions. Covered repair requires an appropriate authorized procedure allowing workshop verification and excludes jobs needing road or vehicle-power trials. Associate measured load, place and time, issue and residual records, same-vehicle return and repeat/failed attempts to one accepted case without adopting part or test defaults.

Candidate and scientific approval pending. It establishes LCA applicability and data requirements for the documented scope, with equipment conditions, actual waste routing, native identities and site amounts still requiring evidence.

## CPC 87143

映射关系为 `narrower`。 Original 87143 and frozen CPC pp.467–468 place trailer body repairs in this subclass. Independently verified ILoca completed bulging sidewall repair and commercial semi-trailer service, XPO/NHTSA primary one damaged composite side panel and exact asset-matched material correspondence, and specific Crestwood invoices 10425 panel purchase and 10532 independent other trailer repair approved November 7 minutes p.3. These two payments concern different assets and have no combined inference. Narrower is owner-retained fixed-shop one composite sidewall-panel replacement on an existing nonrefrigerated conventional dry-van semitrailer.

One job with verified damage, same asset, covered part and field-specific accepted same-asset first return after documented paid scope. Actual composite, fasteners/sealants and separately verified recycled/retained physical components, site dedicated or causally assigned utility and material-specific measured waste tracked independently. Failed work and repeats carried without double reporting; exclude adjacent structural works, replacements of full asset and transport. No safety parameters imported from equipment bulletins.

Public evidence supports the route and specific manufacturer applicability; actual paid asset record, release, primary quantities and waste receipts are study evidence. An optional author-side full validation attempt ended at missing Next.js installation for the author worktree; runtime and migration checks passed. The candidate still needs controller whole repository qualification, and scientific review remains separate.

## CPC 87149

映射关系为 `narrower`。 CPC 3.0 explanatory notes p. 468 include repair and maintenance of railway locomotives and rolling stock under 87149. The proposed separately paid field work on a single exterior weather-exclusion hatch assembly on an existing non-pressure covered hopper is a strict narrower relation. Independent reading of Coshocton Grain v. Caldwell-Baker Doc. 244 pp. 12–14, 50–52 confirmed actual leased grain hopper repairs by the lessor's mobile crew, a mixed body of work including hatch/cover work and paid invoices exhibited, without a separately proved accepted one-hatch order in the public record. American Railcar Repair publicly offers mobile hopper hatch maintenance. Each modeled order establishes itemized settled fee, owner or authorised custodian, segregated work, passing recorded inspection, and release of the same vehicle.

Reference is one qualifying coidentified car, hatch and event at its first authorized release. Boundary is one controlled field site and the segregated event including attributable trips, energy, material consumption and retries. Seven independent records cover job, components, metered loads, transport, residual fate, other observed exchanges and provider overlap. Terminal losses and shared residual pools normalize only within the same cohort. The method requires actual direct emissions by species/compartment when present, disjoint provider treatment, matched transport or separate vehicle inputs/emissions, no residue or avoided asset credit.

Candidate/authored_methodology with aligned Chinese. Nine explicit absence-of-transferable-ranges warnings and no independent scientific/translation review. No technical maintenance directions, site details or operational route. Classification evidence supports the bounded service type and requires direct order records for study eligibility, and establishes no actual lot values.

## CPC 87151

映射关系为 `narrower`。 CPC 3.0 解释说明第 468 页列明家用洗衣机的维护与维修。将客户自有无干衣功能的家用电洗衣机、到店确认排水泵故障、替换并通过检查归还同一序列号设备，核定为 87151 的较窄服务。 [UNSD 解释说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=468)

以同一设备的一次验收释放记一个服务，返工与检测的完整批次保持一致。客户设备流转以实物台账追踪。换件出入、实测电水、合格证据以及旧泵与排水去向各有记录，车间共享消耗按对应工况和计量窗口复核。 [欧盟家用洗衣机生态设计规则附件 II](https://eur-lex.europa.eu/legal-content/en/TXT/?uri=CELEX%3A32019R2023) [JRC114337 家电可维修性研究](https://publications.jrc.ec.europa.eu/repository/handle/JRC114337)

此方法计量已完成维修。特定设备的实际修复、现场计量、备件及接收方、匹配数量和原生流需按项目验证。candidate/authored_methodology，中文 aligned，科学审查待开展。

## CPC 87152

映射关系为 `narrower`。 Retained original 87152 ID and directory. Frozen UN CPC p.468 explicitly includes motor rewinding. Independently verified Lakeland Commission printed pp.17–19 actual bid review, separated categories and unanimous procurement approval, and M&C completed customer motor failure-to-rewind-to-same-motor return cases. The public cases include specialties or broader contracts and are market corroboration. Narrower accepted scope is paid documented failed-stator restoration using the original core and motor identity through return; no manufacture, independent testing, site install, efficiency upgrade or asset exchange.

Count one settled and first authorized handback using matching root order and asset key, include attributable repeat and scoped freight and verification but separate new events, warranty outcomes and terminal failures. Ten named exchanges, physical material reconciliation including old insulated windings and new offcuts, conditional identified resin, disjoint direct and shared power and downstream transfers, no speculative credit. Actual identifiers, utility windows and residue evidence required.

Actual owner/paid job and accepted unchanged core, matched utilities/materials/residuals and authenticated service and all inventory exchange IDs are site-specific unresolved evidence. Reported quantity range warnings are disclosed. Authored methodology candidate with independent scientific review pending.

## CPC 87153

映射关系为 `narrower`。 UNSD CPC 3.0 p.468 expressly includes wired telephone maintenance and repair under 87153. Paid same-base bench repair of a conventional corded analog desk telephone with confirmed handset or handset-to-base cord failure is narrower.

Matched paid intake, same-owner custody, actual repair and measured two direction bench voice acceptance then authorized transfer. First effective release only, job/asset uniqueness, causal service and matched closed cohort including failures and rework. Avoids manufacturing, asset exchange, network/line, installation and software. Parts, measured electricity, non-overlapping waste and attributable transport tie to real evidence.

Original Telquest primary cached text remained available but live website redirected to a 404. In repaired quartet, independently verified current Oldphoneworks direct paid quote, cord option, custody and return, Retrotel real desk phone handset work, and Cortelco product and paid repair context. Specific base identity, exact check and part receipt require subject site records. No source establishes transferable numerical values, native bindings or service-life benefit.

## CPC 87154

映射关系为 `narrower`。 Frozen UNSD p.468–469 expressly includes repair of instruments for measuring, checking and testing under CPC 87154; p.428 places independent technical testing that does not alter the object at 83449. Manufacturer seca hospital-care documentation identifies 877 as a digital flat standing medical scale. Its Dutch service documents separately paid transport, owner same-device repair, documented reinspection and return, its German order form corroborates serial and charge lines, and the exact 877 model is named by independent coordinator Key Health. Scope remains narrower for the documented medical apparatus and paid accepted workshop repair, with integral verification; general retail/household scales, standalone calibration, warranty/swap and manufacture are excluded.

One unique accepted asset/root-work-order pair combines retained title and serial continuity, paid physical correction, documented authorized post-repair status and first same-unit return. Normalization includes failed or reopened work of the accepted job, admits no unverified bench amounts, links provider parcel mass-distance and related datasets once, reconciles direct versus shared energy and factual residues. Distinguishes context and return custody from service output and protects private records. Method describes environmental inventory rather than metrology execution.

Published material establishes exact model category and availability of the repair route. Actual customer repair, authorized verification, fee and acceptance need matched job documentation. Quantitative ranges, native atomic exchange IDs and scientific approval remain open.

## CPC 87155

映射关系为 `narrower`。 CPC 3.0 第 469 页将消费类电视维修归入 87155，家用电器 87151、电视发射设备和外部安装另有范围。消费者保留同一台 LCD 电视的所有权，限于专业工场更换已确认故障的兼容内部电源模块。 [UNSD CPC](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=469) [欧盟电子显示器技术范围](https://eur-lex.europa.eu/eli/reg/2019/2021/2021-03-01/eng)

以首次通过适用功能和放行检验并交回同一受控序列号电视的一次服务为参考。复核工单追踪、兼容新模块、台架及检验实际用电、返工去重、独立未成功工作负荷和旧模块及包装实际去向。电源症状仅是维修线索，适用检验仍需证据。 [Sony 电视电源支持](https://www.sony.com/electronics/support/televisions-projectors-lcd-tvs-android-/xbr-65x900e/articles/00023331) [Sony 维修工单](https://www.sony.com/electronics/support/televisions-projectors/tv-121/articles/00028053)

原生流、实际用电、模块来源和现场去向待项目确认。公开检验资料未作为本维修工作量、设备使用寿命或避免新造的依据。候选，科学及译审待开展。

## CPC 87156

映射关系为 `narrower`。 Frozen UNSD CPC 3.0 p.469 explicitly places pump repair among commercial and industrial machinery repair services, with stand-alone motor rewinding in 87152. Narrow scope is one charged workshop repair of an existing identifiable customer-owned industrial centrifugal clean-water pump after confirmed mechanical seal fault, matched to valid recorded acceptance and first same-pump handback.

Sulzer actual certified workshop repair and testing offers distinguish sale, newer parts, site reinstallation and separate power equipment. Magalies Water RFQ 10026243 p.1 independently confirms this fault and purchaser-procured seal work with leak and operational test records; the solicitation cannot establish completed bench work. AGI exact commercial workshop seal options and the actual MKE broader workshop case support physical asset continuity and seal versus electrical scope. ISO 9906 abstract supports compatible hydraulic test function without setpoints. Accept unique first valid job and custody handback, exclude separate work and operating life, count rework only as resource, reconcile inlet and actual outflow separately from circulating test water, electricity once, and actual component and waste fates with exact responsibility.

Actual signed evidence remains a study prerequisite, no transfer of environmental values or performance/repair defaults. Relevant author worktree full validation stops at retained alias by design before shared changes. Controller reruns validation on exact regenerated shared state.

## CPC 87157

映射关系为 `narrower`。 CPC 第 469 页将电梯维护与维修纳入 87157，而 54691 排除已有电梯维护。限定已安装客户自有液压客梯、独立定期预防性维护、授权接受设备期间记录。实际签核合同支持工单，区分法定检验或协助、抢修、更换改造、安装和使用期负荷。 [UNSD CPC](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=469) [UNSD 安装](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/54691) [Mobile 采购](https://www.cityofmobile.gov/bids_files/SC-018-20_SC-018-20ElevatorsandEscalatorsServiceandPM-VariousCityofMobileLocations.pdf)

按合同、唯一设备和声明期间一次验收，核对必需计划义务、实际到场、调整前后状态及签核。将复检和未通过的实际负荷留在相应边界，试验历时、技工工时和电力分别量测，实际耗材及废液按接收凭证追踪，不以法定或安全声明替代实际数据。 [Rockville 合同 3.14、4.4](https://www.rockvillemd.gov/DocumentCenter/View/38612/IFB-16-20-Elevator-Maintenance-and-Repair?bidId=) [EPA 废油证据](https://www.epa.gov/hw/managing-used-oil-answers-frequent-questions-businesses)

候选方法，中文对齐，科学审查待开展。日常运行、资产安全许可及法定批准分别依据实际证据。真实工单、接受、测试量、原生流及材料去向待匹配项目佐证。

## CPC 87159

映射关系为 `narrower`。 Original 87159, frozen CPC p.470 expressly includes wooden pallet repair and reconditioning. Independently checked SD Re Pallet's distinct actual bookable supplier shop route and type-specific quote for single-board work, Pallet Supply USA return of customer-tracked original stock versus pool exchanges and specific single-board pricing distinction, actual Millwood provider-managed fixed-site repair and return example and primary USDA/FPL inventory survey. Narrower is one paid fixed-site replacement of one damaged deck board on existing owner-identified reusable wood pallet and accepted actual return.

One native accepted job for individually tracked original pallet. Owner possession, paid component scope, same asset and first accepted return proven jointly. Capture matched replacement solid board and net steel fastener quantities, facility power and LPG with matching directly modeled or supplied direct releases, old board/steel and terminal reject fates as distinct, stock movement and measured shared quantities. Exclude remanufacture, equivalent pallets, separately contracted transport, phytosanitary and load certification, and useful-life or avoided output credit.

Public case shows an actual operator programme, not matched individual measured repairs. Each study needs separate actual fee, same unit, count, field measurements, upkeep and accepted receiver proof. The broader primary FPL survey supports exchange classification, and no numerical transfer or scientific approval is claimed.

## CPC 87210

映射关系为 `narrower`。 CPC 3.0 第 470 页 87210 明确包含专业鞋类修理，本范围限于按工单有偿更换客户原一双普通靴的两只外底并交回原鞋。核对制造新鞋、单只修补、整鞋重制、认证和出售的区别。两个制造商实际修理服务证实原鞋交付、选择和可核价目。 [UNSD CPC](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=470) [Danner 鞋底维修](https://www.danner.com/recrafting) [Red Wing 原始服务表](https://www.redwingshoes.com/on/demandware.static/-/Library-Sites-UnifiedRedWingSharedLibrary/default/RWRH_RepairForm_0924.pdf)

两只同一原配靴均满足当前判定且首次交回时计为一个服务。实际测量区分购入和更换油胶、鞋底和废料，原鞋交接不作共产品，按实际归属的工位电力、失败次数、返工与处置去向核算。根据材料、固定方式及鞋型分层，现场标准判断该鞋的交接。

现场配件和电能、实际可复用或废弃材料以及原生流的相容性待验证。鞋寿命和环境减免不作候选结论，科学及译审待开展。

## CPC 87220

映射关系为 `narrower`。 Original 87220. Frozen CPC p.470 confirms watch repair. Independent primary Tissot paid light battery replacement, Grand Seiko individually identified paid cell replacement distinct from a water test, and Citizen terms requiring authorized payment establish the commercial route. Narrower is a stopped analog quartz watch with diagnosed primary zinc-silver-oxide depletion and an actual authorized same-watch repair.

One positive count of unique accepted episode with joined diagnosis, compatible part, observed restored timekeeping over a stated method and same asset handback. Failed attempts or eligible terminal failures carry burden and zero extra count. Distinguishes conditional authorized compatible dry checks and actual gasket, evidence of metering, parts, residuals and recipients, and wide water-resistance or certification outside scope.

Market terms and component evidence establish a route rather than cohort data. Actual diagnosis, authorization and payment, accepted handback, site measurements and end recipient remain required. Authored candidate scientific and native identifier review pending.

## CPC 87230

映射关系为 `narrower`。 解释说明第 470 页的 87230 包含旧纺织服装的修补。使用工坊缝纫机恢复客户棉布衣物的一处开缝符合其限定子集；洗衣、清洁、熨烫和单纯改款不属于该服务。 [UNSD 解释说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)

对同一原工单的一次交回验收计一件服务。按工单记录原开口、补缝及累计针迹长度、返工失败负担、线耗、电耗和废物。10–100 mm 是本方法自定的作业分层，需保留实测分布。 [Patagonia 原始修补指南](https://documents.cdn.ifixit.com/pdf/ifixit/guide_19464_en.pdf) · [Coats 线耗指南](https://www.coats.com/en/info-hub/thread-consumption-guide/)

作业长度区间是模型适用条件。耐久性和避免新制品的结果另需证据；当前为候选方法、中文 aligned，科学审查待完成。

## CPC 87240

映射关系为 `narrower`。 Original 87240. Frozen CPC p.470 expressly covers furniture repair, while p.485 treats new furniture manufacture separately. Fizz's completed Dining Chair A and Fanett Chair case records independently confirm retightening of existing chairs, temporary custody duration and reference pricing. Fizz's prepayment terms and Chair Repair Shop's exact paid re-glue and dowel offer support an actual narrower commercial repair scope without supplying cleared receipts for those photographic cases.

One first qualified accepted same-chair handback on documented fee, compatible materials and continuing owner title. Include burdens from eligible closed failures and valid retries with zero added output while tracking open work separately. Wet adhesive supplied and dry residues use separate measurement states, new joint pieces actual net issue, utilities use documented attribution, and original wood custody and identified disposal remain distinct.

Public prices are indicative. Obtain fee settlement, actual site quantities and residue receiving evidence before using a specific cohort. No lifetime or avoided manufacture assumptions; authored candidate with scientific qualification pending.

## CPC 87290

映射关系为 `narrower`。 Preserves original 87290 identity. Frozen CPC p.471 expressly includes repair of bicycles; p.484 puts fee manufacture of new bicycles in 88827. Independently checked REI commercial terms for tube installation with paid flat repair and its Tampa menu separately charging Flat Fix, and Rugeley company workshop menu and third-party customer repair completion terms. Narrower is paid same-bike punctured tube replacement on a conventional bicycle, excluding loose wheel work, electrical work, routine maintenance and new manufacture.

Reference is one original positively accepted episode on the same owner bike, linked intake, confirmed tube puncture, compatible issued parts, recorded bench acceptance and same asset handback. Actual attempts and consumed parts accumulate with no extra service, unused returns separated, measured electricity or supplied air distinct from evidenced manual inflation. Residuary tube returns, net measured shop waste and verified first recipient have separate custody records.

Independent commercial evidence supports the route, not anonymized work orders, site quantities, or general quantitative ranges. Per-job proof and site measurements remain required, four measurement ranges missing; scientific review and flow identifier verification remain pending.

## CPC 87310

映射关系为 `narrower`。 Frozen UNSD CPC p.471 expressly includes installation of fabricated reservoirs and tanks at 87310, distinct from machinery and process control. Kinsley confirms a completed client job setting already-built stainless passive storage tanks in a bottling plant, and SFI directly distinguishes shop-built tank sale from hiring a mechanical contractor for installation. Actual Davis and AMS cases corroborate commissioned separate scope and acceptance work as bounded analogues; Bay County actual award 21-60 to Odyssey raw receipt cf1a3db366d24de4e68adbb1bbc2f8883f47ac61d04aac96351432d67405dff0 is a bundled comparison, not standalone fee evidence. The narrower edge is one passive already fabricated atmospheric stainless storage tank installed at a ready existing industrial bay, separated from active machinery, piping, supply, site construction and external freight.

Count one first signed installation acceptance for unique work-order, tank and bay with continuing customer title and identified service fee. Match independently measured compatible equipment energy, attachment hardware, reusable assets and waste, distinguish direct releases and upstream fuel, and separate stand-alone mobilization and external treatment with appropriate coverage. Deduplicate repeat attempts, retain their causal burden and disclose matching failed jobs and uncertainty. No lift or engineering procedures are needed.

Public cases do not supply one executed fee/title/acceptance and observed inventory packet. The Dow documentary analogue was inspected by the author, but its public URL returned HTTP 403 during controller fetch. Independent narrower decision uses the other primary actual or contractual sources. Native selections and site-specific amounts remain unresolved; scientific approval and release remain separate.

## CPC 87320

映射关系为 `narrower`。 第 471 页的 87320 纳入食品生产机械的安装和调试。选定的是现有食品包装线上的客户自有输送机安装及首次调试，不含建筑、固定布线及后续维护。 [UNSD 解释说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)

同一个原始事件和设备序列，经空载和带可重复使用载荷测试、签发交回后计一次服务。按设备到场、安装、调试、返工和废物交接核对附加材料、计量电量和工作负荷；不把设备购置负荷重复计为安装。 [Dorner 安装资料](https://www.dornerconveyors.com/wp-content/uploads/2022/05/851-967b.pdf)

用于申报的数据需要实际签收、现场计量和六个原始流身份；保持候选方法与中文 aligned，科学审查仍待完成。

## CPC 87331

映射关系为 `narrower`。 UNSD CPC 3.0 explanatory notes p.472 classifies installation of mainframe and similar hardware under 87331. One new paid first physical installation of a customer-owned enterprise frame in a prepared bay is narrower; independent cabling, space preparation, relocation and operating setup are excluded.

IBM Machine Installation Client Bulletin V3 pp.2–5 explicitly distinguishes physical activities, paid installation conditions and potential inclusion in the machine price. Separate charged installation is an actual commercial option, including deferred installation and requested outside-warranty hours. IBM physical planning and purchase terms substantiate the interfaces, allocation and title evidence; Maryland 11 June 2025 item 45-IT 5.4 E00P5600428 independently identifies an award for actual z16 purchase with installation, while its bundled public award price does not demonstrate the qualifying paid split. Eligible orders must prove continuous title, charge or auditable disaggregation and first protected serial-specific physical acceptance. Include unsuccessful closed activity, deduplicate the denominator, subdivide shared trips and energy and reconcile actual packaging fates. One unique first signed hardware readiness handoff counts as one service.

Native count property, unit group and item support verified; actual service identity, exchange identities and matched foreground amounts remain open. Primary corroborating public Maryland decision URL https://bpw.maryland.gov/MeetingDocs/2025-Jun-11-Agenda.pdf item 45-IT 5.4. Actual payment and physical acceptance require a protected study record. No site-default duration, mass, cutoff or hardware procedure.

## CPC 87332

映射关系为 `narrower`。 CPC 3.0 第 472 页明确包括个人计算机和外围设备安装。限定至有偿安装客户已有的一台桌面机和直连显示器、有线键盘、有线鼠标，区别主机、办公核算机械、新布设线路及软件和联网服务。Dell 同一商用服务的实物安装模块及独立劳务安装说明有可核实交付任务。 [UNSD CPC](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=472) [Dell ProDeploy 附件 C](https://i.dell.com/sites/csdocuments/Legal_Docs/en/us/dell-prodeploy-essentials-for-client-sd-en.pdf#page=20)

一套已由客户首次确认本地功能并交接的设备计一项。核对完整资产组、工位和实际验收记录、阶段用电和可归属行程、组成部件原权属及现场包装获准处置。返工、复访、失败及取消的负荷保留在适用工单批群，避免以服务到访数量代替验收。实际独立 Dell 劳务服务说明确认安装后的功能检验。 [Dell 现场劳务条款](https://i.dell.com/sites/content/shared-content/services/de/Documents/onsite-hardware-installation_de.pdf)

实际场址和验收、旅行、用能及包装材料须从个别工单取证。通用原生单位支持已核实，实际流身份、科学及译审待开展。

## CPC 87333

映射关系为 `narrower`。 Original 87333 ID, frozen CPC p.472 explicitly includes cash register and point-of-sale physical installation. Independent North West Business Machines first-party Esthwaite Water completed onsite register/printer/cash drawer visit independently corroborates technique and activity separation from off-site setup. Solmio separate onsite quote, EPoS premises-trade exclusion and Metropolitan quote terms corroborate commercial separability. They do not together prove a single already delivered/owned job; modeled gate requires exact separate paid obligations, title and signed acceptance.

One positively accepted installation per actual register set and prepared counter; documented owner custody and local physical readiness or nontransaction outcome only. Retain all eligible ordered attempts and closeout/return, no extra output for failure or repeats. Trace observed installed materials, distinct customer-owned equipment, net waste/real recipients, and disjoint travel modes, fuel/energy, direct or compatible inclusive travel burden, and meter attribution. Method excludes financial/payment transactions, configuration, live access, credentials, networks, software, construction and ordinary use.

Actual owner title, separate physical fee and signed same-asset readiness, site materials/energy, and onward fate require matching job-level documents. No general inputs/quantities or lifecycle design promotion. Candidate Chinese alignment kept distinct from scientific qualification.

## CPC 87340

映射关系为 `narrower`。 Original 87340 ID. Frozen CPC p.472 explicitly covers sound-recording apparatus installation. Independently verified Cloudland named recording console installation distinctly from repairs and studio construction, Noiz installation project costing and payment on completion evidence separating procure/order terms, VilleCom engineer Tarleton independently purchased assets and completed parts of actual job, and MTN endpoint within broader turnkey scope. Narrower one previously procured customer-owned sound-recording console in a prepared studio through actual local sound capture and playback; excludes deployment of transmitters, networks, live amplification, other AV equipment and software activities.

One signed first qualifying site installation per unique accepted identified console. Requires actual attached and local recorded test readiness, signed buyer handoff, prior property and separable fee. Include supported trip activity, fit/check electricity, incremental leads and fasteners, related rework and captured fates while keeping previous device manufacture, normal operations, separately bought support and other services outside. Transport activity requires matched compatible provider and attributable coverage. Captured outcome evidence only, no configuration or network instructions.

Manufacturer reports and order terms substantiate class boundaries and operations without disclosing a matched separately paid exact qualifying job, site quantities or signed acceptance. Author-side optional full validation stopped at missing Next.js dependency, controller integrated validation pending. Scientific review remains separate.

## CPC 87350

映射关系为 `narrower`。 Retained original 87350 ID and path. Frozen UN CPC p.472 expressly includes installation of cinematographic projectors. Independently checked Village of Bensenville exact procurement scan SHA-256 2b4e1d45f7fdc2ff0073fd99183e3e0ab9407dc48e68b516333997694e02e73d p.3 JGH line 14 two projectors and bundled server/sound interface, with separate freight/removal and specified works excluded. Signed SEC Christie Framework §11.01 confirms real separate charges paid previously on installed projectors. Other filed evidence verifies actual related contracts and documented acceptance practice. Narrower eligible route is the attributable paid physical-only fit-up of one staged third-party-owned projector and local optical check.

Distinct first accepted, serial-, booth- and order-matched physical installation, with actual travel, energy, hardware, lifting and packaging splits. Preserve failed attempts, disjoint direct meter/estimated loads and contractor route alternatives, and actual residual handoff. No assumption of device transfer, building changes, operating power, security, network or digital licensing work.

Contracts corroborate the paid physical product category and the broader may include other AV functions. Actual priced physical scope, joint burden allocation, optical handoff and site values are required. Published examples do not establish an eligible standalone job on their own. Candidate with scientific review pending and unavailable observed ranges.

## CPC 87360

映射关系为 `narrower`。 Original identity 87360. Frozen CPC p.473 expressly includes motor installation. Independently verified Deer Run public signed/account packet exact SHA 5db2dbcb84b6c99f507d021a50f2b1b78f4e61ae80fc638ad0d63efbc88d1a84, actual Power & Pumps invoice 7166995 included customer-supplied motor installation in broader irrigation work, and matched check register payment 001928. Dedicated ABB service and actual Gibbons same equipment handback support separate ordinary physical service and acceptance categories, with source limitations. Narrower to paid single already delivered owner motor on one prepared stationary pump, excluding repair, new pump/building and controls works.

One first recorded authorized handoff of same uniquely observed motor/pump after paid documented physical fit-up; attributable visits, handling, witnessed preparation state, actual test resources, material transfers, failures and closes. Causal sharing and utility evidence, no repeat completion count, no asset manufacturing or post-gate operation. Distinct on-site and travel combustion and electricity, verified provider cut and nonoverlap, material fates and no inferred transfer credits. No electrical or equipment configuration instructions.

Published paid invoice covered a bundle. Study still requires a distinct exact job charge, ongoing title, first accepted asset evidence, physical quantities and waste recipients. Scientific review and native identities remain pending.

## CPC 87390

映射关系为 `narrower`。 Original 87390, frozen CPC 3.0 pp.472–473 explicitly distinguishes household home-theatre and consumer equipment from professional recording. Independently verified Best Buy add-on SKU 1277646 and existing component hookup and completed installation records; Just Push Play p.4 prior published fee sheet retained exact SHA ba8619792c24e42606174704023accb7d86fd9331bd8a397da8f1e2c29fcf9f5 explicitly charges to mount soundbar with customer-supplied mount. TVRight own fee terms and existing TV physical testing independently corroborate. Narrower physical local playback of previously acquired owner unit in prepared premises, auditable separate charge and scope even with a joint visit.

One unique same unit first signed or recorded customer-authorized playback at the prepared site, with different main task costs separately identified. Project resource disjoint travel, disclosed physical attribution, local test electricity, documented consumables, retained unit and actual residue recipient. Rework and repeat visits included where applicable without extra acceptance. Excludes networking, new construction, other device services and operating lifetime.

Public SKU records and quotes substantiate order category and fee structure; specific executed order, same asset and isolated material, meter and destination evidence must come from the study. Candidate scientific review pending.

## CPC 89110

映射关系为 `narrower`。 UNSD 2025 CPC 3.0 notes pp. 485–486, Group 891 and subclass 89110 cover outsourced publishing on a fee basis when the customer retains rights to intangible inputs. A project-limited commissioned EPUB release is a supported narrower method. The UNSD 84311 entry concerns the online book itself; 89122 prepress and 89123 duplication are separate routes.

W3C EPUB 3.3 Recommendation §§2, 4, 5 and 7 supports the package assessment, and Apple Books public workflow/status provides evidence of authorized submission, territorial review, scheduled release and live availability as distinct stages. Use the first evidenced live edition and customer approval as gate, count unique job/edition only once, capture owned and outsourced operations, returns/rework and physical waste when present, and use actual matched workload and metered electricity without overlaps.

Scientific review pending. Provider-specific workload, data gaps, observed operations, electricity scope and native flow links require site or supplier evidence. GSF SCI 1.1.0 is computing-scope and measurement context, without supplier values.

## CPC 89121

映射关系为 `narrower`。 UNSD 解释说明 89121 涵盖图书印刷。来料书纸的单张纸黑色双面胶印属于该类。出版社服务、单独印前和印后服务及照片输出属于其他分类。 [UNSD 解释说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)

每个符合双方图样和质量规格的物理双面印张只计一次。从投料到未装订交付核对废张及退料，开机试印和返印的消耗进入归属分子。区分空白纸估算质量和实测混合废张，分别记录化学品、废液和有证据的排放物种。 [美国环保署胶印指南](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P10000MD.TXT)

Canonical original identity and accepted relation retained. Original mapped methodology limits continue. The dated linked decision now binds the corrected exact author bytes; scientific approval and any unresolved native/site evidence remain at their prior state.

## CPC 89122

映射关系为 `narrower`。 CPC 3.0 第 485–486 页的无形投入权属、电子数据处理及可供印刷复制的原件表述，支持客户保有版面权利并委托制作可印 PDF/X 与匹配纸质签样的较窄印前服务。出版、印大货及原版载体复制分别落在其他范围。 [UNSD CPC](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=486)

同一客户任务的可付印文件及对应印前色样共同验收，计一个服务。验收指定印刷特性及现场测控，追踪同版次的印前处理、返工、打样电耗、纸墨耗用与废物。色样的物理交接独立跟踪。 [ISO/TC 130 工艺指南](https://committee.iso.org/files/live/sites/tc130/files/Resources/Guidelines%20for%20using%20print%20production%20standards%20v2%20Jan%202024.pdf) [ISO 12647-7](https://committee.iso.org/standard/66426.html?browse=tc) [Fogra 签样程序](https://fogra.org/en/certification/prepress-technology/contract-proof-creation)

实际文件及签样的委托授权、双方验收、色条验证、耗材、电耗、废料和原生流身份需按项目核实。candidate/authored_methodology，中文 aligned，科学审查待开展。

## CPC 89123

映射关系为 `narrower`。 UNSD 2025 CPC 3.0 notes pp. 485–486 explicitly cover fee-based replication from a data master with retained usage rights. ISIC Rev.4 class 1820 confirms the activity split from publishing, original recording and printed matter. The documented fixed-site, authorized, non-executable data CD-R copy is narrower, with a single original PCR and CPC edge.

ECMA-394 §1 supports single-write media and data recording. ECMA-119 applies only to an independently specified file layout and the separate ECMA-130 physical conformity condition is explicit. Count the passing, accepted, handed-over copy once, join to rights and master record, reconcile blank stock and retained and discarded discs, and allocate matched measured site electricity including failed attempts without duplicate meters or reads.

Candidate, authored methodology and aligned translation; independent scientific and translation approval pending. Actual site observations, compatible native flow identities and transferable ranges are absent. External content and site records are outside the reviewer evidence.

## CPC 89200

映射关系为 `narrower`。 CPC 89200 的原 ID、受托 PP 成形但交付状态用途不可识别的中间坯件，及原有 narrower 关系复核一致。manifest 现经正式映射定位当前决定。历史审阅结论及旧字节保留于第 004 批。 [原决定](../batch-004.md#cpc-89200)

只修订 manifest 的分类说明。接受净重、客户来料、回料、能源和残余物流的方法字节与已验证的第 004 批一致。

Canonical original identity and accepted relation retained. Original mapped methodology limits continue. The dated linked decision now binds the corrected exact author bytes; scientific approval and any unresolved native/site evidence remain at their prior state.

## CPC 89310

映射关系为 `narrower`。 CPC 3.0 解释说明 PDF 第 487 页明确列举灰铸铁铸造服务。选取客户来料、无芯湿砂型和电感应熔炼、交接状态客观上未呈现特定用途成品特征的未机加工中间毛坯。其合同、路线和交付条件构成较窄范围。 [UNSD 解释说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=487)

以去除浇冒口和可分离砂后首次验收毛坯净重计量服务。客户铁料、铸件交付、砂循环与炉内回料以各自的实物凭证闭合。生产、空气和固体收集台账按同批次及库存跨期核对，记录共享负荷的物理驱动、服务废料去向及各自归属。 [欧盟 JRC 铸造行业 BREF](https://publications.jrc.ec.europa.eu/repository/handle/JRC140209) [欧盟 BAT 结论](https://eur-lex.europa.eu/eli/dec_impl/2024/2974/oj/eng)

Original candidate, accepted classification scope, scientific disposition and unresolved native/site evidence remain. The projected protocol split relies on existing documented record types and site-specific evidence rather than introducing generic values.

## CPC 89320

映射关系为 `narrower`。 CPC 3.0 解释说明 PDF 第 487 页涵盖轻金属和其他有色金属的铸造服务。范围限定为客户来料的民用工业中间铝坯、永久金属模重力铸造且首放未机加工。时点、产品识别及受托关系均有可核查条件。灰铁铸造、基础铝生产、独立回收和独立机加工各有分类。 [UNSD 解释说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=487)

唯一服务参考为首放净验收质量。物料状态以货主、热次和批次追踪；内部回用不重复计外部来料，客户承担上游铝料，场地归属实际共享能源、治理负荷、渣与废物去向。监测方法区分原始证据、实际资源与直接释放。 [欧盟 JRC 铸造 BREF](https://publications.jrc.ec.europa.eu/repository/handle/JRC140209) [欧盟 BAT 结论](https://eur-lex.europa.eu/eli/dec_impl/2024/2974/oj/eng)

Original candidate, accepted classification scope and site/native/scientific evidence limitations remain. This repair restores parse access to the bilingual method text and does not alter the route or criteria.

## CPC 89330

映射关系为 `narrower`。 CPC 3.0 第 488 页列入按图纸进行的非铁金属冲压。合同式冷冲压客户轧制铝板、交接时用途不可客观识别的未机加工中间坯件，构成 89330 的较窄范围。与铸造、独立机加工、表面处理、商品及再生原料形成区分。 [UNSD CPC](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=488)

用同一图纸及验收口径对应的唯一合格坯件计量一次服务，实际铝料的 kg 和废料、退回及余料单独核对。冲压电耗、实际模具分配、油料及不合格件、在制品和返工纳入相应批次。原始产业实测证据支持工具、电耗与材料损失边界。 [Cooper 等冲压研究](https://dspace.mit.edu/entities/publication/e1f972c9-cfdc-41f0-9ee3-259e0321360b)

Candidate, existing classification decision and open scientific and site/native evidence are unchanged. Restored parser access to previously reviewed measurement and evidence records.

## CPC 89410

映射关系为 `narrower`。 89410 要求按合同把收货时不能直接作为工业投入的金属废料转为可进一步加工的二次原料。本方法以电动干式破碎和磁选完成该转化，采用可核对的入料不合格条件和成品等级验收。单纯分拣、交易和自营回收分别排除。 [UNSD 89410 解释说明](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/89410)

同批完成服务按净收货质量计量，另核对客户钢料、干固体、返工、捕集尘和实测空气排放。接受品的去向及合法状态依实际接收和样品证据，残余物按处理责任连接一次。 [欧盟 JRC 废物处理文件](https://publications.jrc.ec.europa.eu/repository/handle/JRC113018)

Original candidate classification applies only to the scoped fixed ferrous scrap mechanical recovery service. Site grade, custody, metering, solids, yields, residual and emissions still require direct evidence. Scientific review remains pending.

## CPC 89420

映射关系为 `narrower`。 CPC 3.0 第 488–489 页将塑料分选后造粒、成为可再加工的二次原料列入 89420。所选由客户保有原料、用于非食品接触用途的合格再生 PET 造粒服务具备实际物质转化，范围较窄。转运集并、仅打包及批发贸易各有边界。 [UNSD CPC](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=488)

以首次合格技术放行净颗粒质量计量服务并单列客户物料归还。配对匹配的进出料和库存，以绝干 PET 量核对收率，同时追踪洗水、分出的瓶盖和滤渣、排放和污水去向。原始 PRIMUS 清单证实造粒终点，USLCI 片料清单对应另一关口，可支持洗料和流向背景。 [PRIMUS 造粒工厂清单](https://nexus.openlca.org/ws/files/38601) [USLCI PET 片料清单](https://lcacommons.gov/lca-collaboration/National_Renewable_Energy_Laboratory/USLCI_Database_Public/dataset/PROCESS/f7b7280d-f372-3a4b-86cf-caa588ca67ea?commitId=7d7143983462ce7c48bf8d64bccbe5cafda11c45)

实际接收成分和含水率、颗粒验收规格、已回收材料与废物的权属及接收方、现场能源、出水和直接排放需有匹配证据。candidate/authored_methodology，中文 aligned，科学审查待开展。

## CPC 94110

映射关系为 `narrower`。 第 513 页纳入污水处理与污水排除，定义的市政活性污泥处理及污泥交接只覆盖其中一条路线。 [UNSD《CPC 3.0 解释说明》](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)

1 m³ 完成全流程的进水等效体积，旁路从分母剔除，厂站负荷与旁路排放仍计入。核对污泥湿重、干固体、水质负荷及固定式柴油燃烧按物种排放。

25 条交换保留待核实，场址数据和适用排放因子须实测或核实。科学审查仍待完成，中文状态为 aligned。

## CPC 94120

映射关系为 `narrower`。 第 513 页涵盖化粪池、粪坑清掏和化学厕所服务。专用罐车的规定住宅化粪池清掏为 94120 的子范围。接收设施实际处理废水涉及单独分类与服务，不重复入清掏服务。 [UNSD 解释说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)

以获授权接收且已完成清掏的 1 m³ 原始化粪池废物量计服务。单列冲洗加水、部分接收和拒收改道，按同一调度期间保留归属往返和空驶负荷，区分服务量与实际交运物质量。 [美国环保署化粪池废物指南](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=30004NKA.TXT) · [Spotsylvania 接收记录](https://www.spotsylvania.va.us/2024/Septage-Haulers)

实际产生量、交接批准、计量及原始流身份需按现场证据确认。方法保留候选和中文 aligned，科学审查待完成。

## CPC 94211

映射关系为 `narrower`。 Original 94211 identity. Frozen CPC p.513 includes specialized sharps collection; independent public EA/Defra pinpoint table confirms the narrowed hazardous hospital stream in England and that the code alone does not identify it. Independently verified active NHS framework award 006332-2026 exact digest 3f008427a7aba03a7b3bdcd7197d70ed2121c3b9de6f8b3d3a74bc006b119e7c, an award for bundled components, plus independently retained hospital annual report p.137 §18.5 exact digest b246c163e4a0b8e52d8439a4c14017129783654854e5f1705f9215870da3a71f confirms actual separately identifiable contracted sharps service. Narrower only routine already sealed generator-declared eligible waste and retrospective collection service until documented first authorized acceptance.

One documented net accepted kg of actual closed eligible custody, positive unique denominator, exclude container tare once, preserve partial accepts, closed attempts, returns and unresolved fates. Contract buyer and supplier roles, waste transfer and one purchased service are distinct, as is downstream work. Fixed original material omission: directly modeled fossil diesel activities now require measured or compatible IPCC factor direct fossil CO2 to air once, normalized on same matched accepted mass; fossil share once, independent proven inclusive provider coverage allowed only for same disjoint pool, mandatory material other emission coverage and exceptions. Aggregate non-operational retrospective account only.

Published service and framework evidence support service type, not signed case-specific acceptance or a transferable emission factor or range. Seven missing-range warnings retained. Deidentified signed underlying transaction, boundary, custody, metering and evidence completeness must be verified for studies. Authored candidate scientific review and approval remain separate.

## CPC 94212

映射关系为 `narrower`。 UNSD frozen CPC p.513 establishes 94212 collection of industrial nonmedical hazardous waste. The UK EA oily waste table confirms 13 02 05* mineral nonchlorinated engine/gear/lubricating oil is hazardous but the class extends beyond the stated stationary manufacturing source. Independent primary ORLEN waste register PDF p.24 SHA-256 f0be35cc12945ca0dd0e6396628df5ca5b682a5ac662df8252529c6c95a59ac5 assigns that grade to fixed pump houses. Aughinish actual 2018 AER PDF p.34 SHA-256 12907795b3048ecb45dce5110798d40f2f6e5a4b4fb8cd885dba46c9e9325f80 documents same-grade regulated industrial waste and separate authorized collection and offsite recovery firms. The 2008 Safety-Kleen SEC return independently proves historic industrial oil collection fee revenue, also documenting oil purchase when the market switches, consistent with excluding commodity transactions. Narrower one classified stream, separately itemized service and actual first authorized receipt. Household, mobile, clinical and downstream storage or recovery are excluded.

Reference 1 kg is unique independently weighed net accepted oil at the first authorized gate, linked to original dispatch, itemized fee and receipt/custody separately. Declare observed classification and reconcile tare/stocks, closure and rejected or retried states; account for causal empty legs and distinct actual fuel/exhaust streams without assuming emissions or duplicating carrier datasets. Normalize as a ratio of cohort totals only with finite positive measured accepted mass and complete relevant disposition. The scope is retrospective environmental accounting.

Industrial trade and performance cases jointly establish scope and distinguish used oil purchase, but no public exact standalone job award simultaneously supplies itemized fee, matched custody and receiver ticket. The deployed method requires them. No transferable numeric ranges, native flow selection or scientific approval are inferred.

## CPC 94219

映射关系为 `narrower`。 Frozen UN CPC 3.0 p.513 explicitly covers specially designed non-industrial hazardous waste collection, separate from general residential 94231 or industrial 94212. Independently verified current City of London program, its official sheet expressly covering solvent-based paint, Bromley commissioning counterpart and Universal City section 4.10 formal booked at-residence household hazardous waste collection service. Historic Greenwich contract source independently blocked (403) but neither the modeled grade nor service commissioning depends on it alone. Narrower household-authored generator grade, route, paid or subsidized commissioning and first verified authorized receiver gate. No change to original 94219 identity.

Prevent booking/cancelled weight and repeated first custody. Qualifying positive receiver net kg with consistent tare and independent grade/portion weights; failed attempt effort, custody stocks, receipt reversals, returns, disjoint apportioned diesel, facility electricity and actual exhaust basis. Trace physical paint waste separately from the service, and document actual container disposition. Retrospective environmental accounting only.

Public contracts do not give matched actual grade-specific cohort data or quantitative ranges. Actual applicable classification, authorization and stock/consignment must be evidenced. Native service/exchange IDs explicitly unavailable; authored candidate scientific review pending.

## CPC 94221

映射关系为 `narrower`。 94221 涵盖源头预分或合流的住宅可回收物收集。选定范围为独立住宅桶的定期路边合流干可回收物收集，明确排除非住宅的 94229、住宅一般废物的 94231 及 94313 场站内合并、暂存和分选。 [UNSD 解释说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)

归一化至首接收点验收的实际净质量 1 kg，核对毛重、皮重、部分验收及被拒送达。收集批次的路线、补收和归属返程按实际运作关联，燃油量与按距离计算的适用排放分别计量。 [住宅单流回收实例](https://northstpaul.org/722/Recycling) · [康涅狄格州交接计量文件](https://portal.ct.gov/-/media/DEEP/waste_management_and_disposal/solid_waste/MIRA_RFP/Facility_Permit_Info/WatertownTSOandMPlan.pdf)

实际住宅清单、场站条件、车辆和流身份须在应用中核实。方法为候选，中文状态为 aligned，科学审查仍待完成。

## CPC 94229

映射关系为 `narrower`。 CPC 3.0 解释说明 PDF 第 514 页的 94229 明确列入非居民地点的纸板分类收集。所选零售废瓦楞纸箱柴油专线收集为较窄范围。接收方独立的准备、集并和贮存属于 94313 的范围，另由接收设施建模。 [UNSD 解释说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=514)

首个有资质接收方确认卸货和验收，以真实皮重及分批接收状态计量净验收 kg，合并作业仅在接收证据支持时下分到客户。分开归属停靠作业和行驶服务，闭合返程、再尝试、拒收去向和燃油计量。 [奥克尼商业回收服务条款及附件](https://www.orkney.gov.uk/uploads/documents/Waste-and-recycling/commercial-waste-terms-and-conditions.pdf) [环境署接收和跟踪措施](https://www.gov.uk/guidance/non-hazardous-and-inert-waste-appropriate-measures-for-permitted-facilities/3-waste-pre-acceptance-acceptance-and-tracking)

现场需补足来源归属、真实车次载荷及能耗、接收规格、燃烧因子适用性和原生流证据。candidate/authored_methodology，中文 aligned，科学审查待开展。

## CPC 94231

映射关系为 `narrower`。 按 CPC 3.0 解释说明第 514 页，住宅一般混合垃圾按计划路边收集，以专用柴油压缩车运输并经首个转运站验收，符合 94231 较窄范围。定向可回收物、非居民及特殊收运分属其他适用类别。 [UNSD CPC](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=514)

用首个授权转运设施实际称重、扣皮和已接收部分计量净 kg。车辆停靠及压缩、移动路段、回程与异常重试按匹配批次归属；接收后场内操作、后续运输和处理另有边界。有证据支持漏收纠正、首次收运交接和工况排放测量。 [Gwinnett 协议](https://www.gwinnettcounty.com/static/departments/solidwaste/serviceagreements/gwinnett-county-hauler-agreement-waste-management.pdf) [Lincolnshire 转运操作](https://www.lincolnshire.gov.uk/county-news/county-news-summer-autumn-2026/16) [EPA 重型车辆排放技术依据](https://www.epa.gov/system/files/documents/2026-09/420r26007.pdf)

适用性需要实际住宅轮次、设施验收、车辆用油、取力及移动工况和拒收去向。排放因子须为当地、同类车及可比工况。candidate/authored_methodology，中文 aligned，科学审查待开展。

## CPC 94239

映射关系为 `narrower`。 Frozen UNSD CPC p.514 includes general waste collection on a regular or flexible schedule from non-residential premises at 94239 and residential at 94231. Actual UK Contracts Finder direct Crawley call-off to SUEZ is independently verified from buyer release f7b191df5efc1cca2c0ca4382f9c0ae37dfbe59201a22aebfd2e48960abcf0a6. Doncaster published buyer FOI confirms separately contracted office/council-building ordinary general waste collection, historical Surrey offices and SUEZ retail operational case corroborate. Narrower scheduled ordinary retail and office mixed residual collection with traceable diesel-service gate, separate eligible resource attribution and enrolled premises. Recyclables, food, household, industrial residue and hazardous streams and downstream transfer/storage/treatment are excluded.

One kg of first authorized weighed net accepted eligible residual waste measures the collection service. Custody stays separate; gross/tare on equivalent basis, actual mixed-load and liner deductions without counting a part of the same physical mass twice, route-specific real resource accounting, full handling and empty attributable closure, incident/failed/rejected attempts, valid equivalent discharge factors and known receiver disposition. An unweighed eligible share or no positive cohort leaves result unavailable.

Crawley proves procurement, separately verified office and retail records corroborate performance. No inference about optional extension, first receivers, service schedules, distance, waste weights or metered amounts for future sites. Require matched study evidence and no scientific approval or publication claimed.

## CPC 94311

映射关系为 `narrower`。 Frozen CPC pp.514–515 puts hazardous temporary holding, consolidation and transfer stations at 94311 and separates handling services from dismantling and downstream treatment or disposal. Columbia County St Helens actual separate vehicle lead-acid gate fee and program for temporary holding verify market context. Environment Agency EPR/KB3902KR/V003 AR8 and accepted stream table prove licensed hazardous waste gate-to-dispatch with no treatment/repackaging and lead batteries 16 06 01*, independently fetched exact SHA-256 f6470a92f85f7e1082acd086b60bac0d5b20754439c05e5dfc2a87b5e6e3dbe1. A county paid item does not prove domestic hazardous status or a specifically priced completion stage. Narrower classification requires its own valid site hazard and paid stage evidence for intact closed conventional spent vehicle lead batteries and first transfer. Excludes commercial material buying, producer onsite storage, collection, treatment and final disposal.

Use 1 kg directly weighed net qualifying waste in the first authenticated irreversible custody handoff, with actual tare and independent separated mixed-load mass. Reconcile openings and closings, position of rejected and held material and any separately supported loss; carry unclosed burdens and account for matched attempted/reworked dispatch, positive actual completed net and separately attributed resource totals. Fixed facility scope ends at outbound transfer. Prior and downstream routes beyond this facility are separate. All records are retrospective environmental accounting.

Public fee, classification and facility cases establish corresponding facts, not a joint public batch contract packet. Actual eligibility and physical amounts require matched independently attributable site evidence, and the method gives no handling protocol or numeric default. Selected flow IDs and scientific status remain pending.

## CPC 94312

映射关系为 `narrower`。 CPC 3.0 UNSD pp.514–515 includes ship-breaking and material separation from end-of-life goods. It excludes dismantling to obtain particular items for sale. Matched paid land-based vessel dismantling and separation on already authorized surrendered fiberglass recreational vessels is a narrower covered case.

Independently verified actual SC bid scheduling separate lots (3.5 vessel separation etc.), exact award document Lot 3 Colle contract 4400034359, and state report p.5 with real 2024 outcomes. Service fee plus verified approved intake, unique vessel and accepted work-order closeout with first receiver receipt for each actual stream. Track measured net stream and input mass, separately attributable provider energy and carrier, matching stock, incidents and accepted cohort, failed/undelivered output and actual fate with no recycling credits or arbitrary hull-length allocation.

Bid and award retained with SHA-256 4f08cec1fb14e621055e1a67d816182a5ad41bcfc4a6e0b12dbeffe409c68389 and 67fc6ef913cd682d0f4406cd27d4c56bdc322c3be69780a3f286128c4371fa92. Completed SCDES pilot original SHA-256 59522098049f5f1f81efcbfe79d20813b0f62935aa0921948b924e4765560244. Actual contracted orders, custody and route evidence govern each cohort. Pilot exact lots include stand-alone motors and demonstrate actual hull landfill and metal recycling, not a per-boat quantity or forecast. No methods of disposal beyond environmental accounting evidence.

## CPC 94313

映射关系为 `narrower`。 CPC 3.0 解释说明 PDF 第 515 页明确包括非危险可回收物的集并、暂存及为后续处理进行的分拣和打包。所选第一固定设施、来源分拣干瓦楞纸包装的电动打包服务为较窄范围。94229 收集和 94313 场内设施在同一接收关口衔接，制浆或受托转化保持独立。 [UNSD 解释说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=515)

以追溯至实际关闭的进厂实收净 kg 计量场内服务。打包出厂保持废物状态，并将净纸流、绑线、分选拒收各自记录。按库存与收支时间窗核对水分、钢丝和实测电量，分别归属车辆卸载和现场作业。法规示例说明流程，CEPI 质量指导支撑分级与水分记录。 [环境署 SR2021 No 15](https://www.gov.uk/government/publications/sr2021-no-15-storage-and-mechanical-treatment-of-waste-paper-cardboard-and-plastic-for-recovery/sr2021-no-15-storage-and-mechanical-treatment-of-waste-paper-cardboard-and-plastic-for-recovery) [CEPI §6.4](https://www.cepi.org/wp-content/uploads/2022/02/PaperforRecyclingQuality-Control-GuidelinesWITHANNEX.pdf)

可用数值、设施许可、库存、绑线、残余物去向及原生数据集证据均需场地匹配。候选方法为 candidate/authored_methodology，中文 aligned，科学审查待开展。

## CPC 94319

映射关系为 `narrower`。 UNSD CPC 3.0 Explanatory Notes pp. 514–515 expressly place nonhazardous transfer-facility preparation, consolidation and temporary storage under 94319. Accepted narrower route is indoor noncompacting tipping-floor transfer of one ordinary nonhazardous mixed municipal residual stream at a paid fixed facility. Source-separated recycling under 94313, pickup under 94231 or 94239, separate onward transport and final treatment/disposal are outside the boundary. EPA Decision Maker’s Guide ch. 4 pp. 4-17–4-18 independently confirms platform noncompaction. Olathe City Council approval G20-1738 and exact 4 August 2020 contract §§6, 8, 17 and 26 independently verify real paid consolidation and outgoing transfer scale-ticket accounting; retained official 245-page packet SHA-256 8f1a8fcf9cfaf8ef0b70c6dab68b0341ff966e298dcb9b7e5ff594c4f36262d1. The approved city contract combines fees for multiple stages and does not independently establish that its own site used the eligible noncompacting route.

One kg of unique qualifying net wet released waste quantifies a completed service, with physical waste separately represented. First authorized weighed transfer to the hauler or signed intra-provider operations handoff completes the foreground. Independently reviewed paired gross/tare, applicable unit conversions and stock mass, wet basis, documented drainage, carried batches, rejects, split/returned load correction and exclusion of unrelated work. Directly attributed burdens and measured shared activity pools reconcile against the same released cohort. EPA transfer guidance and Minnesota rule 7035.2870 support separate actual fate and washwater accounting. No generic credit or substitute volume factor.

Candidate with aligned Chinese and pending science review. Facility-specific weighing, stock, fate and resource evidence remains necessary for any applied dataset, while missing native product and atomic exchange identities preclude formal exchange binding. The sources provide no transferable quantity ranges or qualifications for site operation, and the signed contract establishes distinct stages within a combined service only.

## CPC 94321

映射关系为 `narrower`。 Original 94321 maintained. Frozen CPC p.515 specifies treatment to reduce, eliminate or transform hazardous waste independently of final disposal. EPA December 2025 proposed docket records actual existing commercial stabilization, accepted sludge and distinct first conformity verification before final location disposition. Independently confirmed site-specific June 2026 final approval is limited and never used to authorize the candidate. Clean Harbors FY2025 10-K Note 3 directly differentiates paid commercial treatment and completion from final disposition. Narrower route actually attributable paid treatment on one already-classified inorganic filter cake grade with separate authorized disposal stage, no waste code or approval substitute.

Service per 1 positive kg of original net accepted feed partition supported by one first completed conformity release. Separate changed-moisture and output masses, weighed original feed, repeat and nonqualifying burden partitions, incoming/finished physical waste and separate residual fate. Shared pools conserve matched treatment-attributable vectors. Require privately evidenced additional materials/releases as atomic rows rather than implying an observed count is complete.

Site-specific regulatory applicability, independent paid and accepted cohort evidence, actual resources/residue/release data and all exchange UUIDs remain to be supplied or verified. EPA rule does not confer more general permissions. Candidate scientific review pending with six disclosed no-range warnings.

## CPC 94322

映射关系为 `narrower`。 Preserves original 94322 identity. Independently checked frozen CPC p.515 and exact UK OCDS 026051-2026 (retained SHA 6f4d3780faf7a75feb0d31a629a0b0421cf566cc101e3d2388503b4273d7ac43), active paid-scope procurement for separately commissioned asbestos waste acceptance and disposal. Separately verified signed Whitemoss V004 Table S2.1 construction grade 17 06 05* (retained SHA 479188db80e2ae672e1d9a79b8c17c3b1c6800bac12f0c0994d0ec11ca0bc306). No linkage between procurement and permit is claimed. Narrowly final evidenced permanent placement for one grade, excluding upstream treatment, transport and preparation.

Reference is one as-received net kg with matched accepted custody and first authenticated permanent placement. Distinct legal title, custody, carry-in/out, exposed tare provenance and grade/split/event identity ensure no rejected or repeated output. Verified resource attribution and separate observed closure/aftercare; unresolved releases distinct from measured absence, existing retained waste and outbound leachate. Accounting only of already characterized closed waste.

No claim of a disclosed matched site transaction, disposal authorization for a user study, observed measurements or transferable aftercare/release/range values. Use actual grade, site, permit, linked placement and observation proof. Candidate scientific review remains separate.

## CPC 94331

映射关系为 `narrower`。 CPC 3.0 第 515 页明确卫生填埋处置非危险废物。所选普通市政残余物按适用条件进入记载的卫生填埋单元，并以外运渗滤液和仅火炬处理作为路线限定，构成 94331 的较窄范围。非卫生填埋、危险废物、收集、转运及焚烧各有边界。 [UNSD CPC](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=515)

以受纳称重、实际入单元处置记录及最终接收凭证关联的净 kg 计量同一批。分开处置时点、监测区间和预测时长，对同批分配现场用能、渗滤液与后期养护，甲烷区分生成、捕集、逸散、覆盖层氧化和火炬破坏量并保留互斥路径。核对国家清单方法作为模型来源及现场监测适用条件。 [IPCC 2019 固废处置](https://www.ipcc-nggip.iges.or.jp/public/2019rf/pdf/5_Volume5/19R_V5_3_Ch03_SWDS.pdf) [环境署现场监测指南](https://www.gov.uk/guidance/landfill-operators-environmental-permits/monitor-and-report-your-performance)

需实际场地合法受纳依据、入填批次、成分、气水观测、时长与尾部不确定性，以及实地原生交换证据。candidate/authored_methodology，中文 aligned，科学审查待开展。

## CPC 94332

映射关系为 `narrower`。 Frozen UN CPC 3.0 PDF p.515 distinguishes 94332 from sanitary 94331. Independently verified effective UK EA BB3007CA (L05) and EA scoping letter actual named separate recycling permit HB3032RK. Exact Old Quarrington operator assessment PDF SHA-256 56495f075c80f3cb99a88b152bc4827a7ca49ce78def6340f81810dd85a00b19; hydrogeology §1.1.3 confirms historic deposits under effective original permit and included flood assessment §3.4.2 confirms completed existing areas unlined and uncapped with infiltration, as distinct from later proposed design. Hills actual clean-subsoil market and Upwood recovery show a tip label alone cannot establish disposal. Accept a narrower disposal-only service for a locally evidenced non-sanitary inert site, with actual lawful placement and separate paid charge; local landfill classification remains required.

1 kg matched eligible accepted as-received net mass at first verified permanent placement, including measured split and prior stock, but not refusal before custody. Independently verified mg/L times m3 times 0.001 gives kg, separate contact-water handoff/actual emissions/surveillance, disjoint phase-specific operation, closure and aftercare, site-bound threshold-free follow-up planning and shared burdens. No credit for recovery or repeated placement, no default gas generation or zero assumptions.

Sanitary classification depends on the applicable jurisdiction and actual cell. Inert designation, planning permission and gate fee cannot independently qualify a load. Site-specific paid and placed trace, actual releases and future duties remain dataset evidence. All 11 exchange UUIDs remain declared unresolved. Authored candidate with pending independent scientific approval.

## CPC 94333

映射关系为 `narrower`。 Frozen UNSD CPC 3.0 notes pp.515–516 cover nonhazardous solid waste incineration in an appropriately authorized facility. Narrower original 94333 is a fixed permitted grate line for municipal residuals, dry monitoring/control route and electricity-only export, separate from hazardous treatment, open burning, general collection and preparation, and standalone ash processing.

JRC118637 plant and monitoring sections support reception, partitioning, residue tracking and electrical scope. IPCC waste refinement Ch.5 and official ISO 13833:2013 support separate biogenic and fossil monitoring and applicable radiocarbon evidence. Preserve net as-received actually incinerated mass checked against stock and accepted feed. Match monitored windows, resolve origin attribution within method limits, record physically directional electricity, subdivide first then apply documented comparable paid-treatment and electricity revenues to jointly incurred burdens under GHG Protocol Product Standard Chapter 9. No substitution credit.

Still candidate with independent scientific approval pending. Actual facility permit scope, quantitation, native UUIDs, site quantities, matched values and local approvals must be obtained for site use. Technical sources establish accounting context and supply no operating settings or default intensity.

## CPC 94339

映射关系为 `narrower`。 UNSD CPC 3.0 p.516 includes biological reduction of agricultural waste and similar treatment services under 94339. Paid aerobic processing of source-separated ordinary nonhazardous garden plant residues in a permitted treatment facility is the supported analogous narrower route. Exclude separate collection and transfer, other organics and treatment types, and merchant compost without a measurable treatment service.

Sefton report §§1–2 and contract register DN389452 evidence awarded actual SED green waste composting with separately charged per tonne gate basis. Lancashire UK6 scopes acceptance and green-waste treatment with paid execution of contract 6 in the independently downloaded official payment record, supported by same supplier EA permit EPR/QB3036RB/V005 for plant matter 20 02 01 under the approved route. Require matched site, payment and waste records. Normalize original accepted input net kg reconciled through completed treatment and independently accepted disposition, separate wet/dry stock changes, direct species measurements and managed wastewater, and exclude open/untraceable stocks and rejected feed. Reconcile overlap and distinguish compost legal status, transfer and background from paid treatment, using causal allocation and explicit limits on any separate credit treatment.

Retained official Lancashire payment HTML SHA-256 3b0b73bae1d18019da0f0b54eeba0543e0d24a20c4cbc001e2d4c54128f26e1f and permit PDF f7a2e1701cbfe206bb2e55ef660d34d8013ae2912deac17f3465d93e4ee9f713. Sefton report also verified as the same official document with percent-encoded spaces after a plus-encoding transport rejection and separately confirmed register. Field study publisher and PubMed record independently verified the 2026 article. Native service identities and measured applicable values require later study evidence.

## CPC 94411

映射关系为 `narrower`。 UNSD CPC 3.0 p.516 expressly covers services implementing approved on-site air remediation plans for contaminated sites with applicable legal or regulatory requirements. Accept narrower separately commissioned O&M of stationary dry filtration that treats already contaminated outdoor ambient air under a documented approved facility- or incident-linked site plan. Source-exhaust control, precautionary containment alone, indoor/building work, standalone monitoring and general air-quality management are excluded. Independently inspected retained Indian Supreme Court order p.4 (iv)–(v), actual paid government pilot evidence (MoEFCC Annex I), Delhi planning report §2.11 named sites, and DPCC compliance filing §§5 and 7 pp.387–391 documenting operating agency and costs. These establish a real outdoor treatment service route, with no inference that either historical site meets every foreground condition.

One actual cubic metre of ambient air at documented compatible conditions is counted only from matched flow and paired target-particle measurements, positive net particle treatment beyond uncertainty, eligible device path, acceptance and lawful spent-media custody. Validated representative measured strata require evidence of equivalent conditions. Bypass and known repeat paths are excluded and missing records remain open. Ineligible or corrective work is attributed without counting output. Independently verified IIT Bombay final field report preamble and §§4.1–4.2 for actual contract, matched observations and device metering, with no copied assumptions. Area-scale outcomes remain separately assessed; unmet required site targets prevent acceptance. This is not an avoided emissions or health-benefit metric.

The National Green Tribunal submission reports unsatisfactory or ineffective ambient improvement. No publicly verified cohort establishes both the approved site-specific facility or incident nexus and all signed acceptance and measured volume conditions of this PCR. Existing pilot values are not generalized; later studies must meet all current-scope evidence conditions with actual records. Candidate and aligned Chinese; science approval pending.

## CPC 94412

映射关系为 `narrower`。 CPC 3.0 第 516 页将污染场址已批准的地表水修复方案现场实施列为 94412。限定一个淡水河段的漂浮石油机械回收至阶段验收及接收方移交。独立核实与 94420 单独围控监测、岸土或地下水整治及底泥处置的区别。 [UNSD CPC](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=516) [EPA 独立批准方案](https://www.epa.gov/enbridge-spill-michigan/final-approved-enbridge-work-plans-august-2010)

以过程实际采样并经合格终点及首次授权移交确认而归属于该阶段的净石油 1 kg 计量服务。独立检查混合液湿重、各相及石油分数、实测油水守恒、库存、接收单、防重复分母、失败阶段和释放地的处置。EPA 实际案例 §§5.10.1–5.10.3 结合化学分析与实测物流计算。 [EPA FOSC 报告](https://www.epa.gov/sites/default/files/2016-04/documents/enbridge-fosc-report-20160407-241pp.pdf) [NOAA 回收油水](https://response.restoration.noaa.gov/node/1312)

各场址需确认适用批准条件、实测阶段和批次、各相含量和不确定性、移交去向及相容的原生流。治理前后效果另需项目证据。候选方法，科学与译审待开展。

## CPC 94413

映射关系为 `narrower`。 UNSD frozen 2025 CPC 3.0 notes p.516 explicitly place implementation of an approved regulated site soil/groundwater remediation plan within 94413 and separate prevention and monitoring at 94420. The narrower route covers active above-water-table approved soil cell excavation through independent clearance and documented transfer validation, separate from design-only, groundwater and ordinary hauling or treatment.

US EPA 542-F-12-007 distinguishes site confirmation from off-site treatment. Independently verified §§4.2.1–4.2.2 of Basin Mining Area Five-Year Review via retained PDF SHA-256 a1c256cdea583407358f76e550859f8e361e0e78ffc9d45845a03cc6f329c8f2. Frenchtown approved plan §2.9 supports waste and validated completion records; EPA 542-F-19-002 supplies accounting context. Require distinct final eligible dispatch acceptance and actual authorized cleared cell, kg net as dispatched, measured moisture, correction and failed disposition control, matched attributed equipment and measured physical exits before receiver evidence and clear downstream accounting.

Candidate, aligned translation and scientific approval pending. No generic cleanup criteria, site release, environmental measurements, or native exchange identity assumed. Modeled use requires the actual authorized clearance and receiver records.

## CPC 94420

映射关系为 `narrower`。 CPC 3.0 第 516 页明确把监测整治有效性纳入 94420。限定受污染场址现有指定地下水井的独立受托监测，按有效方案和数据验收，区别主动地下水清理 94413、打井、独立化验、常规水质监测。EPA 实际项目记录确认职责和现场到报告的过程。 [UNSD CPC](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=516) [EPA 地下水治理完成指南](https://semspub.epa.gov/work/HQ/168974.pdf)

以一个唯一场址、井和预定时段的合格井事件计一个服务，实际结果许可适用条件由场址项目确定。核对样品、分层深度、复采、QA 与验收之间的唯一关系，保留失败并计入同批群用量。实际记录取样和化验可归属工作、运送、清洗残液和移交，避免以样品浓度代替现场排放或以报告送达代替验收。 [Occidental 场址计划](https://www.epa.gov/sites/default/files/2018-07/documents/2004_01_gw_monitoring_plan_for_occ.pdf) [Taylor 监测报告](https://semspub.epa.gov/work/10/665480.pdf)

实测覆盖、井范围、现有污染状态、获准场址方案和样品及残余物接受需实际证据。通过监测接受未赋予污染去除或地下水恢复审批结论。候选方法，原生身份和科学与译审待开展。

## CPC 94430

映射关系为 `narrower`。 UNSD p.517 explicitly assigns building remediation plan development plus implementation for asbestos or other building contaminants to 94430. Paid combined planning and implementation for an already documented floor material only in an unoccupied school room group with clearance, acceptance and actual waste custody is narrower. Does not duplicate standalone survey, demolition, replacement floor or waste handling/disposal services.

Independent Park Hill first-party record item 6.8 describes exactly completed distinct flooring/adhesive abatement and 6–0 approval of the actual separate invoice. Flint award and NYC audit corroborate separate programme work, not identical eligibility. Direct Massachusetts 454 CMR 28 situates independent third-party regulatory role and govinfo shipment form supports distinguishable custody evidence. Count 1 m2 from union of matched original affected floor polygons with signed independent clearance and owner acceptance and documented authorized waste handoff, distinct from actual weighed stock, reuse and handling, applying cohort coverage, rework, measured shared utilities and custody responsibility once.

Massachusetts direct source PDF retained SHA-256 1e50fa26bdc12058dbecf5963ea70994ce67a6747642eb31406a4f6fdc6a3289. Park Hill confirms paid-authorization service and completed work, not exact signed plan, room spans, clearance or quantitative inventory for a qualifying dataset. Requires foreground documents. Retrospective environmental accounting only, no operational exposure limits, remediation technique or newly invented range.

## CPC 94440

映射关系为 `narrower`。 UNSD CPC 3.0 p.517 explicitly assigns end-of-pipe treatment of pollutants other than CO2 from combustion or other processes to 94440. Wet SO2 scrubbing under existing verified O&M is a subset. Does not overlap the previously accepted contaminated ambient air treatment 94411 or CO2 capture 94450.

NTPC primary tender no. 9900288098 shows independently procured existing-unit O&M, and separate buyer HYC identifies commissioned Unit 2 and continuous stack monitoring. EPA Part 75 example supports measured SO2 balance with compatible reference conditions, not site law. Calculate signed gas-phase difference from matched independent time-integrated inlet/outlet rates, all paths incl. bypass, with positive uncertainty bound. Carry actual same-period utility, maintenance, outage and material/waste burdens, no duplicate final release or sulfur product credit and no generic efficiency.

Original tender and HYC independently retained as SHA-256 1d8934283335239dd94f0dd69c67a17115f47ee27a6e680e249700cc23f70af7 and b590b0bca9314286af4fd35b563f068ff34c704c647578af4e807353cfda47cb. The published sources establish procurement, commissioning and monitoring only. Executed contract, positive signed result, capacity evidence and accepted service-window measurements are required from each site. No installation or scientific approval, generalized regulatory thresholds or full-sulfur removal claim.

## CPC 94450

映射关系为 `narrower`。 CPC 3.0 第 517 页明确覆盖工业过程末端捕集及封存，区别 94440 非二氧化碳尾气治理。限定已有木片热电联产排放源、测量归属的捕集、船运和许可海上咸水层永久地质封存的整体合同。同一服务方承担完整交付责任。丹麦签约确立商业路线，后续北极光 Aurora 的实际另一来源证书仅证明终点证据形态。 [UNSD CPC](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=517) [丹麦能源署已授标合同](https://ens.dk/en/press/first-tender-ccus-subsidy-scheme-has-been-finalized-danish-energy-agency-awards-contract) [独立评价确认已签合同](https://ens.dk/media/440/download)

按同一经核证期间确认 1 kg 生物源 CO₂ 的正值验收封存量，校对完全匹配的捕集、交接、注入和接受四套账，汇流源归属、真实回转与排放分别记录，同一损失不得两扣。净封存服务和负排放或碳权益独立；保留实际计量、港船管网和接收方责任。原政府年报 PDF 路由对命令行返回访问限制，挪威机构同版年报及实际运营方证书已直接核对；EUR-Lex PDF 可由同日期官方文本查验。 [丹麦技术规范 R-19、R-20](https://ens.dk/media/4652/download) [Gassnova 年报](https://gassnova.no/app/uploads/2026/04/Arsrapport-Gassnova-SF-2025.pdf) [Northern Lights 实际证书](https://norlights.com/news/northern-lights-has-issued-first-co%E2%82%82-storage-certificates/) [欧盟 MRR 同日期汇编](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A02018R2066-20250527)

候选方法且科学审查待开展。Asnæs 实际运行、来源吨量、独立验收、长期运行或排放数据和可用原生身份需进行实项目查证。Brevik 数据不能转作 Asnæs 工况或数量。

## CPC 94490

映射关系为 `narrower`。 Original 94490 identity and frozen CPC p.517 specifically cover environmental emergency response. Independently retained signed procurement and invoice SW31502 in Irvine council packet (SHA256 5d143fbf8b65b5ceba419898492ab6cb9f4da4bc3654fcba3c5520bd8f51f31c), completed emergency contractor response on paved road with no stormwater entry, documented same-day reopening. Separate USCG determination corroborates paid contracted emergency response, but drainage involvement precludes using that case for the scoped route. Narrower relation is immediate separately commissioned paved-only road/transport-property ordinary diesel response.

One reference count per distinct authorized incident, with same site first confirmed stand-down and first authorized recovered-material custody or evidenced non-generation. Inspect separately prior spill vs response model, actual dispatch and in-phase repeats vs other emergency/rescue scopes, equivalent owned vs contracted resource representation, net recovered fraction mass, and compatible direct fossil CO2 basis only where using directly modeled fuel. Late receiving record can certify former custody, no assumed disposition or credit.

Irvine confirms delivered and invoiced scope, settlement and all signed custody or detailed physical inventory are unavailable; no quantified transferable data or payment inference. Each modeled incident still requires actual evidence. Ten missing range findings disclosed. Mapping acceptance and candidate scientific status remain distinct.

## CPC 94510

映射关系为 `narrower`。 CPC 3.0 解释说明第 517 页明确包括清雪。限定至单次雪情事件的一组已声明铺装公共道路行车道的机械推雪及约定路侧归置。道路产权和雪质留作现场条件，单独撒布、扫路、机场及屋面清雪和外运另计。 [UNSD CPC](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=517)

分母为事件、线路及方向相同且完成独立验收的车道净长度 1 km，从已核几何分段求并集排除重复。使用可溯源的计量及刀片状态，计入返工、空驶、待机、共同负荷及刀刃实测寿命分摊。官方道路机构及实车研究证实车道长度、有效扫雪机械记录和独立化学作业分类证据。 [Iowa DOT](https://iowadot.gov/modes-travel/roads-highways/maintenance/winter-operations/snow-removal-operations) [US DOT 研究报告](https://rosap.ntl.bts.gov/view/dot/55767)

现场事件、道路状况、验收与能耗证据须实测，定位轨迹本身不能证明作业或验收。耗材磨耗及排放与运行条件有关，无法从公开研究移用定量范围。候选方法，科学与译审待开展。

## CPC 94590

映射关系为 `narrower`。 CPC 3.0 第 518 页的 94590 包含海滩清洁。限定付费人工捡拾游憩海滩地表人源垃圾，直至作业验收和现场首次保管移交。区分疏通排水、机械海滩清理、街道保洁、独立垃圾运输处理和污染整治。Alcúdia 04/2017 明确人工海滩保洁，Girgaon 文件题头确认是 2020 年综合合同技术证据。 [UNSD CPC](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=518) [Alcúdia 招标](https://www.alcudia.net/export/sites/default/Emsa/ca/documentos/contractacio/03.-PCA-04-2017-Neteja-manual-de-platges.pdf) [Girgaon 招标](https://www.mcgm.gov.in/irj/go/km/docs/documents/Tenders/ETH/ETH_25062026_160720.pdf#page=100)

按每一事件对已作业且验收的实测地理范围去重，与合格边界相交并扣除禁入及未作业区域。采用首个可追溯接收或者签核无合格垃圾的闭合记录。详核天然漂积物排除，实际混合垃圾、仅有证据的分流、随载荷移交的袋体、暂存与净称量，及匹配的燃料、人员和重做。未观测数量不以零替代。 [Defra 海滩验收与废物范围](https://www.gov.uk/government/publications/code-of-practice-on-litter-and-refuse/code-of-practice-on-litter-and-refuse#beaches) [FWC 范围限制](https://myfwc.com/wildlifehabitats/wildlife/sea-turtle/beach-activities/beach-cleaning-guidelines/)

候选方法，科学审查待开展。采购和操作证明支持方法边界。场址的实际合格地图、签核、现场资源和实际转移仍需原始项目证据，不借类推填报原生交换或排放。

## CPC 94900

映射关系为 `narrower`。 CPC 3.0 第 518 页明确包括酸化沉降监测。限定受托运行一个已存在的湿沉降站，通过授权方验收单一站点和期间的数据集。区别天气观测、设备供应、安装、主动污染去除、独立化验和场地整治有效性监测 94420。USGS 已委托 Fredonia 运行现有雨水监测站，网络 NY10 有可下载站点记录。 [UNSD CPC](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=518) [实施方的实际合同](https://www.fredonia.edu/news/articles/wigdahl-perry-receives-usgs-grant-continue-rain-monitoring-station) [NADP NY10](https://nadp.slh.wisc.edu/sites/ntn-ny10/)

将授权验收的站点、期间、报告规格及委托组成唯一服务键，按同一已结批群计入失败和重做。核对实际区间、保管、实验室、质保和版本验收。明确有凭证的无雨、微量、样品不足、无效和漏测，观察值不等于服务负荷、排放或避免污染。直接归集与供应商覆盖去重，记录实际残余转交和归属。 [NADP 规则](https://nadp.slh.wisc.edu/wp-content/uploads/2021/10/ntnDataValidation.pdf) [USGS 独立质保报告](https://doi.org/10.3133/sir20245054)

保持候选方法和科学审查待开展。资料证明实际监测活动、网络质量及输出形态。场址和指定期间的库存、实际残余转移、可用原生交换、接收方验收与任何环境结论需独立项目证据。
