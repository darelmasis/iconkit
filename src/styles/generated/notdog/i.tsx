import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  ImageIconDuoSolid,
  ImageIconSolid,
  ImagesIconDuoSolid,
  ImagesIconSolid,
  InboxIconDuoSolid,
  InboxIconSolid,
} from "../../../icons/static/notdog/i.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const ImageVariants = {
  "duo-solid": ImageIconDuoSolid,
  "solid": ImageIconSolid,
};

export const ImageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ImageVariants[variant as keyof typeof ImageVariants]
      ?? ImageVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ImageIcon instead. */
export { ImageIcon as Image };

const ImagesVariants = {
  "duo-solid": ImagesIconDuoSolid,
  "solid": ImagesIconSolid,
};

export const ImagesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ImagesVariants[variant as keyof typeof ImagesVariants]
      ?? ImagesVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ImagesIcon instead. */
export { ImagesIcon as Images };

const InboxVariants = {
  "duo-solid": InboxIconDuoSolid,
  "solid": InboxIconSolid,
};

export const InboxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = InboxVariants[variant as keyof typeof InboxVariants]
      ?? InboxVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use InboxIcon instead. */
export { InboxIcon as Inbox };
