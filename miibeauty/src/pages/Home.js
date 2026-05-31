import React from "react";
import hero from "../assets/first.png";
import lips from "../assets/lips1.jpeg";
import eyes from "../assets/eyes1.jpeg";
import face from "../assets/face1.jpeg";
import matte from "../assets/matte1.jpeg";
import download from "../assets/download.jpg";
import eyeshadow from '../assets/Eyeshadow1.jpeg'
import lipstick from "../assets/lipstick.png";
import mascara from "../assets/mascara2.webp";
import blush from "../assets/blush.webp";
import serum from "../assets/serum.webp";
import cream from "../assets/cream.png";

function Beauty( { addToCart }) {

  return (
    <div>

      <div className="hero">

        <img src={hero} alt="hero" className="hero-img" />

        <div className="hero-text">
          <h1> THE NEW Collection</h1>

          <button>Shop Now</button>
        </div>

      </div>


      <div className="gallery">

        <img src={lips} alt="lips" />

        <img src={eyes} alt="eyes" />

        <img src={face} alt="face" />

        <img src={matte} alt="matte" />

        <img src={download} alt="download" /> 


      </div>


     <div className="products">

  
  <div className="prod">
    <img src={lipstick} alt="lipstick" />

    <h6>Lipstick</h6>

    <p>$21.00</p>

    <button className="prod-btn" onClick={()=> 
    addToCart({
        name:"Lipstick",price:21.00
      })
    }>Add</button>
  </div>

   <div className="prod">
    <img src={eyeshadow} alt="eyeshadow" />

    <h6>Eyeshadow</h6>

    <p>$67.00</p>

    <button className="prod-btn" onClick={()=> 
    addToCart({
        name:"Eyeshadow",price:67.00
      })
    }>Add</button>
  </div>

  <div className="prod">
    <img src={blush} alt="blush" />

    <h6>Blush</h6>

    <p>$32.00</p>

    <button className="prod-btn" onClick={()=> 
    addToCart({
        name:"Blush",price:32.00
      })
    } >Add</button>
  </div>

  <div className="prod" >
    <img src={lips} alt="gloss" />

    <h6>Gloss</h6>

    <p>$18.00</p>

    <button className="prod-btn" onClick={()=> 
    addToCart({
        name:"Gloss",price: 18.00
      })
    }>Add</button>
  </div>



  <div className="prod">
    <img src={mascara} alt="mascara" />

    <h6>Mascara</h6>

    <p>$25.00</p>

    <button className="prod-btn" onClick={()=> 
    addToCart({
        name:"Mascara",price:25.00
      })
    }>Add</button>
  </div>


  <div className="prod">
    <img src={cream} alt="cream" />

    <h6>Skincare Cream</h6>

    <p>$40.00</p>

    <button className="prod-btn" onClick={()=> 
    addToCart({
        name:"Skincare cream",price:40.00
      })
    } >Add</button>
  </div>

  <div className="prod">
    <img src={serum} alt="serum" />

    <h6>Serum</h6>

    <p>$55.00</p>

    <button className="prod-btn" onClick={()=> 
    addToCart({
        name:"Serum",price:55.00
      })
    } >Add</button>
  </div>

</div>

     
      <footer className="footer">

        <h2>JOIN THE GLOW</h2>

        <p>© MII Beauty</p>

      </footer>

    </div>
  );
}

export default Beauty