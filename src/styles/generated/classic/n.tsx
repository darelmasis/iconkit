import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  NIconLight,
  NIconRegular,
  NIconSolid,
  NIconThin,
  NairaSignIconLight,
  NairaSignIconRegular,
  NairaSignIconSolid,
  NairaSignIconThin,
  NarwhalIconLight,
  NarwhalIconRegular,
  NarwhalIconSolid,
  NarwhalIconThin,
  NasIconLight,
  NasIconRegular,
  NasIconSolid,
  NasIconThin,
  NestingDollsIconLight,
  NestingDollsIconRegular,
  NestingDollsIconSolid,
  NestingDollsIconThin,
  NetworkWiredIconLight,
  NetworkWiredIconRegular,
  NetworkWiredIconSolid,
  NetworkWiredIconThin,
  NeuterIconLight,
  NeuterIconRegular,
  NeuterIconSolid,
  NeuterIconThin,
  NewspaperIconLight,
  NewspaperIconRegular,
  NewspaperIconSolid,
  NewspaperIconThin,
  NfcIconLight,
  NfcIconRegular,
  NfcIconSolid,
  NfcIconThin,
  NfcLockIconLight,
  NfcLockIconRegular,
  NfcLockIconSolid,
  NfcLockIconThin,
  NfcMagnifyingGlassIconLight,
  NfcMagnifyingGlassIconRegular,
  NfcMagnifyingGlassIconSolid,
  NfcMagnifyingGlassIconThin,
  NfcPenIconLight,
  NfcPenIconRegular,
  NfcPenIconSolid,
  NfcPenIconThin,
  NfcSignalIconLight,
  NfcSignalIconRegular,
  NfcSignalIconSolid,
  NfcSignalIconThin,
  NfcSlashIconLight,
  NfcSlashIconRegular,
  NfcSlashIconSolid,
  NfcSlashIconThin,
  NfcSymbolIconLight,
  NfcSymbolIconRegular,
  NfcSymbolIconSolid,
  NfcSymbolIconThin,
  NfcTrashIconLight,
  NfcTrashIconRegular,
  NfcTrashIconSolid,
  NfcTrashIconThin,
  NigiriIconLight,
  NigiriIconRegular,
  NigiriIconSolid,
  NigiriIconThin,
  NonBinaryIconLight,
  NonBinaryIconRegular,
  NonBinaryIconSolid,
  NonBinaryIconThin,
  NorwegianKroneSignIconLight,
  NorwegianKroneSignIconRegular,
  NorwegianKroneSignIconSolid,
  NorwegianKroneSignIconThin,
  NoseIconLight,
  NoseIconRegular,
  NoseIconSolid,
  NoseIconThin,
  NotEqualIconLight,
  NotEqualIconRegular,
  NotEqualIconSolid,
  NotEqualIconThin,
  NotdefIconLight,
  NotdefIconRegular,
  NotdefIconSolid,
  NotdefIconThin,
  NoteIconLight,
  NoteIconRegular,
  NoteIconSolid,
  NoteIconThin,
  NoteMedicalIconLight,
  NoteMedicalIconRegular,
  NoteMedicalIconSolid,
  NoteMedicalIconThin,
  NoteStickyIconLight,
  NoteStickyIconRegular,
  NoteStickyIconSolid,
  NoteStickyIconThin,
  NotebookIconLight,
  NotebookIconRegular,
  NotebookIconSolid,
  NotebookIconThin,
  NotesIconLight,
  NotesIconRegular,
  NotesIconSolid,
  NotesIconThin,
  NotesMedicalIconLight,
  NotesMedicalIconRegular,
  NotesMedicalIconSolid,
  NotesMedicalIconThin,
  NotesStickyIconLight,
  NotesStickyIconRegular,
  NotesStickyIconSolid,
  NotesStickyIconThin,
} from "../../../icons/static/classic/n.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const NVariants = {
  "light": NIconLight,
  "regular": NIconRegular,
  "solid": NIconSolid,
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
  "light": NairaSignIconLight,
  "regular": NairaSignIconRegular,
  "solid": NairaSignIconSolid,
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
  "light": NarwhalIconLight,
  "regular": NarwhalIconRegular,
  "solid": NarwhalIconSolid,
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
  "light": NasIconLight,
  "regular": NasIconRegular,
  "solid": NasIconSolid,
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
  "light": NestingDollsIconLight,
  "regular": NestingDollsIconRegular,
  "solid": NestingDollsIconSolid,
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
  "light": NetworkWiredIconLight,
  "regular": NetworkWiredIconRegular,
  "solid": NetworkWiredIconSolid,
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
  "light": NeuterIconLight,
  "regular": NeuterIconRegular,
  "solid": NeuterIconSolid,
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
  "light": NewspaperIconLight,
  "regular": NewspaperIconRegular,
  "solid": NewspaperIconSolid,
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
  "light": NfcIconLight,
  "regular": NfcIconRegular,
  "solid": NfcIconSolid,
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
  "light": NfcLockIconLight,
  "regular": NfcLockIconRegular,
  "solid": NfcLockIconSolid,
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
  "light": NfcMagnifyingGlassIconLight,
  "regular": NfcMagnifyingGlassIconRegular,
  "solid": NfcMagnifyingGlassIconSolid,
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
  "light": NfcPenIconLight,
  "regular": NfcPenIconRegular,
  "solid": NfcPenIconSolid,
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
  "light": NfcSignalIconLight,
  "regular": NfcSignalIconRegular,
  "solid": NfcSignalIconSolid,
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
  "light": NfcSlashIconLight,
  "regular": NfcSlashIconRegular,
  "solid": NfcSlashIconSolid,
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
  "light": NfcSymbolIconLight,
  "regular": NfcSymbolIconRegular,
  "solid": NfcSymbolIconSolid,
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
  "light": NfcTrashIconLight,
  "regular": NfcTrashIconRegular,
  "solid": NfcTrashIconSolid,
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
  "light": NigiriIconLight,
  "regular": NigiriIconRegular,
  "solid": NigiriIconSolid,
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
  "light": NonBinaryIconLight,
  "regular": NonBinaryIconRegular,
  "solid": NonBinaryIconSolid,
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
  "light": NorwegianKroneSignIconLight,
  "regular": NorwegianKroneSignIconRegular,
  "solid": NorwegianKroneSignIconSolid,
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
  "light": NoseIconLight,
  "regular": NoseIconRegular,
  "solid": NoseIconSolid,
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
  "light": NotEqualIconLight,
  "regular": NotEqualIconRegular,
  "solid": NotEqualIconSolid,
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
  "light": NotdefIconLight,
  "regular": NotdefIconRegular,
  "solid": NotdefIconSolid,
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
  "light": NoteIconLight,
  "regular": NoteIconRegular,
  "solid": NoteIconSolid,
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
  "light": NoteMedicalIconLight,
  "regular": NoteMedicalIconRegular,
  "solid": NoteMedicalIconSolid,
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
  "light": NoteStickyIconLight,
  "regular": NoteStickyIconRegular,
  "solid": NoteStickyIconSolid,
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
  "light": NotebookIconLight,
  "regular": NotebookIconRegular,
  "solid": NotebookIconSolid,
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
  "light": NotesIconLight,
  "regular": NotesIconRegular,
  "solid": NotesIconSolid,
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
  "light": NotesMedicalIconLight,
  "regular": NotesMedicalIconRegular,
  "solid": NotesMedicalIconSolid,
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
  "light": NotesStickyIconLight,
  "regular": NotesStickyIconRegular,
  "solid": NotesStickyIconSolid,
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
