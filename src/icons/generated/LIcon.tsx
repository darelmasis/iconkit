import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LIconLight as LIconLightClassic, LIconRegular as LIconRegularClassic, LIconSolid as LIconSolidClassic, LIconThin as LIconThinClassic } from "../static/classic/l.js";
import { LIconLight as LIconLightDuotone, LIconRegular as LIconRegularDuotone, LIconThin as LIconThinDuotone } from "../static/duotone/l.js";
import { LIconLight as LIconLightSharp, LIconRegular as LIconRegularSharp, LIconSolid as LIconSolidSharp, LIconThin as LIconThinSharp } from "../static/sharp/l.js";
import { LIconLight as LIconLightSharpDuotone, LIconRegular as LIconRegularSharpDuotone, LIconThin as LIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LIconLightClassic,
    "regular": LIconRegularClassic,
    "solid": LIconSolidClassic,
    "thin": LIconThinClassic,
  },
  "duotone": {
    "light": LIconLightDuotone,
    "regular": LIconRegularDuotone,
    "thin": LIconThinDuotone,
  },
  "sharp": {
    "light": LIconLightSharp,
    "regular": LIconRegularSharp,
    "solid": LIconSolidSharp,
    "thin": LIconThinSharp,
  },
  "sharp-duotone": {
    "light": LIconLightSharpDuotone,
    "regular": LIconRegularSharpDuotone,
    "thin": LIconThinSharpDuotone,
  },
};

export const LIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
