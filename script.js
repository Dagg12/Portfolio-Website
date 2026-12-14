/* DaggWorld Portfolio — current content + verified project artwork */
(() => {
  'use strict';
  const ready = fn => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', fn, { once: true }) : fn();
  ready(() => {
    const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
    $('#preloader') && setTimeout(() => $('#preloader').classList.add('hidden'), 700);
    if (window.AOS) AOS.init({duration:800, once:true, offset:50, easing:'ease-out-cubic', disable:false});
    if ($('#typed-text') && window.Typed) new Typed('#typed-text',{strings:['Freelance Software Developer','Full Stack Developer','IT Systems Builder','Networking & ICT Specialist','Cybersecurity Enthusiast','AI Explorer'],typeSpeed:52,backSpeed:32,backDelay:1700,loop:true,showCursor:true,cursorChar:'|'});
    if ($('.hero-description')) $('.hero-description').innerHTML='Software Developer and ICT Specialist with a completed BSc in Information Technology. I design and build responsive websites, full-stack applications, business systems and practical ICT solutions.';
    if ($('.about-intro')) $('.about-intro').innerHTML='I am a <strong>Software Developer and ICT Specialist</strong> with a completed <strong>BSc in Information Technology</strong>. My work spans full-stack development, business systems, databases, networking, information security and AI-assisted workflows.';
    const ap=$$('#about .about-content > p'); if(ap[1]) ap[1].textContent='Beyond university projects, I have worked on real client requirements — translating business needs into websites, systems, networking solutions and technical support.'; if(ap[2]) ap[2].textContent='I continue to grow through freelance work, personal products and client projects, with a focus on useful, maintainable and practical technology.';
    const groups=[['Frontend & Web Development','globe',[['HTML5','95'],['CSS3','90'],['JavaScript','90'],['React','80'],['Vite','80'],['Tailwind CSS','75'],['GSAP','70']]],['Backend & Programming','laptop-code',[['Node.js','75'],['Python','70'],['Java','75'],['C#','75'],['C++','70'],['ASP.NET','70'],['REST APIs','85']]],['Databases & Cloud','database',[['Firebase','85'],['Firebase Authentication','80'],['Cloud Firestore','80'],['Supabase','75'],['MySQL','85'],['Oracle Database','65'],['SQL','85']]],['APIs & Integrations','plug',[['REST API Integration','85'],['Firebase SDK','85'],['WhatsApp Click-to-Chat','90'],['Google Maps Embed','70'],['jsPDF Document Generation','75']]],['Tools & Infrastructure','server',[['Git','90'],['GitHub','90'],['VS Code','95'],['Visual Studio','80'],['Linux','70'],['Bash','65'],['Cisco Packet Tracer','85']]],['Networking & Security','shield-alt',[['IPv4 & Subnetting','80'],['Routing & Switching','78'],['VLANs','75'],['DHCP & DNS','78'],['WiFi & Mesh Networks','85'],['Kali Linux','60'],['Network Troubleshooting','85']]]]
    const skillIcons={'Java':'fab fa-java','C#':'fab fa-microsoft','C++':'fas fa-code','Python':'fab fa-python','JavaScript':'fab fa-js','Node.js':'fab fa-node-js','SQL':'fas fa-database','HTML5':'fab fa-html5','CSS3':'fab fa-css3-alt','React':'fab fa-react','Vite':'fas fa-bolt','Tailwind CSS':'fas fa-wind','MySQL':'fas fa-database','Oracle Database':'fas fa-database','Firebase':'fas fa-fire','SQL / Database Systems':'fas fa-database','Git':'fab fa-git-alt','GitHub':'fab fa-github','VS Code':'fas fa-code','Visual Studio':'fab fa-microsoft','Linux':'fab fa-linux','Bash':'fas fa-terminal','Cisco Packet Tracer':'fas fa-network-wired','IPv4 & Subnetting':'fas fa-network-wired','Routing & Switching':'fas fa-route','VLANs':'fas fa-diagram-project','DHCP & DNS':'fas fa-server','WiFi & Mesh Networks':'fas fa-wifi','Network Troubleshooting':'fas fa-screwdriver-wrench','Kali Linux':'fab fa-linux','Ethical Hacking Fundamentals':'fas fa-user-secret','Network Security':'fas fa-shield-halved','AI / Generative AI':'fas fa-robot','Automation':'fas fa-gears','REST APIs':'fas fa-plug','ASP.NET':'fab fa-microsoft','Firebase Authentication':'fas fa-user-lock','Cloud Firestore':'fas fa-fire','Supabase':'fas fa-database','REST API Integration':'fas fa-plug','Firebase SDK':'fas fa-fire','WhatsApp Click-to-Chat':'fab fa-whatsapp','Google Maps Embed':'fas fa-map-location-dot','jsPDF Document Generation':'fas fa-file-pdf','GSAP':'fas fa-wand-magic-sparkles'};
    const sg=$('.skills-grid'); if(sg) sg.innerHTML=groups.map((g,i)=>`<div class="skill-category" data-aos="fade-up" data-aos-delay="${Math.min(i*50,250)}"><h3 class="skill-category-title"><i class="fas fa-${g[1]}"></i> ${g[0]}</h3><div class="skill-items">${g[2].map(x=>`<div class="skill-item"><div class="skill-info"><span class="skill-name"><i class="${skillIcons[x[0]]||'fas fa-code'}"></i> ${x[0]}</span><span class="skill-percentage">${x[1]}%</span></div><div class="skill-bar"><div class="skill-progress" data-width="${x[1]}"></div></div></div>`).join('')}</div></div>`).join('');
    const projects=[
      {title:'From Fear to Freedom — Refilwe Mogale',type:'Client · Author & Personal Brand',category:['business-web','e-commerce'],image:'assets/images/from-fear-to-freedom-portfolio-mockup (1).png',alt:'From Fear to Freedom website for Refilwe Mogale',description:'A polished digital home for Refilwe Mokgosi-Mogale’s memoir, speaking profile, events, campaigns and online bookstore — bringing the author’s story and products together.',tech:['Responsive Web','Brand Experience','Online Store','Content Design'],repo:'',live:'https://www.refilwemogale.co.za/'},
      {title:'Knot & Cross',type:'Client · In Development',status:'Currently being developed',category:['business-web','design-ui'],image:'assets/images/knot-and-cross-portfolio-mockup.png',alt:'Knot and Cross website project mockup',description:'An active client website project focused on a clear brand experience, responsive presentation and a professional online presence. This project is still under development.',tech:['Web Development','Responsive UI','UI Design','Client Collaboration'],repo:'',live:'https://knotandcross.co.za/'},
      {title:'Conference Management Tool',type:'University Team Project',category:['systems'],image:'assets/images/cmt-portfolio-mockup.png',alt:'Conference Management Tool project interface',description:'Collaborative conference-management application built as a university team project. Contributed as part of the frontend team and also supported backend development.',tech:['Frontend Development','Backend Contribution','Team Software Project'],repo:'',live:'https://conference-management-tool-nine.vercel.app/'},
      {title:'DaggWorld Business OS',type:'Product · Business Systems',category:['systems','business-web'],image:'assets/images/daggworld-portfolio-mockup (1).png',alt:'DaggWorld Business OS portfolio mockup',description:'A practical small-business toolkit and digital workspace built to help entrepreneurs organise business operations, documents, pricing, customer communication and everyday workflows.',tech:['React 19','Vite 7','JavaScript','Firebase','Node.js','jsPDF'],repo:'https://github.com/Dagg12/daggworld-business-os',live:'https://daggworld-business-toolkit.web.app/'},
      {title:'Centalytics — Hospital Management',type:'Full Stack · Healthcare',category:['systems'],image:'assets/images/hospital.png',alt:'Centalytics hospital management platform',description:'Healthcare management platform covering patient records, appointments, doctor scheduling, prescriptions, laboratory workflows and role-based dashboards.',tech:['HTML5','CSS3','JavaScript','Firebase'],repo:'https://github.com/Dagg12/Centalytics',live:'https://centalytics-cef6c.web.app'},
      {title:'THAMAS TECH WORLD',type:'Client · ICT & Networking',category:['business-web','design-ui'],image:'assets/images/thamas-tech-world-portfolio-mockup.png',alt:'THAMAS TECH WORLD updated website mockup',description:'Business website presenting ICT support, computer repairs, networking, WiFi services and web development with a clear service-led customer journey.',tech:['HTML5','CSS3','JavaScript','GSAP'],repo:'https://github.com/Dagg12/Thamas-portfolio',live:'https://dagg12.github.io/Thamas-portfolio/'},
      {title:'Naledi Nail Studio',type:'Client · Beauty Business',category:['business-web','design-ui'],image:'assets/images/Naledi.png',alt:'Naledi Nail Studio portfolio website',description:'Client website showcasing nail-art work, service information, pricing, gallery content and direct WhatsApp booking enquiries.',tech:['HTML5','CSS3','JavaScript','WhatsApp Integration'],repo:'https://github.com/Dagg12/Naledi-Portfolio-',live:'https://dagg12.github.io/Naledi-Portfolio-/'},
      {title:'Nare & Philippine — Fragrance House',type:'Freelance · Client Web',category:['business-web','e-commerce','design-ui'],image:'https://raw.githubusercontent.com/Dagg12/Philippine-website/main/dist/products/background-20260906.png',alt:'Nare and Philippine fragrance website',description:'Brand-focused fragrance website with product presentation, responsive layouts and an elevated online shopping experience.',tech:['React','Vite','JavaScript','CSS'],repo:'https://github.com/Dagg12/Philippine-website',live:'https://dagg12.github.io/Philippine-website/'},
      {title:'The Ranger — Safari Management',type:'ASP.NET · Business System',category:['systems'],image:'https://raw.githubusercontent.com/Dagg12/Ranger-Management-Sytem/master/The%20ranger%20images/landing%20page%20.png',alt:'The Ranger safari management system',description:'Safari and private-reserve management system supporting client, owner, accommodation, game-drive and booking workflows.',tech:['C#','ASP.NET Web Forms','MySQL','Bootstrap'],repo:'https://github.com/Dagg12/Ranger-Management-Sytem',live:''}
    ];
    const projectFilters=[['all','ALL PROJECTS'],['systems','SYSTEMS'],['business-web','BUSINESS WEBSITES'],['e-commerce','E-COMMERCE'],['design-ui','DESIGN & UI']];
    const techIcons={'HTML5':'fab fa-html5','CSS3':'fab fa-css3-alt','JavaScript':'fab fa-js','React':'fab fa-react','React 19':'fab fa-react','Vite':'fas fa-bolt','Vite 7':'fas fa-bolt','Tailwind CSS':'fas fa-wind','Java':'fab fa-java','C#':'fab fa-microsoft','C++':'fas fa-code','Python':'fab fa-python','Node.js':'fab fa-node-js','SQL':'fas fa-database','SQL / Database Systems':'fas fa-database','MySQL':'fas fa-database','Oracle Database':'fas fa-database','Firebase':'fas fa-fire','Firebase 12':'fas fa-fire','Git':'fab fa-git-alt','GitHub':'fab fa-github','VS Code':'fas fa-code','Visual Studio':'fab fa-microsoft','Linux':'fab fa-linux','Bash':'fas fa-terminal','Cisco Packet Tracer':'fas fa-network-wired','Bootstrap':'fab fa-bootstrap','ASP.NET Web Forms':'fab fa-microsoft','ASP.NET':'fab fa-microsoft','GSAP':'fas fa-wand-magic-sparkles','GitHub Pages':'fab fa-github','jsPDF':'fas fa-file-pdf','Kali Linux':'fab fa-linux','Ethical Hacking Fundamentals':'fas fa-user-secret','Network Security':'fas fa-shield-halved','AI / Generative AI':'fas fa-robot','Automation':'fas fa-gears','IPv4 & Subnetting':'fas fa-network-wired','Routing & Switching':'fas fa-route','VLANs':'fas fa-diagram-project','DHCP & DNS':'fas fa-server','WiFi & Mesh Networks':'fas fa-wifi','Network Troubleshooting':'fas fa-screwdriver-wrench','REST APIs':'fas fa-plug','REST API Integration':'fas fa-plug','Firebase Authentication':'fas fa-user-lock','Cloud Firestore':'fas fa-fire','Supabase':'fas fa-database','WhatsApp Click-to-Chat':'fab fa-whatsapp','Google Maps Embed':'fas fa-map-location-dot','jsPDF Document Generation':'fas fa-file-pdf','Responsive Web':'fas fa-mobile-screen','Brand Experience':'fas fa-wand-magic-sparkles','Online Store':'fas fa-cart-shopping','Content Design':'fas fa-pen-nib','Web Development':'fas fa-code','Responsive UI':'fas fa-mobile-screen','UI Design':'fas fa-palette','Client Collaboration':'fas fa-people-group','Frontend Development':'fab fa-js','Backend Contribution':'fas fa-server','Team Software Project':'fas fa-users','WhatsApp Integration':'fab fa-whatsapp'};
    const techMarkup=t=>`<span class="d12-tech-tag"><i class="${techIcons[t]||'fas fa-code'}" aria-hidden="true"></i><span>${t}</span></span>`;
    const pg=$('.projects-grid');
    if(pg){
      const shell=document.createElement('div');shell.className='d12-slider-shell';pg.replaceWith(shell);shell.appendChild(pg);
      pg.className='d12-project-stage';
      const controls=document.createElement('div');controls.className='d12-slider-controls';
      controls.innerHTML='<button class="d12-slide-arrow" type="button" data-dir="-1" aria-label="Previous project"><i class="fas fa-arrow-left"></i></button><div class="d12-slide-meta"><span class="d12-slide-count" aria-live="polite"></span><div class="d12-slide-dots" aria-label="Choose project"></div></div><button class="d12-slide-arrow" type="button" data-dir="1" aria-label="Next project"><i class="fas fa-arrow-right"></i></button>';
      shell.appendChild(controls);
      const progress=document.createElement('div');progress.className='d12-slide-progress';progress.innerHTML='<span></span>';shell.appendChild(progress);
      let current=0,activeFilter='all',slideDirection=1;
      const visibleProjects=()=>activeFilter==='all'?projects:projects.filter(p=>p.category.includes(activeFilter));
      const renderProjects=()=>{
        const list=visibleProjects();if(!list.length)return;current=Math.min(current,list.length-1);const p=list[current];
        pg.innerHTML=`<article class="project-card d12-current-project d12-slide-enter ${slideDirection>0?'d12-slide-next':'d12-slide-prev'}${/THAMAS TECH WORLD|DaggWorld Business OS/i.test(p.title)?' d12-matrix-project':''}" aria-label="Project ${current+1} of ${list.length}">
          <div class="project-card-inner">
            <a class="project-image project-visual-link" href="${p.live||p.repo||'#'}" ${p.live||p.repo?'target="_blank" rel="noopener noreferrer"':''} aria-label="Open ${p.title}">
              <img src="${p.image}" alt="${p.alt}" loading="eager" fetchpriority="high">
              <span class="project-overlay"><span class="project-type">${p.type}</span></span>
              ${p.status?`<span class="d12-project-status">${p.status}</span>`:''}
              <span class="d12-image-open"><i class="fas fa-arrow-up-right-from-square"></i> View project</span>
            </a>
            <div class="project-content">
              <div class="d12-project-kicker">FEATURED WORK <span>·</span> ${String(current+1).padStart(2,'0')}</div>
              <h3 class="project-title">${p.title}</h3>
              <p class="project-description">${p.description}</p>
              <div class="project-tech">${p.tech.map(techMarkup).join('')}</div>
              <div class="project-links">${p.repo?`<a href="${p.repo}" target="_blank" rel="noopener noreferrer" class="project-link github-link"><i class="fab fa-github"></i> Source code</a>`:''}${p.live?`<a href="${p.live}" target="_blank" rel="noopener noreferrer" class="project-link demo-link"><i class="fas fa-arrow-up-right-from-square"></i> Visit live project</a>`:''}</div>
            </div>
          </div></article>`;
        controls.querySelector('.d12-slide-count').textContent=`${String(current+1).padStart(2,'0')} / ${String(list.length).padStart(2,'0')} PROJECTS`;
        controls.querySelector('.d12-slide-dots').innerHTML=list.map((x,i)=>`<button type="button" class="d12-slide-dot${i===current?' active':''}" data-index="${i}" aria-label="Show project ${i+1}" aria-current="${i===current?'true':'false'}"></button>`).join('');
        progress.firstElementChild.style.width=((current+1)/list.length*100)+'%';
        if(window.AOS)AOS.refresh();
        window.setTimeout(()=>pg.querySelector('.d12-slide-enter')?.classList.remove('d12-slide-enter','d12-slide-next','d12-slide-prev'),950);
      };
      const moveProject=dir=>{const count=visibleProjects().length;if(!count)return;slideDirection=dir;current=(current+dir+count)%count;renderProjects()};
      const filterWrap=document.createElement('div');filterWrap.className='d12-project-filters';filterWrap.setAttribute('role','tablist');filterWrap.setAttribute('aria-label','Filter projects');
      filterWrap.innerHTML=projectFilters.map(([key,label],i)=>`<button type="button" class="d12-project-filter${i===0?' active':''}" data-filter="${key}" role="tab" aria-selected="${i===0?'true':'false'}">${label}</button>`).join('');
      shell.parentNode.insertBefore(filterWrap,shell);
      filterWrap.addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;activeFilter=b.dataset.filter;current=0;filterWrap.querySelectorAll('.d12-project-filter').forEach(x=>{const on=x===b;x.classList.toggle('active',on);x.setAttribute('aria-selected',String(on))});renderProjects()});
      controls.addEventListener('click',e=>{const arrow=e.target.closest('[data-dir]');const dot=e.target.closest('[data-index]');if(arrow){moveProject(Number(arrow.dataset.dir));return}if(dot){slideDirection=Number(dot.dataset.index)>=current?1:-1;current=Number(dot.dataset.index);renderProjects()}});
      let touchX=0;pg.addEventListener('touchstart',e=>{touchX=e.changedTouches[0].clientX},{passive:true});pg.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-touchX;if(Math.abs(dx)>55)moveProject(dx<0?1:-1)},{passive:true});
      document.addEventListener('keydown',e=>{if(!document.querySelector('#projects:hover'))return;const count=visibleProjects().length;if(e.key==='ArrowRight')moveProject(1);if(e.key==='ArrowLeft')moveProject(-1);});
      renderProjects();
      if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){window.setInterval(()=>{if(!document.hidden&&!shell.matches(':hover')&&!shell.contains(document.activeElement))moveProject(1)},7200)}
    }
    const timeline=$('#experience .timeline'); if(timeline) timeline.innerHTML=`<div class="timeline-item" data-aos="fade-up"><div class="timeline-dot"><i class="fas fa-laptop-code"></i></div><div class="timeline-content"><div class="timeline-header"><h3 class="timeline-title">Freelance Software Developer & IT Specialist</h3><span class="timeline-date">2024 – Present</span></div><h4 class="timeline-company">Independent Freelance Work</h4><ul class="timeline-list"><li><i class="fas fa-check-circle"></i> Delivered websites and digital systems for real clients.</li><li><i class="fas fa-check-circle"></i> Translated client requirements into practical technology solutions.</li><li><i class="fas fa-check-circle"></i> Built responsive websites and business-focused applications.</li><li><i class="fas fa-check-circle"></i> Provided technical support, troubleshooting and IT consulting.</li></ul></div></div><div class="timeline-item" data-aos="fade-up" data-aos-delay="100"><div class="timeline-dot"><i class="fas fa-network-wired"></i></div><div class="timeline-content"><div class="timeline-header"><h3 class="timeline-title">Co-Founder · Networking & ICT Specialist</h3><span class="timeline-date">2026 – Present</span></div><h4 class="timeline-company"><a href="https://dagg12.github.io/Thamas-portfolio/" target="_blank" rel="noopener noreferrer">THAMAS TECH WORLD <i class="fas fa-external-link-alt"></i></a></h4><ul class="timeline-list"><li><i class="fas fa-check-circle"></i> WiFi installation, configuration, coverage improvement and troubleshooting.</li><li><i class="fas fa-check-circle"></i> Computer repairs and hardware troubleshooting.</li><li><i class="fas fa-check-circle"></i> Website development and digital business support.</li></ul></div></div>`;
    const stats=$$('.stat-number'),labels=$$('.stat-label'); [['9+','Featured Projects'],['45+','Technologies & Tools'],['15+','GitHub Repositories'],['2026','Degree Completed']].forEach((x,i)=>{if(stats[i]){stats[i].dataset.count=x[0]==='Client'?'1':parseInt(x[0],10);stats[i].textContent=x[0]}if(labels[i])labels[i].textContent=x[1]});
    if(!$('#daggworld-store')){const s=document.createElement('section');s.id='daggworld-store';s.className='section d12-store-section';s.innerHTML=`<div class="container"><div class="section-header" data-aos="fade-up"><span class="section-tag">DaggWorld</span><h2 class="section-title">Digital <span class="highlight">Store</span></h2><div class="section-divider"></div></div><div class="d12-store-card" data-aos="fade-up"><div class="d12-store-image"><img src="assets/images/Store.png" alt="DaggWorld digital store" loading="lazy"></div><div class="d12-store-copy"><span class="section-tag">DAGGWORLD DIGITAL PRODUCTS</span><h3>Small Business Digital Starter Kit</h3><p>Practical digital resources created to help small businesses get organised, improve their online presence and work more professionally.</p><div class="d12-store-actions"><a class="btn btn-primary" href="https://payhip.com/b/5uo72" target="_blank" rel="noopener noreferrer"><i class="fas fa-store"></i> Visit Store</a><a class="btn btn-outline" href="https://payhip.com/DaggWorld" target="_blank" rel="noopener noreferrer">Explore DaggWorld</a></div></div></div></div>`;$('#contact')?.before(s)}
    const phone=$('#contact a[href^="tel:"]'); if(phone) phone.textContent='+27 67 846 8311';
    const st=document.createElement('style'); st.textContent=`.d12-project-filters{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:0 auto 36px}.d12-project-filter{appearance:none;border:1px solid rgba(148,163,184,.28);background:rgba(15,23,42,.58);color:var(--text-secondary,#94a3b8);padding:11px 18px;border-radius:999px;font:inherit;font-size:.78rem;font-weight:700;letter-spacing:.08em;cursor:pointer;transition:transform .25s ease,background .25s ease,color .25s ease,border-color .25s ease,box-shadow .25s ease}.d12-project-filter:hover{transform:translateY(-2px);color:var(--text-primary,#f8fafc);border-color:rgba(59,130,246,.5)}.d12-project-filter.active{color:#fff;background:linear-gradient(135deg,#2563eb,#4f46e5);border-color:transparent;box-shadow:0 10px 30px rgba(37,99,235,.25)}.d12-current-project{min-height:100%}.d12-current-project .project-image img{width:100%;height:100%;min-height:260px;object-fit:cover;object-position:center;display:block}.d12-current-project .project-description{min-height:96px}.d12-current-project .project-tech{display:flex;flex-wrap:wrap;gap:7px}.d12-tech-tag{display:inline-flex;align-items:center;gap:6px;padding:5px 9px;border:1px solid rgba(148,163,184,.2);border-radius:999px;background:rgba(15,23,42,.45);font-size:.72rem;line-height:1;color:var(--text-secondary,#cbd5e1);transition:transform .2s ease,border-color .2s ease,background .2s ease,color .2s ease}.d12-tech-tag i{font-size:.82rem;min-width:13px;text-align:center;color:var(--text-primary,#f8fafc)}.d12-tech-tag:hover{transform:translateY(-2px);border-color:rgba(59,130,246,.55);background:rgba(37,99,235,.12);color:#fff}.d12-store-section{position:relative;overflow:hidden}.d12-store-card{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:34px;align-items:center;padding:28px;border:1px solid rgba(148,163,184,.25);border-radius:28px;background:rgba(15,23,42,.72);backdrop-filter:blur(14px);box-shadow:0 24px 70px rgba(0,0,0,.2)}.d12-store-image{border-radius:20px;overflow:hidden;min-height:280px;background:#0f172a;display:flex;align-items:center;justify-content:center}.d12-store-image img{width:100%;height:100%;min-height:280px;object-fit:cover}.d12-store-copy h3{font-size:clamp(1.7rem,3vw,2.5rem);margin:.65rem 0 1rem}.d12-store-copy p{color:var(--text-secondary,#94a3b8);line-height:1.8}.d12-store-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}@media(max-width:800px){.d12-project-filters{gap:8px;margin-bottom:28px;padding:0 8px}.d12-project-filter{padding:9px 13px;font-size:.7rem}.d12-store-card{grid-template-columns:1fr;padding:18px}.d12-store-image,.d12-store-image img{min-height:220px}.d12-current-project .project-description{min-height:0}}`; document.head.appendChild(st);
    // Animated digital rain: run only while each section is visible; use a lighter mobile density.
    $('.matrix-background').forEach(canvas=>{
      const ctx=canvas.getContext('2d'); if(!ctx)return;
      let drops=[],active=false,raf=0,width=0,height=0;
      const mobile=()=>innerWidth<768;
      const resize=()=>{
        const r=canvas.parentElement.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,mobile()?1:1.5);
        width=Math.max(1,Math.floor(r.width));height=Math.max(1,Math.floor(r.height));
        canvas.width=Math.floor(width*dpr);canvas.height=Math.floor(height*dpr);
        canvas.style.width='100%';canvas.style.height='100%';ctx.setTransform(dpr,0,0,dpr,0,0);
        const step=mobile()?34:23;drops=Array.from({length:Math.ceil(width/step)},()=>Math.random()*-35);
      };
      const draw=()=>{
        if(!active||document.hidden){raf=0;return}
        const step=mobile()?34:23,fade=mobile()?.13:.095;
        ctx.fillStyle='rgba(7,12,22,'+fade+')';ctx.fillRect(0,0,width,height);
        ctx.font=(mobile()? '11px':'14px')+' monospace';
        drops.forEach((d,i)=>{
          const glyph='01<>/{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ'[Math.floor(Math.random()*34)];
          ctx.fillStyle=(i%4===0)?'rgba(45,212,191,.42)':'rgba(59,130,246,.34)';
          ctx.fillText(glyph,i*step,d*(mobile()?15:17));
          drops[i]=d+(mobile()?.32:.46);
          if(d*(mobile()?15:17)>height&&Math.random()>.975)drops[i]=Math.random()*-12;
        });
        raf=requestAnimationFrame(draw);
      };
      const observer=new IntersectionObserver(entries=>{
        active=entries[0].isIntersecting;
        if(active&&!document.hidden&&!raf)raf=requestAnimationFrame(draw);
        else if(!active&&raf){cancelAnimationFrame(raf);raf=0}
      },{threshold:0});
      observer.observe(canvas);
      document.addEventListener('visibilitychange',()=>{
        if(document.hidden&&raf){cancelAnimationFrame(raf);raf=0}
        else if(active&&!raf)raf=requestAnimationFrame(draw);
      });
      resize();addEventListener('resize',resize,{passive:true});
    });

    // Interactive Three.js hero scene: pointer-reactive, viewport-aware and reduced-motion friendly.
    const hero=$('#home');
    if(hero&&window.THREE&&!hero.querySelector('#d12Hero3D')){
      const canvas=document.createElement('canvas');canvas.id='d12Hero3D';canvas.className='d12-hero-3d';canvas.setAttribute('aria-hidden','true');hero.prepend(canvas);
      const THREE=window.THREE,scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(42,1,.1,100);camera.position.set(0,0,9);
      const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));renderer.setClearColor(0x000000,0);
      const rig=new THREE.Group();rig.position.set(2.15,.05,0);scene.add(rig);
      scene.add(new THREE.AmbientLight(0xffffff,.75));
      const cyan=new THREE.PointLight(0x22d3ee,2.2,18);cyan.position.set(3,2,5);scene.add(cyan);
      const violet=new THREE.PointLight(0x8b5cf6,1.8,16);violet.position.set(-3,-2,4);scene.add(violet);
      const core=new THREE.Mesh(new THREE.IcosahedronGeometry(1.12,2),new THREE.MeshPhysicalMaterial({color:0x173b68,metalness:.65,roughness:.22,transparent:true,opacity:.72}));
      rig.add(core);
      const wire=new THREE.Mesh(new THREE.IcosahedronGeometry(1.3,1),new THREE.MeshBasicMaterial({color:0x38bdf8,wireframe:true,transparent:true,opacity:.62}));rig.add(wire);
      const ring1=new THREE.Mesh(new THREE.TorusGeometry(1.75,.018,8,120),new THREE.MeshBasicMaterial({color:0x22d3ee,transparent:true,opacity:.9}));
      const ring2=new THREE.Mesh(new THREE.TorusGeometry(2.05,.012,8,120),new THREE.MeshBasicMaterial({color:0x8b5cf6,transparent:true,opacity:.8}));ring2.rotation.x=1.05;ring2.rotation.y=.55;rig.add(ring1,ring2);
      const orbiters=[];for(let i=0;i<9;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.045+(i%3)*.018,12,12),new THREE.MeshStandardMaterial({color:i%2?0x8b5cf6:0x22d3ee,emissive:i%2?0x4c1d95:0x075985,emissiveIntensity:1.2}));rig.add(m);orbiters.push(m)}
      const resize=()=>{const w=Math.max(1,hero.clientWidth),h=Math.max(1,hero.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()};
      let px=0,py=0,active=false,raf=0,t=0;const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.addEventListener('pointermove',e=>{px=(e.clientX/innerWidth-.5)*.65;py=(e.clientY/innerHeight-.5)*.4},{passive:true});
      const draw=()=>{if(!active||document.hidden){raf=0;return}raf=requestAnimationFrame(draw);if(!reduced){t+=.006;rig.rotation.y+=(px*.35-rig.rotation.y)*.025;rig.rotation.x+=(-py*.25-rig.rotation.x)*.025;core.rotation.y+=.0018;wire.rotation.y-=.0012;ring1.rotation.z+=.002;ring2.rotation.z-=.0015;orbiters.forEach((m,i)=>{const a=t+i*Math.PI*2/orbiters.length;m.position.set(Math.cos(a)*(1.62+(i%2)*.28),Math.sin(a*1.2)*.62,Math.sin(a)*(1.62+(i%2)*.28))})}renderer.render(scene,camera)};
      const observer=new IntersectionObserver(entries=>{active=entries[0].isIntersecting;if(active&&!document.hidden&&!raf)draw();else if(!active&&raf){cancelAnimationFrame(raf);raf=0}},{threshold:0});observer.observe(hero);
      document.addEventListener('visibilitychange',()=>{if(document.hidden&&raf){cancelAnimationFrame(raf);raf=0}else if(active&&!raf)draw()});
      new ResizeObserver(resize).observe(hero);resize();renderer.render(scene,camera);
    }

    const navbar=$('#navbar'),progress=$('#scrollProgress'),top=$('#backToTop'); addEventListener('scroll',()=>{navbar?.classList.toggle('scrolled',scrollY>50);if(progress)progress.style.width=`${Math.min(100,(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))*100)}%`;top?.classList.toggle('visible',scrollY>400)},{passive:true}); top?.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
    // Reliable touch-friendly navigation and theme controls.
    const hamburger=$('#hamburger'),navLinks=$('#navLinks'),navbarEl=$('#navbar');
    const closeMobileMenu=()=>{if(!hamburger||!navLinks)return;navLinks.classList.remove('open');hamburger.classList.remove('active');hamburger.setAttribute('aria-expanded','false');document.body.classList.remove('d12-menu-open')};
    if(hamburger&&navLinks){
      hamburger.type='button';hamburger.setAttribute('aria-controls','navLinks');
      hamburger.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const open=!navLinks.classList.contains('open');navLinks.classList.toggle('open',open);hamburger.classList.toggle('active',open);hamburger.setAttribute('aria-expanded',String(open));document.body.classList.toggle('d12-menu-open',open)}, {passive:false});
      navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>closeMobileMenu()));
      document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMobileMenu()});
      document.addEventListener('click',e=>{if(navLinks.classList.contains('open')&&!navbarEl?.contains(e.target))closeMobileMenu()});
      window.addEventListener('resize',()=>{if(innerWidth>992)closeMobileMenu()},{passive:true});
    }
    const theme=$('#themeToggle');
    if(theme){
      theme.type='button';const icon=theme.querySelector('i');
      let saved='dark';try{saved=localStorage.getItem('theme')||'dark'}catch(_){}
      const applyTheme=value=>{const next=value==='light'?'light':'dark';document.documentElement.setAttribute('data-theme',next);theme.setAttribute('aria-label',next==='dark'?'Switch to light mode':'Switch to dark mode');theme.setAttribute('aria-pressed',String(next==='light'));if(icon)icon.className=next==='dark'?'fas fa-sun':'fas fa-moon';try{localStorage.setItem('theme',next)}catch(_){}};
      applyTheme(saved);
      theme.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();applyTheme(document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark')},{passive:false});
    }
    $$('.skill-progress').forEach(bar=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){bar.style.width=(bar.dataset.width||0)+'%';io.disconnect()}}),{threshold:.3});io.observe(bar)});
    stats.forEach(el=>{if(el.textContent==='Client')return;const target=parseInt(el.dataset.count,10);if(!target)return;const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){let n=0;const timer=setInterval(()=>{n+=Math.max(1,Math.ceil(target/40));if(n>=target){n=target;clearInterval(timer)}el.textContent=n+'+'},25);io.disconnect()}}),{threshold:.5});io.observe(el)});
    $$('.nav-link[href^="#"],.scroll-link[href^="#"]').forEach(link=>link.addEventListener('click',e=>{const target=document.querySelector(link.getAttribute('href'));if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth',block:'start'})}}));
  });
})();
