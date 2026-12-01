import React, { useEffect, useMemo, useState } from "react";

const PAGES = [
  ["Home", "/"], ["Fake News", "/Fake_News"], ["Image", "/Image"],
  ["Video", "/Video"], ["History", "/History"], ["About", "/About"],
];
const pageAt = (path) => PAGES.find((item) => item[1].toLowerCase() === path.toLowerCase())?.[0] || "Home";
const readHistory = () => { try { return JSON.parse(localStorage.getItem("truthlens_history") || "[]"); } catch { return []; } };
const saveRecord = (record) => {
  const next = [...readHistory(), { ...record, created_at: new Date().toLocaleString() }].slice(-100);
  try { localStorage.setItem("truthlens_history", JSON.stringify(next)); } catch { /* keep this session usable when browser storage is disabled */ }
  return next;
};
function verdictFor(value) {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) hash = ((hash << 5) - hash + value.charCodeAt(i)) | 0;
  const suspicious = Math.abs(hash) % 2 === 0;
  return { suspicious, confidence: suspicious ? 75 + Math.abs(hash % 24) : 80 + Math.abs(hash % 20) };
}

function Logo({ size = 36, className = "", homeAnimation = false }) {
  const id = "logo-gradient-" + size;
  return <svg className={className} width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
    <path d="M50 5L10 20V50C10 75 50 95 50 95C50 95 90 75 90 50V20L50 5Z" stroke={"url(#" + id + ")"} strokeWidth="6" fill="#15142B"/>
    <path d="M50 35C35 35 20 50 20 50C20 50 35 65 50 65C65 65 80 50 80 50C80 50 65 35 50 35Z" stroke="#C77DFF" strokeWidth="4"/>
    {homeAnimation ? <g className="home-eye-pupil"><circle className="home-eye-core" cx="50" cy="50" r="8" fill="#C77DFF"/><circle className="home-eye-glint" cx="47" cy="47" r="1.45" fill="#FFFFFF" opacity=".82"/></g> : <circle className="logo-eye-pupil" cx="50" cy="50" r="8" fill="#C77DFF"/>}
    <defs><linearGradient id={id} x1="10" y1="20" x2="90" y2="80"><stop stopColor="#C77DFF"/><stop offset="1" stopColor="#00B4FF"/></linearGradient></defs>
  </svg>;
}
function Newspaper() {
  return <div className="newspaper-art" aria-hidden="true"><div className="paper-topline"><span>THE DAILY</span><span>TRUTHLENS</span></div><div className="paper-nameplate">THE<br/>VERIFY</div><div className="paper-rule"/><div className="paper-kicker">TODAY&apos;S LEAD STORY</div><div className="paper-headline">Can you<br/>trust what<br/>you read?</div><div className="paper-lines"><i/><i/><i/><i/></div><div className="paper-stamp">CHECK<br/>THE<br/>SOURCE</div><div className="paper-bottom"><span>FACTS FIRST</span><span>VOL. 01 · NO. 01</span></div></div>;
}
function HomeArt() {
  return <div className="home-visual" aria-hidden="true"><div className="visual-orbit visual-orbit-a"/><div className="visual-orbit visual-orbit-b"/><div className="visual-glow"/><div className="visual-platform"/><div className="visual-shield"><Logo size={164} className="home-logo-svg" homeAnimation/></div>
    <div className="visual-tile visual-news"><span className="tile-icon">▤</span><span className="tile-lines"><i/><i/><i/></span><b>NEWS</b></div><div className="visual-tile visual-image"><span className="tile-sun"/><span className="tile-mountain"/></div><div className="visual-tile visual-video"><span>▶</span></div>
  </div>;
}
function MediaArt({ video }) {
  return video ? <div className="media-hero-art video-art" aria-hidden="true"><div className="video-orbit video-orbit-a"/><div className="video-orbit video-orbit-b"/><div className="video-screen"><div className="video-screen-glow"/><span className="video-play">▶</span><div className="video-timeline"><i/><b/>00:08</div></div><div className="video-scan"/><div className="video-art-label">FRAME CHECK <span>✦</span></div></div>
    : <div className="media-hero-art image-art" aria-hidden="true"><div className="media-art-orbit"/><div className="image-frame"><div className="image-sun"/><div className="image-mountain image-mountain-back"/><div className="image-mountain image-mountain-front"/><div className="image-scan-line"/></div><div className="image-art-label">VISUAL CHECK <span>✦</span></div></div>;
}
function Header({ active, navigate }) {
  return <header className="top-nav-wrapper"><div className="logo-container"><Logo/>TruthLens</div><nav className="nav-links">{PAGES.map(([name,path]) => <a href={path} key={path} className={"nav-item " + (active === name ? "active" : "")} onClick={(e) => { e.preventDefault(); navigate(path); }}>{name}</a>)}</nav></header>;
}
function Home({ navigate }) {
  const tools = [["📰","icon-blue","Fake News Detection","Paste news text or enter a URL to check its authenticity.","/Fake_News"],["🖼️","icon-green","AI-Generated Image","Upload an image to detect AI-generated content.","/Image"],["▶️","icon-purple","Deepfake Video Detection","Upload a video to check for deepfakes.","/Video"]];
  const steps = [
    ["1", "Submit", "Paste, upload or link your content.", "#00B4FF", "rgba(0,180,255,.1)", "rgba(0,180,255,.3)"],
    ["2", "Analyze", "Our AI checks for signs of manipulation.", "#C77DFF", "rgba(157,78,221,.1)", "rgba(157,78,221,.3)"],
    ["3", "Understand", "Get a clear verdict with confidence score.", "#00FF96", "rgba(0,255,150,.1)", "rgba(0,255,150,.3)"],
    ["4", "Evidence Report", <>Download a document explaining exactly <i>why</i> it was flagged.</>, "#FFD700", "rgba(255,215,0,.1)", "rgba(255,215,0,.3)"],
  ];
  const eyeStyle = useMemo(() => {
    const targets = [[-8,0],[8,0],[0,-3],[0,3],[-6,-2],[6,-2],[-6,2],[6,2],[0,0]];
    let elapsed = 0, position = [0,0];
    const frames = [[0,[0,0]]];
    for (let i=0;i<18;i+=1) {
      elapsed += .8 + Math.random()*.85; frames.push([elapsed,position]);
      const options = targets.filter(([x,y])=>x!==position[0]||y!==position[1]);
      let target = [3,7].includes(i)&&position.some(Boolean) ? [0,0] : options[Math.floor(Math.random()*options.length)];
      if (target[0]===position[0]&&target[1]===position[1]) target=options[Math.floor(Math.random()*options.length)];
      elapsed += .16 + Math.random()*.13; position=target; frames.push([elapsed,position]);
    }
    if(position.some(Boolean)){elapsed+=.18+Math.random()*.1;position=[0,0];frames.push([elapsed,position]);}
    elapsed+=1.3+Math.random()*.8;frames.push([elapsed,position]);
    const gaze=frames.map(([time,[x,y]],i)=>`${(time/elapsed*100).toFixed(3)}%{transform:translate(${(x*1.75).toFixed(2)}px,${(y*1.75).toFixed(2)}px);animation-timing-function:cubic-bezier(.4,0,.2,1);}`).join("");
    return `.visual-shield svg .home-eye-pupil{transform-box:fill-box;transform-origin:center;will-change:transform;animation:home-eye-gaze ${elapsed.toFixed(2)}s infinite both}.visual-shield svg .home-eye-core{transform-box:fill-box;transform-origin:center;animation:home-eye-size 7s ease-in-out infinite}.visual-shield svg .home-eye-glint{transform-box:fill-box;transform-origin:center;animation:home-eye-glint-shift 5.6s ease-in-out infinite}.visual-shield:after{animation:home-eye-blink 22s linear infinite}@keyframes home-eye-gaze{${gaze}}@keyframes home-eye-size{0%,100%{transform:scale(1)}32%{transform:scale(1.016)}68%{transform:scale(.994)}}@keyframes home-eye-glint-shift{0%,100%{transform:translate(0,0)}35%{transform:translate(.7px,-.5px)}72%{transform:translate(-.4px,.5px)}}@keyframes home-eye-blink{0%,49.9%,51%,100%{opacity:0;transform:translate(-50%,-50%) scaleY(0)}50%{opacity:1;transform:translate(-50%,-50%) scaleY(0)}50.04%,50.2%{opacity:1;transform:translate(-50%,-50%) scaleY(1)}50.5%{opacity:0;transform:translate(-50%,-50%) scaleY(0)}}`;
  }, []);
  return <>
    <style>{eyeStyle}</style>
    <section className="home-frontpage"><div className="home-lead"><div className="home-kicker"><span className="home-kicker-dot"/> DETECT · VERIFY · STAY INFORMED</div><h1 className="home-headline">Think. Verify.<br/><em>Trust.</em></h1><p className="home-intro">TruthLens helps you detect fake news, AI-generated images, and deepfake videos — all in one powerful platform.</p><div className="home-motto"><span>PAUSE</span><b>·</b><span>CHECK</span><b>·</b><span>SHARE WISELY</span></div></div><HomeArt/><div className="home-orbit home-orbit-one"/><div className="home-orbit home-orbit-two"/></section>
    <div className="home-section-heading"><div><span className="home-section-kicker">TRUTHLENS TOOLS</span><h2>Choose what to verify</h2></div><p>Explore news, images, or video.</p></div>
    <div className="home-tool-grid">{tools.map(([icon,color,title,desc,path]) => <div className="home-tool-column" key={path}><article className="dark-card"><div className={"card-icon " + color}>{icon}</div><div className="card-title">{title}</div><div className="card-desc">{desc}</div></article><div className="stButton"><button className="primary-button" onClick={() => navigate(path)}>Go to {path === "/Fake_News" ? "News" : path.slice(1)} →</button></div></div>)}</div>
    <div className="home-section-heading home-how-heading"><div><span className="home-section-kicker">A SIMPLE ROUTINE</span><h2>How verification works</h2></div></div>
    <div className="home-steps">{steps.map(([number,title,copy,color,background,border]) => <div className="home-step" key={number}><div className="home-step-number" style={{color,background,borderColor:border}}>{number}</div><h4>{title}</h4><p>{copy}</p></div>)}</div>
    <div className="footer"><div style={{display:"flex",alignItems:"center",gap:8}}><Logo size={20}/><span style={{fontWeight:600,color:"#A09EB5"}}>TruthLens</span></div><div>A UCP BSAI Final Year Project</div><div>University of Central Punjab</div></div>
  </>;
}

