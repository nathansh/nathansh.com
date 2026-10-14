import { GenIcon } from 'react-icons/lib';
import type { IconType } from 'react-icons';

// Marks from Simple Icons (CC0) that the installed react-icons (5.5) does not have yet:
// they arrived in 5.7. Same shape as the library's own icons, so they drop into Chip
// and anything else that takes an IconType. Replace with the library's SiCursor,
// SiModelcontextprotocol and SiClaudecode after upgrading react-icons.

export const SiCursor: IconType = (props) =>
  GenIcon({
    tag: 'svg',
    attr: { role: 'img', viewBox: '0 0 24 24' },
    child: [
      {
        tag: 'path',
        attr: {
          d: 'M11.503.131 1.891 5.678a.84.84 0 0 0-.42.726v11.188c0 .3.162.575.42.724l9.609 5.55a1 1 0 0 0 .998 0l9.61-5.55a.84.84 0 0 0 .42-.724V6.404a.84.84 0 0 0-.42-.726L12.497.131a1.01 1.01 0 0 0-.996 0M2.657 6.338h18.55c.263 0 .43.287.297.515L12.23 22.918c-.062.107-.229.064-.229-.06V12.335a.59.59 0 0 0-.295-.51l-9.11-5.257c-.109-.063-.064-.23.061-.23',
        },
        child: [],
      },
    ],
  })(props);

export const SiModelcontextprotocol: IconType = (props) =>
  GenIcon({
    tag: 'svg',
    attr: { role: 'img', viewBox: '0 0 24 24' },
    child: [
      {
        tag: 'path',
        attr: {
          d: 'M13.85 0a4.16 4.16 0 0 0-2.95 1.217L1.456 10.66a.835.835 0 0 0 0 1.18.835.835 0 0 0 1.18 0l9.442-9.442a2.49 2.49 0 0 1 3.541 0 2.49 2.49 0 0 1 0 3.541L8.59 12.97l-.1.1a.835.835 0 0 0 0 1.18.835.835 0 0 0 1.18 0l.1-.098 7.03-7.034a2.49 2.49 0 0 1 3.542 0l.049.05a2.49 2.49 0 0 1 0 3.54l-8.54 8.54a1.96 1.96 0 0 0 0 2.755l1.753 1.753a.835.835 0 0 0 1.18 0 .835.835 0 0 0 0-1.18l-1.753-1.753a.266.266 0 0 1 0-.394l8.54-8.54a4.185 4.185 0 0 0 0-5.9l-.05-.05a4.16 4.16 0 0 0-2.95-1.218c-.2 0-.401.02-.6.048a4.17 4.17 0 0 0-1.17-3.552A4.16 4.16 0 0 0 13.85 0m0 3.333a.84.84 0 0 0-.59.245L6.275 10.56a4.186 4.186 0 0 0 0 5.902 4.186 4.186 0 0 0 5.902 0L19.16 9.48a.835.835 0 0 0 0-1.18.835.835 0 0 0-1.18 0l-6.985 6.984a2.49 2.49 0 0 1-3.54 0 2.49 2.49 0 0 1 0-3.54l6.983-6.985a.835.835 0 0 0 0-1.18.84.84 0 0 0-.59-.245',
        },
        child: [],
      },
    ],
  })(props);

export const SiClaudecode: IconType = (props) =>
  GenIcon({
    tag: 'svg',
    attr: { role: 'img', viewBox: '0 0 24 24' },
    child: [
      {
        tag: 'path',
        attr: {
          d: 'M21 10.5h3v3h-3v3h-1.5v3H18v-3h-1.5v3H15v-3H9v3H7.5v-3H6v3H4.5v-3H3v-3H0v-3h3v-6h18Zm-15 0h1.5v-3H6Zm10.5 0H18v-3h-1.5z',
        },
        child: [],
      },
    ],
  })(props);

// Drawn here, not taken from a set: there is no Flash mark in react-icons or Simple Icons.
// It follows the Lucide line style the other stand-in icons use (24px box, 2px round
// stroke, no fill), so it takes the chip colour and the gradient like them: a rounded
// square holding the italic script "f" of the Flash logo.
export const FlashIcon: IconType = (props) =>
  GenIcon({
    tag: 'svg',
    attr: {
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: '2',
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
    },
    child: [
      {
        tag: 'rect',
        attr: { x: '3', y: '3', width: '18', height: '18', rx: '4' },
        child: [],
      },
      {
        tag: 'path',
        attr: { d: 'M15.2 7.3C13.3 6.4 11.5 7.3 11 9.3L9.5 16.7' },
        child: [],
      },
      { tag: 'path', attr: { d: 'M8.9 12H14.6' }, child: [] },
    ],
  })(props);

// A capital A in the same Lucide line style (24px box, 2px round stroke, no fill), for Agile:
// the Agile Manifesto has no logo, so the initial stands in for it.
export const LetterAIcon: IconType = (props) =>
  GenIcon({
    tag: 'svg',
    attr: {
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: '2',
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
    },
    child: [
      { tag: 'path', attr: { d: 'M5 20L12 4L19 20' }, child: [] },
      { tag: 'path', attr: { d: 'M7.8 14H16.2' }, child: [] },
    ],
  })(props);
