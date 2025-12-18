const rand = Math.floor(Math.random() * 2)
const promts = ['How do you feel?', 'What are you thinking?']
document.getElementById('mood').placeholder = promts[rand]
document.getElementById('music').addEventListener('click', async function(e) {
    e.preventDefault();
    const mood = document.getElementById('mood').value
    const selector = document.getElementById('language')
    let language = selector.options[selector.selectedIndex].text
    if (language == '🎲 Random') {
      language = selector.options[Math.floor(Math.random() * 14) + 1].text
    }
    if (mood != '') {
      try {
        window.showLoading();
        console.log('Fetching song for mood:', mood, 'language:', language);
        const response = await fetch('/api/server', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ mood, language }),
        })
        if (!response.ok) {
            throw new Error(`API error: ${response.status} ${response.statusText}`);
        }
        const info = await response.json()
        console.log('API Response:', info);
        const clientId = info.clientId;
        const clientSecret = info.clientSecret; 
        const text = info.response.replace('"', '').replace('.','')
        console.log('Generated text:', text)
        const trackUri = await getMusicForMood(text, clientId, clientSecret);
        console.log('Track URI:', trackUri);
        playMusic(trackUri);
        window.hideLoading();
    } catch (error) {
        window.hideLoading();
        console.error('Error:', error);
        alert('Error: ' + error.message);
    }
  }
  else{
    document.getElementById('mood').placeholder = 'Please enter a mood first!'
    const shakeAnim = [
      { transform: "translateX(0)" },
      { transform: "translateX(-5px)" },
      { transform: "translateX(5px)" },
      { transform: "translateX(-5px)" },
      { transform: "translateX(0)" },
    ];
    const shakeTiming = {
      duration: 250,
      iterations: 2,
    };
    document.getElementById('mood').animate(shakeAnim,shakeTiming)
  }
});
document.getElementById('playlist').addEventListener('click', async function(e) {
  e.preventDefault();
  const mood = document.getElementById('mood').value
  const selector = document.getElementById('language')
  let language = selector.options[selector.selectedIndex].text
  if (language == 'Random') {
    language = selector.options[Math.floor(Math.random() * 14) + 1].text
  }
  if (mood != '') {
    document.getElementById('mood').placeholder = promts[rand]
    try {
      console.log('Fetching playlist for mood:', mood, 'language:', language);
      const response = await fetch('/api/server', {
          method: 'POST',
          headers: {
              'Content-Type': 'application/json',
          },
          body: JSON.stringify({ mood, language}),
      })
      if (!response.ok) {
          throw new Error(`API error: ${response.status} ${response.statusText}`);
      }
      const info = await response.json()
      console.log('API Response:', info);
      const clientId = info.clientId;
      const clientSecret = info.clientSecret;
      const text = info.response.replace('"', '').replace('.','')
      console.log('Generated text:', text)
      const trackUri = await getPlaylistForMood(text, clientId, clientSecret);
      console.log('Playlist URI:', trackUri);
      playMusic(trackUri);
  } catch (error) {
      console.error('Error:', error);
      alert('Error: ' + error.message);
  }
}
else{
  document.getElementById('mood').placeholder = 'Give me a prompt'
  const shakeAnim = [
    { transform: "translateX(0)" },
    { transform: "translateX(-5px)" },
    { transform: "translateX(5px)" },
    { transform: "translateX(-5px)" },
    { transform: "translateX(0)" },
  ];
  const shakeTiming = {
    duration: 250,
    iterations: 2,
  };
  document.getElementById('mood').animate(shakeAnim,shakeTiming)
}
});
async function getMusicForMood(mood, CLIENT_ID, CLIENTSECRET) {
    try {
        const clientId = CLIENT_ID;
        const clientSecret = CLIENTSECRET;
        console.log('Getting Spotify token...');
        const tokenResponse = await fetch('https://accounts.spotify.com/api/token', {
            method: 'POST',
            headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Authorization': 'Basic ' + btoa(clientId + ':' + clientSecret)
            },
            body: 'grant_type=client_credentials'
        });
        const tokenData = await tokenResponse.json();
        if (!tokenData.access_token) {
            throw new Error('Failed to get Spotify access token: ' + JSON.stringify(tokenData));
        }
        const accessToken = tokenData.access_token;
        console.log('Got Spotify token, searching for:', mood);

        const query = `${mood}`;
        const response = await fetch(`https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=track&limit=25`, {
            headers: {
            'Authorization': `Bearer ${accessToken}`
            }
        });
        const data = await response.json();
        if (!data.tracks || !data.tracks.items || data.tracks.items.length === 0) {
            throw new Error('No tracks found for: ' + mood);
        }
        const i = Math.floor(Math.random() * data.tracks.items.length);
        const track = data.tracks.items[i];
        console.log('Found track:', track.name, 'by', track.artists[0].name);
        
        if (track.album && track.album.images && track.album.images[0]) {
            setAlbumCoverColor(track.album.images[0].url);
        }
        return track.uri;
    } catch (error) {
        console.error('Error in getMusicForMood:', error);
        throw error;
    }
};
async function getPlaylistForMood(mood, CLIENT_ID, CLIENTSECRET) {
  const clientId = CLIENT_ID;
  const clientSecret = CLIENTSECRET;
  const moods = mood
  const tokenResponse = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Authorization': 'Basic ' + btoa(clientId + ':' + clientSecret)
      },
      body: 'grant_type=client_credentials'
  });
  const tokenData = await tokenResponse.json();
  const accessToken = tokenData.access_token;

  const query = `${mood}`;
  const response = await fetch(`https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=playlist&limit=10`, {
      headers: {
      'Authorization': `Bearer ${accessToken}`
      }
  });
  const data = await response.json();
  const i = Math.floor(Math.random() * 10)
  try {
      const albumCoverUrl = data.playlists.items[i].images[0].url
      console.log(data)
      setAlbumCoverColor(albumCoverUrl)
  } catch (error) {
      console.log(error)
  }
  return data.playlists.items[i].uri;
};
async function playMusic(trackUri) {
    const element = document.getElementById('embed-iframe');
    const options = {
      uri: trackUri,
      theme: 'dark'
    };

    if (!window.embedController) {
      window.onSpotifyIframeApiReady = (IFrameAPI) => {
        IFrameAPI.createController(element, options, (EmbedController) => {
          window.embedController = EmbedController;
          EmbedController.play()
          console.log(element)
        });
      };
    } else {
      window.embedController.loadUri(trackUri);
      window.embedController.play()
    }
};
function setAlbumCoverColor(albumCoverUrl) {
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.src = albumCoverUrl;
    img.onload = function() {
      const colorThief = new ColorThief();
      const color = colorThief.getColor(img);
      document.body.style.backgroundColor = `rgb(${color[0]}, ${color[1]}, ${color[2]})`;
    };
  };
