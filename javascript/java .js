<script>
    function calculatetotal() {
        const breadQuantity=parseInt(document.getElementById('bread').value);
        const milkQuantity=parseInt(document.getElementById('milk').value);
        const eggQuantity=parseInt(Document.getElementById('Egg').value);
        if( isNaN(breadQuantity)//isNaN(milkQuantity) //isNaN(eggQuantity)){
        document.getElementById('result').innerHTML='Please enter valid Quantities';
        return 0;
    }
    if(breadQuantity< 0)//milkQuantity< 0//eggsQuantity< 0){
    document.getElementById('result').innerHTML='quantity cannot be negative';
    return 0;
}
    const breadPrice=3000;
    const milkPrice=2500;
    const eggsPrice=500;
    const total=(breadQuantity*breadPrice)+(milkQuantity*milkPrice)+(eggQuantity*eggsPrice);
    document.getElementById('result').innerHTML='Total:${total} UGX;'
    }
</script>