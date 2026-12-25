import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  FaceFrownIconDuoSemibold,
  FaceFrownIconFillSemibold,
  FaceFrownIconSemibold,
  FaceLaughIconDuoSemibold,
  FaceLaughIconFillSemibold,
  FaceLaughIconSemibold,
  FaceMehIconDuoSemibold,
  FaceMehIconFillSemibold,
  FaceMehIconSemibold,
  FaceSmileIconDuoSemibold,
  FaceSmileIconFillSemibold,
  FaceSmileIconSemibold,
  FeatherIconDuoSemibold,
  FeatherIconFillSemibold,
  FeatherIconSemibold,
  FileIconDuoSemibold,
  FileIconFillSemibold,
  FileIconSemibold,
  FileCheckIconDuoSemibold,
  FileCheckIconFillSemibold,
  FileCheckIconSemibold,
  FileMinusIconDuoSemibold,
  FileMinusIconFillSemibold,
  FileMinusIconSemibold,
  FilePlusIconDuoSemibold,
  FilePlusIconFillSemibold,
  FilePlusIconSemibold,
  FilesIconDuoSemibold,
  FilesIconFillSemibold,
  FilesIconSemibold,
  FillIconDuoSemibold,
  FillIconFillSemibold,
  FillIconSemibold,
  FilmIconDuoSemibold,
  FilmIconFillSemibold,
  FilmIconSemibold,
  FilterIconDuoSemibold,
  FilterIconFillSemibold,
  FilterIconSemibold,
  FireIconDuoSemibold,
  FireIconFillSemibold,
  FireIconSemibold,
  FishIconDuoSemibold,
  FishIconFillSemibold,
  FishIconSemibold,
  FlagIconDuoSemibold,
  FlagIconFillSemibold,
  FlagIconSemibold,
  FloppyDiskIconDuoSemibold,
  FloppyDiskIconFillSemibold,
  FloppyDiskIconSemibold,
  FlowerIconDuoSemibold,
  FlowerIconFillSemibold,
  FlowerIconSemibold,
  FolderIconDuoSemibold,
  FolderIconFillSemibold,
  FolderIconSemibold,
  FolderCheckIconDuoSemibold,
  FolderCheckIconFillSemibold,
  FolderCheckIconSemibold,
  FolderMinusIconDuoSemibold,
  FolderMinusIconFillSemibold,
  FolderMinusIconSemibold,
  FolderPlusIconDuoSemibold,
  FolderPlusIconFillSemibold,
  FolderPlusIconSemibold,
  FoldersIconDuoSemibold,
  FoldersIconFillSemibold,
  FoldersIconSemibold,
  FontIconDuoSemibold,
  FontIconFillSemibold,
  FontIconSemibold,
  FontCaseIconDuoSemibold,
  FontCaseIconFillSemibold,
  FontCaseIconSemibold,
  ForwardIconDuoSemibold,
  ForwardIconFillSemibold,
  ForwardIconSemibold,
  ForwardStepIconDuoSemibold,
  ForwardStepIconFillSemibold,
  ForwardStepIconSemibold,
  FrameIconDuoSemibold,
  FrameIconFillSemibold,
  FrameIconSemibold,
} from "../../../icons/static/utility/f.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const FaceFrownVariants = {
  "duo-semibold": FaceFrownIconDuoSemibold,
  "fill-semibold": FaceFrownIconFillSemibold,
  "semibold": FaceFrownIconSemibold,
};

export const FaceFrownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceFrownVariants[variant as keyof typeof FaceFrownVariants]
      ?? FaceFrownVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceFrownIcon instead. */
export { FaceFrownIcon as FaceFrown };

const FaceLaughVariants = {
  "duo-semibold": FaceLaughIconDuoSemibold,
  "fill-semibold": FaceLaughIconFillSemibold,
  "semibold": FaceLaughIconSemibold,
};

export const FaceLaughIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceLaughVariants[variant as keyof typeof FaceLaughVariants]
      ?? FaceLaughVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceLaughIcon instead. */
export { FaceLaughIcon as FaceLaugh };

const FaceMehVariants = {
  "duo-semibold": FaceMehIconDuoSemibold,
  "fill-semibold": FaceMehIconFillSemibold,
  "semibold": FaceMehIconSemibold,
};

export const FaceMehIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceMehVariants[variant as keyof typeof FaceMehVariants]
      ?? FaceMehVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceMehIcon instead. */
export { FaceMehIcon as FaceMeh };

const FaceSmileVariants = {
  "duo-semibold": FaceSmileIconDuoSemibold,
  "fill-semibold": FaceSmileIconFillSemibold,
  "semibold": FaceSmileIconSemibold,
};

