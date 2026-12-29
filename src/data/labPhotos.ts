// Fotografie jsou doložené soubory v bakery404/bakery_lab (stav 29. 12. 2026).
// Přehledy ukazují vždy poslední upečenou verzi, nikoli plánovanou budoucí verzi.
// Názvy typu „Fotografie N“ neodhadují fázi pečení, pokud ji název souboru nepotvrzuje.
const RAW_BASE = 'https://raw.githubusercontent.com/bakery404/bakery_lab/main/experiments/';

export type LabPhoto = { file: string; label: string };
export type LabAlbum = { version: string; photos: LabPhoto[] };
export type LabPhotoCollection = {
  id: string;
  dir: string;
  preview: string;
  versions: LabAlbum[];
};

export const labPhotos: Record<string, LabPhotoCollection> = {
  "EXP-001": {
    "id": "EXP-001",
    "dir": "chocolate-blueberry",
    "preview": "v5.0/product.webp",
    "versions": [
      {
        "version": "v1.0",
        "photos": [
          {
            "file": "choco_1_0.jpeg",
            "label": "Fotografie 1"
          }
        ]
      },
      {
        "version": "v2.0",
        "photos": [
          {
            "file": "prebake_choco_2_0.jpeg",
            "label": "Před pečením"
          },
          {
            "file": "choco_2_0_1.jpeg",
            "label": "Fotografie 2"
          },
          {
            "file": "choco_2_0_2.jpeg",
            "label": "Fotografie 3"
          },
          {
            "file": "choco_2_0.jpeg",
            "label": "Fotografie 4"
          },
          {
            "file": "baked_choco_2_0_1.jpeg",
            "label": "Fotografie 5"
          },
          {
            "file": "baked_choco_2_0.jpeg",
            "label": "Fotografie 6"
          }
        ]
      },
      {
        "version": "v3.0",
        "photos": [
          {
            "file": "choco_3_0.jpeg",
            "label": "Fotografie 1"
          },
          {
            "file": "baked_choco_3_0_20_min_mark.jpeg",
            "label": "Kontrola po 20 minutách"
          }
        ]
      },
      {
        "version": "v4.0",
        "photos": [
          {
            "file": "choco_4_0_1.jpeg",
            "label": "Fotografie 1"
          },
          {
            "file": "choco_4_0.jpeg",
            "label": "Fotografie 2"
          }
        ]
      },
      {
        "version": "v5.0",
        "photos": [
          {
            "file": "preparation.webp",
            "label": "Příprava"
          },
          {
            "file": "whole-cake.webp",
            "label": "Celý koláč"
          },
          {
            "file": "after-25min-145c.webp",
            "label": "Kontrola po 25 minutách při 145 °C"
          },
          {
            "file": "after-40min.webp",
            "label": "Kontrola po 40 minutách"
          },
          {
            "file": "baked.webp",
            "label": "Archivní fotografie po pečení"
          },
          {
            "file": "product.webp",
            "label": "Produktová fotografie"
          }
        ]
      }
    ]
  },
  "EXP-002": {
    "id": "EXP-002",
    "dir": "honey-lemon",
    "preview": "v4.0/lemon_4_0.jpeg",
    "versions": [
      {
        "version": "v1.0",
        "photos": [
          {
            "file": "lemon_1_0_1.jpeg",
            "label": "Fotografie 1"
          },
          {
            "file": "lemon_1_0_2.jpeg",
            "label": "Fotografie 2"
          },
          {
            "file": "lemon_1_0.jpeg",
            "label": "Fotografie 3"
          },
          {
            "file": "baked_lemon_1_0_20min_mark.jpeg",
            "label": "Kontrola po 20 minutách"
          }
        ]
      },
      {
        "version": "v2.0",
        "photos": [
          {
            "file": "prebake:lemon_2_0.jpeg",
            "label": "Před pečením"
          },
          {
            "file": "lemon_2_0_final.jpeg",
            "label": "Fotografie 2"
          },
          {
            "file": "lemon_2_0.jpeg",
            "label": "Fotografie 3"
          },
          {
            "file": "baked_lemon_2_0_20min_mark_1.jpeg",
            "label": "Kontrola po 20 minutách"
          },
          {
            "file": "baked_lemon_2_0_20min_mark.jpeg",
            "label": "Kontrola po 20 minutách"
          },
          {
            "file": "baked_lemon_2_0_25min_mark.jpeg",
            "label": "Kontrola po 25 minutách"
          },
          {
            "file": "baked_lemon_2_0_29_min_mark.jpeg",
            "label": "Kontrola po 29 minutách"
          }
        ]
      },
      {
        "version": "v3.0",
        "photos": [
          {
            "file": "lemon_3_0.jpeg",
            "label": "Fotografie 1"
          },
          {
            "file": "baked_lemon_3_0_20min_mark.jpeg",
            "label": "Kontrola po 20 minutách"
          },
          {
            "file": "baked_lemon_3_0_25min_mark.jpeg",
            "label": "Kontrola po 25 minutách"
          },
          {
            "file": "baked_lemon_3_0_30min_mark.jpeg",
            "label": "Kontrola po 30 minutách"
          },
          {
            "file": "baked_lemon_3_0_35min_mark.jpeg",
            "label": "Kontrola po 35 minutách"
          }
        ]
      },
      {
        "version": "v4.0",
        "photos": [
          {
            "file": "lemon_4_0_1.jpeg",
            "label": "Fotografie 1"
          },
          {
            "file": "lemon_4_0_2.jpeg",
            "label": "Fotografie 2"
          },
          {
            "file": "lemon_4_0_3.jpeg",
            "label": "Fotografie 3"
          },
          {
            "file": "lemon_4_0.jpeg",
            "label": "Fotografie 4"
          },
          {
            "file": "baked_lemon_4_0_30min_mark.jpeg",
            "label": "Kontrola po 30 minutách"
          }
        ]
      }
    ]
  },
  "EXP-003": {
    "id": "EXP-003",
    "dir": "strawberry-vanilla",
    "preview": "v2.0/vanilla_strawberry_2_0.jpeg",
    "versions": [
      {
        "version": "v1.0",
        "photos": [
          {
            "file": "prebaked_vanilla_strawberry_1_0.jpeg",
            "label": "Před pečením"
          },
          {
            "file": "vanilla_strawberry_1_0_2.jpeg",
            "label": "Fotografie 2"
          },
          {
            "file": "vannila_strawberry_1_0_1.jpeg",
            "label": "Fotografie 3"
          },
          {
            "file": "vannila_strawberry_1_0.jpeg",
            "label": "Fotografie 4"
          },
          {
            "file": "baked_vanilla_strawberrry_1_0_20min_mark_1.jpeg",
            "label": "Kontrola po 20 minutách"
          },
          {
            "file": "baked_vanilla_strawberry_1_0_20min_mark.jpeg",
            "label": "Kontrola po 20 minutách"
          },
          {
            "file": "baked_vanilla_strawberry_1_0_35min_mark.jpeg",
            "label": "Kontrola po 35 minutách"
          }
        ]
      },
      {
        "version": "v2.0",
        "photos": [
          {
            "file": "prebaked_vanilla_strawberry_2_0.jpeg",
            "label": "Před pečením"
          },
          {
            "file": "vanilla_strawberry_2_0.jpeg",
            "label": "Fotografie 2"
          },
          {
            "file": "baked_vanilla_strawberry_2_0_30min_mark.jpeg",
            "label": "Kontrola po 30 minutách"
          },
          {
            "file": "baked_vanilla_strawberry_2_0_35min_mark.jpeg",
            "label": "Kontrola po 35 minutách"
          },
          {
            "file": "baked_vanilla_strawberry_2_0_40min_mark.jpeg",
            "label": "Kontrola po 40 minutách"
          }
        ]
      }
    ]
  },
  "EXP-004": {
    "id": "EXP-004",
    "dir": "banana-peanut",
    "preview": "v2.0/banana_2_0.jpeg",
    "versions": [
      {
        "version": "v1.0",
        "photos": [
          {
            "file": "prebaked_banana_1_0.jpeg",
            "label": "Před pečením"
          },
          {
            "file": "banana_1_0_1.jpeg",
            "label": "Fotografie 2"
          },
          {
            "file": "banana_1_0_2.jpeg",
            "label": "Fotografie 3"
          },
          {
            "file": "banana_1_0.jpeg",
            "label": "Fotografie 4"
          },
          {
            "file": "baked_banana_1_0_30min_mark.jpeg",
            "label": "Kontrola po 30 minutách"
          }
        ]
      },
      {
        "version": "v2.0",
        "photos": [
          {
            "file": "prebaked_banana_2_0.jpeg",
            "label": "Před pečením"
          },
          {
            "file": "banana_2_0.jpeg",
            "label": "Fotografie 2"
          },
          {
            "file": "baked_banana_2_0_31min_mark.jpeg",
            "label": "Kontrola po 31 minutách"
          },
          {
            "file": "baked_banana_2_0_39min_mark.jpeg",
            "label": "Kontrola po 39 minutách"
          }
        ]
      }
    ]
  },
  "EXP-005": {
    "id": "EXP-005",
    "dir": "orange-mandarin",
    "preview": "v2.0/orange_mandarin_2_0.jpeg",
    "versions": [
      {
        "version": "v1.0",
        "photos": [
          {
            "file": "prebaked_orange_mandarin_1_0.jpeg",
            "label": "Před pečením"
          },
          {
            "file": "orange_mandarin_1_0_2.jpeg",
            "label": "Fotografie 2"
          },
          {
            "file": "orange_mandarin_1_0_3.jpeg",
            "label": "Fotografie 3"
          },
          {
            "file": "orange_mandarin_1_0.jpeg",
            "label": "Fotografie 4"
          },
          {
            "file": "baked_orange_mandarin_1_0_30min.jpeg",
            "label": "Kontrola po 30 minutách"
          }
        ]
      },
      {
        "version": "v2.0",
        "photos": [
          {
            "file": "prebaked_orange_mandarin_2_0_1.jpeg",
            "label": "Před pečením"
          },
          {
            "file": "prebaked_orange_mandarin_2_0.jpeg",
            "label": "Před pečením"
          },
          {
            "file": "orange_mandarin_2_0_1.jpeg",
            "label": "Fotografie 3"
          },
          {
            "file": "orange_mandarin_2_0.jpeg",
            "label": "Fotografie 4"
          },
          {
            "file": "baked_orange_mandarin_2_0.jpeg",
            "label": "Fotografie 5"
          }
        ]
      }
    ]
  },
  "EXP-008": {
    "id": "EXP-008",
    "dir": "apple-pear",
    "preview": "v1.0/product.webp",
    "versions": [
      {
        "version": "v1.0",
        "photos": [
          {
            "file": "preparation.webp",
            "label": "Příprava"
          },
          {
            "file": "after-35min-145c.webp",
            "label": "Kontrola po 35 minutách při 145 °C"
          },
          {
            "file": "baked.webp",
            "label": "Archivní fotografie po pečení"
          },
          {
            "file": "product.webp",
            "label": "Produktová fotografie"
          }
        ]
      }
    ]
  }
};

