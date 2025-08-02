import Heeder from "./Heeder"
import Section2 from "./section2"
import Section3 from "./section3"
import Footer from "./footer"
import Section4 from "./section4"
import img3 from "./IMG/TV3.jpeg"
import img4 from "./IMG/TV4.jpeg"

function App(){
  return <div>

    < Heeder />
    < Section2 />
    < Section3 />

    <div>
       <h1 className=" ml-[25%] sm:ml-[40%] text-3xl font-semibold mb-5">Rleted Products</h1>
<div className="flex justify-center gap-10 px-10">
      < Section4  btn="Next" img4={img3}  icon="Add To cart " title="MI Smart Android HD TV" mony="40.00"/>

     < Section4  btn="-10%" img4={img4}  icon="Add To cart" title="SONY BRAVIA XR Android TV" mony="800.00"/>
     < Section4  btn="-20%" img4={img3}  icon="Add To cart" title="KONKA OLED Android HD TV" mony="40.00"/>
     < Section4  btn="30%" img4={img3}  icon="Out of stock"/>
   
</div>
    </div>
    
    < Footer />
    
  
    

  </div>
}

export default App