import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentsAltDollarIconLight as CommentsAltDollarIconLightClassic, CommentsAltDollarIconRegular as CommentsAltDollarIconRegularClassic, CommentsAltDollarIconSolid as CommentsAltDollarIconSolidClassic, CommentsAltDollarIconThin as CommentsAltDollarIconThinClassic } from "../static/classic/c.js";
import { CommentsAltDollarIconDefault as CommentsAltDollarIconDefaultDuotone, CommentsAltDollarIconLight as CommentsAltDollarIconLightDuotone, CommentsAltDollarIconRegular as CommentsAltDollarIconRegularDuotone, CommentsAltDollarIconThin as CommentsAltDollarIconThinDuotone } from "../static/duotone/c.js";
import { CommentsAltDollarIconLight as CommentsAltDollarIconLightSharp, CommentsAltDollarIconRegular as CommentsAltDollarIconRegularSharp, CommentsAltDollarIconSolid as CommentsAltDollarIconSolidSharp, CommentsAltDollarIconThin as CommentsAltDollarIconThinSharp } from "../static/sharp/c.js";
import { CommentsAltDollarIconLight as CommentsAltDollarIconLightSharpDuotone, CommentsAltDollarIconRegular as CommentsAltDollarIconRegularSharpDuotone, CommentsAltDollarIconSolid as CommentsAltDollarIconSolidSharpDuotone, CommentsAltDollarIconThin as CommentsAltDollarIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentsAltDollarIconLightClassic,
    "regular": CommentsAltDollarIconRegularClassic,
    "solid": CommentsAltDollarIconSolidClassic,
    "thin": CommentsAltDollarIconThinClassic,
  },
  "duotone": {
    "default": CommentsAltDollarIconDefaultDuotone,
    "light": CommentsAltDollarIconLightDuotone,
    "regular": CommentsAltDollarIconRegularDuotone,
    "thin": CommentsAltDollarIconThinDuotone,
  },
  "sharp": {
    "light": CommentsAltDollarIconLightSharp,
    "regular": CommentsAltDollarIconRegularSharp,
    "solid": CommentsAltDollarIconSolidSharp,
    "thin": CommentsAltDollarIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentsAltDollarIconLightSharpDuotone,
    "regular": CommentsAltDollarIconRegularSharpDuotone,
    "solid": CommentsAltDollarIconSolidSharpDuotone,
    "thin": CommentsAltDollarIconThinSharpDuotone,
  },
};

export const CommentsAltDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
