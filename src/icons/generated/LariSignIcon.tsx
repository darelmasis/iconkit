import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LariSignIconLight as LariSignIconLightClassic, LariSignIconRegular as LariSignIconRegularClassic, LariSignIconSolid as LariSignIconSolidClassic, LariSignIconThin as LariSignIconThinClassic } from "../static/classic/l.js";
import { LariSignIconDefault as LariSignIconDefaultDuotone, LariSignIconLight as LariSignIconLightDuotone, LariSignIconRegular as LariSignIconRegularDuotone, LariSignIconThin as LariSignIconThinDuotone } from "../static/duotone/l.js";
import { LariSignIconLight as LariSignIconLightSharp, LariSignIconRegular as LariSignIconRegularSharp, LariSignIconSolid as LariSignIconSolidSharp, LariSignIconThin as LariSignIconThinSharp } from "../static/sharp/l.js";
import { LariSignIconLight as LariSignIconLightSharpDuotone, LariSignIconRegular as LariSignIconRegularSharpDuotone, LariSignIconSolid as LariSignIconSolidSharpDuotone, LariSignIconThin as LariSignIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LariSignIconLightClassic,
    "regular": LariSignIconRegularClassic,
    "solid": LariSignIconSolidClassic,
    "thin": LariSignIconThinClassic,
  },
  "duotone": {
    "default": LariSignIconDefaultDuotone,
    "light": LariSignIconLightDuotone,
    "regular": LariSignIconRegularDuotone,
    "thin": LariSignIconThinDuotone,
  },
  "sharp": {
    "light": LariSignIconLightSharp,
    "regular": LariSignIconRegularSharp,
    "solid": LariSignIconSolidSharp,
    "thin": LariSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": LariSignIconLightSharpDuotone,
    "regular": LariSignIconRegularSharpDuotone,
    "solid": LariSignIconSolidSharpDuotone,
    "thin": LariSignIconThinSharpDuotone,
  },
};

export const LariSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
