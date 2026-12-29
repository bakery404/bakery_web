import { labPreviewUrl } from './labPhotos';

export const experiments = [
  { id: 'EXP-001', name: 'Čokoládovo-borůvkový', detail: 'Proteinový koláč · v1.0–v5.0 upečeny · další vývoj', status: 'Experimental', tone: 'blueberry', photo: labPreviewUrl('EXP-001'), href: '/laborator/exp-001' },
  { id: 'EXP-002', name: 'Medovo-citronový', detail: 'Citronová řada · naposledy testována v4.0 · v5.0 plánována', status: 'Experimental', tone: 'lemon', photo: labPreviewUrl('EXP-002'), href: '/laborator/exp-002' },
  { id: 'EXP-003', name: 'Jahodovo-vanilkový', detail: 'Verze 2.0 chuťově 10/10 · struktura ve vývoji', status: 'Experimental', tone: 'strawberry', photo: labPreviewUrl('EXP-003'), href: '/laborator/exp-003' },
  { id: 'EXP-004', name: 'Banánovo-arašídový', detail: 'Dvě upečené verze · ladění banánové chuti', status: 'Experimental', tone: 'peanut', photo: labPreviewUrl('EXP-004'), href: '/laborator/exp-004' },
  { id: 'EXP-005', name: 'Pomerančovo-mandarinkový', detail: 'Krupicový experiment · v1.0 a v2.0 upečeny, obě chuťově neúspěšné', status: 'Experimental', tone: 'orange', photo: labPreviewUrl('EXP-005'), href: '/laborator/exp-005' },
  { id: 'EXP-006', name: 'Kokosovo-ananasový', detail: 'Návrh v1.0 · zatím nepečeno, bez výsledků', status: 'Plánováno', tone: 'orange', href: '/laborator/exp-006' },
  { id: 'EXP-007', name: 'Matcha-malinový', detail: 'Návrh v1.0 · zatím nepečeno, bez výsledků', status: 'Plánováno', tone: 'strawberry', href: '/laborator/exp-007' },
  { id: 'EXP-008', name: 'Jablečno-hruškový', detail: 'Tvarohový ovocný koláč · v1.0 upečena 24. 12. 2026 · chuťové hodnocení čeká', status: 'Experimental', tone: 'apple-pear', photo: labPreviewUrl('EXP-008'), href: '/laborator/exp-008' },
];
