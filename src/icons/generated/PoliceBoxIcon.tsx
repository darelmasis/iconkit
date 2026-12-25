import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PoliceBoxIconLight as PoliceBoxIconLightClassic, PoliceBoxIconRegular as PoliceBoxIconRegularClassic, PoliceBoxIconSolid as PoliceBoxIconSolidClassic, PoliceBoxIconThin as PoliceBoxIconThinClassic } from "../static/classic/p.js";
import { PoliceBoxIconDefault as PoliceBoxIconDefaultDuotone, PoliceBoxIconLight as PoliceBoxIconLightDuotone, PoliceBoxIconRegular as PoliceBoxIconRegularDuotone, PoliceBoxIconThin as PoliceBoxIconThinDuotone } from "../static/duotone/p.js";
import { PoliceBoxIconLight as PoliceBoxIconLightSharp, PoliceBoxIconRegular as PoliceBoxIconRegularSharp, PoliceBoxIconSolid as PoliceBoxIconSolidSharp, PoliceBoxIconThin as PoliceBoxIconThinSharp } from "../static/sharp/p.js";
import { PoliceBoxIconLight as PoliceBoxIconLightSharpDuotone, PoliceBoxIconRegular as PoliceBoxIconRegularSharpDuotone, PoliceBoxIconSolid as PoliceBoxIconSolidSharpDuotone, PoliceBoxIconThin as PoliceBoxIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PoliceBoxIconLightClassic,
    "regular": PoliceBoxIconRegularClassic,
    "solid": PoliceBoxIconSolidClassic,
    "thin": PoliceBoxIconThinClassic,
  },
  "duotone": {
    "default": PoliceBoxIconDefaultDuotone,
    "light": PoliceBoxIconLightDuotone,
    "regular": PoliceBoxIconRegularDuotone,
    "thin": PoliceBoxIconThinDuotone,
  },
  "sharp": {
    "light": PoliceBoxIconLightSharp,
    "regular": PoliceBoxIconRegularSharp,
    "solid": PoliceBoxIconSolidSharp,
    "thin": PoliceBoxIconThinSharp,
  },
  "sharp-duotone": {
    "light": PoliceBoxIconLightSharpDuotone,
    "regular": PoliceBoxIconRegularSharpDuotone,
    "solid": PoliceBoxIconSolidSharpDuotone,
    "thin": PoliceBoxIconThinSharpDuotone,
  },
};

export const PoliceBoxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
