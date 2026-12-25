import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { InfoIconLight as InfoIconLightClassic, InfoIconRegular as InfoIconRegularClassic, InfoIconSolid as InfoIconSolidClassic, InfoIconThin as InfoIconThinClassic } from "../static/classic/i.js";
import { InfoIconDefault as InfoIconDefaultDuotone, InfoIconLight as InfoIconLightDuotone, InfoIconRegular as InfoIconRegularDuotone, InfoIconThin as InfoIconThinDuotone } from "../static/duotone/i.js";
import { InfoIconLight as InfoIconLightSharp, InfoIconRegular as InfoIconRegularSharp, InfoIconSolid as InfoIconSolidSharp, InfoIconThin as InfoIconThinSharp } from "../static/sharp/i.js";
import { InfoIconLight as InfoIconLightSharpDuotone, InfoIconRegular as InfoIconRegularSharpDuotone, InfoIconSolid as InfoIconSolidSharpDuotone, InfoIconThin as InfoIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": InfoIconLightClassic,
    "regular": InfoIconRegularClassic,
    "solid": InfoIconSolidClassic,
    "thin": InfoIconThinClassic,
  },
  "duotone": {
    "default": InfoIconDefaultDuotone,
    "light": InfoIconLightDuotone,
    "regular": InfoIconRegularDuotone,
    "thin": InfoIconThinDuotone,
  },
  "sharp": {
    "light": InfoIconLightSharp,
    "regular": InfoIconRegularSharp,
    "solid": InfoIconSolidSharp,
    "thin": InfoIconThinSharp,
  },
  "sharp-duotone": {
    "light": InfoIconLightSharpDuotone,
    "regular": InfoIconRegularSharpDuotone,
    "solid": InfoIconSolidSharpDuotone,
    "thin": InfoIconThinSharpDuotone,
  },
};

export const InfoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
