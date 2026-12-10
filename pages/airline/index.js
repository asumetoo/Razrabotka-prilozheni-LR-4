import {requestAirlines} from "../../modules/airlineApi.js";
import {airlineUrls} from "../../modules/airlineUrls.js";
import {AirlineDetails} from "../../components/airline-details/index.js";
import {AirlineBackButton} from "../../components/airline-back-button/index.js";
import {AirlinesPage} from "../airlines/index.js";
import {AirlineFormPage} from "../airline-form/index.js";

export class AirlinePage {
    constructor(airlineAppRoot, airlineId) {
        this.airlineAppRoot = airlineAppRoot;
        this.airlineId = Number(airlineId);
    }

    returnToAirlines() {
        const airlinesPage = new AirlinesPage(this.airlineAppRoot);
        airlinesPage.render();
    }

    getHTML() {
        return '<div id="airline-page"><p id="airline-message" role="status">Загрузка авиакомпании…</p></div>';
    }

    async getData() {
        const airlinePageRoot = document.getElementById("airline-page");
        const airlineMessage = document.getElementById("airline-message");
        try {
            const airline = await requestAirlines(airlineUrls.getAirlineById(this.airlineId));
            if (!airlinePageRoot.isConnected) return;
            airlineMessage.textContent = "";
            this.renderData(airline, airlinePageRoot);
        } catch (error) {
            if (!airlinePageRoot.isConnected) return;
            airlineMessage.className = "text-danger";
            airlineMessage.textContent = "Не удалось загрузить авиакомпанию. " + error.message;
        }
    }

    renderData(airline, airlinePageRoot) {
        const airlineDetails = new AirlineDetails(airlinePageRoot);
        airlineDetails.render(airline);
        airlinePageRoot.insertAdjacentHTML("beforeend", `
            <button id="edit-airline-button" type="button" class="btn btn-primary">
                Редактировать авиакомпанию
            </button>
        `);
        document.getElementById("edit-airline-button").addEventListener("click", () => {
            const airlineFormPage = new AirlineFormPage(this.airlineAppRoot, this.airlineId);
            airlineFormPage.render();
        });
    }

    render() {
        this.airlineAppRoot.innerHTML = this.getHTML();
        const airlineBackButton = new AirlineBackButton(document.getElementById("airline-page"));
        airlineBackButton.render(this.returnToAirlines.bind(this));
        this.getData();
    }
}
