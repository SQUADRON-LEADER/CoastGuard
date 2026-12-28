export type MediaKind = 'image' | 'video' | 'document';

export function mediaKind(src = '', type = ''): MediaKind {
  if (/^data:video\/|\.(mp4|webm|mov|m4v|ogv)(\?|$)/i.test(src)) return 'video';
  if (/^data:application\/|\.(pdf|docx?|txt)(\?|$)/i.test(src)) return 'document';
  if (/^data:image\/|\.(jpe?g|png|gif|webp|avif|svg)(\?|$)/i.test(src)) return 'image';
  return type === 'video' || type === 'document' ? type : 'image';
}
