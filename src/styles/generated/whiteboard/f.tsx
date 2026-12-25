import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  FaceFrownIconSemibold,
  FaceLaughIconSemibold,
  FaceMehIconSemibold,
  FaceSmileIconSemibold,
  FeatherIconSemibold,
  FileIconSemibold,
  FileCheckIconSemibold,
  FileMinusIconSemibold,
  FilePlusIconSemibold,
  FilesIconSemibold,
  FillIconSemibold,
  FilmIconSemibold,
  FilterIconSemibold,
  FireIconSemibold,
  FishIconSemibold,
  FlagIconSemibold,
  FloppyDiskIconSemibold,
  FlowerIconSemibold,
  FolderIconSemibold,
  FolderCheckIconSemibold,
  FolderMinusIconSemibold,
  FolderPlusIconSemibold,
  FoldersIconSemibold,
  FontIconSemibold,
  FontCaseIconSemibold,
  ForwardIconSemibold,
  ForwardStepIconSemibold,
  FrameIconSemibold,
} from "../../../icons/static/whiteboard/f.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const FaceFrownVariants = {
  "semibold": FaceFrownIconSemibold,
};

export const FaceFrownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceFrownVariants[variant as keyof typeof FaceFrownVariants]
      ?? FaceFrownVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceFrownIcon instead. */
export { FaceFrownIcon as FaceFrown };

const FaceLaughVariants = {
  "semibold": FaceLaughIconSemibold,
};

export const FaceLaughIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceLaughVariants[variant as keyof typeof FaceLaughVariants]
      ?? FaceLaughVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceLaughIcon instead. */
export { FaceLaughIcon as FaceLaugh };

const FaceMehVariants = {
  "semibold": FaceMehIconSemibold,
};

export const FaceMehIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceMehVariants[variant as keyof typeof FaceMehVariants]
      ?? FaceMehVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceMehIcon instead. */
export { FaceMehIcon as FaceMeh };

const FaceSmileVariants = {
  "semibold": FaceSmileIconSemibold,
};

export const FaceSmileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSmileVariants[variant as keyof typeof FaceSmileVariants]
      ?? FaceSmileVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSmileIcon instead. */
export { FaceSmileIcon as FaceSmile };

const FeatherVariants = {
  "semibold": FeatherIconSemibold,
};

export const FeatherIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FeatherVariants[variant as keyof typeof FeatherVariants]
      ?? FeatherVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FeatherIcon instead. */
export { FeatherIcon as Feather };

const FileVariants = {
  "semibold": FileIconSemibold,
};

export const FileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileVariants[variant as keyof typeof FileVariants]
      ?? FileVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileIcon instead. */
export { FileIcon as File };

const FileCheckVariants = {
  "semibold": FileCheckIconSemibold,
};

export const FileCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileCheckVariants[variant as keyof typeof FileCheckVariants]
      ?? FileCheckVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileCheckIcon instead. */
export { FileCheckIcon as FileCheck };

const FileMinusVariants = {
  "semibold": FileMinusIconSemibold,
};

export const FileMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileMinusVariants[variant as keyof typeof FileMinusVariants]
      ?? FileMinusVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileMinusIcon instead. */
export { FileMinusIcon as FileMinus };

const FilePlusVariants = {
  "semibold": FilePlusIconSemibold,
};

export const FilePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilePlusVariants[variant as keyof typeof FilePlusVariants]
      ?? FilePlusVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilePlusIcon instead. */
export { FilePlusIcon as FilePlus };

const FilesVariants = {
  "semibold": FilesIconSemibold,
};

export const FilesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilesVariants[variant as keyof typeof FilesVariants]
      ?? FilesVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilesIcon instead. */
export { FilesIcon as Files };

const FillVariants = {
  "semibold": FillIconSemibold,
};

export const FillIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FillVariants[variant as keyof typeof FillVariants]
      ?? FillVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FillIcon instead. */
export { FillIcon as Fill };

const FilmVariants = {
  "semibold": FilmIconSemibold,
};

export const FilmIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilmVariants[variant as keyof typeof FilmVariants]
      ?? FilmVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilmIcon instead. */
