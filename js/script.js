function toggleForm(formType) {
    if (formType === 'login') {
      document.getElementById('login-form').style.display = 'block';
      document.getElementById('signup-form').style.display = 'none';
      document.getElementById('reset-form').style.display = 'none';
      document.getElementById('login-tab').classList.add('active');
      document.getElementById('signup-tab').classList.remove('active');
    } else {
      document.getElementById('signup-form').style.display = 'block';
      document.getElementById('login-form').style.display = 'none';
      document.getElementById('reset-form').style.display = 'none';
      document.getElementById('signup-tab').classList.add('active');
      document.getElementById('login-tab').classList.remove('active');
    }
  }
  
  function showResetForm() {
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('reset-form').style.display = 'block';
  }
  
  function goBack() {
    document.getElementById('reset-form').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';
  }
  
  function onGoogleSignIn(googleUser) {
    // Retrieve the user's ID token and basic profile information
    var id_token = googleUser.getAuthResponse().id_token;
    var profile = googleUser.getBasicProfile();
  
    // Send the ID token to your server for verification and user authentication
    // Implement the necessary server-side logic to handle the Google Sign-In token
  
    // Example AJAX request to send the ID token to the server
    // Replace 'your-server-endpoint' with your actual server endpoint
    // Replace 'YOUR_ID_TOKEN' with the actual name you want to use to send the token
    var xhr = new XMLHttpRequest();
    xhr.open('POST', 'your-server-endpoint');
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    xhr.onload = function() {
      // Handle the server response
      // You may redirect the user to the authenticated page or perform any necessary action
    };
    xhr.send('idtoken=' + id_token);
  }
  
  // Initialize the Google Sign-In API
  function initializeGoogleSignIn() {
    gapi.load('auth2', function() {
      gapi.auth2.init({
        client_id: 'YOUR_CLIENT_ID' // Replace with your actual Google OAuth client ID
      }).then(function() {
        // Render the Google Sign-In button
        gapi.signin2.render('google-signin-button', {
          'scope': 'profile email',
          'width': 240,
          'height': 50,
          'longtitle': true,
          'theme': 'dark',
          'onsuccess': onGoogleSignIn
        });
      });
    });
  }
  
  // Call the function to initialize Google Sign-In
  initializeGoogleSignIn();
      