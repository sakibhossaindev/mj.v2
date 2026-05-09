

    function speak(text) {
      let speech = new SpeechSynthesisUtterance(text);
      speech.lang = "en-US";
      window.speechSynthesis.speak(speech);
    }

    function startListening() {

      let recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
      recognition.lang = "en-US";

      recognition.onresult = function (event) {

        let command = event.results[0][0].transcript.toLowerCase();

        console.log("You said:", command);

        if (command.includes("open youtube")) {
          speak("Opening YouTube");

          // 🔥 FIX: timeout দিলে browser allow করে
          setTimeout(() => {
            window.location.href = "https://youtube.com";
          }, 800);

        }

        else if (command.includes("open google")) {
          speak("Opening Google");
          setTimeout(() => {
            window.location.href = "https://google.com";
          }, 800);
        }

        else if (command.includes("time")) {
          speak(new Date().toLocaleTimeString());
        }


        else if (command.includes("hello")) {
          speak("Hello I am MJ");
        }

        else {
          speak("Command not recognized");
        }

      }

      recognition.onend = () => startListening();

      recognition.start();
    }

    startListening();

  