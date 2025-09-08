// scripts.js - Versão melhorada
document.addEventListener('DOMContentLoaded', function () {
    // Configuração do carrossel
    const carrossel = document.querySelector('.carrossel');
    const slides = document.querySelectorAll('.slide');
    const btnAnterior = document.querySelector('.btn-anterior');
    const btnProximo = document.querySelector('.btn-proximo');
    const indicadores = document.querySelectorAll('.indicador');

    let indiceAtual = 0;
    const totalSlides = slides.length;
    let intervaloCarrossel;

    // Atualiza a posição do carrossel
    function atualizarCarrossel() {
        carrossel.style.transform = `translateX(-${indiceAtual * 100}%)`;

        // Atualiza indicadores
        indicadores.forEach((indicador, index) => {
            if (index === indiceAtual) {
                indicador.classList.add('ativo');
            } else {
                indicador.classList.remove('ativo');
            }
        });
    }

    // Navega para o slide anterior
    function slideAnterior() {
        indiceAtual = (indiceAtual === 0) ? totalSlides - 1 : indiceAtual - 1;
        atualizarCarrossel();
        reiniciarAutoPlay();
    }

    // Navega para o próximo slide
    function proximoSlide() {
        indiceAtual = (indiceAtual === totalSlides - 1) ? 0 : indiceAtual + 1;
        atualizarCarrossel();
        reiniciarAutoPlay();
    }

    // Inicia o auto-play
    function iniciarAutoPlay() {
        intervaloCarrossel = setInterval(proximoSlide, 5000);
    }

    // Reinicia o auto-play
    function reiniciarAutoPlay() {
        clearInterval(intervaloCarrossel);
        iniciarAutoPlay();
    }

    // Event listeners para navegação
    btnAnterior.addEventListener('click', slideAnterior);
    btnProximo.addEventListener('click', proximoSlide);

    // Adiciona navegação por clique nos indicadores
    indicadores.forEach((indicador, index) => {
        indicador.addEventListener('click', () => {
            indiceAtual = index;
            atualizarCarrossel();
            reiniciarAutoPlay();
        });
    });

    // Navegação por teclado
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            slideAnterior();
        } else if (e.key === 'ArrowRight') {
            proximoSlide();
        }
    });

    // Navegação por swipe em dispositivos touch
    let touchStartX = 0;
    let touchEndX = 0;

    carrossel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        clearInterval(intervaloCarrossel); // Pausa auto-play durante o swipe
    });

    carrossel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
        iniciarAutoPlay(); // Retoma auto-play após o swipe
    });

    function handleSwipe() {
        const diff = touchStartX - touchEndX;
        const swipeThreshold = 50;

        if (diff > swipeThreshold) {
            // Swipe para a esquerda - próximo slide
            proximoSlide();
        } else if (diff < -swipeThreshold) {
            // Swipe para a direita - slide anterior
            slideAnterior();
        }
    }

    // Inicia o auto-play
    iniciarAutoPlay();

    // Pausa auto-play quando o mouse está sobre o carrossel
    carrossel.addEventListener('mouseenter', () => {
        clearInterval(intervaloCarrossel);
    });

    // Retoma auto-play quando o mouse sai do carrossel
    carrossel.addEventListener('mouseleave', iniciarAutoPlay);

        // Configuração do formulário de contato - FormSubmit
    const contactForm = document.getElementById('contactForm');
    const statusMessage = document.getElementById('statusMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            
            // Validação básica
            if (!validateForm()) {
                return;
            }
            
            // Mostrar estado de carregamento
            showStatus('Enviando sua mensagem...', 'loading');
            
            // Enviar o formulário via FormSubmit
            const formData = new FormData(contactForm);
            
            fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            })
            .then(response => {
                if (response.ok) {
                    showStatus('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
                    contactForm.reset();
                } else {
                    throw new Error('Erro no servidor');
                }
            })
            .catch(error => {
                showStatus('Houve um problema ao enviar sua mensagem. Tente novamente mais tarde.', 'error');
                console.error('Error:', error);
            });
        });

        function validateForm() {
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            if (!name || !email || !subject || !message) {
                showStatus('Por favor, preencha todos os campos obrigatórios.', 'error');
                return false;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showStatus('Por favor, insira um endereço de e-mail válido.', 'error');
                return false;
            }

            return true;
        }

        function showStatus(message, type) {
            statusMessage.textContent = message;
            statusMessage.className = 'status-message';

            if (type === 'loading') {
                statusMessage.style.display = 'block';
                statusMessage.style.background = '#d1ecf1';
                statusMessage.style.color = '#0c5460';
            } else if (type === 'success') {
                statusMessage.classList.add('success');
            } else if (type === 'error') {
                statusMessage.classList.add('error');
            }

            // Rolagem suave para a mensagem de status
            statusMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        // Máscara para telefone (mantida do código original)
        const phoneInput = document.getElementById('phone');
        if (phoneInput) {
            phoneInput.addEventListener('input', function (e) {
                let value = e.target.value.replace(/\D/g, '');

                if (value.length > 11) {
                    value = value.slice(0, 11);
                }

                if (value.length > 0) {
                    value = value.replace(/^(\d{2})(\d)/g, '($1) $2');

                    if (value.length > 10) {
                        value = value.replace(/(\d{5})(\d)/, '$1-$2');
                    } else {
                        value = value.replace(/(\d{4})(\d)/, '$1-$2');
                    }
                }

                e.target.value = value;
            });
        }
    }

    // Adiciona smooth scrolling para links âncora
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

    // Função para copiar chave PIX
    function copiarChavePix() {
        const chavePix = "contato@estabelecimento.com";
        
        navigator.clipboard.writeText(chavePix).then(() => {
            // Mostrar mensagem de sucesso
            alert("Chave PIX copiada com sucesso!");
        }).catch(err => {
            console.error('Erro ao copiar texto: ', err);
            // Fallback para navegadores mais antigos
            const textArea = document.createElement("textarea");
            textArea.value = chavePix;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand("copy");
            document.body.removeChild(textArea);
            alert("Chave PIX copiada com sucesso!");
        });
    }

    // Configuração SIMPLIFICADA do formulário de contato
const contactForm = document.getElementById('contactForm');
const statusMessage = document.getElementById('statusMessage');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        
        // Mostrar estado de carregamento
        statusMessage.textContent = 'Enviando sua mensagem...';
        statusMessage.style.display = 'block';
        statusMessage.className = 'status-message';
        statusMessage.style.background = '#d1ecf1';
        statusMessage.style.color = '#0c5460';
        
        // Simular envio (substituirá pelo FormSubmit posteriormente)
        setTimeout(() => {
            statusMessage.textContent = 'Mensagem enviada com sucesso! Entraremos em contato em breve.';
            statusMessage.className = 'status-message success';
            contactForm.reset();
        }, 1500);
    });
}