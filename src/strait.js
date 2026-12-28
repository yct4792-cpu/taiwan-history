/* cross-strait, economy, site maps and sources (checked 27 Dec 2026) */
const X={};
X.maps=[
["17世纪","1600s",[["热兰遮城","Zeelandia",120.16,23.0,"荷兰总部，今台南安平。","Dutch headquarters at Anping."],["鸡笼","Keelung",121.74,25.14,"西班牙圣救主城。","Spanish Fort San Salvador."],["淡水","Tamsui",121.43,25.18,"西班牙圣多明哥城，后为“红毛城”。","Fort Santo Domingo."],["大肚王国","Middag",120.55,24.15,"中部村社联盟。","Village alliance."],["笨港","Ponkan",120.3,23.57,"早期汉人与海商港口。","Early trading harbour."],["澎湖","Penghu",119.57,23.57,"荷兰人先到这里；1683年决战地。","First Dutch stop; battle of 1683."]]],
["清代","Qing",[["台湾府城","Tainan city",120.2,22.99,"“一府二鹿三艋舺”之首。","The old capital."],["鹿港","Lukang",120.43,24.06,"中部大港。","Central harbour town."],["艋舺","Monga",121.5,25.03,"台北盆地商业中心。","Trading centre of the Taipei basin."],["诸罗／嘉义","Chiayi",120.45,23.48,"1787年改名嘉义。","Renamed in 1787."],["噶玛兰","Kavalan",121.75,24.75,"今宜兰，1812年设厅。","Yilan, made a district in 1812."],["牡丹社","Mudan",120.8,22.15,"1874年事件地点。","Site of the 1874 incident."],["打狗","Takow",120.27,22.62,"今高雄，开港之一。","Kaohsiung, a treaty port."]]],
["日治","1895–1945",[["台北","Taihoku",121.51,25.04,"总督府所在。","Seat of the governor-general."],["乌山头","Wusanto",120.37,23.2,"嘉南大圳水源。","Reservoir for the Chianan canals."],["雾社","Wushe",121.13,24.02,"1930年事件。","The 1930 uprising."],["日月潭","Sun Moon Lake",120.92,23.86,"水力发电工程。","Hydropower works."],["噍吧哖","Tapani",120.46,23.12,"今玉井，1915年事件。","Today's Yujing."],["高雄港","Takao",120.28,22.61,"南进与工业基地。","Industrial and southward base."]]],
["科技走廊","Chip corridor",[["新竹","Hsinchu",121.0,24.78,"第一座科学园区，台积电与联电总部。","First science park; TSMC and UMC headquarters."],["台中","Taichung",120.62,24.21,"中部科学园区。","Central science park."],["嘉义","Chiayi",120.3,23.46,"先进封装新厂。","New advanced packaging plants."],["台南","Tainan",120.27,23.1,"南科：5与3纳米重镇。","Southern park: 5 and 3 nm."],["高雄","Kaohsiung",120.31,22.72,"楠梓2纳米厂；日月光封测。","2 nm in Nanzih; ASE packaging."]]],
["六都市长","Six mayors",[["台北","Taipei",121.56,25.04,"蒋万安（国民党）连任。","Chiang Wan-an (KMT), re-elected.",[11,-3,"start"]],["新北","New Taipei",121.62,24.88,"李四川（国民党）。","Lee Shu-chuan (KMT).",[11,10,"start"]],["桃园","Taoyuan",121.24,24.97,"张善政（国民党）连任。","Chang San-cheng (KMT), re-elected."],["台中","Taichung",120.68,24.15,"何欣纯（民进党）。","Ho Hsin-chun (DPP)."],["台南","Tainan",120.2,23.0,"陈亭妃（民进党）。","Chen Ting-fei (DPP)."],["高雄","Kaohsiung",120.31,22.63,"赖瑞隆（民进党）。","Lai Jui-lung (DPP)."]]]
];
X.region=[["台北","Taipei",121.56,25.04,"台湾的政治中心。","Political centre."],["金门","Kinmen",118.35,24.44,"距厦门仅数公里，由台湾管辖。","A few km from Xiamen, run by Taipei.",[8,18,"start"]],["马祖","Matsu",119.95,26.16,"闽江口外，由台湾管辖。","Off the Min River, run by Taipei.",[11,4,"start"]],["澎湖","Penghu",119.57,23.57,"海峡中的群岛。","Islands in the strait."],["厦门","Xiamen",118.08,24.48,"大陆福建港市。","Mainland port."],["福州","Fuzhou",119.3,26.07,"福建省会。","Capital of Fujian."],["与那国","Yonaguni",123.0,24.45,"日本最西端岛屿，距台约110公里。","Japan's westernmost island, about 110 km away."]];
X.pos=[
["中华人民共和国政府","PRC government","台湾是中国的一部分，主张统一；以“和平统一、一国两制”为方针，但不承诺放弃使用武力。","Taiwan is part of China and must be unified. It offers 'peaceful reunification, one country two systems' but does not rule out force."],
["台湾现任政府（民进党）","Taiwan government (DPP)","中华民国（台湾）是主权国家，与中华人民共和国互不隶属；前途由台湾人民决定。","The ROC (Taiwan) is sovereign and not subordinate to the PRC; its people decide its future."],
["中国国民党","Kuomintang","承认“九二共识”（一中各表），反对台独，主张以对话降低风险。","Upholds the '1992 Consensus', opposes independence and favours dialogue."],
["台湾民众党","Taiwan People's Party","走中间路线，主张务实交流与维持现状。","A middle path: pragmatic exchange and the status quo."],
["美国","United States","“一个中国政策”：认知北京立场但未背书；依《台湾关系法》与“六项保证”，反对任何一方单方面改变现状。","A 'one China policy' that acknowledges but does not endorse Beijing's view, with the Taiwan Relations Act and Six Assurances."],
["日本","Japan","1972年表示“理解和尊重”中方立场；近年多次强调台海和平稳定的重要。","In 1972 said it 'understands and respects' Beijing's stance; now stresses peace in the strait."],
["台湾民意","Public opinion","政治大学长期调查：多数倾向某种形式的“维持现状”；自认“台湾人”者约六成以上（约数，本次未核对最新数字）。","Long-running NCCU surveys show most prefer some form of status quo, and over 60% call themselves Taiwanese (approximate; latest figures not checked)."]
];
X.legal=[
["1943 开罗宣言／1945 波茨坦公告","Cairo and Potsdam","主张“归还中国”的一方以此为据；另一方认为它是政策声明而非条约。","One side cites them for return to China; the other says they are statements, not treaties."],
["1951 旧金山和约／1952 台北和约","1951 and 1952 treaties","日本放弃台澎但未指明归属，衍生“地位未定论”；反对者认为归属早已确定。","Japan renounced without naming a recipient, giving rise to the 'undetermined status' view, which others reject."],
["1971 联大2758号决议","UN 2758","北京认为已解决台湾问题；台北、美国等认为只处理代表权，未决定台湾地位。","Beijing says it settled the question; Taipei, the US and others say it dealt only with representation."]
];
X.allies="危地马拉、巴拉圭、伯利兹、斯威士兰（Eswatini）、马绍尔群岛、帕劳、图瓦卢、海地、圣基茨和尼维斯、圣卢西亚、圣文森特和格林纳丁斯、梵蒂冈";
X.gdp=[["1951",150,"≈150"],["1976",1150,"≈1,150"],["1992",11000,"≈11,000"],["2010",19000,"≈19,000"],["2021",33000,"≈33,000"],["2025",39580,"39,580"],["2026",46767,"46,767 预测"],["2027",50779,"50,779 预测"]];
X.stages=[
["糖与米","Sugar and rice","荷治到日治：农产品出口为主。","Dutch to Japanese eras: farm exports."],
["土改与进口替代（1950年代）","Land reform, import substitution","美援、纺织、水泥。","US aid, textiles, cement."],
["出口加工（1960年代）","Export processing","“客厅即工厂”，中小企业外销。","Small firms selling abroad."],
["重化工与基建（1970年代）","Heavy industry","十大建设。","The Ten Major Projects."],
["电子与代工（1980–2000年代）","Electronics","个人电脑、芯片；制造大量西进大陆与东南亚。","PCs and chips; much assembly moved to the mainland and Southeast Asia."],
["AI时代（2023年起）","AI era","AI服务器与先进芯片带动出口创纪录，但集中度风险升高。","Record exports on AI servers and chips, with rising concentration risk."]
];
X.sources=[
["2026地方选举开票（台北时报）","https://www.taipeitimes.com/News/front/archives/2026/11/29/2003868572"],
["重新计票结果（中央社英文）","https://focustaiwan.tw/politics/202612120012"],
["主计总处经济预测（中央社英文）","https://focustaiwan.tw/business/202611270017"],
["11月人口数据（中央社英文）","https://focustaiwan.tw/society/202612100012"],
["晶圆代工市占（台北时报）","https://www.taipeitimes.com/News/biz/archives/2026/12/14/2003869401"],
["台积电亚利桑那投资","https://betanews.com/article/tsmc-100-billion-arizona-chip-expansion/"],
["郑习会（NPR）","https://www.nhpr.org/2026-04-10/chinas-xi-meets-taiwan-opposition-leader-ahead-of-key-summit-with-trump"],
["特习会与台湾（Global Taiwan Institute）","https://globaltaiwan.org/2026/05/how-taiwan-fared-during-the-trump-xi-summit/"],
["军购特别预算（中央社英文）","https://focustaiwan.tw/politics/202605080015"],
["军售案现况（台北时报）","https://www.taipeitimes.com/News/taiwan/archives/2026/12/06/2003868971"],
["G20后中方说法（自由亚洲）","https://www.rfa.org/english/china/2026/12/16/china-trump-taiwan-leader-action/"],
["特朗普的回应","https://english.publictv.in/didnt-really-talk-about-taiwan-trump-downplays-beijings-readout-of-xi-dinner/"],
["平埔身分（中央社）","https://cna.com.tw/news/ahel/202610140036.aspx"],
["12个邦交国（路透社名单）","https://www.usnews.com/news/world/articles/2026-05-02/factbox-taiwans-12-remaining-diplomatic-allies"],
["政治大学选举研究中心","https://esc.nccu.edu.tw/PageDoc?fid=7800"]
];
