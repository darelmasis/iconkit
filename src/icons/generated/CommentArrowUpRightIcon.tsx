import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentArrowUpRightIconLight as CommentArrowUpRightIconLightClassic, CommentArrowUpRightIconRegular as CommentArrowUpRightIconRegularClassic, CommentArrowUpRightIconSolid as CommentArrowUpRightIconSolidClassic, CommentArrowUpRightIconThin as CommentArrowUpRightIconThinClassic } from "../static/classic/c.js";
import { CommentArrowUpRightIconDefault as CommentArrowUpRightIconDefaultDuotone, CommentArrowUpRightIconLight as CommentArrowUpRightIconLightDuotone, CommentArrowUpRightIconRegular as CommentArrowUpRightIconRegularDuotone, CommentArrowUpRightIconThin as CommentArrowUpRightIconThinDuotone } from "../static/duotone/c.js";
import { CommentArrowUpRightIconLight as CommentArrowUpRightIconLightSharp, CommentArrowUpRightIconRegular as CommentArrowUpRightIconRegularSharp, CommentArrowUpRightIconSolid as CommentArrowUpRightIconSolidSharp, CommentArrowUpRightIconThin as CommentArrowUpRightIconThinSharp } from "../static/sharp/c.js";
import { CommentArrowUpRightIconLight as CommentArrowUpRightIconLightSharpDuotone, CommentArrowUpRightIconRegular as CommentArrowUpRightIconRegularSharpDuotone, CommentArrowUpRightIconSolid as CommentArrowUpRightIconSolidSharpDuotone, CommentArrowUpRightIconThin as CommentArrowUpRightIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentArrowUpRightIconLightClassic,
    "regular": CommentArrowUpRightIconRegularClassic,
    "solid": CommentArrowUpRightIconSolidClassic,
    "thin": CommentArrowUpRightIconThinClassic,
  },
  "duotone": {
    "default": CommentArrowUpRightIconDefaultDuotone,
    "light": CommentArrowUpRightIconLightDuotone,
    "regular": CommentArrowUpRightIconRegularDuotone,
    "thin": CommentArrowUpRightIconThinDuotone,
  },
  "sharp": {
    "light": CommentArrowUpRightIconLightSharp,
    "regular": CommentArrowUpRightIconRegularSharp,
    "solid": CommentArrowUpRightIconSolidSharp,
    "thin": CommentArrowUpRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentArrowUpRightIconLightSharpDuotone,
    "regular": CommentArrowUpRightIconRegularSharpDuotone,
    "solid": CommentArrowUpRightIconSolidSharpDuotone,
    "thin": CommentArrowUpRightIconThinSharpDuotone,
  },
};

export const CommentArrowUpRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
