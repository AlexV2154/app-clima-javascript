let api_key = 'b6e20dae7bad1fc1a5799945a00ced8c'

//Evento al buscar ciudad
document.getElementById('botonBusqueda').addEventListener('click', ()=>{
    let ciudad = document.getElementById('ciudadEntrada').value
    if(ciudad){
        fetchDatosClima(ciudad)
    }
})

function fetchDatosClima(ciudad){
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${api_key}`)
    .then(data => data.json())
    .then(data => mostrarDatosClima(data))
}

function mostrarDatosClima(data){
    console.log(data)
    const divdatosClima = document.getElementById('datosClima')
    divdatosClima.innerHTML = ''

    const ciudadNombre = data.name
    const temperatura = data.main.temp
    const icono = data.weather[0].icon
    const description = data.weather[0].description

    const ciudadTitulo = document.createElement('h2')
    ciudadTitulo.textContent = ciudadNombre

    const ciudadTemp = document.createElement('p')
    ciudadTemp.textContent = `Temperatura: ${(temperatura - 273.15).toFixed(2)} °C`

    const iconoInfo = document.createElement('img')
    iconoInfo.src = `https://openweathermap.org/img/wn/${icono}@2x.png`

    const ciudadDesc = document.createElement('p')
    ciudadDesc.textContent = `Descripción: ${description}`

    divdatosClima.appendChild(ciudadTitulo)
    divdatosClima.appendChild(ciudadTemp)
    divdatosClima.appendChild(iconoInfo)
    divdatosClima.appendChild(ciudadDesc)

    
}