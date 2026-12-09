const academicHome = 'https://grzy.cug.edu.cn/zhouxiang';
const scholar = 'https://scholar.google.com/citations?user=rpYxnDgAAAAJ';
const admissions = 'https://yz.cug.edu.cn/page/list/PVKZRL/892_10_1';

export const site = {
  url: 'https://xiangzhouforgeology.github.io/XiangZhouScholarWeb/',
  email: 'zhouxiang@cug.edu.cn',
  profile: 'https://grzy.cug.edu.cn/096088/zh_CN/index/11636/list/index.htm',
  scholar,
  orcid: 'https://orcid.org/0000-0001-5089-8283',
  admissions,
  imageCredit: {
    author: 'NASA Johnson Space Center / ISS Expedition 75 (ISS075-E-267074)',
    source: 'https://science.nasa.gov/earth/earth-observatory/alpenglow-bathes-himalayas-in-gold/',
    rights: 'https://www.nasa.gov/nasa-brand-center/images-and-media/',
  },
};

export const copy = {
  zh: {
    name: '周翔', otherName: 'Xiang Zhou', description: '周翔，中国地质大学（武汉）副研究员、硕士生导师。研究深部地壳与浅部地幔的矿物学、岩石学和地球化学。了解硕士招生、研究方向和代表性成果。',
    nav: ['首页', '研究方向', '学术成果', '招生', '个人简介', '学术动态'], menu: '菜单', switchLanguage: 'EN', switchLabel: 'View this page in English', skip: '跳到主要内容',
    university: '中国地质大学（武汉）', school: '地球与行星科学学院', role: '副研究员 · 硕士生导师',
    hero: '研究深部地壳与浅部地幔，关注熔体与流体如何在地壳和地幔中迁移，并改变岩石组成。',
    admissionsLink: '硕士招生', researchLink: '浏览研究方向', researchTitle: '研究方向',
    researchIntro: '从青藏高原到现代洋中脊，结合矿物学、岩石学与地球化学，追踪岩石记录的构造、岩浆和热液过程。',
    researchHint: '向下滚动或点选线索，查看图中对应位置。点击剖面可进一步探索。', diagramLabel: '概念剖面 · 不按比例',
    exploreDiagram: '探索剖面', diagramOptions: '切换观察点', diagramCue: '图上看哪里', close: '关闭',
    footageTitle: '野外影像', playFootage: (title, seconds) => `播放${title}，${seconds} 秒`,
    related: '相关论文', worksTitle: '学术成果', worksIntro: '代表性论文与教材。可按主题筛选，或搜索题名、作者、期刊和 DOI。', scholarLink: '在 Google Scholar 查看完整列表',
    topics: { all: '全部成果', crust: '大陆岩石圈', ridges: '大洋岩石圈', subduction: '俯冲与熔岩反应', teaching: '教学著作' },
    search: '搜索学术成果', searchPlaceholder: '搜索题名、作者、DOI…', result: n => `共 ${n} 项成果`, none: '未找到匹配的成果。请更换搜索词或筛选主题。',
    paper: '论文', book: '教材', article: '查看论文', bookLink: '著作详情', cite: '复制引用', copied: '已复制', copyFallback: '请手动复制下方引用',
    admissionsTitle: '硕士招生', admissionsIntro: '欢迎对岩石学、矿物学和地球化学感兴趣的同学来信交流。来信时可介绍你的研究兴趣，以及希望探索的地质问题。',
    emailLink: '发送咨询邮件', copyEmail: '复制邮箱', officialAdmissions: '查阅学校招生目录', faqTitle: '申请常见问题',
    emailSubject: '硕士招生咨询｜姓名｜学校', emailBody: '周老师您好：\n\n我是［姓名］，来自［学校及专业］，计划申请［入学年份］硕士研究生。\n\n我感兴趣的研究方向：\n相关课程、科研或野外经历：\n\n谢谢！',
    faq: [
      ['可以咨询哪些研究方向？', '可围绕青藏高原岩石圈、现代洋中脊、俯冲带以及熔体与岩石反应来信交流。欢迎在邮件中说明你最感兴趣的问题。'],
      ['首次联系时可准备什么？', '建议邮件写明姓名、学校、专业、拟申请年份与研究兴趣，并附上简历。有相关科研或野外经历，可在邮件中简要介绍。'],
      ['如何确认招生名额和报考条件？', '招生名额可通过邮件咨询。报考资格、专业目录和申请时间以中国地质大学（武汉）研究生招生信息网公布的当年信息为准。'],
    ],
    aboutTitle: '个人简介', about: '我在中国地质大学（武汉）开展岩石学研究与教学。研究关注熔体和流体的产生、抽取、迁移及其与岩石的反应，以及这些过程与岩浆活动、构造变形和热液活动之间的联系。',
    profileLink: '查看校内个人主页', experienceTitle: '教育与学术经历', newsTitle: '学术动态', newsIntro: '近期论文与开放数据、科研项目、会议交流和团队活动。', readSource: '查看来源',
    newsFilter: '按年份筛选学术动态', allNews: '全部年份', earlierNews: '更早',
    footerHome: '回到首页', location: '中国 · 武汉', imageSource: '首图摄影', photoCaption: '喜马拉雅山脉 · 国际空间站影像', portraitAlt: '周翔在山间湖畔的照片',
    photoRights: 'NASA 图片使用指南', homeLabel: '周翔个人主页', navLabel: '主导航',
  },
  en: {
    name: 'Xiang Zhou', otherName: '周翔', description: 'Xiang Zhou, Associate Researcher and master’s supervisor at China University of Geosciences (Wuhan). Explore petrology research, publications and graduate opportunities.',
    nav: ['Home', 'Research', 'Publications', 'Admissions', 'About', 'Updates'], menu: 'Menu', switchLanguage: '中文', switchLabel: '查看中文主页', skip: 'Skip to main content',
    university: 'China University of Geosciences (Wuhan)', school: 'School of Earth and Planetary Sciences', role: 'Associate Researcher · Master’s Supervisor',
    hero: 'I study the deep crust and shallow mantle, focusing on how migrating melts and fluids change the composition of rocks.',
    admissionsLink: 'Master’s admissions', researchLink: 'Explore my research', researchTitle: 'Research',
    researchIntro: 'From the Tibetan Plateau to modern ocean ridges, I use mineralogy, petrology, and geochemistry to trace tectonic, magmatic, and hydrothermal processes recorded in rocks.',
    researchHint: 'Scroll or select a clue to follow the highlights. Open the cross-section to examine each observation.', diagramLabel: 'Conceptual section · not to scale',
    exploreDiagram: 'Explore the cross-section', diagramOptions: 'Choose an observation', diagramCue: 'Where to look', close: 'Close',
    footageTitle: 'Field footage', playFootage: (title, seconds) => `Play ${title}, ${seconds} seconds`,
    related: 'Related publication', worksTitle: 'Selected publications', worksIntro: 'Browse peer-reviewed papers and a teaching book. Filter by topic or search by title, author, journal, or DOI.', scholarLink: 'View all publications on Google Scholar',
    topics: { all: 'All works', crust: 'Continental lithosphere', ridges: 'Oceanic lithosphere', subduction: 'Subduction & melt–rock interaction', teaching: 'Teaching book' },
    search: 'Search publications', searchPlaceholder: 'Search titles, authors, DOIs…', result: n => `${n} ${n === 1 ? 'work' : 'works'}`, none: 'No matching works. Try a different search or topic.',
    paper: 'Article', book: 'Book', article: 'Read article', bookLink: 'Book details', cite: 'Copy citation', copied: 'Copied', copyFallback: 'Copy the citation below',
    admissionsTitle: 'Master’s admissions', admissionsIntro: 'I welcome inquiries from prospective master’s students interested in petrology, mineralogy, and geochemistry. Tell me about your research interests and a geological question you would like to explore.',
    emailLink: 'Email about admissions', copyEmail: 'Copy email', officialAdmissions: 'University admissions catalogue', faqTitle: 'Application questions',
    emailSubject: 'Master’s inquiry | Name | University', emailBody: 'Dear Dr. Zhou,\n\nMy name is [name]. I study [subject] at [university] and am interested in applying for master’s entry in [year].\n\nResearch interests:\nRelevant coursework, research, or field experience:\n\nBest regards,\n[name]',
    faq: [
      ['Which research topics can I ask about?', 'You are welcome to ask about the Tibetan lithosphere, modern mid-ocean ridges, subduction zones, and melt–rock interaction. Tell me which questions interest you most.'],
      ['What should I include in my first email?', 'Please include your name, university, subject, intended entry year, and research interests, with a CV attached if available. Briefly describe any relevant research or field experience.'],
      ['How do I confirm availability and eligibility?', 'Email me about availability. For eligibility, programme listings, and deadlines, consult the university’s graduate admissions information for your intended year of entry.'],
    ],
    aboutTitle: 'About', about: 'I teach and conduct petrology research at China University of Geosciences (Wuhan). I study the generation, extraction, and migration of melts and fluids, how they react with rocks, and how these processes interact with magmatism, tectonic deformation, and hydrothermal activity.',
    profileLink: 'University faculty profile', experienceTitle: 'Education and academic appointments', newsTitle: 'Academic updates', newsIntro: 'Recent papers, open data, research projects, conference contributions, and mentoring activities.', readSource: 'View source',
    newsFilter: 'Filter updates by year', allNews: 'All years', earlierNews: 'Earlier',
    footerHome: 'Back to home', location: 'Wuhan, China', imageSource: 'Hero photograph', photoCaption: 'Himalaya · International Space Station', portraitAlt: 'Portrait of Xiang Zhou by a mountain lake',
    photoRights: 'NASA media guidelines', homeLabel: 'Xiang Zhou’s homepage', navLabel: 'Main navigation',
  },
};

