import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  ImageIconDuoSemibold,
  ImageIconFillSemibold,
  ImageIconSemibold,
  ImagesIconDuoSemibold,
  ImagesIconFillSemibold,
  ImagesIconSemibold,
  InboxIconDuoSemibold,
  InboxIconFillSemibold,
  InboxIconSemibold,
  ItalicIconDuoSemibold,
  ItalicIconFillSemibold,
  ItalicIconSemibold,
} from "../../../icons/static/utility/i.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const ImageVariants = {
  "duo-semibold": ImageIconDuoSemibold,
  "fill-semibold": ImageIconFillSemibold,
  "semibold": ImageIconSemibold,
};

export const ImageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ImageVariants[variant as keyof typeof ImageVariants]
      ?? ImageVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ImageIcon instead. */
export { ImageIcon as Image };

const ImagesVariants = {
  "duo-semibold": ImagesIconDuoSemibold,
  "fill-semibold": ImagesIconFillSemibold,
  "semibold": ImagesIconSemibold,
};

export const ImagesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ImagesVariants[variant as keyof typeof ImagesVariants]
      ?? ImagesVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ImagesIcon instead. */
export { ImagesIcon as Images };

const InboxVariants = {
  "duo-semibold": InboxIconDuoSemibold,
  "fill-semibold": InboxIconFillSemibold,
  "semibold": InboxIconSemibold,
};

export const InboxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = InboxVariants[variant as keyof typeof InboxVariants]
      ?? InboxVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use InboxIcon instead. */
export { InboxIcon as Inbox };

const ItalicVariants = {
  "duo-semibold": ItalicIconDuoSemibold,
  "fill-semibold": ItalicIconFillSemibold,
  "semibold": ItalicIconSemibold,
};

export const ItalicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ItalicVariants[variant as keyof typeof ItalicVariants]
      ?? ItalicVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ItalicIcon instead. */
export { ItalicIcon as Italic };
