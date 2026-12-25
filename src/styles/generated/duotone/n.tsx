import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  NIconLight,
  NIconRegular,
  NIconThin,
  NairaSignIconDefault,
  NairaSignIconLight,
  NairaSignIconRegular,
  NairaSignIconThin,
  NarwhalIconDefault,
  NarwhalIconLight,
  NarwhalIconRegular,
  NarwhalIconThin,
  NasIconDefault,
  NasIconLight,
  NasIconRegular,
  NasIconThin,
  NestingDollsIconDefault,
  NestingDollsIconLight,
  NestingDollsIconRegular,
  NestingDollsIconThin,
  NetworkWiredIconDefault,
  NetworkWiredIconLight,
  NetworkWiredIconRegular,
  NetworkWiredIconThin,
  NeuterIconDefault,
  NeuterIconLight,
  NeuterIconRegular,
  NeuterIconThin,
  NewspaperIconDefault,
  NewspaperIconLight,
  NewspaperIconRegular,
  NewspaperIconThin,
  NfcIconDefault,
  NfcIconLight,
  NfcIconRegular,
  NfcIconThin,
  NfcLockIconDefault,
  NfcLockIconLight,
  NfcLockIconRegular,
  NfcLockIconThin,
  NfcMagnifyingGlassIconDefault,
  NfcMagnifyingGlassIconLight,
  NfcMagnifyingGlassIconRegular,
  NfcMagnifyingGlassIconThin,
  NfcPenIconDefault,
  NfcPenIconLight,
  NfcPenIconRegular,
  NfcPenIconThin,
  NfcSignalIconDefault,
  NfcSignalIconLight,
  NfcSignalIconRegular,
  NfcSignalIconThin,
  NfcSlashIconDefault,
  NfcSlashIconLight,
  NfcSlashIconRegular,
  NfcSlashIconThin,
  NfcSymbolIconDefault,
  NfcSymbolIconLight,
  NfcSymbolIconRegular,
  NfcSymbolIconThin,
  NfcTrashIconDefault,
  NfcTrashIconLight,
  NfcTrashIconRegular,
  NfcTrashIconThin,
  NigiriIconDefault,
  NigiriIconLight,
  NigiriIconRegular,
  NigiriIconThin,
  NonBinaryIconDefault,
  NonBinaryIconLight,
  NonBinaryIconRegular,
  NonBinaryIconThin,
  NorwegianKroneSignIconDefault,
  NorwegianKroneSignIconLight,
  NorwegianKroneSignIconRegular,
  NorwegianKroneSignIconThin,
  NoseIconDefault,
  NoseIconLight,
  NoseIconRegular,
  NoseIconThin,
  NotEqualIconDefault,
  NotEqualIconLight,
  NotEqualIconRegular,
  NotEqualIconThin,
  NotdefIconDefault,
  NotdefIconLight,
  NotdefIconRegular,
  NotdefIconThin,
  NoteIconDefault,
  NoteIconLight,
  NoteIconRegular,
  NoteIconThin,
  NoteMedicalIconDefault,
  NoteMedicalIconLight,
  NoteMedicalIconRegular,
  NoteMedicalIconThin,
  NoteStickyIconDefault,
  NoteStickyIconLight,
  NoteStickyIconRegular,
  NoteStickyIconThin,
  NotebookIconDefault,
  NotebookIconLight,
  NotebookIconRegular,
  NotebookIconThin,
  NotesIconDefault,
  NotesIconLight,
  NotesIconRegular,
  NotesIconThin,
  NotesMedicalIconDefault,
  NotesMedicalIconLight,
  NotesMedicalIconRegular,
  NotesMedicalIconThin,
  NotesStickyIconDefault,
  NotesStickyIconLight,
  NotesStickyIconRegular,
  NotesStickyIconThin,
} from "../../../icons/static/duotone/n.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const NVariants = {
  "light": NIconLight,
  "regular": NIconRegular,
  "thin": NIconThin,
};

export const NIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NVariants[variant as keyof typeof NVariants]
      ?? NVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NIcon instead. */
export { NIcon as N };

const NairaSignVariants = {
  "default": NairaSignIconDefault,
  "light": NairaSignIconLight,
  "regular": NairaSignIconRegular,
  "thin": NairaSignIconThin,
};

export const NairaSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NairaSignVariants[variant as keyof typeof NairaSignVariants]
      ?? NairaSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NairaSignIcon instead. */
export { NairaSignIcon as NairaSign };

const NarwhalVariants = {
  "default": NarwhalIconDefault,
  "light": NarwhalIconLight,
  "regular": NarwhalIconRegular,
  "thin": NarwhalIconThin,
};

export const NarwhalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NarwhalVariants[variant as keyof typeof NarwhalVariants]
      ?? NarwhalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NarwhalIcon instead. */
export { NarwhalIcon as Narwhal };

const NasVariants = {
  "default": NasIconDefault,
  "light": NasIconLight,
  "regular": NasIconRegular,
  "thin": NasIconThin,
};

export const NasIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NasVariants[variant as keyof typeof NasVariants]
      ?? NasVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NasIcon instead. */
