document.addEventListener('DOMContentLoaded', () => {
    const songInput = document.getElementById('song-input');
    const addBtn = document.getElementById('add-song-btn');
    const refreshBtn = document.getElementById('refresh-btn');
    const playlist = document.getElementById('playlist');

    async function fetchPlaylist() {
        try {
            const response = await fetch('http://localhost:8080/api/playlist');
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const songs = await response.json();
            
            playlist.innerHTML = '';
            songs.forEach(song => {
                const li = document.createElement('li');
                li.textContent = song.name;
                playlist.appendChild(li);
            });
        } catch (error) {
            console.error('Error fetching playlist:', error);
            playlist.innerHTML = '<li>Error loading playlist.</li>';
        }
    }

    async function addSong(songName) {
        try {
            const response = await fetch('http://localhost:8080/api/add_song', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name: songName }),
            });
            if (response.ok) {
                songInput.value = '';
                fetchPlaylist();
            } else {
                console.error('Failed to add song.');
            }
        } catch (error) {
            console.error('Error adding song:', error);
        }
    }

    addBtn.addEventListener('click', () => {
        const songName = songInput.value.trim();
        if (songName) {
            addSong(songName);
        }
    });

    refreshBtn.addEventListener('click', fetchPlaylist);

    fetchPlaylist();
});