import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UmbrellaAltIconLight as UmbrellaAltIconLightClassic, UmbrellaAltIconRegular as UmbrellaAltIconRegularClassic, UmbrellaAltIconSolid as UmbrellaAltIconSolidClassic, UmbrellaAltIconThin as UmbrellaAltIconThinClassic } from "../static/classic/u.js";
import { UmbrellaAltIconDefault as UmbrellaAltIconDefaultDuotone, UmbrellaAltIconLight as UmbrellaAltIconLightDuotone, UmbrellaAltIconRegular as UmbrellaAltIconRegularDuotone, UmbrellaAltIconThin as UmbrellaAltIconThinDuotone } from "../static/duotone/u.js";
import { UmbrellaAltIconLight as UmbrellaAltIconLightSharp, UmbrellaAltIconRegular as UmbrellaAltIconRegularSharp, UmbrellaAltIconSolid as UmbrellaAltIconSolidSharp, UmbrellaAltIconThin as UmbrellaAltIconThinSharp } from "../static/sharp/u.js";
import { UmbrellaAltIconLight as UmbrellaAltIconLightSharpDuotone, UmbrellaAltIconRegular as UmbrellaAltIconRegularSharpDuotone, UmbrellaAltIconSolid as UmbrellaAltIconSolidSharpDuotone, UmbrellaAltIconThin as UmbrellaAltIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UmbrellaAltIconLightClassic,
    "regular": UmbrellaAltIconRegularClassic,
    "solid": UmbrellaAltIconSolidClassic,
    "thin": UmbrellaAltIconThinClassic,
  },
  "duotone": {
    "default": UmbrellaAltIconDefaultDuotone,
    "light": UmbrellaAltIconLightDuotone,
    "regular": UmbrellaAltIconRegularDuotone,
    "thin": UmbrellaAltIconThinDuotone,
  },
  "sharp": {
    "light": UmbrellaAltIconLightSharp,
    "regular": UmbrellaAltIconRegularSharp,
    "solid": UmbrellaAltIconSolidSharp,
    "thin": UmbrellaAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": UmbrellaAltIconLightSharpDuotone,
    "regular": UmbrellaAltIconRegularSharpDuotone,
    "solid": UmbrellaAltIconSolidSharpDuotone,
    "thin": UmbrellaAltIconThinSharpDuotone,
  },
};

export const UmbrellaAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
