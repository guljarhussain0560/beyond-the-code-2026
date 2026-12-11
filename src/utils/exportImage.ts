import { toPng } from 'html-to-image';

export async function exportRecapCardPng(
  node: HTMLElement,
  filename = 'beyond-the-code-2026-wrapped.png'
): Promise<void> {
  const dataUrl = await toPng(node, {
    width: 1080,
    height: 1350,
    pixelRatio: 1,
    cacheBust: true,
    backgroundColor: '#080810',
    style: {
      transform: 'scale(1)',
      transformOrigin: 'top left',
    },
  });

  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
