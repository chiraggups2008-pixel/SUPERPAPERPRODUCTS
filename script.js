// Your WhatsApp number: digits only, with country code (91 for India). Example: "919876543210"
var WHATSAPP_NUMBER = "910000000000";

// When the "Send on WhatsApp" button is clicked...
document.getElementById("send").addEventListener("click", function () {
  var name = document.getElementById("name").value;
  var product = document.getElementById("product").value;
  var details = document.getElementById("details").value;

  // Build the message text
  var message = "Hello, I would like a quote.\nName: " + name +
                "\nProduct: " + product + "\nDetails: " + details;

  // Open WhatsApp with the message ready to send
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message), "_blank");
});
