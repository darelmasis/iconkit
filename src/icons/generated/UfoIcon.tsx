import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UfoIconLight as UfoIconLightClassic, UfoIconRegular as UfoIconRegularClassic, UfoIconSolid as UfoIconSolidClassic, UfoIconThin as UfoIconThinClassic } from "../static/classic/u.js";
import { UfoIconDefault as UfoIconDefaultDuotone, UfoIconLight as UfoIconLightDuotone, UfoIconRegular as UfoIconRegularDuotone, UfoIconThin as UfoIconThinDuotone } from "../static/duotone/u.js";
import { UfoIconLight as UfoIconLightSharp, UfoIconRegular as UfoIconRegularSharp, UfoIconSolid as UfoIconSolidSharp, UfoIconThin as UfoIconThinSharp } from "../static/sharp/u.js";
import { UfoIconLight as UfoIconLightSharpDuotone, UfoIconRegular as UfoIconRegularSharpDuotone, UfoIconSolid as UfoIconSolidSharpDuotone, UfoIconThin as UfoIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UfoIconLightClassic,
    "regular": UfoIconRegularClassic,
    "solid": UfoIconSolidClassic,
    "thin": UfoIconThinClassic,
  },
  "duotone": {
    "default": UfoIconDefaultDuotone,
    "light": UfoIconLightDuotone,
    "regular": UfoIconRegularDuotone,
    "thin": UfoIconThinDuotone,
  },
  "sharp": {
    "light": UfoIconLightSharp,
    "regular": UfoIconRegularSharp,
    "solid": UfoIconSolidSharp,
    "thin": UfoIconThinSharp,
  },
  "sharp-duotone": {
    "light": UfoIconLightSharpDuotone,
    "regular": UfoIconRegularSharpDuotone,
    "solid": UfoIconSolidSharpDuotone,
    "thin": UfoIconThinSharpDuotone,
  },
};

export const UfoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
