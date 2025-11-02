// Система аутентификации и управления пользователями
class AuthSystem {
    constructor() {
        this.currentUser = null;
        this.users = JSON.parse(localStorage.getItem('yarnpinterest_users')) || [];
        this.savedPins = JSON.parse(localStorage.getItem('yarnpinterest_saved_pins')) || {};
        this.init();
    }

    init() {
        // Проверяем, есть ли активная сессия
        const savedUser = localStorage.getItem('yarnpinterest_current_user');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.updateUI();
        }
    }

    // Регистрация нового пользователя
    register(name, email, password) {
        // Проверяем, нет ли уже пользователя с таким email
        if (this.users.find(user => user.email === email)) {
            throw new Error('Пользователь с таким email уже существует');
        }

        // Создаем нового пользователя
        const newUser = {
            id: Date.now().toString(),
            name,
            email,
            password, // В реальном приложении пароль должен быть хэширован!
            avatar: name.charAt(0).toUpperCase(),
            joined: new Date().toISOString()
        };

        this.users.push(newUser);
        this.saveUsers();

        // Автоматически входим после регистрации
        this.login(email, password);
        return newUser;
    }

    // Вход пользователя
    login(email, password) {
        const user = this.users.find(u => u.email === email && u.password === password);
        if (!user) {
            throw new Error('Неверный email или пароль');
        }

        this.currentUser = user;
        localStorage.setItem('yarnpinterest_current_user', JSON.stringify(user));
        this.updateUI();
       
        return user;
    }

    // Демо-вход
    demoLogin() {
        const demoUser = {
            id: 'demo',
            name: 'Демо Пользователь',
            email: 'demo@yarnpinterest.by',
            avatar: 'Д',
            joined: new Date().toISOString()
        };

        this.currentUser = demoUser;
        localStorage.setItem('yarnpinterest_current_user', JSON.stringify(demoUser));
        this.updateUI();
       
        return demoUser;
    }

    // Выход пользователя
    logout() {
        if (this.currentUser) {
           
        }
        
        this.currentUser = null;
        localStorage.removeItem('yarnpinterest_current_user');
        this.updateUI();
        this.hideUserDropdown();
        
        // Показываем все пины после выхода
        if (typeof showAllPins === 'function') {
            showAllPins();
        }
    }

    // Сохранение пина
    savePin(pinId) {
        if (!this.currentUser) {
            this.showNotification('Войдите в аккаунт, чтобы сохранять пины', 'error');
            return false;
        }

        if (!this.savedPins[this.currentUser.id]) {
            this.savedPins[this.currentUser.id] = [];
        }

        // Проверяем, не сохранен ли уже пин
        if (!this.savedPins[this.currentUser.id].includes(pinId)) {
            this.savedPins[this.currentUser.id].push(pinId);
            this.saveSavedPins();
            this.showNotification('Пин сохранен!');
            return true;
        }
        return false;
    }

    // Удаление пина из сохраненных
    unsavePin(pinId) {
        if (!this.currentUser || !this.savedPins[this.currentUser.id]) {
            return false;
        }

        const index = this.savedPins[this.currentUser.id].indexOf(pinId);
        if (index > -1) {
            this.savedPins[this.currentUser.id].splice(index, 1);
            this.saveSavedPins();
            this.showNotification('Пин удален из сохраненных');
            return true;
        }
        return false;
    }

    // Проверка, сохранен ли пин
    isPinSaved(pinId) {
        return this.currentUser && 
               this.savedPins[this.currentUser.id] && 
               this.savedPins[this.currentUser.id].includes(pinId);
    }

    // Получение сохраненных пинов
    getSavedPins() {
        if (!this.currentUser || !this.savedPins[this.currentUser.id]) {
            return [];
        }
        return this.savedPins[this.currentUser.id];
    }

    // Обновление интерфейса
    updateUI() {
        const authBtn = document.getElementById('authBtn');
        const userMenu = document.querySelector('.user-menu');
        const userAvatar = document.getElementById('userAvatar');
        const userAvatarDropdown = document.getElementById('userAvatarDropdown');
        const userNameDropdown = document.getElementById('userNameDropdown');
        const userEmailDropdown = document.getElementById('userEmailDropdown');

        if (this.currentUser) {
            // Пользователь вошел
            authBtn.style.display = 'none';
            userMenu.style.display = 'block';
            userAvatar.textContent = this.currentUser.avatar;
            userAvatarDropdown.textContent = this.currentUser.avatar;
            userNameDropdown.textContent = this.currentUser.name;
            userEmailDropdown.textContent = this.currentUser.email;
        } else {
            // Пользователь не вошел
            authBtn.style.display = 'block';
            userMenu.style.display = 'none';
        }
    }

    // Показать/скрыть выпадающее меню пользователя
    toggleUserDropdown() {
        const dropdown = document.getElementById('userDropdown');
        if (dropdown) {
            dropdown.classList.toggle('show');
        }
    }

    hideUserDropdown() {
        const dropdown = document.getElementById('userDropdown');
        if (dropdown) {
            dropdown.classList.remove('show');
        }
    }

    // Показать уведомление
    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;

        document.body.appendChild(notification);

        // Показываем уведомление
        setTimeout(() => notification.classList.add('show'), 100);

        // Убираем уведомление через 3 секунды
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    // Сохранение данных в localStorage
    saveUsers() {
        localStorage.setItem('yarnpinterest_users', JSON.stringify(this.users));
    }

    saveSavedPins() {
        localStorage.setItem('yarnpinterest_saved_pins', JSON.stringify(this.savedPins));
    }
}

