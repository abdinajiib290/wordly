const form = document.getElementById('form');
const input = document.getElementById('input');
const result = document.getElementById('result');

// console.log(form);
// console.log(input)
form.addEventListener('submit', function(event){
    event.preventDefault();

    const wordUser = input.value.trim();

    fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${wordUser}`)
    .then(function(response){
        if(!response.ok){
            throw new Error('Something went wrong');
        }
        return response.json();
    })
    
    .then(function(data){
        const wordAPI = data[0].word;
        const definition = data[0].meanings[0].definitions[0].definition;

        const phonetic = data[0].phonetics[0]?.text || "No pronunciation available";
       

        const meanings = data[0].meanings;
        let allSynonyms = [];

        meanings.forEach(function(meaning) {
            if (meaning.synonyms && meaning.synonyms.length > 0) {
                allSynonyms = allSynonyms.concat(meaning.synonyms);
            }
        });

        let synonyms;

        if (allSynonyms.length > 0) {
            synonyms = allSynonyms.join(', ');
        } else {
            synonyms = "No synonyms found";
        }

        result.innerHTML = `
            <h3>${wordAPI}</h3>
            <p><strong>Pronunciation:</strong> ${phonetic}</p>
            <p>${definition}</p>
            <p><strong>Synonyms:</strong> ${synonyms}</p>
        `;
        // console.log('data')
        result.style.display = 'block'
    })
    .catch(function(error){
        result.innerHTML = 'We cannot find this word here';
    })
});