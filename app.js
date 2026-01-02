const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<input id="w" type="number" value="70" step="0.1" placeholder="kg" /><input id="h" type="number" value="175" step="0.1" placeholder="cm" />';
function run(){const w=Number(document.getElementById('w').value||0),h=Number(document.getElementById('h').value||0)/100;if(!w||!h){out.textContent='Enter valid values';return;}const bmi=w/(h*h);let cls='Normal';if(bmi<18.5)cls='Underweight';else if(bmi<25)cls='Normal';else if(bmi<30)cls='Overweight';else cls='Obesity';out.textContent=`BMI: ${bmi.toFixed(2)}\nCategory: ${cls}`;}
ui.addEventListener('input',run);run();
