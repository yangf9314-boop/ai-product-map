// Content is local. IDs also serve as stable links between notes, projects and tools.
const workTypes=['项目案例','行业研究','产品拆解','商业分析','个人思考'];
const resourceTypes=[['Prompt 提示词','Skills 技能库','Agent 智能体','Workflow 工作流'],['AI News 资讯','GitHub 开源精选','热门榜单'],['Wiki 知识库','FAQ 问答库','思维模型','术语百科','模型选型与成本']];
const fields=['工具与实践','AI 发现','知识与速查'];
const catalog=[];
function add(id,cat,title,desc,status,tags,related,sections,extra={}){
 catalog.push({id,cat,title,desc,status,tags:tags.split(' '),related:related.split(' ').filter(Boolean),sections,...extra})
}
add('journal','项目案例','飞书日志助手','从会议纪要到个人工作日志，保留人工核对环节。','已验证首稿','个人实践 Agent','flow loop brief trace',[
 ['我的任务','把会议纪要、聊天记录和当天进度整理成一份可核实的工作日志。第一轮只验证能否读到资料，能否把多项零碎动作归为同一个目标。'],
 ['一次实际纠偏','最初的草稿容易把会议安排当作已经完成的个人工作。现在先识别谁在做、进展到哪一步，再按情境、任务、行动、结果组织文字。缺少证据就保留“待确认”。'],
 ['已经验证','完成私聊测试，并用两份测试文档生成首稿。人工复核时，纠正了任务归属和完成状态。'],
 ['尚待验证','固定资料的自动读取、定时生成和正式写入仍待验证。下次测试可比较原稿与修订稿中误记完成状态的条数。']
],{date:'12.29',art:'log',kind:'个人实践项目'})
add('sales','项目案例','AI 销售工作台','从日常跟进中发现可能遗漏的承诺，为销售提供复盘建议。','待补资料','AI产品 需求调研','interview intent evaluation business',[
 ['资料状态','已有方案讨论，仍需获取销售项目资料和一线反馈。下方是待验证的产品切入点，实际功能范围尚未确定。'],
 ['想解决的具体问题','销售每天复盘时，能否更快找到答应客户、但缺少完成记录的事项？先跟岗观察一次真实复盘，了解现有提醒方式和遗漏代价。'],
 ['对话示例 · 虚构','客户问“多少钱？”销售答“明天下午发报价单”。可提取承诺和时间，但若其他渠道的发送记录不可见，只能提示“请核对是否已发”。'],
 ['第一版取舍','有结构化截止时间的任务先用规则提醒。对散落在自由对话中的承诺尝试模型提取，并展示原句，让销售一键确认或纠正。'],
 ['如何验证','用一批人工核对的对话比较两种方案的漏报、误提醒，再观察销售复盘耗时和实际补跟进。点击建议不能直接证明转化增长。']
],{date:'12.30',art:'sales',kind:'AI 产品项目',tasks:['获取销售项目说明与现有工作台资料','约一线销售还原一次跟进过程','确认可用的脱敏样例和完成记录','与业务方对齐需要提醒和无需提醒的边界']})
add('refund','项目案例','退费分析看板','拆解退费规模、关联订单与服务环节，核对指标口径。','示例原型','数据产品 经营分析','business roi economy',[
 ['先确定统计对象','这里按订单支付月份形成同期群，在相同观察窗口内比较。退费订单率 = 发生退费的去重订单数 ÷ 支付订单数。部分退费也计入，同一单多次退款只数一次。'],
 ['金额和订单分开看','退费金额率 = 窗口内已退金额 ÷ 对应订单原实收金额。有些月份退费订单较少，却集中在高金额订单，两项指标可能反向变化。'],
 ['待核实','示例仅用于验证交互和计算。真实数据源、观察天数、财务到账日及退费原因分类都还需要对齐。若看资金流，需要另按退款到账日统计。']
],{date:'12.30',art:'refund',kind:'数据产品项目',widget:'refund'})
add('roi','项目案例','经营看板与分析 Agent','从统一指标定义到可复查的经营问答。','方向评审','数据产品 指标体系','business refund rag',[
 ['使用场景','周会里同一个问题来自不同的表。先统一指标定义和来源，管理者与一线岗位各自保留适合自己决策的视图。'],
 ['一次问数','“这个月 ROI 为什么变了？”先确认业务线、投入和回报的定义，再确认对比上月还是去年同期。如果本月还没结束，需对齐已过天数。'],
 ['数据与推断','查字典获取指标定义，用授权工具取两期数字，并把来源和计算过程附在回答里。收入、成本各自贡献可以拆算，活动是否导致变化仍需额外证据。'],
 ['项目进度','先从一线工作台验证动作，同时梳理指标定义和数据来源。完整问数效果待验证。']
],{art:'roi',date:'12.28',kind:'数据产品项目'})
add('industry','行业研究','留学学业支持的需求从哪里来？','从课程学习、在读支持到学业申诉，观察需求如何随阶段变化。','研究摘记','垂直行业 用户需求','business economy',[
 ['按需求阶段看','入学前后，学生需要衔接课程体系。在读阶段，课程难点和长期学习计划影响复购。遇到特殊学业问题时，服务转向材料、时限与规则的梳理。'],
 ['规模估算的陷阱','在读人数、当年出国人数和课程人次衡量不同对象。先对齐年份、地区和统计基数，再讨论可服务人群，避免把重叠人群相加。'],
 ['我的假设','如果服务体验能持续改善，复购与口碑可能比争夺新客更有价值。验证时需要按首次成交月份跟踪续费，并计入交付和退款成本。']
],{date:'12.28'})
add('teardown','产品拆解','销售日报应该在哪里打开？','对比推送和工作台两种路径，找到最少打断日常工作的方式。','方案比较','产品体验 交互','sales thought',[
 ['从今日任务出发','消息推送适合提醒临近到期的少量承诺，工作台适合批量核查。对每天几十条记录逐条推送，容易掩盖真正紧急的信息。'],
 ['值得测试的路径','工作台展示未核对条数，进入后按到期时间排列。每条建议都带原始证据和处理入口，外部已完成的任务可以标记并关闭。'],
 ['比较方案','给两组使用者相同的任务，记录完成时间、遗漏、重复处理和被打断次数。对比结果出来前，保留两种交互作为候选。']
],{date:'12.28'})
add('economy','商业分析','一条有用的 AI 建议值多少钱？','从调用单价追踪到有效结果，补上人工复核的成本。','方法笔记','单位经济 成本','cost sales',[
 ['先定义有用','建议要有事实依据，并对应一项值得处理的行动。对一批建议逐条复核，把漏掉的关键问题也记下来。'],
 ['示例测算','一次试验花费 20 元模型费用和 80 元复核费用，最终确认 50 条有效建议。每条有效建议的成本为 2 元。失败请求、重试都应计入总开销。'],
 ['怎样比较','固定同一批任务和同一套验收标准，再比较响应时间、遗漏与总费用。不要把节省的耗时和同一段工时的工资重复计入收益。']
],{date:'12.29'})
add('thought','个人思考','从公司看板到一线工作台','让数据帮助具体的人决定下一步行动。','产品思考','业务逻辑 决策','sales business roi',[
 ['两个视角','看板能告诉管理者转化率发生了变化，一线销售想知道的是今天先处理哪条线索。两者可以共用同一套定义，关注的时间尺度和操作入口却不同。'],
 ['顺序调整','从上游指标向下推演，有助于找到结果和过程之间的关系。从一次真实行动向上追踪，更容易发现哪些数据可以采集、哪些提醒能被使用。'],
 ['下一次访谈','先让对方展示最近一次决策，问清当时缺了什么信息，再讨论页面和指标。']
],{date:'12.28'})
add('video','个人思考','AI 产品经理能力地图 · 视频精读','31 分钟分享的九章摘要、工作案例与能力自查。','视频笔记','学习与复盘 评测','loop business trace',[
 ['阅读线索','重点看三个问题。模型为什么这样调用工具？答错时怎样找到出错环节？隔一个月还能否复现分析结果？'],
 ['原视频','转了码的刘公子《2027 年，大厂 AI 产品经理到底要会啥？》。摘要来自画面、内嵌字幕和章节说明。']
],{date:'12.30',url:'video-summary.html',link:'打开完整图文摘要'})

