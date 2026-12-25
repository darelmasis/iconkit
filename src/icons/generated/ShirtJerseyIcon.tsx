import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShirtJerseyIconLight as ShirtJerseyIconLightClassic, ShirtJerseyIconRegular as ShirtJerseyIconRegularClassic, ShirtJerseyIconSolid as ShirtJerseyIconSolidClassic, ShirtJerseyIconThin as ShirtJerseyIconThinClassic } from "../static/classic/s.js";
import { ShirtJerseyIconDefault as ShirtJerseyIconDefaultDuotone, ShirtJerseyIconLight as ShirtJerseyIconLightDuotone, ShirtJerseyIconRegular as ShirtJerseyIconRegularDuotone, ShirtJerseyIconThin as ShirtJerseyIconThinDuotone } from "../static/duotone/s.js";
import { ShirtJerseyIconLight as ShirtJerseyIconLightSharp, ShirtJerseyIconRegular as ShirtJerseyIconRegularSharp, ShirtJerseyIconSolid as ShirtJerseyIconSolidSharp, ShirtJerseyIconThin as ShirtJerseyIconThinSharp } from "../static/sharp/s.js";
import { ShirtJerseyIconLight as ShirtJerseyIconLightSharpDuotone, ShirtJerseyIconRegular as ShirtJerseyIconRegularSharpDuotone, ShirtJerseyIconSolid as ShirtJerseyIconSolidSharpDuotone, ShirtJerseyIconThin as ShirtJerseyIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShirtJerseyIconLightClassic,
    "regular": ShirtJerseyIconRegularClassic,
    "solid": ShirtJerseyIconSolidClassic,
    "thin": ShirtJerseyIconThinClassic,
  },
  "duotone": {
    "default": ShirtJerseyIconDefaultDuotone,
    "light": ShirtJerseyIconLightDuotone,
    "regular": ShirtJerseyIconRegularDuotone,
    "thin": ShirtJerseyIconThinDuotone,
  },
  "sharp": {
    "light": ShirtJerseyIconLightSharp,
    "regular": ShirtJerseyIconRegularSharp,
    "solid": ShirtJerseyIconSolidSharp,
    "thin": ShirtJerseyIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShirtJerseyIconLightSharpDuotone,
    "regular": ShirtJerseyIconRegularSharpDuotone,
    "solid": ShirtJerseyIconSolidSharpDuotone,
    "thin": ShirtJerseyIconThinSharpDuotone,
  },
};

export const ShirtJerseyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
