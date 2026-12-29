/* ============================================================
 * 悬壶录 —— 病例库
 * 说明：四诊信息均为患者主诉与医生所见，问诊采用口语化的
 * 医患对话，避免直接提示答案。共 70 个病例（case1–case70），
 * 每个病例对应一个证型；部分方剂在不同病例中复用。
 * ============================================================ */

const CASES = [
  {
    id: 'case1',
    disease: "感冒",
    name: '风寒感冒案',
    patient: { name: '李先生', age: 32, gender: '男' },
    chief: '昨天淋了雨，回来就浑身发冷，头也疼，身上酸得没劲。',
    tongue: 'images/real/normal-1.jpg',
    fourDiagnosis: {
      look: ['面色略白，舌苔薄白，舌质淡红', '精神尚可，虽觉冷但神志清楚'],
      smell: ['说话鼻音重，有清鼻涕'],
      ask: [
        { q: '这次是怎么不舒服的？', a: '昨天淋了雨，晚上就开始浑身发冷，头也疼，身上酸得没劲。' },
        { q: '身上发热吗？怕冷怕得厉害吗？', a: '有点火辣辣的热，但怕冷比发热厉害，盖了厚被子还直打哆嗦。' },
        { q: '出汗了吗？', a: '一点汗也没出，身上干干的就是不出汗。' },
        { q: '口里干不干？想喝水吗？', a: '不渴，也不想喝水。' },
        { q: '小便和大便怎么样？', a: '小便清亮，大便跟平时差不多。' },
      ],
      pulse: ['脉浮紧'],
    },
    correct: { syndrome: '风寒束表', method: '辛温解表', formula: 'mahuanggtang' },
    decoys: ['风热犯表', '肺热咳嗽', '脾胃气虚'],
    methodDecoys: ['辛凉解表', '清肺化痰', '益气健脾'],
  },
  {
    id: 'case2',
    disease: "感冒",
    name: '风热感冒案',
    patient: { name: '王女士', age: 28, gender: '女' },
    chief: '发烧两天了，嗓子疼，头也胀，身上有点汗。',
    tongue: 'images/real/red-tip-yellow-1.jpg',
    fourDiagnosis: {
      look: ['面色微红，舌边尖红，苔薄黄', '咽部发红'],
      smell: ['说话声音略高，口气微热'],
      ask: [
        { q: '这次是怎么不舒服的？', a: '发烧两天了，嗓子疼，头也胀。' },
        { q: '怕冷吗？发热和怕冷哪个厉害？', a: '有点怕风，发热比怕冷厉害，身上烫得明显。' },
        { q: '出汗了吗？', a: '出了一点汗，不多，汗出来了也不觉得清爽。' },
        { q: '口里干不干？想喝冷的还是热的？', a: '口干，想喝凉水。' },
        { q: '嗓子怎么样？', a: '嗓子红肿，咽口水都疼。' },
      ],
      pulse: ['脉浮数'],
    },
    correct: { syndrome: '风热犯表', method: '辛凉解表', formula: 'yinqiaosan' },
    decoys: ['风寒束表', '肺热咳嗽', '肝阳上亢'],
    methodDecoys: ['辛温解表', '平肝潜阳', '清肺化痰'],
  },
  {
    id: 'case3',
    disease: "咳嗽",
    name: '风热咳嗽案',
    patient: { name: '赵同学', age: 19, gender: '男' },
    chief: '咳嗽三天了，痰少有点黄，还微微发热。',
    tongue: 'images/real/yellow-thin-1.jpg',
    fourDiagnosis: {
      look: ['舌质偏红，苔薄黄', '咽部微红'],
      smell: ['咳嗽声重浊，痰声明显'],
      ask: [
        { q: '咳嗽是怎么开始的？', a: '咳嗽三天了，一开始嗓子痒，后来就咳个不停。' },
        { q: '有痰吗？痰是什么颜色的？', a: '有痰，不多，颜色发黄，有点黏，不容易咳出来。' },
        { q: '发热吗？怕不怕风？', a: '微微发热，不太怕风，也不太怕冷。' },
        { q: '口里干不干？嗓子疼吗？', a: '口里有点干，嗓子也有点疼。' },
        { q: '晚上咳得厉害吗？', a: '晚上咳得更勤，睡不踏实。' },
      ],
      pulse: ['脉浮数'],
    },
    correct: { syndrome: '风热犯肺', method: '疏风清热、宣肺止咳', formula: 'sangjuyin' },
    decoys: ['风寒束表', '肺热炽盛', '风热犯表'],
    methodDecoys: ['辛温解表', '清金化痰', '辛凉解表'],
  },
  {
    id: 'case4',
    disease: "虚劳",
    name: '脾胃气虚案',
    patient: { name: '孙阿婆', age: 65, gender: '女' },
    chief: '吃不下饭，没什么力气，大便稀，有一年多了。',
    tongue: 'images/real/pale-1.jpg',
    fourDiagnosis: {
      look: ['面色萎黄，舌质淡，苔白', '形体偏瘦，精神不振'],
      smell: ['说话声音低，气短懒言'],
      ask: [
        { q: '平时吃饭怎么样？', a: '吃不下，饭量小，吃一点就觉得胀。' },
        { q: '身上有力气吗？', a: '没什么力气，说两句话都嫌累，不想多动。' },
        { q: '大便怎么样？', a: '大便稀，不成形，一天两三次。' },
        { q: '脸色怎么样？', a: '脸色发黄，没什么血色，自己也觉得不好看。' },
        { q: '这样多久了？', a: '有一年多了，一直断断续续，最近更明显。' },
      ],
      pulse: ['脉虚缓'],
    },
    correct: { syndrome: '脾胃气虚', method: '益气健脾', formula: 'sijunzitang' },
    decoys: ['肝郁脾虚', '肾阴亏虚', '风寒束表'],
    methodDecoys: ['疏肝健脾', '滋补肾阴', '辛温解表'],
  },
  {
    id: 'case5',
    disease: "郁证",
    name: '肝郁脾虚案',
    patient: { name: '周女士', age: 36, gender: '女' },
    chief: '胸口闷胀，心情不好，吃不下饭，还老拉肚子。',
    tongue: 'images/real/normal-2.jpg',
    fourDiagnosis: {
      look: ['舌淡红，苔薄白', '神情郁郁，面色略淡'],
      smell: ['叹息频作，语声不扬'],
      ask: [
        { q: '最近心情怎么样？', a: '总觉得闷得慌，心里不痛快，想叹气。' },
        { q: '胸口、肋下有没有不舒服？', a: '两边肋下胀得难受，胸口也发闷，闷的时候就想叹气。' },
        { q: '吃饭怎么样？', a: '吃不下，没什么胃口，吃点就胀。' },
        { q: '大便怎么样？', a: '经常拉肚子，肚子咕噜响，拉完能舒服点。' },
        { q: '来月经的时候有什么不舒服？', a: '来月经前乳房胀，经期不太准。' },
      ],
      pulse: ['脉弦'],
    },
    correct: { syndrome: '肝郁脾虚', method: '疏肝解郁、健脾养血', formula: 'xiaoyaosan' },
    decoys: ['脾胃气虚', '肝阳上亢', '肾阴亏虚'],
    methodDecoys: ['益气健脾', '平肝潜阳', '滋补肾阴'],
  },
  {
    id: 'case6',
    disease: "虚劳",
    name: '肾阴亏虚案',
    patient: { name: '钱先生', age: 48, gender: '男' },
    chief: '腰膝酸软，头晕耳鸣，午后发热，夜里盗汗。',
    tongue: 'images/real/atrophic-1.jpg',
    fourDiagnosis: {
      look: ['舌红少苔', '两颧略红，形体偏瘦'],
      smell: ['呼吸平和，语声略低'],
      ask: [
        { q: '哪里不舒服？', a: '腰和膝盖酸软，站一会儿就累，头也晕。' },
        { q: '耳朵、眼睛怎么样？', a: '耳朵里嗡嗡响，眼睛看东西发花。' },
        { q: '有没有一阵阵发热、夜里出汗？', a: '午后身上一阵阵发热，夜里睡着出汗，醒了汗就停。' },
        { q: '手脚心热不热？心里烦不烦？', a: '手心脚心发热，心里也烦，晚上睡不踏实。' },
        { q: '有其他不适吗？', a: '还老觉得身上燥得慌，晚上翻来覆去睡不着。' },
      ],
      pulse: ['脉细数'],
    },
    correct: { syndrome: '肾阴亏虚', method: '滋补肾阴', formula: 'liuweidihuangwan' },
    decoys: ['肝阳上亢', '脾胃气虚', '肝郁脾虚'],
    methodDecoys: ['平肝潜阳', '益气健脾', '疏肝解郁'],
  },
  {
    id: 'case7',
    disease: "眩晕",
    name: '肝阳上亢案',
    patient: { name: '高先生', age: 52, gender: '男' },
    chief: '头晕头痛，脸红目赤，脾气急躁，晚上睡不着。',
    tongue: 'images/real/atrophic-2.jpg',
    fourDiagnosis: {
      look: ['面红目赤，舌红少苔', '体态偏壮，神情较急'],
      smell: ['语声高亢，口气偏热'],
      ask: [
        { q: '哪里不舒服？', a: '头晕，头胀痛，眼睛也胀，看东西有点花。' },
        { q: '情绪怎么样？', a: '脾气急躁，容易发火，一点小事就急。' },
        { q: '睡眠怎么样？', a: '晚上睡不着，睡着了也多梦。' },
        { q: '口干、耳鸣有没有？', a: '口干，耳朵里也嗡嗡响。' },
        { q: '大小便怎么样？', a: '小便偏黄，大便偏干。' },
      ],
      pulse: ['脉弦细数'],
    },
    correct: { syndrome: '肝阳上亢', method: '平肝潜阳、滋补肝肾', formula: 'tianmagoutengyin' },
    decoys: ['肝郁脾虚', '肾阴亏虚', '风热犯表'],
    methodDecoys: ['疏肝健脾', '滋补肾阴', '辛凉解表'],
  },
  {
    id: 'case8',
    disease: "感冒",
    name: '营卫不和案',
    patient: { name: '何女士', age: 30, gender: '女' },
    chief: '常常出汗，出汗就怕风，时有低热，身上不舒服。',
    tongue: 'images/real/healthy-3.jpg',
    fourDiagnosis: {
      look: ['面色不荣，舌淡红，苔薄白', '体态偏弱，神情倦怠'],
      smell: ['语声低缓，呼吸平和'],
      ask: [
        { q: '哪里不舒服？', a: '总是出汗，一出汗就怕风，身上也不清爽。' },
        { q: '发热和怕冷的情况？', a: '时有低热，怕风，出汗以后热就退一点，可过一会儿又有点热。' },
        { q: '出汗多吗？什么情况下出？', a: '动不动就出汗，不用干活也出汗，一出汗就想躲风。' },
        { q: '头和身体痛不痛？', a: '头有点疼，身上不痛，就是觉得没劲。' },
        { q: '这样多久了？', a: '断断续续有一段时间了，一吹风就不舒服。' },
      ],
      pulse: ['脉浮缓'],
    },
    correct: { syndrome: '风邪袭表', method: '解肌发表、调和营卫', formula: 'guizhitang' },
    decoys: ['风寒束表', '风热犯表', '脾胃气虚'],
    methodDecoys: ['辛温发汗', '辛凉解表', '益气健脾'],
  },
  {
    id: 'case9',
    disease: "虚劳",
    name: '肝郁血虚案',
    patient: { name: '林女士', age: 29, gender: '女' },
    chief: '经前乳房胀痛，心情不舒，月经量变少。',
    tongue: 'images/real/healthy-4.jpg',
    fourDiagnosis: {
      look: ['舌淡红，苔薄白', '面色略淡，神情郁郁'],
      smell: ['叹息频作，语声不扬'],
      ask: [
        { q: '哪里不舒服？', a: '来月经前乳房胀得疼，心情也不好，总想叹气。' },
        { q: '月经情况怎么样？', a: '月经量越来越少，颜色也淡，有时候还推迟。' },
        { q: '头晕、睡眠怎么样？', a: '有时会头晕，睡眠不太好，多梦。' },
        { q: '胃口怎么样？', a: '胃口还可以，吃饭还行。' },
        { q: '有没有胸口、肋下不舒服？', a: '偶尔肋下有点胀，不严重。' },
      ],
      pulse: ['脉弦细'],
    },
    correct: { syndrome: '肝郁血虚', method: '疏肝解郁、养血调经', formula: 'xiaoyaosan' },
    decoys: ['肝郁脾虚', '肾阴亏虚', '脾胃气虚'],
    methodDecoys: ['疏肝健脾', '滋补肾阴', '益气健脾'],
  },
  {
    id: 'case10',
    disease: "喉痹",
    name: '风热喉痹案',
    patient: { name: '陈先生', age: 35, gender: '男' },
    chief: '嗓子肿痛三天，咽口水都疼，还发烧。',
    tongue: 'images/real/yellow-thin-1.jpg',
    fourDiagnosis: {
      look: ['咽部红肿，舌边尖红，苔薄黄', '面色略红'],
      smell: ['口气偏热'],
      ask: [
        { q: '哪里不舒服？', a: '嗓子肿痛三天了，咽口水都疼，还发烧。' },
        { q: '发热、怕冷的情况？', a: '有点发热，不太怕冷，身上有点汗。' },
        { q: '口里干不干？', a: '口干，想喝凉水。' },
        { q: '说话、咳嗽怎么样？', a: '说话声音有点哑，偶尔咳两声。' },
        { q: '鼻涕、大便怎么样？', a: '鼻涕不多，大便偏干。' },
      ],
      pulse: ['脉浮数'],
    },
    correct: { syndrome: '风热上攻', method: '辛凉解表、解毒利咽', formula: 'yinqiaosan' },
    decoys: ['风寒束表', '肺热咳嗽', '肝阳上亢'],
    methodDecoys: ['辛温解表', '清肺化痰', '平肝潜阳'],
  },
  {
    id: 'case11',
    disease: "咳嗽",
    name: '痰湿蕴肺案',
    patient: { name: '吴先生', age: 45, gender: '男' },
    chief: '咳嗽反复发作，痰多色白，胸口发闷，早上容易恶心。',
    tongue: 'images/real/greasy-white-1.jpg',
    fourDiagnosis: {
      look: ['舌苔白腻，舌质淡红', '形体偏胖，神情困顿'],
      smell: ['咳声重浊，痰声漉漉'],
      ask: [
        { q: '咳嗽多久了？痰多不多？', a: '咳嗽反复有半年了，痰特别多，咳出来是白的，不黏。' },
        { q: '痰好咳出来吗？', a: '好咳，咳出来就舒服一阵，很快又有痰。' },
        { q: '胸口感觉怎么样？', a: '胸口发闷，觉得气不清爽，有时想恶心。' },
        { q: '胃口怎么样？', a: '胃口一般，饭量不大，吃多了就胀。' },
        { q: '这样多久了？', a: '大半年了，时好时坏，总断不了根。' },
      ],
      pulse: ['脉滑'],
    },
    correct: { syndrome: '痰湿蕴肺', method: '燥湿化痰、理气和中', formula: 'erchengtang' },
    decoys: ['风热犯肺', '肺热壅盛', '肺胃阴伤'],
    methodDecoys: ['疏风清热、宣肺止咳', '辛凉宣泄、清肺平喘', '清养肺胃、润燥生津'],
  },
  {
    id: 'case12',
    disease: "喘证",
    name: '肺热壅盛案',
    patient: { name: '郑同学', age: 12, gender: '男' },
    chief: '高烧三天，咳嗽喘促，气都不太顺，口渴想喝水。',
    tongue: 'images/real/greasy-yellow-white-1.jpg',
    fourDiagnosis: {
      look: ['舌红苔黄', '呼吸急促，鼻翼扇动'],
      smell: ['咳声洪亮，气粗'],
      ask: [
        { q: '哪里不舒服？', a: '发烧三天了，烧得比较高，一直不退。' },
        { q: '咳嗽、气喘怎么样？', a: '咳嗽厉害，还喘，气不太顺，躺不平，得坐起来。' },
        { q: '痰是什么颜色的？', a: '有痰，黄的，黏，不容易咳出来。' },
        { q: '口里干不干？想喝水吗？', a: '口渴得厉害，想喝凉水。' },
        { q: '出汗了吗？', a: '出了点汗，但烧还是不退。' },
      ],
      pulse: ['脉滑数'],
    },
    correct: { syndrome: '肺热壅盛', method: '辛凉宣泄、清肺平喘', formula: 'maxingshigantang' },
    decoys: ['风热犯表', '痰湿蕴肺', '风热犯肺'],
    methodDecoys: ['辛凉解表', '燥湿化痰、理气和中', '疏风清热、宣肺止咳'],
  },
  {
    id: 'case13',
    disease: "少阳病",
    name: '少阳证案',
    patient: { name: '冯女士', age: 38, gender: '女' },
    chief: '一阵冷一阵热，口苦咽干，两肋发闷，不想吃饭。',
    tongue: 'images/real/white-coating-1.jpg',
    fourDiagnosis: {
      look: ['舌苔薄白，舌边略红', '神情疲惫，面色略暗'],
      smell: ['语声不扬，偶有干呕'],
      ask: [
        { q: '哪里不舒服？', a: '一阵冷一阵热，来来回回的，说不准什么时候冷什么时候热。' },
        { q: '口里觉得怎么样？', a: '嘴里发苦，嗓子发干。' },
        { q: '胸胁部位怎么样？', a: '两边肋下发闷，想叹气，闷得不舒服。' },
        { q: '吃饭、心烦、呕吐怎么样？', a: '不想吃饭，心里烦，偶尔想呕，不呕出来。' },
        { q: '头晕、眼睛怎么样？', a: '有点头晕，眼睛发花。' },
      ],
      pulse: ['脉弦'],
    },
    correct: { syndrome: '少阳证', method: '和解少阳', formula: 'xiaochaihutang' },
    decoys: ['风寒束表', '肝郁脾虚', '痰湿蕴肺'],
    methodDecoys: ['辛温解表', '疏肝健脾', '燥湿化痰、理气和中'],
  },
  {
    id: 'case14',
    disease: "血虚",
    name: '营血虚滞案',
    patient: { name: '许女士', age: 34, gender: '女' },
    chief: '面色发白没血色，时常头晕，月经量少色淡。',
    tongue: 'images/real/pale-1.jpg',
    fourDiagnosis: {
      look: ['面色淡白，唇甲色淡，舌淡', '眼睑色淡，形体偏瘦'],
      smell: ['语声低缓，呼吸偏浅'],
      ask: [
        { q: '哪里不舒服？', a: '脸色一直不好，没什么血色，时常头晕。' },
        { q: '头晕、心慌怎么样？', a: '头晕，蹲下站起来更明显，有时心里发慌。' },
        { q: '月经情况怎么样？', a: '月经量少，颜色淡，有时还推迟。' },
        { q: '睡眠怎么样？', a: '睡眠不太好，多梦。' },
        { q: '胃口怎么样？', a: '胃口一般，吃饭还行。' },
      ],
      pulse: ['脉细'],
    },
    correct: { syndrome: '营血虚滞', method: '补血调血', formula: 'siwutang' },
    decoys: ['肝郁血虚', '肾阴亏虚', '脾胃气虚'],
    methodDecoys: ['疏肝解郁、养血调经', '滋补肾阴', '益气健脾'],
  },
  {
    id: 'case15',
    disease: "火毒",
    name: '三焦火毒案',
    patient: { name: '唐先生', age: 40, gender: '男' },
    chief: '高烧不退，心烦失眠，口舌生疮，小便黄赤。',
    tongue: 'images/real/yellow-greasy-1.jpg',
    fourDiagnosis: {
      look: ['舌红苔黄', '面赤，口舌有疮'],
      smell: ['口气臭秽，语声高亢'],
      ask: [
        { q: '哪里不舒服？', a: '发烧好几天了，烧得高，退了又起，一直不退。' },
        { q: '心烦、睡眠怎么样？', a: '心里烦躁，坐不住，晚上睡不着，有时说胡话。' },
        { q: '口舌怎么样？', a: '口里发干，舌头上、嘴里起疮，吃东西疼。' },
        { q: '小便、大便怎么样？', a: '小便黄赤，大便好几天没解。' },
        { q: '身上有没有其他不适？', a: '身上燥热，没有明显疼痛，就是烧得难受。' },
      ],
      pulse: ['脉数有力'],
    },
    correct: { syndrome: '三焦火毒', method: '泻火解毒', formula: 'huanglianjiedutang' },
    decoys: ['风热上攻', '肺热壅盛', '少阳证'],
    methodDecoys: ['辛凉解表、解毒利咽', '辛凉宣泄、清肺平喘', '和解少阳'],
  },
  {
    id: 'case16',
    disease: "自汗",
    name: '卫表不固案',
    patient: { name: '朱女士', age: 47, gender: '女' },
    chief: '常常出虚汗，动辄感冒，整天没劲，稍微一动就出汗。',
    tongue: 'images/real/pale-1.jpg',
    fourDiagnosis: {
      look: ['舌淡苔薄白', '面色少华，精神偏弱'],
      smell: ['语声低弱，气短'],
      ask: [
        { q: '哪里不舒服？', a: '老是出汗，稍微动一动就一身汗，出完汗觉得人更虚。' },
        { q: '容易感冒吗？', a: '特别容易感冒，一吹风、一换季就感冒。' },
        { q: '汗什么时间出得多？', a: '白天出得多，动一动就出，睡觉的时候倒还好。' },
        { q: '身上有劲吗？', a: '没什么劲，容易累，说话都觉得累。' },
        { q: '胃口怎么样？', a: '胃口一般，饭量小。' },
      ],
      pulse: ['脉虚'],
    },
    correct: { syndrome: '卫表不固', method: '益气固表止汗', formula: 'yupingfengsan' },
    decoys: ['营卫不和', '风热犯表', '肺胃阴伤'],
    methodDecoys: ['解肌发表、调和营卫', '辛凉解表', '清养肺胃、润燥生津'],
  },
  {
    id: 'case17',
    disease: "咳嗽",
    name: '肺胃阴伤案',
    patient: { name: '沈女士', age: 41, gender: '女' },
    chief: '干咳快一个月，痰很少，口咽干燥，晚上睡不好。',
    tongue: 'images/real/atrophic-3.jpg',
    fourDiagnosis: {
      look: ['舌红少苔', '咽干，面色偏淡'],
      smell: ['干咳少痰，咳声短促'],
      ask: [
        { q: '咳嗽多久了？', a: '干咳快一个月了，一直断不了。' },
        { q: '有痰吗？', a: '痰很少，就算有也是黏的，不容易咳出来。' },
        { q: '口咽感觉怎么样？', a: '口干咽干，喝口水能好一点，过会儿又干。' },
        { q: '发热、怕冷吗？', a: '不发热，也不太怕冷。' },
        { q: '夜里出汗吗？', a: '夜里不出汗，就是干咳得睡不踏实。' },
      ],
      pulse: ['脉细略数'],
    },
    correct: { syndrome: '肺胃阴伤', method: '清养肺胃、润燥生津', formula: 'shashenmaidongtang' },
    decoys: ['风热犯肺', '痰湿蕴肺', '肾阴亏虚'],
    methodDecoys: ['疏风清热、宣肺止咳', '燥湿化痰、理气和中', '滋补肾阴'],
  },
  {
    id: 'case18',
    disease: "喘证",
    name: '外寒里饮案',
    patient: { name: '蒋先生', age: 55, gender: '男' },
    chief: '怕冷发热不出汗，咳喘厉害，吐的痰又白又稀像泡沫。',
    tongue: 'images/real/pale-slippery-scalloped-1.jpg',
    fourDiagnosis: {
      look: ['舌苔白滑', '面色晦暗，形寒'],
      smell: ['咳声重浊，痰多而稀'],
      ask: [
        { q: '哪里不舒服？', a: '怕冷，还有点发热，身上不出汗，冷得厉害。' },
        { q: '咳嗽、气喘怎么样？', a: '咳得厉害，还喘，晚上躺下更喘，坐着稍好。' },
        { q: '痰是什么样的？', a: '痰很多，又白又稀，像泡沫一样，咳出来一大口。' },
        { q: '口里干不干？想喝水吗？', a: '口不渴，不想喝水。' },
        { q: '有这种情况多久了？', a: '一到天冷就容易犯，一受凉就咳喘。' },
      ],
      pulse: ['脉浮紧'],
    },
    correct: { syndrome: '外寒里饮', method: '解表散寒、温肺化饮', formula: 'xiaojinglongtang' },
    decoys: ['风寒束表', '痰湿蕴肺', '肺热壅盛'],
    methodDecoys: ['辛温解表', '燥湿化痰、理气和中', '辛凉宣泄、清肺平喘'],
  },
[
  {
    "id": "case19",
    "disease": "痞满",
    "name": "寒热错杂案",
    "patient": {
      "name": "温先生",
      "age": 42,
      "gender": "男"
    },
    "chief": "心窝这里堵得慌，又胀又闷，一吃生冷就不舒服，还恶心。",
    "tongue": "images/real/healthy-5.jpg",
    "fourDiagnosis": {
      "look": [
        "舌淡红，苔薄白或微黄"
      ],
      "smell": [
        "语声不扬，口气略浊"
      ],
      "ask": [
        {
          "q": "心窝这块觉得怎么样？",
          "a": "心窝堵得慌，又胀又闷，上不来下不去。"
        },
        {
          "q": "吃生冷、油腻会加重吗？",
          "a": "吃生冷就胀得更厉害，油腻也不舒服。"
        },
        {
          "q": "有没有恶心、呕吐？",
          "a": "有时候恶心，想呕，呕不上来。"
        },
        {
          "q": "大便怎么样？",
          "a": "大便不成形，时干时稀。"
        },
        {
          "q": "这样多久了？",
          "a": "有小半年了，时好时坏。"
        }
      ],
      "pulse": [
        "脉弦"
      ]
    },
    "correct": {
      "syndrome": "寒热错杂",
      "method": "寒热平调、和胃消痞",
      "formula": "banxiaxiexintang"
    },
    "decoys": [
      "脾胃气虚",
      "肝郁脾虚",
      "痰湿蕴肺"
    ],
    "methodDecoys": [
      "益气健脾",
      "疏肝解郁、健脾养血",
      "燥湿化痰、理气和中"
    ]
  },
  {
    "id": "case20",
    "disease": "郁证",
    "name": "肝郁化火案",
    "patient": {
      "name": "何女士",
      "age": 33,
      "gender": "女"
    },
    "chief": "心里烦躁，容易发火，胸胁胀痛，口苦，月经提前。",
    "tongue": "images/real/yellow-greasy-3.jpg",
    "fourDiagnosis": {
      "look": [
        "舌红，苔薄黄"
      ],
      "smell": [
        "语声偏急，口气偏热"
      ],
      "ask": [
        {
          "q": "最近心情怎么样？",
          "a": "心里烦躁，容易发火，看什么都不顺眼。"
        },
        {
          "q": "胸胁部有没有不舒服？",
          "a": "两边肋下胀痛，一生气就加重。"
        },
        {
          "q": "口里觉得怎么样？",
          "a": "嘴里发苦，口干，想喝凉的。"
        },
        {
          "q": "月经怎么样？",
          "a": "月经提前，量偏多，颜色偏红。"
        },
        {
          "q": "睡眠怎么样？",
          "a": "睡不好，容易醒。"
        }
      ],
      "pulse": [
        "脉弦数"
      ]
    },
    "correct": {
      "syndrome": "肝郁化火",
      "method": "疏肝解郁、清热凉血",
      "formula": "danzhixiaoyaosan"
    },
    "decoys": [
      "肝郁脾虚",
      "肝阳上亢",
      "肝郁血虚"
    ],
    "methodDecoys": [
      "疏肝解郁、健脾养血",
      "平肝潜阳、滋补肝肾",
      "疏肝解郁、养血调经"
    ]
  },
  {
    "id": "case21",
    "disease": "眩晕",
    "name": "中气下陷案",
    "patient": {
      "name": "陈阿婆",
      "age": 68,
      "gender": "女"
    },
    "chief": "总觉得累，肚子坠胀，久泻不止，说话声音低，好像提不上气。",
    "tongue": "images/real/scalloped-1.jpg",
    "fourDiagnosis": {
      "look": [
        "舌淡胖，苔白"
      ],
      "smell": [
        "语声低弱，气短"
      ],
      "ask": [
        {
          "q": "哪里不舒服？",
          "a": "总觉得累，没力气，肚子坠胀，大便也总不好。"
        },
        {
          "q": "有没有脱肛或者子宫脱垂？",
          "a": "之前有过脱肛，蹲下起来就往下坠。"
        },
        {
          "q": "说话、气短怎么样？",
          "a": "说话声音低，气提不上，老想躺着。"
        },
        {
          "q": "胃口怎么样？",
          "a": "胃口一般，吃不多，吃凉的就拉肚子。"
        },
        {
          "q": "这样多久了？",
          "a": "有两年多了，劳累后更重。"
        }
      ],
      "pulse": [
        "脉虚"
      ]
    },
    "correct": {
      "syndrome": "中气下陷",
      "method": "补中益气、升阳举陷",
      "formula": "buzhongyiqitan"
    },
    "decoys": [
      "脾胃气虚",
      "卫表不固",
      "肾阴亏虚"
    ],
    "methodDecoys": [
      "益气健脾",
      "益气固表止汗",
      "滋补肾阴"
    ]
  },
  {
    "id": "case22",
    "disease": "泄泻",
    "name": "寒湿困脾案",
    "patient": {
      "name": "老赵",
      "age": 50,
      "gender": "男"
    },
    "chief": "肚子胀，不想吃饭，身上困重，大便溏，嘴里发黏。",
    "tongue": "images/real/greasy-white-2.jpg",
    "fourDiagnosis": {
      "look": [
        "舌淡胖，苔白腻"
      ],
      "smell": [
        "语声重浊，口气黏腻"
      ],
      "ask": [
        {
          "q": "哪里不舒服？",
          "a": "肚子胀，吃不下饭，身上沉，没劲。"
        },
        {
          "q": "身上有没有发沉、发重的感觉？",
          "a": "身上发沉，像裹着湿布，不想动。"
        },
        {
          "q": "大便怎么样？",
          "a": "大便稀稀的，不成形，还粘马桶。"
        },
        {
          "q": "口里感觉怎么样？",
          "a": "嘴里发黏，不清爽，不太想喝水。"
        },
        {
          "q": "胃口怎么样？",
          "a": "没胃口，吃啥都不香。"
        }
      ],
      "pulse": [
        "脉濡缓"
      ]
    },
    "correct": {
      "syndrome": "寒湿困脾",
      "method": "燥湿运脾、行气和胃",
      "formula": "pingwusan"
    },
    "decoys": [
      "脾胃气虚",
      "痰湿蕴肺",
      "肝郁脾虚"
    ],
    "methodDecoys": [
      "益气健脾",
      "燥湿化痰、理气和中",
      "疏肝解郁、健脾养血"
    ]
  },
  {
    "id": "case23",
    "disease": "胃脘痛",
    "name": "食滞胃脘案",
    "patient": {
      "name": "小孙",
      "age": 22,
      "gender": "男"
    },
    "chief": "吃多了不消化，胃胀，嗳气有酸腐味，不想吃饭。",
    "tongue": "images/real/yellow-greasy-2.jpg",
    "fourDiagnosis": {
      "look": [
        "舌红，苔厚腻"
      ],
      "smell": [
        "嗳气酸腐，口气浊"
      ],
      "ask": [
        {
          "q": "怎么不舒服的？",
          "a": "前两天吃多了，胃里胀，一直不消化。"
        },
        {
          "q": "有没有嗳气、打嗝？",
          "a": "老打嗝，反上来的气有股酸腐味。"
        },
        {
          "q": "胃口怎么样？",
          "a": "不想吃饭，看见饭就饱。"
        },
        {
          "q": "大便怎么样？",
          "a": "大便酸臭，不太成形，或者偏干。"
        },
        {
          "q": "肚子痛不痛？",
          "a": "胃部胀痛，按着更难受。"
        }
      ],
      "pulse": [
        "脉滑"
      ]
    },
    "correct": {
      "syndrome": "食滞胃脘",
      "method": "消食和胃、理气化滞",
      "formula": "baohewan"
    },
    "decoys": [
      "脾胃气虚",
      "寒湿困脾",
      "痰湿蕴肺"
    ],
    "methodDecoys": [
      "益气健脾",
      "燥湿运脾、行气和胃",
      "燥湿化痰、理气和中"
    ]
  },
  {
    "id": "case24",
    "disease": "血瘀",
    "name": "气滞血瘀案",
    "patient": {
      "name": "林女士",
      "age": 46,
      "gender": "女"
    },
    "chief": "胸口刺痛，位置固定，晚上更明显，皮肤有青筋，碰一下就起瘀青。",
    "tongue": "images/real/purple-1.jpg",
    "fourDiagnosis": {
      "look": [
        "舌暗紫，或有瘀斑瘀点"
      ],
      "smell": [
        "语声偏沉"
      ],
      "ask": [
        {
          "q": "哪里不舒服？",
          "a": "胸口刺痛，位置不固定，疼起来像针扎。"
        },
        {
          "q": "疼痛什么时候加重？",
          "a": "晚上、受凉或者生气的时候更疼。"
        },
        {
          "q": "有没有皮肤青筋、瘀斑？",
          "a": "身上有几处青筋，磕碰一下就起瘀青。"
        },
        {
          "q": "月经怎么样？",
          "a": "月经有血块，颜色发暗，小肚子还疼。"
        },
        {
          "q": "这样多久了？",
          "a": "两三个月了，一直这样。"
        }
      ],
      "pulse": [
        "脉涩"
      ]
    },
    "correct": {
      "syndrome": "气滞血瘀",
      "method": "活血化瘀、行气止痛",
      "formula": "xuefuzuyutang"
    },
    "decoys": [
      "营血虚滞",
      "肝郁血虚",
      "肝郁化火"
    ],
    "methodDecoys": [
      "补血调血",
      "疏肝解郁、养血调经",
      "疏肝解郁、清热凉血"
    ]
  },
  {
    "id": "case25",
    "disease": "水肿",
    "name": "水湿内停案",
    "patient": {
      "name": "小吴",
      "age": 29,
      "gender": "男"
    },
    "chief": "全身浮肿，小便少，肚子胀，不想喝水，头也重。",
    "tongue": "images/real/pale-slippery-scalloped-1.jpg",
    "fourDiagnosis": {
      "look": [
        "舌淡胖，苔白滑"
      ],
      "smell": [
        "语声重浊"
      ],
      "ask": [
        {
          "q": "哪里不舒服？",
          "a": "全身有点肿，小便少，肚子胀。"
        },
        {
          "q": "喝水多吗？口渴吗？",
          "a": "不想喝水，喝一点就觉得胀。"
        },
        {
          "q": "头重不重？",
          "a": "头重，像裹着东西，不清爽。"
        },
        {
          "q": "小便怎么样？",
          "a": "小便少，颜色偏清。"
        },
        {
          "q": "这样多久了？",
          "a": "这几天明显，之前偶尔也肿。"
        }
      ],
      "pulse": [
        "脉沉"
      ]
    },
    "correct": {
      "syndrome": "水湿内停",
      "method": "利水渗湿、温阳化气",
      "formula": "wulingsan"
    },
    "decoys": [
      "寒湿困脾",
      "阳虚水泛",
      "痰湿蕴肺"
    ],
    "methodDecoys": [
      "燥湿运脾、行气和胃",
      "温阳利水",
      "燥湿化痰、理气和中"
    ]
  },
  {
    "id": "case26",
    "disease": "水肿",
    "name": "阳虚水泛案",
    "patient": {
      "name": "老郑",
      "age": 62,
      "gender": "男"
    },
    "chief": "畏寒怕冷，四肢发凉，全身浮肿，小便清长，腰膝冷痛。",
    "tongue": "images/real/scalloped-1.jpg",
    "fourDiagnosis": {
      "look": [
        "舌淡胖，苔白滑"
      ],
      "smell": [
        "语声低弱，气短"
      ],
      "ask": [
        {
          "q": "哪里不舒服？",
          "a": "怕冷，手脚冰凉，腰膝也冷，全身发肿。"
        },
        {
          "q": "小便怎么样？",
          "a": "小便清长，量多，颜色很淡。"
        },
        {
          "q": "有没有心慌、气短？",
          "a": "心里发慌，气不够用，动一动就喘。"
        },
        {
          "q": "吃东西怎么样？",
          "a": "胃口一般，吃凉的就不舒服。"
        },
        {
          "q": "这样多久了？",
          "a": "有一年多了，天冷更明显。"
        }
      ],
      "pulse": [
        "脉沉细"
      ]
    },
    "correct": {
      "syndrome": "阳虚水泛",
      "method": "温阳利水",
      "formula": "zhenwutang"
    },
    "decoys": [
      "水湿内停",
      "脾胃气虚",
      "肾阴亏虚"
    ],
    "methodDecoys": [
      "利水渗湿、温阳化气",
      "益气健脾",
      "滋补肾阴"
    ]
  },
  {
    "id": "case27",
    "disease": "胃火",
    "name": "胃火炽盛案",
    "patient": {
      "name": "小周",
      "age": 27,
      "gender": "男"
    },
    "chief": "牙痛得厉害，牙龈红肿出血，口臭，口渴，大便干。",
    "tongue": "images/real/yellow-greasy-1.jpg",
    "fourDiagnosis": {
      "look": [
        "舌红，苔黄"
      ],
      "smell": [
        "口气臭秽"
      ],
      "ask": [
        {
          "q": "哪里不舒服？",
          "a": "牙痛得厉害，牙龈红肿，还出血。"
        },
        {
          "q": "口渴吗？想喝冷的还是热的？",
          "a": "口渴，想喝凉的。"
        },
        {
          "q": "口臭有没有？",
          "a": "有口臭，自己也能闻到。"
        },
        {
          "q": "大便怎么样？",
          "a": "大便干结，好几天才解一次。"
        },
        {
          "q": "有没有头痛？",
          "a": "牙痛牵扯到头，头也痛。"
        }
      ],
      "pulse": [
        "脉滑数"
      ]
    },
    "correct": {
      "syndrome": "胃火炽盛",
      "method": "清胃泻火、凉血止痛",
      "formula": "qingweisan"
    },
    "decoys": [
      "心火上炎",
      "三焦火毒",
      "风热上攻"
    ],
    "methodDecoys": [
      "清心养阴、利水通淋",
      "泻火解毒",
      "辛凉解表、解毒利咽"
    ]
  },
  {
    "id": "case28",
    "disease": "口疮",
    "name": "心火上炎案",
    "patient": {
      "name": "小何",
      "age": 24,
      "gender": "女"
    },
    "chief": "心烦失眠，口舌生疮，小便短赤，舌尖红，烧得慌。",
    "tongue": "images/real/red-tip-yellow-1.jpg",
    "fourDiagnosis": {
      "look": [
        "舌尖红赤，苔薄黄"
      ],
      "smell": [
        "语声偏急，口气微热"
      ],
      "ask": [
        {
          "q": "哪里不舒服？",
          "a": "心烦，晚上睡不着，心里烧得慌。"
        },
        {
          "q": "口舌怎么样？",
          "a": "嘴里、舌头上长疮，疼，吃饭也疼。"
        },
        {
          "q": "小便怎么样？",
          "a": "小便又短又黄，尿的时候还有点不舒服。"
        },
        {
          "q": "口渴吗？",
          "a": "口渴，想喝凉的。"
        },
        {
          "q": "有没有心烦、失眠？",
          "a": "心烦，睡不着，多梦。"
        }
      ],
      "pulse": [
        "脉数"
      ]
    },
    "correct": {
      "syndrome": "心火上炎",
      "method": "清心养阴、利水通淋",
      "formula": "daodisan"
    },
    "decoys": [
      "胃火炽盛",
      "三焦火毒",
      "肺胃阴伤"
    ],
    "methodDecoys": [
      "清胃泻火、凉血止痛",
      "泻火解毒",
      "清养肺胃、润燥生津"
    ]
  }
],
[
  {
    id: 'case29',
    disease: "咳嗽",
    name: '脾虚痰湿案',
    patient: { name: '陈女士', age: 45, gender: '女' },
    chief: '吃不下饭，肚子胀，痰多色白，大便不成形，身上没劲。',
    tongue: 'images/real/greasy-white-1.jpg',
    fourDiagnosis: {
      look: ['舌质淡胖，苔白腻', '面色萎黄，形体偏胖'],
      smell: ['语声偏低，痰声漉漉'],
      ask: [
        { q: '哪里不舒服？', a: '总觉得身上没劲，吃饭没胃口，肚子还发胀。' },
        { q: '吃饭怎么样？', a: '吃不了多少，吃一点就肚子胀，还容易拉肚子。' },
        { q: '痰多不多？', a: '痰多，是白色的，黏糊糊的，早上起来尤其多。' },
        { q: '大便怎么样？', a: '大便稀软，不成形，一天两三次。' },
        { q: '身上有力气吗？', a: '没什么力气，一动就累，说话也没精神。' },
      ],
      pulse: ['脉虚弱'],
    },
    correct: { syndrome: '脾虚痰湿', method: '益气健脾、燥湿化痰', formula: 'liujunzitang' },
    decoys: ['痰湿蕴肺', '脾胃气虚', '寒湿困脾'],
    methodDecoys: ['燥湿化痰、理气和中', '益气健脾', '温中散寒、燥湿健脾'],
  },
  {
    id: 'case30',
    disease: "虚劳",
    name: '心脾两虚案',
    patient: { name: '李女士', age: 38, gender: '女' },
    chief: '心慌，睡不着，梦多，吃不下饭，脸色发黄，老觉得累。',
    tongue: 'images/real/pale-1.jpg',
    fourDiagnosis: {
      look: ['面色萎黄，舌质淡，苔薄白', '神情疲惫'],
      smell: ['语声低微，气短懒言'],
      ask: [
        { q: '哪里不舒服？', a: '心里发慌，晚上睡不好，白天一点力气也没有。' },
        { q: '睡眠怎么样？', a: '难入睡，睡着了也老做梦，容易醒，醒了就睡不着。' },
        { q: '吃饭怎么样？', a: '胃口差，吃不下多少，吃一点就胀。' },
        { q: '大便怎么样？', a: '大便稀，不成形，一天一两次。' },
        { q: '平时容易累吗？', a: '容易累，走几步就气短，说话也没力气。' },
      ],
      pulse: ['脉细弱'],
    },
    correct: { syndrome: '心脾两虚', method: '益气补血、健脾养心', formula: 'guipitang' },
    decoys: ['脾胃气虚', '肝血不足', '阴虚火旺'],
    methodDecoys: ['益气健脾', '养血安神、清热除烦', '滋阴降火'],
  },
  {
    id: 'case31',
    disease: "虚劳",
    name: '肝血不足案',
    patient: { name: '周女士', age: 29, gender: '女' },
    chief: '失眠多梦，心慌，头有时发晕，眼睛发干，总觉得累。',
    tongue: 'images/real/normal-2.jpg',
    fourDiagnosis: {
      look: ['舌淡红，苔薄白', '面色少华，目睛干涩'],
      smell: ['语声尚平，气息略弱'],
      ask: [
        { q: '哪里不舒服？', a: '晚上睡不着，梦特别多，白天头也晕乎乎的。' },
        { q: '睡眠怎么样？', a: '入睡难，睡了也容易惊醒，一晚上老是做梦。' },
        { q: '心慌吗？', a: '有时候心慌，静下来的时候更明显。' },
        { q: '眼睛、口里感觉怎么样？', a: '眼睛发干，口也干，夜里尤其明显。' },
        { q: '月经怎么样？', a: '月经量少，颜色淡，来得也不太准。' },
      ],
      pulse: ['脉弦细'],
    },
    correct: { syndrome: '肝血不足', method: '养血安神、清热除烦', formula: 'suanzaorentang' },
    decoys: ['心脾两虚', '心火上炎', '阴虚火旺'],
    methodDecoys: ['益气补血、健脾养心', '清心养阴、利水通淋', '滋阴降火'],
  },
  {
    id: 'case32',
    disease: "梅核气",
    name: '痰气郁结案',
    patient: { name: '王女士', age: 41, gender: '女' },
    chief: '嗓子里老觉得有东西堵着，咽不下去也吐不出来，心情不好时更厉害。',
    tongue: 'images/real/greasy-white-2.jpg',
    fourDiagnosis: {
      look: ['舌淡红，苔白腻', '咽喉部未见明显红肿'],
      smell: ['语声尚清，时时叹气'],
      ask: [
        { q: '哪里不舒服？', a: '嗓子里像堵了个东西，咽不下去也吐不出来。' },
        { q: '吃东西、咽口水有影响吗？', a: '吞咽还顺畅，吃东西不碍事。' },
        { q: '心情怎么样？', a: '心里闷，爱叹气，心情不好的时候这嗓子就更堵。' },
        { q: '胸口、胁下闷不闷？', a: '胸闷，两肋下也有点胀。' },
        { q: '有没有痰？恶心吗？', a: '痰不多，有时候觉得恶心，想吐又吐不出来。' },
      ],
      pulse: ['脉弦滑'],
    },
    correct: { syndrome: '痰气郁结', method: '行气散结、降逆化痰', formula: 'banxiahoupotang' },
    decoys: ['肝郁脾虚', '痰湿蕴肺', '寒湿困脾'],
    methodDecoys: ['疏肝解郁、健脾养血', '燥湿化痰、理气和中', '温中散寒、燥湿健脾'],
  },
  {
    id: 'case33',
    disease: "郁证",
    name: '六郁证案',
    patient: { name: '孙先生', age: 39, gender: '男' },
    chief: '胸口肚子发闷发胀，爱叹气，反酸水，吃不下饭，睡不好。',
    tongue: 'images/real/yellow-thin-1.jpg',
    fourDiagnosis: {
      look: ['舌质偏红，苔薄黄微腻', '面色晦暗，神情郁闷'],
      smell: ['时作嗳气，口气略重'],
      ask: [
        { q: '哪里不舒服？', a: '胸口闷，肚子也胀，吃下去的东西好像不消化。' },
        { q: '心情怎么样？', a: '心里堵得慌，爱叹气，脾气也大。' },
        { q: '吃饭怎么样？', a: '吃不下，吃一点就堵得慌，还老反酸、嗳气。' },
        { q: '大便怎么样？', a: '大便不畅快，有时候干，有时候黏。' },
        { q: '口苦吗？嘴里口味怎么样？', a: '嘴里发苦，有时候觉得发黏。' },
      ],
      pulse: ['脉弦'],
    },
    correct: { syndrome: '六郁证', method: '行气解郁', formula: 'yuejumowan' },
    decoys: ['肝郁脾虚', '食滞胃脘', '肝郁化火'],
    methodDecoys: ['疏肝解郁、健脾养血', '消食和胃', '疏肝解郁、清肝泻火'],
  },
  {
    id: 'case34',
    disease: "胃火",
    name: '胃热阴虚案',
    patient: { name: '赵先生', age: 50, gender: '男' },
    chief: '牙疼，牙龈出血，头也疼，脸上发热，老想喝水。',
    tongue: 'images/real/yellow-thin-1.jpg',
    fourDiagnosis: {
      look: ['舌红，苔黄而干', '面颊发红，牙龈微肿'],
      smell: ['口气偏重，语声有力'],
      ask: [
        { q: '哪里不舒服？', a: '牙疼好几天了，牙龈还出血，头也隐隐作痛。' },
        { q: '口渴吗？想喝什么？', a: '口渴得厉害，老想喝凉水。' },
        { q: '牙疼得厉害吗？', a: '牙疼，特别是下面的大牙，咬东西也疼，牙齿还有点松动。' },
        { q: '身上热不热？', a: '脸上烘热，心里也烦，一阵一阵地发热。' },
        { q: '大便怎么样？', a: '大便有点干，不太通畅。' },
      ],
      pulse: ['脉细数'],
    },
    correct: { syndrome: '胃热阴虚', method: '清胃热、滋肾阴', formula: 'yunvjian' },
    decoys: ['胃火炽盛', '肾阴亏虚', '阴虚火旺'],
    methodDecoys: ['清胃泻火、凉血止痛', '滋补肾阴', '滋阴降火'],
  },
  {
    id: 'case35',
    disease: "虚劳",
    name: '气阴两伤案',
    patient: { name: '何女士', age: 33, gender: '女' },
    chief: '发烧刚退，一身汗，没力气，气短，口渴，心里发慌。',
    tongue: 'images/real/atrophic-1.jpg',
    fourDiagnosis: {
      look: ['舌干红，少苔', '形体偏瘦，精神倦怠'],
      smell: ['语声低微，气短息弱'],
      ask: [
        { q: '哪里不舒服？', a: '前几天发烧出了很多汗，现在人软得很，气也短。' },
        { q: '出汗多吗？', a: '汗多，稍微一动就出汗，身上黏黏的。' },
        { q: '口渴吗？', a: '口渴，嘴里发干，想喝水。' },
        { q: '身上有力气吗？', a: '没力气，腿发软，走几步就喘。' },
        { q: '心慌吗？', a: '心慌，心跳得快，有时候还头晕。' },
      ],
      pulse: ['脉虚数'],
    },
    correct: { syndrome: '气阴两伤', method: '益气生津、敛阴止汗', formula: 'shengmaisan' },
    decoys: ['肺胃阴伤', '卫表不固', '心脾两虚'],
    methodDecoys: ['清养肺胃、润燥生津', '益气固表止汗', '益气补血、健脾养心'],
  },
  {
    id: 'case36',
    disease: "虚脱",
    name: '心肾阳衰案',
    patient: { name: '钱老伯', age: 72, gender: '男' },
    chief: '手脚冰凉，怕冷，拉肚子很厉害，人没精神，总想睡。',
    tongue: 'images/real/pale-slippery-scalloped-1.jpg',
    fourDiagnosis: {
      look: ['舌淡，苔白滑', '面色苍白，精神萎靡'],
      smell: ['语声低微，气息微弱'],
      ask: [
        { q: '哪里不舒服？', a: '浑身发冷，手脚冰凉，一点力气都没有。' },
        { q: '怕冷吗？手脚凉不凉？', a: '怕冷得厉害，手脚冰凉到肘膝，盖着被子也不暖和。' },
        { q: '大便怎么样？', a: '拉肚子，拉的都是没消化的东西，一天好几回。' },
        { q: '想喝水吗？', a: '不渴，也不想喝水。' },
        { q: '精神怎么样？', a: '没精神，老想睡，叫他好几声才答应。' },
      ],
      pulse: ['脉微细'],
    },
    correct: { syndrome: '心肾阳衰', method: '回阳救逆', formula: 'sinitang' },
    decoys: ['肾阳不足', '阳虚水泛', '肾阴亏虚'],
    methodDecoys: ['温补肾阳', '温阳利水', '滋补肾阴'],
  },
  {
    id: 'case37',
    disease: "痹证",
    name: '气虚血痹案',
    patient: { name: '吴阿婆', age: 66, gender: '女' },
    chief: '手脚发麻，像有蚂蚁爬，怕凉，一遇冷就更厉害，身上没劲。',
    tongue: 'images/real/pale-1.jpg',
    fourDiagnosis: {
      look: ['舌淡，苔薄白', '面色少华，肌肤不荣'],
      smell: ['语声低弱，气息不足'],
      ask: [
        { q: '哪里不舒服？', a: '两只手和脚发麻，像蚂蚁在爬，还有点酸。' },
        { q: '什么时候麻得厉害？', a: '天一冷就麻得厉害，暖和点能好一些。' },
        { q: '身上有力气吗？', a: '没什么力气，稍微干点活就出汗、气短。' },
        { q: '疼不疼？', a: '不太疼，就是麻，有时候觉得皮肤木木的。' },
        { q: '平时容易累吗？容易出汗、感冒吗？', a: '容易累，稍微干点活就出汗，还老感冒，一吹风就打喷嚏、流鼻涕。' },
      ],
      pulse: ['脉微涩而紧'],
    },
    correct: { syndrome: '气虚血痹', method: '益气温经、和血通痹', formula: 'huangqiguizhiwuwutang' },
    decoys: ['卫表不固', '血虚血瘀', '风寒束表'],
    methodDecoys: ['益气固表止汗', '养血活血', '辛温解表'],
  },
  {
    id: 'case38',
    disease: "痢疾",
    name: '湿热下利案',
    patient: { name: '郑先生', age: 35, gender: '男' },
    chief: '拉肚子，肚子疼，发烧，肛门有灼热感，大便很臭。',
    tongue: 'images/real/yellow-greasy-1.jpg',
    fourDiagnosis: {
      look: ['舌红，苔黄腻', '面色微赤，口唇偏干'],
      smell: ['大便臭秽，口气偏热'],
      ask: [
        { q: '哪里不舒服？', a: '拉肚子，肚子里一阵一阵地绞痛，还发烧。' },
        { q: '大便怎么样？', a: '大便很急，拉出来黄褐色的稀水，又臭又烫，肛门火辣辣的。' },
        { q: '发烧吗？怕冷吗？', a: '发烧，有点怕风，身上出汗不多。' },
        { q: '口渴吗？', a: '口干口渴，喝水也不解渴。' },
        { q: '小便怎么样？', a: '小便短少，颜色发黄。' },
      ],
      pulse: ['脉数'],
    },
    correct: { syndrome: '湿热下利', method: '解表清里', formula: 'gegenqinliantang' },
    decoys: ['寒湿困脾', '少阳证', '阴虚火旺'],
    methodDecoys: ['温中散寒、燥湿健脾', '和解少阳', '滋阴降火'],
  },
  {
    id: 'case39',
    disease: "泄泻",
    name: '肝脾不和案',
    patient: { name: '冯女士', age: 31, gender: '女' },
    chief: '一着急就肚子疼，疼完就拉肚子，拉完就不疼了。',
    tongue: 'images/real/pale-1.jpg',
    fourDiagnosis: {
      look: ['舌淡红，苔薄白', '面色略黄，情绪紧张'],
      smell: ['语声尚平，时而叹气'],
      ask: [
        { q: '哪里不舒服？', a: '肚子一阵一阵地疼，一疼就拉肚子。' },
        { q: '大便怎么样？', a: '大便稀，一天两三次，拉完肚子就不那么疼了。' },
        { q: '什么时候容易发作？', a: '心里着急、生气或者紧张的时候，肚子疼和拉肚子就找上门。' },
        { q: '心情怎么样？', a: '最近压力大，爱叹气，两肋也有点胀。' },
        { q: '吃饭怎么样？', a: '胃口一般，吃多了容易胀。' },
      ],
      pulse: ['脉弦缓'],
    },
    correct: { syndrome: '肝脾不和', method: '补脾柔肝、祛湿止泻', formula: 'tongxieyaofang' },
    decoys: ['肝郁脾虚', '湿热下利', '寒湿困脾'],
    methodDecoys: ['疏肝解郁、健脾养血', '解表清里', '温中散寒、燥湿健脾'],
  },
  {
    id: 'case40',
    disease: "血瘀",
    name: '血虚血瘀案',
    patient: { name: '蒋女士', age: 34, gender: '女' },
    chief: '月经推后，量少，颜色发暗有血块，来的时候小肚子疼。',
    tongue: 'images/real/purple-1.jpg',
    fourDiagnosis: {
      look: ['舌质紫暗，有瘀点瘀斑，苔薄白', '面色萎黄少华'],
      smell: ['语声尚平，经血有块'],
      ask: [
        { q: '哪里不舒服？', a: '来月经时小肚子疼，月经推后，量也不多。' },
        { q: '月经怎么样？', a: '月经颜色发暗，有血块，量少，来得也不准。' },
        { q: '疼得厉害吗？', a: '小肚子刺痛，血块下来以后能好一点。' },
        { q: '脸色、睡眠怎么样？', a: '脸色发黄，晚上睡觉不太好，老做梦。' },
        { q: '身上还有哪里不舒服？', a: '有时候头晕，心也慌，手脚有点发麻。' },
      ],
      pulse: ['脉细涩'],
    },
    correct: { syndrome: '血虚血瘀', method: '养血活血', formula: 'taohongsiwutang' },
    decoys: ['营血虚滞', '气滞血瘀', '肝郁血虚'],
    methodDecoys: ['补血调血', '活血化瘀、行气止痛', '疏肝养血健脾'],
  },
  {
    id: 'case41',
    disease: "虚劳",
    name: '阴虚火旺案',
    patient: { name: '沈先生', age: 44, gender: '男' },
    chief: '腰酸，晚上出汗，手心脚心热，耳鸣，嘴里发干。',
    tongue: 'images/real/atrophic-2.jpg',
    fourDiagnosis: {
      look: ['舌红少苔', '两颧潮红，形体偏瘦'],
      smell: ['语声偏低，气息略促'],
      ask: [
        { q: '哪里不舒服？', a: '腰酸腿软，晚上出汗，耳朵里嗡嗡响。' },
        { q: '夜里出汗吗？', a: '夜里睡着了出汗，醒来汗就止了，后背黏湿。' },
        { q: '手心脚心热不热？', a: '手心脚心发热，心里烦躁，下午脸上烘热。' },
        { q: '口干吗？想喝水吗？', a: '口干咽燥，喝水不解渴，小便颜色偏黄。' },
        { q: '睡眠怎么样？', a: '睡不好，老做梦，有时还遗精。' },
      ],
      pulse: ['脉细数'],
    },
    correct: { syndrome: '阴虚火旺', method: '滋阴降火', formula: 'zhibaidihuangwan' },
    decoys: ['肾阴亏虚', '肝阳上亢', '胃热阴虚'],
    methodDecoys: ['滋补肾阴', '平肝潜阳', '清胃热、滋肾阴'],
  },
  {
    id: 'case42',
    disease: "虚劳",
    name: '肾阳不足案',
    patient: { name: '韩先生', age: 57, gender: '男' },
    chief: '腰和膝盖冷痛酸软，怕冷，尿多，尤其是晚上要起夜好几次。',
    tongue: 'images/real/scalloped-1.jpg',
    fourDiagnosis: {
      look: ['舌淡胖，有齿痕，苔薄白', '面色苍白，精神不振'],
      smell: ['语声低微，气息不足'],
      ask: [
        { q: '哪里不舒服？', a: '腰膝酸软，怕冷，腰那儿总觉得凉。' },
        { q: '怕冷吗？手脚凉不凉？', a: '怕冷，手脚冰凉，冬天更难熬。' },
        { q: '小便怎么样？', a: '小便次数多，晚上要起来三四次，尿色清。' },
        { q: '身上肿不肿？', a: '两条腿有点肿，按下去一个坑。' },
        { q: '睡觉、精神怎么样？', a: '晚上睡不好，白天没精神，老想躺着。' },
      ],
      pulse: ['脉沉细，尺部无力'],
    },
    correct: { syndrome: '肾阳不足', method: '温补肾阳', formula: 'jinguishenqiwan' },
    decoys: ['肾阴亏虚', '阳虚水泛', '心肾阳衰'],
    methodDecoys: ['滋补肾阴', '温阳利水', '回阳救逆'],
  },
  {
    id: 'case43',
    disease: "眩晕",
    name: '风痰上扰案',
    patient: { name: '许女士', age: 48, gender: '女' },
    chief: '头晕得厉害，感觉天旋地转，恶心，痰多，胸口闷。',
    tongue: 'images/real/greasy-white-2.jpg',
    fourDiagnosis: {
      look: ['舌淡红，苔白腻', '体态偏胖，闭目不愿睁眼'],
      smell: ['语声略浊，时作恶心'],
      ask: [
        { q: '哪里不舒服？', a: '头晕得厉害，感觉天旋地转，一睁眼就晕。' },
        { q: '恶心想吐吗？', a: '恶心，想吐，吐出来都是黏液痰水。' },
        { q: '痰多不多？', a: '痰多，白色的，总觉得嗓子里黏糊糊的。' },
        { q: '胸口闷不闷？', a: '胸口发闷，吃不下饭。' },
        { q: '耳朵响不响？', a: '耳朵里有时候嗡嗡响，头沉沉的。' },
      ],
      pulse: ['脉弦滑'],
    },
    correct: { syndrome: '风痰上扰', method: '化痰息风、健脾和胃', formula: 'banxiabaizhutianmatang' },
    decoys: ['肝阳上亢', '痰湿蕴肺', '脾虚痰湿'],
    methodDecoys: ['平肝潜阳', '燥湿化痰、理气和中', '益气健脾、燥湿化痰'],
  },
  {
    id: 'case44',
    disease: "头痛",
    name: '风邪头痛案',
    patient: { name: '林先生', age: 28, gender: '男' },
    chief: '头疼，吹了风以后更疼，鼻子不通气，有点怕冷。',
    tongue: 'images/real/white-coating-1.jpg',
    fourDiagnosis: {
      look: ['舌淡红，苔薄白', '面色略白，鼻窍不利'],
      smell: ['鼻音稍重，语声尚清'],
      ask: [
        { q: '哪里不舒服？', a: '头疼，一阵一阵的，昨天吹了风以后更厉害了。' },
        { q: '头疼在哪个位置？', a: '两边太阳穴和额头都疼，有时候连后脑勺也疼。' },
        { q: '怕冷吗？', a: '有点怕风怕冷，身上不发热，也不出汗。' },
        { q: '鼻子怎么样？', a: '鼻子不通气，流清鼻涕，闻东西也不灵。' },
        { q: '身上有别的不舒服吗？', a: '脖子有点发紧，身上不疼。' },
      ],
      pulse: ['脉浮'],
    },
    correct: { syndrome: '风邪头痛', method: '疏风散寒、止痛', formula: 'chuanxiongtiaosan' },
    decoys: ['风寒束表', '肝阳上亢', '痰湿蕴肺'],
    methodDecoys: ['辛温解表', '平肝潜阳', '燥湿化痰、理气和中'],
  },
  {
    id: 'case45',
    disease: "感冒",
    name: '表寒里热案',
    patient: { name: '张先生', age: 35, gender: '男' },
    chief: '怕冷得厉害，身上却发烫，嗓子疼，咳黄痰。',
    tongue: 'images/real/yellow-thin-1.jpg',
    fourDiagnosis: {
      look: ['舌红，苔薄黄', '面色略红，咽部发红'],
      smell: ['语声重浊，痰声明显'],
      ask: [
        { q: '这次是怎么不舒服的？', a: '怕冷得厉害，身上却发烫，嗓子也疼。' },
        { q: '怕冷和发热哪个厉害？', a: '怕冷得厉害，盖了厚被子还直打哆嗦，身上却烫得明显。' },
        { q: '出汗了吗？', a: '一点汗也没出，身上干干的就是不出汗。' },
        { q: '口里干不干？想喝冷的还是热的？', a: '口干，想喝凉水，嗓子也疼。' },
        { q: '痰怎么样？', a: '咳嗽有痰，颜色发黄，黏稠，不容易咳出来。' },
      ],
      pulse: ['脉浮紧而数'],
    },
    correct: { syndrome: '表寒里热', method: '解表散寒、清肺平喘', formula: 'maxingshigantang' },
    decoys: ['风寒束表', '风热犯表', '肺热壅盛'],
    methodDecoys: ['辛温解表', '辛凉解表', '清金化痰'],
  },
  {
    id: 'case46',
    disease: "痞证",
    name: '寒热错杂案',
    patient: { name: '陈女士', age: 40, gender: '女' },
    chief: '胃里堵得慌，想吐，肚子咕咕响，还拉肚子。',
    tongue: 'images/real/greasy-yellow-white-1.jpg',
    fourDiagnosis: {
      look: ['舌苔黄白相间，边有齿痕', '面色略黄，精神尚可'],
      smell: ['语声低缓，口气略浊'],
      ask: [
        { q: '哪里不舒服？', a: '胃里堵得慌，像有东西堵着，吃不下饭。' },
        { q: '想吐吗？', a: '有时候想吐，吐出来也不痛快，吐的都是清水。' },
        { q: '肚子响不响？拉肚子吗？', a: '肚子咕咕响，还拉肚子，拉的不成形。' },
        { q: '怕冷怕热吗？', a: '怕冷，但嘴里又苦，想喝凉的。' },
        { q: '小便怎么样？', a: '小便还算正常，颜色偏黄。' },
      ],
      pulse: ['脉弦'],
    },
    correct: { syndrome: '寒热错杂', method: '寒热平调、消痞散结', formula: 'banxiaxiexintang' },
    decoys: ['脾胃气虚', '肝郁脾虚', '湿热下利'],
    methodDecoys: ['益气健脾', '疏肝健脾', '清热利湿'],
  },
  {
    id: 'case47',
    disease: "感冒",
    name: '气虚外感案',
    patient: { name: '刘先生', age: 45, gender: '男' },
    chief: '反复感冒，一吹风就鼻塞，平时爱出汗，没力气。',
    tongue: 'images/real/white-coating-1.jpg',
    fourDiagnosis: {
      look: ['舌淡，苔薄白', '面色略白，精神不振'],
      smell: ['语声低弱，鼻音重'],
      ask: [
        { q: '平时身体怎么样？', a: '平时就容易感冒，一吹风就鼻塞流涕。' },
        { q: '出汗多吗？', a: '爱出汗，稍微活动就出汗，白天也冒汗。' },
        { q: '怕风怕冷吗？', a: '怕风，吹点风就不舒服，身上不发热。' },
        { q: '乏力吗？', a: '总觉得没力气，懒洋洋的，稍微动就累。' },
        { q: '这次怎么不舒服的？', a: '这次又感冒了，鼻塞、怕风，比平时重一些。' },
      ],
      pulse: ['脉浮缓而虚'],
    },
    correct: { syndrome: '气虚外感', method: '益气固表、解表', formula: 'yupingfengsan' },
    decoys: ['风寒束表', '卫表不固', '脾胃气虚'],
    methodDecoys: ['辛温解表', '益气固表', '健脾益气'],
  },
  {
    id: 'case48',
    disease: "郁证",
    name: '肝郁化火案',
    patient: { name: '孙女士', age: 30, gender: '女' },
    chief: '心里烦，爱发脾气，两边胁肋胀，口苦，月经不准。',
    tongue: 'images/real/red-tip-yellow-1.jpg',
    fourDiagnosis: {
      look: ['舌边尖红，苔薄黄', '面色略红，眼神急躁'],
      smell: ['语声偏高，口气微热'],
      ask: [
        { q: '哪里不舒服？', a: '心里烦，爱发脾气，控制不住自己。' },
        { q: '胁肋胀不胀？', a: '两边胁肋胀，尤其生气之后更厉害。' },
        { q: '口苦吗？', a: '口苦，早上起来特别明显，嘴里发干。' },
        { q: '睡眠怎么样？', a: '睡不好，心里烦，多梦，睡不踏实。' },
        { q: '月经怎么样？', a: '月经不准，常常提前，量偏少，颜色也深。' },
      ],
      pulse: ['脉弦数'],
    },
    correct: { syndrome: '肝郁化火', method: '疏肝解郁、清热泻火', formula: 'danzhixiaoyaosan' },
    decoys: ['肝郁脾虚', '肝阳上亢', '六郁证'],
    methodDecoys: ['疏肝健脾', '平肝潜阳', '行气解郁'],
  },
  {
    id: 'case49',
    disease: "咳嗽",
    name: '痰热壅肺案',
    patient: { name: '周先生', age: 40, gender: '男' },
    chief: '咳嗽气喘，痰多色黄，胸口闷，身上发热。',
    tongue: 'images/real/yellow-greasy-1.jpg',
    fourDiagnosis: {
      look: ['舌红，苔黄腻', '面色略红，呼吸略急'],
      smell: ['咳嗽声重，痰声明显，口气热'],
      ask: [
        { q: '怎么不舒服的？', a: '咳嗽气喘，痰多，咳出来是黄痰。' },
        { q: '发热吗？怕不怕冷？', a: '身上发热，不太怕冷，也不太怕风。' },
        { q: '痰是什么颜色的？', a: '痰黄，黏稠，不容易咳出来。' },
        { q: '胸口闷吗？', a: '胸口闷，喘气不顺畅，总觉得气不够用。' },
        { q: '口里渴吗？', a: '口干，想喝凉水，喝下去舒服些。' },
      ],
      pulse: ['脉滑数'],
    },
    correct: { syndrome: '痰热壅肺', method: '清热宣肺、止咳平喘', formula: 'maxingshigantang' },
    decoys: ['风热犯肺', '肺热壅盛', '痰湿蕴肺'],
    methodDecoys: ['疏风清热', '清肺泻火', '燥湿化痰'],
  },
  {
    id: 'case50',
    disease: "泄泻",
    name: '湿热蕴肠案',
    patient: { name: '吴先生', age: 30, gender: '男' },
    chief: '拉肚子，肛门灼热，口渴，小便黄。',
    tongue: 'images/real/yellow-greasy-2.jpg',
    fourDiagnosis: {
      look: ['舌红，苔黄腻', '面色略红，精神尚可'],
      smell: ['语声略急，口气热浊'],
      ask: [
        { q: '哪里不舒服？', a: '拉肚子，一天好几次，拉的稀，肚子也不怎么疼。' },
        { q: '肛门感觉怎么样？', a: '肛门灼热，拉完之后还是烫的，不舒服。' },
        { q: '口渴吗？', a: '口渴，想喝凉水，但喝不多。' },
        { q: '小便怎么样？', a: '小便黄，量不多，颜色深。' },
        { q: '怕冷怕热吗？', a: '不怕冷，身上有点发热，不太明显。' },
      ],
      pulse: ['脉数'],
    },
    correct: { syndrome: '湿热蕴肠', method: '清热利湿、止利', formula: 'gegenqinliantang' },
    decoys: ['湿热下利', '脾虚痰湿', '肝脾不和'],
    methodDecoys: ['清热燥湿', '健脾化湿', '疏肝健脾'],
  },
  {
    id: 'case51',
    disease: "虚劳",
    name: '气阴两虚案',
    patient: { name: '郑先生', age: 50, gender: '男' },
    chief: '汗多，气短，口干，没力气，稍微活动就累。',
    tongue: 'images/real/atrophic-1.jpg',
    fourDiagnosis: {
      look: ['舌红少津，苔少', '面色略红，精神欠佳'],
      smell: ['语声低弱，气短'],
      ask: [
        { q: '哪里不舒服？', a: '汗多，稍微活动就大汗，气也短。' },
        { q: '口渴吗？', a: '口干，想喝水，但喝不多，喝了也不解渴。' },
        { q: '乏力吗？', a: '没力气，懒洋洋的，稍微动一动就累。' },
        { q: '发热吗？', a: '有点低热，下午明显，汗出之后热也不退。' },
        { q: '睡眠怎么样？', a: '睡不好，多梦，心里发慌，不踏实。' },
      ],
      pulse: ['脉虚数'],
    },
    correct: { syndrome: '气阴两虚', method: '益气养阴、敛汗生津', formula: 'shengmaisan' },
    decoys: ['气阴两伤', '心脾两虚', '肺胃阴伤'],
    methodDecoys: ['益气养阴', '补益心脾', '养阴清肺'],
  },
  {
    id: 'case52',
    disease: "胸痛",
    name: '气滞血瘀案',
    patient: { name: '何先生', age: 45, gender: '男' },
    chief: '胸口刺痛，固定一个地方疼，胁肋也胀，心里烦。',
    tongue: 'images/real/purple-1.jpg',
    fourDiagnosis: {
      look: ['舌质暗紫，有瘀点', '面色略暗，精神尚可'],
      smell: ['语声平稳，时作叹息'],
      ask: [
        { q: '哪里不舒服？', a: '胸口刺痛，疼的地方固定，不挪地方。' },
        { q: '疼多久了？', a: '疼了好几天了，时轻时重，阴天或者生气后加重。' },
        { q: '胁肋胀吗？', a: '两边胁肋胀，生气之后更明显。' },
        { q: '疼的时候心里怎么样？', a: '心里烦，爱叹气，晚上睡不踏实。' },
        { q: '口里怎么样？', a: '口里不苦，也不渴，吃东西还行。' },
      ],
      pulse: ['脉涩'],
    },
    correct: { syndrome: '气滞血瘀', method: '活血化瘀、行气止痛', formula: 'xuefuzuyutang' },
    decoys: ['血虚血瘀', '肝郁血虚', '痰气郁结'],
    methodDecoys: ['养血活血', '养血疏肝', '化痰散结'],
  },
  {
    id: 'case53',
    disease: "感冒",
    name: '风寒夹湿感冒案',
    patient: { name: '冯先生', age: 38, gender: '男' },
    chief: '淋了冷雨以后怕冷发热，头和身子都疼，胸口发闷，身上沉甸甸的。',
    tongue: 'images/real/greasy-white-2.jpg',
    fourDiagnosis: {
      look: ['面色略白，舌淡红，苔白腻', '鼻塞声重，精神尚可'],
      smell: ['说话鼻音重，流清鼻涕'],
      ask: [
        { q: '怎么不舒服？', a: '前天淋了冷雨，当晚就发冷发烧，头和身子都疼，身上沉甸甸的。' },
        { q: '怕冷还是发热厉害？出汗吗？', a: '怕冷重，发热轻，一点汗都没有，盖被子也不管用。' },
        { q: '咳嗽吗？痰什么样的？', a: '有点咳，痰不多，是稀白的，嗓子发痒。' },
        { q: '身上和胸口感觉怎样？', a: '肩膀后背和四肢酸痛发沉，胸口发闷，像压着东西。' },
        { q: '口渴吗？嗓子疼不疼？', a: '口不渴，嗓子不疼，就是有点痒。' },
        { q: '大便小便如何？', a: '大便偏稀，小便清。' },
      ],
      pulse: ['脉浮紧'],
    },
    correct: { syndrome: '风寒夹湿', method: '发汗解表、散寒祛湿', formula: 'jingfangbaidusan' },
    decoys: ['风寒束表', '风湿在表', '气虚外感'],
    methodDecoys: ['辛温发汗', '祛风胜湿、通痹止痛', '益气解表'],
  },
  {
    id: 'case54',
    disease: "感冒",
    name: '风温初起案',
    patient: { name: '顾同学', age: 18, gender: '男' },
    chief: '昨天开始发烧，微微怕风，头胀痛，咳嗽嗓子干疼。',
    tongue: 'images/real/yellow-thin-1.jpg',
    fourDiagnosis: {
      look: ['面色微红，舌尖红，苔薄黄', '咽部轻度充血'],
      smell: ['说话带鼻音，口气略热'],
      ask: [
        { q: '怎么起病的？', a: '这两天天气忽冷忽热，昨天开始发烧，有点怕风。' },
        { q: '发热和怕风哪个重？出汗了吗？', a: '发热重、怕风轻，身上微微出汗，但汗出不畅。' },
        { q: '头痛吗？口渴不渴？', a: '头胀痛，口有点干，想喝温水。' },
        { q: '咳嗽吗？嗓子怎么样？', a: '咳嗽不太重，痰少发黏，嗓子干疼。' },
        { q: '鼻子通气吗？', a: '有点鼻塞，流一点黄稠鼻涕。' },
        { q: '小便和大便怎么样？', a: '小便略黄，大便正常。' },
      ],
      pulse: ['脉浮数'],
    },
    correct: { syndrome: '风热袭表', method: '辛凉解表、宣肺利咽', formula: 'congchijiegengtang' },
    decoys: ['风寒束表', '风热犯肺', '肺热壅盛'],
    methodDecoys: ['辛温解表', '疏风清热、宣肺止咳', '辛凉宣泄、清肺平喘'],
  },
  {
    id: 'case55',
    disease: "虚劳",
    name: '脾虚气滞案',
    patient: { name: '梁女士', age: 45, gender: '女' },
    chief: '胃口差，吃一点就肚子胀，平时总觉得没力气，大便也不成形。',
    tongue: 'images/real/pale-1.jpg',
    fourDiagnosis: {
      look: ['面色萎黄，舌淡苔薄白，舌边有齿痕', '形体偏瘦，精神倦怠'],
      smell: ['说话声低，口气清淡'],
      ask: [
        { q: '怎么不舒服？', a: '这半年来胃口一直不好，吃一点就饱，饭后肚子胀得难受。' },
        { q: '肚子痛吗？喜欢按吗？', a: '不太痛，就是胀，按着舒服，揉一揉会好一点。' },
        { q: '平时怕冷还是怕热？', a: '有点怕风，手脚不太暖，但没有明显发烧。' },
        { q: '大便怎么样？', a: '大便偏稀，一天一两次，不成形。' },
        { q: '嘴里感觉呢？', a: '嘴里没味，有时泛清水，不想喝水。' },
        { q: '睡眠和力气如何？', a: '容易累，走几步就气短，睡眠一般。' },
      ],
      pulse: ['脉虚弱'],
    },
    correct: { syndrome: '脾虚气滞', method: '益气健脾、行气化滞', formula: 'yigongsan' },
    decoys: ['脾胃气虚', '肝郁脾虚', '寒湿困脾'],
    methodDecoys: ['益气健脾', '疏肝健脾、养血', '燥湿运脾、行气和胃'],
  },
  {
    id: 'case56',
    disease: "郁证",
    name: '肝气郁结案',
    patient: { name: '苏女士', age: 34, gender: '女' },
    chief: '最近心情不好，胸口和两肋胀闷，手脚总是发凉。',
    tongue: 'images/real/normal-2.jpg',
    fourDiagnosis: {
      look: ['面色略暗，舌淡红，苔薄白', '情绪低落，语声不畅'],
      smell: ['时而叹气，胸胁不舒'],
      ask: [
        { q: '哪里不舒服？', a: '这段时间工作压力大，心情郁闷，两肋和胸口发胀，老想叹气。' },
        { q: '手脚发凉是怎么回事？', a: '手脚冰凉，但身上并不怕冷，也没有发烧。' },
        { q: '肚子和胃口怎么样？', a: '肚子有时隐隐胀痛，胃口一般，吃饱后更胀。' },
        { q: '睡觉好吗？', a: '晚上睡不踏实，容易醒。' },
        { q: '大便怎么样？', a: '大便偏干，有时两三天一次，排得不爽快。' },
        { q: '口渴吗？', a: '不渴，口里有时发苦。' },
      ],
      pulse: ['脉弦'],
    },
    correct: { syndrome: '肝气郁结', method: '疏肝理气、透邪解郁', formula: 'sinisan' },
    decoys: ['肝郁脾虚', '肝郁化火', '脾胃气虚'],
    methodDecoys: ['疏肝健脾、养血', '疏肝解郁、清热泻火', '益气健脾'],
  },
  {
    id: 'case57',
    disease: "眩晕",
    name: '肝肾阴虚目涩案',
    patient: { name: '程先生', age: 58, gender: '男' },
    chief: '眼睛干涩，看东西模糊，头晕，腰膝酸软。',
    tongue: 'images/real/atrophic-1.jpg',
    fourDiagnosis: {
      look: ['面色潮红，舌红少苔，舌体偏瘦', '两目干涩少泪，视物欠清'],
      smell: ['语声尚清，口气不重'],
      ask: [
        { q: '眼睛怎么不舒服？', a: '这半年眼睛越来越干，看久了就发涩，看东西模模糊糊，见风还想流泪。' },
        { q: '头晕吗？耳鸣吗？', a: '蹲下站起来时头晕，耳朵里嗡嗡响，像蝉叫。' },
        { q: '腰腿怎么样？', a: '腰膝酸软无力，站久了更明显。' },
        { q: '晚上睡得怎么样？有没有发热？', a: '晚上睡不好，手心脚心发热，夜里有时出汗。' },
        { q: '口干嘛？想喝水吗？', a: '口咽干燥，喜欢喝水，但喝得不多。' },
        { q: '平时脾气怎么样？', a: '脾气还好，不怎么发火，血压也不高。' },
      ],
      pulse: ['脉细数'],
    },
    correct: { syndrome: '肝肾阴虚', method: '滋肾养肝、明目', formula: 'qijudihuangwan' },
    decoys: ['肾阴亏虚', '肝阳上亢', '阴虚火旺'],
    methodDecoys: ['滋补肾阴', '平肝潜阳、滋补肝肾', '滋阴降火'],
  },
  {
    id: 'case58',
    disease: "喘证",
    name: '痰壅气滞案',
    patient: { name: '范阿婆', age: 71, gender: '女' },
    chief: '上了年纪，咳嗽喘得厉害，痰多，胸口闷，吃不下饭。',
    tongue: 'images/real/greasy-white-1.jpg',
    fourDiagnosis: {
      look: ['面色略暗，舌淡红，苔白腻而厚', '呼吸较促，喉咙有痰声'],
      smell: ['咳声重浊，痰白有泡沫'],
      ask: [
        { q: '怎么不舒服？', a: '我年纪大了，这几年老慢支，最近天一冷就咳喘，痰特别多。' },
        { q: '痰是什么样的？容易咳出来吗？', a: '痰是白色稀沫，一咳就一大口，有时觉得堵在嗓子眼，不太容易出。' },
        { q: '胸口和肚子胀吗？', a: '胸口闷，肚子也胀，吃得很少，吃一点就堵得慌。' },
        { q: '晚上能躺平吗？', a: '躺平了咳喘会重些，要垫高枕头。' },
        { q: '嘴里怎么样？', a: '口不干，也不想喝水，有时痰带咸味。' },
        { q: '大便如何？', a: '大便偏干，几天一次。' },
      ],
      pulse: ['脉滑'],
    },
    correct: { syndrome: '痰壅气滞', method: '降气化痰、消食导滞', formula: 'sanziyangqintang' },
    decoys: ['痰湿蕴肺', '脾虚痰湿', '肺热壅盛'],
    methodDecoys: ['燥湿化痰、理气和中', '益气健脾、燥湿化痰', '清肺化痰、止咳平喘'],
  },
  {
    id: 'case59',
    disease: "咳嗽",
    name: '肺有伏火案',
    patient: { name: '唐同学', age: 10, gender: '男' },
    chief: '咳嗽一个多月了，一到下午身上就发热，嘴唇发红，大便干。',
    tongue: 'images/real/yellow-thin-1.jpg',
    fourDiagnosis: {
      look: ['面颊潮红，舌红苔薄黄，口唇干燥', '皮肤略显干燥，精神尚可'],
      smell: ['咳声轻，口气略热'],
      ask: [
        { q: '咳嗽多久了？', a: '咳了一个多月，时轻时重，吃了不少止咳药也没断根。' },
        { q: '痰多吗？什么样的？', a: '痰很少，发黄发黏，咳不大出来。' },
        { q: '发热吗？', a: '每天下午身上有点烧，量体温不算高，手心摸着发烫。' },
        { q: '出汗吗？', a: '晚上睡觉有点出汗，白天不太出。' },
        { q: '口干吗？大便怎么样？', a: '嘴干，想喝凉的，大便干，两三天一次。' },
        { q: '胃口和睡眠呢？', a: '胃口一般，晚上咳得睡不好。' },
      ],
      pulse: ['脉细数'],
    },
    correct: { syndrome: '肺有伏火', method: '清泻肺热、止咳平喘', formula: 'xiebaisan' },
    decoys: ['风热犯肺', '肺热壅盛', '肺胃阴伤'],
    methodDecoys: ['疏风清热、宣肺止咳', '辛凉宣泄、清肺平喘', '清养肺胃、润燥生津'],
  },
  {
    id: 'case60',
    disease: "肺痿",
    name: '虚热肺痿案',
    patient: { name: '姚女士', age: 62, gender: '女' },
    chief: '咳了几个月，咳得喘不上气，嗓子干哑，痰是白沫，人越来越瘦。',
    tongue: 'images/real/atrophic-2.jpg',
    fourDiagnosis: {
      look: ['形体消瘦，面色少华，舌红少津，苔少', '口唇干燥，呼吸略促'],
      smell: ['咳声低怯，语声嘶哑'],
      ask: [
        { q: '咳了多久？', a: '咳了差不多三个月了，时好时坏，最近越来越没力气。' },
        { q: '痰是什么样的？', a: '痰不多，是白色稀沫，有时一咳就一小口，总觉得喉咙里有痰咳不尽。' },
        { q: '嗓子干吗？', a: '嗓子干得厉害，讲话多一点就哑，喝水也润不过来。' },
        { q: '会把吃的东西吐出来吗？', a: '有时咳得厉害了会干呕，吃下去的东西也往上顶，胃口很差。' },
        { q: '身上发热吗？出汗吗？', a: '下午脸上有点热，晚上出汗，手心脚心也热。' },
        { q: '大便怎么样？', a: '大便干结，两三天一次。' },
      ],
      pulse: ['脉虚数'],
    },
    correct: { syndrome: '肺胃阴虚', method: '清养肺胃、降逆下气', formula: 'maimendongtang' },
    decoys: ['肺胃阴伤', '肺有伏火', '肺热壅盛'],
    methodDecoys: ['清养肺胃、润燥生津', '清泻肺热、止咳平喘', '辛凉宣泄、清肺平喘'],
  },
  {
    id: 'case61',
    disease: "哮病",
    name: '寒饮郁肺案',
    patient: { name: '邵同学', age: 14, gender: '男' },
    chief: '哮喘又犯了，喉咙里像拉锯一样有声音，咳得喘不上气。',
    tongue: 'images/real/greasy-white-2.jpg',
    fourDiagnosis: {
      look: ['面色略青，舌淡苔白滑，舌体胖', '喉中痰鸣，呼吸急促'],
      smell: ['喉间哮鸣如鸡声，咳痰清稀'],
      ask: [
        { q: '怎么不舒服？', a: '从小有哮喘，前两天受凉又犯了，喉咙里呼呼响，像水鸡叫，晚上更厉害。' },
        { q: '怕冷发热吗？', a: '有点怕冷，不发热，不出汗，后背发凉。' },
        { q: '痰什么样的？', a: '痰白稀，带泡沫，咳出来就舒服一点。' },
        { q: '胸口闷吗？', a: '胸口憋闷，喘得厉害时不能平躺。' },
        { q: '口渴吗？', a: '口不渴，喜欢喝热水。' },
        { q: '大便如何？', a: '大便偏软，小便清。' },
      ],
      pulse: ['脉浮紧'],
    },
    correct: { syndrome: '寒饮郁肺', method: '宣肺散寒、化痰平喘', formula: 'sheganmahuangtang' },
    decoys: ['外寒里饮', '风寒束表', '痰湿蕴肺'],
    methodDecoys: ['解表散寒、温肺化饮', '辛温解表', '燥湿化痰、理气和中'],
  },
  {
    id: 'case62',
    disease: "痞证",
    name: '脾胃虚弱寒热错杂案',
    patient: { name: '潘先生', age: 49, gender: '男' },
    chief: '胃里胀，吃了东西不消化，肚子咕噜响，经常拉肚子。',
    tongue: 'images/real/greasy-yellow-white-1.jpg',
    fourDiagnosis: {
      look: ['面色萎黄，舌淡红，苔白黄相兼、略腻', '形体偏瘦，精神疲倦'],
      smell: ['口气酸腐，语声低微'],
      ask: [
        { q: '怎么不舒服？', a: '这半年胃里总堵得慌，吃一点就饱，肚子还咕噜咕噜响。' },
        { q: '拉肚子吗？什么样的？', a: '一天要拉两三次，稀烂便，夹着没消化的食物，肛门不红也不热。' },
        { q: '会恶心呕吐吗？', a: '经常恶心，有时往上反酸水，早上起来嘴里发苦。' },
        { q: '胃里疼不疼？喜欢按吗？', a: '心下痞满，按着有点不舒服，但不硬也不怎么疼。' },
        { q: '口干吗？想喝水吗？', a: '口里发苦发干，但不想多喝水，喝多了胃里更不舒服。' },
        { q: '平时怕冷吗？', a: '手脚不温，怕冷，可又容易长口疮。' },
      ],
      pulse: ['脉濡细'],
    },
    correct: { syndrome: '脾胃虚弱、寒热错杂', method: '益气和胃、消痞止利', formula: 'gancaoxiexintang' },
    decoys: ['寒热错杂', '脾胃气虚', '肝郁脾虚'],
    methodDecoys: ['寒热平调、和胃消痞', '寒热平调、消痞散结', '益气健脾'],
  },
  {
    id: 'case63',
    disease: "胁痛",
    name: '肝胆实火案',
    patient: { name: '田先生', age: 44, gender: '男' },
    chief: '两侧胁肋灼痛，口苦得厉害，眼睛发红，耳朵嗡嗡响。',
    tongue: 'images/real/yellow-greasy-1.jpg',
    fourDiagnosis: {
      look: ['面红目赤，舌红苔黄腻', '烦躁易怒，口气干苦'],
      smell: ['口气臭秽，语声高亢'],
      ask: [
        { q: '怎么不舒服？', a: '这几天生气后两肋又胀又痛，像火烤一样，口苦得吃什么都不是味。' },
        { q: '眼睛和耳朵怎么样？', a: '眼睛发红，眼屎多，耳朵里嗡嗡响，听声音都不清楚。' },
        { q: '头晕头痛吗？', a: '头胀痛，太阳穴两边跳着疼。' },
        { q: '小便怎么样？', a: '小便短少，颜色深黄，尿道有点热。' },
        { q: '大便干吗？', a: '大便偏干，两三天一次。' },
        { q: '晚上睡得好吗？', a: '烦躁睡不着，梦特别多。' },
      ],
      pulse: ['脉弦数有力'],
    },
    correct: { syndrome: '肝胆实火', method: '清肝胆实火、泻下焦湿热', formula: 'longdanxiegantang' },
    decoys: ['肝阳上亢', '肝郁化火', '三焦火毒'],
    methodDecoys: ['平肝潜阳、滋补肝肾', '疏肝解郁、清热泻火', '泻火解毒'],
  },
  {
    id: 'case64',
    disease: "泄泻",
    name: '外感风寒内伤湿滞案',
    patient: { name: '严先生', age: 36, gender: '男' },
    chief: '昨晚吃了烧烤又喝了冰啤酒，今天早上又吐又泻，怕冷发烧，头重。',
    tongue: 'images/real/greasy-white-2.jpg',
    fourDiagnosis: {
      look: ['面色淡黄，舌淡红苔白腻', '精神疲乏，皮肤略干'],
      smell: ['口气酸腐夹酒味，大便臭秽不甚'],
      ask: [
        { q: '怎么起病的？', a: '昨晚聚餐吃了不少烤肉海鲜，又喝了几瓶冰啤酒，半夜开始肚子疼、恶心。' },
        { q: '呕吐腹泻几次？什么样的？', a: '吐了两次，都是没消化的东西；拉了三四次稀水便，不太臭，肛门不红。' },
        { q: '怕冷发热吗？头痛吗？', a: '有点怕冷发热，头昏沉沉的，像裹着湿毛巾，身上酸痛。' },
        { q: '胸口和肚子怎么样？', a: '胸口和肚子都胀闷，恶心想吐，肚子咕噜响。' },
        { q: '口里感觉怎样？', a: '嘴里发黏发淡，不渴，喝热水舒服点。' },
        { q: '小便怎么样？', a: '小便少，颜色清。' },
      ],
      pulse: ['脉濡缓'],
    },
    correct: { syndrome: '外感风寒、内伤湿滞', method: '解表化湿、理气和中', formula: 'huoxiangzhengqisan' },
    decoys: ['寒湿困脾', '湿热下利', '食滞胃脘'],
    methodDecoys: ['燥湿运脾、行气和胃', '清热利湿、止利', '消食和胃、理气化滞'],
  },
  {
    id: 'case65',
    disease: "胃脘痛",
    name: '湿热食滞案',
    patient: { name: '小秦', age: 24, gender: '男' },
    chief: '肚子胀痛，老想拉又拉不干净，大便黏臭，嘴里发苦。',
    tongue: 'images/real/yellow-greasy-3.jpg',
    fourDiagnosis: {
      look: ['面色油腻，舌红苔黄腻', '腹部胀满，按之不适'],
      smell: ['口气臭秽，大便臭秽'],
      ask: [
        { q: '怎么不舒服？', a: '前几天聚餐吃多了辛辣油腻，之后肚子一直胀痛，大便不通畅。' },
        { q: '大便什么样的？', a: '一天拉几次，拉的都是稀烂夹着黏液，很臭，总觉得拉不干净，肛门有点热。' },
        { q: '肚子哪里痛？按着怎么样？', a: '肚脐周围和肚子胀痛，按着更疼，有时能摸到硬块。' },
        { q: '小便怎么样？', a: '小便黄，量少。' },
        { q: '口里怎么样？', a: '口苦口黏，口干想喝水。' },
        { q: '胃口呢？', a: '吃不下，嗳气有酸臭味。' },
      ],
      pulse: ['脉沉实有力'],
    },
    correct: { syndrome: '湿热食滞', method: '消食导滞、清利湿热', formula: 'zhishidaozhiwan' },
    decoys: ['食滞胃脘', '湿热壅滞', '脾胃气虚'],
    methodDecoys: ['消食和胃、理气化滞', '清热利湿、行气', '益气健脾'],
  },
  {
    id: 'case66',
    disease: "感冒",
    name: '外感风寒湿案',
    patient: { name: '韦先生', age: 33, gender: '男' },
    chief: '淋雨后怕冷发烧，身上疼得像被绳子捆着，口苦有点渴。',
    tongue: 'images/real/white-coating-1.jpg',
    fourDiagnosis: {
      look: ['面色略白，舌尖微红，苔白微黄', '肢体酸痛，活动不利'],
      smell: ['说话鼻音重，口气微苦'],
      ask: [
        { q: '怎么起病的？', a: '前天出门淋了大雨，衣服湿了没及时换，当晚就发冷发烧。' },
        { q: '发热怕冷哪个厉害？出汗吗？', a: '怕冷重，发热轻，一点汗都没有。' },
        { q: '身上哪里疼？', a: '头项强痛，肩膀后背和全身关节都酸痛，像背着东西一样沉重。' },
        { q: '口里感觉怎样？', a: '嘴里发苦，有点渴，想喝水。' },
        { q: '嗓子疼吗？咳嗽吗？', a: '嗓子略干，不疼；有点咳嗽，痰不多。' },
        { q: '大便小便如何？', a: '小便略黄，大便正常。' },
      ],
      pulse: ['脉浮'],
    },
    correct: { syndrome: '外感风寒湿、内有蕴热', method: '发汗祛湿、兼清里热', formula: 'jiuweiqianghuotang' },
    decoys: ['风寒夹湿', '风寒束表', '气虚外感'],
    methodDecoys: ['发汗解表、散寒祛湿', '辛温解表', '益气解表'],
  },
  {
    id: 'case67',
    disease: "感冒",
    name: '气虚外感夹痰案',
    patient: { name: '祝女士', age: 54, gender: '女' },
    chief: '这两天受凉了，怕冷发烧，咳嗽痰多，整个人一点力气都没有。',
    tongue: 'images/real/pale-1.jpg',
    fourDiagnosis: {
      look: ['面色淡白，舌淡苔白，舌体胖有齿痕', '精神疲倦，气短懒言'],
      smell: ['咳声低弱，痰白清稀'],
      ask: [
        { q: '怎么不舒服？', a: '我平时身体就弱，动不动就感冒，这次吹了点风就又发冷发烧。' },
        { q: '出汗吗？头痛吗？', a: '没什么汗，头有点痛，鼻子不通气，流清鼻涕。' },
        { q: '咳嗽吗？痰多吗？', a: '咳得厉害，痰很多，是白色稀痰，胸口发闷。' },
        { q: '平时身体怎么样？', a: '平时就不爱说话，稍微走两步就气短，老觉得累。' },
        { q: '胃口和大便呢？', a: '胃口差，吃一点就腹胀，大便偏软。' },
        { q: '口干吗？', a: '口不渴，不想喝水。' },
      ],
      pulse: ['脉浮而虚'],
    },
    correct: { syndrome: '气虚外感、风寒夹痰', method: '益气解表、理气化痰', formula: 'sansuyin' },
    decoys: ['气虚外感', '风寒束表', '痰湿蕴肺'],
    methodDecoys: ['益气固表、解表', '辛温解表', '燥湿化痰、理气和中'],
  },
  {
    id: 'case68',
    disease: "虚劳",
    name: '气血两虚案',
    patient: { name: '白女士', age: 39, gender: '女' },
    chief: '最近总是头晕眼花，心慌气短，吃饭不香，月经量也多了。',
    tongue: 'images/real/pale-1.jpg',
    fourDiagnosis: {
      look: ['面色苍白略黄，唇甲色淡，舌淡苔薄白', '精神倦怠，语声低微'],
      smell: ['语声低微，气息不足'],
      ask: [
        { q: '怎么不舒服？', a: '这几个月总觉得浑身没劲，头一低就晕，眼前发黑。' },
        { q: '心慌吗？气短吗？', a: '心慌，气短，上两层楼就喘，得歇半天。' },
        { q: '胃口怎么样？大便如何？', a: '吃不下多少，饭后肚子胀，大便偏软不成形。' },
        { q: '月经怎么样？', a: '月经量多，颜色淡，拖七八天才能干净，这个月来了两次。' },
        { q: '睡眠怎么样？', a: '睡得浅，老做梦，白天还心慌。' },
        { q: '手脚发凉吗？', a: '手脚有点凉，但不怎么怕冷。' },
      ],
      pulse: ['脉细弱'],
    },
    correct: { syndrome: '气血两虚', method: '益气补血', formula: 'bazhentang' },
    decoys: ['心脾两虚', '营血虚滞', '脾胃气虚'],
    methodDecoys: ['益气补血、健脾养心', '补血调血', '益气健脾'],
  },
  {
    id: 'case69',
    disease: "厥证",
    name: '血虚寒厥案',
    patient: { name: '阮女士', age: 31, gender: '女' },
    chief: '一到冬天手脚就冰凉，冷得发紫发疼，小肚子也冷痛。',
    tongue: 'images/real/pale-1.jpg',
    fourDiagnosis: {
      look: ['面色苍白，唇甲青紫，舌淡苔白', '手指发凉，遇冷肤色变紫'],
      smell: ['语声低微，气息平顺'],
      ask: [
        { q: '怎么不舒服？', a: '这两年一到冬天手脚就冻得冰凉，手指脚趾发紫，碰到冷水就疼得发麻。' },
        { q: '身上其他地方怕冷吗？', a: '身上不觉得冷，就是四肢末端特别凉，捂不热。' },
        { q: '小肚子疼吗？月经怎样？', a: '小肚子冷痛，喜欢用热水袋敷；月经推后，量少色淡。' },
        { q: '手指脚趾怎么样？', a: '手指脚趾冰凉，指尖发紫，有时麻木刺痛。' },
        { q: '头晕心慌吗？', a: '偶尔头晕，心慌，脸色不好。' },
        { q: '大便怎么样？', a: '大便偏干，小便清长。' },
      ],
      pulse: ['脉沉细欲绝'],
    },
    correct: { syndrome: '血虚寒厥', method: '温经散寒、养血通脉', formula: 'dangguisinitang' },
    decoys: ['阳虚水泛', '气虚血痹', '营血虚滞'],
    methodDecoys: ['温阳利水', '益气温经、和血通痹', '补血调血'],
  },
  {
    id: 'case70',
    disease: "痢疾",
    name: '热毒痢疾案',
    patient: { name: '龚先生', age: 47, gender: '男' },
    chief: '发高烧，肚子绞痛，拉的是带脓血的稀便，拉了好多次，里急后重。',
    tongue: 'images/real/yellow-greasy-2.jpg',
    fourDiagnosis: {
      look: ['面色赤，舌红绛，苔黄腻', '精神萎靡，唇干'],
      smell: ['大便腥臭，口气热秽'],
      ask: [
        { q: '怎么不舒服？', a: '三天前开始发烧肚子痛，后来越拉越厉害，现在拉的都是脓血。' },
        { q: '大便一天几次？什么样的？', a: '一天十几次，量不多，赤多白少，夹着脓血，臭得厉害。' },
        { q: '拉完舒服吗？', a: '拉完还想拉，蹲半天也拉不出多少，肛门灼热。' },
        { q: '口渴吗？', a: '口渴得厉害，喜欢喝凉水。' },
        { q: '小便怎么样？', a: '小便短黄。' },
        { q: '胃口、精神怎么样？', a: '吃不下，浑身没劲。' },
      ],
      pulse: ['脉滑数'],
    },
    correct: { syndrome: '热毒痢疾', method: '清热解毒、凉血止痢', formula: 'baitouwengtang' },
    decoys: ['湿热下利', '湿热蕴肠', '寒湿困脾'],
    methodDecoys: ['解表清里', '清热利湿、止利', '燥湿运脾、行气和胃'],
  },
]
].flat();

