document.getElementById("profile-pic").addEventListener("change", function(event) {
    const file = event.target.files[0];
    const preview = document.getElementById("uploaded-pic");
  
    if (file) {
      const reader = new FileReader();
      reader.onload = function(e) {
        preview.src = e.target.result; // Set the preview image
      };
      reader.readAsDataURL(file); // Read the uploaded file
    }
  });