---
title: "CPC 92590 在官方统计调查中的使用核查"
docType: review
scope: repo
status: current
owner: tiangong-lca-pcr
language: zh-CN
lastReviewedAt: "2026-12-10"
lastReviewedCommit: "6cd2d8258918e7451e88564ead1802bef71613f0"
---

# CPC 92590 在官方统计调查中的使用核查

**裁定：保留待定。** 印度国家统计局已将 92590 列为企业调查可填的服务产品代码。此次核实的公开资料仍缺一个可以识别的教学服务及其 92590 赋码理由。原 PCR 的 ID、语义目录、四个文件以及未映射状态均维持原记录。[上轮服务边界核查](92590-boundary-recheck-20261210.json)

## 四个子类的边界

| CPC 3.0 | 联合国释义中可确认的范围 |
|---|---|
| [92520](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/92520) | ISCED 6，本科或同等层级，通常通向第一学位或同等资格。 |
| [92530](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/92530) | ISCED 7，硕士或同等层级，通常通向第二学位或同等资格。 |
| [92540](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/92540) | ISCED 8，博士或同等层级，主要通向高级研究资格。 |
| [92590](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/92590) | 其他高等教育，也明确涉及 ISCED 6、7、8，通向第一、第二学位或博士资格。释义没有给出将其中某项具体服务划入此处的判别例。 |

## 实际调查、公开数据与判例

| 一手资料 | 核对到的实务事实 | 对 92590 的证据边界 |
|---|---|---|
| 印度国家统计局 ASISSE 2026 调查员手册 | 第 18.5.1 节要求在区块 7B 填服务说明、五位 CPC 3.0 代码和收入。附录 II 印刷页 A-246（PDF 第 321 页）将 92590 和三个相邻代码并列。第 18.5.2.1 节演示了医院服务如何赋码。 | 证实该码已进入实际调查工具。附录中 92590 仅有类别名称和结构变更标识；医院示例不涉及教育。7B 第 10 项汇总其他服务收入，也不能据此赋予高等教育残余代码。[填报说明](https://www.mospi.gov.in/uploads/documents/temp/ASISSE-2026/ASISSE%20Instruction%20Manual%20%28Soft%20Copy%29.pdf#page=57) · [四码同页](https://www.mospi.gov.in/uploads/documents/temp/ASISSE-2026/ASISSE%20Instruction%20Manual%20%28Soft%20Copy%29.pdf#page=321) |
| 印度 MoSPI 公共微观数据目录 | 查询 ASISSE 返回 0 条；用已发布的 ASUSE 作对照，返回 4 条。另逐页核对目录当时的 187 个研究标题，未找到该轮 ASISSE 的公开研究条目。 | 可确认的是检索时的公开目录覆盖。企业可能已有内部填报，目录结果无法判定个别企业填了哪个代码。[ASISSE 检索](https://microdata.gov.in/NADA/index.php/api/catalog/search?sk=ASISSE) · [ASUSE 对照](https://microdata.gov.in/NADA/index.php/api/catalog/search?sk=ASUSE) |
| 联合国统计司分类判例登记 | 逐一查询四个五位码以及 tertiary 均返回 0 条。education 返回 16 条，逐条核对未见所需的 CPC 3.0 裁定。同次查询 banana leaves 返回真实的 CPC 2.1/3.0 解释（登记号 4457）。 | 未在此公开登记中检出可用于区分四码的教育判例。[UNSD 分类登记](https://unstats.un.org/unsd/econstats/classifications/registry) |
| 联合国拉美和加勒比经济委员会区域调查 | 2025 年调查汇报第 4 页的版本使用表列出 1 个 CPC 3.0 答复。 | 该表按版本计数，未列回答方的具体教学服务、产品记录或 92590 代码值。[ECLAC 版本使用表](https://unstats.un.org/unsd/classifications/Meetings/UNCEISC2025/Day3_Session12a_ECLAC_Regional_Survey_on_International_Statistical_Classifications.pdf#page=4) |
| 哥伦比亚国家统计局 2024 年年度服务调查 | 公报表 1 实际统计了私立高等教育子部门的 162 家企业。公报注明该活动范围为哥伦比亚 CIIU 第 854 组。调查元数据另行说明使用 CPC 2.0。 | 有官方实测数据，但它的统计单位、行业分组和产品分类版本均无法证明一项具体服务已按 CPC 3.0 归入 92590。[调查结果，表 1](https://www.dane.gov.co/files/operaciones/EAS/bol-EAS-2024.pdf#page=5) · [调查元数据](https://microdatos.dane.gov.co/index.php/catalog/892/study-description) |

## 恢复条件

如果取得一则可核实的官方已编码实例、填报裁定或有说明的细分对照，足以辨认同一项教学服务、适用的 CPC 版本，以及将它同相应学位层级子类区分开的特征，就可以重新评估。院校名称、跨层次招生或单独收费都无法替代这种判别依据。达到这一条件后，再以该项实际服务的交付记录和可计量单位复核原 PCR 的升级范围。
