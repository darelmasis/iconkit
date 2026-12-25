import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  ImageIconDuoRegular,
  ImageIconFillRegular,
  ImageIconRegular,
  ImagesIconDuoRegular,
  ImagesIconFillRegular,
  ImagesIconRegular,
  InboxIconDuoRegular,
  InboxIconFillRegular,
  InboxIconRegular,
  ItalicIconDuoRegular,
  ItalicIconFillRegular,
  ItalicIconRegular,
} from "../../../icons/static/jelly/i.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const ImageVariants = {
  "duo-regular": ImageIconDuoRegular,
  "fill-regular": ImageIconFillRegular,
  "regular": ImageIconRegular,
};

export const ImageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ImageVariants[variant as keyof typeof ImageVariants]
      ?? ImageVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ImageIcon instead. */
export { ImageIcon as Image };

const ImagesVariants = {
  "duo-regular": ImagesIconDuoRegular,
  "fill-regular": ImagesIconFillRegular,
  "regular": ImagesIconRegular,
};

export const ImagesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ImagesVariants[variant as keyof typeof ImagesVariants]
      ?? ImagesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ImagesIcon instead. */
export { ImagesIcon as Images };

const InboxVariants = {
  "duo-regular": InboxIconDuoRegular,
  "fill-regular": InboxIconFillRegular,
  "regular": InboxIconRegular,
};

export const InboxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = InboxVariants[variant as keyof typeof InboxVariants]
      ?? InboxVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use InboxIcon instead. */
export { InboxIcon as Inbox };

const ItalicVariants = {
  "duo-regular": ItalicIconDuoRegular,
  "fill-regular": ItalicIconFillRegular,
  "regular": ItalicIconRegular,
};

export const ItalicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ItalicVariants[variant as keyof typeof ItalicVariants]
      ?? ItalicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ItalicIcon instead. */
export { ItalicIcon as Italic };
