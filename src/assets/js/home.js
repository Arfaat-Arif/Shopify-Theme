(function(){
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}
    });
  },{threshold:0.1});
  reveals.forEach(el=>observer.observe(el));

  const scrollTop = document.getElementById('scrollTop');
  window.addEventListener('scroll',()=>{
    scrollTop.classList.toggle('visible',window.scrollY>400);
  });

  let blogCurrent = 0;
  const blogTrack = document.getElementById('blogTrack');
  const blogDotBtns = document.querySelectorAll('#blogDots .slider-dot-btn');

  window.setBlogSlide = function(idx){
    blogCurrent = idx;
    const slideWidth = blogTrack.querySelector('.blog-slide').offsetWidth + 24;
    blogTrack.style.transform = `translateX(-${idx * slideWidth}px)`;
    blogDotBtns.forEach((d,i)=>d.classList.toggle('active',i===idx));
  };

  let autoSlide = setInterval(()=>{
    let next = (blogCurrent + 1) % 3;
    setBlogSlide(next);
  }, 3500);

  blogTrack.addEventListener('mouseenter',()=>clearInterval(autoSlide));
  blogTrack.addEventListener('mouseleave',()=>{
    autoSlide = setInterval(()=>setBlogSlide((blogCurrent+1)%3),3500);
  });

  window.addEventListener('resize',()=>setBlogSlide(blogCurrent));
})();
