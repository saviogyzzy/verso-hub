'use strict'
const norm=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]/gu,''),songKey=s=>norm(s.artist)+'|'+norm(s.title)
const seeds=[{"title": "Faroeste", "artist": "LinoMC", "album": "Faroeste", "duration": 158, "art": "https://cdn-images.dzcdn.net/images/cover/eb8c5a2d6591892d6d5ab2b51328d350/250x250-000000-80-0-0.jpg"}, {"title": "Trono", "artist": "LinoMC", "album": "Trono", "duration": 148, "art": "https://cdn-images.dzcdn.net/images/cover/2224758c5ea5f8298e2ab4338394ceb9/250x250-000000-80-0-0.jpg"}, {"title": "O Que Eu Fiz no Boombap", "artist": "LinoMC", "album": "O Que Eu Fiz no Boombap", "duration": 213, "art": "https://cdn-images.dzcdn.net/images/cover/727f863999771158502c022cee12eae4/250x250-000000-80-0-0.jpg"}, {"title": "Slow Flows", "artist": "LinoMC", "album": "Slow Flows", "duration": 117, "art": "https://cdn-images.dzcdn.net/images/cover/cff58c47b69d8700ccf5f82cd24ff268/250x250-000000-80-0-0.jpg"}, {"title": "Racks", "artist": "LinoMC", "album": "Racks", "duration": 171, "art": "https://cdn-images.dzcdn.net/images/cover/4168208a38801bc14a20da361d6caee5/250x250-000000-80-0-0.jpg"}, {"title": "Favorito", "artist": "LinoMC", "album": "Favorito", "duration": 199, "art": "https://cdn-images.dzcdn.net/images/cover/c4cde7493631b8d14643767c5245242f/250x250-000000-80-0-0.jpg"}, {"title": "Filhote do Filhote", "artist": "Turma do Carrossel", "album": "Especial Fim De Ano 2012 - Astros Carrossel", "duration": 219, "art": "https://cdn-images.dzcdn.net/images/cover/fe69480a9e63644c5c6fd8e279bb238b/250x250-000000-80-0-0.jpg"}]
const directSongs=mixed([{"title": "BRASIL", "artist": "BigDam", "duration": 153, "aud": "Zk41r3q", "url": "https://audius.co/bigdamok/brasil", "art": "https://val014.open-audio-validator.com/content/01KA5CZ209T9MN9M33CJ22K9AS/150x150.jpg", "genre": "Brasil", "dl": false}, {"title": "Brazil - Bellini, Rixx", "artist": "RIXX", "duration": 235, "aud": "VRaaMQW", "url": "https://audius.co/mishelrisk/brazil-bellini-rixx", "art": "https://v.monophonic.digital/content/01JYF9BPGT7JMSYMPNSBN8W3ZD/150x150.jpg", "genre": "Brasil", "dl": true}, {"title": "bem-brasil-beat", "artist": "BohdanImiela", "duration": 72, "aud": "dadN4", "url": "https://audius.co/bohdanimiela/bem-brasil-beat", "art": "https://audius-creator-10.theblueprint.xyz/content/QmSSrNS3tsGz1hsbptKV3EkdrkSA5Vp2D1VWDDhPy6sNtQ/150x150.jpg", "genre": "Brasil", "dl": false}, {"title": "Quintino - Brasil Connect (Christian Busto Moombahton Edit) ", "artist": "Christian Busto™️", "duration": 196, "aud": "BRpEP", "url": "https://audius.co/Bustomusica/quintino-brasil-connect-christian-busto-moombahton-edit--307442", "art": "https://val011.open-audio-validator.com/content/QmVWVT5hfihNnAUzyeXjEYw17M9M7XRk1sTdXmuEDUuA6p/150x150.jpg", "genre": "Brasil", "dl": true}, {"title": "brasil hybrid", "artist": "Jeffreymmviii", "duration": 192, "aud": "QNVWo94", "url": "https://audius.co/jeffreymmviii/brasil-hybrid", "art": "https://audius-creator-6.theblueprint.xyz/content/01K6NTVWCCKD5S89T7BRMYNS4C/150x150.jpg", "genre": "Brasil", "dl": false}, {"title": "Jesse Byrom-Carter - The Next Tomorrow Is Yesterday - 04 Hy Brasil", "artist": "Jesse Byrom-Carter", "duration": 382, "aud": "gvvd2", "url": "https://audius.co/jesseroebc/jesse-byrom-carter-the-next-tomorrow-is-yesterday-04-hy-brasil-262415", "art": "https://audius-02.staked.cloud/content/QmVBDgR5rVcfAqnWQXJ4A6qA1uAh7DKMLH62GScRTzdW19/150x150.jpg", "genre": "Brasil", "dl": false}, {"title": "Brasil", "artist": "DJ BDF", "duration": 179, "aud": "WakZZ", "url": "https://audius.co/DJ_BDF/brasil-187296", "art": "https://audius-05.staked.cloud/content/QmPxTKR3NXBVkYSJYLWHmRfQB15X4Q7KfmdF8tNnMfQmtq/150x150.jpg", "genre": "Brasil", "dl": false}, {"title": "Bra Sill", "artist": "Lies & Sets", "duration": 178, "aud": "RabNw", "url": "https://audius.co/lieset/bra-sill", "art": "https://audius-creator-8.theblueprint.xyz/content/QmYjLecVZRofJSAVrKPCA2GxPjofc8PoiRmPaTQp6YrXzc/150x150.jpg", "genre": "Brasil", "dl": false}, {"title": "Brasil Uma Paisagem Sonora", "artist": "SlágerHullám", "duration": 210, "aud": "54womQX", "url": "https://audius.co/SlagerHullam/brasil-uma-paisagem-sonora", "art": "https://v.monophonic.digital/content/baeaaaiqsea6dkvpeo7zcetydoibec3p2xkw6pmtxygovuubkhq546haow2axy/150x150.jpg", "genre": "Brasil", "dl": false}, {"title": "Himno_Brasil🇧🇷", "artist": "traluiar", "duration": 112, "aud": "zK5GbGq", "url": "https://audius.co/ponciu23/himno_brasil🇧🇷", "art": "https://val018.open-audio-validator.com/content/01JZJV9MRTWWYTSJ3KSKK7W7AT/150x150.jpg", "genre": "Brasil", "dl": false}, {"title": "Brasil Electronic Music", "artist": "💎C0DEX Record Label💚", "duration": 178, "aud": "9PQKlGa", "url": "https://audius.co/C0DEX/brasil-electronic-music", "art": "https://audius-content-7.figment.io/content/01KA4ZZ7TJJJG7A64KHWWV74BK/150x150.jpg", "genre": "Brasil", "dl": false}, {"title": "Brain Cells", "artist": "Evil Needle", "duration": 107, "aud": "P6k4m", "url": "https://audius.co/itsmeneedle/brain-cells", "art": "https://audius-creator-15.theblueprint.xyz/content/01JQ16YSZJZ96XKEC86CD07DEK/150x150.jpg", "genre": "Brasil", "dl": false}, {"title": "16 - Rock Brasil - Estupida Opressao", "artist": "Cena Underground", "duration": 351, "aud": "bbrYJ", "url": "https://audius.co/cenaunderground/16-rock-brasil-estupida-opressao", "art": "https://audius-content-1.figment.io/content/QmY6H9EaB5Ew51bRYEmBGjCDptwbr3iU7eQqvMsnYiqiuU/150x150.jpg", "genre": "Brasil", "dl": false}, {"title": "Brasil", "artist": "Gregory Bonino", "duration": 270, "aud": "mRMjj", "url": "https://audius.co/ubeekuitee/brasil", "art": "https://val010.open-audio-validator.com/content/QmPy8YxnQeW9Fx9Gpz14wamGPTHMAXKAd6cqaob5iNAoPA/150x150.jpg", "genre": "Brasil", "dl": false}, {"title": "Jantsen & Shizz Lo - Kick In The Door (feat. I-Know Brasco)", "artist": "Shizz Lo", "duration": 201, "aud": "lv1q2b", "url": "https://audius.co/shizzlomusic/jantsen-shizz-lo-kick-in-the-door-feat-i-know-brasco", "art": "https://audius-04.staked.cloud/content/baeaaaiqseaj2jfju7zqohxvz3anjfgzr47jymvfcsasaetcg5nowuex3smoo2/150x150.jpg", "genre": "Brasil", "dl": false}, {"title": "Brasil Remix Electronic Music", "artist": "💎C0DEX Record Label💚", "duration": 151, "aud": "OvQXyO1", "url": "https://audius.co/C0DEX/brasil-remix-electronic-music", "art": "https://val013.open-audio-validator.com/content/01KA4V36PNRTNTFZYJ7BYXYQ22/150x150.jpg", "genre": "Brasil", "dl": false}, {"title": "International Fly (HouTex, Salvador, Ecuador, Brazil, Japan...)", "artist": "ICT - DJ Lexo", "duration": 294, "aud": "E19yJQ", "url": "https://audius.co/AlexAirbrushLuna/international-fly-houtex-salvador-ecuador-brazil-japan", "art": "https://audius-content-14.figment.io/content/01K9XXFBY2MP8ZERPAVMV3DABK/150x150.jpg", "genre": "Brasil", "dl": false}, {"title": "07 - Rock Brasil - Blues", "artist": "Cena Underground", "duration": 276, "aud": "MpqQQ", "url": "https://audius.co/cenaunderground/07-rock-brasil-blues", "art": "https://validator.stuffisup.com/content/QmY6H9EaB5Ew51bRYEmBGjCDptwbr3iU7eQqvMsnYiqiuU/150x150.jpg", "genre": "Brasil", "dl": false}, {"title": "Gorilla Zippo, Alexander Popov & Van Snyder - Brazili", "artist": "Van Snyder", "duration": 182, "aud": "AKw9yAk", "url": "https://audius.co/vansnydermusic/gorilla-zippo-alexander-popov-van-snyder-brazili", "art": "https://v.monophonic.digital/content/baeaaaiqseavn45mx7mwk2sxmnrpgdhzadlxqu6do4b4g36n5mjgcb3vjc7ok2/150x150.jpg", "genre": "Brasil", "dl": false}, {"title": "BRAZIL (ft. DJ Damianito)", "artist": "DECAP", "duration": 125, "aud": "E2R2R", "url": "https://audius.co/decapmusic/brazil-ft.-dj-damianito-160771", "art": "https://val012.open-audio-validator.com/content/QmWdwZdjXBMkyvTS55nTHuh5iKzBgyxZUqUPCzbYEqMdHr/150x150.jpg", "genre": "Brasil", "dl": false}, {"title": "E - 4i20 & Claudinho Brasil - Bach (Original Mix) ALRM4416", "artist": "Ellocogab.music", "duration": 416, "aud": "5zzbx", "url": "https://audius.co/ellocogab/e-4i20-claudinho-brasil-bach-original-mix-alrm4416", "art": "https://audius-figment-1-validator-18.figment.io/content/Qmd7PbpKkJ935kUKMmFutJhbZBZGVFkogDLcdiYgiDnFPE/150x150.jpg", "genre": "Brasil", "dl": false}, {"title": "SAMBA", "artist": "BALLROOM&LATIN", "duration": 105, "aud": "oWzyZ9g", "url": "https://audius.co/Romanzotty/samba-16", "art": "https://val018.open-audio-validator.com/content/01K58CFWFMSXMQHFKJEXGZKN5B/150x150.jpg", "genre": "Samba", "dl": false}, {"title": "Samba e amor (Once Sempai Tech Edit)", "artist": "Once Sempai 🔥", "duration": 170, "aud": "dl5Aamv", "url": "https://audius.co/11sound/samba-e-amor-once-sempai-tech-edit", "art": "https://audius-content-1.figment.io/content/baeaaaiqseazt7yvjc3ky34j4v6m36ynfgb4itwjfnkqaxaxhld4nnrt42km76/150x150.jpg", "genre": "Samba", "dl": false}, {"title": "samba", "artist": "Logos vahrâ", "duration": 261, "aud": "0gJ8V", "url": "https://audius.co/puke/samba", "art": "https://audius-content-2.figment.io/content/QmeAvkWuZrejYjQgcjYt9rHYLKLEmB41uCwSJD8v6CnN7W/150x150.jpg", "genre": "Samba", "dl": false}, {"title": "SAMBA", "artist": "BALLROOM&LATIN", "duration": 190, "aud": "qGqvdq2", "url": "https://audius.co/Romanzotty/samba-17", "art": "https://v.monophonic.digital/content/01K5FJFNT8V1E20PGH411Q6T7K/150x150.jpg", "genre": "Samba", "dl": false}, {"title": "Sambada", "artist": "The Biggest Boobs", "duration": 296, "aud": "7Yaxj", "url": "https://audius.co/Thebiggestboobs/sambada-387225", "art": "https://audius.rickyrombo.com/content/QmcPrTnLQ56K9R3iAADUJi7aSSE1dKh6dnJAvTANRM7hhM/150x150.jpg", "genre": "Samba", "dl": false}, {"title": "Samba Beat", "artist": "wilhelm", "duration": 182, "aud": "mvxdVr2", "url": "https://audius.co/wilhem/samba-beat", "art": "https://audius-content-10.figment.io/content/baeaaaiqsed6qp7d676cfrumzsl6ofccvu7thzk63wlpedhc3esxggii3mtkq6/150x150.jpg", "genre": "Samba", "dl": false}, {"title": "Levanta e Samba", "artist": "Ana Maria70", "duration": 95, "aud": "YYB0o2m", "url": "https://audius.co/70AnaMaria/levanta-e-samba", "art": "https://audius-content-11.figment.io/content/01K84CK0HGGNWHA8A23JN3039V/150x150.jpg", "genre": "Samba", "dl": false}, {"title": "Samba de Algodão Doce", "artist": "Molequee", "duration": 101, "aud": "47w14Z", "url": "https://audius.co/molequee/samba-de-algodão-doce", "art": "https://val006.open-audio-validator.com/content/01K5R80WV7H0BNGWM7C1FYZBBQ/150x150.jpg", "genre": "Samba", "dl": false}, {"title": "Vida samba (live looping)", "artist": "𝐴𝑚𝑎𝑛𝑑𝑎 𝑇𝑜𝑣𝑎𝑙𝑖𝑛", "duration": 289, "aud": "82MyYZv", "url": "https://audius.co/amandatovalin/vida-samba-live-looping", "art": "https://v.monophonic.digital/content/QmU7LwidmFjZKmLH5p2Z1XubybYojDGth8nwAciEa3EJZQ/150x150.jpg", "genre": "Samba", "dl": false}, {"title": "Samba Seymour Duncan Pegasus Sentient", "artist": "Léo Estalles", "duration": 64, "aud": "LWpKZ", "url": "https://audius.co/leoestalles/samba-seymour-duncan-pegasus-sentient-68496", "art": "https://v.monophonic.digital/content/QmfCwwAYQgHjw6ijY9xwkaBy677nvc2hT5k3xL9AzMep4L/150x150.jpg", "genre": "Samba", "dl": true}, {"title": "Samba Under the Stars", "artist": "SlágerHullám", "duration": 180, "aud": "YJqdga7", "url": "https://audius.co/SlagerHullam/samba-under-the-stars", "art": "https://v.monophonic.digital/content/baeaaaiqsecyygf6plq24wud5syw6r4gjg5s7zrvtuf7xlmnoxnxsz2dg367iy/150x150.jpg", "genre": "Samba", "dl": false}, {"title": "Samba de Leve", "artist": "jeffernight", "duration": 173, "aud": "Al1J7", "url": "https://audius.co/Jeffernight/samba-de-leve", "art": "https://audius-figment-1-validator-18.figment.io/content/QmYvnqK14qt9xDTrEeC5xZc9C1qcGP1SpEKXGg4LWSLMJV/150x150.jpg", "genre": "Samba", "dl": false}, {"title": "Mosquito Samba", "artist": "Mango Fuji", "duration": 240, "aud": "50y4bQ7", "url": "https://audius.co/mangofuji/mosquito-samba", "art": "https://audius.zeogrid.com/content/01K1ZNE85BQTEMKNW2V9G0CX0T/150x150.jpg", "genre": "Samba", "dl": false}, {"title": "SAMBA (1)", "artist": "BALLROOM&LATIN", "duration": 83, "aud": "gm04g4x", "url": "https://audius.co/Romanzotty/samba-1-1", "art": "https://audius-creator-1.theblueprint.xyz/content/01K58CHB3EDMNA33MWM49ERKGA/150x150.jpg", "genre": "Samba", "dl": false}, {"title": "Chão Sertanejo", "artist": "Paraiso", "duration": 95, "aud": "1GpKG85", "url": "https://audius.co/Alrealcinco/chão-sertanejo", "art": "https://validator.stuffisup.com/content/01K5Z6XNMZQ67GY74Q0JC3HGA2/150x150.jpg", "genre": "Sertanejo", "dl": false}, {"title": "Hayes Steel - CAMINHOS DO SERTÃO [Universo Musical] #music #sertanejo #sertão", "artist": "Luna Morais", "duration": 183, "aud": "vGYxoVR", "url": "https://audius.co/LunaMorais/hayes-steel-caminhos-do-sertão-universo-musical-music-sertanejo-sertão", "art": "https://val018.open-audio-validator.com/content/01JY53HZRA4ZV9J1JFMSSBPCAC/150x150.jpg", "genre": "Sertanejo", "dl": false}, {"title": "Amor Proibido (Sertanejo)", "artist": "Douglas Zade", "duration": 168, "aud": "B9ab1wQ", "url": "https://audius.co/zadedouglas/amor-proibido-sertanejo", "art": "https://v.monophonic.digital/content/01JQCC87G3MRRDE99PQNK810ZC/150x150.jpg", "genre": "Sertanejo", "dl": false}, {"title": "O Gosto do Quase", "artist": "Goubie グービー", "duration": 121, "aud": "jY6Pa5Z", "url": "https://audius.co/jorgeguberte/o-gosto-do-quase-1", "art": "https://audius-content-11.figment.io/content/01K7DA4BCD31ZY8458P952KTY5/150x150.jpg", "genre": "Sertanejo", "dl": false}, {"title": "Chitãosinho e Xororó - Evidências (Miku Hatsune Cover)", "artist": "Cellomii", "duration": 302, "aud": "3AX8B", "url": "https://audius.co/mvrcello/chitãosinho-e-xororó-evidências-miku-hatsune-cover-136723", "art": "https://val009.open-audio-validator.com/content/QmaJC7eZvPHwmb5coDJjmJqDtM5m9wZmuc14h6FMYUGgMU/150x150.jpg", "genre": "Sertanejo", "dl": true}, {"title": "Meu Detonador", "artist": "Brokënn Jukebox", "duration": 173, "aud": "RKVq22X", "url": "https://audius.co/brokenn_jukebox/meu-detonador", "art": "https://v.monophonic.digital/content/baeaaaiqsea72lfa2ifhpyog5z6pnvhdatufztpzzcabskveo25mewq3moyz42/150x150.jpg", "genre": "Sertanejo", "dl": false}, {"title": "Amor Descontado", "artist": "Brokënn Jukebox", "duration": 177, "aud": "Yalb7jk", "url": "https://audius.co/brokenn_jukebox/amor-descontado", "art": "https://audius-creator-12.theblueprint.xyz/content/baeaaaiqsecrofymso673romou5tlgvj3qohnvclrhwlsv6mtjn3sx4ogoudt6/150x150.jpg", "genre": "Sertanejo", "dl": false}, {"title": "Barstool Verdict", "artist": "Mario Vásquez", "duration": 195, "aud": "WgXJEZk", "url": "https://audius.co/KeeperofCurrent/barstool-verdict", "art": "https://audius-discovery-3.altego.net/content/baeaaaiqsecsbz2rjhsdqyp4ijo4w4z2omsxyyoxip4mvveyieyxvarulphjki/150x150.jpg", "genre": "Sertanejo", "dl": false}, {"title": "Hayes Steel - ESTRADA DA SAUDADE  [Universo Musical] #musica #music #newmusic #sertanejo", "artist": "DaniXd47", "duration": 129, "aud": "2MG5wAp", "url": "https://audius.co/DaniXd47/hayes-steel-estrada-da-saudade-universo-musical-musica-music-newmusic-sertanejo", "art": "https://audius-creator-14.theblueprint.xyz/content/01JWD244MBBM847MY3RTWBWY7B/150x150.jpg", "genre": "Sertanejo", "dl": false}, {"title": "Hayes Steel - TARDE NA FAZENDA [Universo Musical] #fazenda #musica #sertanejo", "artist": "DaniXd43", "duration": 129, "aud": "d9a5Z14", "url": "https://audius.co/DaniXd43/hayes-steel-tarde-na-fazenda-universo-musical-fazenda-musica-sertanejo", "art": "https://v.monophonic.digital/content/01JWA7K4SZJXJ0FAFN2186K05B/150x150.jpg", "genre": "Sertanejo", "dl": false}, {"title": "Hayes Steel - MEU CORAÇÃO CAIPIRA [Universo Musical] #music #sertanejo #musica", "artist": "DaniXd39", "duration": 171, "aud": "BRM6zjQ", "url": "https://audius.co/DaniXd39/hayes-steel-meu-coração-caipira-universo-musical-music-sertanejo-musica", "art": "https://audius.zeogrid.com/content/01JW7TKWXRAQSP34F4C863RGRG/150x150.jpg", "genre": "Sertanejo", "dl": false}, {"title": "Hayes Steel - CAMINHOS DA ROÇA [Universo Musical] #musica #sertanejo #music", "artist": "DaniXd39", "duration": 160, "aud": "W0kYlAK", "url": "https://audius.co/DaniXd39/hayes-steel-caminhos-da-roça-universo-musical-musica-sertanejo-music", "art": "https://val011.open-audio-validator.com/content/01JW7TK5GJN0P0EMSEN5RCGARB/150x150.jpg", "genre": "Sertanejo", "dl": false}, {"title": "Hayes Steel - CAMINHOS DO SERTÃO [Universo Musical] #music #sertanejo #sertão", "artist": "DaniXd43", "duration": 183, "aud": "Y60gb3K", "url": "https://audius.co/DaniXd43/hayes-steel-caminhos-do-sertão-universo-musical-music-sertanejo-sertão", "art": "https://audius-creator-7.theblueprint.xyz/content/01JWA7M3M49HSRE67MHGVH0HRH/150x150.jpg", "genre": "Sertanejo", "dl": false}, {"title": "Hayes Steel - SOB O CÉU DE SERTÃO [Universo Musical] #music #musica #newmusic #sertanejo", "artist": "DaniXd48", "duration": 196, "aud": "0gWXrv2", "url": "https://audius.co/DaniXd48/hayes-steel-sob-o-céu-de-sertão-universo-musical-music-musica-newmusic-sertanejo", "art": "https://v.monophonic.digital/content/01JWFP4PWYENKMH3JWGWX0346Y/150x150.jpg", "genre": "Sertanejo", "dl": false}, {"title": "Hayes Steel - TARDE NA FAZENDA [Universo Musical] #fazenda #musica #sertanejo", "artist": "DaniXd48", "duration": 129, "aud": "lJaGk2G", "url": "https://audius.co/DaniXd48/hayes-steel-tarde-na-fazenda-universo-musical-fazenda-musica-sertanejo", "art": "https://val008.open-audio-validator.com/content/01JWFP4PWJW7NCWR9ZHW2D0KAZ/150x150.jpg", "genre": "Sertanejo", "dl": false}, {"title": "Hayes Steel - SAUDADE DO SERTÃO [Universo Musical] #music #musica #sertanejo #newmusic", "artist": "DaniXd47", "duration": 134, "aud": "5Q5VkZJ", "url": "https://audius.co/DaniXd47/hayes-steel-saudade-do-sertão-universo-musical-music-musica-sertanejo-newmusic", "art": "https://audius-content-10.figment.io/content/01JWD22SAXETEHFVVV5PB2AMRV/150x150.jpg", "genre": "Sertanejo", "dl": false}, {"title": "Hayes Steel - NO SERTÃO DO MEU CORAÇÃO [Universo Musical] #music #newmusic #musica #sertanejo", "artist": "DaniXd42", "duration": 155, "aud": "bbKKEAQ", "url": "https://audius.co/DaniXd42/hayes-steel-no-sertão-do-meu-coração-universo-musical-music-newmusic-musica-sertanejo", "art": "https://v.monophonic.digital/content/01JWA7CK18AQ389F3BJ8Q9Y2JD/150x150.jpg", "genre": "Sertanejo", "dl": false}, {"title": "AK Music - Arranjo de Sertanejo #1", "artist": "André Krun", "duration": 126, "aud": "bbMOK", "url": "https://audius.co/andrekrun/ak-music-arranjo-de-sertanejo-1", "art": "https://validator.soundmaxx.xyz/content/QmcwiG3hjCBEdmNAur66eSgX7FQMpjDAYsReeRFkHzZ17B/150x150.jpg", "genre": "Sertanejo", "dl": false}, {"title": "Hayes Steel - AMANHECER SERTANEJO [Universo Musical] #music #newmusic #musica #sertanejo", "artist": "DaniXd42", "duration": 141, "aud": "7zZ2aj", "url": "https://audius.co/DaniXd42/hayes-steel-amanhecer-sertanejo-universo-musical-music-newmusic-musica-sertanejo", "art": "https://v.monophonic.digital/content/01JWA7BARTVFZDG58N2A57QZRP/150x150.jpg", "genre": "Sertanejo", "dl": false}, {"title": "Hayes Steel - MEU MUNDO SERTANEJO [Universo Musical] #music #musica #sertanejo #newmusic", "artist": "DaniXd47", "duration": 129, "aud": "g5ONQYW", "url": "https://audius.co/DaniXd47/hayes-steel-meu-mundo-sertanejo-universo-musical-music-musica-sertanejo-newmusic", "art": "https://audius-creator-2.theblueprint.xyz/content/01JWD22S7D3N6SSCBN6TT95QJ5/150x150.jpg", "genre": "Sertanejo", "dl": false}, {"title": "👉 Se Ela Chora, Meu Mundo Acaba 💔 (Beicinho Me Derruba) 😍  Sertanejo Apaixonado 2026", "artist": "lucasmauricio", "duration": 187, "aud": "1Oyawzy", "url": "https://audius.co/lucasmauricio/👉-se-ela-chora-meu-mundo-acaba-💔-beicinho-me-derruba-😍-sertanejo-apaixonado-2026", "art": "https://audius-creator-5.theblueprint.xyz/content/baeaaaiqsedlaisejstb6a6lik4quazyryt67ioffjqgyydyvic3mv5g5z3j6e/150x150.jpg", "genre": "Sertanejo", "dl": false}, {"title": "AK Music - Arranjo de Sertanejo #2", "artist": "André Krun", "duration": 162, "aud": "K9wEY", "url": "https://audius.co/andrekrun/ak-music-arranjo-de-sertanejo-2", "art": "https://v.monophonic.digital/content/QmcwiG3hjCBEdmNAur66eSgX7FQMpjDAYsReeRFkHzZ17B/150x150.jpg", "genre": "Sertanejo", "dl": false}, {"title": "👉 Meu Mundo Caiu 💔 (Errei Com Você e Te Perdi)  Sertanejo Sofrência 2026", "artist": "lucasmauricio", "duration": 168, "aud": "b5l0EYM", "url": "https://audius.co/lucasmauricio/👉-meu-mundo-caiu-💔-errei-com-você-e-te-perdi-sertanejo-sofrência-2026", "art": "https://audius-creator-3.theblueprint.xyz/content/baeaaaiqsebp7jxlv6ticwve5keppemggc75vrt64b66pd5sy3hcky4x2ol7qe/150x150.jpg", "genre": "Sertanejo", "dl": false}, {"title": "Hayes Steel - CORAÇÃO CAIPIRA [Universo Musical] #music #newmusic #musica #sertanejo", "artist": "DaniXd42", "duration": 157, "aud": "No3Jx54", "url": "https://audius.co/DaniXd42/hayes-steel-coração-caipira-universo-musical-music-newmusic-musica-sertanejo", "art": "https://audius-content-14.figment.io/content/01JWA7CKPC6PQAWGN4ST3AWTBH/150x150.jpg", "genre": "Sertanejo", "dl": false}, {"title": "Hayes Steel - AMOR DE FAZENDA [Universo Musical] #musica #sertanejo #music", "artist": "DaniXd39", "duration": 139, "aud": "bK2oMXM", "url": "https://audius.co/DaniXd39/hayes-steel-amor-de-fazenda-universo-musical-musica-sertanejo-music", "art": "https://audius-content-5.figment.io/content/01JW7TJYV2TJYW2SMZ8Q4WXFKG/150x150.jpg", "genre": "Sertanejo", "dl": false}, {"title": "MC DIOGUINHO - PAGODE DO EITALAUEITA ( DIOGUINHO HITMAKER )", "artist": "1000hits", "duration": 152, "aud": "644zm", "url": "https://audius.co/1000hits/mc-dioguinho-pagode-do-eitalaueita-dioguinho-hitmaker--88484", "art": "https://audius-creator-3.theblueprint.xyz/content/QmNVwMENgm4AH38y31pUgkUKMc7R9gzyH4vFwtNb5tThLi/150x150.jpg", "genre": "Pagode", "dl": false}, {"title": "Morgan Page - The Longest Road (feat. Lissie) [REMIX CONTEST]", "artist": "Morgan Page", "duration": 229, "aud": "P6AP2x5", "url": "https://audius.co/morganpage/morgan-page-the-longest-road-feat-lissie-remix-contest", "art": "https://cn0.mainnet.audiusindex.org/content/01JA6STSDB17SEFF1PP4WW3R5N/150x150.jpg", "genre": "Pagode", "dl": true}, {"title": "My humps! Love Parade (set weapon)", "artist": "Moceans", "duration": 136, "aud": "Pr2Agp", "url": "https://audius.co/moceans/my-humps-love-parade-set-weapon", "art": "https://v.monophonic.digital/content/01K4CZ0RA8DSQ8PNZ9C7EBTPSK/150x150.jpg", "genre": "Pagode", "dl": false}, {"title": "Pagode & Companhia - AMOR E SAMBA [Universo Musical]", "artist": "DaniXd47", "duration": 185, "aud": "BqYjl1J", "url": "https://audius.co/DaniXd47/pagode-companhia-amor-e-samba-universo-musical", "art": "https://audius-creator-4.theblueprint.xyz/content/01JWD2336NA4N37248PSADCTY3/150x150.jpg", "genre": "Pagode", "dl": false}, {"title": "Morgan Page & Gian Varela - Lost (Gareth Emery Remix)", "artist": "Morgan Page", "duration": 257, "aud": "B9ypP", "url": "https://audius.co/morganpage/morgan-page-gian-varela-lost-gareth-emery-remix", "art": "https://v.monophonic.digital/content/Qme9ger6LzLh5emS6YhA5EqTBpW2yDQ1JTiBqRDSMjUdnN/150x150.jpg", "genre": "Pagode", "dl": false}, {"title": "Morgan Page x BVRNOUT - I Love It ", "artist": "Morgan Page", "duration": 183, "aud": "jz8rG", "url": "https://audius.co/morganpage/morgan-page-x-bvrnout-i-love-it", "art": "https://audius-content-6.figment.io/content/QmdhSWxJNyf8KTPwciioEBhEM8fUBX2YuRr3N3kSY89M5s/150x150.jpg", "genre": "Pagode", "dl": false}, {"title": "TURNING PAGE", "artist": "imbn", "duration": 108, "aud": "y40Z7", "url": "https://audius.co/ImBN/turning-page", "art": "https://v.monophonic.digital/content/QmVhcv1eGSAu7AZH3KyXJNzCSN8TRvEC9DZCfxyDfW8Nud/150x150.jpg", "genre": "Pagode", "dl": false}, {"title": "Audius Malone [Rockstar Parody]", "artist": "Blythelyبب", "duration": 213, "aud": "ap19o", "url": "https://audius.co/brokenblythe/audius-malone-rockstar-parody-413193", "art": "https://val003.open-audio-validator.com/content/QmPfQkdVskojVZkDvJUaJgSMnnH6jLKuKpgxTNkR61U9ai/150x150.jpg", "genre": "Pagode", "dl": false}, {"title": "Hydrosonix & hole.head - Bulls On Parade", "artist": "cd91x", "duration": 180, "aud": "Y6Kojgk", "url": "https://audius.co/cd91x/hydrosonix-holehead-bulls-on-parade", "art": "https://audius.zeogrid.com/content/baeaaaiqseb7sq6g67irzyo5p76yeebijujvsxj3rydk7uap3lnv3aynq7ccfi/150x150.jpg", "genre": "Pagode", "dl": false}, {"title": "Morgan Page - Like I Do  (Hypertraffic Remix)", "artist": "HYPERTRAFFIC", "duration": 200, "aud": "oYBkv", "url": "https://audius.co/Hypertraffic/morgan-page-like-i-do-hypertraffic-remix-398583", "art": "https://v.monophonic.digital/content/QmPkCCAXoKbrU6EhRqxmrvD9XFYra1M4DzPndGqZ4TkfQe/150x150.jpg", "genre": "Pagode", "dl": false}, {"title": "Turn The Page ✧", "artist": "RIJELL ✧", "duration": 175, "aud": "YREgp", "url": "https://audius.co/RIJELL/turn-the-page-✧", "art": "https://v.monophonic.digital/content/QmXEq1ZmUr4y89sY1jcMPR15prWmydFRpaEPEciYruwXRd/150x150.jpg", "genre": "Pagode", "dl": false}, {"title": "Deserto (feat. Turma do Pagode)", "artist": "SAMBÔ", "duration": 170, "aud": "PQ1A5", "url": "https://audius.co/sambo/deserto-feat.-turma-do-pagode-328901", "art": "https://audius-discovery-3.altego.net/content/QmQuwxrRAWvcpSoiKfnBPNgMxPtxWhE94Ybc1M3BaP5GNp/150x150.jpg", "genre": "Pagode", "dl": false}, {"title": "Morgan Page - The Longest Road (Shipping Dpartment Remix)", "artist": "Shipping Dpartment", "duration": 288, "aud": "NvoAKQ", "url": "https://audius.co/shippingdpartment/morgan-page-the-longest-road-shipping-dpartment-remix", "art": "https://audius-figment-1-validator-19.figment.io/content/01JBZGQ1WF1013P6FF767CR2WM/150x150.jpg", "genre": "Pagode", "dl": false}, {"title": "Morgan Page feat. Lissie - The Longest Road (Zu5hii Remix)", "artist": "zu5hii", "duration": 209, "aud": "P673X3k", "url": "https://audius.co/zu5hii/morgan-page-feat-lissie-the-longest-road-zu5hii-remix", "art": "https://val005.open-audio-validator.com/content/01JC1RXB4SE272Y73723PEWXNN/150x150.jpg", "genre": "Pagode", "dl": false}, {"title": "Like I Do | REMIX CONTEST", "artist": "Morgan Page", "duration": 170, "aud": "2zWld", "url": "https://audius.co/morganpage/like-i-do-|-remix-contest-395078", "art": "https://audius-creator-14.theblueprint.xyz/content/QmSHEBszpEDhxVC8q7qnytEAHHUU9UCbrAmdvUH7cQGK5n/150x150.jpg", "genre": "Pagode", "dl": false}, {"title": "Morgan Page - Like I Do (GLOOMi remix)", "artist": "GLOOMi", "duration": 227, "aud": "KzR0r", "url": "https://audius.co/gloomi/morgan-page-like-i-do-gloomi-remix-405804", "art": "https://audius-content-2.figment.io/content/QmRjQEPvfNXD9A2fCiBYzvoGYUY3XbEBt5JVrkpG5dW5sr/150x150.jpg", "genre": "Pagode", "dl": false}, {"title": "Quand La Parole Libère ! - instrumental -  Kil'AND", "artist": "Kil'AND", "duration": 256, "aud": "Pk3ZYWk", "url": "https://audius.co/kiland/quand-la-parole-libère-instrumental-kiland", "art": "https://audius-creator-11.theblueprint.xyz/content/01K7232GGDPBF52H00VNGR6ZC0/150x150.jpg", "genre": "Pagode", "dl": false}, {"title": "Searchy & The Hell Walker - Red Is Dead (Neurofunk Parody)", "artist": "Searchy", "duration": 252, "aud": "6xNRddb", "url": "https://audius.co/Searchy/searchy-the-hell-walker-red-is-dead-neurofunk-parody", "art": "https://audius-creator-17.theblueprint.xyz/content/01KA6M64VJNF5A0RQF94TCB836/150x150.jpg", "genre": "Pagode", "dl": false}, {"title": "Morgan Page - Like I Do (Royce remix)", "artist": "Royce", "duration": 220, "aud": "1Yk93", "url": "https://audius.co/roycemusic/morgan-page-like-i-do-royce-remix-454385", "art": "https://audius-creator-16.theblueprint.xyz/content/QmcfcYXFy4UbDHUCk2cZqctiYmrvfGRyxisTdZZZeFEonC/150x150.jpg", "genre": "Pagode", "dl": false}, {"title": "like i do - morgan page (stripess flip)", "artist": "kasp (fka stripess)", "duration": 202, "aud": "EqXW4", "url": "https://audius.co/stripess/like-i-do-morgan-page-stripess-flip-410671", "art": "https://cn4.mainnet.audiusindex.org/content/QmeNEs8GKWiW8FsspyecHX42jHW9Esh9gspDA5SXrRdNdb/150x150.jpg", "genre": "Pagode", "dl": false}, {"title": "Steve James & Morgan Page - Like I Do (Blake Tree HipHop Flip)", "artist": "Blake Tree", "duration": 103, "aud": "gYAXx", "url": "https://audius.co/blaketree/steve-james-morgan-page-like-i-do-blake-tree-hiphop-flip-403859", "art": "https://v.monophonic.digital/content/QmQnJRze3eEx8keSR5QZqsL7qdem444C4WMBUsPnyHpyFt/150x150.jpg", "genre": "Pagode", "dl": false}, {"title": "Dabow - Trap On My Mind (Tsuruda Remix)", "artist": "Dome of Doom", "duration": 165, "aud": "1VYAY", "url": "https://audius.co/DOMEOFDOOM/dabow-trap-on-my-mind-tsuruda-remix", "art": "https://val015.open-audio-validator.com/content/QmQ4yZ9PvDAJfepYDd6kua4BzjYo1A4HKoDaLG1XN9mafi/150x150.jpg", "genre": "Trap", "dl": false}, {"title": "trapking instrumental", "artist": "med mc", "duration": 165, "aud": "AMMP4rk", "url": "https://audius.co/medmc/trapking-instrumental-1", "art": "https://cn0.mainnet.audiusindex.org/content/01K4NEY3P3R9YF8SFZ7QM0Z75T/150x150.jpg", "genre": "Trap", "dl": false}, {"title": "TrapScat (Get Loose)", "artist": "Masego", "duration": 194, "aud": "LWWm6", "url": "https://audius.co/masego/trapscat-get-loose-52152", "art": "https://audius-creator-12.theblueprint.xyz/content/QmXzqioEkim6eoECNhGCaHkkxWS3iouRzdnqjk6s6NkRFe/150x150.jpg", "genre": "Trap", "dl": false}, {"title": "TRAPBELL", "artist": "Dabow", "duration": 193, "aud": "dKBr4Kv", "url": "https://audius.co/Dabowmusic/trapbell", "art": "https://audius-figment-1-validator-19.figment.io/content/01HF5P1ZZTX8HZA6AED57EQKW4/150x150.jpg", "genre": "Trap", "dl": false}, {"title": "nature song (Trap) with Shanin Blake & ultmt.", "artist": "snooze💤", "duration": 163, "aud": "YZPbPwJ", "url": "https://audius.co/snoozegod/nature-song-trap-with-shanin-blake-ultmt-1", "art": "https://audius-content-1.figment.io/content/01K5WD6X28BDD2S5ATKK4AMCZK/150x150.jpg", "genre": "Trap", "dl": true}, {"title": "Nightbird & vanilla trap - One Thousand And One Nights Feat. Jeff Rackham", "artist": "Electronyze Me", "duration": 208, "aud": "9kdY0", "url": "https://audius.co/ElectronyzeMe/nightbird-vanilla-trap-one-thousand-and-one-nights-feat-jeff-rackham", "art": "https://v.monophonic.digital/content/Qmdj3c18dUPTPtVtYLdWDSifWcC6KRqq4kcqBMvjrri28Z/150x150.jpg", "genre": "Trap", "dl": false}, {"title": "YUNG LEAN x BLADEE - KAIZEN | Chinese TRAP ⛩️ | Prod.Laimon", "artist": "LAIMON 👨🏻‍🚀", "duration": 141, "aud": "1A9m3", "url": "https://audius.co/laimon/yung-lean-x-bladee-kaizen-|-chinese-trap-⛩️-|-prod.laimon-314685", "art": "https://val003.open-audio-validator.com/content/QmNWcPP3mSYwcPQWsCLMMVeUzQ1gkkGbxF6ZJY3dTTddo5/150x150.jpg", "genre": "Trap", "dl": false}, {"title": "TRAPPIN'", "artist": "Chase Manhattan", "duration": 267, "aud": "1AybVrE", "url": "https://audius.co/manhattanbeats/trappin", "art": "https://val007.open-audio-validator.com/content/01JNF63AVWDB74CZA363PHYJM3/150x150.jpg", "genre": "Trap", "dl": false}, {"title": "Fallen Angel (Trap Type Beat)", "artist": "uezurii.flac", "duration": 208, "aud": "mRJGwZA", "url": "https://audius.co/uezuriiwav/fallen-angel-trap-type-beat", "art": "https://audius-figment-1-validator-18.figment.io/content/QmYxinF2TuhfwhyPxuco7UFZZLoHQSsG1vUbmtgRtmzhNj/150x150.jpg", "genre": "Trap", "dl": false}, {"title": "Right Now Livin [Remix Contest] by Trap Nation", "artist": "Adam24", "duration": 203, "aud": "pk4mz", "url": "https://audius.co/Adam24/right-now-livin-remix-contest-by-trap-nation", "art": "https://audius-01.staked.cloud/content/QmQC1MqEP6aSBWLKiS6mw2uRGrEBwzvNhXw25hhNCMvQii/150x150.jpg", "genre": "Trap", "dl": false}, {"title": "TRAPJUNKIEZ. (FT. madonijah, Dink)", "artist": "kaito.", "duration": 156, "aud": "V0l4Y8N", "url": "https://audius.co/ilykaito/trapjunkiez-ft-madonijah-dink", "art": "https://val009.open-audio-validator.com/content/01K1R8DVWN7WPHE11PCGKTCEM5/150x150.jpg", "genre": "Trap", "dl": false}, {"title": "rebel trap type beat", "artist": "med mc", "duration": 96, "aud": "q7JzBpb", "url": "https://audius.co/medmc/rebel-trap-type-beat", "art": "https://val007.open-audio-validator.com/content/01JYKHRRD40ZNSMFQZM83FSNVW/150x150.jpg", "genre": "Trap", "dl": false}, {"title": "AKUMA (Trap/Drill Type Beat)", "artist": "uezurii.flac", "duration": 171, "aud": "QZXZGWG", "url": "https://audius.co/uezuriiwav/akuma-trapdrill-type-beat", "art": "https://audius-content-11.figment.io/content/01HCK2B7GPFVX0TQK31P410T8F/150x150.jpg", "genre": "Trap", "dl": false}, {"title": "Maeki Maii - Tokyo Killer Boy (Uezurii Afro-Trap Flip)", "artist": "uezurii.flac", "duration": 139, "aud": "3Rlzq", "url": "https://audius.co/uezuriiwav/maeki-maii-tokyo-killer-boy-uezurii-afro-trap-flip", "art": "https://val004.open-audio-validator.com/content/QmZxebTyg5FwJqZVsBDnVUy9dmcVV1Kg2HbifDeNUks3mq/150x150.jpg", "genre": "Trap", "dl": false}, {"title": "😔 Electronic EDM Trap Type Beat With Hook - Save Me", "artist": "Surce", "duration": 243, "aud": "80mlZM9", "url": "https://audius.co/SurceBeats/😔-electronic-edm-trap-type-beat-with-hook-save-me", "art": "https://v.monophonic.digital/content/QmRw3bg2hT3syFkhTC5CDSMAeF87wNTf3R4aBBJqTUkhwp/150x150.jpg", "genre": "Trap", "dl": false}, {"title": "DOWN BAD | Melodic Guitar Trap Beat ", "artist": "I.R.T Beats", "duration": 185, "aud": "VQX2pKP", "url": "https://audius.co/irtbeats/down-bad-|-melodic-guitar-trap-beat", "art": "https://v.monophonic.digital/content/baeaaaiqseaw7tm6xh4aycvewdqr6s5ksktd2fnj4gylbtcbjufv3zx6xwle3c/150x150.jpg", "genre": "Trap", "dl": false}, {"title": "🍙 Japanese Asian Flute Trap Type Beat - Yakuza", "artist": "Surce", "duration": 181, "aud": "ZE7Brwg", "url": "https://audius.co/SurceBeats/🍙-japanese-asian-flute-trap-type-beat-yakuza", "art": "https://val003.open-audio-validator.com/content/QmaMCmgtoVKh81zTkwD8F3gDDAnHyrzuSR5Fh7ABx9amcM/150x150.jpg", "genre": "Trap", "dl": false}, {"title": "Jxshua Dvvid - Lights & Cameras (Uezurii's Cinematic Trap Flip)", "artist": "uezurii.flac", "duration": 141, "aud": "8O2gpwv", "url": "https://audius.co/uezuriiwav/jxshua-dvvid-lights-cameras-uezuriis-cinematic-trap-flip", "art": "https://v.monophonic.digital/content/QmNwjrHLuvrYmWkx8RTge8UYKn2EmH978HsFKBVmz71Jgu/150x150.jpg", "genre": "Trap", "dl": false}, {"title": "🐰 Bad Bunny Latin Trap Type Beat - Cinderella", "artist": "Surce", "duration": 190, "aud": "JbzBEGY", "url": "https://audius.co/SurceBeats/🐰-bad-bunny-latin-trap-type-beat-cinderella", "art": "https://v.monophonic.digital/content/01H4CSRSQSB8N8F16NWV7TPT4J/150x150.jpg", "genre": "Trap", "dl": false}, {"title": "🍞 Lil Yachty Happy Childish Trap Type Beat - Breadstuff", "artist": "Surce", "duration": 180, "aud": "PkbWbKp", "url": "https://audius.co/SurceBeats/🍞-lil-yachty-happy-childish-trap-type-beat-breadstuff", "art": "https://v.monophonic.digital/content/QmQrkmrqhNruizE5QTZDr5kGXGQAd4bhuGvZ7A1RNTrz12/150x150.jpg", "genre": "Trap", "dl": false}, {"title": "🤯 Marshmello EDM Trap Type Beat With Hook - Let It Show", "artist": "Surce", "duration": 225, "aud": "2REZ0mZ", "url": "https://audius.co/SurceBeats/🤯-marshmello-edm-trap-type-beat-with-hook-let-it-show", "art": "https://v.monophonic.digital/content/QmU15BrWK6SLLbiaTLnoDuK8BWHtPFpL3dS9BYawqyLHCM/150x150.jpg", "genre": "Trap", "dl": false}, {"title": "Trap(ped) In Jazz", "artist": "Sabba", "duration": 329, "aud": "ZrRBMg4", "url": "https://audius.co/Sabba/trapped-in-jazz", "art": "https://audius-content-7.figment.io/content/QmXyfFVXEpZAvqJwCs6qNoM2mQUJSCZzf88dPMEwXd93kH/150x150.jpg", "genre": "Trap", "dl": false}, {"title": "⚔ Zelda Nintendo Trap Type Beat - Tail Cave", "artist": "Surce", "duration": 222, "aud": "pykByMM", "url": "https://audius.co/SurceBeats/⚔-zelda-nintendo-trap-type-beat-tail-cave", "art": "https://v.monophonic.digital/content/QmZVD4Uc3DhGcfqMYV2jZ1zdD3u51R6m8DsBh2ssqQrmDR/150x150.jpg", "genre": "Trap", "dl": false}, {"title": "Trap Symphony ", "artist": "Hypersound", "duration": 146, "aud": "zOw4NXz", "url": "https://audius.co/elyuma/trap-symphony", "art": "https://audius-creator-15.theblueprint.xyz/content/01K27WJ13X6JMFHX2P1P0SQ8BM/150x150.jpg", "genre": "Trap", "dl": false}, {"title": "Funk D & Waldo - A Night In Tulum (Original Mix)", "artist": "XDM Records", "duration": 230, "aud": "gbv0p", "url": "https://audius.co/Xdmrecords/funk-d-waldo-a-night-in-tulum-original-mix", "art": "https://val016.open-audio-validator.com/content/QmZCe9NziEuPAqrjwMb2kdR9eg1wPYgWVeptfY99MKNou5/150x150.jpg", "genre": "Funk", "dl": false}, {"title": "PLASTIK FUNK & ESOX ft 2elements - Cant Help It Cry For You (Plastik Funk Edit)", "artist": "Plastik Funk", "duration": 217, "aud": "YaVyqBW", "url": "https://audius.co/Plastikfunk/plastik-funk-esox-ft-2elements-cant-help-it-cry-for-you-plastik-funk-edit", "art": "https://audius-creator-3.theblueprint.xyz/content/Qmc1XtoDHZoxLnRAHDZ5gSwdwCooscfMv1w7WKmenzGgez/150x150.jpg", "genre": "Funk", "dl": false}, {"title": "Funkagenda & Christian Burns - Lost in Chemistry", "artist": "Black Hole Recordings", "duration": 240, "aud": "Kd4vYvo", "url": "https://audius.co/BlackHoleRec/funkagenda-christian-burns-lost-in-chemistry", "art": "https://audius-05.staked.cloud/content/01HW2D4MXEBBYCFYXQSB1FJ74G/150x150.jpg", "genre": "Funk", "dl": false}, {"title": "SUN SHI - Get Funky", "artist": "Gangsta House Records", "duration": 228, "aud": "p9zGVp0", "url": "https://audius.co/gangstahouserec/sun-shi-get-funky", "art": "https://audius-nodes.com/content/01K7EZKC3WPFJJ0JJS8K4100QQ/150x150.jpg", "genre": "Funk", "dl": false}, {"title": "Charles B, G4bba & Kayetano - Funky", "artist": "G4BBA", "duration": 187, "aud": "kJvEV", "url": "https://audius.co/g4bba/charles-b-g4bba-kayetano-funky", "art": "https://v.monophonic.digital/content/QmPLVEMxr9nc8CaKAFvhDxuHWh347kGUnHCn1YoQqqFqYH/150x150.jpg", "genre": "Funk", "dl": false}, {"title": "funkcano ", "artist": "MARKPAIN", "duration": 145, "aud": "pjwBVrz", "url": "https://audius.co/therealmarkpain/funkcano", "art": "https://v.monophonic.digital/content/01K9DJ7C3RPKBC9R28HJ9953PD/150x150.jpg", "genre": "Funk", "dl": false}, {"title": "virtual self - ghost voices (TSU NAMI BAILE FUNK FLIP)", "artist": "TSU NAMI", "duration": 120, "aud": "DN8ZY", "url": "https://audius.co/tsunamimusicx/virtual-self-ghost-voices-tsu-nami-baile-funk-flip-67498", "art": "https://v.monophonic.digital/content/QmfWRzvmHLpRjMLEARHf37UF7DXaF7ct3Y4BMnqzubrzVs/150x150.jpg", "genre": "Funk", "dl": false}, {"title": "Freiboitar - Funk It (Horny) (Short Mix)", "artist": "Crypto Ravers", "duration": 195, "aud": "mzOG4Ww", "url": "https://audius.co/cryptoravers/freiboitar-funk-it-horny-short-mix", "art": "https://v.monophonic.digital/content/baeaaaiqseac6eudnay64tbovcmj6qsp2wccmvucb34uojvkwiorexvkcwkrea/150x150.jpg", "genre": "Funk", "dl": false}, {"title": "Funk You ", "artist": "Westside Zay", "duration": 268, "aud": "aZ0wE", "url": "https://audius.co/MyNameIsRob/funk-you", "art": "https://v.monophonic.digital/content/QmSR78oZ22meUa84n129E6JdFTQtwEctUmue8SmBbwTQFg/150x150.jpg", "genre": "Funk", "dl": false}, {"title": "Dj Fabián Hernández - PLAY, CUE & PITCH (funky house)", "artist": "Dj Fabián Hernández", "duration": 331, "aud": "wGoNZAZ", "url": "https://audius.co/djfabianhdz/dj-fabián-hernández-play-cue-pitch-funky-house", "art": "https://audius-creator-9.theblueprint.xyz/content/01KDZX99Q1T0B8H56HBQ6MCK8S/150x150.jpg", "genre": "Funk", "dl": false}, {"title": "Funky time", "artist": "Blondie 🔞", "duration": 524, "aud": "3GyjB", "url": "https://audius.co/blondie/funky-time", "art": "https://audius-creator-5.theblueprint.xyz/content/QmT9VNWwdRZ42aC45svCHK5WYTp7WFHe49JyPV7RzTvEes/150x150.jpg", "genre": "Funk", "dl": false}, {"title": "Hector del Norte, GNoiz - Corrido Funk", "artist": "XDM Records", "duration": 121, "aud": "Ja3vxgo", "url": "https://audius.co/Xdmrecords/hector-del-norte-gnoiz-corrido-funk", "art": "https://v.monophonic.digital/content/01HPQDCPFY2J1ZSQ278F3S9KAX/150x150.jpg", "genre": "Funk", "dl": false}, {"title": "Flex (UK) & Ciara - So & So", "artist": "FUNKSHWAY", "duration": 168, "aud": "lGkqvr6", "url": "https://audius.co/FUNKSHWAY/flex-uk-ciara-so-so", "art": "https://v.monophonic.digital/content/01JTKHJD33ZKT7E2PT1FAZYXBJ/150x150.jpg", "genre": "Funk", "dl": false}, {"title": "Funk Out", "artist": "Stewart X", "duration": 311, "aud": "VEXYW", "url": "https://audius.co/stewartx/funk-out", "art": "https://audius-02.staked.cloud/content/QmQAqj3NwxoQt8faZ7sd1FMJ9fz3wo77Tato9pZxjvjnsF/150x150.jpg", "genre": "Funk", "dl": false}, {"title": "Electro-Funk Instrumental", "artist": "Chunya", "duration": 229, "aud": "rEO3ENY", "url": "https://audius.co/Chunya/electro-funk-instrumental", "art": "https://audius-content-8.figment.io/content/01K84MCG62DJDJ8PNVFPYZXNHD/150x150.jpg", "genre": "Funk", "dl": false}, {"title": "Jazz Funk In Da House", "artist": "Ljazz", "duration": 133, "aud": "bKVP9Wy", "url": "https://audius.co/Ljazz_beats/jazz-funk-in-da-house-2", "art": "https://validator.stuffisup.com/content/QmNt2G6d8oAmW3nwuREzfQ7sUc8mfqnHAut7JbErmkRFA3/150x150.jpg", "genre": "Funk", "dl": false}, {"title": "FUNKFEST", "artist": "grouptherapy.", "duration": 220, "aud": "q7BENYo", "url": "https://audius.co/grouptherapydot/funkfest", "art": "https://v.monophonic.digital/content/QmUpr7GVmkRH4VyYw6FdWQreRVEVArMqJSsex6S9yvvzco/150x150.jpg", "genre": "Funk", "dl": false}, {"title": "Funk ", "artist": "The Nelson Hendrix School", "duration": 90, "aud": "q5ppo", "url": "https://audius.co/BradyJames/funk--364529", "art": "https://audius-discovery-1.altego.net/content/QmYHNVeV5ujB9pBAMBACkgAoNd1XXaZ3iyRsN6c7eG1gDc/150x150.jpg", "genre": "Funk", "dl": false}, {"title": "Walking Tall (70s Funk Cut)", "artist": "Chunya", "duration": 206, "aud": "3J6dk0M", "url": "https://audius.co/Chunya/walking-tall-70s-funk-cut", "art": "https://v.monophonic.digital/content/01K856XQMZFPX689X1VFXXMT0J/150x150.jpg", "genre": "Funk", "dl": false}, {"title": "Dance Right In - electro-funk", "artist": "Chunya", "duration": 201, "aud": "vqv23Qm", "url": "https://audius.co/Chunya/dance-right-in-electro-funk", "art": "https://audius-content-8.figment.io/content/01K84KVC4WH4CZMYZHT93JZYYD/150x150.jpg", "genre": "Funk", "dl": false}, {"title": "Digital Heartbeat - electro-funk cut", "artist": "Chunya", "duration": 196, "aud": "4WmWmNZ", "url": "https://audius.co/Chunya/digital-heartbeat-electro-funk-cut", "art": "https://audius-content-8.figment.io/content/01K84KWGD9EK9VP9AK15KYBPFW/150x150.jpg", "genre": "Funk", "dl": false}, {"title": "F with Me feat: Chromeo & Tima Dee", "artist": "Destructo", "duration": 171, "aud": "lw2ZG", "url": "https://audius.co/destructoamf/f-with-me-feat-chromeo-tima-dee", "art": "https://audius-creator-3.theblueprint.xyz/content/QmenJGqzLESzcjQiQJPA16cQy5DakrSKf9WkGv1DvKGYeF/150x150.jpg", "genre": "Funk", "dl": false}, {"title": "Orbiting in Velvet (Midnight Funk)", "artist": "Onyrixx", "duration": 139, "aud": "jbvvJ74", "url": "https://audius.co/onyrixx/orbiting-in-velvet-midnight-funk", "art": "https://audius-nodes.com/content/01JTDWGFCD3J344DFH5BKECTR6/150x150.jpg", "genre": "Funk", "dl": false}, {"title": "Latvia’s Robotic Funk Revolution — Rock It!", "artist": "JVR Rams", "duration": 116, "aud": "64BoOm9", "url": "https://audius.co/JVRRams/latvias-robotic-funk-revolution-—-rock-it", "art": "https://audius-content-7.figment.io/content/01JYY17WGTNTEQQNQNZQ4KQJNE/150x150.jpg", "genre": "Funk", "dl": false}])
on('direct',()=>{cancelDiscovery();genre='';found=[];limit=40;$('search').value='';location.hash='catalogo';filters();catalog()})
let remote=[],found=[],request=0,collection=directSongs,genre='',limit=40
function filters(){
 let el=$('filters');el.replaceChildren()
 for(let g of ['','Na fila do PC','Download liberado','Com letra','Recentes',...new Set(collection.map(x=>x.genre))]){
  let b=button(g||'Tudo',()=>{cancelDiscovery();genre=g;limit=40;found=[];$('networkMore').hidden=true;$('search').value='';location.hash='catalogo';filters();catalog()})
  if(genre===g)b.className='primary'
  el.append(b)
 }
}
filters()

