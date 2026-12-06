'use client';
import { useEffect, useState } from 'react';

type Profile = { id:string; displayName:string; age:number; city:string; state:string; education:string; occupation:string; about:string };
const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export default function Home() {
  const [profiles,setProfiles] = useState<Profile[]>([]);
  const [notice,setNotice] = useState('');
  useEffect(() => { fetch(`${API}/profiles`).then(r=>r.json()).then(setProfiles).catch(()=>setNotice('API not connected. Start the backend to load profiles.')); }, []);
  async function expressInterest(id:string) {
    setNotice('Demo action: connect verified login before sending interest.');
  }
  return <main>
    <nav><div className="brand"><span className="heart">♥</span> Marriage Connect</div><div className="navlinks"><a href="#how">How it works</a><a href="#profiles">Discover</a><button className="outline" onClick={()=>setNotice('Login and OTP verification will be enabled in the authentication milestone.')}>Login</button></div></nav>
    <section className="hero">
      <div className="eyebrow">A meaningful beginning</div>
      <h1>Find someone who feels like <em>home.</em></h1>
      <p>Thoughtful connections, verified profiles and private conversations — built around what matters to you.</p>
      <div className="actions"><button onClick={()=>setNotice('Registration flow is the next implementation milestone.')}>Create your profile</button><a className="textlink" href="#profiles">Explore profiles →</a></div>
      <div className="trust">18+ members only <span>•</span> Privacy-first <span>•</span> Connect after mutual interest</div>
    </section>
    <section id="profiles" className="section">
      <div className="sectionhead"><div><div className="eyebrow">Discover connections</div><h2>Profiles to get you started</h2></div><span className="muted">Sample development data</span></div>
      {notice && <div className="notice">{notice}</div>}
      <div className="cards">{profiles.map(p=><article className="profile" key={p.id}><div className="avatar">{p.displayName.slice(0,1)}</div><div className="profilebody"><h3>{p.displayName}, {p.age}</h3><p className="muted">{p.city}, {p.state}</p><p>{p.education} · {p.occupation}</p><p className="about">{p.about}</p><button className="interest" onClick={()=>expressInterest(p.id)}>♡ Express interest</button></div></article>)}</div>
    </section>
    <section id="how" className="how"><div className="eyebrow">Simple and respectful</div><h2>Connection starts with consent.</h2><div className="steps"><div><b>01</b><h3>Create a profile</h3><p>Share the details that help someone know you.</p></div><div><b>02</b><h3>Send interest</h3><p>Reach out when a profile feels right.</p></div><div><b>03</b><h3>Match and chat</h3><p>Private chat unlocks only when interest is mutual.</p></div></div></section>
    <footer><strong>♥ Marriage Connect</strong><span>Made for meaningful connections · India</span><small>Demo starter. Sample profiles are fictional.</small></footer>
  </main>;
}
