from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def read_root():
    return {"message": "Welcome to my FastAPI lab"}


@app.get("/about")
def about():
    return {
        "name": "Muhammad Saif ur Rehman",
        "registration_number": "249545",
        "department": "Creative Technologies",
    }


@app.get("/greet/{name}")
def greet(name: str):
    return {"message": f"Hello, {name}"}


@app.get("/square/{number}")
def square(number: int):
    return {"number": number, "square": number * number}


@app.get("/add")
def add(a: int, b: int):
    return {"a": a, "b": b, "sum": a + b}


class Student(BaseModel):
    name: str = Field(min_length=3)
    department: str
    semester: int = Field(ge=1, le=8)
    password: str


class StudentResponse(BaseModel):
    id: int
    name: str
    department: str
    semester: int


students = [
    {"id": 1, "name": "Saif", "department": "BS AI", "semester": 5, "password": ""},
    {"id": 2, "name": "Ali", "department": "BS AI", "semester": 5, "password": ""},
]


@app.get("/students", response_model=list[StudentResponse])
def get_students():
    return students


@app.get("/students/{student_id}", response_model=StudentResponse)
def get_student(student_id: int):
    for student in students:
        if student["id"] == student_id:
            return student
    raise HTTPException(status_code=404, detail="Student not found")


@app.post("/students", status_code=201, response_model=StudentResponse)
def add_student(new_student: Student):
    next_id = max((student["id"] for student in students), default=0) + 1
    student = {"id": next_id, **new_student.model_dump()}
    students.append(student)
    return student


@app.put("/students/{student_id}", response_model=StudentResponse)
def update_student(student_id: int, updated: Student):
    for student in students:
        if student["id"] == student_id:
            student.update(updated.model_dump())
            return student
    raise HTTPException(status_code=404, detail="Student not found")


@app.delete("/students/{student_id}")
def delete_student(student_id: int):
    for student in students:
        if student["id"] == student_id:
            students.remove(student)
            return {"message": "Student deleted"}
    raise HTTPException(status_code=404, detail="Student not found")


class Book(BaseModel):
    title: str = Field(min_length=1)
    author: str = Field(min_length=1)
    price: float = Field(gt=0)
    available: bool = True


books = [
    {"id": 1, "title": "Python Basics", "author": "Ahmed Khan", "price": 1200, "available": True},
    {"id": 2, "title": "React in Practice", "author": "Sara Ali", "price": 1800, "available": True},
    {"id": 3, "title": "Data Structures", "author": "Bilal Hussain", "price": 1500, "available": False},
]


@app.get("/books")
def get_books():
    return books


@app.get("/books/search")
def search_books(title: str = ""):
    return [book for book in books if title.lower() in book["title"].lower()]


@app.get("/books/{book_id}")
def get_book(book_id: int):
    for book in books:
        if book["id"] == book_id:
            return book
    raise HTTPException(status_code=404, detail="Book not found")


@app.post("/books", status_code=201)
def add_book(new_book: Book):
    next_id = max((book["id"] for book in books), default=0) + 1
    book = {"id": next_id, **new_book.model_dump()}
    books.append(book)
    return book


@app.put("/books/{book_id}")
def update_book(book_id: int, updated: Book):
    for book in books:
        if book["id"] == book_id:
            book.update(updated.model_dump())
            return book
    raise HTTPException(status_code=404, detail="Book not found")


@app.delete("/books/{book_id}")
def delete_book(book_id: int):
    for book in books:
        if book["id"] == book_id:
            books.remove(book)
            return {"message": "Book deleted"}
    raise HTTPException(status_code=404, detail="Book not found")
