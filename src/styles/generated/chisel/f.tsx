import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  FaceFrownIconRegular,
  FaceGrinIconRegular,
  FaceMehIconRegular,
  FaceSmileIconRegular,
  FileIconRegular,
  FilesIconRegular,
  FilmIconRegular,
  FilterIconRegular,
  FireIconRegular,
  FishIconRegular,
  FlagIconRegular,
  FlowerIconRegular,
  FolderIconRegular,
  FoldersIconRegular,
  FontIconRegular,
  ForwardIconRegular,
  ForwardStepIconRegular,
} from "../../../icons/static/chisel/f.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const FaceFrownVariants = {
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

const ForwardVariants = {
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
