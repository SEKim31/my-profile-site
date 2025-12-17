/**
 * 🎯 script.js - 웹사이트의 동적 기능을 담당하는 JavaScript 파일
 *
 * 💡 쉽게 말하면:
 * HTML이 집의 뼈대, CSS가 페인트와 인테리어라면,
 * JavaScript는 집에서 움직이는 모든 것들이에요!
 * (문이 열리고 닫히고, 조명이 켜지고 꺼지는 것처럼요)
 *
 * 📝 이 파일이 하는 일들:
 * 1. 스크롤할 때 네비게이션 바 스타일 변경
 * 2. 모바일 메뉴 열고 닫기
 * 3. 부드러운 스크롤 이동
 * 4. 이메일 복사 기능
 * 5. 스크롤 시 애니메이션 효과
 * 6. 맨 위로 가기 버튼
 */


// ==========================================
// 🚀 페이지 로드 시 실행되는 코드
// ==========================================

/**
 * 🎯 이 함수가 하는 일: 페이지가 완전히 로드되면 모든 기능을 초기화해요
 *
 * 💡 쉽게 말하면:
 * 집에 전기가 들어오면 모든 가전제품이 작동할 준비를 하는 것처럼,
 * 페이지가 로드되면 모든 기능들이 작동할 준비를 해요!
 *
 * 📝 DOMContentLoaded 설명:
 * - DOM = Document Object Model (문서 객체 모델)
 * - 브라우저가 HTML을 다 읽고 이해했을 때 발생하는 이벤트예요
 */
document.addEventListener('DOMContentLoaded', function() {
    // 모든 기능들을 초기화해요
    initNavbar();           // 네비게이션 바 기능
    initMobileMenu();       // 모바일 메뉴 기능
    initSmoothScroll();     // 부드러운 스크롤
    initEmailCopy();        // 이메일 복사
    initScrollAnimations(); // 스크롤 애니메이션
    initScrollTopButton();  // 맨 위로 가기 버튼
    initContactForm();      // 연락 폼
});


// ==========================================
// 🧭 네비게이션 바 기능
// ==========================================

/**
 * 🎯 이 함수가 하는 일: 스크롤에 따라 네비게이션 바 스타일을 변경해요
 *
 * 📥 입력값(매개변수): 없음
 * 📤 출력값(반환값): 없음
 *
 * 💡 쉽게 말하면:
 * 엘리베이터를 타면 층수가 바뀌듯이,
 * 스크롤을 내리면 메뉴바가 투명에서 흰색으로 바뀌어요!
 */
function initNavbar() {
    // 📌 navbar 요소를 찾아서 변수에 저장해요
    const navbar = document.getElementById('navbar');

    // 📜 스크롤 이벤트 리스너 추가
    // (스크롤할 때마다 이 함수가 실행돼요)
    window.addEventListener('scroll', function() {
        // ❓ 조건문: 만약 100px 이상 스크롤했다면...
        if (window.scrollY > 100) {
            // ✅ 'scrolled' 클래스를 추가해요 (배경이 흰색으로 변함)
            navbar.classList.add('scrolled');
        } else {
            // ❌ 100px 미만이면 클래스를 제거해요 (다시 투명하게)
            navbar.classList.remove('scrolled');
        }
    });
}


// ==========================================
// 📱 모바일 메뉴 기능
// ==========================================

/**
 * 🎯 이 함수가 하는 일: 햄버거 버튼 클릭 시 모바일 메뉴를 열고 닫아요
 *
 * 📥 입력값(매개변수): 없음
 * 📤 출력값(반환값): 없음
 *
 * 💡 쉽게 말하면:
 * 서랍을 열고 닫는 것처럼,
 * 햄버거 버튼을 클릭하면 메뉴가 내려왔다 올라갔다 해요!
 */
function initMobileMenu() {
    // 📌 필요한 요소들을 찾아서 변수에 저장해요
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    // 🍔 햄버거 버튼 클릭 이벤트
    mobileMenuBtn.addEventListener('click', function() {
        // 'open' 클래스를 토글해요 (있으면 제거, 없으면 추가)
        mobileMenu.classList.toggle('open');
        // 'hidden' 클래스도 토글 (보이기/숨기기)
        mobileMenu.classList.toggle('hidden');

        /*
            💡 toggle 설명:
            전등 스위치처럼 작동해요!
            - 불이 켜져 있으면 → 끔
            - 불이 꺼져 있으면 → 켬
        */
    });

    // 🔗 모바일 메뉴의 링크 클릭 시 메뉴 닫기
    // 🔄 반복문: 모든 모바일 메뉴 링크를 하나씩 처리해요
    mobileNavLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            // 메뉴 닫기
            mobileMenu.classList.remove('open');
            mobileMenu.classList.add('hidden');
        });
    });
}


// ==========================================
// 🎢 부드러운 스크롤 기능
// ==========================================

/**
 * 🎯 이 함수가 하는 일: 메뉴 클릭 시 해당 섹션으로 부드럽게 이동해요
 *
 * 📥 입력값(매개변수): 없음
 * 📤 출력값(반환값): 없음
 *
 * 💡 쉽게 말하면:
 * 엘리베이터처럼 "위이잉~" 하고 부드럽게 이동하는 거예요!
 * 갑자기 "휙!" 하고 이동하면 어지러우니까요 😵
 */
