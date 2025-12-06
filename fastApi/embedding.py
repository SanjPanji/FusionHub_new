from supabase import create_client
from sentence_transformers import SentenceTransformer

SUPABASE_URL = "http://localhost:54321"
SUPABASE_KEY = "sb_secret_N7UND0UgjKTVK-Uodkm0Hg_xSvEMPvz"

supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

# Модель с embedding 1536
model = SentenceTransformer('all-mpnet-base-v2')

# Вопрос пользователя
query = "Сколько этажей у колледжа?"

# Генерируем embedding
query_embedding = model.encode(query).tolist()

# RPC функция в Supabase для поиска ближайших векторов
results = supabase.rpc(
    "match_embeddings",
    {"query_embedding": query_embedding, "match_count": 1}
).execute()

fact = results.data[0]["metadata"]["text"]
print("Найденный факт:", fact)

