import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FemaleIconLight as FemaleIconLightClassic, FemaleIconRegular as FemaleIconRegularClassic, FemaleIconSolid as FemaleIconSolidClassic, FemaleIconThin as FemaleIconThinClassic } from "../static/classic/f.js";
import { FemaleIconDefault as FemaleIconDefaultDuotone, FemaleIconLight as FemaleIconLightDuotone, FemaleIconRegular as FemaleIconRegularDuotone, FemaleIconThin as FemaleIconThinDuotone } from "../static/duotone/f.js";
import { FemaleIconLight as FemaleIconLightSharp, FemaleIconRegular as FemaleIconRegularSharp, FemaleIconSolid as FemaleIconSolidSharp, FemaleIconThin as FemaleIconThinSharp } from "../static/sharp/f.js";
import { FemaleIconLight as FemaleIconLightSharpDuotone, FemaleIconRegular as FemaleIconRegularSharpDuotone, FemaleIconSolid as FemaleIconSolidSharpDuotone, FemaleIconThin as FemaleIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FemaleIconLightClassic,
    "regular": FemaleIconRegularClassic,
    "solid": FemaleIconSolidClassic,
    "thin": FemaleIconThinClassic,
  },
  "duotone": {
    "default": FemaleIconDefaultDuotone,
    "light": FemaleIconLightDuotone,
    "regular": FemaleIconRegularDuotone,
    "thin": FemaleIconThinDuotone,
  },
  "sharp": {
    "light": FemaleIconLightSharp,
    "regular": FemaleIconRegularSharp,
    "solid": FemaleIconSolidSharp,
    "thin": FemaleIconThinSharp,
  },
  "sharp-duotone": {
    "light": FemaleIconLightSharpDuotone,
    "regular": FemaleIconRegularSharpDuotone,
    "solid": FemaleIconSolidSharpDuotone,
    "thin": FemaleIconThinSharpDuotone,
  },
};

export const FemaleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
