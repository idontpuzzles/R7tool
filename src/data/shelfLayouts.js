import shelf1huImg from '../assets/shelves/R7_1HU_Shelf.webp';
import shelf3huImg from '../assets/shelves/R7_3HU_Shelf.webp';
import shelf7huImg from '../assets/shelves/R7_7HU_Shelf.webp';
import shelf9huImg from '../assets/shelves/R7_9HU_Shelf.webp';
import shelf12huImg from '../assets/shelves/R7_12HU_Shelf.webp';

import card2twcc from '../assets/cards/2twcc.webp';
import card2wcc from '../assets/cards/2wcc.webp';
import card4wcc from '../assets/cards/4wcc.webp';
import card9tce from '../assets/cards/9tce.webp';
import card10tce from '../assets/cards/10tce.webp';
import card10tceEnc from '../assets/cards/10tce_encrypted.webp';
import card16tcc from '../assets/cards/16tcc.webp';
import cardWcc100g from '../assets/cards/wcc_pcn_100g.webp';
import cardWcc100gb from '../assets/cards/wcc_pcn_100gb.webp';
import cardWccAes100gb from '../assets/cards/wcc_pcn_aes100gb.webp';
import cardMaB5lt from '../assets/cards/ma_b5lt.webp';

function buildVerticalSlots(slotIds, imgW, imgH, xStart, xEnd, yTop, yBottom) {
    const pitch = (xEnd - xStart) / slotIds.length;
    const top = (yTop / imgH) * 100;
    const height = ((yBottom - yTop) / imgH) * 100;
    const width = (pitch / imgW) * 100;

    return slotIds.map((id, i) => ({
        id,
        left: ((xStart + i * pitch) / imgW) * 100,
        top,
        width,
        height
    }));
}

function buildHorizontalRect(id, imgW, imgH, x0, x1, y0, y1) {
    return {
        id,
        left: (x0 / imgW) * 100,
        top: (y0 / imgH) * 100,
        width: ((x1 - x0) / imgW) * 100,
        height: ((y1 - y0) / imgH) * 100
    };
}

const slots3to18 = Array.from({ length: 16 }, (_, i) => (i + 3).toString());
const slots1to20 = Array.from({ length: 20 }, (_, i) => (i + 1).toString());

export const shelfLayouts = {
    '1HU': {
        image: shelf1huImg,
        width: 1024,
        height: 88,
        orientation: 'horizontal',
        maxWidthClass: 'max-w-[1024px]',
        slots: [
            buildHorizontalRect('2', 1024, 88, 431, 895, 3, 42),
            buildHorizontalRect('1', 1024, 88, 431, 895, 43, 82)
        ]
    },
    '3HU': {
        image: shelf3huImg,
        width: 1024,
        height: 275,
        orientation: 'horizontal',
        maxWidthClass: 'max-w-[1024px]',
        slots: [
            buildHorizontalRect('4', 1024, 275, 260, 771, 99, 139),
            buildHorizontalRect('3', 1024, 275, 260, 771, 142, 182),
            buildHorizontalRect('2', 1024, 275, 260, 771, 185, 226),
            buildHorizontalRect('1', 1024, 275, 260, 771, 229, 270)
        ]
    },
    '7HU': {
        image: shelf7huImg,
        width: 1024,
        height: 645,
        orientation: 'vertical',
        maxWidthClass: 'max-w-[920px]',
        slots: buildVerticalSlots(slots3to18, 1024, 645, 191, 879, 93, 554)
    },
    '9HU': {
        image: shelf9huImg,
        width: 1024,
        height: 829,
        orientation: 'vertical',
        maxWidthClass: 'max-w-[860px]',
        slots: buildVerticalSlots(slots3to18, 1024, 829, 190, 880, 248, 710)
    },
    '12HU': {
        image: shelf12huImg,
        width: 945,
        height: 1024,
        orientation: 'vertical',
        maxWidthClass: 'max-w-[720px]',
        slots: buildVerticalSlots(slots1to20, 945, 1024, 96, 892, 253, 721)
    }
};

export const cardImages = {
    '2TWCC-PCN-2G7U': { src: card2twcc, orientation: 'vertical' },
    '2WCC-PCN-10G': { src: card2wcc, orientation: 'vertical' },
    '4WCC-PCN-10G': { src: card4wcc, orientation: 'vertical' },
    '9TCE-PCN-10GU+AES10G-F': { src: card9tce, orientation: 'vertical' },
    '10TCE-PCN-16GU+100G': { src: card10tce, orientation: 'vertical' },
    '10TCE-PCN-16GU+AES100G-F': { src: card10tceEnc, orientation: 'vertical' },
    '16TCC-PCN-4GUS+10G': { src: card16tcc, orientation: 'vertical' },
    'WCC-PCN-100G': { src: cardWcc100g, orientation: 'vertical' },
    'WCC-PCN-100GB': { src: cardWcc100gb, orientation: 'vertical' },
    'WCC-PCN-AES100GB-F': { src: cardWccAes100gb, orientation: 'vertical' },
    'MA-B5LT': { src: cardMaB5lt, orientation: 'horizontal' }
};
