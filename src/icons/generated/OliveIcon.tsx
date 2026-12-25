import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OliveIconLight as OliveIconLightClassic, OliveIconRegular as OliveIconRegularClassic, OliveIconSolid as OliveIconSolidClassic, OliveIconThin as OliveIconThinClassic } from "../static/classic/o.js";
import { OliveIconDefault as OliveIconDefaultDuotone, OliveIconLight as OliveIconLightDuotone, OliveIconRegular as OliveIconRegularDuotone, OliveIconThin as OliveIconThinDuotone } from "../static/duotone/o.js";
import { OliveIconLight as OliveIconLightSharp, OliveIconRegular as OliveIconRegularSharp, OliveIconSolid as OliveIconSolidSharp, OliveIconThin as OliveIconThinSharp } from "../static/sharp/o.js";
import { OliveIconLight as OliveIconLightSharpDuotone, OliveIconRegular as OliveIconRegularSharpDuotone, OliveIconSolid as OliveIconSolidSharpDuotone, OliveIconThin as OliveIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OliveIconLightClassic,
    "regular": OliveIconRegularClassic,
    "solid": OliveIconSolidClassic,
    "thin": OliveIconThinClassic,
  },
  "duotone": {
    "default": OliveIconDefaultDuotone,
    "light": OliveIconLightDuotone,
    "regular": OliveIconRegularDuotone,
    "thin": OliveIconThinDuotone,
  },
  "sharp": {
    "light": OliveIconLightSharp,
    "regular": OliveIconRegularSharp,
    "solid": OliveIconSolidSharp,
    "thin": OliveIconThinSharp,
  },
  "sharp-duotone": {
    "light": OliveIconLightSharpDuotone,
    "regular": OliveIconRegularSharpDuotone,
    "solid": OliveIconSolidSharpDuotone,
    "thin": OliveIconThinSharpDuotone,
  },
};

export const OliveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
