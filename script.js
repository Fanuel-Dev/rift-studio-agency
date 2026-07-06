(function(){
  "use strict";

  const isTouch = window.matchMedia("(hover: none)").matches;

  // ---------- Custom cursor ----------
  if(!isTouch){
    const cursor = document.getElementById("cursor");
    let mx = window.innerWidth/2, my = window.innerHeight/2, cx = mx, cy = my;
    window.addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; });
    (function loop(){
      cx += (mx - cx) * 0.2;
      cy += (my - cy) * 0.2;
      cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    })();
    document.querySelectorAll(".hoverable").forEach(el => {
      el.addEventListener("mouseenter", () => cursor.classList.add("big"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("big"));
    });
  }

  // ---------- Mobile nav ----------
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

  // ---------- Scroll reveal ----------
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  // ---------- Services accordion ----------
  document.querySelectorAll(".service-row").forEach(row => {
    row.addEventListener("click", () => {
      const wasOpen = row.classList.contains("open");
      document.querySelectorAll(".service-row").forEach(r => r.classList.remove("open"));
      if(!wasOpen) row.classList.add("open");
    });
  });

  // ---------- Magnetic button ----------
  if(!isTouch){
    const btn = document.getElementById("magneticBtn");
    const ctaInner = document.querySelector(".cta-inner");
    ctaInner.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const bx = rect.left + rect.width/2;
      const by = rect.top + rect.height/2;
      const dx = e.clientX - bx, dy = e.clientY - by;
      const dist = Math.hypot(dx, dy);
      if(dist < 160){
        btn.style.transform = `translate(${dx*0.25}px, ${dy*0.25}px)`;
      }else{
        btn.style.transform = "translate(0,0)";
      }
    });
    ctaInner.addEventListener("mouseleave", () => { btn.style.transform = "translate(0,0)"; });
  }
})();