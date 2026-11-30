-- VS Limitless · Consejo de nutrición y recuperación del coach por sesión
alter table public.sesiones add column if not exists consejo text;
alter table public.sesiones drop constraint if exists sesiones_consejo_check;
alter table public.sesiones add constraint sesiones_consejo_check check (consejo is null or char_length(consejo) <= 800);
