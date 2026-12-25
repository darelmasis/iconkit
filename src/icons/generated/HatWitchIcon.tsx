import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HatWitchIconLight as HatWitchIconLightClassic, HatWitchIconRegular as HatWitchIconRegularClassic, HatWitchIconSolid as HatWitchIconSolidClassic, HatWitchIconThin as HatWitchIconThinClassic } from "../static/classic/h.js";
import { HatWitchIconDefault as HatWitchIconDefaultDuotone, HatWitchIconLight as HatWitchIconLightDuotone, HatWitchIconRegular as HatWitchIconRegularDuotone, HatWitchIconThin as HatWitchIconThinDuotone } from "../static/duotone/h.js";
import { HatWitchIconLight as HatWitchIconLightSharp, HatWitchIconRegular as HatWitchIconRegularSharp, HatWitchIconSolid as HatWitchIconSolidSharp, HatWitchIconThin as HatWitchIconThinSharp } from "../static/sharp/h.js";
import { HatWitchIconLight as HatWitchIconLightSharpDuotone, HatWitchIconRegular as HatWitchIconRegularSharpDuotone, HatWitchIconSolid as HatWitchIconSolidSharpDuotone, HatWitchIconThin as HatWitchIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HatWitchIconLightClassic,
    "regular": HatWitchIconRegularClassic,
    "solid": HatWitchIconSolidClassic,
    "thin": HatWitchIconThinClassic,
  },
  "duotone": {
    "default": HatWitchIconDefaultDuotone,
    "light": HatWitchIconLightDuotone,
    "regular": HatWitchIconRegularDuotone,
    "thin": HatWitchIconThinDuotone,
  },
  "sharp": {
    "light": HatWitchIconLightSharp,
    "regular": HatWitchIconRegularSharp,
    "solid": HatWitchIconSolidSharp,
    "thin": HatWitchIconThinSharp,
  },
  "sharp-duotone": {
    "light": HatWitchIconLightSharpDuotone,
    "regular": HatWitchIconRegularSharpDuotone,
    "solid": HatWitchIconSolidSharpDuotone,
    "thin": HatWitchIconThinSharpDuotone,
  },
};

export const HatWitchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
