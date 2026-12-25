import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CnyIconLight as CnyIconLightClassic, CnyIconRegular as CnyIconRegularClassic, CnyIconSolid as CnyIconSolidClassic, CnyIconThin as CnyIconThinClassic } from "../static/classic/c.js";
import { CnyIconDefault as CnyIconDefaultDuotone, CnyIconLight as CnyIconLightDuotone, CnyIconRegular as CnyIconRegularDuotone, CnyIconThin as CnyIconThinDuotone } from "../static/duotone/c.js";
import { CnyIconLight as CnyIconLightSharp, CnyIconRegular as CnyIconRegularSharp, CnyIconSolid as CnyIconSolidSharp, CnyIconThin as CnyIconThinSharp } from "../static/sharp/c.js";
import { CnyIconLight as CnyIconLightSharpDuotone, CnyIconRegular as CnyIconRegularSharpDuotone, CnyIconSolid as CnyIconSolidSharpDuotone, CnyIconThin as CnyIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CnyIconLightClassic,
    "regular": CnyIconRegularClassic,
    "solid": CnyIconSolidClassic,
    "thin": CnyIconThinClassic,
  },
  "duotone": {
    "default": CnyIconDefaultDuotone,
    "light": CnyIconLightDuotone,
    "regular": CnyIconRegularDuotone,
    "thin": CnyIconThinDuotone,
  },
  "sharp": {
    "light": CnyIconLightSharp,
    "regular": CnyIconRegularSharp,
    "solid": CnyIconSolidSharp,
    "thin": CnyIconThinSharp,
  },
  "sharp-duotone": {
    "light": CnyIconLightSharpDuotone,
    "regular": CnyIconRegularSharpDuotone,
    "solid": CnyIconSolidSharpDuotone,
    "thin": CnyIconThinSharpDuotone,
  },
};

export const CnyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
