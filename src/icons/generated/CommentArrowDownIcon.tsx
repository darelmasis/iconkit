import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentArrowDownIconLight as CommentArrowDownIconLightClassic, CommentArrowDownIconRegular as CommentArrowDownIconRegularClassic, CommentArrowDownIconSolid as CommentArrowDownIconSolidClassic, CommentArrowDownIconThin as CommentArrowDownIconThinClassic } from "../static/classic/c.js";
import { CommentArrowDownIconDefault as CommentArrowDownIconDefaultDuotone, CommentArrowDownIconLight as CommentArrowDownIconLightDuotone, CommentArrowDownIconRegular as CommentArrowDownIconRegularDuotone, CommentArrowDownIconThin as CommentArrowDownIconThinDuotone } from "../static/duotone/c.js";
import { CommentArrowDownIconLight as CommentArrowDownIconLightSharp, CommentArrowDownIconRegular as CommentArrowDownIconRegularSharp, CommentArrowDownIconSolid as CommentArrowDownIconSolidSharp, CommentArrowDownIconThin as CommentArrowDownIconThinSharp } from "../static/sharp/c.js";
import { CommentArrowDownIconLight as CommentArrowDownIconLightSharpDuotone, CommentArrowDownIconRegular as CommentArrowDownIconRegularSharpDuotone, CommentArrowDownIconSolid as CommentArrowDownIconSolidSharpDuotone, CommentArrowDownIconThin as CommentArrowDownIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentArrowDownIconLightClassic,
    "regular": CommentArrowDownIconRegularClassic,
    "solid": CommentArrowDownIconSolidClassic,
    "thin": CommentArrowDownIconThinClassic,
  },
  "duotone": {
    "default": CommentArrowDownIconDefaultDuotone,
    "light": CommentArrowDownIconLightDuotone,
    "regular": CommentArrowDownIconRegularDuotone,
    "thin": CommentArrowDownIconThinDuotone,
  },
  "sharp": {
    "light": CommentArrowDownIconLightSharp,
    "regular": CommentArrowDownIconRegularSharp,
    "solid": CommentArrowDownIconSolidSharp,
    "thin": CommentArrowDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentArrowDownIconLightSharpDuotone,
    "regular": CommentArrowDownIconRegularSharpDuotone,
    "solid": CommentArrowDownIconSolidSharpDuotone,
    "thin": CommentArrowDownIconThinSharpDuotone,
  },
};

export const CommentArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
