// 只收录可公开的内容。added 是本站收录日期。
// 修改此列表并推送到 main 后，Cloudflare Pages 会自动发布。
window.DISCOVERY_RESOURCES = [
  {
    featured: {cover: "notebook", label: "研究工具"},
    id: "notebooklm", title: "Gemini Notebook", category: "tools",
    summary: "原名 NotebookLM。把几份资料放进同一本笔记，提问时可以沿着引用回到原文。",
    reason: "读完发布会稿件再对照技术文档时，答案里的引用能帮你找到两份材料各自的说法。",
    how: "新建笔记本，添加两份讨论同一问题的资料。询问两者有哪些分歧，再点开引用逐条核对。",
    tags: ["资料研究", "引用溯源"], source: "Google", url: "https://notebook.google/",
    mark: "N", color: "#365C4B", added: "2026-12-03"
  },
  {
    featured: {cover: "prompt", label: "原创提示词"},
    id: "topic-brief", title: "把收藏变成三个选题", category: "prompts",
    summary: "给它一叠收藏和一类读者，拿回三个能动手试、能找到证据的选题角度。",
    reason: "同一条产品新闻，可以做成操作演示、对照测试或读者问答。先确定怎么验证，再决定写哪条。",
    how: "把读者、手头时间和两三条具体素材填进方括号，然后把整段提示词交给常用的对话模型。",
    tags: ["内容选题", "创作者"], source: "AI 发现局原创", url: "",
    prompt: "我为【目标读者】做内容，这次能投入【时间和工具】。以下是我的素材，每条保留原编号和来源。\n【粘贴素材】\n\n找出其中值得回答的三个不同问题。每个问题写出读者会在什么情境下遇到它、哪条素材能支持回答，以及我亲手可以做的一项小实验。给每个选题拟一个能说清具体收获的标题。最后挑一个最适合在现有时间内完成的，解释取舍。遇到证据不足的地方，请写出需要补找什么。",
    mark: "题", color: "#995527", added: "2026-12-03"
  },
  {
    featured: {cover: "spaces", label: "互动体验"},
    id: "hf-spaces", title: "Hugging Face Spaces", category: "tools",
    summary: "浏览开发者放上网的 AI 小实验，挑一个图像、声音或文字模型，当场试试效果。",
    reason: "看论文时碰到陌生模型，可以先在演示里试一个自己的例子，再决定是否值得下载。",
    how: "按任务筛选演示，先跑作者的样例，再换成自己的输入。打开项目说明，记下模型名称和限制。",
    tags: ["在线试玩", "模型演示"], source: "Hugging Face", url: "https://huggingface.co/spaces",
    mark: "HF", color: "#926619", added: "2026-12-03"
  },
  {
    id: "simon-willison", title: "Simon Willison", category: "voices",
    summary: "看一位开发者怎样测试模型、记录失败案例，再把零散实验写成可以复现的文章。",
    reason: "文章常把测试用的工具、提示和观察放在一起，方便读者自己跑一次。",
    how: "从首页的 AI 标签找一篇实验记录，照着作者的输入试一次，再改一个条件比较差异。",
    tags: ["实测笔记", "英文博客"], source: "Simon Willison", url: "https://simonwillison.net/",
    mark: "SW", color: "#645980", added: "2026-12-03"
  },
  {
    id: "gemini-free", title: "Gemini API 免费层级", category: "deals",
    summary: "在写应用前先用免费层级验证一个想法，官方账单说明列出了适用条件和额度入口。",
    reason: "很适合拿少量样本比较提示词效果，先确认所选模型支持免费调用。",
    how: "查看官方说明中的 Free 层级，打开模型价格与速率限制页面，在自己的项目中确认可用额度。",
    conditions: "仅适用于受支持的地区、账号和部分模型，部分项目需要验证。各模型额度会变动，按账号当前显示为准。",
    tags: ["免费额度", "开发测试"], source: "Google AI Studio", url: "https://aistudio.google.com/docs/billing",
    mark: "G", color: "#416EA0", added: "2026-12-03"
  },
  {
    id: "whisper", title: "Whisper", category: "open",
    summary: "把本地录音转成带时间信息的文字，剪播客、校字幕时先拿到一份能回听的初稿。",
    reason: "同一段访谈可以换不同大小的模型对照，听清人名和数字后再交稿。",
    how: "按项目说明准备环境与模型，用一小段自己有权处理的录音试转写。打开字幕文件，回听并校准专有名词。",
    tags: ["语音转写", "字幕"], source: "OpenAI · GitHub", url: "https://github.com/openai/whisper",
    mark: "W", color: "#3D6C65", added: "2026-12-03"
  },
  {
    id: "comfy-first", title: "在 ComfyUI 搭第一张图", category: "flows",
    summary: "从一张空画布开始，沿着节点把模型、文字提示、采样和输出接成一张能复用的图。",
    reason: "把工作流保存下来，下一次只改一个输入，就能观察哪一步真的影响了结果。",
    how: "按官方教程连接节点并生成第一张图。固定随机种子，只替换提示中的一个词，再对照两次输出。",
    tags: ["图像生成", "节点工作流"], source: "ComfyUI 官方文档", url: "https://docs.comfy.org/get_started/first_generation",
    mark: "C", color: "#655281", added: "2026-12-03"
  },
  {
    id: "transcript-edit", title: "从采访里挑出值得写的段落", category: "prompts",
    summary: "把逐字稿按主题整理成段落清单，保留原句和时间码，方便回听与剪辑。",
    reason: "给原话配上定位信息，写作时容易检查上下文，也能更快找到适合剪成短片的段落。",
    how: "先给逐字稿分段编号。有时间码就一起粘贴，再写清文章要回答的问题。",
    tags: ["采访整理", "内容编辑"], source: "AI 发现局原创", url: "",
    prompt: "我要用这段采访回答【文章要回答的问题】。以下是逐字稿：\n【贴入带段号或时间码的逐字稿】\n\n请挑出最值得写的三到五段。每段列出原始段号或时间码、说话人、一句逐字引语，以及它对主题有什么贡献。引语须能在材料里逐字找到。缺少说话人或时间码时标为未提供。最后写一个按阅读顺序排列的提纲，并指出哪一处还需要追访。",
    mark: "录", color: "#9B5C3B", added: "2026-12-03"
  },
  {
    id: "transformer-explainer", title: "Transformer Explainer", category: "tools",
    summary: "输入半句话，看词元怎样经过注意力层，又有哪些词排在下一步候选位置。",
    reason: "读到注意力或温度参数时，能马上换一个输入，看示意图上的数字怎样变化。",
    how: "先使用页面自带的例句，查看下一个词元的候选概率。改变温度，观察分布有何变化。",
    tags: ["交互可视化", "模型原理"], source: "Georgia Tech · Polo Club", url: "https://poloclub.github.io/transformer-explainer/",
    mark: "Tx", color: "#486697", added: "2026-12-03"
  },
  {
    id: "colab-free", title: "Colab 免费算力", category: "deals",
    summary: "在浏览器里打开 Python 笔记本，为短小的模型实验临时申请可用的计算资源。",
    reason: "复现开源项目的小示例时，可以先跑通输入和输出，再决定本机要装哪些东西。",
    how: "从官方常见问题了解资源限制，打开一个空白笔记本，按实验需要选择可用运行环境。",
    conditions: "免费运行时用于交互式计算。资源种类、使用时长和可用量会浮动，GPU 分配没有保证。",
    tags: ["免费算力", "Python"], source: "Google Colab", url: "https://research.google.com/colaboratory/faq.html",
    mark: "Co", color: "#95651C", added: "2026-12-03"
  },
  {
    id: "khazix", title: "数字生命卡兹克", category: "voices",
    summary: "这篇中文实践笔记讨论了一个具体问题：多个 AI 同时写代码，如何让项目继续容易维护。",
    reason: "原帖里的重构思路适合拿来检查自己的小项目，例如把散落在页面各处的资源整理进同一份数据。",
    how: "先看原帖，选一个你确实遇到的重复维护问题，记录改动前后的操作步骤。",
    tags: ["中文创作者", "AI 编程"], source: "数字生命卡兹克 · X", url: "https://x.com/Khazix0918/status/2126324185626734795",
    mark: "卡", color: "#84613B", added: "2026-12-03"
  },
  {
    id: "ollama", title: "Ollama", category: "open",
    summary: "在自己的电脑启动模型，拿同一份材料比较不同模型的回答风格与运行速度。",
    reason: "本地跑通后，可以反复修改提示词。模型版本和输入都能记下来，便于下次复测。",
    how: "根据系统安装官方版本，选择适合设备内存的本地模型。用相同的测试问题保存两组输出。",
    tags: ["本地模型", "模型对比"], source: "Ollama · GitHub", url: "https://github.com/ollama/ollama",
    mark: "O", color: "#454B4A", added: "2026-12-03"
  },
  {
    id: "zotero-sources", title: "给选题建一个来源夹", category: "flows",
    summary: "用 Zotero 把论文和网页按选题归档，给待核实的论据打上标签，写稿时能找回出处。",
    reason: "同一个来源可以归入多个合集。做系列文章时，已经核过的资料还能复用。",
    how: "按选题新建分类，把同主题的材料放进去。用标签标记「待阅读」和「已核实」，写稿前筛一次。",
    tags: ["选题归档", "研究资料"], source: "Zotero 官方文档", url: "https://www.zotero.org/support/collections_and_tags",
    mark: "Z", color: "#8F5046", added: "2026-12-03"
  },
  {
    id: "claim-check", title: "给文章做一次证据检查", category: "prompts",
    summary: "逐条找出草稿里的数字、结论和产品承诺，对着手头资料标出证据与空缺。",
    reason: "尤其适合发布工具测评之前使用。把读者可能追问的数字单独拉出来，逐条回到原文。",
    how: "将草稿与可公开的参考资料分开粘贴，每份资料加一个编号。",
    tags: ["事实核查", "研究写作"], source: "AI 发现局原创", url: "",
    prompt: "请做我的事实核查编辑。草稿如下：\n【草稿】\n可用的来源如下：\n【编号、标题、原文节选】\n\n提取草稿中可以验证的主张，尤其关注数字、比较、时间和功能承诺。用表格写出草稿原句、对应来源编号及支持它的原文、结论（支持／证据不足／相矛盾）。没有材料就留空，勿补写引文或链接。最后列出我最应该亲自核实的三件事，并各给一个具体的验证方法。",
    mark: "核", color: "#476D78", added: "2026-12-03"
  },
  {
    id: "hf-course", title: "Hugging Face 免费大模型课", category: "deals",
    summary: "从分词到微调，用中文课程和代码例子认识开源模型，直接从想弄懂的那一章开始。",
    reason: "概念后面跟着示例和测验，能把读到的一个新词落到真正可执行的操作上。",
    how: "打开中文课程，从「Transformers 能做什么」开始。先读示例，再换一小段中文测试文本。",
    conditions: "课程正文可公开免费阅读。运行练习所用的外部计算资源，按所选平台的规则计费。",
    tags: ["免费课程", "中文学习"], source: "Hugging Face Learn", url: "https://huggingface.co/learn/llm-course/zh-CN/chapter1/1",
    mark: "学", color: "#786527", added: "2026-12-03"
  },
  {
    id: "jay-alammar", title: "Jay Alammar", category: "voices",
    summary: "这位作者用一张接一张的图解释 Transformer 和扩散模型，适合边看边画自己的理解。",
    reason: "文章把计算步骤拆开，做科普时可以学习作者先放哪张图、再解释哪个术语。",
    how: "从博客归档选择 The Illustrated Transformer。读完一节，合上原文，用自己的示意图复述。",
    tags: ["图解模型", "科普写作"], source: "Jay Alammar", url: "https://jalammar.github.io/",
    mark: "JA", color: "#5C698A", added: "2026-12-03"
  },
  {
    id: "llm-cookbook", title: "Datawhale LLM Cookbook", category: "open",
    summary: "用中文示例练习提示设计和大模型应用开发，可以挑一个 Notebook 跟着做。",
    reason: "讲解和示例代码放在同一仓库，适合把一次练习整理成有输入、有结果的实操笔记。",
    how: "从仓库目录挑选一个入门章节，先阅读依赖和模型配置，再用自己的小样本替换教程输入。",
    tags: ["中文教程", "示例代码"], source: "Datawhale · GitHub", url: "https://github.com/datawhalechina/llm-cookbook",
    mark: "DW", color: "#386E86", added: "2026-12-03"
  },
  {
    id: "prompt-chain", title: "把长任务拆成提示链", category: "flows",
    summary: "先提取材料，再组织提纲，最后生成初稿。每一步都有能单独查看的输入和输出。",
    reason: "当一篇稿子写偏时，分步检查能帮你看出是选错了证据，还是后续改写丢掉了原意。",
    how: "在原文中找到 Prompt chaining 一节。用一篇短材料跑两步，把中途得到的提纲读一遍再生成正文。",
    tags: ["提示链", "写作流程"], source: "Anthropic 工程团队", url: "https://www.anthropic.com/research/building-effective-agents",
    mark: "A", color: "#945D48", added: "2026-12-03"
  }
];
