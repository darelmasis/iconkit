import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StadiumIconLight as StadiumIconLightClassic, StadiumIconRegular as StadiumIconRegularClassic, StadiumIconSolid as StadiumIconSolidClassic, StadiumIconThin as StadiumIconThinClassic } from "../static/classic/s.js";
import { StadiumIconDefault as StadiumIconDefaultDuotone, StadiumIconLight as StadiumIconLightDuotone, StadiumIconRegular as StadiumIconRegularDuotone, StadiumIconThin as StadiumIconThinDuotone } from "../static/duotone/s.js";
import { StadiumIconLight as StadiumIconLightSharp, StadiumIconRegular as StadiumIconRegularSharp, StadiumIconSolid as StadiumIconSolidSharp, StadiumIconThin as StadiumIconThinSharp } from "../static/sharp/s.js";
import { StadiumIconLight as StadiumIconLightSharpDuotone, StadiumIconRegular as StadiumIconRegularSharpDuotone, StadiumIconSolid as StadiumIconSolidSharpDuotone, StadiumIconThin as StadiumIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StadiumIconLightClassic,
    "regular": StadiumIconRegularClassic,
    "solid": StadiumIconSolidClassic,
    "thin": StadiumIconThinClassic,
  },
  "duotone": {
    "default": StadiumIconDefaultDuotone,
    "light": StadiumIconLightDuotone,
    "regular": StadiumIconRegularDuotone,
    "thin": StadiumIconThinDuotone,
  },
  "sharp": {
    "light": StadiumIconLightSharp,
    "regular": StadiumIconRegularSharp,
    "solid": StadiumIconSolidSharp,
    "thin": StadiumIconThinSharp,
  },
  "sharp-duotone": {
    "light": StadiumIconLightSharpDuotone,
    "regular": StadiumIconRegularSharpDuotone,
    "solid": StadiumIconSolidSharpDuotone,
    "thin": StadiumIconThinSharpDuotone,
  },
};

export const StadiumIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
