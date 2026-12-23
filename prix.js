// Écrivez le prix en FCFA après les deux-points, sans espace. Exemple : 1: 15000,
// Laissez 0 pour afficher « Prix sur demande ».
const PRIX = {
  1: 9500, // Mode : Chemise noire élégante
  2: 12000, // Mode : Ensemble chemise et pantalon gris
  3: 5000, // Mode : T-shirt bleu imprimé
  4: 8000, // Mode : T-shirt noir classique
  5: 6500, // Mode : Chemise noire premium
  6: 7000, // Mode : T-shirt bleu ciel graphique
  7: 9800, // Mode : Pantalon gris moderne
  8: 6800, // Mode : Ensemble noir habillé
  9: 9000, // Mode : Chemise bleu clair
  10: 8000, // Mode : Chemise mauve
  11: 7000, // Mode : Chemise à carreaux
  12: 5600, // Mode : Veste rouge casual
  13: 12000, // Montres : Montre Casio noire en coffret
  14: 12500, // Montres : Montre Casio noire cadran classique
  15: 12000, // Montres : Montre Casio dorée en coffret
  16: 12500, // Montres : Montre Casio bleue en coffret
  17: 13000, // Parfums & Beauté : Parfum en coffret découverte
  18: 9900, // Parfums & Beauté : Parfum et accessoire de beauté
  19: 11000, // Parfums & Beauté : Coffret soins visage rose
  20: 14500, // Parfums & Beauté : Sélection parfums et cosmétiques
  21: 15000, // Parfums & Beauté : Parfum premium en coffret
  22: 12500, // Parfums & Beauté : Parfum ambré
  23: 10000, // Parfums & Beauté : Parfum élégant flacon doré
  24: 9800, // Parfums & Beauté : Eau de parfum rose
  25: 15000, // Parfums & Beauté : Coffret parfum et soins
  26: 13000, // Parfums & Beauté : Parfum en étui jaune
  27: 11900, // Parfums & Beauté : Coffret parfums assortis
  28: 12000, // Montres : Montre Casio noire classique
  29: 12000, // Montres : Montre Casio sport noire
  30: 13000, // Montres : Montre Casio noire cadran argent
  31: 13000, // Montres : Montre Casio noire cadran doré
  32: 13000, // Montres : Montre Casio noire cadran blanc
  33: 12500, // Montres : Montre Casio noire cadran argenté
  34: 12500, // Montres : Montre Casio couleur or
  35: 12500, // Montres : Montre Casio couleur or cadran noir
  36: 13000, // Montres : Montre Casio couleur or
  37: 12000, // Montres : Montre Casio argentée
  38: 12000, // Montres : Montre Casio bleue
  39: 12500, // Montres : Montre Casio argentée élégante
  40: 13000, // Mode : Ensemble jogging gris clair
  41: 12000, // Mode : Pantalon jogging gris
  42: 8000, // Mode : Pantalon jogging gris chiné
  43: 14000, // Mode : Ensemble casual gris
  44: 9500, // Sacs : Sac à dos orange
  45: 9500, // Sacs : Sac à dos vert
  46: 195000, // Sacs : Sac à dos urbain
  47: 9500, // Sacs : Sac à dos rouge
  48: 16000, // Chaussures : Sneakers blanches
  49: 15000, // Chaussures : Sneakers bleu pastel
  50: 12000, // Chaussures : Baskets noires sport
  51: 14000, // Chaussures : Chaussures noires élégantes
  52: 15000, // Chaussures : Sneakers blanches modernes
  53: 15000, // Chaussures : Sneakers blanches minimalistes
  54: 14000, // Chaussures : Bracelets dorés
  55: 13700, // Chaussures : Sneakers noires montantes
  56: 8900, // Chaussures : Sandales noires
  57: 8900, // Chaussures : Sneakers sport noir et blanc
  58: 12000, // Montres : Montre noire minimaliste
  59: 12600, // Montres : Montre noire cadran rond
  60: 11500, // Mode : Pull motif géométrique
  61: 12000, // Parfums & Beauté : Coffret beauté rose
  62: 9000, // Mode : Chaussures sport bleu marine
  63: 340000, // Mode : Téléphone smartphone bleu
  64: 360000, // Mode : Téléphone smartphone bleu clair
  65: 375000, // Mode : Smartphone bleu
  66: 277000, // Mode : Smartphone bleu nuit
  67: 12000, // Mode : Sneakers sport rouges
  68: 12500, // Mode : Sneakers multicolores
  69: 11000, // Mode : T-shirt noir et pantalon
  70: 12000, // Mode : Sneakers noir et blanc
  71: 14000, // Mode : Mocassins marron
  72: 15000, // Mode : Ensemble blanc
  73: 12000, // Chaussures : Mocassins noirs
  74: 11000, // Chaussures : Chaussures habillées bleu marine
  75: 98000, // Chaussures : Mocassins noirs classiques
  76: 520000, // Téléphones : Smartphone en main
  77: 406000, // Téléphones : Smartphone et accessoires
  78: 340000, // Téléphones : Smartphone en boutique
  79: 189000, // Téléphones : Smartphone bleu en main
  80: 280000, // Téléphones : Smartphone rose
  81: 350000, // Téléphones : Smartphone gris
  82: 12000, // Mode : T-shirt graphique blanc — modèle 01
  83: 7000, // Mode : T-shirt graphique noir — modèle 02
  84: 6000, // Mode : T-shirt graphique blanc — modèle 03
  85: 5500, // Mode : T-shirt graphique noir — modèle 04
  86: 8000, // Mode : T-shirt graphique blanc — modèle 05
  87: 7800, // Mode : T-shirt graphique noir — modèle 06
  88: 9800, // Mode : T-shirt graphique blanc — modèle 07
  89: 5600, // Mode : T-shirt graphique noir — modèle 08
  90: 6800, // Mode : T-shirt graphique blanc — modèle 09
  91: 9000, // Mode : T-shirt graphique noir — modèle 10
  92: 7000, // Mode : T-shirt graphique blanc — modèle 11
  93: 8900, // Mode : T-shirt graphique noir — modèle 12
  94: 5000, // Mode : T-shirt graphique blanc — modèle 13
  95: 5000, // Mode : T-shirt graphique noir — modèle 14
  96: 6000, // Mode : T-shirt graphique blanc — modèle 15
  97: 5000, // Mode : T-shirt graphique noir — modèle 16
  98: 7800, // Mode : T-shirt graphique blanc — modèle 17
  99: 5000, // Mode : T-shirt graphique noir — modèle 18
  100: 5000, // Chaussures : Sneakers rouges
  101: 5000, // Chaussures : Sneakers beige et blanc
  102: 8000, // Chaussures : Sneakers grises
  103: 8600, // Chaussures : Sneakers vert olive
  104: 6000, // Chaussures : Sneakers bleu et blanc
  105: 5700, // Chaussures : Baskets beige montantes
  106: 6000, // Chaussures : Sneakers sport gris-vert
  107: 9000, // Chaussures : Baskets noires
  108: 10000, // Chaussures : Sneakers noir et gris
  109: 6700, // Chaussures : Sneakers noir et blanc
  110: 5000, // Chaussures : Sneakers bleu clair
  111: 8900, // Chaussures : Sneakers noires sport
  112: 7800, // Chaussures : Sneakers blanches et bleu
  113: 12000, // Chaussures : Baskets noires basses
  114: 13000, // Chaussures : Sneakers beige vintage
  115: 10500, // Chaussures : Sneakers beige premium
  116: 9500, // Chaussures : Sneakers noires montantes
  117: 8900, // Chaussures : Sneakers bleu ciel
  118: 9500, // Chaussures : Sneakers noir et blanc montantes
  119: 10000, // Chaussures : Sneakers rouges et vertes
  120: 10500, // Chaussures : Sneakers sport multicolores
  121: 11000, // Chaussures : Sneakers grises et violettes
  122: 13500, // Chaussures : Sneakers bleu et blanc
  123: 11500, // Chaussures : Sneakers beige rétro
  124: 9500, // Chaussures : Sneakers violet et gris
  125: 10000, // Chaussures : Sneakers édition sport
  126: 15000, // Chaussures : Sneakers blanc et bleu
  127: 12000, // Chaussures : Sneakers noir et gris
};
