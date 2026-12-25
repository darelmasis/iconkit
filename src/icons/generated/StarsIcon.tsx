import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StarsIconLight as StarsIconLightClassic, StarsIconRegular as StarsIconRegularClassic, StarsIconSolid as StarsIconSolidClassic, StarsIconThin as StarsIconThinClassic } from "../static/classic/s.js";
import { StarsIconDefault as StarsIconDefaultDuotone, StarsIconLight as StarsIconLightDuotone, StarsIconRegular as StarsIconRegularDuotone, StarsIconThin as StarsIconThinDuotone } from "../static/duotone/s.js";
import { StarsIconLight as StarsIconLightSharp, StarsIconRegular as StarsIconRegularSharp, StarsIconSolid as StarsIconSolidSharp, StarsIconThin as StarsIconThinSharp } from "../static/sharp/s.js";
import { StarsIconLight as StarsIconLightSharpDuotone, StarsIconRegular as StarsIconRegularSharpDuotone, StarsIconSolid as StarsIconSolidSharpDuotone, StarsIconThin as StarsIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StarsIconLightClassic,
    "regular": StarsIconRegularClassic,
    "solid": StarsIconSolidClassic,
    "thin": StarsIconThinClassic,
  },
  "duotone": {
    "default": StarsIconDefaultDuotone,
    "light": StarsIconLightDuotone,
    "regular": StarsIconRegularDuotone,
    "thin": StarsIconThinDuotone,
  },
  "sharp": {
    "light": StarsIconLightSharp,
    "regular": StarsIconRegularSharp,
    "solid": StarsIconSolidSharp,
    "thin": StarsIconThinSharp,
  },
  "sharp-duotone": {
    "light": StarsIconLightSharpDuotone,
    "regular": StarsIconRegularSharpDuotone,
    "solid": StarsIconSolidSharpDuotone,
    "thin": StarsIconThinSharpDuotone,
  },
};

export const StarsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
