import {useEffect,useState} from 'react'
import {books,categories,events,articles,cover,coverFallback,money} from './data/books.js'

const useHash=()=>{const g=()=>location.hash.replace(/^#\/?/,'')||'';const[h,s]=useState(g());useEffect(()=>{const f=()=>{s(g());window.scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);return h.split('/')}
function makeCoverPlaceholder(b) {
 const title = b.title.replace(/[&<>]/g, '')
 const author = b.author.replace(/[&<>]/g, '')
 const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="620" viewBox="0 0 420 620"><rect width="420" height="620" fill="#e9dfc8"/><rect x="18" y="18" width="384" height="584" fill="none" stroke="#25251f" stroke-width="2"/><text x="38" y="92" font-family="Georgia,serif" font-size="17" letter-spacing="4" fill="#3549d8">THE READING ROOM</text><path d="M38 130H382" stroke="#25251f"/><text x="38" y="260" font-family="Georgia,serif" font-size="43" font-weight="bold" fill="#191a20">${title.slice(0,26)}</text><text x="38" y="540" font-family="Arial,sans-serif" font-size="19" fill="#191a20">${author.slice(0,34)}</text></svg>`
 return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}
function Cover({b,className=''}) {
 const [src,setSrc] = useState(cover(b))
 const [attempt,setAttempt] = useState(0)
 const [failed,setFailed] = useState(false)
 const loadFallback = async () => {
   if (attempt === 0) {
     setAttempt(1)
     setSrc(coverFallback(b).replace('-L.jpg','-M.jpg'))
     return
   }
   if (attempt === 1) {
     setAttempt(2)
     try {
       const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=isbn:${encodeURIComponent(b.isbn)}`)
       if (!response.ok) throw new Error('Google Books lookup failed')
       const data = await response.json()
       const links = data.items?.[0]?.volumeInfo?.imageLinks
       const image = links?.thumbnail || links?.smallThumbnail
       if (image) {
         setSrc(image.replace(/^http:/,'https:').replace('zoom=1','zoom=2'))
         return
       }
     } catch (error) {
       console.warn(`No remote cover found for ${b.title}`, error)
     }
     setSrc(makeCoverPlaceholder(b))
     return
   }
   if (attempt === 2) {
     setAttempt(3)
     setSrc(makeCoverPlaceholder(b))
     return
   }
   setFailed(true)
 }
 if (failed) return <div className={'cover cover-fallback '+className} role="img" aria-label={`Cover unavailable for ${b.title}`} />
 return <img className={'cover '+className} src={src} alt={`Cover of ${b.title} by ${b.author}`} loading="lazy" onError={loadFallback}/>
}
const A=({to,children,...p})=><a href={'#/'+to} {...p}>{children}</a>

function Book({b,add}){return(<article className="book"><A to={'book/'+b.slug} className="book-img"><Cover b={b}/></A>
<div className="book-meta"><span className="label">{b.category}</span><h3>{b.title}</h3><p>{b.author}</p>
<div className="row"><span><b>{money(b.price)}</b> {b.mrp>b.price&&<s>{money(b.mrp)}</s>}</span><button className="btn sm" onClick={()=>add(b.slug)}>Add to bag</button></div></div></article>)}

