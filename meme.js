var texts;
const textInput = document.getElementById("text-input");

const canvas = document.getElementById("meme")
const ctx = canvas.getContext("2d");

const downloadButton = document.getElementById("download");

const img = new Image();
img.onload = function () {
    drawCanvas();
}
img.src = './meme.png';

function drawCanvas(text = '') {
    ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    ctx.drawImage(img, 0, 0, canvas.clientWidth, canvas.clientHeight);
    ctx.font = '65px FZYaoTi';
    ctx.fillStyke = 'black';
    if (text) {

    } else {
        text = 'NULL';
    }
    var x = 0;
    var y = 0;
    for (let i = 0; i < text.length; i++) {
        ctx.fillText(text[i], 125 + x, 240 + y)
        x += 60;
        if (x > 240) {
            x = 0;
            y += 90;
        }
    }

};

textInput.oninput = function () {
    texts = textInput.value;
    drawCanvas(texts);
}

function downloadCanvas() {
    const link = document.createElement('a');
    link.download = 'meme.png';

    // 将Canvas转换为Data URL
    link.href = canvas.toDataURL('image/png');

    // 触发下载
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

downloadButton.addEventListener('click', downloadCanvas);