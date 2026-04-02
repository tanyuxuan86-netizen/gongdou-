/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  Share2, 
  Heart, 
  MessageCircle, 
  Bookmark, 
  Crown, 
  ShieldCheck, 
  Sparkles,
  ArrowRight,
  History,
  Sword,
  Gem
} from 'lucide-react';

// --- Types ---
interface Option {
  text: string;
  score: number;
}

interface Question {
  id: number;
  stage: '初入宫廷' | '锋芒初露' | '权欲巅峰';
  title: string;
  options: Option[];
}

interface Result {
  level: string;
  title: string;
  description: string;
  advice: string;
  image: string;
}

// --- Data ---
const QUESTIONS: Question[] = [
  // 第一阶段：初入宫廷 (1-10)
  {
    id: 1,
    stage: '初入宫廷',
    title: "殿选之时，前排秀女因失仪被逐，此时轮到你上前，你会？",
    options: [
      { text: "惊慌失措，下意识抬头张望", score: 5 }, // 愚蠢
      { text: "眼观鼻鼻观心，步履稳健如常", score: 15 }, // 稳重
      { text: "悄悄整理鬓角，务求容颜完美", score: 25 }, // 野心
      { text: "心中默念佛经，祈求平安无事", score: 10 }, // 善良
    ]
  },
  {
    id: 2,
    stage: '初入宫廷',
    title: "掌事姑姑分配住处，将你分到了偏僻阴冷的碎玉轩，你会？",
    options: [
      { text: "当场抱怨住处简陋，不如家中", score: 5 },
      { text: "含笑谢过姑姑，私下塞个厚红包", score: 20 }, // 心机
      { text: "安之若素，认为清净也是福气", score: 10 },
      { text: "观察四周地形，思索如何引圣驾路过", score: 25 },
    ]
  },
  {
    id: 3,
    stage: '初入宫廷',
    title: "同住的秀女言语讥讽你出身寒微，你会？",
    options: [
      { text: "掩面哭泣，不与她争辩", score: 10 },
      { text: "反唇相讥，揭她家中的短处", score: 5 },
      { text: "记在心里，待日后得势再行清算", score: 20 },
      { text: "淡然一笑，视其为跳梁小丑", score: 15 },
    ]
  },
  {
    id: 4,
    stage: '初入宫廷',
    title: "皇后赏赐众秀女如意，你发现自己的那柄有细微裂痕，你会？",
    options: [
      { text: "大声呼喊，要求更换新的", score: 5 },
      { text: "不露声色，用帕子遮住裂痕", score: 15 },
      { text: "借故摔碎，顺势跪下请罪自责", score: 20 },
      { text: "心疼如意受损，暗自叹息", score: 10 },
    ]
  },
  {
    id: 5,
    stage: '初入宫廷',
    title: "深夜在御花园独处，忽闻笛声，似是皇上驾临，你会？",
    options: [
      { text: "寻声而去，翩翩起舞博君一顾", score: 25 },
      { text: "立刻避开，以免冲撞圣驾", score: 15 },
      { text: "躲在暗处偷看，好奇皇上长相", score: 5 },
      { text: "随声和歌，展现才情却不露面", score: 20 },
    ]
  },
  {
    id: 6,
    stage: '初入宫廷',
    title: "内务府送来的布料被克扣，颜色老旧，你会？",
    options: [
      { text: "去内务府大闹一场，讨回公道", score: 5 },
      { text: "用巧手刺绣掩盖陈旧，化腐朽为神奇", score: 15 },
      { text: "分给宫女，自己穿旧衣示弱博同情", score: 20 },
      { text: "默默穿上，不愿多生事端", score: 10 },
    ]
  },
  {
    id: 7,
    stage: '初入宫廷',
    title: "皇上第一次翻你的牌子，你内心最真实的想法是？",
    options: [
      { text: "终于可以扬眉吐气，压倒众人了", score: 25 },
      { text: "战战兢兢，生怕侍寝出错", score: 10 },
      { text: "这是生存的开始，必须抓住机会", score: 20 },
      { text: "顺其自然，尽到妃嫔本分即可", score: 15 },
    ]
  },
  {
    id: 8,
    stage: '初入宫廷',
    title: "侍寝当晚，皇上问你为何入宫，你会回答？",
    options: [
      { text: "为了家族荣耀，为了侍奉皇上", score: 15 },
      { text: "臣妾自幼仰慕皇上英姿", score: 20 },
      { text: "家中贫寒，入宫混口饭吃", score: 5 },
      { text: "愿得一心人，白首不相离", score: 10 },
    ]
  },
  {
    id: 9,
    stage: '初入宫廷',
    title: "晋封为常在后，昔日欺负你的秀女来巴结你，你会？",
    options: [
      { text: "大度原谅，与她姐妹相称", score: 10 },
      { text: "冷嘲热讽，让她下不来台", score: 5 },
      { text: "表面客气，实则疏远防范", score: 15 },
      { text: "收为己用，让她成为你的眼线", score: 20 },
    ]
  },
  {
    id: 10,
    stage: '初入宫廷',
    title: "你发现贴身丫鬟偷拿你的首饰，你会？",
    options: [
      { text: "直接乱棍打死，以儆效尤", score: 5 },
      { text: "私下询问缘由，若是急用便赠予她", score: 10 },
      { text: "以此为把柄，让她绝对忠诚于你", score: 20 },
      { text: "交给慎刑司按规矩处置", score: 15 },
    ]
  },

  // 第二阶段：锋芒初露 (11-20)
  {
    id: 11,
    stage: '锋芒初露',
    title: "宠妃华贵妃故意让你在烈日下罚跪，你该如何应对？",
    options: [
      { text: "咬牙坚持，直到晕倒在皇上轿辇前", score: 20 },
      { text: "破口大骂华贵妃仗势欺人", score: 5 },
      { text: "默默流泪，展现楚楚可怜之态", score: 10 },
      { text: "派人去请皇后或太后出面调解", score: 15 },
    ]
  },
  {
    id: 12,
    stage: '锋芒初露',
    title: "皇上连续三日宿在你处，后宫怨声载道，你会？",
    options: [
      { text: "变本加厉，独占圣宠", score: 25 },
      { text: "主动劝皇上去其他姐妹处坐坐", score: 15 },
      { text: "装病避宠，平息众怒", score: 20 },
      { text: "洋洋得意，四处炫耀", score: 5 },
    ]
  },
  {
    id: 13,
    stage: '锋芒初露',
    title: "你怀有身孕，却发现安胎药中被人掺了红花，你会？",
    options: [
      { text: "惊慌失措，大喊大叫", score: 5 },
      { text: "秘而不宣，借此机会反杀幕后黑手", score: 25 },
      { text: "立刻禀报皇上，要求严查", score: 15 },
      { text: "换掉药方，暗中保护胎儿", score: 10 },
    ]
  },
  {
    id: 14,
    stage: '锋芒初露',
    title: "皇后邀请你加入她的阵营对付宠妃，你会？",
    options: [
      { text: "立刻答应，寻求靠山", score: 15 },
      { text: "婉言谢绝，保持中立", score: 10 },
      { text: "表面答应，实则两头下注", score: 20 },
      { text: "向宠妃告密，博取宠妃信任", score: 25 },
    ]
  },
  {
    id: 15,
    stage: '锋芒初露',
    title: "你的好姐妹背叛了你，投靠了你的敌人，你会？",
    options: [
      { text: "伤心欲绝，从此不再相信任何人", score: 10 },
      { text: "当众扇她耳光，断绝关系", score: 5 },
      { text: "设局让她在敌人面前失信", score: 25 },
      { text: "冷静分析她背叛的原因，寻找弱点", score: 20 },
    ]
  },
  {
    id: 16,
    stage: '锋芒初露',
    title: "皇上生辰，你准备的贺礼被毁，此时你会？",
    options: [
      { text: "当众哭诉有人陷害", score: 5 },
      { text: "即兴赋诗或献舞，化解尴尬", score: 20 },
      { text: "拿出备用的低调贺礼", score: 15 },
      { text: "借口身体不适，提前离席", score: 10 },
    ]
  },
  {
    id: 17,
    stage: '锋芒初露',
    title: "你被诬陷与侍卫有染，证据确凿，你会？",
    options: [
      { text: "百口莫辩，只能以死明志", score: 10 },
      { text: "冷静寻找证据中的漏洞，反咬一口", score: 25 },
      { text: "求皇上相信你的为人", score: 15 },
      { text: "指责诬陷者血口喷人", score: 5 },
    ]
  },
  {
    id: 18,
    stage: '锋芒初露',
    title: "你晋升为嫔位，拥有了一宫之主的权力，你会？",
    options: [
      { text: "严厉管教下人，树立威信", score: 15 },
      { text: "广纳贤才，培养自己的势力", score: 20 },
      { text: "开始享受生活，不再参与斗争", score: 10 },
      { text: "打压曾经得罪过你的人", score: 25 },
    ]
  },
  {
    id: 19,
    stage: '锋芒初露',
    title: "皇上对一名新入宫的才女颇为赏识，你会？",
    options: [
      { text: "心生嫉妒，暗中使坏", score: 5 },
      { text: "主动示好，将其收为义妹", score: 20 },
      { text: "冷眼旁观，看她能红多久", score: 15 },
      { text: "向皇上举荐更有才华的人", score: 25 },
    ]
  },
  {
    id: 20,
    stage: '锋芒初露',
    title: "太后对你的表现不满，训斥你狐媚惑主，你会？",
    options: [
      { text: "顶撞太后，说皇上就喜欢你这样", score: 5 },
      { text: "长跪不起，诚恳认错改过", score: 15 },
      { text: "从此吃斋念佛，表现得清心寡欲", score: 20 },
      { text: "向皇上吹枕边风，诉说委屈", score: 25 },
    ]
  },

  // 第三阶段：权欲巅峰 (21-30)
  {
    id: 21,
    stage: '权欲巅峰',
    title: "你的家族因贪污被查，皇上大怒，你会？",
    options: [
      { text: "跪在养心殿外求情，直到昏死", score: 10 },
      { text: "大义灭亲，主动请求严惩家族", score: 25 },
      { text: "利用皇嗣作为筹码，保全家族", score: 20 },
      { text: "与家族划清界限，自保为上", score: 15 },
    ]
  },
  {
    id: 22,
    stage: '权欲巅峰',
    title: "皇上病重，储位之争白热化，你会支持？",
    options: [
      { text: "自己的亲生儿子，不惜一切代价", score: 25 },
      { text: "贤能的皇子，为了国家社稷", score: 15 },
      { text: "最受皇上宠爱的皇子，顺应圣意", score: 20 },
      { text: "谁也不支持，保持中立看戏", score: 10 },
    ]
  },
  {
    id: 23,
    stage: '权欲巅峰',
    title: "你发现皇后在皇上的药里动了手脚，你会？",
    options: [
      { text: "立刻揭发，立下大功", score: 15 },
      { text: "以此威胁皇后，索要更多权力", score: 25 },
      { text: "装作不知道，等皇上驾崩", score: 20 },
      { text: "偷偷换掉药，救皇上一命", score: 10 },
    ]
  },
  {
    id: 24,
    stage: '权欲巅峰',
    title: "一名权臣向你示好，希望与你内外勾结，你会？",
    options: [
      { text: "严词拒绝，忠于皇上", score: 15 },
      { text: "欣然接受，扩大政治势力", score: 25 },
      { text: "虚与委蛇，利用他达成目的", score: 20 },
      { text: "向皇上举报，铲除权臣", score: 5 },
    ]
  },
  {
    id: 25,
    stage: '权欲巅峰',
    title: "皇上驾崩，新皇登基，你成了皇太后，你会？",
    options: [
      { text: "垂帘听政，掌控朝政大权", score: 25 },
      { text: "颐养天年，不再过问世事", score: 10 },
      { text: "扶持母家，让家族长盛不衰", score: 20 },
      { text: "整顿后宫，清算昔日仇敌", score: 15 },
    ]
  },
  {
    id: 26,
    stage: '权欲巅峰',
    title: "新帝对你颇有忌惮，试图削弱你的权力，你会？",
    options: [
      { text: "主动交权，以退为进", score: 20 },
      { text: "联合老臣，施压新帝", score: 25 },
      { text: "哭诉先皇恩德，让新帝难堪", score: 15 },
      { text: "直接退位，出家为尼", score: 5 },
    ]
  },
  {
    id: 27,
    stage: '权欲巅峰',
    title: "你发现新帝并非先皇亲生，这个秘密你会？",
    options: [
      { text: "永远烂在肚子里，保全皇室颜面", score: 15 },
      { text: "作为终极王牌，关键时刻废立皇帝", score: 25 },
      { text: "告诉新帝，以此控制他", score: 20 },
      { text: "公之于天下，引发大乱", score: 5 },
    ]
  },
  {
    id: 28,
    stage: '权欲巅峰',
    title: "回首往事，你觉得这宫廷斗争最有意义的是？",
    options: [
      { text: "至高无上的权力和地位", score: 25 },
      { text: "保护了自己想保护的人", score: 10 },
      { text: "证明了自己的智慧和手段", score: 20 },
      { text: "一切皆是虚妄，唯有孤独永恒", score: 15 },
    ]
  },
  {
    id: 29,
    stage: '权欲巅峰',
    title: "如果可以重来，你还会选择入宫吗？",
    options: [
      { text: "会，我天生属于这权力之巅", score: 25 },
      { text: "不会，只想做个平凡农家女", score: 10 },
      { text: "会，但会用更狠的手段", score: 20 },
      { text: "命运使然，无从选择", score: 15 },
    ]
  },
  {
    id: 30,
    stage: '权欲巅峰',
    title: "最后，你希望后世如何评价你？",
    options: [
      { text: "一代贤后，母仪天下", score: 15 },
      { text: "权倾朝野的铁血女皇", score: 25 },
      { text: "红颜祸水，祸国殃民", score: 5 },
      { text: "一个在深宫中努力活下去的可怜人", score: 10 },
    ]
  }
];

