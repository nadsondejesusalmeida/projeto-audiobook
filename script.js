import {
	setupTheme,
	initGlobalSidebar,
	initGlobalFooter
} from '/assets/scripts/index.js';

const playPauseButton = document.querySelector('#play-pause');
const audioChapter = document.querySelector('#audio-chapter');
const chapter = document.querySelector('#chapter');
const previousChapterButton = document.querySelector('#previous');
const nextChapterButton = document.querySelector('#next');
const currentTime = document.querySelector('#current-time');
const audioProgress = document.querySelector('#audio-progress');
const durationTime = document.querySelector('#duration-time');
const numberOfChapters = 10;

let isPlaying = false;
let chapterNumber = 1;
let durationValue;

const formatTime = (seconds) => {
	const minutes = Math.floor(seconds / 60);
	const secs = Math.floor(seconds % 60);
	
	return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

const setRangeColor = (direction, firstColor, secondColor, value) => {
	return `linear-gradient(${direction}, ${firstColor} ${value}%, ${secondColor} ${value}%)`;
}

const playTrack = () => {
	audioChapter.play();
	isPlaying = true;
	playPauseButton.classList.add('playing-audio');
}

const pauseTrack = () => {
	audioChapter.pause();
	isPlaying = false;
	playPauseButton.classList.remove('playing-audio');
}

const playOrPauseTrack = () => {
	if (isPlaying) {
		pauseTrack();
	} else {
		playTrack();
	}
}

const nextChapter = () => {
	pauseTrack();
	
	if (chapterNumber < numberOfChapters) {
		chapterNumber++;
	} else {
		chapterNumber = 1;
	}
	
	audioChapter.src = `audios/${chapterNumber}.mp3`;
	chapter.innerText = `Capítulo ${chapterNumber}`;
	currentTime.textContent = '00:00';
	audioProgress.value = 0;
	audioProgress.max = audioChapter.duration;
	
	audioChapter.addEventListener('loadedmetadata', () => {
		durationTime.textContent = formatTime(audioChapter.duration);
	});
}

const previousChapter = () => {
	pauseTrack();
	
	if (chapterNumber > 1) {
		chapterNumber--;
	} else {
		chapterNumber = numberOfChapters;
	}
	
	audioChapter.src = `audios/${chapterNumber}.mp3`;
	chapter.innerText = `Capítulo ${chapterNumber}`;
	currentTime.textContent = '00:00';
	audioProgress.value = 0;
	audioProgress.max = audioChapter.duration;
	
	audioChapter.addEventListener('loadedmetadata', () => {
		durationTime.textContent = formatTime(audioChapter.duration);
	});
}

const processMetadata = () => {
	audioProgress.max = audioChapter.duration;
	durationTime.textContent = formatTime(audioChapter.duration);
	durationValue = 100 / audioChapter.duration;
}

playPauseButton.addEventListener('click', playOrPauseTrack);
nextChapterButton.addEventListener('click', nextChapter);
previousChapterButton.addEventListener('click', previousChapter);
audioChapter.addEventListener('ended', nextChapter);

if (audioChapter.readyState >= 1) {
	processMetadata();
} else {
	audioChapter.addEventListener('loadedmetadata', processMetadata);
}

audioChapter.addEventListener('timeupdate', () => {
	audioProgress.value = audioChapter.currentTime;
	currentTime.textContent = formatTime(audioChapter.currentTime);
	audioProgress.style.backgroundImage = setRangeColor('to right', 'var(--primary-text-color)', '#757575', audioChapter.currentTime * durationValue);
});

audioProgress.addEventListener('input', () => {
	audioChapter.currentTime = audioProgress.value;
	currentTime.textContent = formatTime(audioChapter.currentTime);
	audioProgress.style.backgroundImage = setRangeColor('to right', 'var(--primary-text-color)', '#757575', audioChapter.currentTime * durationValue);
});

setupTheme();
initGlobalSidebar();
initGlobalFooter();
