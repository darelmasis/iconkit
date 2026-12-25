import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AmpGuitarIconLight as AmpGuitarIconLightClassic, AmpGuitarIconRegular as AmpGuitarIconRegularClassic, AmpGuitarIconSolid as AmpGuitarIconSolidClassic, AmpGuitarIconThin as AmpGuitarIconThinClassic } from "../static/classic/a.js";
import { AmpGuitarIconDefault as AmpGuitarIconDefaultDuotone, AmpGuitarIconLight as AmpGuitarIconLightDuotone, AmpGuitarIconRegular as AmpGuitarIconRegularDuotone, AmpGuitarIconThin as AmpGuitarIconThinDuotone } from "../static/duotone/a.js";
import { AmpGuitarIconLight as AmpGuitarIconLightSharp, AmpGuitarIconRegular as AmpGuitarIconRegularSharp, AmpGuitarIconSolid as AmpGuitarIconSolidSharp, AmpGuitarIconThin as AmpGuitarIconThinSharp } from "../static/sharp/a.js";
import { AmpGuitarIconLight as AmpGuitarIconLightSharpDuotone, AmpGuitarIconRegular as AmpGuitarIconRegularSharpDuotone, AmpGuitarIconSolid as AmpGuitarIconSolidSharpDuotone, AmpGuitarIconThin as AmpGuitarIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AmpGuitarIconLightClassic,
    "regular": AmpGuitarIconRegularClassic,
    "solid": AmpGuitarIconSolidClassic,
    "thin": AmpGuitarIconThinClassic,
  },
  "duotone": {
    "default": AmpGuitarIconDefaultDuotone,
    "light": AmpGuitarIconLightDuotone,
    "regular": AmpGuitarIconRegularDuotone,
    "thin": AmpGuitarIconThinDuotone,
  },
  "sharp": {
    "light": AmpGuitarIconLightSharp,
    "regular": AmpGuitarIconRegularSharp,
    "solid": AmpGuitarIconSolidSharp,
    "thin": AmpGuitarIconThinSharp,
  },
  "sharp-duotone": {
    "light": AmpGuitarIconLightSharpDuotone,
    "regular": AmpGuitarIconRegularSharpDuotone,
    "solid": AmpGuitarIconSolidSharpDuotone,
    "thin": AmpGuitarIconThinSharpDuotone,
  },
};

export const AmpGuitarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
