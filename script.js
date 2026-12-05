function calculateDiscount() {

    let price = document.getElementById("price").value;
    let discount = document.getElementById("discount").value;
    let result = document.getElementById("result");

    if (price === "" || discount === "") {
        result.innerHTML = "Please enter all values.";
        result.style.color = "red";
        return;
    }

    price = Number(price);
    discount = Number(discount);

    if (isNaN(price) || isNaN(discount)) {
        result.innerHTML = "Only numeric values are allowed.";
        result.style.color = "red";
        return;
    }

    if (price < 0 || discount < 0 || discount > 100) {
        result.innerHTML =
            "Enter a valid price and discount (0-100%).";
        result.style.color = "red";
        return;
    }

    let discountAmount =
        (price * discount) / 100;

    let finalAmount =
        price - discountAmount;

    result.style.color = "green";
    result.innerHTML =
        `Discount Amount: ₹${discountAmount.toFixed(2)}<br>
         Final Price: ₹${finalAmount.toFixed(2)}`;
}
