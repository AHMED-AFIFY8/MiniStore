
export function textSlider() {
  const testimonials = [
    {
      text: "“Tempus oncu enim pellen tesque este pretium in neque, elit morbi sagittis lorem habi mattis Pellen tesque pretium feugiat vel morbi suspen dise sagittis lorem habi tasse morbi.”",
      author: "EMMA CHAMBERLIN",
      stars: 3
    },
    {
      text: "“A blog is a digital publication that can complement a website or exist independently. A blog may include articles, short posts, listicles, infographics, videos, and other digital content.”",
      author: "AHMED KHALID",
      stars: 5
    }
  ];

  let currentIndex = 0;

  const textElem = document.getElementById('testimonial-text');
  const authorElem = document.getElementById('testimonial-author');
  const starsElem = document.getElementById('testimonial-stars');
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');

  // الدالة المعدلة لاستقبال "الاتجاه"
  function updateDisplay(index, direction) {
    const item = testimonials[index];
    
    // 1. تحديد كلاس الخروج (يسار أو يمين)
    const outClass = direction === 'next' ? 'slide-out-left' : 'slide-out-right';
    textElem.classList.add(outClass);
    
    setTimeout(() => {
      // 2. تحديث البيانات بينما النص مختفي
      textElem.textContent = item.text;
      authorElem.textContent = item.author;
      
      starsElem.innerHTML = '';
      for (let i = 1; i <= 5; i++) {
        starsElem.innerHTML += i <= item.stars ? '★' : '☆';
      }

      // 3. التحضير للدخول: الغاء الانيميشن ونقل النص للجهة المقابلة فوراً
      textElem.style.transition = 'none';
      textElem.classList.remove(outClass);
      textElem.style.transform = direction === 'next' ? 'translateX(50px)' : 'translateX(-50px)';
      
      // 4. تفعيل انيميشن الدخول للمنتصف (translateX 0)
      setTimeout(() => {
        textElem.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
        textElem.style.transform = 'translateX(0)';
        textElem.style.opacity = 1;
      }, 50);

    }, 400); // 400ms لتتوافق مع وقت الـ CSS
  }

  // تمرير اتجاه 'next' عند الضغط على التالي
  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % testimonials.length;
    updateDisplay(currentIndex, 'next');
  });

  // تمرير اتجاه 'prev' عند الضغط على السابق
  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
    updateDisplay(currentIndex, 'prev');
  });

  // التشغيل المبدئي (بدون انيميشن)
  textElem.textContent = testimonials[0].text;
  authorElem.textContent = testimonials[0].author;
  starsElem.innerHTML = '★★★☆☆';
}
