async function loadComponent(id, file) {

    try {

        const response = await fetch(file);

        if (!response.ok) throw new Error(file);

        const html = await response.text();

        document.getElementById(id).innerHTML = html;

    }

    catch (err) {

        console.error("Cannot load:", file);

    }

}

async function init() {

    await loadComponent("navbar", "components/navbar.html");
    await loadComponent("hero", "components/hero.html");
    await loadComponent("offers", "components/offers.html");
    await loadComponent("routes", "components/routes.html");
    await loadComponent("operators", "components/operators.html");
    await loadComponent("whychoose", "components/whychoose.html");
    // await loadComponent("howitworks", "components/howitworks.html");
    await loadComponent("reviews", "components/reviews.html");
    await loadComponent("footer", "components/footer.html");

    // Create all Lucide icons after components are loaded
    lucide.createIcons();
    
    if (typeof initNavbar === "function") {
        initNavbar();
    }

}

init().then(() => {

    document.dispatchEvent(
        new Event("componentsLoaded")
    );

});