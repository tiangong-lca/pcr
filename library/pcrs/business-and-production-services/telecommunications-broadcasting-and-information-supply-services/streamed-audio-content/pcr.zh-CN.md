---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.streamed-audio-content
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 流式音频内容

## 1. 范围与适用性

UN CPC3.0 84322包括通过互联网发送的流式音频数据。实际音乐、语音、演播/图书/教育音频、播客、采访、新闻及其他音频，在所供产品为流式音频内容时均适用，含直播及点播。不将本类限为音乐品牌、编码、文件格式、订阅，或仅高码率/开放网络案例。播客既可流送也可下载，应按实际供应功能而非名称分类。来源：`unsd-cpc3-2025`，PDF441。

区分本内容与技术基础设施/存储/编码/支撑流送业务83152、音乐音频下载并储存84321、广播原创84611、广播节目编排84621及广播业务84631。83152明确包含技术音视频流送业务，而84631排除这些技术业务及流内容；仅“streaming”字样不能裁定重叠合同。分离实际内容及平台阶段，产品特定分类未解决时保持待审。既有录制/许可素材保留上游创作负担。权益、技术接收、渲染及具证收听是不同功能；HTTP/字节/会话状态均不证明人已收听。下述画像及质量/群组计算是借鉴官方ICT指导的自拟操作方法，不是全球环境系数。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.streamed-audio-content |
| classification_refs | CPC3.0 84322; `unsd-cpc3-2025` |
| covered_products | 互联网流式音频内容、直播/点播音乐及非音乐、付费/免费/广告支持，实际声明内容/功能 |
| excluded_products | 独立技术流送平台83152；仅下载音乐文件84321；独立广播原创/编排/广播846；电信接入及无关视频内容 |
| representative_product | 一个声明画像特定访问权益、接收/渲染音频媒体小时，或具证收听者墙钟小时 |
| production_route | 原创/许可音频→采集/编辑/混音/母带或直播贡献→编码/权益/源站/缓存→实际接入/客户端→声明技术渲染或具证收听；维护及退役 |
| market_state | 声明期间或匹配全部期间请求群组内实际节目/作品/版本及业务质量/端点 |


## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 严格从profile_entitlement、profile_received、profile_rendered或profile_listener选一种功能，彼此不自动转换 |
| How much | 1个画像特定Item(s)：一个实际期限权益、一个接收者接收媒体小时、一个端点渲染媒体小时或一个收听者墙钟小时。D为相应合格等效计数 |
| How well | 内容/作品/节目/版本/片段；直播/点播；编码/采样时钟/声道/质量或有据自适应码率组合；端点/完整性；时延/停顿/掉线；适用静音/后台/内容静默/速度/重播及收听证据 |
| How long or cycle | 权益采用实际提供期限；时长画像采用定义媒体时间线及实际请求/渲染/收听时间戳；注明W时区/UTC及完整群组或期间模式 |
| reference_flow_link | `audio_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 流式音频内容业务，声明功能画像 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 所选画像及时间模式；实际内容/刊名/作品/版本/权益/片段；直播/点播；质量/声道/编码/采样时钟/自适应码率；技术端点；实际期限或媒体/收听者小时定义；请求/准入/接收者/遍历标识；重复/重试/跳转/重播/广告/预取/静音/后台/内容静默/停顿/速度；W及资源窗口；D；历史创作/复用及闲置池分配；供应商/接入/客户端/可选收听生命周期及寿命终结缺口 |

全部限定信息须在元数据或等效包字段声明。计数是一个声明业务单位的已核验尺度，不是通用音频产品身份或时间单位UUID。画像特定业务UUID仍未验证。每小时3600秒是精确单位定义，不是码率、能耗或收听效率系数。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| profile_entitlement | audio_service | 物品数量 | Item(s) | 一个指定合格账户/席位、内容目录及同质权益/质量/组合的实际提供订阅/访问期限，按相同声明所售期限定义及时长/日历约定分层。不将一个月、一年或其他异质提供项相加为等量单位，保留可比席位/目录/质量。同种所售日历月/年约定内自然实际日期长度差异可采用真实端点，绝不强制365日年。事件供应不强制订阅。D=Σ_e duration(union(同权益有效区间[e]) intersect W)/duration(T_e)，T_e为按时区转UTC端点的实际合同期限；对同权益/席位/期限重复记录去重。保留部分期间、预留闲置及有效合同中断；剔除生效退订区间，绝不用正常运行时长、字节或会话替代。分子覆盖同一合格W权益资源区间加归属内容份额，不以整个合同分子除部分观测D。 |
| profile_received | audio_service | 物品数量 | Item(s) | 一个接收者技术接收音频媒体小时：D为声明客户端端点合格可解码媒体时间线秒之和/3600，指定内容/版本/请求片段及准入流遍历。在该端点验证完整编码帧及必需初始化/解密元数据，不采用源站/内容分发网络出口。部分节目仅计其时长，不计完整歌曲/单集。按端点/内容/遍历/质量将重试/自适应码率副本/范围片段的媒体区间取并集；有意新重播遍历须实际证据，不能是网络重试。有效准入流缓存素材可已接收但未播放，须披露。未准入推测预取、缓存填充、损坏、缺密钥及无效/不完整帧保留工作量，不计合格接收。不推断播放或人收听。 |
| profile_rendered | audio_service | 物品数量 | Item(s) | 一个端点实际解码并推进至声明音频渲染路径的媒体小时：D为经验证渲染媒体时间线秒之和/3600。采用帧/采样/时间戳/渲染证据，不用界面会话时长、跳转或已接收字节。排除暂停/停顿/丢弃或从未渲染区间。声明是否含静音或零音量渲染处理，分别保留静音/后台/输出路径状态，不称为可听或人收听。节目本有静默仍属于内容时间线。播放速度改变墙钟时间/能耗，保留实际速度及渲染媒体时间。去重技术重试/自适应码率副本，具证有意实际渲染重播按遍历计，并披露并发/端点。 |
| profile_listener | audio_service | 物品数量 | Item(s) | 一个具证人在指定流式音频收听情景下的墙钟小时：D=Σ_p duration(union(人p合格实际收听区间))/3600。要求声明直接观察/研究/参与者证据及可操作可听性/在场规则和不确定性；仅前台应用、扬声器输出、未静音状态或点击不足。不推断注意或理解。每人重叠区间去重，多位真实收听者须群体证据，不能一台设备等于一人。按该规则排除不在场/不可听时间；披露后台、节目本有静默及实际播放速度。收听者墙钟小时不是接收/渲染媒体小时，尤其变速或无人播放时。 |
| event_temporal_modes | duration profiles | 画像特定计数 | Item(s) | 声明一种模式。complete_cohort：定义整个有限请求/准入群组C（如W内启动的全部合格请求，含失败/零输出尝试）及实际闭合观测/支撑端点；D为其跨全部期间自身合格接收/渲染/收听等效计数总量。纳入全部匹配历史内容制作、准备/持有、失败/重试交付及声明接收/收听/支撑资源；W选择C，不裁历史工作。完整结果要求各群组成员均有具证真实终局，且声明功能内全部必需支持已闭合。任意观测截止不是请求失败或支持完成的证据。未知/删失/仍开放终局或未闭合必需支持禁止完整群组结果；披露仅允许明确部分、期间或情景报告，绝不将缺口提升为完整。period_throughput：仅用实际同W资源清单除同W合格时长输出；保留期初转入/期末转出/在制/失败工作并披露存量。结果标为期间资源/输出比，不称每交付请求完整生命周期或因果负担。绝不混合模式或用年度资源除多期输出。 |
| measurement_quality | all profiles | 画像/内容/质量层 | Item(s) | 每数据集选一种画像、内容功能/范围、质量/声道/编码或有据可比自适应码率组合、端点及时间模式；权益另须同质所售期限定义/时长日历约定及可比席位/目录/质量，不混合月度/年度提供项；异质结果分别报告。物品数量身份不使权益、媒体时间及收听者墙钟时间可互换。定义实际源节目/曲目/单集/直播时间线及请求片段。须知道实际技术时钟/采样率和时间戳回绕/复位/跳转规则；不假定固定编码/码率/采样率或默认媒体转墙钟/收听者换算。 |
| measurement_traffic | all technical workload | 数据量 | GB | 1GB=10^9字节；GiB=2^30字节；1字节=8位。保留原接口/协议层/上下行/头部/压缩/复位及重试语义。全部可归属源站、贡献、缓存填充/刷新、组播/单播、广告及失败/预取流量计实际工作量，不全部计目标音频输出。绝不将路径副本相加为唯一媒体时长，或将码率换成通用能耗。 |
| measurement_energy | electricity cards | 净热值, 低位热值 | kWh | 已核验通用交流终端供应须实际电压/地域/组合限定。原生MJ=1，1kWh=3.6MJ转换一次。分离信息设备/音频/充电/放大/设施计量及电网/发电供应；扬声器铭牌瓦数不是实测消耗。 |


## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际音频内容/权益及直播/点播路线、所选画像及匹配资源/群组窗口 |
| starting_condition_role | 关联上游创作及真实ICT/音频生命周期的前景流内容业务 |
| product_classification_scope | CPC3.0 84322 |
| recursive_input_rule | 采购同类内容按明确内容/版本/权益/阶段仅入一次，区分内容许可及技术平台，不重建内含制作 |
| upstream_dataset_requirement | 实际母带/节目制作、直播贡献、编码/平台/内容分发/接入、设备/设施制造、公用工程、维护/运输及寿命终结 |
| disclosure | 画像/质量/端点、时间模式及原创/复用内容、共享持有/闲置池、供应商阶段/原生单位、接收/渲染/收听及生命周期缺口 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_category` | 内容及技术供应 | 实际互联网音频内容供应属于本范围。技术基础设施、托管编码/存储/平台83152可作为上游业务，但不是本最终内容输出。83152及84631区别须实际合同产品及功能，流技术本身不能决定分类。下载供以后播放与流送供应有别；RFC9317高码率/开放互联网定义为限定技术案例，不是额外CPC排除。 | `unsd-cpc3-2025`; `rfc9317-2022` |
| `boundary_content` | 原创及采购制作 | 纳入实际作曲/研究/脚本/演出/演播/采访、录音、编辑/混音/母带、编码/格式准备、修正/重制及支撑/出行。历史自有原创/更新清单B_c先按实际制作窗口计量、有日期存量/日历寿命/寿命终结及物理活动建立，再按证据在全部音乐/语音/直播/录制、印刷/其他许可复用受益者间分配。当前流送W不裁历史创作。版权费、免费内容及旧母带不是零生命周期，不按每次播放/呈现形式重复全部原创。 | `itu-l1410-2024` |
| `boundary_live` | 直播及点播路线 | 可归属直播采集/贡献、实时编码及实际演出准备/闲置/撤场纳入；采购完整节目供应替换其内含自有阶段。点播含初始母带准备、保留源/呈现形式存储及更新。用于实际流送的档案式保留仍为资源，不将独立档案业务改作音频内容。不对所有路线强制全部话筒/乐器/直播编码器。 | `itu-l1410-2024`; `rfc9317-2022` |
| `boundary_workload` | 编码、缓存及广告 | 纳入可归属自适应码率编码变体、数字版权/密钥/控制请求、失败/重试/截断片段、未播/推测预取、缓存填充/刷新、持有存储及闲置/预留资源。分离目标节目及实际广告/提示音/其他功能：请求内容外广告不默认计目标收听时长，而其可归属处理/传输仍分配为工作量。若所请求功能含广告组合内容，另作声明。304/范围/缓存状态不证明完整音频帧、渲染或收听，缓存命中不为零生命周期。 | `rfc9111-2022`; `rfc9317-2022`; `itu-l1410-2024` |
| `boundary_receiving` | 真实接入/客户端及可选人群 | 纳入与所选端点/功能一致的实际固定/移动/卫星接入、客户设备/接收/解码/放大/耳机/扬声器及充电，采用完整供应商生命周期或互斥组成。机器录制不是人收听。权益采用有据实际或明确建模使用/机会并保留闲置就绪。接收画像含技术接收工作量，渲染/收听附加仅置于明确声明独立情景；渲染画像含渲染路径，不自动归属人。收听画像要求真实有支撑人群/时长。不由设备通电推断驾车、人在场或收听。 | `itu-l1410-2024` |
| `boundary_pools` | 请求前及事件间资源池 | 各互斥日历资源池纳入全部请求前准备、母带/呈现形式持有、缓存/存储刷新、零使用容量及事件间闲置。按有据容量时长/内容/预留驱动量，将完整池划分至观测请求群组、持续权益、其他功能及明确未解决/在制/未来桶；权重核对为一个总量，分母正。已分配池负担在除D前进入各所选群组/画像分子一次。未解决剩余须报告，实质时阻断完整结果；不消除、不虚构未来流送或无限内容寿命，也不只将变量字节分配给成功播放。 | `itu-l1410-2024` |
| `boundary_suppliers` | 自有及采购阶段 | 选择完整兼容供应商内容/平台/内容分发/接入生命周期，或有凭据互斥阶段/资源。保留原生小时/实例小时/GB月/GB/执行、等级/质量及闲置；金额不是活动清单。完整供应仅替代一次内含自有设备、公用工程、制冷、软件/支撑及寿命终结。缺失路线/供应商/内容阶段须明确不完整，不为零。实际遗漏乐器/设备/材料/燃料/制冷剂/污染物及受纳介质须增原子卡，不用组合流选择项。 | `itu-l1410-2024` |


## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `production` | 音频创作、采购及后期制作 | required | 实际直播/录制内容及原创/更新/复用群组，自有或采购 | 前景或兼容供应商生命周期 | 每参考流 |
| `live_capture` | 直播采集及贡献链路 | conditional | 未已含许可或完整供应商制作的直播采集/贡献 | 前景或兼容供应商生命周期 | 每参考流 |
| `delivery` | 编码、源站、缓存及权益交付 | required | 实际流处理/交付及所选参考业务 | 前景或兼容供应商生命周期 | 每参考流 |
| `receiving` | 接入、技术接收及声明收听 | required | 与所选功能一致的实际网络/端点，仅有证据时计人收听 | 前景或兼容供应商生命周期 | 每参考流 |
| `facilities` | 设施、冷却及维护 | conditional | 实际可归属办公/站点及未含供应商供应的自有冷却/供电 | 前景或兼容供应商生命周期 | 每参考流 |
| `retirement` | 匹配音频资产退役及处理 | conditional | 未含供应包的每项实际自有资产生命周期/去向 | 前景或兼容供应商生命周期 | 每参考流 |

### 过程：音频创作、采购及后期制作 (`production`)

#### 输入

##### 产品流

###### 音频制作场所电力 (`production_electricity`)

实际交流终端用电；无重叠分时/模式计量仅含一次可归属固定就绪、闲置及制冷/供电损耗。采用实际资源窗口及内容群组规则；calc_energy。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_electricity)
  - 上限：max(H_production_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 production_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 音频制作工作站 (`production_workstation`)

实际作曲/编辑/混音/母带硬件，软件角色及虚拟音轨不增加实体工作站。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：音频制作工作站
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 音频录音话筒 (`production_microphone`)

实际音乐、语音或其他采集独立话筒，排除完整录音套件已含组成。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：音频录音话筒
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 音频录音接口设备 (`production_interface`)

实际独立话筒前置放大/模数转换接口总成，不重复工作站/录音机集成组成。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：音频录音接口设备
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 便携式音频现场录音机 (`production_recorder`)

实际独立外景/采访/自然声录音设备，纯录音室素材不强制使用。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：便携式音频现场录音机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 音频调音台 (`production_mixer`)

实际独立录音室/场地调音台及记录配置，不为软件调音器重复实体设备。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：音频调音台
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 录音室监听扬声器 (`production_monitor`)

实际独立有源/无源监听扬声器，记录数量及放大范围。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：录音室监听扬声器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 录音室监听耳机 (`production_headphone`)

实际监听耳机总成，不假定每部作品为各演出者新购一副。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：录音室监听耳机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 音频制作用原声钢琴 (`production_piano`)

条件性实际原声乐器存量及制作使用份额，其他实际乐器类型须各自原子资产卡。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：音频制作用原声钢琴
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 电子音乐键盘 (`production_keyboard`)

条件性实际键盘/合成器总成，不是已计电脑上运行的虚拟乐器软件。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：电子音乐键盘
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 许可录制音乐母带供应业务 (`licensed_music`)

一项有标识采购母带/版本及实际权益范围，关联上游作曲/演出/录制/编辑生命周期。版税成本不是环境因子；calc_content。

- 选定流：许可录制音乐母带供应业务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_content`
- 来源：`unsd-cpc3-2025`; `itu-l1410-2024`

###### 许可录制语音节目供应业务 (`licensed_spoken`)

一项有标识采购语音节目/章节/单集/版本及权益，具有实际上游研究/演播/采访/制作。不自动判为新闻机构或广播原创类别；calc_content。

- 选定流：许可录制语音节目供应业务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_content`
- 来源：`unsd-cpc3-2025`; `itu-l1410-2024`

###### 铁路旅客运输业务 (`production_rail`)

实际内容制作/采访/演出铁路行程及等级/地域，不按每次流送假定普遍行程；calc_transport。

- 选定流：铁路旅客运输业务
- 流属性/单位：旅客距离 / passenger-km
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：`itu-l1410-2024`

###### 航空旅客运输业务 (`production_air`)

仅实际可归属制作航空行程，明确路线/舱位及原生旅客距离；calc_transport。

- 选定流：航空旅客运输业务
- 流属性/单位：旅客距离 / passenger-km
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：`itu-l1410-2024`

###### 小客车运输业务 (`production_road`)

实际可归属道路行程及动力/乘员，不再加入完整运输供应已含燃料；calc_transport。

- 选定流：小客车运输业务
- 流属性/单位：车辆里程 / vehicle-km
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_road)
  - 上限：max(H_production_road)
  - 单位：vehicle-km
  - 基准：每参考流，按 qa_matched_records 独立核对 production_road
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：直播采集及贡献链路 (`live_capture`)