function initSmoothScroll() {
    // 📌 href 속성이 #으로 시작하는 모든 링크를 찾아요
    // (예: href="#about", href="#skills" 등)
    const links = document.querySelectorAll('a[href^="#"]');

    // 🔄 반복문: 찾은 모든 링크에 클릭 이벤트를 추가해요
    links.forEach(function(link) {
        link.addEventListener('click', function(e) {
            // 🛑 기본 동작 막기 (갑자기 이동하는 것 방지)
            e.preventDefault();

            // 📍 클릭한 링크의 목적지 가져오기
            // (예: "#about"에서 "about" 부분)
            const targetId = this.getAttribute('href');

            // 🎯 해당 ID를 가진 섹션 찾기
            const targetSection = document.querySelector(targetId);

            // ❓ 조건문: 목적지 섹션이 존재한다면...
            if (targetSection) {
                // 📏 목적지 위치 계산 (네비게이션 바 높이 고려)
                const navbarHeight = 80;  // 네비게이션 바 높이
                const targetPosition = targetSection.offsetTop - navbarHeight;

                // 🎢 부드럽게 스크롤!
                window.scrollTo({
                    top: targetPosition,      // 이동할 위치
                    behavior: 'smooth'        // 부드럽게 이동
                });
            }
        });
    });
}


// ==========================================
// 📋 이메일 복사 기능
// ==========================================

/**
 * 🎯 이 함수가 하는 일: 이메일 복사 버튼을 클릭하면 이메일 주소를 클립보드에 복사해요
 *
 * 📥 입력값(매개변수): 없음
 * 📤 출력값(반환값): 없음
 *
 * 💡 쉽게 말하면:
 * Ctrl+C (복사)를 자동으로 해주는 거예요!
 * 버튼 한 번 클릭으로 이메일을 복사할 수 있어요 📧
 */
function initEmailCopy() {
    // 📌 필요한 요소들 찾기
    const copyBtn = document.getElementById('copy-email-btn');
    const emailText = document.getElementById('email-text');
    const copySuccess = document.getElementById('copy-success');

    // 📋 복사 버튼 클릭 이벤트
    copyBtn.addEventListener('click', function() {
        // 📧 이메일 주소 가져오기
        const email = emailText.textContent;

        // 📋 클립보드에 복사하기
        // (navigator.clipboard API 사용)
        navigator.clipboard.writeText(email)
            .then(function() {
                // ✅ 복사 성공!

                // 성공 메시지 보여주기
                copySuccess.classList.remove('hidden');

                // 버튼 텍스트 변경
                copyBtn.innerHTML = `
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    복사됨!
                `;

                // ⏰ 3초 후에 원래대로 복원
                setTimeout(function() {
                    copySuccess.classList.add('hidden');
                    copyBtn.innerHTML = `
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path>
                        </svg>
                        이메일 복사하기
                    `;
                }, 3000);  // 3000밀리초 = 3초
            })
            .catch(function(err) {
                // ❌ 복사 실패
                console.error('복사 실패:', err);
                alert('이메일 복사에 실패했습니다. 직접 복사해주세요: ' + email);
            });
    });
}


// ==========================================
// ✨ 스크롤 애니메이션 기능
// ==========================================

/**
 * 🎯 이 함수가 하는 일: 섹션이 화면에 보일 때 애니메이션 효과를 적용해요
 *
 * 📥 입력값(매개변수): 없음
 * 📤 출력값(반환값): 없음
 *
 * 💡 쉽게 말하면:
 * 마치 무대에 배우가 등장하는 것처럼,
 * 스크롤을 내리면 각 섹션이 멋지게 나타나요! 🎭
 */
function initScrollAnimations() {
    // 📌 'fade-in' 클래스를 가진 모든 요소 찾기
    const fadeElements = document.querySelectorAll('.fade-in');

    // 👁️ Intersection Observer 생성
    /*
        💡 Intersection Observer 설명:
        "감시자"라고 생각하면 돼요!
        특정 요소가 화면에 보이는지 계속 지켜보다가,
        보이면 알려주는 역할을 해요.
    */
    const observer = new IntersectionObserver(
        function(entries) {
            // 🔄 관찰 중인 모든 요소를 확인해요
            entries.forEach(function(entry) {
                // ❓ 조건문: 요소가 화면에 보인다면...
                if (entry.isIntersecting) {
                    // ✨ 'visible' 클래스 추가 (애니메이션 시작!)
                    entry.target.classList.add('visible');

                    // 👋 더 이상 관찰하지 않음 (한 번만 애니메이션)
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            // ⚙️ Observer 설정
            threshold: 0.1,    // 10% 보이면 트리거
            rootMargin: '0px 0px -50px 0px'  // 약간 일찍 트리거
        }
    );

    // 🔄 모든 fade-in 요소를 관찰 시작
    fadeElements.forEach(function(element) {
        observer.observe(element);
    });

    // 🏠 Hero 섹션은 즉시 보이게 (페이지 로드 시)
    const heroSection = document.querySelector('#home .fade-in');
    if (heroSection) {
        heroSection.classList.add('visible');
    }
}


// ==========================================
// ⬆️ 맨 위로 가기 버튼
// ==========================================

/**
 * 🎯 이 함수가 하는 일: 스크롤을 내리면 버튼이 나타나고, 클릭하면 맨 위로 이동해요
 *
 * 📥 입력값(매개변수): 없음
 * 📤 출력값(반환값): 없음
 *
 * 💡 쉽게 말하면:
 * 엘리베이터의 "1층" 버튼 같은 거예요!
 * 누르면 바로 맨 위로 올라가요 🏠
 */
function initScrollTopButton() {
    // 📌 버튼 요소 찾기
    const scrollTopBtn = document.getElementById('scroll-top-btn');

    // 📜 스크롤 이벤트: 300px 이상 내리면 버튼 표시
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    // 🖱️ 버튼 클릭 이벤트: 맨 위로 이동
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,               // 맨 위 (0px)
            behavior: 'smooth'    // 부드럽게!
        });
    });
}


