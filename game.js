/* ============================================================
 * 悬壶录 —— 中医诊病网页小游戏
 * 纯原生 JavaScript，无任何外部依赖。
 * 流程：主菜单 → 选病例 → 四诊 → 辨证 → 开方 → 结算
 * ============================================================ */

/* ---------- 中药库（性味归经 + 功效，供开方池展示） ---------- */
const HERBS = {
  mahuang: { name: '麻黄', nature: '辛、微苦，温', meridian: '肺、膀胱', effect: '发汗解表、宣肺平喘' },
  guizhi: { name: '桂枝', nature: '辛、甘，温', meridian: '心、肺、膀胱', effect: '发汗解肌、温通经脉' },
  xingren: { name: '杏仁', nature: '苦，微温', meridian: '肺、大肠', effect: '止咳平喘、润肠通便' },
  zhigancao: { name: '炙甘草', nature: '甘，平', meridian: '心、肺、脾、胃', effect: '补脾益气、调和诸药' },
  lianqiao: { name: '连翘', nature: '苦，微寒', meridian: '肺、心、小肠', effect: '清热解毒、消肿散结' },
  jinhua: { name: '金银花', nature: '甘，寒', meridian: '肺、心、胃', effect: '清热解毒、疏散风热' },
  bohe: { name: '薄荷', nature: '辛，凉', meridian: '肺、肝', effect: '疏散风热、清利头目、利咽' },
  niubangzi: { name: '牛蒡子', nature: '辛、苦，寒', meridian: '肺、胃', effect: '疏散风热、利咽透疹' },
  jingjie: { name: '荆芥', nature: '辛，微温', meridian: '肺、肝', effect: '发表散风、透疹消疮' },
  dandouchi: { name: '淡豆豉', nature: '苦、辛，凉', meridian: '肺、胃', effect: '解表、除烦、宣发郁热' },
  jiegeng: { name: '桔梗', nature: '辛、苦，平', meridian: '肺', effect: '宣肺利咽、祛痰排脓、载药上行' },
  zhuye: { name: '竹叶', nature: '甘、淡，寒', meridian: '心、胃、小肠', effect: '清热除烦、生津利尿' },
  lugen: { name: '芦根', nature: '甘，寒', meridian: '肺、胃', effect: '清热生津、除烦止呕' },
  sangye: { name: '桑叶', nature: '苦、甘，寒', meridian: '肺、肝', effect: '疏散风热、清肺润燥、明目' },
  juhua: { name: '菊花', nature: '甘、苦，微寒', meridian: '肺、肝', effect: '疏散风热、平肝明目' },
  renshen: { name: '人参', nature: '甘、微苦，平', meridian: '脾、肺、心', effect: '大补元气、补脾益肺' },
  baizhu: { name: '白术', nature: '甘、苦，温', meridian: '脾、胃', effect: '健脾益气、燥湿利水' },
  fuling: { name: '茯苓', nature: '甘、淡，平', meridian: '心、肺、脾、肾', effect: '利水渗湿、健脾宁心' },
  chaihu: { name: '柴胡', nature: '苦、辛，微寒', meridian: '肝、胆', effect: '疏散退热、疏肝解郁' },
  dangui: { name: '当归', nature: '甘、辛，温', meridian: '肝、心、脾', effect: '补血活血、调经止痛' },
  baishao: { name: '白芍', nature: '苦、酸，微寒', meridian: '肝、脾', effect: '养血敛阴、柔肝止痛' },
  shudi: { name: '熟地黄', nature: '甘，微温', meridian: '肝、肾', effect: '补血滋阴、益精填髓' },
  shanzhuyu: { name: '山茱萸', nature: '酸、涩，微温', meridian: '肝、肾', effect: '补益肝肾、收敛固涩' },
  shanyao: { name: '山药', nature: '甘，平', meridian: '脾、肺、肾', effect: '补脾养胃、补肾涩精' },
  zexie: { name: '泽泻', nature: '甘、淡，寒', meridian: '肾、膀胱', effect: '利水渗湿、泄热' },
  mudanpi: { name: '牡丹皮', nature: '苦、辛，微寒', meridian: '心、肝、肾', effect: '清热凉血、活血化瘀' },
  tianma: { name: '天麻', nature: '甘，平', meridian: '肝', effect: '平肝熄风、通络止痛' },
  gouteng: { name: '钩藤', nature: '甘，凉', meridian: '肝、心包', effect: '熄风止痉、清热平肝' },
  shijueming: { name: '石决明', nature: '咸，寒', meridian: '肝', effect: '平肝潜阳、清肝明目' },
  shenggancao: { name: '生甘草', nature: '甘，平', meridian: '心、肺、脾、胃', effect: '清热解毒、调和诸药' },
  shigao: { name: '石膏', nature: '辛、甘，大寒', meridian: '肺、胃', effect: '清热泻火、除烦止渴' },
  banxia: { name: '半夏', nature: '辛，温；有毒', meridian: '脾、胃、肺', effect: '燥湿化痰、降逆止呕、消痞散结' },
  chenpi: { name: '陈皮', nature: '辛、苦，温', meridian: '脾、肺', effect: '理气健脾、燥湿化痰' },
  huangqin: { name: '黄芩', nature: '苦，寒', meridian: '肺、胆、脾、大肠', effect: '清热燥湿、泻火解毒、凉血' },
  huanglian: { name: '黄连', nature: '苦，寒', meridian: '心、肝、胃、大肠', effect: '清热燥湿、泻火解毒' },
  huangbo: { name: '黄柏', nature: '苦，寒', meridian: '肾、膀胱', effect: '清热燥湿、泻火除蒸、解毒' },
  zhizi: { name: '栀子', nature: '苦，寒', meridian: '心、肺、三焦', effect: '泻火除烦、清热利湿、凉血解毒' },
  huangqi: { name: '黄芪', nature: '甘，微温', meridian: '脾、肺', effect: '补气升阳、固表止汗、利水消肿' },
  fangfeng: { name: '防风', nature: '辛、甘，微温', meridian: '膀胱、肝、脾', effect: '祛风解表、胜湿止痛、止痉' },
  chuanxiong: { name: '川芎', nature: '辛，温', meridian: '肝、胆、心包', effect: '活血行气、祛风止痛' },
  shengjiang: { name: '生姜', nature: '辛，温', meridian: '肺、脾、胃', effect: '解表散寒、温中止呕、化痰止咳' },
  dazao: { name: '大枣', nature: '甘，温', meridian: '脾、胃、心', effect: '补中益气、养血安神' },
  shashen: { name: '沙参', nature: '甘、微苦，微寒', meridian: '肺、胃', effect: '养阴清肺、益胃生津' },
  maidong: { name: '麦冬', nature: '甘、微苦，微寒', meridian: '心、肺、胃', effect: '养阴生津、润肺清心' },
  tianhuafen: { name: '天花粉', nature: '甘、微苦，微寒', meridian: '肺、胃', effect: '清热泻火、生津止渴、消肿排脓' },
  ganjiang: { name: '干姜', nature: '辛，热', meridian: '脾、胃、肺、心', effect: '温中散寒、温肺化饮、回阳通脉' },
  xixin: { name: '细辛', nature: '辛，温；有毒', meridian: '肺、心、肾', effect: '解表散寒、祛风止痛、温肺化饮' },
  wuweizi: { name: '五味子', nature: '酸、甘，温', meridian: '肺、心、肾', effect: '收敛固涩、益气生津、补肾宁心' },
  shengma: { name: '升麻', nature: '辛、甘，微寒', meridian: '肺、脾、胃、大肠', effect: '发表透疹、清热解毒、升举阳气' },
  cangzhu: { name: '苍术', nature: '辛、苦，温', meridian: '脾、胃、肝', effect: '燥湿健脾、祛风散寒、明目' },
  houpo: { name: '厚朴', nature: '苦、辛，温', meridian: '脾、胃、肺、大肠', effect: '燥湿消痰、下气除满' },
  shanzha: { name: '山楂', nature: '酸、甘，微温', meridian: '脾、胃、肝', effect: '消食化积、行气散瘀' },
  shenqu: { name: '神曲', nature: '甘、辛，温', meridian: '脾、胃', effect: '消食和胃、解表退热' },
  laifuzi: { name: '莱菔子', nature: '辛、甘，平', meridian: '肺、脾、胃', effect: '消食除胀、降气化痰' },
  taoren: { name: '桃仁', nature: '苦、甘，平；有小毒', meridian: '心、肝、大肠', effect: '活血祛瘀、润肠通便、止咳平喘' },
  honghua: { name: '红花', nature: '辛，温', meridian: '心、肝', effect: '活血通经、散瘀止痛' },
  chishao: { name: '赤芍', nature: '苦，微寒', meridian: '肝', effect: '清热凉血、散瘀止痛' },
  zhuling: { name: '猪苓', nature: '甘、淡，平', meridian: '肾、膀胱', effect: '利水渗湿' },
  fuzi: { name: '附子', nature: '辛、甘，大热；有毒', meridian: '心、肾、脾', effect: '回阳救逆、补火助阳、散寒止痛' },
  shengdi: { name: '生地黄', nature: '甘、苦，寒', meridian: '心、肝、肾', effect: '清热凉血、养阴生津' },
  mutong: { name: '木通', nature: '苦，寒；有毒', meridian: '心、小肠、膀胱', effect: '利尿通淋、泄热、通经下乳' },
  gegen: { name: '葛根', nature: '甘、辛，凉', meridian: '脾、胃、肺', effect: '解肌退热、生津止渴、升阳止泻' },
  zhimu: { name: '知母', nature: '苦、甘，寒', meridian: '肺、胃、肾', effect: '清热泻火、滋阴润燥' },
  rougui: { name: '肉桂', nature: '辛、甘，大热', meridian: '肾、脾、心、肝', effect: '补火助阳、引火归元、散寒止痛' },
  huoxiang: { name: '藿香', nature: '辛，微温', meridian: '脾、胃、肺', effect: '化湿、止呕、解暑' },
  yujin: { name: '郁金', nature: '辛、苦，寒', meridian: '肝、心、肺', effect: '活血止痛、行气解郁、清心凉血' },
  qianghuo: { name: '羌活', nature: '辛、苦，温', meridian: '膀胱、肾', effect: '解表散寒、祛风胜湿、止痛' },
  baizhi: { name: '白芷', nature: '辛，温', meridian: '胃、大肠、肺', effect: '解表散寒、祛风止痛、通鼻窍、燥湿止带、消肿排脓' },
  gaoben: { name: '藁本', nature: '辛，温', meridian: '膀胱', effect: '祛风散寒、胜湿止痛' },
  wuzhuyu: { name: '吴茱萸', nature: '辛、苦，热；有小毒', meridian: '肝、脾、胃、肾', effect: '散寒止痛、降逆止呕、助阳止泻' },
  niuxi: { name: '牛膝', nature: '苦、甘、酸，平', meridian: '肝、肾', effect: '活血通经、补肝肾、强筋骨、利尿通淋、引血下行' },
  dangshen: { name: '党参', nature: '甘，平', meridian: '脾、肺', effect: '健脾益肺、养血生津' },
  danshen: { name: '丹参', nature: '苦，微寒', meridian: '心、肝', effect: '活血祛瘀、通经止痛、清心除烦、凉血消痈' },
  dahuang: { name: '大黄', nature: '苦，寒', meridian: '脾、胃、大肠、肝、心包', effect: '泻下攻积、清热泻火、凉血解毒、逐瘀通经、利湿退黄' },
  gouqizi: { name: '枸杞子', nature: '甘，平', meridian: '肝、肾', effect: '滋补肝肾、益精明目' },
  xiangfu: { name: '香附', nature: '辛、微苦、微甘，平', meridian: '肝、脾、三焦', effect: '疏肝解郁、理气宽中、调经止痛' },
  zhishi: { name: '枳实', nature: '苦、辛、酸，微寒', meridian: '脾、胃', effect: '破气消积、化痰散痞' },
  muxiang: { name: '木香', nature: '辛、苦，温', meridian: '脾、胃、大肠、三焦、胆', effect: '行气止痛、健脾消食' },
  sharen: { name: '砂仁', nature: '辛，温', meridian: '脾、胃、肾', effect: '化湿开胃、温脾止泻、理气安胎' },
  yiyiren: { name: '薏苡仁', nature: '甘、淡，凉', meridian: '脾、胃、肺', effect: '利水渗湿、健脾止泻、除痹、排脓、解毒散结' },
  suanzaoren: { name: '酸枣仁', nature: '甘、酸，平', meridian: '肝、胆、心', effect: '养心补肝、宁心安神、敛汗生津' },
  yuanzhi: { name: '远志', nature: '苦、辛，温', meridian: '心、肾、肺', effect: '安神益智、交通心肾、祛痰、消肿' },
  duzhong: { name: '杜仲', nature: '甘，温', meridian: '肝、肾', effect: '补肝肾、强筋骨、安胎' },
  sanqi: { name: '三七', nature: '甘、微苦，温', meridian: '肝、胃', effect: '化瘀止血、活血定痛' },
  aiye: { name: '艾叶', nature: '辛、苦，温；有小毒', meridian: '肝、脾、肾', effect: '温经止血、散寒止痛；外用祛湿止痒' },
  yanhusuo: { name: '延胡索', nature: '辛、苦，温', meridian: '肝、脾', effect: '活血、行气、止痛' },
  gualou: { name: '瓜蒌', nature: '甘、微苦，寒', meridian: '肺、胃、大肠', effect: '清热涤痰、宽胸散结、润燥滑肠' },
  zisu: { name: '紫苏', nature: '辛，温', meridian: '肺、脾', effect: '解表散寒、行气和胃' },
  longyanrou: { name: '龙眼肉', nature: '甘，温', meridian: '心、脾', effect: '补益心脾、养血安神' },
  /* —— 类方扩展用药（为「同证类方」补充的常用药）—— */
  duhuo: { name: '独活', nature: '辛、苦，微温', meridian: '肾、膀胱', effect: '祛风除湿、通痹止痛' },
  qianhu: { name: '前胡', nature: '苦、辛，微寒', meridian: '肺', effect: '降气化痰、散风清热' },
  zhiqiao: { name: '枳壳', nature: '苦、辛、酸，微温', meridian: '脾、胃', effect: '理气宽中、行滞消胀' },
  congbai: { name: '葱白', nature: '辛，温', meridian: '肺、胃', effect: '发汗解表、散寒通阳' },
  zisuzi: { name: '紫苏子', nature: '辛，温', meridian: '肺', effect: '降气化痰、止咳平喘、润肠通便' },
  baijiezi: { name: '白芥子', nature: '辛，温', meridian: '肺', effect: '温肺豁痰利气、散结通络止痛' },
  sangbaipi: { name: '桑白皮', nature: '甘，寒', meridian: '肺', effect: '泻肺平喘、利水消肿' },
  digupi: { name: '地骨皮', nature: '甘，寒', meridian: '肺、肝、肾', effect: '凉血除蒸、清肺降火' },
  jingmi: { name: '粳米', nature: '甘，平', meridian: '脾、胃', effect: '补中益气、健脾和胃' },
  shegan: { name: '射干', nature: '苦，寒', meridian: '肺', effect: '清热解毒、消痰、利咽' },
  ziwan: { name: '紫菀', nature: '辛、苦，微温', meridian: '肺', effect: '润肺下气、消痰止咳' },
  kuandonghua: { name: '款冬花', nature: '辛、微苦，温', meridian: '肺', effect: '润肺下气、止咳化痰' },
  longdancao: { name: '龙胆草', nature: '苦，寒', meridian: '肝、胆', effect: '清热燥湿、泻肝胆火' },
  cheqianzi: { name: '车前子', nature: '甘，寒', meridian: '肝、肾、肺、小肠', effect: '清热利尿通淋、渗湿止泻、明目、祛痰' },
  dafupi: { name: '大腹皮', nature: '辛，微温', meridian: '脾、胃、大肠、小肠', effect: '行气宽中、行水消肿' },
  tongcao: { name: '通草', nature: '甘、淡，微寒', meridian: '肺、胃', effect: '利尿通淋、通气下乳' },
  baitouweng: { name: '白头翁', nature: '苦，寒', meridian: '胃、大肠', effect: '清热解毒、凉血止痢' },
  qinpi: { name: '秦皮', nature: '苦、涩，寒', meridian: '肝、胆、大肠', effect: '清热燥湿、收涩止痢、明目' },
  lujiaojiao: { name: '鹿角胶', nature: '甘、咸，温', meridian: '肾、肝', effect: '温补肝肾、益精养血' },
  tusizi: { name: '菟丝子', nature: '辛、甘，平', meridian: '肝、肾、脾', effect: '补益肝肾、固精缩尿、安胎、明目、止泻' },
  dongguazi: { name: '冬瓜子', nature: '甘，凉', meridian: '肺、大肠', effect: '清肺化痰、消痈排脓、利湿' },
  lianzi: { name: '莲子', nature: '甘、涩，平', meridian: '脾、肾、心', effect: '补脾止泻、益肾涩精、养心安神' },
  baibiandou: { name: '白扁豆', nature: '甘，微温', meridian: '脾、胃', effect: '健脾化湿、和中消暑' },
  muli: { name: '牡蛎', nature: '咸，微寒', meridian: '肝、胆、肾', effect: '重镇安神、潜阳补阴、软坚散结、收敛固涩' },
  mahuanggen: { name: '麻黄根', nature: '甘、涩，平', meridian: '心、肺', effect: '固表止汗' },
  fuxiaomai: { name: '浮小麦', nature: '甘，凉', meridian: '心', effect: '除虚热、止汗' },
  baibu: { name: '百部', nature: '甘、苦，微温', meridian: '肺', effect: '润肺下气止咳、杀虫灭虱' },
  baiqian: { name: '白前', nature: '辛、苦，微温', meridian: '肺', effect: '降气化痰、止咳' },
  fulingpi: { name: '茯苓皮', nature: '甘、淡，平', meridian: '心、肺、脾、肾', effect: '利水消肿' },
  shengjiangpi: { name: '生姜皮', nature: '辛，凉', meridian: '脾、肺', effect: '利水消肿' },
  zhishouwu: { name: '制首乌', nature: '苦、甘、涩，微温', meridian: '肝、心、肾', effect: '补肝肾、益精血、乌须发、强筋骨、化浊降脂' },
  xuanshen: { name: '玄参', nature: '甘、苦、咸，微寒', meridian: '肺、胃、肾', effect: '清热凉血、滋阴降火、解毒散结' },
  yuzhu: { name: '玉竹', nature: '甘，微寒', meridian: '肺、胃', effect: '养阴润燥、生津止渴' },
  tiandong: { name: '天冬', nature: '甘、苦，寒', meridian: '肺、肾', effect: '养阴润燥、清肺生津' },
  taizishen: { name: '太子参', nature: '甘、微苦，平', meridian: '脾、肺', effect: '益气健脾、生津润肺' },
  xiyangshen: { name: '西洋参', nature: '甘、微苦，凉', meridian: '心、肺、肾', effect: '补气养阴、清热生津' },
  huangjing: { name: '黄精', nature: '甘，平', meridian: '脾、肺、肾', effect: '补气养阴、健脾、润肺、益肾' },
  shihu: { name: '石斛', nature: '甘，微寒', meridian: '胃、肾', effect: '益胃生津、滋阴清热' },
  nvzhenzi: { name: '女贞子', nature: '甘、苦，凉', meridian: '肝、肾', effect: '滋补肝肾、明目乌发' },
  mohanlian: { name: '墨旱莲', nature: '甘、酸，寒', meridian: '肝、肾', effect: '滋补肝肾、凉血止血' },
  ejiao: { name: '阿胶', nature: '甘，平', meridian: '肺、肝、肾', effect: '补血滋阴、润燥、止血' },
  biejia: { name: '鳖甲', nature: '咸，微寒', meridian: '肝、肾', effect: '滋阴潜阳、退热除蒸、软坚散结' },
  guiban: { name: '龟甲', nature: '咸、甘，微寒', meridian: '肝、肾、心', effect: '滋阴潜阳、益肾强骨、养血补心、固经止崩' },
  jineijin: { name: '鸡内金', nature: '甘，平', meridian: '脾、胃、小肠、膀胱', effect: '健胃消食、涩精止遗、通淋化石' },
  maiya: { name: '麦芽', nature: '甘，平', meridian: '脾、胃', effect: '行气消食、健脾开胃、回乳消胀、疏肝' },
  guya: { name: '谷芽', nature: '甘，温', meridian: '脾、胃', effect: '消食和中、健脾开胃' },
  qingpi: { name: '青皮', nature: '苦、辛，温', meridian: '肝、胆、胃', effect: '疏肝破气、消积化滞' },
  chuanlianzi: { name: '川楝子', nature: '苦，寒；有小毒', meridian: '肝、小肠、膀胱', effect: '疏肝泄热、行气止痛、杀虫' },
  foshou: { name: '佛手', nature: '辛、苦、酸，温', meridian: '肝、脾、胃、肺', effect: '疏肝理气、和胃止痛、燥湿化痰' },
  meiguihua: { name: '玫瑰花', nature: '甘、微苦，温', meridian: '肝、脾', effect: '行气解郁、和血、止痛' },
  baiziren: { name: '柏子仁', nature: '甘，平', meridian: '心、肾、大肠', effect: '养心安神、润肠通便、止汗' },
  hehuanpi: { name: '合欢皮', nature: '甘，平', meridian: '心、肝、肺', effect: '解郁安神、活血消肿' },
  shichangpu: { name: '石菖蒲', nature: '辛、苦，温', meridian: '心、胃', effect: '开窍豁痰、醒神益智、化湿开胃' },
  xuanfuhua: { name: '旋覆花', nature: '苦、辛、咸，微温', meridian: '肺、脾、胃、大肠', effect: '降气消痰、行水止呕' },
  pipaye: { name: '枇杷叶', nature: '苦，微寒', meridian: '肺、胃', effect: '清肺止咳、降逆止呕' },
  yuxingcao: { name: '鱼腥草', nature: '辛，微寒', meridian: '肺', effect: '清热解毒、消痈排脓、利尿通淋' },
};

/* ---------- 看药物模块：药材 key → 本地图片文件名映射 ----------
 * images/herbs/ 下的图片为中文文件名，与 HERBS 的拼音 key 不一致，
 * 因此单独维护此映射，只有在此表里的药材才显示图片。 */
const HERB_IMG = {
  mahuang: "麻黄.jpg", guizhi: "桂枝.jpg", xingren: "杏仁.jpg",
  zhigancao: "炙甘草.jpg", lianqiao: "连翘.png", jinhua: "金银花.jpg",
  bohe: "薄荷.jpg", niubangzi: "牛蒡子.jpg", jingjie: "荆芥.jpg",
  dandouchi: "淡豆豉.jpg", jiegeng: "桔梗.jpg", zhuye: "竹叶.jpg",
  lugen: "芦根.jpg", sangye: "桑叶.jpg", juhua: "菊花.jpg",
  renshen: "人参.jpg", baizhu: "白术.jpg", fuling: "茯苓.jpg",
  chaihu: "柴胡.jpg", dangui: "当归.jpg", baishao: "白芍.jpg",
  shudi: "熟地.jpg", shanzhuyu: "山茱萸.jpg", shanyao: "山药.jpg",
  zexie: "泽泻.jpg", mudanpi: "牡丹皮.jpg", tianma: "天麻.jpg",
  gouteng: "钩藤.jpg", shijueming: "石决明.jpg", shenggancao: "甘草.jpg",
  shigao: "石膏.png", banxia: "半夏.jpg", chenpi: "陈皮.jpg",
  huangqin: "黄芩.jpg", huanglian: "黄连.jpg", huangbo: "黄柏.jpg",
  zhizi: "栀子.jpg", huangqi: "黄芪.jpg", fangfeng: "防风.jpg",
  chuanxiong: "川芎.jpg", shengjiang: "生姜.jpg", dazao: "大枣.jpg",
  shashen: "沙参.jpg", maidong: "麦冬.jpg", tianhuafen: "天花粉.jpg",
  ganjiang: "干姜.jpg", xixin: "细辛.jpg", wuweizi: "五味子.jpg",
  shengma: "升麻.jpg", cangzhu: "苍术.png", houpo: "厚朴.jpg",
  shanzha: "山楂.jpg", shenqu: "神曲.jpg", laifuzi: "莱菔子.jpg",
  taoren: "桃仁.jpg", honghua: "红花.jpg", chishao: "赤芍.jpg",
  zhuling: "猪苓.jpg", fuzi: "附子.jpg", shengdi: "生地黄.jpg",
  mutong: "木通.jpg", gegen: "葛根.jpg", zhimu: "知母.png",
  rougui: "肉桂.jpg", huoxiang: "藿香.jpg", yujin: "郁金.jpg",
  qianghuo: "羌活.jpg", baizhi: "白芷.jpg", gaoben: "藁本.jpg",
  wuzhuyu: "吴茱萸.jpg", niuxi: "牛膝.jpg", dangshen: "党参.jpg",
  danshen: "丹参.jpg", dahuang: "大黄.jpg", gouqizi: "枸杞.jpg",
  xiangfu: "香附.jpg", zhishi: "枳实.jpg", muxiang: "木香.jpg",
  sharen: "砂仁.jpg", yiyiren: "薏苡仁.jpg", suanzaoren: "酸枣仁.jpg",
  yuanzhi: "远志.jpg", duzhong: "杜仲.jpg", sanqi: "三七.jpg",
  aiye: "艾叶.jpg", yanhusuo: "延胡索.jpg", gualou: "瓜蒌.jpg",
  zisu: "紫苏.jpg", longyanrou: "龙眼肉.jpg",
  duhuo: "独活.jpg", qianhu: "前胡.jpg", zhiqiao: "枳壳.jpg", congbai: "葱白.jpg",
  zisuzi: "紫苏子.jpg", baijiezi: "白芥子.jpg", sangbaipi: "桑白皮.jpg", digupi: "地骨皮.jpg",
  jingmi: "粳米.jpg", shegan: "射干.jpg", ziwan: "紫菀.jpg", kuandonghua: "款冬花.jpg",
  longdancao: "龙胆草.jpg", cheqianzi: "车前子.jpg", dafupi: "大腹皮.jpg", tongcao: "通草.jpg",
  baitouweng: "白头翁.jpg", qinpi: "秦皮.jpg", lujiaojiao: "鹿角胶.jpg", tusizi: "菟丝子.jpg",
  dongguazi: "冬瓜子.jpg", lianzi: "莲子.jpg", baibiandou: "白扁豆.jpg", muli: "牡蛎.jpg",
  mahuanggen: "麻黄根.jpg", fuxiaomai: "浮小麦.jpg", baibu: "百部.jpg", baiqian: "白前.jpg",
  fulingpi: "茯苓皮.jpg", shengjiangpi: "生姜皮.jpg",
  zhishouwu: "首乌.jpg", xuanshen: "玄参.jpg", yuzhu: "玉竹.jpg", tiandong: "天冬.jpg", taizishen: "太子参.jpg", xiyangshen: "西洋参.jpg", huangjing: "黄精.jpg", shihu: "石斛.jpg", nvzhenzi: "女贞子.jpg", mohanlian: "墨旱莲.jpg", ejiao: "阿胶.jpg", biejia: "鳖甲.jpg", guiban: "龟甲.jpg", jineijin: "鸡内金.jpg", maiya: "麦芽.jpg", guya: "谷芽.jpg", qingpi: "青皮.jpg", chuanlianzi: "川楝子.jpg", foshou: "佛手.jpg", meiguihua: "玫瑰花.jpg", baiziren: "柏子仁.jpg", hehuanpi: "合欢皮.jpg", shichangpu: "石菖蒲.jpg", xuanfuhua: "旋覆花.jpg", pipaye: "枇杷叶.jpg", yuxingcao: "鱼腥草.jpg"
};

/* ---------- 常用内服剂量范围（成人一日量，克） ----------
 * 以《中国药典》《中药学》常用量为参考，仅作学习示意；临床须遵医嘱，
 * 并注意先煎、后下、包煎等特殊煎法（如附子先煎、薄荷后下、旋覆花包煎）。
 * 数组为 [最小量, 最大量]。 */
const HERB_DOSE = {
  mahuang: [2, 10], guizhi: [3, 10], xingren: [5, 10], zhigancao: [2, 10],
  lianqiao: [6, 15], jinhua: [6, 15], bohe: [3, 6], niubangzi: [6, 12],
  jingjie: [5, 10], dandouchi: [6, 12], jiegeng: [3, 10], zhuye: [6, 15],
  lugen: [15, 30], sangye: [5, 10], juhua: [5, 10], renshen: [3, 9],
  baizhu: [6, 12], fuling: [10, 15], chaihu: [3, 10], dangui: [6, 12],
  baishao: [6, 15], shudi: [9, 15], shanzhuyu: [6, 12], shanyao: [15, 30],
  zexie: [6, 10], mudanpi: [6, 12], tianma: [3, 10], gouteng: [3, 12],
  shijueming: [6, 20], shenggancao: [2, 10], shigao: [15, 60], banxia: [3, 9],
  chenpi: [3, 10], huangqin: [3, 10], huanglian: [2, 5], huangbo: [3, 12],
  zhizi: [6, 10], huangqi: [9, 30], fangfeng: [5, 10], chuanxiong: [3, 10],
  shengjiang: [3, 10], dazao: [6, 15], shashen: [5, 12], maidong: [6, 12],
  tianhuafen: [10, 15], ganjiang: [3, 10], xixin: [1, 3], wuweizi: [2, 6],
  shengma: [3, 10], cangzhu: [3, 9], houpo: [3, 10], shanzha: [9, 12],
  shenqu: [6, 15], laifuzi: [5, 12], taoren: [5, 10], honghua: [3, 10],
  chishao: [6, 12], zhuling: [6, 12], fuzi: [3, 15], shengdi: [10, 15],
  mutong: [3, 6], gegen: [10, 15], zhimu: [6, 12], rougui: [1, 5],
  huoxiang: [3, 10], yujin: [3, 10], qianghuo: [3, 10], baizhi: [3, 10],
  gaoben: [3, 10], wuzhuyu: [2, 5], niuxi: [5, 12], dangshen: [9, 30],
  danshen: [10, 15], dahuang: [3, 15], gouqizi: [6, 12], xiangfu: [6, 10],
  zhishi: [3, 10], muxiang: [3, 6], sharen: [3, 6], yiyiren: [9, 30],
  suanzaoren: [10, 15], yuanzhi: [3, 10], duzhong: [6, 10], sanqi: [3, 9],
  aiye: [3, 9], yanhusuo: [3, 10], gualou: [9, 15], zisu: [5, 10],
  longyanrou: [9, 15],
  duhuo: [3, 10], qianhu: [3, 10], zhiqiao: [3, 10], congbai: [6, 15],
  zisuzi: [3, 10], baijiezi: [3, 9], sangbaipi: [6, 12], digupi: [9, 15],
  jingmi: [9, 30], shegan: [3, 10], ziwan: [5, 10], kuandonghua: [5, 10],
  longdancao: [3, 6], cheqianzi: [9, 15], dafupi: [5, 10], tongcao: [3, 5],
  baitouweng: [9, 15], qinpi: [6, 12], lujiaojiao: [3, 6], tusizi: [6, 12],
  dongguazi: [9, 30], lianzi: [6, 15], baibiandou: [9, 15], muli: [9, 30],
  mahuanggen: [3, 9], fuxiaomai: [15, 30], baibu: [3, 9], baiqian: [3, 10],
  fulingpi: [15, 30], shengjiangpi: [3, 9],
  zhishouwu: [6, 12], xuanshen: [9, 15], yuzhu: [6, 12], tiandong: [6, 12], taizishen: [9, 30], xiyangshen: [3, 6], huangjing: [9, 15], shihu: [6, 12], nvzhenzi: [6, 12], mohanlian: [6, 12], ejiao: [3, 9], biejia: [9, 24], guiban: [9, 24], jineijin: [3, 10], maiya: [10, 15], guya: [9, 15], qingpi: [3, 10], chuanlianzi: [5, 10], foshou: [3, 10], meiguihua: [3, 6], baiziren: [3, 10], hehuanpi: [6, 12], shichangpu: [3, 10], xuanfuhua: [3, 9], pipaye: [6, 10], yuxingcao: [15, 25],
};

function herbDoseText(key) {
  const r = HERB_DOSE[key];
  return r ? r[0] + '–' + r[1] + 'g' : '—';
}

function doseIsValid(key, dose) {
  const r = HERB_DOSE[key];
  const n = Number(dose);
  return !!r && Number.isFinite(n) && n > 0 && n >= r[0] && n <= r[1];
}

/* ---------- 药池字母排序（不按功效分类，避免提示功效） ---------- */
// HERBS 的 key 基本就是药名拼音；个别拼写不规范的在这里修正，仅用于排序。
const HERB_PINYIN_FIX = { dangui: 'danggui', shudi: 'shudihuang', shengdi: 'shengdihuang' };
function herbPinyin(key) { return HERB_PINYIN_FIX[key] || key; }
function herbLetter(key) { return herbPinyin(key).charAt(0).toUpperCase(); }
function herbKeysSorted() {
  return Object.keys(HERBS).slice().sort((a, b) => {
    const pa = herbPinyin(a), pb = herbPinyin(b);
    return pa < pb ? -1 : pa > pb ? 1 : 0;
  });
}
function herbLetters() {
  const set = [];
  Object.keys(HERBS).forEach((k) => {
    const l = herbLetter(k);
    if (set.indexOf(l) < 0) set.push(l);
  });
  return set.sort();
}

/* ---------- 方剂库（组成 + 君臣佐使 + 方义） ---------- */
const FORMULAS = {
  mahuanggtang: {
    name: '麻黄汤', source: '《伤寒论》',
    composition: [
      { herb: 'mahuang', role: '君' },
      { herb: 'guizhi', role: '臣' },
      { herb: 'xingren', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '麻黄发汗解表、宣肺平喘，针对风寒表实之主病，为君药；桂枝解肌散寒、助麻黄发汗，为臣药；' +
      '杏仁降肺气、助麻黄平喘，为佐药；炙甘草调和诸药、缓麻桂峻烈之性，为使药。' +
      '全方为辛温发汗之峻剂，服后汗出邪去。',
  },
  guizhitang: {
    name: '桂枝汤', source: '《伤寒论》',
    composition: [
      { herb: 'guizhi', role: '君' },
      { herb: 'baishao', role: '臣' },
      { herb: 'shengjiang', role: '佐' },
      { herb: 'dazao', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '桂枝解肌发表、温通卫阳，为君药；白芍敛阴和营，与桂枝一散一收，调和营卫，为臣药；' +
      '生姜助桂枝发散、大枣助白芍和营，共为佐药；' +
      '炙甘草调和诸药、合桂枝辛甘化阳、合白芍酸甘化阴，为使药。本方为调和营卫之祖方。' +
      '全方发中有敛、敛中有发，温而不燥。',
  },
  yinqiaosan: {
    name: '银翘散', source: '《温病条辨》',
    composition: [
      { herb: 'lianqiao', role: '君' },
      { herb: 'jinhua', role: '君' },
      { herb: 'bohe', role: '臣' },
      { herb: 'niubangzi', role: '臣' },
      { herb: 'jingjie', role: '臣' },
      { herb: 'dandouchi', role: '臣' },
      { herb: 'jiegeng', role: '佐' },
      { herb: 'zhuye', role: '佐' },
      { herb: 'lugen', role: '使' },
      { herb: 'shenggancao', role: '使' },
    ],
    explanation:
      '连翘、金银花清热解毒、轻宣透表，共为君药；薄荷、牛蒡子疏散风热、清利咽喉，' +
      '荆芥、淡豆豉辛散透邪，共为臣药；桔梗宣肺利咽、竹叶清上焦之热，为佐药；' +
      '生甘草调和诸药，芦根清热生津，共为使药。本方为辛凉平剂，邪在卫分、初起最宜。',
  },
  sangjuyin: {
    name: '桑菊饮', source: '《温病条辨》',
    composition: [
      { herb: 'sangye', role: '君' },
      { herb: 'juhua', role: '君' },
      { herb: 'lianqiao', role: '臣' },
      { herb: 'xingren', role: '臣' },
      { herb: 'bohe', role: '佐' },
      { herb: 'jiegeng', role: '佐' },
      { herb: 'shenggancao', role: '使' },
      { herb: 'lugen', role: '使' },
    ],
    explanation:
      '桑叶、菊花清透肺络风热、平肝明目，共为君药；连翘清热解毒，杏仁降气止咳，共为臣药；' +
      '薄荷助君药疏散风热，桔梗宣肺利咽、与杏仁一宣一降，共为佐药；甘草、芦根清热生津、' +
      '调和诸药，为使药。本方为辛凉轻剂，药力较银翘散轻，尤宜风温初起、咳嗽为主者。',
  },
  sijunzitang: {
    name: '四君子汤', source: '《太平惠民和剂局方》',
    composition: [
      { herb: 'renshen', role: '君' },
      { herb: 'baizhu', role: '臣' },
      { herb: 'fuling', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '人参大补元气、健脾养胃，为君药；白术健脾燥湿，助君药益气健脾，为臣药；' +
      '茯苓健脾渗湿，合白术健脾祛湿而不复伤正，为佐药；炙甘草益气和中、调和诸药，为使药。' +
      '全方药性平和，为补气第一方，后世补气健脾诸方多由此化裁。',
  },
  xiaoyaosan: {
    name: '逍遥散', source: '《太平惠民和剂局方》',
    composition: [
      { herb: 'chaihu', role: '君' },
      { herb: 'dangui', role: '臣' },
      { herb: 'baishao', role: '臣' },
      { herb: 'baizhu', role: '佐' },
      { herb: 'fuling', role: '佐' },
      { herb: 'bohe', role: '佐' },
      { herb: 'shengjiang', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '柴胡疏肝解郁、条达肝气，为君药；当归养血和血，白芍养血柔肝、缓急止痛，共为臣药；' +
      '白术、茯苓健脾祛湿，使运化有权、土旺以抑木，薄荷助柴胡疏肝，生姜（原方用煨姜）温中和胃，共为佐药；' +
      '炙甘草调和诸药，为使药。全方疏肝解郁、养血健脾，肝脾并治。' +
      '（注：原方佐药用煨姜，此处以生姜代之。）',
  },
  liuweidihuangwan: {
    name: '六味地黄丸', source: '《小儿药证直诀》',
    composition: [
      { herb: 'shudi', role: '君' },
      { herb: 'shanzhuyu', role: '臣' },
      { herb: 'shanyao', role: '臣' },
      { herb: 'zexie', role: '佐' },
      { herb: 'mudanpi', role: '佐' },
      { herb: 'fuling', role: '佐' },
    ],
    explanation:
      '熟地黄滋阴补肾、填精益髓，为君药；山茱萸补肝肾、涩精，山药补脾固肾，共为臣药；' +
      '泽泻泄肾浊、牡丹皮清虚热、茯苓渗脾湿，三药合为"三泻"，制约三补之滋腻，使补而不滞，' +
      '共为佐药。全方三补三泻，为滋补肾阴的基础方。',
  },
  tianmagoutengyin: {
    name: '天麻钩藤饮（简化）', source: '《杂病证治新义》',
    composition: [
      { herb: 'tianma', role: '君' },
      { herb: 'gouteng', role: '君' },
      { herb: 'shijueming', role: '臣' },
      { herb: 'baishao', role: '佐' },
      { herb: 'fuling', role: '佐' },
    ],
    explanation:
      '天麻、钩藤平肝熄风，针对肝阳上亢、风阳上扰之主病，共为君药；' +
      '石决明平肝潜阳、清肝明目，助君药镇潜肝阳，为臣药；' +
      '白芍养血柔肝、平抑肝阳，茯苓健脾宁心、安神定志，共为佐药。' +
      '肝阳得平，则眩晕头痛自止。（注：原方尚含山栀、黄芩、杜仲、桑寄生、夜交藤等，' +
      '游戏药池未收录，此处作简化处理。）',
  },
  erchengtang: {
    name: '二陈汤', source: '《太平惠民和剂局方》',
    composition: [
      { herb: 'banxia', role: '君' },
      { herb: 'chenpi', role: '臣' },
      { herb: 'fuling', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '半夏燥湿化痰、降逆和胃，为君药；陈皮理气行滞、燥湿化痰，治痰先理气，为臣药；' +
      '茯苓健脾渗湿，使湿去则痰无由而生，为佐药；炙甘草调和诸药，为使药。' +
      '全方燥湿化痰、理气和中，为治湿痰之基础方。（注：原方煎服时加生姜、乌梅，游戏未计入组成。）',
  },
  maxingshigantang: {
    name: '麻杏石甘汤', source: '《伤寒论》',
    composition: [
      { herb: 'mahuang', role: '君' },
      { herb: 'shigao', role: '臣' },
      { herb: 'xingren', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '麻黄辛温宣肺、平喘，为君药；石膏辛甘大寒，清泄肺热，与麻黄相配，一温一寒，' +
      '宣肺而不助热、清肺而不留邪，为臣药；杏仁降肺气、止咳平喘，为佐药；' +
      '炙甘草益气和中、调和诸药，为使药。全方辛凉宣泄、清肺平喘。',
  },
  xiaochaihutang: {
    name: '小柴胡汤', source: '《伤寒论》',
    composition: [
      { herb: 'chaihu', role: '君' },
      { herb: 'huangqin', role: '臣' },
      { herb: 'banxia', role: '佐' },
      { herb: 'renshen', role: '佐' },
      { herb: 'shengjiang', role: '佐' },
      { herb: 'dazao', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '柴胡疏解少阳半表之邪、条达气机，为君药；黄芩清泄少阳半里之热，为臣药；' +
      '半夏、生姜和胃降逆止呕，人参、大枣益气健脾、扶正祛邪，共为佐药；' +
      '炙甘草调和诸药，为使药。全方寒温并用、攻补兼施，为和解少阳之代表方。',
  },
  siwutang: {
    name: '四物汤', source: '《仙授理伤续断秘方》',
    composition: [
      { herb: 'shudi', role: '君' },
      { herb: 'dangui', role: '臣' },
      { herb: 'baishao', role: '臣' },
      { herb: 'chuanxiong', role: '佐' },
    ],
    explanation:
      '熟地黄甘温味厚，滋阴养血、填精益髓，为君药；当归补血活血，白芍养血柔肝，共为臣药；' +
      '川芎活血行气，使地、归、芍补而不滞，为佐药。' +
      '四药相配，补血而不滞血、行血而不伤血，为补血调血之基础方。',
  },
  huanglianjiedutang: {
    name: '黄连解毒汤', source: '《外台秘要》',
    composition: [
      { herb: 'huanglian', role: '君' },
      { herb: 'huangqin', role: '臣' },
      { herb: 'huangbo', role: '佐' },
      { herb: 'zhizi', role: '使' },
    ],
    explanation:
      '黄连清泻心火、兼泻中焦之火，为君药；黄芩清上焦肺热，为臣药；' +
      '黄柏泻下焦之火，为佐药；栀子通泻三焦之火，引热从小便而出，为使药。' +
      '四药合用，苦寒直折，泻火解毒。',
  },
  yupingfengsan: {
    name: '玉屏风散', source: '《医方类聚》',
    composition: [
      { herb: 'huangqi', role: '君' },
      { herb: 'baizhu', role: '臣' },
      { herb: 'fangfeng', role: '佐' },
    ],
    explanation:
      '黄芪益气固表止汗，为君药；白术健脾益气、助黄芪益气固表，为臣药；' +
      '防风祛风解表，与黄芪相伍，散不伤正、补不留邪，为佐药。' +
      '三药合用，益气固表而不留邪，祛风解表而不伤正，为固表止汗之常用方。',
  },
  shashenmaidongtang: {
    name: '沙参麦冬汤（简化）', source: '《温病条辨》',
    composition: [
      { herb: 'shashen', role: '君' },
      { herb: 'maidong', role: '君' },
      { herb: 'tianhuafen', role: '佐' },
      { herb: 'sangye', role: '佐' },
      { herb: 'shenggancao', role: '使' },
    ],
    explanation:
      '沙参、麦冬清养肺胃、生津润燥，共为君药；天花粉清热生津，桑叶轻清宣肺、清肺润燥，共为佐药；' +
      '生甘草清热和中、调和诸药，为使药。全方清养肺胃、润燥生津。' +
      '（注：原方尚含玉竹、生扁豆，游戏药池未收录，作简化处理。）',
  },
  xiaojinglongtang: {
    name: '小青龙汤', source: '《伤寒论》',
    composition: [
      { herb: 'mahuang', role: '君' },
      { herb: 'guizhi', role: '君' },
      { herb: 'ganjiang', role: '臣' },
      { herb: 'xixin', role: '臣' },
      { herb: 'wuweizi', role: '佐' },
      { herb: 'baishao', role: '佐' },
      { herb: 'banxia', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '麻黄、桂枝发汗解表、宣肺平喘，共为君药；干姜、细辛温肺散寒化饮，共为臣药；' +
      '五味子敛肺止咳、白芍养血敛阴、半夏燥湿化痰降逆，共为佐药；炙甘草调和诸药，为使药。' +
      '全方解表散寒、温肺化饮，适用于外寒里饮之证。' +
      '（注：不同教材对君臣佐使的划分略有出入，此处按常用版本。）',
  },
  banxiaxiexintang: {
    name: '半夏泻心汤', source: '《伤寒论》',
    composition: [
      { herb: 'banxia', role: '君' },
      { herb: 'huangqin', role: '臣' },
      { herb: 'huanglian', role: '臣' },
      { herb: 'ganjiang', role: '佐' },
      { herb: 'renshen', role: '佐' },
      { herb: 'dazao', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '半夏消痞散结、和胃降逆，为君药；黄芩、黄连清泄中焦之热，为臣药；' +
      '干姜温中散寒，人参、大枣补益脾胃，共为佐药；炙甘草调和诸药，为使药。' +
      '全方寒热并用、辛开苦降、补泻兼施，为调和寒热、消痞和胃之代表方。',
  },
  danzhixiaoyaosan: {
    name: '丹栀逍遥散', source: '《内科摘要》',
    composition: [
      { herb: 'chaihu', role: '君' },
      { herb: 'baishao', role: '臣' },
      { herb: 'dangui', role: '臣' },
      { herb: 'mudanpi', role: '佐' },
      { herb: 'zhizi', role: '佐' },
      { herb: 'baizhu', role: '佐' },
      { herb: 'fuling', role: '佐' },
      { herb: 'bohe', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '柴胡疏肝解郁、条达肝气，为君药；白芍养血柔肝、缓急止痛，当归养血和血，共为臣药；' +
      '牡丹皮、栀子清肝泻火、凉血除烦，白术、茯苓健脾祛湿，薄荷助柴胡疏肝散热，共为佐药；' +
      '炙甘草调和诸药，为使药。全方在逍遥散基础上加丹皮、栀子，疏肝解郁、清热凉血。',
  },
  buzhongyiqitan: {
    name: '补中益气汤', source: '《脾胃论》',
    composition: [
      { herb: 'huangqi', role: '君' },
      { herb: 'renshen', role: '臣' },
      { herb: 'baizhu', role: '臣' },
      { herb: 'shenggancao', role: '佐' },
      { herb: 'dangui', role: '佐' },
      { herb: 'chenpi', role: '佐' },
      { herb: 'shengma', role: '佐' },
      { herb: 'chaihu', role: '佐' },
    ],
    explanation:
      '黄芪补中益气、升阳固表，为君药；人参、白术、炙甘草补气健脾，为臣药；' +
      '当归养血和营，陈皮理气和胃、使补而不滞，升麻、柴胡升举清阳，共为佐药。' +
      '全方补中益气、升阳举陷，为治中气下陷、气虚发热之代表方。',
  },
  pingwusan: {
    name: '平胃散', source: '《太平惠民和剂局方》',
    composition: [
      { herb: 'cangzhu', role: '君' },
      { herb: 'houpo', role: '臣' },
      { herb: 'chenpi', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '苍术燥湿健脾、运脾和胃，为君药；厚朴行气除满、燥湿消胀，为臣药；' +
      '陈皮理气和胃、燥湿化痰，为佐药；炙甘草调和诸药，为使药。' +
      '全方燥湿运脾、行气和胃，为治湿滞脾胃之基础方。',
  },
  baohewan: {
    name: '保和丸', source: '《丹溪心法》',
    composition: [
      { herb: 'shanzha', role: '君' },
      { herb: 'shenqu', role: '臣' },
      { herb: 'laifuzi', role: '臣' },
      { herb: 'banxia', role: '佐' },
      { herb: 'chenpi', role: '佐' },
      { herb: 'fuling', role: '佐' },
      { herb: 'lianqiao', role: '使' },
    ],
    explanation:
      '山楂消一切饮食积滞，尤善消肉食油腻，为君药；神曲消食健脾、化酒食之积，' +
      '莱菔子消食下气、消面食痰气之积，共为臣药；半夏、陈皮和胃降逆、理气化滞，' +
      '茯苓健脾渗湿，连翘散结清热，共为佐使药。全方消食和胃、理气化滞。',
  },
  xuefuzuyutang: {
    name: '血府逐瘀汤', source: '《医林改错》',
    composition: [
      { herb: 'taoren', role: '君' },
      { herb: 'honghua', role: '臣' },
      { herb: 'dangui', role: '臣' },
      { herb: 'chishao', role: '佐' },
      { herb: 'chuanxiong', role: '佐' },
      { herb: 'jiegeng', role: '佐' },
      { herb: 'chaihu', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '桃仁活血祛瘀，为君药；红花活血通经、散瘀止痛，当归养血活血，共为臣药；' +
      '赤芍、川芎助活血行气，桔梗载药上行、宣肺利气，柴胡疏肝解郁、调畅气机，' +
      '共为佐药；炙甘草调和诸药，为使药。全方活血化瘀、行气止痛。',
  },
  wulingsan: {
    name: '五苓散', source: '《伤寒论》',
    composition: [
      { herb: 'zhuling', role: '君' },
      { herb: 'fuling', role: '臣' },
      { herb: 'zexie', role: '佐' },
      { herb: 'baizhu', role: '佐' },
      { herb: 'guizhi', role: '使' },
    ],
    explanation:
      '猪苓利水渗湿，为君药；茯苓、泽泻助猪苓利水渗湿，共为臣药；' +
      '白术健脾燥湿、运化水湿，为佐药；桂枝温阳化气、解表散寒，使气化则水行，为使药。' +
      '全方利水渗湿、温阳化气，为治水湿内停之常用方。',
  },
  zhenwutang: {
    name: '真武汤', source: '《伤寒论》',
    composition: [
      { herb: 'fuzi', role: '君' },
      { herb: 'fuling', role: '臣' },
      { herb: 'baizhu', role: '佐' },
      { herb: 'baishao', role: '佐' },
      { herb: 'shengjiang', role: '使' },
    ],
    explanation:
      '附子温肾助阳、化气行水，为君药；茯苓利水渗湿、健脾宁心，为臣药；' +
      '白术健脾燥湿、助运化，白芍敛阴缓急、利小便，共为佐药；生姜温散水气、助附子温阳，为使药。' +
      '全方温阳利水，为治阳虚水泛之代表方。',
  },
  qingweisan: {
    name: '清胃散', source: '《兰室秘藏》',
    composition: [
      { herb: 'huanglian', role: '君' },
      { herb: 'shengma', role: '臣' },
      { herb: 'mudanpi', role: '佐' },
      { herb: 'shengdi', role: '佐' },
      { herb: 'dangui', role: '使' },
    ],
    explanation:
      '黄连清泻胃火，为君药；升麻清热解毒、引药上行，兼散火郁，为臣药；' +
      '牡丹皮凉血活血，生地黄凉血滋阴，共为佐药；当归养血活血，引药入血分，为使药。' +
      '全方清胃凉血，为治胃火牙痛之常用方。',
  },
  daodisan: {
    name: '导赤散', source: '《小儿药证直诀》',
    composition: [
      { herb: 'shengdi', role: '君' },
      { herb: 'mutong', role: '臣' },
      { herb: 'zhuye', role: '佐' },
      { herb: 'shenggancao', role: '使' },
    ],
    explanation:
      '生地黄清热凉血、养阴生津，为君药；木通清心降火、利水通淋，为臣药；' +
      '竹叶清心除烦、引热下行，为佐药；生甘草清热解毒、调和诸药，为使药。' +
      '全方清心养阴、利水通淋，为治心火上炎、热淋之常用方。',
  },
  liujunzitang: {
    name: '六君子汤', source: '《医学正传》',
    composition: [
      { herb: 'renshen', role: '君' },
      { herb: 'baizhu', role: '臣' },
      { herb: 'fuling', role: '佐' },
      { herb: 'chenpi', role: '佐' },
      { herb: 'banxia', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '人参益气健脾，为君药；白术健脾燥湿，助君益气，为臣药；' +
      '茯苓健脾渗湿，陈皮理气化痰，半夏燥湿化痰、降逆和胃，共为佐药；' +
      '炙甘草益气和中、调和诸药，为使药。即四君子汤加陈皮、半夏，' +
      '全方益气健脾、燥湿化痰，为治脾虚痰湿之常用方。',
  },
  guipitang: {
    name: '归脾汤', source: '《正体类要》',
    composition: [
      { herb: 'huangqi', role: '君' },
      { herb: 'renshen', role: '君' },
      { herb: 'baizhu', role: '君' },
      { herb: 'dangui', role: '臣' },
      { herb: 'longyanrou', role: '臣' },
      { herb: 'fuling', role: '佐' },
      { herb: 'yuanzhi', role: '佐' },
      { herb: 'suanzaoren', role: '佐' },
      { herb: 'muxiang', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '黄芪补脾益气、固表，人参益气生血，白术健脾燥湿，三药共为君药；' +
      '当归养血和血，龙眼肉补心脾、益气血，共为臣药；' +
      '茯苓、远志、酸枣仁宁心安神，木香理气醒脾、使补而不滞，共为佐药；' +
      '炙甘草益气和中、调和诸药，为使药。全方益气补血、健脾养心，为治心脾两虚、气血不足之常用方。' +
      '（注：原方煎加生姜、大枣，游戏未计入组成。）',
  },
  suanzaorentang: {
    name: '酸枣仁汤', source: '《金匮要略》',
    composition: [
      { herb: 'suanzaoren', role: '君' },
      { herb: 'zhimu', role: '臣' },
      { herb: 'fuling', role: '臣' },
      { herb: 'chuanxiong', role: '佐' },
      { herb: 'shenggancao', role: '使' },
    ],
    explanation:
      '酸枣仁养血补肝、宁心安神，为君药；知母滋阴润燥、清热除烦，茯苓健脾宁心、渗湿安神，共为臣药；' +
      '川芎调畅气血、疏肝解郁，与酸枣仁配伍，酸收辛散，相反相成，为佐药；生甘草清热和药，为使药。' +
      '全方养血安神、清热除烦，为治肝血不足、虚热内扰之失眠的常用方。',
  },
  banxiahoupotang: {
    name: '半夏厚朴汤', source: '《金匮要略》',
    composition: [
      { herb: 'banxia', role: '君' },
      { herb: 'houpo', role: '臣' },
      { herb: 'fuling', role: '佐' },
      { herb: 'shengjiang', role: '佐' },
      { herb: 'zisu', role: '佐' },
    ],
    explanation:
      '半夏化痰散结、降逆和胃，为君药；厚朴行气开郁、下气除满，为臣药；' +
      '茯苓健脾渗湿，助半夏化痰；生姜和胃止呕、制半夏之毒；紫苏芳香行气、宣通郁结，三药共为佐药。' +
      '全方行气散结、降逆化痰，为治痰气郁结之梅核气的代表方。',
  },
  yuejumowan: {
    name: '越鞠丸', source: '《丹溪心法》',
    composition: [
      { herb: 'xiangfu', role: '君' },
      { herb: 'chuanxiong', role: '臣' },
      { herb: 'cangzhu', role: '臣' },
      { herb: 'zhizi', role: '佐' },
      { herb: 'shenqu', role: '佐' },
    ],
    explanation:
      '香附行气解郁，以治气郁，为君药；川芎活血行气以治血郁，苍术燥湿健脾以治湿郁，共为臣药；' +
      '栀子清热泻火以治火郁，神曲消食和胃以治食郁，共为佐药。' +
      '气行则血行、湿化、火清、食消，故方中以行气解郁为主，五药合用，共奏行气解郁之功。',
  },
  yunvjian: {
    name: '玉女煎', source: '《景岳全书》',
    composition: [
      { herb: 'shigao', role: '君' },
      { herb: 'shudi', role: '臣' },
      { herb: 'zhimu', role: '佐' },
      { herb: 'maidong', role: '佐' },
      { herb: 'niuxi', role: '佐' },
    ],
    explanation:
      '石膏辛甘大寒，清胃热，为君药；熟地黄甘苦微温，滋肾阴、填精血，为臣药；' +
      '知母苦寒质润，助石膏清胃热；麦冬甘寒，助熟地黄滋养肾阴；牛膝引血下行、导热下行，共为佐药。' +
      '全方清胃热、滋肾阴，为治胃热阴虚之牙痛、齿衄的常用方。',
  },
  shengmaisan: {
    name: '生脉散', source: '《医学启源》',
    composition: [
      { herb: 'renshen', role: '君' },
      { herb: 'maidong', role: '臣' },
      { herb: 'wuweizi', role: '佐' },
    ],
    explanation:
      '人参益气生津、固脱，为君药；麦冬养阴生津、清热润燥，为臣药；' +
      '五味子敛阴止汗、生津止渴，为佐药。三药合用，一补一润一敛，' +
      '全方益气生津、敛阴止汗，为治气阴两伤之常用方。',
  },
  sinitang: {
    name: '四逆汤', source: '《伤寒论》',
    composition: [
      { herb: 'fuzi', role: '君' },
      { herb: 'ganjiang', role: '臣' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '附子大辛大热，回阳救逆、温肾助阳，为君药；干姜辛热，温中散寒、助阳通脉，与附子相须为用，为臣药；' +
      '炙甘草益气和中、调和诸药，又能缓姜附燥烈之性，为使药。' +
      '全方回阳救逆，为治心肾阳衰、四肢厥冷、脉微欲绝之少阴病代表方。' +
      '（注：附子有毒，临床须制用、先煎久煎；本游戏仅作学习示意。）',
  },
  huangqiguizhiwuwutang: {
    name: '黄芪桂枝五物汤', source: '《金匮要略》',
    composition: [
      { herb: 'huangqi', role: '君' },
      { herb: 'guizhi', role: '臣' },
      { herb: 'baishao', role: '臣' },
      { herb: 'shengjiang', role: '佐' },
      { herb: 'dazao', role: '佐' },
    ],
    explanation:
      '黄芪补气固表、振奋卫阳，为君药；桂枝温经通痹，白芍养血和营，两药相配调和营卫，共为臣药；' +
      '生姜温通阳气、助桂枝散寒，大枣养血益气、助白芍和营，共为佐药。' +
      '全方益气温经、和血通痹，为治气虚血痹之肌肤麻木不仁的常用方。' +
      '（注：由桂枝汤去甘草、倍生姜，加黄芪而成。）',
  },
  gegenqinliantang: {
    name: '葛根芩连汤', source: '《伤寒论》',
    composition: [
      { herb: 'gegen', role: '君' },
      { herb: 'huangqin', role: '臣' },
      { herb: 'huanglian', role: '臣' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '葛根解表清热、升发脾胃清阳而止泻，为君药；黄芩、黄连清热燥湿、厚肠止泻，共为臣药；' +
      '炙甘草缓急和中、调和诸药，为使药。全方解表清里，' +
      '为治表证未解、邪热入里之下利证的代表方。',
  },
  tongxieyaofang: {
    name: '痛泻要方', source: '《丹溪心法》',
    composition: [
      { herb: 'baizhu', role: '君' },
      { herb: 'baishao', role: '臣' },
      { herb: 'chenpi', role: '佐' },
      { herb: 'fangfeng', role: '佐' },
    ],
    explanation:
      '白术健脾燥湿、益气止泻，为君药；白芍养血柔肝、缓急止痛，为臣药；' +
      '陈皮理气醒脾、燥湿和中，为佐药；防风祛湿升脾、散肝郁，伍白芍以舒肝脾，为佐药。' +
      '全方补脾柔肝、祛湿止泻，为治肝脾不和之痛泻的常用方。',
  },
  taohongsiwutang: {
    name: '桃红四物汤', source: '《医宗金鉴》',
    composition: [
      { herb: 'shudi', role: '君' },
      { herb: 'dangui', role: '臣' },
      { herb: 'baishao', role: '臣' },
      { herb: 'chuanxiong', role: '佐' },
      { herb: 'taoren', role: '佐' },
      { herb: 'honghua', role: '佐' },
    ],
    explanation:
      '熟地黄滋阴养血，为君药；当归补血活血，白芍养血柔肝，共为臣药；' +
      '川芎活血行气，桃仁、红花活血化瘀，共为佐药。' +
      '全方养血活血，使血虚得补、瘀血得行，为治血虚兼瘀之月经不调、痛经的常用方。',
  },
  zhibaidihuangwan: {
    name: '知柏地黄丸', source: '《医宗金鉴》',
    composition: [
      { herb: 'shudi', role: '君' },
      { herb: 'shanzhuyu', role: '臣' },
      { herb: 'shanyao', role: '臣' },
      { herb: 'zhimu', role: '佐' },
      { herb: 'huangbo', role: '佐' },
      { herb: 'zexie', role: '佐' },
      { herb: 'mudanpi', role: '佐' },
      { herb: 'fuling', role: '佐' },
    ],
    explanation:
      '即六味地黄丸加知母、黄柏。熟地黄滋阴补肾、填精益髓，为君药；' +
      '山茱萸补肝肾、涩精，山药补脾固肾，共为臣药；' +
      '知母、黄柏滋阴降火，泽泻泄肾浊，牡丹皮清虚热，茯苓渗脾湿，共为佐药。' +
      '全方滋阴降火，为治阴虚火旺之潮热盗汗、耳鸣遗精的常用方。',
  },
  jinguishenqiwan: {
    name: '金匮肾气丸', source: '《金匮要略》',
    composition: [
      { herb: 'shudi', role: '君' },
      { herb: 'shanyao', role: '臣' },
      { herb: 'shanzhuyu', role: '臣' },
      { herb: 'zexie', role: '佐' },
      { herb: 'mudanpi', role: '佐' },
      { herb: 'fuling', role: '佐' },
      { herb: 'guizhi', role: '佐' },
      { herb: 'fuzi', role: '佐' },
    ],
    explanation:
      '即六味地黄丸加桂枝、附子。熟地黄滋阴补肾，为君药；' +
      '山药、山茱萸补脾肾、涩精气，共为臣药；' +
      '泽泻、牡丹皮、茯苓渗湿泄浊、清虚热，桂枝、附子温补肾阳、鼓舞肾气，共为佐药。' +
      '全方阴阳并补、以补阳为主，温补肾阳，为治肾阳不足之腰膝酸冷、小便不利或频数的常用方。',
  },
  banxiabaizhutianmatang: {
    name: '半夏白术天麻汤', source: '《医学心悟》',
    composition: [
      { herb: 'banxia', role: '君' },
      { herb: 'tianma', role: '臣' },
      { herb: 'baizhu', role: '臣' },
      { herb: 'fuling', role: '佐' },
      { herb: 'chenpi', role: '佐' },
      { herb: 'shengjiang', role: '佐' },
      { herb: 'dazao', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '半夏燥湿化痰、降逆止呕，天麻平肝熄风止眩，半夏为君，天麻为臣；' +
      '白术健脾燥湿，茯苓健脾渗湿，陈皮理气化痰，生姜、大枣和胃调中，共为佐药；' +
      '炙甘草调和诸药，为使药。全方化痰息风、健脾和胃，为治风痰上扰之眩晕头痛的常用方。',
  },
  chuanxiongtiaosan: {
    name: '川芎茶调散', source: '《太平惠民和剂局方》',
    composition: [
      { herb: 'chuanxiong', role: '君' },
      { herb: 'bohe', role: '臣' },
      { herb: 'jingjie', role: '臣' },
      { herb: 'baizhi', role: '佐' },
      { herb: 'qianghuo', role: '佐' },
      { herb: 'xixin', role: '佐' },
      { herb: 'fangfeng', role: '佐' },
      { herb: 'shenggancao', role: '使' },
    ],
    explanation:
      '川芎辛温升散，善行少阳、厥阴经，为治头痛要药，为君药；' +
      '薄荷、荆芥辛散疏风、清利头目，共为臣药；' +
      '白芷、羌活、细辛、防风疏风散寒、通络止痛，分治阳明、太阳、少阴经头痛，共为佐药；' +
      '生甘草调和诸药，为使药。全方疏风散寒、止痛，为治外感风邪头痛的常用方。',
  },

  /* ========== 同证类方扩展（30 首） ==========
   * 供「一案多方」使用：同一病证可因兼夹不同而选用不同方剂，
   * 下列方剂录入后，病例的 altFormulas 可以把它们列为可接受答案。 */
  jingfangbaidusan: {
    name: '荆防败毒散', source: '《摄生众妙方》',
    composition: [
      { herb: 'jingjie', role: '君' },
      { herb: 'fangfeng', role: '臣' },
      { herb: 'qianghuo', role: '臣' },
      { herb: 'chaihu', role: '臣' },
      { herb: 'duhuo', role: '佐' },
      { herb: 'qianhu', role: '佐' },
      { herb: 'chuanxiong', role: '佐' },
      { herb: 'zhiqiao', role: '佐' },
      { herb: 'fuling', role: '佐' },
      { herb: 'jiegeng', role: '佐' },
      { herb: 'shenggancao', role: '使' },
    ],
    explanation:
      '荆芥、防风辛温发散、解表祛风，为君药；羌活、柴胡、前胡疏解表邪、宣肺化痰，共为臣药；' +
      '独活祛风除湿、通痹止痛，川芎活血行气、祛风止痛，枳壳理气宽中，茯苓健脾渗湿，桔梗宣肺利咽，共为佐药；' +
      '生甘草调和诸药，为使药。全方发汗解表、散风祛湿，适用于外感风寒夹湿，恶寒发热、无汗、头身重痛、咳嗽有痰者。',
  },
  congchijiegengtang: {
    name: '葱豉桔梗汤', source: '《重订通俗伤寒论》',
    composition: [
      { herb: 'congbai', role: '君' },
      { herb: 'dandouchi', role: '臣' },
      { herb: 'bohe', role: '臣' },
      { herb: 'zhizi', role: '佐' },
      { herb: 'jiegeng', role: '佐' },
      { herb: 'zhuye', role: '佐' },
      { herb: 'shenggancao', role: '使' },
    ],
    explanation:
      '葱白辛温通阳、发汗解表，淡豆豉解表除烦，二药相合为君；薄荷疏散风热、清利头目，为臣药；' +
      '栀子清热泻火，桔梗宣肺利咽，竹叶清热除烦，共为佐药；生甘草调和诸药，为使药。' +
      '全方辛凉解表、疏风清热，用于外感风热初起，发热头痛、咽痛口渴者。',
  },
  yigongsan: {
    name: '异功散', source: '《小儿药证直诀》',
    composition: [
      { herb: 'renshen', role: '君' },
      { herb: 'baizhu', role: '臣' },
      { herb: 'fuling', role: '佐' },
      { herb: 'chenpi', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '本方即四君子汤加陈皮。人参益气健脾为君；白术健脾燥湿为臣；茯苓健脾渗湿、陈皮理气健脾和中，共为佐药；' +
      '炙甘草益气和中、调和诸药，为使药。全方益气健脾、行气化滞，适用于脾胃气虚兼气滞，食少便溏、胸脘痞闷、食后腹胀者。',
  },
  sinisan: {
    name: '四逆散', source: '《伤寒论》',
    composition: [
      { herb: 'chaihu', role: '君' },
      { herb: 'baishao', role: '臣' },
      { herb: 'zhishi', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '柴胡升发阳气、疏肝解郁，为君药；白芍养血敛阴、柔肝止痛，为臣药；' +
      '枳实破气消痞、与柴胡一升一降，为佐药；炙甘草调和诸药，为使药。' +
      '全方透邪解郁、疏肝理脾，用于肝脾气郁、胁肋胀痛、腹痛泄泻、脉弦者。',
  },
  qijudihuangwan: {
    name: '杞菊地黄丸', source: '《医级》',
    composition: [
      { herb: 'shudi', role: '君' },
      { herb: 'shanzhuyu', role: '臣' },
      { herb: 'shanyao', role: '臣' },
      { herb: 'gouqizi', role: '佐' },
      { herb: 'juhua', role: '佐' },
      { herb: 'zexie', role: '佐' },
      { herb: 'mudanpi', role: '佐' },
      { herb: 'fuling', role: '佐' },
    ],
    explanation:
      '本方即六味地黄丸加枸杞子、菊花。熟地黄滋阴补肾、填精益髓为君；山茱萸、山药补益肝肾、健脾固精为臣；' +
      '枸杞子滋补肝肾、益精明目，菊花清肝明目、平肝潜阳，泽泻、牡丹皮、茯苓泄浊清热、渗湿健脾，共为佐药。' +
      '全方滋肾养肝明目，用于肝肾阴虚、两目昏花、视物模糊、眼睛干涩者。',
  },
  sanziyangqintang: {
    name: '三子养亲汤', source: '《韩氏医通》',
    composition: [
      { herb: 'zisuzi', role: '君' },
      { herb: 'baijiezi', role: '臣' },
      { herb: 'laifuzi', role: '佐' },
    ],
    explanation:
      '紫苏子降气化痰、止咳平喘，为君药；白芥子温肺化痰、利气散结，为臣药；莱菔子消食导滞、降气化痰，为佐药。' +
      '三药皆能化痰，而紫苏子长于降气，白芥子长于豁痰，莱菔子长于消食，合而用之，温肺化痰、降气消食，' +
      '适用于痰壅气滞、咳嗽喘逆、痰多胸痞、食少难消者。',
  },
  xiebaisan: {
    name: '泻白散', source: '《小儿药证直诀》',
    composition: [
      { herb: 'sangbaipi', role: '君' },
      { herb: 'digupi', role: '臣' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '桑白皮清泻肺热、止咳平喘，为君药；地骨皮清肺降火、凉血除蒸，为臣药；炙甘草益气和中、调和诸药，为使药。' +
      '全方清泻肺热、止咳平喘，适用于肺中伏火、肺热咳嗽、气急喘促、皮肤蒸热、舌红苔黄者。' +
      '（原方煎服时入粳米一撮以养胃气，此处未计入组成。）',
  },
  maimendongtang: {
    name: '麦门冬汤', source: '《金匮要略》',
    composition: [
      { herb: 'maidong', role: '君' },
      { herb: 'renshen', role: '臣' },
      { herb: 'banxia', role: '佐' },
      { herb: 'jingmi', role: '佐' },
      { herb: 'dazao', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '麦门冬重用，滋养肺胃阴液、清降虚火，为君药；人参益气生津、扶助正气，为臣药；' +
      '半夏降逆化痰、开胃行津，粳米、大枣益气养胃，共为佐药；甘草调和诸药、合粳米大枣以养胃气，为使药。' +
      '全方滋养肺胃、降逆下气，适用于肺胃阴伤、虚火上炎，咳唾涎沫、咽干口燥、气逆而喘者。',
  },
  sheganmahuangtang: {
    name: '射干麻黄汤', source: '《金匮要略》',
    composition: [
      { herb: 'shegan', role: '君' },
      { herb: 'mahuang', role: '臣' },
      { herb: 'shengjiang', role: '臣' },
      { herb: 'xixin', role: '佐' },
      { herb: 'ziwan', role: '佐' },
      { herb: 'kuandonghua', role: '佐' },
      { herb: 'wuweizi', role: '佐' },
      { herb: 'banxia', role: '佐' },
      { herb: 'dazao', role: '使' },
    ],
    explanation:
      '射干清热解毒、消痰利咽，为君药；麻黄宣肺散寒、止咳平喘，生姜温肺散寒，共为臣药；' +
      '细辛温肺化饮，紫菀、款冬花润肺止咳，五味子敛肺止咳，半夏燥湿化痰，共为佐药；大枣调和药性，为使药。' +
      '全方宣肺散寒、下气化痰，适用于寒饮郁肺、咳而上气、喉中痰鸣如水鸡声者。',
  },
  gancaoxiexintang: {
    name: '甘草泻心汤', source: '《伤寒论》',
    composition: [
      { herb: 'zhigancao', role: '君' },
      { herb: 'huangqin', role: '臣' },
      { herb: 'huanglian', role: '臣' },
      { herb: 'ganjiang', role: '佐' },
      { herb: 'banxia', role: '佐' },
      { herb: 'dazao', role: '使' },
    ],
    explanation:
      '炙甘草重用，补中益气、缓急和中，为君药；黄芩、黄连苦寒泄热、燥湿消痞，为臣药；' +
      '干姜、半夏辛温散寒、和胃降逆，为佐药；大枣补脾和中，为使药。' +
      '全方益气和胃、消痞止利，适用于寒热错杂、脾胃虚弱、心下痞满、下利不止、干呕心烦者。' +
      '（《金匮要略》方中另有人参，可随证加入。）',
  },
  longdanxiegantang: {
    name: '龙胆泻肝汤', source: '《医方集解》',
    composition: [
      { herb: 'longdancao', role: '君' },
      { herb: 'huangqin', role: '臣' },
      { herb: 'zhizi', role: '臣' },
      { herb: 'zexie', role: '佐' },
      { herb: 'mutong', role: '佐' },
      { herb: 'cheqianzi', role: '佐' },
      { herb: 'dangui', role: '佐' },
      { herb: 'shengdi', role: '佐' },
      { herb: 'chaihu', role: '佐' },
      { herb: 'shenggancao', role: '使' },
    ],
    explanation:
      '龙胆草大苦大寒，泻肝胆实火、除下焦湿热，为君药；黄芩、栀子苦寒泻火、燥湿清热，为臣药；' +
      '泽泻、木通、车前子清利湿热，当归、生地黄养血滋阴，使邪去而阴不伤，柴胡疏肝解郁、引诸药入肝胆经，共为佐药；' +
      '甘草调和诸药，为使药。全方清肝胆实火、泻下焦湿热，适用于肝胆实火上炎或湿热下注，头痛目赤、胁痛口苦、小便淋浊、带下黄臭者。',
  },
  huoxiangzhengqisan: {
    name: '藿香正气散', source: '《太平惠民和剂局方》',
    composition: [
      { herb: 'huoxiang', role: '君' },
      { herb: 'zisu', role: '臣' },
      { herb: 'baizhi', role: '臣' },
      { herb: 'banxia', role: '佐' },
      { herb: 'chenpi', role: '佐' },
      { herb: 'baizhu', role: '佐' },
      { herb: 'fuling', role: '佐' },
      { herb: 'houpo', role: '佐' },
      { herb: 'dafupi', role: '佐' },
      { herb: 'jiegeng', role: '佐' },
      { herb: 'shengjiang', role: '佐' },
      { herb: 'dazao', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '藿香芳香化湿、解表散寒，为君药；紫苏、白芷解表散寒、芳香化湿，为臣药；' +
      '半夏、陈皮燥湿和胃、理气降逆，白术、茯苓健脾渗湿，厚朴、大腹皮行气化湿、宽中除满，桔梗宣肺利膈，生姜、大枣调和脾胃，共为佐药；' +
      '炙甘草调和诸药，为使药。全方解表化湿、理气和中，适用于外感风寒、内伤湿滞，恶寒发热、头痛胸闷、呕吐泄泻、舌苔白腻者。',
  },
  zhishidaozhiwan: {
    name: '枳实导滞丸', source: '《内外伤辨惑论》',
    composition: [
      { herb: 'dahuang', role: '君' },
      { herb: 'zhishi', role: '臣' },
      { herb: 'shenqu', role: '臣' },
      { herb: 'huangqin', role: '佐' },
      { herb: 'huanglian', role: '佐' },
      { herb: 'fuling', role: '佐' },
      { herb: 'zexie', role: '佐' },
      { herb: 'baizhu', role: '佐' },
    ],
    explanation:
      '大黄攻积泻热、通因通用，为君药；枳实行气消积，神曲消食和胃，共为臣药；' +
      '黄芩、黄连清热燥湿，茯苓、泽泻利水渗湿，白术健脾燥湿，共为佐药。' +
      '全方消导化积、清热祛湿，适用于湿热食积内阻肠胃，脘腹胀痛、下痢泄泻、大便秘结、小便短赤者。',
  },
  daqinglongtang: {
    name: '大青龙汤', source: '《伤寒论》',
    composition: [
      { herb: 'mahuang', role: '君' },
      { herb: 'guizhi', role: '臣' },
      { herb: 'shigao', role: '臣' },
      { herb: 'xingren', role: '佐' },
      { herb: 'shengjiang', role: '佐' },
      { herb: 'dazao', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '麻黄重用，辛温发汗、宣肺平喘，为君药；桂枝助麻黄发汗解表，石膏清泄里热、除烦躁，共为臣药；' +
      '杏仁降肺气、止咳平喘，生姜、大枣调和营卫，共为佐药；炙甘草调和诸药、缓麻桂峻烈之性，为使药。' +
      '全方发汗解表、兼清里热，适用于外感风寒、里热郁闭，恶寒发热、无汗烦躁、头身疼痛、脉浮紧者。',
  },
  jiuweiqianghuotang: {
    name: '九味羌活汤', source: '《此事难知》',
    composition: [
      { herb: 'qianghuo', role: '君' },
      { herb: 'fangfeng', role: '臣' },
      { herb: 'cangzhu', role: '臣' },
      { herb: 'xixin', role: '佐' },
      { herb: 'chuanxiong', role: '佐' },
      { herb: 'baizhi', role: '佐' },
      { herb: 'shengdi', role: '佐' },
      { herb: 'huangqin', role: '佐' },
      { herb: 'shenggancao', role: '使' },
    ],
    explanation:
      '羌活发汗散寒、祛风胜湿，为君药；防风、苍术祛风除湿、发汗解表，为臣药；' +
      '细辛、川芎、白芷祛风散寒、通络止痛，生地黄、黄芩清热凉血、制约辛燥，共为佐药；甘草调和诸药，为使药。' +
      '全方发汗祛湿、兼清里热，适用于外感风寒湿邪、内有蕴热，恶寒发热、无汗头痛、肢体酸楚、口苦微渴者。',
  },
  sansuyin: {
    name: '参苏饮', source: '《太平惠民和剂局方》',
    composition: [
      { herb: 'zisu', role: '君' },
      { herb: 'renshen', role: '臣' },
      { herb: 'gegen', role: '臣' },
      { herb: 'qianhu', role: '佐' },
      { herb: 'banxia', role: '佐' },
      { herb: 'chenpi', role: '佐' },
      { herb: 'zhiqiao', role: '佐' },
      { herb: 'muxiang', role: '佐' },
      { herb: 'fuling', role: '佐' },
      { herb: 'jiegeng', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '紫苏叶发散风寒、解表，为君药；人参益气扶正，葛根解肌退热，共为臣药；' +
      '前胡、半夏、陈皮、枳壳、木香、茯苓理气化痰、健脾渗湿，桔梗宣肺利咽，共为佐药；炙甘草调和诸药，为使药。' +
      '全方益气解表、理气化痰，适用于气虚外感风寒、内有痰湿，恶寒发热、头痛鼻塞、咳嗽痰多、胸闷呕恶、气短脉弱者。',
  },
  xiexintang: {
    name: '泻心汤', source: '《金匮要略》',
    composition: [
      { herb: 'dahuang', role: '君' },
      { herb: 'huanglian', role: '臣' },
      { herb: 'huangqin', role: '臣' },
    ],
    explanation:
      '大黄苦寒泻热、通腑导下，使火热从大便而去，为君药；黄连、黄芩苦寒清热燥湿、泻火解毒，为臣药。' +
      '全方泻火解毒、燥湿泄热，适用于心胃火炽、口舌生疮、牙痛口臭、吐血衄血、烦躁便秘、舌红苔黄者。',
  },
  bazhentang: {
    name: '八珍汤', source: '《正体类要》',
    composition: [
      { herb: 'renshen', role: '君' },
      { herb: 'shudi', role: '君' },
      { herb: 'baizhu', role: '臣' },
      { herb: 'fuling', role: '臣' },
      { herb: 'dangui', role: '臣' },
      { herb: 'baishao', role: '臣' },
      { herb: 'chuanxiong', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '本方为四君子汤与四物汤合方。人参大补元气，熟地黄滋阴养血，共为君药；白术、茯苓健脾益气，当归、白芍养血和营，共为臣药；' +
      '川芎活血行气，使补血而不滞，为佐药；炙甘草益气和中、调和诸药，为使药。' +
      '全方益气补血，适用于气血两虚，面色苍白或萎黄、头晕目眩、气短乏力、心悸、食少便溏者。',
  },
  shenfutang: {
    name: '参附汤', source: '《正体类要》',
    composition: [
      { herb: 'renshen', role: '君' },
      { herb: 'fuzi', role: '臣' },
    ],
    explanation:
      '人参大补元气、复脉固脱，为君药；附子回阳救逆、补火助阳，为臣药。' +
      '二药相合，益气回阳、固脱救逆，适用于元气大亏、阳气暴脱，手足逆冷、头晕气短、冷汗淋漓、脉微欲绝者。' +
      '（附子需先煎，具体用法遵医嘱。）',
  },
  dangguisinitang: {
    name: '当归四逆汤', source: '《伤寒论》',
    composition: [
      { herb: 'dangui', role: '君' },
      { herb: 'guizhi', role: '臣' },
      { herb: 'baishao', role: '臣' },
      { herb: 'xixin', role: '佐' },
      { herb: 'tongcao', role: '佐' },
      { herb: 'dazao', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '当归养血和血、温经止痛，为君药；桂枝温通经脉、散寒止痛，白芍养血和营，共为臣药；' +
      '细辛温经散寒，通草通利血脉，大枣益气养血，共为佐药；炙甘草调和诸药，为使药。' +
      '全方温经散寒、养血通脉，适用于血虚寒厥，手足厥寒、脉细欲绝，或下肢疼痛、遇冷加重者。',
  },
  baitouwengtang: {
    name: '白头翁汤', source: '《伤寒论》',
    composition: [
      { herb: 'baitouweng', role: '君' },
      { herb: 'huanglian', role: '臣' },
      { herb: 'huangbo', role: '臣' },
      { herb: 'qinpi', role: '佐' },
    ],
    explanation:
      '白头翁清热解毒、凉血止痢，为君药；黄连、黄柏清热燥湿、泻火解毒，为臣药；秦皮清热燥湿、收涩止痢，为佐药。' +
      '全方清热解毒、凉血止痢，适用于热毒血痢，下利脓血、赤多白少、腹痛里急后重、肛门灼热、口渴欲饮者。',
  },
  youguiwan: {
    name: '右归丸', source: '《景岳全书》',
    composition: [
      { herb: 'shudi', role: '君' },
      { herb: 'shanyao', role: '臣' },
      { herb: 'shanzhuyu', role: '臣' },
      { herb: 'gouqizi', role: '臣' },
      { herb: 'lujiaojiao', role: '臣' },
      { herb: 'tusizi', role: '臣' },
      { herb: 'duzhong', role: '佐' },
      { herb: 'dangui', role: '佐' },
      { herb: 'rougui', role: '佐' },
      { herb: 'fuzi', role: '佐' },
    ],
    explanation:
      '熟地黄滋阴填髓、益精养血，为君药；山药、山茱萸、枸杞子、鹿角胶、菟丝子补益肝肾、益精助阳，共为臣药；' +
      '杜仲补肝肾、强筋骨，当归养血和血，肉桂、附子温补肾阳、引火归元，共为佐药。' +
      '全方温补肾阳、填精益髓，适用于肾阳不足、命门火衰，腰膝酸软、畏寒肢冷、夜尿频多、阳痿遗精、大便不实者。',
  },
  weijingtang: {
    name: '苇茎汤', source: '《备急千金要方》',
    composition: [
      { herb: 'lugen', role: '君' },
      { herb: 'yiyiren', role: '臣' },
      { herb: 'dongguazi', role: '臣' },
      { herb: 'taoren', role: '佐' },
    ],
    explanation:
      '苇茎（今多以芦根代之）清肺泄热、通利气道，为君药；薏苡仁、冬瓜子清热利湿、化痰排脓，共为臣药；' +
      '桃仁活血祛瘀、润肠通便，为佐药。全方清肺化痰、逐瘀排脓，适用于肺热痰瘀互结，咳嗽痰黄、胸痛胸闷，甚至咳吐脓血、腥臭者。',
  },
  shenlingbaizhusan: {
    name: '参苓白术散', source: '《太平惠民和剂局方》',
    composition: [
      { herb: 'renshen', role: '君' },
      { herb: 'baizhu', role: '君' },
      { herb: 'fuling', role: '臣' },
      { herb: 'shanyao', role: '臣' },
      { herb: 'lianzi', role: '臣' },
      { herb: 'baibiandou', role: '臣' },
      { herb: 'yiyiren', role: '臣' },
      { herb: 'sharen', role: '佐' },
      { herb: 'jiegeng', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '人参、白术益气健脾、燥湿渗湿，为君药；茯苓、山药、莲子、白扁豆、薏苡仁健脾渗湿、止泻，共为臣药；' +
      '砂仁醒脾和胃、行气化湿，桔梗宣肺利气、载药上行，共为佐药；炙甘草益气和中、调和诸药，为使药。' +
      '全方益气健脾、渗湿止泻，适用于脾虚湿盛，食少便溏、四肢乏力、形体消瘦、胸脘痞闷、面色萎黄者。',
  },
  mulisan: {
    name: '牡蛎散', source: '《太平惠民和剂局方》',
    composition: [
      { herb: 'muli', role: '君' },
      { herb: 'huangqi', role: '臣' },
      { herb: 'mahuanggen', role: '佐' },
      { herb: 'fuxiaomai', role: '佐' },
    ],
    explanation:
      '牡蛎敛阴潜阳、固涩止汗，为君药；黄芪益气固表止汗，为臣药；麻黄根专于止汗，浮小麦养心敛汗、退虚热，共为佐药。' +
      '全方敛阴止汗、益气固表，适用于卫表不固、自汗盗汗、心悸惊惕、短气烦倦、舌淡脉虚者。',
  },
  chaihushugansan: {
    name: '柴胡疏肝散', source: '《景岳全书》',
    composition: [
      { herb: 'chaihu', role: '君' },
      { herb: 'xiangfu', role: '臣' },
      { herb: 'chuanxiong', role: '臣' },
      { herb: 'chenpi', role: '佐' },
      { herb: 'zhiqiao', role: '佐' },
      { herb: 'baishao', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '柴胡疏肝解郁、条达肝气，为君药；香附疏肝理气、调经止痛，川芎活血行气、通络止痛，共为臣药；' +
      '陈皮、枳壳理气行滞，白芍养血柔肝、缓急止痛，共为佐药；炙甘草调和诸药，为使药。' +
      '全方疏肝行气、活血止痛，适用于肝气郁滞，胁肋疼痛、胸闷喜太息、情志抑郁或易怒、脘腹胀满、脉弦者。',
  },
  juyuanjian: {
    name: '举元煎', source: '《景岳全书》',
    composition: [
      { herb: 'renshen', role: '君' },
      { herb: 'huangqi', role: '君' },
      { herb: 'baizhu', role: '臣' },
      { herb: 'shengma', role: '佐' },
      { herb: 'zhigancao', role: '使' },
    ],
    explanation:
      '人参、黄芪大补元气、益气升阳，共为君药；白术健脾益气，助君药补气摄血，为臣药；' +
      '升麻升举阳气、举陷，为佐药；炙甘草益气和中、调和诸药，为使药。' +
      '全方益气升阳举陷，适用于气虚下陷，少气懒言、倦怠乏力、面色㿠白，或见脱肛、子宫脱垂、久泻久痢、崩漏下血者。',
  },
  zhisousan: {
    name: '止嗽散', source: '《医学心悟》',
    composition: [
      { herb: 'ziwan', role: '君' },
      { herb: 'baibu', role: '君' },
      { herb: 'jiegeng', role: '臣' },
      { herb: 'baiqian', role: '臣' },
      { herb: 'jingjie', role: '佐' },
      { herb: 'chenpi', role: '佐' },
      { herb: 'shenggancao', role: '使' },
    ],
    explanation:
      '紫菀、百部润肺下气、止咳化痰，共为君药；桔梗宣肺利咽、祛痰止咳，白前降气化痰、止咳平喘，一宣一降，共为臣药；' +
      '荆芥疏风解表，陈皮理气化痰，共为佐药；生甘草调和诸药、利咽止咳，为使药。' +
      '全方宣利肺气、疏风止咳，适用于风邪犯肺，咳嗽咽痒、咳痰不爽、或微有恶风发热者。',
  },
  wupisan: {
    name: '五皮散', source: '《华氏中藏经》',
    composition: [
      { herb: 'fulingpi', role: '君' },
      { herb: 'chenpi', role: '臣' },
      { herb: 'shengjiangpi', role: '臣' },
      { herb: 'sangbaipi', role: '佐' },
      { herb: 'dafupi', role: '佐' },
    ],
    explanation:
      '茯苓皮利水渗湿、消肿，为君药；陈皮理气健脾、燥湿，生姜皮辛散水气、和胃，共为臣药；' +
      '桑白皮泻肺行水、止咳平喘，大腹皮下气行水、宽中除满，共为佐药。' +
      '全方利水消肿、理气健脾，适用于水停气滞之皮水，一身悉肿、肢体沉重、心腹胀满、上气喘急、小便不利者。',
  },
  jishengshenqiwan: {
    name: '济生肾气丸', source: '《济生方》',
    composition: [
      { herb: 'shudi', role: '君' },
      { herb: 'shanyao', role: '臣' },
      { herb: 'shanzhuyu', role: '臣' },
      { herb: 'zexie', role: '佐' },
      { herb: 'fuling', role: '佐' },
      { herb: 'mudanpi', role: '佐' },
      { herb: 'guizhi', role: '佐' },
      { herb: 'fuzi', role: '佐' },
      { herb: 'niuxi', role: '佐' },
      { herb: 'cheqianzi', role: '佐' },
    ],
    explanation:
      '本方即金匮肾气丸加牛膝、车前子。熟地黄滋阴补肾、填精益髓，为君药；山药、山茱萸补益肝肾、健脾固精，为臣药；' +
      '泽泻、茯苓、牡丹皮泄浊利水、清虚热，桂枝、附子温补肾阳、化气行水，牛膝补肝肾、强筋骨、引血下行，车前子清热利尿通淋，共为佐药。' +
      '全方温补肾阳、利水消肿，适用于肾阳不足、水湿内停，腰膝酸软、小便不利、畏寒肢冷、周身浮肿者。',
  },
};

/* ---------- 方剂趣味记忆法（方歌 + 联想口诀） ---------- */
const MNEMONICS = {
  mahuanggtang: {
    song: '麻黄汤中用桂枝，杏仁甘草四般施；发热恶寒头项痛，无汗而喘服之宜。',
    tip: '麻、桂、杏、甘四件套，专治“无汗而喘”的表实证；发汗平喘，一服汗出邪自去。',
  },
  guizhitang: {
    song: '桂枝汤解肌调营卫，姜枣甘芍妙相因；发热恶风汗出者，用此调和即效神。',
    tip: '桂芍姜枣草：桂枝散、白芍收，一散一收调营卫；有汗怕风是表虚，热退汗收自然好。',
  },
  yinqiaosan: {
    song: '银翘散主上焦疴，竹叶荆豉牛蒡薄荷；草梗芦根煎服法，风温初起此方多。',
    tip: '银（银花）翘（连翘）为君，薄牛荆豉为臣，竹桔芦草为佐使；辛凉平剂，发热咽痛最相宜。',
  },
  sangjuyin: {
    song: '桑菊饮中桔杏翘，芦根甘草薄荷饶；清疏肺络疏风热，咳嗽初起此方高。',
    tip: '桑菊为君，杏翘为臣，薄荷桔草芦为佐使；辛凉轻剂，咳嗽为主药力轻。',
  },
  sijunzitang: {
    song: '四君子汤中和义，参术茯苓甘草比；益以夏陈名六君，健脾化痰又祛湿。',
    tip: '参术茯苓草，补气第一方；四味平和，脾气足则运化强。',
  },
  xiaoyaosan: {
    song: '逍遥散用归芍柴，苓术甘草姜薄谐；调经养血疏肝郁，肝脾两和病自谐。',
    tip: '柴胡疏肝为君，归芍养血为臣，术苓姜薄佐，甘草使；肝开郁散脾健运。',
  },
  liuweidihuangwan: {
    song: '六味地黄益肾肝，茱萸丹泽芍苓堪；更以八味加附桂，温补肾阳又何难。',
    tip: '三补（熟地、山茱萸、山药）三泻（泽泻、丹皮、茯苓），补而不滞滋肾阴。',
  },
  tianmagoutengyin: {
    song: '天麻钩藤平肝风，石决明镇佐使通；芍苓安神兼养血，肝阳一平眩晕停。',
    tip: '天麻钩藤平肝熄风为君，石决明镇潜为臣，芍苓养血安神为佐；肝阳平，眩晕止。',
  },
  erchengtang: {
    song: '二陈汤用半夏陈，益以茯苓甘草成；理气化痰兼燥湿，湿痰为病此方珍。',
    tip: '半夏陈皮为君臣，茯苓甘草佐使；痰湿之证，二陈为基。',
  },
  maxingshigantang: {
    song: '麻杏石甘汤四味，麻黄为君石膏臣；杏仁佐使甘草和，清肺平喘效如神。',
    tip: '麻黄宣、石膏清、杏仁降、甘草和；肺热喘咳，辛凉宣泄。',
  },
  xiaochaihutang: {
    song: '小柴胡汤和解供，半夏人参甘草从；更用黄芩加姜枣，少阳寒热此方宗。',
    tip: '柴胡黄芩为君臣，半夏人参姜枣佐，甘草使；寒热往来，和解少阳。',
  },
  siwutang: {
    song: '四物汤中当归川，地芍当归血病痊；补血调经通用方，血虚血滞此方全。',
    tip: '地归芍芎，补血调血；熟地为君，当归白芍为臣，川芎活血行气为佐。',
  },
  huanglianjiedutang: {
    song: '黄连解毒汤四味，黄芩黄柏及栀子；泻火解毒兼清热，三焦火盛此方宜。',
    tip: '三黄（连、芩、柏）加栀子，苦寒直折泻火毒；火毒一清，诸症自平。',
  },
  yupingfengsan: {
    song: '玉屏风散主屏风，黄芪白术防风从；益气固表止汗出，易感风邪此方功。',
    tip: '黄芪固表为君，白术健脾为臣，防风祛风为佐；散不伤正，补不留邪。',
  },
  shashenmaidongtang: {
    song: '沙参麦冬汤养阴，桑叶天花甘草跟；清养肺胃润燥咳，秋燥伤阴此方珍。',
    tip: '沙参麦冬为君，花粉桑叶佐，甘草使；肺胃阴伤，润燥生津。',
  },
  xiaojinglongtang: {
    song: '小青龙汤治水饮，麻黄桂枝细辛干；五味芍药半夏草，解表温肺化饮安。',
    tip: '麻桂发汗为君，干姜细辛温饮为臣，五味芍药半夏佐，甘草使；外寒里饮，温肺化饮。',
  },
  banxiaxiexintang: {
    song: '半夏泻心黄连芩，干姜参草枣相因；辛开苦降消痞满，寒热平调此方神。',
    tip: '半夏消痞为君，芩连清热为臣，干姜人参枣草佐使；寒热并用，心下痞消。',
  },
  danzhixiaoyaosan: {
    song: '丹栀逍遥散逍遥，加丹栀子热兼消；疏肝解郁清肝火，肝郁化火此方高。',
    tip: '逍遥散加丹皮、栀子，疏肝解郁兼清火；烦热口苦、月经先期最相宜。',
  },
  buzhongyiqitan: {
    song: '补中益气芪术陈，参草升柴当归身；升阳举陷除烦热，中气下陷此方真。',
    tip: '黄芪为君补气升阳，参术草臣，当归陈皮佐，升麻柴胡升举清阳。',
  },
  pingwusan: {
    song: '平胃散用苍术朴，陈皮甘草四般足；燥湿运脾行气滞，湿滞脾胃此方入。',
    tip: '苍术燥湿为君，厚朴行气为臣，陈皮甘草佐使；湿滞中焦，运脾行气。',
  },
  baohewan: {
    song: '保和丸用山楂曲，莱菔神曲陈半茯；消食和胃化积滞，食积停滞此方速。',
    tip: '山楂消肉食为君，神曲莱菔消面谷为臣，半夏陈皮茯苓佐，连翘散结。',
  },
  xuefuzuyutang: {
    song: '血府逐瘀桃仁红，当归赤芍川芎同；柴胡桔梗甘草使，活血化瘀此方功。',
    tip: '桃仁红花为君臣，当归赤芍川芎佐，桔梗柴胡调气，甘草使；瘀去新生。',
  },
  wulingsan: {
    song: '五苓散用猪苓茯，泽泻白术桂枝共；利水渗湿温阳化，水湿内停此方中。',
    tip: '猪苓茯苓泽泻利水，白术健脾，桂枝温阳化气；水湿得行，小便自利。',
  },
  zhenwutang: {
    song: '真武汤壮肾中阳，茯苓术芍附生姜；少阴有水多附子，温阳利水此方良。',
    tip: '附子温阳为君，茯苓白术健脾利水，芍药缓急，生姜散水；阳虚水泛，温阳利水。',
  },
  qingweisan: {
    song: '清胃散用升麻连，生地当归牡丹全；清胃凉血治牙痛，胃火牙痛此方宣。',
    tip: '黄连清胃为君，升麻散火引药，丹皮生地凉血，当归活血；胃火牙痛最相宜。',
  },
  daodisan: {
    song: '导赤散用生地黄，木通竹叶甘草藏；清心养阴利水道，心火上炎此方良。',
    tip: '生地清心凉血为君，木通竹叶利水通淋，甘草调和；心火从小便而去。',
  },
  liujunzitang: {
    song: '六君子汤四君先，加入陈皮与半夏；益气健脾兼化痰，脾虚痰湿此方安。',
    tip: '四君子（参术苓草）+ 陈皮、半夏；比四君子多“理气化痰、降逆”两味，治脾虚生痰。',
  },
  guipitang: {
    song: '归脾汤用术参芪，归草茯神远志随；酸枣木香龙眼肉，煎加姜枣益心脾。',
    tip: '补气三兄弟（参、术、芪）+ 养血（归、龙眼）+ 安神（远志、酸枣仁、茯苓）+ 木香醒脾；心脾两虚、气血不足。',
  },
  suanzaorentang: {
    song: '酸枣仁汤治失眠，川芎知草茯苓煎；养血除烦清虚热，安然入睡梦乡甜。',
    tip: '酸枣仁养血安神为君；知母清虚热、茯苓宁心、川芎行气活血，甘草调和——肝血不足、虚热内扰。',
  },
  banxiahoupotang: {
    song: '半夏厚朴与紫苏，茯苓生姜共煎服；痰凝气聚成梅核，降逆开郁气自舒。',
    tip: '咽中如有物、吞之不下吐不出（梅核气）= 痰气郁结；半夏化痰降逆，厚朴行气，佐以茯苓、生姜、紫苏。',
  },
  yuejumowan: {
    song: '越鞠丸治六般郁，气血痰火湿食因；芎苍香附兼栀曲，气畅郁舒痛闷伸。',
    tip: '香附（气郁）为君，川芎（血郁）、苍术（湿郁）为臣，栀子（火郁）、神曲（食郁）为佐——六郁以气郁为先。',
  },
  yunvjian: {
    song: '玉女煎用熟地黄，膏知牛膝麦冬襄；胃火阴虚相因病，牙痛齿枯宜煎尝。',
    tip: '石膏清胃热为君，熟地滋肾阴为臣，知母、麦冬、牛膝为佐；胃热 + 阴虚（牙痛、齿松、烦热口渴）。',
  },
  shengmaisan: {
    song: '生脉麦味与人参，保肺清心治暑淫；气少汗多兼口渴，病危脉绝急煎斟。',
    tip: '人参益气、麦冬养阴、五味子敛汗——一补一润一敛，气阴两伤（汗多、气短、口渴、脉虚）。',
  },
  sinitang: {
    song: '四逆汤中附草姜，四肢厥冷急煎尝；腹痛吐泻脉沉细，急投此方可回阳。',
    tip: '附子回阳为君，干姜温中助阳为臣，炙甘草调和为佐使；四肢厥冷、下利清谷、脉微欲绝 = 心肾阳衰。',
  },
  huangqiguizhiwuwutang: {
    song: '黄芪桂枝五物汤，芍药大枣与生姜；益气温经和营卫，血痹风痹功效良。',
    tip: '桂枝汤去甘草、倍生姜，加黄芪；气虚血痹——肌肤麻木不仁、遇冷加重、脉微涩。',
  },
  gegenqinliantang: {
    song: '葛根芩连甘草汤，解表清里两相兼；身热下利兼口渴，清热止利此方先。',
    tip: '葛根解表升清为君，黄芩、黄连清热燥湿为臣，甘草调和；身热下利、肛门灼热、苔黄腻 = 湿热下利。',
  },
  tongxieyaofang: {
    song: '痛泻要方陈皮芍，防风白术煎丸酌；补泻并用理肝脾，若作食伤医便错。',
    tip: '白术健脾为君，白芍柔肝为臣，陈皮理气、防风升散为佐；痛——腹泻——泻后痛减 = 肝脾不和。',
  },
  taohongsiwutang: {
    song: '桃红四物四物汤，归芎芍地加桃红；养血活血调经痛，血虚血瘀此方通。',
    tip: '四物汤（地、归、芍、芎）+ 桃仁、红花；补血为主、活血为辅——血虚兼瘀、经色紫暗有块。',
  },
  zhibaidihuangwan: {
    song: '六味地黄加知柏，滋阴降火两相宜；潮热盗汗耳鸣遗，舌红少苔脉细数。',
    tip: '六味地黄丸（三补三泻）+ 知母、黄柏；阴虚火旺：潮热盗汗、五心烦热、耳鸣遗精。',
  },
  jinguishenqiwan: {
    song: '金匮肾气治肾虚，熟地怀药及山萸；丹皮苓泽加桂附，引火归元在斯方。',
    tip: '六味地黄丸 + 桂枝、附子（少量）；阴中求阳——肾阳不足：腰膝酸冷、畏寒肢冷、小便不利或夜尿多。',
  },
  banxiabaizhutianmatang: {
    song: '半夏白术天麻汤，苓草橘红大枣姜；眩晕头痛风痰证，痰厥头痛此方良。',
    tip: '半夏化痰为君，天麻熄风为臣，白术、茯苓、陈皮、姜枣为佐，甘草调和；风痰上扰——眩晕头痛、胸闷呕恶、苔白腻。',
  },
  chuanxiongtiaosan: {
    song: '川芎茶调散荆防，辛芷薄荷甘草羌；目昏鼻塞风攻上，偏正头痛悉能康。',
    tip: '川芎为君，薄荷、荆芥为臣，白芷、羌活、细辛、防风为佐，甘草为使；外感风邪头痛，遇风加重、鼻塞脉浮。',
  },
  /* —— 同证类方扩展 —— */
  jingfangbaidusan: {
    song: '荆防败毒草苓芎，羌独柴前枳桔同；外感风寒兼湿邪，发汗解表此方通。',
    tip: '荆防 + 羌独 + 柴前芎枳桔苓草；风寒夹湿、头身重痛无汗。',
  },
  congchijiegengtang: {
    song: '葱豉桔梗薄荷翘，栀子竹叶甘草调；辛凉解表清咽痛，风热身热此方良。',
    tip: '葱白 + 豆豉（葱豉汤底）加栀薄桔竹草；风热初起、咽痛口渴。',
  },
  yigongsan: {
    song: '异功散中四君全，加入陈皮理气添；益气健脾兼行滞，脾虚气滞胀满痊。',
    tip: '四君子汤 + 陈皮；食欲差、食后腹胀、便溏。',
  },
  sinisan: {
    song: '四逆散中柴芍枳，甘草调和肝脾宜；胁痛脉弦或泄利，透邪解郁此方施。',
    tip: '柴芍枳草四味，一升一降、一散一收；肝脾气郁、四肢不温、脉弦。',
  },
  qijudihuangwan: {
    song: '六味地黄加杞菊，滋肾养肝明目宜；头晕目昏眼干涩，肝肾阴虚此方医。',
    tip: '六味 + 枸杞、菊花；腰酸耳鸣、视物昏花、眼干。',
  },
  sanziyangqintang: {
    song: '三子养亲苏芥菔，痰壅气滞咳喘多；温肺化痰降气逆，老年痰喘服之瘥。',
    tip: '紫苏子降气、白芥子豁痰、莱菔子消食；三子合用，痰多胸痞食少。',
  },
  xiebaisan: {
    song: '泻白散中桑白皮，地骨甘草三味齐；清泻肺热平喘咳，肺热咳嗽此方宜。',
    tip: '桑白皮 + 地骨皮 + 甘草；肺中伏火、咳喘气急、皮肤蒸热。',
  },
  maimendongtang: {
    song: '麦门冬汤用麦冬，半夏人参枣米从；甘草调和养肺胃，虚火上炎咳逆用。',
    tip: '麦冬重用为君，参夏粳枣草；肺胃阴伤、干咳气逆、咽干口燥。',
  },
  sheganmahuangtang: {
    song: '射干麻黄汤细辛，紫菀冬花五味参；半夏生姜大枣合，寒饮咳喘此方珍。',
    tip: '射干 + 麻黄宣肺利咽，配细辛姜夏温化寒饮，紫菀冬花五味止咳；喉中水鸡声。',
  },
  gancaoxiexintang: {
    song: '甘草泻心芩连姜，半夏大枣六味良；益气和胃消痞满，寒热错杂下利尝。',
    tip: '半夏泻心汤去人参、重用炙甘草；心下痞满、下利、干呕。',
  },
  longdanxiegantang: {
    song: '龙胆泻肝栀芩柴，生地车前泽泻偕；木通当归甘草合，肝火湿热此方排。',
    tip: '龙胆草为君，黄芩栀子为臣，泽泻木通车前子导湿热从小便出，归地养血，柴胡引经；胁痛口苦、目赤、带下。',
  },
  huoxiangzhengqisan: {
    song: '藿香正气芷苏陈，术苓夏朴桔梗臣；大腹姜枣甘草合，外寒内湿此方珍。',
    tip: '藿香为君，苏芷散寒，陈夏朴腹理气化湿，术苓健脾，桔梗宣肺；外感风寒、内伤湿滞、吐泻。',
  },
  zhishidaozhiwan: {
    song: '枳实导滞大黄连，芩曲术泽茯苓全；消食化积清湿热，湿热食积此方先。',
    tip: '大黄攻积为君，枳实神曲消食行气，芩连清热，术苓泽渗湿；脘腹胀痛、大便不爽。',
  },
  daqinglongtang: {
    song: '大青龙汤麻桂杏，石膏姜枣甘草并；外寒里热无汗躁，发汗清热此方灵。',
    tip: '麻黄汤加石膏、生姜、大枣；无汗、烦躁、身痛发热。',
  },
  jiuweiqianghuotang: {
    song: '九味羌活防苍芎，细芷地芩甘草同；外感风寒兼湿邪，内有蕴热此方通。',
    tip: '羌活为君，防苍为臣，细芷芎止痛，生地黄芩制辛燥；恶寒无汗、头身重痛、口微渴。',
  },
  sansuyin: {
    song: '参苏饮内用紫苏，葛根前胡半夏俱；陈皮枳壳木香桔，苓草益气解表宜。',
    tip: '紫苏为君，人参益气，葛根解肌，二陈汤底加前胡枳梗木香；气虚外感、咳痰胸闷。',
  },
  xiexintang: {
    song: '泻心汤用大黄连，黄芩三味苦寒先；泻火解毒燥湿热，心胃火炽此方煎。',
    tip: '大黄 + 黄连 + 黄芩；口舌生疮、牙痛吐血、便秘。',
  },
  bazhentang: {
    song: '八珍汤用四君全，四物归芎芍地兼；益气补血双管下，气血两虚此方先。',
    tip: '四君子汤 + 四物汤；面黄乏力、气短心悸、食少便溏。',
  },
  shenfutang: {
    song: '参附汤中两味珍，人参附子回阳神；元气大亏阳暴脱，冷汗淋漓急煎斟。',
    tip: '人参 + 附子；手足逆冷、冷汗淋漓、脉微欲绝。',
  },
  dangguisinitang: {
    song: '当归四逆芍桂枝，细辛通草枣甘持；血虚寒厥手足冷，温经通脉此方宜。',
    tip: '当归为君，桂枝白芍为臣，细辛通草通脉，大枣甘草和营；手足厥寒、脉细欲绝。',
  },
  baitouwengtang: {
    song: '白头翁汤四味全，黄连黄柏秦皮兼；热毒血痢脓血便，清热解毒此方先。',
    tip: '白头翁 + 黄连黄柏秦皮；下利脓血、肛门灼热、里急后重。',
  },
  youguiwan: {
    song: '右归丸用熟地山，茱萸杞鹿菟丝攀；杜仲当归肉桂附，温肾填精此方赞。',
    tip: '熟地 + 山药山茱萸枸杞鹿角胶菟丝子 + 杜仲当归 + 肉桂附子；肾阳不足、命门火衰。',
  },
  weijingtang: {
    song: '苇茎汤用薏苡仁，瓜瓣桃仁四味珍；清肺化痰逐瘀脓，肺痈痰热此方斟。',
    tip: '苇茎（芦根）+ 薏苡仁 + 冬瓜子 + 桃仁；咳痰黄稠、胸痛、脓血。',
  },
  shenlingbaizhusan: {
    song: '参苓白术薏苡仁，莲子扁豆砂仁陈；桔梗甘草山药合，健脾渗湿止泻神。',
    tip: '四君子汤 + 山药莲子扁豆薏苡仁 + 砂仁桔梗；脾虚湿盛、食少便溏。',
  },
  mulisan: {
    song: '牡蛎散中麻黄根，黄芪浮麦四味存；益气固表敛汗出，自汗盗汗此方珍。',
    tip: '牡蛎 + 麻黄根 + 黄芪 + 浮小麦；自汗盗汗、心悸气短。',
  },
  chaihushugansan: {
    song: '柴胡疏肝芍川芎，香附陈枳甘草从；疏肝行气兼活血，胁痛太息此方通。',
    tip: '柴胡为君，香附川芎为臣，陈枳芍为佐，甘草使；胁肋胀痛、喜太息、脉弦。',
  },
  juyuanjian: {
    song: '举元煎中参芪术，升麻甘草共煎服；益气升阳举下陷，气虚脱肛崩漏除。',
    tip: '人参黄芪为君，白术为臣，升麻升举，甘草调和；气虚下陷、脱肛、崩漏。',
  },
  zhisousan: {
    song: '止嗽散中紫菀百，桔梗白前荆陈草；宣肺止咳疏风邪，外感咳嗽此方好。',
    tip: '紫菀百部为君，桔梗白前为臣，荆陈为佐，甘草使；咳嗽咽痒、咳痰不爽。',
  },
  wupisan: {
    song: '五皮散用五般皮，茯陈姜桑大腹皮；利水消肿兼理气，皮水浮肿此方宜。',
    tip: '茯苓皮、陈皮、生姜皮、桑白皮、大腹皮；一身悉肿、心腹胀满、小便不利。',
  },
  jishengshenqiwan: {
    song: '济生肾气加牛车，金匮肾气作基础；温肾利水消浮肿，腰膝酸冷此方佳。',
    tip: '金匮肾气丸 + 牛膝、车前子；肾阳虚水泛、腰膝酸软、浮肿、小便不利。',
  },
};

/* ---------- 方子加味：基础方 + 新病症 → 选加药 ---------- */
const ADDITIONS = [
  {
    id: 'add1',
    formula: 'guizhitang',
    title: '桂枝汤证 · 兼喘',
    scene: '患者本有桂枝汤证（头痛发热、汗出恶风），又见气喘咳嗽。在原方基础上，应加哪几味药？',
    correct: ['houpo', 'xingren'],
    candidates: ['houpo', 'xingren', 'mahuang', 'shigao', 'jiegeng', 'bohe'],
    explanation: '《伤寒论》：“喘家作，桂枝汤加厚朴杏子佳。”厚朴下气宽中、消痰平喘，杏仁降气止咳平喘；与桂枝汤相合，即桂枝加厚朴杏子汤，解肌祛风、降气平喘。',
  },
  {
    id: 'add2',
    formula: 'guizhitang',
    title: '桂枝汤证 · 项背强几几',
    scene: '患者汗出恶风、头痛发热，又觉项背强几几（项背部强硬不舒）。在原方基础上，应加哪一味药？',
    correct: ['gegen'],
    candidates: ['gegen', 'mahuang', 'dangui', 'juhua', 'chuanxiong', 'baishao'],
    explanation: '《伤寒论》：“太阳病，项背强几几，反汗出恶风者，桂枝加葛根汤主之。”葛根解肌发表、升津舒筋，缓解项背强痛。',
  },
  {
    id: 'add3',
    formula: 'sijunzitang',
    title: '四君子汤证 · 兼气滞',
    scene: '患者脾胃气虚（食少便溏、倦怠乏力），又兼脘腹胀满、不思饮食、气滞不舒。在原方基础上，应加哪一味药？',
    correct: ['chenpi'],
    candidates: ['chenpi', 'houpo', 'chuanxiong', 'juhua', 'bohe', 'zhizi'],
    explanation: '四君子汤加陈皮，名异功散（《小儿药证直诀》）。陈皮理气健脾、燥湿化痰，使补气而不壅滞。',
  },
  {
    id: 'add4',
    formula: 'sijunzitang',
    title: '四君子汤证 · 兼痰湿',
    scene: '患者脾胃气虚，又兼咳嗽痰多、胸脘胀闷、恶心呕吐、舌苔白腻。在原方基础上，应加哪两味药？',
    correct: ['chenpi', 'banxia'],
    candidates: ['chenpi', 'banxia', 'jiegeng', 'xingren', 'houpo', 'shanzha'],
    explanation: '四君子汤加陈皮、半夏，名六君子汤。陈皮理气化痰，半夏燥湿化痰、降逆止呕，益气健脾兼化痰湿。',
  },
  {
    id: 'add5',
    formula: 'siwutang',
    title: '四物汤证 · 兼气虚',
    scene: '患者血虚（面色淡白、头晕心悸、月经量少色淡），又见气短乏力、少气懒言、动则汗出等气虚之象。在原方基础上，应加哪两味药？',
    correct: ['renshen', 'huangqi'],
    candidates: ['renshen', 'huangqi', 'baizhu', 'dazao', 'chenpi', 'mahuang'],
    explanation: '四物汤加人参、黄芪，名圣愈汤。人参大补元气，黄芪补气升阳、益卫固表；气旺则血生，补血益气。',
  },
  {
    id: 'add6',
    formula: 'siwutang',
    title: '四物汤证 · 兼血瘀',
    scene: '患者血虚，又见月经有血块、色暗，少腹刺痛，舌有瘀斑。在原方基础上，应加哪两味药？',
    correct: ['taoren', 'honghua'],
    candidates: ['taoren', 'honghua', 'chuanxiong', 'chishao', 'dangui', 'mudanpi'],
    explanation: '四物汤加桃仁、红花，名桃红四物汤。桃仁、红花活血化瘀，养血而不滞血，活血而不伤正。',
  },
  {
    id: 'add7',
    formula: 'xiaoyaosan',
    title: '逍遥散证 · 肝郁化火',
    scene: '患者肝郁脾虚（两胁胀痛、食少、情志抑郁），又见烦躁易怒、口苦、月经提前、舌红苔薄黄等化火之象。在原方基础上，应加哪两味药？',
    correct: ['mudanpi', 'zhizi'],
    candidates: ['mudanpi', 'zhizi', 'huanglian', 'huangqin', 'juhua', 'shengdi'],
    explanation: '逍遥散加牡丹皮、栀子，名丹栀逍遥散。牡丹皮清热凉血、活血散瘀，栀子泻火除烦、清热利湿，疏肝解郁兼清肝火。',
  },
  {
    id: 'add8',
    formula: 'liuweidihuangwan',
    title: '六味地黄丸证 · 阴虚火旺',
    scene: '患者肾阴亏虚，又见骨蒸潮热、盗汗、五心烦热、舌红少苔等阴虚火旺之象。在原方基础上，应加哪两味药？',
    correct: ['zhimu', 'huangbo'],
    candidates: ['zhimu', 'huangbo', 'huangqin', 'huanglian', 'shigao', 'maidong'],
    explanation: '六味地黄丸加知母、黄柏，名知柏地黄丸。知母清热泻火、滋阴润燥，黄柏泻火除蒸，滋阴降火。',
  },
  {
    id: 'add9',
    formula: 'liuweidihuangwan',
    title: '六味地黄丸证 · 肾阳不足',
    scene: '患者肾阳不足，见畏寒肢冷、腰膝冷痛、小便不利或反多、舌淡胖。在原方基础上，应加哪两味药？',
    correct: ['fuzi', 'rougui'],
    candidates: ['fuzi', 'rougui', 'ganjiang', 'guizhi', 'dazao', 'baizhu'],
    explanation: '六味地黄丸加附子、肉桂（《金匮要略》肾气丸原用桂枝、附子），即肾气丸／金匮肾气丸。附子补火助阳，肉桂温肾助阳、引火归元；阴中求阳，温补肾阳。',
  },
  {
    id: 'add10',
    formula: 'yinqiaosan',
    title: '银翘散证 · 口渴甚',
    scene: '患者风热犯表（发热、微恶风寒、咽痛），又觉口渴明显。在原方基础上，应加哪一味药？',
    correct: ['tianhuafen'],
    candidates: ['tianhuafen', 'lugen', 'maidong', 'zhuye', 'jiegeng', 'juhua'],
    explanation: '《温病条辨》银翘散加减：“渴甚者，加天花粉。”天花粉清热生津、止渴。',
  },
  {
    id: 'add11',
    formula: 'yinqiaosan',
    title: '银翘散证 · 胸膈闷',
    scene: '患者风热犯表，又觉胸膈闷胀不舒。在原方基础上，应加哪两味药？',
    correct: ['huoxiang', 'yujin'],
    candidates: ['huoxiang', 'yujin', 'houpo', 'chenpi', 'bohe', 'banxia'],
    explanation: '《温病条辨》银翘散加减：“胸膈闷者，加藿香、郁金，护膻中。”藿香芳香化湿、理气和中，郁金行气解郁、活血止痛。',
  },
  {
    id: 'add12',
    formula: 'zhenwutang',
    title: '真武汤证 · 兼咳',
    scene: '患者阳虚水泛（畏寒肢冷、肢体浮肿、小便不利），又见咳嗽。在原方基础上，应加哪三味药？',
    correct: ['wuweizi', 'xixin', 'ganjiang'],
    candidates: ['wuweizi', 'xixin', 'ganjiang', 'mahuang', 'xingren', 'banxia'],
    explanation: '《伤寒论》真武汤方后加减：“若咳者，加五味子半升，细辛一两，干姜一两。”五味子敛肺止咳，细辛、干姜温肺化饮。',
  },
  {
    id: 'add13',
    formula: 'mahuanggtang',
    title: '麻黄汤证 · 兼烦躁',
    scene: '患者风寒束表（恶寒发热、无汗、头身疼痛、脉浮紧），又见烦躁不安、口渴、汗出而热不退。提示表寒未解、里有郁热。在原方基础上，应加哪一味药？',
    correct: ['shigao'],
    candidates: ['shigao', 'huangqin', 'huanglian', 'zhizi', 'zhimu', 'tianhuafen', 'lugen', 'zhuye'],
    explanation: '麻黄汤加石膏，即麻黄杏仁甘草石膏汤（麻杏石甘汤）之意。石膏辛甘大寒、清热除烦，配麻黄解表散寒，表里同治，清泄里热而不碍解表。',
  },
  {
    id: 'add14',
    formula: 'sangjuyin',
    title: '桑菊饮证 · 兼口渴甚',
    scene: '患者风热犯肺（咳嗽、身热不甚、口微渴），又觉口渴明显、咽干、舌红少津。提示热伤津液。在原方基础上，应加哪一味药？',
    correct: ['tianhuafen'],
    candidates: ['tianhuafen', 'maidong', 'shashen', 'zhimu', 'shigao', 'zhuye', 'shengdi', 'lugen'],
    explanation: '桑菊饮加天花粉。天花粉清热泻火、生津止渴，针对热伤津液之口渴咽干，清润而不碍宣肺止咳。',
  },
  {
    id: 'add15',
    formula: 'erchengtang',
    title: '二陈汤证 · 兼气滞胀满',
    scene: '患者痰湿内阻（咳嗽痰多、胸脘痞闷、恶心呕吐），又觉脘腹胀满、嗳气、不思饮食，气机壅滞明显。在原方基础上，应加哪一味药？',
    correct: ['muxiang'],
    candidates: ['muxiang', 'houpo', 'zhishi', 'xiangfu', 'chenpi', 'sharen', 'laifuzi', 'shanzha'],
    explanation: '二陈汤加木香。木香辛香走窜、行气止痛、健脾消食，能行气化滞、消胀除满，与二陈汤相合，理气化痰、燥湿和胃。',
  },
  {
    id: 'add16',
    formula: 'yupingfengsan',
    title: '玉屏风散证 · 兼表虚不固',
    scene: '患者表虚自汗（汗出恶风、动则汗出、容易感冒），又见汗出不止、风邪易袭、卫外不固。在原方基础上，应加哪一味药以助固表解肌？',
    correct: ['guizhi'],
    candidates: ['guizhi', 'fangfeng', 'mahuang', 'qianghuo', 'baizhi', 'jingjie', 'bohe', 'zisu'],
    explanation: '玉屏风散加桂枝。桂枝解肌发表、温通卫阳，与黄芪、白术、防风相配，益气固表而兼解肌，增强卫外之力，固表而不闭门留寇。',
  },
  {
    id: 'add17',
    formula: 'sinitang',
    title: '四逆汤证 · 兼腹痛',
    scene: '患者少阴阳衰（四肢厥冷、脉微欲绝、神疲欲寐），又见腹中疼痛、拘急不舒。提示阳虚寒凝、筋脉失养。在原方基础上，应加哪一味药？',
    correct: ['baishao'],
    candidates: ['baishao', 'dangui', 'chuanxiong', 'yanhusuo', 'muxiang', 'sharen', 'wuzhuyu', 'ganjiang'],
    explanation: '四逆汤加白芍，即四逆加芍药汤之意。白芍养血敛阴、缓急止痛，与附子、干姜温阳散寒相合，温阳救逆而缓急止痛，治阳虚寒凝之腹痛。',
  },
  {
    id: 'add18',
    formula: 'tianmagoutengyin',
    title: '天麻钩藤饮证 · 兼痰多',
    scene: '患者肝阳上亢（头痛眩晕、失眠、面红目赤），又见痰多、胸闷、苔腻。提示肝阳上亢兼痰浊内阻。在原方基础上，应加哪两味药？',
    correct: ['banxia', 'chenpi'],
    candidates: ['banxia', 'chenpi', 'fuling', 'cangzhu', 'houpo', 'zhishi', 'gualou', 'laifuzi'],
    explanation: '天麻钩藤饮加半夏、陈皮。半夏燥湿化痰、降逆止呕，陈皮理气健脾、燥湿化痰，二药相合化痰浊、理气机，与平肝潜阳之品相配，肝脾同治。',
  },
  {
    id: 'add19',
    formula: 'guipitang',
    title: '归脾汤证 · 兼血虚甚',
    scene: '患者心脾两虚（心悸失眠、食少乏力、面色萎黄），又见血虚明显、面色淡白、唇甲色淡、月经量少色淡。在原方基础上，应加哪一味药以加强养血？',
    correct: ['shudi'],
    candidates: ['shudi', 'dangui', 'baishao', 'longyanrou', 'gouqizi', 'sanqi', 'yuanzhi', 'dangshen'],
    explanation: '归脾汤加熟地黄。熟地黄补血滋阴、益精填髓，与当归、龙眼肉相配，增强养血之力，使心脾得养、气血双补。',
  },
  {
    id: 'add20',
    formula: 'pingwusan',
    title: '平胃散证 · 兼食积',
    scene: '患者湿滞脾胃（脘腹胀满、不思饮食、舌苔白厚腻），又见食积不化、嗳腐吞酸、大便不爽。在原方基础上，应加哪两味药？',
    correct: ['shanzha', 'shenqu'],
    candidates: ['shanzha', 'shenqu', 'laifuzi', 'zhishi', 'muxiang', 'sharen', 'baizhu', 'fuling'],
    explanation: '平胃散加山楂、神曲，即保和丸之意（合平胃散）。山楂消食化积、行气散瘀，神曲消食和胃、解表退热，二药消食化滞，与平胃散燥湿运脾相合。',
  },
];

/* ---------- 中药考察：引经报使 ---------- */
const GUIDE_HERBS = [
  { herb: 'qianghuo', jing: '太阳经', note: '羌活善入太阳经，祛风胜湿止痛，常作太阳经引经药，尤善上半身风寒湿痛。' },
  { herb: 'gaoben', jing: '太阳经（巅顶）', note: '藁本入太阳经，祛风散寒、胜湿止痛，善治巅顶痛。' },
  { herb: 'shengma', jing: '阳明经', note: '升麻入阳明经，升举阳气、引药上行，兼散阳明风热。' },
  { herb: 'gegen', jing: '阳明经', note: '葛根入阳明经，解肌发表、升津舒筋，为阳明经引经药。' },
  { herb: 'baizhi', jing: '阳明经', note: '白芷入阳明经，祛风止痛、通鼻窍，善治前额及眉棱骨痛。' },
  { herb: 'chaihu', jing: '少阳经', note: '柴胡入少阳经，和解少阳、疏肝解郁，为少阳经引经药。' },
  { herb: 'cangzhu', jing: '太阴经', note: '苍术入太阴经，燥湿健脾，为太阴经引经药。' },
  { herb: 'xixin', jing: '少阴经', note: '细辛入少阴经，祛风散寒止痛、温肺化饮，为少阴经引经药。' },
  { herb: 'wuzhuyu', jing: '厥阴经', note: '吴茱萸入厥阴经，散寒止痛、降逆止呕，善治巅顶痛、寒疝腹痛。' },
  { herb: 'chuanxiong', jing: '少阳、厥阴经', note: '川芎辛香走窜，上行头目，为少阳、厥阴经引经药，治头痛要药。' },
  { herb: 'jiegeng', jing: '肺经（载药上行）', note: '桔梗宣肺利咽，为“舟楫之剂”，载药上行入肺经。' },
  { herb: 'niuxi', jing: '引药下行', note: '牛膝活血祛瘀、引血下行，常引药下行入肝肾。' },
];

const GUIDE_QUIZ = [
  { q: '少阳经的引经药是？', options: ['羌活', '柴胡', '白芷', '苍术'], answer: 1,
    explain: '柴胡入少阳经，和解少阳、疏肝解郁，为少阳经引经药。' },
  { q: '阳明经的引经药是？', options: ['白芷', '细辛', '柴胡', '吴茱萸'], answer: 0,
    explain: '白芷入阳明经（升麻、葛根亦为阳明经引经药）。' },
  { q: '太阳经的引经药是？', options: ['柴胡', '细辛', '羌活', '吴茱萸'], answer: 2,
    explain: '羌活（藁本）入太阳经，为太阳经引经药。' },
  { q: '太阴经的引经药是？', options: ['白芷', '苍术', '葛根', '川芎'], answer: 1,
    explain: '苍术入太阴经，燥湿健脾，为太阴经引经药。' },
  { q: '少阴经的引经药是？', options: ['细辛', '柴胡', '吴茱萸', '羌活'], answer: 0,
    explain: '细辛入少阴经，为少阴经引经药。' },
  { q: '厥阴经的引经药是？', options: ['白芷', '升麻', '柴胡', '吴茱萸'], answer: 3,
    explain: '吴茱萸（川芎）入厥阴经，为厥阴经引经药。' },
  { q: '白芷是哪一经的引经药？', options: ['阳明经', '太阳经', '少阳经', '太阴经'], answer: 0,
    explain: '白芷入阳明经，善治前额及眉棱骨痛。' },
  { q: '吴茱萸是哪一经的引经药？', options: ['少阴经', '厥阴经', '太阴经', '阳明经'], answer: 1,
    explain: '吴茱萸入厥阴经，善治巅顶痛、寒疝腹痛。' },
  { q: '被称为“舟楫之剂”、能载药上行的药物是？', options: ['牛膝', '柴胡', '桔梗', '升麻'], answer: 2,
    explain: '桔梗宣肺利咽，为“舟楫之剂”，能载药上行入肺经。' },
  { q: '能引血下行、常作引药下行的药物是？', options: ['桔梗', '川芎', '升麻', '牛膝'], answer: 3,
    explain: '牛膝活血祛瘀、引血下行，常引药下行入肝肾。' },
  { q: '藁本善治巅顶头痛，入哪一经？', options: ['太阳经', '阳明经', '少阳经', '少阴经'], answer: 0,
    explain: '藁本入太阳经，祛风散寒、胜湿止痛，善治巅顶痛。' },
  { q: '川芎为哪两经的引经药？', options: ['太阳、阳明经', '少阳、厥阴经', '太阴、少阴经', '阳明、少阳经'], answer: 1,
    explain: '川芎辛香走窜、上行头目，为少阳、厥阴经引经药，治头痛要药。' },
];

// 中药炮制辨别：生品与炮制品在功效上常不同，玩家需辨别生品与炮制品。
const PAOZHI_QUIZ = [
  { q: '生地黄经蒸制炮制后，药性与功效改变，成品叫什么？', options: ['熟地黄', '生地黄', '鲜地黄', '玄参'], answer: 0,
    explain: '生地黄清热凉血、养阴生津；蒸制后为熟地黄，补血滋阴、益精填髓。' },
  { q: '生附子毒性大，经炮制减毒后使用的成品叫什么？', options: ['制附子', '生附子', '附子片', '乌头'], answer: 0,
    explain: '生附子有毒，须经炮制（制附子/炮附子）减毒后入药，回阳救逆。' },
  { q: '生黄芪补气升阳，蜜炙后增强功效的炮制品叫什么？', options: ['炙黄芪', '生黄芪', '蜜黄芪', '黄芪片'], answer: 0,
    explain: '生黄芪补气升阳、固表；蜜炙后为炙黄芪，补中益气之力更强。' },
  { q: '生半夏有毒，经生姜、白矾等炮制后使用的成品叫什么？', options: ['制半夏', '生半夏', '半夏曲', '法半夏'], answer: 0,
    explain: '生半夏有毒，经生姜、白矾等炮制为制半夏（或法半夏），燥湿化痰、降逆止呕。' },
  { q: '生大黄泻下力强，经酒炙后泻下力缓和、善清上焦热，成品叫什么？', options: ['酒大黄', '生大黄', '熟大黄', '大黄炭'], answer: 0,
    explain: '生大黄泻下峻烈；酒大黄泻下力缓，善清上焦火热。' },
  { q: '生大黄经酒蒸后泻下力更缓、偏于泻火解毒的成品叫什么？', options: ['熟大黄', '酒大黄', '生大黄', '大黄炭'], answer: 0,
    explain: '熟大黄（酒熟大黄）泻下力缓，泻火解毒，适用于火毒较盛者。' },
  { q: '生甘草偏清热解毒，经蜜炙后增强补中益气作用，成品叫什么？', options: ['炙甘草', '生甘草', '甘草片', '蜜甘草'], answer: 0,
    explain: '生甘草清热解毒、调和诸药；蜜炙后为炙甘草，补中益气、缓急止痛。' },
  { q: '生白术偏健脾燥湿，经土炒后增强止泻作用，成品叫什么？', options: ['土炒白术', '生白术', '白术片', '焦白术'], answer: 0,
    explain: '生白术健脾燥湿；土炒白术增强补脾止泻之功。' },
  { q: '生地黄与熟地黄，哪一味偏于补血滋阴、益精填髓？', options: ['熟地黄', '生地黄', '玄参', '麦冬'], answer: 0,
    explain: '熟地黄由生地黄蒸制而来，偏于补血滋阴、益精填髓。' },
  { q: '生首乌与制首乌，哪一味偏于补肝肾、益精血、乌须发？', options: ['制首乌', '生首乌', '何首乌', '夜交藤'], answer: 0,
    explain: '生首乌偏解毒、截疟、通便；制首乌经黑豆汁蒸制，补肝肾、益精血、乌须发。' },
];

/* ---------- 针灸取穴 · 常用穴位 ---------- */
// 定位、主治以《针灸学》教材通行表述为参考，仅作学习记忆之用。
// 真人针刺、艾灸须由具备资质的专业人员操作，请勿自行施针。
const ACU_POINTS = [
  // 手太阴肺经
  { name: '尺泽', code: 'LU5', meridian: '手太阴肺经', location: '肘横纹中，肱二头肌腱桡侧凹陷处', indications: '咳嗽、气喘、咳血、咽喉肿痛、肘臂挛痛、急性吐泻', note: '合穴' },
  { name: '列缺', code: 'LU7', meridian: '手太阴肺经', location: '桡骨茎突上方，腕横纹上1.5寸', indications: '头项强痛、咳嗽、气喘、咽喉痛、口眼歪斜', note: '四总穴「头项寻列缺」；八脉交会穴（通任脉）' },
  { name: '少商', code: 'LU11', meridian: '手太阴肺经', location: '拇指末节桡侧，指甲根角侧上方0.1寸', indications: '咽喉肿痛、鼻衄、高热、昏迷', note: '井穴；点刺出血' },
  // 手阳明大肠经
  { name: '合谷', code: 'LI4', meridian: '手阳明大肠经', location: '手背，第1、2掌骨间，第2掌骨桡侧的中点处', indications: '头痛、齿痛、目赤肿痛、咽喉肿痛、热病、经闭、滞产', note: '四总穴「面口合谷收」；孕妇慎用' },
  { name: '曲池', code: 'LI11', meridian: '手阳明大肠经', location: '屈肘成直角，肘横纹外侧端，尺泽与肱骨外上髁连线中点', indications: '热病、咽喉肿痛、齿痛、目赤肿痛、上肢痹痛、高血压、湿疹', note: '合穴' },
  { name: '肩髃', code: 'LI15', meridian: '手阳明大肠经', location: '肩部，三角肌上，臂外展或向前平伸时，肩峰前下方凹陷处', indications: '肩臂挛痛、上肢不遂、风疹', note: '' },
  { name: '迎香', code: 'LI20', meridian: '手阳明大肠经', location: '鼻翼外缘中点旁，鼻唇沟中', indications: '鼻塞、鼻衄、鼻渊、口眼歪斜', note: '' },
  // 足阳明胃经
  { name: '颊车', code: 'ST6', meridian: '足阳明胃经', location: '下颌角前上方约一横指（中指），咀嚼时咬肌隆起处', indications: '齿痛、牙关紧闭、面瘫、颊肿', note: '' },
  { name: '下关', code: 'ST7', meridian: '足阳明胃经', location: '耳屏前，颧弓下缘与下颌切迹之间的凹陷处，闭口取穴', indications: '齿痛、面痛、口眼歪斜、耳疾', note: '' },
  { name: '天枢', code: 'ST25', meridian: '足阳明胃经', location: '脐中旁开2寸', indications: '腹痛、腹胀、便秘、腹泻、月经不调', note: '大肠募穴' },
  { name: '足三里', code: 'ST36', meridian: '足阳明胃经', location: '犊鼻穴下3寸，胫骨前嵴外1横指（中指）', indications: '胃痛、呕吐、腹胀、腹泻、便秘、下肢痿痹、虚劳', note: '四总穴「肚腹三里留」；合穴、胃之下合穴；强壮保健要穴' },
  { name: '丰隆', code: 'ST40', meridian: '足阳明胃经', location: '外踝尖上8寸，条口穴外1寸，胫骨前嵴外2横指', indications: '痰多、咳嗽、哮喘、眩晕、癫狂', note: '络穴；化痰要穴' },
  { name: '内庭', code: 'ST44', meridian: '足阳明胃经', location: '足背第2、3趾间，趾蹼缘后方赤白肉际处', indications: '齿痛、咽喉肿痛、口臭、胃热、足背肿痛', note: '荥穴' },
  // 足太阴脾经
  { name: '三阴交', code: 'SP6', meridian: '足太阴脾经', location: '内踝尖上3寸，胫骨内侧缘后际', indications: '月经不调、痛经、带下、遗精、阳痿、失眠、脾胃虚弱、下肢痿痹', note: '足三阴经交会穴；孕妇慎用' },
  { name: '阴陵泉', code: 'SP9', meridian: '足太阴脾经', location: '胫骨内侧髁下方凹陷处', indications: '腹胀、腹泻、水肿、小便不利、膝痛', note: '合穴' },
  { name: '血海', code: 'SP10', meridian: '足太阴脾经', location: '屈膝，髌骨内上缘上2寸，股内侧肌隆起处', indications: '月经不调、痛经、经闭、崩漏、湿疹、瘾疹', note: '' },
  // 手少阴心经
  { name: '神门', code: 'HT7', meridian: '手少阴心经', location: '腕掌侧横纹尺侧端，尺侧腕屈肌腱的桡侧凹陷处', indications: '心悸、失眠、健忘、心烦、癫狂痫', note: '原穴、输穴' },
  // 手太阳小肠经
  { name: '后溪', code: 'SI3', meridian: '手太阳小肠经', location: '微握拳，第5掌指关节后尺侧的远侧掌横纹头赤白肉际', indications: '头项强痛、落枕、腰背痛、手指挛痛、热病、癫狂', note: '八脉交会穴（通督脉）' },
  { name: '天宗', code: 'SI11', meridian: '手太阳小肠经', location: '肩胛冈下窝中央凹陷处', indications: '肩胛疼痛、肩周炎、气喘、乳痈', note: '' },
  { name: '听宫', code: 'SI19', meridian: '手太阳小肠经', location: '耳屏前，下颌骨髁状突的后方，张口时凹陷处', indications: '耳鸣、耳聋、聤耳、齿痛', note: '' },
  // 足太阳膀胱经
  { name: '肺俞', code: 'BL13', meridian: '足太阳膀胱经', location: '第3胸椎棘突下，旁开1.5寸', indications: '咳嗽、气喘、咯血、盗汗、鼻塞', note: '肺之背俞穴' },
  { name: '肾俞', code: 'BL23', meridian: '足太阳膀胱经', location: '第2腰椎棘突下，旁开1.5寸', indications: '腰痛、遗尿、遗精、阳痿、月经不调、耳鸣、耳聋', note: '肾之背俞穴' },
  { name: '委中', code: 'BL40', meridian: '足太阳膀胱经', location: '腘横纹中点，股二头肌腱与半腱肌腱的中间', indications: '腰背痛、下肢痿痹、腹痛、吐泻、小便不利', note: '四总穴「腰背委中求」；合穴、膀胱之下合穴' },
  { name: '承山', code: 'BL57', meridian: '足太阳膀胱经', location: '腓肠肌两肌腹之间凹陷的顶端处，约在委中与昆仑连线之中点', indications: '腰腿挛痛、脚跟痛、痔疾、便秘', note: '' },
  // 足少阴肾经
  { name: '涌泉', code: 'KI1', meridian: '足少阴肾经', location: '足底部，蜷足时足前部凹陷处，约当足底第2、3趾趾缝纹头端与足跟连线的前1/3与后2/3交点上', indications: '昏厥、中暑、癫狂痫、小儿惊风、头痛、眩晕、咽喉肿痛、足心热', note: '井穴' },
  { name: '太溪', code: 'KI3', meridian: '足少阴肾经', location: '内踝尖与跟腱之间的凹陷处', indications: '头痛、眩晕、耳鸣、耳聋、失眠、遗精、阳痿、月经不调、腰痛、消渴', note: '原穴、输穴' },
  { name: '照海', code: 'KI6', meridian: '足少阴肾经', location: '内踝尖下方1寸，内踝下缘边际凹陷中', indications: '失眠、嗜卧、咽喉干痛、月经不调、带下、小便频数', note: '八脉交会穴（通阴跷脉）' },
  // 手厥阴心包经
  { name: '内关', code: 'PC6', meridian: '手厥阴心包经', location: '腕横纹上2寸，掌长肌腱与桡侧腕屈肌腱之间', indications: '心痛、心悸、胸闷、胃痛、呕吐、呃逆、失眠、眩晕、癫痫', note: '络穴；八脉交会穴（通阴维脉）；「内关配公孙，胃心胸」' },
  // 手少阳三焦经
  { name: '中渚', code: 'TE3', meridian: '手少阳三焦经', location: '手背，第4、5掌骨间，第4掌指关节近端凹陷中', indications: '头痛、目赤、耳鸣耳聋、咽喉肿痛、手指屈伸不利', note: '输穴' },
  { name: '外关', code: 'TE5', meridian: '手少阳三焦经', location: '腕背横纹上2寸，尺骨与桡骨之间', indications: '热病、头痛、目赤肿痛、耳鸣、耳聋、胁肋痛、上肢痿痹', note: '络穴；八脉交会穴（通阳维脉）' },
  { name: '支沟', code: 'TE6', meridian: '手少阳三焦经', location: '腕背横纹上3寸，尺骨与桡骨之间', indications: '便秘、胁肋痛、落枕、热病、耳鸣', note: '便秘常用穴' },
  { name: '翳风', code: 'TE17', meridian: '手少阳三焦经', location: '耳垂后方，乳突与下颌角之间的凹陷处', indications: '耳鸣、耳聋、口眼歪斜、牙关紧闭、齿痛、颊肿', note: '' },
  // 足少阳胆经
  { name: '风池', code: 'GB20', meridian: '足少阳胆经', location: '枕骨之下，胸锁乳突肌上端与斜方肌上端之间的凹陷处', indications: '头痛、眩晕、目赤肿痛、鼻衄、耳鸣、颈项强痛、感冒、中风', note: '深部近延髓，针刺须严格掌握方向与深度' },
  { name: '肩井', code: 'GB21', meridian: '足少阳胆经', location: '肩上，第7颈椎棘突与肩峰最外侧点连线的中点', indications: '颈项强痛、肩背痹痛、乳痈、难产、上肢不遂', note: '孕妇禁用' },
  { name: '环跳', code: 'GB30', meridian: '足少阳胆经', location: '侧卧屈股，股骨大转子最凸点与骶管裂孔连线的外1/3与内2/3交点处', indications: '腰腿痛、下肢痿痹、半身不遂', note: '' },
  { name: '阳陵泉', code: 'GB34', meridian: '足少阳胆经', location: '腓骨小头前下方凹陷处', indications: '胁痛、口苦、呕吐、黄疸、下肢痿痹、膝肿痛、小儿惊风', note: '筋会；合穴、胆之下合穴' },
  { name: '悬钟', code: 'GB39', meridian: '足少阳胆经', location: '外踝尖上3寸，腓骨前缘', indications: '颈项强痛、胸胁胀痛、下肢痿痹、咽喉肿痛', note: '髓会' },
  // 足厥阴肝经
  { name: '行间', code: 'LR2', meridian: '足厥阴肝经', location: '足背，第1、2趾间，趾蹼缘后方赤白肉际处', indications: '头痛、目眩、目赤肿痛、胁痛、口苦、崩漏、痛经、癫痫', note: '荥穴' },
  { name: '太冲', code: 'LR3', meridian: '足厥阴肝经', location: '足背，第1、2跖骨间，跖骨底结合部前方凹陷中，或触及动脉搏动', indications: '头痛、眩晕、目赤肿痛、口苦、胁痛、月经不调、痛经、癫狂痫、小儿惊风', note: '原穴、输穴' },
  { name: '期门', code: 'LR14', meridian: '足厥阴肝经', location: '乳头直下，第6肋间隙，前正中线旁开4寸', indications: '胸胁胀痛、呃逆、呕吐、乳痈、郁证', note: '肝之募穴' },
  // 任脉
  { name: '关元', code: 'CV4', meridian: '任脉', location: '下腹部，前正中线上，脐中下3寸', indications: '遗尿、小便频数、遗精、阳痿、月经不调、痛经、不孕、虚劳', note: '小肠募穴；孕妇慎用' },
  { name: '气海', code: 'CV6', meridian: '任脉', location: '下腹部，前正中线上，脐中下1.5寸', indications: '腹痛、腹泻、便秘、遗尿、遗精、阳痿、月经不调、虚脱', note: '补气要穴；孕妇慎用' },
  { name: '中脘', code: 'CV12', meridian: '任脉', location: '上腹部，前正中线上，脐中上4寸', indications: '胃痛、腹胀、呕吐、呃逆、纳呆、泄泻、黄疸', note: '胃之募穴；八会穴之腑会' },
  { name: '膻中', code: 'CV17', meridian: '任脉', location: '胸部，前正中线上，平第4肋间，两乳头连线的中点', indications: '咳嗽、气喘、胸痛、心悸、乳少、噎膈', note: '心包募穴；八会穴之气会' },
  // 督脉
  { name: '大椎', code: 'GV14', meridian: '督脉', location: '后正中线上，第7颈椎棘突下凹陷中', indications: '热病、疟疾、恶寒发热、咳嗽、气喘、项强、癫狂痫', note: '诸阳之会' },
  { name: '百会', code: 'GV20', meridian: '督脉', location: '头部，前发际正中直上5寸，或头顶正中线与两耳尖连线的交点处', indications: '头痛、眩晕、中风失语、癫狂痫、失眠、健忘、脱肛、阴挺', note: '诸阳之会' },
  { name: '水沟', code: 'GV26', meridian: '督脉', location: '人中沟的上1/3与中1/3交点处', indications: '昏迷、晕厥、中暑、癫狂痫、急慢惊风、口眼歪斜、腰脊强痛', note: '急救要穴' },
  // 经外奇穴
  { name: '四神聪', code: 'EX-HN1', meridian: '经外奇穴', location: '头顶部，百会穴前后左右各1寸，共4穴', indications: '头痛、眩晕、失眠、健忘、癫痫', note: '经外奇穴' },
  { name: '太阳', code: 'EX-HN5', meridian: '经外奇穴', location: '颞部，眉梢与目外眦之间，向后约1横指的凹陷处', indications: '头痛、目疾、齿痛、面瘫', note: '经外奇穴' },
  { name: '定喘', code: 'EX-B7', meridian: '经外奇穴', location: '脊柱区，横平第7颈椎棘突下，后正中线旁开0.5寸', indications: '哮喘、咳嗽、落枕、肩背痛', note: '经外奇穴' },
  { name: '落枕穴', code: 'EX-UE8', meridian: '经外奇穴', location: '手背，第2、3掌骨间，掌指关节后约0.5寸（外劳宫）', indications: '落枕、颈椎病、手臂痛、胃痛', note: '经外奇穴' },
];

/* ---------- 针灸取穴 · 常见病证取穴 ---------- */
const ACU_PRESCRIPTIONS = [
  { condition: '感冒', points: ['风池', '大椎', '合谷', '列缺'], note: '风寒加风门、肺俞；风热加曲池、少商。' },
  { condition: '头痛', points: ['百会', '太阳', '风池', '合谷'], note: '前额痛加印堂、阳白；偏头痛加率谷、外关；后枕痛加天柱、后溪；巅顶痛加四神聪、太冲。' },
  { condition: '失眠', points: ['神门', '内关', '三阴交', '照海', '四神聪'], note: '心脾两虚加心俞、脾俞；心胆气虚加胆俞、丘墟；肝郁化火加行间、太冲。' },
  { condition: '胃痛', points: ['中脘', '足三里', '内关'], note: '肝气犯胃加太冲、期门；脾胃虚寒加气海、关元（可灸）。' },
  { condition: '恶心呕吐', points: ['内关', '中脘', '足三里', '膻中'], note: '寒吐加胃俞、上脘；热吐加合谷、内庭；食积加下脘、璇玑。' },
  { condition: '腹泻', points: ['天枢', '中脘', '足三里'], note: '寒湿加神阙（灸）、阴陵泉；湿热加曲池、内庭；脾虚加脾俞、肾俞。' },
  { condition: '便秘', points: ['天枢', '支沟', '足三里'], note: '热秘加曲池、内庭；气秘加太冲、气海；虚秘加脾俞、肾俞。' },
  { condition: '腰痛', points: ['肾俞', '委中', '承山'], note: '寒湿加腰阳关、大肠俞；肾虚加太溪、关元。' },
  { condition: '痛经', points: ['关元', '三阴交', '血海', '太冲'], note: '寒凝加归来、地机（可灸）；气滞加气海、行间；气血虚加脾俞、足三里。' },
  { condition: '月经不调', points: ['关元', '三阴交', '血海', '气海'], note: '先期加血海、地机；后期加气海、足三里；先后无定期加肝俞、期门。' },
  { condition: '牙痛', points: ['合谷', '颊车', '下关'], note: '风火加外关、风池；胃火加内庭、曲池；虚火加太溪、照海。' },
  { condition: '咽喉肿痛', points: ['少商', '合谷', '曲池', '照海'], note: '实热加内庭、鱼际（少商可点刺出血）；阴虚加太溪、列缺。' },
  { condition: '眩晕', points: ['风池', '百会', '太冲', '太溪'], note: '肝阳上亢加行间、侠溪；痰湿加丰隆、中脘；气血虚加脾俞、足三里。' },
  { condition: '咳嗽', points: ['肺俞', '列缺', '尺泽', '定喘'], note: '风寒加风门；风热加曲池、大椎；痰多加丰隆、中脘；咽痛加少商。' },
  { condition: '哮喘', points: ['定喘', '肺俞', '膻中', '尺泽'], note: '寒哮加风门、列缺；热哮加曲池、丰隆；虚喘加肾俞、太溪。' },
  { condition: '落枕', points: ['落枕穴', '后溪', '风池', '悬钟'], note: '疼痛连肩加肩井、天宗；颈项僵硬加百会、大椎。' },
  { condition: '耳鸣', points: ['听宫', '翳风', '外关', '太溪'], note: '肝火上扰加行间、太冲；肾虚加肾俞、关元；痰火加丰隆、内庭。' },
  { condition: '鼻塞', points: ['迎香', '合谷', '列缺'], note: '风寒加风池、大椎；风热加曲池、少商。' },
  { condition: '肩周疼痛', points: ['肩髃', '肩井', '天宗', '后溪'], note: '风寒加风池、合谷；气血虚加足三里；疼痛顽固加条口、承山。' },
];

/* ---------- 问诊实践 · 专业问诊项目（十问歌） ---------- */
// 以《十问歌》为纲，按专业问诊的常规项目分组，用于给玩家的问诊打分。
// keys 为该方面对应的精确关键词：玩家的话里命中任一关键词，即算问到了这个方面。
const CONSULT_CHECKLIST = [
  { id: 'hanre', label: '寒热', keys: ['怕冷', '畏寒', '恶寒', '怕风', '发热', '发烧', '体温', '潮热', '热', '冷', '寒', '凉'], hint: '问怕冷、发热、恶寒、恶风、体温等寒热情况' },
  { id: 'han', label: '汗', keys: ['出汗', '汗出', '自汗', '盗汗', '虚汗', '淌汗', '无汗', '没汗', '汗'], hint: '问出汗多少、自汗、盗汗、有无汗' },
  { id: 'toushen', label: '头身', keys: ['头', '身', '腰', '背', '四肢', '手脚', '手足', '关节', '麻', '木', '酸', '沉', '重', '眩晕', '目眩'], hint: '问头身疼痛、酸麻、沉重及部位性质' },
  { id: 'erbian', label: '二便', keys: ['大便', '小便', '尿', '便', '拉', '腹泻', '便秘', '排便', '拉肚子', '便溏', '便稀', '下利', '便血', '尿频', '尿少', '尿多', '尿痛', '尿血', '遗尿'], hint: '问大便次数与性状、小便多少与颜色' },
  { id: 'yinshi', label: '饮食', keys: ['吃', '饭', '胃口', '食欲', '食', '纳', '进食', '饱', '嗳气', '打嗝', '消化', '反酸', '恶心', '呕吐', '吞咽', '口味', '口苦', '口甜', '口酸', '口淡', '口腻', '口臭', '嘴里', '口腔', '嘴唇'], hint: '问胃口、食欲、食量、口味、恶心呕吐' },
  { id: 'xiongfu', label: '胸腹', keys: ['胸', '胁', '肋', '心口', '腹', '肚子', '腹胀', '腹痛', '腹满', '痞满', '胃脘'], hint: '问胸闷、胸痛、腹胀、腹痛、痞满' },
  { id: 'ermu', label: '耳目', keys: ['耳', '眼睛', '眼', '目', '视力', '眼花', '眼干', '眼红', '耳鸣', '耳聋', '听力', '鼻子', '鼻', '鼻塞', '流涕', '鼻血', '嗅觉', '嗓子', '咽', '喉', '咽喉'], hint: '问耳鸣耳聋、目疾、鼻塞流涕、咽喉情况' },
  { id: 'kouke', label: '口渴', keys: ['口干', '口渴', '想喝', '喝水', '饮水', '渴', '干'], hint: '问口渴与否、饮水多少、喜冷喜热' },
  { id: 'jiubing', label: '旧病病因', keys: ['多久', '多长时间', '什么时候', '几年', '几天', '几个月', '多长', '病史', '以前', '过去', '起病', '发病', '后来', '反复', '加重', '缓解', '怎么不舒服', '哪里不舒服', '什么情况', '怎么回事', '怎么了', '哪里痛', '哪里难受'], hint: '问起病时间、病程、既往病史、诱因' },
  { id: 'shuimian', label: '睡眠', keys: ['睡眠', '睡', '失眠', '梦', '醒', '眠', '入睡', '睡觉', '多梦', '早醒', '嗜睡', '夜尿'], hint: '问睡眠好坏、多梦、早醒、嗜睡' },
  { id: 'jingshen', label: '精神情志', keys: ['精神', '神志', '倦怠', '乏力', '没劲', '累', '力气', '懒', '没力', '疲倦', '虚', '气短', '少气', '懒言', '心慌', '心悸', '心跳', '心烦', '烦躁', '烦', '急', '脾气', '情绪', '生气', '发火', '抑郁', '郁闷', '叹气', '心情', '焦虑'], hint: '问精神、乏力、情绪、心慌心悸' },
  { id: 'funv', label: '妇女经带', keys: ['月经', '经期', '经量', '例假', '经血', '血色', '痛经', '月经不调', '闭经', '崩漏', '带下', '白带', '黄带'], hint: '问月经、经期、经量、带下（女性患者）' },
];

/* ---------- 针灸实践 · 补泻手法 ---------- */
const ACU_TECHNIQUES = {
  bu: {
    name: '补法',
    summary: '适用于虚证。手法宜轻、慢进快出，或顺时针捻转、重插轻提，以激发经气、扶正补虚。',
  },
  xie: {
    name: '泻法',
    summary: '适用于实证。手法宜重、快进慢出，或逆时针捻转、轻插重提，以泻邪气、清热通滞。',
  },
  ping: {
    name: '平补平泻',
    summary: '适用于虚实不明显或虚实夹杂。手法均匀、不轻不重，以调和气机、平补平泻。',
  },
};

const ACU_DEPTH = {
  shallow: { name: '浅刺', note: '进针较浅，多用于头面、颈项、皮薄肉少及敏感部位。' },
  medium: { name: '中刺', note: '进针适中，为多数四肢、腹背穴位的常规深度。' },
  deep: { name: '深刺', note: '进针较深，多用于肌肉丰厚处；需避开重要脏器与大血管。' },
};

/* ---------- 针灸实践 · 行针（手动操作）判定规则 ---------- */
// 补法/泻法对应的行针手法要点；平补平泻为均匀操作，任一手法均可。
const ACU_MANIP_RULES = {
  nian: {
    name: '捻转',
    fields: ['dir', 'strength', 'speed'],
    labels: { dir: '捻转方向', strength: '捻转轻重', speed: '捻转快慢' },
    options: { dir: ['顺时针', '逆时针'], strength: ['轻', '重'], speed: ['慢', '快'] },
    expect: {
      bu: { dir: '顺时针', strength: '轻', speed: '慢' },
      xie: { dir: '逆时针', strength: '重', speed: '快' },
      ping: { dir: '任意', strength: '任意', speed: '任意' },
    },
    explain: '捻转补泻：补法顺时针、轻而慢；泻法逆时针、重而快。',
  },
  tishen: {
    name: '提插',
    fields: ['lift'],
    labels: { lift: '提插方式' },
    options: { lift: ['重插轻提', '轻插重提'] },
    expect: {
      bu: { lift: '重插轻提' },
      xie: { lift: '轻插重提' },
      ping: { lift: '任意' },
    },
    explain: '提插补泻：补法重插轻提；泻法轻插重提。',
  },
  yingsui: {
    name: '迎随',
    fields: ['dir'],
    labels: { dir: '迎随方向' },
    options: { dir: ['顺经', '逆经'] },
    expect: {
      bu: { dir: '顺经' },
      xie: { dir: '逆经' },
      ping: { dir: '任意' },
    },
    explain: '迎随补泻：顺经为补，逆经为泻。',
  },
};

/* ---------- 针灸实践 · 情境练习 ---------- */
const ACU_SCENARIOS = [
  { condition: '胃痛（脾胃虚寒）', point: '足三里', technique: 'bu', explain: '脾胃虚寒属虚证，宜补法。足三里为胃之下合穴，补之可温中健脾、和胃止痛。' },
  { condition: '胃痛（肝气犯胃）', point: '太冲', technique: 'xie', explain: '肝气犯胃属实证，宜泻法。太冲为肝经原穴，泻之可疏肝理气、和胃止痛。' },
  { condition: '失眠（心脾两虚）', point: '神门', technique: 'bu', explain: '心脾两虚属虚证，宜补法。神门为心经原穴，补之可宁心安神。' },
  { condition: '头痛（肝阳上亢）', point: '太冲', technique: 'xie', explain: '肝阳上亢属实证，宜泻法。太冲为肝经原穴，泻之可平肝潜阳、息风止痛。' },
  { condition: '便秘（热秘）', point: '支沟', technique: 'xie', explain: '热秘属实热，宜泻法。支沟为三焦经穴，泻之可通腑泄热、行气通便。' },
  { condition: '腹泻（脾虚）', point: '足三里', technique: 'bu', explain: '脾虚腹泻属虚证，宜补法。足三里补之可健脾益气、涩肠止泻。' },
  { condition: '眩晕（肝阳上亢）', point: '太冲', technique: 'xie', explain: '肝阳上亢属实证，宜泻法。太冲泻之可平肝潜阳、息风止眩。' },
  { condition: '牙痛（胃火炽盛）', point: '内庭', technique: 'xie', explain: '胃火炽盛属实热，宜泻法。内庭为胃经荥穴，泻之可清胃泻火、止痛。' },
  { condition: '咽喉肿痛（实热）', point: '少商', technique: 'xie', explain: '实热咽痛宜泻法，少商为肺经井穴，可点刺出血以泻热利咽。' },
  { condition: '腰痛（肾虚）', point: '肾俞', technique: 'bu', explain: '肾虚腰痛属虚证，宜补法。肾俞为肾之背俞穴，补之可补肾强腰。' },
];

/* 病例库数据见 cases.js（70 个病例，含口语化问诊） */

/* ---------- 游戏状态 ---------- */
const state = {
  screen: 'menu',
  caseIndex: 0,
  currentCase: null,
  fourDiagnosisStage: 0,
  // 辨证阶段：玩家手写（病、证、法），不是点选
  diseaseText: '',
  syndromeText: '',
  methodText: '',
  // 开方阶段：玩家手写的方剂名
  formulaText: '',
  formulaConfirmed: false,
  // 开方阶段：玩家已选药及角色
  prescription: [], // [{ herb, dose }]（dose 为用量克数的字符串）
  score: 0,
  finishedCases: [],
  // 对话式问诊
  askChat: [],      // [{ who: 'me'|'patient', text }]
  askCount: 0,     // 已提问条数
  askTopics: [],   // 已问到的问诊条目下标
  lookAnswer: '',  // 玩家对舌象的观察回答
  lookAnswered: false, // 望诊是否已提交观察
  mnQuiz: null,    // 方歌记忆小测状态
  add: null,       // 方子加味状态
  herbExamMode: 'home', // 中药考察：home / study / nature / guide
  herbExamQuiz: null,   // 中药考察当前题目
  herbExamQuery: '',    // 中药考察搜索词（速览/看药物共用）
  herbLetter: 'all',    // 抓药药池当前字母（拼音首字母）
  herbQuery: '',        // 抓药药池搜索词
  acuMode: 'home',      // 针灸取穴：home / points / quiz
  acuQuiz: null,        // 针灸取穴当前题目
  // 问诊与针灸实践
  practiceMode: 'ask',      // practice：ask / acu
  acuPracticeMode: 'free',  // 针灸实践：free / scenario
  consultCaseIndex: 0,      // 问诊实践使用的病例
  consultCovered: [],       // 问诊实践已覆盖的检查项 id
  consultChat: [],          // 问诊实践对话
  consultReport: null,      // 问诊实践评分报告
  acuSelPoint: '',          // 针灸实践选中的穴位
  acuTech: '',              // 针灸实践选择的手法（bu/xie/ping）
  acuDepth: '',             // 针灸实践选择的进针深度
  acuFreeFeedback: '',      // 针灸自由练习的施针反馈
  acuManip: '',             // 行针手法：nian / tishen / yingsui
  acuManipDir: '',          // 捻转方向 / 迎随方向
  acuManipStrength: '',     // 捻转轻重
  acuManipSpeed: '',        // 捻转快慢
  acuManipLift: '',         // 提插方式
  acuManipFeedback: '',     // 行针判定反馈
  acuManipPhase: 'insert',  // 行针动画阶段：insert 进针 / manip 行针 / done 已判定
  acuScenario: null,        // 针灸实践当前情境
  acuScenarioPoint: '',     // 针灸情境选中的穴位
  acuScenarioTech: '',      // 针灸情境选中的手法
  acuScenarioAnswered: false,

  // 拔罐疗法模块
  cuppingMode: 'home',   // home / methods / safety / quiz
  cuppingQuiz: null,     // 拔罐小测当前题目
  cuppingSim: null,      // 模拟留罐：{ minutes, running, done }

  // 手动拔罐模块
  cuppingManual: null,   // { step, point, tool, suction, minutes, done, result }
}

/* ---------- 工具函数 ---------- */
function $(id) { return document.getElementById(id); }

function renderHerbName(key) { return HERBS[key] ? HERBS[key].name : key; }

function createButton(text, className, onclick) {
  const btn = document.createElement('button');
  btn.className = className || '';
  btn.textContent = text;
  if (onclick) btn.addEventListener('click', onclick);
  return btn;
}

/* ---------- 屏幕切换 ---------- */
const screens = ['menu', 'cases', 'diagnose', 'syndromes', 'prescription', 'result', 'library', 'mnemonics', 'additions', 'herbexam', 'acu', 'practice', 'cupping'];

function showScreen(name) {
  state.screen = name;
  screens.forEach((s) => {
    const el = $(s + '-screen');
    if (el) el.classList.toggle('hidden', s !== name);
  });
  window.scrollTo(0, 0);
}

/* ---------- 菜单 ---------- */
function initMenu() {
  const grid = $('menu-cards');
  grid.innerHTML = '';

  const playBtn = createButton('开始悬壶', 'menu-btn primary', () => {
    renderCaseList();
    showScreen('cases');
  });
  const libBtn = createButton('医理药库', 'menu-btn', () => {
    renderLibrary();
    showScreen('library');
  });
  const mnBtn = createButton('方歌记忆', 'menu-btn', () => {
    renderMnemonics();
    showScreen('mnemonics');
  });
  const addBtn = createButton('方子加味', 'menu-btn', () => {
    startAdditionRound();
    showScreen('additions');
  });
  const herbBtn = createButton('中药考察', 'menu-btn', () => {
    openHerbExam();
  });
  const acuBtn = createButton('针灸取穴', 'menu-btn', () => {
    openAcu();
  });
  const practiceBtn = createButton('问诊针灸实践', 'menu-btn', () => {
    openPractice();
  });
  const cuppingBtn = createButton('拔罐疗法', 'menu-btn', () => {
    openCupping();
  });
  const resetBtn = createButton('重置进度', 'menu-btn danger', () => {
    state.finishedCases = [];
    renderCaseList();
    toast('已重置诊疗记录，重新开始悬壶之路。');
  });
  grid.appendChild(playBtn);
  grid.appendChild(libBtn);
  grid.appendChild(mnBtn);
  grid.appendChild(addBtn);
  grid.appendChild(herbBtn);
  grid.appendChild(acuBtn);
  grid.appendChild(practiceBtn);
  grid.appendChild(cuppingBtn);
  grid.appendChild(resetBtn);
}

/* ---------- 病例选择 ---------- */
function renderCaseList() {
  const list = $('case-list');
  list.innerHTML = '';
  // 若当前正进行某案，择案页显示「退出当前案例」按钮；否则隐藏
  const exitBtn = $('exit-case-btn-cases');
  if (exitBtn) exitBtn.classList.toggle('hidden', !state.currentCase);
  // 用中性的“第 N 案”代替病例标题，避免标题里的证型提示泄底
  CASES.forEach((c, i) => {
    const card = document.createElement('div');
    card.className = 'case-card';
    const done = state.finishedCases.includes(c.id);
    if (done) card.classList.add('done');

    const title = document.createElement('h3');
    title.textContent = '第 ' + (i + 1) + ' 案';
    card.appendChild(title);

    const info = document.createElement('p');
    info.textContent = c.patient.name + ' · ' + c.patient.age + '岁 · ' +
      (c.patient.gender === '男' ? '男' : '女');
    card.appendChild(info);

    const enter = document.createElement('p');
    enter.className = 'case-enter';
    enter.textContent = '点击进入四诊：先观察舌象作答，再向患者问诊';
    card.appendChild(enter);

    const tag = document.createElement('span');
    tag.className = 'case-tag';
    tag.textContent = done ? '已诊疗' : '待诊疗';
    card.appendChild(tag);

    card.addEventListener('click', () => startCase(i));
    list.appendChild(card);
  });
}

function startCase(index) {
  state.caseIndex = index;
  state.currentCase = CASES[index];
  state.fourDiagnosisStage = 0;
  state.diseaseText = '';
  state.syndromeText = '';
  state.methodText = '';
  state.formulaText = '';
  state.formulaConfirmed = false;
  state.prescription = [];
  const oldSynFeedback = $('syn-feedback');
  if (oldSynFeedback) oldSynFeedback.innerHTML = '';
  const oldFormulaFeedback = $('formula-feedback');
  if (oldFormulaFeedback) oldFormulaFeedback.innerHTML = '';
  state.askChat = [];
  state.askCount = 0;
  state.askTopics = [];
  state.lookAnswer = '';
  state.lookAnswered = false;
  renderFourDiagnosis();
  showScreen('diagnose');
}

// 随时退出当前案例：清空本次诊疗状态，返回病例列表
function exitCase() {
  stopPulseAnim();
  state.currentCase = null;
  state.caseIndex = -1;
  state.fourDiagnosisStage = 0;
  state.diseaseText = '';
  state.syndromeText = '';
  state.methodText = '';
  state.formulaText = '';
  state.formulaConfirmed = false;
  state.prescription = [];
  state.askChat = [];
  state.askCount = 0;
  state.askTopics = [];
  state.lookAnswer = '';
  state.lookAnswered = false;
  const synFeedback = $('syn-feedback');
  if (synFeedback) synFeedback.innerHTML = '';
  const formulaFeedback = $('formula-feedback');
  if (formulaFeedback) formulaFeedback.innerHTML = '';
  renderCaseList();
  showScreen('cases');
  toast('已退出当前案例，返回病例列表。');
}

/* ---------- 四诊 ---------- */
function renderFourDiagnosis() {
  stopPulseAnim();
  const c = state.currentCase;
  $('case-title').textContent = '第 ' + (state.caseIndex + 1) + ' 案 · 四诊';
  $('patient-info').textContent =
    '患者：' + c.patient.name + '，' + c.patient.age + '岁，' + c.patient.gender +
    '　（病情向患者本人询问）';

  const stages = ['look', 'smell', 'ask', 'pulse'];
  const stageNames = ['望诊', '闻诊', '问诊', '切诊'];
  // 阶段索引合法范围是 0~3；4 表示「四诊已全」（辨证页「返回四诊」会设成 4），
  // 渲染时按最后一个阶段（切诊）展示，避免取到 undefined 导致渲染抛错、屏幕不切换。
  const cur = Math.min(state.fourDiagnosisStage, stages.length - 1);
  const container = $('four-diag-content');
  container.innerHTML = '';

  // 用 tab 方式展示四诊，可随时切换，不再强制按顺序
  const tabContainer = document.createElement('div');
  tabContainer.className = 'diag-tabs';
  stages.forEach((stage, i) => {
    const btn = document.createElement('button');
    btn.className = 'diag-tab' + (i === cur ? ' active' : '');
    btn.textContent = stageNames[i];
    btn.addEventListener('click', () => {
      state.fourDiagnosisStage = i;
      renderFourDiagnosis();
    });
    tabContainer.appendChild(btn);
  });
  container.appendChild(tabContainer);

  // 问诊面板常驻：无论当前是哪一诊，都可以随时向患者提问。
  renderAskStage(container, c);

  // 已完成的阶段（展示）
  for (let i = 0; i < stages.length; i++) {
    if (i === cur) continue;
    if (stages[i] === 'ask') continue; // 问诊记录已由常驻面板承载
    if (stages[i] === 'look') {
      appendLookLogBlock(container, c);
    } else if (stages[i] === 'pulse') {
      appendPulseGuideBlock(container, c);
    } else {
      appendStageBlock(container, stages[i], stageNames[i], c.fourDiagnosis[stages[i]], false, c);
    }
  }

  // 当前阶段（可点击展开）
  const current = stages[cur];
  if (current === 'look') {
    renderLookStage(container, c);
  } else if (current === 'ask') {
    // 问诊内容已由上方常驻面板承载，此处不再重复渲染
  } else if (current === 'pulse') {
    renderPulseStage(container, c);
  } else {
    const block = document.createElement('div');
    block.className = 'stage-block current';
    const h = document.createElement('h3');
    h.textContent = stageNames[cur] + '（点击查看）';
    block.appendChild(h);
    const detail = document.createElement('div');
    detail.className = 'stage-detail hidden';
    appendStageBlock(detail, current, stageNames[cur], c.fourDiagnosis[current], true, c);
    block.appendChild(detail);
    block.addEventListener('click', () => {
      detail.classList.toggle('hidden');
    });
    container.appendChild(block);
  }

  // 四诊完成提示（仅当所有诊都看过一遍后显示）
  const allSeen = state.fourDiagnosisStage >= 0; // 任意阶段都可随时去辨证
  const finish = document.createElement('div');
  finish.className = 'stage-finish';
  finish.innerHTML = '<p class="flash">四诊信息随时可查，确认后可前往辨证。</p>';
  container.appendChild(finish);

  const stepEl = $('diag-step');
  stepEl.textContent = '';

  const nextBtn = $('diag-next');
  nextBtn.disabled = false;
  nextBtn.textContent = '四诊已全，去辨证';
}

/* ---------- 望诊 · 看舌答话 ---------- */
// 把实际望诊文本拆成「舌象要点」，只保留含舌/苔/齿痕的短语，作为判分依据。
function lookKeyPhrases(c) {
  const raw = (c.fourDiagnosis && c.fourDiagnosis.look || []).join('，');
  const parts = raw.split(/[，,、；;\s]+/).map((s) => s.trim()).filter(Boolean);
  return parts.filter((p) => /舌|苔|齿痕/.test(p));
}

function lookPhraseMatch(answer, phrase) {
  const a = answer.trim();
  const p = phrase.trim();
  if (!a || !p) return false;
  // 去掉「舌质 / 舌苔 / 舌象」等固定词后比较，让「舌淡红」也能对上「舌质淡红」
  const na = a.replace(/舌质|舌苔|舌象/g, '').replace(/\s/g, '').trim();
  const np = p.replace(/舌质|舌苔|舌象/g, '').replace(/\s/g, '').trim();
  if (na.indexOf(np) >= 0 || np.indexOf(na) >= 0) return true;
  // 宽松判分：只要把答案里的特征字覆盖到要点的大部分，即算对上，不必一字不差。
  const chars = [];
  for (const ch of np) { if (chars.indexOf(ch) < 0) chars.push(ch); }
  if (!chars.length) return false;
  let hit = 0;
  chars.forEach((ch) => { if (na.indexOf(ch) >= 0) hit += 1; });
  return hit / chars.length >= 0.6;
}

function lookEvaluate(answer, c) {
  const phrases = lookKeyPhrases(c);
  const matched = phrases.filter((p) => lookPhraseMatch(answer, p));
  const missing = phrases.filter((p) => !lookPhraseMatch(answer, p));
  return { phrases, matched, missing, total: phrases.length };
}

function appendTongueImg(block, c) {
  if (!c || !c.tongue) return;
  const imgWrap = document.createElement('div');
  imgWrap.className = 'tongue-wrap';
  const img = document.createElement('img');
  img.src = c.tongue + '?v=2';
  img.alt = '舌象图';
  img.className = 'tongue-img';
  imgWrap.appendChild(img);
  const cap = document.createElement('div');
  cap.className = 'tongue-caption';
  cap.textContent = '舌象 · 真实舌象照片（仅供学习参考，临床须由医师面诊）';
  imgWrap.appendChild(cap);
  const note = document.createElement('div');
  note.className = 'tongue-note';
  note.textContent = '学习提示：望舌需结合光线、饮食、体质综合判断，照片为示例，不同医家观察可能略有出入。舌象出处详见 IMAGE_CREDITS.md。';
  imgWrap.appendChild(note);
  block.appendChild(imgWrap);
}

function renderLookStage(parent, c) {
  const block = document.createElement('div');
  block.className = 'stage-block current look-stage';
  const h = document.createElement('h3');
  h.textContent = '望诊 · 看舌答话';
  block.appendChild(h);

  appendTongueImg(block, c);

  const tip = document.createElement('p');
  tip.className = 'look-tip';
  tip.textContent = '请观察上面的舌象，用你自己的话写下看到的舌苔与舌质，例如：舌苔厚腻、舌质淡胖。不用和标准答案一字不差，说出主要特征即可。';
  block.appendChild(tip);

  const status = document.createElement('div');
  status.className = 'ask-status';
  status.id = 'look-status';
  block.appendChild(status);

  const row = document.createElement('div');
  row.className = 'ask-input-row';
  const input = document.createElement('input');
  input.type = 'text';
  input.id = 'look-input';
  input.placeholder = '如：舌苔厚腻，舌质淡胖……';
  input.setAttribute('maxlength', '80');
  input.value = state.lookAnswer || '';
  const submit = createButton('提交观察', 'look-submit', submitLook);
  row.appendChild(input);
  row.appendChild(submit);
  block.appendChild(row);

  const fb = document.createElement('div');
  fb.className = 'look-feedback';
  fb.id = 'look-feedback';
  block.appendChild(fb);

  parent.appendChild(block);
  renderLookFeedback();
}

function renderLookFeedback() {
  const status = $('look-status');
  if (status) {
    status.textContent = state.lookAnswered
      ? '观察已提交，可继续修正后重新提交，或进入下一诊。'
      : '请观察舌象，写下你看到的舌苔与舌质。';
  }
  const fb = $('look-feedback');
  if (!fb) return;
  if (!state.lookAnswered) {
    fb.innerHTML = '';
    return;
  }
  const c = state.currentCase;
  const ev = lookEvaluate(state.lookAnswer, c);
  const actual = (c.fourDiagnosis.look || []).join('；');
  const ok = ev.total > 0 && ev.missing.length === 0;
  fb.innerHTML =
    '<div class="feedback ' + (ok ? 'ok' : 'bad') + '">' +
    '<div class="feedback-title">舌诊观察</div>' +
    '<div class="feedback-body">你观察到：<b>' + escapeHtml(state.lookAnswer) + '</b>　' +
    '本病例望诊所见：<b>' + escapeHtml(actual) + '</b></div>' +
    (ev.total === 0
      ? '<div class="feedback-msg">本病例望诊资料里没有可提取的舌象要点，请以望诊所见为准。</div>'
      : (ok
        ? '<div class="feedback-msg">✓ 观察准确，舌象要点全部对上。</div>'
        : '<div class="feedback-msg">已看出 ' + ev.matched.length + ' 项，还差 ' + ev.missing.length +
          ' 项：' + (ev.missing.length ? escapeHtml(ev.missing.join('、')) : '（无）') +
          '。只要大致说出这些特征即可，不必一字不差，再细看舌苔的颜色与厚薄。</div>')) +
    '</div>';
}

function submitLook() {
  const input = $('look-input');
  if (!input) return;
  const text = (input.value || '').trim();
  if (!text) {
    toast('先写下你看到的舌苔与舌质，再提交观察。');
    input.focus();
    return;
  }
  state.lookAnswer = text;
  state.lookAnswered = true;
  renderFourDiagnosis();
}

function appendLookLogBlock(parent, c) {
  const block = document.createElement('div');
  block.className = 'stage-block';
  const h = document.createElement('h3');
  h.textContent = '望诊（舌诊记录）';
  block.appendChild(h);
  appendTongueImg(block, c);
  if (!state.lookAnswer) {
    const p = document.createElement('p');
    p.className = 'empty-tip';
    p.textContent = '（未记录望诊）';
    block.appendChild(p);
  } else {
    const p1 = document.createElement('p');
    p1.innerHTML = '<b>你观察到：</b>' + escapeHtml(state.lookAnswer);
    block.appendChild(p1);
    const p2 = document.createElement('p');
    p2.innerHTML = '<b>本病例望诊所见：</b>' + escapeHtml((c.fourDiagnosis.look || []).join('；'));
    block.appendChild(p2);
  }
  parent.appendChild(block);
}

// 问诊引导快捷提示：小白玩家不知道问什么时，点一下即可填入。
const ASK_GUIDE = [
  '您哪里不舒服？', '身上发热吗？怕冷吗？', '出汗多吗？', '口里干不干？想喝水吗？',
  '头和身上有没有痛？', '吃饭胃口怎么样？', '大便和小便怎么样？', '晚上睡得好吗？',
  '有没有咳嗽、痰多？', '心里慌不慌？', '胸口闷不闷？', '这种情况有多久了？',
];

/* ---------- 对话式问诊 ---------- */
// 问诊不设下限：想怎么问就怎么问，想什么时候进切诊都可以，
// 患者只根据自己的情况如实作答（重复问、没问到的、无关的都有自然回应）。

// 问诊主题关键词分组，用于把玩家输入匹配到该病例的问诊条目
const ASK_GROUPS = {
  tongue: ['舌', '苔', '舌质', '舌苔', '舌象', '舌红', '舌淡', '舌暗', '舌胖', '舌瘦', '苔白', '苔黄', '苔腻', '苔薄', '苔厚', '苔灰', '苔黑', '齿痕', '瘀点', '裂纹', '舌'],
  pulse: ['脉', '寸口', '浮脉', '沉脉', '迟脉', '数脉', '弦脉', '滑脉', '涩脉', '弱脉', '虚脉', '实脉', '紧脉', '缓脉', '脉象'],
  skin: ['皮肤', '面色', '面色', '发黄', '发白', '潮红', '发青', '发紫', '浮肿', '消瘦', '肥胖'],
  spirit: ['精神', '神志', '倦怠', '乏力', '嗜睡', '失眠', '烦躁', '抑郁', '焦虑'],
  voice: ['声音', '说话', '气息', '气短', '懒言', '音哑', '音低', '音高'],
  smell: ['气味', '口气', '体味', '汗味', '尿味', '大便味', '臭', '腥', '酸'],
  abdomen: ['腹', '肚子', '腹胀', '腹痛', '腹满', '痞满', '胃脘', '胁肋', '胸闷'],
  limbs: ['四肢', '手脚', '手足', '冷', '热', '麻', '木', '痛', '酸', '软', '痿'],
  back: ['腰', '背', '脊柱', '项', '颈', '肩', '背痛', '腰痛'],
  eyes: ['眼睛', '目', '视力', '眼花', '视物模糊', '眼干', '眼红', '迎风流泪'],
  ears: ['耳朵', '耳', '听力', '耳鸣', '耳聋', '听力下降'],
  nose: ['鼻子', '鼻', '鼻塞', '流涕', '鼻血', '嗅觉', '鼻痒', '喷嚏'],
  mouth: ['嘴', '唇', '唇色', '口腔', '溃疡', '口疮', '口苦', '口甜', '口酸', '口咸', '口淡'],
  throat: ['咽', '喉', '嗓子', '喉痒', '咽痛', '咽干', '声音嘶哑', '失音'],
  chest: ['胸', '胁', '肋', '心口', '胸闷', '胸痛', '胁痛', '肋胀'],
  stool: ['大便', '便', '拉', '腹泻', '便秘', '排便', '拉肚子', '便溏', '便稀', '下利', '便血', '黏液', '脓血'],
  urine: ['小便', '尿', '排尿', '尿色', '尿频', '尿少', '尿多', '尿痛', '尿血', '遗尿'],
  sleep: ['睡眠', '睡', '失眠', '梦', '醒', '眠', '入睡', '睡觉', '多梦', '早醒', '嗜睡', '夜尿'],
  diet: ['吃饭', '吃东西', '吃药', '进食', '饮食', '胃口', '食欲', '纳', '饱', '嗳气', '打嗝', '消化', '反酸', '恶心', '呕吐', '吞咽'],
  menstruation: ['月经', '经期', '经量', '例假', '经血', '血色', '痛经', '月经不调', '闭经', '崩漏', '带下'],
  time: ['多久', '多长时间', '什么时候', '几年', '几天', '几个月', '多长', '病史', '以前', '过去', '起病', '发病', '后来', '反复', '加重', '缓解'],
  nausea: ['恶心', '呕', '呕吐', '干呕', '反胃', '想吐', '吐'],
  pain: ['疼', '痛', '刺痛', '胀痛', '疼痛', '痛处', '隐痛', '绞痛', '灼痛', '酸痛', '重痛'],
  taste: ['口苦', '口臭', '口甜', '口酸', '嘴里发苦', '口味', '口淡', '口腻'],
  cold: ['怕冷', '恶寒', '畏寒', '怕风', '恶风', '打哆嗦', '哆嗦', '发冷', '冷', '寒', '凉', '畏寒肢冷'],
  fever: ['发热', '发烧', '烫', '热得', '低热', '高热', '体温', '热', '潮热', '盗汗', '五心烦热'],
  sweat: ['出汗', '汗出', '盗汗', '自汗', '虚汗', '淌汗', '无汗', '没汗', '汗', '自汗', '盗汗'],
  thirst: ['口渴', '口干', '口里干', '想喝', '喝水', '饮水', '渴', '口里', '发干', '渴欲饮', '不欲饮'],
  head: ['头', '眩晕', '目眩', '眼花', '头痛', '头胀', '头重', '头昏'],
  body: ['身上', '身痛', '身疼', '酸痛', '浑身', '周身', '筋骨', '身重', '沉重', '身热', '身凉'],
  cough: ['咳嗽', '咳喘', '气喘', '气短', '气紧', '咳', '咳嗽', '咳痰', '痰鸣'],
  phlegm: ['痰', '咯痰', '吐痰', '咳痰', '痰多', '痰少', '痰白', '痰黄', '痰黏', '痰稀', '痰沫'],
  heart: ['心慌', '心悸', '心跳', '心里发慌', '心悸怔忡', '胸痹'],
  mood: ['心烦', '烦躁', '烦', '急', '脾气', '情绪', '生气', '发火', '抑郁', '郁闷', '叹气', '心情', '焦虑', '抑郁'],
  weakness: ['乏力', '没劲', '累', '力气', '懒', '没力', '倦怠', '疲倦', '精神', '虚', '气短', '少气', '懒言'],
  waist: ['腰', '膝', '酸软', '腿', '腰痛', '腰酸', '腿软', '膝软', '足软'],
  ear: ['耳', '鸣', '眼睛', '视力', '耳鸣', '耳聋', '目眩', '视物模糊'],
  menstruation: ['月经', '经期', '经量', '例假', '经血', '血色', '痛经', '月经不调', '闭经', '崩漏', '带下', '白带', '黄带'],
  nausea: ['恶心', '呕', '呕吐', '干呕', '反胃', '想吐', '吐', '呃逆', '嗳气'],
  pain: ['疼', '痛', '刺痛', '胀痛', '疼痛', '痛处', '隐痛', '绞痛', '灼痛', '酸痛', '重痛', '痛经', '胸痛', '腹痛', '头痛', '关节痛'],
  taste: ['口苦', '口臭', '口甜', '口酸', '嘴里发苦', '口味', '口淡', '口腻', '口黏', '口甜', '口酸'],
  chief: ['哪里不舒服', '怎么不舒服', '怎么个不舒服', '不舒服', '哪里不好', '怎么回事', '哪儿不舒服', '什么情况', '怎么了', '哪里痛', '哪里难受'],
};

// 专业术语 → 问诊话题映射：玩家用「气滞、肝郁、湿热、阴虚」等术语提问时，
// 直接归入对应话题，避免因字面不同而卡壳、匹配不到。
const TERM_TO_TOPIC = {
  '气滞': ['chest', 'mood', 'abdomen', 'pain'],
  '肝郁': ['mood', 'chest', 'abdomen'],
  '肝气郁结': ['mood', 'chest'],
  '肝火': ['mood', 'mouth', 'head'],
  '肝阳上亢': ['head', 'mood'],
  '湿热': ['stool', 'urine', 'skin', 'mouth'],
  '湿邪': ['body', 'abdomen', 'stool', 'skin'],
  '痰湿': ['phlegm', 'body', 'chest'],
  '痰': ['phlegm', 'cough'],
  '阴虚': ['sweat', 'thirst', 'sleep', 'weakness'],
  '阳虚': ['cold', 'weakness', 'sweat'],
  '气虚': ['weakness', 'sweat', 'spirit'],
  '血虚': ['weakness', 'skin', 'spirit', 'menstruation'],
  '血瘀': ['pain', 'chest', 'skin'],
  '寒': ['cold', 'pain', 'abdomen'],
  '寒邪': ['cold', 'pain'],
  '火': ['fever', 'mouth', 'urine'],
  '热': ['fever', 'urine', 'mouth'],
  '脾': ['diet', 'stool', 'abdomen'],
  '脾虚': ['diet', 'stool', 'weakness'],
  '肾': ['waist', 'urine', 'weakness'],
  '肾虚': ['waist', 'weakness', 'urine'],
  '肺': ['cough', 'nose', 'throat'],
  '肝': ['mood', 'chest', 'abdomen'],
  '心': ['heart', 'sleep', 'chest'],
  '心火': ['heart', 'mouth', 'sleep'],
  '胃': ['diet', 'nausea', 'abdomen'],
  '胃火': ['diet', 'mouth', 'thirst'],
  '胃寒': ['diet', 'abdomen', 'cold'],
  '寒热': ['cold', 'fever'],
  '恶寒': ['cold'],
  '畏寒': ['cold'],
  '盗汗': ['sweat'],
  '自汗': ['sweat'],
  '苔腻': ['tongue'],
  '苔白': ['tongue'],
  '苔黄': ['tongue'],
  '苔厚': ['tongue'],
  '苔薄': ['tongue'],
  '苔腻': ['tongue'],
  '舌红': ['tongue'],
  '舌淡': ['tongue'],
  '舌胖': ['tongue'],
  '舌暗': ['tongue'],
  '脉浮': ['pulse'],
  '脉沉': ['pulse'],
  '脉弦': ['pulse'],
  '脉滑': ['pulse'],
  '脉数': ['pulse'],
  '脉迟': ['pulse'],
  '脉细': ['pulse'],
  '脉虚': ['pulse'],
  '脉弱': ['pulse'],
  '脉紧': ['pulse'],
  '脉缓': ['pulse'],
  '脉涩': ['pulse'],
  '脉濡': ['pulse'],
  '浮肿': ['skin', 'limbs'],
  '面色萎黄': ['skin'],
  '面色苍白': ['skin'],
  '口苦': ['taste'],
  '口干': ['thirst'],
  '口干': ['thirst'],
  '纳呆': ['diet'],
  '纳差': ['diet'],
  '食少': ['diet'],
  '便溏': ['stool'],
  '便秘': ['stool'],
  '泄泻': ['stool'],
  '腹泻': ['stool'],
  '尿黄': ['urine'],
  '尿赤': ['urine'],
  '尿清': ['urine'],
  '心悸': ['heart'],
  '怔忡': ['heart'],
  '失眠': ['sleep'],
  '多梦': ['sleep'],
  '嗜睡': ['sleep'],
  '乏力': ['weakness'],
  '神疲': ['weakness', 'spirit'],
  '气短': ['weakness', 'cough', 'voice'],
  '懒言': ['weakness', 'voice'],
  '气喘': ['cough'],
  '气逆': ['cough'],
  '胃气上逆': ['nausea', 'diet'],
  '呕恶': ['nausea'],
  '反酸': ['diet', 'nausea'],
  '嗳气': ['diet'],
  '呃逆': ['diet'],
  '胁痛': ['chest', 'pain'],
  '胸痛': ['chest', 'pain'],
  '腹痛': ['abdomen', 'pain'],
  '腰痛': ['back', 'waist', 'pain'],
  '身痛': ['body', 'pain'],
  '关节痛': ['body', 'limbs', 'pain'],
  '头晕': ['head'],
  '头痛': ['head', 'pain'],
  '目眩': ['head'],
  '耳鸣': ['ear'],
  '耳聋': ['ear'],
  '咽痛': ['throat', 'pain'],
  '咽干': ['throat', 'thirst'],
  '鼻寒': ['nose'],
  '鼻塞': ['nose'],
  '流涕': ['nose'],
  '咳痰': ['phlegm', 'cough'],
  '咯血': ['cough', 'stool'],
  '便血': ['stool'],
  '尿血': ['urine'],
  '月经不调': ['menstruation'],
  '痛经': ['menstruation', 'pain'],
  '带下': ['menstruation'],
  '白带': ['menstruation'],
  '黄带': ['menstruation'],
  '尿频': ['urine'],
  '尿急': ['urine'],
  '尿痛': ['urine'],
  '遗精': ['weakness'],
  '早泄': ['weakness'],
  '阳痿': ['weakness'],
  '五心烦热': ['fever', 'sweat'],
  '潮热': ['fever', 'sweat'],
  '虚热': ['fever', 'weakness'],
  '畏光': ['eyes'],
  '目赤': ['eyes'],
  '目涩': ['eyes'],
  '皮肤': ['skin'],
  '皮疹': ['skin'],
  '湿': ['stool', 'urine', 'body'],
  '燥': ['throat', 'skin', 'stool'],
  '毒': ['skin', 'fever'],
  '瘀': ['pain', 'chest'],
  '痰饮': ['phlegm', 'chest'],
  '水饮': ['body', 'urine'],
};

// 各组的“强特征词”：输入与问诊条目都命中时加权，避免并列误配
const ASK_KEY = {
  cold: ['怕冷', '畏寒', '恶寒', '怕风'],
  fever: ['发热', '发烧', '烫'],
  sweat: ['出汗', '盗汗', '自汗'],
  thirst: ['口渴', '口干'],
  head: ['头晕', '头痛', '眩晕', '头胀'],
  cough: ['咳嗽', '咳喘', '气喘'],
  heart: ['心慌', '心悸'],
  throat: ['咽', '嗓子'],
  diet: ['吃饭', '胃口', '食欲', '打嗝', '嗳气'],
  stool: ['大便', '腹泻', '便秘', '拉肚子'],
  urine: ['小便', '尿'],
  sleep: ['睡眠', '失眠', '睡觉'],
  chest: ['胸胁', '两肋', '心口'],
  mood: ['心烦', '烦躁', '脾气', '情绪'],
  weakness: ['乏力', '没劲', '没力气'],
  waist: ['腰', '膝'],
  menstruation: ['月经', '经期'],
  pain: ['疼', '痛'],
  taste: ['口苦', '口臭'],
};

// 关键词特异性权重：词越长越具体，命中越能说明“问到了点子上”
function kwWeight(t) {
  const n = t.length;
  return n >= 3 ? 3 : (n === 2 ? 2 : 1);
}

// 部位词表：把“问的部位”与“条目说的部位”对齐，避免部位串味（问肚子却答成头痛）
const BODY_AREA_TERMS = {
  '头面': ['头', '眩晕', '目眩', '眼花', '颈', '项', '眼睛', '目', '视力', '耳', '鼻子', '鼻', '嘴', '唇', '口腔', '口里', '咽', '喉', '嗓子'],
  '胸胁': ['胸', '胁', '肋', '心口'],
  '腹部': ['腹', '肚子', '胃脘', '脘', '痞', '胀满', '肠'],
  '腰背': ['腰', '背', '脊柱', '膝'],
  '四肢': ['四肢', '手脚', '手足', '手', '足', '指', '趾', '关节', '骨'],
  '皮肤': ['皮肤', '皮', '面色', '发', '疹', '斑'],
  '心神': ['心', '神', '精神'],
};

function bodyAreas(text) {
  const out = [];
  Object.keys(BODY_AREA_TERMS).forEach((a) => {
    if (BODY_AREA_TERMS[a].some((t) => text.indexOf(t) >= 0)) out.push(a);
  });
  return out;
}

function hasGroup(text, id) {
  return ASK_GROUPS[id].some((t) => text.indexOf(t) >= 0);
}

// 把专业术语映射到的话题合并进来：玩家用「肝郁」「湿热」「脉弦」等术语提问时，
// 也能归到对应问诊话题，避免字面不同导致匹配不到。
function expandTermGroups(text) {
  const out = [];
  Object.keys(TERM_TO_TOPIC).forEach((term) => {
    if (text.indexOf(term) >= 0) {
      TERM_TO_TOPIC[term].forEach((g) => { if (out.indexOf(g) < 0) out.push(g); });
    }
  });
  return out;
}

function activeGroups(text) {
  const out = [];
  Object.keys(ASK_GROUPS).forEach((id) => {
    if (hasGroup(text, id)) out.push(id);
  });
  expandTermGroups(text).forEach((g) => { if (out.indexOf(g) < 0) out.push(g); });
  return out;
}

// 收集文本命中的话题关键词（含特异性权重），用于按关键词加权打分
function topicHits(text) {
  const hits = [];
  Object.keys(ASK_GROUPS).forEach((g) => {
    ASK_GROUPS[g].forEach((t) => {
      if (text.indexOf(t) >= 0) hits.push({ g, t, w: kwWeight(t) });
    });
  });
  expandTermGroups(text).forEach((g) => {
    if (!hits.some((h) => h.g === g)) hits.push({ g, t: '(term)', w: 2 });
  });
  return hits;
}

// 输入命中的关键词有多少也出现在目标文本里，按特异性加权；同话题的强特征词再加分
function topicScore(inputHits, targetText, inputText) {
  let s = 0;
  const hitGroups = {};
  inputHits.forEach((h) => {
    if (targetText.indexOf(h.t) >= 0) {
      s += h.w;
      hitGroups[h.g] = true;
    }
  });
  // 强特征词：输入和目标都命中时额外加权，减少同话题并列误配
  Object.keys(ASK_KEY).forEach((g) => {
    if (!hitGroups[g]) return;
    const strong = ASK_KEY[g].some((t) => inputText.indexOf(t) >= 0 && targetText.indexOf(t) >= 0);
    if (strong) s += 1;
  });
  return s;
}

// 部位一致性：问的部位与条目说的部位对得上加分，对不上扣分
function areaScore(inputAreas, itemText) {
  if (!inputAreas.length) return 0;
  const areas = bodyAreas(itemText);
  if (!areas.length) return 0;
  let shared = 0, diff = 0;
  inputAreas.forEach((a) => { if (areas.indexOf(a) >= 0) shared += 1; else diff += 1; });
  return shared * 2 - diff * 1.5;
}

// 把玩家的话匹配到该病例的某条问诊记录；匹配不到返回 null
function matchAsk(text, c) {
  const ask = c.fourDiagnosis.ask || [];
  if (!ask.length) return null;
  const inputHits = topicHits(text);
  const inputAreas = bodyAreas(text);
  let best = -1;
  let bestScore = 0;
  ask.forEach((item, i) => {
    const itemQuestion = item.q || '';
    const itemText = itemQuestion + ' ' + (item.a || '');
    const score = topicScore(inputHits, itemText, text)
      + charOverlap(text, itemQuestion) * 1.5
      + areaScore(inputAreas, itemText);
    if (score > bestScore) { bestScore = score; best = i; }
  });
  // 至少命中一个较具体的关键词，或足够的字面/部位重合，才算匹配到该条问诊
  if (bestScore < 2.5) return null;
  return { index: best, item: ask[best], score: bestScore };
}

// 两段文字的汉字重合比例（0~1），只用于选话题，不算作答案本身
function charOverlap(a, b) {
  const sa = new Set([...String(a || '').replace(/[^一-龥]/g, '')]);
  const sb = new Set([...String(b || '').replace(/[^一-龥]/g, '')]);
  if (!sa.size || !sb.size) return 0;
  let hit = 0;
  sa.forEach((ch) => { if (sb.has(ch)) hit += 1; });
  return hit / Math.max(sa.size, sb.size);
}

// 在没有强匹配时，找出与所问话题、部位最接近的一条问诊记录，用于用患者真实情况作答
function closestAskItem(text, c) {
  const ask = c.fourDiagnosis.ask || [];
  if (!ask.length) return null;
  const inputHits = topicHits(text);
  const inputAreas = bodyAreas(text);
  let best = -1;
  let bestScore = 0;
  ask.forEach((item, i) => {
    const itemText = (item.q || '') + ' ' + (item.a || '');
    const score = topicScore(inputHits, itemText, text) + areaScore(inputAreas, itemText);
    if (score <= 0) return;
    if (score > bestScore) { bestScore = score; best = i; }
  });
  if (bestScore <= 0) return null;
  return { index: best, item: ask[best], score: bestScore };
}

function renderAskStage(parent, c) {
  const block = document.createElement('div');
  block.className = 'stage-block current ask-stage';
  const h = document.createElement('h3');
  h.textContent = '问诊（随时可问）';
  block.appendChild(h);

  // 患者开场白：只打个招呼，病情要让医生自己问
  if (state.askChat.length === 0) {
    state.askChat.push({ who: 'patient', text: '大夫，您给看看吧，我这两天有点不舒服。' });
  }

  const status = document.createElement('div');
  status.className = 'ask-status';
  status.id = 'ask-status';
  block.appendChild(status);

  const chatBody = document.createElement('div');
  chatBody.className = 'ask-chat';
  chatBody.id = 'ask-chat-body';
  block.appendChild(chatBody);

  const row = document.createElement('div');
  row.className = 'ask-input-row';
  const input = document.createElement('input');
  input.type = 'text';
  input.id = 'ask-input';
  input.placeholder = '想问患者什么，就直接打字……';
  input.setAttribute('maxlength', '80');
  const send = createButton('问', 'ask-send', sendAsk);
  row.appendChild(input);
  row.appendChild(send);
  block.appendChild(row);

  // 引导性快捷提问：小白不知道问什么时，点一下即可填入。
  const guide = document.createElement('div');
  guide.className = 'ask-guide';
  const guideTitle = document.createElement('span');
  guideTitle.className = 'guide-title';
  guideTitle.textContent = '问诊提示（点击填入）：';
  guide.appendChild(guideTitle);
  ASK_GUIDE.forEach((g) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'guide-chip';
    chip.textContent = g;
    chip.addEventListener('click', () => {
      input.value = g;
      input.focus();
    });
    guide.appendChild(chip);
  });
  block.appendChild(guide);

  parent.appendChild(block);
  renderAskChat();
  updateAskStatus();
}

function appendAskLogBlock(parent, c) {
  const block = document.createElement('div');
  block.className = 'stage-block';
  const h = document.createElement('h3');
  h.textContent = '问诊（问诊记录）';
  block.appendChild(h);
  if (!state.askChat.length) {
    const p = document.createElement('p');
    p.className = 'empty-tip';
    p.textContent = '（未记录问诊）';
    block.appendChild(p);
  } else {
    const chat = document.createElement('div');
    chat.className = 'ask-chat readonly';
    state.askChat.forEach((m) => {
      const wrap = document.createElement('div');
      wrap.className = 'ask-msg ' + (m.who === 'me' ? 'me' : 'patient');
      const who = document.createElement('span');
      who.className = 'ask-who';
      who.textContent = m.who === 'me' ? '我问' : '患者';
      const txt = document.createElement('span');
      txt.className = 'ask-text';
      txt.textContent = m.text;
      wrap.appendChild(who);
      wrap.appendChild(txt);
      chat.appendChild(wrap);
    });
    block.appendChild(chat);
  }
  parent.appendChild(block);
}

function renderAskChat() {
  const body = $('ask-chat-body');
  if (!body) return;
  body.innerHTML = '';
  state.askChat.forEach((m) => {
    const wrap = document.createElement('div');
    wrap.className = 'ask-msg ' + (m.who === 'me' ? 'me' : 'patient');
    const who = document.createElement('span');
    who.className = 'ask-who';
    who.textContent = m.who === 'me' ? '我问' : '患者';
    const txt = document.createElement('span');
    txt.className = 'ask-text';
    txt.textContent = m.text;
    wrap.appendChild(who);
    wrap.appendChild(txt);
    body.appendChild(wrap);
  });
  body.scrollTop = body.scrollHeight;
  renderAskedQuestions();
}

function appendPulseGuideBlock(parent, c) {
  const block = document.createElement('div');
  block.className = 'stage-block';
  const h = document.createElement('h3');
  h.textContent = '切诊（脉诊记录）';
  block.appendChild(h);
  if (c.fourDiagnosis && c.fourDiagnosis.pulse) {
    const ul = document.createElement('ul');
    c.fourDiagnosis.pulse.forEach((p) => {
      const li = document.createElement('li');
      li.textContent = p;
      ul.appendChild(li);
    });
    block.appendChild(ul);
  }
  parent.appendChild(block);
}

function stopPulseAnim() {
  if (state.pulseAnim && state.pulseAnim.raf) {
    cancelAnimationFrame(state.pulseAnim.raf);
    state.pulseAnim.raf = null;
  }
  state.pulseAnim = null;
}

function renderPulseStage(parent, c) {
  stopPulseAnim();
  state.pulseQuiz = null;
  const block = document.createElement('div');
  block.className = 'stage-block current pulse-stage';
  const h = document.createElement('h3');
  h.textContent = '切诊 · 摸脉体验';
  block.appendChild(h);

  const pulseText = (c.fourDiagnosis.pulse || []).join('、');
  const has = (ch) => pulseText.indexOf(ch) >= 0;
  const isFu = has('浮') || has('濡');
  const isChen = has('沉');
  const isChi = has('迟');
  const isHuan = has('缓');
  const isLueShu = has('略数');
  const isShu = has('数');
  const isXu = has('虚') || has('弱') || has('微');
  const isShi = has('实') || has('有力') || has('洪');
  const isXian = has('弦');
  const isJin = has('紧');
  const isHua = has('滑');
  const isXi = has('细');
  const isSe = has('涩');
  const isWei = has('微');
  const isRuo = has('弱');
  const isRu = has('濡');

  const guide = document.createElement('div');
  guide.className = 'pulse-guide';
  guide.innerHTML = '<p><b>如何摸脉（体验）：</b>寸口（手腕桡动脉）分寸、关、尺三部。先以浮取（轻按）、再按取（中按）、后深取（重按），感受脉的浮沉、迟数、虚实。</p>' +
    '<p style="margin-top:6px;font-size:13px;color:var(--ink-light);">本病例脉象为：<b>' + escapeHtml(pulseText || '（未录）') + '</b>。<b>不用长按，点下方「浮取 / 中取 / 深取」按钮即可开始感受，再点「停止感受」结束</b>；浮取＝轻按、中取＝中按、深取＝重按，不同取法感受的脉象深浅不同。点寸 / 关 / 尺可换取位。脉诊仅作学习示意，临床须由医师操作。</p>';
  block.appendChild(guide);

  // 脉象速查图例：常见脉象的通俗比喻，供对照体会
  const legend = document.createElement('div');
  legend.className = 'pulse-legend';
  const legendItems = [
    ['浮', '轻取即得，如木漂水，按之稍减'],
    ['沉', '重按始得，如石沉水，轻取难及'],
    ['中', '中取可得，脉位居中，和缓为平'],
    ['迟', '一息不足四至，脉来缓慢'],
    ['缓', '一息四至，脉来和缓从容'],
    ['数', '一息六至以上，脉来急促'],
    ['虚', '按之无力，空豁应指，如按棉絮'],
    ['实', '按之有力，充实饱满，如按鼓皮'],
    ['洪', '脉体宽大，来盛去衰，如波涛汹涌'],
    ['弦', '端直而长，如按琴弦，绷紧有力'],
    ['紧', '紧张有力，如牵绳转索，左右弹指'],
    ['滑', '圆滑流利，如盘走珠，应指圆滑'],
    ['细', '细如线，应指如丝，按之细弱'],
    ['涩', '往来艰涩，如刀刮竹，应指滞涩'],
    ['微', '极细极软，似有似无，按之欲绝'],
    ['弱', '沉细无力，如按烂絮，轻取难及'],
    ['濡', '浮而细软，轻取即得，重按反减'],
  ];
  const legendGrid = document.createElement('div');
  legendGrid.className = 'pulse-legend-grid';
  legendGrid.innerHTML = legendItems.map((it) =>
    '<div class="pulse-legend-item"><span class="pulse-legend-name">' + it[0] + '</span><span class="pulse-legend-desc">' + it[1] + '</span></div>'
  ).join('');
  legend.appendChild(legendGrid);
  block.appendChild(legend);

  // 手腕 + 实时波形（按住手腕开始感受）
  const scene = document.createElement('div');
  scene.className = 'pulse-scene';
  const handWrap = document.createElement('div');
  handWrap.className = 'pulse-hand-wrap';
  handWrap.innerHTML = '<div class="pulse-wrist">' +
    '<span class="pulse-hand-label" data-pos="cun">寸</span>' +
    '<span class="pulse-hand-label active" data-pos="guan">关</span>' +
    '<span class="pulse-hand-label" data-pos="chi">尺</span>' +
    '</div>' +
    '<div class="pulse-finger" id="pulse-finger"></div>' +
    '<div class="pulse-touch-hint">点下方「浮取 / 中取 / 深取」按钮开始感受</div>';
  scene.appendChild(handWrap);
  const canvas = document.createElement('canvas');
  canvas.className = 'pulse-canvas';
  scene.appendChild(canvas);
  block.appendChild(scene);

  // 取法操作区：主操作（浮取/中取/深取）+ 辅助操作（停止感受/震动反馈）
  const depthRow = document.createElement('div');
  depthRow.className = 'pulse-depth-btns';
  const depthLabel = document.createElement('span');
  depthLabel.className = 'pulse-slider-label';
  depthLabel.innerHTML = '当前取法：<b id="pulse-depth-val">中</b>';
  depthRow.appendChild(depthLabel);

  // 主操作：浮取 / 中取 / 深取
  const mainRow = document.createElement('div');
  mainRow.className = 'pulse-depth-main';
  const depthBtns = [
    { label: '浮取', val: 16 },
    { label: '中取', val: 50 },
    { label: '深取', val: 84 },
  ];
  depthBtns.forEach((d) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pulse-depth-btn';
    b.textContent = d.label;
    b.addEventListener('click', () => {
      depth = d.val;
      pressed = true;
      handWrap.classList.add('pressing');
      depthRow.querySelectorAll('.pulse-depth-btn').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      updateReadout();
    });
    mainRow.appendChild(b);
  });
  depthRow.appendChild(mainRow);

  // 辅助操作：停止感受 + 震动反馈
  const auxRow = document.createElement('div');
  auxRow.className = 'pulse-depth-aux';
  const stopBtn = document.createElement('button');
  stopBtn.type = 'button';
  stopBtn.className = 'pulse-depth-btn stop';
  stopBtn.textContent = '停止感受';
  stopBtn.addEventListener('click', () => {
    pressed = false;
    handWrap.classList.remove('pressing');
    depthRow.querySelectorAll('.pulse-depth-btn').forEach((x) => x.classList.remove('active'));
    updateReadout();
  });
  auxRow.appendChild(stopBtn);

  const hapticBtn = document.createElement('button');
  hapticBtn.type = 'button';
  hapticBtn.className = 'pulse-depth-btn haptic';
  hapticBtn.textContent = '震动反馈：开';
  hapticBtn.addEventListener('click', () => {
    haptics = !haptics;
    hapticBtn.textContent = '震动反馈：' + (haptics ? '开' : '关');
    if (haptics && typeof navigator.vibrate === 'function') {
      try { navigator.vibrate(30); } catch (e) {}
    }
  });
  auxRow.appendChild(hapticBtn);
  depthRow.appendChild(auxRow);
  block.appendChild(depthRow);

  // 实时读数
  const readout = document.createElement('div');
  readout.className = 'pulse-readout';
  block.appendChild(readout);

  // 读脉小测
  const quiz = document.createElement('div');
  quiz.className = 'pulse-quiz';
  block.appendChild(quiz);

  const depthVal = block.querySelector('#pulse-depth-val');
  const finger = block.querySelector('#pulse-finger');

  const params = { amp: 0, freq: 1.4, color: '#9e3b32' };
  let phase = 0;
  let pressed = false;      // 是否正在感受（由取法按钮控制，无需长按）
  let depth = 50;           // 当前取法深度：0~100（浮取/中取/深取）
  let haptics = true;
  let beatAccum = 0;
  let beatCount = 0;
  let lastTs = 0;
  let currentPos = 'guan';
  let beatFlash = 0;
  let bps = 1.15;                          // 每秒搏动次数（平脉约 4-5 至/息）
  if (isChi) bps = 0.75;                   // 迟脉：一息三至
  else if (isHuan) bps = 1.0;              // 缓脉：一息四至
  else if (isLueShu) bps = 1.3;            // 略数：一息五至
  else if (isShu) bps = 1.65;              // 数脉：一息六至以上
  const xiCount = Math.round(bps * 4);     // 一息（约4秒）的搏动次数

  function updateReadout() {
    const v = depth;
    const depthName = v < 33 ? '浮取' : (v < 67 ? '中取' : '深取');
    depthVal.textContent = depthName;

    // 取法与脉位的相合程度：浮脉轻取、沉脉重取、中脉中取（差别要明显）
    let visibility;
    if (isFu) visibility = depthName === '浮取' ? 1.0 : (depthName === '中取' ? 0.5 : 0.10);
    else if (isChen) visibility = depthName === '深取' ? 1.0 : (depthName === '中取' ? 0.5 : 0.10);
    else visibility = depthName === '中取' ? 0.92 : (depthName === '浮取' ? 0.42 : 0.28);

    // 虚实/脉形决定幅度；只有按脉时才有搏动感
    let baseAmp = 22;
    if (isWei) baseAmp = 9;
    else if (isXu || isXi) baseAmp = 15;
    else if (isShi || isJin) baseAmp = 30;
    else if (isHua) baseAmp = 30;       // 滑脉：圆滑流利，应指明显，需加大振幅才“感觉得到”
    else if (isXian) baseAmp = 27;      // 弦脉：绷紧，幅度略大于平脉
    else baseAmp = 22;
    params.amp = pressed ? baseAmp * visibility : 0;
    params.freq = 1.4;
    params.color = isXu ? '#b08a5a' : (isShi ? '#9e3b32' : '#c25a44');
    params.lineWidth = (isXi || isWei) ? 1.3 : 2.2;

    // 读数文字：取法与脉位的匹配关系
    let position;
    if (isFu) {
      if (depthName === '浮取') position = '脉位偏浮（轻取即得，相合）';
      else if (depthName === '中取') position = '脉位偏浮（稍按稍减）';
      else position = '脉位偏浮（重按难及）';
    } else if (isChen) {
      if (depthName === '深取') position = '脉位偏沉（重按始得，相合）';
      else if (depthName === '中取') position = '脉位偏沉（重按才得）';
      else position = '脉位偏沉（浮取难及）';
    } else {
      position = depthName === '中取' ? '脉位居中（中取可得，相合）' : '脉位居中（此深度稍偏）';
    }
    let rate;
    if (isChi) rate = '脉率偏迟（一息约 ' + xiCount + ' 至，不足四至）';
    else if (isHuan) rate = '脉来和缓（一息约 ' + xiCount + ' 至）';
    else if (isLueShu) rate = '脉率略数（一息约 ' + xiCount + ' 至）';
    else if (isShu) rate = '脉率偏数（一息约 ' + xiCount + ' 至，六至以上）';
    else rate = '脉率适中（一息约 ' + xiCount + ' 至）';

    let force;
    if (visibility < 0.2) force = '按之难及（此深度摸不到）';
    else if (visibility < 0.8) force = '应指稍减（不是最佳取法）';
    else force = isShi ? '脉势偏实（应指有力）' : (isXu ? '脉势偏虚（应指无力）' : '脉势适中');

    // 指下脉形（按脉象逐项描述）
    const shapeParts = [];
    if (isXian) shapeParts.push('弦（如按琴弦）');
    if (isJin) shapeParts.push('紧（如牵绳转索）');
    if (isHua) shapeParts.push('滑（如盘走珠）');
    if (isXi) shapeParts.push('细（如线）');
    if (isSe) shapeParts.push('涩（如刀刮竹）');
    if (isWei) shapeParts.push('微（极细极软）');
    if (isRuo) shapeParts.push('弱（沉细无力）');
    if (isRu) shapeParts.push('濡（浮而细软）');
    const shape = shapeParts.length ? shapeParts.join('、') : '和缓';
    const forcePct = Math.round(visibility * 100);

    const posName = { cun: '寸', guan: '关', chi: '尺' }[currentPos] || '关';
    readout.innerHTML = '<div class="pulse-read-row"><span class="pulse-read-key">当前取位</span><span class="pulse-read-val">' + posName + '</span></div>' +
      '<div class="pulse-read-row"><span class="pulse-read-key">当前取法</span><span class="pulse-read-val">' + depthName + '</span></div>' +
      '<div class="pulse-read-row"><span class="pulse-read-key">所感脉位</span><span class="pulse-read-val">' + position + '</span></div>' +
      '<div class="pulse-read-row"><span class="pulse-read-key">所感脉率</span><span class="pulse-read-val">' + rate + '</span></div>' +
      '<div class="pulse-read-row"><span class="pulse-read-key">所感脉势</span><span class="pulse-read-val">' + force + '</span></div>' +
      '<div class="pulse-read-row"><span class="pulse-read-key">指下脉形</span><span class="pulse-read-val">' + shape + '</span></div>' +
      '<div class="pulse-read-row"><span class="pulse-read-key">指下力度</span><span class="pulse-read-val">' + forcePct + '%</span></div>' +
      '<div class="pulse-read-row"><span class="pulse-read-key">感受状态</span><span class="pulse-read-val" id="pulse-beat-status">' + (pressed ? '感受中 · 第 <b id="pulse-beat-count">' + beatCount + '</b> 次搏动' : '未按脉（点下方「浮取 / 中取 / 深取」按钮开始感受）') + '</span></div>';

    // 手指按压位置（手指中心落在手腕 23~67px 的范围内）
    const top = 10 + (v / 100) * 44;
    finger.style.top = top + 'px';
    finger.style.opacity = pressed ? (0.35 + visibility * 0.65).toFixed(2) : '0.25';
  }

  // 寸 / 关 / 尺：点击切换取位
  handWrap.querySelectorAll('.pulse-hand-label').forEach((lab) => {
    lab.addEventListener('pointerdown', () => {
      currentPos = lab.getAttribute('data-pos') || 'guan';
      handWrap.querySelectorAll('.pulse-hand-label').forEach((x) => x.classList.remove('active'));
      lab.classList.add('active');
      updateReadout();
    });
  });

  // 绘制脉搏波形：按住时才有搏动，节律按一息至数驱动，波形随脉形变化
  function waveShape(t) {
    if (isSe) return (Math.sin(t) + 0.42 * Math.sin(3.1 * t + 0.7) + 0.22 * Math.sin(6.3 * t)) / 1.4;
    if (isHua) {
      // 滑脉：圆滑流利、如盘走珠。用圆顶波（|sin|^0.62）让波峰圆润、整体平滑，
      // 与平脉的正弦、涩脉的艰涩、弦/紧的绷急明显区分，才能“感觉得到”。
      const s = Math.sin(t);
      return Math.sign(s) * Math.pow(Math.abs(s), 0.62);
    }
    if (isJin) return Math.tanh(6 * Math.sin(t));
    if (isXian) return Math.tanh(3.5 * Math.sin(t));
    return Math.sin(t);
  }

  function onBeat() {
    beatCount += 1;
    const cnt = block.querySelector('#pulse-beat-count');
    if (cnt) cnt.textContent = String(beatCount);
    finger.classList.remove('beat');
    void finger.offsetWidth;
    finger.classList.add('beat');
    beatFlash = 1;
    if (haptics && pressed && typeof navigator.vibrate === 'function') {
      try { navigator.vibrate(18); } catch (e) {}
    }
  }

  function drawPulse(ts) {
    if (!ts) ts = performance.now();
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    if (pressed) {
      beatAccum += dt;
      const period = 1 / bps;
      while (beatAccum >= period) {
        beatAccum -= period;
        onBeat();
      }
    } else {
      beatAccum = 0;
    }
    beatFlash = Math.max(0, beatFlash - dt * 1.6);
    // 波形滚动放慢（视觉更从容；搏动节律仍按脉率）
    phase += dt * Math.PI * 2 * bps * 0.5;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const W = canvas.clientWidth || 520;
    const H = canvas.clientHeight || 90;
    if (canvas._w !== W || canvas._h !== H) {
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      canvas._w = W; canvas._h = H;
    }
    ctx.clearRect(0, 0, W, H);
    // 基线
    ctx.strokeStyle = 'rgba(0,0,0,.12)';
    ctx.beginPath();
    ctx.moveTo(0, H / 2);
    ctx.lineTo(W, H / 2);
    ctx.stroke();
    // 波形（未按脉时呈一条平线）
    if (params.amp > 0.5) {
      ctx.strokeStyle = params.color;
      ctx.lineWidth = params.lineWidth || 2;
      ctx.beginPath();
      const cycles = 1.8;
      for (let x = 0; x <= W; x++) {
        const t = (x / W) * Math.PI * 2 * cycles + phase;
        const y = H / 2 - params.amp * waveShape(t);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      // 触点脉冲（随每次搏动轻轻一跳）
      ctx.fillStyle = params.color;
      ctx.beginPath();
      const r = Math.max(2, params.amp * 0.28 * (0.7 + 0.5 * beatFlash));
      ctx.arc(W * 0.62, H / 2, r, 0, Math.PI * 2);
      ctx.fill();
    }
    const raf = requestAnimationFrame(drawPulse);
    state.pulseAnim = { raf };
  }
  updateReadout();
  drawPulse();

  // 读脉小测：脉位 / 脉率 / 脉象特征 三个维度，三问全答才能记录本诊
  const allPulses = ['浮', '沉', '迟', '数', '虚', '实', '弦', '滑', '细', '洪', '紧', '缓', '弱', '涩'];

  // 一、脉位：浮脉轻取、沉脉重取、中脉中取
  const posOpts = ['浮', '沉', '中'];
  const correctPos = isFu ? '浮' : (isChen ? '沉' : '中');

  // 二、脉率：一息至数
  const rateOpts = ['迟', '缓', '平', '数'];
  const correctRate = isChi ? '迟' : (isHuan ? '缓' : (isLueShu || isShu ? '数' : '平'));

  // 三、脉象特征：取病例中首个标准脉象
  let correctPulse = '';
  const ps = (c.fourDiagnosis.pulse || []).filter((p) => allPulses.indexOf(p) >= 0);
  if (ps.length) correctPulse = ps[0];
  if (!correctPulse) {
    // 兜底：从脉象文本取首个脉象特征
    const m = pulseText.match(/[浮沉迟数虚实弦滑细洪紧缓弱涩]/);
    if (m) correctPulse = m[0];
    else correctPulse = '浮';
  }
  const shapeOpts = [correctPulse];
  let guard = 0;
  while (shapeOpts.length < 4 && guard < 200) {
    guard += 1;
    const cand = allPulses[Math.floor(Math.random() * allPulses.length)];
    if (shapeOpts.indexOf(cand) < 0) shapeOpts.push(cand);
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
  }
  shuffle(posOpts);
  shuffle(rateOpts);
  shuffle(shapeOpts);
  const posIdx = posOpts.indexOf(correctPos);
  const rateIdx = rateOpts.indexOf(correctRate);
  const pulseIdx = shapeOpts.indexOf(correctPulse);

  const allQ = [
    { title: '一、脉位', q: '本病例脉位偏于哪一类？（轻取、中取、重按，哪一取法最易得）', opts: posOpts, correct: posIdx, label: correctPos },
    { title: '二、脉率', q: '本病例脉率属于哪一类？（一息至数多少）', opts: rateOpts, correct: rateIdx, label: correctRate },
    { title: '三、脉象特征', q: '本病例指下脉形以下列哪一项为主？', opts: shapeOpts, correct: pulseIdx, label: correctPulse },
  ];

  function renderQuiz() {
    quiz.innerHTML = '';
    const qh = document.createElement('h4');
    qh.textContent = '试试读出本脉（三问）';
    quiz.appendChild(qh);
    const answeredCount = allQ.filter((q) => state.pulseQuiz && state.pulseQuiz[q.title] !== undefined).length;
    if (answeredCount === allQ.length) {
      const note = document.createElement('div');
      note.className = 'mn-quiz-note';
      note.textContent = '✓ 三问已读完：脉位「' + correctPos + '」、脉率「' + correctRate + '」、脉象特征「' + correctPulse + '」。本病例脉象为：' + (pulseText || '（未录）') + '。可再调按压深度体会，然后点「记录本诊」。';
      quiz.appendChild(note);
      return;
    }
    allQ.forEach((q) => {
      const wrap = document.createElement('div');
      wrap.className = 'pulse-quiz-item';
      const qt = document.createElement('div');
      qt.className = 'q-comp';
      qt.innerHTML = '<b>' + q.title + '：</b>' + q.q;
      wrap.appendChild(qt);
      const hasPick = !!(state.pulseQuiz && state.pulseQuiz[q.title] !== undefined);
      const picked = hasPick ? state.pulseQuiz[q.title] : undefined;
      if (hasPick) {
        const note = document.createElement('div');
        note.className = 'mn-quiz-note';
        note.textContent = (picked === q.correct ? '✓ 读对了：' : '✗ 正确答案：') + q.label + '（你选：' + q.opts[picked] + '）';
        wrap.appendChild(note);
      } else {
        const optList = document.createElement('div');
        optList.className = 'opt-list';
        q.opts.forEach((opt, i) => {
          const b = document.createElement('button');
          b.className = 'mn-opt';
          b.textContent = opt;
          b.addEventListener('click', () => {
            state.pulseQuiz = state.pulseQuiz || {};
            state.pulseQuiz[q.title] = i;
            renderQuiz();
          });
          optList.appendChild(b);
        });
        wrap.appendChild(optList);
      }
      quiz.appendChild(wrap);
    });
  }
  renderQuiz();

  const btn = createButton('记录本诊，进入辨证', 'menu-btn primary', () => {
    const unanswered = allQ.some((q) => !state.pulseQuiz || state.pulseQuiz[q.title] === undefined);
    if (unanswered) {
      toast('先把「脉位、脉率、脉象特征」三问读完，再记录本诊。');
      return;
    }
    state.fourDiagnosisStage = Math.max(state.fourDiagnosisStage, 3);
    renderFourDiagnosis();
  });
  block.appendChild(btn);
  parent.appendChild(block);
}

// 在问诊面板下方增加“已问过的问题”折叠列表
function renderAskedQuestions() {
  const body = $('ask-chat-body');
  if (!body) return;
  // 移除旧的已问列表
  const old = document.getElementById('asked-list');
  if (old) old.remove();
  if (!state.askChat.length) return;
  const asked = state.askChat.filter((m) => m.who === 'me').map((m) => m.text);
  if (!asked.length) return;
  const wrap = document.createElement('details');
  wrap.id = 'asked-list';
  wrap.className = 'asked-details';
  const summary = document.createElement('summary');
  summary.textContent = '已问过的问题（' + asked.length + '）';
  wrap.appendChild(summary);
  const ul = document.createElement('ul');
  asked.forEach((q) => {
    const li = document.createElement('li');
    li.textContent = q;
    ul.appendChild(li);
  });
  wrap.appendChild(ul);
  body.parentNode.insertBefore(wrap, body.nextSibling);
}

function updateAskStatus() {
  const status = $('ask-status');
  if (!status) return;
  if (state.askCount > 0) {
    status.textContent = '想看哪方面，随时问我，我照实回答。';
  } else {
    status.textContent = '想看哪方面，随时问我，我照实回答。';
  }
}

// 问到病例里没有录入的话题时，给一句自然的阴性/常态回答，不编造阳性症状
const NORMAL_REPLIES = {
  fever: ['没发热，体温正常。', '不发烧，体温正常的。'],
  cold: ['不怕冷，也不怕风。', '这个倒没有，不觉得冷。'],
  sweat: ['出汗跟平时差不多。', '出汗还行，不算多。'],
  thirst: ['口里不太干，也不太渴。', '不觉得渴，喝水也一般。'],
  head: ['头不疼也不晕。', '头没什么不舒服。'],
  body: ['身上没觉得哪儿酸痛。', '身上不痛，也没有酸沉。'],
  cough: ['不怎么咳。', '咳嗽还好，偶尔一两声。'],
  phlegm: ['没什么痰。', '痰不多。'],
  heart: ['心不慌，心跳也挺稳的。', '没觉得心慌。'],
  nose: ['鼻涕不多。', '鼻子通气，不怎么流鼻涕。'],
  throat: ['嗓子不疼，也不干。', '嗓子没什么不舒服。'],
  diet: ['吃饭还行，跟平时差不多。', '胃口还可以。'],
  stool: ['大便跟平时差不多。', '大便正常，一天一次。'],
  urine: ['小便正常。', '小便没什么特别的。'],
  sleep: ['睡得还行，跟平时差不多。', '睡眠还可以。'],
  chest: ['胸胁不闷也不胀。', '胸口没什么不舒服。'],
  mood: ['心情还好，没什么特别的。', '情绪还行。'],
  weakness: ['身上还有劲，不算乏力。', '还行，不至于没劲。'],
  waist: ['腰膝没什么不舒服。', '腰不酸，膝盖也没事。'],
  ear: ['耳朵不响，眼睛也不花。', '耳朵眼睛没什么不舒服。'],
  nausea: ['不恶心，也不想吐。', '没有恶心。'],
  taste: ['嘴里不发苦，也没有口臭。', '口味正常。'],
  menstruation: ['月经还算正常。', '月经跟平时差不多。'],
  pain: ['没有哪儿疼。', '不痛。'],
  time: ['具体多久我也记不清了。', '得有一阵子了。'],
};

const FALLBACK_REPLIES = [
  '嗯……这个我一时也说不好。',
  '这个我还真没太留意。',
  '啊？这个……我也说不上来。',
  '这个我不太清楚。',
  '说不好，反正没什么特别的。',
  '这我可说不准，您还是问别的吧。',
];

const REPEATED_OPENERS = ['刚才说过了呀，', '这个方才讲过啦，', '嗯，这个之前跟您提过，'];

// 没有匹配到该病例已录好的问诊条目时，针对玩家所问的话题直接作答，不乱答、不编造别的阳性症状。
const TOPIC_DIRECT_REPLIES = {
  chief: ['要说哪里不舒服，就是觉得浑身没劲、不太舒服。', '要说不舒服，就是这块儿不太对劲，说不太清。'],
  fever: ['发热这块倒没有，体温是正常。', '没有发热，体温一直正常。'],
  cold: ['怕冷这块倒没有，也不觉得凉。', '不觉得冷，也不怕风。'],
  sweat: ['出汗这块跟平时差不多，没什么特别的。', '出汗没多也没少，跟平时一样。'],
  thirst: ['口渴这块倒没有，喝水也一般。', '不觉得渴，口里也不干。'],
  head: ['头这块没疼也没晕，没什么不舒服。', '头不疼不晕，挺正常的。'],
  body: ['身上这块没什么酸痛，也不沉。', '身上没觉得哪儿痛，也不酸。'],
  cough: ['咳嗽这块倒没有，偶尔也就咳一两声。', '不怎么咳，咳嗽这块没大问题。'],
  phlegm: ['痰这块没什么，没咳出什么痰。', '没什么痰，痰不多。'],
  heart: ['心慌这块倒没有，心跳也挺稳的。', '没觉得心慌，心跳正常。'],
  nose: ['鼻子这块没什么不舒服，通气也还好。', '鼻子这块没鼻涕也没堵。'],
  throat: ['嗓子这块不疼也不干，没什么不舒服。', '嗓子没什么不舒服，也不干。'],
  diet: ['吃饭这块跟平时差不多，胃口也还行。', '吃饭这块没什么特别，胃口还可以。'],
  stool: ['大便这块跟平时差不多，挺正常的。', '大便跟平时一样，没什么特别。'],
  urine: ['小便这块没什么特别，尿色也正常。', '小便这块跟平时差不多。'],
  sleep: ['睡眠这块跟平时差不多，睡得还行。', '睡眠这块没什么特别，睡得还可以。'],
  chest: ['胸口这块不闷也不胀，没什么不舒服。', '胸口这块没什么不舒服。'],
  mood: ['情绪这块没什么特别的，心情还好。', '情绪这块还好，没什么波动。'],
  weakness: ['乏力这块倒没有，身上还有劲。', '没觉得没劲，身上还行。'],
  waist: ['腰膝这块没什么不舒服，不酸也不疼。', '腰这块没什么不舒服，膝盖也没事。'],
  ear: ['耳朵眼睛这块没什么特别，不鸣也不花。', '耳朵眼睛这块没什么不舒服。'],
  menstruation: ['月经这块跟平时差不多，没什么特别。', '月经这块跟平时一样，还算正常。'],
  time: ['具体多久我也记不太清了，得有一阵子了。', '说不准有多久了，反正有一阵子了。'],
  nausea: ['恶心这块倒没有，不想吐。', '不恶心，也没想吐。'],
  pain: ['疼痛这块倒没有，哪儿都不疼。', '没有哪儿疼，不痛。'],
  taste: ['嘴里这块没苦没臭，口味正常。', '嘴里不发苦，也没口臭。'],
  tongue: ['舌苔这块我不大留意，您要细看就让我张嘴瞧瞧。', '舌苔上没觉得有啥特别的，您给看看。'],
  pulse: ['脉这块我说不上来，得靠您大夫来摸。', '脉搏我摸不准，您来按按就清楚了。'],
  skin: ['皮肤这块没什么特别的，不红也不肿。', '皮肤上没起疹子，也没觉得干。'],
  spirit: ['精神上还行，不算太乏，也没觉得特别精神。', '精神头一般，不算太好也不算太坏。'],
  voice: ['说话声音还行，没哑也没变，气息也还匀。', '说话这块没觉得特别，声音也还正常。'],
  smell: ['气味这块没什么特别的，身上也还清爽。', '没闻到什么怪味，口气也还好。'],
  abdomen: ['肚子这块不胀也不疼，没什么不舒服。', '肚子这块没觉得堵，也不难受。'],
  limbs: ['手脚这块没冷没热，也不麻不痛。', '四肢没什么不舒服，手脚都还利索。'],
  back: ['腰背这块没酸没痛，还算利落。', '腰和背都不疼，没觉得发沉。'],
  eyes: ['眼睛这块没什么不舒服，看东西也还行。', '眼睛不花也不干，视力还正常。'],
  ears: ['耳朵这块没什么特别的，不鸣也不聋。', '耳朵不鸣，听力也还正常。'],
  mouth: ['嘴里这块没苦没甜，口味还算正常。', '嘴里没什么异味，也不干。'],
  chest: ['胸口这块不闷也不胀，没什么不舒服。', '胸口这块没觉得堵，也不闷。'],
  weakness: ['乏力这块倒没有，身上还有劲。', '没觉得没劲，身上还行。'],
  waist: ['腰膝这块没什么不舒服，不酸也不疼。', '腰这块没什么不舒服，膝盖也没事。'],
  ear: ['耳朵眼睛这块没什么特别，不鸣也不花。', '耳朵眼睛这块没什么不舒服。'],
  menstruation: ['月经这块跟平时差不多，没什么特别。', '月经这块跟平时一样，还算正常。'],
  time: ['具体多久我也记不太清了，得有一阵子了。', '说不准有多久了，反正有一阵子了。'],
  nausea: ['恶心这块倒没有，不想吐。', '不恶心，也没想吐。'],
  pain: ['疼痛这块倒没有，哪儿都不疼。', '没有哪儿疼，不痛。'],
  taste: ['嘴里这块没苦没臭，口味正常。', '嘴里不发苦，也没口臭。'],
  medication: ['我平时没吃什么药，偶尔感冒才吃点感冒药。', '最近没服什么药，就吃过点维生素。', '没在吃药，也没有正在服用的药物。', '我一直没吃药，平时挺注意饮食调理的。'],
};

// 多话题时按给定优先级取第一个，保证回答紧扣所问主题
const TOPIC_PRIORITY = ['chief', 'fever', 'cold', 'sweat', 'thirst', 'head', 'body', 'cough', 'phlegm',
  'chest', 'heart', 'nose', 'throat', 'diet', 'stool', 'urine', 'sleep', 'mood', 'weakness', 'waist',
  'ear', 'menstruation', 'nausea', 'pain', 'taste', 'time',
  'tongue', 'pulse', 'skin', 'spirit', 'voice', 'smell', 'abdomen', 'limbs', 'back', 'eyes', 'mouth'];

// 按所问话题，优先用该病例里患者真实说过的话作答；
// 病例里没有录到这个话题时，再从患者主诉里找相关句子；都没有才给中性回答，
// 避免硬套一句和病例矛盾的“没有XX”。
function topicReply(text, c) {
  const groups = activeGroups(text);
  const inputHits = topicHits(text);
  const ask = (c && c.fourDiagnosis && c.fourDiagnosis.ask) || [];
  // 1) 病例问诊条目里，找话题最贴近且患者真实说过的回答
  let best = -1;
  let bestScore = 0;
  ask.forEach((item, i) => {
    const itemText = (item.q || '') + ' ' + (item.a || '');
    const score = topicScore(inputHits, itemText, text) + areaScore(bodyAreas(text), itemText);
    if (score > bestScore) { bestScore = score; best = i; }
  });
  if (best >= 0 && bestScore >= 1.5) return ask[best].a;
  // 2) 患者主诉（chief）里找包含该话题的句子，按患者口吻引述
  const chief = (c && c.chief) || '';
  for (let i = 0; i < TOPIC_PRIORITY.length; i++) {
    const g = TOPIC_PRIORITY[i];
    if (groups.indexOf(g) < 0) continue;
    const terms = (ASK_GROUPS[g] || []).filter((t) => chief.indexOf(t) >= 0);
    if (!terms.length) continue;
    const parts = chief.split(/[。；，,；]/).map((s) => s.trim()).filter(Boolean);
    const hit = parts.find((s) => terms.some((t) => s.indexOf(t) >= 0));
    if (hit) return hit;
  }
  // 3) 实在没有，给不与病例冲突的中性回答
  const g = groups.length ? groups[0] : '';
  const direct = (g && TOPIC_DIRECT_REPLIES[g]) ? pickRandom(TOPIC_DIRECT_REPLIES[g]) : null;
  return direct || '这个我一时说不上来，反正没什么特别的感觉。';
}

function pickRandom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function speakAnswer(answer, idx) {
  const openers = ['', '', '嗯……', '唉，', '大夫，', '说起来，'];
  const op = openers[(idx + state.askChat.length) % openers.length];
  return op ? op + answer : answer;
}

// 患者会反问、会追问：玩家问得含糊、只问术语、或问得离病情太远时，
// 患者按普通人的口吻反问、追问，而不是机械地答非所问。
const PATIENT_COUNTER_QUESTIONS = {
  greeting: ['您先说说，我到底怎么个不舒服？', '大夫，我就是说不上哪儿不对，您给看看吧。'],
  role: ['您是大夫吗？能看出我这是什么情况？', '大夫，您能看出我这病吗？'],
  vague: ['这……说不太清，反正就是不太得劲，您再细问问。', '这个我也说不准，您具体想了解哪方面？'],
  jargon: ['您说的这个，我听不太懂，能不能说得通俗些？', '这些词儿我不懂，您换句话问我吧。'],
  meta: ['这个我说不好，您还是问病的事儿吧。', '这我哪知道，您还是问问我身上哪儿不舒服。'],
};

// 玩家只问专业术语、又没有可匹配的问诊条目时，医生用通俗话解释并引导患者。
const JARGON_EXPLANATIONS = {
  '气滞': '气滞，通俗讲就是身体里气走不动、堵着了，常会胸口胀、爱叹气。',
  '肝郁': '肝郁，就是情志不畅、气机郁结，人容易心烦、胸闷、爱叹气。',
  '湿热': '湿热，就是体内又湿又热，常会口苦、身重、大便黏、小便黄。',
  '阴虚': '阴虚，就是体内阴液不足，人容易口干、盗汗、手脚心发热。',
  '阳虚': '阳虚，就是体内阳气不足，人怕冷、没劲、手脚发凉。',
  '气虚': '气虚，就是气不够用，人乏力、气短、懒说话。',
  '血虚': '血虚，就是血不足，人会脸色不好、头晕、没精神。',
  '血瘀': '血瘀，就是血走不通畅，常会刺痛、疼痛位置固定。',
  '痰湿': '痰湿，就是体内湿气聚成痰，人会痰多、身重、胸闷。',
};

function patientCounterReply(text) {
  // 明确问医生身份/来意时，患者按普通人口吻反问
  if (/你是谁|您是谁|你是大夫|您是大夫|你是什么/.test(text)) return pickRandom(PATIENT_COUNTER_QUESTIONS.role);
  if (/(怎么|如何|怎样)(看|治|诊|办|处理)|凭什么|为什么问/.test(text)) return pickRandom(PATIENT_COUNTER_QUESTIONS.meta);
  // 以下只在“没有问到任何症状话题”时才反问，避免把“这病什么情况，疼吗”这类带症状的问法抢走
  const groups = activeGroups(text);
  if (groups.length > 0) return null;
  if (/什么情况|怎么情况|怎么回事|什么病|怎么了/.test(text)) return pickRandom(PATIENT_COUNTER_QUESTIONS.greeting);
  if (/(什么|哪)(是|叫|意思|意思)|什么意思/.test(text)) return pickRandom(PATIENT_COUNTER_QUESTIONS.jargon);
  if (text.length <= 6) return pickRandom(PATIENT_COUNTER_QUESTIONS.vague);
  return null;
}

// 医生解释术语：玩家问专业词时，先解释，再回到患者病情引导。
function doctorExplainTerm(text) {
  const keys = Object.keys(JARGON_EXPLANATIONS);
  for (const k of keys) {
    if (text.indexOf(k) >= 0) return JARGON_EXPLANATIONS[k] + '您不妨问：我平时有没有这些感觉？';
  }
  return null;
}

function sendAsk() {
  const input = $('ask-input');
  if (!input) return;
  const text = (input.value || '').trim();
  if (!text) { toast('先写点什么再问吧。'); return; }

  state.askChat.push({ who: 'me', text: text });
  input.value = '';

  const c = state.currentCase;
  // 服药/用药问题优先截获：避免因 “吃/饭/食” 命中 diet 话题，把吃药回答成吃饭
  const medReply = answerMedication(text);
  if (medReply) {
    reply = medReply;
  } else {
    const match = matchAsk(text, c);
    if (match) {
      const repeated = state.askTopics.indexOf(match.index) >= 0;
      if (!repeated) {
        state.askTopics.push(match.index);
        state.askCount += 1;
        reply = speakAnswer(match.item.a, match.index);
      } else {
        reply = pickRandom(REPEATED_OPENERS) + match.item.a;
      }
    } else {
      // 先让患者按普通人口吻反问/追问，避免答非所问、机械回复。
      const counter = patientCounterReply(text);
      if (counter) {
        reply = counter;
      } else if (activeGroups(text).length === 0) {
        // 完全问不到话题：医生先解释术语，再引导患者。
        const explain = doctorExplainTerm(text);
        reply = explain || '您这个问题，我一时说不上来，还是问问我身上哪儿不舒服吧。';
      } else {
        // 有话题：优先用该病例就这个话题已录好的回答；
        // 病例没录到这个话题时，按所问话题直接作答，不乱答、不编造别的阳性症状。
        const near = closestAskItem(text, c);
        if (near) {
          reply = speakAnswer(near.item.a, near.index);
        } else {
          reply = topicReply(text, c);
        }
      }
    }
  }
  state.askChat.push({ who: 'patient', text: reply });

  renderAskChat();
  updateAskStatus();
  input.focus();
}

// 服药/用药问题专门回答：避免因 “吃/饭/食” 命中 diet 话题，
// 把“有没有吃药/服过什么药”错误回答成“吃饭这块跟平时差不多”。
function answerMedication(text) {
  if (/服药|吃药|用药|正在吃|正在服|有没有吃药|有没有服用|吃过药|服过药|在吃药|在服药|药物|正在服用|在服用|用了什么药|吃了什么药|服过什么药|有没有用药/.test(text)) {
    return pickRandom([
      '我平时没吃什么药，偶尔感冒才吃点感冒药。',
      '最近没服什么药，就吃过点维生素。',
      '没在吃药，也没有正在服用的药物。',
      '我一直没吃药，平时挺注意饮食调理的。',
    ]);
  }
  return null;
}

function appendStageBlock(parent, key, name, items, compact, caseObj) {
  const block = document.createElement('div');
  block.className = 'stage-block';
  const h = document.createElement('h3');
  h.textContent = name;
  block.appendChild(h);
  // 望诊时展示舌象图片
  if (key === 'look' && caseObj && caseObj.tongue) {
    const imgWrap = document.createElement('div');
    imgWrap.className = 'tongue-wrap';
    const img = document.createElement('img');
    img.src = caseObj.tongue + '?v=2';
    img.alt = '舌象图';
    img.className = 'tongue-img';
    imgWrap.appendChild(img);
    const cap = document.createElement('div');
    cap.className = 'tongue-caption';
    cap.textContent = '舌象 · 真实舌象照片（仅供学习参考，临床须由医师面诊）';
    imgWrap.appendChild(cap);
    const note = document.createElement('div');
    note.className = 'tongue-note';
    note.textContent = '学习提示：望舌需结合光线、饮食、体质综合判断，照片为示例，不同医家观察可能略有出入。出处详见 IMAGE_CREDITS.md。';
    imgWrap.appendChild(note);
    block.appendChild(imgWrap);
  }
  const ul = document.createElement('ul');
  items.forEach((item) => {
    const li = document.createElement('li');
    if (typeof item === 'string') {
      li.textContent = item;
    } else {
      li.innerHTML = '<span class="qa-q">' + escapeHtml(item.q) + '</span>' +
        '<span class="qa-a">' + escapeHtml(item.a) + '</span>';
    }
    ul.appendChild(li);
  });
  block.appendChild(ul);
  parent.appendChild(block);
}

function nextDiagnosis() {
  if (state.fourDiagnosisStage === 0 && !state.lookAnswered) {
    toast('先看舌象并写下观察，再进入下一诊。');
    return;
  }
  if (state.fourDiagnosisStage < 4) {
    state.fourDiagnosisStage += 1;
    renderFourDiagnosis();
  } else {
    renderSyndromes();
    showScreen('syndromes');
  }
}

/* ---------- 辨证 ---------- */
// 手写答案的宽松匹配：完全相等、包含、或特征字重合率达标，都算对上，
// 不必一字不差，但也不能把方向不同的病/证判对。
function normalizeText(s) {
  return String(s || '').replace(/[\s，,、。；;：:！!？?（）()【】\[\]"'’‘“”]/g, '');
}
function textMatch(player, correct) {
  const a = normalizeText(player);
  const b = normalizeText(correct);
  if (!a || !b) return false;
  if (a === b) return true;
  // 玩家答案包含标准答案：算对（如多写“证/法”后缀或补充说明）
  if (a.indexOf(b) >= 0) return true;
  // 标准答案包含玩家答案：只有玩家答案达到标准答案长度 60% 才算“缩短但合理”，
  // 避免把只写了半截的治法或病名判对（如“益气健脾”之于“益气健脾、燥湿化痰”）。
  if (b.indexOf(a) >= 0 && a.length / b.length >= 0.6) return true;
  const sa = new Set([...a]);
  const sb = new Set([...b]);
  let hit = 0;
  sa.forEach((ch) => { if (sb.has(ch)) hit += 1; });
  return hit / Math.max(sa.size, sb.size) >= 0.85;
}

/* ---------- 同证类方（一案多方）判分辅助 ---------- */
// 该病例可接受的方剂 key 列表（主方在前，同类方在后）
function acceptedFormulaKeys(c) {
  return [c.correct.formula].concat((c.altFormulas || []).map((x) => x.key || x));
}
// 命中任一可接受方则返回其 key；否则返回 null
function matchAcceptedFormula(c, text) {
  const keys = acceptedFormulaKeys(c);
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    if (FORMULAS[key] && textMatch(text, FORMULAS[key].name)) return key;
  }
  return null;
}
// 同类方备注（用于结算页展示「本证亦可选用」）
function altFormulaEntries(c) {
  return (c.altFormulas || []).map((x) => {
    const key = x.key || x;
    return { key, note: x.note || '' };
  });
}

function renderSyndromes() {
  const c = state.currentCase;
  $('syn-title').textContent = '第 ' + (state.caseIndex + 1) + ' 案 · 辨证';
  $('syn-tip').textContent =
    '四诊信息已明，请先辨病，再辨证型，最后立治法。病、证、法都用你自己的话手写，不必一字不差。';

  const dEl = $('disease-input');
  if (dEl) dEl.value = state.diseaseText || '';
  const sEl = $('syn-input');
  if (sEl) sEl.value = state.syndromeText || '';
  const mEl = $('method-input');
  if (mEl) mEl.value = state.methodText || '';
  checkSyndromeReady();
}

function checkSyndromeReady() {
  $('syn-confirm').disabled = !(state.diseaseText.trim() && state.syndromeText.trim() && state.methodText.trim());
}

function confirmSyndrome() {
  const c = state.currentCase;
  state.diseaseText = ($('disease-input') ? $('disease-input').value : '').trim();
  state.syndromeText = ($('syn-input') ? $('syn-input').value : '').trim();
  state.methodText = ($('method-input') ? $('method-input').value : '').trim();
  if (!state.diseaseText || !state.syndromeText || !state.methodText) {
    toast('辨病、证型、治法三项都要填写。');
    return;
  }
  renderSyndromeFeedback(c);
  state.herbLetter = 'all';
  state.herbQuery = '';
  const searchEl = $('herb-search');
  if (searchEl) searchEl.value = '';
  renderPrescription();
  showScreen('prescription');
}

function renderSyndromeFeedback(c) {
  const box = $('syn-feedback');
  if (!box) return;
  box.innerHTML = '';
  const rows = [
    ['辨病', state.diseaseText, c.disease],
    ['辨证型', state.syndromeText, c.correct.syndrome],
    ['立治法', state.methodText, c.correct.method],
  ];
  rows.forEach(([label, player, correct]) => {
    const ok = textMatch(player, correct);
    box.appendChild(feedbackBlock(
      label, player, correct, ok,
      ok ? '判断准确。' : '大致方向不对，再结合四诊信息想想。'
    ));
  });
}

/* ---------- 开方 ---------- */
function herbPoolKeys() {
  const q = (state.herbQuery || '').trim();
  if (q) {
    return herbKeysSorted().filter((k) => HERBS[k].name.indexOf(q) >= 0);
  }
  const all = herbKeysSorted();
  if (state.herbLetter && state.herbLetter !== 'all') {
    return all.filter((k) => herbLetter(k) === state.herbLetter);
  }
  return all;
}

function renderHerbLetters() {
  const box = $('herb-letters');
  if (!box) return;
  box.innerHTML = '';
  const tabs = [['all', '全部']].concat(herbLetters().map((l) => [l, l]));
  tabs.forEach((pair) => {
    const id = pair[0], label = pair[1];
    const b = document.createElement('button');
    b.className = 'herb-letter' + (state.herbLetter === id ? ' active' : '');
    b.textContent = label;
    b.addEventListener('click', () => {
      state.herbLetter = id;
      state.herbQuery = '';
      const s = $('herb-search');
      if (s) s.value = '';
      renderPrescription();
    });
    box.appendChild(b);
  });
}

function renderHerbPool() {
  const pool = $('herb-pool');
  if (!pool) return;
  pool.innerHTML = '';
  const keys = herbPoolKeys();
  if (!keys.length) {
    const p = document.createElement('p');
    p.className = 'empty-tip';
    p.textContent = '没有找到这味药，换个关键字试试。';
    pool.appendChild(p);
    return;
  }
  keys.forEach((key) => {
    const btn = document.createElement('button');
    const used = state.prescription.some((p) => p.herb === key);
    btn.className = 'herb-chip-btn' + (used ? ' used' : '');
    btn.textContent = HERBS[key].name;
    btn.addEventListener('click', () => toggleHerb(key));
    pool.appendChild(btn);
  });
}

/* ---------- 开方 · 方剂判分与药味取舍 ---------- */
// 每味药的「常用调和类」药，作为多余药时默认算符合病症（佐使、调和诸药，临床常用）。
const ALWAYS_FIT_HERBS = ['zhigancao', 'shenggancao', 'shengjiang', 'dazao'];

// 治法关键词组：同一组表示同一治疗方向的不同说法。若本病的病/证/法出现该组任一词，
// 说明需要这个方向；多余药物的功效若含有该组任一词，就算「符合病症」。
const TREATMENT_GROUPS = [
  ['解表', '发汗', '疏散', '解肌', '发表', '透疹', '祛风'],
  ['散寒', '温中', '温里', '回阳', '救逆', '温阳', '温经', '通脉'],
  ['清热', '泻火', '解毒', '凉血', '清心', '清胃', '退热', '除烦', '清热燥湿'],
  ['化痰', '祛痰', '止咳', '平喘', '降气', '化饮', '温肺', '润肺', '宣肺', '降逆'],
  ['健脾', '补脾', '益气', '补气', '升阳', '举陷', '补中'],
  ['养血', '补血', '滋阴', '养阴', '生津', '润燥', '补阴', '益精'],
  ['活血', '化瘀', '逐瘀', '行气', '理气', '止痛', '通络', '通经', '调经'],
  ['疏肝', '解郁', '和解', '少阳', '平肝', '潜阳', '熄风', '止痉'],
  ['利水', '渗湿', '化湿', '燥湿', '消肿', '利尿', '通淋', '利湿'],
  ['安神', '宁心', '养心', '镇静'],
  ['消食', '化积', '导滞', '和胃', '止呕', '降逆', '消痞'],
  ['固表', '止汗', '收敛', '固涩', '涩精', '止带'],
  ['利咽', '通鼻', '排脓', '散结', '开音'],
  ['补肝肾', '强筋骨', '明目', '乌须'],
  ['止泻', '止痢', '涩肠'],
  ['调经', '下乳', '安胎'],
];

// 判断一味「多余药」是否符合本证：本病的病、证、法需要某个治疗方向，而这味药的
// 功效里也有该方向的常用词，即算符合病症（例如益气健脾的病证，加补气/健脾药不扣分）。
function herbFitsSyndrome(herbKey, c) {
  if (ALWAYS_FIT_HERBS.indexOf(herbKey) >= 0) return true;
  const h = HERBS[herbKey];
  if (!h) return false;
  const effect = normalizeText(h.effect || '');
  const needText = normalizeText(
    (c.disease || '') + ' ' + (c.correct.syndrome || '') + ' ' + (c.correct.method || '')
  );
  if (!effect || !needText) return false;
  for (let i = 0; i < TREATMENT_GROUPS.length; i++) {
    const group = TREATMENT_GROUPS[i];
    const needed = group.some((term) => needText.indexOf(term) >= 0);
    if (!needed) continue;
    if (group.some((term) => effect.indexOf(term) >= 0)) return true;
  }
  // 兜底：药物功效与病/证/法有足够多的直接共同词（如方中佐药），也算贴合
  const shared = groupOverlap(effect, needText);
  return shared >= 2;
}

// 返回两段文字共有的『二字词』数量，用于兜底判断
function groupOverlap(a, b) {
  let count = 0;
  const seen = new Set();
  for (let i = 0; i < a.length - 1; i++) {
    const w = a.slice(i, i + 2);
    if (seen.has(w)) continue;
    if (b.indexOf(w) >= 0) { seen.add(w); count += 1; }
  }
  return count;
}

function confirmFormula() {
  const input = $('formula-input');
  if (!input) return;
  const text = (input.value || '').trim();
  if (!text) {
    toast('先写出要使用的方剂，再确定。');
    input.focus();
    return;
  }
  state.formulaText = text;
  state.formulaConfirmed = true;
  renderPrescription();
}

function renderPrescription() {
  $('prescription-title').textContent = '第 ' + (state.caseIndex + 1) + ' 案 · 开方';
  $('prescription-tip').innerHTML =
    '病名：<b>' + escapeHtml(state.diseaseText) + '</b>　证型：<b>' + escapeHtml(state.syndromeText) +
    '</b>　治法：<b>' + escapeHtml(state.methodText) + '</b><br>' +
    '先手写方剂，确定后再抓药；药池里多选符合本证的药也可以，只要与病症相合。每味药填写用量（克，成人常用内服量）。';

  const formulaInput = $('formula-input');
  if (formulaInput) {
    formulaInput.value = state.formulaText || '';
  }
  const area = $('prescription-herb-area');
  if (area) area.classList.toggle('hidden', !state.formulaConfirmed);
  const confirmBtn = $('prescription-confirm');
  if (confirmBtn) confirmBtn.disabled = !state.formulaConfirmed;
  const fcBtn = $('formula-confirm');
  if (fcBtn) {
    fcBtn.disabled = false;
    fcBtn.textContent = state.formulaConfirmed ? '重新确定方剂' : '确定方剂';
  }

  // 方剂判分反馈（不泄底，只给对错与提示；同类方也判对）
  const fb = $('formula-feedback');
  if (fb) {
    if (!state.formulaConfirmed) {
      fb.innerHTML = '';
    } else {
      const c = state.currentCase;
      const chosenKey = matchAcceptedFormula(c, state.formulaText);
      const ok = !!chosenKey;
      const primaryName = FORMULAS[c.correct.formula].name;
      const altText = altFormulaEntries(c)
        .map((x) => FORMULAS[x.key] ? FORMULAS[x.key].name : x.key).join('、');
      const acceptedNames = [primaryName].concat(altText ? altText.split('、') : []);
      const acceptedShow = acceptedNames.filter(Boolean).join(' / ');
      const isAlt = ok && chosenKey !== c.correct.formula;
      fb.innerHTML =
        '<div class="feedback ' + (ok ? 'ok' : 'bad') + '">' +
        '<div class="feedback-title">方剂判断</div>' +
        '<div class="feedback-body">你写方：<b>' + escapeHtml(state.formulaText) + '</b>　' +
        (ok ? '<span class="correct">✓ 与本证相符' + (isAlt ? '（同类方）' : '') + '</span>' :
          '<b>本证可选用：' + escapeHtml(acceptedShow) + '</b>') +
        '</div><div class="feedback-msg">' +
        (ok ? (isAlt ? '此方与本证同类相合，可据兼夹选用，可以抓药了。' : '方随证立，可以抓药了。') :
          '方向不够贴合，仍可先抓药，结算时会据此计分。') +
        '</div></div>';
    }
  }

  // 已选药方区域
  const selectedBox = $('prescription-selected');
  selectedBox.innerHTML = '';
  if (state.prescription.length === 0) {
    const emptyTip = document.createElement('p');
    emptyTip.className = 'empty-tip';
    emptyTip.textContent = '还没选药。在下面的药池里点药名加入方中。';
    selectedBox.appendChild(emptyTip);
  } else {
    state.prescription.forEach((p, i) => {
      selectedBox.appendChild(renderPrescriptionItem(p, i));
    });
  }

  const cnt = $('rx-count');
  if (cnt) cnt.textContent = state.prescription.length ? '已选 ' + state.prescription.length + ' 味' : '';

  const searchEl = $('herb-search');
  if (searchEl) searchEl.value = state.herbQuery || '';

  renderHerbLetters();
  renderHerbPool();
  $('prescription-confirm').disabled = !state.formulaConfirmed || state.prescription.length === 0;
}

function renderPrescriptionItem(p, index) {
  const herb = HERBS[p.herb];
  const row = document.createElement('div');
  row.className = 'prescription-row';

  const info = document.createElement('div');
  info.className = 'prescription-herb-info';
  info.innerHTML = '<b>' + herb.name + '</b>';
  row.appendChild(info);

  const doseGroup = document.createElement('div');
  doseGroup.className = 'dose-group';
  const doseInput = document.createElement('input');
  doseInput.type = 'number';
  doseInput.className = 'dose-input';
  doseInput.min = '0';
  doseInput.max = '300';
  doseInput.step = '1';
  doseInput.placeholder = '克数';
  doseInput.setAttribute('aria-label', herb.name + '用量（克）');
  doseInput.value = (p.dose === undefined || p.dose === null) ? '' : p.dose;
  doseInput.addEventListener('input', () => {
    state.prescription[index].dose = doseInput.value;
  });
  doseGroup.appendChild(doseInput);
  const unit = document.createElement('span');
  unit.className = 'dose-unit';
  unit.textContent = '克';
  doseGroup.appendChild(unit);
  row.appendChild(doseGroup);

  const remove = createButton('移除', 'remove-btn', () => {
    state.prescription.splice(index, 1);
    renderPrescription();
  });
  row.appendChild(remove);
  return row;
}

function toggleHerb(key) {
  const idx = state.prescription.findIndex((p) => p.herb === key);
  if (idx >= 0) {
    state.prescription.splice(idx, 1);
  } else {
    // 最多 10 味药
    if (state.prescription.length >= 10) {
      toast('一方药味不宜过多，先移除一味再加。');
      return;
    }
    state.prescription.push({ herb: key, dose: '' });
  }
  renderPrescription();
}

function confirmPrescription() {
  if (!state.formulaConfirmed || !state.formulaText.trim()) {
    toast('先写出并确定要使用的方剂，再抓药。');
    return;
  }
  if (state.prescription.length === 0) return;
  // 每味药都必须填写用量（克）
  for (let i = 0; i < state.prescription.length; i++) {
    if (!(Number(state.prescription[i].dose) > 0)) {
      toast('还有药没填用量（克），请把每味药的用量填上。');
      return;
    }
  }
  computeResult();
  renderResult();
  showScreen('result');
}

/* ---------- 结算与评分 ---------- */
function computeResult() {
  const c = state.currentCase;
  const correct = c.correct;

  // 辨证（40 分）：辨病 10 + 证型 20 + 治法 10，三项均为手写、宽松匹配
  const diseaseScore = textMatch(state.diseaseText, c.disease) ? 10 : 0;
  const syndromeScore = textMatch(state.syndromeText, correct.syndrome) ? 20 : 0;
  const methodScore = textMatch(state.methodText, correct.method) ? 10 : 0;

  // 开方（60 分）：方剂 10 + 组成 25 + 用量 25
  // 一案多方：命中任一可接受方都算对方剂；组成与用量按玩家实际写出的方判分。
  const chosenKey = matchAcceptedFormula(c, state.formulaText) || c.correct.formula;
  const chosenFormula = FORMULAS[chosenKey] || FORMULAS[c.correct.formula];
  const formulaOk = !!matchAcceptedFormula(c, state.formulaText);
  const formulaScore = formulaOk ? 10 : 0;

  const correctComp = chosenFormula.composition;
  const correctCompCount = correctComp.length;
  const playerHerbs = new Set(state.prescription.map((p) => p.herb));
  const correctHerbs = new Set(correctComp.map((x) => x.herb));

  let matchedHerbCount = 0;
  correctHerbs.forEach((h) => {
    if (playerHerbs.has(h)) matchedHerbCount += 1;
  });
  let compositionScore = Math.round(25 * matchedHerbCount / correctCompCount);
  // 多选的药：符合本证的（与病、证、法相合）不扣分；不符合的每味 -2，最低 0
  let extraCount = 0, fitExtraCount = 0, badExtraCount = 0;
  const fitExtras = [], badExtras = [];
  playerHerbs.forEach((h) => {
    if (correctHerbs.has(h)) return;
    extraCount += 1;
    if (herbFitsSyndrome(h, c)) { fitExtraCount += 1; fitExtras.push(h); }
    else { badExtraCount += 1; badExtras.push(h); }
  });
  compositionScore = Math.max(0, compositionScore - badExtraCount * 2);
  compositionScore = Math.min(25, compositionScore);

  let correctDoseCount = 0;
  correctComp.forEach((item) => {
    const player = state.prescription.find((p) => p.herb === item.herb);
    if (player && doseIsValid(item.herb, player.dose)) {
      correctDoseCount += 1;
    }
  });
  const doseScore = Math.round(25 * correctDoseCount / correctCompCount);

  const total = diseaseScore + syndromeScore + methodScore + formulaScore + compositionScore + doseScore;
  state.score = total;

  // 判定评级
  let grade;
  if (total >= 90) grade = '妙手';
  else if (total >= 75) grade = '良医';
  else if (total >= 60) grade = '可造';
  else if (total >= 40) grade = '初窥';
  else grade = '再学';
  state.grade = grade;

  state._result = {
    diseaseScore, syndromeScore, methodScore, formulaScore, compositionScore, doseScore,
    extraCount, fitExtraCount, badExtraCount, fitExtras, badExtras,
    correctDoseCount, correctCompCount: correctComp.length,
    chosenFormula: chosenKey, formulaOk,
  };

  if (!state.finishedCases.includes(c.id)) {
    state.finishedCases.push(c.id);
  }
}

function renderResult() {
  const c = state.currentCase;
  const correct = c.correct;
  const r = state._result || {};
  // 一案多方：按玩家实际写出（且被接受）的那首方讲解与评分；否则仍以主方示范
  const chosenKey = r.chosenFormula && FORMULAS[r.chosenFormula] ? r.chosenFormula : correct.formula;
  const formula = FORMULAS[chosenKey];
  const primary = FORMULAS[correct.formula];
  const altEntries = altFormulaEntries(c).filter((x) => FORMULAS[x.key]);
  const formulaOk = !!r.formulaOk;

  $('result-title').textContent = '第 ' + (state.caseIndex + 1) + ' 案 · 诊疗结果';

  // 总评
  const summary = $('result-summary');
  summary.innerHTML =
    '<div class="grade">' + state.grade + '</div>' +
    '<div class="score-big">' + state.score + '<span>分</span></div>' +
    '<div class="score-break">辨证 ' + (r.diseaseScore + r.syndromeScore + r.methodScore) +
    ' 分 · 开方 ' + (r.formulaScore + r.compositionScore + r.doseScore) + ' 分</div>';

  // 辨证反馈
  const synBox = $('result-syndromes');
  synBox.innerHTML = '';
  const diseaseOk = textMatch(state.diseaseText, c.disease);
  const synOk = textMatch(state.syndromeText, correct.syndrome);
  const methodOk = textMatch(state.methodText, correct.method);
  synBox.appendChild(feedbackBlock(
    '辨病 · 病名', state.diseaseText, c.disease, diseaseOk,
    diseaseOk ? '病名辨识准确，抓住了主症。' :
      '本病当属「' + c.disease + '」，辨病是辨证的第一步，从主症与病程可定病名。'
  ));
  synBox.appendChild(feedbackBlock(
    '辨证 · 证型', state.syndromeText, correct.syndrome, synOk,
    synOk ? '证型判断准确，病机了然于胸。' :
      '本证当为「' + correct.syndrome + '」，四诊信息中的细节正是辨证的关键，再细看看。'
  ));
  synBox.appendChild(feedbackBlock(
    '辨证 · 治法', state.methodText, correct.method, methodOk,
    methodOk ? '治法与证型相应，法随证立。' :
      '本证治法当为「' + correct.method + '」，治法须由证型而出，方不致南辕北辙。'
  ));

  // 开方反馈
  const presBox = $('result-prescription');
  presBox.innerHTML = '';

  const acceptedShow = [primary.name].concat(altEntries.map((x) => FORMULAS[x.key].name)).join(' / ');
  const isAlt = formulaOk && chosenKey !== correct.formula;
  presBox.appendChild(feedbackBlock(
    '开方 · 方剂', state.formulaText, acceptedShow, formulaOk,
    formulaOk
      ? (isAlt
        ? '此方与本证同类相合，可因兼夹不同而选用；本证主方为「' + primary.name + '」，两方同治而各有侧重。'
        : '选方与证相符，方证相应。')
      : '本证可选用「' + acceptedShow + '」，方随法立，可再对照治法与药物组成（一案可有多方）。'
  ));

  // 一案多方：列出本证的其他可接受方
  if (altEntries.length > 0) {
    const altBox = document.createElement('div');
    altBox.className = 'alt-formula-box';
    let html = '<div class="alt-formula-title">一案多方 · 本证亦可选用</div>' +
      '<p><b>' + primary.name + '</b>（主方）</p>';
    altEntries.forEach((x) => {
      html += '<p><b>' + FORMULAS[x.key].name + '</b>' + (x.note ? '：' + escapeHtml(x.note) : '') + '</p>';
    });
    altBox.innerHTML = html;
    presBox.appendChild(altBox);
  }

  const compTitle = document.createElement('h3');
  compTitle.textContent = '开方 · 药物组成（满分 25 分，得 ' + r.compositionScore + ' 分）' +
    (isAlt ? ' · 按你所选「' + formula.name + '」评分' : '');
  presBox.appendChild(compTitle);

  const compList = document.createElement('div');
  compList.className = 'compare-list';
  const playerHerbs = state.prescription.map((p) => p.herb);
  correctCompList(formula.composition, playerHerbs, compList, c);
  presBox.appendChild(compList);

  const compNote = document.createElement('p');
  compNote.className = 'hint';
  compNote.textContent = '多选的药物若符合本证（与病、证、法相合）不扣分；若与本证不符，每味扣 2 分。'
    + (isAlt ? '（组成按你所选的同类方「' + formula.name + '」对照。）' : '');
  presBox.appendChild(compNote);

  const doseTitle = document.createElement('h3');
  doseTitle.textContent = '开方 · 用量（满分 25 分，得 ' + r.doseScore + ' 分）';
  presBox.appendChild(doseTitle);

  const doseList = document.createElement('div');
  doseList.className = 'compare-list';
  correctDoseList(formula.composition, state.prescription, doseList);
  presBox.appendChild(doseList);
  const doseNote = document.createElement('p');
  doseNote.className = 'hint';
  doseNote.textContent = '用量按成人内服常用量范围判定（学习参考；具体以教材、药典及医嘱为准）。';
  presBox.appendChild(doseNote);

  // 方义讲解
  const explainBox = $('result-explanation');
  explainBox.innerHTML =
    '<h3>方义讲解 · ' + formula.name + (isAlt ? '（同类方）' : '') + '（' + formula.source + '）</h3>' +
    '<p>' + formula.explanation + '</p>' +
    '<p class="hint">理法方药：辨证为「' + correct.syndrome + '」→ 立法「' +
    correct.method + '」→ 选方「' + formula.name + '」→ 配伍（君臣佐使）与用量。医理贯穿，方为有制之方。' +
    (altEntries.length ? '（本证另有同类方可选：' + altEntries.map((x) => FORMULAS[x.key].name).join('、') + '。）' : '') +
    '</p>';

  const nextBtn = $('result-next');
  nextBtn.textContent = '返回病例列表';
  nextBtn.onclick = () => { renderCaseList(); showScreen('cases'); };
}

function feedbackBlock(title, player, correct, ok, message) {
  const wrap = document.createElement('div');
  wrap.className = 'feedback ' + (ok ? 'ok' : 'bad');
  wrap.innerHTML =
    '<div class="feedback-title">' + title + '</div>' +
    '<div class="feedback-body">你写：<b>' + escapeHtml(String(player)) + '</b>　' +
    (ok ? '<span class="correct">✓ 正确</span>' :
      '正确：<b>' + escapeHtml(correct) + '</b>') +
    '</div><div class="feedback-msg">' + message + '</div>';
  return wrap;
}

function correctCompList(comp, playerHerbs, container, caseObj) {
  const playerSet = new Set(playerHerbs);
  comp.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'compare-row' + (playerSet.has(item.herb) ? ' hit' : ' miss');
    const herb = HERBS[item.herb];
    row.innerHTML =
      '<b>' + herb.name + '</b>' +
      (playerSet.has(item.herb) ? '<span class="ok-tag">已用</span>' : '<span class="miss-tag">未用</span>');
    container.appendChild(row);
  });
  const extra = playerHerbs.filter((h) => !comp.some((x) => x.herb === h));
  if (extra.length > 0) {
    const c = caseObj || state.currentCase;
    const fit = [];
    const bad = [];
    extra.forEach((h) => {
      if (c && herbFitsSyndrome(h, c)) fit.push(h); else bad.push(h);
    });
    if (fit.length > 0) {
      const row = document.createElement('div');
      row.className = 'compare-row extra fit';
      row.innerHTML = '<b>加味 · 符合病症</b><span class="ok-tag">' +
        fit.map((h) => HERBS[h].name).join('、') + '（与病、证、法相合，不扣分）</span>';
      container.appendChild(row);
    }
    if (bad.length > 0) {
      const row = document.createElement('div');
      row.className = 'compare-row extra';
      row.innerHTML = '<b>加味 · 不符合本证</b><span class="miss-tag">' +
        bad.map((h) => HERBS[h].name).join('、') + '（与本证不贴，每味扣 2 分）</span>';
      container.appendChild(row);
    }
  }
}

function correctDoseList(comp, prescription, container) {
  comp.forEach((item) => {
    const player = prescription.find((p) => p.herb === item.herb);
    const ok = player && doseIsValid(item.herb, player.dose);
    const row = document.createElement('div');
    row.className = 'compare-row' + (ok ? ' hit' : ' miss');
    const herb = HERBS[item.herb];
    let youText = '未用';
    if (player) {
      const n = Number(player.dose);
      youText = (Number.isFinite(n) && n > 0) ? (escapeHtml(String(player.dose)) + 'g') : '未填';
    }
    row.innerHTML =
      '<b>' + herb.name + '</b>' +
      '<span class="role-arrow">常用 ' + herbDoseText(item.herb) + '　你填：' + youText + '</span>' +
      (ok ? '<span class="ok-tag">✓ 用量适宜</span>' : '<span class="miss-tag">不在常用量范围</span>');
    container.appendChild(row);
  });
}

/* ---------- 医理药库 ---------- */
function renderLibrary() {
  const box = $('library-content');
  box.innerHTML = '';

  const section = document.createElement('section');
  section.className = 'library-section';
  const h = document.createElement('h2');
  h.textContent = '四诊与辨证纲要';
  section.appendChild(h);
  section.appendChild(block(
    '望诊', '观察神、色、形、态及舌象。色青主寒痛瘀惊，赤主热，黄主湿虚，白主虚寒，黑主肾虚瘀血；' +
      '舌质淡白多虚寒，舌红多热，苔白主表寒，苔黄主里热，苔腻主湿浊痰饮。'
  ));
  section.appendChild(block(
    '闻诊', '听声音、嗅气味。语声高亢多实热，低微多虚；咳声重浊多寒湿，干咳少痰多燥热。'
  ));
  section.appendChild(block(
    '问诊', '十问歌：一问寒热二问汗，三问头身四问便，五问饮食六问胸，七聋八渴俱当辨，九问旧病十问因，' +
      '再兼服药参机变，妇女尤必问经期，迟速闭崩皆可见。'
  ));
  section.appendChild(block(
    '切诊', '脉诊以浮沉辨表里，迟数辨寒热，虚实辨邪正。浮主表，沉主里；迟主寒，数主热；' +
      '虚主正虚，实主邪实；滑主痰湿食积，涩主血少气滞，弦主肝胆病痛，细主血虚阴虚。'
  ));
  section.appendChild(block(
    '八纲辨证', '阴、阳、表、里、寒、热、虚、实。阴阳为总纲，表里辨病位，寒热辨病性，虚实辨邪正盛衰。'
  ));
  box.appendChild(section);

  const section2 = document.createElement('section');
  section2.className = 'library-section';
  const h2 = document.createElement('h2');
  h2.textContent = '理法方药';
  section2.appendChild(h2);
  section2.appendChild(block(
    '理法方药', '辨证为「理」，据理确立治法为「法」，据法选方为「方」，方内按君臣佐使配伍为「药」。' +
      '法随证立，方从法出。'
  ));
  section2.appendChild(block(
    '君臣佐使', '君药针对主病主证，不可或缺；臣药辅助君药或治兼证；佐药协助君臣、治次症或制约毒烈；' +
      '使药引经至病所、调和诸药。'
  ));
  box.appendChild(section2);

  const section3 = document.createElement('section');
  section3.className = 'library-section';
  const h3 = document.createElement('h2');
  h3.textContent = '方剂与中药';
  section3.appendChild(h3);

  const formTable = document.createElement('div');
  formTable.className = 'library-table';
  let tableHtml = '<table><thead><tr><th>方剂</th><th>来源</th><th>组成（君臣佐使）</th></tr></thead><tbody>';
  Object.keys(FORMULAS).forEach((key) => {
    const f = FORMULAS[key];
    const comp = f.composition.map((x) => HERBS[x.herb].name + '（' + x.role + '）').join('、');
    tableHtml += '<tr><td>' + f.name + '</td><td>' + f.source + '</td><td>' + comp + '</td></tr>';
  });
  tableHtml += '</tbody></table>';
  formTable.innerHTML = tableHtml;
  section3.appendChild(formTable);

  const herbTable = document.createElement('div');
  herbTable.className = 'library-table';
  let herbHtml = '<table><thead><tr><th>中药</th><th>性味</th><th>归经</th><th>功效</th></tr></thead><tbody>';
  Object.keys(HERBS).forEach((key) => {
    const h2b = HERBS[key];
    herbHtml += '<tr><td>' + h2b.name + '</td><td>' + h2b.nature + '</td><td>' + h2b.meridian +
      '</td><td>' + h2b.effect + '</td></tr>';
  });
  herbHtml += '</tbody></table>';
  herbTable.innerHTML = herbHtml;
  section3.appendChild(herbTable);
  box.appendChild(section3);
}

function block(title, content) {
  const wrap = document.createElement('div');
  wrap.className = 'library-block';
  wrap.innerHTML = '<h3>' + title + '</h3><p>' + content + '</p>';
  return wrap;
}

/* ---------- 方歌记忆 ---------- */
function formulaCompNames(key) {
  return FORMULAS[key].composition.map((x) => HERBS[x.herb].name);
}

function formulaCompText(key) {
  return FORMULAS[key].composition
    .map((x) => HERBS[x.herb].name + '（' + x.role + '）')
    .join('、');
}

function renderMnemonics() {
  const box = $('mnemonics-content');
  box.innerHTML = '';
  const list = document.createElement('div');
  list.className = 'mn-list';

  Object.keys(FORMULAS).forEach((key) => {
    const f = FORMULAS[key];
    const mn = MNEMONICS[key] || { song: '（暂无方歌）', tip: '（暂无联想）' };
    const card = document.createElement('div');
    card.className = 'mn-card';

    const h = document.createElement('h3');
    h.textContent = f.name;
    card.appendChild(h);

    const src = document.createElement('div');
    src.className = 'mn-src';
    src.textContent = f.source + '　组成：' + formulaCompText(key);
    card.appendChild(src);

    const songWrap = document.createElement('div');
    songWrap.className = 'mn-block';
    const songH = document.createElement('h4');
    songH.textContent = '方歌';
    songWrap.appendChild(songH);
    const song = document.createElement('div');
    song.className = 'mn-song';
    song.textContent = mn.song;
    songWrap.appendChild(song);
    card.appendChild(songWrap);

    const tipWrap = document.createElement('div');
    tipWrap.className = 'mn-block';
    const tipH = document.createElement('h4');
    tipH.textContent = '趣味联想';
    tipWrap.appendChild(tipH);
    const tip = document.createElement('div');
    tip.className = 'mn-tip';
    tip.textContent = mn.tip;
    tipWrap.appendChild(tip);
    card.appendChild(tipWrap);

    list.appendChild(card);
  });
  box.appendChild(list);
}

/* 趣味记忆小测：只给方名，玩家在完整药池里自己选药组成方剂（不再给选项）
 * 判分：选中的药味集合与方剂组成完全一致才算答对；答后给出漏选 / 多选与方义。 */
function startMnemonicQuiz() {
  const keys = Object.keys(FORMULAS).filter((k) => MNEMONICS[k]);
  if (!keys.length) { toast('暂无方歌可测。'); return; }
  const prevKey = state.mnQuiz && state.mnQuiz.key;
  let key = keys[Math.floor(Math.random() * keys.length)];
  let guard = 0;
  while (keys.length > 1 && key === prevKey && guard < 20) {
    key = keys[Math.floor(Math.random() * keys.length)];
    guard += 1;
  }
  state.mnQuiz = { key, picked: [], answered: false, wasCorrect: false, letter: 'all', query: '' };
  renderMnQuiz();
}

// 当前药池筛选：搜索词优先，其次字母
function mnQuizFilteredKeys(q) {
  let keys = herbKeysSorted().slice();
  const query = normalizeText(q.query || '');
  if (query) keys = keys.filter((k) => normalizeText(HERBS[k].name).indexOf(query) >= 0);
  else if (q.letter && q.letter !== 'all') keys = keys.filter((k) => herbLetter(k) === q.letter);
  return keys;
}

function renderMnQuiz() {
  const box = $('mnemonics-content');
  if (!box) return;
  box.innerHTML = '';
  const q = state.mnQuiz;
  if (!q) { renderMnemonics(); return; }
  const f = FORMULAS[q.key];

  const wrap = document.createElement('div');
  wrap.className = 'mn-quiz';

  const h = document.createElement('h3');
  h.textContent = '记忆小测 · ' + f.name + '（' + f.source + '）';
  wrap.appendChild(h);

  const qComp = document.createElement('div');
  qComp.className = 'q-comp';
  qComp.textContent = q.answered
    ? '参考答案已揭晓，看看你选得怎么样：'
    : '请记住方名，从下面的药池里自己选出本方的药物（可多选，不用选顺序）：';
  wrap.appendChild(qComp);

  // 已选药物
  const selectedBox = document.createElement('div');
  selectedBox.className = 'mn-selected';
  wrap.appendChild(selectedBox);

  // 搜索 + 字母索引
  const filter = document.createElement('div');
  filter.className = 'mn-filter';
  const search = document.createElement('input');
  search.type = 'text';
  search.className = 'mn-search';
  search.id = 'mn-herb-search';
  search.placeholder = '搜索药名，如「麻黄」「炙甘草」';
  search.value = q.query || '';
  search.disabled = q.answered;
  search.autocomplete = 'off';
  search.addEventListener('input', () => {
    if (q.answered) return;
    q.query = search.value;
    if (search.value.trim()) q.letter = 'all';
    updateMnQuizResults();
  });
  filter.appendChild(search);

  const lettersBox = document.createElement('div');
  lettersBox.className = 'herb-letters mn-letters';
  filter.appendChild(lettersBox);
  wrap.appendChild(filter);

  // 药池
  const pool = document.createElement('div');
  pool.className = 'mn-herb-pool';
  wrap.appendChild(pool);

  // 操作行
  const actions = document.createElement('div');
  actions.className = 'mn-actions';
  const clearBtn = createButton('清空已选', 'menu-btn mn-clear', () => {
    if (q.answered) return;
    q.picked = [];
    updateMnQuizResults();
  });
  actions.appendChild(clearBtn);
  const submitBtn = createButton('提交答案', 'menu-btn primary mn-submit', submitMnQuiz);
  actions.appendChild(submitBtn);
  wrap.appendChild(actions);

  // 反馈
  const note = document.createElement('div');
  note.className = 'mn-quiz-note';
  note.id = 'mn-note';
  wrap.appendChild(note);

  // 再来一题 / 返回方歌
  const againRow = document.createElement('div');
  againRow.className = 'mn-again-row';
  againRow.appendChild(createButton('再来一题', 'menu-btn primary', startMnemonicQuiz));
  againRow.appendChild(createButton('返回方歌列表', 'menu-btn', () => {
    state.mnQuiz = null;
    renderMnemonics();
  }));
  wrap.appendChild(againRow);

  box.appendChild(wrap);
  updateMnQuizResults();
}

// 根据当前 state.mnQuiz 刷新已选、字母索引、药池与反馈（不重建搜索框，避免失焦）
function updateMnQuizResults() {
  const q = state.mnQuiz;
  if (!q) return;
  const f = FORMULAS[q.key];
  const correctKeys = f.composition.map((x) => x.herb);
  const correctSet = new Set(correctKeys);
  const pickedSet = new Set(q.picked);

  // ① 已选药物
  const selectedBox = document.querySelector('.mn-selected');
  if (selectedBox) {
    selectedBox.innerHTML = '';
    if (q.picked.length === 0) {
      const tip = document.createElement('span');
      tip.className = 'mn-empty-tip';
      tip.textContent = q.answered ? '（未选任何药物）' : '还没选药。在下面药池里点药名加入方中。';
      selectedBox.appendChild(tip);
    } else {
      q.picked.forEach((k) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        let cls = 'mn-picked-chip';
        if (q.answered) cls += correctSet.has(k) ? ' ok' : ' bad';
        chip.className = cls;
        chip.textContent = HERBS[k].name + (q.answered ? (correctSet.has(k) ? ' ✓' : ' ×') : ' ×');
        if (!q.answered) {
          chip.title = '点击移除这味药';
          chip.setAttribute('aria-label', '移除 ' + HERBS[k].name);
          chip.addEventListener('click', () => {
            q.picked = q.picked.filter((x) => x !== k);
            updateMnQuizResults();
          });
        }
        selectedBox.appendChild(chip);
      });
    }
  }

  // ② 字母索引
  const lettersBox = document.querySelector('.mn-letters');
  if (lettersBox) {
    lettersBox.innerHTML = '';
    const tabs = [['all', '全部']].concat(herbLetters().map((l) => [l, l]));
    tabs.forEach((pair) => {
      const id = pair[0], label = pair[1];
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'herb-letter' + ((q.letter || 'all') === id && !q.query.trim() ? ' active' : '');
      b.textContent = label;
      b.disabled = !!q.answered;
      b.addEventListener('click', () => {
        if (q.answered) return;
        q.letter = id;
        q.query = '';
        const s = $('mn-herb-search');
        if (s) s.value = '';
        updateMnQuizResults();
      });
      lettersBox.appendChild(b);
    });
  }

  // ③ 药池按钮
  const pool = document.querySelector('.mn-herb-pool');
  if (pool) {
    pool.innerHTML = '';
    const keys = mnQuizFilteredKeys(q);
    if (keys.length === 0) {
      const p = document.createElement('p');
      p.className = 'empty-tip';
      p.textContent = '没有找到这味药，换个关键字试试。';
      pool.appendChild(p);
    } else {
      keys.forEach((k) => {
        const b = document.createElement('button');
        b.type = 'button';
        let cls = 'herb-chip-btn';
        if (pickedSet.has(k)) cls += ' used';
        if (q.answered) {
          if (correctSet.has(k)) cls += pickedSet.has(k) ? ' correct' : ' missed';
          else if (pickedSet.has(k)) cls += ' wrong';
        }
        b.className = cls;
        b.textContent = HERBS[k].name;
        b.disabled = !!q.answered;
        b.setAttribute('aria-pressed', pickedSet.has(k) ? 'true' : 'false');
        b.addEventListener('click', () => toggleMnHerb(k));
        pool.appendChild(b);
      });
    }
  }

  // ④ 提交 / 清空按钮
  const clearBtn = document.querySelector('.mn-clear');
  if (clearBtn) clearBtn.disabled = !!q.answered || q.picked.length === 0;
  const submitBtn = document.querySelector('.mn-submit');
  if (submitBtn) {
    submitBtn.disabled = !!q.answered || q.picked.length === 0;
    submitBtn.textContent = q.answered ? '已提交' : '提交答案';
  }

  // ⑤ 反馈文字
  const note = $('mn-note');
  if (note) {
    if (!q.answered) {
      note.className = 'mn-quiz-note';
      note.textContent = '选齐本方药味才算答对；多选、漏选都会提示。不用记顺序。';
    } else {
      const missing = correctKeys.filter((k) => !pickedSet.has(k));
      const extra = q.picked.filter((k) => !correctSet.has(k));
      let msg = q.wasCorrect ? '✓ 答对了！' : '✗ 还未完全答对。';
      msg += ' 组成应为：' + formulaCompText(q.key) + '。';
      if (missing.length) msg += ' 漏选：' + missing.map((k) => HERBS[k].name).join('、') + '。';
      if (extra.length) msg += ' 多选：' + extra.map((k) => HERBS[k].name).join('、') + '。';
      note.className = 'mn-quiz-note ' + (q.wasCorrect ? 'ok' : 'bad');
      note.textContent = msg + ' 方义：' + f.explanation;
    }
  }
}

function toggleMnHerb(key) {
  const q = state.mnQuiz;
  if (!q || q.answered) return;
  const idx = q.picked.indexOf(key);
  if (idx >= 0) q.picked.splice(idx, 1);
  else q.picked.push(key);
  updateMnQuizResults();
}

function submitMnQuiz() {
  const q = state.mnQuiz;
  if (!q || q.answered || q.picked.length === 0) return;
  const correctKeys = FORMULAS[q.key].composition.map((x) => x.herb);
  q.answered = true;
  q.wasCorrect = sameSet(q.picked, correctKeys);
  updateMnQuizResults();
}

/* ---------- 方子加味 ---------- */
function sameSet(a, b) {
  if (a.length !== b.length) return false;
  return a.slice().sort().join('|') === b.slice().sort().join('|');
}

function startAdditionRound() {
  if (!state.add) state.add = { scenario: null, picked: [], answered: false, correctCount: 0, total: 0 };
  const add = state.add;
  let pick;
  if (ADDITIONS.length > 1) {
    do { pick = ADDITIONS[Math.floor(Math.random() * ADDITIONS.length)]; }
    while (add.scenario && pick.id === add.scenario.id);
  } else {
    pick = ADDITIONS[0];
  }
  add.scenario = pick;
  add.picked = [];
  add.answered = false;
  renderAddition();
}

function renderAddition() {
  const box = $('additions-content');
  if (!box) return;
  const add = state.add;
  if (!add || !add.scenario) { startAdditionRound(); return; }
  const sc = add.scenario;
  const f = FORMULAS[sc.formula];
  box.innerHTML = '';

  const status = document.createElement('div');
  status.className = 'add-status';
  status.textContent = '已答 ' + add.total + ' 题 · 答对 ' + add.correctCount + ' 题';
  box.appendChild(status);

  const card = document.createElement('div');
  card.className = 'add-card';

  const h = document.createElement('h3');
  h.textContent = sc.title;
  card.appendChild(h);

  const base = document.createElement('div');
  base.className = 'add-base';
  base.innerHTML = '<b>基础方：' + f.name + '（' + f.source + '）</b><br>组成：' + formulaCompText(sc.formula);
  card.appendChild(base);

  const scene = document.createElement('div');
  scene.className = 'add-scene';
  scene.innerHTML = '<b>新情况：</b>' + escapeHtml(sc.scene);
  card.appendChild(scene);

  const prompt = document.createElement('div');
  prompt.className = 'add-prompt';
  prompt.textContent = '请选择应加入的药（可多选，数量不定）：';
  card.appendChild(prompt);

  const chips = document.createElement('div');
  chips.className = 'add-chips';
  sc.candidates.forEach((key) => {
    const btn = document.createElement('button');
    btn.className = 'herb-chip';
    if (add.picked.indexOf(key) >= 0) btn.classList.add('selected');
    if (add.answered) {
      if (sc.correct.indexOf(key) >= 0) btn.classList.add('correct');
      else if (add.picked.indexOf(key) >= 0) btn.classList.add('wrong');
    }
    btn.textContent = HERBS[key] ? HERBS[key].name : key;
    btn.addEventListener('click', () => toggleAddHerb(key));
    chips.appendChild(btn);
  });
  card.appendChild(chips);

  if (add.answered) {
    const fb = document.createElement('div');
    fb.className = 'add-feedback ' + (add.wasCorrect ? 'ok' : 'bad');
    let html = '<div class="add-result">' + (add.wasCorrect ? '✓ 答对了！' : '✗ 还没全对。') + '</div>';
    html += '<div>正确答案：<b>' + sc.correct.map((k) => HERBS[k].name).join('、') + '</b></div>';
    if (!add.wasCorrect) {
      const wrongPicked = add.picked.filter((k) => sc.correct.indexOf(k) < 0);
      const missed = sc.correct.filter((k) => add.picked.indexOf(k) < 0);
      if (wrongPicked.length) html += '<div>你多选了：' + wrongPicked.map((k) => HERBS[k].name).join('、') + '</div>';
      if (missed.length) html += '<div>你漏选了：' + missed.map((k) => HERBS[k].name).join('、') + '</div>';
    }
    html += '<div class="add-explain">' + escapeHtml(sc.explanation) + '</div>';
    fb.innerHTML = html;
    card.appendChild(fb);
  }

  const btnRow = document.createElement('div');
  btnRow.className = 'btn-row';
  if (!add.answered) {
    const submit = createButton('提交答案', 'menu-btn primary', submitAddition);
    submit.disabled = add.picked.length === 0;
    btnRow.appendChild(submit);
  } else {
    btnRow.appendChild(createButton('下一题', 'menu-btn primary', startAdditionRound));
  }
  card.appendChild(btnRow);
  box.appendChild(card);
}

function toggleAddHerb(key) {
  const add = state.add;
  if (!add || add.answered) return;
  const i = add.picked.indexOf(key);
  if (i >= 0) add.picked.splice(i, 1);
  else add.picked.push(key);
  renderAddition();
}

function submitAddition() {
  const add = state.add;
  if (!add || add.answered || add.picked.length === 0) return;
  add.answered = true;
  add.total += 1;
  add.wasCorrect = sameSet(add.picked, add.scenario.correct);
  if (add.wasCorrect) add.correctCount += 1;
  renderAddition();
}

/* ---------- 中药考察 ---------- */
function shuffleArr(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
  }
  return arr;
}

function openHerbExam() {
  state.herbExamMode = 'home';
  state.herbExamQuiz = null;
  state.herbExamQuery = '';
  renderHerbExam();
  showScreen('herbexam');
}

function renderHerbExam() {
  const box = $('herbexam-content');
  if (!box) return;
  box.innerHTML = '';
  const bar = document.createElement('div');
  bar.className = 'he-toolbar';
  const tabs = [
    ['home', '总览 · 引经表'],
    ['study', '常用中药速览'],
    ['view', '看药物'],
    ['nature', '性味归经测试'],
    ['guide', '引经报使测试'],
    ['paozhi', '炮制辨别测试'],
    ['identify', '识药 · 图片识别'],
  ];
  tabs.forEach((pair) => {
    const mode = pair[0], label = pair[1];
    const b = document.createElement('button');
    b.className = 'he-tab' + (state.herbExamMode === mode ? ' active' : '');
    b.textContent = label;
    b.addEventListener('click', () => {
      state.herbExamMode = mode;
      if (mode === 'nature' || mode === 'guide' || mode === 'paozhi') startHerbQuiz(mode);
      else renderHerbExam();
    });
    bar.appendChild(b);
  });
  box.appendChild(bar);

  if (state.herbExamMode === 'home') renderHerbExamHome(box);
  else if (state.herbExamMode === 'study') renderHerbStudy(box);
  else if (state.herbExamMode === 'view') renderHerbView(box);
  else if (state.herbExamMode === 'identify') renderHerbIdentify(box);
  else renderHerbQuiz(box);
}

function renderHerbExamHome(box) {
  const p = document.createElement('p');
  p.className = 'he-intro';
  p.textContent = '中药考察：可查常用中药的性味、归经与功效，也可做「性味归经」「引经报使」「炮制辨别」小测。共收录中药 ' + Object.keys(HERBS).length + ' 味。';
  box.appendChild(p);

  const t = document.createElement('h3');
  t.style.cssText = 'font-size:18px;font-weight:normal;color:var(--accent-deep);margin:10px 0;letter-spacing:2px;';
  t.textContent = '引经报使 · 速查';
  box.appendChild(t);

  const wrap = document.createElement('div');
  wrap.className = 'he-table';
  let html = '<table><thead><tr><th>药物</th><th>引经 / 归经</th><th>说明</th></tr></thead><tbody>';
  GUIDE_HERBS.forEach((g) => {
    const h = HERBS[g.herb];
    html += '<tr><td>' + h.name + '</td><td>' + g.jing + '</td><td>' + escapeHtml(g.note) + '</td></tr>';
  });
  html += '</tbody></table>';
  wrap.innerHTML = html;
  box.appendChild(wrap);

  const tip = document.createElement('p');
  tip.className = 'he-intro';
  tip.style.marginTop = '12px';
  tip.textContent = '引经报使：某些药物能引导方中其他药物直达病所或某一经脉，如柴胡入少阳、白芷入阳明、羌活入太阳等。以上为传统「引经报使」通行说法，不同医家略有出入，仅供学习参考。';
  box.appendChild(tip);

  const pTip = document.createElement('p');
  pTip.className = 'he-intro';
  pTip.style.marginTop = '12px';
  pTip.textContent = '炮制：中药经蒸、炒、炙、煅等炮制后，药性与功效常会改变，如生地黄蒸制为熟地黄（生凉熟补）、生大黄酒制为酒大黄（泻下力缓）、生首乌制首乌（生泻熟补）。可点「炮制辨别测试」练习。';
  box.appendChild(pTip);
}

function renderHerbIdentify(box) {
  const intro = document.createElement('p');
  intro.className = 'he-intro';
  intro.textContent = '识药：看图识别中药饮片。本页 19 张图片均为纯药材实拍图，已逐张人工核对，不含包装、品牌标识或广告文字，仅供学习参考。点击图片下方的药名按钮作答，答后无论对错，都会显示该药特点、功效与炮制说明。';
  box.appendChild(intro);

  const imgs = [
    { file: '麻黄.jpg', name: '麻黄', explain: '麻黄：发汗解表、宣肺平喘、利水消肿。生麻黄发汗力强；蜜炙麻黄（蜜麻黄）发汗力缓，偏于止咳平喘。' },
    { file: '桂枝.jpg', name: '桂枝', explain: '桂枝：解肌发表、温通经脉、助阳化气，为发汗解肌要药；炙桂药力较温和。' },
    { file: '甘草.jpg', name: '甘草', explain: '甘草：生甘草清热解毒、调和诸药；蜜炙为炙甘草，补中益气、缓急止痛，偏于补脾。' },
    { file: '大黄.jpg', name: '大黄', explain: '大黄：生大黄泻下攻积、清热泻火；酒大黄泻下力缓，善清上焦火热。' },
    { file: '熟地.jpg', name: '熟地黄', explain: '熟地黄：补血滋阴、益精填髓，为补血要药。由生地黄经蒸制而成，药性由寒转温，功效由清热凉血转为补血滋阴。' },
    { file: '首乌.jpg', name: '何首乌', explain: '何首乌（图示为制首乌）：生首乌解毒、截疟、通便；制首乌补肝肾、益精血、乌须发、强筋骨。' },
    { file: '当归.jpg', name: '当归', explain: '当归：补血活血、调经止痛，为妇科要药。酒当归偏活血通经，土炒当归偏补血润燥。' },
    { file: '白芍.jpg', name: '白芍', explain: '白芍：养血敛阴、柔肝止痛、敛阴止汗。炒白芍偏柔肝止痛，炭白芍偏收敛止血。' },
    { file: '白术.jpg', name: '白术', explain: '白术：健脾益气、燥湿利水、健脾固表。炒白术健脾燥湿力强，麸炒白术药力缓和。' },
    { file: '黄芪.jpg', name: '黄芪', explain: '黄芪：补气升阳、固表止汗、利水消肿、托疮毒、生肌。炙黄芪补气力强，生黄芪偏于利水消肿。' },
    { file: '薄荷.jpg', name: '薄荷', explain: '薄荷：疏散风热、清利头目、利咽透疹、解毒。薄荷后下，久煎易挥发而失效。' },
    { file: '桑叶.jpg', name: '桑叶', explain: '桑叶：疏散风热、清肺润燥、明目、凉血。桑叶入肺经，善治风热感冒、肺热干咳。' },
    { file: '菊花.jpg', name: '菊花', explain: '菊花：疏散风热、平肝明目、清热解毒。菊花入肝经，善治肝阳上亢之头痛目赤。' },
    { file: '黄连.jpg', name: '黄连', explain: '黄连：清热燥湿、泻火解毒，为清热苦寒要药；姜黄连善止呕，吴茱萸黄连善止泻。' },
    { file: '黄芩.jpg', name: '黄芩', explain: '黄芩：清热燥湿、泻火解毒、清肺、凉血止血；尤善清肺胃之火。' },
    { file: '枸杞.jpg', name: '枸杞子', explain: '枸杞子：滋补肝肾、益精明目，性质平和，可久服滋补。' },
    { file: '生地黄.jpg', name: '生地黄', explain: '生地黄：清热凉血、养阴生津。蒸制为熟地黄后，转而补血滋阴、益精填髓。' },
    { file: '大枣.jpg', name: '大枣', explain: '大枣：补中益气、养血安神、缓和药性。多用于调和药方，又可作甜味药食。' },
    { file: '赤芍.jpg', name: '赤芍', explain: '赤芍：清热凉血、散瘀止痛。白芍偏养血敛阴，赤芍偏清热凉血、活血祛瘀。' },
  ];

  const allNames = imgs.map((it) => it.name);
  const usedSets = new Set();

  imgs.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'herb-identify-card';
    const img = document.createElement('img');
    img.src = 'images/herbs/' + item.file;
    img.alt = '中药饮片';
    img.className = 'herb-identify-img';
    card.appendChild(img);
    const label = document.createElement('div');
    label.className = 'herb-identify-label';
    label.textContent = '这是哪味药？';
    card.appendChild(label);

    // 6 个选项：正确答案随机位置 + 5 个随机其他药名（避免不同卡片选项顺序与内容重复）
    const others = allNames.filter((n) => n !== item.name);
    // 洗牌干扰项，再取 5 个
    for (let i = others.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [others[i], others[j]] = [others[j], others[i]];
    }
    const distractors = others.slice(0, 5);
    const opts = distractors.slice();
    // 将正确答案随机插入到 6 个位置中
    const insertAt = Math.floor(Math.random() * 6);
    opts.splice(insertAt, 0, item.name);

    // 若本次渲染已有卡片的选项集合完全相同，重新抽取该卡片的选项
    let tried = 0;
    while (usedSets.has(opts.slice().sort().join(',')) && tried < 20) {
      const sh = distractors.slice();
      for (let i = sh.length - 1; i > 0; i--) {
        const jj = Math.floor(Math.random() * (i + 1));
        [sh[i], sh[jj]] = [sh[jj], sh[i]];
      }
      const o2 = sh.slice(0, 5);
      const p2 = Math.floor(Math.random() * 6);
      o2.splice(p2, 0, item.name);
      opts.length = 0;
      opts.push(...o2);
      tried++;
    }
    usedSets.add(opts.slice().sort().join(','));

    const btns = document.createElement('div');
    btns.className = 'herb-identify-btns';
    opts.forEach((n) => {
      const b = document.createElement('button');
      b.className = 'mn-opt';
      b.textContent = n;
      b.addEventListener('click', () => {
        const correct = n === item.name;
        label.textContent = correct ? '✓ 答对了：' + item.name : '✗ 正确答案：' + item.name;
        label.className = 'herb-identify-label ' + (correct ? 'correct' : 'wrong');
        const note = document.createElement('div');
        note.className = 'mn-quiz-note';
        note.textContent = item.explain;
        card.appendChild(note);
        btns.querySelectorAll('button').forEach((bb) => { bb.disabled = true; });
      });
      btns.appendChild(b);
    });
    card.appendChild(btns);
    box.appendChild(card);
  });
}

// 药物搜索：支持按药名、拼音、性味、归经、功效查找。
// 多个词用空格/逗号分隔，需全部命中（如「清热 肺」表示要同时含清热、归肺）。
function herbExamHaystack(h, k) {
  return [h.name || '', k || '', h.nature || '', h.meridian || '', h.effect || ''].join(' ');
}

function herbExamMatch(h, k, query) {
  const q = (query || '').trim().toLowerCase();
  if (!q) return true;
  const hay = herbExamHaystack(h, k).toLowerCase();
  const terms = q.split(/[\s,，、]+/).filter(Boolean);
  return terms.every((t) => hay.indexOf(t) >= 0);
}

// 构建搜索框（输入框 + 清空 + 结果计数），返回句柄供列表重渲染使用
function buildHerbSearch(box, onChange) {
  const wrap = document.createElement('div');
  wrap.className = 'he-search';
  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'he-search-input';
  input.placeholder = '搜索药名 / 拼音 / 性味 / 归经 / 功效，如：清热、肺、gancao';
  input.value = state.herbExamQuery || '';
  input.setAttribute('maxlength', '40');
  input.addEventListener('input', () => {
    state.herbExamQuery = input.value;
    onChange();
  });
  const clear = document.createElement('button');
  clear.type = 'button';
  clear.className = 'he-search-clear';
  clear.textContent = '清空';
  clear.addEventListener('click', () => {
    state.herbExamQuery = '';
    input.value = '';
    onChange();
    input.focus();
  });
  wrap.appendChild(input);
  wrap.appendChild(clear);
  box.appendChild(wrap);
  const count = document.createElement('span');
  count.className = 'he-count';
  box.appendChild(count);
  return { input, count, wrap };
}

function herbExamCountText(keys, total, query) {
  return query ? '找到 ' + keys.length + ' 味药（共 ' + total + ' 味）' : '共 ' + total + ' 味药';
}

function emptyHerbTip(grid, text) {
  const p = document.createElement('p');
  p.className = 'empty-tip';
  p.textContent = text;
  grid.appendChild(p);
}

function renderHerbView(box) {
  const intro = document.createElement('p');
  intro.className = 'he-intro';
  intro.textContent = '看药物：查看常用中药药材的名称、性味归经与功效作用。可在下方搜索框按药名、拼音、性味、归经或功效查找。此处仅作资料展示，不进行图片识别测试。';
  box.appendChild(intro);
  const total = Object.keys(HERBS).length;
  const search = buildHerbSearch(box, () => renderHerbViewList(box, search));
  const grid = document.createElement('div');
  grid.className = 'herb-view-grid';
  box.appendChild(grid);
  renderHerbViewList(box, search, grid, total);
}

function renderHerbViewList(box, search, grid, total) {
  if (!grid) grid = box.querySelector('.herb-view-grid');
  if (!grid) return;
  const q = state.herbExamQuery || '';
  const keys = herbKeysSorted().filter((k) => herbExamMatch(HERBS[k], k, q));
  search.count.textContent = herbExamCountText(keys, total || Object.keys(HERBS).length, q);
  grid.innerHTML = '';
  if (!keys.length) {
    emptyHerbTip(grid, '没有找到符合条件的药物，换个关键字试试。');
    return;
  }
  keys.forEach((k) => {
    const h = HERBS[k];
    const card = document.createElement('div');
    card.className = 'herb-view-card';
    const imgFile = HERB_IMG[k];
    if (imgFile) {
      const imgWrap = document.createElement('div');
      imgWrap.className = 'herb-view-img-wrap';
      const hImg = document.createElement('img');
      hImg.className = 'herb-view-img';
      hImg.src = 'images/herbs/' + imgFile;
      hImg.alt = h.name;
      imgWrap.appendChild(hImg);
      card.appendChild(imgWrap);
    }
    const h4 = document.createElement('h4');
    h4.textContent = h.name + '（' + k + '）';
    card.appendChild(h4);
    const p1 = document.createElement('p');
    p1.innerHTML = '<b>性味：</b>' + escapeHtml(h.nature);
    card.appendChild(p1);
    const p2 = document.createElement('p');
    p2.innerHTML = '<b>归经：</b>' + escapeHtml(h.meridian) + '经';
    card.appendChild(p2);
    const p3 = document.createElement('p');
    p3.innerHTML = '<b>功效/作用：</b>' + escapeHtml(h.effect);
    card.appendChild(p3);
    const dose = herbDoseText(k);
    if (dose !== '—') {
      const p4 = document.createElement('p');
      p4.innerHTML = '<b>常用内服量：</b>' + dose;
      card.appendChild(p4);
    }
    grid.appendChild(card);
  });
}

function renderHerbStudy(box) {
  const intro = document.createElement('p');
  intro.className = 'he-intro';
  intro.textContent = '常用中药速览：按拼音首字母排序，可滚动查看。可在下方搜索框按药名、拼音、性味、归经或功效查找。';
  box.appendChild(intro);
  const total = Object.keys(HERBS).length;
  const search = buildHerbSearch(box, () => renderHerbStudyList(box, search));
  const grid = document.createElement('div');
  grid.className = 'he-herb-grid';
  box.appendChild(grid);
  renderHerbStudyList(box, search, grid, total);
}

function renderHerbStudyList(box, search, grid, total) {
  if (!grid) grid = box.querySelector('.he-herb-grid');
  if (!grid) return;
  const q = state.herbExamQuery || '';
  const keys = herbKeysSorted().filter((k) => herbExamMatch(HERBS[k], k, q));
  search.count.textContent = herbExamCountText(keys, total || Object.keys(HERBS).length, q);
  grid.innerHTML = '';
  if (!keys.length) {
    emptyHerbTip(grid, '没有找到符合条件的药物，换个关键字试试。');
    return;
  }
  keys.forEach((k) => {
    const h = HERBS[k];
    const card = document.createElement('div');
    card.className = 'he-herb-card';
    const h4 = document.createElement('h4');
    h4.textContent = h.name;
    card.appendChild(h4);
    const p1 = document.createElement('p');
    p1.innerHTML = '<b>性味：</b>' + escapeHtml(h.nature);
    card.appendChild(p1);
    const p2 = document.createElement('p');
    p2.innerHTML = '<b>归经：</b>' + escapeHtml(h.meridian) + '经';
    card.appendChild(p2);
    const p3 = document.createElement('p');
    p3.innerHTML = '<b>功效：</b>' + escapeHtml(h.effect);
    card.appendChild(p3);
    grid.appendChild(card);
  });
}

function herbAttr(h, field) {
  return field === 'meridian' ? h.meridian + '经' : h[field];
}

function makeNatureQuestion() {
  const keys = Object.keys(HERBS);
  const types = ['nature', 'meridian', 'effect', 'reverse'];
  const type = types[Math.floor(Math.random() * types.length)];
  const key = keys[Math.floor(Math.random() * keys.length)];
  const h = HERBS[key];
  if (type === 'reverse') {
    const opts = [h.name];
    let guard = 0;
    while (opts.length < 4 && guard < 2000) {
      guard += 1;
      const k = keys[Math.floor(Math.random() * keys.length)];
      if (opts.indexOf(HERBS[k].name) < 0) opts.push(HERBS[k].name);
    }
    shuffleArr(opts);
    return {
      mode: 'nature',
      q: '某药性味「' + h.nature + '」，归「' + h.meridian + '经」，功效为「' + h.effect + '」。这味药是？',
      options: opts,
      answer: opts.indexOf(h.name),
      explain: h.name + '：' + h.nature + '，归' + h.meridian + '经；' + h.effect + '。',
      answered: false, picked: null,
    };
  }
  const label = { nature: '性味', meridian: '归经', effect: '功效' }[type];
  const correct = herbAttr(h, type);
  const opts = [correct];
  let guard = 0;
  while (opts.length < 4 && guard < 2000) {
    guard += 1;
    const k = keys[Math.floor(Math.random() * keys.length)];
    const v = herbAttr(HERBS[k], type);
    if (opts.indexOf(v) < 0) opts.push(v);
  }
  shuffleArr(opts);
  return {
    mode: 'nature',
    q: '「' + h.name + '」的' + label + '是？',
    options: opts,
    answer: opts.indexOf(correct),
    explain: h.name + '：' + h.nature + '，归' + h.meridian + '经；' + h.effect + '。',
    answered: false, picked: null,
  };
}

function startHerbQuiz(mode) {
  if (mode === 'guide') {
    let q;
    let guard = 0;
    do { q = GUIDE_QUIZ[Math.floor(Math.random() * GUIDE_QUIZ.length)]; guard += 1; }
    while (state.herbExamQuiz && state.herbExamQuiz.q === q.q && GUIDE_QUIZ.length > 1 && guard < 20);
    state.herbExamQuiz = { mode: 'guide', q: q.q, options: q.options.slice(), answer: q.answer, explain: q.explain, answered: false, picked: null };
  } else if (mode === 'paozhi') {
    let q;
    let guard = 0;
    do { q = PAOZHI_QUIZ[Math.floor(Math.random() * PAOZHI_QUIZ.length)]; guard += 1; }
    while (state.herbExamQuiz && state.herbExamQuiz.q === q.q && PAOZHI_QUIZ.length > 1 && guard < 20);
    state.herbExamQuiz = { mode: 'paozhi', q: q.q, options: q.options.slice(), answer: q.answer, explain: q.explain, answered: false, picked: null };
  } else {
    state.herbExamQuiz = makeNatureQuestion();
  }
  state.herbExamMode = mode;
  renderHerbExam();
}

function renderHerbQuiz(box) {
  const q = state.herbExamQuiz;
  if (!q || q.mode !== state.herbExamMode) {
    startHerbQuiz(state.herbExamMode);
    return;
  }
  const wrap = document.createElement('div');
  wrap.className = 'mn-quiz';
  const h = document.createElement('h3');
  h.textContent = q.mode === 'guide' ? '引经报使小测' : (q.mode === 'paozhi' ? '炮制辨别小测' : '性味归经小测');
  wrap.appendChild(h);

  const qdiv = document.createElement('div');
  qdiv.className = 'q-comp';
  qdiv.textContent = q.q;
  wrap.appendChild(qdiv);

  const optList = document.createElement('div');
  optList.className = 'opt-list';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'mn-opt';
    if (q.answered) {
      if (i === q.answer) btn.classList.add('correct');
      else if (i === q.picked) btn.classList.add('wrong');
    }
    btn.textContent = opt;
    btn.addEventListener('click', () => answerHerbQuiz(i));
    optList.appendChild(btn);
  });
  wrap.appendChild(optList);

  const note = document.createElement('div');
  note.className = 'mn-quiz-note';
  if (!q.answered) note.textContent = '选一个答案。';
  else if (q.picked === q.answer) note.textContent = '✓ 答对了！' + q.explain;
  else note.textContent = '✗ 再想想。' + q.explain;
  wrap.appendChild(note);

  if (q.answered) {
    wrap.appendChild(createButton('下一题', 'menu-btn', () => startHerbQuiz(q.mode)));
  }
  box.appendChild(wrap);
}

function answerHerbQuiz(picked) {
  const q = state.herbExamQuiz;
  if (!q || q.answered) return;
  q.answered = true;
  q.picked = picked;
  renderHerbExam();
}

/* ---------- 针灸取穴 ---------- */
function openAcu() {
  state.acuMode = 'home';
  state.acuQuiz = null;
  renderAcu();
  showScreen('acu');
}

function renderAcu() {
  const box = $('acu-content');
  if (!box) return;
  box.innerHTML = '';
  const bar = document.createElement('div');
  bar.className = 'he-toolbar';
  const tabs = [
    ['home', '辨证取穴速查'],
    ['points', '常用穴位速览'],
    ['quiz', '取穴小测'],
  ];
  tabs.forEach((pair) => {
    const mode = pair[0], label = pair[1];
    const b = document.createElement('button');
    b.className = 'he-tab' + (state.acuMode === mode ? ' active' : '');
    b.textContent = label;
    b.addEventListener('click', () => {
      state.acuMode = mode;
      if (mode === 'quiz') startAcuQuiz();
      else renderAcu();
    });
    bar.appendChild(b);
  });
  box.appendChild(bar);

  if (state.acuMode === 'home') renderAcuHome(box);
  else if (state.acuMode === 'points') renderAcuPoints(box);
  else renderAcuQuiz(box);
}

function renderAcuHome(box) {
  const p = document.createElement('p');
  p.className = 'he-intro';
  p.textContent = '针灸取穴：按「经脉所过，主治所及」的规律，以近部取穴、远部取穴（循经取穴）、辨证取穴、随证配穴为原则。以下为常见病证的常用主穴与随证配穴，供学习参考。';
  box.appendChild(p);

  const rule = document.createElement('div');
  rule.className = 'library-block';
  rule.innerHTML = '<h3>取穴原则</h3><p>近部取穴：在病变局部或邻近部位取穴；远部取穴：循经取穴，如「肚腹三里留、腰背委中求、头项寻列缺、面口合谷收」；辨证取穴：按证型选穴；随证配穴：随兼症加减。特定穴（五输穴、原穴、络穴、背俞穴、募穴、八会穴、八脉交会穴等）是取穴配伍的重点。</p>';
  box.appendChild(rule);

  const wrap = document.createElement('div');
  wrap.className = 'he-table';
  let html = '<table><thead><tr><th>病证</th><th>常用主穴</th><th>随证配穴</th></tr></thead><tbody>';
  ACU_PRESCRIPTIONS.forEach((x) => {
    html += '<tr><td>' + escapeHtml(x.condition) + '</td><td>' + escapeHtml(x.points.join('、')) +
      '</td><td>' + escapeHtml(x.note || '') + '</td></tr>';
  });
  html += '</tbody></table>';
  wrap.innerHTML = html;
  box.appendChild(wrap);

  const tip = document.createElement('p');
  tip.className = 'he-intro';
  tip.style.marginTop = '12px';
  tip.textContent = '注意：本模块仅供学习记忆，不能替代专业诊疗。针刺、艾灸须由具备资质的专业人员操作；孕妇、有出血倾向者，以及头面颈项胸背等部位的针刺有严格禁忌和手法要求，请勿自行施针。';
  box.appendChild(tip);
}

function renderAcuPoints(box) {
  const p = document.createElement('p');
  p.className = 'he-count';
  p.textContent = '共 ' + ACU_POINTS.length + ' 个常用穴位，按经脉排列，可滚动查看。';
  box.appendChild(p);
  const grid = document.createElement('div');
  grid.className = 'he-herb-grid';
  ACU_POINTS.forEach((pt) => {
    const card = document.createElement('div');
    card.className = 'he-herb-card';
    const h4 = document.createElement('h4');
    h4.textContent = pt.name + '（' + pt.code + '）';
    card.appendChild(h4);
    const p1 = document.createElement('p');
    p1.innerHTML = '<b>经脉：</b>' + escapeHtml(pt.meridian);
    card.appendChild(p1);
    const p2 = document.createElement('p');
    p2.innerHTML = '<b>定位：</b>' + escapeHtml(pt.location);
    card.appendChild(p2);
    const p3 = document.createElement('p');
    p3.innerHTML = '<b>主治：</b>' + escapeHtml(pt.indications);
    card.appendChild(p3);
    if (pt.note) {
      const p4 = document.createElement('p');
      p4.innerHTML = '<b>备注：</b>' + escapeHtml(pt.note);
      card.appendChild(p4);
    }
    grid.appendChild(card);
  });
  box.appendChild(grid);
}

function acuPickOptions(correct, pool, n) {
  const opts = [correct];
  let guard = 0;
  while (opts.length < n && guard < 500) {
    guard += 1;
    const v = pool[Math.floor(Math.random() * pool.length)];
    if (opts.indexOf(v) < 0) opts.push(v);
  }
  shuffleArr(opts);
  return opts;
}

function makeAcuQuiz() {
  const type = ['condition', 'location', 'meridian'][Math.floor(Math.random() * 3)];
  if (type === 'condition') {
    const p = ACU_PRESCRIPTIONS[Math.floor(Math.random() * ACU_PRESCRIPTIONS.length)];
    const correct = p.points.join('、');
    const pool = ACU_PRESCRIPTIONS.map((x) => x.points.join('、')).filter((s) => s !== correct);
    const opts = acuPickOptions(correct, pool, 4);
    return {
      type, q: '治疗「' + p.condition + '」，以下哪组是常用的主穴？',
      options: opts, answer: opts.indexOf(correct),
      explain: p.condition + '常取 ' + correct + '。' + (p.note ? ' ' + p.note : ''),
      answered: false, picked: null,
    };
  }
  const p = ACU_POINTS[Math.floor(Math.random() * ACU_POINTS.length)];
  if (type === 'location') {
    const opts = acuPickOptions(p.location, ACU_POINTS.map((x) => x.location), 4);
    return {
      type, q: '穴位「' + p.name + '」（' + p.code + '）的定位是？',
      options: opts, answer: opts.indexOf(p.location),
      explain: p.name + '：' + p.location + '。' + (p.note ? ' ' + p.note : ''),
      answered: false, picked: null,
    };
  }
  const meridians = [];
  ACU_POINTS.forEach((x) => { if (meridians.indexOf(x.meridian) < 0) meridians.push(x.meridian); });
  const opts = acuPickOptions(p.meridian, meridians, 4);
  return {
    type, q: '穴位「' + p.name + '」属于哪条经脉？',
    options: opts, answer: opts.indexOf(p.meridian),
    explain: p.name + '（' + p.code + '）属' + p.meridian + '，主治：' + p.indications + '。',
    answered: false, picked: null,
  };
}

function startAcuQuiz() {
  state.acuQuiz = makeAcuQuiz();
  state.acuMode = 'quiz';
  renderAcu();
}

function renderAcuQuiz(box) {
  const q = state.acuQuiz;
  if (!q) { startAcuQuiz(); return; }
  const wrap = document.createElement('div');
  wrap.className = 'mn-quiz';
  const h = document.createElement('h3');
  h.textContent = '针灸取穴小测';
  wrap.appendChild(h);

  const qdiv = document.createElement('div');
  qdiv.className = 'q-comp';
  qdiv.textContent = q.q;
  wrap.appendChild(qdiv);

  const optList = document.createElement('div');
  optList.className = 'opt-list';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'mn-opt';
    if (q.answered) {
      if (i === q.answer) btn.classList.add('correct');
      else if (i === q.picked) btn.classList.add('wrong');
    }
    btn.textContent = opt;
    btn.addEventListener('click', () => answerAcuQuiz(i));
    optList.appendChild(btn);
  });
  wrap.appendChild(optList);

  const note = document.createElement('div');
  note.className = 'mn-quiz-note';
  if (!q.answered) note.textContent = '选一个答案。';
  else if (q.picked === q.answer) note.textContent = '✓ 答对了！' + q.explain;
  else note.textContent = '✗ 再想想。' + q.explain;
  wrap.appendChild(note);

  if (q.answered) {
    wrap.appendChild(createButton('下一题', 'menu-btn', startAcuQuiz));
  }
  box.appendChild(wrap);
}

function answerAcuQuiz(picked) {
  const q = state.acuQuiz;
  if (!q || q.answered) return;
  q.answered = true;
  q.picked = picked;
  renderAcu();
}

/* ---------- 问诊与针灸实践 ---------- */
function openPractice() {
  state.practiceMode = 'ask';
  state.consultReport = null;
  state.acuScenario = null;
  state.acuScenarioPoint = '';
  state.acuScenarioTech = '';
  state.acuScenarioAnswered = false;
  state.acuFreeFeedback = '';
  resetAcuManipState();
  renderPractice();
  showScreen('practice');
}

function renderPractice() {
  // 重绘前先停掉上一帧行针场景的动画帧与指针监听
  if (typeof acuManipDispose === 'function') { acuManipDispose(); acuManipDispose = null; }
  const box = $('practice-content');
  if (!box) return;
  box.innerHTML = '';
  const bar = document.createElement('div');
  bar.className = 'he-toolbar';
  const tabs = [
    ['ask', '问诊实践'],
    ['acu', '针灸实践'],
  ];
  tabs.forEach((pair) => {
    const mode = pair[0], label = pair[1];
    const b = document.createElement('button');
    b.className = 'he-tab' + (state.practiceMode === mode ? ' active' : '');
    b.textContent = label;
    b.addEventListener('click', () => {
      state.practiceMode = mode;
      renderPractice();
    });
    bar.appendChild(b);
  });
  box.appendChild(bar);

  if (state.practiceMode === 'ask') renderPracticeAsk(box);
  else renderPracticeAcu(box);
}

/* ---------- 问诊实践 ---------- */
function consultCase() {
  return CASES[state.consultCaseIndex] || CASES[0];
}

function consultCoveredIds() {
  if (!state.consultCovered) state.consultCovered = [];
  return state.consultCovered;
}

// 玩家的一句话命中了哪些专业问诊方面
function consultCategoryHits(text) {
  const hit = [];
  CONSULT_CHECKLIST.forEach((c) => {
    if (c.keys.some((k) => text.indexOf(k) >= 0)) hit.push(c.id);
  });
  return hit;
}

function renderPracticeAsk(box) {
  // 病例选择
  const caseSel = document.createElement('div');
  caseSel.className = 'practice-case-sel';
  const label = document.createElement('span');
  label.className = 'practice-label';
  label.textContent = '选择病例：';
  caseSel.appendChild(label);
  const sel = document.createElement('select');
  sel.className = 'practice-select';
  CASES.forEach((c, i) => {
    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = '第 ' + (i + 1) + ' 案 · ' + c.patient.name + '（' + c.patient.age + '岁·' + (c.patient.gender === '男' ? '男' : '女') + '）';
    if (i === state.consultCaseIndex) opt.selected = true;
    sel.appendChild(opt);
  });
  sel.addEventListener('change', () => {
    state.consultCaseIndex = parseInt(sel.value, 10);
    state.consultCovered = [];
    state.consultChat = [];
    state.consultReport = null;
    renderPractice();
  });
  caseSel.appendChild(sel);
  box.appendChild(caseSel);

  const intro = document.createElement('p');
  intro.className = 'he-intro';
  intro.textContent = '问诊实践：按专业问诊的常规项目向患者提问，系统会根据你问到的内容打分，结束后会列出你**没问到的方面**。建议按《十问歌》顺序系统询问。';
  box.appendChild(intro);

  const covered = consultCoveredIds();
  const progress = document.createElement('div');
  progress.className = 'practice-progress';
  progress.textContent = '已问到 ' + covered.length + ' / ' + CONSULT_CHECKLIST.length + ' 个方面';
  box.appendChild(progress);

  if (state.consultChat.length === 0) {
    state.consultChat.push({ who: 'patient', text: '大夫，您给看看吧，我这两天有点不舒服。' });
  }
  const chatBody = document.createElement('div');
  chatBody.className = 'ask-chat';
  state.consultChat.forEach((m) => {
    const wrap = document.createElement('div');
    wrap.className = 'ask-msg ' + (m.who === 'me' ? 'me' : 'patient');
    const who = document.createElement('span');
    who.className = 'ask-who';
    who.textContent = m.who === 'me' ? '我问' : '患者';
    const txt = document.createElement('span');
    txt.className = 'ask-text';
    txt.textContent = m.text;
    wrap.appendChild(who);
    wrap.appendChild(txt);
    chatBody.appendChild(wrap);
  });
  chatBody.scrollTop = chatBody.scrollHeight;
  box.appendChild(chatBody);

  const row = document.createElement('div');
  row.className = 'ask-input-row';
  const input = document.createElement('input');
  input.type = 'text';
  input.id = 'practice-ask-input';
  input.placeholder = '想问患者什么，直接打字……';
  input.setAttribute('maxlength', '80');
  const send = createButton('问', 'ask-send', sendPracticeAsk);
  row.appendChild(input);
  row.appendChild(send);
  box.appendChild(row);

  const guide = document.createElement('div');
  guide.className = 'ask-guide';
  const gt = document.createElement('span');
  gt.className = 'guide-title';
  gt.textContent = '问诊提示（点击填入）：';
  guide.appendChild(gt);
  ASK_GUIDE.forEach((g) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'guide-chip';
    chip.textContent = g;
    chip.addEventListener('click', () => {
      const inp = $('practice-ask-input');
      if (inp) { inp.value = g; inp.focus(); }
    });
    guide.appendChild(chip);
  });
  box.appendChild(guide);

  const endRow = document.createElement('div');
  endRow.className = 'practice-actions';
  endRow.appendChild(createButton('结束问诊并评分', 'menu-btn primary', endConsult));
  if (state.consultReport) {
    endRow.appendChild(createButton('重新问诊', 'menu-btn', resetConsult));
  }
  box.appendChild(endRow);

  if (state.consultReport) renderConsultReport(box);
}

function sendPracticeAsk() {
  const input = $('practice-ask-input');
  if (!input) return;
  const text = (input.value || '').trim();
  if (!text) { toast('先写点什么再问吧。'); return; }
  state.consultChat.push({ who: 'me', text: text });
  input.value = '';

  const c = consultCase();
  // 服药/用药问题优先截获：避免因 “吃/饭/食” 命中 diet 话题，把吃药回答成吃饭
  const medReply = answerMedication(text);
  if (medReply) {
    state.consultChat.push({ who: 'patient', text: medReply });
    renderPractice();
    const ni = $('practice-ask-input');
    if (ni) ni.focus();
    return;
  }
  // 记录覆盖的问诊方面
  consultCategoryHits(text).forEach((id) => {
    const covered = consultCoveredIds();
    if (covered.indexOf(id) < 0) covered.push(id);
  });

  // 患者按病例真实情况回答（复用问诊匹配逻辑）
  const match = matchAsk(text, c);
  let reply = '';
  if (match) {
    reply = match.item.a;
  } else {
    const counter = patientCounterReply(text);
    if (counter) reply = counter;
    else if (activeGroups(text).length === 0) {
      reply = doctorExplainTerm(text) || '您这个问题，我一时说不上来，还是问问我身上哪儿不舒服吧。';
    } else {
      reply = topicReply(text, c);
    }
  }
  state.consultChat.push({ who: 'patient', text: reply });
  renderPractice();
  const ni = $('practice-ask-input');
  if (ni) ni.focus();
}

function endConsult() {
  const covered = consultCoveredIds();
  const total = CONSULT_CHECKLIST.length;
  const missed = CONSULT_CHECKLIST.filter((c) => covered.indexOf(c.id) < 0);
  const score = total ? Math.round((covered.length / total) * 100) : 0;
  let grade = '';
  if (score >= 90) grade = '问诊全面，条理清晰。';
  else if (score >= 75) grade = '基本覆盖主要方面，仍有遗漏。';
  else if (score >= 60) grade = '覆盖了部分方面，遗漏较多。';
  else grade = '问诊不够系统，遗漏较多。';
  state.consultReport = { score, grade, covered, missed };
  renderPractice();
}

function resetConsult() {
  state.consultCovered = [];
  state.consultChat = [];
  state.consultReport = null;
  renderPractice();
}

function renderConsultReport(box) {
  const r = state.consultReport;
  if (!r) return;
  const wrap = document.createElement('div');
  wrap.className = 'practice-report';
  const h = document.createElement('h3');
  h.textContent = '问诊评分';
  wrap.appendChild(h);
  const scoreLine = document.createElement('p');
  scoreLine.className = 'practice-score';
  scoreLine.textContent = '得分：' + r.score + ' / 100 —— ' + r.grade;
  wrap.appendChild(scoreLine);
  const cov = document.createElement('p');
  cov.className = 'he-intro';
  const covLabels = r.covered.map((id) => {
    const c = CONSULT_CHECKLIST.find((x) => x.id === id);
    return c ? c.label : id;
  });
  cov.textContent = '已问到 ' + r.covered.length + ' 个方面：' + (covLabels.length ? covLabels.join('、') : '无');
  wrap.appendChild(cov);
  const missH = document.createElement('h4');
  missH.textContent = '未问到的方面（建议补充）';
  wrap.appendChild(missH);
  if (!r.missed.length) {
    const p = document.createElement('p');
    p.className = 'he-intro';
    p.textContent = '所有方面均已问到，问诊很全面。';
    wrap.appendChild(p);
  } else {
    const ul = document.createElement('ul');
    r.missed.forEach((c) => {
      const li = document.createElement('li');
      li.innerHTML = '<b>' + escapeHtml(c.label) + '：</b>' + escapeHtml(c.hint);
      ul.appendChild(li);
    });
    wrap.appendChild(ul);
  }
  box.appendChild(wrap);
}

/* ---------- 针灸实践 ---------- */
function renderPracticeAcu(box) {
  const bar2 = document.createElement('div');
  bar2.className = 'he-toolbar';
  const sub = [
    ['free', '自由练习'],
    ['scenario', '情境练习'],
  ];
  sub.forEach((pair) => {
    const mode = pair[0], label = pair[1];
    const b = document.createElement('button');
    b.className = 'he-tab' + (state.acuPracticeMode === mode ? ' active' : '');
    b.textContent = label;
    b.addEventListener('click', () => {
      state.acuPracticeMode = mode;
      state.acuScenario = null;
      state.acuScenarioPoint = '';
      state.acuScenarioTech = '';
      state.acuScenarioAnswered = false;
      state.acuFreeFeedback = '';
      renderPractice();
    });
    bar2.appendChild(b);
  });
  box.appendChild(bar2);

  const intro = document.createElement('p');
  intro.className = 'he-intro';
  intro.textContent = '针灸实践：选择穴位，手动施针并运用补泻手法。本模块仅供学习，真人针刺须由具备资质的专业人员操作，请勿自行施针。';
  box.appendChild(intro);

  if (state.acuPracticeMode === 'free') renderAcuFree(box);
  else renderAcuScenario(box);
}

function makePracticeLabel(text) {
  const s = document.createElement('span');
  s.className = 'practice-label';
  s.textContent = text;
  return s;
}

function renderAcuFree(box) {
  // 穴位搜索
  const searchWrap = document.createElement('div');
  searchWrap.className = 'he-search';
  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'he-search-input';
  input.placeholder = '搜索穴位（名称/代码/经脉/主治）';
  input.setAttribute('maxlength', '40');
  const clear = document.createElement('button');
  clear.type = 'button';
  clear.className = 'he-search-clear';
  clear.textContent = '清空';
  searchWrap.appendChild(input);
  searchWrap.appendChild(clear);
  box.appendChild(searchWrap);
  const searchCount = document.createElement('span');
  searchCount.className = 'he-count';
  box.appendChild(searchCount);

  const listBox = document.createElement('div');
  listBox.className = 'practice-point-list';
  box.appendChild(listBox);

  function paint() {
    const q = input.value.trim().toLowerCase();
    const points = ACU_POINTS.filter((p) => {
      if (!q) return true;
      return [p.name, p.code, p.meridian, p.indications, p.location].join(' ').toLowerCase().indexOf(q) >= 0;
    });
    listBox.innerHTML = '';
    if (!points.length) {
      const p = document.createElement('p');
      p.className = 'empty-tip';
      p.textContent = '没有找到该穴位。';
      listBox.appendChild(p);
      searchCount.textContent = '（共 ' + ACU_POINTS.length + ' 个穴位，未匹配）';
      return;
    }
    points.forEach((pt) => {
      const b = document.createElement('button');
      b.className = 'practice-point-btn' + (state.acuSelPoint === pt.name ? ' active' : '');
      b.textContent = pt.name + '（' + pt.code + '）';
      b.addEventListener('click', () => {
        state.acuSelPoint = pt.name;
        resetAcuManipState();
        renderPractice();
      });
      listBox.appendChild(b);
    });
    searchCount.textContent = q ? ('找到 ' + points.length + ' 个穴位（共 ' + ACU_POINTS.length + ' 个）') : ('共 ' + ACU_POINTS.length + ' 个穴位，请从上方搜索选择');
  }
  input.addEventListener('input', paint);
  clear.addEventListener('click', () => { input.value = ''; paint(); });
  paint();

  if (!state.acuSelPoint) {
    const tip = document.createElement('p');
    tip.className = 'he-intro';
    tip.textContent = '请从上方列表中选择一个穴位开始练习。';
    box.appendChild(tip);
    return;
  }
  const pt = ACU_POINTS.find((p) => p.name === state.acuSelPoint);
  if (!pt) return;

  const detail = document.createElement('div');
  detail.className = 'library-block';
  detail.innerHTML = '<h3>' + escapeHtml(pt.name) + '（' + escapeHtml(pt.code) + '）</h3>' +
    '<p><b>经脉：</b>' + escapeHtml(pt.meridian) + '</p>' +
    '<p><b>定位：</b>' + escapeHtml(pt.location) + '</p>' +
    '<p><b>主治：</b>' + escapeHtml(pt.indications) + '</p>' +
    (pt.note ? '<p><b>备注：</b>' + escapeHtml(pt.note) + '</p>' : '');
  box.appendChild(detail);

  // 手法选择
  const techWrap = document.createElement('div');
  techWrap.className = 'practice-tech-wrap';
  techWrap.appendChild(makePracticeLabel('选择手法：'));
  const techBtns = document.createElement('div');
  techBtns.className = 'practice-tech-btns';
  Object.keys(ACU_TECHNIQUES).forEach((k) => {
    const b = document.createElement('button');
    b.className = 'practice-tech-btn' + (state.acuTech === k ? ' active' : '');
    b.textContent = ACU_TECHNIQUES[k].name;
    b.addEventListener('click', () => {
      state.acuTech = k;
      resetAcuManipState();
      renderPractice();
    });
    techBtns.appendChild(b);
  });
  techWrap.appendChild(techBtns);
  box.appendChild(techWrap);

  // 深度选择
  const depthWrap = document.createElement('div');
  depthWrap.className = 'practice-tech-wrap';
  depthWrap.appendChild(makePracticeLabel('进针深度：'));
  const depthBtns = document.createElement('div');
  depthBtns.className = 'practice-tech-btns';
  Object.keys(ACU_DEPTH).forEach((k) => {
    const b = document.createElement('button');
    b.className = 'practice-tech-btn' + (state.acuDepth === k ? ' active' : '');
    b.textContent = ACU_DEPTH[k].name;
    b.addEventListener('click', () => {
      state.acuDepth = k;
      resetAcuManipState();
      renderPractice();
    });
    depthBtns.appendChild(b);
  });
  depthWrap.appendChild(depthBtns);
  box.appendChild(depthWrap);

  box.appendChild(createButton('施针', 'menu-btn primary', doAcuFree));

  // 手动行针：选择行针手法后进入可操控的针灸针动画
  const manipWrap = document.createElement('div');
  manipWrap.className = 'practice-tech-wrap';
  manipWrap.appendChild(makePracticeLabel('手动行针（选一种手法，亲自操控针灸针）：'));
  const manipBtns = document.createElement('div');
  manipBtns.className = 'practice-tech-btns';
  Object.keys(ACU_MANIP_RULES).forEach((k) => {
    const b = document.createElement('button');
    b.className = 'practice-tech-btn' + (state.acuManip === k ? ' active' : '');
    b.textContent = ACU_MANIP_RULES[k].name;
    b.addEventListener('click', () => {
      state.acuManip = k;
      resetAcuManipState();
      renderPractice();
    });
    manipBtns.appendChild(b);
  });
  manipWrap.appendChild(manipBtns);
  box.appendChild(manipWrap);

  if (state.acuManip && ACU_MANIP_RULES[state.acuManip]) {
    renderAcuManipStage(box, pt, ACU_MANIP_RULES[state.acuManip]);
  } else {
    const tip = document.createElement('p');
    tip.className = 'he-intro';
    tip.textContent = '选一种行针手法后会出现动画操作台：先按住针柄或画面任意处向下拖动进针，再按手法左右捻转、上下提插或左右迎随（手机同样可拖），松手后系统记录你的操作，最后点「完成行针」查看判定。';
    box.appendChild(tip);
  }

  if (state.acuFreeFeedback) {
    const fb = document.createElement('div');
    fb.className = 'practice-feedback';
    fb.innerHTML = state.acuFreeFeedback;
    box.appendChild(fb);
  }
}

function doAcuFree() {
  const pt = ACU_POINTS.find((p) => p.name === state.acuSelPoint);
  if (!pt) { toast('请先选择一个穴位。'); return; }
  const tech = ACU_TECHNIQUES[state.acuTech] || ACU_TECHNIQUES.bu;
  const depth = ACU_DEPTH[state.acuDepth] || ACU_DEPTH.medium;
  const lines = [];
  lines.push('<h3>施针反馈 · ' + escapeHtml(pt.name) + '（' + escapeHtml(pt.code) + '）</h3>');
  lines.push('<p><b>手法：</b>' + escapeHtml(tech.name) + '。' + escapeHtml(tech.summary) + '</p>');
  lines.push('<p><b>进针深度：</b>' + escapeHtml(depth.name) + '。' + escapeHtml(depth.note) + '</p>');

  const warn = [];
  const note = pt.note || '';
  if (/孕妇|禁用|慎用/.test(note)) warn.push('该穴有禁忌提示（' + escapeHtml(note) + '），临床须严格注意。');
  if (/深部|延髓|严格/.test(note)) warn.push('该穴部位特殊，针刺方向与深度须严格掌握。');
  if (state.acuDepth === 'deep' && /头|颈|胸|背|腹|募|俞/.test(pt.location)) {
    warn.push('此处靠近重要部位，不宜深刺，建议浅刺或中刺。');
  }
  if (warn.length) lines.push('<p class="practice-warn"><b>注意：</b>' + warn.join(' ') + '</p>');
  lines.push('<p class="practice-note">本反馈仅用于学习补泻手法与取穴常识，不能替代专业诊疗；真人针刺须由具备资质的医师操作。</p>');
  state.acuFreeFeedback = lines.join('');
  renderPractice();
}

function resetAcuManipState() {
  state.acuManipDir = '';
  state.acuManipStrength = '';
  state.acuManipSpeed = '';
  state.acuManipLift = '';
  state.acuManipFeedback = '';
  state.acuManipPhase = 'insert';
}

/* ---------- 针灸实践 · 行针动画（玩家操控针灸针） ---------- */
let acuManipDispose = null;

const ACU_SCENE = {
  w: 360, h: 320,
  cx: 180,
  skinY: 200,
  restY: 178,
  depths: { shallow: 24, medium: 44, deep: 62 },
};

// 捻转：由玩家一次拖动的统计量判定 方向 / 轻重 / 快慢
function acuManipClassifyNian(m) {
  if (!m || m.peakDeg < 8) return null;
  const dir = m.posDist >= m.negDist ? '顺时针' : '逆时针';
  const strength = m.peakDeg >= 26 ? '重' : '轻';
  const speed = m.peakRate >= 140 ? '快' : '慢';
  return { dir: dir, strength: strength, speed: speed, peakDeg: m.peakDeg, peakRate: m.peakRate };
}

// 提插：一次拖动里向下（插）与向上（提）的平均速度比较，较快的一方为“重”
function acuManipClassifyTishen(m) {
  if (!m || m.downDist < 6 || m.upDist < 6 || m.downMs <= 0 || m.upMs <= 0) return null;
  const downSpeed = m.downDist / Math.max(m.downMs, 16);
  const upSpeed = m.upDist / Math.max(m.upMs, 16);
  let lift;
  if (Math.abs(downSpeed - upSpeed) / Math.max(downSpeed, upSpeed) < 0.08) {
    lift = m.downDist >= m.upDist ? '重插轻提' : '轻插重提';
  } else {
    lift = downSpeed > upSpeed ? '重插轻提' : '轻插重提';
  }
  return { lift: lift, downSpeed: downSpeed, upSpeed: upSpeed, downDist: m.downDist, upDist: m.upDist };
}

// 迎随：向右牵为顺经，向左牵为逆经
function acuManipClassifyYingsui(dx) {
  if (Math.abs(dx) < 8) return null;
  return { dir: dx > 0 ? '顺经' : '逆经', dx: dx };
}

function acuManipSvgMarkup(pt, rule, depthKey, targetDepth) {
  const S = ACU_SCENE;
  const depthName = (ACU_DEPTH[depthKey] || ACU_DEPTH.medium).name;
  const guideY = S.skinY + targetDepth;
  const isYing = rule.name === '迎随';
  const coilLines = [-124, -117, -110, -103, -96].map((y) =>
    '<line x1="-7" y1="' + y + '" x2="5" y2="' + (y - 5) + '" stroke="#7a5518" stroke-width="1" opacity="0.55"/>'
  ).join('');
  let techGuide = '';
  if (rule.name === '捻转') {
    techGuide = '<g class="acu-tech-guide"><text x="14" y="30" font-size="11" fill="#8a6a3a">← 逆时针（向左拖）</text><text x="346" y="30" text-anchor="end" font-size="11" fill="#8a6a3a">顺时针（向右拖）→</text></g>';
  } else if (rule.name === '提插') {
    techGuide = '<g class="acu-tech-guide"><text x="346" y="122" text-anchor="end" font-size="11" fill="#8a6a3a">↑ 提：向上拖（轻、慢）</text><text x="346" y="138" text-anchor="end" font-size="11" fill="#8a6a3a">↓ 插：向下拖（重、快）</text></g>';
  }
  return [
    '<svg class="acu-svg" viewBox="0 0 ' + S.w + ' ' + S.h + '" role="img" aria-label="针灸行针动画：' + escapeHtml(pt.name) + '，拖动针柄操控针灸针">',
    '  <defs>',
    '    <linearGradient id="acuSkinGrad" x1="0" y1="0" x2="0" y2="1">',
    '      <stop offset="0" stop-color="#f6dfc2"/><stop offset="0.5" stop-color="#eccda8"/><stop offset="1" stop-color="#dbb58c"/>',
    '    </linearGradient>',
    '    <linearGradient id="acuSteel" gradientUnits="userSpaceOnUse" x1="-2" y1="0" x2="2" y2="0">',
    '      <stop offset="0" stop-color="#66757f"/><stop offset="0.45" stop-color="#eef3f6"/><stop offset="1" stop-color="#5b6a74"/>',
    '    </linearGradient>',
    '    <linearGradient id="acuGold" x1="0" y1="0" x2="1" y2="0">',
    '      <stop offset="0" stop-color="#a9792b"/><stop offset="0.5" stop-color="#e8c470"/><stop offset="1" stop-color="#9c6d22"/>',
    '    </linearGradient>',
    '    <radialGradient id="acuGlow" cx="0.5" cy="0.5" r="0.5">',
    '      <stop offset="0" stop-color="#e05a4a" stop-opacity="0.55"/><stop offset="1" stop-color="#e05a4a" stop-opacity="0"/>',
    '    </radialGradient>',
    '    <clipPath id="acuHandleClip"><rect x="-7.5" y="-134" width="15" height="44" rx="5.5"/></clipPath>',
    '  </defs>',
    '  <rect x="0" y="0" width="360" height="320" fill="#faf5e8"/>',
    '  <line x1="26" y1="200" x2="334" y2="200" stroke="' + (isYing ? '#b3543f' : '#c9b18b') + '" stroke-width="' + (isYing ? 1.6 : 1.1) + '" stroke-dasharray="6 6" opacity="' + (isYing ? 0.9 : 0.6) + '"/>',
    '  <path d="M18 320 L18 246 Q18 200 66 200 L294 200 Q342 200 342 246 L342 320 Z" fill="url(#acuSkinGrad)" stroke="#c7a173" stroke-width="1.2"/>',
    '  <path d="M46 268 Q180 250 314 268" fill="none" stroke="#c79c6d" stroke-width="1" opacity="0.45"/>',
    '  <path d="M56 298 Q180 282 304 298" fill="none" stroke="#c79c6d" stroke-width="1" opacity="0.35"/>',
    '  <g id="acuNeedle" class="acu-needle" transform="translate(180 ' + S.restY + ')">',
    '    <rect class="acu-needle-hit" x="-60" y="-160" width="120" height="184" fill="transparent" pointer-events="all"/>',
    '    <circle id="acuGrabRing" class="acu-grab-ring" cx="0" cy="-124" r="24" fill="none" stroke="#b8862f" stroke-width="1.4" stroke-dasharray="4 5" pointer-events="none"/>',
    '    <line x1="0" y1="0" x2="0" y2="-92" stroke="url(#acuSteel)" stroke-width="3.4" stroke-linecap="round"/>',
    '    <line x1="-0.7" y1="-2" x2="-0.7" y2="-90" stroke="#ffffff" stroke-width="0.8" opacity="0.5"/>',
    '    <rect x="-7.5" y="-134" width="15" height="44" rx="5.5" fill="url(#acuGold)" stroke="#8a6423" stroke-width="0.8"/>',
    '    <g id="acuCoil" clip-path="url(#acuHandleClip)">' + coilLines + '</g>',
    '    <g id="acuKnob" transform="rotate(0 0 -137)">',
    '      <circle cx="0" cy="-137" r="7.5" fill="#e2bb63" stroke="#7a5518" stroke-width="1"/>',
    '      <line x1="0" y1="-137" x2="0" y2="-144.2" stroke="#7a2118" stroke-width="2.1" stroke-linecap="round"/>',
    '    </g>',
    '    <circle cx="0" cy="-94" r="2.2" fill="#b8862f"/>',
    '    <text class="acu-needle-tag" x="28" y="-120" font-size="10" fill="#8a6423" pointer-events="none">针柄</text>',
    '  </g>',
    '  <path d="M18 320 L18 246 Q18 200 66 200 L294 200 Q342 200 342 246 L342 320 Z" fill="#f0d5b0" opacity="0.68" pointer-events="none"/>',
    '  <circle cx="180" cy="200" r="20" fill="url(#acuGlow)"/>',
    '  <circle class="acu-point-ring" cx="180" cy="200" r="7" fill="none" stroke="#c0392b" stroke-width="1.4"/>',
    '  <circle cx="180" cy="200" r="3.6" fill="#c0392b"/>',
    '  <line x1="196" y1="' + guideY + '" x2="242" y2="' + guideY + '" stroke="#8a6a3a" stroke-width="1.2" stroke-dasharray="3 4"/>',
    '  <text x="246" y="' + (guideY + 4) + '" font-size="11" fill="#7a5c39">目标深度 · ' + escapeHtml(depthName) + '</text>',
    '  <text x="180" y="290" text-anchor="middle" font-size="12" fill="#7c5a34">' + escapeHtml(pt.name) + ' · ' + escapeHtml(pt.meridian) + '</text>',
    '  <text x="332" y="310" text-anchor="end" font-size="10" fill="#9a7850">施术部位示意（非真实比例）</text>',
    '  <g class="acu-meridian-labels" opacity="' + (isYing ? 1 : 0.45) + '">',
    '    <text x="14" y="192" font-size="11" fill="#a4482f">← 逆经</text>',
    '    <text x="346" y="192" text-anchor="end" font-size="11" fill="#a4482f">顺经 →</text>',
    '  </g>',
    techGuide,
    '</svg>',
  ].join('\n');
}

function renderAcuManipStage(box, pt, rule) {
  const S = ACU_SCENE;
  const techKey = state.acuManip;
  const depthKey = ACU_DEPTH[state.acuDepth] ? state.acuDepth : 'medium';
  const depthName = ACU_DEPTH[depthKey].name;
  const targetDepth = S.depths[depthKey] || S.depths.medium;
  const targetTipY = S.skinY + targetDepth;

  const wrap = document.createElement('div');
  wrap.className = 'acu-manip';

  const hint = document.createElement('div');
  hint.className = 'acu-hint';
  wrap.appendChild(hint);

  const scene = document.createElement('div');
  scene.className = 'acu-scene';
  scene.innerHTML = acuManipSvgMarkup(pt, rule, depthKey, targetDepth);
  wrap.appendChild(scene);

  const hud = document.createElement('div');
  hud.className = 'acu-hud';
  wrap.appendChild(hud);

  const actions = document.createElement('div');
  actions.className = 'acu-actions';
  const resetBtn = createButton('重新行针', 'menu-btn', () => {
    resetAcuManipState();
    renderPractice();
  });
  const doneBtn = createButton('完成行针，查看判定', 'menu-btn primary', doAcuManip);
  actions.appendChild(resetBtn);
  actions.appendChild(doneBtn);
  wrap.appendChild(actions);

  if (state.acuManipFeedback) {
    const fb = document.createElement('div');
    fb.className = 'practice-feedback';
    fb.innerHTML = state.acuManipFeedback;
    wrap.appendChild(fb);
  }
  box.appendChild(wrap);

  const svg = scene.querySelector('svg');
  const needle = svg.querySelector('#acuNeedle');
  const knob = svg.querySelector('#acuKnob');
  const coil = svg.querySelector('#acuCoil');
  // 整个画面都是拖拽区：手机上不必精准点中细小的针柄
  const hit = svg;

  let phase = state.acuManipPhase === 'done' ? 'done' : 'insert';
  state.acuManipPhase = phase;
  let tipY = phase === 'done' ? targetTipY : S.restY;
  let tilt = 0;
  let knobDeg = 0;
  let raf = 0;
  let drag = null;
  let disposed = false;

  const HINT_INSERT = '① 进针：按住针柄或画面任意处向下拖动，把针尖送到「目标深度 · ' + depthName + '」。';
  const HINT_MANIP = {
    nian: '② 行针 · 捻转：按住画面任意处（或针柄）左右拖动。向右 = 顺时针，向左 = 逆时针；幅度大、动作急为「重、快」，幅度小、动作缓为「轻、慢」。',
    tishen: '② 行针 · 提插：按住画面任意处（或针柄）上下拖动。向下为插、向上为提；插得快而重、提得慢而轻 → 重插轻提；反之 → 轻插重提。',
    yingsui: '② 行针 · 迎随：按住画面任意处（或针柄）沿经脉方向左右牵动针身。向右 = 顺经，向左 = 逆经。',
  };
  const HINT_DONE = '行针完成，判定见下方。想再练一次可点「重新行针」，或换一种补泻手法。';

  if (phase === 'done') {
    doneBtn.disabled = true;
    scene.classList.add('done');
  }

  function applyNeedle() {
    if (tilt === 0) {
      needle.setAttribute('transform', 'translate(' + S.cx + ' ' + tipY.toFixed(2) + ')');
    } else {
      needle.setAttribute('transform', 'rotate(' + tilt.toFixed(2) + ' ' + S.cx + ' ' + S.skinY + ') translate(' + S.cx + ' ' + tipY.toFixed(2) + ')');
    }
    knob.setAttribute('transform', 'rotate(' + knobDeg.toFixed(1) + ' 0 -137)');
    coil.setAttribute('transform', 'translate(' + (Math.sin(knobDeg * Math.PI / 180) * 3.2).toFixed(2) + ' 0)');
  }

  function setHint(text, tone) {
    hint.textContent = text;
    hint.className = 'acu-hint' + (tone ? ' ' + tone : '');
  }

  function paintHud() {
    const phaseName = phase === 'insert' ? '进针' : (phase === 'manip' ? '行针' : '已完成');
    let text;
    if (phase === 'insert') {
      const entered = Math.max(0, Math.min(targetDepth, tipY - S.skinY));
      text = '针尖入穴 ' + entered.toFixed(0) + ' / ' + targetDepth + '（' + depthName + '）';
    } else if (techKey === 'nian') {
      text = '方向：' + (state.acuManipDir || '—') + '　轻重：' + (state.acuManipStrength || '—') + '　快慢：' + (state.acuManipSpeed || '—');
    } else if (techKey === 'tishen') {
      text = '提插方式：' + (state.acuManipLift || '—');
    } else {
      text = '迎随方向：' + (state.acuManipDir || '—');
    }
    if (drag && drag.live && phase === 'manip') {
      hud.innerHTML = '<span class="acu-chip">阶段 <b>' + phaseName + '</b></span>' +
        '<span class="acu-chip acu-chip-wide">' + escapeHtml(text) + '</span>' +
        '<span class="acu-chip acu-chip-live">' + escapeHtml(drag.live) + '</span>';
      return;
    }
    hud.innerHTML = '<span class="acu-chip">阶段 <b>' + phaseName + '</b></span>' +
      '<span class="acu-chip acu-chip-wide">' + escapeHtml(text) + '</span>';
  }

  function stopAnim() {
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
  }

  function animateValue(from, to, dur, apply) {
    stopAnim();
    const t0 = performance.now();
    function step(now) {
      if (disposed) return;
      const p = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - p, 2);
      apply(from + (to - from) * e);
      if (p < 1) raf = requestAnimationFrame(step);
      else raf = 0;
    }
    raf = requestAnimationFrame(step);
  }

  function animateTipBack() {
    if (Math.abs(tipY - targetTipY) < 0.5) { tipY = targetTipY; applyNeedle(); return; }
    animateValue(tipY, targetTipY, 220, (v) => { tipY = v; applyNeedle(); });
  }

  function animateTiltBack() {
    if (Math.abs(tilt) < 0.2) { tilt = 0; applyNeedle(); return; }
    animateValue(tilt, 0, 240, (v) => { tilt = v; applyNeedle(); });
  }

  function animateKnobBack() {
    if (Math.abs(knobDeg) < 0.2) { knobDeg = 0; applyNeedle(); return; }
    animateValue(knobDeg, 0, 260, (v) => { knobDeg = v; applyNeedle(); });
  }

  function setPhase(next) {
    phase = next;
    state.acuManipPhase = next;
    paintHud();
  }

  function svgScale() {
    const r = svg.getBoundingClientRect();
    return r.width ? S.w / r.width : 1;
  }

  function onDown(e) {
    if (disposed || phase === 'done' || drag) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    stopAnim();
    e.preventDefault();
    svg.classList.add('acu-dragging');
    drag = {
      id: e.pointerId,
      startX: e.clientX, startY: e.clientY,
      lastX: e.clientX, lastY: e.clientY, lastT: performance.now(),
      startTipY: tipY,
    };
    if (phase === 'insert') {
      drag.mode = 'insert';
    } else if (techKey === 'nian') {
      drag.mode = 'nian';
      drag.posDist = 0; drag.negDist = 0;
      drag.angle = 0; drag.peakDeg = 0; drag.peakRate = 0;
      knobDeg = 0;
    } else if (techKey === 'tishen') {
      drag.mode = 'tishen';
      drag.downDist = 0; drag.upDist = 0; drag.downMs = 0; drag.upMs = 0;
    } else {
      drag.mode = 'yingsui';
      drag.finalDx = 0;
    }
    try { hit.setPointerCapture(e.pointerId); } catch (err) {}
    applyNeedle();
    paintHud();
  }

  function onMove(e) {
    if (!drag || e.pointerId !== drag.id) return;
    e.preventDefault();
    const k = svgScale();
    const now = performance.now();
    const dx = (e.clientX - drag.lastX) * k;
    const dy = (e.clientY - drag.lastY) * k;
    const dt = Math.max(now - drag.lastT, 1);
    drag.lastX = e.clientX; drag.lastY = e.clientY; drag.lastT = now;

    if (drag.mode === 'insert') {
      const totalDy = (e.clientY - drag.startY) * k;
      tipY = Math.max(S.restY, Math.min(targetTipY, drag.startTipY + totalDy));
      if (tipY >= targetTipY - 0.5) {
        tipY = targetTipY;
        applyNeedle();
        drag.mode = 'insertDone';
        setPhase('manip');
        setHint('进针到位！松开后，再按住画面（或针柄）开始「' + rule.name + '」行针。', 'ok');
        return;
      }
      applyNeedle();
      paintHud();
      return;
    }
    if (drag.mode === 'insertDone') return;

    if (drag.mode === 'nian') {
      if (Math.abs(dx) < 0.05) { paintHud(); return; }
      drag.angle += dx;
      drag.peakDeg = Math.max(drag.peakDeg, Math.abs(drag.angle));
      if (dx > 0) drag.posDist += dx; else drag.negDist -= dx;
      if (Math.abs(dx) >= 0.6) {
        const rate = Math.abs(dx) / dt * 1000;
        if (rate > drag.peakRate) drag.peakRate = rate;
      }
      knobDeg = Math.max(-54, Math.min(54, drag.angle));
      applyNeedle();
      drag.live = '捻转中：' + (drag.posDist >= drag.negDist ? '顺时针' : '逆时针') + '　最大幅度 ' + Math.round(drag.peakDeg) + '°';
      paintHud();
      return;
    }

    if (drag.mode === 'tishen') {
      const oldTip = tipY;
      tipY = Math.max(targetTipY - 30, Math.min(targetTipY + 10, drag.startTipY + (e.clientY - drag.startY) * k));
      const move = tipY - oldTip;
      if (move > 0) { drag.downDist += move; drag.downMs += dt; }
      else if (move < 0) { drag.upDist += -move; drag.upMs += dt; }
      applyNeedle();
      drag.live = '提插中：插 ' + drag.downDist.toFixed(0) + ' · 提 ' + drag.upDist.toFixed(0);
      paintHud();
      return;
    }

    if (drag.mode === 'yingsui') {
      const totalDx = (e.clientX - drag.startX) * k;
      drag.finalDx = totalDx;
      tilt = Math.max(-24, Math.min(24, totalDx * 0.42));
      applyNeedle();
      drag.live = '迎随中：' + (totalDx > 0 ? '向右牵（顺经）' : (totalDx < 0 ? '向左牵（逆经）' : '—'));
      paintHud();
      return;
    }
  }

  function finishDrag(e) {
    if (!drag || (e && e.pointerId !== undefined && e.pointerId !== drag.id)) return;
    const d = drag;
    drag = null;
    svg.classList.remove('acu-dragging');
    try { hit.releasePointerCapture(d.id); } catch (err) {}

    if (d.mode === 'insertDone') {
      setHint(HINT_MANIP[techKey] || '', 'ok');
      paintHud();
      return;
    }

    if (d.mode === 'insert') {
      if (phase === 'insert') {
        if (tipY > S.skinY) {
          setHint('针尖已刺入皮肤但还没到目标深度，继续按住针柄向下拖到「目标深度 · ' + depthName + '」。', 'warn');
        } else {
          setHint(HINT_INSERT);
        }
        paintHud();
      }
      return;
    }

    if (d.mode === 'nian') {
      const r = acuManipClassifyNian({ posDist: d.posDist, negDist: d.negDist, peakDeg: d.peakDeg, peakRate: d.peakRate });
      animateKnobBack();
      if (!r) {
        setHint('捻转幅度太小啦：按住画面（或针柄）向一侧多捻一些（约 10 像素以上）再松手。', 'warn');
      } else {
        state.acuManipDir = r.dir;
        state.acuManipStrength = r.strength;
        state.acuManipSpeed = r.speed;
        setHint('已记录捻转：' + r.dir + '、' + r.strength + '、' + r.speed + '。可再做一次，或点「完成行针，查看判定」。', 'ok');
      }
      paintHud();
      return;
    }

    if (d.mode === 'tishen') {
      const r = acuManipClassifyTishen({ downDist: d.downDist, downMs: d.downMs, upDist: d.upDist, upMs: d.upMs });
      animateTipBack();
      if (!r) {
        setHint('提插要一上一下：按住画面（或针柄）先向下插、再向上提，各移动约 10 像素以上。', 'warn');
      } else {
        state.acuManipLift = r.lift;
        setHint('已记录提插：' + r.lift + '（插 ' + r.downDist.toFixed(0) + '、提 ' + r.upDist.toFixed(0) + '）。可再做一次，或点「完成行针，查看判定」。', 'ok');
      }
      paintHud();
      return;
    }

    if (d.mode === 'yingsui') {
      const r = acuManipClassifyYingsui(d.finalDx);
      animateTiltBack();
      if (!r) {
        setHint('牵动幅度太小：按住画面（或针柄）向左或向右牵动约 10 像素以上。', 'warn');
      } else {
        state.acuManipDir = r.dir;
        setHint('已记录迎随：' + r.dir + '。可再做一次，或点「完成行针，查看判定」。', 'ok');
      }
      paintHud();
      return;
    }
  }

  hit.addEventListener('pointerdown', onDown);
  hit.addEventListener('pointermove', onMove);
  hit.addEventListener('pointerup', finishDrag);
  hit.addEventListener('pointercancel', finishDrag);
  hit.addEventListener('lostpointercapture', finishDrag);

  acuManipDispose = function () {
    disposed = true;
    stopAnim();
    drag = null;
  };

  if (phase === 'insert') setHint(HINT_INSERT);
  else if (phase === 'done') setHint(HINT_DONE, 'ok');
  else setHint(HINT_MANIP[techKey] || '', 'ok');
  applyNeedle();
  paintHud();
}

function doAcuManip() {
  const pt = ACU_POINTS.find((p) => p.name === state.acuSelPoint);
  if (!pt) { toast('请先选择一个穴位。'); return; }
  if (!state.acuManip) { toast('请先选择一种行针手法。'); return; }
  const rule = ACU_MANIP_RULES[state.acuManip];
  if (!rule) { toast('未知的行针手法。'); return; }

  const keyMap = { dir: 'acuManipDir', strength: 'acuManipStrength', speed: 'acuManipSpeed', lift: 'acuManipLift' };
  const gotAny = rule.fields.some((f) => !!state[keyMap[f]]);
  if (!gotAny) {
    toast('还没行针：先在动画里按住针柄拖动，完成' + rule.name + '动作。');
    return;
  }

  // 逐项判定玩家实际操作出的参数是否符合所选手法下的补泻期望
  let ok = 0, total = 0, detail = [];
  rule.fields.forEach((field) => {
    const expect = rule.expect[state.acuTech] || {};
    const want = expect[field];
    const got = state[keyMap[field]] || '';
    const wantLabel = rule.labels[field];
    total += 1;
    if (!got) {
      detail.push('<span class="practice-warn">' + escapeHtml(wantLabel) + '：未完成，请按手法拖动针柄。</span>');
      return;
    }
    if (want === '任意' || got === want) {
      ok += 1;
      detail.push('<span class="practice-ok">' + escapeHtml(wantLabel) + '：' + escapeHtml(got) + '（符合）</span>');
    } else {
      detail.push('<span class="practice-warn">' + escapeHtml(wantLabel) + '：' + escapeHtml(got) + '（期望 ' + escapeHtml(want) + '）</span>');
    }
  });

  const techName = ACU_TECHNIQUES[state.acuTech] ? ACU_TECHNIQUES[state.acuTech].name : '所选补泻';
  const judge = ok === total ? '完全正确' : (ok > 0 ? '部分正确' : '不正确');
  const judgeCls = ok === total ? 'practice-ok' : 'practice-warn';
  const advice = ok === total
    ? '你的行针操作与' + techName + '的要求相符，补泻手法合规。'
    : ok > 0
    ? '部分操作与' + techName + '的补泻要求不一致，对照下面的补泻要点再练一次。'
    : '操作与' + techName + '的补泻要求相反，点「重新行针」按要点再做一次。';

  const lines = [];
  lines.push('<h3>行针反馈 · ' + escapeHtml(pt.name) + '（' + escapeHtml(pt.code) + '）</h3>');
  lines.push('<p><b>补泻手法：</b>' + escapeHtml(techName) + '　<b>行针手法：</b>' + escapeHtml(rule.name) + '</p>');
  lines.push('<p><b>判定：</b><b class="' + judgeCls + '">' + escapeHtml(judge) + '</b>（' + ok + '/' + total + ' 项符合）</p>');
  lines.push('<p>' + detail.join(' ') + '</p>');
  lines.push('<p><b>建议：</b>' + escapeHtml(advice) + '</p>');
  lines.push('<p><b>补泻要点：</b>' + escapeHtml(rule.explain) + '</p>');
  lines.push('<p class="practice-note">本操作台仅供学习补泻手法，不能替代专业诊疗；真人针刺须由具备资质的医师操作，请勿自行施针。</p>');
  state.acuManipFeedback = lines.join('');
  state.acuManipPhase = 'done';
  renderPractice();
}

function renderAcuScenario(box) {
  if (!state.acuScenario) {
    state.acuScenario = ACU_SCENARIOS[Math.floor(Math.random() * ACU_SCENARIOS.length)];
    state.acuScenarioPoint = '';
    state.acuScenarioTech = '';
    state.acuScenarioAnswered = false;
  }
  const s = state.acuScenario;
  const wrap = document.createElement('div');
  wrap.className = 'practice-scenario';
  const h = document.createElement('h3');
  h.textContent = '情境练习';
  wrap.appendChild(h);
  const q = document.createElement('p');
  q.className = 'q-comp';
  q.textContent = '患者：' + s.condition + '。请选择正确的穴位与补泻手法。';
  wrap.appendChild(q);

  wrap.appendChild(makePracticeLabel('选择穴位：'));
  const plist = document.createElement('div');
  plist.className = 'practice-tech-btns';
  ACU_POINTS.forEach((pt) => {
    const b = document.createElement('button');
    b.className = 'practice-tech-btn' + (state.acuScenarioPoint === pt.name ? ' active' : '');
    b.textContent = pt.name;
    b.addEventListener('click', () => {
      if (state.acuScenarioAnswered) return;
      state.acuScenarioPoint = pt.name;
      renderPractice();
    });
    plist.appendChild(b);
  });
  wrap.appendChild(plist);

  wrap.appendChild(makePracticeLabel('选择手法：'));
  const tlist = document.createElement('div');
  tlist.className = 'practice-tech-btns';
  Object.keys(ACU_TECHNIQUES).forEach((k) => {
    const b = document.createElement('button');
    b.className = 'practice-tech-btn' + (state.acuScenarioTech === k ? ' active' : '');
    b.textContent = ACU_TECHNIQUES[k].name;
    b.addEventListener('click', () => {
      if (state.acuScenarioAnswered) return;
      state.acuScenarioTech = k;
      renderPractice();
    });
    tlist.appendChild(b);
  });
  wrap.appendChild(tlist);

  if (!state.acuScenarioAnswered) {
    wrap.appendChild(createButton('确认作答', 'menu-btn primary', answerAcuScenario));
  }
  box.appendChild(wrap);

  if (state.acuScenarioAnswered) {
    const pointOk = state.acuScenarioPoint === s.point;
    const techOk = state.acuScenarioTech === s.technique;
    const ok = pointOk && techOk;
    const fb = document.createElement('div');
    fb.className = 'practice-feedback';
    let title;
    if (ok) title = '✓ 完全正确';
    else if (pointOk) title = '穴位正确，手法需再斟酌';
    else if (techOk) title = '手法正确，穴位需再斟酌';
    else title = '再想想';
    const techName = (ACU_TECHNIQUES[state.acuScenarioTech] && ACU_TECHNIQUES[state.acuScenarioTech].name) || state.acuScenarioTech;
    fb.innerHTML = '<h3>' + title + '</h3>' +
      '<p><b>你选的：</b>' + escapeHtml(state.acuScenarioPoint) + ' · ' + escapeHtml(techName) + '</p>' +
      '<p><b>参考：</b>' + escapeHtml(s.point) + ' · ' + escapeHtml(ACU_TECHNIQUES[s.technique].name) + '</p>' +
      '<p>' + escapeHtml(s.explain) + '</p>';
    box.appendChild(fb);
    box.appendChild(createButton('换一题', 'menu-btn', () => {
      state.acuScenario = null;
      state.acuScenarioPoint = '';
      state.acuScenarioTech = '';
      state.acuScenarioAnswered = false;
      renderPractice();
    }));
  }
}

function answerAcuScenario() {
  state.acuScenarioAnswered = true;
  renderPractice();
}

/* ---------- 拔罐疗法 ---------- */
const CUPPING_TYPES = [
  { name: '玻璃罐', feature: '透明，便于观察局部充血、罐印与皮肤反应；口径多样，火罐、抽气罐均可使用。', use: '临床最常用的罐具之一，可做留罐、走罐、闪罐、留针拔罐等。', note: '罐口需光滑无裂痕，避免烫伤；闪火法注意酒精用量与罐口温度。' },
  { name: '竹罐', feature: '轻巧、取材方便，可煮药液后作药罐使用。', use: '药罐、留罐；多用于需药液辅助的病证。', note: '竹壁有裂口、毛刺或受潮发霉不可用；煮罐时防烫伤，须由专业机构操作。' },
  { name: '陶瓷罐', feature: '罐壁较厚、吸力较大，保温较好。', use: '留罐、闪罐等常规罐法。', note: '较重、易碎，需防摔防磕；罐口边缘烫伤风险相对较高。' },
  { name: '抽气罐', feature: '靠抽气形成负压，无明火，负压可调，相对安全。', use: '家庭及护理常用，留罐、走罐均可。', note: '负压不可过大，留罐期间仍需观察皮肤；皮肤过敏、破溃处不宜。' },
  { name: '硅胶罐', feature: '柔软、弹性好，负压温和，便于在皮肤上滑动。', use: '走罐、推拿辅助或体弱人群使用。', note: '吸力较弱，需配合润滑剂；皮肤破损、感染处不可用。' },
  { name: '兽角罐', feature: '古代最早的拔罐器具，由兽角制成。', use: '历史沿革，现代基本不用。', note: '仅作了解：现代已被玻璃罐、抽气罐等取代，无实际使用价值。' },
];

const CUPPING_METHODS = [
  { name: '留罐法', summary: '将罐具吸附于施术部位，静置留罐 10–15 分钟。', detail: '最常用的罐法。用闪火法或抽气法将罐吸附于选定穴位或部位，静置留罐，成人一般 10–15 分钟，儿童、年老体弱者 5–10 分钟，以皮肤潮红或充血、不起水疱为度。', use: '风寒湿痹、颈肩腰背痛、胃脘痛、泄泻、咳嗽等病证的辅助调理。', caution: '皮肤破溃、过敏、水肿、静脉曲张处不宜；留罐过久易起水疱、破溃。' },
  { name: '走罐法', summary: '罐吸附后涂润滑剂，沿肌肉/经络来回推拉至潮红。', detail: '先在施术部位涂凡士林、刮痧油等润滑剂，将罐吸上后，一手扶住罐体、略倾斜，在肌肉丰厚处或经络循行方向往返推拉，至皮肤潮红或出痧为度，一般 5–10 次。', use: '腰背、大腿等肌肉丰厚、面积较大的部位，用于风寒湿痹、腰腿痛等。', caution: '骨突处、皮肤薄处、破溃处、毛发多处不宜；手法由轻到重，避免推破皮肤。' },
  { name: '闪罐法', summary: '反复拔上即取下，反复多次至局部潮红。', detail: '罐具吸上后随即取下，再拔再取，反复多次，至局部皮肤潮红为度。动作轻快，避免罐口烫伤皮肤。', use: '局部麻木、风湿痹痛、面瘫恢复期（面部须专业操作）等，以及不耐长时间留罐者。', caution: '面部、眼周等敏感部位必须由专业人员操作；动作要快，防止烫伤。' },
  { name: '刺络拔罐', summary: '皮肤点刺出血后再拔罐，属医疗操作。', detail: '皮肤严格消毒后，用三棱针或皮肤针在病变局部或穴位点刺微出血，再将罐吸附，留罐 5–10 分钟。必须由执业医师在无菌条件下进行。', use: '急性扭挫伤瘀血、带状疱疹后遗神经痛、痤疮、部分实热证等。', caution: '凝血功能障碍、服用抗凝药、血小板减少、贫血、糖尿病、孕期等禁用；须用一次性器具，严防感染。' },
  { name: '留针拔罐', summary: '针刺得气后留针，再在针柄处拔罐。', detail: '在针刺穴位留针，以针柄为中心将罐吸附，留罐 10 分钟左右后起罐、起针。须由专业人员操作，注意防止弯针、滞针。', use: '顽固性痹痛、面瘫后遗症等需针罐配合的病证。', caution: '须无菌操作，自行不可尝试；针具、罐具消毒要到位。' },
  { name: '药罐', summary: '竹罐浸药液煮沸后吸拔，药液与负压并用。', detail: '将竹罐置于配制好的药液中煮数分钟，取出、甩干，待温度适宜后迅速吸拔于穴位或部位；药方须辨证，温度要事先测试。', use: '风寒湿痹、慢性劳损等需药液辅助的病证。', caution: '防烫伤、防药液过敏；皮肤破溃、孕妇、儿童慎用；须由专业机构操作。' },
];

const CUPPING_STEPS = [
  { title: '评估与沟通', text: '询问病史、过敏史、是否孕期、是否服用抗凝药，检查皮肤是否完整；解释罐印属负压所致、会逐渐吸收，取得知情同意。' },
  { title: '选穴与选罐', text: '辨证选穴，选口径合适、罐口光滑无破损的罐具；胸腹壁薄处、骨突明显处用较小罐、轻负压，或直接避开。' },
  { title: '体位与环境', text: '取舒适、能坚持的体位（坐位、俯卧或仰卧），充分暴露施术部位并注意保暖；过饥、过饱、醉酒、大汗、过劳后暂缓。' },
  { title: '清洁与润滑', text: '清洁皮肤；留罐、闪罐一般无需润滑，走罐须均匀涂抹润滑剂；再次检查罐口有无裂痕、边缘是否温热。' },
  { title: '拔罐', text: '可用闪火法、抽气法或闪罐法。动作稳、准、快，避免烫伤；负压以患者能承受为度，不必追求大吸力。' },
  { title: '留罐观察', text: '留置 10–15 分钟（儿童、体弱者 5–10 分钟），全程观察皮肤颜色与患者反应；出现剧痛、灼热、头晕、心慌、恶心，立即停止。' },
  { title: '起罐', text: '一手扶罐，另一手按压罐口旁皮肤使空气透入，罐具自然脱落，不可硬拔；观察皮肤，用消毒棉球清洁局部。' },
  { title: '护理与记录', text: '局部潮红、紫红一般 3–7 天吸收；起罐后注意保暖，避免立即洗冷水澡、吹风受凉。记录部位、时间、罐印与反应；出现水疱、破溃按皮肤破损处理，防感染，必要时就医。' },
];

const CUPPING_PRESCRIPTIONS = [
  { condition: '感冒（风寒束表）', syndrome: '恶寒重、发热轻、无汗、头身痛', method: '留罐 / 闪罐（可配走罐）', points: ['大椎', '风门', '肺俞', '风池'], note: '颈后、上背部可走罐至皮肤潮红；风热感冒或高热不退应及时就医，不宜仅靠拔罐。' },
  { condition: '感冒（风热犯表）', syndrome: '发热重、微恶风、咽痛、口渴', method: '留罐（可于大椎穴点刺后拔罐，须专业操作）', points: ['大椎', '曲池', '合谷', '肺俞'], note: '点刺放血须严格消毒；有出血倾向、孕期禁用。' },
  { condition: '咳嗽（痰湿阻肺）', syndrome: '咳痰白黏、胸闷、倦怠', method: '留罐', points: ['肺俞', '中府', '膻中', '丰隆', '足三里'], note: '膻中、中府处胸壁较薄，宜小罐、轻负压；咳痰黄稠、发热者需就医。' },
  { condition: '哮喘（寒饮伏肺）', syndrome: '喘息、痰白清稀、遇寒加重', method: '留罐 / 闪罐', points: ['定喘', '肺俞', '风门', '膻中', '肾俞'], note: '多用于缓解期或辅助调理；哮喘急性发作出现喘促不能平卧，应立即急救，不可用拔罐替代平喘药。' },
  { condition: '胃脘痛（寒邪客胃 / 脾胃虚寒）', syndrome: '胃冷痛、喜温喜按、食少便溏', method: '留罐', points: ['中脘', '脾俞', '胃俞', '足三里', '内关'], note: '虚寒者留罐不宜过久，可配合温和灸；上腹剧痛、呕血黑便须立即就医。' },
  { condition: '胃脘痛（肝气犯胃）', syndrome: '胃脘胀痛、胁肋不舒、情志诱发', method: '留罐 / 走罐', points: ['中脘', '期门', '肝俞', '脾俞', '太冲'], note: '期门、章门处胸壁薄，宜小罐轻吸；注意情志疏导。' },
  { condition: '泄泻（寒湿困脾 / 脾虚）', syndrome: '大便清稀、腹痛肠鸣、食少', method: '留罐', points: ['天枢', '中脘', '脾俞', '胃俞', '大肠俞', '足三里'], note: '神阙（肚脐）皮肤薄凹、易感染，一般不直接留罐；腹泻伴脱水、高热、脓血便须就医。' },
  { condition: '便秘（实热 / 气滞）', syndrome: '大便干结、腹胀、口苦', method: '留罐 / 走罐（腹部宜轻柔）', points: ['天枢', '大横', '支沟', '足三里', '大肠俞'], note: '腹部走罐手法轻、时间短；孕妇禁用腹部及腰骶部拔罐。' },
  { condition: '失眠（心脾两虚）', syndrome: '入睡难、多梦、神疲食少', method: '留罐 / 闪罐', points: ['心俞', '脾俞', '肾俞', '内关', '三阴交', '足三里'], note: '体虚者轻吸、短留；拔罐仅为辅助，长期失眠应查找原因。' },
  { condition: '头痛（风寒 / 肝阳上亢）', syndrome: '头胀痛、遇风加重或头晕头痛', method: '留罐 / 走罐（以颈肩、上背为主）', points: ['风池', '大椎', '肩井', '肝俞', '胆俞', '太冲'], note: '头面部一般不宜拔罐；风池、肩井处神经血管丰富，需轻柔、避让骨突；突发剧痛伴呕吐、肢体麻木立即就医。' },
  { condition: '颈肩痛 / 颈椎病（风寒湿 / 劳损）', syndrome: '颈肩酸痛、活动受限、遇寒加重', method: '留罐 / 走罐 / 闪罐', points: ['大椎', '肩井', '肩中俞', '肩外俞', '天宗', '阿是穴'], note: '肩井为孕妇禁用穴；走罐须涂润滑剂，避开骨突与皮肤破损处。' },
  { condition: '肩周炎（风寒湿 / 瘀滞）', syndrome: '肩臂疼痛、抬举不利、遇寒加重', method: '留罐 / 走罐 / 闪罐', points: ['肩髃', '肩髎', '肩贞', '臑俞', '天宗', '曲池', '阿是穴'], note: '拔罐后应配合肩关节主动功能锻炼；局部红肿发热、感染时禁拔。' },
  { condition: '腰痛（寒湿 / 瘀血 / 肾虚）', syndrome: '腰脊冷痛、遇寒或劳后加重', method: '走罐 + 留罐 / 闪罐', points: ['肾俞', '大肠俞', '腰阳关', '命门', '委中', '阿是穴'], note: '急性腰扭伤先排查骨折、椎间盘突出；孕妇腰骶部禁拔；肾虚者轻吸短留，不必追求深罐印。' },
  { condition: '落枕（寒凝血瘀）', syndrome: '颈项强痛、转侧不利', method: '留罐 / 走罐', points: ['大椎', '肩井', '天柱', '阿是穴', '后溪'], note: '肩井孕妇禁用；颈前甲状腺区、头面五官不宜拔罐。' },
  { condition: '痛经（寒凝血瘀）', syndrome: '经行腹痛、得热痛减、经血有块', method: '留罐（经前及经期慎用，须专业人员辨证操作）', points: ['关元', '气海', '肾俞', '次髎', '地机', '三阴交'], note: '孕妇及经量过多者禁用；关元、气海、三阴交为孕期慎用/禁用穴，腹部及腰骶部禁拔。' },
  { condition: '痹证（风寒湿痹）', syndrome: '关节疼痛、屈伸不利、遇阴雨加重', method: '留罐 / 走罐 / 药罐', points: ['病变局部阿是穴', '肩髃', '曲池', '阳陵泉', '足三里', '肾俞'], note: '局部红肿热痛（热痹）或皮肤破溃处不宜拔罐；药罐须专业机构操作，防烫伤与过敏。' },
];

const CUPPING_CONTRA_ABS = [
  '皮肤破溃、感染、湿疹、烧伤、急性软组织损伤红肿期、手术瘢痕未愈等局部皮肤不完整处。',
  '有活动性出血、凝血功能障碍（如血友病）、血小板明显减少，或正在服用抗凝、抗血小板药物者。',
  '孕妇的腹部、腰骶部及乳房部位；经期经量过多者下腹部及腰骶部。',
  '颈前甲状腺区、大血管浅表处、心前区、头面五官、眼周、口唇、鼻尖、耳廓、乳头、外生殖器、肛周、脐中（神阙）等敏感或血管丰富部位。',
  '恶性肿瘤局部、骨肿瘤、骨结核、严重骨质疏松等骨质异常部位。',
  '高热、抽搐、严重心衰、肾衰、肝硬化腹水、严重水肿、极度虚弱、精神障碍不能配合者。',
  '醉酒、过饥、过饱、大汗淋漓、过度疲劳时暂缓，待身体恢复后再评估。',
];

const CUPPING_CONTRA_REL = [
  '儿童、老年人、体质虚弱者：宜小罐、轻吸、短留（5–10 分钟），全程看护，不宜强吸。',
  '糖尿病、末梢神经病变或皮肤感觉减退者：烫伤、起疱、感染风险高，慎用或不用。',
  '皮肤薄、过敏体质、静脉曲张、水肿者：易破皮、起疱，需避开或改用温和方式。',
  '发热、感染性疾病或原因不明的疼痛期间：应先就医查明原因，不建议自行拔罐。',
  '拔罐后 3–7 天内局部有罐印淤青属常见反应；不宜在同处反复拔罐，也不宜立即冷水澡、剧烈运动或用力搓揉。',
  '拔罐后出现小水疱：保持清洁干燥、避免摩擦，多可自行吸收；较大水疱、破溃、红肿热痛加重应及时就医处理。',
];

const CUPPING_MYTHS = [
  { myth: '罐印越深，说明湿气越重、排毒越多。', fact: '罐印本质是负压使局部毛细血管扩张、充血，甚至少量红细胞渗出形成的瘀点瘀斑。深浅主要与负压大小、留罐时间、皮肤厚薄、年龄、血管脆性等有关，不能当作“排毒/湿气”的读数，更不是越深越好。' },
  { myth: '拔罐时间越长，效果越好。', fact: '成人留罐一般 10–15 分钟，儿童、年老体弱者 5–10 分钟。超时容易起水疱、破溃、感染；以皮肤潮红或充血、不起水疱为度。' },
  { myth: '拔罐能包治百病，可以替代药物和急救。', fact: '拔罐是中医外治辅助手段，可用于部分痛证、痹证、胃肠不适等的辅助调理，不能替代药物治疗、急救和规范诊疗；慢病用药不可自行停减。' },
  { myth: '哪里痛就拔哪里，越痛越要拔。', fact: '需辨证选穴，避开大血管、神经浅表处、骨突和皮肤破损；急性损伤早期、原因不明的剧痛应先就医明确诊断，不可只靠拔罐。' },
];

const CUPPING_TRIVIA = [
  { q: '成人采用留罐法时，常规留罐时间一般为？', options: ['10–15 分钟', '1–3 分钟', '30–45 分钟', '1–2 小时'], explain: '成人留罐一般为 10–15 分钟，儿童、年老体弱者 5–10 分钟；以皮肤潮红或充血为度，不宜起水疱。' },
  { q: '以下哪种情况不宜拔罐？', options: ['小腿湿疹破溃处', '恶寒无汗的风寒感冒初起', '久坐后肩背酸胀', '受凉后胃脘冷痛'], explain: '皮肤破溃、感染、湿疹处不宜拔罐；其余几项在辨证后可由专业人员进行辅助拔罐。' },
  { q: '罐印紫黑就代表体内“湿气重、排毒多”，这种说法对吗？', options: ['不对：罐印深浅与负压大小、留罐时间、皮肤厚薄和血管脆性等有关', '对：颜色越深说明毒越多', '对：必须拔到发黑才算有效', '对：罐印越深说明罐具越好'], explain: '罐印是负压导致的局部充血、瘀血，并非“排毒”指标；不是越深越好，更不该追求起水疱。' },
  { q: '起罐时的正确做法是？', options: ['一手扶罐，另一手按压罐口旁皮肤让空气进入，罐具自然脱落', '抓住罐体用力硬拔下来', '让患者自己拍打罐体使其掉落', '用剪刀剪开罐口放气'], explain: '起罐应让空气透入罐内、自然脱落；硬拔、拍打、剪开都会损伤皮肤，造成疼痛或破溃。' },
  { q: '孕妇哪些部位通常不宜拔罐？', options: ['腹部、腰骶部及乳房', '手背', '足背', '小腿外侧'], explain: '孕妇腹部、腰骶部及乳房部位不宜拔罐；合谷、三阴交、肩井、关元、气海等穴孕期慎用或禁用。' },
  { q: '拔罐后局部出现小水疱，以下处理哪项更妥当？', options: ['保持局部清洁干燥、避免摩擦，小水疱多可自行吸收；水疱较大或破溃应及时就医处理', '用针随意挑破挤干', '立即在原处再次拔罐', '用刺激性药酒用力揉搓'], explain: '小水疱注意保护创面、预防感染；大水疱或糖尿病等愈合能力差者应尽快就医，不可自行挑破。' },
  { q: '拔罐后，下列哪种做法更合适？', options: ['注意保暖，避免立即洗冷水澡、吹风受凉或剧烈运动', '马上冲冷水澡提神', '立刻进行剧烈运动', '用力搓揉罐印部位'], explain: '起罐后毛孔开张、局部充血，应保暖休息、让淤血自然吸收；同部位不宜连续反复拔罐。' },
  { q: '以下哪类人群不宜拔罐？', options: ['有活动性出血、凝血功能障碍或正在服用抗凝药者', '偶受风寒、恶寒无汗的壮年', '久坐后肩颈僵硬者', '运动后腰背酸胀者'], explain: '凝血异常或抗凝治疗者拔罐易出血、形成大片瘀斑或血肿，应先咨询医生，不宜自行拔罐。' },
  { q: '走罐法最常用于下列哪类部位？', options: ['面积较大、肌肉丰厚的腰背、大腿等部位', '眼周、口唇', '鼻尖、耳廓', '皮肤破溃处'], explain: '走罐需涂抹润滑剂，沿肌肉丰厚或经络循行推拉；眼周、口唇、鼻尖、耳廓、骨突、破溃处均不宜。' },
  { q: '关于刺络拔罐（放血拔罐），下列说法正确的是？', options: ['属医疗操作，须由执业医师在严格消毒下进行；凝血障碍、服抗凝药者禁用', '可在家用针自行放血后拔罐', '所有人均可随意使用', '效果与消毒无关'], explain: '刺络拔罐属医疗操作，必须严格无菌，凝血功能障碍、服用抗凝药、孕期、糖尿病感觉减退者等禁用，不可自行尝试。' },
];

const CUPPING_SIM_INFO = {
  5: { title: '淡红 / 潮红 · 正常反应', cls: 'ok', verdict: '在安全留罐范围内（偏短）。', desc: '体质较弱、儿童、老人或皮肤敏感者常用 5–10 分钟。以皮肤潮红、不起水疱为度。' },
  10: { title: '潮红至紫红 · 常规留罐', cls: 'ok', verdict: '处于成人常规留罐范围（10–15 分钟）。', desc: '罐印深浅与负压大小、留罐时间、皮肤厚薄、血管脆性有关，并非“越深排毒越多”。' },
  15: { title: '紫红偏暗 · 常规上限', cls: 'warn', verdict: '已达成人常规留罐时间的上限，需密切观察。', desc: '儿童、年老体弱、皮肤敏感者应缩短至 5–10 分钟；留罐不是越久越有效，出现灼痛应立即起罐。' },
  20: { title: '深紫 · 超时（水疱 / 破溃风险）', cls: 'danger', verdict: '超过常规留罐上限，应避免！', desc: '留罐过久易出现水疱、破皮、感染，甚至加重局部损伤；水疱处理不及时可继发感染。本模拟仅作警示。' },
};

function cuppingPickOptions(correct, pool, count) {
  const opts = [correct];
  const uniq = [];
  (pool || []).forEach((v) => { if (v !== correct && uniq.indexOf(v) < 0) uniq.push(v); });
  shuffleArr(uniq);
  for (let i = 0; i < uniq.length && opts.length < count; i++) opts.push(uniq[i]);
  shuffleArr(opts);
  return opts;
}

function makeCuppingQuiz() {
  const kind = Math.floor(Math.random() * 4);
  if (kind === 0) {
    const p = CUPPING_PRESCRIPTIONS[Math.floor(Math.random() * CUPPING_PRESCRIPTIONS.length)];
    const correct = p.points.join('、');
    const opts = cuppingPickOptions(correct, CUPPING_PRESCRIPTIONS.map((x) => x.points.join('、')), 4);
    return {
      type: 'prescription',
      q: '「' + p.condition + '」（' + p.syndrome + '）常用拔罐处方的主穴/部位是？',
      options: opts, answer: opts.indexOf(correct),
      explain: p.condition + '：常用 ' + p.method + '，取 ' + correct + '。' + p.note,
      answered: false, picked: null,
    };
  }
  if (kind === 1) {
    const m = CUPPING_METHODS[Math.floor(Math.random() * CUPPING_METHODS.length)];
    const opts = cuppingPickOptions(m.summary, CUPPING_METHODS.map((x) => x.summary), 4);
    return {
      type: 'method',
      q: '「' + m.name + '」的操作特点是？',
      options: opts, answer: opts.indexOf(m.summary),
      explain: m.name + '：' + m.detail,
      answered: false, picked: null,
    };
  }
  if (kind === 2) {
    const m = CUPPING_METHODS[Math.floor(Math.random() * CUPPING_METHODS.length)];
    const opts = cuppingPickOptions(m.name, CUPPING_METHODS.map((x) => x.name), 4);
    return {
      type: 'methodName',
      q: '“' + m.summary + '”描述的是哪种罐法？',
      options: opts, answer: opts.indexOf(m.name),
      explain: m.name + '：' + m.detail,
      answered: false, picked: null,
    };
  }
  const t = CUPPING_TRIVIA[Math.floor(Math.random() * CUPPING_TRIVIA.length)];
  const opts = shuffleArr(t.options.slice());
  return {
    type: 'trivia',
    q: t.q, options: opts, answer: opts.indexOf(t.options[0]),
    explain: t.explain, answered: false, picked: null,
  };
}

var cuppingSimTimer = null;
var cuppingManualTimer = null;

function openCupping() {
  if (cuppingSimTimer) { clearTimeout(cuppingSimTimer); cuppingSimTimer = null; }
  if (cuppingManualTimer) { clearTimeout(cuppingManualTimer); cuppingManualTimer = null; }
  state.cuppingMode = 'home';
  state.cuppingQuiz = null;
  state.cuppingSim = null;
  renderCupping();
  showScreen('cupping');
}

function renderCupping() {
  const box = $('cupping-content');
  if (!box) return;
  box.innerHTML = '';
  const bar = document.createElement('div');
  bar.className = 'he-toolbar';
  const tabs = [
    ['home', '辨证施罐'],
    ['methods', '罐法与操作'],
    ['safety', '禁忌与护理'],
    ['quiz', '拔罐小测'],
    ['manual', '手动拔罐'],
  ];
  tabs.forEach((pair) => {
    const mode = pair[0], label = pair[1];
    const b = document.createElement('button');
    b.className = 'he-tab' + (state.cuppingMode === mode ? ' active' : '');
    b.textContent = label;
    b.addEventListener('click', () => {
      if (state.cuppingMode === mode) return;
      if (cuppingSimTimer) { clearTimeout(cuppingSimTimer); cuppingSimTimer = null; }
      if (cuppingManualTimer) { clearTimeout(cuppingManualTimer); cuppingManualTimer = null; }
      state.cuppingSim = null;
      state.cuppingMode = mode;
      if (mode === 'quiz') state.cuppingQuiz = makeCuppingQuiz();
      state.cuppingManual = null;
      renderCupping();
    });
    bar.appendChild(b);
  });
  box.appendChild(bar);

  if (state.cuppingMode === 'home') renderCuppingHome(box);
  else if (state.cuppingMode === 'methods') renderCuppingMethods(box);
  else if (state.cuppingMode === 'safety') renderCuppingSafety(box);
  else if (state.cuppingMode === 'manual') renderCuppingManual(box);
  else renderCuppingQuiz(box);
}

function cuppingBlock(cls, html) {
  const div = document.createElement('div');
  div.className = 'cup-block' + (cls ? ' ' + cls : '');
  div.innerHTML = html;
  return div;
}

function renderCuppingHome(box) {
  box.appendChild(cuppingBlock('', '<h3>拔罐疗法 · 辨证施罐</h3><p>拔罐是以罐具吸附体表，通过负压刺激经络腧穴与局部组织的中医外治法，常与针刺、艾灸、推拿配合。临证以「辨证选穴、辨病选罐、因人因部位定负压与留罐时间」为要。以下为常见病证的辅助调理思路，须由专业人员操作。</p><p>辨证要点：寒证、痛证、瘀证、湿证多用留罐、走罐、闪罐；热证实证可在专业操作下配合刺络拔罐；虚证、体弱者宜轻吸、短留，或改用闪罐、温和灸等。</p>'));

  box.appendChild(cuppingBlock('cup-ok', '<h3>记住三条底线</h3><p>① <b>罐印不是越深越好</b>：罐印多为负压导致的局部充血、瘀血，不能用来衡量“排毒多少”。<br>② <b>不是人人能拔</b>：皮肤破溃感染、出血倾向/抗凝治疗、孕妇腹腰骶部等不宜或禁用。<br>③ <b>不替代诊疗</b>：急危重症、持续或原因不明的疼痛/发热应及时就医；火罐、刺络拔罐、药罐、针罐须由专业医护操作。</p>'));

  const wrap = document.createElement('div');
  wrap.className = 'library-block';
  wrap.innerHTML = '<h3>常见病证 · 辨证施罐速查</h3><p>下方“罐法”为常用选择；临床须结合皮肤状况、耐受度与禁忌证调整，切勿自行照搬。</p>';
  const tableWrap = document.createElement('div');
  tableWrap.className = 'he-table';
  let html = '<table><thead><tr><th>病证（证型）</th><th>常用罐法</th><th>常用部位 / 穴位</th><th>备注</th></tr></thead><tbody>';
  CUPPING_PRESCRIPTIONS.forEach((p) => {
    html += '<tr><td><b>' + escapeHtml(p.condition) + '</b><br><span style="color:var(--ink-light);font-size:13px;">' + escapeHtml(p.syndrome) + '</span></td>';
    html += '<td>' + escapeHtml(p.method) + '</td>';
    html += '<td>' + escapeHtml(p.points.join('、')) + '</td>';
    html += '<td>' + escapeHtml(p.note) + '</td></tr>';
  });
  html += '</tbody></table>';
  tableWrap.innerHTML = html;
  wrap.appendChild(tableWrap);
  box.appendChild(wrap);

  box.appendChild(cuppingBlock('', '<h3>配穴原则</h3><p>局部取穴（阿是穴、病痛局部）＋循经取穴＋辨证取穴（背俞穴、募穴、原穴、络穴等）。肌肉丰厚处可留罐或走罐；胸腹壁薄、骨突明显、神经血管浅表处宜小罐、轻吸、短留或直接避开。</p>'));
}

function renderCuppingMethods(box) {
  const toolsBlock = cuppingBlock('', '<h3>常用罐具</h3>');
  const toolsGrid = document.createElement('div');
  toolsGrid.className = 'cup-grid';
  CUPPING_TYPES.forEach((t) => {
    toolsGrid.innerHTML += '<div class="cup-card"><h4>' + escapeHtml(t.name) + '</h4>' +
      '<p><b>特点：</b>' + escapeHtml(t.feature) + '</p>' +
      '<p><b>适用：</b>' + escapeHtml(t.use) + '</p>' +
      '<p><b>注意：</b>' + escapeHtml(t.note) + '</p></div>';
  });
  toolsBlock.appendChild(toolsGrid);
  box.appendChild(toolsBlock);

  const methodBlock = cuppingBlock('', '<h3>常用罐法</h3>');
  const methodGrid = document.createElement('div');
  methodGrid.className = 'cup-grid';
  CUPPING_METHODS.forEach((m) => {
    methodGrid.innerHTML += '<div class="cup-card"><h4>' + escapeHtml(m.name) +
      (m.name === '刺络拔罐' || m.name === '留针拔罐' || m.name === '药罐' ? '<span class="cup-badge">须专业人员操作</span>' : '') +
      '</h4>' +
      '<p><b>要点：</b>' + escapeHtml(m.summary) + '</p>' +
      '<p><b>操作：</b>' + escapeHtml(m.detail) + '</p>' +
      '<p><b>适用：</b>' + escapeHtml(m.use) + '</p>' +
      '<p><b>注意：</b>' + escapeHtml(m.caution) + '</p></div>';
  });
  methodBlock.appendChild(methodGrid);
  box.appendChild(methodBlock);

  const stepBlock = cuppingBlock('', '<h3>操作流程（规范要点）</h3>');
  const ol = document.createElement('ol');
  ol.className = 'cup-step-list';
  CUPPING_STEPS.forEach((s, i) => {
    const li = document.createElement('li');
    li.innerHTML = '<span class="cup-step-num">' + (i + 1) + '</span><div><b>' + escapeHtml(s.title) + '</b>' + escapeHtml(s.text) + '</div>';
    ol.appendChild(li);
  });
  stepBlock.appendChild(ol);
  box.appendChild(stepBlock);

  const sim = document.createElement('div');
  sim.className = 'cup-sim';
  const cur = state.cuppingSim;
  sim.innerHTML = '<h3>模拟留罐 · 罐印观察小实验</h3><p style="font-size:14px;color:var(--ink-light);line-height:1.8;">选择留罐时间（分钟），点击「开始留罐」，看看皮肤反应有什么不同。模拟为示意，真实罐印受负压、皮肤厚薄、血管脆性等多种因素影响。</p>';

  const times = document.createElement('div');
  times.className = 'cup-sim-times';
  [5, 10, 15, 20].forEach((min) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cup-time-btn' + (cur && cur.minutes === min ? ' active' : '');
    b.textContent = min + ' 分钟';
    b.disabled = !!(cur && cur.running);
    b.addEventListener('click', () => {
      state.cuppingSim = { minutes: min, running: false, done: false };
      renderCupping();
    });
    times.appendChild(b);
  });
  const startBtn = document.createElement('button');
  startBtn.type = 'button';
  startBtn.className = 'cup-time-btn';
  startBtn.style.borderColor = 'var(--accent-deep)';
  startBtn.textContent = cur && cur.running ? '留罐中…' : '▶ 开始留罐（模拟）';
  startBtn.disabled = !!(cur && cur.running);
  startBtn.addEventListener('click', () => startCuppingSim());
  times.appendChild(startBtn);
  sim.appendChild(times);

  const stage = document.createElement('div');
  stage.className = 'cup-sim-stage';
  const mark = document.createElement('div');
  let markCls = 'cup-mark';
  let markText = '待开始';
  if (cur && cur.running) { markCls += ' is-running'; markText = '留罐中'; }
  else if (cur && cur.done) { markCls += ' min' + cur.minutes; markText = cur.minutes + ' 分钟'; }
  mark.className = markCls;
  mark.textContent = markText;

  const res = document.createElement('div');
  res.className = 'cup-sim-result';
  if (cur && cur.running) {
    res.innerHTML = '<b>留罐中……</b><br>成人常规留罐 10–15 分钟，儿童、年老体弱者 5–10 分钟；留罐期间应观察皮肤与患者反应。';
  } else if (cur && cur.done) {
    const info = CUPPING_SIM_INFO[cur.minutes];
    res.innerHTML = '<b>' + cur.minutes + ' 分钟 · ' + escapeHtml(info.title) + '</b><br><span class="' + info.cls + '">' + escapeHtml(info.verdict) + '</span><br>' + escapeHtml(info.desc);
  } else {
    res.innerHTML = '<b>尚未开始</b><br>先选一个时长，再看罐印示意：<div class="cup-legend"><span><i class="cup-dot c5"></i>淡红/潮红</span><span><i class="cup-dot c10"></i>潮红至紫红</span><span><i class="cup-dot c15"></i>紫红偏暗</span><span><i class="cup-dot c20"></i>深紫/水疱示意</span></div>';
  }
  stage.appendChild(mark);
  stage.appendChild(res);
  sim.appendChild(stage);
  box.appendChild(sim);

  box.appendChild(cuppingBlock('cup-ok', '<h3>起罐与护理要点</h3><p>起罐：一手扶罐，另一手按压罐口旁皮肤，让空气进入，罐具自然脱落，<b>不可硬拔</b>。起罐后局部潮红、紫红多属常见反应，一般 3–7 天逐渐吸收；注意保暖，避免立即洗冷水澡、吹风受凉或用力搓揉。若出现水疱、破溃，保持清洁、避免摩擦，必要时就医处理。</p>'));
}

function startCuppingSim() {
  if (!state.cuppingSim || !state.cuppingSim.minutes) { toast('先选择留罐时长，再开始模拟。'); return; }
  if (state.cuppingSim.running) return;
  if (cuppingSimTimer) clearTimeout(cuppingSimTimer);
  const minutes = state.cuppingSim.minutes;
  state.cuppingSim = { minutes: minutes, running: true, done: false };
  renderCupping();
  cuppingSimTimer = setTimeout(() => {
    cuppingSimTimer = null;
    if (!state.cuppingSim || !state.cuppingSim.running) return;
    state.cuppingSim.running = false;
    state.cuppingSim.done = true;
    if (state.screen === 'cupping' && state.cuppingMode === 'methods') renderCupping();
  }, 1600);
}

function renderCuppingSafety(box) {
  const absBlock = cuppingBlock('cup-warn', '<h3>不宜或禁止拔罐的情况</h3>');
  const absUl = document.createElement('ul');
  CUPPING_CONTRA_ABS.forEach((t) => { const li = document.createElement('li'); li.textContent = t; absUl.appendChild(li); });
  absBlock.appendChild(absUl);
  box.appendChild(absBlock);

  const relBlock = cuppingBlock('', '<h3>慎用与注意事项</h3>');
  const relUl = document.createElement('ul');
  CUPPING_CONTRA_REL.forEach((t) => { const li = document.createElement('li'); li.textContent = t; relUl.appendChild(li); });
  relBlock.appendChild(relUl);
  box.appendChild(relBlock);

  const mythBlock = cuppingBlock('', '<h3>常见误区</h3>');
  CUPPING_MYTHS.forEach((m) => {
    mythBlock.innerHTML += '<div class="cup-quote"><b>误区：</b>' + escapeHtml(m.myth) + '<br><b>正解：</b>' + escapeHtml(m.fact) + '</div>';
  });
  box.appendChild(mythBlock);

  box.appendChild(cuppingBlock('cup-warn', '<h3>出现这些情况，立即停止并就医</h3><p>留罐中若出现剧烈疼痛、灼热感、头晕、心慌、恶心、面色苍白、出冷汗，应立即起罐，让患者平卧休息，必要时呼叫急救。起罐后若出现较大水疱、破溃、红肿热痛加重或发热，应保护创面、避免自行挑破，及时就医。</p>'));
}

function renderCuppingQuiz(box) {
  const q = state.cuppingQuiz;
  if (!q) { state.cuppingQuiz = makeCuppingQuiz(); renderCupping(); return; }
  const wrap = document.createElement('div');
  wrap.className = 'mn-quiz';
  const h = document.createElement('h3');
  h.textContent = '拔罐小测';
  wrap.appendChild(h);

  const qdiv = document.createElement('div');
  qdiv.className = 'q-comp';
  qdiv.textContent = q.q;
  wrap.appendChild(qdiv);

  const optList = document.createElement('div');
  optList.className = 'opt-list';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'mn-opt';
    if (q.answered) {
      if (i === q.answer) btn.classList.add('correct');
      else if (i === q.picked) btn.classList.add('wrong');
    }
    btn.textContent = opt;
    btn.addEventListener('click', () => answerCuppingQuiz(i));
    optList.appendChild(btn);
  });
  wrap.appendChild(optList);

  const note = document.createElement('div');
  note.className = 'mn-quiz-note' + (q.answered ? (q.picked === q.answer ? ' ok' : ' bad') : '');
  note.textContent = q.answered
    ? (q.picked === q.answer ? '✓ 答对了！' : '✗ 再想想。') + q.explain
    : '点击选项作答，答后给出解析。';
  wrap.appendChild(note);

  if (q.answered) wrap.appendChild(createButton('下一题', 'menu-btn', () => { state.cuppingQuiz = makeCuppingQuiz(); renderCupping(); }));
  box.appendChild(wrap);
}

function answerCuppingQuiz(picked) {
  const q = state.cuppingQuiz;
  if (!q || q.answered) return;
  q.answered = true;
  q.picked = picked;
  renderCupping();
}

/* ---------- 手动拔罐（交互模拟，非真实操作） ---------- */

const CUPPING_PARTS = [
  { name: '肩背', note: '肌肉丰厚，常用于风寒湿痹、肩颈痛、感冒', risk: '低', good: true },
  { name: '腰骶', note: '腰为肾之府，常用于腰腿痛', risk: '低', good: true },
  { name: '腹部', note: '中脘、天枢等；壁薄，需轻吸短留', risk: '中', good: false },
  { name: '四肢', note: '肌肉或脂肪较厚处可走罐', risk: '中', good: true },
  { name: '骨突/皮肤薄处', note: '骨突明显、皮肤薄、血管浅表，不宜强吸', risk: '高', good: false },
];

// 画布模拟用：人体背部/前臂示意图上的关键点（仅示意，不作诊断依据）
const CUPPING_CANVAS_POINTS = [
  { id: 'dazhui', name: '大椎', part: '肩背', risk: '低', good: true, note: '背中线第 7 椎棘突下；风寒湿痹、感冒、肩颈痛' },
  { id: 'lungshu', name: '肺俞', part: '肩背', risk: '低', good: true, note: '第 3 椎棘突下旁 1.5 寸；咳嗽、哮喘' },
  { id: 'shanyu', name: '肾俞', part: '腰骶', risk: '低', good: true, note: '第 2 腰椎棘突下旁 1.5 寸；腰腿痛' },
  { id: 'xianzhu', name: '膈俞', part: '腰骶', risk: '中', good: true, note: '第 7 椎棘突下旁 1.5 寸；胃脘痛、胸闷' },
  { id: 'zhongwan', name: '中脘', part: '腹部', risk: '中', good: false, note: '胸骨与脐连线中点；胃脘痛，腹壁薄需轻吸短留' },
  { id: 'tiantu', name: '天枢', part: '腹部', risk: '中', good: false, note: '脐旁 2 寸；泄泻，脐中（神阙）不留罐' },
  { id: 'guanyuan', name: '关元', part: '腹部', risk: '高', good: false, note: '脐下 3 寸；孕妇腹部禁用，经期量多者慎用' },
  { id: 'yanglingquan', name: '阳陵泉', part: '四肢', risk: '中', good: true, note: '胫骨外上方、膝盖下 7 寸；膝痛、湿痹' },
];

function openCuppingManual() {
  if (cuppingManualTimer) { clearTimeout(cuppingManualTimer); cuppingManualTimer = null; }
  state.cuppingManual = { step: 'part', point: null, tool: null, suction: 'medium', minutes: 10, done: false, result: null };
  renderCupping();
}

function renderCuppingManual(box) {
  const m = state.cuppingManual;
  if (!m) { state.cuppingManual = { step: 'part', point: null, tool: null, suction: 'medium', minutes: 10, done: false, result: null, canvas: null }; renderCupping(); return; }

  const wrap = document.createElement('div');
  wrap.className = 'cup-manual';

  if (m.step === 'part') renderCuppingManualStep1(wrap, m);
  else if (m.step === 'canvas') renderCuppingManualCanvas(wrap, m);
  else if (m.step === 'tool') renderCuppingManualStep2(wrap, m);
  else if (m.step === 'time') renderCuppingManualStep3(wrap, m);
  else if (m.step === 'apply') renderCuppingManualStep4(wrap, m);
  else renderCuppingManualStep5(wrap, m);
  box.appendChild(wrap);
}

// 插入到 cuppingManualJudge 之前
const CUPPING_CANVAS_WIDTH = 520;
const CUPPING_CANVAS_HEIGHT = 320;

function renderCuppingManualCanvas(wrap, m) {
  const blk = cuppingBlock('', '<h3>手动拔罐 · 第 2 步：在人体图上点选施罐部位</h3><p style="font-size:14px;">已选部位：<b>' + escapeHtml(m.point) + '</b>。请在下方人体示意图上点击穴位放置罐具（可放置多罐），点击已放置的罐可移除。放置完毕后点击「下一步」。</p>');
  wrap.appendChild(blk);

  const canvasWrap = document.createElement('div');
  canvasWrap.className = 'cup-canvas-wrap';
  const canvas = document.createElement('canvas');
  canvas.width = CUPPING_CANVAS_WIDTH;
  canvas.height = CUPPING_CANVAS_HEIGHT;
  canvas.className = 'cup-canvas';
  canvasWrap.appendChild(canvas);
  wrap.appendChild(canvasWrap);

  const tip = document.createElement('div');
  tip.className = 'cup-canvas-tip';
  tip.textContent = '点击图上穴位放置罐具；点击已放置的罐移除。';
  wrap.appendChild(tip);

  const ctx = canvas.getContext('2d');
  const pts = CUPPING_CANVAS_POINTS.filter(p => p.part === m.point);

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // 背景：浅纸色
    ctx.fillStyle = '#f7f3ec';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 人体轮廓（示意）：头+颈+肩+躯干，督脉中线与膀胱经两侧
    ctx.strokeStyle = '#b8a88e';
    ctx.lineWidth = 1.4;
    ctx.lineCap = 'round';
    const cx = canvas.width / 2;
    const cy = canvas.height * 0.5;

    // 躯干
    ctx.beginPath();
    ctx.ellipse(cx, cy, canvas.width * 0.26, canvas.height * 0.42, 0, 0, Math.PI * 2);
    ctx.stroke();
    // 肩部
    ctx.beginPath();
    ctx.ellipse(cx - canvas.width * 0.20, canvas.height * 0.26, canvas.width * 0.10, canvas.height * 0.09, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + canvas.width * 0.20, canvas.height * 0.26, canvas.width * 0.10, canvas.height * 0.09, 0, 0, Math.PI * 2);
    ctx.stroke();
    // 颈部
    ctx.beginPath();
    ctx.moveTo(cx - canvas.width * 0.04, canvas.height * 0.16);
    ctx.lineTo(cx - canvas.width * 0.04, canvas.height * 0.24);
    ctx.lineTo(cx + canvas.width * 0.04, canvas.height * 0.24);
    ctx.lineTo(cx + canvas.width * 0.04, canvas.height * 0.16);
    ctx.closePath();
    ctx.stroke();
    // 头部
    ctx.beginPath();
    ctx.arc(cx, canvas.height * 0.11, canvas.width * 0.06, 0, Math.PI * 2);
    ctx.stroke();
    // 督脉中线
    ctx.beginPath();
    ctx.moveTo(cx, canvas.height * 0.17);
    ctx.lineTo(cx, canvas.height * 0.82);
    ctx.stroke();
    // 膀胱经两侧（背俞穴所在）
    ctx.beginPath();
    ctx.moveTo(cx - canvas.width * 0.13, canvas.height * 0.26);
    ctx.lineTo(cx - canvas.width * 0.13, canvas.height * 0.82);
    ctx.moveTo(cx + canvas.width * 0.13, canvas.height * 0.26);
    ctx.lineTo(cx + canvas.width * 0.13, canvas.height * 0.82);
    ctx.stroke();

    // 穴位点
    pts.forEach(p => {
      const pos = pointPos(p.id);
      const placed = m.canvas.marks.find(x => x.id === p.id);
      const riskColor = p.risk === '低' ? '#4a7c59' : p.risk === '中' ? '#a86a1c' : '#9e3b32';

      // 穴位外环
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 10, 0, Math.PI * 2);
      ctx.fillStyle = placed ? '#ffffff' : '#f7f3ec';
      ctx.fill();
      ctx.strokeStyle = riskColor;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // 穴位内点
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, placed ? 6 : 4.5, 0, Math.PI * 2);
      ctx.fillStyle = riskColor;
      ctx.fill();

      // 穴位名称标签
      ctx.fillStyle = '#5a5048';
      ctx.font = '11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(p.name, pos.x, pos.y - 16);

      if (placed) {
        ctx.fillStyle = '#fff';
        ctx.font = '9px sans-serif';
        ctx.fillText('罐', pos.x, pos.y + 3);
      }
    });
  }

  function pointPos(id) {
    const idx = pts.findIndex(p => p.id === id);
    const row = Math.floor(idx / 2);
    const col = idx % 2;
    const x = canvas.width * (0.35 + col * 0.30);
    const y = canvas.height * (0.25 + row * 0.18);
    return { x, y };
  }

  function hitTest(mx, my) {
    for (const p of pts) {
      const pos = pointPos(p.id);
      const d = Math.hypot(mx - pos.x, my - pos.y);
      if (d < 14) return p;
    }
    return null;
  }

  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (canvas.width / rect.width);
    const my = (e.clientY - rect.top) * (canvas.height / rect.height);
    const p = hitTest(mx, my);
    if (!p) return;
    const existing = m.canvas.marks.find(x => x.id === p.id);
    if (existing) {
      m.canvas.marks = m.canvas.marks.filter(x => x.id !== p.id);
      tip.textContent = '已移除 ' + p.name + ' 处的罐具。';
    } else {
      m.canvas.marks.push({ id: p.id, name: p.name, part: p.part, risk: p.risk, good: p.good });
      tip.textContent = '已在 ' + p.name + ' 处放置罐具。';
    }
    draw();
  });

  draw();

  const info = document.createElement('div');
  info.className = 'cup-block cup-ok';
  info.innerHTML = '<h3>放置说明</h3><p>绿色点为风险较低、肌肉丰厚处；橙色点为风险中等；红色点为高风险（骨突/皮肤薄/血管丰富）。点击穴位放置罐具，可放置多罐；点击已放置的罐可移除。放置完毕后点击「下一步」。</p>';
  wrap.appendChild(info);

  cuppingManualNav(wrap, { label: '← 上一步', fn: function () { m.step = 'part'; renderCupping(); } }, { label: '下一步：选罐具 →', fn: function () { m.step = 'tool'; renderCupping(); } });
}


function cuppingManualNav(wrap, prev, next) {
  const row = document.createElement('div');
  row.className = 'btn-row cup-nav';
  if (prev) row.appendChild(createButton(prev.label, 'menu-btn', prev.fn));
  if (next) row.appendChild(createButton(next.label, 'menu-btn primary', next.fn));
  wrap.appendChild(row);
}

function renderCuppingManualStep1(wrap, m) {
  const blk = cuppingBlock('', '<h3>手动拔罐 · 第 1 步：选择施罐部位</h3><p style="font-size:14px;">模拟选择施罐部位。部位不同，皮肤厚薄、血管深浅不同，罐印与耐受度也会有差异。请按真实操作习惯评估，切勿照搬至患者。</p>');
  wrap.appendChild(blk);
  const grid = document.createElement('div');
  grid.className = 'cup-grid';
  CUPPING_PARTS.forEach((p) => {
    const card = document.createElement('div');
    card.className = 'cup-card';
    const riskCls = p.risk === '低' ? 'cup-badge-ok' : (p.risk === '中' ? 'cup-badge-mid' : 'cup-badge-bad');
    card.innerHTML = '<h4>' + escapeHtml(p.name) + '<span class="' + riskCls + '">风险 ' + p.risk + '</span></h4>' +
      '<p>' + escapeHtml(p.note) + '</p>';
    card.addEventListener('click', () => {
      m.point = p.name;
      m.result = null;
      m.canvas = { marks: [], selectedTool: null };
      if (cuppingManualTimer) { clearTimeout(cuppingManualTimer); cuppingManualTimer = null; }
      m.step = 'canvas';
      renderCupping();
    });
    grid.appendChild(card);
  });
  wrap.appendChild(grid);
  cuppingManualNav(wrap, null, { label: '下一步：选罐具 →', fn: function () { m.step = 'tool'; renderCupping(); } });
}

function renderCuppingManualStep2(wrap, m) {
  const blk = cuppingBlock('', '<h3>手动拔罐 · 第 2 步：选择罐具</h3><p style="font-size:14px;">已选部位：<b>' + escapeHtml(m.point) + '</b>。选择罐具。家庭与教学常用抽气罐，火罐须由专业医护操作。</p>');
  wrap.appendChild(blk);
  const tools = [
    { name: '玻璃罐', note: '透明，便于观察罐印；火罐、抽气均可，需防烫' },
    { name: '抽气罐', note: '无明火、负压可调，相对安全，适合教学与家庭' },
    { name: '硅胶罐', note: '负压温和、柔软，适合体弱者与走罐' },
    { name: '竹罐', note: '多用于药罐，须由专业机构操作' },
  ];
  const grid = document.createElement('div');
  grid.className = 'cup-grid';
  tools.forEach((t) => {
    const card = document.createElement('div');
    card.className = 'cup-card';
    card.innerHTML = '<h4>' + escapeHtml(t.name) + '</h4><p>' + escapeHtml(t.note) + '</p>';
    card.addEventListener('click', () => {
      m.tool = t.name;
      m.step = 'time';
      renderCupping();
    });
    grid.appendChild(card);
  });
  wrap.appendChild(grid);
  cuppingManualNav(wrap, { label: '← 上一步', fn: function () { m.step = 'part'; renderCupping(); } }, { label: '下一步：负压与时长 →', fn: function () { m.step = 'time'; renderCupping(); } });
}

function renderCuppingManualStep3(wrap, m) {
  const blk = cuppingBlock('', '<h3>手动拔罐 · 第 3 步：负压与留罐时长</h3><p style="font-size:14px;">已选罐具：<b>' + escapeHtml(m.tool) + '</b>。调节负压与留罐时长。负压越大、留罐越久，罐印越深，水疱与损伤风险越高。</p>');
  wrap.appendChild(blk);

  const sucWrap = document.createElement('div');
  sucWrap.className = 'cup-block';
  sucWrap.innerHTML = '<h3>负压</h3>';
  const sucRow = document.createElement('div');
  sucRow.className = 'cup-chips';
  [['light', '轻'], ['medium', '中'], ['heavy', '重']].forEach((pair) => {
    const id = pair[0], label = pair[1];
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cup-chip' + (m.suction === id ? ' active' : '');
    b.textContent = label + (id === 'light' ? '吸' : id === 'medium' ? '吸' : '吸');
    b.addEventListener('click', () => { m.suction = id; renderCupping(); });
    sucRow.appendChild(b);
  });
  sucWrap.appendChild(sucRow);
  wrap.appendChild(sucWrap);

  const minWrap = document.createElement('div');
  minWrap.className = 'cup-block';
  minWrap.innerHTML = '<h3>留罐时长（分钟）</h3>';
  const minRow = document.createElement('div');
  minRow.className = 'cup-chips';
  [5, 10, 15, 20].forEach((min) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cup-chip' + (m.minutes === min ? ' active' : '');
    b.textContent = min + ' 分';
    b.addEventListener('click', () => { m.minutes = min; renderCupping(); });
    minRow.appendChild(b);
  });
  minWrap.appendChild(minRow);
  wrap.appendChild(minWrap);

  const warn = cuppingBlock('cup-warn', '<h3>提示</h3><p>成人常规留罐 10–15 分钟，儿童、年老体弱者 5–10 分钟；留罐 20 分钟以上、重负压、皮肤薄处均属高风险，仅用于演示警示。</p>');
  wrap.appendChild(warn);

  cuppingManualNav(wrap, { label: '← 上一步', fn: function () { m.step = 'tool'; renderCupping(); } }, { label: '下一步：开始拔罐 →', fn: function () { m.step = 'apply'; renderCupping(); } });
}

function renderCuppingManualStep4(wrap, m) {
  const blk = cuppingBlock('', '<h3>手动拔罐 · 第 4 步：吸附与留罐</h3><p style="font-size:14px;">部位：<b>' + escapeHtml(m.point) + '</b>，罐具：<b>' + escapeHtml(m.tool) + '</b>，负压：<b>' + (m.suction === 'light' ? '轻吸' : m.suction === 'medium' ? '中吸' : '重吸') + '</b>，留罐：<b>' + m.minutes + ' 分钟</b>。已放置罐具：<b>' + ((m.canvas && m.canvas.marks && m.canvas.marks.length) ? m.canvas.marks.map(x => x.name).join('、') : '无') + '</b>。</p>');
  wrap.appendChild(blk);

  const canvasWrap = document.createElement('div');
  canvasWrap.className = 'cup-canvas-wrap';
  const canvas = document.createElement('canvas');
  canvas.width = CUPPING_CANVAS_WIDTH;
  canvas.height = CUPPING_CANVAS_HEIGHT;
  canvas.className = 'cup-canvas';
  canvasWrap.appendChild(canvas);
  wrap.appendChild(canvasWrap);

  const tip = document.createElement('div');
  tip.className = 'cup-canvas-tip';
  tip.textContent = '吸附中…';
  wrap.appendChild(tip);

  const ctx = canvas.getContext('2d');
  const cx = canvas.width / 2;
  const cy = canvas.height * 0.5;

  function drawBody() {
    ctx.strokeStyle = '#b8a88e';
    ctx.lineWidth = 1.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.ellipse(cx, cy, canvas.width * 0.26, canvas.height * 0.42, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx - canvas.width * 0.20, canvas.height * 0.26, canvas.width * 0.10, canvas.height * 0.09, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + canvas.width * 0.20, canvas.height * 0.26, canvas.width * 0.10, canvas.height * 0.09, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - canvas.width * 0.04, canvas.height * 0.16);
    ctx.lineTo(cx - canvas.width * 0.04, canvas.height * 0.24);
    ctx.lineTo(cx + canvas.width * 0.04, canvas.height * 0.24);
    ctx.lineTo(cx + canvas.width * 0.04, canvas.height * 0.16);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, canvas.height * 0.11, canvas.width * 0.06, 0, Math.PI * 2);
    ctx.stroke();
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#f7f3ec';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawBody();

    const pts = (m.canvas && m.canvas.marks) ? m.canvas.marks : [];
    pts.forEach(mk => {
      const pt = CUPPING_CANVAS_POINTS.find(p => p.id === mk.id);
      if (!pt) return;
      const pidx = pts.findIndex(x => x.id === pt.id);
      const row = Math.floor(pidx / 2);
      const col = pidx % 2;
      const x = canvas.width * (0.35 + col * 0.30);
      const y = canvas.height * (0.25 + row * 0.18);
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(124, 82, 54, .25)';
      ctx.fill();
      ctx.strokeStyle = mk.risk === '高' ? '#9e3b32' : '#6f4b2e';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#5a5048';
      ctx.font = '10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(mk.name, x, y - 26);
    });

    if (m.cuppingLeftSec != null) {
      ctx.fillStyle = '#9e3b32';
      ctx.font = 'bold 18px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('留罐倒计时 ' + m.cuppingLeftSec + ' 秒', cx, cy + canvas.height * 0.30);
    }
  }

  const btnWrap = document.createElement('div');
  btnWrap.className = 'cup-nav';
  btnWrap.style.justifyContent = 'center';
  const startBtn = document.createElement('button');
  startBtn.type = 'button';
  startBtn.className = 'menu-btn primary cup-start-btn';
  startBtn.textContent = (m.canvas && m.canvas.marks && m.canvas.marks.length) ? '▶ 吸附并开始留罐（' + m.canvas.marks.length + ' 罐）' : '▶ 吸附并开始留罐（暂无罐具）';
  startBtn.disabled = !(m.canvas && m.canvas.marks && m.canvas.marks.length);
  let tick = null;
  startBtn.addEventListener('click', () => {
    if (!m.canvas || !m.canvas.marks || !m.canvas.marks.length) { toast('请先在人体图上点选穴位放置罐具'); return; }
    if (cuppingManualTimer) clearInterval(cuppingManualTimer);
    m.done = false;
    m.cuppingLeftSec = Math.min(m.minutes, 10);
    m.step = 'apply';
    renderCupping();
    tip.textContent = '留罐中，请勿移动罐具…';
    cuppingManualTimer = setInterval(() => {
      if (!state.cuppingManual || state.cuppingManual.step !== 'apply') { clearInterval(cuppingManualTimer); cuppingManualTimer = null; return; }
      m.cuppingLeftSec--;
      if (m.cuppingLeftSec <= 0) {
        clearInterval(cuppingManualTimer);
        cuppingManualTimer = null;
        state.cuppingManual.done = true;
        state.cuppingManual.result = cuppingManualJudge(state.cuppingManual);
        state.cuppingManual.step = 'done';
        if (state.screen === 'cupping' && state.cuppingMode === 'manual') renderCupping();
        return;
      }
      renderCupping();
    }, 1000);
    tick = cuppingManualTimer;
  });
  btnWrap.appendChild(startBtn);
  wrap.appendChild(btnWrap);

  draw();
}

function cuppingManualJudge(m) {
  const heavy = m.suction === 'heavy';
  const highMin = m.minutes >= 20;
  const marks = (m.canvas && m.canvas.marks) ? m.canvas.marks : [];
  const riskyCount = marks.filter(x => !x.good).length;
  const highRisk = marks.some(x => x.risk === '高');
  const score = (heavy ? 3 : m.suction === 'medium' ? 2 : 1) + (m.minutes === 5 ? 1 : m.minutes === 10 ? 2 : m.minutes === 15 ? 3 : 4) + (riskyCount * 2) + (highRisk ? 2 : 0) + (marks.length >= 4 ? 1 : 0);
  const marksDesc = marks.length ? marks.map(x => x.name).join('、') : '无';
  if (score >= 10) {
    return { level: 'danger', title: '深紫 · 超时/水疱风险', verdict: '罐印深紫、超时，易起水疱、破溃、感染，必须避免。', desc: '重负压、长留罐叠加皮肤薄或高风险部位（' + marksDesc + '），易造成局部损伤。应立即起罐，出现水疱或破溃需保持清洁、避免自行挑破，必要时就医处理。' };
  }
  if (score >= 7) {
    return { level: 'warn', title: '紫红偏暗 · 偏强', verdict: '罐印紫红偏暗，接近常规留罐上限，需密切观察。', desc: '留罐偏长或负压偏强，或施罐部位风险较高（' + marksDesc + '）。建议缩短时长、降低负压，儿童、年老体弱及皮肤敏感者应控制在 5–10 分钟。' };
  }
  return { level: 'safe', title: '淡红至潮红 · 常规', verdict: '罐印淡红至潮红，属常规留罐反应。', desc: '留罐时间与负压在常规范围内，施罐部位风险较低（' + marksDesc + '）。起罐后局部潮红一般 3–7 天逐渐吸收，注意保暖、避免立即洗冷水澡与用力搓揉。' };
}

function renderCuppingManualStep5(wrap, m) {
  const info = m.result || { level: 'safe', title: '淡红至潮红 · 常规', verdict: '罐印淡红至潮红，属常规留罐反应。', desc: '请按操作流程起罐。' };
  const marks = (m.canvas && m.canvas.marks) ? m.canvas.marks : [];
  const blk = cuppingBlock('', '<h3>手动拔罐 · 第 5 步：起罐与罐印评价</h3><p style="font-size:14px;">已吸附并留罐 <b>' + m.minutes + ' 分钟</b>，罐具 <b>' + escapeHtml(m.tool) + '</b>，负压 <b>' + (m.suction === 'light' ? '轻吸' : m.suction === 'medium' ? '中吸' : '重吸') + '</b>。模拟起罐，查看罐印与专业评价。</p>');
  wrap.appendChild(blk);

  const canvasWrap = document.createElement('div');
  canvasWrap.className = 'cup-canvas-wrap';
  const canvas = document.createElement('canvas');
  canvas.width = CUPPING_CANVAS_WIDTH;
  canvas.height = CUPPING_CANVAS_HEIGHT;
  canvas.className = 'cup-canvas';
  canvasWrap.appendChild(canvas);
  wrap.appendChild(canvasWrap);

  const legend = document.createElement('div');
  legend.className = 'cup-canvas-legend';
  legend.innerHTML = '<span><i class="g"></i>低风险</span><span><i class="m"></i>中风险</span><span><i class="b"></i>高风险</span>';
  wrap.appendChild(legend);

  const ctx = canvas.getContext('2d');
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#f7f3ec';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#b8a88e';
    ctx.lineWidth = 1.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    const cx = canvas.width / 2;
    const cy = canvas.height * 0.5;
    ctx.ellipse(cx, cy, canvas.width * 0.26, canvas.height * 0.42, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx - canvas.width * 0.20, canvas.height * 0.26, canvas.width * 0.10, canvas.height * 0.09, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + canvas.width * 0.20, canvas.height * 0.26, canvas.width * 0.10, canvas.height * 0.09, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - canvas.width * 0.04, canvas.height * 0.16);
    ctx.lineTo(cx - canvas.width * 0.04, canvas.height * 0.24);
    ctx.lineTo(cx + canvas.width * 0.04, canvas.height * 0.24);
    ctx.lineTo(cx + canvas.width * 0.04, canvas.height * 0.16);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, canvas.height * 0.11, canvas.width * 0.06, 0, Math.PI * 2);
    ctx.stroke();

    const riskColor = (r) => r === '低' ? '#4a7c59' : r === '中' ? '#a86a1c' : '#9e3b32';
    const ink = (lvl) => lvl === 'danger' ? '#6d2b4f' : lvl === 'warn' ? '#8a4265' : '#b46680';
    (m.canvas && m.canvas.marks ? m.canvas.marks : []).forEach((mk, i) => {
      const pt = CUPPING_CANVAS_POINTS.find(p => p.id === mk.id);
      if (!pt) return;
      const row = Math.floor(i / 2);
      const col = i % 2;
      const x = canvas.width * (0.35 + col * 0.30);
      const y = canvas.height * (0.25 + row * 0.18);
      ctx.beginPath();
      ctx.arc(x, y, 24, 0, Math.PI*2);
      ctx.fillStyle = 'rgba(124, 82, 54, .20)';
      ctx.fill();
      ctx.strokeStyle = riskColor(mk.risk);
      ctx.lineWidth = 2;
      ctx.stroke();
      // 罐印（圆）
      ctx.beginPath();
      ctx.arc(x, y, 18, 0, Math.PI*2);
      ctx.fillStyle = 'rgba(110, 40, 60, .55)';
      ctx.fill();
      ctx.strokeStyle = ink(info.level);
      ctx.lineWidth = 3;
      ctx.stroke();
      // 时间/层级文字
      ctx.fillStyle = '#3a2e22';
      ctx.font = '11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(mk.name + '·' + m.minutes + '分', x, y + 34);
    });
  }
  draw();

  const resWrap = document.createElement('div');
  resWrap.className = 'cup-sim-result';
  resWrap.innerHTML = '<b>' + m.minutes + ' 分钟 · ' + escapeHtml(info.title) + '</b><br><span class="' + (info.level === 'danger' ? 'cup-bad' : info.level === 'warn' ? 'cup-mid' : 'cup-ok') + '">' + escapeHtml(info.verdict) + '</span><br>' + escapeHtml(info.desc);
  wrap.appendChild(resWrap);

  // 施罐点与风险明细
  const detail = document.createElement('div');
  detail.className = 'cup-block';
  detail.innerHTML = '<h3>施罐点明细</h3>';
  const rows = document.createElement('div');
  rows.className = 'cup-canvas-legend';
  (m.canvas && m.canvas.marks ? m.canvas.marks : []).forEach((mk, i) => {
    rows.innerHTML += '<span><i class="' + (mk.risk === '低' ? 'g' : mk.risk === '中' ? 'm' : 'b') + '"></i>' + escapeHtml(mk.name) + '（' + escapeHtml(mk.part) + ' · 风险' + escapeHtml(mk.risk) + '）</span>';
  });
  if (!marks.length) rows.innerHTML += '<span>无</span>';
  detail.appendChild(rows);
  wrap.appendChild(detail);

  const warn = cuppingBlock('cup-warn', '<h3>安全底线与下一步建议</h3><p>本步为交互模拟，罐印仅供示意，不替代真实诊疗。火罐、刺络拔罐、药罐、针罐等须由专业医护操作；出现水疱、破溃、红肿热痛加重或全身不适，应立即停止并就医。' + (info.level === 'danger' ? '<b>本案风险高：</b>应立即起罐并评估，水疱/破溃需就医处理。' : info.level === 'warn' ? '<b>本案需观察：</b>建议减低负压/时长，留罐后勿搓揉、保暖。' : '<b>本案常规：</b>起罐后保暖，潮红一般 3–7 天吸收。')) + '</p>';
  wrap.appendChild(warn);

  const row = document.createElement('div');
  row.className = 'btn-row';
  row.appendChild(createButton('重新拔罐', 'menu-btn', () => openCuppingManual()));
  row.appendChild(createButton('返回辨证施罐', 'menu-btn', () => { state.cuppingMode = 'home'; renderCupping(); }));
  wrap.appendChild(row);
}

/* ---------- 提示条 ---------- */
let toastTimer = null;
function toast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ---------- 启动 ---------- */
document.addEventListener('DOMContentLoaded', () => {
  $('diag-next').addEventListener('click', nextDiagnosis);
  $('syn-confirm').addEventListener('click', confirmSyndrome);
  ['disease-input', 'syn-input', 'method-input'].forEach((id) => {
    const el = $(id);
    if (!el) return;
    el.addEventListener('input', () => {
      if (id === 'disease-input') state.diseaseText = el.value;
      else if (id === 'syn-input') state.syndromeText = el.value;
      else state.methodText = el.value;
      const fb = $('syn-feedback');
      if (fb) fb.innerHTML = '';
      checkSyndromeReady();
    });
  });
  $('prescription-confirm').addEventListener('click', confirmPrescription);
  const formulaConfirm = $('formula-confirm');
  if (formulaConfirm) formulaConfirm.addEventListener('click', confirmFormula);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && state.screen === 'diagnose') {
      const input = $('ask-input');
      if (input && document.activeElement === input) { e.preventDefault(); sendAsk(); }
      return;
    }
    if (e.key === 'Enter' && state.screen === 'syndromes' && !$('syn-confirm').disabled) {
      const el = document.activeElement;
      if (el && ['disease-input', 'syn-input', 'method-input'].indexOf(el.id) >= 0) {
        e.preventDefault();
        confirmSyndrome();
      }
    }
    if (e.key === 'Enter' && state.screen === 'prescription' && document.activeElement === $('formula-input')) {
      e.preventDefault();
      confirmFormula();
    }
  });
  $('cases-back').addEventListener('click', () => showScreen('menu'));
  $('syn-back').addEventListener('click', () => { state.fourDiagnosisStage = 4; renderFourDiagnosis(); showScreen('diagnose'); });
  $('prescription-back').addEventListener('click', () => { renderSyndromes(); showScreen('syndromes'); });
  $('library-back').addEventListener('click', () => showScreen('menu'));
  $('mn-back').addEventListener('click', () => showScreen('menu'));
  $('mn-quiz').addEventListener('click', startMnemonicQuiz);
  $('add-back').addEventListener('click', () => showScreen('menu'));
  $('herbexam-back').addEventListener('click', () => showScreen('menu'));
  $('acu-back').addEventListener('click', () => showScreen('menu'));
  $('practice-back').addEventListener('click', () => showScreen('menu'));
  $('cupping-back').addEventListener('click', () => {
    if (cuppingSimTimer) { clearTimeout(cuppingSimTimer); cuppingSimTimer = null; }
    if (cuppingManualTimer) { clearTimeout(cuppingManualTimer); cuppingManualTimer = null; }
    showScreen('menu');
  });
  const herbSearch = $('herb-search');
  if (herbSearch) {
    herbSearch.addEventListener('input', () => {
      state.herbQuery = herbSearch.value;
      if (herbSearch.value.trim()) state.herbLetter = 'all';
      renderHerbLetters();
      renderHerbPool();
    });
  }
  $('menu-back2').addEventListener('click', () => { renderCaseList(); showScreen('cases'); });
  // 随时退出当前案例：四诊 / 辨证 / 开方 / 结算 / 择案 各屏幕均有「退出案例」按钮
  ['exit-case-btn', 'exit-case-btn-syn', 'exit-case-btn-rx', 'exit-case-btn-result', 'exit-case-btn-cases'].forEach((id) => {
    const el = $(id);
    if (el) el.addEventListener('click', exitCase);
  });
  initMenu();
  showScreen('menu');
});
