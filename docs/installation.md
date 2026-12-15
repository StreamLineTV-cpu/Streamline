# Installer et mettre à jour StreamLine

Utilisez les fichiers de la [publication correspondant à votre appareil](https://github.com/StreamLineTV-cpu/Streamline/releases). N’installez rien en cas de différence d’empreinte. Une mise à jour conserve le même identifiant d’application. Ne désinstallez pas l’ancienne version.

## Contrôle du fichier

Dans PowerShell, utilisez le nom exact du fichier reçu puis comparez le résultat avec la ligne du fichier .sha256 joint.

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath ".\nom-du-fichier"
```

Sous Linux, dans le dossier contenant le paquet et son empreinte, utilisez `sha256sum -c nom-du-fichier.sha256`. Sous macOS, utilisez `shasum -a 256 nom-du-fichier`.

## Windows 10 et 11 x64

1. Fermez StreamLine et lancez le fichier EXE de votre publication depuis votre compte habituel.
2. Choisissez le raccourci Bureau si souhaité. L’application s’installe pour l’utilisateur courant.
3. Les nouvelles versions compatibles peuvent ensuite être téléchargées dans Paramètres → Mises à jour. Sélectionnez **Installer** après vérification. Si l’assistant est annulé, rouvrez la version installée.

La signature du manifeste ne remplace pas Authenticode. Les installateurs actuels n’ont pas de certificat d’éditeur Windows. Ne désactivez aucune protection Windows.

## LG webOS

L’IPK est destiné au mode développeur de webOS TV. Ce canal ne constitue pas une distribution LG Content Store. Conservez une session Developer Mode active et vérifiez sa durée auprès de LG. L’expiration du mode développeur peut entraîner la suppression des applications installées par ce biais.

1. Associez la TV à webOS Studio sur un ordinateur du même réseau.
2. Vérifiez le SHA-256 de l’IPK. Dans webOS Studio, utilisez **Install Application** sur le téléviseur sélectionné.
3. Rouvrez StreamLine. En cas de mise à jour, les instructions et l’empreinte sont affichées sur le téléviseur. L’installation reste à effectuer depuis l’ordinateur.

## Android TV et Google TV

L’APK de production cible Android TV à partir de l’API 23. Le certificat du fichier doit correspondre à celui de la version déjà installée. Une version debug a un identifiant séparé.

1. Transférez l’APK vérifié sur l’appareil et ouvrez-le avec son installateur système. Le système peut demander une autorisation pour cette source.
2. Confirmez l’installation avec la télécommande. Sur un appareil de développement déjà associé, `adb install -r nom-du-fichier.apk` conserve les données.
3. À partir de la version 1.1.0, ouvrez **Paramètres → Mises à jour** puis choisissez **Mettre à jour** ou **Télécharger la mise à jour**, puis **Installer**. Si Android le demande, autorisez StreamLine à installer des applications depuis cette source. Revenez dans l’application et sélectionnez de nouveau **Installer**. Confirmez la mise à jour dans la fenêtre Android. En cas de refus, l’ancienne application reste installée.

## Fire TV Stick

Compatibilité en évaluation. Fire OS 5 est sous le niveau minimal du paquet. Fire OS 6, 7 et 8 nécessitent chacun un essai du lanceur, du décodage et de l’installateur. Les appareils utilisant Vega OS ne peuvent pas exécuter cet APK Android. Aucun second APK n’est proposé. Sur un appareil Fire OS de test associé à ADB, la procédure de mise à niveau reste `adb install -r nom-du-fichier.apk`. Les menus et autorisations Amazon diffèrent de ceux de Google TV.

## Fréquence et confidentialité

StreamLine cherche une version stable environ cinq secondes après son ouverture, puis toutes les douze heures tant que l’application est active. **Plus tard** reporte de 24 heures le rappel de cette version. Vous pouvez vérifier manuellement dans **Paramètres → Mises à jour**. Un problème de réseau ne bloque pas la lecture. L’application interroge GitHub sans envoyer vos identifiants Xtream, vos recherches ou votre bibliothèque.

Les versions antérieures à Android TV 1.1.0, Windows 2.7.0 et LG 2.7.0 ont besoin d’une première installation manuelle. L’APK et l’EXE se téléchargent ensuite sur demande. Gardez le même profil. En cas d’interruption, relancez la recherche et le téléchargement. Sur LG, la TV affiche les instructions et le SHA-256. Seule la mise à jour d’une version distribuée par la boutique LG peut suivre le circuit de cette boutique.
