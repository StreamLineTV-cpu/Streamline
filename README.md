<p align="center">
  <picture>
    <source media="(max-width: 700px)" srcset="assets/banner-mobile.svg">
    <img src="assets/banner.svg" width="100%" alt="StreamLine — Le direct, vos films et vos séries au même endroit. Windows, LG webOS, Android TV, Google TV, téléphones et tablettes Android.">
  </picture>
</p>

<p align="center">
  <a href="#téléchargements"><strong>Téléchargements</strong></a>
  · <a href="docs/installation.md">Installation</a>
  · <a href="#captures">Captures</a>
  · <a href="CHANGELOG.md">Nouveautés</a>
  · <a href="#assistance">Assistance</a>
</p>

**StreamLine** réunit le direct, le guide TV, les films et les séries de votre abonnement Xtream Codes. Reprenez un épisode là où vous l’avez laissé.

## Téléchargements

Sur Android, choisissez **APK mobile** pour l’écran tactile ou **APK TV** pour la télécommande.

| Guide par appareil | Télécharger |
| --- | --- |
| [Téléphone ou tablette Android](docs/installation.md#téléphones-et-tablettes-android) | **[APK mobile 1.0.7][mobile]** · [SHA‑256][mobile-sha] |
| [Android TV ou Google TV](docs/installation.md#android-tv-et-google-tv) | **[APK TV 1.2.7][tv]** · [SHA‑256][tv-sha] |
| [Windows 10 ou 11 x64](docs/installation.md#windows-10-et-11-x64) | **[EXE 2.8.7][win]** · [SHA‑256][win-sha] |
| [Téléviseur LG webOS](docs/installation.md#lg-webos) | **[IPK 2.8.8][lg]** · [SHA‑256][lg-sha] |

**Avant l’installation**, [vérifiez l’empreinte SHA-256 du fichier](docs/installation.md#contrôle-du-fichier). En cas de différence, ne l’installez pas.

**StreamLine est déjà installé sur Android TV, Google TV ou Windows ?** Ouvrez **Paramètres → Mises à jour** pour télécharger la nouvelle version depuis l’application, puis confirmez l’installation. Si vous avez déjà la version du tableau, vous êtes à jour.

Sur **LG webOS**, la TV vous avertit et affiche les instructions. Installez l’IPK depuis un ordinateur en mode développeur.

Sur **téléphone et tablette Android**, ouvrez **Mon espace → Mises à jour** à partir de la version 1.0.3. Pour une version officielle plus ancienne, installez l’APK 1.0.7 sans désinstaller StreamLine. [Vérifier si votre version reçoit les mises à jour](docs/installation.md#mises-à-jour).

L’installateur Windows n’a pas de certificat d’éditeur Authenticode. Gardez les protections du système activées. **Fire TV** est encore en cours d’évaluation.

[Guide d’installation et de mise à jour](docs/installation.md) · [Toutes les versions publiées](https://github.com/StreamLineTV-cpu/Streamline/releases)

## Première connexion

StreamLine est un lecteur IPTV fourni **sans abonnement, chaîne ni playlist**. Utilisez uniquement des sources auxquelles vous êtes autorisé à accéder.

- **Téléphone et tablette Android** — Saisissez votre identifiant et votre mot de passe. StreamLine sélectionne automatiquement le serveur.
- **LG webOS 2.8.8** — L’écran de connexion demande votre nom d’utilisateur et votre mot de passe.
- **Android TV et Google TV 1.2.7** — Saisissez votre nom d’utilisateur et votre mot de passe. L’écran ne demande pas d’adresse de serveur.
- **Windows** — Préparez aussi l’adresse du serveur fournie avec votre abonnement. Si l’application la demande, privilégiez l’adresse HTTPS de votre fournisseur.

Sur un appareil partagé, désactivez la mémorisation des identifiants. Vos favoris, votre historique et vos réglages restent sur l’appareil.

## Dans votre bibliothèque

- **Direct et guide TV** — Parcourez les catégories, retrouvez vos chaînes favorites et consultez les programmes disponibles.
- **Films et séries** — Reprenez un titre depuis **Continuer à regarder**. Vous pouvez l’en retirer sans effacer votre position de lecture.
- **Catégories sur Android, LG et Windows** — Choisissez une catégorie à gauche pour parcourir les affiches à droite. Les ajouts récents apparaissent en premier si le catalogue fournit les dates ou une catégorie dédiée.
- **Lecture tactile** — Sur téléphone, le plein écran passe en paysage. Revenez au lecteur intégré sans perdre votre position.
- **Recherche sur TV et PC** — Dès deux caractères, jusqu’à cinq films ou séries de votre catalogue apparaissent. La recherche complète reste accessible.
- **Épisode suivant sur TV et PC** — Un décompte de 30 secondes vous laisse le temps de continuer ou d’annuler. Si l’ordre des épisodes est connu, la lecture peut passer à la saison suivante.

Le guide, les pistes audio et les sous-titres dépendent du fournisseur, du flux et des formats pris en charge par l’appareil.

## Captures

[**Galerie par appareil**](docs/captures.md) · [Windows](docs/captures.md#windows) · [LG webOS](docs/captures.md#lg-webos) · [Android TV et Google TV](docs/captures.md#android-tv-et-google-tv) · [Téléphone et tablette](docs/captures.md#android-mobile-et-tablette)

### Films et séries par catégorie

Choisissez une catégorie à gauche et parcourez les affiches à droite. Pour voir les derniers titres de votre catalogue, ouvrez **Ajouts récents** lorsque cette rubrique est disponible.

[![Films sur LG webOS avec la catégorie Jeunesse sélectionnée dans la colonne de gauche et les affiches à droite](assets/webos.png)](assets/webos.png)

*LG webOS 2.8.5 · Films* — [Voir la fiche d’une série et ses épisodes](docs/captures.md#saisons-et-épisodes)

<p align="center">
  <a href="assets/windows.png"><img src="assets/windows.png" width="410" alt="Windows, accueil avec le film à la une et la sélection du moment"></a>
  <a href="assets/captures/windows-series.png"><img src="assets/captures/windows-series.png" width="410" alt="Windows, catégorie Séries 2026 et grille des affiches"></a>
</p>

*Windows 2.8.3 · Accueil et Séries* — [Voir aussi les films et le guide TV](docs/captures.md#films)

Les interfaces Windows et LG ont été ouvertes dans Chromium à partir des paquets officiels. Les titres et les chaînes dépendent de votre abonnement. Sélectionnez une image pour l’agrandir.

## Questions fréquentes

<details>
<summary><strong>Comment mettre StreamLine à jour sans perdre mes favoris ?</strong></summary>

Conservez le même profil et installez la nouvelle version par-dessus l’ancienne, sans effacer les données. Les favoris ne se synchronisent pas entre appareils.

- **Téléphone et tablette Android** — À partir de la version 1.0.3, ouvrez **Mon espace → Mises à jour** ou **Mises à jour** sur l’écran de connexion.
- **Android TV et Google TV** — Ouvrez **Paramètres → Mises à jour**, téléchargez la version 1.2.7 et confirmez son installation dans Android.
- **Windows** — Ouvrez **Paramètres → Mises à jour** et choisissez **Installer** après la vérification du fichier. Gardez votre compte Windows habituel.
- **LG webOS** — Suivez les instructions de la TV pour [récupérer l’IPK 2.8.8][lg] et l’installer depuis votre ordinateur.

Pour les anciennes versions, consultez les [seuils de mise à jour manuelle](docs/installation.md#mises-à-jour).

</details>

<details>
<summary><strong>Comment naviguer et contrôler l’épisode suivant sur TV ou PC ?</strong></summary>

Sur TV, utilisez les flèches de la télécommande. Sur PC, utilisez la souris ou le clavier. **Ctrl + K** ouvre la recherche et **Échap** ferme le panneau actif.

Pendant le décompte, **OK** ou **Entrée** lance la suite, **Retour** ou **Échap** annule. Pour désactiver cette fonction sur votre profil, ouvrez **Paramètres → Enchaînement automatique des épisodes**.

</details>

<details>
<summary><strong>Comment régler le son si l’aperçu est muet ?</strong></summary>

Ouvrez la chaîne en plein écran pour vérifier le son. Sur TV, réglez le volume avec la télécommande. Sur PC, vérifiez le curseur du lecteur et le bouton de sourdine. La disponibilité des pistes peut varier d’un appareil à l’autre.

</details>

## Assistance

[Signaler un problème sur GitHub](https://github.com/StreamLineTV-cpu/Streamline/issues/new/choose) en précisant le modèle de l’appareil, la version du système, celle de StreamLine et les étapes pour reproduire le problème.

**Les signalements sont publics.** Ne partagez aucun identifiant, mot de passe, lien de serveur ou de flux, jeton, fichier de playlist ou journal brut. Masquez les données personnelles sur vos captures. Pour une faille, suivez la [procédure de sécurité](SECURITY.md).

[Retour aux téléchargements](#téléchargements)

[mobile]: https://github.com/StreamLineTV-cpu/Streamline/releases/download/android-mobile-v1.0.7/StreamLine-Mobile-1.0.7.apk
[mobile-sha]: https://github.com/StreamLineTV-cpu/Streamline/releases/download/android-mobile-v1.0.7/StreamLine-Mobile-1.0.7.apk.sha256
[tv]: https://github.com/StreamLineTV-cpu/Streamline/releases/download/android-tv-v1.2.7/StreamLine-TV-1.2.7.apk
[tv-sha]: https://github.com/StreamLineTV-cpu/Streamline/releases/download/android-tv-v1.2.7/StreamLine-TV-1.2.7.apk.sha256
[win]: https://github.com/StreamLineTV-cpu/Streamline/releases/download/windows-v2.8.7/StreamLine-Setup-2.8.7-x64.exe
[win-sha]: https://github.com/StreamLineTV-cpu/Streamline/releases/download/windows-v2.8.7/StreamLine-Setup-2.8.7-x64.exe.sha256
[lg]: https://github.com/StreamLineTV-cpu/Streamline/releases/download/webos-v2.8.8/com.streamline.tv_2.8.8_all.ipk
[lg-sha]: https://github.com/StreamLineTV-cpu/Streamline/releases/download/webos-v2.8.8/com.streamline.tv_2.8.8_all.ipk.sha256
