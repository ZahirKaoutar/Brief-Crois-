 const ContainerExpe =document.querySelector(".experience");
 const form=document.querySelector("form")

 const AddExperiece =document.querySelector(".btnAjout");
 const Addnewworker=document.querySelector(".addemployer")


const modalOverlay = document.querySelector(".modalOverlay");

const closeModal = document.querySelector(".closeModal");

Addnewworker.addEventListener("click",()=>{
    modalOverlay.style.display="flex"

})
closeModal.addEventListener("click",()=>{
     modalOverlay.style.display="none"

})


AddExperiece.addEventListener("click",()=>{
    const Expprecedent = document.createElement('div')
    Expprecedent.classList.add('Expperecedent')
    Expprecedent.innerHTML=`<div>
                        <label for="post">Nom de post</label>
                        <input id="post" class="post" required type="text" name="post">
                    </div>
                     <div>
                        <label for="periodeDeb">Priode DEbut</label>
                        <input id="periodeDeb"  class="periodeDeb" required type="date" name="periodeDeb">
                    </div>
                    <div>
                        <label for="periodeDeb">Priode fin</label>
                        <input id="periodeFin" class="periodeFin" required type="date" name="periodeFin">
                    </div>
                    <div>
                        <label for="nameCompangie">Nom de la compagnie</label>
                        <input id="nameCompangie" class="nameCompangie" required type="text" name="nameCompangie">
                    </div>
                    <div>
                        <button class="btnSupprimer">Supprimer</button>
                        
                    </div>  `

        ContainerExpe.appendChild(Expprecedent)
    
})