export { NasIcon as Nas };

const NestingDollsVariants = {
  "default": NestingDollsIconDefault,
  "light": NestingDollsIconLight,
  "regular": NestingDollsIconRegular,
  "thin": NestingDollsIconThin,
};

export const NestingDollsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NestingDollsVariants[variant as keyof typeof NestingDollsVariants]
      ?? NestingDollsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NestingDollsIcon instead. */
export { NestingDollsIcon as NestingDolls };

const NetworkWiredVariants = {
  "default": NetworkWiredIconDefault,
  "light": NetworkWiredIconLight,
  "regular": NetworkWiredIconRegular,
  "thin": NetworkWiredIconThin,
};

export const NetworkWiredIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NetworkWiredVariants[variant as keyof typeof NetworkWiredVariants]
      ?? NetworkWiredVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NetworkWiredIcon instead. */
export { NetworkWiredIcon as NetworkWired };

const NeuterVariants = {
  "default": NeuterIconDefault,
  "light": NeuterIconLight,
  "regular": NeuterIconRegular,
  "thin": NeuterIconThin,
};

export const NeuterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NeuterVariants[variant as keyof typeof NeuterVariants]
      ?? NeuterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NeuterIcon instead. */
export { NeuterIcon as Neuter };

const NewspaperVariants = {
  "default": NewspaperIconDefault,
  "light": NewspaperIconLight,
  "regular": NewspaperIconRegular,
  "thin": NewspaperIconThin,
};

export const NewspaperIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NewspaperVariants[variant as keyof typeof NewspaperVariants]
      ?? NewspaperVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NewspaperIcon instead. */
export { NewspaperIcon as Newspaper };

const NfcVariants = {
  "default": NfcIconDefault,
  "light": NfcIconLight,
  "regular": NfcIconRegular,
  "thin": NfcIconThin,
};

export const NfcIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NfcVariants[variant as keyof typeof NfcVariants]
      ?? NfcVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NfcIcon instead. */
export { NfcIcon as Nfc };

const NfcLockVariants = {
  "default": NfcLockIconDefault,
  "light": NfcLockIconLight,
  "regular": NfcLockIconRegular,
  "thin": NfcLockIconThin,
};

export const NfcLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NfcLockVariants[variant as keyof typeof NfcLockVariants]
      ?? NfcLockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NfcLockIcon instead. */
export { NfcLockIcon as NfcLock };

const NfcMagnifyingGlassVariants = {
  "default": NfcMagnifyingGlassIconDefault,
  "light": NfcMagnifyingGlassIconLight,
  "regular": NfcMagnifyingGlassIconRegular,
  "thin": NfcMagnifyingGlassIconThin,
};

export const NfcMagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NfcMagnifyingGlassVariants[variant as keyof typeof NfcMagnifyingGlassVariants]
      ?? NfcMagnifyingGlassVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NfcMagnifyingGlassIcon instead. */
export { NfcMagnifyingGlassIcon as NfcMagnifyingGlass };

const NfcPenVariants = {
  "default": NfcPenIconDefault,
  "light": NfcPenIconLight,
  "regular": NfcPenIconRegular,
  "thin": NfcPenIconThin,
};

export const NfcPenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NfcPenVariants[variant as keyof typeof NfcPenVariants]
      ?? NfcPenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NfcPenIcon instead. */
export { NfcPenIcon as NfcPen };

const NfcSignalVariants = {
  "default": NfcSignalIconDefault,
  "light": NfcSignalIconLight,
  "regular": NfcSignalIconRegular,
  "thin": NfcSignalIconThin,
};

export const NfcSignalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NfcSignalVariants[variant as keyof typeof NfcSignalVariants]
      ?? NfcSignalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NfcSignalIcon instead. */
export { NfcSignalIcon as NfcSignal };

const NfcSlashVariants = {
  "default": NfcSlashIconDefault,
  "light": NfcSlashIconLight,
  "regular": NfcSlashIconRegular,
  "thin": NfcSlashIconThin,
};

export const NfcSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NfcSlashVariants[variant as keyof typeof NfcSlashVariants]
      ?? NfcSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NfcSlashIcon instead. */
export { NfcSlashIcon as NfcSlash };

const NfcSymbolVariants = {
  "default": NfcSymbolIconDefault,
  "light": NfcSymbolIconLight,
  "regular": NfcSymbolIconRegular,
  "thin": NfcSymbolIconThin,
};

export const NfcSymbolIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NfcSymbolVariants[variant as keyof typeof NfcSymbolVariants]
      ?? NfcSymbolVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NfcSymbolIcon instead. */
export { NfcSymbolIcon as NfcSymbol };

const NfcTrashVariants = {
  "default": NfcTrashIconDefault,
  "light": NfcTrashIconLight,
  "regular": NfcTrashIconRegular,
  "thin": NfcTrashIconThin,
};

export const NfcTrashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NfcTrashVariants[variant as keyof typeof NfcTrashVariants]
      ?? NfcTrashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NfcTrashIcon instead. */
export { NfcTrashIcon as NfcTrash };

