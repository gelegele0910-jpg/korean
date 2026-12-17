/* ================= TOPIK 單字與閱讀文章（i+1 可理解輸入） =================
 * TOPIK_TOPICS：主題（1 級 25 個，每個主題固定 34 個字的編號區段：主題 n＝v_(1001+(n-1)×34)～+33）。ready＝已完成。
 * READ_VOCAB：單字 {id, level, topic, word, pos, hanja, meaning_zh, example_ko, example_zh}；id 是複習進度 key，不可改。
 * READ_ARTICLES：文章；target_words 的 surface 必須照順序出現在句子裡，vocab_id 指向 READ_VOCAB 或該篇的 challenge_vocab（+1 生字）。
 * VOCAB_ID_MAP：舊編號 → 新編號（2026-11 重新編號，migrate() 會把複習進度換過去）。
 * 檢查：tests/hangul.js 的 R1～R5。 */
const TOPIK_TOPICS = [{"no": 1, "level": 1, "title": "自我介紹與國籍職業", "desc": "問候、名字、學生/上班族、各國名稱", "ids": ["v_1001", "v_1034"], "art": "art_101", "ready": true}, {"no": 2, "level": 1, "title": "家庭成員與稱謂", "desc": "父母、兄弟姊妹、爺爺奶奶、基本人稱", "ids": ["v_1035", "v_1068"], "art": "art_102", "ready": true}, {"no": 3, "level": 1, "title": "數字與日期（漢字詞數字）", "desc": "年月日、星期、電話號碼、樓層", "ids": ["v_1069", "v_1102"], "art": "art_103", "ready": true}, {"no": 4, "level": 1, "title": "時間與作息（固有詞數字）", "desc": "幾點幾分、早上/晚上、起床/睡覺", "ids": ["v_1103", "v_1136"], "art": "art_104", "ready": true}, {"no": 5, "level": 1, "title": "教室與文具用品", "desc": "書桌、鉛筆、課本、老師/同學、上課", "ids": ["v_1137", "v_1170"], "art": "art_105", "ready": true}, {"no": 6, "level": 1, "title": "居家空間與基本家具", "desc": "客廳、房間、床、電視、冰箱", "ids": ["v_1171", "v_1204"], "art": "art_106", "ready": true}, {"no": 7, "level": 1, "title": "位置與方位介詞", "desc": "上面、下面、裡面、旁邊、對面", "ids": ["v_1205", "v_1238"], "art": "art_107", "ready": true}, {"no": 8, "level": 1, "title": "常見交通工具", "desc": "公車、地鐵、計程車、飛機、走路", "ids": ["v_1239", "v_1272"], "art": "art_108", "ready": true}, {"no": 9, "level": 1, "title": "問路與城市地標", "desc": "學校、醫院、銀行、郵局、直走/左轉", "ids": ["v_1273", "v_1306"], "art": "art_109", "ready": true}, {"no": 10, "level": 1, "title": "咖啡廳與飲料點餐", "desc": "美式咖啡、拿鐵、果汁、冰的/熱的、一杯", "ids": ["v_1307", "v_1340"], "art": "art_110", "ready": true}, {"no": 11, "level": 1, "title": "韓國常見平民美食", "desc": "拌飯、烤肉、泡菜、拉麵、辣炒年糕", "ids": ["v_1341", "v_1374"], "art": "art_111", "ready": true}, {"no": 12, "level": 1, "title": "餐廳點餐與口味形容", "desc": "菜單、好吃/不好吃、辣、甜、鹹", "ids": ["v_1375", "v_1408"], "art": "art_112", "ready": true}, {"no": 13, "level": 1, "title": "水果與生鮮食材", "desc": "蘋果、香蕉、肉、魚、牛奶、麵包", "ids": ["v_1409", "v_1442"], "art": "art_113", "ready": true}, {"no": 14, "level": 1, "title": "超市購物與貨幣單位", "desc": "多少錢、便宜/貴、買、給、韓國貨幣", "ids": ["v_1443", "v_1476"], "art": "art_114", "ready": true}, {"no": 15, "level": 1, "title": "基礎服飾與配件", "desc": "衣服、褲子、鞋子、帽子、眼鏡、穿/戴", "ids": ["v_1477", "v_1510"], "art": "art_115", "ready": true}, {"no": 16, "level": 1, "title": "顏色與外觀形容詞", "desc": "紅黃藍黑白、大/小、長/短、漂亮", "ids": ["v_1511", "v_1544"], "art": "art_116", "ready": true}, {"no": 17, "level": 1, "title": "四季與基礎天氣", "desc": "春夏秋冬、晴天、下雨、下雪、冷/熱", "ids": ["v_1545", "v_1578"], "art": "art_117", "ready": true}, {"no": 18, "level": 1, "title": "週末休閒與基本興趣", "desc": "看電影、聽音樂、運動、看書、睡覺", "ids": ["v_1579", "v_1612"], "art": "art_118", "ready": true}, {"no": 19, "level": 1, "title": "基礎球類與常見運動", "desc": "足球、籃球、游泳、登山、散步", "ids": ["v_1613", "v_1646"], "art": "art_119", "ready": true}, {"no": 20, "level": 1, "title": "身體部位與基礎外觀", "desc": "頭、眼睛、鼻子、嘴巴、手、腳、高/矮", "ids": ["v_1647", "v_1680"], "art": "art_120", "ready": true}, {"no": 21, "level": 1, "title": "基礎情緒與心理狀態", "desc": "開心、難過、生氣、累、忙、無聊", "ids": ["v_1681", "v_1714"], "art": "art_121", "ready": true}, {"no": 22, "level": 1, "title": "電話聯絡與約定時間", "desc": "打電話、傳簡訊、見面、等一下、遲到", "ids": ["v_1715", "v_1748"], "art": "art_122", "ready": true}, {"no": 23, "level": 1, "title": "常用高頻基礎動詞（動作篇）", "desc": "去、來、吃、喝、看、聽、寫、讀", "ids": ["v_1749", "v_1782"], "art": "art_123", "ready": true}, {"no": 24, "level": 1, "title": "常用高頻基礎形容詞（狀態篇）", "desc": "好、壞、多、少、快、慢、難、簡單", "ids": ["v_1783", "v_1816"], "art": "art_124", "ready": true}, {"no": 25, "level": 1, "title": "基礎時間副詞與連接詞", "desc": "今天、明天、昨天、現在、然後、但是", "ids": ["v_1817", "v_1850"], "art": "art_125", "ready": true}, {"no": 26, "level": 2, "title": "醫院看診與常見症狀", "desc": "內科/牙科、感冒、發燒、頭痛、肚子痛", "ids": ["v_2001", "v_2038"], "art": "art_201", "ready": true}, {"no": 27, "level": 2, "title": "藥局買藥與保健習慣", "desc": "吃藥、處方箋、休息、打針、維他命", "ids": ["v_2039", "v_2076"], "art": "art_202", "ready": true}, {"no": 28, "level": 2, "title": "銀行開戶與換匯業務", "desc": "存摺、提款卡、換錢、匯款、密碼", "ids": ["v_2077", "v_2114"], "art": "art_203", "ready": true}, {"no": 29, "level": 2, "title": "郵局寄信與宅配物流", "desc": "包裹、明信片、寄送、地址、郵票", "ids": ["v_2115", "v_2152"], "art": "art_204", "ready": true}, {"no": 30, "level": 2, "title": "美容院剪髮與造型需求", "desc": "剪頭髮、燙髮、染髮、短一點、劉海", "ids": ["v_2153", "v_2190"], "art": "art_205", "ready": true}, {"no": 31, "level": 2, "title": "服飾店試穿與退換貨", "desc": "試衣間、尺寸、太緊/太鬆、換貨、刷卡/付現", "ids": ["v_2191", "v_2228"], "art": "art_206", "ready": true}, {"no": 32, "level": 2, "title": "住宿訂房與飯店設施", "desc": "單人房/雙人房、預約、辦理入住、早餐、鑰匙", "ids": ["v_2229", "v_2266"], "art": "art_207", "ready": true}, {"no": 33, "level": 2, "title": "機場出入境與搭機流程", "desc": "護照、機票、行李託運、海關、免稅店", "ids": ["v_2267", "v_2304"], "art": "art_208", "ready": true}, {"no": 34, "level": 2, "title": "搭乘大眾運輸與轉乘", "desc": "交通卡、加值、首班車/末班車、塞車、迷路", "ids": ["v_2305", "v_2342"], "art": "art_209", "ready": true}, {"no": 35, "level": 2, "title": "租屋看房與生活水電費", "desc": "保證金、月租、管理費、水電費、搬家", "ids": ["v_2343", "v_2380"], "art": "art_210", "ready": true}, {"no": 36, "level": 2, "title": "家務分工與打掃清潔", "desc": "洗衣服、洗碗、掃地、丟垃圾、整理", "ids": ["v_2381", "v_2418"], "art": "art_211", "ready": true}, {"no": 37, "level": 2, "title": "料理步驟與廚房用具", "desc": "切菜、煮、炒、煎、鍋子、刀子", "ids": ["v_2419", "v_2456"], "art": "art_212", "ready": true}, {"no": 38, "level": 2, "title": "節日慶祝與送禮文化", "desc": "生日、過年、中秋節、禮物、卡片、祝福", "ids": ["v_2457", "v_2494"], "art": "art_213", "ready": true}, {"no": 39, "level": 2, "title": "邀請作客與餐桌禮儀", "desc": "邀請、拜訪、準備食物、乾杯、道謝", "ids": ["v_2495", "v_2532"], "art": "art_214", "ready": true}, {"no": 40, "level": 2, "title": "性格特質與人物評價", "desc": "親切、活潑、安靜、誠實、懶惰、聰明", "ids": ["v_2533", "v_2570"], "art": "art_215", "ready": true}, {"no": 41, "level": 2, "title": "人際關係與社交互動", "desc": "朋友、前輩/後輩、鄰居、吵架、和好", "ids": ["v_2571", "v_2608"], "art": "art_216", "ready": true}, {"no": 42, "level": 2, "title": "戀愛約會與情感表達", "desc": "告白、約會、喜歡、想念、分手、結婚", "ids": ["v_2609", "v_2646"], "art": "art_217", "ready": true}, {"no": 43, "level": 2, "title": "學校生活與考試準備", "desc": "學期、作業、考試、及格、成績、圖書館", "ids": ["v_2647", "v_2684"], "art": "art_218", "ready": true}, {"no": 44, "level": 2, "title": "社團活動與才藝學習", "desc": "吉他、鋼琴、畫畫、拍照、參加比賽", "ids": ["v_2685", "v_2722"], "art": "art_219", "ready": true}, {"no": 45, "level": 2, "title": "旅遊規劃與觀光景點", "desc": "地圖、導遊、博物館、遊樂園、紀念品", "ids": ["v_2723", "v_2760"], "art": "art_220", "ready": true}, {"no": 46, "level": 2, "title": "地理環境與自然景觀", "desc": "山、海、江、島嶼、公園、風景", "ids": ["v_2761", "v_2798"], "art": "art_221", "ready": true}, {"no": 47, "level": 2, "title": "動植物與寵物飼養", "desc": "小狗、小貓、養寵物、餵食、花、樹", "ids": ["v_2799", "v_2836"], "art": "art_222", "ready": true}, {"no": 48, "level": 2, "title": "電影院與表演藝術觀賞", "desc": "買票、座位、演員、主角、劇情、感動", "ids": ["v_2837", "v_2874"], "art": "art_223", "ready": true}, {"no": 49, "level": 2, "title": "手機通訊與網路使用", "desc": "智慧型手機、網路、下載、搜尋、充電", "ids": ["v_2875", "v_2912"], "art": "art_224", "ready": true}, {"no": 50, "level": 2, "title": "社群媒體與拍照分享", "desc": "上傳、留言、按讚、自拍、影片", "ids": ["v_2913", "v_2950"], "art": "art_225", "ready": true}, {"no": 51, "level": 2, "title": "氣候變化與季節災害", "desc": "颱風、梅雨、霧霾、溫度、乾燥/潮濕", "ids": ["v_2951", "v_2988"], "art": "art_226", "ready": true}, {"no": 52, "level": 2, "title": "交通安全與突發狀況", "desc": "紅綠燈、斑馬線、交通事故、警察局、遺失物品", "ids": ["v_2989", "v_3026"], "art": "art_227", "ready": true}, {"no": 53, "level": 2, "title": "個人習慣與生活改變", "desc": "早起、熬夜、減肥、戒菸、養成習慣", "ids": ["v_3027", "v_3064"], "art": "art_228", "ready": true}, {"no": 54, "level": 2, "title": "計畫安排與未來夢想", "desc": "決定、準備、希望、成功、失敗、努力", "ids": ["v_3065", "v_3102"], "art": "art_229", "ready": true}, {"no": 55, "level": 2, "title": "程度副詞與語氣轉折詞", "desc": "非常、稍微、完全、突然、所以、因此", "ids": ["v_3103", "v_3140"], "art": "art_230", "ready": true}, {"no": 56, "level": 3, "title": "求職面試與履歷準備", "desc": "履歷表、自我介紹書、面試、錄取、經驗", "ids": ["v_3201", "v_3234"], "art": "art_301", "ready": true}, {"no": 57, "level": 3, "title": "職場階級與辦公室日常", "desc": "上司、同事、開會、報告、加班、出差", "ids": ["v_3235", "v_3268"], "art": "art_302", "ready": true}, {"no": 58, "level": 3, "title": "薪資福利與休假制度", "desc": "月薪、獎金、年假、請假、辭職、退休", "ids": ["v_3269", "v_3302"], "art": "art_303", "ready": true}, {"no": 59, "level": 3, "title": "韓國傳統文化與風俗", "desc": "韓服、韓屋、傳統遊戲、祭祀、敬老文化", "ids": ["v_3303", "v_3336"], "art": "art_304", "ready": true}, {"no": 60, "level": 3, "title": "飲食文化與養生觀念", "desc": "發酵食品、補身湯、素食、營養均衡、消化", "ids": ["v_3337", "v_3370"], "art": "art_305", "ready": true}, {"no": 61, "level": 3, "title": "現代家庭型態變遷", "desc": "核心家庭、單身族、少子化、高齡化、育兒", "ids": ["v_3371", "v_3404"], "art": "art_306", "ready": false}, {"no": 62, "level": 3, "title": "教育制度與補習文化", "desc": "入學考試、補習班、私教育、大學生、獎學金", "ids": ["v_3405", "v_3438"], "art": "art_307", "ready": false}, {"no": 63, "level": 3, "title": "消費習慣與理財基礎", "desc": "儲蓄、刷卡分期、衝動購物、物價上漲、節約", "ids": ["v_3439", "v_3472"], "art": "art_308", "ready": false}, {"no": 64, "level": 3, "title": "網購趨勢與二手交易", "desc": "線上商城、評價、退貨手續、免運、二手市場", "ids": ["v_3473", "v_3506"], "art": "art_309", "ready": false}, {"no": 65, "level": 3, "title": "大眾媒體與新聞傳播", "desc": "報紙、廣播、電視節目、記者、報導、觀眾", "ids": ["v_3507", "v_3540"], "art": "art_310", "ready": false}, {"no": 66, "level": 3, "title": "廣告行銷與品牌形象", "desc": "宣傳、代言人、流行趨勢、消費者、品質", "ids": ["v_3541", "v_3574"], "art": "art_311", "ready": false}, {"no": 67, "level": 3, "title": "環保意識與垃圾分類", "desc": "資源回收、塑膠製品、一次性用品、節約能源", "ids": ["v_3575", "v_3608"], "art": "art_312", "ready": false}, {"no": 68, "level": 3, "title": "氣候變遷與生態保護", "desc": "全球暖化、異常氣候、空氣污染、自然災害", "ids": ["v_3609", "v_3642"], "art": "art_313", "ready": false}, {"no": 69, "level": 3, "title": "都市化與城鄉差距", "desc": "首都圈、人口集中、交通擁擠、鄉村生活、歸農", "ids": ["v_3643", "v_3676"], "art": "art_314", "ready": false}, {"no": 70, "level": 3, "title": "公共道德與社會規範", "desc": "排隊、讓座、噪音問題、守法、公民意識", "ids": ["v_3677", "v_3710"], "art": "art_315", "ready": false}, {"no": 71, "level": 3, "title": "志工服務與社會公益", "desc": "捐款、志願者、弱勢族群、慈善活動、幫助", "ids": ["v_3711", "v_3744"], "art": "art_316", "ready": false}, {"no": 72, "level": 3, "title": "心理健康與壓力管理", "desc": "壓力、憂鬱、失眠、心理諮商、紓壓方法", "ids": ["v_3745", "v_3778"], "art": "art_317", "ready": false}, {"no": 73, "level": 3, "title": "運動健身與健康管理", "desc": "有氧運動、肌肉訓練、體力、定期健檢、免疫力", "ids": ["v_3779", "v_3812"], "art": "art_318", "ready": false}, {"no": 74, "level": 3, "title": "閱讀習慣與文學作品", "desc": "小說、散文、詩集、作者、暢銷書、感想", "ids": ["v_3813", "v_3846"], "art": "art_319", "ready": false}, {"no": 75, "level": 3, "title": "音樂產業與韓流文化", "desc": "偶像團體、演唱會、專輯、粉絲、全球人氣", "ids": ["v_3847", "v_3880"], "art": "art_320", "ready": false}, {"no": 76, "level": 3, "title": "藝術展覽與文化生活", "desc": "美術館、畫展、傳統音樂、舞台劇、創作", "ids": ["v_3881", "v_3914"], "art": "art_321", "ready": false}, {"no": 77, "level": 3, "title": "歷史遺跡與文化遺產", "desc": "宮殿、古蹟、歷史事件、保存、觀光客", "ids": ["v_3915", "v_3948"], "art": "art_322", "ready": false}, {"no": 78, "level": 3, "title": "科學技術與生活便利", "desc": "發明、家電產品、自動化、能源、效率", "ids": ["v_3949", "v_3982"], "art": "art_323", "ready": false}, {"no": 79, "level": 3, "title": "網路安全與數位隱私", "desc": "個人資料外洩、駭客、假新聞、網路禮儀", "ids": ["v_3983", "v_4016"], "art": "art_324", "ready": false}, {"no": 80, "level": 3, "title": "溝通技巧與人際衝突", "desc": "誤會、說服、妥協、傾聽、表達意見", "ids": ["v_4017", "v_4050"], "art": "art_325", "ready": false}, {"no": 81, "level": 3, "title": "價值觀差異與世代代溝", "desc": "年輕世代、長輩、觀念衝突、尊重、理解", "ids": ["v_4051", "v_4084"], "art": "art_326", "ready": false}, {"no": 82, "level": 3, "title": "危機處理與防災安全", "desc": "火災、地震、避難、緊急聯絡、預防措施", "ids": ["v_4085", "v_4118"], "art": "art_327", "ready": false}, {"no": 83, "level": 3, "title": "法律常識與消費者權益", "desc": "合約、規定、違反、罰款、賠償、申訴", "ids": ["v_4119", "v_4152"], "art": "art_328", "ready": false}, {"no": 84, "level": 3, "title": "建築空間與城市景觀", "desc": "高樓大廈、公寓、傳統市場、都市更新", "ids": ["v_4153", "v_4186"], "art": "art_329", "ready": false}, {"no": 85, "level": 3, "title": "農業生產與食品安全", "desc": "農作物、有機食品、產地、進口、食品添加物", "ids": ["v_4187", "v_4220"], "art": "art_330", "ready": false}, {"no": 86, "level": 3, "title": "情緒細微變化與心理描寫", "desc": "後悔、羨慕、嫉妒、驕傲、失望、安心", "ids": ["v_4221", "v_4254"], "art": "art_331", "ready": false}, {"no": 87, "level": 3, "title": "邏輯推理與因果關係詞彙", "desc": "原因、結果、影響、條件、目的、基準", "ids": ["v_4255", "v_4288"], "art": "art_332", "ready": false}, {"no": 88, "level": 3, "title": "比較與對比分析詞彙", "desc": "共同點、差異點、優點、缺點、增加、減少", "ids": ["v_4289", "v_4322"], "art": "art_333", "ready": false}, {"no": 89, "level": 3, "title": "書面語高頻動詞（漢字詞動詞）", "desc": "發生、解決、維持、提供、參加、放棄", "ids": ["v_4323", "v_4356"], "art": "art_334", "ready": false}, {"no": 90, "level": 3, "title": "狀態變化與趨勢副詞", "desc": "逐漸、急劇、果然、幸好、究竟、反而", "ids": ["v_4357", "v_4390"], "art": "art_335", "ready": false}];

const VOCAB_ID_MAP = {"v_1029": "v_1118", "v_1011": "v_1307", "v_1003": "v_1308", "v_1022": "v_1309", "v_1001": "v_1341", "v_1002": "v_1342", "v_1013": "v_1343", "v_1014": "v_1344", "v_1015": "v_1345", "v_1016": "v_1346", "v_1004": "v_1375", "v_1005": "v_1376", "v_1017": "v_1377", "v_1018": "v_1378", "v_1019": "v_1379", "v_1023": "v_1380", "v_1024": "v_1381", "v_1025": "v_1382", "v_1026": "v_1383", "v_1027": "v_1384", "v_1028": "v_1385", "v_1030": "v_1386", "v_1006": "v_1409", "v_1007": "v_1410", "v_1008": "v_1411", "v_1009": "v_1412", "v_1010": "v_1413", "v_1012": "v_1414", "v_1020": "v_1749", "v_1021": "v_1750"};
const ARTICLE_ID_MAP = { 'art_101:new_01': 'art_112:new_01', 'art_101:new_02': 'art_112:new_02' };

const READ_VOCAB = [
 {
  "id": "v_1001",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "안녕하세요",
  "pos": "慣用語",
  "hanja": null,
  "meaning_zh": "你好（見面問候）",
  "example_ko": "안녕하세요? 저는 민수예요.",
  "example_zh": "你好！我是民秀。"
 },
 {
  "id": "v_1002",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "반갑다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "高興（見到你）",
  "example_ko": "만나서 반가워요.",
  "example_zh": "很高興認識你。"
 },
 {
  "id": "v_1003",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "감사하다",
  "pos": "動詞",
  "hanja": "感謝",
  "meaning_zh": "感謝、謝謝",
  "example_ko": "정말 감사합니다.",
  "example_zh": "真的很感謝您。"
 },
 {
  "id": "v_1004",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "고맙다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "謝謝、感激",
  "example_ko": "선물 고마워요.",
  "example_zh": "謝謝你的禮物。"
 },
 {
  "id": "v_1005",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "미안하다",
  "pos": "形容詞",
  "hanja": "未安",
  "meaning_zh": "抱歉、對不起",
  "example_ko": "늦어서 미안해요.",
  "example_zh": "對不起，我遲到了。"
 },
 {
  "id": "v_1006",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "괜찮다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "沒關係、還好",
  "example_ko": "괜찮아요. 걱정하지 마세요.",
  "example_zh": "沒關係，別擔心。"
 },
 {
  "id": "v_1007",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "네",
  "pos": "感嘆詞",
  "hanja": null,
  "meaning_zh": "是、對、好",
  "example_ko": "네, 저는 학생이에요.",
  "example_zh": "是的，我是學生。"
 },
 {
  "id": "v_1008",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "아니요",
  "pos": "感嘆詞",
  "hanja": null,
  "meaning_zh": "不是、不",
  "example_ko": "아니요, 저는 일본 사람이 아니에요.",
  "example_zh": "不，我不是日本人。"
 },
 {
  "id": "v_1009",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "이름",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "名字",
  "example_ko": "이름이 뭐예요?",
  "example_zh": "你叫什麼名字？"
 },
 {
  "id": "v_1010",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "저",
  "pos": "代名詞",
  "hanja": null,
  "meaning_zh": "我（謙稱）",
  "example_ko": "저는 대만 사람이에요.",
  "example_zh": "我是台灣人。"
 },
 {
  "id": "v_1011",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "나",
  "pos": "代名詞",
  "hanja": null,
  "meaning_zh": "我（對平輩、晚輩）",
  "example_ko": "나는 학생이야.",
  "example_zh": "我是學生。（對朋友說的半語）"
 },
 {
  "id": "v_1012",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "누구",
  "pos": "代名詞",
  "hanja": null,
  "meaning_zh": "誰",
  "example_ko": "이 사람은 누구예요?",
  "example_zh": "這個人是誰？"
 },
 {
  "id": "v_1013",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "무엇",
  "pos": "代名詞",
  "hanja": null,
  "meaning_zh": "什麼（口語常說 뭐）",
  "example_ko": "이것은 무엇입니까?",
  "example_zh": "這是什麼？"
 },
 {
  "id": "v_1014",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "어느",
  "pos": "冠形詞",
  "hanja": null,
  "meaning_zh": "哪、哪一個",
  "example_ko": "어느 나라 사람이에요?",
  "example_zh": "你是哪國人？"
 },
 {
  "id": "v_1015",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "사람",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "人",
  "example_ko": "저 사람은 선생님이에요.",
  "example_zh": "那個人是老師。"
 },
 {
  "id": "v_1016",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "나라",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "國家",
  "example_ko": "어느 나라에서 왔어요?",
  "example_zh": "你是從哪個國家來的？"
 },
 {
  "id": "v_1017",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "외국인",
  "pos": "名詞",
  "hanja": "外國人",
  "meaning_zh": "外國人",
  "example_ko": "그 식당에는 외국인이 많아요.",
  "example_zh": "那家餐廳外國人很多。"
 },
 {
  "id": "v_1018",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "한국",
  "pos": "名詞",
  "hanja": "韓國",
  "meaning_zh": "韓國",
  "example_ko": "저는 한국에 가고 싶어요.",
  "example_zh": "我想去韓國。"
 },
 {
  "id": "v_1019",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "대만",
  "pos": "名詞",
  "hanja": "臺灣",
  "meaning_zh": "台灣",
  "example_ko": "대만 음식은 맛있어요.",
  "example_zh": "台灣的食物很好吃。"
 },
 {
  "id": "v_1020",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "중국",
  "pos": "名詞",
  "hanja": "中國",
  "meaning_zh": "中國",
  "example_ko": "제 친구는 중국 사람이에요.",
  "example_zh": "我朋友是中國人。"
 },
 {
  "id": "v_1021",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "일본",
  "pos": "名詞",
  "hanja": "日本",
  "meaning_zh": "日本",
  "example_ko": "다음 달에 일본에 가요.",
  "example_zh": "我下個月要去日本。"
 },
 {
  "id": "v_1022",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "미국",
  "pos": "名詞",
  "hanja": "美國",
  "meaning_zh": "美國",
  "example_ko": "미국은 아주 커요.",
  "example_zh": "美國非常大。"
 },
 {
  "id": "v_1023",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "학생",
  "pos": "名詞",
  "hanja": "學生",
  "meaning_zh": "學生",
  "example_ko": "우리 반에는 학생이 스무 명 있어요.",
  "example_zh": "我們班有二十個學生。"
 },
 {
  "id": "v_1024",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "대학생",
  "pos": "名詞",
  "hanja": "大學生",
  "meaning_zh": "大學生",
  "example_ko": "제 동생은 대학생이에요.",
  "example_zh": "我弟弟是大學生。"
 },
 {
  "id": "v_1025",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "회사원",
  "pos": "名詞",
  "hanja": "會社員",
  "meaning_zh": "上班族、公司職員",
  "example_ko": "아버지는 회사원이세요.",
  "example_zh": "爸爸是上班族。"
 },
 {
  "id": "v_1026",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "선생님",
  "pos": "名詞",
  "hanja": "先生",
  "meaning_zh": "老師",
  "example_ko": "선생님, 질문이 있어요.",
  "example_zh": "老師，我有問題。"
 },
 {
  "id": "v_1027",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "의사",
  "pos": "名詞",
  "hanja": "醫師",
  "meaning_zh": "醫生",
  "example_ko": "의사 선생님이 친절해요.",
  "example_zh": "醫生很親切。"
 },
 {
  "id": "v_1028",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "간호사",
  "pos": "名詞",
  "hanja": "看護師",
  "meaning_zh": "護理師",
  "example_ko": "우리 언니는 간호사예요.",
  "example_zh": "我姊姊是護理師。"
 },
 {
  "id": "v_1029",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "요리사",
  "pos": "名詞",
  "hanja": "料理師",
  "meaning_zh": "廚師",
  "example_ko": "요리사가 음식을 만들어요.",
  "example_zh": "廚師在做菜。"
 },
 {
  "id": "v_1030",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "가수",
  "pos": "名詞",
  "hanja": "歌手",
  "meaning_zh": "歌手",
  "example_ko": "저는 그 가수를 좋아해요.",
  "example_zh": "我喜歡那個歌手。"
 },
 {
  "id": "v_1031",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "경찰",
  "pos": "名詞",
  "hanja": "警察",
  "meaning_zh": "警察",
  "example_ko": "경찰은 사람들을 도와요.",
  "example_zh": "警察幫助大家。"
 },
 {
  "id": "v_1032",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "직업",
  "pos": "名詞",
  "hanja": "職業",
  "meaning_zh": "職業、工作",
  "example_ko": "직업이 뭐예요?",
  "example_zh": "你的職業是什麼？"
 },
 {
  "id": "v_1033",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "회사",
  "pos": "名詞",
  "hanja": "會社",
  "meaning_zh": "公司",
  "example_ko": "아버지는 아침 여덟 시에 회사에 가요.",
  "example_zh": "爸爸早上八點去公司。"
 },
 {
  "id": "v_1034",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "word": "소개하다",
  "pos": "動詞",
  "hanja": "紹介",
  "meaning_zh": "介紹",
  "example_ko": "제 친구를 소개합니다.",
  "example_zh": "我來介紹我的朋友。"
 },
 {
  "id": "v_1035",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "가족",
  "pos": "名詞",
  "hanja": "家族",
  "meaning_zh": "家人、家庭",
  "example_ko": "우리 가족은 네 명이에요.",
  "example_zh": "我家有四個人。"
 },
 {
  "id": "v_1036",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "아버지",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "父親、爸爸",
  "example_ko": "아버지는 키가 커요.",
  "example_zh": "爸爸個子很高。"
 },
 {
  "id": "v_1037",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "어머니",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "母親、媽媽",
  "example_ko": "어머니는 요리를 잘하세요.",
  "example_zh": "媽媽很會做菜。"
 },
 {
  "id": "v_1038",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "아빠",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "爸爸（口語）",
  "example_ko": "아빠, 사랑해요!",
  "example_zh": "爸爸，我愛你！"
 },
 {
  "id": "v_1039",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "엄마",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "媽媽（口語）",
  "example_ko": "엄마가 김밥을 만들었어요.",
  "example_zh": "媽媽做了紫菜包飯。"
 },
 {
  "id": "v_1040",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "부모님",
  "pos": "名詞",
  "hanja": "父母",
  "meaning_zh": "父母、爸媽",
  "example_ko": "부모님은 대만에 사세요.",
  "example_zh": "我爸媽住在台灣。"
 },
 {
  "id": "v_1041",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "할아버지",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "爺爺、外公",
  "example_ko": "할아버지는 일흔 살이세요.",
  "example_zh": "爺爺七十歲。"
 },
 {
  "id": "v_1042",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "할머니",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "奶奶、外婆",
  "example_ko": "할머니 댁에 가요.",
  "example_zh": "我要去奶奶家。"
 },
 {
  "id": "v_1043",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "형",
  "pos": "名詞",
  "hanja": "兄",
  "meaning_zh": "哥哥（男生稱呼）",
  "example_ko": "형은 저보다 세 살 많아요.",
  "example_zh": "哥哥比我大三歲。"
 },
 {
  "id": "v_1044",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "오빠",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "哥哥（女生稱呼）",
  "example_ko": "오빠는 대학생이에요.",
  "example_zh": "哥哥是大學生。"
 },
 {
  "id": "v_1045",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "누나",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "姊姊（男生稱呼）",
  "example_ko": "누나는 은행에서 일해요.",
  "example_zh": "姊姊在銀行工作。"
 },
 {
  "id": "v_1046",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "언니",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "姊姊（女生稱呼）",
  "example_ko": "언니하고 같이 쇼핑했어요.",
  "example_zh": "我和姊姊一起去逛街了。"
 },
 {
  "id": "v_1047",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "동생",
  "pos": "名詞",
  "hanja": "同生",
  "meaning_zh": "弟弟、妹妹",
  "example_ko": "동생이 한 명 있어요.",
  "example_zh": "我有一個弟弟（或妹妹）。"
 },
 {
  "id": "v_1048",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "남동생",
  "pos": "名詞",
  "hanja": "男同生",
  "meaning_zh": "弟弟",
  "example_ko": "남동생은 고등학생이에요.",
  "example_zh": "弟弟是高中生。"
 },
 {
  "id": "v_1049",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "여동생",
  "pos": "名詞",
  "hanja": "女同生",
  "meaning_zh": "妹妹",
  "example_ko": "여동생이 귀여워요.",
  "example_zh": "妹妹很可愛。"
 },
 {
  "id": "v_1050",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "형제",
  "pos": "名詞",
  "hanja": "兄弟",
  "meaning_zh": "兄弟姊妹",
  "example_ko": "형제가 있어요?",
  "example_zh": "你有兄弟姊妹嗎？"
 },
 {
  "id": "v_1051",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "남편",
  "pos": "名詞",
  "hanja": "男便",
  "meaning_zh": "丈夫、先生",
  "example_ko": "남편은 회사원이에요.",
  "example_zh": "我先生是上班族。"
 },
 {
  "id": "v_1052",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "아내",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "妻子、太太",
  "example_ko": "아내와 같이 산책해요.",
  "example_zh": "我和太太一起散步。"
 },
 {
  "id": "v_1053",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "아들",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "兒子",
  "example_ko": "아들이 두 명 있어요.",
  "example_zh": "我有兩個兒子。"
 },
 {
  "id": "v_1054",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "딸",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "女兒",
  "example_ko": "딸이 피아노를 쳐요.",
  "example_zh": "女兒在彈鋼琴。"
 },
 {
  "id": "v_1055",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "아이",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "小孩、孩子",
  "example_ko": "아이가 공원에서 놀아요.",
  "example_zh": "小孩在公園玩。"
 },
 {
  "id": "v_1056",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "친구",
  "pos": "名詞",
  "hanja": "親舊",
  "meaning_zh": "朋友",
  "example_ko": "친구하고 영화를 봤어요.",
  "example_zh": "我和朋友看了電影。"
 },
 {
  "id": "v_1057",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "남자",
  "pos": "名詞",
  "hanja": "男子",
  "meaning_zh": "男生、男人",
  "example_ko": "저 남자는 누구예요?",
  "example_zh": "那個男生是誰？"
 },
 {
  "id": "v_1058",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "여자",
  "pos": "名詞",
  "hanja": "女子",
  "meaning_zh": "女生、女人",
  "example_ko": "그 여자는 제 언니예요.",
  "example_zh": "那個女生是我姊姊。"
 },
 {
  "id": "v_1059",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "우리",
  "pos": "代名詞",
  "hanja": null,
  "meaning_zh": "我們、我的（家人、國家等）",
  "example_ko": "우리 같이 가요.",
  "example_zh": "我們一起去吧。"
 },
 {
  "id": "v_1060",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "명",
  "pos": "名詞（量詞）",
  "hanja": "名",
  "meaning_zh": "個人、名（算人數）",
  "example_ko": "교실에 학생이 열 명 있어요.",
  "example_zh": "教室裡有十個學生。"
 },
 {
  "id": "v_1061",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "분",
  "pos": "名詞（量詞）",
  "hanja": null,
  "meaning_zh": "位（算人數的敬稱）",
  "example_ko": "몇 분이세요?",
  "example_zh": "請問幾位？"
 },
 {
  "id": "v_1062",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "있다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "有、在",
  "example_ko": "저는 언니가 있어요.",
  "example_zh": "我有姊姊。"
 },
 {
  "id": "v_1063",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "없다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "沒有、不在",
  "example_ko": "저는 형제가 없어요.",
  "example_zh": "我沒有兄弟姊妹。"
 },
 {
  "id": "v_1064",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "같이",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "一起",
  "example_ko": "가족하고 같이 저녁을 먹어요.",
  "example_zh": "我和家人一起吃晚餐。"
 },
 {
  "id": "v_1065",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "살다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "住、生活",
  "example_ko": "저는 서울에 살아요.",
  "example_zh": "我住在首爾。"
 },
 {
  "id": "v_1066",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "결혼하다",
  "pos": "動詞",
  "hanja": "結婚",
  "meaning_zh": "結婚",
  "example_ko": "언니가 내년에 결혼해요.",
  "example_zh": "姊姊明年要結婚。"
 },
 {
  "id": "v_1067",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "사랑하다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "愛",
  "example_ko": "저는 가족을 사랑해요.",
  "example_zh": "我愛我的家人。"
 },
 {
  "id": "v_1068",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "word": "사진",
  "pos": "名詞",
  "hanja": "寫眞",
  "meaning_zh": "照片",
  "example_ko": "가족 사진을 찍었어요.",
  "example_zh": "我們拍了全家福。"
 },
 {
  "id": "v_1069",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "공",
  "pos": "數詞",
  "hanja": "空",
  "meaning_zh": "零（電話號碼的 0）",
  "example_ko": "휴대폰 번호는 공일공으로 시작해요.",
  "example_zh": "手機號碼是 010 開頭。"
 },
 {
  "id": "v_1070",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "일",
  "pos": "數詞",
  "hanja": "一",
  "meaning_zh": "一",
  "example_ko": "일 더하기 일은 이예요.",
  "example_zh": "一加一等於二。"
 },
 {
  "id": "v_1071",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "이",
  "pos": "數詞",
  "hanja": "二",
  "meaning_zh": "二",
  "example_ko": "이 층에 화장실이 있어요.",
  "example_zh": "二樓有洗手間。"
 },
 {
  "id": "v_1072",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "삼",
  "pos": "數詞",
  "hanja": "三",
  "meaning_zh": "三",
  "example_ko": "삼월에 학교가 시작해요.",
  "example_zh": "三月開學。"
 },
 {
  "id": "v_1073",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "사",
  "pos": "數詞",
  "hanja": "四",
  "meaning_zh": "四",
  "example_ko": "사월 사일이에요.",
  "example_zh": "四月四日。"
 },
 {
  "id": "v_1074",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "오",
  "pos": "數詞",
  "hanja": "五",
  "meaning_zh": "五",
  "example_ko": "오 번 버스를 타세요.",
  "example_zh": "請搭五號公車。"
 },
 {
  "id": "v_1075",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "육",
  "pos": "數詞",
  "hanja": "六",
  "meaning_zh": "六",
  "example_ko": "육 층으로 올라가세요.",
  "example_zh": "請上六樓。"
 },
 {
  "id": "v_1076",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "칠",
  "pos": "數詞",
  "hanja": "七",
  "meaning_zh": "七",
  "example_ko": "칠월에 여름 방학이 있어요.",
  "example_zh": "七月有暑假。"
 },
 {
  "id": "v_1077",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "팔",
  "pos": "數詞",
  "hanja": "八",
  "meaning_zh": "八",
  "example_ko": "팔월은 아주 더워요.",
  "example_zh": "八月很熱。"
 },
 {
  "id": "v_1078",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "구",
  "pos": "數詞",
  "hanja": "九",
  "meaning_zh": "九",
  "example_ko": "구 번 출구로 나가세요.",
  "example_zh": "請從九號出口出去。"
 },
 {
  "id": "v_1079",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "십",
  "pos": "數詞",
  "hanja": "十",
  "meaning_zh": "十",
  "example_ko": "십 분 후에 만나요.",
  "example_zh": "十分鐘後見。"
 },
 {
  "id": "v_1080",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "백",
  "pos": "數詞",
  "hanja": "百",
  "meaning_zh": "百",
  "example_ko": "이 책은 백 쪽이에요.",
  "example_zh": "這本書有一百頁。"
 },
 {
  "id": "v_1081",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "천",
  "pos": "數詞",
  "hanja": "千",
  "meaning_zh": "千",
  "example_ko": "커피가 삼천 원이에요.",
  "example_zh": "咖啡三千韓元。"
 },
 {
  "id": "v_1082",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "만",
  "pos": "數詞",
  "hanja": "萬",
  "meaning_zh": "萬",
  "example_ko": "이 가방은 오만 원이에요.",
  "example_zh": "這個包包五萬韓元。"
 },
 {
  "id": "v_1083",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "년",
  "pos": "名詞（量詞）",
  "hanja": "年",
  "meaning_zh": "年",
  "example_ko": "저는 이천 년에 태어났어요.",
  "example_zh": "我是 2000 年出生的。"
 },
 {
  "id": "v_1084",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "월",
  "pos": "名詞（量詞）",
  "hanja": "月",
  "meaning_zh": "月",
  "example_ko": "지금은 몇 월이에요?",
  "example_zh": "現在是幾月？"
 },
 {
  "id": "v_1085",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "일",
  "pos": "名詞（量詞）",
  "hanja": "日",
  "meaning_zh": "日、號（日期）",
  "example_ko": "오늘은 십오 일이에요.",
  "example_zh": "今天是十五號。"
 },
 {
  "id": "v_1086",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "날짜",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "日期",
  "example_ko": "오늘 날짜가 어떻게 돼요?",
  "example_zh": "今天是幾月幾號？"
 },
 {
  "id": "v_1087",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "요일",
  "pos": "名詞",
  "hanja": "曜日",
  "meaning_zh": "星期（幾）",
  "example_ko": "오늘은 무슨 요일이에요?",
  "example_zh": "今天星期幾？"
 },
 {
  "id": "v_1088",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "월요일",
  "pos": "名詞",
  "hanja": "月曜日",
  "meaning_zh": "星期一",
  "example_ko": "월요일에 한국어 수업이 있어요.",
  "example_zh": "星期一有韓文課。"
 },
 {
  "id": "v_1089",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "화요일",
  "pos": "名詞",
  "hanja": "火曜日",
  "meaning_zh": "星期二",
  "example_ko": "화요일 저녁에 운동해요.",
  "example_zh": "我星期二晚上運動。"
 },
 {
  "id": "v_1090",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "수요일",
  "pos": "名詞",
  "hanja": "水曜日",
  "meaning_zh": "星期三",
  "example_ko": "수요일은 바빠요.",
  "example_zh": "星期三很忙。"
 },
 {
  "id": "v_1091",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "목요일",
  "pos": "名詞",
  "hanja": "木曜日",
  "meaning_zh": "星期四",
  "example_ko": "목요일에 친구를 만나요.",
  "example_zh": "我星期四要見朋友。"
 },
 {
  "id": "v_1092",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "금요일",
  "pos": "名詞",
  "hanja": "金曜日",
  "meaning_zh": "星期五",
  "example_ko": "금요일 밤에 영화를 봐요.",
  "example_zh": "我星期五晚上看電影。"
 },
 {
  "id": "v_1093",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "토요일",
  "pos": "名詞",
  "hanja": "土曜日",
  "meaning_zh": "星期六",
  "example_ko": "토요일에는 늦게 일어나요.",
  "example_zh": "星期六我會晚起。"
 },
 {
  "id": "v_1094",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "일요일",
  "pos": "名詞",
  "hanja": "日曜日",
  "meaning_zh": "星期日、星期天",
  "example_ko": "일요일에 교회에 가요.",
  "example_zh": "我星期天去教會。"
 },
 {
  "id": "v_1095",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "주말",
  "pos": "名詞",
  "hanja": "週末",
  "meaning_zh": "週末",
  "example_ko": "주말에 뭐 해요?",
  "example_zh": "週末要做什麼？"
 },
 {
  "id": "v_1096",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "주",
  "pos": "名詞",
  "hanja": "週",
  "meaning_zh": "週、星期（一週）",
  "example_ko": "다음 주에 시험이 있어요.",
  "example_zh": "下週有考試。"
 },
 {
  "id": "v_1097",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "생일",
  "pos": "名詞",
  "hanja": "生日",
  "meaning_zh": "生日",
  "example_ko": "생일이 언제예요?",
  "example_zh": "你的生日是什麼時候？"
 },
 {
  "id": "v_1098",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "전화번호",
  "pos": "名詞",
  "hanja": "電話番號",
  "meaning_zh": "電話號碼",
  "example_ko": "전화번호 좀 알려 주세요.",
  "example_zh": "請告訴我你的電話號碼。"
 },
 {
  "id": "v_1099",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "번",
  "pos": "名詞（量詞）",
  "hanja": "番",
  "meaning_zh": "號、次",
  "example_ko": "몇 번 버스를 타요?",
  "example_zh": "要搭幾號公車？"
 },
 {
  "id": "v_1100",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "층",
  "pos": "名詞（量詞）",
  "hanja": "層",
  "meaning_zh": "樓、層",
  "example_ko": "화장실은 삼 층에 있어요.",
  "example_zh": "洗手間在三樓。"
 },
 {
  "id": "v_1101",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "몇",
  "pos": "數詞",
  "hanja": null,
  "meaning_zh": "幾、多少",
  "example_ko": "가족이 몇 명이에요?",
  "example_zh": "你家有幾個人？"
 },
 {
  "id": "v_1102",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "word": "며칠",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "幾號、幾天",
  "example_ko": "오늘은 며칠이에요?",
  "example_zh": "今天是幾號？"
 },
 {
  "id": "v_1103",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "하나",
  "pos": "數詞",
  "hanja": null,
  "meaning_zh": "一（固有詞數字）",
  "example_ko": "사과 하나 주세요.",
  "example_zh": "請給我一顆蘋果。"
 },
 {
  "id": "v_1104",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "둘",
  "pos": "數詞",
  "hanja": null,
  "meaning_zh": "二",
  "example_ko": "우리 둘이 같이 가요.",
  "example_zh": "我們兩個一起去吧。"
 },
 {
  "id": "v_1105",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "셋",
  "pos": "數詞",
  "hanja": null,
  "meaning_zh": "三",
  "example_ko": "하나, 둘, 셋! 사진 찍어요.",
  "example_zh": "一、二、三！拍照囉。"
 },
 {
  "id": "v_1106",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "넷",
  "pos": "數詞",
  "hanja": null,
  "meaning_zh": "四",
  "example_ko": "의자가 넷 있어요.",
  "example_zh": "有四張椅子。"
 },
 {
  "id": "v_1107",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "다섯",
  "pos": "數詞",
  "hanja": null,
  "meaning_zh": "五",
  "example_ko": "다섯 시에 만나요.",
  "example_zh": "五點見。"
 },
 {
  "id": "v_1108",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "여섯",
  "pos": "數詞",
  "hanja": null,
  "meaning_zh": "六",
  "example_ko": "저는 여섯 시에 일어나요.",
  "example_zh": "我六點起床。"
 },
 {
  "id": "v_1109",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "일곱",
  "pos": "數詞",
  "hanja": null,
  "meaning_zh": "七",
  "example_ko": "일곱 시에 아침을 먹어요.",
  "example_zh": "我七點吃早餐。"
 },
 {
  "id": "v_1110",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "여덟",
  "pos": "數詞",
  "hanja": null,
  "meaning_zh": "八",
  "example_ko": "여덟 시에 회사에 가요.",
  "example_zh": "我八點去公司。"
 },
 {
  "id": "v_1111",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "아홉",
  "pos": "數詞",
  "hanja": null,
  "meaning_zh": "九",
  "example_ko": "수업은 아홉 시에 시작해요.",
  "example_zh": "課九點開始。"
 },
 {
  "id": "v_1112",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "열",
  "pos": "數詞",
  "hanja": null,
  "meaning_zh": "十",
  "example_ko": "열 시에 자요.",
  "example_zh": "我十點睡覺。"
 },
 {
  "id": "v_1113",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "스물",
  "pos": "數詞",
  "hanja": null,
  "meaning_zh": "二十",
  "example_ko": "저는 스물다섯 살이에요.",
  "example_zh": "我二十五歲。"
 },
 {
  "id": "v_1114",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "시",
  "pos": "名詞（量詞）",
  "hanja": "時",
  "meaning_zh": "點（幾點鐘）",
  "example_ko": "지금 몇 시예요?",
  "example_zh": "現在幾點？"
 },
 {
  "id": "v_1115",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "분",
  "pos": "名詞（量詞）",
  "hanja": "分",
  "meaning_zh": "分（幾分鐘）",
  "example_ko": "세 시 십 분이에요.",
  "example_zh": "三點十分。"
 },
 {
  "id": "v_1116",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "시간",
  "pos": "名詞",
  "hanja": "時間",
  "meaning_zh": "時間、小時",
  "example_ko": "시간이 없어요.",
  "example_zh": "我沒有時間。"
 },
 {
  "id": "v_1117",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "반",
  "pos": "名詞",
  "hanja": "半",
  "meaning_zh": "半（點半）",
  "example_ko": "두 시 반에 만나요.",
  "example_zh": "兩點半見。"
 },
 {
  "id": "v_1118",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "아침",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "早上、早餐",
  "example_ko": "아침을 꼭 드세요.",
  "example_zh": "一定要吃早餐喔。"
 },
 {
  "id": "v_1119",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "점심",
  "pos": "名詞",
  "hanja": "點心",
  "meaning_zh": "中午、午餐",
  "example_ko": "점심에 비빔밥을 먹었어요.",
  "example_zh": "中午吃了拌飯。"
 },
 {
  "id": "v_1120",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "저녁",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "晚上、晚餐",
  "example_ko": "저녁에 가족하고 밥을 먹어요.",
  "example_zh": "晚上和家人一起吃飯。"
 },
 {
  "id": "v_1121",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "밤",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "夜晚、晚上",
  "example_ko": "밤에 별이 많아요.",
  "example_zh": "晚上星星很多。"
 },
 {
  "id": "v_1122",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "오전",
  "pos": "名詞",
  "hanja": "午前",
  "meaning_zh": "上午",
  "example_ko": "오전에 수업이 있어요.",
  "example_zh": "上午有課。"
 },
 {
  "id": "v_1123",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "오후",
  "pos": "名詞",
  "hanja": "午後",
  "meaning_zh": "下午",
  "example_ko": "오후에 도서관에 가요.",
  "example_zh": "下午去圖書館。"
 },
 {
  "id": "v_1124",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "새벽",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "凌晨、清晨",
  "example_ko": "새벽 두 시에 잤어요.",
  "example_zh": "凌晨兩點才睡。"
 },
 {
  "id": "v_1125",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "일어나다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "起床、站起來",
  "example_ko": "저는 매일 일곱 시에 일어나요.",
  "example_zh": "我每天七點起床。"
 },
 {
  "id": "v_1126",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "자다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "睡覺",
  "example_ko": "어제 늦게 잤어요.",
  "example_zh": "我昨天很晚睡。"
 },
 {
  "id": "v_1127",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "세수하다",
  "pos": "動詞",
  "hanja": "洗手",
  "meaning_zh": "洗臉",
  "example_ko": "일어나서 세수해요.",
  "example_zh": "起床後洗臉。"
 },
 {
  "id": "v_1128",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "샤워하다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "淋浴、洗澡",
  "example_ko": "운동하고 샤워해요.",
  "example_zh": "運動完洗澡。"
 },
 {
  "id": "v_1129",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "출근하다",
  "pos": "動詞",
  "hanja": "出勤",
  "meaning_zh": "上班",
  "example_ko": "아홉 시까지 출근해요.",
  "example_zh": "九點前要上班。"
 },
 {
  "id": "v_1130",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "퇴근하다",
  "pos": "動詞",
  "hanja": "退勤",
  "meaning_zh": "下班",
  "example_ko": "여섯 시에 퇴근해요.",
  "example_zh": "六點下班。"
 },
 {
  "id": "v_1131",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "매일",
  "pos": "副詞",
  "hanja": "每日",
  "meaning_zh": "每天",
  "example_ko": "매일 한국어를 공부해요.",
  "example_zh": "我每天學韓文。"
 },
 {
  "id": "v_1132",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "보통",
  "pos": "副詞",
  "hanja": "普通",
  "meaning_zh": "通常、一般",
  "example_ko": "주말에는 보통 집에 있어요.",
  "example_zh": "週末我通常待在家。"
 },
 {
  "id": "v_1133",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "늦다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "晚、遲",
  "example_ko": "늦어서 죄송해요.",
  "example_zh": "對不起我遲到了。"
 },
 {
  "id": "v_1134",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "일찍",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "早、提早",
  "example_ko": "오늘은 일찍 자요.",
  "example_zh": "今天早點睡。"
 },
 {
  "id": "v_1135",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "쯤",
  "pos": "名詞（依存）",
  "hanja": null,
  "meaning_zh": "左右、大約",
  "example_ko": "열두 시쯤 점심을 먹어요.",
  "example_zh": "十二點左右吃午餐。"
 },
 {
  "id": "v_1136",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "word": "하루",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "一天",
  "example_ko": "하루에 세 번 밥을 먹어요.",
  "example_zh": "一天吃三餐。"
 },
 {
  "id": "v_1137",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "교실",
  "pos": "名詞",
  "hanja": "教室",
  "meaning_zh": "教室",
  "example_ko": "교실에 학생들이 있어요.",
  "example_zh": "教室裡有學生。"
 },
 {
  "id": "v_1138",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "책상",
  "pos": "名詞",
  "hanja": "冊床",
  "meaning_zh": "書桌",
  "example_ko": "책상 위에 책이 있어요.",
  "example_zh": "書桌上有書。"
 },
 {
  "id": "v_1139",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "의자",
  "pos": "名詞",
  "hanja": "椅子",
  "meaning_zh": "椅子",
  "example_ko": "의자에 앉으세요.",
  "example_zh": "請坐在椅子上。"
 },
 {
  "id": "v_1140",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "책",
  "pos": "名詞",
  "hanja": "冊",
  "meaning_zh": "書",
  "example_ko": "이 책은 재미있어요.",
  "example_zh": "這本書很有趣。"
 },
 {
  "id": "v_1141",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "교과서",
  "pos": "名詞",
  "hanja": "教科書",
  "meaning_zh": "課本",
  "example_ko": "교과서 십 쪽을 보세요.",
  "example_zh": "請看課本第十頁。"
 },
 {
  "id": "v_1142",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "공책",
  "pos": "名詞",
  "hanja": "空冊",
  "meaning_zh": "筆記本",
  "example_ko": "공책에 단어를 쓰세요.",
  "example_zh": "請把單字寫在筆記本上。"
 },
 {
  "id": "v_1143",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "연필",
  "pos": "名詞",
  "hanja": "鉛筆",
  "meaning_zh": "鉛筆",
  "example_ko": "연필 좀 빌려 주세요.",
  "example_zh": "請借我一下鉛筆。"
 },
 {
  "id": "v_1144",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "볼펜",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "原子筆",
  "example_ko": "볼펜으로 이름을 쓰세요.",
  "example_zh": "請用原子筆寫名字。"
 },
 {
  "id": "v_1145",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "지우개",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "橡皮擦",
  "example_ko": "지우개가 있어요?",
  "example_zh": "你有橡皮擦嗎？"
 },
 {
  "id": "v_1146",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "가방",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "書包、包包",
  "example_ko": "가방에 책이 많아요.",
  "example_zh": "書包裡有很多書。"
 },
 {
  "id": "v_1147",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "칠판",
  "pos": "名詞",
  "hanja": "漆板",
  "meaning_zh": "黑板",
  "example_ko": "선생님이 칠판에 글을 써요.",
  "example_zh": "老師在黑板上寫字。"
 },
 {
  "id": "v_1148",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "종이",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "紙",
  "example_ko": "종이 한 장 주세요.",
  "example_zh": "請給我一張紙。"
 },
 {
  "id": "v_1149",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "사전",
  "pos": "名詞",
  "hanja": "辭典",
  "meaning_zh": "字典、辭典",
  "example_ko": "모르는 단어는 사전을 찾아요.",
  "example_zh": "不會的單字就查字典。"
 },
 {
  "id": "v_1150",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "컴퓨터",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "電腦",
  "example_ko": "컴퓨터로 숙제를 해요.",
  "example_zh": "用電腦寫作業。"
 },
 {
  "id": "v_1151",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "시계",
  "pos": "名詞",
  "hanja": "時計",
  "meaning_zh": "時鐘、手錶",
  "example_ko": "교실에 시계가 있어요.",
  "example_zh": "教室裡有時鐘。"
 },
 {
  "id": "v_1152",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "필통",
  "pos": "名詞",
  "hanja": "筆筒",
  "meaning_zh": "筆袋、鉛筆盒",
  "example_ko": "필통에 볼펜이 있어요.",
  "example_zh": "筆袋裡有原子筆。"
 },
 {
  "id": "v_1153",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "수업",
  "pos": "名詞",
  "hanja": "授業",
  "meaning_zh": "課、上課",
  "example_ko": "수업이 아홉 시에 시작해요.",
  "example_zh": "課九點開始。"
 },
 {
  "id": "v_1154",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "숙제",
  "pos": "名詞",
  "hanja": "宿題",
  "meaning_zh": "作業、功課",
  "example_ko": "오늘 숙제가 많아요.",
  "example_zh": "今天作業很多。"
 },
 {
  "id": "v_1155",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "시험",
  "pos": "名詞",
  "hanja": "試驗",
  "meaning_zh": "考試",
  "example_ko": "내일 한국어 시험이 있어요.",
  "example_zh": "明天有韓文考試。"
 },
 {
  "id": "v_1156",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "공부하다",
  "pos": "動詞",
  "hanja": "工夫",
  "meaning_zh": "讀書、學習",
  "example_ko": "도서관에서 공부해요.",
  "example_zh": "我在圖書館讀書。"
 },
 {
  "id": "v_1157",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "배우다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "學、學習",
  "example_ko": "저는 한국어를 배워요.",
  "example_zh": "我在學韓文。"
 },
 {
  "id": "v_1158",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "가르치다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "教",
  "example_ko": "어머니는 학교에서 영어를 가르치세요.",
  "example_zh": "媽媽在學校教英文。"
 },
 {
  "id": "v_1159",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "질문",
  "pos": "名詞",
  "hanja": "質問",
  "meaning_zh": "問題（提問）",
  "example_ko": "질문이 있어요?",
  "example_zh": "有問題嗎？"
 },
 {
  "id": "v_1160",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "대답하다",
  "pos": "動詞",
  "hanja": "對答",
  "meaning_zh": "回答",
  "example_ko": "학생이 질문에 대답해요.",
  "example_zh": "學生回答問題。"
 },
 {
  "id": "v_1161",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "알다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "知道、認識",
  "example_ko": "그 사람을 알아요?",
  "example_zh": "你認識那個人嗎？"
 },
 {
  "id": "v_1162",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "모르다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "不知道、不認識",
  "example_ko": "이 단어를 몰라요.",
  "example_zh": "我不知道這個單字。"
 },
 {
  "id": "v_1163",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "반",
  "pos": "名詞",
  "hanja": "班",
  "meaning_zh": "班、班級",
  "example_ko": "우리 반에는 학생이 열 명 있어요.",
  "example_zh": "我們班有十個學生。"
 },
 {
  "id": "v_1164",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "학년",
  "pos": "名詞",
  "hanja": "學年",
  "meaning_zh": "年級",
  "example_ko": "저는 대학교 이 학년이에요.",
  "example_zh": "我是大學二年級。"
 },
 {
  "id": "v_1165",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "한국어",
  "pos": "名詞",
  "hanja": "韓國語",
  "meaning_zh": "韓文、韓語",
  "example_ko": "한국어는 재미있어요.",
  "example_zh": "韓文很有趣。"
 },
 {
  "id": "v_1166",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "영어",
  "pos": "名詞",
  "hanja": "英語",
  "meaning_zh": "英文、英語",
  "example_ko": "영어를 조금 할 수 있어요.",
  "example_zh": "我會說一點英文。"
 },
 {
  "id": "v_1167",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "단어",
  "pos": "名詞",
  "hanja": "單語",
  "meaning_zh": "單字",
  "example_ko": "이 단어는 어려워요.",
  "example_zh": "這個單字很難。"
 },
 {
  "id": "v_1168",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "문제",
  "pos": "名詞",
  "hanja": "問題",
  "meaning_zh": "題目、問題",
  "example_ko": "이 문제는 쉬워요.",
  "example_zh": "這題很簡單。"
 },
 {
  "id": "v_1169",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "시작하다",
  "pos": "動詞",
  "hanja": "始作",
  "meaning_zh": "開始",
  "example_ko": "수업을 시작합시다.",
  "example_zh": "我們開始上課吧。"
 },
 {
  "id": "v_1170",
  "level": 1,
  "topic": "教室與文具用品",
  "word": "끝나다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "結束",
  "example_ko": "수업이 세 시에 끝나요.",
  "example_zh": "課三點結束。"
 },
 {
  "id": "v_1171",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "집",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "家、房子",
  "example_ko": "우리 집은 학교 근처에 있어요.",
  "example_zh": "我家在學校附近。"
 },
 {
  "id": "v_1172",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "아파트",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "公寓（大樓）",
  "example_ko": "저는 아파트 십 층에 살아요.",
  "example_zh": "我住在公寓十樓。"
 },
 {
  "id": "v_1173",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "방",
  "pos": "名詞",
  "hanja": "房",
  "meaning_zh": "房間",
  "example_ko": "제 방은 작아요.",
  "example_zh": "我的房間很小。"
 },
 {
  "id": "v_1174",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "거실",
  "pos": "名詞",
  "hanja": "居室",
  "meaning_zh": "客廳",
  "example_ko": "가족들이 거실에서 텔레비전을 봐요.",
  "example_zh": "家人在客廳看電視。"
 },
 {
  "id": "v_1175",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "부엌",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "廚房",
  "example_ko": "어머니가 부엌에서 요리해요.",
  "example_zh": "媽媽在廚房做菜。"
 },
 {
  "id": "v_1176",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "화장실",
  "pos": "名詞",
  "hanja": "化粧室",
  "meaning_zh": "洗手間、廁所",
  "example_ko": "화장실이 어디예요?",
  "example_zh": "洗手間在哪裡？"
 },
 {
  "id": "v_1177",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "욕실",
  "pos": "名詞",
  "hanja": "浴室",
  "meaning_zh": "浴室",
  "example_ko": "욕실에서 샤워해요.",
  "example_zh": "在浴室洗澡。"
 },
 {
  "id": "v_1178",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "침실",
  "pos": "名詞",
  "hanja": "寢室",
  "meaning_zh": "臥室",
  "example_ko": "침실에 침대가 두 개 있어요.",
  "example_zh": "臥室裡有兩張床。"
 },
 {
  "id": "v_1179",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "현관",
  "pos": "名詞",
  "hanja": "玄關",
  "meaning_zh": "玄關、門口",
  "example_ko": "현관에서 신발을 벗으세요.",
  "example_zh": "請在玄關脫鞋。"
 },
 {
  "id": "v_1180",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "문",
  "pos": "名詞",
  "hanja": "門",
  "meaning_zh": "門",
  "example_ko": "문을 닫아 주세요.",
  "example_zh": "請幫我關門。"
 },
 {
  "id": "v_1181",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "창문",
  "pos": "名詞",
  "hanja": "窗門",
  "meaning_zh": "窗戶",
  "example_ko": "창문을 열까요?",
  "example_zh": "要開窗嗎？"
 },
 {
  "id": "v_1182",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "벽",
  "pos": "名詞",
  "hanja": "壁",
  "meaning_zh": "牆壁",
  "example_ko": "벽에 사진이 있어요.",
  "example_zh": "牆上有照片。"
 },
 {
  "id": "v_1183",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "바닥",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "地板",
  "example_ko": "바닥에 앉아서 밥을 먹어요.",
  "example_zh": "坐在地板上吃飯。"
 },
 {
  "id": "v_1184",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "계단",
  "pos": "名詞",
  "hanja": "階段",
  "meaning_zh": "樓梯",
  "example_ko": "엘리베이터가 없어서 계단으로 올라가요.",
  "example_zh": "沒有電梯，所以走樓梯上去。"
 },
 {
  "id": "v_1185",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "엘리베이터",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "電梯",
  "example_ko": "엘리베이터를 타고 오 층에 가요.",
  "example_zh": "搭電梯到五樓。"
 },
 {
  "id": "v_1186",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "침대",
  "pos": "名詞",
  "hanja": "寢臺",
  "meaning_zh": "床",
  "example_ko": "침대가 아주 편해요.",
  "example_zh": "床很舒服。"
 },
 {
  "id": "v_1187",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "소파",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "沙發",
  "example_ko": "소파에서 잠깐 쉬었어요.",
  "example_zh": "在沙發上休息了一下。"
 },
 {
  "id": "v_1188",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "책장",
  "pos": "名詞",
  "hanja": "冊欌",
  "meaning_zh": "書櫃、書架",
  "example_ko": "책장에 책이 많아요.",
  "example_zh": "書櫃裡有很多書。"
 },
 {
  "id": "v_1189",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "옷장",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "衣櫃",
  "example_ko": "옷장에 옷을 넣으세요.",
  "example_zh": "請把衣服放進衣櫃。"
 },
 {
  "id": "v_1190",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "식탁",
  "pos": "名詞",
  "hanja": "食卓",
  "meaning_zh": "餐桌",
  "example_ko": "식탁 위에 과일이 있어요.",
  "example_zh": "餐桌上有水果。"
 },
 {
  "id": "v_1191",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "냉장고",
  "pos": "名詞",
  "hanja": "冷藏庫",
  "meaning_zh": "冰箱",
  "example_ko": "냉장고에 우유가 있어요.",
  "example_zh": "冰箱裡有牛奶。"
 },
 {
  "id": "v_1192",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "텔레비전",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "電視",
  "example_ko": "저녁에 텔레비전을 봐요.",
  "example_zh": "晚上看電視。"
 },
 {
  "id": "v_1193",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "세탁기",
  "pos": "名詞",
  "hanja": "洗濯機",
  "meaning_zh": "洗衣機",
  "example_ko": "세탁기로 빨래를 해요.",
  "example_zh": "用洗衣機洗衣服。"
 },
 {
  "id": "v_1194",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "에어컨",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "冷氣",
  "example_ko": "더워요. 에어컨을 켜 주세요.",
  "example_zh": "好熱，請開冷氣。"
 },
 {
  "id": "v_1195",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "거울",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "鏡子",
  "example_ko": "화장실에 거울이 있어요.",
  "example_zh": "洗手間有鏡子。"
 },
 {
  "id": "v_1196",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "이불",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "棉被",
  "example_ko": "겨울에는 두꺼운 이불을 덮어요.",
  "example_zh": "冬天蓋厚棉被。"
 },
 {
  "id": "v_1197",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "베개",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "枕頭",
  "example_ko": "베개가 너무 높아요.",
  "example_zh": "枕頭太高了。"
 },
 {
  "id": "v_1198",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "불",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "燈、火",
  "example_ko": "방에 불을 켜세요.",
  "example_zh": "請打開房間的燈。"
 },
 {
  "id": "v_1199",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "켜다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "打開（燈、電器）",
  "example_ko": "컴퓨터를 켜요.",
  "example_zh": "打開電腦。"
 },
 {
  "id": "v_1200",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "끄다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "關掉（燈、電器）",
  "example_ko": "자기 전에 불을 꺼요.",
  "example_zh": "睡覺前關燈。"
 },
 {
  "id": "v_1201",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "열다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "打開（門、窗、蓋子）",
  "example_ko": "창문을 열어요.",
  "example_zh": "打開窗戶。"
 },
 {
  "id": "v_1202",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "닫다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "關上（門、窗）",
  "example_ko": "추워요. 문을 닫으세요.",
  "example_zh": "好冷，請關門。"
 },
 {
  "id": "v_1203",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "깨끗하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "乾淨",
  "example_ko": "방이 아주 깨끗해요.",
  "example_zh": "房間很乾淨。"
 },
 {
  "id": "v_1204",
  "level": 1,
  "topic": "居家空間與基本家具",
  "word": "넓다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "寬敞、寬",
  "example_ko": "거실이 넓어요.",
  "example_zh": "客廳很寬敞。"
 },
 {
  "id": "v_1205",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "위",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "上面",
  "example_ko": "책상 위에 컴퓨터가 있어요.",
  "example_zh": "書桌上有電腦。"
 },
 {
  "id": "v_1206",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "아래",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "下面",
  "example_ko": "의자 아래에 가방이 있어요.",
  "example_zh": "椅子下面有包包。"
 },
 {
  "id": "v_1207",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "밑",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "底下、下面",
  "example_ko": "침대 밑에 고양이가 있어요.",
  "example_zh": "床底下有一隻貓。"
 },
 {
  "id": "v_1208",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "안",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "裡面",
  "example_ko": "가방 안에 책이 있어요.",
  "example_zh": "包包裡有書。"
 },
 {
  "id": "v_1209",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "밖",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "外面",
  "example_ko": "밖에 비가 와요.",
  "example_zh": "外面在下雨。"
 },
 {
  "id": "v_1210",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "속",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "裡頭、內部",
  "example_ko": "주머니 속에 열쇠가 있어요.",
  "example_zh": "口袋裡有鑰匙。"
 },
 {
  "id": "v_1211",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "앞",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "前面",
  "example_ko": "학교 앞에서 만나요.",
  "example_zh": "在學校前面見。"
 },
 {
  "id": "v_1212",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "뒤",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "後面",
  "example_ko": "집 뒤에 공원이 있어요.",
  "example_zh": "家後面有公園。"
 },
 {
  "id": "v_1213",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "옆",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "旁邊",
  "example_ko": "제 옆에 앉으세요.",
  "example_zh": "請坐我旁邊。"
 },
 {
  "id": "v_1214",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "사이",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "之間、中間",
  "example_ko": "은행과 우체국 사이에 카페가 있어요.",
  "example_zh": "銀行和郵局之間有咖啡廳。"
 },
 {
  "id": "v_1215",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "가운데",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "正中間",
  "example_ko": "방 가운데에 식탁이 있어요.",
  "example_zh": "房間正中間有餐桌。"
 },
 {
  "id": "v_1216",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "맞은편",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "對面",
  "example_ko": "병원 맞은편에 약국이 있어요.",
  "example_zh": "醫院對面有藥局。"
 },
 {
  "id": "v_1217",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "건너편",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "（馬路、河的）對面",
  "example_ko": "길 건너편에 버스 정류장이 있어요.",
  "example_zh": "馬路對面有公車站。"
 },
 {
  "id": "v_1218",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "근처",
  "pos": "名詞",
  "hanja": "近處",
  "meaning_zh": "附近",
  "example_ko": "이 근처에 편의점이 있어요?",
  "example_zh": "這附近有便利商店嗎？"
 },
 {
  "id": "v_1219",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "오른쪽",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "右邊",
  "example_ko": "오른쪽으로 가세요.",
  "example_zh": "請往右走。"
 },
 {
  "id": "v_1220",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "왼쪽",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "左邊",
  "example_ko": "화장실은 왼쪽에 있어요.",
  "example_zh": "洗手間在左邊。"
 },
 {
  "id": "v_1221",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "쪽",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "邊、方向",
  "example_ko": "이쪽으로 오세요.",
  "example_zh": "請往這邊來。"
 },
 {
  "id": "v_1222",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "여기",
  "pos": "代名詞",
  "hanja": null,
  "meaning_zh": "這裡",
  "example_ko": "여기가 우리 교실이에요.",
  "example_zh": "這裡是我們的教室。"
 },
 {
  "id": "v_1223",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "거기",
  "pos": "代名詞",
  "hanja": null,
  "meaning_zh": "那裡（離聽話者近）",
  "example_ko": "거기에서 기다리세요.",
  "example_zh": "請在那裡等。"
 },
 {
  "id": "v_1224",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "저기",
  "pos": "代名詞",
  "hanja": null,
  "meaning_zh": "那裡（離兩人都遠）",
  "example_ko": "저기가 우리 학교예요.",
  "example_zh": "那邊是我們學校。"
 },
 {
  "id": "v_1225",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "어디",
  "pos": "代名詞",
  "hanja": null,
  "meaning_zh": "哪裡",
  "example_ko": "집이 어디예요?",
  "example_zh": "你家在哪裡？"
 },
 {
  "id": "v_1226",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "이",
  "pos": "冠形詞",
  "hanja": null,
  "meaning_zh": "這（個）",
  "example_ko": "이 책은 제 책이에요.",
  "example_zh": "這本書是我的。"
 },
 {
  "id": "v_1227",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "그",
  "pos": "冠形詞",
  "hanja": null,
  "meaning_zh": "那（個）（剛提到的）",
  "example_ko": "그 사람은 제 친구예요.",
  "example_zh": "那個人是我朋友。"
 },
 {
  "id": "v_1228",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "저",
  "pos": "冠形詞",
  "hanja": null,
  "meaning_zh": "那（個）（遠處的）",
  "example_ko": "저 건물이 병원이에요.",
  "example_zh": "那棟建築是醫院。"
 },
 {
  "id": "v_1229",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "이것",
  "pos": "代名詞",
  "hanja": null,
  "meaning_zh": "這個（東西）",
  "example_ko": "이것은 제 가방이에요.",
  "example_zh": "這是我的包包。"
 },
 {
  "id": "v_1230",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "그것",
  "pos": "代名詞",
  "hanja": null,
  "meaning_zh": "那個（東西）",
  "example_ko": "그것은 무엇이에요?",
  "example_zh": "那是什麼？"
 },
 {
  "id": "v_1231",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "저것",
  "pos": "代名詞",
  "hanja": null,
  "meaning_zh": "那個（遠處的東西）",
  "example_ko": "저것은 남산타워예요.",
  "example_zh": "那是南山塔。"
 },
 {
  "id": "v_1232",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "곳",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "地方、場所",
  "example_ko": "여기는 조용한 곳이에요.",
  "example_zh": "這裡是個安靜的地方。"
 },
 {
  "id": "v_1233",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "동쪽",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "東邊",
  "example_ko": "해는 동쪽에서 떠요.",
  "example_zh": "太陽從東邊升起。"
 },
 {
  "id": "v_1234",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "서쪽",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "西邊",
  "example_ko": "해가 서쪽으로 져요.",
  "example_zh": "太陽往西邊落下。"
 },
 {
  "id": "v_1235",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "남쪽",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "南邊",
  "example_ko": "부산은 한국 남쪽에 있어요.",
  "example_zh": "釜山在韓國南部。"
 },
 {
  "id": "v_1236",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "북쪽",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "北邊",
  "example_ko": "서울은 부산의 북쪽에 있어요.",
  "example_zh": "首爾在釜山的北邊。"
 },
 {
  "id": "v_1237",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "놓다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "放、擺",
  "example_ko": "책을 책상 위에 놓으세요.",
  "example_zh": "請把書放在書桌上。"
 },
 {
  "id": "v_1238",
  "level": 1,
  "topic": "位置與方位介詞",
  "word": "두다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "放、擱（放著）",
  "example_ko": "열쇠를 어디에 뒀어요?",
  "example_zh": "你把鑰匙放在哪裡了？"
 },
 {
  "id": "v_1239",
  "level": 1,
  "topic": "常見交通工具",
  "word": "교통",
  "pos": "名詞",
  "hanja": "交通",
  "meaning_zh": "交通",
  "example_ko": "서울은 교통이 편리해요.",
  "example_zh": "首爾交通很方便。"
 },
 {
  "id": "v_1240",
  "level": 1,
  "topic": "常見交通工具",
  "word": "버스",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "公車、巴士",
  "example_ko": "버스로 학교에 가요.",
  "example_zh": "我搭公車去學校。"
 },
 {
  "id": "v_1241",
  "level": 1,
  "topic": "常見交通工具",
  "word": "지하철",
  "pos": "名詞",
  "hanja": "地下鐵",
  "meaning_zh": "地鐵、捷運",
  "example_ko": "지하철이 빨라요.",
  "example_zh": "地鐵很快。"
 },
 {
  "id": "v_1242",
  "level": 1,
  "topic": "常見交通工具",
  "word": "택시",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "計程車",
  "example_ko": "늦어서 택시를 탔어요.",
  "example_zh": "因為遲到了，所以搭了計程車。"
 },
 {
  "id": "v_1243",
  "level": 1,
  "topic": "常見交通工具",
  "word": "기차",
  "pos": "名詞",
  "hanja": "汽車",
  "meaning_zh": "火車",
  "example_ko": "기차로 부산에 가요.",
  "example_zh": "搭火車去釜山。"
 },
 {
  "id": "v_1244",
  "level": 1,
  "topic": "常見交通工具",
  "word": "비행기",
  "pos": "名詞",
  "hanja": "飛行機",
  "meaning_zh": "飛機",
  "example_ko": "비행기로 두 시간 걸려요.",
  "example_zh": "搭飛機要兩個小時。"
 },
 {
  "id": "v_1245",
  "level": 1,
  "topic": "常見交通工具",
  "word": "배",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "船",
  "example_ko": "배를 타고 제주도에 갔어요.",
  "example_zh": "搭船去了濟州島。"
 },
 {
  "id": "v_1246",
  "level": 1,
  "topic": "常見交通工具",
  "word": "자전거",
  "pos": "名詞",
  "hanja": "自轉車",
  "meaning_zh": "腳踏車",
  "example_ko": "주말에 자전거를 타요.",
  "example_zh": "週末騎腳踏車。"
 },
 {
  "id": "v_1247",
  "level": 1,
  "topic": "常見交通工具",
  "word": "오토바이",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "機車、摩托車",
  "example_ko": "대만에는 오토바이가 많아요.",
  "example_zh": "台灣的機車很多。"
 },
 {
  "id": "v_1248",
  "level": 1,
  "topic": "常見交通工具",
  "word": "자동차",
  "pos": "名詞",
  "hanja": "自動車",
  "meaning_zh": "汽車",
  "example_ko": "아버지는 자동차를 운전해요.",
  "example_zh": "爸爸開車。"
 },
 {
  "id": "v_1249",
  "level": 1,
  "topic": "常見交通工具",
  "word": "차",
  "pos": "名詞",
  "hanja": "車",
  "meaning_zh": "車子",
  "example_ko": "차가 많이 막혀요.",
  "example_zh": "很塞車。"
 },
 {
  "id": "v_1250",
  "level": 1,
  "topic": "常見交通工具",
  "word": "정류장",
  "pos": "名詞",
  "hanja": "停留場",
  "meaning_zh": "公車站、停靠站",
  "example_ko": "버스 정류장에서 기다려요.",
  "example_zh": "在公車站等車。"
 },
 {
  "id": "v_1251",
  "level": 1,
  "topic": "常見交通工具",
  "word": "역",
  "pos": "名詞",
  "hanja": "驛",
  "meaning_zh": "車站（火車、地鐵）",
  "example_ko": "역 앞에서 만나요.",
  "example_zh": "在車站前面見。"
 },
 {
  "id": "v_1252",
  "level": 1,
  "topic": "常見交通工具",
  "word": "공항",
  "pos": "名詞",
  "hanja": "空港",
  "meaning_zh": "機場",
  "example_ko": "공항까지 지하철로 가요.",
  "example_zh": "搭地鐵到機場。"
 },
 {
  "id": "v_1253",
  "level": 1,
  "topic": "常見交通工具",
  "word": "표",
  "pos": "名詞",
  "hanja": "票",
  "meaning_zh": "票",
  "example_ko": "기차 표를 샀어요.",
  "example_zh": "我買了火車票。"
 },
 {
  "id": "v_1254",
  "level": 1,
  "topic": "常見交通工具",
  "word": "운전하다",
  "pos": "動詞",
  "hanja": "運轉",
  "meaning_zh": "開車、駕駛",
  "example_ko": "저는 운전할 수 있어요.",
  "example_zh": "我會開車。"
 },
 {
  "id": "v_1255",
  "level": 1,
  "topic": "常見交通工具",
  "word": "타다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "搭、坐、騎（交通工具）",
  "example_ko": "저는 매일 지하철을 타요.",
  "example_zh": "我每天搭地鐵。"
 },
 {
  "id": "v_1256",
  "level": 1,
  "topic": "常見交通工具",
  "word": "내리다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "下（車）",
  "example_ko": "다음 역에서 내리세요.",
  "example_zh": "請在下一站下車。"
 },
 {
  "id": "v_1257",
  "level": 1,
  "topic": "常見交通工具",
  "word": "걷다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "走、走路",
  "example_ko": "매일 삼십 분 걸어요.",
  "example_zh": "我每天走路三十分鐘。"
 },
 {
  "id": "v_1258",
  "level": 1,
  "topic": "常見交通工具",
  "word": "걸어가다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "走路去",
  "example_ko": "학교까지 걸어가요.",
  "example_zh": "我走路去學校。"
 },
 {
  "id": "v_1259",
  "level": 1,
  "topic": "常見交通工具",
  "word": "출발하다",
  "pos": "動詞",
  "hanja": "出發",
  "meaning_zh": "出發",
  "example_ko": "기차가 아홉 시에 출발해요.",
  "example_zh": "火車九點出發。"
 },
 {
  "id": "v_1260",
  "level": 1,
  "topic": "常見交通工具",
  "word": "도착하다",
  "pos": "動詞",
  "hanja": "到着",
  "meaning_zh": "到達、抵達",
  "example_ko": "부산에 오후 한 시에 도착해요.",
  "example_zh": "下午一點抵達釜山。"
 },
 {
  "id": "v_1261",
  "level": 1,
  "topic": "常見交通工具",
  "word": "멀다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "遠",
  "example_ko": "회사가 집에서 멀어요.",
  "example_zh": "公司離家很遠。"
 },
 {
  "id": "v_1262",
  "level": 1,
  "topic": "常見交通工具",
  "word": "가깝다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "近",
  "example_ko": "학교가 아주 가까워요.",
  "example_zh": "學校很近。"
 },
 {
  "id": "v_1263",
  "level": 1,
  "topic": "常見交通工具",
  "word": "길",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "路、道路",
  "example_ko": "길을 몰라요.",
  "example_zh": "我不知道路。"
 },
 {
  "id": "v_1264",
  "level": 1,
  "topic": "常見交通工具",
  "word": "걸리다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "花（時間）、需要（多久）",
  "example_ko": "집에서 회사까지 한 시간 걸려요.",
  "example_zh": "從家裡到公司要一個小時。"
 },
 {
  "id": "v_1265",
  "level": 1,
  "topic": "常見交通工具",
  "word": "호선",
  "pos": "名詞（量詞）",
  "hanja": "號線",
  "meaning_zh": "號線（地鐵路線）",
  "example_ko": "이 호선으로 갈아타세요.",
  "example_zh": "請轉乘二號線。"
 },
 {
  "id": "v_1266",
  "level": 1,
  "topic": "常見交通工具",
  "word": "출구",
  "pos": "名詞",
  "hanja": "出口",
  "meaning_zh": "出口",
  "example_ko": "삼 번 출구로 나오세요.",
  "example_zh": "請從三號出口出來。"
 },
 {
  "id": "v_1267",
  "level": 1,
  "topic": "常見交通工具",
  "word": "입구",
  "pos": "名詞",
  "hanja": "入口",
  "meaning_zh": "入口",
  "example_ko": "입구가 어디예요?",
  "example_zh": "入口在哪裡？"
 },
 {
  "id": "v_1268",
  "level": 1,
  "topic": "常見交通工具",
  "word": "기사",
  "pos": "名詞",
  "hanja": "技士",
  "meaning_zh": "司機",
  "example_ko": "택시 기사님이 친절해요.",
  "example_zh": "計程車司機很親切。"
 },
 {
  "id": "v_1269",
  "level": 1,
  "topic": "常見交通工具",
  "word": "자리",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "座位、位子",
  "example_ko": "이 자리에 앉아도 돼요?",
  "example_zh": "我可以坐這個位子嗎？"
 },
 {
  "id": "v_1270",
  "level": 1,
  "topic": "常見交通工具",
  "word": "고속버스",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "客運、長途巴士",
  "example_ko": "고속버스로 대구에 가요.",
  "example_zh": "搭客運去大邱。"
 },
 {
  "id": "v_1271",
  "level": 1,
  "topic": "常見交通工具",
  "word": "터미널",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "客運站、轉運站",
  "example_ko": "버스 터미널은 역 옆에 있어요.",
  "example_zh": "客運站在車站旁邊。"
 },
 {
  "id": "v_1272",
  "level": 1,
  "topic": "常見交通工具",
  "word": "천천히",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "慢慢地",
  "example_ko": "천천히 운전하세요.",
  "example_zh": "請慢慢開。"
 },
 {
  "id": "v_1273",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "학교",
  "pos": "名詞",
  "hanja": "學校",
  "meaning_zh": "學校",
  "example_ko": "우리 학교는 크고 예뻐요.",
  "example_zh": "我們學校又大又漂亮。"
 },
 {
  "id": "v_1274",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "대학교",
  "pos": "名詞",
  "hanja": "大學校",
  "meaning_zh": "大學",
  "example_ko": "형은 서울에 있는 대학교에 다녀요.",
  "example_zh": "哥哥在首爾的大學念書。"
 },
 {
  "id": "v_1275",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "병원",
  "pos": "名詞",
  "hanja": "病院",
  "meaning_zh": "醫院",
  "example_ko": "아파서 병원에 갔어요.",
  "example_zh": "因為不舒服，所以去了醫院。"
 },
 {
  "id": "v_1276",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "은행",
  "pos": "名詞",
  "hanja": "銀行",
  "meaning_zh": "銀行",
  "example_ko": "은행은 네 시에 문을 닫아요.",
  "example_zh": "銀行四點關門。"
 },
 {
  "id": "v_1277",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "우체국",
  "pos": "名詞",
  "hanja": "郵遞局",
  "meaning_zh": "郵局",
  "example_ko": "우체국에서 편지를 보내요.",
  "example_zh": "在郵局寄信。"
 },
 {
  "id": "v_1278",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "도서관",
  "pos": "名詞",
  "hanja": "圖書館",
  "meaning_zh": "圖書館",
  "example_ko": "도서관은 조용해요.",
  "example_zh": "圖書館很安靜。"
 },
 {
  "id": "v_1279",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "공원",
  "pos": "名詞",
  "hanja": "公園",
  "meaning_zh": "公園",
  "example_ko": "공원에서 산책해요.",
  "example_zh": "在公園散步。"
 },
 {
  "id": "v_1280",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "시장",
  "pos": "名詞",
  "hanja": "市場",
  "meaning_zh": "市場",
  "example_ko": "전통 시장은 물건이 싸요.",
  "example_zh": "傳統市場的東西很便宜。"
 },
 {
  "id": "v_1281",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "백화점",
  "pos": "名詞",
  "hanja": "百貨店",
  "meaning_zh": "百貨公司",
  "example_ko": "백화점에서 옷을 샀어요.",
  "example_zh": "在百貨公司買了衣服。"
 },
 {
  "id": "v_1282",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "편의점",
  "pos": "名詞",
  "hanja": "便宜店",
  "meaning_zh": "便利商店",
  "example_ko": "편의점은 이십사 시간 문을 열어요.",
  "example_zh": "便利商店二十四小時營業。"
 },
 {
  "id": "v_1283",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "약국",
  "pos": "名詞",
  "hanja": "藥局",
  "meaning_zh": "藥局、藥房",
  "example_ko": "약국은 병원 옆에 있어요.",
  "example_zh": "藥局在醫院旁邊。"
 },
 {
  "id": "v_1284",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "서점",
  "pos": "名詞",
  "hanja": "書店",
  "meaning_zh": "書店",
  "example_ko": "서점에서 한국어 책을 샀어요.",
  "example_zh": "在書店買了韓文書。"
 },
 {
  "id": "v_1285",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "빵집",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "麵包店",
  "example_ko": "빵집에서 빵 냄새가 나요.",
  "example_zh": "麵包店傳來麵包香。"
 },
 {
  "id": "v_1286",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "교회",
  "pos": "名詞",
  "hanja": "教會",
  "meaning_zh": "教會、教堂",
  "example_ko": "교회 앞에 사람들이 많아요.",
  "example_zh": "教會前面人很多。"
 },
 {
  "id": "v_1287",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "건물",
  "pos": "名詞",
  "hanja": "建物",
  "meaning_zh": "建築物、大樓",
  "example_ko": "저 높은 건물이 회사예요.",
  "example_zh": "那棟高樓是公司。"
 },
 {
  "id": "v_1288",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "거리",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "街道、街",
  "example_ko": "명동 거리는 항상 복잡해요.",
  "example_zh": "明洞的街上總是很擁擠。"
 },
 {
  "id": "v_1289",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "사거리",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "十字路口",
  "example_ko": "사거리에서 오른쪽으로 가세요.",
  "example_zh": "請在十字路口往右走。"
 },
 {
  "id": "v_1290",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "건너다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "越過、過（馬路）",
  "example_ko": "길을 건너세요.",
  "example_zh": "請過馬路。"
 },
 {
  "id": "v_1291",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "쭉",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "一直（往前）",
  "example_ko": "이 길로 쭉 가세요.",
  "example_zh": "請沿著這條路一直走。"
 },
 {
  "id": "v_1292",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "돌다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "轉、轉彎",
  "example_ko": "저 모퉁이에서 왼쪽으로 도세요.",
  "example_zh": "請在那個轉角左轉。"
 },
 {
  "id": "v_1293",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "좌회전하다",
  "pos": "動詞",
  "hanja": "左回轉",
  "meaning_zh": "左轉",
  "example_ko": "다음 사거리에서 좌회전하세요.",
  "example_zh": "請在下一個十字路口左轉。"
 },
 {
  "id": "v_1294",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "우회전하다",
  "pos": "動詞",
  "hanja": "右回轉",
  "meaning_zh": "右轉",
  "example_ko": "은행 앞에서 우회전하세요.",
  "example_zh": "請在銀行前面右轉。"
 },
 {
  "id": "v_1295",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "지나다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "經過、通過",
  "example_ko": "다리를 지나면 학교가 있어요.",
  "example_zh": "過了橋就是學校。"
 },
 {
  "id": "v_1296",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "찾다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "找、尋找",
  "example_ko": "우체국을 찾고 있어요.",
  "example_zh": "我在找郵局。"
 },
 {
  "id": "v_1297",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "묻다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "問",
  "example_ko": "길을 몰라서 경찰에게 물었어요.",
  "example_zh": "我不知道路，所以問了警察。"
 },
 {
  "id": "v_1298",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "동네",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "社區、街坊",
  "example_ko": "우리 동네에는 공원이 많아요.",
  "example_zh": "我們社區有很多公園。"
 },
 {
  "id": "v_1299",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "도시",
  "pos": "名詞",
  "hanja": "都市",
  "meaning_zh": "城市、都市",
  "example_ko": "서울은 큰 도시예요.",
  "example_zh": "首爾是大城市。"
 },
 {
  "id": "v_1300",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "시내",
  "pos": "名詞",
  "hanja": "市內",
  "meaning_zh": "市區、市中心",
  "example_ko": "주말에 시내에 나가요.",
  "example_zh": "週末去市區。"
 },
 {
  "id": "v_1301",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "서울",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "首爾",
  "example_ko": "저는 서울에서 일해요.",
  "example_zh": "我在首爾工作。"
 },
 {
  "id": "v_1302",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "가게",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "店、商店",
  "example_ko": "이 가게는 밤 열 시까지 해요.",
  "example_zh": "這家店開到晚上十點。"
 },
 {
  "id": "v_1303",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "주차장",
  "pos": "名詞",
  "hanja": "駐車場",
  "meaning_zh": "停車場",
  "example_ko": "주차장이 건물 뒤에 있어요.",
  "example_zh": "停車場在大樓後面。"
 },
 {
  "id": "v_1304",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "꽃집",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "花店",
  "example_ko": "꽃집에서 장미를 샀어요.",
  "example_zh": "在花店買了玫瑰。"
 },
 {
  "id": "v_1305",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "끝",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "盡頭、結尾",
  "example_ko": "이 길 끝에 은행이 있어요.",
  "example_zh": "這條路的盡頭有銀行。"
 },
 {
  "id": "v_1306",
  "level": 1,
  "topic": "問路與城市地標",
  "word": "바로",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "就、正好、馬上",
  "example_ko": "약국은 바로 옆에 있어요.",
  "example_zh": "藥局就在旁邊。"
 },
 {
  "id": "v_1307",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "커피",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "咖啡",
  "example_ko": "커피 한 잔 마실까요?",
  "example_zh": "要不要喝杯咖啡？"
 },
 {
  "id": "v_1308",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "물",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "水",
  "example_ko": "물 한 잔 주세요.",
  "example_zh": "請給我一杯水。"
 },
 {
  "id": "v_1309",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "주문하다",
  "pos": "動詞",
  "hanja": "注文",
  "meaning_zh": "點餐、訂購",
  "example_ko": "커피를 두 잔 주문했어요.",
  "example_zh": "我點了兩杯咖啡。"
 },
 {
  "id": "v_1310",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "카페",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "咖啡廳",
  "example_ko": "카페에서 친구를 기다려요.",
  "example_zh": "在咖啡廳等朋友。"
 },
 {
  "id": "v_1311",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "아메리카노",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "美式咖啡",
  "example_ko": "아이스 아메리카노 한 잔 주세요.",
  "example_zh": "請給我一杯冰美式。"
 },
 {
  "id": "v_1312",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "라떼",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "拿鐵",
  "example_ko": "저는 따뜻한 라떼를 좋아해요.",
  "example_zh": "我喜歡熱拿鐵。"
 },
 {
  "id": "v_1313",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "녹차",
  "pos": "名詞",
  "hanja": "綠茶",
  "meaning_zh": "綠茶",
  "example_ko": "녹차는 건강에 좋아요.",
  "example_zh": "綠茶對健康很好。"
 },
 {
  "id": "v_1314",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "홍차",
  "pos": "名詞",
  "hanja": "紅茶",
  "meaning_zh": "紅茶",
  "example_ko": "홍차에 설탕을 넣어요.",
  "example_zh": "在紅茶裡加糖。"
 },
 {
  "id": "v_1315",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "차",
  "pos": "名詞",
  "hanja": "茶",
  "meaning_zh": "茶",
  "example_ko": "따뜻한 차를 마셔요.",
  "example_zh": "喝熱茶。"
 },
 {
  "id": "v_1316",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "주스",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "果汁",
  "example_ko": "오렌지 주스 두 잔 주세요.",
  "example_zh": "請給我兩杯柳橙汁。"
 },
 {
  "id": "v_1317",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "콜라",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "可樂",
  "example_ko": "콜라는 너무 달아요.",
  "example_zh": "可樂太甜了。"
 },
 {
  "id": "v_1318",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "케이크",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "蛋糕",
  "example_ko": "생일 케이크를 샀어요.",
  "example_zh": "我買了生日蛋糕。"
 },
 {
  "id": "v_1319",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "쿠키",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "餅乾",
  "example_ko": "쿠키하고 우유를 먹어요.",
  "example_zh": "吃餅乾配牛奶。"
 },
 {
  "id": "v_1320",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "빙수",
  "pos": "名詞",
  "hanja": "冰水",
  "meaning_zh": "刨冰（韓式剉冰）",
  "example_ko": "여름에는 빙수가 인기가 많아요.",
  "example_zh": "夏天刨冰很受歡迎。"
 },
 {
  "id": "v_1321",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "아이스",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "冰的（飲料）",
  "example_ko": "아이스로 드릴까요?",
  "example_zh": "要冰的嗎？"
 },
 {
  "id": "v_1322",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "따뜻하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "溫暖、熱的（飲料）",
  "example_ko": "따뜻한 커피 주세요.",
  "example_zh": "請給我熱咖啡。"
 },
 {
  "id": "v_1323",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "뜨겁다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "燙、很熱",
  "example_ko": "커피가 뜨거워요. 조심하세요.",
  "example_zh": "咖啡很燙，小心。"
 },
 {
  "id": "v_1324",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "차갑다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "冰冷、冰涼",
  "example_ko": "차가운 물 한 잔 주세요.",
  "example_zh": "請給我一杯冰水。"
 },
 {
  "id": "v_1325",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "시원하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "涼爽、冰涼爽口",
  "example_ko": "시원한 주스를 마시고 싶어요.",
  "example_zh": "我想喝冰涼的果汁。"
 },
 {
  "id": "v_1326",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "잔",
  "pos": "名詞（量詞）",
  "hanja": "盞",
  "meaning_zh": "杯（算飲料）",
  "example_ko": "커피 두 잔 주세요.",
  "example_zh": "請給我兩杯咖啡。"
 },
 {
  "id": "v_1327",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "컵",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "杯子",
  "example_ko": "컵이 깨졌어요.",
  "example_zh": "杯子破了。"
 },
 {
  "id": "v_1328",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "얼음",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "冰塊",
  "example_ko": "얼음은 조금만 넣어 주세요.",
  "example_zh": "冰塊請少放一點。"
 },
 {
  "id": "v_1329",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "설탕",
  "pos": "名詞",
  "hanja": "雪糖",
  "meaning_zh": "糖、砂糖",
  "example_ko": "설탕은 빼 주세요.",
  "example_zh": "請不要加糖。"
 },
 {
  "id": "v_1330",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "빨대",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "吸管",
  "example_ko": "빨대 하나 주세요.",
  "example_zh": "請給我一根吸管。"
 },
 {
  "id": "v_1331",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "사이즈",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "尺寸、大小（杯）",
  "example_ko": "사이즈는 어떻게 드릴까요?",
  "example_zh": "請問要什麼尺寸？"
 },
 {
  "id": "v_1332",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "포장",
  "pos": "名詞",
  "hanja": "包裝",
  "meaning_zh": "外帶、打包；包裝",
  "example_ko": "포장해 주세요.",
  "example_zh": "請幫我外帶。"
 },
 {
  "id": "v_1333",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "손님",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "客人",
  "example_ko": "손님, 주문하시겠어요?",
  "example_zh": "客人，請問要點餐嗎？"
 },
 {
  "id": "v_1334",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "점원",
  "pos": "名詞",
  "hanja": "店員",
  "meaning_zh": "店員",
  "example_ko": "점원이 아주 친절해요.",
  "example_zh": "店員非常親切。"
 },
 {
  "id": "v_1335",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "초콜릿",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "巧克力",
  "example_ko": "초콜릿 케이크가 맛있어요.",
  "example_zh": "巧克力蛋糕很好吃。"
 },
 {
  "id": "v_1336",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "샌드위치",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "三明治",
  "example_ko": "점심에 샌드위치를 먹었어요.",
  "example_zh": "中午吃了三明治。"
 },
 {
  "id": "v_1337",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "휴지",
  "pos": "名詞",
  "hanja": "休紙",
  "meaning_zh": "衛生紙、紙巾",
  "example_ko": "휴지 좀 주세요.",
  "example_zh": "請給我一些紙巾。"
 },
 {
  "id": "v_1338",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "영수증",
  "pos": "名詞",
  "hanja": "領收證",
  "meaning_zh": "收據",
  "example_ko": "영수증 필요하세요?",
  "example_zh": "需要收據嗎？"
 },
 {
  "id": "v_1339",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "쓰다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "苦",
  "example_ko": "이 커피는 너무 써요.",
  "example_zh": "這杯咖啡太苦了。"
 },
 {
  "id": "v_1340",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "word": "디저트",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "甜點",
  "example_ko": "디저트로 케이크를 먹어요.",
  "example_zh": "甜點吃蛋糕。"
 },
 {
  "id": "v_1341",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "음식",
  "pos": "名詞",
  "hanja": "飲食",
  "meaning_zh": "食物、料理",
  "example_ko": "저는 한국 음식을 좋아해요.",
  "example_zh": "我喜歡韓國料理。"
 },
 {
  "id": "v_1342",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "밥",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "飯、餐",
  "example_ko": "저는 아침에 밥을 먹어요.",
  "example_zh": "我早上吃飯。"
 },
 {
  "id": "v_1343",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "김치",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "韓式泡菜",
  "example_ko": "김치가 조금 매워요.",
  "example_zh": "泡菜有點辣。"
 },
 {
  "id": "v_1344",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "라면",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "泡麵、拉麵",
  "example_ko": "배가 고파서 라면을 먹었어요.",
  "example_zh": "肚子餓了，所以吃了泡麵。"
 },
 {
  "id": "v_1345",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "비빔밥",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "韓式拌飯",
  "example_ko": "비빔밥 하나 주세요.",
  "example_zh": "請給我一份拌飯。"
 },
 {
  "id": "v_1346",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "불고기",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "韓式烤肉",
  "example_ko": "불고기가 정말 맛있어요.",
  "example_zh": "韓式烤肉真的很好吃。"
 },
 {
  "id": "v_1347",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "떡볶이",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "辣炒年糕",
  "example_ko": "학교 앞에서 떡볶이를 사 먹었어요.",
  "example_zh": "在學校前面買了辣炒年糕來吃。"
 },
 {
  "id": "v_1348",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "김밥",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "紫菜包飯",
  "example_ko": "소풍 때 김밥을 싸요.",
  "example_zh": "郊遊時會包紫菜包飯。"
 },
 {
  "id": "v_1349",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "냉면",
  "pos": "名詞",
  "hanja": "冷麵",
  "meaning_zh": "冷麵",
  "example_ko": "여름에는 시원한 냉면이 맛있어요.",
  "example_zh": "夏天冰涼的冷麵很好吃。"
 },
 {
  "id": "v_1350",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "삼겹살",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "五花肉",
  "example_ko": "친구들하고 삼겹살을 구워 먹었어요.",
  "example_zh": "和朋友們烤五花肉來吃。"
 },
 {
  "id": "v_1351",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "갈비",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "排骨（韓式烤排骨）",
  "example_ko": "갈비는 조금 비싸요.",
  "example_zh": "排骨有點貴。"
 },
 {
  "id": "v_1352",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "치킨",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "炸雞",
  "example_ko": "치킨하고 맥주를 시켰어요.",
  "example_zh": "點了炸雞和啤酒。"
 },
 {
  "id": "v_1353",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "짜장면",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "炸醬麵",
  "example_ko": "이사하는 날에 짜장면을 먹어요.",
  "example_zh": "搬家那天吃炸醬麵。"
 },
 {
  "id": "v_1354",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "짬뽕",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "炒碼麵（辣海鮮湯麵）",
  "example_ko": "짬뽕은 국물이 매워요.",
  "example_zh": "炒碼麵的湯很辣。"
 },
 {
  "id": "v_1355",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "김치찌개",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "泡菜鍋",
  "example_ko": "어머니가 김치찌개를 끓였어요.",
  "example_zh": "媽媽煮了泡菜鍋。"
 },
 {
  "id": "v_1356",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "된장찌개",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "大醬湯",
  "example_ko": "된장찌개는 한국의 집밥이에요.",
  "example_zh": "大醬湯是韓國的家常菜。"
 },
 {
  "id": "v_1357",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "순두부찌개",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "嫩豆腐鍋",
  "example_ko": "순두부찌개에 계란을 넣어요.",
  "example_zh": "在嫩豆腐鍋裡加雞蛋。"
 },
 {
  "id": "v_1358",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "찌개",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "鍋、燉湯（湯少料多）",
  "example_ko": "찌개를 같이 먹어요.",
  "example_zh": "一起吃鍋。"
 },
 {
  "id": "v_1359",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "국",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "湯",
  "example_ko": "아침에 국하고 밥을 먹어요.",
  "example_zh": "早上吃湯和飯。"
 },
 {
  "id": "v_1360",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "국수",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "麵、麵條",
  "example_ko": "점심에 국수를 먹었어요.",
  "example_zh": "中午吃了麵。"
 },
 {
  "id": "v_1361",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "떡",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "年糕",
  "example_ko": "떡을 좋아해요?",
  "example_zh": "你喜歡年糕嗎？"
 },
 {
  "id": "v_1362",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "만두",
  "pos": "名詞",
  "hanja": "饅頭",
  "meaning_zh": "餃子",
  "example_ko": "만두를 쪄서 먹어요.",
  "example_zh": "把餃子蒸來吃。"
 },
 {
  "id": "v_1363",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "김",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "海苔",
  "example_ko": "김에 밥을 싸서 먹어요.",
  "example_zh": "用海苔包飯吃。"
 },
 {
  "id": "v_1364",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "반찬",
  "pos": "名詞",
  "hanja": "飯饌",
  "meaning_zh": "小菜、配菜",
  "example_ko": "한국 식당은 반찬이 많아요.",
  "example_zh": "韓國餐廳的小菜很多。"
 },
 {
  "id": "v_1365",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "삼계탕",
  "pos": "名詞",
  "hanja": "蔘雞湯",
  "meaning_zh": "人蔘雞湯",
  "example_ko": "여름에 삼계탕을 먹어요.",
  "example_zh": "夏天吃人蔘雞湯。"
 },
 {
  "id": "v_1366",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "잡채",
  "pos": "名詞",
  "hanja": "雜菜",
  "meaning_zh": "雜菜（韓式炒冬粉）",
  "example_ko": "잡채는 생일에 자주 먹어요.",
  "example_zh": "生日時常吃雜菜。"
 },
 {
  "id": "v_1367",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "파전",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "蔥煎餅",
  "example_ko": "비가 오는 날에는 파전이 생각나요.",
  "example_zh": "下雨天會想吃蔥煎餅。"
 },
 {
  "id": "v_1368",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "순대",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "血腸（韓式米腸）",
  "example_ko": "시장에서 순대를 샀어요.",
  "example_zh": "在市場買了血腸。"
 },
 {
  "id": "v_1369",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "어묵",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "魚板",
  "example_ko": "겨울에는 따뜻한 어묵이 좋아요.",
  "example_zh": "冬天熱熱的魚板最棒了。"
 },
 {
  "id": "v_1370",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "튀김",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "炸物、天婦羅",
  "example_ko": "떡볶이하고 튀김을 같이 먹어요.",
  "example_zh": "辣炒年糕配炸物一起吃。"
 },
 {
  "id": "v_1371",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "호떡",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "糖餅（韓式黑糖餅）",
  "example_ko": "호떡은 달고 맛있어요.",
  "example_zh": "糖餅甜甜的很好吃。"
 },
 {
  "id": "v_1372",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "한식",
  "pos": "名詞",
  "hanja": "韓食",
  "meaning_zh": "韓式料理",
  "example_ko": "외국인 친구가 한식을 좋아해요.",
  "example_zh": "外國朋友喜歡韓式料理。"
 },
 {
  "id": "v_1373",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "분식",
  "pos": "名詞",
  "hanja": "粉食",
  "meaning_zh": "小吃（麵食、炸物等平價小吃）",
  "example_ko": "분식집에서 김밥을 먹었어요.",
  "example_zh": "在小吃店吃了紫菜包飯。"
 },
 {
  "id": "v_1374",
  "level": 1,
  "topic": "韓國常見平民美食",
  "word": "요리",
  "pos": "名詞",
  "hanja": "料理",
  "meaning_zh": "料理、做菜",
  "example_ko": "저는 요리를 잘 못해요.",
  "example_zh": "我不太會做菜。"
 },
 {
  "id": "v_1375",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "식당",
  "pos": "名詞",
  "hanja": "食堂",
  "meaning_zh": "餐廳、飯館",
  "example_ko": "학교 앞 식당에서 점심을 먹어요.",
  "example_zh": "我在學校前面的餐廳吃午餐。"
 },
 {
  "id": "v_1376",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "메뉴",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "菜單",
  "example_ko": "메뉴 좀 보여 주세요.",
  "example_zh": "請給我看一下菜單。"
 },
 {
  "id": "v_1377",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "숟가락",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "湯匙",
  "example_ko": "숟가락 좀 주세요.",
  "example_zh": "請給我湯匙。"
 },
 {
  "id": "v_1378",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "젓가락",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "筷子",
  "example_ko": "젓가락으로 국수를 먹어요.",
  "example_zh": "用筷子吃麵。"
 },
 {
  "id": "v_1379",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "맛",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "味道",
  "example_ko": "이 음식은 맛이 좋아요.",
  "example_zh": "這道菜味道很好。"
 },
 {
  "id": "v_1380",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "맛있다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "好吃、美味",
  "example_ko": "이 식당 음식이 맛있어요.",
  "example_zh": "這家餐廳的菜很好吃。"
 },
 {
  "id": "v_1381",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "맵다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "辣",
  "example_ko": "떡볶이가 너무 매워요.",
  "example_zh": "辣炒年糕太辣了。"
 },
 {
  "id": "v_1382",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "달다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "甜",
  "example_ko": "이 케이크는 아주 달아요.",
  "example_zh": "這個蛋糕很甜。"
 },
 {
  "id": "v_1383",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "짜다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "鹹",
  "example_ko": "국이 좀 짜요.",
  "example_zh": "湯有點鹹。"
 },
 {
  "id": "v_1384",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "배고프다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "肚子餓",
  "example_ko": "배고파요. 밥 먹으러 가요.",
  "example_zh": "我餓了，我們去吃飯吧。"
 },
 {
  "id": "v_1385",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "배부르다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "吃飽、肚子飽",
  "example_ko": "많이 먹어서 배불러요.",
  "example_zh": "吃了很多，好飽。"
 },
 {
  "id": "v_1386",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "많이",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "多、很多地",
  "example_ko": "많이 드세요.",
  "example_zh": "請多吃一點。"
 },
 {
  "id": "v_1387",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "맛없다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "不好吃、難吃",
  "example_ko": "이 국은 맛없어요.",
  "example_zh": "這碗湯不好吃。"
 },
 {
  "id": "v_1388",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "싱겁다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "（味道）淡",
  "example_ko": "국이 좀 싱거워요. 소금 주세요.",
  "example_zh": "湯有點淡，請給我鹽。"
 },
 {
  "id": "v_1389",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "시다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "酸",
  "example_ko": "레몬이 너무 셔요.",
  "example_zh": "檸檬太酸了。"
 },
 {
  "id": "v_1390",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "고소하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "香、香醇（芝麻、堅果類的香味）",
  "example_ko": "참기름 냄새가 고소해요.",
  "example_zh": "香油的味道好香。"
 },
 {
  "id": "v_1391",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "맛보다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "嚐、品嚐",
  "example_ko": "이 김치 좀 맛보세요.",
  "example_zh": "嚐嚐看這個泡菜。"
 },
 {
  "id": "v_1392",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "느끼하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "油膩",
  "example_ko": "피자가 좀 느끼해요.",
  "example_zh": "披薩有點油膩。"
 },
 {
  "id": "v_1393",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "그릇",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "碗、器皿",
  "example_ko": "그릇이 뜨거워요.",
  "example_zh": "碗很燙。"
 },
 {
  "id": "v_1394",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "접시",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "盤子",
  "example_ko": "접시 하나 더 주세요.",
  "example_zh": "請再給我一個盤子。"
 },
 {
  "id": "v_1395",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "수저",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "餐具（湯匙和筷子）",
  "example_ko": "수저는 테이블 서랍에 있어요.",
  "example_zh": "餐具在桌子的抽屜裡。"
 },
 {
  "id": "v_1396",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "계산서",
  "pos": "名詞",
  "hanja": "計算書",
  "meaning_zh": "帳單",
  "example_ko": "계산서 주세요.",
  "example_zh": "請給我帳單。"
 },
 {
  "id": "v_1397",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "음료수",
  "pos": "名詞",
  "hanja": "飲料水",
  "meaning_zh": "飲料",
  "example_ko": "음료수는 뭐 드릴까요?",
  "example_zh": "飲料要喝什麼呢？"
 },
 {
  "id": "v_1398",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "맥주",
  "pos": "名詞",
  "hanja": "麥酒",
  "meaning_zh": "啤酒",
  "example_ko": "치킨에는 맥주가 잘 어울려요.",
  "example_zh": "炸雞配啤酒很搭。"
 },
 {
  "id": "v_1399",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "소주",
  "pos": "名詞",
  "hanja": "燒酒",
  "meaning_zh": "燒酒",
  "example_ko": "한국 사람들은 소주를 자주 마셔요.",
  "example_zh": "韓國人常喝燒酒。"
 },
 {
  "id": "v_1400",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "술",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "酒",
  "example_ko": "저는 술을 못 마셔요.",
  "example_zh": "我不能喝酒。"
 },
 {
  "id": "v_1401",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "인분",
  "pos": "名詞（量詞）",
  "hanja": "人分",
  "meaning_zh": "人份",
  "example_ko": "삼겹살 이 인분 주세요.",
  "example_zh": "請給我兩人份五花肉。"
 },
 {
  "id": "v_1402",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "더",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "再、更",
  "example_ko": "밥 좀 더 주세요.",
  "example_zh": "請再給我一點飯。"
 },
 {
  "id": "v_1403",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "너무",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "太、非常",
  "example_ko": "너무 맛있어요!",
  "example_zh": "太好吃了！"
 },
 {
  "id": "v_1404",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "조금",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "一點、稍微",
  "example_ko": "조금만 맵게 해 주세요.",
  "example_zh": "請做得稍微辣一點就好。"
 },
 {
  "id": "v_1405",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "저기요",
  "pos": "感嘆詞",
  "hanja": null,
  "meaning_zh": "不好意思（叫人、引起注意）",
  "example_ko": "저기요, 물 좀 주세요.",
  "example_zh": "不好意思，請給我水。"
 },
 {
  "id": "v_1406",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "여기요",
  "pos": "感嘆詞",
  "hanja": null,
  "meaning_zh": "這邊（叫服務生）",
  "example_ko": "여기요! 주문할게요.",
  "example_zh": "這邊！我要點餐。"
 },
 {
  "id": "v_1407",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "식사",
  "pos": "名詞",
  "hanja": "食事",
  "meaning_zh": "用餐、飯",
  "example_ko": "식사하셨어요?",
  "example_zh": "您吃飯了嗎？"
 },
 {
  "id": "v_1408",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "word": "냄새",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "氣味、味道（聞到的）",
  "example_ko": "음식 냄새가 좋아요.",
  "example_zh": "食物的味道很香。"
 },
 {
  "id": "v_1409",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "고기",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "肉",
  "example_ko": "주말에 친구하고 고기를 먹었어요.",
  "example_zh": "週末和朋友去吃了肉。"
 },
 {
  "id": "v_1410",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "생선",
  "pos": "名詞",
  "hanja": "生鮮",
  "meaning_zh": "魚（食用的魚）",
  "example_ko": "어머니는 생선을 좋아하세요.",
  "example_zh": "媽媽喜歡吃魚。"
 },
 {
  "id": "v_1411",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "과일",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "水果",
  "example_ko": "시장에서 과일을 샀어요.",
  "example_zh": "我在市場買了水果。"
 },
 {
  "id": "v_1412",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "야채",
  "pos": "名詞",
  "hanja": "野菜",
  "meaning_zh": "蔬菜",
  "example_ko": "저는 야채를 좋아해요.",
  "example_zh": "我喜歡吃蔬菜。"
 },
 {
  "id": "v_1413",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "빵",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "麵包",
  "example_ko": "아침에 빵을 먹었어요.",
  "example_zh": "我早上吃了麵包。"
 },
 {
  "id": "v_1414",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "우유",
  "pos": "名詞",
  "hanja": "牛乳",
  "meaning_zh": "牛奶",
  "example_ko": "저는 매일 우유를 마셔요.",
  "example_zh": "我每天都喝牛奶。"
 },
 {
  "id": "v_1415",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "사과",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "蘋果",
  "example_ko": "사과 하나에 천 원이에요.",
  "example_zh": "蘋果一顆一千韓元。"
 },
 {
  "id": "v_1416",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "배",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "梨子",
  "example_ko": "한국 배는 크고 달아요.",
  "example_zh": "韓國的梨子又大又甜。"
 },
 {
  "id": "v_1417",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "바나나",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "香蕉",
  "example_ko": "아침에 바나나를 먹어요.",
  "example_zh": "早上吃香蕉。"
 },
 {
  "id": "v_1418",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "포도",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "葡萄",
  "example_ko": "포도 주스를 좋아해요.",
  "example_zh": "我喜歡葡萄汁。"
 },
 {
  "id": "v_1419",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "딸기",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "草莓",
  "example_ko": "겨울에 딸기가 맛있어요.",
  "example_zh": "冬天的草莓很好吃。"
 },
 {
  "id": "v_1420",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "수박",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "西瓜",
  "example_ko": "여름에는 수박을 많이 먹어요.",
  "example_zh": "夏天常吃西瓜。"
 },
 {
  "id": "v_1421",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "귤",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "橘子",
  "example_ko": "제주도 귤이 유명해요.",
  "example_zh": "濟州島的橘子很有名。"
 },
 {
  "id": "v_1422",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "복숭아",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "桃子",
  "example_ko": "복숭아가 아주 부드러워요.",
  "example_zh": "桃子很軟嫩。"
 },
 {
  "id": "v_1423",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "레몬",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "檸檬",
  "example_ko": "레몬차를 마셨어요.",
  "example_zh": "喝了檸檬茶。"
 },
 {
  "id": "v_1424",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "돼지고기",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "豬肉",
  "example_ko": "저는 돼지고기를 안 먹어요.",
  "example_zh": "我不吃豬肉。"
 },
 {
  "id": "v_1425",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "소고기",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "牛肉",
  "example_ko": "소고기는 비싸요.",
  "example_zh": "牛肉很貴。"
 },
 {
  "id": "v_1426",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "닭고기",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "雞肉",
  "example_ko": "닭고기로 삼계탕을 만들어요.",
  "example_zh": "用雞肉做人蔘雞湯。"
 },
 {
  "id": "v_1427",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "계란",
  "pos": "名詞",
  "hanja": "雞卵",
  "meaning_zh": "雞蛋",
  "example_ko": "아침에 계란 두 개를 먹었어요.",
  "example_zh": "早上吃了兩顆雞蛋。"
 },
 {
  "id": "v_1428",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "두부",
  "pos": "名詞",
  "hanja": "豆腐",
  "meaning_zh": "豆腐",
  "example_ko": "두부는 건강에 좋아요.",
  "example_zh": "豆腐對健康很好。"
 },
 {
  "id": "v_1429",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "쌀",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "米",
  "example_ko": "쌀로 밥을 지어요.",
  "example_zh": "用米煮飯。"
 },
 {
  "id": "v_1430",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "양파",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "洋蔥",
  "example_ko": "양파를 썰면 눈물이 나요.",
  "example_zh": "切洋蔥會流眼淚。"
 },
 {
  "id": "v_1431",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "마늘",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "大蒜",
  "example_ko": "한국 요리에는 마늘을 많이 넣어요.",
  "example_zh": "韓國料理會放很多大蒜。"
 },
 {
  "id": "v_1432",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "감자",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "馬鈴薯",
  "example_ko": "감자를 삶아서 먹어요.",
  "example_zh": "把馬鈴薯煮來吃。"
 },
 {
  "id": "v_1433",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "고구마",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "地瓜",
  "example_ko": "겨울에는 군고구마가 맛있어요.",
  "example_zh": "冬天的烤地瓜很好吃。"
 },
 {
  "id": "v_1434",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "당근",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "紅蘿蔔",
  "example_ko": "당근은 눈에 좋아요.",
  "example_zh": "紅蘿蔔對眼睛很好。"
 },
 {
  "id": "v_1435",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "배추",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "大白菜",
  "example_ko": "배추로 김치를 만들어요.",
  "example_zh": "用大白菜做泡菜。"
 },
 {
  "id": "v_1436",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "오이",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "小黃瓜",
  "example_ko": "오이는 시원하고 맛있어요.",
  "example_zh": "小黃瓜清脆爽口。"
 },
 {
  "id": "v_1437",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "토마토",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "番茄",
  "example_ko": "토마토는 과일이에요? 야채예요?",
  "example_zh": "番茄是水果還是蔬菜？"
 },
 {
  "id": "v_1438",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "버섯",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "菇、香菇",
  "example_ko": "찌개에 버섯을 넣었어요.",
  "example_zh": "在鍋裡加了菇。"
 },
 {
  "id": "v_1439",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "새우",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "蝦子",
  "example_ko": "새우 튀김이 맛있어요.",
  "example_zh": "炸蝦很好吃。"
 },
 {
  "id": "v_1440",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "해산물",
  "pos": "名詞",
  "hanja": "海產物",
  "meaning_zh": "海鮮",
  "example_ko": "부산은 해산물이 유명해요.",
  "example_zh": "釜山的海鮮很有名。"
 },
 {
  "id": "v_1441",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "치즈",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "起司",
  "example_ko": "치즈 떡볶이를 먹어 봤어요?",
  "example_zh": "你吃過起司辣炒年糕嗎？"
 },
 {
  "id": "v_1442",
  "level": 1,
  "topic": "水果與生鮮食材",
  "word": "소금",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "鹽",
  "example_ko": "소금을 조금 넣으세요.",
  "example_zh": "請加一點鹽。"
 },
 {
  "id": "v_1443",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "마트",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "超市、大賣場",
  "example_ko": "마트에서 우유를 샀어요.",
  "example_zh": "在超市買了牛奶。"
 },
 {
  "id": "v_1444",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "물건",
  "pos": "名詞",
  "hanja": "物件",
  "meaning_zh": "東西、物品",
  "example_ko": "이 가게는 물건이 많아요.",
  "example_zh": "這家店東西很多。"
 },
 {
  "id": "v_1445",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "사다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "買",
  "example_ko": "시장에서 사과를 사요.",
  "example_zh": "在市場買蘋果。"
 },
 {
  "id": "v_1446",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "팔다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "賣",
  "example_ko": "이 가게에서 과일을 팔아요.",
  "example_zh": "這家店有賣水果。"
 },
 {
  "id": "v_1447",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "주다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "給",
  "example_ko": "사과 세 개 주세요.",
  "example_zh": "請給我三顆蘋果。"
 },
 {
  "id": "v_1448",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "얼마",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "多少（錢）",
  "example_ko": "이거 얼마예요?",
  "example_zh": "這個多少錢？"
 },
 {
  "id": "v_1449",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "원",
  "pos": "名詞（量詞）",
  "hanja": null,
  "meaning_zh": "韓元（韓國貨幣單位）",
  "example_ko": "이 볼펜은 천 원이에요.",
  "example_zh": "這支原子筆一千韓元。"
 },
 {
  "id": "v_1450",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "돈",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "錢",
  "example_ko": "돈이 없어요.",
  "example_zh": "我沒有錢。"
 },
 {
  "id": "v_1451",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "가격",
  "pos": "名詞",
  "hanja": "價格",
  "meaning_zh": "價格",
  "example_ko": "가격이 좀 비싸요.",
  "example_zh": "價格有點貴。"
 },
 {
  "id": "v_1452",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "값",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "價錢、價格",
  "example_ko": "과일 값이 올랐어요.",
  "example_zh": "水果的價錢漲了。"
 },
 {
  "id": "v_1453",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "싸다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "便宜",
  "example_ko": "시장은 마트보다 싸요.",
  "example_zh": "市場比超市便宜。"
 },
 {
  "id": "v_1454",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "비싸다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "貴",
  "example_ko": "이 가방은 너무 비싸요.",
  "example_zh": "這個包包太貴了。"
 },
 {
  "id": "v_1455",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "개",
  "pos": "名詞（量詞）",
  "hanja": "個",
  "meaning_zh": "個（算東西）",
  "example_ko": "계란 열 개 주세요.",
  "example_zh": "請給我十顆雞蛋。"
 },
 {
  "id": "v_1456",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "병",
  "pos": "名詞（量詞）",
  "hanja": "瓶",
  "meaning_zh": "瓶",
  "example_ko": "물 두 병 샀어요.",
  "example_zh": "買了兩瓶水。"
 },
 {
  "id": "v_1457",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "봉지",
  "pos": "名詞（量詞）",
  "hanja": "封紙",
  "meaning_zh": "包、袋",
  "example_ko": "과자 한 봉지에 이천 원이에요.",
  "example_zh": "餅乾一包兩千韓元。"
 },
 {
  "id": "v_1458",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "상자",
  "pos": "名詞",
  "hanja": "箱子",
  "meaning_zh": "箱子、盒子",
  "example_ko": "귤 한 상자를 샀어요.",
  "example_zh": "買了一箱橘子。"
 },
 {
  "id": "v_1459",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "장바구니",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "購物籃、購物袋",
  "example_ko": "장바구니를 가지고 가요.",
  "example_zh": "帶著購物袋去。"
 },
 {
  "id": "v_1460",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "계산대",
  "pos": "名詞",
  "hanja": "計算臺",
  "meaning_zh": "收銀台",
  "example_ko": "계산대는 저쪽에 있어요.",
  "example_zh": "收銀台在那邊。"
 },
 {
  "id": "v_1461",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "카드",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "信用卡、卡片",
  "example_ko": "카드로 계산할게요.",
  "example_zh": "我用卡結帳。"
 },
 {
  "id": "v_1462",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "현금",
  "pos": "名詞",
  "hanja": "現金",
  "meaning_zh": "現金",
  "example_ko": "현금으로 내도 돼요?",
  "example_zh": "可以付現金嗎？"
 },
 {
  "id": "v_1463",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "거스름돈",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "找零、找的錢",
  "example_ko": "여기 거스름돈이요.",
  "example_zh": "這是找您的錢。"
 },
 {
  "id": "v_1464",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "동전",
  "pos": "名詞",
  "hanja": "銅錢",
  "meaning_zh": "硬幣、零錢",
  "example_ko": "동전이 많아서 지갑이 무거워요.",
  "example_zh": "零錢太多，錢包好重。"
 },
 {
  "id": "v_1465",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "지폐",
  "pos": "名詞",
  "hanja": "紙幣",
  "meaning_zh": "紙鈔",
  "example_ko": "만 원짜리 지폐가 있어요.",
  "example_zh": "我有一萬元的紙鈔。"
 },
 {
  "id": "v_1466",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "할인",
  "pos": "名詞",
  "hanja": "割引",
  "meaning_zh": "折扣",
  "example_ko": "오늘은 이십 퍼센트 할인해요.",
  "example_zh": "今天打八折。"
 },
 {
  "id": "v_1467",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "세일",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "特價、拍賣",
  "example_ko": "백화점이 세일 중이에요.",
  "example_zh": "百貨公司正在特價。"
 },
 {
  "id": "v_1468",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "봉투",
  "pos": "名詞",
  "hanja": "封套",
  "meaning_zh": "袋子、信封",
  "example_ko": "봉투 필요하세요?",
  "example_zh": "需要袋子嗎？"
 },
 {
  "id": "v_1469",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "고르다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "挑選、選",
  "example_ko": "마음에 드는 걸로 고르세요.",
  "example_zh": "請挑你喜歡的。"
 },
 {
  "id": "v_1470",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "필요하다",
  "pos": "形容詞",
  "hanja": "必要",
  "meaning_zh": "需要",
  "example_ko": "우유가 필요해요.",
  "example_zh": "我需要牛奶。"
 },
 {
  "id": "v_1471",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "전부",
  "pos": "名詞",
  "hanja": "全部",
  "meaning_zh": "全部、總共",
  "example_ko": "전부 얼마예요?",
  "example_zh": "全部多少錢？"
 },
 {
  "id": "v_1472",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "다",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "都、全部",
  "example_ko": "우유가 다 팔렸어요.",
  "example_zh": "牛奶全賣完了。"
 },
 {
  "id": "v_1473",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "쇼핑하다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "購物、逛街",
  "example_ko": "주말에 백화점에서 쇼핑해요.",
  "example_zh": "週末在百貨公司購物。"
 },
 {
  "id": "v_1474",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "무겁다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "重",
  "example_ko": "장바구니가 무거워요.",
  "example_zh": "購物籃好重。"
 },
 {
  "id": "v_1475",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "가볍다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "輕",
  "example_ko": "이 가방은 가벼워요.",
  "example_zh": "這個包包很輕。"
 },
 {
  "id": "v_1476",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "word": "달러",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "美元",
  "example_ko": "달러를 원으로 바꿨어요.",
  "example_zh": "把美元換成了韓元。"
 },
 {
  "id": "v_1477",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "옷",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "衣服",
  "example_ko": "새 옷을 샀어요.",
  "example_zh": "我買了新衣服。"
 },
 {
  "id": "v_1478",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "바지",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "褲子",
  "example_ko": "이 바지는 좀 길어요.",
  "example_zh": "這條褲子有點長。"
 },
 {
  "id": "v_1479",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "치마",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "裙子",
  "example_ko": "언니는 치마를 자주 입어요.",
  "example_zh": "姊姊常穿裙子。"
 },
 {
  "id": "v_1480",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "셔츠",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "襯衫",
  "example_ko": "아버지는 흰 셔츠를 입으세요.",
  "example_zh": "爸爸穿白襯衫。"
 },
 {
  "id": "v_1481",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "티셔츠",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "T 恤",
  "example_ko": "여름에는 티셔츠를 입어요.",
  "example_zh": "夏天穿 T 恤。"
 },
 {
  "id": "v_1482",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "원피스",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "連身裙",
  "example_ko": "파티에 원피스를 입고 갔어요.",
  "example_zh": "穿連身裙去了派對。"
 },
 {
  "id": "v_1483",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "코트",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "大衣",
  "example_ko": "겨울에는 코트가 필요해요.",
  "example_zh": "冬天需要大衣。"
 },
 {
  "id": "v_1484",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "재킷",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "夾克、外套",
  "example_ko": "날씨가 쌀쌀해서 재킷을 입었어요.",
  "example_zh": "天氣涼涼的，所以穿了夾克。"
 },
 {
  "id": "v_1485",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "스웨터",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "毛衣",
  "example_ko": "할머니가 스웨터를 만들어 주셨어요.",
  "example_zh": "奶奶幫我織了毛衣。"
 },
 {
  "id": "v_1486",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "청바지",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "牛仔褲",
  "example_ko": "저는 청바지를 좋아해요.",
  "example_zh": "我喜歡牛仔褲。"
 },
 {
  "id": "v_1487",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "양복",
  "pos": "名詞",
  "hanja": "洋服",
  "meaning_zh": "西裝",
  "example_ko": "회사에 양복을 입고 가요.",
  "example_zh": "穿西裝去公司。"
 },
 {
  "id": "v_1488",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "속옷",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "內衣",
  "example_ko": "속옷은 서랍에 있어요.",
  "example_zh": "內衣在抽屜裡。"
 },
 {
  "id": "v_1489",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "양말",
  "pos": "名詞",
  "hanja": "洋襪",
  "meaning_zh": "襪子",
  "example_ko": "양말을 신으세요.",
  "example_zh": "請穿上襪子。"
 },
 {
  "id": "v_1490",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "신발",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "鞋子",
  "example_ko": "신발을 벗고 들어오세요.",
  "example_zh": "請脫鞋進來。"
 },
 {
  "id": "v_1491",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "운동화",
  "pos": "名詞",
  "hanja": "運動靴",
  "meaning_zh": "運動鞋",
  "example_ko": "운동화를 신고 산에 가요.",
  "example_zh": "穿運動鞋去爬山。"
 },
 {
  "id": "v_1492",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "구두",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "皮鞋",
  "example_ko": "새 구두가 좀 불편해요.",
  "example_zh": "新皮鞋有點不舒服。"
 },
 {
  "id": "v_1493",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "모자",
  "pos": "名詞",
  "hanja": "帽子",
  "meaning_zh": "帽子",
  "example_ko": "햇빛이 강해서 모자를 썼어요.",
  "example_zh": "陽光很強，所以戴了帽子。"
 },
 {
  "id": "v_1494",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "안경",
  "pos": "名詞",
  "hanja": "眼鏡",
  "meaning_zh": "眼鏡",
  "example_ko": "저는 안경을 써요.",
  "example_zh": "我戴眼鏡。"
 },
 {
  "id": "v_1495",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "선글라스",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "太陽眼鏡",
  "example_ko": "바다에 갈 때 선글라스를 써요.",
  "example_zh": "去海邊時戴太陽眼鏡。"
 },
 {
  "id": "v_1496",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "목도리",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "圍巾",
  "example_ko": "목도리를 하면 따뜻해요.",
  "example_zh": "圍上圍巾很暖和。"
 },
 {
  "id": "v_1497",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "장갑",
  "pos": "名詞",
  "hanja": "掌匣",
  "meaning_zh": "手套",
  "example_ko": "추워서 장갑을 꼈어요.",
  "example_zh": "好冷，所以戴了手套。"
 },
 {
  "id": "v_1498",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "지갑",
  "pos": "名詞",
  "hanja": "紙匣",
  "meaning_zh": "錢包、皮夾",
  "example_ko": "지갑을 잃어버렸어요.",
  "example_zh": "我把錢包弄丟了。"
 },
 {
  "id": "v_1499",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "반지",
  "pos": "名詞",
  "hanja": "半指",
  "meaning_zh": "戒指",
  "example_ko": "결혼 반지가 예뻐요.",
  "example_zh": "結婚戒指很漂亮。"
 },
 {
  "id": "v_1500",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "목걸이",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "項鍊",
  "example_ko": "엄마 생일에 목걸이를 선물했어요.",
  "example_zh": "媽媽生日時送了項鍊。"
 },
 {
  "id": "v_1501",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "귀걸이",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "耳環",
  "example_ko": "귀걸이가 잘 어울려요.",
  "example_zh": "耳環很適合你。"
 },
 {
  "id": "v_1502",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "넥타이",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "領帶",
  "example_ko": "넥타이를 매고 회사에 가요.",
  "example_zh": "打領帶去公司。"
 },
 {
  "id": "v_1503",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "블라우스",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "女用襯衫",
  "example_ko": "흰 블라우스에 검은 치마를 입었어요.",
  "example_zh": "穿了白色女襯衫配黑裙子。"
 },
 {
  "id": "v_1504",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "패딩",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "羽絨外套",
  "example_ko": "패딩이 정말 따뜻해요.",
  "example_zh": "羽絨外套真的很暖。"
 },
 {
  "id": "v_1505",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "입다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "穿（衣服、褲子）",
  "example_ko": "오늘 무슨 옷을 입어요?",
  "example_zh": "今天要穿什麼衣服？"
 },
 {
  "id": "v_1506",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "신다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "穿（鞋子、襪子）",
  "example_ko": "구두를 신어요.",
  "example_zh": "穿皮鞋。"
 },
 {
  "id": "v_1507",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "쓰다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "戴（帽子、眼鏡）",
  "example_ko": "모자를 쓰세요.",
  "example_zh": "請戴帽子。"
 },
 {
  "id": "v_1508",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "끼다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "戴（戒指、手套）",
  "example_ko": "반지를 꼈어요.",
  "example_zh": "戴上了戒指。"
 },
 {
  "id": "v_1509",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "벗다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "脫（衣服、鞋子）",
  "example_ko": "코트를 벗으세요.",
  "example_zh": "請脫下大衣。"
 },
 {
  "id": "v_1510",
  "level": 1,
  "topic": "基礎服飾與配件",
  "word": "차다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "戴（手錶）、佩戴",
  "example_ko": "시계를 차고 있어요.",
  "example_zh": "我戴著手錶。"
 },
 {
  "id": "v_1511",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "색깔",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "顏色",
  "example_ko": "무슨 색깔을 좋아해요?",
  "example_zh": "你喜歡什麼顏色？"
 },
 {
  "id": "v_1512",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "빨간색",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "紅色",
  "example_ko": "빨간색 가방을 샀어요.",
  "example_zh": "我買了紅色的包包。"
 },
 {
  "id": "v_1513",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "노란색",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "黃色",
  "example_ko": "노란색은 밝은 색이에요.",
  "example_zh": "黃色是明亮的顏色。"
 },
 {
  "id": "v_1514",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "파란색",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "藍色",
  "example_ko": "하늘이 파란색이에요.",
  "example_zh": "天空是藍色的。"
 },
 {
  "id": "v_1515",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "초록색",
  "pos": "名詞",
  "hanja": "草綠色",
  "meaning_zh": "綠色",
  "example_ko": "봄에는 나무가 초록색이에요.",
  "example_zh": "春天的樹是綠色的。"
 },
 {
  "id": "v_1516",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "검은색",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "黑色",
  "example_ko": "검은색 구두를 신었어요.",
  "example_zh": "穿了黑色皮鞋。"
 },
 {
  "id": "v_1517",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "흰색",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "白色",
  "example_ko": "흰색 셔츠가 깨끗해요.",
  "example_zh": "白襯衫很乾淨。"
 },
 {
  "id": "v_1518",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "회색",
  "pos": "名詞",
  "hanja": "灰色",
  "meaning_zh": "灰色",
  "example_ko": "회색 코트를 입었어요.",
  "example_zh": "穿了灰色大衣。"
 },
 {
  "id": "v_1519",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "분홍색",
  "pos": "名詞",
  "hanja": "粉紅色",
  "meaning_zh": "粉紅色",
  "example_ko": "동생은 분홍색을 좋아해요.",
  "example_zh": "妹妹喜歡粉紅色。"
 },
 {
  "id": "v_1520",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "보라색",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "紫色",
  "example_ko": "보라색 꽃이 예뻐요.",
  "example_zh": "紫色的花很漂亮。"
 },
 {
  "id": "v_1521",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "갈색",
  "pos": "名詞",
  "hanja": "褐色",
  "meaning_zh": "咖啡色、棕色",
  "example_ko": "갈색 머리가 잘 어울려요.",
  "example_zh": "咖啡色頭髮很適合你。"
 },
 {
  "id": "v_1522",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "주황색",
  "pos": "名詞",
  "hanja": "朱黃色",
  "meaning_zh": "橘色",
  "example_ko": "귤은 주황색이에요.",
  "example_zh": "橘子是橘色的。"
 },
 {
  "id": "v_1523",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "하늘색",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "天藍色",
  "example_ko": "하늘색 원피스를 입었어요.",
  "example_zh": "穿了天藍色連身裙。"
 },
 {
  "id": "v_1524",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "빨갛다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "紅、紅紅的",
  "example_ko": "사과가 빨개요.",
  "example_zh": "蘋果紅紅的。"
 },
 {
  "id": "v_1525",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "노랗다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "黃、黃黃的",
  "example_ko": "바나나가 노래요.",
  "example_zh": "香蕉黃黃的。"
 },
 {
  "id": "v_1526",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "파랗다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "藍、藍藍的",
  "example_ko": "바다가 파래요.",
  "example_zh": "大海藍藍的。"
 },
 {
  "id": "v_1527",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "까맣다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "黑、黑黑的",
  "example_ko": "고양이가 까매요.",
  "example_zh": "貓咪黑黑的。"
 },
 {
  "id": "v_1528",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "하얗다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "白、白白的",
  "example_ko": "눈이 하얘요.",
  "example_zh": "雪白白的。"
 },
 {
  "id": "v_1529",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "크다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "大；（個子）高",
  "example_ko": "이 신발은 저한테 커요.",
  "example_zh": "這雙鞋我穿太大。"
 },
 {
  "id": "v_1530",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "작다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "小；（個子）矮",
  "example_ko": "제 방은 작지만 깨끗해요.",
  "example_zh": "我的房間雖然小但很乾淨。"
 },
 {
  "id": "v_1531",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "길다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "長",
  "example_ko": "이 바지는 너무 길어요.",
  "example_zh": "這條褲子太長了。"
 },
 {
  "id": "v_1532",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "짧다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "短",
  "example_ko": "머리가 짧아요.",
  "example_zh": "頭髮很短。"
 },
 {
  "id": "v_1533",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "예쁘다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "漂亮、好看",
  "example_ko": "꽃이 정말 예뻐요.",
  "example_zh": "花真漂亮。"
 },
 {
  "id": "v_1534",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "귀엽다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "可愛",
  "example_ko": "강아지가 너무 귀여워요.",
  "example_zh": "小狗好可愛。"
 },
 {
  "id": "v_1535",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "높다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "高",
  "example_ko": "저 산은 아주 높아요.",
  "example_zh": "那座山很高。"
 },
 {
  "id": "v_1536",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "낮다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "低",
  "example_ko": "이 의자는 너무 낮아요.",
  "example_zh": "這張椅子太低了。"
 },
 {
  "id": "v_1537",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "두껍다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "厚",
  "example_ko": "이 책은 두꺼워요.",
  "example_zh": "這本書很厚。"
 },
 {
  "id": "v_1538",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "얇다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "薄",
  "example_ko": "얇은 옷을 입었어요.",
  "example_zh": "穿了薄衣服。"
 },
 {
  "id": "v_1539",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "밝다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "亮、明亮",
  "example_ko": "방이 밝고 따뜻해요.",
  "example_zh": "房間又亮又溫暖。"
 },
 {
  "id": "v_1540",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "어둡다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "暗、黑暗",
  "example_ko": "밖이 어두워요.",
  "example_zh": "外面很暗。"
 },
 {
  "id": "v_1541",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "새",
  "pos": "冠形詞",
  "hanja": null,
  "meaning_zh": "新的",
  "example_ko": "새 옷을 입었어요.",
  "example_zh": "穿了新衣服。"
 },
 {
  "id": "v_1542",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "모양",
  "pos": "名詞",
  "hanja": "模樣",
  "meaning_zh": "形狀、樣子",
  "example_ko": "이 컵은 모양이 예뻐요.",
  "example_zh": "這個杯子形狀很漂亮。"
 },
 {
  "id": "v_1543",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "둥글다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "圓、圓圓的",
  "example_ko": "달이 둥글어요.",
  "example_zh": "月亮圓圓的。"
 },
 {
  "id": "v_1544",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "word": "오래되다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "舊、老、年代久遠",
  "example_ko": "이 건물은 아주 오래됐어요.",
  "example_zh": "這棟建築很老了。"
 },
 {
  "id": "v_1545",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "계절",
  "pos": "名詞",
  "hanja": "季節",
  "meaning_zh": "季節",
  "example_ko": "어느 계절을 좋아해요?",
  "example_zh": "你喜歡哪個季節？"
 },
 {
  "id": "v_1546",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "봄",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "春天",
  "example_ko": "봄에는 꽃이 많이 피어요.",
  "example_zh": "春天開很多花。"
 },
 {
  "id": "v_1547",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "여름",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "夏天",
  "example_ko": "여름에는 바다에 가요.",
  "example_zh": "夏天去海邊。"
 },
 {
  "id": "v_1548",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "가을",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "秋天",
  "example_ko": "가을에는 하늘이 높아요.",
  "example_zh": "秋天的天空很高。"
 },
 {
  "id": "v_1549",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "겨울",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "冬天",
  "example_ko": "겨울에는 눈이 와요.",
  "example_zh": "冬天會下雪。"
 },
 {
  "id": "v_1550",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "날씨",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "天氣",
  "example_ko": "오늘 날씨가 어때요?",
  "example_zh": "今天天氣怎麼樣？"
 },
 {
  "id": "v_1551",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "비",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "雨",
  "example_ko": "비가 와서 우산을 썼어요.",
  "example_zh": "下雨了，所以撐了傘。"
 },
 {
  "id": "v_1552",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "눈",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "雪",
  "example_ko": "어제 눈이 많이 왔어요.",
  "example_zh": "昨天下了很多雪。"
 },
 {
  "id": "v_1553",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "바람",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "風",
  "example_ko": "바람이 많이 불어요.",
  "example_zh": "風很大。"
 },
 {
  "id": "v_1554",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "구름",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "雲",
  "example_ko": "하늘에 구름이 많아요.",
  "example_zh": "天上雲很多。"
 },
 {
  "id": "v_1555",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "하늘",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "天空",
  "example_ko": "하늘이 맑아요.",
  "example_zh": "天空很晴朗。"
 },
 {
  "id": "v_1556",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "해",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "太陽",
  "example_ko": "해가 떴어요.",
  "example_zh": "太陽出來了。"
 },
 {
  "id": "v_1557",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "별",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "星星",
  "example_ko": "시골에서는 별이 잘 보여요.",
  "example_zh": "在鄉下可以清楚看到星星。"
 },
 {
  "id": "v_1558",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "달",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "月亮",
  "example_ko": "오늘 밤 달이 밝아요.",
  "example_zh": "今晚月亮很亮。"
 },
 {
  "id": "v_1559",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "맑다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "晴朗、清澈",
  "example_ko": "오늘은 날씨가 맑아요.",
  "example_zh": "今天天氣晴朗。"
 },
 {
  "id": "v_1560",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "흐리다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "陰天、不清楚",
  "example_ko": "날씨가 흐려요. 비가 올 것 같아요.",
  "example_zh": "天氣陰陰的，好像要下雨了。"
 },
 {
  "id": "v_1561",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "불다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "（風）吹",
  "example_ko": "바람이 세게 불어요.",
  "example_zh": "風吹得很強。"
 },
 {
  "id": "v_1562",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "춥다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "冷（天氣）",
  "example_ko": "겨울은 너무 추워요.",
  "example_zh": "冬天太冷了。"
 },
 {
  "id": "v_1563",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "덥다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "熱（天氣）",
  "example_ko": "여름은 아주 더워요.",
  "example_zh": "夏天很熱。"
 },
 {
  "id": "v_1564",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "쌀쌀하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "涼颼颼、有點冷",
  "example_ko": "아침저녁으로 쌀쌀해요.",
  "example_zh": "早晚涼颼颼的。"
 },
 {
  "id": "v_1565",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "도",
  "pos": "名詞（量詞）",
  "hanja": "度",
  "meaning_zh": "度（溫度）",
  "example_ko": "오늘 기온은 영하 오 도예요.",
  "example_zh": "今天氣溫零下五度。"
 },
 {
  "id": "v_1566",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "우산",
  "pos": "名詞",
  "hanja": "雨傘",
  "meaning_zh": "雨傘",
  "example_ko": "우산을 가지고 가세요.",
  "example_zh": "請帶傘出門。"
 },
 {
  "id": "v_1567",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "일기예보",
  "pos": "名詞",
  "hanja": "日氣預報",
  "meaning_zh": "天氣預報",
  "example_ko": "일기예보를 봤어요?",
  "example_zh": "你看了天氣預報嗎？"
 },
 {
  "id": "v_1568",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "꽃",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "花",
  "example_ko": "꽃이 예쁘게 피었어요.",
  "example_zh": "花開得很漂亮。"
 },
 {
  "id": "v_1569",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "단풍",
  "pos": "名詞",
  "hanja": "丹楓",
  "meaning_zh": "楓葉、紅葉",
  "example_ko": "가을에는 단풍이 아름다워요.",
  "example_zh": "秋天的楓葉很美。"
 },
 {
  "id": "v_1570",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "눈사람",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "雪人",
  "example_ko": "아이들이 눈사람을 만들어요.",
  "example_zh": "孩子們在堆雪人。"
 },
 {
  "id": "v_1571",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "방학",
  "pos": "名詞",
  "hanja": "放學",
  "meaning_zh": "（學校的）寒暑假",
  "example_ko": "여름 방학에 여행을 가요.",
  "example_zh": "暑假要去旅行。"
 },
 {
  "id": "v_1572",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "무지개",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "彩虹",
  "example_ko": "비가 그치고 무지개가 떴어요.",
  "example_zh": "雨停了，出現了彩虹。"
 },
 {
  "id": "v_1573",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "햇빛",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "陽光",
  "example_ko": "햇빛이 강해요.",
  "example_zh": "陽光很強。"
 },
 {
  "id": "v_1574",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "공기",
  "pos": "名詞",
  "hanja": "空氣",
  "meaning_zh": "空氣",
  "example_ko": "산은 공기가 맑아요.",
  "example_zh": "山上的空氣很清新。"
 },
 {
  "id": "v_1575",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "비옷",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "雨衣",
  "example_ko": "비옷을 입고 학교에 가요.",
  "example_zh": "穿雨衣去上學。"
 },
 {
  "id": "v_1576",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "선풍기",
  "pos": "名詞",
  "hanja": "扇風機",
  "meaning_zh": "電風扇",
  "example_ko": "선풍기를 켜 주세요.",
  "example_zh": "請開電風扇。"
 },
 {
  "id": "v_1577",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "날",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "天、日子；天氣",
  "example_ko": "비가 오는 날에는 집에 있어요.",
  "example_zh": "下雨天我待在家。"
 },
 {
  "id": "v_1578",
  "level": 1,
  "topic": "四季與基礎天氣",
  "word": "낮",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "白天",
  "example_ko": "낮에는 덥고 밤에는 추워요.",
  "example_zh": "白天熱，晚上冷。"
 },
 {
  "id": "v_1579",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "취미",
  "pos": "名詞",
  "hanja": "趣味",
  "meaning_zh": "興趣、嗜好",
  "example_ko": "취미가 뭐예요?",
  "example_zh": "你的興趣是什麼？"
 },
 {
  "id": "v_1580",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "영화",
  "pos": "名詞",
  "hanja": "映畫",
  "meaning_zh": "電影",
  "example_ko": "주말에 영화를 봤어요.",
  "example_zh": "週末看了電影。"
 },
 {
  "id": "v_1581",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "음악",
  "pos": "名詞",
  "hanja": "音樂",
  "meaning_zh": "音樂",
  "example_ko": "저는 음악을 자주 들어요.",
  "example_zh": "我常聽音樂。"
 },
 {
  "id": "v_1582",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "노래",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "歌、歌曲",
  "example_ko": "이 노래를 알아요?",
  "example_zh": "你知道這首歌嗎？"
 },
 {
  "id": "v_1583",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "부르다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "唱（歌）；叫、喊",
  "example_ko": "노래를 불러 주세요.",
  "example_zh": "請唱首歌。"
 },
 {
  "id": "v_1584",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "노래방",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "KTV、練歌房",
  "example_ko": "친구들하고 노래방에 갔어요.",
  "example_zh": "和朋友們去了 KTV。"
 },
 {
  "id": "v_1585",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "춤",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "舞、舞蹈",
  "example_ko": "춤을 잘 춰요?",
  "example_zh": "你很會跳舞嗎？"
 },
 {
  "id": "v_1586",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "추다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "跳（舞）",
  "example_ko": "같이 춤을 춰요.",
  "example_zh": "一起跳舞吧。"
 },
 {
  "id": "v_1587",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "그림",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "畫、圖畫",
  "example_ko": "벽에 그림이 있어요.",
  "example_zh": "牆上有一幅畫。"
 },
 {
  "id": "v_1588",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "그리다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "畫",
  "example_ko": "공원에서 그림을 그려요.",
  "example_zh": "在公園畫畫。"
 },
 {
  "id": "v_1589",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "게임",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "遊戲、電玩",
  "example_ko": "동생은 게임을 좋아해요.",
  "example_zh": "弟弟喜歡玩遊戲。"
 },
 {
  "id": "v_1590",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "카메라",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "相機",
  "example_ko": "새 카메라를 샀어요.",
  "example_zh": "買了新相機。"
 },
 {
  "id": "v_1591",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "찍다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "拍（照）",
  "example_ko": "여기에서 사진을 찍어요.",
  "example_zh": "在這裡拍照。"
 },
 {
  "id": "v_1592",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "여행",
  "pos": "名詞",
  "hanja": "旅行",
  "meaning_zh": "旅行、旅遊",
  "example_ko": "방학에 제주도로 여행을 가요.",
  "example_zh": "放假要去濟州島旅行。"
 },
 {
  "id": "v_1593",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "독서",
  "pos": "名詞",
  "hanja": "讀書",
  "meaning_zh": "閱讀、讀書",
  "example_ko": "제 취미는 독서예요.",
  "example_zh": "我的興趣是閱讀。"
 },
 {
  "id": "v_1594",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "드라마",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "連續劇",
  "example_ko": "한국 드라마를 보면서 한국어를 배워요.",
  "example_zh": "邊看韓劇邊學韓文。"
 },
 {
  "id": "v_1595",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "만화",
  "pos": "名詞",
  "hanja": "漫畫",
  "meaning_zh": "漫畫、卡通",
  "example_ko": "만화책이 재미있어요.",
  "example_zh": "漫畫書很有趣。"
 },
 {
  "id": "v_1596",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "잡지",
  "pos": "名詞",
  "hanja": "雜誌",
  "meaning_zh": "雜誌",
  "example_ko": "카페에서 잡지를 읽어요.",
  "example_zh": "在咖啡廳看雜誌。"
 },
 {
  "id": "v_1597",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "낚시",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "釣魚",
  "example_ko": "아버지는 낚시를 좋아하세요.",
  "example_zh": "爸爸喜歡釣魚。"
 },
 {
  "id": "v_1598",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "캠핑",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "露營",
  "example_ko": "주말에 가족하고 캠핑을 갔어요.",
  "example_zh": "週末和家人去露營了。"
 },
 {
  "id": "v_1599",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "드라이브",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "開車兜風",
  "example_ko": "바닷가로 드라이브를 가요.",
  "example_zh": "開車去海邊兜風。"
 },
 {
  "id": "v_1600",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "재미있다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "有趣、好玩",
  "example_ko": "이 영화는 정말 재미있어요.",
  "example_zh": "這部電影真的很有趣。"
 },
 {
  "id": "v_1601",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "재미없다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "無聊、不好玩",
  "example_ko": "그 드라마는 재미없어요.",
  "example_zh": "那部連續劇很無聊。"
 },
 {
  "id": "v_1602",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "좋아하다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "喜歡",
  "example_ko": "저는 운동을 좋아해요.",
  "example_zh": "我喜歡運動。"
 },
 {
  "id": "v_1603",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "싫어하다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "討厭、不喜歡",
  "example_ko": "저는 벌레를 싫어해요.",
  "example_zh": "我討厭蟲子。"
 },
 {
  "id": "v_1604",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "놀다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "玩、遊玩",
  "example_ko": "주말에 친구하고 놀았어요.",
  "example_zh": "週末和朋友一起玩了。"
 },
 {
  "id": "v_1605",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "휴일",
  "pos": "名詞",
  "hanja": "休日",
  "meaning_zh": "假日、休假日",
  "example_ko": "휴일에는 늦게까지 자요.",
  "example_zh": "假日會睡到很晚。"
 },
 {
  "id": "v_1606",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "평일",
  "pos": "名詞",
  "hanja": "平日",
  "meaning_zh": "平日、平常日",
  "example_ko": "평일에는 바빠요.",
  "example_zh": "平日很忙。"
 },
 {
  "id": "v_1607",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "낮잠",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "午覺、午睡",
  "example_ko": "점심을 먹고 낮잠을 잤어요.",
  "example_zh": "吃完午餐睡了午覺。"
 },
 {
  "id": "v_1608",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "혼자",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "獨自、一個人",
  "example_ko": "혼자 영화를 봤어요.",
  "example_zh": "一個人看了電影。"
 },
 {
  "id": "v_1609",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "함께",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "一起、一同",
  "example_ko": "가족하고 함께 여행해요.",
  "example_zh": "和家人一起旅行。"
 },
 {
  "id": "v_1610",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "가끔",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "偶爾、有時候",
  "example_ko": "가끔 노래방에 가요.",
  "example_zh": "偶爾去 KTV。"
 },
 {
  "id": "v_1611",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "자주",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "常常、經常",
  "example_ko": "저는 자주 산책해요.",
  "example_zh": "我常常散步。"
 },
 {
  "id": "v_1612",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "word": "유명하다",
  "pos": "形容詞",
  "hanja": "有名",
  "meaning_zh": "有名、出名",
  "example_ko": "이 식당은 아주 유명해요.",
  "example_zh": "這家餐廳很有名。"
 },
 {
  "id": "v_1613",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "운동",
  "pos": "名詞",
  "hanja": "運動",
  "meaning_zh": "運動",
  "example_ko": "운동은 건강에 좋아요.",
  "example_zh": "運動對健康很好。"
 },
 {
  "id": "v_1614",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "운동하다",
  "pos": "動詞",
  "hanja": "運動",
  "meaning_zh": "運動、做運動",
  "example_ko": "저는 아침마다 운동해요.",
  "example_zh": "我每天早上運動。"
 },
 {
  "id": "v_1615",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "축구",
  "pos": "名詞",
  "hanja": "蹴球",
  "meaning_zh": "足球",
  "example_ko": "남동생은 축구를 좋아해요.",
  "example_zh": "弟弟喜歡足球。"
 },
 {
  "id": "v_1616",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "야구",
  "pos": "名詞",
  "hanja": "野球",
  "meaning_zh": "棒球",
  "example_ko": "야구 경기를 보러 가요.",
  "example_zh": "去看棒球比賽。"
 },
 {
  "id": "v_1617",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "농구",
  "pos": "名詞",
  "hanja": "籠球",
  "meaning_zh": "籃球",
  "example_ko": "학교에서 농구를 해요.",
  "example_zh": "在學校打籃球。"
 },
 {
  "id": "v_1618",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "배구",
  "pos": "名詞",
  "hanja": "排球",
  "meaning_zh": "排球",
  "example_ko": "배구는 여섯 명이 한 팀이에요.",
  "example_zh": "排球是六個人一隊。"
 },
 {
  "id": "v_1619",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "테니스",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "網球",
  "example_ko": "주말에 테니스를 쳐요.",
  "example_zh": "週末打網球。"
 },
 {
  "id": "v_1620",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "탁구",
  "pos": "名詞",
  "hanja": "卓球",
  "meaning_zh": "桌球、乒乓球",
  "example_ko": "탁구를 잘 쳐요?",
  "example_zh": "你桌球打得好嗎？"
 },
 {
  "id": "v_1621",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "배드민턴",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "羽毛球",
  "example_ko": "공원에서 배드민턴을 쳤어요.",
  "example_zh": "在公園打了羽毛球。"
 },
 {
  "id": "v_1622",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "골프",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "高爾夫球",
  "example_ko": "아버지는 골프를 치세요.",
  "example_zh": "爸爸打高爾夫球。"
 },
 {
  "id": "v_1623",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "수영",
  "pos": "名詞",
  "hanja": "水泳",
  "meaning_zh": "游泳",
  "example_ko": "수영을 배우고 싶어요.",
  "example_zh": "我想學游泳。"
 },
 {
  "id": "v_1624",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "수영장",
  "pos": "名詞",
  "hanja": "水泳場",
  "meaning_zh": "游泳池",
  "example_ko": "여름에 수영장에 가요.",
  "example_zh": "夏天去游泳池。"
 },
 {
  "id": "v_1625",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "등산",
  "pos": "名詞",
  "hanja": "登山",
  "meaning_zh": "爬山、登山",
  "example_ko": "주말마다 등산을 해요.",
  "example_zh": "每個週末都去爬山。"
 },
 {
  "id": "v_1626",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "산",
  "pos": "名詞",
  "hanja": "山",
  "meaning_zh": "山",
  "example_ko": "한국에는 산이 많아요.",
  "example_zh": "韓國的山很多。"
 },
 {
  "id": "v_1627",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "산책하다",
  "pos": "動詞",
  "hanja": "散策",
  "meaning_zh": "散步",
  "example_ko": "저녁에 공원에서 산책해요.",
  "example_zh": "晚上在公園散步。"
 },
 {
  "id": "v_1628",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "달리기",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "跑步、賽跑",
  "example_ko": "달리기 대회에 나갔어요.",
  "example_zh": "參加了跑步比賽。"
 },
 {
  "id": "v_1629",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "스키",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "滑雪",
  "example_ko": "겨울에 스키를 타요.",
  "example_zh": "冬天去滑雪。"
 },
 {
  "id": "v_1630",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "요가",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "瑜伽",
  "example_ko": "요가를 하면 마음이 편해요.",
  "example_zh": "做瑜伽心情很平靜。"
 },
 {
  "id": "v_1631",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "태권도",
  "pos": "名詞",
  "hanja": "跆拳道",
  "meaning_zh": "跆拳道",
  "example_ko": "태권도는 한국의 전통 운동이에요.",
  "example_zh": "跆拳道是韓國的傳統運動。"
 },
 {
  "id": "v_1632",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "경기",
  "pos": "名詞",
  "hanja": "競技",
  "meaning_zh": "比賽",
  "example_ko": "오늘 축구 경기가 있어요.",
  "example_zh": "今天有足球比賽。"
 },
 {
  "id": "v_1633",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "선수",
  "pos": "名詞",
  "hanja": "選手",
  "meaning_zh": "選手、運動員",
  "example_ko": "그 선수는 아주 유명해요.",
  "example_zh": "那個選手很有名。"
 },
 {
  "id": "v_1634",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "팀",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "隊、團隊",
  "example_ko": "우리 팀이 이겼어요!",
  "example_zh": "我們隊贏了！"
 },
 {
  "id": "v_1635",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "공",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "球",
  "example_ko": "공을 던지세요.",
  "example_zh": "請把球丟過來。"
 },
 {
  "id": "v_1636",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "치다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "打（球）；彈（琴）",
  "example_ko": "공을 세게 쳤어요.",
  "example_zh": "用力打了球。"
 },
 {
  "id": "v_1637",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "차다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "踢",
  "example_ko": "공을 차요.",
  "example_zh": "踢球。"
 },
 {
  "id": "v_1638",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "던지다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "丟、投、扔",
  "example_ko": "공을 멀리 던졌어요.",
  "example_zh": "把球丟得很遠。"
 },
 {
  "id": "v_1639",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "이기다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "贏、勝",
  "example_ko": "어제 경기에서 이겼어요.",
  "example_zh": "昨天的比賽贏了。"
 },
 {
  "id": "v_1640",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "지다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "輸",
  "example_ko": "아쉽게 졌어요.",
  "example_zh": "可惜輸了。"
 },
 {
  "id": "v_1641",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "응원하다",
  "pos": "動詞",
  "hanja": "應援",
  "meaning_zh": "加油、應援",
  "example_ko": "우리 팀을 응원해요.",
  "example_zh": "為我們隊加油。"
 },
 {
  "id": "v_1642",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "체육관",
  "pos": "名詞",
  "hanja": "體育館",
  "meaning_zh": "體育館",
  "example_ko": "체육관에서 배구를 해요.",
  "example_zh": "在體育館打排球。"
 },
 {
  "id": "v_1643",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "운동장",
  "pos": "名詞",
  "hanja": "運動場",
  "meaning_zh": "操場、運動場",
  "example_ko": "운동장에서 축구를 해요.",
  "example_zh": "在操場踢足球。"
 },
 {
  "id": "v_1644",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "헬스장",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "健身房",
  "example_ko": "퇴근 후에 헬스장에 가요.",
  "example_zh": "下班後去健身房。"
 },
 {
  "id": "v_1645",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "잘하다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "擅長、做得好",
  "example_ko": "형은 수영을 잘해요.",
  "example_zh": "哥哥很會游泳。"
 },
 {
  "id": "v_1646",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "word": "못하다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "不擅長、做不好",
  "example_ko": "저는 운동을 못해요.",
  "example_zh": "我不擅長運動。"
 },
 {
  "id": "v_1647",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "몸",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "身體",
  "example_ko": "몸이 피곤해요.",
  "example_zh": "身體很累。"
 },
 {
  "id": "v_1648",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "머리",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "頭；頭髮",
  "example_ko": "머리가 아파요.",
  "example_zh": "頭痛。"
 },
 {
  "id": "v_1649",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "얼굴",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "臉",
  "example_ko": "얼굴이 작아요.",
  "example_zh": "臉很小。"
 },
 {
  "id": "v_1650",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "눈",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "眼睛",
  "example_ko": "동생은 눈이 커요.",
  "example_zh": "妹妹的眼睛很大。"
 },
 {
  "id": "v_1651",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "코",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "鼻子",
  "example_ko": "코가 높아요.",
  "example_zh": "鼻子很挺。"
 },
 {
  "id": "v_1652",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "입",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "嘴巴",
  "example_ko": "입을 크게 벌리세요.",
  "example_zh": "請把嘴巴張大。"
 },
 {
  "id": "v_1653",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "귀",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "耳朵",
  "example_ko": "귀가 아파요.",
  "example_zh": "耳朵痛。"
 },
 {
  "id": "v_1654",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "이",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "牙齒",
  "example_ko": "밥을 먹고 이를 닦아요.",
  "example_zh": "吃完飯刷牙。"
 },
 {
  "id": "v_1655",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "목",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "脖子；喉嚨",
  "example_ko": "목이 말라요.",
  "example_zh": "口好渴。"
 },
 {
  "id": "v_1656",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "어깨",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "肩膀",
  "example_ko": "어깨가 넓어요.",
  "example_zh": "肩膀很寬。"
 },
 {
  "id": "v_1657",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "팔",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "手臂",
  "example_ko": "팔이 길어요.",
  "example_zh": "手臂很長。"
 },
 {
  "id": "v_1658",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "손",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "手",
  "example_ko": "밥 먹기 전에 손을 씻으세요.",
  "example_zh": "吃飯前請洗手。"
 },
 {
  "id": "v_1659",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "손가락",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "手指",
  "example_ko": "손가락이 길고 예뻐요.",
  "example_zh": "手指又長又好看。"
 },
 {
  "id": "v_1660",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "배",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "肚子",
  "example_ko": "배가 아파요.",
  "example_zh": "肚子痛。"
 },
 {
  "id": "v_1661",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "등",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "背",
  "example_ko": "등이 가려워요.",
  "example_zh": "背好癢。"
 },
 {
  "id": "v_1662",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "허리",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "腰",
  "example_ko": "오래 앉아 있어서 허리가 아파요.",
  "example_zh": "坐太久，腰很痛。"
 },
 {
  "id": "v_1663",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "다리",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "腿",
  "example_ko": "많이 걸어서 다리가 아파요.",
  "example_zh": "走了很多路，腿很痠。"
 },
 {
  "id": "v_1664",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "발",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "腳",
  "example_ko": "발이 커서 신발이 작아요.",
  "example_zh": "腳太大，鞋子穿不下。"
 },
 {
  "id": "v_1665",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "무릎",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "膝蓋",
  "example_ko": "무릎이 아파서 계단을 못 올라가요.",
  "example_zh": "膝蓋痛，爬不了樓梯。"
 },
 {
  "id": "v_1666",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "키",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "個子、身高",
  "example_ko": "형은 키가 커요.",
  "example_zh": "哥哥個子很高。"
 },
 {
  "id": "v_1667",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "머리카락",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "頭髮（一根根的）",
  "example_ko": "머리카락이 길어요.",
  "example_zh": "頭髮很長。"
 },
 {
  "id": "v_1668",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "피부",
  "pos": "名詞",
  "hanja": "皮膚",
  "meaning_zh": "皮膚",
  "example_ko": "피부가 하얘요.",
  "example_zh": "皮膚很白。"
 },
 {
  "id": "v_1669",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "뚱뚱하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "胖",
  "example_ko": "고양이가 좀 뚱뚱해요.",
  "example_zh": "貓有點胖。"
 },
 {
  "id": "v_1670",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "날씬하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "苗條",
  "example_ko": "언니는 키가 크고 날씬해요.",
  "example_zh": "姊姊個子高又苗條。"
 },
 {
  "id": "v_1671",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "마르다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "瘦；（口）渴",
  "example_ko": "동생은 너무 말랐어요.",
  "example_zh": "弟弟太瘦了。"
 },
 {
  "id": "v_1672",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "잘생기다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "長得帥、好看",
  "example_ko": "그 배우는 정말 잘생겼어요.",
  "example_zh": "那個演員真的很帥。"
 },
 {
  "id": "v_1673",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "아프다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "痛、不舒服",
  "example_ko": "어디가 아파요?",
  "example_zh": "哪裡不舒服？"
 },
 {
  "id": "v_1674",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "젊다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "年輕",
  "example_ko": "할머니는 나이보다 젊어 보여요.",
  "example_zh": "奶奶看起來比實際年齡年輕。"
 },
 {
  "id": "v_1675",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "닮다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "像、長得像",
  "example_ko": "저는 엄마를 닮았어요.",
  "example_zh": "我長得像媽媽。"
 },
 {
  "id": "v_1676",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "발가락",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "腳趾",
  "example_ko": "발가락이 다섯 개예요.",
  "example_zh": "有五根腳趾。"
 },
 {
  "id": "v_1677",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "입술",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "嘴唇",
  "example_ko": "입술이 건조해요.",
  "example_zh": "嘴唇很乾。"
 },
 {
  "id": "v_1678",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "눈썹",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "眉毛",
  "example_ko": "눈썹이 진해요.",
  "example_zh": "眉毛很濃。"
 },
 {
  "id": "v_1679",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "가슴",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "胸、胸口",
  "example_ko": "가슴이 두근거려요.",
  "example_zh": "心怦怦跳。"
 },
 {
  "id": "v_1680",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "word": "수염",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "鬍子",
  "example_ko": "할아버지는 수염이 길어요.",
  "example_zh": "爺爺的鬍子很長。"
 },
 {
  "id": "v_1681",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "기분",
  "pos": "名詞",
  "hanja": "氣分",
  "meaning_zh": "心情",
  "example_ko": "오늘 기분이 어때요?",
  "example_zh": "今天心情怎麼樣？"
 },
 {
  "id": "v_1682",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "기쁘다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "高興、開心",
  "example_ko": "합격해서 정말 기뻐요.",
  "example_zh": "考上了，真的很高興。"
 },
 {
  "id": "v_1683",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "슬프다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "悲傷、難過",
  "example_ko": "그 영화는 너무 슬퍼요.",
  "example_zh": "那部電影太悲傷了。"
 },
 {
  "id": "v_1684",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "화나다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "生氣",
  "example_ko": "동생이 제 케이크를 먹어서 화났어요.",
  "example_zh": "弟弟吃了我的蛋糕，我很生氣。"
 },
 {
  "id": "v_1685",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "행복하다",
  "pos": "形容詞",
  "hanja": "幸福",
  "meaning_zh": "幸福",
  "example_ko": "가족하고 있으면 행복해요.",
  "example_zh": "和家人在一起就很幸福。"
 },
 {
  "id": "v_1686",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "즐겁다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "愉快、快樂",
  "example_ko": "여행이 정말 즐거웠어요.",
  "example_zh": "旅行真的很愉快。"
 },
 {
  "id": "v_1687",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "신나다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "興奮、開心（起勁）",
  "example_ko": "내일 소풍을 가서 신나요.",
  "example_zh": "明天要去郊遊，好興奮。"
 },
 {
  "id": "v_1688",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "피곤하다",
  "pos": "形容詞",
  "hanja": "疲困",
  "meaning_zh": "累、疲倦",
  "example_ko": "일이 많아서 피곤해요.",
  "example_zh": "工作很多，好累。"
 },
 {
  "id": "v_1689",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "힘들다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "辛苦、吃力、累",
  "example_ko": "운동이 너무 힘들어요.",
  "example_zh": "運動太累了。"
 },
 {
  "id": "v_1690",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "바쁘다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "忙",
  "example_ko": "요즘 너무 바빠요.",
  "example_zh": "最近太忙了。"
 },
 {
  "id": "v_1691",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "심심하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "無聊（沒事做）",
  "example_ko": "할 일이 없어서 심심해요.",
  "example_zh": "沒事做好無聊。"
 },
 {
  "id": "v_1692",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "지루하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "無聊、冗長乏味",
  "example_ko": "수업이 너무 길어서 지루해요.",
  "example_zh": "課太長了，好無聊。"
 },
 {
  "id": "v_1693",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "무섭다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "可怕；害怕",
  "example_ko": "저는 개가 무서워요.",
  "example_zh": "我怕狗。"
 },
 {
  "id": "v_1694",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "걱정하다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "擔心",
  "example_ko": "시험 때문에 걱정해요.",
  "example_zh": "因為考試很擔心。"
 },
 {
  "id": "v_1695",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "놀라다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "嚇一跳、驚訝",
  "example_ko": "갑자기 소리가 나서 놀랐어요.",
  "example_zh": "突然有聲音，嚇了一跳。"
 },
 {
  "id": "v_1696",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "울다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "哭",
  "example_ko": "아기가 울어요.",
  "example_zh": "寶寶在哭。"
 },
 {
  "id": "v_1697",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "웃다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "笑",
  "example_ko": "친구가 재미있는 이야기를 해서 웃었어요.",
  "example_zh": "朋友說了有趣的事，我笑了。"
 },
 {
  "id": "v_1698",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "싫다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "討厭、不喜歡",
  "example_ko": "저는 비 오는 날이 싫어요.",
  "example_zh": "我討厭下雨天。"
 },
 {
  "id": "v_1699",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "부끄럽다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "害羞、不好意思",
  "example_ko": "사람들 앞에서 노래하는 게 부끄러워요.",
  "example_zh": "在大家面前唱歌很害羞。"
 },
 {
  "id": "v_1700",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "긴장하다",
  "pos": "動詞",
  "hanja": "緊張",
  "meaning_zh": "緊張",
  "example_ko": "면접 때 많이 긴장했어요.",
  "example_zh": "面試時很緊張。"
 },
 {
  "id": "v_1701",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "편하다",
  "pos": "形容詞",
  "hanja": "便",
  "meaning_zh": "舒服、方便",
  "example_ko": "이 의자는 아주 편해요.",
  "example_zh": "這張椅子很舒服。"
 },
 {
  "id": "v_1702",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "불편하다",
  "pos": "形容詞",
  "hanja": "不便",
  "meaning_zh": "不舒服、不方便",
  "example_ko": "새 신발이 불편해요.",
  "example_zh": "新鞋穿起來不舒服。"
 },
 {
  "id": "v_1703",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "졸리다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "想睡、睏",
  "example_ko": "점심을 먹으면 졸려요.",
  "example_zh": "吃完午餐就想睡。"
 },
 {
  "id": "v_1704",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "목마르다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "口渴",
  "example_ko": "목말라요. 물 좀 주세요.",
  "example_zh": "好渴，請給我水。"
 },
 {
  "id": "v_1705",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "짜증나다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "心煩、不耐煩",
  "example_ko": "버스가 안 와서 짜증나요.",
  "example_zh": "公車一直不來，好煩。"
 },
 {
  "id": "v_1706",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "귀찮다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "麻煩、懶得",
  "example_ko": "청소하기 귀찮아요.",
  "example_zh": "懶得打掃。"
 },
 {
  "id": "v_1707",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "속상하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "難過、心裡不好受",
  "example_ko": "시험을 못 봐서 속상해요.",
  "example_zh": "考試沒考好，心裡很難過。"
 },
 {
  "id": "v_1708",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "아쉽다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "可惜、捨不得",
  "example_ko": "여행이 벌써 끝나서 아쉬워요.",
  "example_zh": "旅行已經結束了，好可惜。"
 },
 {
  "id": "v_1709",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "미워하다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "恨、討厭（某人）",
  "example_ko": "저는 그 사람을 미워하지 않아요.",
  "example_zh": "我不恨那個人。"
 },
 {
  "id": "v_1710",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "혼나다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "挨罵、被教訓",
  "example_ko": "늦게 와서 엄마한테 혼났어요.",
  "example_zh": "回來太晚，被媽媽罵了。"
 },
 {
  "id": "v_1711",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "마음",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "心、心意",
  "example_ko": "마음이 따뜻한 사람이에요.",
  "example_zh": "是個心地溫暖的人。"
 },
 {
  "id": "v_1712",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "눈물",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "眼淚",
  "example_ko": "슬퍼서 눈물이 났어요.",
  "example_zh": "太難過，流下了眼淚。"
 },
 {
  "id": "v_1713",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "힘",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "力氣、力量",
  "example_ko": "힘이 없어요.",
  "example_zh": "沒力氣。"
 },
 {
  "id": "v_1714",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "word": "표정",
  "pos": "名詞",
  "hanja": "表情",
  "meaning_zh": "表情",
  "example_ko": "표정이 밝아요.",
  "example_zh": "表情很開朗。"
 },
 {
  "id": "v_1715",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "전화",
  "pos": "名詞",
  "hanja": "電話",
  "meaning_zh": "電話",
  "example_ko": "전화가 왔어요.",
  "example_zh": "有電話打來。"
 },
 {
  "id": "v_1716",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "전화하다",
  "pos": "動詞",
  "hanja": "電話",
  "meaning_zh": "打電話",
  "example_ko": "저녁에 전화할게요.",
  "example_zh": "我晚上打給你。"
 },
 {
  "id": "v_1717",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "휴대폰",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "手機",
  "example_ko": "휴대폰을 집에 두고 왔어요.",
  "example_zh": "我把手機忘在家裡了。"
 },
 {
  "id": "v_1718",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "문자",
  "pos": "名詞",
  "hanja": "文字",
  "meaning_zh": "簡訊；文字",
  "example_ko": "문자를 보냈어요.",
  "example_zh": "我傳了簡訊。"
 },
 {
  "id": "v_1719",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "메시지",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "訊息",
  "example_ko": "메시지 확인해 주세요.",
  "example_zh": "請確認訊息。"
 },
 {
  "id": "v_1720",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "보내다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "寄、傳送",
  "example_ko": "친구에게 사진을 보냈어요.",
  "example_zh": "傳了照片給朋友。"
 },
 {
  "id": "v_1721",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "받다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "收、接（電話）",
  "example_ko": "전화를 안 받아요.",
  "example_zh": "不接電話。"
 },
 {
  "id": "v_1722",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "연락하다",
  "pos": "動詞",
  "hanja": "連絡",
  "meaning_zh": "聯絡",
  "example_ko": "도착하면 연락하세요.",
  "example_zh": "到了請聯絡我。"
 },
 {
  "id": "v_1723",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "연락처",
  "pos": "名詞",
  "hanja": "連絡處",
  "meaning_zh": "聯絡方式",
  "example_ko": "연락처 좀 알려 주세요.",
  "example_zh": "請告訴我你的聯絡方式。"
 },
 {
  "id": "v_1724",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "약속",
  "pos": "名詞",
  "hanja": "約束",
  "meaning_zh": "約定、約會",
  "example_ko": "오늘 친구하고 약속이 있어요.",
  "example_zh": "今天和朋友有約。"
 },
 {
  "id": "v_1725",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "만나다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "見面",
  "example_ko": "토요일에 만나요.",
  "example_zh": "星期六見。"
 },
 {
  "id": "v_1726",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "기다리다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "等、等待",
  "example_ko": "조금만 기다려 주세요.",
  "example_zh": "請稍等一下。"
 },
 {
  "id": "v_1727",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "잠깐",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "一下子、一會兒",
  "example_ko": "잠깐만요!",
  "example_zh": "等一下！"
 },
 {
  "id": "v_1728",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "지각하다",
  "pos": "動詞",
  "hanja": "遲刻",
  "meaning_zh": "遲到",
  "example_ko": "늦잠을 자서 지각했어요.",
  "example_zh": "睡過頭所以遲到了。"
 },
 {
  "id": "v_1729",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "취소하다",
  "pos": "動詞",
  "hanja": "取消",
  "meaning_zh": "取消",
  "example_ko": "비가 와서 약속을 취소했어요.",
  "example_zh": "下雨了，所以取消了約會。"
 },
 {
  "id": "v_1730",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "바꾸다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "換、改",
  "example_ko": "약속 시간을 바꿀 수 있어요?",
  "example_zh": "可以改約的時間嗎？"
 },
 {
  "id": "v_1731",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "언제",
  "pos": "代名詞",
  "hanja": null,
  "meaning_zh": "什麼時候",
  "example_ko": "언제 만날까요?",
  "example_zh": "我們什麼時候見？"
 },
 {
  "id": "v_1732",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "여보세요",
  "pos": "感嘆詞",
  "hanja": null,
  "meaning_zh": "喂（接電話）",
  "example_ko": "여보세요? 민수 씨예요?",
  "example_zh": "喂？是民秀嗎？"
 },
 {
  "id": "v_1733",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "통화",
  "pos": "名詞",
  "hanja": "通話",
  "meaning_zh": "通話、講電話",
  "example_ko": "지금 통화 괜찮아요?",
  "example_zh": "現在方便講電話嗎？"
 },
 {
  "id": "v_1734",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "번호",
  "pos": "名詞",
  "hanja": "番號",
  "meaning_zh": "號碼",
  "example_ko": "번호를 잘못 눌렀어요.",
  "example_zh": "我按錯號碼了。"
 },
 {
  "id": "v_1735",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "답장",
  "pos": "名詞",
  "hanja": "答狀",
  "meaning_zh": "回覆、回信",
  "example_ko": "답장이 없어요.",
  "example_zh": "沒有回覆。"
 },
 {
  "id": "v_1736",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "다시",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "再、重新",
  "example_ko": "나중에 다시 전화할게요.",
  "example_zh": "等一下再打給你。"
 },
 {
  "id": "v_1737",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "끊다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "掛斷（電話）；切斷",
  "example_ko": "전화를 끊을게요.",
  "example_zh": "我要掛電話了。"
 },
 {
  "id": "v_1738",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "걸다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "打（電話）；掛",
  "example_ko": "엄마에게 전화를 걸었어요.",
  "example_zh": "打了電話給媽媽。"
 },
 {
  "id": "v_1739",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "이메일",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "電子郵件",
  "example_ko": "이메일로 보내 주세요.",
  "example_zh": "請用電子郵件寄給我。"
 },
 {
  "id": "v_1740",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "목소리",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "嗓音、聲音（人的）",
  "example_ko": "목소리가 좋아요.",
  "example_zh": "聲音很好聽。"
 },
 {
  "id": "v_1741",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "소리",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "聲音",
  "example_ko": "소리가 작아서 안 들려요.",
  "example_zh": "聲音太小聽不到。"
 },
 {
  "id": "v_1742",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "정하다",
  "pos": "動詞",
  "hanja": "定",
  "meaning_zh": "決定、定下",
  "example_ko": "만날 장소를 정했어요?",
  "example_zh": "決定見面的地點了嗎？"
 },
 {
  "id": "v_1743",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "되다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "可以、行；成為",
  "example_ko": "몇 시에 시간이 돼요?",
  "example_zh": "你幾點有空？"
 },
 {
  "id": "v_1744",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "장소",
  "pos": "名詞",
  "hanja": "場所",
  "meaning_zh": "地點、場所",
  "example_ko": "약속 장소는 학교 앞이에요.",
  "example_zh": "約的地點在學校前面。"
 },
 {
  "id": "v_1745",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "어떻게",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "怎麼、如何",
  "example_ko": "어떻게 가요?",
  "example_zh": "怎麼去？"
 },
 {
  "id": "v_1746",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "왜",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "為什麼",
  "example_ko": "왜 늦었어요?",
  "example_zh": "為什麼遲到？"
 },
 {
  "id": "v_1747",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "무슨",
  "pos": "冠形詞",
  "hanja": null,
  "meaning_zh": "什麼（樣的）",
  "example_ko": "무슨 일이에요?",
  "example_zh": "什麼事？"
 },
 {
  "id": "v_1748",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "word": "미리",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "事先、預先",
  "example_ko": "미리 연락해 주세요.",
  "example_zh": "請事先聯絡我。"
 },
 {
  "id": "v_1749",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "먹다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "吃",
  "example_ko": "점심에 뭐 먹어요?",
  "example_zh": "中午要吃什麼？"
 },
 {
  "id": "v_1750",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "마시다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "喝",
  "example_ko": "저는 아침마다 차를 마셔요.",
  "example_zh": "我每天早上都喝茶。"
 },
 {
  "id": "v_1751",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "가다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "去",
  "example_ko": "주말에 친구 집에 가요.",
  "example_zh": "週末要去朋友家。"
 },
 {
  "id": "v_1752",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "오다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "來；（雨、雪）下",
  "example_ko": "비가 와요.",
  "example_zh": "下雨了。"
 },
 {
  "id": "v_1753",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "보다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "看、看見",
  "example_ko": "같이 사진을 봐요.",
  "example_zh": "一起看照片吧。"
 },
 {
  "id": "v_1754",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "듣다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "聽",
  "example_ko": "저는 매일 음악을 들어요.",
  "example_zh": "我每天聽音樂。"
 },
 {
  "id": "v_1755",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "하다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "做、從事",
  "example_ko": "주말에 뭐 해요?",
  "example_zh": "週末要做什麼？"
 },
 {
  "id": "v_1756",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "쓰다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "寫",
  "example_ko": "공책에 이름을 써요.",
  "example_zh": "在筆記本上寫名字。"
 },
 {
  "id": "v_1757",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "읽다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "讀、看（書報）",
  "example_ko": "매일 신문을 읽어요.",
  "example_zh": "我每天看報紙。"
 },
 {
  "id": "v_1758",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "말하다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "說、說話",
  "example_ko": "천천히 말해 주세요.",
  "example_zh": "請說慢一點。"
 },
 {
  "id": "v_1759",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "이야기하다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "聊天、說",
  "example_ko": "친구하고 오랫동안 이야기했어요.",
  "example_zh": "和朋友聊了很久。"
 },
 {
  "id": "v_1760",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "만들다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "做、製作",
  "example_ko": "주말에 케이크를 만들었어요.",
  "example_zh": "週末做了蛋糕。"
 },
 {
  "id": "v_1761",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "일하다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "工作",
  "example_ko": "아버지는 은행에서 일하세요.",
  "example_zh": "爸爸在銀行工作。"
 },
 {
  "id": "v_1762",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "씻다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "洗",
  "example_ko": "손을 깨끗이 씻으세요.",
  "example_zh": "請把手洗乾淨。"
 },
 {
  "id": "v_1763",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "앉다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "坐",
  "example_ko": "여기 앉으세요.",
  "example_zh": "請坐這裡。"
 },
 {
  "id": "v_1764",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "서다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "站、停",
  "example_ko": "버스에서 계속 서 있었어요.",
  "example_zh": "在公車上一直站著。"
 },
 {
  "id": "v_1765",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "들어가다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "進去",
  "example_ko": "교실에 들어가요.",
  "example_zh": "進教室。"
 },
 {
  "id": "v_1766",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "나가다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "出去",
  "example_ko": "잠깐 밖에 나가요.",
  "example_zh": "出去外面一下。"
 },
 {
  "id": "v_1767",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "들어오다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "進來",
  "example_ko": "들어오세요.",
  "example_zh": "請進。"
 },
 {
  "id": "v_1768",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "나오다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "出來",
  "example_ko": "영화가 끝나고 극장에서 나왔어요.",
  "example_zh": "電影結束後從電影院出來了。"
 },
 {
  "id": "v_1769",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "올라가다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "上去",
  "example_ko": "계단으로 올라가세요.",
  "example_zh": "請走樓梯上去。"
 },
 {
  "id": "v_1770",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "내려가다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "下去",
  "example_ko": "일 층으로 내려가요.",
  "example_zh": "下去一樓。"
 },
 {
  "id": "v_1771",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "돌아가다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "回去",
  "example_ko": "고향에 돌아가요.",
  "example_zh": "回故鄉。"
 },
 {
  "id": "v_1772",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "생각하다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "想、思考",
  "example_ko": "잘 생각해 보세요.",
  "example_zh": "好好想一想。"
 },
 {
  "id": "v_1773",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "기억하다",
  "pos": "動詞",
  "hanja": "記憶",
  "meaning_zh": "記得、記住",
  "example_ko": "제 이름을 기억해요?",
  "example_zh": "你記得我的名字嗎？"
 },
 {
  "id": "v_1774",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "가지다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "拿、帶；擁有",
  "example_ko": "저는 자동차를 가지고 있어요.",
  "example_zh": "我有一輛車。"
 },
 {
  "id": "v_1775",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "가져오다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "帶來、拿來",
  "example_ko": "내일 책을 가져오세요.",
  "example_zh": "明天請把書帶來。"
 },
 {
  "id": "v_1776",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "넣다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "放進、加進",
  "example_ko": "가방에 지갑을 넣었어요.",
  "example_zh": "把錢包放進包包了。"
 },
 {
  "id": "v_1777",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "만지다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "摸、觸碰",
  "example_ko": "작품을 만지지 마세요.",
  "example_zh": "請不要觸摸作品。"
 },
 {
  "id": "v_1778",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "사용하다",
  "pos": "動詞",
  "hanja": "使用",
  "meaning_zh": "使用",
  "example_ko": "이 컴퓨터를 사용해도 돼요?",
  "example_zh": "可以用這台電腦嗎？"
 },
 {
  "id": "v_1779",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "빌리다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "借（進來）",
  "example_ko": "도서관에서 책을 빌렸어요.",
  "example_zh": "在圖書館借了書。"
 },
 {
  "id": "v_1780",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "돕다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "幫助、幫忙",
  "example_ko": "제가 도와 드릴게요.",
  "example_zh": "我來幫您。"
 },
 {
  "id": "v_1781",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "끝내다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "結束、做完",
  "example_ko": "숙제를 빨리 끝냈어요.",
  "example_zh": "很快就把作業做完了。"
 },
 {
  "id": "v_1782",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "word": "요리하다",
  "pos": "動詞",
  "hanja": "料理",
  "meaning_zh": "做菜、烹調",
  "example_ko": "주말에 가족을 위해 요리해요.",
  "example_zh": "週末為家人做菜。"
 },
 {
  "id": "v_1783",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "좋다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "好",
  "example_ko": "오늘 날씨가 좋아요.",
  "example_zh": "今天天氣很好。"
 },
 {
  "id": "v_1784",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "나쁘다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "壞、不好",
  "example_ko": "눈이 나빠서 안경을 써요.",
  "example_zh": "視力不好，所以戴眼鏡。"
 },
 {
  "id": "v_1785",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "많다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "多",
  "example_ko": "서울에는 사람이 많아요.",
  "example_zh": "首爾人很多。"
 },
 {
  "id": "v_1786",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "적다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "少",
  "example_ko": "이 식당은 손님이 적어요.",
  "example_zh": "這家餐廳客人很少。"
 },
 {
  "id": "v_1787",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "빠르다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "快",
  "example_ko": "지하철이 버스보다 빨라요.",
  "example_zh": "地鐵比公車快。"
 },
 {
  "id": "v_1788",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "느리다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "慢",
  "example_ko": "인터넷이 너무 느려요.",
  "example_zh": "網路太慢了。"
 },
 {
  "id": "v_1789",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "어렵다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "難",
  "example_ko": "한국어 문법이 어려워요.",
  "example_zh": "韓文文法很難。"
 },
 {
  "id": "v_1790",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "쉽다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "容易、簡單",
  "example_ko": "한글은 배우기 쉬워요.",
  "example_zh": "韓文字很好學。"
 },
 {
  "id": "v_1791",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "간단하다",
  "pos": "形容詞",
  "hanja": "簡單",
  "meaning_zh": "簡單、簡便",
  "example_ko": "사용 방법이 간단해요.",
  "example_zh": "使用方法很簡單。"
 },
 {
  "id": "v_1792",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "같다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "一樣、相同",
  "example_ko": "우리는 같은 반이에요.",
  "example_zh": "我們是同一班。"
 },
 {
  "id": "v_1793",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "똑같다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "一模一樣",
  "example_ko": "두 사람 얼굴이 똑같아요.",
  "example_zh": "兩個人的臉一模一樣。"
 },
 {
  "id": "v_1794",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "다르다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "不一樣、不同",
  "example_ko": "한국어와 중국어는 달라요.",
  "example_zh": "韓文和中文不一樣。"
 },
 {
  "id": "v_1795",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "비슷하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "相似、差不多",
  "example_ko": "제 가방하고 비슷해요.",
  "example_zh": "和我的包包很像。"
 },
 {
  "id": "v_1796",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "맞다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "對、正確；合適",
  "example_ko": "네, 맞아요.",
  "example_zh": "對，沒錯。"
 },
 {
  "id": "v_1797",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "틀리다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "錯、不對",
  "example_ko": "답이 틀렸어요.",
  "example_zh": "答案錯了。"
 },
 {
  "id": "v_1798",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "중요하다",
  "pos": "形容詞",
  "hanja": "重要",
  "meaning_zh": "重要",
  "example_ko": "건강이 제일 중요해요.",
  "example_zh": "健康最重要。"
 },
 {
  "id": "v_1799",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "조용하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "安靜",
  "example_ko": "이 동네는 조용해요.",
  "example_zh": "這個社區很安靜。"
 },
 {
  "id": "v_1800",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "시끄럽다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "吵、吵鬧",
  "example_ko": "밖이 너무 시끄러워요.",
  "example_zh": "外面太吵了。"
 },
 {
  "id": "v_1801",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "더럽다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "髒",
  "example_ko": "방이 더러워요. 청소하세요.",
  "example_zh": "房間很髒，快打掃。"
 },
 {
  "id": "v_1802",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "좁다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "窄、狹小",
  "example_ko": "제 방은 좁아요.",
  "example_zh": "我的房間很窄。"
 },
 {
  "id": "v_1803",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "착하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "善良、乖",
  "example_ko": "제 동생은 착해요.",
  "example_zh": "我弟弟很乖。"
 },
 {
  "id": "v_1804",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "친하다",
  "pos": "形容詞",
  "hanja": "親",
  "meaning_zh": "親近、要好",
  "example_ko": "민수하고 친해요.",
  "example_zh": "我和民秀很要好。"
 },
 {
  "id": "v_1805",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "어리다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "年幼、小",
  "example_ko": "동생은 아직 어려요.",
  "example_zh": "弟弟還小。"
 },
 {
  "id": "v_1806",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "위험하다",
  "pos": "形容詞",
  "hanja": "危險",
  "meaning_zh": "危險",
  "example_ko": "밤에 혼자 다니면 위험해요.",
  "example_zh": "晚上一個人走很危險。"
 },
 {
  "id": "v_1807",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "안전하다",
  "pos": "形容詞",
  "hanja": "安全",
  "meaning_zh": "安全",
  "example_ko": "이 동네는 안전해요.",
  "example_zh": "這個社區很安全。"
 },
 {
  "id": "v_1808",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "깊다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "深",
  "example_ko": "이 강은 아주 깊어요.",
  "example_zh": "這條河很深。"
 },
 {
  "id": "v_1809",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "편리하다",
  "pos": "形容詞",
  "hanja": "便利",
  "meaning_zh": "方便、便利",
  "example_ko": "지하철은 편리해요.",
  "example_zh": "地鐵很方便。"
 },
 {
  "id": "v_1810",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "이상하다",
  "pos": "形容詞",
  "hanja": "異常",
  "meaning_zh": "奇怪",
  "example_ko": "이 우유 맛이 좀 이상해요.",
  "example_zh": "這牛奶的味道有點怪。"
 },
 {
  "id": "v_1811",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "딱딱하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "硬",
  "example_ko": "빵이 딱딱해요.",
  "example_zh": "麵包好硬。"
 },
 {
  "id": "v_1812",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "부드럽다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "軟、柔軟",
  "example_ko": "이 케이크는 아주 부드러워요.",
  "example_zh": "這個蛋糕很軟綿。"
 },
 {
  "id": "v_1813",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "진하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "濃",
  "example_ko": "커피가 너무 진해요.",
  "example_zh": "咖啡太濃了。"
 },
 {
  "id": "v_1814",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "연하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "淡、淺",
  "example_ko": "커피를 연하게 주세요.",
  "example_zh": "咖啡請做淡一點。"
 },
 {
  "id": "v_1815",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "심하다",
  "pos": "形容詞",
  "hanja": "甚",
  "meaning_zh": "嚴重、過分",
  "example_ko": "감기가 심해요.",
  "example_zh": "感冒很嚴重。"
 },
 {
  "id": "v_1816",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "word": "대단하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "了不起、厲害",
  "example_ko": "와, 정말 대단해요!",
  "example_zh": "哇，真厲害！"
 },
 {
  "id": "v_1817",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "오늘",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "今天",
  "example_ko": "오늘은 일요일이에요.",
  "example_zh": "今天是星期天。"
 },
 {
  "id": "v_1818",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "내일",
  "pos": "名詞",
  "hanja": "來日",
  "meaning_zh": "明天",
  "example_ko": "내일 만나요.",
  "example_zh": "明天見。"
 },
 {
  "id": "v_1819",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "어제",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "昨天",
  "example_ko": "어제 영화를 봤어요.",
  "example_zh": "昨天看了電影。"
 },
 {
  "id": "v_1820",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "모레",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "後天",
  "example_ko": "모레 시험이 있어요.",
  "example_zh": "後天有考試。"
 },
 {
  "id": "v_1821",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "그저께",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "前天",
  "example_ko": "그저께 서울에 도착했어요.",
  "example_zh": "前天抵達首爾。"
 },
 {
  "id": "v_1822",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "지금",
  "pos": "名詞",
  "hanja": "只今",
  "meaning_zh": "現在",
  "example_ko": "지금 뭐 해요?",
  "example_zh": "你現在在做什麼？"
 },
 {
  "id": "v_1823",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "아까",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "剛才",
  "example_ko": "아까 전화했어요?",
  "example_zh": "你剛才打電話給我嗎？"
 },
 {
  "id": "v_1824",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "나중에",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "以後、待會兒",
  "example_ko": "나중에 다시 연락할게요.",
  "example_zh": "之後再聯絡你。"
 },
 {
  "id": "v_1825",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "곧",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "馬上、快要",
  "example_ko": "버스가 곧 와요.",
  "example_zh": "公車馬上就來。"
 },
 {
  "id": "v_1826",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "먼저",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "先",
  "example_ko": "먼저 손을 씻으세요.",
  "example_zh": "請先洗手。"
 },
 {
  "id": "v_1827",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "다음",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "下（一個）、下次",
  "example_ko": "다음 주에 만나요.",
  "example_zh": "下週見。"
 },
 {
  "id": "v_1828",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "지난",
  "pos": "冠形詞",
  "hanja": null,
  "meaning_zh": "上（一個）、過去的",
  "example_ko": "지난 주말에 부산에 갔어요.",
  "example_zh": "上個週末去了釜山。"
 },
 {
  "id": "v_1829",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "이번",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "這次、這（一個）",
  "example_ko": "이번 방학에 뭐 해요?",
  "example_zh": "這次放假要做什麼？"
 },
 {
  "id": "v_1830",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "작년",
  "pos": "名詞",
  "hanja": "昨年",
  "meaning_zh": "去年",
  "example_ko": "작년에 한국에 처음 왔어요.",
  "example_zh": "去年第一次來韓國。"
 },
 {
  "id": "v_1831",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "올해",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "今年",
  "example_ko": "올해 대학교에 들어갔어요.",
  "example_zh": "今年上了大學。"
 },
 {
  "id": "v_1832",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "내년",
  "pos": "名詞",
  "hanja": "來年",
  "meaning_zh": "明年",
  "example_ko": "내년에 졸업해요.",
  "example_zh": "明年畢業。"
 },
 {
  "id": "v_1833",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "요즘",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "最近、這陣子",
  "example_ko": "요즘 날씨가 추워요.",
  "example_zh": "最近天氣很冷。"
 },
 {
  "id": "v_1834",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "항상",
  "pos": "副詞",
  "hanja": "恒常",
  "meaning_zh": "總是、經常",
  "example_ko": "그 친구는 항상 웃어요.",
  "example_zh": "那個朋友總是笑咪咪的。"
 },
 {
  "id": "v_1835",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "아직",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "還、仍然",
  "example_ko": "아직 점심을 안 먹었어요.",
  "example_zh": "還沒吃午餐。"
 },
 {
  "id": "v_1836",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "벌써",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "已經",
  "example_ko": "벌써 열두 시예요.",
  "example_zh": "已經十二點了。"
 },
 {
  "id": "v_1837",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "처음",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "第一次、開始",
  "example_ko": "처음 뵙겠습니다.",
  "example_zh": "初次見面。"
 },
 {
  "id": "v_1838",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "마지막",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "最後",
  "example_ko": "오늘이 마지막 수업이에요.",
  "example_zh": "今天是最後一堂課。"
 },
 {
  "id": "v_1839",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "그리고",
  "pos": "連接詞",
  "hanja": null,
  "meaning_zh": "還有、而且、然後",
  "example_ko": "빵을 샀어요. 그리고 우유도 샀어요.",
  "example_zh": "買了麵包，還買了牛奶。"
 },
 {
  "id": "v_1840",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "그래서",
  "pos": "連接詞",
  "hanja": null,
  "meaning_zh": "所以",
  "example_ko": "비가 왔어요. 그래서 집에 있었어요.",
  "example_zh": "下雨了，所以待在家。"
 },
 {
  "id": "v_1841",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "그런데",
  "pos": "連接詞",
  "hanja": null,
  "meaning_zh": "可是、不過；對了",
  "example_ko": "날씨가 좋아요. 그런데 좀 추워요.",
  "example_zh": "天氣很好，不過有點冷。"
 },
 {
  "id": "v_1842",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "하지만",
  "pos": "連接詞",
  "hanja": null,
  "meaning_zh": "但是",
  "example_ko": "한국어는 어려워요. 하지만 재미있어요.",
  "example_zh": "韓文很難，但是很有趣。"
 },
 {
  "id": "v_1843",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "그럼",
  "pos": "連接詞",
  "hanja": null,
  "meaning_zh": "那麼、那",
  "example_ko": "그럼 내일 만나요.",
  "example_zh": "那明天見。"
 },
 {
  "id": "v_1844",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "또",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "又、再",
  "example_ko": "또 만나요!",
  "example_zh": "下次再見！"
 },
 {
  "id": "v_1845",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "동안",
  "pos": "名詞（依存）",
  "hanja": null,
  "meaning_zh": "期間、…的時候",
  "example_ko": "방학 동안 아르바이트를 했어요.",
  "example_zh": "放假期間打了工。"
 },
 {
  "id": "v_1846",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "전",
  "pos": "名詞",
  "hanja": "前",
  "meaning_zh": "之前、…前",
  "example_ko": "자기 전에 이를 닦아요.",
  "example_zh": "睡覺前刷牙。"
 },
 {
  "id": "v_1847",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "후",
  "pos": "名詞",
  "hanja": "後",
  "meaning_zh": "之後、…後",
  "example_ko": "수업 후에 도서관에 가요.",
  "example_zh": "下課後去圖書館。"
 },
 {
  "id": "v_1848",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "오래",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "很久",
  "example_ko": "오래 기다렸어요?",
  "example_zh": "等很久了嗎？"
 },
 {
  "id": "v_1849",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "계속",
  "pos": "副詞",
  "hanja": "繼續",
  "meaning_zh": "一直、持續",
  "example_ko": "비가 계속 와요.",
  "example_zh": "雨一直下。"
 },
 {
  "id": "v_1850",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "word": "매주",
  "pos": "名詞",
  "hanja": "每週",
  "meaning_zh": "每週",
  "example_ko": "매주 토요일에 등산해요.",
  "example_zh": "每週六去爬山。"
 },
 {
  "id": "v_2001",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "내과",
  "pos": "名詞",
  "hanja": "內科",
  "meaning_zh": "內科",
  "example_ko": "감기에 걸려서 내과에 갔어요.",
  "example_zh": "感冒了，所以去看內科。"
 },
 {
  "id": "v_2002",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "치과",
  "pos": "名詞",
  "hanja": "齒科",
  "meaning_zh": "牙科",
  "example_ko": "이가 아파서 치과에 가요.",
  "example_zh": "牙齒痛，所以要去牙科。"
 },
 {
  "id": "v_2003",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "안과",
  "pos": "名詞",
  "hanja": "眼科",
  "meaning_zh": "眼科",
  "example_ko": "눈이 빨개서 안과에 가 봤어요.",
  "example_zh": "眼睛紅紅的，所以去看了眼科。"
 },
 {
  "id": "v_2004",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "피부과",
  "pos": "名詞",
  "hanja": "皮膚科",
  "meaning_zh": "皮膚科",
  "example_ko": "얼굴에 뭐가 나서 피부과에 갔어요.",
  "example_zh": "臉上長了東西，所以去了皮膚科。"
 },
 {
  "id": "v_2005",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "소아과",
  "pos": "名詞",
  "hanja": "小兒科",
  "meaning_zh": "小兒科",
  "example_ko": "아이가 열이 나서 소아과에 갔어요.",
  "example_zh": "小孩發燒了，所以去了小兒科。"
 },
 {
  "id": "v_2006",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "이비인후과",
  "pos": "名詞",
  "hanja": "耳鼻咽喉科",
  "meaning_zh": "耳鼻喉科",
  "example_ko": "목이 아프면 이비인후과에 가세요.",
  "example_zh": "喉嚨痛的話請去耳鼻喉科。"
 },
 {
  "id": "v_2007",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "진료",
  "pos": "名詞",
  "hanja": "診療",
  "meaning_zh": "看診、診療",
  "example_ko": "오늘 진료는 여섯 시까지예요.",
  "example_zh": "今天看診到六點。"
 },
 {
  "id": "v_2008",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "예약하다",
  "pos": "動詞",
  "hanja": "豫約",
  "meaning_zh": "預約",
  "example_ko": "병원에 전화해서 예약했어요.",
  "example_zh": "打電話到醫院預約了。"
 },
 {
  "id": "v_2009",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "접수하다",
  "pos": "動詞",
  "hanja": "接受",
  "meaning_zh": "掛號、受理",
  "example_ko": "먼저 일 층에서 접수하세요.",
  "example_zh": "請先在一樓掛號。"
 },
 {
  "id": "v_2010",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "환자",
  "pos": "名詞",
  "hanja": "患者",
  "meaning_zh": "病人、患者",
  "example_ko": "오늘 병원에 환자가 많아요.",
  "example_zh": "今天醫院病人很多。"
 },
 {
  "id": "v_2011",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "증상",
  "pos": "名詞",
  "hanja": "症狀",
  "meaning_zh": "症狀",
  "example_ko": "어떤 증상이 있어요?",
  "example_zh": "有什麼症狀？"
 },
 {
  "id": "v_2012",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "감기",
  "pos": "名詞",
  "hanja": "感氣",
  "meaning_zh": "感冒",
  "example_ko": "감기에 걸려서 학교에 못 갔어요.",
  "example_zh": "感冒了，所以沒辦法去學校。"
 },
 {
  "id": "v_2013",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "열",
  "pos": "名詞",
  "hanja": "熱",
  "meaning_zh": "發燒、熱度",
  "example_ko": "어제부터 열이 나요.",
  "example_zh": "從昨天開始發燒。"
 },
 {
  "id": "v_2014",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "기침",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "咳嗽",
  "example_ko": "밤에 기침을 많이 해요.",
  "example_zh": "晚上咳得很厲害。"
 },
 {
  "id": "v_2015",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "콧물",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "鼻水",
  "example_ko": "콧물이 계속 나요.",
  "example_zh": "一直流鼻水。"
 },
 {
  "id": "v_2016",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "두통",
  "pos": "名詞",
  "hanja": "頭痛",
  "meaning_zh": "頭痛",
  "example_ko": "두통이 심해서 일찍 잤어요.",
  "example_zh": "頭痛得很厲害，所以早早就睡了。"
 },
 {
  "id": "v_2017",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "복통",
  "pos": "名詞",
  "hanja": "腹痛",
  "meaning_zh": "腹痛、肚子痛",
  "example_ko": "점심을 먹고 복통이 생겼어요.",
  "example_zh": "吃完午餐開始肚子痛。"
 },
 {
  "id": "v_2018",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "배탈",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "吃壞肚子、腸胃不適",
  "example_ko": "찬 음식을 많이 먹어서 배탈이 났어요.",
  "example_zh": "吃了太多冰冷的食物，吃壞肚子了。"
 },
 {
  "id": "v_2019",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "설사",
  "pos": "名詞",
  "hanja": "泄瀉",
  "meaning_zh": "腹瀉、拉肚子",
  "example_ko": "설사를 해서 화장실에 자주 가요.",
  "example_zh": "拉肚子，所以常常跑廁所。"
 },
 {
  "id": "v_2020",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "어지럽다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "頭暈",
  "example_ko": "갑자기 일어나서 어지러워요.",
  "example_zh": "突然站起來，頭好暈。"
 },
 {
  "id": "v_2021",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "토하다",
  "pos": "動詞",
  "hanja": "吐",
  "meaning_zh": "吐、嘔吐",
  "example_ko": "버스에서 토할 것 같아요.",
  "example_zh": "在公車上好像快吐了。"
 },
 {
  "id": "v_2022",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "다치다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "受傷",
  "example_ko": "축구를 하다가 다리를 다쳤어요.",
  "example_zh": "踢足球的時候腿受傷了。"
 },
 {
  "id": "v_2023",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "상처",
  "pos": "名詞",
  "hanja": "傷處",
  "meaning_zh": "傷口",
  "example_ko": "상처에 약을 발라요.",
  "example_zh": "在傷口上擦藥。"
 },
 {
  "id": "v_2024",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "붓다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "腫",
  "example_ko": "발목이 많이 부었어요.",
  "example_zh": "腳踝腫得很厲害。"
 },
 {
  "id": "v_2025",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "가렵다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "癢",
  "example_ko": "모기에 물려서 너무 가려워요.",
  "example_zh": "被蚊子咬了，好癢。"
 },
 {
  "id": "v_2026",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "검사",
  "pos": "名詞",
  "hanja": "檢査",
  "meaning_zh": "檢查",
  "example_ko": "피 검사를 받았어요.",
  "example_zh": "做了抽血檢查。"
 },
 {
  "id": "v_2027",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "진찰하다",
  "pos": "動詞",
  "hanja": "診察",
  "meaning_zh": "看診、診察",
  "example_ko": "의사 선생님이 진찰해 주셨어요.",
  "example_zh": "醫生幫我看了診。"
 },
 {
  "id": "v_2028",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "주사",
  "pos": "名詞",
  "hanja": "注射",
  "meaning_zh": "打針、注射",
  "example_ko": "주사가 무서워요.",
  "example_zh": "我怕打針。"
 },
 {
  "id": "v_2029",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "입원하다",
  "pos": "動詞",
  "hanja": "入院",
  "meaning_zh": "住院",
  "example_ko": "할머니가 병원에 입원하셨어요.",
  "example_zh": "奶奶住院了。"
 },
 {
  "id": "v_2030",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "퇴원하다",
  "pos": "動詞",
  "hanja": "退院",
  "meaning_zh": "出院",
  "example_ko": "다음 주에 퇴원할 수 있어요.",
  "example_zh": "下週可以出院。"
 },
 {
  "id": "v_2031",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "수술",
  "pos": "名詞",
  "hanja": "手術",
  "meaning_zh": "手術",
  "example_ko": "수술이 잘 끝났어요.",
  "example_zh": "手術順利結束了。"
 },
 {
  "id": "v_2032",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "낫다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "（病）好、痊癒",
  "example_ko": "약을 먹고 감기가 다 나았어요.",
  "example_zh": "吃了藥，感冒都好了。"
 },
 {
  "id": "v_2033",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "건강하다",
  "pos": "形容詞",
  "hanja": "健康",
  "meaning_zh": "健康",
  "example_ko": "할아버지는 아직 건강하세요.",
  "example_zh": "爺爺還很健康。"
 },
 {
  "id": "v_2034",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "몸살",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "全身痠痛（累到生病）",
  "example_ko": "일이 많아서 몸살이 났어요.",
  "example_zh": "工作太多，累到全身痠痛。"
 },
 {
  "id": "v_2035",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "독감",
  "pos": "名詞",
  "hanja": "毒感",
  "meaning_zh": "流感",
  "example_ko": "독감 때문에 일주일 동안 쉬었어요.",
  "example_zh": "因為流感休息了一個星期。"
 },
 {
  "id": "v_2036",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "체온",
  "pos": "名詞",
  "hanja": "體溫",
  "meaning_zh": "體溫",
  "example_ko": "먼저 체온을 재 볼게요.",
  "example_zh": "先量一下體溫。"
 },
 {
  "id": "v_2037",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "응급실",
  "pos": "名詞",
  "hanja": "應急室",
  "meaning_zh": "急診室",
  "example_ko": "밤에 배가 너무 아파서 응급실에 갔어요.",
  "example_zh": "晚上肚子太痛，去了急診室。"
 },
 {
  "id": "v_2038",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "word": "구급차",
  "pos": "名詞",
  "hanja": "救急車",
  "meaning_zh": "救護車",
  "example_ko": "구급차를 불러 주세요!",
  "example_zh": "請叫救護車！"
 },
 {
  "id": "v_2039",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "약",
  "pos": "名詞",
  "hanja": "藥",
  "meaning_zh": "藥",
  "example_ko": "이 약은 하루에 세 번 드세요.",
  "example_zh": "這個藥一天吃三次。"
 },
 {
  "id": "v_2040",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "약사",
  "pos": "名詞",
  "hanja": "藥師",
  "meaning_zh": "藥師",
  "example_ko": "약사에게 물어보세요.",
  "example_zh": "請問藥師。"
 },
 {
  "id": "v_2041",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "처방전",
  "pos": "名詞",
  "hanja": "處方箋",
  "meaning_zh": "處方箋",
  "example_ko": "처방전을 약국에 가져가세요.",
  "example_zh": "請把處方箋拿到藥局。"
 },
 {
  "id": "v_2042",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "감기약",
  "pos": "名詞",
  "hanja": "感氣藥",
  "meaning_zh": "感冒藥",
  "example_ko": "감기약을 먹으면 졸려요.",
  "example_zh": "吃了感冒藥會想睡覺。"
 },
 {
  "id": "v_2043",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "소화제",
  "pos": "名詞",
  "hanja": "消化劑",
  "meaning_zh": "胃腸藥、消化藥",
  "example_ko": "많이 먹어서 소화제를 먹었어요.",
  "example_zh": "吃太多了，所以吃了胃腸藥。"
 },
 {
  "id": "v_2044",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "진통제",
  "pos": "名詞",
  "hanja": "鎭痛劑",
  "meaning_zh": "止痛藥",
  "example_ko": "머리가 아파서 진통제를 먹었어요.",
  "example_zh": "頭痛，所以吃了止痛藥。"
 },
 {
  "id": "v_2045",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "해열제",
  "pos": "名詞",
  "hanja": "解熱劑",
  "meaning_zh": "退燒藥",
  "example_ko": "열이 나면 해열제를 드세요.",
  "example_zh": "發燒的話請吃退燒藥。"
 },
 {
  "id": "v_2046",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "연고",
  "pos": "名詞",
  "hanja": "軟膏",
  "meaning_zh": "藥膏",
  "example_ko": "상처에 연고를 바르세요.",
  "example_zh": "請在傷口上擦藥膏。"
 },
 {
  "id": "v_2047",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "파스",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "痠痛貼布",
  "example_ko": "어깨에 파스를 붙였어요.",
  "example_zh": "在肩膀上貼了痠痛貼布。"
 },
 {
  "id": "v_2048",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "밴드",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "OK 繃",
  "example_ko": "손가락에 밴드를 붙여요.",
  "example_zh": "在手指上貼 OK 繃。"
 },
 {
  "id": "v_2049",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "알약",
  "pos": "名詞",
  "hanja": "藥",
  "meaning_zh": "藥丸、藥片",
  "example_ko": "알약을 삼키기가 힘들어요.",
  "example_zh": "藥丸很難吞。"
 },
 {
  "id": "v_2050",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "가루약",
  "pos": "名詞",
  "hanja": "藥",
  "meaning_zh": "藥粉",
  "example_ko": "아이는 가루약을 먹어요.",
  "example_zh": "小孩吃藥粉。"
 },
 {
  "id": "v_2051",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "물약",
  "pos": "名詞",
  "hanja": "藥",
  "meaning_zh": "藥水",
  "example_ko": "이 물약은 맛이 달아요.",
  "example_zh": "這個藥水味道甜甜的。"
 },
 {
  "id": "v_2052",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "비타민",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "維他命",
  "example_ko": "매일 아침 비타민을 먹어요.",
  "example_zh": "每天早上吃維他命。"
 },
 {
  "id": "v_2053",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "영양제",
  "pos": "名詞",
  "hanja": "營養劑",
  "meaning_zh": "營養補充品、保健食品",
  "example_ko": "어머니께 영양제를 사 드렸어요.",
  "example_zh": "買了保健食品給媽媽。"
 },
 {
  "id": "v_2054",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "부작용",
  "pos": "名詞",
  "hanja": "副作用",
  "meaning_zh": "副作用",
  "example_ko": "이 약은 부작용이 있어요?",
  "example_zh": "這個藥有副作用嗎？"
 },
 {
  "id": "v_2055",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "식후",
  "pos": "名詞",
  "hanja": "食後",
  "meaning_zh": "飯後",
  "example_ko": "약은 식후 삼십 분에 드세요.",
  "example_zh": "藥請在飯後三十分鐘吃。"
 },
 {
  "id": "v_2056",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "식전",
  "pos": "名詞",
  "hanja": "食前",
  "meaning_zh": "飯前",
  "example_ko": "이 약은 식전에 먹어야 해요.",
  "example_zh": "這個藥要在飯前吃。"
 },
 {
  "id": "v_2057",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "복용하다",
  "pos": "動詞",
  "hanja": "服用",
  "meaning_zh": "服用（藥）",
  "example_ko": "하루에 두 번 복용하세요.",
  "example_zh": "請一天服用兩次。"
 },
 {
  "id": "v_2058",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "바르다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "擦、塗",
  "example_ko": "얼굴에 크림을 발라요.",
  "example_zh": "在臉上擦乳霜。"
 },
 {
  "id": "v_2059",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "붙이다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "貼",
  "example_ko": "편지에 우표를 붙였어요.",
  "example_zh": "在信上貼了郵票。"
 },
 {
  "id": "v_2060",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "쉬다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "休息",
  "example_ko": "주말에는 집에서 쉬어요.",
  "example_zh": "週末在家休息。"
 },
 {
  "id": "v_2061",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "휴식",
  "pos": "名詞",
  "hanja": "休息",
  "meaning_zh": "休養、休息（名詞）",
  "example_ko": "충분한 휴식이 필요해요.",
  "example_zh": "需要充分的休養。"
 },
 {
  "id": "v_2062",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "습관",
  "pos": "名詞",
  "hanja": "習慣",
  "meaning_zh": "習慣",
  "example_ko": "좋은 습관을 만들고 싶어요.",
  "example_zh": "我想養成好習慣。"
 },
 {
  "id": "v_2063",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "규칙적",
  "pos": "名詞",
  "hanja": "規則的",
  "meaning_zh": "規律的",
  "example_ko": "규칙적으로 운동하세요.",
  "example_zh": "請規律地運動。"
 },
 {
  "id": "v_2064",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "수면",
  "pos": "名詞",
  "hanja": "睡眠",
  "meaning_zh": "睡眠",
  "example_ko": "수면 시간이 부족해요.",
  "example_zh": "睡眠時間不夠。"
 },
 {
  "id": "v_2065",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "영양",
  "pos": "名詞",
  "hanja": "營養",
  "meaning_zh": "營養",
  "example_ko": "영양이 많은 음식을 드세요.",
  "example_zh": "請吃營養豐富的食物。"
 },
 {
  "id": "v_2066",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "스트레스",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "壓力",
  "example_ko": "요즘 스트레스를 많이 받아요.",
  "example_zh": "最近壓力很大。"
 },
 {
  "id": "v_2067",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "예방",
  "pos": "名詞",
  "hanja": "豫防",
  "meaning_zh": "預防",
  "example_ko": "손을 자주 씻는 것이 감기 예방에 좋아요.",
  "example_zh": "常洗手對預防感冒很好。"
 },
 {
  "id": "v_2068",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "마스크",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "口罩",
  "example_ko": "감기에 걸리면 마스크를 쓰세요.",
  "example_zh": "感冒的話請戴口罩。"
 },
 {
  "id": "v_2069",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "체중",
  "pos": "名詞",
  "hanja": "體重",
  "meaning_zh": "體重",
  "example_ko": "요즘 체중이 늘었어요.",
  "example_zh": "最近體重增加了。"
 },
 {
  "id": "v_2070",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "줄이다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "減少、縮小",
  "example_ko": "커피를 줄이려고 해요.",
  "example_zh": "我打算少喝咖啡。"
 },
 {
  "id": "v_2071",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "늘리다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "增加、延長",
  "example_ko": "운동 시간을 늘렸어요.",
  "example_zh": "增加了運動時間。"
 },
 {
  "id": "v_2072",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "조심하다",
  "pos": "動詞",
  "hanja": "操心",
  "meaning_zh": "小心、注意",
  "example_ko": "감기 조심하세요.",
  "example_zh": "小心別感冒了。"
 },
 {
  "id": "v_2073",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "챙기다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "照顧、記得帶",
  "example_ko": "아침을 꼭 챙겨 드세요.",
  "example_zh": "早餐一定要記得吃。"
 },
 {
  "id": "v_2074",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "건강검진",
  "pos": "名詞",
  "hanja": "健康檢診",
  "meaning_zh": "健康檢查",
  "example_ko": "일 년에 한 번 건강검진을 받아요.",
  "example_zh": "一年做一次健康檢查。"
 },
 {
  "id": "v_2075",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "효과",
  "pos": "名詞",
  "hanja": "效果",
  "meaning_zh": "效果",
  "example_ko": "이 약은 효과가 좋아요.",
  "example_zh": "這個藥效果很好。"
 },
 {
  "id": "v_2076",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "word": "알레르기",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "過敏",
  "example_ko": "저는 땅콩 알레르기가 있어요.",
  "example_zh": "我對花生過敏。"
 },
 {
  "id": "v_2077",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "통장",
  "pos": "名詞",
  "hanja": "通帳",
  "meaning_zh": "存摺",
  "example_ko": "은행에서 통장을 만들었어요.",
  "example_zh": "在銀行辦了存摺。"
 },
 {
  "id": "v_2078",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "계좌",
  "pos": "名詞",
  "hanja": "計座",
  "meaning_zh": "帳戶",
  "example_ko": "계좌 번호를 알려 주세요.",
  "example_zh": "請告訴我帳號。"
 },
 {
  "id": "v_2079",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "현금카드",
  "pos": "名詞",
  "hanja": "現金",
  "meaning_zh": "提款卡",
  "example_ko": "현금카드를 잃어버렸어요.",
  "example_zh": "提款卡弄丟了。"
 },
 {
  "id": "v_2080",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "체크카드",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "簽帳金融卡",
  "example_ko": "저는 체크카드를 자주 써요.",
  "example_zh": "我常用簽帳金融卡。"
 },
 {
  "id": "v_2081",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "신용카드",
  "pos": "名詞",
  "hanja": "信用",
  "meaning_zh": "信用卡",
  "example_ko": "신용카드로 계산해도 돼요?",
  "example_zh": "可以用信用卡結帳嗎？"
 },
 {
  "id": "v_2082",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "비밀번호",
  "pos": "名詞",
  "hanja": "祕密番號",
  "meaning_zh": "密碼",
  "example_ko": "비밀번호 네 자리를 누르세요.",
  "example_zh": "請按四位數密碼。"
 },
 {
  "id": "v_2083",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "신분증",
  "pos": "名詞",
  "hanja": "身分證",
  "meaning_zh": "身分證件",
  "example_ko": "신분증을 보여 주세요.",
  "example_zh": "請出示身分證件。"
 },
 {
  "id": "v_2084",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "외국인등록증",
  "pos": "名詞",
  "hanja": "外國人登錄證",
  "meaning_zh": "外國人登錄證",
  "example_ko": "외국인등록증이 있어야 통장을 만들 수 있어요.",
  "example_zh": "要有外國人登錄證才能辦存摺。"
 },
 {
  "id": "v_2085",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "도장",
  "pos": "名詞",
  "hanja": "圖章",
  "meaning_zh": "印章",
  "example_ko": "도장 대신 서명해도 돼요.",
  "example_zh": "可以用簽名代替印章。"
 },
 {
  "id": "v_2086",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "서명",
  "pos": "名詞",
  "hanja": "署名",
  "meaning_zh": "簽名",
  "example_ko": "여기에 서명해 주세요.",
  "example_zh": "請在這裡簽名。"
 },
 {
  "id": "v_2087",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "환전",
  "pos": "名詞",
  "hanja": "換錢",
  "meaning_zh": "換錢、換匯",
  "example_ko": "공항에서 환전했어요.",
  "example_zh": "在機場換了錢。"
 },
 {
  "id": "v_2088",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "환율",
  "pos": "名詞",
  "hanja": "換率",
  "meaning_zh": "匯率",
  "example_ko": "오늘 환율이 어때요?",
  "example_zh": "今天匯率怎麼樣？"
 },
 {
  "id": "v_2089",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "송금",
  "pos": "名詞",
  "hanja": "送金",
  "meaning_zh": "匯款",
  "example_ko": "대만으로 송금하고 싶어요.",
  "example_zh": "我想匯款到台灣。"
 },
 {
  "id": "v_2090",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "입금",
  "pos": "名詞",
  "hanja": "入金",
  "meaning_zh": "存款、入帳",
  "example_ko": "월급이 입금됐어요.",
  "example_zh": "薪水入帳了。"
 },
 {
  "id": "v_2091",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "출금",
  "pos": "名詞",
  "hanja": "出金",
  "meaning_zh": "提款",
  "example_ko": "출금은 기계에서 하세요.",
  "example_zh": "提款請用機器。"
 },
 {
  "id": "v_2092",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "이체",
  "pos": "名詞",
  "hanja": "移替",
  "meaning_zh": "轉帳",
  "example_ko": "휴대폰으로 이체했어요.",
  "example_zh": "用手機轉帳了。"
 },
 {
  "id": "v_2093",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "수수료",
  "pos": "名詞",
  "hanja": "手數料",
  "meaning_zh": "手續費",
  "example_ko": "수수료가 얼마예요?",
  "example_zh": "手續費多少？"
 },
 {
  "id": "v_2094",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "잔액",
  "pos": "名詞",
  "hanja": "殘額",
  "meaning_zh": "餘額",
  "example_ko": "통장 잔액을 확인했어요.",
  "example_zh": "確認了存摺餘額。"
 },
 {
  "id": "v_2095",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "이자",
  "pos": "名詞",
  "hanja": "利子",
  "meaning_zh": "利息",
  "example_ko": "이 통장은 이자가 높아요.",
  "example_zh": "這個帳戶利息很高。"
 },
 {
  "id": "v_2096",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "저금하다",
  "pos": "動詞",
  "hanja": "貯金",
  "meaning_zh": "存錢",
  "example_ko": "매달 십만 원씩 저금해요.",
  "example_zh": "每個月存十萬韓元。"
 },
 {
  "id": "v_2097",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "뽑다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "抽、提（錢）、拔",
  "example_ko": "현금인출기에서 돈을 뽑았어요.",
  "example_zh": "在提款機領了錢。"
 },
 {
  "id": "v_2098",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "현금인출기",
  "pos": "名詞",
  "hanja": "現金引出機",
  "meaning_zh": "提款機（ATM）",
  "example_ko": "현금인출기가 어디에 있어요?",
  "example_zh": "提款機在哪裡？"
 },
 {
  "id": "v_2099",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "번호표",
  "pos": "名詞",
  "hanja": "番號票",
  "meaning_zh": "號碼牌",
  "example_ko": "먼저 번호표를 뽑으세요.",
  "example_zh": "請先抽號碼牌。"
 },
 {
  "id": "v_2100",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "창구",
  "pos": "名詞",
  "hanja": "窓口",
  "meaning_zh": "窗口、櫃檯",
  "example_ko": "삼 번 창구로 오세요.",
  "example_zh": "請到三號窗口。"
 },
 {
  "id": "v_2101",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "은행원",
  "pos": "名詞",
  "hanja": "銀行員",
  "meaning_zh": "銀行行員",
  "example_ko": "은행원이 친절하게 설명해 줬어요.",
  "example_zh": "行員很親切地說明了。"
 },
 {
  "id": "v_2102",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "개설하다",
  "pos": "動詞",
  "hanja": "開設",
  "meaning_zh": "開設（帳戶）",
  "example_ko": "계좌를 개설하고 싶어요.",
  "example_zh": "我想開戶。"
 },
 {
  "id": "v_2103",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "신청서",
  "pos": "名詞",
  "hanja": "申請書",
  "meaning_zh": "申請書",
  "example_ko": "이 신청서를 작성해 주세요.",
  "example_zh": "請填寫這張申請書。"
 },
 {
  "id": "v_2104",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "작성하다",
  "pos": "動詞",
  "hanja": "作成",
  "meaning_zh": "填寫、寫",
  "example_ko": "이름과 주소를 작성하세요.",
  "example_zh": "請填寫姓名和地址。"
 },
 {
  "id": "v_2105",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "확인하다",
  "pos": "動詞",
  "hanja": "確認",
  "meaning_zh": "確認",
  "example_ko": "금액을 다시 확인하세요.",
  "example_zh": "請再確認一次金額。"
 },
 {
  "id": "v_2106",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "엔화",
  "pos": "名詞",
  "hanja": "円貨",
  "meaning_zh": "日圓",
  "example_ko": "엔화로 바꿔 주세요.",
  "example_zh": "請幫我換成日圓。"
 },
 {
  "id": "v_2107",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "외화",
  "pos": "名詞",
  "hanja": "外貨",
  "meaning_zh": "外幣",
  "example_ko": "외화 통장을 만들었어요.",
  "example_zh": "開了外幣帳戶。"
 },
 {
  "id": "v_2108",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "지점",
  "pos": "名詞",
  "hanja": "支店",
  "meaning_zh": "分行、分店",
  "example_ko": "가까운 지점을 찾아 주세요.",
  "example_zh": "請幫我找最近的分行。"
 },
 {
  "id": "v_2109",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "영업시간",
  "pos": "名詞",
  "hanja": "營業時間",
  "meaning_zh": "營業時間",
  "example_ko": "은행 영업시간은 네 시까지예요.",
  "example_zh": "銀行營業時間到四點。"
 },
 {
  "id": "v_2110",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "대출",
  "pos": "名詞",
  "hanja": "貸出",
  "meaning_zh": "貸款",
  "example_ko": "집을 사려고 대출을 받았어요.",
  "example_zh": "為了買房子貸了款。"
 },
 {
  "id": "v_2111",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "금액",
  "pos": "名詞",
  "hanja": "金額",
  "meaning_zh": "金額",
  "example_ko": "보낼 금액을 입력하세요.",
  "example_zh": "請輸入要匯的金額。"
 },
 {
  "id": "v_2112",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "입력하다",
  "pos": "動詞",
  "hanja": "入力",
  "meaning_zh": "輸入",
  "example_ko": "비밀번호를 입력해 주세요.",
  "example_zh": "請輸入密碼。"
 },
 {
  "id": "v_2113",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "누르다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "按、壓",
  "example_ko": "확인 버튼을 누르세요.",
  "example_zh": "請按確認鍵。"
 },
 {
  "id": "v_2114",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "word": "모으다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "收集、存（錢）",
  "example_ko": "여행 가려고 돈을 모으고 있어요.",
  "example_zh": "為了去旅行正在存錢。"
 },
 {
  "id": "v_2115",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "편지",
  "pos": "名詞",
  "hanja": "便紙",
  "meaning_zh": "信",
  "example_ko": "친구에게 편지를 썼어요.",
  "example_zh": "寫了信給朋友。"
 },
 {
  "id": "v_2116",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "엽서",
  "pos": "名詞",
  "hanja": "葉書",
  "meaning_zh": "明信片",
  "example_ko": "여행지에서 엽서를 보냈어요.",
  "example_zh": "在旅遊地寄了明信片。"
 },
 {
  "id": "v_2117",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "소포",
  "pos": "名詞",
  "hanja": "小包",
  "meaning_zh": "包裹（郵局）",
  "example_ko": "어머니께 소포를 보냈어요.",
  "example_zh": "寄了包裹給媽媽。"
 },
 {
  "id": "v_2118",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "택배",
  "pos": "名詞",
  "hanja": "宅配",
  "meaning_zh": "宅配、快遞",
  "example_ko": "택배가 도착했어요.",
  "example_zh": "宅配到了。"
 },
 {
  "id": "v_2119",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "우표",
  "pos": "名詞",
  "hanja": "郵票",
  "meaning_zh": "郵票",
  "example_ko": "우표를 몇 장 사야 해요?",
  "example_zh": "要買幾張郵票？"
 },
 {
  "id": "v_2120",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "주소",
  "pos": "名詞",
  "hanja": "住所",
  "meaning_zh": "地址",
  "example_ko": "받는 사람 주소를 써 주세요.",
  "example_zh": "請寫收件人地址。"
 },
 {
  "id": "v_2121",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "우편번호",
  "pos": "名詞",
  "hanja": "郵便番號",
  "meaning_zh": "郵遞區號",
  "example_ko": "우편번호를 모르겠어요.",
  "example_zh": "我不知道郵遞區號。"
 },
 {
  "id": "v_2122",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "등기",
  "pos": "名詞",
  "hanja": "登記",
  "meaning_zh": "掛號（郵件）",
  "example_ko": "중요한 서류는 등기로 보내세요.",
  "example_zh": "重要文件請用掛號寄。"
 },
 {
  "id": "v_2123",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "국제우편",
  "pos": "名詞",
  "hanja": "國際郵便",
  "meaning_zh": "國際郵件",
  "example_ko": "대만으로 국제우편을 보내려고 해요.",
  "example_zh": "我想寄國際郵件到台灣。"
 },
 {
  "id": "v_2124",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "항공편",
  "pos": "名詞",
  "hanja": "航空便",
  "meaning_zh": "航空（郵件）、班機",
  "example_ko": "항공편으로 보내면 빨라요.",
  "example_zh": "用航空寄比較快。"
 },
 {
  "id": "v_2125",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "배편",
  "pos": "名詞",
  "hanja": "便",
  "meaning_zh": "船運",
  "example_ko": "배편은 싸지만 오래 걸려요.",
  "example_zh": "船運便宜但是要很久。"
 },
 {
  "id": "v_2126",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "무게",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "重量",
  "example_ko": "소포 무게가 얼마예요?",
  "example_zh": "包裹重量多少？"
 },
 {
  "id": "v_2127",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "저울",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "秤",
  "example_ko": "저울에 올려 주세요.",
  "example_zh": "請放到秤上。"
 },
 {
  "id": "v_2128",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "박스",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "紙箱",
  "example_ko": "큰 박스가 필요해요.",
  "example_zh": "需要大紙箱。"
 },
 {
  "id": "v_2129",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "포장하다",
  "pos": "動詞",
  "hanja": "包裝",
  "meaning_zh": "包裝",
  "example_ko": "선물을 예쁘게 포장했어요.",
  "example_zh": "把禮物包得很漂亮。"
 },
 {
  "id": "v_2130",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "테이프",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "膠帶",
  "example_ko": "박스에 테이프를 붙였어요.",
  "example_zh": "在紙箱上貼了膠帶。"
 },
 {
  "id": "v_2131",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "깨지다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "破、碎",
  "example_ko": "컵이 깨졌어요.",
  "example_zh": "杯子破了。"
 },
 {
  "id": "v_2132",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "배송",
  "pos": "名詞",
  "hanja": "配送",
  "meaning_zh": "配送、運送",
  "example_ko": "배송은 이틀 걸려요.",
  "example_zh": "配送要兩天。"
 },
 {
  "id": "v_2133",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "배달",
  "pos": "名詞",
  "hanja": "配達",
  "meaning_zh": "外送、送貨",
  "example_ko": "치킨을 배달시켰어요.",
  "example_zh": "叫了炸雞外送。"
 },
 {
  "id": "v_2134",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "요금",
  "pos": "名詞",
  "hanja": "料金",
  "meaning_zh": "費用",
  "example_ko": "택배 요금은 오천 원이에요.",
  "example_zh": "宅配費用是五千韓元。"
 },
 {
  "id": "v_2135",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "특급",
  "pos": "名詞",
  "hanja": "特急",
  "meaning_zh": "特快（郵件）",
  "example_ko": "특급으로 보내면 내일 도착해요.",
  "example_zh": "用特快寄的話明天到。"
 },
 {
  "id": "v_2136",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "일반",
  "pos": "名詞",
  "hanja": "一般",
  "meaning_zh": "一般、普通",
  "example_ko": "일반 우편으로 보내 주세요.",
  "example_zh": "請用普通郵件寄。"
 },
 {
  "id": "v_2137",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "부치다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "寄",
  "example_ko": "고향에 짐을 부쳤어요.",
  "example_zh": "把行李寄回老家了。"
 },
 {
  "id": "v_2138",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "반송",
  "pos": "名詞",
  "hanja": "返送",
  "meaning_zh": "退回（郵件）",
  "example_ko": "주소가 틀려서 반송됐어요.",
  "example_zh": "地址寫錯，被退回了。"
 },
 {
  "id": "v_2139",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "파손",
  "pos": "名詞",
  "hanja": "破損",
  "meaning_zh": "破損",
  "example_ko": "파손 주의!",
  "example_zh": "小心易碎！"
 },
 {
  "id": "v_2140",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "보관하다",
  "pos": "動詞",
  "hanja": "保管",
  "meaning_zh": "保管、存放",
  "example_ko": "택배를 경비실에 보관했어요.",
  "example_zh": "把宅配放在警衛室保管。"
 },
 {
  "id": "v_2141",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "경비실",
  "pos": "名詞",
  "hanja": "警備室",
  "meaning_zh": "警衛室",
  "example_ko": "택배는 경비실에서 찾으세요.",
  "example_zh": "宅配請到警衛室領取。"
 },
 {
  "id": "v_2142",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "직접",
  "pos": "副詞",
  "hanja": "直接",
  "meaning_zh": "親自、直接",
  "example_ko": "제가 직접 갈게요.",
  "example_zh": "我親自去。"
 },
 {
  "id": "v_2143",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "부재중",
  "pos": "名詞",
  "hanja": "不在中",
  "meaning_zh": "不在（家）",
  "example_ko": "부재중이라서 택배를 못 받았어요.",
  "example_zh": "因為不在家，沒收到宅配。"
 },
 {
  "id": "v_2144",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "송장",
  "pos": "名詞",
  "hanja": "送狀",
  "meaning_zh": "託運單",
  "example_ko": "송장 번호로 조회할 수 있어요.",
  "example_zh": "可以用託運單號查詢。"
 },
 {
  "id": "v_2145",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "조회하다",
  "pos": "動詞",
  "hanja": "照會",
  "meaning_zh": "查詢",
  "example_ko": "배송 상태를 조회해 보세요.",
  "example_zh": "請查詢一下配送狀態。"
 },
 {
  "id": "v_2146",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "내용물",
  "pos": "名詞",
  "hanja": "內容物",
  "meaning_zh": "內容物",
  "example_ko": "내용물이 뭐예요?",
  "example_zh": "內容物是什麼？"
 },
 {
  "id": "v_2147",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "크기",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "大小、尺寸",
  "example_ko": "박스 크기를 재 주세요.",
  "example_zh": "請量一下紙箱大小。"
 },
 {
  "id": "v_2148",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "우편함",
  "pos": "名詞",
  "hanja": "郵便函",
  "meaning_zh": "信箱",
  "example_ko": "우편함에 편지가 있어요.",
  "example_zh": "信箱裡有信。"
 },
 {
  "id": "v_2149",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "우체부",
  "pos": "名詞",
  "hanja": "郵遞夫",
  "meaning_zh": "郵差",
  "example_ko": "우체부 아저씨가 편지를 가져왔어요.",
  "example_zh": "郵差叔叔送信來了。"
 },
 {
  "id": "v_2150",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "해외",
  "pos": "名詞",
  "hanja": "海外",
  "meaning_zh": "海外、國外",
  "example_ko": "해외로 택배를 보내고 싶어요.",
  "example_zh": "我想寄宅配到國外。"
 },
 {
  "id": "v_2151",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "무료",
  "pos": "名詞",
  "hanja": "無料",
  "meaning_zh": "免費",
  "example_ko": "배송비는 무료예요.",
  "example_zh": "運費免費。"
 },
 {
  "id": "v_2152",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "word": "유료",
  "pos": "名詞",
  "hanja": "有料",
  "meaning_zh": "付費",
  "example_ko": "주말 배송은 유료예요.",
  "example_zh": "週末配送要付費。"
 },
 {
  "id": "v_2153",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "미용실",
  "pos": "名詞",
  "hanja": "美容室",
  "meaning_zh": "美容院、髮廊",
  "example_ko": "주말에 미용실에 갔어요.",
  "example_zh": "週末去了美容院。"
 },
 {
  "id": "v_2154",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "미용사",
  "pos": "名詞",
  "hanja": "美容師",
  "meaning_zh": "美髮師",
  "example_ko": "미용사가 머리를 잘라 줬어요.",
  "example_zh": "美髮師幫我剪了頭髮。"
 },
 {
  "id": "v_2155",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "헤어스타일",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "髮型",
  "example_ko": "새 헤어스타일이 잘 어울려요.",
  "example_zh": "新髮型很適合你。"
 },
 {
  "id": "v_2156",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "자르다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "剪、切",
  "example_ko": "머리를 짧게 잘랐어요.",
  "example_zh": "把頭髮剪短了。"
 },
 {
  "id": "v_2157",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "파마",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "燙髮",
  "example_ko": "파마를 하고 싶어요.",
  "example_zh": "我想燙頭髮。"
 },
 {
  "id": "v_2158",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "염색",
  "pos": "名詞",
  "hanja": "染色",
  "meaning_zh": "染髮",
  "example_ko": "머리를 갈색으로 염색했어요.",
  "example_zh": "把頭髮染成咖啡色。"
 },
 {
  "id": "v_2159",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "커트",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "剪髮",
  "example_ko": "커트는 이만 원이에요.",
  "example_zh": "剪髮兩萬韓元。"
 },
 {
  "id": "v_2160",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "앞머리",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "瀏海",
  "example_ko": "앞머리를 조금만 잘라 주세요.",
  "example_zh": "瀏海請剪一點點就好。"
 },
 {
  "id": "v_2161",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "단발머리",
  "pos": "名詞",
  "hanja": "短髮",
  "meaning_zh": "（齊耳）短髮",
  "example_ko": "단발머리로 해 주세요.",
  "example_zh": "請幫我剪成短髮。"
 },
 {
  "id": "v_2162",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "생머리",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "直髮",
  "example_ko": "저는 생머리가 좋아요.",
  "example_zh": "我喜歡直髮。"
 },
 {
  "id": "v_2163",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "곱슬머리",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "捲髮、自然捲",
  "example_ko": "제 동생은 곱슬머리예요.",
  "example_zh": "我弟弟是自然捲。"
 },
 {
  "id": "v_2164",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "다듬다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "修剪、修整",
  "example_ko": "끝만 조금 다듬어 주세요.",
  "example_zh": "請只修一下髮尾。"
 },
 {
  "id": "v_2165",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "감다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "洗（頭髮）",
  "example_ko": "아침마다 머리를 감아요.",
  "example_zh": "每天早上洗頭。"
 },
 {
  "id": "v_2166",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "말리다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "弄乾、吹乾",
  "example_ko": "머리를 말리고 나갔어요.",
  "example_zh": "把頭髮吹乾才出門。"
 },
 {
  "id": "v_2167",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "드라이기",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "吹風機",
  "example_ko": "드라이기 좀 빌려 주세요.",
  "example_zh": "請借我吹風機。"
 },
 {
  "id": "v_2168",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "빗",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "梳子",
  "example_ko": "가방에 빗이 있어요.",
  "example_zh": "包包裡有梳子。"
 },
 {
  "id": "v_2169",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "빗다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "梳（頭髮）",
  "example_ko": "머리를 빗어 주세요.",
  "example_zh": "請幫我梳頭髮。"
 },
 {
  "id": "v_2170",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "묶다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "綁",
  "example_ko": "더워서 머리를 묶었어요.",
  "example_zh": "太熱了，所以把頭髮綁起來。"
 },
 {
  "id": "v_2171",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "풀다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "解開、放下",
  "example_ko": "머리를 풀면 더 예뻐요.",
  "example_zh": "頭髮放下來更漂亮。"
 },
 {
  "id": "v_2172",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "기르다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "留（頭髮）、養",
  "example_ko": "머리를 길게 기르고 있어요.",
  "example_zh": "我正在把頭髮留長。"
 },
 {
  "id": "v_2173",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "숱",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "髮量",
  "example_ko": "머리숱이 많아서 좀 쳐 주세요.",
  "example_zh": "髮量很多，請幫我打薄一點。"
 },
 {
  "id": "v_2174",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "가르마",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "頭髮分線",
  "example_ko": "가르마를 오른쪽으로 타 주세요.",
  "example_zh": "請幫我往右邊分線。"
 },
 {
  "id": "v_2175",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "길이",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "長度",
  "example_ko": "이 길이로 잘라 주세요.",
  "example_zh": "請剪到這個長度。"
 },
 {
  "id": "v_2176",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "어울리다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "適合、相配",
  "example_ko": "이 색깔이 저한테 어울려요?",
  "example_zh": "這個顏色適合我嗎？"
 },
 {
  "id": "v_2177",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "손질",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "整理、打理",
  "example_ko": "이 머리는 손질하기 쉬워요.",
  "example_zh": "這個髮型很好整理。"
 },
 {
  "id": "v_2178",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "샴푸",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "洗髮精",
  "example_ko": "샴푸가 다 떨어졌어요.",
  "example_zh": "洗髮精用完了。"
 },
 {
  "id": "v_2179",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "린스",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "潤髮乳",
  "example_ko": "샴푸 후에 린스를 해요.",
  "example_zh": "洗完頭後用潤髮乳。"
 },
 {
  "id": "v_2180",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "왁스",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "髮蠟",
  "example_ko": "왁스를 조금만 발라 주세요.",
  "example_zh": "請幫我抹一點髮蠟就好。"
 },
 {
  "id": "v_2181",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "고데기",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "電棒、離子夾",
  "example_ko": "고데기로 머리를 말았어요.",
  "example_zh": "用電棒捲了頭髮。"
 },
 {
  "id": "v_2182",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "유행",
  "pos": "名詞",
  "hanja": "流行",
  "meaning_zh": "流行",
  "example_ko": "요즘 이 머리가 유행이에요.",
  "example_zh": "最近流行這個髮型。"
 },
 {
  "id": "v_2183",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "스타일",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "風格、樣式",
  "example_ko": "제 스타일이 아니에요.",
  "example_zh": "不是我的風格。"
 },
 {
  "id": "v_2184",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "남기다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "留下",
  "example_ko": "앞머리는 길게 남겨 주세요.",
  "example_zh": "瀏海請留長一點。"
 },
 {
  "id": "v_2185",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "머릿결",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "髮質",
  "example_ko": "염색을 많이 해서 머릿결이 안 좋아요.",
  "example_zh": "染了很多次，髮質不太好。"
 },
 {
  "id": "v_2186",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "상하다",
  "pos": "動詞",
  "hanja": "傷",
  "meaning_zh": "受損、（食物）壞掉",
  "example_ko": "파마를 해서 머리가 상했어요.",
  "example_zh": "燙了頭髮，頭髮受損了。"
 },
 {
  "id": "v_2187",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "탈모",
  "pos": "名詞",
  "hanja": "脫毛",
  "meaning_zh": "掉髮",
  "example_ko": "스트레스 때문에 탈모가 생겼어요.",
  "example_zh": "因為壓力開始掉髮。"
 },
 {
  "id": "v_2188",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "두피",
  "pos": "名詞",
  "hanja": "頭皮",
  "meaning_zh": "頭皮",
  "example_ko": "두피가 가려워요.",
  "example_zh": "頭皮很癢。"
 },
 {
  "id": "v_2189",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "뒷머리",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "後面的頭髮",
  "example_ko": "뒷머리는 짧게 해 주세요.",
  "example_zh": "後面的頭髮請剪短。"
 },
 {
  "id": "v_2190",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "word": "옆머리",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "兩側的頭髮",
  "example_ko": "옆머리를 귀 뒤로 넘겼어요.",
  "example_zh": "把兩側的頭髮撥到耳後。"
 },
 {
  "id": "v_2191",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "탈의실",
  "pos": "名詞",
  "hanja": "脫衣室",
  "meaning_zh": "試衣間",
  "example_ko": "탈의실에서 입어 보세요.",
  "example_zh": "請在試衣間試穿看看。"
 },
 {
  "id": "v_2192",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "치수",
  "pos": "名詞",
  "hanja": "寸數",
  "meaning_zh": "尺寸、尺碼",
  "example_ko": "제 치수를 잘 모르겠어요.",
  "example_zh": "我不太清楚自己的尺寸。"
 },
 {
  "id": "v_2193",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "헐렁하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "寬鬆、鬆垮",
  "example_ko": "바지가 너무 헐렁해요.",
  "example_zh": "褲子太鬆了。"
 },
 {
  "id": "v_2194",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "조이다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "緊、勒",
  "example_ko": "허리가 조여서 불편해요.",
  "example_zh": "腰太緊了，不舒服。"
 },
 {
  "id": "v_2195",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "교환하다",
  "pos": "動詞",
  "hanja": "交換",
  "meaning_zh": "換（貨）、交換",
  "example_ko": "다른 색으로 교환하고 싶어요.",
  "example_zh": "我想換別的顏色。"
 },
 {
  "id": "v_2196",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "환불하다",
  "pos": "動詞",
  "hanja": "還拂",
  "meaning_zh": "退款",
  "example_ko": "이 옷을 환불할 수 있어요?",
  "example_zh": "這件衣服可以退款嗎？"
 },
 {
  "id": "v_2197",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "반품",
  "pos": "名詞",
  "hanja": "返品",
  "meaning_zh": "退貨",
  "example_ko": "세일 상품은 반품이 안 돼요.",
  "example_zh": "特價商品不能退貨。"
 },
 {
  "id": "v_2198",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "계산하다",
  "pos": "動詞",
  "hanja": "計算",
  "meaning_zh": "結帳、計算",
  "example_ko": "저기에서 계산하세요.",
  "example_zh": "請在那邊結帳。"
 },
 {
  "id": "v_2199",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "결제하다",
  "pos": "動詞",
  "hanja": "決濟",
  "meaning_zh": "付款、結帳",
  "example_ko": "카드로 결제할게요.",
  "example_zh": "我用卡付款。"
 },
 {
  "id": "v_2200",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "일시불",
  "pos": "名詞",
  "hanja": "一時拂",
  "meaning_zh": "一次付清",
  "example_ko": "일시불로 해 주세요.",
  "example_zh": "請幫我一次付清。"
 },
 {
  "id": "v_2201",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "할부",
  "pos": "名詞",
  "hanja": "割賦",
  "meaning_zh": "分期付款",
  "example_ko": "삼 개월 할부로 샀어요.",
  "example_zh": "分三個月分期買的。"
 },
 {
  "id": "v_2202",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "현금영수증",
  "pos": "名詞",
  "hanja": "現金領收證",
  "meaning_zh": "現金收據（報稅用）",
  "example_ko": "현금영수증 해 드릴까요?",
  "example_zh": "需要開現金收據嗎？"
 },
 {
  "id": "v_2203",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "가격표",
  "pos": "名詞",
  "hanja": "價格表",
  "meaning_zh": "價格標籤",
  "example_ko": "가격표를 떼지 마세요.",
  "example_zh": "請不要把價格標籤撕掉。"
 },
 {
  "id": "v_2204",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "정가",
  "pos": "名詞",
  "hanja": "定價",
  "meaning_zh": "定價、原價",
  "example_ko": "정가는 오만 원이에요.",
  "example_zh": "原價是五萬韓元。"
 },
 {
  "id": "v_2205",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "품절",
  "pos": "名詞",
  "hanja": "品切",
  "meaning_zh": "售完、缺貨",
  "example_ko": "이 색은 품절이에요.",
  "example_zh": "這個顏色賣完了。"
 },
 {
  "id": "v_2206",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "재고",
  "pos": "名詞",
  "hanja": "在庫",
  "meaning_zh": "庫存",
  "example_ko": "재고가 있는지 확인해 볼게요.",
  "example_zh": "我確認一下有沒有庫存。"
 },
 {
  "id": "v_2207",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "신상품",
  "pos": "名詞",
  "hanja": "新商品",
  "meaning_zh": "新品",
  "example_ko": "이건 이번 주 신상품이에요.",
  "example_zh": "這是這週的新品。"
 },
 {
  "id": "v_2208",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "매장",
  "pos": "名詞",
  "hanja": "賣場",
  "meaning_zh": "門市、賣場",
  "example_ko": "다른 매장에도 있어요?",
  "example_zh": "其他門市也有嗎？"
 },
 {
  "id": "v_2209",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "직원",
  "pos": "名詞",
  "hanja": "職員",
  "meaning_zh": "員工、店員",
  "example_ko": "직원에게 물어보세요.",
  "example_zh": "請問店員。"
 },
 {
  "id": "v_2210",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "옷걸이",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "衣架",
  "example_ko": "옷을 옷걸이에 걸어 주세요.",
  "example_zh": "請把衣服掛在衣架上。"
 },
 {
  "id": "v_2211",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "소매",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "袖子",
  "example_ko": "소매가 좀 길어요.",
  "example_zh": "袖子有點長。"
 },
 {
  "id": "v_2212",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "단추",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "扣子、鈕扣",
  "example_ko": "단추가 하나 떨어졌어요.",
  "example_zh": "掉了一顆扣子。"
 },
 {
  "id": "v_2213",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "지퍼",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "拉鍊",
  "example_ko": "지퍼가 안 올라가요.",
  "example_zh": "拉鍊拉不上去。"
 },
 {
  "id": "v_2214",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "주머니",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "口袋",
  "example_ko": "주머니가 많아서 편해요.",
  "example_zh": "口袋很多，很方便。"
 },
 {
  "id": "v_2215",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "무늬",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "花紋、圖案",
  "example_ko": "무늬가 없는 셔츠가 좋아요.",
  "example_zh": "我喜歡沒有花紋的襯衫。"
 },
 {
  "id": "v_2216",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "꽃무늬",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "碎花圖案",
  "example_ko": "꽃무늬 원피스를 샀어요.",
  "example_zh": "買了碎花連身裙。"
 },
 {
  "id": "v_2217",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "면",
  "pos": "名詞",
  "hanja": "綿",
  "meaning_zh": "棉",
  "example_ko": "이 티셔츠는 면이라서 시원해요.",
  "example_zh": "這件 T 恤是棉的，很涼爽。"
 },
 {
  "id": "v_2218",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "소재",
  "pos": "名詞",
  "hanja": "素材",
  "meaning_zh": "材質",
  "example_ko": "소재가 부드러워요.",
  "example_zh": "材質很柔軟。"
 },
 {
  "id": "v_2219",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "디자인",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "款式、設計",
  "example_ko": "디자인이 예뻐요.",
  "example_zh": "款式很漂亮。"
 },
 {
  "id": "v_2220",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "수선",
  "pos": "名詞",
  "hanja": "修繕",
  "meaning_zh": "修改（衣服）",
  "example_ko": "바지 길이를 수선하고 싶어요.",
  "example_zh": "我想修改褲子的長度。"
 },
 {
  "id": "v_2221",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "늘어나다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "變鬆、伸長、增加",
  "example_ko": "빨래를 해서 옷이 늘어났어요.",
  "example_zh": "洗過之後衣服變鬆了。"
 },
 {
  "id": "v_2222",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "화려하다",
  "pos": "形容詞",
  "hanja": "華麗",
  "meaning_zh": "華麗、鮮豔",
  "example_ko": "이 옷은 너무 화려해요.",
  "example_zh": "這件衣服太花俏了。"
 },
 {
  "id": "v_2223",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "수수하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "樸素",
  "example_ko": "저는 수수한 옷을 좋아해요.",
  "example_zh": "我喜歡樸素的衣服。"
 },
 {
  "id": "v_2224",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "세련되다",
  "pos": "形容詞",
  "hanja": "洗練",
  "meaning_zh": "時髦、有品味",
  "example_ko": "그 코트 정말 세련됐어요.",
  "example_zh": "那件大衣真時髦。"
 },
 {
  "id": "v_2225",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "촌스럽다",
  "pos": "形容詞",
  "hanja": "村",
  "meaning_zh": "俗氣、土",
  "example_ko": "이 색은 좀 촌스러워요.",
  "example_zh": "這個顏色有點土。"
 },
 {
  "id": "v_2226",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "편안하다",
  "pos": "形容詞",
  "hanja": "便安",
  "meaning_zh": "舒適、安適",
  "example_ko": "이 신발은 아주 편안해요.",
  "example_zh": "這雙鞋非常舒適。"
 },
 {
  "id": "v_2227",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "쿠폰",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "優惠券",
  "example_ko": "이 쿠폰을 쓸 수 있어요?",
  "example_zh": "可以用這張優惠券嗎？"
 },
 {
  "id": "v_2228",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "word": "포인트",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "點數、積分",
  "example_ko": "포인트를 적립해 드릴까요?",
  "example_zh": "要幫您累積點數嗎？"
 },
 {
  "id": "v_2229",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "호텔",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "飯店、酒店",
  "example_ko": "시내에 있는 호텔에 묵었어요.",
  "example_zh": "住在市區的飯店。"
 },
 {
  "id": "v_2230",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "숙소",
  "pos": "名詞",
  "hanja": "宿所",
  "meaning_zh": "住處、住宿地點",
  "example_ko": "숙소는 역에서 가까워요.",
  "example_zh": "住的地方離車站很近。"
 },
 {
  "id": "v_2231",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "게스트하우스",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "青年旅館、民宿",
  "example_ko": "게스트하우스에서 친구를 사귀었어요.",
  "example_zh": "在青年旅館交到了朋友。"
 },
 {
  "id": "v_2232",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "민박",
  "pos": "名詞",
  "hanja": "民泊",
  "meaning_zh": "民宿",
  "example_ko": "제주도에서 민박을 했어요.",
  "example_zh": "在濟州島住了民宿。"
 },
 {
  "id": "v_2233",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "객실",
  "pos": "名詞",
  "hanja": "客室",
  "meaning_zh": "客房",
  "example_ko": "객실이 깨끗하고 넓어요.",
  "example_zh": "客房又乾淨又寬敞。"
 },
 {
  "id": "v_2234",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "일인실",
  "pos": "名詞",
  "hanja": "一人室",
  "meaning_zh": "單人房",
  "example_ko": "일인실 하나 있어요?",
  "example_zh": "有一間單人房嗎？"
 },
 {
  "id": "v_2235",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "이인실",
  "pos": "名詞",
  "hanja": "二人室",
  "meaning_zh": "雙人房",
  "example_ko": "이인실로 예약했어요.",
  "example_zh": "訂了雙人房。"
 },
 {
  "id": "v_2236",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "온돌방",
  "pos": "名詞",
  "hanja": "溫突房",
  "meaning_zh": "暖炕房（韓式地暖房）",
  "example_ko": "온돌방에서 이불을 깔고 자요.",
  "example_zh": "在暖炕房鋪被子睡覺。"
 },
 {
  "id": "v_2237",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "예약",
  "pos": "名詞",
  "hanja": "豫約",
  "meaning_zh": "預約、訂位",
  "example_ko": "예약을 확인해 주세요.",
  "example_zh": "請確認預約。"
 },
 {
  "id": "v_2238",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "체크인",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "入住（手續）",
  "example_ko": "체크인은 오후 세 시부터예요.",
  "example_zh": "下午三點開始可以入住。"
 },
 {
  "id": "v_2239",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "체크아웃",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "退房",
  "example_ko": "체크아웃은 열한 시까지예요.",
  "example_zh": "退房到十一點。"
 },
 {
  "id": "v_2240",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "프런트",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "（飯店）櫃檯",
  "example_ko": "프런트에 열쇠를 맡겼어요.",
  "example_zh": "把鑰匙交給櫃檯了。"
 },
 {
  "id": "v_2241",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "열쇠",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "鑰匙",
  "example_ko": "열쇠를 잃어버렸어요.",
  "example_zh": "鑰匙弄丟了。"
 },
 {
  "id": "v_2242",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "카드키",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "房卡",
  "example_ko": "카드키를 방에 두고 나왔어요.",
  "example_zh": "把房卡忘在房間裡了。"
 },
 {
  "id": "v_2243",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "조식",
  "pos": "名詞",
  "hanja": "朝食",
  "meaning_zh": "（飯店）早餐",
  "example_ko": "조식이 포함되어 있어요?",
  "example_zh": "有含早餐嗎？"
 },
 {
  "id": "v_2244",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "뷔페",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "自助餐",
  "example_ko": "저녁은 호텔 뷔페에서 먹었어요.",
  "example_zh": "晚餐在飯店自助餐吃的。"
 },
 {
  "id": "v_2245",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "수건",
  "pos": "名詞",
  "hanja": "手巾",
  "meaning_zh": "毛巾",
  "example_ko": "수건을 더 주세요.",
  "example_zh": "請再給我毛巾。"
 },
 {
  "id": "v_2246",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "칫솔",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "牙刷",
  "example_ko": "칫솔을 안 가져왔어요.",
  "example_zh": "我沒帶牙刷。"
 },
 {
  "id": "v_2247",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "치약",
  "pos": "名詞",
  "hanja": "齒藥",
  "meaning_zh": "牙膏",
  "example_ko": "치약이 다 떨어졌어요.",
  "example_zh": "牙膏用完了。"
 },
 {
  "id": "v_2248",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "비누",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "肥皂",
  "example_ko": "비누로 손을 씻으세요.",
  "example_zh": "請用肥皂洗手。"
 },
 {
  "id": "v_2249",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "와이파이",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "Wi-Fi、無線網路",
  "example_ko": "와이파이 비밀번호가 뭐예요?",
  "example_zh": "Wi-Fi 密碼是什麼？"
 },
 {
  "id": "v_2250",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "숙박",
  "pos": "名詞",
  "hanja": "宿泊",
  "meaning_zh": "住宿、過夜",
  "example_ko": "숙박 요금이 얼마예요?",
  "example_zh": "住宿費多少？"
 },
 {
  "id": "v_2251",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "박",
  "pos": "名詞（依存）",
  "hanja": "泊",
  "meaning_zh": "（住）…晚",
  "example_ko": "이 박 삼 일 동안 묵을 거예요.",
  "example_zh": "要住三天兩夜。"
 },
 {
  "id": "v_2252",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "전망",
  "pos": "名詞",
  "hanja": "展望",
  "meaning_zh": "景觀、視野",
  "example_ko": "방 전망이 정말 좋아요.",
  "example_zh": "房間的景觀真好。"
 },
 {
  "id": "v_2253",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "금연",
  "pos": "名詞",
  "hanja": "禁煙",
  "meaning_zh": "禁菸",
  "example_ko": "객실은 모두 금연이에요.",
  "example_zh": "客房全部禁菸。"
 },
 {
  "id": "v_2254",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "흡연",
  "pos": "名詞",
  "hanja": "吸煙",
  "meaning_zh": "吸菸",
  "example_ko": "흡연은 밖에서 해 주세요.",
  "example_zh": "吸菸請到外面。"
 },
 {
  "id": "v_2255",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "맡기다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "寄放、交給",
  "example_ko": "짐을 프런트에 맡겼어요.",
  "example_zh": "把行李寄放在櫃檯。"
 },
 {
  "id": "v_2256",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "묵다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "住、投宿",
  "example_ko": "친구 집에서 하루 묵었어요.",
  "example_zh": "在朋友家住了一晚。"
 },
 {
  "id": "v_2257",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "머무르다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "停留、逗留",
  "example_ko": "서울에 일주일 동안 머물렀어요.",
  "example_zh": "在首爾停留了一週。"
 },
 {
  "id": "v_2258",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "시설",
  "pos": "名詞",
  "hanja": "施設",
  "meaning_zh": "設施",
  "example_ko": "이 호텔은 시설이 좋아요.",
  "example_zh": "這家飯店設施很好。"
 },
 {
  "id": "v_2259",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "룸서비스",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "客房服務",
  "example_ko": "룸서비스로 아침을 시켰어요.",
  "example_zh": "用客房服務點了早餐。"
 },
 {
  "id": "v_2260",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "모닝콜",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "晨喚、叫醒服務",
  "example_ko": "일곱 시에 모닝콜 부탁해요.",
  "example_zh": "麻煩七點叫醒我。"
 },
 {
  "id": "v_2261",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "추가",
  "pos": "名詞",
  "hanja": "追加",
  "meaning_zh": "追加、加",
  "example_ko": "침대를 추가할 수 있어요?",
  "example_zh": "可以加床嗎？"
 },
 {
  "id": "v_2262",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "성수기",
  "pos": "名詞",
  "hanja": "盛需期",
  "meaning_zh": "旺季",
  "example_ko": "성수기에는 방이 비싸요.",
  "example_zh": "旺季的時候房間很貴。"
 },
 {
  "id": "v_2263",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "비수기",
  "pos": "名詞",
  "hanja": "非需期",
  "meaning_zh": "淡季",
  "example_ko": "비수기에 여행하면 싸요.",
  "example_zh": "淡季去旅行比較便宜。"
 },
 {
  "id": "v_2264",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "빈방",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "空房",
  "example_ko": "오늘 밤 빈방 있어요?",
  "example_zh": "今晚有空房嗎？"
 },
 {
  "id": "v_2265",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "위치",
  "pos": "名詞",
  "hanja": "位置",
  "meaning_zh": "位置",
  "example_ko": "호텔 위치가 아주 좋아요.",
  "example_zh": "飯店的位置非常好。"
 },
 {
  "id": "v_2266",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "word": "연장하다",
  "pos": "動詞",
  "hanja": "延長",
  "meaning_zh": "延長",
  "example_ko": "하루 더 연장하고 싶어요.",
  "example_zh": "我想再延長一天。"
 },
 {
  "id": "v_2267",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "여권",
  "pos": "名詞",
  "hanja": "旅券",
  "meaning_zh": "護照",
  "example_ko": "여권을 꼭 챙기세요.",
  "example_zh": "一定要記得帶護照。"
 },
 {
  "id": "v_2268",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "비자",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "簽證",
  "example_ko": "한국에 가려면 비자가 필요해요?",
  "example_zh": "去韓國需要簽證嗎？"
 },
 {
  "id": "v_2269",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "항공권",
  "pos": "名詞",
  "hanja": "航空券",
  "meaning_zh": "機票",
  "example_ko": "항공권을 인터넷으로 샀어요.",
  "example_zh": "在網路上買了機票。"
 },
 {
  "id": "v_2270",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "탑승권",
  "pos": "名詞",
  "hanja": "搭乘券",
  "meaning_zh": "登機證",
  "example_ko": "탑승권을 보여 주세요.",
  "example_zh": "請出示登機證。"
 },
 {
  "id": "v_2271",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "탑승구",
  "pos": "名詞",
  "hanja": "搭乘口",
  "meaning_zh": "登機門",
  "example_ko": "탑승구는 이십 번이에요.",
  "example_zh": "登機門是二十號。"
 },
 {
  "id": "v_2272",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "탑승하다",
  "pos": "動詞",
  "hanja": "搭乘",
  "meaning_zh": "登機、搭乘",
  "example_ko": "지금 탑승해 주세요.",
  "example_zh": "請現在登機。"
 },
 {
  "id": "v_2273",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "출국",
  "pos": "名詞",
  "hanja": "出國",
  "meaning_zh": "出境、出國",
  "example_ko": "출국 전에 환전했어요.",
  "example_zh": "出國前換了錢。"
 },
 {
  "id": "v_2274",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "입국",
  "pos": "名詞",
  "hanja": "入國",
  "meaning_zh": "入境",
  "example_ko": "입국 심사가 오래 걸렸어요.",
  "example_zh": "入境審查花了很久。"
 },
 {
  "id": "v_2275",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "심사",
  "pos": "名詞",
  "hanja": "審査",
  "meaning_zh": "審查",
  "example_ko": "출입국 심사를 받았어요.",
  "example_zh": "接受了出入境審查。"
 },
 {
  "id": "v_2276",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "세관",
  "pos": "名詞",
  "hanja": "稅關",
  "meaning_zh": "海關",
  "example_ko": "세관에서 가방을 열어 봤어요.",
  "example_zh": "在海關把包包打開檢查了。"
 },
 {
  "id": "v_2277",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "신고하다",
  "pos": "動詞",
  "hanja": "申告",
  "meaning_zh": "申報、報案",
  "example_ko": "신고할 물건이 있어요?",
  "example_zh": "有要申報的東西嗎？"
 },
 {
  "id": "v_2278",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "면세점",
  "pos": "名詞",
  "hanja": "免稅店",
  "meaning_zh": "免稅店",
  "example_ko": "면세점에서 화장품을 샀어요.",
  "example_zh": "在免稅店買了化妝品。"
 },
 {
  "id": "v_2279",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "짐",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "行李",
  "example_ko": "짐이 너무 많아요.",
  "example_zh": "行李太多了。"
 },
 {
  "id": "v_2280",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "수하물",
  "pos": "名詞",
  "hanja": "手荷物",
  "meaning_zh": "（託運）行李",
  "example_ko": "수하물은 이십 킬로까지 돼요.",
  "example_zh": "託運行李可以到二十公斤。"
 },
 {
  "id": "v_2281",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "초과",
  "pos": "名詞",
  "hanja": "超過",
  "meaning_zh": "超過",
  "example_ko": "무게가 초과됐어요.",
  "example_zh": "重量超過了。"
 },
 {
  "id": "v_2282",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "기내",
  "pos": "名詞",
  "hanja": "機內",
  "meaning_zh": "機內、飛機上",
  "example_ko": "기내에서 영화를 봤어요.",
  "example_zh": "在飛機上看了電影。"
 },
 {
  "id": "v_2283",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "승무원",
  "pos": "名詞",
  "hanja": "乘務員",
  "meaning_zh": "空服員",
  "example_ko": "승무원에게 물을 부탁했어요.",
  "example_zh": "跟空服員要了水。"
 },
 {
  "id": "v_2284",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "좌석",
  "pos": "名詞",
  "hanja": "座席",
  "meaning_zh": "座位（正式）",
  "example_ko": "좌석 번호를 확인하세요.",
  "example_zh": "請確認座位號碼。"
 },
 {
  "id": "v_2285",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "창가",
  "pos": "名詞",
  "hanja": "窓",
  "meaning_zh": "靠窗（的位置）",
  "example_ko": "창가 자리로 주세요.",
  "example_zh": "請給我靠窗的座位。"
 },
 {
  "id": "v_2286",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "통로",
  "pos": "名詞",
  "hanja": "通路",
  "meaning_zh": "走道",
  "example_ko": "통로 쪽이 편해요.",
  "example_zh": "走道那邊比較方便。"
 },
 {
  "id": "v_2287",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "안전벨트",
  "pos": "名詞",
  "hanja": "安全",
  "meaning_zh": "安全帶",
  "example_ko": "안전벨트를 매 주세요.",
  "example_zh": "請繫好安全帶。"
 },
 {
  "id": "v_2288",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "이륙하다",
  "pos": "動詞",
  "hanja": "離陸",
  "meaning_zh": "起飛",
  "example_ko": "비행기가 곧 이륙해요.",
  "example_zh": "飛機即將起飛。"
 },
 {
  "id": "v_2289",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "착륙하다",
  "pos": "動詞",
  "hanja": "着陸",
  "meaning_zh": "降落",
  "example_ko": "인천공항에 착륙했어요.",
  "example_zh": "在仁川機場降落了。"
 },
 {
  "id": "v_2290",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "지연되다",
  "pos": "動詞",
  "hanja": "遲延",
  "meaning_zh": "延誤、延遲",
  "example_ko": "비행기가 두 시간 지연됐어요.",
  "example_zh": "飛機延誤了兩個小時。"
 },
 {
  "id": "v_2291",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "결항",
  "pos": "名詞",
  "hanja": "缺航",
  "meaning_zh": "停飛、班機取消",
  "example_ko": "태풍 때문에 결항됐어요.",
  "example_zh": "因為颱風停飛了。"
 },
 {
  "id": "v_2292",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "공항철도",
  "pos": "名詞",
  "hanja": "空港鐵道",
  "meaning_zh": "機場捷運",
  "example_ko": "공항철도를 타고 서울역에 갔어요.",
  "example_zh": "搭機場捷運到了首爾站。"
 },
 {
  "id": "v_2293",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "국내선",
  "pos": "名詞",
  "hanja": "國內線",
  "meaning_zh": "國內線",
  "example_ko": "제주도는 국내선을 타요.",
  "example_zh": "去濟州島搭國內線。"
 },
 {
  "id": "v_2294",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "국제선",
  "pos": "名詞",
  "hanja": "國際線",
  "meaning_zh": "國際線",
  "example_ko": "국제선은 이 층이에요.",
  "example_zh": "國際線在二樓。"
 },
 {
  "id": "v_2295",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "왕복",
  "pos": "名詞",
  "hanja": "往復",
  "meaning_zh": "來回",
  "example_ko": "왕복 표로 사는 게 싸요.",
  "example_zh": "買來回票比較便宜。"
 },
 {
  "id": "v_2296",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "편도",
  "pos": "名詞",
  "hanja": "片道",
  "meaning_zh": "單程",
  "example_ko": "편도 항공권을 샀어요.",
  "example_zh": "買了單程機票。"
 },
 {
  "id": "v_2297",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "직항",
  "pos": "名詞",
  "hanja": "直航",
  "meaning_zh": "直飛",
  "example_ko": "타이베이에서 서울까지 직항이 있어요.",
  "example_zh": "台北到首爾有直飛。"
 },
 {
  "id": "v_2298",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "경유",
  "pos": "名詞",
  "hanja": "經由",
  "meaning_zh": "經由、中轉",
  "example_ko": "도쿄를 경유해서 갔어요.",
  "example_zh": "經由東京轉機去的。"
 },
 {
  "id": "v_2299",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "카트",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "推車",
  "example_ko": "짐이 많아서 카트를 썼어요.",
  "example_zh": "行李很多，所以用了推車。"
 },
 {
  "id": "v_2300",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "액체",
  "pos": "名詞",
  "hanja": "液體",
  "meaning_zh": "液體",
  "example_ko": "액체는 기내에 가지고 탈 수 없어요.",
  "example_zh": "液體不能帶上飛機。"
 },
 {
  "id": "v_2301",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "검색대",
  "pos": "名詞",
  "hanja": "檢索臺",
  "meaning_zh": "安檢台",
  "example_ko": "검색대에서 노트북을 꺼내세요.",
  "example_zh": "請在安檢台把筆電拿出來。"
 },
 {
  "id": "v_2302",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "기내식",
  "pos": "名詞",
  "hanja": "機內食",
  "meaning_zh": "飛機餐",
  "example_ko": "기내식으로 비빔밥이 나왔어요.",
  "example_zh": "飛機餐是拌飯。"
 },
 {
  "id": "v_2303",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "시차",
  "pos": "名詞",
  "hanja": "時差",
  "meaning_zh": "時差",
  "example_ko": "한국과 대만은 시차가 한 시간이에요.",
  "example_zh": "韓國和台灣有一小時時差。"
 },
 {
  "id": "v_2304",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "word": "여행객",
  "pos": "名詞",
  "hanja": "旅行客",
  "meaning_zh": "旅客、遊客",
  "example_ko": "공항에 여행객이 많아요.",
  "example_zh": "機場旅客很多。"
 },
 {
  "id": "v_2305",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "교통카드",
  "pos": "名詞",
  "hanja": "交通",
  "meaning_zh": "交通卡",
  "example_ko": "교통카드를 찍고 타세요.",
  "example_zh": "請刷交通卡上車。"
 },
 {
  "id": "v_2306",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "충전하다",
  "pos": "動詞",
  "hanja": "充電",
  "meaning_zh": "加值、充電",
  "example_ko": "교통카드에 만 원을 충전했어요.",
  "example_zh": "在交通卡加值了一萬韓元。"
 },
 {
  "id": "v_2307",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "기본요금",
  "pos": "名詞",
  "hanja": "基本料金",
  "meaning_zh": "基本費用、起跳價",
  "example_ko": "택시 기본요금이 올랐어요.",
  "example_zh": "計程車起跳價漲了。"
 },
 {
  "id": "v_2308",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "갈아타다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "轉乘、換車",
  "example_ko": "시청역에서 이 호선으로 갈아타세요.",
  "example_zh": "請在市廳站轉乘二號線。"
 },
 {
  "id": "v_2309",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "환승",
  "pos": "名詞",
  "hanja": "換乘",
  "meaning_zh": "轉乘",
  "example_ko": "환승하면 요금이 싸져요.",
  "example_zh": "轉乘的話費用會便宜。"
 },
 {
  "id": "v_2310",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "노선",
  "pos": "名詞",
  "hanja": "路線",
  "meaning_zh": "路線",
  "example_ko": "이 버스 노선을 알아요?",
  "example_zh": "你知道這班公車的路線嗎？"
 },
 {
  "id": "v_2311",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "노선도",
  "pos": "名詞",
  "hanja": "路線圖",
  "meaning_zh": "路線圖",
  "example_ko": "지하철 노선도가 복잡해요.",
  "example_zh": "地鐵路線圖很複雜。"
 },
 {
  "id": "v_2312",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "첫차",
  "pos": "名詞",
  "hanja": "車",
  "meaning_zh": "首班車",
  "example_ko": "첫차는 다섯 시 반에 있어요.",
  "example_zh": "首班車在五點半。"
 },
 {
  "id": "v_2313",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "막차",
  "pos": "名詞",
  "hanja": "車",
  "meaning_zh": "末班車",
  "example_ko": "막차를 놓쳐서 택시를 탔어요.",
  "example_zh": "錯過末班車，所以搭了計程車。"
 },
 {
  "id": "v_2314",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "급행",
  "pos": "名詞",
  "hanja": "急行",
  "meaning_zh": "快車",
  "example_ko": "급행을 타면 더 빨라요.",
  "example_zh": "搭快車會更快。"
 },
 {
  "id": "v_2315",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "완행",
  "pos": "名詞",
  "hanja": "緩行",
  "meaning_zh": "慢車、普通車",
  "example_ko": "완행은 모든 역에 서요.",
  "example_zh": "慢車每站都停。"
 },
 {
  "id": "v_2316",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "시내버스",
  "pos": "名詞",
  "hanja": "市內",
  "meaning_zh": "市區公車",
  "example_ko": "시내버스로 출근해요.",
  "example_zh": "搭市區公車上班。"
 },
 {
  "id": "v_2317",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "마을버스",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "社區小巴",
  "example_ko": "마을버스를 타고 역까지 가요.",
  "example_zh": "搭社區小巴到車站。"
 },
 {
  "id": "v_2318",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "정거장",
  "pos": "名詞",
  "hanja": "停車場",
  "meaning_zh": "（公車、地鐵）站",
  "example_ko": "두 정거장 더 가야 해요.",
  "example_zh": "還要再坐兩站。"
 },
 {
  "id": "v_2319",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "승강장",
  "pos": "名詞",
  "hanja": "乘降場",
  "meaning_zh": "月台",
  "example_ko": "승강장에서 뛰지 마세요.",
  "example_zh": "請不要在月台奔跑。"
 },
 {
  "id": "v_2320",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "개찰구",
  "pos": "名詞",
  "hanja": "改札口",
  "meaning_zh": "剪票口、閘門",
  "example_ko": "개찰구에서 카드를 찍으세요.",
  "example_zh": "請在閘門刷卡。"
 },
 {
  "id": "v_2321",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "방향",
  "pos": "名詞",
  "hanja": "方向",
  "meaning_zh": "方向",
  "example_ko": "강남 방향으로 가세요.",
  "example_zh": "請往江南方向走。"
 },
 {
  "id": "v_2322",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "반대편",
  "pos": "名詞",
  "hanja": "反對便",
  "meaning_zh": "反方向、另一邊",
  "example_ko": "반대편에서 타야 해요.",
  "example_zh": "要在另一邊搭。"
 },
 {
  "id": "v_2323",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "막히다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "塞（車）、堵住",
  "example_ko": "길이 많이 막혀요.",
  "example_zh": "路很塞。"
 },
 {
  "id": "v_2324",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "출퇴근",
  "pos": "名詞",
  "hanja": "出退勤",
  "meaning_zh": "上下班、通勤",
  "example_ko": "출퇴근 시간에는 사람이 많아요.",
  "example_zh": "上下班時間人很多。"
 },
 {
  "id": "v_2325",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "혼잡하다",
  "pos": "形容詞",
  "hanja": "混雜",
  "meaning_zh": "擁擠、混亂",
  "example_ko": "역이 아주 혼잡해요.",
  "example_zh": "車站非常擁擠。"
 },
 {
  "id": "v_2326",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "붐비다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "（人多）擁擠",
  "example_ko": "주말에는 시장이 붐벼요.",
  "example_zh": "週末市場人擠人。"
 },
 {
  "id": "v_2327",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "잃다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "遺失、迷（路）",
  "example_ko": "길을 잃어서 경찰에게 물어봤어요.",
  "example_zh": "迷路了，所以問了警察。"
 },
 {
  "id": "v_2328",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "헤매다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "徘徊、到處找",
  "example_ko": "역에서 출구를 찾느라고 헤맸어요.",
  "example_zh": "在車站為了找出口繞了好久。"
 },
 {
  "id": "v_2329",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "안내방송",
  "pos": "名詞",
  "hanja": "案內放送",
  "meaning_zh": "（車內）廣播",
  "example_ko": "안내방송을 잘 들으세요.",
  "example_zh": "請仔細聽廣播。"
 },
 {
  "id": "v_2330",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "정차하다",
  "pos": "動詞",
  "hanja": "停車",
  "meaning_zh": "（車輛）停靠",
  "example_ko": "이 역에서 이 분 동안 정차해요.",
  "example_zh": "在這站停靠兩分鐘。"
 },
 {
  "id": "v_2331",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "손잡이",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "拉環、把手",
  "example_ko": "손잡이를 꼭 잡으세요.",
  "example_zh": "請抓好拉環。"
 },
 {
  "id": "v_2332",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "노약자석",
  "pos": "名詞",
  "hanja": "老弱者席",
  "meaning_zh": "博愛座",
  "example_ko": "노약자석은 비워 두세요.",
  "example_zh": "博愛座請保持空著。"
 },
 {
  "id": "v_2333",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "양보하다",
  "pos": "動詞",
  "hanja": "讓步",
  "meaning_zh": "讓（座）、禮讓",
  "example_ko": "할머니께 자리를 양보했어요.",
  "example_zh": "把座位讓給了奶奶。"
 },
 {
  "id": "v_2334",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "벨",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "（下車）鈴",
  "example_ko": "내리기 전에 벨을 누르세요.",
  "example_zh": "下車前請按鈴。"
 },
 {
  "id": "v_2335",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "앞문",
  "pos": "名詞",
  "hanja": "門",
  "meaning_zh": "前門",
  "example_ko": "버스는 앞문으로 타요.",
  "example_zh": "公車從前門上車。"
 },
 {
  "id": "v_2336",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "뒷문",
  "pos": "名詞",
  "hanja": "門",
  "meaning_zh": "後門",
  "example_ko": "뒷문으로 내리세요.",
  "example_zh": "請從後門下車。"
 },
 {
  "id": "v_2337",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "길찾기",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "（地圖 App 的）路線查詢",
  "example_ko": "길찾기 앱으로 찾아봤어요.",
  "example_zh": "用路線查詢 App 找了一下。"
 },
 {
  "id": "v_2338",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "배차",
  "pos": "名詞",
  "hanja": "配車",
  "meaning_zh": "（班次）發車間隔",
  "example_ko": "이 버스는 배차 간격이 길어요.",
  "example_zh": "這班公車發車間隔很長。"
 },
 {
  "id": "v_2339",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "놓치다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "錯過、沒趕上",
  "example_ko": "버스를 놓쳤어요.",
  "example_zh": "沒趕上公車。"
 },
 {
  "id": "v_2340",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "서두르다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "趕快、匆忙",
  "example_ko": "서두르지 않으면 늦어요.",
  "example_zh": "不快點的話會遲到。"
 },
 {
  "id": "v_2341",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "교통비",
  "pos": "名詞",
  "hanja": "交通費",
  "meaning_zh": "交通費",
  "example_ko": "한 달 교통비가 많이 들어요.",
  "example_zh": "一個月的交通費花很多。"
 },
 {
  "id": "v_2342",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "word": "정기권",
  "pos": "名詞",
  "hanja": "定期券",
  "meaning_zh": "定期票、月票",
  "example_ko": "정기권을 사면 싸요.",
  "example_zh": "買定期票比較便宜。"
 },
 {
  "id": "v_2343",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "원룸",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "套房",
  "example_ko": "학교 앞 원룸에 살아요.",
  "example_zh": "住在學校前面的套房。"
 },
 {
  "id": "v_2344",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "투룸",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "兩房（的房子）",
  "example_ko": "친구하고 투룸을 구했어요.",
  "example_zh": "和朋友找了兩房的房子。"
 },
 {
  "id": "v_2345",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "월세",
  "pos": "名詞",
  "hanja": "月貰",
  "meaning_zh": "月租",
  "example_ko": "월세가 오십만 원이에요.",
  "example_zh": "月租是五十萬韓元。"
 },
 {
  "id": "v_2346",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "전세",
  "pos": "名詞",
  "hanja": "傳貰",
  "meaning_zh": "全租（付大筆押金不付月租）",
  "example_ko": "전세로 살면 월세를 안 내요.",
  "example_zh": "用全租方式住就不用付月租。"
 },
 {
  "id": "v_2347",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "보증금",
  "pos": "名詞",
  "hanja": "保證金",
  "meaning_zh": "押金、保證金",
  "example_ko": "보증금이 천만 원이에요.",
  "example_zh": "押金是一千萬韓元。"
 },
 {
  "id": "v_2348",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "집주인",
  "pos": "名詞",
  "hanja": "主人",
  "meaning_zh": "房東",
  "example_ko": "집주인에게 전화했어요.",
  "example_zh": "打電話給房東了。"
 },
 {
  "id": "v_2349",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "세입자",
  "pos": "名詞",
  "hanja": "貰入者",
  "meaning_zh": "房客",
  "example_ko": "세입자를 구하고 있어요.",
  "example_zh": "正在找房客。"
 },
 {
  "id": "v_2350",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "부동산",
  "pos": "名詞",
  "hanja": "不動産",
  "meaning_zh": "房屋仲介、不動產",
  "example_ko": "부동산에서 집을 소개받았어요.",
  "example_zh": "在房屋仲介那裡看了房子介紹。"
 },
 {
  "id": "v_2351",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "계약",
  "pos": "名詞",
  "hanja": "契約",
  "meaning_zh": "合約、簽約",
  "example_ko": "다음 주에 계약을 해요.",
  "example_zh": "下週簽約。"
 },
 {
  "id": "v_2352",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "계약서",
  "pos": "名詞",
  "hanja": "契約書",
  "meaning_zh": "合約書",
  "example_ko": "계약서를 꼼꼼히 읽으세요.",
  "example_zh": "請仔細閱讀合約書。"
 },
 {
  "id": "v_2353",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "관리비",
  "pos": "名詞",
  "hanja": "管理費",
  "meaning_zh": "管理費",
  "example_ko": "관리비는 한 달에 오만 원이에요.",
  "example_zh": "管理費一個月五萬韓元。"
 },
 {
  "id": "v_2354",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "전기세",
  "pos": "名詞",
  "hanja": "電氣稅",
  "meaning_zh": "電費",
  "example_ko": "여름에는 전기세가 많이 나와요.",
  "example_zh": "夏天電費很高。"
 },
 {
  "id": "v_2355",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "수도세",
  "pos": "名詞",
  "hanja": "水道稅",
  "meaning_zh": "水費",
  "example_ko": "수도세는 관리비에 포함돼요.",
  "example_zh": "水費包含在管理費裡。"
 },
 {
  "id": "v_2356",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "가스비",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "瓦斯費",
  "example_ko": "겨울에 가스비가 올랐어요.",
  "example_zh": "冬天瓦斯費變高了。"
 },
 {
  "id": "v_2357",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "공과금",
  "pos": "名詞",
  "hanja": "公課金",
  "meaning_zh": "水電瓦斯等公共費用",
  "example_ko": "공과금은 매달 내야 해요.",
  "example_zh": "公共費用每個月都要繳。"
 },
 {
  "id": "v_2358",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "이사",
  "pos": "名詞",
  "hanja": "移徙",
  "meaning_zh": "搬家（名詞）",
  "example_ko": "다음 달에 이사를 가요.",
  "example_zh": "下個月要搬家。"
 },
 {
  "id": "v_2359",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "이삿짐",
  "pos": "名詞",
  "hanja": "移徙",
  "meaning_zh": "搬家的行李",
  "example_ko": "이삿짐을 다 쌌어요.",
  "example_zh": "搬家的東西都打包好了。"
 },
 {
  "id": "v_2360",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "옵션",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "（租屋）附設家具家電",
  "example_ko": "이 방은 옵션이 많아요.",
  "example_zh": "這間房附的家具家電很多。"
 },
 {
  "id": "v_2361",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "풀옵션",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "家具家電全配",
  "example_ko": "풀옵션이라서 가구를 안 사도 돼요.",
  "example_zh": "家具家電全配，所以不用買家具。"
 },
 {
  "id": "v_2362",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "햇볕",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "日照、陽光（照射）",
  "example_ko": "이 방은 햇볕이 잘 들어요.",
  "example_zh": "這個房間日照很好。"
 },
 {
  "id": "v_2363",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "남향",
  "pos": "名詞",
  "hanja": "南向",
  "meaning_zh": "朝南",
  "example_ko": "남향 집이라서 따뜻해요.",
  "example_zh": "房子朝南，所以很暖和。"
 },
 {
  "id": "v_2364",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "층간소음",
  "pos": "名詞",
  "hanja": "層間騷音",
  "meaning_zh": "樓上樓下的噪音",
  "example_ko": "층간소음 때문에 잠을 못 자요.",
  "example_zh": "因為樓上的噪音睡不著。"
 },
 {
  "id": "v_2365",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "소음",
  "pos": "名詞",
  "hanja": "騷音",
  "meaning_zh": "噪音",
  "example_ko": "밖의 소음이 심해요.",
  "example_zh": "外面的噪音很嚴重。"
 },
 {
  "id": "v_2366",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "곰팡이",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "黴菌、發霉",
  "example_ko": "벽에 곰팡이가 생겼어요.",
  "example_zh": "牆壁發霉了。"
 },
 {
  "id": "v_2367",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "수리하다",
  "pos": "動詞",
  "hanja": "修理",
  "meaning_zh": "修理",
  "example_ko": "집주인이 에어컨을 수리해 줬어요.",
  "example_zh": "房東幫忙修了冷氣。"
 },
 {
  "id": "v_2368",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "고장나다",
  "pos": "動詞",
  "hanja": "故障",
  "meaning_zh": "故障、壞掉",
  "example_ko": "세탁기가 고장났어요.",
  "example_zh": "洗衣機壞了。"
 },
 {
  "id": "v_2369",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "보일러",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "（地暖）鍋爐、熱水器",
  "example_ko": "보일러를 켜면 방이 따뜻해져요.",
  "example_zh": "開鍋爐的話房間會變暖。"
 },
 {
  "id": "v_2370",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "난방",
  "pos": "名詞",
  "hanja": "暖房",
  "meaning_zh": "暖氣",
  "example_ko": "난방비가 많이 나왔어요.",
  "example_zh": "暖氣費很高。"
 },
 {
  "id": "v_2371",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "가구",
  "pos": "名詞",
  "hanja": "家具",
  "meaning_zh": "家具",
  "example_ko": "새 가구를 샀어요.",
  "example_zh": "買了新家具。"
 },
 {
  "id": "v_2372",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "역세권",
  "pos": "名詞",
  "hanja": "驛勢圈",
  "meaning_zh": "捷運站周邊（交通便利區）",
  "example_ko": "역세권이라서 월세가 비싸요.",
  "example_zh": "在捷運站附近，所以月租很貴。"
 },
 {
  "id": "v_2373",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "매물",
  "pos": "名詞",
  "hanja": "賣物",
  "meaning_zh": "（出售、出租的）物件",
  "example_ko": "요즘 좋은 매물이 없어요.",
  "example_zh": "最近沒有好的物件。"
 },
 {
  "id": "v_2374",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "구하다",
  "pos": "動詞",
  "hanja": "求",
  "meaning_zh": "找、尋求",
  "example_ko": "학교 근처에 방을 구하고 있어요.",
  "example_zh": "正在學校附近找房間。"
 },
 {
  "id": "v_2375",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "내놓다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "拿出來、（房子）掛出",
  "example_ko": "집을 월세로 내놓았어요.",
  "example_zh": "把房子拿出來出租了。"
 },
 {
  "id": "v_2376",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "만기",
  "pos": "名詞",
  "hanja": "滿期",
  "meaning_zh": "（合約）到期",
  "example_ko": "계약 만기가 다음 달이에요.",
  "example_zh": "合約下個月到期。"
 },
 {
  "id": "v_2377",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "이사비",
  "pos": "名詞",
  "hanja": "移徙費",
  "meaning_zh": "搬家費用",
  "example_ko": "이사비가 생각보다 많이 들었어요.",
  "example_zh": "搬家費用比想像中多。"
 },
 {
  "id": "v_2378",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "납부하다",
  "pos": "動詞",
  "hanja": "納付",
  "meaning_zh": "繳納",
  "example_ko": "관리비를 은행에서 납부했어요.",
  "example_zh": "在銀行繳了管理費。"
 },
 {
  "id": "v_2379",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "고지서",
  "pos": "名詞",
  "hanja": "告知書",
  "meaning_zh": "繳費單",
  "example_ko": "전기세 고지서가 왔어요.",
  "example_zh": "電費繳費單來了。"
 },
 {
  "id": "v_2380",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "word": "자동이체",
  "pos": "名詞",
  "hanja": "自動移替",
  "meaning_zh": "自動扣款",
  "example_ko": "공과금을 자동이체로 내요.",
  "example_zh": "公共費用用自動扣款繳。"
 },
 {
  "id": "v_2381",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "청소",
  "pos": "名詞",
  "hanja": "淸掃",
  "meaning_zh": "打掃",
  "example_ko": "주말마다 방 청소를 해요.",
  "example_zh": "每個週末都打掃房間。"
 },
 {
  "id": "v_2382",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "청소기",
  "pos": "名詞",
  "hanja": "淸掃機",
  "meaning_zh": "吸塵器",
  "example_ko": "청소기를 돌렸어요.",
  "example_zh": "用吸塵器吸了地。"
 },
 {
  "id": "v_2383",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "빨래",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "洗衣服；要洗的衣物",
  "example_ko": "빨래가 많이 쌓였어요.",
  "example_zh": "要洗的衣服堆了好多。"
 },
 {
  "id": "v_2384",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "세탁",
  "pos": "名詞",
  "hanja": "洗濯",
  "meaning_zh": "洗衣（名詞）",
  "example_ko": "이 옷은 손세탁만 돼요.",
  "example_zh": "這件衣服只能手洗。"
 },
 {
  "id": "v_2385",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "설거지",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "洗碗",
  "example_ko": "밥을 먹고 설거지를 했어요.",
  "example_zh": "吃完飯洗了碗。"
 },
 {
  "id": "v_2386",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "걸레",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "抹布（擦地用）",
  "example_ko": "걸레로 바닥을 닦았어요.",
  "example_zh": "用抹布擦了地板。"
 },
 {
  "id": "v_2387",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "빗자루",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "掃把",
  "example_ko": "빗자루로 마당을 쓸었어요.",
  "example_zh": "用掃把掃了院子。"
 },
 {
  "id": "v_2388",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "쓸다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "掃（地）",
  "example_ko": "방을 깨끗하게 쓸었어요.",
  "example_zh": "把房間掃得很乾淨。"
 },
 {
  "id": "v_2389",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "닦다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "擦；刷（牙）",
  "example_ko": "창문을 닦았어요.",
  "example_zh": "擦了窗戶。"
 },
 {
  "id": "v_2390",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "쓰레기",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "垃圾",
  "example_ko": "쓰레기를 밖에 내놓았어요.",
  "example_zh": "把垃圾拿到外面了。"
 },
 {
  "id": "v_2391",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "버리다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "丟、扔",
  "example_ko": "쓰레기는 여기에 버리세요.",
  "example_zh": "垃圾請丟這裡。"
 },
 {
  "id": "v_2392",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "분리수거",
  "pos": "名詞",
  "hanja": "分離收去",
  "meaning_zh": "垃圾分類回收",
  "example_ko": "오늘은 분리수거하는 날이에요.",
  "example_zh": "今天是垃圾分類回收的日子。"
 },
 {
  "id": "v_2393",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "재활용",
  "pos": "名詞",
  "hanja": "再活用",
  "meaning_zh": "回收再利用",
  "example_ko": "이 병은 재활용할 수 있어요.",
  "example_zh": "這個瓶子可以回收。"
 },
 {
  "id": "v_2394",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "음식물",
  "pos": "名詞",
  "hanja": "飮食物",
  "meaning_zh": "食物；廚餘",
  "example_ko": "음식물 쓰레기는 따로 버려요.",
  "example_zh": "廚餘另外丟。"
 },
 {
  "id": "v_2395",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "쓰레기봉투",
  "pos": "名詞",
  "hanja": "封套",
  "meaning_zh": "垃圾袋",
  "example_ko": "쓰레기봉투를 사야 해요.",
  "example_zh": "要買垃圾袋。"
 },
 {
  "id": "v_2396",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "정리하다",
  "pos": "動詞",
  "hanja": "整理",
  "meaning_zh": "整理",
  "example_ko": "책상을 정리했어요.",
  "example_zh": "整理了書桌。"
 },
 {
  "id": "v_2397",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "치우다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "收拾、清理",
  "example_ko": "먹은 그릇은 직접 치우세요.",
  "example_zh": "吃過的碗請自己收拾。"
 },
 {
  "id": "v_2398",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "개다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "摺（衣服、被子）",
  "example_ko": "빨래를 개서 옷장에 넣었어요.",
  "example_zh": "把洗好的衣服摺好放進衣櫃。"
 },
 {
  "id": "v_2399",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "널다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "晾（衣服）",
  "example_ko": "베란다에 빨래를 널었어요.",
  "example_zh": "把衣服晾在陽台上。"
 },
 {
  "id": "v_2400",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "다리다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "燙（衣服）",
  "example_ko": "셔츠를 다려 입었어요.",
  "example_zh": "把襯衫燙過才穿。"
 },
 {
  "id": "v_2401",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "다리미",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "熨斗",
  "example_ko": "다리미가 뜨거우니까 조심하세요.",
  "example_zh": "熨斗很燙，請小心。"
 },
 {
  "id": "v_2402",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "먼지",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "灰塵",
  "example_ko": "책장에 먼지가 많아요.",
  "example_zh": "書櫃上有很多灰塵。"
 },
 {
  "id": "v_2403",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "얼룩",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "污漬、斑點",
  "example_ko": "옷에 커피 얼룩이 생겼어요.",
  "example_zh": "衣服上沾到咖啡漬了。"
 },
 {
  "id": "v_2404",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "세제",
  "pos": "名詞",
  "hanja": "洗劑",
  "meaning_zh": "洗衣精、洗潔劑",
  "example_ko": "세제를 너무 많이 넣지 마세요.",
  "example_zh": "不要放太多洗衣精。"
 },
 {
  "id": "v_2405",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "섬유유연제",
  "pos": "名詞",
  "hanja": "纖維柔軟劑",
  "meaning_zh": "衣物柔軟精",
  "example_ko": "섬유유연제 냄새가 좋아요.",
  "example_zh": "柔軟精的味道很香。"
 },
 {
  "id": "v_2406",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "고무장갑",
  "pos": "名詞",
  "hanja": "掌匣",
  "meaning_zh": "橡膠手套",
  "example_ko": "고무장갑을 끼고 설거지해요.",
  "example_zh": "戴橡膠手套洗碗。"
 },
 {
  "id": "v_2407",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "집안일",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "家事",
  "example_ko": "집안일은 끝이 없어요.",
  "example_zh": "家事做不完。"
 },
 {
  "id": "v_2408",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "분담하다",
  "pos": "動詞",
  "hanja": "分擔",
  "meaning_zh": "分擔",
  "example_ko": "가족이 집안일을 분담해요.",
  "example_zh": "家人分擔家事。"
 },
 {
  "id": "v_2409",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "맡다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "負責、擔任",
  "example_ko": "저는 화장실 청소를 맡았어요.",
  "example_zh": "我負責打掃廁所。"
 },
 {
  "id": "v_2410",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "당번",
  "pos": "名詞",
  "hanja": "當番",
  "meaning_zh": "值日（生）、輪值",
  "example_ko": "오늘 설거지 당번은 누구예요?",
  "example_zh": "今天輪到誰洗碗？"
 },
 {
  "id": "v_2411",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "깔끔하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "整潔、乾淨俐落",
  "example_ko": "방이 아주 깔끔해요.",
  "example_zh": "房間非常整潔。"
 },
 {
  "id": "v_2412",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "지저분하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "髒亂",
  "example_ko": "책상이 너무 지저분해요.",
  "example_zh": "書桌太亂了。"
 },
 {
  "id": "v_2413",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "엉망",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "亂七八糟、一團糟",
  "example_ko": "파티 후에 집이 엉망이 됐어요.",
  "example_zh": "派對後家裡亂成一團。"
 },
 {
  "id": "v_2414",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "환기하다",
  "pos": "動詞",
  "hanja": "換氣",
  "meaning_zh": "通風、換氣",
  "example_ko": "창문을 열고 환기하세요.",
  "example_zh": "請打開窗戶通風。"
 },
 {
  "id": "v_2415",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "쌓이다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "堆積、累積",
  "example_ko": "설거지가 쌓여 있어요.",
  "example_zh": "碗盤堆著沒洗。"
 },
 {
  "id": "v_2416",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "대청소",
  "pos": "名詞",
  "hanja": "大淸掃",
  "meaning_zh": "大掃除",
  "example_ko": "연말에 대청소를 했어요.",
  "example_zh": "年底做了大掃除。"
 },
 {
  "id": "v_2417",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "빨래통",
  "pos": "名詞",
  "hanja": "桶",
  "meaning_zh": "洗衣籃",
  "example_ko": "더러운 옷은 빨래통에 넣으세요.",
  "example_zh": "髒衣服請放進洗衣籃。"
 },
 {
  "id": "v_2418",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "word": "행주",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "抹布（擦桌子碗盤用）",
  "example_ko": "행주로 식탁을 닦아요.",
  "example_zh": "用抹布擦餐桌。"
 },
 {
  "id": "v_2419",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "냄비",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "鍋子",
  "example_ko": "냄비에 물을 끓여요.",
  "example_zh": "用鍋子燒水。"
 },
 {
  "id": "v_2420",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "프라이팬",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "平底鍋",
  "example_ko": "프라이팬에 계란을 부쳤어요.",
  "example_zh": "用平底鍋煎了蛋。"
 },
 {
  "id": "v_2421",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "칼",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "刀",
  "example_ko": "칼을 조심해서 쓰세요.",
  "example_zh": "用刀請小心。"
 },
 {
  "id": "v_2422",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "도마",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "砧板",
  "example_ko": "도마 위에서 야채를 썰어요.",
  "example_zh": "在砧板上切菜。"
 },
 {
  "id": "v_2423",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "국자",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "湯勺",
  "example_ko": "국자로 국을 떠 주세요.",
  "example_zh": "請用湯勺舀湯。"
 },
 {
  "id": "v_2424",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "주걱",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "飯匙、鍋鏟",
  "example_ko": "주걱으로 밥을 펐어요.",
  "example_zh": "用飯匙盛了飯。"
 },
 {
  "id": "v_2425",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "가위",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "剪刀",
  "example_ko": "한국에서는 가위로 고기를 잘라요.",
  "example_zh": "在韓國會用剪刀剪肉。"
 },
 {
  "id": "v_2426",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "전자레인지",
  "pos": "名詞",
  "hanja": "電子",
  "meaning_zh": "微波爐",
  "example_ko": "전자레인지에 이 분만 돌리세요.",
  "example_zh": "放進微波爐熱兩分鐘就好。"
 },
 {
  "id": "v_2427",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "오븐",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "烤箱",
  "example_ko": "오븐에 빵을 구웠어요.",
  "example_zh": "用烤箱烤了麵包。"
 },
 {
  "id": "v_2428",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "가스레인지",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "瓦斯爐",
  "example_ko": "가스레인지 불을 끄세요.",
  "example_zh": "請把瓦斯爐的火關掉。"
 },
 {
  "id": "v_2429",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "밥솥",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "電鍋、電子鍋",
  "example_ko": "밥솥에 밥이 있어요.",
  "example_zh": "電鍋裡有飯。"
 },
 {
  "id": "v_2430",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "재료",
  "pos": "名詞",
  "hanja": "材料",
  "meaning_zh": "材料、食材",
  "example_ko": "재료를 먼저 준비하세요.",
  "example_zh": "請先準備好食材。"
 },
 {
  "id": "v_2431",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "양념",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "調味料、醬料",
  "example_ko": "고기에 양념을 했어요.",
  "example_zh": "把肉醃好了。"
 },
 {
  "id": "v_2432",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "간장",
  "pos": "名詞",
  "hanja": "醬",
  "meaning_zh": "醬油",
  "example_ko": "간장을 조금 넣으세요.",
  "example_zh": "請放一點醬油。"
 },
 {
  "id": "v_2433",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "고추장",
  "pos": "名詞",
  "hanja": "醬",
  "meaning_zh": "韓式辣椒醬",
  "example_ko": "고추장을 넣으면 매워요.",
  "example_zh": "加辣椒醬會變辣。"
 },
 {
  "id": "v_2434",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "된장",
  "pos": "名詞",
  "hanja": "醬",
  "meaning_zh": "韓式大醬",
  "example_ko": "된장으로 찌개를 끓였어요.",
  "example_zh": "用大醬煮了鍋。"
 },
 {
  "id": "v_2435",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "참기름",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "香油、芝麻油",
  "example_ko": "비빔밥에 참기름을 넣어요.",
  "example_zh": "在拌飯裡加香油。"
 },
 {
  "id": "v_2436",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "식용유",
  "pos": "名詞",
  "hanja": "食用油",
  "meaning_zh": "食用油、沙拉油",
  "example_ko": "프라이팬에 식용유를 둘러요.",
  "example_zh": "在平底鍋裡倒一圈油。"
 },
 {
  "id": "v_2437",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "후추",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "胡椒",
  "example_ko": "후추를 조금 뿌려 주세요.",
  "example_zh": "請撒一點胡椒。"
 },
 {
  "id": "v_2438",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "썰다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "切（片、絲）",
  "example_ko": "양파를 얇게 썰어요.",
  "example_zh": "把洋蔥切成薄片。"
 },
 {
  "id": "v_2439",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "다지다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "剁碎、切碎",
  "example_ko": "마늘을 잘게 다졌어요.",
  "example_zh": "把大蒜剁得很碎。"
 },
 {
  "id": "v_2440",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "볶다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "炒",
  "example_ko": "야채를 기름에 볶아요.",
  "example_zh": "用油炒蔬菜。"
 },
 {
  "id": "v_2441",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "굽다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "烤、煎",
  "example_ko": "고기를 구워 먹었어요.",
  "example_zh": "烤肉來吃了。"
 },
 {
  "id": "v_2442",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "끓이다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "煮（滾）、燒（開）",
  "example_ko": "라면을 끓여 먹었어요.",
  "example_zh": "煮泡麵吃了。"
 },
 {
  "id": "v_2443",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "삶다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "水煮、燙",
  "example_ko": "계란을 삶았어요.",
  "example_zh": "煮了水煮蛋。"
 },
 {
  "id": "v_2444",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "튀기다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "炸",
  "example_ko": "감자를 튀겼어요.",
  "example_zh": "炸了馬鈴薯。"
 },
 {
  "id": "v_2445",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "찌다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "蒸",
  "example_ko": "만두를 쪄서 먹어요.",
  "example_zh": "把餃子蒸來吃。"
 },
 {
  "id": "v_2446",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "섞다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "攪拌、混合",
  "example_ko": "재료를 잘 섞으세요.",
  "example_zh": "請把材料攪拌均勻。"
 },
 {
  "id": "v_2447",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "데우다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "加熱",
  "example_ko": "국을 다시 데웠어요.",
  "example_zh": "把湯重新加熱了。"
 },
 {
  "id": "v_2448",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "익다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "（煮）熟；（水果）熟",
  "example_ko": "고기가 다 익었어요.",
  "example_zh": "肉都熟了。"
 },
 {
  "id": "v_2449",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "익히다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "煮熟、弄熟",
  "example_ko": "돼지고기는 꼭 익혀서 드세요.",
  "example_zh": "豬肉一定要煮熟再吃。"
 },
 {
  "id": "v_2450",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "껍질",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "皮、外殼",
  "example_ko": "사과 껍질을 깎았어요.",
  "example_zh": "削了蘋果皮。"
 },
 {
  "id": "v_2451",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "벗기다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "剝（皮）、脫掉",
  "example_ko": "감자 껍질을 벗겨 주세요.",
  "example_zh": "請把馬鈴薯的皮剝掉。"
 },
 {
  "id": "v_2452",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "간",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "鹹淡、調味（간을 보다：試鹹淡）",
  "example_ko": "간을 좀 봐 주세요.",
  "example_zh": "請幫我試一下鹹淡。"
 },
 {
  "id": "v_2453",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "레시피",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "食譜",
  "example_ko": "인터넷에서 레시피를 찾았어요.",
  "example_zh": "在網路上找了食譜。"
 },
 {
  "id": "v_2454",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "넘치다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "溢出、滿出來",
  "example_ko": "국이 끓어서 넘쳤어요.",
  "example_zh": "湯滾到溢出來了。"
 },
 {
  "id": "v_2455",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "식다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "變涼、冷掉",
  "example_ko": "국이 다 식었어요.",
  "example_zh": "湯都冷掉了。"
 },
 {
  "id": "v_2456",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "word": "앞치마",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "圍裙",
  "example_ko": "앞치마를 하고 요리해요.",
  "example_zh": "穿上圍裙做菜。"
 },
 {
  "id": "v_2457",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "명절",
  "pos": "名詞",
  "hanja": "名節",
  "meaning_zh": "（傳統）節日",
  "example_ko": "명절에는 가족이 모여요.",
  "example_zh": "過節的時候家人會團聚。"
 },
 {
  "id": "v_2458",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "설날",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "春節、農曆新年",
  "example_ko": "설날에 떡국을 먹어요.",
  "example_zh": "春節吃年糕湯。"
 },
 {
  "id": "v_2459",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "추석",
  "pos": "名詞",
  "hanja": "秋夕",
  "meaning_zh": "中秋節",
  "example_ko": "추석에 송편을 만들어요.",
  "example_zh": "中秋節做松餅。"
 },
 {
  "id": "v_2460",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "새해",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "新年",
  "example_ko": "새해 복 많이 받으세요!",
  "example_zh": "新年快樂（祝你新年多福）！"
 },
 {
  "id": "v_2461",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "세배",
  "pos": "名詞",
  "hanja": "歲拜",
  "meaning_zh": "（春節向長輩）拜年",
  "example_ko": "할머니께 세배를 했어요.",
  "example_zh": "向奶奶拜了年。"
 },
 {
  "id": "v_2462",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "세뱃돈",
  "pos": "名詞",
  "hanja": "歲拜",
  "meaning_zh": "壓歲錢、紅包",
  "example_ko": "세뱃돈을 받았어요.",
  "example_zh": "拿到了壓歲錢。"
 },
 {
  "id": "v_2463",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "떡국",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "年糕湯",
  "example_ko": "떡국을 먹으면 한 살 더 먹어요.",
  "example_zh": "吃了年糕湯就長一歲。"
 },
 {
  "id": "v_2464",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "송편",
  "pos": "名詞",
  "hanja": "松",
  "meaning_zh": "松餅（中秋節的半月形年糕）",
  "example_ko": "송편은 반달 모양이에요.",
  "example_zh": "松餅是半月形的。"
 },
 {
  "id": "v_2465",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "차례",
  "pos": "名詞",
  "hanja": "茶禮",
  "meaning_zh": "（節日）祭祖",
  "example_ko": "설날 아침에 차례를 지내요.",
  "example_zh": "春節早上祭祖。"
 },
 {
  "id": "v_2466",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "고향",
  "pos": "名詞",
  "hanja": "故鄕",
  "meaning_zh": "故鄉、老家",
  "example_ko": "추석에 고향에 내려가요.",
  "example_zh": "中秋節回老家。"
 },
 {
  "id": "v_2467",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "성묘",
  "pos": "名詞",
  "hanja": "省墓",
  "meaning_zh": "掃墓",
  "example_ko": "추석에 성묘를 가요.",
  "example_zh": "中秋節去掃墓。"
 },
 {
  "id": "v_2468",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "선물",
  "pos": "名詞",
  "hanja": "膳物",
  "meaning_zh": "禮物",
  "example_ko": "친구에게 생일 선물을 줬어요.",
  "example_zh": "送了生日禮物給朋友。"
 },
 {
  "id": "v_2469",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "축하하다",
  "pos": "動詞",
  "hanja": "祝賀",
  "meaning_zh": "祝賀、恭喜",
  "example_ko": "생일 축하해요!",
  "example_zh": "生日快樂！"
 },
 {
  "id": "v_2470",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "파티",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "派對",
  "example_ko": "친구 집에서 생일 파티를 했어요.",
  "example_zh": "在朋友家辦了生日派對。"
 },
 {
  "id": "v_2471",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "촛불",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "燭光、蠟燭的火",
  "example_ko": "케이크의 촛불을 껐어요.",
  "example_zh": "吹熄了蛋糕上的蠟燭。"
 },
 {
  "id": "v_2472",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "소원",
  "pos": "名詞",
  "hanja": "所願",
  "meaning_zh": "願望",
  "example_ko": "소원을 빌었어요.",
  "example_zh": "許了願。"
 },
 {
  "id": "v_2473",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "빌다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "祈求、許（願）",
  "example_ko": "새해 소원을 빌어요.",
  "example_zh": "許新年願望。"
 },
 {
  "id": "v_2474",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "기념일",
  "pos": "名詞",
  "hanja": "紀念日",
  "meaning_zh": "紀念日",
  "example_ko": "오늘은 결혼 기념일이에요.",
  "example_zh": "今天是結婚紀念日。"
 },
 {
  "id": "v_2475",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "어린이날",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "兒童節（5 月 5 日）",
  "example_ko": "어린이날에 놀이공원에 갔어요.",
  "example_zh": "兒童節去了遊樂園。"
 },
 {
  "id": "v_2476",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "어버이날",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "父母節（5 月 8 日）",
  "example_ko": "어버이날에 카네이션을 드려요.",
  "example_zh": "父母節送康乃馨。"
 },
 {
  "id": "v_2477",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "크리스마스",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "聖誕節",
  "example_ko": "크리스마스에 선물을 받았어요.",
  "example_zh": "聖誕節收到了禮物。"
 },
 {
  "id": "v_2478",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "연말",
  "pos": "名詞",
  "hanja": "年末",
  "meaning_zh": "年底",
  "example_ko": "연말에는 모임이 많아요.",
  "example_zh": "年底聚會很多。"
 },
 {
  "id": "v_2479",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "연휴",
  "pos": "名詞",
  "hanja": "連休",
  "meaning_zh": "連假",
  "example_ko": "이번 연휴에 여행을 가요.",
  "example_zh": "這次連假要去旅行。"
 },
 {
  "id": "v_2480",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "꽃다발",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "花束",
  "example_ko": "졸업식에 꽃다발을 받았어요.",
  "example_zh": "畢業典禮上收到了花束。"
 },
 {
  "id": "v_2481",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "포장지",
  "pos": "名詞",
  "hanja": "包裝紙",
  "meaning_zh": "包裝紙",
  "example_ko": "예쁜 포장지로 쌌어요.",
  "example_zh": "用漂亮的包裝紙包起來了。"
 },
 {
  "id": "v_2482",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "리본",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "緞帶、蝴蝶結",
  "example_ko": "선물에 리본을 달았어요.",
  "example_zh": "在禮物上綁了緞帶。"
 },
 {
  "id": "v_2483",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "상품권",
  "pos": "名詞",
  "hanja": "商品券",
  "meaning_zh": "禮券、商品券",
  "example_ko": "어머니께 상품권을 드렸어요.",
  "example_zh": "送了禮券給媽媽。"
 },
 {
  "id": "v_2484",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "정성",
  "pos": "名詞",
  "hanja": "精誠",
  "meaning_zh": "誠意、心意",
  "example_ko": "정성이 담긴 선물이에요.",
  "example_zh": "是充滿心意的禮物。"
 },
 {
  "id": "v_2485",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "전하다",
  "pos": "動詞",
  "hanja": "傳",
  "meaning_zh": "轉達、傳達",
  "example_ko": "부모님께 안부를 전해 주세요.",
  "example_zh": "請代我向你父母問好。"
 },
 {
  "id": "v_2486",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "돌잔치",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "週歲宴",
  "example_ko": "조카 돌잔치에 갔어요.",
  "example_zh": "去了姪子的週歲宴。"
 },
 {
  "id": "v_2487",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "환갑",
  "pos": "名詞",
  "hanja": "還甲",
  "meaning_zh": "六十大壽",
  "example_ko": "아버지 환갑 잔치를 했어요.",
  "example_zh": "幫爸爸辦了六十大壽。"
 },
 {
  "id": "v_2488",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "축제",
  "pos": "名詞",
  "hanja": "祝祭",
  "meaning_zh": "慶典、節慶活動",
  "example_ko": "대학교 축제에 갔어요.",
  "example_zh": "去了大學的校慶活動。"
 },
 {
  "id": "v_2489",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "불꽃놀이",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "煙火（表演）",
  "example_ko": "새해에 불꽃놀이를 봤어요.",
  "example_zh": "新年看了煙火。"
 },
 {
  "id": "v_2490",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "덕담",
  "pos": "名詞",
  "hanja": "德談",
  "meaning_zh": "祝福的話",
  "example_ko": "할아버지께서 덕담을 해 주셨어요.",
  "example_zh": "爺爺對我們說了祝福的話。"
 },
 {
  "id": "v_2491",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "복",
  "pos": "名詞",
  "hanja": "福",
  "meaning_zh": "福、福氣",
  "example_ko": "복 많이 받으세요.",
  "example_zh": "祝你福氣滿滿。"
 },
 {
  "id": "v_2492",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "즐기다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "享受、喜愛",
  "example_ko": "연휴를 즐겁게 즐겼어요.",
  "example_zh": "愉快地享受了連假。"
 },
 {
  "id": "v_2493",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "모이다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "聚集、團聚",
  "example_ko": "명절에 친척들이 모였어요.",
  "example_zh": "過節的時候親戚們團聚了。"
 },
 {
  "id": "v_2494",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "word": "친척",
  "pos": "名詞",
  "hanja": "親戚",
  "meaning_zh": "親戚",
  "example_ko": "친척 집에 인사하러 가요.",
  "example_zh": "去親戚家拜訪問候。"
 },
 {
  "id": "v_2495",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "초대하다",
  "pos": "動詞",
  "hanja": "招待",
  "meaning_zh": "邀請",
  "example_ko": "친구를 집에 초대했어요.",
  "example_zh": "邀請朋友到家裡。"
 },
 {
  "id": "v_2496",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "초대장",
  "pos": "名詞",
  "hanja": "招待狀",
  "meaning_zh": "邀請函",
  "example_ko": "결혼식 초대장을 받았어요.",
  "example_zh": "收到了婚禮的邀請函。"
 },
 {
  "id": "v_2497",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "방문하다",
  "pos": "動詞",
  "hanja": "訪問",
  "meaning_zh": "拜訪、造訪",
  "example_ko": "선생님 댁을 방문했어요.",
  "example_zh": "拜訪了老師家。"
 },
 {
  "id": "v_2498",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "집들이",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "喬遷宴（新居請客）",
  "example_ko": "이사해서 집들이를 했어요.",
  "example_zh": "搬家後辦了喬遷宴。"
 },
 {
  "id": "v_2499",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "대접하다",
  "pos": "動詞",
  "hanja": "待接",
  "meaning_zh": "招待、款待",
  "example_ko": "손님에게 저녁을 대접했어요.",
  "example_zh": "請客人吃了晚餐。"
 },
 {
  "id": "v_2500",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "준비하다",
  "pos": "動詞",
  "hanja": "準備",
  "meaning_zh": "準備",
  "example_ko": "파티 음식을 준비했어요.",
  "example_zh": "準備了派對的食物。"
 },
 {
  "id": "v_2501",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "차리다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "準備（飯菜）、擺（桌）",
  "example_ko": "어머니가 저녁상을 차리셨어요.",
  "example_zh": "媽媽準備好了晚餐。"
 },
 {
  "id": "v_2502",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "상",
  "pos": "名詞",
  "hanja": "床",
  "meaning_zh": "（飯）桌",
  "example_ko": "상 위에 음식이 많아요.",
  "example_zh": "桌上有很多菜。"
 },
 {
  "id": "v_2503",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "건배",
  "pos": "名詞",
  "hanja": "乾杯",
  "meaning_zh": "乾杯",
  "example_ko": "우리의 건강을 위해 건배!",
  "example_zh": "為了我們的健康乾杯！"
 },
 {
  "id": "v_2504",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "술잔",
  "pos": "名詞",
  "hanja": "盞",
  "meaning_zh": "酒杯",
  "example_ko": "술잔을 두 손으로 받으세요.",
  "example_zh": "請用雙手接酒杯。"
 },
 {
  "id": "v_2505",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "어른",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "長輩、大人",
  "example_ko": "어른께 먼저 인사하세요.",
  "example_zh": "請先向長輩打招呼。"
 },
 {
  "id": "v_2506",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "드시다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "吃、喝（먹다、마시다 的敬語）",
  "example_ko": "할머니, 많이 드세요.",
  "example_zh": "奶奶，請多吃一點。"
 },
 {
  "id": "v_2507",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "잘 먹겠습니다",
  "pos": "慣用語",
  "hanja": null,
  "meaning_zh": "我要開動了（謝謝招待）",
  "example_ko": "잘 먹겠습니다!",
  "example_zh": "我要開動了！"
 },
 {
  "id": "v_2508",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "잘 먹었습니다",
  "pos": "慣用語",
  "hanja": null,
  "meaning_zh": "我吃飽了（謝謝招待）",
  "example_ko": "정말 잘 먹었습니다.",
  "example_zh": "真的吃得很飽，謝謝招待。"
 },
 {
  "id": "v_2509",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "고개",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "頭（脖子以上，低頭、轉頭的「頭」）",
  "example_ko": "고개를 숙여 인사했어요.",
  "example_zh": "低頭行了禮。"
 },
 {
  "id": "v_2510",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "돌리다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "轉（過去）、轉動",
  "example_ko": "고개를 돌리고 마셔요.",
  "example_zh": "轉過頭去喝。"
 },
 {
  "id": "v_2511",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "예의",
  "pos": "名詞",
  "hanja": "禮儀",
  "meaning_zh": "禮貌、禮儀",
  "example_ko": "어른 앞에서는 예의를 지켜야 해요.",
  "example_zh": "在長輩面前要有禮貌。"
 },
 {
  "id": "v_2512",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "실례하다",
  "pos": "動詞",
  "hanja": "失禮",
  "meaning_zh": "打擾、失禮",
  "example_ko": "실례합니다. 들어가도 돼요?",
  "example_zh": "打擾了，可以進去嗎？"
 },
 {
  "id": "v_2513",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "사양하다",
  "pos": "動詞",
  "hanja": "辭讓",
  "meaning_zh": "婉拒、客氣推辭",
  "example_ko": "사양하지 말고 많이 드세요.",
  "example_zh": "別客氣，多吃一點。"
 },
 {
  "id": "v_2514",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "권하다",
  "pos": "動詞",
  "hanja": "勸",
  "meaning_zh": "勸、推薦",
  "example_ko": "친구가 술을 권했어요.",
  "example_zh": "朋友勸我喝酒。"
 },
 {
  "id": "v_2515",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "덜다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "分出來、減少（덜어 먹다：夾到自己盤子吃）",
  "example_ko": "앞접시에 덜어 드세요.",
  "example_zh": "請夾到小盤子裡吃。"
 },
 {
  "id": "v_2516",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "흘리다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "灑出、掉、流（汗、淚）",
  "example_ko": "국물을 흘렸어요.",
  "example_zh": "把湯灑出來了。"
 },
 {
  "id": "v_2517",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "후식",
  "pos": "名詞",
  "hanja": "後食",
  "meaning_zh": "飯後甜點",
  "example_ko": "후식으로 과일이 나왔어요.",
  "example_zh": "飯後甜點上了水果。"
 },
 {
  "id": "v_2518",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "환영하다",
  "pos": "動詞",
  "hanja": "歡迎",
  "meaning_zh": "歡迎",
  "example_ko": "우리 집에 온 것을 환영해요.",
  "example_zh": "歡迎來我們家。"
 },
 {
  "id": "v_2519",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "빈손",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "空手",
  "example_ko": "빈손으로 가기가 좀 그래요.",
  "example_zh": "空手去有點不好意思。"
 },
 {
  "id": "v_2520",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "인사하다",
  "pos": "動詞",
  "hanja": "人事",
  "meaning_zh": "打招呼、問候",
  "example_ko": "이웃에게 인사했어요.",
  "example_zh": "向鄰居打了招呼。"
 },
 {
  "id": "v_2521",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "배웅하다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "送行、送客",
  "example_ko": "손님을 문 앞까지 배웅했어요.",
  "example_zh": "把客人送到門口。"
 },
 {
  "id": "v_2522",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "마중하다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "迎接、接（人）",
  "example_ko": "역에 친구를 마중하러 갔어요.",
  "example_zh": "去車站接朋友。"
 },
 {
  "id": "v_2523",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "대화",
  "pos": "名詞",
  "hanja": "對話",
  "meaning_zh": "對話、聊天",
  "example_ko": "식사하면서 즐겁게 대화했어요.",
  "example_zh": "邊吃飯邊愉快地聊天。"
 },
 {
  "id": "v_2524",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "분위기",
  "pos": "名詞",
  "hanja": "雰圍氣",
  "meaning_zh": "氣氛",
  "example_ko": "파티 분위기가 좋았어요.",
  "example_zh": "派對氣氛很好。"
 },
 {
  "id": "v_2525",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "나누다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "分享、分開",
  "example_ko": "음식을 이웃과 나눠 먹었어요.",
  "example_zh": "把食物和鄰居分著吃了。"
 },
 {
  "id": "v_2526",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "냅킨",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "餐巾紙",
  "example_ko": "냅킨 좀 주세요.",
  "example_zh": "請給我餐巾紙。"
 },
 {
  "id": "v_2527",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "물수건",
  "pos": "名詞",
  "hanja": "手巾",
  "meaning_zh": "濕毛巾",
  "example_ko": "식당에서 물수건을 줬어요.",
  "example_zh": "餐廳給了濕毛巾。"
 },
 {
  "id": "v_2528",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "앞접시",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "（分菜用的）小盤子",
  "example_ko": "앞접시 하나 더 주세요.",
  "example_zh": "請再給我一個小盤子。"
 },
 {
  "id": "v_2529",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "칭찬하다",
  "pos": "動詞",
  "hanja": "稱讚",
  "meaning_zh": "稱讚",
  "example_ko": "선생님이 저를 칭찬하셨어요.",
  "example_zh": "老師稱讚了我。"
 },
 {
  "id": "v_2530",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "솜씨",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "手藝",
  "example_ko": "어머니의 요리 솜씨가 최고예요.",
  "example_zh": "媽媽的廚藝最棒了。"
 },
 {
  "id": "v_2531",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "입맛",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "胃口、口味",
  "example_ko": "한국 음식이 입맛에 맞아요?",
  "example_zh": "韓國菜合你的口味嗎？"
 },
 {
  "id": "v_2532",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "word": "맞추다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "配合、對準",
  "example_ko": "어른의 속도에 맞춰서 먹어요.",
  "example_zh": "配合長輩的速度吃飯。"
 },
 {
  "id": "v_2533",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "성격",
  "pos": "名詞",
  "hanja": "性格",
  "meaning_zh": "個性、性格",
  "example_ko": "동생은 성격이 밝아요.",
  "example_zh": "弟弟個性很開朗。"
 },
 {
  "id": "v_2534",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "친절하다",
  "pos": "形容詞",
  "hanja": "親切",
  "meaning_zh": "親切",
  "example_ko": "가게 직원이 아주 친절해요.",
  "example_zh": "店員非常親切。"
 },
 {
  "id": "v_2535",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "활발하다",
  "pos": "形容詞",
  "hanja": "活潑",
  "meaning_zh": "活潑",
  "example_ko": "제 친구는 활발해서 인기가 많아요.",
  "example_zh": "我朋友很活潑，所以很受歡迎。"
 },
 {
  "id": "v_2536",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "얌전하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "文靜、乖巧",
  "example_ko": "그 아이는 아주 얌전해요.",
  "example_zh": "那個孩子很文靜。"
 },
 {
  "id": "v_2537",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "정직하다",
  "pos": "形容詞",
  "hanja": "正直",
  "meaning_zh": "正直、誠實",
  "example_ko": "정직한 사람이 좋아요.",
  "example_zh": "我喜歡誠實的人。"
 },
 {
  "id": "v_2538",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "솔직하다",
  "pos": "形容詞",
  "hanja": "率直",
  "meaning_zh": "坦率、直率",
  "example_ko": "솔직하게 말해 주세요.",
  "example_zh": "請坦白告訴我。"
 },
 {
  "id": "v_2539",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "게으르다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "懶惰",
  "example_ko": "주말에는 좀 게을러져요.",
  "example_zh": "週末會變得有點懶。"
 },
 {
  "id": "v_2540",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "부지런하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "勤勞、勤快",
  "example_ko": "아버지는 정말 부지런하세요.",
  "example_zh": "爸爸真的很勤快。"
 },
 {
  "id": "v_2541",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "똑똑하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "聰明",
  "example_ko": "그 학생은 아주 똑똑해요.",
  "example_zh": "那個學生很聰明。"
 },
 {
  "id": "v_2542",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "성실하다",
  "pos": "形容詞",
  "hanja": "誠實",
  "meaning_zh": "認真踏實",
  "example_ko": "성실하게 일하는 사람이에요.",
  "example_zh": "是個踏實工作的人。"
 },
 {
  "id": "v_2543",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "꼼꼼하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "細心、仔細",
  "example_ko": "언니는 성격이 꼼꼼해요.",
  "example_zh": "姊姊做事很細心。"
 },
 {
  "id": "v_2544",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "덜렁대다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "冒冒失失、粗心大意",
  "example_ko": "저는 덜렁대서 물건을 자주 잃어버려요.",
  "example_zh": "我很粗心，常常弄丟東西。"
 },
 {
  "id": "v_2545",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "차분하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "沉穩、冷靜",
  "example_ko": "그 선생님은 말투가 차분해요.",
  "example_zh": "那位老師說話很沉穩。"
 },
 {
  "id": "v_2546",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "성급하다",
  "pos": "形容詞",
  "hanja": "性急",
  "meaning_zh": "性急、急躁",
  "example_ko": "성급하게 결정하지 마세요.",
  "example_zh": "請不要急著做決定。"
 },
 {
  "id": "v_2547",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "느긋하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "從容、慢條斯理",
  "example_ko": "동생은 성격이 느긋해요.",
  "example_zh": "弟弟個性很慢條斯理。"
 },
 {
  "id": "v_2548",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "내성적",
  "pos": "名詞",
  "hanja": "內省的",
  "meaning_zh": "內向的",
  "example_ko": "저는 좀 내성적인 편이에요.",
  "example_zh": "我算是比較內向的。"
 },
 {
  "id": "v_2549",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "외향적",
  "pos": "名詞",
  "hanja": "外向的",
  "meaning_zh": "外向的",
  "example_ko": "외향적인 사람은 친구가 많아요.",
  "example_zh": "外向的人朋友很多。"
 },
 {
  "id": "v_2550",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "소심하다",
  "pos": "形容詞",
  "hanja": "小心",
  "meaning_zh": "膽小、玻璃心",
  "example_ko": "너무 소심하게 생각하지 마세요.",
  "example_zh": "別想得那麼玻璃心。"
 },
 {
  "id": "v_2551",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "용감하다",
  "pos": "形容詞",
  "hanja": "勇敢",
  "meaning_zh": "勇敢",
  "example_ko": "그 소방관은 정말 용감해요.",
  "example_zh": "那位消防員真的很勇敢。"
 },
 {
  "id": "v_2552",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "겁",
  "pos": "名詞",
  "hanja": "怯",
  "meaning_zh": "膽怯、害怕（겁이 많다：膽小）",
  "example_ko": "저는 겁이 많아요.",
  "example_zh": "我很膽小。"
 },
 {
  "id": "v_2553",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "고집",
  "pos": "名詞",
  "hanja": "固執",
  "meaning_zh": "固執",
  "example_ko": "고집이 세서 말을 안 들어요.",
  "example_zh": "很固執，不聽勸。"
 },
 {
  "id": "v_2554",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "이기적",
  "pos": "名詞",
  "hanja": "利己的",
  "meaning_zh": "自私的",
  "example_ko": "이기적인 행동은 싫어요.",
  "example_zh": "我討厭自私的行為。"
 },
 {
  "id": "v_2555",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "배려",
  "pos": "名詞",
  "hanja": "配慮",
  "meaning_zh": "體貼、關照",
  "example_ko": "친구의 배려에 감동했어요.",
  "example_zh": "被朋友的體貼感動了。"
 },
 {
  "id": "v_2556",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "예의 바르다",
  "pos": "形容詞",
  "hanja": "禮儀",
  "meaning_zh": "有禮貌",
  "example_ko": "그 학생은 예의 바르게 인사해요.",
  "example_zh": "那個學生很有禮貌地打招呼。"
 },
 {
  "id": "v_2557",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "유머",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "幽默",
  "example_ko": "유머가 있는 사람이 좋아요.",
  "example_zh": "我喜歡有幽默感的人。"
 },
 {
  "id": "v_2558",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "재치",
  "pos": "名詞",
  "hanja": "才致",
  "meaning_zh": "機智、機靈",
  "example_ko": "재치 있는 대답에 모두 웃었어요.",
  "example_zh": "機智的回答讓大家都笑了。"
 },
 {
  "id": "v_2559",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "장점",
  "pos": "名詞",
  "hanja": "長點",
  "meaning_zh": "優點",
  "example_ko": "당신의 장점은 뭐예요?",
  "example_zh": "你的優點是什麼？"
 },
 {
  "id": "v_2560",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "단점",
  "pos": "名詞",
  "hanja": "短點",
  "meaning_zh": "缺點",
  "example_ko": "누구나 단점이 있어요.",
  "example_zh": "每個人都有缺點。"
 },
 {
  "id": "v_2561",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "인기",
  "pos": "名詞",
  "hanja": "人氣",
  "meaning_zh": "人氣、受歡迎",
  "example_ko": "그 가수는 인기가 많아요.",
  "example_zh": "那位歌手很受歡迎。"
 },
 {
  "id": "v_2562",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "다정하다",
  "pos": "形容詞",
  "hanja": "多情",
  "meaning_zh": "溫柔體貼",
  "example_ko": "남자 친구가 다정해요.",
  "example_zh": "男朋友很溫柔體貼。"
 },
 {
  "id": "v_2563",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "무뚝뚝하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "冷淡、木訥",
  "example_ko": "아버지는 좀 무뚝뚝하세요.",
  "example_zh": "爸爸有點木訥。"
 },
 {
  "id": "v_2564",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "까다롭다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "挑剔、難搞",
  "example_ko": "입맛이 까다로워요.",
  "example_zh": "口味很挑剔。"
 },
 {
  "id": "v_2565",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "상냥하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "和藹、親切溫柔",
  "example_ko": "점원이 상냥하게 웃었어요.",
  "example_zh": "店員親切地笑了。"
 },
 {
  "id": "v_2566",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "수다스럽다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "愛講話、話多",
  "example_ko": "제 친구는 좀 수다스러워요.",
  "example_zh": "我朋友話有點多。"
 },
 {
  "id": "v_2567",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "엄하다",
  "pos": "形容詞",
  "hanja": "嚴",
  "meaning_zh": "嚴格、嚴厲",
  "example_ko": "우리 아버지는 엄하세요.",
  "example_zh": "我爸爸很嚴格。"
 },
 {
  "id": "v_2568",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "너그럽다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "寬容、大度",
  "example_ko": "할머니는 마음이 너그러우세요.",
  "example_zh": "奶奶心胸很寬大。"
 },
 {
  "id": "v_2569",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "겸손하다",
  "pos": "形容詞",
  "hanja": "謙遜",
  "meaning_zh": "謙虛",
  "example_ko": "그는 실력이 좋은데도 겸손해요.",
  "example_zh": "他實力很好卻很謙虛。"
 },
 {
  "id": "v_2570",
  "level": 2,
  "topic": "性格特質與人物評價",
  "word": "자신감",
  "pos": "名詞",
  "hanja": "自信感",
  "meaning_zh": "自信心",
  "example_ko": "발표할 때 자신감을 가지세요.",
  "example_zh": "報告的時候要有自信。"
 },
 {
  "id": "v_2571",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "선배",
  "pos": "名詞",
  "hanja": "先輩",
  "meaning_zh": "前輩、學長姊",
  "example_ko": "선배에게 많이 배웠어요.",
  "example_zh": "從前輩那裡學到很多。"
 },
 {
  "id": "v_2572",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "후배",
  "pos": "名詞",
  "hanja": "後輩",
  "meaning_zh": "後輩、學弟妹",
  "example_ko": "후배가 저를 많이 도와줘요.",
  "example_zh": "學弟妹常常幫我。"
 },
 {
  "id": "v_2573",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "동료",
  "pos": "名詞",
  "hanja": "同僚",
  "meaning_zh": "同事",
  "example_ko": "회사 동료와 점심을 먹어요.",
  "example_zh": "和公司同事吃午餐。"
 },
 {
  "id": "v_2574",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "이웃",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "鄰居",
  "example_ko": "이웃과 인사를 하고 지내요.",
  "example_zh": "和鄰居會互相打招呼。"
 },
 {
  "id": "v_2575",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "동창",
  "pos": "名詞",
  "hanja": "同窓",
  "meaning_zh": "同學、校友",
  "example_ko": "고등학교 동창을 만났어요.",
  "example_zh": "遇到了高中同學。"
 },
 {
  "id": "v_2576",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "동기",
  "pos": "名詞",
  "hanja": "同期",
  "meaning_zh": "同期（同屆的人）",
  "example_ko": "입사 동기들과 친해요.",
  "example_zh": "和同期進公司的人很要好。"
 },
 {
  "id": "v_2577",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "관계",
  "pos": "名詞",
  "hanja": "關係",
  "meaning_zh": "關係",
  "example_ko": "두 사람은 무슨 관계예요?",
  "example_zh": "兩個人是什麼關係？"
 },
 {
  "id": "v_2578",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "인간관계",
  "pos": "名詞",
  "hanja": "人間關係",
  "meaning_zh": "人際關係",
  "example_ko": "인간관계가 어려워요.",
  "example_zh": "人際關係很難。"
 },
 {
  "id": "v_2579",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "우정",
  "pos": "名詞",
  "hanja": "友情",
  "meaning_zh": "友情",
  "example_ko": "우리의 우정은 변하지 않아요.",
  "example_zh": "我們的友情不會改變。"
 },
 {
  "id": "v_2580",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "친해지다",
  "pos": "動詞",
  "hanja": "親",
  "meaning_zh": "變親近",
  "example_ko": "같이 여행하면서 친해졌어요.",
  "example_zh": "一起旅行之後變親近了。"
 },
 {
  "id": "v_2581",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "사귀다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "交（朋友）、交往",
  "example_ko": "한국 친구를 사귀고 싶어요.",
  "example_zh": "我想交韓國朋友。"
 },
 {
  "id": "v_2582",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "싸우다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "吵架、打架",
  "example_ko": "동생하고 싸웠어요.",
  "example_zh": "和弟弟吵架了。"
 },
 {
  "id": "v_2583",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "다투다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "爭執、拌嘴",
  "example_ko": "사소한 일로 다퉜어요.",
  "example_zh": "為了小事拌嘴。"
 },
 {
  "id": "v_2584",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "화해하다",
  "pos": "動詞",
  "hanja": "和解",
  "meaning_zh": "和好",
  "example_ko": "친구하고 화해했어요.",
  "example_zh": "和朋友和好了。"
 },
 {
  "id": "v_2585",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "사과하다",
  "pos": "動詞",
  "hanja": "謝過",
  "meaning_zh": "道歉",
  "example_ko": "제가 먼저 사과했어요.",
  "example_zh": "我先道歉了。"
 },
 {
  "id": "v_2586",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "용서하다",
  "pos": "動詞",
  "hanja": "容恕",
  "meaning_zh": "原諒",
  "example_ko": "한 번만 용서해 주세요.",
  "example_zh": "請原諒我這一次。"
 },
 {
  "id": "v_2587",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "오해",
  "pos": "名詞",
  "hanja": "誤解",
  "meaning_zh": "誤會",
  "example_ko": "그건 오해예요.",
  "example_zh": "那是誤會。"
 },
 {
  "id": "v_2588",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "서운하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "失落、心裡不是滋味（被冷落）",
  "example_ko": "친구가 연락을 안 해서 서운해요.",
  "example_zh": "朋友都不聯絡我，心裡不是滋味。"
 },
 {
  "id": "v_2589",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "고민",
  "pos": "名詞",
  "hanja": "苦悶",
  "meaning_zh": "煩惱",
  "example_ko": "요즘 고민이 있어요.",
  "example_zh": "最近有煩惱。"
 },
 {
  "id": "v_2590",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "상담하다",
  "pos": "動詞",
  "hanja": "相談",
  "meaning_zh": "諮詢、商量",
  "example_ko": "선생님과 진로를 상담했어요.",
  "example_zh": "和老師商量了未來方向。"
 },
 {
  "id": "v_2591",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "조언",
  "pos": "名詞",
  "hanja": "助言",
  "meaning_zh": "建議、忠告",
  "example_ko": "선배의 조언이 도움이 됐어요.",
  "example_zh": "前輩的建議很有幫助。"
 },
 {
  "id": "v_2592",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "부탁하다",
  "pos": "動詞",
  "hanja": "付託",
  "meaning_zh": "拜託、請託",
  "example_ko": "친구에게 부탁했어요.",
  "example_zh": "拜託了朋友。"
 },
 {
  "id": "v_2593",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "거절하다",
  "pos": "動詞",
  "hanja": "拒絶",
  "meaning_zh": "拒絕",
  "example_ko": "부탁을 거절하기가 어려워요.",
  "example_zh": "很難拒絕別人的請託。"
 },
 {
  "id": "v_2594",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "도움",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "幫助",
  "example_ko": "도움이 필요하면 말하세요.",
  "example_zh": "需要幫忙的話請說。"
 },
 {
  "id": "v_2595",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "신경",
  "pos": "名詞",
  "hanja": "神經",
  "meaning_zh": "神經；在意（신경 쓰다：在意、費心）",
  "example_ko": "다른 사람 말에 신경 쓰지 마세요.",
  "example_zh": "別在意別人說的話。"
 },
 {
  "id": "v_2596",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "믿다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "相信、信任",
  "example_ko": "저는 친구를 믿어요.",
  "example_zh": "我相信朋友。"
 },
 {
  "id": "v_2597",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "신뢰",
  "pos": "名詞",
  "hanja": "信賴",
  "meaning_zh": "信賴、信任",
  "example_ko": "신뢰가 제일 중요해요.",
  "example_zh": "信任最重要。"
 },
 {
  "id": "v_2598",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "소개받다",
  "pos": "動詞",
  "hanja": "紹介",
  "meaning_zh": "被介紹、經人介紹認識",
  "example_ko": "친구에게 좋은 사람을 소개받았어요.",
  "example_zh": "朋友介紹了一個不錯的人給我。"
 },
 {
  "id": "v_2599",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "모임",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "聚會",
  "example_ko": "이번 주에 동창 모임이 있어요.",
  "example_zh": "這週有同學會。"
 },
 {
  "id": "v_2600",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "인연",
  "pos": "名詞",
  "hanja": "因緣",
  "meaning_zh": "緣分",
  "example_ko": "우리가 만난 건 인연이에요.",
  "example_zh": "我們相遇是緣分。"
 },
 {
  "id": "v_2601",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "만남",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "相遇、見面",
  "example_ko": "좋은 만남이었어요.",
  "example_zh": "是一次很好的相遇。"
 },
 {
  "id": "v_2602",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "소문",
  "pos": "名詞",
  "hanja": "所聞",
  "meaning_zh": "傳聞、謠言",
  "example_ko": "이상한 소문이 났어요.",
  "example_zh": "傳出了奇怪的傳聞。"
 },
 {
  "id": "v_2603",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "험담",
  "pos": "名詞",
  "hanja": "險談",
  "meaning_zh": "說壞話、背後批評",
  "example_ko": "다른 사람 험담을 하지 마세요.",
  "example_zh": "不要說別人壞話。"
 },
 {
  "id": "v_2604",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "따돌리다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "排擠、孤立",
  "example_ko": "친구를 따돌리면 안 돼요.",
  "example_zh": "不可以排擠朋友。"
 },
 {
  "id": "v_2605",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "존댓말",
  "pos": "名詞",
  "hanja": "尊待",
  "meaning_zh": "敬語",
  "example_ko": "처음 만난 사람에게는 존댓말을 써요.",
  "example_zh": "對初次見面的人用敬語。"
 },
 {
  "id": "v_2606",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "반말",
  "pos": "名詞",
  "hanja": "半",
  "meaning_zh": "半語（不用敬語的說法）",
  "example_ko": "친한 친구에게는 반말을 해요.",
  "example_zh": "對好朋友說半語。"
 },
 {
  "id": "v_2607",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "나이",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "年紀、年齡",
  "example_ko": "나이가 어떻게 되세요?",
  "example_zh": "請問您幾歲？"
 },
 {
  "id": "v_2608",
  "level": 2,
  "topic": "人際關係與社交互動",
  "word": "사회생활",
  "pos": "名詞",
  "hanja": "社會生活",
  "meaning_zh": "社會生活（出社會、職場人際）",
  "example_ko": "사회생활은 쉽지 않아요.",
  "example_zh": "出社會不容易。"
 },
 {
  "id": "v_2609",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "연애",
  "pos": "名詞",
  "hanja": "戀愛",
  "meaning_zh": "戀愛、談戀愛",
  "example_ko": "요즘 연애하고 있어요.",
  "example_zh": "最近在談戀愛。"
 },
 {
  "id": "v_2610",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "데이트",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "約會",
  "example_ko": "주말에 데이트를 했어요.",
  "example_zh": "週末去約會了。"
 },
 {
  "id": "v_2611",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "고백하다",
  "pos": "動詞",
  "hanja": "告白",
  "meaning_zh": "告白",
  "example_ko": "좋아하는 사람에게 고백했어요.",
  "example_zh": "向喜歡的人告白了。"
 },
 {
  "id": "v_2612",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "반하다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "愛上、迷上",
  "example_ko": "그 사람한테 첫눈에 반했어요.",
  "example_zh": "對那個人一見鍾情。"
 },
 {
  "id": "v_2613",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "짝사랑",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "單戀、暗戀",
  "example_ko": "고등학교 때 짝사랑을 했어요.",
  "example_zh": "高中的時候暗戀過一個人。"
 },
 {
  "id": "v_2614",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "첫사랑",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "初戀",
  "example_ko": "첫사랑을 잊을 수 없어요.",
  "example_zh": "忘不了初戀。"
 },
 {
  "id": "v_2615",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "애인",
  "pos": "名詞",
  "hanja": "愛人",
  "meaning_zh": "戀人、男女朋友",
  "example_ko": "애인 있어요?",
  "example_zh": "你有男/女朋友嗎？"
 },
 {
  "id": "v_2616",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "연인",
  "pos": "名詞",
  "hanja": "戀人",
  "meaning_zh": "情侶、戀人",
  "example_ko": "공원에 연인들이 많아요.",
  "example_zh": "公園裡有很多情侶。"
 },
 {
  "id": "v_2617",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "소개팅",
  "pos": "名詞",
  "hanja": "紹介",
  "meaning_zh": "聯誼、（朋友介紹的）一對一相親",
  "example_ko": "주말에 소개팅이 있어요.",
  "example_zh": "週末有一場聯誼。"
 },
 {
  "id": "v_2618",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "맞선",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "相親（為結婚而見面）",
  "example_ko": "부모님이 맞선을 보라고 하셨어요.",
  "example_zh": "爸媽要我去相親。"
 },
 {
  "id": "v_2619",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "그립다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "想念、懷念",
  "example_ko": "고향이 그리워요.",
  "example_zh": "好想念故鄉。"
 },
 {
  "id": "v_2620",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "설레다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "心動、興奮期待",
  "example_ko": "첫 데이트라서 설레요.",
  "example_zh": "因為是第一次約會，很心動。"
 },
 {
  "id": "v_2621",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "두근거리다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "（心）怦怦跳",
  "example_ko": "가슴이 두근거려요.",
  "example_zh": "心怦怦跳。"
 },
 {
  "id": "v_2622",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "헤어지다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "分開、分手",
  "example_ko": "남자 친구와 헤어졌어요.",
  "example_zh": "和男朋友分手了。"
 },
 {
  "id": "v_2623",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "이별",
  "pos": "名詞",
  "hanja": "離別",
  "meaning_zh": "離別、分手",
  "example_ko": "이별은 언제나 슬퍼요.",
  "example_zh": "離別總是令人難過。"
 },
 {
  "id": "v_2624",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "차이다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "被甩",
  "example_ko": "여자 친구한테 차였어요.",
  "example_zh": "被女朋友甩了。"
 },
 {
  "id": "v_2625",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "프러포즈",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "求婚",
  "example_ko": "바닷가에서 프러포즈를 했어요.",
  "example_zh": "在海邊求婚了。"
 },
 {
  "id": "v_2626",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "약혼",
  "pos": "名詞",
  "hanja": "約婚",
  "meaning_zh": "訂婚",
  "example_ko": "두 사람은 다음 달에 약혼해요.",
  "example_zh": "兩個人下個月訂婚。"
 },
 {
  "id": "v_2627",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "결혼식",
  "pos": "名詞",
  "hanja": "結婚式",
  "meaning_zh": "婚禮",
  "example_ko": "친구 결혼식에 갔어요.",
  "example_zh": "去了朋友的婚禮。"
 },
 {
  "id": "v_2628",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "신랑",
  "pos": "名詞",
  "hanja": "新郞",
  "meaning_zh": "新郎",
  "example_ko": "신랑이 아주 멋있어요.",
  "example_zh": "新郎很帥。"
 },
 {
  "id": "v_2629",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "신부",
  "pos": "名詞",
  "hanja": "新婦",
  "meaning_zh": "新娘",
  "example_ko": "신부가 정말 아름다워요.",
  "example_zh": "新娘真美。"
 },
 {
  "id": "v_2630",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "백일",
  "pos": "名詞",
  "hanja": "百日",
  "meaning_zh": "（交往）一百天；百日（嬰兒）",
  "example_ko": "오늘은 우리가 사귄 지 백일이에요.",
  "example_zh": "今天是我們交往一百天。"
 },
 {
  "id": "v_2631",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "커플링",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "情侶對戒",
  "example_ko": "커플링을 맞췄어요.",
  "example_zh": "訂做了情侶對戒。"
 },
 {
  "id": "v_2632",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "손잡다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "牽手",
  "example_ko": "손잡고 공원을 걸었어요.",
  "example_zh": "牽著手在公園散步。"
 },
 {
  "id": "v_2633",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "안다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "抱、擁抱",
  "example_ko": "아이를 꼭 안아 줬어요.",
  "example_zh": "緊緊抱住了孩子。"
 },
 {
  "id": "v_2634",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "뽀뽀",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "親親、親一下",
  "example_ko": "아기가 엄마에게 뽀뽀했어요.",
  "example_zh": "寶寶親了媽媽一下。"
 },
 {
  "id": "v_2635",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "사랑스럽다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "惹人憐愛、可愛",
  "example_ko": "아기가 정말 사랑스러워요.",
  "example_zh": "寶寶真惹人愛。"
 },
 {
  "id": "v_2636",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "외롭다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "寂寞、孤單",
  "example_ko": "혼자 있으면 외로워요.",
  "example_zh": "一個人的時候很寂寞。"
 },
 {
  "id": "v_2637",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "솔로",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "單身（沒有男女朋友）",
  "example_ko": "저는 아직 솔로예요.",
  "example_zh": "我還是單身。"
 },
 {
  "id": "v_2638",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "이상형",
  "pos": "名詞",
  "hanja": "理想型",
  "meaning_zh": "理想型",
  "example_ko": "이상형이 어떻게 돼요?",
  "example_zh": "你的理想型是怎樣的？"
 },
 {
  "id": "v_2639",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "매력",
  "pos": "名詞",
  "hanja": "魅力",
  "meaning_zh": "魅力",
  "example_ko": "웃는 모습이 매력이에요.",
  "example_zh": "笑起來的樣子很有魅力。"
 },
 {
  "id": "v_2640",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "진심",
  "pos": "名詞",
  "hanja": "眞心",
  "meaning_zh": "真心",
  "example_ko": "진심으로 사랑해요.",
  "example_zh": "我真心愛你。"
 },
 {
  "id": "v_2641",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "표현하다",
  "pos": "動詞",
  "hanja": "表現",
  "meaning_zh": "表達、表現",
  "example_ko": "마음을 말로 표현하기 어려워요.",
  "example_zh": "很難用言語表達心意。"
 },
 {
  "id": "v_2642",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "바람피우다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "劈腿、外遇",
  "example_ko": "바람피우는 사람은 싫어요.",
  "example_zh": "我討厭會劈腿的人。"
 },
 {
  "id": "v_2643",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "눈치",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "眼色、察言觀色",
  "example_ko": "그 사람은 눈치가 빨라요.",
  "example_zh": "那個人很會察言觀色。"
 },
 {
  "id": "v_2644",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "사랑",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "愛、愛情",
  "example_ko": "사랑은 서로를 이해하는 거예요.",
  "example_zh": "愛是互相理解。"
 },
 {
  "id": "v_2645",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "짝",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "伴、另一半",
  "example_ko": "좋은 짝을 만나고 싶어요.",
  "example_zh": "想遇到好的另一半。"
 },
 {
  "id": "v_2646",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "word": "신혼여행",
  "pos": "名詞",
  "hanja": "新婚旅行",
  "meaning_zh": "蜜月旅行",
  "example_ko": "신혼여행으로 제주도에 갔어요.",
  "example_zh": "蜜月旅行去了濟州島。"
 },
 {
  "id": "v_2647",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "학기",
  "pos": "名詞",
  "hanja": "學期",
  "meaning_zh": "學期",
  "example_ko": "이번 학기에 다섯 과목을 들어요.",
  "example_zh": "這學期修五門課。"
 },
 {
  "id": "v_2648",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "개학",
  "pos": "名詞",
  "hanja": "開學",
  "meaning_zh": "開學",
  "example_ko": "다음 주에 개학해요.",
  "example_zh": "下週開學。"
 },
 {
  "id": "v_2649",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "수강신청",
  "pos": "名詞",
  "hanja": "受講申請",
  "meaning_zh": "選課",
  "example_ko": "수강신청을 빨리 해야 해요.",
  "example_zh": "要趕快選課。"
 },
 {
  "id": "v_2650",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "전공",
  "pos": "名詞",
  "hanja": "專攻",
  "meaning_zh": "主修",
  "example_ko": "제 전공은 한국어예요.",
  "example_zh": "我的主修是韓文。"
 },
 {
  "id": "v_2651",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "과목",
  "pos": "名詞",
  "hanja": "科目",
  "meaning_zh": "科目",
  "example_ko": "제일 좋아하는 과목이 뭐예요?",
  "example_zh": "最喜歡的科目是什麼？"
 },
 {
  "id": "v_2652",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "강의",
  "pos": "名詞",
  "hanja": "講義",
  "meaning_zh": "（大學）課、講課",
  "example_ko": "오늘 강의는 열 시에 시작해요.",
  "example_zh": "今天的課十點開始。"
 },
 {
  "id": "v_2653",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "교수",
  "pos": "名詞",
  "hanja": "敎授",
  "meaning_zh": "教授",
  "example_ko": "교수님께 질문했어요.",
  "example_zh": "向教授提問了。"
 },
 {
  "id": "v_2654",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "과제",
  "pos": "名詞",
  "hanja": "課題",
  "meaning_zh": "作業、報告",
  "example_ko": "과제를 이메일로 냈어요.",
  "example_zh": "用電子郵件交了報告。"
 },
 {
  "id": "v_2655",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "발표",
  "pos": "名詞",
  "hanja": "發表",
  "meaning_zh": "（上台）報告、發表",
  "example_ko": "내일 수업에서 발표를 해요.",
  "example_zh": "明天要在課堂上報告。"
 },
 {
  "id": "v_2656",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "중간고사",
  "pos": "名詞",
  "hanja": "中間考査",
  "meaning_zh": "期中考",
  "example_ko": "중간고사가 다음 주예요.",
  "example_zh": "期中考在下週。"
 },
 {
  "id": "v_2657",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "기말고사",
  "pos": "名詞",
  "hanja": "期末考査",
  "meaning_zh": "期末考",
  "example_ko": "기말고사가 끝났어요.",
  "example_zh": "期末考考完了。"
 },
 {
  "id": "v_2658",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "시험지",
  "pos": "名詞",
  "hanja": "試驗紙",
  "meaning_zh": "考卷",
  "example_ko": "시험지에 이름을 쓰세요.",
  "example_zh": "請在考卷上寫名字。"
 },
 {
  "id": "v_2659",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "점수",
  "pos": "名詞",
  "hanja": "點數",
  "meaning_zh": "分數",
  "example_ko": "시험 점수가 잘 나왔어요.",
  "example_zh": "考試分數很好。"
 },
 {
  "id": "v_2660",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "성적",
  "pos": "名詞",
  "hanja": "成績",
  "meaning_zh": "成績",
  "example_ko": "성적이 많이 올랐어요.",
  "example_zh": "成績進步很多。"
 },
 {
  "id": "v_2661",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "합격",
  "pos": "名詞",
  "hanja": "合格",
  "meaning_zh": "及格、考上",
  "example_ko": "시험에 합격했어요!",
  "example_zh": "考試通過了！"
 },
 {
  "id": "v_2662",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "불합격",
  "pos": "名詞",
  "hanja": "不合格",
  "meaning_zh": "不及格、落榜",
  "example_ko": "불합격해서 다시 준비해요.",
  "example_zh": "沒考上，所以重新準備。"
 },
 {
  "id": "v_2663",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "장학금",
  "pos": "名詞",
  "hanja": "奬學金",
  "meaning_zh": "獎學金",
  "example_ko": "장학금을 받았어요.",
  "example_zh": "拿到了獎學金。"
 },
 {
  "id": "v_2664",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "등록금",
  "pos": "名詞",
  "hanja": "登錄金",
  "meaning_zh": "學費、註冊費",
  "example_ko": "등록금이 너무 비싸요.",
  "example_zh": "學費太貴了。"
 },
 {
  "id": "v_2665",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "기숙사",
  "pos": "名詞",
  "hanja": "寄宿舍",
  "meaning_zh": "宿舍",
  "example_ko": "학교 기숙사에 살아요.",
  "example_zh": "住在學校宿舍。"
 },
 {
  "id": "v_2666",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "학생증",
  "pos": "名詞",
  "hanja": "學生證",
  "meaning_zh": "學生證",
  "example_ko": "학생증이 있으면 할인돼요.",
  "example_zh": "有學生證可以打折。"
 },
 {
  "id": "v_2667",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "출석",
  "pos": "名詞",
  "hanja": "出席",
  "meaning_zh": "出席、點名",
  "example_ko": "교수님이 출석을 불렀어요.",
  "example_zh": "教授點名了。"
 },
 {
  "id": "v_2668",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "결석",
  "pos": "名詞",
  "hanja": "缺席",
  "meaning_zh": "缺席",
  "example_ko": "아파서 결석했어요.",
  "example_zh": "生病所以缺席了。"
 },
 {
  "id": "v_2669",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "졸업",
  "pos": "名詞",
  "hanja": "卒業",
  "meaning_zh": "畢業",
  "example_ko": "내년 봄에 졸업해요.",
  "example_zh": "明年春天畢業。"
 },
 {
  "id": "v_2670",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "입학",
  "pos": "名詞",
  "hanja": "入學",
  "meaning_zh": "入學",
  "example_ko": "올해 대학교에 입학했어요.",
  "example_zh": "今年進了大學。"
 },
 {
  "id": "v_2671",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "외우다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "背、背誦",
  "example_ko": "단어를 매일 외워요.",
  "example_zh": "每天背單字。"
 },
 {
  "id": "v_2672",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "복습하다",
  "pos": "動詞",
  "hanja": "復習",
  "meaning_zh": "複習",
  "example_ko": "수업이 끝나면 바로 복습해요.",
  "example_zh": "下課後馬上複習。"
 },
 {
  "id": "v_2673",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "예습하다",
  "pos": "動詞",
  "hanja": "豫習",
  "meaning_zh": "預習",
  "example_ko": "내일 배울 내용을 예습했어요.",
  "example_zh": "預習了明天要學的內容。"
 },
 {
  "id": "v_2674",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "열심히",
  "pos": "副詞",
  "hanja": "熱心",
  "meaning_zh": "認真地、努力地",
  "example_ko": "열심히 공부해요.",
  "example_zh": "認真讀書。"
 },
 {
  "id": "v_2675",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "필기하다",
  "pos": "動詞",
  "hanja": "筆記",
  "meaning_zh": "做筆記",
  "example_ko": "수업 시간에 열심히 필기해요.",
  "example_zh": "上課時認真做筆記。"
 },
 {
  "id": "v_2676",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "커닝",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "作弊（考試）",
  "example_ko": "시험에서 커닝하면 안 돼요.",
  "example_zh": "考試不可以作弊。"
 },
 {
  "id": "v_2677",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "문제집",
  "pos": "名詞",
  "hanja": "問題集",
  "meaning_zh": "題本、習題集",
  "example_ko": "서점에서 문제집을 샀어요.",
  "example_zh": "在書店買了題本。"
 },
 {
  "id": "v_2678",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "정답",
  "pos": "名詞",
  "hanja": "正答",
  "meaning_zh": "正確答案",
  "example_ko": "정답을 맞혔어요.",
  "example_zh": "答對了。"
 },
 {
  "id": "v_2679",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "캠퍼스",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "校園",
  "example_ko": "캠퍼스가 아주 넓어요.",
  "example_zh": "校園很大。"
 },
 {
  "id": "v_2680",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "강의실",
  "pos": "名詞",
  "hanja": "講義室",
  "meaning_zh": "（大學）教室",
  "example_ko": "강의실이 몇 층이에요?",
  "example_zh": "教室在幾樓？"
 },
 {
  "id": "v_2681",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "휴학",
  "pos": "名詞",
  "hanja": "休學",
  "meaning_zh": "休學",
  "example_ko": "일 년 동안 휴학했어요.",
  "example_zh": "休學了一年。"
 },
 {
  "id": "v_2682",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "학점",
  "pos": "名詞",
  "hanja": "學點",
  "meaning_zh": "學分；（大學）成績",
  "example_ko": "이번 학기 학점이 좋아요.",
  "example_zh": "這學期成績很好。"
 },
 {
  "id": "v_2683",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "객관식",
  "pos": "名詞",
  "hanja": "客觀式",
  "meaning_zh": "選擇題",
  "example_ko": "객관식 문제는 쉬웠어요.",
  "example_zh": "選擇題很簡單。"
 },
 {
  "id": "v_2684",
  "level": 2,
  "topic": "學校生活與考試準備",
  "word": "주관식",
  "pos": "名詞",
  "hanja": "主觀式",
  "meaning_zh": "申論題、問答題",
  "example_ko": "주관식 문제가 어려웠어요.",
  "example_zh": "申論題很難。"
 },
 {
  "id": "v_2685",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "동아리",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "（學校）社團",
  "example_ko": "사진 동아리에 들어갔어요.",
  "example_zh": "加入了攝影社。"
 },
 {
  "id": "v_2686",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "동호회",
  "pos": "名詞",
  "hanja": "同好會",
  "meaning_zh": "同好會",
  "example_ko": "등산 동호회에서 활동해요.",
  "example_zh": "在登山同好會參加活動。"
 },
 {
  "id": "v_2687",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "가입하다",
  "pos": "動詞",
  "hanja": "加入",
  "meaning_zh": "加入（會員、社團）",
  "example_ko": "테니스 동아리에 가입했어요.",
  "example_zh": "加入了網球社。"
 },
 {
  "id": "v_2688",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "활동",
  "pos": "名詞",
  "hanja": "活動",
  "meaning_zh": "活動",
  "example_ko": "동아리 활동이 재미있어요.",
  "example_zh": "社團活動很有趣。"
 },
 {
  "id": "v_2689",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "기타",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "吉他",
  "example_ko": "기타를 배우고 싶어요.",
  "example_zh": "我想學吉他。"
 },
 {
  "id": "v_2690",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "피아노",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "鋼琴",
  "example_ko": "어렸을 때 피아노를 쳤어요.",
  "example_zh": "小時候彈過鋼琴。"
 },
 {
  "id": "v_2691",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "바이올린",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "小提琴",
  "example_ko": "바이올린 소리가 아름다워요.",
  "example_zh": "小提琴的聲音很美。"
 },
 {
  "id": "v_2692",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "드럼",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "鼓、爵士鼓",
  "example_ko": "드럼을 치면 스트레스가 풀려요.",
  "example_zh": "打鼓可以紓壓。"
 },
 {
  "id": "v_2693",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "악기",
  "pos": "名詞",
  "hanja": "樂器",
  "meaning_zh": "樂器",
  "example_ko": "어떤 악기를 연주할 수 있어요?",
  "example_zh": "你會演奏什麼樂器？"
 },
 {
  "id": "v_2694",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "연주하다",
  "pos": "動詞",
  "hanja": "演奏",
  "meaning_zh": "演奏",
  "example_ko": "친구가 피아노를 연주했어요.",
  "example_zh": "朋友演奏了鋼琴。"
 },
 {
  "id": "v_2695",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "미술",
  "pos": "名詞",
  "hanja": "美術",
  "meaning_zh": "美術",
  "example_ko": "미술 시간에 그림을 그렸어요.",
  "example_zh": "美術課畫了畫。"
 },
 {
  "id": "v_2696",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "촬영하다",
  "pos": "動詞",
  "hanja": "撮影",
  "meaning_zh": "拍攝",
  "example_ko": "공원에서 사진을 촬영했어요.",
  "example_zh": "在公園拍了照片。"
 },
 {
  "id": "v_2697",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "서예",
  "pos": "名詞",
  "hanja": "書藝",
  "meaning_zh": "書法",
  "example_ko": "할아버지께 서예를 배워요.",
  "example_zh": "跟爺爺學書法。"
 },
 {
  "id": "v_2698",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "뜨개질",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "編織（毛線）",
  "example_ko": "겨울에는 뜨개질을 해요.",
  "example_zh": "冬天會織毛線。"
 },
 {
  "id": "v_2699",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "댄스",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "（流行）舞蹈",
  "example_ko": "케이팝 댄스를 배우고 있어요.",
  "example_zh": "正在學 K-pop 舞蹈。"
 },
 {
  "id": "v_2700",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "합창",
  "pos": "名詞",
  "hanja": "合唱",
  "meaning_zh": "合唱",
  "example_ko": "합창 대회에 나갔어요.",
  "example_zh": "參加了合唱比賽。"
 },
 {
  "id": "v_2701",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "연습하다",
  "pos": "動詞",
  "hanja": "練習",
  "meaning_zh": "練習",
  "example_ko": "매일 한 시간씩 연습해요.",
  "example_zh": "每天練習一個小時。"
 },
 {
  "id": "v_2702",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "실력",
  "pos": "名詞",
  "hanja": "實力",
  "meaning_zh": "實力、能力",
  "example_ko": "한국어 실력이 많이 늘었어요.",
  "example_zh": "韓文實力進步很多。"
 },
 {
  "id": "v_2703",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "늘다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "增加、進步",
  "example_ko": "요리 실력이 늘었어요.",
  "example_zh": "廚藝進步了。"
 },
 {
  "id": "v_2704",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "재능",
  "pos": "名詞",
  "hanja": "才能",
  "meaning_zh": "才能、天賦",
  "example_ko": "그림에 재능이 있어요.",
  "example_zh": "有畫畫的天分。"
 },
 {
  "id": "v_2705",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "소질",
  "pos": "名詞",
  "hanja": "素質",
  "meaning_zh": "天分、天資",
  "example_ko": "저는 음악에 소질이 없어요.",
  "example_zh": "我沒有音樂天分。"
 },
 {
  "id": "v_2706",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "대회",
  "pos": "名詞",
  "hanja": "大會",
  "meaning_zh": "比賽、大賽",
  "example_ko": "말하기 대회에 참가했어요.",
  "example_zh": "參加了演講比賽。"
 },
 {
  "id": "v_2707",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "참가하다",
  "pos": "動詞",
  "hanja": "參加",
  "meaning_zh": "參加（比賽、活動）",
  "example_ko": "마라톤 대회에 참가했어요.",
  "example_zh": "參加了馬拉松比賽。"
 },
 {
  "id": "v_2708",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "우승하다",
  "pos": "動詞",
  "hanja": "優勝",
  "meaning_zh": "獲得冠軍",
  "example_ko": "우리 팀이 우승했어요!",
  "example_zh": "我們隊得冠軍了！"
 },
 {
  "id": "v_2709",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "상금",
  "pos": "名詞",
  "hanja": "賞金",
  "meaning_zh": "獎金",
  "example_ko": "상금으로 십만 원을 받았어요.",
  "example_zh": "得到十萬韓元的獎金。"
 },
 {
  "id": "v_2710",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "레슨",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "（才藝）課、個別指導",
  "example_ko": "일주일에 한 번 피아노 레슨을 받아요.",
  "example_zh": "一週上一次鋼琴課。"
 },
 {
  "id": "v_2711",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "학원",
  "pos": "名詞",
  "hanja": "學院",
  "meaning_zh": "補習班、才藝班",
  "example_ko": "영어 학원에 다녀요.",
  "example_zh": "去上英文補習班。"
 },
 {
  "id": "v_2712",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "강사",
  "pos": "名詞",
  "hanja": "講師",
  "meaning_zh": "講師",
  "example_ko": "학원 강사가 친절해요.",
  "example_zh": "補習班講師很親切。"
 },
 {
  "id": "v_2713",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "초보자",
  "pos": "名詞",
  "hanja": "初步者",
  "meaning_zh": "初學者、新手",
  "example_ko": "초보자도 쉽게 배울 수 있어요.",
  "example_zh": "新手也能輕鬆學會。"
 },
 {
  "id": "v_2714",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "수준",
  "pos": "名詞",
  "hanja": "水準",
  "meaning_zh": "程度、水準",
  "example_ko": "제 수준에 맞는 책을 찾아요.",
  "example_zh": "找適合我程度的書。"
 },
 {
  "id": "v_2715",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "꾸준히",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "持續地、不間斷地",
  "example_ko": "꾸준히 연습하면 잘할 수 있어요.",
  "example_zh": "持續練習就能做好。"
 },
 {
  "id": "v_2716",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "체험",
  "pos": "名詞",
  "hanja": "體驗",
  "meaning_zh": "體驗",
  "example_ko": "도자기 만들기 체험을 했어요.",
  "example_zh": "體驗了做陶瓷。"
 },
 {
  "id": "v_2717",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "모집하다",
  "pos": "動詞",
  "hanja": "募集",
  "meaning_zh": "招募",
  "example_ko": "새 회원을 모집하고 있어요.",
  "example_zh": "正在招募新會員。"
 },
 {
  "id": "v_2718",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "회원",
  "pos": "名詞",
  "hanja": "會員",
  "meaning_zh": "會員",
  "example_ko": "동호회 회원이 서른 명이에요.",
  "example_zh": "同好會有三十名會員。"
 },
 {
  "id": "v_2719",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "회비",
  "pos": "名詞",
  "hanja": "會費",
  "meaning_zh": "會費",
  "example_ko": "한 달 회비는 만 원이에요.",
  "example_zh": "一個月會費一萬韓元。"
 },
 {
  "id": "v_2720",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "연습실",
  "pos": "名詞",
  "hanja": "練習室",
  "meaning_zh": "練習室",
  "example_ko": "연습실에서 기타를 쳐요.",
  "example_zh": "在練習室彈吉他。"
 },
 {
  "id": "v_2721",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "무대",
  "pos": "名詞",
  "hanja": "舞臺",
  "meaning_zh": "舞台",
  "example_ko": "처음으로 무대에 섰어요.",
  "example_zh": "第一次站上舞台。"
 },
 {
  "id": "v_2722",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "word": "악보",
  "pos": "名詞",
  "hanja": "樂譜",
  "meaning_zh": "樂譜",
  "example_ko": "악보를 보면서 연주해요.",
  "example_zh": "看著樂譜演奏。"
 },
 {
  "id": "v_2723",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "여행지",
  "pos": "名詞",
  "hanja": "旅行地",
  "meaning_zh": "旅遊地點",
  "example_ko": "추천하는 여행지가 있어요?",
  "example_zh": "有推薦的旅遊地點嗎？"
 },
 {
  "id": "v_2724",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "관광",
  "pos": "名詞",
  "hanja": "觀光",
  "meaning_zh": "觀光",
  "example_ko": "서울 시내 관광을 했어요.",
  "example_zh": "在首爾市區觀光。"
 },
 {
  "id": "v_2725",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "관광지",
  "pos": "名詞",
  "hanja": "觀光地",
  "meaning_zh": "觀光景點",
  "example_ko": "제주도는 유명한 관광지예요.",
  "example_zh": "濟州島是有名的觀光景點。"
 },
 {
  "id": "v_2726",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "관광객",
  "pos": "名詞",
  "hanja": "觀光客",
  "meaning_zh": "觀光客",
  "example_ko": "명동에는 관광객이 많아요.",
  "example_zh": "明洞有很多觀光客。"
 },
 {
  "id": "v_2727",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "가이드",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "導遊",
  "example_ko": "가이드가 설명해 줬어요.",
  "example_zh": "導遊幫我們做了說明。"
 },
 {
  "id": "v_2728",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "지도",
  "pos": "名詞",
  "hanja": "地圖",
  "meaning_zh": "地圖",
  "example_ko": "지도를 보고 찾아갔어요.",
  "example_zh": "看著地圖找過去。"
 },
 {
  "id": "v_2729",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "일정",
  "pos": "名詞",
  "hanja": "日程",
  "meaning_zh": "行程",
  "example_ko": "여행 일정을 짰어요.",
  "example_zh": "排好了旅遊行程。"
 },
 {
  "id": "v_2730",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "박물관",
  "pos": "名詞",
  "hanja": "博物館",
  "meaning_zh": "博物館",
  "example_ko": "국립중앙박물관에 갔어요.",
  "example_zh": "去了國立中央博物館。"
 },
 {
  "id": "v_2731",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "미술관",
  "pos": "名詞",
  "hanja": "美術館",
  "meaning_zh": "美術館",
  "example_ko": "미술관에서 그림을 봤어요.",
  "example_zh": "在美術館看了畫。"
 },
 {
  "id": "v_2732",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "놀이공원",
  "pos": "名詞",
  "hanja": "公園",
  "meaning_zh": "遊樂園",
  "example_ko": "놀이공원에서 놀이기구를 탔어요.",
  "example_zh": "在遊樂園玩了遊樂設施。"
 },
 {
  "id": "v_2733",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "기념품",
  "pos": "名詞",
  "hanja": "紀念品",
  "meaning_zh": "紀念品",
  "example_ko": "친구에게 줄 기념품을 샀어요.",
  "example_zh": "買了要送朋友的紀念品。"
 },
 {
  "id": "v_2734",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "특산품",
  "pos": "名詞",
  "hanja": "特産品",
  "meaning_zh": "特產",
  "example_ko": "제주도 특산품은 귤이에요.",
  "example_zh": "濟州島的特產是橘子。"
 },
 {
  "id": "v_2735",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "명소",
  "pos": "名詞",
  "hanja": "名所",
  "meaning_zh": "名勝、知名景點",
  "example_ko": "이곳은 사진 명소예요.",
  "example_zh": "這裡是拍照名勝。"
 },
 {
  "id": "v_2736",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "구경하다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "參觀、逛、看熱鬧",
  "example_ko": "시장을 구경했어요.",
  "example_zh": "逛了市場。"
 },
 {
  "id": "v_2737",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "둘러보다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "四處看看、環顧",
  "example_ko": "동네를 천천히 둘러봤어요.",
  "example_zh": "慢慢地在社區四處看看。"
 },
 {
  "id": "v_2738",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "안내소",
  "pos": "名詞",
  "hanja": "案內所",
  "meaning_zh": "服務處、詢問處",
  "example_ko": "관광 안내소에서 지도를 받았어요.",
  "example_zh": "在旅遊服務處拿了地圖。"
 },
 {
  "id": "v_2739",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "입장료",
  "pos": "名詞",
  "hanja": "入場料",
  "meaning_zh": "門票（費用）",
  "example_ko": "입장료가 얼마예요?",
  "example_zh": "門票多少錢？"
 },
 {
  "id": "v_2740",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "예매하다",
  "pos": "動詞",
  "hanja": "豫買",
  "meaning_zh": "預購（票）",
  "example_ko": "기차표를 미리 예매했어요.",
  "example_zh": "事先預購了火車票。"
 },
 {
  "id": "v_2741",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "패키지여행",
  "pos": "名詞",
  "hanja": "旅行",
  "meaning_zh": "跟團旅行",
  "example_ko": "부모님은 패키지여행을 좋아하세요.",
  "example_zh": "爸媽喜歡跟團旅行。"
 },
 {
  "id": "v_2742",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "자유여행",
  "pos": "名詞",
  "hanja": "自由旅行",
  "meaning_zh": "自由行",
  "example_ko": "저는 자유여행이 좋아요.",
  "example_zh": "我喜歡自由行。"
 },
 {
  "id": "v_2743",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "배낭여행",
  "pos": "名詞",
  "hanja": "背囊旅行",
  "meaning_zh": "背包旅行",
  "example_ko": "대학생 때 유럽으로 배낭여행을 갔어요.",
  "example_zh": "大學時去歐洲背包旅行。"
 },
 {
  "id": "v_2744",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "렌터카",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "租車",
  "example_ko": "제주도에서 렌터카를 빌렸어요.",
  "example_zh": "在濟州島租了車。"
 },
 {
  "id": "v_2745",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "코스",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "路線、行程",
  "example_ko": "이 코스는 반나절이면 돼요.",
  "example_zh": "這條路線半天就可以走完。"
 },
 {
  "id": "v_2746",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "추천하다",
  "pos": "動詞",
  "hanja": "推薦",
  "meaning_zh": "推薦",
  "example_ko": "맛있는 식당을 추천해 주세요.",
  "example_zh": "請推薦好吃的餐廳。"
 },
 {
  "id": "v_2747",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "전통",
  "pos": "名詞",
  "hanja": "傳統",
  "meaning_zh": "傳統",
  "example_ko": "한국의 전통 음식을 먹어 봤어요.",
  "example_zh": "吃過韓國的傳統食物。"
 },
 {
  "id": "v_2748",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "문화",
  "pos": "名詞",
  "hanja": "文化",
  "meaning_zh": "文化",
  "example_ko": "다른 나라의 문화를 배우는 것이 재미있어요.",
  "example_zh": "學習別國的文化很有趣。"
 },
 {
  "id": "v_2749",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "야경",
  "pos": "名詞",
  "hanja": "夜景",
  "meaning_zh": "夜景",
  "example_ko": "남산에서 본 야경이 멋있었어요.",
  "example_zh": "在南山看到的夜景很美。"
 },
 {
  "id": "v_2750",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "맛집",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "美食名店、好吃的店",
  "example_ko": "이 근처에 맛집이 많아요.",
  "example_zh": "這附近好吃的店很多。"
 },
 {
  "id": "v_2751",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "골목",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "巷子",
  "example_ko": "골목에 예쁜 카페가 있어요.",
  "example_zh": "巷子裡有漂亮的咖啡廳。"
 },
 {
  "id": "v_2752",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "한옥",
  "pos": "名詞",
  "hanja": "韓屋",
  "meaning_zh": "韓屋（韓國傳統房屋）",
  "example_ko": "한옥에서 하룻밤 묵었어요.",
  "example_zh": "在韓屋住了一晚。"
 },
 {
  "id": "v_2753",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "궁",
  "pos": "名詞",
  "hanja": "宮",
  "meaning_zh": "宮殿",
  "example_ko": "경복궁은 조선의 궁이에요.",
  "example_zh": "景福宮是朝鮮的宮殿。"
 },
 {
  "id": "v_2754",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "당일치기",
  "pos": "名詞",
  "hanja": "當日",
  "meaning_zh": "一日遊",
  "example_ko": "부산으로 당일치기 여행을 갔어요.",
  "example_zh": "去釜山一日遊。"
 },
 {
  "id": "v_2755",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "해외여행",
  "pos": "名詞",
  "hanja": "海外旅行",
  "meaning_zh": "出國旅遊",
  "example_ko": "해외여행은 처음이에요.",
  "example_zh": "第一次出國旅遊。"
 },
 {
  "id": "v_2756",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "국내여행",
  "pos": "名詞",
  "hanja": "國內旅行",
  "meaning_zh": "國內旅遊",
  "example_ko": "이번 휴가에는 국내여행을 해요.",
  "example_zh": "這次休假在國內旅遊。"
 },
 {
  "id": "v_2757",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "휴가",
  "pos": "名詞",
  "hanja": "休暇",
  "meaning_zh": "休假",
  "example_ko": "여름휴가를 받았어요.",
  "example_zh": "拿到了暑假（休假）。"
 },
 {
  "id": "v_2758",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "입장하다",
  "pos": "動詞",
  "hanja": "入場",
  "meaning_zh": "入場、進場",
  "example_ko": "열 시부터 입장할 수 있어요.",
  "example_zh": "十點開始可以入場。"
 },
 {
  "id": "v_2759",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "줄",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "隊伍、排隊（줄을 서다）",
  "example_ko": "맛집 앞에 줄이 길어요.",
  "example_zh": "美食名店前大排長龍。"
 },
 {
  "id": "v_2760",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "word": "여행사",
  "pos": "名詞",
  "hanja": "旅行社",
  "meaning_zh": "旅行社",
  "example_ko": "여행사에서 항공권을 샀어요.",
  "example_zh": "在旅行社買了機票。"
 },
 {
  "id": "v_2761",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "바다",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "海",
  "example_ko": "여름에 바다에 가고 싶어요.",
  "example_zh": "夏天想去海邊。"
 },
 {
  "id": "v_2762",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "강",
  "pos": "名詞",
  "hanja": "江",
  "meaning_zh": "江、河",
  "example_ko": "한강에서 자전거를 탔어요.",
  "example_zh": "在漢江騎了腳踏車。"
 },
 {
  "id": "v_2763",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "호수",
  "pos": "名詞",
  "hanja": "湖水",
  "meaning_zh": "湖",
  "example_ko": "호수가 아주 맑아요.",
  "example_zh": "湖水非常清澈。"
 },
 {
  "id": "v_2764",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "섬",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "島",
  "example_ko": "제주도는 한국에서 가장 큰 섬이에요.",
  "example_zh": "濟州島是韓國最大的島。"
 },
 {
  "id": "v_2765",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "바닷가",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "海邊",
  "example_ko": "바닷가를 산책했어요.",
  "example_zh": "在海邊散步了。"
 },
 {
  "id": "v_2766",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "해변",
  "pos": "名詞",
  "hanja": "海邊",
  "meaning_zh": "海灘",
  "example_ko": "해변에서 수영했어요.",
  "example_zh": "在海灘游泳。"
 },
 {
  "id": "v_2767",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "계곡",
  "pos": "名詞",
  "hanja": "溪谷",
  "meaning_zh": "溪谷",
  "example_ko": "여름에 계곡에 놀러 가요.",
  "example_zh": "夏天去溪谷玩。"
 },
 {
  "id": "v_2768",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "폭포",
  "pos": "名詞",
  "hanja": "瀑布",
  "meaning_zh": "瀑布",
  "example_ko": "폭포 소리가 시원해요.",
  "example_zh": "瀑布的聲音很涼爽。"
 },
 {
  "id": "v_2769",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "숲",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "森林、樹林",
  "example_ko": "숲에서 새소리를 들었어요.",
  "example_zh": "在森林裡聽到鳥叫聲。"
 },
 {
  "id": "v_2770",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "언덕",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "山丘、坡",
  "example_ko": "언덕 위에 집이 있어요.",
  "example_zh": "山丘上有一間房子。"
 },
 {
  "id": "v_2771",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "정상",
  "pos": "名詞",
  "hanja": "頂上",
  "meaning_zh": "山頂、頂峰",
  "example_ko": "산 정상에 올라갔어요.",
  "example_zh": "爬到了山頂。"
 },
 {
  "id": "v_2772",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "동굴",
  "pos": "名詞",
  "hanja": "洞窟",
  "meaning_zh": "洞窟、山洞",
  "example_ko": "동굴 안은 시원해요.",
  "example_zh": "洞窟裡很涼爽。"
 },
 {
  "id": "v_2773",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "사막",
  "pos": "名詞",
  "hanja": "沙漠",
  "meaning_zh": "沙漠",
  "example_ko": "사막에는 비가 거의 안 와요.",
  "example_zh": "沙漠幾乎不下雨。"
 },
 {
  "id": "v_2774",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "들판",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "原野、田野",
  "example_ko": "넓은 들판에 꽃이 피었어요.",
  "example_zh": "廣闊的原野上開滿了花。"
 },
 {
  "id": "v_2775",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "시골",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "鄉下",
  "example_ko": "할머니는 시골에 사세요.",
  "example_zh": "奶奶住在鄉下。"
 },
 {
  "id": "v_2776",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "자연",
  "pos": "名詞",
  "hanja": "自然",
  "meaning_zh": "自然、大自然",
  "example_ko": "자연 속에서 쉬고 싶어요.",
  "example_zh": "想在大自然裡休息。"
 },
 {
  "id": "v_2777",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "경치",
  "pos": "名詞",
  "hanja": "景致",
  "meaning_zh": "景色",
  "example_ko": "여기 경치가 정말 좋아요.",
  "example_zh": "這裡的景色真好。"
 },
 {
  "id": "v_2778",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "풍경",
  "pos": "名詞",
  "hanja": "風景",
  "meaning_zh": "風景",
  "example_ko": "창밖 풍경이 아름다워요.",
  "example_zh": "窗外的風景很美。"
 },
 {
  "id": "v_2779",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "땅",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "土地、地面",
  "example_ko": "땅이 넓고 평평해요.",
  "example_zh": "土地又寬又平。"
 },
 {
  "id": "v_2780",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "흙",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "泥土",
  "example_ko": "신발에 흙이 묻었어요.",
  "example_zh": "鞋子沾到泥土了。"
 },
 {
  "id": "v_2781",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "돌",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "石頭",
  "example_ko": "길에 큰 돌이 있어요.",
  "example_zh": "路上有塊大石頭。"
 },
 {
  "id": "v_2782",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "바위",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "岩石",
  "example_ko": "바위 위에 앉아서 쉬었어요.",
  "example_zh": "坐在岩石上休息。"
 },
 {
  "id": "v_2783",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "모래",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "沙子",
  "example_ko": "아이들이 모래로 성을 만들어요.",
  "example_zh": "孩子們用沙子堆城堡。"
 },
 {
  "id": "v_2784",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "파도",
  "pos": "名詞",
  "hanja": "波濤",
  "meaning_zh": "海浪",
  "example_ko": "오늘은 파도가 높아요.",
  "example_zh": "今天浪很高。"
 },
 {
  "id": "v_2785",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "지구",
  "pos": "名詞",
  "hanja": "地球",
  "meaning_zh": "地球",
  "example_ko": "지구를 지켜야 해요.",
  "example_zh": "我們要守護地球。"
 },
 {
  "id": "v_2786",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "대륙",
  "pos": "名詞",
  "hanja": "大陸",
  "meaning_zh": "大陸、洲",
  "example_ko": "아시아는 가장 큰 대륙이에요.",
  "example_zh": "亞洲是最大的洲。"
 },
 {
  "id": "v_2787",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "반도",
  "pos": "名詞",
  "hanja": "半島",
  "meaning_zh": "半島",
  "example_ko": "한국은 반도 국가예요.",
  "example_zh": "韓國是半島國家。"
 },
 {
  "id": "v_2788",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "지역",
  "pos": "名詞",
  "hanja": "地域",
  "meaning_zh": "地區、區域",
  "example_ko": "이 지역은 겨울에 많이 추워요.",
  "example_zh": "這個地區冬天很冷。"
 },
 {
  "id": "v_2789",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "노을",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "晚霞",
  "example_ko": "바다 위의 노을이 예뻐요.",
  "example_zh": "海上的晚霞很美。"
 },
 {
  "id": "v_2790",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "일출",
  "pos": "名詞",
  "hanja": "日出",
  "meaning_zh": "日出",
  "example_ko": "새해 첫날 일출을 봤어요.",
  "example_zh": "新年第一天看了日出。"
 },
 {
  "id": "v_2791",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "일몰",
  "pos": "名詞",
  "hanja": "日沒",
  "meaning_zh": "日落",
  "example_ko": "일몰 시간은 여섯 시쯤이에요.",
  "example_zh": "日落時間大約六點。"
 },
 {
  "id": "v_2792",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "아름답다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "美麗",
  "example_ko": "가을 산이 아름다워요.",
  "example_zh": "秋天的山很美。"
 },
 {
  "id": "v_2793",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "웅장하다",
  "pos": "形容詞",
  "hanja": "雄壯",
  "meaning_zh": "雄偉、壯觀",
  "example_ko": "설악산은 정말 웅장해요.",
  "example_zh": "雪嶽山真是壯觀。"
 },
 {
  "id": "v_2794",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "높이",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "高度",
  "example_ko": "이 산의 높이는 천 미터예요.",
  "example_zh": "這座山的高度是一千公尺。"
 },
 {
  "id": "v_2795",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "오르다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "爬上、登上；上漲",
  "example_ko": "산에 오르면 기분이 좋아요.",
  "example_zh": "爬上山心情就很好。"
 },
 {
  "id": "v_2796",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "흐르다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "流、流動",
  "example_ko": "강물이 천천히 흘러요.",
  "example_zh": "江水緩緩地流。"
 },
 {
  "id": "v_2797",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "국립공원",
  "pos": "名詞",
  "hanja": "國立公園",
  "meaning_zh": "國家公園",
  "example_ko": "지리산은 국립공원이에요.",
  "example_zh": "智異山是國家公園。"
 },
 {
  "id": "v_2798",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "word": "지평선",
  "pos": "名詞",
  "hanja": "地平線",
  "meaning_zh": "地平線",
  "example_ko": "지평선 너머로 해가 졌어요.",
  "example_zh": "太陽落到地平線的那一頭。"
 },
 {
  "id": "v_2799",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "동물",
  "pos": "名詞",
  "hanja": "動物",
  "meaning_zh": "動物",
  "example_ko": "저는 동물을 좋아해요.",
  "example_zh": "我喜歡動物。"
 },
 {
  "id": "v_2800",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "식물",
  "pos": "名詞",
  "hanja": "植物",
  "meaning_zh": "植物",
  "example_ko": "방에 식물을 키우면 좋아요.",
  "example_zh": "在房間裡養植物很好。"
 },
 {
  "id": "v_2801",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "반려동물",
  "pos": "名詞",
  "hanja": "伴侶動物",
  "meaning_zh": "寵物（同伴動物）",
  "example_ko": "반려동물을 키우는 사람이 많아요.",
  "example_zh": "養寵物的人很多。"
 },
 {
  "id": "v_2802",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "강아지",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "小狗、狗狗",
  "example_ko": "강아지가 꼬리를 흔들어요.",
  "example_zh": "小狗在搖尾巴。"
 },
 {
  "id": "v_2803",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "고양이",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "貓",
  "example_ko": "고양이가 소파에서 자요.",
  "example_zh": "貓在沙發上睡覺。"
 },
 {
  "id": "v_2804",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "토끼",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "兔子",
  "example_ko": "토끼는 당근을 좋아해요.",
  "example_zh": "兔子喜歡紅蘿蔔。"
 },
 {
  "id": "v_2805",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "햄스터",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "倉鼠",
  "example_ko": "햄스터가 아주 작아요.",
  "example_zh": "倉鼠非常小。"
 },
 {
  "id": "v_2806",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "새",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "鳥",
  "example_ko": "아침에 새가 울어요.",
  "example_zh": "早上鳥在叫。"
 },
 {
  "id": "v_2807",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "물고기",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "魚（活的）",
  "example_ko": "어항에 물고기가 있어요.",
  "example_zh": "魚缸裡有魚。"
 },
 {
  "id": "v_2808",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "거북이",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "烏龜",
  "example_ko": "거북이는 오래 살아요.",
  "example_zh": "烏龜活很久。"
 },
 {
  "id": "v_2809",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "키우다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "養、培養",
  "example_ko": "고양이 두 마리를 키워요.",
  "example_zh": "養了兩隻貓。"
 },
 {
  "id": "v_2810",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "먹이",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "（動物的）食物、飼料",
  "example_ko": "물고기에게 먹이를 줬어요.",
  "example_zh": "餵了魚。"
 },
 {
  "id": "v_2811",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "사료",
  "pos": "名詞",
  "hanja": "飼料",
  "meaning_zh": "（寵物）飼料",
  "example_ko": "강아지 사료를 샀어요.",
  "example_zh": "買了狗飼料。"
 },
 {
  "id": "v_2812",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "목줄",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "牽繩、項圈",
  "example_ko": "산책할 때는 목줄을 해야 해요.",
  "example_zh": "散步時要繫牽繩。"
 },
 {
  "id": "v_2813",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "털",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "毛",
  "example_ko": "고양이 털이 옷에 붙었어요.",
  "example_zh": "貓毛黏到衣服上了。"
 },
 {
  "id": "v_2814",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "꼬리",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "尾巴",
  "example_ko": "강아지 꼬리가 짧아요.",
  "example_zh": "小狗的尾巴很短。"
 },
 {
  "id": "v_2815",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "짖다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "（狗）叫、吠",
  "example_ko": "밤에 개가 짖어요.",
  "example_zh": "晚上狗在叫。"
 },
 {
  "id": "v_2816",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "물다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "咬",
  "example_ko": "강아지가 제 손을 물었어요.",
  "example_zh": "小狗咬了我的手。"
 },
 {
  "id": "v_2817",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "동물병원",
  "pos": "名詞",
  "hanja": "動物病院",
  "meaning_zh": "動物醫院",
  "example_ko": "고양이가 아파서 동물병원에 갔어요.",
  "example_zh": "貓生病了，去了動物醫院。"
 },
 {
  "id": "v_2818",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "수의사",
  "pos": "名詞",
  "hanja": "獸醫師",
  "meaning_zh": "獸醫",
  "example_ko": "수의사 선생님이 친절해요.",
  "example_zh": "獸醫很親切。"
 },
 {
  "id": "v_2819",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "예방접종",
  "pos": "名詞",
  "hanja": "豫防接種",
  "meaning_zh": "預防接種、打疫苗",
  "example_ko": "강아지 예방접종을 했어요.",
  "example_zh": "幫小狗打了預防針。"
 },
 {
  "id": "v_2820",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "나무",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "樹、木頭",
  "example_ko": "공원에 큰 나무가 있어요.",
  "example_zh": "公園裡有棵大樹。"
 },
 {
  "id": "v_2821",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "풀",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "草",
  "example_ko": "소가 풀을 먹어요.",
  "example_zh": "牛在吃草。"
 },
 {
  "id": "v_2822",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "잎",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "葉子",
  "example_ko": "나뭇잎이 빨갛게 변했어요.",
  "example_zh": "樹葉變紅了。"
 },
 {
  "id": "v_2823",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "뿌리",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "根",
  "example_ko": "이 나무는 뿌리가 깊어요.",
  "example_zh": "這棵樹的根很深。"
 },
 {
  "id": "v_2824",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "씨",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "種子",
  "example_ko": "봄에 꽃씨를 심었어요.",
  "example_zh": "春天種了花的種子。"
 },
 {
  "id": "v_2825",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "화분",
  "pos": "名詞",
  "hanja": "花盆",
  "meaning_zh": "盆栽、花盆",
  "example_ko": "베란다에 화분이 많아요.",
  "example_zh": "陽台上有很多盆栽。"
 },
 {
  "id": "v_2826",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "심다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "種、栽",
  "example_ko": "마당에 나무를 심었어요.",
  "example_zh": "在院子裡種了樹。"
 },
 {
  "id": "v_2827",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "자라다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "長大、生長",
  "example_ko": "아이가 많이 자랐어요.",
  "example_zh": "孩子長大了很多。"
 },
 {
  "id": "v_2828",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "피다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "（花）開",
  "example_ko": "봄에 벚꽃이 피어요.",
  "example_zh": "春天櫻花盛開。"
 },
 {
  "id": "v_2829",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "시들다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "枯萎",
  "example_ko": "물을 안 줘서 꽃이 시들었어요.",
  "example_zh": "沒澆水，花枯萎了。"
 },
 {
  "id": "v_2830",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "장미",
  "pos": "名詞",
  "hanja": "薔薇",
  "meaning_zh": "玫瑰",
  "example_ko": "빨간 장미를 선물했어요.",
  "example_zh": "送了紅玫瑰。"
 },
 {
  "id": "v_2831",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "해바라기",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "向日葵",
  "example_ko": "해바라기는 해를 보고 자라요.",
  "example_zh": "向日葵朝著太陽生長。"
 },
 {
  "id": "v_2832",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "동물원",
  "pos": "名詞",
  "hanja": "動物園",
  "meaning_zh": "動物園",
  "example_ko": "동물원에서 사자를 봤어요.",
  "example_zh": "在動物園看到了獅子。"
 },
 {
  "id": "v_2833",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "순하다",
  "pos": "形容詞",
  "hanja": "順",
  "meaning_zh": "溫馴、溫和",
  "example_ko": "우리 강아지는 아주 순해요.",
  "example_zh": "我們家的小狗很溫馴。"
 },
 {
  "id": "v_2834",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "사납다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "兇猛、兇",
  "example_ko": "그 개는 좀 사나워요.",
  "example_zh": "那隻狗有點兇。"
 },
 {
  "id": "v_2835",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "곤충",
  "pos": "名詞",
  "hanja": "昆蟲",
  "meaning_zh": "昆蟲",
  "example_ko": "아이들은 곤충을 좋아해요.",
  "example_zh": "小孩喜歡昆蟲。"
 },
 {
  "id": "v_2836",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "word": "입양하다",
  "pos": "動詞",
  "hanja": "入養",
  "meaning_zh": "領養",
  "example_ko": "유기견을 입양했어요.",
  "example_zh": "領養了流浪狗。"
 },
 {
  "id": "v_2837",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "영화관",
  "pos": "名詞",
  "hanja": "映畫館",
  "meaning_zh": "電影院",
  "example_ko": "주말에 영화관에 갔어요.",
  "example_zh": "週末去了電影院。"
 },
 {
  "id": "v_2838",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "극장",
  "pos": "名詞",
  "hanja": "劇場",
  "meaning_zh": "劇場、電影院",
  "example_ko": "극장 앞에서 만나요.",
  "example_zh": "在劇場前面見。"
 },
 {
  "id": "v_2839",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "매표소",
  "pos": "名詞",
  "hanja": "賣票所",
  "meaning_zh": "售票處",
  "example_ko": "매표소에서 표를 샀어요.",
  "example_zh": "在售票處買了票。"
 },
 {
  "id": "v_2840",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "상영",
  "pos": "名詞",
  "hanja": "上映",
  "meaning_zh": "放映、上映",
  "example_ko": "상영 시간은 두 시간이에요.",
  "example_zh": "放映時間是兩個小時。"
 },
 {
  "id": "v_2841",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "개봉하다",
  "pos": "動詞",
  "hanja": "開封",
  "meaning_zh": "（電影）上映、首映",
  "example_ko": "그 영화는 다음 주에 개봉해요.",
  "example_zh": "那部電影下週上映。"
 },
 {
  "id": "v_2842",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "관객",
  "pos": "名詞",
  "hanja": "觀客",
  "meaning_zh": "觀眾",
  "example_ko": "관객이 천만 명을 넘었어요.",
  "example_zh": "觀眾超過了一千萬人。"
 },
 {
  "id": "v_2843",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "배우",
  "pos": "名詞",
  "hanja": "俳優",
  "meaning_zh": "演員",
  "example_ko": "그 배우를 좋아해요.",
  "example_zh": "我喜歡那個演員。"
 },
 {
  "id": "v_2844",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "주인공",
  "pos": "名詞",
  "hanja": "主人公",
  "meaning_zh": "主角",
  "example_ko": "주인공이 정말 멋있어요.",
  "example_zh": "主角真帥。"
 },
 {
  "id": "v_2845",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "감독",
  "pos": "名詞",
  "hanja": "監督",
  "meaning_zh": "導演；教練",
  "example_ko": "이 영화 감독이 유명해요.",
  "example_zh": "這部電影的導演很有名。"
 },
 {
  "id": "v_2846",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "조연",
  "pos": "名詞",
  "hanja": "助演",
  "meaning_zh": "配角",
  "example_ko": "조연 배우의 연기가 좋았어요.",
  "example_zh": "配角的演技很好。"
 },
 {
  "id": "v_2847",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "줄거리",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "劇情大綱",
  "example_ko": "영화 줄거리를 간단히 말해 주세요.",
  "example_zh": "請簡單說一下電影劇情。"
 },
 {
  "id": "v_2848",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "장면",
  "pos": "名詞",
  "hanja": "場面",
  "meaning_zh": "場面、場景",
  "example_ko": "마지막 장면이 감동적이었어요.",
  "example_zh": "最後一幕很感人。"
 },
 {
  "id": "v_2849",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "결말",
  "pos": "名詞",
  "hanja": "結末",
  "meaning_zh": "結局",
  "example_ko": "결말이 너무 슬퍼요.",
  "example_zh": "結局太悲傷了。"
 },
 {
  "id": "v_2850",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "자막",
  "pos": "名詞",
  "hanja": "字幕",
  "meaning_zh": "字幕",
  "example_ko": "한국어 자막으로 봤어요.",
  "example_zh": "用韓文字幕看的。"
 },
 {
  "id": "v_2851",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "더빙",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "配音（版本）",
  "example_ko": "이 영화는 더빙으로 봤어요.",
  "example_zh": "這部電影看的是配音版。"
 },
 {
  "id": "v_2852",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "팝콘",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "爆米花",
  "example_ko": "영화 볼 때 팝콘을 먹어요.",
  "example_zh": "看電影的時候吃爆米花。"
 },
 {
  "id": "v_2853",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "공연",
  "pos": "名詞",
  "hanja": "公演",
  "meaning_zh": "表演、演出",
  "example_ko": "공연이 일곱 시에 시작해요.",
  "example_zh": "表演七點開始。"
 },
 {
  "id": "v_2854",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "연극",
  "pos": "名詞",
  "hanja": "演劇",
  "meaning_zh": "話劇、舞台劇",
  "example_ko": "대학로에서 연극을 봤어요.",
  "example_zh": "在大學路看了舞台劇。"
 },
 {
  "id": "v_2855",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "뮤지컬",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "音樂劇",
  "example_ko": "뮤지컬 표가 비싸요.",
  "example_zh": "音樂劇的票很貴。"
 },
 {
  "id": "v_2856",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "콘서트",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "演唱會",
  "example_ko": "좋아하는 가수의 콘서트에 갔어요.",
  "example_zh": "去了喜歡的歌手的演唱會。"
 },
 {
  "id": "v_2857",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "관람하다",
  "pos": "動詞",
  "hanja": "觀覽",
  "meaning_zh": "觀賞、觀看",
  "example_ko": "공연을 관람했어요.",
  "example_zh": "觀賞了表演。"
 },
 {
  "id": "v_2858",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "감동하다",
  "pos": "動詞",
  "hanja": "感動",
  "meaning_zh": "感動",
  "example_ko": "그 이야기에 감동했어요.",
  "example_zh": "被那個故事感動了。"
 },
 {
  "id": "v_2859",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "감동적",
  "pos": "名詞",
  "hanja": "感動的",
  "meaning_zh": "感人的",
  "example_ko": "정말 감동적인 영화예요.",
  "example_zh": "真的是很感人的電影。"
 },
 {
  "id": "v_2860",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "박수",
  "pos": "名詞",
  "hanja": "拍手",
  "meaning_zh": "掌聲、鼓掌",
  "example_ko": "관객들이 박수를 쳤어요.",
  "example_zh": "觀眾們鼓掌了。"
 },
 {
  "id": "v_2861",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "장르",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "類型（電影、音樂）",
  "example_ko": "어떤 장르의 영화를 좋아해요?",
  "example_zh": "你喜歡什麼類型的電影？"
 },
 {
  "id": "v_2862",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "공포",
  "pos": "名詞",
  "hanja": "恐怖",
  "meaning_zh": "恐怖",
  "example_ko": "저는 공포 영화를 못 봐요.",
  "example_zh": "我不敢看恐怖片。"
 },
 {
  "id": "v_2863",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "코미디",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "喜劇",
  "example_ko": "코미디 영화를 보면서 많이 웃었어요.",
  "example_zh": "看喜劇片笑得很開心。"
 },
 {
  "id": "v_2864",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "액션",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "動作（片）",
  "example_ko": "액션 영화가 신나요.",
  "example_zh": "動作片很刺激。"
 },
 {
  "id": "v_2865",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "로맨스",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "愛情（片）",
  "example_ko": "로맨스 영화를 보고 울었어요.",
  "example_zh": "看了愛情片哭了。"
 },
 {
  "id": "v_2866",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "애니메이션",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "動畫",
  "example_ko": "아이들과 애니메이션을 봤어요.",
  "example_zh": "和孩子們看了動畫。"
 },
 {
  "id": "v_2867",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "평점",
  "pos": "名詞",
  "hanja": "評點",
  "meaning_zh": "評分",
  "example_ko": "이 영화는 평점이 높아요.",
  "example_zh": "這部電影評分很高。"
 },
 {
  "id": "v_2868",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "후기",
  "pos": "名詞",
  "hanja": "後記",
  "meaning_zh": "心得、評價",
  "example_ko": "관람 후기를 썼어요.",
  "example_zh": "寫了觀賞心得。"
 },
 {
  "id": "v_2869",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "예고편",
  "pos": "名詞",
  "hanja": "豫告篇",
  "meaning_zh": "預告片",
  "example_ko": "예고편이 재미있어 보여요.",
  "example_zh": "預告片看起來很有趣。"
 },
 {
  "id": "v_2870",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "시사회",
  "pos": "名詞",
  "hanja": "試寫會",
  "meaning_zh": "試映會",
  "example_ko": "시사회에 초대받았어요.",
  "example_zh": "受邀參加試映會。"
 },
 {
  "id": "v_2871",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "매진",
  "pos": "名詞",
  "hanja": "賣盡",
  "meaning_zh": "售罄、賣光",
  "example_ko": "콘서트 표가 매진됐어요.",
  "example_zh": "演唱會門票賣光了。"
 },
 {
  "id": "v_2872",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "출연하다",
  "pos": "動詞",
  "hanja": "出演",
  "meaning_zh": "演出、參演",
  "example_ko": "그 배우가 드라마에 출연해요.",
  "example_zh": "那個演員演出連續劇。"
 },
 {
  "id": "v_2873",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "연기",
  "pos": "名詞",
  "hanja": "演技",
  "meaning_zh": "演技",
  "example_ko": "배우들의 연기가 훌륭했어요.",
  "example_zh": "演員們的演技很棒。"
 },
 {
  "id": "v_2874",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "word": "인상적",
  "pos": "名詞",
  "hanja": "印象的",
  "meaning_zh": "令人印象深刻的",
  "example_ko": "음악이 아주 인상적이었어요.",
  "example_zh": "音樂令人印象非常深刻。"
 },
 {
  "id": "v_2875",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "스마트폰",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "智慧型手機",
  "example_ko": "새 스마트폰을 샀어요.",
  "example_zh": "買了新的智慧型手機。"
 },
 {
  "id": "v_2876",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "인터넷",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "網路",
  "example_ko": "인터넷이 안 돼요.",
  "example_zh": "網路連不上。"
 },
 {
  "id": "v_2877",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "앱",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "App、應用程式",
  "example_ko": "이 앱은 무료예요.",
  "example_zh": "這個 App 是免費的。"
 },
 {
  "id": "v_2878",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "설치하다",
  "pos": "動詞",
  "hanja": "設置",
  "meaning_zh": "安裝、設置",
  "example_ko": "휴대폰에 앱을 설치했어요.",
  "example_zh": "在手機上安裝了 App。"
 },
 {
  "id": "v_2879",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "다운로드하다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "下載",
  "example_ko": "음악을 다운로드했어요.",
  "example_zh": "下載了音樂。"
 },
 {
  "id": "v_2880",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "업데이트",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "更新",
  "example_ko": "앱을 업데이트해야 해요.",
  "example_zh": "App 要更新。"
 },
 {
  "id": "v_2881",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "검색하다",
  "pos": "動詞",
  "hanja": "檢索",
  "meaning_zh": "搜尋",
  "example_ko": "인터넷으로 맛집을 검색했어요.",
  "example_zh": "用網路搜尋了美食名店。"
 },
 {
  "id": "v_2882",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "사이트",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "網站",
  "example_ko": "이 사이트에서 표를 예매할 수 있어요.",
  "example_zh": "可以在這個網站訂票。"
 },
 {
  "id": "v_2883",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "홈페이지",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "官網、網站首頁",
  "example_ko": "학교 홈페이지에 공지가 있어요.",
  "example_zh": "學校官網上有公告。"
 },
 {
  "id": "v_2884",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "로그인",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "登入",
  "example_ko": "로그인을 해 주세요.",
  "example_zh": "請登入。"
 },
 {
  "id": "v_2885",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "회원가입",
  "pos": "名詞",
  "hanja": "會員加入",
  "meaning_zh": "註冊會員",
  "example_ko": "회원가입을 하면 할인돼요.",
  "example_zh": "註冊會員可以打折。"
 },
 {
  "id": "v_2886",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "아이디",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "帳號（ID）",
  "example_ko": "아이디를 잊어버렸어요.",
  "example_zh": "忘記帳號了。"
 },
 {
  "id": "v_2887",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "배터리",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "電池、電量",
  "example_ko": "배터리가 다 됐어요.",
  "example_zh": "沒電了。"
 },
 {
  "id": "v_2888",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "충전기",
  "pos": "名詞",
  "hanja": "充電器",
  "meaning_zh": "充電器",
  "example_ko": "충전기 좀 빌려 주세요.",
  "example_zh": "請借我充電器。"
 },
 {
  "id": "v_2889",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "데이터",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "（行動）數據、流量",
  "example_ko": "데이터를 다 썼어요.",
  "example_zh": "流量用完了。"
 },
 {
  "id": "v_2890",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "요금제",
  "pos": "名詞",
  "hanja": "料金制",
  "meaning_zh": "（手機）資費方案",
  "example_ko": "요금제를 바꿨어요.",
  "example_zh": "換了資費方案。"
 },
 {
  "id": "v_2891",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "화면",
  "pos": "名詞",
  "hanja": "畫面",
  "meaning_zh": "螢幕、畫面",
  "example_ko": "화면이 너무 작아요.",
  "example_zh": "螢幕太小了。"
 },
 {
  "id": "v_2892",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "저장하다",
  "pos": "動詞",
  "hanja": "貯藏",
  "meaning_zh": "儲存",
  "example_ko": "사진을 휴대폰에 저장했어요.",
  "example_zh": "把照片存在手機裡。"
 },
 {
  "id": "v_2893",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "삭제하다",
  "pos": "動詞",
  "hanja": "削除",
  "meaning_zh": "刪除",
  "example_ko": "필요 없는 앱을 삭제했어요.",
  "example_zh": "刪除了不需要的 App。"
 },
 {
  "id": "v_2894",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "파일",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "檔案",
  "example_ko": "파일을 열 수 없어요.",
  "example_zh": "打不開檔案。"
 },
 {
  "id": "v_2895",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "첨부하다",
  "pos": "動詞",
  "hanja": "添附",
  "meaning_zh": "附加（檔案）",
  "example_ko": "이메일에 사진을 첨부했어요.",
  "example_zh": "在電子郵件裡附上了照片。"
 },
 {
  "id": "v_2896",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "전송하다",
  "pos": "動詞",
  "hanja": "傳送",
  "meaning_zh": "傳送",
  "example_ko": "파일을 친구에게 전송했어요.",
  "example_zh": "把檔案傳給朋友了。"
 },
 {
  "id": "v_2897",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "알림",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "通知（提醒）",
  "example_ko": "알림이 너무 많이 와요.",
  "example_zh": "通知太多了。"
 },
 {
  "id": "v_2898",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "무음",
  "pos": "名詞",
  "hanja": "無音",
  "meaning_zh": "靜音",
  "example_ko": "수업 시간에는 무음으로 해 주세요.",
  "example_zh": "上課時請調成靜音。"
 },
 {
  "id": "v_2899",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "진동",
  "pos": "名詞",
  "hanja": "振動",
  "meaning_zh": "震動",
  "example_ko": "휴대폰을 진동으로 바꿨어요.",
  "example_zh": "把手機改成震動了。"
 },
 {
  "id": "v_2900",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "잠금",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "鎖定（畫面）",
  "example_ko": "잠금 화면을 바꿨어요.",
  "example_zh": "換了鎖定畫面。"
 },
 {
  "id": "v_2901",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "해제하다",
  "pos": "動詞",
  "hanja": "解除",
  "meaning_zh": "解除",
  "example_ko": "비밀번호로 잠금을 해제해요.",
  "example_zh": "用密碼解鎖。"
 },
 {
  "id": "v_2902",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "액정",
  "pos": "名詞",
  "hanja": "液晶",
  "meaning_zh": "（手機）螢幕（液晶面板）",
  "example_ko": "휴대폰 액정이 깨졌어요.",
  "example_zh": "手機螢幕破了。"
 },
 {
  "id": "v_2903",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "케이스",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "手機殼、殼",
  "example_ko": "귀여운 휴대폰 케이스를 샀어요.",
  "example_zh": "買了可愛的手機殼。"
 },
 {
  "id": "v_2904",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "이어폰",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "耳機（入耳式）",
  "example_ko": "지하철에서 이어폰으로 음악을 들어요.",
  "example_zh": "在地鐵上用耳機聽音樂。"
 },
 {
  "id": "v_2905",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "블루투스",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "藍牙",
  "example_ko": "블루투스로 스피커에 연결했어요.",
  "example_zh": "用藍牙連上了喇叭。"
 },
 {
  "id": "v_2906",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "연결하다",
  "pos": "動詞",
  "hanja": "連結",
  "meaning_zh": "連接",
  "example_ko": "컴퓨터를 인터넷에 연결했어요.",
  "example_zh": "把電腦連上網路。"
 },
 {
  "id": "v_2907",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "끊기다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "（被）斷掉、中斷",
  "example_ko": "통화가 자꾸 끊겨요.",
  "example_zh": "通話一直斷掉。"
 },
 {
  "id": "v_2908",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "속도",
  "pos": "名詞",
  "hanja": "速度",
  "meaning_zh": "速度",
  "example_ko": "인터넷 속도가 빨라요.",
  "example_zh": "網速很快。"
 },
 {
  "id": "v_2909",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "무선",
  "pos": "名詞",
  "hanja": "無線",
  "meaning_zh": "無線",
  "example_ko": "무선 이어폰이 편해요.",
  "example_zh": "無線耳機很方便。"
 },
 {
  "id": "v_2910",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "온라인",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "線上",
  "example_ko": "온라인으로 수업을 들어요.",
  "example_zh": "上線上課程。"
 },
 {
  "id": "v_2911",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "접속하다",
  "pos": "動詞",
  "hanja": "接續",
  "meaning_zh": "連線、登入（網站）",
  "example_ko": "사람이 많아서 접속이 안 돼요.",
  "example_zh": "人太多了，連不上。"
 },
 {
  "id": "v_2912",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "word": "영상통화",
  "pos": "名詞",
  "hanja": "映像通話",
  "meaning_zh": "視訊通話",
  "example_ko": "부모님과 영상통화를 했어요.",
  "example_zh": "和爸媽視訊通話了。"
 },
 {
  "id": "v_2913",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "게시물",
  "pos": "名詞",
  "hanja": "揭示物",
  "meaning_zh": "貼文",
  "example_ko": "새 게시물을 올렸어요.",
  "example_zh": "發了新貼文。"
 },
 {
  "id": "v_2914",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "올리다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "上傳、發（文）；提高",
  "example_ko": "사진을 인스타그램에 올렸어요.",
  "example_zh": "把照片上傳到 Instagram。"
 },
 {
  "id": "v_2915",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "댓글",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "留言、回覆",
  "example_ko": "친구가 댓글을 달았어요.",
  "example_zh": "朋友留言了。"
 },
 {
  "id": "v_2916",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "공감",
  "pos": "名詞",
  "hanja": "共感",
  "meaning_zh": "共鳴、按讚（同感）",
  "example_ko": "많은 사람이 공감을 눌렀어요.",
  "example_zh": "很多人按了讚。"
 },
 {
  "id": "v_2917",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "팔로우하다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "追蹤（社群帳號）",
  "example_ko": "좋아하는 배우를 팔로우했어요.",
  "example_zh": "追蹤了喜歡的演員。"
 },
 {
  "id": "v_2918",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "팔로워",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "追蹤者、粉絲",
  "example_ko": "팔로워가 많이 늘었어요.",
  "example_zh": "追蹤者增加了很多。"
 },
 {
  "id": "v_2919",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "구독하다",
  "pos": "動詞",
  "hanja": "購讀",
  "meaning_zh": "訂閱",
  "example_ko": "그 유튜브 채널을 구독했어요.",
  "example_zh": "訂閱了那個 YouTube 頻道。"
 },
 {
  "id": "v_2920",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "구독자",
  "pos": "名詞",
  "hanja": "購讀者",
  "meaning_zh": "訂閱者",
  "example_ko": "구독자가 만 명이 됐어요.",
  "example_zh": "訂閱者達到一萬人了。"
 },
 {
  "id": "v_2921",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "셀카",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "自拍（照）",
  "example_ko": "친구랑 셀카를 찍었어요.",
  "example_zh": "和朋友拍了自拍。"
 },
 {
  "id": "v_2922",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "셀카봉",
  "pos": "名詞",
  "hanja": "棒",
  "meaning_zh": "自拍棒",
  "example_ko": "셀카봉을 가지고 여행 갔어요.",
  "example_zh": "帶著自拍棒去旅行。"
 },
 {
  "id": "v_2923",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "앨범",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "相簿；專輯",
  "example_ko": "휴대폰 앨범에 사진이 많아요.",
  "example_zh": "手機相簿裡照片很多。"
 },
 {
  "id": "v_2924",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "필터",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "濾鏡",
  "example_ko": "필터를 쓰면 사진이 예뻐져요.",
  "example_zh": "用濾鏡照片會變漂亮。"
 },
 {
  "id": "v_2925",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "보정하다",
  "pos": "動詞",
  "hanja": "補正",
  "meaning_zh": "修圖",
  "example_ko": "사진을 조금 보정했어요.",
  "example_zh": "稍微修了一下照片。"
 },
 {
  "id": "v_2926",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "동영상",
  "pos": "名詞",
  "hanja": "動映像",
  "meaning_zh": "影片",
  "example_ko": "고양이 동영상을 봤어요.",
  "example_zh": "看了貓咪影片。"
 },
 {
  "id": "v_2927",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "방송",
  "pos": "名詞",
  "hanja": "放送",
  "meaning_zh": "廣播、播出、直播",
  "example_ko": "오늘 밤에 라이브 방송을 해요.",
  "example_zh": "今晚要直播。"
 },
 {
  "id": "v_2928",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "유튜버",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "YouTuber",
  "example_ko": "요리 유튜버가 되고 싶어요.",
  "example_zh": "我想成為料理 YouTuber。"
 },
 {
  "id": "v_2929",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "인플루언서",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "網紅",
  "example_ko": "그 인플루언서는 팔로워가 백만 명이에요.",
  "example_zh": "那個網紅有一百萬追蹤者。"
 },
 {
  "id": "v_2930",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "해시태그",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "主題標籤（#）",
  "example_ko": "해시태그를 달아서 올렸어요.",
  "example_zh": "加上主題標籤發文了。"
 },
 {
  "id": "v_2931",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "프로필",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "個人檔案（頭像、簡介）",
  "example_ko": "프로필 사진을 바꿨어요.",
  "example_zh": "換了大頭貼。"
 },
 {
  "id": "v_2932",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "계정",
  "pos": "名詞",
  "hanja": "計定",
  "meaning_zh": "（社群）帳戶",
  "example_ko": "새 계정을 만들었어요.",
  "example_zh": "開了新帳戶。"
 },
 {
  "id": "v_2933",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "공유하다",
  "pos": "動詞",
  "hanja": "共有",
  "meaning_zh": "分享",
  "example_ko": "좋은 정보를 공유해 주세요.",
  "example_zh": "請分享好資訊。"
 },
 {
  "id": "v_2934",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "태그하다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "標記（人）",
  "example_ko": "사진에 친구를 태그했어요.",
  "example_zh": "在照片上標記了朋友。"
 },
 {
  "id": "v_2935",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "사생활",
  "pos": "名詞",
  "hanja": "私生活",
  "meaning_zh": "隱私、私生活",
  "example_ko": "연예인도 사생활이 있어요.",
  "example_zh": "藝人也有隱私。"
 },
 {
  "id": "v_2936",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "악플",
  "pos": "名詞",
  "hanja": "惡",
  "meaning_zh": "惡意留言",
  "example_ko": "악플 때문에 상처를 받았어요.",
  "example_zh": "因為惡意留言受到傷害。"
 },
 {
  "id": "v_2937",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "조회수",
  "pos": "名詞",
  "hanja": "照會數",
  "meaning_zh": "瀏覽數、觀看次數",
  "example_ko": "동영상 조회수가 많이 올랐어요.",
  "example_zh": "影片的觀看次數上升了很多。"
 },
 {
  "id": "v_2938",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "인증샷",
  "pos": "名詞",
  "hanja": "認證",
  "meaning_zh": "打卡照（證明照）",
  "example_ko": "맛집에서 인증샷을 찍었어요.",
  "example_zh": "在美食名店拍了打卡照。"
 },
 {
  "id": "v_2939",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "화제",
  "pos": "名詞",
  "hanja": "話題",
  "meaning_zh": "話題",
  "example_ko": "그 영상이 화제가 됐어요.",
  "example_zh": "那支影片成了話題。"
 },
 {
  "id": "v_2940",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "소통하다",
  "pos": "動詞",
  "hanja": "疏通",
  "meaning_zh": "溝通、互動",
  "example_ko": "팬들과 소통하는 가수예요.",
  "example_zh": "是會和粉絲互動的歌手。"
 },
 {
  "id": "v_2941",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "이모티콘",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "表情符號、貼圖",
  "example_ko": "귀여운 이모티콘을 보냈어요.",
  "example_zh": "傳了可愛的貼圖。"
 },
 {
  "id": "v_2942",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "리뷰",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "評論、評價",
  "example_ko": "상품 리뷰를 읽고 샀어요.",
  "example_zh": "看了商品評價才買的。"
 },
 {
  "id": "v_2943",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "차단하다",
  "pos": "動詞",
  "hanja": "遮斷",
  "meaning_zh": "封鎖、阻擋",
  "example_ko": "이상한 계정을 차단했어요.",
  "example_zh": "封鎖了奇怪的帳號。"
 },
 {
  "id": "v_2944",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "게시판",
  "pos": "名詞",
  "hanja": "揭示板",
  "meaning_zh": "佈告欄、留言板",
  "example_ko": "학교 게시판에 공지가 있어요.",
  "example_zh": "學校佈告欄上有公告。"
 },
 {
  "id": "v_2945",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "캡처하다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "截圖",
  "example_ko": "화면을 캡처해서 보냈어요.",
  "example_zh": "把畫面截圖傳過去了。"
 },
 {
  "id": "v_2946",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "실시간",
  "pos": "名詞",
  "hanja": "實時間",
  "meaning_zh": "即時",
  "example_ko": "실시간으로 뉴스를 봐요.",
  "example_zh": "即時看新聞。"
 },
 {
  "id": "v_2947",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "링크",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "連結",
  "example_ko": "링크를 눌러 보세요.",
  "example_zh": "請點一下連結。"
 },
 {
  "id": "v_2948",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "피드",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "動態牆（貼文列表）",
  "example_ko": "피드에 친구 사진이 올라왔어요.",
  "example_zh": "動態牆上出現了朋友的照片。"
 },
 {
  "id": "v_2949",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "스토리",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "限時動態；故事",
  "example_ko": "스토리에 여행 사진을 올렸어요.",
  "example_zh": "在限時動態上傳了旅遊照片。"
 },
 {
  "id": "v_2950",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "word": "유명인",
  "pos": "名詞",
  "hanja": "有名人",
  "meaning_zh": "名人",
  "example_ko": "유명인이 제 게시물에 댓글을 달았어요.",
  "example_zh": "名人在我的貼文下留言了。"
 },
 {
  "id": "v_2951",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "기후",
  "pos": "名詞",
  "hanja": "氣候",
  "meaning_zh": "氣候",
  "example_ko": "대만의 기후는 따뜻해요.",
  "example_zh": "台灣的氣候很溫暖。"
 },
 {
  "id": "v_2952",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "기온",
  "pos": "名詞",
  "hanja": "氣溫",
  "meaning_zh": "氣溫",
  "example_ko": "오늘 기온이 많이 떨어졌어요.",
  "example_zh": "今天氣溫下降很多。"
 },
 {
  "id": "v_2953",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "온도",
  "pos": "名詞",
  "hanja": "溫度",
  "meaning_zh": "溫度",
  "example_ko": "방 온도를 좀 올려 주세요.",
  "example_zh": "請把房間溫度調高一點。"
 },
 {
  "id": "v_2954",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "습도",
  "pos": "名詞",
  "hanja": "濕度",
  "meaning_zh": "濕度",
  "example_ko": "여름에는 습도가 높아요.",
  "example_zh": "夏天濕度很高。"
 },
 {
  "id": "v_2955",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "영하",
  "pos": "名詞",
  "hanja": "零下",
  "meaning_zh": "零下",
  "example_ko": "아침 기온이 영하 십 도예요.",
  "example_zh": "早上氣溫零下十度。"
 },
 {
  "id": "v_2956",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "영상",
  "pos": "名詞",
  "hanja": "零上",
  "meaning_zh": "零上（氣溫）",
  "example_ko": "낮에는 영상으로 올라가요.",
  "example_zh": "白天會回升到零度以上。"
 },
 {
  "id": "v_2957",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "태풍",
  "pos": "名詞",
  "hanja": "颱風",
  "meaning_zh": "颱風",
  "example_ko": "태풍 때문에 비행기가 결항됐어요.",
  "example_zh": "因為颱風班機停飛了。"
 },
 {
  "id": "v_2958",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "장마",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "梅雨（季）",
  "example_ko": "한국은 칠월에 장마가 시작돼요.",
  "example_zh": "韓國七月進入梅雨季。"
 },
 {
  "id": "v_2959",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "홍수",
  "pos": "名詞",
  "hanja": "洪水",
  "meaning_zh": "洪水、淹水",
  "example_ko": "비가 많이 와서 홍수가 났어요.",
  "example_zh": "雨下太多，淹水了。"
 },
 {
  "id": "v_2960",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "가뭄",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "乾旱",
  "example_ko": "가뭄 때문에 물이 부족해요.",
  "example_zh": "因為乾旱缺水。"
 },
 {
  "id": "v_2961",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "폭염",
  "pos": "名詞",
  "hanja": "暴炎",
  "meaning_zh": "酷暑、熱浪",
  "example_ko": "폭염 때문에 밖에 나가기 힘들어요.",
  "example_zh": "因為熱浪很難出門。"
 },
 {
  "id": "v_2962",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "한파",
  "pos": "名詞",
  "hanja": "寒波",
  "meaning_zh": "寒流",
  "example_ko": "한파가 와서 길이 얼었어요.",
  "example_zh": "寒流來了，路面結冰了。"
 },
 {
  "id": "v_2963",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "폭설",
  "pos": "名詞",
  "hanja": "暴雪",
  "meaning_zh": "大雪、暴雪",
  "example_ko": "폭설 때문에 학교가 쉬었어요.",
  "example_zh": "因為大雪學校停課了。"
 },
 {
  "id": "v_2964",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "미세먼지",
  "pos": "名詞",
  "hanja": "微細",
  "meaning_zh": "細懸浮微粒（PM2.5）、霧霾",
  "example_ko": "미세먼지가 심해서 마스크를 썼어요.",
  "example_zh": "霧霾很嚴重，所以戴了口罩。"
 },
 {
  "id": "v_2965",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "황사",
  "pos": "名詞",
  "hanja": "黃砂",
  "meaning_zh": "沙塵暴、黃沙",
  "example_ko": "봄에는 황사가 와요.",
  "example_zh": "春天會有沙塵暴。"
 },
 {
  "id": "v_2966",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "안개",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "霧",
  "example_ko": "안개가 껴서 앞이 안 보여요.",
  "example_zh": "起霧了，看不到前面。"
 },
 {
  "id": "v_2967",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "천둥",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "雷聲、打雷",
  "example_ko": "밤에 천둥이 쳤어요.",
  "example_zh": "晚上打雷了。"
 },
 {
  "id": "v_2968",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "번개",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "閃電",
  "example_ko": "번개가 번쩍했어요.",
  "example_zh": "閃電一閃。"
 },
 {
  "id": "v_2969",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "소나기",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "陣雨、雷陣雨",
  "example_ko": "갑자기 소나기가 내렸어요.",
  "example_zh": "突然下起了陣雨。"
 },
 {
  "id": "v_2970",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "지진",
  "pos": "名詞",
  "hanja": "地震",
  "meaning_zh": "地震",
  "example_ko": "어젯밤에 지진이 났어요.",
  "example_zh": "昨晚發生了地震。"
 },
 {
  "id": "v_2971",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "산불",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "山火、森林火災",
  "example_ko": "건조해서 산불이 자주 나요.",
  "example_zh": "天氣乾燥，常發生山火。"
 },
 {
  "id": "v_2972",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "피해",
  "pos": "名詞",
  "hanja": "被害",
  "meaning_zh": "災害、損失、受害",
  "example_ko": "태풍 피해가 컸어요.",
  "example_zh": "颱風造成的損失很大。"
 },
 {
  "id": "v_2973",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "대피하다",
  "pos": "動詞",
  "hanja": "待避",
  "meaning_zh": "避難、疏散",
  "example_ko": "사람들이 안전한 곳으로 대피했어요.",
  "example_zh": "人們疏散到安全的地方。"
 },
 {
  "id": "v_2974",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "건조하다",
  "pos": "形容詞",
  "hanja": "乾燥",
  "meaning_zh": "乾燥",
  "example_ko": "겨울에는 피부가 건조해요.",
  "example_zh": "冬天皮膚很乾。"
 },
 {
  "id": "v_2975",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "습하다",
  "pos": "形容詞",
  "hanja": "濕",
  "meaning_zh": "潮濕",
  "example_ko": "장마철에는 너무 습해요.",
  "example_zh": "梅雨季太潮濕了。"
 },
 {
  "id": "v_2976",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "무덥다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "悶熱",
  "example_ko": "날씨가 정말 무더워요.",
  "example_zh": "天氣真悶熱。"
 },
 {
  "id": "v_2977",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "포근하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "暖和（天氣）",
  "example_ko": "오늘은 겨울인데 포근해요.",
  "example_zh": "今天雖然是冬天，但很暖和。"
 },
 {
  "id": "v_2978",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "선선하다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "涼快（天氣微涼）",
  "example_ko": "가을 바람이 선선해요.",
  "example_zh": "秋風很涼快。"
 },
 {
  "id": "v_2979",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "예보",
  "pos": "名詞",
  "hanja": "豫報",
  "meaning_zh": "預報",
  "example_ko": "내일 비가 온다는 예보가 있어요.",
  "example_zh": "預報說明天會下雨。"
 },
 {
  "id": "v_2980",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "기상청",
  "pos": "名詞",
  "hanja": "氣象廳",
  "meaning_zh": "氣象局",
  "example_ko": "기상청에서 태풍 소식을 발표했어요.",
  "example_zh": "氣象局發布了颱風消息。"
 },
 {
  "id": "v_2981",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "주의보",
  "pos": "名詞",
  "hanja": "注意報",
  "meaning_zh": "（氣象）特報、警報",
  "example_ko": "폭염 주의보가 내려졌어요.",
  "example_zh": "發布了高溫特報。"
 },
 {
  "id": "v_2982",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "온난화",
  "pos": "名詞",
  "hanja": "溫暖化",
  "meaning_zh": "（全球）暖化",
  "example_ko": "지구 온난화가 심해지고 있어요.",
  "example_zh": "全球暖化越來越嚴重。"
 },
 {
  "id": "v_2983",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "그치다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "（雨、雪）停",
  "example_ko": "비가 그쳤어요.",
  "example_zh": "雨停了。"
 },
 {
  "id": "v_2984",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "녹다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "融化",
  "example_ko": "눈이 다 녹았어요.",
  "example_zh": "雪都融化了。"
 },
 {
  "id": "v_2985",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "얼다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "結冰、凍",
  "example_ko": "강물이 꽁꽁 얼었어요.",
  "example_zh": "河水凍得硬邦邦的。"
 },
 {
  "id": "v_2986",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "쏟아지다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "傾瀉、（雨）傾盆而下",
  "example_ko": "비가 쏟아지고 있어요.",
  "example_zh": "正在下傾盆大雨。"
 },
 {
  "id": "v_2987",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "강하다",
  "pos": "形容詞",
  "hanja": "強",
  "meaning_zh": "強、強烈",
  "example_ko": "바람이 아주 강해요.",
  "example_zh": "風非常強。"
 },
 {
  "id": "v_2988",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "word": "약하다",
  "pos": "形容詞",
  "hanja": "弱",
  "meaning_zh": "弱",
  "example_ko": "비가 약하게 와요.",
  "example_zh": "雨下得不大。"
 },
 {
  "id": "v_2989",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "신호등",
  "pos": "名詞",
  "hanja": "信號燈",
  "meaning_zh": "紅綠燈",
  "example_ko": "신호등이 빨간불이에요.",
  "example_zh": "紅綠燈是紅燈。"
 },
 {
  "id": "v_2990",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "횡단보도",
  "pos": "名詞",
  "hanja": "橫斷步道",
  "meaning_zh": "斑馬線、行人穿越道",
  "example_ko": "횡단보도로 건너세요.",
  "example_zh": "請走斑馬線過馬路。"
 },
 {
  "id": "v_2991",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "신호",
  "pos": "名詞",
  "hanja": "信號",
  "meaning_zh": "號誌、信號",
  "example_ko": "신호를 잘 지키세요.",
  "example_zh": "請遵守交通號誌。"
 },
 {
  "id": "v_2992",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "보행자",
  "pos": "名詞",
  "hanja": "步行者",
  "meaning_zh": "行人",
  "example_ko": "운전자는 보행자를 조심해야 해요.",
  "example_zh": "駕駛要小心行人。"
 },
 {
  "id": "v_2993",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "인도",
  "pos": "名詞",
  "hanja": "人道",
  "meaning_zh": "人行道",
  "example_ko": "자전거는 인도로 다니면 안 돼요.",
  "example_zh": "腳踏車不能騎在人行道上。"
 },
 {
  "id": "v_2994",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "차도",
  "pos": "名詞",
  "hanja": "車道",
  "meaning_zh": "車道",
  "example_ko": "아이가 차도로 뛰어나갔어요.",
  "example_zh": "小孩衝到車道上了。"
 },
 {
  "id": "v_2995",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "교통사고",
  "pos": "名詞",
  "hanja": "交通事故",
  "meaning_zh": "交通事故、車禍",
  "example_ko": "교통사고가 나서 길이 막혀요.",
  "example_zh": "發生車禍，路很塞。"
 },
 {
  "id": "v_2996",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "사고",
  "pos": "名詞",
  "hanja": "事故",
  "meaning_zh": "事故",
  "example_ko": "사고가 나면 바로 신고하세요.",
  "example_zh": "發生事故請馬上報案。"
 },
 {
  "id": "v_2997",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "부딪치다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "撞、碰撞",
  "example_ko": "자전거와 부딪쳤어요.",
  "example_zh": "和腳踏車撞到了。"
 },
 {
  "id": "v_2998",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "경찰서",
  "pos": "名詞",
  "hanja": "警察署",
  "meaning_zh": "警察局",
  "example_ko": "경찰서에 지갑을 찾으러 갔어요.",
  "example_zh": "去警察局找錢包。"
 },
 {
  "id": "v_2999",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "분실물",
  "pos": "名詞",
  "hanja": "紛失物",
  "meaning_zh": "遺失物",
  "example_ko": "분실물 센터에 가 보세요.",
  "example_zh": "請去遺失物中心看看。"
 },
 {
  "id": "v_3000",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "잃어버리다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "弄丟、遺失",
  "example_ko": "지하철에서 우산을 잃어버렸어요.",
  "example_zh": "在地鐵上弄丟了雨傘。"
 },
 {
  "id": "v_3001",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "도둑",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "小偷",
  "example_ko": "도둑이 들었어요.",
  "example_zh": "家裡遭小偷了。"
 },
 {
  "id": "v_3002",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "소매치기",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "扒手",
  "example_ko": "관광지에서는 소매치기를 조심하세요.",
  "example_zh": "在觀光景點要小心扒手。"
 },
 {
  "id": "v_3003",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "훔치다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "偷",
  "example_ko": "누가 제 자전거를 훔쳤어요.",
  "example_zh": "有人偷了我的腳踏車。"
 },
 {
  "id": "v_3004",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "헬멧",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "安全帽",
  "example_ko": "오토바이를 탈 때 헬멧을 써야 해요.",
  "example_zh": "騎機車時要戴安全帽。"
 },
 {
  "id": "v_3005",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "과속",
  "pos": "名詞",
  "hanja": "過速",
  "meaning_zh": "超速",
  "example_ko": "과속하면 위험해요.",
  "example_zh": "超速很危險。"
 },
 {
  "id": "v_3006",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "음주운전",
  "pos": "名詞",
  "hanja": "飮酒運轉",
  "meaning_zh": "酒駕",
  "example_ko": "음주운전은 절대 안 돼요.",
  "example_zh": "絕對不可以酒駕。"
 },
 {
  "id": "v_3007",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "주차하다",
  "pos": "動詞",
  "hanja": "駐車",
  "meaning_zh": "停車",
  "example_ko": "여기에 주차하면 안 돼요.",
  "example_zh": "這裡不能停車。"
 },
 {
  "id": "v_3008",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "벌금",
  "pos": "名詞",
  "hanja": "罰金",
  "meaning_zh": "罰款",
  "example_ko": "신호를 위반해서 벌금을 냈어요.",
  "example_zh": "闖紅燈被罰了錢。"
 },
 {
  "id": "v_3009",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "위반하다",
  "pos": "動詞",
  "hanja": "違反",
  "meaning_zh": "違反",
  "example_ko": "교통 법규를 위반하지 마세요.",
  "example_zh": "請不要違反交通規則。"
 },
 {
  "id": "v_3010",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "주의하다",
  "pos": "動詞",
  "hanja": "注意",
  "meaning_zh": "注意、留意",
  "example_ko": "미끄러우니까 주의하세요.",
  "example_zh": "地很滑，請注意。"
 },
 {
  "id": "v_3011",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "비상구",
  "pos": "名詞",
  "hanja": "非常口",
  "meaning_zh": "緊急出口",
  "example_ko": "비상구는 저쪽에 있어요.",
  "example_zh": "緊急出口在那邊。"
 },
 {
  "id": "v_3012",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "소화기",
  "pos": "名詞",
  "hanja": "消火器",
  "meaning_zh": "滅火器",
  "example_ko": "소화기 사용법을 배웠어요.",
  "example_zh": "學了滅火器的使用方法。"
 },
 {
  "id": "v_3013",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "화재",
  "pos": "名詞",
  "hanja": "火災",
  "meaning_zh": "火災",
  "example_ko": "화재가 나면 119에 전화하세요.",
  "example_zh": "發生火災請打 119。"
 },
 {
  "id": "v_3014",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "목격하다",
  "pos": "動詞",
  "hanja": "目擊",
  "meaning_zh": "目擊",
  "example_ko": "사고를 목격했어요.",
  "example_zh": "目擊了事故。"
 },
 {
  "id": "v_3015",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "피하다",
  "pos": "動詞",
  "hanja": "避",
  "meaning_zh": "避開、躲",
  "example_ko": "차를 피하다가 넘어졌어요.",
  "example_zh": "閃車的時候跌倒了。"
 },
 {
  "id": "v_3016",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "무단횡단",
  "pos": "名詞",
  "hanja": "無斷橫斷",
  "meaning_zh": "任意穿越馬路",
  "example_ko": "무단횡단을 하면 위험해요.",
  "example_zh": "任意穿越馬路很危險。"
 },
 {
  "id": "v_3017",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "운전자",
  "pos": "名詞",
  "hanja": "運轉者",
  "meaning_zh": "駕駛人",
  "example_ko": "운전자가 차에서 내렸어요.",
  "example_zh": "駕駛下了車。"
 },
 {
  "id": "v_3018",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "보험",
  "pos": "名詞",
  "hanja": "保險",
  "meaning_zh": "保險",
  "example_ko": "자동차 보험에 가입했어요.",
  "example_zh": "保了汽車保險。"
 },
 {
  "id": "v_3019",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "블랙박스",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "行車記錄器",
  "example_ko": "블랙박스에 사고 장면이 찍혔어요.",
  "example_zh": "行車記錄器拍到了事故畫面。"
 },
 {
  "id": "v_3020",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "미끄럽다",
  "pos": "形容詞",
  "hanja": null,
  "meaning_zh": "滑",
  "example_ko": "눈이 와서 길이 미끄러워요.",
  "example_zh": "下雪了，路很滑。"
 },
 {
  "id": "v_3021",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "교차로",
  "pos": "名詞",
  "hanja": "交叉路",
  "meaning_zh": "交叉路口",
  "example_ko": "교차로에서 사고가 났어요.",
  "example_zh": "在交叉路口發生了事故。"
 },
 {
  "id": "v_3022",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "접촉사고",
  "pos": "名詞",
  "hanja": "接觸事故",
  "meaning_zh": "擦撞（輕微車禍）",
  "example_ko": "작은 접촉사고가 났어요.",
  "example_zh": "發生了輕微擦撞。"
 },
 {
  "id": "v_3023",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "경찰차",
  "pos": "名詞",
  "hanja": "警察車",
  "meaning_zh": "警車",
  "example_ko": "경찰차가 빨리 왔어요.",
  "example_zh": "警車很快就來了。"
 },
 {
  "id": "v_3024",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "소방차",
  "pos": "名詞",
  "hanja": "消防車",
  "meaning_zh": "消防車",
  "example_ko": "소방차 소리가 들려요.",
  "example_zh": "聽到消防車的聲音。"
 },
 {
  "id": "v_3025",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "소방관",
  "pos": "名詞",
  "hanja": "消防官",
  "meaning_zh": "消防員",
  "example_ko": "소방관이 불을 껐어요.",
  "example_zh": "消防員把火撲滅了。"
 },
 {
  "id": "v_3026",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "word": "구조하다",
  "pos": "動詞",
  "hanja": "救助",
  "meaning_zh": "救援、救助",
  "example_ko": "소방관이 아이를 구조했어요.",
  "example_zh": "消防員救出了孩子。"
 },
 {
  "id": "v_3027",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "생활",
  "pos": "名詞",
  "hanja": "生活",
  "meaning_zh": "生活",
  "example_ko": "한국 생활에 익숙해졌어요.",
  "example_zh": "已經習慣在韓國的生活了。"
 },
 {
  "id": "v_3028",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "늦잠",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "睡懶覺、睡過頭",
  "example_ko": "주말에는 늦잠을 자요.",
  "example_zh": "週末會睡懶覺。"
 },
 {
  "id": "v_3029",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "밤새다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "熬夜、徹夜",
  "example_ko": "시험 공부 때문에 밤샜어요.",
  "example_zh": "為了準備考試熬了一整夜。"
 },
 {
  "id": "v_3030",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "야식",
  "pos": "名詞",
  "hanja": "夜食",
  "meaning_zh": "宵夜",
  "example_ko": "밤에 야식으로 치킨을 먹었어요.",
  "example_zh": "晚上吃了炸雞當宵夜。"
 },
 {
  "id": "v_3031",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "과식",
  "pos": "名詞",
  "hanja": "過食",
  "meaning_zh": "吃太多、暴食",
  "example_ko": "과식하면 배가 아파요.",
  "example_zh": "吃太多會肚子痛。"
 },
 {
  "id": "v_3032",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "편식",
  "pos": "名詞",
  "hanja": "偏食",
  "meaning_zh": "偏食",
  "example_ko": "아이가 편식을 해요.",
  "example_zh": "小孩會偏食。"
 },
 {
  "id": "v_3033",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "다이어트",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "減肥、節食",
  "example_ko": "다이어트를 시작했어요.",
  "example_zh": "開始減肥了。"
 },
 {
  "id": "v_3034",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "살",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "肉、贅肉",
  "example_ko": "요즘 살이 좀 쪘어요.",
  "example_zh": "最近胖了一點。"
 },
 {
  "id": "v_3035",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "살찌다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "變胖、長肉",
  "example_ko": "밤에 먹으면 살찌기 쉬워요.",
  "example_zh": "晚上吃東西容易變胖。"
 },
 {
  "id": "v_3036",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "빠지다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "（體重、毛髮）掉、減少；陷入",
  "example_ko": "운동해서 살이 빠졌어요.",
  "example_zh": "運動之後瘦了。"
 },
 {
  "id": "v_3037",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "담배",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "香菸",
  "example_ko": "아버지가 담배를 끊으셨어요.",
  "example_zh": "爸爸戒菸了。"
 },
 {
  "id": "v_3038",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "결심하다",
  "pos": "動詞",
  "hanja": "決心",
  "meaning_zh": "下決心",
  "example_ko": "매일 운동하기로 결심했어요.",
  "example_zh": "下定決心每天運動。"
 },
 {
  "id": "v_3039",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "작심삼일",
  "pos": "名詞",
  "hanja": "作心三日",
  "meaning_zh": "三分鐘熱度",
  "example_ko": "제 계획은 늘 작심삼일이에요.",
  "example_zh": "我的計畫總是三分鐘熱度。"
 },
 {
  "id": "v_3040",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "변화",
  "pos": "名詞",
  "hanja": "變化",
  "meaning_zh": "變化",
  "example_ko": "생활에 큰 변화가 생겼어요.",
  "example_zh": "生活有了很大的變化。"
 },
 {
  "id": "v_3041",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "고치다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "改正；修理",
  "example_ko": "나쁜 습관을 고치고 싶어요.",
  "example_zh": "想改掉壞習慣。"
 },
 {
  "id": "v_3042",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "버릇",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "（不好的）習慣、毛病",
  "example_ko": "손톱을 물어뜯는 버릇이 있어요.",
  "example_zh": "有咬指甲的毛病。"
 },
 {
  "id": "v_3043",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "실천하다",
  "pos": "動詞",
  "hanja": "實踐",
  "meaning_zh": "實踐、付諸行動",
  "example_ko": "계획을 실천하는 것이 어려워요.",
  "example_zh": "實踐計畫很難。"
 },
 {
  "id": "v_3044",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "유지하다",
  "pos": "動詞",
  "hanja": "維持",
  "meaning_zh": "維持、保持",
  "example_ko": "건강을 유지하려고 운동해요.",
  "example_zh": "為了保持健康而運動。"
 },
 {
  "id": "v_3045",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "포기하다",
  "pos": "動詞",
  "hanja": "抛棄",
  "meaning_zh": "放棄",
  "example_ko": "힘들어도 포기하지 마세요.",
  "example_zh": "再辛苦也別放棄。"
 },
 {
  "id": "v_3046",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "중독",
  "pos": "名詞",
  "hanja": "中毒",
  "meaning_zh": "上癮、中毒",
  "example_ko": "스마트폰 중독이 심해요.",
  "example_zh": "手機成癮很嚴重。"
 },
 {
  "id": "v_3047",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "관리",
  "pos": "名詞",
  "hanja": "管理",
  "meaning_zh": "管理",
  "example_ko": "시간 관리를 잘해야 해요.",
  "example_zh": "要好好管理時間。"
 },
 {
  "id": "v_3048",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "규칙",
  "pos": "名詞",
  "hanja": "規則",
  "meaning_zh": "規則",
  "example_ko": "우리 집에는 규칙이 있어요.",
  "example_zh": "我們家有規則。"
 },
 {
  "id": "v_3049",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "일기",
  "pos": "名詞",
  "hanja": "日記",
  "meaning_zh": "日記",
  "example_ko": "매일 밤 일기를 써요.",
  "example_zh": "每天晚上寫日記。"
 },
 {
  "id": "v_3050",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "일과",
  "pos": "名詞",
  "hanja": "日課",
  "meaning_zh": "每日作息、日常行程",
  "example_ko": "저의 하루 일과를 소개할게요.",
  "example_zh": "介紹一下我一天的作息。"
 },
 {
  "id": "v_3051",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "기상",
  "pos": "名詞",
  "hanja": "起床",
  "meaning_zh": "起床（正式）",
  "example_ko": "기상 시간은 여섯 시예요.",
  "example_zh": "起床時間是六點。"
 },
 {
  "id": "v_3052",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "취침",
  "pos": "名詞",
  "hanja": "就寢",
  "meaning_zh": "就寢",
  "example_ko": "취침 전에 스마트폰을 보지 마세요.",
  "example_zh": "睡前不要看手機。"
 },
 {
  "id": "v_3053",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "걷기",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "走路、健走（運動）",
  "example_ko": "걷기는 건강에 좋아요.",
  "example_zh": "健走對健康很好。"
 },
 {
  "id": "v_3054",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "줄넘기",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "跳繩",
  "example_ko": "매일 줄넘기를 백 번 해요.",
  "example_zh": "每天跳繩一百下。"
 },
 {
  "id": "v_3055",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "비만",
  "pos": "名詞",
  "hanja": "肥滿",
  "meaning_zh": "肥胖",
  "example_ko": "비만은 건강에 나빠요.",
  "example_zh": "肥胖對健康不好。"
 },
 {
  "id": "v_3056",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "체력",
  "pos": "名詞",
  "hanja": "體力",
  "meaning_zh": "體力",
  "example_ko": "요즘 체력이 많이 떨어졌어요.",
  "example_zh": "最近體力差很多。"
 },
 {
  "id": "v_3057",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "피로",
  "pos": "名詞",
  "hanja": "疲勞",
  "meaning_zh": "疲勞",
  "example_ko": "피로가 쌓였어요.",
  "example_zh": "累積了疲勞。"
 },
 {
  "id": "v_3058",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "회복하다",
  "pos": "動詞",
  "hanja": "回復",
  "meaning_zh": "恢復",
  "example_ko": "충분히 자면 피로가 회복돼요.",
  "example_zh": "睡飽了疲勞就會恢復。"
 },
 {
  "id": "v_3059",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "자기계발",
  "pos": "名詞",
  "hanja": "自己啓發",
  "meaning_zh": "自我成長、自我提升",
  "example_ko": "퇴근 후에 자기계발을 해요.",
  "example_zh": "下班後做自我提升。"
 },
 {
  "id": "v_3060",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "금주",
  "pos": "名詞",
  "hanja": "禁酒",
  "meaning_zh": "戒酒、禁酒",
  "example_ko": "건강을 위해 금주하기로 했어요.",
  "example_zh": "為了健康決定戒酒。"
 },
 {
  "id": "v_3061",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "체중계",
  "pos": "名詞",
  "hanja": "體重計",
  "meaning_zh": "體重計",
  "example_ko": "아침마다 체중계에 올라가요.",
  "example_zh": "每天早上量體重。"
 },
 {
  "id": "v_3062",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "식습관",
  "pos": "名詞",
  "hanja": "食習慣",
  "meaning_zh": "飲食習慣",
  "example_ko": "건강한 식습관이 중요해요.",
  "example_zh": "健康的飲食習慣很重要。"
 },
 {
  "id": "v_3063",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "잔소리",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "嘮叨、碎念",
  "example_ko": "엄마의 잔소리가 듣기 싫어요.",
  "example_zh": "不想聽媽媽碎念。"
 },
 {
  "id": "v_3064",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "word": "미루다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "拖延、推遲",
  "example_ko": "숙제를 내일로 미루지 마세요.",
  "example_zh": "別把作業拖到明天。"
 },
 {
  "id": "v_3065",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "계획",
  "pos": "名詞",
  "hanja": "計劃",
  "meaning_zh": "計畫",
  "example_ko": "방학 계획을 세웠어요.",
  "example_zh": "訂了放假計畫。"
 },
 {
  "id": "v_3066",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "목표",
  "pos": "名詞",
  "hanja": "目標",
  "meaning_zh": "目標",
  "example_ko": "올해 목표는 토픽 삼 급이에요.",
  "example_zh": "今年的目標是 TOPIK 三級。"
 },
 {
  "id": "v_3067",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "꿈",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "夢想；夢",
  "example_ko": "제 꿈은 선생님이 되는 거예요.",
  "example_zh": "我的夢想是成為老師。"
 },
 {
  "id": "v_3068",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "장래",
  "pos": "名詞",
  "hanja": "將來",
  "meaning_zh": "將來",
  "example_ko": "장래에 뭐가 되고 싶어요?",
  "example_zh": "將來想做什麼？"
 },
 {
  "id": "v_3069",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "미래",
  "pos": "名詞",
  "hanja": "未來",
  "meaning_zh": "未來",
  "example_ko": "미래는 아무도 몰라요.",
  "example_zh": "未來沒有人知道。"
 },
 {
  "id": "v_3070",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "희망",
  "pos": "名詞",
  "hanja": "希望",
  "meaning_zh": "希望",
  "example_ko": "희망을 잃지 마세요.",
  "example_zh": "不要失去希望。"
 },
 {
  "id": "v_3071",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "바라다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "希望、盼望",
  "example_ko": "모두 건강하기를 바라요.",
  "example_zh": "希望大家都健康。"
 },
 {
  "id": "v_3072",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "결정하다",
  "pos": "動詞",
  "hanja": "決定",
  "meaning_zh": "決定",
  "example_ko": "유학을 가기로 결정했어요.",
  "example_zh": "決定去留學。"
 },
 {
  "id": "v_3073",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "선택하다",
  "pos": "動詞",
  "hanja": "選擇",
  "meaning_zh": "選擇",
  "example_ko": "두 가지 중에서 하나를 선택하세요.",
  "example_zh": "請在兩個中選一個。"
 },
 {
  "id": "v_3074",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "노력하다",
  "pos": "動詞",
  "hanja": "努力",
  "meaning_zh": "努力",
  "example_ko": "꿈을 위해 열심히 노력하고 있어요.",
  "example_zh": "正在為夢想努力。"
 },
 {
  "id": "v_3075",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "성공하다",
  "pos": "動詞",
  "hanja": "成功",
  "meaning_zh": "成功",
  "example_ko": "그 사업은 크게 성공했어요.",
  "example_zh": "那個事業大獲成功。"
 },
 {
  "id": "v_3076",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "실패하다",
  "pos": "動詞",
  "hanja": "失敗",
  "meaning_zh": "失敗",
  "example_ko": "실패해도 다시 하면 돼요.",
  "example_zh": "失敗了再做一次就好。"
 },
 {
  "id": "v_3077",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "이루다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "實現、達成",
  "example_ko": "드디어 꿈을 이뤘어요.",
  "example_zh": "終於實現了夢想。"
 },
 {
  "id": "v_3078",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "기회",
  "pos": "名詞",
  "hanja": "機會",
  "meaning_zh": "機會",
  "example_ko": "좋은 기회를 놓치지 마세요.",
  "example_zh": "不要錯過好機會。"
 },
 {
  "id": "v_3079",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "가능성",
  "pos": "名詞",
  "hanja": "可能性",
  "meaning_zh": "可能性",
  "example_ko": "합격할 가능성이 높아요.",
  "example_zh": "錄取的可能性很高。"
 },
 {
  "id": "v_3080",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "능력",
  "pos": "名詞",
  "hanja": "能力",
  "meaning_zh": "能力",
  "example_ko": "그는 외국어 능력이 뛰어나요.",
  "example_zh": "他外語能力很強。"
 },
 {
  "id": "v_3081",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "경험",
  "pos": "名詞",
  "hanja": "經驗",
  "meaning_zh": "經驗",
  "example_ko": "좋은 경험이 됐어요.",
  "example_zh": "成了很好的經驗。"
 },
 {
  "id": "v_3082",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "진로",
  "pos": "名詞",
  "hanja": "進路",
  "meaning_zh": "出路、未來方向",
  "example_ko": "진로 때문에 고민이에요.",
  "example_zh": "為未來方向煩惱。"
 },
 {
  "id": "v_3083",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "직장",
  "pos": "名詞",
  "hanja": "職場",
  "meaning_zh": "工作單位、公司",
  "example_ko": "직장이 집에서 가까워요.",
  "example_zh": "公司離家很近。"
 },
 {
  "id": "v_3084",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "취업",
  "pos": "名詞",
  "hanja": "就業",
  "meaning_zh": "就業、找到工作",
  "example_ko": "졸업 후에 취업했어요.",
  "example_zh": "畢業後找到了工作。"
 },
 {
  "id": "v_3085",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "유학",
  "pos": "名詞",
  "hanja": "留學",
  "meaning_zh": "留學",
  "example_ko": "한국으로 유학을 가고 싶어요.",
  "example_zh": "想去韓國留學。"
 },
 {
  "id": "v_3086",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "자격증",
  "pos": "名詞",
  "hanja": "資格證",
  "meaning_zh": "證照",
  "example_ko": "요리 자격증을 땄어요.",
  "example_zh": "考到了廚師證照。"
 },
 {
  "id": "v_3087",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "따다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "取得（證照）；摘",
  "example_ko": "운전면허를 땄어요.",
  "example_zh": "考到了駕照。"
 },
 {
  "id": "v_3088",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "저축",
  "pos": "名詞",
  "hanja": "貯蓄",
  "meaning_zh": "儲蓄、存款",
  "example_ko": "월급의 반을 저축해요.",
  "example_zh": "把一半的薪水存起來。"
 },
 {
  "id": "v_3089",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "열정",
  "pos": "名詞",
  "hanja": "熱情",
  "meaning_zh": "熱情、熱忱",
  "example_ko": "그 선생님은 열정이 넘쳐요.",
  "example_zh": "那位老師充滿熱忱。"
 },
 {
  "id": "v_3090",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "용기",
  "pos": "名詞",
  "hanja": "勇氣",
  "meaning_zh": "勇氣",
  "example_ko": "용기를 내서 말했어요.",
  "example_zh": "鼓起勇氣說了。"
 },
 {
  "id": "v_3091",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "인생",
  "pos": "名詞",
  "hanja": "人生",
  "meaning_zh": "人生",
  "example_ko": "인생은 한 번뿐이에요.",
  "example_zh": "人生只有一次。"
 },
 {
  "id": "v_3092",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "버킷리스트",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "願望清單",
  "example_ko": "버킷리스트에 오로라 보기가 있어요.",
  "example_zh": "願望清單裡有看極光。"
 },
 {
  "id": "v_3093",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "세우다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "訂立（計畫）；停（車）；立起",
  "example_ko": "새해 계획을 세웠어요.",
  "example_zh": "訂了新年計畫。"
 },
 {
  "id": "v_3094",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "상상하다",
  "pos": "動詞",
  "hanja": "想像",
  "meaning_zh": "想像",
  "example_ko": "십 년 후의 나를 상상해 봐요.",
  "example_zh": "想像一下十年後的自己。"
 },
 {
  "id": "v_3095",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "기대하다",
  "pos": "動詞",
  "hanja": "期待",
  "meaning_zh": "期待",
  "example_ko": "다음 여행을 기대하고 있어요.",
  "example_zh": "很期待下一次的旅行。"
 },
 {
  "id": "v_3096",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "실망하다",
  "pos": "動詞",
  "hanja": "失望",
  "meaning_zh": "失望",
  "example_ko": "결과에 실망했어요.",
  "example_zh": "對結果很失望。"
 },
 {
  "id": "v_3097",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "계획표",
  "pos": "名詞",
  "hanja": "計劃表",
  "meaning_zh": "計畫表",
  "example_ko": "공부 계획표를 만들었어요.",
  "example_zh": "做了讀書計畫表。"
 },
 {
  "id": "v_3098",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "꿈꾸다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "夢想、夢見",
  "example_ko": "세계 여행을 꿈꿔요.",
  "example_zh": "夢想環遊世界。"
 },
 {
  "id": "v_3099",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "시도하다",
  "pos": "動詞",
  "hanja": "試圖",
  "meaning_zh": "嘗試",
  "example_ko": "새로운 방법을 시도해 봤어요.",
  "example_zh": "嘗試了新方法。"
 },
 {
  "id": "v_3100",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "망설이다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "猶豫",
  "example_ko": "망설이지 말고 해 보세요.",
  "example_zh": "別猶豫，試試看。"
 },
 {
  "id": "v_3101",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "후회하다",
  "pos": "動詞",
  "hanja": "後悔",
  "meaning_zh": "後悔",
  "example_ko": "그때 공부를 안 한 것을 후회해요.",
  "example_zh": "後悔那時候沒有好好讀書。"
 },
 {
  "id": "v_3102",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "word": "달성하다",
  "pos": "動詞",
  "hanja": "達成",
  "meaning_zh": "達成",
  "example_ko": "목표를 달성했어요.",
  "example_zh": "達成了目標。"
 },
 {
  "id": "v_3103",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "아주",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "非常、很",
  "example_ko": "이 영화는 아주 재미있어요.",
  "example_zh": "這部電影非常有趣。"
 },
 {
  "id": "v_3104",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "매우",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "非常、極（書面）",
  "example_ko": "오늘은 매우 추운 날씨예요.",
  "example_zh": "今天天氣非常冷。"
 },
 {
  "id": "v_3105",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "굉장히",
  "pos": "副詞",
  "hanja": "宏壯",
  "meaning_zh": "非常、相當",
  "example_ko": "그 식당은 굉장히 유명해요.",
  "example_zh": "那家餐廳相當有名。"
 },
 {
  "id": "v_3106",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "정말",
  "pos": "副詞",
  "hanja": "正",
  "meaning_zh": "真的、實在",
  "example_ko": "정말 고마워요.",
  "example_zh": "真的很謝謝你。"
 },
 {
  "id": "v_3107",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "진짜",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "真的（口語）",
  "example_ko": "진짜 맛있어요!",
  "example_zh": "真的好好吃！"
 },
 {
  "id": "v_3108",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "참",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "真、實在",
  "example_ko": "날씨가 참 좋네요.",
  "example_zh": "天氣真好。"
 },
 {
  "id": "v_3109",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "꽤",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "相當、頗",
  "example_ko": "한국어를 꽤 잘하시네요.",
  "example_zh": "你韓文說得相當好呢。"
 },
 {
  "id": "v_3110",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "좀",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "稍微、一點；（請求時）麻煩",
  "example_ko": "좀 도와주세요.",
  "example_zh": "請幫我一下。"
 },
 {
  "id": "v_3111",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "약간",
  "pos": "副詞",
  "hanja": "若干",
  "meaning_zh": "稍微、有點",
  "example_ko": "약간 피곤해요.",
  "example_zh": "有點累。"
 },
 {
  "id": "v_3112",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "거의",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "幾乎、差不多",
  "example_ko": "숙제를 거의 다 했어요.",
  "example_zh": "作業差不多寫完了。"
 },
 {
  "id": "v_3113",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "전혀",
  "pos": "副詞",
  "hanja": "全",
  "meaning_zh": "完全（不）、一點也（不）",
  "example_ko": "저는 술을 전혀 못 마셔요.",
  "example_zh": "我完全不能喝酒。"
 },
 {
  "id": "v_3114",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "별로",
  "pos": "副詞",
  "hanja": "別",
  "meaning_zh": "不太、不怎麼（後接否定）",
  "example_ko": "그 영화는 별로 재미없어요.",
  "example_zh": "那部電影不怎麼好看。"
 },
 {
  "id": "v_3115",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "완전히",
  "pos": "副詞",
  "hanja": "完全",
  "meaning_zh": "完全地",
  "example_ko": "감기가 완전히 나았어요.",
  "example_zh": "感冒完全好了。"
 },
 {
  "id": "v_3116",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "갑자기",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "突然",
  "example_ko": "갑자기 비가 왔어요.",
  "example_zh": "突然下雨了。"
 },
 {
  "id": "v_3117",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "드디어",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "終於",
  "example_ko": "드디어 방학이에요!",
  "example_zh": "終於放假了！"
 },
 {
  "id": "v_3118",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "결국",
  "pos": "副詞",
  "hanja": "結局",
  "meaning_zh": "結果、最後、終究",
  "example_ko": "결국 시험에 합격했어요.",
  "example_zh": "最後考上了。"
 },
 {
  "id": "v_3119",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "마침",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "正好、剛好",
  "example_ko": "마침 버스가 왔어요.",
  "example_zh": "公車剛好來了。"
 },
 {
  "id": "v_3120",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "우연히",
  "pos": "副詞",
  "hanja": "偶然",
  "meaning_zh": "偶然、碰巧",
  "example_ko": "길에서 우연히 친구를 만났어요.",
  "example_zh": "在路上碰巧遇到朋友。"
 },
 {
  "id": "v_3121",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "일부러",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "故意、特地",
  "example_ko": "일부러 그런 게 아니에요.",
  "example_zh": "我不是故意的。"
 },
 {
  "id": "v_3122",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "꼭",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "一定、務必",
  "example_ko": "내일 꼭 오세요.",
  "example_zh": "明天一定要來。"
 },
 {
  "id": "v_3123",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "절대",
  "pos": "副詞",
  "hanja": "絶對",
  "meaning_zh": "絕對（後接否定）",
  "example_ko": "절대 포기하지 마세요.",
  "example_zh": "絕對不要放棄。"
 },
 {
  "id": "v_3124",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "그냥",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "就那樣、只是、隨便",
  "example_ko": "그냥 집에 있었어요.",
  "example_zh": "就只是待在家。"
 },
 {
  "id": "v_3125",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "겨우",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "好不容易、勉強；才（只有）",
  "example_ko": "겨우 막차를 탔어요.",
  "example_zh": "好不容易搭上了末班車。"
 },
 {
  "id": "v_3126",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "특히",
  "pos": "副詞",
  "hanja": "特",
  "meaning_zh": "特別是、尤其",
  "example_ko": "저는 과일, 특히 딸기를 좋아해요.",
  "example_zh": "我喜歡水果，尤其是草莓。"
 },
 {
  "id": "v_3127",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "주로",
  "pos": "副詞",
  "hanja": "主",
  "meaning_zh": "主要、大多",
  "example_ko": "주말에는 주로 집에서 쉬어요.",
  "example_zh": "週末大多在家休息。"
 },
 {
  "id": "v_3128",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "대부분",
  "pos": "名詞／副詞",
  "hanja": "大部分",
  "meaning_zh": "大部分",
  "example_ko": "학생들 대부분이 찬성했어요.",
  "example_zh": "大部分的學生都贊成。"
 },
 {
  "id": "v_3129",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "모두",
  "pos": "名詞／副詞",
  "hanja": null,
  "meaning_zh": "全部、大家",
  "example_ko": "모두 모였어요.",
  "example_zh": "大家都到齊了。"
 },
 {
  "id": "v_3130",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "서로",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "互相、彼此",
  "example_ko": "서로 도와요.",
  "example_zh": "互相幫忙。"
 },
 {
  "id": "v_3131",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "그러나",
  "pos": "連接詞",
  "hanja": null,
  "meaning_zh": "然而、但是（書面）",
  "example_ko": "열심히 했다. 그러나 결과는 좋지 않았다.",
  "example_zh": "努力了。然而結果並不好。"
 },
 {
  "id": "v_3132",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "그러므로",
  "pos": "連接詞",
  "hanja": null,
  "meaning_zh": "所以、因此（論述）",
  "example_ko": "운동은 건강에 좋다. 그러므로 매일 해야 한다.",
  "example_zh": "運動對健康有益。所以每天都要做。"
 },
 {
  "id": "v_3133",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "따라서",
  "pos": "連接詞",
  "hanja": null,
  "meaning_zh": "因此、因而（書面）",
  "example_ko": "비가 많이 왔다. 따라서 행사가 취소되었다.",
  "example_zh": "下了很多雨。因此活動取消了。"
 },
 {
  "id": "v_3134",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "왜냐하면",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "因為（後接 -기 때문이다）",
  "example_ko": "오늘은 못 가요. 왜냐하면 일이 있기 때문이에요.",
  "example_zh": "今天不能去。因為有事。"
 },
 {
  "id": "v_3135",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "게다가",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "而且、再加上",
  "example_ko": "비가 오고 게다가 바람도 불어요.",
  "example_zh": "下雨，而且還颳風。"
 },
 {
  "id": "v_3136",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "그러면",
  "pos": "連接詞",
  "hanja": null,
  "meaning_zh": "那麼（的話）、這樣的話",
  "example_ko": "그러면 내일 다시 올게요.",
  "example_zh": "那麼我明天再來。"
 },
 {
  "id": "v_3137",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "그렇지만",
  "pos": "連接詞",
  "hanja": null,
  "meaning_zh": "但是、可是",
  "example_ko": "피곤해요. 그렇지만 숙제를 해야 해요.",
  "example_zh": "很累。可是還得寫作業。"
 },
 {
  "id": "v_3138",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "아무리",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "無論怎麼、再怎麼（後接 -아/어도）",
  "example_ko": "아무리 바빠도 밥은 먹어야 해요.",
  "example_zh": "再怎麼忙也要吃飯。"
 },
 {
  "id": "v_3139",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "어쨌든",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "總之、不管怎樣",
  "example_ko": "어쨌든 잘 끝났어요.",
  "example_zh": "總之順利結束了。"
 },
 {
  "id": "v_3140",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "word": "가장",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "最",
  "example_ko": "가장 좋아하는 음식이 뭐예요?",
  "example_zh": "最喜歡的食物是什麼？"
 },
 {
  "id": "v_3201",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "이력서",
  "pos": "名詞",
  "hanja": "履歷書",
  "meaning_zh": "履歷表",
  "example_ko": "이력서에 사진을 붙여 주세요.",
  "example_zh": "請在履歷表上貼照片。"
 },
 {
  "id": "v_3202",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "자기소개서",
  "pos": "名詞",
  "hanja": "自己紹介書",
  "meaning_zh": "自傳、自我介紹書",
  "example_ko": "자기소개서를 몇 번이나 고쳐 썼어요.",
  "example_zh": "自傳改寫了好幾次。"
 },
 {
  "id": "v_3203",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "면접",
  "pos": "名詞",
  "hanja": "面接",
  "meaning_zh": "面試",
  "example_ko": "내일 회사 면접이 있어요.",
  "example_zh": "明天有公司面試。"
 },
 {
  "id": "v_3204",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "면접관",
  "pos": "名詞",
  "hanja": "面接官",
  "meaning_zh": "面試官",
  "example_ko": "면접관이 날카로운 질문을 했어요.",
  "example_zh": "面試官問了尖銳的問題。"
 },
 {
  "id": "v_3205",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "지원하다",
  "pos": "動詞",
  "hanja": "志願",
  "meaning_zh": "應徵、報名",
  "example_ko": "마케팅 부서에 지원했어요.",
  "example_zh": "應徵了行銷部門。"
 },
 {
  "id": "v_3206",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "지원자",
  "pos": "名詞",
  "hanja": "志願者",
  "meaning_zh": "應徵者",
  "example_ko": "이번에는 지원자가 아주 많아요.",
  "example_zh": "這次應徵者非常多。"
 },
 {
  "id": "v_3207",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "채용",
  "pos": "名詞",
  "hanja": "採用",
  "meaning_zh": "錄用、招募",
  "example_ko": "신입 사원을 채용하고 있어요.",
  "example_zh": "正在招募新進員工。"
 },
 {
  "id": "v_3208",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "서류",
  "pos": "名詞",
  "hanja": "書類",
  "meaning_zh": "文件、資料",
  "example_ko": "필요한 서류를 이메일로 보내세요.",
  "example_zh": "請用電子郵件寄出需要的文件。"
 },
 {
  "id": "v_3209",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "경력",
  "pos": "名詞",
  "hanja": "經歷",
  "meaning_zh": "經歷、資歷",
  "example_ko": "삼 년 경력이 있어요.",
  "example_zh": "有三年的工作經歷。"
 },
 {
  "id": "v_3210",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "신입",
  "pos": "名詞",
  "hanja": "新入",
  "meaning_zh": "新進（員工、生）",
  "example_ko": "신입 사원 교육이 시작됐어요.",
  "example_zh": "新進員工培訓開始了。"
 },
 {
  "id": "v_3211",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "학력",
  "pos": "名詞",
  "hanja": "學歷",
  "meaning_zh": "學歷",
  "example_ko": "요즘은 학력보다 능력을 봐요.",
  "example_zh": "現在比起學歷更看重能力。"
 },
 {
  "id": "v_3212",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "자격",
  "pos": "名詞",
  "hanja": "資格",
  "meaning_zh": "資格、條件",
  "example_ko": "지원 자격을 확인하세요.",
  "example_zh": "請確認應徵資格。"
 },
 {
  "id": "v_3213",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "조건",
  "pos": "名詞",
  "hanja": "條件",
  "meaning_zh": "條件",
  "example_ko": "근무 조건이 좋아요.",
  "example_zh": "工作條件很好。"
 },
 {
  "id": "v_3214",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "연봉",
  "pos": "名詞",
  "hanja": "年俸",
  "meaning_zh": "年薪",
  "example_ko": "연봉 협상을 했어요.",
  "example_zh": "進行了年薪談判。"
 },
 {
  "id": "v_3215",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "공고",
  "pos": "名詞",
  "hanja": "公告",
  "meaning_zh": "公告、招聘啟事",
  "example_ko": "채용 공고를 봤어요.",
  "example_zh": "看到了徵才公告。"
 },
 {
  "id": "v_3216",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "구인",
  "pos": "名詞",
  "hanja": "求人",
  "meaning_zh": "徵人",
  "example_ko": "구인 광고가 많아요.",
  "example_zh": "徵人廣告很多。"
 },
 {
  "id": "v_3217",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "구직",
  "pos": "名詞",
  "hanja": "求職",
  "meaning_zh": "求職",
  "example_ko": "구직 활동을 하고 있어요.",
  "example_zh": "正在找工作。"
 },
 {
  "id": "v_3218",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "취업난",
  "pos": "名詞",
  "hanja": "就業難",
  "meaning_zh": "就業困難、求職難",
  "example_ko": "청년 취업난이 심각해요.",
  "example_zh": "年輕人找工作很困難。"
 },
 {
  "id": "v_3219",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "인턴",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "實習（生）",
  "example_ko": "방학 동안 인턴으로 일했어요.",
  "example_zh": "放假期間當實習生。"
 },
 {
  "id": "v_3220",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "정규직",
  "pos": "名詞",
  "hanja": "正規職",
  "meaning_zh": "正職",
  "example_ko": "정규직으로 채용됐어요.",
  "example_zh": "以正職錄取了。"
 },
 {
  "id": "v_3221",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "계약직",
  "pos": "名詞",
  "hanja": "契約職",
  "meaning_zh": "約聘人員",
  "example_ko": "처음에는 계약직으로 일했어요.",
  "example_zh": "一開始是約聘人員。"
 },
 {
  "id": "v_3222",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "아르바이트",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "打工、兼職",
  "example_ko": "주말에 카페에서 아르바이트를 해요.",
  "example_zh": "週末在咖啡廳打工。"
 },
 {
  "id": "v_3223",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "각오",
  "pos": "名詞",
  "hanja": "覺悟",
  "meaning_zh": "決心、覺悟",
  "example_ko": "열심히 하겠다는 각오를 말했어요.",
  "example_zh": "說出了會努力的決心。"
 },
 {
  "id": "v_3224",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "포부",
  "pos": "名詞",
  "hanja": "抱負",
  "meaning_zh": "抱負",
  "example_ko": "입사 후의 포부를 말해 보세요.",
  "example_zh": "請說說進公司後的抱負。"
 },
 {
  "id": "v_3225",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "인상",
  "pos": "名詞",
  "hanja": "印象",
  "meaning_zh": "印象",
  "example_ko": "그 사람은 인상이 좋아요.",
  "example_zh": "那個人給人的印象很好。"
 },
 {
  "id": "v_3226",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "첫인상",
  "pos": "名詞",
  "hanja": "印象",
  "meaning_zh": "第一印象",
  "example_ko": "면접에서는 첫인상이 중요해요.",
  "example_zh": "面試時第一印象很重要。"
 },
 {
  "id": "v_3227",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "복장",
  "pos": "名詞",
  "hanja": "服裝",
  "meaning_zh": "服裝、穿著",
  "example_ko": "면접 복장은 단정해야 해요.",
  "example_zh": "面試服裝要端正。"
 },
 {
  "id": "v_3228",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "정장",
  "pos": "名詞",
  "hanja": "正裝",
  "meaning_zh": "正式服裝、套裝",
  "example_ko": "면접 때 정장을 입었어요.",
  "example_zh": "面試時穿了正式服裝。"
 },
 {
  "id": "v_3229",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "태도",
  "pos": "名詞",
  "hanja": "態度",
  "meaning_zh": "態度",
  "example_ko": "성실한 태도가 중요해요.",
  "example_zh": "認真的態度很重要。"
 },
 {
  "id": "v_3230",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "적극적",
  "pos": "名詞",
  "hanja": "積極的",
  "meaning_zh": "積極的",
  "example_ko": "적극적인 자세로 일해요.",
  "example_zh": "用積極的態度工作。"
 },
 {
  "id": "v_3231",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "통과하다",
  "pos": "動詞",
  "hanja": "通過",
  "meaning_zh": "通過",
  "example_ko": "서류 심사를 통과했어요.",
  "example_zh": "通過了書面審查。"
 },
 {
  "id": "v_3232",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "탈락하다",
  "pos": "動詞",
  "hanja": "脫落",
  "meaning_zh": "落選、被淘汰",
  "example_ko": "아쉽게도 면접에서 탈락했어요.",
  "example_zh": "很可惜在面試中落選了。"
 },
 {
  "id": "v_3233",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "최종",
  "pos": "名詞",
  "hanja": "最終",
  "meaning_zh": "最終、最後",
  "example_ko": "최종 면접까지 갔어요.",
  "example_zh": "走到了最終面試。"
 },
 {
  "id": "v_3234",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "word": "떨어지다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "落榜；掉落；（價格）下降",
  "example_ko": "시험에 떨어져서 다시 준비해요.",
  "example_zh": "考試沒考上，重新準備。"
 },
 {
  "id": "v_3235",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "상사",
  "pos": "名詞",
  "hanja": "上司",
  "meaning_zh": "上司",
  "example_ko": "상사에게 보고했어요.",
  "example_zh": "向上司報告了。"
 },
 {
  "id": "v_3236",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "부하",
  "pos": "名詞",
  "hanja": "部下",
  "meaning_zh": "部屬、下屬",
  "example_ko": "부하 직원을 잘 챙겨요.",
  "example_zh": "很照顧下屬。"
 },
 {
  "id": "v_3237",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "사장",
  "pos": "名詞",
  "hanja": "社長",
  "meaning_zh": "社長、老闆",
  "example_ko": "사장님이 회의에 오셨어요.",
  "example_zh": "社長來參加會議了。"
 },
 {
  "id": "v_3238",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "부장",
  "pos": "名詞",
  "hanja": "部長",
  "meaning_zh": "部長、經理",
  "example_ko": "부장님께 결재를 받았어요.",
  "example_zh": "得到了部長的核准。"
 },
 {
  "id": "v_3239",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "과장",
  "pos": "名詞",
  "hanja": "課長",
  "meaning_zh": "課長、科長",
  "example_ko": "과장님이 출장 중이세요.",
  "example_zh": "課長正在出差。"
 },
 {
  "id": "v_3240",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "대리",
  "pos": "名詞",
  "hanja": "代理",
  "meaning_zh": "代理（職級）",
  "example_ko": "김 대리가 이 일을 맡았어요.",
  "example_zh": "金代理負責這件事。"
 },
 {
  "id": "v_3241",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "사원",
  "pos": "名詞",
  "hanja": "社員",
  "meaning_zh": "職員、員工（基層）",
  "example_ko": "신입 사원이 세 명 들어왔어요.",
  "example_zh": "進來了三位新職員。"
 },
 {
  "id": "v_3242",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "팀장",
  "pos": "名詞",
  "hanja": "長",
  "meaning_zh": "組長、團隊主管",
  "example_ko": "팀장님이 회의를 시작했어요.",
  "example_zh": "組長開始開會了。"
 },
 {
  "id": "v_3243",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "부서",
  "pos": "名詞",
  "hanja": "部署",
  "meaning_zh": "部門",
  "example_ko": "어느 부서에서 일해요?",
  "example_zh": "你在哪個部門工作？"
 },
 {
  "id": "v_3244",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "회의",
  "pos": "名詞",
  "hanja": "會議",
  "meaning_zh": "會議、開會",
  "example_ko": "오후에 회의가 있어요.",
  "example_zh": "下午有會議。"
 },
 {
  "id": "v_3245",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "회의실",
  "pos": "名詞",
  "hanja": "會議室",
  "meaning_zh": "會議室",
  "example_ko": "회의실을 예약했어요.",
  "example_zh": "預約了會議室。"
 },
 {
  "id": "v_3246",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "보고하다",
  "pos": "動詞",
  "hanja": "報告",
  "meaning_zh": "報告、匯報",
  "example_ko": "결과를 상사에게 보고했어요.",
  "example_zh": "把結果報告給上司。"
 },
 {
  "id": "v_3247",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "보고서",
  "pos": "名詞",
  "hanja": "報告書",
  "meaning_zh": "報告書、報告",
  "example_ko": "보고서를 금요일까지 내야 해요.",
  "example_zh": "報告要在星期五前交。"
 },
 {
  "id": "v_3248",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "결재",
  "pos": "名詞",
  "hanja": "決裁",
  "meaning_zh": "核准、批示",
  "example_ko": "부장님 결재가 필요해요.",
  "example_zh": "需要部長核准。"
 },
 {
  "id": "v_3249",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "업무",
  "pos": "名詞",
  "hanja": "業務",
  "meaning_zh": "業務、工作",
  "example_ko": "오늘 업무가 많아요.",
  "example_zh": "今天工作很多。"
 },
 {
  "id": "v_3250",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "담당자",
  "pos": "名詞",
  "hanja": "擔當者",
  "meaning_zh": "負責人",
  "example_ko": "담당자에게 연락해 주세요.",
  "example_zh": "請聯絡負責人。"
 },
 {
  "id": "v_3251",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "출장",
  "pos": "名詞",
  "hanja": "出張",
  "meaning_zh": "出差",
  "example_ko": "다음 주에 부산으로 출장을 가요.",
  "example_zh": "下週要去釜山出差。"
 },
 {
  "id": "v_3252",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "야근",
  "pos": "名詞",
  "hanja": "夜勤",
  "meaning_zh": "加班（晚上）",
  "example_ko": "어제 늦게까지 야근했어요.",
  "example_zh": "昨天加班到很晚。"
 },
 {
  "id": "v_3253",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "회식",
  "pos": "名詞",
  "hanja": "會食",
  "meaning_zh": "（公司）聚餐",
  "example_ko": "오늘 저녁에 회식이 있어요.",
  "example_zh": "今晚有公司聚餐。"
 },
 {
  "id": "v_3254",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "거래처",
  "pos": "名詞",
  "hanja": "去來處",
  "meaning_zh": "客戶、往來廠商",
  "example_ko": "거래처와 미팅이 있어요.",
  "example_zh": "和客戶有會議。"
 },
 {
  "id": "v_3255",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "마감",
  "pos": "名詞",
  "hanja": "磨勘",
  "meaning_zh": "截止、期限",
  "example_ko": "원고 마감이 내일이에요.",
  "example_zh": "稿件截止日是明天。"
 },
 {
  "id": "v_3256",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "기한",
  "pos": "名詞",
  "hanja": "期限",
  "meaning_zh": "期限",
  "example_ko": "제출 기한을 지켜 주세요.",
  "example_zh": "請遵守繳交期限。"
 },
 {
  "id": "v_3257",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "처리하다",
  "pos": "動詞",
  "hanja": "處理",
  "meaning_zh": "處理",
  "example_ko": "급한 일부터 처리하세요.",
  "example_zh": "請先處理緊急的事。"
 },
 {
  "id": "v_3258",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "지시",
  "pos": "名詞",
  "hanja": "指示",
  "meaning_zh": "指示",
  "example_ko": "상사의 지시를 따랐어요.",
  "example_zh": "照上司的指示做了。"
 },
 {
  "id": "v_3259",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "협조",
  "pos": "名詞",
  "hanja": "協助",
  "meaning_zh": "協助、配合",
  "example_ko": "여러분의 협조 부탁드립니다.",
  "example_zh": "請大家多多配合。"
 },
 {
  "id": "v_3260",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "프로젝트",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "專案、計畫",
  "example_ko": "새 프로젝트를 맡았어요.",
  "example_zh": "負責了新專案。"
 },
 {
  "id": "v_3261",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "사무실",
  "pos": "名詞",
  "hanja": "事務室",
  "meaning_zh": "辦公室",
  "example_ko": "사무실이 역 근처에 있어요.",
  "example_zh": "辦公室在車站附近。"
 },
 {
  "id": "v_3262",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "복사하다",
  "pos": "動詞",
  "hanja": "複寫",
  "meaning_zh": "影印、複製",
  "example_ko": "이 서류를 다섯 장 복사해 주세요.",
  "example_zh": "請把這份文件影印五份。"
 },
 {
  "id": "v_3263",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "프린터",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "印表機",
  "example_ko": "프린터에 종이가 없어요.",
  "example_zh": "印表機沒紙了。"
 },
 {
  "id": "v_3264",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "명함",
  "pos": "名詞",
  "hanja": "名銜",
  "meaning_zh": "名片",
  "example_ko": "처음 만나서 명함을 주고받았어요.",
  "example_zh": "初次見面交換了名片。"
 },
 {
  "id": "v_3265",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "직급",
  "pos": "名詞",
  "hanja": "職級",
  "meaning_zh": "職級、職位",
  "example_ko": "직급에 따라 월급이 달라요.",
  "example_zh": "薪水依職級而不同。"
 },
 {
  "id": "v_3266",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "승진하다",
  "pos": "動詞",
  "hanja": "昇進",
  "meaning_zh": "升遷、升職",
  "example_ko": "올해 과장으로 승진했어요.",
  "example_zh": "今年升為課長。"
 },
 {
  "id": "v_3267",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "근무하다",
  "pos": "動詞",
  "hanja": "勤務",
  "meaning_zh": "上班、任職",
  "example_ko": "은행에서 근무하고 있어요.",
  "example_zh": "在銀行上班。"
 },
 {
  "id": "v_3268",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "word": "재택근무",
  "pos": "名詞",
  "hanja": "在宅勤務",
  "meaning_zh": "在家上班、遠距工作",
  "example_ko": "일주일에 두 번 재택근무를 해요.",
  "example_zh": "一週在家上班兩次。"
 },
 {
  "id": "v_3269",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "월급",
  "pos": "名詞",
  "hanja": "月給",
  "meaning_zh": "月薪",
  "example_ko": "오늘이 월급 받는 날이에요.",
  "example_zh": "今天是領薪水的日子。"
 },
 {
  "id": "v_3270",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "급여",
  "pos": "名詞",
  "hanja": "給與",
  "meaning_zh": "薪資、工資",
  "example_ko": "급여는 매달 십오 일에 나와요.",
  "example_zh": "薪資每月十五號發。"
 },
 {
  "id": "v_3271",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "보너스",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "獎金、紅利",
  "example_ko": "연말에 보너스를 받았어요.",
  "example_zh": "年底領到了獎金。"
 },
 {
  "id": "v_3272",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "수당",
  "pos": "名詞",
  "hanja": "手當",
  "meaning_zh": "津貼",
  "example_ko": "야근하면 수당이 나와요.",
  "example_zh": "加班會有津貼。"
 },
 {
  "id": "v_3273",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "복지",
  "pos": "名詞",
  "hanja": "福祉",
  "meaning_zh": "福利",
  "example_ko": "이 회사는 복지가 좋아요.",
  "example_zh": "這家公司福利很好。"
 },
 {
  "id": "v_3274",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "혜택",
  "pos": "名詞",
  "hanja": "惠澤",
  "meaning_zh": "優惠、好處、福利",
  "example_ko": "직원 할인 혜택이 있어요.",
  "example_zh": "有員工折扣優惠。"
 },
 {
  "id": "v_3275",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "연차",
  "pos": "名詞",
  "hanja": "年次",
  "meaning_zh": "年假（特休）",
  "example_ko": "연차를 내고 여행을 갔어요.",
  "example_zh": "請了特休去旅行。"
 },
 {
  "id": "v_3276",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "병가",
  "pos": "名詞",
  "hanja": "病暇",
  "meaning_zh": "病假",
  "example_ko": "감기 때문에 병가를 냈어요.",
  "example_zh": "因為感冒請了病假。"
 },
 {
  "id": "v_3277",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "출산휴가",
  "pos": "名詞",
  "hanja": "出産休暇",
  "meaning_zh": "產假",
  "example_ko": "다음 달부터 출산휴가예요.",
  "example_zh": "下個月開始休產假。"
 },
 {
  "id": "v_3278",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "육아휴직",
  "pos": "名詞",
  "hanja": "育兒休職",
  "meaning_zh": "育嬰假",
  "example_ko": "아빠도 육아휴직을 쓸 수 있어요.",
  "example_zh": "爸爸也可以請育嬰假。"
 },
 {
  "id": "v_3279",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "휴직",
  "pos": "名詞",
  "hanja": "休職",
  "meaning_zh": "留職停薪",
  "example_ko": "건강 때문에 휴직했어요.",
  "example_zh": "因為健康問題留職停薪。"
 },
 {
  "id": "v_3280",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "결근",
  "pos": "名詞",
  "hanja": "缺勤",
  "meaning_zh": "缺勤、曠職",
  "example_ko": "무단 결근을 하면 안 돼요.",
  "example_zh": "不可以無故曠職。"
 },
 {
  "id": "v_3281",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "조퇴",
  "pos": "名詞",
  "hanja": "早退",
  "meaning_zh": "早退",
  "example_ko": "몸이 안 좋아서 조퇴했어요.",
  "example_zh": "身體不舒服所以早退了。"
 },
 {
  "id": "v_3282",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "사직서",
  "pos": "名詞",
  "hanja": "辭職書",
  "meaning_zh": "辭呈",
  "example_ko": "사직서를 냈어요.",
  "example_zh": "遞出了辭呈。"
 },
 {
  "id": "v_3283",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "그만두다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "辭（職）、停止、放棄",
  "example_ko": "회사를 그만뒀어요.",
  "example_zh": "辭掉了工作。"
 },
 {
  "id": "v_3284",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "퇴사",
  "pos": "名詞",
  "hanja": "退社",
  "meaning_zh": "離職",
  "example_ko": "다음 달에 퇴사해요.",
  "example_zh": "下個月離職。"
 },
 {
  "id": "v_3285",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "이직",
  "pos": "名詞",
  "hanja": "移職",
  "meaning_zh": "轉職、換工作",
  "example_ko": "더 좋은 회사로 이직했어요.",
  "example_zh": "跳槽到更好的公司。"
 },
 {
  "id": "v_3286",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "은퇴",
  "pos": "名詞",
  "hanja": "隱退",
  "meaning_zh": "退休、引退",
  "example_ko": "아버지는 작년에 은퇴하셨어요.",
  "example_zh": "爸爸去年退休了。"
 },
 {
  "id": "v_3287",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "정년",
  "pos": "名詞",
  "hanja": "停年",
  "meaning_zh": "退休年齡",
  "example_ko": "정년까지 이 회사에서 일하고 싶어요.",
  "example_zh": "想在這家公司做到退休。"
 },
 {
  "id": "v_3288",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "연금",
  "pos": "名詞",
  "hanja": "年金",
  "meaning_zh": "年金、退休金（按月領）",
  "example_ko": "은퇴 후에 연금을 받아요.",
  "example_zh": "退休後領年金。"
 },
 {
  "id": "v_3289",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "퇴직금",
  "pos": "名詞",
  "hanja": "退職金",
  "meaning_zh": "退職金、離職金",
  "example_ko": "퇴직금으로 가게를 열었어요.",
  "example_zh": "用退職金開了店。"
 },
 {
  "id": "v_3290",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "세금",
  "pos": "名詞",
  "hanja": "稅金",
  "meaning_zh": "稅金",
  "example_ko": "월급에서 세금을 내요.",
  "example_zh": "從薪水中繳稅。"
 },
 {
  "id": "v_3291",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "공제",
  "pos": "名詞",
  "hanja": "控除",
  "meaning_zh": "扣除",
  "example_ko": "보험료가 월급에서 공제돼요.",
  "example_zh": "保險費從薪水中扣除。"
 },
 {
  "id": "v_3292",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "근무시간",
  "pos": "名詞",
  "hanja": "勤務時間",
  "meaning_zh": "工作時間",
  "example_ko": "근무시간이 너무 길어요.",
  "example_zh": "工作時間太長了。"
 },
 {
  "id": "v_3293",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "초과근무",
  "pos": "名詞",
  "hanja": "超過勤務",
  "meaning_zh": "超時工作",
  "example_ko": "이번 달 초과근무가 많았어요.",
  "example_zh": "這個月超時工作很多。"
 },
 {
  "id": "v_3294",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "노동",
  "pos": "名詞",
  "hanja": "勞動",
  "meaning_zh": "勞動",
  "example_ko": "노동 시간을 줄여야 해요.",
  "example_zh": "要減少勞動時間。"
 },
 {
  "id": "v_3295",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "근로자",
  "pos": "名詞",
  "hanja": "勤勞者",
  "meaning_zh": "勞工、受雇者",
  "example_ko": "근로자의 권리를 지켜야 해요.",
  "example_zh": "要保障勞工的權利。"
 },
 {
  "id": "v_3296",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "최저임금",
  "pos": "名詞",
  "hanja": "最低賃金",
  "meaning_zh": "最低工資",
  "example_ko": "최저임금이 올랐어요.",
  "example_zh": "最低工資調漲了。"
 },
 {
  "id": "v_3297",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "임금",
  "pos": "名詞",
  "hanja": "賃金",
  "meaning_zh": "工資、薪資",
  "example_ko": "임금을 제때 받지 못했어요.",
  "example_zh": "沒有準時領到工資。"
 },
 {
  "id": "v_3298",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "월급날",
  "pos": "名詞",
  "hanja": "月給",
  "meaning_zh": "發薪日",
  "example_ko": "월급날에 맛있는 걸 먹어요.",
  "example_zh": "發薪日吃好吃的。"
 },
 {
  "id": "v_3299",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "식대",
  "pos": "名詞",
  "hanja": "食代",
  "meaning_zh": "伙食費（補助）",
  "example_ko": "회사에서 식대가 나와요.",
  "example_zh": "公司有伙食補助。"
 },
 {
  "id": "v_3300",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "성과",
  "pos": "名詞",
  "hanja": "成果",
  "meaning_zh": "成果、績效",
  "example_ko": "성과에 따라 보너스를 줘요.",
  "example_zh": "依績效發獎金。"
 },
 {
  "id": "v_3301",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "평가",
  "pos": "名詞",
  "hanja": "評價",
  "meaning_zh": "評價、考核",
  "example_ko": "연말에 업무 평가가 있어요.",
  "example_zh": "年底有工作考核。"
 },
 {
  "id": "v_3302",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "word": "연말정산",
  "pos": "名詞",
  "hanja": "年末精算",
  "meaning_zh": "年終報稅（所得稅結算）",
  "example_ko": "연말정산으로 세금을 돌려받았어요.",
  "example_zh": "年終報稅退回了稅金。"
 },
 {
  "id": "v_3303",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "한복",
  "pos": "名詞",
  "hanja": "韓服",
  "meaning_zh": "韓服",
  "example_ko": "설날에 한복을 입었어요.",
  "example_zh": "春節穿了韓服。"
 },
 {
  "id": "v_3304",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "풍습",
  "pos": "名詞",
  "hanja": "風習",
  "meaning_zh": "風俗",
  "example_ko": "나라마다 풍습이 달라요.",
  "example_zh": "每個國家的風俗都不同。"
 },
 {
  "id": "v_3305",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "관습",
  "pos": "名詞",
  "hanja": "慣習",
  "meaning_zh": "習俗、慣例",
  "example_ko": "오래된 관습을 지켜요.",
  "example_zh": "遵守古老的習俗。"
 },
 {
  "id": "v_3306",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "문화재",
  "pos": "名詞",
  "hanja": "文化財",
  "meaning_zh": "文化資產、文物",
  "example_ko": "이 절은 중요한 문화재예요.",
  "example_zh": "這座寺廟是重要的文化資產。"
 },
 {
  "id": "v_3307",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "제사",
  "pos": "名詞",
  "hanja": "祭祀",
  "meaning_zh": "祭祀",
  "example_ko": "할아버지 제사를 지냈어요.",
  "example_zh": "祭拜了爺爺。"
 },
 {
  "id": "v_3308",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "조상",
  "pos": "名詞",
  "hanja": "祖上",
  "meaning_zh": "祖先",
  "example_ko": "조상께 감사하는 마음을 가져요.",
  "example_zh": "對祖先懷有感謝之心。"
 },
 {
  "id": "v_3309",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "효도",
  "pos": "名詞",
  "hanja": "孝道",
  "meaning_zh": "孝順、孝道",
  "example_ko": "부모님께 효도해야 해요.",
  "example_zh": "要孝順父母。"
 },
 {
  "id": "v_3310",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "경로",
  "pos": "名詞",
  "hanja": "敬老",
  "meaning_zh": "敬老",
  "example_ko": "경로 사상이 남아 있어요.",
  "example_zh": "敬老的觀念還保留著。"
 },
 {
  "id": "v_3311",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "웃어른",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "長輩、尊長",
  "example_ko": "웃어른께 존댓말을 써요.",
  "example_zh": "對長輩說敬語。"
 },
 {
  "id": "v_3312",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "큰절",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "大禮（跪拜）",
  "example_ko": "설날에 할머니께 큰절을 했어요.",
  "example_zh": "春節向奶奶行了大禮。"
 },
 {
  "id": "v_3313",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "윷놀이",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "擲柶（傳統棋盤遊戲）",
  "example_ko": "설날에 가족과 윷놀이를 해요.",
  "example_zh": "春節和家人玩擲柶。"
 },
 {
  "id": "v_3314",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "제기차기",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "踢毽子",
  "example_ko": "아이들이 제기차기를 해요.",
  "example_zh": "孩子們在踢毽子。"
 },
 {
  "id": "v_3315",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "연날리기",
  "pos": "名詞",
  "hanja": "鳶",
  "meaning_zh": "放風箏",
  "example_ko": "바람 부는 날에 연날리기를 했어요.",
  "example_zh": "颳風的日子放了風箏。"
 },
 {
  "id": "v_3316",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "널뛰기",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "跳板（傳統遊戲）",
  "example_ko": "널뛰기는 여자들의 전통 놀이예요.",
  "example_zh": "跳板是女性的傳統遊戲。"
 },
 {
  "id": "v_3317",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "씨름",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "韓式摔角",
  "example_ko": "씨름 대회를 구경했어요.",
  "example_zh": "觀看了韓式摔角比賽。"
 },
 {
  "id": "v_3318",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "탈춤",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "假面舞",
  "example_ko": "안동에서 탈춤 공연을 봤어요.",
  "example_zh": "在安東看了假面舞表演。"
 },
 {
  "id": "v_3319",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "판소리",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "盤索里（說唱藝術）",
  "example_ko": "판소리는 한 사람이 노래하는 예술이에요.",
  "example_zh": "盤索里是一人演唱的藝術。"
 },
 {
  "id": "v_3320",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "사물놀이",
  "pos": "名詞",
  "hanja": "四物",
  "meaning_zh": "四物打擊樂",
  "example_ko": "사물놀이 소리가 신나요.",
  "example_zh": "四物打擊樂的聲音很熱鬧。"
 },
 {
  "id": "v_3321",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "국악",
  "pos": "名詞",
  "hanja": "國樂",
  "meaning_zh": "韓國傳統音樂",
  "example_ko": "국악 공연을 처음 봤어요.",
  "example_zh": "第一次看韓國傳統音樂表演。"
 },
 {
  "id": "v_3322",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "장구",
  "pos": "名詞",
  "hanja": "杖鼓",
  "meaning_zh": "長鼓",
  "example_ko": "장구를 치는 법을 배웠어요.",
  "example_zh": "學了打長鼓。"
 },
 {
  "id": "v_3323",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "부채",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "扇子",
  "example_ko": "부채를 들고 춤을 춰요.",
  "example_zh": "拿著扇子跳舞。"
 },
 {
  "id": "v_3324",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "김장",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "醃過冬泡菜",
  "example_ko": "김장하는 날에 온 가족이 모여요.",
  "example_zh": "醃泡菜那天全家人都會聚在一起。"
 },
 {
  "id": "v_3325",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "장독",
  "pos": "名詞",
  "hanja": "醬",
  "meaning_zh": "醬缸",
  "example_ko": "마당에 장독이 많아요.",
  "example_zh": "院子裡有很多醬缸。"
 },
 {
  "id": "v_3326",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "한과",
  "pos": "名詞",
  "hanja": "韓菓",
  "meaning_zh": "韓菓（傳統點心）",
  "example_ko": "명절 선물로 한과를 샀어요.",
  "example_zh": "買了韓菓當節日禮物。"
 },
 {
  "id": "v_3327",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "막걸리",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "馬格利米酒",
  "example_ko": "비 오는 날에는 파전과 막걸리를 먹어요.",
  "example_zh": "下雨天吃蔥煎餅配米酒。"
 },
 {
  "id": "v_3328",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "단오",
  "pos": "名詞",
  "hanja": "端午",
  "meaning_zh": "端午節",
  "example_ko": "단오에는 그네를 타요.",
  "example_zh": "端午節會盪鞦韆。"
 },
 {
  "id": "v_3329",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "정월대보름",
  "pos": "名詞",
  "hanja": "正月大",
  "meaning_zh": "元宵節（正月十五）",
  "example_ko": "정월대보름에 땅콩을 깨 먹어요.",
  "example_zh": "元宵節會咬開花生來吃。"
 },
 {
  "id": "v_3330",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "양반",
  "pos": "名詞",
  "hanja": "兩班",
  "meaning_zh": "兩班（朝鮮貴族階級）",
  "example_ko": "양반은 조선 시대의 귀족이에요.",
  "example_zh": "兩班是朝鮮時代的貴族。"
 },
 {
  "id": "v_3331",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "조선",
  "pos": "名詞",
  "hanja": "朝鮮",
  "meaning_zh": "朝鮮（王朝）",
  "example_ko": "경복궁은 조선 시대의 궁이에요.",
  "example_zh": "景福宮是朝鮮時代的宮殿。"
 },
 {
  "id": "v_3332",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "왕",
  "pos": "名詞",
  "hanja": "王",
  "meaning_zh": "國王、王",
  "example_ko": "세종대왕은 한글을 만든 왕이에요.",
  "example_zh": "世宗大王是創造韓文的國王。"
 },
 {
  "id": "v_3333",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "예절",
  "pos": "名詞",
  "hanja": "禮節",
  "meaning_zh": "禮節",
  "example_ko": "식사 예절을 배웠어요.",
  "example_zh": "學了用餐禮節。"
 },
 {
  "id": "v_3334",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "존경하다",
  "pos": "動詞",
  "hanja": "尊敬",
  "meaning_zh": "尊敬",
  "example_ko": "저는 부모님을 존경해요.",
  "example_zh": "我尊敬我的父母。"
 },
 {
  "id": "v_3335",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "전래동화",
  "pos": "名詞",
  "hanja": "傳來童話",
  "meaning_zh": "傳統童話、民間故事",
  "example_ko": "할머니가 전래동화를 읽어 주셨어요.",
  "example_zh": "奶奶唸了傳統童話給我聽。"
 },
 {
  "id": "v_3336",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "word": "계승하다",
  "pos": "動詞",
  "hanja": "繼承",
  "meaning_zh": "傳承、繼承",
  "example_ko": "전통문화를 계승해야 해요.",
  "example_zh": "要傳承傳統文化。"
 },
 {
  "id": "v_3337",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "발효",
  "pos": "名詞",
  "hanja": "醱酵",
  "meaning_zh": "發酵",
  "example_ko": "김치는 발효 음식이에요.",
  "example_zh": "泡菜是發酵食物。"
 },
 {
  "id": "v_3338",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "발효식품",
  "pos": "名詞",
  "hanja": "醱酵食品",
  "meaning_zh": "發酵食品",
  "example_ko": "된장은 대표적인 발효식품이에요.",
  "example_zh": "大醬是代表性的發酵食品。"
 },
 {
  "id": "v_3339",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "보양식",
  "pos": "名詞",
  "hanja": "補養食",
  "meaning_zh": "補身食物",
  "example_ko": "여름에 보양식을 먹어요.",
  "example_zh": "夏天吃補身的食物。"
 },
 {
  "id": "v_3340",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "영양소",
  "pos": "名詞",
  "hanja": "營養素",
  "meaning_zh": "營養素",
  "example_ko": "다양한 영양소가 필요해요.",
  "example_zh": "需要各種營養素。"
 },
 {
  "id": "v_3341",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "단백질",
  "pos": "名詞",
  "hanja": "蛋白質",
  "meaning_zh": "蛋白質",
  "example_ko": "계란에는 단백질이 많아요.",
  "example_zh": "雞蛋含有很多蛋白質。"
 },
 {
  "id": "v_3342",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "탄수화물",
  "pos": "名詞",
  "hanja": "炭水化物",
  "meaning_zh": "碳水化合物",
  "example_ko": "밥과 빵은 탄수화물이에요.",
  "example_zh": "飯和麵包是碳水化合物。"
 },
 {
  "id": "v_3343",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "지방",
  "pos": "名詞",
  "hanja": "脂肪",
  "meaning_zh": "脂肪",
  "example_ko": "지방이 많은 음식은 줄이세요.",
  "example_zh": "請少吃高脂肪的食物。"
 },
 {
  "id": "v_3344",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "칼로리",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "卡路里、熱量",
  "example_ko": "이 케이크는 칼로리가 높아요.",
  "example_zh": "這個蛋糕熱量很高。"
 },
 {
  "id": "v_3345",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "채식",
  "pos": "名詞",
  "hanja": "菜食",
  "meaning_zh": "素食、吃素",
  "example_ko": "요즘 채식을 하고 있어요.",
  "example_zh": "最近在吃素。"
 },
 {
  "id": "v_3346",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "채식주의자",
  "pos": "名詞",
  "hanja": "菜食主義者",
  "meaning_zh": "素食者",
  "example_ko": "제 친구는 채식주의자예요.",
  "example_zh": "我朋友是素食者。"
 },
 {
  "id": "v_3347",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "균형",
  "pos": "名詞",
  "hanja": "均衡",
  "meaning_zh": "均衡、平衡",
  "example_ko": "영양의 균형이 중요해요.",
  "example_zh": "營養均衡很重要。"
 },
 {
  "id": "v_3348",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "소화",
  "pos": "名詞",
  "hanja": "消化",
  "meaning_zh": "消化",
  "example_ko": "소화가 잘 안 돼요.",
  "example_zh": "消化不太好。"
 },
 {
  "id": "v_3349",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "면역력",
  "pos": "名詞",
  "hanja": "免疫力",
  "meaning_zh": "免疫力",
  "example_ko": "면역력을 높이려면 잘 자야 해요.",
  "example_zh": "想提高免疫力就要睡好。"
 },
 {
  "id": "v_3350",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "유산균",
  "pos": "名詞",
  "hanja": "乳酸菌",
  "meaning_zh": "乳酸菌",
  "example_ko": "요구르트에 유산균이 많아요.",
  "example_zh": "優格裡有很多乳酸菌。"
 },
 {
  "id": "v_3351",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "식이섬유",
  "pos": "名詞",
  "hanja": "食餌纖維",
  "meaning_zh": "膳食纖維",
  "example_ko": "채소에는 식이섬유가 풍부해요.",
  "example_zh": "蔬菜含有豐富的膳食纖維。"
 },
 {
  "id": "v_3352",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "가공식품",
  "pos": "名詞",
  "hanja": "加工食品",
  "meaning_zh": "加工食品",
  "example_ko": "가공식품을 너무 많이 먹지 마세요.",
  "example_zh": "不要吃太多加工食品。"
 },
 {
  "id": "v_3353",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "인스턴트",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "即食（食品）",
  "example_ko": "인스턴트 음식은 간편해요.",
  "example_zh": "即食食品很方便。"
 },
 {
  "id": "v_3354",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "패스트푸드",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "速食",
  "example_ko": "패스트푸드는 몸에 안 좋아요.",
  "example_zh": "速食對身體不好。"
 },
 {
  "id": "v_3355",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "유기농",
  "pos": "名詞",
  "hanja": "有機農",
  "meaning_zh": "有機",
  "example_ko": "유기농 채소를 샀어요.",
  "example_zh": "買了有機蔬菜。"
 },
 {
  "id": "v_3356",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "제철",
  "pos": "名詞",
  "hanja": "節",
  "meaning_zh": "當季",
  "example_ko": "제철 과일이 제일 맛있어요.",
  "example_zh": "當季水果最好吃。"
 },
 {
  "id": "v_3357",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "신선하다",
  "pos": "形容詞",
  "hanja": "新鮮",
  "meaning_zh": "新鮮",
  "example_ko": "이 생선은 아주 신선해요.",
  "example_zh": "這條魚很新鮮。"
 },
 {
  "id": "v_3358",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "자극적",
  "pos": "名詞",
  "hanja": "刺戟的",
  "meaning_zh": "刺激的（重口味）",
  "example_ko": "자극적인 음식은 위에 안 좋아요.",
  "example_zh": "重口味的食物對胃不好。"
 },
 {
  "id": "v_3359",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "담백하다",
  "pos": "形容詞",
  "hanja": "淡白",
  "meaning_zh": "清淡（不油膩）",
  "example_ko": "이 국은 맛이 담백해요.",
  "example_zh": "這碗湯味道很清淡。"
 },
 {
  "id": "v_3360",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "섭취하다",
  "pos": "動詞",
  "hanja": "攝取",
  "meaning_zh": "攝取",
  "example_ko": "물을 충분히 섭취하세요.",
  "example_zh": "請攝取足夠的水分。"
 },
 {
  "id": "v_3361",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "골고루",
  "pos": "副詞",
  "hanja": null,
  "meaning_zh": "均衡地、各樣都",
  "example_ko": "음식을 골고루 먹어야 해요.",
  "example_zh": "食物要各樣都吃。"
 },
 {
  "id": "v_3362",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "식단",
  "pos": "名詞",
  "hanja": "食單",
  "meaning_zh": "（飲食）菜單、餐單",
  "example_ko": "다이어트 식단을 짰어요.",
  "example_zh": "排了減肥餐單。"
 },
 {
  "id": "v_3363",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "끼니",
  "pos": "名詞",
  "hanja": null,
  "meaning_zh": "一餐、頓",
  "example_ko": "바빠서 끼니를 거를 때가 많아요.",
  "example_zh": "因為很忙，常常沒吃飯。"
 },
 {
  "id": "v_3364",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "거르다",
  "pos": "動詞",
  "hanja": null,
  "meaning_zh": "（餐）不吃、略過；過濾",
  "example_ko": "아침을 거르지 마세요.",
  "example_zh": "不要不吃早餐。"
 },
 {
  "id": "v_3365",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "한약",
  "pos": "名詞",
  "hanja": "韓藥",
  "meaning_zh": "中藥（韓藥）",
  "example_ko": "몸이 약해서 한약을 먹어요.",
  "example_zh": "身體虛弱，所以吃中藥。"
 },
 {
  "id": "v_3366",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "한의원",
  "pos": "名詞",
  "hanja": "韓醫院",
  "meaning_zh": "韓醫診所（中醫診所）",
  "example_ko": "허리가 아파서 한의원에 갔어요.",
  "example_zh": "腰痛去了韓醫診所。"
 },
 {
  "id": "v_3367",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "체질",
  "pos": "名詞",
  "hanja": "體質",
  "meaning_zh": "體質",
  "example_ko": "사람마다 체질이 달라요.",
  "example_zh": "每個人體質都不同。"
 },
 {
  "id": "v_3368",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "보약",
  "pos": "名詞",
  "hanja": "補藥",
  "meaning_zh": "補藥",
  "example_ko": "겨울에 보약을 지어 먹었어요.",
  "example_zh": "冬天抓了補藥來吃。"
 },
 {
  "id": "v_3369",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "식욕",
  "pos": "名詞",
  "hanja": "食慾",
  "meaning_zh": "食慾",
  "example_ko": "요즘 식욕이 없어요.",
  "example_zh": "最近沒有食慾。"
 },
 {
  "id": "v_3370",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "word": "약재",
  "pos": "名詞",
  "hanja": "藥材",
  "meaning_zh": "藥材",
  "example_ko": "삼계탕에 여러 약재를 넣어요.",
  "example_zh": "人蔘雞湯裡會放各種藥材。"
 }
];

const READ_ARTICLES = [
 {
  "article_id": "art_101",
  "level": 1,
  "topic": "自我介紹與國籍職業",
  "title_ko": "저를 소개합니다",
  "title_zh": "我的自我介紹",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": null,
    "ko": "안녕하세요? 제 이름은 왕지민이에요.",
    "zh": "大家好！我的名字是王智敏。",
    "target_words": [
     {
      "surface": "안녕하세요",
      "lemma": "안녕하세요",
      "vocab_id": "v_1001"
     },
     {
      "surface": "제",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "이름은",
      "lemma": "이름",
      "vocab_id": "v_1009"
     }
    ],
    "grammar_ids": [
     "g_101",
     "g_102"
    ]
   },
   {
    "sentence_index": 2,
    "speaker": null,
    "ko": "저는 대만 사람이에요.",
    "zh": "我是台灣人。",
    "target_words": [
     {
      "surface": "저는",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "대만",
      "lemma": "대만",
      "vocab_id": "v_1019"
     },
     {
      "surface": "사람이에요",
      "lemma": "사람",
      "vocab_id": "v_1015"
     }
    ],
    "grammar_ids": [
     "g_101",
     "g_102"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": null,
    "ko": "직업은 회사원이에요.",
    "zh": "我的職業是上班族。",
    "target_words": [
     {
      "surface": "직업은",
      "lemma": "직업",
      "vocab_id": "v_1032"
     },
     {
      "surface": "회사원이에요",
      "lemma": "회사원",
      "vocab_id": "v_1025"
     }
    ],
    "grammar_ids": [
     "g_101",
     "g_102"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": null,
    "ko": "그래서 한국어를 배워요.",
    "zh": "所以我在學韓文。",
    "target_words": [
     {
      "surface": "그래서",
      "lemma": "그래서",
      "vocab_id": "v_1840"
     },
     {
      "surface": "한국어를",
      "lemma": "한국어",
      "vocab_id": "v_1165"
     },
     {
      "surface": "배워요",
      "lemma": "배우다",
      "vocab_id": "v_1157"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": null,
    "ko": "제 한국어 선생님은 친절한 한국 사람이에요.",
    "zh": "我的韓文老師是一位親切的韓國人。",
    "target_words": [
     {
      "surface": "제",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "한국어",
      "lemma": "한국어",
      "vocab_id": "v_1165"
     },
     {
      "surface": "선생님은",
      "lemma": "선생님",
      "vocab_id": "v_1026"
     },
     {
      "surface": "친절한",
      "lemma": "친절하다",
      "vocab_id": "new_01"
     },
     {
      "surface": "한국",
      "lemma": "한국",
      "vocab_id": "v_1018"
     },
     {
      "surface": "사람이에요",
      "lemma": "사람",
      "vocab_id": "v_1015"
     }
    ],
    "grammar_ids": [
     "g_101",
     "g_102"
    ]
   },
   {
    "sentence_index": 6,
    "speaker": null,
    "ko": "반가워요. 잘 부탁드려요.",
    "zh": "很高興認識大家，請多多指教。",
    "target_words": [
     {
      "surface": "반가워요",
      "lemma": "반갑다",
      "vocab_id": "v_1002"
     },
     {
      "surface": "부탁드려요",
      "lemma": "부탁드리다",
      "vocab_id": "new_02"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 2,
    "word": "친절하다",
    "pos": "形容詞",
    "hanja": "親切",
    "meaning_zh": "親切、友善"
   },
   {
    "id": "new_02",
    "level": 2,
    "word": "부탁드리다",
    "pos": "動詞",
    "hanja": "付託",
    "meaning_zh": "拜託、麻煩（부탁하다 的謙讓說法）"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_101",
    "pattern": "名詞 + 이에요/예요",
    "meaning": "是…（禮貌的口語）",
    "explanation": "用來說「我是…」「這是…」。名詞最後一個字有收音（받침）接 -이에요（사람 → 사람이에요），沒有收音接 -예요（저 → 저예요、의사 → 의사예요）。問句只要語尾上揚就好：학생이에요?↗",
    "extra_example_ko": "제 친구는 의사예요.",
    "extra_example_zh": "我的朋友是醫生。"
   },
   {
    "grammar_id": "g_102",
    "pattern": "名詞 + 은/는",
    "meaning": "主題助詞（說到…的話）",
    "explanation": "標示這句話在講「誰」或「什麼」。有收音接 -은（이름 → 이름은），沒有收音接 -는（저 → 저는）。自我介紹時常說「저는…」，也有「至於…呢」對比的感覺，例如「직업은 회사원이에요」（職業的話，是上班族）。",
    "extra_example_ko": "저는 학생이에요. 동생은 회사원이에요.",
    "extra_example_zh": "我是學生。弟弟（妹妹）是上班族。"
   }
  ]
 },
 {
  "article_id": "art_102",
  "level": 1,
  "topic": "家庭成員與稱謂",
  "title_ko": "우리 가족",
  "title_zh": "我們家",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "A",
    "ko": "가족이 몇 명이에요?",
    "zh": "你家有幾個人？",
    "target_words": [
     {
      "surface": "가족이",
      "lemma": "가족",
      "vocab_id": "v_1035"
     },
     {
      "surface": "몇",
      "lemma": "몇",
      "vocab_id": "v_1101"
     },
     {
      "surface": "명이에요",
      "lemma": "명",
      "vocab_id": "v_1060"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": "B",
    "ko": "다섯 명이에요. 부모님하고 언니, 남동생이 있어요.",
    "zh": "五個人。有爸媽、姊姊和弟弟。",
    "target_words": [
     {
      "surface": "다섯",
      "lemma": "다섯",
      "vocab_id": "v_1107"
     },
     {
      "surface": "명이에요",
      "lemma": "명",
      "vocab_id": "v_1060"
     },
     {
      "surface": "부모님하고",
      "lemma": "부모님",
      "vocab_id": "v_1040"
     },
     {
      "surface": "언니",
      "lemma": "언니",
      "vocab_id": "v_1046"
     },
     {
      "surface": "남동생이",
      "lemma": "남동생",
      "vocab_id": "v_1048"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": [
     "g_103",
     "g_104"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": "A",
    "ko": "언니는 직업이 뭐예요?",
    "zh": "你姊姊做什麼工作？",
    "target_words": [
     {
      "surface": "언니는",
      "lemma": "언니",
      "vocab_id": "v_1046"
     },
     {
      "surface": "직업이",
      "lemma": "직업",
      "vocab_id": "v_1032"
     },
     {
      "surface": "뭐예요",
      "lemma": "무엇",
      "vocab_id": "v_1013"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": "B",
    "ko": "언니는 간호사예요. 남동생은 대학생이에요.",
    "zh": "姊姊是護理師。弟弟是大學生。",
    "target_words": [
     {
      "surface": "언니는",
      "lemma": "언니",
      "vocab_id": "v_1046"
     },
     {
      "surface": "간호사예요",
      "lemma": "간호사",
      "vocab_id": "v_1028"
     },
     {
      "surface": "남동생은",
      "lemma": "남동생",
      "vocab_id": "v_1048"
     },
     {
      "surface": "대학생이에요",
      "lemma": "대학생",
      "vocab_id": "v_1024"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": "A",
    "ko": "저는 형제가 없어서 조금 외로워요. 하지만 할머니하고 같이 살아요.",
    "zh": "我沒有兄弟姊妹，所以有點寂寞。不過我和奶奶一起住。",
    "target_words": [
     {
      "surface": "저는",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "형제가",
      "lemma": "형제",
      "vocab_id": "v_1050"
     },
     {
      "surface": "없어서",
      "lemma": "없다",
      "vocab_id": "v_1063"
     },
     {
      "surface": "조금",
      "lemma": "조금",
      "vocab_id": "v_1404"
     },
     {
      "surface": "외로워요",
      "lemma": "외롭다",
      "vocab_id": "new_03"
     },
     {
      "surface": "하지만",
      "lemma": "하지만",
      "vocab_id": "v_1842"
     },
     {
      "surface": "할머니하고",
      "lemma": "할머니",
      "vocab_id": "v_1042"
     },
     {
      "surface": "같이",
      "lemma": "같이",
      "vocab_id": "v_1064"
     },
     {
      "surface": "살아요",
      "lemma": "살다",
      "vocab_id": "v_1065"
     }
    ],
    "grammar_ids": [
     "g_103",
     "g_104"
    ]
   },
   {
    "sentence_index": 6,
    "speaker": "B",
    "ko": "할머니가 건강하세요? 가족 사진이 궁금해요!",
    "zh": "奶奶身體好嗎？好想看你們的全家福！",
    "target_words": [
     {
      "surface": "할머니가",
      "lemma": "할머니",
      "vocab_id": "v_1042"
     },
     {
      "surface": "건강하세요",
      "lemma": "건강하다",
      "vocab_id": "new_01"
     },
     {
      "surface": "가족",
      "lemma": "가족",
      "vocab_id": "v_1035"
     },
     {
      "surface": "사진이",
      "lemma": "사진",
      "vocab_id": "v_1068"
     },
     {
      "surface": "궁금해요",
      "lemma": "궁금하다",
      "vocab_id": "new_02"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 2,
    "word": "건강하다",
    "pos": "形容詞",
    "hanja": "健康",
    "meaning_zh": "健康"
   },
   {
    "id": "new_02",
    "level": 2,
    "word": "궁금하다",
    "pos": "形容詞",
    "hanja": null,
    "meaning_zh": "好奇、想知道"
   },
   {
    "id": "new_03",
    "level": 2,
    "word": "외롭다",
    "pos": "形容詞",
    "hanja": null,
    "meaning_zh": "寂寞、孤單"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_103",
    "pattern": "名詞 + 이/가 있다／없다",
    "meaning": "有…／沒有…",
    "explanation": "說自己「有」或「沒有」某人某物。名詞有收音接 -이（남동생 → 남동생이），沒有收音接 -가（형제 → 형제가）。現在式說「있어요／없어요」，要說原因時可以變成「없어서」（因為沒有…所以）。",
    "extra_example_ko": "저는 오빠가 있어요. 하지만 언니는 없어요.",
    "extra_example_zh": "我有哥哥，但是沒有姊姊。"
   },
   {
    "grammar_id": "g_104",
    "pattern": "名詞 + 하고",
    "meaning": "和…、跟…",
    "explanation": "把兩個名詞連在一起（A 하고 B＝A 和 B），也可以表示「跟誰一起」（할머니하고 같이 살아요＝跟奶奶一起住）。不管有沒有收音都直接接 -하고，口語最常用。",
    "extra_example_ko": "아빠하고 엄마는 회사원이에요.",
    "extra_example_zh": "爸爸和媽媽都是上班族。"
   }
  ]
 },
 {
  "article_id": "art_103",
  "level": 1,
  "topic": "數字與日期（漢字詞數字）",
  "title_ko": "생일이 언제예요?",
  "title_zh": "你的生日是哪天？",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "A",
    "ko": "생일이 몇 월 며칠이에요?",
    "zh": "你的生日是幾月幾號？",
    "target_words": [
     {
      "surface": "생일이",
      "lemma": "생일",
      "vocab_id": "v_1097"
     },
     {
      "surface": "몇",
      "lemma": "몇",
      "vocab_id": "v_1101"
     },
     {
      "surface": "월",
      "lemma": "월",
      "vocab_id": "v_1084"
     },
     {
      "surface": "며칠이에요",
      "lemma": "며칠",
      "vocab_id": "v_1102"
     }
    ],
    "grammar_ids": [
     "g_105"
    ]
   },
   {
    "sentence_index": 2,
    "speaker": "B",
    "ko": "삼월 구일이에요. 이번 주 토요일이에요.",
    "zh": "三月九號，就是這個星期六。",
    "target_words": [
     {
      "surface": "삼",
      "lemma": "삼",
      "vocab_id": "v_1072"
     },
     {
      "surface": "월",
      "lemma": "월",
      "vocab_id": "v_1084"
     },
     {
      "surface": "구",
      "lemma": "구",
      "vocab_id": "v_1078"
     },
     {
      "surface": "일이에요",
      "lemma": "일",
      "vocab_id": "v_1085"
     },
     {
      "surface": "주",
      "lemma": "주",
      "vocab_id": "v_1096"
     },
     {
      "surface": "토요일이에요",
      "lemma": "토요일",
      "vocab_id": "v_1093"
     }
    ],
    "grammar_ids": [
     "g_105"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": "A",
    "ko": "와, 축하해요! 생일 파티를 해요?",
    "zh": "哇，生日快樂！要辦生日派對嗎？",
    "target_words": [
     {
      "surface": "축하해요",
      "lemma": "축하하다",
      "vocab_id": "new_01"
     },
     {
      "surface": "생일",
      "lemma": "생일",
      "vocab_id": "v_1097"
     },
     {
      "surface": "파티를",
      "lemma": "파티",
      "vocab_id": "new_02"
     },
     {
      "surface": "해요",
      "lemma": "하다",
      "vocab_id": "v_1755"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": "B",
    "ko": "네, 토요일 저녁에 식당에 친구들을 초대해요. 식당은 삼 층에 있어요.",
    "zh": "對，星期六晚上我請朋友們來餐廳。餐廳在三樓。",
    "target_words": [
     {
      "surface": "네",
      "lemma": "네",
      "vocab_id": "v_1007"
     },
     {
      "surface": "토요일",
      "lemma": "토요일",
      "vocab_id": "v_1093"
     },
     {
      "surface": "저녁에",
      "lemma": "저녁",
      "vocab_id": "v_1120"
     },
     {
      "surface": "식당에",
      "lemma": "식당",
      "vocab_id": "v_1375"
     },
     {
      "surface": "친구들을",
      "lemma": "친구",
      "vocab_id": "v_1056"
     },
     {
      "surface": "초대해요",
      "lemma": "초대하다",
      "vocab_id": "new_03"
     },
     {
      "surface": "식당은",
      "lemma": "식당",
      "vocab_id": "v_1375"
     },
     {
      "surface": "삼",
      "lemma": "삼",
      "vocab_id": "v_1072"
     },
     {
      "surface": "층에",
      "lemma": "층",
      "vocab_id": "v_1100"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": [
     "g_106",
     "g_105"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": "A",
    "ko": "알겠어요. 전화번호가 몇 번이에요?",
    "zh": "我知道了。你的電話號碼是幾號？",
    "target_words": [
     {
      "surface": "알겠어요",
      "lemma": "알다",
      "vocab_id": "v_1161"
     },
     {
      "surface": "전화번호가",
      "lemma": "전화번호",
      "vocab_id": "v_1098"
     },
     {
      "surface": "몇",
      "lemma": "몇",
      "vocab_id": "v_1101"
     },
     {
      "surface": "번이에요",
      "lemma": "번",
      "vocab_id": "v_1099"
     }
    ],
    "grammar_ids": [
     "g_105"
    ]
   },
   {
    "sentence_index": 6,
    "speaker": "B",
    "ko": "공일공 일이삼사에 오육칠팔이에요.",
    "zh": "010-1234-5678。",
    "target_words": [
     {
      "surface": "공",
      "lemma": "공",
      "vocab_id": "v_1069"
     },
     {
      "surface": "일",
      "lemma": "일",
      "vocab_id": "v_1070"
     },
     {
      "surface": "이",
      "lemma": "이",
      "vocab_id": "v_1071"
     },
     {
      "surface": "삼",
      "lemma": "삼",
      "vocab_id": "v_1072"
     },
     {
      "surface": "사",
      "lemma": "사",
      "vocab_id": "v_1073"
     },
     {
      "surface": "오",
      "lemma": "오",
      "vocab_id": "v_1074"
     },
     {
      "surface": "육",
      "lemma": "육",
      "vocab_id": "v_1075"
     },
     {
      "surface": "칠",
      "lemma": "칠",
      "vocab_id": "v_1076"
     },
     {
      "surface": "팔",
      "lemma": "팔",
      "vocab_id": "v_1077"
     }
    ],
    "grammar_ids": [
     "g_105"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 2,
    "word": "축하하다",
    "pos": "動詞",
    "hanja": "祝賀",
    "meaning_zh": "祝賀、恭喜"
   },
   {
    "id": "new_02",
    "level": 2,
    "word": "파티",
    "pos": "名詞",
    "hanja": null,
    "meaning_zh": "派對"
   },
   {
    "id": "new_03",
    "level": 2,
    "word": "초대하다",
    "pos": "動詞",
    "hanja": "招待",
    "meaning_zh": "邀請"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_105",
    "pattern": "漢字詞數字 + 월／일／번／층",
    "meaning": "月份、日期、號碼、樓層都用漢字詞數字（일、이、삼…）",
    "explanation": "韓文有兩套數字。日期、電話、樓層、公車號碼、價錢都用漢字詞數字：삼월 구일（3 月 9 日）、삼 층（3 樓）、오 번（5 號）。電話號碼一個字一個字念，0 念「공」，中間的「-」念成「에」。注意 6 月念「유월」、10 月念「시월」。",
    "extra_example_ko": "제 생일은 유월 이십오일이에요.",
    "extra_example_zh": "我的生日是六月二十五號。"
   },
   {
    "grammar_id": "g_106",
    "pattern": "名詞 + 에",
    "meaning": "在（時間）、在／到（地點）",
    "explanation": "放在時間後面表示「在那個時間」（저녁에＝在晚上、토요일에＝在星期六），放在地點後面表示「在哪裡」或「去哪裡」（삼 층에 있어요＝在三樓、식당에 가요＝去餐廳）。不管有沒有收音都接 -에。",
    "extra_example_ko": "금요일에 친구 집에 가요.",
    "extra_example_zh": "星期五我要去朋友家。"
   }
  ]
 },
 {
  "article_id": "art_104",
  "level": 1,
  "topic": "時間與作息（固有詞數字）",
  "title_ko": "나의 하루",
  "title_zh": "我的一天",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": null,
    "ko": "저는 매일 아침 여섯 시 반에 일어나요.",
    "zh": "我每天早上六點半起床。",
    "target_words": [
     {
      "surface": "저는",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "매일",
      "lemma": "매일",
      "vocab_id": "v_1131"
     },
     {
      "surface": "아침",
      "lemma": "아침",
      "vocab_id": "v_1118"
     },
     {
      "surface": "여섯",
      "lemma": "여섯",
      "vocab_id": "v_1108"
     },
     {
      "surface": "시",
      "lemma": "시",
      "vocab_id": "v_1114"
     },
     {
      "surface": "반에",
      "lemma": "반",
      "vocab_id": "v_1117"
     },
     {
      "surface": "일어나요",
      "lemma": "일어나다",
      "vocab_id": "v_1125"
     }
    ],
    "grammar_ids": [
     "g_107"
    ]
   },
   {
    "sentence_index": 2,
    "speaker": null,
    "ko": "일어나서 세수하고 아침을 먹어요.",
    "zh": "起床後洗臉，然後吃早餐。",
    "target_words": [
     {
      "surface": "일어나서",
      "lemma": "일어나다",
      "vocab_id": "v_1125"
     },
     {
      "surface": "세수하고",
      "lemma": "세수하다",
      "vocab_id": "v_1127"
     },
     {
      "surface": "아침을",
      "lemma": "아침",
      "vocab_id": "v_1118"
     },
     {
      "surface": "먹어요",
      "lemma": "먹다",
      "vocab_id": "v_1749"
     }
    ],
    "grammar_ids": [
     "g_108"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": null,
    "ko": "여덟 시쯤 회사에 출근해요.",
    "zh": "八點左右去公司上班。",
    "target_words": [
     {
      "surface": "여덟",
      "lemma": "여덟",
      "vocab_id": "v_1110"
     },
     {
      "surface": "시",
      "lemma": "시",
      "vocab_id": "v_1114"
     },
     {
      "surface": "쯤",
      "lemma": "쯤",
      "vocab_id": "v_1135"
     },
     {
      "surface": "회사에",
      "lemma": "회사",
      "vocab_id": "v_1033"
     },
     {
      "surface": "출근해요",
      "lemma": "출근하다",
      "vocab_id": "v_1129"
     }
    ],
    "grammar_ids": [
     "g_107"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": null,
    "ko": "점심은 열두 시에 회사 식당에서 먹어요.",
    "zh": "午餐在十二點，在公司餐廳吃。",
    "target_words": [
     {
      "surface": "점심은",
      "lemma": "점심",
      "vocab_id": "v_1119"
     },
     {
      "surface": "열",
      "lemma": "열",
      "vocab_id": "v_1112"
     },
     {
      "surface": "두",
      "lemma": "둘",
      "vocab_id": "v_1104"
     },
     {
      "surface": "시에",
      "lemma": "시",
      "vocab_id": "v_1114"
     },
     {
      "surface": "회사",
      "lemma": "회사",
      "vocab_id": "v_1033"
     },
     {
      "surface": "식당에서",
      "lemma": "식당",
      "vocab_id": "v_1375"
     },
     {
      "surface": "먹어요",
      "lemma": "먹다",
      "vocab_id": "v_1749"
     }
    ],
    "grammar_ids": [
     "g_107"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": null,
    "ko": "저녁 여섯 시에 퇴근해요. 그런데 금요일에는 야근해요.",
    "zh": "晚上六點下班。不過星期五要加班。",
    "target_words": [
     {
      "surface": "저녁",
      "lemma": "저녁",
      "vocab_id": "v_1120"
     },
     {
      "surface": "여섯",
      "lemma": "여섯",
      "vocab_id": "v_1108"
     },
     {
      "surface": "시에",
      "lemma": "시",
      "vocab_id": "v_1114"
     },
     {
      "surface": "퇴근해요",
      "lemma": "퇴근하다",
      "vocab_id": "v_1130"
     },
     {
      "surface": "그런데",
      "lemma": "그런데",
      "vocab_id": "v_1841"
     },
     {
      "surface": "금요일에는",
      "lemma": "금요일",
      "vocab_id": "v_1092"
     },
     {
      "surface": "야근해요",
      "lemma": "야근하다",
      "vocab_id": "new_01"
     }
    ],
    "grammar_ids": [
     "g_107"
    ]
   },
   {
    "sentence_index": 6,
    "speaker": null,
    "ko": "밤에 샤워하고 보통 열한 시에 자요. 주말에는 푹 쉬어요.",
    "zh": "晚上洗完澡，通常十一點睡覺。週末就好好休息。",
    "target_words": [
     {
      "surface": "밤에",
      "lemma": "밤",
      "vocab_id": "v_1121"
     },
     {
      "surface": "샤워하고",
      "lemma": "샤워하다",
      "vocab_id": "v_1128"
     },
     {
      "surface": "보통",
      "lemma": "보통",
      "vocab_id": "v_1132"
     },
     {
      "surface": "열",
      "lemma": "열",
      "vocab_id": "v_1112"
     },
     {
      "surface": "한",
      "lemma": "하나",
      "vocab_id": "v_1103"
     },
     {
      "surface": "시에",
      "lemma": "시",
      "vocab_id": "v_1114"
     },
     {
      "surface": "자요",
      "lemma": "자다",
      "vocab_id": "v_1126"
     },
     {
      "surface": "주말에는",
      "lemma": "주말",
      "vocab_id": "v_1095"
     },
     {
      "surface": "푹",
      "lemma": "푹",
      "vocab_id": "new_02"
     },
     {
      "surface": "쉬어요",
      "lemma": "쉬다",
      "vocab_id": "new_03"
     }
    ],
    "grammar_ids": [
     "g_108",
     "g_107"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 2,
    "word": "야근하다",
    "pos": "動詞",
    "hanja": "夜勤",
    "meaning_zh": "加班（到晚上）"
   },
   {
    "id": "new_02",
    "level": 2,
    "word": "푹",
    "pos": "副詞",
    "hanja": null,
    "meaning_zh": "（睡、休息）得很好、充分地"
   },
   {
    "id": "new_03",
    "level": 2,
    "word": "쉬다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "休息"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_107",
    "pattern": "固有詞數字 + 시 ／ 漢字詞數字 + 분",
    "meaning": "說時間：「幾點」用固有詞數字，「幾分」用漢字詞數字",
    "explanation": "「點」用 하나、둘、셋…（放在 시 前面會變短：한 시、두 시、세 시、네 시、열두 시），「分」用 일、이、삼…（십 분、삼십 분）。「半」說 반：여섯 시 반（六點半）。大約幾點加 -쯤：여덟 시쯤（八點左右）。",
    "extra_example_ko": "지금 세 시 이십 분이에요.",
    "extra_example_zh": "現在是三點二十分。"
   },
   {
    "grammar_id": "g_108",
    "pattern": "動詞語幹 + -고",
    "meaning": "…然後…（依序做兩件事）",
    "explanation": "把兩個動作照順序連起來：세수하고 아침을 먹어요（洗臉，然後吃早餐）。不管有沒有收音都直接接 -고，時態只要放在最後一個動詞。",
    "extra_example_ko": "숙제하고 텔레비전을 봐요.",
    "extra_example_zh": "寫完作業然後看電視。"
   }
  ]
 },
 {
  "article_id": "art_105",
  "level": 1,
  "topic": "教室與文具用品",
  "title_ko": "교실에서",
  "title_zh": "在教室",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "A",
    "ko": "선생님, 질문이 있어요.",
    "zh": "老師，我有問題。",
    "target_words": [
     {
      "surface": "선생님",
      "lemma": "선생님",
      "vocab_id": "v_1026"
     },
     {
      "surface": "질문이",
      "lemma": "질문",
      "vocab_id": "v_1159"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": "B",
    "ko": "네, 뭐예요?",
    "zh": "好，什麼問題？",
    "target_words": [
     {
      "surface": "네",
      "lemma": "네",
      "vocab_id": "v_1007"
     },
     {
      "surface": "뭐예요",
      "lemma": "무엇",
      "vocab_id": "v_1013"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 3,
    "speaker": "A",
    "ko": "'숙제'가 무슨 뜻이에요?",
    "zh": "「숙제」是什麼意思？",
    "target_words": [
     {
      "surface": "숙제",
      "lemma": "숙제",
      "vocab_id": "v_1154"
     },
     {
      "surface": "무슨",
      "lemma": "무슨",
      "vocab_id": "v_1747"
     },
     {
      "surface": "뜻이에요",
      "lemma": "뜻",
      "vocab_id": "new_01"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": "B",
    "ko": "수업이 끝나고 공부하는 문제예요.",
    "zh": "就是下課以後要做的題目。",
    "target_words": [
     {
      "surface": "수업이",
      "lemma": "수업",
      "vocab_id": "v_1153"
     },
     {
      "surface": "끝나고",
      "lemma": "끝나다",
      "vocab_id": "v_1170"
     },
     {
      "surface": "공부하는",
      "lemma": "공부하다",
      "vocab_id": "v_1156"
     },
     {
      "surface": "문제예요",
      "lemma": "문제",
      "vocab_id": "v_1168"
     }
    ],
    "grammar_ids": [
     "g_110"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": "A",
    "ko": "아, 알겠어요. 숙제는 교과서 오십 쪽이에요?",
    "zh": "啊，我懂了。作業是課本第五十頁嗎？",
    "target_words": [
     {
      "surface": "알겠어요",
      "lemma": "알다",
      "vocab_id": "v_1161"
     },
     {
      "surface": "숙제는",
      "lemma": "숙제",
      "vocab_id": "v_1154"
     },
     {
      "surface": "교과서",
      "lemma": "교과서",
      "vocab_id": "v_1141"
     },
     {
      "surface": "오",
      "lemma": "오",
      "vocab_id": "v_1074"
     },
     {
      "surface": "십",
      "lemma": "십",
      "vocab_id": "v_1079"
     },
     {
      "surface": "쪽이에요",
      "lemma": "쪽",
      "vocab_id": "new_02"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": "B",
    "ko": "네. 다음 수업 시간에 시험이 있어요. 열심히 공부하세요.",
    "zh": "對。下堂課有考試，要認真讀書喔。",
    "target_words": [
     {
      "surface": "네",
      "lemma": "네",
      "vocab_id": "v_1007"
     },
     {
      "surface": "다음",
      "lemma": "다음",
      "vocab_id": "v_1827"
     },
     {
      "surface": "수업",
      "lemma": "수업",
      "vocab_id": "v_1153"
     },
     {
      "surface": "시간에",
      "lemma": "시간",
      "vocab_id": "v_1116"
     },
     {
      "surface": "시험이",
      "lemma": "시험",
      "vocab_id": "v_1155"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     },
     {
      "surface": "열심히",
      "lemma": "열심히",
      "vocab_id": "new_03"
     },
     {
      "surface": "공부하세요",
      "lemma": "공부하다",
      "vocab_id": "v_1156"
     }
    ],
    "grammar_ids": [
     "g_109"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 2,
    "word": "뜻",
    "pos": "名詞",
    "hanja": null,
    "meaning_zh": "意思、意義"
   },
   {
    "id": "new_02",
    "level": 2,
    "word": "쪽",
    "pos": "名詞（量詞）",
    "hanja": null,
    "meaning_zh": "頁"
   },
   {
    "id": "new_03",
    "level": 2,
    "word": "열심히",
    "pos": "副詞",
    "hanja": "熱心",
    "meaning_zh": "認真地、努力地"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_109",
    "pattern": "動詞語幹 + -(으)세요",
    "meaning": "請…（禮貌地請對方做某事）",
    "explanation": "老師、店員最常用的禮貌命令。語幹沒有收音接 -세요（공부하다 → 공부하세요、가다 → 가세요），有收音接 -으세요（앉다 → 앉으세요）。比直接命令客氣，日常生活都可以用。",
    "extra_example_ko": "교과서를 펴세요.",
    "extra_example_zh": "請翻開課本。"
   },
   {
    "grammar_id": "g_110",
    "pattern": "動詞語幹 + -는 + 名詞",
    "meaning": "（正在／習慣）做…的＋名詞（用動詞修飾名詞）",
    "explanation": "把動詞變成形容名詞的樣子：공부하는 문제（要做的題目）、자는 아이（在睡覺的小孩）。現在的動作或平常的事用 -는，不管有沒有收音都接 -는（ㄹ 結尾的動詞要去掉 ㄹ：살다 → 사는）。",
    "extra_example_ko": "저기 책을 읽는 사람이 제 친구예요.",
    "extra_example_zh": "在那邊看書的人是我朋友。"
   }
  ]
 },
 {
  "article_id": "art_106",
  "level": 1,
  "topic": "居家空間與基本家具",
  "title_ko": "우리 집",
  "title_zh": "我的家",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": null,
    "ko": "우리 집은 아파트 칠 층에 있어요.",
    "zh": "我家在公寓七樓。",
    "target_words": [
     {
      "surface": "우리",
      "lemma": "우리",
      "vocab_id": "v_1059"
     },
     {
      "surface": "집은",
      "lemma": "집",
      "vocab_id": "v_1171"
     },
     {
      "surface": "아파트",
      "lemma": "아파트",
      "vocab_id": "v_1172"
     },
     {
      "surface": "칠",
      "lemma": "칠",
      "vocab_id": "v_1076"
     },
     {
      "surface": "층에",
      "lemma": "층",
      "vocab_id": "v_1100"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": [
     "g_112"
    ]
   },
   {
    "sentence_index": 2,
    "speaker": null,
    "ko": "집에 방이 세 개 있어요.",
    "zh": "家裡有三個房間。",
    "target_words": [
     {
      "surface": "집에",
      "lemma": "집",
      "vocab_id": "v_1171"
     },
     {
      "surface": "방이",
      "lemma": "방",
      "vocab_id": "v_1173"
     },
     {
      "surface": "세",
      "lemma": "셋",
      "vocab_id": "v_1105"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": [
     "g_112"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": null,
    "ko": "거실은 넓고 깨끗해요.",
    "zh": "客廳又寬敞又乾淨。",
    "target_words": [
     {
      "surface": "거실은",
      "lemma": "거실",
      "vocab_id": "v_1174"
     },
     {
      "surface": "넓고",
      "lemma": "넓다",
      "vocab_id": "v_1204"
     },
     {
      "surface": "깨끗해요",
      "lemma": "깨끗하다",
      "vocab_id": "v_1203"
     }
    ],
    "grammar_ids": [
     "g_111"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": null,
    "ko": "거실에 소파하고 텔레비전이 있어요.",
    "zh": "客廳裡有沙發和電視。",
    "target_words": [
     {
      "surface": "거실에",
      "lemma": "거실",
      "vocab_id": "v_1174"
     },
     {
      "surface": "소파하고",
      "lemma": "소파",
      "vocab_id": "v_1187"
     },
     {
      "surface": "텔레비전이",
      "lemma": "텔레비전",
      "vocab_id": "v_1192"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": [
     "g_112"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": null,
    "ko": "제 방에는 침대하고 책상이 있어요.",
    "zh": "我的房間裡有床和書桌。",
    "target_words": [
     {
      "surface": "제",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "방에는",
      "lemma": "방",
      "vocab_id": "v_1173"
     },
     {
      "surface": "침대하고",
      "lemma": "침대",
      "vocab_id": "v_1186"
     },
     {
      "surface": "책상이",
      "lemma": "책상",
      "vocab_id": "v_1138"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": [
     "g_112"
    ]
   },
   {
    "sentence_index": 6,
    "speaker": null,
    "ko": "그런데 곧 이사해요. 그래서 짐을 정리해요.",
    "zh": "不過我們快要搬家了，所以我在整理行李。",
    "target_words": [
     {
      "surface": "그런데",
      "lemma": "그런데",
      "vocab_id": "v_1841"
     },
     {
      "surface": "곧",
      "lemma": "곧",
      "vocab_id": "v_1825"
     },
     {
      "surface": "이사해요",
      "lemma": "이사하다",
      "vocab_id": "new_01"
     },
     {
      "surface": "그래서",
      "lemma": "그래서",
      "vocab_id": "v_1840"
     },
     {
      "surface": "짐을",
      "lemma": "짐",
      "vocab_id": "new_02"
     },
     {
      "surface": "정리해요",
      "lemma": "정리하다",
      "vocab_id": "new_03"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 2,
    "word": "이사하다",
    "pos": "動詞",
    "hanja": "移徙",
    "meaning_zh": "搬家"
   },
   {
    "id": "new_02",
    "level": 2,
    "word": "짐",
    "pos": "名詞",
    "hanja": null,
    "meaning_zh": "行李、東西"
   },
   {
    "id": "new_03",
    "level": 2,
    "word": "정리하다",
    "pos": "動詞",
    "hanja": "整理",
    "meaning_zh": "整理、收拾"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_111",
    "pattern": "形容詞語幹 + -고",
    "meaning": "又…又…（把兩個特點連在一起）",
    "explanation": "形容一個東西有兩個特點時，第一個形容詞接 -고，時態和語尾放在最後一個：넓고 깨끗해요（又寬又乾淨）。不管有沒有收音都直接接 -고。動詞也能用 -고 表示「然後」（見主題 04）。",
    "extra_example_ko": "제 방은 작고 조용해요.",
    "extra_example_zh": "我的房間又小又安靜。"
   },
   {
    "grammar_id": "g_112",
    "pattern": "地點 + 에 + 名詞 + 이/가 있다",
    "meaning": "某個地方有…",
    "explanation": "說「哪裡有什麼」：先說地點加 -에，再說東西加 -이/가，最後用 있어요。數量放在名詞後面：방이 세 개 있어요（有三個房間）。固有詞數字放在量詞前會變短：하나→한、둘→두、셋→세、넷→네。",
    "extra_example_ko": "냉장고에 우유가 두 개 있어요.",
    "extra_example_zh": "冰箱裡有兩瓶牛奶。"
   }
  ]
 },
 {
  "article_id": "art_107",
  "level": 1,
  "topic": "位置與方位介詞",
  "title_ko": "가방이 어디에 있어요?",
  "title_zh": "包包在哪裡？",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "A",
    "ko": "엄마, 제 가방이 어디에 있어요?",
    "zh": "媽，我的包包在哪裡？",
    "target_words": [
     {
      "surface": "엄마",
      "lemma": "엄마",
      "vocab_id": "v_1039"
     },
     {
      "surface": "제",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "가방이",
      "lemma": "가방",
      "vocab_id": "v_1146"
     },
     {
      "surface": "어디에",
      "lemma": "어디",
      "vocab_id": "v_1225"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": "B",
    "ko": "책상 위에 없어요?",
    "zh": "不在書桌上嗎？",
    "target_words": [
     {
      "surface": "책상",
      "lemma": "책상",
      "vocab_id": "v_1138"
     },
     {
      "surface": "위에",
      "lemma": "위",
      "vocab_id": "v_1205"
     },
     {
      "surface": "없어요",
      "lemma": "없다",
      "vocab_id": "v_1063"
     }
    ],
    "grammar_ids": [
     "g_113"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": "A",
    "ko": "없어요. 침대 밑에도 없어요.",
    "zh": "沒有。床底下也沒有。",
    "target_words": [
     {
      "surface": "없어요",
      "lemma": "없다",
      "vocab_id": "v_1063"
     },
     {
      "surface": "침대",
      "lemma": "침대",
      "vocab_id": "v_1186"
     },
     {
      "surface": "밑에도",
      "lemma": "밑",
      "vocab_id": "v_1207"
     },
     {
      "surface": "없어요",
      "lemma": "없다",
      "vocab_id": "v_1063"
     }
    ],
    "grammar_ids": [
     "g_114",
     "g_113"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": "B",
    "ko": "아, 현관에 있어요! 문 옆 의자 위에 있어요.",
    "zh": "啊，在玄關！就在門旁邊的椅子上。",
    "target_words": [
     {
      "surface": "현관에",
      "lemma": "현관",
      "vocab_id": "v_1179"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     },
     {
      "surface": "문",
      "lemma": "문",
      "vocab_id": "v_1180"
     },
     {
      "surface": "옆",
      "lemma": "옆",
      "vocab_id": "v_1213"
     },
     {
      "surface": "의자",
      "lemma": "의자",
      "vocab_id": "v_1139"
     },
     {
      "surface": "위에",
      "lemma": "위",
      "vocab_id": "v_1205"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": [
     "g_113"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": "A",
    "ko": "아, 드디어 찾았어요! 그런데 열쇠는 어디에 있어요?",
    "zh": "啊，終於找到了！那鑰匙在哪裡？",
    "target_words": [
     {
      "surface": "드디어",
      "lemma": "드디어",
      "vocab_id": "new_03"
     },
     {
      "surface": "찾았어요",
      "lemma": "찾다",
      "vocab_id": "v_1296"
     },
     {
      "surface": "그런데",
      "lemma": "그런데",
      "vocab_id": "v_1841"
     },
     {
      "surface": "열쇠는",
      "lemma": "열쇠",
      "vocab_id": "new_01"
     },
     {
      "surface": "어디에",
      "lemma": "어디",
      "vocab_id": "v_1225"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": "B",
    "ko": "가방 속 주머니 안에 있어요.",
    "zh": "在包包裡的口袋裡面。",
    "target_words": [
     {
      "surface": "가방",
      "lemma": "가방",
      "vocab_id": "v_1146"
     },
     {
      "surface": "속",
      "lemma": "속",
      "vocab_id": "v_1210"
     },
     {
      "surface": "주머니",
      "lemma": "주머니",
      "vocab_id": "new_02"
     },
     {
      "surface": "안에",
      "lemma": "안",
      "vocab_id": "v_1208"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": [
     "g_113"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 2,
    "word": "열쇠",
    "pos": "名詞",
    "hanja": null,
    "meaning_zh": "鑰匙"
   },
   {
    "id": "new_02",
    "level": 2,
    "word": "주머니",
    "pos": "名詞",
    "hanja": null,
    "meaning_zh": "口袋"
   },
   {
    "id": "new_03",
    "level": 2,
    "word": "드디어",
    "pos": "副詞",
    "hanja": null,
    "meaning_zh": "終於"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_113",
    "pattern": "名詞 + 위／아래／밑／안／옆 + 에 있다",
    "meaning": "在…的上面／下面／裡面／旁邊",
    "explanation": "韓文的方位詞放在名詞「後面」，跟中文順序一樣：책상 위（書桌上面）、문 옆（門旁邊）、가방 안（包包裡面）。後面再接 -에 있어요（在）或 -에 없어요（不在）。兩個方位可以連著用：가방 속 주머니 안에（包包裡的口袋裡面）。",
    "extra_example_ko": "고양이가 소파 뒤에 있어요.",
    "extra_example_zh": "貓在沙發後面。"
   },
   {
    "grammar_id": "g_114",
    "pattern": "名詞（＋助詞）+ 도",
    "meaning": "也…",
    "explanation": "-도 表示「也」，直接接在名詞後面，會取代 -이/가、-을/를：가방도 없어요（包包也沒有）。如果前面有 -에、-에서 這類助詞就保留它，再加 -도：밑에도（底下也）。",
    "extra_example_ko": "저도 학생이에요.",
    "extra_example_zh": "我也是學生。"
   }
  ]
 },
 {
  "article_id": "art_108",
  "level": 1,
  "topic": "常見交通工具",
  "title_ko": "출근길",
  "title_zh": "上班的路上",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": null,
    "ko": "저는 매일 지하철을 타고 출근해요.",
    "zh": "我每天搭地鐵上班。",
    "target_words": [
     {
      "surface": "저는",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "매일",
      "lemma": "매일",
      "vocab_id": "v_1131"
     },
     {
      "surface": "지하철을",
      "lemma": "지하철",
      "vocab_id": "v_1241"
     },
     {
      "surface": "타고",
      "lemma": "타다",
      "vocab_id": "v_1255"
     },
     {
      "surface": "출근해요",
      "lemma": "출근하다",
      "vocab_id": "v_1129"
     }
    ],
    "grammar_ids": [
     "g_115"
    ]
   },
   {
    "sentence_index": 2,
    "speaker": null,
    "ko": "집에서 역까지 걸어서 십 분 걸려요.",
    "zh": "從家裡走到車站要十分鐘。",
    "target_words": [
     {
      "surface": "집에서",
      "lemma": "집",
      "vocab_id": "v_1171"
     },
     {
      "surface": "역까지",
      "lemma": "역",
      "vocab_id": "v_1251"
     },
     {
      "surface": "걸어서",
      "lemma": "걷다",
      "vocab_id": "v_1257"
     },
     {
      "surface": "십",
      "lemma": "십",
      "vocab_id": "v_1079"
     },
     {
      "surface": "분",
      "lemma": "분",
      "vocab_id": "v_1115"
     },
     {
      "surface": "걸려요",
      "lemma": "걸리다",
      "vocab_id": "v_1264"
     }
    ],
    "grammar_ids": [
     "g_116"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": null,
    "ko": "이 호선 지하철을 타고 다섯 번째 역에서 내려요.",
    "zh": "搭二號線地鐵，在第五站下車。",
    "target_words": [
     {
      "surface": "이",
      "lemma": "이",
      "vocab_id": "v_1071"
     },
     {
      "surface": "호선",
      "lemma": "호선",
      "vocab_id": "v_1265"
     },
     {
      "surface": "지하철을",
      "lemma": "지하철",
      "vocab_id": "v_1241"
     },
     {
      "surface": "타고",
      "lemma": "타다",
      "vocab_id": "v_1255"
     },
     {
      "surface": "다섯",
      "lemma": "다섯",
      "vocab_id": "v_1107"
     },
     {
      "surface": "번째",
      "lemma": "번째",
      "vocab_id": "new_01"
     },
     {
      "surface": "역에서",
      "lemma": "역",
      "vocab_id": "v_1251"
     },
     {
      "surface": "내려요",
      "lemma": "내리다",
      "vocab_id": "v_1256"
     }
    ],
    "grammar_ids": [
     "g_115"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": null,
    "ko": "아침에는 지하철이 복잡해서 자리가 없어요.",
    "zh": "早上地鐵很擠，所以沒有座位。",
    "target_words": [
     {
      "surface": "아침에는",
      "lemma": "아침",
      "vocab_id": "v_1118"
     },
     {
      "surface": "지하철이",
      "lemma": "지하철",
      "vocab_id": "v_1241"
     },
     {
      "surface": "복잡해서",
      "lemma": "복잡하다",
      "vocab_id": "new_03"
     },
     {
      "surface": "자리가",
      "lemma": "자리",
      "vocab_id": "v_1269"
     },
     {
      "surface": "없어요",
      "lemma": "없다",
      "vocab_id": "v_1063"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": null,
    "ko": "그래서 가끔 버스를 타요. 버스 정류장은 집 바로 앞에 있어요.",
    "zh": "所以我有時候搭公車。公車站就在我家正前面。",
    "target_words": [
     {
      "surface": "그래서",
      "lemma": "그래서",
      "vocab_id": "v_1840"
     },
     {
      "surface": "가끔",
      "lemma": "가끔",
      "vocab_id": "v_1610"
     },
     {
      "surface": "버스를",
      "lemma": "버스",
      "vocab_id": "v_1240"
     },
     {
      "surface": "타요",
      "lemma": "타다",
      "vocab_id": "v_1255"
     },
     {
      "surface": "버스",
      "lemma": "버스",
      "vocab_id": "v_1240"
     },
     {
      "surface": "정류장은",
      "lemma": "정류장",
      "vocab_id": "v_1250"
     },
     {
      "surface": "집",
      "lemma": "집",
      "vocab_id": "v_1171"
     },
     {
      "surface": "바로",
      "lemma": "바로",
      "vocab_id": "v_1306"
     },
     {
      "surface": "앞에",
      "lemma": "앞",
      "vocab_id": "v_1211"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": [
     "g_115"
    ]
   },
   {
    "sentence_index": 6,
    "speaker": null,
    "ko": "주말에는 자전거를 타고 한강 공원까지 달려요.",
    "zh": "週末我騎腳踏車到漢江公園。",
    "target_words": [
     {
      "surface": "주말에는",
      "lemma": "주말",
      "vocab_id": "v_1095"
     },
     {
      "surface": "자전거를",
      "lemma": "자전거",
      "vocab_id": "v_1246"
     },
     {
      "surface": "타고",
      "lemma": "타다",
      "vocab_id": "v_1255"
     },
     {
      "surface": "공원까지",
      "lemma": "공원",
      "vocab_id": "v_1279"
     },
     {
      "surface": "달려요",
      "lemma": "달리다",
      "vocab_id": "new_02"
     }
    ],
    "grammar_ids": [
     "g_115",
     "g_116"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 2,
    "word": "번째",
    "pos": "名詞（量詞）",
    "hanja": null,
    "meaning_zh": "第…（個、次）"
   },
   {
    "id": "new_02",
    "level": 2,
    "word": "달리다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "跑、奔馳"
   },
   {
    "id": "new_03",
    "level": 2,
    "word": "복잡하다",
    "pos": "形容詞",
    "hanja": "複雜",
    "meaning_zh": "擁擠；複雜"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_115",
    "pattern": "交通工具 + 을/를 타다",
    "meaning": "搭、騎（交通工具）",
    "explanation": "中文說「搭地鐵」，韓文的交通工具要加受詞助詞 -을/를，再接 타다：지하철을 타요、자전거를 타요。有收音接 -을（지하철 → 지하철을），沒有收音接 -를（버스 → 버스를）。下車是「名詞 + 에서 내리다」：역에서 내려요。",
    "extra_example_ko": "저는 택시를 타고 공항에 가요.",
    "extra_example_zh": "我搭計程車去機場。"
   },
   {
    "grammar_id": "g_116",
    "pattern": "地點 + 에서 + 地點 + 까지",
    "meaning": "從…到…",
    "explanation": "-에서 表示起點（從），-까지 表示終點（到）。常和 걸리다（花時間）一起用：집에서 역까지 십 분 걸려요（從家到車站要十分鐘）。只說終點時單獨用 -까지：공원까지 달려요（跑到公園）。",
    "extra_example_ko": "서울에서 부산까지 기차로 세 시간 걸려요.",
    "extra_example_zh": "從首爾到釜山搭火車要三個小時。"
   }
  ]
 },
 {
  "article_id": "art_109",
  "level": 1,
  "topic": "問路與城市地標",
  "title_ko": "우체국이 어디예요?",
  "title_zh": "郵局在哪裡？",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "A",
    "ko": "실례합니다. 이 근처에 우체국이 있어요?",
    "zh": "不好意思，請問這附近有郵局嗎？",
    "target_words": [
     {
      "surface": "실례합니다",
      "lemma": "실례하다",
      "vocab_id": "new_01"
     },
     {
      "surface": "이",
      "lemma": "이",
      "vocab_id": "v_1226"
     },
     {
      "surface": "근처에",
      "lemma": "근처",
      "vocab_id": "v_1218"
     },
     {
      "surface": "우체국이",
      "lemma": "우체국",
      "vocab_id": "v_1277"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": "B",
    "ko": "네, 있어요. 이 길로 쭉 걸어가세요.",
    "zh": "有的。沿著這條路一直走。",
    "target_words": [
     {
      "surface": "네",
      "lemma": "네",
      "vocab_id": "v_1007"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     },
     {
      "surface": "이",
      "lemma": "이",
      "vocab_id": "v_1226"
     },
     {
      "surface": "길로",
      "lemma": "길",
      "vocab_id": "v_1263"
     },
     {
      "surface": "쭉",
      "lemma": "쭉",
      "vocab_id": "v_1291"
     },
     {
      "surface": "걸어가세요",
      "lemma": "걸어가다",
      "vocab_id": "v_1258"
     }
    ],
    "grammar_ids": [
     "g_117"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": "B",
    "ko": "그리고 사거리에서 왼쪽으로 도세요. 약 오 분 걸려요.",
    "zh": "然後在十字路口往左轉，大約五分鐘。",
    "target_words": [
     {
      "surface": "그리고",
      "lemma": "그리고",
      "vocab_id": "v_1839"
     },
     {
      "surface": "사거리에서",
      "lemma": "사거리",
      "vocab_id": "v_1289"
     },
     {
      "surface": "왼쪽으로",
      "lemma": "왼쪽",
      "vocab_id": "v_1220"
     },
     {
      "surface": "도세요",
      "lemma": "돌다",
      "vocab_id": "v_1292"
     },
     {
      "surface": "약",
      "lemma": "약",
      "vocab_id": "new_03"
     },
     {
      "surface": "오",
      "lemma": "오",
      "vocab_id": "v_1074"
     },
     {
      "surface": "분",
      "lemma": "분",
      "vocab_id": "v_1115"
     },
     {
      "surface": "걸려요",
      "lemma": "걸리다",
      "vocab_id": "v_1264"
     }
    ],
    "grammar_ids": [
     "g_118",
     "g_117"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": "A",
    "ko": "사거리에서 좌회전해요? 멀어요?",
    "zh": "在十字路口左轉嗎？遠嗎？",
    "target_words": [
     {
      "surface": "사거리에서",
      "lemma": "사거리",
      "vocab_id": "v_1289"
     },
     {
      "surface": "좌회전해요",
      "lemma": "좌회전하다",
      "vocab_id": "v_1293"
     },
     {
      "surface": "멀어요",
      "lemma": "멀다",
      "vocab_id": "v_1261"
     }
    ],
    "grammar_ids": [
     "g_118"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": "B",
    "ko": "아니요, 가까워요. 은행하고 약국 사이에 있어요.",
    "zh": "不遠，很近。就在銀行和藥局中間。",
    "target_words": [
     {
      "surface": "아니요",
      "lemma": "아니요",
      "vocab_id": "v_1008"
     },
     {
      "surface": "가까워요",
      "lemma": "가깝다",
      "vocab_id": "v_1262"
     },
     {
      "surface": "은행하고",
      "lemma": "은행",
      "vocab_id": "v_1276"
     },
     {
      "surface": "약국",
      "lemma": "약국",
      "vocab_id": "v_1283"
     },
     {
      "surface": "사이에",
      "lemma": "사이",
      "vocab_id": "v_1214"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": "A",
    "ko": "정말 감사합니다. 아주 친절하세요!",
    "zh": "真的很謝謝您，您人真好！",
    "target_words": [
     {
      "surface": "정말",
      "lemma": "정말",
      "vocab_id": "v_3106"
     },
     {
      "surface": "감사합니다",
      "lemma": "감사하다",
      "vocab_id": "v_1003"
     },
     {
      "surface": "아주",
      "lemma": "아주",
      "vocab_id": "v_3103"
     },
     {
      "surface": "친절하세요",
      "lemma": "친절하다",
      "vocab_id": "new_02"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 2,
    "word": "실례하다",
    "pos": "動詞",
    "hanja": "失禮",
    "meaning_zh": "打擾、不好意思（向陌生人搭話）"
   },
   {
    "id": "new_02",
    "level": 2,
    "word": "친절하다",
    "pos": "形容詞",
    "hanja": "親切",
    "meaning_zh": "親切、友善"
   },
   {
    "id": "new_03",
    "level": 2,
    "word": "약",
    "pos": "冠形詞",
    "hanja": "約",
    "meaning_zh": "大約"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_117",
    "pattern": "名詞 + (으)로",
    "meaning": "往…（方向）、沿著…（路線）",
    "explanation": "表示移動的方向或路線：왼쪽으로（往左）、이 길로（沿著這條路）。沒有收音或收音是 ㄹ 接 -로（길 → 길로），其他有收音接 -으로（앞 → 앞으로）。常和 가다、걸어가다、돌다 一起用。",
    "extra_example_ko": "오른쪽으로 가세요.",
    "extra_example_zh": "請往右走。"
   },
   {
    "grammar_id": "g_118",
    "pattern": "地點 + 에서",
    "meaning": "在…（做某個動作）",
    "explanation": "-에서 表示動作發生的地點：사거리에서 도세요（在十字路口轉彎）。和 -에 的差別：「在哪裡有／存在」用 -에（은행 옆에 있어요），「在哪裡做動作」用 -에서（도서관에서 공부해요）。",
    "extra_example_ko": "공원에서 친구를 만나요.",
    "extra_example_zh": "在公園跟朋友見面。"
   }
  ]
 },
 {
  "article_id": "art_110",
  "level": 1,
  "topic": "咖啡廳與飲料點餐",
  "title_ko": "카페에서",
  "title_zh": "在咖啡廳",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "B",
    "ko": "어서 오세요. 주문하시겠어요?",
    "zh": "歡迎光臨，請問要點什麼？",
    "target_words": [
     {
      "surface": "주문하시겠어요",
      "lemma": "주문하다",
      "vocab_id": "v_1309"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": "A",
    "ko": "아이스 아메리카노 한 잔하고 녹차 라떼 한 잔 주세요.",
    "zh": "請給我一杯冰美式和一杯綠茶拿鐵。",
    "target_words": [
     {
      "surface": "아이스",
      "lemma": "아이스",
      "vocab_id": "v_1321"
     },
     {
      "surface": "아메리카노",
      "lemma": "아메리카노",
      "vocab_id": "v_1311"
     },
     {
      "surface": "한",
      "lemma": "하나",
      "vocab_id": "v_1103"
     },
     {
      "surface": "잔하고",
      "lemma": "잔",
      "vocab_id": "v_1326"
     },
     {
      "surface": "녹차",
      "lemma": "녹차",
      "vocab_id": "v_1313"
     },
     {
      "surface": "라떼",
      "lemma": "라떼",
      "vocab_id": "v_1312"
     },
     {
      "surface": "한",
      "lemma": "하나",
      "vocab_id": "v_1103"
     },
     {
      "surface": "잔",
      "lemma": "잔",
      "vocab_id": "v_1326"
     },
     {
      "surface": "주세요",
      "lemma": "주다",
      "vocab_id": "v_1447"
     }
    ],
    "grammar_ids": [
     "g_119"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": "B",
    "ko": "사이즈는 어떻게 드릴까요?",
    "zh": "請問要什麼尺寸？",
    "target_words": [
     {
      "surface": "사이즈는",
      "lemma": "사이즈",
      "vocab_id": "v_1331"
     },
     {
      "surface": "어떻게",
      "lemma": "어떻게",
      "vocab_id": "v_1745"
     },
     {
      "surface": "드릴까요",
      "lemma": "드리다",
      "vocab_id": "new_01"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": "A",
    "ko": "보통 사이즈로 주세요. 그리고 설탕은 빼 주세요.",
    "zh": "請給我一般大小，然後不要加糖。",
    "target_words": [
     {
      "surface": "보통",
      "lemma": "보통",
      "vocab_id": "v_1132"
     },
     {
      "surface": "사이즈로",
      "lemma": "사이즈",
      "vocab_id": "v_1331"
     },
     {
      "surface": "주세요",
      "lemma": "주다",
      "vocab_id": "v_1447"
     },
     {
      "surface": "그리고",
      "lemma": "그리고",
      "vocab_id": "v_1839"
     },
     {
      "surface": "설탕은",
      "lemma": "설탕",
      "vocab_id": "v_1329"
     },
     {
      "surface": "빼",
      "lemma": "빼다",
      "vocab_id": "new_02"
     }
    ],
    "grammar_ids": [
     "g_120"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": "B",
    "ko": "여기서 드세요? 포장이에요?",
    "zh": "要內用還是外帶？",
    "target_words": [
     {
      "surface": "여기서",
      "lemma": "여기",
      "vocab_id": "v_1222"
     },
     {
      "surface": "드세요",
      "lemma": "드시다",
      "vocab_id": "new_03"
     },
     {
      "surface": "포장이에요",
      "lemma": "포장",
      "vocab_id": "v_1332"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": "A",
    "ko": "포장해 주세요. 그리고 영수증도 주세요.",
    "zh": "請幫我外帶，也請給我收據。",
    "target_words": [
     {
      "surface": "포장",
      "lemma": "포장",
      "vocab_id": "v_1332"
     },
     {
      "surface": "그리고",
      "lemma": "그리고",
      "vocab_id": "v_1839"
     },
     {
      "surface": "영수증도",
      "lemma": "영수증",
      "vocab_id": "v_1338"
     },
     {
      "surface": "주세요",
      "lemma": "주다",
      "vocab_id": "v_1447"
     }
    ],
    "grammar_ids": [
     "g_120"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 2,
    "word": "드리다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "給（주다 的敬語，給長輩或客人）"
   },
   {
    "id": "new_02",
    "level": 2,
    "word": "빼다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "去掉、拿掉、不加"
   },
   {
    "id": "new_03",
    "level": 2,
    "word": "드시다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "吃、喝（먹다、마시다 的敬語）"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_119",
    "pattern": "名詞 + 固有詞數字 + 量詞",
    "meaning": "（幾）杯、（幾）個…",
    "explanation": "點東西時的順序是「東西＋數量＋量詞」，跟中文相反：커피 한 잔（一杯咖啡）、케이크 두 개（兩個蛋糕）。數量用固有詞數字，而且 하나、둘、셋、넷 在量詞前會變短：한 잔、두 잔、세 잔、네 잔。",
    "extra_example_ko": "콜라 세 잔하고 쿠키 두 개 주세요.",
    "extra_example_zh": "請給我三杯可樂和兩片餅乾。"
   },
   {
    "grammar_id": "g_120",
    "pattern": "動詞語幹 + -아/어 주세요",
    "meaning": "請（幫我）…",
    "explanation": "請對方為自己做某件事。接法和 -아요/어요 一樣：빼다 → 빼 주세요、넣다 → 넣어 주세요、포장하다 → 포장해 주세요。比單獨的 -(으)세요 更有「麻煩您幫我」的感覺，點餐、問路都很常用。",
    "extra_example_ko": "얼음을 많이 넣어 주세요.",
    "extra_example_zh": "請幫我多加一點冰塊。"
   }
  ]
 },
 {
  "article_id": "art_111",
  "level": 1,
  "topic": "韓國常見平民美食",
  "title_ko": "점심 뭐 먹을까요?",
  "title_zh": "午餐吃什麼？",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "A",
    "ko": "배고파요. 점심에 뭐 먹을까요?",
    "zh": "我餓了。中午要吃什麼？",
    "target_words": [
     {
      "surface": "배고파요",
      "lemma": "배고프다",
      "vocab_id": "v_1384"
     },
     {
      "surface": "점심에",
      "lemma": "점심",
      "vocab_id": "v_1119"
     },
     {
      "surface": "뭐",
      "lemma": "무엇",
      "vocab_id": "v_1013"
     },
     {
      "surface": "먹을까요",
      "lemma": "먹다",
      "vocab_id": "v_1749"
     }
    ],
    "grammar_ids": [
     "g_121"
    ]
   },
   {
    "sentence_index": 2,
    "speaker": "B",
    "ko": "분식 어때요? 떡볶이하고 김밥을 먹어요.",
    "zh": "吃小吃怎麼樣？我們吃辣炒年糕和紫菜包飯吧。",
    "target_words": [
     {
      "surface": "분식",
      "lemma": "분식",
      "vocab_id": "v_1373"
     },
     {
      "surface": "떡볶이하고",
      "lemma": "떡볶이",
      "vocab_id": "v_1347"
     },
     {
      "surface": "김밥을",
      "lemma": "김밥",
      "vocab_id": "v_1348"
     },
     {
      "surface": "먹어요",
      "lemma": "먹다",
      "vocab_id": "v_1749"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 3,
    "speaker": "A",
    "ko": "떡볶이는 너무 매워요. 저는 매운 음식을 잘 못 먹어요.",
    "zh": "辣炒年糕太辣了。我不太能吃辣。",
    "target_words": [
     {
      "surface": "떡볶이는",
      "lemma": "떡볶이",
      "vocab_id": "v_1347"
     },
     {
      "surface": "너무",
      "lemma": "너무",
      "vocab_id": "v_1403"
     },
     {
      "surface": "매워요",
      "lemma": "맵다",
      "vocab_id": "v_1381"
     },
     {
      "surface": "저는",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "매운",
      "lemma": "맵다",
      "vocab_id": "v_1381"
     },
     {
      "surface": "음식을",
      "lemma": "음식",
      "vocab_id": "v_1341"
     },
     {
      "surface": "먹어요",
      "lemma": "먹다",
      "vocab_id": "v_1749"
     }
    ],
    "grammar_ids": [
     "g_122"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": "B",
    "ko": "그럼 순두부찌개는요? 순한 맛도 있어요.",
    "zh": "那嫩豆腐鍋呢？也有不辣的口味。",
    "target_words": [
     {
      "surface": "그럼",
      "lemma": "그럼",
      "vocab_id": "v_1843"
     },
     {
      "surface": "순두부찌개는요",
      "lemma": "순두부찌개",
      "vocab_id": "v_1357"
     },
     {
      "surface": "순한",
      "lemma": "순하다",
      "vocab_id": "new_01"
     },
     {
      "surface": "맛도",
      "lemma": "맛",
      "vocab_id": "v_1379"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": "A",
    "ko": "좋아요. 반찬도 많이 줘요?",
    "zh": "好啊。小菜也給很多嗎？",
    "target_words": [
     {
      "surface": "좋아요",
      "lemma": "좋다",
      "vocab_id": "v_1783"
     },
     {
      "surface": "반찬도",
      "lemma": "반찬",
      "vocab_id": "v_1364"
     },
     {
      "surface": "많이",
      "lemma": "많이",
      "vocab_id": "v_1386"
     },
     {
      "surface": "줘요",
      "lemma": "주다",
      "vocab_id": "v_1447"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": "B",
    "ko": "네, 반찬은 김치하고 김이에요. 그리고 무료로 더 줘요.",
    "zh": "對，小菜有泡菜和海苔，而且可以免費續。",
    "target_words": [
     {
      "surface": "네",
      "lemma": "네",
      "vocab_id": "v_1007"
     },
     {
      "surface": "반찬은",
      "lemma": "반찬",
      "vocab_id": "v_1364"
     },
     {
      "surface": "김치하고",
      "lemma": "김치",
      "vocab_id": "v_1343"
     },
     {
      "surface": "김이에요",
      "lemma": "김",
      "vocab_id": "v_1363"
     },
     {
      "surface": "그리고",
      "lemma": "그리고",
      "vocab_id": "v_1839"
     },
     {
      "surface": "무료로",
      "lemma": "무료",
      "vocab_id": "new_02"
     },
     {
      "surface": "더",
      "lemma": "더",
      "vocab_id": "v_1402"
     },
     {
      "surface": "줘요",
      "lemma": "주다",
      "vocab_id": "v_1447"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 2,
    "word": "순하다",
    "pos": "形容詞",
    "hanja": null,
    "meaning_zh": "（味道）溫和、不辣"
   },
   {
    "id": "new_02",
    "level": 2,
    "word": "무료",
    "pos": "名詞",
    "hanja": "無料",
    "meaning_zh": "免費"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_121",
    "pattern": "動詞語幹 + -(으)ㄹ까요?",
    "meaning": "我們…好嗎？／要…嗎？（提議、商量）",
    "explanation": "跟對方商量要不要一起做某事：뭐 먹을까요?（要吃什麼呢？）、같이 갈까요?（一起去好嗎？）。語幹沒有收音接 -ㄹ까요（가다 → 갈까요），有收音接 -을까요（먹다 → 먹을까요）。回答常用 -아요/어요（좋아요、먹어요）。",
    "extra_example_ko": "주말에 같이 냉면 먹을까요?",
    "extra_example_zh": "週末一起吃冷麵好嗎？"
   },
   {
    "grammar_id": "g_122",
    "pattern": "못 + 動詞",
    "meaning": "不能…、沒辦法…（能力或情況不允許）",
    "explanation": "-못 放在動詞前面，表示想做卻做不到：매운 음식을 못 먹어요（不能吃辣）。和 안（不，主觀不想）不同：안 먹어요＝不吃（不想吃），못 먹어요＝不能吃（吃不了）。加 잘 變成「잘 못 먹어요」，語氣比較委婉：不太能吃。",
    "extra_example_ko": "저는 술을 못 마셔요.",
    "extra_example_zh": "我不能喝酒。"
   }
  ]
 },
 {
  "article_id": "art_113",
  "level": 1,
  "topic": "水果與生鮮食材",
  "title_ko": "시장에서 장 보기",
  "title_zh": "去市場買菜",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": null,
    "ko": "주말에 엄마하고 시장에서 장을 봤어요.",
    "zh": "週末我和媽媽去市場買菜。",
    "target_words": [
     {
      "surface": "주말에",
      "lemma": "주말",
      "vocab_id": "v_1095"
     },
     {
      "surface": "엄마하고",
      "lemma": "엄마",
      "vocab_id": "v_1039"
     },
     {
      "surface": "시장에서",
      "lemma": "시장",
      "vocab_id": "v_1280"
     },
     {
      "surface": "장을 봤어요",
      "lemma": "장을 보다",
      "vocab_id": "new_01"
     }
    ],
    "grammar_ids": [
     "g_125"
    ]
   },
   {
    "sentence_index": 2,
    "speaker": null,
    "ko": "과일 가게에서 사과하고 딸기를 샀어요.",
    "zh": "在水果店買了蘋果和草莓。",
    "target_words": [
     {
      "surface": "과일",
      "lemma": "과일",
      "vocab_id": "v_1411"
     },
     {
      "surface": "가게에서",
      "lemma": "가게",
      "vocab_id": "v_1302"
     },
     {
      "surface": "사과하고",
      "lemma": "사과",
      "vocab_id": "v_1415"
     },
     {
      "surface": "딸기를",
      "lemma": "딸기",
      "vocab_id": "v_1419"
     },
     {
      "surface": "샀어요",
      "lemma": "사다",
      "vocab_id": "v_1445"
     }
    ],
    "grammar_ids": [
     "g_125"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": null,
    "ko": "딸기가 아주 싱싱하고 달았어요.",
    "zh": "草莓很新鮮又很甜。",
    "target_words": [
     {
      "surface": "딸기가",
      "lemma": "딸기",
      "vocab_id": "v_1419"
     },
     {
      "surface": "아주",
      "lemma": "아주",
      "vocab_id": "v_3103"
     },
     {
      "surface": "싱싱하고",
      "lemma": "싱싱하다",
      "vocab_id": "new_02"
     },
     {
      "surface": "달았어요",
      "lemma": "달다",
      "vocab_id": "v_1382"
     }
    ],
    "grammar_ids": [
     "g_125"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": null,
    "ko": "그리고 돼지고기하고 두부, 양파도 샀어요.",
    "zh": "還買了豬肉、豆腐和洋蔥。",
    "target_words": [
     {
      "surface": "그리고",
      "lemma": "그리고",
      "vocab_id": "v_1839"
     },
     {
      "surface": "돼지고기하고",
      "lemma": "돼지고기",
      "vocab_id": "v_1424"
     },
     {
      "surface": "두부",
      "lemma": "두부",
      "vocab_id": "v_1428"
     },
     {
      "surface": "양파도",
      "lemma": "양파",
      "vocab_id": "v_1430"
     },
     {
      "surface": "샀어요",
      "lemma": "사다",
      "vocab_id": "v_1445"
     }
    ],
    "grammar_ids": [
     "g_125"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": null,
    "ko": "저녁에 엄마가 맛있는 김치찌개를 끓였어요.",
    "zh": "晚上媽媽煮了好吃的泡菜鍋。",
    "target_words": [
     {
      "surface": "저녁에",
      "lemma": "저녁",
      "vocab_id": "v_1120"
     },
     {
      "surface": "엄마가",
      "lemma": "엄마",
      "vocab_id": "v_1039"
     },
     {
      "surface": "맛있는",
      "lemma": "맛있다",
      "vocab_id": "v_1380"
     },
     {
      "surface": "김치찌개를",
      "lemma": "김치찌개",
      "vocab_id": "v_1355"
     },
     {
      "surface": "끓였어요",
      "lemma": "끓이다",
      "vocab_id": "new_03"
     }
    ],
    "grammar_ids": [
     "g_126",
     "g_125"
    ]
   },
   {
    "sentence_index": 6,
    "speaker": null,
    "ko": "김치찌개에 두부하고 돼지고기가 많이 있어서 정말 맛있었어요.",
    "zh": "泡菜鍋裡有很多豆腐和豬肉，真的很好吃。",
    "target_words": [
     {
      "surface": "김치찌개에",
      "lemma": "김치찌개",
      "vocab_id": "v_1355"
     },
     {
      "surface": "두부하고",
      "lemma": "두부",
      "vocab_id": "v_1428"
     },
     {
      "surface": "돼지고기가",
      "lemma": "돼지고기",
      "vocab_id": "v_1424"
     },
     {
      "surface": "많이",
      "lemma": "많이",
      "vocab_id": "v_1386"
     },
     {
      "surface": "있어서",
      "lemma": "있다",
      "vocab_id": "v_1062"
     },
     {
      "surface": "정말",
      "lemma": "정말",
      "vocab_id": "v_3106"
     },
     {
      "surface": "맛있었어요",
      "lemma": "맛있다",
      "vocab_id": "v_1380"
     }
    ],
    "grammar_ids": [
     "g_125"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 2,
    "word": "장을 보다",
    "pos": "慣用語",
    "hanja": null,
    "meaning_zh": "（去市場、超市）買菜、採買"
   },
   {
    "id": "new_02",
    "level": 2,
    "word": "싱싱하다",
    "pos": "形容詞",
    "hanja": null,
    "meaning_zh": "新鮮"
   },
   {
    "id": "new_03",
    "level": 2,
    "word": "끓이다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "煮、燒開"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_125",
    "pattern": "動詞／形容詞語幹 + -았/었어요",
    "meaning": "過去式（…了、過去是…）",
    "explanation": "說已經發生的事。語幹最後的母音是 ㅏ 或 ㅗ 接 -았어요（사다 → 샀어요、달다 → 달았어요），其他接 -었어요（있다 → 있었어요），하다 變成 했어요。母音相同時會合在一起（사+았 → 샀），ㅣ 會變成 ㅕ（끓이다 → 끓였어요）。",
    "extra_example_ko": "어제 마트에서 계란을 샀어요.",
    "extra_example_zh": "昨天在超市買了雞蛋。"
   },
   {
    "grammar_id": "g_126",
    "pattern": "形容詞語幹 + -(으)ㄴ + 名詞（있다／없다 用 -는）",
    "meaning": "…的＋名詞（用形容詞修飾名詞）",
    "explanation": "把形容詞放在名詞前面修飾它。沒有收音接 -ㄴ（싸다 → 싼 과일），有收音接 -은（작다 → 작은 가방）。以 있다／없다 結尾的字要用 -는：맛있다 → 맛있는 김치찌개、재미없다 → 재미없는 영화。",
    "extra_example_ko": "싱싱한 과일을 사고 싶어요.",
    "extra_example_zh": "我想買新鮮的水果。"
   }
  ]
 },
 {
  "article_id": "art_114",
  "level": 1,
  "topic": "超市購物與貨幣單位",
  "title_ko": "이거 얼마예요?",
  "title_zh": "這個多少錢？",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "A",
    "ko": "사과 얼마예요?",
    "zh": "蘋果多少錢？",
    "target_words": [
     {
      "surface": "사과",
      "lemma": "사과",
      "vocab_id": "v_1415"
     },
     {
      "surface": "얼마예요",
      "lemma": "얼마",
      "vocab_id": "v_1448"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": "B",
    "ko": "한 개에 이천 원이에요. 다섯 개에 만 원이에요.",
    "zh": "一顆兩千韓元，五顆一萬韓元。",
    "target_words": [
     {
      "surface": "한",
      "lemma": "하나",
      "vocab_id": "v_1103"
     },
     {
      "surface": "개에",
      "lemma": "개",
      "vocab_id": "v_1455"
     },
     {
      "surface": "이",
      "lemma": "이",
      "vocab_id": "v_1071"
     },
     {
      "surface": "천",
      "lemma": "천",
      "vocab_id": "v_1081"
     },
     {
      "surface": "원이에요",
      "lemma": "원",
      "vocab_id": "v_1449"
     },
     {
      "surface": "다섯",
      "lemma": "다섯",
      "vocab_id": "v_1107"
     },
     {
      "surface": "개에",
      "lemma": "개",
      "vocab_id": "v_1455"
     },
     {
      "surface": "만",
      "lemma": "만",
      "vocab_id": "v_1082"
     },
     {
      "surface": "원이에요",
      "lemma": "원",
      "vocab_id": "v_1449"
     }
    ],
    "grammar_ids": [
     "g_128",
     "g_127"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": "A",
    "ko": "좀 비싸요. 깎아 주세요.",
    "zh": "有點貴，算便宜一點吧。",
    "target_words": [
     {
      "surface": "좀",
      "lemma": "좀",
      "vocab_id": "v_3110"
     },
     {
      "surface": "비싸요",
      "lemma": "비싸다",
      "vocab_id": "v_1454"
     },
     {
      "surface": "깎아",
      "lemma": "깎다",
      "vocab_id": "new_01"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": "B",
    "ko": "그럼 다섯 개에 구천 원에 드릴게요.",
    "zh": "那五顆算你九千韓元。",
    "target_words": [
     {
      "surface": "그럼",
      "lemma": "그럼",
      "vocab_id": "v_1843"
     },
     {
      "surface": "다섯",
      "lemma": "다섯",
      "vocab_id": "v_1107"
     },
     {
      "surface": "개에",
      "lemma": "개",
      "vocab_id": "v_1455"
     },
     {
      "surface": "구",
      "lemma": "구",
      "vocab_id": "v_1078"
     },
     {
      "surface": "천",
      "lemma": "천",
      "vocab_id": "v_1081"
     },
     {
      "surface": "원에",
      "lemma": "원",
      "vocab_id": "v_1449"
     },
     {
      "surface": "드릴게요",
      "lemma": "드리다",
      "vocab_id": "new_02"
     }
    ],
    "grammar_ids": [
     "g_128",
     "g_127"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": "A",
    "ko": "좋아요. 그리고 계란 한 상자도 주세요. 전부 얼마예요?",
    "zh": "好。另外也請給我一盒雞蛋。全部多少錢？",
    "target_words": [
     {
      "surface": "좋아요",
      "lemma": "좋다",
      "vocab_id": "v_1783"
     },
     {
      "surface": "그리고",
      "lemma": "그리고",
      "vocab_id": "v_1839"
     },
     {
      "surface": "계란",
      "lemma": "계란",
      "vocab_id": "v_1427"
     },
     {
      "surface": "한",
      "lemma": "하나",
      "vocab_id": "v_1103"
     },
     {
      "surface": "상자도",
      "lemma": "상자",
      "vocab_id": "v_1458"
     },
     {
      "surface": "주세요",
      "lemma": "주다",
      "vocab_id": "v_1447"
     },
     {
      "surface": "전부",
      "lemma": "전부",
      "vocab_id": "v_1471"
     },
     {
      "surface": "얼마예요",
      "lemma": "얼마",
      "vocab_id": "v_1448"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": "B",
    "ko": "전부 만 오천 원이에요. 봉투는 유료예요. 필요하세요?",
    "zh": "總共一萬五千韓元。袋子要另外付費，需要嗎？",
    "target_words": [
     {
      "surface": "전부",
      "lemma": "전부",
      "vocab_id": "v_1471"
     },
     {
      "surface": "만",
      "lemma": "만",
      "vocab_id": "v_1082"
     },
     {
      "surface": "오",
      "lemma": "오",
      "vocab_id": "v_1074"
     },
     {
      "surface": "천",
      "lemma": "천",
      "vocab_id": "v_1081"
     },
     {
      "surface": "원이에요",
      "lemma": "원",
      "vocab_id": "v_1449"
     },
     {
      "surface": "봉투는",
      "lemma": "봉투",
      "vocab_id": "v_1468"
     },
     {
      "surface": "유료예요",
      "lemma": "유료",
      "vocab_id": "new_03"
     },
     {
      "surface": "필요하세요",
      "lemma": "필요하다",
      "vocab_id": "v_1470"
     }
    ],
    "grammar_ids": [
     "g_127"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 2,
    "word": "깎다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "殺價、打折；削、剪"
   },
   {
    "id": "new_02",
    "level": 2,
    "word": "드리다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "給（주다 的敬語，給長輩或客人）"
   },
   {
    "id": "new_03",
    "level": 2,
    "word": "유료",
    "pos": "名詞",
    "hanja": "有料",
    "meaning_zh": "需付費、收費"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_127",
    "pattern": "漢字詞數字 + 원",
    "meaning": "價錢的說法（…韓元）",
    "explanation": "價錢一律用漢字詞數字：천 원（一千）、만 원（一萬）、만 오천 원（一萬五千）。韓文以「萬」為單位，一萬不說「일만」，直接說「만」；同樣一百、一千也直接說「백」「천」。問價錢說「얼마예요?」。",
    "extra_example_ko": "이 우유는 삼천오백 원이에요.",
    "extra_example_zh": "這瓶牛奶三千五百韓元。"
   },
   {
    "grammar_id": "g_128",
    "pattern": "數量 + 에 + 價錢",
    "meaning": "每…（多少錢）",
    "explanation": "-에 接在數量後面表示「以這個數量計算」：한 개에 이천 원（一個兩千）、다섯 개에 만 원（五個一萬）。量詞前的固有詞數字會變短：한 개、두 개、세 개、네 개。",
    "extra_example_ko": "귤은 한 상자에 만 원이에요.",
    "extra_example_zh": "橘子一箱一萬韓元。"
   }
  ]
 },
 {
  "article_id": "art_115",
  "level": 1,
  "topic": "基礎服飾與配件",
  "title_ko": "파티에 뭐 입어요?",
  "title_zh": "派對要穿什麼？",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "A",
    "ko": "주말 파티에 뭐 입어요?",
    "zh": "週末的派對你要穿什麼？",
    "target_words": [
     {
      "surface": "주말",
      "lemma": "주말",
      "vocab_id": "v_1095"
     },
     {
      "surface": "파티에",
      "lemma": "파티",
      "vocab_id": "new_01"
     },
     {
      "surface": "뭐",
      "lemma": "무엇",
      "vocab_id": "v_1013"
     },
     {
      "surface": "입어요",
      "lemma": "입다",
      "vocab_id": "v_1505"
     }
    ],
    "grammar_ids": [
     "g_129"
    ]
   },
   {
    "sentence_index": 2,
    "speaker": "B",
    "ko": "원피스를 입고 구두를 신어요.",
    "zh": "我要穿連身裙和皮鞋。",
    "target_words": [
     {
      "surface": "원피스를",
      "lemma": "원피스",
      "vocab_id": "v_1482"
     },
     {
      "surface": "입고",
      "lemma": "입다",
      "vocab_id": "v_1505"
     },
     {
      "surface": "구두를",
      "lemma": "구두",
      "vocab_id": "v_1492"
     },
     {
      "surface": "신어요",
      "lemma": "신다",
      "vocab_id": "v_1506"
     }
    ],
    "grammar_ids": [
     "g_129"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": "A",
    "ko": "와, 멋있어요! 저는 청바지하고 티셔츠를 입어요.",
    "zh": "哇，好好看！我要穿牛仔褲和 T 恤。",
    "target_words": [
     {
      "surface": "멋있어요",
      "lemma": "멋있다",
      "vocab_id": "new_02"
     },
     {
      "surface": "저는",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "청바지하고",
      "lemma": "청바지",
      "vocab_id": "v_1486"
     },
     {
      "surface": "티셔츠를",
      "lemma": "티셔츠",
      "vocab_id": "v_1481"
     },
     {
      "surface": "입어요",
      "lemma": "입다",
      "vocab_id": "v_1505"
     }
    ],
    "grammar_ids": [
     "g_129"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": "B",
    "ko": "밤에 늦게 끝나요. 코트도 입으세요.",
    "zh": "派對很晚才結束，你也穿件大衣吧。",
    "target_words": [
     {
      "surface": "밤에",
      "lemma": "밤",
      "vocab_id": "v_1121"
     },
     {
      "surface": "늦게",
      "lemma": "늦다",
      "vocab_id": "v_1133"
     },
     {
      "surface": "끝나요",
      "lemma": "끝나다",
      "vocab_id": "v_1170"
     },
     {
      "surface": "코트도",
      "lemma": "코트",
      "vocab_id": "v_1483"
     },
     {
      "surface": "입으세요",
      "lemma": "입다",
      "vocab_id": "v_1505"
     }
    ],
    "grammar_ids": [
     "g_129"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": "A",
    "ko": "네. 모자도 쓰고 장갑도 낄게요.",
    "zh": "好，我也會戴帽子和手套。",
    "target_words": [
     {
      "surface": "네",
      "lemma": "네",
      "vocab_id": "v_1007"
     },
     {
      "surface": "모자도",
      "lemma": "모자",
      "vocab_id": "v_1493"
     },
     {
      "surface": "쓰고",
      "lemma": "쓰다",
      "vocab_id": "v_1507"
     },
     {
      "surface": "장갑도",
      "lemma": "장갑",
      "vocab_id": "v_1497"
     },
     {
      "surface": "낄게요",
      "lemma": "끼다",
      "vocab_id": "v_1508"
     }
    ],
    "grammar_ids": [
     "g_129"
    ]
   },
   {
    "sentence_index": 6,
    "speaker": "B",
    "ko": "아, 지갑하고 안경도 잊지 마세요!",
    "zh": "啊，別忘了錢包和眼鏡喔！",
    "target_words": [
     {
      "surface": "지갑하고",
      "lemma": "지갑",
      "vocab_id": "v_1498"
     },
     {
      "surface": "안경도",
      "lemma": "안경",
      "vocab_id": "v_1494"
     },
     {
      "surface": "잊지",
      "lemma": "잊다",
      "vocab_id": "new_03"
     }
    ],
    "grammar_ids": [
     "g_130"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 2,
    "word": "파티",
    "pos": "名詞",
    "hanja": null,
    "meaning_zh": "派對"
   },
   {
    "id": "new_02",
    "level": 2,
    "word": "멋있다",
    "pos": "形容詞",
    "hanja": null,
    "meaning_zh": "好看、帥氣、很棒"
   },
   {
    "id": "new_03",
    "level": 2,
    "word": "잊다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "忘記"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_129",
    "pattern": "穿戴動詞：입다／신다／쓰다／끼다／차다",
    "meaning": "韓文的「穿、戴」依部位用不同動詞",
    "explanation": "中文都說「穿」「戴」，韓文要分清楚：衣服褲子用 입다（옷을 입다），鞋襪用 신다（구두를 신다），帽子眼鏡用 쓰다（모자를 쓰다），戒指手套用 끼다（반지를 끼다），手錶用 차다（시계를 차다）。脫下來大多用 벗다，眼鏡、戒指則用 빼다。",
    "extra_example_ko": "추워요. 패딩을 입고 장갑을 끼세요.",
    "extra_example_zh": "好冷，穿上羽絨外套、戴上手套吧。"
   },
   {
    "grammar_id": "g_130",
    "pattern": "動詞語幹 + -지 마세요",
    "meaning": "請不要…",
    "explanation": "禮貌地請對方不要做某事。不管有沒有收音都接 -지 마세요：잊다 → 잊지 마세요（別忘了）、가다 → 가지 마세요（不要去）。和 -(으)세요（請做…）正好相反。",
    "extra_example_ko": "여기에서 신발을 신지 마세요.",
    "extra_example_zh": "請不要在這裡穿鞋。"
   }
  ]
 },
 {
  "article_id": "art_116",
  "level": 1,
  "topic": "顏色與外觀形容詞",
  "title_ko": "어떤 가방이 좋아요?",
  "title_zh": "哪個包包好？",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "A",
    "ko": "이 가방 어때요? 색깔이 예뻐요.",
    "zh": "這個包包怎麼樣？顏色很漂亮。",
    "target_words": [
     {
      "surface": "이",
      "lemma": "이",
      "vocab_id": "v_1226"
     },
     {
      "surface": "가방",
      "lemma": "가방",
      "vocab_id": "v_1146"
     },
     {
      "surface": "색깔이",
      "lemma": "색깔",
      "vocab_id": "v_1511"
     },
     {
      "surface": "예뻐요",
      "lemma": "예쁘다",
      "vocab_id": "v_1533"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": "B",
    "ko": "빨간색은 좀 밝아요. 검은색은 없어요?",
    "zh": "紅色有點太亮了。沒有黑色的嗎？",
    "target_words": [
     {
      "surface": "빨간색은",
      "lemma": "빨간색",
      "vocab_id": "v_1512"
     },
     {
      "surface": "좀",
      "lemma": "좀",
      "vocab_id": "v_3110"
     },
     {
      "surface": "밝아요",
      "lemma": "밝다",
      "vocab_id": "v_1539"
     },
     {
      "surface": "검은색은",
      "lemma": "검은색",
      "vocab_id": "v_1516"
     },
     {
      "surface": "없어요",
      "lemma": "없다",
      "vocab_id": "v_1063"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 3,
    "speaker": "A",
    "ko": "검은색은 너무 커요. 이 하얀 가방은 작고 귀여워요.",
    "zh": "黑色的太大了。這個白色包包小小的很可愛。",
    "target_words": [
     {
      "surface": "검은색은",
      "lemma": "검은색",
      "vocab_id": "v_1516"
     },
     {
      "surface": "너무",
      "lemma": "너무",
      "vocab_id": "v_1403"
     },
     {
      "surface": "커요",
      "lemma": "크다",
      "vocab_id": "v_1529"
     },
     {
      "surface": "이",
      "lemma": "이",
      "vocab_id": "v_1226"
     },
     {
      "surface": "하얀",
      "lemma": "하얗다",
      "vocab_id": "v_1528"
     },
     {
      "surface": "가방은",
      "lemma": "가방",
      "vocab_id": "v_1146"
     },
     {
      "surface": "작고",
      "lemma": "작다",
      "vocab_id": "v_1530"
     },
     {
      "surface": "귀여워요",
      "lemma": "귀엽다",
      "vocab_id": "v_1534"
     }
    ],
    "grammar_ids": [
     "g_131",
     "g_132"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": "B",
    "ko": "그런데 흰색은 금방 더러워져요.",
    "zh": "可是白色很快就會髒。",
    "target_words": [
     {
      "surface": "그런데",
      "lemma": "그런데",
      "vocab_id": "v_1841"
     },
     {
      "surface": "흰색은",
      "lemma": "흰색",
      "vocab_id": "v_1517"
     },
     {
      "surface": "금방",
      "lemma": "금방",
      "vocab_id": "new_01"
     },
     {
      "surface": "더러워져요",
      "lemma": "더러워지다",
      "vocab_id": "new_02"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": "A",
    "ko": "그럼 이 갈색 가방은요? 모양도 둥글고 예뻐요.",
    "zh": "那這個咖啡色的包包呢？形狀圓圓的也很漂亮。",
    "target_words": [
     {
      "surface": "그럼",
      "lemma": "그럼",
      "vocab_id": "v_1843"
     },
     {
      "surface": "이",
      "lemma": "이",
      "vocab_id": "v_1226"
     },
     {
      "surface": "갈색",
      "lemma": "갈색",
      "vocab_id": "v_1521"
     },
     {
      "surface": "가방은요",
      "lemma": "가방",
      "vocab_id": "v_1146"
     },
     {
      "surface": "모양도",
      "lemma": "모양",
      "vocab_id": "v_1542"
     },
     {
      "surface": "둥글고",
      "lemma": "둥글다",
      "vocab_id": "v_1543"
     },
     {
      "surface": "예뻐요",
      "lemma": "예쁘다",
      "vocab_id": "v_1533"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": "B",
    "ko": "좋아요! 그 가방이 제일 잘 어울려요.",
    "zh": "好！那個包包最適合你。",
    "target_words": [
     {
      "surface": "좋아요",
      "lemma": "좋다",
      "vocab_id": "v_1783"
     },
     {
      "surface": "그",
      "lemma": "그",
      "vocab_id": "v_1227"
     },
     {
      "surface": "가방이",
      "lemma": "가방",
      "vocab_id": "v_1146"
     },
     {
      "surface": "어울려요",
      "lemma": "어울리다",
      "vocab_id": "new_03"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 2,
    "word": "금방",
    "pos": "副詞",
    "hanja": null,
    "meaning_zh": "馬上、很快"
   },
   {
    "id": "new_02",
    "level": 2,
    "word": "더러워지다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "變髒"
   },
   {
    "id": "new_03",
    "level": 2,
    "word": "어울리다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "適合、相配"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_131",
    "pattern": "ㅂ 不規則：形容詞語幹 ㅂ → 우 + -어요",
    "meaning": "귀엽다 → 귀여워요、덥다 → 더워요",
    "explanation": "很多形容詞的語幹最後是 ㅂ，接 -아요/어요 或 -(으)ㄴ 時，ㅂ 會變成 우：귀엽다 → 귀여워요、춥다 → 추워요、두껍다 → 두꺼운 책。不過 좁다、입다 等少數字是規則變化（좁아요、입어요）。",
    "extra_example_ko": "오늘은 날씨가 너무 더워요.",
    "extra_example_zh": "今天天氣太熱了。"
   },
   {
    "grammar_id": "g_132",
    "pattern": "ㅎ 不規則：顏色形容詞 하얗다／빨갛다…",
    "meaning": "하얗다 → 하얀、하얘요",
    "explanation": "顏色形容詞（하얗다、빨갛다、노랗다、파랗다、까맣다）的 ㅎ 會脫落。修飾名詞時去掉 ㅎ 加 ㄴ：하얀 가방、빨간 사과；說「…的顏色」時變成 -애요：하얘요、빨개요、노래요。名詞「흰색、빨간색」則是顏色的名稱。",
    "extra_example_ko": "빨간 사과가 정말 빨개요.",
    "extra_example_zh": "紅蘋果真的好紅。"
   }
  ]
 },
 {
  "article_id": "art_117",
  "level": 1,
  "topic": "四季與基礎天氣",
  "title_ko": "한국의 사계절",
  "title_zh": "韓國的四季",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": null,
    "ko": "한국에는 계절이 네 개 있어요. 봄, 여름, 가을, 겨울이에요.",
    "zh": "韓國有四個季節：春、夏、秋、冬。",
    "target_words": [
     {
      "surface": "한국에는",
      "lemma": "한국",
      "vocab_id": "v_1018"
     },
     {
      "surface": "계절이",
      "lemma": "계절",
      "vocab_id": "v_1545"
     },
     {
      "surface": "네",
      "lemma": "넷",
      "vocab_id": "v_1106"
     },
     {
      "surface": "개",
      "lemma": "개",
      "vocab_id": "v_1455"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     },
     {
      "surface": "봄",
      "lemma": "봄",
      "vocab_id": "v_1546"
     },
     {
      "surface": "여름",
      "lemma": "여름",
      "vocab_id": "v_1547"
     },
     {
      "surface": "가을",
      "lemma": "가을",
      "vocab_id": "v_1548"
     },
     {
      "surface": "겨울이에요",
      "lemma": "겨울",
      "vocab_id": "v_1549"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": null,
    "ko": "봄에는 날씨가 따뜻하고 꽃이 많이 피어요.",
    "zh": "春天天氣溫暖，開很多花。",
    "target_words": [
     {
      "surface": "봄에는",
      "lemma": "봄",
      "vocab_id": "v_1546"
     },
     {
      "surface": "날씨가",
      "lemma": "날씨",
      "vocab_id": "v_1550"
     },
     {
      "surface": "따뜻하고",
      "lemma": "따뜻하다",
      "vocab_id": "v_1322"
     },
     {
      "surface": "꽃이",
      "lemma": "꽃",
      "vocab_id": "v_1568"
     },
     {
      "surface": "많이",
      "lemma": "많이",
      "vocab_id": "v_1386"
     },
     {
      "surface": "피어요",
      "lemma": "피다",
      "vocab_id": "new_01"
     }
    ],
    "grammar_ids": [
     "g_133"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": null,
    "ko": "여름은 아주 더워요. 그래서 선풍기하고 에어컨을 켜요.",
    "zh": "夏天很熱，所以會開電風扇和冷氣。",
    "target_words": [
     {
      "surface": "여름은",
      "lemma": "여름",
      "vocab_id": "v_1547"
     },
     {
      "surface": "아주",
      "lemma": "아주",
      "vocab_id": "v_3103"
     },
     {
      "surface": "더워요",
      "lemma": "덥다",
      "vocab_id": "v_1563"
     },
     {
      "surface": "그래서",
      "lemma": "그래서",
      "vocab_id": "v_1840"
     },
     {
      "surface": "선풍기하고",
      "lemma": "선풍기",
      "vocab_id": "v_1576"
     },
     {
      "surface": "에어컨을",
      "lemma": "에어컨",
      "vocab_id": "v_1194"
     },
     {
      "surface": "켜요",
      "lemma": "켜다",
      "vocab_id": "v_1199"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": null,
    "ko": "가을에는 하늘이 맑고 단풍이 아름다워요.",
    "zh": "秋天天空晴朗，楓葉很美。",
    "target_words": [
     {
      "surface": "가을에는",
      "lemma": "가을",
      "vocab_id": "v_1548"
     },
     {
      "surface": "하늘이",
      "lemma": "하늘",
      "vocab_id": "v_1555"
     },
     {
      "surface": "맑고",
      "lemma": "맑다",
      "vocab_id": "v_1559"
     },
     {
      "surface": "단풍이",
      "lemma": "단풍",
      "vocab_id": "v_1569"
     },
     {
      "surface": "아름다워요",
      "lemma": "아름답다",
      "vocab_id": "new_03"
     }
    ],
    "grammar_ids": [
     "g_133"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": null,
    "ko": "겨울은 정말 추워요. 그래서 코트하고 장갑이 필요해요.",
    "zh": "冬天真的很冷，所以需要大衣和手套。",
    "target_words": [
     {
      "surface": "겨울은",
      "lemma": "겨울",
      "vocab_id": "v_1549"
     },
     {
      "surface": "정말",
      "lemma": "정말",
      "vocab_id": "v_3106"
     },
     {
      "surface": "추워요",
      "lemma": "춥다",
      "vocab_id": "v_1562"
     },
     {
      "surface": "그래서",
      "lemma": "그래서",
      "vocab_id": "v_1840"
     },
     {
      "surface": "코트하고",
      "lemma": "코트",
      "vocab_id": "v_1483"
     },
     {
      "surface": "장갑이",
      "lemma": "장갑",
      "vocab_id": "v_1497"
     },
     {
      "surface": "필요해요",
      "lemma": "필요하다",
      "vocab_id": "v_1470"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": null,
    "ko": "저는 바람이 시원한 가을을 제일 좋아해요.",
    "zh": "我最喜歡風很涼爽的秋天。",
    "target_words": [
     {
      "surface": "저는",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "바람이",
      "lemma": "바람",
      "vocab_id": "v_1553"
     },
     {
      "surface": "시원한",
      "lemma": "시원하다",
      "vocab_id": "v_1325"
     },
     {
      "surface": "가을을",
      "lemma": "가을",
      "vocab_id": "v_1548"
     },
     {
      "surface": "제일",
      "lemma": "제일",
      "vocab_id": "new_02"
     },
     {
      "surface": "좋아해요",
      "lemma": "좋아하다",
      "vocab_id": "v_1602"
     }
    ],
    "grammar_ids": [
     "g_134"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 2,
    "word": "피다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "（花）開"
   },
   {
    "id": "new_02",
    "level": 2,
    "word": "제일",
    "pos": "副詞",
    "hanja": "第一",
    "meaning_zh": "最、第一"
   },
   {
    "id": "new_03",
    "level": 2,
    "word": "아름답다",
    "pos": "形容詞",
    "hanja": null,
    "meaning_zh": "美麗、美"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_133",
    "pattern": "時間名詞 + 에는",
    "meaning": "在…的時候（對比不同時間）",
    "explanation": "-에（在…時）加上主題助詞 -는，變成 -에는，用來對比不同的時間：봄에는 따뜻하고, 겨울에는 추워요（春天溫暖，冬天寒冷）。介紹季節、平日／週末的差別時很常用。",
    "extra_example_ko": "평일에는 바쁘고 주말에는 한가해요.",
    "extra_example_zh": "平日很忙，週末很閒。"
   },
   {
    "grammar_id": "g_134",
    "pattern": "제일 + 形容詞／動詞",
    "meaning": "最…",
    "explanation": "제일 放在形容詞或動詞前面表示「最」：제일 좋아해요（最喜歡）、제일 커요（最大）。口語也常說 가장，意思一樣、比較書面。",
    "extra_example_ko": "저는 여름을 제일 싫어해요.",
    "extra_example_zh": "我最討厭夏天。"
   }
  ]
 },
 {
  "article_id": "art_118",
  "level": 1,
  "topic": "週末休閒與基本興趣",
  "title_ko": "취미가 뭐예요?",
  "title_zh": "你的興趣是什麼？",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "A",
    "ko": "취미가 뭐예요?",
    "zh": "你的興趣是什麼？",
    "target_words": [
     {
      "surface": "취미가",
      "lemma": "취미",
      "vocab_id": "v_1579"
     },
     {
      "surface": "뭐예요",
      "lemma": "무엇",
      "vocab_id": "v_1013"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": "B",
    "ko": "저는 영화하고 드라마를 좋아해요.",
    "zh": "我喜歡電影和連續劇。",
    "target_words": [
     {
      "surface": "저는",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "영화하고",
      "lemma": "영화",
      "vocab_id": "v_1580"
     },
     {
      "surface": "드라마를",
      "lemma": "드라마",
      "vocab_id": "v_1594"
     },
     {
      "surface": "좋아해요",
      "lemma": "좋아하다",
      "vocab_id": "v_1602"
     }
    ],
    "grammar_ids": [
     "g_135"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": "B",
    "ko": "주말에는 보통 혼자 영화관에서 영화를 봐요.",
    "zh": "週末我通常一個人去電影院看電影。",
    "target_words": [
     {
      "surface": "주말에는",
      "lemma": "주말",
      "vocab_id": "v_1095"
     },
     {
      "surface": "보통",
      "lemma": "보통",
      "vocab_id": "v_1132"
     },
     {
      "surface": "혼자",
      "lemma": "혼자",
      "vocab_id": "v_1608"
     },
     {
      "surface": "영화관에서",
      "lemma": "영화관",
      "vocab_id": "new_01"
     },
     {
      "surface": "영화를",
      "lemma": "영화",
      "vocab_id": "v_1580"
     },
     {
      "surface": "봐요",
      "lemma": "보다",
      "vocab_id": "v_1753"
     }
    ],
    "grammar_ids": [
     "g_136"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": "A",
    "ko": "와, 저도 영화를 좋아해요! 저는 노래방에도 자주 가요.",
    "zh": "哇，我也喜歡電影！我也常去 KTV。",
    "target_words": [
     {
      "surface": "저도",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "영화를",
      "lemma": "영화",
      "vocab_id": "v_1580"
     },
     {
      "surface": "좋아해요",
      "lemma": "좋아하다",
      "vocab_id": "v_1602"
     },
     {
      "surface": "저는",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "노래방에도",
      "lemma": "노래방",
      "vocab_id": "v_1584"
     },
     {
      "surface": "자주",
      "lemma": "자주",
      "vocab_id": "v_1611"
     },
     {
      "surface": "가요",
      "lemma": "가다",
      "vocab_id": "v_1751"
     }
    ],
    "grammar_ids": [
     "g_135",
     "g_136"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": "B",
    "ko": "노래를 잘 불러요? 저는 노래 실력이 없어요.",
    "zh": "你很會唱歌嗎？我唱歌不行。",
    "target_words": [
     {
      "surface": "노래를",
      "lemma": "노래",
      "vocab_id": "v_1582"
     },
     {
      "surface": "불러요",
      "lemma": "부르다",
      "vocab_id": "v_1583"
     },
     {
      "surface": "저는",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "노래",
      "lemma": "노래",
      "vocab_id": "v_1582"
     },
     {
      "surface": "실력이",
      "lemma": "실력",
      "vocab_id": "new_02"
     },
     {
      "surface": "없어요",
      "lemma": "없다",
      "vocab_id": "v_1063"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": "A",
    "ko": "괜찮아요. 다음 주 토요일에 같이 연습해요!",
    "zh": "沒關係，下週六一起練習吧！",
    "target_words": [
     {
      "surface": "괜찮아요",
      "lemma": "괜찮다",
      "vocab_id": "v_1006"
     },
     {
      "surface": "다음",
      "lemma": "다음",
      "vocab_id": "v_1827"
     },
     {
      "surface": "주",
      "lemma": "주",
      "vocab_id": "v_1096"
     },
     {
      "surface": "토요일에",
      "lemma": "토요일",
      "vocab_id": "v_1093"
     },
     {
      "surface": "같이",
      "lemma": "같이",
      "vocab_id": "v_1064"
     },
     {
      "surface": "연습해요",
      "lemma": "연습하다",
      "vocab_id": "new_03"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 2,
    "word": "영화관",
    "pos": "名詞",
    "hanja": "映畫館",
    "meaning_zh": "電影院"
   },
   {
    "id": "new_02",
    "level": 2,
    "word": "실력",
    "pos": "名詞",
    "hanja": "實力",
    "meaning_zh": "實力、能力"
   },
   {
    "id": "new_03",
    "level": 2,
    "word": "연습하다",
    "pos": "動詞",
    "hanja": "練習",
    "meaning_zh": "練習"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_135",
    "pattern": "名詞 + 을/를 좋아하다",
    "meaning": "喜歡…",
    "explanation": "韓文的「喜歡」是動詞 좋아하다，喜歡的對象要加受詞助詞 -을/를：영화를 좋아해요、드라마를 좋아해요。注意不要和形容詞 좋다（好）混淆：영화가 좋아요 也可以說「喜歡電影」，但助詞是 -이/가。",
    "extra_example_ko": "저는 한국 음식을 정말 좋아해요.",
    "extra_example_zh": "我真的很喜歡韓國料理。"
   },
   {
    "grammar_id": "g_136",
    "pattern": "頻率副詞：자주／가끔／보통",
    "meaning": "常常／偶爾／通常",
    "explanation": "說明做某件事的頻率，副詞放在動詞前面（中間可以有受詞）：자주 가요（常去）、가끔 노래방에 가요（偶爾去 KTV）、보통 혼자 봐요（通常一個人看）。頻率從高到低：항상（總是）> 자주 > 보통 > 가끔 > 전혀 안（完全不）。",
    "extra_example_ko": "저는 가끔 혼자 영화를 봐요.",
    "extra_example_zh": "我偶爾一個人看電影。"
   }
  ]
 },
 {
  "article_id": "art_119",
  "level": 1,
  "topic": "基礎球類與常見運動",
  "title_ko": "나는 운동이 좋아요",
  "title_zh": "我愛運動",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": null,
    "ko": "저는 운동을 아주 좋아해요.",
    "zh": "我非常喜歡運動。",
    "target_words": [
     {
      "surface": "저는",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "운동을",
      "lemma": "운동",
      "vocab_id": "v_1613"
     },
     {
      "surface": "아주",
      "lemma": "아주",
      "vocab_id": "v_3103"
     },
     {
      "surface": "좋아해요",
      "lemma": "좋아하다",
      "vocab_id": "v_1602"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": null,
    "ko": "평일에는 회사 근처 헬스장에서 운동해요.",
    "zh": "平日在公司附近的健身房運動。",
    "target_words": [
     {
      "surface": "평일에는",
      "lemma": "평일",
      "vocab_id": "v_1606"
     },
     {
      "surface": "회사",
      "lemma": "회사",
      "vocab_id": "v_1033"
     },
     {
      "surface": "근처",
      "lemma": "근처",
      "vocab_id": "v_1218"
     },
     {
      "surface": "헬스장에서",
      "lemma": "헬스장",
      "vocab_id": "v_1644"
     },
     {
      "surface": "운동해요",
      "lemma": "운동하다",
      "vocab_id": "v_1614"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 3,
    "speaker": null,
    "ko": "주말에는 친구들하고 공원에서 축구를 해요.",
    "zh": "週末和朋友們在公園踢足球。",
    "target_words": [
     {
      "surface": "주말에는",
      "lemma": "주말",
      "vocab_id": "v_1095"
     },
     {
      "surface": "친구들하고",
      "lemma": "친구",
      "vocab_id": "v_1056"
     },
     {
      "surface": "공원에서",
      "lemma": "공원",
      "vocab_id": "v_1279"
     },
     {
      "surface": "축구를",
      "lemma": "축구",
      "vocab_id": "v_1615"
     },
     {
      "surface": "해요",
      "lemma": "하다",
      "vocab_id": "v_1755"
     }
    ],
    "grammar_ids": [
     "g_137"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": null,
    "ko": "우리 팀은 축구를 잘해요. 지난 경기에서 삼 대 일로 이겼어요.",
    "zh": "我們隊足球踢得很好，上一場比賽以三比一贏了。",
    "target_words": [
     {
      "surface": "우리",
      "lemma": "우리",
      "vocab_id": "v_1059"
     },
     {
      "surface": "팀은",
      "lemma": "팀",
      "vocab_id": "v_1634"
     },
     {
      "surface": "축구를",
      "lemma": "축구",
      "vocab_id": "v_1615"
     },
     {
      "surface": "잘해요",
      "lemma": "잘하다",
      "vocab_id": "v_1645"
     },
     {
      "surface": "지난",
      "lemma": "지난",
      "vocab_id": "v_1828"
     },
     {
      "surface": "경기에서",
      "lemma": "경기",
      "vocab_id": "v_1632"
     },
     {
      "surface": "삼",
      "lemma": "삼",
      "vocab_id": "v_1072"
     },
     {
      "surface": "대",
      "lemma": "대",
      "vocab_id": "new_01"
     },
     {
      "surface": "일로",
      "lemma": "일",
      "vocab_id": "v_1070"
     },
     {
      "surface": "이겼어요",
      "lemma": "이기다",
      "vocab_id": "v_1639"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": null,
    "ko": "여름에는 수영장에서 수영을 하고, 겨울에는 스키를 타요.",
    "zh": "夏天在游泳池游泳，冬天去滑雪。",
    "target_words": [
     {
      "surface": "여름에는",
      "lemma": "여름",
      "vocab_id": "v_1547"
     },
     {
      "surface": "수영장에서",
      "lemma": "수영장",
      "vocab_id": "v_1624"
     },
     {
      "surface": "수영을",
      "lemma": "수영",
      "vocab_id": "v_1623"
     },
     {
      "surface": "하고",
      "lemma": "하다",
      "vocab_id": "v_1755"
     },
     {
      "surface": "겨울에는",
      "lemma": "겨울",
      "vocab_id": "v_1549"
     },
     {
      "surface": "스키를",
      "lemma": "스키",
      "vocab_id": "v_1629"
     },
     {
      "surface": "타요",
      "lemma": "타다",
      "vocab_id": "v_1255"
     }
    ],
    "grammar_ids": [
     "g_137"
    ]
   },
   {
    "sentence_index": 6,
    "speaker": null,
    "ko": "운동을 하면 스트레스가 풀려요.",
    "zh": "一運動，壓力就消除了。",
    "target_words": [
     {
      "surface": "운동을",
      "lemma": "운동",
      "vocab_id": "v_1613"
     },
     {
      "surface": "하면",
      "lemma": "하다",
      "vocab_id": "v_1755"
     },
     {
      "surface": "스트레스가",
      "lemma": "스트레스",
      "vocab_id": "new_02"
     },
     {
      "surface": "풀려요",
      "lemma": "풀리다",
      "vocab_id": "new_03"
     }
    ],
    "grammar_ids": [
     "g_138",
     "g_137"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 2,
    "word": "대",
    "pos": "名詞（依存）",
    "hanja": "對",
    "meaning_zh": "比（比分：삼 대 일＝三比一）"
   },
   {
    "id": "new_02",
    "level": 2,
    "word": "스트레스",
    "pos": "名詞",
    "hanja": null,
    "meaning_zh": "壓力"
   },
   {
    "id": "new_03",
    "level": 2,
    "word": "풀리다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "（壓力、疲勞）消除、解開"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_137",
    "pattern": "運動名稱 + 을/를 하다（球類也可用 치다／차다，滑雪用 타다）",
    "meaning": "做（某種運動）",
    "explanation": "大部分運動都用「名詞＋을/를 하다」：축구를 해요、수영을 해요、요가를 해요。有些運動有專用動詞：網球、桌球、高爾夫用 치다（테니스를 쳐요），踢球用 차다（공을 차요），滑雪、腳踏車用 타다（스키를 타요）。",
    "extra_example_ko": "저는 주말마다 테니스를 쳐요.",
    "extra_example_zh": "我每個週末都打網球。"
   },
   {
    "grammar_id": "g_138",
    "pattern": "動詞／形容詞語幹 + -(으)면",
    "meaning": "如果…就…、一…就…",
    "explanation": "表示條件。語幹沒有收音或收音是 ㄹ 接 -면（하다 → 하면、놀다 → 놀면），有收音接 -으면（먹다 → 먹으면）。後半句說結果：운동을 하면 스트레스가 풀려요（一運動壓力就消除了）。",
    "extra_example_ko": "비가 오면 집에서 영화를 봐요.",
    "extra_example_zh": "如果下雨，就在家看電影。"
   }
  ]
 },
 {
  "article_id": "art_120",
  "level": 1,
  "topic": "身體部位與基礎外觀",
  "title_ko": "어디가 아파요?",
  "title_zh": "哪裡不舒服？",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "A",
    "ko": "괜찮아요? 어디가 아파요?",
    "zh": "你還好嗎？哪裡不舒服？",
    "target_words": [
     {
      "surface": "괜찮아요",
      "lemma": "괜찮다",
      "vocab_id": "v_1006"
     },
     {
      "surface": "어디가",
      "lemma": "어디",
      "vocab_id": "v_1225"
     },
     {
      "surface": "아파요",
      "lemma": "아프다",
      "vocab_id": "v_1673"
     }
    ],
    "grammar_ids": [
     "g_139",
     "g_140"
    ]
   },
   {
    "sentence_index": 2,
    "speaker": "B",
    "ko": "머리가 아프고 목도 아파요.",
    "zh": "頭痛，喉嚨也痛。",
    "target_words": [
     {
      "surface": "머리가",
      "lemma": "머리",
      "vocab_id": "v_1648"
     },
     {
      "surface": "아프고",
      "lemma": "아프다",
      "vocab_id": "v_1673"
     },
     {
      "surface": "목도",
      "lemma": "목",
      "vocab_id": "v_1655"
     },
     {
      "surface": "아파요",
      "lemma": "아프다",
      "vocab_id": "v_1673"
     }
    ],
    "grammar_ids": [
     "g_139",
     "g_140"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": "A",
    "ko": "열도 있어요?",
    "zh": "也有發燒嗎？",
    "target_words": [
     {
      "surface": "열도",
      "lemma": "열",
      "vocab_id": "new_01"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": "B",
    "ko": "네, 조금 있어요. 그리고 어깨하고 허리도 아파요.",
    "zh": "有，一點點。還有肩膀和腰也痛。",
    "target_words": [
     {
      "surface": "네",
      "lemma": "네",
      "vocab_id": "v_1007"
     },
     {
      "surface": "조금",
      "lemma": "조금",
      "vocab_id": "v_1404"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     },
     {
      "surface": "그리고",
      "lemma": "그리고",
      "vocab_id": "v_1839"
     },
     {
      "surface": "어깨하고",
      "lemma": "어깨",
      "vocab_id": "v_1656"
     },
     {
      "surface": "허리도",
      "lemma": "허리",
      "vocab_id": "v_1662"
     },
     {
      "surface": "아파요",
      "lemma": "아프다",
      "vocab_id": "v_1673"
     }
    ],
    "grammar_ids": [
     "g_139"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": "A",
    "ko": "감기예요. 따뜻한 물을 많이 마시고 푹 자요.",
    "zh": "是感冒。多喝溫水，好好睡一覺吧。",
    "target_words": [
     {
      "surface": "감기예요",
      "lemma": "감기",
      "vocab_id": "new_02"
     },
     {
      "surface": "따뜻한",
      "lemma": "따뜻하다",
      "vocab_id": "v_1322"
     },
     {
      "surface": "물을",
      "lemma": "물",
      "vocab_id": "v_1308"
     },
     {
      "surface": "많이",
      "lemma": "많이",
      "vocab_id": "v_1386"
     },
     {
      "surface": "마시고",
      "lemma": "마시다",
      "vocab_id": "v_1750"
     },
     {
      "surface": "푹",
      "lemma": "푹",
      "vocab_id": "new_03"
     },
     {
      "surface": "자요",
      "lemma": "자다",
      "vocab_id": "v_1126"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": "B",
    "ko": "고마워요. 일찍 집에 가요.",
    "zh": "謝謝，我早點回家。",
    "target_words": [
     {
      "surface": "고마워요",
      "lemma": "고맙다",
      "vocab_id": "v_1004"
     },
     {
      "surface": "일찍",
      "lemma": "일찍",
      "vocab_id": "v_1134"
     },
     {
      "surface": "집에",
      "lemma": "집",
      "vocab_id": "v_1171"
     },
     {
      "surface": "가요",
      "lemma": "가다",
      "vocab_id": "v_1751"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 2,
    "word": "열",
    "pos": "名詞",
    "hanja": "熱",
    "meaning_zh": "發燒、熱度"
   },
   {
    "id": "new_02",
    "level": 2,
    "word": "감기",
    "pos": "名詞",
    "hanja": "感氣",
    "meaning_zh": "感冒"
   },
   {
    "id": "new_03",
    "level": 2,
    "word": "푹",
    "pos": "副詞",
    "hanja": null,
    "meaning_zh": "（睡、休息）得很好、充分地"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_139",
    "pattern": "身體部位 + 이/가 아프다",
    "meaning": "（某個部位）痛",
    "explanation": "說哪裡痛：머리가 아파요（頭痛）、배가 아파요（肚子痛）。問別人哪裡不舒服說「어디가 아파요?」。兩個部位都痛可以用 -고 連接，第二個部位加 -도（也）：머리가 아프고 목도 아파요。",
    "extra_example_ko": "어제부터 배가 아파요.",
    "extra_example_zh": "從昨天開始肚子痛。"
   },
   {
    "grammar_id": "g_140",
    "pattern": "ㅡ 脫落：아프다 → 아파요",
    "meaning": "語幹最後是 ㅡ 的字，ㅡ 會消失",
    "explanation": "語幹以 ㅡ 結尾的字，接 -아요/어요 時 ㅡ 會掉：아프다 → 아파요、바쁘다 → 바빠요、크다 → 커요、예쁘다 → 예뻐요。要接 -아 還是 -어，看 ㅡ 前面那個字的母音（아 → 아파요、크 前面沒有字 → 커요）。",
    "extra_example_ko": "요즘 너무 바빠요.",
    "extra_example_zh": "最近太忙了。"
   }
  ]
 },
 {
  "article_id": "art_121",
  "level": 1,
  "topic": "基礎情緒與心理狀態",
  "title_ko": "요즘 기분이 어때요?",
  "title_zh": "最近心情怎麼樣？",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "A",
    "ko": "요즘 기분이 어때요?",
    "zh": "最近心情怎麼樣？",
    "target_words": [
     {
      "surface": "요즘",
      "lemma": "요즘",
      "vocab_id": "v_1833"
     },
     {
      "surface": "기분이",
      "lemma": "기분",
      "vocab_id": "v_1681"
     }
    ],
    "grammar_ids": [
     "g_142"
    ]
   },
   {
    "sentence_index": 2,
    "speaker": "B",
    "ko": "회사가 바빠서 너무 피곤해요.",
    "zh": "公司很忙，所以好累。",
    "target_words": [
     {
      "surface": "회사가",
      "lemma": "회사",
      "vocab_id": "v_1033"
     },
     {
      "surface": "바빠서",
      "lemma": "바쁘다",
      "vocab_id": "v_1690"
     },
     {
      "surface": "너무",
      "lemma": "너무",
      "vocab_id": "v_1403"
     },
     {
      "surface": "피곤해요",
      "lemma": "피곤하다",
      "vocab_id": "v_1688"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 3,
    "speaker": "A",
    "ko": "힘들겠어요. 주말에는 뭐 해요?",
    "zh": "一定很辛苦吧。週末都做什麼？",
    "target_words": [
     {
      "surface": "힘들겠어요",
      "lemma": "힘들다",
      "vocab_id": "v_1689"
     },
     {
      "surface": "주말에는",
      "lemma": "주말",
      "vocab_id": "v_1095"
     },
     {
      "surface": "뭐",
      "lemma": "무엇",
      "vocab_id": "v_1013"
     },
     {
      "surface": "해요",
      "lemma": "하다",
      "vocab_id": "v_1755"
     }
    ],
    "grammar_ids": [
     "g_141"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": "B",
    "ko": "집에서 혼자 쉬어요. 그런데 좀 심심해요.",
    "zh": "一個人在家休息，不過有點無聊。",
    "target_words": [
     {
      "surface": "집에서",
      "lemma": "집",
      "vocab_id": "v_1171"
     },
     {
      "surface": "혼자",
      "lemma": "혼자",
      "vocab_id": "v_1608"
     },
     {
      "surface": "쉬어요",
      "lemma": "쉬다",
      "vocab_id": "new_01"
     },
     {
      "surface": "그런데",
      "lemma": "그런데",
      "vocab_id": "v_1841"
     },
     {
      "surface": "좀",
      "lemma": "좀",
      "vocab_id": "v_3110"
     },
     {
      "surface": "심심해요",
      "lemma": "심심하다",
      "vocab_id": "v_1691"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": "A",
    "ko": "그럼 같이 영화 봐요! 재미있는 코미디 영화가 있어요.",
    "zh": "那一起看電影吧！有一部很好笑的喜劇片。",
    "target_words": [
     {
      "surface": "그럼",
      "lemma": "그럼",
      "vocab_id": "v_1843"
     },
     {
      "surface": "같이",
      "lemma": "같이",
      "vocab_id": "v_1064"
     },
     {
      "surface": "영화",
      "lemma": "영화",
      "vocab_id": "v_1580"
     },
     {
      "surface": "봐요",
      "lemma": "보다",
      "vocab_id": "v_1753"
     },
     {
      "surface": "재미있는",
      "lemma": "재미있다",
      "vocab_id": "v_1600"
     },
     {
      "surface": "코미디",
      "lemma": "코미디",
      "vocab_id": "new_02"
     },
     {
      "surface": "영화가",
      "lemma": "영화",
      "vocab_id": "v_1580"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": "B",
    "ko": "좋아요! 많이 웃으면 기분이 좋아져요.",
    "zh": "好啊！多笑一笑心情就會變好。",
    "target_words": [
     {
      "surface": "좋아요",
      "lemma": "좋다",
      "vocab_id": "v_1783"
     },
     {
      "surface": "많이",
      "lemma": "많이",
      "vocab_id": "v_1386"
     },
     {
      "surface": "웃으면",
      "lemma": "웃다",
      "vocab_id": "v_1697"
     },
     {
      "surface": "기분이",
      "lemma": "기분",
      "vocab_id": "v_1681"
     },
     {
      "surface": "좋아져요",
      "lemma": "좋아지다",
      "vocab_id": "new_03"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 2,
    "word": "쉬다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "休息"
   },
   {
    "id": "new_02",
    "level": 2,
    "word": "코미디",
    "pos": "名詞",
    "hanja": null,
    "meaning_zh": "喜劇"
   },
   {
    "id": "new_03",
    "level": 2,
    "word": "좋아지다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "變好、好轉"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_141",
    "pattern": "動詞／形容詞語幹 + -겠어요",
    "meaning": "（推測）應該…吧、一定…吧",
    "explanation": "聽到對方的情況後表示推測或同理：힘들겠어요（一定很辛苦吧）、맛있겠어요（看起來很好吃）。不管有沒有收音都接 -겠어요。回應朋友的抱怨或分享時很常用，聽起來很體貼。",
    "extra_example_ko": "와, 그 케이크 정말 맛있겠어요!",
    "extra_example_zh": "哇，那個蛋糕看起來一定很好吃！"
   },
   {
    "grammar_id": "g_142",
    "pattern": "名詞 + 이/가 어때요?",
    "meaning": "…怎麼樣？",
    "explanation": "詢問狀態或意見：기분이 어때요?（心情怎麼樣？）、날씨가 어때요?（天氣怎麼樣？）。也可以用來提議：영화 어때요?（看電影怎麼樣？）。어때요 是 어떻다（怎麼樣）的 -아요/어요 形。",
    "extra_example_ko": "이 옷 색깔이 어때요?",
    "extra_example_zh": "這件衣服的顏色怎麼樣？"
   }
  ]
 },
 {
  "article_id": "art_122",
  "level": 1,
  "topic": "電話聯絡與約定時間",
  "title_ko": "약속 시간 바꾸기",
  "title_zh": "改約會時間",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "A",
    "ko": "여보세요? 지민 씨, 지금 통화 괜찮아요?",
    "zh": "喂？智敏，現在方便講電話嗎？",
    "target_words": [
     {
      "surface": "여보세요",
      "lemma": "여보세요",
      "vocab_id": "v_1732"
     },
     {
      "surface": "지금",
      "lemma": "지금",
      "vocab_id": "v_1822"
     },
     {
      "surface": "통화",
      "lemma": "통화",
      "vocab_id": "v_1733"
     },
     {
      "surface": "괜찮아요",
      "lemma": "괜찮다",
      "vocab_id": "v_1006"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": "B",
    "ko": "네, 괜찮아요. 무슨 일이에요?",
    "zh": "嗯，方便。什麼事？",
    "target_words": [
     {
      "surface": "네",
      "lemma": "네",
      "vocab_id": "v_1007"
     },
     {
      "surface": "괜찮아요",
      "lemma": "괜찮다",
      "vocab_id": "v_1006"
     },
     {
      "surface": "무슨",
      "lemma": "무슨",
      "vocab_id": "v_1747"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 3,
    "speaker": "A",
    "ko": "내일 약속 시간을 바꿀 수 있어요? 회의가 생겼어요.",
    "zh": "明天約的時間可以改嗎？我臨時要開會。",
    "target_words": [
     {
      "surface": "내일",
      "lemma": "내일",
      "vocab_id": "v_1818"
     },
     {
      "surface": "약속",
      "lemma": "약속",
      "vocab_id": "v_1724"
     },
     {
      "surface": "시간을",
      "lemma": "시간",
      "vocab_id": "v_1116"
     },
     {
      "surface": "바꿀",
      "lemma": "바꾸다",
      "vocab_id": "v_1730"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     },
     {
      "surface": "회의가",
      "lemma": "회의",
      "vocab_id": "new_01"
     },
     {
      "surface": "생겼어요",
      "lemma": "생기다",
      "vocab_id": "new_02"
     }
    ],
    "grammar_ids": [
     "g_143"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": "B",
    "ko": "그럼 몇 시에 만날까요?",
    "zh": "那我們幾點見面？",
    "target_words": [
     {
      "surface": "그럼",
      "lemma": "그럼",
      "vocab_id": "v_1843"
     },
     {
      "surface": "몇",
      "lemma": "몇",
      "vocab_id": "v_1101"
     },
     {
      "surface": "시에",
      "lemma": "시",
      "vocab_id": "v_1114"
     },
     {
      "surface": "만날까요",
      "lemma": "만나다",
      "vocab_id": "v_1725"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": "A",
    "ko": "저녁 일곱 시 어때요? 회사 앞에서 기다릴게요.",
    "zh": "晚上七點怎麼樣？我在公司前面等你。",
    "target_words": [
     {
      "surface": "저녁",
      "lemma": "저녁",
      "vocab_id": "v_1120"
     },
     {
      "surface": "일곱",
      "lemma": "일곱",
      "vocab_id": "v_1109"
     },
     {
      "surface": "시",
      "lemma": "시",
      "vocab_id": "v_1114"
     },
     {
      "surface": "회사",
      "lemma": "회사",
      "vocab_id": "v_1033"
     },
     {
      "surface": "앞에서",
      "lemma": "앞",
      "vocab_id": "v_1211"
     },
     {
      "surface": "기다릴게요",
      "lemma": "기다리다",
      "vocab_id": "v_1726"
     }
    ],
    "grammar_ids": [
     "g_144"
    ]
   },
   {
    "sentence_index": 6,
    "speaker": "B",
    "ko": "좋아요. 아마 조금 늦을 거예요. 늦으면 문자 보낼게요.",
    "zh": "好。我可能會晚一點到，晚到的話會傳簡訊給你。",
    "target_words": [
     {
      "surface": "좋아요",
      "lemma": "좋다",
      "vocab_id": "v_1783"
     },
     {
      "surface": "아마",
      "lemma": "아마",
      "vocab_id": "new_03"
     },
     {
      "surface": "조금",
      "lemma": "조금",
      "vocab_id": "v_1404"
     },
     {
      "surface": "늦을",
      "lemma": "늦다",
      "vocab_id": "v_1133"
     },
     {
      "surface": "늦으면",
      "lemma": "늦다",
      "vocab_id": "v_1133"
     },
     {
      "surface": "문자",
      "lemma": "문자",
      "vocab_id": "v_1718"
     },
     {
      "surface": "보낼게요",
      "lemma": "보내다",
      "vocab_id": "v_1720"
     }
    ],
    "grammar_ids": [
     "g_144"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 2,
    "word": "회의",
    "pos": "名詞",
    "hanja": "會議",
    "meaning_zh": "會議、開會"
   },
   {
    "id": "new_02",
    "level": 2,
    "word": "생기다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "發生、出現；有了"
   },
   {
    "id": "new_03",
    "level": 2,
    "word": "아마",
    "pos": "副詞",
    "hanja": null,
    "meaning_zh": "大概、可能"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_143",
    "pattern": "動詞語幹 + -(으)ㄹ 수 있다／없다",
    "meaning": "能…、可以…／不能…",
    "explanation": "表示能力或可能性。語幹沒有收音接 -ㄹ 수 있다（바꾸다 → 바꿀 수 있어요），有收音接 -을 수 있다（먹다 → 먹을 수 있어요）。問「可以…嗎？」就說 -(으)ㄹ 수 있어요?；不行說 -(으)ㄹ 수 없어요。",
    "extra_example_ko": "저는 한국어로 이메일을 쓸 수 있어요.",
    "extra_example_zh": "我可以用韓文寫電子郵件。"
   },
   {
    "grammar_id": "g_144",
    "pattern": "動詞語幹 + -(으)ㄹ게요",
    "meaning": "我會…（向對方保證、說自己要做的事）",
    "explanation": "說話者告訴對方「我會做…」，帶有考慮對方、承諾的感覺：기다릴게요（我會等你）、문자 보낼게요（我會傳簡訊）。只能用在「我」身上。沒有收音接 -ㄹ게요，有收音接 -을게요（먹다 → 먹을게요）。",
    "extra_example_ko": "도착하면 전화할게요.",
    "extra_example_zh": "我到了會打電話給你。"
   }
  ]
 },
 {
  "article_id": "art_123",
  "level": 1,
  "topic": "常用高頻基礎動詞（動作篇）",
  "title_ko": "나의 일요일",
  "title_zh": "我的星期天",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": null,
    "ko": "일요일 아침에 일찍 일어나서 손을 씻었어요.",
    "zh": "星期天早上我很早就起床，洗了手。",
    "target_words": [
     {
      "surface": "일요일",
      "lemma": "일요일",
      "vocab_id": "v_1094"
     },
     {
      "surface": "아침에",
      "lemma": "아침",
      "vocab_id": "v_1118"
     },
     {
      "surface": "일찍",
      "lemma": "일찍",
      "vocab_id": "v_1134"
     },
     {
      "surface": "일어나서",
      "lemma": "일어나다",
      "vocab_id": "v_1125"
     },
     {
      "surface": "손을",
      "lemma": "손",
      "vocab_id": "v_1658"
     },
     {
      "surface": "씻었어요",
      "lemma": "씻다",
      "vocab_id": "v_1762"
     }
    ],
    "grammar_ids": [
     "g_145"
    ]
   },
   {
    "sentence_index": 2,
    "speaker": null,
    "ko": "그리고 공원에 가서 친구하고 오랫동안 이야기했어요.",
    "zh": "然後去公園，和朋友聊了很久。",
    "target_words": [
     {
      "surface": "그리고",
      "lemma": "그리고",
      "vocab_id": "v_1839"
     },
     {
      "surface": "공원에",
      "lemma": "공원",
      "vocab_id": "v_1279"
     },
     {
      "surface": "가서",
      "lemma": "가다",
      "vocab_id": "v_1751"
     },
     {
      "surface": "친구하고",
      "lemma": "친구",
      "vocab_id": "v_1056"
     },
     {
      "surface": "오랫동안",
      "lemma": "오랫동안",
      "vocab_id": "new_02"
     },
     {
      "surface": "이야기했어요",
      "lemma": "이야기하다",
      "vocab_id": "v_1759"
     }
    ],
    "grammar_ids": [
     "g_145"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": null,
    "ko": "점심에는 집에 돌아가서 비빔밥을 만들어 먹었어요.",
    "zh": "中午回家做了拌飯來吃。",
    "target_words": [
     {
      "surface": "점심에는",
      "lemma": "점심",
      "vocab_id": "v_1119"
     },
     {
      "surface": "집에",
      "lemma": "집",
      "vocab_id": "v_1171"
     },
     {
      "surface": "돌아가서",
      "lemma": "돌아가다",
      "vocab_id": "v_1771"
     },
     {
      "surface": "비빔밥을",
      "lemma": "비빔밥",
      "vocab_id": "v_1345"
     },
     {
      "surface": "만들어",
      "lemma": "만들다",
      "vocab_id": "v_1760"
     },
     {
      "surface": "먹었어요",
      "lemma": "먹다",
      "vocab_id": "v_1749"
     }
    ],
    "grammar_ids": [
     "g_145"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": null,
    "ko": "오후에는 도서관에서 책을 두 권 빌려서 읽었어요.",
    "zh": "下午在圖書館借了兩本書來看。",
    "target_words": [
     {
      "surface": "오후에는",
      "lemma": "오후",
      "vocab_id": "v_1123"
     },
     {
      "surface": "도서관에서",
      "lemma": "도서관",
      "vocab_id": "v_1278"
     },
     {
      "surface": "책을",
      "lemma": "책",
      "vocab_id": "v_1140"
     },
     {
      "surface": "두",
      "lemma": "둘",
      "vocab_id": "v_1104"
     },
     {
      "surface": "권",
      "lemma": "권",
      "vocab_id": "new_03"
     },
     {
      "surface": "빌려서",
      "lemma": "빌리다",
      "vocab_id": "v_1779"
     },
     {
      "surface": "읽었어요",
      "lemma": "읽다",
      "vocab_id": "v_1757"
     }
    ],
    "grammar_ids": [
     "g_145"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": null,
    "ko": "저녁에는 일기를 쓰고 음악을 들었어요.",
    "zh": "晚上寫了日記，聽了音樂。",
    "target_words": [
     {
      "surface": "저녁에는",
      "lemma": "저녁",
      "vocab_id": "v_1120"
     },
     {
      "surface": "일기를",
      "lemma": "일기",
      "vocab_id": "new_01"
     },
     {
      "surface": "쓰고",
      "lemma": "쓰다",
      "vocab_id": "v_1756"
     },
     {
      "surface": "음악을",
      "lemma": "음악",
      "vocab_id": "v_1581"
     },
     {
      "surface": "들었어요",
      "lemma": "듣다",
      "vocab_id": "v_1754"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": null,
    "ko": "바빴지만 아주 즐거운 하루였어요.",
    "zh": "雖然很忙，但是很愉快的一天。",
    "target_words": [
     {
      "surface": "바빴지만",
      "lemma": "바쁘다",
      "vocab_id": "v_1690"
     },
     {
      "surface": "아주",
      "lemma": "아주",
      "vocab_id": "v_3103"
     },
     {
      "surface": "즐거운",
      "lemma": "즐겁다",
      "vocab_id": "v_1686"
     },
     {
      "surface": "하루였어요",
      "lemma": "하루",
      "vocab_id": "v_1136"
     }
    ],
    "grammar_ids": [
     "g_146"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 2,
    "word": "일기",
    "pos": "名詞",
    "hanja": "日記",
    "meaning_zh": "日記"
   },
   {
    "id": "new_02",
    "level": 2,
    "word": "오랫동안",
    "pos": "副詞",
    "hanja": null,
    "meaning_zh": "很長一段時間、很久"
   },
   {
    "id": "new_03",
    "level": 2,
    "word": "권",
    "pos": "名詞（量詞）",
    "hanja": "卷",
    "meaning_zh": "本（算書）"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_145",
    "pattern": "動詞語幹 + -아서/어서（先後順序）",
    "meaning": "…之後（再）…、…然後…",
    "explanation": "和「因為」的 -아서/어서 長得一樣，但這裡表示先做前一個動作，再接著做後一個，而且兩個動作有關聯（同一個地點或同一個東西）：공원에 가서 이야기했어요（去公園，在那裡聊天）、책을 빌려서 읽었어요（借書來看）。只是單純的先後，用 -고 就好。",
    "extra_example_ko": "친구를 만나서 같이 점심을 먹었어요.",
    "extra_example_zh": "見了朋友，一起吃了午餐。"
   },
   {
    "grammar_id": "g_146",
    "pattern": "動詞／形容詞語幹 + -지만",
    "meaning": "雖然…但是…",
    "explanation": "連接兩個相反或對比的內容。不管有沒有收音都接 -지만；過去式寫成 -았/었지만（바빴지만）。和連接詞 하지만 意思一樣，-지만 用在句子中間，하지만 用在兩個句子之間。",
    "extra_example_ko": "한국어는 어렵지만 재미있어요.",
    "extra_example_zh": "韓文雖然難，但是很有趣。"
   }
  ]
 },
 {
  "article_id": "art_124",
  "level": 1,
  "topic": "常用高頻基礎形容詞（狀態篇）",
  "title_ko": "한국어 공부",
  "title_zh": "學韓文",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "A",
    "ko": "한국어가 어려워요?",
    "zh": "韓文難嗎？",
    "target_words": [
     {
      "surface": "한국어가",
      "lemma": "한국어",
      "vocab_id": "v_1165"
     },
     {
      "surface": "어려워요",
      "lemma": "어렵다",
      "vocab_id": "v_1789"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": "B",
    "ko": "문법은 어렵지만 발음은 쉬워요.",
    "zh": "文法很難，但是發音很簡單。",
    "target_words": [
     {
      "surface": "문법은",
      "lemma": "문법",
      "vocab_id": "new_01"
     },
     {
      "surface": "어렵지만",
      "lemma": "어렵다",
      "vocab_id": "v_1789"
     },
     {
      "surface": "발음은",
      "lemma": "발음",
      "vocab_id": "new_02"
     },
     {
      "surface": "쉬워요",
      "lemma": "쉽다",
      "vocab_id": "v_1790"
     }
    ],
    "grammar_ids": [
     "g_147"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": "A",
    "ko": "맞아요. 그런데 단어가 너무 많아요.",
    "zh": "對啊，不過單字太多了。",
    "target_words": [
     {
      "surface": "맞아요",
      "lemma": "맞다",
      "vocab_id": "v_1796"
     },
     {
      "surface": "그런데",
      "lemma": "그런데",
      "vocab_id": "v_1841"
     },
     {
      "surface": "단어가",
      "lemma": "단어",
      "vocab_id": "v_1167"
     },
     {
      "surface": "너무",
      "lemma": "너무",
      "vocab_id": "v_1403"
     },
     {
      "surface": "많아요",
      "lemma": "많다",
      "vocab_id": "v_1785"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": "B",
    "ko": "매일 조금씩 외우면 괜찮아요.",
    "zh": "每天背一點就沒問題了。",
    "target_words": [
     {
      "surface": "매일",
      "lemma": "매일",
      "vocab_id": "v_1131"
     },
     {
      "surface": "조금",
      "lemma": "조금",
      "vocab_id": "v_1404"
     },
     {
      "surface": "외우면",
      "lemma": "외우다",
      "vocab_id": "new_03"
     },
     {
      "surface": "괜찮아요",
      "lemma": "괜찮다",
      "vocab_id": "v_1006"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": "A",
    "ko": "드라마를 보면 너무 빨라요.",
    "zh": "可是看韓劇的時候，大家說話太快了。",
    "target_words": [
     {
      "surface": "드라마를",
      "lemma": "드라마",
      "vocab_id": "v_1594"
     },
     {
      "surface": "보면",
      "lemma": "보다",
      "vocab_id": "v_1753"
     },
     {
      "surface": "너무",
      "lemma": "너무",
      "vocab_id": "v_1403"
     },
     {
      "surface": "빨라요",
      "lemma": "빠르다",
      "vocab_id": "v_1787"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": "B",
    "ko": "처음에는 다 똑같아요. 천천히 많이 들으세요.",
    "zh": "一開始大家都一樣，慢慢多聽就好。",
    "target_words": [
     {
      "surface": "처음에는",
      "lemma": "처음",
      "vocab_id": "v_1837"
     },
     {
      "surface": "다",
      "lemma": "다",
      "vocab_id": "v_1472"
     },
     {
      "surface": "똑같아요",
      "lemma": "똑같다",
      "vocab_id": "v_1793"
     },
     {
      "surface": "천천히",
      "lemma": "천천히",
      "vocab_id": "v_1272"
     },
     {
      "surface": "많이",
      "lemma": "많이",
      "vocab_id": "v_1386"
     },
     {
      "surface": "들으세요",
      "lemma": "듣다",
      "vocab_id": "v_1754"
     }
    ],
    "grammar_ids": [
     "g_148"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 2,
    "word": "문법",
    "pos": "名詞",
    "hanja": "文法",
    "meaning_zh": "文法"
   },
   {
    "id": "new_02",
    "level": 2,
    "word": "발음",
    "pos": "名詞",
    "hanja": "發音",
    "meaning_zh": "發音"
   },
   {
    "id": "new_03",
    "level": 2,
    "word": "외우다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "背、背誦、記住"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_147",
    "pattern": "名詞 + 은/는 …, 名詞 + 은/는 …",
    "meaning": "（對比）…的話…，…的話…",
    "explanation": "主題助詞 -은/는 也能用來對比兩件事：문법은 어렵지만 발음은 쉬워요（文法難，發音倒是簡單）。兩邊都用 -은/는，中間常接 -지만（雖然…但是）。",
    "extra_example_ko": "여름은 덥고 겨울은 추워요.",
    "extra_example_zh": "夏天熱，冬天冷。"
   },
   {
    "grammar_id": "g_148",
    "pattern": "ㄷ 不規則：듣다 → 들어요、들으세요",
    "meaning": "語幹最後的 ㄷ 遇到母音變成 ㄹ",
    "explanation": "듣다（聽）、걷다（走）、묻다（問）這幾個常用動詞，後面接母音開頭的語尾時 ㄷ 會變成 ㄹ：듣다 → 들어요、들으세요；걷다 → 걸어요；묻다 → 물어요。接子音開頭時不變：듣고、듣지만。不過 닫다（關）、받다（收）是規則變化（닫아요、받아요）。",
    "extra_example_ko": "매일 삼십 분 걸어요.",
    "extra_example_zh": "我每天走路三十分鐘。"
   }
  ]
 },
 {
  "article_id": "art_125",
  "level": 1,
  "topic": "基礎時間副詞與連接詞",
  "title_ko": "나의 한국어 이야기",
  "title_zh": "我學韓文的故事",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": null,
    "ko": "저는 작년에 처음 한국어를 배웠어요.",
    "zh": "我去年第一次學韓文。",
    "target_words": [
     {
      "surface": "저는",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "작년에",
      "lemma": "작년",
      "vocab_id": "v_1830"
     },
     {
      "surface": "처음",
      "lemma": "처음",
      "vocab_id": "v_1837"
     },
     {
      "surface": "한국어를",
      "lemma": "한국어",
      "vocab_id": "v_1165"
     },
     {
      "surface": "배웠어요",
      "lemma": "배우다",
      "vocab_id": "v_1157"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": null,
    "ko": "그때는 아무것도 몰랐어요.",
    "zh": "那時候什麼都不懂。",
    "target_words": [
     {
      "surface": "그때는",
      "lemma": "그때",
      "vocab_id": "new_01"
     },
     {
      "surface": "아무것도",
      "lemma": "아무것도",
      "vocab_id": "new_02"
     },
     {
      "surface": "몰랐어요",
      "lemma": "모르다",
      "vocab_id": "v_1162"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 3,
    "speaker": null,
    "ko": "하지만 매주 열심히 공부했어요.",
    "zh": "但是我每週都認真讀書。",
    "target_words": [
     {
      "surface": "하지만",
      "lemma": "하지만",
      "vocab_id": "v_1842"
     },
     {
      "surface": "매주",
      "lemma": "매주",
      "vocab_id": "v_1850"
     },
     {
      "surface": "열심히",
      "lemma": "열심히",
      "vocab_id": "new_03"
     },
     {
      "surface": "공부했어요",
      "lemma": "공부하다",
      "vocab_id": "v_1156"
     }
    ],
    "grammar_ids": [
     "g_149"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": null,
    "ko": "그래서 지금은 간단한 한국어로 말할 수 있어요.",
    "zh": "所以現在可以用簡單的韓文說話了。",
    "target_words": [
     {
      "surface": "그래서",
      "lemma": "그래서",
      "vocab_id": "v_1840"
     },
     {
      "surface": "지금은",
      "lemma": "지금",
      "vocab_id": "v_1822"
     },
     {
      "surface": "간단한",
      "lemma": "간단하다",
      "vocab_id": "v_1791"
     },
     {
      "surface": "한국어로",
      "lemma": "한국어",
      "vocab_id": "v_1165"
     },
     {
      "surface": "말할",
      "lemma": "말하다",
      "vocab_id": "v_1758"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": [
     "g_149"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": null,
    "ko": "요즘은 아침마다 단어를 공부하고, 저녁에는 드라마를 봐요.",
    "zh": "最近每天早上背單字，晚上看韓劇。",
    "target_words": [
     {
      "surface": "요즘은",
      "lemma": "요즘",
      "vocab_id": "v_1833"
     },
     {
      "surface": "아침마다",
      "lemma": "아침",
      "vocab_id": "v_1118"
     },
     {
      "surface": "단어를",
      "lemma": "단어",
      "vocab_id": "v_1167"
     },
     {
      "surface": "공부하고",
      "lemma": "공부하다",
      "vocab_id": "v_1156"
     },
     {
      "surface": "저녁에는",
      "lemma": "저녁",
      "vocab_id": "v_1120"
     },
     {
      "surface": "드라마를",
      "lemma": "드라마",
      "vocab_id": "v_1594"
     },
     {
      "surface": "봐요",
      "lemma": "보다",
      "vocab_id": "v_1753"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": null,
    "ko": "내년에는 한국에 가서 한국 친구들을 만나고 싶어요.",
    "zh": "明年我想去韓國，見見韓國朋友。",
    "target_words": [
     {
      "surface": "내년에는",
      "lemma": "내년",
      "vocab_id": "v_1832"
     },
     {
      "surface": "한국에",
      "lemma": "한국",
      "vocab_id": "v_1018"
     },
     {
      "surface": "가서",
      "lemma": "가다",
      "vocab_id": "v_1751"
     },
     {
      "surface": "한국",
      "lemma": "한국",
      "vocab_id": "v_1018"
     },
     {
      "surface": "친구들을",
      "lemma": "친구",
      "vocab_id": "v_1056"
     },
     {
      "surface": "만나고",
      "lemma": "만나다",
      "vocab_id": "v_1725"
     }
    ],
    "grammar_ids": [
     "g_150"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 2,
    "word": "그때",
    "pos": "名詞",
    "hanja": null,
    "meaning_zh": "那時候"
   },
   {
    "id": "new_02",
    "level": 2,
    "word": "아무것도",
    "pos": "代名詞",
    "hanja": null,
    "meaning_zh": "（後接否定）什麼都（沒有／不）"
   },
   {
    "id": "new_03",
    "level": 2,
    "word": "열심히",
    "pos": "副詞",
    "hanja": "熱心",
    "meaning_zh": "認真地、努力地"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_149",
    "pattern": "連接詞：그리고／그래서／하지만／그런데",
    "meaning": "還有／所以／但是／不過",
    "explanation": "放在兩個句子之間：그리고（還有、然後）、그래서（所以，前因後果）、하지만（但是，前後相反）、그런데（不過；也可用來換話題「對了」）。그럼（那麼）用來接對方的話。",
    "extra_example_ko": "비가 와요. 그래서 우산을 가지고 가요.",
    "extra_example_zh": "下雨了，所以帶傘出門。"
   },
   {
    "grammar_id": "g_150",
    "pattern": "動詞語幹 + -고 싶다",
    "meaning": "想…",
    "explanation": "表達自己的願望：만나고 싶어요（想見面）、가고 싶어요（想去）。不管有沒有收音都接 -고 싶다。說第三人稱「他想…」要用 -고 싶어하다（친구가 가고 싶어해요）。",
    "extra_example_ko": "한국 음식을 만들어 보고 싶어요.",
    "extra_example_zh": "我想試著做韓國料理。"
   }
  ]
 },
 {
  "article_id": "art_201",
  "level": 2,
  "topic": "醫院看診與常見症狀",
  "title_ko": "감기에 걸렸어요",
  "title_zh": "我感冒了",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "의사",
    "ko": "어디가 아프세요?",
    "zh": "哪裡不舒服？",
    "target_words": [
     {
      "surface": "어디가",
      "lemma": "어디",
      "vocab_id": "v_1225"
     },
     {
      "surface": "아프세요",
      "lemma": "아프다",
      "vocab_id": "v_1673"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": "환자",
    "ko": "어제부터 열이 나고 기침을 많이 해요.",
    "zh": "從昨天開始發燒，而且咳得很厲害。",
    "target_words": [
     {
      "surface": "어제부터",
      "lemma": "어제",
      "vocab_id": "v_1819"
     },
     {
      "surface": "열이",
      "lemma": "열",
      "vocab_id": "v_2013"
     },
     {
      "surface": "기침을",
      "lemma": "기침",
      "vocab_id": "v_2014"
     },
     {
      "surface": "많이",
      "lemma": "많이",
      "vocab_id": "v_1386"
     },
     {
      "surface": "해요",
      "lemma": "하다",
      "vocab_id": "v_1755"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 3,
    "speaker": "의사",
    "ko": "콧물도 나요? 체온을 먼저 재 볼게요.",
    "zh": "也有流鼻水嗎？先量一下體溫。",
    "target_words": [
     {
      "surface": "콧물도",
      "lemma": "콧물",
      "vocab_id": "v_2015"
     },
     {
      "surface": "체온을",
      "lemma": "체온",
      "vocab_id": "v_2036"
     },
     {
      "surface": "먼저",
      "lemma": "먼저",
      "vocab_id": "v_1826"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": "환자",
    "ko": "네, 콧물도 나고 머리도 아파요. 독감이에요?",
    "zh": "有，也流鼻水，頭也痛。是流感嗎？",
    "target_words": [
     {
      "surface": "네",
      "lemma": "네",
      "vocab_id": "v_1007"
     },
     {
      "surface": "콧물도",
      "lemma": "콧물",
      "vocab_id": "v_2015"
     },
     {
      "surface": "머리도",
      "lemma": "머리",
      "vocab_id": "v_1648"
     },
     {
      "surface": "아파요",
      "lemma": "아프다",
      "vocab_id": "v_1673"
     },
     {
      "surface": "독감이에요",
      "lemma": "독감",
      "vocab_id": "v_2035"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": "의사",
    "ko": "검사를 해 보니까 독감은 아니에요. 그냥 감기예요.",
    "zh": "檢查之後發現不是流感，只是感冒。",
    "target_words": [
     {
      "surface": "검사를",
      "lemma": "검사",
      "vocab_id": "v_2026"
     },
     {
      "surface": "독감은",
      "lemma": "독감",
      "vocab_id": "v_2035"
     },
     {
      "surface": "그냥",
      "lemma": "그냥",
      "vocab_id": "v_3124"
     },
     {
      "surface": "감기예요",
      "lemma": "감기",
      "vocab_id": "v_2012"
     }
    ],
    "grammar_ids": [
     "g_202"
    ]
   },
   {
    "sentence_index": 6,
    "speaker": "의사",
    "ko": "무리하지 말고 집에서 반드시 쉬어야 해요. 약은 식후에 드세요.",
    "zh": "不要太勉強，一定要在家休息。藥請飯後吃。",
    "target_words": [
     {
      "surface": "무리하지",
      "lemma": "무리하다",
      "vocab_id": "new_01"
     },
     {
      "surface": "집에서",
      "lemma": "집",
      "vocab_id": "v_1171"
     },
     {
      "surface": "반드시",
      "lemma": "반드시",
      "vocab_id": "new_02"
     },
     {
      "surface": "쉬어야",
      "lemma": "쉬다",
      "vocab_id": "v_2060"
     },
     {
      "surface": "약은",
      "lemma": "약",
      "vocab_id": "v_2039"
     },
     {
      "surface": "식후에",
      "lemma": "식후",
      "vocab_id": "v_2055"
     }
    ],
    "grammar_ids": [
     "g_201"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "무리하다",
    "pos": "動詞",
    "hanja": "無理",
    "meaning_zh": "勉強、過度（做超過能力的事）"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "반드시",
    "pos": "副詞",
    "hanja": null,
    "meaning_zh": "一定、務必"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_201",
    "pattern": "動詞語幹 + -아야/어야 하다",
    "meaning": "必須…、應該…",
    "explanation": "表示一定要做的事。接法和 -아요/어요 一樣：쉬다 → 쉬어야 해요、먹다 → 먹어야 해요、하다 → 해야 해요。口語也常說 -아야/어야 돼요，意思一樣。否定「不用…」要說 -지 않아도 돼요。",
    "extra_example_ko": "내일 아침 일찍 병원에 가야 해요.",
    "extra_example_zh": "明天一大早要去醫院。"
   },
   {
    "grammar_id": "g_202",
    "pattern": "動詞語幹 + -(으)니까（發現）",
    "meaning": "（做了某事）之後才發現…",
    "explanation": "-(으)니까 除了「因為」，還能表示「做了前面的動作，結果發現後面的事」：검사를 해 보니까 감기예요（檢查之後發現是感冒）。沒有收音接 -니까，有收音接 -으니까（먹어 보니까、가 보니까）。常和 -아/어 보다 一起用。",
    "extra_example_ko": "집에 와 보니까 택배가 있었어요.",
    "extra_example_zh": "回到家一看，宅配已經到了。"
   }
  ]
 },
 {
  "article_id": "art_202",
  "level": 2,
  "topic": "藥局買藥與保健習慣",
  "title_ko": "약국에서",
  "title_zh": "在藥局",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "약사",
    "ko": "처방전 있으세요?",
    "zh": "有處方箋嗎？",
    "target_words": [
     {
      "surface": "처방전",
      "lemma": "처방전",
      "vocab_id": "v_2041"
     },
     {
      "surface": "있으세요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": "손님",
    "ko": "아니요. 감기약하고 진통제를 사고 싶어요.",
    "zh": "沒有。我想買感冒藥和止痛藥。",
    "target_words": [
     {
      "surface": "아니요",
      "lemma": "아니요",
      "vocab_id": "v_1008"
     },
     {
      "surface": "감기약하고",
      "lemma": "감기약",
      "vocab_id": "v_2042"
     },
     {
      "surface": "진통제를",
      "lemma": "진통제",
      "vocab_id": "v_2044"
     },
     {
      "surface": "사고",
      "lemma": "사다",
      "vocab_id": "v_1445"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 3,
    "speaker": "약사",
    "ko": "이 감기약은 하루에 세 번, 식사한 후에 드세요.",
    "zh": "這個感冒藥一天三次，請在吃完飯後吃。",
    "target_words": [
     {
      "surface": "감기약은",
      "lemma": "감기약",
      "vocab_id": "v_2042"
     },
     {
      "surface": "하루에",
      "lemma": "하루",
      "vocab_id": "v_1136"
     },
     {
      "surface": "번",
      "lemma": "번",
      "vocab_id": "v_1099"
     },
     {
      "surface": "식사한",
      "lemma": "식사",
      "vocab_id": "v_1407"
     }
    ],
    "grammar_ids": [
     "g_203"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": "손님",
    "ko": "혹시 부작용은 없어요? 오늘 운전해야 해요.",
    "zh": "請問有沒有副作用？我今天要開車。",
    "target_words": [
     {
      "surface": "혹시",
      "lemma": "혹시",
      "vocab_id": "new_02"
     },
     {
      "surface": "부작용은",
      "lemma": "부작용",
      "vocab_id": "v_2054"
     },
     {
      "surface": "없어요",
      "lemma": "없다",
      "vocab_id": "v_1063"
     },
     {
      "surface": "오늘",
      "lemma": "오늘",
      "vocab_id": "v_1817"
     },
     {
      "surface": "운전해야",
      "lemma": "운전하다",
      "vocab_id": "v_1254"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": "약사",
    "ko": "조금 졸릴 수 있으니까 운전하기 전에는 드시지 마세요.",
    "zh": "可能會有點想睡，所以開車前請不要吃。",
    "target_words": [
     {
      "surface": "조금",
      "lemma": "조금",
      "vocab_id": "v_1404"
     },
     {
      "surface": "졸릴",
      "lemma": "졸리다",
      "vocab_id": "v_1703"
     },
     {
      "surface": "운전하기",
      "lemma": "운전하다",
      "vocab_id": "v_1254"
     }
    ],
    "grammar_ids": [
     "g_204"
    ]
   },
   {
    "sentence_index": 6,
    "speaker": "약사",
    "ko": "그리고 물을 많이 마시고 충분히 쉬세요. 감기 조심하세요!",
    "zh": "還有，請多喝水、好好休息。小心感冒！",
    "target_words": [
     {
      "surface": "그리고",
      "lemma": "그리고",
      "vocab_id": "v_1839"
     },
     {
      "surface": "물을",
      "lemma": "물",
      "vocab_id": "v_1308"
     },
     {
      "surface": "많이",
      "lemma": "많이",
      "vocab_id": "v_1386"
     },
     {
      "surface": "마시고",
      "lemma": "마시다",
      "vocab_id": "v_1750"
     },
     {
      "surface": "충분히",
      "lemma": "충분히",
      "vocab_id": "new_01"
     },
     {
      "surface": "쉬세요",
      "lemma": "쉬다",
      "vocab_id": "v_2060"
     },
     {
      "surface": "감기",
      "lemma": "감기",
      "vocab_id": "v_2012"
     },
     {
      "surface": "조심하세요",
      "lemma": "조심하다",
      "vocab_id": "v_2072"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "충분히",
    "pos": "副詞",
    "hanja": "充分",
    "meaning_zh": "充分地、足夠地"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "혹시",
    "pos": "副詞",
    "hanja": "或是",
    "meaning_zh": "請問、或許（委婉詢問）"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_203",
    "pattern": "動詞語幹 + -(으)ㄴ 후에",
    "meaning": "…之後",
    "explanation": "表示做完前面的事以後再做後面的事。沒有收音接 -ㄴ 후에（식사하다 → 식사한 후에），有收音接 -은 후에（먹다 → 먹은 후에）。名詞可以直接接 후에：식사 후에、수업 후에。-(으)ㄴ 다음에 意思一樣。",
    "extra_example_ko": "샤워한 후에 이 크림을 바르세요.",
    "extra_example_zh": "洗完澡後請擦這個乳霜。"
   },
   {
    "grammar_id": "g_204",
    "pattern": "動詞語幹 + -기 전에",
    "meaning": "…之前",
    "explanation": "表示在做某件事之前。不管有沒有收音都接 -기 전에：자다 → 자기 전에、먹다 → 먹기 전에。名詞直接接 전에：식사 전에、수업 전에。和 -(으)ㄴ 후에 是一組相反的說法。",
    "extra_example_ko": "자기 전에 이를 꼭 닦으세요.",
    "extra_example_zh": "睡覺前一定要刷牙。"
   }
  ]
 },
 {
  "article_id": "art_203",
  "level": 2,
  "topic": "銀行開戶與換匯業務",
  "title_ko": "은행에서 통장 만들기",
  "title_zh": "在銀行辦存摺",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "은행원",
    "ko": "어서 오세요. 번호표를 뽑으셨어요?",
    "zh": "歡迎光臨。抽號碼牌了嗎？",
    "target_words": [
     {
      "surface": "번호표를",
      "lemma": "번호표",
      "vocab_id": "v_2099"
     },
     {
      "surface": "뽑으셨어요",
      "lemma": "뽑다",
      "vocab_id": "v_2097"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": "손님",
    "ko": "네. 통장을 만들고 체크카드도 신청하고 싶은데요.",
    "zh": "抽了。我想辦存摺，也想申請簽帳金融卡。",
    "target_words": [
     {
      "surface": "네",
      "lemma": "네",
      "vocab_id": "v_1007"
     },
     {
      "surface": "통장을",
      "lemma": "통장",
      "vocab_id": "v_2077"
     },
     {
      "surface": "만들고",
      "lemma": "만들다",
      "vocab_id": "v_1760"
     },
     {
      "surface": "체크카드도",
      "lemma": "체크카드",
      "vocab_id": "v_2080"
     }
    ],
    "grammar_ids": [
     "g_205"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": "은행원",
    "ko": "외국인등록증하고 여권을 보여 주세요.",
    "zh": "請出示外國人登錄證和護照。",
    "target_words": [
     {
      "surface": "외국인등록증하고",
      "lemma": "외국인등록증",
      "vocab_id": "v_2084"
     },
     {
      "surface": "여권을",
      "lemma": "여권",
      "vocab_id": "new_01"
     },
     {
      "surface": "보여",
      "lemma": "보다",
      "vocab_id": "v_1753"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": "은행원",
    "ko": "이 신청서를 작성한 다음에 여기에 서명해 주세요.",
    "zh": "填好這張申請書後，請在這裡簽名。",
    "target_words": [
     {
      "surface": "신청서를",
      "lemma": "신청서",
      "vocab_id": "v_2103"
     },
     {
      "surface": "작성한",
      "lemma": "작성하다",
      "vocab_id": "v_2104"
     },
     {
      "surface": "여기에",
      "lemma": "여기",
      "vocab_id": "v_1222"
     },
     {
      "surface": "서명해",
      "lemma": "서명",
      "vocab_id": "v_2086"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": "손님",
    "ko": "대만으로 송금할 때 수수료가 얼마예요?",
    "zh": "匯款到台灣的時候，手續費是多少？",
    "target_words": [
     {
      "surface": "대만으로",
      "lemma": "대만",
      "vocab_id": "v_1019"
     },
     {
      "surface": "송금할",
      "lemma": "송금",
      "vocab_id": "v_2089"
     },
     {
      "surface": "수수료가",
      "lemma": "수수료",
      "vocab_id": "v_2093"
     },
     {
      "surface": "얼마예요",
      "lemma": "얼마",
      "vocab_id": "v_1448"
     }
    ],
    "grammar_ids": [
     "g_206"
    ]
   },
   {
    "sentence_index": 6,
    "speaker": "은행원",
    "ko": "금액에 따라 달라요. 환율도 매일 바뀌니까 앱에서 확인하세요.",
    "zh": "依金額而不同。匯率也每天變動，請在 App 上確認。",
    "target_words": [
     {
      "surface": "금액에",
      "lemma": "금액",
      "vocab_id": "v_2111"
     },
     {
      "surface": "따라",
      "lemma": "따르다",
      "vocab_id": "new_02"
     },
     {
      "surface": "달라요",
      "lemma": "다르다",
      "vocab_id": "v_1794"
     },
     {
      "surface": "환율도",
      "lemma": "환율",
      "vocab_id": "v_2088"
     },
     {
      "surface": "매일",
      "lemma": "매일",
      "vocab_id": "v_1131"
     },
     {
      "surface": "확인하세요",
      "lemma": "확인하다",
      "vocab_id": "v_2105"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "여권",
    "pos": "名詞",
    "hanja": "旅券",
    "meaning_zh": "護照"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "따르다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "依照、跟隨（-에 따라：依…而定）"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_205",
    "pattern": "動詞／形容詞語幹 + -(으)ㄴ데요／-는데요",
    "meaning": "（委婉地說明情況，等對方回應）",
    "explanation": "句尾用 -는데요 會讓話聽起來比較客氣，好像話還沒說完，等對方接話：만들고 싶은데요（我想辦…）。動詞接 -는데요，形容詞沒有收音接 -ㄴ데요、有收音接 -은데요；-고 싶다 當形容詞用，所以是 싶은데요。在店裡、銀行開口詢問時很常用。",
    "extra_example_ko": "이 옷을 바꾸고 싶은데요.",
    "extra_example_zh": "我想換這件衣服……"
   },
   {
    "grammar_id": "g_206",
    "pattern": "動詞語幹 + -(으)ㄹ 때",
    "meaning": "…的時候",
    "explanation": "表示做某件事的時間點。沒有收音接 -ㄹ 때（송금하다 → 송금할 때），有收音接 -을 때（먹다 → 먹을 때）。過去的事可以用 -았/었을 때（어렸을 때＝小時候）。名詞直接接 때：방학 때、점심 때。",
    "extra_example_ko": "돈을 뽑을 때 비밀번호를 조심하세요.",
    "extra_example_zh": "領錢的時候要小心密碼。"
   }
  ]
 },
 {
  "article_id": "art_204",
  "level": 2,
  "topic": "郵局寄信與宅配物流",
  "title_ko": "대만으로 소포 보내기",
  "title_zh": "寄包裹到台灣",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "직원",
    "ko": "어디로 보내실 거예요?",
    "zh": "要寄到哪裡？",
    "target_words": [
     {
      "surface": "어디로",
      "lemma": "어디",
      "vocab_id": "v_1225"
     },
     {
      "surface": "보내실",
      "lemma": "보내다",
      "vocab_id": "v_1720"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": "손님",
    "ko": "대만으로 소포를 보내려고 해요. 안에 옷하고 과자가 있어요.",
    "zh": "我打算寄包裹到台灣。裡面有衣服和餅乾。",
    "target_words": [
     {
      "surface": "대만으로",
      "lemma": "대만",
      "vocab_id": "v_1019"
     },
     {
      "surface": "소포를",
      "lemma": "소포",
      "vocab_id": "v_2117"
     },
     {
      "surface": "보내려고",
      "lemma": "보내다",
      "vocab_id": "v_1720"
     },
     {
      "surface": "옷하고",
      "lemma": "옷",
      "vocab_id": "v_1477"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": [
     "g_207"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": "직원",
    "ko": "저울에 올려 주세요. 무게가 삼 킬로그램이네요.",
    "zh": "請放到秤上。重量是三公斤呢。",
    "target_words": [
     {
      "surface": "저울에",
      "lemma": "저울",
      "vocab_id": "v_2127"
     },
     {
      "surface": "무게가",
      "lemma": "무게",
      "vocab_id": "v_2126"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": "직원",
    "ko": "항공편은 일주일, 배편은 한 달쯤 걸려요.",
    "zh": "航空大約一週，船運大約要一個月。",
    "target_words": [
     {
      "surface": "항공편은",
      "lemma": "항공편",
      "vocab_id": "v_2124"
     },
     {
      "surface": "배편은",
      "lemma": "배편",
      "vocab_id": "v_2125"
     },
     {
      "surface": "걸려요",
      "lemma": "걸리다",
      "vocab_id": "v_1264"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": "손님",
    "ko": "좀 급하니까 항공편으로 해 주세요.",
    "zh": "有點急，請幫我用航空寄。",
    "target_words": [
     {
      "surface": "좀",
      "lemma": "좀",
      "vocab_id": "v_3110"
     },
     {
      "surface": "급하니까",
      "lemma": "급하다",
      "vocab_id": "new_01"
     },
     {
      "surface": "항공편으로",
      "lemma": "항공편",
      "vocab_id": "v_2124"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": "직원",
    "ko": "그럼 여기에 받는 사람 주소와 전화번호를 영어로 정확하게 써 주세요.",
    "zh": "那請在這裡用英文正確地寫上收件人的地址和電話。",
    "target_words": [
     {
      "surface": "그럼",
      "lemma": "그럼",
      "vocab_id": "v_1843"
     },
     {
      "surface": "여기에",
      "lemma": "여기",
      "vocab_id": "v_1222"
     },
     {
      "surface": "받는",
      "lemma": "받다",
      "vocab_id": "v_1721"
     },
     {
      "surface": "사람",
      "lemma": "사람",
      "vocab_id": "v_1015"
     },
     {
      "surface": "주소와",
      "lemma": "주소",
      "vocab_id": "v_2120"
     },
     {
      "surface": "전화번호를",
      "lemma": "전화번호",
      "vocab_id": "v_1098"
     },
     {
      "surface": "영어로",
      "lemma": "영어",
      "vocab_id": "v_1166"
     },
     {
      "surface": "정확하게",
      "lemma": "정확하다",
      "vocab_id": "new_02"
     },
     {
      "surface": "써",
      "lemma": "쓰다",
      "vocab_id": "v_1756"
     }
    ],
    "grammar_ids": [
     "g_208"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "급하다",
    "pos": "形容詞",
    "hanja": "急",
    "meaning_zh": "急、緊急"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "정확하다",
    "pos": "形容詞",
    "hanja": "正確",
    "meaning_zh": "正確、準確"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_207",
    "pattern": "動詞語幹 + -(으)려고 하다",
    "meaning": "打算…、想要…",
    "explanation": "表示心裡的打算或計畫。沒有收音接 -려고 해요（보내다 → 보내려고 해요），有收音接 -으려고 해요（먹다 → 먹으려고 해요）。說過去的打算用 -(으)려고 했어요（本來想…）。比 -고 싶다 更像「已經決定要做」。",
    "extra_example_ko": "주말에 머리를 자르려고 해요.",
    "extra_example_zh": "我打算週末去剪頭髮。"
   },
   {
    "grammar_id": "g_208",
    "pattern": "動詞語幹 + -는 + 名詞（現在）",
    "meaning": "正在／會做…的（名詞）",
    "explanation": "動詞放在名詞前面修飾名詞時，現在式接 -는：받다 → 받는 사람（收的人＝收件人）、보내다 → 보내는 사람（寄件人）。不管有沒有收音都接 -는。過去式用 -(으)ㄴ：보낸 편지（寄出的信）。",
    "extra_example_ko": "제가 자주 가는 우체국은 학교 앞에 있어요.",
    "extra_example_zh": "我常去的郵局在學校前面。"
   }
  ]
 },
 {
  "article_id": "art_205",
  "level": 2,
  "topic": "美容院剪髮與造型需求",
  "title_ko": "미용실에서",
  "title_zh": "在美容院",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "미용사",
    "ko": "어떤 스타일로 해 드릴까요?",
    "zh": "要幫您弄什麼樣的髮型？",
    "target_words": [
     {
      "surface": "스타일로",
      "lemma": "스타일",
      "vocab_id": "v_2183"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": "손님",
    "ko": "머리가 너무 길어서 단발머리로 자르고 싶어요.",
    "zh": "頭髮太長了，我想剪成短髮。",
    "target_words": [
     {
      "surface": "머리가",
      "lemma": "머리",
      "vocab_id": "v_1648"
     },
     {
      "surface": "너무",
      "lemma": "너무",
      "vocab_id": "v_1403"
     },
     {
      "surface": "길어서",
      "lemma": "길다",
      "vocab_id": "v_1531"
     },
     {
      "surface": "단발머리로",
      "lemma": "단발머리",
      "vocab_id": "v_2161"
     },
     {
      "surface": "자르고",
      "lemma": "자르다",
      "vocab_id": "v_2156"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 3,
    "speaker": "미용사",
    "ko": "앞머리도 자를까요?",
    "zh": "瀏海也要剪嗎？",
    "target_words": [
     {
      "surface": "앞머리도",
      "lemma": "앞머리",
      "vocab_id": "v_2160"
     },
     {
      "surface": "자를까요",
      "lemma": "자르다",
      "vocab_id": "v_2156"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": "손님",
    "ko": "앞머리는 길게 남겨 주세요. 그리고 갈색으로 염색도 해 보고 싶어요.",
    "zh": "瀏海請留長一點。還有，我也想試試染成咖啡色。",
    "target_words": [
     {
      "surface": "앞머리는",
      "lemma": "앞머리",
      "vocab_id": "v_2160"
     },
     {
      "surface": "남겨",
      "lemma": "남기다",
      "vocab_id": "v_2184"
     },
     {
      "surface": "그리고",
      "lemma": "그리고",
      "vocab_id": "v_1839"
     },
     {
      "surface": "갈색으로",
      "lemma": "갈색",
      "vocab_id": "v_1521"
     },
     {
      "surface": "염색도",
      "lemma": "염색",
      "vocab_id": "v_2158"
     }
    ],
    "grammar_ids": [
     "g_209"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": "미용사",
    "ko": "염색하면 머릿결이 조금 상할 수 있어요. 오늘은 커트만 하는 게 어때요?",
    "zh": "染的話髮質可能會有點受損。今天只剪頭髮怎麼樣？",
    "target_words": [
     {
      "surface": "머릿결이",
      "lemma": "머릿결",
      "vocab_id": "v_2185"
     },
     {
      "surface": "조금",
      "lemma": "조금",
      "vocab_id": "v_1404"
     },
     {
      "surface": "상할",
      "lemma": "상하다",
      "vocab_id": "v_2186"
     },
     {
      "surface": "오늘은",
      "lemma": "오늘",
      "vocab_id": "v_1817"
     },
     {
      "surface": "커트만",
      "lemma": "커트",
      "vocab_id": "v_2159"
     }
    ],
    "grammar_ids": [
     "g_210"
    ]
   },
   {
    "sentence_index": 6,
    "speaker": "손님",
    "ko": "좋아요. 염색은 다음에 할게요. 역시 전문가는 달라요!",
    "zh": "好啊，染髮下次再說。果然專家就是不一樣！",
    "target_words": [
     {
      "surface": "좋아요",
      "lemma": "좋다",
      "vocab_id": "v_1783"
     },
     {
      "surface": "염색은",
      "lemma": "염색",
      "vocab_id": "v_2158"
     },
     {
      "surface": "다음에",
      "lemma": "다음",
      "vocab_id": "v_1827"
     },
     {
      "surface": "역시",
      "lemma": "역시",
      "vocab_id": "new_01"
     },
     {
      "surface": "전문가는",
      "lemma": "전문가",
      "vocab_id": "new_02"
     },
     {
      "surface": "달라요",
      "lemma": "다르다",
      "vocab_id": "v_1794"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "역시",
    "pos": "副詞",
    "hanja": "亦是",
    "meaning_zh": "果然、還是"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "전문가",
    "pos": "名詞",
    "hanja": "專門家",
    "meaning_zh": "專家"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_209",
    "pattern": "動詞語幹 + -아/어 보다",
    "meaning": "試試看…",
    "explanation": "表示嘗試做某件事。接法和 -아요/어요 一樣：하다 → 해 보다、먹다 → 먹어 보다、입다 → 입어 보다。-아/어 보고 싶어요＝想試試看；-아/어 봤어요＝做過（經驗）。請別人試試看說 -아/어 보세요。",
    "extra_example_ko": "이 샴푸를 한번 써 보세요.",
    "extra_example_zh": "請試用看看這個洗髮精。"
   },
   {
    "grammar_id": "g_210",
    "pattern": "動詞語幹 + -는 게 어때요?",
    "meaning": "…怎麼樣？（提出建議）",
    "explanation": "用來委婉地提出建議。게 是 것이（…的事）的縮略：커트만 하는 게 어때요?（只剪頭髮怎麼樣？）。不管有沒有收音都接 -는 게 어때요。比 -(으)세요（請…）更客氣，給對方選擇的空間。",
    "extra_example_ko": "오늘은 일찍 쉬는 게 어때요?",
    "extra_example_zh": "今天早點休息怎麼樣？"
   }
  ]
 },
 {
  "article_id": "art_206",
  "level": 2,
  "topic": "服飾店試穿與退換貨",
  "title_ko": "옷 가게에서",
  "title_zh": "在服飾店",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "손님",
    "ko": "이 바지 입어 봐도 돼요?",
    "zh": "這件褲子可以試穿嗎？",
    "target_words": [
     {
      "surface": "이",
      "lemma": "이",
      "vocab_id": "v_1226"
     },
     {
      "surface": "바지",
      "lemma": "바지",
      "vocab_id": "v_1478"
     },
     {
      "surface": "입어",
      "lemma": "입다",
      "vocab_id": "v_1505"
     }
    ],
    "grammar_ids": [
     "g_211"
    ]
   },
   {
    "sentence_index": 2,
    "speaker": "직원",
    "ko": "네, 탈의실은 저쪽에 있어요.",
    "zh": "可以，試衣間在那邊。",
    "target_words": [
     {
      "surface": "네",
      "lemma": "네",
      "vocab_id": "v_1007"
     },
     {
      "surface": "탈의실은",
      "lemma": "탈의실",
      "vocab_id": "v_2191"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 3,
    "speaker": "손님",
    "ko": "허리가 좀 조이는 것 같아요. 한 치수 큰 거 있어요?",
    "zh": "腰好像有點緊。有大一號的嗎？",
    "target_words": [
     {
      "surface": "허리가",
      "lemma": "허리",
      "vocab_id": "v_1662"
     },
     {
      "surface": "좀",
      "lemma": "좀",
      "vocab_id": "v_3110"
     },
     {
      "surface": "조이는",
      "lemma": "조이다",
      "vocab_id": "v_2194"
     },
     {
      "surface": "치수",
      "lemma": "치수",
      "vocab_id": "v_2192"
     },
     {
      "surface": "큰",
      "lemma": "크다",
      "vocab_id": "v_1529"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": [
     "g_212"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": "직원",
    "ko": "죄송하지만 그 치수는 품절이에요. 대신 이 디자인은 어떠세요?",
    "zh": "不好意思，那個尺寸賣完了。換這個款式怎麼樣？",
    "target_words": [
     {
      "surface": "치수는",
      "lemma": "치수",
      "vocab_id": "v_2192"
     },
     {
      "surface": "품절이에요",
      "lemma": "품절",
      "vocab_id": "v_2205"
     },
     {
      "surface": "대신",
      "lemma": "대신",
      "vocab_id": "new_01"
     },
     {
      "surface": "디자인은",
      "lemma": "디자인",
      "vocab_id": "v_2219"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": "손님",
    "ko": "마음에 들어요. 나중에 교환할 수 있어요?",
    "zh": "我很喜歡。之後可以換貨嗎？",
    "target_words": [
     {
      "surface": "마음에",
      "lemma": "마음",
      "vocab_id": "v_1711"
     },
     {
      "surface": "나중에",
      "lemma": "나중에",
      "vocab_id": "v_1824"
     },
     {
      "surface": "교환할",
      "lemma": "교환하다",
      "vocab_id": "v_2195"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": "직원",
    "ko": "영수증을 가져오시면 일주일 안에 언제든지 교환하거나 환불할 수 있어요.",
    "zh": "只要帶收據來，一週內隨時都可以換貨或退款。",
    "target_words": [
     {
      "surface": "영수증을",
      "lemma": "영수증",
      "vocab_id": "v_1338"
     },
     {
      "surface": "가져오시면",
      "lemma": "가져오다",
      "vocab_id": "v_1775"
     },
     {
      "surface": "안에",
      "lemma": "안",
      "vocab_id": "v_1208"
     },
     {
      "surface": "언제든지",
      "lemma": "언제든지",
      "vocab_id": "new_02"
     },
     {
      "surface": "교환하거나",
      "lemma": "교환하다",
      "vocab_id": "v_2195"
     },
     {
      "surface": "환불할",
      "lemma": "환불하다",
      "vocab_id": "v_2196"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "대신",
    "pos": "名詞",
    "hanja": "代身",
    "meaning_zh": "代替、取而代之"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "언제든지",
    "pos": "副詞",
    "hanja": null,
    "meaning_zh": "無論何時、隨時"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_211",
    "pattern": "動詞語幹 + -아도/어도 되다",
    "meaning": "可以…（許可）",
    "explanation": "問「可以…嗎？」說 -아도/어도 돼요?，回答「可以」說 네, -아도/어도 돼요。接法和 -아요/어요 一樣：입다 → 입어 봐도 돼요、앉다 → 앉아도 돼요、하다 → 해도 돼요。不可以就說 -(으)면 안 돼요。",
    "extra_example_ko": "여기에서 사진을 찍어도 돼요?",
    "extra_example_zh": "這裡可以拍照嗎？"
   },
   {
    "grammar_id": "g_212",
    "pattern": "動詞語幹 + -는 것 같다／形容詞語幹 + -(으)ㄴ 것 같다",
    "meaning": "好像…、似乎…",
    "explanation": "委婉地說出自己的推測或感覺，讓語氣不那麼肯定。動詞現在式接 -는 것 같아요（조이다 → 조이는 것 같아요），形容詞沒有收音接 -ㄴ 것 같아요、有收音接 -은 것 같아요（작다 → 작은 것 같아요）。韓國人說自己的意見時很常用，聽起來比較客氣。",
    "extra_example_ko": "이 색이 저한테 더 잘 어울리는 것 같아요.",
    "extra_example_zh": "這個顏色好像比較適合我。"
   }
  ]
 },
 {
  "article_id": "art_207",
  "level": 2,
  "topic": "住宿訂房與飯店設施",
  "title_ko": "호텔 체크인",
  "title_zh": "飯店入住",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "직원",
    "ko": "안녕하세요. 체크인하시겠어요?",
    "zh": "您好，要辦理入住嗎？",
    "target_words": [
     {
      "surface": "안녕하세요",
      "lemma": "안녕하세요",
      "vocab_id": "v_1001"
     },
     {
      "surface": "체크인",
      "lemma": "체크인",
      "vocab_id": "v_2238"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": "손님",
    "ko": "네, 이 박 삼 일로 예약한 왕지민이에요.",
    "zh": "是的，我是預約了三天兩夜的王智敏。",
    "target_words": [
     {
      "surface": "네",
      "lemma": "네",
      "vocab_id": "v_1007"
     },
     {
      "surface": "이",
      "lemma": "이",
      "vocab_id": "v_1071"
     },
     {
      "surface": "박",
      "lemma": "박",
      "vocab_id": "v_2251"
     },
     {
      "surface": "삼",
      "lemma": "삼",
      "vocab_id": "v_1072"
     },
     {
      "surface": "예약한",
      "lemma": "예약하다",
      "vocab_id": "v_2008"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 3,
    "speaker": "직원",
    "ko": "여권을 보여 주세요. 조식은 일 층 식당에서 일곱 시부터 드시면 돼요.",
    "zh": "請出示護照。早餐從七點開始在一樓餐廳享用就可以了。",
    "target_words": [
     {
      "surface": "여권을",
      "lemma": "여권",
      "vocab_id": "v_2267"
     },
     {
      "surface": "보여",
      "lemma": "보다",
      "vocab_id": "v_1753"
     },
     {
      "surface": "조식은",
      "lemma": "조식",
      "vocab_id": "v_2243"
     },
     {
      "surface": "층",
      "lemma": "층",
      "vocab_id": "v_1100"
     },
     {
      "surface": "식당에서",
      "lemma": "식당",
      "vocab_id": "v_1375"
     },
     {
      "surface": "일곱",
      "lemma": "일곱",
      "vocab_id": "v_1109"
     },
     {
      "surface": "시부터",
      "lemma": "시",
      "vocab_id": "v_1114"
     }
    ],
    "grammar_ids": [
     "g_214"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": "손님",
    "ko": "체크아웃한 후에 짐을 맡길 수 있어요?",
    "zh": "退房之後可以寄放行李嗎？",
    "target_words": [
     {
      "surface": "체크아웃한",
      "lemma": "체크아웃",
      "vocab_id": "v_2239"
     },
     {
      "surface": "짐을",
      "lemma": "짐",
      "vocab_id": "v_2279"
     },
     {
      "surface": "맡길",
      "lemma": "맡기다",
      "vocab_id": "v_2255"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": "직원",
    "ko": "물론이에요. 프런트에 맡기시면 돼요.",
    "zh": "當然可以，交給櫃檯就可以了。",
    "target_words": [
     {
      "surface": "물론이에요",
      "lemma": "물론",
      "vocab_id": "new_01"
     },
     {
      "surface": "프런트에",
      "lemma": "프런트",
      "vocab_id": "v_2240"
     },
     {
      "surface": "맡기시면",
      "lemma": "맡기다",
      "vocab_id": "v_2255"
     }
    ],
    "grammar_ids": [
     "g_214"
    ]
   },
   {
    "sentence_index": 6,
    "speaker": "손님",
    "ko": "저는 이 호텔에 묵은 적이 있는데 전망이 정말 훌륭했어요.",
    "zh": "我以前住過這家飯店，景觀真的很棒。",
    "target_words": [
     {
      "surface": "저는",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "이",
      "lemma": "이",
      "vocab_id": "v_1226"
     },
     {
      "surface": "호텔에",
      "lemma": "호텔",
      "vocab_id": "v_2229"
     },
     {
      "surface": "묵은",
      "lemma": "묵다",
      "vocab_id": "v_2256"
     },
     {
      "surface": "전망이",
      "lemma": "전망",
      "vocab_id": "v_2252"
     },
     {
      "surface": "정말",
      "lemma": "정말",
      "vocab_id": "v_3106"
     },
     {
      "surface": "훌륭했어요",
      "lemma": "훌륭하다",
      "vocab_id": "new_02"
     }
    ],
    "grammar_ids": [
     "g_213"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "물론",
    "pos": "名詞／副詞",
    "hanja": "勿論",
    "meaning_zh": "當然"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "훌륭하다",
    "pos": "形容詞",
    "hanja": null,
    "meaning_zh": "出色、優秀、很棒"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_213",
    "pattern": "動詞語幹 + -(으)ㄴ 적이 있다／없다",
    "meaning": "曾經…過／沒有…過",
    "explanation": "說自己有沒有某種經驗。沒有收音接 -ㄴ 적이 있어요（가다 → 간 적이 있어요），有收音接 -은 적이 있어요（묵다 → 묵은 적이 있어요）。常和 -아/어 보다 一起用：가 본 적이 있어요（去過）。沒有這個經驗就說 -(으)ㄴ 적이 없어요。",
    "extra_example_ko": "저는 한국에서 온돌방에 자 본 적이 없어요.",
    "extra_example_zh": "我沒有在韓國睡過暖炕房。"
   },
   {
    "grammar_id": "g_214",
    "pattern": "動詞語幹 + -(으)면 되다",
    "meaning": "只要…就可以了",
    "explanation": "告訴對方該怎麼做、這樣做就行。沒有收音接 -면 돼요（맡기다 → 맡기시면 돼요），有收音接 -으면 돼요（먹다 → 먹으면 돼요）。問「該怎麼做？」可以說 어떻게 하면 돼요?。",
    "extra_example_ko": "이 버튼을 누르면 돼요.",
    "extra_example_zh": "按這個按鈕就可以了。"
   }
  ]
 },
 {
  "article_id": "art_208",
  "level": 2,
  "topic": "機場出入境與搭機流程",
  "title_ko": "공항에서",
  "title_zh": "在機場",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "직원",
    "ko": "여권하고 항공권을 보여 주세요.",
    "zh": "請出示護照和機票。",
    "target_words": [
     {
      "surface": "여권하고",
      "lemma": "여권",
      "vocab_id": "v_2267"
     },
     {
      "surface": "항공권을",
      "lemma": "항공권",
      "vocab_id": "v_2269"
     },
     {
      "surface": "보여",
      "lemma": "보다",
      "vocab_id": "v_1753"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": "직원",
    "ko": "창가하고 통로 중에서 어디가 좋으세요?",
    "zh": "靠窗和走道，您想要哪一邊？",
    "target_words": [
     {
      "surface": "창가하고",
      "lemma": "창가",
      "vocab_id": "v_2285"
     },
     {
      "surface": "통로",
      "lemma": "통로",
      "vocab_id": "v_2286"
     },
     {
      "surface": "어디가",
      "lemma": "어디",
      "vocab_id": "v_1225"
     },
     {
      "surface": "좋으세요",
      "lemma": "좋다",
      "vocab_id": "v_1783"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 3,
    "speaker": "손님",
    "ko": "창가로 주세요. 그리고 이 가방을 부치고 싶어요.",
    "zh": "請給我靠窗。還有我想託運這個包包。",
    "target_words": [
     {
      "surface": "창가로",
      "lemma": "창가",
      "vocab_id": "v_2285"
     },
     {
      "surface": "주세요",
      "lemma": "주다",
      "vocab_id": "v_1447"
     },
     {
      "surface": "그리고",
      "lemma": "그리고",
      "vocab_id": "v_1839"
     },
     {
      "surface": "가방을",
      "lemma": "가방",
      "vocab_id": "v_1146"
     },
     {
      "surface": "부치고",
      "lemma": "부치다",
      "vocab_id": "v_2137"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": "직원",
    "ko": "무게를 초과했기 때문에 추가 요금이 있어요.",
    "zh": "因為超重了，所以要加收費用。",
    "target_words": [
     {
      "surface": "무게를",
      "lemma": "무게",
      "vocab_id": "v_2126"
     },
     {
      "surface": "초과",
      "lemma": "초과",
      "vocab_id": "v_2281"
     },
     {
      "surface": "추가",
      "lemma": "추가",
      "vocab_id": "v_2261"
     },
     {
      "surface": "요금이",
      "lemma": "요금",
      "vocab_id": "v_2134"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": [
     "g_215"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": "직원",
    "ko": "그리고 보조배터리는 부치면 안 되니까 기내에 가지고 타세요.",
    "zh": "還有，行動電源不能託運，請帶上飛機。",
    "target_words": [
     {
      "surface": "그리고",
      "lemma": "그리고",
      "vocab_id": "v_1839"
     },
     {
      "surface": "보조배터리는",
      "lemma": "보조배터리",
      "vocab_id": "new_01"
     },
     {
      "surface": "부치면",
      "lemma": "부치다",
      "vocab_id": "v_2137"
     },
     {
      "surface": "기내에",
      "lemma": "기내",
      "vocab_id": "v_2282"
     },
     {
      "surface": "가지고",
      "lemma": "가지다",
      "vocab_id": "v_1774"
     },
     {
      "surface": "타세요",
      "lemma": "타다",
      "vocab_id": "v_1255"
     }
    ],
    "grammar_ids": [
     "g_216"
    ]
   },
   {
    "sentence_index": 6,
    "speaker": "직원",
    "ko": "액체는 백 밀리리터를 넘으면 안 돼요. 탑승구는 십오 번이에요.",
    "zh": "液體不能超過一百毫升。登機門是十五號。",
    "target_words": [
     {
      "surface": "액체는",
      "lemma": "액체",
      "vocab_id": "v_2300"
     },
     {
      "surface": "백",
      "lemma": "백",
      "vocab_id": "v_1080"
     },
     {
      "surface": "넘으면",
      "lemma": "넘다",
      "vocab_id": "new_02"
     },
     {
      "surface": "탑승구는",
      "lemma": "탑승구",
      "vocab_id": "v_2271"
     },
     {
      "surface": "번이에요",
      "lemma": "번",
      "vocab_id": "v_1099"
     }
    ],
    "grammar_ids": [
     "g_216"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "보조배터리",
    "pos": "名詞",
    "hanja": "補助",
    "meaning_zh": "行動電源"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "넘다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "超過、越過"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_215",
    "pattern": "動詞／形容詞語幹 + -기 때문에",
    "meaning": "因為…（所以）",
    "explanation": "說明原因，語氣比 -아서/어서 更正式、更強調原因。不管有沒有收音都接 -기 때문에；過去的原因用 -았/었기 때문에（초과했기 때문에）。名詞接 때문에：태풍 때문에（因為颱風）。後面不能接命令或提議。",
    "extra_example_ko": "비행기가 지연됐기 때문에 늦게 도착했어요.",
    "extra_example_zh": "因為飛機延誤，所以很晚才到。"
   },
   {
    "grammar_id": "g_216",
    "pattern": "動詞語幹 + -(으)면 안 되다",
    "meaning": "不可以…、不能…",
    "explanation": "表示禁止。沒有收音接 -면 안 돼요（부치다 → 부치면 안 돼요），有收音接 -으면 안 돼요（넘다 → 넘으면 안 돼요）。和 -아도/어도 되다（可以…）是一組：여기서 먹어도 돼요?（可以吃嗎？）→ 아니요, 먹으면 안 돼요。",
    "extra_example_ko": "기내에서 담배를 피우면 안 돼요.",
    "extra_example_zh": "在飛機上不可以抽菸。"
   }
  ]
 },
 {
  "article_id": "art_209",
  "level": 2,
  "topic": "搭乘大眾運輸與轉乘",
  "title_ko": "처음 혼자 탄 지하철",
  "title_zh": "第一次自己搭地鐵",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": null,
    "ko": "어제 처음으로 혼자 지하철을 탔어요.",
    "zh": "昨天第一次自己一個人搭地鐵。",
    "target_words": [
     {
      "surface": "어제",
      "lemma": "어제",
      "vocab_id": "v_1819"
     },
     {
      "surface": "처음으로",
      "lemma": "처음",
      "vocab_id": "v_1837"
     },
     {
      "surface": "혼자",
      "lemma": "혼자",
      "vocab_id": "v_1608"
     },
     {
      "surface": "지하철을",
      "lemma": "지하철",
      "vocab_id": "v_1241"
     },
     {
      "surface": "탔어요",
      "lemma": "타다",
      "vocab_id": "v_1255"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": null,
    "ko": "먼저 교통카드를 충전하고 개찰구에서 카드를 찍었어요.",
    "zh": "先幫交通卡加值，然後在閘門刷了卡。",
    "target_words": [
     {
      "surface": "먼저",
      "lemma": "먼저",
      "vocab_id": "v_1826"
     },
     {
      "surface": "교통카드를",
      "lemma": "교통카드",
      "vocab_id": "v_2305"
     },
     {
      "surface": "충전하고",
      "lemma": "충전하다",
      "vocab_id": "v_2306"
     },
     {
      "surface": "개찰구에서",
      "lemma": "개찰구",
      "vocab_id": "v_2320"
     },
     {
      "surface": "카드를",
      "lemma": "카드",
      "vocab_id": "v_1461"
     },
     {
      "surface": "찍었어요",
      "lemma": "찍다",
      "vocab_id": "v_1591"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 3,
    "speaker": null,
    "ko": "그런데 노선도를 보다가 방향을 잘못 봐서 반대편 열차를 탔어요.",
    "zh": "可是看路線圖的時候看錯了方向，搭到反方向的列車。",
    "target_words": [
     {
      "surface": "그런데",
      "lemma": "그런데",
      "vocab_id": "v_1841"
     },
     {
      "surface": "노선도를",
      "lemma": "노선도",
      "vocab_id": "v_2311"
     },
     {
      "surface": "보다가",
      "lemma": "보다",
      "vocab_id": "v_1753"
     },
     {
      "surface": "방향을",
      "lemma": "방향",
      "vocab_id": "v_2321"
     },
     {
      "surface": "잘못",
      "lemma": "잘못",
      "vocab_id": "new_01"
     },
     {
      "surface": "봐서",
      "lemma": "보다",
      "vocab_id": "v_1753"
     },
     {
      "surface": "반대편",
      "lemma": "반대편",
      "vocab_id": "v_2322"
     },
     {
      "surface": "탔어요",
      "lemma": "타다",
      "vocab_id": "v_1255"
     }
    ],
    "grammar_ids": [
     "g_217"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": null,
    "ko": "다음 역에서 내려서 갈아탔는데 출퇴근 시간이라서 너무 붐볐어요.",
    "zh": "在下一站下車換車，但因為是上下班時間，非常擁擠。",
    "target_words": [
     {
      "surface": "다음",
      "lemma": "다음",
      "vocab_id": "v_1827"
     },
     {
      "surface": "역에서",
      "lemma": "역",
      "vocab_id": "v_1251"
     },
     {
      "surface": "내려서",
      "lemma": "내리다",
      "vocab_id": "v_1256"
     },
     {
      "surface": "갈아탔는데",
      "lemma": "갈아타다",
      "vocab_id": "v_2308"
     },
     {
      "surface": "출퇴근",
      "lemma": "출퇴근",
      "vocab_id": "v_2324"
     },
     {
      "surface": "시간이라서",
      "lemma": "시간",
      "vocab_id": "v_1116"
     },
     {
      "surface": "너무",
      "lemma": "너무",
      "vocab_id": "v_1403"
     },
     {
      "surface": "붐볐어요",
      "lemma": "붐비다",
      "vocab_id": "v_2326"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": null,
    "ko": "그래서 학교까지 가는 데 한 시간이나 걸렸어요.",
    "zh": "所以到學校花了一個小時之久。",
    "target_words": [
     {
      "surface": "그래서",
      "lemma": "그래서",
      "vocab_id": "v_1840"
     },
     {
      "surface": "학교까지",
      "lemma": "학교",
      "vocab_id": "v_1273"
     },
     {
      "surface": "가는",
      "lemma": "가다",
      "vocab_id": "v_1751"
     },
     {
      "surface": "시간이나",
      "lemma": "시간",
      "vocab_id": "v_1116"
     },
     {
      "surface": "걸렸어요",
      "lemma": "걸리다",
      "vocab_id": "v_1264"
     }
    ],
    "grammar_ids": [
     "g_218"
    ]
   },
   {
    "sentence_index": 6,
    "speaker": null,
    "ko": "다음에는 길찾기 앱으로 미리 확인하고 여유 있게 출발할 거예요.",
    "zh": "下次要先用路線查詢 App 確認，提早一點出門。",
    "target_words": [
     {
      "surface": "다음에는",
      "lemma": "다음",
      "vocab_id": "v_1827"
     },
     {
      "surface": "길찾기",
      "lemma": "길찾기",
      "vocab_id": "v_2337"
     },
     {
      "surface": "미리",
      "lemma": "미리",
      "vocab_id": "v_1748"
     },
     {
      "surface": "확인하고",
      "lemma": "확인하다",
      "vocab_id": "v_2105"
     },
     {
      "surface": "여유",
      "lemma": "여유",
      "vocab_id": "new_02"
     },
     {
      "surface": "출발할",
      "lemma": "출발하다",
      "vocab_id": "v_1259"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "잘못",
    "pos": "副詞／名詞",
    "hanja": null,
    "meaning_zh": "錯、弄錯；過錯"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "여유",
    "pos": "名詞",
    "hanja": "餘裕",
    "meaning_zh": "餘裕、從容（여유 있게：從容地、提早）"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_217",
    "pattern": "動詞語幹 + -다가",
    "meaning": "（正在）…的時候，（轉而／中途發生）…",
    "explanation": "表示一個動作進行到一半，轉換成另一個動作，或在過程中發生了某件事：노선도를 보다가 방향을 잘못 봤어요（看路線圖的時候看錯方向）。不管有沒有收音都接 -다가，口語常省略成 -다。前後兩句的主詞要相同。",
    "extra_example_ko": "버스를 기다리다가 친구를 만났어요.",
    "extra_example_zh": "等公車的時候遇到了朋友。"
   },
   {
    "grammar_id": "g_218",
    "pattern": "動詞語幹 + -는 데 (時間／錢) 걸리다／들다",
    "meaning": "做…要花（多少時間／錢）",
    "explanation": "這裡的 데 是「做…這件事」的意思，後面接 걸리다（花時間）或 들다（花錢）：학교까지 가는 데 한 시간 걸려요（到學校要花一小時）。不管有沒有收音都接 -는 데。注意 데 前面要空一格。",
    "extra_example_ko": "이사하는 데 돈이 많이 들었어요.",
    "extra_example_zh": "搬家花了很多錢。"
   }
  ]
 },
 {
  "article_id": "art_210",
  "level": 2,
  "topic": "租屋看房與生活水電費",
  "title_ko": "원룸 구하기",
  "title_zh": "找套房",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "손님",
    "ko": "학교 근처에서 원룸을 구하고 있는데 월세가 얼마예요?",
    "zh": "我正在學校附近找套房，月租多少？",
    "target_words": [
     {
      "surface": "학교",
      "lemma": "학교",
      "vocab_id": "v_1273"
     },
     {
      "surface": "근처에서",
      "lemma": "근처",
      "vocab_id": "v_1218"
     },
     {
      "surface": "원룸을",
      "lemma": "원룸",
      "vocab_id": "v_2343"
     },
     {
      "surface": "구하고",
      "lemma": "구하다",
      "vocab_id": "v_2374"
     },
     {
      "surface": "월세가",
      "lemma": "월세",
      "vocab_id": "v_2345"
     },
     {
      "surface": "얼마예요",
      "lemma": "얼마",
      "vocab_id": "v_1448"
     }
    ],
    "grammar_ids": [
     "g_219"
    ]
   },
   {
    "sentence_index": 2,
    "speaker": "부동산",
    "ko": "보증금 오백만 원에 월세 오십만 원이에요. 관리비는 따로 내야 해요.",
    "zh": "押金五百萬韓元、月租五十萬韓元。管理費要另外付。",
    "target_words": [
     {
      "surface": "보증금",
      "lemma": "보증금",
      "vocab_id": "v_2347"
     },
     {
      "surface": "원에",
      "lemma": "원",
      "vocab_id": "v_1449"
     },
     {
      "surface": "월세",
      "lemma": "월세",
      "vocab_id": "v_2345"
     },
     {
      "surface": "원이에요",
      "lemma": "원",
      "vocab_id": "v_1449"
     },
     {
      "surface": "관리비는",
      "lemma": "관리비",
      "vocab_id": "v_2353"
     },
     {
      "surface": "따로",
      "lemma": "따로",
      "vocab_id": "new_01"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 3,
    "speaker": "손님",
    "ko": "옵션은 뭐가 있어요?",
    "zh": "有附哪些家具家電？",
    "target_words": [
     {
      "surface": "옵션은",
      "lemma": "옵션",
      "vocab_id": "v_2360"
     },
     {
      "surface": "뭐가",
      "lemma": "무엇",
      "vocab_id": "v_1013"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": "부동산",
    "ko": "침대, 냉장고, 세탁기가 다 있는 풀옵션이에요. 역세권이라서 교통도 편리해요.",
    "zh": "床、冰箱、洗衣機都有，是全配的。在捷運站附近，交通也很方便。",
    "target_words": [
     {
      "surface": "침대",
      "lemma": "침대",
      "vocab_id": "v_1186"
     },
     {
      "surface": "냉장고",
      "lemma": "냉장고",
      "vocab_id": "v_1191"
     },
     {
      "surface": "세탁기가",
      "lemma": "세탁기",
      "vocab_id": "v_1193"
     },
     {
      "surface": "다",
      "lemma": "다",
      "vocab_id": "v_1472"
     },
     {
      "surface": "있는",
      "lemma": "있다",
      "vocab_id": "v_1062"
     },
     {
      "surface": "풀옵션이에요",
      "lemma": "풀옵션",
      "vocab_id": "v_2361"
     },
     {
      "surface": "역세권이라서",
      "lemma": "역세권",
      "vocab_id": "v_2372"
     },
     {
      "surface": "교통도",
      "lemma": "교통",
      "vocab_id": "v_1239"
     },
     {
      "surface": "편리해요",
      "lemma": "편리하다",
      "vocab_id": "v_1809"
     }
    ],
    "grammar_ids": [
     "g_219"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": "손님",
    "ko": "햇볕은 잘 들어요? 그리고 겨울에 가스비는 대략 얼마나 나와요?",
    "zh": "日照好嗎？還有冬天瓦斯費大概要多少？",
    "target_words": [
     {
      "surface": "햇볕은",
      "lemma": "햇볕",
      "vocab_id": "v_2362"
     },
     {
      "surface": "그리고",
      "lemma": "그리고",
      "vocab_id": "v_1839"
     },
     {
      "surface": "겨울에",
      "lemma": "겨울",
      "vocab_id": "v_1549"
     },
     {
      "surface": "가스비는",
      "lemma": "가스비",
      "vocab_id": "v_2356"
     },
     {
      "surface": "대략",
      "lemma": "대략",
      "vocab_id": "new_02"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": "손님",
    "ko": "남향이라서 밝고 마음에 들어요. 이 집으로 계약하기로 했어요.",
    "zh": "朝南很明亮，我很喜歡。決定簽這間了。",
    "target_words": [
     {
      "surface": "남향이라서",
      "lemma": "남향",
      "vocab_id": "v_2363"
     },
     {
      "surface": "밝고",
      "lemma": "밝다",
      "vocab_id": "v_1539"
     },
     {
      "surface": "마음에",
      "lemma": "마음",
      "vocab_id": "v_1711"
     },
     {
      "surface": "집으로",
      "lemma": "집",
      "vocab_id": "v_1171"
     },
     {
      "surface": "계약",
      "lemma": "계약",
      "vocab_id": "v_2351"
     }
    ],
    "grammar_ids": [
     "g_220"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "따로",
    "pos": "副詞",
    "hanja": null,
    "meaning_zh": "另外、分開"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "대략",
    "pos": "副詞",
    "hanja": "大略",
    "meaning_zh": "大概、大約"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_219",
    "pattern": "動詞語幹 + -는데／形容詞語幹 + -(으)ㄴ데（說明背景）",
    "meaning": "…，（接著說主要的事）",
    "explanation": "先說明背景或情況，再接著問問題、提出請求或說重點：원룸을 구하고 있는데 월세가 얼마예요?（我在找套房，月租多少？）。動詞接 -는데，形容詞沒有收音接 -ㄴ데、有收音接 -은데，名詞接 -인데（역세권인데）。也可以表示前後對比（「…，但是…」）。",
    "extra_example_ko": "오늘 비가 오는데 우산 있어요?",
    "extra_example_zh": "今天下雨，你有傘嗎？"
   },
   {
    "grammar_id": "g_220",
    "pattern": "動詞語幹 + -기로 하다",
    "meaning": "決定…、約好…",
    "explanation": "表示做了決定，或和別人約定好：계약하기로 했어요（決定簽約了）。不管有沒有收音都接 -기로 하다，通常用過去式 -기로 했어요。和朋友約好一起做某事也用它：같이 이사하기로 했어요（約好一起搬家）。",
    "extra_example_ko": "다음 달부터 운동하기로 했어요.",
    "extra_example_zh": "我決定從下個月開始運動。"
   }
  ]
 },
 {
  "article_id": "art_211",
  "level": 2,
  "topic": "家務分工與打掃清潔",
  "title_ko": "우리 집 대청소",
  "title_zh": "我們家的大掃除",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "엄마",
    "ko": "오늘은 대청소를 하는 날이에요. 집안일을 같이 분담해요.",
    "zh": "今天是大掃除的日子。我們一起分擔家事吧。",
    "target_words": [
     {
      "surface": "오늘은",
      "lemma": "오늘",
      "vocab_id": "v_1817"
     },
     {
      "surface": "대청소를",
      "lemma": "대청소",
      "vocab_id": "v_2416"
     },
     {
      "surface": "하는",
      "lemma": "하다",
      "vocab_id": "v_1755"
     },
     {
      "surface": "날이에요",
      "lemma": "날",
      "vocab_id": "v_1577"
     },
     {
      "surface": "집안일을",
      "lemma": "집안일",
      "vocab_id": "v_2407"
     },
     {
      "surface": "같이",
      "lemma": "같이",
      "vocab_id": "v_1064"
     },
     {
      "surface": "분담해요",
      "lemma": "분담하다",
      "vocab_id": "v_2408"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": "아들",
    "ko": "저는 음악을 들으면서 청소기를 돌릴게요.",
    "zh": "我一邊聽音樂一邊用吸塵器吸地。",
    "target_words": [
     {
      "surface": "저는",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "음악을",
      "lemma": "음악",
      "vocab_id": "v_1581"
     },
     {
      "surface": "들으면서",
      "lemma": "듣다",
      "vocab_id": "v_1754"
     },
     {
      "surface": "청소기를",
      "lemma": "청소기",
      "vocab_id": "v_2382"
     }
    ],
    "grammar_ids": [
     "g_221"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": "엄마",
    "ko": "좋아요. 아빠는 설거지를 하고 저는 빨래를 할게요.",
    "zh": "好。爸爸洗碗，我來洗衣服。",
    "target_words": [
     {
      "surface": "좋아요",
      "lemma": "좋다",
      "vocab_id": "v_1783"
     },
     {
      "surface": "아빠는",
      "lemma": "아빠",
      "vocab_id": "v_1038"
     },
     {
      "surface": "설거지를",
      "lemma": "설거지",
      "vocab_id": "v_2385"
     },
     {
      "surface": "하고",
      "lemma": "하다",
      "vocab_id": "v_1755"
     },
     {
      "surface": "저는",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "빨래를",
      "lemma": "빨래",
      "vocab_id": "v_2383"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": "딸",
    "ko": "저는 쓰레기를 분리수거해서 버릴게요.",
    "zh": "我把垃圾分類好拿去丟。",
    "target_words": [
     {
      "surface": "저는",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "쓰레기를",
      "lemma": "쓰레기",
      "vocab_id": "v_2390"
     },
     {
      "surface": "분리수거",
      "lemma": "분리수거",
      "vocab_id": "v_2392"
     },
     {
      "surface": "버릴게요",
      "lemma": "버리다",
      "vocab_id": "v_2391"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": "엄마",
    "ko": "빨래가 다 마르면 옷을 개서 옷장에 넣어 놓으세요.",
    "zh": "衣服乾了以後，請摺好放進衣櫃裡。",
    "target_words": [
     {
      "surface": "빨래가",
      "lemma": "빨래",
      "vocab_id": "v_2383"
     },
     {
      "surface": "다",
      "lemma": "다",
      "vocab_id": "v_1472"
     },
     {
      "surface": "옷을",
      "lemma": "옷",
      "vocab_id": "v_1477"
     },
     {
      "surface": "개서",
      "lemma": "개다",
      "vocab_id": "v_2398"
     },
     {
      "surface": "옷장에",
      "lemma": "옷장",
      "vocab_id": "v_1189"
     },
     {
      "surface": "넣어",
      "lemma": "넣다",
      "vocab_id": "v_1776"
     }
    ],
    "grammar_ids": [
     "g_222"
    ]
   },
   {
    "sentence_index": 6,
    "speaker": "아들",
    "ko": "다 같이 하니까 금방 끝났어요. 집이 훨씬 깔끔해졌어요!",
    "zh": "大家一起做，很快就做完了。家裡變得整潔多了！",
    "target_words": [
     {
      "surface": "다",
      "lemma": "다",
      "vocab_id": "v_1472"
     },
     {
      "surface": "같이",
      "lemma": "같이",
      "vocab_id": "v_1064"
     },
     {
      "surface": "금방",
      "lemma": "금방",
      "vocab_id": "new_01"
     },
     {
      "surface": "끝났어요",
      "lemma": "끝나다",
      "vocab_id": "v_1170"
     },
     {
      "surface": "집이",
      "lemma": "집",
      "vocab_id": "v_1171"
     },
     {
      "surface": "훨씬",
      "lemma": "훨씬",
      "vocab_id": "new_02"
     },
     {
      "surface": "깔끔해졌어요",
      "lemma": "깔끔하다",
      "vocab_id": "v_2411"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "금방",
    "pos": "副詞",
    "hanja": "今方",
    "meaning_zh": "很快、馬上、剛剛"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "훨씬",
    "pos": "副詞",
    "hanja": null,
    "meaning_zh": "（比較）…得多、更加"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_221",
    "pattern": "動詞語幹 + -(으)면서",
    "meaning": "一邊…一邊…",
    "explanation": "兩個動作同時進行。沒有收音接 -면서（보다 → 보면서），有收音接 -으면서（먹다 → 먹으면서）；ㄷ 不規則的 듣다 變成 들으면서。前後兩個動作要是同一個人做的。",
    "extra_example_ko": "저는 커피를 마시면서 신문을 읽어요.",
    "extra_example_zh": "我一邊喝咖啡一邊看報紙。"
   },
   {
    "grammar_id": "g_222",
    "pattern": "動詞語幹 + -아/어 놓다（두다）",
    "meaning": "（事先）做好…放著",
    "explanation": "表示把動作做完，讓結果保持著，常是為了之後方便：넣어 놓으세요（放進去擺好）、예약해 놓았어요（先訂好了）。接法和 -아요/어요 一樣。-아/어 두다 意思差不多，語氣稍微正式。",
    "extra_example_ko": "손님이 오기 전에 음식을 만들어 놓았어요.",
    "extra_example_zh": "客人來之前先把菜做好了。"
   }
  ]
 },
 {
  "article_id": "art_212",
  "level": 2,
  "topic": "料理步驟與廚房用具",
  "title_ko": "떡볶이 만들기",
  "title_zh": "做辣炒年糕",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": null,
    "ko": "오늘은 집에서 떡볶이를 만들어 봤어요.",
    "zh": "今天試著在家做了辣炒年糕。",
    "target_words": [
     {
      "surface": "오늘은",
      "lemma": "오늘",
      "vocab_id": "v_1817"
     },
     {
      "surface": "집에서",
      "lemma": "집",
      "vocab_id": "v_1171"
     },
     {
      "surface": "떡볶이를",
      "lemma": "떡볶이",
      "vocab_id": "v_1347"
     },
     {
      "surface": "만들어",
      "lemma": "만들다",
      "vocab_id": "v_1760"
     },
     {
      "surface": "봤어요",
      "lemma": "보다",
      "vocab_id": "v_1753"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": null,
    "ko": "먼저 재료를 준비하고 양파와 어묵을 먹기 좋게 썰었어요.",
    "zh": "先準備好食材，把洋蔥和魚板切成方便吃的大小。",
    "target_words": [
     {
      "surface": "먼저",
      "lemma": "먼저",
      "vocab_id": "v_1826"
     },
     {
      "surface": "재료를",
      "lemma": "재료",
      "vocab_id": "v_2430"
     },
     {
      "surface": "준비하고",
      "lemma": "준비하다",
      "vocab_id": "v_2500"
     },
     {
      "surface": "양파와",
      "lemma": "양파",
      "vocab_id": "v_1430"
     },
     {
      "surface": "어묵을",
      "lemma": "어묵",
      "vocab_id": "v_1369"
     },
     {
      "surface": "좋게",
      "lemma": "좋다",
      "vocab_id": "v_1783"
     },
     {
      "surface": "썰었어요",
      "lemma": "썰다",
      "vocab_id": "v_2438"
     }
    ],
    "grammar_ids": [
     "g_224"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": null,
    "ko": "냄비에 물을 붓고 고추장, 간장, 설탕을 넣어서 잘 섞었어요.",
    "zh": "在鍋裡倒水，加入辣椒醬、醬油、糖，攪拌均勻。",
    "target_words": [
     {
      "surface": "냄비에",
      "lemma": "냄비",
      "vocab_id": "v_2419"
     },
     {
      "surface": "물을",
      "lemma": "물",
      "vocab_id": "v_1308"
     },
     {
      "surface": "고추장",
      "lemma": "고추장",
      "vocab_id": "v_2433"
     },
     {
      "surface": "간장",
      "lemma": "간장",
      "vocab_id": "v_2432"
     },
     {
      "surface": "설탕을",
      "lemma": "설탕",
      "vocab_id": "v_1329"
     },
     {
      "surface": "넣어서",
      "lemma": "넣다",
      "vocab_id": "v_1776"
     },
     {
      "surface": "섞었어요",
      "lemma": "섞다",
      "vocab_id": "v_2446"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": null,
    "ko": "물이 끓으면 떡과 어묵을 넣고 떡이 부드러워질 때까지 끓였어요.",
    "zh": "水滾了就放年糕和魚板，煮到年糕變軟為止。",
    "target_words": [
     {
      "surface": "물이",
      "lemma": "물",
      "vocab_id": "v_1308"
     },
     {
      "surface": "떡과",
      "lemma": "떡",
      "vocab_id": "v_1361"
     },
     {
      "surface": "어묵을",
      "lemma": "어묵",
      "vocab_id": "v_1369"
     },
     {
      "surface": "넣고",
      "lemma": "넣다",
      "vocab_id": "v_1776"
     },
     {
      "surface": "떡이",
      "lemma": "떡",
      "vocab_id": "v_1361"
     },
     {
      "surface": "부드러워질",
      "lemma": "부드럽다",
      "vocab_id": "v_1812"
     },
     {
      "surface": "끓였어요",
      "lemma": "끓이다",
      "vocab_id": "v_2442"
     }
    ],
    "grammar_ids": [
     "g_223"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": null,
    "ko": "마지막으로 간을 보고 소금을 살짝 넣었어요.",
    "zh": "最後試一下鹹淡，再加了一點點鹽。",
    "target_words": [
     {
      "surface": "마지막으로",
      "lemma": "마지막",
      "vocab_id": "v_1838"
     },
     {
      "surface": "간을",
      "lemma": "간",
      "vocab_id": "v_2452"
     },
     {
      "surface": "보고",
      "lemma": "보다",
      "vocab_id": "v_1753"
     },
     {
      "surface": "소금을",
      "lemma": "소금",
      "vocab_id": "v_1442"
     },
     {
      "surface": "살짝",
      "lemma": "살짝",
      "vocab_id": "new_01"
     },
     {
      "surface": "넣었어요",
      "lemma": "넣다",
      "vocab_id": "v_1776"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": null,
    "ko": "맛있어서 가족들이 아주 좋아했어요. 다음에는 다른 레시피도 도전해 볼 거예요.",
    "zh": "很好吃，家人都很喜歡。下次要挑戰別的食譜。",
    "target_words": [
     {
      "surface": "맛있어서",
      "lemma": "맛있다",
      "vocab_id": "v_1380"
     },
     {
      "surface": "가족들이",
      "lemma": "가족",
      "vocab_id": "v_1035"
     },
     {
      "surface": "아주",
      "lemma": "아주",
      "vocab_id": "v_3103"
     },
     {
      "surface": "좋아했어요",
      "lemma": "좋아하다",
      "vocab_id": "v_1602"
     },
     {
      "surface": "다음에는",
      "lemma": "다음",
      "vocab_id": "v_1827"
     },
     {
      "surface": "다른",
      "lemma": "다르다",
      "vocab_id": "v_1794"
     },
     {
      "surface": "레시피도",
      "lemma": "레시피",
      "vocab_id": "v_2453"
     },
     {
      "surface": "도전해",
      "lemma": "도전하다",
      "vocab_id": "new_02"
     },
     {
      "surface": "볼",
      "lemma": "보다",
      "vocab_id": "v_1753"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "살짝",
    "pos": "副詞",
    "hanja": null,
    "meaning_zh": "稍微、輕輕地"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "도전하다",
    "pos": "動詞",
    "hanja": "挑戰",
    "meaning_zh": "挑戰"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_223",
    "pattern": "動詞／形容詞語幹 + -(으)ㄹ 때까지",
    "meaning": "直到…為止",
    "explanation": "表示一直做到某個狀態或時間點。沒有收音接 -ㄹ 때까지（부드러워지다 → 부드러워질 때까지），有收音接 -을 때까지（익다 → 익을 때까지）。名詞直接接 까지：다섯 시까지。",
    "extra_example_ko": "고기가 다 익을 때까지 구우세요.",
    "extra_example_zh": "請烤到肉全熟為止。"
   },
   {
    "grammar_id": "g_224",
    "pattern": "形容詞語幹 + -게",
    "meaning": "…地（把形容詞變成副詞）",
    "explanation": "把形容詞變成修飾動作的副詞：좋다 → 좋게、맛있다 → 맛있게、작다 → 작게、얇다 → 얇게。不管有沒有收音都接 -게。먹기 좋게 썰다＝切成方便吃的樣子；맛있게 드세요＝請好好享用。",
    "extra_example_ko": "양파를 얇게 썰어 주세요.",
    "extra_example_zh": "請把洋蔥切成薄片。"
   }
  ]
 },
 {
  "article_id": "art_213",
  "level": 2,
  "topic": "節日慶祝與送禮文化",
  "title_ko": "한국의 설날",
  "title_zh": "韓國的春節",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": null,
    "ko": "한국에서 큰 명절은 설날과 추석이에요.",
    "zh": "韓國的大節日是春節和中秋節。",
    "target_words": [
     {
      "surface": "한국에서",
      "lemma": "한국",
      "vocab_id": "v_1018"
     },
     {
      "surface": "큰",
      "lemma": "크다",
      "vocab_id": "v_1529"
     },
     {
      "surface": "명절은",
      "lemma": "명절",
      "vocab_id": "v_2457"
     },
     {
      "surface": "설날과",
      "lemma": "설날",
      "vocab_id": "v_2458"
     },
     {
      "surface": "추석이에요",
      "lemma": "추석",
      "vocab_id": "v_2459"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": null,
    "ko": "설날마다 가족들이 고향에 모여서 차례를 지내요.",
    "zh": "每年春節，家人都會回老家團聚、祭祖。",
    "target_words": [
     {
      "surface": "설날마다",
      "lemma": "설날",
      "vocab_id": "v_2458"
     },
     {
      "surface": "가족들이",
      "lemma": "가족",
      "vocab_id": "v_1035"
     },
     {
      "surface": "고향에",
      "lemma": "고향",
      "vocab_id": "v_2466"
     },
     {
      "surface": "모여서",
      "lemma": "모이다",
      "vocab_id": "v_2493"
     },
     {
      "surface": "차례를",
      "lemma": "차례",
      "vocab_id": "v_2465"
     },
     {
      "surface": "지내요",
      "lemma": "지내다",
      "vocab_id": "new_01"
     }
    ],
    "grammar_ids": [
     "g_225"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": null,
    "ko": "아이들은 어른들께 세배를 하고 세뱃돈을 받아요.",
    "zh": "小孩向長輩拜年，拿壓歲錢。",
    "target_words": [
     {
      "surface": "아이들은",
      "lemma": "아이",
      "vocab_id": "v_1055"
     },
     {
      "surface": "어른들께",
      "lemma": "어른",
      "vocab_id": "v_2505"
     },
     {
      "surface": "세배를",
      "lemma": "세배",
      "vocab_id": "v_2461"
     },
     {
      "surface": "하고",
      "lemma": "하다",
      "vocab_id": "v_1755"
     },
     {
      "surface": "세뱃돈을",
      "lemma": "세뱃돈",
      "vocab_id": "v_2462"
     },
     {
      "surface": "받아요",
      "lemma": "받다",
      "vocab_id": "v_1721"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": null,
    "ko": "그리고 떡국을 먹으면서 새해 덕담을 나눠요.",
    "zh": "然後一邊吃年糕湯，一邊互相說新年祝福的話。",
    "target_words": [
     {
      "surface": "그리고",
      "lemma": "그리고",
      "vocab_id": "v_1839"
     },
     {
      "surface": "떡국을",
      "lemma": "떡국",
      "vocab_id": "v_2463"
     },
     {
      "surface": "먹으면서",
      "lemma": "먹다",
      "vocab_id": "v_1749"
     },
     {
      "surface": "새해",
      "lemma": "새해",
      "vocab_id": "v_2460"
     },
     {
      "surface": "덕담을",
      "lemma": "덕담",
      "vocab_id": "v_2490"
     },
     {
      "surface": "나눠요",
      "lemma": "나누다",
      "vocab_id": "v_2525"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": null,
    "ko": "올해 설날 연휴에는 저도 한국 친구 집에 갈 거예요.",
    "zh": "今年春節連假我也要去韓國朋友家。",
    "target_words": [
     {
      "surface": "올해",
      "lemma": "올해",
      "vocab_id": "v_1831"
     },
     {
      "surface": "설날",
      "lemma": "설날",
      "vocab_id": "v_2458"
     },
     {
      "surface": "연휴에는",
      "lemma": "연휴",
      "vocab_id": "v_2479"
     },
     {
      "surface": "저도",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "한국",
      "lemma": "한국",
      "vocab_id": "v_1018"
     },
     {
      "surface": "친구",
      "lemma": "친구",
      "vocab_id": "v_1056"
     },
     {
      "surface": "집에",
      "lemma": "집",
      "vocab_id": "v_1171"
     },
     {
      "surface": "갈",
      "lemma": "가다",
      "vocab_id": "v_1751"
     }
    ],
    "grammar_ids": [
     "g_226"
    ]
   },
   {
    "sentence_index": 6,
    "speaker": null,
    "ko": "친구 부모님께 드릴 선물로 과일 상자를 정성껏 준비했어요.",
    "zh": "用心準備了一盒水果，要送給朋友的父母當禮物。",
    "target_words": [
     {
      "surface": "친구",
      "lemma": "친구",
      "vocab_id": "v_1056"
     },
     {
      "surface": "부모님께",
      "lemma": "부모님",
      "vocab_id": "v_1040"
     },
     {
      "surface": "선물로",
      "lemma": "선물",
      "vocab_id": "v_2468"
     },
     {
      "surface": "과일",
      "lemma": "과일",
      "vocab_id": "v_1411"
     },
     {
      "surface": "상자를",
      "lemma": "상자",
      "vocab_id": "v_1458"
     },
     {
      "surface": "정성껏",
      "lemma": "정성껏",
      "vocab_id": "new_02"
     },
     {
      "surface": "준비했어요",
      "lemma": "준비하다",
      "vocab_id": "v_2500"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "지내다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "度過、過日子；舉行（祭祀）"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "정성껏",
    "pos": "副詞",
    "hanja": "精誠",
    "meaning_zh": "盡心盡力地、用心地"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_225",
    "pattern": "名詞 + 마다",
    "meaning": "每…",
    "explanation": "接在時間或名詞後面，表示「每一個都…」：설날마다（每年春節）、주말마다（每個週末）、아침마다（每天早上）、사람마다（每個人）。注意「每天」通常說 매일，「每年」說 매년 或 해마다。",
    "extra_example_ko": "추석마다 할머니 댁에 가요.",
    "extra_example_zh": "每年中秋節都去奶奶家。"
   },
   {
    "grammar_id": "g_226",
    "pattern": "動詞語幹 + -(으)ㄹ 거예요",
    "meaning": "將會…、打算…（未來）",
    "explanation": "說未來的計畫或推測。沒有收音接 -ㄹ 거예요（가다 → 갈 거예요），有收音接 -을 거예요（먹다 → 먹을 거예요）。說別人或天氣時表示推測：내일 비가 올 거예요（明天應該會下雨）。",
    "extra_example_ko": "이번 추석에는 고향에 내려갈 거예요.",
    "extra_example_zh": "這次中秋節要回老家。"
   }
  ]
 },
 {
  "article_id": "art_214",
  "level": 2,
  "topic": "邀請作客與餐桌禮儀",
  "title_ko": "친구 집 집들이",
  "title_zh": "朋友家的喬遷宴",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "민수",
    "ko": "어서 오세요! 우리 집 집들이에 와 줘서 고마워요.",
    "zh": "歡迎！謝謝你來我家的喬遷宴。",
    "target_words": [
     {
      "surface": "우리",
      "lemma": "우리",
      "vocab_id": "v_1059"
     },
     {
      "surface": "집",
      "lemma": "집",
      "vocab_id": "v_1171"
     },
     {
      "surface": "집들이에",
      "lemma": "집들이",
      "vocab_id": "v_2498"
     },
     {
      "surface": "와",
      "lemma": "오다",
      "vocab_id": "v_1752"
     },
     {
      "surface": "고마워요",
      "lemma": "고맙다",
      "vocab_id": "v_1004"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": "지민",
    "ko": "초대해 줘서 고마워요. 이건 작은 선물이에요.",
    "zh": "謝謝你邀請我。這是一點小禮物。",
    "target_words": [
     {
      "surface": "초대해",
      "lemma": "초대하다",
      "vocab_id": "v_2495"
     },
     {
      "surface": "고마워요",
      "lemma": "고맙다",
      "vocab_id": "v_1004"
     },
     {
      "surface": "작은",
      "lemma": "작다",
      "vocab_id": "v_1530"
     },
     {
      "surface": "선물이에요",
      "lemma": "선물",
      "vocab_id": "v_2468"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 3,
    "speaker": "어머니",
    "ko": "음식을 많이 차렸으니까 편하게 드세요.",
    "zh": "準備了很多菜，請隨意吃。",
    "target_words": [
     {
      "surface": "음식을",
      "lemma": "음식",
      "vocab_id": "v_1341"
     },
     {
      "surface": "많이",
      "lemma": "많이",
      "vocab_id": "v_1386"
     },
     {
      "surface": "차렸으니까",
      "lemma": "차리다",
      "vocab_id": "v_2501"
     },
     {
      "surface": "편하게",
      "lemma": "편하다",
      "vocab_id": "v_1701"
     },
     {
      "surface": "드세요",
      "lemma": "드시다",
      "vocab_id": "v_2506"
     }
    ],
    "grammar_ids": [
     "g_227"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": "지민",
    "ko": "잘 먹겠습니다! 어머님 요리 솜씨가 정말 좋으시네요.",
    "zh": "我要開動了！伯母的廚藝真好。",
    "target_words": [
     {
      "surface": "잘 먹겠습니다",
      "lemma": "잘 먹겠습니다",
      "vocab_id": "v_2507"
     },
     {
      "surface": "요리",
      "lemma": "요리",
      "vocab_id": "v_1374"
     },
     {
      "surface": "솜씨가",
      "lemma": "솜씨",
      "vocab_id": "v_2530"
     },
     {
      "surface": "정말",
      "lemma": "정말",
      "vocab_id": "v_3106"
     },
     {
      "surface": "좋으시네요",
      "lemma": "좋다",
      "vocab_id": "v_1783"
     }
    ],
    "grammar_ids": [
     "g_227"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": "지민",
    "ko": "한국에서는 어른이 먼저 드신 후에 먹어야 하지요?",
    "zh": "在韓國要等長輩先吃了以後才能吃，對吧？",
    "target_words": [
     {
      "surface": "한국에서는",
      "lemma": "한국",
      "vocab_id": "v_1018"
     },
     {
      "surface": "어른이",
      "lemma": "어른",
      "vocab_id": "v_2505"
     },
     {
      "surface": "먼저",
      "lemma": "먼저",
      "vocab_id": "v_1826"
     },
     {
      "surface": "드신",
      "lemma": "드시다",
      "vocab_id": "v_2506"
     },
     {
      "surface": "먹어야",
      "lemma": "먹다",
      "vocab_id": "v_1749"
     }
    ],
    "grammar_ids": [
     "g_228"
    ]
   },
   {
    "sentence_index": 6,
    "speaker": "어머니",
    "ko": "맞아요. 그리고 어르신 앞에서 술을 마실 때는 고개를 돌리고 공손하게 마셔요.",
    "zh": "對。還有在長輩面前喝酒的時候，要把頭轉過去、恭敬地喝。",
    "target_words": [
     {
      "surface": "맞아요",
      "lemma": "맞다",
      "vocab_id": "v_1796"
     },
     {
      "surface": "그리고",
      "lemma": "그리고",
      "vocab_id": "v_1839"
     },
     {
      "surface": "어르신",
      "lemma": "어르신",
      "vocab_id": "new_01"
     },
     {
      "surface": "앞에서",
      "lemma": "앞",
      "vocab_id": "v_1211"
     },
     {
      "surface": "술을",
      "lemma": "술",
      "vocab_id": "v_1400"
     },
     {
      "surface": "마실",
      "lemma": "마시다",
      "vocab_id": "v_1750"
     },
     {
      "surface": "고개를",
      "lemma": "고개",
      "vocab_id": "v_2509"
     },
     {
      "surface": "돌리고",
      "lemma": "돌리다",
      "vocab_id": "v_2510"
     },
     {
      "surface": "공손하게",
      "lemma": "공손하다",
      "vocab_id": "new_02"
     },
     {
      "surface": "마셔요",
      "lemma": "마시다",
      "vocab_id": "v_1750"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "어르신",
    "pos": "名詞",
    "hanja": null,
    "meaning_zh": "長輩、老人家（尊稱）"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "공손하다",
    "pos": "形容詞",
    "hanja": "恭遜",
    "meaning_zh": "恭敬、有禮"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_227",
    "pattern": "動詞／形容詞語幹 + -(으)시-（尊敬語）",
    "meaning": "（表示對主詞的尊敬）",
    "explanation": "說到長輩、客人做的事或狀態時，在語幹後加 -(으)시-：좋다 → 좋으세요、가다 → 가세요。有些詞有專用的敬語：먹다／마시다 → 드시다、자다 → 주무시다、있다 → 계시다、말하다 → 말씀하시다。請長輩吃東西說 드세요，不說 먹으세요。",
    "extra_example_ko": "할아버지께서 지금 주무세요.",
    "extra_example_zh": "爺爺現在在睡覺。"
   },
   {
    "grammar_id": "g_228",
    "pattern": "動詞／形容詞語幹 + -지요?（-죠?）",
    "meaning": "…對吧？、…吧？",
    "explanation": "確認自己已經知道或認為對方也同意的事：먹어야 하지요?（要先吃對吧？）。不管有沒有收音都接 -지요，口語常縮成 -죠。也可以用在溫和的提議：같이 가시죠（一起走吧）。",
    "extra_example_ko": "한국 음식이 좀 맵지요?",
    "extra_example_zh": "韓國菜有點辣，對吧？"
   }
  ]
 },
 {
  "article_id": "art_215",
  "level": 2,
  "topic": "性格特質與人物評價",
  "title_ko": "성격이 다른 두 친구",
  "title_zh": "個性不同的兩個朋友",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": null,
    "ko": "우리 반에는 성격이 다른 두 친구가 있어요.",
    "zh": "我們班有兩個個性不同的朋友。",
    "target_words": [
     {
      "surface": "우리",
      "lemma": "우리",
      "vocab_id": "v_1059"
     },
     {
      "surface": "반에는",
      "lemma": "반",
      "vocab_id": "v_1163"
     },
     {
      "surface": "성격이",
      "lemma": "성격",
      "vocab_id": "v_2533"
     },
     {
      "surface": "다른",
      "lemma": "다르다",
      "vocab_id": "v_1794"
     },
     {
      "surface": "두",
      "lemma": "둘",
      "vocab_id": "v_1104"
     },
     {
      "surface": "친구가",
      "lemma": "친구",
      "vocab_id": "v_1056"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": null,
    "ko": "민수는 활발하고 유머가 많아서 인기가 많은 편이에요.",
    "zh": "民秀很活潑又很幽默，算是很受歡迎的。",
    "target_words": [
     {
      "surface": "활발하고",
      "lemma": "활발하다",
      "vocab_id": "v_2535"
     },
     {
      "surface": "유머가",
      "lemma": "유머",
      "vocab_id": "v_2557"
     },
     {
      "surface": "많아서",
      "lemma": "많다",
      "vocab_id": "v_1785"
     },
     {
      "surface": "인기가",
      "lemma": "인기",
      "vocab_id": "v_2561"
     },
     {
      "surface": "많은",
      "lemma": "많다",
      "vocab_id": "v_1785"
     }
    ],
    "grammar_ids": [
     "g_229"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": null,
    "ko": "지은이는 조용하고 내성적이지만 꼼꼼하고 성실해요.",
    "zh": "智恩雖然安靜又內向，但很細心、做事踏實。",
    "target_words": [
     {
      "surface": "조용하고",
      "lemma": "조용하다",
      "vocab_id": "v_1799"
     },
     {
      "surface": "내성적이지만",
      "lemma": "내성적",
      "vocab_id": "v_2548"
     },
     {
      "surface": "꼼꼼하고",
      "lemma": "꼼꼼하다",
      "vocab_id": "v_2543"
     },
     {
      "surface": "성실해요",
      "lemma": "성실하다",
      "vocab_id": "v_2542"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": null,
    "ko": "민수는 지은이보다 더 덜렁대서 물건을 자주 잃어버려요.",
    "zh": "民秀比智恩更冒失，常常弄丟東西。",
    "target_words": [
     {
      "surface": "덜렁대서",
      "lemma": "덜렁대다",
      "vocab_id": "v_2544"
     },
     {
      "surface": "물건을",
      "lemma": "물건",
      "vocab_id": "v_1444"
     },
     {
      "surface": "자주",
      "lemma": "자주",
      "vocab_id": "v_1611"
     }
    ],
    "grammar_ids": [
     "g_230"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": null,
    "ko": "하지만 두 사람 다 친절하고 다른 사람을 잘 배려해요.",
    "zh": "不過兩個人都很親切，也很會體貼別人。",
    "target_words": [
     {
      "surface": "하지만",
      "lemma": "하지만",
      "vocab_id": "v_1842"
     },
     {
      "surface": "두",
      "lemma": "둘",
      "vocab_id": "v_1104"
     },
     {
      "surface": "사람",
      "lemma": "사람",
      "vocab_id": "v_1015"
     },
     {
      "surface": "다",
      "lemma": "다",
      "vocab_id": "v_1472"
     },
     {
      "surface": "친절하고",
      "lemma": "친절하다",
      "vocab_id": "v_2534"
     },
     {
      "surface": "다른",
      "lemma": "다르다",
      "vocab_id": "v_1794"
     },
     {
      "surface": "사람을",
      "lemma": "사람",
      "vocab_id": "v_1015"
     },
     {
      "surface": "배려",
      "lemma": "배려",
      "vocab_id": "v_2555"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": null,
    "ko": "장점과 단점이 서로 달라서 오히려 좋은 단짝이 됐어요.",
    "zh": "兩人的優缺點正好不同，反而成了很好的死黨。",
    "target_words": [
     {
      "surface": "장점과",
      "lemma": "장점",
      "vocab_id": "v_2559"
     },
     {
      "surface": "단점이",
      "lemma": "단점",
      "vocab_id": "v_2560"
     },
     {
      "surface": "서로",
      "lemma": "서로",
      "vocab_id": "v_3130"
     },
     {
      "surface": "달라서",
      "lemma": "다르다",
      "vocab_id": "v_1794"
     },
     {
      "surface": "오히려",
      "lemma": "오히려",
      "vocab_id": "new_01"
     },
     {
      "surface": "좋은",
      "lemma": "좋다",
      "vocab_id": "v_1783"
     },
     {
      "surface": "단짝이",
      "lemma": "단짝",
      "vocab_id": "new_02"
     },
     {
      "surface": "됐어요",
      "lemma": "되다",
      "vocab_id": "v_1743"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "오히려",
    "pos": "副詞",
    "hanja": null,
    "meaning_zh": "反而、倒不如"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "단짝",
    "pos": "名詞",
    "hanja": null,
    "meaning_zh": "最要好的朋友、死黨"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_229",
    "pattern": "動詞語幹 + -는 편이다／形容詞語幹 + -(으)ㄴ 편이다",
    "meaning": "算是…、比較…",
    "explanation": "不直接下定論，委婉地說「大致上屬於…那一類」：인기가 많은 편이에요（算是很受歡迎）。形容詞沒有收音接 -ㄴ 편이다、有收音接 -은 편이다；動詞接 -는 편이다（자주 먹는 편이에요）。描述自己的個性時很好用。",
    "extra_example_ko": "저는 성격이 급한 편이에요.",
    "extra_example_zh": "我算是個性比較急的。"
   },
   {
    "grammar_id": "g_230",
    "pattern": "名詞 + 보다 (더)",
    "meaning": "比…（更）",
    "explanation": "比較兩樣東西：A는 B보다 더 + 形容詞（A 比 B 更…）。보다 直接接在被比較的名詞後面，不管有沒有收音。더 可以省略：지하철이 버스보다 빨라요。相反「比較不…」用 덜：어제보다 덜 추워요（比昨天沒那麼冷）。",
    "extra_example_ko": "언니는 저보다 더 꼼꼼해요.",
    "extra_example_zh": "姊姊比我更細心。"
   }
  ]
 },
 {
  "article_id": "art_216",
  "level": 2,
  "topic": "人際關係與社交互動",
  "title_ko": "오해와 화해",
  "title_zh": "誤會與和好",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": null,
    "ko": "대학교에 입학하고 선배와 후배를 많이 사귀게 됐어요.",
    "zh": "上大學之後，認識了很多學長姊和學弟妹。",
    "target_words": [
     {
      "surface": "대학교에",
      "lemma": "대학교",
      "vocab_id": "v_1274"
     },
     {
      "surface": "입학",
      "lemma": "입학",
      "vocab_id": "v_2670"
     },
     {
      "surface": "선배와",
      "lemma": "선배",
      "vocab_id": "v_2571"
     },
     {
      "surface": "후배를",
      "lemma": "후배",
      "vocab_id": "v_2572"
     },
     {
      "surface": "많이",
      "lemma": "많이",
      "vocab_id": "v_1386"
     },
     {
      "surface": "사귀게",
      "lemma": "사귀다",
      "vocab_id": "v_2581"
     }
    ],
    "grammar_ids": [
     "g_232"
    ]
   },
   {
    "sentence_index": 2,
    "speaker": null,
    "ko": "그런데 지난주에 친한 친구하고 사소한 오해 때문에 싸웠어요.",
    "zh": "可是上週和好朋友因為一點小誤會吵架了。",
    "target_words": [
     {
      "surface": "그런데",
      "lemma": "그런데",
      "vocab_id": "v_1841"
     },
     {
      "surface": "친한",
      "lemma": "친하다",
      "vocab_id": "v_1804"
     },
     {
      "surface": "친구하고",
      "lemma": "친구",
      "vocab_id": "v_1056"
     },
     {
      "surface": "사소한",
      "lemma": "사소하다",
      "vocab_id": "new_01"
     },
     {
      "surface": "오해",
      "lemma": "오해",
      "vocab_id": "v_2587"
     },
     {
      "surface": "싸웠어요",
      "lemma": "싸우다",
      "vocab_id": "v_2582"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 3,
    "speaker": null,
    "ko": "친구가 왜 화가 났는지 잘 몰라서 고민을 많이 했어요.",
    "zh": "不太清楚朋友為什麼生氣，煩惱了很久。",
    "target_words": [
     {
      "surface": "친구가",
      "lemma": "친구",
      "vocab_id": "v_1056"
     },
     {
      "surface": "왜",
      "lemma": "왜",
      "vocab_id": "v_1746"
     },
     {
      "surface": "몰라서",
      "lemma": "모르다",
      "vocab_id": "v_1162"
     },
     {
      "surface": "고민을",
      "lemma": "고민",
      "vocab_id": "v_2589"
     },
     {
      "surface": "많이",
      "lemma": "많이",
      "vocab_id": "v_1386"
     },
     {
      "surface": "했어요",
      "lemma": "하다",
      "vocab_id": "v_1755"
     }
    ],
    "grammar_ids": [
     "g_231"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": null,
    "ko": "선배와 상담해서 좋은 조언을 들었어요.",
    "zh": "和學長聊過之後，聽到了很好的建議。",
    "target_words": [
     {
      "surface": "선배와",
      "lemma": "선배",
      "vocab_id": "v_2571"
     },
     {
      "surface": "상담해서",
      "lemma": "상담하다",
      "vocab_id": "v_2590"
     },
     {
      "surface": "좋은",
      "lemma": "좋다",
      "vocab_id": "v_1783"
     },
     {
      "surface": "조언을",
      "lemma": "조언",
      "vocab_id": "v_2591"
     },
     {
      "surface": "들었어요",
      "lemma": "듣다",
      "vocab_id": "v_1754"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": null,
    "ko": "다음 날 제가 먼저 친구에게 사과하고 우리는 화해했어요.",
    "zh": "隔天我先向朋友道歉，我們就和好了。",
    "target_words": [
     {
      "surface": "다음",
      "lemma": "다음",
      "vocab_id": "v_1827"
     },
     {
      "surface": "날",
      "lemma": "날",
      "vocab_id": "v_1577"
     },
     {
      "surface": "먼저",
      "lemma": "먼저",
      "vocab_id": "v_1826"
     },
     {
      "surface": "친구에게",
      "lemma": "친구",
      "vocab_id": "v_1056"
     },
     {
      "surface": "사과하고",
      "lemma": "사과하다",
      "vocab_id": "v_2585"
     },
     {
      "surface": "우리는",
      "lemma": "우리",
      "vocab_id": "v_1059"
     },
     {
      "surface": "화해했어요",
      "lemma": "화해하다",
      "vocab_id": "v_2584"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": null,
    "ko": "이번 일로 인간관계에서 대화가 얼마나 중요한지 깨달았어요.",
    "zh": "透過這件事，我體會到在人際關係中溝通有多重要。",
    "target_words": [
     {
      "surface": "이번",
      "lemma": "이번",
      "vocab_id": "v_1829"
     },
     {
      "surface": "인간관계에서",
      "lemma": "인간관계",
      "vocab_id": "v_2578"
     },
     {
      "surface": "대화가",
      "lemma": "대화",
      "vocab_id": "v_2523"
     },
     {
      "surface": "중요한지",
      "lemma": "중요하다",
      "vocab_id": "v_1798"
     },
     {
      "surface": "깨달았어요",
      "lemma": "깨닫다",
      "vocab_id": "new_02"
     }
    ],
    "grammar_ids": [
     "g_231"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "사소하다",
    "pos": "形容詞",
    "hanja": "些少",
    "meaning_zh": "瑣碎、微不足道"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "깨닫다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "領悟、體會到"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_231",
    "pattern": "動詞語幹 + -는지／形容詞語幹 + -(으)ㄴ지 + 알다／모르다",
    "meaning": "（不）知道是否…、…（疑問）",
    "explanation": "把疑問句放進句子裡當受詞，後面常接 알다、모르다、궁금하다：왜 화가 났는지 몰라요（不知道為什麼生氣）。動詞現在接 -는지，過去接 -았/었는지；形容詞沒有收音接 -ㄴ지、有收音接 -은지（중요하다 → 중요한지）。常和 누구、어디、왜、얼마나 等疑問詞一起用。",
    "extra_example_ko": "회의가 몇 시에 시작하는지 알아요?",
    "extra_example_zh": "你知道會議幾點開始嗎？"
   },
   {
    "grammar_id": "g_232",
    "pattern": "動詞語幹 + -게 되다",
    "meaning": "（結果）變得…、開始…了",
    "explanation": "表示不是自己刻意，而是因為情況、環境自然變成某種結果：사귀게 됐어요（結果交了朋友）、한국에서 살게 됐어요（變成要住在韓國）。不管有沒有收音都接 -게 되다，說已經發生的事用 -게 됐어요。",
    "extra_example_ko": "한국 드라마를 보면서 한국어를 좋아하게 됐어요.",
    "extra_example_zh": "看了韓劇之後就喜歡上韓文了。"
   }
  ]
 },
 {
  "article_id": "art_217",
  "level": 2,
  "topic": "戀愛約會與情感表達",
  "title_ko": "사귄 지 백일",
  "title_zh": "交往一百天",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "A",
    "ko": "요즘 얼굴이 밝아 보여요. 무슨 좋은 일 있어요?",
    "zh": "你最近看起來氣色很好，有什麼好事嗎？",
    "target_words": [
     {
      "surface": "요즘",
      "lemma": "요즘",
      "vocab_id": "v_1833"
     },
     {
      "surface": "얼굴이",
      "lemma": "얼굴",
      "vocab_id": "v_1649"
     },
     {
      "surface": "밝아",
      "lemma": "밝다",
      "vocab_id": "v_1539"
     },
     {
      "surface": "무슨",
      "lemma": "무슨",
      "vocab_id": "v_1747"
     },
     {
      "surface": "좋은",
      "lemma": "좋다",
      "vocab_id": "v_1783"
     },
     {
      "surface": "있어요",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": [
     "g_233"
    ]
   },
   {
    "sentence_index": 2,
    "speaker": "B",
    "ko": "사실은 소개팅에서 만난 사람하고 사귀고 있어요.",
    "zh": "其實我在和聯誼認識的人交往。",
    "target_words": [
     {
      "surface": "사실은",
      "lemma": "사실",
      "vocab_id": "new_01"
     },
     {
      "surface": "소개팅에서",
      "lemma": "소개팅",
      "vocab_id": "v_2617"
     },
     {
      "surface": "만난",
      "lemma": "만나다",
      "vocab_id": "v_1725"
     },
     {
      "surface": "사람하고",
      "lemma": "사람",
      "vocab_id": "v_1015"
     },
     {
      "surface": "사귀고",
      "lemma": "사귀다",
      "vocab_id": "v_2581"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 3,
    "speaker": "A",
    "ko": "와, 축하해요! 사귄 지 얼마나 됐어요?",
    "zh": "哇，恭喜！交往多久了？",
    "target_words": [
     {
      "surface": "축하해요",
      "lemma": "축하하다",
      "vocab_id": "v_2469"
     },
     {
      "surface": "사귄",
      "lemma": "사귀다",
      "vocab_id": "v_2581"
     },
     {
      "surface": "됐어요",
      "lemma": "되다",
      "vocab_id": "v_1743"
     }
    ],
    "grammar_ids": [
     "g_234"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": "B",
    "ko": "내일이 백일이에요. 처음 만났을 때 첫눈에 반했어요.",
    "zh": "明天就滿一百天了。第一次見面就一見鍾情。",
    "target_words": [
     {
      "surface": "내일이",
      "lemma": "내일",
      "vocab_id": "v_1818"
     },
     {
      "surface": "백일이에요",
      "lemma": "백일",
      "vocab_id": "v_2630"
     },
     {
      "surface": "처음",
      "lemma": "처음",
      "vocab_id": "v_1837"
     },
     {
      "surface": "만났을",
      "lemma": "만나다",
      "vocab_id": "v_1725"
     },
     {
      "surface": "첫눈에",
      "lemma": "첫눈",
      "vocab_id": "new_02"
     },
     {
      "surface": "반했어요",
      "lemma": "반하다",
      "vocab_id": "v_2612"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": "A",
    "ko": "백일 선물은 뭘 준비했어요?",
    "zh": "一百天的禮物準備了什麼？",
    "target_words": [
     {
      "surface": "백일",
      "lemma": "백일",
      "vocab_id": "v_2630"
     },
     {
      "surface": "선물은",
      "lemma": "선물",
      "vocab_id": "v_2468"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": "B",
    "ko": "커플링을 준비했어요. 만나면 아직도 가슴이 두근거리고 설레요.",
    "zh": "準備了情侶對戒。到現在見面還是會心跳加速、很心動。",
    "target_words": [
     {
      "surface": "커플링을",
      "lemma": "커플링",
      "vocab_id": "v_2631"
     },
     {
      "surface": "준비했어요",
      "lemma": "준비하다",
      "vocab_id": "v_2500"
     },
     {
      "surface": "만나면",
      "lemma": "만나다",
      "vocab_id": "v_1725"
     },
     {
      "surface": "아직도",
      "lemma": "아직",
      "vocab_id": "v_1835"
     },
     {
      "surface": "가슴이",
      "lemma": "가슴",
      "vocab_id": "v_1679"
     },
     {
      "surface": "두근거리고",
      "lemma": "두근거리다",
      "vocab_id": "v_2621"
     },
     {
      "surface": "설레요",
      "lemma": "설레다",
      "vocab_id": "v_2620"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "사실",
    "pos": "名詞／副詞",
    "hanja": "事實",
    "meaning_zh": "事實；其實（사실은：老實說、其實）"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "첫눈",
    "pos": "名詞",
    "hanja": null,
    "meaning_zh": "第一眼（첫눈에 반하다：一見鍾情）；初雪"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_233",
    "pattern": "形容詞語幹 + -아/어 보이다",
    "meaning": "看起來…",
    "explanation": "說從外表看到的感覺：밝아 보여요（看起來很開朗／氣色好）、피곤해 보여요（看起來很累）。接法和 -아요/어요 一樣。只能接形容詞；名詞要說「名詞 + 처럼 보이다」或「-인 것 같다」。",
    "extra_example_ko": "새 옷을 입으니까 더 어려 보여요.",
    "extra_example_zh": "穿上新衣服看起來更年輕。"
   },
   {
    "grammar_id": "g_234",
    "pattern": "動詞語幹 + -(으)ㄴ 지 + 時間 + 되다",
    "meaning": "自從…已經（多久）了",
    "explanation": "表示某件事發生後經過了多少時間：사귄 지 백일이 됐어요（交往一百天了）、한국에 온 지 일 년 됐어요（來韓國一年了）。沒有收音接 -ㄴ 지，有收音接 -은 지（먹은 지）。注意 지 前面要空一格。問「多久了？」說 얼마나 됐어요?。",
    "extra_example_ko": "한국어를 배운 지 육 개월이 됐어요.",
    "extra_example_zh": "學韓文已經六個月了。"
   }
  ]
 },
 {
  "article_id": "art_218",
  "level": 2,
  "topic": "學校生活與考試準備",
  "title_ko": "기말고사 준비",
  "title_zh": "準備期末考",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": null,
    "ko": "다음 주부터 기말고사가 시작돼요.",
    "zh": "下週開始期末考。",
    "target_words": [
     {
      "surface": "다음",
      "lemma": "다음",
      "vocab_id": "v_1827"
     },
     {
      "surface": "주부터",
      "lemma": "주",
      "vocab_id": "v_1096"
     },
     {
      "surface": "기말고사가",
      "lemma": "기말고사",
      "vocab_id": "v_2657"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": null,
    "ko": "장학금을 받으려면 성적이 좋아야 해요.",
    "zh": "想拿獎學金的話，成績就要好。",
    "target_words": [
     {
      "surface": "장학금을",
      "lemma": "장학금",
      "vocab_id": "v_2663"
     },
     {
      "surface": "받으려면",
      "lemma": "받다",
      "vocab_id": "v_1721"
     },
     {
      "surface": "성적이",
      "lemma": "성적",
      "vocab_id": "v_2660"
     },
     {
      "surface": "좋아야",
      "lemma": "좋다",
      "vocab_id": "v_1783"
     }
    ],
    "grammar_ids": [
     "g_235"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": null,
    "ko": "그래서 요즘 도서관에서 매일 열심히 복습하고 있어요.",
    "zh": "所以最近每天都在圖書館認真複習。",
    "target_words": [
     {
      "surface": "그래서",
      "lemma": "그래서",
      "vocab_id": "v_1840"
     },
     {
      "surface": "요즘",
      "lemma": "요즘",
      "vocab_id": "v_1833"
     },
     {
      "surface": "도서관에서",
      "lemma": "도서관",
      "vocab_id": "v_1278"
     },
     {
      "surface": "매일",
      "lemma": "매일",
      "vocab_id": "v_1131"
     },
     {
      "surface": "열심히",
      "lemma": "열심히",
      "vocab_id": "v_2674"
     },
     {
      "surface": "복습하고",
      "lemma": "복습하다",
      "vocab_id": "v_2672"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": null,
    "ko": "수업 시간에 필기한 노트를 보면서 핵심을 외워요.",
    "zh": "一邊看上課時做的筆記，一邊背重點。",
    "target_words": [
     {
      "surface": "수업",
      "lemma": "수업",
      "vocab_id": "v_1153"
     },
     {
      "surface": "시간에",
      "lemma": "시간",
      "vocab_id": "v_1116"
     },
     {
      "surface": "필기한",
      "lemma": "필기하다",
      "vocab_id": "v_2675"
     },
     {
      "surface": "보면서",
      "lemma": "보다",
      "vocab_id": "v_1753"
     },
     {
      "surface": "핵심을",
      "lemma": "핵심",
      "vocab_id": "new_02"
     },
     {
      "surface": "외워요",
      "lemma": "외우다",
      "vocab_id": "v_2671"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": null,
    "ko": "지난 중간고사 때는 객관식 문제를 많이 틀려서 점수가 낮았어요.",
    "zh": "上次期中考選擇題錯了很多，分數很低。",
    "target_words": [
     {
      "surface": "지난",
      "lemma": "지난",
      "vocab_id": "v_1828"
     },
     {
      "surface": "중간고사",
      "lemma": "중간고사",
      "vocab_id": "v_2656"
     },
     {
      "surface": "객관식",
      "lemma": "객관식",
      "vocab_id": "v_2683"
     },
     {
      "surface": "문제를",
      "lemma": "문제",
      "vocab_id": "v_1168"
     },
     {
      "surface": "많이",
      "lemma": "많이",
      "vocab_id": "v_1386"
     },
     {
      "surface": "틀려서",
      "lemma": "틀리다",
      "vocab_id": "v_1797"
     },
     {
      "surface": "점수가",
      "lemma": "점수",
      "vocab_id": "v_2659"
     },
     {
      "surface": "낮았어요",
      "lemma": "낮다",
      "vocab_id": "v_1536"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": null,
    "ko": "이번에는 반드시 좋은 성적을 받아야겠어요.",
    "zh": "這次一定要拿到好成績才行。",
    "target_words": [
     {
      "surface": "이번에는",
      "lemma": "이번",
      "vocab_id": "v_1829"
     },
     {
      "surface": "반드시",
      "lemma": "반드시",
      "vocab_id": "new_01"
     },
     {
      "surface": "좋은",
      "lemma": "좋다",
      "vocab_id": "v_1783"
     },
     {
      "surface": "성적을",
      "lemma": "성적",
      "vocab_id": "v_2660"
     },
     {
      "surface": "받아야겠어요",
      "lemma": "받다",
      "vocab_id": "v_1721"
     }
    ],
    "grammar_ids": [
     "g_236"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "반드시",
    "pos": "副詞",
    "hanja": null,
    "meaning_zh": "一定、務必"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "핵심",
    "pos": "名詞",
    "hanja": "核心",
    "meaning_zh": "核心、重點"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_235",
    "pattern": "動詞語幹 + -(으)려면",
    "meaning": "如果想要…（的話）",
    "explanation": "-(으)려고 하면 的縮略，說「要達成某個目的，需要怎麼做」：장학금을 받으려면 성적이 좋아야 해요（想拿獎學金，成績就要好）。沒有收音接 -려면（가다 → 가려면），有收音接 -으려면（받다 → 받으려면）。後面常接 -아/어야 하다、-(으)면 되다。",
    "extra_example_ko": "시청에 가려면 몇 번 버스를 타야 해요?",
    "extra_example_zh": "要去市廳的話要搭幾號公車？"
   },
   {
    "grammar_id": "g_236",
    "pattern": "動詞語幹 + -아/어야겠다",
    "meaning": "（我）得…才行、應該要…",
    "explanation": "-아/어야 하다（必須）加上 -겠-（意志），表示說話者下定決心「我得去做」：받아야겠어요（得拿到才行）、일찍 자야겠어요（得早點睡）。只用在說自己的打算，接法和 -아요/어요 一樣。",
    "extra_example_ko": "내일 시험이 있으니까 오늘은 일찍 자야겠어요.",
    "extra_example_zh": "明天有考試，今天得早點睡了。"
   }
  ]
 },
 {
  "article_id": "art_219",
  "level": 2,
  "topic": "社團活動與才藝學習",
  "title_ko": "기타 동아리",
  "title_zh": "吉他社",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": null,
    "ko": "저는 대학교에 와서 기타 동아리에 가입했어요.",
    "zh": "我上大學之後加入了吉他社。",
    "target_words": [
     {
      "surface": "저는",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "대학교에",
      "lemma": "대학교",
      "vocab_id": "v_1274"
     },
     {
      "surface": "기타",
      "lemma": "기타",
      "vocab_id": "v_2689"
     },
     {
      "surface": "동아리에",
      "lemma": "동아리",
      "vocab_id": "v_2685"
     },
     {
      "surface": "가입했어요",
      "lemma": "가입하다",
      "vocab_id": "v_2687"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": null,
    "ko": "처음에는 악기를 연주하는 것이 어려웠어요.",
    "zh": "一開始演奏樂器很難。",
    "target_words": [
     {
      "surface": "처음에는",
      "lemma": "처음",
      "vocab_id": "v_1837"
     },
     {
      "surface": "악기를",
      "lemma": "악기",
      "vocab_id": "v_2693"
     },
     {
      "surface": "연주하는",
      "lemma": "연주하다",
      "vocab_id": "v_2694"
     },
     {
      "surface": "어려웠어요",
      "lemma": "어렵다",
      "vocab_id": "v_1789"
     }
    ],
    "grammar_ids": [
     "g_238"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": null,
    "ko": "그래도 매주 연습실에서 꾸준히 연습했어요.",
    "zh": "不過我每週都在練習室持續練習。",
    "target_words": [
     {
      "surface": "그래도",
      "lemma": "그래도",
      "vocab_id": "new_01"
     },
     {
      "surface": "매주",
      "lemma": "매주",
      "vocab_id": "v_1850"
     },
     {
      "surface": "연습실에서",
      "lemma": "연습실",
      "vocab_id": "v_2720"
     },
     {
      "surface": "꾸준히",
      "lemma": "꾸준히",
      "vocab_id": "v_2715"
     },
     {
      "surface": "연습했어요",
      "lemma": "연습하다",
      "vocab_id": "v_2701"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": null,
    "ko": "몇 달 후에 실력이 조금씩 늘기 시작했어요.",
    "zh": "幾個月後，實力開始一點一點進步了。",
    "target_words": [
     {
      "surface": "몇",
      "lemma": "몇",
      "vocab_id": "v_1101"
     },
     {
      "surface": "후에",
      "lemma": "후",
      "vocab_id": "v_1847"
     },
     {
      "surface": "실력이",
      "lemma": "실력",
      "vocab_id": "v_2702"
     },
     {
      "surface": "늘기",
      "lemma": "늘다",
      "vocab_id": "v_2703"
     }
    ],
    "grammar_ids": [
     "g_237"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": null,
    "ko": "지난 축제 때는 동아리 친구들과 무대에서 노래를 연주했어요.",
    "zh": "上次校慶時和社團朋友在舞台上演奏了歌曲。",
    "target_words": [
     {
      "surface": "지난",
      "lemma": "지난",
      "vocab_id": "v_1828"
     },
     {
      "surface": "축제",
      "lemma": "축제",
      "vocab_id": "v_2488"
     },
     {
      "surface": "동아리",
      "lemma": "동아리",
      "vocab_id": "v_2685"
     },
     {
      "surface": "친구들과",
      "lemma": "친구",
      "vocab_id": "v_1056"
     },
     {
      "surface": "무대에서",
      "lemma": "무대",
      "vocab_id": "v_2721"
     },
     {
      "surface": "노래를",
      "lemma": "노래",
      "vocab_id": "v_1582"
     },
     {
      "surface": "연주했어요",
      "lemma": "연주하다",
      "vocab_id": "v_2694"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": null,
    "ko": "많이 긴장했지만 사람들이 박수를 쳐 줘서 정말 뿌듯했어요.",
    "zh": "雖然很緊張，但大家都為我們鼓掌，覺得很有成就感。",
    "target_words": [
     {
      "surface": "많이",
      "lemma": "많이",
      "vocab_id": "v_1386"
     },
     {
      "surface": "긴장했지만",
      "lemma": "긴장하다",
      "vocab_id": "v_1700"
     },
     {
      "surface": "사람들이",
      "lemma": "사람",
      "vocab_id": "v_1015"
     },
     {
      "surface": "정말",
      "lemma": "정말",
      "vocab_id": "v_3106"
     },
     {
      "surface": "뿌듯했어요",
      "lemma": "뿌듯하다",
      "vocab_id": "new_02"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "그래도",
    "pos": "副詞",
    "hanja": null,
    "meaning_zh": "即使如此、還是"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "뿌듯하다",
    "pos": "形容詞",
    "hanja": null,
    "meaning_zh": "有成就感、欣慰、心滿意足"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_237",
    "pattern": "動詞語幹 + -기 시작하다",
    "meaning": "開始…",
    "explanation": "表示動作或變化開始了：늘기 시작했어요（開始進步了）、비가 오기 시작했어요（開始下雨了）。不管有沒有收音都接 -기 시작하다。",
    "extra_example_ko": "작년부터 요가를 배우기 시작했어요.",
    "extra_example_zh": "從去年開始學瑜伽。"
   },
   {
    "grammar_id": "g_238",
    "pattern": "動詞語幹 + -는 것（名詞化）",
    "meaning": "做…這件事",
    "explanation": "把動詞變成名詞，就能當主詞或受詞：연주하는 것이 어려워요（演奏很難）、노래하는 것을 좋아해요（喜歡唱歌）。不管有沒有收音都接 -는 것。口語常縮成 -는 게（것이）、-는 걸（것을）。",
    "extra_example_ko": "저는 사진 찍는 것을 좋아해요.",
    "extra_example_zh": "我喜歡拍照。"
   }
  ]
 },
 {
  "article_id": "art_220",
  "level": 2,
  "topic": "旅遊規劃與觀光景點",
  "title_ko": "경주 여행 계획",
  "title_zh": "慶州旅遊計畫",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "A",
    "ko": "이번 휴가에 어디로 여행 갈 거예요?",
    "zh": "這次休假要去哪裡旅行？",
    "target_words": [
     {
      "surface": "이번",
      "lemma": "이번",
      "vocab_id": "v_1829"
     },
     {
      "surface": "휴가에",
      "lemma": "휴가",
      "vocab_id": "v_2757"
     },
     {
      "surface": "어디로",
      "lemma": "어디",
      "vocab_id": "v_1225"
     },
     {
      "surface": "여행",
      "lemma": "여행",
      "vocab_id": "v_1592"
     },
     {
      "surface": "갈",
      "lemma": "가다",
      "vocab_id": "v_1751"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": "B",
    "ko": "경주로 자유여행을 가려고 해요. 한국의 전통 문화를 경험하고 싶어요.",
    "zh": "打算去慶州自由行。我想體驗韓國的傳統文化。",
    "target_words": [
     {
      "surface": "자유여행을",
      "lemma": "자유여행",
      "vocab_id": "v_2742"
     },
     {
      "surface": "가려고",
      "lemma": "가다",
      "vocab_id": "v_1751"
     },
     {
      "surface": "한국의",
      "lemma": "한국",
      "vocab_id": "v_1018"
     },
     {
      "surface": "전통",
      "lemma": "전통",
      "vocab_id": "v_2747"
     },
     {
      "surface": "문화를",
      "lemma": "문화",
      "vocab_id": "v_2748"
     },
     {
      "surface": "경험하고",
      "lemma": "경험하다",
      "vocab_id": "new_01"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 3,
    "speaker": "A",
    "ko": "경주에는 유명한 관광지가 많아요. 박물관에 가거나 한옥 마을을 구경하세요.",
    "zh": "慶州有很多有名的觀光景點。去博物館或是逛逛韓屋村吧。",
    "target_words": [
     {
      "surface": "유명한",
      "lemma": "유명하다",
      "vocab_id": "v_1612"
     },
     {
      "surface": "관광지가",
      "lemma": "관광지",
      "vocab_id": "v_2725"
     },
     {
      "surface": "많아요",
      "lemma": "많다",
      "vocab_id": "v_1785"
     },
     {
      "surface": "박물관에",
      "lemma": "박물관",
      "vocab_id": "v_2730"
     },
     {
      "surface": "가거나",
      "lemma": "가다",
      "vocab_id": "v_1751"
     },
     {
      "surface": "한옥",
      "lemma": "한옥",
      "vocab_id": "v_2752"
     },
     {
      "surface": "구경하세요",
      "lemma": "구경하다",
      "vocab_id": "v_2736"
     }
    ],
    "grammar_ids": [
     "g_239"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": "B",
    "ko": "좋네요. 밤에는 야경을 보러 갈 거예요.",
    "zh": "不錯呢。晚上我要去看夜景。",
    "target_words": [
     {
      "surface": "좋네요",
      "lemma": "좋다",
      "vocab_id": "v_1783"
     },
     {
      "surface": "밤에는",
      "lemma": "밤",
      "vocab_id": "v_1121"
     },
     {
      "surface": "야경을",
      "lemma": "야경",
      "vocab_id": "v_2749"
     },
     {
      "surface": "보러",
      "lemma": "보다",
      "vocab_id": "v_1753"
     },
     {
      "surface": "갈",
      "lemma": "가다",
      "vocab_id": "v_1751"
     }
    ],
    "grammar_ids": [
     "g_240"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": "A",
    "ko": "그리고 맛집도 꼭 가 보세요. 기념품은 시장에서 사면 싸요.",
    "zh": "還有一定要去吃好吃的店。紀念品在市場買比較便宜。",
    "target_words": [
     {
      "surface": "그리고",
      "lemma": "그리고",
      "vocab_id": "v_1839"
     },
     {
      "surface": "맛집도",
      "lemma": "맛집",
      "vocab_id": "v_2750"
     },
     {
      "surface": "꼭",
      "lemma": "꼭",
      "vocab_id": "v_3122"
     },
     {
      "surface": "가",
      "lemma": "가다",
      "vocab_id": "v_1751"
     },
     {
      "surface": "보세요",
      "lemma": "보다",
      "vocab_id": "v_1753"
     },
     {
      "surface": "기념품은",
      "lemma": "기념품",
      "vocab_id": "v_2733"
     },
     {
      "surface": "시장에서",
      "lemma": "시장",
      "vocab_id": "v_1280"
     },
     {
      "surface": "사면",
      "lemma": "사다",
      "vocab_id": "v_1445"
     },
     {
      "surface": "싸요",
      "lemma": "싸다",
      "vocab_id": "v_1453"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": "B",
    "ko": "고마워요. 일정을 다시 짜서 알차게 다녀올게요.",
    "zh": "謝謝。我會重新排行程，玩得充實再回來。",
    "target_words": [
     {
      "surface": "고마워요",
      "lemma": "고맙다",
      "vocab_id": "v_1004"
     },
     {
      "surface": "일정을",
      "lemma": "일정",
      "vocab_id": "v_2729"
     },
     {
      "surface": "다시",
      "lemma": "다시",
      "vocab_id": "v_1736"
     },
     {
      "surface": "알차게",
      "lemma": "알차다",
      "vocab_id": "new_02"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "경험하다",
    "pos": "動詞",
    "hanja": "經驗",
    "meaning_zh": "體驗、經歷"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "알차다",
    "pos": "形容詞",
    "hanja": null,
    "meaning_zh": "充實、內容豐富"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_239",
    "pattern": "動詞／形容詞語幹 + -거나",
    "meaning": "…或者…",
    "explanation": "在兩個以上的動作或狀態中選一個：박물관에 가거나 한옥 마을을 구경하세요（去博物館或逛韓屋村）。不管有沒有收音都接 -거나。名詞之間的「或」用 (이)나：커피나 차（咖啡或茶）。",
    "extra_example_ko": "주말에는 보통 책을 읽거나 영화를 봐요.",
    "extra_example_zh": "週末通常看書或看電影。"
   },
   {
    "grammar_id": "g_240",
    "pattern": "動詞語幹 + -(으)러 가다／오다",
    "meaning": "去／來做…",
    "explanation": "表示移動的目的：야경을 보러 가요（去看夜景）。沒有收音接 -러（보다 → 보러），有收音接 -으러（먹다 → 먹으러）。後面只能接 가다、오다、다니다 這類移動動詞。",
    "extra_example_ko": "점심 먹으러 같이 가요.",
    "extra_example_zh": "一起去吃午餐吧。"
   }
  ]
 },
 {
  "article_id": "art_221",
  "level": 2,
  "topic": "地理環境與自然景觀",
  "title_ko": "제주도의 자연",
  "title_zh": "濟州島的大自然",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": null,
    "ko": "지난 여름에 제주도에 다녀왔어요. 제주도는 한국에서 큰 섬이에요.",
    "zh": "去年夏天去了一趟濟州島。濟州島是韓國的大島。",
    "target_words": [
     {
      "surface": "지난",
      "lemma": "지난",
      "vocab_id": "v_1828"
     },
     {
      "surface": "여름에",
      "lemma": "여름",
      "vocab_id": "v_1547"
     },
     {
      "surface": "한국에서",
      "lemma": "한국",
      "vocab_id": "v_1018"
     },
     {
      "surface": "큰",
      "lemma": "크다",
      "vocab_id": "v_1529"
     },
     {
      "surface": "섬이에요",
      "lemma": "섬",
      "vocab_id": "v_2764"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": null,
    "ko": "아침 일찍 한라산에 올라가서 정상에서 일출을 봤어요.",
    "zh": "一大早爬上漢拏山，在山頂看了日出。",
    "target_words": [
     {
      "surface": "아침",
      "lemma": "아침",
      "vocab_id": "v_1118"
     },
     {
      "surface": "일찍",
      "lemma": "일찍",
      "vocab_id": "v_1134"
     },
     {
      "surface": "올라가서",
      "lemma": "올라가다",
      "vocab_id": "v_1769"
     },
     {
      "surface": "정상에서",
      "lemma": "정상",
      "vocab_id": "v_2771"
     },
     {
      "surface": "일출을",
      "lemma": "일출",
      "vocab_id": "v_2790"
     },
     {
      "surface": "봤어요",
      "lemma": "보다",
      "vocab_id": "v_1753"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 3,
    "speaker": null,
    "ko": "산 위에서 보니까 바다와 숲이 한눈에 보였어요.",
    "zh": "從山上一看，大海和森林一覽無遺。",
    "target_words": [
     {
      "surface": "산",
      "lemma": "산",
      "vocab_id": "v_1626"
     },
     {
      "surface": "위에서",
      "lemma": "위",
      "vocab_id": "v_1205"
     },
     {
      "surface": "보니까",
      "lemma": "보다",
      "vocab_id": "v_1753"
     },
     {
      "surface": "바다와",
      "lemma": "바다",
      "vocab_id": "v_2761"
     },
     {
      "surface": "숲이",
      "lemma": "숲",
      "vocab_id": "v_2769"
     },
     {
      "surface": "한눈에",
      "lemma": "한눈",
      "vocab_id": "new_01"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": null,
    "ko": "오후에는 폭포를 구경하고 바닷가를 걸었어요.",
    "zh": "下午去看了瀑布，在海邊散步。",
    "target_words": [
     {
      "surface": "오후에는",
      "lemma": "오후",
      "vocab_id": "v_1123"
     },
     {
      "surface": "폭포를",
      "lemma": "폭포",
      "vocab_id": "v_2768"
     },
     {
      "surface": "구경하고",
      "lemma": "구경하다",
      "vocab_id": "v_2736"
     },
     {
      "surface": "바닷가를",
      "lemma": "바닷가",
      "vocab_id": "v_2765"
     },
     {
      "surface": "걸었어요",
      "lemma": "걷다",
      "vocab_id": "v_1257"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": null,
    "ko": "해변에는 하얀 모래가 깔려 있었고 파도 소리가 들렸어요.",
    "zh": "海灘上鋪滿白沙，聽得到海浪聲。",
    "target_words": [
     {
      "surface": "해변에는",
      "lemma": "해변",
      "vocab_id": "v_2766"
     },
     {
      "surface": "하얀",
      "lemma": "하얗다",
      "vocab_id": "v_1528"
     },
     {
      "surface": "모래가",
      "lemma": "모래",
      "vocab_id": "v_2783"
     },
     {
      "surface": "파도",
      "lemma": "파도",
      "vocab_id": "v_2784"
     },
     {
      "surface": "소리가",
      "lemma": "소리",
      "vocab_id": "v_1741"
     }
    ],
    "grammar_ids": [
     "g_241"
    ]
   },
   {
    "sentence_index": 6,
    "speaker": null,
    "ko": "저녁에 본 노을이 정말 아름다웠어요. 자연은 참 신비롭네요.",
    "zh": "傍晚看到的晚霞真的好美。大自然真是神奇啊。",
    "target_words": [
     {
      "surface": "저녁에",
      "lemma": "저녁",
      "vocab_id": "v_1120"
     },
     {
      "surface": "본",
      "lemma": "보다",
      "vocab_id": "v_1753"
     },
     {
      "surface": "노을이",
      "lemma": "노을",
      "vocab_id": "v_2789"
     },
     {
      "surface": "정말",
      "lemma": "정말",
      "vocab_id": "v_3106"
     },
     {
      "surface": "아름다웠어요",
      "lemma": "아름답다",
      "vocab_id": "v_2792"
     },
     {
      "surface": "자연은",
      "lemma": "자연",
      "vocab_id": "v_2776"
     },
     {
      "surface": "신비롭네요",
      "lemma": "신비롭다",
      "vocab_id": "new_02"
     }
    ],
    "grammar_ids": [
     "g_242"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "한눈",
    "pos": "名詞",
    "hanja": null,
    "meaning_zh": "一眼（한눈에：一眼就、一覽無遺）"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "신비롭다",
    "pos": "形容詞",
    "hanja": "神祕",
    "meaning_zh": "神祕、奇妙"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_241",
    "pattern": "動詞語幹 + -아/어 있다",
    "meaning": "（動作完成後的狀態）…著",
    "explanation": "表示某個動作完成後，結果一直保持著：깔려 있다（鋪著）、앉아 있다（坐著）、열려 있다（開著）。接法和 -아요/어요 一樣，多用在 앉다、서다、눕다、열리다 等不帶受詞的動詞。和「正在做」的 -고 있다 不同：입고 있다＝穿著（狀態）是例外。",
    "extra_example_ko": "문이 열려 있어요.",
    "extra_example_zh": "門開著。"
   },
   {
    "grammar_id": "g_242",
    "pattern": "動詞／形容詞語幹 + -네요",
    "meaning": "（感嘆、新發現）…呢、…啊",
    "explanation": "說出當下才發現、有感而發的事：신비롭네요（真神奇啊）、비가 오네요（下雨了呢）。不管有沒有收音都接 -네요；ㄹ 收音要脫落（멀다 → 머네요）。和 -아요/어요 相比，多了「剛剛才感受到」的語氣。",
    "extra_example_ko": "와, 경치가 정말 좋네요!",
    "extra_example_zh": "哇，景色真好啊！"
   }
  ]
 },
 {
  "article_id": "art_222",
  "level": 2,
  "topic": "動植物與寵物飼養",
  "title_ko": "우리 강아지",
  "title_zh": "我家的狗狗",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "A",
    "ko": "귀여운 강아지네요! 몇 살이에요?",
    "zh": "好可愛的狗狗！幾歲了？",
    "target_words": [
     {
      "surface": "귀여운",
      "lemma": "귀엽다",
      "vocab_id": "v_1534"
     },
     {
      "surface": "강아지네요",
      "lemma": "강아지",
      "vocab_id": "v_2802"
     },
     {
      "surface": "몇",
      "lemma": "몇",
      "vocab_id": "v_1101"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": "B",
    "ko": "두 살이에요. 작년에 동물보호소에서 입양했어요.",
    "zh": "兩歲。去年從動物收容所領養的。",
    "target_words": [
     {
      "surface": "두",
      "lemma": "둘",
      "vocab_id": "v_1104"
     },
     {
      "surface": "작년에",
      "lemma": "작년",
      "vocab_id": "v_1830"
     },
     {
      "surface": "동물",
      "lemma": "동물",
      "vocab_id": "v_2799"
     },
     {
      "surface": "보호소에서",
      "lemma": "보호소",
      "vocab_id": "new_01"
     },
     {
      "surface": "입양했어요",
      "lemma": "입양하다",
      "vocab_id": "v_2836"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 3,
    "speaker": "A",
    "ko": "강아지를 키우는 게 힘들지 않아요?",
    "zh": "養狗不辛苦嗎？",
    "target_words": [
     {
      "surface": "강아지를",
      "lemma": "강아지",
      "vocab_id": "v_2802"
     },
     {
      "surface": "키우는",
      "lemma": "키우다",
      "vocab_id": "v_2809"
     },
     {
      "surface": "힘들지",
      "lemma": "힘들다",
      "vocab_id": "v_1689"
     }
    ],
    "grammar_ids": [
     "g_244"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": "B",
    "ko": "매일 산책하고 먹이를 줘야 하니까 조금 힘들어요.",
    "zh": "每天都要散步、餵食，所以有一點辛苦。",
    "target_words": [
     {
      "surface": "매일",
      "lemma": "매일",
      "vocab_id": "v_1131"
     },
     {
      "surface": "먹이를",
      "lemma": "먹이",
      "vocab_id": "v_2810"
     },
     {
      "surface": "줘야",
      "lemma": "주다",
      "vocab_id": "v_1447"
     },
     {
      "surface": "조금",
      "lemma": "조금",
      "vocab_id": "v_1404"
     },
     {
      "surface": "힘들어요",
      "lemma": "힘들다",
      "vocab_id": "v_1689"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": "B",
    "ko": "그래도 아침마다 꼬리를 흔들면서 저를 반겨 줘서 행복해요.",
    "zh": "不過每天早上牠都搖著尾巴迎接我，很幸福。",
    "target_words": [
     {
      "surface": "아침마다",
      "lemma": "아침",
      "vocab_id": "v_1118"
     },
     {
      "surface": "꼬리를",
      "lemma": "꼬리",
      "vocab_id": "v_2814"
     },
     {
      "surface": "저를",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "반겨",
      "lemma": "반기다",
      "vocab_id": "new_02"
     },
     {
      "surface": "행복해요",
      "lemma": "행복하다",
      "vocab_id": "v_1685"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": "A",
    "ko": "저도 고양이를 키우고 싶은데 집주인이 동물을 못 키우게 해요.",
    "zh": "我也想養貓，可是房東不讓我養動物。",
    "target_words": [
     {
      "surface": "저도",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "고양이를",
      "lemma": "고양이",
      "vocab_id": "v_2803"
     },
     {
      "surface": "키우고",
      "lemma": "키우다",
      "vocab_id": "v_2809"
     },
     {
      "surface": "집주인이",
      "lemma": "집주인",
      "vocab_id": "v_2348"
     },
     {
      "surface": "동물을",
      "lemma": "동물",
      "vocab_id": "v_2799"
     },
     {
      "surface": "키우게",
      "lemma": "키우다",
      "vocab_id": "v_2809"
     }
    ],
    "grammar_ids": [
     "g_243"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "보호소",
    "pos": "名詞",
    "hanja": "保護所",
    "meaning_zh": "收容所、保護所"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "반기다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "（高興地）迎接、歡迎"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_243",
    "pattern": "動詞語幹 + -게 하다",
    "meaning": "讓（某人）…、使…",
    "explanation": "表示讓別人去做某件事，或造成某種結果：못 키우게 해요（不讓我養）、아이를 일찍 자게 했어요（讓孩子早點睡）。不管有沒有收音都接 -게 하다。被要求的人用 -에게／-을/를 表示。",
    "extra_example_ko": "엄마가 저에게 방을 청소하게 했어요.",
    "extra_example_zh": "媽媽叫我打掃房間。"
   },
   {
    "grammar_id": "g_244",
    "pattern": "動詞／形容詞語幹 + -지 않다",
    "meaning": "不…（長形否定）",
    "explanation": "在語幹後加 -지 않다 表示否定，和在前面加 안 意思一樣：힘들지 않아요＝안 힘들어요。不管有沒有收音都接 -지 않다。「名詞＋하다」的動詞用 안 時要放中間（공부 안 해요），用 -지 않다 就不用拆開（공부하지 않아요），寫作和正式場合比較常用。",
    "extra_example_ko": "이 강아지는 사람을 물지 않아요.",
    "extra_example_zh": "這隻小狗不咬人。"
   }
  ]
 },
 {
  "article_id": "art_223",
  "level": 2,
  "topic": "電影院與表演藝術觀賞",
  "title_ko": "새로 개봉한 영화",
  "title_zh": "剛上映的電影",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "A",
    "ko": "어제 새로 개봉한 영화를 봤어요?",
    "zh": "你看了昨天剛上映的電影嗎？",
    "target_words": [
     {
      "surface": "어제",
      "lemma": "어제",
      "vocab_id": "v_1819"
     },
     {
      "surface": "개봉한",
      "lemma": "개봉하다",
      "vocab_id": "v_2841"
     },
     {
      "surface": "영화를",
      "lemma": "영화",
      "vocab_id": "v_1580"
     },
     {
      "surface": "봤어요",
      "lemma": "보다",
      "vocab_id": "v_1753"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": "B",
    "ko": "네, 그 영화를 보기 위해서 일주일 전에 예매했어요.",
    "zh": "看了，為了看那部電影，一週前就訂好票了。",
    "target_words": [
     {
      "surface": "네",
      "lemma": "네",
      "vocab_id": "v_1007"
     },
     {
      "surface": "영화를",
      "lemma": "영화",
      "vocab_id": "v_1580"
     },
     {
      "surface": "보기",
      "lemma": "보다",
      "vocab_id": "v_1753"
     },
     {
      "surface": "전에",
      "lemma": "전",
      "vocab_id": "v_1846"
     },
     {
      "surface": "예매했어요",
      "lemma": "예매하다",
      "vocab_id": "v_2740"
     }
    ],
    "grammar_ids": [
     "g_245"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": "B",
    "ko": "주인공의 연기가 정말 인상적이었어요.",
    "zh": "主角的演技令人印象非常深刻。",
    "target_words": [
     {
      "surface": "주인공의",
      "lemma": "주인공",
      "vocab_id": "v_2844"
     },
     {
      "surface": "연기가",
      "lemma": "연기",
      "vocab_id": "v_2873"
     },
     {
      "surface": "정말",
      "lemma": "정말",
      "vocab_id": "v_3106"
     },
     {
      "surface": "인상적이었어요",
      "lemma": "인상적",
      "vocab_id": "v_2874"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": "A",
    "ko": "친구가 결말이 슬프다고 했어요. 많이 울었어요?",
    "zh": "朋友說結局很悲傷。你哭得很慘嗎？",
    "target_words": [
     {
      "surface": "친구가",
      "lemma": "친구",
      "vocab_id": "v_1056"
     },
     {
      "surface": "결말이",
      "lemma": "결말",
      "vocab_id": "v_2849"
     },
     {
      "surface": "슬프다고",
      "lemma": "슬프다",
      "vocab_id": "v_1683"
     },
     {
      "surface": "많이",
      "lemma": "많이",
      "vocab_id": "v_1386"
     },
     {
      "surface": "울었어요",
      "lemma": "울다",
      "vocab_id": "v_1696"
     }
    ],
    "grammar_ids": [
     "g_246"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": "B",
    "ko": "네, 마지막 장면에서 관객들이 다 울었어요. 정말 감동적이었어요.",
    "zh": "對，最後一幕觀眾都哭了。真的很感人。",
    "target_words": [
     {
      "surface": "네",
      "lemma": "네",
      "vocab_id": "v_1007"
     },
     {
      "surface": "마지막",
      "lemma": "마지막",
      "vocab_id": "v_1838"
     },
     {
      "surface": "장면에서",
      "lemma": "장면",
      "vocab_id": "v_2848"
     },
     {
      "surface": "관객들이",
      "lemma": "관객",
      "vocab_id": "v_2842"
     },
     {
      "surface": "다",
      "lemma": "다",
      "vocab_id": "v_1472"
     },
     {
      "surface": "울었어요",
      "lemma": "울다",
      "vocab_id": "v_1696"
     },
     {
      "surface": "정말",
      "lemma": "정말",
      "vocab_id": "v_3106"
     },
     {
      "surface": "감동적이었어요",
      "lemma": "감동적",
      "vocab_id": "v_2859"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": "A",
    "ko": "평점도 높고 흥행도 잘 돼서 기대돼요. 저도 주말에 봐야겠어요.",
    "zh": "評分高、票房也好，好期待。我週末也要去看。",
    "target_words": [
     {
      "surface": "평점도",
      "lemma": "평점",
      "vocab_id": "v_2867"
     },
     {
      "surface": "높고",
      "lemma": "높다",
      "vocab_id": "v_1535"
     },
     {
      "surface": "흥행도",
      "lemma": "흥행",
      "vocab_id": "new_01"
     },
     {
      "surface": "기대돼요",
      "lemma": "기대되다",
      "vocab_id": "new_02"
     },
     {
      "surface": "저도",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "주말에",
      "lemma": "주말",
      "vocab_id": "v_1095"
     },
     {
      "surface": "봐야겠어요",
      "lemma": "보다",
      "vocab_id": "v_1753"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "흥행",
    "pos": "名詞",
    "hanja": "興行",
    "meaning_zh": "票房、賣座"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "기대되다",
    "pos": "動詞",
    "hanja": "期待",
    "meaning_zh": "令人期待"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_245",
    "pattern": "動詞語幹 + -기 위해(서)",
    "meaning": "為了…",
    "explanation": "說明做某件事的目的：영화를 보기 위해서 예매했어요（為了看電影而訂了票）。不管有沒有收音都接 -기 위해서，서 可以省略。名詞用「名詞 + 을/를 위해서」：건강을 위해서（為了健康）。比 -(으)려고 正式一點。",
    "extra_example_ko": "한국 친구를 사귀기 위해서 한국어를 배워요.",
    "extra_example_zh": "為了交韓國朋友而學韓文。"
   },
   {
    "grammar_id": "g_246",
    "pattern": "形容詞語幹 + -다고 하다／動詞語幹 + -ㄴ/는다고 하다",
    "meaning": "（間接引用）聽說…、（某人）說…",
    "explanation": "轉述別人說的話。形容詞直接接 -다고 하다（슬프다 → 슬프다고 했어요）；動詞現在式沒有收音接 -ㄴ다고、有收音接 -는다고（간다고、먹는다고）；過去式用 -았/었다고（봤다고）；名詞用 -(이)라고 하다。說話時常縮成 -대요：슬프대요（聽說很悲傷）。",
    "extra_example_ko": "친구가 내일 비가 온다고 했어요.",
    "extra_example_zh": "朋友說明天會下雨。"
   }
  ]
 },
 {
  "article_id": "art_224",
  "level": 2,
  "topic": "手機通訊與網路使用",
  "title_ko": "할머니의 스마트폰",
  "title_zh": "奶奶的智慧型手機",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "할머니",
    "ko": "이 스마트폰으로 사진을 어떻게 보내는지 모르겠어.",
    "zh": "我不知道怎麼用這支手機傳照片。",
    "target_words": [
     {
      "surface": "스마트폰으로",
      "lemma": "스마트폰",
      "vocab_id": "v_2875"
     },
     {
      "surface": "사진을",
      "lemma": "사진",
      "vocab_id": "v_1068"
     },
     {
      "surface": "어떻게",
      "lemma": "어떻게",
      "vocab_id": "v_1745"
     },
     {
      "surface": "보내는지",
      "lemma": "보내다",
      "vocab_id": "v_1720"
     },
     {
      "surface": "모르겠어",
      "lemma": "모르다",
      "vocab_id": "v_1162"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": "나",
    "ko": "할머니, 메신저 앱을 설치할 줄 아세요?",
    "zh": "奶奶，您會安裝通訊軟體嗎？",
    "target_words": [
     {
      "surface": "앱을",
      "lemma": "앱",
      "vocab_id": "v_2877"
     },
     {
      "surface": "설치할",
      "lemma": "설치하다",
      "vocab_id": "v_2878"
     }
    ],
    "grammar_ids": [
     "g_247"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": "할머니",
    "ko": "아니, 할 줄 몰라. 좀 도와줘.",
    "zh": "不會，我不會弄。幫我一下。",
    "target_words": [
     {
      "surface": "할",
      "lemma": "하다",
      "vocab_id": "v_1755"
     },
     {
      "surface": "몰라",
      "lemma": "모르다",
      "vocab_id": "v_1162"
     },
     {
      "surface": "좀",
      "lemma": "좀",
      "vocab_id": "v_3110"
     },
     {
      "surface": "도와줘",
      "lemma": "돕다",
      "vocab_id": "v_1780"
     }
    ],
    "grammar_ids": [
     "g_247"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": "나",
    "ko": "먼저 와이파이에 연결하고 앱을 다운로드할게요.",
    "zh": "我先連上 Wi-Fi，再下載 App。",
    "target_words": [
     {
      "surface": "먼저",
      "lemma": "먼저",
      "vocab_id": "v_1826"
     },
     {
      "surface": "와이파이에",
      "lemma": "와이파이",
      "vocab_id": "v_2249"
     },
     {
      "surface": "연결하고",
      "lemma": "연결하다",
      "vocab_id": "v_2906"
     },
     {
      "surface": "앱을",
      "lemma": "앱",
      "vocab_id": "v_2877"
     },
     {
      "surface": "다운로드할게요",
      "lemma": "다운로드하다",
      "vocab_id": "v_2879"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": "나",
    "ko": "이제 사진을 고르고 이 버튼을 누르면 돼요. 배터리가 부족하니까 충전기도 꽂아 두세요.",
    "zh": "現在選照片，按這個按鈕就好了。電量不夠，請把充電器也插上。",
    "target_words": [
     {
      "surface": "사진을",
      "lemma": "사진",
      "vocab_id": "v_1068"
     },
     {
      "surface": "고르고",
      "lemma": "고르다",
      "vocab_id": "v_1469"
     },
     {
      "surface": "누르면",
      "lemma": "누르다",
      "vocab_id": "v_2113"
     },
     {
      "surface": "배터리가",
      "lemma": "배터리",
      "vocab_id": "v_2887"
     },
     {
      "surface": "부족하니까",
      "lemma": "부족하다",
      "vocab_id": "new_01"
     },
     {
      "surface": "충전기도",
      "lemma": "충전기",
      "vocab_id": "v_2888"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": "할머니",
    "ko": "생각보다 쉽네. 요즘 휴대폰은 점점 편리해지는구나!",
    "zh": "比想像中簡單呢。最近的手機越來越方便了！",
    "target_words": [
     {
      "surface": "쉽네",
      "lemma": "쉽다",
      "vocab_id": "v_1790"
     },
     {
      "surface": "요즘",
      "lemma": "요즘",
      "vocab_id": "v_1833"
     },
     {
      "surface": "휴대폰은",
      "lemma": "휴대폰",
      "vocab_id": "v_1717"
     },
     {
      "surface": "점점",
      "lemma": "점점",
      "vocab_id": "new_02"
     },
     {
      "surface": "편리해지는구나",
      "lemma": "편리하다",
      "vocab_id": "v_1809"
     }
    ],
    "grammar_ids": [
     "g_248"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "부족하다",
    "pos": "形容詞",
    "hanja": "不足",
    "meaning_zh": "不足、不夠"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "점점",
    "pos": "副詞",
    "hanja": "漸漸",
    "meaning_zh": "漸漸地、越來越"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_247",
    "pattern": "動詞語幹 + -(으)ㄹ 줄 알다／모르다",
    "meaning": "會（懂得怎麼）…／不會…",
    "explanation": "表示有沒有做某件事的方法或技能：설치할 줄 알아요?（你會安裝嗎？）、운전할 줄 몰라요（我不會開車）。沒有收音接 -ㄹ 줄，有收音接 -을 줄（읽다 → 읽을 줄）。和 -(으)ㄹ 수 있다 相比，更強調「會不會這個方法」。",
    "extra_example_ko": "저는 한국 요리를 만들 줄 알아요.",
    "extra_example_zh": "我會做韓國菜。"
   },
   {
    "grammar_id": "g_248",
    "pattern": "形容詞語幹 + -아/어지다",
    "meaning": "變得…",
    "explanation": "把形容詞變成「變化」：편리하다 → 편리해지다（變方便）、예쁘다 → 예뻐지다（變漂亮）、춥다 → 추워지다（變冷）。接法和 -아요/어요 一樣。常和 점점（漸漸）、많이 一起用。",
    "extra_example_ko": "날씨가 점점 추워져요.",
    "extra_example_zh": "天氣漸漸變冷了。"
   }
  ]
 },
 {
  "article_id": "art_225",
  "level": 2,
  "topic": "社群媒體與拍照分享",
  "title_ko": "나의 인스타그램",
  "title_zh": "我的 Instagram",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": null,
    "ko": "저는 요즘 여행 사진을 인스타그램에 올리는 중이에요.",
    "zh": "我最近正在把旅遊照片上傳到 Instagram。",
    "target_words": [
     {
      "surface": "저는",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "요즘",
      "lemma": "요즘",
      "vocab_id": "v_1833"
     },
     {
      "surface": "여행",
      "lemma": "여행",
      "vocab_id": "v_1592"
     },
     {
      "surface": "사진을",
      "lemma": "사진",
      "vocab_id": "v_1068"
     },
     {
      "surface": "올리는",
      "lemma": "올리다",
      "vocab_id": "v_2914"
     }
    ],
    "grammar_ids": [
     "g_250"
    ]
   },
   {
    "sentence_index": 2,
    "speaker": null,
    "ko": "사진을 올릴 때마다 필터를 써서 예쁘게 보정해요.",
    "zh": "每次上傳照片，都會用濾鏡修得漂漂亮亮的。",
    "target_words": [
     {
      "surface": "사진을",
      "lemma": "사진",
      "vocab_id": "v_1068"
     },
     {
      "surface": "올릴",
      "lemma": "올리다",
      "vocab_id": "v_2914"
     },
     {
      "surface": "필터를",
      "lemma": "필터",
      "vocab_id": "v_2924"
     },
     {
      "surface": "예쁘게",
      "lemma": "예쁘다",
      "vocab_id": "v_1533"
     },
     {
      "surface": "보정해요",
      "lemma": "보정하다",
      "vocab_id": "v_2925"
     }
    ],
    "grammar_ids": [
     "g_249"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": null,
    "ko": "팔로워가 천 명이 넘어서 요즘은 댓글도 많이 달려요.",
    "zh": "追蹤者超過一千人，最近留言也變多了。",
    "target_words": [
     {
      "surface": "팔로워가",
      "lemma": "팔로워",
      "vocab_id": "v_2918"
     },
     {
      "surface": "천",
      "lemma": "천",
      "vocab_id": "v_1081"
     },
     {
      "surface": "명이",
      "lemma": "명",
      "vocab_id": "v_1060"
     },
     {
      "surface": "요즘은",
      "lemma": "요즘",
      "vocab_id": "v_1833"
     },
     {
      "surface": "댓글도",
      "lemma": "댓글",
      "vocab_id": "v_2915"
     },
     {
      "surface": "많이",
      "lemma": "많이",
      "vocab_id": "v_1386"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": null,
    "ko": "사람들과 소통하는 것이 즐겁지만 가끔 악플 때문에 속상할 때도 있어요.",
    "zh": "和大家互動很開心，但偶爾也會因為惡意留言而難過。",
    "target_words": [
     {
      "surface": "사람들과",
      "lemma": "사람",
      "vocab_id": "v_1015"
     },
     {
      "surface": "소통하는",
      "lemma": "소통하다",
      "vocab_id": "v_2940"
     },
     {
      "surface": "즐겁지만",
      "lemma": "즐겁다",
      "vocab_id": "v_1686"
     },
     {
      "surface": "가끔",
      "lemma": "가끔",
      "vocab_id": "v_1610"
     },
     {
      "surface": "악플",
      "lemma": "악플",
      "vocab_id": "v_2936"
     },
     {
      "surface": "속상할",
      "lemma": "속상하다",
      "vocab_id": "v_1707"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": null,
    "ko": "그리고 사생활을 지키기 위해서 집 주소나 얼굴이 나온 사진은 공유하지 않아요.",
    "zh": "還有，為了保護隱私，我不分享家裡地址或拍到臉的照片。",
    "target_words": [
     {
      "surface": "그리고",
      "lemma": "그리고",
      "vocab_id": "v_1839"
     },
     {
      "surface": "사생활을",
      "lemma": "사생활",
      "vocab_id": "v_2935"
     },
     {
      "surface": "지키기",
      "lemma": "지키다",
      "vocab_id": "new_01"
     },
     {
      "surface": "집",
      "lemma": "집",
      "vocab_id": "v_1171"
     },
     {
      "surface": "주소나",
      "lemma": "주소",
      "vocab_id": "v_2120"
     },
     {
      "surface": "얼굴이",
      "lemma": "얼굴",
      "vocab_id": "v_1649"
     },
     {
      "surface": "사진은",
      "lemma": "사진",
      "vocab_id": "v_1068"
     },
     {
      "surface": "공유하지",
      "lemma": "공유하다",
      "vocab_id": "v_2933"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": null,
    "ko": "앞으로도 좋은 게시물로 많은 사람에게 즐거움을 주고 싶어요.",
    "zh": "以後也想用好的貼文帶給很多人快樂。",
    "target_words": [
     {
      "surface": "좋은",
      "lemma": "좋다",
      "vocab_id": "v_1783"
     },
     {
      "surface": "게시물로",
      "lemma": "게시물",
      "vocab_id": "v_2913"
     },
     {
      "surface": "많은",
      "lemma": "많다",
      "vocab_id": "v_1785"
     },
     {
      "surface": "사람에게",
      "lemma": "사람",
      "vocab_id": "v_1015"
     },
     {
      "surface": "즐거움을",
      "lemma": "즐거움",
      "vocab_id": "new_02"
     },
     {
      "surface": "주고",
      "lemma": "주다",
      "vocab_id": "v_1447"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "지키다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "守護、保護；遵守"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "즐거움",
    "pos": "名詞",
    "hanja": null,
    "meaning_zh": "快樂、樂趣"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_249",
    "pattern": "動詞語幹 + -(으)ㄹ 때마다",
    "meaning": "每當…的時候",
    "explanation": "-(으)ㄹ 때（…的時候）加上 마다（每），表示每次做某件事時都會發生後面的事：올릴 때마다 보정해요（每次上傳都修圖）。沒有收音接 -ㄹ 때마다，有收音接 -을 때마다（먹을 때마다）。",
    "extra_example_ko": "이 노래를 들을 때마다 고향 생각이 나요.",
    "extra_example_zh": "每次聽到這首歌就會想起故鄉。"
   },
   {
    "grammar_id": "g_250",
    "pattern": "動詞語幹 + -는 중이다",
    "meaning": "正在…中",
    "explanation": "表示某件事正在進行：올리는 중이에요（正在上傳）、회의하는 중이에요（正在開會）。不管有沒有收音都接 -는 중이다；「名詞＋하다」可以直接說 名詞 + 중이다（회의 중이에요、통화 중이에요）。比 -고 있다 更強調「此刻正忙著這件事」。",
    "extra_example_ko": "지금 숙제하는 중이니까 나중에 전화할게요.",
    "extra_example_zh": "我現在正在寫作業，等一下再打給你。"
   }
  ]
 },
 {
  "article_id": "art_226",
  "level": 2,
  "topic": "氣候變化與季節災害",
  "title_ko": "장마 소식",
  "title_zh": "梅雨消息",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "기자",
    "ko": "기상청에 따르면 내일부터 장마가 시작되겠습니다.",
    "zh": "根據氣象局表示，明天起將進入梅雨季。",
    "target_words": [
     {
      "surface": "기상청에",
      "lemma": "기상청",
      "vocab_id": "v_2980"
     },
     {
      "surface": "따르면",
      "lemma": "따르다",
      "vocab_id": "new_01"
     },
     {
      "surface": "내일부터",
      "lemma": "내일",
      "vocab_id": "v_1818"
     },
     {
      "surface": "장마가",
      "lemma": "장마",
      "vocab_id": "v_2958"
     }
    ],
    "grammar_ids": [
     "g_251"
    ]
   },
   {
    "sentence_index": 2,
    "speaker": "기자",
    "ko": "남부 지방에는 많은 비가 쏟아지겠고 습도도 높겠습니다.",
    "zh": "南部地區將會降下大雨，濕度也會偏高。",
    "target_words": [
     {
      "surface": "많은",
      "lemma": "많다",
      "vocab_id": "v_1785"
     },
     {
      "surface": "비가",
      "lemma": "비",
      "vocab_id": "v_1551"
     },
     {
      "surface": "쏟아지겠고",
      "lemma": "쏟아지다",
      "vocab_id": "v_2986"
     },
     {
      "surface": "습도도",
      "lemma": "습도",
      "vocab_id": "v_2954"
     },
     {
      "surface": "높겠습니다",
      "lemma": "높다",
      "vocab_id": "v_1535"
     }
    ],
    "grammar_ids": [
     "g_251"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": "기자",
    "ko": "또 이번 주말에는 태풍이 올라올 가능성이 있습니다.",
    "zh": "另外，這個週末颱風有北上的可能。",
    "target_words": [
     {
      "surface": "또",
      "lemma": "또",
      "vocab_id": "v_1844"
     },
     {
      "surface": "이번",
      "lemma": "이번",
      "vocab_id": "v_1829"
     },
     {
      "surface": "주말에는",
      "lemma": "주말",
      "vocab_id": "v_1095"
     },
     {
      "surface": "태풍이",
      "lemma": "태풍",
      "vocab_id": "v_2957"
     },
     {
      "surface": "가능성이",
      "lemma": "가능성",
      "vocab_id": "v_3079"
     },
     {
      "surface": "있습니다",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": "기자",
    "ko": "홍수 피해가 없도록 미리 준비하시기 바랍니다.",
    "zh": "請事先做好準備，以免發生淹水災情。",
    "target_words": [
     {
      "surface": "홍수",
      "lemma": "홍수",
      "vocab_id": "v_2959"
     },
     {
      "surface": "피해가",
      "lemma": "피해",
      "vocab_id": "v_2972"
     },
     {
      "surface": "미리",
      "lemma": "미리",
      "vocab_id": "v_1748"
     },
     {
      "surface": "준비하시기",
      "lemma": "준비하다",
      "vocab_id": "v_2500"
     },
     {
      "surface": "바랍니다",
      "lemma": "바라다",
      "vocab_id": "v_3071"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": "A",
    "ko": "내일은 우산을 꼭 챙겨야 할 것 같아요.",
    "zh": "明天好像一定要帶傘。",
    "target_words": [
     {
      "surface": "내일은",
      "lemma": "내일",
      "vocab_id": "v_1818"
     },
     {
      "surface": "우산을",
      "lemma": "우산",
      "vocab_id": "v_1566"
     },
     {
      "surface": "꼭",
      "lemma": "꼭",
      "vocab_id": "v_3122"
     },
     {
      "surface": "챙겨야",
      "lemma": "챙기다",
      "vocab_id": "v_2073"
     }
    ],
    "grammar_ids": [
     "g_252"
    ]
   },
   {
    "sentence_index": 6,
    "speaker": "B",
    "ko": "네, 요즘 날씨가 무덥고 습해서 견디기 힘들어요.",
    "zh": "對啊，最近天氣又悶又濕，好難熬。",
    "target_words": [
     {
      "surface": "네",
      "lemma": "네",
      "vocab_id": "v_1007"
     },
     {
      "surface": "요즘",
      "lemma": "요즘",
      "vocab_id": "v_1833"
     },
     {
      "surface": "날씨가",
      "lemma": "날씨",
      "vocab_id": "v_1550"
     },
     {
      "surface": "무덥고",
      "lemma": "무덥다",
      "vocab_id": "v_2976"
     },
     {
      "surface": "습해서",
      "lemma": "습하다",
      "vocab_id": "v_2975"
     },
     {
      "surface": "견디기",
      "lemma": "견디다",
      "vocab_id": "new_02"
     },
     {
      "surface": "힘들어요",
      "lemma": "힘들다",
      "vocab_id": "v_1689"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "따르다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "依照、跟隨（-에 따르면：根據…）"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "견디다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "忍受、撐過"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_251",
    "pattern": "動詞／形容詞語幹 + -겠습니다（推測、預告）",
    "meaning": "將會…（正式的預測）",
    "explanation": "-겠- 表示說話者的推測或預告，天氣預報、新聞、廣播很常用正式的 -겠습니다：비가 오겠습니다（將會下雨）、기온이 높겠습니다（氣溫將偏高）。不管有沒有收音都接 -겠-。日常會話用 -겠어요（맛있겠어요：看起來會很好吃）。",
    "extra_example_ko": "내일은 전국에 눈이 내리겠습니다.",
    "extra_example_zh": "明天全國各地將會下雪。"
   },
   {
    "grammar_id": "g_252",
    "pattern": "動詞語幹 + -(으)ㄹ 것 같다",
    "meaning": "好像會…、大概會…（推測未來）",
    "explanation": "根據情況推測還沒發生的事：비가 올 것 같아요（好像會下雨）、챙겨야 할 것 같아요（好像得帶）。沒有收音接 -ㄹ 것 같다，有收音接 -을 것 같다。和現在的推測 -는 것 같다（好像正在…）比較：비가 오는 것 같아요＝好像在下雨。",
    "extra_example_ko": "오늘 밤에 눈이 올 것 같아요.",
    "extra_example_zh": "今晚好像會下雪。"
   }
  ]
 },
 {
  "article_id": "art_227",
  "level": 2,
  "topic": "交通安全與突發狀況",
  "title_ko": "큰일 날 뻔했어요",
  "title_zh": "差點出大事",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": null,
    "ko": "어제 퇴근길에 큰일 날 뻔했어요.",
    "zh": "昨天下班路上差點出大事。",
    "target_words": [
     {
      "surface": "어제",
      "lemma": "어제",
      "vocab_id": "v_1819"
     },
     {
      "surface": "큰일",
      "lemma": "큰일",
      "vocab_id": "new_01"
     }
    ],
    "grammar_ids": [
     "g_253"
    ]
   },
   {
    "sentence_index": 2,
    "speaker": null,
    "ko": "횡단보도를 건너는데 신호를 무시한 차가 갑자기 달려왔어요.",
    "zh": "我在過斑馬線的時候，一輛無視號誌的車突然衝了過來。",
    "target_words": [
     {
      "surface": "횡단보도를",
      "lemma": "횡단보도",
      "vocab_id": "v_2990"
     },
     {
      "surface": "건너는데",
      "lemma": "건너다",
      "vocab_id": "v_1290"
     },
     {
      "surface": "신호를",
      "lemma": "신호",
      "vocab_id": "v_2991"
     },
     {
      "surface": "무시한",
      "lemma": "무시하다",
      "vocab_id": "new_02"
     },
     {
      "surface": "차가",
      "lemma": "차",
      "vocab_id": "v_1249"
     },
     {
      "surface": "갑자기",
      "lemma": "갑자기",
      "vocab_id": "v_3116"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 3,
    "speaker": null,
    "ko": "다행히 운전자가 브레이크를 밟아서 사고는 나지 않았어요.",
    "zh": "幸好駕駛踩了煞車，沒有發生事故。",
    "target_words": [
     {
      "surface": "다행히",
      "lemma": "다행히",
      "vocab_id": "new_03"
     },
     {
      "surface": "운전자가",
      "lemma": "운전자",
      "vocab_id": "v_3017"
     },
     {
      "surface": "사고는",
      "lemma": "사고",
      "vocab_id": "v_2996"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": null,
    "ko": "너무 놀라서 휴대폰을 떨어뜨려 버렸어요.",
    "zh": "我嚇了一大跳，手機都掉了。",
    "target_words": [
     {
      "surface": "너무",
      "lemma": "너무",
      "vocab_id": "v_1403"
     },
     {
      "surface": "놀라서",
      "lemma": "놀라다",
      "vocab_id": "v_1695"
     },
     {
      "surface": "휴대폰을",
      "lemma": "휴대폰",
      "vocab_id": "v_1717"
     }
    ],
    "grammar_ids": [
     "g_254"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": null,
    "ko": "액정이 깨졌지만 다치지 않아서 정말 다행이에요.",
    "zh": "雖然螢幕破了，但沒受傷，真是萬幸。",
    "target_words": [
     {
      "surface": "액정이",
      "lemma": "액정",
      "vocab_id": "v_2902"
     },
     {
      "surface": "깨졌지만",
      "lemma": "깨지다",
      "vocab_id": "v_2131"
     },
     {
      "surface": "다치지",
      "lemma": "다치다",
      "vocab_id": "v_2022"
     },
     {
      "surface": "정말",
      "lemma": "정말",
      "vocab_id": "v_3106"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": null,
    "ko": "앞으로 길을 건널 때는 신호등만 믿지 말고 좌우를 잘 확인해야겠어요.",
    "zh": "以後過馬路時，不能只相信紅綠燈，要好好看左右兩邊才行。",
    "target_words": [
     {
      "surface": "길을",
      "lemma": "길",
      "vocab_id": "v_1263"
     },
     {
      "surface": "건널",
      "lemma": "건너다",
      "vocab_id": "v_1290"
     },
     {
      "surface": "신호등만",
      "lemma": "신호등",
      "vocab_id": "v_2989"
     },
     {
      "surface": "믿지",
      "lemma": "믿다",
      "vocab_id": "v_2596"
     },
     {
      "surface": "확인해야겠어요",
      "lemma": "확인하다",
      "vocab_id": "v_2105"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "큰일",
    "pos": "名詞",
    "hanja": null,
    "meaning_zh": "大事、大麻煩（큰일 나다：出大事）"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "무시하다",
    "pos": "動詞",
    "hanja": "無視",
    "meaning_zh": "無視、忽視、瞧不起"
   },
   {
    "id": "new_03",
    "level": 3,
    "word": "다행히",
    "pos": "副詞",
    "hanja": "多幸",
    "meaning_zh": "幸好、幸虧"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_253",
    "pattern": "動詞語幹 + -(으)ㄹ 뻔하다",
    "meaning": "差點…（結果沒有發生）",
    "explanation": "表示某件事差一點就發生，但最後沒有發生，通常用過去式 -(으)ㄹ 뻔했어요：큰일 날 뻔했어요（差點出大事）、넘어질 뻔했어요（差點跌倒）。沒有收音接 -ㄹ 뻔하다，有收音接 -을 뻔하다。",
    "extra_example_ko": "늦잠을 자서 비행기를 놓칠 뻔했어요.",
    "extra_example_zh": "睡過頭，差點沒趕上飛機。"
   },
   {
    "grammar_id": "g_254",
    "pattern": "動詞語幹 + -아/어 버리다",
    "meaning": "（完全）…掉了、竟然…了",
    "explanation": "強調動作徹底完成，常帶有「遺憾、不小心」或「終於擺脫」的感覺：떨어뜨려 버렸어요（不小心摔掉了）、다 먹어 버렸어요（全吃光了）。接法和 -아요/어요 一樣。",
    "extra_example_ko": "친구가 제 케이크를 다 먹어 버렸어요.",
    "extra_example_zh": "朋友把我的蛋糕全吃光了。"
   }
  ]
 },
 {
  "article_id": "art_228",
  "level": 2,
  "topic": "個人習慣與生活改變",
  "title_ko": "생활 습관 바꾸기",
  "title_zh": "改變生活習慣",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": null,
    "ko": "저는 밤새서 드라마를 보는 버릇이 있었어요.",
    "zh": "我以前有熬夜追劇的壞習慣。",
    "target_words": [
     {
      "surface": "저는",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "밤새서",
      "lemma": "밤새다",
      "vocab_id": "v_3029"
     },
     {
      "surface": "드라마를",
      "lemma": "드라마",
      "vocab_id": "v_1594"
     },
     {
      "surface": "보는",
      "lemma": "보다",
      "vocab_id": "v_1753"
     },
     {
      "surface": "버릇이",
      "lemma": "버릇",
      "vocab_id": "v_3042"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": null,
    "ko": "그래서 늦잠을 자고 아침을 거르기 쉬웠어요.",
    "zh": "所以常常睡過頭，很容易不吃早餐。",
    "target_words": [
     {
      "surface": "그래서",
      "lemma": "그래서",
      "vocab_id": "v_1840"
     },
     {
      "surface": "늦잠을",
      "lemma": "늦잠",
      "vocab_id": "v_3028"
     },
     {
      "surface": "자고",
      "lemma": "자다",
      "vocab_id": "v_1126"
     },
     {
      "surface": "아침을",
      "lemma": "아침",
      "vocab_id": "v_1118"
     },
     {
      "surface": "거르기",
      "lemma": "거르다",
      "vocab_id": "new_01"
     }
    ],
    "grammar_ids": [
     "g_255"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": null,
    "ko": "야식도 자주 먹어서 살이 많이 쪘어요.",
    "zh": "也常吃宵夜，所以胖了很多。",
    "target_words": [
     {
      "surface": "야식도",
      "lemma": "야식",
      "vocab_id": "v_3030"
     },
     {
      "surface": "자주",
      "lemma": "자주",
      "vocab_id": "v_1611"
     },
     {
      "surface": "먹어서",
      "lemma": "먹다",
      "vocab_id": "v_1749"
     },
     {
      "surface": "살이",
      "lemma": "살",
      "vocab_id": "v_3034"
     },
     {
      "surface": "많이",
      "lemma": "많이",
      "vocab_id": "v_1386"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": null,
    "ko": "그래서 올해는 생활 습관을 바꾸기로 결심했어요.",
    "zh": "所以今年下定決心要改變生活習慣。",
    "target_words": [
     {
      "surface": "그래서",
      "lemma": "그래서",
      "vocab_id": "v_1840"
     },
     {
      "surface": "올해는",
      "lemma": "올해",
      "vocab_id": "v_1831"
     },
     {
      "surface": "생활",
      "lemma": "생활",
      "vocab_id": "v_3027"
     },
     {
      "surface": "습관을",
      "lemma": "습관",
      "vocab_id": "v_2062"
     },
     {
      "surface": "바꾸기로",
      "lemma": "바꾸다",
      "vocab_id": "v_1730"
     },
     {
      "surface": "결심했어요",
      "lemma": "결심하다",
      "vocab_id": "v_3038"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": null,
    "ko": "스마트폰은 침대에서 보지 말고 열한 시 전에 자기로 했어요.",
    "zh": "決定不在床上看手機，十一點前就睡覺。",
    "target_words": [
     {
      "surface": "스마트폰은",
      "lemma": "스마트폰",
      "vocab_id": "v_2875"
     },
     {
      "surface": "침대에서",
      "lemma": "침대",
      "vocab_id": "v_1186"
     },
     {
      "surface": "보지",
      "lemma": "보다",
      "vocab_id": "v_1753"
     },
     {
      "surface": "열",
      "lemma": "열",
      "vocab_id": "v_1112"
     },
     {
      "surface": "한",
      "lemma": "하나",
      "vocab_id": "v_1103"
     },
     {
      "surface": "시",
      "lemma": "시",
      "vocab_id": "v_1114"
     },
     {
      "surface": "전에",
      "lemma": "전",
      "vocab_id": "v_1846"
     },
     {
      "surface": "자기로",
      "lemma": "자다",
      "vocab_id": "v_1126"
     }
    ],
    "grammar_ids": [
     "g_256"
    ]
   },
   {
    "sentence_index": 6,
    "speaker": null,
    "ko": "작심삼일이 되지 않도록 꾸준히 실천했는데, 어느새 한 달이 지났어요.",
    "zh": "為了不要三分鐘熱度，我持續實踐，不知不覺已經過了一個月。",
    "target_words": [
     {
      "surface": "작심삼일이",
      "lemma": "작심삼일",
      "vocab_id": "v_3039"
     },
     {
      "surface": "되지",
      "lemma": "되다",
      "vocab_id": "v_1743"
     },
     {
      "surface": "꾸준히",
      "lemma": "꾸준히",
      "vocab_id": "v_2715"
     },
     {
      "surface": "실천했는데",
      "lemma": "실천하다",
      "vocab_id": "v_3043"
     },
     {
      "surface": "어느새",
      "lemma": "어느새",
      "vocab_id": "new_02"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "거르다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "（餐）不吃、略過；過濾"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "어느새",
    "pos": "副詞",
    "hanja": null,
    "meaning_zh": "不知不覺、轉眼間"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_255",
    "pattern": "動詞語幹 + -기(가) 쉽다／어렵다",
    "meaning": "容易…／很難…",
    "explanation": "說做某件事容易或困難，也常表示「很容易變成…」：아침을 거르기 쉬워요（很容易不吃早餐）、밤에 먹으면 살찌기 쉬워요（晚上吃容易胖）。不管有沒有收音都接 -기，가 可以省略。也可以接 좋다、싫다、편하다：먹기 좋다（好入口）。",
    "extra_example_ko": "이 책은 글씨가 커서 읽기 쉬워요.",
    "extra_example_zh": "這本書字很大，很好讀。"
   },
   {
    "grammar_id": "g_256",
    "pattern": "動詞語幹 + -지 말고",
    "meaning": "不要…而（要）…",
    "explanation": "-지 말다（不要）連接下一個動作，表示「別做 A，改做 B」：침대에서 보지 말고 자세요（不要在床上看，去睡覺）。不管有沒有收音都接 -지 말고。後面常接命令、提議或決定。",
    "extra_example_ko": "택시 타지 말고 지하철을 타세요.",
    "extra_example_zh": "別搭計程車，搭地鐵吧。"
   }
  ]
 },
 {
  "article_id": "art_229",
  "level": 2,
  "topic": "計畫安排與未來夢想",
  "title_ko": "나의 꿈",
  "title_zh": "我的夢想",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "A",
    "ko": "졸업하고 나서 뭘 하고 싶어요?",
    "zh": "畢業以後想做什麼？",
    "target_words": [
     {
      "surface": "졸업",
      "lemma": "졸업",
      "vocab_id": "v_2669"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": "B",
    "ko": "제 꿈은 한국 회사에 취업하는 거예요.",
    "zh": "我的夢想是在韓國公司工作。",
    "target_words": [
     {
      "surface": "제",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "꿈은",
      "lemma": "꿈",
      "vocab_id": "v_3067"
     },
     {
      "surface": "한국",
      "lemma": "한국",
      "vocab_id": "v_1018"
     },
     {
      "surface": "회사에",
      "lemma": "회사",
      "vocab_id": "v_1033"
     },
     {
      "surface": "취업",
      "lemma": "취업",
      "vocab_id": "v_3084"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 3,
    "speaker": "B",
    "ko": "그래서 요즘 한국어 자격증을 따기 위해서 노력하고 있어요.",
    "zh": "所以最近正在為了考韓文證照而努力。",
    "target_words": [
     {
      "surface": "그래서",
      "lemma": "그래서",
      "vocab_id": "v_1840"
     },
     {
      "surface": "요즘",
      "lemma": "요즘",
      "vocab_id": "v_1833"
     },
     {
      "surface": "한국어",
      "lemma": "한국어",
      "vocab_id": "v_1165"
     },
     {
      "surface": "자격증을",
      "lemma": "자격증",
      "vocab_id": "v_3086"
     },
     {
      "surface": "따기",
      "lemma": "따다",
      "vocab_id": "v_3087"
     },
     {
      "surface": "노력하고",
      "lemma": "노력하다",
      "vocab_id": "v_3074"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": "A",
    "ko": "멋있네요. 그 꿈이 꼭 이루어지면 좋겠어요.",
    "zh": "好棒。希望那個夢想一定能實現。",
    "target_words": [
     {
      "surface": "꿈이",
      "lemma": "꿈",
      "vocab_id": "v_3067"
     },
     {
      "surface": "꼭",
      "lemma": "꼭",
      "vocab_id": "v_3122"
     }
    ],
    "grammar_ids": [
     "g_257"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": "B",
    "ko": "고마워요. 실패할까 봐 걱정될 때도 있지만 이 기회를 놓치고 싶지 않아요.",
    "zh": "謝謝。雖然有時候擔心會失敗，但我不想錯過這個機會。",
    "target_words": [
     {
      "surface": "고마워요",
      "lemma": "고맙다",
      "vocab_id": "v_1004"
     },
     {
      "surface": "실패할까",
      "lemma": "실패하다",
      "vocab_id": "v_3076"
     },
     {
      "surface": "걱정될",
      "lemma": "걱정되다",
      "vocab_id": "new_02"
     },
     {
      "surface": "기회를",
      "lemma": "기회",
      "vocab_id": "v_3078"
     },
     {
      "surface": "놓치고",
      "lemma": "놓치다",
      "vocab_id": "v_2339"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": "A",
    "ko": "열정이 많으니까 분명히 성공할 거예요. 꿈을 이루기를 바라요!",
    "zh": "你這麼有熱忱，一定會成功的。祝你實現夢想！",
    "target_words": [
     {
      "surface": "열정이",
      "lemma": "열정",
      "vocab_id": "v_3089"
     },
     {
      "surface": "많으니까",
      "lemma": "많다",
      "vocab_id": "v_1785"
     },
     {
      "surface": "분명히",
      "lemma": "분명히",
      "vocab_id": "new_01"
     },
     {
      "surface": "성공할",
      "lemma": "성공하다",
      "vocab_id": "v_3075"
     },
     {
      "surface": "꿈을",
      "lemma": "꿈",
      "vocab_id": "v_3067"
     },
     {
      "surface": "이루기를",
      "lemma": "이루다",
      "vocab_id": "v_3077"
     },
     {
      "surface": "바라요",
      "lemma": "바라다",
      "vocab_id": "v_3071"
     }
    ],
    "grammar_ids": [
     "g_258"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "분명히",
    "pos": "副詞",
    "hanja": "分明",
    "meaning_zh": "肯定、一定、明確地"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "걱정되다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "擔心、令人擔心"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_257",
    "pattern": "動詞／形容詞語幹 + -(으)면 좋겠다",
    "meaning": "希望…就好了、要是…就好了",
    "explanation": "說出自己的願望：이루어지면 좋겠어요（希望能實現）、주말에 날씨가 좋으면 좋겠어요（希望週末天氣好）。沒有收音接 -면 좋겠다，有收音接 -으면 좋겠다。用過去式 -았/었으면 좋겠다 語氣更強烈、更渴望。",
    "extra_example_ko": "빨리 방학이 됐으면 좋겠어요.",
    "extra_example_zh": "真希望趕快放假。"
   },
   {
    "grammar_id": "g_258",
    "pattern": "動詞語幹 + -기를 바라다",
    "meaning": "希望（對方）…、祝…",
    "explanation": "比較正式地表達對別人的祝福或期望：꿈을 이루기를 바라요（祝你實現夢想）、건강하시기를 바랍니다（祝您健康）。不管有沒有收音都接 -기를 바라다，口語常縮成 -길 바라요。卡片、信件、演講裡常用。",
    "extra_example_ko": "새해에도 행복하시기를 바랍니다.",
    "extra_example_zh": "祝您新的一年也幸福快樂。"
   }
  ]
 },
 {
  "article_id": "art_230",
  "level": 2,
  "topic": "程度副詞與語氣轉折詞",
  "title_ko": "한국어 공부의 비결",
  "title_zh": "學韓文的秘訣",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": null,
    "ko": "한국어를 배운 지 일 년이 지났어요. 처음에는 정말 어려웠어요.",
    "zh": "學韓文已經一年了。一開始真的很難。",
    "target_words": [
     {
      "surface": "한국어를",
      "lemma": "한국어",
      "vocab_id": "v_1165"
     },
     {
      "surface": "배운",
      "lemma": "배우다",
      "vocab_id": "v_1157"
     },
     {
      "surface": "처음에는",
      "lemma": "처음",
      "vocab_id": "v_1837"
     },
     {
      "surface": "정말",
      "lemma": "정말",
      "vocab_id": "v_3106"
     },
     {
      "surface": "어려웠어요",
      "lemma": "어렵다",
      "vocab_id": "v_1789"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": null,
    "ko": "특히 비슷한 발음이 많아서 구별하기가 거의 불가능했어요.",
    "zh": "特別是相似的發音很多，幾乎不可能分辨。",
    "target_words": [
     {
      "surface": "특히",
      "lemma": "특히",
      "vocab_id": "v_3126"
     },
     {
      "surface": "비슷한",
      "lemma": "비슷하다",
      "vocab_id": "v_1795"
     },
     {
      "surface": "많아서",
      "lemma": "많다",
      "vocab_id": "v_1785"
     },
     {
      "surface": "구별하기가",
      "lemma": "구별하다",
      "vocab_id": "new_01"
     },
     {
      "surface": "거의",
      "lemma": "거의",
      "vocab_id": "v_3112"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 3,
    "speaker": null,
    "ko": "그러나 저는 아무리 바빠도 매일 조금씩 공부했어요.",
    "zh": "但是無論多忙，我每天都學一點。",
    "target_words": [
     {
      "surface": "그러나",
      "lemma": "그러나",
      "vocab_id": "v_3131"
     },
     {
      "surface": "저는",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "아무리",
      "lemma": "아무리",
      "vocab_id": "v_3138"
     },
     {
      "surface": "바빠도",
      "lemma": "바쁘다",
      "vocab_id": "v_1690"
     },
     {
      "surface": "매일",
      "lemma": "매일",
      "vocab_id": "v_1131"
     },
     {
      "surface": "조금",
      "lemma": "조금",
      "vocab_id": "v_1404"
     }
    ],
    "grammar_ids": [
     "g_260"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": null,
    "ko": "왜냐하면 꾸준히 하는 것이 가장 중요하기 때문이에요.",
    "zh": "因為持之以恆是最重要的。",
    "target_words": [
     {
      "surface": "왜냐하면",
      "lemma": "왜냐하면",
      "vocab_id": "v_3134"
     },
     {
      "surface": "꾸준히",
      "lemma": "꾸준히",
      "vocab_id": "v_2715"
     },
     {
      "surface": "하는",
      "lemma": "하다",
      "vocab_id": "v_1755"
     },
     {
      "surface": "가장",
      "lemma": "가장",
      "vocab_id": "v_3140"
     },
     {
      "surface": "중요하기",
      "lemma": "중요하다",
      "vocab_id": "v_1798"
     }
    ],
    "grammar_ids": [
     "g_259"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": null,
    "ko": "게다가 드라마를 자막 없이 보려고 노력했어요.",
    "zh": "而且我努力試著不看字幕看韓劇。",
    "target_words": [
     {
      "surface": "게다가",
      "lemma": "게다가",
      "vocab_id": "v_3135"
     },
     {
      "surface": "드라마를",
      "lemma": "드라마",
      "vocab_id": "v_1594"
     },
     {
      "surface": "자막",
      "lemma": "자막",
      "vocab_id": "v_2850"
     },
     {
      "surface": "보려고",
      "lemma": "보다",
      "vocab_id": "v_1753"
     },
     {
      "surface": "노력했어요",
      "lemma": "노력하다",
      "vocab_id": "v_3074"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": null,
    "ko": "결국 요즘은 드라마를 볼 때 대부분 알아들을 수 있게 됐어요.",
    "zh": "結果現在看韓劇的時候，大部分都聽得懂了。",
    "target_words": [
     {
      "surface": "결국",
      "lemma": "결국",
      "vocab_id": "v_3118"
     },
     {
      "surface": "요즘은",
      "lemma": "요즘",
      "vocab_id": "v_1833"
     },
     {
      "surface": "드라마를",
      "lemma": "드라마",
      "vocab_id": "v_1594"
     },
     {
      "surface": "볼",
      "lemma": "보다",
      "vocab_id": "v_1753"
     },
     {
      "surface": "대부분",
      "lemma": "대부분",
      "vocab_id": "v_3128"
     },
     {
      "surface": "알아들을",
      "lemma": "알아듣다",
      "vocab_id": "new_02"
     },
     {
      "surface": "됐어요",
      "lemma": "되다",
      "vocab_id": "v_1743"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 3,
    "word": "구별하다",
    "pos": "動詞",
    "hanja": "區別",
    "meaning_zh": "區別、分辨"
   },
   {
    "id": "new_02",
    "level": 3,
    "word": "알아듣다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "聽懂"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_259",
    "pattern": "왜냐하면 + 動詞／形容詞語幹 + -기 때문이다",
    "meaning": "因為…（說明前句的理由）",
    "explanation": "先說結論，再用 왜냐하면…-기 때문이에요 補充原因：왜냐하면 꾸준히 하는 것이 중요하기 때문이에요（因為持之以恆很重要）。왜냐하면 和 -기 때문이다 通常成對出現。名詞用 -이기 때문이다（학생이기 때문이에요）。",
    "extra_example_ko": "저는 겨울을 좋아해요. 왜냐하면 눈을 좋아하기 때문이에요.",
    "extra_example_zh": "我喜歡冬天。因為我喜歡雪。"
   },
   {
    "grammar_id": "g_260",
    "pattern": "아무리 + 動詞／形容詞語幹 + -아/어도",
    "meaning": "無論再怎麼…也…",
    "explanation": "-아/어도 表示「即使…也」，加上 아무리 強調「不管多麼…」：아무리 바빠도 공부해요（再怎麼忙也讀書）。接法和 -아요/어요 一樣：바쁘다 → 바빠도、먹다 → 먹어도、하다 → 해도。",
    "extra_example_ko": "아무리 피곤해도 숙제는 해야 해요.",
    "extra_example_zh": "再怎麼累也得寫作業。"
   }
  ]
 },
 {
  "article_id": "art_301",
  "level": 3,
  "topic": "求職面試與履歷準備",
  "title_ko": "나의 취업 준비",
  "title_zh": "我的求職準備",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": null,
    "ko": "대학교 졸업을 앞두고 요즘 취업 준비로 정말 바쁘다.",
    "zh": "面臨大學畢業，最近忙著準備找工作。",
    "target_words": [
     {
      "surface": "대학교",
      "lemma": "대학교",
      "vocab_id": "v_1274"
     },
     {
      "surface": "졸업을",
      "lemma": "졸업",
      "vocab_id": "v_2669"
     },
     {
      "surface": "앞두고",
      "lemma": "앞두다",
      "vocab_id": "new_01"
     },
     {
      "surface": "요즘",
      "lemma": "요즘",
      "vocab_id": "v_1833"
     },
     {
      "surface": "취업",
      "lemma": "취업",
      "vocab_id": "v_3084"
     },
     {
      "surface": "정말",
      "lemma": "정말",
      "vocab_id": "v_3106"
     },
     {
      "surface": "바쁘다",
      "lemma": "바쁘다",
      "vocab_id": "v_1690"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": null,
    "ko": "이력서와 자기소개서를 쓰느라고 밤을 새운 날도 많았다.",
    "zh": "為了寫履歷和自傳，熬夜的日子也很多。",
    "target_words": [
     {
      "surface": "이력서와",
      "lemma": "이력서",
      "vocab_id": "v_3201"
     },
     {
      "surface": "자기소개서를",
      "lemma": "자기소개서",
      "vocab_id": "v_3202"
     },
     {
      "surface": "쓰느라고",
      "lemma": "쓰다",
      "vocab_id": "v_1756"
     },
     {
      "surface": "날도",
      "lemma": "날",
      "vocab_id": "v_1577"
     },
     {
      "surface": "많았다",
      "lemma": "많다",
      "vocab_id": "v_1785"
     }
    ],
    "grammar_ids": [
     "g_301"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": null,
    "ko": "지난주에는 원하던 회사의 서류 심사를 통과해서 면접을 보게 되었다.",
    "zh": "上週通過了理想公司的書面審查，得到面試的機會。",
    "target_words": [
     {
      "surface": "회사의",
      "lemma": "회사",
      "vocab_id": "v_1033"
     },
     {
      "surface": "서류",
      "lemma": "서류",
      "vocab_id": "v_3208"
     },
     {
      "surface": "통과해서",
      "lemma": "통과하다",
      "vocab_id": "v_3231"
     },
     {
      "surface": "면접을",
      "lemma": "면접",
      "vocab_id": "v_3203"
     },
     {
      "surface": "보게",
      "lemma": "보다",
      "vocab_id": "v_1753"
     },
     {
      "surface": "되었다",
      "lemma": "되다",
      "vocab_id": "v_1743"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": null,
    "ko": "면접에서 대답을 잘 못 할까 봐 친구와 여러 번 연습했다.",
    "zh": "怕面試時答不好，和朋友練習了好幾次。",
    "target_words": [
     {
      "surface": "면접에서",
      "lemma": "면접",
      "vocab_id": "v_3203"
     },
     {
      "surface": "친구와",
      "lemma": "친구",
      "vocab_id": "v_1056"
     },
     {
      "surface": "연습했다",
      "lemma": "연습하다",
      "vocab_id": "v_2701"
     }
    ],
    "grammar_ids": [
     "g_302"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": null,
    "ko": "면접관은 나의 경력과 장점을 물었고, 나는 솔직하고 진솔하게 대답했다.",
    "zh": "面試官問了我的經歷和優點，我坦率而真誠地回答了。",
    "target_words": [
     {
      "surface": "면접관은",
      "lemma": "면접관",
      "vocab_id": "v_3204"
     },
     {
      "surface": "경력과",
      "lemma": "경력",
      "vocab_id": "v_3209"
     },
     {
      "surface": "장점을",
      "lemma": "장점",
      "vocab_id": "v_2559"
     },
     {
      "surface": "물었고",
      "lemma": "묻다",
      "vocab_id": "v_1297"
     },
     {
      "surface": "솔직하고",
      "lemma": "솔직하다",
      "vocab_id": "v_2538"
     },
     {
      "surface": "진솔하게",
      "lemma": "진솔하다",
      "vocab_id": "new_02"
     },
     {
      "surface": "대답했다",
      "lemma": "대답하다",
      "vocab_id": "v_1160"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": null,
    "ko": "결과는 아직 모르지만 최선을 다했으니 후회는 없다.",
    "zh": "雖然還不知道結果，但我已經盡力了，所以不後悔。",
    "target_words": [
     {
      "surface": "아직",
      "lemma": "아직",
      "vocab_id": "v_1835"
     },
     {
      "surface": "모르지만",
      "lemma": "모르다",
      "vocab_id": "v_1162"
     },
     {
      "surface": "없다",
      "lemma": "없다",
      "vocab_id": "v_1063"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 4,
    "word": "앞두다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "面臨、在…前夕"
   },
   {
    "id": "new_02",
    "level": 4,
    "word": "진솔하다",
    "pos": "形容詞",
    "hanja": "眞率",
    "meaning_zh": "真誠坦率"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_301",
    "pattern": "動詞語幹 + -느라고",
    "meaning": "因為忙著…（所以沒能／很累）",
    "explanation": "前面的動作花了時間或精力，造成後面不好的結果：쓰느라고 밤을 샜다（為了寫而熬夜）、게임하느라고 숙제를 못 했어요（忙著打電動沒寫作業）。不管有沒有收音都接 -느라고；前後主詞要一樣，前面不加過去式，也不能接命令或提議。",
    "extra_example_ko": "아침에 준비하느라고 밥을 못 먹었어요.",
    "extra_example_zh": "早上忙著準備，沒吃早餐。"
   },
   {
    "grammar_id": "g_302",
    "pattern": "動詞／形容詞語幹 + -(으)ㄹ까 봐",
    "meaning": "怕會…、擔心…（所以）",
    "explanation": "擔心某件事發生，所以做了後面的動作，或表達這份擔心：잘 못 할까 봐 연습했다（怕做不好而練習）、늦을까 봐 택시를 탔어요（怕遲到而搭計程車）。沒有收音接 -ㄹ까 봐，有收音接 -을까 봐。後面常接 걱정이다、-았/었어요。",
    "extra_example_ko": "비가 올까 봐 우산을 가져왔어요.",
    "extra_example_zh": "怕會下雨，所以帶了傘。"
   }
  ]
 },
 {
  "article_id": "art_302",
  "level": 3,
  "topic": "職場階級與辦公室日常",
  "title_ko": "바쁜 사무실",
  "title_zh": "忙碌的辦公室",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "팀장",
    "ko": "김 대리, 오늘 오후 회의 자료는 다 준비됐어요?",
    "zh": "金代理，今天下午的會議資料都準備好了嗎？",
    "target_words": [
     {
      "surface": "대리",
      "lemma": "대리",
      "vocab_id": "v_3240"
     },
     {
      "surface": "오늘",
      "lemma": "오늘",
      "vocab_id": "v_1817"
     },
     {
      "surface": "오후",
      "lemma": "오후",
      "vocab_id": "v_1123"
     },
     {
      "surface": "회의",
      "lemma": "회의",
      "vocab_id": "v_3244"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": "대리",
    "ko": "죄송합니다. 아침에 프린터가 고장 나는 바람에 아직 복사를 못 했습니다.",
    "zh": "很抱歉，早上印表機突然壞了，還沒影印。",
    "target_words": [
     {
      "surface": "아침에",
      "lemma": "아침",
      "vocab_id": "v_1118"
     },
     {
      "surface": "프린터가",
      "lemma": "프린터",
      "vocab_id": "v_3263"
     },
     {
      "surface": "아직",
      "lemma": "아직",
      "vocab_id": "v_1835"
     }
    ],
    "grammar_ids": [
     "g_303"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": "팀장",
    "ko": "그럼 거래처에 보낼 보고서부터 처리하고 나서 회의실로 오세요.",
    "zh": "那先把要寄給客戶的報告處理完，再到會議室來。",
    "target_words": [
     {
      "surface": "그럼",
      "lemma": "그럼",
      "vocab_id": "v_1843"
     },
     {
      "surface": "거래처에",
      "lemma": "거래처",
      "vocab_id": "v_3254"
     },
     {
      "surface": "보낼",
      "lemma": "보내다",
      "vocab_id": "v_1720"
     },
     {
      "surface": "보고서부터",
      "lemma": "보고서",
      "vocab_id": "v_3247"
     },
     {
      "surface": "처리하고",
      "lemma": "처리하다",
      "vocab_id": "v_3257"
     },
     {
      "surface": "회의실로",
      "lemma": "회의실",
      "vocab_id": "v_3245"
     }
    ],
    "grammar_ids": [
     "g_304"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": "대리",
    "ko": "네, 마감이 오늘이라서 점심 전까지 차질 없이 끝내겠습니다.",
    "zh": "好的，今天截止，我會在午餐前順利完成。",
    "target_words": [
     {
      "surface": "네",
      "lemma": "네",
      "vocab_id": "v_1007"
     },
     {
      "surface": "마감이",
      "lemma": "마감",
      "vocab_id": "v_3255"
     },
     {
      "surface": "오늘이라서",
      "lemma": "오늘",
      "vocab_id": "v_1817"
     },
     {
      "surface": "점심",
      "lemma": "점심",
      "vocab_id": "v_1119"
     },
     {
      "surface": "전까지",
      "lemma": "전",
      "vocab_id": "v_1846"
     },
     {
      "surface": "차질",
      "lemma": "차질",
      "vocab_id": "new_02"
     },
     {
      "surface": "끝내겠습니다",
      "lemma": "끝내다",
      "vocab_id": "v_1781"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": "팀장",
    "ko": "그리고 다음 주 부산 출장은 박 과장님이 가실 거예요.",
    "zh": "還有，下週的釜山出差由朴課長去。",
    "target_words": [
     {
      "surface": "그리고",
      "lemma": "그리고",
      "vocab_id": "v_1839"
     },
     {
      "surface": "다음",
      "lemma": "다음",
      "vocab_id": "v_1827"
     },
     {
      "surface": "주",
      "lemma": "주",
      "vocab_id": "v_1096"
     },
     {
      "surface": "출장은",
      "lemma": "출장",
      "vocab_id": "v_3251"
     },
     {
      "surface": "과장님이",
      "lemma": "과장",
      "vocab_id": "v_3239"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": "대리",
    "ko": "알겠습니다. 오늘은 야근하더라도 업무를 다 마무리하겠습니다.",
    "zh": "知道了。今天就算加班也會把工作全部收尾。",
    "target_words": [
     {
      "surface": "오늘은",
      "lemma": "오늘",
      "vocab_id": "v_1817"
     },
     {
      "surface": "야근",
      "lemma": "야근",
      "vocab_id": "v_3252"
     },
     {
      "surface": "업무를",
      "lemma": "업무",
      "vocab_id": "v_3249"
     },
     {
      "surface": "다",
      "lemma": "다",
      "vocab_id": "v_1472"
     },
     {
      "surface": "마무리하겠습니다",
      "lemma": "마무리하다",
      "vocab_id": "new_01"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 4,
    "word": "마무리하다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "收尾、完成最後工作"
   },
   {
    "id": "new_02",
    "level": 4,
    "word": "차질",
    "pos": "名詞",
    "hanja": "蹉跌",
    "meaning_zh": "差錯、延誤（차질 없이：順利無誤地）"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_303",
    "pattern": "動詞語幹 + -는 바람에",
    "meaning": "因為（突然發生）…，結果…",
    "explanation": "說明意料之外的原因造成了不好的結果：프린터가 고장 나는 바람에 복사를 못 했다（因為印表機突然壞了，沒能影印）。不管有沒有收音都接 -는 바람에，時態放在後半句。常用來解釋、找理由，後面不能接命令或提議。",
    "extra_example_ko": "늦잠을 자는 바람에 지각했어요.",
    "extra_example_zh": "因為睡過頭而遲到了。"
   },
   {
    "grammar_id": "g_304",
    "pattern": "動詞語幹 + -고 나서",
    "meaning": "做完…之後（再）",
    "explanation": "強調前一個動作完全結束後才做下一個：처리하고 나서 오세요（處理完再過來）。不管有沒有收音都接 -고 나서。和 -(으)ㄴ 후에 意思接近，但 -고 나서 更強調「做完」這件事。",
    "extra_example_ko": "밥을 먹고 나서 약을 드세요.",
    "extra_example_zh": "吃完飯之後再吃藥。"
   }
  ]
 },
 {
  "article_id": "art_303",
  "level": 3,
  "topic": "薪資福利與休假制度",
  "title_ko": "월급보다 중요한 것",
  "title_zh": "比薪水更重要的事",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": null,
    "ko": "직장을 고를 때 월급만큼 중요한 것이 복지이다.",
    "zh": "選擇工作時，和薪水一樣重要的是福利。",
    "target_words": [
     {
      "surface": "직장을",
      "lemma": "직장",
      "vocab_id": "v_3083"
     },
     {
      "surface": "고를",
      "lemma": "고르다",
      "vocab_id": "v_1469"
     },
     {
      "surface": "월급만큼",
      "lemma": "월급",
      "vocab_id": "v_3269"
     },
     {
      "surface": "중요한",
      "lemma": "중요하다",
      "vocab_id": "v_1798"
     },
     {
      "surface": "복지이다",
      "lemma": "복지",
      "vocab_id": "v_3273"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": null,
    "ko": "어떤 회사는 연봉이 높은 반면에 야근이 많고 연차를 쓰기 어렵다.",
    "zh": "有的公司年薪高，相反地加班多、很難請特休。",
    "target_words": [
     {
      "surface": "회사는",
      "lemma": "회사",
      "vocab_id": "v_1033"
     },
     {
      "surface": "연봉이",
      "lemma": "연봉",
      "vocab_id": "v_3214"
     },
     {
      "surface": "높은",
      "lemma": "높다",
      "vocab_id": "v_1535"
     },
     {
      "surface": "야근이",
      "lemma": "야근",
      "vocab_id": "v_3252"
     },
     {
      "surface": "많고",
      "lemma": "많다",
      "vocab_id": "v_1785"
     },
     {
      "surface": "연차를",
      "lemma": "연차",
      "vocab_id": "v_3275"
     },
     {
      "surface": "어렵다",
      "lemma": "어렵다",
      "vocab_id": "v_1789"
     }
    ],
    "grammar_ids": [
     "g_305"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": null,
    "ko": "다른 회사는 월급은 조금 적지만 육아휴직과 출산휴가를 마음 편히 쓸 수 있다.",
    "zh": "另一家公司雖然薪水少一點，但可以放心地請育嬰假和產假。",
    "target_words": [
     {
      "surface": "다른",
      "lemma": "다르다",
      "vocab_id": "v_1794"
     },
     {
      "surface": "회사는",
      "lemma": "회사",
      "vocab_id": "v_1033"
     },
     {
      "surface": "월급은",
      "lemma": "월급",
      "vocab_id": "v_3269"
     },
     {
      "surface": "조금",
      "lemma": "조금",
      "vocab_id": "v_1404"
     },
     {
      "surface": "적지만",
      "lemma": "적다",
      "vocab_id": "v_1786"
     },
     {
      "surface": "육아휴직과",
      "lemma": "육아휴직",
      "vocab_id": "v_3278"
     },
     {
      "surface": "출산휴가를",
      "lemma": "출산휴가",
      "vocab_id": "v_3277"
     },
     {
      "surface": "마음",
      "lemma": "마음",
      "vocab_id": "v_1711"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": null,
    "ko": "최근에는 급여뿐만 아니라 근무시간과 휴가 제도를 중요하게 생각하는 사람이 많아졌다.",
    "zh": "最近不只是薪資，重視工作時間和休假制度的人也變多了。",
    "target_words": [
     {
      "surface": "급여뿐만",
      "lemma": "급여",
      "vocab_id": "v_3270"
     },
     {
      "surface": "근무시간과",
      "lemma": "근무시간",
      "vocab_id": "v_3292"
     },
     {
      "surface": "휴가",
      "lemma": "휴가",
      "vocab_id": "v_2757"
     },
     {
      "surface": "제도를",
      "lemma": "제도",
      "vocab_id": "new_01"
     },
     {
      "surface": "중요하게",
      "lemma": "중요하다",
      "vocab_id": "v_1798"
     },
     {
      "surface": "생각하는",
      "lemma": "생각하다",
      "vocab_id": "v_1772"
     },
     {
      "surface": "사람이",
      "lemma": "사람",
      "vocab_id": "v_1015"
     }
    ],
    "grammar_ids": [
     "g_306"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": null,
    "ko": "그래서 연봉이 높아도 퇴사하거나 이직하는 사람이 적지 않다.",
    "zh": "所以即使年薪高，離職或跳槽的人也不少。",
    "target_words": [
     {
      "surface": "그래서",
      "lemma": "그래서",
      "vocab_id": "v_1840"
     },
     {
      "surface": "연봉이",
      "lemma": "연봉",
      "vocab_id": "v_3214"
     },
     {
      "surface": "높아도",
      "lemma": "높다",
      "vocab_id": "v_1535"
     },
     {
      "surface": "퇴사",
      "lemma": "퇴사",
      "vocab_id": "v_3284"
     },
     {
      "surface": "이직",
      "lemma": "이직",
      "vocab_id": "v_3285"
     },
     {
      "surface": "사람이",
      "lemma": "사람",
      "vocab_id": "v_1015"
     },
     {
      "surface": "적지",
      "lemma": "적다",
      "vocab_id": "v_1786"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": null,
    "ko": "결국 일과 삶의 균형을 추구하는 사람이 늘어나고 있는 것이다.",
    "zh": "說到底，追求工作與生活平衡的人越來越多了。",
    "target_words": [
     {
      "surface": "결국",
      "lemma": "결국",
      "vocab_id": "v_3118"
     },
     {
      "surface": "균형을",
      "lemma": "균형",
      "vocab_id": "v_3347"
     },
     {
      "surface": "추구하는",
      "lemma": "추구하다",
      "vocab_id": "new_02"
     },
     {
      "surface": "사람이",
      "lemma": "사람",
      "vocab_id": "v_1015"
     },
     {
      "surface": "늘어나고",
      "lemma": "늘어나다",
      "vocab_id": "v_2221"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 4,
    "word": "제도",
    "pos": "名詞",
    "hanja": "制度",
    "meaning_zh": "制度"
   },
   {
    "id": "new_02",
    "level": 4,
    "word": "추구하다",
    "pos": "動詞",
    "hanja": "追求",
    "meaning_zh": "追求"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_305",
    "pattern": "動詞語幹 + -는 반면(에)／形容詞語幹 + -(으)ㄴ 반면(에)",
    "meaning": "…，相反地…（對比兩面）",
    "explanation": "說明同一件事的兩個相反面：연봉이 높은 반면에 야근이 많다（年薪高，相反地加班多）。形容詞沒有收音接 -ㄴ 반면、有收音接 -은 반면；動詞接 -는 반면。比 -지만 更正式，常用在說明文、比較分析。",
    "extra_example_ko": "도시는 편리한 반면에 공기가 안 좋아요.",
    "extra_example_zh": "城市很方便，相反地空氣不好。"
   },
   {
    "grammar_id": "g_306",
    "pattern": "名詞 + 뿐만 아니라／動詞・形容詞 + -(으)ㄹ 뿐만 아니라",
    "meaning": "不僅…而且…",
    "explanation": "在前面的內容之外再加上後面的內容：급여뿐만 아니라 근무시간도 중요하다（不只薪資，工作時間也重要）。名詞直接接 뿐만 아니라；動詞、形容詞沒有收音接 -ㄹ 뿐만 아니라，有收音接 -을 뿐만 아니라（맛있을 뿐만 아니라）。後面常加 도。",
    "extra_example_ko": "그 식당은 맛있을 뿐만 아니라 가격도 싸요.",
    "extra_example_zh": "那家餐廳不僅好吃，價格也便宜。"
   }
  ]
 },
 {
  "article_id": "art_304",
  "level": 3,
  "topic": "韓國傳統文化與風俗",
  "title_ko": "한국의 전통 풍습",
  "title_zh": "韓國的傳統風俗",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": null,
    "ko": "한국에는 오랫동안 이어져 온 다양한 전통 풍습이 있다.",
    "zh": "韓國有許多長久流傳下來的傳統風俗。",
    "target_words": [
     {
      "surface": "전통",
      "lemma": "전통",
      "vocab_id": "v_2747"
     },
     {
      "surface": "풍습이",
      "lemma": "풍습",
      "vocab_id": "v_3304"
     },
     {
      "surface": "있다",
      "lemma": "있다",
      "vocab_id": "v_1062"
     }
    ],
    "grammar_ids": [
     "g_308"
    ]
   },
   {
    "sentence_index": 2,
    "speaker": null,
    "ko": "명절이 되면 가족들이 한복을 입고 웃어른께 큰절을 올린다.",
    "zh": "每逢節日，家人們會穿上韓服，向長輩行大禮。",
    "target_words": [
     {
      "surface": "명절이",
      "lemma": "명절",
      "vocab_id": "v_2457"
     },
     {
      "surface": "되면",
      "lemma": "되다",
      "vocab_id": "v_1743"
     },
     {
      "surface": "가족들이",
      "lemma": "가족",
      "vocab_id": "v_1035"
     },
     {
      "surface": "한복을",
      "lemma": "한복",
      "vocab_id": "v_3303"
     },
     {
      "surface": "입고",
      "lemma": "입다",
      "vocab_id": "v_1505"
     },
     {
      "surface": "웃어른께",
      "lemma": "웃어른",
      "vocab_id": "v_3311"
     },
     {
      "surface": "큰절을",
      "lemma": "큰절",
      "vocab_id": "v_3312"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 3,
    "speaker": null,
    "ko": "그리고 윷놀이나 연날리기 같은 전통 놀이를 함께 즐긴다.",
    "zh": "然後一起享受擲柶、放風箏等傳統遊戲。",
    "target_words": [
     {
      "surface": "그리고",
      "lemma": "그리고",
      "vocab_id": "v_1839"
     },
     {
      "surface": "윷놀이나",
      "lemma": "윷놀이",
      "vocab_id": "v_3313"
     },
     {
      "surface": "연날리기",
      "lemma": "연날리기",
      "vocab_id": "v_3315"
     },
     {
      "surface": "같은",
      "lemma": "같다",
      "vocab_id": "v_1792"
     },
     {
      "surface": "전통",
      "lemma": "전통",
      "vocab_id": "v_2747"
     },
     {
      "surface": "함께",
      "lemma": "함께",
      "vocab_id": "v_1609"
     },
     {
      "surface": "즐긴다",
      "lemma": "즐기다",
      "vocab_id": "v_2492"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": null,
    "ko": "또 겨울이 오기 전에는 온 가족이 모여 김장을 한다.",
    "zh": "另外，冬天來臨前全家人會聚在一起醃泡菜。",
    "target_words": [
     {
      "surface": "또",
      "lemma": "또",
      "vocab_id": "v_1844"
     },
     {
      "surface": "겨울이",
      "lemma": "겨울",
      "vocab_id": "v_1549"
     },
     {
      "surface": "오기",
      "lemma": "오다",
      "vocab_id": "v_1752"
     },
     {
      "surface": "전에는",
      "lemma": "전",
      "vocab_id": "v_1846"
     },
     {
      "surface": "가족이",
      "lemma": "가족",
      "vocab_id": "v_1035"
     },
     {
      "surface": "모여",
      "lemma": "모이다",
      "vocab_id": "v_2493"
     },
     {
      "surface": "김장을",
      "lemma": "김장",
      "vocab_id": "v_3324"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": null,
    "ko": "이런 풍습에는 조상을 존경하고 효도를 중요하게 여기는 마음이 담겨 있다.",
    "zh": "這些風俗中蘊含著尊敬祖先、重視孝道的心意。",
    "target_words": [
     {
      "surface": "풍습에는",
      "lemma": "풍습",
      "vocab_id": "v_3304"
     },
     {
      "surface": "조상을",
      "lemma": "조상",
      "vocab_id": "v_3308"
     },
     {
      "surface": "존경하고",
      "lemma": "존경하다",
      "vocab_id": "v_3334"
     },
     {
      "surface": "효도를",
      "lemma": "효도",
      "vocab_id": "v_3309"
     },
     {
      "surface": "중요하게",
      "lemma": "중요하다",
      "vocab_id": "v_1798"
     },
     {
      "surface": "여기는",
      "lemma": "여기다",
      "vocab_id": "new_01"
     },
     {
      "surface": "마음이",
      "lemma": "마음",
      "vocab_id": "v_1711"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": null,
    "ko": "전통은 알면 알수록 더 흥미롭다. 그래서 다음 세대에게 잘 계승해야 한다.",
    "zh": "傳統越了解越有趣。所以應該好好傳承給下一代。",
    "target_words": [
     {
      "surface": "전통은",
      "lemma": "전통",
      "vocab_id": "v_2747"
     },
     {
      "surface": "알면",
      "lemma": "알다",
      "vocab_id": "v_1161"
     },
     {
      "surface": "알수록",
      "lemma": "알다",
      "vocab_id": "v_1161"
     },
     {
      "surface": "더",
      "lemma": "더",
      "vocab_id": "v_1402"
     },
     {
      "surface": "흥미롭다",
      "lemma": "흥미롭다",
      "vocab_id": "new_02"
     },
     {
      "surface": "그래서",
      "lemma": "그래서",
      "vocab_id": "v_1840"
     },
     {
      "surface": "다음",
      "lemma": "다음",
      "vocab_id": "v_1827"
     },
     {
      "surface": "계승해야",
      "lemma": "계승하다",
      "vocab_id": "v_3336"
     }
    ],
    "grammar_ids": [
     "g_307"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 4,
    "word": "여기다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "認為、視為"
   },
   {
    "id": "new_02",
    "level": 4,
    "word": "흥미롭다",
    "pos": "形容詞",
    "hanja": "興味",
    "meaning_zh": "有趣、引人入勝"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_307",
    "pattern": "動詞／形容詞語幹 + -(으)면 -(으)ㄹ수록",
    "meaning": "越…越…",
    "explanation": "表示程度隨著前面的增加而加深：알면 알수록 흥미롭다（越了解越有趣）。也可以只用 -(으)ㄹ수록：생각할수록 화가 나요（越想越生氣）。沒有收音接 -ㄹ수록，有收音接 -을수록（먹을수록）；前面常重複同一個動詞加 -(으)면。",
    "extra_example_ko": "한국어는 배울수록 재미있어요.",
    "extra_example_zh": "韓文越學越有趣。"
   },
   {
    "grammar_id": "g_308",
    "pattern": "動詞語幹 + -아/어 오다",
    "meaning": "（從過去）一直…過來",
    "explanation": "表示動作或狀態從過去持續到現在：이어져 온 풍습（一直流傳下來的風俗）、십 년 동안 일해 왔다（工作了十年到現在）。接法和 -아요/어요 一樣。相反地，-아/어 가다 表示從現在持續到未來。",
    "extra_example_ko": "저는 어릴 때부터 피아노를 배워 왔어요.",
    "extra_example_zh": "我從小就一直在學鋼琴。"
   }
  ]
 },
 {
  "article_id": "art_305",
  "level": 3,
  "topic": "飲食文化與養生觀念",
  "title_ko": "한국의 음식 문화와 건강",
  "title_zh": "韓國的飲食文化與健康",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": null,
    "ko": "한국 음식에는 김치나 된장 같은 발효식품이 많다.",
    "zh": "韓國料理中有很多像泡菜、大醬這樣的發酵食品。",
    "target_words": [
     {
      "surface": "한국",
      "lemma": "한국",
      "vocab_id": "v_1018"
     },
     {
      "surface": "음식에는",
      "lemma": "음식",
      "vocab_id": "v_1341"
     },
     {
      "surface": "김치나",
      "lemma": "김치",
      "vocab_id": "v_1343"
     },
     {
      "surface": "된장",
      "lemma": "된장",
      "vocab_id": "v_2434"
     },
     {
      "surface": "같은",
      "lemma": "같다",
      "vocab_id": "v_1792"
     },
     {
      "surface": "발효식품이",
      "lemma": "발효식품",
      "vocab_id": "v_3338"
     },
     {
      "surface": "많다",
      "lemma": "많다",
      "vocab_id": "v_1785"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 2,
    "speaker": null,
    "ko": "발효식품은 소화를 돕는 데다가 유산균이 풍부해서 면역력에도 좋다.",
    "zh": "發酵食品能幫助消化，再加上富含乳酸菌，對免疫力也很好。",
    "target_words": [
     {
      "surface": "발효식품은",
      "lemma": "발효식품",
      "vocab_id": "v_3338"
     },
     {
      "surface": "소화를",
      "lemma": "소화",
      "vocab_id": "v_3348"
     },
     {
      "surface": "돕는",
      "lemma": "돕다",
      "vocab_id": "v_1780"
     },
     {
      "surface": "유산균이",
      "lemma": "유산균",
      "vocab_id": "v_3350"
     },
     {
      "surface": "풍부해서",
      "lemma": "풍부하다",
      "vocab_id": "new_01"
     },
     {
      "surface": "면역력에도",
      "lemma": "면역력",
      "vocab_id": "v_3349"
     },
     {
      "surface": "좋다",
      "lemma": "좋다",
      "vocab_id": "v_1783"
     }
    ],
    "grammar_ids": [
     "g_309"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": null,
    "ko": "또 한국 사람들은 여름에 삼계탕 같은 보양식을 먹으며 더위를 이긴다.",
    "zh": "另外，韓國人夏天會吃人蔘雞湯這類補身食物來對抗炎熱。",
    "target_words": [
     {
      "surface": "또",
      "lemma": "또",
      "vocab_id": "v_1844"
     },
     {
      "surface": "한국",
      "lemma": "한국",
      "vocab_id": "v_1018"
     },
     {
      "surface": "사람들은",
      "lemma": "사람",
      "vocab_id": "v_1015"
     },
     {
      "surface": "여름에",
      "lemma": "여름",
      "vocab_id": "v_1547"
     },
     {
      "surface": "삼계탕",
      "lemma": "삼계탕",
      "vocab_id": "v_1365"
     },
     {
      "surface": "같은",
      "lemma": "같다",
      "vocab_id": "v_1792"
     },
     {
      "surface": "보양식을",
      "lemma": "보양식",
      "vocab_id": "v_3339"
     },
     {
      "surface": "먹으며",
      "lemma": "먹다",
      "vocab_id": "v_1749"
     },
     {
      "surface": "이긴다",
      "lemma": "이기다",
      "vocab_id": "v_1639"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 4,
    "speaker": null,
    "ko": "하지만 바쁜 현대인들은 끼니를 거르거나 인스턴트 음식을 자주 먹는다.",
    "zh": "但是忙碌的現代人常常不吃正餐，或是吃即食食品。",
    "target_words": [
     {
      "surface": "하지만",
      "lemma": "하지만",
      "vocab_id": "v_1842"
     },
     {
      "surface": "바쁜",
      "lemma": "바쁘다",
      "vocab_id": "v_1690"
     },
     {
      "surface": "현대인들은",
      "lemma": "현대인",
      "vocab_id": "new_02"
     },
     {
      "surface": "끼니를",
      "lemma": "끼니",
      "vocab_id": "v_3363"
     },
     {
      "surface": "거르거나",
      "lemma": "거르다",
      "vocab_id": "v_3364"
     },
     {
      "surface": "인스턴트",
      "lemma": "인스턴트",
      "vocab_id": "v_3353"
     },
     {
      "surface": "음식을",
      "lemma": "음식",
      "vocab_id": "v_1341"
     },
     {
      "surface": "자주",
      "lemma": "자주",
      "vocab_id": "v_1611"
     },
     {
      "surface": "먹는다",
      "lemma": "먹다",
      "vocab_id": "v_1749"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 5,
    "speaker": null,
    "ko": "이런 식습관이 계속되다 보면 건강을 해치기 쉽다.",
    "zh": "這樣的飲食習慣持續下去的話，很容易傷害健康。",
    "target_words": [
     {
      "surface": "식습관이",
      "lemma": "식습관",
      "vocab_id": "v_3062"
     },
     {
      "surface": "쉽다",
      "lemma": "쉽다",
      "vocab_id": "v_1790"
     }
    ],
    "grammar_ids": [
     "g_310"
    ]
   },
   {
    "sentence_index": 6,
    "speaker": null,
    "ko": "그러므로 제철 채소와 단백질을 골고루 섭취하는 균형 잡힌 식단이 중요하다.",
    "zh": "因此，均衡攝取當季蔬菜和蛋白質的飲食很重要。",
    "target_words": [
     {
      "surface": "그러므로",
      "lemma": "그러므로",
      "vocab_id": "v_3132"
     },
     {
      "surface": "제철",
      "lemma": "제철",
      "vocab_id": "v_3356"
     },
     {
      "surface": "단백질을",
      "lemma": "단백질",
      "vocab_id": "v_3341"
     },
     {
      "surface": "골고루",
      "lemma": "골고루",
      "vocab_id": "v_3361"
     },
     {
      "surface": "섭취하는",
      "lemma": "섭취하다",
      "vocab_id": "v_3360"
     },
     {
      "surface": "균형",
      "lemma": "균형",
      "vocab_id": "v_3347"
     },
     {
      "surface": "식단이",
      "lemma": "식단",
      "vocab_id": "v_3362"
     },
     {
      "surface": "중요하다",
      "lemma": "중요하다",
      "vocab_id": "v_1798"
     }
    ],
    "grammar_ids": []
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 4,
    "word": "풍부하다",
    "pos": "形容詞",
    "hanja": "豐富",
    "meaning_zh": "豐富、充足"
   },
   {
    "id": "new_02",
    "level": 4,
    "word": "현대인",
    "pos": "名詞",
    "hanja": "現代人",
    "meaning_zh": "現代人"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_309",
    "pattern": "動詞語幹 + -는 데다가／形容詞語幹 + -(으)ㄴ 데다가",
    "meaning": "不但…再加上…",
    "explanation": "在前面的情況上再疊加一個同方向的情況：소화를 돕는 데다가 면역력에도 좋다（能幫助消化，再加上對免疫力也好）。動詞接 -는 데다가，形容詞沒有收音接 -ㄴ 데다가、有收音接 -은 데다가，名詞接 -인 데다가。前後要同樣是好事或同樣是壞事。",
    "extra_example_ko": "비가 오는 데다가 바람도 많이 불어요.",
    "extra_example_zh": "下著雨，再加上風也很大。"
   },
   {
    "grammar_id": "g_310",
    "pattern": "動詞語幹 + -다(가) 보면",
    "meaning": "（一直）…下去的話，就會…",
    "explanation": "表示持續做某件事，自然會出現後面的結果：계속되다 보면 건강을 해치기 쉽다（持續下去容易傷害健康）、열심히 하다 보면 잘하게 될 거예요（努力下去就會變厲害）。不管有沒有收音都接 -다 보면。",
    "extra_example_ko": "한국 드라마를 계속 보다 보면 한국어가 들릴 거예요.",
    "extra_example_zh": "一直看韓劇的話，就會聽得懂韓文了。"
   }
  ]
 },
 {
  "article_id": "art_112",
  "level": 1,
  "topic": "餐廳點餐與口味形容",
  "title_ko": "식당에서",
  "title_zh": "在餐廳",
  "sentences": [
   {
    "sentence_index": 1,
    "speaker": "A",
    "ko": "배고파요. 이 식당 음식이 맛있어요?",
    "zh": "我餓了。這家餐廳的菜好吃嗎？",
    "target_words": [
     {
      "surface": "배고파요",
      "lemma": "배고프다",
      "vocab_id": "v_1384"
     },
     {
      "surface": "식당",
      "lemma": "식당",
      "vocab_id": "v_1375"
     },
     {
      "surface": "음식이",
      "lemma": "음식",
      "vocab_id": "v_1341"
     },
     {
      "surface": "맛있어요",
      "lemma": "맛있다",
      "vocab_id": "v_1380"
     }
    ],
    "grammar_ids": [
     "g_123"
    ]
   },
   {
    "sentence_index": 2,
    "speaker": "B",
    "ko": "네, 불고기하고 비빔밥이 맛있어요.",
    "zh": "嗯，烤肉和拌飯很好吃。",
    "target_words": [
     {
      "surface": "불고기하고",
      "lemma": "불고기",
      "vocab_id": "v_1346"
     },
     {
      "surface": "비빔밥이",
      "lemma": "비빔밥",
      "vocab_id": "v_1345"
     },
     {
      "surface": "맛있어요",
      "lemma": "맛있다",
      "vocab_id": "v_1380"
     }
    ],
    "grammar_ids": [
     "g_123"
    ]
   },
   {
    "sentence_index": 3,
    "speaker": "A",
    "ko": "그런데 저는 매운 음식을 못 먹어요.",
    "zh": "可是我不能吃辣的食物。",
    "target_words": [
     {
      "surface": "그런데",
      "lemma": "그런데",
      "vocab_id": "v_1841"
     },
     {
      "surface": "저는",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "매운",
      "lemma": "맵다",
      "vocab_id": "v_1381"
     },
     {
      "surface": "음식을",
      "lemma": "음식",
      "vocab_id": "v_1341"
     },
     {
      "surface": "먹어요",
      "lemma": "먹다",
      "vocab_id": "v_1749"
     }
    ],
    "grammar_ids": [
     "g_123"
    ]
   },
   {
    "sentence_index": 4,
    "speaker": "B",
    "ko": "그럼 불고기를 시켜요. 불고기는 안 맵고 달아요.",
    "zh": "那我們點烤肉吧。烤肉不辣，而且甜甜的。",
    "target_words": [
     {
      "surface": "그럼",
      "lemma": "그럼",
      "vocab_id": "v_1843"
     },
     {
      "surface": "불고기를",
      "lemma": "불고기",
      "vocab_id": "v_1346"
     },
     {
      "surface": "시켜요",
      "lemma": "시키다",
      "vocab_id": "new_01"
     },
     {
      "surface": "불고기는",
      "lemma": "불고기",
      "vocab_id": "v_1346"
     },
     {
      "surface": "맵고",
      "lemma": "맵다",
      "vocab_id": "v_1381"
     },
     {
      "surface": "달아요",
      "lemma": "달다",
      "vocab_id": "v_1382"
     }
    ],
    "grammar_ids": [
     "g_123"
    ]
   },
   {
    "sentence_index": 5,
    "speaker": "A",
    "ko": "저기요! 불고기 하나하고 물 주세요.",
    "zh": "不好意思！請給我一份烤肉和水。",
    "target_words": [
     {
      "surface": "저기요",
      "lemma": "저기요",
      "vocab_id": "v_1405"
     },
     {
      "surface": "불고기",
      "lemma": "불고기",
      "vocab_id": "v_1346"
     },
     {
      "surface": "하나하고",
      "lemma": "하나",
      "vocab_id": "v_1103"
     },
     {
      "surface": "물",
      "lemma": "물",
      "vocab_id": "v_1308"
     },
     {
      "surface": "주세요",
      "lemma": "주다",
      "vocab_id": "v_1447"
     }
    ],
    "grammar_ids": []
   },
   {
    "sentence_index": 6,
    "speaker": "B",
    "ko": "아, 많이 먹어서 배불러요. 제가 계산해요.",
    "zh": "啊，吃了好多，好飽。我來結帳。",
    "target_words": [
     {
      "surface": "많이",
      "lemma": "많이",
      "vocab_id": "v_1386"
     },
     {
      "surface": "먹어서",
      "lemma": "먹다",
      "vocab_id": "v_1749"
     },
     {
      "surface": "배불러요",
      "lemma": "배부르다",
      "vocab_id": "v_1385"
     },
     {
      "surface": "제가",
      "lemma": "저",
      "vocab_id": "v_1010"
     },
     {
      "surface": "계산해요",
      "lemma": "계산하다",
      "vocab_id": "new_02"
     }
    ],
    "grammar_ids": [
     "g_124",
     "g_123"
    ]
   }
  ],
  "challenge_vocab": [
   {
    "id": "new_01",
    "level": 2,
    "word": "시키다",
    "pos": "動詞",
    "hanja": null,
    "meaning_zh": "點（餐）、叫（外送）"
   },
   {
    "id": "new_02",
    "level": 2,
    "word": "계산하다",
    "pos": "動詞",
    "hanja": "計算",
    "meaning_zh": "結帳、付錢；計算"
   }
  ],
  "grammar_notes": [
   {
    "grammar_id": "g_123",
    "pattern": "動詞／形容詞語幹 + -아요/어요",
    "meaning": "禮貌的口語結尾（현재 해요體）",
    "explanation": "最常用的禮貌說法，日常對話幾乎都用它。語幹最後的母音是 ㅏ 或 ㅗ 就接 -아요（달다 → 달아요），其他接 -어요（먹다 → 먹어요），하다 變成 해요（계산하다 → 계산해요）。同一個形式靠語調分辨：句尾往下是陳述（맛있어요.），往上是問句（맛있어요?↗），也可以當「我們一起…吧」的提議（불고기를 시켜요.）。",
    "extra_example_ko": "저는 아침에 우유를 마셔요.",
    "extra_example_zh": "我早上喝牛奶。"
   },
   {
    "grammar_id": "g_124",
    "pattern": "動詞／形容詞語幹 + -아서/어서",
    "meaning": "因為…所以…（說明原因）",
    "explanation": "前半句說原因，後半句說結果。接法和 -아요/어요 一樣：먹다 → 먹어서、배고프다 → 배고파서。要注意兩點：① 就算是過去的事，前半句也不加 -았/었，時態放在後半句（많이 먹어서 배불렀어요）；② 後半句不能接命令或提議，例如不能說「배고파서 먹으세요」。",
    "extra_example_ko": "배가 고파서 라면을 먹었어요.",
    "extra_example_zh": "肚子餓了，所以吃了泡麵。"
   }
  ]
 }
];
