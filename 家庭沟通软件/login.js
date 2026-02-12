document.addEventListener('DOMContentLoaded', function() {
    const loginModal = document.getElementById('login-modal');
    const closeButton = document.getElementById('close-button');
    const registerLink = document.getElementById('register-link');
    const submitButton = document.getElementById('submit-button');
    const submitIcon = document.getElementById('submit-icon');
    const confirmPasswordGroup = document.getElementById('confirm-password-group');
    const formTitle = document.getElementById('form-title');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    
    let isRegisterMode = false;
    
    // 关闭模态窗口
    closeButton.addEventListener('click', function() {
        loginModal.classList.remove('show');
    });
    
    // 点击模态窗口外部关闭
    loginModal.addEventListener('click', function(e) {
        if (e.target === loginModal) {
            loginModal.classList.remove('show');
        }
    });
    
    // 注册链接点击事件
    registerLink.addEventListener('click', function() {
        if (isRegisterMode) {
            switchToLoginMode();
        } else {
            switchToRegisterMode();
        }
    });
    
    // 提交按钮点击事件
    submitButton.addEventListener('click', function() {
        // 这里可以添加登录或注册的逻辑
        if (isRegisterMode) {
            // 注册逻辑
            alert('注册成功！');
        } else {
            // 登录逻辑
            alert('登录成功！');
        }
        loginModal.classList.remove('show');
    });
    
    function switchToRegisterMode() {
        isRegisterMode = true;
        
        confirmPasswordGroup.style.display = 'block';
        formTitle.textContent = '创建账户';
        submitButton.classList.add('rotate');
        
        usernameInput.placeholder = '创建一个用户名';
        passwordInput.placeholder = '创建一个密码';
        
        setTimeout(() => {
            submitButton.classList.remove('rotate');
            submitIcon.innerHTML = '<polyline points="20 6 9 17 4 12"></polyline>';
        }, 500);
        
        registerLink.textContent = '返回登录';
    }
    
    function switchToLoginMode() {
        isRegisterMode = false;
        
        confirmPasswordGroup.style.display = 'none';
        formTitle.textContent = '欢迎回来';
        submitButton.classList.add('rotate');
        
        usernameInput.placeholder = '请输入用户名';
        passwordInput.placeholder = '请输入密码';
        
        setTimeout(() => {
            submitButton.classList.remove('rotate');
            submitIcon.innerHTML = '<line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline>';
        }, 500);
        
        registerLink.textContent = '还没有？注册一个';
    }

    // 添加转动动画的CSS
    const style = document.createElement('style');
    style.textContent = `
        .submit-button.rotate {
            animation: rotateButton 0.5s ease-in-out;
        }
        
        @keyframes rotateButton {
            0% {
                transform: rotate(0deg) scale(1);
            }
            50% {
                transform: rotate(180deg) scale(1.1);
            }
            100% {
                transform: rotate(360deg) scale(1);
            }
        }
    `;
    document.head.appendChild(style);
    
    // 暴露打开模态窗口的函数
    window.openLoginModal = function() {
        loginModal.classList.add('show');
    };
});