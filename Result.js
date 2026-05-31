const form = document.querySelector("form");
const result = document.getElementById("result");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const math = document.getElementById("math").value;
    const science = document.getElementById("science").value;
    const english = document.getElementById("english").value;

    console.log(math);
    console.log(science);
    console.log(english);

    if (
        math === "" ||
        science === "" ||
        english === "" ||
        isNaN(math) ||
        isNaN(science) ||
        isNaN(english) ||
        math < 0 ||
        science < 0 ||
        english < 0 ||
        math > 100 ||
        science > 100 ||
        english > 100
    ) {
        result.innerHTML = "Please fill valid marks";
        result.style.color = "red";
    } else {
        const average =
            (parseFloat(math) +
             parseFloat(science) +
             parseFloat(english)) / 3;

        const percentage = average.toFixed(2);

        result.innerHTML = `
            <p>Average: ${average.toFixed(2)}</p>
            <p>Percentage: ${percentage}%</p>
        `;

        result.style.color = "green";
    }
});