import { useState, useEffect, useCallback, useRef } from "react";

const C={bg:"#F9F6F1",bgW:"#FBF8F3",bgC:"#F5F0E8",bk:"#111111",ch:"#2C2C2C",red:"#E8001C",yl:"#C8A227",bl:"#1A3A5C",gr:"#888888",gl:"#D8D4CE",wh:"#FFFFFF"};

const useLS=(key,def)=>{
  const[v,sv]=useState(()=>{try{const s=localStorage.getItem(key);return s?JSON.parse(s):def;}catch{return def;}});
  const set=useCallback(fn=>{sv(prev=>{const n=typeof fn==="function"?fn(prev):fn;try{localStorage.setItem(key,JSON.stringify(n));}catch{}return n;});},[key]);
  return[v,set];
};
const readImg=(file,cb)=>{const r=new FileReader();r.onload=e=>cb(e.target.result);r.readAsDataURL(file);};

const DP=[
  {id:1,title:"Vettai — The Hunt",cat:"Tamil Cinema",price:349,sizes:["A4","A3","A2"],img:null,em:"🎬",tags:"action,tamil",feat:true,desc:"Iconic Tamil cinema masterpiece poster."},
  {id:2,title:"Retro Bombay Dreams",cat:"Retro Classics",price:299,sizes:["A4","A3"],img:null,em:"🌆",tags:"retro,vintage",feat:true,desc:"A vibrant retro-style Bombay cityscape."},
  {id:3,title:"Kadhal Kavithai",cat:"Love Stories",price:279,sizes:["A4","A3","A2"],img:null,em:"❤️",tags:"love,romance",feat:false,desc:"An emotional love story tribute."},
  {id:4,title:"Street Fighter Reloaded",cat:"Action Posters",price:329,sizes:["A4","A3"],img:null,em:"⚡",tags:"action",feat:true,desc:"High energy action poster design."},
  {id:5,title:"Raaga — Soul Strings",cat:"Music Posters",price:289,sizes:["A4","A3","A2"],img:null,em:"🎵",tags:"music",feat:false,desc:"A musical journey in visual form."},
  {id:6,title:"Attack on Titan Tribute",cat:"Anime Posters",price:359,sizes:["A4","A3"],img:null,em:"⚔️",tags:"anime",feat:true,desc:"Epic tribute to Attack on Titan."},
  {id:7,title:"Rise & Grind",cat:"Motivational",price:249,sizes:["A4","A3","A2"],img:null,em:"🔥",tags:"motivation",feat:false,desc:"Fuel your ambition every morning."},
  {id:8,title:"Abstract Noir",cat:"Artistic Collection",price:399,sizes:["A3","A2"],img:null,em:"🎨",tags:"art",feat:true,desc:"Dark moody abstract artistry."},
  {id:9,title:"Split Horizon",cat:"Split Posters",price:449,sizes:["A3","A2"],img:null,em:"◐",tags:"split",feat:true,desc:"Two worlds, one breathtaking frame."},
  {id:10,title:"Vikram — The Legend",cat:"Tamil Cinema",price:379,sizes:["A4","A3","A2"],img:null,em:"🦁",tags:"tamil",feat:false,desc:"Tribute to the iconic Vikram."},
];
const DC=[
  {name:"Tamil Cinema",img:null,em:"🎬"},{name:"Retro Classics",img:null,em:"📽️"},
  {name:"Love Stories",img:null,em:"❤️"},{name:"Action Posters",img:null,em:"⚡"},
  {name:"Music Posters",img:null,em:"🎵"},{name:"Anime Posters",img:null,em:"⚔️"},
  {name:"Motivational",img:null,em:"🔥"},{name:"Artistic Collection",img:null,em:"🎨"},
  {name:"Custom Posters",img:null,em:"✏️"},{name:"Split Posters",img:null,em:"◐"},
];
const DS={heroTitle:"YOUR WALL DESERVES CINEMA",heroSub:"Premium Cinematic Posters — Handcrafted for Those Who Feel Deeply",heroCTA:"Explore Collection",tpTitle:"Top Picks",tpIds:[1,2,6,8,9],bannerTxt:"FREE SHIPPING on orders above ₹999 | Use code CULT50 for 50% off!",bannerOn:true,offerTxt:"LIMITED OFFER: Buy 2 Get 1 FREE on all A4 posters this week!",offerOn:true,aEmail:"admin@thepostercult.com",aPass:"PostCult@2025",logoSrc:null,bank:{acc:"",ifsc:"",upi:""}};

const Logo=({src,h=54,inv=false})=>{
  if(src)return<img src={src} alt="The Poster Cult" style={{height:h,objectFit:"contain",maxWidth:"100%",filter:inv?"brightness(0) invert(1)":"none"}}/>;
  const col=inv?"#fff":"#111";
  return(<svg width={h*3.8} height={h} viewBox="0 0 380 100" fill="none"><polygon points="16,6 345,6 362,24 362,76 16,76" fill="none" stroke={col} strokeWidth="3.2"/><line x1="11" y1="12" x2="11" y2="70" stroke={col} strokeWidth="3.2"/><text x="24" y="26" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="11" fill={col} letterSpacing="1">THE</text><text x="18" y="62" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="34" fill={col} letterSpacing="-0.5" fontStyle="italic">POSTER CULT</text><circle cx="366" cy="70" r="6.5" fill="#E8001C"/><text x="24" y="90" fontFamily="Arial,sans-serif" fontSize="7.5" fill={col} letterSpacing="4.5">CINEMATIC POSTER BRAND</text></svg>);
};
const Grain=()=><div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:9000,backgroundImage:`url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E")`,opacity:0.4}}/>;

