
document.addEventListener('DOMContentLoaded', function() {
  var form = document.getElementById('registerForm');
  
  if (!form) return;

  form.addEventListener('submit', function(event) {
    event.preventDefault();
    

    clearErrors();

    var isValid = true;

   
    var fullNameInput = document.getElementById('fullName');
    var fullNameVal = fullNameInput.value.trim();
    if (fullNameVal === '') {
      setError(fullNameInput, 'Full Name is required.');
      isValid = false;
    } else if (fullNameVal.length < 5) {
      setError(fullNameInput, 'Full Name must be at least 5 characters long.');
      isValid = false;
    } else {
      setSuccess(fullNameInput);
    }

  
    var emailInput = document.getElementById('email');
    var emailVal = emailInput.value.trim();
    var emailError = validateEmailNoRegex(emailVal);
    if (emailError) {
      setError(emailInput, emailError);
      isValid = false;
    } else {
      setSuccess(emailInput);
    }

    var passwordInput = document.getElementById('password');
    var passwordVal = passwordInput.value;
    var passwordError = validatePasswordNoRegex(passwordVal);
    if (passwordError) {
      setError(passwordInput, passwordError);
      isValid = false;
    } else {
      setSuccess(passwordInput);
    }

    
    var genderRadios = document.getElementsByName('gender');
    var genderSelected = false;
    var genderValue = '';
    for (var i = 0; i < genderRadios.length; i++) {
      if (genderRadios[i].checked) {
        genderSelected = true;
        genderValue = genderRadios[i].value;
        break;
      }
    }
    var radioGroupContainer = document.querySelector('.radio-group');
    if (!genderSelected) {
      setError(radioGroupContainer, 'Please select your Gender.');
      isValid = false;
    } else {
      setSuccess(radioGroupContainer);
    }


    var daySelect = document.getElementById('dob-day');
    var monthSelect = document.getElementById('dob-month');
    var yearSelect = document.getElementById('dob-year');
    var dobGroupContainer = document.querySelector('.form-select-group');
    
    var dayVal = daySelect.value;
    var monthVal = monthSelect.value;
    var yearVal = yearSelect.value;

    if (dayVal === '' || monthVal === '' || yearVal === '') {
      setError(dobGroupContainer, 'Please select a complete Date of Birth.');
      isValid = false;
    } else {
      // Age computation
      var birthDate = new Date(parseInt(yearVal), parseInt(monthVal) - 1, parseInt(dayVal));
      var today = new Date();
      var age = today.getFullYear() - birthDate.getFullYear();
      var monthDiff = today.getMonth() - birthDate.getMonth();
      
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }

      if (age < 13) {
        setError(dobGroupContainer, 'Registration failed. You must be at least 13 years old.');
        isValid = false;
      } else {
        setSuccess(dobGroupContainer);
      }
    }


    if (isValid) {
      showSuccessPopup(fullNameVal);
      form.reset();
      clearSuccessClasses();
    } else {
      // Trigger card shake micro-interaction on validation error
      var card = document.querySelector('.register-card');
      card.classList.add('shake');
      setTimeout(function() {
        card.classList.remove('shake');
      }, 400);
    }
  });


  function validateEmailNoRegex(email) {
    if (email === '') return 'Email is required.';
    
    // Count '@' symbols
    var atCount = 0;
    var atIndex = -1;
    for (var i = 0; i < email.length; i++) {
      if (email[i] === '@') {
        atCount++;
        atIndex = i;
      }
    }
    
    if (atCount !== 1) {
      return "Email must contain exactly one '@' symbol.";
    }
    

    if (atIndex === 0 || atIndex === email.length - 1) {
      return "Invalid email format.";
    }

  
    var dotIndex = email.indexOf('.', atIndex + 2);
    
    if (dotIndex === -1) {
      return "Email must contain a domain dot (e.g., .com) after the '@'.";
    }


    if (dotIndex === email.length - 1) {
      return "Email domain cannot end with a dot.";
    }


    if (email.indexOf(' ') !== -1) {
      return "Email cannot contain spaces.";
    }

    return null; 
  }

  function validatePasswordNoRegex(password) {
    if (password === '') return 'Password is required.';
    if (password.length < 8) return 'Password must be at least 8 characters long.';

    var hasUpper = false;
    var hasDigit = false;

    for (var i = 0; i < password.length; i++) {
      var c = password[i];
      if (c >= 'A' && c <= 'Z') {
        hasUpper = true;
      } else if (c >= '0' && c <= '9') {
        hasDigit = true;
      }
    }

    if (!hasUpper) {
      return 'Password must contain at least one uppercase letter (A-Z).';
    }
    if (!hasDigit) {
      return 'Password must contain at least one number (0-9).';
    }

    return null; 
  }

 
  function setError(inputElement, message) {
    var parent = inputElement.closest('.form-group') || inputElement.parentElement;
    parent.classList.add('error');
    parent.classList.remove('success');
    var errorDiv = parent.querySelector('.error-msg');
    if (errorDiv) {
      errorDiv.textContent = message;
    }
  }

  function setSuccess(inputElement) {
    var parent = inputElement.closest('.form-group') || inputElement.parentElement;
    parent.classList.remove('error');
    parent.classList.add('success');
  }

  function clearErrors() {
    var groups = document.querySelectorAll('.form-group');
    groups.forEach(function(group) {
      group.classList.remove('error');
    });
  }

  function clearSuccessClasses() {
    var groups = document.querySelectorAll('.form-group');
    groups.forEach(function(group) {
      group.classList.remove('success');
    });
  }

  function showSuccessPopup(name) {
    alert('ACCESS GRANTED. Welcome to TechnoSpace, agent ' + name.toUpperCase() + '! Your registration was successful.');
  }
});
