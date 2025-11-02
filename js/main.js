// Функция для создания карточек
function createPins() {
    const pinsGrid = document.getElementById('pinsGrid');
    
    if (!pinsGrid) return;
    
    pinsGrid.innerHTML = '';
    
    pinsData.forEach(pin => {
        const pinElement = document.createElement('div');
        pinElement.className = 'pin';
        pinElement.setAttribute('data-id', pin.id);
        
        const isSaved = authSystem.isPinSaved(pin.id);
        
        pinElement.innerHTML = `
            <div class="pin-image ${pin.type}">
                <div class="pin-image-content">${pin.title}</div>
                <div class="pin-actions">
                    <div class="pin-action">
                        <i class="fas fa-external-link-alt"></i>
                    </div>
                    <div class="pin-action">
                        <i class="fas fa-ellipsis-h"></i>
                    </div>
                </div>
                <button class="save-btn ${isSaved ? 'saved' : ''}" onclick="toggleSavePin(${pin.id}, event)">
                    <i class="${isSaved ? 'fas' : 'far'} fa-bookmark"></i> ${isSaved ? 'Сохранено' : 'Сохранить'}
                </button>
            </div>
            <div class="pin-info">
                <div class="pin-title">${pin.title}</div>
                <div class="pin-meta">
                    <span>${pin.author}</span>
                    <span><i class="fas fa-heart"></i> ${pin.likes}</span>
                </div>
            </div>
        `;
        
        pinsGrid.appendChild(pinElement);
        
        // Добавляем обработчик клика для открытия модального окна
        pinElement.addEventListener('click', (e) => {
            if (!e.target.closest('.pin-actions') && !e.target.closest('.save-btn')) {
                openPinModal(pin);
            }
        });
    });
}

// Функция для переключения сохранения пина
function toggleSavePin(pinId, event) {
    event.stopPropagation();
    
    if (authSystem.isPinSaved(pinId)) {
        authSystem.unsavePin(pinId);
        event.target.innerHTML = '<i class="far fa-bookmark"></i> Сохранить';
        event.target.classList.remove('saved');
    } else {
        if (authSystem.savePin(pinId)) {
            event.target.innerHTML = '<i class="fas fa-bookmark"></i> Сохранено';
            event.target.classList.add('saved');
        }
    }
}

// Функция для показа сохраненных пинов
function showSavedPins() {
    const mainGrid = document.getElementById('pinsGrid');
    const savedSection = document.getElementById('savedSection');
    const savedPinsGrid = document.getElementById('savedPinsGrid');
    
    if (!mainGrid || !savedSection || !savedPinsGrid) return;
    
    const savedPinIds = authSystem.getSavedPins();
    savedPinsGrid.innerHTML = '';
    
    if (savedPinIds.length === 0) {
        savedPinsGrid.innerHTML = '<p class="no-saved-pins">У вас пока нет сохраненных пинов</p>';
    } else {
        savedPinIds.forEach(pinId => {
            const pin = pinsData.find(p => p.id === pinId);
            if (pin) {
                const pinElement = document.createElement('div');
                pinElement.className = 'pin';
                pinElement.setAttribute('data-id', pin.id);
                
                pinElement.innerHTML = `
                    <div class="pin-image ${pin.type}">
                        <div class="pin-image-content">${pin.title}</div>
                        <div class="pin-actions">
                            <div class="pin-action">
                                <i class="fas fa-external-link-alt"></i>
                            </div>
                            <div class="pin-action">
                                <i class="fas fa-ellipsis-h"></i>
                            </div>
                        </div>
                        <button class="save-btn saved" onclick="toggleSavePin(${pin.id}, event)">
                            <i class="fas fa-bookmark"></i> Удалить
                        </button>
                    </div>
                    <div class="pin-info">
                        <div class="pin-title">${pin.title}</div>
                        <div class="pin-meta">
                            <span>${pin.author}</span>
                            <span><i class="fas fa-heart"></i> ${pin.likes}</span>
                        </div>
                    </div>
                `;
                
                savedPinsGrid.appendChild(pinElement);
                
                pinElement.addEventListener('click', (e) => {
                    if (!e.target.closest('.pin-actions') && !e.target.closest('.save-btn')) {
                        openPinModal(pin);
                    }
                });
            }
        });
    }
    
    mainGrid.style.display = 'none';
    savedSection.style.display = 'block';
}

// Функция для показа всех пинов
function showAllPins() {
    const mainGrid = document.getElementById('pinsGrid');
    const savedSection = document.getElementById('savedSection');
    
    if (!mainGrid || !savedSection) return;
    
    mainGrid.style.display = 'grid';
    savedSection.style.display = 'none';
    
    // Пересоздаем пины, чтобы обновить статус сохранения
    createPins();
}

