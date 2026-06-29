//your JS code here. If required.
const output = document.getElementById("output");
const btn = document.getElementById("download-images-button");

const images = [
  { url: "https://picsum.photos/id/237/200/300" },
  { url: "https://picsum.photos/id/238/200/300" },
  { url: "https://picsum.photos/id/239/200/300" },
];

function downloadImage(url){

    return new Promise((resolve,reject)=>{

        const img = new Image();

        img.onload=()=>{

            resolve(img);

        }

        img.onerror=()=>{

            reject("Image failed");

        }

        img.src=url;

    });

}
btn.addEventListener("click", () => {

    Promise.all(
        images.map(image => downloadImage(image.url))
    )
    .then((imgs) => {

        imgs.forEach((img) => {
            output.appendChild(img);
        });

    })
    .catch((err) => {
        console.log(err);
    });

});