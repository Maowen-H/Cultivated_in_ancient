window.CHARACTER_SETUP = {
  genders: {
    male: {
      label: "男性",
      marker: "男",
      avatarPrefix: "male",
      givenNames: ["子安", "景和", "修远", "怀瑾", "明川", "知远", "云舟", "砚书", "承岳", "清晏"],
      birthText: "家中将这个男孩郑重记入家谱。",
    },
    female: {
      label: "女性",
      marker: "女",
      avatarPrefix: "female",
      givenNames: ["清禾", "知微", "令仪", "晚晴", "云舒", "明珠", "若蘅", "静姝", "含章", "青棠"],
      birthText: "家中将这个女孩郑重记入家谱。",
    },
  },
  surnamesByIdentity: {
    "poor-scholar": ["陈", "周", "许", "林", "宋", "方"],
    freeholder: ["赵", "李", "孙", "何", "郑", "吴"],
    "merchant-branch": ["沈", "程", "陆", "顾", "唐", "苏"],
  },
  families: [
    {
      id: "shen",
      name: "云州沈氏",
      surname: "沈",
      description: "旧宅藏书尚存，族中素来重文。",
      background: "你生在云州沈氏旧宅，书楼虽破，仍留着几箱先人手稿。",
      childhood: "你常在旧书楼里辨认残卷，早早养成了读书求证的习惯。",
    },
    {
      id: "gu",
      name: "临川顾氏",
      surname: "顾",
      description: "门庭清简，仍有几位故交往来。",
      background: "临川顾氏家道中落，却仍守着待客的旧礼与几段故交情分。",
      childhood: "逢年节时，你常随长辈拜访旧友，渐渐懂得人情往来。",
    },
    {
      id: "lu",
      name: "澄江陆氏",
      surname: "陆",
      description: "祖田零落，家人仍精于账册。",
      background: "澄江陆氏只剩几亩散田，家中却还保留着清楚严谨的旧账。",
      childhood: "你跟着家人清点田契与收支，对数字和买卖格外敏感。",
    },
    {
      id: "pei",
      name: "河东裴氏",
      surname: "裴",
      description: "族人四散，家风仍讲求勤勉自持。",
      background: "河东裴氏族人早已四散，留下的家训只剩勤勉与自持二字。",
      childhood: "家中事事都要亲力亲为，你很早便学会料理日常。",
    },
    {
      id: "xie",
      name: "南陵谢氏",
      surname: "谢",
      description: "旧名尚在，家中擅长琴书礼仪。",
      background: "南陵谢氏的旧名仍有人记得，家中只剩琴书与礼仪未曾荒废。",
      childhood: "你随长辈习字待客，举止谈吐比同龄人更从容。",
    },
    {
      id: "wen",
      name: "青溪温氏",
      surname: "温",
      description: "临水旧居，靠药圃与薄田度日。",
      background: "青溪温氏守着临水旧居，靠一片药圃和几亩薄田维持生计。",
      childhood: "你常帮着辨药理田，既读过几页书，也熟悉四时劳作。",
    },
  ],
  childhoodByIdentity: {
    "fallen-gentry": {
      familyText: "家中仍守着旧日规矩，也不得不亲手料理柴米生计。",
      learningText: "七岁起，你在残存的家塾读书，也常替长辈整理旧物。",
      baseEffects: {},
    },
    "poor-scholar": {
      familyText: "家里清贫，却把能省下的纸墨都留给了你。",
      learningText: "六七岁时，你已跟着先生识字，闲时也帮家里抄写算账。",
      baseEffects: {},
    },
    freeholder: {
      familyText: "一家人守着自家的田地，日子忙碌却还算安稳。",
      learningText: "你一边在村塾识字，一边跟着大人辨节气、看庄稼。",
      baseEffects: {},
    },
    "merchant-branch": {
      familyText: "家中略有本钱，但旁支子弟凡事更要靠自己争取。",
      learningText: "你早早学会认字记账，也常在铺面观察客人往来。",
      baseEffects: {},
    },
  },
  randomChildhood: [
    { text: "十岁那年，你借到几册杂书，整个冬天都在灯下翻读。", effects: { intellect: 2 } },
    { text: "你常替家中跑腿采买，慢慢摸清了市价与讨价的门道。", effects: { commerce: 2 } },
    { text: "你愿意帮邻里做些小事，在同龄孩子中很有人缘。", effects: { charm: 2 } },
    { text: "连续几个农忙时节，你都坚持把分内的活计做完。", effects: { diligence: 2 } },
  ],
  avatar: {
    directory: "assets/avatars",
    extension: "png",
    countPerGender: 5,
  },
};

window.IDENTITY_DATA = {
  "fallen-gentry": {
    name: "落魄世家", seal: "世", money: [6, 9], land: [2, 4],
    abilities: { intellect: [3, 8], farming: [3, 8], commerce: [3, 8], charm: [3, 8], diligence: [3, 8] },
    eventBias: "更容易遇到旧族人情、礼法往来、家门债务与声望相关事件。",
  },
  "poor-scholar": {
    name: "寒门书生", seal: "文", money: [5, 7], land: [0, 1],
    abilities: { intellect: [3, 8], farming: [3, 8], commerce: [3, 8], charm: [3, 8], diligence: [3, 8] },
    eventBias: "更容易遇到科举求学、拜师结友、清贫抉择与仕途相关事件。",
  },
  freeholder: {
    name: "自耕农家", seal: "农", money: [5, 8], land: [6, 9],
    abilities: { intellect: [3, 8], farming: [3, 8], commerce: [3, 8], charm: [3, 8], diligence: [3, 8] },
    eventBias: "更容易遇到农时收成、乡邻互助、天灾歉收与土地相关事件。",
  },
  "merchant-branch": {
    name: "商户旁支", seal: "商", money: [8, 10], land: [1, 3],
    abilities: { intellect: [3, 8], farming: [3, 8], commerce: [3, 8], charm: [3, 8], diligence: [3, 8] },
    eventBias: "更容易遇到市井商机、行会往来、账目风险与家族竞争事件。",
  },
};