export const FaceSmileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSmileVariants[variant as keyof typeof FaceSmileVariants]
      ?? FaceSmileVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSmileIcon instead. */
export { FaceSmileIcon as FaceSmile };

const FeatherVariants = {
  "duo-semibold": FeatherIconDuoSemibold,
  "fill-semibold": FeatherIconFillSemibold,
  "semibold": FeatherIconSemibold,
};

export const FeatherIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FeatherVariants[variant as keyof typeof FeatherVariants]
      ?? FeatherVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FeatherIcon instead. */
export { FeatherIcon as Feather };

const FileVariants = {
  "duo-semibold": FileIconDuoSemibold,
  "fill-semibold": FileIconFillSemibold,
  "semibold": FileIconSemibold,
};

export const FileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileVariants[variant as keyof typeof FileVariants]
      ?? FileVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileIcon instead. */
export { FileIcon as File };

const FileCheckVariants = {
  "duo-semibold": FileCheckIconDuoSemibold,
  "fill-semibold": FileCheckIconFillSemibold,
  "semibold": FileCheckIconSemibold,
};

export const FileCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileCheckVariants[variant as keyof typeof FileCheckVariants]
      ?? FileCheckVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileCheckIcon instead. */
export { FileCheckIcon as FileCheck };

const FileMinusVariants = {
  "duo-semibold": FileMinusIconDuoSemibold,
  "fill-semibold": FileMinusIconFillSemibold,
  "semibold": FileMinusIconSemibold,
};

export const FileMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileMinusVariants[variant as keyof typeof FileMinusVariants]
      ?? FileMinusVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileMinusIcon instead. */
export { FileMinusIcon as FileMinus };

const FilePlusVariants = {
  "duo-semibold": FilePlusIconDuoSemibold,
  "fill-semibold": FilePlusIconFillSemibold,
  "semibold": FilePlusIconSemibold,
};

export const FilePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilePlusVariants[variant as keyof typeof FilePlusVariants]
      ?? FilePlusVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilePlusIcon instead. */
export { FilePlusIcon as FilePlus };

const FilesVariants = {
  "duo-semibold": FilesIconDuoSemibold,
  "fill-semibold": FilesIconFillSemibold,
  "semibold": FilesIconSemibold,
};

export const FilesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilesVariants[variant as keyof typeof FilesVariants]
      ?? FilesVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilesIcon instead. */
export { FilesIcon as Files };

const FillVariants = {
  "duo-semibold": FillIconDuoSemibold,
  "fill-semibold": FillIconFillSemibold,
  "semibold": FillIconSemibold,
};

export const FillIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FillVariants[variant as keyof typeof FillVariants]
      ?? FillVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FillIcon instead. */
export { FillIcon as Fill };

const FilmVariants = {
  "duo-semibold": FilmIconDuoSemibold,
  "fill-semibold": FilmIconFillSemibold,
  "semibold": FilmIconSemibold,
};

export const FilmIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilmVariants[variant as keyof typeof FilmVariants]
      ?? FilmVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilmIcon instead. */
export { FilmIcon as Film };

const FilterVariants = {
  "duo-semibold": FilterIconDuoSemibold,
  "fill-semibold": FilterIconFillSemibold,
  "semibold": FilterIconSemibold,
};

export const FilterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilterVariants[variant as keyof typeof FilterVariants]
      ?? FilterVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilterIcon instead. */
export { FilterIcon as Filter };

const FireVariants = {
  "duo-semibold": FireIconDuoSemibold,
  "fill-semibold": FireIconFillSemibold,
  "semibold": FireIconSemibold,
};

export const FireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FireVariants[variant as keyof typeof FireVariants]
      ?? FireVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FireIcon instead. */
export { FireIcon as Fire };

const FishVariants = {
  "duo-semibold": FishIconDuoSemibold,
  "fill-semibold": FishIconFillSemibold,
  "semibold": FishIconSemibold,
};

export const FishIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FishVariants[variant as keyof typeof FishVariants]
      ?? FishVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FishIcon instead. */
export { FishIcon as Fish };

const FlagVariants = {
  "duo-semibold": FlagIconDuoSemibold,
  "fill-semibold": FlagIconFillSemibold,
  "semibold": FlagIconSemibold,
};

export const FlagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlagVariants[variant as keyof typeof FlagVariants]
      ?? FlagVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlagIcon instead. */
export { FlagIcon as Flag };

