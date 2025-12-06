from supabase import create_client
from sentence_transformers import SentenceTransformer
import uuid

SUPABASE_URL = "http://localhost:54321"
SUPABASE_KEY = "sb_publishable_ACJWlzQHlZjBrEguHvfOxg_3BJgxAaH"

supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

model = SentenceTransformer('all-mpnet-base-v2')  # 768 dims если ты обновил таблицу на 768

# Вставляем факт
fact_text = "Здание колледжа имеет 5 этажей."
fact_embedding = model.encode(fact_text).tolist()

supabase.table("university_embeddings").insert({
    "id": str(uuid.uuid4()),
    "embedding": fact_embedding,
    "metadata": {"text": fact_text}
}).execute()

# Поиск
query = "Сколько этажей у колледжа?"
query_embedding = model.encode(query).tolist()

payload = {
    "query_embedding": query_embedding,
    "match_count": 1
}

results = supabase.rpc("match_embeddings", payload).execute()

fact = results.data[0]["metadata"]["text"]
print("Найденный факт:", fact)

