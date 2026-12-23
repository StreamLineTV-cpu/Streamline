# Installer et mettre à jour StreamLine

[Téléchargements](../README.md#téléchargements) · [Android mobile](#téléphones-et-tablettes-android) · [Android TV et Google TV](#android-tv-et-google-tv) · [Windows](#windows-10-et-11-x64) · [LG webOS](#lg-webos) · [Mises à jour](#mises-à-jour)

Choisissez le fichier qui correspond à votre appareil dans le [tableau des téléchargements](../README.md#téléchargements). Pour une mise à jour, conservez la version déjà installée et utilisez le même profil. Ne supprimez pas les données de l’application.

## Contrôle du fichier

Le lien **SHA-256** à côté du téléchargement ouvre un petit fichier texte. La suite de 64 caractères qu’il contient identifie le fichier attendu. Vous la trouverez aussi dans les [notes de publication](https://github.com/StreamLineTV-cpu/Streamline/releases). Sur mobile, comparez l’empreinte de **l’APK**, distincte de celle du certificat.

1. Téléchargez le fichier sur votre ordinateur, même si vous comptez ensuite le transférer sur une TV ou un téléphone.
2. Ouvrez PowerShell ou le terminal dans le dossier du téléchargement. Utilisez la commande correspondant à votre système en remplaçant `nom-du-fichier` par le nom complet, extension comprise.
3. Comparez les 64 caractères du résultat avec l’empreinte publiée. Les majuscules et les minuscules sont équivalentes. **Si les valeurs diffèrent, n’installez pas le fichier.**

**Windows · PowerShell**

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath ".\nom-du-fichier"
```

**macOS · Terminal**

```sh
shasum -a 256 "nom-du-fichier"
```

**Linux · Terminal**

```sh
sha256sum "nom-du-fichier"
```

## Téléphones et tablettes Android

[Publication mobile 1.0.7](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/android-mobile-v1.0.7) · Android 6 ou supérieur.

1. Choisissez **APK mobile**, le même fichier pour téléphone et tablette. Le lien figure dans le texte de la publication, au-dessus des archives de code source.
2. Après vérification, ouvrez le fichier APK sur l’appareil. Si Android demande une autorisation, accordez-la uniquement à la source choisie pour l’installation. Vous pouvez la retirer ensuite.
3. Confirmez l’installation. Ouvrez StreamLine et saisissez votre identifiant et votre mot de passe. Le serveur est sélectionné automatiquement.

Si vous utilisiez la version de test, la version officielle s’installe séparément et demande une nouvelle connexion.

**Vous avez déjà la version officielle 1.0.2 ou une version antérieure ?** Installez la 1.0.7 par-dessus la version en place. Conservez l’application installée pour garder vos données.

**À partir de la version 1.0.3**, ouvrez **Mon espace → Mises à jour**, ou **Mises à jour** sur l’écran de connexion. StreamLine affiche la version installée et signale toute nouvelle version. Lancez le téléchargement. Après vérification du fichier, choisissez **Installer**. Si Android vous demande d’autoriser cette source, accordez l’autorisation à StreamLine, revenez dans l’application et confirmez l’installation.

**Image dans l’image** · Sur un appareil compatible sous Android 8 ou plus, lancez une vidéo sur le téléphone ou la tablette, puis touchez le bouton **Image dans l’image** ou revenez à l’accueil Android. Touchez la fenêtre puis le bouton d’agrandissement pour revenir au lecteur. Si la fenêtre ne s’ouvre pas, vérifiez l’autorisation **Image dans l’image** de StreamLine dans les paramètres Android.

## Android TV et Google TV

[Publication TV 1.2.7](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/android-tv-v1.2.7) · Android TV 6 ou supérieur (API 23).

**Depuis StreamLine 1.1.0 ou une version ultérieure**, ouvrez **Paramètres → Mises à jour**. Choisissez **Mettre à jour** ou **Télécharger la mise à jour**, puis **Installer**. Si Android demande une autorisation, accordez-la à StreamLine, revenez dans l’application et sélectionnez de nouveau **Installer**. Confirmez dans la fenêtre Android.

**Première installation ou mise à jour manuelle**

1. Téléchargez l’[APK TV 1.2.7](../README.md#téléchargements). Transférez le fichier vérifié sur l’appareil et ouvrez-le avec l’installateur Android.
2. Si Android le demande, autorisez l’installation pour cette source uniquement. Confirmez avec la télécommande.
3. Ouvrez StreamLine. Si l’écran de connexion apparaît, saisissez votre nom d’utilisateur et votre mot de passe.

Le certificat d’une mise à jour doit correspondre à celui de la version déjà installée. Une version de test possède un identifiant distinct. Si vous annulez, l’ancienne version reste installée.

<details>
<summary>Installation avancée avec ADB</summary>

Sur un appareil de développement déjà associé, `adb install -r nom-du-fichier.apk` met à jour une version compatible en conservant ses données.

</details>

## Windows 10 et 11 x64

[Publication Windows 2.8.6](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/windows-v2.8.6)

**Depuis StreamLine 2.7.0 ou une version ultérieure**, ouvrez **Paramètres → Mises à jour**. Lancez le téléchargement de la version 2.8.6 et choisissez **Installer** après vérification. Si vous annulez, rouvrez la version installée.

**Première installation ou mise à jour manuelle**

1. Téléchargez l’[EXE Windows x64](../README.md#téléchargements) et vérifiez son empreinte. Fermez StreamLine et ouvrez le fichier depuis votre compte habituel.
2. Suivez l’assistant et choisissez si vous souhaitez un raccourci sur le Bureau. L’application s’installe pour l’utilisateur courant.

Les installateurs actuels n’ont pas de certificat d’éditeur Authenticode. La signature du manifeste de mise à jour ne remplace pas ce certificat. **Ne désactivez aucune protection Windows.**

## LG webOS

[Publication LG 2.8.8](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/webos-v2.8.8) · Prévoyez un ordinateur sur le même réseau que la TV.

L’installation de l’**IPK** se fait en mode développeur, hors du LG Content Store. **Gardez la session Developer Mode active.** Vérifiez sa durée auprès de LG. Son expiration peut entraîner la suppression des applications installées de cette manière.

1. Associez la TV à webOS Studio sur votre ordinateur.
2. Sélectionnez le téléviseur, puis **Install Application** et choisissez le fichier IPK vérifié.
3. Rouvrez StreamLine et saisissez votre nom d’utilisateur et votre mot de passe si nécessaire.

À l’ouverture, attendez que le direct, les films, les séries et leurs catégories soient prêts. Si le chargement échoue, vérifiez votre connexion et choisissez **Réessayer**.

**Depuis StreamLine 2.7.0 ou une version ultérieure**, la TV vous signale la version 2.8.8 et affiche les instructions dans **Paramètres → Mises à jour**. L’installation de l’IPK nécessite toujours un ordinateur.

## Mises à jour

Si vous avez déjà installé la version indiquée pour votre appareil, vous êtes à jour. Pour vérifier manuellement la disponibilité d’une nouvelle version sur un appareil compatible, ouvrez **Mon espace → Mises à jour** sur mobile ou **Paramètres → Mises à jour** sur TV et PC.

| Plateforme | Version du canal intégré | Installation manuelle |
| --- | --- | --- |
| Windows x64 | [2.8.6](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/windows-v2.8.6) | [2.8.6](#windows-10-et-11-x64) |
| Android TV et Google TV | [1.2.7](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/android-tv-v1.2.7) | [1.2.7](#android-tv-et-google-tv) |
| LG webOS | [2.8.8](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/webos-v2.8.8) · Instructions sur la TV | [2.8.8](#lg-webos) |
| Téléphone et tablette Android | [1.0.7](https://github.com/StreamLineTV-cpu/Streamline/releases/tag/android-mobile-v1.0.7) | [1.0.7](#téléphones-et-tablettes-android) |

**Sur téléphone et tablette Android**, le mécanisme intégré est disponible à partir de la version 1.0.3. Pour une version antérieure, installez d’abord [l’APK mobile](../README.md#téléchargements) sans désinstaller StreamLine.

**Sur Android TV, Google TV, Windows et LG webOS**, le mécanisme intégré s’applique à partir des versions Android TV 1.1.0, Windows 2.7.0 et LG 2.7.0. Si vous utilisez une version antérieure, effectuez d’abord une mise à jour manuelle.

- StreamLine recherche une version stable environ cinq secondes après l’ouverture, puis toutes les douze heures tant que l’application est active.
- **Plus tard** reporte de 24 heures le rappel de cette version. Après une interruption, relancez la recherche et le téléchargement.
- Sur Android et Windows, le fichier se télécharge à votre demande. Sur LG, la TV affiche les instructions pour les versions annoncées sur le canal signé.

Les quatre canaux utilisent des manifestes signés. La vérification sur GitHub n’envoie ni vos identifiants Xtream, ni vos recherches, ni votre bibliothèque. Aucune mise à jour ne nécessite votre mot de passe IPTV.

### Vérifications effectuées

Les APK Android 1.0.7 et 1.2.7 utilisent les mêmes certificats que les versions officielles précédentes de chaque application. Les essais de lecture sur téléphone et tablette ont utilisé des flux locaux sur émulateur. Sur l’émulateur Android TV, un direct HLS passant par quatre redirections a dépassé le délai de démarrage. La lecture sur Google TV reste à vérifier.

La mise à jour Android TV de 1.2.3 vers 1.2.6 a été contrôlée sans désinstallation sur émulateur. L’installateur Windows 2.8.6 a été testé sous Wine. L’interface LG webOS 2.8.8 a été testée dans Chromium à partir de l’IPK extrait. Les essais utilisent un catalogue et des flux locaux. Ils ne valident ni la sortie audio physique, ni les chaînes d’un fournisseur, ni l’installation sur un téléviseur LG.

#### Versions précédentes

Les mises à jour Android mobile 1.0.2 vers 1.0.3 et TV 1.2.2 vers 1.2.3 ont été contrôlées sur émulateur. La navigation dans les catégories LG 2.8.5 et Windows 2.8.3 a été vérifiée sous Chromium avec un catalogue de test. Les essais sur les appareils physiques de ces versions restent à confirmer.

Sur Android TV 1.2.3, des essais sur émulateur avec un flux local ont vérifié la reprise de la même chaîne après deux expirations de segments espacées. Des pertes rapprochées peuvent toujours interrompre la lecture. Le comportement sur votre téléviseur dépend également du réseau, du flux et du décodeur.

Le projet a confirmé des essais sur matériel pour Windows 2.7.0, LG webOS 2.7.0 et Android TV / Google TV 1.1.0. Les publications Windows et LG 2.7.2 et Android TV 1.1.2 indiquent que les contrôles logiciels ont réussi et que les essais sur matériel de ces révisions restent à confirmer.

Pour Android TV et Google TV 1.2.1, les 34 tests automatisés ont réussi, dont 12 simulations Android. La mise à jour et la lecture sur un téléviseur physique restent à confirmer.

Pour LG webOS 2.8.1, les essais de lecture ont été réalisés sous Chromium avec des flux de test. La validation sur téléviseur LG reste à confirmer.

## Fire TV Stick

La compatibilité reste en évaluation. Aucune version Fire TV validée n’est proposée.

<details>
<summary>État des essais Fire TV</summary>

Fire OS 5 est sous le niveau minimal du paquet. Fire OS 6, 7 et 8 nécessitent chacun un essai du lanceur, du décodage et de l’installateur. Les appareils utilisant Vega OS ne peuvent pas exécuter cet APK Android. Les menus et autorisations Amazon diffèrent de ceux de Google TV.

</details>

[Retour aux téléchargements](../README.md#téléchargements) · [Obtenir de l’aide](../README.md#assistance)
