
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),cfg=JSON.parse(fs.readFileSync(path.join(__dirname,'seo.json'),'utf8'));
const base=new URL(process.env.PORTFOLIO_URL||cfg.siteUrl);
assert(base.protocol==='https:'&&base.pathname.endsWith('/')&&!base.search&&!base.hash&&!base.username&&!base.password,'Expected an HTTPS base URL ending in /');
const e=(s)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const abs=(p='')=>new URL(p,base).href;
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const writes=new Map();
const put=(p,s)=>writes.set(p,s);
const person={'@type':'Person','@id':abs()+'#colorist',name:'Сананда Долгопятов',alternateName:'Sananda Dolgopyatov',jobTitle:'Колорист',url:abs(),sameAs:['https://www.instagram.com/sananda_colorist/','https://www.imdb.com/name/nm18928225/']};
const website={'@type':'WebSite','@id':abs()+'#website',url:abs(),name:person.name+' | Колорист',inLanguage:'ru',publisher:{'@id':person['@id']}};
const all=Object.keys(cfg.pages), disk=fs.readdirSync(path.join(root,'projects')).filter(p=>p.endsWith('.html')).map(p=>'projects/'+p);
assert.deepEqual([...all].sort(),['index.html',...disk].sort());
const home=read('index.html');
const escRe=s=>s.replace(/[.*+?^\${}()|[\]\\]/g,'\\$&');
const coverPaths=new Map([...home.matchAll(/<article data-tones="[^"]*"><a class="project" href="projects\/([a-z0-9-]+)\.html"><div class="tile"><img src="([^"]+)"/g)].map(([,s,p])=>[s,p]));
assert.equal(coverPaths.size,disk.length);
for(const [file,row] of Object.entries(cfg.pages)){
 const [shortTitle,description,imgAlt,slug,visible]=row, isHome=file==='index.html';
 const canonical=abs(isHome?'':file), title=isHome?shortTitle:shortTitle+' | Сананда Долгопятов', preview='assets/social/'+slug+'.jpg';
 assert(fs.existsSync(path.join(root,preview)),preview);
 assert(description.length<170);
 const previewUrl=abs(preview);
 const pic={'@type':'ImageObject',url:previewUrl,contentUrl:previewUrl,width:1200,height:630,caption:imgAlt};
 const breadcrumbs={'@type':'BreadcrumbList','@id':canonical+'#breadcrumb',itemListElement:[{'@type':'ListItem',position:1,name:'Портфолио',item:abs()},{'@type':'ListItem',position:2,name:shortTitle.split(' | ')[0],item:canonical}]};
 const page={'@type':isHome?'ProfilePage':'WebPage','@id':canonical+'#page',url:canonical,name:title,description,inLanguage:'ru',isPartOf:{'@id':website['@id']},primaryImageOfPage:pic,...(isHome?{mainEntity:{'@id':person['@id']}}:{breadcrumb:{'@id':breadcrumbs['@id']}})};
 const graph={'@context':'https://schema.org','@graph':[website,page,...(isHome?[person]:[breadcrumbs])]};
 const props={type:'website',site_name:person.name+' | Колорист',locale:'ru_RU',title,description,url:canonical,image:previewUrl,'image:secure_url':previewUrl,'image:type':'image/jpeg','image:width':'1200','image:height':'630','image:alt':imgAlt};
 const x={card:'summary_large_image',title,description,image:previewUrl,'image:alt':imgAlt};
 let html=read(file).replace(/\r?\n?<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->\r?\n?/g,'').replace(/<title>[^<]*<\/title>|<meta name="description" content="[^"]*">/g,'');
 const tags=['<!-- SEO:START -->','<title>'+e(title)+'</title>','<meta name="description" content="'+e(description)+'">','<meta name="robots" content="index, follow, max-image-preview:large">','<link rel="canonical" href="'+e(canonical)+'">',...Object.entries(props).map(([k,v])=>'<meta property="og:'+k+'" content="'+e(v)+'">'),...Object.entries(x).map(([k,v])=>'<meta name="twitter:'+k+'" content="'+e(v)+'">'),'<script type="application/ld+json">'+JSON.stringify(graph).replace(/</g,'\\u003c')+'</script>','<!-- SEO:END -->'];
 html=html.replace('</head>','\n'+tags.join('\n')+'\n</head>');
 if(!isHome){
   const pattern=/<p(?: class="case-summary")?>((?:(?!<\/p>)[\s\S])*?)(?=<br><a class="case-watch"|<\/p>)/;
   const target=/<\/h1><\/div><p[^>]*>[\s\S]*?<\/p>/;
   assert(target.test(html),file);
   html=html.replace(target,m=>m.replace(pattern,()=>'<p class="case-summary">'+e(visible)));
   const s=coverPaths.get(slug);assert(s,slug);
   const img=new RegExp('(<img src="\\.\\.\\/'+escRe(s)+'" alt=")[^"]*(")');
   html=html.replace(img,(_,a,b)=>a+e(imgAlt)+b);
 }else{
   html=html.replace(/(<article data-tones="[^"]*"><a class="project" href="(projects\/[a-z0-9-]+\.html)"><div class="tile"><img [^>]+? alt=")[^"]*(")/g,(_,a,p,b)=>a+e(cfg.pages[p][2])+b);
 }
 assert.equal((html.match(/<title>/g)||[]).length,1);
 put(file,html);
}
put('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+all.map(f=>'  <url><loc>'+e(abs(f==='index.html'?'':f))+'</loc></url>').join('\n')+'\n</urlset>\n');
put('robots.txt','User-agent: *\nAllow: /\nSitemap: '+abs('sitemap.xml')+'\n');
if(process.argv.includes('--check')){for(const [p,s] of writes)assert(read(p)===s,'Generated file differs: '+p);}
else for(const [p,s] of writes)fs.writeFileSync(path.join(root,p),s,'utf8');
console.log(writes.size+' files verified for '+base.href);
