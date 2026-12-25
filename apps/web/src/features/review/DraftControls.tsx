import type { ExerciseKind } from '@english-checkpoint/shared';
import { Save, FileText } from 'lucide-react';
import { useDraft, useSaveDraft } from './hooks';
import { dateLabel } from '../exercises/model';

export function DraftControls({exerciseId,kind,note,onLoad}:{exerciseId:string;kind:ExerciseKind;note:string;onLoad:(value:string)=>void}){
  const draft=useDraft(exerciseId,kind!=='quiz');
  const save=useSaveDraft(exerciseId);
  if(kind==='quiz')return null;
  return <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="flex items-center gap-2 text-sm font-semibold"><FileText size={16} className="text-teal-700"/> Bản nháp</p><p className="mt-1 text-xs text-slate-500">{draft.isPending?'Đang kiểm tra bản nháp...':draft.isError?'Không tải được bản nháp.':draft.data?`Lưu gần nhất: ${dateLabel(draft.data.updated_at)}`:'Lưu nội dung để tiếp tục trên thiết bị khác.'}</p></div><div className="flex flex-wrap gap-2">{draft.data&&<button disabled={save.isPending} type="button" onClick={()=>onLoad(draft.data!.content)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-teal-800">Mở bản nháp</button>}<button type="button" disabled={!note.trim()||save.isPending} onClick={()=>save.mutate(note)} className="inline-flex items-center gap-2 rounded-lg border border-teal-300 bg-white px-3 py-2 text-sm font-semibold text-teal-800 disabled:opacity-50"><Save size={16}/>{save.isPending?'Đang lưu...':'Lưu bản nháp'}</button></div></div>{save.isError&&<p role="alert" className="text-xs text-red-800">Không lưu được. Nội dung đang nhập vẫn được giữ.</p>}{save.isSuccess&&<p role="status" className="text-xs text-emerald-800">Bản nháp đã lưu trên tài khoản.</p>}{draft.isError&&<button type="button" onClick={()=>void draft.refetch()} className="text-xs font-medium text-teal-800 underline">Tải lại</button>}</div>;
}
