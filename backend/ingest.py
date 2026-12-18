from langchain_community.document_loaders import PyPDFLoader
from langchain_community.vectorstores import InMemoryVectorStore

from config import embeddings, splitter


def load_and_split(path: str):
    """Load a PDF from disk and split it into chunks."""
    pages = PyPDFLoader(path).load()
    return splitter.split_documents(pages)


def build_vector_store(chunks):
    """Embed the chunks and put them in an in-memory vector store."""
    return InMemoryVectorStore.from_documents(documents=chunks, embedding=embeddings)