// ==========================================
// 📬 연락 폼 기능
// ==========================================

/**
 * 🎯 이 함수가 하는 일: 연락 폼 제출을 처리해요
 *
 * 📥 입력값(매개변수): 없음
 * 📤 출력값(반환값): 없음
 *
 * 💡 쉽게 말하면:
 * 폼을 제출하면 메시지를 확인하고,
 * 실제로 이메일을 보내는 것은 서버가 필요하므로
 * 여기서는 확인 메시지만 보여줘요!
 *
 * 📝 참고:
 * 실제 이메일 전송을 원하시면 FormSpree, EmailJS 등의
 * 서비스를 연동하면 돼요!
 */
function initContactForm() {
    // 📌 폼 요소 찾기
    const contactForm = document.getElementById('contact-form');

    // 📤 폼 제출 이벤트
    contactForm.addEventListener('submit', function(e) {
        // 🛑 기본 동작 막기 (페이지 새로고침 방지)
        e.preventDefault();

        // 📝 폼 데이터 가져오기
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');

        // ✅ 간단한 유효성 검사
        if (!name || !email || !message) {
            alert('모든 필드를 채워주세요!');
            return;
        }

        // 📧 이메일 형식 검사
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('올바른 이메일 주소를 입력해주세요!');
            return;
        }

        /*
            💡 실제 이메일 전송 방법:

            방법 1: mailto 링크 사용 (간단하지만 제한적)
            window.location.href = `mailto:processminer77@gmail.com?subject=웹사이트 문의 - ${name}&body=${message}`;

            방법 2: EmailJS 서비스 사용 (추천)
            emailjs.send('service_id', 'template_id', {name, email, message});

            방법 3: FormSpree 서비스 사용
            폼의 action 속성에 FormSpree URL을 넣으면 돼요!
        */

        // 🎉 성공 메시지 (실제 서비스에서는 이메일 전송 후 표시)
        alert(`감사합니다, ${name}님!\n메시지가 전송되었습니다. 곧 연락드리겠습니다!`);

        // 📝 폼 초기화
        contactForm.reset();
    });
}


// ==========================================
// 🎉 추가 유틸리티 함수들
// ==========================================

/**
 * 🎯 이 함수가 하는 일: 요소의 현재 스크롤 위치를 확인해요
 *
 * 📥 입력값(매개변수):
 *   - element: 확인할 HTML 요소
 *
 * 📤 출력값(반환값): boolean (화면에 보이면 true, 아니면 false)
 *
 * 💡 쉽게 말하면:
 * "이 요소가 지금 화면에 보여?" 라고 물어보는 함수예요!
 */
function isElementInViewport(element) {
    // 📐 요소의 위치와 크기 정보 가져오기
    const rect = element.getBoundingClientRect();

    // 📏 화면에 보이는지 확인
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}


/**
 * 🎯 이 함수가 하는 일: 함수 호출을 제한해요 (성능 최적화)
 *
 * 📥 입력값(매개변수):
 *   - func: 실행할 함수
 *   - wait: 대기 시간 (밀리초)
 *
 * 📤 출력값(반환값): 제한된 함수
 *
 * 💡 쉽게 말하면:
 * 스크롤할 때마다 함수가 100번 실행되면 느려지니까,
 * "0.1초에 1번만 실행해!" 라고 제한하는 거예요!
 */
function throttle(func, wait) {
    let waiting = false;

    return function() {
        if (!waiting) {
            func.apply(this, arguments);
            waiting = true;

            setTimeout(function() {
                waiting = false;
            }, wait);
        }
    };
}


// ==========================================
// 📝 콘솔에 환영 메시지 출력
// ==========================================

console.log(`
╔═══════════════════════════════════════╗
║  👋 안녕하세요!                         ║
║  🎨 김성은의 포트폴리오에 오신 걸 환영합니다! ║
║  💻 Made with HTML, CSS & JavaScript   ║
╚═══════════════════════════════════════╝
`);
