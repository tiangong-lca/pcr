---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.residential-care-services-for-the-elderly
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 老年人住宿照护服务

## 1. 范围与适用性

本PCR覆盖所有提供方、机构形式和品牌的老年人机构全天候住宿照护服务。按实际老人资格或年龄界定、居住安排、身心及日常生活支持需求、实际服务范围和质量强度分层；不虚构全球老人年龄门槛，不用一种障别、品牌床或单一照护措施代表全类别。短期或喘息住宿若实际交付相同全天候机构照护功能，可按真实范围单独分层，不以住期长短直接排除（`un-cpc-2025`）。

单纯老人住房但无照护、无住宿访问或日间支持不构成本类。医院内医生指导的住宿医疗属9311，非医院的住宿与医疗结合服务按93210界定；其他社会住宿933、年轻及成年残疾人住宿照护93222/93223和无住宿老年服务93491亦有独立功能。混合机构依据实际功能和负责阶段细分，不凭机构名字或偶然一次医生接触改变全院分类；养老支持与独立诊疗、转诊照护须明确交接及实际供应范围。

WHO长期照护框架比本CPC类更广，涵盖居家、医院及医疗支持，仅作个体需求、营养卫生、人员及辅助设施情境；其广义机构或词汇表对喘息照护的定义不收窄本PCR的UN功能范围。不采用其统计年龄、人员比率或临床建议作为本类默认数值，本PCR不授予临床或机构运营资格。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.residential-care-services-for-the-elderly |
| classification_refs | CPC3.0五级：9 社区、社会及个人服务 → 93 人类健康及社会照护服务 → 932 老年人及残疾人住宿照护服务 → 9322 老年人及残疾人住宿照护服务 → 93221 老年人住宿照护服务。完整语义范围；映射接受另行治理。 |
| covered_products | 跨机构品牌的老年人全天候住宿照护；实际居住、个人照护与责任内支持功能。 |
| excluded_products | 无照护住房、无住宿日间或访问支持、独立医院或93210住宿医疗、933其他社会住宿及不同目标功能。 |
| representative_product | 同交付状态、需求、质量和范围的一位居民24小时等效实际住宿照护时间。 |
| production_route | 资格与需求评估 → 实际入住/交接 → 全天候居住及个人照护与实际支持 → 状态变化、临时离院或出院/转出交接 → 归属清洁、布草、备用及废物处理。 |
| market_state | 已交付的限定居民时间服务，不是床位资产、许可容量、收费天数或治疗成效。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为一位符合实际老人资格的居民提供声明质量、个人照护和住宿范围的全天候机构照护。 |
| How much | 1 Item(s) = 24 h等效居民照护时间；Q = 同层实际合格居民秒数之和 / 86400秒每居民日，可含实测部分日的等效分数。Q有限正；不是入住次数、床数、工作人员小时或照护任务数。 |
| How well | 声明真实老人资格依据、需求和日常生活支持、实际照护强度及人员能力、隐私安全和服务质量、居住与膳食卫生辅助范围。相同时间不保证不同需求或质量等效。 |
| How long or cycle | 固定24小时当量，以真实起止状态区间累计；不把日历或计费规则当实测。每个数据集明确交付状态及计入Q规则，实际在住、临时离院但持续承担实际照护责任、仅留床和空置分别记录并分层。 |
| reference_flow_link | resident_output |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 老年人住宿照护居民日服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 匿名居民与机构区域标识; 老人资格或年龄依据; 需求质量和实际服务范围; 入出住及状态起止; 临时离院地点与照护责任; 留床/空置; Q及秒数、非重叠计入规则; 实际人员任务与夜间备用; 全部居民、人员、访客及其他服务受益对象; 膳食、布草、清洁、辅助器具、运输和医疗交接责任; 地点期间; 原生供应商R及所含阶段; 数量状态; 库存资产全历史及借入剩余份额。 |

默认在住层仅以实际在住且机构承担相应全天候照护的时间计Q；临时离院不能自动计完整在住日。若确有持续承担照护责任的离院状态，须声明具体实际服务并另立同功能范围层，不能据留床推定交付个人照护。医院接管或纯留床、空置不充作本功能的居民时间；其保留资源按实际容量和责任归属，不删去。必需限定信息须进入数据包元数据或过程/参考流备注。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_resident | resident_output | 物品数量 | Item(s) | 参考项对应固定24h居民时间服务；只将真实同功能状态秒数换成Q一次，部分日不按计费规则进位。 |
| m_stock | incontinence_pad; soap; rice; chicken; propane; natural_gas; laundry_detergent; disinfectant | 质量 | kg | 外供未用期初收货期末及互斥退回外转推出耗用；体积相态密度和件数净质量须有据。 |
| m_linen | bedsheet; laundry; retired_sheet | 数量及质量 | Item(s); kg | 制造当量、实体件数、调湿干织物服务kg、当期实体报废kg及按全寿命份额归属的服务处置kg分别计量；当期实体报废不是直接按当期Q的生命周期处置量，湿干质量不默认相等。 |
| m_energy | electricity | 净热值, 低位热值 | MJ | 实测匹配交流kWh ×3.6；燃料质量热值及不同供电点分别桥接，不默认效率。 |
| m_native | building; care_bed; wheelchair; transport; meal | 原生服务及资产数量 | m2 year; Item(s); native unit | 供应商R单位及功能、质量、时间容量、所含阶段均须匹配，R和寿命分母有限正；相同项维度不是功能等价。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际居民资格需求、交接和状态、期初库存、在用设施资产及既往分配剩余份额。 |
| starting_condition_role | 实际全天候住宿照护入口，不是居民或其疾病的制造，也不等于床位购买。 |
| product_classification_scope | 完整老年人机构全天候照护；与住宿医疗、其他目标社会住宿和无住宿功能分开。 |
| recursive_input_rule | 完整外购照护、膳食、洗衣、运输或资产服务与相同内部阶段互斥；以实际原生R及已含范围缩放。 |
| upstream_dataset_requirement | 实际照护耗材、食材或完整膳食、布草和洗衣、清洁、水及能源、辅助器具设备和建筑全寿命、信息交通及废物处理；借入租赁资产保留来源和剩余寿命。 |
| disclosure | 实际居民时间状态、范围质量与所有受益者、全天候保留容量空置、医疗转介、外包模块、库存耗用及全寿命历史缺项。 |

纳入实际提供的个人照护、居住、用餐帮助、食物制作或供餐、清洁、床单洗涤、更换及辅助器具使用，以及归属的夜间值守、报警、建筑设备和交通支持。未在住、临时离院、留床、低入住或空置不自动使照明采暖清洁备用为零。记录转入转出和医院临床接管时点，只纳入真实负责阶段；不把转介后的诊疗当已经由本机构交付，也不因偶然健康支持将全机构变成医院。

