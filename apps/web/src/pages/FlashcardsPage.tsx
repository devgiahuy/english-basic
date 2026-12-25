import { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock3, Layers3, Plus, RotateCcw, Search, Volume2, BookOpen, CalendarDays } from 'lucide-react';
import { isAxiosError } from 'axios';
import { useSearchParams } from 'react-router-dom';
import type { ReviewCard, ReviewOutcome, ReviewState, ReviewSubmission } from '@english-checkpoint/shared';
import { useEnrollReview, useGradeReview, useReviews } from '../features/review/hooks';
import { ErrorState, LoadingState, ProgressBar } from '../features/learning/components';

const statusNames={new:'Chưa thêm',due:'Đến hạn',scheduled:'Đã lên lịch',mastered:'Đã hoàn thành'};
const stageNames=['D1','D3','D7','D14','Xong'];
const dayLabel=(value:string)=>new Date(value).toLocaleDateString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',day:'2-digit',month:'2-digit',year:'numeric'});
const button='inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed';
export function ReviewSetupNotice({setup}:{setup:boolean}){
  return <div role="status" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">{setup?'Cần áp dụng SQL Phase 5 trước khi lưu lịch ôn.':'Dịch vụ lưu lịch ôn chưa được cấu hình. Kiểm tra secret key ở Node API.'}</div>;
}
function SpeakWord({word}:{word:string}){
  const [message,setMessage]=useState('');
  function speak(){if(!('speechSynthesis' in window)){setMessage('Trình duyệt không hỗ trợ giọng đọc.');return;}const utterance=new SpeechSynthesisUtterance(word);utterance.lang='en-US';utterance.rate=0.85;utterance.onerror=()=>setMessage('Không phát được giọng đọc.');window.speechSynthesis.cancel();window.speechSynthesis.speak(utterance);setMessage('');}
  return <div className="flex flex-col items-center gap-1"><button type="button" onClick={speak} aria-label="Nghe cách đọc" className="rounded-full border border-teal-200 bg-white p-3 text-teal-800 hover:bg-teal-50"><Volume2 size={20}/></button>{message&&<p role="status" className="text-xs text-slate-500">{message}</p>}</div>;
}
function ReviewOne({card,disabled,onSaved}:{card:ReviewCard;disabled:boolean;onSaved:(state:ReviewState,outcome:ReviewOutcome)=>void}){
  const [flipped,setFlipped]=useState(false);
  const [pending,setPending]=useState<ReviewSubmission|null>(null);
  const mutation=useGradeReview();
  async function grade(outcome:ReviewOutcome){
    if(!card.state||mutation.isPending||disabled)return;
    // Retrying after a lost response sends the same request_id and outcome.
    const submission=pending??{request_id:crypto.randomUUID(),outcome,expected_updated_at:card.state.updated_at};
    setPending(submission);
    try{const result=await mutation.mutateAsync({id:card.id,submission});onSaved(result.state,submission.outcome);}
    catch{/* Keep payload for retry; cache refresh handles stale state. */}
  }
  return <section className="space-y-5 rounded-2xl border border-[#e0e7e3] bg-white p-5 sm:p-8"><div className="flex items-center justify-between gap-3 text-xs font-semibold text-teal-800"><span>{card.lesson_code} · {stageNames[card.state?.stage??0]}</span><span className="rounded-full bg-teal-50 px-3 py-1.5">Đến hạn</span></div>
    <button type="button" onClick={()=>setFlipped(!flipped)} aria-pressed={flipped} className="flex min-h-[250px] w-full flex-col items-center justify-center rounded-2xl border border-teal-100 bg-[#eaf4ed] px-5 py-10 text-center hover:border-teal-400"><p className="text-sm font-medium text-teal-800">{flipped?'Nghĩa tiếng Việt':'Tiếng Anh'}</p><p lang={flipped?'vi':'en'} className="mt-4 break-words text-3xl font-bold leading-snug text-[#173e43] sm:text-4xl">{flipped?card.vietnamese:card.english}</p>{flipped&&<p lang="en" className="mt-4 text-sm text-slate-600">{card.english}</p>}<span className="mt-7 flex items-center gap-2 text-sm text-teal-800"><RotateCcw size={16}/> Bấm để {flipped?'xem mặt trước':'lật thẻ'}</span></button>
    <SpeakWord word={card.english}/><p className="text-center text-sm text-slate-500">{flipped?'Bạn có nhớ đúng nghĩa trước khi lật thẻ không?':'Cố gắng nhớ nghĩa rồi lật thẻ trước khi đánh giá.'}</p>
    <div className="grid grid-cols-2 gap-3"><button type="button" disabled={!flipped||disabled||mutation.isPending||Boolean(pending&&pending.outcome!=='again')} onClick={()=>void grade('again')} className={button+' border border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100'}><RotateCcw size={18}/> {mutation.isPending&&pending?.outcome==='again'?'Đang lưu...':'Chưa nhớ'}</button><button type="button" disabled={!flipped||disabled||mutation.isPending||Boolean(pending&&pending.outcome!=='remembered')} onClick={()=>void grade('remembered')} className={button+' bg-[#173e43] text-white hover:bg-teal-800'}><CheckCircle2 size={18}/> {mutation.isPending&&pending?.outcome==='remembered'?'Đang lưu...':'Nhớ'}</button></div>
    {mutation.isError&&<p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{isAxiosError(mutation.error)&&mutation.error.response?.status===409?'Thẻ đã được cập nhật hoặc chưa đến hạn. Danh sách đang được tải lại.':'Chưa xác nhận được kết quả. Hãy bấm lại đúng lựa chọn trước đó để gửi lại an toàn.'}</p>}
  </section>;
}

