const $ = selector => document.querySelector(selector);
const icons = {
 lock:'M6 10H18V21H6ZM8 10V7A4 4 0 0 1 16 7V10',
 menu:'M3 6H21M3 12H21M3 18H21',
 settings:'M9 3H15L16 6L19 6L22 11L20 13L21 16L17 20L14 19L12 22L7 20L7 17L4 16L2 11L5 9L5 6L8 6ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12',
 search:'M16 16L21 21M18 10.5A7.5 7.5 0 1 1 3 10.5A7.5 7.5 0 1 1 18 10.5',
 tune:'M3 7H12M17 7H21M3 17H7M12 17H21M17 7A2.5 2.5 0 1 1 12 7A2.5 2.5 0 1 1 17 7M12 17A2.5 2.5 0 1 1 7 17A2.5 2.5 0 1 1 12 17',
 help:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M9 9Q9 6 12 6C16 6 16 10 14 11Q12 12 12 14M12 17v.4',
 grid:'M5 5h1M12 5h1M19 5h1M5 12h1M12 12h1M19 12h1M5 19h1M12 19h1M19 19h1',
 star:'M12 2L15 9L22 9.5L17 14.5L18.5 22L12 18L5.5 22L7 14.5L2 9.5L9 9Z',
 pen:'M3 21L4 16L17 3Q18 2 19 3L21 5Q22 6 21 7L8 20ZM15 5L19 9',
 inbox:'M3 4H21V20H3ZM3 13H8L10 16H14L16 13H21',
 clock:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M12 6V12L16 15',
 send:'M3 4L22 12L3 20L3 14L14 12L3 10Z',
 file:'M5 3H14L19 8V21H5ZM14 3V8H19',
 down:'M6 9L12 15L18 9',prev:'M15 6L9 12L15 18',next:'M9 6L15 12L9 18',
 more:'M12 4v1M12 11v1M12 18v1',refresh:'M20 9A8 8 0 1 0 19 16M20 4V10H14'
};
document.querySelectorAll('[data-i]').forEach(el=>{
 el.setAttribute('viewBox','0 0 24 24');
 el.setAttribute('aria-hidden','true');
 el.innerHTML='<path d="'+icons[el.dataset.i]+'"/>';
});
const accounts = [
 ['Personal','P','#316eec',12,312],['Work','W','#128460',7,252],
 ['Shop','S','#8e58d9',3,146],['Support','S','#e26e26',5,237],['Family','F','#d94d6d',2,102]
];
const mails=[
 [['Ella Park','Saturday brunch','Does eleven work for you?'],['Leo Morris','Trip photos','I put all the photos in one album.'],['Library','Your hold is ready','Pick up your book this week.'],['Sam Cole','Dinner on Friday','I can bring the salad.'],['The Daily','A weekend in the city','Five things to try this week.'],['Tennis Club','Court booked','See you on Sunday.'],['Mike Reed','New apartment','Here is the listing we discussed.'],['Studio 12','Your class reservation','We saved you a spot.'],['Rory Ellis','The recipe','This is my favorite one.'],['Ava Lee','Coffee tomorrow?','How about the usual place?']],
 [['Maya Chen','Proposal approved','We’re ready to start on Monday.'],['Design Team','New mockups','Take a look at the updated homepage.'],['Ben Wilson','Weekly check-in','Here’s the agenda for this afternoon.'],['Ari Klein','Client feedback','They loved the new direction.'],['Eli Parker','Quarterly report','All figures are up to date.'],['Olivia Ross','Launch checklist','Our final review is tomorrow.'],['Jamie Bell','Team lunch','Meet downstairs at noon.'],['Daniel Kim','Project timeline','Can we move this up a day?'],['Atlas Studio','Final assets','Here are the files you requested.'],['Noah Lee','Meeting notes','Thanks for the update.']],
 [['Storefront','New order #1048','Your customer selected local pickup.'],['Shore Supply','Shipment on the way','Your tracking number is ready.'],['Michael Stone','Product availability','Is this back in stock?'],['Market St.','Inventory update','Your stock count has been updated.'],['Eden Gifts','Custom packaging','Here are our latest samples.'],['Rose & Co.','Wholesale pricing','Our new catalog is ready.'],['Daniel Stone','Pickup time','I’ll be there at three.'],['Alyssa Klein','Thank you!','The gift arrived just in time.'],['Studio 22','Product photos','The final gallery is ready.'],['Jen Park','New colors','Can you order this in blue?']],
 [['Alex Reed','Help with my order','Can I update my shipping address?'],['Emma Ford','Account question','How do I change my display name?'],['Leah Hall','Ticket #4821','Thanks for your quick reply.'],['Robert Silva','Setup help','I’m on the last step.'],['Nina Green','Delivery update','When will my package arrive?'],['Jack Davis','Invoice copy','Could you resend the invoice?'],['Rachel Lee','Issue resolved','Everything works now.'],['Amy Stone','Order status','Thanks for checking on this.'],['Pine Office','New account','Can I invite another member?'],['Tom Rice','Feedback','I love the new design.']]];
mails.push([['Aunt Rose','Family dinner','Who can bring dessert?'],['Leah Hill','Photos from the party','A few of my favorites.'],['Ben Lane','Weekend plans','Let’s meet at the park.'],['Ari Cohen','Our family tree','I found another photo.'],['Ella Park','Visiting next week','We arrive Thursday.'],['David Gray','Train times','The first train leaves at eight.'],['Mama','The recipe','Here are the ingredients.'],['Sam Hill','Road trip','I booked the van.']]);
const buttons=accounts.map(([name,letter,color,count],i)=>{
 const b=document.createElement('button');
 b.className='acct';
 b.title='Show '+name+' inbox';
 b.setAttribute('aria-label',name+', '+count+' unread');
 b.innerHTML='<span class="avatar" style="background:'+color+'">'+letter+'</span><span class="name">'+name+'</span><span class="badge">'+count+'</span>';
 b.onclick=()=>show(i);
 $('#accounts').append(b);
 return b;
});
function show(i){
 const [name,letter,color,count,total]=accounts[i];
 buttons.forEach((b,n)=>b.setAttribute('aria-pressed',n===i));
 $('.current').textContent=letter;
 $('.current').style.backgroundColor=color;
 $('.inbox strong').textContent=count;
 $('.total').textContent='1–50 of '+total;
 $('.sr').textContent='Showing sample '+name+' inbox with '+count+' unread messages.';
 const times=['10:42 AM','9:15 AM','8:03 AM','Dec 9','Dec 9','Dec 8','Dec 7','Dec 6'];
 $('.messages').innerHTML=mails[i].slice(0,8).map(([from,sub,excerpt],j)=>
 '<div class="msg '+(j<Math.min(3,count)?'unread':'')+'"><span class="box"></span><svg aria-hidden="true" class="ico" viewBox="0 0 24 24"><path d="'+icons.star+'"/></svg><span class="from">'+from+'</span><span class="subject">'+sub+'<span> – '+excerpt+'</span></span><time>'+times[j]+'</time></div>').join('');
}
show(0);
$('.rail-toggle').onclick=()=>{
 const compact=$('.layout').classList.toggle('compact');
 const b=$('.rail-toggle');
 b.title=compact?'Expand account sidebar':'Collapse account sidebar';
 b.setAttribute('aria-label',b.title);
 b.setAttribute('aria-expanded',!compact);
};
const player=$('video'),modal=$('dialog');
$('.watch').onclick=()=>{
 modal.showModal();
 player.play().catch(()=>{player.controls=true});
};
$('.close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
modal.onclose=()=>{player.pause();player.currentTime=0};
