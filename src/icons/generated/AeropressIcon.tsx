import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AeropressIconLight as AeropressIconLightClassic, AeropressIconRegular as AeropressIconRegularClassic, AeropressIconSolid as AeropressIconSolidClassic, AeropressIconThin as AeropressIconThinClassic } from "../static/classic/a.js";
import { AeropressIconDefault as AeropressIconDefaultDuotone, AeropressIconLight as AeropressIconLightDuotone, AeropressIconRegular as AeropressIconRegularDuotone, AeropressIconThin as AeropressIconThinDuotone } from "../static/duotone/a.js";
import { AeropressIconLight as AeropressIconLightSharp, AeropressIconRegular as AeropressIconRegularSharp, AeropressIconSolid as AeropressIconSolidSharp, AeropressIconThin as AeropressIconThinSharp } from "../static/sharp/a.js";
import { AeropressIconLight as AeropressIconLightSharpDuotone, AeropressIconRegular as AeropressIconRegularSharpDuotone, AeropressIconSolid as AeropressIconSolidSharpDuotone, AeropressIconThin as AeropressIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AeropressIconLightClassic,
    "regular": AeropressIconRegularClassic,
    "solid": AeropressIconSolidClassic,
    "thin": AeropressIconThinClassic,
  },
  "duotone": {
    "default": AeropressIconDefaultDuotone,
    "light": AeropressIconLightDuotone,
    "regular": AeropressIconRegularDuotone,
    "thin": AeropressIconThinDuotone,
  },
  "sharp": {
    "light": AeropressIconLightSharp,
    "regular": AeropressIconRegularSharp,
    "solid": AeropressIconSolidSharp,
    "thin": AeropressIconThinSharp,
  },
  "sharp-duotone": {
    "light": AeropressIconLightSharpDuotone,
    "regular": AeropressIconRegularSharpDuotone,
    "solid": AeropressIconSolidSharpDuotone,
    "thin": AeropressIconThinSharpDuotone,
  },
};

export const AeropressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