全外包模块与自营内部阶段互斥。供餐含制作配送时不重复其食材燃料；外购洗衣含能源洗涤剂时不重复其内部资源；布草租赁模块若含制造和寿命终结，不重复本地完整床单制造。自营厨房、洗衣或运输则须展开其全部实际具体食材、燃料电力、水、制剂、设备、维护和排放。药物管理、独立医疗、营养或康复服务仅按真实责任和规定交接处理，不设通用药物或饮食剂量；不能将本PCR视为临床权限。

下列是最小有用条件性原子示例，不是标准护理配方。每项实际未列食材、包装、卫生品、药品、气体、燃料或热蒸汽、电力供给、床垫器具设备、信息通信、车辆或外包服务、废物及每种基本排放，须逐项具体增补才可声称完整。所有老人群、其他居民、日间使用者、工作人员、访客及其他服务共用资源须有全受益者账；实际缺席与未知不混，未知非零（`ghg-product-2011`; `who-ltc-2021`; `who-waste-2024`）。

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| p_residence | 实际住宿及个人照护 | required | 实际服务职责及实际出现的具体行 | 对居民时间服务的互斥贡献 | 1 Item(s) |
| p_food | 实际膳食供应或自营制作 | conditional | 实际服务职责及实际出现的具体行 | 对居民时间服务的互斥贡献 | 1 Item(s) |
| p_facility | 布草、清洁、设施及运输支持 | conditional | 实际服务职责及实际出现的具体行 | 对居民时间服务的互斥贡献 | 1 Item(s) |
| p_waste | 分流废物及废水处理 | conditional | 实际服务职责及实际出现的具体行 | 对居民时间服务的互斥贡献 | 1 Item(s) |

### 过程：实际住宿及个人照护（`p_residence`）

#### 输入

##### 产品流

###### 一次性成人失禁护理垫（`incontinence_pad`）

仅实际居民需要并使用该明确吸收用品时纳入；体液内容物及污染废物不是新增采购垫质量。其他卫生用品分别设行。

- 选定流: 一次性成人失禁护理垫
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；仅实际居民需要并使用该明确吸收用品时纳入；体液内容物及污染废物不是新增采购垫质量。其他卫生用品分别设行。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_materials`
- 来源: `ghg-product-2011`; `who-ltc-2021`

###### 洗手沐浴液（`soap`）

个人卫生实际供应制剂耗用；采用制剂净质量及实际浓度密度，不设临床剂量或每日用量。

- 选定流: 洗手沐浴液
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；个人卫生实际供应制剂耗用；采用制剂净质量及实际浓度密度，不设临床剂量或每日用量。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_materials`
- 来源: `ghg-product-2011`; `who-ltc-2021`

###### 住宿照护床架（`care_bed`）

声明配置和寿命历史的实际床架制造当量；床垫、移位机及其他实际设备是不同交换。一张床不等于已交付居民日。

- 选定流: 住宿照护床架
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: 实际归属原生队列数量 / Q；声明配置和寿命历史的实际床架制造当量；床垫、移位机及其他实际设备是不同交换。一张床不等于已交付居民日。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`; `who-ltc-2021`

###### 手动轮椅（`wheelchair`）

仅实际使用此器具辅助行动时纳入，包括租借、借入及捐赠设备的既往寿命份额；不要求每位居民均使用。

- 选定流: 手动轮椅
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: 实际归属原生队列数量 / Q；仅实际使用此器具辅助行动时纳入，包括租借、借入及捐赠设备的既往寿命份额；不要求每位居民均使用。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`; `who-ltc-2021`

###### 棉床单（`bedsheet`）

实际复用床单的制造当量分数；实体期初、在用、退回和报废件数与制造当量及重复洗涤遍次不同。

- 选定流: 棉床单
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: 实际归属原生队列数量 / Q；实际复用床单的制造当量分数；实体期初、在用、退回和报废件数与制造当量及重复洗涤遍次不同。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 老年人住宿照护居民日服务（`resident_output`）

一份实际交付居民时间的24小时当量，具明确全天候住宿照护功能、交付状态、需求和质量。不等于一次完整入住、一张许可床、一次照护任务或临床结果。

- 选定流: 老年人住宿照护居民日服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_resident`
- 来源: `ghg-product-2011`; `un-cpc-2025`

##### 废物流

##### 基本流

### 过程：实际膳食供应或自营制作（`p_food`）

#### 输入

##### 产品流

###### 居民成品餐供应服务（`meal`）

实际完整采购的餐食，声明菜单、份量质量、饮食和质地质量及所含制作配送阶段。匹配原生R，剔除模块内重复自营食材及烹饪资源。不规定通用饮食。

- 选定流: 居民成品餐供应服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: 实际归属原生队列数量 / Q；实际完整采购的餐食，声明菜单、份量质量、饮食和质地质量及所含制作配送阶段。匹配原生R，剔除模块内重复自营食材及烹饪资源。不规定通用饮食。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_food`
- 来源: `ghg-product-2011`; `who-ltc-2021`

###### 精米（`rice`）

仅实际自营厨房使用本原料时纳入；保留未用库存、制作得率和废弃食物。其他每种实际食材分别记录。

- 选定流: 精米
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；仅实际自营厨房使用本原料时纳入；保留未用库存、制作得率和废弃食物。其他每种实际食材分别记录。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_food`
- 来源: `ghg-product-2011`; `who-ltc-2021`

###### 生鸡胸肉（`chicken`）

仅实际匹配食材，明确可食、骨和包装基准及处理；素食及其他菜单采用真实食材，不推定肉类用量。

- 选定流: 生鸡胸肉
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；仅实际匹配食材，明确可食、骨和包装基准及处理；素食及其他菜单采用真实食材，不推定肉类用量。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_food`
- 来源: `ghg-product-2011`; `who-ltc-2021`

###### 丙烷燃料（`propane`）

仅实际丙烷烹饪或支持燃烧，采用实测耗用库存和相态状态换算。其他燃料及外购热或蒸汽各自设行。

- 选定流: 丙烷燃料
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；仅实际丙烷烹饪或支持燃烧，采用实测耗用库存和相态状态换算。其他燃料及外购热或蒸汽各自设行。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_carriers`
- 来源: `ghg-product-2011`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：布草、清洁、设施及运输支持（`p_facility`）

#### 输入

##### 产品流

###### 电力，交流电（低压，<1千伏终端供电）（`electricity`）

实际匹配的终端交流电，覆盖照护、厨房、洗衣、照明、制冷及归属全天候备用。不同电压、直流或自发电分别处理；无默认入住率修正或床日电耗。

- 选定流: 电力，交流电（低压，<1千伏终端供电） `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- 流属性/单位: 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: 实际归属原生队列数量 / Q；实际匹配的终端交流电，覆盖照护、厨房、洗衣、照明、制冷及归属全天候备用。不同电压、直流或自发电分别处理；无默认入住率修正或床日电耗。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_facility`
- 来源: `ghg-product-2011`

###### 自来水（`water`）

完整供应商模块以外照护、沐浴、清洁、膳食和洗衣用水的实际表计或直接测量；废水为独立实测输出。

- 选定流: 自来水
- 流属性/单位: 体积 / m3
- 数量规则: 实际归属原生队列数量 / Q；完整供应商模块以外照护、沐浴、清洁、膳食和洗衣用水的实际表计或直接测量；废水为独立实测输出。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_facility`
- 来源: `ghg-product-2011`; `who-ltc-2021`

