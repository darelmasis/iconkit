import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  ImageIconSolid,
  ImagesIconSolid,
  InboxIconSolid,
} from "../../../icons/static/vellum/i.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const ImageVariants = {
  "solid": ImageIconSolid,
};

export const ImageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ImageVariants[variant as keyof typeof ImageVariants]
      ?? ImageVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ImageIcon instead. */
export { ImageIcon as Image };

const ImagesVariants = {
  "solid": ImagesIconSolid,
};

export const ImagesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ImagesVariants[variant as keyof typeof ImagesVariants]
      ?? ImagesVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ImagesIcon instead. */
export { ImagesIcon as Images };

const InboxVariants = {
  "solid": InboxIconSolid,
};

export const InboxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = InboxVariants[variant as keyof typeof InboxVariants]
      ?? InboxVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use InboxIcon instead. */
export { InboxIcon as Inbox };
