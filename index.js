const usertab = document.querySelector("[data-userweather]");
const searchtab = document.querySelector("[ data-searchweather]");
const usercontainer = document.querySelector(".weather-container");
const grantaccesscontainer = document.querySelector(".grant-location.container");
const searchform = document.querySelector("[data-searchform]");
const loadingscreen = document.querySelector(".loading-container");
const userinfoscontainer = document.querySelector(".user-info-container");
//initally
let oldtab = usertab;
const API_KEY = "46f0ff19018f9d537ea56f324802d339";
oldtab.classList.add("current-tab");
getFromSessionStorage();

function switchtab(newtab) {
    if (newtab != oldtab) {
        oldtab.classList.remove("current-tab");
        oldtab = newtab;
        oldtab.classList.add("current-tab");

        if (!searchform.classList.contains("active")) {
            //kya search form wala container is invisiable, if  yess make it visiable
            userinfoscontainer.classList.remove("active");
            grantaccesscontainer.classList.remove("active");
            searchform.classList.add("active");
        }
        else {
            //main phele search wala tab tha ,
            //  ab your weather tab visablwe karna padhega
            searchform.classList.remove("active");
            userinfoscontainer.classList.remove("active");
            //ab main  your weather tab me aagya hu toh weather 
            // displaY KARNA PADHEGA SO LET click local storge
            getFromSessionStorage();
        }
    }
}
usertab.addEventListener("click", () => {
    //pass clicked tab as input parameter
    switchtab(usertab);
})
searchtab.addEventListener("click", () => {
    //pass clicked tab as input parameter
    switchtab(searchtab);
})
//check if cordinates are already present in session storage
function getFromSessionStorage() {
    const localcoordinate = sessionStorage.getItem("user-coordinates");
    if (!localcoordinate) {
        //agar local coordinates nahi mile
        grantaccesscontainer.classList.add("active");
    }
    else {
        const coordinates = JSON.parse(localcoordinate);
        fetchuserweatherinfo(coordinates);
    }
}
async function fetchuserweatherinfo(coordinates) {
    const { lat, lon } = coordinates;
    // make grantcontainer invisible
    grantaccesscontainer.classList.remove("active");
    //make loader visible
    loadingscreen.classList.add("active");
    //api call
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
          );
        const data = await response.json();
        loadingscreen.classList.remove("active");
        userinfoscontainer.classList.add("active");
        renderweatherinfo(data);
    }
    catch (err) {
        loadingscreen.classList.remove("active");
    }

}
function renderweatherinfo(weatherinfo) {
    // fistly, we have to fetch the elements 
    const cityname = document.querySelector("[data-cityname]");
    const countryicon = document.querySelector("[data-countryicon]");
    const desc = document.querySelector("[data-weatherdesc]");
    const weathericon = document.querySelector("[data-weathericon]")
    const temp = document.querySelector("[data-temp]");
    const windspeed = document.querySelector("[data-windspeed]");
    const humidity = document.querySelector("[data-humidity]");
    const cloudiness = document.querySelector("[data-cloudiness]");
    //fetch values from weatherinfo object and put it UI elements
    cityname.innerText = weatherinfo?.name;
    countryicon.src = `https://flagcdn.com/144x108/${weatherinfo?.sys?.country.toLowerCase()}.png`;
    desc.innerText = weatherinfo?.weather?.[0]?.description;
    // weathericon.src = `http://openweathermap.org/img/w/${weatherinfo?.weather?.[0]?.icon}.png`;
    // weathericon.src = `https://openweathermap.org/img/w/${weatherinfo?.weather?.[0]?.icon}.png`;
    weathericon.src = `https://openweathermap.org/img/w/${weatherinfo?.weather?.[0]?.icon}.png`;

    temp.innerText = weatherinfo?.main?.temp;
    windspeed.innerText = weatherinfo?.wind?.speed;
    humidity.innerText = weatherinfo?.main?.humidity;
    cloudiness.innerText = weatherinfo?.clouds?.all;
    
    // const cityname = document.querySelector("[data-cityname]");
    // const countryicon = document.querySelector("[data-countryicon]");
    // const desc = document.querySelector("[data-weatherdesc]");
    // const weathericon = document.querySelector("[data-weathericon]");
    // const temp = document.querySelector("[data-temp]");
    // const windspeed = document.querySelector("[data-windspeed]");
    // const humidity = document.querySelector("[data-humidity]");
    // const cloudiness = document.querySelector("[data-cloudiness]");

    // console.log(weatherinfo);

    // //fetch values from weatherINfo object and put it UI elements
    // cityname.innerText = weatherinfo?.name;
    // countryicon.src = `https://flagcdn.com/144x108/${weatherinfo?.sys?.country.toLowerCase()}.png`;
    // desc.innerText = weatherinfo?.weather?.[0]?.description;
    // weathericon.src = `http://openweathermap.org/img/w/${weatherinfo?.weather?.[0]?.icon}.png`;
    // temp.innerText = `${weatherinfo?.main?.temp} °C`;
    // windspeed.innerText = `${weatherinfo?.wind?.speed} m/s`;
    // humidity.innerText = `${weatherinfo?.main?.humidity}%`;
    // cloudiness.innerText = `${weatherinfo?.clouds?.all}%`;


}
function getlocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition);
    }
    else {
        alert("no geolocation supported");
    }
}
function showPosition(position) {
    const usercoordinates = {
        lat: position.coords.latitude,
        lon: position.coords.longitude,
    }
    // sessionStorage.setItem("user-coordinates", json.stringify(usercoordinates));
    // sessionStorage.setItem("user-coordinates", json.stringify(usercoordinates));
    sessionStorage.setItem("user-coordinates", JSON.stringify(usercoordinates));


    fetchuserweatherinfo(usercoordinates);
}
const grantaccessbtn = document.querySelector("[data-grantaccess]");
grantaccessbtn.addEventListener("click", getlocation);

const searchinput = document.querySelector("[data-searchinput]");
searchform.addEventListener("submit", (e) => {
    e.preventDefault();
    // let cityname = seachinput.ariaValueMax;
    let cityname = searchinput.value;

    if (cityname === "") {
        return;
    }
    else {
        fetchseachweatherinfo(cityname);
    }
})
async function fetchseachweatherinfo(city) {
    loadingscreen.classList.add("active");
    userinfoscontainer.classList.remove("active");
    grantaccesscontainer.classList.remove("active");
    try {
        // const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
        // const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=${API_KEY}&units=metric`);
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
          );
        const data = await response.json();
        loadingscreen.classList.remove("active");
        userinfoscontainer.classList.add("active");
        renderweatherinfo(data);
    }
    catch (err) {

    }
}