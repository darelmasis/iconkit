import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { IconsAltIconLight as IconsAltIconLightClassic, IconsAltIconRegular as IconsAltIconRegularClassic, IconsAltIconSolid as IconsAltIconSolidClassic, IconsAltIconThin as IconsAltIconThinClassic } from "../static/classic/i.js";
import { IconsAltIconDefault as IconsAltIconDefaultDuotone, IconsAltIconLight as IconsAltIconLightDuotone, IconsAltIconRegular as IconsAltIconRegularDuotone, IconsAltIconThin as IconsAltIconThinDuotone } from "../static/duotone/i.js";
import { IconsAltIconLight as IconsAltIconLightSharp, IconsAltIconRegular as IconsAltIconRegularSharp, IconsAltIconSolid as IconsAltIconSolidSharp, IconsAltIconThin as IconsAltIconThinSharp } from "../static/sharp/i.js";
import { IconsAltIconLight as IconsAltIconLightSharpDuotone, IconsAltIconRegular as IconsAltIconRegularSharpDuotone, IconsAltIconSolid as IconsAltIconSolidSharpDuotone, IconsAltIconThin as IconsAltIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": IconsAltIconLightClassic,
    "regular": IconsAltIconRegularClassic,
    "solid": IconsAltIconSolidClassic,
    "thin": IconsAltIconThinClassic,
  },
  "duotone": {
    "default": IconsAltIconDefaultDuotone,
    "light": IconsAltIconLightDuotone,
    "regular": IconsAltIconRegularDuotone,
    "thin": IconsAltIconThinDuotone,
  },
  "sharp": {
    "light": IconsAltIconLightSharp,
    "regular": IconsAltIconRegularSharp,
    "solid": IconsAltIconSolidSharp,
    "thin": IconsAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": IconsAltIconLightSharpDuotone,
    "regular": IconsAltIconRegularSharpDuotone,
    "solid": IconsAltIconSolidSharpDuotone,
    "thin": IconsAltIconThinSharpDuotone,
  },
};

export const IconsAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
