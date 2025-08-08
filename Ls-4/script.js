// let btnClick = document.getElementById('btnClick')
// let input = document.getElementById('nameInput')

// btnClick.addEventListener('click' , () =>{
// console.log('meni bosting karom 💩');

// })

// add qo'shish
// evennt xodisa
// xodisalar nazoratchisi qo'shish


// input.addEventListener('input' , (event) =>{
// console.log(event.target.value);
// })

const minus = document.getElementById('decrement')
const plus = document.getElementById ('increment')
const count = document.getElementById('count')

let amountCount = 0
minus.addEventListener('click' , () =>{
amountCount--
count.innerHTML=amountCount
console.log('minus bosildi');


})

  document.getElementById("increment").addEventListener("click", function () {
    const count = document.getElementById("count");
    count.innerText = parseInt(count.innerText) + 1;
  });

