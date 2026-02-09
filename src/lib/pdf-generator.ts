import { jsPDF } from 'jspdf';
import { SavedPropositions } from './types';

function removePolishChars(text: string): string {
  return text
    .replace(/ą/g, 'a')
    .replace(/Ą/g, 'A')
    .replace(/ć/g, 'c')
    .replace(/Ć/g, 'C')
    .replace(/ę/g, 'e')
    .replace(/Ę/g, 'E')
    .replace(/ł/g, 'l')
    .replace(/Ł/g, 'L')
    .replace(/ń/g, 'n')
    .replace(/Ń/g, 'N')
    .replace(/ó/g, 'o')
    .replace(/Ó/g, 'O')
    .replace(/ś/g, 's')
    .replace(/Ś/g, 'S')
    .replace(/ż/g, 'z')
    .replace(/Ż/g, 'Z')
    .replace(/ź/g, 'z')
    .replace(/Ź/g, 'Z');
}

export function generatePropositionsPdf(data: SavedPropositions): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const { userInput, content } = data;

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 15;
  const contentWidth = pageWidth - margin * 2;
  let yPos = margin;

  doc.setFillColor(38, 70, 83);
  doc.rect(0, 0, pageWidth, 45, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('PostPilot', margin, 22);

  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text('Plan tresci na social media', margin, 32);

  doc.setFontSize(10);
  doc.text(`Wygenerowano: ${removePolishChars(new Date(data.timestamp).toLocaleDateString('pl-PL', { day: '2-digit', month: '2-digit', year: 'numeric' }))}`, margin, 40);

  yPos = 55;

  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(229, 231, 235);
  doc.roundedRect(margin - 5, yPos - 5, contentWidth + 10, 48, 3, 3, 'FD');

  doc.setTextColor(38, 70, 83);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Podsumowanie konfiguracji', margin, yPos + 5);

  yPos += 15;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');

  const getPolishText = (text: string) => removePolishChars(text);

  const configItems: [string, string][] = [
    ['Typ biznesu:', getPolishText(userInput.businessType === 'hairdresser' ? 'Fryzjer' : 'Restauracja')],
    ['Lokalizacja:', getPolishText(userInput.location)],
    ['Model cenowy:', getPolishText(userInput.pricingModel)],
    ['Grupa docelowa:', getPolishText(userInput.target === 'premium' ? 'Premium' : userInput.target === 'normal' ? 'Normalna' : 'Budzetowa')],
    ['Platformy:', getPolishText(userInput.socialMedia.join(', '))],
    ['Pakiet:', `${userInput.package} PLN`],
  ];

  configItems.forEach(([label, value]) => {
    doc.setTextColor(107, 114, 128);
    doc.text(label, margin, yPos);
    doc.setTextColor(38, 70, 83);
    const truncatedValue = doc.splitTextToSize(value, 100);
    doc.text(truncatedValue[0], margin + 45, yPos);
    yPos += 7;
  });

  yPos += 10;

  const groupedByWeek = content.posts.reduce(
    (acc, post) => {
      if (!acc[post.week]) acc[post.week] = [];
      acc[post.week].push(post);
      return acc;
    },
    {} as Record<number, typeof content.posts>,
  );

  const weekNumbers = Object.keys(groupedByWeek).map(Number).sort((a, b) => a - b);

  weekNumbers.forEach((week) => {
    const weekPosts = groupedByWeek[week];

    if (yPos > 240) {
      doc.addPage();
      doc.setFillColor(249, 250, 251);
      doc.rect(0, 0, pageWidth, pageHeight, 'F');
      yPos = margin;
    }

    doc.setFillColor(232, 93, 4);
    doc.roundedRect(margin - 3, yPos - 4, 22, 9, 2, 2, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text(`${week}`, margin + 5, yPos + 2);

    doc.setTextColor(38, 70, 83);
    doc.setFontSize(12);
    doc.text(`Tydzien ${week}`, margin + 28, yPos + 2);

    yPos += 12;

    weekPosts.forEach((post) => {
      if (yPos > 265) {
        doc.addPage();
        doc.setFillColor(249, 250, 251);
        doc.rect(0, 0, pageWidth, pageHeight, 'F');
        yPos = margin;
      }

      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(229, 231, 235);
      doc.roundedRect(margin - 3, yPos - 4, contentWidth + 6, 32, 2, 2, 'FD');

      const badgeX = margin;
      const dayX = margin + 30;
      const dateX = margin + 65;

      doc.setFillColor(243, 244, 246);
      doc.roundedRect(badgeX, yPos, 24, 6, 1, 1, 'F');
      doc.setTextColor(107, 114, 128);
      doc.setFontSize(7);
      doc.setFont('helvetica', 'normal');
      doc.text(post.platform.substring(0, 10).toUpperCase(), badgeX + 12, yPos + 4, { align: 'center' });

      doc.setTextColor(38, 70, 83);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'bold');
      doc.text(getPolishText(post.day), dayX, yPos + 4);

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(107, 114, 128);
      doc.text(post.date, dateX, yPos + 4);

      doc.setFillColor(232, 93, 4);
      doc.roundedRect(pageWidth - margin - 22, yPos, 22, 6, 1, 1, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(7);
      doc.text(getPolishText(post.type).substring(0, 10), pageWidth - margin - 11, yPos + 4, { align: 'center' });

      yPos += 10;

      doc.setTextColor(38, 70, 83);
      doc.setFontSize(8);
      doc.setFont('helvetica', 'normal');
      const copyLines = doc.splitTextToSize(getPolishText(post.copy), contentWidth - 8);
      const maxCopyLines = 2;
      const displayCopy = copyLines.length > maxCopyLines ? copyLines.slice(0, maxCopyLines) : copyLines;
      displayCopy.forEach((line: string) => {
        doc.text(line, margin + 2, yPos);
        yPos += 4;
      });
      if (copyLines.length > maxCopyLines) {
        doc.setTextColor(107, 114, 128);
        doc.text('...', margin + 2, yPos);
        yPos += 4;
      }

      yPos += 2;

      doc.setTextColor(232, 93, 4);
      doc.setFontSize(7);
      const hashtagText = post.hashtags.slice(0, 3).map(h => removePolishChars(h)).join(' ');
      const truncatedHashtags = doc.splitTextToSize(hashtagText, contentWidth - 8);
      doc.text(truncatedHashtags[0], margin + 2, yPos);

      yPos += 7;
    });

    yPos += 2;
  });

  const pageCount = doc.internal.pages.length - 1;
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFillColor(249, 250, 251);
    doc.rect(0, pageHeight - 10, pageWidth, 10, 'F');
    doc.setTextColor(107, 114, 128);
    doc.setFontSize(8);
    doc.text(`Strona ${i} z ${pageCount}`, pageWidth / 2, pageHeight - 4, { align: 'center' });
    doc.text('© 2025 PostPilot - Kreatywne pomysly na posty', pageWidth - margin, pageHeight - 4, { align: 'right' });
  }

  doc.save(`postpilot-propozycje-${new Date().toISOString().split('T')[0]}.pdf`);
}