/* ============================================================
 * 同证类方（一案多方）：每个病例除主方外，可接受的同类方。
 * 因证制宜——同类方以相同治法的「常用替代方」为准，兼夹不同、侧重点不同。
 * 游戏据此：① 开方页手写方名时，命中任一可接受方都判对；
 * ② 组成与用量按玩家实际写出的那首方判分。
 * ============================================================ */
const CASE_ALT_FORMULAS = {
  case1: [{ key: 'jingfangbaidusan', note: '外感风寒夹湿、头身重痛无汗者，亦为常用之方。' }],
  case2: [{ key: 'congchijiegengtang', note: '风热初起、发热头痛而咽痛口渴者，可作辛凉轻剂选用。' }],
  case3: [{ key: 'zhisousan', note: '风邪犯肺、咳嗽咽痒、咳痰不爽者，止嗽散亦常选用。' }],
  case4: [
    { key: 'yigongsan', note: '脾虚气滞、食后腹胀明显者，可选用异功散。' },
    { key: 'liujunzitang', note: '脾虚兼痰湿、纳呆便溏者，六君子汤亦宜。' },
  ],
  case5: [{ key: 'sinisan', note: '肝脾气郁、胁胀泄泻、脉弦者，四逆散亦可选用。' }],
  case6: [
    { key: 'qijudihuangwan', note: '肝肾阴虚、头晕耳鸣、目涩昏花者，杞菊地黄丸亦宜。' },
    { key: 'zhibaidihuangwan', note: '阴虚兼见潮热盗汗、五心烦热者，可选用知柏地黄丸。' },
  ],
  case8: [{ key: 'yupingfengsan', note: '表虚自汗、易感风邪者，亦可用玉屏风散益气固表。' }],
  case10: [{ key: 'congchijiegengtang', note: '风热上攻、咽喉肿痛初起者，葱豉桔梗汤亦可疏散清热利咽。' }],
  case11: [
    { key: 'sanziyangqintang', note: '痰壅气滞、痰多胸痞、食少者，三子养亲汤长于降气化痰。' },
    { key: 'liujunzitang', note: '兼脾气虚、食少便溏者，六君子汤标本兼顾。' },
  ],
  case12: [{ key: 'xiebaisan', note: '肺中伏火、咳喘气急、皮肤蒸热者，泻白散亦能清泻肺热。' }],
  case14: [{ key: 'bazhentang', note: '气血两虚、神疲乏力者，八珍汤亦为补益气血之常用方。' }],
  case15: [{ key: 'xiexintang', note: '火毒炽盛、烦躁便秘、口舌生疮者，泻心汤可苦寒直折。' }],
  case16: [{ key: 'mulisan', note: '自汗明显、动则益甚者，可合牡蛎散敛阴固表止汗。' }],
  case17: [{ key: 'maimendongtang', note: '肺胃阴伤、虚火上炎、气逆干咳者，麦门冬汤亦可滋养降逆。' }],
  case18: [{ key: 'sheganmahuangtang', note: '寒饮郁肺、咳喘喉中痰鸣者，射干麻黄汤亦宜。' }],
  case19: [{ key: 'gancaoxiexintang', note: '脾胃虚弱较著、下利频作、干呕心烦者，可选用甘草泻心汤。' }],
  case20: [{ key: 'longdanxiegantang', note: '肝火偏盛、口苦目赤、小便黄赤者，龙胆泻肝汤亦可清泻肝火。' }],
  case21: [{ key: 'juyuanjian', note: '气虚下陷而见气短、脱肛、崩漏者，举元煎亦能益气升提。' }],
  case22: [{ key: 'huoxiangzhengqisan', note: '兼恶寒发热、呕吐泄泻等表证者，可选用藿香正气散解表化湿。' }],
  case23: [{ key: 'zhishidaozhiwan', note: '食积兼湿热、脘腹胀痛、大便不爽者，枳实导滞丸可消导清湿热。' }],
  case24: [{ key: 'taohongsiwutang', note: '气滞血瘀兼血虚者，桃红四物汤长于活血化瘀。' }],
  case25: [{ key: 'wupisan', note: '水湿停聚、一身悉肿、心腹胀满者，五皮散利水消肿、理气健脾。' }],
  case26: [{ key: 'jishengshenqiwan', note: '肾阳不足、水湿内停、小便不利者，济生肾气丸温肾利水。' }],
  case27: [{ key: 'xiexintang', note: '胃火炽盛、牙痛口臭、大便不通者，泻心汤可泻火解毒。' }],
  case28: [{ key: 'xiexintang', note: '心火亢盛、口舌生疮、心烦便秘者，泻心汤亦可清心泻火。' }],
  case29: [{ key: 'shenlingbaizhusan', note: '脾虚湿盛、食少便溏者，参苓白术散健脾渗湿止泻亦宜。' }],
  case30: [{ key: 'bazhentang', note: '心脾两虚以气血不足为主者，八珍汤可益气补血。' }],
  case32: [{ key: 'yuejumowan', note: '气郁为主、胸闷太息、痰气交阻者，越鞠丸可行气解郁。' }],
  case33: [{ key: 'chaihushugansan', note: '六郁以气郁为主、胁胀太息者，柴胡疏肝散亦可疏肝行气。' }],
  case36: [{ key: 'shenfutang', note: '元气大亏、阳气暴脱、冷汗淋漓者，参附汤益气回阳固脱。' }],
  case37: [{ key: 'dangguisinitang', note: '偏血虚寒凝、手足厥寒、脉细欲绝者，当归四逆汤亦可温经通脉。' }],
  case38: [{ key: 'baitouwengtang', note: '热毒偏盛、下利脓血、里急后重者，白头翁汤清热解毒、凉血止痢。' }],
  case39: [{ key: 'sinisan', note: '肝脾气郁、腹痛泄泻、脉弦者，四逆散亦可疏肝理脾。' }],
  case42: [{ key: 'youguiwan', note: '肾阳不足、命门火衰、腰膝冷痛、夜尿频多者，右归丸温补肾阳、填精益髓。' }],
  case44: [
    { key: 'jiuweiqianghuotang', note: '外感风寒湿邪、头痛身重、口微渴者，九味羌活汤亦可。' },
    { key: 'jingfangbaidusan', note: '外感风寒夹湿、头痛鼻塞者，荆防败毒散亦可疏风散寒。' },
  ],
  case45: [{ key: 'daqinglongtang', note: '表寒里热、无汗烦躁者，大青龙汤发汗解表、兼清里热。' }],
  case46: [{ key: 'gancaoxiexintang', note: '寒热错杂、心下痞满、下利频作者，甘草泻心汤亦宜。' }],
  case47: [{ key: 'sansuyin', note: '气虚外感风寒、咳嗽痰多、胸闷者，参苏饮益气解表、理气化痰。' }],
  case48: [{ key: 'longdanxiegantang', note: '肝火炽盛、口苦目赤、胁痛烦怒者，龙胆泻肝汤亦可清泻肝火。' }],
  case49: [
    { key: 'weijingtang', note: '痰热瘀结、咳吐黄稠痰、胸痛胸闷者，苇茎汤清肺化痰、逐瘀排脓。' },
    { key: 'xiebaisan', note: '肺热咳嗽、气急喘促者，泻白散亦可清泻肺热。' },
  ],
  case50: [{ key: 'baitouwengtang', note: '湿热下利、热毒偏盛者，白头翁汤清热解毒、凉血止痢。' }],
  case54: [{ key: 'yinqiaosan', note: '发热咽痛较著、热象偏重者，可用银翘散辛凉透表、清热解毒。' }],
  case55: [{ key: 'sijunzitang', note: '若腹胀不显、以脾气虚为主，可用四君子汤益气健脾。' }],
  case56: [{ key: 'chaihushugansan', note: '若胸胁胀痛明显、以肝郁气滞为主，可用柴胡疏肝散疏肝行气、活血止痛。' }],
  case57: [{ key: 'liuweidihuangwan', note: '若仅腰膝酸软、头晕耳鸣而目疾不显，可予六味地黄丸滋补肝肾。' }],
  case58: [{ key: 'erchengtang', note: '若咳嗽痰多、胸闷呕恶而食积喘嗽不显，可用二陈汤燥湿化痰。' }],
  case59: [{ key: 'maxingshigantang', note: '若高热咳喘、气急鼻煽，属肺热壅盛者，可用麻杏石甘汤。' }],
  case60: [{ key: 'shashenmaidongtang', note: '若干咳少痰、口咽干燥为主，可用沙参麦冬汤清养肺胃、润燥生津。' }],
  case61: [{ key: 'xiaojinglongtang', note: '若恶寒发热、无汗而喘、痰多清稀，属外寒里饮者，可用小青龙汤解表散寒、温肺化饮。' }],
  case62: [{ key: 'banxiaxiexintang', note: '若心下痞满、呕恶肠鸣、下利不甚，可用半夏泻心汤寒热平调、消痞散结。' }],
  case64: [{ key: 'pingwusan', note: '若表证不显、以湿滞脾胃脘腹胀满为主，可用平胃散燥湿运脾。' }],
  case65: [{ key: 'baohewan', note: '若食积初起、苔腻不黄、湿热未著者，可用保和丸消食和胃。' }],
  case66: [{ key: 'jingfangbaidusan', note: '若表寒夹湿为主，里热不显、无口苦口渴者，可用荆防败毒散发汗解表、散寒祛湿。' }],
  case68: [{ key: 'guipitang', note: '若心悸失眠、食少乏力的心脾两虚见症突出，可用归脾汤益气补血、健脾养心。' }],
  case70: [{ key: 'gegenqinliantang', note: '若兼见表证、发热恶寒而下利脓血不显，可用葛根芩连汤解表清里。' }],
};

// 把「同类方可选」写入每个病例，供 game.js 判分使用。
CASES.forEach((c) => {
  const alts = CASE_ALT_FORMULAS[c.id];
  c.altFormulas = alts ? alts.slice() : [];
});
