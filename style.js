document.addEventListener('DOMContentLoaded', () => {
    calculateNavTotalCost();
    // your entire JS here
    const mainImg = document.getElementById('main-img')
    const addItem=document.querySelectorAll('.add-to-cart');
    const checkoutItem=document.querySelector('.checkout-section')
   
    



//Add item to cart

addItem.forEach((addToCartBtn) => {
    addToCartBtn.addEventListener('click',() =>{
        const parent =addToCartBtn.parentElement;

        const availableItemsName = parent.querySelector('h4').innerText;
        const availableItemsPrice = parent.querySelector('.shoe-price').innerText;
        const availableItemsImage = parent.querySelector('img').src;
    
        const item ={availableItemsName,availableItemsPrice,availableItemsImage};

        //get exisiting cart or create empty one    
        let cart=JSON.parse(localStorage.getItem('cart')) || [];

        //add new item
        cart.push(item)

        //save back to localStorage
        localStorage.setItem('cart',JSON.stringify(cart));

        //notify user
        alert('Item added to cart!')
        calculateNavTotalCost();

        })
})
if(checkoutItem){
    const cart=JSON.parse(localStorage.getItem('cart')) || [];

cart.forEach((item) =>{
    const div = document.createElement('div');
        div.classList.add('added-item');

        div.innerHTML =`
                      <h4>${item.availableItemsName}</h4>
                        <div class="cart-side">
                            <div class="checkout-img">
                                <img src="${item.availableItemsImage}" alt="">
                                <p></p>
                            </div>
                        <div class="added-item-cost">
                        <h4>${item.availableItemsPrice}</h4>
                       </div> 
                     </div>
                    <div class="shipping">
                        <p>Arrives in 3-5 business days</p>
                        <div class="edit-item">
                            <i class="fa-solid fa-xmark remove-from-cart"></i>
                            <p >Remove Item</p>
                        </div>
                        </div>
                   
        `;
        checkoutItem.appendChild(div);
    
});
calculateTotalCost();
}
//Remove from cart
if(checkoutItem){
        checkoutItem.addEventListener('click', (e) => {
        if(e.target.classList.contains('remove-from-cart')){
            const removeDiv =e.target.closest('.added-item');
            const name = removeDiv.querySelector('h4').innerText;
            removeDiv.remove(); //remove from dom
    
            //remove from storage
            let cart =JSON.parse(localStorage.getItem('cart')) || [];
            cart=cart.filter(item => item.availableItemsName !=name);
            localStorage.setItem('cart',JSON.stringify(cart))
            calculateTotalCost();
            calculateNavTotalCost();
     
        }
    });


}

function calculateTotalCost(){
    const priceEle = document.querySelectorAll('.checkout-section .added-item-cost h4');
    let shoePrices =[];

    priceEle.forEach(p => {
        const priceText = p.innerText.replace(/[^\d.]/g, '');
        const price =parseFloat(priceText);
        if (!isNaN(price)) shoePrices.push(price);

    })

    //calculate subtotal
    const subtotal =shoePrices.reduce((sum,price)=> sum +price,0)

    //cal shipping
    let shipping =subtotal>0 ?subtotal/5:0;
    let displayShipping =shipping ===0 ? 'FREE' : `CAD $${shipping.toFixed(2)}`;

    //cal tax(5%)
    const tax =subtotal * 0.05;

    //cal total checkout
    const totalCheckOut = typeof shipping === 'number' ? subtotal +shipping +tax :subtotal +tax;
    const checkoutBox = document.querySelector('.final-checkout');
    if (checkoutBox) {
    checkoutBox.innerHTML =`
      <h4>Order Summary</h4>
                    <div>
                        <h6>Subtotal</h6>
                        <h6>CAD $${subtotal.toFixed(2)}</h6>
                    </div>
                    <div>
                        <h6>Estimated Shipping</h6>
                        <h6>CAD ${displayShipping}</h6>
                    </div>
                    <div>
                        <h6>Estimated Tax</h6>
                        <h6>CAD $${tax.toFixed(2)}</h6>
                    </div>

                    <div>
                        <h6>ORDER TOTAL</h6>
                        <h6>CAD $${totalCheckOut.toFixed(2)}</h6>
                    </div>
    `;
    }
}

//nav edit
function calculateNavTotalCost(){
    const cart =JSON.parse(localStorage.getItem('cart')) || [];
    const subtotal =cart.reduce((total,item) => {
        const price = parseFloat(item.availableItemsPrice.replace(/[^\d.]/g, ''));
        return total + (isNaN(price) ? 0 : price);
    },0)
    const itemCount = cart.length;
    // Get the existing elements inside .cart-header
    const itemCountEl = document.querySelector('.checkout-price h6:nth-child(1)');
    const subtotalEl = document.querySelector('.checkout-price h6:nth-child(2)');

    if (itemCountEl && subtotalEl) {
     itemCountEl.textContent = `${itemCount} ITEM${itemCount === 1 ? '' : 'S'}`;

    subtotalEl.textContent = `CAD $${subtotal.toFixed(2)}`;
    }
    
}

if (mainImg) {
document.getElementById('change-to-shoe1').addEventListener('mouseover', () =>{
    mainImg.classList.add('fade');
   mainImg.src='image/yellowBoot.avif' 

   setTimeout(() => {
    mainImg.classList.remove('fade');
  }, 300);
})

document.getElementById('change-to-shoe2').addEventListener('mouseover', () =>{
    mainImg.classList.add('fade');
    mainImg.src='image/boatshoe.avif' 

    setTimeout(() => {
        mainImg.classList.remove('fade');
      }, 300);
 })

 document.getElementById('change-to-shoe3').addEventListener('mouseover', () =>{
    mainImg.classList.add('fade');
    mainImg.src='image/Euro hiker.avif' 

    setTimeout(() => {
        mainImg.classList.remove('fade');
      }, 300);
 })

 document.getElementById('change-to-shoe4').addEventListener('mouseover', () =>{
    mainImg.classList.add('fade');
    mainImg.src='image/fieldBoot.avif' 
    
    setTimeout(() => {
        mainImg.classList.remove('fade');
      }, 300);
 });
}
  
});