import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CommentsAltIconLight as CommentsAltIconLightClassic, CommentsAltIconRegular as CommentsAltIconRegularClassic, CommentsAltIconSolid as CommentsAltIconSolidClassic, CommentsAltIconThin as CommentsAltIconThinClassic } from "../static/classic/c.js";
import { CommentsAltIconDefault as CommentsAltIconDefaultDuotone, CommentsAltIconLight as CommentsAltIconLightDuotone, CommentsAltIconRegular as CommentsAltIconRegularDuotone, CommentsAltIconThin as CommentsAltIconThinDuotone } from "../static/duotone/c.js";
import { CommentsAltIconLight as CommentsAltIconLightSharp, CommentsAltIconRegular as CommentsAltIconRegularSharp, CommentsAltIconSolid as CommentsAltIconSolidSharp, CommentsAltIconThin as CommentsAltIconThinSharp } from "../static/sharp/c.js";
import { CommentsAltIconLight as CommentsAltIconLightSharpDuotone, CommentsAltIconRegular as CommentsAltIconRegularSharpDuotone, CommentsAltIconSolid as CommentsAltIconSolidSharpDuotone, CommentsAltIconThin as CommentsAltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CommentsAltIconLightClassic,
    "regular": CommentsAltIconRegularClassic,
    "solid": CommentsAltIconSolidClassic,
    "thin": CommentsAltIconThinClassic,
  },
  "duotone": {
    "default": CommentsAltIconDefaultDuotone,
    "light": CommentsAltIconLightDuotone,
    "regular": CommentsAltIconRegularDuotone,
    "thin": CommentsAltIconThinDuotone,
  },
  "sharp": {
    "light": CommentsAltIconLightSharp,
    "regular": CommentsAltIconRegularSharp,
    "solid": CommentsAltIconSolidSharp,
    "thin": CommentsAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": CommentsAltIconLightSharpDuotone,
    "regular": CommentsAltIconRegularSharpDuotone,
    "solid": CommentsAltIconSolidSharpDuotone,
    "thin": CommentsAltIconThinSharpDuotone,
  },
};

export const CommentsAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
