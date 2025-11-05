const body = document.querySelector("body");
      const copyCode = document.querySelector(".copyCode");
      const btn1 = document.getElementById("myButton");
      const btn2 = document.getElementById("myButton2");

      // ✅ Initial HEX
      let hex1 = "#f03dba";
      let hex2 = "#1bffb3";

      // ✅ Convert HEX → RGB
      function hexToRGB(hex) {
        hex = hex.replace("#", "");
        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);
        return `rgb(${r}, ${g}, ${b})`;
      }

      // ✅ Random HEX generator
      function randomHEX() {
        const chars = "0123456789abcdef";
        let c = "#";
        for (let i = 0; i < 6; i++) {
          c += chars[Math.floor(Math.random() * 16)];
        }
        return c;
      }

      function updateGradient() {
        const rgb1 = hexToRGB(hex1);
        const rgb2 = hexToRGB(hex2);

        const gradient = `linear-gradient(to right, \n${rgb1}, ${rgb2})`;

        body.style.background = gradient;

        copyCode.innerText = `background: ${gradient};`;

        btn1.textContent = hex1;
        btn2.textContent = hex2;

        btn1.style.background = rgb1;
        btn2.style.background = rgb2;

        btn1.style.color = getContrast(rgb1);
        btn2.style.color = getContrast(rgb2);
      }

      function getContrast(rgb) {
        const nums = rgb.match(/\d+/g).map(Number);
        const brightness =
          (nums[0] * 299 + nums[1] * 587 + nums[2] * 114) / 1000;
        return brightness > 150 ? "#111" : "#fff";
      }

      btn1.addEventListener("click", () => {
        hex1 = randomHEX();
        updateGradient();
      });

      btn2.addEventListener("click", () => {
        hex2 = randomHEX();
        updateGradient();
      });

      copyCode.addEventListener("click", () => {
        navigator.clipboard.writeText(copyCode.innerText);
        copyCode.classList.add("copied");
        copyCode.innerText = "✅ Copied!";
        setTimeout(() => {
          copyCode.classList.remove("copied");
          updateGradient();
        }, 1200);
      });

      updateGradient();