const NigiriVariants = {
  "default": NigiriIconDefault,
  "light": NigiriIconLight,
  "regular": NigiriIconRegular,
  "thin": NigiriIconThin,
};

export const NigiriIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NigiriVariants[variant as keyof typeof NigiriVariants]
      ?? NigiriVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NigiriIcon instead. */
export { NigiriIcon as Nigiri };

const NonBinaryVariants = {
  "default": NonBinaryIconDefault,
  "light": NonBinaryIconLight,
  "regular": NonBinaryIconRegular,
  "thin": NonBinaryIconThin,
};

export const NonBinaryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NonBinaryVariants[variant as keyof typeof NonBinaryVariants]
      ?? NonBinaryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NonBinaryIcon instead. */
export { NonBinaryIcon as NonBinary };

const NorwegianKroneSignVariants = {
  "default": NorwegianKroneSignIconDefault,
  "light": NorwegianKroneSignIconLight,
  "regular": NorwegianKroneSignIconRegular,
  "thin": NorwegianKroneSignIconThin,
};

export const NorwegianKroneSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NorwegianKroneSignVariants[variant as keyof typeof NorwegianKroneSignVariants]
      ?? NorwegianKroneSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NorwegianKroneSignIcon instead. */
export { NorwegianKroneSignIcon as NorwegianKroneSign };

const NoseVariants = {
  "default": NoseIconDefault,
  "light": NoseIconLight,
  "regular": NoseIconRegular,
  "thin": NoseIconThin,
};

export const NoseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NoseVariants[variant as keyof typeof NoseVariants]
      ?? NoseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NoseIcon instead. */
export { NoseIcon as Nose };

const NotEqualVariants = {
  "default": NotEqualIconDefault,
  "light": NotEqualIconLight,
  "regular": NotEqualIconRegular,
  "thin": NotEqualIconThin,
};

export const NotEqualIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NotEqualVariants[variant as keyof typeof NotEqualVariants]
      ?? NotEqualVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NotEqualIcon instead. */
export { NotEqualIcon as NotEqual };

const NotdefVariants = {
  "default": NotdefIconDefault,
  "light": NotdefIconLight,
  "regular": NotdefIconRegular,
  "thin": NotdefIconThin,
};

export const NotdefIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NotdefVariants[variant as keyof typeof NotdefVariants]
      ?? NotdefVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NotdefIcon instead. */
export { NotdefIcon as Notdef };

const NoteVariants = {
  "default": NoteIconDefault,
  "light": NoteIconLight,
  "regular": NoteIconRegular,
  "thin": NoteIconThin,
};

export const NoteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NoteVariants[variant as keyof typeof NoteVariants]
      ?? NoteVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NoteIcon instead. */
export { NoteIcon as Note };

const NoteMedicalVariants = {
  "default": NoteMedicalIconDefault,
  "light": NoteMedicalIconLight,
  "regular": NoteMedicalIconRegular,
  "thin": NoteMedicalIconThin,
};

export const NoteMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NoteMedicalVariants[variant as keyof typeof NoteMedicalVariants]
      ?? NoteMedicalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NoteMedicalIcon instead. */
export { NoteMedicalIcon as NoteMedical };

const NoteStickyVariants = {
  "default": NoteStickyIconDefault,
  "light": NoteStickyIconLight,
  "regular": NoteStickyIconRegular,
  "thin": NoteStickyIconThin,
};

export const NoteStickyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NoteStickyVariants[variant as keyof typeof NoteStickyVariants]
      ?? NoteStickyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NoteStickyIcon instead. */
export { NoteStickyIcon as NoteSticky };

const NotebookVariants = {
  "default": NotebookIconDefault,
  "light": NotebookIconLight,
  "regular": NotebookIconRegular,
  "thin": NotebookIconThin,
};

export const NotebookIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NotebookVariants[variant as keyof typeof NotebookVariants]
      ?? NotebookVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NotebookIcon instead. */
export { NotebookIcon as Notebook };

const NotesVariants = {
  "default": NotesIconDefault,
  "light": NotesIconLight,
  "regular": NotesIconRegular,
  "thin": NotesIconThin,
};

export const NotesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NotesVariants[variant as keyof typeof NotesVariants]
      ?? NotesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NotesIcon instead. */
export { NotesIcon as Notes };

const NotesMedicalVariants = {
  "default": NotesMedicalIconDefault,
  "light": NotesMedicalIconLight,
  "regular": NotesMedicalIconRegular,
  "thin": NotesMedicalIconThin,
};

export const NotesMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NotesMedicalVariants[variant as keyof typeof NotesMedicalVariants]
      ?? NotesMedicalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NotesMedicalIcon instead. */
export { NotesMedicalIcon as NotesMedical };

const NotesStickyVariants = {
  "default": NotesStickyIconDefault,
  "light": NotesStickyIconLight,
  "regular": NotesStickyIconRegular,
  "thin": NotesStickyIconThin,
};

export const NotesStickyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NotesStickyVariants[variant as keyof typeof NotesStickyVariants]
      ?? NotesStickyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NotesStickyIcon instead. */
export { NotesStickyIcon as NotesSticky };
