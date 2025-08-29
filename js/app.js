class A101TVApp {
    constructor() {
        this.webview = null;
        this.proxyUrl = 'https://api.allorigins.win/raw?url=';
        this.baseUrl = 'https://www.a101.com.tr';
        
        this.init();
    }

    init() {
        document.addEventListener('DOMContentLoaded', () => {
            this.setupElements();
            this.setupEventListeners();
            this.setupRemoteControl();
            // Uygulama açılır açılmaz A101'i yükle
            this.loadA101();
        });
    }

    setupElements() {
        this.webview = document.getElementById('webview');
        this.loadingScreen = document.getElementById('loading-screen');
        this.errorScreen = document.getElementById('error-screen');
        this.retryBtn = document.getElementById('retry-btn');
    }

    setupEventListeners() {
        // Retry button event
        this.retryBtn.addEventListener('click', () => this.loadA101());

        // Webview events
        this.webview.addEventListener('contentload', () => this.onWebviewLoad());
        this.webview.addEventListener('loaderror', (e) => this.onWebviewError(e));
        this.webview.addEventListener('newwindow', (e) => this.onNewWindow(e));
    }

    setupRemoteControl() {
        document.addEventListener('keydown', (event) => {
            event.preventDefault();
            this.handleRemoteControl(event.keyCode);
        });

        // Focus management
        document.addEventListener('focusin', (event) => {
            this.focusedElement = event.target;
        });
    }

    handleRemoteControl(keyCode) {
        switch(keyCode) {
            case 37: // Left Arrow - Sol navigasyon
                this.navigateLeft();
                break;
            case 39: // Right Arrow - Sağ navigasyon  
                this.navigateRight();
                break;
            case 38: // Up Arrow - Yukarı scroll
                this.scrollUp();
                break;
            case 40: // Down Arrow - Aşağı scroll
                this.scrollDown();
                break;
            case 13: // Enter/OK - Tıklama
                this.clickFocused();
                break;
            case 461: // Back button - Browser geri
                this.browserBack();
                break;
            case 172: // Home button - A101 ana sayfa
                this.goHome();
                break;
            case 403: // Red button - Sayfa yenile
                this.refresh();
                break;
        }
    }

    loadA101() {
        this.showLoading();
        
        // Doğrudan A101 sitesini yükle
        const targetUrl = this.proxyUrl + encodeURIComponent(this.baseUrl);
        
        console.log('A101 yükleniyor:', targetUrl);
        this.webview.src = targetUrl;
    }

    onWebviewLoad() {
        console.log('Webview loaded successfully');
        this.hideLoading();
        this.hideError();
        
        // Site için özel ayarlamalar
        this.injectTVStyles();
        this.setupNavigation();
    }

    onWebviewError(error) {
        console.error('Webview load error:', error);
        this.hideLoading();
        this.showError('Site yüklenirken hata oluştu. Lütfen tekrar deneyin.');
    }

    onNewWindow(event) {
        // Yeni pencere açılmasını engelle, aynı pencerede aç
        event.preventDefault();
        this.webview.src = this.proxyUrl + encodeURIComponent(event.url);
    }

    onWebviewLoad() {
        console.log('A101 başarıyla yüklendi');
        this.hideLoading();
        this.hideError();
        
        // TV için site optimizasyonu
        this.optimizeForTV();
    }

    onWebviewError(error) {
        console.error('A101 yükleme hatası:', error);
        this.hideLoading();
        this.showError('A101 sitesine bağlanılamadı. İnternet bağlantınızı kontrol edin.');
    }

    onNewWindow(event) {
        // Yeni pencere yerine aynı webview'da aç
        event.preventDefault();
        this.webview.src = this.proxyUrl + encodeURIComponent(event.url);
    }

    optimizeForTV() {
        // A101 sitesi için TV optimizasyonu
        const tvOptimizationScript = `
            // TV için CSS optimizasyonu
            var tvStyles = document.createElement('style');
            tvStyles.innerHTML = \`
                * {
                    -webkit-user-select: none !important;
                    user-select: none !important;
                }
                
                body {
                    font-size: 16px !important;
                    line-height: 1.5 !important;
                    zoom: 1.1;
                }
                
                a, button, input, select, [onclick], .product-item, .category-item {
                    outline: none !important;
                    border: 3px solid transparent !important;
                    transition: all 0.3s ease !important;
                    cursor: pointer !important;
                }
                
                .tv-focused {
                    border: 4px solid #FF6B35 !important;
                    background: rgba(255, 107, 53, 0.15) !important;
                    transform: scale(1.03) !important;
                    box-shadow: 0 0 20px rgba(255, 107, 53, 0.7) !important;
                    z-index: 999 !important;
                    position: relative !important;
                }
                
                .product-card, .product-item {
                    min-height: 100px !important;
                    padding: 12px !important;
                    margin: 8px !important;
                }
                
                .category-menu a {
                    padding: 15px !important;
                    font-size: 18px !important;
                }
                
                img {
                    max-width: 100% !important;
                    height: auto !important;
                }
                
                /* A101 özel seçiciler */
                .prd, .product, [class*="product"] {
                    min-height: 120px !important;
                    border: 2px solid transparent !important;
                }
            \`;
            document.head.appendChild(tvStyles);
            
            // Tıklanabilir elementleri hazırla
            function setupTVNavigation() {
                var focusableSelectors = [
                    'a', 'button', 'input', 'select', 
                    '[onclick]', '.product', '.prd', 
                    '.category-item', '.menu-item',
                    '[class*="product"]', '[class*="category"]'
                ];
                
                var focusableElements = document.querySelectorAll(focusableSelectors.join(', '));
                
                focusableElements.forEach(function(el, index) {
                    el.setAttribute('tabindex', index + 1);
                    el.setAttribute('data-tv-index', index);
                });
                
                // İlk elementi odakla
                if (focusableElements.length > 0) {
                    focusableElements[0].classList.add('tv-focused');
                    focusableElements[0].scrollIntoView({block: 'center'});
                    window.currentTVFocus = 0;
                }
                
                window.totalTVElements = focusableElements.length;
            }
            
            // Navigasyon fonksiyonları
            window.updateTVFocus = function(newIndex) {
                var elements = document.querySelectorAll('[data-tv-index]');
                
                // Önceki focus temizle
                elements.forEach(el => el.classList.remove('tv-focused'));
                
                if (elements[newIndex]) {
                    elements[newIndex].classList.add('tv-focused');
                    elements[newIndex].scrollIntoView({
                        behavior: 'smooth',
                        block: 'center'
                    });
                    window.currentTVFocus = newIndex;
                }
            };
            
            // Setup'ı çalıştır
            setupTVNavigation();
            
            // Sayfa değiştiğinde yeniden setup
            var observer = new MutationObserver(function(mutations) {
                mutations.forEach(function(mutation) {
                    if (mutation.addedNodes.length > 0) {
                        setTimeout(setupTVNavigation, 500);
                    }
                });
            });
            
            observer.observe(document.body, {
                childList: true,
                subtree: true
            });
        `;

        try {
            this.webview.executeScript({code: tvOptimizationScript});
        } catch(e) {
            console.error('TV optimization failed:', e);
        }
    }

    // Remote control actions
    navigateLeft() {
        this.executeInWebview(`
            if (typeof window.currentTVFocus !== 'undefined') {
                var elements = document.querySelectorAll('[data-tv-index]');
                var newIndex = Math.max(0, window.currentTVFocus - 1);
                window.updateTVFocus(newIndex);
            }
        `);
    }

    navigateRight() {
        this.executeInWebview(`
            if (typeof window.currentTVFocus !== 'undefined') {
                var elements = document.querySelectorAll('[data-tv-index]');
                var newIndex = Math.min(elements.length - 1, window.currentTVFocus + 1);
                window.updateTVFocus(newIndex);
            }
        `);
    }

    scrollUp() {
        this.executeInWebview('window.scrollBy(0, -150);');
    }

    scrollDown() {
        this.executeInWebview('window.scrollBy(0, 150);');
    }

    clickFocused() {
        this.executeInWebview(`
            var focused = document.querySelector('.tv-focused');
            if (focused) {
                focused.click();
            }
        `);
    }

    goBack() {
        if (this.navigationHistory.length > 0) {
            const previousUrl = this.navigationHistory.pop();
            this.webview.src = this.proxyUrl + encodeURIComponent(previousUrl);
        }
    }

    goForward() {
        // Browser forward functionality
        this.executeInWebview('history.forward();');
    }

    refresh() {
        this.webview.reload();
    }

    goHome() {
        this.navigationHistory.push(this.currentUrl);
        this.currentUrl = this.baseUrl;
        this.webview.src = this.proxyUrl + encodeURIComponent(this.baseUrl);
        this.updateUrlDisplay();
    }

    toggleGuide() {
        this.controlGuide.classList.toggle('hidden');
    }

    toggleZoom() {
        this.executeInWebview(`
            if (document.body.style.zoom === '1.2') {
                document.body.style.zoom = '1';
            } else {
                document.body.style.zoom = '1.2';
            }
        `);
    }

    showMenu() {
        // Gelişmiş menu gösterimi
        alert('Menu - Gelecek versiyonda eklenecek özellikler için');
    }

    // Utility functions
    executeInWebview(code) {
        try {
            this.webview.executeScript({code: code});
        } catch(e) {
            console.error('Script execution failed:', e);
        }
    }

    showLoading() {
        this.loadingScreen.classList.remove('hidden');
    }

    hideLoading() {
        this.loadingScreen.classList.add('hidden');
    }

    showError(message) {
        document.getElementById('error-message').textContent = message;
        this.errorScreen.classList.remove('hidden');
    }

    hideError() {
        this.errorScreen.classList.add('hidden');
    }

    updateUrlDisplay() {
        this.currentUrlDisplay.textContent = this.currentUrl.replace('https://', '');
    }
}

// Uygulamayı başlat
new A101TVApp();