document.getElementById("ndviInput").addEventListener("change", function() {
    let img = new Image();
    img.onload = function() {
        let canvas = document.getElementById("ndviCanvas");
        let ctx = canvas.getContext("2d");

        canvas.width = img.width;
        canvas.height = img.height;

        ctx.drawImage(img, 0, 0);

        let data = ctx.getImageData(0, 0, img.width, img.height);
        let pixels = data.data;

        for (let i = 0; i < pixels.length; i += 4) {
            let r = pixels[i];
            let g = pixels[i+1];
            let ndvi = (g - r) / (g + r + 0.1);

            if (ndvi > 0.1) { pixels[i] = 0; pixels[i+1] = 255; pixels[i+2] = 0; }
            else { pixels[i] = 255; pixels[i+1] = 0; pixels[i+2] = 0; }
        }

        ctx.putImageData(data, 0, 0);
    };

    img.src = URL.createObjectURL(this.files[0]);
});
