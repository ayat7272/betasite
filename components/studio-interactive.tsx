'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight, Menu, X, Maximize2 } from 'lucide-react';
import { studio, whatsappLink } from '../lib/studio';
const navigation=[['Услуги','#services'],['Стоимость','#prices'],['Галерея','#gallery'],['Отзывы','#reviews'],['Контакты','#contacts']];
export function Header(){
 const [open,setOpen]=useState(false);
 return <header className="site-header"><div className="container header-inner"><a href="#top" className="wordmark" aria-label="Aurum Detailing — начало страницы">AURUM<span>DETAILING · ALMATY</span></a><nav aria-label="Основная навигация" id="site-nav" className={open?'navigation is-open':'navigation'}>{navigation.map(([label,url])=><a key={url} href={url} onClick={()=>setOpen(false)}>{label}</a>)}</nav><a className="header-book" href={whatsappLink()} target="_blank" rel="noopener noreferrer">Записаться <ArrowUpRight size={16}/></a><button className="menu-toggle" aria-label={open?'Закрыть меню':'Открыть меню'} aria-expanded={open} aria-controls="site-nav" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></header>
}
const photos=[
 {id:0,title:'BMW XM',subtitle:'Отражения в деталях',category:'Автомобили',position:'center 63%'},
 {id:1,title:'BMW X7',subtitle:'В процессе работы',category:'Процесс',position:'center 52%'},
 {id:5,title:'Внимание к поверхности',subtitle:'Работа с кузовом',category:'Процесс',position:'center'},
 {id:9,title:'Mercedes-Benz',subtitle:'В пространстве студии',category:'Автомобили',position:'center 60%'},
 {id:10,title:'BMW',subtitle:'У Aurum Detailing',category:'Автомобили',position:'center 65%'},
 {id:11,title:'Toyota',subtitle:'Снимок из студии',category:'Автомобили',position:'center 65%'},
];
export function Gallery(){
 const [filter,setFilter]=useState('Все фотографии');
 const [active,setActive]=useState<number|null>(null);
 const dialog=useRef<HTMLDialogElement>(null);
 const shown=photos.filter(p=>filter==='Все фотографии'||p.category===filter);
 useEffect(()=>{
  if(active!==null){dialog.current?.showModal();document.body.style.overflow='hidden'}
  else {dialog.current?.close();document.body.style.overflow=''}
  return ()=>{document.body.style.overflow=''};
 },[active]);
 function step(direction:number){setActive(index=>index===null?null:(index+direction+photos.length)%photos.length)}
 return <><div className="gallery-toolbar"><div className="gallery-tabs" aria-label="Фильтр фотографий">{['Все фотографии','Автомобили','Процесс'].map(f=><button key={f} aria-pressed={filter===f} className={filter===f?'selected':''} onClick={()=>setFilter(f)}>{f}</button>)}</div><span className="photo-source">Реальные фото из 2ГИС ↗</span></div><div className="gallery-grid">{shown.map(p=><button key={p.id} className="gallery-item" onClick={()=>setActive(photos.findIndex(x=>x.id===p.id))} aria-label={`Открыть фото: ${p.title}`}><Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/studio-${p.id}.webp`} alt={`${p.title} — фотография из карточки Aurum Detailing в 2ГИС`} width={900} height={1100} sizes="(max-width: 600px) 90vw, (max-width: 900px) 45vw, 30vw" style={{objectPosition:p.position}}/><span className="gallery-enlarge"><Maximize2 size={17}/></span><span className="gallery-caption"><span><strong>{p.title}</strong><small>{p.subtitle}</small></span><ArrowUpRight size={22}/></span></button>)}</div><p className="source-note">Фотографии: Александр Чернышев, карточка Aurum Detailing в 2ГИС. Это отдельные снимки, а не подтверждённые пары «до/после». <a href={studio.photos} target="_blank" rel="noopener noreferrer">Открыть источник ↗</a></p><dialog ref={dialog} className="photo-dialog" aria-label="Просмотр фотографии" onCancel={()=>setActive(null)} onClick={e=>{if(e.target===e.currentTarget)setActive(null)}} onKeyDown={e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}}>{active!==null&&<><div className="dialog-top"><span>{photos[active].title} <small>{active+1} / {photos.length}</small></span><button aria-label="Закрыть фотографию" onClick={()=>setActive(null)}><X/></button></div><img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/studio-${photos[active].id}.webp`} alt={photos[active].title}/><div className="dialog-bottom"><button aria-label="Предыдущее фото" onClick={()=>step(-1)}><ArrowLeft/></button><a href={studio.photos} target="_blank" rel="noopener noreferrer">Фото из 2ГИС ↗</a><button aria-label="Следующее фото" onClick={()=>step(1)}><ArrowRight/></button></div></>}</dialog></>
}
export function Consultation(){
 const [service,setService]=useState('полировка кузова');
 const [car,setCar]=useState('');
 const message=`Здравствуйте! Интересует ${service}.${car.trim()?` Автомобиль: ${car.trim()}.`:''} Подскажите стоимость и доступное время для записи.`;
 return <form className="consultation-form" action={studio.whatsapp} method="get" target="_blank"><label>Что вас интересует?<select value={service} onChange={e=>setService(e.target.value)}>{['Полировка кузова','Оклейка плёнкой','Химчистка салона','Покраска автомобиля','Удаление вмятин','Шумоизоляция','Консультация по уходу'].map(s=><option key={s} value={s.toLowerCase()}>{s}</option>)}</select></label><label>Ваш автомобиль <span>необязательно</span><input value={car} onChange={e=>setCar(e.target.value)} placeholder="Марка, модель, год" maxLength={120}/></label><input type="hidden" name="text" value={message}/><button type="submit" className="button button-gold">Обсудить в WhatsApp <ArrowUpRight size={20}/></button><p>Откроется WhatsApp с подготовленным текстом. Отправку сообщения и время записи вы подтверждаете в переписке.</p></form>
}
