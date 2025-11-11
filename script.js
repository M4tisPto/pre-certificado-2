const loginBtn = document.getElementById('logInBtn')
const bell = new Audio('sounds/NotebookCollect.wav')
const click = new Audio('sounds/ItemPickup.wav')
const wow = new Audio('sounds/BAL_Wow.wav')
const rentBtn = document.querySelectorAll('#rentBtn')
const navbarText = document.querySelectorAll('#navbar h3')
const textChange = document.getElementById('textChange')
loginBtn.addEventListener('click', function() {
    bell.play()
    alert('Inicio de Sesión exitoso')
    bell.currentTime = 0
    bell.volume = 1.5
}, {once: true})

navbarText.forEach(function(item) {
    item.addEventListener('click', function() {
        click.play()
        click.currentTime = 0
        click.volume = 0.5
        textChange.textContent = item.textContent
        textChange.style.fontSize = '3.4em'
        textChange.style.fontWeight = 'bold'
    })
})

rentBtn.forEach(function(button) {
    button.addEventListener('click', function() {
        wow.play()
        wow.currentTime = 0
        wow.volume = 0.7
        button.textContent = 'No disponible'
        button.style.backgroundColor = '#ff1111ff'
        button.style.color = 'white'
        button.disable = true
        button.style.opacity = '0.6'
        button.style.cursor = 'not-allowed'
    }, {once: true})
})
