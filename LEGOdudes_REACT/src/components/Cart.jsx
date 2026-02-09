import CartItem from "./CartItem"
export default     function Cart({isOpen, cart, setCart, totalSum}){
    return(
       <section id="cart" className={isOpen ? "" : "hidden"}>
            <table id="cart-items">
                <tbody>
                 {cart.length <= 0 ? 
                  (<tr>
                    <td>Ingen varer i handlekurv</td>
                  </tr>) : (cart.map(p => <CartItem key={p.prodid} p={p} setCart={setCart} />))
                 }
                </tbody>
            </table>
            <p>Total pris: <span id="total-price">{totalSum}</span> NOK</p>
        </section>
    )
  }