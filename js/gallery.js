function upDate(previewPic) {
    // Confirm that the event fired and inspect the selected image.
    console.log("Preview event triggered");
    console.log("Alt: " + previewPic.alt);
    console.log("Source: " + previewPic.src);

    // Display the image description and update the background.
    const image = document.getElementById("image");
    image.textContent = previewPic.alt;
    image.style.backgroundImage = 'url("' + previewPic.src + '")';
}

function unDo() {
    // Restore the original background and instruction text.
    const image = document.getElementById("image");
    image.style.backgroundImage = 'url("")';
    image.textContent = "Hover over an image below to display here.";
}