function ReportResult({ result, input, reset }) {
  if (!result) return null;
  const report = ["TruthLens Fake News Analysis — Demo Report","","This is a simulated result, not a real fact-check or AI analysis.","URL content is not fetched.","","Verdict: " + result.label,"Confidence: " + result.confidence + "%","Analysis mode: Simulated demo","Input: " + input].join("\n");
  return <section className="result-card"><div className="result-top"><div><div className="result-subtitle">Simulated Analysis Result</div><div className={result.suspicious ? "badge-fake" : "badge-real"}>{result.suspicious ? "⚠️ Likely Fake" : "✅ Likely Real"} · {result.confidence}% confidence</div></div><div className="result-meta">Mode: <b>Mock demo (no model)</b><br/>Time: <b>1.8s</b></div></div><div className="result-score"><span>Confidence score</span><b>{result.confidence}%</b></div><div className="confidence-track"><i style={{width: result.confidence + "%"}}/></div>
    {result.suspicious && <div className="result-example"><h3>🔍 Example suspicious phrases (demo only)</h3><p>These are illustrative examples, not extracted from your input.</p><div>This is an example of <mark>fake news text</mark> that has been <mark>manipulated heavily</mark> to mislead people.</div></div>}
    <div className="result-actions"><a className="secondary-button" download="truthlens-demo-report.txt" href={"data:text/plain;charset=utf-8," + encodeURIComponent(report)}>📥 Download Evidence Report</a><button className="primary-button" onClick={reset}>🔄 Analyze Another</button></div>
  </section>;
}

