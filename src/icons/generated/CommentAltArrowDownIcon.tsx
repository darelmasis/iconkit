import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentAltArrowDownIconLight as CommentAltArrowDownIconLightClassic, CommentAltArrowDownIconRegular as CommentAltArrowDownIconRegularClassic, CommentAltArrowDownIconSolid as CommentAltArrowDownIconSolidClassic, CommentAltArrowDownIconThin as CommentAltArrowDownIconThinClassic } from "../static/classic/c.js";
import { CommentAltArrowDownIconDefault as CommentAltArrowDownIconDefaultDuotone, CommentAltArrowDownIconLight as CommentAltArrowDownIconLightDuotone, CommentAltArrowDownIconRegular as CommentAltArrowDownIconRegularDuotone, CommentAltArrowDownIconThin as CommentAltArrowDownIconThinDuotone } from "../static/duotone/c.js";
import { CommentAltArrowDownIconLight as CommentAltArrowDownIconLightSharp, CommentAltArrowDownIconRegular as CommentAltArrowDownIconRegularSharp, CommentAltArrowDownIconSolid as CommentAltArrowDownIconSolidSharp, CommentAltArrowDownIconThin as CommentAltArrowDownIconThinSharp } from "../static/sharp/c.js";
import { CommentAltArrowDownIconLight as CommentAltArrowDownIconLightSharpDuotone, CommentAltArrowDownIconRegular as CommentAltArrowDownIconRegularSharpDuotone, CommentAltArrowDownIconSolid as CommentAltArrowDownIconSolidSharpDuotone, CommentAltArrowDownIconThin as CommentAltArrowDownIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentAltArrowDownIconLightClassic,
    "regular": CommentAltArrowDownIconRegularClassic,
    "solid": CommentAltArrowDownIconSolidClassic,
    "thin": CommentAltArrowDownIconThinClassic,
  },
  "duotone": {
    "default": CommentAltArrowDownIconDefaultDuotone,
    "light": CommentAltArrowDownIconLightDuotone,
    "regular": CommentAltArrowDownIconRegularDuotone,
    "thin": CommentAltArrowDownIconThinDuotone,
  },
  "sharp": {
    "light": CommentAltArrowDownIconLightSharp,
    "regular": CommentAltArrowDownIconRegularSharp,
    "solid": CommentAltArrowDownIconSolidSharp,
    "thin": CommentAltArrowDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentAltArrowDownIconLightSharpDuotone,
    "regular": CommentAltArrowDownIconRegularSharpDuotone,
    "solid": CommentAltArrowDownIconSolidSharpDuotone,
    "thin": CommentAltArrowDownIconThinSharpDuotone,
  },
};

export const CommentAltArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
