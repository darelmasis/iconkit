import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ScrubberIconLight as ScrubberIconLightClassic, ScrubberIconRegular as ScrubberIconRegularClassic, ScrubberIconSolid as ScrubberIconSolidClassic, ScrubberIconThin as ScrubberIconThinClassic } from "../static/classic/s.js";
import { ScrubberIconDefault as ScrubberIconDefaultDuotone, ScrubberIconLight as ScrubberIconLightDuotone, ScrubberIconRegular as ScrubberIconRegularDuotone, ScrubberIconThin as ScrubberIconThinDuotone } from "../static/duotone/s.js";
import { ScrubberIconLight as ScrubberIconLightSharp, ScrubberIconRegular as ScrubberIconRegularSharp, ScrubberIconSolid as ScrubberIconSolidSharp, ScrubberIconThin as ScrubberIconThinSharp } from "../static/sharp/s.js";
import { ScrubberIconLight as ScrubberIconLightSharpDuotone, ScrubberIconRegular as ScrubberIconRegularSharpDuotone, ScrubberIconSolid as ScrubberIconSolidSharpDuotone, ScrubberIconThin as ScrubberIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ScrubberIconLightClassic,
    "regular": ScrubberIconRegularClassic,
    "solid": ScrubberIconSolidClassic,
    "thin": ScrubberIconThinClassic,
  },
  "duotone": {
    "default": ScrubberIconDefaultDuotone,
    "light": ScrubberIconLightDuotone,
    "regular": ScrubberIconRegularDuotone,
    "thin": ScrubberIconThinDuotone,
  },
  "sharp": {
    "light": ScrubberIconLightSharp,
    "regular": ScrubberIconRegularSharp,
    "solid": ScrubberIconSolidSharp,
    "thin": ScrubberIconThinSharp,
  },
  "sharp-duotone": {
    "light": ScrubberIconLightSharpDuotone,
    "regular": ScrubberIconRegularSharpDuotone,
    "solid": ScrubberIconSolidSharpDuotone,
    "thin": ScrubberIconThinSharpDuotone,
  },
};

export const ScrubberIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
