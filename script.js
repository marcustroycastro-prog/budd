const PASSWORD = "06-10-24"; // change this

const letterText = `Happy 20th monthsary and at the same time, Happy Valentine’s Day, baby!!

Sobrang saya ko na dumating ka sa buhay ko. Maraming salamat sa’yo at kay God na binigyan Niya ako ng taong mamahalin ako at tatanggapin nang buong-buo. Nagpapasalamat ako sa’yo kasi kahit marami akong nagawang hindi maganda at minsan nakakaapekto sa’yo, mas pinipili mo pa rin akong patawarin at mahalin lalo.

Sobrang thankful din ako kasi noong mga panahong wala ako, ikaw yung tumayong matatag para sa relasyon natin. Binibilhan at binibigyan mo ako ng mga bagay na hindi ko hinihingi pero alam mong kailangan ko, nang walang hinihintay na kapalit. Thank you for being genuine at sobrang understanding mo pagdating sa akin.

Hindi ko man maisa-isa lahat, tanda ko at pinapahalagahan ko bawat bagay — mula sa mga binibigay mo, sa mga pagkain, hanggang sa simpleng pag-aabot mo ng pera nang hindi ko alam. Sa bawat sandaling napapatulala ako, napapaisip ako kung deserve ba talaga kita, at ano bang ginawa ko para magkaroon ng taong katulad mo na tanggap ako kahit anong mangyari sa buhay at sa sarili ko.

Pakiramdam ko sobrang swerte ko, kasi bihira yung taong tatanggap sa’yo sa lahat ng pagbabago mo, lalo na kahit nakita mo na yung mga negative ko noon pa, pinili mo pa ring mag-stay.

Walang hanggan ang pasasalamat at pagmamahal ko sa’yo, Yna. Balang araw, dadalhin din kita sa bahay na pinapangarap mo — isang tahanan na tahimik at masaya. Hindi ako magsasawang ibigay sa’yo ang mga deserve mo hangga’t kaya ko. Mamahalin kita nang buo at tapat.`;

function checkPassword() {
  const input = document.getElementById("passInput").value;

  if (input === PASSWORD) {
    unlockLetter();
  } else {
    document.getElementById("error").innerText =
      "HINDI NAMAN YAN YUNG MONTHSARY NATIN AH!!";
    shake();
  }
}

function unlockLetter() {
  const letter = document.getElementById("letter");
  const card = document.getElementById("card");

  document.getElementById("error").innerText = "";

  letter.style.display = "block";
  letter.classList.add("fadeIn");

  typeEffect(letter, letterText);

  // remove password inputs
  setTimeout(() => {
    document.querySelector("input").style.display = "none";
    document.querySelector("button").style.display = "none";
  }, 500);
}

function typeEffect(element, text) {
  let i = 0;
  element.innerText = "";

  const timer = setInterval(() => {
    element.textContent += text[i];
    i++;
    if (i >= text.length) clearInterval(timer);
  }, 35);
}

function shake() {
  const card = document.getElementById("card");
  card.animate([
    { transform: "translateX(0)" },
    { transform: "translateX(-8px)" },
    { transform: "translateX(8px)" },
    { transform: "translateX(0)" }
  ], {
    duration: 300
  });
}