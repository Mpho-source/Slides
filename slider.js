let images = ["https://cdn.pixabay.com/photo/2024/01/19/14/10/ai-generated-8519164_960_720.png",
    "https://images.unsplash.com/photo-1610099610040-ab19f3a5ec35?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bWVyY2VkZXN8ZW58MHx8MHx8fDA%3D",
    "https://images.pexels.com/photos/29739956/pexels-photo-29739956.jpeg",
    "https://images.pexels.com/photos/16717542/pexels-photo-16717542.jpeg",
    "https://images.pexels.com/photos/3541743/pexels-photo-3541743.jpeg",
    "https://images.pexels.com/photos/35050197/pexels-photo-35050197.jpeg",
    "https://images.pexels.com/photos/18370956/pexels-photo-18370956.jpeg",
    "https://images.pexels.com/photos/9686487/pexels-photo-9686487.jpeg"
]

let index = 0;

function nextS(){
    index = (index + 1)%images.length;

    document.getElementById("imgs").src = images[index];


}

setInterval(nextS, 1500);

