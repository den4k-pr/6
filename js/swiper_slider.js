(() => {
  const slider = new Swiper(".main-slider", {
    // 1. Головний рушій нескінченності
    loop: true, 
    
    // 2. Додаткові налаштування для стабільності при великій кількості слайдів
    loopedSlides: 8, // Бажано, щоб було трохи більше за макс. slidesPerView (у тебе 7)
    loopAdditionalSlides: 5, 
    
    slidesPerView: 3,
    spaceBetween: 20,
    speed: 500,
    
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
      // Вимикаємо блокування кнопок, щоб вони завжди були активні
      disabledClass: "swiper-button-disabled-hidden" 
    },
    
    pagination: {
      el: ".swiper-pagination",
      clickable: true
    },
    
    breakpoints: {
      550: { slidesPerView: 3.5 },
      650: { slidesPerView: 4 },
      750: { slidesPerView: 4.5 },
      850: { slidesPerView: 5 },
      950: { slidesPerView: 5.5 },
      1050: { slidesPerView: 6 },
      1150: { slidesPerView: 6.5 },
      1250: { slidesPerView: 7 }
    },

    // 3. Видаляємо reachEnd! Він більше не потрібен, бо loop сам все робить
    // Прибираємо ручні "костилі" з slideTo(0)
    
    watchOverflow: true,
    observer: true,
    observeParents: true,
    resizeObserver: true,
    grabCursor: true,
    resistanceRatio: 0 // При loop це краще в 0, щоб не було "гумового" ефекту в кінці
  });
})();