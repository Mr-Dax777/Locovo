document.addEventListener("componentsLoaded", () => {

    const swapBtn = document.getElementById("swapBtn");
    const searchBtn = document.getElementById("searchBtn");

    if (!swapBtn || !searchBtn) return;

    const minusBtn = document.getElementById("minusPassenger");
    const plusBtn = document.getElementById("plusPassenger");
    const passengerCount = document.getElementById("passengerCount");

    let passengers = 1;

    if (minusBtn && plusBtn && passengerCount) {

        plusBtn.addEventListener("click", () => {

            if (passengers < 10) {

                passengers++;
                passengerCount.textContent = passengers;

            }

        });

        minusBtn.addEventListener("click", () => {

            if (passengers > 1) {

                passengers--;
                passengerCount.textContent = passengers;

            }

        });

    }

    swapBtn.addEventListener("click", () => {

        const from = document.getElementById("fromCity");
        const to = document.getElementById("toCity");

        [from.value, to.value] = [to.value, from.value];

    });

    searchBtn.addEventListener("click", () => {

        localStorage.setItem(
            "from",
            document.getElementById("fromCity").value
        );

        localStorage.setItem(
            "to",
            document.getElementById("toCity").value
        );

        localStorage.setItem(
            "date",
            document.getElementById("journeyDate").value
        );

        localStorage.setItem(
            "passengers",
            passengers
        );

        window.location.href = "pages/search-results.html";

    });

});