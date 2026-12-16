<p align="center"><img src="assets/banner.svg" alt="StreamLine — Le direct, vos films et vos séries au même endroit." width="100%"></p>

<p align="center"><a href="#téléchargements">Téléchargements</a> · <a href="docs/installation.md">Installation</a> · <a href="#en-images">Captures</a> · <a href="CHANGELOG.md">Versions</a> · <a href="#assistance">Assistance</a></p>

StreamLine réunit les chaînes, le guide des programmes et la vidéo à la demande de votre abonnement Xtream Codes. Parcourez les chaînes avec un aperçu muet, ouvrez le direct en plein écran ou reprenez un épisode là où vous l’avez laissé.

Les favoris, l’historique et les réglages restent sur votre appareil. Vous pouvez retirer un titre de **Continuer à regarder** en conservant sa position de lecture. Les pistes audio, les sous-titres et le guide dépendent du fournisseur et de l’appareil.

## Téléchargements

Retrouvez les [versions publiées](https://github.com/StreamLineTV-cpu/Streamline/releases), avec leurs notes et les empreintes SHA-256 des installateurs. Les canaux de mise à jour Windows, LG webOS et Android TV disposent de manifestes signés.

| Appareil | Téléchargement | Mise à jour |
|---|---|---|
| Téléphones et tablettes Android | [APK 1.0.1](https://raw.githubusercontent.com/StreamLineTV-cpu/Streamline/refs/tags/android-mobile-v1.0.1/StreamLine-Mobile-1.0.1.apk) · [SHA-256](https://raw.githubusercontent.com/StreamLineTV-cpu/Streamline/refs/tags/android-mobile-v1.0.1/StreamLine-Mobile-1.0.1.apk.sha256) | [Téléchargement manuel](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/android-mobile-v1.0.1) |
| Android TV et Google TV | [APK 1.1.2](https://github.com/StreamLineTV-cpu/Streamline/releases/download/android-tv-v1.1.2/StreamLine-TV-1.1.2.apk) | Téléchargement dans StreamLine, confirmation dans Android |
| Windows 10 et 11 x64 | [EXE 2.7.2](https://github.com/StreamLineTV-cpu/Streamline/releases/download/windows-v2.7.2/StreamLine-Setup-2.7.2-x64.exe) | Téléchargement dans StreamLine, puis assistant Windows |
| LG webOS | [IPK 2.7.2](https://github.com/StreamLineTV-cpu/Streamline/releases/download/webos-v2.7.2/com.streamline.tv_2.7.2_all.ipk) | Alerte sur le téléviseur, installation depuis un ordinateur |
| Fire TV Stick | En évaluation | Canal fermé en attendant les essais sur appareil |

Le propriétaire du projet confirme avoir testé Windows 2.7.0, LG webOS 2.7.0 et Android TV / Google TV 1.1.0 sur matériel. Les nouvelles révisions ont passé les contrôles logiciels. Leur validation sur matériel reste à confirmer.

Le téléchargement de StreamLine ne fournit ni abonnement, ni chaîne, ni playlist. Utilisez uniquement des sources dont vous détenez les droits d’accès.

## En images

| Windows · Connexion | LG webOS · Catégories |
|:----:|:----:|
| ![Écran de connexion Windows](assets/windows.png) | ![Sélecteur de catégories LG](assets/webos.png) |

<p align="center"><img src="assets/android-tv.png" alt="Aperçu d’une chaîne de test sur Android TV" width="84%"></p>

Captures réelles des interfaces Windows 2.6.1, LG 2.6.0 en navigateur et Android TV 1.0.0 sur émulateur. Les images du catalogue et les chaînes de contrôle illustrent les essais. Aucun contenu n’est fourni avec le lecteur.

## Premiers pas

1. Consultez le [guide d’installation](docs/installation.md) et vérifiez l’empreinte du paquet.
2. Sur téléphone ou tablette Android, saisissez votre identifiant et votre mot de passe. StreamLine sélectionne le serveur automatiquement. Sur les autres appareils, indiquez aussi le serveur si demandé et préférez une adresse HTTPS. Sur un appareil partagé, désactivez la mémorisation.
3. Sur TV, utilisez les flèches, OK et Retour. Sur PC, utilisez la souris ou le clavier. Ctrl + K ouvre la recherche et Échap ferme le panneau actif.

## Trouver un titre

Saisissez au moins deux caractères. Jusqu’à cinq films ou séries de votre catalogue apparaissent avec leur affiche si disponible. Choisissez un titre avec ↓ puis OK ou Entrée, ou cliquez sur sa ligne. Vous pouvez aussi lancer la recherche complète. Les suggestions sont calculées sur l’appareil.

## Passer à l’épisode suivant

À la fin d’un épisode, StreamLine propose le suivant pendant 30 secondes, y compris au changement de saison. Appuyez sur **OK** ou **Entrée** pour le lancer immédiatement, ou sur **Retour** ou **Échap** pour annuler. Sans intervention, la lecture démarre à la fin du décompte. Chaque profil peut désactiver cette fonction dans **Paramètres → Enchaînement automatique des épisodes**.

## Questions fréquentes

**Comment obtenir une mise à jour ?**
Sur téléphone et tablette Android, téléchargez le dernier APK mobile depuis le tableau ci-dessus et installez-le par-dessus la version officielle. Sur les appareils qui proposent une mise à jour intégrée, ouvrez **Paramètres → Mises à jour**. La vérification est également automatique. Sélectionnez **Plus tard** pour reporter la notification. Les anciens clients antérieurs à ce mécanisme nécessitent une première installation manuelle.

**Comment régler le son ?**
Sur PC, utilisez le curseur du lecteur ou son bouton muet. Sur téléviseur, utilisez la télécommande. L’aperçu du direct reste muet jusqu’à l’ouverture du lecteur.

**Pourquoi une piste ou un programme manque-t-il ?**
Les données de guide et les pistes varient selon le flux. Le décodeur doit prendre en charge le format. Un flux disponible sur PC peut avoir un comportement différent sur une TV.

**Mes favoris seront-ils conservés ?**
Installez la nouvelle version par-dessus l’ancienne, avec le même compte système. Évitez de supprimer les données de l’application. Les favoris ne sont pas synchronisés entre appareils.

## Assistance

[Signaler un problème](https://github.com/StreamLineTV-cpu/Streamline/issues/new/choose) en indiquant le modèle, le système, la version de StreamLine et les étapes pour reproduire le défaut. **Ne joignez ni identifiants, ni URL de serveur ou de flux, ni fichier de playlist.** Pour une faille, consultez la [politique de sécurité](SECURITY.md).