###### 天然气，气态（`natural_gas`）

仅实际建筑、热水或厨房耗用天然气，声明组成、水分及计量状态；体积、质量与低位热值能源须实际桥接。

- 选定流: 天然气，气态
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；仅实际建筑、热水或厨房耗用天然气，声明组成、水分及计量状态；体积、质量与低位热值能源须实际桥接。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_carriers_facility`
- 来源: `ghg-product-2011`

###### 床单洗涤服务（`laundry`）

按明确调湿干织物质量和清洁质量的实际外购服务；交付洁净织物与洗涤遍次的供应商基准不同。模块已含布草租赁或制造时不得重复制造。

- 选定流: 床单洗涤服务
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；按明确调湿干织物质量和清洁质量的实际外购服务；交付洁净织物与洗涤遍次的供应商基准不同。模块已含布草租赁或制造时不得重复制造。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_laundry`
- 来源: `ghg-product-2011`

###### 洗衣液（`laundry_detergent`）

仅自营洗涤实际供应制剂，含实际复洗及清洁损失；不重复完整外购洗涤已含洗涤剂。

- 选定流: 洗衣液
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；仅自营洗涤实际供应制剂，含实际复洗及清洁损失；不重复完整外购洗涤已含洗涤剂。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_materials_facility`
- 来源: `ghg-product-2011`

###### 次氯酸钠消毒液（`disinfectant`）

仅实际清洁消毒制剂，记录浓度密度；不规定通用产品、浓度或照护剂量。

- 选定流: 次氯酸钠消毒液
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；仅实际清洁消毒制剂，记录浓度密度；不规定通用产品、浓度或照护剂量。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_materials_facility`
- 来源: `ghg-product-2011`; `who-waste-2024`

###### 住宿照护建筑面积时间服务（`building`）

实际互斥居住、餐饮、卫生、交通、人员及支持区域面积时间，采用匹配全寿命供应商R及全用户备用分配。租赁不意味着制造为零。

- 选定流: 住宿照护建筑面积时间服务
- 流属性/单位: 面积时间 / m2 year
- 数量规则: 实际归属原生队列数量 / Q；实际互斥居住、餐饮、卫生、交通、人员及支持区域面积时间，采用匹配全寿命供应商R及全用户备用分配。租赁不意味着制造为零。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_facility`
- 来源: `ghg-product-2011`

###### 轮椅无障碍客运服务（`transport`）

实际完整外包客运，声明居民路线、无障碍功能、载荷距离时长及返程责任。不自动视作救护运输。其他方式、救护服务或自营车队阶段采用实际独立清单。

- 选定流: 轮椅无障碍客运服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: 实际归属原生队列数量 / Q；实际完整外包客运，声明居民路线、无障碍功能、载荷距离时长及返程责任。不自动视作救护运输。其他方式、救护服务或自营车队阶段采用实际独立清单。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_facility`
- 来源: `ghg-product-2011`; `who-ltc-2021`

###### R134a制冷剂（`r134a_input`）

仅设施或食品冷却实际采用该制冷剂时纳入；耗用外供批次、未来未用库存和资本初装充注重叠与实体释放分开。

- 选定流: R134a制冷剂
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；仅设施或食品冷却实际采用该制冷剂时纳入；耗用外供批次、未来未用库存和资本初装充注重叠与实体释放分开。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_cooling`
- 来源: `ghg-product-2011`; `epa-fugitive-2020`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

###### 化石二氧化碳排入空气（`combustion_co2`）

实际自营丙烷或天然气燃烧的化石CO2释放，需有据碳、能源或因子及捕集桥接，不是上游燃料供应燃烧，也不推定居民排放。其他实际污染物分别设行。

- 选定流: 化石二氧化碳排入空气
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；实际自营丙烷或天然气燃烧的化石CO2释放，需有据碳、能源或因子及捕集桥接，不是上游燃料供应燃烧，也不推定居民排放。其他实际污染物分别设行。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_carriers_facility`
- 来源: `ghg-product-2011`

###### R134a排入空气（`r134a_air`）

仅完整实际储存加安装质量平衡且佐证的大气释放；补充充注不能单独代表泄漏。

- 选定流: R134a排入空气
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；仅完整实际储存加安装质量平衡且佐证的大气释放；补充充注不能单独代表泄漏。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_cooling`
- 来源: `ghg-product-2011`; `epa-fugitive-2020`

### 过程：分流废物及废水处理（`p_waste`）

#### 输入

##### 产品流

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 熟米饭食物废物（`food_waste`）

实际分别识别的米饭废物，记录含水净质量基准及去向；其他实际食物废物各自采用具体流，不设通用食物损失比。

- 选定流: 熟米饭食物废物
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；实际分别识别的米饭废物，记录含水净质量基准及去向；其他实际食物废物各自采用具体流，不设通用食物损失比。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`; `who-waste-2024`

###### 使用后成人失禁护理垫废物（`used_pad`）

实际收集湿护理垫废物，含保留体液质量并声明组成危害及处理；不等于干采购垫质量，不重复另排污水。

- 选定流: 使用后成人失禁护理垫废物
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；实际收集湿护理垫废物，含保留体液质量并声明组成危害及处理；不等于干采购垫质量，不重复另排污水。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`; `who-waste-2024`

###### 废弃棉床单（`retired_sheet`）

服务生命周期拆分路线的已归属床单处置干质量：逐床单采用制造所用同一有据全用户寿命份额乘有据终端干质量及组成去向后求和；实际未知用有据披露情景，不造质量。当期实体报废/遗失独立留账，不按当期Q直接全收，也不额外叠加或再分份额；完整生命周期/租赁已含终结与拆分互斥。

- 选定流: 废弃棉床单
- 流属性/单位: 质量 / kg
- 数量规则: 实际归属原生队列数量 / Q；服务生命周期拆分路线的已归属床单处置干质量：逐床单采用制造所用同一有据全用户寿命份额乘有据终端干质量及组成去向后求和；实际未知用有据披露情景，不造质量。当期实体报废/遗失独立留账，不按当期Q直接全收，也不额外叠加或再分份额；完整生命周期/租赁已含终结与拆分互斥。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`

###### 住宿设施生活废水送处理（`wastewater`）

实际收集废水体积水质和供应商去向；适用时现场处理与每种直接基本污染物分别记录。

