import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DresserIconLight as DresserIconLightClassic, DresserIconRegular as DresserIconRegularClassic, DresserIconSolid as DresserIconSolidClassic, DresserIconThin as DresserIconThinClassic } from "../static/classic/d.js";
import { DresserIconDefault as DresserIconDefaultDuotone, DresserIconLight as DresserIconLightDuotone, DresserIconRegular as DresserIconRegularDuotone, DresserIconThin as DresserIconThinDuotone } from "../static/duotone/d.js";
import { DresserIconLight as DresserIconLightSharp, DresserIconRegular as DresserIconRegularSharp, DresserIconSolid as DresserIconSolidSharp, DresserIconThin as DresserIconThinSharp } from "../static/sharp/d.js";
import { DresserIconLight as DresserIconLightSharpDuotone, DresserIconRegular as DresserIconRegularSharpDuotone, DresserIconSolid as DresserIconSolidSharpDuotone, DresserIconThin as DresserIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DresserIconLightClassic,
    "regular": DresserIconRegularClassic,
    "solid": DresserIconSolidClassic,
    "thin": DresserIconThinClassic,
  },
  "duotone": {
    "default": DresserIconDefaultDuotone,
    "light": DresserIconLightDuotone,
    "regular": DresserIconRegularDuotone,
    "thin": DresserIconThinDuotone,
  },
  "sharp": {
    "light": DresserIconLightSharp,
    "regular": DresserIconRegularSharp,
    "solid": DresserIconSolidSharp,
    "thin": DresserIconThinSharp,
  },
  "sharp-duotone": {
    "light": DresserIconLightSharpDuotone,
    "regular": DresserIconRegularSharpDuotone,
    "solid": DresserIconSolidSharpDuotone,
    "thin": DresserIconThinSharpDuotone,
  },
};

export const DresserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