const RESULTS: Result[] = [
  {
    level: "冷宫弃妃",
    title: "冷宫弃妃",
    description: "你在这红墙之内活得太真实，也太天真。不屑于阴谋，却也躲不过暗箭。最终，那一抹红墙成了你余生的全部风景。",
    advice: "若有来生，愿你生在寻常百姓家，岁岁平安。",
    image: "https://images.unsplash.com/photo-1519074063912-ad2d6d51ee57?q=80&w=800&auto=format&fit=crop"
  },
  {
    level: "佛系贵人",
    title: "佛系贵人",
    description: "你不争不抢，在这喧嚣的后宫中守着自己的一方天地。虽无泼天富贵，倒也落得个清净自在。",
    advice: "平平安安便是福，这宫里的风浪，不沾也罢。",
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=800&auto=format&fit=crop"
  },
  {
    level: "后宫团宠",
    title: "后宫团宠",
    description: "你天生自带亲和力，上至太后，下至宫女，无人不喜欢你。皇上更是视你为心尖上的宝贝，万千宠爱集于一身。",
    advice: "保持这份纯真，它是你在这深宫中最坚硬的盔甲。",
    image: "https://images.unsplash.com/photo-1576091160550-2173bdb999ef?q=80&w=800&auto=format&fit=crop"
  },
  {
    level: "蛇蝎宠妃",
    title: "蛇蝎宠妃",
    description: "你美艳动人，却也心狠手辣。为了上位，你不择手段，借力打力。你是皇上最爱的女人，也是后宫最怕的对手。",
    advice: "机关算尽太聪明，反误了卿卿性命。记得给自己留条后路。",
    image: "https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?q=80&w=800&auto=format&fit=crop"
  },
  {
    level: "铁血皇后",
    title: "铁血皇后",
    description: "你是权力的化身，是这后宫真正的主人。你不仅赢得了斗争，更赢得了江山。你的名字，将永远刻在史册之上。",
    advice: "高处不胜寒，这巅峰之上的孤独，唯有你自己懂得。",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop"
  }
];

