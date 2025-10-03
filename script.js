
                     //currency convertor starts from here
const BASE_URL = "https://latest.currency-api.pages.dev/v1/currencies";

let currency=document.querySelector('#currency');
let resetBtn=document.querySelector("#reset");
const dropdowns = document.querySelectorAll("select");
let amount=document.querySelector("#currency");
let sbtn=document.querySelector('#done');
let fromCurr=document.querySelector('.froms');
let toCurr=document.querySelector('.tos');
let msg=document.querySelector('#result');



resetBtn.addEventListener('click',()=>{
    console.log('button clicked');
    currency.value =0;
})

for(let select of dropdowns)
{
    for( let currCode in countryList)
    {
        let newOption=document.createElement("option");
        newOption.innerText=currCode;
        newOption.value=currCode;
            if (select.name === "from" && currCode === "USD")
                 {
                   newOption.selected = "selected";
                   }
            else if (select.name === "to" && currCode === "INR") 
                {
                  newOption.selected = "selected";
                 }
        select.append(newOption);

    }
    select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}



const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

async function money() {
    console.log(amount.value);
    let amtValue = amount.value;
    console.log(fromCurr.value, toCurr.value);

    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;

    let res = await fetch(URL);
    let data = await res.json();

    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
    let finalAmount = amtValue * rate;

    console.log(finalAmount);
    msg.innerHTML=finalAmount;

}


sbtn.addEventListener('click',money);