# AdSkip

Petite extension Chrome qui vire les pubs sur les sites que j'utilise tous les jours : YouTube, YouTube Music, Prime Video, SoundCloud et Twitch.

Pas de liste de filtres géante comme uBlock, juste un script par site qui repère la pub et la fait sauter.

## Comment ça marche

**YouTube / YouTube Music**
Dès qu'une pub démarre, le son est coupé, la vidéo passe en x16 et saute direct à la fin. Si un bouton "Ignorer" apparaît il est cliqué. Si la pub reste coincée, la vraie vidéo est relancée là où t'en étais. Les pubs dans le fil, les bannières et le bloc à droite de la vidéo sont masqués.

Bonus : la qualité se cale automatiquement sur ton écran (1440p sur un écran 2K, 2160p sur du 4K, etc).

**Prime Video**
Le script lit le compteur de la pub, coupe le son, accélère et avance du temps restant.

**SoundCloud**
Les pubs audio sont coupées et passées.

**Twitch**
Sur Twitch la pub est collée dans le live, donc impossible de la sauter. Pendant la pub, le son est coupé et l'image cachée, tout revient quand le stream reprend. Les bannières pub sont masquées.

## Installation

1. Télécharge le repo (bouton vert `Code` puis `Download ZIP`) et dézippe-le
2. Va sur `chrome://extensions`
3. Active le **Mode développeur** en haut à droite
4. Clique sur **Charger l'extension non empaquetée** et choisis le dossier

Ça marche aussi sur Edge, Brave, Opera et tous les navigateurs basés sur Chromium.

## Utilisation

Clique sur l'icône pour voir combien de pubs ont été zappées et pour couper ou réactiver l'extension.

## Limites

Les sites changent leur code régulièrement, donc un jour ou l'autre un truc va casser. Si une pub passe à travers, ouvre une issue avec un screen et le site concerné.
