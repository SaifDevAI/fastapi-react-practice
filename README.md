# FastAPI and React practice

A React interface for managing students and searching a book catalog. FastAPI stores the records in memory, so restarting the server restores the sample data. Use dummy data only.

## Backend

From the repository root in Windows PowerShell, run the following with Python 3.14.

```powershell
cd fastapi-lab
py -3.14 -m venv venv
.\venv\Scripts\python.exe -m pip install -r requirements.txt
.\venv\Scripts\python.exe -m uvicorn main:app --reload
```

Open [API documentation](http://127.0.0.1:8000/docs) to try the endpoints.

## Frontend

In a second terminal at the repository root, run the following with Node.js 24.

```powershell
cd frontend
npm ci
npm run dev
```

Open [the app](http://localhost:5173) while both servers are running.
