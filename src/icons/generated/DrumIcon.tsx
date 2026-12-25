import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DrumIconLight as DrumIconLightClassic, DrumIconRegular as DrumIconRegularClassic, DrumIconSolid as DrumIconSolidClassic, DrumIconThin as DrumIconThinClassic } from "../static/classic/d.js";
import { DrumIconDefault as DrumIconDefaultDuotone, DrumIconLight as DrumIconLightDuotone, DrumIconRegular as DrumIconRegularDuotone, DrumIconThin as DrumIconThinDuotone } from "../static/duotone/d.js";
import { DrumIconLight as DrumIconLightSharp, DrumIconRegular as DrumIconRegularSharp, DrumIconSolid as DrumIconSolidSharp, DrumIconThin as DrumIconThinSharp } from "../static/sharp/d.js";
import { DrumIconLight as DrumIconLightSharpDuotone, DrumIconRegular as DrumIconRegularSharpDuotone, DrumIconSolid as DrumIconSolidSharpDuotone, DrumIconThin as DrumIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DrumIconLightClassic,
    "regular": DrumIconRegularClassic,
    "solid": DrumIconSolidClassic,
    "thin": DrumIconThinClassic,
  },
  "duotone": {
    "default": DrumIconDefaultDuotone,
    "light": DrumIconLightDuotone,
    "regular": DrumIconRegularDuotone,
    "thin": DrumIconThinDuotone,
  },
  "sharp": {
    "light": DrumIconLightSharp,
    "regular": DrumIconRegularSharp,
    "solid": DrumIconSolidSharp,
    "thin": DrumIconThinSharp,
  },
  "sharp-duotone": {
    "light": DrumIconLightSharpDuotone,
    "regular": DrumIconRegularSharpDuotone,
    "solid": DrumIconSolidSharpDuotone,
    "thin": DrumIconThinSharpDuotone,
  },
};

export const DrumIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
