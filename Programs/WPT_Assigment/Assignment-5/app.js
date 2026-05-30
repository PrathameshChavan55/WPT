async function fetchData(){
            try{
                const input = document.getElementById('input-data').value;
                // if (!input) {
                //     alert("Please enter a search term");
                //     return;
                // }
                document.getElementById("waiting").innerHTML ="waiting......";

                const response = await fetch(`https://newsapi.org/v2/everything?q=${input}&apiKey=8ac5a7df07624996b72d123dc7537043`);
                // setTimeout(()=>{
                    document.getElementById("waiting").innerHTML = "";
                // });
                const newsData = await response.json();
                const {status, totalResults, articles} = newsData;
                const newContainer = document.getElementById('new-container');
                newContainer.innerHTML = "";

                articles.forEach(element => {
                    const {title , urlToImage, description, url} = element;
                     const imageSource = urlToImage ? urlToImage : '';

                    const cardHTML = `
                        <div class="card" style="width: 18rem;">
                            <img src="${imageSource}" class="card-img-top" alt="...">
                            <div class="card-body">
                                <h5 class="card-title">${title}</h5>
                                <p class="card-text">${description}</p>
                                <a href="${url}" class="btn btn-primary">Detials</a>
                            </div>
                        </div>
                    `;
                    newContainer.innerHTML += cardHTML;
                    // newContainer.appendChild(card);
                });
                console.log(newsData)
            }catch(error){
                // console.error(error);
                alert("response not found");
            }
        }


        // const {title , urlToImage, description} = articles[0];
        // document.getElementById("card-image").setAttribute("src", urlToImage);
        // document.getElementById("card-title").innerHTML = title;
        // document.getElementById("c   ard-desc").innerHTML = description;

        // for(let i=0; i<10; i++){
        //     const {title , urlToImage, description} = articles[i];
        //     const carddata =  document.getElementById('card-data')
        //     const cardimage =document.getElementById("card-image").setAttribute("src", urlToImage);
        //     const cardtitle =document.getElementById("card-title").innerHTML = title;
        //     const carddesc =document.getElementById("card-desc").innerHTML = description;
            
        // }