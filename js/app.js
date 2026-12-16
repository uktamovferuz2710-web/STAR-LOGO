 :root {
  --blue:#2864e8; --blue2:#1746b5; --ink:#172b55; --muted:#77839b;
  --bg:#f5f7fc; --white:#fff; --line:#e7ebf3; --shadow:0 15px 45px rgba(31,67,130,.09);
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font-family:Inter,Arial,sans-serif}
button,input,select{font:inherit}
button{cursor:pointer}
.nav{height:76px;background:rgba(255,255,255,.96);border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 6%;position:sticky;top:0;z-index:50;backdrop-filter:blur(15px)}
.brand{display:flex;align-items:center;gap:11px;font-weight:900;font-size:21px;letter-spacing:-.8px;text-decoration:none;color:var(--ink)}
.brand b{color:var(--blue)}
.brand-icon{width:39px;height:39px;border-radius:13px;background:linear-gradient(145deg,#4d83ff,#1746b5);color:white;display:grid;place-items:center;font-size:23px;box-shadow:0 7px 18px #2864e84d}
.navlinks{display:flex;align-items:center;gap:25px}
.navlinks button{border:0;background:none;color:#52617e;font-weight:700;font-size:14px;padding:10px 0}
.navlinks button:hover,.navlinks button.active{color:var(--blue)}
.nav-cta,.primary{border:0;border-radius:12px;background:linear-gradient(135deg,#4380ff,#2055d4);color:#fff;padding:13px 20px;font-weight:800;box-shadow:0 8px 18px #2864e833}
.menu-btn{display:none;border:0;background:none;font-size:25px;color:var(--ink)}
.page{display:none}.page.active{display:block}
.hero{max-width:1200px;margin:auto;padding:75px 25px 45px;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:45px}
.eyebrow{display:inline-flex;align-items:center;gap:8px;background:#eaf0ff;color:var(--blue);border-radius:30px;padding:8px 13px;font-size:12px;font-weight:900;letter-spacing:1px}
.hero h1{font-size:clamp(43px,6vw,72px);line-height:1.04;letter-spacing:-3px;margin:22px 0}
.hero h1 span{color:var(--blue)}.hero p{font-size:17px;line-height:1.8;color:var(--muted);max-width:510px}
.hero-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}
.secondary{background:#fff;border:1px solid var(--line);border-radius:12px;padding:13px 20px;font-weight:800;color:var(--ink)}
.hero-art{min-height:390px;display:grid;place-items:center;position:relative;perspective:900px;overflow:hidden}
.orbit{width:300px;height:300px;border:1px dashed #b8c9f4;border-radius:50%;position:absolute;animation:orbit 18s linear infinite}
.orbit:before,.orbit:after{content:"";position:absolute;width:12px;height:12px;border-radius:50%;background:#4d83ff;box-shadow:0 0 22px #2864e8}
.orbit:before{top:30px;left:45px}.orbit:after{bottom:35px;right:35px;background:#8baaff}
@keyframes orbit{to{transform:rotate(360deg)}}
.hero-logo{width:220px;height:220px;border-radius:48px;background:linear-gradient(145deg,#fff,#e9efff);box-shadow:20px 25px 55px #294f9d25,-10px -10px 25px white;display:grid;place-items:center;transform:rotateY(-13deg) rotateX(8deg);animation:float 4s ease-in-out infinite;position:relative;z-index:2;text-align:center}
.hero-logo strong{font-size:55px;color:var(--blue);text-shadow:0 5px 0 #c6d6ff;display:block}
.hero-logo small{font-size:12px;font-weight:900;letter-spacing:4px;color:#7283a7}
@keyframes float{50%{transform:translateY(-15px) rotateY(13deg) rotateX(-5deg)}}
.floating{position:absolute;background:white;border:1px solid #edf0f7;border-radius:16px;padding:13px 17px;box-shadow:var(--shadow);font-weight:900;z-index:4}
.float-one{top:40px;left:3%;color:#2864e8;transform:rotate(-8deg)}.float-two{right:1%;bottom:55px;color:#e65a4c;transform:rotate(7deg)}.float-three{left:8%;bottom:20px;color:#7d55cf;transform:rotate(-5deg)}
.section{max-width:1200px;margin:0 auto;padding:55px 25px}
.section-head{text-align:center;margin-bottom:30px}.section-head h2{font-size:34px;letter-spacing:-1.2px;margin:0 0 10px}.section-head p{color:var(--muted);margin:0}
.showcase{overflow:hidden;background:linear-gradient(135deg,#eaf0ff,#f9fbff);border:1px solid #e1e9fc;border-radius:25px;padding:35px 15px;perspective:1000px}
.brand-ring{display:flex;justify-content:center;align-items:center;gap:35px;flex-wrap:wrap;animation:brandFloat 6s ease-in-out infinite}
@keyframes brandFloat{50%{transform:translateY(-7px)}}
.brand-tile{width:135px;height:110px;border-radius:22px;background:white;box-shadow:0 17px 30px #264a9020;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;transform:rotateY(-12deg) rotateX(8deg);transition:.35s;animation:tile 5s ease-in-out infinite}
.brand-tile:nth-child(even){animation-delay:-2s}.brand-tile:hover{transform:rotateY(0) translateY(-12px) scale(1.07)}
@keyframes tile{50%{transform:rotateY(12deg) rotateX(-5deg) translateY(-8px)}}
.brand-tile b{font-size:23px;letter-spacing:-1px}.brand-tile small{font-size:10px;color:#9aa5bb;letter-spacing:2px}
.nike{color:#111}.adidas{color:#2873d8}.lego{color:#e53232}.sony{color:#164c9b}.nasa{color:#df382e}
.note{text-align:center;color:#8490a6;font-size:12px;margin:18px 0 0}
.features{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:28px}
.feature{background:white;border:1px solid var(--line);border-radius:20px;padding:25px;box-shadow:0 8px 25px #294f9d09}
.feature-icon{width:48px;height:48px;background:#edf2ff;color:var(--blue);display:grid;place-items:center;border-radius:15px;font-size:23px}
.feature h3{margin:18px 0 8px}.feature p{margin:0;color:var(--muted);line-height:1.65;font-size:14px}
.footer{background:#14264a;color:#fff;padding:35px 6%;margin-top:50px;display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap}
.footer small{color:#b7c5e3}.footer-brand{color:#fff;margin-bottom:8px}
.page-title{max-width:1200px;margin:35px auto 20px;padding:0 22px}.page-title h1{font-size:34px;margin:0 0 8px}.page-title p{color:var(--muted);margin:0}
.editor-layout{max-width:1450px;margin:20px auto 60px;padding:0 18px;display:grid;grid-template-columns:225px minmax(300px,1fr) 235px;gap:15px}
.panel{background:#fff;border:1px solid var(--line);border-radius:17px;padding:16px;box-shadow:0 7px 25px #294f9d09;min-width:0}
.panel h3{font-size:14px;margin:2px 0 15px}.tool-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.tool{background:#f5f7fc;border:1px solid #e9edf6;border-radius:11px;padding:12px 5px;color:#425274;font-size:12px;font-weight:800}
.tool:hover{background:#eaf0ff;color:var(--blue);border-color:#cbd9ff}.tool.full{width:100%;margin-top:7px}
.field{margin:13px 0}.field label{display:block;font-size:11px;font-weight:800;color:#71809c;margin-bottom:7px}
.field input[type=text],.field select{width:100%;padding:11px;border:1px solid var(--line);border-radius:9px;outline:none;color:var(--ink);background:white}
.field input:focus,.field select:focus{border-color:var(--blue)}.field input[type=color]{width:100%;height:40px;border:0;background:none;cursor:pointer}.field input[type=range]{width:100%;accent-color:var(--blue)}
.workspace{min-width:0;background:#e9edf5;border:1px solid #dfe5ef;border-radius:17px;padding:18px;display:flex;flex-direction:column}
.workspace-top{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;flex-wrap:wrap}.workspace-top strong{font-size:13px}
.workspace-top button{border:1px solid #dce3ef;background:white;padding:9px 12px;border-radius:9px;font-size:12px;font-weight:800;color:#455573}
.canvas-wrap{width:100%;min-height:390px;display:grid;place-items:center;background-color:#f7f9fd;background-image:linear-gradient(45deg,#edf0f6 25%,transparent 25%),linear-gradient(-45deg,#edf0f6 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#edf0f6 75%),linear-gradient(-45deg,transparent 75%,#edf0f6 75%);background-size:22px 22px;background-position:0 0,0 11px,11px -11px,-11px 0;border-radius:12px;overflow:hidden}
#logoCanvas{width:100%;height:auto;max-height:650px;touch-action:none;display:block}
.design-element{cursor:move}.design-element.chosen{filter:drop-shadow(0 0 3px #ff9f1c)}
.canvas-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:13px}.canvas-actions button{flex:1;min-width:100px;border:1px solid #dce3ef;background:white;border-radius:10px;padding:11px 8px;font-size:12px;font-weight:800;color:#455573}
.canvas-actions .export{background:var(--blue);color:white;border-color:var(--blue)}
.layer-list{display:flex;flex-direction:column;gap:7px}.layer{display:flex;align-items:center;justify-content:space-between;gap:7px;padding:10px;background:#f5f7fc;border-radius:9px;font-size:12px;cursor:pointer;border:1px solid transparent}
.layer.selected{border-color:#8eafff;background:#edf2ff;color:var(--blue)}.layer button{border:0;background:none;color:#d44;font-weight:900;font-size:18px}
.hint{font-size:11px;color:#8490a6;line-height:1.6;margin-top:13px}
.templates{max-width:1100px;margin:25px auto 60px;padding:0 22px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.template{background:#fff;border:1px solid var(--line);border-radius:17px;padding:22px;text-align:center;transition:.2s;color:var(--ink);font:inherit}
.template:hover{transform:translateY(-5px);box-shadow:var(--shadow)}.template-art{height:130px;background:#f1f5ff;border-radius:13px;display:grid;place-items:center;font-size:43px;font-weight:900;color:var(--blue)}
.template h3{margin:13px 0 5px}.template p{color:var(--muted);font-size:12px;margin-bottom:0}
.projects-section{padding-top:10px}.project-card{position:relative}.project-preview{width:100%;max-height:145px;object-fit:contain;background:#f5f7fc;border-radius:12px;margin-bottom:12px}
.project-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}.project-actions button{flex:1;border:0;border-radius:9px;padding:10px;font-weight:700;background:#edf2ff;color:var(--blue)}.project-actions .danger{background:#fff0f0;color:#c33}
.toast{position:fixed;bottom:25px;left:50%;transform:translate(-50%,20px);background:#172b55;color:white;padding:13px 20px;border-radius:12px;opacity:0;pointer-events:none;transition:.3s;z-index:100;box-shadow:var(--shadow);font-size:13px;font-weight:700;max-width:90vw;text-align:center}
.toast.show{opacity:1;transform:translate(-50%,0)}
@media(max-width:1050px){.editor-layout{grid-template-columns:190px minmax(0,1fr)}.right-panel{grid-column:1/-1}.hero{gap:10px}}
@media(max-width:650px){
 .nav{padding:0 4%;height:65px}.menu-btn{display:block}.navlinks{display:none;position:absolute;top:65px;left:0;right:0;background:white;padding:15px 22px;box-shadow:var(--shadow);flex-direction:column;align-items:stretch;gap:4px}
 .navlinks.open{display:flex}.navlinks button{text-align:left;padding:12px}.nav-cta{display:none}
 .hero{grid-template-columns:1fr;padding-top:45px;text-align:center}.hero p{margin:auto}.hero-actions{justify-content:center}.hero-art{min-height:310px}
 .hero-logo{width:180px;height:180px}.orbit{width:250px;height:250px}.features{grid-template-columns:1fr}.section-head h2{font-size:27px}
 .editor-layout{grid-template-columns:1fr;padding:0 10px}.right-panel{grid-column:auto}.canvas-wrap{min-height:250px}.templates{grid-template-columns:1fr 1fr}
}
@media(max-width:400px){.templates{grid-template-columns:1fr}.hero h1{letter-spacing:-1.5px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important;transition-duration:.01ms!important}}
