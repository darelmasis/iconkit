import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OrnamentIconLight as OrnamentIconLightClassic, OrnamentIconRegular as OrnamentIconRegularClassic, OrnamentIconSolid as OrnamentIconSolidClassic, OrnamentIconThin as OrnamentIconThinClassic } from "../static/classic/o.js";
import { OrnamentIconDefault as OrnamentIconDefaultDuotone, OrnamentIconLight as OrnamentIconLightDuotone, OrnamentIconRegular as OrnamentIconRegularDuotone, OrnamentIconThin as OrnamentIconThinDuotone } from "../static/duotone/o.js";
import { OrnamentIconLight as OrnamentIconLightSharp, OrnamentIconRegular as OrnamentIconRegularSharp, OrnamentIconSolid as OrnamentIconSolidSharp, OrnamentIconThin as OrnamentIconThinSharp } from "../static/sharp/o.js";
import { OrnamentIconLight as OrnamentIconLightSharpDuotone, OrnamentIconRegular as OrnamentIconRegularSharpDuotone, OrnamentIconSolid as OrnamentIconSolidSharpDuotone, OrnamentIconThin as OrnamentIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OrnamentIconLightClassic,
    "regular": OrnamentIconRegularClassic,
    "solid": OrnamentIconSolidClassic,
    "thin": OrnamentIconThinClassic,
  },
  "duotone": {
    "default": OrnamentIconDefaultDuotone,
    "light": OrnamentIconLightDuotone,
    "regular": OrnamentIconRegularDuotone,
    "thin": OrnamentIconThinDuotone,
  },
  "sharp": {
    "light": OrnamentIconLightSharp,
    "regular": OrnamentIconRegularSharp,
    "solid": OrnamentIconSolidSharp,
    "thin": OrnamentIconThinSharp,
  },
  "sharp-duotone": {
    "light": OrnamentIconLightSharpDuotone,
    "regular": OrnamentIconRegularSharpDuotone,
    "solid": OrnamentIconSolidSharpDuotone,
    "thin": OrnamentIconThinSharpDuotone,
  },
};

export const OrnamentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
