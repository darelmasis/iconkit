import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OarIconLight as OarIconLightClassic, OarIconRegular as OarIconRegularClassic, OarIconSolid as OarIconSolidClassic, OarIconThin as OarIconThinClassic } from "../static/classic/o.js";
import { OarIconDefault as OarIconDefaultDuotone, OarIconLight as OarIconLightDuotone, OarIconRegular as OarIconRegularDuotone, OarIconThin as OarIconThinDuotone } from "../static/duotone/o.js";
import { OarIconLight as OarIconLightSharp, OarIconRegular as OarIconRegularSharp, OarIconSolid as OarIconSolidSharp, OarIconThin as OarIconThinSharp } from "../static/sharp/o.js";
import { OarIconLight as OarIconLightSharpDuotone, OarIconRegular as OarIconRegularSharpDuotone, OarIconSolid as OarIconSolidSharpDuotone, OarIconThin as OarIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OarIconLightClassic,
    "regular": OarIconRegularClassic,
    "solid": OarIconSolidClassic,
    "thin": OarIconThinClassic,
  },
  "duotone": {
    "default": OarIconDefaultDuotone,
    "light": OarIconLightDuotone,
    "regular": OarIconRegularDuotone,
    "thin": OarIconThinDuotone,
  },
  "sharp": {
    "light": OarIconLightSharp,
    "regular": OarIconRegularSharp,
    "solid": OarIconSolidSharp,
    "thin": OarIconThinSharp,
  },
  "sharp-duotone": {
    "light": OarIconLightSharpDuotone,
    "regular": OarIconRegularSharpDuotone,
    "solid": OarIconSolidSharpDuotone,
    "thin": OarIconThinSharpDuotone,
  },
};

export const OarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
