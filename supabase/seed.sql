-- Seed: create RPC for embedding matching
-- Primary function: accepts a double precision array and returns nearest by cosine similarity
create or replace function public.match_embeddings(
  query_embedding double precision[],
  match_count integer
)
returns table(id uuid, similarity double precision, metadata jsonb)
language sql stable
as $$
  select ue.id,
    (
      select sum(a*b)
      from unnest(ue.embedding) with ordinality as t1(a, idx)
      join unnest(query_embedding) with ordinality as t2(b, idx2) on t1.idx = t2.idx
    )::double precision /
    (
      sqrt((select sum(x*x) from unnest(ue.embedding) as t(x))) *
      sqrt((select sum(y*y) from unnest(query_embedding) as t(y)))
    )::double precision as similarity,
    ue.metadata
  from university_embeddings ue
  order by similarity desc
  limit match_count;
$$;

-- Wrapper to accept JSONB (what the REST client often sends) and forward to the array-based function
create or replace function public.match_embeddings(
  query_embedding jsonb,
  match_count integer
)
returns table(id uuid, similarity double precision, metadata jsonb)
language sql stable
as $$
  select * from public.match_embeddings(
    (select array_agg(elem::double precision) from jsonb_array_elements_text(query_embedding) elem),
    match_count
  );
$$;
