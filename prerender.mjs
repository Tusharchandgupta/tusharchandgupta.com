// Generate real page content for browsers, search engines and non-JS readers.
import fs from 'node:fs'
import path from 'node:path'
import { createServer } from 'vite'
import React from 'react'
import { renderToString } from 'react-dom/server'

const origin = 'https://tusharchandgupta.com'
const person = 'Tushar Chand Gupta'
const html = fs.readFileSync('dist/index.html', 'utf8')
const sitemap = fs.readFileSync('dist/sitemap.xml', 'utf8')
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]))
const escape = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const text = s => s.replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&#x27;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g,' ').trim().replace(/\s+([.,])/g,'$1')
const guide = ['# '+person, '', '> Embedded systems, PCB design and firmware portfolio. Public projects, engineering tools and learning resources.', '', '## Portfolio and resources','']
const server = await createServer({
  configFile:false, server:{middlewareMode:true, hmr:false}, appType:'custom',
  optimizeDeps:{noDiscovery:true,include:[]}, esbuild:{jsx:'automatic'},
  plugins:[{name:'static-router',enforce:'pre',transform(code,id){
    if (!id.endsWith('/src/App.tsx')) return
    return "import { StaticRouter as StaticSiteRouter } from 'react-router-dom/server.js';\n" +
      code.replace('export const App: React.FC = () =>', 'export const App = ({ location }) =>')
          .replace('<Router>', '<StaticSiteRouter location={location}>')
          .replace('</Router>', '</StaticSiteRouter>')
  }}]
})
try {
  const { App } = await server.ssrLoadModule('/src/App.tsx')
  for (const u of urls) {
    const route = u.pathname
    if (u.origin !== origin || route.startsWith('/admin') || !/^\/[a-zA-Z0-9/_-]*$/.test(route)) throw Error('Invalid sitemap URL '+u)
    const body = renderToString(React.createElement(App,{location:route}))
    const main = body.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] || body
    const heading = text(main.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] || '') || route.split('/').pop().replaceAll('-',' ')
    const home = route === '/'
    const title = home ? person+' — Embedded Systems & PCB Design' : heading+' | '+person
    const intro = [...main.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map(m=>text(m[1])).find(s=>s.length>45)
    const desc = home ? "Explore Tushar Chand Gupta’s embedded systems portfolio, including KiCad PCB layouts, ESP32 energy monitoring, RFID EV charging and firmware projects." : (intro || text(main)).slice(0,160).replace(/\s+\S*$/,'') 
    const image = origin+'/assets/images/controller.webp'
    const schema = {'@context':'https://schema.org','@type':home?'ProfilePage':'WebPage',url:u.href,name:title,description:desc}
    if(home) schema.mainEntity={'@type':'Person',name:person,url:u.href,sameAs:['https://github.com/tusharchandgupta','https://www.linkedin.com/in/tusharchandgupta'],knowsAbout:['Embedded systems','Firmware','PCB design','ESP32','STM32']}
    const tags = '<title>'+escape(title)+'</title>\n<link rel="canonical" href="'+u.href+'">\n'+
      '<meta name="description" content="'+escape(desc)+'">\n<meta name="robots" content="index,follow,max-image-preview:large">\n'+
      Object.entries({title,description:desc,url:u.href,image}).map(([k,v])=>'<meta property="og:'+k+'" content="'+escape(v)+'">\n<meta name="twitter:'+k+'" content="'+escape(v)+'">').join('\n')+
      '\n<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>'
    const page = html.replace(/<title>.*?<\/title>|<link rel="canonical"[^>]*>|<meta (?:name|property)="(?:(?:og:|twitter:)(?:title|url|image|description)|title|keywords|description)"[^>]*>/g,'')
      .replace('</head>',()=>tags+'\n</head>').replace('<div id="root"></div>',()=>'<div id="root">'+body+'</div>')
    if(!page.includes(body) || !body.length) throw Error('Empty output '+route)
    const file = home?'dist/index.html':'dist'+route+'.html'
    fs.mkdirSync(path.dirname(file),{recursive:true})
    fs.writeFileSync(file,page)
    guide.push('- ['+(home?person:heading)+']('+u.href+')')
    console.log('Rendered',route,title)
  }
  fs.writeFileSync('dist/llms.txt',guide.join('\n')+'\n')
} finally { await server.close() }