export function FlashcardsPage(){
  const query=useReviews();
  const enroll=useEnrollReview();
  const [params,setParams]=useSearchParams();
  const [week,setWeek]=useState(params.get('week')??'');
  const [tab,setTab]=useState<'due'|'library'|'scheduled'|'mastered'>(params.get('week')||params.get('mode')==='library'?'library':'due');
  const [search,setSearch]=useState('');
  const [notice,setNotice]=useState('');
  if(query.isPending)return <LoadingState/>;
  if(query.isError)return <ErrorState title="Không tải được thẻ ôn tập" retry={()=>void query.refetch()}/>;
  const data=query.data;
  const due=data.cards.filter(c=>c.status==='due').sort((a,b)=>(a.state?.due_at??'').localeCompare(b.state?.due_at??''));
  const visible=data.cards.filter(c=>(tab==='library'||c.status===tab)&&(!week||c.lesson_code===week)&&(!search.trim()||[c.english,c.vietnamese,c.id].some(t=>t.toLocaleLowerCase('vi').includes(search.trim().toLocaleLowerCase('vi')))));
  const enrolled=data.cards.length-data.counts.new;
  async function add(card:ReviewCard){setNotice('');try{const state=await enroll.mutateAsync(card.id);setNotice(`Đã thêm “${card.english}”. Hẹn ôn đầu tiên: ${state.due_at?dayLabel(state.due_at):'đã hoàn thành'}.`);}catch{/* Mutation renders failure. */}}
  return <div className="space-y-6"><header className="flex flex-wrap items-start justify-between gap-3"><div><h1 className="text-3xl font-bold tracking-tight">Ôn từ vựng</h1><p className="mt-2 text-sm text-slate-500">Lịch lặp lại D1, D3, D7, D14 tính từ ngày thêm thẻ (D0), theo giờ Việt Nam.</p></div><button type="button" onClick={()=>{setTab('library');setWeek('');setParams({mode:'library'});}} className={button+' bg-[#173e43] text-white hover:bg-teal-800'}><Plus size={18}/> Thêm từ vào lịch ôn</button></header>
    {!data.write_available&&<ReviewSetupNotice setup={data.setup_required}/>}
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{[{title:'Đến hạn hôm nay',value:data.counts.due,Icon:Clock3,color:'bg-amber-50 text-amber-800'},{title:'Đã thêm',value:enrolled,Icon:Layers3,color:'bg-teal-50 text-teal-800'},{title:'Đang chờ ôn',value:data.counts.scheduled,Icon:CalendarDays,color:'bg-blue-50 text-blue-800'},{title:'Hoàn thành vòng ôn',value:data.counts.mastered,Icon:CheckCircle2,color:'bg-emerald-50 text-emerald-800'}].map(({title,value,Icon,color})=><div key={title} className="rounded-2xl border border-[#e0e7e3] bg-white p-4 sm:p-5"><span className={`grid size-10 place-items-center rounded-xl ${color}`}><Icon size={20}/></span><p className="mt-3 text-3xl font-bold text-[#173e43]">{value}</p><p className="mt-1 text-xs text-slate-500 sm:text-sm">{title}</p></div>)}</div>
    {notice&&<p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">{notice}</p>}
    {enroll.isError&&<p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800">Chưa lưu được thẻ. Thử lại; thêm cùng một thẻ sẽ không tạo bản ghi trùng.</p>}
    <div className="flex flex-wrap gap-2" role="group" aria-label="Chọn nhóm thẻ">{([{id:'due',name:`Cần ôn (${data.counts.due})`},{id:'library',name:`Thư viện (${data.cards.length})`},{id:'scheduled',name:'Sắp tới'},{id:'mastered',name:'Đã hoàn thành'}] as const).map(item=><button type="button" key={item.id} aria-pressed={tab===item.id} onClick={()=>{setTab(item.id);setSearch('');if(item.id==='due'){setWeek('');setParams({});}}} className={`rounded-full border px-4 py-2 text-sm font-medium ${tab===item.id?'border-teal-800 bg-teal-800 text-white':'border-slate-200 bg-white text-slate-600 hover:border-teal-300'}`}>{item.name}</button>)}</div>
    {tab==='due'?<div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_290px]">{due[0]?<ReviewOne key={due[0].id+due[0].state?.updated_at} card={due[0]} disabled={!data.write_available} onSaved={(state,outcome)=>setNotice(`${outcome==='remembered'?'Đã ghi nhớ':'Đã ghi nhận chưa nhớ'}. ${state.due_at?'Lần ôn tiếp: '+dayLabel(state.due_at):'Hoàn thành vòng ôn D14!'}`)}/>:<div className="rounded-2xl border border-[#e0e7e3] bg-white p-10 text-center"><CheckCircle2 size={36} className="mx-auto text-teal-700"/><h2 className="mt-4 text-xl font-semibold">Không còn thẻ đến hạn</h2><p className="mt-2 text-sm leading-6 text-slate-500">Bạn có thể thêm từ mới hôm nay và bắt đầu ôn theo lịch từ ngày mai.</p><button type="button" onClick={()=>setTab('library')} className={button+' mt-5 bg-[#173e43] text-white'}>Mở thư viện <ArrowRight size={17}/></button></div>}<aside className="rounded-2xl border border-[#e0e7e3] bg-white p-5"><h2 className="font-semibold">Cách lịch ôn hoạt động</h2><div className="mt-4 flex items-center justify-between gap-1">{['D0','D1','D3','D7','D14'].map((day,i)=><span key={day} className={`rounded-md px-2 py-2 text-xs font-semibold ${i===0?'bg-slate-100 text-slate-600':'bg-teal-50 text-teal-800'}`}>{day}</span>)}</div><p className="mt-4 text-sm leading-6 text-slate-600">Nhớ: sang mốc kế tiếp. Chưa nhớ: giữ mốc hiện tại và hẹn ôn vào ngày mai.</p><div className="mt-5 border-t border-slate-100 pt-4"><p className="text-sm font-medium">Vòng ôn hoàn thành</p><p className="my-2 text-sm text-slate-500">{data.counts.mastered}/{enrolled} thẻ đã thêm</p><ProgressBar value={enrolled?data.counts.mastered/enrolled*100:0}/></div></aside></div>:
    <section className="space-y-4"><div className="flex flex-wrap gap-3"><label className="flex min-w-48 flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-500"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} aria-label="Tìm từ" placeholder="Tìm từ hoặc nghĩa..." className="w-full text-sm outline-none"/></label><select aria-label="Tuần học" className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm" value={week} onChange={e=>setWeek(e.target.value)}><option value="">Tất cả tuần</option>{Array.from({length:12},(_,i)=><option value={`T${String(i+1).padStart(2,'0')}`} key={i}>Tuần {i+1}</option>)}</select></div><p className="text-sm text-slate-500">{visible.length} từ và cụm từ</p>{visible.length?<div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{visible.map(card=><article key={card.id} className="flex min-h-40 flex-col rounded-2xl border border-[#e0e7e3] bg-white p-4"><div className="flex flex-wrap items-center justify-between gap-2"><span className="text-xs font-semibold text-teal-800">{card.lesson_code}</span><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${card.status==='due'?'bg-amber-50 text-amber-800':card.status==='mastered'?'bg-emerald-50 text-emerald-800':'bg-slate-100 text-slate-600'}`}>{statusNames[card.status]}</span></div><h3 lang="en" className="mt-3 font-semibold text-lg text-[#173e43]">{card.english}</h3><p className="mt-1 text-sm text-slate-600">{card.vietnamese}</p><div className="mt-auto pt-4">{card.state?<p className="text-xs text-slate-500">{card.state.stage===4?'Đã nhớ ở D14':`${stageNames[card.state.stage]} · Ôn ${card.state.due_at?dayLabel(card.state.due_at):'–'}`}</p>:<button type="button" disabled={!data.write_available||enroll.isPending} onClick={()=>void add(card)} className={button+' w-full border border-teal-200 bg-teal-50 text-teal-900 hover:bg-teal-100'}><Plus size={16}/> {enroll.isPending&&enroll.variables===card.id?'Đang thêm...':'Thêm vào lịch ôn'}</button>}</div></article>)}</div>:<div className="rounded-2xl border border-dashed border-slate-300 bg-white p-9 text-center"><BookOpen className="mx-auto text-slate-400" size={28}/><p className="mt-3 text-sm text-slate-500">Không có thẻ phù hợp.</p></div>}</section>}
  </div>;
}
