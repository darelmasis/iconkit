import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CIconLight as CIconLightClassic, CIconRegular as CIconRegularClassic, CIconSolid as CIconSolidClassic, CIconThin as CIconThinClassic } from "../static/classic/c.js";
import { CIconLight as CIconLightDuotone, CIconRegular as CIconRegularDuotone, CIconThin as CIconThinDuotone } from "../static/duotone/c.js";
import { CIconLight as CIconLightSharp, CIconRegular as CIconRegularSharp, CIconSolid as CIconSolidSharp, CIconThin as CIconThinSharp } from "../static/sharp/c.js";
import { CIconLight as CIconLightSharpDuotone, CIconRegular as CIconRegularSharpDuotone, CIconThin as CIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CIconLightClassic,
    "regular": CIconRegularClassic,
    "solid": CIconSolidClassic,
    "thin": CIconThinClassic,
  },
  "duotone": {
    "light": CIconLightDuotone,
    "regular": CIconRegularDuotone,
    "thin": CIconThinDuotone,
  },
  "sharp": {
    "light": CIconLightSharp,
    "regular": CIconRegularSharp,
    "solid": CIconSolidSharp,
    "thin": CIconThinSharp,
  },
  "sharp-duotone": {
    "light": CIconLightSharpDuotone,
    "regular": CIconRegularSharpDuotone,
    "thin": CIconThinSharpDuotone,
  },
};

export const CIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