export const research = [
  {
    id: 'crust',
    zh: ['青藏高原岩石圈', '研究拉萨地体的中下地壳岩石，以及雅鲁藏布江缝合带与祁连造山带的蛇绿岩，认识青藏高原岩石圈的物质组成及演化。'],
    en: ['Tibetan lithosphere', 'Rocks from the middle and lower crust of the Lhasa terrane, together with ophiolites from the Yarlung Tsangpo suture and Qilian orogen, help constrain the composition and evolution of the Tibetan lithosphere.'],
    work: 'lhasa',
  },
  {
    id: 'ridges',
    zh: ['现代洋中脊', '关注大西洋中脊慢速扩张段和西南印度洋中脊超慢速扩张段，研究地幔橄榄岩、熔体运移通道及熔体与地幔岩石的反应。'],
    en: ['Modern mid-ocean ridges', 'I study mantle peridotites, melt pathways, and melt–rock reactions along the slow-spreading Mid-Atlantic Ridge and the ultraslow-spreading Southwest Indian Ridge.'],
    work: 'mid-atlantic',
  },
  {
    id: 'subduction',
    zh: ['俯冲带过程', '以弧前地幔与蛇绿岩中的岩石组合为线索，研究熔体和流体在俯冲带的迁移、反应及其对地幔成分的影响。'],
    en: ['Subduction-zone processes', 'Rock assemblages in forearc mantle and ophiolites preserve evidence of how melts and fluids migrate, react, and change mantle composition in subduction zones.'],
    work: 'yushigou',
  },
];

