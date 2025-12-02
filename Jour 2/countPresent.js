const rennes= [
    ["Dasher","Présent"],["Dancer","Vétérinaire"],["Prancer","Présent ?"],["Vixen","Spa"],["Comet","Présent"],["Cupid","Parti"],["Donner","Présent"],["Blitzen","Présent"]
]

let i=0
let nombreRennePresent=0

for(i=0;i<rennes.length;i++) {
    if(rennes[i][1]==="Présent"){
        nombreRennePresent++
    }    
}
console.log(`Il y a ${nombreRennePresent} rennes présents !`);
