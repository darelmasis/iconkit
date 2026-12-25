import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OilTempIconLight as OilTempIconLightClassic, OilTempIconRegular as OilTempIconRegularClassic, OilTempIconSolid as OilTempIconSolidClassic, OilTempIconThin as OilTempIconThinClassic } from "../static/classic/o.js";
import { OilTempIconDefault as OilTempIconDefaultDuotone, OilTempIconLight as OilTempIconLightDuotone, OilTempIconRegular as OilTempIconRegularDuotone, OilTempIconThin as OilTempIconThinDuotone } from "../static/duotone/o.js";
import { OilTempIconLight as OilTempIconLightSharp, OilTempIconRegular as OilTempIconRegularSharp, OilTempIconSolid as OilTempIconSolidSharp, OilTempIconThin as OilTempIconThinSharp } from "../static/sharp/o.js";
import { OilTempIconLight as OilTempIconLightSharpDuotone, OilTempIconRegular as OilTempIconRegularSharpDuotone, OilTempIconSolid as OilTempIconSolidSharpDuotone, OilTempIconThin as OilTempIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OilTempIconLightClassic,
    "regular": OilTempIconRegularClassic,
    "solid": OilTempIconSolidClassic,
    "thin": OilTempIconThinClassic,
  },
  "duotone": {
    "default": OilTempIconDefaultDuotone,
    "light": OilTempIconLightDuotone,
    "regular": OilTempIconRegularDuotone,
    "thin": OilTempIconThinDuotone,
  },
  "sharp": {
    "light": OilTempIconLightSharp,
    "regular": OilTempIconRegularSharp,
    "solid": OilTempIconSolidSharp,
    "thin": OilTempIconThinSharp,
  },
  "sharp-duotone": {
    "light": OilTempIconLightSharpDuotone,
    "regular": OilTempIconRegularSharpDuotone,
    "solid": OilTempIconSolidSharpDuotone,
    "thin": OilTempIconThinSharpDuotone,
  },
};

export const OilTempIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
