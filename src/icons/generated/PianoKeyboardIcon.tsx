import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PianoKeyboardIconLight as PianoKeyboardIconLightClassic, PianoKeyboardIconRegular as PianoKeyboardIconRegularClassic, PianoKeyboardIconSolid as PianoKeyboardIconSolidClassic, PianoKeyboardIconThin as PianoKeyboardIconThinClassic } from "../static/classic/p.js";
import { PianoKeyboardIconDefault as PianoKeyboardIconDefaultDuotone, PianoKeyboardIconLight as PianoKeyboardIconLightDuotone, PianoKeyboardIconRegular as PianoKeyboardIconRegularDuotone, PianoKeyboardIconThin as PianoKeyboardIconThinDuotone } from "../static/duotone/p.js";
import { PianoKeyboardIconLight as PianoKeyboardIconLightSharp, PianoKeyboardIconRegular as PianoKeyboardIconRegularSharp, PianoKeyboardIconSolid as PianoKeyboardIconSolidSharp, PianoKeyboardIconThin as PianoKeyboardIconThinSharp } from "../static/sharp/p.js";
import { PianoKeyboardIconLight as PianoKeyboardIconLightSharpDuotone, PianoKeyboardIconRegular as PianoKeyboardIconRegularSharpDuotone, PianoKeyboardIconSolid as PianoKeyboardIconSolidSharpDuotone, PianoKeyboardIconThin as PianoKeyboardIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PianoKeyboardIconLightClassic,
    "regular": PianoKeyboardIconRegularClassic,
    "solid": PianoKeyboardIconSolidClassic,
    "thin": PianoKeyboardIconThinClassic,
  },
  "duotone": {
    "default": PianoKeyboardIconDefaultDuotone,
    "light": PianoKeyboardIconLightDuotone,
    "regular": PianoKeyboardIconRegularDuotone,
    "thin": PianoKeyboardIconThinDuotone,
  },
  "sharp": {
    "light": PianoKeyboardIconLightSharp,
    "regular": PianoKeyboardIconRegularSharp,
    "solid": PianoKeyboardIconSolidSharp,
    "thin": PianoKeyboardIconThinSharp,
  },
  "sharp-duotone": {
    "light": PianoKeyboardIconLightSharpDuotone,
    "regular": PianoKeyboardIconRegularSharpDuotone,
    "solid": PianoKeyboardIconSolidSharpDuotone,
    "thin": PianoKeyboardIconThinSharpDuotone,
  },
};

export const PianoKeyboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
