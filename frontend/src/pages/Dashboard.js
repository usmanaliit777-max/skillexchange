import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getUser, addSkill, getMatches } from '../services/api';

function Dashboard() {
  const navigate = useNavigate();
  const userId = localStorage.getItem('user_id');
  const userName = localStorage.getItem('user_name');
  const userPhoto = localStorage.getItem('user_photo');
  const [profile, setProfile] = useState(null);
  const [matches, setMatches] = useState([]);
  const [newSkill, setNewSkill] = useState('');
  const [skillType, setSkillType] = useState('teach');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!userId) { navigate('/login'); return; }
    loadProfile();
    loadMatches();
  }, []);

  const loadProfile = async () => {
    const res = await getUser(userId);
    setProfile(res.data);
  };

  const loadMatches = async () => {
    const res = await getMatches(userId);
    setMatches(res.data.matches);
  };

  const handleAddSkill = async () => {
    if (!newSkill.trim()) return;
    await addSkill(userId, {
      skill_name: newSkill,
      skill_type: skillType
    });
    setMessage(`✅ Skill added: ${newSkill}`);
    setNewSkill('');
    loadProfile();
    loadMatches();
    setTimeout(() => setMessage(''), 2000);
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div>
      <div className="navbar">
        <h1>⚡ Skill Exchange</h1>
        <div style={{display:'flex', alignItems:'center', gap:'15px'}}>
          <Link to="/profile" style={{
            textDecoration:'none',
            display:'flex', alignItems:'center', gap:'8px'
          }}>
            <div style={{
              width:'35px', height:'35px', borderRadius:'50%',
              background:'linear-gradient(135deg, #6366f1, #a855f7)',
              display:'flex', alignItems:'center',
              justifyContent:'center', overflow:'hidden'
            }}>
              {userPhoto
                ? <img src={userPhoto} alt="p"
                    style={{width:'100%', height:'100%',
                      objectFit:'cover'}}/>
                : <span style={{fontSize:'16px'}}>👤</span>
              }
            </div>
            <span style={{color:'#a0a0b0', fontSize:'14px'}}>
              {userName}
            </span>
          </Link>
          <button onClick={handleLogout} style={{
            background:'rgba(99,102,241,0.2)',
            border:'1px solid rgba(99,102,241,0.3)',
            color:'#818cf8', padding:'8px 16px',
            borderRadius:'8px', cursor:'pointer',
            fontSize:'13px', fontFamily:'Inter, sans-serif'
          }}>
            Logout
          </button>
        </div>
      </div>

      <div className="container">

        <div className="card" style={{
          background:'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(168,85,247,0.15))',
          border:'1px solid rgba(99,102,241,0.3)',
          marginBottom:'20px'
        }}>
          <h2 style={{color:'white', marginBottom:'8px',
            fontFamily:'Poppins, sans-serif'}}>
            Welcome back, {userName}! 👋
          </h2>
          <p style={{color:'#a0a0b0', marginBottom:'15px'}}>
            You have{' '}
            <strong style={{color:'#818cf8'}}>
              {matches.length} matches
            </strong>{' '}
            waiting!
          </p>
          <Link to="/profile">
            <button style={{
              background:'linear-gradient(135deg, #6366f1, #a855f7)',
              border:'none', color:'white',
              padding:'10px 24px', borderRadius:'8px',
              cursor:'pointer', fontSize:'13px',
              fontFamily:'Inter, sans-serif', fontWeight:'600'
            }}>
              View My Profile →
            </button>
          </Link>
        </div>

        {profile && (
          <div className="card">
            <h2 style={{color:'#818cf8', marginBottom:'15px',
              fontSize:'16px', fontWeight:'600'}}>
              🎯 My Skills
            </h2>
            <div>
              {profile.skills.map((s, i) => (
                <span key={i}
                  className={`skill-tag ${s.skill_type==='learn' ? 'learn' : ''}`}>
                  {s.skill_type==='teach' ? '✅' : '📚'} {s.skill_name}
                </span>
              ))}
              {profile.skills.length === 0 && (
                <p style={{color:'#606070', fontSize:'14px'}}>
                  No skills yet — add some below!
                </p>
              )}
            </div>
          </div>
        )}

        <div className="card">
          <h2 style={{color:'#818cf8', marginBottom:'20px',
            fontSize:'16px', fontWeight:'600'}}>
            ➕ Add New Skill
          </h2>
          {message &&
            <div className="message success">{message}</div>}
          <input
            placeholder="e.g. Cooking, Digital Marketing, Python"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyPress={(e) => e.key==='Enter' && handleAddSkill()}
          />
          <select value={skillType}
            onChange={(e) => setSkillType(e.target.value)}>
            <option value="teach">✅ I can teach this skill</option>
            <option value="learn">📚 I want to learn this skill</option>
          </select>
          <button className="btn" onClick={handleAddSkill}>
            Add Skill ➕
          </button>
        </div>

        <div className="card">
          <h2 style={{color:'#818cf8', marginBottom:'20px',
            fontSize:'16px', fontWeight:'600'}}>
            🤝 My Matches ({matches.length})
          </h2>
          {matches.length === 0 ? (
            <div style={{textAlign:'center', padding:'30px'}}>
              <div style={{fontSize:'40px', marginBottom:'10px'}}>
                🔍
              </div>
              <p style={{color:'#606070'}}>
                No matches yet — add more skills!
              </p>
            </div>
          ) : (
            matches.map((match, i) => (
              <div key={i} className="match-card">
                <div style={{display:'flex', alignItems:'center',
                  gap:'12px', marginBottom:'12px'}}>
                  <div style={{
                    width:'42px', height:'42px',
                    borderRadius:'50%',
                    background:'linear-gradient(135deg, #6366f1, #a855f7)',
                    display:'flex', alignItems:'center',
                    justifyContent:'center', fontSize:'20px'
                  }}>👤</div>
                  <div>
                    <h3 style={{color:'white', margin:'0',
                      fontSize:'15px'}}>
                      {match.name}
                    </h3>
                    <p style={{color:'#606070', fontSize:'12px',
                      margin:'0'}}>
                      📍 {match.city || 'City not specified'}
                    </p>
                  </div>
                  <span style={{
                    marginLeft:'auto',
                    background:'rgba(34,197,94,0.15)',
                    color:'#22c55e',
                    border:'1px solid rgba(34,197,94,0.3)',
                    padding:'3px 10px', borderRadius:'20px',
                    fontSize:'11px', fontWeight:'600'
                  }}>
                    Perfect Match ✅
                  </span>
                </div>
                <div style={{marginBottom:'8px'}}>
                  <p style={{fontSize:'12px', color:'#606070',
                    marginBottom:'5px'}}>
                    They can teach:
                  </p>
                  {match.they_teach.map((s, j) => (
                    <span key={j} className="skill-tag">{s}</span>
                  ))}
                </div>
                <div>
                  <p style={{fontSize:'12px', color:'#606070',
                    marginBottom:'5px'}}>
                    They want to learn:
                  </p>
                  {match.they_learn.map((s, j) => (
                    <span key={j} className="skill-tag learn">{s}</span>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default Dashboard;