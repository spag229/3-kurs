ymaps.ready(init);

function init() {

    const selectedSpan = document.getElementById("selected-field");
    const findBtn = document.getElementById("find");

    let lastSelected = null;

    const map = new ymaps.Map("map", {
        center: [54.735126, 55.958742],
        zoom: 13.5
    });

    const shelters = [
        {name: "Ленина, 31/33", coords: [54.731753, 55.949690]},
        {name: "Мира, 17", coords: [54.817127, 56.067342]},
        {name: "Кольцевая улица, 88", coords: [54.820623, 56.097840]},
        {name: "Комсомольская улица, 141/1", coords: [54.760750, 56.016138]},
        {name: "улица Комарова, 8", coords: [54.811534, 56.057560]},
        {name: "улица Космонавтов, 14", coords: [54.818174, 56.064171]},
        {name: "Калинина, 18", coords: [54.818807, 56.079820]}
    ];

    // создаём точки
    shelters.forEach(s => {
        const placemark = new ymaps.Placemark(s.coords, {
            balloonContent: s.name
        });

        // обработчик клика по метке
        placemark.events.add("click", function () {
            lastSelected = s.name;                         // сохраняем выбранное имя
            selectedSpan.textContent = s.name;            // выводим в <span>
        });

        map.geoObjects.add(placemark);
    });

    // обработчик кнопки
    findBtn.addEventListener("click", function () {
        if (!lastSelected) {
            alert("Сначала выберите точку на карте.");
            return;
        }

        let url = "";

        // ---------------------------
        //  Логика для открытия карт
        // ---------------------------

        if (lastSelected === "Ленина, 31/33") {
            url = "https://yandex.ru/maps/-/CLsK4K6S";
        } else if (lastSelected === "Мира, 17") {
            url = "https://yandex.ru/maps/-/CLsKeEyy";
        } else if (lastSelected === "Кольцевая улица, 88") {
            url = "https://yandex.ru/maps/-/CLsKeK-n";
        } else if (lastSelected === "Комсомольская улица, 141/1") {
            url = "https://yandex.ru/maps/-/CLsK42PJ";
        } else if (lastSelected === "улица Комарова, 8") {
            url = "https://yandex.ru/maps/-/CLsKaOne";
        } else if (lastSelected === "улица Космонавтов, 14") {
            url = "https://yandex.ru/maps/-/CLsKaD-r";
        } else if (lastSelected === "Калинина, 18") {
            url = "https://yandex.ru/maps/-/CLsKe40D";
        }

        window.open(url, "blank");
    });

}
