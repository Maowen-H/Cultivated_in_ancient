(function () {
  const scenes = [
    { id: 'lanterns', title: '河边的花灯', lines: ['河岸灯影晃动，{name}留了两盏灯，问你愿不愿意一起走走。', '灯会散场前，{name}指着水上的灯，提议沿河再走一段。'], memory: '一起看过河边花灯' },
    { id: 'outing', title: '山路踏青', lines: ['山路新绿，{name}带了水囊，邀你到坡上看看春色。', '城外桃花开了，{name}想与你结伴去走一段山径。'], memory: '一同登山踏青' },
    { id: 'craft', title: '一件手作', lines: ['{name}把半成的灯笼放在桌上，请你帮着扎好骨架。', '{name}带来木片和细绳，想与你一道做件小物。'], memory: '一起做过手工' },
    { id: 'market', title: '结伴逛市集', lines: ['{name}听说市集来了新货，约你一起去看看。', '{name}在摊前等你，想请你帮忙挑一份合适的礼物。'], memory: '相约逛过市集' },
    { id: 'rain', title: '檐下避雨', lines: ['骤雨落下，你与{name}躲进同一处屋檐，雨声盖住了街上的喧闹。', '回程遇雨，{name}把伞往你这边挪了挪，两人在廊下等天放晴。'], memory: '雨天一起避过雨' },
    { id: 'request', title: '一件托付', lines: ['{name}为家中一桩小事犯难，来问你能否陪着去办。', '{name}把一封迟迟未寄的信递给你，想听听你的主意。'], memory: '你帮助过对方处理难事' },
    { id: 'rescue', title: '及时的照应', lines: ['你忙得顾不上收拾家账，{name}带来热茶，帮你理清几处错账。', '你在外奔走受了委屈，{name}听闻后赶来，陪你把事情办妥。'], memory: '困难时对方主动帮过你' },
    { id: 'gift', title: '节庆小礼', lines: ['节庆清晨，{name}送来亲手包好的小点心。', '暮色里，{name}递来一枚朴素香囊，说是路过时想起了你。'], memory: '节庆时收到对方的小礼物' },
    { id: 'visit', title: '病中的探望', lines: ['你病后刚能起身，{name}带来一包药材，问你恢复得如何。', '{name}听说你受了伤，隔日就来探望，还帮忙取了药。'], memory: '生病或受伤时对方来探望' },
    { id: 'shared', title: '一同办事', lines: ['家中有事要筹划，{name}留下来与你核对每一项安排。', '书稿和货单堆在桌上，{name}与你忙到灯火将尽。'], memory: '一起处理过家庭、求学或经营事务' },
  ];
  function voice(person) {
    const traits = [...(person.traits ?? []), ...(person.tags ?? [])].join('、');
    if (/开朗|喜欢冒险/.test(traits)) return '笑着说：“走吧，错过今天可就可惜了！”';
    if (/谨慎|务实/.test(traits)) return '先问清你的安排，才说：“若你方便，我们慢慢来。”';
    if (/内向|爱书/.test(traits)) return '把话在心里过了一遍，轻声问：“你愿意吗？”';
    if (/直率|清廉/.test(traits)) return '坦然说：“我想和你一同把这件事做好。”';
    if (/势利|好面子/.test(traits)) return '看了看四周，压低声音说：“此事我只想与你商量。”';
    return '温声说：“不着急，你愿意时再答复。”';
  }
  window.RomanceScenes = { scenes, voice };
})();