const photo=n=>`${import.meta.env.BASE_URL}images/bookstore/${n}.jpg`
const photoFallbacks = {
 'bookstore-interior':'https://images.unsplash.com/photo-1507842217343-583bb7270b66?fit=crop&w=1400&q=85&fm=jpg',
 'bookshelves':'https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?fit=crop&w=900&q=85&fm=jpg',
 'reading-space':'https://images.unsplash.com/photo-1512820790803-83ca734da794?fit=crop&w=900&q=85&fm=jpg',
 'book-display':'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?fit=crop&w=900&q=85&fm=jpg'
}
function Photo({n,alt,className=''}) {
 const [src,setSrc] = useState(photo(n))
 const [fallback,setFallback] = useState(false)
 return <img className={'photo '+className} src={src} alt={alt} loading="lazy" onError={()=>{
   if (!fallback && photoFallbacks[n]) { setFallback(true); setSrc(photoFallbacks[n]) }
   else setSrc(`data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="#e8e4da"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Georgia" font-size="28" fill="#25251f">The Reading Room</text></svg>`)}`)
 }}/>
}
const collections=[
 {t:'For the curious mind',d:'Non-fiction, psychology and science that change how you see things.',s:['sapiens','psychology-of-money','ikigai'],c:'Non-fiction'},
 {t:'Stories that stay',d:'Literary fiction and emotional novels you will keep thinking about.',s:['midnight-library','the-alchemist','educated'],c:'Fiction'},
 {t:'A little escape',d:'Mystery, fantasy and adventure for when you want to disappear into a book.',s:['silent-patient','dune','the-gruffalo'],c:'Mystery & Thriller'},
]
function Collections(){return <section className="wrap band"><h2>Good books. Better recommendations.</h2><div className="colls">{collections.map((c,i)=><article key={c.t} className={'coll c'+i}><div className="stack">{c.s.map(x=>books.find(b=>b.slug===x)).map(b=><A key={b.slug} to={'book/'+b.slug}><Cover b={b}/></A>)}</div><h3>{c.t}</h3><p>{c.d}</p><A to={'books/'+encodeURIComponent(c.c)} className="btn ghost sm">Explore collection</A></article>)}</div></section>}
function Story(){return <section className="wrap band story"><div className="story-text"><h2>More than a place to buy books.</h2><p className="lead">A place for curious minds, unexpected discoveries and stories waiting to be found.</p>
<ul className="values"><li><b>Curated, not crowded.</b> Every shelf is chosen by a person.</li><li><b>Room to linger.</b> Reading spaces for taking your time.</li><li><b>Open to everyone.</b> Books for every age and mood.</li></ul><A to="about" className="btn dark">Learn more</A></div>
<Photo n="bookstore-interior" alt="Interior of an independent bookstore" className="p1"/><Photo n="bookshelves" alt="Shelves filled with books" className="p2"/><Photo n="reading-space" alt="A quiet reading space with seating" className="p3"/><Photo n="book-display" alt="A table display of books" className="p4"/></section>}

function Home({add}){const[hover,setHover]=useState(categories[0]);const hb=books.find(b=>b.category===hover)||books[0]
 const[email,setEmail]=useState('');const[msg,setMsg]=useState(null)
 const sub=e=>{e.preventDefault();/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)?(setMsg({ok:1,t:'You are on the list. Thank you.'}),setEmail('')):setMsg({t:'Enter a valid email address, like name@example.com.'})}
 return <>
 <section className="hero wrap"><div className="hero-text"><h1>There’s a world between these covers.</h1><p className="lead">Independent books. Unexpected discoveries. Stories that stay with you.</p>
 <div className="ctas"><A to="books" className="btn">Explore the bookshelves</A><A to="books" className="btn ghost">Discover our picks</A></div></div>
 <div className="spines" aria-hidden="false">{books.slice(0,6).map((b,i)=><A key={b.slug} to={'book/'+b.slug} className={'spine s'+i}><Cover b={b}/></A>)}</div></section>
 <section className="wrap band"><h2>Find your next obsession.</h2><p className="lead">From unexpected discoveries to books you cannot put down.</p>
 <div className="shelves"><ul>{categories.map((c,i)=><li key={c} onMouseEnter={()=>setHover(c)} onFocus={()=>setHover(c)}><A to={'books/'+encodeURIComponent(c)}><span className="idx">{String(i+1).padStart(2,'0')}</span><span className="cat">{c}</span><span className="cnt">{books.filter(b=>b.category===c).length}</span></A></li>)}</ul>
 <div className="preview"><Cover b={hb}/></div></div></section>
 <section className="wrap band"><h2>Currently on everyone’s shelf.</h2><div className="grid">{books.slice(0,8).map(b=><Book key={b.slug} b={b} add={add}/>)}</div></section>
 <Collections/>
 <section className="botm"><div className="wrap botm-in"><div><h2>One book. A thousand thoughts.</h2><p className="lead">Sapiens, by Yuval Noah Harari, traces how a minor ape became the planet’s dominant force, and what we invented along the way.</p><p>Vintage · Non-fiction · {money(499)}</p><div className="ctas"><A to="book/sapiens" className="btn dark">View book</A><button className="btn ghost" onClick={()=>add('sapiens')}>Add to bag</button></div></div><Cover b={books[6]}/></div></section>
 <Story/>
 <section className="wrap band"><h2>Meet us between the pages.</h2><p className="note">Sample schedule. Replace with your real events.</p><ul className="cal">{events.map(e=><li key={e.id}><span className="date">{e.date}</span><A to={'event/'+e.id}><b>{e.title}</b><br/>{e.time} · {e.desc}</A></li>)}</ul></section>
 <section className="wrap band"><h2>Thoughts from the shelves.</h2><div className="journal">{articles.map((a,i)=><A key={a.id} to={'article/'+a.id} className={'art a'+i}><span className="label">{a.cat} · {a.mins} min</span><h3>{a.title}</h3><p>{a.intro}</p></A>)}</div></section>
 <section className="news"><div className="wrap"><h2>Let stories find you.</h2><p className="lead">New arrivals, thoughtful recommendations and occasional notes from our shelves.</p>
 <form onSubmit={sub} noValidate><label className="sr" htmlFor="em">Email</label><input id="em" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Your email"/><button className="btn dark">Subscribe</button></form>
 {msg&&<p role="status" className={msg.ok?'ok':'err'}>{msg.t}</p>}</div></section></>}

function Books({add,cat}){const[q,setQ]=useState('');const[sort,setSort]=useState('');const[c,setC]=useState(cat?decodeURIComponent(cat):'All')
 let l=books.filter(b=>(c==='All'||b.category===c)&&(b.title+b.author).toLowerCase().includes(q.toLowerCase()))
 if(sort==='lo')l=[...l].sort((a,b)=>a.price-b.price);if(sort==='hi')l=[...l].sort((a,b)=>b.price-a.price);if(sort==='az')l=[...l].sort((a,b)=>a.title.localeCompare(b.title))
 return <section className="wrap page"><h1>Books</h1><div className="filters"><input aria-label="Search by title or author" placeholder="Search title or author" value={q} onChange={e=>setQ(e.target.value)}/>
 <select aria-label="Category" value={c} onChange={e=>setC(e.target.value)}><option>All</option>{categories.map(x=><option key={x}>{x}</option>)}</select>
 <select aria-label="Sort" value={sort} onChange={e=>setSort(e.target.value)}><option value="">Featured</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option><option value="az">Title A–Z</option></select></div>
 {l.length?<div className="grid">{l.map(b=><Book key={b.slug} b={b} add={add}/>)}</div>:<p className="empty">No books match “{q}”. Try a different title, author or category.</p>}</section>}

function Detail({slug,add}){const b=books.find(x=>x.slug===slug);if(!b)return <p className="wrap page">Book not found. <A to="books">Browse all books</A></p>
 return <section className="wrap page detail"><Cover b={b}/><div><span className="label">{b.category}</span><h1>{b.title}</h1><p className="lead">{b.author}</p><p>{b.blurb}</p><p>Publisher: {b.publisher}<br/>ISBN: {b.isbn}</p><p className="price">{money(b.price)} <s>{money(b.mrp)}</s></p><button className="btn" onClick={()=>add(b.slug)}>Add to bag</button></div></section>}

function Bag({bag,setQty}){const items=Object.entries(bag).map(([s,q])=>({b:books.find(x=>x.slug===s),q})).filter(i=>i.b);const total=items.reduce((t,i)=>t+i.b.price*i.q,0)
 return <section className="wrap page"><h1>Your bag</h1>{!items.length?<p className="empty">Your bag is empty. <A to="books">Find something to read</A>.</p>:<>
 <ul className="bag">{items.map(({b,q})=><li key={b.slug}><Cover b={b}/><div><b>{b.title}</b><br/>{b.author}</div><div className="qty"><button aria-label="Decrease" onClick={()=>setQty(b.slug,q-1)}>−</button><span>{q}</span><button aria-label="Increase" onClick={()=>setQty(b.slug,q+1)}>+</button></div><span>{money(b.price*q)}</span><button className="link" onClick={()=>setQty(b.slug,0)}>Remove</button></li>)}</ul>
 <p className="total">Subtotal {money(total)}<br/><b>Total {money(total)}</b></p><p className="note">Checkout is not connected in this template.</p></>}</section>}

function Simple({kind,id}){const list=kind==='event'?events:articles;const x=list.find(i=>i.id===id)
 if(!x)return <p className="wrap page">Not found.</p>
 return <section className="wrap page narrow"><h1>{x.title}</h1>{kind==='event'?<><p className="lead">{x.date} · {x.time}</p><p>{x.desc}</p><RSVP/></>:<><p className="lead">{x.intro}</p><p>{x.body}</p></>}</section>}
function RSVP(){const[d,s]=useState(false);return d?<p role="status" className="ok">Registered (sample). We will confirm by email.</p>:<button className="btn" onClick={()=>s(true)}>Register</button>}
function List({kind}){const l=kind==='events'?events:articles;return <section className="wrap page"><h1>{kind==='events'?'Events':'Journal'}</h1><ul className="cal">{l.map(i=><li key={i.id}><span className="date">{i.date||i.cat}</span><A to={(kind==='events'?'event/':'article/')+i.id}><b>{i.title}</b></A></li>)}</ul></section>}

export default function App(){const r=useHash();const[bag,setBag]=useState(()=>{try{return JSON.parse(localStorage.getItem('rr-bag'))||{}}catch{return {}}});const[open,setOpen]=useState(false);const[q,setQ]=useState('')
 useEffect(()=>{try{localStorage.setItem('rr-bag',JSON.stringify(bag))}catch{}},[bag])
 const add=s=>setBag(b=>({...b,[s]:(b[s]||0)+1}));const setQty=(s,n)=>setBag(b=>{const c={...b};n<=0?delete c[s]:c[s]=n;return c})
 const count=Object.values(bag).reduce((a,b)=>a+b,0);const p=r[0]
 let page=<Home add={add}/>
 if(p==='books')page=<Books add={add} cat={r[1]} key={r[1]}/>;else if(p==='book')page=<Detail slug={r[1]} add={add}/>;else if(p==='bag')page=<Bag bag={bag} setQty={setQty}/>
 else if(p==='event'||p==='article')page=<Simple kind={p} id={r[1]}/>;else if(p==='events'||p==='journal')page=<List kind={p}/>
 else if(p==='about')page=<section className="wrap page narrow"><h1>More than a place to buy books.</h1><p className="lead">A place for curious minds, unexpected discoveries and stories waiting to be found.</p><p>Contact: hello@example.com (sample)</p></section>
 const nav=[['Discover',''],['Books','books'],['Collections','books'],['Journal','journal'],['Events','events'],['About','about']]
 return <><div className="strip">Good stories. Good company. Always open to discovery.</div>
 <header className="head wrap"><A to="" className="logo">The Reading Room</A>
 <button className="menu" aria-expanded={open} onClick={()=>setOpen(!open)}>Menu</button>
 <nav className={open?'open':''} onClick={()=>setOpen(false)}>{nav.map(([n,t])=><A key={n} to={t} className={p===t.split('/')[0]?'on':''}>{n}</A>)}</nav>
 <div className="tools"><form onSubmit={e=>{e.preventDefault();location.hash='/books'}}><input aria-label="Search" placeholder="Search" value={q} onChange={e=>setQ(e.target.value)}/></form><A to="bag" className="bagbtn">Bag <span key={count} className="pop">{count}</span></A></div></header>
 <main>{page}</main>
 <footer className="foot"><div className="wrap"><p className="big">The Reading Room</p><p>There is more to discover between the covers.</p>
 <div className="fcols"><div>{nav.slice(1).map(([n,t])=><A key={n} to={t}>{n}</A>)}</div><div>{categories.slice(0,4).map(c=><A key={c} to={'books/'+encodeURIComponent(c)}>{c}</A>)}</div><div>hello@example.com<br/>Sample address, Chennai</div></div><small>© 2026 The Reading Room. Sample business details; edit before launch.</small></div></footer></>}
