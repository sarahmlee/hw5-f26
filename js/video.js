var video;
const slider = document.querySelector("#slider");
const muteButton = document.querySelector("#mute");

window.addEventListener("load",

	function() {
		console.log("Good job opening the window");
		video = document.querySelector("#player1");

		video.autoplay = false;
		video.loop = false;

		if (video.autoplay === false) {
			console.log("Auto play is set to off");
		}

		if (video.loop === false) {
			console.log("Loop is set to off")
		}
	}

);

document.querySelector("#play").addEventListener("click",

	function() {
		video.play();
		console.log("Play Video");
		video.volume = slider.value / 100;
		document.querySelector("#volume").textContent = `${slider.value}%`;
	}

)

document.querySelector("#pause").addEventListener("click",

	function() {
		video.pause()
		console.log("Pause Video")
	}

)

document.querySelector("#slower").addEventListener("click",

	function() {
		video.playbackRate = video.playbackRate * 0.9;
		console.log("Current speed is " + video.playbackRate)
	}

)

document.querySelector("#faster").addEventListener("click",

	function() {
		video.playbackRate = video.playbackRate / 0.9;
		console.log("Current speed is " + video.playbackRate);
	}

)

document.querySelector("#skip").addEventListener("click",

	function() {
		if (video.currentTime + 10 > video.duration) {
			video.currentTime = 0;
			console.log("Video current time is " + video.currentTime)
		} else {
			video.currentTime += 10;
			console.log("Video current time is " + video.currentTime)
		}
	}

)

document.querySelector("#mute").addEventListener("click",

	function() {
		if (video.muted === false) {
			video.muted = true;
			muteButton.textContent = "Unmute";
			console.log("Video muted")
		} else {
			video.muted = false;
			muteButton.textContent = "Mute";
			console.log("Video unmuted")
		}
	}

)

document.querySelector("#slider").addEventListener("change",

	function() {
		video.volume = slider.value / 100;
		document.querySelector("#volume").textContent = `${slider.value}%`;
	}

)

document.querySelector("#vintage").addEventListener("click",

	function() {
		video.classList.add("oldSchool");
	}

)

document.querySelector("#orig").addEventListener("click",

	function() {
		video.classList.remove("oldSchool");
	}

)