#### 输入

##### 产品流

###### 直播音频采集电力 (`capture_electricity`)

实际交流终端用电；无重叠分时/模式计量仅含一次可归属固定就绪、闲置及制冷/供电损耗。采用实际资源窗口及内容群组规则；calc_energy。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_capture_electricity)
  - 上限：max(H_capture_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 capture_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 直播音频贡献编码器 (`capture_encoder`)

实际独立采集/贡献编码器设备；软件在既有制作硬件运行时分配该物理存量。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：直播音频贡献编码器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 直播音频贡献通信终端 (`capture_terminal`)

实际独立贡献调制解调/通信终端，明确总成及网络，不重复完整供应商链路。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：直播音频贡献通信终端
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 预留直播音频贡献链路业务 (`capture_link`)

实际供应商原生链路小时、端点/带宽/质量及固定/移动/卫星路线生命周期。保留演出前/闲置预留，完整业务替换内含终端/能耗/空间供应；calc_suppliers。

- 选定流：预留直播音频贡献链路业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_capture_link)
  - 上限：max(H_capture_link)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 capture_link
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：编码、源站、缓存及权益交付 (`delivery`)

#### 输入

##### 产品流

###### 音频流处理及交付电力 (`delivery_electricity`)

实际交流终端用电；无重叠分时/模式计量仅含一次可归属固定就绪、闲置及制冷/供电损耗。采用实际资源窗口及内容群组规则；calc_energy。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_delivery_electricity)
  - 上限：max(H_delivery_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 delivery_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 音频流源站服务器 (`origin_server`)

实际自管编码/封装/源站/数字版权/账户硬件，多个软件角色不增加实体服务器。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：音频流源站服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_origin_server)
  - 上限：max(H_origin_server)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 origin_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 音频流缓存服务器 (`cache_server`)

实际独立自有边缘/应用缓存，含保留副本、刷新及闲置；完整内容分发供应排除其内含存量。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：音频流缓存服务器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 音频母带及流送存储设备 (`audio_storage`)

实际单独盘存存储总成，排除完整服务器硬件已计内含硬盘。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：音频母带及流送存储设备
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 音频流站点路由器 (`delivery_router`)

完整供应商设备/能耗覆盖之外的实际自有路由器。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：音频流站点路由器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_delivery_router)
  - 上限：max(H_delivery_router)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 delivery_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 音频流站点以太网电缆 (`site_cable`)

实际在役实体电缆长度，不是媒体路径距离或纤芯长度总和。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：音频流站点以太网电缆
- 流属性/单位：长度 / m
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 预留音频流虚拟机业务 (`hosted_compute`)

实际原生实例小时，注明虚拟处理器/内存/地域/编码容量及闲置。完整生命周期排除内含自管服务器/能耗/制冷/寿命终结；calc_suppliers。

- 选定流：预留音频流虚拟机业务
- 流属性/单位：实例预留时长 / instance-h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_hosted_compute)
  - 上限：max(H_hosted_compute)
  - 单位：instance-h
  - 基准：每参考流，按 qa_matched_records 独立核对 hosted_compute
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 托管音频对象存储业务 (`hosted_storage`)

原生存储GB月，明确存储等级、副本/保留及实际日历/部分月约定。保留请求前及事件间存储资源，不是传输GB；calc_suppliers。

- 选定流：托管音频对象存储业务
- 流属性/单位：存储数据时长 / GB-month
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 内容分发网络音频数据交付业务 (`cdn_delivery`)

实际供应商原生出口GB/接口/协议层/地域及缓存填充/请求/闲置/生命周期范围。源站流量不证明有效端点音频时长；calc_suppliers。

- 选定流：内容分发网络音频数据交付业务
- 流属性/单位：数据量 / GB
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 预留音频流平台业务 (`streaming_platform`)

实际预留平台小时、准入并发/容量、质量及完整或互斥生命周期，含零使用基线，不是另一项内容制作许可；calc_suppliers。

- 选定流：预留音频流平台业务
- 流属性/单位：平台预留时长 / h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 音频编码执行业务 (`encoding_execution`)

仅实际供应商原生编码任务/尝试单位，明确输入时长/编码/声道范围；失败/额外自适应码率呈现保留工作量。不是完整收听者或媒体小时输出；calc_suppliers。

- 选定流：音频编码执行业务
- 流属性/单位：执行次数 / execution
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 音频流互联网转接传输业务 (`origin_transit`)

实际原生转接GB，与内容分发/接入包互斥，不将路径副本相加为唯一有效载荷；calc_suppliers。

- 选定流：音频流互联网转接传输业务
- 流属性/单位：数据量 / GB
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 音频流互联网上行链路预留业务 (`reserved_uplink`)

实际预留链路小时，明确端点/带宽/可用性，含零使用期间；仅有无重叠证据时分离变量转接；calc_suppliers。

- 选定流：音频流互联网上行链路预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 流式音频内容业务，声明功能画像 (`audio_service`)

一种所选画像特定单位：实际期限访问权益、一个接收者技术接收媒体小时、一个端点技术渲染媒体小时或一个具证收听者墙钟小时。profile_entitlement/profile_received/profile_rendered/profile_listener定义不同功能，不因计数单位相同而互换。

- 选定流：流式音频内容业务，声明功能画像
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 采集协议：`cp_media`
- 来源：`unsd-cpc3-2025`; `itu-l1410-2024`

##### 废物流

##### 基本流

### 过程：接入、技术接收及声明收听 (`receiving`)

#### 输入

##### 产品流

###### 音频接收及渲染电力 (`receiving_electricity`)

