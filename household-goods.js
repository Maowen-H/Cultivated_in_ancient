(function(){
  const goods=[
    ['flowers','鲜花',180,'gift',['重情'],'一束新采的花，适合表达心意。'],
    ['cakes','糕点',220,'food',['重情','务实'],'家人可以分享，也适合登门赠送。'],
    ['sachet','香囊',280,'gift',['重情','好面子'],'一枚缝制细致的香囊。'],
    ['tea','茶叶',420,'gift',['爱书','重情'],'一包适合待客的茶叶。'],
    ['sugar-figure','糖人',120,'gift',['重情'],'孩子喜欢的手作糖人。'],
    ['kite','纸鸢',240,'gift',['重情'],'适合在晴日一起放飞。'],
    ['wood-toy','小木玩具',300,'gift',['务实'],'打磨光滑的木制小玩具。'],
    ['copybook','字帖',400,'book',['爱书'],'可临摹练字，也适合赠给求学的人。'],
    ['chess-set','棋具',700,'gift',['爱书','谨慎'],'一副木制棋具，可用来与友人消遣。'],
    ['jade-token','玉佩',2600,'gift',['好面子','重情'],'用来郑重表达心意的玉佩。'],
    ['silk','绸缎',1800,'gift',['好面子'],'一段质地细密的绸缎。'],
    ['hairpin','首饰',2200,'gift',['好面子','重情'],'一件精巧的首饰。'],
    ['festival-food','节庆食材',360,'food',['务实','重情'],'用于家中置办一顿节庆饭食。']
  ];
  for(const [id,name,price,category,tags,description] of goods){
    window.ITEM_DEFINITIONS[id]={id,name,category,purchasePrice:price,baseSellPrice:Math.round(price*0.55),usable:category==='food'||category==='book',giftable:true,sellable:true,consumable:category!=='book',unique:false,maxQuantity:category==='book'?4:12,preferredByTags:tags,dislikedByTags:price>1500?['清廉']:[],description,householdRelief:category==='food'?Math.round(price*0.4):0};
    window.ECONOMY_CONFIG.marketCatalog.push({id:`goods-${id}`,name,purchaseType:category==='book'?'durable':'consumable',price,baseWeight:price>1500?7:15,tags:category==='book'?['learning']:['community','rest'],maxQuantity:category==='book'?4:12,item:{id,label:name}});
  }
  for(const item of window.ECONOMY_CONFIG.marketCatalog){
    const d=window.ITEM_DEFINITIONS[item.item?.id];if(d){d.purchasePrice=item.price;d.baseSellPrice=Math.round(item.price*0.55);}
  }
})();
