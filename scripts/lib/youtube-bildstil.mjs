// Bildstil der Flow-Bilder für YouTube-Longform.
//
// Arman, 11.11.2026: Die gezeichneten Creme-Szenen gefallen nicht mehr, gewünscht ist die Bildwelt von
// Finanzbär. Analyse seiner Videos (docs/FINANZBAER-ANALYSE.md, Bildsprache): reines Weiß, wenige Elemente,
// ein 3D-Objekt als Freisteller, daneben klarer Text. Keine ganze Szene mit Hintergrund. Übernommen wird
// das Prinzip, nicht seine Figuren oder Marke.
// Arman, 11.11.2026 nach dem ersten Thumbnail: keine Personen („sieht komisch aus“). Der Stil zeigt nur
// 3D-Gegenstände; die Hauptfigur einer Geschichte kommt nur im Ton und als Text vor.
// Arman, 11.11.2026 nach den ersten Gegenstand-Bildern: „er macht nicht solche Bilder“. Storyboard-Analyse
// (3 Videos): Finanzbär hat keine großen Szenenbilder, nur Folien mit kleiner Clipart + Text, Zeitstrahlen,
// Charts und Belege. Deshalb in diesem Stil keine Flow-Szenenbilder (type 'image'): Metaphern laufen als
// Folie `metapher`/`wolke` mit Doodle. Flow macht nur noch das Thumbnail (und Sticker als Ausnahme).
// Projekte ohne `imageWorld.bildstil` behalten den alten handgezeichneten Stil.

export const YOUTUBE_BILDSTIL_HANDGEZEICHNET = 'finanzneo-handgezeichnet-v1';
export const YOUTUBE_BILDSTIL_WEISS_3D = 'finanzneo-weiss-3d-v1';
/** Standard für neue Projekte (youtube:create). */
export const YOUTUBE_BILDSTIL_STANDARD = YOUTUBE_BILDSTIL_WEISS_3D;

const STILE = {
  [YOUTUBE_BILDSTIL_HANDGEZEICHNET]: {
    lead: 'Soft hand-drawn 2D editorial illustration, not a photo.',
    pruefung: 'soft hand-drawn illustration in the style master\'s style (reject anything photorealistic)',
    coverGrund: 'Keep the LEFT 55 % completely empty plain warm cream background without objects, lines or shadows.',
    referenz: 'Copy only its illustration style: line weight, flat shapes, color palette and level of detail.',
    personen: true,
  },
  [YOUTUBE_BILDSTIL_WEISS_3D]: {
    lead: 'Soft 3D icon-style illustration of objects only (smooth clay-like shapes, gentle soft shading, rounded edges), isolated on a pure white background, not a photo. No people, no hands, no faces.',
    pruefung: 'soft 3D object cut-out on pure white in the style master\'s style (reject people, hands, faces, photos, scenery, rooms and colored backgrounds)',
    coverGrund: 'Keep the LEFT 55 % completely empty pure white without objects, lines or shadows.',
    referenz: 'Copy only its 3D style: soft clay-like shapes, soft shading, color palette and level of detail.',
    personen: false,
    szenenbilder: false,
  },
};

export const youtubeBildstil = (index) => STILE[index?.imageWorld?.bildstil] ?? STILE[YOUTUBE_BILDSTIL_HANDGEZEICHNET];

/** Bildwelt-Text für 04-visuals/bildwelt.txt im Stil „weiß + 3D“. */
export const youtubeBildweltWeiss3d = (kopf, sprachRegel = '') => `${kopf}

IMAGE WORLD:
FinanzNeo White 3D (Arman, 11.11.2026): keeps the FinanzNeo Editorial Finance V1 logic (one spoken thought, one clear visual) in a clean white explainer look like successful German finance channels.

CORE:
One spoken thought becomes one simple visual idea that is understandable at first glance. The image shows only the object or objects that carry the idea. Never people, characters, faces, hands or body parts; a story's protagonist is only heard, never shown. Text, numbers and labels are added later in the video, not drawn into the image.

STYLE (STRICT — the same in every image):
Soft 3D icon-style illustration of everyday objects: smooth clay-like shapes, gentle soft shading, rounded edges, clean simple materials. Bright, friendly, saturated but not neon colors; never photorealistic, never a photo, never a sketch or pencil drawing.

COMPOSITION:
One to three objects, large and centered or on the side named in the prompt, cut out on a pure white background. No room, no landscape, no furniture unless the prompt names it, no floor line, no background pattern. Generous white space.

BACKGROUND:
Pure white (#FFFFFF), always. At most a very soft shadow directly under the subject.

ANTI-AI-SLOP:
Avoid decorative neon finance glow, holograms, floating coin showers, futuristic dashboards, generic UI cards, miniature cities, glowing networks, podiums and cinematic spectacle.

TEXT:
Prefer no text at all. ${sprachRegel} Only the exact words and numbers written in quotes in the prompt may appear, always in German and always large and straight. Never invent extra prices, numbers, brand names, headlines or captions.

FORMAT:
Horizontal 16:9 source image.
`;
