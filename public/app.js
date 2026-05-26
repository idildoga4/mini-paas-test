setInterval(async () => {

    try {

        const response =
            await fetch("/api/stats");

        const data =
            await response.json();

        console.log(data);

    } catch (err) {

        console.log(err);
    }

}, 5000);