export const fieldFootage = [
  { file: 'snow-peaks', seconds: 15, zh: '雪山与山前地貌', en: 'Snow peaks and foothills' },
  { file: 'mountain-lakeshore', seconds: 13, zh: '湖岸与雪山', en: 'Lakeshore and snow peaks' },
];

export const works = [
  {
    id: 'luobusa', year: 2026, topics: ['crust', 'subduction'],
    zh: '罗布莎蛇绿岩的蛇纹石化与碳酸盐化',
    en: 'From serpentinization to carbonation: Petrological and geochemical constraints from an ophiolitic reaction profile',
    authors: 'Zheng, H.-D., Xiong, Q., Zhou, X., et al.', journal: 'Chemical Geology', volume: '719, 123529', doi: '10.1016/j.chemgeo.2026.123529',
  },
  {
    id: 'kudi', year: 2026, topics: ['crust', 'subduction'],
    zh: '西昆仑库地蛇绿岩记录多期次地幔楔熔体演化过程',
    en: 'The Kudi ophiolite in the West Kunlun orogen records multi-stage mantle wedge melt evolution',
    authors: 'Huang, J., Chen, M., Zheng, J.-P., Zhou, X., et al.', journal: 'Bulletin of Mineralogy, Petrology and Geochemistry', journalZh: '矿物岩石地球化学通报', volume: '45, 442–462', doi: '10.3724/j.issn.1007-2802.20260054', sourceLang: 'zh-CN',
  },
  {
    id: 'xigaze', year: 2024, topics: ['ridges', 'subduction'],
    zh: '日喀则蛇绿岩记录洋中脊下多阶段熔体与地幔相互作用',
    en: 'Multistage and diverse melt-mantle interaction in dunite-harzburgite channel systems beneath oceanic slow-ultraslow spreading centers: Evidence from the Xigaze ophiolite (Tibet)',
    authors: 'Wang, L., Xiong, Q., Zheng, J.-P., Dai, H.-K., Tian, L.-R., & Zhou, X.', journal: 'Lithos', volume: '468–469, 107501', doi: '10.1016/j.lithos.2024.107501',
  },
  {
    id: 'ladong', year: 2023, topics: ['crust', 'subduction'],
    zh: '北祁连拉东蛇绿岩记录的极度亏损熔体',
    en: 'Ultra-depleted melt product preserved in the Ladong ophiolitic peridotites of the North Qilian Orogenic Belt, Northern Tibet',
    authors: 'Zhou, X., Zheng, J.-P., Huang, Z.-B., et al.', journal: 'Lithos', volume: '436–437, 106985', doi: '10.1016/j.lithos.2022.106985',
  },
  {
    id: 'mid-atlantic', year: 2022, topics: ['ridges'],
    zh: '慢速扩张脊下的复杂熔–岩相互作用：来自大西洋北纬14°97′区段洋中脊含铬铁矿纯橄岩的记录',
    en: 'Melt–rock interaction at the slow-spreading Mid-Atlantic Ridge',
    authors: 'Zhou, X., Zheng, J.-P., Xiong, Q., Liu, W.-L., & Dick, H. J. B.', authorsZh: '周翔、郑建平、熊庆、刘文龙、Henry J. B. Dick',
    journal: 'Acta Geologica Sinica', journalZh: '地质学报', volume: '96(12), 4242–4256', doi: '10.19762/j.cnki.dizhixuebao.2022194', sourceLang: 'zh-CN',
  },
  {
    id: 'book', year: 2022, topics: ['teaching'],
    zh: '火成岩成因实习指导书', en: 'Practical Guide to Igneous Petrogenesis',
    authors: 'Zhou, X., Ma, Q., Li, Y., & Chen, M.', authorsZh: '周翔、马强、李一鹤、陈明',
    journal: 'ISBN 978-7-5625-5378-6', sourceLang: 'zh-CN', url: `${academicHome}/zh_CN/zzcg/81062/content/4728.htm`,
  },
  {
    id: 'yushigou', year: 2021, topics: ['subduction'],
    zh: '北祁连玉石沟弧前地幔中的熔体迁移与反应',
    en: 'Melt Migration and Interaction in a Dunite Channel System within Oceanic Forearc Mantle: The Yushigou Harzburgite–Dunite Associations, North Qilian Ophiolite (NW China)',
    authors: 'Zhou, X., Zheng, J., Li, Y., Zhu, H., Griffin, W. L., & O’Reilly, S. Y.', journal: 'Journal of Petrology', volume: '62(7), egaa115', doi: '10.1093/petrology/egaa115',
  },
  {
    id: 'rodinia', year: 2019, topics: ['crust'],
    zh: '从新元古代沉积岩追踪罗迪尼亚裂解期间拉萨地块的位置',
    en: 'Neoproterozoic sedimentary rocks track the location of the Lhasa Block during the Rodinia breakup',
    authors: 'Zhou, X., Zheng, J.-P., Li, Y.-B., et al.', journal: 'Precambrian Research', volume: '320, 63–77', doi: '10.1016/j.precamres.2018.10.005',
  },
  {
    id: 'lhasa', year: 2017, topics: ['crust'],
    zh: '拉萨地体中部早中生代深部地壳再造',
    en: 'Early Mesozoic deep-crust reworking beneath the central Lhasa terrane (South Tibet): Evidence from intermediate gneiss xenoliths in granites',
    authors: 'Zhou, X., Zheng, J.-P., Xiong, Q., et al.', journal: 'Lithos', volume: '274–275, 225–239', doi: '10.1016/j.lithos.2016.12.035',
  },
];

