import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FillDripIconLight as FillDripIconLightClassic, FillDripIconRegular as FillDripIconRegularClassic, FillDripIconSolid as FillDripIconSolidClassic, FillDripIconThin as FillDripIconThinClassic } from "../static/classic/f.js";
import { FillDripIconDefault as FillDripIconDefaultDuotone, FillDripIconLight as FillDripIconLightDuotone, FillDripIconRegular as FillDripIconRegularDuotone, FillDripIconThin as FillDripIconThinDuotone } from "../static/duotone/f.js";
import { FillDripIconLight as FillDripIconLightSharp, FillDripIconRegular as FillDripIconRegularSharp, FillDripIconSolid as FillDripIconSolidSharp, FillDripIconThin as FillDripIconThinSharp } from "../static/sharp/f.js";
import { FillDripIconLight as FillDripIconLightSharpDuotone, FillDripIconRegular as FillDripIconRegularSharpDuotone, FillDripIconSolid as FillDripIconSolidSharpDuotone, FillDripIconThin as FillDripIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FillDripIconLightClassic,
    "regular": FillDripIconRegularClassic,
    "solid": FillDripIconSolidClassic,
    "thin": FillDripIconThinClassic,
  },
  "duotone": {
    "default": FillDripIconDefaultDuotone,
    "light": FillDripIconLightDuotone,
    "regular": FillDripIconRegularDuotone,
    "thin": FillDripIconThinDuotone,
  },
  "sharp": {
    "light": FillDripIconLightSharp,
    "regular": FillDripIconRegularSharp,
    "solid": FillDripIconSolidSharp,
    "thin": FillDripIconThinSharp,
  },
  "sharp-duotone": {
    "light": FillDripIconLightSharpDuotone,
    "regular": FillDripIconRegularSharpDuotone,
    "solid": FillDripIconSolidSharpDuotone,
    "thin": FillDripIconThinSharpDuotone,
  },
};

export const FillDripIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
