---
title: CPC 3.0 services mapping review batch-021
docType: report
scope: repo
status: current
authoritative: false
owner: tiangong-lca-pcr
language: zh-CN
---

# CPC 3.0 服务映射审阅 batch-021

本批确认下列限定服务范围与各自分类代码的对应关系。方法和翻译状态以 manifest 为准。

[逐项审阅、作者提交和文件 SHA-256](batch-021.json) · [冻结清单](frozen-targets.json)

## CPC 88184

映射关系为 `narrower`。 CPC 3.0 第 473、475 页支持在客户保有来料和饮料产权时将有偿混配、碳酸化并在外购成品 PET 瓶灌封归入 88184。第 450 页 85400 明确将客户料混配成软饮料列入制造与包装的区别。所选单线、非酒精碳酸饮料和成品瓶交付为较窄范围。 [UNSD 解释说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=450)

按交付状态实测净液体体积，支持同温度与碳酸化状态下由净液质量与实测密度推导。客户饮料及包装作单独实物交接。查验混配、碳酸气、进料与罐装批次、CIP 分流、失败批次、清洁和残余液，以及各实测计量池的归属。 [JRC 食饮制造 EMAS](https://publications.jrc.ec.europa.eu/repository/handle/JRC113418) [食饮乳 BREF](https://publications.jrc.ec.europa.eu/repository/handle/JRC118627) [NIST HB133 第 3 章](https://www.nist.gov/system/files/documents/2025/12/23/2026_NIST_HB133_Chapter3-20251216.pdf)

实际配料、水电、碳酸气和清洗运行量需要批次匹配的工厂数据，净液换算须证实碳酸化状态。候选方法为 candidate/authored_methodology，原生绑定和科学审查待开展。

## CPC 88213

映射关系为 `narrower`。 第 473 和 476 页以客户所有实物投入及产出界定委外制造服务。水相酶法去除客户所有机织棉坯布的淀粉浆料属于 88213 的一道限定整理工序，区别于 88212 织造及后续洗染。 [UNSD 解释说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)

以每 1 kg 验收返还的脱浆布无水质量当量计服务，湿布和干燥调湿交接分别建模。核对水分口径、淀粉验收、补充水和热、含浆废水、拒收返工及已确认处理去向。同一次已归属的热量和水量只计一次。 [JRC 纺织业技术参考](https://doi.org/10.2760/355887)

实际浆料残留、处理路线、水热用量和 17 条流身份仍须现场确认。候选状态和中文 aligned 保留，科学审查待完成。

## CPC 88214

映射关系为 `narrower`。 第 473 和 476 页将 88214 归入来料针织和钩编织物制造服务。客户棉纱与合格针织坯布保持同一所有权，工厂按合同完成圆机单面纬编，区别于织造、后整理及针织成衣制造。 [UNSD 解释说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)

服务量为干态坯布出厂检验合格的实测净重 1 kg。原纱、合格布、退纱及拒收处置以批次核对，针织油、针具及电量按实际记录归属，试机返工和共用负荷分别处理。 [JRC 纺织业技术参考](https://doi.org/10.2760/355887)

原生流身份、织物规格和站点消耗须由实际数据验证。保留候选和中文 aligned，科学审查待完成。

## CPC 88314

映射关系为 `narrower`。 按 CPC 3.0 第 473、477 页的来料权属、收费和木制容器制造要求，客户备好的实木针叶板条受托钉装成未处理、未涂层木托盘并交还，符合 88314 的较窄范围。ISIC 1623 明确包括托盘制造，商品叶类 31702 另作判断。 [UNSD CPC](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=477) [ISIC 1623](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/1623)

按唯一首次合格交接记一个组装服务，客户托盘实物另按净 kg 记录。核对配件收发与余料、钢钉耗用、工序返工、计量窗口和组件水分；压缩空气的现场用电只进总表一次。FPL 原始清单分别提供材料及装配证据。 [USDA FPL-RP-707](https://research.fs.usda.gov/treesearch/61866)

实际处理状态、尺寸和性能等级、供应商、用电、废件去向及匹配现场量须按订单取证。所引用运输量与使用寿命不进入本规则。candidate/authored_methodology，中文 aligned，科学审查待开展。

## CPC 88423

映射关系为 `narrower`。 联合国 CPC 3.0 第 473 页以客户来料权属和有偿生产界定第 88 类，第 478 页 88423 适用总说明。客户保有原生聚丙烯和约定添加剂及放行粒料的所有权。初级粒料复配与塑件生产 88520 及第三方塑料部件成型 89200 区分，属于 88423 的限定范围。 [UNSD CPC](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) [UNSD ISIC 2013](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2013)

按指定场址单一牌号首次合格放行的净粒料 1 kg 计量服务，粒料交还独立记账。已核对按批次实测计量与配方质量放行、期初期末库存及返工防重、失败批次归属、共用用能用水、残余物实际去向和逸散须有独立观测。公开工艺实例支持客户供料和商业粒料质量放行。 [Green Plast](https://www.greenplastsrl.com/en/produzione/compoundazione-di-polietilene-o-polipropilene) [CCC Plastics](https://www.ccc-group.com/plastics/services/toll-compounding-and-custom-blending/) [LyondellBasell](https://www.lyondellbasell.com/en/locations/north-america/united-states/jackson-site/)

候选候补数据须从实际合同、批次、放行、计量及残余物去向获得。公开工厂描述仅支持技术范围和证据种类，无法供给可移用定量范围或核定漏料量。科学与译审仍待完成。

## CPC 94120

映射关系为 `narrower`。 第 513 页涵盖化粪池、粪坑清掏和化学厕所服务。专用罐车的规定住宅化粪池清掏为 94120 的子范围。接收设施实际处理废水涉及单独分类与服务，不重复入清掏服务。 [UNSD 解释说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)

以获授权接收且已完成清掏的 1 m³ 原始化粪池废物量计服务。单列冲洗加水、部分接收和拒收改道，按同一调度期间保留归属往返和空驶负荷，区分服务量与实际交运物质量。 [美国环保署化粪池废物指南](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=30004NKA.TXT) · [Spotsylvania 接收记录](https://www.spotsylvania.va.us/2024/Septage-Haulers)

实际产生量、交接批准、计量及原始流身份需按现场证据确认。方法保留候选和中文 aligned，科学审查待完成。

## CPC 94221

映射关系为 `narrower`。 94221 涵盖源头预分或合流的住宅可回收物收集。选定范围为独立住宅桶的定期路边合流干可回收物收集，明确排除非住宅的 94229、住宅一般废物的 94231 及 94313 场站内合并、暂存和分选。 [UNSD 解释说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)

归一化至首接收点验收的实际净质量 1 kg，核对毛重、皮重、部分验收及被拒送达。收集批次的路线、补收和归属返程按实际运作关联，燃油量与按距离计算的适用排放分别计量。 [住宅单流回收实例](https://northstpaul.org/722/Recycling) · [康涅狄格州交接计量文件](https://portal.ct.gov/-/media/DEEP/waste_management_and_disposal/solid_waste/MIRA_RFP/Facility_Permit_Info/WatertownTSOandMPlan.pdf)

实际住宅清单、场站条件、车辆和流身份须在应用中核实。方法为候选，中文状态为 aligned，科学审查仍待完成。
