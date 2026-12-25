import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { ErrorEntry, ErrorInput, ExerciseDraft, JournalOverview, ReviewCatalog, ReviewResult, ReviewState, ReviewSubmission } from '@english-checkpoint/shared';
import { useAuth } from '../../app/AuthProvider';
import { api } from '../../lib/api';

const headers=(token:string)=>({Authorization:`Bearer ${token}`});
const auth=(token:string)=>({headers:headers(token)});
export function useReviews() {
  const {session}=useAuth();
  return useQuery({queryKey:['reviews',session?.user.id],enabled:Boolean(session),staleTime:15000,
    queryFn:async({signal})=>(await api.get<ReviewCatalog>('/reviews',{...auth(session!.access_token),signal})).data});
}
function vietnamDay(iso:string) {
  const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(iso));
  return ['year','month','day'].map(type=>parts.find(p=>p.type===type)!.value).join('-');
}
function useReviewCache() {
  const {session}=useAuth();
  const cache=useQueryClient();
  const key=['reviews',session?.user.id];
  return (state:ReviewState)=>{
    cache.setQueryData<ReviewCatalog>(key,old=>{
      if(!old)return old;
      const cards=old.cards.map(card=>card.id===state.card_id?{...card,state,status:(state.stage===4?'mastered':state.due_at&&vietnamDay(state.due_at)<=old.today?'due':'scheduled') as typeof card.status}:card);
      const counts={new:0,due:0,scheduled:0,mastered:0};
      cards.forEach(card=>counts[card.status]++);
      return {...old,cards,counts};
    });
    void cache.invalidateQueries({queryKey:key});
  };
}
export function useEnrollReview(){
  const {session}=useAuth();const refresh=useReviewCache();
  return useMutation({mutationFn:async(id:string)=>(await api.post<ReviewState>('/reviews/'+encodeURIComponent(id)+'/enroll',{},auth(session!.access_token))).data,onSuccess:refresh});
}
export function useGradeReview(){
  const {session}=useAuth();const refresh=useReviewCache();const cache=useQueryClient();
  return useMutation({mutationFn:async({id,submission}:{id:string;submission:ReviewSubmission})=>(await api.post<ReviewResult>('/reviews/'+encodeURIComponent(id)+'/grade',submission,auth(session!.access_token))).data,
    onSuccess:result=>refresh(result.state),
    onError:()=>{void cache.invalidateQueries({queryKey:['reviews',session?.user.id]});}});
}
export function useJournal(){
  const {session}=useAuth();
  return useQuery({queryKey:['journal',session?.user.id,'overview'],enabled:Boolean(session),queryFn:async({signal})=>(await api.get<JournalOverview>('/journal',{...auth(session!.access_token),signal})).data});
}
export function useSaveError(){
  const {session}=useAuth();const cache=useQueryClient();
  return useMutation({mutationFn:async({id,input,editing}:{id:string;input:Partial<ErrorInput>;editing:boolean})=>
    (editing?await api.patch<ErrorEntry>('/journal/errors/'+encodeURIComponent(id),input,auth(session!.access_token)):await api.post<ErrorEntry>('/journal/errors',{id,...input},auth(session!.access_token))).data,
    onSuccess:()=>{void cache.invalidateQueries({queryKey:['journal',session?.user.id]});}});
}
export function useDraft(exerciseId:string,enabled=true){
  const {session}=useAuth();
  return useQuery({queryKey:['journal',session?.user.id,'draft',exerciseId],enabled:Boolean(session&&enabled&&exerciseId),
    queryFn:async({signal})=>(await api.get<ExerciseDraft|null>('/journal/drafts/'+encodeURIComponent(exerciseId),{...auth(session!.access_token),signal})).data});
}
export function useSaveDraft(exerciseId:string){
  const {session}=useAuth();const cache=useQueryClient();
  return useMutation({mutationFn:async(content:string)=>(await api.put<ExerciseDraft>('/journal/drafts/'+encodeURIComponent(exerciseId),{content},auth(session!.access_token))).data,
    onSuccess:draft=>{cache.setQueryData(['journal',session?.user.id,'draft',exerciseId],draft);void cache.invalidateQueries({queryKey:['journal',session?.user.id,'overview']});}});
}
