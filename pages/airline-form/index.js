import {requestAirlines} from "../../modules/airlineApi.js";
import {airlineUrls} from "../../modules/airlineUrls.js";
import {airlineText} from "../../modules/airlineHtml.js";
import {AirlineBackButton} from "../../components/airline-back-button/index.js";
import {AirlinesPage} from "../airlines/index.js";
import {AirlinePage} from "../airline/index.js";

export class AirlineFormPage {
    constructor(airlineAppRoot, airlineId = null) {
        this.airlineAppRoot = airlineAppRoot;
        this.airlineId = airlineId;
    }

    returnToAirlines() {
        const airlinePage = this.airlineId === null
            ? new AirlinesPage(this.airlineAppRoot)
            : new AirlinePage(this.airlineAppRoot, this.airlineId);
        airlinePage.render();
    }

    getHTML() {
        return `
            <div id="airline-form-page">
                <h1 class="h2">${this.airlineId === null ? "Добавление" : "Редактирование"} авиакомпании</h1>
                <p id="airline-message" role="status"></p>
                <div id="airline-form-root"></div>
            </div>
        `;
    }

    async getData() {
        const airlineFormRoot = document.getElementById("airline-form-root");
        const airlineMessage = document.getElementById("airline-message");
        if (this.airlineId === null) {
            this.renderData({name: "", description: "", image: "images/plane.svg", flights: []}, airlineFormRoot);
            return;
        }
        airlineMessage.textContent = "Загрузка авиакомпании…";
        try {
            const airline = await requestAirlines(airlineUrls.getAirlineById(this.airlineId));
            if (!airlineFormRoot.isConnected) return;
            airlineMessage.textContent = "";
            this.renderData(airline, airlineFormRoot);
        } catch (error) {
            if (!airlineFormRoot.isConnected) return;
            airlineMessage.className = "text-danger";
            airlineMessage.textContent = "Не удалось загрузить форму. " + error.message;
        }
    }

    async saveAirline(event) {
        event.preventDefault();
        const form = event.currentTarget;
        const message = document.getElementById("airline-message");
        const button = form.querySelector("button[type=submit]");
        const fields = new FormData(form);
        const flights = [...form.querySelectorAll("fieldset")].map((_, index) => ({
            number: fields.get("flight-number-" + index).trim(),
            departure: fields.get("flight-departure-" + index).trim(),
            destination: fields.get("flight-destination-" + index).trim(),
        })).filter(flight => flight.number || flight.departure || flight.destination);
        const airline = {
            name: fields.get("airline-name").trim(),
            description: fields.get("airline-description").trim(),
            image: fields.get("airline-image").trim(),
            flights,
        };
        const isNew = this.airlineId === null;
        button.disabled = true;
        message.className = "text-secondary";
        message.textContent = "Сохранение авиакомпании…";
        try {
            const saved = await requestAirlines(
                isNew ? "/airlines" : airlineUrls.getAirlineById(this.airlineId),
                {method: isNew ? "POST" : "PATCH", airline},
            );
            if (form.isConnected) new AirlinePage(this.airlineAppRoot, saved.id).render();
        } catch (error) {
            if (!form.isConnected) return;
            message.className = "text-danger";
            message.textContent = "Не удалось сохранить авиакомпанию. " + error.message;
            button.disabled = false;
        }
    }

    renderData(airline, airlineFormRoot) {
        const airlineFlights = airline.flights.length ? airline.flights
            : [{number: "", departure: "", destination: ""}];
        let airlineFlightFields = "";
        airlineFlights.forEach((flight, flightIndex) => {
            airlineFlightFields += `
                <fieldset class="border rounded p-3 mb-3">
                    <legend class="float-none w-auto px-2 fs-6">Рейс ${flightIndex + 1}</legend>
                    <div class="row g-3">
                        <div class="col-md-4">
                            <label for="flight-number-${flightIndex}" class="form-label">Номер рейса</label>
                            <input id="flight-number-${flightIndex}" name="flight-number-${flightIndex}" class="form-control"
                                value="${airlineText(flight.number)}">
                        </div>
                        <div class="col-md-4">
                            <label for="flight-departure-${flightIndex}" class="form-label">Пункт отправления</label>
                            <input id="flight-departure-${flightIndex}" name="flight-departure-${flightIndex}" class="form-control"
                                value="${airlineText(flight.departure)}">
                        </div>
                        <div class="col-md-4">
                            <label for="flight-destination-${flightIndex}" class="form-label">Пункт назначения</label>
                            <input id="flight-destination-${flightIndex}" name="flight-destination-${flightIndex}" class="form-control"
                                value="${airlineText(flight.destination)}">
                        </div>
                    </div>
                </fieldset>
            `;
        });
        airlineFormRoot.innerHTML = `
            <form id="airline-form" class="card card-body airline-details">
                <div class="mb-3">
                    <label for="airline-name" class="form-label">Название авиакомпании</label>
                    <input id="airline-name" name="airline-name" required class="form-control" value="${airlineText(airline.name)}">
                </div>
                <div class="mb-3">
                    <label for="airline-description" class="form-label">Описание</label>
                    <textarea id="airline-description" name="airline-description" required class="form-control" rows="2">${airlineText(airline.description)}</textarea>
                </div>
                <div class="mb-3">
                    <label for="airline-image" class="form-label">Путь к изображению</label>
                    <input id="airline-image" name="airline-image" required class="form-control" value="${airlineText(airline.image)}">
                </div>
                ${airlineFlightFields}
                <button type="submit" class="btn btn-primary align-self-start">Сохранить</button>
            </form>
        `;
        airlineFormRoot.querySelector("form").addEventListener("submit", this.saveAirline.bind(this));
    }

    render() {
        this.airlineAppRoot.innerHTML = this.getHTML();
        const airlineBackButton = new AirlineBackButton(document.getElementById("airline-form-page"));
        airlineBackButton.render(this.returnToAirlines.bind(this));
        this.getData();
    }
}
