const inputUrl = document.querySelector('.inputUrl'),
  outputDisplay = document.querySelector('.display-section')

async function fetchData() {
  let response = await fetch("http://localhost:3000/fetchData", {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      url: inputUrl.value
    })
  })
  const data = await response.json()
  outputDisplay.innerHTML = `
        <div class="img-holder">
        <img src="${data.thumbnail}" alt="${data.title}">
        </div >
    <div class="video-details"></div>
  `

  console.log(data)
}
