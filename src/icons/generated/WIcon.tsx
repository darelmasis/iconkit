import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WIconLight as WIconLightClassic, WIconRegular as WIconRegularClassic, WIconSolid as WIconSolidClassic, WIconThin as WIconThinClassic } from "../static/classic/w.js";
import { WIconLight as WIconLightDuotone, WIconRegular as WIconRegularDuotone, WIconThin as WIconThinDuotone } from "../static/duotone/w.js";
import { WIconLight as WIconLightSharp, WIconRegular as WIconRegularSharp, WIconSolid as WIconSolidSharp, WIconThin as WIconThinSharp } from "../static/sharp/w.js";
import { WIconLight as WIconLightSharpDuotone, WIconRegular as WIconRegularSharpDuotone, WIconThin as WIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WIconLightClassic,
    "regular": WIconRegularClassic,
    "solid": WIconSolidClassic,
    "thin": WIconThinClassic,
  },
  "duotone": {
    "light": WIconLightDuotone,
    "regular": WIconRegularDuotone,
    "thin": WIconThinDuotone,
  },
  "sharp": {
    "light": WIconLightSharp,
    "regular": WIconRegularSharp,
    "solid": WIconSolidSharp,
    "thin": WIconThinSharp,
  },
  "sharp-duotone": {
    "light": WIconLightSharpDuotone,
    "regular": WIconRegularSharpDuotone,
    "thin": WIconThinSharpDuotone,
  },
};

export const WIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
