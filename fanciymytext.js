

function myFunction() {
    alert("hello world!");
}

function biggerText() {
    document.getElementById("text-input").style.fontSize = "24pt";
}

function Mooify() {
    document.getElementById("text-input").value = document.getElementById("text-input").value.toUpperCase();

    // Get the current text
    var textArea = document.getElementById("text-input");
    var text = textArea.value.toUpperCase();

    // Split by periods to find sentences
    var sentences = text.split(".");

    // Process each sentence (except the last empty one if text ends with period)
    for (var i = 0; i < sentences.length; i++) {
        if (sentences[i].trim() !== "") {
            // Split sentence into words
            var words = sentences[i].trim().split(" ");

            // Add "-Moo" to the last word if there are words
            if (words.length > 0) {
                words[words.length - 1] = words[words.length - 1] + "-Moo";
            }

            // Rejoin the words
            sentences[i] = words.join(" ");
        }
    }

    // Rejoin sentences with periods
    textArea.value = sentences.join(".");
}

function styleText() {
    alert("Radio button changed!");

    if (document.getElementById("fancyshmancy").checked) {
        document.getElementById("text-input").style.fontWeight = "bold";
        document.getElementById("text-input").style.color = "blue";
        document.getElementById("text-input").style.textDecoration = "underline";
    } else if (document.getElementById("boringbetty").checked) {
        document.getElementById("text-input").style.fontWeight = "normal";
        document.getElementById("text-input").style.color = "black";
        document.getElementById("text-input").style.textDecoration = "none";
    }
}