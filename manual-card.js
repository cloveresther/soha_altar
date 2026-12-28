// 다림질봉사표 매뉴얼 카드뉴스 설정
// 세탁법은 01~07, 다림질법은 01~09 순서로 팝업에 표시합니다.
(function(){
  if(typeof CARD_NEWS==='object'){
    CARD_NEWS.wash={title:'세탁법',dir:'manual/wash',n:7};
    CARD_NEWS.iron={title:'다림질법',dir:'manual/iron',n:9};
  }

  let card={k:null,i:0};

  window.openCardNews=function(k){
    const item=CARD_NEWS[k];
    if(!item) return;

    card={k:k,i:0};
    openSheet(`📖 ${item.title}`,`
      <div class="manual-card">
        <div class="manual-card-stage">
          <button class="manual-card-arrow prev" onclick="cardNewsGo(-1)" aria-label="이전">‹</button>
          <img id="manualCardImg" alt="">
          <button class="manual-card-arrow next" onclick="cardNewsGo(1)" aria-label="다음">›</button>
        </div>
        <div class="manual-card-bar" id="manualCardBar"></div>
      </div>`,{compact:true});
    renderCardNews();

    for(let i=1;i<=item.n;i++){
      const image=new Image();
      image.src=`${item.dir}/${String(i).padStart(2,'0')}.jpg`;
    }
  };

  window.cardNewsGo=function(delta){
    const item=CARD_NEWS[card.k];
    if(!item) return;
    const next=card.i+delta;
    if(next<0||next>=item.n) return;
    card.i=next;
    renderCardNews();
  };

  window.closeCardNews=function(){
    closeSheet();
  };

  function renderCardNews(){
    const item=CARD_NEWS[card.k];
    if(!item) return;
    const image=document.getElementById('manualCardImg');
    if(!image) return;

    image.src=`${item.dir}/${String(card.i+1).padStart(2,'0')}.jpg`;
    image.alt=`${item.title} ${card.i+1}/${item.n}`;

    const prev=document.querySelector('.manual-card .manual-card-arrow.prev');
    const next=document.querySelector('.manual-card .manual-card-arrow.next');
    if(prev) prev.disabled=card.i===0;
    if(next) next.disabled=card.i===item.n-1;

    const bar=document.getElementById('manualCardBar');
    if(bar){
      let html='';
      for(let i=0;i<item.n;i++) html+=`<span class="manual-card-dot${i===card.i?' on':''}"></span>`;
      html+=`<span style="margin-left:6px">${card.i+1} / ${item.n}</span>`;
      bar.innerHTML=html;
    }
  }
})();

// 매뉴얼 카드가 열려 있을 때만 봉사표 팝업을 유지하고 카드만 닫는다.
(() => {
  const originalCloseSheet = closeSheet;
  let cardOpen = false;

  const originalOpenCardNews = window.openCardNews;
  window.openCardNews = function(k) {
    cardOpen = true;
    originalOpenCardNews(k);
  };

  window.closeCardNews = function() {
    if(cardOpen) {
      cardOpen = false;
      openLaundry(state.ym);
      return;
    }
    originalCloseSheet();
  };

  window.closeSheet = function() {
    if(cardOpen) {
      cardOpen = false;
      openLaundry(state.ym);
      return;
    }
    originalCloseSheet();
  };
})();
