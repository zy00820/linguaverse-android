// ============================================================
// 中考3500词汇课程数据
// 含中考高频词汇，持续扩展中
// 课程ID: en-zk3500
// 适配 LinguaVerse 多语种学习平台
// ============================================================

var ZK3500_DATA = {
  id: "en-zk3500",
  name: "中考3500词",
  nameEn: "Zhongkao 3500 Words",
  flag: "🇬🇧",
  voice: "en-US",
  description: "精选中考高频3500词，按CEFR标准分级，涵盖日常生活、学校学习、社会文化等核心话题，助你轻松备战中考！",
  levels: [
    // ======================== A1 基础词汇（上） ========================
    {
      id: "A1",
      name: "基础词汇（上）",
      cefr: "A1",
      description: "掌握日常问候、学校生活、饮食健康等基础高频词汇。",
      lessons: [
        {
          id: "zk-a1-01",
          title: "日常生活",
          description: "学习日常生活中的高频词汇，如问候、时间、情绪等。",
          vocabulary: [
            { word: "hello", phonetic: "/həˈloʊ/", translation: "你好", example: "Hello, how are you today?", exampleTrans: "你好，你今天怎么样？" },
            { word: "good", phonetic: "/ɡʊd/", translation: "好的", example: "This is a good book.", exampleTrans: "这是一本好书。" },
            { word: "morning", phonetic: "/ˈmɔːrnɪŋ/", translation: "早晨", example: "I get up early every morning.", exampleTrans: "我每天早上早起。" },
            { word: "day", phonetic: "/deɪ/", translation: "天；日子", example: "What a beautiful day!", exampleTrans: "多美好的一天！" },
            { word: "night", phonetic: "/naɪt/", translation: "夜晚", example: "The stars shine at night.", exampleTrans: "星星在夜晚闪耀。" },
            { word: "today", phonetic: "/təˈdeɪ/", translation: "今天", example: "Today is my birthday.", exampleTrans: "今天是我的生日。" },
            { word: "tomorrow", phonetic: "/təˈmɔːroʊ/", translation: "明天", example: "I will go to school tomorrow.", exampleTrans: "我明天要去上学。" },
            { word: "yesterday", phonetic: "/ˈjestərdeɪ/", translation: "昨天", example: "I visited my grandma yesterday.", exampleTrans: "我昨天去看望了奶奶。" },
            { word: "always", phonetic: "/ˈɔːlweɪz/", translation: "总是", example: "She always gets up early.", exampleTrans: "她总是早起。" },
            { word: "usually", phonetic: "/ˈjuːʒuəli/", translation: "通常", example: "I usually walk to school.", exampleTrans: "我通常步行去上学。" },
            { word: "sometimes", phonetic: "/ˈsʌmtaɪmz/", translation: "有时", example: "Sometimes I read before bed.", exampleTrans: "有时我睡前读书。" },
            { word: "never", phonetic: "/ˈnevər/", translation: "从不", example: "I never eat fast food.", exampleTrans: "我从不吃快餐。" },
            { word: "early", phonetic: "/ˈɜːrli/", translation: "早的", example: "Please come early tomorrow.", exampleTrans: "请明天早点来。" },
            { word: "late", phonetic: "/leɪt/", translation: "迟的", example: "Don't be late for school.", exampleTrans: "上学不要迟到。" },
            { word: "busy", phonetic: "/ˈbɪzi/", translation: "忙碌的", example: "My father is very busy.", exampleTrans: "我父亲非常忙。" },
            { word: "free", phonetic: "/friː/", translation: "空闲的；免费的", example: "I am free this weekend.", exampleTrans: "我这周末有空。" },
            { word: "tired", phonetic: "/taɪərd/", translation: "疲倦的", example: "I am tired after running.", exampleTrans: "跑步后我很累。" },
            { word: "happy", phonetic: "/ˈhæpi/", translation: "快乐的", example: "I feel happy today.", exampleTrans: "我今天感到很开心。" },
            { word: "sad", phonetic: "/sæd/", translation: "悲伤的", example: "She looks very sad.", exampleTrans: "她看起来很伤心。" },
            { word: "angry", phonetic: "/ˈæŋɡri/", translation: "生气的", example: "Don't make your mother angry.", exampleTrans: "别让你妈妈生气。" }
          ],
          grammar: [
            { question: "选择正确的副词：", prompt: "She ___ gets up at six.", options:["always","ever","already","yet"], answer: 0, explanation: "always 表示「总是」，用于描述习惯性动作。" },
            { question: "选择正确的时态：", prompt: "I ___ my grandma yesterday.", options:["visit","visited","visiting","will visit"], answer: 1, explanation: "yesterday 是过去时间标志词，需用一般过去时。" },
            { question: "选择正确的介词：", prompt: "Don't be late ___ school.", options:["in","on","at","for"], answer: 3, explanation: "be late for 是固定搭配，意为「迟到」。" }
          ],
          listening: {
            audioText: "Hello, how are you today? I usually get up early, but today I am a little tired. Yesterday I visited my grandma and we had a happy time together. Tomorrow I will go to school early.",
            questions: [
              { question: "How does the speaker feel today?", options: ["Happy","Tired","Angry","Sad"], answer: 1 },
              { question: "What did the speaker do yesterday?", options: ["Went to school","Visited grandma","Got up early","Ate fast food"], answer: 1 }
            ]
          },
          speaking: [
            { phrase: "Hello, how are you today?", translation: "你好，你今天怎么样？" },
            { phrase: "I usually get up early.", translation: "我通常早起。" },
            { phrase: "Don't be late for school.", translation: "上学不要迟到。" }
          ]
        },
        {
          id: "zk-a1-02",
          title: "学校与学习",
          description: "学习学校生活、课堂用语和学习方法相关词汇。",
          vocabulary: [
            { word: "school", phonetic: "/skuːl/", translation: "学校", example: "I go to school every day.", exampleTrans: "我每天去上学。" },
            { word: "teacher", phonetic: "/ˈtiːtʃər/", translation: "老师", example: "Our teacher is very kind.", exampleTrans: "我们的老师很和蔼。" },
            { word: "student", phonetic: "/ˈstuːdnt/", translation: "学生", example: "There are many students in our class.", exampleTrans: "我们班有很多学生。" },
            { word: "class", phonetic: "/klæs/", translation: "班级；课", example: "It's time for English class.", exampleTrans: "该上英语课了。" },
            { word: "lesson", phonetic: "/ˈlesn/", translation: "课程；教训", example: "We have six lessons today.", exampleTrans: "我们今天有六节课。" },
            { word: "study", phonetic: "/ˈstʌdi/", translation: "学习", example: "I study English every evening.", exampleTrans: "我每天晚上学英语。" },
            { word: "learn", phonetic: "/lɜːrn/", translation: "学习；了解", example: "I want to learn to swim.", exampleTrans: "我想学游泳。" },
            { word: "read", phonetic: "/riːd/", translation: "阅读", example: "I like to read storybooks.", exampleTrans: "我喜欢读故事书。" },
            { word: "write", phonetic: "/raɪt/", translation: "写", example: "Please write your name here.", exampleTrans: "请在这里写上你的名字。" },
            { word: "book", phonetic: "/bʊk/", translation: "书", example: "This book is very interesting.", exampleTrans: "这本书很有趣。" },
            { word: "pen", phonetic: "/pen/", translation: "钢笔", example: "May I borrow your pen?", exampleTrans: "可以借用你的钢笔吗？" },
            { word: "paper", phonetic: "/ˈpeɪpər/", translation: "纸；论文", example: "Please give me a piece of paper.", exampleTrans: "请给我一张纸。" },
            { word: "exam", phonetic: "/ɪɡˈzæm/", translation: "考试", example: "The final exam is next week.", exampleTrans: "期末考试在下周。" },
            { word: "test", phonetic: "/test/", translation: "测试", example: "We have a spelling test today.", exampleTrans: "我们今天有拼写测试。" },
            { word: "homework", phonetic: "/ˈhoʊmwɜːrk/", translation: "家庭作业", example: "I finish my homework before dinner.", exampleTrans: "我在晚饭前完成作业。" },
            { word: "subject", phonetic: "/ˈsʌbdʒekt/", translation: "科目；主题", example: "What is your favorite subject?", exampleTrans: "你最喜欢的科目是什么？" },
            { word: "math", phonetic: "/mæθ/", translation: "数学", example: "Math is difficult but useful.", exampleTrans: "数学难但很有用。" },
            { word: "science", phonetic: "/ˈsaɪəns/", translation: "科学", example: "I like doing science experiments.", exampleTrans: "我喜欢做科学实验。" },
            { word: "history", phonetic: "/ˈhɪstəri/", translation: "历史", example: "Chinese history is very long.", exampleTrans: "中国历史非常悠久。" },
            { word: "language", phonetic: "/ˈlæŋɡwɪdʒ/", translation: "语言", example: "English is a useful language.", exampleTrans: "英语是一门有用的语言。" }
          ],
          grammar: [
            { question: "选择正确的动词形式：", prompt: "I ___ English every evening.", options:["study","studies","studying","studied"], answer: 0, explanation: "主语 I 后用动词原形。" },
            { question: "选择正确的不定代词：", prompt: "There are ___ students in our class.", options:["much","many","little","less"], answer: 1, explanation: "students 是可数名词复数，用 many 修饰。" },
            { question: "选择正确的物主代词：", prompt: "What is ___ favorite subject?", options:["you","your","yours","yourself"], answer: 1, explanation: "形容词性物主代词 your 修饰名词 favorite subject。" }
          ],
          listening: {
            audioText: "Good morning, class. Today we have a math test. Please take out your pens and paper. You have forty minutes to finish the exam. Don't forget to write your name on the paper. Good luck, everyone!",
            questions: [
              { question: "What test do the students have today?", options: ["English","Math","Science","History"], answer: 1 },
              { question: "How long do they have for the exam?", options: ["30 minutes","40 minutes","50 minutes","60 minutes"], answer: 1 }
            ]
          },
          speaking: [
            { phrase: "What is your favorite subject?", translation: "你最喜欢的科目是什么？" },
            { phrase: "I finish my homework before dinner.", translation: "我在晚饭前完成作业。" },
            { phrase: "The final exam is next week.", translation: "期末考试在下周。" }
          ]
        },
        {
          id: "zk-a1-03",
          title: "饮食与健康",
          description: "学习食物、饮品及健康生活相关词汇。",
          vocabulary: [
            { word: "eat", phonetic: "/iːt/", translation: "吃", example: "We eat three meals a day.", exampleTrans: "我们一天吃三顿饭。" },
            { word: "drink", phonetic: "/drɪŋk/", translation: "喝", example: "I drink a glass of milk every morning.", exampleTrans: "我每天早上喝一杯牛奶。" },
            { word: "food", phonetic: "/fuːd/", translation: "食物", example: "Chinese food is delicious.", exampleTrans: "中国菜很美味。" },
            { word: "water", phonetic: "/ˈwɔːtər/", translation: "水", example: "Please drink more water.", exampleTrans: "请多喝水。" },
            { word: "fruit", phonetic: "/fruːt/", translation: "水果", example: "Apples are my favorite fruit.", exampleTrans: "苹果是我最喜欢的水果。" },
            { word: "vegetable", phonetic: "/ˈvedʒtəbl/", translation: "蔬菜", example: "Eating vegetables is good for health.", exampleTrans: "吃蔬菜对健康有益。" },
            { word: "meat", phonetic: "/miːt/", translation: "肉", example: "I don't eat much meat.", exampleTrans: "我不怎么吃肉。" },
            { word: "rice", phonetic: "/raɪs/", translation: "米饭", example: "Rice is the main food in China.", exampleTrans: "米饭是中国的主食。" },
            { word: "bread", phonetic: "/bred/", translation: "面包", example: "I had bread for breakfast.", exampleTrans: "我早餐吃了面包。" },
            { word: "milk", phonetic: "/mɪlk/", translation: "牛奶", example: "Milk is good for your bones.", exampleTrans: "牛奶对你的骨骼有好处。" },
            { word: "tea", phonetic: "/tiː/", translation: "茶", example: "Would you like a cup of tea?", exampleTrans: "来杯茶吗？" },
            { word: "coffee", phonetic: "/ˈkɔːfi/", translation: "咖啡", example: "He drinks coffee every morning.", exampleTrans: "他每天早上喝咖啡。" },
            { word: "healthy", phonetic: "/ˈhelθi/", translation: "健康的", example: "We should keep a healthy diet.", exampleTrans: "我们应该保持健康的饮食。" },
            { word: "sick", phonetic: "/sɪk/", translation: "生病的", example: "She is sick and stays in bed.", exampleTrans: "她生病了，卧床休息。" },
            { word: "doctor", phonetic: "/ˈdɑːktər/", translation: "医生", example: "You should see a doctor.", exampleTrans: "你应该去看医生。" },
            { word: "medicine", phonetic: "/ˈmedɪsn/", translation: "药", example: "Take this medicine three times a day.", exampleTrans: "这药一天吃三次。" },
            { word: "hospital", phonetic: "/ˈhɑːspɪtl/", translation: "医院", example: "The hospital is near our school.", exampleTrans: "医院在我们学校附近。" },
            { word: "exercise", phonetic: "/ˈeksərsaɪz/", translation: "锻炼", example: "Exercise makes you strong.", exampleTrans: "锻炼让你更强壮。" },
            { word: "rest", phonetic: "/rest/", translation: "休息", example: "You need a good rest.", exampleTrans: "你需要好好休息。" },
            { word: "sleep", phonetic: "/sliːp/", translation: "睡觉", example: "I sleep eight hours every night.", exampleTrans: "我每晚睡八个小时。" }
          ],
          grammar: [
            { question: "选择正确的搭配：", prompt: "Eating vegetables ___ good for health.", options:["is","are","be","am"], answer: 0, explanation: "动名词短语作主语视为单数，用 is。" },
            { question: "选择正确的量词：", prompt: "I drink a ___ of milk every morning.", options:["piece","glass","bowl","slice"], answer: 1, explanation: "a glass of milk 意为「一杯牛奶」。" },
            { question: "选择正确的介词：", prompt: "Take this medicine three times ___ day.", options:["in","on","a","the"], answer: 2, explanation: "three times a day 意为「一天三次」，用 a 表示「每一」。" }
          ],
          listening: {
            audioText: "What do you usually have for breakfast? I usually have bread and milk. Sometimes I eat fruit too. My mother says eating a healthy breakfast is very important. She also tells me to drink more water and exercise every day. I think she is right.",
            questions: [
              { question: "What does the speaker usually have for breakfast?", options: ["Rice and meat","Bread and milk","Fruit only","Coffee and cake"], answer: 1 },
              { question: "What does the mother tell the speaker to do?", options: ["Study harder","Sleep more","Drink more water and exercise","Eat more meat"], answer: 2 }
            ]
          },
          speaking: [
            { phrase: "What do you usually have for breakfast?", translation: "你早餐通常吃什么？" },
            { phrase: "Eating vegetables is good for health.", translation: "吃蔬菜对健康有益。" },
            { phrase: "You should see a doctor.", translation: "你应该去看医生。" }
          ]
        },
        {
          id: "zk-a1-04",
          title: "自然与环境",
          description: "学习自然界、天气和季节相关的词汇。",
          vocabulary: [
            { word: "sun", phonetic: "/sʌn/", translation: "太阳", example: "The sun rises in the east.", exampleTrans: "太阳从东方升起。" },
            { word: "moon", phonetic: "/muːn/", translation: "月亮", example: "The moon is bright tonight.", exampleTrans: "今晚月亮很亮。" },
            { word: "star", phonetic: "/stɑːr/", translation: "星星", example: "There are many stars in the sky.", exampleTrans: "天空中有很多星星。" },
            { word: "sky", phonetic: "/skaɪ/", translation: "天空", example: "Look at the beautiful sky!", exampleTrans: "看那美丽的天空！" },
            { word: "rain", phonetic: "/reɪn/", translation: "雨；下雨", example: "It often rains in spring.", exampleTrans: "春天经常下雨。" },
            { word: "snow", phonetic: "/snoʊ/", translation: "雪；下雪", example: "It snowed heavily last night.", exampleTrans: "昨晚下了大雪。" },
            { word: "wind", phonetic: "/wɪnd/", translation: "风", example: "The wind is blowing hard.", exampleTrans: "风刮得很大。" },
            { word: "cloud", phonetic: "/klaʊd/", translation: "云", example: "The sky is full of clouds.", exampleTrans: "天空满是云。" },
            { word: "river", phonetic: "/ˈrɪvər/", translation: "河流", example: "There is a river near our village.", exampleTrans: "我们村附近有一条河。" },
            { word: "mountain", phonetic: "/ˈmaʊntən/", translation: "山", example: "The mountain is very high.", exampleTrans: "那座山很高。" },
            { word: "tree", phonetic: "/triː/", translation: "树", example: "We should plant more trees.", exampleTrans: "我们应该种更多的树。" },
            { word: "flower", phonetic: "/ˈflaʊər/", translation: "花", example: "The flowers are blooming.", exampleTrans: "花开了。" },
            { word: "grass", phonetic: "/ɡræs/", translation: "草", example: "Don't walk on the grass.", exampleTrans: "不要踩踏草坪。" },
            { word: "animal", phonetic: "/ˈænɪml/", translation: "动物", example: "I love all kinds of animals.", exampleTrans: "我喜欢各种动物。" },
            { word: "bird", phonetic: "/bɜːrd/", translation: "鸟", example: "The bird is singing in the tree.", exampleTrans: "鸟在树上唱歌。" },
            { word: "fish", phonetic: "/fɪʃ/", translation: "鱼", example: "There are many fish in the lake.", exampleTrans: "湖里有很多鱼。" },
            { word: "earth", phonetic: "/ɜːrθ/", translation: "地球；土地", example: "We should protect the earth.", exampleTrans: "我们应该保护地球。" },
            { word: "weather", phonetic: "/ˈweðər/", translation: "天气", example: "What's the weather like today?", exampleTrans: "今天天气怎么样？" },
            { word: "season", phonetic: "/ˈsiːzn/", translation: "季节", example: "Spring is my favorite season.", exampleTrans: "春天是我最喜欢的季节。" },
            { word: "spring", phonetic: "/sprɪŋ/", translation: "春天", example: "Flowers bloom in spring.", exampleTrans: "春天百花盛开。" }
          ],
          grammar: [
            { question: "选择正确的介词：", prompt: "The sun rises ___ the east.", options:["in","on","at","from"], answer: 0, explanation: "in the east 意为「在东方」，方位用 in。" },
            { question: "选择正确的句型：", prompt: "What's the weather ___ today?", options:["like","about","for","with"], answer: 0, explanation: "What's the weather like? 是询问天气的固定句型。" },
            { question: "选择正确的动词：", prompt: "It often ___ in spring.", options:["rain","rains","raining","rained"], answer: 1, explanation: "主语 it 第三人称单数，一般现在时动词加 s。" }
          ],
          listening: {
            audioText: "What's the weather like today? It's sunny but a little windy. I love spring because flowers bloom and the weather gets warm. My favorite season is spring. In spring, we can see many birds and flowers. It often rains, but the rain makes the trees and grass green.",
            questions: [
              { question: "What's the weather like today?", options: ["Rainy and cold","Sunny and windy","Snowy and cold","Cloudy and warm"], answer: 1 },
              { question: "Why does the speaker love spring?", options: ["It is hot","Flowers bloom and it gets warm","It snows a lot","The leaves fall"], answer: 1 }
            ]
          },
          speaking: [
            { phrase: "What's the weather like today?", translation: "今天天气怎么样？" },
            { phrase: "Spring is my favorite season.", translation: "春天是我最喜欢的季节。" },
            { phrase: "We should protect the earth.", translation: "我们应该保护地球。" }
          ]
        },
        {
          id: "zk-a1-05",
          title: "家庭与人物",
          description: "学习家庭成员、人物描述相关词汇。",
          vocabulary: [
            { word: "father", phonetic: "/ˈfɑːðər/", translation: "父亲", example: "My father is a teacher.", exampleTrans: "我父亲是一位老师。" },
            { word: "mother", phonetic: "/ˈmʌðər/", translation: "母亲", example: "My mother cooks delicious food.", exampleTrans: "我妈妈做的饭很好吃。" },
            { word: "brother", phonetic: "/ˈbrʌðər/", translation: "兄弟", example: "My brother is two years older than me.", exampleTrans: "我哥哥比我大两岁。" },
            { word: "sister", phonetic: "/ˈsɪstər/", translation: "姐妹", example: "My sister is a nurse.", exampleTrans: "我姐姐是一名护士。" },
            { word: "son", phonetic: "/sʌn/", translation: "儿子", example: "They have two sons.", exampleTrans: "他们有两个儿子。" },
            { word: "daughter", phonetic: "/ˈdɔːtər/", translation: "女儿", example: "Their daughter is very smart.", exampleTrans: "他们的女儿很聪明。" },
            { word: "husband", phonetic: "/ˈhʌzbənd/", translation: "丈夫", example: "Her husband is a doctor.", exampleTrans: "她的丈夫是医生。" },
            { word: "wife", phonetic: "/waɪf/", translation: "妻子", example: "His wife works in a hospital.", exampleTrans: "他的妻子在医院工作。" },
            { word: "parent", phonetic: "/ˈperənt/", translation: "父（母）亲", example: "My parents love me very much.", exampleTrans: "我的父母非常爱我。" },
            { word: "child", phonetic: "/tʃaɪld/", translation: "孩子", example: "The child is playing in the park.", exampleTrans: "那个孩子正在公园里玩。" },
            { word: "friend", phonetic: "/frɛnd/", translation: "朋友", example: "She is my best friend.", exampleTrans: "她是我最好的朋友。" },
            { word: "neighbor", phonetic: "/ˈneɪbər/", translation: "邻居", example: "Our neighbors are very friendly.", exampleTrans: "我们的邻居很友好。" },
            { word: "man", phonetic: "/mæn/", translation: "男人", example: "The man is reading a newspaper.", exampleTrans: "那个男人在看报纸。" },
            { word: "woman", phonetic: "/ˈwʊmən/", translation: "女人", example: "The woman is very kind.", exampleTrans: "那位女士很和善。" },
            { word: "boy", phonetic: "/bɔɪ/", translation: "男孩", example: "The boy is running fast.", exampleTrans: "那个男孩跑得很快。" },
            { word: "girl", phonetic: "/ɡɜːrl/", translation: "女孩", example: "The girl is singing a song.", exampleTrans: "那个女孩在唱歌。" },
            { word: "baby", phonetic: "/ˈbeɪbi/", translation: "婴儿", example: "The baby is sleeping.", exampleTrans: "婴儿在睡觉。" },
            { word: "adult", phonetic: "/əˈdʌlt/", translation: "成年人", example: "This movie is for adults only.", exampleTrans: "这部电影只适合成年人观看。" },
            { word: "person", phonetic: "/ˈpɜːrsn/", translation: "人", example: "She is a kind person.", exampleTrans: "她是一个善良的人。" },
            { word: "people", phonetic: "/ˈpiːpl/", translation: "人们", example: "Many people like this song.", exampleTrans: "很多人喜欢这首歌。" }
          ],
          grammar: [
            { question: "选择正确的复数形式：", prompt: "There are many ___ in the park.", options:["child","childs","children","childrens"], answer: 2, explanation: "child 的复数是不规则变化 children。" },
            { question: "选择正确的比较级：", prompt: "My brother is two years ___ than me.", options:["old","older","oldest","elder"], answer: 1, explanation: "than 提示用比较级 older。" },
            { question: "选择正确的代词：", prompt: "___ parents love me very much.", options:["I","Me","My","Mine"], answer: 2, explanation: "形容词性物主代词 My 修饰名词 parents。" }
          ],
          listening: {
            audioText: "Let me introduce my family. My father is a teacher and my mother is a nurse. I have one brother and one sister. My brother is older than me and my sister is younger. We are a happy family. On weekends, we often visit our grandparents together.",
            questions: [
              { question: "What does the father do?", options: ["Doctor","Teacher","Nurse","Driver"], answer: 1 },
              { question: "How many siblings does the speaker have?", options: ["One","Two","Three","None"], answer: 1 }
            ]
          },
          speaking: [
            { phrase: "Let me introduce my family.", translation: "让我介绍一下我的家庭。" },
            { phrase: "My father is a teacher.", translation: "我父亲是一位老师。" },
            { phrase: "We are a happy family.", translation: "我们是一个幸福的家庭。" }
          ]
        }
      ]
    },
    // ======================== A2 基础词汇（下） ========================
    {
      id: "A2",
      name: "基础词汇（下）",
      cefr: "A2",
      description: "扩展社会文化、科技、旅行、购物、运动等话题词汇。",
      lessons: [
        {
          id: "zk-a2-01",
          title: "社会与文化",
          description: "学习社会文化、习俗和国际交流相关词汇。",
          vocabulary: [
            { word: "society", phonetic: "/səˈsaɪəti/", translation: "社会", example: "We live in a modern society.", exampleTrans: "我们生活在一个现代社会。" },
            { word: "culture", phonetic: "/ˈkʌltʃər/", translation: "文化", example: "Chinese culture has a long history.", exampleTrans: "中国文化有着悠久的历史。" },
            { word: "custom", phonetic: "/ˈkʌstəm/", translation: "习俗", example: "It is a custom to eat dumplings during the Spring Festival.", exampleTrans: "春节吃饺子是一种习俗。" },
            { word: "tradition", phonetic: "/trəˈdɪʃn/", translation: "传统", example: "We should keep our traditions alive.", exampleTrans: "我们应该让传统保持活力。" },
            { word: "festival", phonetic: "/ˈfestɪvl/", translation: "节日", example: "The Spring Festival is the most important festival in China.", exampleTrans: "春节是中国最重要的节日。" },
            { word: "celebrate", phonetic: "/ˈselɪbreɪt/", translation: "庆祝", example: "We celebrate New Year's Day together.", exampleTrans: "我们一起庆祝元旦。" },
            { word: "holiday", phonetic: "/ˈhɑːlədeɪ/", translation: "假日", example: "We have a long holiday in summer.", exampleTrans: "我们夏天有一个长假。" },
            { word: "foreign", phonetic: "/ˈfɔːrən/", translation: "外国的", example: "She can speak three foreign languages.", exampleTrans: "她会说三门外语。" },
            { word: "abroad", phonetic: "/əˈbrɔːd/", translation: "在国外", example: "He went abroad to study.", exampleTrans: "他去国外学习了。" },
            { word: "international", phonetic: "/ˌɪntərˈnæʃənl/", translation: "国际的", example: "English is an international language.", exampleTrans: "英语是一门国际语言。" },
            { word: "national", phonetic: "/ˈnæʃənl/", translation: "国家的", example: "The national flag is red.", exampleTrans: "国旗是红色的。" },
            { word: "local", phonetic: "/ˈloʊkl/", translation: "本地的", example: "The local food is very good.", exampleTrans: "本地的食物很好。" },
            { word: "modern", phonetic: "/ˈmɑːdərn/", translation: "现代的", example: "This is a modern city.", exampleTrans: "这是一座现代化城市。" },
            { word: "ancient", phonetic: "/ˈeɪnʃənt/", translation: "古老的", example: "The ancient city has a long history.", exampleTrans: "这座古城有着悠久的历史。" },
            { word: "community", phonetic: "/kəˈmjuːnəti/", translation: "社区", example: "Our community is very friendly.", exampleTrans: "我们的社区非常友好。" },
            { word: "population", phonetic: "/ˌpɑːpjuˈleɪʃn/", translation: "人口", example: "China has a large population.", exampleTrans: "中国有大量人口。" },
            { word: "citizen", phonetic: "/ˈsɪtɪzn/", translation: "公民", example: "Every citizen should follow the law.", exampleTrans: "每个公民都应该遵守法律。" },
            { word: "native", phonetic: "/ˈneɪtɪv/", translation: "本族的；本地的", example: "She is a native speaker of Chinese.", exampleTrans: "她的母语是中文。" },
            { word: "respect", phonetic: "/rɪˈspekt/", translation: "尊重", example: "We should respect old people.", exampleTrans: "我们应该尊敬老人。" },
            { word: "belief", phonetic: "/bɪˈliːf/", translation: "信仰；信念", example: "She has a strong belief in education.", exampleTrans: "她对教育有坚定的信念。" }
          ],
          grammar: [
            { question: "选择正确的介词：", prompt: "He went abroad ___ study.", options:["for","to","in","at"], answer: 1, explanation: "to study 是不定式表目的。" },
            { question: "选择正确的冠词：", prompt: "Chinese culture has ___ long history.", options:["a","an","the","/"], answer: 0, explanation: "a long history 泛指一段悠久的历史，用 a。" },
            { question: "选择正确的动词：", prompt: "We ___ New Year's Day together every year.", options:["celebrate","celebrates","celebrated","celebrating"], answer: 0, explanation: "every year 表示习惯性动作，用一般现在时。" }
          ],
          listening: {
            audioText: "Welcome to our city! It is an ancient city with a long history and rich culture. We have many traditional festivals throughout the year. The most important one is the Spring Festival. People celebrate it with their families. Many foreign visitors come here every year to learn about our customs and traditions.",
            questions: [
              { question: "What kind of city is it?", options: ["A modern city","An ancient city","A small town","A new city"], answer: 1 },
              { question: "What is the most important festival?", options: ["Mid-Autumn Festival","Dragon Boat Festival","Spring Festival","Lantern Festival"], answer: 2 }
            ]
          },
          speaking: [
            { phrase: "Chinese culture has a long history.", translation: "中国文化有着悠久的历史。" },
            { phrase: "The Spring Festival is the most important festival.", translation: "春节是最重要的节日。" },
            { phrase: "We should respect different cultures.", translation: "我们应该尊重不同的文化。" }
          ]
        },
        {
          id: "zk-a2-02",
          title: "科技与未来",
          description: "学习科技、互联网及未来生活相关词汇。",
          vocabulary: [
            { word: "technology", phonetic: "/tekˈnɑːlədʒi/", translation: "技术", example: "Technology makes our life easier.", exampleTrans: "科技让我们的生活更便捷。" },
            { word: "computer", phonetic: "/kəmˈpjuːtər/", translation: "电脑", example: "I use a computer to do my homework.", exampleTrans: "我用电脑做作业。" },
            { word: "internet", phonetic: "/ˈɪntərnet/", translation: "互联网", example: "The internet connects people around the world.", exampleTrans: "互联网连接了世界各地的人。" },
            { word: "phone", phonetic: "/foʊn/", translation: "电话；手机", example: "Can I use your phone?", exampleTrans: "我能用一下你的手机吗？" },
            { word: "machine", phonetic: "/məˈʃiːn/", translation: "机器", example: "This machine is very useful.", exampleTrans: "这台机器非常有用。" },
            { word: "robot", phonetic: "/ˈroʊbɑːt/", translation: "机器人", example: "Robots can help us do housework.", exampleTrans: "机器人能帮我们做家务。" },
            { word: "future", phonetic: "/ˈfjuːtʃər/", translation: "未来", example: "What will the future be like?", exampleTrans: "未来会是什么样的？" },
            { word: "invent", phonetic: "/ɪnˈvent/", translation: "发明", example: "Who invented the telephone?", exampleTrans: "谁发明了电话？" },
            { word: "discover", phonetic: "/dɪˈskʌvər/", translation: "发现", example: "Columbus discovered America.", exampleTrans: "哥伦布发现了美洲。" },
            { word: "research", phonetic: "/rɪˈsɜːrtʃ/", translation: "研究", example: "They are doing research on cancer.", exampleTrans: "他们在做癌症研究。" },
            { word: "experiment", phonetic: "/ɪkˈsperɪmənt/", translation: "实验", example: "The experiment was successful.", exampleTrans: "实验成功了。" },
            { word: "digital", phonetic: "/ˈdɪdʒɪtl/", translation: "数字的", example: "We live in a digital age.", exampleTrans: "我们生活在数字时代。" },
            { word: "software", phonetic: "/ˈsɔːftwer/", translation: "软件", example: "This software is easy to use.", exampleTrans: "这个软件很好用。" },
            { word: "program", phonetic: "/ˈproʊɡræm/", translation: "程序；节目", example: "I am learning to write programs.", exampleTrans: "我正在学习编写程序。" },
            { word: "system", phonetic: "/ˈsɪstəm/", translation: "系统", example: "Our education system needs improvement.", exampleTrans: "我们的教育体系需要改进。" },
            { word: "information", phonetic: "/ˌɪnfərˈmeɪʃn/", translation: "信息", example: "You can find information on the internet.", exampleTrans: "你可以在网上找到信息。" },
            { word: "data", phonetic: "/ˈdeɪtə/", translation: "数据", example: "We need more data to support the conclusion.", exampleTrans: "我们需要更多数据来支持结论。" },
            { word: "network", phonetic: "/ˈnetwɜːrk/", translation: "网络", example: "The network is very fast.", exampleTrans: "网络非常快。" },
            { word: "update", phonetic: "/ʌpˈdeɪt/", translation: "更新", example: "Please update your software.", exampleTrans: "请更新你的软件。" },
            { word: "develop", phonetic: "/dɪˈveləp/", translation: "发展；开发", example: "China is developing rapidly.", exampleTrans: "中国正在快速发展。" }
          ],
          grammar: [
            { question: "选择正确的时态：", prompt: "Who ___ the telephone?", options:["invent","invents","invented","inventing"], answer: 2, explanation: "发明电话是过去发生的事，用一般过去时。" },
            { question: "选择正确的词性：", prompt: "Technology makes our life ___.", options:["easily","easier","easy","more easily"], answer: 1, explanation: "make + 宾词 + 形容词比较级，easier 表示「更便捷」。" },
            { question: "选择正确的不定代词：", prompt: "You can find ___ information on the internet.", options:["many","much","few","a few"], answer: 1, explanation: "information 是不可数名词，用 much 修饰。" }
          ],
          listening: {
            audioText: "In the future, robots will help us do many things. They can clean the house, cook meals, and even help students with homework. The internet connects people around the world. You can find much information online. Technology is developing rapidly. We should learn to use computers and the internet wisely.",
            questions: [
              { question: "What will robots help us do in the future?", options: ["Only cook","Many things","Only clean","Nothing"], answer: 1 },
              { question: "What should we do with technology?", options: ["Fear it","Ignore it","Use it wisely","Avoid it"], answer: 2 }
            ]
          },
          speaking: [
            { phrase: "Technology makes our life easier.", translation: "科技让我们的生活更便捷。" },
            { phrase: "What will the future be like?", translation: "未来会是什么样的？" },
            { phrase: "We should learn to use the internet wisely.", translation: "我们应该学会明智地使用互联网。" }
          ]
        },
        {
          id: "zk-a2-03",
          title: "旅行与交通",
          description: "学习旅行、交通及方向指引相关词汇。",
          vocabulary: [
            { word: "travel", phonetic: "/ˈtrævl/", translation: "旅行", example: "I dream of traveling around the world.", exampleTrans: "我梦想环游世界。" },
            { word: "journey", phonetic: "/ˈdʒɜːrni/", translation: "旅程", example: "It was a long journey.", exampleTrans: "那是一段漫长的旅程。" },
            { word: "trip", phonetic: "/trɪp/", translation: "出行；旅行", example: "We had a school trip last week.", exampleTrans: "我们上周进行了学校旅行。" },
            { word: "arrive", phonetic: "/əˈraɪv/", translation: "到达", example: "We arrived at the airport at six.", exampleTrans: "我们六点到达机场。" },
            { word: "station", phonetic: "/ˈsteɪʃn/", translation: "车站", example: "The train station is very big.", exampleTrans: "火车站很大。" },
            { word: "airport", phonetic: "/ˈerpɔːrt/", translation: "机场", example: "Please arrive at the airport two hours early.", exampleTrans: "请提前两小时到达机场。" },
            { word: "ticket", phonetic: "/ˈtɪkɪt/", translation: "票", example: "I bought two tickets for the movie.", exampleTrans: "我买了两张电影票。" },
            { word: "passport", phonetic: "/ˈpæspɔːrt/", translation: "护照", example: "Don't forget to bring your passport.", exampleTrans: "别忘了带护照。" },
            { word: "map", phonetic: "/mæp/", translation: "地图", example: "Let me check the map.", exampleTrans: "让我查一下地图。" },
            { word: "direction", phonetic: "/dəˈrekʃn/", translation: "方向", example: "Can you tell me the direction to the museum?", exampleTrans: "你能告诉我去博物馆的方向吗？" },
            { word: "distance", phonetic: "/ˈdɪstəns/", translation: "距离", example: "The distance between the two cities is 200 kilometers.", exampleTrans: "两座城市之间的距离是200公里。" },
            { word: "road", phonetic: "/roʊd/", translation: "道路", example: "The road is very busy.", exampleTrans: "这条路很繁忙。" },
            { word: "street", phonetic: "/striːt/", translation: "街道", example: "There are many shops on this street.", exampleTrans: "这条街上有很多商店。" },
            { word: "bridge", phonetic: "/brɪdʒ/", translation: "桥", example: "The bridge was built in 1990.", exampleTrans: "这座桥建于1990年。" },
            { word: "vehicle", phonetic: "/ˈviːɪkl/", translation: "车辆", example: "Electric vehicles are becoming popular.", exampleTrans: "电动车越来越受欢迎。" },
            { word: "passenger", phonetic: "/ˈpæsəndʒər/", translation: "乘客", example: "The bus can carry 50 passengers.", exampleTrans: "这辆公交车能载50名乘客。" },
            { word: "drive", phonetic: "/draɪv/", translation: "驾驶", example: "My father drives to work every day.", exampleTrans: "我父亲每天开车去上班。" },
            { word: "fly", phonetic: "/flaɪ/", translation: "飞行", example: "We will fly to Shanghai tomorrow.", exampleTrans: "我们明天飞往上海。" },
            { word: "sail", phonetic: "/seɪl/", translation: "航行", example: "The ship sails across the ocean.", exampleTrans: "船横渡大洋。" },
            { word: "abroad", phonetic: "/əˈbrɔːd/", translation: "在国外", example: "I have never been abroad.", exampleTrans: "我从未出过国。" }
          ],
          grammar: [
            { question: "选择正确的介词：", prompt: "We arrived ___ the airport at six.", options:["in","on","at","to"], answer: 2, explanation: "arrive at 后接小地点（如机场），arrive in 后接大地点（如城市）。" },
            { question: "选择正确的时态：", prompt: "We ___ a school trip last week.", options:["have","has","had","having"], answer: 2, explanation: "last week 是过去时间标志词，用一般过去时 had。" },
            { question: "选择正确的动词：", prompt: "My father ___ to work every day.", options:["drive","drives","drove","driving"], answer: 1, explanation: "第三人称单数一般现在时动词加 s。" }
          ],
          listening: {
            audioText: "Excuse me, how can I get to the train station? Go straight along this road and turn left at the second traffic light. You will see the station on your right. The distance is about two kilometers. You can also take bus number five. It will take about ten minutes. Thank you very much! You're welcome.",
            questions: [
              { question: "Where does the person want to go?", options: ["Airport","Train station","Bus station","Museum"], answer: 1 },
              { question: "How far is it?", options: ["1 kilometer","2 kilometers","5 kilometers","10 kilometers"], answer: 1 }
            ]
          },
          speaking: [
            { phrase: "How can I get to the train station?", translation: "我怎么去火车站？" },
            { phrase: "Go straight and turn left.", translation: "直走然后左转。" },
            { phrase: "I dream of traveling around the world.", translation: "我梦想环游世界。" }
          ]
        },
        {
          id: "zk-a2-04",
          title: "购物与消费",
          description: "学习购物、价格及消费相关词汇。",
          vocabulary: [
            { word: "buy", phonetic: "/baɪ/", translation: "买", example: "I want to buy a new phone.", exampleTrans: "我想买一部新手机。" },
            { word: "sell", phonetic: "/sel/", translation: "卖", example: "They sell fresh fruit here.", exampleTrans: "他们在这里卖新鲜水果。" },
            { word: "price", phonetic: "/praɪs/", translation: "价格", example: "The price is too high for me.", exampleTrans: "这价格对我来说太高了。" },
            { word: "cost", phonetic: "/kɔːst/", translation: "花费", example: "The book costs twenty yuan.", exampleTrans: "这本书二十元。" },
            { word: "pay", phonetic: "/peɪ/", translation: "支付", example: "You can pay by phone.", exampleTrans: "你可以用手机支付。" },
            { word: "spend", phonetic: "/spend/", translation: "花费（时间/金钱）", example: "I spend two hours on homework every day.", exampleTrans: "我每天花两小时做作业。" },
            { word: "save", phonetic: "/seɪv/", translation: "节省；救", example: "We should save water.", exampleTrans: "我们应该节约用水。" },
            { word: "money", phonetic: "/ˈmʌni/", translation: "钱", example: "Time is money.", exampleTrans: "时间就是金钱。" },
            { word: "cash", phonetic: "/kæʃ/", translation: "现金", example: "Do you have enough cash?", exampleTrans: "你有足够的现金吗？" },
            { word: "cheap", phonetic: "/tʃiːp/", translation: "便宜的", example: "This shirt is very cheap.", exampleTrans: "这件衬衫很便宜。" },
            { word: "expensive", phonetic: "/ɪkˈspensɪv/", translation: "昂贵的", example: "The house is too expensive.", exampleTrans: "这房子太贵了。" },
            { word: "discount", phonetic: "/ˈdɪskaʊnt/", translation: "折扣", example: "There is a 20% discount today.", exampleTrans: "今天打八折。" },
            { word: "product", phonetic: "/ˈprɑːdʌkt/", translation: "产品", example: "This product is made in China.", exampleTrans: "这款产品是中国制造的。" },
            { word: "quality", phonetic: "/ˈkwɑːləti/", translation: "质量", example: "The quality of this product is excellent.", exampleTrans: "这款产品质量优秀。" },
            { word: "brand", phonetic: "/brænd/", translation: "品牌", example: "This is a famous brand.", exampleTrans: "这是一个知名品牌。" },
            { word: "market", phonetic: "/ˈmɑːrkɪt/", translation: "市场", example: "I went to the market to buy vegetables.", exampleTrans: "我去市场买蔬菜。" },
            { word: "shop", phonetic: "/ʃɑːp/", translation: "商店", example: "There is a new shop near our school.", exampleTrans: "我们学校附近有一家新商店。" },
            { word: "store", phonetic: "/stɔːr/", translation: "商店；储存", example: "The store opens at nine.", exampleTrans: "这家商店九点开门。" },
            { word: "choose", phonetic: "/tʃuːz/", translation: "选择", example: "You can choose any color you like.", exampleTrans: "你可以选择任何你喜欢的颜色。" },
            { word: "order", phonetic: "/ˈɔːrdər/", translation: "订购；顺序", example: "I would like to order a pizza.", exampleTrans: "我想点一个比萨。" }
          ],
          grammar: [
            { question: "选择正确的介词：", prompt: "I spend two hours ___ homework every day.", options:["in","on","at","for"], answer: 1, explanation: "spend time on sth. 是固定搭配。" },
            { question: "选择正确的动词：", prompt: "The book ___ twenty yuan.", options:["cost","costs","costing","costed"], answer: 1, explanation: "主语 The book 是第三人称单数，用 costs。" },
            { question: "选择正确的搭配：", prompt: "You can pay ___ phone.", options:["by","with","in","on"], answer: 0, explanation: "pay by... 表示用某种方式支付。" }
          ],
          listening: {
            audioText: "Welcome to our store! Can I help you? I'm looking for a birthday gift for my mother. How about this scarf? It's beautiful. How much is it? It's one hundred and fifty yuan. But today we have a twenty percent discount. So it's one hundred and twenty yuan. Great, I'll take it. How would you like to pay? By phone, please.",
            questions: [
              { question: "What does the customer want to buy?", options: ["A shirt","A scarf","A bag","A hat"], answer: 1 },
              { question: "How much does the customer pay?", options: ["150 yuan","120 yuan","100 yuan","200 yuan"], answer: 1 }
            ]
          },
          speaking: [
            { phrase: "How much is it?", translation: "多少钱？" },
            { phrase: "I'll take it.", translation: "我要了。" },
            { phrase: "There is a 20% discount today.", translation: "今天打八折。" }
          ]
        },
        {
          id: "zk-a2-05",
          title: "运动与娱乐",
          description: "学习体育运动、休闲娱乐相关词汇。",
          vocabulary: [
            { word: "sport", phonetic: "/spɔːrt/", translation: "运动", example: "What sport do you like?", exampleTrans: "你喜欢什么运动？" },
            { word: "play", phonetic: "/pleɪ/", translation: "玩；播放", example: "Let's play basketball after school.", exampleTrans: "放学后我们打篮球吧。" },
            { word: "game", phonetic: "/ɡeɪm/", translation: "游戏；比赛", example: "We won the basketball game.", exampleTrans: "我们赢了那场篮球赛。" },
            { word: "team", phonetic: "/tiːm/", translation: "队伍", example: "Our team played very well.", exampleTrans: "我们队表现得很好。" },
            { word: "win", phonetic: "/wɪn/", translation: "赢", example: "We worked hard to win the game.", exampleTrans: "我们努力赢得了比赛。" },
            { word: "lose", phonetic: "/luːz/", translation: "输；丢失", example: "Don't be sad if you lose.", exampleTrans: "输了也别难过。" },
            { word: "competition", phonetic: "/ˌkɑːmpəˈtɪʃn/", translation: "竞争；比赛", example: "She won first prize in the competition.", exampleTrans: "她在比赛中获得一等奖。" },
            { word: "match", phonetic: "/mætʃ/", translation: "比赛；匹配", example: "There is a football match tonight.", exampleTrans: "今晚有一场足球赛。" },
            { word: "race", phonetic: "/reɪs/", translation: "赛跑；比赛", example: "He won the 100-meter race.", exampleTrans: "他赢了百米赛跑。" },
            { word: "exercise", phonetic: "/ˈeksərsaɪz/", translation: "锻炼", example: "I exercise for thirty minutes every day.", exampleTrans: "我每天锻炼三十分钟。" },
            { word: "swim", phonetic: "/swɪm/", translation: "游泳", example: "I learned to swim last summer.", exampleTrans: "我去年夏天学会了游泳。" },
            { word: "run", phonetic: "/rʌn/", translation: "跑", example: "He runs five kilometers every morning.", exampleTrans: "他每天早上跑五公里。" },
            { word: "jump", phonetic: "/dʒʌmp/", translation: "跳", example: "Can you jump over the wall?", exampleTrans: "你能跳过那堵墙吗？" },
            { word: "football", phonetic: "/ˈfʊtbɔːl/", translation: "足球", example: "Football is very popular in China.", exampleTrans: "足球在中国很受欢迎。" },
            { word: "basketball", phonetic: "/ˈbæskɪtbɔːl/", translation: "篮球", example: "Yao Ming is a famous basketball player.", exampleTrans: "姚明是一位著名的篮球运动员。" },
            { word: "music", phonetic: "/ˈmjuːzɪk/", translation: "音乐", example: "I enjoy listening to music.", exampleTrans: "我喜欢听音乐。" },
            { word: "dance", phonetic: "/dæns/", translation: "跳舞", example: "She likes to dance.", exampleTrans: "她喜欢跳舞。" },
            { word: "film", phonetic: "/fɪlm/", translation: "电影", example: "Have you seen that new film?", exampleTrans: "你看过那部新电影了吗？" },
            { word: "concert", phonetic: "/ˈkɑːnsərt/", translation: "音乐会", example: "We went to a concert last night.", exampleTrans: "我们昨晚去听了音乐会。" },
            { word: "perform", phonetic: "/pərˈfɔːrm/", translation: "表演", example: "The students performed very well.", exampleTrans: "学生们表演得很好。" }
          ],
          grammar: [
            { question: "选择正确的介词：", prompt: "She won first prize ___ the competition.", options:["in","on","at","for"], answer: 0, explanation: "in the competition 表示「在比赛中」。" },
            { question: "选择正确的时态：", prompt: "We ___ the basketball game yesterday.", options:["win","wins","won","winning"], answer: 2, explanation: "yesterday 是过去时间标志词，用一般过去时。" },
            { question: "选择正确的搭配：", prompt: "I enjoy ___ to music.", options:["listen","listening","to listen","listened"], answer: 1, explanation: "enjoy doing sth. 是固定搭配。" }
          ],
          listening: {
            audioText: "What sport do you like? I like basketball very much. I play basketball with my friends after school every day. Our school team won the basketball competition last month. It was an exciting game. Besides sports, I also enjoy listening to music and watching films. My favorite film is about a basketball player.",
            questions: [
              { question: "What sport does the speaker like?", options: ["Football","Basketball","Swimming","Running"], answer: 1 },
              { question: "What happened last month?", options: ["A concert","A film festival","A basketball competition","A swimming race"], answer: 2 }
            ]
          },
          speaking: [
            { phrase: "What sport do you like?", translation: "你喜欢什么运动？" },
            { phrase: "Our team won the game.", translation: "我们队赢了比赛。" },
            { phrase: "I enjoy listening to music.", translation: "我喜欢听音乐。" }
          ]
        }
      ]
    },
    // ======================== B1 进阶词汇 ========================
    {
      id: "B1",
      name: "进阶词汇",
      cefr: "B1",
      description: "掌握工作、教育、情感、法律、艺术等领域的中级词汇。",
      lessons: [
        {
          id: "zk-b1-01",
          title: "工作与职业",
          description: "学习职业规划、工作场景及面试相关词汇。",
          vocabulary: [
            { word: "career", phonetic: "/kəˈrɪər/", translation: "职业；事业", example: "She has a successful career in medicine.", exampleTrans: "她在医学领域有着成功的职业。" },
            { word: "profession", phonetic: "/prəˈfeʃn/", translation: "专业；职业", example: "Teaching is a noble profession.", exampleTrans: "教书是一种崇高的职业。" },
            { word: "employ", phonetic: "/ɪmˈplɔɪ/", translation: "雇用", example: "The company employs 500 workers.", exampleTrans: "这家公司雇用了500名工人。" },
            { word: "salary", phonetic: "/ˈsæləri/", translation: "薪水", example: "He earns a high salary.", exampleTrans: "他的薪水很高。" },
            { word: "income", phonetic: "/ˈɪnkʌm/", translation: "收入", example: "Their income has increased this year.", exampleTrans: "他们今年的收入增加了。" },
            { word: "interview", phonetic: "/ˈɪntərvjuː/", translation: "面试；采访", example: "I have a job interview tomorrow.", exampleTrans: "我明天有个面试。" },
            { word: "colleague", phonetic: "/ˈkɑːliːɡ/", translation: "同事", example: "My colleague helped me a lot.", exampleTrans: "我的同事帮了我很多。" },
            { word: "deadline", phonetic: "/ˈdedlaɪn/", translation: "截止日期", example: "The deadline for the project is Friday.", exampleTrans: "项目的截止日期是周五。" },
            { word: "task", phonetic: "/tæsk/", translation: "任务", example: "Our task is to finish the report.", exampleTrans: "我们的任务是完成报告。" },
            { word: "project", phonetic: "/ˈprɑːdʒekt/", translation: "项目", example: "The project will take three months.", exampleTrans: "这个项目需要三个月。" },
            { word: "manage", phonetic: "/ˈmænɪdʒ/", translation: "管理", example: "She manages the company well.", exampleTrans: "她把公司管理得很好。" },
            { word: "organize", phonetic: "/ˈɔːrɡənaɪz/", translation: "组织", example: "We need to organize a meeting.", exampleTrans: "我们需要组织一次会议。" },
            { word: "responsible", phonetic: "/rɪˈspɑːnsəbl/", translation: "负责的", example: "He is responsible for the project.", exampleTrans: "他负责这个项目。" },
            { word: "efficient", phonetic: "/ɪˈfɪʃnt/", translation: "高效的", example: "We need to find a more efficient way.", exampleTrans: "我们需要找到更高效的方法。" },
            { word: "promote", phonetic: "/prəˈmoʊt/", translation: "推广；晋升", example: "She was promoted to manager.", exampleTrans: "她被晋升为经理。" },
            { word: "resign", phonetic: "/rɪˈzaɪn/", translation: "辞职", example: "He resigned from his job last month.", exampleTrans: "他上个月辞去了工作。" },
            { word: "retire", phonetic: "/rɪˈtaɪər/", translation: "退休", example: "My father will retire next year.", exampleTrans: "我父亲明年退休。" },
            { word: "opportunity", phonetic: "/ˌɑːpərˈtuːnəti/", translation: "机会", example: "This is a great opportunity for you.", exampleTrans: "这对你来说是个大好机会。" },
            { word: "achieve", phonetic: "/əˈtʃiːv/", translation: "实现；取得", example: "He achieved his dream.", exampleTrans: "他实现了他的梦想。" },
            { word: "ambition", phonetic: "/æmˈbɪʃn/", translation: "抱负；雄心", example: "Her ambition is to become a doctor.", exampleTrans: "她的抱负是成为一名医生。" }
          ],
          grammar: [
            { question: "选择正确的介词：", prompt: "He is responsible ___ the project.", options:["of","for","to","with"], answer: 1, explanation: "be responsible for 是固定搭配，意为「对……负责」。" },
            { question: "选择正确的被动语态：", prompt: "She ___ to manager last month.", options:["promotes","promoted","was promoted","is promoted"], answer: 2, explanation: "被动语态：was promoted 表示「被晋升」。" },
            { question: "选择正确的动词：", prompt: "Her ambition is ___ a doctor.", options:["become","becoming","became","to become"], answer: 3, explanation: "不定式 to become 作表语，表示具体目标。" }
          ],
          listening: {
            audioText: "Tell me about your work experience. I have worked as a software engineer for five years. I am responsible for managing a team of ten people. Last year, I was promoted to project manager. I enjoy my job because there are many opportunities to learn new things. My ambition is to lead my own company one day.",
            questions: [
              { question: "How long has the person worked as an engineer?", options: ["3 years","5 years","10 years","1 year"], answer: 1 },
              { question: "What was the person promoted to?", options: ["Director","Senior engineer","Project manager","CEO"], answer: 2 }
            ]
          },
          speaking: [
            { phrase: "I have a job interview tomorrow.", translation: "我明天有个面试。" },
            { phrase: "He is responsible for the project.", translation: "他负责这个项目。" },
            { phrase: "Her ambition is to become a doctor.", translation: "她的抱负是成为一名医生。" }
          ]
        },
        {
          id: "zk-b1-02",
          title: "教育与学术",
          description: "学习教育、学术研究和知识体系相关词汇。",
          vocabulary: [
            { word: "education", phonetic: "/ˌedʒuˈkeɪʃn/", translation: "教育", example: "Education is very important for everyone.", exampleTrans: "教育对每个人都非常重要。" },
            { word: "academic", phonetic: "/ˌækəˈdemɪk/", translation: "学术的", example: "She has excellent academic performance.", exampleTrans: "她学业成绩优异。" },
            { word: "knowledge", phonetic: "/ˈnɑːlɪdʒ/", translation: "知识", example: "Knowledge is power.", exampleTrans: "知识就是力量。" },
            { word: "theory", phonetic: "/ˈθiːəri/", translation: "理论", example: "In theory, this plan should work.", exampleTrans: "从理论上讲，这个计划应该可行。" },
            { word: "principle", phonetic: "/ˈprɪnsəpl/", translation: "原则；原理", example: "We should follow basic principles.", exampleTrans: "我们应该遵循基本原则。" },
            { word: "method", phonetic: "/ˈmeθəd/", translation: "方法", example: "We need a new teaching method.", exampleTrans: "我们需要一种新的教学方法。" },
            { word: "approach", phonetic: "/əˈproʊtʃ/", translation: "方法；接近", example: "We should take a different approach.", exampleTrans: "我们应该采取不同的方法。" },
            { word: "analysis", phonetic: "/əˈnæləsɪs/", translation: "分析", example: "The analysis shows some interesting results.", exampleTrans: "分析显示了一些有趣的结果。" },
            { word: "evidence", phonetic: "/ˈevɪdəns/", translation: "证据", example: "There is no evidence to support this theory.", exampleTrans: "没有证据支持这个理论。" },
            { word: "argument", phonetic: "/ˈɑːrɡjumənt/", translation: "论点；争论", example: "He made a strong argument.", exampleTrans: "他提出了一个有力的论点。" },
            { word: "conclusion", phonetic: "/kənˈkluːʒn/", translation: "结论", example: "What conclusion can we draw?", exampleTrans: "我们能得出什么结论？" },
            { word: "publish", phonetic: "/ˈpʌblɪʃ/", translation: "出版", example: "She published several papers last year.", exampleTrans: "她去年发表了几篇论文。" },
            { word: "campus", phonetic: "/ˈkæmpəs/", translation: "校园", example: "The campus is very beautiful.", exampleTrans: "校园非常美丽。" },
            { word: "scholar", phonetic: "/ˈskɑːlər/", translation: "学者", example: "He is a famous scholar.", exampleTrans: "他是一位著名学者。" },
            { word: "degree", phonetic: "/dɪˈɡriː/", translation: "学位；程度", example: "She has a master's degree.", exampleTrans: "她拥有硕士学位。" },
            { word: "diploma", phonetic: "/dɪˈploʊmə/", translation: "毕业证书", example: "He received his diploma last month.", exampleTrans: "他上个月拿到了毕业证书。" },
            { word: "curriculum", phonetic: "/kəˈrɪkjələm/", translation: "课程体系", example: "The school updated its curriculum.", exampleTrans: "学校更新了课程体系。" },
            { word: "graduate", phonetic: "/ˈɡrædʒueɪt/", translation: "毕业", example: "She graduated from Beijing University.", exampleTrans: "她从北京大学毕业。" },
            { word: "ability", phonetic: "/əˈbɪləti/", translation: "能力", example: "He has the ability to solve this problem.", exampleTrans: "他有能力解决这个问题。" },
            { word: "intelligence", phonetic: "/ɪnˈtelɪdʒəns/", translation: "智力", example: "Artificial intelligence is changing our world.", exampleTrans: "人工智能正在改变我们的世界。" }
          ],
          grammar: [
            { question: "选择正确的介词：", prompt: "She graduated ___ Beijing University.", options:["in","at","from","of"], answer: 2, explanation: "graduate from 表示「从……毕业」。" },
            { question: "选择正确的冠词：", prompt: "Knowledge is ___ power.", options:["a","an","the","/"], answer: 3, explanation: "抽象名词 knowledge 和 power 前不加冠词。" },
            { question: "选择正确的定语从句：", prompt: "He has the ability ___ solves this problem.", options:["who","which","what","where"], answer: 1, explanation: "先行词 ability 是事物，用 which 引导定语从句。" }
          ],
          listening: {
            audioText: "Welcome to our university campus tour. Our university was founded in 1950 and has a long history. We offer various degrees from bachelor's to doctoral programs. The curriculum is designed to develop students' knowledge and abilities. Many famous scholars have graduated from here. Education is the key to a better future.",
            questions: [
              { question: "When was the university founded?", options: ["1915","1950","1990","2000"], answer: 1 },
              { question: "What is the curriculum designed to do?", options: ["Make money","Develop students' knowledge and abilities","Win competitions","Build buildings"], answer: 1 }
            ]
          },
          speaking: [
            { phrase: "Education is very important for everyone.", translation: "教育对每个人都非常重要。" },
            { phrase: "She graduated from Beijing University.", translation: "她从北京大学毕业。" },
            { phrase: "We should take a different approach.", translation: "我们应该采取不同的方法。" }
          ]
        },
        {
          id: "zk-b1-03",
          title: "情感与心理",
          description: "学习情感表达、心理状态相关词汇。",
          vocabulary: [
            { word: "emotion", phonetic: "/ɪˈmoʊʃn/", translation: "情感", example: "She showed no emotion.", exampleTrans: "她没有表现出任何情感。" },
            { word: "feeling", phonetic: "/ˈfiːlɪŋ/", translation: "感觉", example: "I have a strange feeling about this.", exampleTrans: "我对这件事有一种奇怪的感觉。" },
            { word: "anxiety", phonetic: "/æŋˈzaɪəti/", translation: "焦虑", example: "She suffers from anxiety before exams.", exampleTrans: "她考前会焦虑。" },
            { word: "confidence", phonetic: "/ˈkɑːnfɪdəns/", translation: "信心", example: "You should have more confidence in yourself.", exampleTrans: "你应该对自己更有信心。" },
            { word: "courage", phonetic: "/ˈkɜːrɪdʒ/", translation: "勇气", example: "It takes courage to face difficulties.", exampleTrans: "面对困难需要勇气。" },
            { word: "fear", phonetic: "/fɪr/", translation: "恐惧", example: "She has a fear of heights.", exampleTrans: "她恐高。" },
            { word: "hope", phonetic: "/hoʊp/", translation: "希望", example: "I hope you will get well soon.", exampleTrans: "我希望你早日康复。" },
            { word: "desire", phonetic: "/dɪˈzaɪər/", translation: "渴望", example: "He has a strong desire to succeed.", exampleTrans: "他有强烈的成功渴望。" },
            { word: "passion", phonetic: "/ˈpæʃn/", translation: "热情", example: "She has a passion for music.", exampleTrans: "她对音乐充满热情。" },
            { word: "patience", phonetic: "/ˈpeɪʃns/", translation: "耐心", example: "Please have patience with the children.", exampleTrans: "请对孩子们有耐心。" },
            { word: "proud", phonetic: "/praʊd/", translation: "骄傲的", example: "I am proud of my achievements.", exampleTrans: "我为我的成就感到自豪。" },
            { word: "ashamed", phonetic: "/əˈʃeɪmd/", translation: "羞愧的", example: "He felt ashamed of his behavior.", exampleTrans: "他对自己的行为感到羞愧。" },
            { word: "grateful", phonetic: "/ˈɡreɪtfl/", translation: "感激的", example: "I am grateful for your help.", exampleTrans: "我感激你的帮助。" },
            { word: "lonely", phonetic: "/ˈloʊnli/", translation: "孤独的", example: "She feels lonely in the new city.", exampleTrans: "她在新城市感到孤独。" },
            { word: "comfortable", phonetic: "/ˈkʌmftəbl/", translation: "舒适的", example: "This chair is very comfortable.", exampleTrans: "这把椅子很舒适。" },
            { word: "nervous", phonetic: "/ˈnɜːrvəs/", translation: "紧张的", example: "Don't be nervous about the exam.", exampleTrans: "考试别紧张。" },
            { word: "calm", phonetic: "/kɑːm/", translation: "平静的", example: "Please keep calm.", exampleTrans: "请保持冷静。" },
            { word: "disappoint", phonetic: "/ˌdɪsəˈpɔɪnt/", translation: "使失望", example: "His behavior disappointed his parents.", exampleTrans: "他的行为让父母失望了。" },
            { word: "excite", phonetic: "/ɪkˈsaɪt/", translation: "使兴奋", example: "The news excited everyone.", exampleTrans: "这个消息让所有人都兴奋起来。" },
            { word: "surprise", phonetic: "/sərˈpraɪz/", translation: "使惊讶", example: "The result surprised us all.", exampleTrans: "结果让我们所有人都惊讶。" }
          ],
          grammar: [
            { question: "选择正确的介词：", prompt: "I am proud ___ my achievements.", options:["of","for","about","with"], answer: 0, explanation: "be proud of 是固定搭配，意为「为……感到自豪」。" },
            { question: "选择正确的介词：", prompt: "She has a fear ___ heights.", options:["of","for","to","about"], answer: 0, explanation: "a fear of 是固定搭配，意为「对……的恐惧」。" },
            { question: "选择正确的动词形式：", prompt: "The news ___ everyone yesterday.", options:["excite","excites","excited","exciting"], answer: 2, explanation: "yesterday 提示用一般过去时 excited。" }
          ],
          listening: {
            audioText: "How are you feeling about the exam tomorrow? I'm quite nervous, to be honest. I've been studying hard, but I still feel anxious. Don't worry. You should have more confidence in yourself. It takes courage to face challenges. I know, but I can't help feeling this way. Just stay calm and do your best. I'm grateful for your encouragement. I hope I can do well.",
            questions: [
              { question: "How does the speaker feel about the exam?", options: ["Excited","Nervous","Happy","Bored"], answer: 1 },
              { question: "What advice does the friend give?", options: ["Give up","Study more","Stay calm and do your best","Skip the exam"], answer: 2 }
            ]
          },
          speaking: [
            { phrase: "You should have more confidence in yourself.", translation: "你应该对自己更有信心。" },
            { phrase: "It takes courage to face difficulties.", translation: "面对困难需要勇气。" },
            { phrase: "I am grateful for your help.", translation: "我感激你的帮助。" }
          ]
        },
        {
          id: "zk-b1-04",
          title: "法律与政治",
          description: "学习法律制度、公民权利及政治相关词汇。",
          vocabulary: [
            { word: "law", phonetic: "/lɔː/", translation: "法律", example: "Everyone must follow the law.", exampleTrans: "每个人都必须遵守法律。" },
            { word: "rule", phonetic: "/ruːl/", translation: "规则；统治", example: "We must follow the school rules.", exampleTrans: "我们必须遵守校规。" },
            { word: "regulation", phonetic: "/ˌreɡjuˈleɪʃn/", translation: "规章", example: "New regulations will take effect next month.", exampleTrans: "新规章将于下月生效。" },
            { word: "court", phonetic: "/kɔːrt/", translation: "法庭；法院", example: "The case will be heard in court.", exampleTrans: "此案将在法庭审理。" },
            { word: "judge", phonetic: "/dʒʌdʒ/", translation: "法官；判断", example: "The judge made a fair decision.", exampleTrans: "法官做出了公正的判决。" },
            { word: "justice", phonetic: "/ˈdʒʌstɪs/", translation: "正义；司法", example: "We should fight for justice.", exampleTrans: "我们应该为正义而战。" },
            { word: "crime", phonetic: "/kraɪm/", translation: "犯罪", example: "Crime rates have decreased this year.", exampleTrans: "今年犯罪率下降了。" },
            { word: "criminal", phonetic: "/ˈkrɪmɪnl/", translation: "罪犯", example: "The criminal was caught by the police.", exampleTrans: "罪犯被警方抓获。" },
            { word: "right", phonetic: "/raɪt/", translation: "权利", example: "Everyone has the right to education.", exampleTrans: "每个人都有受教育的权利。" },
            { word: "freedom", phonetic: "/ˈfriːdəm/", translation: "自由", example: "Freedom of speech is important.", exampleTrans: "言论自由很重要。" },
            { word: "equality", phonetic: "/ɪˈkwɑːləti/", translation: "平等", example: "We should promote gender equality.", exampleTrans: "我们应该促进性别平等。" },
            { word: "government", phonetic: "/ˈɡʌvərnmənt/", translation: "政府", example: "The government made a new policy.", exampleTrans: "政府制定了一项新政策。" },
            { word: "policy", phonetic: "/ˈpɑːləsi/", translation: "政策", example: "The new policy will help students.", exampleTrans: "新政策将帮助学生。" },
            { word: "election", phonetic: "/ɪˈlekʃn/", translation: "选举", example: "The election will be held next month.", exampleTrans: "选举将于下月举行。" },
            { word: "vote", phonetic: "/voʊt/", translation: "投票", example: "You have the right to vote.", exampleTrans: "你有投票的权利。" },
            { word: "democracy", phonetic: "/dɪˈmɑːkrəsi/", translation: "民主", example: "Democracy is an important value.", exampleTrans: "民主是一种重要价值。" },
            { word: "authority", phonetic: "/əˈθɔːrəti/", translation: "权威；当局", example: "The authorities are investigating the case.", exampleTrans: "当局正在调查此案。" },
            { word: "duty", phonetic: "/ˈduːti/", translation: "责任；义务", example: "It is our duty to protect the environment.", exampleTrans: "保护环境是我们的责任。" },
            { word: "protect", phonetic: "/prəˈtekt/", translation: "保护", example: "We must protect our rights.", exampleTrans: "我们必须保护自己的权利。" },
            { word: "violence", phonetic: "/ˈvaɪələns/", translation: "暴力", example: "We should say no to violence.", exampleTrans: "我们应该对暴力说不。" }
          ],
          grammar: [
            { question: "选择正确的情态动词：", prompt: "Everyone ___ follow the law.", options:["can","may","must","might"], answer: 2, explanation: "must 表示义务，意为「必须」。" },
            { question: "选择正确的介词：", prompt: "Everyone has the right ___ education.", options:["for","of","to","with"], answer: 2, explanation: "the right to... 意为「……的权利」。" },
            { question: "选择正确的被动语态：", prompt: "The criminal ___ by the police.", options:["caught","was caught","catches","is catching"], answer: 1, explanation: "被动语态 was caught 表示「被抓获」。" }
          ],
          listening: {
            audioText: "Good morning, students. Today we will talk about rights and duties. As citizens, we have the right to education and the right to vote. At the same time, we have duties too. It is our duty to follow the law and protect the environment. Freedom and equality are important values in our society. We should say no to violence and fight for justice.",
            questions: [
              { question: "What right is mentioned?", options: ["Right to drive","Right to education","Right to work","Right to travel"], answer: 1 },
              { question: "What is our duty according to the passage?", options: ["To make money","To follow the law","To vote","To travel"], answer: 1 }
            ]
          },
          speaking: [
            { phrase: "Everyone must follow the law.", translation: "每个人都必须遵守法律。" },
            { phrase: "Everyone has the right to education.", translation: "每个人都有受教育的权利。" },
            { phrase: "We should say no to violence.", translation: "我们应该对暴力说不。" }
          ]
        },
        {
          id: "zk-b1-05",
          title: "艺术与文学",
          description: "学习艺术创作、文学作品及审美相关词汇。",
          vocabulary: [
            { word: "art", phonetic: "/ɑːrt/", translation: "艺术", example: "Art is an important part of culture.", exampleTrans: "艺术是文化的重要组成部分。" },
            { word: "painting", phonetic: "/ˈpeɪntɪŋ/", translation: "绘画", example: "The painting is worth a million dollars.", exampleTrans: "这幅画价值一百万美元。" },
            { word: "sculpture", phonetic: "/ˈskʌlptʃər/", translation: "雕塑", example: "The sculpture was made of stone.", exampleTrans: "这座雕塑由石头制成。" },
            { word: "design", phonetic: "/dɪˈzaɪn/", translation: "设计", example: "The design of the building is unique.", exampleTrans: "这座建筑的设计很独特。" },
            { word: "creative", phonetic: "/kriˈeɪtɪv/", translation: "有创造力的", example: "She is very creative and talented.", exampleTrans: "她非常有创造力和才华。" },
            { word: "original", phonetic: "/əˈrɪdʒənl/", translation: "原创的", example: "This is an original idea.", exampleTrans: "这是一个原创的想法。" },
            { word: "imagination", phonetic: "/ɪˌmædʒɪˈneɪʃn/", translation: "想象力", example: "Children have rich imagination.", exampleTrans: "孩子们有丰富的想象力。" },
            { word: "inspiration", phonetic: "/ˌɪnspəˈreɪʃn/", translation: "灵感", example: "Nature is a source of inspiration.", exampleTrans: "大自然是灵感的源泉。" },
            { word: "literature", phonetic: "/ˈlɪtrətʃər/", translation: "文学", example: "She studies Chinese literature.", exampleTrans: "她学习中国文学。" },
            { word: "novel", phonetic: "/ˈnɑːvl/", translation: "小说", example: "This novel was written by Lu Xun.", exampleTrans: "这部小说是鲁迅写的。" },
            { word: "poetry", phonetic: "/ˈpoʊətri/", translation: "诗歌", example: "I enjoy reading poetry.", exampleTrans: "我喜欢读诗。" },
            { word: "author", phonetic: "/ˈɔːθər/", translation: "作者", example: "Who is the author of this book?", exampleTrans: "这本书的作者是谁？" },
            { word: "character", phonetic: "/ˈkærəktər/", translation: "人物；性格", example: "The main character is very brave.", exampleTrans: "主角非常勇敢。" },
            { word: "plot", phonetic: "/plɑːt/", translation: "情节", example: "The plot of the movie is exciting.", exampleTrans: "这部电影的情节很精彩。" },
            { word: "theme", phonetic: "/θiːm/", translation: "主题", example: "The theme of the story is love.", exampleTrans: "故事的主题是爱。" },
            { word: "chapter", phonetic: "/ˈtʃæptər/", translation: "章节", example: "Read Chapter Three for homework.", exampleTrans: "作业是阅读第三章。" },
            { word: "fiction", phonetic: "/ˈfɪkʃn/", translation: "小说；虚构", example: "I prefer reading science fiction.", exampleTrans: "我更喜欢读科幻小说。" },
            { word: "biography", phonetic: "/baɪˈɑːɡrəfi/", translation: "传记", example: "She wrote a biography of Einstein.", exampleTrans: "她写了一本爱因斯坦传记。" },
            { word: "masterpiece", phonetic: "/ˈmæstərpiːs/", translation: "杰作", example: "This painting is a masterpiece.", exampleTrans: "这幅画是一件杰作。" },
            { word: "gallery", phonetic: "/ˈɡæləri/", translation: "画廊；美术馆", example: "We visited the art gallery yesterday.", exampleTrans: "我们昨天参观了美术馆。" }
          ],
          grammar: [
            { question: "选择正确的介词：", prompt: "She studies Chinese literature ___ Beijing University.", options:["in","at","on","for"], answer: 1, explanation: "at + 学校名表示「在某大学学习」。" },
            { question: "选择正确的被动语态：", prompt: "This novel ___ by Lu Xun.", options:["wrote","was written","written","writes"], answer: 1, explanation: "被动语态 was written 表示「由……所著」。" },
            { question: "选择正确的词性：", prompt: "She is very ___ and talented.", options:["create","creation","creative","creatively"], answer: 2, explanation: "形容词 creative 作表语。" }
          ],
          listening: {
            audioText: "Welcome to the art gallery. Today we will look at some Chinese masterpieces. This painting was created by a famous artist in the Qing Dynasty. The theme of the painting is nature and peace. Notice the beautiful design and rich colors. The artist got his inspiration from the mountains and rivers. Art is a way to express our imagination and emotions.",
            questions: [
              { question: "When was the painting created?", options: ["Tang Dynasty","Qing Dynasty","Ming Dynasty","Song Dynasty"], answer: 1 },
              { question: "What is the theme of the painting?", options: ["War and peace","Nature and peace","Love and hate","History and culture"], answer: 1 }
            ]
          },
          speaking: [
            { phrase: "Art is an important part of culture.", translation: "艺术是文化的重要组成部分。" },
            { phrase: "Nature is a source of inspiration.", translation: "大自然是灵感的源泉。" },
            { phrase: "This painting is a masterpiece.", translation: "这幅画是一件杰作。" }
          ]
        }
      ]
    },
    // ======================== B2 高级词汇 ========================
    {
      id: "B2",
      name: "高级词汇",
      cefr: "B2",
      description: "掌握经济商务、环境生态、媒体传播、科学研究等领域的高级词汇。",
      lessons: [
        {
          id: "zk-b2-01",
          title: "经济与商务",
          description: "学习经济活动、商业运营及金融相关词汇。",
          vocabulary: [
            { word: "economy", phonetic: "/ɪˈkɑːnəmi/", translation: "经济", example: "The economy is growing fast.", exampleTrans: "经济增长迅速。" },
            { word: "finance", phonetic: "/ˈfaɪnæns/", translation: "金融；财务", example: "She works in the finance department.", exampleTrans: "她在财务部门工作。" },
            { word: "investment", phonetic: "/ɪnˈvestmənt/", translation: "投资", example: "This is a good investment.", exampleTrans: "这是一项好的投资。" },
            { word: "profit", phonetic: "/ˈprɑːfɪt/", translation: "利润", example: "The company made a large profit.", exampleTrans: "公司获得了丰厚的利润。" },
            { word: "trade", phonetic: "/treɪd/", translation: "贸易", example: "International trade is important.", exampleTrans: "国际贸易很重要。" },
            { word: "export", phonetic: "/ɪkˈspɔːrt/", translation: "出口", example: "China exports many products.", exampleTrans: "中国出口很多产品。" },
            { word: "import", phonetic: "/ˈɪmpɔːrt/", translation: "进口", example: "We import oil from other countries.", exampleTrans: "我们从其他国家进口石油。" },
            { word: "industry", phonetic: "/ˈɪndəstri/", translation: "工业；行业", example: "The IT industry is developing rapidly.", exampleTrans: "IT行业发展迅速。" },
            { word: "enterprise", phonetic: "/ˈentərpraɪz/", translation: "企业", example: "She started her own enterprise.", exampleTrans: "她创办了自己的企业。" },
            { word: "corporation", phonetic: "/ˌkɔːrpəˈreɪʃn/", translation: "公司；企业", example: "The corporation has offices worldwide.", exampleTrans: "这家公司在全球设有办事处。" },
            { word: "budget", phonetic: "/ˈbʌdʒɪt/", translation: "预算", example: "We need to plan the budget carefully.", exampleTrans: "我们需要仔细规划预算。" },
            { word: "tax", phonetic: "/tæks/", translation: "税", example: "Everyone should pay taxes on time.", exampleTrans: "每个人都应按时纳税。" },
            { word: "revenue", phonetic: "/ˈrevənuː/", translation: "收入；税收", example: "The company's revenue increased by 10%.", exampleTrans: "公司收入增长了10%。" },
            { word: "growth", phonetic: "/ɡroʊθ/", translation: "增长", example: "Economic growth is steady this year.", exampleTrans: "今年经济增长平稳。" },
            { word: "decline", phonetic: "/dɪˈklaɪn/", translation: "下降；拒绝", example: "Sales have declined this quarter.", exampleTrans: "本季度销售额下降了。" },
            { word: "negotiate", phonetic: "/nɪˈɡoʊʃieɪt/", translation: "谈判", example: "They are negotiating a new contract.", exampleTrans: "他们正在谈判新合同。" },
            { word: "contract", phonetic: "/ˈkɑːntrækt/", translation: "合同", example: "Please sign the contract.", exampleTrans: "请签署合同。" },
            { word: "strategy", phonetic: "/ˈstrætədʒi/", translation: "策略", example: "We need a new marketing strategy.", exampleTrans: "我们需要新的营销策略。" },
            { word: "compete", phonetic: "/kəmˈpiːt/", translation: "竞争", example: "Companies compete for customers.", exampleTrans: "公司之间争夺客户。" },
            { word: "advantage", phonetic: "/ədˈvæntɪdʒ/", translation: "优势", example: "Learning English gives you an advantage.", exampleTrans: "学英语给你带来优势。" }
          ],
          grammar: [
            { question: "选择正确的介词：", prompt: "Companies compete ___ customers.", options:["for","with","to","against"], answer: 0, explanation: "compete for 意为「为……而竞争」。" },
            { question: "选择正确的动词形式：", prompt: "Sales have ___ this quarter.", options:["decline","declined","declining","declines"], answer: 1, explanation: "现在完成时 have declined 表示已经发生的下降。" },
            { question: "选择正确的搭配：", prompt: "The company's revenue increased ___ 10%.", options:["in","on","by","to"], answer: 2, explanation: "increase by 表示「增长了……」，increase to 表示「增长到……」。" }
          ],
          listening: {
            audioText: "Today we will discuss the economic situation. The economy is growing steadily this year. International trade has increased, with exports rising by 15 percent. However, some industries face challenges. Companies need to develop new strategies to compete in the global market. Investment in technology gives businesses an advantage. We should negotiate better trade contracts to support growth.",
            questions: [
              { question: "By how much have exports risen?", options: ["5%","10%","15%","20%"], answer: 2 },
              { question: "What gives businesses an advantage?", options: ["Lower prices","Investment in technology","More workers","Bigger offices"], answer: 1 }
            ]
          },
          speaking: [
            { phrase: "The economy is growing steadily.", translation: "经济稳步增长。" },
            { phrase: "We need a new marketing strategy.", translation: "我们需要新的营销策略。" },
            { phrase: "Learning English gives you an advantage.", translation: "学英语给你带来优势。" }
          ]
        },
        {
          id: "zk-b2-02",
          title: "环境与生态",
          description: "学习环境保护、生态平衡及可持续发展相关词汇。",
          vocabulary: [
            { word: "environment", phonetic: "/ɪnˈvaɪrənmənt/", translation: "环境", example: "We must protect the environment.", exampleTrans: "我们必须保护环境。" },
            { word: "pollution", phonetic: "/pəˈluːʃn/", translation: "污染", example: "Air pollution is a serious problem.", exampleTrans: "空气污染是一个严重问题。" },
            { word: "climate", phonetic: "/ˈklaɪmət/", translation: "气候", example: "Climate change affects everyone.", exampleTrans: "气候变化影响着每个人。" },
            { word: "emission", phonetic: "/ɪˈmɪʃn/", translation: "排放", example: "Carbon emissions should be reduced.", exampleTrans: "碳排放应该减少。" },
            { word: "sustainable", phonetic: "/səˈsteɪnəbl/", translation: "可持续的", example: "We need sustainable development.", exampleTrans: "我们需要可持续发展。" },
            { word: "renewable", phonetic: "/rɪˈnuːəbl/", translation: "可再生的", example: "Solar energy is a renewable resource.", exampleTrans: "太阳能是可再生资源。" },
            { word: "conserve", phonetic: "/kənˈsɜːrv/", translation: "保护；节约", example: "We should conserve natural resources.", exampleTrans: "我们应该节约自然资源。" },
            { word: "recycle", phonetic: "/riːˈsaɪkl/", translation: "回收利用", example: "Please recycle paper and plastic.", exampleTrans: "请回收利用纸张和塑料。" },
            { word: "waste", phonetic: "/weɪst/", translation: "废物；浪费", example: "Don't waste food.", exampleTrans: "不要浪费食物。" },
            { word: "endangered", phonetic: "/ɪnˈdeɪndʒərd/", translation: "濒危的", example: "Pandas are endangered animals.", exampleTrans: "熊猫是濒危动物。" },
            { word: "species", phonetic: "/ˈspiːʃiːz/", translation: "物种", example: "Many species are in danger.", exampleTrans: "许多物种正面临危险。" },
            { word: "habitat", phonetic: "/ˈhæbɪtæt/", translation: "栖息地", example: "The forest is the habitat of many animals.", exampleTrans: "森林是许多动物的栖息地。" },
            { word: "ecosystem", phonetic: "/ˈiːkoʊsɪstəm/", translation: "生态系统", example: "The ecosystem is very fragile.", exampleTrans: "生态系统非常脆弱。" },
            { word: "biodiversity", phonetic: "/ˌbaɪoʊdaɪˈvɜːrsəti/", translation: "生物多样性", example: "Biodiversity is important for our planet.", exampleTrans: "生物多样性对我们的星球很重要。" },
            { word: "deforestation", phonetic: "/diːˌfɔːrɪˈsteɪʃn/", translation: "砍伐森林", example: "Deforestation causes many problems.", exampleTrans: "砍伐森林引发很多问题。" },
            { word: "drought", phonetic: "/draʊt/", translation: "干旱", example: "The drought lasted for three months.", exampleTrans: "干旱持续了三个月。" },
            { word: "flood", phonetic: "/flʌd/", translation: "洪水", example: "The flood destroyed many houses.", exampleTrans: "洪水摧毁了许多房屋。" },
            { word: "resource", phonetic: "/ˈriːsɔːrs/", translation: "资源", example: "Natural resources are limited.", exampleTrans: "自然资源是有限的。" },
            { word: "global", phonetic: "/ˈɡloʊbl/", translation: "全球的", example: "Global warming is a serious issue.", exampleTrans: "全球变暖是一个严重问题。" },
            { word: "awareness", phonetic: "/əˈwernəs/", translation: "意识", example: "We should raise environmental awareness.", exampleTrans: "我们应该提高环保意识。" }
          ],
          grammar: [
            { question: "选择正确的被动语态：", prompt: "Carbon emissions ___ reduced.", options:["should","should be","are being","have"], answer: 1, explanation: "should be reduced 表示「应该被减少」，被动语态。" },
            { question: "选择正确的介词：", prompt: "Many species are ___ danger.", options:["in","on","at","of"], answer: 0, explanation: "in danger 是固定搭配，意为「面临危险」。" },
            { question: "选择正确的形容词：", prompt: "The ecosystem is very ___.", options:["fragile","fragily","fragileness","fragility"], answer: 0, explanation: "形容词 fragile 作表语。" }
          ],
          listening: {
            audioText: "Today we will talk about environmental protection. Climate change is one of the biggest challenges we face. Carbon emissions from factories and cars cause air pollution. We should use renewable energy like solar power and wind power. Deforestation destroys the habitats of many endangered species. We need to recycle more and waste less. Sustainable development is the key to a better future. Everyone should raise their environmental awareness.",
            questions: [
              { question: "What causes air pollution?", options: ["Trees","Carbon emissions","Solar power","Recycling"], answer: 1 },
              { question: "What is the key to a better future?", options: ["More factories","Cutting trees","Sustainable development","Using more cars"], answer: 2 }
            ]
          },
          speaking: [
            { phrase: "We must protect the environment.", translation: "我们必须保护环境。" },
            { phrase: "Climate change affects everyone.", translation: "气候变化影响着每个人。" },
            { phrase: "Sustainable development is the key.", translation: "可持续发展是关键。" }
          ]
        },
        {
          id: "zk-b2-03",
          title: "媒体与传播",
          description: "学习新闻媒体、社交网络及信息传播相关词汇。",
          vocabulary: [
            { word: "media", phonetic: "/ˈmiːdiə/", translation: "媒体", example: "Social media is very popular.", exampleTrans: "社交媒体非常流行。" },
            { word: "broadcast", phonetic: "/ˈbrɔːdkæst/", translation: "广播；播放", example: "The news was broadcast live.", exampleTrans: "新闻被现场直播。" },
            { word: "journalism", phonetic: "/ˈdʒɜːrnəlɪzəm/", translation: "新闻业", example: "She chose journalism as her career.", exampleTrans: "她选择新闻业作为职业。" },
            { word: "reporter", phonetic: "/rɪˈpɔːrtər/", translation: "记者", example: "The reporter asked many questions.", exampleTrans: "记者问了很多问题。" },
            { word: "article", phonetic: "/ˈɑːrtɪkl/", translation: "文章", example: "I read an interesting article today.", exampleTrans: "我今天读了一篇有趣的文章。" },
            { word: "advertise", phonetic: "/ˈædvərtaɪz/", translation: "做广告", example: "They advertise their products on TV.", exampleTrans: "他们在电视上做产品广告。" },
            { word: "commercial", phonetic: "/kəˈmɜːrʃl/", translation: "商业的；广告", example: "The TV commercial is very creative.", exampleTrans: "那个电视广告很有创意。" },
            { word: "channel", phonetic: "/ˈtʃænl/", translation: "频道；渠道", example: "Please change the channel.", exampleTrans: "请换频道。" },
            { word: "audience", phonetic: "/ˈɔːdiəns/", translation: "观众；听众", example: "The audience enjoyed the show.", exampleTrans: "观众很享受这场演出。" },
            { word: "subscription", phonetic: "/səbˈskrɪpʃn/", translation: "订阅", example: "I have a subscription to the magazine.", exampleTrans: "我订阅了这本杂志。" },
            { word: "coverage", phonetic: "/ˈkʌvərɪdʒ/", translation: "新闻报道", example: "The media coverage was extensive.", exampleTrans: "媒体报道非常广泛。" },
            { word: "platform", phonetic: "/ˈplætfɔːrm/", translation: "平台", example: "This platform has millions of users.", exampleTrans: "这个平台有数百万用户。" },
            { word: "influence", phonetic: "/ˈɪnfluəns/", translation: "影响", example: "Parents have a great influence on children.", exampleTrans: "父母对孩子有很大影响。" },
            { word: "trend", phonetic: "/trend/", translation: "趋势", example: "What's the latest fashion trend?", exampleTrans: "最新的时尚趋势是什么？" },
            { word: "privacy", phonetic: "/ˈpraɪvəsi/", translation: "隐私", example: "We should protect our privacy online.", exampleTrans: "我们应该保护网上隐私。" },
            { word: "opinion", phonetic: "/əˈpɪnjən/", translation: "意见", example: "Everyone is entitled to their opinion.", exampleTrans: "每个人都有权发表意见。" },
            { word: "comment", phonetic: "/ˈkɑːment/", translation: "评论", example: "Please leave a comment below.", exampleTrans: "请在下方留言。" },
            { word: "spread", phonetic: "/spred/", translation: "传播", example: "News spreads quickly on social media.", exampleTrans: "新闻在社交媒体上传播很快。" },
            { word: "contact", phonetic: "/ˈkɑːntækt/", translation: "联系", example: "Please contact us for more information.", exampleTrans: "请联系我们获取更多信息。" },
            { word: "communicate", phonetic: "/kəˈmjuːnɪkeɪt/", translation: "交流", example: "It's important to communicate effectively.", exampleTrans: "有效交流很重要。" }
          ],
          grammar: [
            { question: "选择正确的被动语态：", prompt: "The news ___ broadcast live.", options:["is","was","were","are"], answer: 1, explanation: "news 是不可数名词，用 was 构成被动语态。" },
            { question: "选择正确的介词：", prompt: "Parents have a great influence ___ children.", options:["in","on","at","for"], answer: 1, explanation: "have an influence on 是固定搭配。" },
            { question: "选择正确的动词形式：", prompt: "News ___ quickly on social media.", options:["spread","spreads","spreading","spreaded"], answer: 1, explanation: "主语 News 为第三人称单数，动词加 s。" }
          ],
          listening: {
            audioText: "Welcome to Media Today. Social media platforms have millions of users. News spreads quickly online, but we must be careful about what we read. Not all information is true. Journalists have the duty to report facts. Advertisements influence our choices, so we should think critically. Protect your privacy when using social media. Always check the source before you share an article.",
            questions: [
              { question: "What should we be careful about?", options: ["TV channels","What we read online","Magazine subscriptions","Radio broadcasts"], answer: 1 },
              { question: "What should we do before sharing an article?", options: ["Comment on it","Like it","Check the source","Ignore it"], answer: 2 }
            ]
          },
          speaking: [
            { phrase: "Social media is very popular.", translation: "社交媒体非常流行。" },
            { phrase: "We should protect our privacy online.", translation: "我们应该保护网上隐私。" },
            { phrase: "News spreads quickly on social media.", translation: "新闻在社交媒体上传播很快。" }
          ]
        },
        {
          id: "zk-b2-04",
          title: "科学与研究",
          description: "学习科学研究方法、实验及创新相关词汇。",
          vocabulary: [
            { word: "hypothesis", phonetic: "/haɪˈpɑːθəsɪs/", translation: "假设", example: "We need to test this hypothesis.", exampleTrans: "我们需要验证这个假设。" },
            { word: "observation", phonetic: "/ˌɑːbzərˈveɪʃn/", translation: "观察", example: "Careful observation is important in science.", exampleTrans: "仔细的观察在科学中很重要。" },
            { word: "variable", phonetic: "/ˈveriəbl/", translation: "变量", example: "There are too many variables in this experiment.", exampleTrans: "这个实验中有太多变量。" },
            { word: "statistics", phonetic: "/stəˈtɪstɪks/", translation: "统计学；统计数据", example: "Statistics show a clear trend.", exampleTrans: "统计数据显示出明显的趋势。" },
            { word: "phenomenon", phonetic: "/fɪˈnɑːmɪnən/", translation: "现象", example: "This is a natural phenomenon.", exampleTrans: "这是一种自然现象。" },
            { word: "laboratory", phonetic: "/ˈlæbrətɔːri/", translation: "实验室", example: "The experiment was done in the laboratory.", exampleTrans: "实验是在实验室完成的。" },
            { word: "outcome", phonetic: "/ˈaʊtkʌm/", translation: "结果", example: "The outcome was better than expected.", exampleTrans: "结果比预期的好。" },
            { word: "accuracy", phonetic: "/ˈækjərəsi/", translation: "准确性", example: "The accuracy of the data is important.", exampleTrans: "数据的准确性很重要。" },
            { word: "precision", phonetic: "/prɪˈsɪʒn/", translation: "精确度", example: "This instrument has high precision.", exampleTrans: "这台仪器精确度很高。" },
            { word: "significance", phonetic: "/sɪɡˈnɪfɪkəns/", translation: "重要性；意义", example: "This discovery has great significance.", exampleTrans: "这一发现具有重要意义。" },
            { word: "theoretical", phonetic: "/ˌθiːəˈretɪkl/", translation: "理论的", example: "This is only a theoretical model.", exampleTrans: "这只是一个理论模型。" },
            { word: "empirical", phonetic: "/ɪmˈpɪrɪkl/", translation: "经验的；实证的", example: "We need empirical evidence.", exampleTrans: "我们需要实证证据。" },
            { word: "systematic", phonetic: "/ˌsɪstəˈmætɪk/", translation: "系统的", example: "We need a systematic approach.", exampleTrans: "我们需要系统的方法。" },
            { word: "methodology", phonetic: "/ˌmeθəˈdɑːlədʒi/", translation: "方法论", example: "The methodology needs to be improved.", exampleTrans: "方法论需要改进。" },
            { word: "innovation", phonetic: "/ˌɪnəˈveɪʃn/", translation: "创新", example: "Innovation drives economic growth.", exampleTrans: "创新推动经济增长。" },
            { word: "breakthrough", phonetic: "/ˈbreɪkθruː/", translation: "突破", example: "This is a major scientific breakthrough.", exampleTrans: "这是一项重大的科学突破。" },
            { word: "predict", phonetic: "/prɪˈdɪkt/", translation: "预测", example: "Scientists predict more extreme weather.", exampleTrans: "科学家预测会有更多极端天气。" },
            { word: "analyze", phonetic: "/ˈænəlaɪz/", translation: "分析", example: "We need to analyze the data.", exampleTrans: "我们需要分析数据。" },
            { word: "assess", phonetic: "/əˈses/", translation: "评估", example: "We should assess the risks first.", exampleTrans: "我们应该先评估风险。" },
            { word: "investigate", phonetic: "/ɪnˈvestɪɡeɪt/", translation: "调查", example: "Police are investigating the case.", exampleTrans: "警方正在调查此案。" }
          ],
          grammar: [
            { question: "选择正确的介词：", prompt: "The experiment was done ___ the laboratory.", options:["in","on","at","by"], answer: 0, explanation: "in the laboratory 表示「在实验室里」。" },
            { question: "选择正确的动词：", prompt: "We need ___ the data carefully.", options:["analyze","analyzing","to analyze","analyzed"], answer: 2, explanation: "need to do sth. 是固定搭配。" },
            { question: "选择正确的词性：", prompt: "This discovery has great ___.", options:["significant","significantly","significance","signify"], answer: 2, explanation: "名词 significance 作宾语。" }
          ],
          listening: {
            audioText: "In science class today, we learned about the scientific method. First, you make an observation and form a hypothesis. Then you design an experiment to test it. You must control the variables carefully. After the experiment, you analyze the data and assess the results. If the evidence supports your hypothesis, you can draw a conclusion. Scientific breakthroughs often come from systematic research and innovation.",
            questions: [
              { question: "What is the first step of the scientific method?", options: ["Analyze data","Make an observation","Draw a conclusion","Write a report"], answer: 1 },
              { question: "What must you control in an experiment?", options: ["Results","Variables","Outcomes","Conclusions"], answer: 1 }
            ]
          },
          speaking: [
            { phrase: "We need to test this hypothesis.", translation: "我们需要验证这个假设。" },
            { phrase: "Innovation drives economic growth.", translation: "创新推动经济增长。" },
            { phrase: "We should assess the risks first.", translation: "我们应该先评估风险。" }
          ]
        },
        {
          id: "zk-b2-05",
          title: "哲学与思辨",
          description: "学习哲学概念、逻辑推理及批判性思维相关词汇。",
          vocabulary: [
            { word: "philosophy", phonetic: "/fəˈlɑːsəfi/", translation: "哲学", example: "Philosophy helps us think deeply.", exampleTrans: "哲学帮助我们深入思考。" },
            { word: "logic", phonetic: "/ˈlɑːdʒɪk/", translation: "逻辑", example: "Your argument lacks logic.", exampleTrans: "你的论点缺乏逻辑。" },
            { word: "reasoning", phonetic: "/ˈriːzənɪŋ/", translation: "推理", example: "Logical reasoning is an important skill.", exampleTrans: "逻辑推理是一项重要技能。" },
            { word: "concept", phonetic: "/ˈkɑːnsept/", translation: "概念", example: "This concept is difficult to understand.", exampleTrans: "这个概念很难理解。" },
            { word: "abstract", phonetic: "/æbˈstrækt/", translation: "抽象的", example: "Love is an abstract concept.", exampleTrans: "爱是一个抽象概念。" },
            { word: "perspective", phonetic: "/pərˈspektɪv/", translation: "视角；观点", example: "Try to see things from a different perspective.", exampleTrans: "试着从不同的角度看问题。" },
            { word: "assumption", phonetic: "/əˈsʌmpʃn/", translation: "假设；前提", example: "Your assumption is not correct.", exampleTrans: "你的假设不正确。" },
            { word: "contradiction", phonetic: "/ˌkɑːntrəˈdɪkʃn/", translation: "矛盾", example: "There is a contradiction in his argument.", exampleTrans: "他的论点中存在矛盾。" },
            { word: "dilemma", phonetic: "/dɪˈlemə/", translation: "困境；两难", example: "She faced a moral dilemma.", exampleTrans: "她面临道德困境。" },
            { word: "ethics", phonetic: "/ˈeθɪks/", translation: "伦理学", example: "We should discuss the ethics of AI.", exampleTrans: "我们应该讨论AI的伦理问题。" },
            { word: "moral", phonetic: "/ˈmɔːrəl/", translation: "道德的", example: "This is a moral question.", exampleTrans: "这是一个道德问题。" },
            { word: "consequence", phonetic: "/ˈkɑːnsɪkwens/", translation: "后果", example: "Every action has consequences.", exampleTrans: "每个行为都有后果。" },
            { word: "fundamental", phonetic: "/ˌfʌndəˈmentl/", translation: "基本的", example: "Freedom is a fundamental right.", exampleTrans: "自由是一项基本权利。" },
            { word: "rational", phonetic: "/ˈræʃənl/", translation: "理性的", example: "We should make rational decisions.", exampleTrans: "我们应该做出理性的决定。" },
            { word: "objective", phonetic: "/əbˈdʒektɪv/", translation: "客观的", example: "We need an objective analysis.", exampleTrans: "我们需要客观的分析。" },
            { word: "subjective", phonetic: "/səbˈdʒektɪv/", translation: "主观的", example: "Beauty is subjective.", exampleTrans: "美是主观的。" },
            { word: "paradox", phonetic: "/ˈpærədɑːks/", translation: "悖论", example: "This is a famous paradox.", exampleTrans: "这是一个著名的悖论。" },
            { word: "ideology", phonetic: "/ˌaɪdiˈɑːlədʒi/", translation: "意识形态", example: "Different cultures have different ideologies.", exampleTrans: "不同文化有不同的意识形态。" },
            { word: "absolute", phonetic: "/ˈæbsəluːt/", translation: "绝对的", example: "There is no absolute truth.", exampleTrans: "没有绝对的真理。" },
            { word: "relative", phonetic: "/ˈrelətɪv/", translation: "相对的", example: "Success is relative.", exampleTrans: "成功是相对的。" }
          ],
          grammar: [
            { question: "选择正确的介词：", prompt: "Try to see things ___ a different perspective.", options:["in","on","from","with"], answer: 2, explanation: "from a perspective 意为「从……的角度」。" },
            { question: "选择正确的形容词：", prompt: "We should make ___ decisions.", options:["ration","rational","rationally","rationality"], answer: 1, explanation: "形容词 rational 修饰名词 decisions。" },
            { question: "选择正确的连词：", prompt: "Every action has consequences, ___ we should think carefully.", options:["but","so","although","unless"], answer: 1, explanation: "so 表示因果，「所以我们应该仔细思考」。" }
          ],
          listening: {
            audioText: "Today we will discuss critical thinking. Critical thinking means analyzing information carefully before making a judgment. It involves logical reasoning and considering different perspectives. We should not make assumptions without evidence. When we face a dilemma, we need to think about the consequences of our choices. Rational thinking helps us make better decisions. Remember, there is no absolute truth — many things are relative.",
            questions: [
              { question: "What does critical thinking involve?", options: ["Memorizing facts","Logical reasoning","Following rules","Working hard"], answer: 1 },
              { question: "What helps us make better decisions?", options: ["Emotions","Rational thinking","Guessing","Ignoring problems"], answer: 1 }
            ]
          },
          speaking: [
            { phrase: "Try to see things from a different perspective.", translation: "试着从不同的角度看问题。" },
            { phrase: "Every action has consequences.", translation: "每个行为都有后果。" },
            { phrase: "We should make rational decisions.", translation: "我们应该做出理性的决定。" }
          ]
        }
      ]
    },
    // ======================== C1 精英词汇 ========================
    {
      id: "C1",
      name: "精英词汇",
      cefr: "C1",
      description: "掌握高级学术词汇、复杂社会议题及专业领域词汇，全面提升英语水平。",
      lessons: [
        {
          id: "zk-c1-01",
          title: "高级学术词汇",
          description: "学习学术论文和正式表达中的高级词汇。",
          vocabulary: [
            { word: "comprehensive", phonetic: "/ˌkɑːmprɪˈhensɪv/", translation: "全面的", example: "We need a comprehensive plan.", exampleTrans: "我们需要一个全面的计划。" },
            { word: "substantial", phonetic: "/səbˈstænʃl/", translation: "大量的；实质的", example: "There has been a substantial improvement.", exampleTrans: "有了实质性的改进。" },
            { word: "significant", phonetic: "/sɪɡˈnɪfɪkənt/", translation: "重要的；显著的", example: "This is a significant discovery.", exampleTrans: "这是一项重要的发现。" },
            { word: "constitute", phonetic: "/ˈkɑːnstɪtuːt/", translation: "构成", example: "Women constitute half of the population.", exampleTrans: "女性构成人口的一半。" },
            { word: "demonstrate", phonetic: "/ˈdemənstreɪt/", translation: "证明；演示", example: "The experiment demonstrates the theory.", exampleTrans: "实验证明了该理论。" },
            { word: "inevitably", phonetic: "/ɪnˈevɪtəbli/", translation: "不可避免地", example: "Change will inevitably happen.", exampleTrans: "变化不可避免。" },
            { word: "simultaneously", phonetic: "/ˌsaɪmlˈteɪniəsli/", translation: "同时地", example: "The two events happened simultaneously.", exampleTrans: "两个事件同时发生。" },
            { word: "furthermore", phonetic: "/ˌfɜːrðərˈmɔːr/", translation: "此外", example: "Furthermore, we need more time.", exampleTrans: "此外，我们需要更多时间。" },
            { word: "nevertheless", phonetic: "/ˌnevərðəˈles/", translation: "然而", example: "It was raining; nevertheless, we went out.", exampleTrans: "天在下雨；然而，我们还是出去了。" },
            { word: "notwithstanding", phonetic: "/ˌnɑːtwɪθˈstændɪŋ/", translation: "尽管", example: "Notwithstanding the difficulties, we succeeded.", exampleTrans: "尽管困难重重，我们还是成功了。" },
            { word: "articulate", phonetic: "/ɑːrˈtɪkjuleɪt/", translation: "清晰表达", example: "She articulated her ideas clearly.", exampleTrans: "她清晰地表达了她的想法。" },
            { word: "synthesize", phonetic: "/ˈsɪnθəsaɪz/", translation: "综合；合成", example: "We need to synthesize the research findings.", exampleTrans: "我们需要综合研究结果。" },
            { word: "formulate", phonetic: "/ˈfɔːrmjuleɪt/", translation: "制定；表述", example: "We should formulate a clear strategy.", exampleTrans: "我们应该制定明确的策略。" },
            { word: "evaluate", phonetic: "/ɪˈvæljueɪt/", translation: "评估", example: "We need to evaluate the results.", exampleTrans: "我们需要评估结果。" },
            { word: "implement", phonetic: "/ˈɪmplɪment/", translation: "实施", example: "We will implement the new policy next year.", exampleTrans: "我们明年实施新政策。" },
            { word: "anticipate", phonetic: "/ænˈtɪsɪpeɪt/", translation: "预期", example: "We anticipate significant growth.", exampleTrans: "我们预期会有显著增长。" },
            { word: "contemplate", phonetic: "/ˈkɑːntəmpleɪt/", translation: "沉思", example: "He contemplated the meaning of life.", exampleTrans: "他沉思生命的意义。" },
            { word: "acknowledge", phonetic: "/əkˈnɑːlɪdʒ/", translation: "承认", example: "She acknowledged her mistake.", exampleTrans: "她承认了自己的错误。" },
            { word: "acquire", phonetic: "/əˈkwaɪər/", translation: "获取", example: "She acquired a lot of knowledge.", exampleTrans: "她获取了大量知识。" },
            { word: "accomplish", phonetic: "/əˈkɑːmplɪʃ/", translation: "完成；实现", example: "We accomplished our goal.", exampleTrans: "我们实现了目标。" }
          ],
          grammar: [
            { question: "选择正确的副词：", prompt: "Change will ___ happen.", options:["inevitable","inevitability","inevitably","inevitableness"], answer: 2, explanation: "副词 inevitably 修饰动词 happen。" },
            { question: "选择正确的连词：", prompt: "It was raining; ___, we went out.", options:["therefore","nevertheless","furthermore","moreover"], answer: 1, explanation: "nevertheless 表示转折，意为「然而」。" },
            { question: "选择正确的动词：", prompt: "Women ___ half of the population.", options:["constitute","consist","contain","compose"], answer: 0, explanation: "constitute 意为「构成」，表示组成整体的部分。" }
          ],
          listening: {
            audioText: "Good morning, everyone. Today's lecture is about research methodology. A comprehensive study requires careful planning. First, you need to formulate a clear hypothesis. Then, you must evaluate existing literature. Furthermore, you should synthesize information from multiple sources. When you present your findings, articulate your ideas clearly. Acknowledge the limitations of your study. Nevertheless, even small discoveries can be significant. We anticipate substantial progress in this field.",
            questions: [
              { question: "What is the first step of a comprehensive study?", options: ["Evaluate literature","Formulate a hypothesis","Synthesize information","Present findings"], answer: 1 },
              { question: "What should you do with the limitations?", options: ["Ignore them","Hide them","Acknowledge them","Change them"], answer: 2 }
            ]
          },
          speaking: [
            { phrase: "We need a comprehensive plan.", translation: "我们需要一个全面的计划。" },
            { phrase: "She articulated her ideas clearly.", translation: "她清晰地表达了她的想法。" },
            { phrase: "We accomplished our goal.", translation: "我们实现了目标。" }
          ]
        },
        {
          id: "zk-c1-02",
          title: "复杂社会议题",
          description: "学习讨论社会问题、全球化及公共政策的高级词汇。",
          vocabulary: [
            { word: "inequality", phonetic: "/ˌɪnɪˈkwɑːləti/", translation: "不平等", example: "Income inequality is a global issue.", exampleTrans: "收入不平等是一个全球性问题。" },
            { word: "discrimination", phonetic: "/dɪˌskrɪmɪˈneɪʃn/", translation: "歧视", example: "Racial discrimination is illegal.", exampleTrans: "种族歧视是违法的。" },
            { word: "exploitation", phonetic: "/ˌeksplɔɪˈteɪʃn/", translation: "剥削", example: "Child exploitation must be stopped.", exampleTrans: "必须制止对儿童的剥削。" },
            { word: "oppression", phonetic: "/əˈpreʃn/", translation: "压迫", example: "The people fought against oppression.", exampleTrans: "人民反抗压迫。" },
            { word: "emancipation", phonetic: "/ɪˌmænsɪˈpeɪʃn/", translation: "解放", example: "The emancipation of slaves was a turning point.", exampleTrans: "奴隶解放是一个转折点。" },
            { word: "reconciliation", phonetic: "/ˌrekənsɪliˈeɪʃn/", translation: "和解", example: "Reconciliation is the first step toward peace.", exampleTrans: "和解是迈向和平的第一步。" },
            { word: "sovereignty", phonetic: "/ˈsɑːvrənti/", translation: "主权", example: "Every nation has the right to sovereignty.", exampleTrans: "每个国家都有主权的权利。" },
            { word: "globalization", phonetic: "/ˌɡloʊbələˈzeɪʃn/", translation: "全球化", example: "Globalization has brought both opportunities and challenges.", exampleTrans: "全球化带来了机遇和挑战。" },
            { word: "migration", phonetic: "/maɪˈɡreɪʃn/", translation: "迁移", example: "Rural-to-urban migration is increasing.", exampleTrans: "农村向城市的迁移正在增加。" },
            { word: "urbanization", phonetic: "/ˌɜːrbənəˈzeɪʃn/", translation: "城市化", example: "Urbanization changes people's lifestyles.", exampleTrans: "城市化改变了人们的生活方式。" },
            { word: "demographic", phonetic: "/ˌdeməˈɡræfɪk/", translation: "人口统计的", example: "Demographic changes affect the economy.", exampleTrans: "人口变化影响经济。" },
            { word: "sustainability", phonetic: "/səˌsteɪnəˈbɪləti/", translation: "可持续性", example: "Sustainability should be our priority.", exampleTrans: "可持续性应成为我们的优先事项。" },
            { word: "infrastructure", phonetic: "/ˈɪnfrəstrʌktʃər/", translation: "基础设施", example: "The city needs better infrastructure.", exampleTrans: "这座城市需要更好的基础设施。" },
            { word: "institutional", phonetic: "/ˌɪnstɪˈtuːʃənl/", translation: "制度的", example: "Institutional reform is necessary.", exampleTrans: "制度改革是必要的。" },
            { word: "transparency", phonetic: "/trænsˈpærənsi/", translation: "透明度", example: "Government transparency builds trust.", exampleTrans: "政府透明度建立信任。" },
            { word: "accountability", phonetic: "/əˌkaʊntəˈbɪləti/", translation: "问责制", example: "There must be accountability in government.", exampleTrans: "政府必须有问责制。" },
            { word: "humanitarian", phonetic: "/hjuːˌmænɪˈteriən/", translation: "人道的", example: "Humanitarian aid was sent to the area.", exampleTrans: "人道主义援助被送往该地区。" },
            { word: "refugee", phonetic: "/ˌrefjəˈdʒiː/", translation: "难民", example: "The country accepted many refugees.", exampleTrans: "该国接收了许多难民。" },
            { word: "advocacy", phonetic: "/ˈædvəkəsi/", translation: "倡导", example: "Her advocacy for children's rights is inspiring.", exampleTrans: "她对儿童权利的倡导令人鼓舞。" },
            { word: "solidarity", phonetic: "/ˌsɑːlɪˈdærəti/", translation: "团结", example: "We must show solidarity with those in need.", exampleTrans: "我们必须与需要帮助的人团结一致。" }
          ],
          grammar: [
            { question: "选择正确的介词：", prompt: "We must show solidarity ___ those in need.", options:["to","with","for","of"], answer: 1, explanation: "solidarity with 意为「与……团结」。" },
            { question: "选择正确的被动语态：", prompt: "Humanitarian aid ___ to the area.", options:["sent","was sent","is sending","sends"], answer: 1, explanation: "被动语态 was sent 表示「被送往」。" },
            { question: "选择正确的词性：", prompt: "Government ___ builds trust.", options:["transparent","transparency","transparently","transplant"], answer: 1, explanation: "名词 transparency 作主语。" }
          ],
          listening: {
            audioText: "Today we will discuss some of the most pressing social issues of our time. Income inequality continues to grow in many countries. Globalization has brought economic opportunities but also challenges like migration and urbanization. Discrimination based on race, gender, or religion remains a problem. We need institutional reform and greater transparency. Humanitarian aid and advocacy play important roles. Above all, we must show solidarity with those who are marginalized.",
            questions: [
              { question: "What continues to grow in many countries?", options: ["Population","Income inequality","Education","Technology"], answer: 1 },
              { question: "What is needed according to the passage?", options: ["More money","Institutional reform","Less government","Fewer rules"], answer: 1 }
            ]
          },
          speaking: [
            { phrase: "Income inequality is a global issue.", translation: "收入不平等是一个全球性问题。" },
            { phrase: "Globalization has brought both opportunities and challenges.", translation: "全球化带来了机遇和挑战。" },
            { phrase: "We must show solidarity with those in need.", translation: "我们必须与需要帮助的人团结一致。" }
          ]
        },
        {
          id: "zk-c1-03",
          title: "文学与修辞",
          description: "学习文学手法、修辞技巧及文学鉴赏的高级词汇。",
          vocabulary: [
            { word: "allegory", phonetic: "/ˈæləɡɔːri/", translation: "寓言；讽喻", example: "The story is an allegory of modern society.", exampleTrans: "这个故事是现代社会的寓言。" },
            { word: "metaphor", phonetic: "/ˈmetəfɔːr/", translation: "隐喻", example: "Time is money is a common metaphor.", exampleTrans: "时间就是金钱是一个常见的隐喻。" },
            { word: "symbolism", phonetic: "/ˈsɪmbəlɪzəm/", translation: "象征主义", example: "The symbolism in the poem is rich.", exampleTrans: "这首诗的象征意义很丰富。" },
            { word: "narrative", phonetic: "/ˈnærətɪv/", translation: "叙事", example: "The narrative structure is complex.", exampleTrans: "叙事结构很复杂。" },
            { word: "protagonist", phonetic: "/proʊˈtæɡənɪst/", translation: "主角", example: "The protagonist overcomes many difficulties.", exampleTrans: "主角克服了许多困难。" },
            { word: "antagonist", phonetic: "/ænˈtæɡənɪst/", translation: "反派", example: "The antagonist is very powerful.", exampleTrans: "反派非常强大。" },
            { word: "irony", phonetic: "/ˈaɪrəni/", translation: "讽刺", example: "The ending is full of irony.", exampleTrans: "结尾充满了讽刺。" },
            { word: "satire", phonetic: "/ˈsætaɪər/", translation: "讽刺作品", example: "The novel is a satire on politics.", exampleTrans: "这部小说是一部政治讽刺作品。" },
            { word: "rhetoric", phonetic: "/ˈretərɪk/", translation: "修辞", example: "His rhetoric is very persuasive.", exampleTrans: "他的修辞非常有说服力。" },
            { word: "eloquence", phonetic: "/ˈeləkwəns/", translation: "口才", example: "She is known for her eloquence.", exampleTrans: "她以口才著称。" },
            { word: "aesthetic", phonetic: "/esˈθetɪk/", translation: "审美的", example: "The building has aesthetic value.", exampleTrans: "这座建筑有审美价值。" },
            { word: "poignant", phonetic: "/ˈpɔɪnjənt/", translation: "深刻的；令人感伤的", example: "It is a poignant story about loss.", exampleTrans: "这是一个关于失去的令人感伤的故事。" },
            { word: "evocative", phonetic: "/ɪˈvɑːkətɪv/", translation: "唤起的", example: "The music is evocative of childhood.", exampleTrans: "这段音乐唤起了童年回忆。" },
            { word: "profound", phonetic: "/prəˈfaʊnd/", translation: "深刻的", example: "The book had a profound impact on me.", exampleTrans: "这本书对我产生了深刻影响。" },
            { word: "nuanced", phonetic: "/ˈnuːɑːnst/", translation: "微妙的；细致的", example: "The author presents a nuanced view.", exampleTrans: "作者呈现了细致入微的观点。" },
            { word: "ambiguous", phonetic: "/æmˈbɪɡjuəs/", translation: "模棱两可的", example: "The ending of the story is ambiguous.", exampleTrans: "故事的结局是模棱两可的。" },
            { word: "contemplative", phonetic: "/kənˈtemplətɪv/", translation: "沉思的", example: "The film has a contemplative mood.", exampleTrans: "这部电影有一种沉思的氛围。" },
            { word: "resonate", phonetic: "/ˈrezəneɪt/", translation: "引起共鸣", example: "Her words resonate with many people.", exampleTrans: "她的话引起了许多人的共鸣。" },
            { word: "depict", phonetic: "/dɪˈpɪkt/", translation: "描绘", example: "The novel depicts life in ancient China.", exampleTrans: "这部小说描绘了古代中国的生活。" },
            { word: "convey", phonetic: "/kənˈveɪ/", translation: "传达", example: "The painting conveys a sense of peace.", exampleTrans: "这幅画传达了一种宁静感。" }
          ],
          grammar: [
            { question: "选择正确的介词：", prompt: "Her words resonate ___ many people.", options:["to","with","for","in"], answer: 1, explanation: "resonate with 意为「与……产生共鸣」。" },
            { question: "选择正确的词性：", prompt: "The ending is full of ___.", options:["ironic","ironically","irony","ironize"], answer: 2, explanation: "名词 irony 作宾语，full of irony。" },
            { question: "选择正确的搭配：", prompt: "The book had a ___ impact on me.", options:["profound","profundity","profoundly","profoundness"], answer: 0, explanation: "形容词 profound 修饰名词 impact。" }
          ],
          listening: {
            audioText: "Welcome to Literature Today. We will discuss literary devices that writers use to convey meaning. Metaphor is a powerful tool — when we say time is money, we compare time to something valuable. Symbolism adds deeper meaning to stories. Allegory uses characters to represent abstract ideas. Irony creates humor or criticism by saying the opposite of what is meant. A good protagonist should be nuanced and complex. Great literature resonates with readers across generations.",
            questions: [
              { question: "What is a metaphor?", options: ["A type of poem","Comparing one thing to another","A character type","A historical event"], answer: 1 },
              { question: "What does irony do?", options: ["Creates sadness","Creates humor or criticism","Creates confusion","Creates fear"], answer: 1 }
            ]
          },
          speaking: [
            { phrase: "The story is an allegory of modern society.", translation: "这个故事是现代社会的寓言。" },
            { phrase: "Her words resonate with many people.", translation: "她的话引起了许多人的共鸣。" },
            { phrase: "Great literature resonates across generations.", translation: "伟大的文学作品能引起跨代共鸣。" }
          ]
        },
        {
          id: "zk-c1-04",
          title: "专业领域词汇",
          description: "学习法律、医学、商业等专业领域的高级词汇。",
          vocabulary: [
            { word: "legislation", phonetic: "/ˌledʒɪsˈleɪʃn/", translation: "立法", example: "New legislation will protect workers' rights.", exampleTrans: "新立法将保护工人权利。" },
            { word: "jurisdiction", phonetic: "/ˌdʒʊrɪsˈdɪkʃn/", translation: "管辖权", example: "This matter is outside our jurisdiction.", exampleTrans: "此事不在我们的管辖范围内。" },
            { word: "litigation", phonetic: "/ˌlɪtɪˈɡeɪʃn/", translation: "诉讼", example: "The company is involved in litigation.", exampleTrans: "该公司涉及诉讼。" },
            { word: "arbitration", phonetic: "/ˌɑːrbɪˈtreɪʃn/", translation: "仲裁", example: "The dispute was settled by arbitration.", exampleTrans: "争端通过仲裁解决。" },
            { word: "compliance", phonetic: "/kəmˈplaɪəns/", translation: "合规", example: "The company must ensure compliance with regulations.", exampleTrans: "公司必须确保合规。" },
            { word: "audit", phonetic: "/ˈɔːdɪt/", translation: "审计", example: "The annual audit found no problems.", exampleTrans: "年度审计未发现问题。" },
            { word: "monopoly", phonetic: "/məˈnɑːpəli/", translation: "垄断", example: "The company has a monopoly in this market.", exampleTrans: "该公司在此市场拥有垄断地位。" },
            { word: "entrepreneur", phonetic: "/ˌɑːntrəprəˈnɜːr/", translation: "企业家", example: "She is a successful entrepreneur.", exampleTrans: "她是一位成功的企业家。" },
            { word: "pathology", phonetic: "/pəˈθɑːlədʒi/", translation: "病理学", example: "He specializes in pathology.", exampleTrans: "他专攻病理学。" },
            { word: "diagnosis", phonetic: "/ˌdaɪəɡˈnoʊsɪs/", translation: "诊断", example: "The diagnosis was confirmed by tests.", exampleTrans: "诊断通过检测确认。" },
            { word: "pharmaceutical", phonetic: "/ˌfɑːrməˈsuːtɪkl/", translation: "制药的", example: "The pharmaceutical industry is growing.", exampleTrans: "制药行业正在发展。" },
            { word: "therapeutic", phonetic: "/ˌθerəˈpjuːtɪk/", translation: "治疗的", example: "The treatment has therapeutic effects.", exampleTrans: "这种疗法有治疗效果。" },
            { word: "genetic", phonetic: "/dʒəˈnetɪk/", translation: "基因的", example: "Genetic research has made great progress.", exampleTrans: "基因研究取得了巨大进展。" },
            { word: "cognitive", phonetic: "/ˈkɑːɡnətɪv/", translation: "认知的", example: "Cognitive development is important for children.", exampleTrans: "认知发展对儿童很重要。" },
            { word: "syndrome", phonetic: "/ˈsɪndroʊm/", translation: "综合征", example: "The symptoms match the syndrome.", exampleTrans: "症状与该综合征相符。" },
            { word: "innovation", phonetic: "/ˌɪnəˈveɪʃn/", translation: "创新", example: "Innovation is essential for progress.", exampleTrans: "创新是进步的关键。" },
            { word: "vulnerable", phonetic: "/ˈvʌlnərəbl/", translation: "脆弱的；易受伤害的", example: "Children are vulnerable to illness.", exampleTrans: "儿童容易生病。" },
            { word: "chronic", phonetic: "/ˈkrɑːnɪk/", translation: "慢性的", example: "She suffers from chronic pain.", exampleTrans: "她患有慢性疼痛。" },
            { word: "prescription", phonetic: "/prɪˈskrɪpʃn/", translation: "处方", example: "You need a prescription for this medicine.", exampleTrans: "这种药需要处方。" },
            { word: "rehabilitation", phonetic: "/ˌriːəˌbɪlɪˈteɪʃn/", translation: "康复", example: "The rehabilitation program was effective.", exampleTrans: "康复项目很有效。" }
          ],
          grammar: [
            { question: "选择正确的介词：", prompt: "Children are vulnerable ___ illness.", options:["for","to","with","of"], answer: 1, explanation: "be vulnerable to 意为「易受……伤害」。" },
            { question: "选择正确的被动语态：", prompt: "The dispute ___ by arbitration.", options:["settled","was settled","settles","is settling"], answer: 1, explanation: "被动语态 was settled 表示「被解决」。" },
            { question: "选择正确的搭配：", prompt: "The company must ensure compliance ___ regulations.", options:["to","with","for","of"], answer: 1, explanation: "compliance with 意为「遵守」。" }
          ],
          listening: {
            audioText: "Welcome to today's professional English class. We will learn vocabulary from law and medicine. In law, legislation creates new rules, and compliance ensures organizations follow them. Litigation and arbitration are two ways to resolve disputes. In medicine, diagnosis identifies a disease, and a prescription provides treatment. Chronic conditions require long-term care, and rehabilitation helps patients recover. Innovation in pharmaceutical research leads to new therapies for vulnerable populations.",
            questions: [
              { question: "What are two ways to resolve disputes?", options: ["Negotiation and compromise","Litigation and arbitration","Voting and debate","Discussion and persuasion"], answer: 1 },
              { question: "What does rehabilitation help with?", options: ["Diagnosis","Prescription","Recovery","Legislation"], answer: 2 }
            ]
          },
          speaking: [
            { phrase: "New legislation will protect workers' rights.", translation: "新立法将保护工人权利。" },
            { phrase: "The diagnosis was confirmed by tests.", translation: "诊断通过检测确认。" },
            { phrase: "Innovation is essential for progress.", translation: "创新是进步的关键。" }
          ]
        },
        {
          id: "zk-c1-05",
          title: "综合提升",
          description: "综合运用高级词汇，全面提升英语表达能力。",
          vocabulary: [
            { word: "versatile", phonetic: "/ˈvɜːrsətl/", translation: "多才多艺的", example: "She is a versatile musician.", exampleTrans: "她是一位多才多艺的音乐家。" },
            { word: "formidable", phonetic: "/ˈfɔːrmɪdəbl/", translation: "令人敬畏的", example: "They face a formidable challenge.", exampleTrans: "他们面临令人敬畏的挑战。" },
            { word: "intrinsic", phonetic: "/ɪnˈtrɪnzɪk/", translation: "内在的", example: "Curiosity is intrinsic to human nature.", exampleTrans: "好奇心是人的内在天性。" },
            { word: "extrinsic", phonetic: "/ɪkˈstrɪnzɪk/", translation: "外在的", example: "Extrinsic motivation comes from outside rewards.", exampleTrans: "外在动机来自外部奖励。" },
            { word: "pragmatic", phonetic: "/præɡˈmætɪk/", translation: "务实的", example: "We need a pragmatic approach.", exampleTrans: "我们需要务实的方法。" },
            { word: "altruistic", phonetic: "/ˌæltruˈɪstɪk/", translation: "利他的", example: "She made an altruistic decision.", exampleTrans: "她做了一个利他的决定。" },
            { word: "resilient", phonetic: "/rɪˈzɪliənt/", translation: "有韧性的", example: "Children are remarkably resilient.", exampleTrans: "孩子们有着非凡的韧性。" },
            { word: "meticulous", phonetic: "/məˈtɪkjələs/", translation: "一丝不苟的", example: "She is meticulous in her work.", exampleTrans: "她工作中一丝不苟。" },
            { word: "quintessential", phonetic: "/ˌkwɪntɪˈsenʃl/", translation: "典型的", example: "It is the quintessential English village.", exampleTrans: "这是典型的英式村庄。" },
            { word: "authentic", phonetic: "/ɔːˈθentɪk/", translation: "真实的", example: "This is an authentic Chinese dish.", exampleTrans: "这是一道正宗的中国菜。" },
            { word: "contemporary", phonetic: "/kənˈtempəreri/", translation: "当代的", example: "Contemporary art is often challenging.", exampleTrans: "当代艺术往往具有挑战性。" },
            { word: "conventional", phonetic: "/kənˈvenʃənl/", translation: "传统的", example: "He has conventional views on education.", exampleTrans: "他对教育持传统观点。" },
            { word: "unprecedented", phonetic: "/ʌnˈpresɪdentɪd/", translation: "史无前例的", example: "The pandemic caused unprecedented changes.", exampleTrans: "疫情导致了史无前例的变化。" },
            { word: "synergy", phonetic: "/ˈsɪnərdʒi/", translation: "协同效应", example: "The merger created synergy between the two companies.", exampleTrans: "合并产生了两家公司之间的协同效应。" },
            { word: "overarching", phonetic: "/ˌoʊvərˈɑːrtʃɪŋ/", translation: "首要的；包罗万象的", example: "The overarching goal is to improve education.", exampleTrans: "首要目标是改善教育。" },
            { word: "interdisciplinary", phonetic: "/ˌɪntərˈdɪsəplɪneri/", translation: "跨学科的", example: "This is an interdisciplinary research project.", exampleTrans: "这是一个跨学科研究项目。" },
            { word: "transformative", phonetic: "/trænsˈfɔːrmətɪv/", translation: "变革性的", example: "Technology has a transformative impact on society.", exampleTrans: "技术对社会产生了变革性影响。" },
            { word: "indispensable", phonetic: "/ˌɪndɪˈspensəbl/", translation: "不可或缺的", example: "Water is indispensable for life.", exampleTrans: "水是生命不可或缺的。" },
            { word: "phenomenal", phonetic: "/fɪˈnɑːmɪnl/", translation: "非凡的", example: "The growth has been phenomenal.", exampleTrans: "增长非常惊人。" },
            { word: "prevalent", phonetic: "/ˈprevələnt/", translation: "普遍的", example: "Smartphones are prevalent among young people.", exampleTrans: "智能手机在年轻人中很普遍。" }
          ],
          grammar: [
            { question: "选择正确的介词：", prompt: "She is meticulous ___ her work.", options:["in","on","at","with"], answer: 0, explanation: "be meticulous in 意为「在……方面一丝不苟」。" },
            { question: "选择正确的词性：", prompt: "Technology has a ___ impact on society.", options:["transform","transformation","transformative","transformably"], answer: 2, explanation: "形容词 transformative 修饰名词 impact。" },
            { question: "选择正确的搭配：", prompt: "Water is ___ for life.", options:["dispensable","indispensable","invisible","incredible"], answer: 1, explanation: "indispensable 意为「不可或缺的」。" }
          ],
          listening: {
            audioText: "In today's globalized world, being versatile is more important than ever. We face formidable challenges that require pragmatic solutions. Interdisciplinary collaboration creates synergy and leads to transformative outcomes. The unprecedented pace of technological change means we must be resilient and adaptable. Authentic leadership and altruistic values are indispensable. Contemporary society demands that we go beyond conventional thinking and embrace innovative approaches.",
            questions: [
              { question: "What creates synergy according to the passage?", options: ["Individual work","Interdisciplinary collaboration","Competition","Traditional methods"], answer: 1 },
              { question: "What must we be in the face of change?", options: ["Conventional","Resilient and adaptable","Meticulous","Indispensable"], answer: 1 }
            ]
          },
          speaking: [
            { phrase: "We need a pragmatic approach.", translation: "我们需要务实的方法。" },
            { phrase: "Technology has a transformative impact on society.", translation: "技术对社会产生了变革性影响。" },
            { phrase: "Water is indispensable for life.", translation: "水是生命不可或缺的。" }
          ]
        }
      ]
    }
  ]
};

// 将课程数据注册到全局课程列表（兼容本地模式和服务器模式）
(function() {
  // 如果存在全局课程数据，将中考课程追加进去
  if (window.COURSES_DATA && window.COURSES_DATA.courses) {
    // 避免重复添加
    if (!window.COURSES_DATA.courses.find(function(c) { return c.id === ZK3500_DATA.id; })) {
      window.COURSES_DATA.courses.push(ZK3500_DATA);
    }
  }
  // 同时支持 android-data-loader 的全局变量
  if (window.__COURSES_DATA__ && window.__COURSES_DATA__.courses) {
    if (!window.__COURSES_DATA__.courses.find(function(c) { return c.id === ZK3500_DATA.id; })) {
      window.__COURSES_DATA__.courses.push(ZK3500_DATA);
    }
  }
})();