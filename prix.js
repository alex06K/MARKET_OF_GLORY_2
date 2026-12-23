// Écrivez le prix en FCFA après les deux-points, sans espace. Exemple : 1: 15000,
// Laissez 0 pour afficher « Prix sur demande ».
const PRIX = {
  1: 9500, // Mode : Chemise noire élégante
  2: 12000, // Mode : Ensemble chemise et pantalon gris
  3: 5000, // Mode : T-shirt bleu imprimé
  4: 0, // Mode : T-shirt noir classique
  5: 0, // Mode : Chemise noire premium
  6: 0, // Mode : T-shirt bleu ciel graphique
  7: 0, // Mode : Pantalon gris moderne
  8: 0, // Mode : Ensemble noir habillé
  9: 0, // Mode : Chemise bleu clair
  10: 0, // Mode : Chemise mauve
  11: 0, // Mode : Chemise à carreaux
  12: 0, // Mode : Veste rouge casual
  13: 0, // Montres : Montre Casio noire en coffret
  14: 0, // Montres : Montre Casio noire cadran classique
  15: 0, // Montres : Montre Casio dorée en coffret
  16: 0, // Montres : Montre Casio bleue en coffret
  17: 0, // Parfums & Beauté : Parfum en coffret découverte
  18: 0, // Parfums & Beauté : Parfum et accessoire de beauté
  19: 0, // Parfums & Beauté : Coffret soins visage rose
  20: 0, // Parfums & Beauté : Sélection parfums et cosmétiques
  21: 0, // Parfums & Beauté : Parfum premium en coffret
  22: 0, // Parfums & Beauté : Parfum ambré
  23: 0, // Parfums & Beauté : Parfum élégant flacon doré
  24: 0, // Parfums & Beauté : Eau de parfum rose
  25: 0, // Parfums & Beauté : Coffret parfum et soins
  26: 0, // Parfums & Beauté : Parfum en étui jaune
  27: 0, // Parfums & Beauté : Coffret parfums assortis
  28: 0, // Montres : Montre Casio noire classique
  29: 0, // Montres : Montre Casio sport noire
  30: 0, // Montres : Montre Casio noire cadran argent
  31: 0, // Montres : Montre Casio noire cadran doré
  32: 0, // Montres : Montre Casio noire cadran blanc
  33: 0, // Montres : Montre Casio noire cadran argenté
  34: 0, // Montres : Montre Casio couleur or
  35: 0, // Montres : Montre Casio couleur or cadran noir
  36: 0, // Montres : Montre Casio couleur or
  37: 0, // Montres : Montre Casio argentée
  38: 0, // Montres : Montre Casio bleue
  39: 0, // Montres : Montre Casio argentée élégante
  40: 0, // Mode : Ensemble jogging gris clair
  41: 0, // Mode : Pantalon jogging gris
  42: 0, // Mode : Pantalon jogging gris chiné
  43: 0, // Mode : Ensemble casual gris
  44: 0, // Sacs : Sac à dos orange
  45: 0, // Sacs : Sac à dos vert
  46: 0, // Sacs : Sac à dos urbain
  47: 0, // Sacs : Sac à dos rouge
  48: 0, // Chaussures : Sneakers blanches
  49: 0, // Chaussures : Sneakers bleu pastel
  50: 0, // Chaussures : Baskets noires sport
  51: 0, // Chaussures : Chaussures noires élégantes
  52: 0, // Chaussures : Sneakers blanches modernes
  53: 0, // Chaussures : Sneakers blanches minimalistes
  54: 0, // Chaussures : Bracelets dorés
  55: 0, // Chaussures : Sneakers noires montantes
  56: 0, // Chaussures : Sandales noires
  57: 0, // Chaussures : Sneakers sport noir et blanc
  58: 0, // Montres : Montre noire minimaliste
  59: 0, // Montres : Montre noire cadran rond
  60: 0, // Mode : Pull motif géométrique
  61: 0, // Parfums & Beauté : Coffret beauté rose
  62: 0, // Mode : Chaussures sport bleu marine
  63: 0, // Mode : Téléphone smartphone bleu
  64: 0, // Mode : Téléphone smartphone bleu clair
  65: 0, // Mode : Smartphone bleu
  66: 0, // Mode : Smartphone bleu nuit
  67: 0, // Mode : Sneakers sport rouges
  68: 0, // Mode : Sneakers multicolores
  69: 0, // Mode : T-shirt noir et pantalon
  70: 0, // Mode : Sneakers noir et blanc
  71: 0, // Mode : Mocassins marron
  72: 0, // Mode : Ensemble blanc
  73: 0, // Chaussures : Mocassins noirs
  74: 0, // Chaussures : Chaussures habillées bleu marine
  75: 0, // Chaussures : Mocassins noirs classiques
  76: 0, // Téléphones : Smartphone en main
  77: 0, // Téléphones : Smartphone et accessoires
  78: 340000, // Téléphones : Smartphone en boutique
  79: 189000, // Téléphones : Smartphone bleu en main
  80: 280000, // Téléphones : Smartphone rose
  81: 350000, // Téléphones : Smartphone gris
  82: 0, // Mode : T-shirt graphique blanc — modèle 01
  83: 0, // Mode : T-shirt graphique noir — modèle 02
  84: 0, // Mode : T-shirt graphique blanc — modèle 03
  85: 0, // Mode : T-shirt graphique noir — modèle 04
  86: 0, // Mode : T-shirt graphique blanc — modèle 05
  87: 0, // Mode : T-shirt graphique noir — modèle 06
  88: 0, // Mode : T-shirt graphique blanc — modèle 07
  89: 0, // Mode : T-shirt graphique noir — modèle 08
  90: 0, // Mode : T-shirt graphique blanc — modèle 09
  91: 0, // Mode : T-shirt graphique noir — modèle 10
  92: 0, // Mode : T-shirt graphique blanc — modèle 11
  93: 0, // Mode : T-shirt graphique noir — modèle 12
  94: 0, // Mode : T-shirt graphique blanc — modèle 13
  95: 0, // Mode : T-shirt graphique noir — modèle 14
  96: 0, // Mode : T-shirt graphique blanc — modèle 15
  97: 0, // Mode : T-shirt graphique noir — modèle 16
  98: 0, // Mode : T-shirt graphique blanc — modèle 17
  99: 0, // Mode : T-shirt graphique noir — modèle 18
  100: 0, // Chaussures : Sneakers rouges
  101: 0, // Chaussures : Sneakers beige et blanc
  102: 0, // Chaussures : Sneakers grises
  103: 0, // Chaussures : Sneakers vert olive
  104: 0, // Chaussures : Sneakers bleu et blanc
  105: 0, // Chaussures : Baskets beige montantes
  106: 0, // Chaussures : Sneakers sport gris-vert
  107: 0, // Chaussures : Baskets noires
  108: 0, // Chaussures : Sneakers noir et gris
  109: 0, // Chaussures : Sneakers noir et blanc
  110: 0, // Chaussures : Sneakers bleu clair
  111: 0, // Chaussures : Sneakers noires sport
  112: 0, // Chaussures : Sneakers blanches et bleu
  113: 0, // Chaussures : Baskets noires basses
  114: 0, // Chaussures : Sneakers beige vintage
  115: 0, // Chaussures : Sneakers beige premium
  116: 0, // Chaussures : Sneakers noires montantes
  117: 0, // Chaussures : Sneakers bleu ciel
  118: 0, // Chaussures : Sneakers noir et blanc montantes
  119: 0, // Chaussures : Sneakers rouges et vertes
  120: 0, // Chaussures : Sneakers sport multicolores
  121: 0, // Chaussures : Sneakers grises et violettes
  122: 0, // Chaussures : Sneakers bleu et blanc
  123: 0, // Chaussures : Sneakers beige rétro
  124: 0, // Chaussures : Sneakers violet et gris
  125: 0, // Chaussures : Sneakers édition sport
  126: 0, // Chaussures : Sneakers blanc et bleu
  127: 0, // Chaussures : Sneakers noir et gris
};
