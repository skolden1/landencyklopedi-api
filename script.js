//formulärelementet
const searchFormEle = document.querySelector(".searchForm");

//searchInput i formuläret
const searchInputEle = document.querySelector(".searchInput");

const loadingMsgEle = document.querySelector(".loadingMsg");

const errorMsgEle = document.querySelector(".errorMsg");

const countryInfo = document.querySelector(".countryInfo");

const regionBtn = document.querySelectorAll(".regionBtn");

searchFormEle.addEventListener("submit", async (e) => {
  e.preventDefault();
  //reset alla html elemnts
  const childElements = [...countryInfo.children];

  childElements.forEach(ele => {
    ele.textContent = "";
    if(ele.tagName === "IMG"){
      ele.src = ""
      ele.alt = ""
    }
  })

  //dölja info rutan
  countryInfo.classList.add("hidden");

  const countryName = searchInputEle.value.trim().toLowerCase();
  if(!countryName){
    errorMsgEle.textContent = "Du måste skriva ett land";
    return;
  }
  try {
    loadingMsgEle.textContent = "Laddar...";
    errorMsgEle.textContent = "";
    await fetchCountryByName(countryName);
    loadingMsgEle.textContent = "";
    countryInfo.classList.remove("hidden");
} catch (error) {
  loadingMsgEle.textContent = "";
  console.log(error.message);
  errorMsgEle.textContent = `${error.message}`
}
})


const fetchCountryByName = async (name) => {
  const res = await fetch(`https://restcountries.com/v3.1/name/${name}`, {
    method: "GET"
  })
  if(!res.ok){
    throw new Error("Kunde inte hitta landet");
  }
  const data = await res.json();
  console.log("datan är:", data);

  const countryFlag = document.querySelector(".countryFlag");
  countryFlag.src = data[0].flags.png;
  countryFlag.alt = data[0].name.common
  const countryName = document.querySelector(".countryName");
  countryName.textContent = `Country: ${data[0].name.common}`;
  const capital = document.querySelector(".capital");
  capital.textContent = `Capital: ${data[0].capital}`;
  const population = document.querySelector(".population");
  population.textContent = `Population: ${data[0].population.toLocaleString()}`;
  const region = document.querySelector(".region");
  region.textContent = `Region: ${data[0].region}`;
  const langEle = document.querySelector(".language");
  const langData = Object.values(data[0].languages);
  langEle.textContent = `Language: ${langData.join(", ")}`;
  const currencyEle = document.querySelector(".currency");
  const currencyData = Object.values(data[0].currencies)[0];
  currencyEle.textContent = `Currency: ${currencyData.name}/ ${currencyData.symbol}`;
}

regionBtn.forEach(btn => {
  btn.addEventListener("click", async () => {
    const region = btn.id;
    try {
      await fetchCountryByRegions(region);
    } catch (error) {
      errorMsgEle.textContent = error.message;
    }
  })
})

const fetchCountryByRegions = async (region) => {
  const res = await fetch(`https://restcountries.com/v3.1/region/${region}`, {
    method: "GET"
  })
  if(!res.ok){
    throw new Error("Kunde inte hitta några länder från denna världsdel");
  }
  const data = await res.json();
  console.log("regionData:", data);
  const regionCountries = document.querySelector(".regionCountries");
  regionCountries.innerHTML = "";
  const ulEle = document.createElement("ul");
  
  data.forEach(country => {
    const liEle = document.createElement("li");
    liEle.textContent = country.name.common;
    ulEle.appendChild(liEle);
  })
  regionCountries.appendChild(ulEle);
}