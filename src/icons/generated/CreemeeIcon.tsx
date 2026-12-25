import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CreemeeIconLight as CreemeeIconLightClassic, CreemeeIconRegular as CreemeeIconRegularClassic, CreemeeIconSolid as CreemeeIconSolidClassic, CreemeeIconThin as CreemeeIconThinClassic } from "../static/classic/c.js";
import { CreemeeIconDefault as CreemeeIconDefaultDuotone, CreemeeIconLight as CreemeeIconLightDuotone, CreemeeIconRegular as CreemeeIconRegularDuotone, CreemeeIconThin as CreemeeIconThinDuotone } from "../static/duotone/c.js";
import { CreemeeIconLight as CreemeeIconLightSharp, CreemeeIconRegular as CreemeeIconRegularSharp, CreemeeIconSolid as CreemeeIconSolidSharp, CreemeeIconThin as CreemeeIconThinSharp } from "../static/sharp/c.js";
import { CreemeeIconLight as CreemeeIconLightSharpDuotone, CreemeeIconRegular as CreemeeIconRegularSharpDuotone, CreemeeIconSolid as CreemeeIconSolidSharpDuotone, CreemeeIconThin as CreemeeIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CreemeeIconLightClassic,
    "regular": CreemeeIconRegularClassic,
    "solid": CreemeeIconSolidClassic,
    "thin": CreemeeIconThinClassic,
  },
  "duotone": {
    "default": CreemeeIconDefaultDuotone,
    "light": CreemeeIconLightDuotone,
    "regular": CreemeeIconRegularDuotone,
    "thin": CreemeeIconThinDuotone,
  },
  "sharp": {
    "light": CreemeeIconLightSharp,
    "regular": CreemeeIconRegularSharp,
    "solid": CreemeeIconSolidSharp,
    "thin": CreemeeIconThinSharp,
  },
  "sharp-duotone": {
    "light": CreemeeIconLightSharpDuotone,
    "regular": CreemeeIconRegularSharpDuotone,
    "solid": CreemeeIconSolidSharpDuotone,
    "thin": CreemeeIconThinSharpDuotone,
  },
};

export const CreemeeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
