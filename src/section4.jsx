import img4 from "./IMG/TV1.png"
function Section4(props){
    return <div>
    

     <div className="bg-slate-200 h-[300px] w-[200px] relative mb-5 rounded-[5px] ">
            <i className="fa-regular fa-heart text-xl absolute top-2 right-2"></i>
            <button className="bg-green-700 text-white rounded-[15px] px-3  absolute top-2 ml-5">{props.btn}</button>
            <img src={props.img4} alt="" className="absolute top-[100px] w-[180px] ml-2" />
            <button className="bg-white absolute top-[250px] px-7 py-1 ml-[10%] "> <i className="fa-solid fa-shopping-cart text-1xl font-semibold"></i> {props.icon}</button>


     </div>
     <div>
        <p>{props.title}</p>
        <h1 className="ml-10">${props.mony}</h1>
     </div>


    </div>
}
export default Section4