import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PianoIconLight as PianoIconLightClassic, PianoIconRegular as PianoIconRegularClassic, PianoIconSolid as PianoIconSolidClassic, PianoIconThin as PianoIconThinClassic } from "../static/classic/p.js";
import { PianoIconDefault as PianoIconDefaultDuotone, PianoIconLight as PianoIconLightDuotone, PianoIconRegular as PianoIconRegularDuotone, PianoIconThin as PianoIconThinDuotone } from "../static/duotone/p.js";
import { PianoIconLight as PianoIconLightSharp, PianoIconRegular as PianoIconRegularSharp, PianoIconSolid as PianoIconSolidSharp, PianoIconThin as PianoIconThinSharp } from "../static/sharp/p.js";
import { PianoIconLight as PianoIconLightSharpDuotone, PianoIconRegular as PianoIconRegularSharpDuotone, PianoIconSolid as PianoIconSolidSharpDuotone, PianoIconThin as PianoIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PianoIconLightClassic,
    "regular": PianoIconRegularClassic,
    "solid": PianoIconSolidClassic,
    "thin": PianoIconThinClassic,
  },
  "duotone": {
    "default": PianoIconDefaultDuotone,
    "light": PianoIconLightDuotone,
    "regular": PianoIconRegularDuotone,
    "thin": PianoIconThinDuotone,
  },
  "sharp": {
    "light": PianoIconLightSharp,
    "regular": PianoIconRegularSharp,
    "solid": PianoIconSolidSharp,
    "thin": PianoIconThinSharp,
  },
  "sharp-duotone": {
    "light": PianoIconLightSharpDuotone,
    "regular": PianoIconRegularSharpDuotone,
    "solid": PianoIconSolidSharpDuotone,
    "thin": PianoIconThinSharpDuotone,
  },
};

export const PianoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
