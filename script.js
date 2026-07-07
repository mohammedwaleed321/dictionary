const word_el = document.getElementById("word");
const definition = document.getElementById("definition");
async function enter() {
    const resoponse = await fetch('https://api.api-ninjas.com/v1/dictionary?word=' + word_el.value, {
            method: 'GET', 
            headers: {
                'X-Api-Key': 'gAfLGXGR4uJ7KYXHkebE4eaXiUTYfFnWPqpQY0in'
            }
        });
    const data = await resoponse.json();
    if(word_el.value == "") {
        alert('Please enter a word');
    }
    else if(word_el.value != "") {
        console.log(data);
        if(data.valid == true) {
            definition.style.display = 'flex';
            definition.innerHTML = "";
            definition.innerHTML += '<h2>' + word_el.value + "'s definition" + '</h2>';
            definition.innerHTML += '<p>' + data.definition + '</p>';
        }
    }
    if(data.valid == false) {
        alert('no definition for ' + word_el.value);
    }
}