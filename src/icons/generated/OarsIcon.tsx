import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OarsIconLight as OarsIconLightClassic, OarsIconRegular as OarsIconRegularClassic, OarsIconSolid as OarsIconSolidClassic, OarsIconThin as OarsIconThinClassic } from "../static/classic/o.js";
import { OarsIconDefault as OarsIconDefaultDuotone, OarsIconLight as OarsIconLightDuotone, OarsIconRegular as OarsIconRegularDuotone, OarsIconThin as OarsIconThinDuotone } from "../static/duotone/o.js";
import { OarsIconLight as OarsIconLightSharp, OarsIconRegular as OarsIconRegularSharp, OarsIconSolid as OarsIconSolidSharp, OarsIconThin as OarsIconThinSharp } from "../static/sharp/o.js";
import { OarsIconLight as OarsIconLightSharpDuotone, OarsIconRegular as OarsIconRegularSharpDuotone, OarsIconSolid as OarsIconSolidSharpDuotone, OarsIconThin as OarsIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OarsIconLightClassic,
    "regular": OarsIconRegularClassic,
    "solid": OarsIconSolidClassic,
    "thin": OarsIconThinClassic,
  },
  "duotone": {
    "default": OarsIconDefaultDuotone,
    "light": OarsIconLightDuotone,
    "regular": OarsIconRegularDuotone,
    "thin": OarsIconThinDuotone,
  },
  "sharp": {
    "light": OarsIconLightSharp,
    "regular": OarsIconRegularSharp,
    "solid": OarsIconSolidSharp,
    "thin": OarsIconThinSharp,
  },
  "sharp-duotone": {
    "light": OarsIconLightSharpDuotone,
    "regular": OarsIconRegularSharpDuotone,
    "solid": OarsIconSolidSharpDuotone,
    "thin": OarsIconThinSharpDuotone,
  },
};

export const OarsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
