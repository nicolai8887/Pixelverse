// Hier stehen alle Lektionen. Neue Lektion = neuer Block in dieser Liste.
const LEKT=[
{t:"Das Belichtungsdreieck",kap:"Grundlagen",min:"5 Min.",aufgabe:"Fotografiere dasselbe Motiv dreimal mit f/1.8, f/5.6 und f/11 und vergleiche den Hintergrund.",sim:true,txt:[
"Drei Einstellungen bestimmen, wie hell dein Foto wird: die Blende (wie weit sich das Objektiv öffnet), die Verschlusszeit (wie lange Licht auf den Sensor fällt) und der ISO-Wert (wie stark das Signal verstärkt wird).",
"Jede Einstellung hat einen Nebeneffekt. Eine offene Blende (kleine Zahl wie f/1.8) macht den Hintergrund unscharf. Eine lange Zeit lässt Bewegung verwischen. Ein hoher ISO-Wert macht das Bild körnig.",
"Probier es aus: Ziel ist „gut belichtet“, aber mit dem Nebeneffekt, den du willst."],
q:[{f:"Du willst ein rennendes Kind scharf einfrieren. Was stellst du vor allem ein?",a:["Eine lange Zeit wie 1/15 s","Eine kurze Zeit wie 1/1000 s","Die kleinste Blende f/16"],r:1,e:"Kurze Zeit friert Bewegung ein. Das fehlende Licht gleichst du mit Blende oder ISO aus."},
{f:"Welche Blende macht den Hintergrund am unschärfsten?",a:["f/1.8","f/8","f/16"],r:0,e:"Kleine Blendenzahl heisst grosse Öffnung und geringe Schärfentiefe."},
{f:"Was ist die Folge eines sehr hohen ISO-Werts?",a:["Mehr Bildrauschen","Mehr Schärfentiefe","Eine längere Verschlusszeit"],r:0,e:"Der Sensor verstärkt das Signal und damit auch das Rauschen."}]},
{t:"Brennweite und Perspektive",kap:"Grundlagen",demo:"fov",min:"4 Min.",aufgabe:"Fotografiere ein Motiv mit Weitwinkel und vom selben Standort mit Tele. Was verändert sich?",txt:[
"Die Brennweite (in Millimetern) bestimmt den Bildausschnitt. Weitwinkel (14 bis 35 mm) zeigt viel Umgebung, Tele (85 mm und mehr) holt Motive heran und lässt Distanzen gedrängter wirken. Um 50 mm entspricht ungefähr dem Blick des Auges.",
"Porträts wirken mit 85 bis 135 mm schmeichelhaft, weil Gesichtszüge nicht überzeichnet werden. Sehr kurze Brennweiten aus der Nähe verzerren."],
q:[{f:"Welche Brennweite eignet sich klassisch für Porträts?",a:["14 mm","85 mm","8 mm Fisheye"],r:1,e:"Mittleres Tele gibt natürliche Proportionen."},
{f:"Was bewirkt ein Teleobjektiv?",a:["Es zeigt mehr Umgebung","Es holt Motive heran und komprimiert Distanzen","Es macht das Bild heller"],r:1,e:"Ein engerer Bildwinkel vergrössert das Motiv."}]},
{t:"Bildkomposition",kap:"Grundlagen",demo:"grid",min:"4 Min.",aufgabe:"Mach drei Fotos, bei denen das Motiv auf einem Schnittpunkt der Drittel-Regel sitzt.",txt:[
"Die Drittel-Regel teilt das Bild in ein Raster aus 3×3 Feldern. Das Hauptmotiv wirkt oft spannender auf einer Linie oder einem Schnittpunkt statt genau in der Mitte.",
"Führende Linien wie Wege, Zäune oder Flüsse lenken den Blick zum Motiv. Schau vor dem Auslösen auch auf den Hintergrund: Ein Schritt zur Seite oder eine andere Höhe räumt oft auf."],
q:[{f:"Wohin setzt die Drittel-Regel das Hauptmotiv?",a:["Genau in die Mitte","Auf eine Linie oder einen Schnittpunkt","Möglichst an den äussersten Rand"],r:1,e:"Die Schnittpunkte wirken lebendiger als die exakte Mitte."},
{f:"Wozu dienen führende Linien?",a:["Sie lenken den Blick zum Motiv","Sie machen das Bild schärfer","Sie ersetzen den Hintergrund"],r:0,e:"Linien ziehen den Blick in eine Richtung."}]},
{t:"Licht verstehen",kap:"Grundlagen",min:"4 Min.",aufgabe:"Fotografiere dasselbe Motiv am Mittag und in der goldenen Stunde und vergleiche die Schatten.",txt:[
"Gutes Licht macht oft mehr aus als die beste Kamera. Weiches Licht schmeichelt, hartes Licht betont Kontraste und Strukturen.",
"Die goldene Stunde kurz nach Sonnenaufgang und vor Sonnenuntergang liefert warmes, weiches Licht. Mittagssonne ist hart. Ein bedeckter Himmel wirkt wie eine riesige Softbox und eignet sich gut für Porträts. Im Frame Lab siehst du im Histogramm, ob deine Fotos zu dunkel oder zu hell sind."],
q:[{f:"Wann ist das Licht oft besonders weich und warm?",a:["Zur Mittagszeit","In der goldenen Stunde","Nachts mit Blitz"],r:1,e:"Die tiefstehende Sonne gibt weiches, warmes Licht."},
{f:"Wie wirkt ein bedeckter Himmel auf ein Porträt?",a:["Hart mit tiefen Schatten","Weich und gleichmässig","Er färbt alles blau"],r:1,e:"Die Wolken streuen das Licht, Schatten werden sanft."}]},
{t:"Fokus und Schärfe",kap:"Grundlagen",min:"4 Min.",aufgabe:"Fotografiere eine Person oder ein Tier und fokussiere gezielt auf das Auge.",txt:[
"Für scharfe Bilder zählen Fokus und ruhige Hände. Beim Einzelautofokus (AF-S) stellt die Kamera einmal scharf, ideal für ruhige Motive. Der kontinuierliche Autofokus (AF-C) führt bewegten Motiven nach.",
"Faustregel gegen Verwackeln: Die Verschlusszeit sollte mindestens 1/Brennweite betragen, bei 50 mm also 1/50 s oder kürzer. Bei Porträts fokussierst du auf das Auge, das der Kamera näher ist."],
q:[{f:"Du fotografierst einen rennenden Hund. Welcher Modus passt?",a:["AF-S","AF-C","Gar kein Fokus"],r:1,e:"AF-C verfolgt das bewegte Motiv."},
{f:"Mit 100 mm aus der Hand: Welche Zeit ist mindestens nötig?",a:["1/30 s","1/100 s","1 s"],r:1,e:"Faustregel: 1/Brennweite, also 1/100 s oder kürzer."}]},
{t:"Farben und Weissabgleich",kap:"Look und Bearbeitung",min:"4 Min.",demo:"wb",aufgabe:"Fotografiere dieselbe Szene mit drei verschiedenen Weissabgleich-Einstellungen und vergleiche die Farben.",txt:[
"Licht hat eine Farbtemperatur in Kelvin. Kerzenlicht ist warm und orange (um 2000 K), Tageslicht wirkt neutral (um 5500 K), Schatten und bedeckter Himmel wirken bläulich (7000 K und mehr).",
"Der Weissabgleich sagt der Kamera, was als Weiss gelten soll. Stimmt er, wirken die Farben natürlich. Im RAW-Format kannst du ihn später ohne Qualitätsverlust ändern."],
q:[{f:"Welche Lichtquelle ist besonders warm?",a:["Kerzenlicht","Bedeckter Himmel","Schatten bei blauem Himmel"],r:0,e:"Kerzenlicht liegt bei etwa 2000 K und wirkt orange."},
{f:"Wofür ist der Weissabgleich da?",a:["Damit Weiss neutral und Farben natürlich wirken","Um die Schärfe zu erhöhen","Um den ISO-Wert zu senken"],r:0,e:"Er gleicht die Farbe der Lichtquelle aus."}]},
{t:"Porträtfotografie",kap:"Genres",min:"4 Min.",aufgabe:"Fotografiere ein Porträt am Fenster oder bei bedecktem Himmel mit möglichst offener Blende.",txt:[
"Für Porträts zählen Augen, Licht und Hintergrund. Fokussiere auf das nähere Auge, nimm eine offene Blende (f/1.8 bis f/2.8) für einen ruhigen Hintergrund und weiches Licht, etwa am Fenster.",
"Achte auf die Kamerahöhe: Auf Augenhöhe wirkt es natürlich, von unten kann ein Mensch mächtig wirken, von oben eher verletzlich."],
q:[{f:"Worauf fokussierst du bei Porträts?",a:["Auf das Auge, das der Kamera näher ist","Auf die Nase","Auf den Hintergrund"],r:0,e:"Scharfe Augen tragen ein Porträt."},
{f:"Warum nimmt man bei Porträts oft eine offene Blende?",a:["Sie löst die Person durch Unschärfe vom Hintergrund","Sie erhöht die Schärfentiefe","Sie verlängert die Verschlusszeit"],r:0,e:"Geringe Schärfentiefe trennt Person und Hintergrund."}]},
{t:"Landschaftsfotografie",kap:"Genres",min:"4 Min.",aufgabe:"Fotografiere eine Landschaft mit einem Vordergrund-Objekt und dem Horizont auf einem Drittel.",txt:[
"Für Landschaften nimmst du oft Weitwinkel und eine kleinere Blende (f/8 bis f/11), damit Vorder- und Hintergrund scharf sind. Ein Stativ erlaubt niedrigen ISO und lange Zeiten ohne Verwackeln.",
"Ein spannender Vordergrund gibt Tiefe. Den Horizont setzt du meist auf ein Drittel statt in die Mitte."],
q:[{f:"Welche Blende ist typisch für Landschaften?",a:["f/1.4","f/8 bis f/11","Immer die offenste"],r:1,e:"So wird das ganze Bild scharf."},
{f:"Wozu dient ein Stativ?",a:["Für niedrigen ISO und lange Zeiten ohne Verwackeln","Um die Brennweite zu verdoppeln","Um das Licht weicher zu machen"],r:0,e:"Die Kamera steht ruhig, auch bei langer Verschlusszeit."}]},
{t:"Tiere und Bewegung",kap:"Genres",min:"4 Min.",aufgabe:"Fotografiere etwas Bewegtes zweimal: einmal eingefroren und einmal als Mitzieher.",txt:[
"Für Tiere und Sport brauchst du kurze Zeiten (1/500 s oder kürzer), AF-C und oft Serienbild. Geh auf Augenhöhe des Tieres und warte auf den Moment.",
"Ein Mitzieher ist das Gegenteil: Mit längerer Zeit (etwa 1/30 s) schwenkst du mit dem Motiv. Es bleibt halbwegs scharf, der Hintergrund verwischt."],
q:[{f:"Welche Zeit friert einen fliegenden Vogel am ehesten ein?",a:["1/30 s","1/2000 s","1 s"],r:1,e:"Schnelle Motive brauchen sehr kurze Zeiten."},
{f:"Was passiert bei einem Mitzieher?",a:["Das Motiv bleibt scharf, der Hintergrund verwischt","Alles wird gleich scharf","Das Motiv verwischt, der Hintergrund bleibt scharf"],r:0,e:"Du bewegst die Kamera im Tempo des Motivs."}]},
{t:"Bildbearbeitung Grundlagen",kap:"Look und Bearbeitung",min:"4 Min.",aufgabe:"Bearbeite ein Foto in der Reihenfolge Ausschnitt, Belichtung, Kontrast, Farben, Schärfe.",txt:[
"Fotografiere wenn möglich im RAW-Format: Es speichert mehr Bildinformation als JPEG, Helligkeit und Farben lassen sich später viel freier ändern.",
"Eine gute Reihenfolge: Ausschnitt und Horizont, Belichtung, Kontrast, Farben, zuletzt Schärfe. Übertreibe nicht: Im Zweifel nimmst du einen Regler wieder zurück."],
q:[{f:"Warum RAW statt JPEG?",a:["Es enthält mehr Bildinformation für die Bearbeitung","Es braucht weniger Speicher","Es lässt sich überall sofort teilen"],r:0,e:"RAW ist ein digitales Negativ mit viel Spielraum."},
{f:"Was machst du in der Bearbeitung typischerweise zuerst?",a:["Ausschnitt und Horizont","Schärfen","Rauschen hinzufügen"],r:0,e:"Erst die Grundlage, dann die Feinheiten."}]}];