const FloppyDiskVariants = {
  "duo-semibold": FloppyDiskIconDuoSemibold,
  "fill-semibold": FloppyDiskIconFillSemibold,
  "semibold": FloppyDiskIconSemibold,
};

export const FloppyDiskIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FloppyDiskVariants[variant as keyof typeof FloppyDiskVariants]
      ?? FloppyDiskVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FloppyDiskIcon instead. */
export { FloppyDiskIcon as FloppyDisk };

const FlowerVariants = {
  "duo-semibold": FlowerIconDuoSemibold,
  "fill-semibold": FlowerIconFillSemibold,
  "semibold": FlowerIconSemibold,
};

export const FlowerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlowerVariants[variant as keyof typeof FlowerVariants]
      ?? FlowerVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlowerIcon instead. */
export { FlowerIcon as Flower };

const FolderVariants = {
  "duo-semibold": FolderIconDuoSemibold,
  "fill-semibold": FolderIconFillSemibold,
  "semibold": FolderIconSemibold,
};

export const FolderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderVariants[variant as keyof typeof FolderVariants]
      ?? FolderVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderIcon instead. */
export { FolderIcon as Folder };

const FolderCheckVariants = {
  "duo-semibold": FolderCheckIconDuoSemibold,
  "fill-semibold": FolderCheckIconFillSemibold,
  "semibold": FolderCheckIconSemibold,
};

export const FolderCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderCheckVariants[variant as keyof typeof FolderCheckVariants]
      ?? FolderCheckVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderCheckIcon instead. */
export { FolderCheckIcon as FolderCheck };

const FolderMinusVariants = {
  "duo-semibold": FolderMinusIconDuoSemibold,
  "fill-semibold": FolderMinusIconFillSemibold,
  "semibold": FolderMinusIconSemibold,
};

export const FolderMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderMinusVariants[variant as keyof typeof FolderMinusVariants]
      ?? FolderMinusVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderMinusIcon instead. */
export { FolderMinusIcon as FolderMinus };

const FolderPlusVariants = {
  "duo-semibold": FolderPlusIconDuoSemibold,
  "fill-semibold": FolderPlusIconFillSemibold,
  "semibold": FolderPlusIconSemibold,
};

export const FolderPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderPlusVariants[variant as keyof typeof FolderPlusVariants]
      ?? FolderPlusVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderPlusIcon instead. */
export { FolderPlusIcon as FolderPlus };

const FoldersVariants = {
  "duo-semibold": FoldersIconDuoSemibold,
  "fill-semibold": FoldersIconFillSemibold,
  "semibold": FoldersIconSemibold,
};

export const FoldersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FoldersVariants[variant as keyof typeof FoldersVariants]
      ?? FoldersVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FoldersIcon instead. */
export { FoldersIcon as Folders };

const FontVariants = {
  "duo-semibold": FontIconDuoSemibold,
  "fill-semibold": FontIconFillSemibold,
  "semibold": FontIconSemibold,
};

export const FontIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FontVariants[variant as keyof typeof FontVariants]
      ?? FontVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FontIcon instead. */
export { FontIcon as Font };

const FontCaseVariants = {
  "duo-semibold": FontCaseIconDuoSemibold,
  "fill-semibold": FontCaseIconFillSemibold,
  "semibold": FontCaseIconSemibold,
};

export const FontCaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FontCaseVariants[variant as keyof typeof FontCaseVariants]
      ?? FontCaseVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FontCaseIcon instead. */
export { FontCaseIcon as FontCase };

const ForwardVariants = {
  "duo-semibold": ForwardIconDuoSemibold,
  "fill-semibold": ForwardIconFillSemibold,
  "semibold": ForwardIconSemibold,
};

export const ForwardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ForwardVariants[variant as keyof typeof ForwardVariants]
      ?? ForwardVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ForwardIcon instead. */
export { ForwardIcon as Forward };

const ForwardStepVariants = {
  "duo-semibold": ForwardStepIconDuoSemibold,
  "fill-semibold": ForwardStepIconFillSemibold,
  "semibold": ForwardStepIconSemibold,
};

export const ForwardStepIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ForwardStepVariants[variant as keyof typeof ForwardStepVariants]
      ?? ForwardStepVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ForwardStepIcon instead. */
export { ForwardStepIcon as ForwardStep };

const FrameVariants = {
  "duo-semibold": FrameIconDuoSemibold,
  "fill-semibold": FrameIconFillSemibold,
  "semibold": FrameIconSemibold,
};

export const FrameIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FrameVariants[variant as keyof typeof FrameVariants]
      ?? FrameVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FrameIcon instead. */
export { FrameIcon as Frame };
