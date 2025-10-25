document.addEventListener("DOMContentLoaded", () => { // the code wil fxn once the html page is fully loaded and examined
    const imageContainer = document.querySelectorAll(".image-slider");
    const nextBtn = document.querySelectorAll(".next");
    const prevBtn = document.querySelectorAll(".prev");

    let currentIndex = 0;// the actual image index

  function testimonyShow(index) {
    imageContainer.forEach(( imageContainer, i) => {
      if (i === index) { // will only show the image once this index is reached and display the others as none
         imageContainer.style.display = "flex";
      } else {
         imageContainer.style.display = "none";
      }
    });
  }

  testimonyShow(currentIndex); //calingthe testimony fxn and displaying the image of current index 0 the 1st one

  nextBtn.forEach((button) => { // chose each btn and the fxn inside it will fxn once the code is executed
    button.addEventListener("click", () => {
      currentIndex++; // moves to the next image  +1
      if (currentIndex >=  imageContainer.length) {
        currentIndex = 0;
      }
      testimonyShow(currentIndex); // calls the fxn and display the next image of index 1
    });
  });

  prevBtn.forEach((button) => {
    button.addEventListener("click", () => {
      currentIndex--; // moves to the previous image -1
      if (currentIndex < 0) { 
        currentIndex =  imageContainer.length - 1;
        // if the current index has gone below 0 like it os the last pic in the image slider,
        //if it has , it sets the current index to the index of the last image thus crating a looping effect in the reversed order    
      }
      testimonyShow(currentIndex);
    });
  });


});