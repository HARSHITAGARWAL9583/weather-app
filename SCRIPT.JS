const API_KEY = "46f0ff19018f9d537ea56f324802d339";
async function showweather() {
try{
   
    let city= "goa";
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather
    // ?q=${city}&appid=${API_KEY}&units=metric`);
    const data =await response.json();
    console.log("weather data :->" , data);
//     let newpara = document.createElement('p');
//     newpara.textContent= `${data?.main?.temp.toFixed(2)} C`;
//     document.body.appendChild(newpara);
renderweatherinfo(data);
} 
catch(err)
{
//handle the error
}
}
async function getweatherdetail() {
    try{
        let lat = 15.33;
    let lon = 15.333;
    let result = await fetch (`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
 let data = await result.json();
 console.log(data);
    }
    catch (err)
    {
        console.log("error found" , err);
    }
}