const [promptType,skillType,agentType,workflowType]=resourceTypes[0], [news,github,rank]=resourceTypes[1],[wiki,faq,mind,term,model]=resourceTypes[2];
function resource(id,cat,title,desc,tags,related,body,extra={}){
 add(id,cat,title,desc,extra.status||'',tags,related,body,{date:'12.29',...extra})
}
const flowSteps=[['汇集输入','当天会议纪要、交流记录和个人进度。标出日期、资料来源和发言人。'],['归并任务','按同一个工作目标合并动作，把会议里的团队安排和自己的行动分开。'],['核对证据','检查执行人和完成依据。缺少证据或来源冲突时，返回补充进度或标为待确认。'],['生成初稿','按情境、任务、行动、结果生成 STAR 日志，再列出未完成与待核实项。'],['人工复核','逐条核对原文，修正归属和完成状态。确认后才进入归档，自动写入仍待验证。']];
const daily='请将以下资料整理成工作日志。\n输入资料：{{工作资料}}\n先按工作目标合并零散动作。对每个目标按情境、任务、本人行动、可核实结果组织内容。会议中的团队计划不能算作本人成果。每项结果附材料依据，单列未完成和待确认项。';
resource('flow',workflowType,'Agent 日志工作流','从多份资料生成一份可核对的个人日志。','办公与效率 Agent 流程图','journal loop brief',[
 ['触发条件','工作日结束，准备好可使用的会议纪要、聊天记录和个人进度。点击流程节点查看每一步如何处理。'],
 ['异常分支','如果会议提到“下周接入自动写入”，而个人记录只有“私聊已收到草稿”，就保留收稿结果，把写入列为待办。'],
 ['交付物','一份带依据的日志初稿和待确认清单。复核后手动归档。']
],{widget:'flow',copy:daily,date:'12.30'})
resource('brief',promptType,'把工作资料整理成日志','区分计划、行动和实际结果，按目标组织一天的工作。','办公与效率 写作与表达','flow journal',[
 ['试用示例','输入“今天机器人生成首稿，下周计划自动写入”。预期输出应把生成首稿记为完成，自动写入记为待办。']
],{copy:daily,variable:'工作资料'})
resource('interview',promptType,'一线需求访谈提纲','用最近一次真实任务检查产品假设。','产品与设计 调研与分析','sales review',[
 ['使用方法','填入一个具体任务，例如销售结束当天工作前复盘跟进。将提纲用于访谈，记录真实操作和对方原话。']
],{copy:'我要了解{{任务}}。请写一份 15 分钟访谈提纲，先让用户还原最近一次操作，再追问触发条件、遇到的困难、当前替代办法和出错的影响。每个问题附一个中性追问。最后列出可能推翻我的需求假设的信号。',variable:'任务'})
resource('review',promptType,'产品方案评审清单','找出决策中最关键的假设与缺失证据。','思考与决策 产品与设计','sales decision',[
 ['交付示例','假设销售需要更多提醒。反例可能是已经收到太多提醒，真正缺少的是按优先级排序。下一步通过现场观察验证。']
],{copy:'评审以下方案：{{方案}}。用表格列出用户、希望改变的行为、现有替代、最关键假设、反例、最低成本的验证方式和停止条件。对证据不足的判断保留不确定性。',variable:'方案'})
resource('skill',skillType,'frontend-slides','将内容制作成可浏览的 HTML 演示文稿。','产品与设计 编程与开发','video opensource',[
 ['使用场景','产品评审、业务汇报和演讲展示。准备好大纲、页面要点和可使用的图片，交由兼容的编程助手按仓库说明制作。'],
 ['交付检查','在演示设备上试翻页、放大正文，确认图片和字体在离线环境下可用。']
],{url:'https://github.com/zarazhangrui/frontend-slides',link:'查看 GitHub 仓库'})
resource('agent',agentType,'日志助手 · 角色配置','约束日志助手的信息来源、判断边界和输出格式。','办公与效率 AI协作','flow journal brief',[
 ['输入约定','只用当前任务明确提供的资料。不同项目分开处理，遇到冲突先标出两方证据。'],['人工确认','保持草稿状态，直到用户检查所有归属和完成状态。']
],{copy:'你是个人工作日志助手。仅根据我提供的材料生成草稿，用目标合并任务。本人行动和团队决定分开写。没有完成证据就标为待确认。逐项列出事实依据、疑问和待办。未确认前不写入、不发送。'})
resource('news',news,'AI 编程助手如何参与产品调研','视频摘记 · 从浏览页面、记录截图到整理操作路径。','实用技巧 AI协作','video flow',[
 ['资料摘记','视频作者用 Agent 体验应用，再整理关键页面和操作路径。适合学习如何把观察任务写成可交付的调研要求。'],['复核方式','保留入口、关键动作与结束状态的截图，逐步核对是否完成指定操作。'],['来源说明','来自已整理的 B 站分享，原始讲述录于 2026 年 5 月。本页收录的是资料摘记，未连接实时资讯。']
],{date:'12.25',url:'https://www.bilibili.com/video/BV1t3SgzJEV7/?t=731',link:'查看视频对应章节'})
resource('opensource',github,'cc-connect','在消息平台与本地 AI 编程助手之间传递任务。','AI协作 开源','agent skill',[
 ['项目用途','把聊天作为任务入口，连接本地运行的 AI 助手。可用来探索如何从飞书发起一次日志整理。'],['试用前','先用测试资料验证消息能否到达对应的会话，再检查不同任务的上下文是否隔离。具体接入方式见项目说明。']
],{url:'https://github.com/chenhg5/cc-connect',link:'查看开源项目'})
resource('loop',wiki,'Agent 工作思路与执行循环','从目标到工具执行，再根据返回结果判断是否继续。','Agent 流程图','flow journal api',[
 ['如何拆任务','固定顺序的数据整理可以使用预设工作流。遇到资料缺失、工具选择和结果冲突时，再引入动态判断。'],['结束条件','已满足交付要求就输出结果。如果工具重复失败、缺少权限或需要人做决定，就停下并明确指出缺口。']
],{widget:'loop'})
resource('business',wiki,'经营逻辑与业务流程','沿订单追踪获客、成交、履约与退费的关系。','经营分析 业务逻辑','refund roi industry',[
 ['如何读这条链路','从一个人和一笔订单开始。区分线索、学员、订单、服务记录与退款记录，先认清每一行代表什么，再做关联汇总。'],
 ['两条分支','一位用户可以直接购买，也可能试听后再购买。计算试听转化时，需要在同一批实际试听的人里找后续成交，直购另算。'],
 ['退费如何影响结果','以一笔实收 1,000 元、部分退费 200 元的订单为例，净收款为 800 元。是否确认收入还取决于履约和财务口径。'],
 ['对账的顺序','先统一日期和订单范围，再把多笔退款按订单汇总，最后关联实收表。直接连明细可能重复计算原订单金额。']
],{widget:'business',date:'12.30'})
resource('evaluation',faq,'如何区分黑盒评测与白盒评测？','用一次销售承诺识别的错误定位两种评测。','评测 思考与决策','sales trace video',[
 ['看最终结果','输入一段对话，对照人工标注检查是否提取了正确的承诺、责任人和日期。'],['看执行过程','若日期错了，查原始消息的时间戳、上下文有没有截断、工具传参是否带时区，再看最终输出。'],['回归验证','保留这条失败样本，还要检查同一天、跨月、缺少日期等其他情况。']
])
resource('decision',mind,'第一性原理','从目标和不可改变的约束出发，检验习惯做法。','问题分析 决策判断','review sales',[
 ['思维步骤','写清最终目标，分离事实与假设。逐个移除假设，提出能满足目标的替代方案。'],
 ['应用案例','要降低漏跟进，必须做一份日报吗？如果漏掉的是有明确期限的事项，给现有任务列表加到期提示也值得测试。'],['适用边界','拆解不能代替用户观察。先核实遗漏的原因，再决定是否需要自动分析对话。']
],{widget:'flip'})
resource('tmodel',mind,'T 型思维','横向拆出可能原因，再纵向验证一个关键假设。','系统思考 数据分析','refund business',[
 ['思维步骤','先列出相互独立的解释，再用证据选择最值得深入的一支。把每次追问落到一个可检查的事实。'],['应用案例','退费率升高，先检查订单基数、退款人数、金额结构与统计变化。若退款人数稳定，沿大额订单下钻到交付记录。'],['适用边界','单个大额案例可以解释当期波动，未必能推断长期趋势。']
],{widget:'flip'})
for(const [id,t,d,example,contrast] of [
 ['rag','RAG · 检索增强生成','先找到相关资料，再让模型依据资料回答。','先查退款政策，再解释申请条件。','实时数值要从数据工具读取，不能只依赖政策文档。'],
 ['api','Function Calling · 工具调用','模型给出工具名称和参数，由应用程序校验并执行。','模型选择查询订单工具，应用检查权限后返回结果。','选择工具不等于操作成功，要检查实际返回。'],
 ['trace','Trace · 调用链','按顺序记录一次请求经过的关键步骤。','沿着输入、检索、模型调用和最终答案定位日期错误。','调用记录可检查系统行为，不能替代对结果的评价。'],
 ['intent','意图识别','根据用户表达与上下文判断想要完成的任务。','询问价格与表达价格太高需要不同回应。','询价不能单独证明有购买意愿。'],
 ['embed','Embedding · 向量表示','将文本表示成便于比较相似度的一组数字。','“物流到哪了”和“查快递”可被检索为相似问题。','语义接近不能保证答案相同。'],
 ['rerank','Reranker · 重排序','对检索得到的候选资料重新评估相关程度。','优先呈现与当前服务类型匹配的退费条款。','如果正确材料没有进入候选集，重排也找不回来。']
])resource(id,term,t,d,'AI应用 术语','loop evaluation',[['具体示例',example],['易混辨析',contrast]])
resource('cost',model,'模型选型与成本计算器','比较两种模型的用量、调用成本和有效任务成本。','Token 选型','economy evaluation',[
 ['如何选型','在相同的任务和验收标准下比较通过率、错误代价与延迟。先确定最低质量要求，再比较每次有效结果的费用。'],['估算方法','月费用由输入与输出 Token 分别计价后相加。每个有效结果成本按总费用除以预计通过次数计算。示例忽略缓存、阶梯计价及人工成本。']
],{widget:'cost',status:'自定义单价'})


