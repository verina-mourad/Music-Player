let progress=document.getElementById('progress')
let song=document.getElementById('song')
let ctrlcon=document.getElementById('ctrlcon')

song.onloadedmetadata = function () {
    progress.max = song.duration;
    progress.value = song.currentTime;
}

function playPause(){
    if (ctrlcon.classList.contains('fa-pause')) {
        song.pause()
        ctrlcon.classList.remove('fa-pause')
        ctrlcon.classList.add('fa-play')
    }else{
        song.play()
        ctrlcon.classList.remove('fa-play')
        ctrlcon.classList.add('fa-pause')
    }
}

if (song.play()) {
    setInterval(()=>{
        progress.value=song.currentTime;
    },500)
}

progress.onchange=function(){
    song.play()
    song.currentTime=progress.value
    ctrlcon.classList.remove('fa-play')
    ctrlcon.classList.add('fa-pause')

}