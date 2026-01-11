# VectorShift Assessment

This project consists of a React frontend and a FastAPI backend. The application allows users to build pipelines using nodes and verify if the pipeline forms a Directed Acyclic Graph (DAG).

## Prerequisites

- Node.js (v14 or higher)
- Python (v3.8 or higher)
- pip (Python package installer)

## Setup and Running

### Backend

The backend is built with Python and FastAPI.

1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```

2.  (Optional) Create and activate a virtual environment:
    ```bash
    python3 -m venv venv
    source venv/bin/activate  # On Windows: venv\Scripts\activate
    ```

3.  Install dependencies:
    ```bash
    pip install fastapi uvicorn python-multipart
    ```

4.  Start the server:
    ```bash
    uvicorn main:app --reload --host 127.0.0.1 --port 8000
    ```

    The backend will be available at `http://127.0.0.1:8000`. API documentation is available at `http://127.0.0.1:8000/docs`.

### Frontend

The frontend is built with React.

1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Start the development server:
    ```bash
    npm start
    ```

    The application will open in your browser at `http://localhost:3000`.

## Features

-   **Drag and Drop Nodes**: Add Input, Output, Text, and LLM nodes to the canvas.
-   **Dynamic Text Node**: Type variables like `{{name}}` in the Text Node to automatically generate input handles.
-   **Pipeline Verification**: Click the "Submit" button to verify if the pipeline is a valid DAG and see the count of nodes and edges.
