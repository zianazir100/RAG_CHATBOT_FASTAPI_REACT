from langchain.agents import create_agent
from langchain.tools import tool
from langgraph.checkpoint.memory import InMemorySaver

from config import LLM

SYSTEM_PROMPT = """You are a helpful assistant that answers questions about the user's uploaded document.
ALWAYS use the `retrieve_context` tool before answering a question about the document.
Answer only from the retrieved text. If the answer is not there, say you could not find it in the document.
"""


def build_agent(vector_db):
    """Create an agent whose search tool is tied to THIS vector store."""

    # The tool is defined inside build_agent, so it can use the `vector_db`
    # argument (a closure). No global variable needed.
    @tool
    def retrieve_context(query: str) -> str:
        """Search the uploaded document and return the passages most relevant to the query."""
        docs = vector_db.similarity_search(query=query, k=3)
        return "\n\n".join(doc.page_content for doc in docs)

    return create_agent(
        model=LLM,
        tools=[retrieve_context],
        system_prompt=SYSTEM_PROMPT,
        checkpointer=InMemorySaver(),
    )