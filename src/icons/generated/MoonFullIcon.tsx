import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoonFullIconLight as MoonFullIconLightClassic, MoonFullIconRegular as MoonFullIconRegularClassic, MoonFullIconSolid as MoonFullIconSolidClassic, MoonFullIconThin as MoonFullIconThinClassic } from "../static/classic/m.js";
import { MoonFullIconDefault as MoonFullIconDefaultDuotone, MoonFullIconLight as MoonFullIconLightDuotone, MoonFullIconRegular as MoonFullIconRegularDuotone, MoonFullIconThin as MoonFullIconThinDuotone } from "../static/duotone/m.js";
import { MoonFullIconLight as MoonFullIconLightSharp, MoonFullIconRegular as MoonFullIconRegularSharp, MoonFullIconSolid as MoonFullIconSolidSharp, MoonFullIconThin as MoonFullIconThinSharp } from "../static/sharp/m.js";
import { MoonFullIconLight as MoonFullIconLightSharpDuotone, MoonFullIconRegular as MoonFullIconRegularSharpDuotone, MoonFullIconSolid as MoonFullIconSolidSharpDuotone, MoonFullIconThin as MoonFullIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoonFullIconLightClassic,
    "regular": MoonFullIconRegularClassic,
    "solid": MoonFullIconSolidClassic,
    "thin": MoonFullIconThinClassic,
  },
  "duotone": {
    "default": MoonFullIconDefaultDuotone,
    "light": MoonFullIconLightDuotone,
    "regular": MoonFullIconRegularDuotone,
    "thin": MoonFullIconThinDuotone,
  },
  "sharp": {
    "light": MoonFullIconLightSharp,
    "regular": MoonFullIconRegularSharp,
    "solid": MoonFullIconSolidSharp,
    "thin": MoonFullIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoonFullIconLightSharpDuotone,
    "regular": MoonFullIconRegularSharpDuotone,
    "solid": MoonFullIconSolidSharpDuotone,
    "thin": MoonFullIconThinSharpDuotone,
  },
};

export const MoonFullIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
