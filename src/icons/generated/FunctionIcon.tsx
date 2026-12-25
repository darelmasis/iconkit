import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FunctionIconLight as FunctionIconLightClassic, FunctionIconRegular as FunctionIconRegularClassic, FunctionIconSolid as FunctionIconSolidClassic, FunctionIconThin as FunctionIconThinClassic } from "../static/classic/f.js";
import { FunctionIconDefault as FunctionIconDefaultDuotone, FunctionIconLight as FunctionIconLightDuotone, FunctionIconRegular as FunctionIconRegularDuotone, FunctionIconThin as FunctionIconThinDuotone } from "../static/duotone/f.js";
import { FunctionIconLight as FunctionIconLightSharp, FunctionIconRegular as FunctionIconRegularSharp, FunctionIconSolid as FunctionIconSolidSharp, FunctionIconThin as FunctionIconThinSharp } from "../static/sharp/f.js";
import { FunctionIconLight as FunctionIconLightSharpDuotone, FunctionIconRegular as FunctionIconRegularSharpDuotone, FunctionIconSolid as FunctionIconSolidSharpDuotone, FunctionIconThin as FunctionIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FunctionIconLightClassic,
    "regular": FunctionIconRegularClassic,
    "solid": FunctionIconSolidClassic,
    "thin": FunctionIconThinClassic,
  },
  "duotone": {
    "default": FunctionIconDefaultDuotone,
    "light": FunctionIconLightDuotone,
    "regular": FunctionIconRegularDuotone,
    "thin": FunctionIconThinDuotone,
  },
  "sharp": {
    "light": FunctionIconLightSharp,
    "regular": FunctionIconRegularSharp,
    "solid": FunctionIconSolidSharp,
    "thin": FunctionIconThinSharp,
  },
  "sharp-duotone": {
    "light": FunctionIconLightSharpDuotone,
    "regular": FunctionIconRegularSharpDuotone,
    "solid": FunctionIconSolidSharpDuotone,
    "thin": FunctionIconThinSharpDuotone,
  },
};

export const FunctionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
