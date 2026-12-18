const $=s=>document.querySelector(s)
let shade=''
const colors=[['Алая лава','#ff2015',0],['Ультрамарин','#244aff',235],['Лайм','#96ec32',93],['Орхидея','#bb5df7',283],['Серебро','#ddd',null]]
colors.forEach(([name,hex,hue],i)=>{
 const b=document.createElement('button')
 b.style.background=hex;b.title=name;b.setAttribute('aria-label',name)
 b.onclick=()=>{
  document.querySelectorAll('#palette button').forEach(el=>el.setAttribute('aria-pressed',el===b))
  $('img').style.filter=hue===null?'grayscale(1) brightness(1.45)':'hue-rotate('+hue+'deg)'
  shade=name; $('#color').textContent=name;calculate()
 }
 $('#palette').append(b)
 if(!i)b.click()
 else b.setAttribute('aria-pressed','false')
})
function calculate(){
 const service=$('#service'),car=$('#type'),remove=$('#remove').checked
 const price=Math.round((+service.value+(remove?service.selectedIndex===3?3000:15000:0))*car.value)
 $('output').textContent=price.toLocaleString('ru-RU')+' ₽'
 $('#details').textContent=[car,service].map(x=>x.selectedOptions[0].text).join(' — ')+(service.selectedIndex%3===0?' • '+shade:'')+(remove?' • со снятием старой плёнки':'')
}
$('#price').onchange=calculate
$('#save').onclick=()=>{
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob(['SHIFT — предварительный расчёт\n',$('#details').textContent,'\n',$('output').textContent],{type:'text/plain;charset=utf-8'}))
 link.download='shift.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