resource('models',model,'从任务出发选择模型','对照销售跟进和日志助手，判断什么时候需要分类、检索、重排或生成。','模型选型 分类 生成','cost evaluation embed rerank',[
 ['判断类型 · 分类','从已经明确定义的标签中判断客户在询价还是申请退款。先对照标注样本检查最容易混淆的类别，低置信度的结果进入人工确认。'],
 ['找到资料 · Embedding','把用户问题和资料转换成可比较的向量。例如，用户说“钱什么时候回来”，也能找到讨论退款到账时间的说明。用已知答案检查前几条候选里有没有正确资料。'],
 ['挑选证据 · Reranker','在同一批候选里优先选择与问题最相关的片段。先排除过期政策，再评估正确条目是否排在前面，并比较增加的等待时间。'],
 ['整理文字 · 生成模型','依据原始记录生成结构化日志。比较能否处理最长的真实输入、能否读懂附件、是否遵守字段约束，以及有多少结论能在原文找到依据。'],
 ['怎么做选型记录','记录厂商、模型与版本、测试日期、输入类型和上下文上限。用同一批样本评估质量与时延，再把实际用量、报价和通过率填进成本计算器。']
])


// Public references link to the original authors. Project notes stay with their cases.
const sources=[
 "https://github.com/chenhg5/cc-connect",
 "https://github.com/zarazhangrui/frontend-slides",
 "https://github.com/op7418/guizang-ppt-skill",
 "https://github.com/anthropics/skills",
 "https://github.com/github/awesome-copilot",
 "https://github.com/openai/openai-cookbook",
 "https://www.anthropic.com/engineering/building-effective-agents",
 "https://openai.com/api/pricing/",
 "https://ai.google.dev/gemini-api/docs/pricing",
 "https://github.com/trending",
 "https://huggingface.co/papers",
 "https://www.anthropic.com/news",
 "https://github.com/promptfoo/promptfoo",
 "https://www.promptingguide.ai/zh",
 "https://github.com/anthropics/prompt-eng-interactive-tutorial",
 "https://github.com/langgenius/dify"
]
const references=[
 ['ppt',skillType,'guizang-ppt-skill','把方案整理为 HTML 演示文稿，适合做产品评审、演示和分享。','产品与设计',2],
 ['skills',skillType,'Anthropic Skills','按任务查看 Skill 的目录结构、指令和配套文件，参考如何封装可复用的操作。','AI 协作',3],
 ['copilot',agentType,'Awesome Copilot','社区整理的智能体、技能与项目指令，可以按开发任务寻找可用的配置。','编程与开发',4],
 ['cookbook',github,'OpenAI Cookbook','从示例中了解怎样调用模型、连接工具和组织评测，适合与自己的原型对照。','编程与开发',5],
 ['guide',agentType,'如何设计有效的 Agent','Anthropic 对工作流与智能体的区分，以及如何为任务选择足够简单的执行方式。','思考与决策',6],
 ['gemini',model,'Gemini API 定价','按模型核对输入、输出与缓存报价。比较时先统一计价单位和使用场景。','调研与分析',8],
 ['ranking',rank,'GitHub Trending','查看当前热门仓库，按时间范围和语言切换榜单。','编程与开发',9],
 ['papers',news,'Hugging Face Papers','跟踪每天的论文和社区讨论，从研究问题进入原文和相关代码。','调研与分析',10],
 ['updates',news,'Anthropic News','从发布方获取产品与研究动态，核对发布时间和原始说明。','AI 协作',11],
 ['testkit',github,'Promptfoo','用同一组输入比较不同模型和提示词的输出，整理可重复执行的评测用例。','编程与开发',12],
 ['prompting',promptType,'提示工程指南','中文提示词学习资料。按技巧或应用场景寻找示例并对照实际输出。','学习与生活',13],
 ['tutorial',promptType,'提示词交互教程','Anthropic 的练习材料，从基础提示词到样例、结构和复杂任务拆解。','学习与生活',14],
 ['dify',workflowType,'Dify','可视化搭建模型调用、检索与条件分支，用小样本验证业务工作流。','办公与效率',15]
]
for(const [id,cat,title,desc,tag,index] of references){
 const url=sources[index]
 resource(id,cat,title,desc,tag.replace(' ','')+' '+new URL(url).hostname,index===8?'models cost':index===6?'loop flow':index===12?'evaluation trace':'',[],{url,link:'访问原站',purpose:tag})
}
const groups=['全部','Prompt','Skill','Agent','工作流','开源','资讯','模型与成本']
const usage=['全部用途','AI 协作','思考与决策','编程与开发','产品与设计','调研与分析','办公与效率','学习与生活']
const attached={
 flow:'journal',agent:'journal',business:'refund',industry:'roi',teardown:'sales',economy:'sales',thought:'roi',
 loop:'t01',evaluation:'t03',decision:'t11',tmodel:'t12',rag:'t02',api:'t00',trace:'t03',intent:'t02',embed:'t02',rerank:'t02',video:'map'
}
const groupByCat={[promptType]:1,[skillType]:2,[agentType]:3,[workflowType]:4,[github]:5,[rank]:5,[news]:6,[model]:7}
const useByID={brief:6,interview:5,review:2,news:1,opensource:1,skill:4,cost:5,models:2}
const extras={journal:'agent',sales:'teardown economy',roi:'industry thought',t02:'embed rerank',t11:'decision',t12:'tmodel',models:'gemini',cost:'models gemini',loop:'guide',evaluation:'testkit',flow:'dify',brief:'tutorial',review:'prompting'}
for(const o of catalog){
 o.related=[...new Set(o.related.concat((extras[o.id]||'').split(' ').filter(Boolean)))]
 if(!o.purpose)o.purpose=usage[useByID[o.id]]||o.tags[0]
 if(o.id==='opensource')o.cat=skillType
}
