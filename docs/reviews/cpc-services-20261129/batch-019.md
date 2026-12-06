---
title: CPC 3.0 services mapping review batch-019
docType: report
scope: repo
status: current
authoritative: false
owner: tiangong-lca-pcr
language: zh-CN
---

# CPC 3.0 服务映射审阅 batch-019

本批确认下列限定服务范围与各自分类代码的对应关系。方法和翻译状态以 manifest 为准。

[逐项审阅、作者提交和文件 SHA-256](batch-019.json) · [冻结清单](frozen-targets.json)

## CPC 87141

映射关系为 `narrower`。 第 467 页的 87141 包括汽车预防性和例行维护。指定汽油乘用车的车间机油、旋装式滤清器和放油塞垫圈更换属于其维护子范围。 [UNSD《CPC 3.0 解释说明》](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)

每个通过最终油位、渗漏和适用提示检查的原始工单事件计一件。返工或作废票据保留归属负担，且只计最终验收。游离废油与滤清器残油分别归集并核对库存和去向。核对了本田 2.0 L 车型资料的 4.2 L 示例只作质控。 [Honda 使用手册](https://techinfo.honda.com/rjanisis/pubs/OM/AH/AT202222OM/enu/AT202222OM.PDF) · [美国环保署废油说明](https://www.epa.gov/hw/managing-used-oil-answers-frequent-questions-businesses)

适用尾气因子及 18 个交换身份须通过现场和原始流记录核实。中文状态为 aligned，科学审查仍待完成。

## CPC 87320

映射关系为 `narrower`。 第 471 页的 87320 纳入食品生产机械的安装和调试。选定的是现有食品包装线上的客户自有输送机安装及首次调试，不含建筑、固定布线及后续维护。 [UNSD 解释说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)

同一个原始事件和设备序列，经空载和带可重复使用载荷测试、签发交回后计一次服务。按设备到场、安装、调试、返工和废物交接核对附加材料、计量电量和工作负荷；不把设备购置负荷重复计为安装。 [Dorner 安装资料](https://www.dornerconveyors.com/wp-content/uploads/2022/05/851-967b.pdf)

用于申报的数据需要实际签收、现场计量和六个原始流身份；保持候选方法与中文 aligned，科学审查仍待完成。

## CPC 88140

映射关系为 `narrower`。 UNSD frozen notes p.462 and pp.473–474 establish the separate market preparation class 86111 and Division 88 service fee, customer ownership and subclass 88140. Mechanical pressing and coarse filtration of prepared customer-owned rapeseed to bulk unrefined oil is an evidenced narrower subset.

JRC118627 §11.2.1 and §11.2.2 and the official producer Iveagh oil specification §§3.4–3.5 support distinct screw pressing/cake separation, pressing without solvent, and primary filtration and holding. Use actual net accepted oil at measured gate condition, feed and moisture, custody and stocks, recorded useful cake status and fates, and attributable load and cleaning. Subdivide and require actual co-function evidence and causal shared allocation; keep one service link and no presumed credit.

Candidate, aligned translation and scientific approval pending. Site quantities, verified exchange UUIDs and transferable ranges remain unavailable. The classification and process examples establish boundary, not production intensity or mandatory regional conditions.

## CPC 88150

映射关系为 `narrower`。 第 473–474 页将他人所有实物投入和产出的转换纳入 88 类；客户全程拥有牛奶，生产方按合同连续巴氏杀菌，覆盖 88150 的一个子集。 [UNSD《CPC 3.0 解释说明》](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)

每 1 kg 放行的散装冷却全脂奶计服务量。客户原料和返料保留实物流，放行、未合格乳、初次冲洗与清洗废水分别归集。 [欧盟 JRC 乳品技术参考](https://publications.jrc.ec.europa.eu/repository/handle/JRC118627)

候选方法与中文 aligned。实际放行方案、场址流身份和交易证据须在应用时确认，科学审查待完成。

## CPC 94413

映射关系为 `narrower`。 UNSD frozen 2025 CPC 3.0 notes p.516 explicitly place implementation of an approved regulated site soil/groundwater remediation plan within 94413 and separate prevention and monitoring at 94420. The narrower route covers active above-water-table approved soil cell excavation through independent clearance and documented transfer validation, separate from design-only, groundwater and ordinary hauling or treatment.

US EPA 542-F-12-007 distinguishes site confirmation from off-site treatment. Independently verified §§4.2.1–4.2.2 of Basin Mining Area Five-Year Review via retained PDF SHA-256 a1c256cdea583407358f76e550859f8e361e0e78ffc9d45845a03cc6f329c8f2. Frenchtown approved plan §2.9 supports waste and validated completion records; EPA 542-F-19-002 supplies accounting context. Require distinct final eligible dispatch acceptance and actual authorized cleared cell, kg net as dispatched, measured moisture, correction and failed disposition control, matched attributed equipment and measured physical exits before receiver evidence and clear downstream accounting.

Candidate, aligned translation and scientific approval pending. No generic cleanup criteria, site release, environmental measurements, or native exchange identity assumed. Modeled use requires the actual authorized clearance and receiver records.
