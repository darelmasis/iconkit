import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SeatsIconLight as SeatsIconLightClassic, SeatsIconRegular as SeatsIconRegularClassic, SeatsIconSolid as SeatsIconSolidClassic, SeatsIconThin as SeatsIconThinClassic } from "../static/classic/s.js";
import { SeatsIconDefault as SeatsIconDefaultDuotone, SeatsIconLight as SeatsIconLightDuotone, SeatsIconRegular as SeatsIconRegularDuotone, SeatsIconThin as SeatsIconThinDuotone } from "../static/duotone/s.js";
import { SeatsIconLight as SeatsIconLightSharp, SeatsIconRegular as SeatsIconRegularSharp, SeatsIconSolid as SeatsIconSolidSharp, SeatsIconThin as SeatsIconThinSharp } from "../static/sharp/s.js";
import { SeatsIconLight as SeatsIconLightSharpDuotone, SeatsIconRegular as SeatsIconRegularSharpDuotone, SeatsIconSolid as SeatsIconSolidSharpDuotone, SeatsIconThin as SeatsIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SeatsIconLightClassic,
    "regular": SeatsIconRegularClassic,
    "solid": SeatsIconSolidClassic,
    "thin": SeatsIconThinClassic,
  },
  "duotone": {
    "default": SeatsIconDefaultDuotone,
    "light": SeatsIconLightDuotone,
    "regular": SeatsIconRegularDuotone,
    "thin": SeatsIconThinDuotone,
  },
  "sharp": {
    "light": SeatsIconLightSharp,
    "regular": SeatsIconRegularSharp,
    "solid": SeatsIconSolidSharp,
    "thin": SeatsIconThinSharp,
  },
  "sharp-duotone": {
    "light": SeatsIconLightSharpDuotone,
    "regular": SeatsIconRegularSharpDuotone,
    "solid": SeatsIconSolidSharpDuotone,
    "thin": SeatsIconThinSharpDuotone,
  },
};

export const SeatsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