function ImgPicker({h=180,value,onChange,label}){
  const ref=useRef();
  return(<div onClick={()=>ref.current&&ref.current.click()} style={{height:h,border:"2px dashed #D8D4CE",background:"#fff",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",overflow:"hidden",transition:"border-color .2s"}} onMouseOver={e=>e.currentTarget.style.borderColor="#111"} onMouseOut={e=>e.currentTarget.style.borderColor="#D8D4CE"}>
    {value?<img src={value} alt="preview" style={{maxHeight:h-8,maxWidth:"100%",objectFit:"contain"}}/>:(<div style={{textAlign:"center",padding:16}}><div style={{fontSize:34,marginBottom:8}}>📷</div><div style={{fontFamily:"'Crimson Pro',serif",fontSize:13,color:"#888"}}>{label||"Click to upload"}</div></div>)}
    <input ref={ref} type="file" accept="image/*" style={{display:"none"}} onChange={e=>{const f=e.target.files[0];if(f)readImg(f,onChange);e.target.value="";}}/>
  </div>);
}

function PCard({p,i,onOpen,onWL,wl,onAdd}){
  const[hov,setHov]=useState(false);
  return(<div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} style={{cursor:"pointer"}}>
    <div style={{position:"relative",overflow:"hidden",background:C.bgC,aspectRatio:"3/4"}} onClick={onOpen}>
      <div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",transform:hov?"scale(1.06)":"scale(1)",transition:"transform .5s ease"}}>
        {p.img?<img src={p.img} alt={p.title} style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<span style={{fontSize:"clamp(36px,8vw,64px)"}}>{p.em||"🖼️"}</span>}
      </div>
      <div style={{position:"absolute",inset:0,background:"rgba(17,17,17,.65)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",opacity:hov?1:0,transition:"opacity .3s",gap:10}}>
        <button onClick={e=>{e.stopPropagation();onOpen();}} style={{padding:"9px 22px",background:"#fff",border:"none",color:"#111",fontFamily:"'Crimson Pro',serif",fontSize:11,letterSpacing:2,textTransform:"uppercase",cursor:"pointer"}}>View Details</button>
        <button onClick={e=>{e.stopPropagation();onAdd();}} style={{padding:"9px 22px",background:"#E8001C",border:"none",color:"#fff",fontFamily:"'Crimson Pro',serif",fontSize:11,letterSpacing:2,textTransform:"uppercase",cursor:"pointer"}}>Quick Add</button>
      </div>
      {p.feat&&<div style={{position:"absolute",top:10,left:10,background:"#E8001C",color:"#fff",padding:"3px 8px",fontFamily:"'Crimson Pro',serif",fontSize:9,letterSpacing:2,textTransform:"uppercase"}}>Featured</div>}
    </div>
    <div style={{padding:"12px 4px"}}>
      <div style={{fontFamily:"'Crimson Pro',serif",fontSize:10,letterSpacing:3,color:"#888",textTransform:"uppercase",marginBottom:3}}>{p.cat}</div>
      <div style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(12px,3vw,14px)",color:"#111",marginBottom:7,lineHeight:1.3}}>{p.title}</div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(14px,3.5vw,16px)",fontWeight:700}}>₹{p.price}</div>
        <button onClick={onWL} style={{background:"none",border:"none",fontSize:17,cursor:"pointer",color:wl?"#E8001C":"#888"}}>{wl?"♥":"♡"}</button>
      </div>
      <div style={{display:"flex",gap:4,marginTop:6,flexWrap:"wrap"}}>
        {(p.sizes||[]).map(s=><span key={s} style={{padding:"2px 7px",border:"1px solid #D8D4CE",fontFamily:"'Crimson Pro',serif",fontSize:9,letterSpacing:1}}>{s}</span>)}
      </div>
    </div>
  </div>);
}

export default function App(){
  const[page,setPage]=useLS("tpc_pg","loading");
  const[hist,setHist]=useState([]);
  const[selP,setSelP]=useLS("tpc_sp",null);
  const[selSz,setSelSz]=useState("A3");
  const[cart,setCart]=useLS("tpc_cart",[]);
  const[wlist,setWlist]=useLS("tpc_wl",[]);
  const[orders,setOrders]=useLS("tpc_orders",[]);
  const[posters,setPosters]=useLS("tpc_posters",DP);
  const[cats,setCats]=useLS("tpc_cats",DC);
  const[cfg,setCfg]=useLS("tpc_cfg",DS);
  const[reviews,setReviews]=useLS("tpc_reviews",{});
  const[users,setUsers]=useLS("tpc_users",[]);
  const[me,setMe]=useLS("tpc_me",null);
  const[isAdmin,setIsAdmin]=useLS("tpc_ia",false);
  const[pct,setPct]=useState(0);
  const[note,setNote]=useState(null);
  const[q,setQ]=useState("");
  const[fcat,setFcat]=useState("All");
  const[lF,setLF]=useState({email:"",pass:""});
  const[sF,setSF]=useState({name:"",email:"",pass:"",cp:""});
  const[aMode,setAMode]=useState("login");
  const[aErr,setAErr]=useState("");
  const[adF,setAdF]=useState({email:"",pass:""});
  const[adErr,setAdErr]=useState("");
  const[ckSt,setCkSt]=useState(1);
  const[ckF,setCkF]=useState({name:"",phone:"",email:"",addr:"",city:"",pin:"",state:""});
  const[ckE,setCkE]=useState({});
  const[pm,setPm]=useState("upi");
  const[upi,setUpi]=useState("");
  const[card,setCard]=useState({num:"",name:"",exp:"",cvv:""});
  const[pErr,setPErr]=useState("");
  const[pdone,setPdone]=useState(false);
  const[cImg,setCImg]=useState(null);
  const[cSz,setCSz]=useState("A3");
  const[cNote,setCNote]=useState("");
  const[rv,setRv]=useState({name:"",rating:5,text:""});
  const[mobMenu,setMobMenu]=useState(false);

  const toast=(msg,t="ok")=>{setNote({msg,t});setTimeout(()=>setNote(null),3000);};

  useEffect(()=>{
    if(page!=="loading")return;
    let p=0;
    const id=setInterval(()=>{p+=Math.random()*12+4;if(p>=100){p=100;clearInterval(id);setTimeout(()=>setPage("home"),600);}setPct(Math.min(p,100));},80);
    return()=>clearInterval(id);
  },[]);

  const go=(pg,data=null)=>{setHist(h=>[...h,page]);if(data)setSelP(data);if(pg==="poster"&&data)setSelSz(data.sizes?.[0]||"A4");setPage(pg);window.scrollTo(0,0);setMobMenu(false);};
  const back=()=>{if(hist.length>0){const h=[...hist];const l=h.pop();setHist(h);setPage(l);window.scrollTo(0,0);}else setPage("home");};

  const addCart=(p,sz)=>{setCart(prev=>{const ex=prev.find(i=>i.id===p.id&&i.sz===sz);if(ex)return prev.map(i=>i.id===p.id&&i.sz===sz?{...i,qty:i.qty+1}:i);return[...prev,{...p,sz,qty:1}];});toast(`"${p.title}" added to cart!`);};
  const rmCart=(id,sz)=>setCart(prev=>prev.filter(i=>!(i.id===id&&i.sz===sz)));
  const cTotal=cart.reduce((s,i)=>s+i.price*i.qty,0);
  const cCount=cart.reduce((s,i)=>s+i.qty,0);
  const togWL=(p)=>{const has=wlist.find(w=>w.id===p.id);if(has){setWlist(prev=>prev.filter(w=>w.id!==p.id));toast("Removed from wishlist");}else{setWlist(prev=>[...prev,p]);toast("Added to wishlist ❤️");}};
  const inWL=id=>wlist.some(w=>w.id===id);

  const doLogin=()=>{const u=users.find(u=>u.email===lF.email&&u.pass===lF.pass);if(!u){setAErr("Invalid email or password.");return;}setMe(u);setAErr("");toast(`Welcome back, ${u.name}!`);go("home");};
  const doSignup=()=>{
    if(!sF.name.trim()||!sF.email.trim()||!sF.pass){setAErr("All fields required.");return;}
    if(sF.pass!==sF.cp){setAErr("Passwords don't match.");return;}
    if(users.find(u=>u.email===sF.email)){setAErr("Email already registered.");return;}
    const u={id:Date.now(),name:sF.name,email:sF.email,pass:sF.pass};
    setUsers(prev=>[...prev,u]);setMe(u);setAErr("");toast(`Welcome, ${u.name}!`);go("home");
  };
  const doAdminLogin=()=>{if(adF.email===cfg.aEmail&&adF.pass===cfg.aPass){setIsAdmin(true);setAdErr("");go("admin");}else setAdErr("Invalid admin credentials.");};

  const valCk=()=>{const e={};if(!ckF.name.trim())e.name="Required";if(!/^\d{10}$/.test(ckF.phone))e.phone="Valid 10-digit number";if(!/\S+@\S+\.\S+/.test(ckF.email))e.email="Valid email";if(!ckF.addr.trim())e.addr="Required";if(!ckF.city.trim())e.city="Required";if(!/^\d{6}$/.test(ckF.pin))e.pin="Valid 6-digit PIN";if(!ckF.state.trim())e.state="Required";setCkE(e);return Object.keys(e).length===0;};
  const valPay=()=>{
    if(pm==="upi"&&(!upi.trim()||!upi.includes("@"))){setPErr("Enter a valid UPI ID e.g. name@gpay");return false;}
    if(pm==="card"){if(card.num.replace(/\s/g,"").length<16){setPErr("Enter valid 16-digit card number");return false;}if(!card.name.trim()){setPErr("Enter name on card");return false;}if(!card.exp.trim()){setPErr("Enter expiry MM/YY");return false;}if(card.cvv.length<3){setPErr("Enter valid CVV");return false;}}
    setPErr("");return true;
  };
  const placeOrder=()=>{
    if(!valPay())return;
    const o={id:`ORD-${String(orders.length+1).padStart(3,"0")}`,customer:ckF.name,email:ckF.email,phone:ckF.phone,addr:`${ckF.addr}, ${ckF.city} - ${ckF.pin}, ${ckF.state}`,items:cart.map(i=>({title:i.title,sz:i.sz,qty:i.qty,price:i.price})),total:cTotal+49,date:new Date().toISOString().slice(0,10),done:false};
    setOrders(prev=>[...prev,o]);setCart([]);setPdone(true);
  };

  const filtered=posters.filter(p=>{const cOk=fcat==="All"||p.cat===fcat;const qOk=!q||p.title.toLowerCase().includes(q.toLowerCase())||(p.tags||"").toLowerCase().includes(q.toLowerCase());return cOk&&qOk;});
  const topPicks=posters.filter(p=>(cfg.tpIds||[]).includes(p.id));

  const BB=(ex)=>({background:"#111",color:"#fff",border:"none",padding:"12px 24px",fontFamily:"'Crimson Pro',serif",fontSize:13,letterSpacing:2,textTransform:"uppercase",cursor:"pointer",...ex});
  const BO=(ex)=>({background:"transparent",color:"#111",border:"2px solid #111",padding:"10px 22px",fontFamily:"'Crimson Pro',serif",fontSize:13,letterSpacing:2,textTransform:"uppercase",cursor:"pointer",...ex});
  const BR=(ex)=>({background:"#E8001C",color:"#fff",border:"none",padding:"12px 24px",fontFamily:"'Crimson Pro',serif",fontSize:13,letterSpacing:2,textTransform:"uppercase",cursor:"pointer",...ex});
  const INP={width:"100%",padding:"11px 14px",border:"1px solid #D8D4CE",background:"#fff",fontFamily:"'Crimson Pro',serif",fontSize:14,outline:"none"};
  const LBL={display:"block",fontFamily:"'Crimson Pro',serif",fontSize:10,letterSpacing:3,textTransform:"uppercase",color:"#2C2C2C",marginBottom:6};
  const NB=(ex)=>({background:"none",border:"none",cursor:"pointer",fontFamily:"'Crimson Pro',serif",fontSize:12,letterSpacing:2,textTransform:"uppercase",color:"#2C2C2C",...ex});

  return(
    <div style={{fontFamily:"Georgia,serif",background:C.bg,minHeight:"100vh",color:C.bk,overflowX:"hidden"}}>
      <Grain/>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Crimson+Pro:ital,wght@0,300;0,400;0,600;1,400&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        html{font-size:16px;}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:#F5F0E8}::-webkit-scrollbar-thumb{background:#2C2C2C;border-radius:3px}
        @keyframes fadeUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
        @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
        @keyframes bscroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        @keyframes slin{from{opacity:0;transform:translateX(60px)}to{opacity:1;transform:translateX(0)}}
        @keyframes pLetterIn{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:translateY(0)}}
        input:focus,textarea:focus,select:focus{outline:none;border-color:#111!important}
        @media(max-width:600px){
          .mob-grid-2{grid-template-columns:1fr 1fr!important}
          .mob-grid-1{grid-template-columns:1fr!important}
          .mob-hide{display:none!important}
          .mob-full{width:100%!important}
          .mob-stack{flex-direction:column!important}
          .mob-p{padding:20px 16px!important}
          .mob-small{font-size:clamp(28px,8vw,48px)!important}
        }
      `}</style>

      {note&&<div style={{position:"fixed",top:76,right:18,zIndex:10001,background:note.t==="ok"?C.bk:C.red,color:C.wh,padding:"13px 20px",fontFamily:"'Crimson Pro',serif",fontSize:13,animation:"slin .3s ease",boxShadow:"0 8px 28px rgba(0,0,0,.22)",maxWidth:280,zIndex:10002}}>{note.msg}</div>}

      {/* LOADING — P letter animation as original */}
      {page==="loading"&&(
        <div style={{position:"fixed",inset:0,background:"#fff",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",zIndex:9999}}>
          <div style={{marginBottom:40,textAlign:"center"}}>
            {cfg.logoSrc?(
              <div style={{animation:"fadeUp .5s ease"}}>
                <div style={{animation:"pulse 1.5s ease infinite"}}><img src={cfg.logoSrc} alt="The Poster Cult" style={{height:90,objectFit:"contain",maxWidth:"80vw"}}/></div>
                <div style={{fontFamily:"'Crimson Pro',serif",fontSize:11,letterSpacing:6,color:"#888",textTransform:"uppercase",marginTop:14,opacity:pct>40?1:0,transition:"opacity .6s"}}>CINEMATIC POSTER BRAND</div>
              </div>
            ):(
              <div>
                <div style={{display:"flex",alignItems:"flex-end",justifyContent:"center",lineHeight:1}}>
                  <span style={{fontFamily:"'Arial Black',sans-serif",fontWeight:900,fontStyle:"italic",fontSize:"clamp(52px,15vw,80px)",color:"#111",animation:"pLetterIn .4s ease forwards"}}>P</span>
                  <span style={{fontFamily:"'Arial Black',sans-serif",fontWeight:900,fontStyle:"italic",fontSize:"clamp(52px,15vw,80px)",color:"#111",opacity:pct>30?1:0,transition:"opacity .5s ease"}}>OSTER</span>
                  <span style={{fontFamily:"'Arial Black',sans-serif",fontWeight:900,fontStyle:"italic",fontSize:"clamp(52px,15vw,80px)",color:"#111",opacity:pct>55?1:0,transition:"opacity .5s ease",marginLeft:8}}>CULT</span>
                  <span style={{fontFamily:"'Arial Black',sans-serif",fontWeight:900,fontSize:"clamp(52px,15vw,80px)",color:"#E8001C",opacity:pct>70?1:0,transition:"opacity .5s ease",display:"inline-block",animation:pct>70?"pulse 1s ease infinite":"none"}}>.</span>
                </div>
                <div style={{fontFamily:"'Crimson Pro',serif",fontSize:11,letterSpacing:6,color:"#888",textTransform:"uppercase",marginTop:10,opacity:pct>45?1:0,transition:"opacity .6s"}}>CINEMATIC POSTER BRAND</div>
              </div>
            )}
          </div>
          <div style={{width:"min(240px,70vw)",height:2,background:"#D8D4CE"}}><div style={{height:"100%",background:"#111",width:`${pct}%`,transition:"width .1s linear"}}/></div>
          <div style={{marginTop:14,fontFamily:"'Crimson Pro',serif",fontSize:11,letterSpacing:3,color:"#888"}}>{Math.round(pct)}%</div>
        </div>
      )}

      {/* NAVBAR — responsive 3-col grid, hamburger on mobile */}
      {page!=="loading"&&(
        <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:1000,background:"rgba(249,246,241,.97)",backdropFilter:"blur(14px)",borderBottom:"1px solid #D8D4CE",minHeight:68}}>
          {/* Desktop nav */}
          <div style={{display:"grid",gridTemplateColumns:"1fr auto 1fr",alignItems:"center",padding:"0 20px",height:68}} className="mob-hide-grid">
            <div style={{display:"flex",alignItems:"center",gap:10,overflow:"hidden"}}>
              {page!=="home"&&<button onClick={back} style={{background:"none",border:"none",cursor:"pointer",fontSize:18,color:"#2C2C2C",padding:"2px 6px",flexShrink:0}}>←</button>}
              <button onClick={()=>go("home")} style={NB()}>Home</button>
              <button onClick={()=>go("shop")} style={NB()}>Collections</button>
              <button onClick={()=>go("custom")} style={NB()}>Custom</button>
              <input value={q} onChange={e=>{setQ(e.target.value);if(page!=="shop")go("shop");}} placeholder="Search…" style={{width:110,padding:"5px 10px",border:"1px solid #D8D4CE",background:"#FBF8F3",fontSize:12,fontFamily:"'Crimson Pro',serif",outline:"none",flexShrink:0}}/>
            </div>
            <div style={{display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",padding:"0 12px"}} onClick={()=>go("home")}>
              <Logo src={cfg.logoSrc} h={52}/>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:12,justifyContent:"flex-end"}}>
              <button onClick={()=>go("wishlist")} style={NB({position:"relative"})}>♡{wlist.length>0&&<sup style={{color:"#E8001C",fontWeight:700,fontSize:9}}>{wlist.length}</sup>}</button>
              <button onClick={()=>go("cart")} style={NB({position:"relative"})}>🛒{cCount>0&&<sup style={{color:"#E8001C",fontWeight:700,fontSize:9}}>{cCount}</sup>}</button>
              {me?(<div style={{display:"flex",alignItems:"center",gap:8}}><span style={{fontFamily:"'Crimson Pro',serif",fontSize:12,color:"#2C2C2C"}}>Hi, {me.name.split(" ")[0]}</span><button onClick={()=>{setMe(null);toast("Logged out.");}} style={NB({fontSize:11,color:"#888"})}>Logout</button></div>):<button onClick={()=>go("auth")} style={NB()}>Login</button>}
            </div>
          </div>
          {/* Mobile nav */}
          <style>{`@media(min-width:601px){.mob-nav{display:none!important}}.mob-hide-grid{display:grid}@media(max-width:600px){.mob-hide-grid{display:none!important}}`}</style>
          <div className="mob-nav" style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 16px",height:68}}>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              {page!=="home"&&<button onClick={back} style={{background:"none",border:"none",cursor:"pointer",fontSize:20,color:"#2C2C2C",padding:"4px"}}>←</button>}
              <div onClick={()=>go("home")} style={{cursor:"pointer"}}><Logo src={cfg.logoSrc} h={36}/></div>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:14}}>
              <button onClick={()=>go("cart")} style={{background:"none",border:"none",cursor:"pointer",fontSize:20,position:"relative"}}>🛒{cCount>0&&<sup style={{color:"#E8001C",fontWeight:700,fontSize:9}}>{cCount}</sup>}</button>
              <button onClick={()=>setMobMenu(m=>!m)} style={{background:"none",border:"none",cursor:"pointer",fontSize:22,color:"#111",padding:"4px"}}>☰</button>
            </div>
          </div>
          {/* Mobile menu dropdown */}
          {mobMenu&&<div style={{background:"#fff",borderTop:"1px solid #D8D4CE",padding:"16px 20px",display:"flex",flexDirection:"column",gap:16}}>
            <input value={q} onChange={e=>{setQ(e.target.value);if(page!=="shop"){go("shop");}}} placeholder="Search posters…" style={{width:"100%",padding:"10px 14px",border:"1px solid #D8D4CE",fontFamily:"'Crimson Pro',serif",fontSize:14,outline:"none"}}/>
            {[{l:"Home",p:"home"},{l:"Collections",p:"shop"},{l:"Custom Poster",p:"custom"},{l:"Wishlist",p:"wishlist"},{l:"Cart",p:"cart"},{l:me?`Hi, ${me.name.split(" ")[0]}`:null,p:null},{l:me?"Logout":null,p:null},{l:me?null:"Login",p:"auth"}].filter(x=>x.l).map(x=>(
              x.p?<button key={x.l} onClick={()=>x.p==="logout"?null:go(x.p)} style={{background:"none",border:"none",cursor:"pointer",fontFamily:"'Crimson Pro',serif",fontSize:14,letterSpacing:2,textTransform:"uppercase",color:"#111",textAlign:"left",padding:"4px 0"}}>{x.l}</button>:
              <span key={x.l} style={{fontFamily:"'Crimson Pro',serif",fontSize:13,color:"#888"}}>{x.l}</span>
            ))}
            {me&&<button onClick={()=>{setMe(null);toast("Logged out.");setMobMenu(false);}} style={{background:"none",border:"none",cursor:"pointer",fontFamily:"'Crimson Pro',serif",fontSize:14,letterSpacing:2,textTransform:"uppercase",color:"#E8001C",textAlign:"left",padding:"4px 0"}}>Logout</button>}
          </div>}
        </nav>
      )}

      <div style={{paddingTop:page!=="loading"?68:0}}>

        {/* HOME */}
        {page==="home"&&(
          <div>
            {cfg.bannerOn&&<div style={{background:"#111",color:"#fff",overflow:"hidden",height:34,display:"flex",alignItems:"center"}}><div style={{whiteSpace:"nowrap",animation:"bscroll 22s linear infinite",display:"flex",gap:80}}>{[1,2].map(i=><span key={i} style={{fontFamily:"'Crimson Pro',serif",fontSize:13,letterSpacing:2,flexShrink:0}}>{cfg.bannerTxt}</span>)}</div></div>}
            <div style={{minHeight:"90vh",position:"relative",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",background:C.bgC}}>
              <div style={{position:"absolute",inset:0,display:"grid",gridTemplateColumns:"repeat(6,1fr)",gridTemplateRows:"repeat(3,1fr)",opacity:.05,pointerEvents:"none"}}>{Array.from({length:18}).map((_,i)=><div key={i} style={{background:["#111","#2C2C2C","#888"][i%3],margin:8}}/>)}</div>
              <div style={{textAlign:"center",zIndex:2,padding:"60px 20px",animation:"fadeUp .8s ease",width:"100%",maxWidth:800}}>
                <div style={{fontFamily:"'Crimson Pro',serif",fontSize:11,letterSpacing:6,color:"#888",textTransform:"uppercase",marginBottom:20}}>Est. 2024 — Chennai, India</div>
                <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(32px,8vw,88px)",fontWeight:900,lineHeight:1,color:"#111",textTransform:"uppercase",letterSpacing:-2,marginBottom:24}}>
                  {(cfg.heroTitle||"").split(" ").map((w,i)=><span key={i} style={{display:"block",color:i===2?"#E8001C":"#111"}}>{w}</span>)}
                </h1>
                <p style={{fontFamily:"'Crimson Pro',serif",fontSize:"clamp(14px,4vw,17px)",color:"#888",maxWidth:480,margin:"0 auto 36px",lineHeight:1.8,fontStyle:"italic"}}>{cfg.heroSub}</p>
                <div style={{display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap"}}>
                  <button onClick={()=>go("shop")} style={BB()}>{cfg.heroCTA}</button>
                  <button onClick={()=>go("custom")} style={BO()}>Custom Poster</button>
                </div>
              </div>
            </div>
            {cfg.offerOn&&<div style={{background:"#E8001C",color:"#fff",padding:"14px 20px",textAlign:"center",fontFamily:"'Crimson Pro',serif",fontSize:"clamp(12px,3.5vw,14px)",letterSpacing:2}}>🎁 {cfg.offerTxt}</div>}
            {/* TOP PICKS */}
            <div style={{padding:"clamp(40px,8vw,72px) clamp(16px,4vw,24px)",maxWidth:1280,margin:"0 auto"}}>
              <div style={{display:"flex",alignItems:"baseline",justifyContent:"space-between",marginBottom:40,flexWrap:"wrap",gap:12}}>
                <div><div style={{fontFamily:"'Crimson Pro',serif",fontSize:11,letterSpacing:5,color:"#E8001C",textTransform:"uppercase",marginBottom:6}}>Curated for You</div><h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(28px,6vw,40px)",fontWeight:700}}>{cfg.tpTitle}</h2></div>
                <button onClick={()=>go("shop")} style={NB()}>View All →</button>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(min(180px,42vw),1fr))",gap:"clamp(12px,3vw,22px)"}}>
                {topPicks.map((p,i)=><PCard key={p.id} p={p} i={i} onOpen={()=>go("poster",p)} onWL={()=>togWL(p)} wl={inWL(p.id)} onAdd={()=>addCart(p,p.sizes?.[0]||"A4")}/>)}
              </div>
            </div>
            {/* CATEGORIES */}
            <div style={{padding:"clamp(40px,8vw,60px) clamp(16px,4vw,24px)",background:C.bgC}}>
              <div style={{maxWidth:1280,margin:"0 auto"}}>
                <div style={{textAlign:"center",marginBottom:40}}><div style={{fontFamily:"'Crimson Pro',serif",fontSize:11,letterSpacing:5,color:"#E8001C",textTransform:"uppercase",marginBottom:8}}>Browse By Mood</div><h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(28px,6vw,40px)",fontWeight:700}}>Collections</h2></div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(min(140px,40vw),1fr))",gap:"clamp(10px,2.5vw,14px)"}}>
                  {cats.map(cat=>(
                    <div key={cat.name} onClick={()=>{setFcat(cat.name);go("shop");}} style={{cursor:"pointer",border:"1px solid #D8D4CE",background:"#fff",overflow:"hidden",transition:"border-color .2s"}} onMouseOver={e=>e.currentTarget.style.borderColor="#111"} onMouseOut={e=>e.currentTarget.style.borderColor="#D8D4CE"}>
                      <div style={{height:96,background:C.bgC,display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden"}}>
                        {cat.img?<img src={cat.img} alt={cat.name} style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<span style={{fontSize:"clamp(28px,8vw,40px)"}}>{cat.em||"🖼️"}</span>}
                      </div>
                      <div style={{padding:"8px 12px",fontFamily:"'Crimson Pro',serif",fontSize:"clamp(10px,2.5vw,12px)",letterSpacing:1,textTransform:"uppercase"}}>{cat.name}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* SPLIT POSTERS */}
            <div style={{padding:"clamp(40px,8vw,72px) clamp(16px,4vw,24px)",maxWidth:1280,margin:"0 auto"}}>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:"clamp(24px,5vw,44px)",alignItems:"center"}}>
                <div>
                  <div style={{fontFamily:"'Crimson Pro',serif",fontSize:11,letterSpacing:5,color:"#E8001C",textTransform:"uppercase",marginBottom:14}}>Exclusive Category</div>
                  <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(32px,7vw,46px)",fontWeight:900,lineHeight:1.1,marginBottom:20}}>Split<br/><em>Posters</em></h2>
                  <p style={{fontFamily:"'Crimson Pro',serif",fontSize:"clamp(14px,3.5vw,16px)",color:"#888",lineHeight:1.8,marginBottom:28}}>Two worlds. One frame. Our exclusive split poster format divides a single canvas into two complementary halves.</p>
                  <button onClick={()=>{setFcat("Split Posters");go("shop");}} style={BB()}>Explore Split Posters</button>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
                  {["#111","#E8001C","#2C2C2C","#1A3A5C"].map((col,i)=><div key={i} onClick={()=>{setFcat("Split Posters");go("shop");}} style={{height:"clamp(100px,20vw,160px)",background:col,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"clamp(20px,5vw,28px)",cursor:"pointer"}}>{["◑","◐","◒","◓"][i]}</div>)}
                </div>
              </div>
            </div>
            {/* CUSTOM CTA */}
            <div style={{padding:"clamp(40px,8vw,72px) clamp(16px,4vw,24px)",background:"#111",textAlign:"center"}}>
              <div style={{fontFamily:"'Crimson Pro',serif",fontSize:11,letterSpacing:5,color:"#E8001C",textTransform:"uppercase",marginBottom:14}}>Personalize It</div>
              <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(28px,7vw,48px)",fontWeight:900,color:"#fff",marginBottom:20}}>Create Your Own<br/><em style={{color:"#C8A227"}}>Cinematic Poster</em></h2>
              <p style={{fontFamily:"'Crimson Pro',serif",fontSize:"clamp(14px,3.5vw,16px)",color:"#D8D4CE",maxWidth:440,margin:"0 auto 36px",lineHeight:1.8}}>Upload your favorite image, choose your size, and we will turn it into a stunning premium poster.</p>
              <button onClick={()=>go("custom")} style={BR()}>Start Creating →</button>
            </div>
            {/* FOOTER */}
            <footer style={{background:"#2C2C2C",color:"#fff",padding:"44px clamp(16px,4vw,24px) 22px"}}>
              <div style={{maxWidth:1280,margin:"0 auto"}}>
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(min(190px,100%),1fr))",gap:28,marginBottom:36}}>
                  <div><Logo src={cfg.logoSrc} h={44} inv/><p style={{fontFamily:"'Crimson Pro',serif",fontSize:13,color:"#D8D4CE",marginTop:14,lineHeight:1.7}}>Premium cinematic posters for those who feel deeply.</p></div>
                  <div>
                    <h4 style={{fontFamily:"'Crimson Pro',serif",fontSize:10,letterSpacing:4,textTransform:"uppercase",color:"#C8A227",marginBottom:14}}>Quick Links</h4>
                    {[{l:"Home",p:"home"},{l:"Shop",p:"shop"},{l:"Custom Poster",p:"custom"},{l:"Wishlist",p:"wishlist"},{l:"Cart",p:"cart"}].map(x=><div key={x.l} onClick={()=>go(x.p)} style={{fontFamily:"'Crimson Pro',serif",fontSize:13,color:"#D8D4CE",marginBottom:7,cursor:"pointer"}}>{x.l}</div>)}
                  </div>
                  <div>
                    <h4 style={{fontFamily:"'Crimson Pro',serif",fontSize:10,letterSpacing:4,textTransform:"uppercase",color:"#C8A227",marginBottom:14}}>Help & Info</h4>
                    <div style={{fontFamily:"'Crimson Pro',serif",fontSize:13,color:"#D8D4CE",lineHeight:2}}><div>Shipping Policy</div><div>Refund Policy</div><div>Contact Us</div><div>📧 support@thepostercult.com</div></div>
                  </div>
                  <div>
                    <h4 style={{fontFamily:"'Crimson Pro',serif",fontSize:10,letterSpacing:4,textTransform:"uppercase",color:"#C8A227",marginBottom:14}}>Admin Access</h4>
                    <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:14}}>{["GPay","PhonePe","Paytm","Card"].map(m=><span key={m} style={{padding:"3px 8px",border:"1px solid #666",fontSize:10,fontFamily:"'Crimson Pro',serif",letterSpacing:1}}>{m}</span>)}</div>
                    <button onClick={()=>go("adminlogin")} style={{background:"none",border:"1px solid #555",cursor:"pointer",fontFamily:"'Crimson Pro',serif",fontSize:11,letterSpacing:2,color:"#aaa",textTransform:"uppercase",padding:"6px 14px",display:"block"}}>Admin Panel →</button>
                  </div>
                </div>
                <div style={{borderTop:"1px solid rgba(255,255,255,.1)",paddingTop:18,textAlign:"center",fontFamily:"'Crimson Pro',serif",fontSize:11,color:"#888",letterSpacing:1}}>© 2025 The Poster Cult. All rights reserved. | Only Online Payment | Damaged products eligible for full refund.</div>
              </div>
            </footer>
          </div>
        )}

        {/* SHOP */}
        {page==="shop"&&(
          <div style={{maxWidth:1280,margin:"0 auto",padding:"clamp(24px,5vw,36px) clamp(16px,4vw,20px)"}}>
            <div style={{marginBottom:28}}><h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(32px,7vw,48px)",fontWeight:900}}>The Collection</h1><div style={{fontFamily:"'Crimson Pro',serif",fontSize:13,color:"#888",marginTop:6}}>{filtered.length} posters</div></div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:28,overflowX:"auto",paddingBottom:4}}>
              {["All",...cats.map(c=>c.name)].map(cat=><button key={cat} onClick={()=>setFcat(cat)} style={{padding:"6px 14px",border:`1px solid ${fcat===cat?"#111":"#D8D4CE"}`,background:fcat===cat?"#111":"transparent",color:fcat===cat?"#fff":"#2C2C2C",fontFamily:"'Crimson Pro',serif",fontSize:11,letterSpacing:2,textTransform:"uppercase",whiteSpace:"nowrap",cursor:"pointer",flexShrink:0}}>{cat}</button>)}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(min(180px,42vw),1fr))",gap:"clamp(12px,3vw,22px)"}}>
              {filtered.map((p,i)=><PCard key={p.id} p={p} i={i} onOpen={()=>go("poster",p)} onWL={()=>togWL(p)} wl={inWL(p.id)} onAdd={()=>addCart(p,p.sizes?.[0]||"A4")}/>)}
            </div>
            {filtered.length===0&&<div style={{textAlign:"center",padding:"72px 0",fontFamily:"'Crimson Pro',serif",color:"#888",fontSize:18}}>No posters found.</div>}
          </div>
        )}

        {/* POSTER DETAIL */}
        {page==="poster"&&selP&&(
          <div style={{maxWidth:1100,margin:"0 auto",padding:"clamp(24px,5vw,40px) clamp(16px,4vw,20px)",animation:"fadeUp .5s ease"}}>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:"clamp(24px,5vw,56px)",alignItems:"start"}}>
              <div style={{position:"sticky",top:80}}>
                <div style={{background:C.bgC,aspectRatio:"3/4",display:"flex",alignItems:"center",justifyContent:"center",border:"1px solid #D8D4CE",overflow:"hidden"}}>
                  {selP.img?<img src={selP.img} alt={selP.title} style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<span style={{fontSize:"clamp(48px,12vw,96px)"}}>{selP.em||"🖼️"}</span>}
                </div>
              </div>
              <div>
                <div style={{fontFamily:"'Crimson Pro',serif",fontSize:11,letterSpacing:4,color:"#E8001C",textTransform:"uppercase",marginBottom:8}}>{selP.cat}</div>
                <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(24px,6vw,38px)",fontWeight:900,lineHeight:1.1,marginBottom:14}}>{selP.title}</h1>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(22px,5vw,30px)",color:"#2C2C2C",marginBottom:22}}>₹{selP.price}</div>
                <p style={{fontFamily:"'Crimson Pro',serif",fontSize:"clamp(14px,3.5vw,16px)",color:"#888",lineHeight:1.8,marginBottom:28}}>{selP.desc}</p>
                <div style={{marginBottom:28}}>
                  <div style={{fontFamily:"'Crimson Pro',serif",fontSize:11,letterSpacing:4,textTransform:"uppercase",color:"#2C2C2C",marginBottom:10}}>Select Size</div>
                  <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                    {(selP.sizes||["A4","A3"]).map(sz=><button key={sz} onClick={()=>setSelSz(sz)} style={{width:55,height:55,border:`2px solid ${selSz===sz?"#111":"#D8D4CE"}`,background:selSz===sz?"#111":"transparent",color:selSz===sz?"#fff":"#2C2C2C",fontFamily:"'Crimson Pro',serif",fontSize:14,cursor:"pointer"}}>{sz}</button>)}
                  </div>
                  <div style={{marginTop:6,fontFamily:"'Crimson Pro',serif",fontSize:11,color:"#888"}}>A4: 21×30cm | A3: 30×42cm | A2: 42×60cm</div>
                </div>
                <div style={{display:"flex",gap:10,marginBottom:20,flexWrap:"wrap"}}>
                  <button onClick={()=>addCart(selP,selSz)} style={BB({flex:1,minWidth:140})}>Add to Cart</button>
                  <button onClick={()=>togWL(selP)} style={{width:50,height:50,border:`2px solid ${inWL(selP.id)?"#E8001C":"#D8D4CE"}`,background:"transparent",fontSize:20,cursor:"pointer",color:inWL(selP.id)?"#E8001C":"#2C2C2C"}}>{inWL(selP.id)?"♥":"♡"}</button>
                </div>
                <div style={{padding:"14px 18px",background:C.bgC,border:"1px solid #D8D4CE",fontFamily:"'Crimson Pro',serif",fontSize:"clamp(12px,3vw,13px)",color:"#888",lineHeight:2}}>✓ Premium 300gsm matte art paper<br/>✓ UV-protected inks<br/>✓ Ships in protective tube packaging<br/>✓ 3–5 business days delivery<br/>✓ Damaged products eligible for full refund</div>
              </div>
            </div>
            {/* Reviews */}
            <div style={{marginTop:"clamp(40px,8vw,72px)",borderTop:"1px solid #D8D4CE",paddingTop:"clamp(32px,6vw,56px)"}}>
              <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(24px,6vw,34px)",marginBottom:36}}>Customer Reviews</h2>
              {(reviews[selP.id]||[]).length===0&&<p style={{fontFamily:"'Crimson Pro',serif",fontSize:16,color:"#888",fontStyle:"italic",marginBottom:36}}>Be the first to review!</p>}
              <div style={{display:"grid",gap:20,marginBottom:44}}>
                {(reviews[selP.id]||[]).map((r,i)=>(
                  <div key={i} style={{padding:"clamp(14px,3vw,22px)",border:"1px solid #D8D4CE",background:C.bgW}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:6,flexWrap:"wrap",gap:8}}><strong style={{fontFamily:"'Playfair Display',serif",fontSize:15}}>{r.name}</strong><span style={{color:"#C8A227"}}>{"★".repeat(r.rating)}{"☆".repeat(5-r.rating)}</span></div>
                    <p style={{fontFamily:"'Crimson Pro',serif",fontSize:15,color:"#2C2C2C",lineHeight:1.7}}>{r.text}</p>
                  </div>
                ))}
              </div>
              <div style={{background:C.bgC,padding:"clamp(16px,4vw,28px)",border:"1px solid #D8D4CE"}}>
                <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:22,marginBottom:20}}>Write a Review</h3>
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:14,marginBottom:14}}>
                  <input style={INP} value={rv.name} onChange={e=>setRv(p=>({...p,name:e.target.value}))} placeholder="Your Name"/>
                  <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}><span style={{fontFamily:"'Crimson Pro',serif",fontSize:12,letterSpacing:2,textTransform:"uppercase"}}>Rating:</span>{[1,2,3,4,5].map(n=><span key={n} onClick={()=>setRv(p=>({...p,rating:n}))} style={{fontSize:22,cursor:"pointer",color:n<=rv.rating?"#C8A227":"#D8D4CE"}}>★</span>)}</div>
                </div>
                <textarea style={{...INP,height:88,resize:"vertical",marginBottom:14}} value={rv.text} onChange={e=>setRv(p=>({...p,text:e.target.value}))} placeholder="Share your experience…"/>
                <button onClick={()=>{if(!rv.name.trim()||!rv.text.trim()){toast("Fill all fields","err");return;}setReviews(prev=>({...prev,[selP.id]:[...(prev[selP.id]||[]),{...rv}]}));setRv({name:"",rating:5,text:""});toast("Review submitted! Thank you.");}} style={BB()}>Submit Review</button>
              </div>
            </div>
          </div>
        )}

        {/* CUSTOM POSTER */}
        {page==="custom"&&(
          <div style={{maxWidth:760,margin:"0 auto",padding:"clamp(32px,6vw,56px) clamp(16px,4vw,20px)",animation:"fadeUp .5s ease"}}>
            <div style={{textAlign:"center",marginBottom:"clamp(32px,6vw,52px)"}}>
              <div style={{fontFamily:"'Crimson Pro',serif",fontSize:11,letterSpacing:5,color:"#E8001C",textTransform:"uppercase",marginBottom:14}}>Personalize</div>
              <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(28px,7vw,50px)",fontWeight:900,marginBottom:14}}>Custom Poster Studio</h1>
              <p style={{fontFamily:"'Crimson Pro',serif",fontSize:"clamp(14px,4vw,17px)",color:"#888",fontStyle:"italic"}}>Upload your image. We print it as a premium cinematic poster.</p>
            </div>
            <div style={{background:C.bgC,padding:"clamp(20px,4vw,36px)",border:"1px solid #D8D4CE"}}>
              <div style={{marginBottom:28}}>
                <div style={{fontFamily:"'Crimson Pro',serif",fontSize:11,letterSpacing:4,textTransform:"uppercase",color:"#2C2C2C",marginBottom:10}}>Upload Your Image</div>
                <ImgPicker h={190} value={cImg} onChange={setCImg} label="Click to upload your photo (JPG, PNG)"/>
              </div>
              <div style={{marginBottom:28}}>
                <div style={{fontFamily:"'Crimson Pro',serif",fontSize:11,letterSpacing:4,textTransform:"uppercase",color:"#2C2C2C",marginBottom:10}}>Choose Size</div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
                  {[{s:"A4",d:"21×30cm",p:399},{s:"A3",d:"30×42cm",p:549},{s:"A2",d:"42×60cm",p:749}].map(o=><button key={o.s} onClick={()=>setCSz(o.s)} style={{padding:"clamp(10px,2.5vw,14px) 8px",border:`2px solid ${cSz===o.s?"#111":"#D8D4CE"}`,background:cSz===o.s?"#111":"transparent",color:cSz===o.s?"#fff":"#2C2C2C",cursor:"pointer",fontFamily:"'Crimson Pro',serif",textAlign:"center"}}><div style={{fontSize:"clamp(14px,4vw,18px)",fontWeight:700,marginBottom:2}}>{o.s}</div><div style={{fontSize:11}}>{o.d}</div><div style={{fontSize:13,marginTop:4}}>₹{o.p}</div></button>)}
                </div>
              </div>
              <div style={{marginBottom:28}}>
                <div style={{fontFamily:"'Crimson Pro',serif",fontSize:11,letterSpacing:4,textTransform:"uppercase",color:"#2C2C2C",marginBottom:10}}>Special Instructions (Optional)</div>
                <textarea style={{...INP,height:72,resize:"vertical"}} value={cNote} onChange={e=>setCNote(e.target.value)} placeholder="Color adjustments, text overlay…"/>
              </div>
              <button onClick={()=>{if(!cImg){toast("Please upload an image first","err");return;}const price=cSz==="A4"?399:cSz==="A3"?549:749;addCart({id:`CUST-${Date.now()}`,title:`Custom Poster (${cSz})`,cat:"Custom Posters",price,sizes:[cSz],img:cImg,em:"🖼️",desc:cNote||"Custom poster"},cSz);go("cart");}} style={BB({width:"100%"})}>Add to Cart — ₹{cSz==="A4"?399:cSz==="A3"?549:749}</button>
            </div>
          </div>
        )}

        {/* WISHLIST */}
        {page==="wishlist"&&(
          <div style={{maxWidth:1100,margin:"0 auto",padding:"clamp(32px,6vw,56px) clamp(16px,4vw,20px)",animation:"fadeUp .5s ease"}}>
            <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(28px,7vw,46px)",marginBottom:36}}>My Wishlist ♡</h1>
            {wlist.length===0?(<div style={{textAlign:"center",padding:"72px 0"}}><div style={{fontSize:60,marginBottom:20}}>♡</div><p style={{fontFamily:"'Crimson Pro',serif",fontSize:18,color:"#888"}}>Your wishlist is empty.</p><button onClick={()=>go("shop")} style={BB({marginTop:22})}>Browse Posters</button></div>):(
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(min(180px,42vw),1fr))",gap:"clamp(12px,3vw,22px)"}}>
                {wlist.map(p=>(
                  <div key={p.id} style={{border:"1px solid #D8D4CE",background:"#fff"}}>
                    <div style={{background:C.bgC,height:185,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",overflow:"hidden"}} onClick={()=>go("poster",p)}>
                      {p.img?<img src={p.img} alt={p.title} style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<span style={{fontSize:60}}>{p.em||"🖼️"}</span>}
                    </div>
                    <div style={{padding:14}}>
                      <div style={{fontFamily:"'Playfair Display',serif",fontSize:14,marginBottom:4}}>{p.title}</div>
                      <div style={{fontFamily:"'Crimson Pro',serif",fontSize:13,color:"#2C2C2C",marginBottom:10}}>₹{p.price}</div>
                      <div style={{display:"flex",gap:8}}>
                        <button onClick={()=>{addCart(p,p.sizes?.[0]||"A4");setWlist(prev=>prev.filter(w=>w.id!==p.id));}} style={BB({flex:1,padding:"7px 0",fontSize:11})}>Move to Cart</button>
                        <button onClick={()=>togWL(p)} style={{width:34,border:"1px solid #E8001C",background:"transparent",color:"#E8001C",cursor:"pointer",fontSize:16}}>×</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* CART */}
        {page==="cart"&&(
          <div style={{maxWidth:860,margin:"0 auto",padding:"clamp(32px,6vw,56px) clamp(16px,4vw,20px)",animation:"fadeUp .5s ease"}}>
            <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(28px,7vw,46px)",marginBottom:36}}>Shopping Cart 🛒</h1>
            {cart.length===0?(<div style={{textAlign:"center",padding:"72px 0"}}><div style={{fontSize:60,marginBottom:20}}>🛒</div><p style={{fontFamily:"'Crimson Pro',serif",fontSize:18,color:"#888"}}>Your cart is empty.</p><button onClick={()=>go("shop")} style={BB({marginTop:22})}>Continue Shopping</button></div>):(
              <div>
                {cart.map(item=>(
                  <div key={`${item.id}-${item.sz}`} style={{display:"flex",gap:"clamp(10px,3vw,16px)",padding:"clamp(12px,3vw,18px) 0",borderBottom:"1px solid #D8D4CE",alignItems:"center"}}>
                    <div style={{width:"clamp(50px,12vw,70px)",height:"clamp(50px,12vw,70px)",background:C.bgC,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,overflow:"hidden"}}>
                      {item.img?<img src={item.img} alt={item.title} style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<span style={{fontSize:"clamp(20px,6vw,30px)"}}>{item.em||"🖼️"}</span>}
                    </div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(12px,3.5vw,15px)",marginBottom:3,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{item.title}</div>
                      <div style={{fontFamily:"'Crimson Pro',serif",fontSize:"clamp(10px,3vw,12px)",color:"#888"}}>Size: {item.sz} | Qty: {item.qty}</div>
                    </div>
                    <div style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(14px,4vw,17px)",marginRight:"clamp(6px,2vw,12px)",flexShrink:0}}>₹{item.price*item.qty}</div>
                    <div style={{display:"flex",gap:6,flexShrink:0}}>
                      <button onClick={()=>{setWlist(prev=>inWL(item.id)?prev:[...prev,item]);rmCart(item.id,item.sz);toast("Moved to wishlist ❤️");}} style={{padding:"5px 8px",border:"1px solid #D8D4CE",background:"transparent",cursor:"pointer",fontFamily:"'Crimson Pro',serif",fontSize:11}}>♡</button>
                      <button onClick={()=>rmCart(item.id,item.sz)} style={{padding:"5px 8px",border:"1px solid #E8001C",background:"transparent",color:"#E8001C",cursor:"pointer",fontFamily:"'Crimson Pro',serif",fontSize:11}}>✕</button>
                    </div>
                  </div>
                ))}
                <div style={{marginTop:28,padding:"clamp(16px,4vw,22px)",background:C.bgC,border:"1px solid #D8D4CE"}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:6,fontFamily:"'Crimson Pro',serif",fontSize:15}}><span>Subtotal</span><span>₹{cTotal}</span></div>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:14,fontFamily:"'Crimson Pro',serif",fontSize:15,color:"#888"}}><span>Shipping</span><span>₹49</span></div>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:20,fontFamily:"'Playfair Display',serif",fontSize:"clamp(16px,4vw,20px)",fontWeight:700,borderTop:"1px solid #D8D4CE",paddingTop:14}}><span>Total</span><span>₹{cTotal+49}</span></div>
                  {!me?(<div><div style={{padding:"13px 16px",background:"#fff5f5",border:"1px solid #E8001C",fontFamily:"'Crimson Pro',serif",fontSize:13,color:"#E8001C",marginBottom:14,textAlign:"center"}}>⚠️ Please login to place an order</div><button onClick={()=>go("auth")} style={BR({width:"100%"})}>Login / Create Account</button></div>):(
                    <button onClick={()=>{setCkSt(1);setPdone(false);setCkF({name:me.name,phone:"",email:me.email,addr:"",city:"",pin:"",state:""});go("checkout");}} style={BB({width:"100%"})}>Proceed to Checkout →</button>
                  )}
                  <div style={{marginTop:10,textAlign:"center",fontFamily:"'Crimson Pro',serif",fontSize:11,color:"#888"}}>🔒 Only Online Payment | Damaged products eligible for full refund</div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* AUTH */}
        {page==="auth"&&(
          <div style={{maxWidth:420,margin:"0 auto",padding:"clamp(40px,8vw,72px) clamp(16px,4vw,20px)",animation:"fadeUp .5s ease"}}>
            <div style={{textAlign:"center",marginBottom:28}}><Logo src={cfg.logoSrc} h={52}/></div>
            <div style={{display:"flex",borderBottom:"2px solid #D8D4CE"}}>
              {["login","signup"].map(m=><button key={m} onClick={()=>{setAMode(m);setAErr("");}} style={{flex:1,padding:"10px 0",background:"transparent",border:"none",borderBottom:`2px solid ${aMode===m?"#111":"transparent"}`,marginBottom:-2,fontFamily:"'Crimson Pro',serif",fontSize:13,letterSpacing:2,textTransform:"uppercase",cursor:"pointer",color:aMode===m?"#111":"#888"}}>{m==="login"?"Sign In":"Create Account"}</button>)}
            </div>
            <div style={{background:C.bgC,padding:"clamp(16px,4vw,28px)",border:"1px solid #D8D4CE"}}>
              {aMode==="login"?(
                <div style={{display:"flex",flexDirection:"column",gap:14}}>
                  <div><label style={LBL}>Email</label><input style={INP} type="email" value={lF.email} onChange={e=>setLF(p=>({...p,email:e.target.value}))} placeholder="you@email.com"/></div>
                  <div><label style={LBL}>Password</label><input style={INP} type="password" value={lF.pass} onChange={e=>setLF(p=>({...p,pass:e.target.value}))} placeholder="••••••••" onKeyDown={e=>e.key==="Enter"&&doLogin()}/></div>
                  {aErr&&<div style={{color:"#E8001C",fontFamily:"'Crimson Pro',serif",fontSize:13}}>{aErr}</div>}
                  <button onClick={doLogin} style={BB({marginTop:4})}>Sign In</button>
                  <div style={{textAlign:"center",fontFamily:"'Crimson Pro',serif",fontSize:13,color:"#888",cursor:"pointer"}} onClick={()=>{setAMode("signup");setAErr("");}}>New here? Create account →</div>
                </div>
              ):(
                <div style={{display:"flex",flexDirection:"column",gap:14}}>
                  <div><label style={LBL}>Full Name</label><input style={INP} type="text" value={sF.name} onChange={e=>setSF(p=>({...p,name:e.target.value}))} placeholder="Arun Kumar"/></div>
                  <div><label style={LBL}>Email</label><input style={INP} type="email" value={sF.email} onChange={e=>setSF(p=>({...p,email:e.target.value}))} placeholder="you@email.com"/></div>
                  <div><label style={LBL}>Password</label><input style={INP} type="password" value={sF.pass} onChange={e=>setSF(p=>({...p,pass:e.target.value}))} placeholder="Min 6 characters"/></div>
                  <div><label style={LBL}>Confirm Password</label><input style={INP} type="password" value={sF.cp} onChange={e=>setSF(p=>({...p,cp:e.target.value}))} placeholder="••••••••" onKeyDown={e=>e.key==="Enter"&&doSignup()}/></div>
                  {aErr&&<div style={{color:"#E8001C",fontFamily:"'Crimson Pro',serif",fontSize:13}}>{aErr}</div>}
                  <button onClick={doSignup} style={BB({marginTop:4})}>Create Account</button>
                  <div style={{textAlign:"center",fontFamily:"'Crimson Pro',serif",fontSize:13,color:"#888",cursor:"pointer"}} onClick={()=>{setAMode("login");setAErr("");}}>Already registered? Sign in →</div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* CHECKOUT */}
        {page==="checkout"&&!pdone&&(
          <div style={{maxWidth:680,margin:"0 auto",padding:"clamp(32px,6vw,56px) clamp(16px,4vw,20px)",animation:"fadeUp .5s ease"}}>
            <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(28px,7vw,46px)",marginBottom:10}}>Checkout</h1>
            <div style={{display:"flex",alignItems:"center",marginBottom:40,flexWrap:"wrap",gap:12}}>
              {["Delivery Details","Payment"].map((s,i)=>(
                <div key={s} style={{display:"flex",alignItems:"center"}}>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <div style={{width:26,height:26,borderRadius:"50%",background:ckSt>i?"#111":i+1===ckSt?"#E8001C":"#D8D4CE",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontFamily:"'Crimson Pro',serif"}}>{i+1}</div>
                    <span style={{fontFamily:"'Crimson Pro',serif",fontSize:12,letterSpacing:2,textTransform:"uppercase",color:ckSt===i+1?"#111":"#888"}}>{s}</span>
                  </div>
                  {i<1&&<div style={{width:30,height:1,background:"#D8D4CE",margin:"0 10px"}}/>}
                </div>
              ))}
            </div>
            {ckSt===1&&(
              <div style={{background:C.bgC,padding:"clamp(16px,4vw,28px)",border:"1px solid #D8D4CE"}}>
                <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(20px,5vw,26px)",marginBottom:20}}>Delivery Details</h2>
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:14}}>
                  {[{k:"name",l:"Full Name",t:"text",ph:"Arun Kumar"},{k:"phone",l:"Phone Number",t:"tel",ph:"9876543210"},{k:"email",l:"Email Address",t:"email",ph:"you@email.com"},{k:"pin",l:"PIN Code",t:"text",ph:"600040"},{k:"city",l:"City",t:"text",ph:"Chennai"},{k:"state",l:"State",t:"text",ph:"Tamil Nadu"}].map(f=>(
                    <div key={f.k}>
                      <label style={LBL}>{f.l}</label>
                      <input style={{...INP,borderColor:ckE[f.k]?"#E8001C":"#D8D4CE"}} type={f.t} value={ckF[f.k]} onChange={e=>setCkF(p=>({...p,[f.k]:e.target.value}))} placeholder={f.ph}/>
                      {ckE[f.k]&&<span style={{color:"#E8001C",fontSize:11,fontFamily:"'Crimson Pro',serif"}}>{ckE[f.k]}</span>}
                    </div>
                  ))}
                  <div style={{gridColumn:"1/-1"}}>
                    <label style={LBL}>Full Address</label>
                    <textarea style={{...INP,height:64,resize:"vertical",borderColor:ckE.addr?"#E8001C":"#D8D4CE"}} value={ckF.addr} onChange={e=>setCkF(p=>({...p,addr:e.target.value}))} placeholder="Flat/House No, Street, Area"/>
                    {ckE.addr&&<span style={{color:"#E8001C",fontSize:11,fontFamily:"'Crimson Pro',serif"}}>{ckE.addr}</span>}
                  </div>
                </div>
                <button onClick={()=>{if(valCk())setCkSt(2);}} style={BB({width:"100%",marginTop:22})}>Continue to Payment →</button>
              </div>
            )}
            {ckSt===2&&(
              <div style={{background:C.bgC,padding:"clamp(16px,4vw,28px)",border:"1px solid #D8D4CE"}}>
                <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(20px,5vw,26px)",marginBottom:6}}>Payment</h2>
                <div style={{fontFamily:"'Crimson Pro',serif",fontSize:12,color:"#888",marginBottom:20}}>🔒 Secure — Only online payment. Damaged products get full refund.</div>
                <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:20}}>
                  {[{id:"upi",l:"UPI / GPay / PhonePe"},{id:"card",l:"Debit / Credit Card"},{id:"netbanking",l:"Net Banking"}].map(m=><div key={m.id} onClick={()=>{setPm(m.id);setPErr("");}} style={{flex:"1 0 140px",padding:"12px 14px",border:`2px solid ${pm===m.id?"#111":"#D8D4CE"}`,background:pm===m.id?"#111":"transparent",color:pm===m.id?"#fff":"#2C2C2C",cursor:"pointer",fontFamily:"'Crimson Pro',serif",fontSize:"clamp(11px,3vw,13px)"}}>{m.l}</div>)}
                </div>
                {pm==="upi"&&(
                  <div style={{marginBottom:20}}>
                    <div style={{display:"flex",gap:8,marginBottom:12,flexWrap:"wrap"}}>
                      {[{a:"🟢 GPay",v:"yourname@gpay"},{a:"🟣 PhonePe",v:"yourname@ybl"},{a:"🔵 Paytm",v:"yourname@paytm"},{a:"🏦 BHIM",v:"yourname@upi"}].map(app=><div key={app.a} onClick={()=>setUpi(app.v)} style={{padding:"8px 14px",border:`1px solid ${upi===app.v?"#111":"#D8D4CE"}`,background:upi===app.v?"#111":"#fff",color:upi===app.v?"#fff":"#2C2C2C",cursor:"pointer",fontFamily:"'Crimson Pro',serif",fontSize:"clamp(11px,3vw,12px)"}}>{app.a}</div>)}
                    </div>
                    <label style={LBL}>UPI ID (Required)</label>
                    <input style={INP} value={upi} onChange={e=>setUpi(e.target.value)} placeholder="Enter UPI ID e.g. name@gpay"/>
                  </div>
                )}
                {pm==="card"&&(
                  <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:12,marginBottom:20}}>
                    <div style={{gridColumn:"1/-1"}}><label style={LBL}>Card Number</label><input style={INP} value={card.num} onChange={e=>setCard(p=>({...p,num:e.target.value.replace(/\D/g,"").slice(0,16)}))} placeholder="16-digit card number"/></div>
                    <div><label style={LBL}>Name on Card</label><input style={INP} value={card.name} onChange={e=>setCard(p=>({...p,name:e.target.value}))} placeholder="Arun Kumar"/></div>
                    <div style={{display:"flex",gap:8}}>
                      <div style={{flex:1}}><label style={LBL}>Expiry MM/YY</label><input style={INP} value={card.exp} onChange={e=>setCard(p=>({...p,exp:e.target.value}))} placeholder="MM/YY"/></div>
                      <div style={{width:80}}><label style={LBL}>CVV</label><input style={INP} type="password" value={card.cvv} onChange={e=>setCard(p=>({...p,cvv:e.target.value.replace(/\D/g,"").slice(0,3)}))} placeholder="CVV"/></div>
                    </div>
                  </div>
                )}
                {pm==="netbanking"&&(
                  <div style={{marginBottom:20,display:"flex",gap:10,flexWrap:"wrap"}}>
                    {["SBI","HDFC","ICICI","Axis","Kotak","PNB"].map(b=><div key={b} style={{padding:"9px 16px",border:"1px solid #D8D4CE",background:"#fff",cursor:"pointer",fontFamily:"'Crimson Pro',serif",fontSize:12}}>{b}</div>)}
                  </div>
                )}
                {pErr&&<div style={{color:"#E8001C",fontFamily:"'Crimson Pro',serif",fontSize:13,marginBottom:14,padding:"10px 14px",background:"#fff0f2",border:"1px solid #E8001C"}}>{pErr}</div>}
                <div style={{padding:14,background:"#fff",border:"1px solid #D8D4CE",marginBottom:18}}>
                  <div style={{fontFamily:"'Crimson Pro',serif",fontSize:11,letterSpacing:3,textTransform:"uppercase",color:"#888",marginBottom:8}}>Order Summary</div>
                  {cart.map(i=><div key={`${i.id}-${i.sz}`} style={{display:"flex",justifyContent:"space-between",fontFamily:"'Crimson Pro',serif",fontSize:13,marginBottom:3}}><span>{i.title} ({i.sz}) ×{i.qty}</span><span>₹{i.price*i.qty}</span></div>)}
                  <div style={{display:"flex",justifyContent:"space-between",fontFamily:"'Crimson Pro',serif",fontSize:13,color:"#888",borderTop:"1px solid #D8D4CE",marginTop:6,paddingTop:6}}><span>Shipping</span><span>₹49</span></div>
                  <div style={{display:"flex",justifyContent:"space-between",fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,marginTop:6}}><span>Total</span><span>₹{cTotal+49}</span></div>
                </div>
                <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                  <button onClick={()=>setCkSt(1)} style={BO({padding:"11px 18px",fontSize:12})}>← Back</button>
                  <button onClick={placeOrder} style={BR({flex:1,minWidth:160})}>Pay ₹{cTotal+49} Now →</button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ORDER SUCCESS */}
        {page==="checkout"&&pdone&&(
          <div style={{maxWidth:560,margin:"0 auto",padding:"clamp(48px,10vw,90px) clamp(16px,4vw,20px)",textAlign:"center",animation:"fadeUp .5s ease"}}>
            <div style={{fontSize:72,marginBottom:20}}>✅</div>
            <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(28px,7vw,46px)",marginBottom:14}}>Order Placed!</h1>
            <p style={{fontFamily:"'Crimson Pro',serif",fontSize:"clamp(14px,4vw,17px)",color:"#888",lineHeight:1.8,marginBottom:28}}>Thank you, <strong>{ckF.name}</strong>! Confirmation sent to <strong>{ckF.email}</strong>.</p>
            <div style={{background:C.bgC,padding:"clamp(14px,4vw,22px)",border:"1px solid #D8D4CE",marginBottom:28,fontFamily:"'Crimson Pro',serif",fontSize:13,color:"#888",lineHeight:2,textAlign:"left"}}>
              <div><strong style={{color:"#111"}}>Order ID:</strong> {orders.length>0?orders[orders.length-1]?.id:"—"}</div>
              <div><strong style={{color:"#111"}}>Delivery:</strong> {ckF.addr}, {ckF.city}</div>
              <div><strong style={{color:"#111"}}>Expected:</strong> 3–5 Business Days</div>
              <div style={{marginTop:8,fontStyle:"italic"}}>Damaged products eligible for full refund.</div>
            </div>
            <button onClick={()=>{setPdone(false);go("home");}} style={BB()}>Continue Shopping</button>
          </div>
        )}

        {/* ADMIN LOGIN */}
        {page==="adminlogin"&&(
          <div style={{maxWidth:400,margin:"0 auto",padding:"clamp(40px,8vw,72px) clamp(16px,4vw,20px)",animation:"fadeUp .5s ease"}}>
            <div style={{textAlign:"center",marginBottom:32}}><Logo src={cfg.logoSrc} h={52}/><h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(22px,5vw,30px)",marginTop:22,marginBottom:6}}>Admin Access</h2><div style={{fontFamily:"'Crimson Pro',serif",fontSize:12,color:"#888"}}>Restricted — Authorized Personnel Only</div></div>
            <div style={{background:C.bgC,padding:"clamp(16px,4vw,28px)",border:"1px solid #D8D4CE"}}>
              <div style={{display:"flex",flexDirection:"column",gap:14}}>
                <div><label style={LBL}>Admin Email</label><input style={INP} type="email" value={adF.email} onChange={e=>setAdF(p=>({...p,email:e.target.value}))} placeholder="Enter admin email"/></div>
                <div><label style={LBL}>Password</label><input style={INP} type="password" value={adF.pass} onChange={e=>setAdF(p=>({...p,pass:e.target.value}))} placeholder="Enter admin password" onKeyDown={e=>e.key==="Enter"&&doAdminLogin()}/></div>
                {adErr&&<div style={{color:"#E8001C",fontFamily:"'Crimson Pro',serif",fontSize:13}}>{adErr}</div>}
                <button onClick={doAdminLogin} style={BB({marginTop:4})}>Sign In to Dashboard</button>
              </div>
            </div>
          </div>
        )}

        {page==="admin"&&isAdmin&&<AdminPanel posters={posters} setPosters={setPosters} cats={cats} setCats={setCats} orders={orders} setOrders={setOrders} cfg={cfg} setCfg={setCfg} onLogout={()=>{setIsAdmin(false);go("home");}} toast={toast}/>}
        {page==="admin"&&!isAdmin&&<div style={{padding:80,textAlign:"center"}}><button onClick={()=>go("adminlogin")} style={BB()}>Please Login First</button></div>}

      </div>
    </div>
  );
}


function AdminPanel({posters,setPosters,cats,setCats,orders,setOrders,cfg,setCfg,onLogout,toast}){
  const[tab,setTab]=useState("dashboard");
  const BLANK_P={title:"",cat:cats[0]?.name||"Tamil Cinema",price:299,sizes:["A4","A3"],img:null,em:"🖼️",tags:"",feat:false,desc:""};
  const BLANK_C={name:"",em:"🖼️",img:null};
  const[ep,setEp]=useState(null);
  const[pf,setPf]=useState(BLANK_P);
  const[ec,setEc]=useState(null);
  const[cf,setCf]=useState(BLANK_C);
  const[newE,setNewE]=useState(cfg.aEmail||"");
  const[newP,setNewP]=useState("");

  useEffect(()=>{setNewE(cfg.aEmail||"");},[cfg.aEmail]);

  const getPV=k=>ep?ep[k]:pf[k];
  const setPV=(k,v)=>ep?setEp(p=>({...p,[k]:v})):setPf(p=>({...p,[k]:v}));
  const getCV=k=>ec?ec[k]:cf[k];
  const setCV=(k,v)=>ec?setEc(p=>({...p,[k]:v})):setCf(p=>({...p,[k]:v}));

  const savePoster=()=>{
    const src=ep||pf;
    if(!src.title.trim()){toast("Enter a poster title","err");return;}
    const tags=typeof src.tags==="string"?src.tags.split(",").map(t=>t.trim()).filter(Boolean):src.tags||[];
    const cleaned={...src,tags};
    if(ep){setPosters(prev=>prev.map(p=>p.id===ep.id?cleaned:p));setEp(null);}
    else{setPosters(prev=>[...prev,{...cleaned,id:Date.now()}]);setPf({...BLANK_P,cat:cats[0]?.name||"Tamil Cinema"});}
    toast("Saved successfully ✅");
  };
  const saveCat=()=>{
    if(ec){setCats(prev=>prev.map(c=>c.name===ec.name?ec:c));setEc(null);}
    else{if(!cf.name.trim()){toast("Enter a category name","err");return;}setCats(prev=>[...prev,{...cf}]);setCf({...BLANK_C});}
    toast("Saved successfully ✅");
  };

  const pend=orders.filter(o=>!o.done);
  const comp=orders.filter(o=>o.done);
  const rev=orders.reduce((s,o)=>s+o.total,0);
  const tabs=[{id:"dashboard",l:"📊 Dashboard"},{id:"posters",l:"🖼️ Posters"},{id:"orders",l:"📦 Orders"},{id:"categories",l:"🏷️ Categories"},{id:"homepage",l:"🏠 Homepage"},{id:"settings",l:"⚙️ Settings"}];
  const INP={width:"100%",padding:"11px 14px",border:"1px solid #D8D4CE",background:"#fff",fontFamily:"'Crimson Pro',serif",fontSize:14,outline:"none"};
  const LBL={display:"block",fontFamily:"'Crimson Pro',serif",fontSize:10,letterSpacing:3,textTransform:"uppercase",color:"#2C2C2C",marginBottom:6};
  const BB={background:"#111",color:"#fff",border:"none",padding:"12px 24px",fontFamily:"'Crimson Pro',serif",fontSize:13,letterSpacing:2,textTransform:"uppercase",cursor:"pointer"};
  const BO={background:"transparent",color:"#111",border:"2px solid #111",padding:"10px 20px",fontFamily:"'Crimson Pro',serif",fontSize:12,letterSpacing:2,textTransform:"uppercase",cursor:"pointer"};

  return(
    <div style={{display:"flex",minHeight:"calc(100vh - 68px)",flexDirection:"row"}}>
      <style>{`@media(max-width:600px){.adm-sidebar{width:100%!important;position:static!important;height:auto!important;flex-direction:row!important;overflow-x:auto!important;padding:8px 4px!important}.adm-sidebar-item{padding:10px 12px!important;font-size:11px!important;white-space:nowrap!important;border-left:none!important;border-bottom:3px solid transparent!important}.adm-sidebar-active{border-left:none!important;border-bottom:3px solid #E8001C!important}.adm-main{padding:20px 16px!important}}`}</style>
      <div className="adm-sidebar" style={{width:210,background:"#111",flexShrink:0,position:"sticky",top:68,height:"calc(100vh - 68px)",overflowY:"auto",display:"flex",flexDirection:"column"}}>
        <div style={{padding:"20px 18px 16px",borderBottom:"1px solid rgba(255,255,255,.12)",flexShrink:0}}>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:13,color:"#fff",fontWeight:700}}>THE POSTER CULT</div>
          <div style={{fontFamily:"'Crimson Pro',serif",fontSize:9,letterSpacing:3,color:"#888",textTransform:"uppercase",marginTop:3}}>Admin Panel</div>
        </div>
        <div style={{flex:1,paddingTop:8,overflowY:"auto"}}>
          {tabs.map(t=>(
            <div key={t.id} onClick={()=>setTab(t.id)} className={`adm-sidebar-item${tab===t.id?" adm-sidebar-active":""}`}
              style={{padding:"13px 18px",cursor:"pointer",fontFamily:"'Crimson Pro',serif",fontSize:13,color:tab===t.id?"#fff":"#aaa",background:tab===t.id?"rgba(232,0,28,.2)":"transparent",borderLeft:tab===t.id?"3px solid #E8001C":"3px solid transparent",transition:"all .2s",userSelect:"none"}}>
              {t.l}
            </div>
          ))}
        </div>
        <div onClick={onLogout} style={{padding:"14px 18px",cursor:"pointer",fontFamily:"'Crimson Pro',serif",fontSize:12,color:"#E8001C",borderTop:"1px solid rgba(255,255,255,.1)",flexShrink:0}}>← Logout</div>
      </div>

      <div className="adm-main" style={{flex:1,padding:"28px 32px",background:"#FBF8F3",overflowY:"auto",minWidth:0}}>

        {tab==="dashboard"&&(
          <div>
            <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:34,marginBottom:28}}>Dashboard</h2>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))",gap:16,marginBottom:32}}>
              {[{l:"Posters",v:posters.length,ic:"🖼️",c:"#111"},{l:"Total Orders",v:orders.length,ic:"📦",c:"#1A3A5C"},{l:"Pending",v:pend.length,ic:"⏳",c:"#E8001C"},{l:"Completed",v:comp.length,ic:"✅",c:"#2C7A2C"},{l:"Revenue",v:`₹${rev.toLocaleString()}`,ic:"💰",c:"#C8A227"}].map(s=>(
                <div key={s.l} style={{background:"#fff",padding:18,border:"1px solid #D8D4CE",borderTop:`3px solid ${s.c}`}}>
                  <div style={{fontSize:24,marginBottom:6}}>{s.ic}</div>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:24,fontWeight:700,color:s.c}}>{s.v}</div>
                  <div style={{fontFamily:"'Crimson Pro',serif",fontSize:10,letterSpacing:2,textTransform:"uppercase",color:"#888",marginTop:3}}>{s.l}</div>
                </div>
              ))}
            </div>
            <div style={{background:"#fff",padding:22,border:"1px solid #D8D4CE"}}>
              <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:20,marginBottom:14}}>Recent Orders</h3>
              {orders.length===0&&<p style={{fontFamily:"'Crimson Pro',serif",fontSize:14,color:"#888"}}>No orders yet.</p>}
              {[...orders].reverse().slice(0,5).map(o=>(
                <div key={o.id} style={{display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom:"1px solid #F5F0E8",fontFamily:"'Crimson Pro',serif",fontSize:13,flexWrap:"wrap",gap:4}}>
                  <span><strong>{o.id}</strong> — {o.customer}</span>
                  <span style={{color:o.done?"#2C7A2C":"#E8001C"}}>₹{o.total} | {o.done?"✅":"⏳ Pending"}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab==="posters"&&(
          <div>
            <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:34,marginBottom:28}}>Manage Posters</h2>
            <div style={{background:"#fff",padding:24,border:"1px solid #D8D4CE",marginBottom:28}}>
              <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:20,marginBottom:18}}>{ep?"✏️ Edit Poster":"➕ Add New Poster"}</h3>
              <div style={{marginBottom:16}}>
                <label style={LBL}>Poster Image</label>
                <ImgPicker h={140} value={getPV("img")} onChange={src=>setPV("img",src)} label="Click to upload poster image"/>
                {getPV("img")&&<button onClick={()=>setPV("img",null)} style={{marginTop:6,padding:"4px 12px",border:"1px solid #E8001C",background:"transparent",color:"#E8001C",cursor:"pointer",fontFamily:"'Crimson Pro',serif",fontSize:11}}>Remove Image</button>}
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:14}}>
                <div><label style={LBL}>Title</label><input style={INP} value={getPV("title")} onChange={e=>setPV("title",e.target.value)} placeholder="Poster title"/></div>
                <div><label style={LBL}>Price (₹)</label><input style={INP} type="number" value={getPV("price")} onChange={e=>setPV("price",Number(e.target.value))} placeholder="299"/></div>
                <div><label style={LBL}>Emoji (fallback icon)</label><input style={INP} value={getPV("em")} onChange={e=>setPV("em",e.target.value)} placeholder="🖼️"/></div>
                <div><label style={LBL}>Tags (comma separated)</label><input style={INP} value={getPV("tags")} onChange={e=>setPV("tags",e.target.value)} placeholder="action, tamil, retro"/></div>
                <div>
                  <label style={LBL}>Category</label>
                  <select value={getPV("cat")} onChange={e=>setPV("cat",e.target.value)} style={{...INP}}>
                    {cats.map(c=><option key={c.name} value={c.name}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label style={LBL}>Sizes Available</label>
                  <div style={{display:"flex",gap:12,paddingTop:8,flexWrap:"wrap"}}>
                    {["A4","A3","A2"].map(sz=>{const curr=getPV("sizes")||[];const chk=curr.includes(sz);return<label key={sz} style={{display:"flex",alignItems:"center",gap:5,cursor:"pointer",fontFamily:"'Crimson Pro',serif",fontSize:14}}><input type="checkbox" checked={chk} onChange={()=>setPV("sizes",chk?curr.filter(x=>x!==sz):[...curr,sz])}/>{sz}</label>;})}
                  </div>
                </div>
                <div style={{gridColumn:"1/-1"}}><label style={LBL}>Description</label><textarea style={{...INP,height:60,resize:"vertical"}} value={getPV("desc")} onChange={e=>setPV("desc",e.target.value)} placeholder="Poster description…"/></div>
                <label style={{display:"flex",alignItems:"center",gap:6,cursor:"pointer",fontFamily:"'Crimson Pro',serif",fontSize:14}}><input type="checkbox" checked={!!getPV("feat")} onChange={e=>setPV("feat",e.target.checked)}/>Feature on Homepage</label>
              </div>
              <div style={{display:"flex",gap:10,marginTop:18,flexWrap:"wrap"}}>
                <button onClick={savePoster} style={BB}>{ep?"Save Changes":"Add Poster"}</button>
                {ep&&<button onClick={()=>setEp(null)} style={BO}>Cancel</button>}
              </div>
            </div>
            <div style={{background:"#fff",border:"1px solid #D8D4CE"}}>
              <div style={{padding:"12px 20px",borderBottom:"1px solid #F5F0E8",fontFamily:"'Crimson Pro',serif",fontSize:11,letterSpacing:3,textTransform:"uppercase",color:"#888"}}>{posters.length} Posters Total</div>
              {posters.map(p=>(
                <div key={p.id} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 20px",borderBottom:"1px solid #F5F0E8",flexWrap:"wrap"}}>
                  <div style={{width:46,height:46,background:"#F5F0E8",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",flexShrink:0}}>
                    {p.img?<img src={p.img} alt={p.title} style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<span style={{fontSize:22}}>{p.em||"🖼️"}</span>}
                  </div>
                  <div style={{flex:1,minWidth:120}}>
                    <div style={{fontFamily:"'Playfair Display',serif",fontSize:14}}>{p.title}</div>
                    <div style={{fontFamily:"'Crimson Pro',serif",fontSize:11,color:"#888"}}>{p.cat} | ₹{p.price} | {(p.sizes||[]).join(", ")}</div>
                  </div>
                  {p.feat&&<span style={{padding:"2px 8px",background:"#E8001C",color:"#fff",fontFamily:"'Crimson Pro',serif",fontSize:9,letterSpacing:2}}>FEAT</span>}
                  <div style={{display:"flex",gap:6}}>
                    <button onClick={()=>{const tags=Array.isArray(p.tags)?p.tags.join(","):p.tags||"";setEp({...p,tags});window.scrollTo(0,0);}} style={{padding:"5px 12px",border:"1px solid #D8D4CE",background:"transparent",cursor:"pointer",fontFamily:"'Crimson Pro',serif",fontSize:11}}>Edit</button>
                    <button onClick={()=>{setPosters(prev=>prev.filter(x=>x.id!==p.id));toast("Poster deleted");}} style={{padding:"5px 12px",border:"1px solid #E8001C",background:"transparent",color:"#E8001C",cursor:"pointer",fontFamily:"'Crimson Pro',serif",fontSize:11}}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab==="orders"&&(
          <div>
            <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:34,marginBottom:28}}>Orders</h2>
            <div style={{display:"flex",gap:10,marginBottom:22,flexWrap:"wrap"}}>
              <div style={{padding:"8px 18px",background:"#111",color:"#fff",fontFamily:"'Crimson Pro',serif",fontSize:12,letterSpacing:2}}>⏳ Pending ({pend.length})</div>
              <div style={{padding:"8px 18px",background:"#2C7A2C",color:"#fff",fontFamily:"'Crimson Pro',serif",fontSize:12,letterSpacing:2}}>✅ Completed ({comp.length})</div>
            </div>
            {orders.length===0&&<p style={{fontFamily:"'Crimson Pro',serif",fontSize:16,color:"#888"}}>No orders yet.</p>}
            <div style={{display:"grid",gap:14}}>
              {[...orders].reverse().map(o=>(
                <div key={o.id} style={{background:"#fff",border:`1px solid ${o.done?"#2C7A2C":"#D8D4CE"}`,padding:22}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"start",marginBottom:10,flexWrap:"wrap",gap:10}}>
                    <div>
                      <div style={{fontFamily:"'Playfair Display',serif",fontSize:17,marginBottom:3}}>{o.id} — {o.customer}</div>
                      <div style={{fontFamily:"'Crimson Pro',serif",fontSize:12,color:"#888"}}>{o.email} | {o.phone}</div>
                      <div style={{fontFamily:"'Crimson Pro',serif",fontSize:12,color:"#888"}}>{o.addr}</div>
                      <div style={{fontFamily:"'Crimson Pro',serif",fontSize:11,color:"#888",marginTop:3}}>Date: {o.date}</div>
                    </div>
                    <div style={{textAlign:"right"}}>
                      <div style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700}}>₹{o.total}</div>
                      <div style={{color:o.done?"#2C7A2C":"#E8001C",fontFamily:"'Crimson Pro',serif",fontSize:12,marginTop:3}}>{o.done?"✅ Completed":"⏳ Pending"}</div>
                    </div>
                  </div>
                  <div style={{marginBottom:12}}>
                    {(o.items||[]).map((item,i)=><div key={i} style={{fontFamily:"'Crimson Pro',serif",fontSize:12,color:"#2C2C2C",padding:"3px 0",borderBottom:"1px solid #F5F0E8"}}>{item.title} — {item.sz} × {item.qty} = ₹{item.price*item.qty}</div>)}
                  </div>
                  {!o.done&&<button onClick={()=>{setOrders(prev=>prev.map(x=>x.id===o.id?{...x,done:true}:x));toast(`Order ${o.id} completed! ✅`);}} style={BB}>✓ Mark as Completed</button>}
                </div>
              ))}
            </div>
          </div>
        )}

        {tab==="categories"&&(
          <div>
            <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:34,marginBottom:28}}>Manage Categories</h2>
            <div style={{background:"#fff",padding:24,border:"1px solid #D8D4CE",marginBottom:24}}>
              <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:20,marginBottom:18}}>{ec?"✏️ Edit Category":"➕ Add Category"}</h3>
              <div style={{marginBottom:16}}>
                <label style={LBL}>Category Image</label>
                <ImgPicker h={110} value={getCV("img")} onChange={src=>setCV("img",src)} label="Click to upload category image"/>
                {getCV("img")&&<button onClick={()=>setCV("img",null)} style={{marginTop:6,padding:"4px 12px",border:"1px solid #E8001C",background:"transparent",color:"#E8001C",cursor:"pointer",fontFamily:"'Crimson Pro',serif",fontSize:11}}>Remove Image</button>}
              </div>
              <div style={{display:"flex",gap:12,marginBottom:16,flexWrap:"wrap"}}>
                <div style={{flex:1,minWidth:180}}><label style={LBL}>Category Name</label><input style={INP} value={getCV("name")} onChange={e=>setCV("name",e.target.value)} placeholder="e.g. Tamil Cinema"/></div>
                <div style={{width:80}}><label style={LBL}>Emoji</label><input style={{...INP,textAlign:"center",fontSize:18}} value={getCV("em")} onChange={e=>setCV("em",e.target.value)}/></div>
              </div>
              <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                <button onClick={saveCat} style={BB}>{ec?"Save Changes":"Add Category"}</button>
                {ec&&<button onClick={()=>setEc(null)} style={BO}>Cancel</button>}
              </div>
            </div>
            <div style={{background:"#fff",border:"1px solid #D8D4CE"}}>
              {cats.map(cat=>(
                <div key={cat.name} style={{display:"flex",alignItems:"center",gap:12,padding:"11px 20px",borderBottom:"1px solid #F5F0E8",flexWrap:"wrap"}}>
                  <div style={{width:44,height:44,background:"#F5F0E8",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",flexShrink:0}}>
                    {cat.img?<img src={cat.img} alt={cat.name} style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<span style={{fontSize:22}}>{cat.em||"🖼️"}</span>}
                  </div>
                  <div style={{flex:1}}><div style={{fontFamily:"'Crimson Pro',serif",fontSize:14}}>{cat.name}</div><div style={{fontFamily:"'Crimson Pro',serif",fontSize:11,color:"#888"}}>{posters.filter(p=>p.cat===cat.name).length} posters</div></div>
                  <div style={{display:"flex",gap:6}}>
                    <button onClick={()=>{setEc({...cat});window.scrollTo(0,0);}} style={{padding:"5px 12px",border:"1px solid #D8D4CE",background:"transparent",cursor:"pointer",fontFamily:"'Crimson Pro',serif",fontSize:11}}>Edit</button>
                    <button onClick={()=>{setCats(prev=>prev.filter(c=>c.name!==cat.name));toast("Category deleted");}} style={{padding:"5px 12px",border:"1px solid #E8001C",background:"transparent",color:"#E8001C",cursor:"pointer",fontFamily:"'Crimson Pro',serif",fontSize:11}}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab==="homepage"&&(
          <div>
            <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:34,marginBottom:28}}>Homepage Settings</h2>
            <div style={{background:"#fff",padding:24,border:"1px solid #D8D4CE",marginBottom:20}}>
              <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:20,marginBottom:14}}>Logo Upload</h3>
              <p style={{fontFamily:"'Crimson Pro',serif",fontSize:13,color:"#888",marginBottom:14}}>Upload your logo PNG. Shows in navbar, footer, loading screen and auth pages.</p>
              <ImgPicker h={96} value={cfg.logoSrc} onChange={src=>setCfg(p=>({...p,logoSrc:src}))} label="Click to upload your logo (PNG recommended)"/>
              {cfg.logoSrc&&<button onClick={()=>setCfg(p=>({...p,logoSrc:null}))} style={{marginTop:10,padding:"6px 16px",border:"1px solid #E8001C",background:"transparent",color:"#E8001C",cursor:"pointer",fontFamily:"'Crimson Pro',serif",fontSize:11}}>Remove (use default SVG)</button>}
            </div>
            <div style={{background:"#fff",padding:24,border:"1px solid #D8D4CE",marginBottom:20}}>
              <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:20,marginBottom:18}}>Hero Section</h3>
              {[{k:"heroTitle",l:"Hero Title"},{k:"heroSub",l:"Hero Subtitle"},{k:"heroCTA",l:"CTA Button Text"}].map(f=>(
                <div key={f.k} style={{marginBottom:14}}><label style={LBL}>{f.l}</label><input value={cfg[f.k]||""} onChange={e=>setCfg(p=>({...p,[f.k]:e.target.value}))} style={{...INP}}/></div>
              ))}
            </div>
            <div style={{background:"#fff",padding:24,border:"1px solid #D8D4CE",marginBottom:20}}>
              <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:20,marginBottom:18}}>Banners & Offers</h3>
              <div style={{marginBottom:16}}>
                <label style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer",marginBottom:6,fontFamily:"'Crimson Pro',serif",fontSize:14}}><input type="checkbox" checked={!!cfg.bannerOn} onChange={e=>setCfg(p=>({...p,bannerOn:e.target.checked}))}/>Show Top Scrolling Banner</label>
                <input value={cfg.bannerTxt||""} onChange={e=>setCfg(p=>({...p,bannerTxt:e.target.value}))} style={{...INP}}/>
              </div>
              <div>
                <label style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer",marginBottom:6,fontFamily:"'Crimson Pro',serif",fontSize:14}}><input type="checkbox" checked={!!cfg.offerOn} onChange={e=>setCfg(p=>({...p,offerOn:e.target.checked}))}/>Show Offer Banner</label>
                <input value={cfg.offerTxt||""} onChange={e=>setCfg(p=>({...p,offerTxt:e.target.value}))} style={{...INP}}/>
              </div>
            </div>
            <div style={{background:"#fff",padding:24,border:"1px solid #D8D4CE",marginBottom:20}}>
              <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:20,marginBottom:14}}>Top Picks — Select Posters</h3>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))",gap:8}}>
                {posters.map(p=>{const sel=(cfg.tpIds||[]).includes(p.id);return(
                  <label key={p.id} style={{display:"flex",alignItems:"center",gap:6,cursor:"pointer",padding:"7px 10px",border:`1px solid ${sel?"#111":"#D8D4CE"}`,background:sel?"#111":"transparent",color:sel?"#fff":"#111",fontFamily:"'Crimson Pro',serif",fontSize:12}}>
                    <input type="checkbox" style={{display:"none"}} checked={sel} onChange={e=>setCfg(prev=>({...prev,tpIds:e.target.checked?[...(prev.tpIds||[]),p.id]:(prev.tpIds||[]).filter(id=>id!==p.id)}))}/>{p.em} {p.title.slice(0,14)}…
                  </label>
                );})}
              </div>
            </div>
            <button onClick={()=>toast("Homepage settings saved! ✅")} style={BB}>Save All Settings</button>
          </div>
        )}

        {tab==="settings"&&(
          <div>
            <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:34,marginBottom:28}}>Settings</h2>
            <div style={{background:"#fff",padding:24,border:"1px solid #D8D4CE",marginBottom:20}}>
              <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:20,marginBottom:18}}>Change Admin Credentials</h3>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:14,marginBottom:14}}>
                <div><label style={LBL}>Admin Email</label><input style={INP} type="email" value={newE} onChange={e=>setNewE(e.target.value)} placeholder="admin@thepostercult.com"/></div>
                <div><label style={LBL}>New Password (blank = keep current)</label><input style={INP} type="password" value={newP} onChange={e=>setNewP(e.target.value)} placeholder="Min 8 characters"/></div>
              </div>
              <div style={{fontFamily:"'Crimson Pro',serif",fontSize:12,color:"#888",marginBottom:14}}>Current email: <strong>{cfg.aEmail}</strong></div>
              <button onClick={()=>{if(!newE.includes("@")){toast("Enter valid admin email","err");return;}const u={aEmail:newE};if(newP){if(newP.length<8){toast("Password must be 8+ characters","err");return;}u.aPass=newP;}setCfg(p=>({...p,...u}));setNewP("");toast("Admin credentials updated! ✅");}} style={BB}>Update Credentials</button>
            </div>
            <div style={{background:"#fff",padding:24,border:"1px solid #D8D4CE",marginBottom:20}}>
              <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:20,marginBottom:8}}>Payment & Bank Details</h3>
              <div style={{fontFamily:"'Crimson Pro',serif",fontSize:13,color:"#888",marginBottom:16,lineHeight:1.8}}>Customer payments are credited to these accounts.</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:14}}>
                {[{k:"acc",l:"Bank Account Number",ph:"1234567890"},{k:"ifsc",l:"IFSC Code",ph:"SBIN0001234"},{k:"upi",l:"UPI ID / GPay Number",ph:"yourname@gpay"}].map(f=>(
                  <div key={f.k}><label style={LBL}>{f.l}</label><input style={INP} value={(cfg.bank||{})[f.k]||""} onChange={e=>setCfg(p=>({...p,bank:{...(p.bank||{}),[f.k]:e.target.value}}))} placeholder={f.ph}/></div>
                ))}
              </div>
              <button onClick={()=>toast("Payment details saved! ✅")} style={{...BB,marginTop:16}}>Save Payment Details</button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
