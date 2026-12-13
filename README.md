# AdSkip

![pubs zappées](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fabacus.jasoncameron.dev%2Fget%2Fkayuro-adskip%2Fads&query=%24.value&label=pubs%20zapp%C3%A9es&color=111111&style=for-the-badge)

Petite extension Chrome qui vire les pubs sur les sites que j'utilise tous les jours : YouTube, YouTube Music, Prime Video, Netflix, Disney+, Crunchyroll, SoundCloud, Twitch et Kick.

Pas de liste de filtres géante comme uBlock, juste un script par site qui repère la pub et la fait sauter.

## Comment ça marche

### YouTube / YouTube Music

Les pubs sont retirées directement de ce que YouTube envoie au lecteur, avant même d'être chargées. Pas de coupure, pas d'écran noir, la vidéo démarre direct. Si une pub arrive quand même à passer, elle est coupée, accélérée et le bouton "Ignorer" est cliqué dès qu'il apparaît. Les pubs dans le fil, les bannières et le bloc à droite de la vidéo sont masqués.

### Prime Video

Le script lit le compteur de la pub, coupe le son, accélère et avance du temps restant.

### Netflix

Pour les abonnements avec pub. Netflix plante si on avance dans une pub, donc elle est juste coupée et passée en x16 jusqu'à la fin.

### Disney+

Pour l'abonnement avec pub. Comme sur Netflix, la pub est coupée et passée en x16.

### Crunchyroll

Les pubs de la version gratuite sont coupées, accélérées et avancées jusqu'à la fin quand le lecteur le permet.

### SoundCloud

Les pubs audio sont coupées et passées.

### Twitch

Sur Twitch la pub est collée dans le live, donc impossible de la sauter. Pendant la pub, le son est coupé et l'image cachée, tout revient quand le stream reprend. Les bannières pub sont masquées.

### Kick

Les pubs de début de stream sont coupées et passées. Si la pub est intégrée au live, le son est coupé et l'image cachée jusqu'au retour du stream.

## Installation

1. Télécharge le repo (bouton vert `Code` puis `Download ZIP`) et dézippe-le
2. Va sur `chrome://extensions`
3. Active le **Mode développeur** en haut à droite
4. Clique sur **Charger l'extension non empaquetée** et choisis le dossier

Ça marche aussi sur Edge, Brave, Opera et tous les navigateurs basés sur Chromium.

## Utilisation

Clique sur l'icône pour voir combien de pubs ont été zappées et pour couper ou réactiver l'extension.

## Statistiques

Le compteur en haut de la page, c'est le total de pubs zappées par tout le monde qui utilise AdSkip, mis à jour en direct.

À chaque pub zappée, l'extension envoie un simple +1 au compteur public [Abacus](https://abacus.jasoncameron.dev). Rien d'autre ne part : pas d'identifiant, pas d'historique, pas l'adresse de la vidéo.

## Limites

Les sites changent leur code régulièrement, donc un jour ou l'autre un truc va casser. Si une pub passe à travers, ouvre une issue avec un screen et le site concerné.