export const experience = [
  { zh: ['2017 年至今', '中国地质大学（武汉）', '教学与科研'], en: ['2017–present', 'China University of Geosciences (Wuhan)', 'Teaching and research'] },
  { zh: ['2019–2020', '伍兹霍尔海洋研究所', '学术访问'], en: ['2019–2020', 'Woods Hole Oceanographic Institution', 'Academic visit'] },
  { zh: ['2016–2017', '麦考瑞大学', '博士联合培养'], en: ['2016–2017', 'Macquarie University', 'Joint doctoral training'] },
  { zh: ['2017', '中国地质大学（武汉）', '矿物学、岩石学、矿床学博士'], en: ['2017', 'China University of Geosciences (Wuhan)', 'PhD in Mineralogy, Petrology, and Economic Geology'] },
  { zh: ['2010、2013', '中国地质大学（北京）', '地质学学士、构造地质学硕士'], en: ['2010 & 2013', 'China University of Geosciences (Beijing)', 'BSc in Geology, MSc in Structural Geology'] },
];

export const news = [
  {
    date: '2026-10-10', url: 'https://graduate.cug.edu.cn/info/1158/19765.htm',
    zh: ['团队动态', '岩石圈演化导学团队举办新生交流会', '校方报道，团队在九月邀请导师与高年级学生和新生交流科研规划、读研体验和职业选择。'],
    en: ['Mentoring', 'Lithosphere evolution team welcomes new graduate students', 'The graduate school reported a September discussion on research planning, graduate life, and career choices with mentors and senior students.'],
  },
  {
    date: '2026-08', url: 'https://doi.org/10.18654/1000-0569/2026.08.19',
    zh: ['论文', '岩石磁性记录玉石沟橄榄岩的水–岩反应', '周翔与合作者比较不同蛇纹石化程度样品的磁性和矿物组合，研究流体如何改造北祁连地幔岩。'],
    en: ['Paper', 'Rock magnetism records water–rock reactions at Yushigou', 'Zhou and colleagues compared magnetic properties and minerals in peridotites to investigate how fluids altered mantle rocks now exposed in the North Qilian orogen.'],
  },
  {
    date: '2026-07-23', url: 'https://data.mendeley.com/datasets/vj8rrzh8jz/1',
    zh: ['开放数据', '西秦岭壳幔研究开放地球化学数据', '周翔与合作者公开西秦岭中三叠世镁铁质岩石的矿物化学、锆石年代与同位素数据。'],
    en: ['Open data', 'Open geochemical data for crust–mantle research in West Qinling', 'Zhou co-contributed mineral chemistry, zircon ages, and isotope data from Middle Triassic mafic rocks.'],
  },
  {
    date: '2026-06-29', url: 'https://wp.csiro.au/ismums2026/files/2026/06/ISMUMS2026-AbstractVolume_20260626.pdf#page=59',
    zh: ['会议摘要', '地幔循环与成矿研究入选 ISMUMS 2026 摘要集', '周翔参与署名的海报摘要讨论地幔循环与铬、铂族元素和镍的成矿联系。'],
    en: ['Conference abstract', 'Mantle cycling and mineralization featured at ISMUMS 2026', 'A poster abstract coauthored by Zhou discusses how mantle cycling relates to chromium, platinum-group element, and nickel mineralization.'],
  },
  {
    date: '2026-03-25', url: 'https://link.springer.com/article/10.1007/s00410-026-02308-x',
    zh: ['论文', '日喀则地幔岩记录古洋中脊熔体通道的重复利用', '周翔参与的研究根据纯橄岩结构与矿物化学，提出早期熔体形成的通道后来被另一类熔体再次利用。'],
    en: ['Paper', 'Mantle rocks record reuse of melt channels at an ancient ridge', 'A study coauthored by Zhou uses dunite textures and mineral chemistry to infer that later melts reused channels formed by earlier melt–rock reactions.'],
  },
  {
    date: '2025-11-06', url: 'https://gpmr.cug.edu.cn/info/1027/3583.htm',
    zh: ['学术报告', '地矿论坛：贫岩浆型洋中脊的岩浆与构造活动', '论坛公告列周翔为报告人，主题为大西洋中段慢速洋中脊的岩浆与构造活动及其相互影响。'],
    en: ['Seminar', 'Magmatism and tectonics at magma-poor mid-ocean ridges', 'The forum announcement lists Zhou as speaker on the interplay of magmatism and tectonics at the slow-spreading Mid-Atlantic Ridge.'],
  },
  {
    date: '2025-06-16', url: 'https://graduate.cug.edu.cn/info/1105/11165.htm',
    zh: ['团队动态', '岩石圈演化及其效应导学团队获评校级示范导学团队', '周翔为团队成员。'],
    en: ['Mentoring', 'Lithosphere evolution team recognised for graduate mentoring', 'Xiang Zhou is a member of the team.'],
  },
  {
    date: '2025-03', url: 'https://doi.org/10.1016/j.lithos.2025.107968',
    zh: ['论文', '柴北缘大陆碰撞带东西段记录不同的岩浆演化', '周翔参与的研究比较柴北缘东西两段花岗质岩石的锆石年代、同位素和全岩地球化学。'],
    en: ['Paper', 'Eastern and western North Qaidam record different magmatic histories', 'The coauthored study compared zircon ages, isotope data, and whole-rock geochemistry from granitoids across the collision belt.'],
  },
  {
    date: '2024-09-04', url: 'https://link.springer.com/article/10.1007/s11430-024-1371-x',
    zh: ['论文', '用富集玄武岩追踪华北克拉通边缘地幔演化', '周翔参与的研究结合玄武岩地球化学和熔融模拟，推断华北克拉通西北缘的深部地幔性质。'],
    en: ['Paper', 'Enriched basalts trace mantle evolution at a craton margin', 'The coauthored study used basalt geochemistry and melting models to constrain mantle properties beneath the northwestern edge of the North China Craton.'],
  },
  {
    date: '2024-06-01', url: `${academicHome}/zh_CN/kyxm/81061/content/6440.htm`,
    zh: ['科研项目', '用蛇绿岩脉体追踪俯冲带中的硫与金属', '周翔主持实验室开放基金课题，利用岩石中保存的脉体，研究硫和伴生金属如何迁移与富集。'],
    en: ['Research project', 'Ophiolite veins trace sulfur and metals in subduction zones', 'Zhou led a laboratory-funded project using veins preserved in ophiolites to investigate how sulfur and associated metals move and concentrate.'],
  },
  {
    date: '2024-05-18', url: 'https://www.csmpg.gyig.cas.cn/tzgg2017/202405/P020241227456723841046.pdf#page=6',
    zh: ['会议报告', '地幔岩石地球化学研讨会：慢速洋脊中的辉长质透镜体', '学会议程列周翔为报告人，主题为大西洋慢速扩张洋脊贫岩浆区段的辉长质透镜体与熔体交代。'],
    en: ['Conference talk', 'Mantle geochemistry meeting: gabbroic lenses at a slow-spreading ridge', 'The programme lists Zhou as speaker on gabbroic lenses and melt metasomatism in a magma-poor segment of the Mid-Atlantic Ridge.'],
  },
  {
    date: '2023-12-01', url: `${academicHome}/zh_CN/kyxm/81061/content/6439.htm`,
    zh: ['科研项目', '参与地幔循环与成矿元素研究', '周翔作为研究骨干参与国家重点研发计划课题，研究地幔物质循环与铬、铂族元素和镍的迁移和富集。'],
    en: ['Research project', 'Research on mantle cycling and ore-forming elements', 'Zhou is listed as a core participant in a national project on mantle cycling and the redistribution and concentration of chromium, platinum-group elements, and nickel.'],
  },
  {
    date: '2022-10-28', url: `${academicHome}/zh_CN/zzcg/81062/content/4728.htm`,
    zh: ['教学成果', '《火成岩成因实习指导书》出版', '面向火成岩成因课程实践教学，介绍岩石学研究方法与案例。'],
    en: ['Teaching', 'Practical Guide to Igneous Petrogenesis published', 'The book introduces petrological methods and case studies for practical coursework.'],
  },
  {
    date: '2019-03-13', url: 'https://kjc.cug.edu.cn/info/1191/3800.htm',
    zh: ['科研报道', '新元古代沉积岩为拉萨地块古地理位置提供线索', '研究利用沉积岩记录追踪罗迪尼亚超大陆裂解期间的拉萨地块。'],
    en: ['Research', 'Ancient sedimentary rocks help locate the Lhasa Block', 'The study traces the position of the Lhasa Block during the breakup of the Rodinia supercontinent.'],
  },
];
