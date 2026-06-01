import { useState } from "react";

const PLANS = [
  { name:"Free", price:"$0", credits:150, color:"#2a2a50", features:["150 credits on signup","1 video = 5 credits","Watermark on videos","Email support"] },
  { name:"Pro", price:"$9.99", credits:1000, color:"#7c3aed", features:["1000 credits","1 video = 5 credits","No watermark","HD quality","Priority support"], popular:true },
  { name:"Premium", price:"$19.99", credits:5000, color:"#a855f7", features:["5000 credits","1 video = 5 credits","No watermark","4K quality","Priority queue","Early access"] },
];

export default function App() {
  const [page, setPage] = useState("login");
  const [credits, setCredits] = useState(0);
  const [plan, setPlan] = useState("Free");
  const [videoTab, setVideoTab] = useState("text");
  const [uploadedImage, setUploadedImage] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [history, setHistory] = useState([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [settingsTab, setSettingsTab] = useState("account");
  const [prompt, setPrompt] = useState("");

  const s = {
    page: {minHeight:"100vh", background:"#07070f", color:"#fff", fontFamily:"'Segoe UI',sans-serif"},
    nav: {background:"#0f0f1e", borderBottom:"1px solid #1e1e3f", padding:"14px 28px", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:10},
    logo: {color:"#a855f7", fontSize:20, fontWeight:"bold", margin:0, cursor:"pointer"},
    btn: {background:"linear-gradient(135deg,#7c3aed,#a855f7)", border:"none", borderRadius:8, color:"#fff", padding:"10px 20px", cursor:"pointer", fontSize:13, fontWeight:"600"},
    outBtn: {background:"transparent", border:"1px solid #7c3aed", borderRadius:8, color:"#a855f7", padding:"10px 20px", cursor:"pointer", fontSize:13},
    card: {background:"#0f0f1e", border:"1px solid #1e1e3f", borderRadius:12, padding:24},
    input: {width:"100%", padding:"12px 14px", background:"#07070f", border:"1px solid #2a2a50", borderRadius:8, color:"#fff", fontSize:14, boxSizing:"border-box", marginBottom:14, outline:"none"},
    badge: {background:"rgba(168,85,247,0.15)", border:"1px solid #7c3aed", borderRadius:20, padding:"4px 14px", color:"#a855f7", fontSize:12},
    socialBtn: {width:"100%", padding:"12px", background:"#0f0f1e", border:"1px solid #2a2a50", borderRadius:8, color:"#fff", cursor:"pointer", fontSize:13, display:"flex", alignItems:"center", justifyContent:"center", gap:10, marginBottom:10},
  };

  const handleLogin = () => {
    if(!email || !password) { alert("Please enter email and password!"); return; }
    setCredits(150);
    setPage("dashboard");
  };

  const handleSignup = () => {
    if(!name || !email || !password) { alert("Please fill all fields!"); return; }
    setCredits(150);
    setPage("dashboard");
    alert("Welcome! You got 150 free credits! 🎉");
  };

  const handleGoogleLogin = () => {
    setCredits(150);
    setEmail("user@gmail.com");
    setName("Google User");
    setPage("dashboard");
  };

  const handleAppleLogin = () => {
    setCredits(150);
    setEmail("user@icloud.com");
    setName("Apple User");
    setPage("dashboard");
  };

  const handleGenerate = () => {
    if(credits < 5) { alert("Not enough credits! You need 5 credits per video."); return; }
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
      setCredits(c => c - 5);
      setHistory(h => [{id:h.length+1, prompt:prompt||"AI Generated Video", tab:videoTab, date:new Date().toLocaleDateString()}, ...h]);
    }, 3000);
  };

  const handleUpgrade = (selectedPlan) => {
    setPlan(selectedPlan.name);
    setCredits(c => c + selectedPlan.credits);
    alert(`✅ ${selectedPlan.name} plan activated! ${selectedPlan.credits} credits added!`);
    setPage("dashboard");
  };

  // AUTH PAGES
  if (page === "login") return (
    <div style={{...s.page, display:"flex", alignItems:"center", justifyContent:"center", background:"radial-gradient(ellipse at top,#1a0533 0%,#07070f 70%)"}}>
      <div style={{...s.card, width:380, boxShadow:"0 0 60px rgba(124,58,237,0.2)"}}>
        <div style={{textAlign:"center", marginBottom:28}}>
          <div style={{fontSize:44, marginBottom:8}}>⬡</div>
          <h1 style={{color:"#a855f7", margin:"0 0 4px", fontSize:28}}>VidSynth</h1>
          <p style={{color:"#6060a0", margin:0, fontSize:13}}>AI Video Generator</p>
        </div>

        {/* Social Login */}
        <button onClick={handleGoogleLogin} style={s.socialBtn}>
          <span style={{fontSize:18}}>G</span> Continue with Google
        </button>
        <button onClick={handleAppleLogin} style={s.socialBtn}>
          <span style={{fontSize:18}}></span> Continue with Apple
        </button>

        <div style={{display:"flex", alignItems:"center", gap:10, margin:"16px 0"}}>
          <div style={{flex:1, height:1, background:"#2a2a50"}} />
          <span style={{color:"#6060a0", fontSize:12}}>or</span>
          <div style={{flex:1, height:1, background:"#2a2a50"}} />
        </div>

        <input style={s.input} placeholder="Email address" value={email} onChange={e=>setEmail(e.target.value)} />
        <input style={s.input} placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button onClick={handleLogin} style={{...s.btn, width:"100%", padding:"13px", fontSize:14, marginBottom:16}}>
          Login →
        </button>
        <p style={{textAlign:"center", color:"#6060a0", fontSize:13, margin:0}}>
          No account? <span onClick={()=>setPage("signup")} style={{color:"#a855f7", cursor:"pointer", fontWeight:"bold"}}>Sign Up Free</span>
        </p>
      </div>
    </div>
  );

  if (page === "signup") return (
    <div style={{...s.page, display:"flex", alignItems:"center", justifyContent:"center", background:"radial-gradient(ellipse at top,#1a0533 0%,#07070f 70%)"}}>
      <div style={{...s.card, width:380, boxShadow:"0 0 60px rgba(124,58,237,0.2)"}}>
        <div style={{textAlign:"center", marginBottom:28}}>
          <div style={{fontSize:44, marginBottom:8}}>⬡</div>
          <h1 style={{color:"#a855f7", margin:"0 0 4px", fontSize:28}}>Create Account</h1>
          <p style={{color:"#6060a0", margin:0, fontSize:13}}>Get 150 free credits on signup! 🎉</p>
        </div>

        <button onClick={handleGoogleLogin} style={s.socialBtn}>
          <span style={{fontSize:18}}>G</span> Sign up with Google
        </button>
        <button onClick={handleAppleLogin} style={s.socialBtn}>
          <span style={{fontSize:18}}></span> Sign up with Apple
        </button>

        <div style={{display:"flex", alignItems:"center", gap:10, margin:"16px 0"}}>
          <div style={{flex:1, height:1, background:"#2a2a50"}} />
          <span style={{color:"#6060a0", fontSize:12}}>or with email</span>
          <div style={{flex:1, height:1, background:"#2a2a50"}} />
        </div>

        <input style={s.input} placeholder="Full Name" value={name} onChange={e=>setName(e.target.value)} />
        <input style={s.input} placeholder="Email address" value={email} onChange={e=>setEmail(e.target.value)} />
        <input style={s.input} placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <input style={s.input} placeholder="Confirm Password" type="password" />

        <div style={{background:"rgba(168,85,247,0.1)", border:"1px solid #7c3aed", borderRadius:8, padding:"10px 14px", marginBottom:14, fontSize:12, color:"#a855f7"}}>
          🎁 You will get <strong>150 free credits</strong> on signup! (1 video = 5 credits)
        </div>

        <button onClick={handleSignup} style={{...s.btn, width:"100%", padding:"13px", fontSize:14, marginBottom:16}}>
          Create Free Account →
        </button>
        <p style={{textAlign:"center", color:"#6060a0", fontSize:13, margin:0}}>
          Have account? <span onClick={()=>setPage("login")} style={{color:"#a855f7", cursor:"pointer", fontWeight:"bold"}}>Login</span>
        </p>
      </div>
    </div>
  );

  // DASHBOARD
  if (page === "dashboard") return (
    <div style={s.page}>
      <div style={s.nav}>
        <h2 style={s.logo} onClick={()=>setPage("dashboard")}>⬡ VidSynth</h2>
        <div style={{display:"flex", gap:8, alignItems:"center", flexWrap:"wrap"}}>
          <span style={s.badge}>⚡ {credits} credits</span>
          <button onClick={()=>setPage("generate")} style={s.btn}>🎬 Generate</button>
          <button onClick={()=>setPage("pricing")} style={s.outBtn}>⬆ Upgrade</button>
          <button onClick={()=>setPage("history")} style={{...s.outBtn, borderColor:"#333", color:"#888"}}>📋 History</button>
          <button onClick={()=>setPage("settings")} style={{...s.outBtn, borderColor:"#333", color:"#888"}}>⚙️ Settings</button>
          <button onClick={()=>{setPage("login");setCredits(0);}} style={{...s.outBtn, borderColor:"#ff4466", color:"#ff4466"}}>Logout</button>
        </div>
      </div>
      <div style={{padding:"32px"}}>
        <h2 style={{marginBottom:4}}>Welcome back{name ? `, ${name}` : ""}! 👋</h2>
        <p style={{color:"#6060a0", marginBottom:28}}>Ready to create amazing AI videos?</p>
        <div style={{display:"flex", gap:16, marginBottom:28, flexWrap:"wrap"}}>
          {[
            {val:credits, label:"Credits Left", sub:`${Math.floor(credits/5)} videos`, color:"#a855f7"},
            {val:plan, label:"Current Plan", sub:"Tap Upgrade for more", color:"#fff"},
            {val:history.length, label:"Videos Made", sub:"View history", color:"#fff"},
          ].map((item,i)=>(
            <div key={i} style={{...s.card, flex:1, minWidth:160, textAlign:"center"}}>
              <div style={{fontSize:32, fontWeight:"bold", color:item.color, marginBottom:4}}>{item.val}</div>
              <div style={{color:"#e0e0ff", fontSize:13, fontWeight:"600"}}>{item.label}</div>
              <div style={{color:"#6060a0", fontSize:11, marginTop:4}}>{item.sub}</div>
            </div>
          ))}
        </div>

        {credits < 10 && (
          <div style={{background:"rgba(168,85,247,0.1)", border:"1px solid #7c3aed", borderRadius:10, padding:"14px 18px", marginBottom:20, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:10}}>
            <span style={{color:"#a855f7", fontSize:13}}>⚡ Low credits! Upgrade to get more videos</span>
            <button onClick={()=>setPage("pricing")} style={{...s.btn, padding:"8px 16px", fontSize:12}}>Upgrade Now →</button>
          </div>
        )}

        <div style={{display:"flex", gap:12, flexWrap:"wrap"}}>
          <button onClick={()=>{setPage("generate");setVideoTab("text");}} style={{...s.btn, padding:"14px 24px", fontSize:14}}>📝 Text to Video</button>
          <button onClick={()=>{setPage("generate");setVideoTab("image");}} style={{...s.outBtn, padding:"14px 24px", fontSize:14}}>🖼️ Image to Video</button>
          <button onClick={()=>setPage("history")} style={{...s.outBtn, padding:"14px 24px", fontSize:14, borderColor:"#333", color:"#888"}}>📋 Video History</button>
        </div>
      </div>
    </div>
  );

  // GENERATE PAGE
  if (page === "generate") return (
    <div style={s.page}>
      <div style={s.nav}>
        <h2 style={s.logo} onClick={()=>setPage("dashboard")}>⬡ VidSynth</h2>
        <div style={{display:"flex", gap:8, alignItems:"center"}}>
          <span style={s.badge}>⚡ {credits} credits</span>
          <button onClick={()=>setPage("dashboard")} style={{...s.outBtn, borderColor:"#333", color:"#888"}}>← Dashboard</button>
        </div>
      </div>
      <div style={{padding:"28px", maxWidth:720, margin:"0 auto"}}>
        <h2 style={{marginBottom:6}}>🎬 Generate Video</h2>
        <p style={{color:"#6060a0", marginBottom:20, fontSize:13}}>Each video costs 5 credits · You have {credits} credits ({Math.floor(credits/5)} videos left)</p>

        <div style={{display:"flex", gap:8, marginBottom:20}}>
          <button onClick={()=>setVideoTab("text")} style={{flex:1, padding:"12px", background:videoTab==="text"?"linear-gradient(135deg,#7c3aed,#a855f7)":"#0f0f1e", border:videoTab==="text"?"none":"1px solid #2a2a50", borderRadius:8, color:"#fff", cursor:"pointer", fontWeight:"600", fontSize:14}}>
            📝 Text to Video
          </button>
          <button onClick={()=>setVideoTab("image")} style={{flex:1, padding:"12px", background:videoTab==="image"?"linear-gradient(135deg,#7c3aed,#a855f7)":"#0f0f1e", border:videoTab==="image"?"none":"1px solid #2a2a50", borderRadius:8, color:"#fff", cursor:"pointer", fontWeight:"600", fontSize:14}}>
            🖼️ Image to Video
          </button>
        </div>

        {videoTab==="text" && (
          <div style={s.card}>
            <label style={{color:"#6060a0", fontSize:11, letterSpacing:".1em", display:"block", marginBottom:8}}>DESCRIBE YOUR SCENE</label>
            <textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="A lone astronaut walks across a glowing alien desert at sunset, cinematic wide shot, 4K quality..." style={{...s.input, minHeight:130, marginBottom:0, resize:"vertical"}} />
          </div>
        )}

        {videoTab==="image" && (
          <div style={s.card}>
            <label style={{color:"#6060a0", fontSize:11, letterSpacing:".1em", display:"block", marginBottom:8}}>UPLOAD YOUR IMAGE</label>
            <div onClick={()=>document.getElementById("imgInput").click()} style={{border:"2px dashed #2a2a50", borderRadius:8, padding:"32px 20px", textAlign:"center", cursor:"pointer", marginBottom:14}}>
              {uploadedImage ? (
                <img src={URL.createObjectURL(uploadedImage)} style={{maxHeight:180, borderRadius:8, maxWidth:"100%"}} />
              ) : (
                <div>
                  <div style={{fontSize:36, marginBottom:8}}>🖼️</div>
                  <div style={{color:"#8080b0"}}>Click to upload image</div>
                  <div style={{color:"#404060", fontSize:12, marginTop:4}}>PNG, JPG, WEBP up to 20MB</div>
                </div>
              )}
            </div>
            <input id="imgInput" type="file" accept="image/*" style={{display:"none"}} onChange={e=>setUploadedImage(e.target.files[0])} />
            <label style={{color:"#6060a0", fontSize:11, letterSpacing:".1em", display:"block", marginBottom:8}}>ANIMATION DIRECTION</label>
            <textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Zoom in slowly, add soft particle effects, cinematic color grade..." style={{...s.input, minHeight:80, marginBottom:0, resize:"vertical"}} />
          </div>
        )}

        <div style={{...s.card, marginTop:14}}>
          <div style={{display:"flex", gap:12, flexWrap:"wrap"}}>
            <div style={{flex:1, minWidth:140}}>
              <label style={{color:"#6060a0", fontSize:11, display:"block", marginBottom:6}}>STYLE</label>
              <select style={{...s.input, marginBottom:0}}>
                {["Cinematic","Anime","Realistic","3D Render","Neon Noir","Watercolor","Pixel Art"].map(s=><option key={s}>{s}</option>)}
              </select>
            </div>
            <div style={{flex:1, minWidth:100}}>
              <label style={{color:"#6060a0", fontSize:11, display:"block", marginBottom:6}}>DURATION</label>
              <select style={{...s.input, marginBottom:0}}>
                {["3s","5s","10s","15s","30s"].map(d=><option key={d}>{d}</option>)}
              </select>
            </div>
            <div style={{flex:1, minWidth:100}}>
              <label style={{color:"#6060a0", fontSize:11, display:"block", marginBottom:6}}>RATIO</label>
              <select style={{...s.input, marginBottom:0}}>
                {["16:9","9:16","1:1","4:3"].map(r=><option key={r}>{r}</option>)}
              </select>
            </div>
          </div>
        </div>

        <button onClick={handleGenerate} disabled={generating||credits<5} style={{...s.btn, width:"100%", padding:"15px", fontSize:15, marginTop:14, opacity:credits<5?0.5:1}}>
          {generating ? "⏳ Generating your video... please wait" : credits>=5 ? "⬡ Generate Video (5 credits)" : "❌ Not enough credits — Upgrade Plan"}
        </button>

        {credits<5 && (
          <button onClick={()=>setPage("pricing")} style={{...s.outBtn, width:"100%", padding:"12px", marginTop:10}}>
            💳 Get More Credits →
          </button>
        )}

        {generated && (
          <div style={{...s.card, marginTop:16, textAlign:"center"}}>
            <div style={{background:"linear-gradient(135deg,#1a0533,#0f0f1e)", borderRadius:8, height:180, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:14, border:"1px solid #2a2a50"}}>
              <div>
                <div style={{fontSize:48}}>▶</div>
                <div style={{color:"#a855f7", fontSize:13, marginTop:8, fontWeight:"600"}}>✅ Video Generated!</div>
                <div style={{color:"#6060a0", fontSize:11, marginTop:4}}>Credits remaining: {credits}</div>
              </div>
            </div>
            <div style={{display:"flex", gap:8}}>
              <button style={{...s.btn, flex:1}}>⬇ Download Video</button>
              <button onClick={()=>setPage("history")} style={{...s.outBtn, flex:1}}>📋 View History</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // HISTORY PAGE
  if (page === "history") return (
    <div style={s.page}>
      <div style={s.nav}>
        <h2 style={s.logo} onClick={()=>setPage("dashboard")}>⬡ VidSynth</h2>
        <button onClick={()=>setPage("dashboard")} style={{...s.outBtn, borderColor:"#333", color:"#888"}}>← Dashboard</button>
      </div>
      <div style={{padding:"28px"}}>
        <h2 style={{marginBottom:20}}>📋 Video History</h2>
        {history.length > 0 ? (
          <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:16}}>
            {history.map(v=>(
              <div key={v.id} style={s.card}>
                <div style={{background:"linear-gradient(135deg,#1a0533,#0f0f1e)", borderRadius:8, height:130, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:12, border:"1px solid #2a2a50"}}>
                  <span style={{fontSize:28}}>▶</span>
                </div>
                <div style={{fontSize:12, color:"#e0e0ff", marginBottom:4, fontWeight:"600"}}>{v.prompt.substring(0,40)}...</div>
                <div style={{color:"#6060a0", fontSize:11, marginBottom:10}}>{v.tab==="text"?"📝 Text":"🖼️ Image"} · {v.date}</div>
                <button style={{...s.btn, width:"100%", padding:"8px", fontSize:12}}>⬇ Download</button>
              </div>
            ))}
          </div>
        ) : (
          <div style={{textAlign:"center", padding:"60px 20px"}}>
            <div style={{fontSize:56, marginBottom:16}}>🎬</div>
            <h3 style={{color:"#8080b0", marginBottom:8}}>No videos yet!</h3>
            <p style={{color:"#6060a0", marginBottom:20}}>Generate your first video to see it here</p>
            <button onClick={()=>setPage("generate")} style={{...s.btn, padding:"12px 28px"}}>Generate Video</button>
          </div>
        )}
      </div>
    </div>
  );

  // PRICING PAGE
  if (page === "pricing") return (
    <div style={{...s.page, padding:"32px 20px"}}>
      <div style={{textAlign:"center", marginBottom:36}}>
        <h2 style={{color:"#a855f7", fontSize:30, marginBottom:8}}>⬡ Choose Your Plan</h2>
        <p style={{color:"#6060a0"}}>1 video = 5 credits · Get more credits to make more videos</p>
      </div>
      <div style={{display:"flex", gap:20, justifyContent:"center", flexWrap:"wrap", maxWidth:960, margin:"0 auto"}}>
        {PLANS.map(p=>(
          <div key={p.name} style={{...s.card, width:270, textAlign:"center", border:`2px solid ${p.color}`, position:"relative"}}>
            {p.popular && <div style={{position:"absolute", top:-13, left:"50%", transform:"translateX(-50%)", background:"#7c3aed", borderRadius:20, padding:"3px 16px", fontSize:11, fontWeight:"bold", whiteSpace:"nowrap"}}>⭐ MOST POPULAR</div>}
            <h3 style={{margin:"0 0 8px", fontSize:20}}>{p.name}</h3>
            <div style={{fontSize:34, fontWeight:"bold", color:p.color, margin:"10px 0"}}>{p.price}<span style={{fontSize:13, color:"#6060a0"}}>/mo</span></div>
            <div style={{color:"#a855f7", marginBottom:16, fontSize:13, fontWeight:"600"}}>⚡ {p.credits} credits</div>
            <div style={{color:"#6060a0", fontSize:12, marginBottom:16}}>= {Math.floor(p.credits/5)} videos</div>
            {p.features.map(f=>(
              <div key={f} style={{color:"#8080b0", fontSize:12, marginBottom:7, textAlign:"left"}}>✓ {f}</div>
            ))}
            <button onClick={()=>p.name!=="Free"&&handleUpgrade(p)} style={{...s.btn, width:"100%", marginTop:20, background:p.name==="Free"?"#1a1a35":undefined, border:p.name==="Free"?"1px solid #2a2a50":undefined, cursor:p.name==="Free"?"default":"pointer"}}>
              {p.name==="Free" ? (plan==="Free"?"✅ Current Plan":"Downgrade") : `Get ${p.name} →`}
            </button>
          </div>
        ))}
      </div>
      <p style={{textAlign:"center", marginTop:28, color:"#404060", fontSize:12}}>💳 Secure payments · Cancel anytime</p>
      <div style={{textAlign:"center", marginTop:12}}>
        <button onClick={()=>setPage("dashboard")} style={{...s.outBtn, borderColor:"#2a2a50", color:"#6060a0"}}>← Back to Dashboard</button>
      </div>
    </div>
  );

  // SETTINGS PAGE
  if (page === "settings") return (
    <div style={s.page}>
      <div style={s.nav}>
        <h2 style={s.logo} onClick={()=>setPage("dashboard")}>⬡ VidSynth</h2>
        <button onClick={()=>setPage("dashboard")} style={{...s.outBtn, borderColor:"#333", color:"#888"}}>← Dashboard</button>
      </div>
      <div style={{padding:"28px", maxWidth:680, margin:"0 auto"}}>
        <h2 style={{marginBottom:20}}>⚙️ Settings</h2>
        <div style={{display:"flex", gap:8, marginBottom:24, flexWrap:"wrap"}}>
          {["account","plan","security"].map(t=>(
            <button key={t} onClick={()=>setSettingsTab(t)} style={{padding:"8px 18px", background:settingsTab===t?"linear-gradient(135deg,#7c3aed,#a855f7)":"#0f0f1e", border:settingsTab===t?"none":"1px solid #2a2a50", borderRadius:8, color:"#fff", cursor:"pointer", fontSize:13, textTransform:"capitalize"}}>
              {t==="account"?"👤 Account":t==="plan"?"⚡ Plan & Credits":"🔒 Security"}
            </button>
          ))}
        </div>

        {settingsTab==="account" && (
          <div style={s.card}>
            <h3 style={{marginBottom:20, color:"#a855f7"}}>👤 Account Info</h3>
            <label style={{color:"#6060a0", fontSize:12, display:"block", marginBottom:6}}>FULL NAME</label>
            <input style={s.input} value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" />
            <label style={{color:"#6060a0", fontSize:12, display:"block", marginBottom:6}}>EMAIL</label>
            <input style={s.input} value={email} onChange={e=>setEmail(e.target.value)} placeholder="your@email.com" />
            <button onClick={()=>alert("Profile updated!")} style={{...s.btn, padding:"11px 24px"}}>Save Changes</button>
          </div>
        )}

        {settingsTab==="plan" && (
          <div style={s.card}>
            <h3 style={{marginBottom:20, color:"#a855f7"}}>⚡ Plan & Credits</h3>
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16, background:"#07070f", borderRadius:8, padding:"14px 16px"}}>
              <div>
                <div style={{fontWeight:"600", marginBottom:4}}>Current Plan: {plan}</div>
                <div style={{color:"#6060a0", fontSize:13}}>Credits remaining: {credits}</div>
              </div>
              <span style={s.badge}>{plan}</span>
            </div>
            <div style={{background:"rgba(168,85,247,0.08)", border:"1px solid #7c3aed", borderRadius:8, padding:"12px 16px", marginBottom:16}}>
              <div style={{color:"#a855f7", fontSize:13, marginBottom:4}}>💡 How credits work:</div>
              <div style={{color:"#8080b0", fontSize:12}}>• 1 video generation = 5 credits</div>
              <div style={{color:"#8080b0", fontSize:12}}>• Free plan: 150 credits on signup</div>
              <div style={{color:"#8080b0", fontSize:12}}>• Pro plan: 1000 credits ($9.99)</div>
              <div style={{color:"#8080b0", fontSize:12}}>• Premium plan: 5000 credits ($19.99)</div>
            </div>
            <button onClick={()=>setPage("pricing")} style={{...s.btn, width:"100%", padding:"12px"}}>⬆ Upgrade Plan →</button>
          </div>
        )}

        {settingsTab==="security" && (
          <div style={s.card}>
            <h3 style={{marginBottom:20, color:"#a855f7"}}>🔒 Security</h3>
            <label style={{color:"#6060a0", fontSize:12, display:"block", marginBottom:6}}>CURRENT PASSWORD</label>
            <input style={s.input} type="password" placeholder="Enter current password" />
            <label style={{color:"#6060a0", fontSize:12, display:"block", marginBottom:6}}>NEW PASSWORD</label>
            <input style={s.input} type="password" placeholder="Enter new password" />
            <label style={{color:"#6060a0", fontSize:12, display:"block", marginBottom:6}}>CONFIRM NEW PASSWORD</label>
            <input style={s.input} type="password" placeholder="Confirm new password" />
            <button onClick={()=>alert("Password updated!")} style={{...s.btn, padding:"11px 24px", marginBottom:16}}>Update Password</button>
            <div style={{borderTop:"1px solid #1e1e3f", paddingTop:16, marginTop:8}}>
              <button onClick={()=>{setPage("login");setCredits(0);}} style={{background:"transparent", border:"1px solid #ff4466", borderRadius:8, color:"#ff4466", padding:"10px 20px", cursor:"pointer", fontSize:13, width:"100%"}}>
                🚪 Logout from all devices
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}