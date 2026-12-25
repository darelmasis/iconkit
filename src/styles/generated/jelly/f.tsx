import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  FaceFrownIconDuoRegular,
  FaceFrownIconFillRegular,
  FaceFrownIconRegular,
  FaceGrinIconDuoRegular,
  FaceGrinIconFillRegular,
  FaceGrinIconRegular,
  FaceMehIconDuoRegular,
  FaceMehIconFillRegular,
  FaceMehIconRegular,
  FaceSmileIconDuoRegular,
  FaceSmileIconFillRegular,
  FaceSmileIconRegular,
  FileIconDuoRegular,
  FileIconFillRegular,
  FileIconRegular,
  FilesIconDuoRegular,
  FilesIconFillRegular,
  FilesIconRegular,
  FilmIconDuoRegular,
  FilmIconFillRegular,
  FilmIconRegular,
  FilterIconDuoRegular,
  FilterIconFillRegular,
  FilterIconRegular,
  FireIconDuoRegular,
  FireIconFillRegular,
  FireIconRegular,
  FishIconDuoRegular,
  FishIconFillRegular,
  FishIconRegular,
  FlagIconDuoRegular,
  FlagIconFillRegular,
  FlagIconRegular,
  FlowerIconDuoRegular,
  FlowerIconFillRegular,
  FlowerIconRegular,
  FolderIconDuoRegular,
  FolderIconFillRegular,
  FolderIconRegular,
  FoldersIconDuoRegular,
  FoldersIconFillRegular,
  FoldersIconRegular,
  FontIconDuoRegular,
  FontIconFillRegular,
  FontIconRegular,
  FontCaseIconDuoRegular,
  FontCaseIconFillRegular,
  FontCaseIconRegular,
  ForwardIconDuoRegular,
  ForwardIconFillRegular,
  ForwardIconRegular,
  ForwardStepIconDuoRegular,
  ForwardStepIconFillRegular,
  ForwardStepIconRegular,
} from "../../../icons/static/jelly/f.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const FaceFrownVariants = {
  "duo-regular": FaceFrownIconDuoRegular,
  "fill-regular": FaceFrownIconFillRegular,
  "regular": FaceFrownIconRegular,
};

export const FaceFrownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceFrownVariants[variant as keyof typeof FaceFrownVariants]
      ?? FaceFrownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceFrownIcon instead. */
export { FaceFrownIcon as FaceFrown };

const FaceGrinVariants = {
  "duo-regular": FaceGrinIconDuoRegular,
  "fill-regular": FaceGrinIconFillRegular,
  "regular": FaceGrinIconRegular,
};

export const FaceGrinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceGrinVariants[variant as keyof typeof FaceGrinVariants]
      ?? FaceGrinVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceGrinIcon instead. */
export { FaceGrinIcon as FaceGrin };

const FaceMehVariants = {
  "duo-regular": FaceMehIconDuoRegular,
  "fill-regular": FaceMehIconFillRegular,
  "regular": FaceMehIconRegular,
};

export const FaceMehIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceMehVariants[variant as keyof typeof FaceMehVariants]
      ?? FaceMehVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceMehIcon instead. */
export { FaceMehIcon as FaceMeh };

const FaceSmileVariants = {
  "duo-regular": FaceSmileIconDuoRegular,
  "fill-regular": FaceSmileIconFillRegular,
  "regular": FaceSmileIconRegular,
};

export const FaceSmileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSmileVariants[variant as keyof typeof FaceSmileVariants]
      ?? FaceSmileVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSmileIcon instead. */
export { FaceSmileIcon as FaceSmile };

const FileVariants = {
  "duo-regular": FileIconDuoRegular,
  "fill-regular": FileIconFillRegular,
  "regular": FileIconRegular,
};

export const FileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileVariants[variant as keyof typeof FileVariants]
      ?? FileVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileIcon instead. */
export { FileIcon as File };

const FilesVariants = {
  "duo-regular": FilesIconDuoRegular,
  "fill-regular": FilesIconFillRegular,
  "regular": FilesIconRegular,
};

export const FilesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilesVariants[variant as keyof typeof FilesVariants]
      ?? FilesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilesIcon instead. */
