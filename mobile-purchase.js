/* Mobile layout uses the recorder's original controls, validation and save flow. */
(()=>{
if(typeof fx!=='function'||typeof calculatedLines!=='function'||!$('find'))return;
const root=document.createElement('main');
root.id='compact';
const icon=(path)=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>';
const arrow=icon('M9 6l6 6-6 6');
root.innerHTML=`
<header><h1>Create Purchase</h1><b id="cc"></b><button id="moreBuy" aria-label="More options">•••</button></header>
<section>
<button id="supplierEdit"><span><strong id="supplierName"></strong><small id="supplierMeta"></small></span>${icon('M13 6l5 5M4 20l5-1L21 7a2 2 0 0 0-5-5L4 14z')}</button>
<div id="requiredBuy"><label>Invoice no. *</label><label>Purchaser *</label></div>
<div id="messageBuy" role="status"></div>
</section>
<section><div class="pair"><h2 id="countBuy"></h2><button class="blue" id="newItem">+ Add product</button></div><div id="rowsBuy"></div></section>
<section>
<button class="pair" id="summaryBuy" aria-expanded="false"><h2>Purchase summary</h2>${icon('M6 9l6 6 6-6')}</button>
<div id="extraBuy" hidden></div>
<div class="pair rule"><span>Subtotal</span><strong id="subBuy"></strong></div>
<label id="mobileRate" hidden>1 USD in KHR</label><div id="choicesBuy"><button id="offBuy">${icon('M3 3h9l10 10-9 9L3 12z M8 7a1 1 0 1 0 .01 0')}<span>Add discount</span></button>
<button id="matchBuy">${icon('M12 3v18M7 21h10M3 7l9-2 9 2M5 7l-4 8h8L5 7M19 7l-4 8h8z')}<span>Reconcile total</span></button></div>
<div id="adjustBuy"></div>
<button class="pair rule" id="termsBuy"><strong></strong><b></b>${arrow}</button>
<button class="rule" id="noteBuy">${icon('M4 3h16v12l-6 6H4z M14 21v-6h6M8 8h8M8 12h4')}<span>+ Add note</span></button>
</section>
<footer><span><small>Total payable</small><strong id="dueBuy"></strong></span><button class="blue" id="reviewBuy">Review purchase</button></footer>`;
const panel=document.createElement('dialog');
panel.id='buyPanel';
panel.innerHTML='<h2></h2><div id="fieldsBuy"></div><button class="primary" id="doneBuy">Done</button>';
const style=document.createElement('style');
style.textContent=`
body.compactBuy{margin:0!important;background:#eff6fc!important;padding:0!important;font:16px Inter,Arial,sans-serif;color:#102747}
.compactBuy>.page{display:none!important}
#compact{--accent:#065dd2;--gap:clamp(8px,1.65dvh,16px);display:flex;flex-direction:column;min-height:100dvh;padding:0 8px;gap:var(--gap);max-width:690px;margin:auto;line-height:1.25}
#compact *{box-sizing:border-box;min-width:0}
#compact section,#compact footer{padding:12px 14px;background:white;border:1px solid #d2e0ef;border-radius:16px;box-shadow:0 3px 8px #16385808}
#compact button{display:flex;align-items:center;justify-content:center;gap:6px;background:transparent;color:var(--accent);font:inherit;font-weight:700;border:0;padding:0;min-height:40px;cursor:pointer}
#compact svg{flex:none}
#compact button:active{opacity:.7}
#compact header,#compact .pair,#compact footer{display:flex;align-items:center;justify-content:space-between;gap:6px}
#compact header{padding:8px 4px 0}
#compact h1,#compact h2{color:#092950;font-size:19px;font-weight:800;margin:0}
#compact h1{font-size:clamp(19px,5.9vw,26px);flex:1}
#compact #cc{border-radius:30px;background:#deedff;color:var(--accent);padding:7px 12px;font-size:14px}
#compact #moreBuy{color:#102747;letter-spacing:2px;width:42px;font-size:19px}
#compact #supplierEdit{justify-content:space-between;text-align:left;width:100%}
#compact #supplierName{display:block;color:#112a4a;font-size:clamp(16px,4.65vw,21px);overflow-wrap:anywhere}
#compact small{display:block;color:#526984;font-weight:600;font-size:14px;margin-top:3px}
#requiredBuy,#choicesBuy{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0 0}
#requiredBuy label{font-size:14px;color:#142b47;margin:0}
#requiredBuy input,#requiredBuy select{font-size:16px;display:block;margin-top:7px;height:44px;padding:7px;background:#f8fbfe;border:1px solid #cddae9;color:#344c69;font-weight:400}
#compact .blue{background:linear-gradient(110deg,#0967df,#0054c8);color:white;padding:0 13px;border-radius:9px}
#compact .productBuy{justify-content:space-between;text-align:left;width:100%;padding:8px;border:1px solid #d5e0ed;border-radius:11px;margin-top:8px;color:#142742}
.productBuy span:first-child{flex:1;overflow-wrap:anywhere}
.productBuy span:nth-child(2){text-align:right}
#compact .productBuy span:nth-child(2) small{color:#007939}
#compact .productBuy svg{width:16px}
#compact .rule{border-top:1px solid #dce4ee;border-radius:0;width:100%;min-height:44px}
#compact #summaryBuy,#compact #termsBuy{width:100%;color:#112b50}
#compact #summaryBuy[aria-expanded=true] svg{transform:rotate(180deg)}
#compact #termsBuy b{margin-left:auto;color:#935200;background:#fff1c3;padding:5px 9px;border-radius:20px;font-size:13px}
#compact #termsBuy b.paid{color:#08653a;background:#dcf8ea}
#compact #choicesBuy{margin:0 0 12px;gap:8px}
#choicesBuy button{border:1px solid #1768db;border-radius:9px;font-size:clamp(12px,3.65vw,16px);min-height:42px}
#compact #noteBuy{justify-content:start;min-height:38px;padding-top:6px}
#noteBuy span{text-overflow:ellipsis;overflow:hidden;white-space:nowrap}
#compact footer{position:sticky;bottom:4px;margin-top:auto;margin-bottom:6px;box-shadow:0 -5px 12px #1134560a}
#compact footer button{min-height:50px;font-size:clamp(14px,4vw,18px);width:56%}
#compact footer small{margin:0}
#dueBuy{color:#035bc7;font-size:clamp(19px,6vw,27px);overflow-wrap:anywhere}
#extraBuy,#adjustBuy,#messageBuy{font-size:14px;line-height:1.65;white-space:pre-line}
#messageBuy{color:#ad3427}
#buyPanel{padding:18px;border-radius:16px;max-height:90dvh;width:min(94vw,430px)}
#buyPanel h2{margin:0 0 14px}
#fieldsBuy label,#fieldsBuy button,#fieldsBuy input,#fieldsBuy select,#fieldsBuy textarea{font-size:16px;margin:6px 0;width:100%!important;min-height:44px}
#fieldsBuy label{display:block}
#fieldsBuy summary{display:none}
#doneBuy{width:100%;margin-top:14px}
#compact [hidden],#buyPanel [hidden]{display:none!important}
@media(max-height:705px),(max-width:359px){
#compact{--gap:7px;font-size:14px}
#compact section,#compact footer{padding:8px 10px}
#compact h2{font-size:17px}
#compact header{padding-top:2px}
#compact small{font-size:12px}
#compact #choicesBuy{margin-bottom:6px}
#compact #requiredBuy{margin-top:7px}
#compact #summaryBuy,#compact .rule{min-height:36px}
#compact #choicesBuy svg{width:16px}
}
`;
style.textContent+=`
@media(max-height:620px){
#compact{--gap:4px}
#compact section,#compact footer{padding:5px 9px}
#compact #choicesBuy{margin-bottom:3px}
#compact #requiredBuy{margin-top:4px}
#compact #summaryBuy,#compact .rule{min-height:32px}
#compact #noteBuy{padding-top:0}
#compact footer button{min-height:43px}
#compact .productBuy{margin-top:4px;padding:5px}
#compact footer{margin-bottom:3px;bottom:2px}
#compact #supplierMeta{margin-top:0}
}
/* The desktop date button stays in the hidden grid. Restore the native control here. */
#buyPanel #purchaseDate{position:static;opacity:1;pointer-events:auto;display:block;min-width:0;min-height:46px;color:#112a4a;background:#f8fbfe;color-scheme:light}
#buyPanel #fieldsBuy label{min-height:0;margin-top:10px}
#buyPanel #reconcile p{display:none}
#buyPanel #reconcile label{display:block}
#buyPanel #reconcile [hidden]{display:none!important}
#compact button:disabled{opacity:.55}
`;
style.textContent+='#mobileRate{display:flex;align-items:center;gap:10px}#mobileRate input{flex:1}#buyPanel #kMatch summary{display:none}#entryRateLabel{margin:0}';
document.head.append(style);
document.body.append(root,panel);
$('mobileRate').append($('fxRate'));
const fields=$('fieldsBuy'), done=$('doneBuy');
const [inv,person]=$('requiredBuy').children;
inv.append($('clientInvoiceNumber'));person.append($('purchaser'));
$('clientInvoiceNumber').placeholder='Enter number';
function displayPanel(title,controls,extra=''){
 panel.querySelector('h2').textContent=title;
 fields.innerHTML=extra;
 const moved=[];
 for(const [label,control] of controls){
   const marker=document.createComment('purchase control');
   control.before(marker);moved.push([marker,control]);
   const wrap=document.createElement('div');
   if(label){const caption=document.createElement('label');caption.htmlFor=control.id;caption.textContent=label;wrap.append(caption)}
   wrap.append(control);fields.append(wrap);
 }
 done.textContent='Done';
 panel.onclose=()=>{for(const [marker,el] of moved)marker.replaceWith(el);fields.replaceChildren();refresh()};
 panel.showModal();
}
done.onclick=()=>panel.close();
$('moreBuy').onclick=()=>{
 displayPanel('Purchase options',[],'<button class="secondary" id="freshBuy">New purchase</button><button class="danger" id="clearBuy">Clear purchase</button>');
 for(const id of ['freshBuy','clearBuy'])$(id).onclick=()=>{
   fields.textContent='Discard this draft and all its products?';
   const discard=document.createElement('button');discard.className='danger';discard.textContent='Discard draft';
   discard.onclick=()=>{panel.close();reset()};fields.append(discard);done.textContent='Cancel';
 };
};
$('supplierEdit').onclick=()=>displayPanel('Purchase information',[['Supplier',$('client')],['Purchase date',date],['Purchase ID',$('purchaseId')],['Currency',$('currency')]]);
$('summaryBuy').onclick=()=>{
 const x=$('extraBuy');x.hidden=!x.hidden;$('summaryBuy').setAttribute('aria-expanded',String(!x.hidden));
};
$('offBuy').onclick=()=>displayPanel('Discount',[...(fx().usd?[['USD discount (%)',$('discountPercent')],['USD discount',$('discount')]]:[]),...(fx().has?[['',$('kDiscount')]]:[])]);
$('matchBuy').onclick=()=>{
 $('reconcile').open=fx().usd;
 $('kMatch').open=fx().has;
 displayPanel('Reconcile total',[...(fx().usd?[['USD',$('reconcile')]]:[]),...(fx().has?[['KHR',$('kMatch')]]:[])],'<button id="dropBuy" class="secondary">Remove adjustment</button>');
 $('dropBuy').onclick=()=>{clearMatch();clearK();panel.close();renderItems()};
 panel.addEventListener('close',()=>{if(!$('target').value.trim())clearMatch();if(!$('kTarget').value.trim())clearK();renderItems()},{once:true});
};
$('termsBuy').onclick=()=>displayPanel('Payment',[['Payment type',$('paymentType')],['Payment term',$('paymentTerm')],['Amount paid',$('amountPaidDisplay')],['Payable',$('payableDisplay')]]);
$('noteBuy').onclick=()=>displayPanel('Purchase note',[['',$('note')]]);
$('newItem').onclick=()=>{
 if(!$('client').value)return $('supplierEdit').click();
 if(!mobile.matches){sheet.append(entry);sheet.showModal();find.focus()}else $('openLine').click();
};
$('reviewBuy').onclick=()=>{
 if(!$('client').value)return $('supplierEdit').click();
 if(!date.value){$('supplierEdit').click();date.focus();return}
 if(!inv.querySelector('input').value.trim())return $('clientInvoiceNumber').focus();
 if(!$('purchaser').value)return $('purchaser').focus();
 if(fx().large&&!$('kReason').value.trim())return $('matchBuy').click();
 if($('reconcile').open&&(!totals().valid||totals().target<=0||(Math.abs(totals().delta)>10&&!$('reason').value.trim())))return $('matchBuy').click();
 $('saveBtn').click();
};
const detail=document.createElement('small');
detail.style.gridColumn='1/-1';detail.hidden=true;entry.append(detail);
const remove=document.createElement('button');
remove.className='danger';remove.style.gridColumn='1/-1';remove.textContent='Remove product';remove.hidden=true;entry.append(remove);
remove.onclick=()=>{
 const i=window.bbPurchaseEditIndex;
 if(i>=0){closeLine();$('itemsBody').querySelector('[data-i="'+i+'"]')?.click()}
};
sheet.addEventListener('close',()=>{remove.hidden=true;detail.hidden=true});
$('rowsBuy').onclick=e=>{
 const row=e.target.closest('[data-row]');if(!row)return;
 if(!mobile.matches){sheet.append(entry);sheet.showModal()}
 $('itemsBody').querySelector('[data-edit="'+row.dataset.row+'"]')?.click();
 const line=calculatedLines()[Number(row.dataset.row)];
 detail.textContent=line.productCode+' · Current effective cost USD'+' '+costText(line.effectiveUnitCost);
 detail.hidden=false;
 remove.hidden=false;
};
function refresh(){
 if($('supplierEdit').disabled!==busy)$('supplierEdit').disabled=busy;
 const client=clients.find(c=>String(c.clientId)===$('client').value);
 const name=String(client?.clientName||'Select supplier').split(/\s+—\s+Supplier\s*/i);
 $('supplierName').textContent=name[0];
 $('supplierMeta').textContent=[name[1]||client?.clientCode,$('purchaseId').value,dateLabel()].filter(Boolean).join(' · ');
 $('cc').textContent=$('currency').value;
 const symbol='$';
 const f=fx();$('mobileRate').hidden=!f.has;
 $('cc').textContent=f.has?(f.usd?'USD + KHR':'KHR'):'USD';
 const fmt=x=>symbol+money(x);
 if($('purchaser').options[0]&&$('purchaser').options[0].textContent!=='Select')$('purchaser').options[0].textContent='Select';
 $('countBuy').textContent='Products ('+items.length+')';
 $('rowsBuy').innerHTML=calculatedLines().map((l,i)=>`<button class="productBuy" data-row="${i}"><span>${esc(l.productName)}<small>${qtyText(l.purchaseQty)} ${esc(l.unit)} × ${isK(l)?'៛':'$'}${costText(l.unitPrice)}${l.promotionQty?' + '+qtyText(l.promotionQty)+' promo':''}</small></span><span>${isK(l)?money(l.amount,0)+'៛':fmt(l.amount)}<small>Receive ${qtyText(l.totalReceiveQty)} ${esc(l.unit)}</small></span>${arrow}</button>`).join('');
 $('subBuy').textContent=[f.usd?$('subtotal').textContent:'',f.has?money(f.sub,0)+'៛':''].filter(Boolean).join(' + ')||'$0.00';
 const t=totals(),discount=num($('discount').value);
 $('adjustBuy').textContent=[f.has&&f.disc?'Discount −'+money(f.disc,0)+'៛':'',f.has&&f.delta?'Adjustment '+money(f.delta,0)+'៛':'',discount?'Discount  −'+fmt(discount):'',t.valid?'Adjustment  '+(t.delta>0?'+':'')+fmt(t.delta/100):''].filter(Boolean).join('\n');
 $('extraBuy').textContent=['Purchase qty  '+$('purchaseQtyTotal').textContent,num($('promotionQtyTotal').textContent.replaceAll(',',''))?'Promo  '+$('promotionQtyTotal').textContent:'','Received  '+$('receiveQtyTotal').textContent,'Calculated total  '+fmt(t.base/100),'Net inventory cost  '+fmt(t.target/100+f.equiv),'Grand total  '+f.label].filter(Boolean).join('\n');
 $('termsBuy').firstElementChild.textContent=[$('paymentType').value,$('paymentTerm').value.replace(/days/i,'days')].filter(Boolean).join(' · ');
 const badge=$('termsBuy').querySelector('b');
 badge.textContent=$('paymentStatusDisplay').value;badge.classList.toggle('paid',badge.textContent==='Paid');
 $('noteBuy').lastElementChild.textContent=$('note').value.trim()||'+ Add note';
 $('dueBuy').textContent=f.has&&$('paymentType').value==='Credit'?f.label:symbol+$('payableDisplay').value;
 $('dueBuy').style.fontSize=f.has?'16px':'';
 $('dueBuy').style.display='block';
 $('messageBuy').textContent=$('status').classList.contains('success')?'':$('status').textContent;
 $('reviewBuy').disabled=$('saveBtn').disabled;
 root.inert=busy;
}
const observer=new MutationObserver(refresh);
for(const id of ['itemsBody','status','client'])observer.observe($(id),{childList:true});
observer.observe($('saveBtn'),{attributes:true,attributeFilter:['disabled']});
date.addEventListener('input',refresh);
for(const el of [date,$('client'),$('paymentType')])el.addEventListener('change',refresh);
document.querySelectorAll('link[href*="mobile-purchase.css"]').forEach(x=>x.remove());
document.body.classList.add('compactBuy');
refresh();
})();

