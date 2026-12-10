create or replace function private.award_lesson_completion_xp()
returns trigger language plpgsql security definer set search_path=''
as $$
declare awarded_id uuid;
begin
 if new.completed is true and (tg_op='INSERT' or old.completed is distinct from true) then
  insert into public.xp_events(user_id,event_type,points,reference_id) values(new.user_id,'lesson_completed',10,new.lesson_id)
  on conflict(user_id,event_type,reference_id) do nothing returning id into awarded_id;
  if awarded_id is not null then
   update public.profiles set xp=xp+10,
    streak_days=case when last_activity_date=current_date then streak_days when last_activity_date=current_date-1 then streak_days+1 else 1 end,
    last_activity_date=current_date where id=new.user_id;
  end if;
 end if;
 return new;
end;
$$;
revoke all on function private.award_lesson_completion_xp() from public,anon,authenticated;
drop trigger if exists award_lesson_completion_xp on public.lesson_progress;
create trigger award_lesson_completion_xp after insert or update of completed on public.lesson_progress for each row execute function private.award_lesson_completion_xp();
