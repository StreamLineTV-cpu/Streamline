# Historique

Retrouvez les [téléchargements par appareil](README.md#téléchargements) et les [publications avec leurs dates et empreintes SHA-256](https://github.com/StreamLineTV-cpu/Streamline/releases).

## Windows 2.8.7

- **Audio en français.** Sur les films et séries multilingues, le lecteur privilégie la piste française lorsqu’elle est identifiée. Le menu Audio permet de changer de langue.
- **Compatibilité audio.** Sur les fichiers MKV et MP4 compatibles, le lecteur peut convertir localement une piste AC-3, E-AC-3 ou DTS non prise en charge en AAC stéréo, sans réencoder la vidéo.
- **Sous-titres intégrés.** Le menu Sous-titres propose les pistes de texte SRT, ASS/SSA, WebVTT et texte MP4 disponibles, y compris pendant l’adaptation audio. Les pistes au format image et les effets avancés ASS ne sont pas pris en charge.
- **Déplacements et pause.** Le changement de piste conserve la position et l’état de pause. Après plusieurs sauts rapides, le lecteur prend en compte la dernière position demandée.

[Windows x64](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/windows-v2.8.7)

## Android mobile et tablette 1.0.7 · Android TV et Google TV 1.2.7

- Le lecteur conserve les adresses HTTP ou HTTPS renvoyées pour le direct, les films et les épisodes. Les serveurs des listes HLS, des segments et des sous-titres peuvent être différents.
- Les liens temporaires de longueur variable sont pris en charge. Le lecteur signale plus clairement les expirations de lien (HTTP 410).

[Android mobile et tablette](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/android-mobile-v1.0.7) · [Android TV et Google TV](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/android-tv-v1.2.7)

## Téléphones et tablettes Android 1.0.6

- Le mode **Picture-in-Picture** permet de continuer un direct, un film ou un épisode dans une fenêtre flottante sur les appareils compatibles à partir d’Android 8. Le lecteur conserve la session, la position et les pistes sélectionnées.
- Démarrage du direct et zapping plus fiables, avec gestion des redirections autorisées et du renouvellement des liens vidéo expirés.
- Correction du son de certains directs HLS et du clignotement des affiches sur tablette.

[Publication Android mobile et tablette](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/android-mobile-v1.0.6) · [Installation](docs/installation.md#téléphones-et-tablettes-android)

## Windows 2.8.6, Android TV et Google TV 1.2.6, LG webOS 2.8.8

- Au démarrage du direct, le lecteur peut reprendre la chaîne après une erreur temporaire. Quand vous zappez, les anciennes demandes ne prennent plus la place de la chaîne sélectionnée.
- Le lecteur vérifie les redirections des flux et peut renouveler un lien temporaire expiré pour le direct, les films et les épisodes.
- Sur Windows, certains directs HLS et MPEG-TS avec une piste AC-3 ou E-AC-3 non prise en charge bénéficient d’une conversion audio locale en AAC. La vidéo reste inchangée.
- Sur Android TV et Google TV, le lecteur recherche la piste audio intégrée lorsque la liste des codecs HLS est incomplète.
- Sur LG webOS, l’aperçu attend que le service vidéo soit prêt avant d’ouvrir la chaîne.

[Windows x64](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/windows-v2.8.6) · [Android TV et Google TV](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/android-tv-v1.2.6) · [LG webOS](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/webos-v2.8.8)

## Android TV et Google TV 1.2.3

- Dans Séries, la liste des catégories masque aussi `|DE| PRIME 4K`. Les titres restent accessibles.
- Après une interruption du direct, StreamLine peut rouvrir la même chaîne lorsque des segments HLS expirent ou que le lecteur prend trop de retard. Les tentatives sont limitées et une chaîne qui fonctionne continue sans rechargement programmé.
- Si les coupures se répètent, vérifiez la connexion puis réessayez. La mise à jour est disponible dans **Paramètres → Mises à jour**.

[Publication TV](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/android-tv-v1.2.3) · [Installation](docs/installation.md#android-tv-et-google-tv)

## Android mobile 1.0.3, LG webOS 2.8.5 et Windows 2.8.3

- Dans Séries, la liste des catégories reconnaît aussi le libellé `|DE| PRIME 4K` et le masque. Les titres restent accessibles dans le catalogue complet et la recherche.
- Sur téléphone et tablette Android, StreamLine vérifie automatiquement les mises à jour. Pour lancer une recherche, ouvrez **Mon espace → Mises à jour**. Android vous demande de confirmer l’installation.
- Pour passer de la 1.0.2 à la 1.0.3, installez [l’APK mobile](README.md#téléchargements) sur la version officielle existante sans la désinstaller.

[Mobile et tablette](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/android-mobile-v1.0.3) · [LG webOS](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/webos-v2.8.5) · [Windows x64](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/windows-v2.8.3)

## Android mobile 1.0.2, Android TV et Google TV 1.2.2, LG webOS 2.8.4 et Windows 2.8.2

- Films et séries affichent les catégories à gauche et les affiches à droite. Sur un petit écran tactile, la liste peut se replier.
- Les ajouts récents apparaissent en premier lorsque le fournisseur donne les informations nécessaires. Les catégories qui indiquent une meilleure définition passent en tête de la liste du fournisseur.
- La catégorie « DE PRIME 4K » est masquée uniquement dans les séries. Ses titres restent accessibles dans le catalogue et la recherche.
- Sur LG, l’accueil attend la préparation des trois catalogues et des catégories. En cas d’échec, un message permet de réessayer.
- La [mise à jour intégrée](docs/installation.md#mises-à-jour) propose le téléchargement sur Android TV, Google TV et Windows. Sur LG, elle affiche les instructions d’installation. Sur mobile et tablette, le téléchargement reste manuel.

[Mobile et tablette](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/android-mobile-v1.0.2) · [Android TV et Google TV](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/android-tv-v1.2.2) · [LG webOS](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/webos-v2.8.4) · [Windows x64](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/windows-v2.8.2)

## Android TV et Google TV 1.2.1 · Installation manuelle

- Connexion avec le nom d’utilisateur et le mot de passe, sans adresse de serveur à saisir.
- Réutilisation du lecteur de l’aperçu en plein écran et reprise du direct après une interruption.
- Meilleure prise en compte de la pause et de la position de lecture après une mise en veille.
- Sélection des pistes audio et des sous-titres selon les pistes disponibles et les formats pris en charge.
- [Télécharger l’APK TV signé](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/android-tv-manual-v1.2.1) · [Installer la mise à jour](docs/installation.md#android-tv-et-google-tv). Conservez la 1.1.2 officielle pendant l’installation. L’application ne signalera pas cette version.

## LG webOS 2.8.1 · Installation manuelle

- L’écran de connexion demande uniquement le nom d’utilisateur et le mot de passe.
- Quand une chaîne est déjà ouverte dans l’aperçu, le lecteur peut la reprendre en plein écran sans recharger le flux.
- Après une erreur de lecture ou un blocage, vous pouvez relancer le flux sans fermer l’application.
- Pour les films et séries, la sélection des sous-titres dépend des pistes disponibles et des formats pris en charge par la TV.
- [Téléchargement de l’IPK et résultats des essais](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/webos-manual-v2.8.1) · [Guide d’installation](docs/installation.md#lg-webos). Cette version ne déclenche pas de notification sur le téléviseur.

## Téléphones et tablettes Android 1.0.1

- Un même APK pour téléphone et tablette, avec une interface tactile adaptée à la taille de l’écran.
- Connexion par identifiant et mot de passe avec sélection automatique du serveur.
- Direct, films et épisodes. Sur téléphone, le plein écran passe en paysage et le retour au lecteur intégré conserve la position.
- [Installation et mises à jour manuelles](docs/installation.md#téléphones-et-tablettes-android). La [publication mobile](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/android-mobile-v1.0.1) précise les limites de Google Cast et les essais restant à faire sur un récepteur physique.

## Android TV et Google TV 1.1.2 · Windows et LG webOS 2.7.2

- StreamLine lance l’épisode suivant après un décompte de 30 secondes. Vous pouvez démarrer la lecture immédiatement ou annuler.
- Le passage à la saison suivante est automatique si l’ordre des épisodes est connu. Chaque épisode conserve sa propre progression.
- L’option est activée par défaut et peut être désactivée pour chaque profil dans les paramètres.

## Android TV et Google TV 1.1.1 · Windows et LG webOS 2.7.1

- Dès deux caractères, la recherche propose jusqu’à cinq titres présents dans les films et séries de la bibliothèque. Majuscules, accents et recherches en plusieurs mots sont pris en charge.
- Sélection directe de la fiche avec les flèches et OK, avec Entrée ou au clic sur PC. La recherche complète reste accessible.
- Sur Android TV, le panneau distingue le téléchargement, la vérification du certificat et la confirmation de l’installation. Une annulation laisse la version en place.
- Sur Windows, le client vérifie aussi la signature RSA du fichier avant de lancer l’assistant. Une erreur de téléchargement ou de lancement permet une nouvelle tentative.
- Sur LG, la TV indique la marche à suivre pour installer l’IPK depuis un ordinateur.

## Windows 2.7.0

- Curseur, pourcentage, sourdine et mémorisation du volume en direct et en VOD.
- Recherche des mises à jour, vérification du fichier, installation différée.
- Préparation de la nouvelle application avant le remplacement de l’installation existante.

## LG webOS 2.7.0

- Vérification périodique signée et panneau accessible à la télécommande.
- Installation IPK guidée, avec affichage de l’empreinte du fichier.

## Android TV 1.1.0

- Vérification de l’APK, du nom de paquet, de la version et du certificat.
- Téléchargement progressif et ouverture de l’installateur système sur confirmation.
- Adaptation du manifeste pour les essais Fire TV. Validation Amazon en attente.

## Versions de départ

Windows 2.6.1 a amélioré la détection des flux HLS et MPEG-TS. LG 2.6.0 a intégré l’aperçu directement à la liste des chaînes. Android TV 1.0.0 a introduit l’application native Media3.
