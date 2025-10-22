create function public.handle_new_user_notification()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.notifications (user_id, message, message_ar, type)
  values (
    new.id,
    'Welcome to Cambridge Exams Platform! We are excited to have you on board.',
    'أهلاً بك في منصة امتحانات كامبردج! نحن سعداء بانضمامك إلينا.',
    'welcome'
  );
  return new;
end;
$$;