const winHub=new URLSearchParams(location.search).get('studio')?.match(/^(250|260|261|262|270|300)$/)&&!!window.chrome?.webview
if(winHub)document.documentElement.classList.add('desktop')
const included=new Map([['linomc|faroeste','faroeste'],['turmadocarrossel|filhotedofilhote','filhote']])
const personal=!!winHub&&location.search.includes('edition=personal')
if(personal){
 seeds.unshift({title:'O Treco',artist:'Verso',duration:266},{title:'Subzero',artist:'Verso',duration:155})
 included.set('verso|otreco','otreco');included.set('verso|subzero','subzero')
}
const installed=s=>winHub&&(personal||location.search.includes('studio=250'))&&included.get(songKey(s))
let archive=seeds.slice(),onlyPlayable=false
const localRecordings=new Map()
function artistQuery(q){return q.replace(/\s+(?:vídeo oficial|clipe oficial|official video|official music video|lyrics|letra|áudio oficial|official audio)$/i,'').replace(/\blino\s*mc\b/ig,'LinoMC').replace(/\s*[-–—|]+\s*/g,' ').replace(/\s+/g,' ').trim()}
function mixed(list){
 const groups=new Map(),result=[],used=new Set()
 for(let s of list){
  if(used.has(s.aud))continue
  used.add(s.aud)
  let g=s.genre||'Outros'
  if(!groups.has(g))groups.set(g,[])
  groups.get(g).push(s)
 }
 let seed=Math.floor(Date.now()/86400000)
 for(let group of groups.values()){
  let n=seed%group.length
  group.push(...group.splice(0,n))
  group.sort((a,b)=>Number(/brasil|brazil/i.test(a.title))-Number(/brasil|brazil/i.test(b.title)))
 }
 while(result.length<used.size)for(let group of groups.values())if(group.length)result.push(group.shift())
 return result
}
function songFromAudio(x){
 if(!x.is_available||!x.is_streamable||x.is_stream_gated||x.is_unlisted||x.is_delete||!x.title||!x.user?.name)return
 const song={title:x.title,artist:x.user.name,art:x.artwork?.['150x150'],aud:x.id,dl:!!(x.is_downloadable&&!x.is_download_gated&&x.download),url:'https://audius.co'+x.permalink,duration:x.duration,genre:'Em alta'}
 if(official(song))return song
}
function useRecording(s){
 const input=document.createElement('input')
 input.type='file';input.accept='audio/*'
 input.onchange=()=>{
  try{
   if(!input.files.length)return
   const track={audio:input.files[0],name:s.title,artist:s.artist,lrc:'',art:s.art}
   enqueue([track]);const item=playQueue.at(-1)
   localRecordings.set(songKey(s),item);playItem(item);catalog()
  }catch(e){notify(e.message)}
 }
 input.click()
}
function boundTrack(s){
 if(s.queued)return s.queued
 const track=localRecordings.get(songKey(s))
 return typeof playQueue!=='undefined'&&playQueue.includes(track)?track:null
}
function openVersoClips(q){location.href='clipes.html?q='+encodeURIComponent(q.trim().slice(0,180))}
$('openClips').onclick=()=>openVersoClips($('search').value)
function songRow(s,i,rows,known){
 const key=songKey(s),pc=installed(s),full=official(s),file=boundTrack(s)
 const act=()=>file?playItem(file):full?openPublic(s,rows):choose(s)
 let wrap=document.createElement('div');wrap.className='songRow'
 let b=button('',act);b.className='song'
 let icon=document.createElement('i'),title=document.createElement('span'),artist=document.createElement('em'),tag=document.createElement('b')
 icon.style.background=bg[i%4];icon.textContent=s.title[0];title.textContent=s.title
 artist.textContent=s.artist+(s.duration?' • '+Math.floor(s.duration/60)+':'+String(s.duration%60).padStart(2,'0'):'')
 title.append(artist)
 tag.textContent=file?'Seu áudio':pc?'Incluída':known.has(key)?'Com letra':''
 if(coverURL(s.art)){let img=new Image();img.loading='lazy';img.alt='';img.referrerPolicy='no-referrer';img.onerror=()=>{icon.textContent=s.title[0]};icon.replaceChildren(img);img.src=s.art}
 b.append(icon,title,tag);wrap.append(b)
 if(pc&&!file){
  const a=document.createElement('a');a.href='https://saviogyzzy.github.io/verso-hub/windows/'+pc;a.textContent='▶ Tocar no PC';a.className='pcSong';wrap.append(a);let titleLink=a.cloneNode(false);titleLink.className='song pcTitle';titleLink.append(...b.childNodes);b.replaceWith(titleLink)
 }else if(full||file){
  let play=button('▶ Tocar',act);play.className='hear';play.setAttribute('aria-label','Ouvir '+s.title);wrap.append(play)
  if(s.dl&&!file)wrap.append(button('↓ MP3',()=>saveMP3(s)))
 }else{
  b.title='Abrir no editor de letras'
  wrap.append(button('＋ Usar meu áudio',()=>useRecording(s)),button(known.has(key)?'Ver letra':'Criar letra',()=>choose(s)))
 }
 if(!file&&!pc&&!full)wrap.append(button('Clipes',()=>openVersoClips(s.title+' '+s.artist)))
 return wrap
}
addEventListener('hashchange',()=>{
 if(location.hash==='#inicio'){cancelDiscovery();found=[];genre='';onlyPlayable=false;$('search').value='';filters();catalog()}
})
function catalog(){
 let h=$('songs'),raw=$('search').value.trim(),q=artistQuery(raw),home=!['#catalogo','#comunidade'].includes(location.hash)
 const known=new Map(remote.map(s=>[songKey(s),s])),all=new Map()
 const byTrack=new Map([...directSongs,...found.filter(official)].map(s=>[songKey(s),s]))
 const queued=typeof playQueue==='undefined'?[]:playQueue.map(t=>({title:t.name,artist:t.artist||'Arquivo local',art:t.art,genre:'Na fila do PC',queued:t}))
 const base=genre==='Na fila do PC'?queued:genre==='Recentes'?recentSongs():genre==='Com letra'?remote:[...found,...(winHub?seeds.filter(installed):[]),...directSongs,...(q?[...queued,...archive,...remote]:[])]
 for(let t of base){
  const key=songKey(t),s=t.queued?t:byTrack.get(key)||t
  if(q&&!matchSong(s,q))continue
  if(genre==='Download liberado'?!s.dl:genre&&genre!=='Com letra'&&genre!=='Recentes'&&s.genre!==genre)continue
  if(t.queued||!all.has(key))all.set(key,s)
 }
 h.replaceChildren();$('filters').hidden=home
 let rows=[...all.values()]
 const playable=s=>!!(official(s)||installed(s)||boundTrack(s))
 if(q)rows.sort((a,b)=>rankSong(b,q)-rankSong(a,q)||Number(playable(b))-Number(playable(a)))
 const count=rows.filter(playable).length
 $('playableFilter').hidden=!q;$('playableFilter').textContent=onlyPlayable?'Ver todos':'Só para tocar ('+count+')'
 if(onlyPlayable&&q)rows=rows.filter(playable)
 $('more').hidden=!home&&rows.length<=limit
 $('more').textContent=home?'Explorar músicas':'Mostrar mais • '+Math.min(limit,rows.length)+' de '+rows.length
 $('hint').textContent=q?(searching?'Buscando…  ·  ':'')+count+' para tocar  ·  '+(all.size-count)+' no catálogo sem áudio'+(searchNotice?'  ·  '+searchNotice:''):home?'Destaques do dia • uma mistura de estilos':rows.length+' faixas • busque pelo título ou artista.'
 let shown=rows.slice(0,home?6:limit)
 if(q)for(let yes of [true,false]){
  const group=shown.filter(s=>playable(s)===yes);if(!group.length)continue
  let label=document.createElement('h3');label.textContent=yes?'Tocar agora':'Catálogo • use seu áudio para ouvir';h.append(label)
  group.forEach((s,i)=>h.append(songRow(s,i,rows,known)))
 }else shown.forEach((s,i)=>h.append(songRow(s,i,rows,known)))
 if(!h.children.length)h.textContent=genre==='Na fila do PC'?'Adicione músicas pelo botão Abrir áudio ou pela fila.':searching?'Procurando músicas…':genre==='Recentes'?'Suas últimas músicas aparecerão aqui.':genre==='Com letra'?'Ainda não há letras publicadas.':onlyPlayable&&q?'Sem áudio disponível. Clique em Ver todos para consultar o catálogo.':'Nenhuma correspondência. Tente só o título ou o nome do artista.'
}
let searchNotice=''
on('playableFilter',()=>{onlyPlayable=!onlyPlayable;limit=40;catalog()})
fetch('brasil.json').then(r=>r.json()).then(rows=>{archive.push(...rows);catalog()}).catch(()=>{})
fetch('https://api.audius.co/v1/tracks/trending?time=week&limit=50&app_name=VersoHub',{signal:AbortSignal.timeout(13000)}).then(r=>r.json()).then(({data})=>{
 if(!Array.isArray(data))return
 directSongs.push(...data.map(songFromAudio).filter(Boolean).filter(t=>!directSongs.some(s=>s.aud===t.aud)))
 collection=directSongs;filters();catalog()
}).catch(()=>{})
function clearSong(){editorSong=null;$('goListen').hidden=true;request++;$('songTitle').value=$('singer').value=$('matched').textContent=''}
function editInfo(s){restoreClips(s);clearSong();$('songTitle').value=s.name;$('singer').value=s.artist||'';applyLook(s.look&&presets[s.look.style]?s.look:presets[0])}
function info(){return {title:$('songTitle').value.trim(),artist:$('singer').value.trim()}}
async function choose(s){
 if(worker)throw Error('Aguarde a geração atual.')
 if($('lrc').value&&!confirm('Abrir outra música e substituir o que está no editor?'))return
 closeRadio();editorSong=s;$('goListen').hidden=!official(s);rememberSong(s);onFileSwitch(null);audio.pause();audio.removeAttribute('src');audio.load();currentSong=null;editing=-1;$('lrc').value='';$('songTitle').value=s.title;$('singer').value=s.artist;$('now').textContent=s.title;$('artist').textContent=s.artist;repaint();$('status').textContent='Para gerar outra letra com IA, selecione uma gravação.';location.hash='criar';preview();await lookup()
}
async function fetchSongs(){
 if(!db)return
 let r=await db.from('lyrics').select('song_key,title,artist').order('created_at',{ascending:false}).limit(500)
 if(r.error)throw r.error;remote=r.data;catalog()
}
async function lookup(){
 let key=songKey(info()),n=++request,old=$('lrc').value,msg=$('matched')
 if(!db){msg.textContent='Biblioteca compartilhada aguardando conexão. Você pode abrir um LRC ou gerar a letra.';return}
 if(key.startsWith('|')||key.endsWith('|'))throw Error('Preencha título e artista.')
 msg.textContent='Buscando letra…'
 let r=await db.from('lyrics').select('owner,lrc,look').eq('song_key',key).maybeSingle()
 if(n!==request||key!==songKey(info()))return
 if(r.error)throw r.error
 if(!r.data){msg.textContent='Nenhuma letra publicada ainda.';return}
 if($('lrc').value!==old||old&&!confirm('Usar a letra pública no lugar da atual?'))return
 $('lrc').value=r.data.lrc;msg.textContent='Letra da comunidade carregada. Confira se a versão do áudio é a mesma.'
 if(r.data.owner===session?.user.id)msg.append(button('Remover publicação',async()=>{if(!confirm('Remover sua letra pública?'))return;let x=await db.from('lyrics').delete().eq('song_key',key);if(x.error)throw x.error;msg.textContent='Publicação removida.';await fetchSongs()}))
 if(presets[r.data.look?.style])applyLook(r.data.look);preview()
}
on('lookup',lookup);on('more',()=>{if(location.hash!=='#catalogo')location.hash='catalogo';else{limit+=40;catalog()}})
let searchTimer,searchController,searching=false,cursor={},searchId=0,publicSong,publicVersion=0,publicLines=[],times=false
const cache=new Map()
function coverURL(link){
 try{let u=new URL(link);return u.protocol==='https:'&&!u.username&&!u.password&&(/^\/content\/[a-zA-Z0-9]+\/150x150\.jpg$/.test(u.pathname)||/\.mzstatic\.com$/.test(u.hostname)||/\.dzcdn\.net$/.test(u.hostname))}catch{return false}
}
function official(s){return /^[a-zA-Z0-9_-]{3,24}$/.test(s?.aud||'')&&s?.url?.startsWith('https://audius.co/')}
function recentKey(){return 'versoRecent:'+(session?.user?.id||'guest')}
function recentSongs(){
 try{return JSON.parse(localStorage.getItem(recentKey())||'[]').filter(s=>typeof s?.artist==='string'&&typeof s.title==='string'&&official(s)).slice(0,40)}catch{return []}
}
function rememberSong(s){
 if(!official(s))return
 try{localStorage.setItem(recentKey(),JSON.stringify([s,...recentSongs().filter(x=>songKey(x)!==songKey(s))].slice(0,40)))}catch{}
}
on('forgetSongs',()=>{localStorage.removeItem(recentKey());catalog();notify('Recentes deste dispositivo apagadas.')})
function words(q){return q.toLowerCase().split(/[^\p{L}\p{N}]+/u).map(norm).filter(Boolean)}
function matchSong(s,q){
 let combined=norm(s.title+' '+s.artist)
 return words(q).every(w=>combined.includes(w))||norm(s.artist+s.title).includes(norm(q))
}
function rankSong(s,q){
 let n=norm(q),t=norm(s.title),a=norm(s.artist)
 return (n===a+t||n===t+a?180:n===t?150:n===a?110:t.startsWith(n)?85:t.includes(n)?65:matchSong(s,q)?55:0)+(official(s)?2:0)
}
function cancelDiscovery(){
 clearTimeout(searchTimer);searchController?.abort();searchId++;searching=false;cursor={};$('networkMore').hidden=true
}
async function getCatalog(provider,q,offset,signal){
 const query=encodeURIComponent(q)
 if(provider==='au'){
  const r=await fetch('https://api.audius.co/v1/tracks/search?app_name=VersoHub&limit=50&offset='+offset+'&query='+query,{signal})
  if(!r.ok)throw Error()
  const {data}=await r.json()
  return {songs:data.map(songFromAudio).filter(Boolean),next:data.length===50?offset+50:null}
 }
 const key=[provider,q.toLowerCase(),offset].join('|')
 if(cache.has(key))return cache.get(key)
 const r=await fetch('https://itunes.apple.com/search?country='+provider+'&entity=song&limit=50&offset='+offset+'&term='+query,{signal})
 if(!r.ok)throw Error()
 const {results}=await r.json()
 const page={songs:results.filter(x=>x.trackName&&x.artistName).map(x=>({title:x.trackName,artist:x.artistName,art:x.artworkUrl100,duration:Math.round(x.trackTimeMillis/1000)||0,album:x.collectionName})),next:results.length===50?offset+50:null}
 if(cache.size>70)cache.clear()
 cache.set(key,page);return page
}
function requestSearch(){
 cancelDiscovery();found=[];genre='';onlyPlayable=false;searchNotice='';limit=40;filters();location.hash='catalogo'
 let q=$('search').value.trim()
 searching=!!q&&$('autoFind').checked
 catalog();drawFeed();$('comunidade').hidden=!q
 if(searching)searchTimer=setTimeout(()=>onlineResults(false),450)
}
$('autoFind').checked=localStorage.getItem('versoAutoSearch')!=='off'
$('autoFind').onchange=()=>{localStorage.setItem('versoAutoSearch',$('autoFind').checked?'on':'off');cancelDiscovery();catalog()}
$('search').oninput=requestSearch
$('search').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('net').click()}
on('net',()=>onlineResults(false));on('networkMore',()=>onlineResults(true))
async function onlineResults(append){
 const q=artistQuery($('search').value.trim())
 if(!q){$('search').focus();return notify('Digite uma música ou artista.')}
 const previous=cursor;cancelDiscovery();searching=true;searchNotice='';location.hash='catalogo'
 const id=searchId,controller=searchController=new AbortController(),timeout=setTimeout(()=>controller.abort(),18000)
 const valid=()=>id===searchId&&q===artistQuery($('search').value.trim())
 if(!append)found=[]
 const all=new Map(found.map(s=>[songKey(s),s]))
 let ok=0,fail=0
 catalog()
 const lookup=async(provider,term,offset=0)=>{
  try{
   const page=await getCatalog(provider,term,offset,controller.signal)
   if(!valid())return
   ok++
   for(const s of page.songs){
    if(!matchSong(s,q))continue
    const key=songKey(s)
    if(!all.has(key)||official(s))all.set(key,s)
   }
   if(page.next!=null)cursor[provider]={term,offset:page.next}
   found=[...all.values()];catalog()
  }catch{fail++}
 }
 try{
  if(append)await Promise.all(Object.entries(previous).map(([src,p])=>lookup(src,p.term,p.offset)))
  else{
   const term=q.replace(/\s+(?:vídeo oficial|clipe oficial|official video|official music video|lyrics|letra|áudio oficial|official audio)$/i,'')||q
   await Promise.all([lookup('au',term),lookup('BR',term)])
   if(valid()&&!found.length&&!controller.signal.aborted)await lookup('US',term)
  }
 }finally{
  clearTimeout(timeout)
  if(valid()){
   searching=false;searchNotice=!ok?'Sem conexão com os catálogos':fail?'Uma fonte não respondeu':''
   $('networkMore').hidden=!Object.keys(cursor).length
   if(append)limit+=50
   catalog()
  }
 }
}
function renderLyrics(){
 $('lyricsPanel').hidden=!publicLines.length
 $('showTime').hidden=!publicLines.length
 $('showTime').textContent=times?'Ocultar tempos':'Mostrar tempos'
 $('publicText').textContent=publicLines.length?publicLines.map(([t,l])=>(times?stamp(t)+' ':'')+l.replace(/^[!~#]/,'')).join('\n'):'Ainda sem letra publicada para esta versão. Você pode ouvir a música sem enviar um arquivo.'
}
function loadOfficial(s){
 $('recordLabel').textContent='TOCANDO AGORA'
 $('recordTitle').textContent=s.title
 $('recordArtist').textContent=[s.artist,s.album!==s.title?s.album:null,s.duration?Math.floor(s.duration/60)+':'+String(s.duration%60).padStart(2,'0'):null].filter(Boolean).join('  •  ')
 $('publicArt').textContent=s.title[0]
 if(coverURL(s.art)){
  let img=new Image();img.alt='Capa de '+s.title;img.referrerPolicy='no-referrer'
  img.onerror=()=>{if(img.isConnected)$('publicArt').textContent=s.title[0]}
  img.src=s.art;$('publicArt').replaceChildren(img)
 }


 $('availability').textContent='Verso Hub • '+(s.dl?'Download liberado pelo artista.':'Somente reprodução.')
 $('sources').replaceChildren(button('Letra completa',()=>readSong()),button('Ver fila',()=>location.hash='fila'))
 if(s.dl)$('sources').append(button('↓ Baixar MP3',()=>saveMP3(s)))
}
const radio=$('radio')
let station=[],streaming=false
async function openPublic(s,list,stay=false){
 if(!official(s))return choose(s)
 if(list)station=list.filter(official)
 if(!station.some(t=>t.aud===s.aud))station=[s]
 let id=++publicVersion
 audio.pause();publicSong=s;times=false;streaming=true
 if(!stay){location.hash='ouvir';window.scrollTo(0,0)}
 rememberSong(s);loadOfficial(s)
 $('lyricsPanel').hidden=true;publicLines=[]
 radio.src='https://api.audius.co/v1/tracks/'+s.aud+'/stream?app_name=VersoHub'
 repaint();drawStation()
 radio.play().catch(e=>{if(id===publicVersion&&e.name!=='AbortError')notify('Não foi possível iniciar. Tente novamente ou escolha outra faixa.')})
 if(!db){renderLyrics();return}
 try{
  const r=await db.from('lyrics').select('lrc').eq('song_key',songKey(s)).maybeSingle()
  if(id!==publicVersion)return
  if(r.error)throw r.error
  publicLines=parse(r.data?.lrc||'');renderLyrics()
 }catch{if(id===publicVersion)$('publicText').textContent='A biblioteca de letras não respondeu. O player continua disponível.'}
}
on('returnSongs',()=>location.hash='catalogo')
on('showTime',()=>{times=!times;renderLyrics()})

on('toEditor',()=>choose(publicSong))
on('goListen',()=>openPublic(editorSong))
let editorSong=null
function closeRadio(){
 if(!streaming)return
 streaming=false;publicVersion++;radio.pause();radio.removeAttribute('src');radio.load()
 $('station').hidden=true;repaint()
}
audio.addEventListener('play',closeRadio)
addEventListener('hashchange',()=>{if(location.hash==='#ouvir'&&!publicSong)location.hash='catalogo'})
function offerPublication(){if(session&&info().artist&&info().title)$('status').append(button('Compartilhar com todos',()=>post()))}
async function post(){
 if(!session)return account()
 let s=info(),song_key=songKey(s),lrc=$('lrc').value
 if(song_key.startsWith('|')||song_key.endsWith('|')||!parse(lrc).some(x=>x[1]))throw Error('Preencha título, artista e letra sincronizada.')
 if(!confirm('Publicar a letra e o estilo de '+s.title+' para todos? O áudio fica no dispositivo. Confirme que tem permissão para compartilhar a letra.'))return
 let r=await db.from('lyrics').insert({...s,song_key,lrc,look:getLook()})
 if(r.error)throw Error(r.error.code==='23505'?'Já existe uma letra para essa música. Use Buscar letra compartilhada.':r.error.message)
 notify('Letra publicada para todos.');await fetchSongs()
}
on('postLyric',post)
function account(){
 if(!db)return dialog('Contas em preparação','Servidor indisponível. Você pode criar um estilo, salvar packs e ouvir com amigos sem conta.')
 let field=(type,placeholder,autocomplete)=>Object.assign(document.createElement('input'),{type,placeholder,autocomplete,required:true})
 let name=field('text','Nome de usuário','username'),email=field('email','Seu e-mail','email'),password=field('password','Senha','current-password'),out=document.createElement('output')
 function action(label,fn){let b=button(label,async()=>{b.disabled=true;out.textContent='Aguarde…';try{let r=await fn();if(r?.error)throw r.error;out.textContent='';if(r?.data?.session&&$('commands').contains(b))$('modal').close()}catch(e){out.textContent=authError(e)}finally{b.disabled=false}});return b}
 function view(create){
 password.placeholder=create?'Senha • mínimo de 12 caracteres':'Senha';password.autocomplete=create?'new-password':'current-password'
 dialog(create?'Criar conta':'Entrar no Verso',create?'Nome de exibição de 3 a 28 letras, números ou _. Use uma senha exclusiva de pelo menos 12 caracteres.':'Use seu e-mail e senha.',[...(create?[name]:[]),email,password,action(create?'Cadastrar':'Entrar',async()=>{
 if(create&&password.value.length<12){out.textContent='Use pelo menos 12 caracteres.';throw {code:'weak_password'}};if(!email.checkValidity()||password.value.length<(create?12:1))throw Error('Verifique o e-mail e a senha.')
 let creds={email:email.value.trim(),password:password.value}
 if(!create){
 let result=await db.auth.signInWithPassword(creds)
 if(result.error?.code==='email_not_confirmed'&&$('commands').contains(password)){
  password.value='';emailCode(creds.email,false);return
 }
 return result
}
 let username=name.value.trim();if(!/^[a-zA-Z0-9_]{3,28}$/.test(username))throw Error('Confira o nome de usuário.')
 let r=await db.auth.signUp({...creds,options:{data:{username}}});if(r.data?.session)notify('Conta criada. Você já pode publicar.');if(!r.error&&!r.data.session&&$('commands').contains(password)){password.value='';emailCode(creds.email);return};return r
 }),button('Criar perfil sem e-mail',localProfileDialog),button(create?'Já tenho conta':'Criar conta',()=>view(!create)),...(cfg.google?[button('Google',()=>{$('modal').close();login()})]:[]),out])
 }
 view(false)
}
on('login',()=>session||localStorage.versoNickname?location.hash='ajustes':account())
function local(method,...args){
 return new Promise((resolve,reject)=>{
 let open=indexedDB.open('verso-library',1)
 open.onupgradeneeded=()=>open.result.createObjectStore('packs',{keyPath:'name'})
 open.onerror=()=>reject(open.error)
 open.onsuccess=()=>{let d=open.result,t=d.transaction('packs',method==='getAll'||method==='get'?'readonly':'readwrite'),r=t.objectStore('packs')[method](...args)
 t.oncomplete=()=>{d.close();resolve(r.result)};t.onabort=()=>{d.close();reject(t.error)}}
 })
}
async function saved(){
 let packs=await local('getAll'),h=$('saved');h.textContent=packs.length?'':'Nenhum pack salvo neste navegador.'
 for(let p of packs)row(h,p.name+' • '+p.items.length+' faixas • '+(p.items.reduce((a,s)=>a+s.audio.size,0)/1048576).toFixed(1)+' MB',[button('Ver faixas',()=>inspectPack(p.name,p.items)),button('+ Playlist',()=>addList(p.items)),button('Abrir',()=>{if(items.length&&!confirm('Substituir a montagem atual?'))return;items=p.items.slice();editing=-1;$('packname').value=p.name;render()}),button('Combinar',()=>{let merged=[...items];for(let s of p.items)if(!merged.some(x=>x.name===s.name&&x.audio.size===s.audio.size))merged.push(s);if(merged.length>100)throw Error('Máximo de 100 faixas.');items=merged;render()}),button('Excluir',async()=>{if(confirm('Excluir a coleção salva '+p.name+'?')){await local('delete',p.name);await saved()}})])
}
on('keep',async()=>{if(!items.length)throw Error('Adicione faixas primeiro.');let name=packName();if(await local('get',name)&&!confirm('Atualizar o pack '+name+'?'))return;await local('put',{name,items});await saved();notify('Pack salvo neste dispositivo.')})
on('newpack',()=>{if(items.length&&!confirm('Limpar a montagem? Guarde o pack antes para não perder alterações.'))return;items=[];editing=-1;$('packname').value='';render()})
saved().catch(()=>{$('saved').textContent='Armazenamento local indisponível. Use o ZIP.'})
catalog();fetchSongs().catch(e=>notify(e.message))
let chatPeer=null,hosting=false;let party,mediaSource,bus,tick,guest,guests=new Set(),invited=new URLSearchParams(location.search).get('sala')
if(!/^[a-f0-9-]{36}$/.test(invited))invited=null
function stateRoom(t){$('room').textContent=t}
function resetRoom(message='Sala encerrada.'){
 chatPeer=null;hosting=false;$('messages').replaceChildren();let old=party;party=null;clearInterval(tick);guests.clear();old?.destroy();guest?.pause();guest=null;$('stream').replaceChildren();$('live').textContent='♪'
 $('invite').hidden=$('copy').hidden=$('leave').hidden=true;$('host').hidden=false;$('join').hidden=!invited;stateRoom(message)
}
function startRoom(host){
 if(host&&!audio.src)throw Error('Escolha uma música ou prévia no início antes de criar a sala.')
 if(host&&!(window.RTCPeerConnection&&window.Peer))throw Error('Use um navegador compatível com WebRTC.')
 if(host&& !confirm('Transmitir o áudio e as letras do player para quem tiver o link até sair da sala?'))return
 if(host){
 ctx??=new AudioContext();ctx.resume();if(audio.sinkId&&ctx.setSinkId)ctx.setSinkId(audio.sinkId).catch(()=>notify('Confira a saída de som do sistema.'))
 if(!mediaSource){mediaSource=ctx.createMediaElementSource(audio);bus=ctx.createMediaStreamDestination();mediaSource.connect(bus);mediaSource.connect(ctx.destination)}
 audio.play().catch(()=>notify('Use o botão de reprodução.'))
 }else audio.pause()
 hosting=host;let id=crypto.randomUUID(),p=party=new Peer(id,{secure:true,config:{iceServers:[{urls:'stun:stun.l.google.com:19302'}]}})
 $('host').hidden=$('join').hidden=true;$('leave').hidden=false;stateRoom('Conectando…')
 let fail=()=>{if(party===p)resetRoom('Não foi possível conectar. Confira a rede e o convite.')}
 let timer=setTimeout(fail,24000);p.on('error',e=>{if(!host||!p.open)fail();else stateRoom('Um participante não conseguiu se conectar.')})
 p.on('open',()=>{
 if(host){
 clearTimeout(timer);$('invite').value=location.origin+location.pathname+'?sala='+id+'#amigos';$('invite').hidden=$('copy').hidden=false
 tick=setInterval(()=>{let line=$('caption').textContent.slice(0,400);$('live').textContent=line;stateRoom('Transmitindo • '+guests.size+' ouvindo • '+$('now').textContent);for(let c of guests)if(c.open)c.send({line,title:$('now').textContent})},250)
 }else{
 let c=chatPeer=p.connect(invited,{reliable:true});c.on('close',()=>{if(party===p)resetRoom()});c.on('error',fail)
 c.on('data',d=>{if(party!==p)return;if(d?.type==='chat')return receiveChat(c,d,false);if(typeof d?.line==='string'&&typeof d.title==='string'){$('live').textContent=d.line.slice(0,400);stateRoom('Ao vivo • '+d.title.slice(0,120))}})
 }
 })
 p.on('connection',c=>{
 if(!host||guests.size>=6)return c.close()
 c.on('open',()=>{if(guests.size>=6)return c.close();guests.add(c);c.on('data',d=>{if(party===p&&guests.has(c)&&d?.type==='chat')receiveChat(c,d,true)});let call=p.call(c.peer,bus.stream);c.on('close',()=>{guests.delete(c);call?.close()})})
 })
 p.on('call',call=>{
 if(host||call.peer!==invited)return call.close()
 call.on('stream',stream=>{clearTimeout(timer);guest=new Audio();guest.controls=true;guest.srcObject=stream;$('stream').replaceChildren(guest);guest.play().catch(()=>notify('Aperte play na sala para ouvir.'))});call.answer()
 })
}
$('join').hidden=!invited;on('host',()=>startRoom(true));on('join',()=>startRoom(false));on('leave',()=>resetRoom());on('copy',async()=>{await navigator.clipboard.writeText($('invite').value);notify('Convite copiado.')})
addEventListener('pagehide',()=>{if(party)resetRoom()})

let pendingFactor=null,checkingSession=0,lastPrompt='',loginShown=false
function authError(e){
 if(e?.status===429)return 'Muitas tentativas. Aguarde cinco minutos e tente novamente.'
 if(e?.code==='weak_password')return 'Escolha uma senha mais forte, com ao menos 12 caracteres.'
 if(e?.code==='email_not_confirmed')return 'Confira o e-mail e confirme o cadastro.'
 if(e?.code==='invalid_credentials'||e?.code==='user_already_exists')return 'Confira os dados ou tente entrar com uma conta existente.'
 return 'Não foi possível concluir. Confira os dados e a conexão.'
}
function accountRoute(){
 if(location.hash!=='#conta'){loginShown=false;return}
 if(!loginShown&&!session&&!localStorage.versoNickname&&!$('modal').open){loginShown=true;account()}
}
addEventListener('hashchange',accountRoute)
async function securityState(s){
 const check=++checkingSession
 $('security').hidden=!s
 if(!s){pendingFactor=null;lastPrompt='';accountRoute();return}
 if(!db)return
 $('securityInfo').textContent='Verificando segurança…'
 $('factor').hidden=$('checkFactor').hidden=$('changePassword').hidden=true
 try{
 let {data,error}=await db.auth.mfa.getAuthenticatorAssuranceLevel()
 if(check!==checkingSession||session!==s)return
 if(error)throw error
 let enabled=data.nextLevel==='aal2',required=enabled&&data.currentLevel!=='aal2'
 $('securityInfo').textContent=required?'Conclua a verificação para publicar ou alterar dados.':enabled?'Verificação em duas etapas ativa.':'Adicione um aplicativo autenticador para proteger sua conta.'
 $('factor').hidden=enabled;$('changePassword').hidden=required;$('checkFactor').hidden=!required
 if(required){
  let r=await db.auth.mfa.listFactors();if(check!==checkingSession)return
  pendingFactor=r.data?.totp?.[0]?.id
  if(!pendingFactor)throw Error()
  if(lastPrompt!==s.user.id){lastPrompt=s.user.id;factorPrompt(pendingFactor)}
 }
 }catch{if(check===checkingSession)$('securityInfo').textContent='Falha ao verificar a segurança. Atualize a página.'}
}
function factorPrompt(id,qr){
 let code=Object.assign(document.createElement('input'),{placeholder:'Código de 6 dígitos',inputMode:'numeric',maxLength:6,autocomplete:'one-time-code'}),out=document.createElement('output'),fields=[]
 if(qr){let img=new Image();img.alt='QR do autenticador';img.src=qr;fields.push(img)}
 let confirmCode=button('Confirmar código',async()=>{
  if(!/^\d{6}$/.test(code.value)){out.textContent='Digite os seis números.';return}
  confirmCode.disabled=true
  try{
   let r=await db.auth.mfa.challengeAndVerify({factorId:id,code:code.value})
   if(r.error)throw r.error
   $('modal').close();notify('Verificação concluída.');await securityState(session)
  }catch(e){out.textContent=e.status===429?authError(e):'Código inválido ou expirado. Tente o código atual.'}
  finally{confirmCode.disabled=false;code.value=''}
 })
 dialog(qr?'Ativar verificação em duas etapas':'Verificação em duas etapas',qr?'Escaneie no seu autenticador. Guarde uma cópia segura do acesso ao autenticador. Sem ele você pode perder o acesso.':'Abra seu autenticador e digite o código atual do Verso.',[...fields,code,confirmCode,out])
 code.focus()
}
on('checkFactor',()=>factorPrompt(pendingFactor))
on('factor',async()=>{
 $('factor').disabled=true
 try{
  let r=await db.auth.mfa.listFactors();if(r.error)throw r.error
  for(let f of r.data.all)if(f.factor_type==='totp'&&f.status==='unverified')await db.auth.mfa.unenroll({factorId:f.id})
  let x=await db.auth.mfa.enroll({factorType:'totp',friendlyName:'Verso Hub',issuer:'Verso'})
  if(x.error)throw x.error
  factorPrompt(x.data.id,x.data.totp.qr_code)
 }finally{$('factor').disabled=false}
})
on('changePassword',()=>{
 let field=Object.assign(document.createElement('input'),{type:'password',placeholder:'Nova senha • mínimo 12 caracteres',autocomplete:'new-password'}),out=document.createElement('output')
 let current=Object.assign(document.createElement('input'),{type:'password',placeholder:'Senha atual',autocomplete:'current-password'})
 let apply=button('Salvar senha',async()=>{
  if(!current.value||field.value.length<12){out.textContent='Informe a senha atual e uma nova com ao menos 12 caracteres.';return}
  apply.disabled=true
  try{let r=await db.auth.updateUser({password:field.value,current_password:current.value});if(r.error)throw r.error;await db.auth.signOut({scope:'others'});$('modal').close();notify('Senha atualizada.')}catch(e){out.textContent=authError(e)}finally{apply.disabled=false}
 })
 dialog('Trocar senha','Escolha uma senha exclusiva para o Verso.',[current,field,apply,out])
})
$('modal').addEventListener('close',()=>{if(!$('modal').open)$('commands').replaceChildren()})
function emailCode(email,justSent=true){
 const token=Object.assign(document.createElement('input'),{inputMode:'numeric',maxLength:8,autocomplete:'one-time-code',placeholder:'Código de 8 dígitos'}),out=document.createElement('output')
 token.setAttribute('aria-label',token.placeholder)
 out.setAttribute('aria-live','polite')
 const remainingKey='versoNextResend'
 let until=Number(sessionStorage.getItem(remainingKey))||0,busy=false
 function controls(){
  if(!$('commands').contains(token))return
  const seconds=Math.max(0,Math.ceil((until-Date.now())/1000))
  resend.disabled=busy||seconds>0
  resend.textContent=seconds?'Reenviar em '+seconds+' s':'Reenviar código'
  verify.disabled=busy
 }
 function cooldown(seconds){
  until=Date.now()+1000*seconds
  sessionStorage.setItem(remainingKey,String(until))
  controls()
 }
 const verify=button('Confirmar',async()=>{
  if(busy)return
  if(!/^\d{8}$/.test(token.value)){out.textContent='Digite os 8 números do e-mail.';token.focus();return}
  busy=true;controls();out.textContent='Conferindo…'
  try{
   const r=await db.auth.verifyOtp({email,token:token.value,type:'email'})
   if(r.error)throw r.error
   if(!r.data?.session)throw Error()
   if($('commands').contains(token))$('modal').close()
   sessionStorage.removeItem(remainingKey);notify('E-mail confirmado. Você já entrou no Verso.')
  }catch(e){
   out.textContent=e.status===429?authError(e):'Código inválido ou expirado. Confira o e-mail mais recente ou solicite outro código.'
   token.value='';token.focus()
  }finally{busy=false;controls()}
 })
 const resend=button('Reenviar código',async()=>{
  if(busy||Date.now()<until)return
  busy=true;controls();out.textContent='Solicitando novo código…'
  try{
   const r=await db.auth.resend({email,type:'signup'})
   if(r.error)throw r.error
   cooldown(60);token.value='';token.focus();out.textContent='Confira o e-mail mais recente e a pasta de spam.'
  }catch(e){if(e.status===429)cooldown(300);out.textContent=authError(e)}
  finally{busy=false;controls()}
 })
 token.onkeydown=e=>{if(e.key==='Enter')verify.click()}
 dialog('Confirme seu e-mail','Use o código enviado para '+email+'. Ele vale por 10 minutos. Se fechar esta janela, entre com e-mail e senha para voltar aqui.',[token,verify,resend,button('Voltar ao login',account),out])
 if(justSent)cooldown(60)
 controls();token.focus()
 const timer=setInterval(()=>{if(!$('commands').contains(token)||!$('modal').open)clearInterval(timer);else controls()},500)
}