function NewsPage({ setHistory }) {
  const [tab,setTab] = useState("text"), [text,setText] = useState(""), [url,setUrl] = useState("");
  const [result,setResult] = useState(null), [analyzed,setAnalyzed] = useState(""), [loading,setLoading] = useState(false);
  let validUrl = false; try { const parsed = new URL(url); validUrl = ["http:","https:"].includes(parsed.protocol) && parsed.hostname.includes("."); } catch {}
  const analyze = (value,kind) => { setLoading(true); window.setTimeout(() => { const output=verdictFor(value); setResult(output); setAnalyzed(value); setHistory(saveRecord({kind,subject:value.slice(0,90),label:output.suspicious?"Likely Fake":"Likely Real",confidence:output.confidence})); setLoading(false); },950); };
  const reset = () => { setResult(null); setAnalyzed(""); setText(""); setUrl(""); };
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  return <>
    <section className="news-hero"><div className="news-hero-copy"><div className="news-eyebrow"><span className="news-live-dot"/> TRUTHLENS DESK <span className="news-eyebrow-rule"/> MEDIA CHECK</div><h1 className="news-title">Read between<br/><em>the headlines.</em></h1><p className="news-subtitle">Bring a story into the light. Check its signals before you share it.</p><div className="news-meta"><span>TEXT &amp; LINK ANALYSIS</span><span className="news-meta-separator">✦</span><span>DEMO EDITION</span></div></div><Newspaper/></section>
    <div className="news-demo-note"><span className="news-note-icon">i</span><span><b>Demo edition</b> &nbsp; Results are simulated. Links are not opened or verified.</span></div>
    <div className="news-tabs"><button className={tab==="text"?"selected":""} onClick={() => setTab("text")}>▤ Article text</button><button className={tab==="url"?"selected":""} onClick={() => setTab("url")}>↗ Story link</button></div>
    <section className="news-input-panel">{tab==="text" ? <><label htmlFor="news-text">Paste news text here:</label><textarea id="news-text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type or paste the article content..."/><small>Word count: {words}{words>0&&words<5?" · Short text may offer limited context.":""}</small><button className="primary-button full" disabled={!text.trim()||loading} onClick={() => analyze(text.trim(),"News text")}>{loading?"Checking story…":"Analyze Text"}</button></> : <><label htmlFor="news-url">Enter news URL:</label><input id="news-url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com/news-article"/>{url&&!validUrl&&<small className="error-text">Enter a valid URL starting with http:// or https://</small>}<small>For this demo, the link is not opened or verified.</small><button className="primary-button full" disabled={!validUrl||loading} onClick={() => analyze(url,"News URL")}>{loading?"Checking link…":"Analyze URL"}</button></>}</section>
    <ReportResult result={result} input={analyzed} reset={reset}/>
  </>;
}

function MediaPage({ type,setHistory }) {
  const video = type==="Video", [file,setFile] = useState(null), [preview,setPreview] = useState(""), [result,setResult] = useState(null), [loading,setLoading] = useState(false), [dragging,setDragging] = useState(false), [uploadError,setUploadError] = useState("");
  useEffect(() => { if(!file){setPreview("");return;} const value=URL.createObjectURL(file);setPreview(value);return()=>URL.revokeObjectURL(value); },[file]);
  const accepts=video?".mp4,.mov,.avi,.mkv,.webm,video/*":".png,.jpg,.jpeg,.webp,image/*";
  const acceptFile=(candidate)=>{
    if(!candidate)return;
    const extension=candidate.name.toLowerCase().split(".").pop();
    const allowed=video?["mp4","mov","avi","mkv","webm"]:["png","jpg","jpeg","webp"];
    if(!allowed.includes(extension)){setUploadError("Choose a supported "+(video?"video":"image")+" file format.");return;}
    if(video&&candidate.size>200*1024*1024){setUploadError("This video is over the 200 MB upload limit.");return;}
    setUploadError("");setFile(candidate);setResult(null);
  };
  const analyze=()=>{if(!file)return;setLoading(true);window.setTimeout(()=>{const v=verdictFor(file.name+file.size);const label=video?(v.suspicious?"Possible deepfake signals":"No strong deepfake signals in demo"):(v.suspicious?"Possible AI-generated image":"No strong AI signals in demo");const next={label,confidence:v.confidence,file_name:file.name};setResult(next);setHistory(saveRecord({kind:type,subject:file.name,label,confidence:v.confidence}));setLoading(false);},950);};
  const report=[video?"TruthLens Video Check — Demo Report":"TruthLens Image Check — Demo Report","","This verdict is simulated and is not a production detection finding.",video?"Video frames were not analyzed.":"Image pixels were not analyzed.","","File: "+(result?.file_name||""),"Demo result: "+(result?.label||""),"Demo confidence: "+(result?.confidence||"")+"%"].join("\n");
  return <>
    <section className={"media-hero "+(video?"video-hero":"image-hero")}><div className="media-hero-copy"><div className="media-eyebrow"><span className="media-eyebrow-dot"/>{video?"MOTION AUTHENTICITY DESK":"VISUAL AUTHENTICITY DESK"}</div><h1>{video?<>Check the clip.<br/><em>Question the source.</em></>:<>Look closer<br/><em>at the image.</em></>}</h1><p>{video?"Upload a video to explore the deepfake check. Preview the clip, then run a clearly labeled demo analysis.":"Upload a picture to explore the visual authenticity check. Preview your file, then run a clearly labeled demo analysis."}</p><div className="media-tags">{(video?["MP4","MOV","AVI","WEBM"]:["PNG","JPG","JPEG","WEBP"]).map((name)=><span key={name}>{name}</span>)}</div></div><MediaArt video={video}/></section>
    <div className="media-demo-note"><span className="media-note-icon">i</span><span><b>Demo mode:</b> the verdict is simulated from the uploaded file&apos;s fingerprint. {video?"Video frames are not analyzed and no deepfake model is connected.":"No image detection model is connected."}</span></div>
    <section className="upload-panel"><label className="upload-label" htmlFor={video?"video-upload":"image-upload"}>{video?"Upload video file:":"Upload image file:"}</label><div className={"upload-drop"+(dragging?" is-dragging":"")} onDragOver={(e)=>{e.preventDefault();setDragging(true);}} onDragLeave={()=>setDragging(false)} onDrop={(e)=>{e.preventDefault();setDragging(false);acceptFile(e.dataTransfer.files?.[0]);}}><input id={video?"video-upload":"image-upload"} type="file" accept={accepts} onChange={(e)=>acceptFile(e.target.files?.[0])}/><label htmlFor={video?"video-upload":"image-upload"} className="upload-browse">Browse files</label><span className="upload-hint"><b>Drag and drop {video?"video":"image"} file here</b><small>{video?"MP4, MOV, AVI, MKV or WEBM · up to 200 MB":"PNG, JPG, JPEG or WEBP"}</small></span></div>{uploadError&&<small className="upload-error" role="alert">{uploadError}</small>}</section>
    {file&&<div className="media-preview-grid"><div><div className="media-panel-label">{video?"VIDEO PREVIEW":"IMAGE PREVIEW"}</div>{video?<video className="uploaded-preview" controls src={preview}/>:<img className="uploaded-preview" src={preview} alt="Selected upload preview"/>}</div><div><div className="media-panel-label">{video?"CLIP DETAILS":"FILE DETAILS"}</div><div className="media-file-card"><span className="media-file-icon">{video?"▶":"▧"}</span><div><b title={file.name}>{file.name}</b><small>{file.type||type} · {(file.size/(video?1024*1024:1024)).toFixed(1)} {video?"MB":"KB"}</small></div><span className="media-file-check">✓</span></div><p className="media-helper">Preview your file, then select <b>Run demo check</b> to see a sample result.</p><button className="primary-button full" onClick={analyze} disabled={loading}>{loading?"Preparing demo check…":"✦ Run demo check"}</button></div></div>}
    {result&&<section className={"media-result "+(result.label.startsWith("Possible")?"media-result-caution":"media-result-positive")}><div className="media-result-top"><div><div className="media-result-kicker">SIMULATED {type.toUpperCase()} RESULT</div><h2><span>{result.label.startsWith("Possible")?"◈":"✓"}</span> {result.label}</h2></div><div className="media-confidence"><b>{result.confidence}%</b><small>demo confidence</small></div></div><div className="media-meter"><i style={{width:result.confidence+"%"}}/></div><p>This is an illustrative demo verdict. It does not establish whether the content is authentic or manipulated.</p><a className="secondary-button report-download" download={"truthlens-"+type.toLowerCase()+"-demo-report.txt"} href={"data:text/plain;charset=utf-8,"+encodeURIComponent(report)}>↓ Download demo report</a></section>}
    <div className="media-page-foot">A result can guide a closer look, but it cannot prove where media came from.</div>
  </>;
}

function HistoryPage({ history }) {
  return <><div className="simple-history-heading"><span className="simple-history-logo">◷</span><h1>History</h1></div>{history.length===0?<div className="simple-history-empty">Your checks will appear here.</div>:[...history].reverse().map((item,i)=><article className="simple-history-row" key={item.created_at+i}><span className="simple-history-type-icon">{item.kind.startsWith("News")?"▤":item.kind==="Image"?"▧":"▶"}</span><div className="simple-history-content"><div className="simple-history-top"><b>{item.kind}</b><time>{item.created_at}</time></div><div className="simple-history-subject">{item.subject}</div><div className={"simple-history-result "+(item.label.includes("Fake")||item.label.includes("Possible")?"simple-verdict-caution":"simple-verdict-neutral")}>{item.label}<span>{item.confidence}%</span></div></div></article>)}</>;
}
function AboutPage() {
  const features=[["▤","about-icon-news","01 / NEWS","Check a story","Paste article text or enter a link. Links are not opened in the current demo."],["▧","about-icon-image","02 / IMAGE","Review an image","Preview an image and explore the AI-generated image check flow."],["▶","about-icon-video","03 / VIDEO","Inspect a clip","Preview a video and explore the deepfake check flow."]];
  return <><section className="utility-hero about-hero"><div><div className="utility-eyebrow">THE PROJECT</div><h1>See digital media<br/><em>more clearly.</em></h1><p>TruthLens brings news, image, and video checks into one simple workspace for thoughtful media literacy.</p></div><div className="about-hero-logo"><Logo size={142}/><span>TRUTHLENS<br/>MEDIA CHECK</span></div></section>
    <div className="about-intro-grid"><div><span className="about-section-kicker">ONE PLACE, THREE FORMATS</span><h2>Pause. Examine. Verify.</h2></div><p>From a claim in a headline to a clip in your feed, each format has a dedicated place to review its demo signals.</p></div>
    <div className="about-feature-grid">{features.map(([icon,color,label,title,copy])=><article className="about-feature" key={label}><div className={"about-feature-icon "+color}>{icon}</div><div className="about-feature-label">{label}</div><h3>{title}</h3><p>{copy}</p></article>)}</div>
    <div className="about-process"><div><span className="about-section-kicker">A SIMPLE WORKFLOW</span><h2>Three steps to a closer look</h2></div><div className="about-process-steps"><div><b>01</b><span>Add your content</span></div><i>→</i><div><b>02</b><span>Review the demo result</span></div><i>→</i><div><b>03</b><span>Verify with reliable sources</span></div></div></div>
    <section className="about-transparency"><div className="about-transparency-mark">i</div><div><span className="about-section-kicker">PROTOTYPE STATUS</span><h2>Results are simulated</h2><p>This prototype is not connected to a detection model. Demo verdicts cannot confirm whether content is true, authentic, or manipulated. Check important claims with reliable sources.</p></div></section>
    <div className="about-project-footer"><div><Logo size={31}/><b>TruthLens</b></div><span>A UCP BSAI Final Year Project</span><span>University of Central Punjab</span></div>
  </>;
}

export default function App() {
  const [path,setPath]=useState(window.location.pathname||"/"), [history,setHistory]=useState(readHistory), [direction,setDirection]=useState("next");
  const active=useMemo(()=>pageAt(path),[path]);
  const navigate=(nextPath)=>{
    if(nextPath===path)return;
    const oldIndex=PAGES.findIndex((item)=>item[1].toLowerCase()===path.toLowerCase());
    const newIndex=PAGES.findIndex((item)=>item[1].toLowerCase()===nextPath.toLowerCase());
    setDirection(newIndex<oldIndex?"previous":"next");window.history.pushState({},"",nextPath);setPath(nextPath);window.scrollTo({top:0,behavior:"instant"});
  };
  useEffect(()=>{
    const onPop=()=>{const next=window.location.pathname||"/";const oldIndex=PAGES.findIndex((item)=>item[1].toLowerCase()===path.toLowerCase());const newIndex=PAGES.findIndex((item)=>item[1].toLowerCase()===next.toLowerCase());setDirection(newIndex<oldIndex?"previous":"next");setPath(next);};
    window.addEventListener("popstate",onPop);return()=>window.removeEventListener("popstate",onPop);
  },[path]);
  const content=active==="Home"?<Home navigate={navigate}/>:active==="Fake News"?<NewsPage setHistory={setHistory}/>:active==="Image"||active==="Video"?<MediaPage type={active} setHistory={setHistory}/>:active==="History"?<HistoryPage history={history}/>:<AboutPage/>;
  return <div className="stApp vercel-app"><div className="vercel-background"/><main className="block-container"><Header active={active} navigate={navigate}/><div className={"route-content direction-"+direction} key={path}>{content}</div></main></div>;
}
