// Get the total amount from the search query
var totalAmount = document.getElementById("totalAmount");
totalAmount.innerText = window.location.search.substring(1);
    
const closeCartBtn = document.querySelector("#close-cart");
  closeCartBtn.addEventListener("click", () => {
  const addressForm = document.getElementById("addressForm");
  addressForm.style.display = "none";
});

const customerclosebtn = document.querySelector("#cart");
  customerclosebtn.addEventListener("click", () => {
  const customerForm = document.getElementById("customerForm");
  customerForm.style.display = "none";
});
 
document.getElementById("editAddressBtn").addEventListener("click", function() {
document.getElementById("defaultAddress").style.display = "none";
document.getElementById("addressForm").style.display = "block";
});

document.getElementById("addressForm").addEventListener("submit", function(e) {
e.preventDefault();
var address1 = document.getElementById("address1").value;
var address2 = document.getElementById("address2").value;
var address3 = document.getElementById("address3").value;
var town = document.getElementById("town").value;
var region = document.getElementById("region").value;
var zipcode = document.getElementById("zipcode").value;
var country = document.getElementById("country").value;

var address = address1 + ", " + address2 + ", " + address3 + ", " + town + ", " + region + ", " + zipcode + ", " + country;
//edit address pannel
document.getElementById("defaultAddress").innerHTML = "Address: " + address;
document.getElementById("defaultAddress").style.display = "block";
document.getElementById("addressForm").style.display = "none";
});
//edit cutomer pannel
document.getElementById("editCustomerBtn").addEventListener("click", function() {
document.getElementById("defaultCustomer").style.display = "none";
document.getElementById("customerForm").style.display = "block";
});

document.getElementById("customerForm").addEventListener("submit", function(e) {
e.preventDefault();
var customerName = document.getElementById("customerName").value;
var phoneNumber = document.getElementById("phoneNumber").value;
var email = document.getElementById("email").value;

var customerDetails = customerName + ", " + phoneNumber + ", " + email;

document.getElementById("defaultCustomer").innerHTML = "Customer: " + customerDetails;
document.getElementById("defaultCustomer").style.display = "block";
document.getElementById("customerForm").style.display = "none";
});

/*
This section of code handles the payment processing.

First, it gets the name on the card, the card number, the expiration date, and the CVV.

Then, it performs the payment processing logic.

Finally, it updates the display with the payment details.
*/

document.getElementById("Payment").addEventListener("submit", function(e) {
  e.preventDefault();
  var nameoncard = document.getElementById("nameoncard").value;
  var number = document.getElementById("number").value;
  var month = document.getElementById("month").value;
  var year = document.getElementById("year").value;
  var cvv = document.getElementById("cvv").value;

  // Perform payment processing logic here

  // Update the display with payment details
  var paymentDetails = nameoncard + ", " + number + ", " + month + "/" + year + ", " + cvv;
  document.getElementById("paymentDetails").innerHTML = "Payment Details: " + paymentDetails;
  document.getElementById("paymentDetails").style.display = "block";
  document.getElementById("Payment").style.display = "none";
});

document.getElementById("proceedPaymentBtn").addEventListener("click", function() {
  var address1 = document.getElementById("address1").value;
  var address2 = document.getElementById("address2").value;
  var address3 = document.getElementById("address3").value;
  var town = document.getElementById("town").value;
  var region = document.getElementById("region").value;
  var zipcode = document.getElementById("zipcode").value;
  var country = document.getElementById("country").value;
  var customerName = document.getElementById("customerName").value;
  var phoneNumber = document.getElementById("phoneNumber").value;
  var email = document.getElementById("email").value;
  var nameoncard = document.getElementById("nameoncard").value;
  var number = document.getElementById("number").value;
  var month = document.getElementById("month").value;
  var year = document.getElementById("year").value;
  var cvv = document.getElementById("cvv").value;

  if (address1 && town && region && zipcode && country && customerName && phoneNumber && email && nameoncard && number && month && year && cvv) {
    // All details are filled, proceed with payment processing
    window.location.href = "page4suc.html";
  } else {
    // Some details are missing, show an error message
    alert("Please fill in all the details before proceeding with payment.");
  }
});
