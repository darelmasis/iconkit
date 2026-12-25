import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DrumSteelpanIconLight as DrumSteelpanIconLightClassic, DrumSteelpanIconRegular as DrumSteelpanIconRegularClassic, DrumSteelpanIconSolid as DrumSteelpanIconSolidClassic, DrumSteelpanIconThin as DrumSteelpanIconThinClassic } from "../static/classic/d.js";
import { DrumSteelpanIconDefault as DrumSteelpanIconDefaultDuotone, DrumSteelpanIconLight as DrumSteelpanIconLightDuotone, DrumSteelpanIconRegular as DrumSteelpanIconRegularDuotone, DrumSteelpanIconThin as DrumSteelpanIconThinDuotone } from "../static/duotone/d.js";
import { DrumSteelpanIconLight as DrumSteelpanIconLightSharp, DrumSteelpanIconRegular as DrumSteelpanIconRegularSharp, DrumSteelpanIconSolid as DrumSteelpanIconSolidSharp, DrumSteelpanIconThin as DrumSteelpanIconThinSharp } from "../static/sharp/d.js";
import { DrumSteelpanIconLight as DrumSteelpanIconLightSharpDuotone, DrumSteelpanIconRegular as DrumSteelpanIconRegularSharpDuotone, DrumSteelpanIconSolid as DrumSteelpanIconSolidSharpDuotone, DrumSteelpanIconThin as DrumSteelpanIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DrumSteelpanIconLightClassic,
    "regular": DrumSteelpanIconRegularClassic,
    "solid": DrumSteelpanIconSolidClassic,
    "thin": DrumSteelpanIconThinClassic,
  },
  "duotone": {
    "default": DrumSteelpanIconDefaultDuotone,
    "light": DrumSteelpanIconLightDuotone,
    "regular": DrumSteelpanIconRegularDuotone,
    "thin": DrumSteelpanIconThinDuotone,
  },
  "sharp": {
    "light": DrumSteelpanIconLightSharp,
    "regular": DrumSteelpanIconRegularSharp,
    "solid": DrumSteelpanIconSolidSharp,
    "thin": DrumSteelpanIconThinSharp,
  },
  "sharp-duotone": {
    "light": DrumSteelpanIconLightSharpDuotone,
    "regular": DrumSteelpanIconRegularSharpDuotone,
    "solid": DrumSteelpanIconSolidSharpDuotone,
    "thin": DrumSteelpanIconThinSharpDuotone,
  },
};

export const DrumSteelpanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
