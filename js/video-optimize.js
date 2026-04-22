document.addEventListener("DOMContentLoaded", function() {
    // Знаходимо всі відео з класом lazy-video
    const lazyVideos = document.querySelectorAll("video.lazy-video");

    // Перевіряємо, чи браузер підтримує IntersectionObserver (підтримують всі сучасні)
    if ("IntersectionObserver" in window) {
        
        // Створюємо спостерігача
        const videoObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(videoEntry) {
                
                // Якщо відео з'явилося в зоні видимості екрана
                if (videoEntry.isIntersecting) {
                    const video = videoEntry.target;
                    
                    // Перекидаємо посилання з таємного data-src у справжній src
                    if (video.dataset.src) {
                        video.src = video.dataset.src;
                    }

                    // Якщо ти використовуєш теги <source> всередині <video>
                    const sources = video.querySelectorAll("source");
                    sources.forEach(function(source) {
                        if (source.dataset.src) {
                            source.src = source.dataset.src;
                        }
                    });

                    // Примусово заставляємо браузер завантажити відео
                    video.load();
                    
                    // Знімаємо клас, щоб більше його не чіпати
                    video.classList.remove("lazy-video");
                    
                    // Припиняємо спостереження за цим відео (економимо пам'ять)
                    videoObserver.unobserve(video);
                }
            });
        }, {
            // Налаштування: починати вантажити відео, коли до нього залишилося 200px (щоб воно встигло провантажитись до того, як юзер його побачить)
            rootMargin: "0px 0px 200px 0px"
        });

        // Натравлюємо спостерігача на кожне наше відео
        lazyVideos.forEach(function(video) {
            videoObserver.observe(video);
        });
    }
});