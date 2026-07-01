import chromadb
client=chromadb.PersistentClient(path="chroma_db")
collection=client.get_or_create_collection(name="documents")
def store_embedding(chunk_id,document_id,chunk_text,embedding):
    collection.add(
        ids=[str(chunk_id)],
        documents=[chunk_text],
        embeddings=[embedding],
        metadatas=[{"document_id":str(document_id)}]
    )
def search_chunks(query_embedding,document_id=None,n_results=5):
    if document_id:
        results=collection.query(
            query_embeddings=[query_embedding],
            n_results=n_results,
            where={"document_id":str(document_id)}
        )
    else:
        results=collection.query(
            query_embeddings=[query_embedding],
            n_results=n_results
        )
    return results.get("documents",[[]])[0]

def get_all_data():
    return collection.get()