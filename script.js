// script.js

function showSongs(mood){

    let language = document.getElementById("language").value;

    let songsDiv = document.getElementById("songs");

    let songs = {

        english:{

            happy:[
                ["Happy","https://www.youtube.com/watch?v=ZbZSe6N_BXs"],
                ["Shape of You","https://www.youtube.com/watch?v=JGwWNGJdvx8"],
                ["Believer","https://www.youtube.com/watch?v=7wtfhZwyrcc"],
                ["Perfect","https://www.youtube.com/watch?v=2Vv-BfVoq4g"],
                ["Closer","https://www.youtube.com/watch?v=PT2_F-1esPk"]
            ],

            sad:[
                ["Someone Like You","https://www.youtube.com/watch?v=hLQl3WQQoQ0"],
                ["Let Her Go","https://www.youtube.com/watch?v=RBumgq5yVrA"],
                ["Photograph","https://www.youtube.com/watch?v=nSDgHBxUbVQ"],
                ["Lovely","https://www.youtube.com/watch?v=V1Pl8CzNzCw"],
                ["Memories","https://www.youtube.com/watch?v=SlPhMPnQ58k"]
            ],

            study:[
                ["Lofi Hip Hop","https://www.youtube.com/watch?v=jfKfPfyJRdk"],
                ["Study Beats","https://www.youtube.com/watch?v=5qap5aO4i9A"],
                ["Cafe Jazz","https://www.youtube.com/watch?v=Dx5qFachd3A"],
                ["Peaceful Guitar","https://www.youtube.com/watch?v=3NycM9lYdRI"],
                ["Deep Focus","https://www.youtube.com/watch?v=lTRiuFIWV54"]
            ],

            workout:[
                ["Thunder","https://www.youtube.com/watch?v=fKopy74weus"],
                ["Stronger","https://www.youtube.com/watch?v=PsO6ZnUZI0g"],
                ["Hall of Fame","https://www.youtube.com/watch?v=mk48xRzuNvA"],
                ["Radioactive","https://www.youtube.com/watch?v=ktvTqknDobU"],
                ["Can't Hold Us","https://www.youtube.com/watch?v=2zNSgSzhBfM"]
            ]
        },

        hindi:{

            happy:[
                ["Badtameez Dil","https://www.youtube.com/watch?v=II2EO3Nw4m0"],
                ["Kesariya","https://www.youtube.com/watch?v=BddP6PYo2gs"],
                ["Kala Chashma","https://www.youtube.com/watch?v=k4yXQkG2s1E"],
                ["Ghungroo","https://www.youtube.com/watch?v=qFkNATtc3mc"],
                ["Apna Bana Le","https://www.youtube.com/watch?v=ElZfdU54Cp8"]
            ],

            sad:[
                ["Tum Hi Ho","https://www.youtube.com/watch?v=IJq0yyWug1k"],
                ["Channa Mereya","https://www.youtube.com/watch?v=284Ov7ysmfA"],
                ["Kabira","https://www.youtube.com/watch?v=jHNNMj5bNQw"],
                ["Bekhayali","https://www.youtube.com/watch?v=VOLKJJvfAbg"],
                ["Khairiyat","https://www.youtube.com/watch?v=hoNb6HuNmU0"]
            ],

            study:[
                ["Hindi Lofi","https://www.youtube.com/watch?v=DWcJFNfaw9c"],
                ["Soft Instrumental","https://www.youtube.com/watch?v=lTRiuFIWV54"],
                ["Calm Piano","https://www.youtube.com/watch?v=1ZYbU82GVz4"],
                ["Cafe Music","https://www.youtube.com/watch?v=3NycM9lYdRI"],
                ["Relax Music","https://www.youtube.com/watch?v=5qap5aO4i9A"]
            ],

            workout:[
                ["Malang","https://www.youtube.com/watch?v=KBIq11mNB0I"],
                ["Sultan","https://www.youtube.com/watch?v=wPxqcq6Byq0"],
                ["Zinda","https://www.youtube.com/watch?v=Ax0G_P2dSBw"],
                ["Brothers Anthem","https://www.youtube.com/watch?v=cHHLHGNpCSA"],
                ["Apna Time Aayega","https://www.youtube.com/watch?v=jFGKJBPFdUA"]
            ]
        },

        tamil:{

            happy:[
                ["Arabic Kuthu","https://www.youtube.com/watch?v=KUN5Uf9mObQ"],
                ["Vaathi Coming","https://www.youtube.com/watch?v=fRD_3vJagxk"],
                ["Rowdy Baby","https://www.youtube.com/watch?v=x6Q7c9RyMzk"],
                ["Enjoy Enjaami","https://www.youtube.com/watch?v=eYq7WapuDLU"],
                ["Why This Kolaveri","https://www.youtube.com/watch?v=YR12Z8f1Dh8"]
            ],

            sad:[
                ["Munbe Vaa","https://www.youtube.com/watch?v=THhL-Y092pQ"],
                ["Po Nee Po","https://www.youtube.com/watch?v=DnyA_qEbTpw"],
                ["Kanave Kanave","https://www.youtube.com/watch?v=Q-_cu_78eIA"],
                ["Vaseegara","https://www.youtube.com/watch?v=ew1fKCWb_M4"],
                ["Hosanna","https://www.youtube.com/watch?v=YFYiTS46x-8"]
            ],

            study:[
                ["Nenjukkul Peidhidum","https://www.youtube.com/watch?v=FzLpP8VBC6E"],
                ["Kannamma","https://www.youtube.com/watch?v=4BD0jvKhFPk"],
                ["Anbil Avan","https://www.youtube.com/watch?v=bXa-wbiXiOw"],
                ["Vaseegara","https://www.youtube.com/watch?v=ew1fKCWb_M4"],
                ["Hosanna","https://www.youtube.com/watch?v=YFYiTS46x-8"]
            ],

            workout:[
                ["Surviva","https://www.youtube.com/watch?v=0zz172zODiY"],
                ["Aaluma Doluma","https://www.youtube.com/watch?v=2ogKpj5QuSY"],
                ["Vaathi Raid","https://www.youtube.com/watch?v=MkUIQm--UfA"],
                ["Singappenney","https://www.youtube.com/watch?v=IiUNRYQ1Cak"],
                ["Petta Theme","https://www.youtube.com/watch?v=oLgzs8nut3A"]
            ]
        },

        telugu:{

            happy:[
                ["Butta Bomma","https://www.youtube.com/watch?v=2mDCVzruYzQ"],
                ["Ramuloo Ramulaa","https://www.youtube.com/watch?v=Bg8Yb9zGYyA"],
                ["Naatu Naatu","https://www.youtube.com/watch?v=4_eEgJhsBMo"],
                ["Mind Block","https://www.youtube.com/watch?v=J7Qf8bQRPuc"],
                ["Cinema Choopistha Mava","https://www.youtube.com/watch?v=H7EAJW8jYzA"]
            ],

            sad:[
                ["Inkem Inkem","https://www.youtube.com/watch?v=LPeZOE8ZIHI"],
                ["Undiporaadhey","https://www.youtube.com/watch?v=jlmyZ_x5vjc"],
                ["Adiga Adiga","https://www.youtube.com/watch?v=evbYFsSJ4pU"],
                ["Oosupodu","https://www.youtube.com/watch?v=e4N9al7vhVQ"],
                ["Hey Pillagaada","https://www.youtube.com/watch?v=k9DMXBFHEH4"]
            ],

            study:[
                ["Samajavaragamana","https://www.youtube.com/watch?v=OCg6BWlAXSw"],
                ["Priyathama","https://www.youtube.com/watch?v=BpINyS4k7Uw"],
                ["Vellipomaakey","https://www.youtube.com/watch?v=-GydnFPTgus"],
                ["Em Sandeham Ledu","https://www.youtube.com/watch?v=kG1jb6zRn10"],
                ["Choosi Chudangane","https://www.youtube.com/watch?v=3smrEURoJcM"]
            ],

            workout:[
                ["Daakko Daakko","https://www.youtube.com/watch?v=pc_784hcQxI"],
                ["Jai Shri Ram","https://www.youtube.com/watch?v=EuAT7iywR_0"],
                ["Bheemla Nayak","https://www.youtube.com/watch?v=GqX5Ah1bNbI"],
                ["Saami Saami","https://www.youtube.com/watch?v=vdY5SFZBgnk"],
                ["Komuram Bheemudo","https://www.youtube.com/watch?v=uBDCl5c-9qM"]
            ]
        },

        kannada:{

            happy:[
                ["Bombe Helutaithe","https://www.youtube.com/watch?v=fpGvB7AT1vA"],
                ["Belageddu","https://www.youtube.com/watch?v=ebz20FHrT44"],
                ["Pyarge Aagbittaite","https://www.youtube.com/watch?v=eccBCKBmJr0"],
                ["Chuttu Chuttu","https://www.youtube.com/watch?v=mK9C6wViwn4"],
                ["Open The Bottle","https://www.youtube.com/watch?v=fvJIHzlDJyQ"]
            ],

            sad:[
                ["Anisuthide","https://www.youtube.com/watch?v=nlsLKA6hlVQ"],
                ["Gamanisu","https://www.youtube.com/watch?v=w9082JWVhjQ"],
                ["Sariyaagi Nenapide","https://www.youtube.com/watch?v=SUbH9CiS6mc"],
                ["Nee Sanihake Bandre","https://www.youtube.com/watch?v=Q-Eeacn-7aI"],
                ["Kanasalu Nooru Baari","https://www.youtube.com/watch?v=7XG6XuPz-jc"]
            ],

            study:[
                ["Ninnindale","https://www.youtube.com/watch?v=-xmRjO2G05c"],
                ["Mungaru Maleye","https://www.youtube.com/watch?v=QrCQyRSoEtY"],
                ["Ondu Malebillu","https://www.youtube.com/watch?v=Xv1NQFN9Kd8"],
                ["Matte Maleyagide","https://www.youtube.com/watch?v=m93XayTNnVQ"],
                ["Singara Siriye","https://www.youtube.com/watch?v=3XShkcOze3s"]
            ],

            workout:[
                ["Salaam Rocky Bhai","https://www.youtube.com/watch?v=TnyWMhSqyjY"],
                ["Toofan","https://www.youtube.com/watch?v=f2dTfaNm4n4"],
                ["Sulthana","https://www.youtube.com/watch?v=kwa9JRcqKeE"],
                ["Dheera Dheera","https://www.youtube.com/watch?v=IuS4LL_ALrU"],
                ["Karabuu","https://www.youtube.com/watch?v=Ysf4QRrcLGM"]
            ]
        }

    };

    let selectedSongs = songs[language][mood];

    let output = `<h2>${language.toUpperCase()} - ${mood.toUpperCase()} Songs 🎵</h2>`;

    selectedSongs.forEach(song=>{

        output += `

        <div class="song-card">

            <h3>${song[0]}</h3>

            <a href="${song[1]}" target="_blank" rel="noopener noreferrer">
            ▶ Play Song
            </a>

        </div>

        `;
    });

    songsDiv.innerHTML = output;
}
