const getColorBtn = document.getElementById("get-color-btn")
const colorInput = document.getElementById("color-main-input")
const modeSelect = document.getElementById("color-mode-select")
const paletteColors = document.getElementById("palette-colors")
const paletteCodes = document.getElementById("palette-codes")
let isTriad = false

let mainColor = renderMainColor()
colorInput.value = '#' + mainColor
const availableMods = [ 
    {name: "monochrome", count: 5}, 
    {name: "monochrome-dark", count: 5}, 
    {name: "monochrome-light", count: 5},
    {name: "analogic", count: 5},
    {name: "complement", count: 2},
    {name: "analogic-complement", count: 5},
    {name: "triad", count: 3},
    ]



//One: generate and render main color
function renderMainColor(){
    return Math.floor(Math.random() * 0xFFFFFF).toString(16).padStart(6, '0')
}

//Two: render mode options for select input
function renderSelection(){
    const modeOption = availableMods.map(option => {
        return `<option value="${option.name}">${option.name.charAt(0).toUpperCase() + option.name.slice(1)}</option>`
    }).join("")
    modeSelect.innerHTML = modeOption
}

//Get colors
function getColorsFromAPI(mode){  
    fetch(`https://www.thecolorapi.com/scheme?hex=${mainColor}&mode=${mode.name}&count=${mode.count}`)
        .then(res => res.json())
        .then(data => {
            console.log(data)
            const arrayOfColors = getColorHexes(data)
            renderUI(arrayOfColors)
        })
}

function getColorHexes(data){
    return data.colors.map(color => color.hex.value)
}

function renderUI(colors){

    paletteColors.innerHTML = colors.map(color => {
        return `<li class="palette-color" style="background: ${color}"></li>`
    }).join("")

    paletteCodes.innerHTML = colors.map(code => {
        return `<li class="palette-code">${code}</li>`
    }).join("")
}

getColorBtn.addEventListener("click", e => {

    e.preventDefault()
    mainColor = colorInput.value.slice(1)
    const arrIndex = availableMods.findIndex(element => element.name === modeSelect.value)

    getColorsFromAPI(availableMods[arrIndex])

})


//Two: render mode options for select input
renderSelection()
getColorsFromAPI(availableMods[0])