function generate_dog_image(){
    const dog_image=document.getElementById("image");
        const para=document.getElementById("para");
const response= fetch("https://dog.ceo/api/breeds/image/random")
.then((response)=>{
    const data=response.json()
    return data
}).then((data)=>{
   // console.log(data.message);
    para.innerText=data.message
    dog_image.src=data.message
}).catch(()=>{
    console.log("api calling failed")
})
}