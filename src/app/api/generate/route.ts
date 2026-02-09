import { NextRequest, NextResponse } from 'next/server';
import { generatePosts } from '@/lib/deepseek';
import { BusinessType, PackageTier } from '@/lib/types';

const DEMO_POSTS = {
  hairdresser: {
    posts: [
      {
        week: 1,
        day: 'Poniedziałek',
        date: '2026-02-09',
        platform: 'instagram',
        type: 'post',
        copy: 'Czy wiesz, że Twój fryzjer może zdziałać cuda dla Twojego wizerunku? ✨ W naszym salonie w centrum Warszawy łączymy pasję z profesjonalizmem. Koloryzacja, cięcia, stylizacja - wszystko w jednym miejscu. \n\nUmów się na bezpłatną konsultację i odkryj, jak możemy podkreślić Twoje naturalne piękno. \n\n📲 Rezerwacje: Booksy / Telefon\n📍 Warszawa Centrum',
        hashtags: ['#fryzjerwarszawa', '#salonfryzjerski', '#koloryzacja', '#cięciewłosów', '#stylizacja', '#warszawa', '#uroda', '#beauty'],
        ideas: 'Zrób zdjęcie salonie od wewnątrz, pokazując klimat i atmosferę. Dodaj krótki filmik z przestrzeni, gdzie widać profesjonalne stanowisko pracy.',
      },
      {
        week: 1,
        day: 'Środa',
        date: '2026-02-11',
        platform: 'instagram',
        type: 'carousel',
        copy: '5 powodów, dla któryw warto odwiedzić nasz salon w tym tygodniu: 👇\n\n1️⃣ Bezpłatna konsultacja przed każdą usługą\n2️⃣ Profesjonalne marki: Wella, L\'Oreal, Schwarzkopf\n3️⃣ Doświadczeni styliści z wieloletnim stażem\n4️⃣ Relaksująca atmosfera i indywidualne podejście\n5️⃣ Atrakcyjne ceny bez ukrytych kosztów\n\nKtóry powód przekona Cię najbardziej? Napisz w komentarzu! 💬',
        hashtags: ['#fryzjer', '#salonpiękności', '#włosy', '#transformacja', '#beforeafter', '#profesjonalnyfryzjer'],
        ideas: 'Stwórz karuzelę z 5 slajdami, każdy z innym powodem. Użyj ikonek lub emoji jako nagłówków. Ostatni slajd to CTA z zachętą do komentowania.',
      },
      {
        week: 1,
        day: 'Piątek',
        date: '2026-02-13',
        platform: 'instagram',
        type: 'reel',
        copy: 'POWIEDZ NAM, CZEGO POTRZEBUJESZ! 💇‍♀️💇‍♂️\n\nJaka jest Twoja ulubiona fryzura na lato? A może szukasz inspiracji na nowe kolory? Daj znać w komentarzach, a my przygotujemy specjalną ofertę! 🎨\n\nNasz salon specjalizuje się w:\n✂️ Nowoczesne cięcia damskie i męskie\n🎨 Balayage i ombre\n💆 Pielęgnacyjne zabiegi keratynowe\n\nZapisz się na konsultację - link w bio!',
        hashtags: ['#fryzjernaInstagram', '#trendy2026', '#balayage', '#ombre', '#fryzury', '#hairtrends'],
        ideas: 'Nagraj krótki Reel: stylista pokazuje różne fryzury na manekinie lub włosach, z dynamiczną muzyką w tle. Dodaj tekst na ekranie z pytaniem do obserwujących.',
      },
    ],
  },
  restaurant: {
    posts: [
      {
        week: 1,
        day: 'Poniedziałek',
        date: '2026-02-09',
        platform: 'instagram',
        type: 'post',
        copy: 'Smak, który przywołuje wspomnienia 🍝\n\nW naszej restauracji serwujemy dania inspirowane tradycyjną kuchnią w nowoczesnym wydaniu. Świeże składniki, lokalni dostawcy, pasja w każdym daniu.\n\nDzisiaj polecamy: Nasz sygnaturowy makaron z owocami morza i domowym sosem. \n\nRezerwacje: Telefon / Online\n📍 Warszawa Centrum',
        hashtags: ['#restauracjawarszawa', '#kuchniawłoska', '#świeżeskładniki', '#gastronomia', '#warszawa', '#obiad', '#kolacja'],
        ideas: 'Zrób estetyczne zdjęcie dania z bliska, z pięknym oświetleniem. Dodaj pareowanie wina w tle dla atmosfery.',
      },
      {
        week: 1,
        day: 'Środa',
        date: '2026-02-11',
        platform: 'instagram',
        type: 'carousel',
        copy: 'Odkryj nasze sekrety kuchni 👨‍🍳\n\n1️⃣ Świeże składniki prosto od lokalnych rolników\n2️⃣ Domowe makarony wyrabiane codziennie\n3️⃣ Autorskie sosy na bazie świeżych ziół\n4️⃣ Degustacja win co piątek\n5️⃣ Idealne miejsce na romantyczną kolację\n\nZamów stolik z widokiem na ogród! 🌿',
        hashtags: ['#restauracja', '#kuchnia', '#gastronomia', '#jedzenie', '#winobar', '#degiustacja'],
        ideas: 'Stwórz karuzelę: każdy slajd to jedno zdjęcie - kuchnia od środka, szef kuchni przy pracy, świeże składniki, wino, atmosfera. Ostatni slajd - zewnątrz restauracji.',
      },
      {
        week: 1,
        day: 'Piątek',
        date: '2026-02-13',
        platform: 'instagram',
        type: 'reel',
        copy: 'PIĄTEK = TIME TO CELEBRATE! 🥂\n\nTylko dzisiaj: 20% zniżki na wszystkie dania główne! \n\nPrzyjdź z przyjaciółmi, rodziną lub tą jedną osobą i ciesz się wyśmienitym jedzeniem w przyjemnej atmosferze. \n\nHAPPY HOUR: 17:00-19:00\n🍷 2 drinki w cenie 1\n\nLink do rezerwacji w bio!',
        hashtags: ['#piątek', '#happyhour', '#restauracja', '#drinks', '#celebracja', '#weekend'],
        ideas: 'Nagraj Reel z dynamiczną muzyką: toast kieliszkami, kelner serwujący danie, atmosfera restauracji. Dodaj animację z promocją na ekranie.',
      },
    ],
  },
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      businessType,
      location,
      pricingModel,
      target,
      socialMedia,
      package: packageTier,
      categoryAnswers,
      language,
      isDemo,
    } = body;

    if (!businessType || !location || !socialMedia?.length || !packageTier || !categoryAnswers) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === 'true' || isDemo;

    if (isDemoMode) {
      const demoPosts = businessType === 'hairdresser' ? DEMO_POSTS.hairdresser : DEMO_POSTS.restaurant;
      return NextResponse.json({
        posts: demoPosts.posts,
        isDemo: true,
        generatedAt: new Date().toISOString(),
      });
    }

    const result = await generatePosts(
      businessType as BusinessType,
      location,
      pricingModel || '',
      target || 'normal',
      socialMedia,
      packageTier as PackageTier,
      categoryAnswers,
      language || 'pl',
      isDemo || false
    );

    return NextResponse.json(result);
  } catch (error) {
    console.error('Generate error:', error);
    return NextResponse.json(
      { error: 'Failed to generate content' },
      { status: 500 }
    );
  }
}
