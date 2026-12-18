from dotenv import load_dotenv
load_dotenv()  # must run BEFORE the LLM/embeddings are created (they read API keys)

from langchain_groq import ChatGroq
from langchain_openai import OpenAIEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter

LLM = ChatGroq(model="openai/gpt-oss-20b")
embeddings = OpenAIEmbeddings(model="text-embedding-3-small")
splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)