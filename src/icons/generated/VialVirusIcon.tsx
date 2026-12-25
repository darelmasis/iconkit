import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VialVirusIconLight as VialVirusIconLightClassic, VialVirusIconRegular as VialVirusIconRegularClassic, VialVirusIconSolid as VialVirusIconSolidClassic, VialVirusIconThin as VialVirusIconThinClassic } from "../static/classic/v.js";
import { VialVirusIconDefault as VialVirusIconDefaultDuotone, VialVirusIconLight as VialVirusIconLightDuotone, VialVirusIconRegular as VialVirusIconRegularDuotone, VialVirusIconThin as VialVirusIconThinDuotone } from "../static/duotone/v.js";
import { VialVirusIconLight as VialVirusIconLightSharp, VialVirusIconRegular as VialVirusIconRegularSharp, VialVirusIconSolid as VialVirusIconSolidSharp, VialVirusIconThin as VialVirusIconThinSharp } from "../static/sharp/v.js";
import { VialVirusIconLight as VialVirusIconLightSharpDuotone, VialVirusIconRegular as VialVirusIconRegularSharpDuotone, VialVirusIconSolid as VialVirusIconSolidSharpDuotone, VialVirusIconThin as VialVirusIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VialVirusIconLightClassic,
    "regular": VialVirusIconRegularClassic,
    "solid": VialVirusIconSolidClassic,
    "thin": VialVirusIconThinClassic,
  },
  "duotone": {
    "default": VialVirusIconDefaultDuotone,
    "light": VialVirusIconLightDuotone,
    "regular": VialVirusIconRegularDuotone,
    "thin": VialVirusIconThinDuotone,
  },
  "sharp": {
    "light": VialVirusIconLightSharp,
    "regular": VialVirusIconRegularSharp,
    "solid": VialVirusIconSolidSharp,
    "thin": VialVirusIconThinSharp,
  },
  "sharp-duotone": {
    "light": VialVirusIconLightSharpDuotone,
    "regular": VialVirusIconRegularSharpDuotone,
    "solid": VialVirusIconSolidSharpDuotone,
    "thin": VialVirusIconThinSharpDuotone,
  },
};

export const VialVirusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
