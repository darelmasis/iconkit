import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CrossIconLight as CrossIconLightClassic, CrossIconRegular as CrossIconRegularClassic, CrossIconSolid as CrossIconSolidClassic, CrossIconThin as CrossIconThinClassic } from "../static/classic/c.js";
import { CrossIconDefault as CrossIconDefaultDuotone, CrossIconLight as CrossIconLightDuotone, CrossIconRegular as CrossIconRegularDuotone, CrossIconThin as CrossIconThinDuotone } from "../static/duotone/c.js";
import { CrossIconLight as CrossIconLightSharp, CrossIconRegular as CrossIconRegularSharp, CrossIconSolid as CrossIconSolidSharp, CrossIconThin as CrossIconThinSharp } from "../static/sharp/c.js";
import { CrossIconLight as CrossIconLightSharpDuotone, CrossIconRegular as CrossIconRegularSharpDuotone, CrossIconSolid as CrossIconSolidSharpDuotone, CrossIconThin as CrossIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CrossIconLightClassic,
    "regular": CrossIconRegularClassic,
    "solid": CrossIconSolidClassic,
    "thin": CrossIconThinClassic,
  },
  "duotone": {
    "default": CrossIconDefaultDuotone,
    "light": CrossIconLightDuotone,
    "regular": CrossIconRegularDuotone,
    "thin": CrossIconThinDuotone,
  },
  "sharp": {
    "light": CrossIconLightSharp,
    "regular": CrossIconRegularSharp,
    "solid": CrossIconSolidSharp,
    "thin": CrossIconThinSharp,
  },
  "sharp-duotone": {
    "light": CrossIconLightSharpDuotone,
    "regular": CrossIconRegularSharpDuotone,
    "solid": CrossIconSolidSharpDuotone,
    "thin": CrossIconThinSharpDuotone,
  },
};

export const CrossIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