- 选定流: 住宿设施生活废水送处理
- 流属性/单位: 体积 / m3
- 数量规则: 实际归属原生队列数量 / Q；实际收集废水体积水质和供应商去向；适用时现场处理与每种直接基本污染物分别记录。
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场所特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`; `who-waste-2024`

##### 基本流

## 7. 分配与联产品处理

先直接归属居民特定消耗品和独占阶段，再细分表计、任务、区域和设备。仅未分配原生池B应用 A_j = B × w_j/W，W = sum(w_j)有限正、w有限非负；已归属量不再分配。照护任务、膳食、洗衣、房间采暖及公共备用分别验证实际驱动，例如实际照护工作量、餐食或干织物量、面积容量时间等，不以全院床数或工作人员班次数替代全部物理关系。全部居民、其他功能和工作人员访客贡献、临时离院留床和空置责任须与完整池守恒（`ghg-product-2011`）。

全天候保留容量及未售空置资源按实际服务能力、保留空间时间和提供责任分配并披露；不能通过仅统计有消耗居民删除备用池，也不能用许可床位天数虚构交付Q。零Q期间保留资源责任和待分配范围，缺乏有效期间桥接时待审。混合机构老人住宿照护与93210医疗、其他住宿和日间服务分开，只有实际未归属池用一次份额。经济分配仅在物理关系无法建立时作为披露敏感性；个人照护、住宿和膳食的互补功能不默认当成可独立替代的同质产品。

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_resident | p_residence | 居民时间功能和质量 | 入住、状态及照护记录 | 匿名居民标识、老人年龄资格依据、需求质量服务范围、责任交接；各状态实际开始截止秒数、在住/临时离院且承担实际照护/医院接管/纯留床/空置；计入Q规则；逐任务照护分钟、共享工作、夜间及备用人员；所有居民工作人员访客及其他服务受益者、许可容量和保留空间时间 | 从实际入住出院状态和责任事件切分无重叠区间，核对床区和所有受益者账；不从收费天数或人员工时反推居民时间 | s; h; Item(s) | 每事件及完整统计期 | 完整交付和全天候支持期 | 所有居民状态及全部设施用户 | 每参考流 | 实际交接、正Q、状态分层及完整容量账 |
| cp_materials | p_residence | incontinence_pad; soap | 批次库存及实测 | 具体产品制剂、浓度基准、外供未用期初收货期末及互斥未用退回外转；件数净单件kg、毛皮重、液体L同状态温度密度；实际使用损失、包装、数量状态和受益对象 | 批次盘点与实际领用核对，校准称量或有据净量密度换算；制剂全量与有效成分、容器和废物分开。仅采集 p_residence 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | kg; L; Item(s) | 每领用及库存期 | 匹配服务期 | 实际照护清洁洗衣职责 | 每参考流 | 耗用非采购；未来库存及实际损失保留 |
| cp_materials_facility | p_facility | laundry_detergent; disinfectant | 批次库存及实测 | 具体产品制剂、浓度基准、外供未用期初收货期末及互斥未用退回外转；件数净单件kg、毛皮重、液体L同状态温度密度；实际使用损失、包装、数量状态和受益对象 | 批次盘点与实际领用核对，校准称量或有据净量密度换算；制剂全量与有效成分、容器和废物分开。仅采集 p_facility 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | kg; L; Item(s) | 每领用及库存期 | 匹配服务期 | 实际照护清洁洗衣职责 | 每参考流 | 耗用非采购；未来库存及实际损失保留 |
| cp_food | p_food | 实际供餐或食材 | 菜单、批次与厨房记录 | 实际菜单、餐型质地营养质量和份量净kg；居民人员访客及其他用户餐数；每食材或未用成品餐期初收货期末未用退回外转；可食骨包装含水基准、原料到制作到供应到食用和厨余的实际量、实际得率；供应商原生R功能及含阶段；实际厨房资源与数量状态 | 核对采购库存、实测配料和厨房供应记录，按实际食材和质量状态桥接，不设置统一份量饮食或烹饪得率 | kg; Item(s) | 每餐批次及库存期 | 完整供餐和准备期间 | 全部供餐用户及损失 | 每参考流 | 完整模块与自营互斥，未食及废弃不删除上游耗用 |
| cp_laundry_residence | p_residence | 布草领用、退回及周转 | 逐件或批次布草及洗衣联单 | 布草标识材质、期初全部洁净在用在洗件数、新采购借租入、期末全部可用在用在洗、退回外转、物理报废及遗失；内部清洗回流；调湿干kg/件及供应商干重口径、湿含水换算依据；送洗清洁验收和复洗遍次及全部用户；实际R为交付洁净kg还是洗涤遍次kg、含布草租赁制造或仅操作；全寿命驱动链接；逐床单j标识与全寿命f_j,cohort链接、终端实测干质量及组成去向，尚未知时保留有据情景标识来源及不确定性 | 盘点实体布草并匹配洗衣原生计量口径，内部回流不算采购；记录实际复洗损失及全寿命份额，不以采购量当当期使用；当期实体报废遗失保持独立数量去向账，不直接除当期Q作为服务生命周期处置；拆分终结量按同一寿命份额桥接。仅采集 p_residence 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); kg dry; cycles | 每流转清洗及盘点期 | 全流转历史和服务期 | 所有布草和用户 | 每参考流 | 实体、制造当量与洗涤量分开；干湿基准有据；实体报废与已归属生命周期处置kg分开 |
| cp_laundry | p_facility | laundry | 逐件或批次布草及洗衣联单 | 布草标识材质、期初全部洁净在用在洗件数、新采购借租入、期末全部可用在用在洗、退回外转、物理报废及遗失；内部清洗回流；调湿干kg/件及供应商干重口径、湿含水换算依据；送洗清洁验收和复洗遍次及全部用户；实际R为交付洁净kg还是洗涤遍次kg、含布草租赁制造或仅操作；全寿命驱动链接；逐床单j标识与全寿命f_j,cohort链接、终端实测干质量及组成去向，尚未知时保留有据情景标识来源及不确定性 | 盘点实体布草并匹配洗衣原生计量口径，内部回流不算采购；记录实际复洗损失及全寿命份额，不以采购量当当期使用；当期实体报废遗失保持独立数量去向账，不直接除当期Q作为服务生命周期处置；拆分终结量按同一寿命份额桥接。仅采集 p_facility 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); kg dry; cycles | 每流转清洗及盘点期 | 全流转历史和服务期 | 所有布草和用户 | 每参考流 | 实体、制造当量与洗涤量分开；干湿基准有据；实体报废与已归属生命周期处置kg分开 |
| cp_assets | p_residence | care_bed; wheelchair; bedsheet | 实体和全寿命分配账 | 资产标识配置容量及来源、采购在用借入租赁捐赠移出报废；实际原生R单位功能阶段；测得单项实体净kg或组件；同单位队列和寿命驱动（服务备用h或实际循环等）、进入本机构前全部用户期间累计已分份额和剩余份额；备用闲置更换提前报废和预测情景；床单j的制造及拆分终结共用同一全用户f_j,cohort历史、终端干质量kg及组成去向的实测依据或有据情景、完整生命周期/租赁已含终结标识 | 核对资产来源及既往分配，租借迁入不重置制造寿命；按有据同单位全历史分摊并核对实际退休；床单拆分生命周期处置用同一f_j,cohort，不把当期实体报废全量额外收给本期队列。仅采集 p_residence 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); kg; native driver | 每资产事件及期间 | 完整寿命或披露预测情景 | 全部所有者用户和期间 | 每参考流 | 寿命R正有限，已分加剩余守恒；全部寿命处置份额与终端质量守恒 |
| cp_assets_facility | p_facility | 资产使用与共享寿命分配依据 p_facility | 实体和全寿命分配账 | 资产标识配置容量及来源、采购在用借入租赁捐赠移出报废；实际原生R单位功能阶段；测得单项实体净kg或组件；同单位队列和寿命驱动（服务备用h或实际循环等）、进入本机构前全部用户期间累计已分份额和剩余份额；备用闲置更换提前报废和预测情景；床单j的制造及拆分终结共用同一全用户f_j,cohort历史、终端干质量kg及组成去向的实测依据或有据情景、完整生命周期/租赁已含终结标识 | 核对资产来源及既往分配，租借迁入不重置制造寿命；按有据同单位全历史分摊并核对实际退休；床单拆分生命周期处置用同一f_j,cohort，不把当期实体报废全量额外收给本期队列。仅采集 p_facility 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); kg; native driver | 每资产事件及期间 | 完整寿命或披露预测情景 | 全部所有者用户和期间 | 每参考流 | 寿命R正有限，已分加剩余守恒；全部寿命处置份额与终端质量守恒 |
| cp_facility | p_facility | 水电、建筑及交通支持 | 表计分区及供应商记录 | 交流kWh测量点及起止期、水表起末读数单位因子或直接m3；分区m2和真实开始截止秒、供应商年秒数及全寿命面积时间；所有受益对象占用预留容量面积时间；实际客运路线方式距离km、载荷人员/轮椅容量、持续h和空返等候责任、供应商实际R及阶段；自营与外包范围、数量状态 | 细分表计和空间时段，核对完整设施所有用户与外包R；交通按真实路线功能加载而非每居民日默认公里 | MJ; m3; m2 year; native transport unit | 表计区间和每运输段 | 全部24小时支持及资本期间 | 完整设施及所有交通受益者 | 每参考流 | 备用空置保留、正R和全用户闭合 |
| cp_carriers | p_food | propane | 库存表计和成分记录 | 逐燃料相态组成水分，全部储罐和使用系统未用期初收货期末、互斥未用退回外转；液体L密度kg/L，气体所报状态m3及同状态kg/m3、绝对P与温度；能源MJ及同基准NCV_MJ/kg；化石C质量分数、氧化率、同单位CO2/C摩尔质量或适用因子及原生单位、捕集去向；全部用户和阶段、数量状态；燃料牌号及期间、计量点、库存变化、燃烧器或发动机入口量、燃烧前损耗物种和去向、原始读数及换算依据 | 核对全部库存及表计状态，内部加注非新采购；成分或适用因子推实际释放，无默认热值效率或泄漏率。仅采集 p_food 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | kg; L; m3; MJ | 每批和完整燃烧期间 | 完整厨房采暖热水及备用期 | 所有燃料用户和系统 | 每参考流 | 耗用非采购、状态同基准、负残差待审 |
| cp_carriers_facility | p_facility | natural_gas; combustion_co2 | 库存表计和成分记录 | 逐燃料相态组成水分，全部储罐和使用系统未用期初收货期末、互斥未用退回外转；液体L密度kg/L，气体所报状态m3及同状态kg/m3、绝对P与温度；能源MJ及同基准NCV_MJ/kg；化石C质量分数、氧化率、同单位CO2/C摩尔质量或适用因子及原生单位、捕集去向；全部用户和阶段、数量状态；燃料牌号及期间、计量点、库存变化、燃烧器或发动机入口量、燃烧前损耗物种和去向、原始读数及换算依据 | 核对全部库存及表计状态，内部加注非新采购；成分或适用因子推实际释放，无默认热值效率或泄漏率。仅采集 p_facility 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | kg; L; m3; MJ | 每批和完整燃烧期间 | 完整厨房采暖热水及备用期 | 所有燃料用户和系统 | 每参考流 | 耗用非采购、状态同基准、负残差待审 |
| cp_cooling | p_facility | 每种实际制冷剂 | 库存安装和批次维护账 | 实际物种S_open C_open P_new T_in S_close C_close O_return O_export O_other D_inside kg；外供未用B_ext_open B_ext_close U_return U_transfer_out kg；安装拆除实际充注、内部回收、设备进出初装重叠；同系统期间全部受益者和数量状态 | 实际储存和安装质量及互斥外部收发闭合，内部回收非外购；不从补充量单独推泄漏 | kg | 每收发维护及平衡期 | 完整同系统支持期 | 全部冷机储存和受益者 | 每参考流 | 外供耗用与空气释放分开；负未知残差待审 |
| cp_waste | p_waste | 每种废物和废水 | 分流实测及联单 | 具体废物组成危害、净毛皮重kg、湿干含水及体液基准、食材制作损失去向、实体布草报废遗失及生命周期模块已含处理；废水流量时间或容积次数m3水质、实际去向处理R单位阶段、现场排放和数量状态；床单当期实体报废/遗失标识日期及实测干kg独立记录，逐j终端干kg和组成去向的实测或有据情景来源及不确定性、同一寿命f_j,cohort、按去向已归属A_disposal_cohort_kg及处理原生R和已含终结范围 | 校准称量并核对厨房、耗材及布草实体去向；废水实测不默认等于进水；完整处理模块与重复现场处理互斥；对服务拆分生命周期，使用寿命份额乘终端干质量后的已归属处置kg，而非当期实体报废kg；不再加一次份额或额外报废全量 | kg; m3 | 每废弃流及统计期 | 完整后续处理及历史尾部 | 全部实际废物责任 | 每参考流 | 当前实体报废与全寿命当量不混，排放处理不重复；处置同寿命份额、原生q/R及唯一/Q闭合 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_state | 所有清单行 | 逐量标记未归属队列B、已归属队列A或已每参考流I。仅B接一次有据w/W成为A，A仅除以同功能状态Q一次；I不再分配或除Q。所有Q、W、原生R、密度寿命和换算分母有限正，量有限非负；缺失负或无法解释残差待审不截零。 | cp_resident; 所有协议 | 每参考流原生量 | ghg-product-2011 |
| calc_resident_time | resident_output | 按居民和责任状态切互斥区间k，T_eligible_seconds = sum(end_k_seconds-start_k_seconds)，Q = T_eligible_seconds/86400。秒为真实经过时间，24h固定86400s，不用本地夏令时日历或收费进位；各居民区间非负且不重叠。同数据集只累积同功能质量交付状态，入住部分日按实际秒数；实际在住、持续照护责任离院、仅留床和空置分别列T，医院接管时间不算本机构交付。无实际照护的留床及空置不进Q，资源责任另归属。Care_task_minutes、staff_hours、bed_capacity_hours是独立记录及驱动，不从其换算居民Q。 | cp_resident; resident/state IDs; actual start-end; eligibility; handover | 实际居民秒数及24h居民日当量Q | un-cpc-2025; ghg-product-2011 |
| calc_stock | incontinence_pad; soap; rice; chicken; laundry_detergent; disinfectant | 逐具体外供产品，consumed_native = unused_open + external_receipts - unused_close - disjoint_unused_returns - disjoint_unused_transfers。所有项同原生单位且有限非负，内部领发不是新采购，残差缺失负或不明待审。件数转kg = count × evidenced_net_unit_kg；液体kg = volume_L × same_product_density_kg_per_L，密度有限正且注明温度相态；净量=毛重-皮重。有效成分仅在有据质量分数时为制剂kg×fraction，不代替整个制剂，不推定体积百分数为质量分数。损耗包装废物分别核对，所得队列数量再按数量状态规则。 | cp_materials; cp_materials_facility; cp_food; 库存件数净质量体积密度浓度 | 每参考流产品kg | ghg-product-2011 |
| calc_food | meal; rice; chicken; food_waste | 原料或未用外供成品餐耗用 = 未用期初 + 外部收货 - 未用期末 - 互斥未用退回外转，保持kg或份的原生单位，实际废弃损失仍在耗用中，不作为未用外转扣掉。原料可食kg = gross_food_kg - measured_bone_or_other_inedible_kg - separately_measured_packaging_kg，按实际供应基准逐项核对，不重复扣皮重。实际制作kg与供应、食用及废弃通过实测得率、加水和其他配料桥接，不将生肉/干米与熟食质量直接相等。完整餐服务按实际质量份量菜单和供应商原生R；同阶段食材烹饪能水与完整模块互斥，居民人员访客及损失全部归属，无统一热量或餐数每床日。 | cp_food; actual stocks; edible/package/moisture basis; measured recipe/yield; native R | 食材kg或合格餐原生份数每参考流 | who-ltc-2021; ghg-product-2011 |
| calc_linen | bedsheet; laundry; retired_sheet | 实体布草同定义件数：opening_all_states + new_external_pieces + borrowed_or_rented_in = closing_all_states + disjoint_returns_or_transfers_out + physical_retirements + documented_loss。所有期初末包含洁净在用在洗，内部洗净回流不算新增。送洗或交付洁净干kg = sum(actual_pieces × evidenced_same_article_conditioned_dry_kg_per_piece)，或直接同基准称重；湿kg仅凭实测水分/调湿桥接转换，不默认干湿比。供应商R若为合格交付洁净kg用实际合格交付kg，若为洗涤遍次kg用实际各遍干kg含复洗；内部已含复洗的交付模块不再重复乘复洗数。实体报废kg独立称量，制造当量由寿命规则得到，租赁完整生命周期与重复制造终结互斥。 其中physical_retirements和documented_loss仅为当期实体盘存去向，不直接除本期Q充作服务生命周期处置。retired_sheet在拆分路线采用逐床单同一全寿命f_j,cohort与终端干质量/组成去向桥接的已归属队列kg；具体处置和原生R缩放见calc_waste。不额外叠加本期实体报废全量。 | cp_laundry_residence; cp_laundry; cp_assets; cp_assets_facility; all-state stock; pieces; dry mass; supplier basis; rewash; retirement; cp_waste; f_j,cohort; 终端干kg/组成去向; 有据情景 | 分别为实体件、洗衣干kg及独立实体报废kg；生命周期处置另按寿命桥接 | ghg-product-2011 |
| calc_assets | care_bed; wheelchair; bedsheet; retired_sheet | 逐实际资产f = u_cohort/u_lifetime，驱动同定义同单位，寿命有限正、队列有限非负；制造当量项 = f × 1项实体资产，不假定供应商R=1。R若为kg需以实测同配置单项净kg桥接制造当量项，不能凭空床重。驱动可为有据服务备用h或同定义循环，不能混加。借入租赁捐赠迁入保留既往全所有者用户已分份额及剩余份额，不因账面免费或换机构重置制造。实体采购在用和报废另记；所有用户期间累计不超1，已分加剩余守恒，完整实际寿命含备用空闲提前报废结账到1。预测寿命为披露情景，实际退休校正而不每期重复全制造。尚未产生可用寿命就遗失或报废的实物，按有据责任池将一次实体制造及互斥终结直接归属并结账，不作零寿命除法或虚构寿命1。 对床单j，f_j,cohort就是该制造分配所用同一有据全用户寿命份额；拆分终结采用同一历史及剩余份额，不另设处置份额。其终端干质量及组成去向须实测；尚未知则采用有据、披露来源和不确定性的情景，后续实际终结统一核对历史与剩余份额，不只向报废当期补收全量。完整实际寿命所有队列sum(f_j,cohort)=1，按去向分配处置kg合计与该实物有据终端干kg闭合。零可用寿命遗失报废的原责任特例仍直接归属一次有据实体制造及终结；终结质量去向亦须实测或有据情景，不造重量、寿命或处置路径。 | cp_assets; cp_assets_facility; cp_laundry_residence; cp_laundry; actual same-unit lifetime driver; net kg/item; historical/remaining shares; R; cp_waste; 同一f_j,cohort; 终端干kg/组成去向; 有据情景 | 每参考流制造当量项及原生供应商桥接 | ghg-product-2011 |
| calc_building | building | A_service_m2year = sum(area_m2 × elapsed_seconds / seconds_per_supplier_year)，覆盖互不重叠的明确住宿支持区域及期间，含归属备用。面积及时长为有限非负值；seconds_per_supplier_year为有限正的供应商声明时间约定。同一面积时间维度的供应商参考R_m2year须为有限正值，并覆盖按有据全寿命服务分母分摊的明确建筑建造、维护及寿命终结。缩放 = A_service_m2year / R_m2year；服务数量只除以Q一次。不得逐年收取完整建筑建造负荷。按一栋建筑、一年或其他维度引用的供应商数据，须先有单独证实的面积及寿命桥接。记录并剔除已在其他处计量的供应商内含公用工程。 | cp_facility; 区域面积; 时间戳; seconds_per_supplier_year; R_m2year; 全寿命面积时间分母 | 每参考流m2 year；无量纲供应商缩放 | ghg-product-2011 |
| calc_r134a | r134a_input; r134a_air | 对储存S及安装系统充注C采用同一闭合边界及期间，全部以kg记录。E_R134a = S_open + C_open + P_new + T_in - S_close - C_close - O_return - O_export - O_other - D_inside。P_new为外购游离制冷剂；T_in为其他外部流入，含随设备入场的充注量。外部流出O_return、O_export及O_other为互斥发运类别；回收外运只计一次。D_inside仅为边界内已核实销毁或转化；外运后在外部销毁的气体只列一次外部流出，不得再次扣减D_inside。储存向设备补充及设备回收至场内储存均为内部转移，既不是P_new也不是外部流出。新安装充注留在C_close；场内保留回收气留在S_close。安装、更换及退役采用相同条款记录。全部质量为有限非负值；缺项、负残差或任何无法解释的残差须审查，不得截为零或仅从补充量推断泄漏。仅将已核对且有佐证的大气释放一次分配给明确受益对象后除以Q。对独立r134a_input上游数量，采用外供来源批次耗用桥接：B_ext_used_kg = B_ext_open_kg + P_new_kg - B_ext_close_kg - U_return_kg - U_transfer_out_kg。B_ext_open和B_ext_close为可供未来领用的未使用外供批次库存，与内部回收制冷剂分别识别。U_return及U_transfer_out为互不重叠的未用退回及外转，不得已在B_ext_close中重复扣除。内部回收与再充注不形成新采购，绝不计入P_new。按批次标识及库存流动与实体S+C账核对，但不得用此耗用桥接替代释放平衡。仅将所得本期外供耗用（含归属损失）分配给同系统、同期间的受益对象，再只除以Q一次；仍在库的采购量归属未来耗用，不归本期居民照护队列。缺失、负或无法解释的批次残差须审查。设备或建筑供应商清单已含初装充注制造负荷时，本投入剔除该重叠上游负荷，同时保留完整实体批次及S+C数量账；若初装制造单独建模，按有据资本寿命只分配一次。 | cp_cooling; S_open; C_open; P_new; T_in; S_close; C_close; 互斥外部流出; D_inside; 资产及维护账  B_ext_open_kg; P_new_kg; B_ext_close_kg; U_return_kg; U_transfer_out_kg | 分别为每参考流外供耗用kg与核实大气释放kg | ghg-product-2011; epa-fugitive-2020 |
| calc_carriers | propane; natural_gas | 逐燃料consumed_kg = unused_open_kg + external_receipts_kg - unused_close_kg - disjoint_unused_returns_or_transfers_kg，包含储存与使用系统全部未用库存，内部灌装非新采购。液体kg = measured_L × same_state_density_kg_per_L；气体kg = volume_m3_at_reported_state × density_kg_per_m3_at_same_state，保留实际或标准所报体积的温度、绝对压力、组成水分及密度来源；不能混标况和实际量。能源计量时kg = measured_MJ / matching_NCV_MJ_per_kg，NCV有限正且同低位热值水分基准；各路线互斥。密度有限正，无默认热值效率，用实际耗用再按数量状态处理。 燃料净耗用量用于核算供应负担，实际燃烧量按 calc_combustion 另行核对。 | cp_carriers; cp_carriers_facility; stocks; liquid/gas state; volume/density; measured energy/NCV | 燃料kg每参考流 | ghg-product-2011 |
| calc_combustion | combustion_co2 | 对烹饪或辅助用途丙烷和设施天然气逐燃料、逐期在分配前对账。统一质量基准后，consumed_kg = burned_kg + noncombustion_loss_kg。全部净耗用量承担燃料供应负担。燃烧器或发动机入口实测量不再扣减损耗，也可从净耗用量中扣除有据且互斥的燃烧前损耗求 burned_kg。先在库存账内核清转移及可复用退回量。泄漏、溢洒和放空按实际物种与去向分别记录回收、处理或释放，各计一次。各项须有限非负。证据不足或不闭合时标记复核，不能默认零损耗或把不明差额当作燃烧量。 碳路线和因子路线均采用 m_fuel_kg = burned_kg，E_fuel_MJ 仅取对应的实际燃烧能量。逐燃料选一种有据路线。碳路线：按能量计量燃料时，m_fuel_kg = E_fuel_MJ / NCV_MJ_per_kg，采用匹配低位热值及含湿基准；按质量计量时直接采用实测燃烧质量。m_CO2_kg = m_fuel_kg × c_fossil_C_kg_per_kg × oxidation_fraction × (molar_mass_CO2 / molar_mass_C)。也可采用已验证适用的EF_kgCO2_per_MJ × E_fuel_MJ，或EF_kgCO2_per_kg × m_fuel_kg，保持原生基准匹配。替代路线不得相加。燃料量及因子为有限非负值，NCV及摩尔质量为有限正值，两摩尔质量采用相同质量每摩尔单位，化石碳与氧化分数位于零至一。保留组成或因子来源、技术、地理年份、捕集边界及不确定性；不提供默认碳分数或因子。碳路线所得生成CO2减去核实捕集外运或滞留CO2，才得到大气释放；若因子已含捕集净释放，不得再次扣减。捕集去向及负或无法解释平衡须核对。生物源CO2另列，并避免上游供应商燃烧重复。实际自营燃烧kg池分配后只除以Q一次。 | cp_carriers; cp_carriers_facility; 净耗用量; 燃烧前损耗及去向; 实际燃烧质量或对应能量; NCV; 化石碳; 氧化; 摩尔质量或适用因子 | 每参考流化石源CO2 kg | ghg-product-2011 |
| calc_energy | electricity | 匹配实测交流MJ = kWh ×3.6；分表或按实际物理驱动归属全设施全部用户含夜间备用及空置责任，剔除完整膳食洗衣等模块已含能源。同一已归属量不再加份额，只有队列量除Q一次。不同电压或自发电需真实独立供给及燃料排放。 | cp_facility; actual AC kWh; all-user scope; supplier overlap | MJ每参考流 | ghg-product-2011 |
| calc_supplier | meal; laundry; transport; 所有实际供应商组件 | 实际R_native有限正，匹配原生单位以及居民时间功能需求质量、餐型份量、干织物质量洗衣口径、交通方式载荷路线或资产容量及所含阶段。相同Item(s)不使餐、客运任务、床架与居民日等价。原始/已归属队列路径：供应商向量 × A_native/R_native，再仅/Q一次；已每参考流路径：向量 × I_native/R_native，不再/Q，两者互斥。原生服务模块与展开全寿命向量互斥；完整外购与重复内部食材能源资产终结等阶段互斥。客运若R为乘客km或车辆km或小时，以实际同段距离乘真实人员载荷或实际车辆路段/时长生成匹配量，不按默认入住率或人公里/居民日系数换算，空返等候责任保留。 | cp_food; cp_laundry_residence; cp_laundry; cp_assets; cp_assets_facility; cp_facility; actual native R/function/stages | 无量纲语义原生匹配供应商乘数 | ghg-product-2011 |
| calc_waste | food_waste; used_pad; retired_sheet; wastewater | 各实际废物net_kg = gross_kg - tare_kg按校准同边界测量；护理垫湿废物含实际保留体液，不按干投入推全废物，也不重复已排污水，食物状态含水与烹饪得率有据。对retired_sheet，当期实体报废/遗失干kg仅保留在独立盘存去向账。服务生命周期拆分路线按同类组成和去向r计算 A_disposal_cohort,r_kg = sum_j(f_j,cohort × m_terminal_j,r,dry_kg)，f_j,cohort为制造所用同一有据全用户寿命份额，m_terminal为有据终端干质量及该去向组成；质量有限非负，去向分拆合计与逐j终端干质量闭合。实际尚未知时采用有据披露来源和不确定性的情景，缺证据待审，不以新床单质量或零替代。所得A已归属队列，不再加份额、不另加本期实体报废全量；匹配实际组成去向及干质量原生有限正R_r后，处理清单向量 × (A_disposal_cohort,r_kg / R_r_kg)再只/Q一次。若已由卡片得到I_r = A_disposal_cohort,r_kg/Q，则向量 × I_r/R_r_kg且不再/Q；两条路径互斥。非kg原生R须另有实测量纲桥接。完整生命周期或租赁模块已含终结时不再叠加该拆分处置向量，但实体去向账仍保留。未产生可用寿命即遗失报废按calc_assets责任特例一次归属有据终端质量，不作f的零寿命除法。废水m3 = sum(flow_m3_per_s × measured_elapsed_s)或实测容积×次数，两路线互斥并记录水质，不默认等于进水。其他废物按实际废物处理R单位质量去向匹配，完整外包处理与重复自营资源排放互斥。 | cp_waste; cp_assets; cp_assets_facility; cp_laundry_residence; cp_laundry; cp_food; 净毛皮重; 含水; 同一f_j,cohort; 终端干质量/组成去向; 有据情景/来源; 实际流量时间; 原生R_r | 分别为已归属生命周期床单处置干kg和其他废物kg或废水m3每参考流 | who-waste-2024; ghg-product-2011 |

以上居民时间、库存、布草、资产、原生供应商及物理平衡公式是声明前景操作控制，不是WHO规定的床日用量、护理强度或临床处方。EPA原文capacity指正确全充注额定容量，不直接等同本PCR实际安装C；须实测或有据带不确定性桥接。采购气体捷径、默认泄漏/GWP、标准饮食人员比例寿命或通用年龄均不作默认。

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | resident_output | 全类老人全天候住宿照护且按实际资格功能需求质量分层，住房无照护或临床住宿不混。 | un-cpc-2025; cp_resident |
| dq_time | resident_output | 实际经过秒数、部分日、临时离院责任、纯留床空置和临床交接分开；工作人员任务不当Q。 | cp_resident; who-ltc-2021 |
| dq_allusers | 全部公共池 | 所有居民人员访客及其他服务、夜间全天候容量和空置责任闭合，不以收费床日删未利用资源。 | cp_resident; cp_facility; ghg-product-2011 |
| dq_physical | 食物布草资产和能源 | 真实库存耗用与当前实体去向、借入剩余寿命和全所有者历史、干湿与气体状态、原生R及唯一归一化有据。 | cp_food; cp_laundry_residence; cp_laundry; cp_assets; cp_assets_facility; cp_carriers; cp_carriers_facility; cp_cooling |
| dq_complete | 发布数据集 | 所有实际未列原子流补齐，缺失年龄资格、服务时间或历史供应商身份明确待审，敏感居民信息受限访问；未知非零。 | cp_materials; cp_materials_facility; cp_waste; ghg-product-2011 |

## 9. 校验规则

要求唯一resident_output、固定24h居民时间和同功能状态有限正Q；核对实际秒数及交接、部分日不进位、临时离院和仅留床空置不冒充完整在住照护，老人资格不套全球门槛。工作人员小时、床位容量和任务数不替代居民时间。完整设施全部用户和夜间备用空置责任闭合；零Q资源不删除。

核对每行原子性、未用库存到耗用的桥接、食材及餐食质量状态、布草实体制造当量和洗涤干kg、旧资产既往及剩余份额、全寿命面积时间及正R、燃料体积相态热值和实际CO2、制冷剂外供批次与储存实际安装平衡。供应商完整模块与内部阶段互斥，原始池只分一次且队列只归一一次。每个实际遗漏流及未知适用数据须补齐或披露待审，不虚构数值。check通过不是科学、临床、合规或方法审批。来源：`un-cpc-2025`; `who-ltc-2021`; `ghg-product-2011`; `epa-fugitive-2020`; `who-waste-2024`。

核对布草当期实体报废/遗失账与服务拆分生命周期处置量独立：同一f_j,cohort乘有据终端干质量/组成去向形成已归属队列kg，全部寿命份额及终端质量闭合；实际未知仅用有据披露情景或留待审查。确认原生q/R及唯一/Q，不额外收本期报废全量、不再分已归属量，且完整生命周期/租赁终结与拆分互斥；未用即遗失报废保留有据责任特例。

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 具可比功能状态、老人资格需求质量和服务时间的住宿照护LCA。 |
| allowed_use | 实际居民时间分层、全设施全用户边界、原生量供应商R及全寿命历史完整研究。 |
| excluded_use | 临床或机构授权；按品牌年龄床数或不匹配床日均值排名；假定空置备用为零或旧资产免费即无负荷。 |
| required_metadata | 全部参考限定信息、真实秒数Q和状态；全用户容量夜间责任；菜单布草资产库存和原生供应商范围、地理年份及数量状态。 |
| required_quality_disclosure | 年龄资格及质量界定、缺失历史身份和量、未来库存旧资产剩余预测、未归属空置及供应商边界不确定性。 |
| update_trigger | 居民需求资格状态和服务质量、能力入住与设施、食物洗衣器具能源交通供应商、资产寿命及数据证据变化。 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, PDF 506, 509–511; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整全天候机构老人照护与医院住宿医疗、93210、残疾人其他社会住宿和无住宿邻类边界；无年龄或资源强度因子。 |
| who-ltc-2021 | official_guidance | WHO, Framework for countries to achieve an integrated continuum of long-term care (2021), ISBN 9789240038844, PDF 16–19, 34, 38–39, 42, 64 (printed 6–9, 24, 28–29, 32, 54); https://www.who.int/publications/i/item/9789240038844/ | 个体需求、营养卫生行动、人员质量和辅助基础设施情境。广义医疗居家或喘息词汇不重定义UN类别；无年龄、人员比率、饮食强度或寿命默认。 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), printed 28–29, 36, 42, 62–63; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 一般功能生命周期数据分配；居民时间库存布草和寿命公式为前景控制，不是养老实测因子。 |
| epa-fugitive-2020 | official_guidance | US EPA, Fugitive Emissions Guidance(December 2020), PDF 11–12, 15; https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | 储存收发额定设备capacity平衡情境；实际充注及独立外供批次控制自定；不采纳默认泄漏或GWP。 |
| who-waste-2024 | official_guidance | WHO,Health-care waste, 24 October 2024, Types of waste and Environmental and climate impact; https://www.who.int/news-room/fact-sheets/detail/health-care-waste | 按实际危害分流及处理情境；不套全球比例或医院床日废物量。 |
