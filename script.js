let currentSlide = 0;
const totalSlides = 5;

function updateSlides() {
    for (let i = 0; i < totalSlides; i++) {
        const slide = document.getElementById('slide-' + i);
        slide.classList.remove('ativo');

        if (i === currentSlide) {
            slide.classList.add('ativo');
        }
    }

    document.getElementById('prevBtn').disabled = currentSlide === 0;
    document.getElementById('nextBtn').disabled = currentSlide === totalSlides - 1;
    document.getElementById('progressText').innerText = 'Pergunta ' + (currentSlide + 1) + '/' + totalSlides;
}

function navigate(direction) {
    currentSlide = currentSlide + direction;

    if (currentSlide < 0) {
        currentSlide = 0;
    }

    if (currentSlide > totalSlides - 1) {
        currentSlide = totalSlides - 1;
    }

    updateSlides();
}

function selectOption(slideIndex, botaoClicado) {
    const slideAtual = document.getElementById('slide-' + slideIndex);
    const botoes = slideAtual.querySelectorAll('.botao-opcao');

    for (let i = 0; i < botoes.length; i++) {
        botoes[i].classList.remove('selecionado');
    }

    botaoClicado.classList.add('selecionado');

    setTimeout(function() {
        if (currentSlide < totalSlides - 1) {
            navigate(1);
        }
    }, 450);
}

function restartQuiz() {
    currentSlide = 0;

    const botoes = document.querySelectorAll('.botao-opcao');
    for (let i = 0; i < botoes.length; i++) {
        botoes[i].classList.remove('selecionado');
    }

    updateSlides();
}

updateSlides();
