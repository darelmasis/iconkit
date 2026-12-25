import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HatCowboySideIconLight as HatCowboySideIconLightClassic, HatCowboySideIconRegular as HatCowboySideIconRegularClassic, HatCowboySideIconSolid as HatCowboySideIconSolidClassic, HatCowboySideIconThin as HatCowboySideIconThinClassic } from "../static/classic/h.js";
import { HatCowboySideIconDefault as HatCowboySideIconDefaultDuotone, HatCowboySideIconLight as HatCowboySideIconLightDuotone, HatCowboySideIconRegular as HatCowboySideIconRegularDuotone, HatCowboySideIconThin as HatCowboySideIconThinDuotone } from "../static/duotone/h.js";
import { HatCowboySideIconLight as HatCowboySideIconLightSharp, HatCowboySideIconRegular as HatCowboySideIconRegularSharp, HatCowboySideIconSolid as HatCowboySideIconSolidSharp, HatCowboySideIconThin as HatCowboySideIconThinSharp } from "../static/sharp/h.js";
import { HatCowboySideIconLight as HatCowboySideIconLightSharpDuotone, HatCowboySideIconRegular as HatCowboySideIconRegularSharpDuotone, HatCowboySideIconSolid as HatCowboySideIconSolidSharpDuotone, HatCowboySideIconThin as HatCowboySideIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HatCowboySideIconLightClassic,
    "regular": HatCowboySideIconRegularClassic,
    "solid": HatCowboySideIconSolidClassic,
    "thin": HatCowboySideIconThinClassic,
  },
  "duotone": {
    "default": HatCowboySideIconDefaultDuotone,
    "light": HatCowboySideIconLightDuotone,
    "regular": HatCowboySideIconRegularDuotone,
    "thin": HatCowboySideIconThinDuotone,
  },
  "sharp": {
    "light": HatCowboySideIconLightSharp,
    "regular": HatCowboySideIconRegularSharp,
    "solid": HatCowboySideIconSolidSharp,
    "thin": HatCowboySideIconThinSharp,
  },
  "sharp-duotone": {
    "light": HatCowboySideIconLightSharpDuotone,
    "regular": HatCowboySideIconRegularSharpDuotone,
    "solid": HatCowboySideIconSolidSharpDuotone,
    "thin": HatCowboySideIconThinSharpDuotone,
  },
};

export const HatCowboySideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
