        let started = false;
        let idleTimer;

        // ⏰ CLOCK FUNCTION
        function showTime() {
            if (started) return; // stop clock if user is using calculator

            let now = new Date();
            let time = now.toLocaleTimeString();

            document.getElementById("output").textContent = time;
        }

        // update clock every second
        setInterval(showTime, 1000);

        // reset idle timer every time user interacts
        function resetIdle() {
            started = true;
            clearTimeout(idleTimer);

            ; // 5 seconds idle → show clock again
        }

        function insertvalue(value) {
            resetIdle();

            let output = document.getElementById("output");
        function addtext() {
          let output = document.getElementById("output").textContent = "New text inserted!";

        }
            // replace clock text on first use
            if (!started || output.textContent.includes(":")) {
                output.textContent = "";
            }

            started = true;
            output.textContent += value;
        }

        function deleteLast() {
            resetIdle();

            let output = document.getElementById("output");
            output.textContent = output.textContent.slice(0, -1);
        }

        function clearAll() {
            document.getElementById("output").textContent = "00:00:00";
            started = false;
        }

        function calculate() {
            resetIdle();

            let output = document.getElementById("output");

            try {
                let expression = output.textContent
                    .replaceAll("×", "*")
                    .replaceAll("÷", "/");

                output.textContent = eval(expression);
            } catch {
                output.textContent = "Error";
            }
        }
        