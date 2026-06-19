function calcArmenia() {
    const priceUsdInput = document.getElementById("priceUsd").value.trim();
    const shippingUsdInput = document.getElementById("shippingUsd").value.trim();
    const volumeInput = document.getElementById("volume").value.trim();
    const ageInput = document.getElementById("age").value;

    if (!priceUsdInput) {
        alert("Լրացրեք ավտոմեքենայի գինը");
        return;
    }

    if (!shippingUsdInput || !volumeInput || !ageInput) {
        alert("Խնդրում ենք լրացնել բոլոր դաշտերը");
        return;
    }

    const priceUsd = Number(priceUsdInput);
    const shippingInpuUsd = Number(shippingUsdInput);
    const volume = Number(volumeInput);

    const usdToAmd = 395.0; 
    const realShippingUsd = shippingInpuUsd < 1000 ? 2800 : shippingInpuUsd;
    const estimatedCarValueUsd = priceUsd < 7000 ? 9800 : priceUsd;

    const customsValueUsd = estimatedCarValueUsd + shippingInpuUsd;
    const customsValueAmd = customsValueUsd * usdToAmd;

    const dutyAmd = customsValueAmd * 0.15;
    const vatAmd = (customsValueAmd + dutyAmd) * 0.20;
    const ecoAmd = customsValueAmd * 0.02;
    const feeAmd = 40000; 

    const totalTaxesAmd = dutyAmd + vatAmd + ecoAmd + feeAmd;
    const totalTaxesUsd = totalTaxesAmd / usdToAmd;

    const finalCarCostUsd = priceUsd + realShippingUsd + totalTaxesUsd;
    const finalCarCostAmd = finalCarCostUsd * usdToAmd;

    const formatAmd = (val) => Math.round(val).toLocaleString() + " ֏";
    const formatUsd = (val) => "$" + Math.round(val).toLocaleString();

    document.getElementById("resCustomsValue").innerText = formatAmd(customsValueAmd) + ` (${formatUsd(customsValueUsd)})`;
    document.getElementById("resDuty").innerText = formatAmd(dutyAmd);
    document.getElementById("resVat").innerText = formatAmd(vatAmd);
    document.getElementById("resEco").innerText = formatAmd(ecoAmd);
    document.getElementById("resFee").innerText = formatAmd(feeAmd);
    
    document.getElementById("resTaxOnly").innerText = formatAmd(totalTaxesAmd) + ` (${formatUsd(totalTaxesUsd)})`;

    document.getElementById("resTotal").innerText = formatAmd(finalCarCostAmd);
    document.getElementById("resTotalUsd").innerText = "~ " + formatUsd(finalCarCostUsd);

    document.getElementById("resultBox").style.display = "block";
}