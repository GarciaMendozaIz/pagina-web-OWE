import eresMiSuenoImg from "@/assets/eres-mi-sueno.png.asset.json";
import hastaMiFinalImg from "@/assets/hasta-mi-final.png.asset.json";
import loLogramosImg from "@/assets/lo-logramos.png.asset.json";
import meHaceTantoBienImg from "@/assets/me-hace-tanto-bien.png.asset.json";

export type Lang = "es" | "en";

export type ChoreoCard = {
  song: string;
  genres: string[];
  level: string;
  href?: string;
  image?: string;
};

export const LINKS = {
  choreo: "https://pay.hotmart.com/D104437321P?bid=1796779324399",
  pkg1: "https://pay.hotmart.com/D104437321P?bid=1796779533140",
  pkg2: "https://pay.hotmart.com/D104437321P?off=42xciwmc&bid=1774452405438",
  pkg3: "https://pay.hotmart.com/D104437321P?off=7uuwxjms&bid=1796779574401",
  whatsapp:
    "https://api.whatsapp.com/send?phone=5218117907633&text=Hola!%20Me%20interesan%20los%20cursos%20presenciales%20de%20Vals%20para%20Novios.%20Mi%20nombre%20es%20",
  customSong:
    "https://api.whatsapp.com/send?phone=5218117907633&text=Hola!%20Me%20interesa%20una%20canción%20específica%20para%20mi%20vals.%20Mi%20nombre%20es%20",
  whatsappInfo:
    "https://api.whatsapp.com/send?phone=5218117907633&text=%C2%A1Hola!%20Me%20interesa%20m%C3%A1s%20informaci%C3%B3n%20sobre%20el%20vals%20para%20novios",
  instagram: "https://www.instagram.com/ourweddingexperience",
  facebook: "https://www.facebook.com/OurWeddingExperience/",
  youtube: "https://www.youtube.com/@ourweddingexperience",
};

