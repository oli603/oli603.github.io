const snapshot = "\n<p><strong>Mobile</strong></p>\n<p>\n  <img src=\"assets/toolkit/dart.svg\" width=\"158\" alt=\"Dart\" />\n  <img src=\"assets/toolkit/flutter.svg\" width=\"158\" alt=\"Flutter\" />\n  <img src=\"assets/toolkit/firebase.svg\" width=\"158\" alt=\"Firebase\" />\n  <img src=\"assets/toolkit/firestore.svg\" width=\"158\" alt=\"Firestore\" />\n  <img src=\"assets/toolkit/auto-expo.svg\" width=\"158\" alt=\"Expo\" />\n  <img src=\"assets/toolkit/auto-react-native.svg\" width=\"158\" alt=\"React Native\" />\n  <img src=\"assets/toolkit/auto-riverpod.svg\" width=\"158\" alt=\"Riverpod\" />\n</p>\n\n<p><strong>Languages</strong></p>\n<p>\n  <img src=\"assets/toolkit/typescript.svg\" width=\"158\" alt=\"TypeScript\" />\n  <img src=\"assets/toolkit/javascript.svg\" width=\"158\" alt=\"JavaScript\" />\n  <img src=\"assets/toolkit/python.svg\" width=\"158\" alt=\"Python\" />\n  <img src=\"assets/toolkit/java.svg\" width=\"158\" alt=\"Java\" />\n</p>\n\n<p><strong>Frontend</strong></p>\n<p>\n  <img src=\"assets/toolkit/react.svg\" width=\"158\" alt=\"React\" />\n  <img src=\"assets/toolkit/nextjs.svg\" width=\"158\" alt=\"Next.js\" />\n  <img src=\"assets/toolkit/tailwind-css.svg\" width=\"158\" alt=\"Tailwind CSS\" />\n  <img src=\"assets/toolkit/vite.svg\" width=\"158\" alt=\"Vite\" />\n  <img src=\"assets/toolkit/auto-gsap.svg\" width=\"158\" alt=\"GSAP\" />\n</p>\n\n<p><strong>Backend</strong></p>\n<p>\n  <img src=\"assets/toolkit/nodejs.svg\" width=\"158\" alt=\"Node.js\" />\n  <img src=\"assets/toolkit/express.svg\" width=\"158\" alt=\"Express\" />\n  <img src=\"assets/toolkit/nestjs.svg\" width=\"158\" alt=\"NestJS\" />\n  <img src=\"assets/toolkit/socketio.svg\" width=\"158\" alt=\"Socket.IO\" />\n  <img src=\"assets/toolkit/auto-fastapi.svg\" width=\"158\" alt=\"FastAPI\" />\n</p>\n\n<p><strong>Data &amp; testing</strong></p>\n<p>\n  <img src=\"assets/toolkit/prisma.svg\" width=\"158\" alt=\"Prisma\" />\n  <img src=\"assets/toolkit/postgresql.svg\" width=\"158\" alt=\"PostgreSQL\" />\n  <img src=\"assets/toolkit/vitest.svg\" width=\"158\" alt=\"Vitest\" />\n  <img src=\"assets/toolkit/playwright.svg\" width=\"158\" alt=\"Playwright\" />\n  <img src=\"assets/toolkit/auto-drizzle.svg\" width=\"158\" alt=\"Drizzle\" />\n  <img src=\"assets/toolkit/auto-mysql.svg\" width=\"158\" alt=\"MySQL\" />\n  <img src=\"assets/toolkit/auto-pytest.svg\" width=\"158\" alt=\"pytest\" />\n  <img src=\"assets/toolkit/auto-redis.svg\" width=\"158\" alt=\"Redis\" />\n</p>\n\n<p><strong>Development</strong></p>\n<p>\n  <img src=\"assets/toolkit/git.svg\" width=\"158\" alt=\"Git\" />\n  <img src=\"assets/toolkit/github.svg\" width=\"158\" alt=\"GitHub\" />\n  <img src=\"assets/toolkit/actions.svg\" width=\"158\" alt=\"Actions\" />\n  <img src=\"assets/toolkit/docker.svg\" width=\"158\" alt=\"Docker\" />\n  <img src=\"assets/toolkit/auto-eslint.svg\" width=\"158\" alt=\"ESLint\" />\n  <img src=\"assets/toolkit/auto-maven.svg\" width=\"158\" alt=\"Maven\" />\n</p>\n";
(() => {
 const root='https://raw.githubusercontent.com/oli603/oli603/main/';
 const list=document.querySelector('#badges'), filters=document.querySelector('#filters');
 const local=new Set([...snapshot.matchAll(/assets\/toolkit\/([\w.-]+\.svg)/g)].map(m=>m[1]));
 const make=(tag,cls)=>{const el=document.createElement(tag);el.className=cls||'';return el};
 let active='All',previous='';
 function parse(text){
   const groups=[];
   for(const [,raw,items] of text.matchAll(/<p><strong>([^<]+)<\/strong><\/p>\s*<p>([\s\S]*?)<\/p>/g)){
     const badges=[...items.matchAll(/src="assets\/toolkit\/([\w.-]+\.svg)"[^>]*alt="([^"]+)"/g)].map(m=>m.slice(1));
     if(badges.length)groups.push([raw.replaceAll('&amp;','&'),badges]);
   }
   return groups
 }
 function filter(name){
   active=name;
   for(const b of filters.children)b.setAttribute('aria-pressed',b.textContent===name);
   for(const row of list.children)row.hidden=name!=='All'&&row.dataset.group!==name;
 }
 function paint(text){
   const groups=parse(text);
   if(!groups.length||JSON.stringify(groups)===previous)return;
   previous=JSON.stringify(groups);
   list.replaceChildren();filters.replaceChildren();
   const labels=['All',...groups.map(g=>g[0])];
   for(const title of labels){
     const b=make('button');b.textContent=title;b.onclick=()=>filter(title);filters.append(b)
   }
   for(const [title,badges] of groups){
     const row=make('div','kitrow'),heading=make('h4'),grid=make('div','kitgrid');
     row.dataset.group=title;heading.textContent=title;
     for(const [file,label] of badges){
       const img=new Image(),still=make('canvas');
       img.alt=label;still.width=360;still.height=116;still.setAttribute('role','img');still.setAttribute('aria-label',label);
       const ctx=still.getContext('2d');
       img.onload=()=>ctx.drawImage(img,0,0,360,116);
       img.onerror=()=>{ctx.fillStyle='#c6ff33';ctx.font='32px Arial';ctx.fillText(label,10,70);img.replaceWith(document.createTextNode(label))};
       img.src=local.has(file)?'badges/'+file:root+'assets/toolkit/'+file;
       grid.append(img,still);
     }
     row.append(heading,grid);list.append(row)
   }
   filter(labels.includes(active)?active:'All')
 }
 async function refresh(){
   try{
     const res=await fetch(root+'README.md',{cache:'no-cache',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(15000)});
     if(!res.ok)return;
     const part=(await res.text()).match(/<!-- toolkit:auto -->([\s\S]*?)<!-- \/toolkit:auto -->/);
     if(part){paint(part[1]);list.dataset.source='github'}
   }catch{ /* Keep the bundled badges or the last successful refresh. */ }
 }
 paint(snapshot);refresh();
 window.addEventListener('online',refresh);
 setInterval(refresh,30*60*1000);
})();
