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
const person={'@type':'Person','@id':abs()+'#colorist',name:'Сананда Долгопятов',alternateName:'Sananda Dolgopyatov',jobTitle:'Колорист',url:abs(),sameAs:['https://www.instagram.com/sananda_colorist/','https://www.imdb.com/name/nm18928225/'],description:cfg.person.description,hasOccupation:{'@type':'Occupation',name:'Колорист',alternateName:'Colorist'}};
const website={'@type':'WebSite','@id':abs()+'#website',url:abs(),name:person.name+' | Колорист',inLanguage:'ru',publisher:{'@id':person['@id']}};
const all=Object.keys(cfg.pages), disk=fs.readdirSync(path.join(root,'projects')).filter(p=>p.endsWith('.html')).map(p=>'projects/'+p);
assert.deepEqual([...all].sort(),['index.html',...disk].sort());
for(const [file,row] of Object.entries(cfg.pages)){
 const [shortTitle,description,imgAlt,slug]=row, isHome=file==='index.html';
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
 const tags=['<!-- SEO:START -->','<title>'+e(title)+'</title>','<meta name="description" content="'+e(description)+'">','<meta name="robots" content="index, follow, max-image-preview:large">','<link rel="canonical" href="'+e(canonical)+'">',...Object.entries(props).map(([k,v])=>'<meta property="og:'+k+'" content="'+e(v)+'">'),...Object.entries(x).map(([k,v])=>'<meta name="twitter:'+k+'" content="'+e(v)+'">'),'<script type="application/ld+json">'+JSON.stringify(graph).replace(/</g,'\\u003c')+'</script>','<!-- SEO:END -->'];
 const html=read(file), seoBlock=/<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/g;
 const head=html.slice(0,html.indexOf('</head>'));
 assert.equal([...html.matchAll(seoBlock)].length,1,'Expected one SEO block: '+file);
 assert.equal([...head.matchAll(seoBlock)].length,1,'SEO block must be in head: '+file);
 assert.equal((head.match(/<title>/g)||[]).length,1,'Expected one title: '+file);
 put(file,html.replace(seoBlock,()=>tags.join('\n')));
}
const prepPath='preparation/', prepFile=prepPath+'index.html';
const prepHtml=read(prepFile), headEnd=prepHtml.indexOf('</head>');
assert(headEnd>=0,'Missing head in '+prepFile);
let prepHead=prepHtml.slice(0,headEnd);
for (const [pattern,tag] of [
 [/<title>[^<]*<\/title>/g,'<title>'+e(cfg.preparation.title)+'</title>'],
 [/<meta name="description" content="[^"]*">/g,'<meta name="description" content="'+e(cfg.preparation.description)+'">'],
 [/<link rel="canonical" href="[^"]*">/g,'<link rel="canonical" href="'+e(abs(prepPath))+'">'],
]){
 assert.equal([...prepHead.matchAll(pattern)].length,1,'Expected a unique '+pattern+' in '+prepFile);
 prepHead=prepHead.replace(pattern,()=>tag);
}
put(prepFile,prepHead+prepHtml.slice(headEnd));
put('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[...all,prepPath].map(f=>'  <url><loc>'+e(abs(f==='index.html'?'':f))+'</loc></url>').join('\n')+'\n</urlset>\n');
put('robots.txt','User-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: *\nAllow: /\nSitemap: '+abs('sitemap.xml')+'\n');
if(process.argv.includes('--check')){for(const [p,s] of writes)assert(read(p)===s,'Generated file differs: '+p);}
else for(const [p,s] of writes)fs.writeFileSync(path.join(root,p),s,'utf8');
console.log(writes.size+' files verified for '+base.href);
