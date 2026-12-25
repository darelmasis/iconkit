import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FlowerDaffodilIconLight as FlowerDaffodilIconLightClassic, FlowerDaffodilIconRegular as FlowerDaffodilIconRegularClassic, FlowerDaffodilIconSolid as FlowerDaffodilIconSolidClassic, FlowerDaffodilIconThin as FlowerDaffodilIconThinClassic } from "../static/classic/f.js";
import { FlowerDaffodilIconDefault as FlowerDaffodilIconDefaultDuotone, FlowerDaffodilIconLight as FlowerDaffodilIconLightDuotone, FlowerDaffodilIconRegular as FlowerDaffodilIconRegularDuotone, FlowerDaffodilIconThin as FlowerDaffodilIconThinDuotone } from "../static/duotone/f.js";
import { FlowerDaffodilIconLight as FlowerDaffodilIconLightSharp, FlowerDaffodilIconRegular as FlowerDaffodilIconRegularSharp, FlowerDaffodilIconSolid as FlowerDaffodilIconSolidSharp, FlowerDaffodilIconThin as FlowerDaffodilIconThinSharp } from "../static/sharp/f.js";
import { FlowerDaffodilIconLight as FlowerDaffodilIconLightSharpDuotone, FlowerDaffodilIconRegular as FlowerDaffodilIconRegularSharpDuotone, FlowerDaffodilIconSolid as FlowerDaffodilIconSolidSharpDuotone, FlowerDaffodilIconThin as FlowerDaffodilIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FlowerDaffodilIconLightClassic,
    "regular": FlowerDaffodilIconRegularClassic,
    "solid": FlowerDaffodilIconSolidClassic,
    "thin": FlowerDaffodilIconThinClassic,
  },
  "duotone": {
    "default": FlowerDaffodilIconDefaultDuotone,
    "light": FlowerDaffodilIconLightDuotone,
    "regular": FlowerDaffodilIconRegularDuotone,
    "thin": FlowerDaffodilIconThinDuotone,
  },
  "sharp": {
    "light": FlowerDaffodilIconLightSharp,
    "regular": FlowerDaffodilIconRegularSharp,
    "solid": FlowerDaffodilIconSolidSharp,
    "thin": FlowerDaffodilIconThinSharp,
  },
  "sharp-duotone": {
    "light": FlowerDaffodilIconLightSharpDuotone,
    "regular": FlowerDaffodilIconRegularSharpDuotone,
    "solid": FlowerDaffodilIconSolidSharpDuotone,
    "thin": FlowerDaffodilIconThinSharpDuotone,
  },
};

export const FlowerDaffodilIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
