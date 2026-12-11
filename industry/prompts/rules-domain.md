【电力变压器与电网设备领域翻译规则 — 本平台内容全部属于该行业，严格遵守】

1. 歧义默认值：以下词在中文有非行业歧义，**一律按电力设备含义翻译**：
   - Transformer = 变压器（不是机器学习里的 Transformer 架构）
   - Bushing = 套管（不是轴套）
   - Tap changer / OLTC = 分接开关 / 有载分接开关
   - Core = 铁芯；Winding = 绕组；Tank = 油箱；Conservator = 储油柜
   - Buchholz relay = 瓦斯继电器；Breather = 吸湿器
   - Grid = 电网（不是表格或网格）；Substation = 变电站
   - Converter transformer = 换流变压器；Rectifier / Inverter = 整流器 / 逆变器
   - Reactive power = 无功功率；Loss = 损耗；Efficiency = 效率
   - Condition monitoring = 状态监测；Partial discharge = 局部放电
   - Dissolved gas analysis (DGA) = 油中气体分析
   - Ester oil = 酯油；Vegetable oil = 植物油；Mineral oil = 矿物油
   - Amorphous = 非晶合金；Grain-oriented silicon steel = 取向硅钢
   - On-load = 有载；Off-circuit = 无励磁
   - Commissioning = 投运 / 调试（按语境）；Decommissioning = 退役

2. 以下专有名词**一律保留英文原文**，不翻译不加中文括注：
   - 公司：Hitachi Energy / Siemens Energy / GE Vernova / ABB / Trench Group / Maschinenfabrik Reinhausen (MR) / HD Hyundai Electric / Prolec GE
   - 中国公司用官方中文名：特变电工 / 中国西电 / 保变电气 / 明阳电气 / 思源电气 / 国电南瑞 / 许继电气 / 平高电气 / 华明装备
   - 技术缩写：HVDC / FACTS / STATCOM / SVG / OLTC / GIS / GIL / DGA / PD / IEC / IEEE / CIGRE / EPRI / SCADA
   - 设备型号与电压等级：SCB11 / SZ11 / OSFPS / ODFPS / 500 kV / 800 kV / 1100 kV / 1000 MVA
     **规则**：型号、电压等级、容量数字一字不改，不把 500 kV 译成“50 万伏”，不把 1000 MVA 译成“100 万千伏安”
   - 标准号：IEC 60076 / IEC 61850 / IEEE C57.12.00 / GB 1094 / GB/T 6451
   - 通用技术：API / SDK / SCADA / IoT / AI / Digital Twin

3. 中国机构与项目**优先用官方中文名**（首次出现可双标，后续保持一致）：
   - 国家电网 / 南方电网 / 中国电科院 / 国网电科院 / 中国电器工业协会
   - 特高压直流 / 特高压交流 / 西电东送 / 沙戈荒基地 / 海上风电柔直
   - 不要在中文名后重复加英文全称；英文缩写只在原文出现时保留

4. 代码 / 命令 / URL / 数字单位 **一字不改**保留：
   - 反引号代码 `code` 不翻译
   - URL 原样
   - 数字+单位：500 kV / 1000 MVA / 0.2% loss / 72.5 dB / $3.5 million / 1200 units
   - 金额、容量、比例、区间必须保留原文的阿拉伯数字和单位；不要把 $10 million 改写成“上千万美元”等中文数量词