export { FilesIcon as Files };

const FilmVariants = {
  "duo-regular": FilmIconDuoRegular,
  "fill-regular": FilmIconFillRegular,
  "regular": FilmIconRegular,
};

export const FilmIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilmVariants[variant as keyof typeof FilmVariants]
      ?? FilmVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilmIcon instead. */
export { FilmIcon as Film };

const FilterVariants = {
  "duo-regular": FilterIconDuoRegular,
  "fill-regular": FilterIconFillRegular,
  "regular": FilterIconRegular,
};

export const FilterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilterVariants[variant as keyof typeof FilterVariants]
      ?? FilterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilterIcon instead. */
export { FilterIcon as Filter };

const FireVariants = {
  "duo-regular": FireIconDuoRegular,
  "fill-regular": FireIconFillRegular,
  "regular": FireIconRegular,
};

export const FireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FireVariants[variant as keyof typeof FireVariants]
      ?? FireVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FireIcon instead. */
export { FireIcon as Fire };

const FishVariants = {
  "duo-regular": FishIconDuoRegular,
  "fill-regular": FishIconFillRegular,
  "regular": FishIconRegular,
};

export const FishIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FishVariants[variant as keyof typeof FishVariants]
      ?? FishVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FishIcon instead. */
export { FishIcon as Fish };

const FlagVariants = {
  "duo-regular": FlagIconDuoRegular,
  "fill-regular": FlagIconFillRegular,
  "regular": FlagIconRegular,
};

export const FlagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlagVariants[variant as keyof typeof FlagVariants]
      ?? FlagVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlagIcon instead. */
export { FlagIcon as Flag };

const FlowerVariants = {
  "duo-regular": FlowerIconDuoRegular,
  "fill-regular": FlowerIconFillRegular,
  "regular": FlowerIconRegular,
};

export const FlowerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlowerVariants[variant as keyof typeof FlowerVariants]
      ?? FlowerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlowerIcon instead. */
export { FlowerIcon as Flower };

const FolderVariants = {
  "duo-regular": FolderIconDuoRegular,
  "fill-regular": FolderIconFillRegular,
  "regular": FolderIconRegular,
};

export const FolderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderVariants[variant as keyof typeof FolderVariants]
      ?? FolderVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderIcon instead. */
export { FolderIcon as Folder };

const FoldersVariants = {
  "duo-regular": FoldersIconDuoRegular,
  "fill-regular": FoldersIconFillRegular,
  "regular": FoldersIconRegular,
};

export const FoldersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FoldersVariants[variant as keyof typeof FoldersVariants]
      ?? FoldersVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FoldersIcon instead. */
export { FoldersIcon as Folders };

const FontVariants = {
  "duo-regular": FontIconDuoRegular,
  "fill-regular": FontIconFillRegular,
  "regular": FontIconRegular,
};

export const FontIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FontVariants[variant as keyof typeof FontVariants]
      ?? FontVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FontIcon instead. */
export { FontIcon as Font };

const FontCaseVariants = {
  "duo-regular": FontCaseIconDuoRegular,
  "fill-regular": FontCaseIconFillRegular,
  "regular": FontCaseIconRegular,
};

export const FontCaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FontCaseVariants[variant as keyof typeof FontCaseVariants]
      ?? FontCaseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FontCaseIcon instead. */
export { FontCaseIcon as FontCase };

const ForwardVariants = {
  "duo-regular": ForwardIconDuoRegular,
  "fill-regular": ForwardIconFillRegular,
  "regular": ForwardIconRegular,
};

export const ForwardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ForwardVariants[variant as keyof typeof ForwardVariants]
      ?? ForwardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ForwardIcon instead. */
export { ForwardIcon as Forward };

const ForwardStepVariants = {
  "duo-regular": ForwardStepIconDuoRegular,
  "fill-regular": ForwardStepIconFillRegular,
  "regular": ForwardStepIconRegular,
};

export const ForwardStepIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ForwardStepVariants[variant as keyof typeof ForwardStepVariants]
      ?? ForwardStepVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ForwardStepIcon instead. */
export { ForwardStepIcon as ForwardStep };
