from sentence_transformers import SentenceTransformer

model = SentenceTransformer('all-MiniLM-L6-v2')

# Факт о колледже
fact_text = "Здание колледжа имеет 5 этажей."

# Генерируем embedding
fact_embedding = model.encode(fact_text).tolist()
