import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { guestLogin } from '../services/api';

const marqueeItems = [
  "🚀 Exchange Skills — Grow Together",
  "💡 Teach Digital Marketing — Learn Cooking",
  "🎯 AI-Powered Smart Matching",
  "🌍 Connect with People Worldwide",
  "📚 Learn Python — Teach Graphic Design",
  "🤝 Knowledge for Knowledge — No Money Needed",
  "⚡ Join Skill Exchange Today — It's Free!",
  "🎓 Share Your Skills — Learn New Ones",
];

function Home() {
  const navigate = useNavigate();
  const [count, setCount] = useState({ users: 0, skills: 0, matches: 0 });

  useEffect(() => {
    let users = 0, skills = 0, matches = 0;
    const timer = setInterval(() => {
      if (users < 500) users += 5;
      if (skills < 1000) skills += 10;
      if (matches < 250) matches += 3;
      setCount({ users, skills, matches });
      if (users >= 500 && skills >= 1000 && matches >= 250) {
        clearInterval(timer);
      }
    }, 20);
    return () => clearInterval(timer);
  }, []);

  const handleGuest = async () => {
    try {
      const res = await guestLogin();
      localStorage.setItem('user_id', res.data.user_id);
      localStorage.setItem('user_name', res.data.name);
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{background:'#0a0a15', minHeight:'100vh'}}>

      {/* NAVBAR */}
      <div style={{
        background:'rgba(10,10,21,0.95)',
        backdropFilter:'blur(20px)',
        padding:'18px 40px',
        display:'flex',
        justifyContent:'space-between',
        alignItems:'center',
        borderBottom:'1px solid rgba(99,102,241,0.2)',
        position:'sticky', top:0, zIndex:100
      }}>
        <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
         
          <h1 style={{
            fontFamily:'Poppins, sans-serif',
            fontSize:'22px', fontWeight:'800',
            background:'linear-gradient(135deg, #6366f1, #a855f7, #ec4899)',
            WebkitBackgroundClip:'text',
            WebkitTextFillColor:'transparent'
          }}>Skill Exchange</h1>
        </div>
        <div style={{display:'flex', gap:'10px'}}>
          <Link to="/login" style={{
            color:'#a0a0b0', textDecoration:'none',
            padding:'8px 20px', borderRadius:'8px',
            border:'1px solid rgba(99,102,241,0.3)',
            fontSize:'14px', fontWeight:'500'
          }}>Login</Link>
          <Link to="/register" style={{
            background:'linear-gradient(135deg, #6366f1, #a855f7)',
            color:'white', textDecoration:'none',
            padding:'8px 20px', borderRadius:'8px',
            fontSize:'14px', fontWeight:'500'
          }}>Register</Link>
        </div>
      </div>

      {/* MARQUEE */}
      <div style={{
        background:'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(168,85,247,0.15))',
        borderTop:'1px solid rgba(99,102,241,0.2)',
        borderBottom:'1px solid rgba(99,102,241,0.2)',
        padding:'12px 0',
        overflow:'hidden',
        whiteSpace:'nowrap'
      }}>
        <div style={{
          display:'inline-block',
          animation:'marquee 25s linear infinite'
        }}>
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} style={{
              color:'#818cf8',
              fontSize:'14px',
              fontWeight:'500',
              marginRight:'60px'
            }}>
              {item}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* HERO */}
      <div style={{
        padding:'100px 40px',
        textAlign:'center',
        position:'relative',
        overflow:'hidden',
        animation:'slideIn 0.8s ease'
      }}>
        <div style={{
          position:'absolute', top:'50%', left:'50%',
          transform:'translate(-50%, -50%)',
          width:'600px', height:'600px',
          background:'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
          pointerEvents:'none'
        }}/>
        <div style={{
          position:'absolute', top:'20%', left:'10%',
          width:'300px', height:'300px',
          background:'radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)',
          pointerEvents:'none', animation:'float 6s ease infinite'
        }}/>
        <div style={{
          position:'absolute', bottom:'20%', right:'10%',
          width:'250px', height:'250px',
          background:'radial-gradient(circle, rgba(236,72,153,0.1) 0%, transparent 70%)',
          pointerEvents:'none', animation:'float 8s ease infinite'
        }}/>

        <div style={{
          display:'inline-block',
          background:'rgba(99,102,241,0.1)',
          border:'1px solid rgba(99,102,241,0.3)',
          padding:'6px 16px', borderRadius:'20px',
          color:'#818cf8', fontSize:'13px',
          fontWeight:'500', marginBottom:'25px'
        }}>
          🌟 The Future of Skill Sharing is Here
        </div>

        <h1 style={{
          fontFamily:'Poppins, sans-serif',
          fontSize:'64px', fontWeight:'800',
          color:'white', marginBottom:'20px',
          lineHeight:'1.1', position:'relative'
        }}>
          Exchange Skills,<br/>
          <span style={{
            background:'linear-gradient(135deg, #6366f1, #a855f7, #ec4899)',
            WebkitBackgroundClip:'text',
            WebkitTextFillColor:'transparent'
          }}>Grow Together</span>
        </h1>

        <p style={{
          fontSize:'18px', color:'#a0a0b0',
          marginBottom:'40px', lineHeight:'1.8',
          maxWidth:'600px', margin:'0 auto 40px'
        }}>
          Teach what you know. Learn what you don't.<br/>
          No money needed — just knowledge for knowledge.
        </p>

        <div style={{
          display:'flex', gap:'15px',
          justifyContent:'center', flexWrap:'wrap',
          marginBottom:'60px'
        }}>
          <Link to="/register">
            <button style={{
              background:'linear-gradient(135deg, #6366f1, #a855f7)',
              color:'white', border:'none',
              padding:'16px 40px', borderRadius:'12px',
              fontSize:'16px', fontWeight:'600',
              cursor:'pointer',
              boxShadow:'0 0 30px rgba(99,102,241,0.4)'
            }}>
              Get Started Free 🚀
            </button>
          </Link>
          <button onClick={handleGuest} style={{
            background:'transparent',
            color:'#a0a0b0',
            border:'1px solid rgba(99,102,241,0.3)',
            padding:'16px 40px', borderRadius:'12px',
            fontSize:'16px', fontWeight:'600',
            cursor:'pointer'
          }}>
            Continue as Guest 👤
          </button>
        </div>

        {/* STATS */}
        <div style={{
          display:'grid',
          gridTemplateColumns:'1fr 1fr 1fr',
          gap:'20px', maxWidth:'600px',
          margin:'0 auto'
        }}>
          {[
            {num:`${count.users}+`, label:'Active Users', icon:'👥'},
            {num:`${count.skills}+`, label:'Skills Available', icon:'🎯'},
            {num:`${count.matches}+`, label:'Matches Made', icon:'🤝'},
          ].map((stat, i) => (
            <div key={i} style={{
              background:'rgba(255,255,255,0.03)',
              border:'1px solid rgba(99,102,241,0.2)',
              borderRadius:'16px', padding:'20px',
              textAlign:'center'
            }}>
              <div style={{fontSize:'24px', marginBottom:'5px'}}>
                {stat.icon}
              </div>
              <div style={{
                fontFamily:'Poppins, sans-serif',
                fontSize:'28px', fontWeight:'700',
                background:'linear-gradient(135deg, #6366f1, #a855f7)',
                WebkitBackgroundClip:'text',
                WebkitTextFillColor:'transparent'
              }}>{stat.num}</div>
              <div style={{color:'#606070', fontSize:'12px'}}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <div style={{maxWidth:'1000px', margin:'0 auto', padding:'0 20px 80px'}}>
        <h2 style={{
          fontFamily:'Poppins, sans-serif',
          textAlign:'center', color:'white',
          fontSize:'36px', fontWeight:'700',
          marginBottom:'50px'
        }}>
          How It <span style={{
            background:'linear-gradient(135deg, #6366f1, #a855f7)',
            WebkitBackgroundClip:'text',
            WebkitTextFillColor:'transparent'
          }}>Works</span>
        </h2>

        <div style={{
          display:'grid',
          gridTemplateColumns:'1fr 1fr 1fr',
          gap:'25px'
        }}>
          {[
            {
              icon:'📝',
              title:'Create Account',
              desc:'Sign up in seconds and list your skills.',
              color:'#6366f1'
            },
            {
              icon:'🤖',
              title:'AI Matching',
              desc:'Our AI finds your perfect skill exchange partner.',
              color:'#a855f7'
            },
            {
              icon:'🎓',
              title:'Learn & Teach',
              desc:'Exchange skills through online sessions.',
              color:'#ec4899'
            },
          ].map((item, i) => (
            <div key={i} style={{
              background:'rgba(255,255,255,0.03)',
              border:`1px solid ${item.color}30`,
              borderRadius:'20px', padding:'35px 25px',
              textAlign:'center', transition:'all 0.3s',
              cursor:'default'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.borderColor = item.color;
              e.currentTarget.style.boxShadow = `0 20px 40px ${item.color}20`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = `${item.color}30`;
              e.currentTarget.style.boxShadow = 'none';
            }}>
              <div style={{
                fontSize:'45px', marginBottom:'15px',
                animation:'float 4s ease infinite',
                animationDelay:`${i * 0.5}s`
              }}>{item.icon}</div>
              <h3 style={{
                color:'white', fontSize:'18px',
                fontWeight:'600', marginBottom:'12px'
              }}>{item.title}</h3>
              <p style={{
                color:'#a0a0b0', fontSize:'14px',
                lineHeight:'1.7'
              }}>{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Skills Marquee 2 */}
        <div style={{
          marginTop:'60px',
          padding:'20px 0',
          overflow:'hidden',
          background:'rgba(99,102,241,0.05)',
          borderRadius:'20px',
          border:'1px solid rgba(99,102,241,0.1)'
        }}>
          <p style={{
            textAlign:'center', color:'#606070',
            fontSize:'12px', marginBottom:'15px',
            letterSpacing:'2px', textTransform:'uppercase'
          }}>
            Popular Skills Being Exchanged
          </p>
          <div style={{overflow:'hidden', whiteSpace:'nowrap'}}>
            <div style={{
              display:'inline-block',
              animation:'marquee 20s linear infinite'
            }}>
              {[
                '🍳 Cooking', '💻 Python', '📱 Digital Marketing',
                '🎨 Graphic Design', '📸 Photography', '🎵 Music',
                '🗣️ English Speaking', '📊 Data Science', '🎬 Video Editing',
                '💪 Fitness Training', '🌐 Web Development', '📝 Content Writing',
                '🍳 Cooking', '💻 Python', '📱 Digital Marketing',
                '🎨 Graphic Design', '📸 Photography', '🎵 Music',
              ].map((skill, i) => (
                <span key={i} style={{
                  display:'inline-block',
                  background:'rgba(99,102,241,0.15)',
                  border:'1px solid rgba(99,102,241,0.25)',
                  color:'#818cf8',
                  padding:'6px 16px', borderRadius:'20px',
                  margin:'0 8px', fontSize:'13px',
                  fontWeight:'500'
                }}>{skill}</span>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div style={{
          marginTop:'60px',
          background:'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(168,85,247,0.2))',
          border:'1px solid rgba(99,102,241,0.3)',
          borderRadius:'24px', padding:'50px',
          textAlign:'center'
        }}>
          <h2 style={{
            fontFamily:'Poppins, sans-serif',
            color:'white', fontSize:'32px',
            fontWeight:'700', marginBottom:'15px'
          }}>
            Ready to Start Exchanging Skills?
          </h2>
          <p style={{
            color:'#a0a0b0', marginBottom:'30px',
            fontSize:'16px'
          }}>
            Join thousands of people already sharing knowledge
          </p>
          <Link to="/register">
            <button style={{
              background:'linear-gradient(135deg, #6366f1, #a855f7)',
              color:'white', border:'none',
              padding:'16px 45px', borderRadius:'12px',
              fontSize:'16px', fontWeight:'600',
              cursor:'pointer',
              boxShadow:'0 0 30px rgba(99,102,241,0.4)'
            }}>
              Join For Free — No Credit Card 🚀
            </button>
          </Link>
        </div>
      </div>

    </div>
  );
}

export default Home;