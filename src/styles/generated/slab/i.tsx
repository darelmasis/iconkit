import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  ImageIconDuoRegular,
  ImageIconPressDuoRegular,
  ImageIconPressRegular,
  ImageIconRegular,
  ImagesIconDuoRegular,
  ImagesIconPressDuoRegular,
  ImagesIconPressRegular,
  ImagesIconRegular,
  InboxIconDuoRegular,
  InboxIconPressDuoRegular,
  InboxIconPressRegular,
  InboxIconRegular,
} from "../../../icons/static/slab/i.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const ImageVariants = {
  "duo-regular": ImageIconDuoRegular,
  "press-duo-regular": ImageIconPressDuoRegular,
  "press-regular": ImageIconPressRegular,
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
  "press-duo-regular": ImagesIconPressDuoRegular,
  "press-regular": ImagesIconPressRegular,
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
  "press-duo-regular": InboxIconPressDuoRegular,
  "press-regular": InboxIconPressRegular,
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
