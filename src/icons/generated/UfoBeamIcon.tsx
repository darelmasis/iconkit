import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UfoBeamIconLight as UfoBeamIconLightClassic, UfoBeamIconRegular as UfoBeamIconRegularClassic, UfoBeamIconSolid as UfoBeamIconSolidClassic, UfoBeamIconThin as UfoBeamIconThinClassic } from "../static/classic/u.js";
import { UfoBeamIconDefault as UfoBeamIconDefaultDuotone, UfoBeamIconLight as UfoBeamIconLightDuotone, UfoBeamIconRegular as UfoBeamIconRegularDuotone, UfoBeamIconThin as UfoBeamIconThinDuotone } from "../static/duotone/u.js";
import { UfoBeamIconLight as UfoBeamIconLightSharp, UfoBeamIconRegular as UfoBeamIconRegularSharp, UfoBeamIconSolid as UfoBeamIconSolidSharp, UfoBeamIconThin as UfoBeamIconThinSharp } from "../static/sharp/u.js";
import { UfoBeamIconLight as UfoBeamIconLightSharpDuotone, UfoBeamIconRegular as UfoBeamIconRegularSharpDuotone, UfoBeamIconSolid as UfoBeamIconSolidSharpDuotone, UfoBeamIconThin as UfoBeamIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UfoBeamIconLightClassic,
    "regular": UfoBeamIconRegularClassic,
    "solid": UfoBeamIconSolidClassic,
    "thin": UfoBeamIconThinClassic,
  },
  "duotone": {
    "default": UfoBeamIconDefaultDuotone,
    "light": UfoBeamIconLightDuotone,
    "regular": UfoBeamIconRegularDuotone,
    "thin": UfoBeamIconThinDuotone,
  },
  "sharp": {
    "light": UfoBeamIconLightSharp,
    "regular": UfoBeamIconRegularSharp,
    "solid": UfoBeamIconSolidSharp,
    "thin": UfoBeamIconThinSharp,
  },
  "sharp-duotone": {
    "light": UfoBeamIconLightSharpDuotone,
    "regular": UfoBeamIconRegularSharpDuotone,
    "solid": UfoBeamIconSolidSharpDuotone,
    "thin": UfoBeamIconThinSharpDuotone,
  },
};

export const UfoBeamIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
