import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentAltArrowUpIconLight as CommentAltArrowUpIconLightClassic, CommentAltArrowUpIconRegular as CommentAltArrowUpIconRegularClassic, CommentAltArrowUpIconSolid as CommentAltArrowUpIconSolidClassic, CommentAltArrowUpIconThin as CommentAltArrowUpIconThinClassic } from "../static/classic/c.js";
import { CommentAltArrowUpIconDefault as CommentAltArrowUpIconDefaultDuotone, CommentAltArrowUpIconLight as CommentAltArrowUpIconLightDuotone, CommentAltArrowUpIconRegular as CommentAltArrowUpIconRegularDuotone, CommentAltArrowUpIconThin as CommentAltArrowUpIconThinDuotone } from "../static/duotone/c.js";
import { CommentAltArrowUpIconLight as CommentAltArrowUpIconLightSharp, CommentAltArrowUpIconRegular as CommentAltArrowUpIconRegularSharp, CommentAltArrowUpIconSolid as CommentAltArrowUpIconSolidSharp, CommentAltArrowUpIconThin as CommentAltArrowUpIconThinSharp } from "../static/sharp/c.js";
import { CommentAltArrowUpIconLight as CommentAltArrowUpIconLightSharpDuotone, CommentAltArrowUpIconRegular as CommentAltArrowUpIconRegularSharpDuotone, CommentAltArrowUpIconSolid as CommentAltArrowUpIconSolidSharpDuotone, CommentAltArrowUpIconThin as CommentAltArrowUpIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentAltArrowUpIconLightClassic,
    "regular": CommentAltArrowUpIconRegularClassic,
    "solid": CommentAltArrowUpIconSolidClassic,
    "thin": CommentAltArrowUpIconThinClassic,
  },
  "duotone": {
    "default": CommentAltArrowUpIconDefaultDuotone,
    "light": CommentAltArrowUpIconLightDuotone,
    "regular": CommentAltArrowUpIconRegularDuotone,
    "thin": CommentAltArrowUpIconThinDuotone,
  },
  "sharp": {
    "light": CommentAltArrowUpIconLightSharp,
    "regular": CommentAltArrowUpIconRegularSharp,
    "solid": CommentAltArrowUpIconSolidSharp,
    "thin": CommentAltArrowUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentAltArrowUpIconLightSharpDuotone,
    "regular": CommentAltArrowUpIconRegularSharpDuotone,
    "solid": CommentAltArrowUpIconSolidSharpDuotone,
    "thin": CommentAltArrowUpIconThinSharpDuotone,
  },
};

export const CommentAltArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