export function labPhotoUrl(id: string, version: string, file: string): string {
  const collection = labPhotos[id];
  if (!collection) return '';
  return RAW_BASE + collection.dir + '/photos/' + encodeURIComponent(version) + '/' + encodeURIComponent(file);
}

export function labPreviewUrl(id: string): string | undefined {
  const collection = labPhotos[id];
  if (!collection) return undefined;
  const [version, ...fileParts] = collection.preview.split('/');
  return labPhotoUrl(id, version, fileParts.join('/'));
}


// Obchod rozlišuje reprezentativní produktové snímky od dokumentace průběhu.
// Dokud není produktový snímek pořízen, nepřejmenováváme dokumentační fotky na produktové.
export function shopCakePhotos(id: string): {
  product: {src: string; label: string}[];
  documentary: {src: string; label: string}[];
} {
  const collection = labPhotos[id];
  const album = collection?.versions.at(-1);
  if (!collection || !album) return {product: [], documentary: []};
  const product: {src: string; label: string}[] = [];
  const documentary: {src: string; label: string}[] = [];
  for (const photo of album.photos) {
    const item = {src: labPhotoUrl(id, album.version, photo.file), label: photo.label};
    if (photo.file.toLowerCase() === 'product.webp' || photo.label === 'Produktová fotografie') product.push(item);
    else documentary.push(item);
  }
  return {product, documentary};
}
