import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrailerIconLight as TrailerIconLightClassic, TrailerIconRegular as TrailerIconRegularClassic, TrailerIconSolid as TrailerIconSolidClassic, TrailerIconThin as TrailerIconThinClassic } from "../static/classic/t.js";
import { TrailerIconDefault as TrailerIconDefaultDuotone, TrailerIconLight as TrailerIconLightDuotone, TrailerIconRegular as TrailerIconRegularDuotone, TrailerIconThin as TrailerIconThinDuotone } from "../static/duotone/t.js";
import { TrailerIconLight as TrailerIconLightSharp, TrailerIconRegular as TrailerIconRegularSharp, TrailerIconSolid as TrailerIconSolidSharp, TrailerIconThin as TrailerIconThinSharp } from "../static/sharp/t.js";
import { TrailerIconLight as TrailerIconLightSharpDuotone, TrailerIconRegular as TrailerIconRegularSharpDuotone, TrailerIconSolid as TrailerIconSolidSharpDuotone, TrailerIconThin as TrailerIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrailerIconLightClassic,
    "regular": TrailerIconRegularClassic,
    "solid": TrailerIconSolidClassic,
    "thin": TrailerIconThinClassic,
  },
  "duotone": {
    "default": TrailerIconDefaultDuotone,
    "light": TrailerIconLightDuotone,
    "regular": TrailerIconRegularDuotone,
    "thin": TrailerIconThinDuotone,
  },
  "sharp": {
    "light": TrailerIconLightSharp,
    "regular": TrailerIconRegularSharp,
    "solid": TrailerIconSolidSharp,
    "thin": TrailerIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrailerIconLightSharpDuotone,
    "regular": TrailerIconRegularSharpDuotone,
    "solid": TrailerIconSolidSharpDuotone,
    "thin": TrailerIconThinSharpDuotone,
  },
};

export const TrailerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
