# Sources des modèles 3D

Scripts Python (numpy, matplotlib pour les vues), à lancer depuis ce dossier.

- `csg.py` : union, soustraction, extrusions, contrôle du maillage, export STL. `simplif.py` : réduction du nombre de triangles.
- `build.py` : supports FIT0564 et G16. `build2.py` : patte en T et WT751. `build3.py` : support de servomoteur 9 g. `build4.py` : support de la barrette 3 capteurs. `build6.py` : support de la barrette 5 capteurs HW-871 (même équerre) ; `notice_ligne5.py` : sa notice PDF (opencv, playwright). `build9.py` : support de la Maker Line (même équerre). `build10.py` : cadre de la Maker Drive. `build7.py` : collier arrière du WT751. `build8.py` : bride arrière FIT0564 / G16.
- `train.py` puis `kit.py` : train avant directeur (versions DF9GMS et MG946R). `collision.py` : contrôle des collisions pendant le braquage.
- `support_uno.py` (cadquery) : support de la carte Arduino Uno, STL, STEP et contrôle des collisions.
- `entretoise_driver.py` (cadquery) : entretoise entre le shield Grove et le driver moteur, STL, STEP et contrôle des collisions. `entretoise_notice.py` (cadquery, vtk, Pillow, playwright) : son plan d'assemblage en PDF.
- `grand.py`, `render.py`, `train_vues.py` : vues annotées des notices. `notice-train-avant.html` : notice, à imprimer en PDF avec Chrome.
