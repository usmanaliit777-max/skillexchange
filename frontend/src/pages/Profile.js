import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getUser, addSkill } from '../services/api';

function Profile() {
  const navigate = useNavigate();
  const userId = localStorage.getItem('user_id');
  const userName = localStorage.getItem('user_name');
  const [profile, setProfile] = useState(null);
  const [newSkill, setNewSkill] = useState('');
  const [skillType, setSkillType] = useState('teach');
  const [message, setMessage] = useState('');
  const [photo, setPhoto] = useState(
    localStorage.getItem('user_photo') || null
  );
  const [bio, setBio] = useState(
    localStorage.getItem('user_bio') || ''
  );
  const [editBio, setEditBio] = useState(false);

  useEffect(() => {
    if (!userId) { navigate('/login'); return; }
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const res = await getUser(userId);
    setProfile(res.data);
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result);
        localStorage.setItem('user_photo', reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveBio = () => {
    localStorage.setItem('user_bio', bio);
    setEditBio(false);
    setMessage('✅ Bio saved!');
    setTimeout(() => setMessage(''), 2000);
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
          <Link to="/dashboard"
            style={{color:'#818cf8', textDecoration:'none',
              fontSize:'14px'}}>
            Dashboard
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

        <div className="card" style={{textAlign:'center', padding:'40px'}}>
          <div style={{position:'relative',
            display:'inline-block', marginBottom:'20px'}}>
            <div style={{
              width:'110px', height:'110px', borderRadius:'50%',
              background:'linear-gradient(135deg, #6366f1, #a855f7)',
              display:'flex', alignItems:'center',
              justifyContent:'center', margin:'0 auto',
              overflow:'hidden',
              boxShadow:'0 0 30px rgba(99,102,241,0.4)'
            }}>
              {photo
                ? <img src={photo} alt="profile"
                    style={{width:'100%', height:'100%',
                      objectFit:'cover'}}/>
                : <span style={{fontSize:'45px'}}>👤</span>
              }
            </div>
            <label style={{
              position:'absolute', bottom:'0', right:'0',
              background:'linear-gradient(135deg, #6366f1, #a855f7)',
              color:'white', borderRadius:'50%',
              width:'32px', height:'32px',
              display:'flex', alignItems:'center',
              justifyContent:'center', cursor:'pointer',
              fontSize:'14px'
            }}>
              📷
              <input type="file" accept="image/*"
                onChange={handlePhoto}
                style={{display:'none'}}/>
            </label>
          </div>

          <h2 style={{color:'white',
            fontFamily:'Poppins, sans-serif',
            marginBottom:'5px'}}>
            {userName}
          </h2>
          <p style={{color:'#606070', marginBottom:'20px',
            fontSize:'14px'}}>
            📍 {profile?.user?.city || 'City not set'}
          </p>

          {message &&
            <div className="message success">{message}</div>}

          {editBio ? (
            <div>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Write something about yourself..."
                style={{minHeight:'80px', resize:'none'}}
              />
              <button className="btn"
                style={{width:'auto', padding:'10px 25px'}}
                onClick={handleSaveBio}>
                Save Bio ✅
              </button>
            </div>
          ) : (
            <div>
              <p style={{color:'#a0a0b0', fontSize:'14px',
                marginBottom:'15px', lineHeight:'1.6'}}>
                {bio || 'No bio yet — click Edit to add one!'}
              </p>
              <button onClick={() => setEditBio(true)} style={{
                background:'transparent',
                border:'1px solid rgba(99,102,241,0.3)',
                color:'#818cf8', padding:'8px 20px',
                borderRadius:'8px', cursor:'pointer',
                fontSize:'13px', fontFamily:'Inter, sans-serif'
              }}>
                ✏️ Edit Bio
              </button>
            </div>
          )}
        </div>

        {profile && (
          <div className="card">
            <h2 style={{color:'#818cf8', marginBottom:'20px',
              fontSize:'16px'}}>
              🎯 My Skills
            </h2>
            <div style={{marginBottom:'20px'}}>
              <p style={{color:'#606070', fontSize:'13px',
                marginBottom:'8px'}}>
                ✅ I Can Teach:
              </p>
              {profile.skills
                .filter(s => s.skill_type === 'teach')
                .map((s, i) => (
                  <span key={i} className="skill-tag">
                    {s.skill_name}
                  </span>
                ))}
              {profile.skills
                .filter(s => s.skill_type === 'teach')
                .length === 0 &&
                <p style={{color:'#404050', fontSize:'13px'}}>
                  No teaching skills yet
                </p>}
            </div>
            <div>
              <p style={{color:'#606070', fontSize:'13px',
                marginBottom:'8px'}}>
                📚 I Want to Learn:
              </p>
              {profile.skills
                .filter(s => s.skill_type === 'learn')
                .map((s, i) => (
                  <span key={i} className="skill-tag learn">
                    {s.skill_name}
                  </span>
                ))}
              {profile.skills
                .filter(s => s.skill_type === 'learn')
                .length === 0 &&
                <p style={{color:'#404050', fontSize:'13px'}}>
                  No learning skills yet
                </p>}
            </div>
          </div>
        )}

        <div className="card">
          <h2 style={{color:'#818cf8', marginBottom:'20px',
            fontSize:'16px'}}>
            ➕ Add New Skill
          </h2>
          <input
            placeholder="e.g. Cooking, Digital Marketing, Python"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyPress={(e) => e.key==='Enter' && handleAddSkill()}
          />
          <select value={skillType}
            onChange={(e) => setSkillType(e.target.value)}>
            <option value="teach">✅ I can teach this</option>
            <option value="learn">📚 I want to learn this</option>
          </select>
          <button className="btn" onClick={handleAddSkill}>
            Add Skill ➕
          </button>
        </div>

      </div>
    </div>
  );
}

export default Profile;