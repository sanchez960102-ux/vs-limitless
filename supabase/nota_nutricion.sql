-- VS Limitless · Nota de nutrición personal del coach para cada miembro
alter table public.perfiles add column if not exists nota_nutricion text;
alter table public.perfiles drop constraint if exists perfiles_nota_nutricion_check;
alter table public.perfiles add constraint perfiles_nota_nutricion_check check (nota_nutricion is null or char_length(nota_nutricion) <= 1500);
