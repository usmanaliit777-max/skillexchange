import sys
import os
sys.path.append(os.path.dirname(__file__))

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from database import get_db, create_tables
from schemas import UserRegister, UserLogin, SkillAdd, UserUpdate
from auth import hash_password, verify_password

app = FastAPI(title="Skill Exchange API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

create_tables()

@app.get("/")
def home():
    return {"message": "Skill Exchange API ✅"}

@app.post("/register")
def register(user: UserRegister):
    try:
        db = get_db()
        cursor = db.cursor()
        cursor.execute(
            "SELECT id FROM users WHERE email = ?",
            (user.email,)
        )
        if cursor.fetchone():
            raise HTTPException(
                status_code=400,
                detail="Email already exists!"
            )
        hashed = hash_password(user.password)
        cursor.execute("""
            INSERT INTO users (name, email, password, city)
            VALUES (?, ?, ?, ?)
        """, (user.name, user.email, hashed, user.city))
        db.commit()
        user_id = cursor.lastrowid
        db.close()
        return {
            "message": "✅ Account created!",
            "user_id": user_id,
            "name": user.name
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/login")
def login(user: UserLogin):
    try:
        db = get_db()
        cursor = db.cursor()
        cursor.execute(
            "SELECT * FROM users WHERE email = ?",
            (user.email,)
        )
        db_user = cursor.fetchone()
        db.close()
        if not db_user:
            raise HTTPException(
                status_code=400,
                detail="Email not found!"
            )
        if not verify_password(user.password, db_user["password"]):
            raise HTTPException(
                status_code=400,
                detail="Wrong password!"
            )
        return {
            "message": "✅ Login successful!",
            "user_id": db_user["id"],
            "name": db_user["name"]
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/users")
def get_all_users():
    db = get_db()
    cursor = db.cursor()
    cursor.execute("SELECT id, name, city, rating FROM users")
    users = cursor.fetchall()
    db.close()
    return {"users": [dict(u) for u in users]}

@app.get("/user/{user_id}")
def get_user(user_id: int):
    db = get_db()
    cursor = db.cursor()
    cursor.execute(
        "SELECT id, name, city, rating, bio FROM users WHERE id = ?",
        (user_id,)
    )
    user = cursor.fetchone()
    if not user:
        raise HTTPException(status_code=404, detail="User not found!")
    cursor.execute(
        "SELECT skill_name, skill_type FROM skills WHERE user_id = ?",
        (user_id,)
    )
    skills = cursor.fetchall()
    db.close()
    return {
        "user": dict(user),
        "skills": [dict(s) for s in skills]
    }

@app.post("/skill/add/{user_id}")
def add_skill(user_id: int, skill: SkillAdd):
    db = get_db()
    cursor = db.cursor()
    cursor.execute("""
        INSERT INTO skills (user_id, skill_name, skill_type)
        VALUES (?, ?, ?)
    """, (user_id, skill.skill_name, skill.skill_type))
    db.commit()
    db.close()
    return {"message": f"✅ Skill added: {skill.skill_name}"}

@app.get("/matches/{user_id}")
def find_matches(user_id: int):
    db = get_db()
    cursor = db.cursor()
    cursor.execute(
        "SELECT skill_name FROM skills WHERE user_id = ? AND skill_type = 'learn'",
        (user_id,)
    )
    want_learn = [r["skill_name"] for r in cursor.fetchall()]
    cursor.execute(
        "SELECT skill_name FROM skills WHERE user_id = ? AND skill_type = 'teach'",
        (user_id,)
    )
    can_teach = [r["skill_name"] for r in cursor.fetchall()]
    cursor.execute(
        "SELECT id, name, city FROM users WHERE id != ?",
        (user_id,)
    )
    others = cursor.fetchall()
    matches = []
    for other in others:
        other_id = other["id"]
        cursor.execute(
            "SELECT skill_name FROM skills WHERE user_id = ? AND skill_type = 'teach'",
            (other_id,)
        )
        other_teaches = [r["skill_name"] for r in cursor.fetchall()]
        cursor.execute(
            "SELECT skill_name FROM skills WHERE user_id = ? AND skill_type = 'learn'",
            (other_id,)
        )
        other_learns = [r["skill_name"] for r in cursor.fetchall()]
        teach_match = any(s in other_learns for s in can_teach)
        learn_match = any(s in other_teaches for s in want_learn)
        if teach_match and learn_match:
            matches.append({
                "user_id": other_id,
                "name": other["name"],
                "city": other["city"],
                "match_type": "Perfect Match ✅",
                "they_teach": other_teaches,
                "they_learn": other_learns
            })
    db.close()
    return {"matches": matches}

@app.post("/guest/login")
def guest_login():
    db = get_db()
    cursor = db.cursor()
    cursor.execute(
        "SELECT id FROM users WHERE email = ?",
        ("guest@skillexchange.com",)
    )
    guest = cursor.fetchone()
    if not guest:
        cursor.execute("""
            INSERT INTO users (name, email, password, city)
            VALUES (?, ?, ?, ?)
        """, ("Guest User", "guest@skillexchange.com", "guest", "Unknown"))
        db.commit()
        user_id = cursor.lastrowid
    else:
        user_id = guest["id"]
    db.close()
    return {
        "message": "✅ Guest Login!",
        "user_id": user_id,
        "name": "Guest User"
    }
@app.post("/google/login")
def google_login(data: dict):
    try:
        db = get_db()
        cursor = db.cursor()

        email = data.get("email")
        name = data.get("name")
        photo = data.get("photo")

        cursor.execute(
            "SELECT * FROM users WHERE email = ?",
            (email,)
        )
        existing = cursor.fetchone()

        if existing:
            db.close()
            return {
                "message": "✅ Login successful!",
                "user_id": existing["id"],
                "name": existing["name"]
            }
        else:
            cursor.execute("""
                INSERT INTO users (name, email, password, city)
                VALUES (?, ?, ?, ?)
            """, (name, email, "google_auth", ""))
            db.commit()
            user_id = cursor.lastrowid
            db.close()
            return {
                "message": "✅ Account created!",
                "user_id": user_id,
                "name": name
            }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))