export const t = {
  es: {
    meta: {
      title: "Baile sorpresa para boda y vals de novios | Our Wedding Experience",
      description:
        "Coreografías de vals grabadas con canciones populares: mix de baile para novios, vals con papá, baile novio y mamá y coreografía de boda sin saber bailar. Aprende desde casa.",
    },
    nav: { services: "Servicios", choreo: "Coreografías", online: "Curso Online", inPerson: "Curso presencial (En Monterrey)", cta: "Ver coreografías", menu: "Abrir menú" },
    hero: {
      h1: "Cómo bailar el vals en tu boda",
      sub: "Diseñamos tu vals con tus canciones favoritas, a tu ritmo y desde casa.",
      cta: "Ver coreografías grabadas",
      chips: ["Vals novios", "Vals con papá", "Baile novio y mamá", "Coreografía de boda fácil (sin saber bailar)", "Baile de novios estilo bachata, salsa o balada pop"],
    },
    choreo: {
      eyebrow: "Servicio principal",
      title: "Coreografías de vals con canciones populares",
      text: "Nuestras coreografías ya están grabadas paso a paso. Compras un pase de acceso al curso por un tiempo determinado y practicas cuando quieras.",
      buy: "Comprar acceso",
      level: "Nivel",
      levelFilter: "Nivel",
      genreFilter: "Género",
      all: "Todos",
      empty: "No hay coreografías con esa combinación. Prueba otro nivel o género.",
      reset: "Ver todas",
      custom: {
        title: "¿No ves la canción que buscas? Contáctanos y generamos una coreografía personalizada para ti",
        cta: "Escríbenos por WhatsApp",
      },
      cards: [
        { song: "Can't Take My Eyes Off You — Muse", genres: ["Rock"], level: "Principiante", href: "https://pay.hotmart.com/I109069547U" },
        { song: "Contigo Sí — JM Caballero", genres: ["Flamenco", "Pop", "Ritmos Urbanos"], level: "Principiante" },
        { song: "Eres mi Sueño — Fonseca", genres: ["Pop", "Merengue"], level: "Intermedio", image: eresMiSuenoImg.url },
        { song: "Hasta Mi Final — Il Divo", genres: ["Pop", "Opera"], level: "Intermedio", image: hastaMiFinalImg.url },
        { song: "Lo Logramos — Low y La Receta", genres: ["Regional Mexicano"], level: "Principiante", image: loLogramosImg.url },
        { song: "Me Hace Tanto Bien — Alejandro Fernández", genres: ["Pop"], level: "Principiante", image: meHaceTantoBienImg.url },
      ] as ChoreoCard[],
      seoTitle: "Una coreografía para cada momento",
      seo: "¿Te preocupa que sea una coreografía de boda sin saber bailar? Está pensada justo para ti. Encuentra el vals con papá más emotivo, un tierno baile novio y mamá, o un divertido baile de novios estilo bachata, salsa o balada pop para sorprender a tus invitados.",
    },
    online: {
      eyebrow: "Curso Online",
      title: "Tu vals con la canción que tú elijas",
      text: "Elige tu paquete, compra en línea y te enviamos tu coreografía personalizada.",
      recommended: "Recomendado",
      cta: "Quiero este paquete",
      packages: [
        { name: "Curso Grabado", price: "$999.00", desc: "Libre para que puedas verlo cuántas veces quieras.", perks: ["Coreografía con tu canción", "Videos paso a paso", "Míralo cuantas veces quieras"] },
        { name: "Curso + 1 Sesión", price: "$2,999.00", desc: "Además del curso, incluye una sesión en línea por Zoom.", perks: ["Todo lo del Curso Grabado", "1 sesión en vivo por Zoom", "Correcciones personalizadas"] },
        { name: "Curso + 2 Sesiones", price: "$3,999.00", desc: "Además del curso, incluye dos sesiones en línea por Zoom.", perks: ["Todo lo del Curso Grabado", "2 sesiones en vivo por Zoom", "Pulido final antes de tu boda"] },
      ],
    },
    inPerson: {
      eyebrow: "Monterrey",
      title: "Curso presencial de vals en Monterrey",
      text: "Clases privadas con instructor para la pareja, papás o la familia. Creamos tu coreografía y la ensayamos contigo hasta que la bailes con total seguridad.",
      cta: "Cotizar por WhatsApp",
      alt: "Pareja de novios bailando su vals",
    },
    how: {
      title: "Cómo funciona",
      steps: [
        { t: "Elige", d: "Escoge una coreografía grabada o tu paquete online." },
        { t: "Practica", d: "Aprende paso a paso, a tu ritmo y desde casa." },
        { t: "Brilla", d: "Sorprende a todos en tu gran noche." },
      ],
    },
    testimonials: {
      title: "Parejas que ya bailaron",
      items: [
        { q: "Ninguno de los dos sabía bailar y nuestros invitados no lo podían creer.", a: "Ana & Luis" },
        { q: "El vals con mi papá fue el momento más emotivo de la noche.", a: "Mariana" },
        { q: "Las sesiones por Zoom nos dieron muchísima confianza.", a: "Sofía & Diego" },
      ],
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        { q: "¿Necesito saber bailar?", a: "No. Todas las coreografías están diseñadas para personas sin experiencia, con explicaciones paso a paso." },
        { q: "¿Cuánto tiempo tengo acceso?", a: "Tu pase de acceso es por un tiempo determinado, indicado al momento de la compra, para que practiques cuantas veces quieras." },
        { q: "¿Puedo elegir mi canción?", a: "Sí. En el Curso Online creamos tu vals con la canción que tú elijas." },
      ],
    },
    final: { title: "Tu primer baile merece ser inolvidable", text: "Empieza hoy y llega a tu boda con confianza.", cta: "Ver coreografías grabadas" },
    footer: { rights: "Todos los derechos reservados.", whatsapp: "Escríbenos por WhatsApp" },
  },
  en: {
    meta: {
      title: "Surprise Wedding Dance & First Dance Choreography | Our Wedding Experience",
      description:
        "Pre-recorded wedding dance choreographies to popular songs: couple's dance mix, father-daughter dance, mother-son dance and wedding choreography for non-dancers. Learn from home.",
    },
    nav: { services: "Services", choreo: "Choreographies", online: "Online Course", inPerson: "In-person Course (Monterrey)", cta: "See choreographies", menu: "Open menu" },
    hero: {
      h1: "Surprise wedding dance: your first dance, even with two left feet",
      sub: "Learn wedding dance choreographies to your favorite songs, at your own pace, from home.",
      cta: "See recorded choreographies",
      chips: ["Couple's dance mix", "Father-daughter dance", "Mother-son dance", "Wedding choreography for non-dancers", "Bachata, salsa or pop ballad wedding dance"],
    },
    choreo: {
      eyebrow: "Main service",
      title: "Wedding dance choreographies to popular songs",
      text: "Our choreographies are already recorded step by step. You buy an access pass to the course for a set period and practice whenever you like.",
      buy: "Buy access",
      level: "Level",
      levelFilter: "Level",
      genreFilter: "Genre",
      all: "All",
      empty: "No choreographies match that combination. Try another level or genre.",
      reset: "Show all",
      custom: {
        title: "Don't see the song you're looking for? Contact us and we'll create a personalized choreography for you",
        cta: "Message us on WhatsApp",
      },
      cards: [
        { song: "Can't Take My Eyes Off You — Muse", genres: ["Rock"], level: "Beginner", href: "https://pay.hotmart.com/I109069547U" },
        { song: "Contigo Sí — JM Caballero", genres: ["Flamenco", "Pop", "Urban Rhythms"], level: "Beginner" },
        { song: "Eres mi Sueño — Fonseca", genres: ["Pop", "Merengue"], level: "Intermediate", image: eresMiSuenoImg.url },
        { song: "Hasta Mi Final — Il Divo", genres: ["Pop", "Opera"], level: "Intermediate", image: hastaMiFinalImg.url },
        { song: "Lo Logramos — Low y La Receta", genres: ["Regional Mexican"], level: "Beginner", image: loLogramosImg.url },
        { song: "Me Hace Tanto Bien — Alejandro Fernández", genres: ["Pop"], level: "Beginner", image: meHaceTantoBienImg.url },
      ] as ChoreoCard[],
      seoTitle: "A choreography for every moment",
      seo: "Worried you can't dance? Our wedding choreography for non-dancers was made for you. Find a moving father-daughter dance, a sweet mother-son dance, or a fun bachata, salsa or pop ballad wedding dance to surprise your guests.",
    },
    online: {
      eyebrow: "Online Course",
      title: "Your first dance to the song you choose",
      text: "Pick your package, buy online and we'll send your personalized choreography.",
      recommended: "Recommended",
      cta: "I want this package",
      packages: [
        { name: "Recorded Course", price: "$999.00", desc: "Watch it as many times as you want.", perks: ["Choreography to your song", "Step-by-step videos", "Unlimited replays"] },
        { name: "Course + 1 Session", price: "$2,999.00", desc: "Includes the course plus one live Zoom session.", perks: ["Everything in Recorded Course", "1 live Zoom session", "Personal corrections"] },
        { name: "Course + 2 Sessions", price: "$3,999.00", desc: "Includes the course plus two live Zoom sessions.", perks: ["Everything in Recorded Course", "2 live Zoom sessions", "Final polish before your wedding"] },
      ],
    },
    inPerson: {
      eyebrow: "Monterrey",
      title: "In-person wedding dance course in Monterrey",
      text: "Private lessons with an instructor for the couple, parents or family. We create your choreography and rehearse it with you until you dance it with confidence.",
      cta: "Get a quote on WhatsApp",
      alt: "Bride and groom dancing their first dance",
    },
    how: {
      title: "How it works",
      steps: [
        { t: "Choose", d: "Pick a recorded choreography or your online package." },
        { t: "Practice", d: "Learn step by step, at your own pace, from home." },
        { t: "Shine", d: "Amaze everyone on your big night." },
      ],
    },
    testimonials: {
      title: "Couples who already danced",
      items: [
        { q: "Neither of us could dance and our guests couldn't believe it.", a: "Ana & Luis" },
        { q: "The dance with my dad was the most emotional moment of the night.", a: "Mariana" },
        { q: "The Zoom sessions gave us so much confidence.", a: "Sofía & Diego" },
      ],
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        { q: "Do I need to know how to dance?", a: "No. Every choreography is designed for beginners, with step-by-step explanations." },
        { q: "How long do I have access?", a: "Your access pass lasts for a set period, shown at checkout, so you can practice as often as you like." },
        { q: "Can I choose my song?", a: "Yes. With the Online Course we create your dance to the song you choose." },
      ],
    },
    final: { title: "Your first dance deserves to be unforgettable", text: "Start today and arrive at your wedding with confidence.", cta: "See recorded choreographies" },
    footer: { rights: "All rights reserved.", whatsapp: "Message us on WhatsApp" },
  },
} as const;

export type Dict = (typeof t)[Lang];

export function matchesChoreographyGenre(card: { genres: readonly string[] }, genre: string) {
  return genre === "__all__" || card.genres.some((value) => value === genre);
}
