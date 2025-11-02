// Функции для калькулятора
function openCalculator() {
    document.getElementById('calculatorPanel').classList.add('active');
}

function closeCalculator() {
    document.getElementById('calculatorPanel').classList.remove('active');
}

// Калькулятор петель
document.addEventListener('DOMContentLoaded', function() {
    const calculateBtn = document.getElementById('calculate-btn');
    if (calculateBtn) {
        calculateBtn.addEventListener('click', function() {
            const sampleWidth = parseFloat(document.getElementById('sample-width').value);
            const sampleStitches = parseFloat(document.getElementById('sample-stitches').value);
            const desiredWidth = parseFloat(document.getElementById('desired-width').value);
            
            if (isNaN(sampleWidth) || isNaN(sampleStitches) || isNaN(desiredWidth)) {
                alert('Пожалуйста, заполните все поля корректными числами');
                return;
            }
            
            if (sampleWidth <= 0 || sampleStitches <= 0 || desiredWidth <= 0) {
                alert('Все значения должны быть больше нуля');
                return;
            }
            
            const stitchesPerCm = sampleStitches / sampleWidth;
            const requiredStitches = Math.round(stitchesPerCm * desiredWidth);
            
            document.getElementById('stitches-count').textContent = `Для изделия шириной ${desiredWidth} см вам потребуется набрать примерно ${requiredStitches} петель.`;
            document.getElementById('stitches-result').style.display = 'block';
        });
    }
    
    // Калькулятор рядов
    const calculateRowsBtn = document.getElementById('calculate-rows-btn');
    if (calculateRowsBtn) {
        calculateRowsBtn.addEventListener('click', function() {
            const sampleHeight = parseFloat(document.getElementById('sample-height').value);
            const sampleRows = parseFloat(document.getElementById('sample-rows').value);
            const desiredHeight = parseFloat(document.getElementById('desired-height').value);
            
            if (isNaN(sampleHeight) || isNaN(sampleRows) || isNaN(desiredHeight)) {
                alert('Пожалуйста, заполните все поля корректными числами');
                return;
            }
            
            if (sampleHeight <= 0 || sampleRows <= 0 || desiredHeight <= 0) {
                alert('Все значения должны быть больше нуля');
                return;
            }
            
            const rowsPerCm = sampleRows / sampleHeight;
            const requiredRows = Math.round(rowsPerCm * desiredHeight);
            
            document.getElementById('rows-count').textContent = `Для изделия высотой ${desiredHeight} см вам потребуется провязать примерно ${requiredRows} рядов.`;
            document.getElementById('rows-result').style.display = 'block';
        });
    }
    
    // Калькулятор пряжи
    const calculateYarnBtn = document.getElementById('calculate-yarn-btn');
    if (calculateYarnBtn) {
        calculateYarnBtn.addEventListener('click', function() {
            const yarnLength = parseFloat(document.getElementById('yarn-length').value);
            const yarnWeight = parseFloat(document.getElementById('yarn-weight').value);
            const projectWeight = parseFloat(document.getElementById('project-weight').value);
            
            if (isNaN(yarnLength) || isNaN(yarnWeight) || isNaN(projectWeight)) {
                alert('Пожалуйста, заполните все поля корректными числами');
                return;
            }
            
            if (yarnLength <= 0 || yarnWeight <= 0 || projectWeight <= 0) {
                alert('Все значения должны быть больше нуля');
                return;
            }
            
            const metersPerGram = yarnLength / yarnWeight;
            const requiredMeters = Math.round(metersPerGram * projectWeight);
            const requiredSkeins = Math.ceil(requiredMeters / yarnLength);
            
            document.getElementById('yarn-count').textContent = `Для проекта весом ${projectWeight} г вам потребуется примерно ${requiredMeters} м пряжи (${requiredSkeins} моток${requiredSkeins > 1 ? 'а' : ''}).`;
            document.getElementById('yarn-result').style.display = 'block';
        });
    }
    
    // Переключение вкладок калькулятора
    document.querySelectorAll('.calculator-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            // Убираем активный класс у всех вкладок
            document.querySelectorAll('.calculator-tab').forEach(t => t.classList.remove('active'));
            // Добавляем активный класс текущей вкладке
            this.classList.add('active');
            
            // Скрываем все секции
            document.querySelectorAll('.calculator-section').forEach(section => {
                section.classList.remove('active');
            });
            
            // Показываем нужную секцию
            const tabId = this.getAttribute('data-tab');
            document.getElementById(`${tabId}-section`).classList.add('active');
        });
    });
    
    // Открытие калькулятора по кнопке
    const calculatorBtn = document.getElementById('calculatorBtn');
    if (calculatorBtn) {
        calculatorBtn.addEventListener('click', openCalculator);
    }
    
    // Закрытие калькулятора
    const closeCalculatorBtn = document.getElementById('closeCalculator');
    if (closeCalculatorBtn) {
        closeCalculatorBtn.addEventListener('click', closeCalculator);
    }
});