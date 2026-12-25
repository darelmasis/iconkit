import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MidiIconLight as MidiIconLightClassic, MidiIconRegular as MidiIconRegularClassic, MidiIconSolid as MidiIconSolidClassic, MidiIconThin as MidiIconThinClassic } from "../static/classic/m.js";
import { MidiIconDefault as MidiIconDefaultDuotone, MidiIconLight as MidiIconLightDuotone, MidiIconRegular as MidiIconRegularDuotone, MidiIconThin as MidiIconThinDuotone } from "../static/duotone/m.js";
import { MidiIconLight as MidiIconLightSharp, MidiIconRegular as MidiIconRegularSharp, MidiIconSolid as MidiIconSolidSharp, MidiIconThin as MidiIconThinSharp } from "../static/sharp/m.js";
import { MidiIconLight as MidiIconLightSharpDuotone, MidiIconRegular as MidiIconRegularSharpDuotone, MidiIconSolid as MidiIconSolidSharpDuotone, MidiIconThin as MidiIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MidiIconLightClassic,
    "regular": MidiIconRegularClassic,
    "solid": MidiIconSolidClassic,
    "thin": MidiIconThinClassic,
  },
  "duotone": {
    "default": MidiIconDefaultDuotone,
    "light": MidiIconLightDuotone,
    "regular": MidiIconRegularDuotone,
    "thin": MidiIconThinDuotone,
  },
  "sharp": {
    "light": MidiIconLightSharp,
    "regular": MidiIconRegularSharp,
    "solid": MidiIconSolidSharp,
    "thin": MidiIconThinSharp,
  },
  "sharp-duotone": {
    "light": MidiIconLightSharpDuotone,
    "regular": MidiIconRegularSharpDuotone,
    "solid": MidiIconSolidSharpDuotone,
    "thin": MidiIconThinSharpDuotone,
  },
};

export const MidiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
