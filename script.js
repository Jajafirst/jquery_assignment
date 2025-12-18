$(document).ready(function () {

  $("#myForm").submit(function (e) {
    e.preventDefault(); // prevent form submit
    let valid = true;

    // reset errors
    $(".error").text("");
    $(".error-inline").text("");
    $("input, select").removeClass("error-border");

    // username
    if ($("#username").val().trim() === "") {
      $("#username").addClass("error-border");
      $("#username-error").text("this field must not be empty");
      valid = false;
    }

    // email
    if ($("#email").val().trim() === "") {
      $("#email").addClass("error-border");
      $("#email-error").text("this field must not be empty");
      valid = false;
    }

    // password
    if ($("#password").val().trim() === "") {
      $("#password").addClass("error-border");
      $("#password-error").text("this field must not be empty");
      valid = false;
    }

    // confirm password empty
    if ($("#confirm-password").val().trim() === "") {
      $("#confirm-password").addClass("error-border");
      $("#confirm-password-error").text("this field must not be empty");
      valid = false;
    }

    // confirm password mismatch
    if (
      $("#confirm-password").val() !== "" &&
      $("#confirm-password").val() !== $("#password").val()
    ) {
      $("#confirm-password").addClass("error-border");
      $("#confirm-password-error").text(
        "confirmed password mismatched the password"
      );
      valid = false;
    }

    // topics
    if ($("input[name='topic']:checked").length === 0) {
      $("#topic-error").text("At least one topic must be selected");
      valid = false;
    }

    // gender
    if ($("#gender").val() === "") {
      $("#gender").addClass("error-border");
      $("#gender-error").text("please choose your gender");
      valid = false;
    }

    // final result
    if (valid) {
      alert("Form submitted successfully!");
    }
  });
});