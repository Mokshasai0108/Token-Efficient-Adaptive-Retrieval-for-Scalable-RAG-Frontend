# TEAR — Token-Efficient Adaptive Retrieval for Scalable RAG (Frontend)

Welcome to the **TEAR Frontend**! This is the user interface for a smart search and answer system that uses advanced AI techniques to give you high-quality answers while being fast and cheap to run.

## 🚀 What is TEAR?

TEAR stands for **Token-Efficient Adaptive Retrieval**. 

In simple words, it’s a system that reads your question, looks through thousands of documents, and writes a helpful answer. But unlike basic systems, TEAR is "adaptive"—it only does as much work as it needs to, saving time and "AI credits" (tokens).

---

## 🧠 Technical Terms (Explained Simply)

To understand how this works under the hood, here are the key concepts:

### 1. RAG (Retrieval-Augmented Generation)
Standard AI (like ChatGPT) only knows what it was trained on. **RAG** gives the AI a "library" of documents to look at before it answers. This makes the answers more accurate and up-to-date.

### 2. Token Efficiency
AI models process text in chunks called **Tokens**. Every token costs money and takes time to process. **Token Efficiency** means our system tries to use the smallest number of tokens possible while still giving a great answer.

### 3. Adaptive Retrieval
Most systems always look up the same amount of information. TEAR uses **Adaptive Retrieval**, which means it changes how it searches based on your question. 
- **Easy question?** It searches quickly and uses fewer resources.
- **Hard question?** It searches deeper to ensure accuracy.

### 4. Complexity Estimation
Before searching, the system uses a **Complexity Estimator**. This is like a "difficulty judge" that looks at your question and decides if it’s **Simple**, **Moderate**, or **Complex**. This decision tells the system how many documents to retrieve.

---

## 🎨 Frontend Features

This React-based dashboard allows you to:
- **Ask Questions**: Interact with the TEAR pipeline in real-time.
- **Streaming Responses**: Watch the AI write its answer word-by-word.
- **Metrics Dashboard**: See exactly how many tokens were saved and how "complex" the system thought your question was.
- **History**: Keep track of your past queries and their results.

---

## 🛠️ Technology Stack

- **Frontend**: [React](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Styling**: Vanilla CSS (Modern Design)
- **Backend Communication**: FastAPI (Python)
- **Vector Search**: FAISS (handled by the backend)

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js (v18+)
- The TEAR Backend running on `http://localhost:8000`
- The TEAR Backend at [`Tear-RAG-Project`](https://github.com/Mokshasai0108/Tear-RAG-Project)

### Installation Steps

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Mokshasai0108/Token-Efficient-Adaptive-Retrieval-for-Scalable-RAG-Frontend.git
   cd Token-Efficient-Adaptive-Retrieval-for-Scalable-RAG-Frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open in your browser**:
   Navigate to `http://localhost:3000` (or the port shown in your terminal).

---

## 📄 License

This project is licensed under the MIT License.
