WOLFTOBASS — INSTALLATION

1. Décompresse ce dossier.
2. Pour ajouter de la musique plus tard, place tes fichiers MP3 dans assets/music/.
3. Ouvre tracks.js et ajoute une entrée par morceau, par exemple :
   const TRACKS = [
     { title: "Mon morceau", artist: "Mon artiste", src: "assets/music/morceau.mp3" }
   ];

PUBLICATION GRATUITE AVEC GITHUB PAGES
1. Dans ton dépôt GitHub, clique sur "uploading an existing file".
2. Envoie le contenu de ce dossier (index.html, style.css, tracks.js, player.js et assets).
3. Clique sur "Commit changes".
4. Dans le dépôt, ouvre Settings > Pages.
5. Dans "Build and deployment", choisis "Deploy from a branch", branche "main", dossier "/ (root)", puis Save.
6. Attends la publication : GitHub affichera l'adresse de ton site dans Settings > Pages.

Les visiteurs pourront écouter les titres directement sur le site quand les fichiers audio auront été ajoutés.
