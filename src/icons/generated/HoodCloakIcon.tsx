import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HoodCloakIconLight as HoodCloakIconLightClassic, HoodCloakIconRegular as HoodCloakIconRegularClassic, HoodCloakIconSolid as HoodCloakIconSolidClassic, HoodCloakIconThin as HoodCloakIconThinClassic } from "../static/classic/h.js";
import { HoodCloakIconDefault as HoodCloakIconDefaultDuotone, HoodCloakIconLight as HoodCloakIconLightDuotone, HoodCloakIconRegular as HoodCloakIconRegularDuotone, HoodCloakIconThin as HoodCloakIconThinDuotone } from "../static/duotone/h.js";
import { HoodCloakIconLight as HoodCloakIconLightSharp, HoodCloakIconRegular as HoodCloakIconRegularSharp, HoodCloakIconSolid as HoodCloakIconSolidSharp, HoodCloakIconThin as HoodCloakIconThinSharp } from "../static/sharp/h.js";
import { HoodCloakIconLight as HoodCloakIconLightSharpDuotone, HoodCloakIconRegular as HoodCloakIconRegularSharpDuotone, HoodCloakIconSolid as HoodCloakIconSolidSharpDuotone, HoodCloakIconThin as HoodCloakIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HoodCloakIconLightClassic,
    "regular": HoodCloakIconRegularClassic,
    "solid": HoodCloakIconSolidClassic,
    "thin": HoodCloakIconThinClassic,
  },
  "duotone": {
    "default": HoodCloakIconDefaultDuotone,
    "light": HoodCloakIconLightDuotone,
    "regular": HoodCloakIconRegularDuotone,
    "thin": HoodCloakIconThinDuotone,
  },
  "sharp": {
    "light": HoodCloakIconLightSharp,
    "regular": HoodCloakIconRegularSharp,
    "solid": HoodCloakIconSolidSharp,
    "thin": HoodCloakIconThinSharp,
  },
  "sharp-duotone": {
    "light": HoodCloakIconLightSharpDuotone,
    "regular": HoodCloakIconRegularSharpDuotone,
    "solid": HoodCloakIconSolidSharpDuotone,
    "thin": HoodCloakIconThinSharpDuotone,
  },
};

export const HoodCloakIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