实际交流终端用电；无重叠分时/模式计量仅含一次可归属固定就绪、闲置及制冷/供电损耗。采用实际资源窗口及内容群组规则；calc_energy。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_receiving_electricity)
  - 上限：max(H_receiving_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 receiving_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 音频流智能手机 (`reader_phone`)

实际固定无线局域网/移动接收/渲染硬件，分别分配其他/离线使用。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：音频流智能手机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 音频流平板电脑 (`reader_tablet`)

实际平板端点，其他设备路线不强制加入。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：音频流平板电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 音频流便携式电脑 (`reader_laptop`)

实际便携式电脑端点，声明浏览器/应用/解码范围。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：音频流便携式电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 音频流台式电脑 (`reader_desktop`)

实际台式端点，仅单独计其相应独立组成。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：音频流台式电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 联网智能扬声器 (`smart_speaker`)

实际集成流接收/解码/放大/扬声器，不重复独立组成存量。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：联网智能扬声器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 网络音频播放器 (`network_player`)

仅未已含手机/智能扬声器/完整接收机的实际独立播放器/解码器。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：网络音频播放器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 车载网络音频接收机 (`car_receiver`)

实际增量/归属车载音频接收机及供电范围。车辆驱动不自动由收听引起，任何行程分配须另证。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：车载网络音频接收机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_car_receiver)
  - 上限：max(H_car_receiver)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 car_receiver
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 音频收听耳机 (`headphones`)

实际独立有线/无线耳机，含实际集成电池/充电边界，不重复智能扬声器输出或内含电池。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：音频收听耳机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 独立音频播放扬声器 (`external_speaker`)

完整接收套件之外实际独立扬声器/放大总成。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：独立音频播放扬声器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 网络音频录制端点 (`machine_recorder`)

条件性实际机器接收/录制端点，不假定人收听；明确技术接收/渲染功能。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：网络音频录制端点
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 音频接收场所路由器 (`reader_router`)

仅未含完整采购接入生命周期的实际客户设备，不按每流请求重复完整路由器。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：音频接收场所路由器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 音频固定互联网接入预留业务 (`fixed_access`)

实际原生固定连接小时及质量/路线生命周期，具有有理由音频份额及零使用基线；完整业务替换内含客户设备/网络阶段；calc_suppliers。

- 选定流：音频固定互联网接入预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 音频移动数据传输业务 (`mobile_access`)

实际供应商原生移动数据GB/接口/质量及完整或互斥生命周期。不将订户额度视为交付音频，不遗漏与负载无关基线；calc_suppliers。

- 选定流：音频移动数据传输业务
- 流属性/单位：数据量 / GB
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 音频移动接入预留业务 (`mobile_reservation`)

条件性原生接入小时，音频字节为零时保留实际预留覆盖/容量/质量；仅与完整移动传输互斥；calc_suppliers。

- 选定流：音频移动接入预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：设施、冷却及维护 (`facilities`)

#### 输入

##### 产品流

###### 音频业务设施结构钢 (`site_steel`)

实际设施结构净存量，不重复完整建筑。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：音频业务设施结构钢
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 音频业务基础混凝土 (`site_concrete`)

实际可归属基础净存量。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：音频业务基础混凝土
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 固定式铅酸备用蓄电池 (`backup_battery`)

仅实际铅酸备用体系/净存量，其他化学体系须不同卡片。 实测物理存量及匹配实际资源窗口日历寿命份额；calc_assets。

- 选定流：固定式铅酸备用蓄电池
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 轻型商用车辆运输业务 (`maintenance_transport`)

分别记录实际初始资产部署、观测期间维护及回收阶段；calc_transport。

- 选定流：轻型商用车辆运输业务
- 流属性/单位：车辆里程 / vehicle-km
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：`itu-l1410-2024`

###### 柴油 (`backup_diesel`)

由燃料平衡确定实际备用发电机柴油，与采购发电电力互斥；calc_utilities。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_backup_diesel)
  - 上限：max(H_backup_diesel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 backup_diesel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 音频业务冷却自来水 (`cooling_water`)

实际外部补充水，保留完整溶液质量及有据水组分分数；calc_cooling。

- 选定流：音频业务冷却自来水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_water)
  - 上限：max(H_cooling_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 1,1,1,2-四氟乙烷制冷剂（R134a） (`r134a_input`)

仅单独采购散装R134a补充，或有独立证据且未含设备LCI的设备阶段充注。完整设备LCI已含工厂预充仅为内含库存带入，不再作为本卡散装投入。其他制冷剂须不同卡片；calc_cooling。

- 选定流：1,1,1,2-四氟乙烷制冷剂（R134a）
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`epa-refrigerant-2020`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 回收可用R134a制冷剂 (`r134a_product`)

仅具有可用规格及接收方证据的外部转移产品，替代废物分类仅计一次，不自动计避免生产收益；calc_cooling。

- 选定流：回收可用R134a制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`epa-refrigerant-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_product)
  - 上限：max(H_r134a_product)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_product
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

###### 送外部处理的冷却排污废水 (`cooling_blowdown`)

仅转送明确外部废水处理的废溶液，直接环境排放不是本废物流；calc_cooling。

- 选定流：送外部处理的冷却排污废水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_blowdown)
  - 上限：max(H_cooling_blowdown)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_blowdown
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送回收的废R134a制冷剂 (`r134a_waste`)

实际外部送回收废物批次，不与可用返还产品或内部回收同批重复；calc_cooling。

- 选定流：送回收的废R134a制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`epa-refrigerant-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_waste)
  - 上限：max(H_r134a_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 向空气排放的化石二氧化碳 (`combustion_co2`)

实际向空气化石燃烧，采用测量或有据燃料碳平衡；44/12为二氧化碳/碳质量化学计量推导，不是ITU排放因子；calc_utilities。

- 选定流：向空气排放的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_combustion_co2)
  - 上限：max(H_combustion_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 combustion_co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却向空气排放的水蒸气 (`water_vapour`)

实际向空气水组分蒸发，与夹带液态飘水分开；calc_cooling。

- 选定流：冷却向空气排放的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_vapour)
  - 上限：max(H_water_vapour)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_vapour
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却飘水向空气排放的液态水 (`water_drift`)

实际飘水水组分千克进入空气，溶质须实际独立基本流卡，不隐藏于水质量；calc_cooling。

- 选定流：冷却飘水向空气排放的液态水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_drift)
  - 上限：max(H_water_drift)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_drift
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却向地表淡水排放的液态水 (`water_discharge`)

仅实际获准直接向地表淡水排放、水组分千克及已知受纳介质。不同水体及实际溶质须各自卡片；calc_cooling。

- 选定流：冷却向地表淡水排放的液态水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_discharge)
  - 上限：max(H_water_discharge)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_discharge
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 向空气排放的1,1,1,2-四氟乙烷（R134a） (`r134a_air`)

完整设备加钢瓶边界实际测量/平衡得到的R134a向空气释放；calc_cooling。

- 选定流：向空气排放的1,1,1,2-四氟乙烷（R134a）
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`epa-refrigerant-2020`

### 过程：匹配音频资产退役及处理 (`retirement`)

#### 输入

