const checkboxes = {
    male: document.getElementById('male'),
    female: document.getElementById('female'),
    adult: document.getElementById('adult'),
    good: document.getElementById('good'),
    maleAdult: document.getElementById('male-adult'),
    maleGood: document.getElementById('male-good'),
    femaleAdult: document.getElementById('female-adult'),
    femaleGood: document.getElementById('female-good')
};

const nameKanjiInput = document.getElementById('name-kanji');
const nameKanaInput = document.getElementById('name-kana');
const birthYearSelect = document.getElementById('birth-year');
const birthMonthSelect = document.getElementById('birth-month');
const birthDaySelect = document.getElementById('birth-day');
const phoneSlider = document.getElementById('phone-slider');
const phoneDisplay = document.getElementById('phone-display');

function formatPhoneNumber(value) {
    // 11桁の文字列にする（前ゼロ埋め）
    const phoneStr = String(value).padStart(11, '0');
    // 0XX-XXXX-XXXX形式にフォーマット
    return `${phoneStr.substring(0, 3)}-${phoneStr.substring(3, 7)}-${phoneStr.substring(7, 11)}`;
}

phoneSlider.addEventListener('input', function() {
    phoneDisplay.textContent = formatPhoneNumber(this.value);
});

// リセット
function resetAllInputs() {
    nameKanjiInput.value = '';
    nameKanaInput.value = '';
    
    birthYearSelect.value = '';
    birthMonthSelect.value = '';
    birthDaySelect.value = '';
    
    phoneSlider.value = 0;
    phoneDisplay.textContent = '000-0000-0000';
    
    Object.values(checkboxes).forEach(checkbox => {
        checkbox.checked = false;
    });
    
    alert('不正な文字が検出されました。全ての入力がリセットされました。The information you entered does not appear in the specified format.fck you');
}

// 漢字のみかチェック
function isOnlyKanji(str) {
    if (str === '') return true; 
    const kanjiRegex = /^[\u4E00-\u9FFF\u3400-\u4DBF]+$/;
    return kanjiRegex.test(str);
}

// 半角カタカナのみかチェック
function isOnlyHalfWidthKatakana(str) {
    if (str === '') return true; 
    const halfKanaRegex = /^[\uFF66-\uFF9F]+$/;
    return halfKanaRegex.test(str);
}

nameKanjiInput.addEventListener('input', function() {
    if (!isOnlyKanji(this.value)) {
        resetAllInputs();
    }
});

nameKanaInput.addEventListener('input', function() {
    if (!isOnlyHalfWidthKatakana(this.value)) {
        resetAllInputs();
    }
});

function initializeDateSelects() {
    const yearSelect = document.getElementById('birth-year');
    const monthSelect = document.getElementById('birth-month');
    const daySelect = document.getElementById('birth-day');

    for (let year = 0; year <= 2025; year++) {
        const option = document.createElement('option');
        option.value = year;
        option.textContent = year;
        yearSelect.appendChild(option);
    }

    for (let month = 1; month <= 12; month++) {
        const option = document.createElement('option');
        option.value = month;
        option.textContent = month;
        monthSelect.appendChild(option);
    }

    for (let day = 1; day <= 31; day++) {
        const option = document.createElement('option');
        option.value = day;
        option.textContent = day;
        daySelect.appendChild(option);
    }
}

let isUpdating = false;

// 論理関係を更新する関数
function updateLogic(triggeredCheckbox) {
    if (isUpdating) return;
    isUpdating = true;

    if (triggeredCheckbox === checkboxes.maleAdult) {
        if (checkboxes.maleAdult.checked) {
            checkboxes.male.checked = true;
            checkboxes.adult.checked = true;
            checkboxes.female.checked = false;
            checkboxes.good.checked = false;
        }
    } else if (triggeredCheckbox === checkboxes.maleGood) {
        if (checkboxes.maleGood.checked) {
            checkboxes.male.checked = true;
            checkboxes.good.checked = true;
            checkboxes.female.checked = false;
            checkboxes.adult.checked = false;
        }
    } else if (triggeredCheckbox === checkboxes.femaleAdult) {
        if (checkboxes.femaleAdult.checked) {
            checkboxes.female.checked = true;
            checkboxes.adult.checked = true;
            checkboxes.male.checked = false;
            checkboxes.good.checked = false;
        }
    } else if (triggeredCheckbox === checkboxes.femaleGood) {
        if (checkboxes.femaleGood.checked) {
            checkboxes.female.checked = true;
            checkboxes.good.checked = true;
            checkboxes.male.checked = false;
            checkboxes.adult.checked = false;
        }
    }

    if (triggeredCheckbox === checkboxes.male && checkboxes.male.checked) {
        checkboxes.female.checked = false;
    } else if (triggeredCheckbox === checkboxes.female && checkboxes.female.checked) {
        checkboxes.male.checked = false;
    }

    if (triggeredCheckbox === checkboxes.adult && checkboxes.adult.checked) {
        checkboxes.good.checked = false;
    } else if (triggeredCheckbox === checkboxes.good && checkboxes.good.checked) {
        checkboxes.adult.checked = false;
    }

    // 複合条件の自動更新
    checkboxes.maleAdult.checked = checkboxes.male.checked && checkboxes.adult.checked;
    checkboxes.maleGood.checked = checkboxes.male.checked && checkboxes.good.checked;
    checkboxes.femaleAdult.checked = checkboxes.female.checked && checkboxes.adult.checked;
    checkboxes.femaleGood.checked = checkboxes.female.checked && checkboxes.good.checked;

    isUpdating = false;
}

Object.values(checkboxes).forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        updateLogic(this);
    });
});

initializeDateSelects();
phoneDisplay.textContent = formatPhoneNumber(0);
updateLogic(null);