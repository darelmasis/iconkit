import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LungsVirusIconLight as LungsVirusIconLightClassic, LungsVirusIconRegular as LungsVirusIconRegularClassic, LungsVirusIconSolid as LungsVirusIconSolidClassic, LungsVirusIconThin as LungsVirusIconThinClassic } from "../static/classic/l.js";
import { LungsVirusIconDefault as LungsVirusIconDefaultDuotone, LungsVirusIconLight as LungsVirusIconLightDuotone, LungsVirusIconRegular as LungsVirusIconRegularDuotone, LungsVirusIconThin as LungsVirusIconThinDuotone } from "../static/duotone/l.js";
import { LungsVirusIconLight as LungsVirusIconLightSharp, LungsVirusIconRegular as LungsVirusIconRegularSharp, LungsVirusIconSolid as LungsVirusIconSolidSharp, LungsVirusIconThin as LungsVirusIconThinSharp } from "../static/sharp/l.js";
import { LungsVirusIconLight as LungsVirusIconLightSharpDuotone, LungsVirusIconRegular as LungsVirusIconRegularSharpDuotone, LungsVirusIconSolid as LungsVirusIconSolidSharpDuotone, LungsVirusIconThin as LungsVirusIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LungsVirusIconLightClassic,
    "regular": LungsVirusIconRegularClassic,
    "solid": LungsVirusIconSolidClassic,
    "thin": LungsVirusIconThinClassic,
  },
  "duotone": {
    "default": LungsVirusIconDefaultDuotone,
    "light": LungsVirusIconLightDuotone,
    "regular": LungsVirusIconRegularDuotone,
    "thin": LungsVirusIconThinDuotone,
  },
  "sharp": {
    "light": LungsVirusIconLightSharp,
    "regular": LungsVirusIconRegularSharp,
    "solid": LungsVirusIconSolidSharp,
    "thin": LungsVirusIconThinSharp,
  },
  "sharp-duotone": {
    "light": LungsVirusIconLightSharpDuotone,
    "regular": LungsVirusIconRegularSharpDuotone,
    "solid": LungsVirusIconSolidSharpDuotone,
    "thin": LungsVirusIconThinSharpDuotone,
  },
};

export const LungsVirusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
