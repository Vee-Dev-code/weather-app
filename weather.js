const button = document.getElementById('weather');

button.addEventListener('click', async ()=>{
        const search = document.querySelector('#search');
        const result = document.querySelector('#result');

        const city = search.value.trim();

         if(!city || city === ""){
        result.innerHTML = "<p> please enter a valid city</p>";
        return;
    }
    result.innerHTML = "<p>Loading...</p>";

    try{
        const Api =  "3b27ad075c8373d0e1efb73bd835b12a"
        
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${Api}&units=metric`;
        

        const response = await fetch(url);

        const data = await response.json();
        console.log(data);

        if(data.cod !==200 && data.cod !== "200"){
            result.innerHTML = "<p>City not found</p>"
            return;
        }
        result.innerHTML = `<h2>${data.name}</h2>
        <p>Temperature:${data.main.temp}&deg;C</P>
        <p>Weather:${data.weather[0].description}</p>
        <p>Wind Speed: ${data.wind.speed} m/s</p>
        <p>Humidity: ${data.main.humidity}%`;
        
    }catch(error){
        result.innerHTML = "<p>Network error. Try again later </p>";

    }
    

});


