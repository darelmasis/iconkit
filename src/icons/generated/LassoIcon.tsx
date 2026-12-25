import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LassoIconLight as LassoIconLightClassic, LassoIconRegular as LassoIconRegularClassic, LassoIconSolid as LassoIconSolidClassic, LassoIconThin as LassoIconThinClassic } from "../static/classic/l.js";
import { LassoIconDefault as LassoIconDefaultDuotone, LassoIconLight as LassoIconLightDuotone, LassoIconRegular as LassoIconRegularDuotone, LassoIconThin as LassoIconThinDuotone } from "../static/duotone/l.js";
import { LassoIconLight as LassoIconLightSharp, LassoIconRegular as LassoIconRegularSharp, LassoIconSolid as LassoIconSolidSharp, LassoIconThin as LassoIconThinSharp } from "../static/sharp/l.js";
import { LassoIconLight as LassoIconLightSharpDuotone, LassoIconRegular as LassoIconRegularSharpDuotone, LassoIconSolid as LassoIconSolidSharpDuotone, LassoIconThin as LassoIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LassoIconLightClassic,
    "regular": LassoIconRegularClassic,
    "solid": LassoIconSolidClassic,
    "thin": LassoIconThinClassic,
  },
  "duotone": {
    "default": LassoIconDefaultDuotone,
    "light": LassoIconLightDuotone,
    "regular": LassoIconRegularDuotone,
    "thin": LassoIconThinDuotone,
  },
  "sharp": {
    "light": LassoIconLightSharp,
    "regular": LassoIconRegularSharp,
    "solid": LassoIconSolidSharp,
    "thin": LassoIconThinSharp,
  },
  "sharp-duotone": {
    "light": LassoIconLightSharpDuotone,
    "regular": LassoIconRegularSharpDuotone,
    "solid": LassoIconSolidSharpDuotone,
    "thin": LassoIconThinSharpDuotone,
  },
};

export const LassoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
