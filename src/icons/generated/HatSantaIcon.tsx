import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HatSantaIconLight as HatSantaIconLightClassic, HatSantaIconRegular as HatSantaIconRegularClassic, HatSantaIconSolid as HatSantaIconSolidClassic, HatSantaIconThin as HatSantaIconThinClassic } from "../static/classic/h.js";
import { HatSantaIconDefault as HatSantaIconDefaultDuotone, HatSantaIconLight as HatSantaIconLightDuotone, HatSantaIconRegular as HatSantaIconRegularDuotone, HatSantaIconThin as HatSantaIconThinDuotone } from "../static/duotone/h.js";
import { HatSantaIconLight as HatSantaIconLightSharp, HatSantaIconRegular as HatSantaIconRegularSharp, HatSantaIconSolid as HatSantaIconSolidSharp, HatSantaIconThin as HatSantaIconThinSharp } from "../static/sharp/h.js";
import { HatSantaIconLight as HatSantaIconLightSharpDuotone, HatSantaIconRegular as HatSantaIconRegularSharpDuotone, HatSantaIconSolid as HatSantaIconSolidSharpDuotone, HatSantaIconThin as HatSantaIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HatSantaIconLightClassic,
    "regular": HatSantaIconRegularClassic,
    "solid": HatSantaIconSolidClassic,
    "thin": HatSantaIconThinClassic,
  },
  "duotone": {
    "default": HatSantaIconDefaultDuotone,
    "light": HatSantaIconLightDuotone,
    "regular": HatSantaIconRegularDuotone,
    "thin": HatSantaIconThinDuotone,
  },
  "sharp": {
    "light": HatSantaIconLightSharp,
    "regular": HatSantaIconRegularSharp,
    "solid": HatSantaIconSolidSharp,
    "thin": HatSantaIconThinSharp,
  },
  "sharp-duotone": {
    "light": HatSantaIconLightSharpDuotone,
    "regular": HatSantaIconRegularSharpDuotone,
    "solid": HatSantaIconSolidSharpDuotone,
    "thin": HatSantaIconThinSharpDuotone,
  },
};

export const HatSantaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
