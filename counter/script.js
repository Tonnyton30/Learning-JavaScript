const result = document.getElementById("result");
const plusBtn = document.getElementById("+");
const minusBtn = document.getElementById("-");
const reset = document.getElementById("reset");

function getValue() {
    return Number(result.value) || 0;
}

plusBtn.addEventListener("click", () => {
    result.value = getValue() + 1;
});

minusBtn.addEventListener ("click", () => {
    result.value = getValue() - 1;
});

reset.addEventListener ("click", () => {
    result.value = "";
})