// Инициализация системы аутентификации
const authSystem = new AuthSystem();

// Обработчики для модального окна авторизации
document.addEventListener('DOMContentLoaded', function() {
    const authModal = document.getElementById('authModal');
    const authBtn = document.getElementById('authBtn');
    const closeAuthModal = document.getElementById('closeAuthModal');
    const authTabs = document.querySelectorAll('.auth-tab');
    const authForms = document.querySelectorAll('.auth-form');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const demoLoginBtn = document.getElementById('demoLoginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const userAvatar = document.getElementById('userAvatar');

    // Открытие модального окна авторизации
    if (authBtn) {
        authBtn.addEventListener('click', () => {
            authModal.style.display = 'flex';
        });
    }

    // Закрытие модального окна авторизации
    if (closeAuthModal) {
        closeAuthModal.addEventListener('click', () => {
            authModal.style.display = 'none';
        });
    }

    // Переключение между вкладками входа и регистрации
    authTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            // Обновляем активную вкладку
            authTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Показываем соответствующую форму
            authForms.forEach(form => {
                form.classList.remove('active');
                if (form.id === `${tabName}Form`) {
                    form.classList.add('active');
                }
            });
        });
    });

    // Обработка формы входа
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            try {
                authSystem.login(email, password);
                authModal.style.display = 'none';
                loginForm.reset();
            } catch (error) {
                authSystem.showNotification(error.message, 'error');
            }
        });
    }

    // Обработка формы регистрации
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('registerName').value;
            const email = document.getElementById('registerEmail').value;
            const password = document.getElementById('registerPassword').value;
            const confirmPassword = document.getElementById('registerConfirmPassword').value;
            
            if (password !== confirmPassword) {
                authSystem.showNotification('Пароли не совпадают', 'error');
                return;
            }
            
            try {
                authSystem.register(name, email, password);
                authModal.style.display = 'none';
                registerForm.reset();
            } catch (error) {
                authSystem.showNotification(error.message, 'error');
            }
        });
    }

    // Демо-вход
    if (demoLoginBtn) {
        demoLoginBtn.addEventListener('click', function() {
            authSystem.demoLogin();
            authModal.style.display = 'none';
        });
    }

    // Выход из аккаунта
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            authSystem.logout();
        });
    }

    // Открытие/закрытие выпадающего меню пользователя
    if (userAvatar) {
        userAvatar.addEventListener('click', function(e) {
            e.stopPropagation();
            authSystem.toggleUserDropdown();
        });
    }

    // Закрытие выпадающего меню при клике вне его
    document.addEventListener('click', function() {
        authSystem.hideUserDropdown();
    });

    // Закрытие модального окна при клике вне его
    window.addEventListener('click', function(e) {
        if (e.target === authModal) {
            authModal.style.display = 'none';
        }
    });
});