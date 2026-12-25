import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BlueberriesIconLight as BlueberriesIconLightClassic, BlueberriesIconRegular as BlueberriesIconRegularClassic, BlueberriesIconSolid as BlueberriesIconSolidClassic, BlueberriesIconThin as BlueberriesIconThinClassic } from "../static/classic/b.js";
import { BlueberriesIconDefault as BlueberriesIconDefaultDuotone, BlueberriesIconLight as BlueberriesIconLightDuotone, BlueberriesIconRegular as BlueberriesIconRegularDuotone, BlueberriesIconThin as BlueberriesIconThinDuotone } from "../static/duotone/b.js";
import { BlueberriesIconLight as BlueberriesIconLightSharp, BlueberriesIconRegular as BlueberriesIconRegularSharp, BlueberriesIconSolid as BlueberriesIconSolidSharp, BlueberriesIconThin as BlueberriesIconThinSharp } from "../static/sharp/b.js";
import { BlueberriesIconLight as BlueberriesIconLightSharpDuotone, BlueberriesIconRegular as BlueberriesIconRegularSharpDuotone, BlueberriesIconSolid as BlueberriesIconSolidSharpDuotone, BlueberriesIconThin as BlueberriesIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BlueberriesIconLightClassic,
    "regular": BlueberriesIconRegularClassic,
    "solid": BlueberriesIconSolidClassic,
    "thin": BlueberriesIconThinClassic,
  },
  "duotone": {
    "default": BlueberriesIconDefaultDuotone,
    "light": BlueberriesIconLightDuotone,
    "regular": BlueberriesIconRegularDuotone,
    "thin": BlueberriesIconThinDuotone,
  },
  "sharp": {
    "light": BlueberriesIconLightSharp,
    "regular": BlueberriesIconRegularSharp,
    "solid": BlueberriesIconSolidSharp,
    "thin": BlueberriesIconThinSharp,
  },
  "sharp-duotone": {
    "light": BlueberriesIconLightSharpDuotone,
    "regular": BlueberriesIconRegularSharpDuotone,
    "solid": BlueberriesIconSolidSharpDuotone,
    "thin": BlueberriesIconThinSharpDuotone,
  },
};

export const BlueberriesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