// Функция для открытия модального окна
function openPinModal(pin) {
    const modal = document.getElementById('pinModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalAuthor = document.getElementById('modalAuthor');
    const modalViews = document.getElementById('modalViews');
    const modalLikes = document.getElementById('modalLikes');
    const modalTags = document.getElementById('modalTags');
    const modalSaveBtn = document.getElementById('modalSaveBtn');
    const modalUnsaveBtn = document.getElementById('modalUnsaveBtn');
    
    if (!modal || !modalImage || !modalTitle) return;
    
    // Заполняем модальное окно данными
    modalImage.className = `modal-image ${pin.type}`;
    modalImage.innerHTML = pin.title;
    modalTitle.textContent = pin.title;
    modalDescription.textContent = pin.description;
    modalAuthor.textContent = pin.author;
    modalViews.textContent = pin.views;
    modalLikes.textContent = pin.likes;
    
    // Очищаем и добавляем теги
    modalTags.innerHTML = '';
    pin.tags.forEach(tag => {
        const tagElement = document.createElement('div');
        tagElement.className = 'modal-tag';
        tagElement.textContent = tag;
        modalTags.appendChild(tagElement);
    });
    
    // Обновляем кнопки сохранения
    const isSaved = authSystem.isPinSaved(pin.id);
    if (isSaved) {
        modalSaveBtn.style.display = 'none';
        modalUnsaveBtn.style.display = 'block';
    } else {
        modalSaveBtn.style.display = 'block';
        modalUnsaveBtn.style.display = 'none';
    }
    
    // Обработчики для кнопок сохранения в модальном окне
    modalSaveBtn.onclick = () => {
        if (authSystem.savePin(pin.id)) {
            modalSaveBtn.style.display = 'none';
            modalUnsaveBtn.style.display = 'block';
            // Обновляем кнопку на карточке
            const pinElement = document.querySelector(`.pin[data-id="${pin.id}"] .save-btn`);
            if (pinElement) {
                pinElement.innerHTML = '<i class="fas fa-bookmark"></i> Сохранено';
                pinElement.classList.add('saved');
            }
        }
    };
    
    modalUnsaveBtn.onclick = () => {
        if (authSystem.unsavePin(pin.id)) {
            modalUnsaveBtn.style.display = 'none';
            modalSaveBtn.style.display = 'block';
            // Обновляем кнопку на карточке
            const pinElement = document.querySelector(`.pin[data-id="${pin.id}"] .save-btn`);
            if (pinElement) {
                pinElement.innerHTML = '<i class="far fa-bookmark"></i> Сохранить';
                pinElement.classList.remove('saved');
            }
        }
    };
    
    // Показываем модальное окно
    modal.style.display = 'flex';
    
    // Если это карточка калькулятора, открываем калькулятор
    if (pin.type === 'calculator') {
        setTimeout(() => {
            if (typeof openCalculator === 'function') {
                openCalculator();
            }
            modal.style.display = 'none';
        }, 500);
    }
}

// Закрытие модального окна
function setupModalClose() {
    const closeModal = document.getElementById('closeModal');
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            document.getElementById('pinModal').style.display = 'none';
        });
    }
    
    // Закрытие модального окна при клике вне его
    window.addEventListener('click', (event) => {
        const modal = document.getElementById('pinModal');
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Настройка категорий
function setupCategories() {
    document.querySelectorAll('.category').forEach(category => {
        category.addEventListener('click', function() {
            document.querySelectorAll('.category').forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            
            // Здесь можно добавить фильтрацию по категориям
            const categoryType = this.getAttribute('data-category');
            // Реализация фильтрации будет добавлена позже
        });
    });
}

// Настройка навигации
function setupNavigation() {
    const homeBtn = document.getElementById('homeBtn');
    const savedPinsBtn = document.getElementById('savedPinsBtn');
    
    if (homeBtn) {
        homeBtn.addEventListener('click', showAllPins);
    }
    
    if (savedPinsBtn) {
        savedPinsBtn.addEventListener('click', () => {
            if (authSystem.currentUser) {
                showSavedPins();
            } else {
                authSystem.showNotification('Войдите в аккаунт, чтобы просматривать сохраненные пины', 'error');
                document.getElementById('authModal').style.display = 'flex';
            }
        });
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    createPins();
    setupModalClose();
    setupCategories();
    setupNavigation();
    
    // Обновляем интерфейс при изменении состояния авторизации
    if (authSystem && authSystem.updateUI) {
        authSystem.updateUI();
    }
});