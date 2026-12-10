(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function r(i){if(i.ep)return;i.ep=!0;const n=t(i);fetch(i.href,n)}})();async function d(l,{method:e="GET",airline:t}={}){const r={method:e,signal:AbortSignal.timeout(1e4)};t!==void 0&&(r.headers={"Content-Type":"application/json"},r.body=JSON.stringify(t));const i=await fetch(l,r);if(i.status===204)return null;const n=await i.json();if(!i.ok)throw new Error((n==null?void 0:n.error)||"HTTP "+i.status);return n}class v{constructor(){this.baseUrl=""}getAirlines(e=""){return`${this.baseUrl}/airlines?name=${encodeURIComponent(e.trim())}`}getAirlineById(e){return`${this.baseUrl}/airlines/${e}`}deleteAirlineById(e){return`${this.baseUrl}/airlines/${e}`}}const c=new v,s=l=>String(l).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");class A{constructor(e){this.airlineCardsRoot=e}getHTML(e){return`
            <article class="card airline-card">
                <img class="card-img-top" src="${s(e.image)}"
                    alt="Пассажирский самолёт">
                <div class="card-body d-flex flex-column">
                    <h2 class="card-title h5">${s(e.name)}</h2>
                    <p class="card-text">${s(e.description)}</p>
                    <div class="d-flex flex-wrap gap-2 mt-auto">
                        <button type="button" class="btn btn-primary"
                            id="open-airline-${e.id}" data-airline-id="${e.id}">
                            Подробнее
                        </button>
                        <button type="button" class="btn btn-outline-danger"
                            id="delete-airline-${e.id}" data-airline-id="${e.id}">
                            Удалить
                        </button>
                    </div>
                </div>
            </article>
        `}render(e,t,r){this.airlineCardsRoot.insertAdjacentHTML("beforeend",this.getHTML(e)),document.getElementById(`open-airline-${e.id}`).addEventListener("click",t),document.getElementById(`delete-airline-${e.id}`).addEventListener("click",r)}}class w{constructor(e){this.airlinePageRoot=e}getHTML(e){let t="";return e.flights.forEach(r=>{t+=`
                <tr>
                    <td>${s(r.number)}</td>
                    <td>${s(r.departure)}</td>
                    <td>${s(r.destination)}</td>
                </tr>
            `}),`
            <article class="card mb-4 airline-details">
                <div class="row g-0">
                    <div class="col-md-4">
                        <img class="img-fluid detail-image" src="${s(e.image)}"
                            alt="Пассажирский самолёт">
                    </div>
                    <div class="col-md-8">
                        <div class="card-body">
                            <h1 class="card-title h3">${s(e.name)}</h1>
                            <p class="card-text">${s(e.description)}</p>
                        </div>
                    </div>
                </div>
            </article>
            <h2 class="h4">Авиарейсы</h2>
            <div class="table-responsive airline-details">
                <table class="table table-bordered bg-white">
                    <thead class="table-light">
                        <tr>
                            <th scope="col">Рейс</th>
                            <th scope="col">Пункт отправления</th>
                            <th scope="col">Пункт назначения</th>
                        </tr>
                    </thead>
                    <tbody>${t||'<tr><td colspan="3">Рейсов пока нет.</td></tr>'}</tbody>
                </table>
            </div>
        `}render(e){this.airlinePageRoot.insertAdjacentHTML("beforeend",this.getHTML(e))}}class b{constructor(e){this.airlinePageRoot=e}render(e){this.airlinePageRoot.insertAdjacentHTML("beforeend",`
            <button id="back-to-airlines" type="button" class="btn btn-primary mb-4">Назад</button>
        `),document.getElementById("back-to-airlines").addEventListener("click",e)}}class h{constructor(e,t=null){this.airlineAppRoot=e,this.airlineId=t}returnToAirlines(){(this.airlineId===null?new g(this.airlineAppRoot):new m(this.airlineAppRoot,this.airlineId)).render()}getHTML(){return`
            <div id="airline-form-page">
                <h1 class="h2">${this.airlineId===null?"Добавление":"Редактирование"} авиакомпании</h1>
                <p id="airline-message" role="status"></p>
                <div id="airline-form-root"></div>
            </div>
        `}async getData(){const e=document.getElementById("airline-form-root"),t=document.getElementById("airline-message");if(this.airlineId===null){this.renderData({name:"",description:"",image:"images/plane.svg",flights:[]},e);return}t.textContent="Загрузка авиакомпании…";try{const r=await d(c.getAirlineById(this.airlineId));if(!e.isConnected)return;t.textContent="",this.renderData(r,e)}catch(r){if(!e.isConnected)return;t.className="text-danger",t.textContent="Не удалось загрузить форму. "+r.message}}async saveAirline(e){e.preventDefault();const t=e.currentTarget,r=document.getElementById("airline-message"),i=t.querySelector("button[type=submit]"),n=new FormData(t),a=[...t.querySelectorAll("fieldset")].map((o,u)=>({number:n.get("flight-number-"+u).trim(),departure:n.get("flight-departure-"+u).trim(),destination:n.get("flight-destination-"+u).trim()})).filter(o=>o.number||o.departure||o.destination),y={name:n.get("airline-name").trim(),description:n.get("airline-description").trim(),image:n.get("airline-image").trim(),flights:a},p=this.airlineId===null;i.disabled=!0,r.className="text-secondary",r.textContent="Сохранение авиакомпании…";try{const o=await d(p?"/airlines":c.getAirlineById(this.airlineId),{method:p?"POST":"PATCH",airline:y});t.isConnected&&new m(this.airlineAppRoot,o.id).render()}catch(o){if(!t.isConnected)return;r.className="text-danger",r.textContent="Не удалось сохранить авиакомпанию. "+o.message,i.disabled=!1}}renderData(e,t){const r=e.flights.length?e.flights:[{number:"",departure:"",destination:""}];let i="";r.forEach((n,a)=>{i+=`
                <fieldset class="border rounded p-3 mb-3">
                    <legend class="float-none w-auto px-2 fs-6">Рейс ${a+1}</legend>
                    <div class="row g-3">
                        <div class="col-md-4">
                            <label for="flight-number-${a}" class="form-label">Номер рейса</label>
                            <input id="flight-number-${a}" name="flight-number-${a}" class="form-control"
                                value="${s(n.number)}">
                        </div>
                        <div class="col-md-4">
                            <label for="flight-departure-${a}" class="form-label">Пункт отправления</label>
                            <input id="flight-departure-${a}" name="flight-departure-${a}" class="form-control"
                                value="${s(n.departure)}">
                        </div>
                        <div class="col-md-4">
                            <label for="flight-destination-${a}" class="form-label">Пункт назначения</label>
                            <input id="flight-destination-${a}" name="flight-destination-${a}" class="form-control"
                                value="${s(n.destination)}">
                        </div>
                    </div>
                </fieldset>
            `}),t.innerHTML=`
            <form id="airline-form" class="card card-body airline-details">
                <div class="mb-3">
                    <label for="airline-name" class="form-label">Название авиакомпании</label>
                    <input id="airline-name" name="airline-name" required class="form-control" value="${s(e.name)}">
                </div>
                <div class="mb-3">
                    <label for="airline-description" class="form-label">Описание</label>
                    <textarea id="airline-description" name="airline-description" required class="form-control" rows="2">${s(e.description)}</textarea>
                </div>
                <div class="mb-3">
                    <label for="airline-image" class="form-label">Путь к изображению</label>
                    <input id="airline-image" name="airline-image" required class="form-control" value="${s(e.image)}">
                </div>
                ${i}
                <button type="submit" class="btn btn-primary align-self-start">Сохранить</button>
            </form>
        `,t.querySelector("form").addEventListener("submit",this.saveAirline.bind(this))}render(){this.airlineAppRoot.innerHTML=this.getHTML(),new b(document.getElementById("airline-form-page")).render(this.returnToAirlines.bind(this)),this.getData()}}class m{constructor(e,t){this.airlineAppRoot=e,this.airlineId=Number(t)}returnToAirlines(){new g(this.airlineAppRoot).render()}getHTML(){return'<div id="airline-page"><p id="airline-message" role="status">Загрузка авиакомпании…</p></div>'}async getData(){const e=document.getElementById("airline-page"),t=document.getElementById("airline-message");try{const r=await d(c.getAirlineById(this.airlineId));if(!e.isConnected)return;t.textContent="",this.renderData(r,e)}catch(r){if(!e.isConnected)return;t.className="text-danger",t.textContent="Не удалось загрузить авиакомпанию. "+r.message}}renderData(e,t){new w(t).render(e),t.insertAdjacentHTML("beforeend",`
            <button id="edit-airline-button" type="button" class="btn btn-primary">
                Редактировать авиакомпанию
            </button>
        `),document.getElementById("edit-airline-button").addEventListener("click",()=>{new h(this.airlineAppRoot,this.airlineId).render()})}render(){this.airlineAppRoot.innerHTML=this.getHTML(),new b(document.getElementById("airline-page")).render(this.returnToAirlines.bind(this)),this.getData()}}class g{constructor(e){this.airlineAppRoot=e,this.airlineNameFilter="",this.airlineRequestNumber=0}getHTML(){return`
            <h1 class="h2">Авиакомпании</h1>
            <p class="text-secondary">Выберите авиакомпанию, чтобы посмотреть её рейсы.</p>
            <div class="overflow-auto mb-4">
                <div class="btn-group" role="group" aria-label="Выбор авиакомпании">
                    <button type="button" class="btn btn-outline-primary text-nowrap active"
                        data-airline-filter="" aria-pressed="true">Все</button>
                    <button type="button" class="btn btn-outline-primary text-nowrap"
                        data-airline-filter="Аэрофлот" aria-pressed="false">Аэрофлот</button>
                    <button type="button" class="btn btn-outline-primary text-nowrap"
                        data-airline-filter="S7 Airlines" aria-pressed="false">S7 Airlines</button>
                    <button type="button" class="btn btn-outline-primary text-nowrap"
                        data-airline-filter="Победа" aria-pressed="false">Победа</button>
                </div>
            </div>
            <div class="row g-3 align-items-end mb-4">
                <div class="col-md-7">
                    <label for="airline-name-filter" class="form-label">Фильтр по названию</label>
                    <input id="airline-name-filter" type="search" class="form-control"
                        placeholder="Например, S7 Airlines">
                </div>
                <div class="col-md-5">
                    <button id="add-airline-button" type="button" class="btn btn-primary">
                        Добавить авиакомпанию
                    </button>
                </div>
            </div>
            <p id="airline-message" role="status"></p>
            <div id="airline-cards" class="d-flex flex-wrap gap-4"></div>
        `}openAirline(e){new m(this.airlineAppRoot,e.currentTarget.dataset.airlineId).render()}addAirline(){new h(this.airlineAppRoot).render()}async deleteAirline(e){const t=e.currentTarget,r=document.getElementById("airline-message");t.disabled=!0;try{await d(c.deleteAirlineById(t.dataset.airlineId),{method:"DELETE"}),r.isConnected&&await this.getData()}catch(i){if(!r.isConnected)return;t.disabled=!1,r.className="text-danger",r.textContent="Не удалось удалить авиакомпанию. "+i.message}}async getData(){const e=document.getElementById("airline-cards"),t=document.getElementById("airline-message"),r=++this.airlineRequestNumber;e.innerHTML="",t.className="text-secondary",t.textContent="Загрузка авиакомпаний…",document.querySelectorAll("[data-airline-filter]").forEach(i=>{const n=i.dataset.airlineFilter.toLowerCase()===this.airlineNameFilter.trim().toLowerCase();i.classList.toggle("active",n),i.setAttribute("aria-pressed",String(n))});try{const i=await d(c.getAirlines(this.airlineNameFilter));if(!e.isConnected||r!==this.airlineRequestNumber)return;t.textContent=i.length===0?"Авиакомпании не найдены.":"",this.renderData(i,e)}catch(i){if(!e.isConnected||r!==this.airlineRequestNumber)return;t.className="text-danger",t.textContent="Не удалось загрузить авиакомпании. "+i.message}}renderData(e,t){e.forEach(r=>{new A(t).render(r,this.openAirline.bind(this),this.deleteAirline.bind(this))})}render(){this.airlineAppRoot.innerHTML=this.getHTML(),document.querySelectorAll("[data-airline-filter]").forEach(e=>{e.addEventListener("click",()=>{this.airlineNameFilter=e.dataset.airlineFilter,document.getElementById("airline-name-filter").value=this.airlineNameFilter,this.getData()})}),document.getElementById("airline-name-filter").addEventListener("input",e=>{this.airlineNameFilter=e.currentTarget.value,this.getData()}),document.getElementById("add-airline-button").addEventListener("click",this.addAirline.bind(this)),this.getData()}}const $=document.getElementById("airline-app"),f=()=>{new g($).render()};document.getElementById("airline-home-button").addEventListener("click",f);f();