// --- Components ---

const ProgressBar = ({ current, total }: { current: number; total: number }) => (
  <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden mb-6">
    <motion.div 
      className="bg-red-500 h-full"
      initial={{ width: 0 }}
      animate={{ width: `${(current / total) * 100}%` }}
      transition={{ duration: 0.3 }}
    />
  </div>
);

export default function App() {
  const [step, setStep] = useState<'start' | 'quiz' | 'result'>('start');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [totalScore, setTotalScore] = useState(0);

  const handleStart = () => setStep('quiz');

  const handleOptionClick = (score: number) => {
    setTotalScore(prev => prev + score);
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setStep('result');
    }
  };

  const result = useMemo(() => {
    if (totalScore <= 300) return RESULTS[0];
    if (totalScore <= 450) return RESULTS[1];
    if (totalScore <= 550) return RESULTS[2];
    if (totalScore <= 650) return RESULTS[3];
    return RESULTS[4];
  }, [totalScore]);

  const currentQuestion = QUESTIONS[currentQuestionIndex];

  const resetQuiz = () => {
    setStep('start');
    setCurrentQuestionIndex(0);
    setTotalScore(0);
  };

  return (
    <div className="min-h-screen bg-[#f9f9f9] flex flex-col items-center font-sans selection:bg-red-100">
      <div className="w-full max-w-md bg-white min-h-screen shadow-2xl flex flex-col relative overflow-hidden">
        
        {/* Header */}
        <header className="px-4 py-4 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-20 border-b border-gray-50">
          <button onClick={resetQuiz} className="p-1 hover:bg-gray-50 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6 text-gray-800" />
          </button>
          <div className="flex flex-col items-center">
            <span className="font-bold text-gray-900">后宫生存等级测试</span>
            {step === 'quiz' && (
              <span className="text-[10px] text-red-500 font-bold tracking-widest uppercase">
                {currentQuestion.stage}
              </span>
            )}
          </div>
          <button className="p-1 hover:bg-gray-50 rounded-full transition-colors">
            <Share2 className="w-5 h-5 text-gray-800" />
          </button>
        </header>

        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            {step === 'start' && (
              <motion.div 
                key="start"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="p-6 flex flex-col items-center"
              >
                <div className="relative w-full aspect-[3/4] rounded-3xl overflow-hidden mb-8 shadow-2xl group">
                  <img 
                    src="https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?q=80&w=800&auto=format&fit=crop" 
                    alt="Palace"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                    <div className="flex items-center gap-2 mb-3">
                      <Crown className="w-5 h-5 text-yellow-400" />
                      <span className="text-yellow-400 text-xs font-bold tracking-widest uppercase">Royal Challenge</span>
                    </div>
                    <h1 className="text-4xl font-black text-white mb-3 leading-tight">
                      后宫生存等级<br/>终极测试
                    </h1>
                    <p className="text-white/70 text-sm leading-relaxed">
                      严格遵循‘初入宫廷’、‘锋芒初露’、‘权欲巅峰’三阶段，30道题定乾坤。
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 w-full mb-8">
                  <div className="flex flex-col items-center p-3 bg-gray-50 rounded-2xl">
                    <History className="w-5 h-5 text-red-500 mb-1" />
                    <span className="text-[10px] font-bold text-gray-400 uppercase">30 Questions</span>
                  </div>
                  <div className="flex flex-col items-center p-3 bg-gray-50 rounded-2xl">
                    <Sword className="w-5 h-5 text-red-500 mb-1" />
                    <span className="text-[10px] font-bold text-gray-400 uppercase">3 Stages</span>
                  </div>
                  <div className="flex flex-col items-center p-3 bg-gray-50 rounded-2xl">
                    <Gem className="w-5 h-5 text-red-500 mb-1" />
                    <span className="text-[10px] font-bold text-gray-400 uppercase">5 Results</span>
                  </div>
                </div>

                <button 
                  onClick={handleStart}
                  className="w-full bg-red-500 text-white py-5 rounded-2xl font-black text-xl shadow-xl shadow-red-200 hover:bg-red-600 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                >
                  开启宫斗之路 <ArrowRight className="w-6 h-6" />
                </button>
                
                <div className="mt-6 flex items-center gap-4 text-gray-400 text-xs">
                  <span className="flex items-center gap-1"><Heart className="w-3 h-3 fill-red-500 text-red-500" /> 52.1w</span>
                  <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3" /> 1.8w</span>
                  <span className="flex items-center gap-1"><Bookmark className="w-3 h-3" /> 12.4w</span>
                </div>
              </motion.div>
            )}

            {step === 'quiz' && (
              <motion.div 
                key={`question-${currentQuestionIndex}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="p-6"
              >
                <ProgressBar current={currentQuestionIndex + 1} total={QUESTIONS.length} />
                
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-red-500 font-black text-xs tracking-tighter uppercase">
                      {currentQuestion.stage}
                    </span>
                    <span className="text-gray-300 font-mono text-xs">
                      {String(currentQuestionIndex + 1).padStart(2, '0')} / {QUESTIONS.length}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 leading-tight">
                    {currentQuestion.title}
                  </h2>
                </div>

                <div className="space-y-3">
                  {currentQuestion.options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleOptionClick(option.score)}
                      className="w-full p-5 text-left border-2 border-gray-50 rounded-2xl bg-white hover:border-red-500 hover:bg-red-50/30 transition-all group relative overflow-hidden"
                    >
                      <div className="flex items-center gap-4 relative z-10">
                        <span className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 font-black group-hover:bg-red-500 group-hover:text-white transition-colors">
                          {['A', 'B', 'C', 'D'][idx]}
                        </span>
                        <span className="flex-1 text-gray-700 group-hover:text-gray-900 font-medium text-lg leading-snug">
                          {option.text}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 'result' && (
              <motion.div 
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-6"
              >
                <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-50">
                  <div className="relative aspect-[3/4]">
                    <img 
                      src={result.image} 
                      alt="Result"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col items-center justify-end p-10 text-center">
                      <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5 }}
                      >
                        <Crown className="w-16 h-16 mb-4 text-yellow-400 mx-auto" />
                        <h3 className="text-yellow-400 text-xs font-bold tracking-[0.3em] uppercase mb-2">你的后宫生存等级</h3>
                        <h2 className="text-5xl font-black text-white mb-6 tracking-tight">{result.level}</h2>
                      </motion.div>
                    </div>
                  </div>
                  
                  <div className="p-10">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
                        <ShieldCheck className="w-6 h-6 text-red-500" />
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Final Title</p>
                        <p className="font-black text-gray-900 text-xl">{result.title}</p>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 leading-relaxed mb-8 text-lg italic">
                      “{result.description}”
                    </p>
                    
                    <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 mb-10">
                      <div className="flex items-center gap-2 mb-3">
                        <Sparkles className="w-5 h-5 text-red-500" />
                        <span className="text-xs font-black text-gray-900 uppercase tracking-widest">生存建议</span>
                      </div>
                      <p className="text-gray-700 font-medium leading-relaxed">
                        {result.advice}
                      </p>
                    </div>

                    <button 
                      onClick={resetQuiz}
                      className="w-full py-5 rounded-2xl bg-gray-900 text-white font-black text-lg hover:bg-black transition-colors shadow-lg"
                    >
                      再入轮回
                    </button>
                  </div>
                </div>

                <div className="mt-10 text-center">
                  <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-6">Share your destiny</p>
                  <div className="flex justify-center gap-6">
                    <button className="w-14 h-14 rounded-2xl bg-white shadow-xl flex items-center justify-center text-gray-800 hover:scale-110 transition-transform">
                      <Share2 className="w-6 h-6" />
                    </button>
                    <button className="w-14 h-14 rounded-2xl bg-white shadow-xl flex items-center justify-center text-red-500 hover:scale-110 transition-transform">
                      <Heart className="w-6 h-6 fill-red-500" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Footer (only on start/quiz) */}
        {step !== 'result' && (
          <footer className="p-6 border-t border-gray-50 bg-white/80 backdrop-blur-md flex items-center justify-between text-gray-400">
            <div className="flex items-center gap-6">
              <Heart className="w-5 h-5 hover:text-red-500 transition-colors cursor-pointer" />
              <MessageCircle className="w-5 h-5 hover:text-gray-800 transition-colors cursor-pointer" />
              <Share2 className="w-5 h-5 hover:text-gray-800 transition-colors cursor-pointer" />
            </div>
            <Bookmark className="w-5 h-5 hover:text-yellow-500 transition-colors cursor-pointer" />
          </footer>
        )}
      </div>
    </div>
  );
}
