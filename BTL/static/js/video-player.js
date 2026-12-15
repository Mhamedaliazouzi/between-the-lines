// Swap a video's cover for the Google Drive player on click, so nothing loads from Drive before that.
document.addEventListener('click', event => {
    const cover = event.target.closest('button[data-video-url]');
    if (!cover) return;
    const player = document.createElement('iframe');
    player.className = cover.className;
    player.src = cover.dataset.videoUrl;
    player.title = cover.dataset.title;
    player.allow = 'autoplay; encrypted-media; fullscreen';
    cover.replaceWith(player);
    player.focus();
});
