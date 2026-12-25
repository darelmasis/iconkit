import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  FaceFrownIconDuoSolid,
  FaceFrownIconSolid,
  FaceGrinIconDuoSolid,
  FaceGrinIconSolid,
  FaceMehIconDuoSolid,
  FaceMehIconSolid,
  FaceSmileIconDuoSolid,
  FaceSmileIconSolid,
  FileIconDuoSolid,
  FileIconSolid,
  FilesIconDuoSolid,
  FilesIconSolid,
  FilmIconDuoSolid,
  FilmIconSolid,
  FilterIconDuoSolid,
  FilterIconSolid,
  FireIconDuoSolid,
  FireIconSolid,
  FishIconDuoSolid,
  FishIconSolid,
  FlagIconDuoSolid,
  FlagIconSolid,
  FlowerIconDuoSolid,
  FlowerIconSolid,
  FolderIconDuoSolid,
  FolderIconSolid,
  FoldersIconDuoSolid,
  FoldersIconSolid,
  FontIconDuoSolid,
  FontIconSolid,
  ForwardIconDuoSolid,
  ForwardIconSolid,
  ForwardStepIconDuoSolid,
  ForwardStepIconSolid,
} from "../../../icons/static/notdog/f.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const FaceFrownVariants = {
  "duo-solid": FaceFrownIconDuoSolid,
  "solid": FaceFrownIconSolid,
};

export const FaceFrownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceFrownVariants[variant as keyof typeof FaceFrownVariants]
      ?? FaceFrownVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceFrownIcon instead. */
export { FaceFrownIcon as FaceFrown };

const FaceGrinVariants = {
  "duo-solid": FaceGrinIconDuoSolid,
  "solid": FaceGrinIconSolid,
};

export const FaceGrinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceGrinVariants[variant as keyof typeof FaceGrinVariants]
      ?? FaceGrinVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceGrinIcon instead. */
export { FaceGrinIcon as FaceGrin };

const FaceMehVariants = {
  "duo-solid": FaceMehIconDuoSolid,
  "solid": FaceMehIconSolid,
};

export const FaceMehIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceMehVariants[variant as keyof typeof FaceMehVariants]
      ?? FaceMehVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceMehIcon instead. */
export { FaceMehIcon as FaceMeh };

const FaceSmileVariants = {
  "duo-solid": FaceSmileIconDuoSolid,
  "solid": FaceSmileIconSolid,
};

export const FaceSmileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FaceSmileVariants[variant as keyof typeof FaceSmileVariants]
      ?? FaceSmileVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FaceSmileIcon instead. */
export { FaceSmileIcon as FaceSmile };

const FileVariants = {
  "duo-solid": FileIconDuoSolid,
  "solid": FileIconSolid,
};

export const FileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FileVariants[variant as keyof typeof FileVariants]
      ?? FileVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FileIcon instead. */
export { FileIcon as File };

const FilesVariants = {
  "duo-solid": FilesIconDuoSolid,
  "solid": FilesIconSolid,
};

export const FilesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilesVariants[variant as keyof typeof FilesVariants]
      ?? FilesVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilesIcon instead. */
export { FilesIcon as Files };

const FilmVariants = {
  "duo-solid": FilmIconDuoSolid,
  "solid": FilmIconSolid,
};

export const FilmIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilmVariants[variant as keyof typeof FilmVariants]
      ?? FilmVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilmIcon instead. */
export { FilmIcon as Film };

const FilterVariants = {
  "duo-solid": FilterIconDuoSolid,
  "solid": FilterIconSolid,
};

export const FilterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FilterVariants[variant as keyof typeof FilterVariants]
      ?? FilterVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FilterIcon instead. */
export { FilterIcon as Filter };

const FireVariants = {
  "duo-solid": FireIconDuoSolid,
  "solid": FireIconSolid,
};

export const FireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FireVariants[variant as keyof typeof FireVariants]
      ?? FireVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FireIcon instead. */
export { FireIcon as Fire };

const FishVariants = {
  "duo-solid": FishIconDuoSolid,
  "solid": FishIconSolid,
};

export const FishIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FishVariants[variant as keyof typeof FishVariants]
      ?? FishVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FishIcon instead. */
export { FishIcon as Fish };

const FlagVariants = {
  "duo-solid": FlagIconDuoSolid,
  "solid": FlagIconSolid,
};

export const FlagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlagVariants[variant as keyof typeof FlagVariants]
      ?? FlagVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlagIcon instead. */
export { FlagIcon as Flag };

const FlowerVariants = {
  "duo-solid": FlowerIconDuoSolid,
  "solid": FlowerIconSolid,
};

export const FlowerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FlowerVariants[variant as keyof typeof FlowerVariants]
      ?? FlowerVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FlowerIcon instead. */
export { FlowerIcon as Flower };

const FolderVariants = {
  "duo-solid": FolderIconDuoSolid,
  "solid": FolderIconSolid,
};

export const FolderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FolderVariants[variant as keyof typeof FolderVariants]
      ?? FolderVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FolderIcon instead. */
export { FolderIcon as Folder };

const FoldersVariants = {
  "duo-solid": FoldersIconDuoSolid,
  "solid": FoldersIconSolid,
};

export const FoldersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FoldersVariants[variant as keyof typeof FoldersVariants]
      ?? FoldersVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FoldersIcon instead. */
export { FoldersIcon as Folders };

const FontVariants = {
  "duo-solid": FontIconDuoSolid,
  "solid": FontIconSolid,
};

export const FontIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = FontVariants[variant as keyof typeof FontVariants]
      ?? FontVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use FontIcon instead. */
export { FontIcon as Font };

const ForwardVariants = {
  "duo-solid": ForwardIconDuoSolid,
  "solid": ForwardIconSolid,
};

export const ForwardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ForwardVariants[variant as keyof typeof ForwardVariants]
      ?? ForwardVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ForwardIcon instead. */
export { ForwardIcon as Forward };

const ForwardStepVariants = {
  "duo-solid": ForwardStepIconDuoSolid,
  "solid": ForwardStepIconSolid,
};

export const ForwardStepIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ForwardStepVariants[variant as keyof typeof ForwardStepVariants]
      ?? ForwardStepVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ForwardStepIcon instead. */
export { ForwardStepIcon as ForwardStep };
