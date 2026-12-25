import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PeapodIconLight as PeapodIconLightClassic, PeapodIconRegular as PeapodIconRegularClassic, PeapodIconSolid as PeapodIconSolidClassic, PeapodIconThin as PeapodIconThinClassic } from "../static/classic/p.js";
import { PeapodIconDefault as PeapodIconDefaultDuotone, PeapodIconLight as PeapodIconLightDuotone, PeapodIconRegular as PeapodIconRegularDuotone, PeapodIconThin as PeapodIconThinDuotone } from "../static/duotone/p.js";
import { PeapodIconLight as PeapodIconLightSharp, PeapodIconRegular as PeapodIconRegularSharp, PeapodIconSolid as PeapodIconSolidSharp, PeapodIconThin as PeapodIconThinSharp } from "../static/sharp/p.js";
import { PeapodIconLight as PeapodIconLightSharpDuotone, PeapodIconRegular as PeapodIconRegularSharpDuotone, PeapodIconSolid as PeapodIconSolidSharpDuotone, PeapodIconThin as PeapodIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PeapodIconLightClassic,
    "regular": PeapodIconRegularClassic,
    "solid": PeapodIconSolidClassic,
    "thin": PeapodIconThinClassic,
  },
  "duotone": {
    "default": PeapodIconDefaultDuotone,
    "light": PeapodIconLightDuotone,
    "regular": PeapodIconRegularDuotone,
    "thin": PeapodIconThinDuotone,
  },
  "sharp": {
    "light": PeapodIconLightSharp,
    "regular": PeapodIconRegularSharp,
    "solid": PeapodIconSolidSharp,
    "thin": PeapodIconThinSharp,
  },
  "sharp-duotone": {
    "light": PeapodIconLightSharpDuotone,
    "regular": PeapodIconRegularSharpDuotone,
    "solid": PeapodIconSolidSharpDuotone,
    "thin": PeapodIconThinSharpDuotone,
  },
};

export const PeapodIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
