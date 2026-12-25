import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FamilyDressIconLight as FamilyDressIconLightClassic, FamilyDressIconRegular as FamilyDressIconRegularClassic, FamilyDressIconSolid as FamilyDressIconSolidClassic, FamilyDressIconThin as FamilyDressIconThinClassic } from "../static/classic/f.js";
import { FamilyDressIconDefault as FamilyDressIconDefaultDuotone, FamilyDressIconLight as FamilyDressIconLightDuotone, FamilyDressIconRegular as FamilyDressIconRegularDuotone, FamilyDressIconThin as FamilyDressIconThinDuotone } from "../static/duotone/f.js";
import { FamilyDressIconLight as FamilyDressIconLightSharp, FamilyDressIconRegular as FamilyDressIconRegularSharp, FamilyDressIconSolid as FamilyDressIconSolidSharp, FamilyDressIconThin as FamilyDressIconThinSharp } from "../static/sharp/f.js";
import { FamilyDressIconLight as FamilyDressIconLightSharpDuotone, FamilyDressIconRegular as FamilyDressIconRegularSharpDuotone, FamilyDressIconSolid as FamilyDressIconSolidSharpDuotone, FamilyDressIconThin as FamilyDressIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FamilyDressIconLightClassic,
    "regular": FamilyDressIconRegularClassic,
    "solid": FamilyDressIconSolidClassic,
    "thin": FamilyDressIconThinClassic,
  },
  "duotone": {
    "default": FamilyDressIconDefaultDuotone,
    "light": FamilyDressIconLightDuotone,
    "regular": FamilyDressIconRegularDuotone,
    "thin": FamilyDressIconThinDuotone,
  },
  "sharp": {
    "light": FamilyDressIconLightSharp,
    "regular": FamilyDressIconRegularSharp,
    "solid": FamilyDressIconSolidSharp,
    "thin": FamilyDressIconThinSharp,
  },
  "sharp-duotone": {
    "light": FamilyDressIconLightSharpDuotone,
    "regular": FamilyDressIconRegularSharpDuotone,
    "solid": FamilyDressIconSolidSharpDuotone,
    "thin": FamilyDressIconThinSharpDuotone,
  },
};

export const FamilyDressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
