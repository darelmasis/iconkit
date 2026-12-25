import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeadSideVirusIconLight as HeadSideVirusIconLightClassic, HeadSideVirusIconRegular as HeadSideVirusIconRegularClassic, HeadSideVirusIconSolid as HeadSideVirusIconSolidClassic, HeadSideVirusIconThin as HeadSideVirusIconThinClassic } from "../static/classic/h.js";
import { HeadSideVirusIconDefault as HeadSideVirusIconDefaultDuotone, HeadSideVirusIconLight as HeadSideVirusIconLightDuotone, HeadSideVirusIconRegular as HeadSideVirusIconRegularDuotone, HeadSideVirusIconThin as HeadSideVirusIconThinDuotone } from "../static/duotone/h.js";
import { HeadSideVirusIconLight as HeadSideVirusIconLightSharp, HeadSideVirusIconRegular as HeadSideVirusIconRegularSharp, HeadSideVirusIconSolid as HeadSideVirusIconSolidSharp, HeadSideVirusIconThin as HeadSideVirusIconThinSharp } from "../static/sharp/h.js";
import { HeadSideVirusIconLight as HeadSideVirusIconLightSharpDuotone, HeadSideVirusIconRegular as HeadSideVirusIconRegularSharpDuotone, HeadSideVirusIconSolid as HeadSideVirusIconSolidSharpDuotone, HeadSideVirusIconThin as HeadSideVirusIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeadSideVirusIconLightClassic,
    "regular": HeadSideVirusIconRegularClassic,
    "solid": HeadSideVirusIconSolidClassic,
    "thin": HeadSideVirusIconThinClassic,
  },
  "duotone": {
    "default": HeadSideVirusIconDefaultDuotone,
    "light": HeadSideVirusIconLightDuotone,
    "regular": HeadSideVirusIconRegularDuotone,
    "thin": HeadSideVirusIconThinDuotone,
  },
  "sharp": {
    "light": HeadSideVirusIconLightSharp,
    "regular": HeadSideVirusIconRegularSharp,
    "solid": HeadSideVirusIconSolidSharp,
    "thin": HeadSideVirusIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeadSideVirusIconLightSharpDuotone,
    "regular": HeadSideVirusIconRegularSharpDuotone,
    "solid": HeadSideVirusIconSolidSharpDuotone,
    "thin": HeadSideVirusIconThinSharpDuotone,
  },
};

export const HeadSideVirusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
