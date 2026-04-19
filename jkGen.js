const jokeDiv = document.getElementById('joke');
const jokeBtn = document.getElementById('jokeBtn');

  async function getJoke(){
    
    try{
      const response = await fetch('https://official-joke-api.appspot.com/random_joke');

      if(!response.ok){
        throw new Error(`couldn't get the  data`);
      }

      const joke = await response.json();

      // console.log(joke);
       jokeDiv.innerHTML = `<p>${joke.setup}</p> <p>${joke.punchline}</p>`;
    }catch(error){
      console.error("Error:",error)
    }
  }
  
  jokeBtn.addEventListener('click', getJoke);