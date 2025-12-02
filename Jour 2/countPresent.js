const rennes= [
    ["Dasher","Présent"],["Dancer","Vétérinaire"],["Prancer","Présent ?"],["Vixen","Spa"],["Comet","Présent"],["Cupid","Parti"],["Donner","Présent"],["Blitzen","Présent"]
]

let i=0
let nombreRennePresent=0

const element=document.querySelector('#nombre-rennes')

for(i=0;i<rennes.length;i++) {
    if(rennes[i][1]==="Présent"){
        nombreRennePresent++
    }    
}

const phrase=`Il y a ${nombreRennePresent} rennes présents !`;
console.log(phrase);

element.textContent=phrase

