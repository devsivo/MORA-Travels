function showwindow() {
        document.getElementById("window").style.display = "block";
        document.getElementById("window").style.transition = "all 0.3s ease";
    }

    function hide() {
        document.getElementById("window").style.display = "none";
        document.getElementById("window").style.transition = "all 0.3s ease";
    }
    function validateForm() {
        var name = document.getElementById("name").value;
        var email = document.getElementById("email").value;
        var message = document.getElementById("message").value;

        if (name == "" || email == "" || message == "") {
            alert("Please fill out all fields.");
            return false;
        }
        else {
            alert("Thank you " + name + " for your Feedback!");
            return true;
        }
    }