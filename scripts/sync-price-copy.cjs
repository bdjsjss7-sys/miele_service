/* Keep existing visible price cards, FAQs and legacy sections consistent with data/tariffs.json. */
module.exports = function syncPriceCopy(html,id,config,floor,routeMap){
  const group=config.categories[id]; const min=group?Math.min(...group.works.map(w=>w.start)):floor||30;
  const fmt=n=>`от ${n} ${config.currency}`;
  const base=`Начальная стоимость работ — ${fmt(min)}.`;
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const marker=/<!-- start:tariff-category -->[\s\S]*?<!-- end:tariff-category -->/;
  const oldSection=/<section\b[^>]*>[\s\S]*?<\/section>/g;
  const old=[...html.matchAll(oldSection)].filter(m=>/<div class="price-block">/.test(m[0]));
  const generated=html.match(marker);
  if(generated&&old.length){
    html=html.replace(marker,'');
    let inserted=false;
    html=html.replace(oldSection,s=>{if(!/<div class="price-block">/.test(s))return s;if(inserted)return '';inserted=true;return generated[0];});
  }
  const special={wash:{"Замена подшипников":"Замена подшипников"},dryer:{"Заправка фреоном":"Работы с контуром теплового насоса"},oven:{"Ремонт пиролиза":"Замена температурного датчика"},induction:{"Замена модуля":"Ремонт силового модуля"},vacuum:{"Замена аккумулятора":"Замена аккумулятора"},ironing:{"Чистка парогенератора":"Удаление засора парового тракта"},microwave:{"Замена магнетрона":"Работы с узлом СВЧ-нагрева"},hood:{"Замена мотора":"Ремонт двигателя"}};
  html=html.replace(/(<div class="aside-card__label">)([^<]+)(<\/div>\s*<div class="aside-card__value[^"]*">)(по согласованию|Уточняем заранее|от \d+ BYN)(<\/div>)/g,(m,a,label,b,value,c)=>{
    if(label==="Диагностика")return a+label+b+"Уточняем заранее"+c;
    if(label==="Средний ремонт"||label==="Стоимость работ")return a+"Стоимость работ"+b+fmt(min)+c;
    const work=group?.works.find(w=>w.label===(special[id]?.[label]||label));
    if(work)return a+esc(work.label)+b+fmt(work.start)+c;
    return a+label+b+"После диагностики"+c;
  });
  const aliases={dish:{"Ошибка F24 / не набирает воду":"Не набирает воду"},dryer:{"Шумит / гудит при работе":"Шумит / гудит"},hood:{"Плохо всасывает / слабая тяга":"Слабая тяга","Шумит / гудит при работе":"Шум или вибрация","Не реагирует на кнопки / сенсор":"Не реагируют кнопки"}};
  const unreliable={dish:["Ошибка F24 / не набирает воду"]};
  html=html.replace(/<details class="breakdown"[\s\S]*?<\/details>/g,block=>{
    const title=block.match(/class="breakdown__title">([^<]+)</)?.[1];
    if(!title)return block;
    const key=aliases[id]?.[title]||title;
    const work=!unreliable[id]?.includes(title)&&group?.works.find(w=>w.id===group.symptoms[key]);
    const has=/class="breakdown__price"/.test(block);
    if(!has)return block;
    const value=work?fmt(work.start):"После диагностики";
    block=block.replace(/(<span class="breakdown__price">)[^<]*(<\/span>)/,(_,a,b)=>a+value+b);
    block=block.replace(/<p class="breakdown__estimate">[\s\S]*?<\/p>\s*/g,'');
    if(work)block=block.replace(/(<div class="breakdown__body">)/,`$1\n          <p class="breakdown__estimate">Один из возможных вариантов: ${esc(work.label)} — ${fmt(work.start)} за работу. Точная причина и смета — после диагностики, детали отдельно.</p>`);
    return block;
  });
  html=html.replace(/Типовые работы — по согласованию[.,;]?/g,base);
  html=html.replace(/Замена подшипников — по согласованию\./g,group&&id==="wash"?"Замена подшипников — от 80 BYN за работу.":"Цена замены подшипников зависит от конструкции.");
  html=html.replace(/Замена магнетрона — по согласованию\./g,"Работы с узлом СВЧ-нагрева — от 65 BYN, комплектующие отдельно.");
  html=html.replace(/Ремонт ([^<>"\n]{1,95}?) — по согласованию[,;.]\s*/g,(_,device)=>`Ремонт ${device} — ${fmt(min)}. `);
  html=html.replace(/Диагностика(?: на дому)? — по согласованию\./g,"Стоимость диагностики уточняем заранее.");
  html=html.replace(/Без ремонта — по согласованию\./g,"Условия диагностики уточняем заранее.");
  // Make all cost FAQs agree with the published tariff catalogue; preserve separate diagnosis questions.
  if(group) {
    const answers=new Map();
    html=html.replace(/(<details class="faq__item">\s*<summary>([^<]+)<\/summary>\s*<p>)([\s\S]*?)(<\/p>)/g,(m,a,q,answer,b)=>{
      if(!/(?:сколько стоит ремонт|стоимость ремонта|цена ремонта)/i.test(q))return m;
      const value=`${base} Окончательная стоимость зависит от модели и неисправности; комплектующие отдельно. Смету согласуем до начала ремонта.`;
      answers.set(q,value);return a+value+b;
    });
    if(answers.size)html=html.replace(/(<script\b[^>]*type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g,(m,a,body,b)=>{
      try{const data=JSON.parse(body);let changed=false;const walk=o=>{if(!o||typeof o!=="object")return;if(o["@type"]==="Question"&&answers.has(o.name)&&o.acceptedAnswer){o.acceptedAnswer.text=answers.get(o.name);changed=true;}Object.values(o).forEach(walk);};walk(data);return changed?a+JSON.stringify(data)+b:m;}catch{return m;}
    });
  }
  if(id==="dryer") {
    const work=group.works.find(w=>w.label==="Работы с контуром теплового насоса");
    if(work) html=html.replace(/по согласованию — включая поиск утечки, пайку контура, вакуумирование и заправку по заводским нормам\. Точная цена — после диагностики\./g, work.label+" — "+fmt(work.start)+" за работу. Состав работ, материалы и итоговую цену согласуем после диагностики.");
  }
  if(routeMap) html=html.replace(/<a\b[^>]*class="[^"]*\bservice-card\b[^"]*"[^>]*>[\s\S]*?<\/a>/g, card=>{
    const route=card.match(/\bhref="([^"]+)"/)?.[1];
    const key=route&&routeMap.get("/"+route.replace(/^\//,"").split(/[?#]/)[0]);
    const rates=key&&config.categories[key];
    if(!rates)return card;
    return card.replace(/(<span class="service-card__price">)[^<]*(<\/span>)/,(_,a,b)=>a+fmt(Math.min(...rates.works.map(w=>w.start)))+b);
  });
  return html;
};
