'use client'

import {useState} from 'react'
import {ArrowUpRight, Soup, MessagesSquare} from 'lucide-react'
import {useAppStore} from '@/store'
import './kitchen.css'

const menu = [
  ['noodles.jpg','番茄鸡蛋挂面','20 分钟','番茄、鸡蛋、挂面'],
  ['shrimp.webp','白灼鲜虾','15 分钟','鲜虾、生姜、小葱'],
  ['curry.jpg','日式咖喱饭','30 分钟','土豆、胡萝卜、洋葱'],
  ['fish.jpg','清蒸鲈鱼','25 分钟','鲈鱼、生姜、小葱']
]

export default function Kitchen(){
  const [query,setQuery]=useState('')
  const [prefs,setPrefs]=useState<string[]>([])
  const create=useAppStore(s=>s.createChatSession)
  function ask(question:string){
    const prompt=[question,...prefs].join('，')
    const id=create(question.slice(0,24))
    window.location.assign('/chat?session='+encodeURIComponent(id)+'&q='+encodeURIComponent(prompt))
  }
  return <main className="kitchen">
    <nav><strong><Soup size={30}/> 食序 <small>SHIXU</small></strong><a href="/chat"><MessagesSquare size={18}/> 我的对话</a></nav>
    <section>
      <div className="pantry">
        <small>食序  /  AI 菜谱助手</small>
        <h1>冰箱里有什么？<br/>一起做顿好饭。</h1>
        <form onSubmit={e=>{e.preventDefault();ask(query.trim() || '推荐一道家常菜')}}>
          <input aria-label="食材或问题" maxLength={200} placeholder="比如，番茄和鸡蛋能做什么？" value={query} onChange={e=>setQuery(e.target.value)}/>
          <button>找菜谱 <ArrowUpRight size={18}/></button>
        </form>
        <div className="flavors">{['一人食','20 分钟内','少油','不吃辣'].map(t=><button key={t} aria-pressed={prefs.includes(t)} onClick={()=>setPrefs(p=>p.includes(t)?p.filter(x=>x!==t):[...p,t])}>{t}</button>)}</div>
      </div>
      <button className="special" onClick={()=>ask('番茄鸡蛋挂面怎么做？')}><img src="/menu/noodles.jpg" alt="番茄鸡蛋挂面"/><span>今日灵感　/　番茄鸡蛋挂面 ↗</span></button>
    </section>
    <h2>家常小菜单 <small>选一道，问做法</small></h2>
    <div className="dishes">{menu.slice(1).map(([img,name,time,items])=><button key={img} onClick={()=>ask(name+'怎么做？请列出食材和详细步骤。')}>
      <img src={'/menu/'+img} alt=""/><div><small>{time}</small><b>{name} ↗</b><p>{items}</p></div>
    </button>)}</div>
  </main>
}
