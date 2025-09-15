const prevButton = document.getElementById('prev');
const nextButton = document.getElementById('next');
const container = document.querySelector('.container');
const items = container.querySelectorAll('.list .item');
const indicator = document.querySelector('.indicators');
const dots = indicator.querySelectorAll('ul li');
const list = container.querySelector('.list');

let active = 0;
const firstPosition = 0;
const lastPosition = items.length - 1;

function moveSlider(direction) {
    // Define a direção da animação no CSS
    list.style.setProperty('--calculation', direction);

    // Remove a classe 'active' do item e do indicador atuais
    items[active].classList.remove('active');
    dots[active].classList.remove('active');

    // Calcula o próximo índice ativo
    if (direction === 1) {
        active = active + 1 > lastPosition ? 0 : active + 1;
    } else {
        active = active - 1 < firstPosition ? lastPosition : active - 1;
    }

    // Ativa o novo item e indicador
    items[active].classList.add('active');
    dots[active].classList.add('active');
    indicator.querySelector('.number').innerText = '0' + (active + 1);
}

nextButton.onclick = () => moveSlider(1);
prevButton.onclick = () => moveSlider(-1);
