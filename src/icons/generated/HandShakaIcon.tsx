import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandShakaIconLight as HandShakaIconLightClassic, HandShakaIconRegular as HandShakaIconRegularClassic, HandShakaIconSolid as HandShakaIconSolidClassic, HandShakaIconThin as HandShakaIconThinClassic } from "../static/classic/h.js";
import { HandShakaIconDefault as HandShakaIconDefaultDuotone, HandShakaIconLight as HandShakaIconLightDuotone, HandShakaIconRegular as HandShakaIconRegularDuotone, HandShakaIconThin as HandShakaIconThinDuotone } from "../static/duotone/h.js";
import { HandShakaIconLight as HandShakaIconLightSharp, HandShakaIconRegular as HandShakaIconRegularSharp, HandShakaIconSolid as HandShakaIconSolidSharp, HandShakaIconThin as HandShakaIconThinSharp } from "../static/sharp/h.js";
import { HandShakaIconLight as HandShakaIconLightSharpDuotone, HandShakaIconRegular as HandShakaIconRegularSharpDuotone, HandShakaIconSolid as HandShakaIconSolidSharpDuotone, HandShakaIconThin as HandShakaIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandShakaIconLightClassic,
    "regular": HandShakaIconRegularClassic,
    "solid": HandShakaIconSolidClassic,
    "thin": HandShakaIconThinClassic,
  },
  "duotone": {
    "default": HandShakaIconDefaultDuotone,
    "light": HandShakaIconLightDuotone,
    "regular": HandShakaIconRegularDuotone,
    "thin": HandShakaIconThinDuotone,
  },
  "sharp": {
    "light": HandShakaIconLightSharp,
    "regular": HandShakaIconRegularSharp,
    "solid": HandShakaIconSolidSharp,
    "thin": HandShakaIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandShakaIconLightSharpDuotone,
    "regular": HandShakaIconRegularSharpDuotone,
    "solid": HandShakaIconSolidSharpDuotone,
    "thin": HandShakaIconThinSharpDuotone,
  },
};

export const HandShakaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