export { FilmIcon as Film };

const FilterVariants = {
  "semibold": FilterIconSemibold,
};

export const FilterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilterVariants[variant as keyof typeof FilterVariants]
      ?? FilterVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilterIcon instead. */
export { FilterIcon as Filter };

const FireVariants = {
  "semibold": FireIconSemibold,
};

export const FireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FireVariants[variant as keyof typeof FireVariants]
      ?? FireVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FireIcon instead. */
export { FireIcon as Fire };

const FishVariants = {
  "semibold": FishIconSemibold,
};

export const FishIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FishVariants[variant as keyof typeof FishVariants]
      ?? FishVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FishIcon instead. */
export { FishIcon as Fish };

const FlagVariants = {
  "semibold": FlagIconSemibold,
};

export const FlagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlagVariants[variant as keyof typeof FlagVariants]
      ?? FlagVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlagIcon instead. */
export { FlagIcon as Flag };

const FloppyDiskVariants = {
  "semibold": FloppyDiskIconSemibold,
};

export const FloppyDiskIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FloppyDiskVariants[variant as keyof typeof FloppyDiskVariants]
      ?? FloppyDiskVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FloppyDiskIcon instead. */
export { FloppyDiskIcon as FloppyDisk };

const FlowerVariants = {
  "semibold": FlowerIconSemibold,
};

export const FlowerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlowerVariants[variant as keyof typeof FlowerVariants]
      ?? FlowerVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlowerIcon instead. */
export { FlowerIcon as Flower };

const FolderVariants = {
  "semibold": FolderIconSemibold,
};

export const FolderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderVariants[variant as keyof typeof FolderVariants]
      ?? FolderVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderIcon instead. */
export { FolderIcon as Folder };

const FolderCheckVariants = {
  "semibold": FolderCheckIconSemibold,
};

export const FolderCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderCheckVariants[variant as keyof typeof FolderCheckVariants]
      ?? FolderCheckVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderCheckIcon instead. */
export { FolderCheckIcon as FolderCheck };

const FolderMinusVariants = {
  "semibold": FolderMinusIconSemibold,
};

export const FolderMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderMinusVariants[variant as keyof typeof FolderMinusVariants]
      ?? FolderMinusVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderMinusIcon instead. */
export { FolderMinusIcon as FolderMinus };

const FolderPlusVariants = {
  "semibold": FolderPlusIconSemibold,
};

export const FolderPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderPlusVariants[variant as keyof typeof FolderPlusVariants]
      ?? FolderPlusVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderPlusIcon instead. */
export { FolderPlusIcon as FolderPlus };

const FoldersVariants = {
  "semibold": FoldersIconSemibold,
};

export const FoldersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FoldersVariants[variant as keyof typeof FoldersVariants]
      ?? FoldersVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FoldersIcon instead. */
export { FoldersIcon as Folders };

const FontVariants = {
  "semibold": FontIconSemibold,
};

export const FontIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FontVariants[variant as keyof typeof FontVariants]
      ?? FontVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FontIcon instead. */
export { FontIcon as Font };

const FontCaseVariants = {
  "semibold": FontCaseIconSemibold,
};

export const FontCaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FontCaseVariants[variant as keyof typeof FontCaseVariants]
      ?? FontCaseVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FontCaseIcon instead. */
export { FontCaseIcon as FontCase };

const ForwardVariants = {
  "semibold": ForwardIconSemibold,
};

export const ForwardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ForwardVariants[variant as keyof typeof ForwardVariants]
      ?? ForwardVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ForwardIcon instead. */
export { ForwardIcon as Forward };

const ForwardStepVariants = {
  "semibold": ForwardStepIconSemibold,
};

export const ForwardStepIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ForwardStepVariants[variant as keyof typeof ForwardStepVariants]
      ?? ForwardStepVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ForwardStepIcon instead. */
export { ForwardStepIcon as ForwardStep };

const FrameVariants = {
  "semibold": FrameIconSemibold,
};

export const FrameIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FrameVariants[variant as keyof typeof FrameVariants]
      ?? FrameVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FrameIcon instead. */
export { FrameIcon as Frame };