##### 产品流

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 退役音频制作工作站 (`retired_production_workstation`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役音频制作工作站
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_production_workstation)
  - 上限：max(H_retired_production_workstation)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_production_workstation
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役音频录音话筒 (`retired_production_microphone`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役音频录音话筒
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_production_microphone)
  - 上限：max(H_retired_production_microphone)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_production_microphone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役音频录音接口设备 (`retired_production_interface`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役音频录音接口设备
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_production_interface)
  - 上限：max(H_retired_production_interface)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_production_interface
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役便携式音频现场录音机 (`retired_production_recorder`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役便携式音频现场录音机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_production_recorder)
  - 上限：max(H_retired_production_recorder)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_production_recorder
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役音频调音台 (`retired_production_mixer`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役音频调音台
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_production_mixer)
  - 上限：max(H_retired_production_mixer)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_production_mixer
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役录音室监听扬声器 (`retired_production_monitor`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役录音室监听扬声器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_production_monitor)
  - 上限：max(H_retired_production_monitor)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_production_monitor
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役录音室监听耳机 (`retired_production_headphone`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役录音室监听耳机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_production_headphone)
  - 上限：max(H_retired_production_headphone)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_production_headphone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役音频制作用原声钢琴 (`retired_production_piano`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役音频制作用原声钢琴
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_production_piano)
  - 上限：max(H_retired_production_piano)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_production_piano
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役电子音乐键盘 (`retired_production_keyboard`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役电子音乐键盘
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_production_keyboard)
  - 上限：max(H_retired_production_keyboard)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_production_keyboard
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役直播音频贡献编码器 (`retired_capture_encoder`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役直播音频贡献编码器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_capture_encoder)
  - 上限：max(H_retired_capture_encoder)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_capture_encoder
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役直播音频贡献通信终端 (`retired_capture_terminal`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役直播音频贡献通信终端
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_capture_terminal)
  - 上限：max(H_retired_capture_terminal)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_capture_terminal
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役音频流源站服务器 (`retired_origin_server`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役音频流源站服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_origin_server)
  - 上限：max(H_retired_origin_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_origin_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役音频流缓存服务器 (`retired_cache_server`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役音频流缓存服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_cache_server)
  - 上限：max(H_retired_cache_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_cache_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役音频母带及流送存储设备 (`retired_audio_storage`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役音频母带及流送存储设备
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_audio_storage)
  - 上限：max(H_retired_audio_storage)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_audio_storage
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役音频流站点路由器 (`retired_delivery_router`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役音频流站点路由器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_delivery_router)
  - 上限：max(H_retired_delivery_router)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_delivery_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役音频流站点以太网电缆 (`retired_site_cable`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役音频流站点以太网电缆
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_site_cable)
  - 上限：max(H_retired_site_cable)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_site_cable
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役音频流智能手机 (`retired_reader_phone`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役音频流智能手机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_reader_phone)
  - 上限：max(H_retired_reader_phone)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_reader_phone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役音频流平板电脑 (`retired_reader_tablet`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役音频流平板电脑
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_reader_tablet)
  - 上限：max(H_retired_reader_tablet)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_reader_tablet
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役音频流便携式电脑 (`retired_reader_laptop`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役音频流便携式电脑
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_reader_laptop)
  - 上限：max(H_retired_reader_laptop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_reader_laptop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役音频流台式电脑 (`retired_reader_desktop`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役音频流台式电脑
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_reader_desktop)
  - 上限：max(H_retired_reader_desktop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_reader_desktop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役联网智能扬声器 (`retired_smart_speaker`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役联网智能扬声器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_smart_speaker)
  - 上限：max(H_retired_smart_speaker)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_smart_speaker
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役网络音频播放器 (`retired_network_player`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役网络音频播放器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_network_player)
  - 上限：max(H_retired_network_player)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_network_player
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役车载网络音频接收机 (`retired_car_receiver`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役车载网络音频接收机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_car_receiver)
  - 上限：max(H_retired_car_receiver)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_car_receiver
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役音频收听耳机 (`retired_headphones`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役音频收听耳机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_headphones)
  - 上限：max(H_retired_headphones)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_headphones
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役独立音频播放扬声器 (`retired_external_speaker`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役独立音频播放扬声器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_external_speaker)
  - 上限：max(H_retired_external_speaker)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_external_speaker
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役网络音频录制端点 (`retired_machine_recorder`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役网络音频录制端点
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_machine_recorder)
  - 上限：max(H_retired_machine_recorder)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_machine_recorder
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役音频接收场所路由器 (`retired_reader_router`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役音频接收场所路由器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_reader_router)
  - 上限：max(H_retired_reader_router)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_reader_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役音频业务设施结构钢 (`retired_site_steel`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役音频业务设施结构钢
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_site_steel)
  - 上限：max(H_retired_site_steel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_site_steel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役音频业务基础混凝土 (`retired_site_concrete`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役音频业务基础混凝土
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_site_concrete)
  - 上限：max(H_retired_site_concrete)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_site_concrete
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役固定式铅酸备用蓄电池 (`retired_backup_battery`)

仅本匹配实体资产/群组。采用一个互斥实测原生质量桥及日历/事件模式；calc_retirement。

- 选定流：退役固定式铅酸备用蓄电池
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节本行适用计算确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_backup_battery)
  - 上限：max(H_retired_backup_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_backup_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流


## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocation_resource` | 共享音频及ICT资源 | 优先专用计量/合同/工作记录并拆分可分离功能。采用有据制作投入、采样/媒体处理、存储/容量时长、预留或实际网络使用及完整受益者总量分配剩余实体资源。固定就绪与负载工作分别保留。各资源至作品及作品至复用划分分别具有自己的完整分母且应用一次；最终行采用合并归属，仅按匹配D归一化一次。收入/版税不是默认环境驱动量，有理由备选须明确敏感性分析。 | `itu-l1410-2024` |
| `allocation_content` | 原创、直播及复用音频 | 先按真实制作窗口建立原创及各增量修订/重制B_c，再分配至流送/直播/录制/许可/其他受益者。内容投入/复用份额应用一次，编码呈现形式不是新创作节目。采购完整母带/节目与相同自有制作为互斥方案。历史资产制作窗口T/L与内容复用/寿命份额不同；绝不用内容复用分数代设备寿命，不裁历史创作至当前W，也不重复同一当前制作投入。未知复用/寿命保持待审，不假定无限未来播放。 | `itu-l1410-2024` |
| `allocation_pools` | 请求前、缓存及闲置资源 | 对各互斥日历池，将全部准备/持有存储/刷新/预留/闲置资源核对至所选请求群组或持续权益、其他功能及明确未完成/未来/未解决池。应用一次有据完整权重划分，即使变量字节为零，所选份额仍进入分子。未解决量保留为缺口，实质时阻断完整结果；不虚构成功请求，不将未使用资源移出全部单位结果。失败工作、推测预取及广告保留实际可归属负担而不变为目标输出。 | `itu-l1410-2024`; `rfc9317-2022` |
| `allocation_lifecycle` | 供应商、客户端、资本及回收 | 完整供应商生命周期替代一次内含设备/能耗/制冷/软件/网络/寿命终结，部分混合组成须互斥。客户端硬件资本用在役日历寿命，实际技术/收听活动可另作相对全部其他/离线工作的有理由份额。按真实速度、静音及后台状态区分接收媒体时间、渲染媒体时间及人墙钟时间。不自动计避免光盘/实体录音/出行、回收或回收制冷剂收益；比较须匹配功能、质量、人使用及生命周期边界。 | `itu-l1410-2024` |


## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_media` | delivery; receiving | 参考画像、时间线及收听证据 | 合同/请求/播放器/端点及使用研究记录 | 画像；时间模式；作品/节目/版本/请求片段；直播/点播；权益/席位、所售期限定义/时长日历层及实际期限区间；W/时区/UTC；完整准入请求群组含失败/开放/删失；端点/接收者/遍历标识；编码/声道/采样/时间戳时钟及复位/回绕；有效已接收帧/解密/初始化；渲染采样事件；速度/跳转/重播/停顿/掉线/静音/后台/内容静默/广告/预取；实际人收听区间/规则/证据/不确定性；D | 将源媒体清单/时间线与实际端点帧及渲染区间核对；去重重试/自适应码率/范围片段而保留工作量。按有据时钟/采样率推导媒体秒，剔除跳转，分别保留墙钟及人区间并集。仅请求/界面/字节/HTTP响应或设备通电不是接收/渲染/收听证据。权益用W内同席位有效区间并集；群组模式保留全部尝试请求及各真实终局和必需支持闭合的证据；截止不是失败，开放/删失/支持缺口仅允许明确部分/期间/情景报告 | Item(s); media s; wall s; calendar time | 逐准入请求/帧/渲染区间/期限变化；披露研究抽样 | 完整画像特定实际窗口：W权益区间、完整请求群组或明确部分同W吞吐；明确抽样/缺口 | 全部所选内容/画像资源及实际端点/收听者范围 | 每参考流 | 原始日志、定义、校准、供应商范围、池/群组平衡及不确定性 |
| `cp_content` | production; live_capture; delivery | 原创及更新清单和复用 | 作品/母带/版本、许可及有日期制作记录 | 作品/版本/群组；原创及增量准备/重制；实际历史制作窗口/计量/资产日期/日历寿命/寿命终结/出行；作曲/演出/演播投入；采购母带/节目数量及供应商生命周期；全部直播/录制/许可/其他受益者及权重；内容份额及资产份额 | 先按实际制作日期建立B_c物理原创/更新清单，再分配至全部内容受益者。当前流送窗口绝不替代历史制作窗口。追溯采购完整供应及互斥自有制作。投入工时及费用是活动/分配记录，不是基本排放或能量 | Item(s); effort-h; source physical units | 逐原创/更新/许可/复用及实际制作窗口 | 完整画像特定实际窗口：W权益区间、完整请求群组或明确部分同W吞吐；明确抽样/缺口 | 全部所选内容/画像资源及实际端点/收听者范围 | 每参考流 | 原始日志、定义、校准、供应商范围、池/群组平衡及不确定性 |
| `cp_energy` | production; live_capture; delivery; receiving | 实际音频/信息设备/设施用电 | 校准计量及实际模式抽样 | 资源/站点/设备/总成；交流电压/组合；实际画像资源窗口；分时电量/模式/群体；充电/放大/闲置/制冷/备用边界；完整分配池及份额 | 核对无重叠站点/设备/电网/发电机计量；按代表性抽样积分实际模式功率/时长。历史内容用其自身制作计量，不裁当前年度，不假定铭牌消耗 | kWh; h | 实际匹配资源窗口内分时/季节/模式 | 完整画像特定实际窗口：W权益区间、完整请求群组或明确部分同W吞吐；明确抽样/缺口 | 全部所选内容/画像资源及实际端点/收听者范围 | 每参考流 | 原始日志、定义、校准、供应商范围、池/群组平衡及不确定性 |
| `cp_assets` | production; live_capture; delivery; receiving; facilities | 物理存量及日历寿命 | 工程/资产/群组及供应商记录 | 资产/型号/序列/配置；净Item(s)/千克/实体米；集成组成；安装/退役/持有日期；互斥存量变化片；实际制作或业务资源窗口；在役日历交集T；有据日历寿命L；份额及全部受益者 | 核对实体存量、总成范围及变化、复用/租赁设备及实际自有/供应商重叠。在役时间含关机/睡眠/闲置；活跃渲染/收听时间仅作另一个分配键。历史制作设备属于其制作窗口，不属当前流送W | Item(s); kg; m; calendar time | 逐存量变化及实际匹配窗口 | 完整画像特定实际窗口：W权益区间、完整请求群组或明确部分同W吞吐；明确抽样/缺口 | 全部所选内容/画像资源及实际端点/收听者范围 | 每参考流 | 原始日志、定义、校准、供应商范围、池/群组平衡及不确定性 |
| `cp_suppliers` | live_capture; delivery; receiving | 原生生命周期供应及闲置池 | 供应商原始清单、预留及计数 | 供应商/地域/阶段；实际实例小时/GB月/GB/小时/执行；平台/编码/链路/存储等级/容量/声道/副本；日历月/部分约定；原生接口/协议层及尝试；完整/部分资本/使用/供电/制冷/内容/网络/终端/寿命终结；资源窗口；零使用/请求前/事件间池及全部受益者/份额 | 核验供应商原生单位/等级及生命周期，再采用完整包或互斥基线/变量/阶段。核对完整日历持有/闲置池，不只可计费输出流量。不将字节/任务/额度/成本转换成人收听或有效端点媒体时间。其他原生单位须独立原子卡及证据 | instance-h; GB-month; GB; h; execution | 逐预留/使用/月及完整资源池 | 完整画像特定实际窗口：W权益区间、完整请求群组或明确部分同W吞吐；明确抽样/缺口 | 全部所选内容/画像资源及实际端点/收听者范围 | 每参考流 | 原始日志、定义、校准、供应商范围、池/群组平衡及不确定性 |
| `cp_transport` | production; live_capture; facilities | 制作出行、资本部署、维修及回收 | 有日期行程、工单及关联资产/群组路线 | 阶段/日期/工作/资产/群组；实际资源窗口；原生旅客/车辆公里、等级/乘员/动力；初始全寿命部署及回收路线；关联日历T/L；实际维修及更换部署；供应商覆盖及份额 | 实际制作/支撑及维修直接用观测行程，不二次摊销。初始资本及年度等效回收遵循匹配资产/群组T/L；实际有日期回收要求一致事件/制造模式。旅客及车辆距离分开，不重复完整运输加内含燃料 | passenger-km; vehicle-km | 逐有日期行程/阶段及匹配全寿命路线 | 完整画像特定实际窗口：W权益区间、完整请求群组或明确部分同W吞吐；明确抽样/缺口 | 全部所选内容/画像资源及实际端点/收听者范围 | 每参考流 | 原始日志、定义、校准、供应商范围、池/群组平衡及不确定性 |
| `cp_utilities` | facilities | 备用燃料及排放 | 燃料库存、发电机计量及烟气/碳证据 | 期初/收入/期末/外部转移；柴油千克；发电边界；化石碳分数/氧化率或实测烟气千克；份额 分批燃料碳源与碳含量、各来源氧化及捕集量、净排放测量边界、净排放中化石份额及依据。 各燃料批次期初期末、外部收发、燃烧设备进料表、燃前泄漏和报废的实测质量及去向、已记供应负担。 | 核对全部库存转移及实测使用，不假定排放/含碳分数。发电电力不再作为采购供应加入 按来源核对各股净排放与同边界总量。 | kg; kWh | 逐燃料/使用事件及匹配资源窗口平衡 | 完整画像特定实际窗口：W权益区间、完整请求群组或明确部分同W吞吐；明确抽样/缺口 | 全部所选内容/画像资源及实际端点/收听者范围 | 每参考流 | 原始日志、定义、校准、供应商范围、池/群组平衡及不确定性 |
| `cp_cooling` | facilities | 水组分及化学库存 | 计量、组成/密度及整系统充注/转移记录 | 全部入口/出口/库存；溶液千克或原始立方米；实际温度/组成/密度千克每立方米；水分数；水组分千克；蒸气/飘水/排污/直接淡水及污染物；设备加钢瓶R134a期初末、单购散装及设备内含预充、设备LCI充注覆盖/缺口、设备内充注带入带出及回收散装可用/废物批次/接收者、内部回收；份额 | 一个完整设备加储存边界。立方米按有据有限正密度转溶液千克一次，再按有据有限水分数[0,1]转水千克；平衡用水组分千克，废溶液流保留全质量。设备LCI已含设备内充注仅进入库存核对，不作为第二次散装采购。各转出批次按仍含于设备的充注或单独回收散装可用/废物择一追溯，绝不两者并计。内部化学品回收/再充注相抵，不扣两次 | kg | 逐转移/维护；月度/W平衡 | 完整画像特定实际窗口：W权益区间、完整请求群组或明确部分同W吞吐；明确抽样/缺口 | 全部所选内容/画像资源及实际端点/收听者范围 | 每参考流 | 原始日志、定义、校准、供应商范围、池/群组平衡及不确定性 |
| `cp_retirement` | retirement | 资产/群组质量及去向 | 校准净称重、群组及处理台账 | 资产/群组/型号/配置；数量或实际实体电缆米；匹配实测千克每件或千克每米；原生结构/电池千克；批量净称重；包装/内含部件；年度等效T/L或实际有日期事件；外部废物/可用/原位/未知去向分数；接收方/处理及供应商覆盖；份额 | 各废物卡匹配资产，选一个实测原生质量桥。分离建模生命周期寿命终结及实际资源窗口事件台账，并与制造/群组时间一致。未知/未回收去向不默认为收集废物或零 | kg; Item(s); physical m; calendar time | 逐实测批次/事件及匹配群组 | 完整画像特定实际窗口：W权益区间、完整请求群组或明确部分同W吞吐；明确抽样/缺口 | 全部所选内容/画像资源及实际端点/收听者范围 | 每参考流 | 原始日志、定义、校准、供应商范围、池/群组平衡及不确定性 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_media` | audio_service | 采用所选画像：权益D=Σ同席位W内合格区间并集/实际合同期限时长，仅限同质所售期限定义/日历约定及可比席位/目录/质量；绝不将不同月度/年度提供项相加为等效量，同种声明期限约定内自然日历日期长度差异仍用实际端点而不强制365日；接收D=Σ有效端点媒体秒/3600；渲染D=Σ具证实际渲染媒体秒/3600；收听者D=Σ各独立人合格墙钟区间并集/3600。媒体时间用实际时间戳/采样时钟证据处理回绕/复位/跳转/变速；同一次真实遍历内去重自适应码率/重传/范围片段，实际有意重播另计。仅各真实成员终局及必需支持均具证/闭合时，complete_cohort采用整个准入请求群组及全部期间输出/资源；未知/开放/删失仅可作部分/期间/情景，不按截止判失败。明确部分period_throughput采用同W输出/资源。失败/零输出请求仍为分子成员。要求有限正D，输出固定1Item(s)，不是推断收听者。 | cp_media | 一个所选功能单位 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `calc_content` | licensed_music; licensed_spoken; production resources | 先按实际历史制作计量、出行、有日期实体存量×制作窗口日历T/L及匹配寿命终结建立各原创/增量作品B_c，尚不除当前流送D。在各自完整总量上分别进行一次资源至作品及作品至受益者复用划分；合并归属进入最终物理行/D一次。采购完整母带/节目及其自有原创制作为互斥方案。complete_cohort纳入全部期间匹配B_c及更新；权益按证据将内容份额归至合格W权益功能；period_throughput仅纳同W制作并披露遗漏历史内容，绝不称完整生命周期。不再应用设备T/L，不重复B_c已含当前计量。 | cp_content; cp_assets; cp_energy; cp_media | 每参考流具体内容/物理投入 | `itu-l1410-2024` |
| `calc_energy` | production_electricity; capture_electricity; delivery_electricity; receiving_electricity | 各电力行=Σ(无重叠实际分时电量×一次最终可归属份额)/D；抽样时先实测模式功率×实际模式/群体时长积分。选择画像特定窗口：持续权益用合格W权益区间；complete_cohort用全部匹配请求/持有/制作期间；部分period_throughput仅W。历史B_c在复用份额前用其真实制作窗口，不裁当前W，不重复当前计量。将请求前、事件间、失败/预取及零使用日历池核对至全部受益者/群组/剩余桶；已分配闲置进入分子。充电/放大/制冷/供电损耗计一次，无电网/发电机/供应商重叠。 | cp_energy; cp_content; cp_media | 每参考流千瓦时 | `itu-l1410-2024` |
| `calc_assets` | production_workstation; production_microphone; production_interface; production_recorder; production_mixer; production_monitor; production_headphone; production_piano; production_keyboard; capture_encoder; capture_terminal; origin_server; cache_server; audio_storage; delivery_router; site_cable; reader_phone; reader_tablet; reader_laptop; reader_desktop; smart_speaker; network_player; car_receiver; headphones; external_speaker; machine_recorder; reader_router; site_steel; site_concrete; backup_battery | 各实体投入=Σ_s(互斥变化片s内净在役存量Item(s)/千克/实体米×T_s/L_s×一次最终可归属份额)/D。T_s为在役日历时长与真实画像特定资源窗口的交集，不是历史年龄或开机小时：合格W权益区间、实际历史B_c制作窗口、完整请求群组关联期间，或期间吞吐W。L_s为相同单位有据日历有效寿命；纳入关机/睡眠/闲置、实际存量变化，不重复完整套件/组成。内容复用为不同划分，不是设备寿命。已建B_c资产数量不再次摊销。 | cp_assets; cp_content; cp_media | 每参考流原生实体资产投入 | `itu-l1410-2024` |
| `calc_suppliers` | capture_link; delivery; fixed_access; mobile_access; mobile_reservation | 各具体供应商投入=匹配资源窗口内实际原生实例小时/GB月/GB/小时/执行×一次可归属份额/D。仅相加兼容资源，具有真实容量、地域、质量、副本及日历月约定。保留零使用预留及完整请求前/事件间持有池和全部受益者，不按仅流量消除基线。采用完整包或互斥基线/变量/阶段，不再计内含本地能耗/资本/制冷/网络/寿命终结。编码任务/字节及源站/内容分发输出，没有独立画像证据绝不转实际客户端渲染/收听者小时。未知供应商生命周期或池剩余阻断无支撑完整性。 | cp_suppliers; cp_media | 每参考流原生供应商投入 | `itu-l1410-2024` |
| `calc_transport` | production_rail; production_air; production_road; maintenance_transport | 适用真实资源窗口内实际有日期制作/支撑及维护/维修行程：Σ观测旅客公里或车辆公里×一次可归属份额/D，不二次乘T/L。初始资本部署：匹配全寿命部署路线×关联资产/群组日历T/L×一次份额/D；更换部署遵循更换资产，不是普通维修。回收采用匹配全寿命路线×年度等效T/L，或具有一致实际事件制造/寿命终结核对的实际有日期回收路线，绝不两者并计。实际返程/动员仅计一次，旅客及车辆单位和供应商覆盖分别保留。不假定出行由收听引起。 | cp_transport; cp_assets; cp_retirement; cp_media | 每参考流原生距离 | `itu-l1410-2024` |
| `calc_utilities` | backup_diesel; combustion_co2 | 燃料使用=期初+外部收入-期末-外部转出减燃前泄漏和报废量，核对实际发电机使用。柴油投入=(燃料使用+燃前损失)×一次份额/D。化石二氧化碳=(实测烟气千克或燃料千克×有据化石碳质量分数×有据氧化分数×44/12)×一次份额/D；择一方法。44/12由CO2/C分子质量平衡推导，不是有来源ITU默认排放因子。其他实际燃烧污染物须独立卡片/证据。不重复燃料加采购发电电力。 化石 CO2 行仅接收化石源净排放。按来源核算实际氧化为 CO2 的化石碳，折算后仅扣一次同源捕集量。实测量或因子已限定化石净排放时直接采用。对混合净烟气，以净 CO2 总质量乘有证据的净排放化石份额（0 至 1），生物源另列。不得直接套用燃料混配比、再次扣除捕集或重复分配。 各项按同一批次和质量基准互斥记录。燃烧因子仅适用于实际进入燃烧设备的燃料，按仪表核对。供应量含进料及燃前损失，已记供应负担不再计入。按实际去向另记泄漏或废物。实测排放与因子法择一。 | cp_utilities; cp_media | 每参考流千克 | `itu-l1410-2024` |
| `calc_cooling` | all cooling cards | 对全部水入口/出口/库存，实测立方米按实际有据温度/组成密度>0转溶液千克一次，再按水组分千克=溶液千克×有据水分数[0,1]转换。水平衡：组分期初+全部组分投入=组分期末+蒸气+液态飘水+送处理排污所含水+直接水排放+其他有据水出口；全部项为千克。废溶液产品/废物数量保留全溶液千克而非仅水。污染物/溶质输出及实际其他受纳水体须独立基本流卡。R134a释放=设备加钢瓶期初库存+全部外部收入/预充带入-期末库存-外部预充带出-废物转出-可用产品转出-其他有据外部转移。设备制造LCI已含工厂预充仅作为内含充注库存变动，绝不作第二次R134a采购；独立建模缺失充注须设备阶段无重叠证据。外部预充设备带出仅含仍在设备内充注；单独回收气体仅按可用产品或废物散装转出一次，不再计该设备带出。内部回收/再充注相抵，各物理批次仅分类一次。各实际交换×一次份额/D；负数/未闭合/未知残差保持待审，不默认损失分数/收益。 | cp_cooling; cp_media | 每参考流具体千克交换 | `itu-l1410-2024`; `epa-refrigerant-2020` |
| `calc_retirement` | retirement | 先匹配资产/群组，再选一个互斥净质量桥：直接校准批量净千克；设备Item(s)×匹配实测千克每件；实体站点电缆米×匹配实测千克每米；原生钢/混凝土/铅酸存量千克直接用。不采用固定设备重量、路线/纤芯长度替代或重复内含部件。年度等效生命周期寿命终结：Σ(净存量质量×实际资源窗口日历T/L×有据外部废物去向分数×一次份额)/D，变化片/寿命与制造相同；其建模最终去向，不是实际资源窗口处置。分离可用回收、原位/未回收及未知去向，分数核对至完整存量去向。实际有日期资源窗口退役台账仅在明确一致制造/群组/时间核对后进入，采用实测事件质量×去向×一次份额/D，不再乘T/L。绝不相加两模式或供应商已含寿命终结；实际无退役不消除建模全寿命寿命终结。处理接收方及可用/废物状态须有证据。 | cp_retirement; cp_assets; cp_media | 每参考流各匹配废物千克 | `itu-l1410-2024` |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | 证据 |
| --- | --- | --- | --- |
| quality_function | audio_service | 一种画像/内容/质量/端点及时间模式，实际采样时钟及媒体/墙钟时间证据。直播/录制及音乐/非音乐路线均保持适用，不按协议/品牌排除。分别标记静音/后台/内容静默/速度/重播/广告/失败或未知接收/渲染/收听，不由部分时长推断人或完整节目。 | `unsd-cpc3-2025`; `rfc9317-2022` |
| quality_windows | 内容、资本及请求群组 | 权益分子匹配合格W区间/内容份额及部分D。完整群组含全部尝试准入请求及全部期间实际内容/持有/交付/端点资源，各真实终局及必需支持须具证/闭合。开放/删失/未知终局或未闭合必需支持仅允许部分/期间/情景结果；披露或截止不能建立完成/失败。部分期间吞吐报告同W输出/资源及期初转入/期末转出/在制，绝不称完整每请求生命周期。历史B_c先按真实制作日期/计量/资产/寿命终结建立，再作一次内容复用划分；不裁当前W，不重复资产摊销。 | `itu-l1410-2024` |
| quality_pools | 完整资源及物料账 | 将互斥日历池含请求前/事件间存储、缓存刷新、闲置及预留基线，核对至所选群组、其他功能及明确未完成/未来/未解决桶。归属份额进入单位分子一次，不假定未来播放/无限内容寿命。区分实测/建模/不存在/缺失，要求原始实体记录、水组分/溶液及化学库存、原生退役质量及一致模式。未知或未闭合账保持待审，不为零。 | `itu-l1410-2024`; `epa-refrigerant-2020` |
| quality_identity | UUID及科学声明 | 官方原始直读身份/类型/属性/单位证据及本地完整性收据仅允许兼容UUID使用，不是新的在线认证、科学审批或完整研究认证。计数及能量身份不建立音频业务身份，也不建立固定码率/能耗/寿命/重量/收听者因子。未验证引用及供应商/内容/收听缺口保持明确。 | 官方身份响应及研究原始记录 |


## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_reference` | 参考及画像 | 要求固定1Item(s)、一种所选规范画像、全部限定及有限正匹配D。适用时核查实际权益区间、同质所售期限/日历层及可比席位/目录/质量和实际期限分母（不混合月度/年度或固定365日）、端点有效帧/媒体时钟、渲染实际采样及人墙钟区间证据。接收/渲染/收听者时间及权益不互换；仅字节、源站/内容分发传输、界面时长或未静音输出不能建立所选最终功能。去重技术副本而不消除其实际资源负担。 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `validate_temporal` | 全部清单及池 | 要求一致权益W分子/部分D、完整全部期间请求群组，或明确部分同W吞吐。保留失败/开放/删失请求及期初转入/期末转出/在制桥；完整结果要求各成员具证真实终局及全部必需支持闭合。任意截止既不是失败也不是完成；披露未解决终局/支持仅允许部分/期间/情景报告，绝不允许完整结果。不以年度分子除多期D。核验历史B_c在受益者分配前的制作窗口/计量/资产日历/寿命终结，不裁当前交付W。将全部请求前/事件间持有/闲置/日历池核对至全部群组/其他/未解决份额；剩余缺口阻断完整声明，不消除或归至虚构未来流送。 | `itu-l1410-2024` |
| `validate_finite` | 全部实体计算 | 原物理量有限非负；资源/内容份额、水/碳/氧化/去向分数有限[0,1]，完整权重/去向核对。D、各实际期限/月/年/窗口时长、采样/时间戳时钟率、有效日历寿命、密度、实测千克每件或千克每米桥、分配权重总量及各除数必须有限严格正。缺失/非有限/零负分母或无支撑单位/质量/时间转换须失败或明确待审，不默认零/一/通过。 | `itu-l1410-2024` |
| `validate_lifecycle` | 供应商、资本、物料及声明范围 | 核验完整供应商及组成阶段仅一次、资本日历交集及原生实测质量/寿命终结模式、初始部署及真实维护/回收。区分溶液质量及水组分千克、蒸气及液态飘水、外部废水处理及直接受纳介质和实际污染物。R134a设备加储存平衡在设备LCI已表示预充时仅按实际内含充注追踪库存，不另作散装采购；设备内带出充注及单独回收产品/废物为互斥物理批次，内部回收相抵。负数/未闭合/未知账不通过。比较须匹配内容/画像/质量/速度/端点/收听及生命周期；不采用通用千瓦时每GB、码率能耗或人收听者因子，不自动计避免产品/回收收益，不由机械检查声称科学审批。 | `itu-l1410-2024`; `epa-refrigerant-2020` |
| verify_fossil_origin | combustion_co2 | 本 PCR 自定校验规则。缺少化石来源证据时将化石 CO2 数量标为未解决，不得把未分源总量全部记为化石排放。 |  |
| verify_fuel_draw | backup_diesel | 本 PCR 自定校验规则。不得将库存差额直接当作燃烧量。核对燃料供应、设备进料和燃前损失，差额未解释时保留缺口。 |  |


## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一种声明功能的归因型互联网音频内容业务清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 匹配内容/直播点播路线、画像/质量/端点及时间资源范围，具有实际接入及客户端情景 |
| excluded_use | 互换接收/渲染/收听/权益，内容及通用技术平台混同，不匹配质量/广告/人使用边界，通用流量或收听者系数，无支撑完整生命周期 |
| required_metadata | 全部参考限定；准入请求群组及媒体/人/期限D；实际源/采样时钟/速度/遍历；内容原创/复用及资源窗口/池台账；供应商原生单位及资本/寿命终结模式 |
| required_quality_disclosure | 实际及建模接收/渲染/收听、静音/后台/内容静默/广告/预取/重试/失败、开放/删失请求及历史内容缺口、池剩余/闲置、供应商/终端/化学/退役不确定性及未验证身份 |
| update_trigger | 新内容/版本/权益/群组/窗口，直播或平台/编码/自适应码率/网络/设备变化，收听/端点定义、复用/寿命/去向或供应商原生单位变化 |


## 11. 数据源

| 来源标识 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes,30June2025,PDF418–419,441,444. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 流式音频数据范围不限音乐，技术流送83152、音乐下载84321及广播原创/节目/广播846区别 |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),§§7.2.2.4,7.2.3.5,7.3.2.3,7.3.3.1,7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT物品/业务生命周期、现实具体功能单位、资本/日历及共享分配/闲置注意。音频画像、历史群组/池及端点计算为自拟操作方法，不是原文提供因子 |
| rfc9317-2022 | standard | RFC9317 Operational Considerations for Streaming Media,October2022,§§1.1–1.2,3.4. https://www.rfc-editor.org/rfc/rfc9317.txt | 条件性流送及下载后播放、直播/点播及播放器/人或机器角色、预加载/刷新/截断缓存工作量。信息性高码率/开放互联网范围不缩窄CPC，不提供码率/能耗/收听因子 |
| rfc9111-2022 | standard | RFC9111 HTTP Caching,June2022,§§2,3.3–3.4,4.3.3. https://www.rfc-editor.org/rfc/rfc9111.txt | 条件性缓存/变体/不完整/范围/304语义，不保证完整音频帧、渲染、人收听或能耗 |
| epa-refrigerant-2020 | official_guidance | U.S.EPA Direct Fugitive Emissions from Refrigeration,Air Conditioning,Fire Suppression,and Industrial Gases,December2020,§§2.3,3.3. https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | 仅化学库存/收入/转出记录原则，完整内含充注/站点平衡及水组分方法为自拟应用，不采用默认泄漏/全球变暖潜势因子 |
