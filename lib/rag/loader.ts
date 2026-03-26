import { CheerioWebBaseLoader } from "@langchain/community/document_loaders/web/cheerio";
import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";
import { MemoryVectorStore } from "langchain/vectorstores/memory";
import { HuggingFaceTransformersEmbeddings } from "@langchain/community/embeddings/huggingface_transformers";
import type { Document } from "@langchain/core/documents";

// ---------------------------------------------------------------------------
// Source documents (canonical list from docs/context.md)
// ---------------------------------------------------------------------------

export const RAG_SOURCES = [
  {
    url: "https://www.nerdwallet.com/travel/learn/nerdwallets-beginners-guide-to-credit-cards-points-miles",
    name: "NerdWallet — Beginner's Guide to Points & Miles",
  },
  {
    url: "https://thepointsguy.com/loyalty-programs/beginners/",
    name: "The Points Guy — Beginner's Guide",
  },
  {
    url: "https://thepointsguy.com/credit-cards/transfer-credit-card-rewards/",
    name: "The Points Guy — How to Transfer Credit Card Rewards",
  },
  {
    url: "https://thriftytraveler.com/guides/points/credit-card-transfer-partners/",
    name: "Thrifty Traveler — Master List of Transfer Partners",
  },
  {
    url: "https://www.nerdwallet.com/credit-cards/learn/pick-first-travel-rewards-credit-card",
    name: "NerdWallet — How to Pick Your First Travel Rewards Card",
  },
];

// ---------------------------------------------------------------------------
// Lazy singleton vector store
// ---------------------------------------------------------------------------

let vectorStore: MemoryVectorStore | null = null;
let initPromise: Promise<MemoryVectorStore> | null = null;

async function loadDocuments(): Promise<Document[]> {
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 1000,
    chunkOverlap: 200,
  });

  const allDocs: Document[] = [];

  for (const source of RAG_SOURCES) {
    try {
      const loader = new CheerioWebBaseLoader(source.url);
      const rawDocs = await loader.load();

      // Attach source metadata to every chunk
      const chunks = await splitter.splitDocuments(rawDocs);
      for (const chunk of chunks) {
        chunk.metadata = {
          ...chunk.metadata,
          source: source.url,
          sourceName: source.name,
        };
      }

      allDocs.push(...chunks);
      console.log(
        `[RAG] loaded ${chunks.length} chunks from "${source.name}"`,
      );
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`[RAG] failed to load "${source.name}": ${msg}`);
    }
  }

  return allDocs;
}

async function buildVectorStore(): Promise<MemoryVectorStore> {
  const embeddings = new HuggingFaceTransformersEmbeddings({
    model: "Xenova/all-MiniLM-L6-v2",
  });

  const docs = await loadDocuments();

  if (docs.length === 0) {
    console.warn("[RAG] No documents loaded — vector store will be empty.");
  }

  return MemoryVectorStore.fromDocuments(docs, embeddings);
}

/**
 * Returns the shared vector store, initializing it on first call.
 * Subsequent calls reuse the cached instance.
 */
export async function getVectorStore(): Promise<MemoryVectorStore> {
  if (vectorStore) return vectorStore;
  if (!initPromise) {
    initPromise = buildVectorStore().then((store) => {
      vectorStore = store;
      return store;
    });
  }
  return initPromise;
}
